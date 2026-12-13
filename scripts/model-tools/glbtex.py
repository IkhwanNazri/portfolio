"""Extract or replace images inside a GLB. Usage:
  glbtex.py extract in.glb outdir
  glbtex.py replace in.glb imageIndex newimage out.glb"""
import json, struct, sys, os

def read(path):
    d = open(path, 'rb').read()
    off, js, bin_ = 12, None, b''
    while off < len(d):
        ln, typ = struct.unpack_from('<II', d, off)
        chunk = d[off+8:off+8+ln]
        if typ == 0x4E4F534A: js = json.loads(chunk)
        else: bin_ = chunk
        off += 8 + ln
    return js, bin_

def view_bytes(js, bin_, i):
    bv = js['bufferViews'][i]
    o = bv.get('byteOffset', 0)
    return bin_[o:o+bv['byteLength']]

def write(path, js, views):
    out = bytearray()
    for i, b in enumerate(views):
        while len(out) % 4: out.append(0)
        js['bufferViews'][i]['byteOffset'] = len(out)
        js['bufferViews'][i]['byteLength'] = len(b)
        out += b
    while len(out) % 4: out.append(0)
    js['buffers'] = [{'byteLength': len(out)}]
    j = json.dumps(js, separators=(',', ':')).encode()
    j += b' ' * ((4 - len(j) % 4) % 4)
    total = 12 + 8 + len(j) + 8 + len(out)
    with open(path, 'wb') as f:
        f.write(struct.pack('<III', 0x46546C67, 2, total))
        f.write(struct.pack('<II', len(j), 0x4E4F534A)); f.write(j)
        f.write(struct.pack('<II', len(out), 0x004E4942)); f.write(out)

if __name__ == '__main__':
    cmd, src = sys.argv[1], sys.argv[2]
    js, bin_ = read(src)
    if cmd == 'extract':
        os.makedirs(sys.argv[3], exist_ok=True)
        for i, im in enumerate(js.get('images', [])):
            ext = im['mimeType'].split('/')[1]
            open(f"{sys.argv[3]}/img{i}.{ext}", 'wb').write(view_bytes(js, bin_, im['bufferView']))
            print(i, im['mimeType'])
    else:
        idx, new, dst = int(sys.argv[3]), sys.argv[4], sys.argv[5]
        views = [view_bytes(js, bin_, i) for i in range(len(js['bufferViews']))]
        im = js['images'][idx]
        views[im['bufferView']] = open(new, 'rb').read()
        im['mimeType'] = 'image/png' if new.endswith('.png') else 'image/jpeg'
        write(dst, js, views)
