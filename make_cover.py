# usage: python make_cover.py capa.jpg  -> writes cover.js (a data URI, so WebGL can read it from file://)
import base64, mimetypes, sys

path = sys.argv[1]
mime = mimetypes.guess_type(path)[0] or "image/jpeg"
data = base64.b64encode(open(path, "rb").read()).decode()
open("cover.js", "w").write(f'window.COVER = "data:{mime};base64,{data}";\n')
print("cover.js written from", path)
