#!/usr/bin/env python3
"""dqf_bitboard.py — Part 2/3: 64-Bit Bitboard Engine & Deterministic Zobrist State."""
from __future__ import annotations
import random
from typing import List, Optional, Tuple
from dqf_z2_wire import (
    WHITE, BLACK, PAWN, KNIGHT, BISHOP, ROOK, QUEEN, KING, PIECE_CHARS,
    FLAG_DOUBLE, FLAG_EP, FLAG_CASTLE_K, FLAG_CASTLE_Q, pack_move, unpack_move,
)

# ============================================================================
# 3. PRECOMPUTED 64-BIT BITBOARD TABLES & DETERMINISTIC ZOBRIST KEYS
# ============================================================================
KNIGHT_MASK = [0] * 64
KING_MASK = [0] * 64
PAWN_ATK = [[0] * 64, [0] * 64]
RAYS: List[List[Tuple[int, ...]]] = [[() for _ in range(64)] for _ in range(8)]
ORTH_MAX_MASK = [0] * 64
DIAG_MAX_MASK = [0] * 64

_DIRS = ((0, 1), (0, -1), (1, 0), (-1, 0), (1, 1), (-1, 1), (1, -1), (-1, -1))

for _sq in range(64):
    _f, _r = _sq & 7, _sq >> 3
    _km = 0
    for _df, _dr in ((1, 2), (2, 1), (2, -1), (1, -2), (-1, -2), (-2, -1), (-2, 1), (-1, 2)):
        _nf, _nr = _f + _df, _r + _dr
        if 0 <= _nf < 8 and 0 <= _nr < 8:
            _km |= 1 << (_nr * 8 + _nf)
    KNIGHT_MASK[_sq] = _km

    _kg = 0
    for _df, _dr in _DIRS:
        _nf, _nr = _f + _df, _r + _dr
        if 0 <= _nf < 8 and 0 <= _nr < 8:
            _kg |= 1 << (_nr * 8 + _nf)
    KING_MASK[_sq] = _kg

ORTH_STEP_MASK = [0] * 64
DIAG_STEP_MASK = [0] * 64
for _sq2 in range(64):
    _f2, _r2 = _sq2 & 7, _sq2 >> 3
    for _df2, _dr2 in ((0, 1), (0, -1), (1, 0), (-1, 0)):
        if 0 <= _f2 + _df2 < 8 and 0 <= _r2 + _dr2 < 8:
            ORTH_STEP_MASK[_sq2] |= 1 << ((_r2 + _dr2) * 8 + (_f2 + _df2))
    for _df2, _dr2 in ((1, 1), (-1, 1), (1, -1), (-1, -1)):
        if 0 <= _f2 + _df2 < 8 and 0 <= _r2 + _dr2 < 8:
            DIAG_STEP_MASK[_sq2] |= 1 << ((_r2 + _dr2) * 8 + (_f2 + _df2))

for _sq in range(64):
    _f, _r = _sq & 7, _sq >> 3

    if _r < 7:
        if _f > 0:
            PAWN_ATK[WHITE][_sq] |= 1 << ((_r + 1) * 8 + (_f - 1))
        if _f < 7:
            PAWN_ATK[WHITE][_sq] |= 1 << ((_r + 1) * 8 + (_f + 1))
    if _r > 0:
        if _f > 0:
            PAWN_ATK[BLACK][_sq] |= 1 << ((_r - 1) * 8 + (_f - 1))
        if _f < 7:
            PAWN_ATK[BLACK][_sq] |= 1 << ((_r - 1) * 8 + (_f + 1))

    for _d_idx, (_df, _dr) in enumerate(_DIRS):
        _ray_list = []
        _nf, _nr = _f + _df, _r + _dr
        while 0 <= _nf < 8 and 0 <= _nr < 8:
            _tsq = _nr * 8 + _nf
            _ray_list.append(_tsq)
            if _d_idx < 4:
                ORTH_MAX_MASK[_sq] |= 1 << _tsq
            else:
                DIAG_MAX_MASK[_sq] |= 1 << _tsq
            _nf += _df
            _nr += _dr
        RAYS[_d_idx][_sq] = tuple(_ray_list)

CASTLE_MASK = [0xF] * 64
CASTLE_MASK[4] = 0xF ^ 3
CASTLE_MASK[7] = 0xF ^ 1
CASTLE_MASK[0] = 0xF ^ 2
CASTLE_MASK[60] = 0xF ^ 12
CASTLE_MASK[63] = 0xF ^ 4
CASTLE_MASK[56] = 0xF ^ 8

_zrng = random.Random(0xD0F6172026)
Z_PIECE = [[[_zrng.getrandbits(64) for _ in range(64)] for _ in range(6)] for _ in range(2)]
Z_CASTLE = [_zrng.getrandbits(64) for _ in range(16)]
Z_EP = [_zrng.getrandbits(64) for _ in range(9)]
Z_SIDE = _zrng.getrandbits(64)

# Exact integer Manhattan center table (|2*f - 7| + |2*r - 7|, zero floats)
CENTRAL_PST = tuple(
    12 - (abs(2 * (sq & 7) - 7) + abs(2 * (sq >> 3) - 7)) for sq in range(64)
)


# ============================================================================
# 4. FAST 64-BIT BITBOARD CHESS STATE
# ============================================================================
START_FEN = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"


class BitBoard:
    __slots__ = ("pieces", "occ", "occ_all", "mailbox", "side", "castling", "ep_sq", "halfmove", "zobrist")

    def __init__(self) -> None:
        self.pieces = [[0] * 6, [0] * 6]
        self.occ = [0, 0]
        self.occ_all = 0
        self.mailbox = [-1] * 64
        self.side = WHITE
        self.castling = 0
        self.ep_sq = -1
        self.halfmove = 0
        self.zobrist = 0

    @classmethod
    def from_fen(cls, fen: str = START_FEN) -> "BitBoard":
        b = cls()
        parts = fen.strip().split()
        ranks = parts[0].split("/")
        for r_idx, r_str in enumerate(reversed(ranks)):
            f_idx = 0
            for ch in r_str:
                if ch.isdigit():
                    f_idx += int(ch)
                else:
                    idx = PIECE_CHARS.index(ch)
                    col = WHITE if idx < 6 else BLACK
                    pt = idx if idx < 6 else idx - 6
                    sq = r_idx * 8 + f_idx
                    b.pieces[col][pt] |= 1 << sq
                    b.mailbox[sq] = (col << 3) | pt
                    b.zobrist ^= Z_PIECE[col][pt][sq]
                    f_idx += 1
        b._sync_occ()
        b.side = WHITE if (len(parts) < 2 or parts[1] == "w") else BLACK
        if b.side == BLACK:
            b.zobrist ^= Z_SIDE
        c_str = parts[2] if len(parts) > 2 else "-"
        if "K" in c_str:
            b.castling |= 1
        if "Q" in c_str:
            b.castling |= 2
        if "k" in c_str:
            b.castling |= 4
        if "q" in c_str:
            b.castling |= 8
        b.zobrist ^= Z_CASTLE[b.castling]
        ep_str = parts[3] if len(parts) > 3 else "-"
        if ep_str != "-" and len(ep_str) == 2:
            b.ep_sq = (int(ep_str[1]) - 1) * 8 + (ord(ep_str[0]) - 97)
            b.zobrist ^= Z_EP[b.ep_sq & 7]
        else:
            b.ep_sq = -1
            b.zobrist ^= Z_EP[8]
        b.halfmove = int(parts[4]) if len(parts) > 4 else 0
        return b

    def _sync_occ(self) -> None:
        p0, p1 = self.pieces[0], self.pieces[1]
        o0 = p0[0] | p0[1] | p0[2] | p0[3] | p0[4] | p0[5]
        o1 = p1[0] | p1[1] | p1[2] | p1[3] | p1[4] | p1[5]
        self.occ[0] = o0
        self.occ[1] = o1
        self.occ_all = o0 | o1

    def pawn_attacks(self, color: int) -> int:
        p = self.pieces[color][PAWN]
        if color == WHITE:
            left = (p & 0xFEFEFEFEFEFEFEFE) << 7
            right = (p & 0x7F7F7F7F7F7F7F7F) << 9
        else:
            left = (p & 0xFEFEFEFEFEFEFEFE) >> 9
            right = (p & 0x7F7F7F7F7F7F7F7F) >> 7
        return (left | right) & 0xFFFFFFFFFFFFFFFF

    def is_attacked(self, sq: int, by_color: int) -> bool:
        bp = self.pieces[by_color]
        if PAWN_ATK[1 - by_color][sq] & bp[PAWN]:
            return True
        if KNIGHT_MASK[sq] & bp[KNIGHT]:
            return True
        if KING_MASK[sq] & bp[KING]:
            return True
        mb = self.mailbox
        orth_sliders = bp[ROOK] | bp[QUEEN]
        if orth_sliders & ORTH_MAX_MASK[sq]:
            for d in (0, 1, 2, 3):
                for tsq in RAYS[d][sq]:
                    c = mb[tsq]
                    if c != -1:
                        if (orth_sliders >> tsq) & 1:
                            return True
                        break
        diag_sliders = bp[BISHOP] | bp[QUEEN]
        if diag_sliders & DIAG_MAX_MASK[sq]:
            for d in (4, 5, 6, 7):
                for tsq in RAYS[d][sq]:
                    c = mb[tsq]
                    if c != -1:
                        if (diag_sliders >> tsq) & 1:
                            return True
                        break
        return False

    def in_check(self, color: Optional[int] = None) -> bool:
        c = self.side if color is None else color
        k_bb = self.pieces[c][KING]
        if not k_bb:
            return False
        k_sq = (k_bb & -k_bb).bit_length() - 1
        return self.is_attacked(k_sq, 1 - c)

    def king_escape_dof(self, color: int) -> int:
        k_bb = self.pieces[color][KING]
        if not k_bb:
            return 0
        k_sq = (k_bb & -k_bb).bit_length() - 1
        ring = KING_MASK[k_sq] & ~self.occ[color]
        dof = 0
        enemy = 1 - color
        self.pieces[color][KING] = 0
        self.mailbox[k_sq] = -1
        while ring:
            lsb = ring & -ring
            ring ^= lsb
            tsq = lsb.bit_length() - 1
            if not self.is_attacked(tsq, enemy):
                dof += 1
        self.pieces[color][KING] = k_bb
        self.mailbox[k_sq] = (color << 3) | KING
        return dof

    def generate_pseudo_moves(self, captures_only: bool = False) -> List[int]:
        us = self.side
        them = 1 - us
        mb = self.mailbox
        occ_us = self.occ[us]
        occ_them = self.occ[them]
        moves: List[int] = []

        bb = occ_us
        while bb:
            lsb = bb & -bb
            bb ^= lsb
            sq = lsb.bit_length() - 1
            pt = mb[sq] & 7

            if pt == PAWN:
                ep_bit = (1 << self.ep_sq) if self.ep_sq != -1 else 0
                caps = PAWN_ATK[us][sq] & (occ_them | ep_bit)
                while caps:
                    c_lsb = caps & -caps
                    caps ^= c_lsb
                    tsq = c_lsb.bit_length() - 1
                    if tsq == self.ep_sq:
                        moves.append(pack_move(sq, tsq, 0, FLAG_EP))
                    elif (us == WHITE and tsq >= 56) or (us == BLACK and tsq <= 7):
                        for pr in (QUEEN, ROOK, BISHOP, KNIGHT):
                            moves.append(pack_move(sq, tsq, pr, 0))
                    else:
                        moves.append(pack_move(sq, tsq, 0, 0))
                if not captures_only:
                    step = sq + 8 if us == WHITE else sq - 8
                    if 0 <= step < 64 and mb[step] == -1:
                        if (us == WHITE and step >= 56) or (us == BLACK and step <= 7):
                            for pr in (QUEEN, ROOK, BISHOP, KNIGHT):
                                moves.append(pack_move(sq, step, pr, 0))
                        else:
                            moves.append(pack_move(sq, step, 0, 0))
                            if us == WHITE and 8 <= sq <= 15 and mb[sq + 16] == -1:
                                moves.append(pack_move(sq, sq + 16, 0, FLAG_DOUBLE))
                            elif us == BLACK and 48 <= sq <= 55 and mb[sq - 16] == -1:
                                moves.append(pack_move(sq, sq - 16, 0, FLAG_DOUBLE))

            elif pt == KNIGHT:
                t_mask = KNIGHT_MASK[sq] & (occ_them if captures_only else ~occ_us)
                while t_mask:
                    t_lsb = t_mask & -t_mask
                    t_mask ^= t_lsb
                    moves.append(pack_move(sq, t_lsb.bit_length() - 1))

            elif pt == KING:
                t_mask = KING_MASK[sq] & (occ_them if captures_only else ~occ_us)
                while t_mask:
                    t_lsb = t_mask & -t_mask
                    t_mask ^= t_lsb
                    moves.append(pack_move(sq, t_lsb.bit_length() - 1))
                if not captures_only and self.castling:
                    if us == WHITE and sq == 4:
                        if (self.castling & 1) and mb[5] == -1 and mb[6] == -1 and mb[7] == ((WHITE << 3) | ROOK):
                            if not self.is_attacked(4, BLACK) and not self.is_attacked(5, BLACK) and not self.is_attacked(6, BLACK):
                                moves.append(pack_move(4, 6, 0, FLAG_CASTLE_K))
                        if (self.castling & 2) and mb[3] == -1 and mb[2] == -1 and mb[1] == -1 and mb[0] == ((WHITE << 3) | ROOK):
                            if not self.is_attacked(4, BLACK) and not self.is_attacked(3, BLACK) and not self.is_attacked(2, BLACK):
                                moves.append(pack_move(4, 2, 0, FLAG_CASTLE_Q))
                    elif us == BLACK and sq == 60:
                        if (self.castling & 4) and mb[61] == -1 and mb[62] == -1 and mb[63] == ((BLACK << 3) | ROOK):
                            if not self.is_attacked(60, WHITE) and not self.is_attacked(61, WHITE) and not self.is_attacked(62, WHITE):
                                moves.append(pack_move(60, 62, 0, FLAG_CASTLE_K))
                        if (self.castling & 8) and mb[59] == -1 and mb[58] == -1 and mb[57] == -1 and mb[56] == ((BLACK << 3) | ROOK):
                            if not self.is_attacked(60, WHITE) and not self.is_attacked(59, WHITE) and not self.is_attacked(58, WHITE):
                                moves.append(pack_move(60, 58, 0, FLAG_CASTLE_Q))

            else:
                dirs = (0, 1, 2, 3) if pt == ROOK else ((4, 5, 6, 7) if pt == BISHOP else (0, 1, 2, 3, 4, 5, 6, 7))
                for d in dirs:
                    for tsq in RAYS[d][sq]:
                        c = mb[tsq]
                        if c == -1:
                            if not captures_only:
                                moves.append(pack_move(sq, tsq))
                        else:
                            if (c >> 3) == them:
                                moves.append(pack_move(sq, tsq))
                            break
        return moves

    def make_move(self, mv: int) -> Optional[Tuple]:
        us = self.side
        them = 1 - us
        f_sq, t_sq, promo, flags = unpack_move(mv)
        mb = self.mailbox
        moving_code = mb[f_sq]
        pt = moving_code & 7

        old_castle = self.castling
        old_ep = self.ep_sq
        old_half = self.halfmove
        old_zob = self.zobrist
        zob = old_zob

        self.pieces[us][pt] ^= 1 << f_sq
        mb[f_sq] = -1
        zob ^= Z_PIECE[us][pt][f_sq]

        cap_code = -1
        cap_sq = -1
        if flags == FLAG_EP:
            cap_sq = t_sq - 8 if us == WHITE else t_sq + 8
            cap_code = (them << 3) | PAWN
            self.pieces[them][PAWN] ^= 1 << cap_sq
            mb[cap_sq] = -1
            zob ^= Z_PIECE[them][PAWN][cap_sq]
        elif mb[t_sq] != -1:
            cap_sq = t_sq
            cap_code = mb[t_sq]
            cap_pt = cap_code & 7
            self.pieces[them][cap_pt] ^= 1 << t_sq
            zob ^= Z_PIECE[them][cap_pt][t_sq]

        placed_pt = promo if promo else pt
        self.pieces[us][placed_pt] ^= 1 << t_sq
        mb[t_sq] = (us << 3) | placed_pt
        zob ^= Z_PIECE[us][placed_pt][t_sq]

        if flags == FLAG_CASTLE_K:
            rf, rt = (7, 5) if us == WHITE else (63, 61)
            self.pieces[us][ROOK] ^= (1 << rf) | (1 << rt)
            mb[rf] = -1
            mb[rt] = (us << 3) | ROOK
            zob ^= Z_PIECE[us][ROOK][rf] ^ Z_PIECE[us][ROOK][rt]
        elif flags == FLAG_CASTLE_Q:
            rf, rt = (0, 3) if us == WHITE else (56, 59)
            self.pieces[us][ROOK] ^= (1 << rf) | (1 << rt)
            mb[rf] = -1
            mb[rt] = (us << 3) | ROOK
            zob ^= Z_PIECE[us][ROOK][rf] ^ Z_PIECE[us][ROOK][rt]

        self._sync_occ()

        new_castle = old_castle & CASTLE_MASK[f_sq] & CASTLE_MASK[t_sq]
        zob ^= Z_CASTLE[old_castle] ^ Z_CASTLE[new_castle]
        zob ^= Z_EP[old_ep & 7] if old_ep != -1 else Z_EP[8]
        if flags == FLAG_DOUBLE:
            new_ep = (f_sq + t_sq) >> 1
            zob ^= Z_EP[new_ep & 7]
        else:
            new_ep = -1
            zob ^= Z_EP[8]

        self.castling = new_castle
        self.ep_sq = new_ep
        self.halfmove = 0 if (pt == PAWN or cap_code != -1) else (old_half + 1)
        self.side = them
        self.zobrist = zob ^ Z_SIDE

        undo = (mv, moving_code, placed_pt, cap_code, cap_sq, old_castle, old_ep, old_half, old_zob)
        k_bb = self.pieces[us][KING]
        k_sq = (k_bb & -k_bb).bit_length() - 1
        if self.is_attacked(k_sq, them):
            self.unmake_move(undo)
            return None
        return undo

    def unmake_move(self, undo: Tuple) -> None:
        mv, moving_code, placed_pt, cap_code, cap_sq, old_castle, old_ep, old_half, old_zob = undo
        f_sq, t_sq, _, flags = unpack_move(mv)
        us = 1 - self.side
        them = self.side
        pt = moving_code & 7
        mb = self.mailbox

        self.side = us
        self.castling = old_castle
        self.ep_sq = old_ep
        self.halfmove = old_half
        self.zobrist = old_zob

        if flags == FLAG_CASTLE_K:
            rf, rt = (7, 5) if us == WHITE else (63, 61)
            self.pieces[us][ROOK] ^= (1 << rf) | (1 << rt)
            mb[rt] = -1
            mb[rf] = (us << 3) | ROOK
        elif flags == FLAG_CASTLE_Q:
            rf, rt = (0, 3) if us == WHITE else (56, 59)
            self.pieces[us][ROOK] ^= (1 << rf) | (1 << rt)
            mb[rt] = -1
            mb[rf] = (us << 3) | ROOK

        self.pieces[us][placed_pt] ^= 1 << t_sq
        mb[t_sq] = -1
        self.pieces[us][pt] ^= 1 << f_sq
        mb[f_sq] = moving_code

        if cap_code != -1:
            cap_pt = cap_code & 7
            self.pieces[them][cap_pt] ^= 1 << cap_sq
            mb[cap_sq] = cap_code

        self._sync_occ()

    def generate_legal_moves(self) -> List[int]:
        legal = []
        for mv in self.generate_pseudo_moves(False):
            u = self.make_move(mv)
            if u is not None:
                self.unmake_move(u)
                legal.append(mv)
        return legal

    def is_insufficient_material(self) -> bool:
        p0, p1 = self.pieces[0], self.pieces[1]
        if (p0[PAWN] | p1[PAWN] | p0[ROOK] | p1[ROOK] | p0[QUEEN] | p1[QUEEN]) != 0:
            return False
        minors = (p0[KNIGHT] | p0[BISHOP] | p1[KNIGHT] | p1[BISHOP]).bit_count()
        return minors <= 1
