"""The per-drawing byte stream used by Pion. The npm renderer keeps the original printable format."""
import re


def literal(data):
    """Pion strings hold bytes. Keep the common codes printable and quote the others exactly once."""
    return '"' + ''.join(chr(v) if 35 <= v <= 126 and v not in (64, 92) else
                         r'\\' if v == 92 else r'\x%02x' % v for v in data) + '"'


def unquote(raw):
    """Read the contents of one generated literal, including non-UTF8 bytes."""
    return re.sub(rb'\\(\\|x[\da-fA-F]{2})', lambda m: b'\\' if m[1] == b'\\' else bytes([int(m[1][1:], 16)]),
                  raw.encode('ascii'))


def word(n):
    if not 0 <= n < 89**2:
        raise ValueError(f"out of range: {n}")
    return bytes((35 + n//89, 35 + n%89))


def read(data, at):
    return (data[at]-35)*89 + data[at+1]-35


def convert(data, *, packing):
    """Convert between the printable construction record and its Pion representation.

    Leave the eight-byte header and four bytes per pivot alone. The first four bytes of a run
    still say what it draws, the part and the point count. Replace the side field with twice
    the byte length plus a flag for a nonzero side. Only then do its two bytes follow.
    """
    at = 8 + 4*(data[0]-35)
    result = bytearray(data[:at])
    for _ in range(data[1]-35):
        start = at
        n = (data[at+2]-35)//16*89 + data[at+3]-35
        cubic = (data[at]-35)%8 == 1
        header = data[at:at+4]
        field = read(data, at+4)
        at += 6
        if packing:
            side = field
        else:
            side = read(data, at) if field%2 else 0
            at += 2*(field%2)
        if packing and cubic:
            at += 1  # The number of straight segments is implicit in the mask.
        masks = (n+14)//18 if cubic else 0
        body = bytearray(data[at:at+masks])
        at += masks
        straight = sum(bin(v-35).count('1') for v in body)
        if packing and cubic and straight != data[start+6]-35:
            raise ValueError("straight segment count disagrees with mask")
        last = [3840, 3840]
        for j in range(2*(n-2*straight)):
            axis = j%2
            if packing:
                value = read(data, at)
                at += 2
                # One quarter of a 16-unit construction step is 96 ticks on the 24-unit grid.
                if value%96 == 0 and 8 <= value//96 < 72:
                    body.append(35 + value//96 - 8)
                elif value == last[axis]:
                    body.append(99)
                else:
                    # All coordinates, angles included, fit 13 bits. Bias small deltas into printable bytes.
                    delta = (value - last[axis] + 12*64) & 8191
                    body.extend((100 + (delta >> 6), 35 + (delta & 63)))
            else:
                code = data[at]
                at += 1
                if code < 99:
                    value = (code - 35 + 8)*96
                elif code == 99:
                    value = last[axis]
                else:
                    value = (last[axis] + (code-112)*64 + data[at]-35) & 8191
                    at += 1
                body.extend(word(value))
            last[axis] = value
        if cubic:
            end = at + 1 + 3*(data[at]-35)
            body.extend(data[at:end])
            at = end
        result.extend(header)
        if packing:
            size = 6 + 2*bool(side) + len(body)
            result.extend(word(2*size + bool(side)))
            if side:
                result.extend(word(side))
        else:
            if at != start + field//2:
                raise ValueError("wrong run length")
            result.extend(word(side))
            if cubic:
                result.append(35 + straight)
        result.extend(body)
    if at != len(data):
        raise ValueError("wrong drawing length")
    return bytes(result)


def pack(rail):
    return convert(rail.encode('ascii'), packing=True)


def unpack(data):
    return convert(data, packing=False).decode('ascii')
