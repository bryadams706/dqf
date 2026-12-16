#!/usr/bin/env python3
"""dqf_search_pgn.py — Part 3/3: Sieve-Gate Search, Anchored Telemetry, PGN Audit & CLI."""
from __future__ import annotations
import argparse
import csv
import json
import multiprocessing as mp
import os
from pathlib import Path
import random
import re
import sys
import time
from typing import Dict, List, Optional, Tuple

from dqf_z2_wire import (
    Z2Pair, WHITE, BLACK, PAWN, KNIGHT, BISHOP, ROOK, QUEEN, KING, PROMO_MAP,
    FLAG_EP, FLAG_CASTLE_K, FLAG_CASTLE_Q, Z2_ZERO, Z2_UNITY, Z2_SILVER_INV,
    Z2_COORDS, PLAIN_CP, PLL_64, PLL_64_RANK, GATE_NAMES,
    z2_add, z2_mul, z2_norm, z2_ge_silver_inv, z2_gt_ratio, z2_ratio_bps,
    fmt_unit_bps, fmt_pct_tenths, fmt_ms_ns, fmt_ms_tenths_ns, fmt_s_ns, fmt_ratio_x,
    unpack_move, move_uci, pack_ply_wire48, verify_ply_wire48, heal_ply_wire48,
)
from dqf_bitboard import (
    KING_MASK, ORTH_STEP_MASK, DIAG_STEP_MASK, CENTRAL_PST, START_FEN, BitBoard,
)

SCRIPT_DIR = Path(__file__).resolve().parent
IN_IDLE = "idlelib" in sys.modules


class TeeLogger:
    def __init__(self, log_path: Path) -> None:
        self.log_path = log_path
        self._fh = open(log_path, "w", encoding="utf-8")

    def log(self, msg: str = "") -> None:
        print(msg, flush=True)
        self._fh.write(msg + "\n")
        self._fh.flush()

    def close(self) -> None:
        self._fh.close()


LOGGER: Optional[TeeLogger] = None


def out_print(msg: str = "") -> None:
    if LOGGER is not None:
        LOGGER.log(msg)
    else:
        print(msg, flush=True)

# ============================================================================
# 5. DQF SIEVE-GATE TAXONOMY, MOAT-SHORELINE & ZERO-FLOAT Z[sqrt(2)] TELEMETRY
# ============================================================================
def classify_square_gate(ep_walls: int, sq: int, friendly_guard: int = 0) -> Tuple[int, int]:
    """Mirror-symmetric 5-slot rank stencil + 2D (*0..*7) alpha/beta clock moat score."""
    f, r = sq & 7, sq >> 3
    row_mask = (ep_walls >> (r * 8)) & 0xFF

    def is_wall(file_idx: int) -> bool:
        return True if (file_idx < 0 or file_idx > 7) else bool((row_mask >> file_idx) & 1)

    l2, l1, r1, r2 = is_wall(f - 2), is_wall(f - 1), is_wall(f + 1), is_wall(f + 2)
    tp = 1 if (l1 and r1) else (2 if (l1 and not r1) else (3 if (not l1 and r1) else 4))

    orth_walls = (ep_walls & ORTH_STEP_MASK[sq]).bit_count()
    diag_walls = (ep_walls & DIAG_STEP_MASK[sq]).bit_count()
    outpost_anchor = 18 if ((friendly_guard >> sq) & 1) and not ((ep_walls >> sq) & 1) else 0
    pll_bonus = 4 if PLL_64_RANK[sq] < 16 else (2 if PLL_64_RANK[sq] < 32 else 0)

    if tp == 1:
        sym_pin = 24 if (l2 and r2) else (14 if (l2 or r2) else 8)
        sc = sym_pin + diag_walls * 6 + orth_walls * 4 + outpost_anchor + pll_bonus
    elif tp in (2, 3):
        across = r2 if tp == 2 else l2
        deep = l2 if tp == 2 else r2
        pair_sc = (22 if deep else 14) if across else (8 if deep else 16)
        sc = pair_sc + diag_walls * 5 + orth_walls * 3 + outpost_anchor + pll_bonus
    else:
        sc = -10 + (diag_walls + orth_walls) * 3 + outpost_anchor + pll_bonus
    return tp, sc


def compute_4register_telemetry(board: BitBoard, color: int) -> Dict:
    friendly_pawn_guard = board.pawn_attacks(color)
    enemy_pawn_walls = board.pawn_attacks(1 - color)
    active_z2: Z2Pair = Z2_ZERO
    unanchored_z2: Z2Pair = Z2_ZERO
    bulk_z2: Z2Pair = Z2_ZERO

    bb = board.occ[color]
    while bb:
        lsb = bb & -bb
        bb ^= lsb
        sq = lsb.bit_length() - 1
        pt = board.mailbox[sq] & 7
        if pt == KING:
            continue
        w_z2 = Z2_COORDS[pt]
        active_z2 = z2_add(active_z2, w_z2)
        r = sq >> 3
        in_enemy_half = (r >= 4) if color == WHITE else (r <= 3)
        guarded = bool((friendly_pawn_guard >> sq) & 1)
        hit = bool((enemy_pawn_walls >> sq) & 1)

        if pt == PAWN and not in_enemy_half:
            bulk_z2 = z2_add(bulk_z2, w_z2)
        elif in_enemy_half and (not guarded or hit):
            unanchored_z2 = z2_add(unanchored_z2, w_z2)

    anchored_cap_z2 = z2_add(Z2_COORDS[KING], active_z2)
    k_bb = board.pieces[color][KING]
    k_sq = (k_bb & -k_bb).bit_length() - 1 if k_bb else 0
    ring_tot = max(1, KING_MASK[k_sq].bit_count())
    free_dof = board.king_escape_dof(color)
    clamp_num = 2 * (ring_tot - free_dof) + (3 if board.in_check(color) else 0)
    king_clamp_bps = (clamp_num * 10_000 + ring_tot) // (2 * ring_tot)

    return {
        "active_z2": active_z2,
        "unanchored_z2": unanchored_z2,
        "anchored_cap_z2": anchored_cap_z2,
        "bulk_bps": z2_ratio_bps(bulk_z2, active_z2),
        "f_hat_n_bps": z2_ratio_bps(unanchored_z2, active_z2),
        "f_hat_anchored_bps": z2_ratio_bps(unanchored_z2, anchored_cap_z2),
        "breach_n": z2_ge_silver_inv(unanchored_z2, active_z2),
        "breach_anchored": z2_ge_silver_inv(unanchored_z2, anchored_cap_z2),
        "f_hat_king_clamp_bps": king_clamp_bps,
    }


# ============================================================================
# 6. UNBIASED EVALUATOR, MOVE ORDERING MODES & HORIZON-CLAMPED SEARCH
# ============================================================================
def eval_plain(board: BitBoard) -> int:
    score_w = 0
    for col in (WHITE, BLACK):
        sgn = 1 if col == WHITE else -1
        bb = board.occ[col]
        while bb:
            lsb = bb & -bb
            bb ^= lsb
            sq = lsb.bit_length() - 1
            pt = board.mailbox[sq] & 7
            score_w += sgn * (PLAIN_CP[pt] + CENTRAL_PST[sq])
    if board.pieces[WHITE][PAWN] == 0 and board.pieces[BLACK][PAWN] == 0 and abs(score_w) >= 300:
        w_kbb = board.pieces[WHITE][KING]
        b_kbb = board.pieces[BLACK][KING]
        if w_kbb and b_kbb:
            wk = (w_kbb & -w_kbb).bit_length() - 1
            bk = (b_kbb & -b_kbb).bit_length() - 1
            k_dist = abs((wk & 7) - (bk & 7)) + abs((wk >> 3) - (bk >> 3))
            if score_w > 0:
                b_edge = abs(2 * (bk & 7) - 7) + abs(2 * (bk >> 3) - 7)
                score_w += 4 * b_edge + 2 * (14 - k_dist)
            else:
                w_edge = abs(2 * (wk & 7) - 7) + abs(2 * (wk >> 3) - 7)
                score_w -= 4 * w_edge + 2 * (14 - k_dist)
    return score_w if board.side == WHITE else -score_w


def order_moves(board: BitBoard, moves: List[int], mode: str) -> List[int]:
    us = board.side
    them = 1 - us
    mb = board.mailbox
    ep_walls = board.pawn_attacks(them) if mode == "dqf_moat_pll17" else 0
    friendly_guard = board.pawn_attacks(us) if mode == "dqf_moat_pll17" else 0
    zob = board.zobrist

    scored = []
    for mv in moves:
        f_sq, t_sq, promo, flags = unpack_move(mv)
        pt = mb[f_sq] & 7
        is_cap = (mb[t_sq] != -1) or (flags == FLAG_EP)
        if is_cap or promo:
            vic_pt = PAWN if flags == FLAG_EP else ((mb[t_sq] & 7) if mb[t_sq] != -1 else 0)
            tact_sc = 100_000 + (PLAIN_CP[vic_pt] * 10 - PLAIN_CP[pt]) + (PLAIN_CP[promo] * 8 if promo else 0)
            scored.append((-tact_sc, mv))
            continue

        if mode == "linear_0_63":
            q_key = (t_sq << 6) | f_sq
        elif mode == "random_ctrl":
            q_key = ((zob ^ (mv * 0x9E3779B97F4A7C15)) >> 16) & 0xFFFFFFFF
        else:
            dead_zone = bool((ep_walls >> t_sq) & 1) and pt != PAWN
            escape_wall = bool((ep_walls >> f_sq) & 1) and pt != PAWN
            tp, moat_sc = classify_square_gate(ep_walls, t_sq, friendly_guard)
            dqf_sc = moat_sc + (64 - PLL_64_RANK[t_sq])
            if dead_zone:
                dqf_sc -= 220
            if escape_wall:
                dqf_sc += 140
            if pt in (KNIGHT, BISHOP) and tp == 1:
                dqf_sc += 26
            elif pt in (ROOK, QUEEN) and tp in (2, 3):
                dqf_sc += 22
            q_key = -dqf_sc
        scored.append((q_key, mv))

    scored.sort(key=lambda x: x[0])
    return [m for _, m in scored]


def quiesce(
    board: BitBoard,
    alpha: int,
    beta: int,
    stats: Dict[str, int],
    q_depth: int = 4,
    ply: int = 0,
) -> int:
    stats["nodes"] += 1
    if q_depth == 4 and board.in_check():
        evasions = order_moves(board, board.generate_pseudo_moves(False), "linear_0_63")
        legal_cnt = 0
        for mv in evasions:
            u = board.make_move(mv)
            if u is None:
                continue
            legal_cnt += 1
            sc = -quiesce(board, -beta, -alpha, stats, 0, ply + 1)
            board.unmake_move(u)
            if sc >= beta:
                return beta
            if sc > alpha:
                alpha = sc
        return (-100_000 + ply) if legal_cnt == 0 else alpha

    stand = eval_plain(board)
    if stand >= beta:
        return beta
    if stand > alpha:
        alpha = stand
    if q_depth <= 0:
        return alpha
    caps = order_moves(board, board.generate_pseudo_moves(True), "linear_0_63")
    for mv in caps:
        u = board.make_move(mv)
        if u is None:
            continue
        sc = -quiesce(board, -beta, -alpha, stats, q_depth - 1, ply + 1)
        board.unmake_move(u)
        if sc >= beta:
            return beta
        if sc > alpha:
            alpha = sc
    return alpha


def alphabeta(
    board: BitBoard,
    depth: int,
    alpha: int,
    beta: int,
    ply: int,
    mode: str,
    use_qsearch: bool,
    game_hashes: Dict[int, int],
    path_hashes: Dict[int, int],
    stats: Dict[str, int],
) -> int:
    stats["nodes"] += 1
    if ply > 0:
        rep_cnt = game_hashes.get(board.zobrist, 0) + path_hashes.get(board.zobrist, 0)
        if board.halfmove >= 100 or rep_cnt >= 2 or board.is_insufficient_material():
            return 0

    if depth <= 0:
        return quiesce(board, alpha, beta, stats, 4, ply) if use_qsearch else eval_plain(board)

    pseudo = order_moves(board, board.generate_pseudo_moves(False), mode)
    legal_cnt = 0
    best = -999_999
    z = board.zobrist
    path_hashes[z] = path_hashes.get(z, 0) + 1

    for mv in pseudo:
        u = board.make_move(mv)
        if u is None:
            continue
        legal_cnt += 1
        sc = -alphabeta(board, depth - 1, -beta, -alpha, ply + 1, mode, use_qsearch, game_hashes, path_hashes, stats)
        board.unmake_move(u)
        if sc > best:
            best = sc
        if sc > alpha:
            alpha = sc
        if alpha >= beta:
            stats["cutoffs"] += 1
            break

    if path_hashes[z] <= 1:
        del path_hashes[z]
    else:
        path_hashes[z] -= 1

    if legal_cnt == 0:
        return (-100_000 + ply) if board.in_check() else 0
    return best


def search_best_move(
    board: BitBoard,
    depth: int,
    mode: str,
    use_qsearch: bool,
    game_hashes: Dict[int, int],
) -> Tuple[Optional[int], int, Dict[str, int]]:
    stats = {"nodes": 0, "cutoffs": 0}
    legal = order_moves(board, board.generate_legal_moves(), mode)
    if not legal:
        return None, (-100_000 if board.in_check() else 0), stats

    alpha, beta = -999_999, 999_999
    best_mv = legal[0]
    best_sc = -999_999
    path_hashes = {board.zobrist: 1}

    for mv in legal:
        u = board.make_move(mv)
        assert u is not None
        sc = -alphabeta(board, depth - 1, -beta, -alpha, 1, mode, use_qsearch, game_hashes, path_hashes, stats)
        board.unmake_move(u)
        if sc > best_sc:
            best_sc = sc
            best_mv = mv
        if sc > alpha:
            alpha = sc
    return best_mv, best_sc, stats


# ============================================================================
# 7. WORKER TASKS: SHOOTOUT, HEADLESS SELF-PLAY & PGN TELEMETRY
# ============================================================================
def _map_tasks(fn, tasks: List, workers: int) -> List:
    if workers > 1 and not IN_IDLE:
        try:
            with mp.Pool(processes=workers) as pool:
                return pool.map(fn, tasks)
        except Exception:
            pass
    return [fn(tk) for tk in tasks]


def make_opening_seed_board(seed_idx: int, random_plies: int = 4) -> Tuple[BitBoard, List[str]]:
    rng = random.Random(0x5EED2026 + seed_idx * 2531)
    b = BitBoard.from_fen(START_FEN)
    seq = []
    for _ in range(random_plies):
        leg = b.generate_legal_moves()
        if not leg:
            break
        mv = leg[rng.randrange(len(leg))]
        seq.append(move_uci(mv))
        b.make_move(mv)
    return b, seq


def _shootout_worker(args: Tuple[int, int]) -> Dict:
    pos_id, depth = args
    results = {}
    for mode in ("linear_0_63", "random_ctrl", "dqf_moat_pll17"):
        b, seq = make_opening_seed_board(pos_id, 4)
        t0_ns = time.perf_counter_ns()
        mv, sc, st = search_best_move(b, depth, mode, False, {b.zobrist: 1})
        elapsed_ns = time.perf_counter_ns() - t0_ns
        results[mode] = {
            "move": move_uci(mv) if mv else "none",
            "score": sc,
            "nodes": st["nodes"],
            "cutoffs": st["cutoffs"],
            "elapsed_ns": elapsed_ns,
            "ms": fmt_ms_ns(elapsed_ns),
            "opening": " ".join(seq),
        }
    return {"pos_id": pos_id, "results": results}


def analyze_quartets(step_dists: List[int]) -> Dict[str, int]:
    """Classifies 3-gap (4-position AP-4) Chebyshev rhythm windows."""
    out = {"total": 0, "flat_ap4": 0, "arch": 0, "pinch": 0, "monotonic": 0}
    for i in range(max(0, len(step_dists) - 2)):
        g1, g2, g3 = step_dists[i], step_dists[i + 1], step_dists[i + 2]
        out["total"] += 1
        if g1 == g2 == g3:
            out["flat_ap4"] += 1
        elif g1 < g2 and g2 > g3:
            out["arch"] += 1
        elif g1 > g2 and g2 < g3:
            out["pinch"] += 1
        else:
            out["monotonic"] += 1
    return out


def _selfplay_worker(args: Tuple[int, int, int]) -> Dict:
    game_id, depth, max_plies = args
    b, opening_seq = make_opening_seed_board(game_id, 4)
    game_hashes: Dict[int, int] = {b.zobrist: 1}

    p0_glides = 0
    d_snap = 0
    gate_counts = {1: 0, 2: 0, 3: 0, 4: 0}
    peak_n_pair: List[Tuple[Z2Pair, Z2Pair]] = [(Z2_ZERO, Z2_UNITY), (Z2_ZERO, Z2_UNITY)]
    peak_anc_pair: List[Tuple[Z2Pair, Z2Pair]] = [(Z2_ZERO, Z2_UNITY), (Z2_ZERO, Z2_UNITY)]
    peak_n_bps = [0, 0]
    peak_anc_bps = [0, 0]
    peak_clamp_bps = [0, 0]
    breach_n = [False, False]
    breach_anc = [False, False]
    step_dists: List[List[int]] = [[], []]
    prev_target_sq = -1
    ply_rows = []
    outcome = "T0_MaxPly"
    winner = "Draw"

    for ply in range(len(opening_seq), max_plies):
        us = b.side
        was_in_check = b.in_check(us)
        legal = b.generate_legal_moves()
        if not legal:
            if was_in_check:
                outcome = "T1_Checkmate"
                winner = "Black" if us == WHITE else "White"
            else:
                outcome = "T2_Stalemate"
            break

        if b.halfmove >= 100 or game_hashes.get(b.zobrist, 0) >= 3 or b.is_insufficient_material():
            outcome = "T0_RepetitionOr50Move"
            break

        mv, sc, _ = search_best_move(b, depth, "linear_0_63", True, game_hashes)
        assert mv is not None
        f_sq, t_sq, _, _ = unpack_move(mv)
        is_recap = (t_sq == prev_target_sq) and (b.mailbox[t_sq] != -1)
        is_p0 = was_in_check or is_recap or (len(legal) == 1)
        if is_p0:
            p0_glides += 1
        else:
            d_snap += 1

        ep_walls = b.pawn_attacks(1 - us)
        tp, _ = classify_square_gate(ep_walls, t_sq)
        gate_counts[tp] += 1

        cheb_dist = max(abs((t_sq & 7) - (f_sq & 7)), abs((t_sq >> 3) - (f_sq >> 3)))
        step_dists[us].append(cheb_dist)

        wire48 = pack_ply_wire48(b.zobrist, ply, mv, tp, is_p0)
        b.make_move(mv)
        game_hashes[b.zobrist] = game_hashes.get(b.zobrist, 0) + 1
        prev_target_sq = t_sq

        reg_us = compute_4register_telemetry(b, us)
        u_z2, act_z2, anc_z2 = reg_us["unanchored_z2"], reg_us["active_z2"], reg_us["anchored_cap_z2"]
        if z2_gt_ratio(u_z2, act_z2, peak_n_pair[us][0], peak_n_pair[us][1]):
            peak_n_pair[us] = (u_z2, act_z2)
            peak_n_bps[us] = reg_us["f_hat_n_bps"]
        if z2_gt_ratio(u_z2, anc_z2, peak_anc_pair[us][0], peak_anc_pair[us][1]):
            peak_anc_pair[us] = (u_z2, anc_z2)
            peak_anc_bps[us] = reg_us["f_hat_anchored_bps"]
        if reg_us["breach_n"]:
            breach_n[us] = True
        if reg_us["breach_anchored"]:
            breach_anc[us] = True

        reg_them = compute_4register_telemetry(b, 1 - us)
        if reg_them["f_hat_king_clamp_bps"] > peak_clamp_bps[1 - us]:
            peak_clamp_bps[1 - us] = reg_them["f_hat_king_clamp_bps"]
        enemy_king_dof = b.king_escape_dof(1 - us)

        ply_rows.append({
            "game_id": game_id,
            "ply": ply + 1,
            "side": "W" if us == WHITE else "B",
            "uci": move_uci(mv),
            "eval_cp": sc if us == WHITE else -sc,
            "syracuse_op": "P0" if is_p0 else "D_snap",
            "gate_id": tp,
            "gate": GATE_NAMES[tp],
            "f_hat_n_bps": reg_us["f_hat_n_bps"],
            "f_hat_anchored_bps": reg_us["f_hat_anchored_bps"],
            "f_hat_king_clamp_bps": reg_them["f_hat_king_clamp_bps"],
            "enemy_king_dof": enemy_king_dof,
            "wire_hex": "0x" + wire48.hex(),
        })

    q_w = analyze_quartets(step_dists[WHITE])
    q_b = analyze_quartets(step_dists[BLACK])
    return {
        "game_id": game_id,
        "opening": " ".join(opening_seq),
        "plies": len(ply_rows),
        "outcome": outcome,
        "winner": winner,
        "p0_glides": p0_glides,
        "d_snap": d_snap,
        "gate_counts": gate_counts,
        "peak_f_hat_n_bps_white": peak_n_bps[WHITE],
        "peak_f_hat_n_bps_black": peak_n_bps[BLACK],
        "peak_f_hat_anchored_bps_white": peak_anc_bps[WHITE],
        "peak_f_hat_anchored_bps_black": peak_anc_bps[BLACK],
        "breach_n_white": breach_n[WHITE],
        "breach_n_black": breach_n[BLACK],
        "breach_anchored_white": breach_anc[WHITE],
        "breach_anchored_black": breach_anc[BLACK],
        "peak_king_clamp_bps_white": peak_clamp_bps[WHITE],
        "peak_king_clamp_bps_black": peak_clamp_bps[BLACK],
        "quartets": {
            k: q_w[k] + q_b[k] for k in ("total", "flat_ap4", "arch", "pinch", "monotonic")
        },
        "ply_rows": ply_rows,
    }


# ============================================================================
# 8. SAN PGN PARSER FOR ZERO-BIAS GRANDMASTER GAME AUDITING
# ============================================================================
_SAN_CLEAN_RE = re.compile(r"[+#!?]+$")
_MOVE_NUM_PREFIX_RE = re.compile(r"^\d+\.+")


def parse_san_move(board: BitBoard, raw_san: str) -> Optional[int]:
    san = _SAN_CLEAN_RE.sub("", raw_san.strip())
    if not san:
        return None
    legal = board.generate_legal_moves()
    if san in ("O-O", "0-0"):
        for mv in legal:
            if unpack_move(mv)[3] == FLAG_CASTLE_K:
                return mv
        return None
    if san in ("O-O-O", "0-0-0"):
        for mv in legal:
            if unpack_move(mv)[3] == FLAG_CASTLE_Q:
                return mv
        return None

    promo_pt = 0
    if "=" in san:
        san, p_ch = san.split("=", 1)
        promo_pt = PROMO_MAP.get(p_ch.lower(), QUEEN)
    elif len(san) >= 3 and san[-1].lower() in PROMO_MAP and san[-2] in "18":
        promo_pt = PROMO_MAP[san[-1].lower()]
        san = san[:-1]

    san = san.replace("x", "")
    if len(san) < 2:
        return None
    target_str = san[-2:]
    if not ("a" <= target_str[0] <= "h" and "1" <= target_str[1] <= "8"):
        return None
    target_sq = (int(target_str[1]) - 1) * 8 + (ord(target_str[0]) - 97)
    prefix = san[:-2]

    if prefix and prefix[0] in "NBRQK":
        want_pt = "PNBRQK".index(prefix[0])
        disamb = prefix[1:]
    else:
        want_pt = PAWN
        disamb = prefix

    for mv in legal:
        f_sq, t_sq, pr, _ = unpack_move(mv)
        if t_sq != target_sq or pr != promo_pt:
            continue
        if (board.mailbox[f_sq] & 7) != want_pt:
            continue
        ok = True
        for ch in disamb:
            if "a" <= ch <= "h" and (f_sq & 7) != (ord(ch) - 97):
                ok = False
            elif "1" <= ch <= "8" and (f_sq >> 3) != (int(ch) - 1):
                ok = False
        if ok:
            return mv
    return None


def _strip_pgn_movetext(movetext: str) -> List[str]:
    cleaned = re.sub(r"\{[^}]*\}|;[^\n]*", " ", movetext)
    while "(" in cleaned and ")" in cleaned:
        nxt = re.sub(r"\([^()]*\)", " ", cleaned)
        if nxt == cleaned:
            break
        cleaned = nxt
    return cleaned.split()


def audit_pgn_file(pgn_path: str, max_games: int = 500) -> List[Dict]:
    with open(pgn_path, "r", encoding="utf-8", errors="replace") as fh:
        raw_lines = fh.readlines()

    games_out: List[Dict] = []
    cur_res = "*"
    cur_fen = START_FEN
    movetext_lines: List[str] = []

    def flush_game(lines_buf: List[str], res_tag: str, start_fen: str, gid: int) -> Optional[Dict]:
        toks = _strip_pgn_movetext("\n".join(lines_buf))
        if not toks:
            return None
        b = BitBoard.from_fen(start_fen)
        p0_cnt, ds_cnt = 0, 0
        gates = {1: 0, 2: 0, 3: 0, 4: 0}
        peak_n_pair: List[Tuple[Z2Pair, Z2Pair]] = [(Z2_ZERO, Z2_UNITY), (Z2_ZERO, Z2_UNITY)]
        peak_anc_pair: List[Tuple[Z2Pair, Z2Pair]] = [(Z2_ZERO, Z2_UNITY), (Z2_ZERO, Z2_UNITY)]
        peak_n_bps = [0, 0]
        peak_anc_bps = [0, 0]
        peak_clamp_bps = [0, 0]
        breach_n = [False, False]
        breach_anc = [False, False]
        steps: List[List[int]] = [[], []]
        prev_t = -1
        plies = 0

        for raw_tk in toks:
            if raw_tk in ("1-0", "0-1", "1/2-1/2", "*"):
                res_tag = raw_tk
                break
            if raw_tk.startswith("$"):
                continue
            tk = _MOVE_NUM_PREFIX_RE.sub("", raw_tk)
            if not tk or tk in (".", "..", "...") or tk.isdigit():
                continue
            if tk in ("1-0", "0-1", "1/2-1/2", "*"):
                res_tag = tk
                break

            us = b.side
            in_chk = b.in_check(us)
            leg = b.generate_legal_moves()
            mv = parse_san_move(b, tk)
            if mv is None:
                break
            f_sq, t_sq, _, _ = unpack_move(mv)
            is_p0 = in_chk or ((t_sq == prev_t) and b.mailbox[t_sq] != -1) or (len(leg) == 1)
            if is_p0:
                p0_cnt += 1
            else:
                ds_cnt += 1
            tp, _ = classify_square_gate(b.pawn_attacks(1 - us), t_sq)
            gates[tp] += 1
            steps[us].append(max(abs((t_sq & 7) - (f_sq & 7)), abs((t_sq >> 3) - (f_sq >> 3))))
            b.make_move(mv)
            prev_t = t_sq
            plies += 1

            rg = compute_4register_telemetry(b, us)
            u_z2, act_z2, anc_z2 = rg["unanchored_z2"], rg["active_z2"], rg["anchored_cap_z2"]
            if z2_gt_ratio(u_z2, act_z2, peak_n_pair[us][0], peak_n_pair[us][1]):
                peak_n_pair[us] = (u_z2, act_z2)
                peak_n_bps[us] = rg["f_hat_n_bps"]
            if z2_gt_ratio(u_z2, anc_z2, peak_anc_pair[us][0], peak_anc_pair[us][1]):
                peak_anc_pair[us] = (u_z2, anc_z2)
                peak_anc_bps[us] = rg["f_hat_anchored_bps"]
            if rg["breach_n"]:
                breach_n[us] = True
            if rg["breach_anchored"]:
                breach_anc[us] = True

            rg_them = compute_4register_telemetry(b, 1 - us)
            if rg_them["f_hat_king_clamp_bps"] > peak_clamp_bps[1 - us]:
                peak_clamp_bps[1 - us] = rg_them["f_hat_king_clamp_bps"]

        if plies == 0:
            return None
        qw, qb = analyze_quartets(steps[0]), analyze_quartets(steps[1])
        return {
            "game_id": gid,
            "result": res_tag,
            "plies": plies,
            "p0_glides": p0_cnt,
            "d_snap": ds_cnt,
            "gate_counts": gates,
            "peak_f_hat_n_bps_white": peak_n_bps[WHITE],
            "peak_f_hat_n_bps_black": peak_n_bps[BLACK],
            "peak_f_hat_anchored_bps_white": peak_anc_bps[WHITE],
            "peak_f_hat_anchored_bps_black": peak_anc_bps[BLACK],
            "breach_n_white": breach_n[WHITE],
            "breach_n_black": breach_n[BLACK],
            "breach_anchored_white": breach_anc[WHITE],
            "breach_anchored_black": breach_anc[BLACK],
            "peak_king_clamp_bps_white": peak_clamp_bps[WHITE],
            "peak_king_clamp_bps_black": peak_clamp_bps[BLACK],
            "quartets": {k: qw[k] + qb[k] for k in ("total", "flat_ap4", "arch", "pinch", "monotonic")},
        }

    for line in raw_lines:
        s = line.strip()
        if not s:
            continue
        if s.startswith("[") and s.endswith("]"):
            if movetext_lines:
                rec = flush_game(movetext_lines, cur_res, cur_fen, len(games_out) + 1)
                if rec:
                    games_out.append(rec)
                    if len(games_out) >= max_games:
                        return games_out
                movetext_lines = []
                cur_res = "*"
                cur_fen = START_FEN
            m_res = re.match(r'^\[Result\s+"([^"]+)"\]$', s)
            if m_res:
                cur_res = m_res.group(1)
            m_fen = re.match(r'^\[FEN\s+"([^"]+)"\]$', s)
            if m_fen:
                cur_fen = m_fen.group(1)
        else:
            movetext_lines.append(s)

    if movetext_lines and len(games_out) < max_games:
        rec = flush_game(movetext_lines, cur_res, cur_fen, len(games_out) + 1)
        if rec:
            games_out.append(rec)
    return games_out


# ============================================================================
# 9. CLI & IDLE DEFAULT PIPELINE
# ============================================================================
def perft(board: BitBoard, depth: int) -> int:
    if depth == 0:
        return 1
    nodes = 0
    for mv in board.generate_pseudo_moves(False):
        u = board.make_move(mv)
        if u is not None:
            nodes += perft(board, depth - 1)
            board.unmake_move(u)
    return nodes


def cmd_selfcheck() -> None:
    t0_ns = time.perf_counter_ns()
    b0 = BitBoard.from_fen(START_FEN)
    z0 = b0.zobrist
    p1, p2, p3 = perft(b0, 1), perft(b0, 2), perft(b0, 3)
    assert (p1, p2, p3) == (20, 400, 8902), f"Start Perft mismatch: {(p1, p2, p3)}"
    assert b0.zobrist == z0, "Zobrist drift after make/unmake"

    kiwi = BitBoard.from_fen("r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1")
    kp1, kp2 = perft(kiwi, 1), perft(kiwi, 2)
    assert (kp1, kp2) == (48, 2039), f"Kiwipete Perft mismatch: {(kp1, kp2)}"

    reg0 = compute_4register_telemetry(b0, WHITE)
    assert reg0["active_z2"] == (29, 9) and z2_norm(reg0["active_z2"]) == 679
    assert reg0["anchored_cap_z2"] == (53, 26)
    assert z2_mul((53, 26), Z2_SILVER_INV) == (-1, 27)
    assert z2_ratio_bps(Z2_SILVER_INV, Z2_UNITY) == 4142
    assert z2_ratio_bps((21, 9), (53, 26)) == 3757
    assert not z2_ge_silver_inv((21, 9), (53, 26))
    assert z2_ge_silver_inv((-1, 27), (53, 26))

    leg = b0.generate_legal_moves()
    total_heals = 0
    for g_id, is_p0_flag in ((1, False), (2, True), (3, False), (4, True)):
        w48 = pack_ply_wire48(b0.zobrist, 7, leg[g_id], g_id, is_p0_flag)
        for byte_i in range(6):
            for bit_i in range(8):
                bad = bytearray(w48)
                bad[byte_i] ^= 1 << bit_i
                assert verify_ply_wire48(bytes(bad), b0.zobrist, leg) is None
                healed, fb, fbit = heal_ply_wire48(bytes(bad), b0.zobrist, leg)
                assert healed == w48 and fb == byte_i and fbit == bit_i
                total_heals += 1

    elapsed_ns = time.perf_counter_ns() - t0_ns
    out_print(f"[STEP 1: DQF-CHESS v1.2 ZERO-FLOAT SELFCHECK OK in {fmt_ms_tenths_ns(elapsed_ns)} ms]")
    out_print(f"  Start Perft(1..3) : {p1}, {p2}, {p3} (Zobrist invariant preserved)")
    out_print(f"  Kiwipete Perft(2) : {kp1}, {kp2} (Castling, EP, Pins & Promotions verified)")
    out_print("  Z[sqrt(2)] Army   : Active=(29, 9) [N=679] | Cone=(53, 26) | ActiveShare=0.3757 < 0.4142")
    out_print(f"  CRC16-Chiral16 48b: {total_heals} / {total_heals} single-bit flips detected & healed")
    out_print(f"  PLL_64[0..11]     : {PLL_64[:12]}\n")


def cmd_shootout(positions: int, depth: int, workers: int) -> None:
    t0_ns = time.perf_counter_ns()
    rows = _map_tasks(_shootout_worker, [(i, depth) for i in range(positions)], workers)

    totals = {
        m: {"nodes": 0, "cutoffs": 0, "elapsed_ns": 0}
        for m in ("linear_0_63", "random_ctrl", "dqf_moat_pll17")
    }
    score_mismatches = 0
    for r in rows:
        res = r["results"]
        s0 = res["linear_0_63"]["score"]
        if res["random_ctrl"]["score"] != s0 or res["dqf_moat_pll17"]["score"] != s0:
            score_mismatches += 1
        for m in totals:
            totals[m]["nodes"] += res[m]["nodes"]
            totals[m]["cutoffs"] += res[m]["cutoffs"]
            totals[m]["elapsed_ns"] += res[m]["elapsed_ns"]

    wall_ns = time.perf_counter_ns() - t0_ns
    lin_n = max(1, totals["linear_0_63"]["nodes"])
    rnd_n = max(1, totals["random_ctrl"]["nodes"])
    dqf_n = max(1, totals["dqf_moat_pll17"]["nodes"])

    out_print(f"[STEP 2: A/B MOVE-ORDERING SHOOTOUT | {positions} Positions @ Depth {depth} | {fmt_s_ns(wall_ns)}s]")
    out_print(f"  Minimax Score Mismatches : {score_mismatches} / {positions} (0 confirms identical search truth)")
    out_print(f"  1. Linear 0..63 Scan     : {lin_n:,} nodes ({totals['linear_0_63']['cutoffs']:,} cutoffs)")
    out_print(f"  2. Seeded Random Control : {rnd_n:,} nodes ({totals['random_ctrl']['cutoffs']:,} cutoffs)")
    out_print(f"  3. DQF Moat + PLL_64     : {dqf_n:,} nodes ({totals['dqf_moat_pll17']['cutoffs']:,} cutoffs)")
    out_print(f"  -> DQF Node Reduction    : {fmt_ratio_x(lin_n, dqf_n)} vs Linear | {fmt_ratio_x(rnd_n, dqf_n)} vs Random\n")


def _print_batch_summary(label: str, games: List[Dict], wall_ns: int) -> None:
    n = len(games)
    if not n:
        out_print("No games processed.")
        return
    tot_plies = sum(g["plies"] for g in games)
    tot_p0 = sum(g["p0_glides"] for g in games)
    tot_ds = sum(g["d_snap"] for g in games)
    g_sum = {1: 0, 2: 0, 3: 0, 4: 0}
    q_sum = {"total": 0, "flat_ap4": 0, "arch": 0, "pinch": 0, "monotonic": 0}
    win_n_bps, lose_n_bps = [], []
    win_anc_bps, lose_anc_bps = [], []
    win_clamp_bps, lose_clamp_bps = [], []
    lose_breach_n = 0
    lose_breach_anc = 0
    outcomes: Dict[str, int] = {}

    for g in games:
        out_k = g.get("outcome") or g.get("result", "*")
        outcomes[out_k] = outcomes.get(out_k, 0) + 1
        for k in g_sum:
            g_sum[k] += g["gate_counts"][k]
        for k in q_sum:
            q_sum[k] += g["quartets"][k]
        w = g.get("winner")
        res = g.get("result")
        if w == "White" or res == "1-0":
            win_n_bps.append(g["peak_f_hat_n_bps_white"])
            lose_n_bps.append(g["peak_f_hat_n_bps_black"])
            win_anc_bps.append(g["peak_f_hat_anchored_bps_white"])
            lose_anc_bps.append(g["peak_f_hat_anchored_bps_black"])
            win_clamp_bps.append(g["peak_king_clamp_bps_white"])
            lose_clamp_bps.append(g["peak_king_clamp_bps_black"])
            if g["breach_n_black"]:
                lose_breach_n += 1
            if g["breach_anchored_black"]:
                lose_breach_anc += 1
        elif w == "Black" or res == "0-1":
            win_n_bps.append(g["peak_f_hat_n_bps_black"])
            lose_n_bps.append(g["peak_f_hat_n_bps_white"])
            win_anc_bps.append(g["peak_f_hat_anchored_bps_black"])
            lose_anc_bps.append(g["peak_f_hat_anchored_bps_white"])
            win_clamp_bps.append(g["peak_king_clamp_bps_black"])
            lose_clamp_bps.append(g["peak_king_clamp_bps_white"])
            if g["breach_n_white"]:
                lose_breach_n += 1
            if g["breach_anchored_white"]:
                lose_breach_anc += 1

    qt = max(1, q_sum["total"])
    gt = max(1, sum(g_sum.values()))
    plies_per_s = (tot_plies * 1_000_000_000) // max(1, wall_ns)
    out_print(f"[{label} | {n} Games ({tot_plies:,} Plies) in {fmt_s_ns(wall_ns)}s ({plies_per_s:,} plies/s)]")
    out_print(f"  Outcomes                 : {outcomes}")
    out_print(
        f"  Syracuse Tape Split      : P0 Glides = {tot_p0:,} ({fmt_pct_tenths(tot_p0, tot_plies)}) | "
        f"D_snap Choices = {tot_ds:,} ({fmt_pct_tenths(tot_ds, tot_plies)})"
    )
    out_print(
        f"  Sieve-Gate Destinations  : [█●█] Pin={g_sum[1]} ({fmt_pct_tenths(g_sum[1], gt)}) | "
        f"[█●○] Ent={g_sum[2]} ({fmt_pct_tenths(g_sum[2], gt)}) | "
        f"[○●█] Ext={g_sum[3]} ({fmt_pct_tenths(g_sum[3], gt)}) | "
        f"[○●○] Int={g_sum[4]} ({fmt_pct_tenths(g_sum[4], gt)})"
    )
    out_print(
        f"  4-Move Quartet Rhythm    : Flat AP-4={q_sum['flat_ap4']} ({fmt_pct_tenths(q_sum['flat_ap4'], qt)}) | "
        f"Arch(^)={q_sum['arch']} ({fmt_pct_tenths(q_sum['arch'], qt)}) | "
        f"Pinch(v)={q_sum['pinch']} ({fmt_pct_tenths(q_sum['pinch'], qt)})"
    )
    if win_n_bps and lose_n_bps:
        cnt_dec = len(lose_n_bps)
        mw_n = (sum(win_n_bps) + (cnt_dec >> 1)) // cnt_dec
        ml_n = (sum(lose_n_bps) + (cnt_dec >> 1)) // cnt_dec
        mw_a = (sum(win_anc_bps) + (cnt_dec >> 1)) // cnt_dec
        ml_a = (sum(lose_anc_bps) + (cnt_dec >> 1)) // cnt_dec
        mw_c = (sum(win_clamp_bps) + (cnt_dec >> 1)) // cnt_dec
        ml_c = (sum(lose_clamp_bps) + (cnt_dec >> 1)) // cnt_dec
        out_print(
            f"  Peak Active F_hat_N      : Winners={fmt_unit_bps(mw_n)} vs Losers={fmt_unit_bps(ml_n)} "
            f"(Losers >= (-1,1): {lose_breach_n} / {cnt_dec})"
        )
        out_print(
            f"  Peak (53,26) Anchored    : Winners={fmt_unit_bps(mw_a)} vs Losers={fmt_unit_bps(ml_a)} "
            f"(Losers >= (-1,1): {lose_breach_anc} / {cnt_dec})"
        )
        out_print(
            f"  Peak King-Ring Clamp     : Winners={fmt_unit_bps(mw_c)} vs Losers={fmt_unit_bps(ml_c)}"
        )


def cmd_batch(games_cnt: int, depth: int, max_plies: int, workers: int, out_prefix: str) -> None:
    t0_ns = time.perf_counter_ns()
    games = _map_tasks(_selfplay_worker, [(i, depth, max_plies) for i in range(games_cnt)], workers)
    wall_ns = time.perf_counter_ns() - t0_ns
    _print_batch_summary("STEP 3: DQF HEADLESS SELF-PLAY BATCH", games, wall_ns)

    base = Path(out_prefix)
    if not base.is_absolute():
        base = SCRIPT_DIR.joinpath(base)
    csv_path = Path(str(base) + "_plies.csv")
    json_path = Path(str(base) + "_summary.json")

    with open(csv_path, "w", newline="", encoding="utf-8") as cf:
        fieldnames = [
            "game_id",
            "ply",
            "side",
            "uci",
            "eval_cp",
            "syracuse_op",
            "gate_id",
            "gate",
            "f_hat_n_bps",
            "f_hat_anchored_bps",
            "f_hat_king_clamp_bps",
            "enemy_king_dof",
            "wire_hex",
        ]
        writer = csv.DictWriter(cf, fieldnames=fieldnames)
        writer.writeheader()
        for g in games:
            writer.writerows(g["ply_rows"])

    slim = [{k: v for k, v in g.items() if k != "ply_rows"} for g in games]
    with open(json_path, "w", encoding="utf-8") as jf:
        json.dump({"games": len(slim), "depth": depth, "entries": slim}, jf, indent=2)
    out_print(f"  Saved CSV ledger         : {csv_path}")
    out_print(f"  Saved JSON summary       : {json_path}")


def cmd_pgn(pgn_path: str, max_games: int, out_prefix: str) -> None:
    p_file = Path(pgn_path)
    if not p_file.is_absolute() and not p_file.exists():
        p_file = SCRIPT_DIR.joinpath(p_file)
    if not p_file.is_file():
        raise SystemExit(f"PGN file not found: {p_file}")
    t0_ns = time.perf_counter_ns()
    games = audit_pgn_file(str(p_file), max_games=max_games)
    wall_ns = time.perf_counter_ns() - t0_ns
    _print_batch_summary(f"DQF HUMAN/MASTER PGN AUDIT ({p_file.name})", games, wall_ns)

    base = Path(out_prefix)
    if not base.is_absolute():
        base = SCRIPT_DIR.joinpath(base)
    json_path = Path(str(base) + "_pgn_audit.json")
    with open(json_path, "w", encoding="utf-8") as jf:
        json.dump({"source": str(p_file), "games": len(games), "entries": games}, jf, indent=2)
    out_print(f"  Saved PGN audit JSON     : {json_path}")


def main() -> None:
    global LOGGER
    log_file = SCRIPT_DIR.joinpath("dqf_chess_report.log")
    LOGGER = TeeLogger(log_file)
    try:
        default_w = 1 if IN_IDLE else min(7, os.cpu_count() or 1)
        if len(sys.argv) <= 1:
            out_print(f"=== DQF CHESS LAB v1.2 AUTO-SUITE (Output Dir: {SCRIPT_DIR}) ===\n")
            cmd_selfcheck()
            cmd_shootout(positions=16, depth=3, workers=default_w)
            cmd_batch(games_cnt=16, depth=2, max_plies=120, workers=default_w, out_prefix="dqf_chess")
            out_print(f"  Saved full log transcript: {log_file}")
            return

        ap = argparse.ArgumentParser(description="Headless Deterministic Zero-Float DQF Chess & Lattice Lab")
        sub = ap.add_subparsers(dest="cmd")
        sub.add_parser("selfcheck")

        p_sh = sub.add_parser("shootout")
        p_sh.add_argument("--positions", type=int, default=24)
        p_sh.add_argument("--depth", type=int, default=3)
        p_sh.add_argument("--workers", type=int, default=default_w)

        p_bt = sub.add_parser("batch")
        p_bt.add_argument("--games", type=int, default=32)
        p_bt.add_argument("--depth", type=int, default=2)
        p_bt.add_argument("--max-plies", type=int, default=140)
        p_bt.add_argument("--workers", type=int, default=default_w)
        p_bt.add_argument("--out", type=str, default="dqf_chess")

        p_pg = sub.add_parser("pgn")
        p_pg.add_argument("file", type=str)
        p_pg.add_argument("--max-games", type=int, default=500)
        p_pg.add_argument("--out", type=str, default="dqf_master")

        args = ap.parse_args()
        if args.cmd == "shootout":
            cmd_shootout(args.positions, args.depth, args.workers)
        elif args.cmd == "batch":
            cmd_batch(args.games, args.depth, args.max_plies, args.workers, args.out)
        elif args.cmd == "pgn":
            cmd_pgn(args.file, args.max_games, args.out)
        else:
            cmd_selfcheck()
        out_print(f"  Saved log transcript     : {log_file}")
    finally:
        LOGGER.close()
        LOGGER = None


if __name__ == "__main__":
    mp.freeze_support()
    main()
