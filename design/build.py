"""시안에 쓰는 파일을 기존 원본에서 다시 만든다. 기존 파일은 읽기만 한다.

  python design/build.py                      프로젝트 데이터와 이미지
  python design/build.py --fonts <ttf> <dir>  쓰인 글자만 담은 글꼴 (Pretendard 가변 TTF, Black Han Sans woff2 폴더)
"""
import glob, os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
read = lambda p: open(p, encoding='utf8').read()

# 1. 프로젝트 문구: app.js 앞부분(데이터)을 글자 그대로 옮긴다. 문구는 app.js 에서만 고친다.
app = read('app.js')
data = app[app.index('const METHOD='):app.index('const dialog=')]
plat = app[app.index('const platforms='):app.index('const devices=')]
with open('design/projects.js', 'w', encoding='utf8', newline='\n') as f:
    f.write('// design/build.py 가 app.js 에서 옮긴 파일. 직접 고치지 않는다.\n' + data + plat)

# 2. 실제 화면: 폭 1600 / 800 두 벌의 WebP. 원본보다 키우지 않는다.
def images():
    from PIL import Image
    src = ['calendar.jpg', 'calendar-mobile.png', 'laundry.jpg', 'laundry-mobile.jpg', 'gemma.jpg',
           'transit-mobile.jpg', 'figure-cabinet.webp', 'figure-cabinet-mobile.webp',
           'weeding.jpg', 'weeding-mobile.jpg', 'shorts-android.png',
           'ppadabot.jpg', 'ppadabot-mobile.jpg', 'build.jpg', 'build-mobile.jpg']
    for name in src:
        im = Image.open('images/' + name).convert('RGB')
        if name == 'transit-mobile.jpg':  # 캡처에 함께 찍힌 스크롤 막대를 뺀다
            im = im.crop((0, 0, 374, im.height))
        base = os.path.splitext(name)[0]
        for tag, width in (('l', 760 if im.height > im.width else 1600), ('s', 400 if im.height > im.width else 800)):
            w = min(width, im.width)
            im.resize((w, round(im.height * w / im.width)), Image.LANCZOS).save(
                f'design/media/{base}-{tag}.webp', quality=82, method=6)

def fonts(ttf, folder):
    from fontTools import subset
    from fontTools.ttLib import TTFont
    from fontTools.merge import Merger
    text = ''.join(read(p) for p in glob.glob('design*.html') + glob.glob('design/*.js') + ['records.js', 'contact.js', 'app.js'])
    chars = {c for c in text if ord(c) > 32} | {chr(c) for c in range(32, 127)} | set('0123456789억만일월년↗→←·–—…’‘“”')
    def cut(font, out, keep, **opt):
        o = subset.Options(); o.flavor = 'woff2'; o.layout_features = ['*']
        for k, v in opt.items(): setattr(o, k, v)
        s = subset.Subsetter(o); s.populate(unicodes=[ord(c) for c in keep]); s.subset(font)
        subset.save_font(font, out, o); print(out, os.path.getsize(out))
    # Pretendard 는 예약된 글꼴 이름이므로 잘라 낸 사본의 이름을 바꾼다(OFL 1.1).
    font = TTFont(ttf)
    for n in font['name'].names:
        if n.nameID in (1, 3, 4, 6, 16, 25): n.string = 'PPADASans' if n.nameID in (6, 25) else 'PPADA Sans'
    cut(font, 'design/fonts/pretendard.woff2', chars)
    # Black Han Sans 는 여러 조각으로 나뉘어 있어 필요한 조각만 합친다. 큰 제목에만 쓴다.
    names = set(re.sub(r'\s', '', ''.join(re.findall(r"name:'([^']+)'", data)) + 'PPADASTUDIO AI를 활용해 전부. 3D 시계 빠다 프로젝트 수상·자격증·이수증'))
    parts, left = [], set(names)
    for p in sorted(glob.glob(folder + '/*-400-normal*.woff2')):
        f = TTFont(p); hit = {c for c in left if ord(c) in f.getBestCmap()}
        if not hit: continue
        o = subset.Options(); s = subset.Subsetter(o); s.populate(unicodes=[ord(c) for c in hit]); s.subset(f)
        f.flavor = None; t = f'/tmp/bhs-{len(parts)}.ttf'; f.save(t); parts.append(t); left -= hit
    print('Black Han Sans 에 없는 글자:', left)
    cut(Merger().merge(parts), 'design/fonts/black-han-sans.woff2', names)

if '--fonts' in sys.argv:
    i = sys.argv.index('--fonts'); fonts(*sys.argv[i + 1:i + 3])
else:
    images()
