import struct
import zlib
import dqf6_core as dqf

def encode_text_to_dqf_stream(text: str, block_bytes: int = 64, precompress: bool = True) -> bytes:
    """
    Full pipeline: UTF-8 -> (optional zlib) -> \x01-prefixed (a, b) chunks
    -> Syracuse Tape -> Mode 0..5 Auto Wire -> Chiral-16 Framed Byte Stream.
    """
    payload = text.encode("utf-8")
    flags = 0x01 if precompress else 0x00
    if precompress:
        payload = zlib.compress(payload, level=9)

    half = block_bytes // 2
    out = bytearray([flags])  # 1-byte stream header

    for i in range(0, len(payload), block_bytes):
        chunk = payload[i : i + block_bytes]
        left, right = chunk[:half], chunk[half:]

        a = int.from_bytes(b"\x01" + left, "big")
        b = int.from_bytes(b"\x01" + right, "big") if right else 0

        blob, _mode, _bits, _tag16 = dqf.pack_chiral16_auto(a, b)
        out.extend(struct.pack(">H", len(blob)))  # 2-byte frame length
        out.extend(blob)

    return bytes(out)


def decode_dqf_stream_to_text(stream: bytes) -> str:
    """
    Unpacks a DQF Chiral-16 stream, automatically healing 1-bit wire flips per block.
    """
    flags = stream[0]
    precompressed = bool(flags & 0x01)
    pos = 1
    reconstructed = bytearray()

    while pos < len(stream):
        (frame_len,) = struct.unpack(">H", stream[pos : pos + 2])
        pos += 2
        blob = stream[pos : pos + frame_len]
        pos += frame_len

        try:
            a, b = dqf.unpack_chiral16_auto(blob, require_prime=False)
        except Exception:
            # Automatic 1-bit wire fault recovery if corrupted in transit
            _healed_blob, (a, b), _info = dqf.heal_chiral_wire_blob(
                blob, expected_norm_p=None, chiral_bits=16, require_prime=False
            )

        reconstructed.extend(a.to_bytes((a.bit_length() + 7) // 8, "big")[1:])
        if b != 0:
            reconstructed.extend(b.to_bytes((b.bit_length() + 7) // 8, "big")[1:])

    raw_utf8 = zlib.decompress(reconstructed) if precompressed else bytes(reconstructed)
    return raw_utf8.decode("utf-8")
