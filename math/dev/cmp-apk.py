"""두 앱 파일의 속이 같은지 봐요(서명은 빼고): python3 -I math/dev/cmp-apk.py 가.apk 나.apk"""
import sys, zipfile
a, b = ({i.filename: z.read(i) for i in z.infolist() if not i.filename.startswith('META-INF/') or i.filename.endswith(('.version', '.properties'))} for z in map(zipfile.ZipFile, sys.argv[1:3]))
d = sorted(k for k in a.keys() | b.keys() if a.get(k) != b.get(k)); print(len(a), len(b), '다른 파일:', d); sys.exit(bool(d))
