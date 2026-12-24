# -*- coding: utf-8 -*-
"""구조 분해 페이지의 자료. 좌표는 600×900 그림에서 눈으로 짚은 위치이고, 비율과 각도는 이 좌표로 계산한다."""
import math
def D(a, b): return math.hypot(a[0]-b[0], a[1]-b[1])
def tilt(a, b):
    t = math.degrees(math.atan2(b[1]-a[1], b[0]-a[0])); return "거의 수평" if abs(t) < 1.5 else f"{abs(t):.0f}°, 화면 {'오른쪽' if t > 0 else '왼쪽'}이 낮음"
HARU = "Haru, an adult woman in her twenties, long straight pink hair with navy streaks, one thick navy streak down the center of the bangs, two round hair buns, blue eyes"
SIA = "Sia, an adult woman in her twenties, long straight jet-black hair, gray eyes, small silver drop earrings"
MOA = "Moa, an adult woman in her twenties, long wavy ash-beige hair, white frilled headband, white ribbon over her LEFT ear (viewer's right), amber eyes"
DOC = "the Professor, an adult man in his thirties, spiky charcoal hair with a white streak at the front, very thick black eyebrows, teal rectangular glasses"
TEA = "the Art Teacher, an adult woman in her late thirties, chin-length dark navy bob, a small yellow pencil-shaped hairpin on the viewer's right, calm narrow eyes"
def P(c,*d,w=5): return [("path",q,c,w) for q in d]
def L(c,*p,w=3): return [("line",list(q),c,w) for q in p]
def dots(c,r,*p): return [("dot",q,c,r) for q in p]
def cir(cx,cy,r,c="T"): return P(c,f"M{cx-r},{cy} a{r},{r} 0 1,0 {2*r},0 a{r},{r} 0 1,0 {-2*r},0")
def ew(p): return max(x for x,_ in p)-min(x for x,_ in p)
def eh(p): return max(y for _,y in p)-min(y for _,y in p)
def face_o(cx,top,eye,hw,chin,cc=None):
    k=cx if cc is None else cc
    return P("out",f"M{cx},{top} C{cx-hw*.8:g},{top} {cx-hw-8},{eye-90} {cx-hw},{eye} C{cx-hw+3},{eye+(chin-eye)*.5:g} {k-hw*.6:g},{chin-28} {k},{chin} C{k+hw*.6:g},{chin-28} {cx+hw-3},{eye+(chin-eye)*.5:g} {cx+hw},{eye} C{cx+hw+8},{eye-90} {cx+hw*.8:g},{top} {cx},{top}Z",w=3)
FT="구조 분해 방식은 18편 포즈 구조도에서 이어졌습니다. 자리는 자동 추출이 아니라 그림을 보고 직접 짚었습니다."
APR=", wearing a black dress with a white frilled apron and a gray bow";HOOD=", wearing a lavender hoodie and a white lab coat";CARD=", wearing a camel cardigan over a white blouse with a plaid bow"
def wig(who,style,eyes): return who.split(", an adult")[0]+", an adult woman in her twenties; HAIRSTYLE CHANGE (a wig, ignore the hairstyle of the reference): "+style+"; "+eyes+" eyes"
META = dict(repo="drawing_lab_01", series="그리기 연구실 01 · 기분 편", short="기분 편", h1="구조 분해 — 완성된 그림에서 기분을 꺼낸다",
 desc="완성 그림 6장에서 몸의 기울기, 손의 자리, 빛의 방향을 꺼내고, 그 구조를 문장으로 옮겨 다시 만듭니다.",
 lead="기분은 얼굴에만 있지 않습니다. 어깨, 손, 등의 기울기와 빛이 함께 말합니다. 완성 그림에서 그 부분만 남겨 봅니다.",
 how="그림마다 완성 그림, 구조만, 겹쳐 보기를 나란히 놓았습니다. 색은 인물을 기준으로 한 왼쪽과 오른쪽입니다. 노란 화살표와 노란 선은 빛입니다.",
 note="옷에 가린 관절은 옷의 모양으로 짐작했습니다. 기분을 읽는 방법은 그림에서 자주 쓰는 약속이지, 실제 사람의 마음을 재는 기준은 아닙니다.",
 key=[("RA","오른팔"),("LA","왼팔"),("RL","오른다리"),("LL","왼다리"),("T","몸통"),("N","머리와 목"),("eye","눈"),("ten","입"),("sun","빛")],
 guide_en="It is a stick-figure mood map: gray oval = head, green = shoulders, spine and hips, yellow = the character's right arm, red = left arm, purple = right leg, blue = left leg, orange shape = mouth, thick golden arrow = light direction, golden outline = rim light, thin gray lines = clothes.",foot=FT)
def tl(J): return ("어깨선", tilt(J["Rs"],J["Ls"]), "")
j1=dict(nose=(302,140),neck=(300,196),Rs=(235,224),Ls=(370,224),Re=(207,332),Rw=(268,262),Le=(362,345),Lw=(278,262),Rh=(262,440),Lh=(322,440),Rk=(260,595),Lk=(318,600),Ra=(285,708),La=(310,765))
j2=dict(nose=(302,135),neck=(302,184),Rs=(245,215),Ls=(360,215),Re=(228,335),Rw=(212,450),Le=(377,335),Lw=(390,450),Rh=(275,425),Lh=(330,425),Rk=(268,605),Lk=(332,605),Ra=(272,765),La=(328,765))
j2g=dict(nose=(290,135),neck=(300,186),Rs=(245,210),Ls=(357,224),Re=(188,290),Rw=(165,195),Le=(408,318),Lw=(362,412),Rh=(272,432),Lh=(330,422),Rk=(262,602),Lk=(350,592),Ra=(258,768),La=(384,758))
j4=dict(nose=(278,262),neck=(325,348),Rs=(175,402),Ls=(440,402),Re=(108,610),Rw=(345,585),Le=(398,690),Lw=(165,565))
j5=dict(nose=(300,275),neck=(322,402),Rs=(165,420),Ls=(478,440),Re=(72,690),Rw=(205,590),Le=(415,738),Lw=(248,590))
s3=[("ell",205,160,76,103)]+L("N",[(142,232),(250,252)],w=8)+P("T","M250,252 Q330,300 420,430",w=9)+L("LA",[(305,285),(335,455),(240,420),(205,370)],w=9)+L("LL",[(420,430),(455,890)],w=9)+L("#16212b",[(420,430),(420,60)],w=2.5)+P("out","M365,430 L250,700 L228,890 M440,440 L520,650 L545,890",w=3)+dots("LA",8,(305,285),(335,455),(240,420))+dots("T",8,(250,252),(420,430))
s6=[("ell",318,122,50,70)]+P("T","M322,200 Q300,320 330,470",w=8)+P("LA","M365,235 L372,350 L385,430",w=8)+L("RL",[(285,640),(262,745),(250,800)],w=8)+L("LL",[(345,640),(338,770),(335,820)],w=8)+P("out","M285,205 L262,360 L190,590 L405,645 L412,430 L395,260 L350,200",w=3)+P("sun","M285,60 C250,120 260,200 215,300 C180,370 160,420 165,470","M262,380 L190,590","M400,255 L412,430 L405,645","M335,55 C385,70 395,110 392,150",w=7)+[("line",[(560,150),(440,215)],"sun",8,"",True),("line",[(60,150),(180,215)],"sun",8,"",True)]
ITEMS=[
dict(id="joy",key="stm_joy",img="d6_fix_f1_body",name="기쁜 하루 — 손이 가슴으로 모인다",lead="활짝 웃는 얼굴에 맞춰 손과 다리도 움직입니다.",**{"from":("06_failure_lab.html","6부")},
 s=[("body",j1,(305,118,46,67),865)],n=[("모은 손의 높이",f"턱에서 머리 길이의 {(250-185)/134:.1f}배 아래","가슴 앞입니다."),("두 발목 사이",f"어깨 너비의 {D(j1['Ra'],j1['La'])/D(j1['Rs'],j1['Ls']):.1f}배",""),tl(j1)],
 pr=[("손","두 손을 가슴 앞에 모읍니다.","Hands: both hands clasped in front of the chest, elbows out to the sides."),("다리","한 발을 앞으로 내딛습니다.","Legs: one foot stepping forward in front of the other, weight light on the toes."),("얼굴","입을 크게 벌려 웃습니다.","Face: big open-mouth smile, bright wide eyes, head slightly tilted.")],
 fix=("어깨선이 수평이라 들뜬 느낌이 조금 덜합니다.","The shoulders are lifted and slightly tilted, as if she is about to bounce."),
 to="모아로 옮기기",who=MOA+", wearing a camel cardigan, blue jeans and brown loafers",ref="moa_anime_base.png",why="같은 자세가 다른 인물에게도 기쁨으로 읽히는지 봅니다."),
dict(id="stiff",key="stm_stiff",img="f1_smile_stiff_body",name="웃는데 굳은 하루 — 몸이 말리지 않으면",lead="얼굴은 앞 그림과 같은데 몸은 차렷입니다. 뼈대를 견주면 무엇이 빠졌는지 보입니다.",**{"from":("06_failure_lab.html","6부")},
 s=[("body",j2,(302,110,43,63),855)],n=[tl(j2),("골반선",tilt(j2["Rh"],j2["Lh"]),""),("좌우 차이","거의 없음","두 팔과 두 다리가 거울처럼 똑같습니다.")],
 pr=[("팔","한 손을 들어 인사하고 한 손은 허리에 둡니다.","Arms: right hand raised in a wave at head height, left hand resting near the hip."),("기울기","어깨와 골반을 반대로 기울입니다.","Tilt: shoulders and hips tilt in opposite directions, weight on the right leg, left foot out to the side."),("얼굴","입을 크게 벌려 웃습니다.","Face: big open-mouth smile, bright eyes.")],
 fix=("좌우가 똑같아서 굳어 보입니다. 구조도에서 팔 하나와 다리 하나만 풀어 줍니다.","Left and right sides are clearly different; nothing is mirrored."),
 g=[("body",j2g,(292,110,43,63),855)],to="몸을 푼 하루",who=HARU+", wearing a lavender hoodie, open white lab coat, blue jeans and lavender sneakers",ref="haru_anime_base.png",why="실패한 그림의 뼈대를 고쳐 넣으면 같은 웃음이 살아나는지 봅니다."),
dict(id="bow",key="stm_bow",img="d7_stage_to_prompt_retry2",name="숙인 시아 — 등의 각도가 마음을 말한다",lead="정면에서는 보이지 않던 숙임이 옆에서는 각도로 드러납니다.",**{"from":("practice/index.html","7부 실전 연습장")},
 s=s3,n=[("등의 기울기",f"곧은 선에서 {math.degrees(math.atan2(420-250,430-252)):.0f}°","0°면 곧게 선 등입니다."),("머리가 나온 거리",f"골반보다 머리 길이의 {(420-205)/204:.1f}배 앞",""),("손의 자리","턱 아래","몸 앞에서 움츠립니다.")],
 pr=[("카메라","옆에서 봅니다.","Camera: exact side view facing the viewer's left, three-quarter length."),("등","허리부터 앞으로 깊게 숙입니다.","Back: bent forward from the waist by about 45 degrees, the head far in front of the hips."),("손과 얼굴","손을 모으고 눈을 내리깝니다.","Hands and face: hands clasped tightly below the chin, lowered eyes, one small sweat drop on the temple.")],
 fix=("무릎이 치마에 가려 버티는 힘이 보이지 않습니다.","The knees are slightly bent, visible through the drape of the clothes."),
 to="하루로 옮기기",who=HARU+", wearing a lavender hoodie, white lab coat and blue jeans, worried and apologetic",ref="haru_anime_base.png",why="바지를 입혀 무릎까지 보이면 미안한 마음이 더 잘 읽히는지 봅니다."),
dict(id="pout",key="stm_pout",img="d6_adult_pout",name="뾰로통한 모아 — 팔이 벽이 된다",lead="팔짱은 몸 앞에 벽을 세우는 자세입니다.",**{"from":("06_failure_lab.html","6부")},
 s=[("body",j4,(300,184,84,134),0)]+P("out","M150,650 L90,880 M400,700 L510,890",w=3)+P("ten","M275,284 Q282,278 290,288",w=6),n=[("팔짱의 높이",f"턱에서 머리 길이의 {(620-318)/268:.1f}배 아래",""),("팔꿈치 사이",f"어깨 너비의 {D(j4['Re'],j4['Le'])/D(j4['Rs'],j4['Ls']):.1f}배",""),("입 너비 ÷ 얼굴 너비",f"{15/150:.1f}배","다물고 내민 입이라 아주 작습니다.")],
 pr=[("팔","팔짱을 끼고 어깨를 굳힙니다.","Arms: arms firmly crossed below the chest, shoulders slightly raised."),("얼굴","고개를 돌리고 입을 작게 내밉니다.","Face: head turned away to the viewer's left, small pouting mouth, lowered brows."),("나이","어른의 비율을 지킵니다.","Age: clearly a grown woman, adult proportions, only slightly puffed cheeks.")],
 fix=("볼을 부풀린 정도가 약해 화난 것인지 토라진 것인지 헷갈립니다.","One cheek is slightly puffed while the eyes glance back toward the viewer."),
 to="시아로 옮기기",who=SIA+APR,ref="sia_anime_base.png",why="담담한 인물에게서도 토라진 기분이 읽히는지 봅니다."),
dict(id="warm",key="stm_warm",img="d7_lightroom_warm",name="따뜻한 빛의 하루 — 감은 눈과 모은 손",lead="눈, 손, 빛 세 가지가 모두 같은 기분을 말합니다.",**{"from":("practice/index.html","7부 실전 연습장")},
 s=[("body",j5,(298,200,118,160),0)]+P("RA","M205,590 L215,470",w=8)+P("LA","M248,590 L235,470",w=8)+P("eye","M232,270 Q250,250 276,254","M332,242 Q358,224 384,238",w=7)+[("poly",[(288,306),(338,296),(330,320),(310,330),(296,322)],"ten",.3),("line",[(20,30),(125,115)],"sun",9,"",True)],
 n=[("고개 기울기",tilt((254,260),(358,232)),"두 눈의 가운데를 이은 선입니다."),("모은 손의 높이",f"턱에서 머리 길이의 {(470-358)/318:.2f}배 아래",""),("빛의 방향","왼쪽 위","")],
 pr=[("빛","왼쪽 위에서 따뜻하게 비춥니다.","Light: warm soft light from the upper left, pale cream background."),("얼굴","눈을 감고 고개를 기울여 웃습니다.","Face: eyes closed in upward arcs, head tilted, open smile, light pink hatching on the cheeks."),("손","두 손을 턱 아래에 모읍니다.","Hands: both hands clasped just below the chin.")],
 fix=("빛이 들어오는 쪽과 반대쪽의 밝기 차이가 작습니다.","The viewer's left side of the hair and shoulder is clearly brighter and warmer than the right side."),
 to="시아로 옮기기",who=SIA+APR,ref="sia_anime_base.png",why="검은 머리에서도 따뜻한 빛이 느껴지는지 봅니다."),
dict(id="rim",key="stm_rim",img="p4_haru_rim_light",name="어둠 속 하루 — 테두리만 밝히기",lead="빛이 뒤에서 오면 얼굴은 어두워지고 윤곽만 빛납니다.",**{"from":("04_light_mood.html","4부")},
 s=s6,n=[("빛나는 윤곽","4줄","머리, 등, 앞자락, 정수리입니다."),("몸과 얼굴의 방향","서로 다름","몸은 뒤로 돌고 얼굴만 돌아봅니다."),("빛의 방향","뒤쪽 양옆","")],
 pr=[("빛","뒤에서만 비춥니다.","Light: strong backlight from behind on both sides, thin bright white rim along hair, shoulders and coat."),("얼굴","어둡게 두되 눈은 보입니다.","Face: in soft even shadow, eyes still readable, quiet expression."),("자세","돌아선 채 뒤를 봅니다.","Pose: full body from behind, turning the head to look back over the shoulder, dark navy background.")],
 fix=("얼굴이 생각보다 밝아 역광 느낌이 약합니다.","The face and the front of the clothes are two steps darker than the rim light."),
 to="박사로 옮기기",who=DOC+", wearing a long white lab coat and black trousers",ref="doctor_sheet.png",why="테두리 빛이 짧은 머리와 안경에서는 어디에 생기는지 봅니다."),
]
FR = {"joy":"Framing: full body, head to toe inside the frame.","stiff":"Framing: full body, head to toe inside the frame.","rim":"Framing: full body, head to toe inside the frame.","bow":None}
for _i in ITEMS: _i["fr"] = FR.get(_i["id"], "Framing: upper body from the top of the head to the waist, the figure fills the picture; not a full-body picture.")
# 결과
for _i in ITEMS:
    if _i["id"] == "pout": _i["g"] = [x for x in _i["s"] if not (x[0] == "path" and x[2] == "out")]
RES = {
  'joy': ('=', '두 그림 모두 두 손을 모으고 한 발을 내디뎌 기쁨으로 읽힙니다. 어깨가 들린 정도는 A가 더 크고, 두 다리의 자리는 B가 구조도에 가깝습니다. B에는 요청하지 않은 노란 테두리 빛이 생겼습니다. 구조도 설명에 적은 ‘빛’ 낱말을 따라간 것으로 보입니다.'),
  'stiff': ('B', '차렷이던 하루가 손을 흔들고 한쪽 다리에 몸을 실었습니다. 두 그림 모두 성공이지만 팔과 다리의 자리는 B가 구조도와 거의 겹칩니다. A는 몸을 더 크게 기울여 활기가 넘칩니다. 실패한 그림의 뼈대를 고쳐 넣는 방법이 통했습니다.'),
  'bow': ('=', '둘 다 허리부터 숙이고 무릎도 조금 굽혔습니다. 바지를 입혀 무릎이 보이니 미안한 마음이 더 잘 읽힙니다. B는 얼굴이 살짝 이쪽을 향해 완전한 옆모습은 A가 더 잘 지켰습니다.'),
  'rim': ('B', 'B는 어두운 배경에서 머리와 어깨, 자락의 윤곽만 하얗게 빛납니다. A는 배경이 밝게 나와 테두리 빛이 묻혔습니다. 요청문 끝에 밝은 배경을 적는 공통 문장이 남아 있던 탓으로, 어두운 장면에서는 이 문장을 빼야 합니다.'),
}
for _i in ITEMS: _i["res"] = RES.get(_i["id"])
for _i in ITEMS:
    if _i["id"] in ['joy', 'stiff', 'rim']: _i["frb"] = False
OLD = {"warm":("st01_warm_try1","상반신을 그린 구조도인데 온몸이 나왔고, 다리도 크게 벌어졌습니다. 구도를 문장에 적지 않아 AI가 나머지 몸을 지어낸 것입니다. 감은 눈, 모은 손, 왼쪽 위의 빛은 잘 옮겨졌습니다. 구도 줄을 넣어 다시 만들고 있습니다.")}
for _i in ITEMS: _i["old"] = OLD.get(_i["id"])
META["found"] = ['네 장을 먼저 견주어 보니', '기분을 몸으로 보여 주는 그림은 문장만으로도 잘 나왔습니다. 구조도는 손과 다리의 정확한 자리를 정할 때 도움이 되었습니다.', '실패한 그림을 고칠 때 쓰임새가 분명했습니다. 굳은 몸의 뼈대에서 팔 하나와 다리 하나만 풀어 주면 같은 인물, 같은 웃음을 유지하면서 자세만 바꿀 수 있습니다.', '한 문장에 한 번씩만 만들어 본 결과입니다. 다시 만들면 달라질 수 있습니다.']

# 보충 결과까지 넣은 정리
_T=' A는 요청문에 구도를 적지 않아 온몸이 나왔습니다. 구도 줄을 넣어 다시 만들고 있습니다.'
_N={}
_F={'pout': ('=', '두 그림 모두 팔짱을 끼고 옆으로 흘겨보며 입을 다물어 토라진 기분이 읽힙니다. 이번에는 상반신으로 나왔습니다. 팔이 겹치는 자리는 B가 구조도에 더 가깝습니다.'), 'warm': ('=', '구도 줄을 넣자 다리가 사라지고 상반신이 되었습니다. 두 그림 모두 왼쪽 위에서 온 노란 빛이 검은 머리 가장자리에 걸려 따뜻하게 느껴집니다. 모은 손의 높이도 비슷합니다.')}
for _i in ITEMS:
    if _i["id"] in _N: _i["res"]=(_N[_i["id"]][0], _i["res"][1].replace(_T," "+_N[_i["id"]][1]))
    if _i["id"] in _F: _i["res"]=_F[_i["id"]]
    if _i.get("old"): _i["old"]=(_i["old"][0], _i["old"][1].replace("다시 만들고 있습니다","다시 만든 것이 위의 그림입니다"))
META["found"]=['여섯 장을 견주어 보니', '기분을 몸으로 보여 주는 그림은 문장만으로도 잘 나왔습니다. 구조도는 손과 다리의 정확한 자리를 정할 때 도움이 되었습니다.', '실패한 그림을 고칠 때 쓰임새가 분명했습니다. 굳은 몸의 뼈대에서 팔 하나와 다리 하나만 풀어 주면 같은 인물, 같은 웃음을 유지하면서 자세만 바꿀 수 있습니다.', '구조도를 넣어도 구도는 문장에 적어야 합니다. 상반신만 그린 구조도에 구도 줄이 없으면 AI가 나머지 몸을 지어냅니다.', '한 문장에 한 번씩만 만들어 본 결과입니다. 다시 만들면 달라질 수 있습니다.']
