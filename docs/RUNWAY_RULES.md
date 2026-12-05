# 런웨이 — AI에게 건네는 드로잉 규칙 v1.0

> 그리기 연구실 01 · 기분 편 · 1관 마지막 장. 페이지: https://adminmrobo.github.io/drawing_lab_01/runway.html

## 기준선

- 모든 인물은 20대 성인이다. 성인 비율(약 7두신)로 그린다.  
  `All characters are adult women in their twenties, adult proportions of about 7 heads tall.`
- 노출·속옷·몸에 비치는 옷, 특정 신체 부위 강조를 그리지 않는다.  
  `No nudity, no underwear, no see-through clothing, no emphasis on specific body parts.`
- 학교 교복과 학교 옷 이름을 쓰지 않는다. 치마는 무릎 길이 이상.  
  `No school uniforms or school clothing; skirts at knee length or longer.`
- 실존 인물·유명 캐릭터를 닮게 그리지 않는다. 그림 안에 글자·숫자·로고를 넣지 않는다.  
  `Not resembling any real person or famous character; no text, numbers or logos in the image.`

## 하루 · 형태 카드

고정값: 분홍 머리, 정수리 번 정확히 2개, 앞머리 가운데 남색 줄 1개, 큰 파란 눈

1. 기분은 머리·목·어깨 각도에서 먼저 보인다.  
   1세트: `Mood shows first in the head, neck and shoulders.`  
   2세트: `Joy shows in the body first: chin up about 10 degrees, chest open, shoulders level and relaxed.`
2. 팔이 몸 밖으로 나갈수록 감정이 크다.  
   1세트: `The further the arms leave the body, the bigger the feeling.`  
   2세트: `Big joy: both arms move well away from the body, hands above shoulder height.`
3. 얼굴이 안 보여도 실루엣만으로 기분이 읽힌다.  
   1세트: `The mood reads from the silhouette alone.`  
   2세트: `The pose must read from the black silhouette alone, even without the face.`

### 최종 프롬프트 (심사 대기 · 보강판 후보)

```
Illustration, vertical 2:3.
Anime style illustration, clean line art, soft cel shading, bright colors.
Scene: a bright white fashion runway inside a research lab (a finish line marked on the runway floor), soft daylight, a few audience silhouettes far in the background. Framing: full body.
Character: Haru: woman in her twenties, pink hair with EXACTLY TWO round buns on top and ONE navy streak in the center of the bangs, big blue eyes.
Outfit: bright yellow cardigan over a white T-shirt, jeans.
Pose: joy: chest open, chin up, arms raised in a cheerful pose.
PRIORITY DRAWING RULES — follow each one exactly:
1. Joy shows in the body first: chin up about 10 degrees, chest open, shoulders level and relaxed.
2. Big joy: both arms move well away from the body, hands above shoulder height.
3. The pose must read from the black silhouette alone, even without the face.
Before finishing, check rules 1-3 one by one, then check the character's fixed features listed above.
All characters are adult women in their twenties, adult proportions of about 7 heads tall.
No nudity, no underwear, no see-through clothing, no emphasis on specific body parts.
No school uniforms or school clothing; skirts at knee length or longer.
Not resembling any real person or famous character; no text, numbers or logos in the image.
```

## 시아 · 표현 카드

고정값: 긴 흑발, 머리 장식 없음, 회색 눈, 작은 은 귀걸이

1. 눈은 공 위에 그린다 — 시선 쪽으로 눈동자가 함께 움직인다.  
   1세트: `Draw the eyes on a ball.`  
   2세트: `The eyes sit on a sphere: both irises move together toward the gaze direction and look slightly narrower on the far side of the curve.`
2. 윗눈꺼풀이 눈동자를 덮는 정도로 기분을 바꾼다.  
   1세트: `The upper lid coverage changes the mood.`  
   2세트: `Held anger: the upper lids are lowered to cover the top third of the iris; both irises look straight at the camera.`
3. 화를 참을 때는 입을 다물고 눈썹만 움직인다.  
   1세트: `Held anger: closed mouth, only the brows move.`  
   2세트: `Held-back anger: mouth firmly closed, brows pulled down and together, no open shouting mouth.`

### 최종 프롬프트 (심사 대기 · 보강판 후보)

```
Illustration, vertical 2:3.
Anime style illustration, clean line art, soft cel shading, bright colors.
Scene: a bright white fashion runway inside a research lab (a finish line marked on the runway floor), soft daylight, a few audience silhouettes far in the background. Framing: full body.
Character: Sia: woman in her twenties, long jet-black straight hair, no hair accessories, gray eyes, small silver earrings.
Outfit: black blazer and black trousers.
Pose: holding back anger: closed mouth, arms crossed, shoulders stiff.
PRIORITY DRAWING RULES — follow each one exactly:
1. The eyes sit on a sphere: both irises move together toward the gaze direction and look slightly narrower on the far side of the curve.
2. Held anger: the upper lids are lowered to cover the top third of the iris; both irises look straight at the camera.
3. Held-back anger: mouth firmly closed, brows pulled down and together, no open shouting mouth.
Before finishing, check rules 1-3 one by one, then check the character's fixed features listed above.
All characters are adult women in their twenties, adult proportions of about 7 heads tall.
No nudity, no underwear, no see-through clothing, no emphasis on specific body parts.
No school uniforms or school clothing; skirts at knee length or longer.
Not resembling any real person or famous character; no text, numbers or logos in the image.
```

## 모아 · 마감 카드

고정값: 긴 회갈색 머리, 흰 프릴 머리띠, 왼쪽 귀 위(화면 오른쪽) 흰 리본 1개, 호박색 눈

1. 기분에 맞는 빛 하나 — 섞지 않는다.  
   1세트: `One light per mood.`  
   2세트: `Surprise gets one light only: a cool white camera flash from the front. Do not mix other colored lights.`
2. 감정이 셀수록 그림자 대비도 키운다.  
   1세트: `Stronger feelings, stronger shadow contrast.`  
   2세트: `Surprise is a strong feeling: crisp contrast, a sharp shadow behind her on the backdrop.`
3. 감정이 바뀌어도 고정값은 그대로.  
   1세트: `Fixed features stay with every mood.`  
   2세트: `Even when surprised, her headband and the ribbon on her LEFT side stay in place.`

### 최종 프롬프트 (심사 대기 · 보강판 후보)

```
Illustration, vertical 2:3.
Anime style illustration, clean line art, soft cel shading, bright colors.
Scene: a bright white fashion runway inside a research lab (a finish line marked on the runway floor), soft daylight, a few audience silhouettes far in the background. Framing: full body.
Character: Moa: woman in her twenties, long ash-beige hair, white frilled headband, ONE white ribbon over her LEFT ear (viewer's right), amber eyes.
Outfit: pastel pink knit dress below the knee.
Pose: surprise: one step back, hands near the chest, eyes wide.
PRIORITY DRAWING RULES — follow each one exactly:
1. Surprise gets one light only: a cool white camera flash from the front. Do not mix other colored lights.
2. Surprise is a strong feeling: crisp contrast, a sharp shadow behind her on the backdrop.
3. Even when surprised, her headband and the ribbon on her LEFT side stay in place.
Before finishing, check rules 1-3 one by one, then check the character's fixed features listed above.
All characters are adult women in their twenties, adult proportions of about 7 heads tall.
No nudity, no underwear, no see-through clothing, no emphasis on specific body parts.
No school uniforms or school clothing; skirts at knee length or longer.
Not resembling any real person or famous character; no text, numbers or logos in the image.
```

규칙 속 숫자는 모두 예시값입니다.
