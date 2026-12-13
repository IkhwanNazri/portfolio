"""Kill the plastic/metal shine on a Meshy GLB. Usage: matte.py in.glb out.glb [min_roughness]
Sets metalness to 0 and lifts roughness so nothing goes below min_roughness (default 0.6)."""
import io, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
from PIL import Image
import glbtex

src, dst = sys.argv[1], sys.argv[2]
floor = float(sys.argv[3]) if len(sys.argv) > 3 else 0.6
js, bin_ = glbtex.read(src)
views = [glbtex.view_bytes(js, bin_, i) for i in range(len(js['bufferViews']))]
done = set()
for mat in js['materials']:
    pbr = mat.setdefault('pbrMetallicRoughness', {})
    pbr['metallicFactor'] = 0
    tex = pbr.get('metallicRoughnessTexture')
    if not tex: continue
    img = js['images'][js['textures'][tex['index']]['source']]
    if img['bufferView'] in done: continue
    mr = np.asarray(Image.open(io.BytesIO(views[img['bufferView']])).convert('RGB')).astype(np.float32)
    mr[..., 1] = floor * 255 + mr[..., 1] * (1 - floor)  # G = roughness, remapped into [floor, 1]
    mr[..., 2] = 0                                       # B = metalness
    buf = io.BytesIO(); Image.fromarray(mr.astype(np.uint8)).save(buf, 'PNG')
    views[img['bufferView']] = buf.getvalue(); img['mimeType'] = 'image/png'
    done.add(img['bufferView'])
glbtex.write(dst, js, views)
