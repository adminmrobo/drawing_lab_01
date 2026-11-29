**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# 그리기 연구실 01 · 기분 편

> 같은 얼굴, 다른 마음 — 얼굴이 안 보여도 읽히는 몸의 기분, 喜怒哀楽+驚虚 여섯 감정, 공 위에 그리는 눈, 기분을 더하는 빛과 그림자를 실험으로 익히고, AI 표정 문장·가림 영역·VFX 표정 값으로 옮겨 봅니다.

**사이트:** https://adminmrobo.github.io/drawing_lab_01/
**앞 시리즈:** [구조 먼저 보는 캐릭터 그리기 연구실](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) · [구조 먼저 그리기 연구실 01 · 옷장 편](https://adminmrobo.github.io/structure_first_drawing_lab_01/)

## 언어

이 시리즈는 한국어 원본과 외국어판 6개로 볼 수 있다.

- 고르는 방법: 화면 최상단 메뉴의 🌐 언어 선택 상자나 오른쪽 아래 🌐 배너에서 고른다. 고른 언어는 브라우저에 기억된다.
- 자동 전환: 한국어 페이지에 처음 들어오면, 브라우저 언어가 지원 언어일 때 그 언어판으로 옮겨 간다. 번역판 주소로 들어오면 그대로 연다.
- 주소 끝에 `?lang=en`처럼 붙이면 그 언어로 바로 연다.
- 언어판 파일은 `이름.언어코드.html` 꼴이다.

<!-- i18n:langtable -->
| 언어 | 파일 이름 | 바로 보기 |
|---|---|---|
| 한국어 | `index.html` | [바로 보기](https://adminmrobo.github.io/drawing_lab_01/index.html) |
| English | `index.en.html` | [바로 보기](https://adminmrobo.github.io/drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [바로 보기](https://adminmrobo.github.io/drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [바로 보기](https://adminmrobo.github.io/drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [바로 보기](https://adminmrobo.github.io/drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [바로 보기](https://adminmrobo.github.io/drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [바로 보기](https://adminmrobo.github.io/drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## 등장인물
| 역할 | 캐릭터 |
|---|---|
| 모델 | 조수 하루(1·4부), 인턴2 모아(2부), 인턴1 시아(3부), 5부는 셋 모두 |
| 손님 모델 | 박사(2부 분노, 4부 빛 둘) |
| 화가 | 주판봇(얼굴부터·결과부터 서두름), 초파리 연구원(몸과 원리부터 의심) |
| 평가단 | X1·X2·X3 (닮음·원리·자연스러움) |
| 해설 | 박사 |

모델은 모두 20대 성인 연구원입니다(박사는 성인 남성). 원리 실습은 연구실 의상으로 합니다.

## 구성
| 부 | 페이지 | 다루는 것 |
|---|---|---|
| 목차 | `index.html` | 세 줄 요약, 읽는 순서와 시간, 편 목록, 전체 흐름, 등장인물, 원리와 출처 |
| 1부 | `01_body_mood.html` | 실루엣으로 읽히는 기분, 머리·목·어깨 세 선, 목의 범위(몸 + 목), 걸음(보폭 = 키 × (0.35 + 0.15 × 기분)) |
| 2부 | `02_six_emotions.html` | 눈썹·입 두 축, 분노의 두 단계, 놀람의 흰자(1 − r²), 밝은 멍함과 어두운 멍함 |
| 3부 | `03_eyes.html` | 각도별 눈 폭(cos), 공 위의 눈동자, 눈꺼풀 단계와 감은 눈 곡선, 기분별 눈 |
| 4부 | `04_light_mood.html` | 빛의 방향(세기 × cos), 빛 둘의 명·중·암, 역광·테두리 빛·반사판, 기분 터치 |
| 5부 | `05_ai_vfx.html` | 표정 문장 여섯 조각, 얼굴만 가려 다시 그리기(넓이 비율), 표정 값 섞기(가중합), 화풍별 과장 배수 |
| 6부 | `06_failure_lab.html` | 진단 순서 + 표정 그림 실패 8종 + 표정 낱말이 나이를 바꾸는 현상 |
| 7부 | `practice/index.html` | 실전 연습장: 무대·표정 공방·조명실·진단 데스크 |

1~7부에는 부마다 두 개씩 **프롬프트 연습 과제**(직접 쓰고 이어 붙이는 단계별 프롬프트, 예상 결과 그림, 확인표, 흔한 실수)가 있습니다. 예상 결과 그림 14장 요청문: `docs/image_requests_drill/` (14장 모두 반영). 1차가 약했던 6장은 다시 요청해(`docs/image_requests_retry/`), 페이지에 1차·2차 결과와 고친 프롬프트를 나란히 둡니다.

1~6부 끝에는 **프롬프트로 직접 만들어 보기**가 있습니다. 이 페이지 그림을 만드는 프롬프트(A)와 원리를 빼거나 바꾼 비교 문장(B), 결과 확인표, 참고 그림(`assets/refs/`) 내려받기를 담았습니다.

모든 실험은 외부 라이브러리 없이 동작하며, 그림 파일이 없어도 페이지가 완성 상태입니다.

## 그림
- 그림 33장(표지 8 + 본문 17 + 실패 8)은 Genspark로 만듭니다. 요청문: `docs/image_requests/` (저장 이름은 `checklist.csv`).
- 비교 그림(B 결과) 12장 요청문: `docs/image_requests_make/` — 꾸러미 1을 받은 뒤 진행합니다.
- 본문용 33장과 비교용 11장을 반영했습니다(2026-11-23). 5부 얼굴 다시 그리기의 B 결과는 6부 f8 그림으로 대신 보여 줍니다.
- 그림은 원본 해상도 그대로 넣습니다(표지 1920×1080 무손실 WebP). 픽셀아트 표지를 줄이면 픽셀이 뭉개집니다.
- 그림을 바꿀 때는 `assets/img/{이름}.webp`로 넣고 `python3 build/build.py`, 표지는 `python3 build/make_og.py`까지 다시 돌립니다.
- 표지는 16비트 RPG풍 픽셀아트, 본문은 애니풍(5부 4단계만 네 화풍). 실사풍은 캐릭터를 코스프레한 가상의 성인 모델입니다.

## 원리와 출처
1~4부의 원리는 林晃(Go office)·九分くりん 『キャラの気持ちの描き方 — 表情・感情の表と裏を描き分けよう』 p.11~70을 참고했습니다. 수식·기법 출처(램버트 코사인 법칙, 블렌드셰이프, RePaint 2022, 잠재 확산 모델 2022 등)는 각 페이지 바닥글에 있습니다.

## 빌드와 점검
```
python3 build/build.py           # 페이지 + panels.js
python3 build/check_numbers.py   # 본문 숫자 검산
python3 build/make_og.py         # 공유 미리보기
python3 build/check_pages.py     # 390px·1280px 가로 넘침·콘솔 오류·깨진 실험 (로컬 서버 8765)
python3 build/check_missions.py  # 연습장 미션 판정 (로컬 서버 8765)
python3 build/make_requests.py && python3 build/make_requests_make.py   # 그림 요청문
```
작성 방침: `docs/WRITING_POLICY.md` · 페르소나 검사: `docs/persona_review.md`

글 · 안상선 ((주)M-Robo 대표) · [저자 소개](https://adminmrobo.github.io/who_am_i/who_am_i.html)
캐릭터 이름·설정·그림은 저작권자 안상선의 허락 없이 사용할 수 없습니다.

---

<a id="en"></a>

# Drawing lab 01 · Mood edition

> Same Face, Different Heart — learn through experiments the mood read from the body even without the face, the six emotions of joy, anger, sorrow, pleasure with surprise and blankness, eyes drawn on a sphere, and light and shadow that add mood, then carry them into AI expression sentences, occlusion areas, and VFX expression values.

**Site:** https://adminmrobo.github.io/drawing_lab_01/index.en.html
**Earlier series:** [Structure-First Character Drawing Lab](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) · [Structure-First Drawing Lab 01 · Wardrobe edition](https://adminmrobo.github.io/structure_first_drawing_lab_01/)

## Language

This series can be viewed in the Korean original and six foreign-language editions.

- How to choose: pick it from the 🌐 language selector in the top menu, or from the 🌐 banner at the bottom right. The chosen language is remembered by the browser.
- Automatic switching: when you first enter the Korean page, if the browser language is a supported one, it moves to that language edition. If you enter through a translated address, it opens as is.
- Adding `?lang=en` to the end of the address opens that language directly.
- Language edition files are named in the form `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | View directly |
|---|---|---|
| 한국어 | `index.html` | [View directly](https://adminmrobo.github.io/drawing_lab_01/index.html) |
| English | `index.en.html` | [View directly](https://adminmrobo.github.io/drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [View directly](https://adminmrobo.github.io/drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [View directly](https://adminmrobo.github.io/drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View directly](https://adminmrobo.github.io/drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [View directly](https://adminmrobo.github.io/drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View directly](https://adminmrobo.github.io/drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## Cast
| Role | Character |
|---|---|
| Model | Assistant Haru (Parts 1 and 4), intern 2 Moa (Part 2), intern 1 Sia (Part 3), all three in Part 5 |
| Guest model | Doctor (Part 2 anger, Part 4 two lights) |
| Painter | AbaBot (rushes to the face and the result), Fruit Fly Researcher (doubts the body and the principle) |
| Panel | X1·X2·X3 (resemblance, principle, naturalness) |
| Commentary | Doctor |

All models are adult researchers in their 20s (the Doctor is an adult man). Principle practice uses lab outfits.

## Structure
| Part | Page | What it covers |
|---|---|---|
| Contents | `index.html` | Three-line summary, reading order and time, parts list, overall flow, cast, principles and sources |
| Part 1 | `01_body_mood.html` | Mood read from the silhouette, three lines of head, neck, and shoulders, range of the neck (body + neck), steps (stride = height × (0.35 + 0.15 × mood)) |
| Part 2 | `02_six_emotions.html` | Two axes of brows and mouth, two levels of anger, whites of the eyes in surprise (1 − r²), bright and dark blankness |
| Part 3 | `03_eyes.html` | Eye width by angle (cos), pupils on the sphere, lid levels and closed-eye curves, eyes by mood |
| Part 4 | `04_light_mood.html` | Light direction (strength × cos), bright, mid, and dark from two lights, backlight, rim light and reflector, mood touches |
| Part 5 | `05_ai_vfx.html` | Six pieces of an expression sentence, redrawing only the occluded area (area ratio), mixing expression values (weighted sum), exaggeration multiplier by art style |
| Part 6 | `06_failure_lab.html` | Diagnostic order + eight expression-drawing failures + the phenomenon of expression words changing age |
| Part 7 | `practice/index.html` | Practice room: stage, expression workshop, lighting room, diagnosis desk |

Each of Parts 1 through 7 has two **prompt practice exercises**: step-by-step prompts you write and chain together, expected-result images, a checklist, and common mistakes. The request prompts for the 14 expected-result images are in `docs/image_requests_drill/` (all 14 reflected). The six images from the first round that came out weak were requested again (`docs/image_requests_retry/`), and the page shows the first- and second-round results side by side with the revised prompts.

At the end of Parts 1 through 6 there is **Try it yourself with prompts**. It contains prompt (A) that produces this page's image, a comparison sentence (B) with the principle removed or changed, a results checklist, and a link to download the reference images (`assets/refs/`).

Every experiment runs without external libraries, and the page is complete even when the image files are missing.

## Figure
- The 33 images (8 cover + 17 body + 8 failure) are made with Genspark. Request prompts: `docs/image_requests/` (save names go in `checklist.csv`).
- The 12 comparison images (B results) request prompts are in `docs/image_requests_make/`. Proceed after receiving bundle 1.
- The 33 body images and 11 comparison images have been incorporated (2026-11-23). In Part 5's B result for redrawing faces, the Part 6 f8 image is shown instead.
- Images are placed at their original resolution (cover: 1920×1080 lossless WebP). Shrinking the pixel-art cover will blur the pixels.
- To replace an image, place it at `assets/img/{name}.webp` and rerun `python3 build/build.py`; for the cover, run `python3 build/make_og.py` as well.
- The cover is 16-bit RPG-style pixel art; the body is anime style (only the 4th step of Part 5 is in your style). Photorealistic images use fictional adult models cosplaying the characters.

## Principles and Sources
The principles in Parts 1 through 4 draw on Akira Hayashi (Go office) and Kurin Kubun, 『キャラの気持ちの描き方 — 表情・感情の表と裏を描き分けよう』, pp. 11–70. Sources for formulas and techniques (Lambert's cosine law, blendshapes, RePaint 2022, latent diffusion models 2022, etc.) are in each page's footer.

## Build and Checks
```
python3 build/build.py           # 페이지 + panels.js
python3 build/check_numbers.py   # 본문 숫자 검산
python3 build/make_og.py         # 공유 미리보기
python3 build/check_pages.py     # 390px·1280px 가로 넘침·콘솔 오류·깨진 실험 (로컬 서버 8765)
python3 build/check_missions.py  # 연습장 미션 판정 (로컬 서버 8765)
python3 build/make_requests.py && python3 build/make_requests_make.py   # 그림 요청문
```
Writing policy: `docs/WRITING_POLICY.md` · Persona review: `docs/persona_review.md`

Written by Ahn Sangsun (CEO, M-Robo Inc.) · [About the author](https://adminmrobo.github.io/who_am_i/who_am_i.html)
Character names, settings, and images may not be used without permission from the copyright holder, Ahn Sangsun.

---

<a id="zh"></a>

# 绘画研究室 01 · 心情篇

> 同一张脸，不同的心 — 通过实验学习：即使看不到脸，身体也能读出心情；喜怒哀乐+惊虚六种情绪；画在球面上的眼睛；用光影增添心情，并将其转化为AI表情文本、遮挡区域与VFX表情数值。

**网站：** https://adminmrobo.github.io/drawing_lab_01/index.zh.html
**前作系列：** [先看结构的角色绘画研究室](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) · [先看结构的绘画研究室 01 · 衣柜篇](https://adminmrobo.github.io/structure_first_drawing_lab_01/)

## 语言

本系列提供韩语原版及6种外语版本。

- 选择方法：在页面顶部菜单的🌐语言选择框，或右下角🌐横幅中选择。所选语言会记录在浏览器中。
- 自动切换：首次访问韩语页面时，如浏览器语言为支持的语言，会切换到该语言版本。通过翻译版网址访问时直接打开。
- 在网址末尾加上`?lang=en`等即可直接以该语言打开。
- 语言版文件名为`名称.语言代码.html`格式。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_01/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## 登场人物
| 角色 | 人物 |
|---|---|
| 模特 | 助手小春（第1·4部分）、实习生2茉雅（第2部分）、实习生1西娅（第3部分），第5部分为三人全员 |
| 客座模特 | 博士（第2部分愤怒、第4部分两束光） |
| 画家 | 算盘宝（先看脸、先看结果）、果蝇研究员（先怀疑身体与原理） |
| 评审团 | X1·X2·X3（相似度·原理·自然度） |
| 讲解 | 博士 |

模特均为20多岁的成年研究员（博士为成年男性）。原理练习使用研究室服装。

## 结构
| 部分 | 页面 | 内容 |
|---|---|---|
| 目录 | `index.html` | 三行摘要、阅读顺序与时间、篇目列表、整体流程、登场人物、原理与出处 |
| 第1部分 | `01_body_mood.html` | 只看剪影能读出的心情、头·颈·肩三条线、颈部活动范围（身体 + 颈）、步伐（步幅 = 身高 × (0.35 + 0.15 × 心情)） |
| 第2部分 | `02_six_emotions.html` | 眉毛·嘴两条轴，愤怒的两个层级，惊讶的眼白（1 − r²），明亮的发呆与暗淡的发呆 |
| 第3部分 | `03_eyes.html` | 按角度的眼宽（cos），球面上的瞳孔，眼睑层级与闭眼曲线，各种心情的眼睛 |
| 第4部分 | `04_light_mood.html` | 光的方向（强度 × cos），两束光的明·中·暗，逆光·轮廓光·反光板，心情触感 |
| 第5部分 | `05_ai_vfx.html` | 表情文本六块拼图，只遮住脸重绘（面积比例），表情数值混合（加权和），按画风的夸张倍数 |
| 第6部分 | `06_failure_lab.html` | 诊断步骤 + 表情画八种失败 + 表情词语改变年龄的现象 |
| 第7部分 | `practice/index.html` | 实战练习场：舞台·表情工坊·灯光室·诊断台 |

第1–7部每部各有两个**提示词练习题**（亲手写并逐步拼接的提示词、预期结果图、检查表、常见错误）。预期结果图14张的请求文档：`docs/image_requests_drill/`（14张全部已纳入）。对第一轮效果较弱的6张，已重新请求（`docs/image_requests_retry/`），页面上并列展示第一轮与第二轮的结果以及修改后的提示词。

第1–6部末尾有**亲手制作**的环节。包括生成本页图片的提示词（A）、去掉原理或改动后的对比句子（B）、结果检查表，以及参考图（`assets/refs/`）的下载。

所有实验都无需外部库即可运行，即使没有图片文件，页面也已完整。

## 图
- 33张图（封面8张 + 正文17张 + 失败案例8张）由Genspark生成。请求文档：`docs/image_requests/`（保存名为`checklist.csv`）。
- 对比图（B结果）12张的请求文档：`docs/image_requests_make/` —— 获取第1包后再进行。
- 已纳入正文用的33张图和对比用的11张图（2026-11-23）。第5部“重新绘制脸部”的B结果，改由第6部的f8图代为展示。
- 图片按原始分辨率原样嵌入（封面为1920×1080无损WebP）。若缩小像素艺术封面，像素会糊掉。
- 更换图片时，请放入`assets/img/{名称}.webp`，然后重新运行`python3 build/build.py`；封面还需运行`python3 build/make_og.py`。
- 封面为16位RPG风像素艺术，正文为动漫风（仅第5部第4步为你的画风）。写实风是对角色进行cosplay的虚构成人模特。

## 原理与出处
第1–4部的原理参考了林晃（Go office）、九分くりん《キャラの気持ちの描き方 — 表情・感情の表と裏を描き分けよう》p.11–70。公式与技法的出处（兰伯特余弦定律、混合形状、RePaint 2022、潜在扩散模型2022等）见各页页脚。

## 构建与检查
```
python3 build/build.py           # 페이지 + panels.js
python3 build/check_numbers.py   # 본문 숫자 검산
python3 build/make_og.py         # 공유 미리보기
python3 build/check_pages.py     # 390px·1280px 가로 넘침·콘솔 오류·깨진 실험 (로컬 서버 8765)
python3 build/check_missions.py  # 연습장 미션 판정 (로컬 서버 8765)
python3 build/make_requests.py && python3 build/make_requests_make.py   # 그림 요청문
```
写作方针：`docs/WRITING_POLICY.md` · 角色检查：`docs/persona_review.md`

撰文 安相善（M-Robo 公司 CEO）· [作者简介](https://adminmrobo.github.io/who_am_i/who_am_i.html)
角色名称、设定与图片未经版权所有者安相善许可，不得使用。

---

<a id="ja"></a>

# 描く研究室01 · 気分編

> Same Face, Different Mind — recognize mood from the body even without the face; learn the six emotions (喜怒哀楽 plus 驚 and 虚), eyes drawn on a sphere, and light and shadow that add mood through experiments; then carry it into AI expression sentences, masked regions, and VFX expression values.

**Site:** https://adminmrobo.github.io/drawing_lab_01/index.ja.html
**Previous series:** [Character Drawing Lab, Structure First](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) · [Drawing Lab 01 Structure First · Wardrobe Edition](https://adminmrobo.github.io/structure_first_drawing_lab_01/)

## Language

This series can be viewed in the original Korean and six foreign-language editions.

- How to choose: pick from the 🌐 language selector in the top menu, or from the 🌐 banner at the bottom right. The chosen language is remembered in the browser.
- Auto switch: when you first enter a Korean page, if the browser language is a supported language, it moves to that language edition. If you enter through a translation address, it opens as is.
- Adding `?lang=en` like this to the end of the address opens that language directly.
- Language edition files are named in the form `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | Open directly |
|---|---|---|
| 한국어 | `index.html` | [Open](https://adminmrobo.github.io/drawing_lab_01/index.html) |
| English | `index.en.html` | [Open](https://adminmrobo.github.io/drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [Open](https://adminmrobo.github.io/drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [Open](https://adminmrobo.github.io/drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Open](https://adminmrobo.github.io/drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [Open](https://adminmrobo.github.io/drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Open](https://adminmrobo.github.io/drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## Characters
| Role | Character |
|---|---|
| Model | Assistant Haru (Parts 1 and 4), Intern 2 Moa (Part 2), Intern 1 Sia (Part 3), all three in Part 5 |
| Guest model | Dr. (Part 2 anger, Part 4 two lights) |
| Painters | Abacus Bot (rushes to face and result), Fruit Fly Researcher (doubts body and principle) |
| Panel | X1·X2·X3 (likeness · principle · naturalness) |
| Commentary | 博士 |

All models are adult researchers in their 20s (Dr. is an adult man). Principle practice uses lab outfits.

## Structure
| Part | Page | What it covers |
|---|---|---|
| Index | `index.html` | Three-line summary, reading order and time, part list, overall flow, characters, principles and sources |
| Part 1 | `01_body_mood.html` | Mood read from the silhouette, three lines of head, neck, and shoulders, range of the neck (body + neck), steps (stride = height × (0.35 + 0.15 × mood)) |
| Part 2 | `02_six_emotions.html` | Two axes of brows and mouth, two stages of anger, whites of the eyes (1 − r²), bright and dark blankness |
| Part 3 | `03_eyes.html` | Eye width by angle (cos), pupils on the sphere, eyelid stages and closed-eye curve, eyes by mood |
| Part 4 | `04_light_mood.html` | Direction of light (intensity × cos), bright/mid/dark from two lights, backlight · rim light · reflector, mood touch |
| Part 5 | `05_ai_vfx.html` | Six pieces of expression sentence, redrawing by masking only the face (area ratio), blending expression values (weighted sum), exaggeration multiplier by art style |
| Part 6 | `06_failure_lab.html` | Diagnosis order + eight facial-drawing failures + the phenomenon of expression words changing age |
| Part 7 | `practice/index.html` | Practice room: stage · expression workshop · light room · diagnosis desk |

第1〜7部には、各部に2つずつ**プロンプト練習課題**（自分で書いて繋げる段階的プロンプト、予想結果の図、確認表、よくある間違い）があります。予想結果の図14枚の依頼文は `docs/image_requests_drill/` にあり、14枚すべて反映しています。1回目の出来が弱かった6枚は作り直し（`docs/image_requests_retry/`）、ページに1回目・2回目の結果と直したプロンプトを並べて置いています。

第1〜6部の終わりには**プロンプトで自分で作ってみる**があります。このページの図を作るプロンプト（A）と、原理を抜いたり変えたりした比較文（B）、結果の確認表、参考図（`assets/refs/`）のダウンロードを載せています。

すべての実験は外部ライブラリなしで動き、図のファイルがなくてもページは完成した状態です。

## 図
- 図33枚（表紙8＋本文17＋失敗8）はGensparkで作ります。依頼文は `docs/image_requests/` にあります（保存名は `checklist.csv`）。
- 比較図（Bの結果）12枚の依頼文は `docs/image_requests_make/` にあります。パック1を受け取ってから進めてください。
- 本文用33枚と比較用11枚を反映しました（2026-11-23）。第5部「顔の描き直し」のBの結果は、第6部のf8の図で代わりに示しています。
- 図は原寸のまま入れます（表紙は1920×1080の無劣化WebP）。ドット絵の表紙を縮小するとピクセルが崩れます。
- 図を差し替えるときは `assets/img/{名前}.webp` に入れ、`python3 build/build.py`、表紙は `python3 build/make_og.py` まで実行し直してください。
- 表紙は16bit RPG風のドット絵、本文はアニメ風（第5部の4段階目だけ君の画風）です。実写風はキャラをコスプレした架空の成人モデルです。

## Principles and sources
1〜4部の原理は林晃（Go office）・九分くりん『キャラの気持ちの描き方 — 表情・感情の表と裏を描き分けよう』p.11〜70を参考にしました。数式や技法の出典（ランバート余弦則、ブレンドシェイプ、RePaint 2022、潜在拡散モデル 2022 など）は各ページの末尾にあります。

## ビルドと点検
```
python3 build/build.py           # 페이지 + panels.js
python3 build/check_numbers.py   # 본문 숫자 검산
python3 build/make_og.py         # 공유 미리보기
python3 build/check_pages.py     # 390px·1280px 가로 넘침·콘솔 오류·깨진 실험 (로컬 서버 8765)
python3 build/check_missions.py  # 연습장 미션 판정 (로컬 서버 8765)
python3 build/make_requests.py && python3 build/make_requests_make.py   # 그림 요청문
```
執筆方針：`docs/WRITING_POLICY.md` · ペルソナ検査：`docs/persona_review.md`

文 · 安尚宣（(株)M-Robo 代表） · [著者紹介](https://adminmrobo.github.io/who_am_i/who_am_i.html)
キャラクターの名前・設定・図は、著作権者である安尚宣の許可なく使用できません。

---

<a id="uz"></a>

# Chizish laboratoriyasi 01 · Kayfiyat bo‘limi

> Bir xil yuz, boshqa-boshqa his — yuz ko‘rinmasa ham o‘qiladigan tana kayfiyati, 喜怒哀楽+驚虚 olti hissiyoti, to‘p ustiga chiziladigan ko‘z, kayfiyatni kuchaytiradigan yorug‘lik va soya — tajribalar orqali o‘rganiladi, AI yuz matni, qoplangan soha va VFX yuz qiymatlariga o‘tkaziladi.

**Sayt:** https://adminmrobo.github.io/drawing_lab_01/index.uz.html
**Oldingi seriya:** [Tuzilmani avval ko‘rib chizish laboratoriyasi](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) · [Tuzilmani avval chizish laboratoriyasi 01 · Kiyim javoni](https://adminmrobo.github.io/structure_first_drawing_lab_01/)

## Til

Bu seriya koreys asl nusxasi va 6 ta chet el tilida ko‘rilishi mumkin.

- Tanlash: sahifa tepasidagi menyudagi 🌐 til tanlovchi yoki pastki o‘ngdagi 🌐 banner orqali tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o‘tish: koreys sahifasiga birinchi kirganingizda brauzer tili qo‘llab-quvvatlanadigan bo‘lsa, o‘sha til versiyasiga o‘tiladi. Tarjima manziliga to‘g‘ridan-to‘g‘ri kirsangiz, shu holatda ochiladi.
- Manzil oxiriga `?lang=en` kabi qo‘shsangiz, o‘sha tilda darhol ochiladi.
- Til fayli `nom.tilkodi.html` ko‘rinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ochish |
|---|---|---|
| 한국어 | `index.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_01/index.html) |
| English | `index.en.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## Qahramonlar
| Rol | Qahramon |
|---|---|
| Model | Yordamchi Haru (1 va 4-bo‘lim), stajyor 2 Moa (2-bo‘lim), stajyor 1 Sia (3-bo‘lim), 5-bo‘limda uchalasi |
| Mehmon model | Doktor (2-bo‘lim g‘azab, 4-bo‘lim ikki yorug‘lik) |
| Rassomlar | Hisobchi-bot (yuz va natijadan shoshiladi), Meva pashshasi tadqiqotchisi (tana va qonundan shubhalanadi) |
| Ekspertlar | X1·X2·X3 (o‘xshashlik · qonun · tabiiylik) |
| Sharhlovchi | Doktor |

Modellar — hammasi 20 yoshli kattalar tadqiqotchilari (doktor — katta yoshli erkak). Qonun mashqlari laboratoriya kiyimlarida bajariladi.

## Tuzilishi
| Bo‘lim | Sahifa | Nimalar yoritiladi |
|---|---|---|
| Mundarija | `index.html` | Uch qatorli xulosa, o‘qish tartibi va vaqt, bo‘limlar ro‘yxati, umumiy oqim, qahramonlar, asos va manbalar |
| 1-bo‘lim | `01_body_mood.html` | Siluet orqali o‘qiladigan kayfiyat, bosh-bo‘yin-yelka uchta chizig‘i, bo‘yin doirasi (tana + bo‘yin), qadam (qadam uzunligi = bo‘y × (0.35 + 0.15 × kayfiyat)) |
| 2-bo‘lim | `02_six_emotions.html` | Qosh-og‘iz ikki o‘qi, g‘azabning ikki darajasi, hayratdagi oq qism (1 − r²), yorqin va qorong‘i hayron qarash |
| 3-bo‘lim | `03_eyes.html` | Burchakka ko‘ra ko‘z kengligi (cos), sharning ustidagi qorachiq, qovoq bosqichlari va yopiq ko‘z egri chizig‘i, kayfiyatga qarab ko‘z |
| 4-bo‘lim | `04_light_mood.html` | Yorug‘lik yo‘nalishi (kuch × cos), ikki yorug‘lik — yorqin, o‘rta va soya, qarama-qarshi yorug‘lik, chekka yorug‘lik va aks ettiruvchi ekran, kayfiyat teguvi |
| 5-bo‘lim | `05_ai_vfx.html` | Yuz ifodasi matnining olti bo‘lagi, faqat yuzni niqoblab qayta chizish (yuz maydoni nisbati), yuz qiymatlarini aralashtirish (og‘irlikli yig‘indi), uslub bo‘yicha ortiqcha ta’kid ko‘paytmasi |
| 6-bo‘lim | `06_failure_lab.html` | Tashxis tartibi + yuz chizmasining 8 ta xatosi + yuz so‘zi yoshni o‘zgartiradigan hodisa |
| 7-bo‘lim | `practice/index.html` | Amaliy mashg‘ulot xonasi: sahna, yuz ustaxonasi, yorug‘lik xonasi, tashxis stoli |

Har bir qism uchun ikkita **promptni mashq qilish vazifasi** bor: bosqichma-bosqich oʻzingiz yozib, bir-biriga ulaydigan promptlar, kutilgan natija rasmi, tekshiruv jadvali va odatiy xatolar. Kutilgan natija rasmlarining 14 ta soʻrov matni: `docs/image_requests_drill/` (14 tasi ham aks ettirilgan). Birinchi urinishda sust chiqqan 6 ta rasm qayta soʻralgan (`docs/image_requests_retry/`), sahifada birinchi va ikkinchi natijalar hamda tuzatilgan promptlar yonma-yon qoʻyilgan.

1–6-qismlar oxirida **promptlar bilan oʻzingiz yasab koʻring** boʻlimi bor: bu sahifa rasmini yasash prompti (A), prinsipi olib tashlangan yoki oʻzgartirilgan taqqoslash matni (B), natija tekshiruv jadvali va koʻrsatma rasmlari (`assets/refs/`) yuklab olish havolasi berilgan.

Barcha tajribalar tashqi kutubxonasiz ishlaydi va rasm fayllari boʻlmasa ham sahifa toʻliq holda tayyor.

## Rasm
- 33 ta rasm (muqova 8 + matn ichidagi 17 + muvaffaqiyatsiz 8) Genspark orqali yasaladi. Soʻrov matnlari: `docs/image_requests/` (saqlash nomi `checklist.csv`).
- Taqqoslash rasmlari (B natijasi) uchun 12 ta soʻrov matni: `docs/image_requests_make/` — 1-toʻplamni olgach bajariladi.
- Matn uchun 33 ta va taqqoslash uchun 11 ta rasm aks ettirildi (2026-11-23). 5-qismdagi «yuzni qayta chizish»ning B natijasi oʻrniga 6-qismdagi f8 rasmi koʻrsatiladi.
- Rasmlar asl oʻlchamida (aniqligini yoʻqotmasdan, 1920×1080 WebP) joylanadi. Piksel-art muqovani kichraytirsangiz piksellar xiralashadi.
- Rasmni almashtirish uchun uni `assets/img/{nom}.webp` nomi bilan joylang, soʻng `python3 build/build.py`, muqova uchun `python3 build/make_og.py` ni qayta ishga tushiring.
- Muqova 16-bitli RPG uslubidagi piksel-art, matn esa anime uslubida (5-qismning 4-bosqichi sizning uslubingizda). Realistik uslub — qahramonlar kostyumida koʻrsatilgan xayoliy katta yoshli model.

## Prinsiplar va manbalar
1–4-qismlardagi prinsiplar 林晃 (Go office) va 九分くりん «キャラの気持ちの描き方 — 表情・感情の表と裏を描き分けよう» kitobining 11–70-betlariga asoslangan. Formulalar va usullarning manbalari (Lambert kosinus qonuni, blendshape, 2022-yildagi RePaint, 2022-yildagi latent diffuziya modeli va boshqalar) har bir sahifa pastki qismida.

## Yigʻish va tekshiruv
```
python3 build/build.py           # 페이지 + panels.js
python3 build/check_numbers.py   # 본문 숫자 검산
python3 build/make_og.py         # 공유 미리보기
python3 build/check_pages.py     # 390px·1280px 가로 넘침·콘솔 오류·깨진 실험 (로컬 서버 8765)
python3 build/check_missions.py  # 연습장 미션 판정 (로컬 서버 8765)
python3 build/make_requests.py && python3 build/make_requests_make.py   # 그림 요청문
```
Yozish tamoyillari: `docs/WRITING_POLICY.md` · Persona tekshiruvi: `docs/persona_review.md`

Muallif: Ahn Sangsun (M-Robo kompaniyasi rahbari) · [Muallif haqida](https://adminmrobo.github.io/who_am_i/who_am_i.html)
Qahramonlarning ismlari, sozlamalari va rasmlari muallif Ahn Sangsunning roziligisiz ishlatilishi mumkin emas.

---

<a id="ru"></a>

# Лаборатория рисования 01 · Часть о настроении

> Одно лицо, разные чувства — узнаваемое настроение по телу даже без лица, шесть эмоций (喜怒哀楽+驚虚), глаза на шаре, свет и тень, усиливающие настроение, — изучаем через опыты и переносим в AI-фразы для выражений, области перекрытия и значения выражений для VFX.

**Сайт:** https://adminmrobo.github.io/drawing_lab_01/index.ru.html
**Предыдущая серия:** [Лаборатория рисования персонажей со строения](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) · [Лаборатория рисования со строения 01 · Часть о гардеробе](https://adminmrobo.github.io/structure_first_drawing_lab_01/)

## Язык

Эта серия доступна на корейском (оригинал) и ещё на шести языках.

- Как выбрать: в верхнем меню выберите язык в поле 🌐 или нажмите баннер 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автопереход: при первом открытии корейской страницы, если язык браузера поддерживается, страница откроется на этом языке. Адрес переводной версии открывается сразу.
- Чтобы открыть сразу на языке, добавьте к адресу `?lang=en` и т. п.
- Имя файла языковой версии имеет вид `имя.код-языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_01/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## Персонажи
| Роль | Персонаж |
|---|---|
| Модель | Ассистент Хару (части 1 и 4), стажёр 2 Моа (часть 2), стажёр 1 Сия (часть 3), часть 5 — все три |
| Гость-модель | Доктор (часть 2, гнев; часть 4, два источника света) |
| Художники | АбаБот (спешит с лицом и результатом), Исследователь-дрозофила (сомневается в теле и принципах) |
| Жюри | X1·X2·X3 (сходство · принцип · естественность) |
| Комментарии | Доктор |

Все модели — взрослые научные сотрудники 20 лет (Доктор — взрослый мужчина). Практика принципов проходит в лабораторной одежде.

## Состав
| Часть | Страница | Что рассматривается |
|---|---|---|
| Оглавление | `index.html` | Три строки коротко, порядок чтения и время, список частей, общий ход, персонажи, принципы и источники |
| Часть 1 | `01_body_mood.html` | Настроение, читаемое по силуэту, три линии головы, шеи и плеч, диапазон шеи (тело + шея), шаг (длина шага = рост × (0,35 + 0,15 × настроение)) |
| Часть 2 | `02_six_emotions.html` | Две оси бровей и рта, два уровня гнева, белки при удивлении (1 − r²), светлое и тёмное оцепенение |
| Часть 3 | `03_eyes.html` | Ширина глаза по углу (cos), зрачок на шаре, ступени век и линия закрытых глаз, глаза по настроению |
| Часть 4 | `04_light_mood.html` | Направление света (сила × cos), светлый, средний и тёмный тон при двух источниках, контровой свет, кромочный свет и отражатель, касания настроения |
| Часть 5 | `05_ai_vfx.html` | Шесть кусочков фразы о выражении, перерисовка закрытой области (по доле площади), смешивание значений выражения (взвешенная сумма), коэффициент преувеличения по стилю |
| Часть 6 | `06_failure_lab.html` | Порядок диагностики + 8 ошибок рисунка выражения + явление, когда слова о выражении меняют возраст |
| Часть 7 | `practice/index.html` | Практическая лаборатория: сцена, мастерская выражений, световая комната, диагностический стол |

В главах 1–7 к каждой главе есть два **упражнения на промпты** (пошаговые промпты, которые вы пишете и дописываете сами, картинки ожидаемого результата, таблица проверки и типичные ошибки). Запросы на 14 картинок ожидаемого результата: `docs/image_requests_drill/` (учтены все 14). Шесть картинок, где первая попытка вышла слабой, перезапрошены (`docs/image_requests_retry/`), и на странице первый и второй результаты с исправленным промптом показаны рядом.

В конце глав 1–6 есть **практика: сделайте сами по промпту**. Здесь промпт (A), которым создаётся картинка этой страницы, сравнительная формулировка (B) без принципа или с изменённым принципом, таблица проверки результата и загрузка опорных картинок (`assets/refs/`).

Все эксперименты работают без внешних библиотек, и страница полностью готова даже без файлов картинок.

## Рисунок
- 33 картинки (обложки 8 + основной текст 17 + неудачные 8) создаются в Genspark. Запросы: `docs/image_requests/` (сохраняйте под именем `checklist.csv`).
- 12 картинок для сравнения (результат B) — запросы в `docs/image_requests_make/`. Приступайте, получив пакет 1.
- Учтены 33 картинки для основного текста и 11 для сравнения (2026-11-23). Результат B для переделки лица в главе 5 показан вместо этого картинкой f8 из главы 6.
- Картинки вставляются в исходном разрешении (обложка 1920×1080 в WebP без потерь). Если уменьшить пиксельную обложку, пиксели размоются.
- Чтобы заменить картинку, положите файл в `assets/img/{имя}.webp`, затем запустите `python3 build/build.py`, а для обложек ещё `python3 build/make_og.py`.
- Обложки — пиксель-арт в стиле 16-битной RPG, основной текст — аниме-стиль (только шаг 4 главы 5 в вашей манере). Фотореалистичные картинки — вымышленные взрослые модели, одетые в образы персонажей.

## Принципы и источники
Принципы глав 1–4 основаны на книге 林晃 (Go office) и 九分くりん «キャラの気持ちの描き方 — 表情・感情の表と裏を描き分けよう», стр. 11–70. Источники формул и техник (закон косинусов Ламберта, blendshape, RePaint 2022, латентные диффузионные модели 2022 и др.) указаны в нижнем колонтитуле каждой страницы.

## Сборка и проверка
```
python3 build/build.py           # 페이지 + panels.js
python3 build/check_numbers.py   # 본문 숫자 검산
python3 build/make_og.py         # 공유 미리보기
python3 build/check_pages.py     # 390px·1280px 가로 넘침·콘솔 오류·깨진 실험 (로컬 서버 8765)
python3 build/check_missions.py  # 연습장 미션 판정 (로컬 서버 8765)
python3 build/make_requests.py && python3 build/make_requests_make.py   # 그림 요청문
```
Правила написания: `docs/WRITING_POLICY.md` · проверка персонажей: `docs/persona_review.md`

Текст: Ahn Sangsun (генеральный директор M-Robo) · [об авторе](https://adminmrobo.github.io/who_am_i/who_am_i.html)
Имена персонажей, сеттинг и картинки охраняются авторским правом Ahn Sangsun и не могут использоваться без его разрешения.

---

<a id="vi"></a>

# Phòng vẽ 01 · Tập tâm trạng

> Cùng một khuôn mặt, những lòng khác nhau — tâm trạng đọc được qua cơ thể dù không thấy mặt, sáu cảm xúc hỷ nộ ai lạc + kinh hư, mắt vẽ trên quả cầu, ánh sáng và bóng làm tăng tâm trạng. Học bằng thí nghiệm rồi chuyển sang câu biểu cảm AI, vùng che và giá trị biểu cảm VFX.

**Trang web:** https://adminmrobo.github.io/drawing_lab_01/index.vi.html
**Loạt trước:** [Phòng vẽ nhân vật xem cấu trúc trước](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) · [Phòng vẽ 01 xem cấu trúc trước · Tập tủ đồ](https://adminmrobo.github.io/structure_first_drawing_lab_01/)

## Ngôn ngữ

Loạt này có bản gốc tiếng Hàn và 6 bản dịch.

- Cách chọn: chọn trong hộp 🌐 ngôn ngữ ở menu trên cùng, hoặc ở biểu ngữ 🌐 góc dưới bên phải. Ngôn ngữ đã chọn được trình duyệt ghi nhớ.
- Tự chuyển: khi vào trang tiếng Hàn lần đầu, nếu ngôn ngữ trình duyệt được hỗ trợ thì sẽ chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng bản đó.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mãngônngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_01/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## Nhân vật
| Vai trò | Nhân vật |
|---|---|
| Người mẫu | Trợ lý Haru (phần 1·4), thực tập sinh 2 Moa (phần 2), thực tập sinh 1 Sia (phần 3), phần 5 có cả ba |
| Người mẫu khách | Tiến sĩ (phần 2 giận, phần 4 hai nguồn sáng) |
| Họa sĩ | AbaBot (vội vàng từ khuôn mặt và kết quả), Nhà nghiên cứu Ruồi giấm (nghi ngờ từ cơ thể và nguyên lý) |
| Hội đồng | X1·X2·X3 (độ giống·nguyên lý·độ tự nhiên) |
| Giải thích | Tiến sĩ |

Người mẫu đều là người trưởng thành ngoài 20 tuổi (Tiến sĩ là nam giới trưởng thành). Phần thực hành nguyên lý dùng trang phục phòng thí nghiệm.

## Cấu trúc
| Phần | Trang | Nội dung |
|---|---|---|
| Mục lục | `index.html` | Tóm tắt ba dòng, thứ tự đọc và thời gian, danh sách phần, toàn cảnh, nhân vật, nguyên lý và nguồn |
| Phần 1 | `01_body_mood.html` | Tâm trạng đọc được qua hình bóng, ba đường đầu-cổ-vai, phạm vi cổ (thân + cổ), bước đi (độ dài bước = chiều cao × (0.35 + 0.15 × tâm trạng)) |
| Phần 2 | `02_six_emotions.html` | Hai trục lông mày-miệng, hai mức giận, lòng trắng kinh ngạc (1 − r²), thẫn thờ sáng và thẫn thờ tối |
| Phần 3 | `03_eyes.html` | Độ rộng mắt theo góc (cos), con ngươi trên quả cầu, các bậc mi mắt và đường mắt nhắm, mắt theo tâm trạng |
| Phần 4 | `04_light_mood.html` | Hướng sáng (độ mạnh × cos), độ sáng-vừa-tối của hai nguồn sáng, ngược sáng·viền sáng·tấm phản xạ, chạm tâm trạng |
| Phần 5 | `05_ai_vfx.html` | Sáu mảnh câu biểu cảm, vẽ lại chỉ vùng khuất mặt (theo tỷ lệ diện tích), trộn giá trị biểu cảm (tổng có trọng số), hệ số phóng đại theo phong cách họa |
| Phần 6 | `06_failure_lab.html` | Trình tự chẩn đoán + tám lỗi tranh biểu cảm + hiện tượng từ chỉ biểu cảm làm đổi tuổi |
| Phần 7 | `practice/index.html` | Phòng luyện tập thực chiến: sân khấu·xưởng biểu cảm·phòng ánh sáng·bàn chẩn đoán |

Ở các phần 1–7, mỗi phần đều có hai **bài tập luyện prompt**: các prompt từng bước để bạn tự viết và ghép lại, hình ảnh kết quả dự kiến, bảng kiểm tra và những lỗi thường gặp. Yêu cầu tạo 14 hình kết quả dự kiến nằm ở `docs/image_requests_drill/` (đã phản ánh đủ 14 hình). Sáu hình ở lần 1 còn yếu được yêu cầu lại (`docs/image_requests_retry/`), và trang hiển thị song song kết quả lần 1, lần 2 cùng prompt đã sửa.

Cuối các phần 1–6 có phần **tự tay tạo bằng prompt**: prompt (A) để tạo hình minh họa của trang này, câu so sánh (B) đã bỏ hoặc đổi nguyên lý, bảng kiểm tra kết quả, và nơi tải hình tham chiếu (`assets/refs/`).

Mọi thí nghiệm đều chạy không cần thư viện bên ngoài, và trang vẫn hoàn chỉnh ngay cả khi thiếu file hình.

## Hình
- 33 hình (bìa 8 + nội dung 17 + thất bại 8) được tạo bằng Genspark. Yêu cầu: `docs/image_requests/` (lưu tên là `checklist.csv`).
- Yêu cầu tạo 12 hình so sánh (kết quả B) nằm ở `docs/image_requests_make/` — tiến hành sau khi nhận gói 1.
- Đã phản ánh 33 hình cho phần nội dung và 11 hình so sánh (23-11-2026). Kết quả B của phần 5 (vẽ lại khuôn mặt) được thay bằng hình f8 của phần 6.
- Hình được đưa vào đúng độ phân giải gốc (bìa WebP không mất dữ liệu 1920×1080). Thu nhỏ bìa pixel art sẽ làm vỡ điểm ảnh.
- Khi thay hình, đặt vào `assets/img/{tên}.webp` rồi chạy lại `python3 build/build.py`; với bìa, chạy thêm `python3 build/make_og.py`.
- Bìa theo phong cách pixel art RPG 16-bit, phần nội dung theo phong cách anime (chỉ bước 4 của phần 5 là phong cách của bạn). Phong cách người thật là mẫu người lớn hư cấu hóa trang thành nhân vật.

## Nguyên lý và nguồn
Nguyên lý của các phần 1–4 tham khảo 林晃 (Go office) và 九分くりん『キャラの気持ちの描き方 — 表情・感情の表と裏を描き分けよう』 tr. 11–70. Nguồn của các công thức và kỹ thuật (định luật cos Lambert, blendshape, RePaint 2022, mô hình khuếch tán tiềm ẩn 2022, v.v.) nằm ở chân trang của từng phần.

## Xây dựng và kiểm tra
```
python3 build/build.py           # 페이지 + panels.js
python3 build/check_numbers.py   # 본문 숫자 검산
python3 build/make_og.py         # 공유 미리보기
python3 build/check_pages.py     # 390px·1280px 가로 넘침·콘솔 오류·깨진 실험 (로컬 서버 8765)
python3 build/check_missions.py  # 연습장 미션 판정 (로컬 서버 8765)
python3 build/make_requests.py && python3 build/make_requests_make.py   # 그림 요청문
```
Chính sách viết: `docs/WRITING_POLICY.md` · Kiểm tra nhân vật: `docs/persona_review.md`

Văn bản · Ahn Sangsun (Giám đốc điều hành M-Robo) · [Giới thiệu tác giả](https://adminmrobo.github.io/who_am_i/who_am_i.html)
Tên, thiết lập và hình ảnh nhân vật thuộc quyền của tác giả Ahn Sangsun, không được sử dụng nếu không có sự cho phép.

---

<a id="en"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# Drawing lab 01 · Mood edition

> Same Face, Different Heart — learn through experiments the mood read from the body even without the face, the six emotions of joy, anger, sorrow, pleasure with surprise and blankness, eyes drawn on a sphere, and light and shadow that add mood, then carry them into AI expression sentences, occlusion areas, and VFX expression values.

**Site:** https://adminmrobo.github.io/drawing_lab_01/index.en.html
**Earlier series:** [Structure-First Character Drawing Lab](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) · [Structure-First Drawing Lab 01 · Wardrobe edition](https://adminmrobo.github.io/structure_first_drawing_lab_01/)

## Language

This series can be viewed in the Korean original and six foreign-language editions.

- How to choose: pick it from the 🌐 language selector in the top menu, or from the 🌐 banner at the bottom right. The chosen language is remembered by the browser.
- Automatic switching: when you first enter the Korean page, if the browser language is a supported one, it moves to that language edition. If you enter through a translated address, it opens as is.
- Adding `?lang=en` to the end of the address opens that language directly.
- Language edition files are named in the form `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | View directly |
|---|---|---|
| 한국어 | `index.html` | [View directly](https://adminmrobo.github.io/drawing_lab_01/index.html) |
| English | `index.en.html` | [View directly](https://adminmrobo.github.io/drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [View directly](https://adminmrobo.github.io/drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [View directly](https://adminmrobo.github.io/drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View directly](https://adminmrobo.github.io/drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [View directly](https://adminmrobo.github.io/drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View directly](https://adminmrobo.github.io/drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## Cast
| Role | Character |
|---|---|
| Model | Assistant Haru (Parts 1 and 4), intern 2 Moa (Part 2), intern 1 Sia (Part 3), all three in Part 5 |
| Guest model | Doctor (Part 2 anger, Part 4 two lights) |
| Painter | AbaBot (rushes to the face and the result), Fruit Fly Researcher (doubts the body and the principle) |
| Panel | X1·X2·X3 (resemblance, principle, naturalness) |
| Commentary | Doctor |

All models are adult researchers in their 20s (the Doctor is an adult man). Principle practice uses lab outfits.

## Structure
| Part | Page | What it covers |
|---|---|---|
| Contents | `index.html` | Three-line summary, reading order and time, parts list, overall flow, cast, principles and sources |
| Part 1 | `01_body_mood.html` | Mood read from the silhouette, three lines of head, neck, and shoulders, range of the neck (body + neck), steps (stride = height × (0.35 + 0.15 × mood)) |
| Part 2 | `02_six_emotions.html` | Two axes of brows and mouth, two levels of anger, whites of the eyes in surprise (1 − r²), bright and dark blankness |
| Part 3 | `03_eyes.html` | Eye width by angle (cos), pupils on the sphere, lid levels and closed-eye curves, eyes by mood |
| Part 4 | `04_light_mood.html` | Light direction (strength × cos), bright, mid, and dark from two lights, backlight, rim light and reflector, mood touches |
| Part 5 | `05_ai_vfx.html` | Six pieces of an expression sentence, redrawing only the occluded area (area ratio), mixing expression values (weighted sum), exaggeration multiplier by art style |
| Part 6 | `06_failure_lab.html` | Diagnostic order + eight expression-drawing failures + the phenomenon of expression words changing age |
| Part 7 | `practice/index.html` | Practice room: stage, expression workshop, lighting room, diagnosis desk |

Each of Parts 1 through 7 has two **prompt practice exercises**: step-by-step prompts you write and chain together, expected-result images, a checklist, and common mistakes. The request prompts for the 14 expected-result images are in `docs/image_requests_drill/` (all 14 reflected). The six images from the first round that came out weak were requested again (`docs/image_requests_retry/`), and the page shows the first- and second-round results side by side with the revised prompts.

At the end of Parts 1 through 6 there is **Try it yourself with prompts**. It contains prompt (A) that produces this page's image, a comparison sentence (B) with the principle removed or changed, a results checklist, and a link to download the reference images (`assets/refs/`).

Every experiment runs without external libraries, and the page is complete even when the image files are missing.

## Figure
- The 33 images (8 cover + 17 body + 8 failure) are made with Genspark. Request prompts: `docs/image_requests/` (save names go in `checklist.csv`).
- The 12 comparison images (B results) request prompts are in `docs/image_requests_make/`. Proceed after receiving bundle 1.
- The 33 body images and 11 comparison images have been incorporated (2026-11-23). In Part 5's B result for redrawing faces, the Part 6 f8 image is shown instead.
- Images are placed at their original resolution (cover: 1920×1080 lossless WebP). Shrinking the pixel-art cover will blur the pixels.
- To replace an image, place it at `assets/img/{name}.webp` and rerun `python3 build/build.py`; for the cover, run `python3 build/make_og.py` as well.
- The cover is 16-bit RPG-style pixel art; the body is anime style (only the 4th step of Part 5 is in your style). Photorealistic images use fictional adult models cosplaying the characters.

## Principles and Sources
The principles in Parts 1 through 4 draw on Akira Hayashi (Go office) and Kurin Kubun, 『キャラの気持ちの描き方 — 表情・感情の表と裏を描き分けよう』, pp. 11–70. Sources for formulas and techniques (Lambert's cosine law, blendshapes, RePaint 2022, latent diffusion models 2022, etc.) are in each page's footer.

## Build and Checks
```
python3 build/build.py           # 페이지 + panels.js
python3 build/check_numbers.py   # 본문 숫자 검산
python3 build/make_og.py         # 공유 미리보기
python3 build/check_pages.py     # 390px·1280px 가로 넘침·콘솔 오류·깨진 실험 (로컬 서버 8765)
python3 build/check_missions.py  # 연습장 미션 판정 (로컬 서버 8765)
python3 build/make_requests.py && python3 build/make_requests_make.py   # 그림 요청문
```
Writing policy: `docs/WRITING_POLICY.md` · Persona review: `docs/persona_review.md`

Written by Ahn Sangsun (CEO, M-Robo Inc.) · [About the author](https://adminmrobo.github.io/who_am_i/who_am_i.html)
Character names, settings, and images may not be used without permission from the copyright holder, Ahn Sangsun.

---

<a id="en"></a>

# Drawing lab 01 · Mood edition

> Same Face, Different Heart — learn through experiments the mood read from the body even without the face, the six emotions of joy, anger, sorrow, pleasure with surprise and blankness, eyes drawn on a sphere, and light and shadow that add mood, then carry them into AI expression sentences, occlusion areas, and VFX expression values.

**Site:** https://adminmrobo.github.io/drawing_lab_01/index.en.html
**Earlier series:** [Structure-First Character Drawing Lab](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) · [Structure-First Drawing Lab 01 · Wardrobe edition](https://adminmrobo.github.io/structure_first_drawing_lab_01/)

## Language

This series can be viewed in the Korean original and six foreign-language editions.

- How to choose: pick it from the 🌐 language selector in the top menu, or from the 🌐 banner at the bottom right. The chosen language is remembered by the browser.
- Automatic switching: when you first enter the Korean page, if the browser language is a supported one, it moves to that language edition. If you enter through a translated address, it opens as is.
- Adding `?lang=en` to the end of the address opens that language directly.
- Language edition files are named in the form `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | View directly |
|---|---|---|
| 한국어 | `index.html` | [View directly](https://adminmrobo.github.io/drawing_lab_01/index.html) |
| English | `index.en.html` | [View directly](https://adminmrobo.github.io/drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [View directly](https://adminmrobo.github.io/drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [View directly](https://adminmrobo.github.io/drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View directly](https://adminmrobo.github.io/drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [View directly](https://adminmrobo.github.io/drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View directly](https://adminmrobo.github.io/drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## Cast
| Role | Character |
|---|---|
| Model | Assistant Haru (Parts 1 and 4), intern 2 Moa (Part 2), intern 1 Sia (Part 3), all three in Part 5 |
| Guest model | Doctor (Part 2 anger, Part 4 two lights) |
| Painter | AbaBot (rushes to the face and the result), Fruit Fly Researcher (doubts the body and the principle) |
| Panel | X1·X2·X3 (resemblance, principle, naturalness) |
| Commentary | Doctor |

All models are adult researchers in their 20s (the Doctor is an adult man). Principle practice uses lab outfits.

## Structure
| Part | Page | What it covers |
|---|---|---|
| Contents | `index.html` | Three-line summary, reading order and time, parts list, overall flow, cast, principles and sources |
| Part 1 | `01_body_mood.html` | Mood read from the silhouette, three lines of head, neck, and shoulders, range of the neck (body + neck), steps (stride = height × (0.35 + 0.15 × mood)) |
| Part 2 | `02_six_emotions.html` | Two axes of brows and mouth, two levels of anger, whites of the eyes in surprise (1 − r²), bright and dark blankness |
| Part 3 | `03_eyes.html` | Eye width by angle (cos), pupils on the sphere, lid levels and closed-eye curves, eyes by mood |
| Part 4 | `04_light_mood.html` | Light direction (strength × cos), bright, mid, and dark from two lights, backlight, rim light and reflector, mood touches |
| Part 5 | `05_ai_vfx.html` | Six pieces of an expression sentence, redrawing only the occluded area (area ratio), mixing expression values (weighted sum), exaggeration multiplier by art style |
| Part 6 | `06_failure_lab.html` | Diagnostic order + eight expression-drawing failures + the phenomenon of expression words changing age |
| Part 7 | `practice/index.html` | Practice room: stage, expression workshop, lighting room, diagnosis desk |

Each of Parts 1 through 7 has two **prompt practice exercises**: step-by-step prompts you write and chain together, expected-result images, a checklist, and common mistakes. The request prompts for the 14 expected-result images are in `docs/image_requests_drill/` (all 14 reflected). The six images from the first round that came out weak were requested again (`docs/image_requests_retry/`), and the page shows the first- and second-round results side by side with the revised prompts.

At the end of Parts 1 through 6 there is **Try it yourself with prompts**. It contains prompt (A) that produces this page's image, a comparison sentence (B) with the principle removed or changed, a results checklist, and a link to download the reference images (`assets/refs/`).

Every experiment runs without external libraries, and the page is complete even when the image files are missing.

## Figure
- The 33 images (8 cover + 17 body + 8 failure) are made with Genspark. Request prompts: `docs/image_requests/` (save names go in `checklist.csv`).
- The 12 comparison images (B results) request prompts are in `docs/image_requests_make/`. Proceed after receiving bundle 1.
- The 33 body images and 11 comparison images have been incorporated (2026-11-23). In Part 5's B result for redrawing faces, the Part 6 f8 image is shown instead.
- Images are placed at their original resolution (cover: 1920×1080 lossless WebP). Shrinking the pixel-art cover will blur the pixels.
- To replace an image, place it at `assets/img/{name}.webp` and rerun `python3 build/build.py`; for the cover, run `python3 build/make_og.py` as well.
- The cover is 16-bit RPG-style pixel art; the body is anime style (only the 4th step of Part 5 is in your style). Photorealistic images use fictional adult models cosplaying the characters.

## Principles and Sources
The principles in Parts 1 through 4 draw on Akira Hayashi (Go office) and Kurin Kubun, 『キャラの気持ちの描き方 — 表情・感情の表と裏を描き分けよう』, pp. 11–70. Sources for formulas and techniques (Lambert's cosine law, blendshapes, RePaint 2022, latent diffusion models 2022, etc.) are in each page's footer.

## Build and Checks
```
python3 build/build.py           # 페이지 + panels.js
python3 build/check_numbers.py   # 본문 숫자 검산
python3 build/make_og.py         # 공유 미리보기
python3 build/check_pages.py     # 390px·1280px 가로 넘침·콘솔 오류·깨진 실험 (로컬 서버 8765)
python3 build/check_missions.py  # 연습장 미션 판정 (로컬 서버 8765)
python3 build/make_requests.py && python3 build/make_requests_make.py   # 그림 요청문
```
Writing policy: `docs/WRITING_POLICY.md` · Persona review: `docs/persona_review.md`

Written by Ahn Sangsun (CEO, M-Robo Inc.) · [About the author](https://adminmrobo.github.io/who_am_i/who_am_i.html)
Character names, settings, and images may not be used without permission from the copyright holder, Ahn Sangsun.

---

<a id="zh"></a>

# 绘画研究室 01 · 心情篇

> 同一张脸，不同的心 — 通过实验学习：即使看不到脸，身体也能读出心情；喜怒哀乐+惊虚六种情绪；画在球面上的眼睛；用光影增添心情，并将其转化为AI表情文本、遮挡区域与VFX表情数值。

**网站：** https://adminmrobo.github.io/drawing_lab_01/index.zh.html
**前作系列：** [先看结构的角色绘画研究室](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) · [先看结构的绘画研究室 01 · 衣柜篇](https://adminmrobo.github.io/structure_first_drawing_lab_01/)

## 语言

本系列提供韩语原版及6种外语版本。

- 选择方法：在页面顶部菜单的🌐语言选择框，或右下角🌐横幅中选择。所选语言会记录在浏览器中。
- 自动切换：首次访问韩语页面时，如浏览器语言为支持的语言，会切换到该语言版本。通过翻译版网址访问时直接打开。
- 在网址末尾加上`?lang=en`等即可直接以该语言打开。
- 语言版文件名为`名称.语言代码.html`格式。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_01/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## 登场人物
| 角色 | 人物 |
|---|---|
| 模特 | 助手小春（第1·4部分）、实习生2茉雅（第2部分）、实习生1西娅（第3部分），第5部分为三人全员 |
| 客座模特 | 博士（第2部分愤怒、第4部分两束光） |
| 画家 | 算盘宝（先看脸、先看结果）、果蝇研究员（先怀疑身体与原理） |
| 评审团 | X1·X2·X3（相似度·原理·自然度） |
| 讲解 | 博士 |

模特均为20多岁的成年研究员（博士为成年男性）。原理练习使用研究室服装。

## 结构
| 部分 | 页面 | 内容 |
|---|---|---|
| 目录 | `index.html` | 三行摘要、阅读顺序与时间、篇目列表、整体流程、登场人物、原理与出处 |
| 第1部分 | `01_body_mood.html` | 只看剪影能读出的心情、头·颈·肩三条线、颈部活动范围（身体 + 颈）、步伐（步幅 = 身高 × (0.35 + 0.15 × 心情)） |
| 第2部分 | `02_six_emotions.html` | 眉毛·嘴两条轴，愤怒的两个层级，惊讶的眼白（1 − r²），明亮的发呆与暗淡的发呆 |
| 第3部分 | `03_eyes.html` | 按角度的眼宽（cos），球面上的瞳孔，眼睑层级与闭眼曲线，各种心情的眼睛 |
| 第4部分 | `04_light_mood.html` | 光的方向（强度 × cos），两束光的明·中·暗，逆光·轮廓光·反光板，心情触感 |
| 第5部分 | `05_ai_vfx.html` | 表情文本六块拼图，只遮住脸重绘（面积比例），表情数值混合（加权和），按画风的夸张倍数 |
| 第6部分 | `06_failure_lab.html` | 诊断步骤 + 表情画八种失败 + 表情词语改变年龄的现象 |
| 第7部分 | `practice/index.html` | 实战练习场：舞台·表情工坊·灯光室·诊断台 |

第1–7部每部各有两个**提示词练习题**（亲手写并逐步拼接的提示词、预期结果图、检查表、常见错误）。预期结果图14张的请求文档：`docs/image_requests_drill/`（14张全部已纳入）。对第一轮效果较弱的6张，已重新请求（`docs/image_requests_retry/`），页面上并列展示第一轮与第二轮的结果以及修改后的提示词。

第1–6部末尾有**亲手制作**的环节。包括生成本页图片的提示词（A）、去掉原理或改动后的对比句子（B）、结果检查表，以及参考图（`assets/refs/`）的下载。

所有实验都无需外部库即可运行，即使没有图片文件，页面也已完整。

## 图
- 33张图（封面8张 + 正文17张 + 失败案例8张）由Genspark生成。请求文档：`docs/image_requests/`（保存名为`checklist.csv`）。
- 对比图（B结果）12张的请求文档：`docs/image_requests_make/` —— 获取第1包后再进行。
- 已纳入正文用的33张图和对比用的11张图（2026-11-23）。第5部“重新绘制脸部”的B结果，改由第6部的f8图代为展示。
- 图片按原始分辨率原样嵌入（封面为1920×1080无损WebP）。若缩小像素艺术封面，像素会糊掉。
- 更换图片时，请放入`assets/img/{名称}.webp`，然后重新运行`python3 build/build.py`；封面还需运行`python3 build/make_og.py`。
- 封面为16位RPG风像素艺术，正文为动漫风（仅第5部第4步为你的画风）。写实风是对角色进行cosplay的虚构成人模特。

## 原理与出处
第1–4部的原理参考了林晃（Go office）、九分くりん《キャラの気持ちの描き方 — 表情・感情の表と裏を描き分けよう》p.11–70。公式与技法的出处（兰伯特余弦定律、混合形状、RePaint 2022、潜在扩散模型2022等）见各页页脚。

## 构建与检查
```
python3 build/build.py           # 페이지 + panels.js
python3 build/check_numbers.py   # 본문 숫자 검산
python3 build/make_og.py         # 공유 미리보기
python3 build/check_pages.py     # 390px·1280px 가로 넘침·콘솔 오류·깨진 실험 (로컬 서버 8765)
python3 build/check_missions.py  # 연습장 미션 판정 (로컬 서버 8765)
python3 build/make_requests.py && python3 build/make_requests_make.py   # 그림 요청문
```
写作方针：`docs/WRITING_POLICY.md` · 角色检查：`docs/persona_review.md`

撰文 安相善（M-Robo 公司 CEO）· [作者简介](https://adminmrobo.github.io/who_am_i/who_am_i.html)
角色名称、设定与图片未经版权所有者安相善许可，不得使用。

---

<a id="ja"></a>

# 描く研究室01 · 気分編

> Same Face, Different Mind — recognize mood from the body even without the face; learn the six emotions (喜怒哀楽 plus 驚 and 虚), eyes drawn on a sphere, and light and shadow that add mood through experiments; then carry it into AI expression sentences, masked regions, and VFX expression values.

**Site:** https://adminmrobo.github.io/drawing_lab_01/index.ja.html
**Previous series:** [Character Drawing Lab, Structure First](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) · [Drawing Lab 01 Structure First · Wardrobe Edition](https://adminmrobo.github.io/structure_first_drawing_lab_01/)

## Language

This series can be viewed in the original Korean and six foreign-language editions.

- How to choose: pick from the 🌐 language selector in the top menu, or from the 🌐 banner at the bottom right. The chosen language is remembered in the browser.
- Auto switch: when you first enter a Korean page, if the browser language is a supported language, it moves to that language edition. If you enter through a translation address, it opens as is.
- Adding `?lang=en` like this to the end of the address opens that language directly.
- Language edition files are named in the form `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | Open directly |
|---|---|---|
| 한국어 | `index.html` | [Open](https://adminmrobo.github.io/drawing_lab_01/index.html) |
| English | `index.en.html` | [Open](https://adminmrobo.github.io/drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [Open](https://adminmrobo.github.io/drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [Open](https://adminmrobo.github.io/drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Open](https://adminmrobo.github.io/drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [Open](https://adminmrobo.github.io/drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Open](https://adminmrobo.github.io/drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## Characters
| Role | Character |
|---|---|
| Model | Assistant Haru (Parts 1 and 4), Intern 2 Moa (Part 2), Intern 1 Sia (Part 3), all three in Part 5 |
| Guest model | Dr. (Part 2 anger, Part 4 two lights) |
| Painters | Abacus Bot (rushes to face and result), Fruit Fly Researcher (doubts body and principle) |
| Panel | X1·X2·X3 (likeness · principle · naturalness) |
| Commentary | 博士 |

All models are adult researchers in their 20s (Dr. is an adult man). Principle practice uses lab outfits.

## Structure
| Part | Page | What it covers |
|---|---|---|
| Index | `index.html` | Three-line summary, reading order and time, part list, overall flow, characters, principles and sources |
| Part 1 | `01_body_mood.html` | Mood read from the silhouette, three lines of head, neck, and shoulders, range of the neck (body + neck), steps (stride = height × (0.35 + 0.15 × mood)) |
| Part 2 | `02_six_emotions.html` | Two axes of brows and mouth, two stages of anger, whites of the eyes (1 − r²), bright and dark blankness |
| Part 3 | `03_eyes.html` | Eye width by angle (cos), pupils on the sphere, eyelid stages and closed-eye curve, eyes by mood |
| Part 4 | `04_light_mood.html` | Direction of light (intensity × cos), bright/mid/dark from two lights, backlight · rim light · reflector, mood touch |
| Part 5 | `05_ai_vfx.html` | Six pieces of expression sentence, redrawing by masking only the face (area ratio), blending expression values (weighted sum), exaggeration multiplier by art style |
| Part 6 | `06_failure_lab.html` | Diagnosis order + eight facial-drawing failures + the phenomenon of expression words changing age |
| Part 7 | `practice/index.html` | Practice room: stage · expression workshop · light room · diagnosis desk |

第1〜7部には、各部に2つずつ**プロンプト練習課題**（自分で書いて繋げる段階的プロンプト、予想結果の図、確認表、よくある間違い）があります。予想結果の図14枚の依頼文は `docs/image_requests_drill/` にあり、14枚すべて反映しています。1回目の出来が弱かった6枚は作り直し（`docs/image_requests_retry/`）、ページに1回目・2回目の結果と直したプロンプトを並べて置いています。

第1〜6部の終わりには**プロンプトで自分で作ってみる**があります。このページの図を作るプロンプト（A）と、原理を抜いたり変えたりした比較文（B）、結果の確認表、参考図（`assets/refs/`）のダウンロードを載せています。

すべての実験は外部ライブラリなしで動き、図のファイルがなくてもページは完成した状態です。

## 図
- 図33枚（表紙8＋本文17＋失敗8）はGensparkで作ります。依頼文は `docs/image_requests/` にあります（保存名は `checklist.csv`）。
- 比較図（Bの結果）12枚の依頼文は `docs/image_requests_make/` にあります。パック1を受け取ってから進めてください。
- 本文用33枚と比較用11枚を反映しました（2026-11-23）。第5部「顔の描き直し」のBの結果は、第6部のf8の図で代わりに示しています。
- 図は原寸のまま入れます（表紙は1920×1080の無劣化WebP）。ドット絵の表紙を縮小するとピクセルが崩れます。
- 図を差し替えるときは `assets/img/{名前}.webp` に入れ、`python3 build/build.py`、表紙は `python3 build/make_og.py` まで実行し直してください。
- 表紙は16bit RPG風のドット絵、本文はアニメ風（第5部の4段階目だけ君の画風）です。実写風はキャラをコスプレした架空の成人モデルです。

## Principles and sources
1〜4部の原理は林晃（Go office）・九分くりん『キャラの気持ちの描き方 — 表情・感情の表と裏を描き分けよう』p.11〜70を参考にしました。数式や技法の出典（ランバート余弦則、ブレンドシェイプ、RePaint 2022、潜在拡散モデル 2022 など）は各ページの末尾にあります。

## ビルドと点検
```
python3 build/build.py           # 페이지 + panels.js
python3 build/check_numbers.py   # 본문 숫자 검산
python3 build/make_og.py         # 공유 미리보기
python3 build/check_pages.py     # 390px·1280px 가로 넘침·콘솔 오류·깨진 실험 (로컬 서버 8765)
python3 build/check_missions.py  # 연습장 미션 판정 (로컬 서버 8765)
python3 build/make_requests.py && python3 build/make_requests_make.py   # 그림 요청문
```
執筆方針：`docs/WRITING_POLICY.md` · ペルソナ検査：`docs/persona_review.md`

文 · 安尚宣（(株)M-Robo 代表） · [著者紹介](https://adminmrobo.github.io/who_am_i/who_am_i.html)
キャラクターの名前・設定・図は、著作権者である安尚宣の許可なく使用できません。

---

<a id="uz"></a>

# Chizish laboratoriyasi 01 · Kayfiyat bo‘limi

> Bir xil yuz, boshqa-boshqa his — yuz ko‘rinmasa ham o‘qiladigan tana kayfiyati, 喜怒哀楽+驚虚 olti hissiyoti, to‘p ustiga chiziladigan ko‘z, kayfiyatni kuchaytiradigan yorug‘lik va soya — tajribalar orqali o‘rganiladi, AI yuz matni, qoplangan soha va VFX yuz qiymatlariga o‘tkaziladi.

**Sayt:** https://adminmrobo.github.io/drawing_lab_01/index.uz.html
**Oldingi seriya:** [Tuzilmani avval ko‘rib chizish laboratoriyasi](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) · [Tuzilmani avval chizish laboratoriyasi 01 · Kiyim javoni](https://adminmrobo.github.io/structure_first_drawing_lab_01/)

## Til

Bu seriya koreys asl nusxasi va 6 ta chet el tilida ko‘rilishi mumkin.

- Tanlash: sahifa tepasidagi menyudagi 🌐 til tanlovchi yoki pastki o‘ngdagi 🌐 banner orqali tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o‘tish: koreys sahifasiga birinchi kirganingizda brauzer tili qo‘llab-quvvatlanadigan bo‘lsa, o‘sha til versiyasiga o‘tiladi. Tarjima manziliga to‘g‘ridan-to‘g‘ri kirsangiz, shu holatda ochiladi.
- Manzil oxiriga `?lang=en` kabi qo‘shsangiz, o‘sha tilda darhol ochiladi.
- Til fayli `nom.tilkodi.html` ko‘rinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ochish |
|---|---|---|
| 한국어 | `index.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_01/index.html) |
| English | `index.en.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## Qahramonlar
| Rol | Qahramon |
|---|---|
| Model | Yordamchi Haru (1 va 4-bo‘lim), stajyor 2 Moa (2-bo‘lim), stajyor 1 Sia (3-bo‘lim), 5-bo‘limda uchalasi |
| Mehmon model | Doktor (2-bo‘lim g‘azab, 4-bo‘lim ikki yorug‘lik) |
| Rassomlar | Hisobchi-bot (yuz va natijadan shoshiladi), Meva pashshasi tadqiqotchisi (tana va qonundan shubhalanadi) |
| Ekspertlar | X1·X2·X3 (o‘xshashlik · qonun · tabiiylik) |
| Sharhlovchi | Doktor |

Modellar — hammasi 20 yoshli kattalar tadqiqotchilari (doktor — katta yoshli erkak). Qonun mashqlari laboratoriya kiyimlarida bajariladi.

## Tuzilishi
| Bo‘lim | Sahifa | Nimalar yoritiladi |
|---|---|---|
| Mundarija | `index.html` | Uch qatorli xulosa, o‘qish tartibi va vaqt, bo‘limlar ro‘yxati, umumiy oqim, qahramonlar, asos va manbalar |
| 1-bo‘lim | `01_body_mood.html` | Siluet orqali o‘qiladigan kayfiyat, bosh-bo‘yin-yelka uchta chizig‘i, bo‘yin doirasi (tana + bo‘yin), qadam (qadam uzunligi = bo‘y × (0.35 + 0.15 × kayfiyat)) |
| 2-bo‘lim | `02_six_emotions.html` | Qosh-og‘iz ikki o‘qi, g‘azabning ikki darajasi, hayratdagi oq qism (1 − r²), yorqin va qorong‘i hayron qarash |
| 3-bo‘lim | `03_eyes.html` | Burchakka ko‘ra ko‘z kengligi (cos), sharning ustidagi qorachiq, qovoq bosqichlari va yopiq ko‘z egri chizig‘i, kayfiyatga qarab ko‘z |
| 4-bo‘lim | `04_light_mood.html` | Yorug‘lik yo‘nalishi (kuch × cos), ikki yorug‘lik — yorqin, o‘rta va soya, qarama-qarshi yorug‘lik, chekka yorug‘lik va aks ettiruvchi ekran, kayfiyat teguvi |
| 5-bo‘lim | `05_ai_vfx.html` | Yuz ifodasi matnining olti bo‘lagi, faqat yuzni niqoblab qayta chizish (yuz maydoni nisbati), yuz qiymatlarini aralashtirish (og‘irlikli yig‘indi), uslub bo‘yicha ortiqcha ta’kid ko‘paytmasi |
| 6-bo‘lim | `06_failure_lab.html` | Tashxis tartibi + yuz chizmasining 8 ta xatosi + yuz so‘zi yoshni o‘zgartiradigan hodisa |
| 7-bo‘lim | `practice/index.html` | Amaliy mashg‘ulot xonasi: sahna, yuz ustaxonasi, yorug‘lik xonasi, tashxis stoli |

Har bir qism uchun ikkita **promptni mashq qilish vazifasi** bor: bosqichma-bosqich oʻzingiz yozib, bir-biriga ulaydigan promptlar, kutilgan natija rasmi, tekshiruv jadvali va odatiy xatolar. Kutilgan natija rasmlarining 14 ta soʻrov matni: `docs/image_requests_drill/` (14 tasi ham aks ettirilgan). Birinchi urinishda sust chiqqan 6 ta rasm qayta soʻralgan (`docs/image_requests_retry/`), sahifada birinchi va ikkinchi natijalar hamda tuzatilgan promptlar yonma-yon qoʻyilgan.

1–6-qismlar oxirida **promptlar bilan oʻzingiz yasab koʻring** boʻlimi bor: bu sahifa rasmini yasash prompti (A), prinsipi olib tashlangan yoki oʻzgartirilgan taqqoslash matni (B), natija tekshiruv jadvali va koʻrsatma rasmlari (`assets/refs/`) yuklab olish havolasi berilgan.

Barcha tajribalar tashqi kutubxonasiz ishlaydi va rasm fayllari boʻlmasa ham sahifa toʻliq holda tayyor.

## Rasm
- 33 ta rasm (muqova 8 + matn ichidagi 17 + muvaffaqiyatsiz 8) Genspark orqali yasaladi. Soʻrov matnlari: `docs/image_requests/` (saqlash nomi `checklist.csv`).
- Taqqoslash rasmlari (B natijasi) uchun 12 ta soʻrov matni: `docs/image_requests_make/` — 1-toʻplamni olgach bajariladi.
- Matn uchun 33 ta va taqqoslash uchun 11 ta rasm aks ettirildi (2026-11-23). 5-qismdagi «yuzni qayta chizish»ning B natijasi oʻrniga 6-qismdagi f8 rasmi koʻrsatiladi.
- Rasmlar asl oʻlchamida (aniqligini yoʻqotmasdan, 1920×1080 WebP) joylanadi. Piksel-art muqovani kichraytirsangiz piksellar xiralashadi.
- Rasmni almashtirish uchun uni `assets/img/{nom}.webp` nomi bilan joylang, soʻng `python3 build/build.py`, muqova uchun `python3 build/make_og.py` ni qayta ishga tushiring.
- Muqova 16-bitli RPG uslubidagi piksel-art, matn esa anime uslubida (5-qismning 4-bosqichi sizning uslubingizda). Realistik uslub — qahramonlar kostyumida koʻrsatilgan xayoliy katta yoshli model.

## Prinsiplar va manbalar
1–4-qismlardagi prinsiplar 林晃 (Go office) va 九分くりん «キャラの気持ちの描き方 — 表情・感情の表と裏を描き分けよう» kitobining 11–70-betlariga asoslangan. Formulalar va usullarning manbalari (Lambert kosinus qonuni, blendshape, 2022-yildagi RePaint, 2022-yildagi latent diffuziya modeli va boshqalar) har bir sahifa pastki qismida.

## Yigʻish va tekshiruv
```
python3 build/build.py           # 페이지 + panels.js
python3 build/check_numbers.py   # 본문 숫자 검산
python3 build/make_og.py         # 공유 미리보기
python3 build/check_pages.py     # 390px·1280px 가로 넘침·콘솔 오류·깨진 실험 (로컬 서버 8765)
python3 build/check_missions.py  # 연습장 미션 판정 (로컬 서버 8765)
python3 build/make_requests.py && python3 build/make_requests_make.py   # 그림 요청문
```
Yozish tamoyillari: `docs/WRITING_POLICY.md` · Persona tekshiruvi: `docs/persona_review.md`

Muallif: Ahn Sangsun (M-Robo kompaniyasi rahbari) · [Muallif haqida](https://adminmrobo.github.io/who_am_i/who_am_i.html)
Qahramonlarning ismlari, sozlamalari va rasmlari muallif Ahn Sangsunning roziligisiz ishlatilishi mumkin emas.

---

<a id="ru"></a>

# Лаборатория рисования 01 · Часть о настроении

> Одно лицо, разные чувства — узнаваемое настроение по телу даже без лица, шесть эмоций (喜怒哀楽+驚虚), глаза на шаре, свет и тень, усиливающие настроение, — изучаем через опыты и переносим в AI-фразы для выражений, области перекрытия и значения выражений для VFX.

**Сайт:** https://adminmrobo.github.io/drawing_lab_01/index.ru.html
**Предыдущая серия:** [Лаборатория рисования персонажей со строения](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) · [Лаборатория рисования со строения 01 · Часть о гардеробе](https://adminmrobo.github.io/structure_first_drawing_lab_01/)

## Язык

Эта серия доступна на корейском (оригинал) и ещё на шести языках.

- Как выбрать: в верхнем меню выберите язык в поле 🌐 или нажмите баннер 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автопереход: при первом открытии корейской страницы, если язык браузера поддерживается, страница откроется на этом языке. Адрес переводной версии открывается сразу.
- Чтобы открыть сразу на языке, добавьте к адресу `?lang=en` и т. п.
- Имя файла языковой версии имеет вид `имя.код-языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_01/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## Персонажи
| Роль | Персонаж |
|---|---|
| Модель | Ассистент Хару (части 1 и 4), стажёр 2 Моа (часть 2), стажёр 1 Сия (часть 3), часть 5 — все три |
| Гость-модель | Доктор (часть 2, гнев; часть 4, два источника света) |
| Художники | АбаБот (спешит с лицом и результатом), Исследователь-дрозофила (сомневается в теле и принципах) |
| Жюри | X1·X2·X3 (сходство · принцип · естественность) |
| Комментарии | Доктор |

Все модели — взрослые научные сотрудники 20 лет (Доктор — взрослый мужчина). Практика принципов проходит в лабораторной одежде.

## Состав
| Часть | Страница | Что рассматривается |
|---|---|---|
| Оглавление | `index.html` | Три строки коротко, порядок чтения и время, список частей, общий ход, персонажи, принципы и источники |
| Часть 1 | `01_body_mood.html` | Настроение, читаемое по силуэту, три линии головы, шеи и плеч, диапазон шеи (тело + шея), шаг (длина шага = рост × (0,35 + 0,15 × настроение)) |
| Часть 2 | `02_six_emotions.html` | Две оси бровей и рта, два уровня гнева, белки при удивлении (1 − r²), светлое и тёмное оцепенение |
| Часть 3 | `03_eyes.html` | Ширина глаза по углу (cos), зрачок на шаре, ступени век и линия закрытых глаз, глаза по настроению |
| Часть 4 | `04_light_mood.html` | Направление света (сила × cos), светлый, средний и тёмный тон при двух источниках, контровой свет, кромочный свет и отражатель, касания настроения |
| Часть 5 | `05_ai_vfx.html` | Шесть кусочков фразы о выражении, перерисовка закрытой области (по доле площади), смешивание значений выражения (взвешенная сумма), коэффициент преувеличения по стилю |
| Часть 6 | `06_failure_lab.html` | Порядок диагностики + 8 ошибок рисунка выражения + явление, когда слова о выражении меняют возраст |
| Часть 7 | `practice/index.html` | Практическая лаборатория: сцена, мастерская выражений, световая комната, диагностический стол |

В главах 1–7 к каждой главе есть два **упражнения на промпты** (пошаговые промпты, которые вы пишете и дописываете сами, картинки ожидаемого результата, таблица проверки и типичные ошибки). Запросы на 14 картинок ожидаемого результата: `docs/image_requests_drill/` (учтены все 14). Шесть картинок, где первая попытка вышла слабой, перезапрошены (`docs/image_requests_retry/`), и на странице первый и второй результаты с исправленным промптом показаны рядом.

В конце глав 1–6 есть **практика: сделайте сами по промпту**. Здесь промпт (A), которым создаётся картинка этой страницы, сравнительная формулировка (B) без принципа или с изменённым принципом, таблица проверки результата и загрузка опорных картинок (`assets/refs/`).

Все эксперименты работают без внешних библиотек, и страница полностью готова даже без файлов картинок.

## Рисунок
- 33 картинки (обложки 8 + основной текст 17 + неудачные 8) создаются в Genspark. Запросы: `docs/image_requests/` (сохраняйте под именем `checklist.csv`).
- 12 картинок для сравнения (результат B) — запросы в `docs/image_requests_make/`. Приступайте, получив пакет 1.
- Учтены 33 картинки для основного текста и 11 для сравнения (2026-11-23). Результат B для переделки лица в главе 5 показан вместо этого картинкой f8 из главы 6.
- Картинки вставляются в исходном разрешении (обложка 1920×1080 в WebP без потерь). Если уменьшить пиксельную обложку, пиксели размоются.
- Чтобы заменить картинку, положите файл в `assets/img/{имя}.webp`, затем запустите `python3 build/build.py`, а для обложек ещё `python3 build/make_og.py`.
- Обложки — пиксель-арт в стиле 16-битной RPG, основной текст — аниме-стиль (только шаг 4 главы 5 в вашей манере). Фотореалистичные картинки — вымышленные взрослые модели, одетые в образы персонажей.

## Принципы и источники
Принципы глав 1–4 основаны на книге 林晃 (Go office) и 九分くりん «キャラの気持ちの描き方 — 表情・感情の表と裏を描き分けよう», стр. 11–70. Источники формул и техник (закон косинусов Ламберта, blendshape, RePaint 2022, латентные диффузионные модели 2022 и др.) указаны в нижнем колонтитуле каждой страницы.

## Сборка и проверка
```
python3 build/build.py           # 페이지 + panels.js
python3 build/check_numbers.py   # 본문 숫자 검산
python3 build/make_og.py         # 공유 미리보기
python3 build/check_pages.py     # 390px·1280px 가로 넘침·콘솔 오류·깨진 실험 (로컬 서버 8765)
python3 build/check_missions.py  # 연습장 미션 판정 (로컬 서버 8765)
python3 build/make_requests.py && python3 build/make_requests_make.py   # 그림 요청문
```
Правила написания: `docs/WRITING_POLICY.md` · проверка персонажей: `docs/persona_review.md`

Текст: Ahn Sangsun (генеральный директор M-Robo) · [об авторе](https://adminmrobo.github.io/who_am_i/who_am_i.html)
Имена персонажей, сеттинг и картинки охраняются авторским правом Ahn Sangsun и не могут использоваться без его разрешения.

---

<a id="vi"></a>

# Phòng vẽ 01 · Tập tâm trạng

> Cùng một khuôn mặt, những lòng khác nhau — tâm trạng đọc được qua cơ thể dù không thấy mặt, sáu cảm xúc hỷ nộ ai lạc + kinh hư, mắt vẽ trên quả cầu, ánh sáng và bóng làm tăng tâm trạng. Học bằng thí nghiệm rồi chuyển sang câu biểu cảm AI, vùng che và giá trị biểu cảm VFX.

**Trang web:** https://adminmrobo.github.io/drawing_lab_01/index.vi.html
**Loạt trước:** [Phòng vẽ nhân vật xem cấu trúc trước](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) · [Phòng vẽ 01 xem cấu trúc trước · Tập tủ đồ](https://adminmrobo.github.io/structure_first_drawing_lab_01/)

## Ngôn ngữ

Loạt này có bản gốc tiếng Hàn và 6 bản dịch.

- Cách chọn: chọn trong hộp 🌐 ngôn ngữ ở menu trên cùng, hoặc ở biểu ngữ 🌐 góc dưới bên phải. Ngôn ngữ đã chọn được trình duyệt ghi nhớ.
- Tự chuyển: khi vào trang tiếng Hàn lần đầu, nếu ngôn ngữ trình duyệt được hỗ trợ thì sẽ chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng bản đó.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mãngônngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_01/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## Nhân vật
| Vai trò | Nhân vật |
|---|---|
| Người mẫu | Trợ lý Haru (phần 1·4), thực tập sinh 2 Moa (phần 2), thực tập sinh 1 Sia (phần 3), phần 5 có cả ba |
| Người mẫu khách | Tiến sĩ (phần 2 giận, phần 4 hai nguồn sáng) |
| Họa sĩ | AbaBot (vội vàng từ khuôn mặt và kết quả), Nhà nghiên cứu Ruồi giấm (nghi ngờ từ cơ thể và nguyên lý) |
| Hội đồng | X1·X2·X3 (độ giống·nguyên lý·độ tự nhiên) |
| Giải thích | Tiến sĩ |

Người mẫu đều là người trưởng thành ngoài 20 tuổi (Tiến sĩ là nam giới trưởng thành). Phần thực hành nguyên lý dùng trang phục phòng thí nghiệm.

## Cấu trúc
| Phần | Trang | Nội dung |
|---|---|---|
| Mục lục | `index.html` | Tóm tắt ba dòng, thứ tự đọc và thời gian, danh sách phần, toàn cảnh, nhân vật, nguyên lý và nguồn |
| Phần 1 | `01_body_mood.html` | Tâm trạng đọc được qua hình bóng, ba đường đầu-cổ-vai, phạm vi cổ (thân + cổ), bước đi (độ dài bước = chiều cao × (0.35 + 0.15 × tâm trạng)) |
| Phần 2 | `02_six_emotions.html` | Hai trục lông mày-miệng, hai mức giận, lòng trắng kinh ngạc (1 − r²), thẫn thờ sáng và thẫn thờ tối |
| Phần 3 | `03_eyes.html` | Độ rộng mắt theo góc (cos), con ngươi trên quả cầu, các bậc mi mắt và đường mắt nhắm, mắt theo tâm trạng |
| Phần 4 | `04_light_mood.html` | Hướng sáng (độ mạnh × cos), độ sáng-vừa-tối của hai nguồn sáng, ngược sáng·viền sáng·tấm phản xạ, chạm tâm trạng |
| Phần 5 | `05_ai_vfx.html` | Sáu mảnh câu biểu cảm, vẽ lại chỉ vùng khuất mặt (theo tỷ lệ diện tích), trộn giá trị biểu cảm (tổng có trọng số), hệ số phóng đại theo phong cách họa |
| Phần 6 | `06_failure_lab.html` | Trình tự chẩn đoán + tám lỗi tranh biểu cảm + hiện tượng từ chỉ biểu cảm làm đổi tuổi |
| Phần 7 | `practice/index.html` | Phòng luyện tập thực chiến: sân khấu·xưởng biểu cảm·phòng ánh sáng·bàn chẩn đoán |

Ở các phần 1–7, mỗi phần đều có hai **bài tập luyện prompt**: các prompt từng bước để bạn tự viết và ghép lại, hình ảnh kết quả dự kiến, bảng kiểm tra và những lỗi thường gặp. Yêu cầu tạo 14 hình kết quả dự kiến nằm ở `docs/image_requests_drill/` (đã phản ánh đủ 14 hình). Sáu hình ở lần 1 còn yếu được yêu cầu lại (`docs/image_requests_retry/`), và trang hiển thị song song kết quả lần 1, lần 2 cùng prompt đã sửa.

Cuối các phần 1–6 có phần **tự tay tạo bằng prompt**: prompt (A) để tạo hình minh họa của trang này, câu so sánh (B) đã bỏ hoặc đổi nguyên lý, bảng kiểm tra kết quả, và nơi tải hình tham chiếu (`assets/refs/`).

Mọi thí nghiệm đều chạy không cần thư viện bên ngoài, và trang vẫn hoàn chỉnh ngay cả khi thiếu file hình.

## Hình
- 33 hình (bìa 8 + nội dung 17 + thất bại 8) được tạo bằng Genspark. Yêu cầu: `docs/image_requests/` (lưu tên là `checklist.csv`).
- Yêu cầu tạo 12 hình so sánh (kết quả B) nằm ở `docs/image_requests_make/` — tiến hành sau khi nhận gói 1.
- Đã phản ánh 33 hình cho phần nội dung và 11 hình so sánh (23-11-2026). Kết quả B của phần 5 (vẽ lại khuôn mặt) được thay bằng hình f8 của phần 6.
- Hình được đưa vào đúng độ phân giải gốc (bìa WebP không mất dữ liệu 1920×1080). Thu nhỏ bìa pixel art sẽ làm vỡ điểm ảnh.
- Khi thay hình, đặt vào `assets/img/{tên}.webp` rồi chạy lại `python3 build/build.py`; với bìa, chạy thêm `python3 build/make_og.py`.
- Bìa theo phong cách pixel art RPG 16-bit, phần nội dung theo phong cách anime (chỉ bước 4 của phần 5 là phong cách của bạn). Phong cách người thật là mẫu người lớn hư cấu hóa trang thành nhân vật.

## Nguyên lý và nguồn
Nguyên lý của các phần 1–4 tham khảo 林晃 (Go office) và 九分くりん『キャラの気持ちの描き方 — 表情・感情の表と裏を描き分けよう』 tr. 11–70. Nguồn của các công thức và kỹ thuật (định luật cos Lambert, blendshape, RePaint 2022, mô hình khuếch tán tiềm ẩn 2022, v.v.) nằm ở chân trang của từng phần.

## Xây dựng và kiểm tra
```
python3 build/build.py           # 페이지 + panels.js
python3 build/check_numbers.py   # 본문 숫자 검산
python3 build/make_og.py         # 공유 미리보기
python3 build/check_pages.py     # 390px·1280px 가로 넘침·콘솔 오류·깨진 실험 (로컬 서버 8765)
python3 build/check_missions.py  # 연습장 미션 판정 (로컬 서버 8765)
python3 build/make_requests.py && python3 build/make_requests_make.py   # 그림 요청문
```
Chính sách viết: `docs/WRITING_POLICY.md` · Kiểm tra nhân vật: `docs/persona_review.md`

Văn bản · Ahn Sangsun (Giám đốc điều hành M-Robo) · [Giới thiệu tác giả](https://adminmrobo.github.io/who_am_i/who_am_i.html)
Tên, thiết lập và hình ảnh nhân vật thuộc quyền của tác giả Ahn Sangsun, không được sử dụng nếu không có sự cho phép.

---

<a id="zh"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# 绘画研究室 01 · 心情篇

> 同一张脸，不同的心 — 通过实验学习：即使看不到脸，身体也能读出心情；喜怒哀乐+惊虚六种情绪；画在球面上的眼睛；用光影增添心情，并将其转化为AI表情文本、遮挡区域与VFX表情数值。

**网站：** https://adminmrobo.github.io/drawing_lab_01/index.zh.html
**前作系列：** [先看结构的角色绘画研究室](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) · [先看结构的绘画研究室 01 · 衣柜篇](https://adminmrobo.github.io/structure_first_drawing_lab_01/)

## 语言

本系列提供韩语原版及6种外语版本。

- 选择方法：在页面顶部菜单的🌐语言选择框，或右下角🌐横幅中选择。所选语言会记录在浏览器中。
- 自动切换：首次访问韩语页面时，如浏览器语言为支持的语言，会切换到该语言版本。通过翻译版网址访问时直接打开。
- 在网址末尾加上`?lang=en`等即可直接以该语言打开。
- 语言版文件名为`名称.语言代码.html`格式。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_01/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## 登场人物
| 角色 | 人物 |
|---|---|
| 模特 | 助手小春（第1·4部分）、实习生2茉雅（第2部分）、实习生1西娅（第3部分），第5部分为三人全员 |
| 客座模特 | 博士（第2部分愤怒、第4部分两束光） |
| 画家 | 算盘宝（先看脸、先看结果）、果蝇研究员（先怀疑身体与原理） |
| 评审团 | X1·X2·X3（相似度·原理·自然度） |
| 讲解 | 博士 |

模特均为20多岁的成年研究员（博士为成年男性）。原理练习使用研究室服装。

## 结构
| 部分 | 页面 | 内容 |
|---|---|---|
| 目录 | `index.html` | 三行摘要、阅读顺序与时间、篇目列表、整体流程、登场人物、原理与出处 |
| 第1部分 | `01_body_mood.html` | 只看剪影能读出的心情、头·颈·肩三条线、颈部活动范围（身体 + 颈）、步伐（步幅 = 身高 × (0.35 + 0.15 × 心情)） |
| 第2部分 | `02_six_emotions.html` | 眉毛·嘴两条轴，愤怒的两个层级，惊讶的眼白（1 − r²），明亮的发呆与暗淡的发呆 |
| 第3部分 | `03_eyes.html` | 按角度的眼宽（cos），球面上的瞳孔，眼睑层级与闭眼曲线，各种心情的眼睛 |
| 第4部分 | `04_light_mood.html` | 光的方向（强度 × cos），两束光的明·中·暗，逆光·轮廓光·反光板，心情触感 |
| 第5部分 | `05_ai_vfx.html` | 表情文本六块拼图，只遮住脸重绘（面积比例），表情数值混合（加权和），按画风的夸张倍数 |
| 第6部分 | `06_failure_lab.html` | 诊断步骤 + 表情画八种失败 + 表情词语改变年龄的现象 |
| 第7部分 | `practice/index.html` | 实战练习场：舞台·表情工坊·灯光室·诊断台 |

第1–7部每部各有两个**提示词练习题**（亲手写并逐步拼接的提示词、预期结果图、检查表、常见错误）。预期结果图14张的请求文档：`docs/image_requests_drill/`（14张全部已纳入）。对第一轮效果较弱的6张，已重新请求（`docs/image_requests_retry/`），页面上并列展示第一轮与第二轮的结果以及修改后的提示词。

第1–6部末尾有**亲手制作**的环节。包括生成本页图片的提示词（A）、去掉原理或改动后的对比句子（B）、结果检查表，以及参考图（`assets/refs/`）的下载。

所有实验都无需外部库即可运行，即使没有图片文件，页面也已完整。

## 图
- 33张图（封面8张 + 正文17张 + 失败案例8张）由Genspark生成。请求文档：`docs/image_requests/`（保存名为`checklist.csv`）。
- 对比图（B结果）12张的请求文档：`docs/image_requests_make/` —— 获取第1包后再进行。
- 已纳入正文用的33张图和对比用的11张图（2026-11-23）。第5部“重新绘制脸部”的B结果，改由第6部的f8图代为展示。
- 图片按原始分辨率原样嵌入（封面为1920×1080无损WebP）。若缩小像素艺术封面，像素会糊掉。
- 更换图片时，请放入`assets/img/{名称}.webp`，然后重新运行`python3 build/build.py`；封面还需运行`python3 build/make_og.py`。
- 封面为16位RPG风像素艺术，正文为动漫风（仅第5部第4步为你的画风）。写实风是对角色进行cosplay的虚构成人模特。

## 原理与出处
第1–4部的原理参考了林晃（Go office）、九分くりん《キャラの気持ちの描き方 — 表情・感情の表と裏を描き分けよう》p.11–70。公式与技法的出处（兰伯特余弦定律、混合形状、RePaint 2022、潜在扩散模型2022等）见各页页脚。

## 构建与检查
```
python3 build/build.py           # 페이지 + panels.js
python3 build/check_numbers.py   # 본문 숫자 검산
python3 build/make_og.py         # 공유 미리보기
python3 build/check_pages.py     # 390px·1280px 가로 넘침·콘솔 오류·깨진 실험 (로컬 서버 8765)
python3 build/check_missions.py  # 연습장 미션 판정 (로컬 서버 8765)
python3 build/make_requests.py && python3 build/make_requests_make.py   # 그림 요청문
```
写作方针：`docs/WRITING_POLICY.md` · 角色检查：`docs/persona_review.md`

撰文 安相善（M-Robo 公司 CEO）· [作者简介](https://adminmrobo.github.io/who_am_i/who_am_i.html)
角色名称、设定与图片未经版权所有者安相善许可，不得使用。

---

<a id="en"></a>

# Drawing lab 01 · Mood edition

> Same Face, Different Heart — learn through experiments the mood read from the body even without the face, the six emotions of joy, anger, sorrow, pleasure with surprise and blankness, eyes drawn on a sphere, and light and shadow that add mood, then carry them into AI expression sentences, occlusion areas, and VFX expression values.

**Site:** https://adminmrobo.github.io/drawing_lab_01/index.en.html
**Earlier series:** [Structure-First Character Drawing Lab](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) · [Structure-First Drawing Lab 01 · Wardrobe edition](https://adminmrobo.github.io/structure_first_drawing_lab_01/)

## Language

This series can be viewed in the Korean original and six foreign-language editions.

- How to choose: pick it from the 🌐 language selector in the top menu, or from the 🌐 banner at the bottom right. The chosen language is remembered by the browser.
- Automatic switching: when you first enter the Korean page, if the browser language is a supported one, it moves to that language edition. If you enter through a translated address, it opens as is.
- Adding `?lang=en` to the end of the address opens that language directly.
- Language edition files are named in the form `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | View directly |
|---|---|---|
| 한국어 | `index.html` | [View directly](https://adminmrobo.github.io/drawing_lab_01/index.html) |
| English | `index.en.html` | [View directly](https://adminmrobo.github.io/drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [View directly](https://adminmrobo.github.io/drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [View directly](https://adminmrobo.github.io/drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View directly](https://adminmrobo.github.io/drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [View directly](https://adminmrobo.github.io/drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View directly](https://adminmrobo.github.io/drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## Cast
| Role | Character |
|---|---|
| Model | Assistant Haru (Parts 1 and 4), intern 2 Moa (Part 2), intern 1 Sia (Part 3), all three in Part 5 |
| Guest model | Doctor (Part 2 anger, Part 4 two lights) |
| Painter | AbaBot (rushes to the face and the result), Fruit Fly Researcher (doubts the body and the principle) |
| Panel | X1·X2·X3 (resemblance, principle, naturalness) |
| Commentary | Doctor |

All models are adult researchers in their 20s (the Doctor is an adult man). Principle practice uses lab outfits.

## Structure
| Part | Page | What it covers |
|---|---|---|
| Contents | `index.html` | Three-line summary, reading order and time, parts list, overall flow, cast, principles and sources |
| Part 1 | `01_body_mood.html` | Mood read from the silhouette, three lines of head, neck, and shoulders, range of the neck (body + neck), steps (stride = height × (0.35 + 0.15 × mood)) |
| Part 2 | `02_six_emotions.html` | Two axes of brows and mouth, two levels of anger, whites of the eyes in surprise (1 − r²), bright and dark blankness |
| Part 3 | `03_eyes.html` | Eye width by angle (cos), pupils on the sphere, lid levels and closed-eye curves, eyes by mood |
| Part 4 | `04_light_mood.html` | Light direction (strength × cos), bright, mid, and dark from two lights, backlight, rim light and reflector, mood touches |
| Part 5 | `05_ai_vfx.html` | Six pieces of an expression sentence, redrawing only the occluded area (area ratio), mixing expression values (weighted sum), exaggeration multiplier by art style |
| Part 6 | `06_failure_lab.html` | Diagnostic order + eight expression-drawing failures + the phenomenon of expression words changing age |
| Part 7 | `practice/index.html` | Practice room: stage, expression workshop, lighting room, diagnosis desk |

Each of Parts 1 through 7 has two **prompt practice exercises**: step-by-step prompts you write and chain together, expected-result images, a checklist, and common mistakes. The request prompts for the 14 expected-result images are in `docs/image_requests_drill/` (all 14 reflected). The six images from the first round that came out weak were requested again (`docs/image_requests_retry/`), and the page shows the first- and second-round results side by side with the revised prompts.

At the end of Parts 1 through 6 there is **Try it yourself with prompts**. It contains prompt (A) that produces this page's image, a comparison sentence (B) with the principle removed or changed, a results checklist, and a link to download the reference images (`assets/refs/`).

Every experiment runs without external libraries, and the page is complete even when the image files are missing.

## Figure
- The 33 images (8 cover + 17 body + 8 failure) are made with Genspark. Request prompts: `docs/image_requests/` (save names go in `checklist.csv`).
- The 12 comparison images (B results) request prompts are in `docs/image_requests_make/`. Proceed after receiving bundle 1.
- The 33 body images and 11 comparison images have been incorporated (2026-11-23). In Part 5's B result for redrawing faces, the Part 6 f8 image is shown instead.
- Images are placed at their original resolution (cover: 1920×1080 lossless WebP). Shrinking the pixel-art cover will blur the pixels.
- To replace an image, place it at `assets/img/{name}.webp` and rerun `python3 build/build.py`; for the cover, run `python3 build/make_og.py` as well.
- The cover is 16-bit RPG-style pixel art; the body is anime style (only the 4th step of Part 5 is in your style). Photorealistic images use fictional adult models cosplaying the characters.

## Principles and Sources
The principles in Parts 1 through 4 draw on Akira Hayashi (Go office) and Kurin Kubun, 『キャラの気持ちの描き方 — 表情・感情の表と裏を描き分けよう』, pp. 11–70. Sources for formulas and techniques (Lambert's cosine law, blendshapes, RePaint 2022, latent diffusion models 2022, etc.) are in each page's footer.

## Build and Checks
```
python3 build/build.py           # 페이지 + panels.js
python3 build/check_numbers.py   # 본문 숫자 검산
python3 build/make_og.py         # 공유 미리보기
python3 build/check_pages.py     # 390px·1280px 가로 넘침·콘솔 오류·깨진 실험 (로컬 서버 8765)
python3 build/check_missions.py  # 연습장 미션 판정 (로컬 서버 8765)
python3 build/make_requests.py && python3 build/make_requests_make.py   # 그림 요청문
```
Writing policy: `docs/WRITING_POLICY.md` · Persona review: `docs/persona_review.md`

Written by Ahn Sangsun (CEO, M-Robo Inc.) · [About the author](https://adminmrobo.github.io/who_am_i/who_am_i.html)
Character names, settings, and images may not be used without permission from the copyright holder, Ahn Sangsun.

---

<a id="zh"></a>

# 绘画研究室 01 · 心情篇

> 同一张脸，不同的心 — 通过实验学习：即使看不到脸，身体也能读出心情；喜怒哀乐+惊虚六种情绪；画在球面上的眼睛；用光影增添心情，并将其转化为AI表情文本、遮挡区域与VFX表情数值。

**网站：** https://adminmrobo.github.io/drawing_lab_01/index.zh.html
**前作系列：** [先看结构的角色绘画研究室](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) · [先看结构的绘画研究室 01 · 衣柜篇](https://adminmrobo.github.io/structure_first_drawing_lab_01/)

## 语言

本系列提供韩语原版及6种外语版本。

- 选择方法：在页面顶部菜单的🌐语言选择框，或右下角🌐横幅中选择。所选语言会记录在浏览器中。
- 自动切换：首次访问韩语页面时，如浏览器语言为支持的语言，会切换到该语言版本。通过翻译版网址访问时直接打开。
- 在网址末尾加上`?lang=en`等即可直接以该语言打开。
- 语言版文件名为`名称.语言代码.html`格式。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_01/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## 登场人物
| 角色 | 人物 |
|---|---|
| 模特 | 助手小春（第1·4部分）、实习生2茉雅（第2部分）、实习生1西娅（第3部分），第5部分为三人全员 |
| 客座模特 | 博士（第2部分愤怒、第4部分两束光） |
| 画家 | 算盘宝（先看脸、先看结果）、果蝇研究员（先怀疑身体与原理） |
| 评审团 | X1·X2·X3（相似度·原理·自然度） |
| 讲解 | 博士 |

模特均为20多岁的成年研究员（博士为成年男性）。原理练习使用研究室服装。

## 结构
| 部分 | 页面 | 内容 |
|---|---|---|
| 目录 | `index.html` | 三行摘要、阅读顺序与时间、篇目列表、整体流程、登场人物、原理与出处 |
| 第1部分 | `01_body_mood.html` | 只看剪影能读出的心情、头·颈·肩三条线、颈部活动范围（身体 + 颈）、步伐（步幅 = 身高 × (0.35 + 0.15 × 心情)） |
| 第2部分 | `02_six_emotions.html` | 眉毛·嘴两条轴，愤怒的两个层级，惊讶的眼白（1 − r²），明亮的发呆与暗淡的发呆 |
| 第3部分 | `03_eyes.html` | 按角度的眼宽（cos），球面上的瞳孔，眼睑层级与闭眼曲线，各种心情的眼睛 |
| 第4部分 | `04_light_mood.html` | 光的方向（强度 × cos），两束光的明·中·暗，逆光·轮廓光·反光板，心情触感 |
| 第5部分 | `05_ai_vfx.html` | 表情文本六块拼图，只遮住脸重绘（面积比例），表情数值混合（加权和），按画风的夸张倍数 |
| 第6部分 | `06_failure_lab.html` | 诊断步骤 + 表情画八种失败 + 表情词语改变年龄的现象 |
| 第7部分 | `practice/index.html` | 实战练习场：舞台·表情工坊·灯光室·诊断台 |

第1–7部每部各有两个**提示词练习题**（亲手写并逐步拼接的提示词、预期结果图、检查表、常见错误）。预期结果图14张的请求文档：`docs/image_requests_drill/`（14张全部已纳入）。对第一轮效果较弱的6张，已重新请求（`docs/image_requests_retry/`），页面上并列展示第一轮与第二轮的结果以及修改后的提示词。

第1–6部末尾有**亲手制作**的环节。包括生成本页图片的提示词（A）、去掉原理或改动后的对比句子（B）、结果检查表，以及参考图（`assets/refs/`）的下载。

所有实验都无需外部库即可运行，即使没有图片文件，页面也已完整。

## 图
- 33张图（封面8张 + 正文17张 + 失败案例8张）由Genspark生成。请求文档：`docs/image_requests/`（保存名为`checklist.csv`）。
- 对比图（B结果）12张的请求文档：`docs/image_requests_make/` —— 获取第1包后再进行。
- 已纳入正文用的33张图和对比用的11张图（2026-11-23）。第5部“重新绘制脸部”的B结果，改由第6部的f8图代为展示。
- 图片按原始分辨率原样嵌入（封面为1920×1080无损WebP）。若缩小像素艺术封面，像素会糊掉。
- 更换图片时，请放入`assets/img/{名称}.webp`，然后重新运行`python3 build/build.py`；封面还需运行`python3 build/make_og.py`。
- 封面为16位RPG风像素艺术，正文为动漫风（仅第5部第4步为你的画风）。写实风是对角色进行cosplay的虚构成人模特。

## 原理与出处
第1–4部的原理参考了林晃（Go office）、九分くりん《キャラの気持ちの描き方 — 表情・感情の表と裏を描き分けよう》p.11–70。公式与技法的出处（兰伯特余弦定律、混合形状、RePaint 2022、潜在扩散模型2022等）见各页页脚。

## 构建与检查
```
python3 build/build.py           # 페이지 + panels.js
python3 build/check_numbers.py   # 본문 숫자 검산
python3 build/make_og.py         # 공유 미리보기
python3 build/check_pages.py     # 390px·1280px 가로 넘침·콘솔 오류·깨진 실험 (로컬 서버 8765)
python3 build/check_missions.py  # 연습장 미션 판정 (로컬 서버 8765)
python3 build/make_requests.py && python3 build/make_requests_make.py   # 그림 요청문
```
写作方针：`docs/WRITING_POLICY.md` · 角色检查：`docs/persona_review.md`

撰文 安相善（M-Robo 公司 CEO）· [作者简介](https://adminmrobo.github.io/who_am_i/who_am_i.html)
角色名称、设定与图片未经版权所有者安相善许可，不得使用。

---

<a id="ja"></a>

# 描く研究室01 · 気分編

> Same Face, Different Mind — recognize mood from the body even without the face; learn the six emotions (喜怒哀楽 plus 驚 and 虚), eyes drawn on a sphere, and light and shadow that add mood through experiments; then carry it into AI expression sentences, masked regions, and VFX expression values.

**Site:** https://adminmrobo.github.io/drawing_lab_01/index.ja.html
**Previous series:** [Character Drawing Lab, Structure First](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) · [Drawing Lab 01 Structure First · Wardrobe Edition](https://adminmrobo.github.io/structure_first_drawing_lab_01/)

## Language

This series can be viewed in the original Korean and six foreign-language editions.

- How to choose: pick from the 🌐 language selector in the top menu, or from the 🌐 banner at the bottom right. The chosen language is remembered in the browser.
- Auto switch: when you first enter a Korean page, if the browser language is a supported language, it moves to that language edition. If you enter through a translation address, it opens as is.
- Adding `?lang=en` like this to the end of the address opens that language directly.
- Language edition files are named in the form `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | Open directly |
|---|---|---|
| 한국어 | `index.html` | [Open](https://adminmrobo.github.io/drawing_lab_01/index.html) |
| English | `index.en.html` | [Open](https://adminmrobo.github.io/drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [Open](https://adminmrobo.github.io/drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [Open](https://adminmrobo.github.io/drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Open](https://adminmrobo.github.io/drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [Open](https://adminmrobo.github.io/drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Open](https://adminmrobo.github.io/drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## Characters
| Role | Character |
|---|---|
| Model | Assistant Haru (Parts 1 and 4), Intern 2 Moa (Part 2), Intern 1 Sia (Part 3), all three in Part 5 |
| Guest model | Dr. (Part 2 anger, Part 4 two lights) |
| Painters | Abacus Bot (rushes to face and result), Fruit Fly Researcher (doubts body and principle) |
| Panel | X1·X2·X3 (likeness · principle · naturalness) |
| Commentary | 博士 |

All models are adult researchers in their 20s (Dr. is an adult man). Principle practice uses lab outfits.

## Structure
| Part | Page | What it covers |
|---|---|---|
| Index | `index.html` | Three-line summary, reading order and time, part list, overall flow, characters, principles and sources |
| Part 1 | `01_body_mood.html` | Mood read from the silhouette, three lines of head, neck, and shoulders, range of the neck (body + neck), steps (stride = height × (0.35 + 0.15 × mood)) |
| Part 2 | `02_six_emotions.html` | Two axes of brows and mouth, two stages of anger, whites of the eyes (1 − r²), bright and dark blankness |
| Part 3 | `03_eyes.html` | Eye width by angle (cos), pupils on the sphere, eyelid stages and closed-eye curve, eyes by mood |
| Part 4 | `04_light_mood.html` | Direction of light (intensity × cos), bright/mid/dark from two lights, backlight · rim light · reflector, mood touch |
| Part 5 | `05_ai_vfx.html` | Six pieces of expression sentence, redrawing by masking only the face (area ratio), blending expression values (weighted sum), exaggeration multiplier by art style |
| Part 6 | `06_failure_lab.html` | Diagnosis order + eight facial-drawing failures + the phenomenon of expression words changing age |
| Part 7 | `practice/index.html` | Practice room: stage · expression workshop · light room · diagnosis desk |

第1〜7部には、各部に2つずつ**プロンプト練習課題**（自分で書いて繋げる段階的プロンプト、予想結果の図、確認表、よくある間違い）があります。予想結果の図14枚の依頼文は `docs/image_requests_drill/` にあり、14枚すべて反映しています。1回目の出来が弱かった6枚は作り直し（`docs/image_requests_retry/`）、ページに1回目・2回目の結果と直したプロンプトを並べて置いています。

第1〜6部の終わりには**プロンプトで自分で作ってみる**があります。このページの図を作るプロンプト（A）と、原理を抜いたり変えたりした比較文（B）、結果の確認表、参考図（`assets/refs/`）のダウンロードを載せています。

すべての実験は外部ライブラリなしで動き、図のファイルがなくてもページは完成した状態です。

## 図
- 図33枚（表紙8＋本文17＋失敗8）はGensparkで作ります。依頼文は `docs/image_requests/` にあります（保存名は `checklist.csv`）。
- 比較図（Bの結果）12枚の依頼文は `docs/image_requests_make/` にあります。パック1を受け取ってから進めてください。
- 本文用33枚と比較用11枚を反映しました（2026-11-23）。第5部「顔の描き直し」のBの結果は、第6部のf8の図で代わりに示しています。
- 図は原寸のまま入れます（表紙は1920×1080の無劣化WebP）。ドット絵の表紙を縮小するとピクセルが崩れます。
- 図を差し替えるときは `assets/img/{名前}.webp` に入れ、`python3 build/build.py`、表紙は `python3 build/make_og.py` まで実行し直してください。
- 表紙は16bit RPG風のドット絵、本文はアニメ風（第5部の4段階目だけ君の画風）です。実写風はキャラをコスプレした架空の成人モデルです。

## Principles and sources
1〜4部の原理は林晃（Go office）・九分くりん『キャラの気持ちの描き方 — 表情・感情の表と裏を描き分けよう』p.11〜70を参考にしました。数式や技法の出典（ランバート余弦則、ブレンドシェイプ、RePaint 2022、潜在拡散モデル 2022 など）は各ページの末尾にあります。

## ビルドと点検
```
python3 build/build.py           # 페이지 + panels.js
python3 build/check_numbers.py   # 본문 숫자 검산
python3 build/make_og.py         # 공유 미리보기
python3 build/check_pages.py     # 390px·1280px 가로 넘침·콘솔 오류·깨진 실험 (로컬 서버 8765)
python3 build/check_missions.py  # 연습장 미션 판정 (로컬 서버 8765)
python3 build/make_requests.py && python3 build/make_requests_make.py   # 그림 요청문
```
執筆方針：`docs/WRITING_POLICY.md` · ペルソナ検査：`docs/persona_review.md`

文 · 安尚宣（(株)M-Robo 代表） · [著者紹介](https://adminmrobo.github.io/who_am_i/who_am_i.html)
キャラクターの名前・設定・図は、著作権者である安尚宣の許可なく使用できません。

---

<a id="uz"></a>

# Chizish laboratoriyasi 01 · Kayfiyat bo‘limi

> Bir xil yuz, boshqa-boshqa his — yuz ko‘rinmasa ham o‘qiladigan tana kayfiyati, 喜怒哀楽+驚虚 olti hissiyoti, to‘p ustiga chiziladigan ko‘z, kayfiyatni kuchaytiradigan yorug‘lik va soya — tajribalar orqali o‘rganiladi, AI yuz matni, qoplangan soha va VFX yuz qiymatlariga o‘tkaziladi.

**Sayt:** https://adminmrobo.github.io/drawing_lab_01/index.uz.html
**Oldingi seriya:** [Tuzilmani avval ko‘rib chizish laboratoriyasi](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) · [Tuzilmani avval chizish laboratoriyasi 01 · Kiyim javoni](https://adminmrobo.github.io/structure_first_drawing_lab_01/)

## Til

Bu seriya koreys asl nusxasi va 6 ta chet el tilida ko‘rilishi mumkin.

- Tanlash: sahifa tepasidagi menyudagi 🌐 til tanlovchi yoki pastki o‘ngdagi 🌐 banner orqali tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o‘tish: koreys sahifasiga birinchi kirganingizda brauzer tili qo‘llab-quvvatlanadigan bo‘lsa, o‘sha til versiyasiga o‘tiladi. Tarjima manziliga to‘g‘ridan-to‘g‘ri kirsangiz, shu holatda ochiladi.
- Manzil oxiriga `?lang=en` kabi qo‘shsangiz, o‘sha tilda darhol ochiladi.
- Til fayli `nom.tilkodi.html` ko‘rinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ochish |
|---|---|---|
| 한국어 | `index.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_01/index.html) |
| English | `index.en.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## Qahramonlar
| Rol | Qahramon |
|---|---|
| Model | Yordamchi Haru (1 va 4-bo‘lim), stajyor 2 Moa (2-bo‘lim), stajyor 1 Sia (3-bo‘lim), 5-bo‘limda uchalasi |
| Mehmon model | Doktor (2-bo‘lim g‘azab, 4-bo‘lim ikki yorug‘lik) |
| Rassomlar | Hisobchi-bot (yuz va natijadan shoshiladi), Meva pashshasi tadqiqotchisi (tana va qonundan shubhalanadi) |
| Ekspertlar | X1·X2·X3 (o‘xshashlik · qonun · tabiiylik) |
| Sharhlovchi | Doktor |

Modellar — hammasi 20 yoshli kattalar tadqiqotchilari (doktor — katta yoshli erkak). Qonun mashqlari laboratoriya kiyimlarida bajariladi.

## Tuzilishi
| Bo‘lim | Sahifa | Nimalar yoritiladi |
|---|---|---|
| Mundarija | `index.html` | Uch qatorli xulosa, o‘qish tartibi va vaqt, bo‘limlar ro‘yxati, umumiy oqim, qahramonlar, asos va manbalar |
| 1-bo‘lim | `01_body_mood.html` | Siluet orqali o‘qiladigan kayfiyat, bosh-bo‘yin-yelka uchta chizig‘i, bo‘yin doirasi (tana + bo‘yin), qadam (qadam uzunligi = bo‘y × (0.35 + 0.15 × kayfiyat)) |
| 2-bo‘lim | `02_six_emotions.html` | Qosh-og‘iz ikki o‘qi, g‘azabning ikki darajasi, hayratdagi oq qism (1 − r²), yorqin va qorong‘i hayron qarash |
| 3-bo‘lim | `03_eyes.html` | Burchakka ko‘ra ko‘z kengligi (cos), sharning ustidagi qorachiq, qovoq bosqichlari va yopiq ko‘z egri chizig‘i, kayfiyatga qarab ko‘z |
| 4-bo‘lim | `04_light_mood.html` | Yorug‘lik yo‘nalishi (kuch × cos), ikki yorug‘lik — yorqin, o‘rta va soya, qarama-qarshi yorug‘lik, chekka yorug‘lik va aks ettiruvchi ekran, kayfiyat teguvi |
| 5-bo‘lim | `05_ai_vfx.html` | Yuz ifodasi matnining olti bo‘lagi, faqat yuzni niqoblab qayta chizish (yuz maydoni nisbati), yuz qiymatlarini aralashtirish (og‘irlikli yig‘indi), uslub bo‘yicha ortiqcha ta’kid ko‘paytmasi |
| 6-bo‘lim | `06_failure_lab.html` | Tashxis tartibi + yuz chizmasining 8 ta xatosi + yuz so‘zi yoshni o‘zgartiradigan hodisa |
| 7-bo‘lim | `practice/index.html` | Amaliy mashg‘ulot xonasi: sahna, yuz ustaxonasi, yorug‘lik xonasi, tashxis stoli |

Har bir qism uchun ikkita **promptni mashq qilish vazifasi** bor: bosqichma-bosqich oʻzingiz yozib, bir-biriga ulaydigan promptlar, kutilgan natija rasmi, tekshiruv jadvali va odatiy xatolar. Kutilgan natija rasmlarining 14 ta soʻrov matni: `docs/image_requests_drill/` (14 tasi ham aks ettirilgan). Birinchi urinishda sust chiqqan 6 ta rasm qayta soʻralgan (`docs/image_requests_retry/`), sahifada birinchi va ikkinchi natijalar hamda tuzatilgan promptlar yonma-yon qoʻyilgan.

1–6-qismlar oxirida **promptlar bilan oʻzingiz yasab koʻring** boʻlimi bor: bu sahifa rasmini yasash prompti (A), prinsipi olib tashlangan yoki oʻzgartirilgan taqqoslash matni (B), natija tekshiruv jadvali va koʻrsatma rasmlari (`assets/refs/`) yuklab olish havolasi berilgan.

Barcha tajribalar tashqi kutubxonasiz ishlaydi va rasm fayllari boʻlmasa ham sahifa toʻliq holda tayyor.

## Rasm
- 33 ta rasm (muqova 8 + matn ichidagi 17 + muvaffaqiyatsiz 8) Genspark orqali yasaladi. Soʻrov matnlari: `docs/image_requests/` (saqlash nomi `checklist.csv`).
- Taqqoslash rasmlari (B natijasi) uchun 12 ta soʻrov matni: `docs/image_requests_make/` — 1-toʻplamni olgach bajariladi.
- Matn uchun 33 ta va taqqoslash uchun 11 ta rasm aks ettirildi (2026-11-23). 5-qismdagi «yuzni qayta chizish»ning B natijasi oʻrniga 6-qismdagi f8 rasmi koʻrsatiladi.
- Rasmlar asl oʻlchamida (aniqligini yoʻqotmasdan, 1920×1080 WebP) joylanadi. Piksel-art muqovani kichraytirsangiz piksellar xiralashadi.
- Rasmni almashtirish uchun uni `assets/img/{nom}.webp` nomi bilan joylang, soʻng `python3 build/build.py`, muqova uchun `python3 build/make_og.py` ni qayta ishga tushiring.
- Muqova 16-bitli RPG uslubidagi piksel-art, matn esa anime uslubida (5-qismning 4-bosqichi sizning uslubingizda). Realistik uslub — qahramonlar kostyumida koʻrsatilgan xayoliy katta yoshli model.

## Prinsiplar va manbalar
1–4-qismlardagi prinsiplar 林晃 (Go office) va 九分くりん «キャラの気持ちの描き方 — 表情・感情の表と裏を描き分けよう» kitobining 11–70-betlariga asoslangan. Formulalar va usullarning manbalari (Lambert kosinus qonuni, blendshape, 2022-yildagi RePaint, 2022-yildagi latent diffuziya modeli va boshqalar) har bir sahifa pastki qismida.

## Yigʻish va tekshiruv
```
python3 build/build.py           # 페이지 + panels.js
python3 build/check_numbers.py   # 본문 숫자 검산
python3 build/make_og.py         # 공유 미리보기
python3 build/check_pages.py     # 390px·1280px 가로 넘침·콘솔 오류·깨진 실험 (로컬 서버 8765)
python3 build/check_missions.py  # 연습장 미션 판정 (로컬 서버 8765)
python3 build/make_requests.py && python3 build/make_requests_make.py   # 그림 요청문
```
Yozish tamoyillari: `docs/WRITING_POLICY.md` · Persona tekshiruvi: `docs/persona_review.md`

Muallif: Ahn Sangsun (M-Robo kompaniyasi rahbari) · [Muallif haqida](https://adminmrobo.github.io/who_am_i/who_am_i.html)
Qahramonlarning ismlari, sozlamalari va rasmlari muallif Ahn Sangsunning roziligisiz ishlatilishi mumkin emas.

---

<a id="ru"></a>

# Лаборатория рисования 01 · Часть о настроении

> Одно лицо, разные чувства — узнаваемое настроение по телу даже без лица, шесть эмоций (喜怒哀楽+驚虚), глаза на шаре, свет и тень, усиливающие настроение, — изучаем через опыты и переносим в AI-фразы для выражений, области перекрытия и значения выражений для VFX.

**Сайт:** https://adminmrobo.github.io/drawing_lab_01/index.ru.html
**Предыдущая серия:** [Лаборатория рисования персонажей со строения](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) · [Лаборатория рисования со строения 01 · Часть о гардеробе](https://adminmrobo.github.io/structure_first_drawing_lab_01/)

## Язык

Эта серия доступна на корейском (оригинал) и ещё на шести языках.

- Как выбрать: в верхнем меню выберите язык в поле 🌐 или нажмите баннер 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автопереход: при первом открытии корейской страницы, если язык браузера поддерживается, страница откроется на этом языке. Адрес переводной версии открывается сразу.
- Чтобы открыть сразу на языке, добавьте к адресу `?lang=en` и т. п.
- Имя файла языковой версии имеет вид `имя.код-языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_01/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## Персонажи
| Роль | Персонаж |
|---|---|
| Модель | Ассистент Хару (части 1 и 4), стажёр 2 Моа (часть 2), стажёр 1 Сия (часть 3), часть 5 — все три |
| Гость-модель | Доктор (часть 2, гнев; часть 4, два источника света) |
| Художники | АбаБот (спешит с лицом и результатом), Исследователь-дрозофила (сомневается в теле и принципах) |
| Жюри | X1·X2·X3 (сходство · принцип · естественность) |
| Комментарии | Доктор |

Все модели — взрослые научные сотрудники 20 лет (Доктор — взрослый мужчина). Практика принципов проходит в лабораторной одежде.

## Состав
| Часть | Страница | Что рассматривается |
|---|---|---|
| Оглавление | `index.html` | Три строки коротко, порядок чтения и время, список частей, общий ход, персонажи, принципы и источники |
| Часть 1 | `01_body_mood.html` | Настроение, читаемое по силуэту, три линии головы, шеи и плеч, диапазон шеи (тело + шея), шаг (длина шага = рост × (0,35 + 0,15 × настроение)) |
| Часть 2 | `02_six_emotions.html` | Две оси бровей и рта, два уровня гнева, белки при удивлении (1 − r²), светлое и тёмное оцепенение |
| Часть 3 | `03_eyes.html` | Ширина глаза по углу (cos), зрачок на шаре, ступени век и линия закрытых глаз, глаза по настроению |
| Часть 4 | `04_light_mood.html` | Направление света (сила × cos), светлый, средний и тёмный тон при двух источниках, контровой свет, кромочный свет и отражатель, касания настроения |
| Часть 5 | `05_ai_vfx.html` | Шесть кусочков фразы о выражении, перерисовка закрытой области (по доле площади), смешивание значений выражения (взвешенная сумма), коэффициент преувеличения по стилю |
| Часть 6 | `06_failure_lab.html` | Порядок диагностики + 8 ошибок рисунка выражения + явление, когда слова о выражении меняют возраст |
| Часть 7 | `practice/index.html` | Практическая лаборатория: сцена, мастерская выражений, световая комната, диагностический стол |

В главах 1–7 к каждой главе есть два **упражнения на промпты** (пошаговые промпты, которые вы пишете и дописываете сами, картинки ожидаемого результата, таблица проверки и типичные ошибки). Запросы на 14 картинок ожидаемого результата: `docs/image_requests_drill/` (учтены все 14). Шесть картинок, где первая попытка вышла слабой, перезапрошены (`docs/image_requests_retry/`), и на странице первый и второй результаты с исправленным промптом показаны рядом.

В конце глав 1–6 есть **практика: сделайте сами по промпту**. Здесь промпт (A), которым создаётся картинка этой страницы, сравнительная формулировка (B) без принципа или с изменённым принципом, таблица проверки результата и загрузка опорных картинок (`assets/refs/`).

Все эксперименты работают без внешних библиотек, и страница полностью готова даже без файлов картинок.

## Рисунок
- 33 картинки (обложки 8 + основной текст 17 + неудачные 8) создаются в Genspark. Запросы: `docs/image_requests/` (сохраняйте под именем `checklist.csv`).
- 12 картинок для сравнения (результат B) — запросы в `docs/image_requests_make/`. Приступайте, получив пакет 1.
- Учтены 33 картинки для основного текста и 11 для сравнения (2026-11-23). Результат B для переделки лица в главе 5 показан вместо этого картинкой f8 из главы 6.
- Картинки вставляются в исходном разрешении (обложка 1920×1080 в WebP без потерь). Если уменьшить пиксельную обложку, пиксели размоются.
- Чтобы заменить картинку, положите файл в `assets/img/{имя}.webp`, затем запустите `python3 build/build.py`, а для обложек ещё `python3 build/make_og.py`.
- Обложки — пиксель-арт в стиле 16-битной RPG, основной текст — аниме-стиль (только шаг 4 главы 5 в вашей манере). Фотореалистичные картинки — вымышленные взрослые модели, одетые в образы персонажей.

## Принципы и источники
Принципы глав 1–4 основаны на книге 林晃 (Go office) и 九分くりん «キャラの気持ちの描き方 — 表情・感情の表と裏を描き分けよう», стр. 11–70. Источники формул и техник (закон косинусов Ламберта, blendshape, RePaint 2022, латентные диффузионные модели 2022 и др.) указаны в нижнем колонтитуле каждой страницы.

## Сборка и проверка
```
python3 build/build.py           # 페이지 + panels.js
python3 build/check_numbers.py   # 본문 숫자 검산
python3 build/make_og.py         # 공유 미리보기
python3 build/check_pages.py     # 390px·1280px 가로 넘침·콘솔 오류·깨진 실험 (로컬 서버 8765)
python3 build/check_missions.py  # 연습장 미션 판정 (로컬 서버 8765)
python3 build/make_requests.py && python3 build/make_requests_make.py   # 그림 요청문
```
Правила написания: `docs/WRITING_POLICY.md` · проверка персонажей: `docs/persona_review.md`

Текст: Ahn Sangsun (генеральный директор M-Robo) · [об авторе](https://adminmrobo.github.io/who_am_i/who_am_i.html)
Имена персонажей, сеттинг и картинки охраняются авторским правом Ahn Sangsun и не могут использоваться без его разрешения.

---

<a id="vi"></a>

# Phòng vẽ 01 · Tập tâm trạng

> Cùng một khuôn mặt, những lòng khác nhau — tâm trạng đọc được qua cơ thể dù không thấy mặt, sáu cảm xúc hỷ nộ ai lạc + kinh hư, mắt vẽ trên quả cầu, ánh sáng và bóng làm tăng tâm trạng. Học bằng thí nghiệm rồi chuyển sang câu biểu cảm AI, vùng che và giá trị biểu cảm VFX.

**Trang web:** https://adminmrobo.github.io/drawing_lab_01/index.vi.html
**Loạt trước:** [Phòng vẽ nhân vật xem cấu trúc trước](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) · [Phòng vẽ 01 xem cấu trúc trước · Tập tủ đồ](https://adminmrobo.github.io/structure_first_drawing_lab_01/)

## Ngôn ngữ

Loạt này có bản gốc tiếng Hàn và 6 bản dịch.

- Cách chọn: chọn trong hộp 🌐 ngôn ngữ ở menu trên cùng, hoặc ở biểu ngữ 🌐 góc dưới bên phải. Ngôn ngữ đã chọn được trình duyệt ghi nhớ.
- Tự chuyển: khi vào trang tiếng Hàn lần đầu, nếu ngôn ngữ trình duyệt được hỗ trợ thì sẽ chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng bản đó.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mãngônngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_01/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## Nhân vật
| Vai trò | Nhân vật |
|---|---|
| Người mẫu | Trợ lý Haru (phần 1·4), thực tập sinh 2 Moa (phần 2), thực tập sinh 1 Sia (phần 3), phần 5 có cả ba |
| Người mẫu khách | Tiến sĩ (phần 2 giận, phần 4 hai nguồn sáng) |
| Họa sĩ | AbaBot (vội vàng từ khuôn mặt và kết quả), Nhà nghiên cứu Ruồi giấm (nghi ngờ từ cơ thể và nguyên lý) |
| Hội đồng | X1·X2·X3 (độ giống·nguyên lý·độ tự nhiên) |
| Giải thích | Tiến sĩ |

Người mẫu đều là người trưởng thành ngoài 20 tuổi (Tiến sĩ là nam giới trưởng thành). Phần thực hành nguyên lý dùng trang phục phòng thí nghiệm.

## Cấu trúc
| Phần | Trang | Nội dung |
|---|---|---|
| Mục lục | `index.html` | Tóm tắt ba dòng, thứ tự đọc và thời gian, danh sách phần, toàn cảnh, nhân vật, nguyên lý và nguồn |
| Phần 1 | `01_body_mood.html` | Tâm trạng đọc được qua hình bóng, ba đường đầu-cổ-vai, phạm vi cổ (thân + cổ), bước đi (độ dài bước = chiều cao × (0.35 + 0.15 × tâm trạng)) |
| Phần 2 | `02_six_emotions.html` | Hai trục lông mày-miệng, hai mức giận, lòng trắng kinh ngạc (1 − r²), thẫn thờ sáng và thẫn thờ tối |
| Phần 3 | `03_eyes.html` | Độ rộng mắt theo góc (cos), con ngươi trên quả cầu, các bậc mi mắt và đường mắt nhắm, mắt theo tâm trạng |
| Phần 4 | `04_light_mood.html` | Hướng sáng (độ mạnh × cos), độ sáng-vừa-tối của hai nguồn sáng, ngược sáng·viền sáng·tấm phản xạ, chạm tâm trạng |
| Phần 5 | `05_ai_vfx.html` | Sáu mảnh câu biểu cảm, vẽ lại chỉ vùng khuất mặt (theo tỷ lệ diện tích), trộn giá trị biểu cảm (tổng có trọng số), hệ số phóng đại theo phong cách họa |
| Phần 6 | `06_failure_lab.html` | Trình tự chẩn đoán + tám lỗi tranh biểu cảm + hiện tượng từ chỉ biểu cảm làm đổi tuổi |
| Phần 7 | `practice/index.html` | Phòng luyện tập thực chiến: sân khấu·xưởng biểu cảm·phòng ánh sáng·bàn chẩn đoán |

Ở các phần 1–7, mỗi phần đều có hai **bài tập luyện prompt**: các prompt từng bước để bạn tự viết và ghép lại, hình ảnh kết quả dự kiến, bảng kiểm tra và những lỗi thường gặp. Yêu cầu tạo 14 hình kết quả dự kiến nằm ở `docs/image_requests_drill/` (đã phản ánh đủ 14 hình). Sáu hình ở lần 1 còn yếu được yêu cầu lại (`docs/image_requests_retry/`), và trang hiển thị song song kết quả lần 1, lần 2 cùng prompt đã sửa.

Cuối các phần 1–6 có phần **tự tay tạo bằng prompt**: prompt (A) để tạo hình minh họa của trang này, câu so sánh (B) đã bỏ hoặc đổi nguyên lý, bảng kiểm tra kết quả, và nơi tải hình tham chiếu (`assets/refs/`).

Mọi thí nghiệm đều chạy không cần thư viện bên ngoài, và trang vẫn hoàn chỉnh ngay cả khi thiếu file hình.

## Hình
- 33 hình (bìa 8 + nội dung 17 + thất bại 8) được tạo bằng Genspark. Yêu cầu: `docs/image_requests/` (lưu tên là `checklist.csv`).
- Yêu cầu tạo 12 hình so sánh (kết quả B) nằm ở `docs/image_requests_make/` — tiến hành sau khi nhận gói 1.
- Đã phản ánh 33 hình cho phần nội dung và 11 hình so sánh (23-11-2026). Kết quả B của phần 5 (vẽ lại khuôn mặt) được thay bằng hình f8 của phần 6.
- Hình được đưa vào đúng độ phân giải gốc (bìa WebP không mất dữ liệu 1920×1080). Thu nhỏ bìa pixel art sẽ làm vỡ điểm ảnh.
- Khi thay hình, đặt vào `assets/img/{tên}.webp` rồi chạy lại `python3 build/build.py`; với bìa, chạy thêm `python3 build/make_og.py`.
- Bìa theo phong cách pixel art RPG 16-bit, phần nội dung theo phong cách anime (chỉ bước 4 của phần 5 là phong cách của bạn). Phong cách người thật là mẫu người lớn hư cấu hóa trang thành nhân vật.

## Nguyên lý và nguồn
Nguyên lý của các phần 1–4 tham khảo 林晃 (Go office) và 九分くりん『キャラの気持ちの描き方 — 表情・感情の表と裏を描き分けよう』 tr. 11–70. Nguồn của các công thức và kỹ thuật (định luật cos Lambert, blendshape, RePaint 2022, mô hình khuếch tán tiềm ẩn 2022, v.v.) nằm ở chân trang của từng phần.

## Xây dựng và kiểm tra
```
python3 build/build.py           # 페이지 + panels.js
python3 build/check_numbers.py   # 본문 숫자 검산
python3 build/make_og.py         # 공유 미리보기
python3 build/check_pages.py     # 390px·1280px 가로 넘침·콘솔 오류·깨진 실험 (로컬 서버 8765)
python3 build/check_missions.py  # 연습장 미션 판정 (로컬 서버 8765)
python3 build/make_requests.py && python3 build/make_requests_make.py   # 그림 요청문
```
Chính sách viết: `docs/WRITING_POLICY.md` · Kiểm tra nhân vật: `docs/persona_review.md`

Văn bản · Ahn Sangsun (Giám đốc điều hành M-Robo) · [Giới thiệu tác giả](https://adminmrobo.github.io/who_am_i/who_am_i.html)
Tên, thiết lập và hình ảnh nhân vật thuộc quyền của tác giả Ahn Sangsun, không được sử dụng nếu không có sự cho phép.

---

<a id="ja"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# 描く研究室01 · 気分編

> Same Face, Different Mind — recognize mood from the body even without the face; learn the six emotions (喜怒哀楽 plus 驚 and 虚), eyes drawn on a sphere, and light and shadow that add mood through experiments; then carry it into AI expression sentences, masked regions, and VFX expression values.

**Site:** https://adminmrobo.github.io/drawing_lab_01/index.ja.html
**Previous series:** [Character Drawing Lab, Structure First](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) · [Drawing Lab 01 Structure First · Wardrobe Edition](https://adminmrobo.github.io/structure_first_drawing_lab_01/)

## Language

This series can be viewed in the original Korean and six foreign-language editions.

- How to choose: pick from the 🌐 language selector in the top menu, or from the 🌐 banner at the bottom right. The chosen language is remembered in the browser.
- Auto switch: when you first enter a Korean page, if the browser language is a supported language, it moves to that language edition. If you enter through a translation address, it opens as is.
- Adding `?lang=en` like this to the end of the address opens that language directly.
- Language edition files are named in the form `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | Open directly |
|---|---|---|
| 한국어 | `index.html` | [Open](https://adminmrobo.github.io/drawing_lab_01/index.html) |
| English | `index.en.html` | [Open](https://adminmrobo.github.io/drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [Open](https://adminmrobo.github.io/drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [Open](https://adminmrobo.github.io/drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Open](https://adminmrobo.github.io/drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [Open](https://adminmrobo.github.io/drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Open](https://adminmrobo.github.io/drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## Characters
| Role | Character |
|---|---|
| Model | Assistant Haru (Parts 1 and 4), Intern 2 Moa (Part 2), Intern 1 Sia (Part 3), all three in Part 5 |
| Guest model | Dr. (Part 2 anger, Part 4 two lights) |
| Painters | Abacus Bot (rushes to face and result), Fruit Fly Researcher (doubts body and principle) |
| Panel | X1·X2·X3 (likeness · principle · naturalness) |
| Commentary | 博士 |

All models are adult researchers in their 20s (Dr. is an adult man). Principle practice uses lab outfits.

## Structure
| Part | Page | What it covers |
|---|---|---|
| Index | `index.html` | Three-line summary, reading order and time, part list, overall flow, characters, principles and sources |
| Part 1 | `01_body_mood.html` | Mood read from the silhouette, three lines of head, neck, and shoulders, range of the neck (body + neck), steps (stride = height × (0.35 + 0.15 × mood)) |
| Part 2 | `02_six_emotions.html` | Two axes of brows and mouth, two stages of anger, whites of the eyes (1 − r²), bright and dark blankness |
| Part 3 | `03_eyes.html` | Eye width by angle (cos), pupils on the sphere, eyelid stages and closed-eye curve, eyes by mood |
| Part 4 | `04_light_mood.html` | Direction of light (intensity × cos), bright/mid/dark from two lights, backlight · rim light · reflector, mood touch |
| Part 5 | `05_ai_vfx.html` | Six pieces of expression sentence, redrawing by masking only the face (area ratio), blending expression values (weighted sum), exaggeration multiplier by art style |
| Part 6 | `06_failure_lab.html` | Diagnosis order + eight facial-drawing failures + the phenomenon of expression words changing age |
| Part 7 | `practice/index.html` | Practice room: stage · expression workshop · light room · diagnosis desk |

第1〜7部には、各部に2つずつ**プロンプト練習課題**（自分で書いて繋げる段階的プロンプト、予想結果の図、確認表、よくある間違い）があります。予想結果の図14枚の依頼文は `docs/image_requests_drill/` にあり、14枚すべて反映しています。1回目の出来が弱かった6枚は作り直し（`docs/image_requests_retry/`）、ページに1回目・2回目の結果と直したプロンプトを並べて置いています。

第1〜6部の終わりには**プロンプトで自分で作ってみる**があります。このページの図を作るプロンプト（A）と、原理を抜いたり変えたりした比較文（B）、結果の確認表、参考図（`assets/refs/`）のダウンロードを載せています。

すべての実験は外部ライブラリなしで動き、図のファイルがなくてもページは完成した状態です。

## 図
- 図33枚（表紙8＋本文17＋失敗8）はGensparkで作ります。依頼文は `docs/image_requests/` にあります（保存名は `checklist.csv`）。
- 比較図（Bの結果）12枚の依頼文は `docs/image_requests_make/` にあります。パック1を受け取ってから進めてください。
- 本文用33枚と比較用11枚を反映しました（2026-11-23）。第5部「顔の描き直し」のBの結果は、第6部のf8の図で代わりに示しています。
- 図は原寸のまま入れます（表紙は1920×1080の無劣化WebP）。ドット絵の表紙を縮小するとピクセルが崩れます。
- 図を差し替えるときは `assets/img/{名前}.webp` に入れ、`python3 build/build.py`、表紙は `python3 build/make_og.py` まで実行し直してください。
- 表紙は16bit RPG風のドット絵、本文はアニメ風（第5部の4段階目だけ君の画風）です。実写風はキャラをコスプレした架空の成人モデルです。

## Principles and sources
1〜4部の原理は林晃（Go office）・九分くりん『キャラの気持ちの描き方 — 表情・感情の表と裏を描き分けよう』p.11〜70を参考にしました。数式や技法の出典（ランバート余弦則、ブレンドシェイプ、RePaint 2022、潜在拡散モデル 2022 など）は各ページの末尾にあります。

## ビルドと点検
```
python3 build/build.py           # 페이지 + panels.js
python3 build/check_numbers.py   # 본문 숫자 검산
python3 build/make_og.py         # 공유 미리보기
python3 build/check_pages.py     # 390px·1280px 가로 넘침·콘솔 오류·깨진 실험 (로컬 서버 8765)
python3 build/check_missions.py  # 연습장 미션 판정 (로컬 서버 8765)
python3 build/make_requests.py && python3 build/make_requests_make.py   # 그림 요청문
```
執筆方針：`docs/WRITING_POLICY.md` · ペルソナ検査：`docs/persona_review.md`

文 · 安尚宣（(株)M-Robo 代表） · [著者紹介](https://adminmrobo.github.io/who_am_i/who_am_i.html)
キャラクターの名前・設定・図は、著作権者である安尚宣の許可なく使用できません。

---

<a id="en"></a>

# Drawing lab 01 · Mood edition

> Same Face, Different Heart — learn through experiments the mood read from the body even without the face, the six emotions of joy, anger, sorrow, pleasure with surprise and blankness, eyes drawn on a sphere, and light and shadow that add mood, then carry them into AI expression sentences, occlusion areas, and VFX expression values.

**Site:** https://adminmrobo.github.io/drawing_lab_01/index.en.html
**Earlier series:** [Structure-First Character Drawing Lab](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) · [Structure-First Drawing Lab 01 · Wardrobe edition](https://adminmrobo.github.io/structure_first_drawing_lab_01/)

## Language

This series can be viewed in the Korean original and six foreign-language editions.

- How to choose: pick it from the 🌐 language selector in the top menu, or from the 🌐 banner at the bottom right. The chosen language is remembered by the browser.
- Automatic switching: when you first enter the Korean page, if the browser language is a supported one, it moves to that language edition. If you enter through a translated address, it opens as is.
- Adding `?lang=en` to the end of the address opens that language directly.
- Language edition files are named in the form `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | View directly |
|---|---|---|
| 한국어 | `index.html` | [View directly](https://adminmrobo.github.io/drawing_lab_01/index.html) |
| English | `index.en.html` | [View directly](https://adminmrobo.github.io/drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [View directly](https://adminmrobo.github.io/drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [View directly](https://adminmrobo.github.io/drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View directly](https://adminmrobo.github.io/drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [View directly](https://adminmrobo.github.io/drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View directly](https://adminmrobo.github.io/drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## Cast
| Role | Character |
|---|---|
| Model | Assistant Haru (Parts 1 and 4), intern 2 Moa (Part 2), intern 1 Sia (Part 3), all three in Part 5 |
| Guest model | Doctor (Part 2 anger, Part 4 two lights) |
| Painter | AbaBot (rushes to the face and the result), Fruit Fly Researcher (doubts the body and the principle) |
| Panel | X1·X2·X3 (resemblance, principle, naturalness) |
| Commentary | Doctor |

All models are adult researchers in their 20s (the Doctor is an adult man). Principle practice uses lab outfits.

## Structure
| Part | Page | What it covers |
|---|---|---|
| Contents | `index.html` | Three-line summary, reading order and time, parts list, overall flow, cast, principles and sources |
| Part 1 | `01_body_mood.html` | Mood read from the silhouette, three lines of head, neck, and shoulders, range of the neck (body + neck), steps (stride = height × (0.35 + 0.15 × mood)) |
| Part 2 | `02_six_emotions.html` | Two axes of brows and mouth, two levels of anger, whites of the eyes in surprise (1 − r²), bright and dark blankness |
| Part 3 | `03_eyes.html` | Eye width by angle (cos), pupils on the sphere, lid levels and closed-eye curves, eyes by mood |
| Part 4 | `04_light_mood.html` | Light direction (strength × cos), bright, mid, and dark from two lights, backlight, rim light and reflector, mood touches |
| Part 5 | `05_ai_vfx.html` | Six pieces of an expression sentence, redrawing only the occluded area (area ratio), mixing expression values (weighted sum), exaggeration multiplier by art style |
| Part 6 | `06_failure_lab.html` | Diagnostic order + eight expression-drawing failures + the phenomenon of expression words changing age |
| Part 7 | `practice/index.html` | Practice room: stage, expression workshop, lighting room, diagnosis desk |

Each of Parts 1 through 7 has two **prompt practice exercises**: step-by-step prompts you write and chain together, expected-result images, a checklist, and common mistakes. The request prompts for the 14 expected-result images are in `docs/image_requests_drill/` (all 14 reflected). The six images from the first round that came out weak were requested again (`docs/image_requests_retry/`), and the page shows the first- and second-round results side by side with the revised prompts.

At the end of Parts 1 through 6 there is **Try it yourself with prompts**. It contains prompt (A) that produces this page's image, a comparison sentence (B) with the principle removed or changed, a results checklist, and a link to download the reference images (`assets/refs/`).

Every experiment runs without external libraries, and the page is complete even when the image files are missing.

## Figure
- The 33 images (8 cover + 17 body + 8 failure) are made with Genspark. Request prompts: `docs/image_requests/` (save names go in `checklist.csv`).
- The 12 comparison images (B results) request prompts are in `docs/image_requests_make/`. Proceed after receiving bundle 1.
- The 33 body images and 11 comparison images have been incorporated (2026-11-23). In Part 5's B result for redrawing faces, the Part 6 f8 image is shown instead.
- Images are placed at their original resolution (cover: 1920×1080 lossless WebP). Shrinking the pixel-art cover will blur the pixels.
- To replace an image, place it at `assets/img/{name}.webp` and rerun `python3 build/build.py`; for the cover, run `python3 build/make_og.py` as well.
- The cover is 16-bit RPG-style pixel art; the body is anime style (only the 4th step of Part 5 is in your style). Photorealistic images use fictional adult models cosplaying the characters.

## Principles and Sources
The principles in Parts 1 through 4 draw on Akira Hayashi (Go office) and Kurin Kubun, 『キャラの気持ちの描き方 — 表情・感情の表と裏を描き分けよう』, pp. 11–70. Sources for formulas and techniques (Lambert's cosine law, blendshapes, RePaint 2022, latent diffusion models 2022, etc.) are in each page's footer.

## Build and Checks
```
python3 build/build.py           # 페이지 + panels.js
python3 build/check_numbers.py   # 본문 숫자 검산
python3 build/make_og.py         # 공유 미리보기
python3 build/check_pages.py     # 390px·1280px 가로 넘침·콘솔 오류·깨진 실험 (로컬 서버 8765)
python3 build/check_missions.py  # 연습장 미션 판정 (로컬 서버 8765)
python3 build/make_requests.py && python3 build/make_requests_make.py   # 그림 요청문
```
Writing policy: `docs/WRITING_POLICY.md` · Persona review: `docs/persona_review.md`

Written by Ahn Sangsun (CEO, M-Robo Inc.) · [About the author](https://adminmrobo.github.io/who_am_i/who_am_i.html)
Character names, settings, and images may not be used without permission from the copyright holder, Ahn Sangsun.

---

<a id="zh"></a>

# 绘画研究室 01 · 心情篇

> 同一张脸，不同的心 — 通过实验学习：即使看不到脸，身体也能读出心情；喜怒哀乐+惊虚六种情绪；画在球面上的眼睛；用光影增添心情，并将其转化为AI表情文本、遮挡区域与VFX表情数值。

**网站：** https://adminmrobo.github.io/drawing_lab_01/index.zh.html
**前作系列：** [先看结构的角色绘画研究室](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) · [先看结构的绘画研究室 01 · 衣柜篇](https://adminmrobo.github.io/structure_first_drawing_lab_01/)

## 语言

本系列提供韩语原版及6种外语版本。

- 选择方法：在页面顶部菜单的🌐语言选择框，或右下角🌐横幅中选择。所选语言会记录在浏览器中。
- 自动切换：首次访问韩语页面时，如浏览器语言为支持的语言，会切换到该语言版本。通过翻译版网址访问时直接打开。
- 在网址末尾加上`?lang=en`等即可直接以该语言打开。
- 语言版文件名为`名称.语言代码.html`格式。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_01/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## 登场人物
| 角色 | 人物 |
|---|---|
| 模特 | 助手小春（第1·4部分）、实习生2茉雅（第2部分）、实习生1西娅（第3部分），第5部分为三人全员 |
| 客座模特 | 博士（第2部分愤怒、第4部分两束光） |
| 画家 | 算盘宝（先看脸、先看结果）、果蝇研究员（先怀疑身体与原理） |
| 评审团 | X1·X2·X3（相似度·原理·自然度） |
| 讲解 | 博士 |

模特均为20多岁的成年研究员（博士为成年男性）。原理练习使用研究室服装。

## 结构
| 部分 | 页面 | 内容 |
|---|---|---|
| 目录 | `index.html` | 三行摘要、阅读顺序与时间、篇目列表、整体流程、登场人物、原理与出处 |
| 第1部分 | `01_body_mood.html` | 只看剪影能读出的心情、头·颈·肩三条线、颈部活动范围（身体 + 颈）、步伐（步幅 = 身高 × (0.35 + 0.15 × 心情)） |
| 第2部分 | `02_six_emotions.html` | 眉毛·嘴两条轴，愤怒的两个层级，惊讶的眼白（1 − r²），明亮的发呆与暗淡的发呆 |
| 第3部分 | `03_eyes.html` | 按角度的眼宽（cos），球面上的瞳孔，眼睑层级与闭眼曲线，各种心情的眼睛 |
| 第4部分 | `04_light_mood.html` | 光的方向（强度 × cos），两束光的明·中·暗，逆光·轮廓光·反光板，心情触感 |
| 第5部分 | `05_ai_vfx.html` | 表情文本六块拼图，只遮住脸重绘（面积比例），表情数值混合（加权和），按画风的夸张倍数 |
| 第6部分 | `06_failure_lab.html` | 诊断步骤 + 表情画八种失败 + 表情词语改变年龄的现象 |
| 第7部分 | `practice/index.html` | 实战练习场：舞台·表情工坊·灯光室·诊断台 |

第1–7部每部各有两个**提示词练习题**（亲手写并逐步拼接的提示词、预期结果图、检查表、常见错误）。预期结果图14张的请求文档：`docs/image_requests_drill/`（14张全部已纳入）。对第一轮效果较弱的6张，已重新请求（`docs/image_requests_retry/`），页面上并列展示第一轮与第二轮的结果以及修改后的提示词。

第1–6部末尾有**亲手制作**的环节。包括生成本页图片的提示词（A）、去掉原理或改动后的对比句子（B）、结果检查表，以及参考图（`assets/refs/`）的下载。

所有实验都无需外部库即可运行，即使没有图片文件，页面也已完整。

## 图
- 33张图（封面8张 + 正文17张 + 失败案例8张）由Genspark生成。请求文档：`docs/image_requests/`（保存名为`checklist.csv`）。
- 对比图（B结果）12张的请求文档：`docs/image_requests_make/` —— 获取第1包后再进行。
- 已纳入正文用的33张图和对比用的11张图（2026-11-23）。第5部“重新绘制脸部”的B结果，改由第6部的f8图代为展示。
- 图片按原始分辨率原样嵌入（封面为1920×1080无损WebP）。若缩小像素艺术封面，像素会糊掉。
- 更换图片时，请放入`assets/img/{名称}.webp`，然后重新运行`python3 build/build.py`；封面还需运行`python3 build/make_og.py`。
- 封面为16位RPG风像素艺术，正文为动漫风（仅第5部第4步为你的画风）。写实风是对角色进行cosplay的虚构成人模特。

## 原理与出处
第1–4部的原理参考了林晃（Go office）、九分くりん《キャラの気持ちの描き方 — 表情・感情の表と裏を描き分けよう》p.11–70。公式与技法的出处（兰伯特余弦定律、混合形状、RePaint 2022、潜在扩散模型2022等）见各页页脚。

## 构建与检查
```
python3 build/build.py           # 페이지 + panels.js
python3 build/check_numbers.py   # 본문 숫자 검산
python3 build/make_og.py         # 공유 미리보기
python3 build/check_pages.py     # 390px·1280px 가로 넘침·콘솔 오류·깨진 실험 (로컬 서버 8765)
python3 build/check_missions.py  # 연습장 미션 판정 (로컬 서버 8765)
python3 build/make_requests.py && python3 build/make_requests_make.py   # 그림 요청문
```
写作方针：`docs/WRITING_POLICY.md` · 角色检查：`docs/persona_review.md`

撰文 安相善（M-Robo 公司 CEO）· [作者简介](https://adminmrobo.github.io/who_am_i/who_am_i.html)
角色名称、设定与图片未经版权所有者安相善许可，不得使用。

---

<a id="ja"></a>

# 描く研究室01 · 気分編

> Same Face, Different Mind — recognize mood from the body even without the face; learn the six emotions (喜怒哀楽 plus 驚 and 虚), eyes drawn on a sphere, and light and shadow that add mood through experiments; then carry it into AI expression sentences, masked regions, and VFX expression values.

**Site:** https://adminmrobo.github.io/drawing_lab_01/index.ja.html
**Previous series:** [Character Drawing Lab, Structure First](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) · [Drawing Lab 01 Structure First · Wardrobe Edition](https://adminmrobo.github.io/structure_first_drawing_lab_01/)

## Language

This series can be viewed in the original Korean and six foreign-language editions.

- How to choose: pick from the 🌐 language selector in the top menu, or from the 🌐 banner at the bottom right. The chosen language is remembered in the browser.
- Auto switch: when you first enter a Korean page, if the browser language is a supported language, it moves to that language edition. If you enter through a translation address, it opens as is.
- Adding `?lang=en` like this to the end of the address opens that language directly.
- Language edition files are named in the form `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | Open directly |
|---|---|---|
| 한국어 | `index.html` | [Open](https://adminmrobo.github.io/drawing_lab_01/index.html) |
| English | `index.en.html` | [Open](https://adminmrobo.github.io/drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [Open](https://adminmrobo.github.io/drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [Open](https://adminmrobo.github.io/drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Open](https://adminmrobo.github.io/drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [Open](https://adminmrobo.github.io/drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Open](https://adminmrobo.github.io/drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## Characters
| Role | Character |
|---|---|
| Model | Assistant Haru (Parts 1 and 4), Intern 2 Moa (Part 2), Intern 1 Sia (Part 3), all three in Part 5 |
| Guest model | Dr. (Part 2 anger, Part 4 two lights) |
| Painters | Abacus Bot (rushes to face and result), Fruit Fly Researcher (doubts body and principle) |
| Panel | X1·X2·X3 (likeness · principle · naturalness) |
| Commentary | 博士 |

All models are adult researchers in their 20s (Dr. is an adult man). Principle practice uses lab outfits.

## Structure
| Part | Page | What it covers |
|---|---|---|
| Index | `index.html` | Three-line summary, reading order and time, part list, overall flow, characters, principles and sources |
| Part 1 | `01_body_mood.html` | Mood read from the silhouette, three lines of head, neck, and shoulders, range of the neck (body + neck), steps (stride = height × (0.35 + 0.15 × mood)) |
| Part 2 | `02_six_emotions.html` | Two axes of brows and mouth, two stages of anger, whites of the eyes (1 − r²), bright and dark blankness |
| Part 3 | `03_eyes.html` | Eye width by angle (cos), pupils on the sphere, eyelid stages and closed-eye curve, eyes by mood |
| Part 4 | `04_light_mood.html` | Direction of light (intensity × cos), bright/mid/dark from two lights, backlight · rim light · reflector, mood touch |
| Part 5 | `05_ai_vfx.html` | Six pieces of expression sentence, redrawing by masking only the face (area ratio), blending expression values (weighted sum), exaggeration multiplier by art style |
| Part 6 | `06_failure_lab.html` | Diagnosis order + eight facial-drawing failures + the phenomenon of expression words changing age |
| Part 7 | `practice/index.html` | Practice room: stage · expression workshop · light room · diagnosis desk |

第1〜7部には、各部に2つずつ**プロンプト練習課題**（自分で書いて繋げる段階的プロンプト、予想結果の図、確認表、よくある間違い）があります。予想結果の図14枚の依頼文は `docs/image_requests_drill/` にあり、14枚すべて反映しています。1回目の出来が弱かった6枚は作り直し（`docs/image_requests_retry/`）、ページに1回目・2回目の結果と直したプロンプトを並べて置いています。

第1〜6部の終わりには**プロンプトで自分で作ってみる**があります。このページの図を作るプロンプト（A）と、原理を抜いたり変えたりした比較文（B）、結果の確認表、参考図（`assets/refs/`）のダウンロードを載せています。

すべての実験は外部ライブラリなしで動き、図のファイルがなくてもページは完成した状態です。

## 図
- 図33枚（表紙8＋本文17＋失敗8）はGensparkで作ります。依頼文は `docs/image_requests/` にあります（保存名は `checklist.csv`）。
- 比較図（Bの結果）12枚の依頼文は `docs/image_requests_make/` にあります。パック1を受け取ってから進めてください。
- 本文用33枚と比較用11枚を反映しました（2026-11-23）。第5部「顔の描き直し」のBの結果は、第6部のf8の図で代わりに示しています。
- 図は原寸のまま入れます（表紙は1920×1080の無劣化WebP）。ドット絵の表紙を縮小するとピクセルが崩れます。
- 図を差し替えるときは `assets/img/{名前}.webp` に入れ、`python3 build/build.py`、表紙は `python3 build/make_og.py` まで実行し直してください。
- 表紙は16bit RPG風のドット絵、本文はアニメ風（第5部の4段階目だけ君の画風）です。実写風はキャラをコスプレした架空の成人モデルです。

## Principles and sources
1〜4部の原理は林晃（Go office）・九分くりん『キャラの気持ちの描き方 — 表情・感情の表と裏を描き分けよう』p.11〜70を参考にしました。数式や技法の出典（ランバート余弦則、ブレンドシェイプ、RePaint 2022、潜在拡散モデル 2022 など）は各ページの末尾にあります。

## ビルドと点検
```
python3 build/build.py           # 페이지 + panels.js
python3 build/check_numbers.py   # 본문 숫자 검산
python3 build/make_og.py         # 공유 미리보기
python3 build/check_pages.py     # 390px·1280px 가로 넘침·콘솔 오류·깨진 실험 (로컬 서버 8765)
python3 build/check_missions.py  # 연습장 미션 판정 (로컬 서버 8765)
python3 build/make_requests.py && python3 build/make_requests_make.py   # 그림 요청문
```
執筆方針：`docs/WRITING_POLICY.md` · ペルソナ検査：`docs/persona_review.md`

文 · 安尚宣（(株)M-Robo 代表） · [著者紹介](https://adminmrobo.github.io/who_am_i/who_am_i.html)
キャラクターの名前・設定・図は、著作権者である安尚宣の許可なく使用できません。

---

<a id="uz"></a>

# Chizish laboratoriyasi 01 · Kayfiyat bo‘limi

> Bir xil yuz, boshqa-boshqa his — yuz ko‘rinmasa ham o‘qiladigan tana kayfiyati, 喜怒哀楽+驚虚 olti hissiyoti, to‘p ustiga chiziladigan ko‘z, kayfiyatni kuchaytiradigan yorug‘lik va soya — tajribalar orqali o‘rganiladi, AI yuz matni, qoplangan soha va VFX yuz qiymatlariga o‘tkaziladi.

**Sayt:** https://adminmrobo.github.io/drawing_lab_01/index.uz.html
**Oldingi seriya:** [Tuzilmani avval ko‘rib chizish laboratoriyasi](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) · [Tuzilmani avval chizish laboratoriyasi 01 · Kiyim javoni](https://adminmrobo.github.io/structure_first_drawing_lab_01/)

## Til

Bu seriya koreys asl nusxasi va 6 ta chet el tilida ko‘rilishi mumkin.

- Tanlash: sahifa tepasidagi menyudagi 🌐 til tanlovchi yoki pastki o‘ngdagi 🌐 banner orqali tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o‘tish: koreys sahifasiga birinchi kirganingizda brauzer tili qo‘llab-quvvatlanadigan bo‘lsa, o‘sha til versiyasiga o‘tiladi. Tarjima manziliga to‘g‘ridan-to‘g‘ri kirsangiz, shu holatda ochiladi.
- Manzil oxiriga `?lang=en` kabi qo‘shsangiz, o‘sha tilda darhol ochiladi.
- Til fayli `nom.tilkodi.html` ko‘rinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ochish |
|---|---|---|
| 한국어 | `index.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_01/index.html) |
| English | `index.en.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## Qahramonlar
| Rol | Qahramon |
|---|---|
| Model | Yordamchi Haru (1 va 4-bo‘lim), stajyor 2 Moa (2-bo‘lim), stajyor 1 Sia (3-bo‘lim), 5-bo‘limda uchalasi |
| Mehmon model | Doktor (2-bo‘lim g‘azab, 4-bo‘lim ikki yorug‘lik) |
| Rassomlar | Hisobchi-bot (yuz va natijadan shoshiladi), Meva pashshasi tadqiqotchisi (tana va qonundan shubhalanadi) |
| Ekspertlar | X1·X2·X3 (o‘xshashlik · qonun · tabiiylik) |
| Sharhlovchi | Doktor |

Modellar — hammasi 20 yoshli kattalar tadqiqotchilari (doktor — katta yoshli erkak). Qonun mashqlari laboratoriya kiyimlarida bajariladi.

## Tuzilishi
| Bo‘lim | Sahifa | Nimalar yoritiladi |
|---|---|---|
| Mundarija | `index.html` | Uch qatorli xulosa, o‘qish tartibi va vaqt, bo‘limlar ro‘yxati, umumiy oqim, qahramonlar, asos va manbalar |
| 1-bo‘lim | `01_body_mood.html` | Siluet orqali o‘qiladigan kayfiyat, bosh-bo‘yin-yelka uchta chizig‘i, bo‘yin doirasi (tana + bo‘yin), qadam (qadam uzunligi = bo‘y × (0.35 + 0.15 × kayfiyat)) |
| 2-bo‘lim | `02_six_emotions.html` | Qosh-og‘iz ikki o‘qi, g‘azabning ikki darajasi, hayratdagi oq qism (1 − r²), yorqin va qorong‘i hayron qarash |
| 3-bo‘lim | `03_eyes.html` | Burchakka ko‘ra ko‘z kengligi (cos), sharning ustidagi qorachiq, qovoq bosqichlari va yopiq ko‘z egri chizig‘i, kayfiyatga qarab ko‘z |
| 4-bo‘lim | `04_light_mood.html` | Yorug‘lik yo‘nalishi (kuch × cos), ikki yorug‘lik — yorqin, o‘rta va soya, qarama-qarshi yorug‘lik, chekka yorug‘lik va aks ettiruvchi ekran, kayfiyat teguvi |
| 5-bo‘lim | `05_ai_vfx.html` | Yuz ifodasi matnining olti bo‘lagi, faqat yuzni niqoblab qayta chizish (yuz maydoni nisbati), yuz qiymatlarini aralashtirish (og‘irlikli yig‘indi), uslub bo‘yicha ortiqcha ta’kid ko‘paytmasi |
| 6-bo‘lim | `06_failure_lab.html` | Tashxis tartibi + yuz chizmasining 8 ta xatosi + yuz so‘zi yoshni o‘zgartiradigan hodisa |
| 7-bo‘lim | `practice/index.html` | Amaliy mashg‘ulot xonasi: sahna, yuz ustaxonasi, yorug‘lik xonasi, tashxis stoli |

Har bir qism uchun ikkita **promptni mashq qilish vazifasi** bor: bosqichma-bosqich oʻzingiz yozib, bir-biriga ulaydigan promptlar, kutilgan natija rasmi, tekshiruv jadvali va odatiy xatolar. Kutilgan natija rasmlarining 14 ta soʻrov matni: `docs/image_requests_drill/` (14 tasi ham aks ettirilgan). Birinchi urinishda sust chiqqan 6 ta rasm qayta soʻralgan (`docs/image_requests_retry/`), sahifada birinchi va ikkinchi natijalar hamda tuzatilgan promptlar yonma-yon qoʻyilgan.

1–6-qismlar oxirida **promptlar bilan oʻzingiz yasab koʻring** boʻlimi bor: bu sahifa rasmini yasash prompti (A), prinsipi olib tashlangan yoki oʻzgartirilgan taqqoslash matni (B), natija tekshiruv jadvali va koʻrsatma rasmlari (`assets/refs/`) yuklab olish havolasi berilgan.

Barcha tajribalar tashqi kutubxonasiz ishlaydi va rasm fayllari boʻlmasa ham sahifa toʻliq holda tayyor.

## Rasm
- 33 ta rasm (muqova 8 + matn ichidagi 17 + muvaffaqiyatsiz 8) Genspark orqali yasaladi. Soʻrov matnlari: `docs/image_requests/` (saqlash nomi `checklist.csv`).
- Taqqoslash rasmlari (B natijasi) uchun 12 ta soʻrov matni: `docs/image_requests_make/` — 1-toʻplamni olgach bajariladi.
- Matn uchun 33 ta va taqqoslash uchun 11 ta rasm aks ettirildi (2026-11-23). 5-qismdagi «yuzni qayta chizish»ning B natijasi oʻrniga 6-qismdagi f8 rasmi koʻrsatiladi.
- Rasmlar asl oʻlchamida (aniqligini yoʻqotmasdan, 1920×1080 WebP) joylanadi. Piksel-art muqovani kichraytirsangiz piksellar xiralashadi.
- Rasmni almashtirish uchun uni `assets/img/{nom}.webp` nomi bilan joylang, soʻng `python3 build/build.py`, muqova uchun `python3 build/make_og.py` ni qayta ishga tushiring.
- Muqova 16-bitli RPG uslubidagi piksel-art, matn esa anime uslubida (5-qismning 4-bosqichi sizning uslubingizda). Realistik uslub — qahramonlar kostyumida koʻrsatilgan xayoliy katta yoshli model.

## Prinsiplar va manbalar
1–4-qismlardagi prinsiplar 林晃 (Go office) va 九分くりん «キャラの気持ちの描き方 — 表情・感情の表と裏を描き分けよう» kitobining 11–70-betlariga asoslangan. Formulalar va usullarning manbalari (Lambert kosinus qonuni, blendshape, 2022-yildagi RePaint, 2022-yildagi latent diffuziya modeli va boshqalar) har bir sahifa pastki qismida.

## Yigʻish va tekshiruv
```
python3 build/build.py           # 페이지 + panels.js
python3 build/check_numbers.py   # 본문 숫자 검산
python3 build/make_og.py         # 공유 미리보기
python3 build/check_pages.py     # 390px·1280px 가로 넘침·콘솔 오류·깨진 실험 (로컬 서버 8765)
python3 build/check_missions.py  # 연습장 미션 판정 (로컬 서버 8765)
python3 build/make_requests.py && python3 build/make_requests_make.py   # 그림 요청문
```
Yozish tamoyillari: `docs/WRITING_POLICY.md` · Persona tekshiruvi: `docs/persona_review.md`

Muallif: Ahn Sangsun (M-Robo kompaniyasi rahbari) · [Muallif haqida](https://adminmrobo.github.io/who_am_i/who_am_i.html)
Qahramonlarning ismlari, sozlamalari va rasmlari muallif Ahn Sangsunning roziligisiz ishlatilishi mumkin emas.

---

<a id="ru"></a>

# Лаборатория рисования 01 · Часть о настроении

> Одно лицо, разные чувства — узнаваемое настроение по телу даже без лица, шесть эмоций (喜怒哀楽+驚虚), глаза на шаре, свет и тень, усиливающие настроение, — изучаем через опыты и переносим в AI-фразы для выражений, области перекрытия и значения выражений для VFX.

**Сайт:** https://adminmrobo.github.io/drawing_lab_01/index.ru.html
**Предыдущая серия:** [Лаборатория рисования персонажей со строения](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) · [Лаборатория рисования со строения 01 · Часть о гардеробе](https://adminmrobo.github.io/structure_first_drawing_lab_01/)

## Язык

Эта серия доступна на корейском (оригинал) и ещё на шести языках.

- Как выбрать: в верхнем меню выберите язык в поле 🌐 или нажмите баннер 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автопереход: при первом открытии корейской страницы, если язык браузера поддерживается, страница откроется на этом языке. Адрес переводной версии открывается сразу.
- Чтобы открыть сразу на языке, добавьте к адресу `?lang=en` и т. п.
- Имя файла языковой версии имеет вид `имя.код-языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_01/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## Персонажи
| Роль | Персонаж |
|---|---|
| Модель | Ассистент Хару (части 1 и 4), стажёр 2 Моа (часть 2), стажёр 1 Сия (часть 3), часть 5 — все три |
| Гость-модель | Доктор (часть 2, гнев; часть 4, два источника света) |
| Художники | АбаБот (спешит с лицом и результатом), Исследователь-дрозофила (сомневается в теле и принципах) |
| Жюри | X1·X2·X3 (сходство · принцип · естественность) |
| Комментарии | Доктор |

Все модели — взрослые научные сотрудники 20 лет (Доктор — взрослый мужчина). Практика принципов проходит в лабораторной одежде.

## Состав
| Часть | Страница | Что рассматривается |
|---|---|---|
| Оглавление | `index.html` | Три строки коротко, порядок чтения и время, список частей, общий ход, персонажи, принципы и источники |
| Часть 1 | `01_body_mood.html` | Настроение, читаемое по силуэту, три линии головы, шеи и плеч, диапазон шеи (тело + шея), шаг (длина шага = рост × (0,35 + 0,15 × настроение)) |
| Часть 2 | `02_six_emotions.html` | Две оси бровей и рта, два уровня гнева, белки при удивлении (1 − r²), светлое и тёмное оцепенение |
| Часть 3 | `03_eyes.html` | Ширина глаза по углу (cos), зрачок на шаре, ступени век и линия закрытых глаз, глаза по настроению |
| Часть 4 | `04_light_mood.html` | Направление света (сила × cos), светлый, средний и тёмный тон при двух источниках, контровой свет, кромочный свет и отражатель, касания настроения |
| Часть 5 | `05_ai_vfx.html` | Шесть кусочков фразы о выражении, перерисовка закрытой области (по доле площади), смешивание значений выражения (взвешенная сумма), коэффициент преувеличения по стилю |
| Часть 6 | `06_failure_lab.html` | Порядок диагностики + 8 ошибок рисунка выражения + явление, когда слова о выражении меняют возраст |
| Часть 7 | `practice/index.html` | Практическая лаборатория: сцена, мастерская выражений, световая комната, диагностический стол |

В главах 1–7 к каждой главе есть два **упражнения на промпты** (пошаговые промпты, которые вы пишете и дописываете сами, картинки ожидаемого результата, таблица проверки и типичные ошибки). Запросы на 14 картинок ожидаемого результата: `docs/image_requests_drill/` (учтены все 14). Шесть картинок, где первая попытка вышла слабой, перезапрошены (`docs/image_requests_retry/`), и на странице первый и второй результаты с исправленным промптом показаны рядом.

В конце глав 1–6 есть **практика: сделайте сами по промпту**. Здесь промпт (A), которым создаётся картинка этой страницы, сравнительная формулировка (B) без принципа или с изменённым принципом, таблица проверки результата и загрузка опорных картинок (`assets/refs/`).

Все эксперименты работают без внешних библиотек, и страница полностью готова даже без файлов картинок.

## Рисунок
- 33 картинки (обложки 8 + основной текст 17 + неудачные 8) создаются в Genspark. Запросы: `docs/image_requests/` (сохраняйте под именем `checklist.csv`).
- 12 картинок для сравнения (результат B) — запросы в `docs/image_requests_make/`. Приступайте, получив пакет 1.
- Учтены 33 картинки для основного текста и 11 для сравнения (2026-11-23). Результат B для переделки лица в главе 5 показан вместо этого картинкой f8 из главы 6.
- Картинки вставляются в исходном разрешении (обложка 1920×1080 в WebP без потерь). Если уменьшить пиксельную обложку, пиксели размоются.
- Чтобы заменить картинку, положите файл в `assets/img/{имя}.webp`, затем запустите `python3 build/build.py`, а для обложек ещё `python3 build/make_og.py`.
- Обложки — пиксель-арт в стиле 16-битной RPG, основной текст — аниме-стиль (только шаг 4 главы 5 в вашей манере). Фотореалистичные картинки — вымышленные взрослые модели, одетые в образы персонажей.

## Принципы и источники
Принципы глав 1–4 основаны на книге 林晃 (Go office) и 九分くりん «キャラの気持ちの描き方 — 表情・感情の表と裏を描き分けよう», стр. 11–70. Источники формул и техник (закон косинусов Ламберта, blendshape, RePaint 2022, латентные диффузионные модели 2022 и др.) указаны в нижнем колонтитуле каждой страницы.

## Сборка и проверка
```
python3 build/build.py           # 페이지 + panels.js
python3 build/check_numbers.py   # 본문 숫자 검산
python3 build/make_og.py         # 공유 미리보기
python3 build/check_pages.py     # 390px·1280px 가로 넘침·콘솔 오류·깨진 실험 (로컬 서버 8765)
python3 build/check_missions.py  # 연습장 미션 판정 (로컬 서버 8765)
python3 build/make_requests.py && python3 build/make_requests_make.py   # 그림 요청문
```
Правила написания: `docs/WRITING_POLICY.md` · проверка персонажей: `docs/persona_review.md`

Текст: Ahn Sangsun (генеральный директор M-Robo) · [об авторе](https://adminmrobo.github.io/who_am_i/who_am_i.html)
Имена персонажей, сеттинг и картинки охраняются авторским правом Ahn Sangsun и не могут использоваться без его разрешения.

---

<a id="vi"></a>

# Phòng vẽ 01 · Tập tâm trạng

> Cùng một khuôn mặt, những lòng khác nhau — tâm trạng đọc được qua cơ thể dù không thấy mặt, sáu cảm xúc hỷ nộ ai lạc + kinh hư, mắt vẽ trên quả cầu, ánh sáng và bóng làm tăng tâm trạng. Học bằng thí nghiệm rồi chuyển sang câu biểu cảm AI, vùng che và giá trị biểu cảm VFX.

**Trang web:** https://adminmrobo.github.io/drawing_lab_01/index.vi.html
**Loạt trước:** [Phòng vẽ nhân vật xem cấu trúc trước](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) · [Phòng vẽ 01 xem cấu trúc trước · Tập tủ đồ](https://adminmrobo.github.io/structure_first_drawing_lab_01/)

## Ngôn ngữ

Loạt này có bản gốc tiếng Hàn và 6 bản dịch.

- Cách chọn: chọn trong hộp 🌐 ngôn ngữ ở menu trên cùng, hoặc ở biểu ngữ 🌐 góc dưới bên phải. Ngôn ngữ đã chọn được trình duyệt ghi nhớ.
- Tự chuyển: khi vào trang tiếng Hàn lần đầu, nếu ngôn ngữ trình duyệt được hỗ trợ thì sẽ chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng bản đó.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mãngônngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_01/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## Nhân vật
| Vai trò | Nhân vật |
|---|---|
| Người mẫu | Trợ lý Haru (phần 1·4), thực tập sinh 2 Moa (phần 2), thực tập sinh 1 Sia (phần 3), phần 5 có cả ba |
| Người mẫu khách | Tiến sĩ (phần 2 giận, phần 4 hai nguồn sáng) |
| Họa sĩ | AbaBot (vội vàng từ khuôn mặt và kết quả), Nhà nghiên cứu Ruồi giấm (nghi ngờ từ cơ thể và nguyên lý) |
| Hội đồng | X1·X2·X3 (độ giống·nguyên lý·độ tự nhiên) |
| Giải thích | Tiến sĩ |

Người mẫu đều là người trưởng thành ngoài 20 tuổi (Tiến sĩ là nam giới trưởng thành). Phần thực hành nguyên lý dùng trang phục phòng thí nghiệm.

## Cấu trúc
| Phần | Trang | Nội dung |
|---|---|---|
| Mục lục | `index.html` | Tóm tắt ba dòng, thứ tự đọc và thời gian, danh sách phần, toàn cảnh, nhân vật, nguyên lý và nguồn |
| Phần 1 | `01_body_mood.html` | Tâm trạng đọc được qua hình bóng, ba đường đầu-cổ-vai, phạm vi cổ (thân + cổ), bước đi (độ dài bước = chiều cao × (0.35 + 0.15 × tâm trạng)) |
| Phần 2 | `02_six_emotions.html` | Hai trục lông mày-miệng, hai mức giận, lòng trắng kinh ngạc (1 − r²), thẫn thờ sáng và thẫn thờ tối |
| Phần 3 | `03_eyes.html` | Độ rộng mắt theo góc (cos), con ngươi trên quả cầu, các bậc mi mắt và đường mắt nhắm, mắt theo tâm trạng |
| Phần 4 | `04_light_mood.html` | Hướng sáng (độ mạnh × cos), độ sáng-vừa-tối của hai nguồn sáng, ngược sáng·viền sáng·tấm phản xạ, chạm tâm trạng |
| Phần 5 | `05_ai_vfx.html` | Sáu mảnh câu biểu cảm, vẽ lại chỉ vùng khuất mặt (theo tỷ lệ diện tích), trộn giá trị biểu cảm (tổng có trọng số), hệ số phóng đại theo phong cách họa |
| Phần 6 | `06_failure_lab.html` | Trình tự chẩn đoán + tám lỗi tranh biểu cảm + hiện tượng từ chỉ biểu cảm làm đổi tuổi |
| Phần 7 | `practice/index.html` | Phòng luyện tập thực chiến: sân khấu·xưởng biểu cảm·phòng ánh sáng·bàn chẩn đoán |

Ở các phần 1–7, mỗi phần đều có hai **bài tập luyện prompt**: các prompt từng bước để bạn tự viết và ghép lại, hình ảnh kết quả dự kiến, bảng kiểm tra và những lỗi thường gặp. Yêu cầu tạo 14 hình kết quả dự kiến nằm ở `docs/image_requests_drill/` (đã phản ánh đủ 14 hình). Sáu hình ở lần 1 còn yếu được yêu cầu lại (`docs/image_requests_retry/`), và trang hiển thị song song kết quả lần 1, lần 2 cùng prompt đã sửa.

Cuối các phần 1–6 có phần **tự tay tạo bằng prompt**: prompt (A) để tạo hình minh họa của trang này, câu so sánh (B) đã bỏ hoặc đổi nguyên lý, bảng kiểm tra kết quả, và nơi tải hình tham chiếu (`assets/refs/`).

Mọi thí nghiệm đều chạy không cần thư viện bên ngoài, và trang vẫn hoàn chỉnh ngay cả khi thiếu file hình.

## Hình
- 33 hình (bìa 8 + nội dung 17 + thất bại 8) được tạo bằng Genspark. Yêu cầu: `docs/image_requests/` (lưu tên là `checklist.csv`).
- Yêu cầu tạo 12 hình so sánh (kết quả B) nằm ở `docs/image_requests_make/` — tiến hành sau khi nhận gói 1.
- Đã phản ánh 33 hình cho phần nội dung và 11 hình so sánh (23-11-2026). Kết quả B của phần 5 (vẽ lại khuôn mặt) được thay bằng hình f8 của phần 6.
- Hình được đưa vào đúng độ phân giải gốc (bìa WebP không mất dữ liệu 1920×1080). Thu nhỏ bìa pixel art sẽ làm vỡ điểm ảnh.
- Khi thay hình, đặt vào `assets/img/{tên}.webp` rồi chạy lại `python3 build/build.py`; với bìa, chạy thêm `python3 build/make_og.py`.
- Bìa theo phong cách pixel art RPG 16-bit, phần nội dung theo phong cách anime (chỉ bước 4 của phần 5 là phong cách của bạn). Phong cách người thật là mẫu người lớn hư cấu hóa trang thành nhân vật.

## Nguyên lý và nguồn
Nguyên lý của các phần 1–4 tham khảo 林晃 (Go office) và 九分くりん『キャラの気持ちの描き方 — 表情・感情の表と裏を描き分けよう』 tr. 11–70. Nguồn của các công thức và kỹ thuật (định luật cos Lambert, blendshape, RePaint 2022, mô hình khuếch tán tiềm ẩn 2022, v.v.) nằm ở chân trang của từng phần.

## Xây dựng và kiểm tra
```
python3 build/build.py           # 페이지 + panels.js
python3 build/check_numbers.py   # 본문 숫자 검산
python3 build/make_og.py         # 공유 미리보기
python3 build/check_pages.py     # 390px·1280px 가로 넘침·콘솔 오류·깨진 실험 (로컬 서버 8765)
python3 build/check_missions.py  # 연습장 미션 판정 (로컬 서버 8765)
python3 build/make_requests.py && python3 build/make_requests_make.py   # 그림 요청문
```
Chính sách viết: `docs/WRITING_POLICY.md` · Kiểm tra nhân vật: `docs/persona_review.md`

Văn bản · Ahn Sangsun (Giám đốc điều hành M-Robo) · [Giới thiệu tác giả](https://adminmrobo.github.io/who_am_i/who_am_i.html)
Tên, thiết lập và hình ảnh nhân vật thuộc quyền của tác giả Ahn Sangsun, không được sử dụng nếu không có sự cho phép.

---

<a id="uz"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# Chizish laboratoriyasi 01 · Kayfiyat bo‘limi

> Bir xil yuz, boshqa-boshqa his — yuz ko‘rinmasa ham o‘qiladigan tana kayfiyati, 喜怒哀楽+驚虚 olti hissiyoti, to‘p ustiga chiziladigan ko‘z, kayfiyatni kuchaytiradigan yorug‘lik va soya — tajribalar orqali o‘rganiladi, AI yuz matni, qoplangan soha va VFX yuz qiymatlariga o‘tkaziladi.

**Sayt:** https://adminmrobo.github.io/drawing_lab_01/index.uz.html
**Oldingi seriya:** [Tuzilmani avval ko‘rib chizish laboratoriyasi](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) · [Tuzilmani avval chizish laboratoriyasi 01 · Kiyim javoni](https://adminmrobo.github.io/structure_first_drawing_lab_01/)

## Til

Bu seriya koreys asl nusxasi va 6 ta chet el tilida ko‘rilishi mumkin.

- Tanlash: sahifa tepasidagi menyudagi 🌐 til tanlovchi yoki pastki o‘ngdagi 🌐 banner orqali tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o‘tish: koreys sahifasiga birinchi kirganingizda brauzer tili qo‘llab-quvvatlanadigan bo‘lsa, o‘sha til versiyasiga o‘tiladi. Tarjima manziliga to‘g‘ridan-to‘g‘ri kirsangiz, shu holatda ochiladi.
- Manzil oxiriga `?lang=en` kabi qo‘shsangiz, o‘sha tilda darhol ochiladi.
- Til fayli `nom.tilkodi.html` ko‘rinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ochish |
|---|---|---|
| 한국어 | `index.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_01/index.html) |
| English | `index.en.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## Qahramonlar
| Rol | Qahramon |
|---|---|
| Model | Yordamchi Haru (1 va 4-bo‘lim), stajyor 2 Moa (2-bo‘lim), stajyor 1 Sia (3-bo‘lim), 5-bo‘limda uchalasi |
| Mehmon model | Doktor (2-bo‘lim g‘azab, 4-bo‘lim ikki yorug‘lik) |
| Rassomlar | Hisobchi-bot (yuz va natijadan shoshiladi), Meva pashshasi tadqiqotchisi (tana va qonundan shubhalanadi) |
| Ekspertlar | X1·X2·X3 (o‘xshashlik · qonun · tabiiylik) |
| Sharhlovchi | Doktor |

Modellar — hammasi 20 yoshli kattalar tadqiqotchilari (doktor — katta yoshli erkak). Qonun mashqlari laboratoriya kiyimlarida bajariladi.

## Tuzilishi
| Bo‘lim | Sahifa | Nimalar yoritiladi |
|---|---|---|
| Mundarija | `index.html` | Uch qatorli xulosa, o‘qish tartibi va vaqt, bo‘limlar ro‘yxati, umumiy oqim, qahramonlar, asos va manbalar |
| 1-bo‘lim | `01_body_mood.html` | Siluet orqali o‘qiladigan kayfiyat, bosh-bo‘yin-yelka uchta chizig‘i, bo‘yin doirasi (tana + bo‘yin), qadam (qadam uzunligi = bo‘y × (0.35 + 0.15 × kayfiyat)) |
| 2-bo‘lim | `02_six_emotions.html` | Qosh-og‘iz ikki o‘qi, g‘azabning ikki darajasi, hayratdagi oq qism (1 − r²), yorqin va qorong‘i hayron qarash |
| 3-bo‘lim | `03_eyes.html` | Burchakka ko‘ra ko‘z kengligi (cos), sharning ustidagi qorachiq, qovoq bosqichlari va yopiq ko‘z egri chizig‘i, kayfiyatga qarab ko‘z |
| 4-bo‘lim | `04_light_mood.html` | Yorug‘lik yo‘nalishi (kuch × cos), ikki yorug‘lik — yorqin, o‘rta va soya, qarama-qarshi yorug‘lik, chekka yorug‘lik va aks ettiruvchi ekran, kayfiyat teguvi |
| 5-bo‘lim | `05_ai_vfx.html` | Yuz ifodasi matnining olti bo‘lagi, faqat yuzni niqoblab qayta chizish (yuz maydoni nisbati), yuz qiymatlarini aralashtirish (og‘irlikli yig‘indi), uslub bo‘yicha ortiqcha ta’kid ko‘paytmasi |
| 6-bo‘lim | `06_failure_lab.html` | Tashxis tartibi + yuz chizmasining 8 ta xatosi + yuz so‘zi yoshni o‘zgartiradigan hodisa |
| 7-bo‘lim | `practice/index.html` | Amaliy mashg‘ulot xonasi: sahna, yuz ustaxonasi, yorug‘lik xonasi, tashxis stoli |

Har bir qism uchun ikkita **promptni mashq qilish vazifasi** bor: bosqichma-bosqich oʻzingiz yozib, bir-biriga ulaydigan promptlar, kutilgan natija rasmi, tekshiruv jadvali va odatiy xatolar. Kutilgan natija rasmlarining 14 ta soʻrov matni: `docs/image_requests_drill/` (14 tasi ham aks ettirilgan). Birinchi urinishda sust chiqqan 6 ta rasm qayta soʻralgan (`docs/image_requests_retry/`), sahifada birinchi va ikkinchi natijalar hamda tuzatilgan promptlar yonma-yon qoʻyilgan.

1–6-qismlar oxirida **promptlar bilan oʻzingiz yasab koʻring** boʻlimi bor: bu sahifa rasmini yasash prompti (A), prinsipi olib tashlangan yoki oʻzgartirilgan taqqoslash matni (B), natija tekshiruv jadvali va koʻrsatma rasmlari (`assets/refs/`) yuklab olish havolasi berilgan.

Barcha tajribalar tashqi kutubxonasiz ishlaydi va rasm fayllari boʻlmasa ham sahifa toʻliq holda tayyor.

## Rasm
- 33 ta rasm (muqova 8 + matn ichidagi 17 + muvaffaqiyatsiz 8) Genspark orqali yasaladi. Soʻrov matnlari: `docs/image_requests/` (saqlash nomi `checklist.csv`).
- Taqqoslash rasmlari (B natijasi) uchun 12 ta soʻrov matni: `docs/image_requests_make/` — 1-toʻplamni olgach bajariladi.
- Matn uchun 33 ta va taqqoslash uchun 11 ta rasm aks ettirildi (2026-11-23). 5-qismdagi «yuzni qayta chizish»ning B natijasi oʻrniga 6-qismdagi f8 rasmi koʻrsatiladi.
- Rasmlar asl oʻlchamida (aniqligini yoʻqotmasdan, 1920×1080 WebP) joylanadi. Piksel-art muqovani kichraytirsangiz piksellar xiralashadi.
- Rasmni almashtirish uchun uni `assets/img/{nom}.webp` nomi bilan joylang, soʻng `python3 build/build.py`, muqova uchun `python3 build/make_og.py` ni qayta ishga tushiring.
- Muqova 16-bitli RPG uslubidagi piksel-art, matn esa anime uslubida (5-qismning 4-bosqichi sizning uslubingizda). Realistik uslub — qahramonlar kostyumida koʻrsatilgan xayoliy katta yoshli model.

## Prinsiplar va manbalar
1–4-qismlardagi prinsiplar 林晃 (Go office) va 九分くりん «キャラの気持ちの描き方 — 表情・感情の表と裏を描き分けよう» kitobining 11–70-betlariga asoslangan. Formulalar va usullarning manbalari (Lambert kosinus qonuni, blendshape, 2022-yildagi RePaint, 2022-yildagi latent diffuziya modeli va boshqalar) har bir sahifa pastki qismida.

## Yigʻish va tekshiruv
```
python3 build/build.py           # 페이지 + panels.js
python3 build/check_numbers.py   # 본문 숫자 검산
python3 build/make_og.py         # 공유 미리보기
python3 build/check_pages.py     # 390px·1280px 가로 넘침·콘솔 오류·깨진 실험 (로컬 서버 8765)
python3 build/check_missions.py  # 연습장 미션 판정 (로컬 서버 8765)
python3 build/make_requests.py && python3 build/make_requests_make.py   # 그림 요청문
```
Yozish tamoyillari: `docs/WRITING_POLICY.md` · Persona tekshiruvi: `docs/persona_review.md`

Muallif: Ahn Sangsun (M-Robo kompaniyasi rahbari) · [Muallif haqida](https://adminmrobo.github.io/who_am_i/who_am_i.html)
Qahramonlarning ismlari, sozlamalari va rasmlari muallif Ahn Sangsunning roziligisiz ishlatilishi mumkin emas.

---

<a id="en"></a>

# Drawing lab 01 · Mood edition

> Same Face, Different Heart — learn through experiments the mood read from the body even without the face, the six emotions of joy, anger, sorrow, pleasure with surprise and blankness, eyes drawn on a sphere, and light and shadow that add mood, then carry them into AI expression sentences, occlusion areas, and VFX expression values.

**Site:** https://adminmrobo.github.io/drawing_lab_01/index.en.html
**Earlier series:** [Structure-First Character Drawing Lab](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) · [Structure-First Drawing Lab 01 · Wardrobe edition](https://adminmrobo.github.io/structure_first_drawing_lab_01/)

## Language

This series can be viewed in the Korean original and six foreign-language editions.

- How to choose: pick it from the 🌐 language selector in the top menu, or from the 🌐 banner at the bottom right. The chosen language is remembered by the browser.
- Automatic switching: when you first enter the Korean page, if the browser language is a supported one, it moves to that language edition. If you enter through a translated address, it opens as is.
- Adding `?lang=en` to the end of the address opens that language directly.
- Language edition files are named in the form `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | View directly |
|---|---|---|
| 한국어 | `index.html` | [View directly](https://adminmrobo.github.io/drawing_lab_01/index.html) |
| English | `index.en.html` | [View directly](https://adminmrobo.github.io/drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [View directly](https://adminmrobo.github.io/drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [View directly](https://adminmrobo.github.io/drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View directly](https://adminmrobo.github.io/drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [View directly](https://adminmrobo.github.io/drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View directly](https://adminmrobo.github.io/drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## Cast
| Role | Character |
|---|---|
| Model | Assistant Haru (Parts 1 and 4), intern 2 Moa (Part 2), intern 1 Sia (Part 3), all three in Part 5 |
| Guest model | Doctor (Part 2 anger, Part 4 two lights) |
| Painter | AbaBot (rushes to the face and the result), Fruit Fly Researcher (doubts the body and the principle) |
| Panel | X1·X2·X3 (resemblance, principle, naturalness) |
| Commentary | Doctor |

All models are adult researchers in their 20s (the Doctor is an adult man). Principle practice uses lab outfits.

## Structure
| Part | Page | What it covers |
|---|---|---|
| Contents | `index.html` | Three-line summary, reading order and time, parts list, overall flow, cast, principles and sources |
| Part 1 | `01_body_mood.html` | Mood read from the silhouette, three lines of head, neck, and shoulders, range of the neck (body + neck), steps (stride = height × (0.35 + 0.15 × mood)) |
| Part 2 | `02_six_emotions.html` | Two axes of brows and mouth, two levels of anger, whites of the eyes in surprise (1 − r²), bright and dark blankness |
| Part 3 | `03_eyes.html` | Eye width by angle (cos), pupils on the sphere, lid levels and closed-eye curves, eyes by mood |
| Part 4 | `04_light_mood.html` | Light direction (strength × cos), bright, mid, and dark from two lights, backlight, rim light and reflector, mood touches |
| Part 5 | `05_ai_vfx.html` | Six pieces of an expression sentence, redrawing only the occluded area (area ratio), mixing expression values (weighted sum), exaggeration multiplier by art style |
| Part 6 | `06_failure_lab.html` | Diagnostic order + eight expression-drawing failures + the phenomenon of expression words changing age |
| Part 7 | `practice/index.html` | Practice room: stage, expression workshop, lighting room, diagnosis desk |

Each of Parts 1 through 7 has two **prompt practice exercises**: step-by-step prompts you write and chain together, expected-result images, a checklist, and common mistakes. The request prompts for the 14 expected-result images are in `docs/image_requests_drill/` (all 14 reflected). The six images from the first round that came out weak were requested again (`docs/image_requests_retry/`), and the page shows the first- and second-round results side by side with the revised prompts.

At the end of Parts 1 through 6 there is **Try it yourself with prompts**. It contains prompt (A) that produces this page's image, a comparison sentence (B) with the principle removed or changed, a results checklist, and a link to download the reference images (`assets/refs/`).

Every experiment runs without external libraries, and the page is complete even when the image files are missing.

## Figure
- The 33 images (8 cover + 17 body + 8 failure) are made with Genspark. Request prompts: `docs/image_requests/` (save names go in `checklist.csv`).
- The 12 comparison images (B results) request prompts are in `docs/image_requests_make/`. Proceed after receiving bundle 1.
- The 33 body images and 11 comparison images have been incorporated (2026-11-23). In Part 5's B result for redrawing faces, the Part 6 f8 image is shown instead.
- Images are placed at their original resolution (cover: 1920×1080 lossless WebP). Shrinking the pixel-art cover will blur the pixels.
- To replace an image, place it at `assets/img/{name}.webp` and rerun `python3 build/build.py`; for the cover, run `python3 build/make_og.py` as well.
- The cover is 16-bit RPG-style pixel art; the body is anime style (only the 4th step of Part 5 is in your style). Photorealistic images use fictional adult models cosplaying the characters.

## Principles and Sources
The principles in Parts 1 through 4 draw on Akira Hayashi (Go office) and Kurin Kubun, 『キャラの気持ちの描き方 — 表情・感情の表と裏を描き分けよう』, pp. 11–70. Sources for formulas and techniques (Lambert's cosine law, blendshapes, RePaint 2022, latent diffusion models 2022, etc.) are in each page's footer.

## Build and Checks
```
python3 build/build.py           # 페이지 + panels.js
python3 build/check_numbers.py   # 본문 숫자 검산
python3 build/make_og.py         # 공유 미리보기
python3 build/check_pages.py     # 390px·1280px 가로 넘침·콘솔 오류·깨진 실험 (로컬 서버 8765)
python3 build/check_missions.py  # 연습장 미션 판정 (로컬 서버 8765)
python3 build/make_requests.py && python3 build/make_requests_make.py   # 그림 요청문
```
Writing policy: `docs/WRITING_POLICY.md` · Persona review: `docs/persona_review.md`

Written by Ahn Sangsun (CEO, M-Robo Inc.) · [About the author](https://adminmrobo.github.io/who_am_i/who_am_i.html)
Character names, settings, and images may not be used without permission from the copyright holder, Ahn Sangsun.

---

<a id="zh"></a>

# 绘画研究室 01 · 心情篇

> 同一张脸，不同的心 — 通过实验学习：即使看不到脸，身体也能读出心情；喜怒哀乐+惊虚六种情绪；画在球面上的眼睛；用光影增添心情，并将其转化为AI表情文本、遮挡区域与VFX表情数值。

**网站：** https://adminmrobo.github.io/drawing_lab_01/index.zh.html
**前作系列：** [先看结构的角色绘画研究室](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) · [先看结构的绘画研究室 01 · 衣柜篇](https://adminmrobo.github.io/structure_first_drawing_lab_01/)

## 语言

本系列提供韩语原版及6种外语版本。

- 选择方法：在页面顶部菜单的🌐语言选择框，或右下角🌐横幅中选择。所选语言会记录在浏览器中。
- 自动切换：首次访问韩语页面时，如浏览器语言为支持的语言，会切换到该语言版本。通过翻译版网址访问时直接打开。
- 在网址末尾加上`?lang=en`等即可直接以该语言打开。
- 语言版文件名为`名称.语言代码.html`格式。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_01/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## 登场人物
| 角色 | 人物 |
|---|---|
| 模特 | 助手小春（第1·4部分）、实习生2茉雅（第2部分）、实习生1西娅（第3部分），第5部分为三人全员 |
| 客座模特 | 博士（第2部分愤怒、第4部分两束光） |
| 画家 | 算盘宝（先看脸、先看结果）、果蝇研究员（先怀疑身体与原理） |
| 评审团 | X1·X2·X3（相似度·原理·自然度） |
| 讲解 | 博士 |

模特均为20多岁的成年研究员（博士为成年男性）。原理练习使用研究室服装。

## 结构
| 部分 | 页面 | 内容 |
|---|---|---|
| 目录 | `index.html` | 三行摘要、阅读顺序与时间、篇目列表、整体流程、登场人物、原理与出处 |
| 第1部分 | `01_body_mood.html` | 只看剪影能读出的心情、头·颈·肩三条线、颈部活动范围（身体 + 颈）、步伐（步幅 = 身高 × (0.35 + 0.15 × 心情)） |
| 第2部分 | `02_six_emotions.html` | 眉毛·嘴两条轴，愤怒的两个层级，惊讶的眼白（1 − r²），明亮的发呆与暗淡的发呆 |
| 第3部分 | `03_eyes.html` | 按角度的眼宽（cos），球面上的瞳孔，眼睑层级与闭眼曲线，各种心情的眼睛 |
| 第4部分 | `04_light_mood.html` | 光的方向（强度 × cos），两束光的明·中·暗，逆光·轮廓光·反光板，心情触感 |
| 第5部分 | `05_ai_vfx.html` | 表情文本六块拼图，只遮住脸重绘（面积比例），表情数值混合（加权和），按画风的夸张倍数 |
| 第6部分 | `06_failure_lab.html` | 诊断步骤 + 表情画八种失败 + 表情词语改变年龄的现象 |
| 第7部分 | `practice/index.html` | 实战练习场：舞台·表情工坊·灯光室·诊断台 |

第1–7部每部各有两个**提示词练习题**（亲手写并逐步拼接的提示词、预期结果图、检查表、常见错误）。预期结果图14张的请求文档：`docs/image_requests_drill/`（14张全部已纳入）。对第一轮效果较弱的6张，已重新请求（`docs/image_requests_retry/`），页面上并列展示第一轮与第二轮的结果以及修改后的提示词。

第1–6部末尾有**亲手制作**的环节。包括生成本页图片的提示词（A）、去掉原理或改动后的对比句子（B）、结果检查表，以及参考图（`assets/refs/`）的下载。

所有实验都无需外部库即可运行，即使没有图片文件，页面也已完整。

## 图
- 33张图（封面8张 + 正文17张 + 失败案例8张）由Genspark生成。请求文档：`docs/image_requests/`（保存名为`checklist.csv`）。
- 对比图（B结果）12张的请求文档：`docs/image_requests_make/` —— 获取第1包后再进行。
- 已纳入正文用的33张图和对比用的11张图（2026-11-23）。第5部“重新绘制脸部”的B结果，改由第6部的f8图代为展示。
- 图片按原始分辨率原样嵌入（封面为1920×1080无损WebP）。若缩小像素艺术封面，像素会糊掉。
- 更换图片时，请放入`assets/img/{名称}.webp`，然后重新运行`python3 build/build.py`；封面还需运行`python3 build/make_og.py`。
- 封面为16位RPG风像素艺术，正文为动漫风（仅第5部第4步为你的画风）。写实风是对角色进行cosplay的虚构成人模特。

## 原理与出处
第1–4部的原理参考了林晃（Go office）、九分くりん《キャラの気持ちの描き方 — 表情・感情の表と裏を描き分けよう》p.11–70。公式与技法的出处（兰伯特余弦定律、混合形状、RePaint 2022、潜在扩散模型2022等）见各页页脚。

## 构建与检查
```
python3 build/build.py           # 페이지 + panels.js
python3 build/check_numbers.py   # 본문 숫자 검산
python3 build/make_og.py         # 공유 미리보기
python3 build/check_pages.py     # 390px·1280px 가로 넘침·콘솔 오류·깨진 실험 (로컬 서버 8765)
python3 build/check_missions.py  # 연습장 미션 판정 (로컬 서버 8765)
python3 build/make_requests.py && python3 build/make_requests_make.py   # 그림 요청문
```
写作方针：`docs/WRITING_POLICY.md` · 角色检查：`docs/persona_review.md`

撰文 安相善（M-Robo 公司 CEO）· [作者简介](https://adminmrobo.github.io/who_am_i/who_am_i.html)
角色名称、设定与图片未经版权所有者安相善许可，不得使用。

---

<a id="ja"></a>

# 描く研究室01 · 気分編

> Same Face, Different Mind — recognize mood from the body even without the face; learn the six emotions (喜怒哀楽 plus 驚 and 虚), eyes drawn on a sphere, and light and shadow that add mood through experiments; then carry it into AI expression sentences, masked regions, and VFX expression values.

**Site:** https://adminmrobo.github.io/drawing_lab_01/index.ja.html
**Previous series:** [Character Drawing Lab, Structure First](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) · [Drawing Lab 01 Structure First · Wardrobe Edition](https://adminmrobo.github.io/structure_first_drawing_lab_01/)

## Language

This series can be viewed in the original Korean and six foreign-language editions.

- How to choose: pick from the 🌐 language selector in the top menu, or from the 🌐 banner at the bottom right. The chosen language is remembered in the browser.
- Auto switch: when you first enter a Korean page, if the browser language is a supported language, it moves to that language edition. If you enter through a translation address, it opens as is.
- Adding `?lang=en` like this to the end of the address opens that language directly.
- Language edition files are named in the form `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | Open directly |
|---|---|---|
| 한국어 | `index.html` | [Open](https://adminmrobo.github.io/drawing_lab_01/index.html) |
| English | `index.en.html` | [Open](https://adminmrobo.github.io/drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [Open](https://adminmrobo.github.io/drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [Open](https://adminmrobo.github.io/drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Open](https://adminmrobo.github.io/drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [Open](https://adminmrobo.github.io/drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Open](https://adminmrobo.github.io/drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## Characters
| Role | Character |
|---|---|
| Model | Assistant Haru (Parts 1 and 4), Intern 2 Moa (Part 2), Intern 1 Sia (Part 3), all three in Part 5 |
| Guest model | Dr. (Part 2 anger, Part 4 two lights) |
| Painters | Abacus Bot (rushes to face and result), Fruit Fly Researcher (doubts body and principle) |
| Panel | X1·X2·X3 (likeness · principle · naturalness) |
| Commentary | 博士 |

All models are adult researchers in their 20s (Dr. is an adult man). Principle practice uses lab outfits.

## Structure
| Part | Page | What it covers |
|---|---|---|
| Index | `index.html` | Three-line summary, reading order and time, part list, overall flow, characters, principles and sources |
| Part 1 | `01_body_mood.html` | Mood read from the silhouette, three lines of head, neck, and shoulders, range of the neck (body + neck), steps (stride = height × (0.35 + 0.15 × mood)) |
| Part 2 | `02_six_emotions.html` | Two axes of brows and mouth, two stages of anger, whites of the eyes (1 − r²), bright and dark blankness |
| Part 3 | `03_eyes.html` | Eye width by angle (cos), pupils on the sphere, eyelid stages and closed-eye curve, eyes by mood |
| Part 4 | `04_light_mood.html` | Direction of light (intensity × cos), bright/mid/dark from two lights, backlight · rim light · reflector, mood touch |
| Part 5 | `05_ai_vfx.html` | Six pieces of expression sentence, redrawing by masking only the face (area ratio), blending expression values (weighted sum), exaggeration multiplier by art style |
| Part 6 | `06_failure_lab.html` | Diagnosis order + eight facial-drawing failures + the phenomenon of expression words changing age |
| Part 7 | `practice/index.html` | Practice room: stage · expression workshop · light room · diagnosis desk |

第1〜7部には、各部に2つずつ**プロンプト練習課題**（自分で書いて繋げる段階的プロンプト、予想結果の図、確認表、よくある間違い）があります。予想結果の図14枚の依頼文は `docs/image_requests_drill/` にあり、14枚すべて反映しています。1回目の出来が弱かった6枚は作り直し（`docs/image_requests_retry/`）、ページに1回目・2回目の結果と直したプロンプトを並べて置いています。

第1〜6部の終わりには**プロンプトで自分で作ってみる**があります。このページの図を作るプロンプト（A）と、原理を抜いたり変えたりした比較文（B）、結果の確認表、参考図（`assets/refs/`）のダウンロードを載せています。

すべての実験は外部ライブラリなしで動き、図のファイルがなくてもページは完成した状態です。

## 図
- 図33枚（表紙8＋本文17＋失敗8）はGensparkで作ります。依頼文は `docs/image_requests/` にあります（保存名は `checklist.csv`）。
- 比較図（Bの結果）12枚の依頼文は `docs/image_requests_make/` にあります。パック1を受け取ってから進めてください。
- 本文用33枚と比較用11枚を反映しました（2026-11-23）。第5部「顔の描き直し」のBの結果は、第6部のf8の図で代わりに示しています。
- 図は原寸のまま入れます（表紙は1920×1080の無劣化WebP）。ドット絵の表紙を縮小するとピクセルが崩れます。
- 図を差し替えるときは `assets/img/{名前}.webp` に入れ、`python3 build/build.py`、表紙は `python3 build/make_og.py` まで実行し直してください。
- 表紙は16bit RPG風のドット絵、本文はアニメ風（第5部の4段階目だけ君の画風）です。実写風はキャラをコスプレした架空の成人モデルです。

## Principles and sources
1〜4部の原理は林晃（Go office）・九分くりん『キャラの気持ちの描き方 — 表情・感情の表と裏を描き分けよう』p.11〜70を参考にしました。数式や技法の出典（ランバート余弦則、ブレンドシェイプ、RePaint 2022、潜在拡散モデル 2022 など）は各ページの末尾にあります。

## ビルドと点検
```
python3 build/build.py           # 페이지 + panels.js
python3 build/check_numbers.py   # 본문 숫자 검산
python3 build/make_og.py         # 공유 미리보기
python3 build/check_pages.py     # 390px·1280px 가로 넘침·콘솔 오류·깨진 실험 (로컬 서버 8765)
python3 build/check_missions.py  # 연습장 미션 판정 (로컬 서버 8765)
python3 build/make_requests.py && python3 build/make_requests_make.py   # 그림 요청문
```
執筆方針：`docs/WRITING_POLICY.md` · ペルソナ検査：`docs/persona_review.md`

文 · 安尚宣（(株)M-Robo 代表） · [著者紹介](https://adminmrobo.github.io/who_am_i/who_am_i.html)
キャラクターの名前・設定・図は、著作権者である安尚宣の許可なく使用できません。

---

<a id="uz"></a>

# Chizish laboratoriyasi 01 · Kayfiyat bo‘limi

> Bir xil yuz, boshqa-boshqa his — yuz ko‘rinmasa ham o‘qiladigan tana kayfiyati, 喜怒哀楽+驚虚 olti hissiyoti, to‘p ustiga chiziladigan ko‘z, kayfiyatni kuchaytiradigan yorug‘lik va soya — tajribalar orqali o‘rganiladi, AI yuz matni, qoplangan soha va VFX yuz qiymatlariga o‘tkaziladi.

**Sayt:** https://adminmrobo.github.io/drawing_lab_01/index.uz.html
**Oldingi seriya:** [Tuzilmani avval ko‘rib chizish laboratoriyasi](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) · [Tuzilmani avval chizish laboratoriyasi 01 · Kiyim javoni](https://adminmrobo.github.io/structure_first_drawing_lab_01/)

## Til

Bu seriya koreys asl nusxasi va 6 ta chet el tilida ko‘rilishi mumkin.

- Tanlash: sahifa tepasidagi menyudagi 🌐 til tanlovchi yoki pastki o‘ngdagi 🌐 banner orqali tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o‘tish: koreys sahifasiga birinchi kirganingizda brauzer tili qo‘llab-quvvatlanadigan bo‘lsa, o‘sha til versiyasiga o‘tiladi. Tarjima manziliga to‘g‘ridan-to‘g‘ri kirsangiz, shu holatda ochiladi.
- Manzil oxiriga `?lang=en` kabi qo‘shsangiz, o‘sha tilda darhol ochiladi.
- Til fayli `nom.tilkodi.html` ko‘rinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ochish |
|---|---|---|
| 한국어 | `index.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_01/index.html) |
| English | `index.en.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## Qahramonlar
| Rol | Qahramon |
|---|---|
| Model | Yordamchi Haru (1 va 4-bo‘lim), stajyor 2 Moa (2-bo‘lim), stajyor 1 Sia (3-bo‘lim), 5-bo‘limda uchalasi |
| Mehmon model | Doktor (2-bo‘lim g‘azab, 4-bo‘lim ikki yorug‘lik) |
| Rassomlar | Hisobchi-bot (yuz va natijadan shoshiladi), Meva pashshasi tadqiqotchisi (tana va qonundan shubhalanadi) |
| Ekspertlar | X1·X2·X3 (o‘xshashlik · qonun · tabiiylik) |
| Sharhlovchi | Doktor |

Modellar — hammasi 20 yoshli kattalar tadqiqotchilari (doktor — katta yoshli erkak). Qonun mashqlari laboratoriya kiyimlarida bajariladi.

## Tuzilishi
| Bo‘lim | Sahifa | Nimalar yoritiladi |
|---|---|---|
| Mundarija | `index.html` | Uch qatorli xulosa, o‘qish tartibi va vaqt, bo‘limlar ro‘yxati, umumiy oqim, qahramonlar, asos va manbalar |
| 1-bo‘lim | `01_body_mood.html` | Siluet orqali o‘qiladigan kayfiyat, bosh-bo‘yin-yelka uchta chizig‘i, bo‘yin doirasi (tana + bo‘yin), qadam (qadam uzunligi = bo‘y × (0.35 + 0.15 × kayfiyat)) |
| 2-bo‘lim | `02_six_emotions.html` | Qosh-og‘iz ikki o‘qi, g‘azabning ikki darajasi, hayratdagi oq qism (1 − r²), yorqin va qorong‘i hayron qarash |
| 3-bo‘lim | `03_eyes.html` | Burchakka ko‘ra ko‘z kengligi (cos), sharning ustidagi qorachiq, qovoq bosqichlari va yopiq ko‘z egri chizig‘i, kayfiyatga qarab ko‘z |
| 4-bo‘lim | `04_light_mood.html` | Yorug‘lik yo‘nalishi (kuch × cos), ikki yorug‘lik — yorqin, o‘rta va soya, qarama-qarshi yorug‘lik, chekka yorug‘lik va aks ettiruvchi ekran, kayfiyat teguvi |
| 5-bo‘lim | `05_ai_vfx.html` | Yuz ifodasi matnining olti bo‘lagi, faqat yuzni niqoblab qayta chizish (yuz maydoni nisbati), yuz qiymatlarini aralashtirish (og‘irlikli yig‘indi), uslub bo‘yicha ortiqcha ta’kid ko‘paytmasi |
| 6-bo‘lim | `06_failure_lab.html` | Tashxis tartibi + yuz chizmasining 8 ta xatosi + yuz so‘zi yoshni o‘zgartiradigan hodisa |
| 7-bo‘lim | `practice/index.html` | Amaliy mashg‘ulot xonasi: sahna, yuz ustaxonasi, yorug‘lik xonasi, tashxis stoli |

Har bir qism uchun ikkita **promptni mashq qilish vazifasi** bor: bosqichma-bosqich oʻzingiz yozib, bir-biriga ulaydigan promptlar, kutilgan natija rasmi, tekshiruv jadvali va odatiy xatolar. Kutilgan natija rasmlarining 14 ta soʻrov matni: `docs/image_requests_drill/` (14 tasi ham aks ettirilgan). Birinchi urinishda sust chiqqan 6 ta rasm qayta soʻralgan (`docs/image_requests_retry/`), sahifada birinchi va ikkinchi natijalar hamda tuzatilgan promptlar yonma-yon qoʻyilgan.

1–6-qismlar oxirida **promptlar bilan oʻzingiz yasab koʻring** boʻlimi bor: bu sahifa rasmini yasash prompti (A), prinsipi olib tashlangan yoki oʻzgartirilgan taqqoslash matni (B), natija tekshiruv jadvali va koʻrsatma rasmlari (`assets/refs/`) yuklab olish havolasi berilgan.

Barcha tajribalar tashqi kutubxonasiz ishlaydi va rasm fayllari boʻlmasa ham sahifa toʻliq holda tayyor.

## Rasm
- 33 ta rasm (muqova 8 + matn ichidagi 17 + muvaffaqiyatsiz 8) Genspark orqali yasaladi. Soʻrov matnlari: `docs/image_requests/` (saqlash nomi `checklist.csv`).
- Taqqoslash rasmlari (B natijasi) uchun 12 ta soʻrov matni: `docs/image_requests_make/` — 1-toʻplamni olgach bajariladi.
- Matn uchun 33 ta va taqqoslash uchun 11 ta rasm aks ettirildi (2026-11-23). 5-qismdagi «yuzni qayta chizish»ning B natijasi oʻrniga 6-qismdagi f8 rasmi koʻrsatiladi.
- Rasmlar asl oʻlchamida (aniqligini yoʻqotmasdan, 1920×1080 WebP) joylanadi. Piksel-art muqovani kichraytirsangiz piksellar xiralashadi.
- Rasmni almashtirish uchun uni `assets/img/{nom}.webp` nomi bilan joylang, soʻng `python3 build/build.py`, muqova uchun `python3 build/make_og.py` ni qayta ishga tushiring.
- Muqova 16-bitli RPG uslubidagi piksel-art, matn esa anime uslubida (5-qismning 4-bosqichi sizning uslubingizda). Realistik uslub — qahramonlar kostyumida koʻrsatilgan xayoliy katta yoshli model.

## Prinsiplar va manbalar
1–4-qismlardagi prinsiplar 林晃 (Go office) va 九分くりん «キャラの気持ちの描き方 — 表情・感情の表と裏を描き分けよう» kitobining 11–70-betlariga asoslangan. Formulalar va usullarning manbalari (Lambert kosinus qonuni, blendshape, 2022-yildagi RePaint, 2022-yildagi latent diffuziya modeli va boshqalar) har bir sahifa pastki qismida.

## Yigʻish va tekshiruv
```
python3 build/build.py           # 페이지 + panels.js
python3 build/check_numbers.py   # 본문 숫자 검산
python3 build/make_og.py         # 공유 미리보기
python3 build/check_pages.py     # 390px·1280px 가로 넘침·콘솔 오류·깨진 실험 (로컬 서버 8765)
python3 build/check_missions.py  # 연습장 미션 판정 (로컬 서버 8765)
python3 build/make_requests.py && python3 build/make_requests_make.py   # 그림 요청문
```
Yozish tamoyillari: `docs/WRITING_POLICY.md` · Persona tekshiruvi: `docs/persona_review.md`

Muallif: Ahn Sangsun (M-Robo kompaniyasi rahbari) · [Muallif haqida](https://adminmrobo.github.io/who_am_i/who_am_i.html)
Qahramonlarning ismlari, sozlamalari va rasmlari muallif Ahn Sangsunning roziligisiz ishlatilishi mumkin emas.

---

<a id="ru"></a>

# Лаборатория рисования 01 · Часть о настроении

> Одно лицо, разные чувства — узнаваемое настроение по телу даже без лица, шесть эмоций (喜怒哀楽+驚虚), глаза на шаре, свет и тень, усиливающие настроение, — изучаем через опыты и переносим в AI-фразы для выражений, области перекрытия и значения выражений для VFX.

**Сайт:** https://adminmrobo.github.io/drawing_lab_01/index.ru.html
**Предыдущая серия:** [Лаборатория рисования персонажей со строения](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) · [Лаборатория рисования со строения 01 · Часть о гардеробе](https://adminmrobo.github.io/structure_first_drawing_lab_01/)

## Язык

Эта серия доступна на корейском (оригинал) и ещё на шести языках.

- Как выбрать: в верхнем меню выберите язык в поле 🌐 или нажмите баннер 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автопереход: при первом открытии корейской страницы, если язык браузера поддерживается, страница откроется на этом языке. Адрес переводной версии открывается сразу.
- Чтобы открыть сразу на языке, добавьте к адресу `?lang=en` и т. п.
- Имя файла языковой версии имеет вид `имя.код-языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_01/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## Персонажи
| Роль | Персонаж |
|---|---|
| Модель | Ассистент Хару (части 1 и 4), стажёр 2 Моа (часть 2), стажёр 1 Сия (часть 3), часть 5 — все три |
| Гость-модель | Доктор (часть 2, гнев; часть 4, два источника света) |
| Художники | АбаБот (спешит с лицом и результатом), Исследователь-дрозофила (сомневается в теле и принципах) |
| Жюри | X1·X2·X3 (сходство · принцип · естественность) |
| Комментарии | Доктор |

Все модели — взрослые научные сотрудники 20 лет (Доктор — взрослый мужчина). Практика принципов проходит в лабораторной одежде.

## Состав
| Часть | Страница | Что рассматривается |
|---|---|---|
| Оглавление | `index.html` | Три строки коротко, порядок чтения и время, список частей, общий ход, персонажи, принципы и источники |
| Часть 1 | `01_body_mood.html` | Настроение, читаемое по силуэту, три линии головы, шеи и плеч, диапазон шеи (тело + шея), шаг (длина шага = рост × (0,35 + 0,15 × настроение)) |
| Часть 2 | `02_six_emotions.html` | Две оси бровей и рта, два уровня гнева, белки при удивлении (1 − r²), светлое и тёмное оцепенение |
| Часть 3 | `03_eyes.html` | Ширина глаза по углу (cos), зрачок на шаре, ступени век и линия закрытых глаз, глаза по настроению |
| Часть 4 | `04_light_mood.html` | Направление света (сила × cos), светлый, средний и тёмный тон при двух источниках, контровой свет, кромочный свет и отражатель, касания настроения |
| Часть 5 | `05_ai_vfx.html` | Шесть кусочков фразы о выражении, перерисовка закрытой области (по доле площади), смешивание значений выражения (взвешенная сумма), коэффициент преувеличения по стилю |
| Часть 6 | `06_failure_lab.html` | Порядок диагностики + 8 ошибок рисунка выражения + явление, когда слова о выражении меняют возраст |
| Часть 7 | `practice/index.html` | Практическая лаборатория: сцена, мастерская выражений, световая комната, диагностический стол |

В главах 1–7 к каждой главе есть два **упражнения на промпты** (пошаговые промпты, которые вы пишете и дописываете сами, картинки ожидаемого результата, таблица проверки и типичные ошибки). Запросы на 14 картинок ожидаемого результата: `docs/image_requests_drill/` (учтены все 14). Шесть картинок, где первая попытка вышла слабой, перезапрошены (`docs/image_requests_retry/`), и на странице первый и второй результаты с исправленным промптом показаны рядом.

В конце глав 1–6 есть **практика: сделайте сами по промпту**. Здесь промпт (A), которым создаётся картинка этой страницы, сравнительная формулировка (B) без принципа или с изменённым принципом, таблица проверки результата и загрузка опорных картинок (`assets/refs/`).

Все эксперименты работают без внешних библиотек, и страница полностью готова даже без файлов картинок.

## Рисунок
- 33 картинки (обложки 8 + основной текст 17 + неудачные 8) создаются в Genspark. Запросы: `docs/image_requests/` (сохраняйте под именем `checklist.csv`).
- 12 картинок для сравнения (результат B) — запросы в `docs/image_requests_make/`. Приступайте, получив пакет 1.
- Учтены 33 картинки для основного текста и 11 для сравнения (2026-11-23). Результат B для переделки лица в главе 5 показан вместо этого картинкой f8 из главы 6.
- Картинки вставляются в исходном разрешении (обложка 1920×1080 в WebP без потерь). Если уменьшить пиксельную обложку, пиксели размоются.
- Чтобы заменить картинку, положите файл в `assets/img/{имя}.webp`, затем запустите `python3 build/build.py`, а для обложек ещё `python3 build/make_og.py`.
- Обложки — пиксель-арт в стиле 16-битной RPG, основной текст — аниме-стиль (только шаг 4 главы 5 в вашей манере). Фотореалистичные картинки — вымышленные взрослые модели, одетые в образы персонажей.

## Принципы и источники
Принципы глав 1–4 основаны на книге 林晃 (Go office) и 九分くりん «キャラの気持ちの描き方 — 表情・感情の表と裏を描き分けよう», стр. 11–70. Источники формул и техник (закон косинусов Ламберта, blendshape, RePaint 2022, латентные диффузионные модели 2022 и др.) указаны в нижнем колонтитуле каждой страницы.

## Сборка и проверка
```
python3 build/build.py           # 페이지 + panels.js
python3 build/check_numbers.py   # 본문 숫자 검산
python3 build/make_og.py         # 공유 미리보기
python3 build/check_pages.py     # 390px·1280px 가로 넘침·콘솔 오류·깨진 실험 (로컬 서버 8765)
python3 build/check_missions.py  # 연습장 미션 판정 (로컬 서버 8765)
python3 build/make_requests.py && python3 build/make_requests_make.py   # 그림 요청문
```
Правила написания: `docs/WRITING_POLICY.md` · проверка персонажей: `docs/persona_review.md`

Текст: Ahn Sangsun (генеральный директор M-Robo) · [об авторе](https://adminmrobo.github.io/who_am_i/who_am_i.html)
Имена персонажей, сеттинг и картинки охраняются авторским правом Ahn Sangsun и не могут использоваться без его разрешения.

---

<a id="vi"></a>

# Phòng vẽ 01 · Tập tâm trạng

> Cùng một khuôn mặt, những lòng khác nhau — tâm trạng đọc được qua cơ thể dù không thấy mặt, sáu cảm xúc hỷ nộ ai lạc + kinh hư, mắt vẽ trên quả cầu, ánh sáng và bóng làm tăng tâm trạng. Học bằng thí nghiệm rồi chuyển sang câu biểu cảm AI, vùng che và giá trị biểu cảm VFX.

**Trang web:** https://adminmrobo.github.io/drawing_lab_01/index.vi.html
**Loạt trước:** [Phòng vẽ nhân vật xem cấu trúc trước](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) · [Phòng vẽ 01 xem cấu trúc trước · Tập tủ đồ](https://adminmrobo.github.io/structure_first_drawing_lab_01/)

## Ngôn ngữ

Loạt này có bản gốc tiếng Hàn và 6 bản dịch.

- Cách chọn: chọn trong hộp 🌐 ngôn ngữ ở menu trên cùng, hoặc ở biểu ngữ 🌐 góc dưới bên phải. Ngôn ngữ đã chọn được trình duyệt ghi nhớ.
- Tự chuyển: khi vào trang tiếng Hàn lần đầu, nếu ngôn ngữ trình duyệt được hỗ trợ thì sẽ chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng bản đó.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mãngônngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_01/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## Nhân vật
| Vai trò | Nhân vật |
|---|---|
| Người mẫu | Trợ lý Haru (phần 1·4), thực tập sinh 2 Moa (phần 2), thực tập sinh 1 Sia (phần 3), phần 5 có cả ba |
| Người mẫu khách | Tiến sĩ (phần 2 giận, phần 4 hai nguồn sáng) |
| Họa sĩ | AbaBot (vội vàng từ khuôn mặt và kết quả), Nhà nghiên cứu Ruồi giấm (nghi ngờ từ cơ thể và nguyên lý) |
| Hội đồng | X1·X2·X3 (độ giống·nguyên lý·độ tự nhiên) |
| Giải thích | Tiến sĩ |

Người mẫu đều là người trưởng thành ngoài 20 tuổi (Tiến sĩ là nam giới trưởng thành). Phần thực hành nguyên lý dùng trang phục phòng thí nghiệm.

## Cấu trúc
| Phần | Trang | Nội dung |
|---|---|---|
| Mục lục | `index.html` | Tóm tắt ba dòng, thứ tự đọc và thời gian, danh sách phần, toàn cảnh, nhân vật, nguyên lý và nguồn |
| Phần 1 | `01_body_mood.html` | Tâm trạng đọc được qua hình bóng, ba đường đầu-cổ-vai, phạm vi cổ (thân + cổ), bước đi (độ dài bước = chiều cao × (0.35 + 0.15 × tâm trạng)) |
| Phần 2 | `02_six_emotions.html` | Hai trục lông mày-miệng, hai mức giận, lòng trắng kinh ngạc (1 − r²), thẫn thờ sáng và thẫn thờ tối |
| Phần 3 | `03_eyes.html` | Độ rộng mắt theo góc (cos), con ngươi trên quả cầu, các bậc mi mắt và đường mắt nhắm, mắt theo tâm trạng |
| Phần 4 | `04_light_mood.html` | Hướng sáng (độ mạnh × cos), độ sáng-vừa-tối của hai nguồn sáng, ngược sáng·viền sáng·tấm phản xạ, chạm tâm trạng |
| Phần 5 | `05_ai_vfx.html` | Sáu mảnh câu biểu cảm, vẽ lại chỉ vùng khuất mặt (theo tỷ lệ diện tích), trộn giá trị biểu cảm (tổng có trọng số), hệ số phóng đại theo phong cách họa |
| Phần 6 | `06_failure_lab.html` | Trình tự chẩn đoán + tám lỗi tranh biểu cảm + hiện tượng từ chỉ biểu cảm làm đổi tuổi |
| Phần 7 | `practice/index.html` | Phòng luyện tập thực chiến: sân khấu·xưởng biểu cảm·phòng ánh sáng·bàn chẩn đoán |

Ở các phần 1–7, mỗi phần đều có hai **bài tập luyện prompt**: các prompt từng bước để bạn tự viết và ghép lại, hình ảnh kết quả dự kiến, bảng kiểm tra và những lỗi thường gặp. Yêu cầu tạo 14 hình kết quả dự kiến nằm ở `docs/image_requests_drill/` (đã phản ánh đủ 14 hình). Sáu hình ở lần 1 còn yếu được yêu cầu lại (`docs/image_requests_retry/`), và trang hiển thị song song kết quả lần 1, lần 2 cùng prompt đã sửa.

Cuối các phần 1–6 có phần **tự tay tạo bằng prompt**: prompt (A) để tạo hình minh họa của trang này, câu so sánh (B) đã bỏ hoặc đổi nguyên lý, bảng kiểm tra kết quả, và nơi tải hình tham chiếu (`assets/refs/`).

Mọi thí nghiệm đều chạy không cần thư viện bên ngoài, và trang vẫn hoàn chỉnh ngay cả khi thiếu file hình.

## Hình
- 33 hình (bìa 8 + nội dung 17 + thất bại 8) được tạo bằng Genspark. Yêu cầu: `docs/image_requests/` (lưu tên là `checklist.csv`).
- Yêu cầu tạo 12 hình so sánh (kết quả B) nằm ở `docs/image_requests_make/` — tiến hành sau khi nhận gói 1.
- Đã phản ánh 33 hình cho phần nội dung và 11 hình so sánh (23-11-2026). Kết quả B của phần 5 (vẽ lại khuôn mặt) được thay bằng hình f8 của phần 6.
- Hình được đưa vào đúng độ phân giải gốc (bìa WebP không mất dữ liệu 1920×1080). Thu nhỏ bìa pixel art sẽ làm vỡ điểm ảnh.
- Khi thay hình, đặt vào `assets/img/{tên}.webp` rồi chạy lại `python3 build/build.py`; với bìa, chạy thêm `python3 build/make_og.py`.
- Bìa theo phong cách pixel art RPG 16-bit, phần nội dung theo phong cách anime (chỉ bước 4 của phần 5 là phong cách của bạn). Phong cách người thật là mẫu người lớn hư cấu hóa trang thành nhân vật.

## Nguyên lý và nguồn
Nguyên lý của các phần 1–4 tham khảo 林晃 (Go office) và 九分くりん『キャラの気持ちの描き方 — 表情・感情の表と裏を描き分けよう』 tr. 11–70. Nguồn của các công thức và kỹ thuật (định luật cos Lambert, blendshape, RePaint 2022, mô hình khuếch tán tiềm ẩn 2022, v.v.) nằm ở chân trang của từng phần.

## Xây dựng và kiểm tra
```
python3 build/build.py           # 페이지 + panels.js
python3 build/check_numbers.py   # 본문 숫자 검산
python3 build/make_og.py         # 공유 미리보기
python3 build/check_pages.py     # 390px·1280px 가로 넘침·콘솔 오류·깨진 실험 (로컬 서버 8765)
python3 build/check_missions.py  # 연습장 미션 판정 (로컬 서버 8765)
python3 build/make_requests.py && python3 build/make_requests_make.py   # 그림 요청문
```
Chính sách viết: `docs/WRITING_POLICY.md` · Kiểm tra nhân vật: `docs/persona_review.md`

Văn bản · Ahn Sangsun (Giám đốc điều hành M-Robo) · [Giới thiệu tác giả](https://adminmrobo.github.io/who_am_i/who_am_i.html)
Tên, thiết lập và hình ảnh nhân vật thuộc quyền của tác giả Ahn Sangsun, không được sử dụng nếu không có sự cho phép.

---

<a id="ru"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# Лаборатория рисования 01 · Часть о настроении

> Одно лицо, разные чувства — узнаваемое настроение по телу даже без лица, шесть эмоций (喜怒哀楽+驚虚), глаза на шаре, свет и тень, усиливающие настроение, — изучаем через опыты и переносим в AI-фразы для выражений, области перекрытия и значения выражений для VFX.

**Сайт:** https://adminmrobo.github.io/drawing_lab_01/index.ru.html
**Предыдущая серия:** [Лаборатория рисования персонажей со строения](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) · [Лаборатория рисования со строения 01 · Часть о гардеробе](https://adminmrobo.github.io/structure_first_drawing_lab_01/)

## Язык

Эта серия доступна на корейском (оригинал) и ещё на шести языках.

- Как выбрать: в верхнем меню выберите язык в поле 🌐 или нажмите баннер 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автопереход: при первом открытии корейской страницы, если язык браузера поддерживается, страница откроется на этом языке. Адрес переводной версии открывается сразу.
- Чтобы открыть сразу на языке, добавьте к адресу `?lang=en` и т. п.
- Имя файла языковой версии имеет вид `имя.код-языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_01/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## Персонажи
| Роль | Персонаж |
|---|---|
| Модель | Ассистент Хару (части 1 и 4), стажёр 2 Моа (часть 2), стажёр 1 Сия (часть 3), часть 5 — все три |
| Гость-модель | Доктор (часть 2, гнев; часть 4, два источника света) |
| Художники | АбаБот (спешит с лицом и результатом), Исследователь-дрозофила (сомневается в теле и принципах) |
| Жюри | X1·X2·X3 (сходство · принцип · естественность) |
| Комментарии | Доктор |

Все модели — взрослые научные сотрудники 20 лет (Доктор — взрослый мужчина). Практика принципов проходит в лабораторной одежде.

## Состав
| Часть | Страница | Что рассматривается |
|---|---|---|
| Оглавление | `index.html` | Три строки коротко, порядок чтения и время, список частей, общий ход, персонажи, принципы и источники |
| Часть 1 | `01_body_mood.html` | Настроение, читаемое по силуэту, три линии головы, шеи и плеч, диапазон шеи (тело + шея), шаг (длина шага = рост × (0,35 + 0,15 × настроение)) |
| Часть 2 | `02_six_emotions.html` | Две оси бровей и рта, два уровня гнева, белки при удивлении (1 − r²), светлое и тёмное оцепенение |
| Часть 3 | `03_eyes.html` | Ширина глаза по углу (cos), зрачок на шаре, ступени век и линия закрытых глаз, глаза по настроению |
| Часть 4 | `04_light_mood.html` | Направление света (сила × cos), светлый, средний и тёмный тон при двух источниках, контровой свет, кромочный свет и отражатель, касания настроения |
| Часть 5 | `05_ai_vfx.html` | Шесть кусочков фразы о выражении, перерисовка закрытой области (по доле площади), смешивание значений выражения (взвешенная сумма), коэффициент преувеличения по стилю |
| Часть 6 | `06_failure_lab.html` | Порядок диагностики + 8 ошибок рисунка выражения + явление, когда слова о выражении меняют возраст |
| Часть 7 | `practice/index.html` | Практическая лаборатория: сцена, мастерская выражений, световая комната, диагностический стол |

В главах 1–7 к каждой главе есть два **упражнения на промпты** (пошаговые промпты, которые вы пишете и дописываете сами, картинки ожидаемого результата, таблица проверки и типичные ошибки). Запросы на 14 картинок ожидаемого результата: `docs/image_requests_drill/` (учтены все 14). Шесть картинок, где первая попытка вышла слабой, перезапрошены (`docs/image_requests_retry/`), и на странице первый и второй результаты с исправленным промптом показаны рядом.

В конце глав 1–6 есть **практика: сделайте сами по промпту**. Здесь промпт (A), которым создаётся картинка этой страницы, сравнительная формулировка (B) без принципа или с изменённым принципом, таблица проверки результата и загрузка опорных картинок (`assets/refs/`).

Все эксперименты работают без внешних библиотек, и страница полностью готова даже без файлов картинок.

## Рисунок
- 33 картинки (обложки 8 + основной текст 17 + неудачные 8) создаются в Genspark. Запросы: `docs/image_requests/` (сохраняйте под именем `checklist.csv`).
- 12 картинок для сравнения (результат B) — запросы в `docs/image_requests_make/`. Приступайте, получив пакет 1.
- Учтены 33 картинки для основного текста и 11 для сравнения (2026-11-23). Результат B для переделки лица в главе 5 показан вместо этого картинкой f8 из главы 6.
- Картинки вставляются в исходном разрешении (обложка 1920×1080 в WebP без потерь). Если уменьшить пиксельную обложку, пиксели размоются.
- Чтобы заменить картинку, положите файл в `assets/img/{имя}.webp`, затем запустите `python3 build/build.py`, а для обложек ещё `python3 build/make_og.py`.
- Обложки — пиксель-арт в стиле 16-битной RPG, основной текст — аниме-стиль (только шаг 4 главы 5 в вашей манере). Фотореалистичные картинки — вымышленные взрослые модели, одетые в образы персонажей.

## Принципы и источники
Принципы глав 1–4 основаны на книге 林晃 (Go office) и 九分くりん «キャラの気持ちの描き方 — 表情・感情の表と裏を描き分けよう», стр. 11–70. Источники формул и техник (закон косинусов Ламберта, blendshape, RePaint 2022, латентные диффузионные модели 2022 и др.) указаны в нижнем колонтитуле каждой страницы.

## Сборка и проверка
```
python3 build/build.py           # 페이지 + panels.js
python3 build/check_numbers.py   # 본문 숫자 검산
python3 build/make_og.py         # 공유 미리보기
python3 build/check_pages.py     # 390px·1280px 가로 넘침·콘솔 오류·깨진 실험 (로컬 서버 8765)
python3 build/check_missions.py  # 연습장 미션 판정 (로컬 서버 8765)
python3 build/make_requests.py && python3 build/make_requests_make.py   # 그림 요청문
```
Правила написания: `docs/WRITING_POLICY.md` · проверка персонажей: `docs/persona_review.md`

Текст: Ahn Sangsun (генеральный директор M-Robo) · [об авторе](https://adminmrobo.github.io/who_am_i/who_am_i.html)
Имена персонажей, сеттинг и картинки охраняются авторским правом Ahn Sangsun и не могут использоваться без его разрешения.

---

<a id="en"></a>

# Drawing lab 01 · Mood edition

> Same Face, Different Heart — learn through experiments the mood read from the body even without the face, the six emotions of joy, anger, sorrow, pleasure with surprise and blankness, eyes drawn on a sphere, and light and shadow that add mood, then carry them into AI expression sentences, occlusion areas, and VFX expression values.

**Site:** https://adminmrobo.github.io/drawing_lab_01/index.en.html
**Earlier series:** [Structure-First Character Drawing Lab](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) · [Structure-First Drawing Lab 01 · Wardrobe edition](https://adminmrobo.github.io/structure_first_drawing_lab_01/)

## Language

This series can be viewed in the Korean original and six foreign-language editions.

- How to choose: pick it from the 🌐 language selector in the top menu, or from the 🌐 banner at the bottom right. The chosen language is remembered by the browser.
- Automatic switching: when you first enter the Korean page, if the browser language is a supported one, it moves to that language edition. If you enter through a translated address, it opens as is.
- Adding `?lang=en` to the end of the address opens that language directly.
- Language edition files are named in the form `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | View directly |
|---|---|---|
| 한국어 | `index.html` | [View directly](https://adminmrobo.github.io/drawing_lab_01/index.html) |
| English | `index.en.html` | [View directly](https://adminmrobo.github.io/drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [View directly](https://adminmrobo.github.io/drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [View directly](https://adminmrobo.github.io/drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View directly](https://adminmrobo.github.io/drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [View directly](https://adminmrobo.github.io/drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View directly](https://adminmrobo.github.io/drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## Cast
| Role | Character |
|---|---|
| Model | Assistant Haru (Parts 1 and 4), intern 2 Moa (Part 2), intern 1 Sia (Part 3), all three in Part 5 |
| Guest model | Doctor (Part 2 anger, Part 4 two lights) |
| Painter | AbaBot (rushes to the face and the result), Fruit Fly Researcher (doubts the body and the principle) |
| Panel | X1·X2·X3 (resemblance, principle, naturalness) |
| Commentary | Doctor |

All models are adult researchers in their 20s (the Doctor is an adult man). Principle practice uses lab outfits.

## Structure
| Part | Page | What it covers |
|---|---|---|
| Contents | `index.html` | Three-line summary, reading order and time, parts list, overall flow, cast, principles and sources |
| Part 1 | `01_body_mood.html` | Mood read from the silhouette, three lines of head, neck, and shoulders, range of the neck (body + neck), steps (stride = height × (0.35 + 0.15 × mood)) |
| Part 2 | `02_six_emotions.html` | Two axes of brows and mouth, two levels of anger, whites of the eyes in surprise (1 − r²), bright and dark blankness |
| Part 3 | `03_eyes.html` | Eye width by angle (cos), pupils on the sphere, lid levels and closed-eye curves, eyes by mood |
| Part 4 | `04_light_mood.html` | Light direction (strength × cos), bright, mid, and dark from two lights, backlight, rim light and reflector, mood touches |
| Part 5 | `05_ai_vfx.html` | Six pieces of an expression sentence, redrawing only the occluded area (area ratio), mixing expression values (weighted sum), exaggeration multiplier by art style |
| Part 6 | `06_failure_lab.html` | Diagnostic order + eight expression-drawing failures + the phenomenon of expression words changing age |
| Part 7 | `practice/index.html` | Practice room: stage, expression workshop, lighting room, diagnosis desk |

Each of Parts 1 through 7 has two **prompt practice exercises**: step-by-step prompts you write and chain together, expected-result images, a checklist, and common mistakes. The request prompts for the 14 expected-result images are in `docs/image_requests_drill/` (all 14 reflected). The six images from the first round that came out weak were requested again (`docs/image_requests_retry/`), and the page shows the first- and second-round results side by side with the revised prompts.

At the end of Parts 1 through 6 there is **Try it yourself with prompts**. It contains prompt (A) that produces this page's image, a comparison sentence (B) with the principle removed or changed, a results checklist, and a link to download the reference images (`assets/refs/`).

Every experiment runs without external libraries, and the page is complete even when the image files are missing.

## Figure
- The 33 images (8 cover + 17 body + 8 failure) are made with Genspark. Request prompts: `docs/image_requests/` (save names go in `checklist.csv`).
- The 12 comparison images (B results) request prompts are in `docs/image_requests_make/`. Proceed after receiving bundle 1.
- The 33 body images and 11 comparison images have been incorporated (2026-11-23). In Part 5's B result for redrawing faces, the Part 6 f8 image is shown instead.
- Images are placed at their original resolution (cover: 1920×1080 lossless WebP). Shrinking the pixel-art cover will blur the pixels.
- To replace an image, place it at `assets/img/{name}.webp` and rerun `python3 build/build.py`; for the cover, run `python3 build/make_og.py` as well.
- The cover is 16-bit RPG-style pixel art; the body is anime style (only the 4th step of Part 5 is in your style). Photorealistic images use fictional adult models cosplaying the characters.

## Principles and Sources
The principles in Parts 1 through 4 draw on Akira Hayashi (Go office) and Kurin Kubun, 『キャラの気持ちの描き方 — 表情・感情の表と裏を描き分けよう』, pp. 11–70. Sources for formulas and techniques (Lambert's cosine law, blendshapes, RePaint 2022, latent diffusion models 2022, etc.) are in each page's footer.

## Build and Checks
```
python3 build/build.py           # 페이지 + panels.js
python3 build/check_numbers.py   # 본문 숫자 검산
python3 build/make_og.py         # 공유 미리보기
python3 build/check_pages.py     # 390px·1280px 가로 넘침·콘솔 오류·깨진 실험 (로컬 서버 8765)
python3 build/check_missions.py  # 연습장 미션 판정 (로컬 서버 8765)
python3 build/make_requests.py && python3 build/make_requests_make.py   # 그림 요청문
```
Writing policy: `docs/WRITING_POLICY.md` · Persona review: `docs/persona_review.md`

Written by Ahn Sangsun (CEO, M-Robo Inc.) · [About the author](https://adminmrobo.github.io/who_am_i/who_am_i.html)
Character names, settings, and images may not be used without permission from the copyright holder, Ahn Sangsun.

---

<a id="zh"></a>

# 绘画研究室 01 · 心情篇

> 同一张脸，不同的心 — 通过实验学习：即使看不到脸，身体也能读出心情；喜怒哀乐+惊虚六种情绪；画在球面上的眼睛；用光影增添心情，并将其转化为AI表情文本、遮挡区域与VFX表情数值。

**网站：** https://adminmrobo.github.io/drawing_lab_01/index.zh.html
**前作系列：** [先看结构的角色绘画研究室](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) · [先看结构的绘画研究室 01 · 衣柜篇](https://adminmrobo.github.io/structure_first_drawing_lab_01/)

## 语言

本系列提供韩语原版及6种外语版本。

- 选择方法：在页面顶部菜单的🌐语言选择框，或右下角🌐横幅中选择。所选语言会记录在浏览器中。
- 自动切换：首次访问韩语页面时，如浏览器语言为支持的语言，会切换到该语言版本。通过翻译版网址访问时直接打开。
- 在网址末尾加上`?lang=en`等即可直接以该语言打开。
- 语言版文件名为`名称.语言代码.html`格式。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_01/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## 登场人物
| 角色 | 人物 |
|---|---|
| 模特 | 助手小春（第1·4部分）、实习生2茉雅（第2部分）、实习生1西娅（第3部分），第5部分为三人全员 |
| 客座模特 | 博士（第2部分愤怒、第4部分两束光） |
| 画家 | 算盘宝（先看脸、先看结果）、果蝇研究员（先怀疑身体与原理） |
| 评审团 | X1·X2·X3（相似度·原理·自然度） |
| 讲解 | 博士 |

模特均为20多岁的成年研究员（博士为成年男性）。原理练习使用研究室服装。

## 结构
| 部分 | 页面 | 内容 |
|---|---|---|
| 目录 | `index.html` | 三行摘要、阅读顺序与时间、篇目列表、整体流程、登场人物、原理与出处 |
| 第1部分 | `01_body_mood.html` | 只看剪影能读出的心情、头·颈·肩三条线、颈部活动范围（身体 + 颈）、步伐（步幅 = 身高 × (0.35 + 0.15 × 心情)） |
| 第2部分 | `02_six_emotions.html` | 眉毛·嘴两条轴，愤怒的两个层级，惊讶的眼白（1 − r²），明亮的发呆与暗淡的发呆 |
| 第3部分 | `03_eyes.html` | 按角度的眼宽（cos），球面上的瞳孔，眼睑层级与闭眼曲线，各种心情的眼睛 |
| 第4部分 | `04_light_mood.html` | 光的方向（强度 × cos），两束光的明·中·暗，逆光·轮廓光·反光板，心情触感 |
| 第5部分 | `05_ai_vfx.html` | 表情文本六块拼图，只遮住脸重绘（面积比例），表情数值混合（加权和），按画风的夸张倍数 |
| 第6部分 | `06_failure_lab.html` | 诊断步骤 + 表情画八种失败 + 表情词语改变年龄的现象 |
| 第7部分 | `practice/index.html` | 实战练习场：舞台·表情工坊·灯光室·诊断台 |

第1–7部每部各有两个**提示词练习题**（亲手写并逐步拼接的提示词、预期结果图、检查表、常见错误）。预期结果图14张的请求文档：`docs/image_requests_drill/`（14张全部已纳入）。对第一轮效果较弱的6张，已重新请求（`docs/image_requests_retry/`），页面上并列展示第一轮与第二轮的结果以及修改后的提示词。

第1–6部末尾有**亲手制作**的环节。包括生成本页图片的提示词（A）、去掉原理或改动后的对比句子（B）、结果检查表，以及参考图（`assets/refs/`）的下载。

所有实验都无需外部库即可运行，即使没有图片文件，页面也已完整。

## 图
- 33张图（封面8张 + 正文17张 + 失败案例8张）由Genspark生成。请求文档：`docs/image_requests/`（保存名为`checklist.csv`）。
- 对比图（B结果）12张的请求文档：`docs/image_requests_make/` —— 获取第1包后再进行。
- 已纳入正文用的33张图和对比用的11张图（2026-11-23）。第5部“重新绘制脸部”的B结果，改由第6部的f8图代为展示。
- 图片按原始分辨率原样嵌入（封面为1920×1080无损WebP）。若缩小像素艺术封面，像素会糊掉。
- 更换图片时，请放入`assets/img/{名称}.webp`，然后重新运行`python3 build/build.py`；封面还需运行`python3 build/make_og.py`。
- 封面为16位RPG风像素艺术，正文为动漫风（仅第5部第4步为你的画风）。写实风是对角色进行cosplay的虚构成人模特。

## 原理与出处
第1–4部的原理参考了林晃（Go office）、九分くりん《キャラの気持ちの描き方 — 表情・感情の表と裏を描き分けよう》p.11–70。公式与技法的出处（兰伯特余弦定律、混合形状、RePaint 2022、潜在扩散模型2022等）见各页页脚。

## 构建与检查
```
python3 build/build.py           # 페이지 + panels.js
python3 build/check_numbers.py   # 본문 숫자 검산
python3 build/make_og.py         # 공유 미리보기
python3 build/check_pages.py     # 390px·1280px 가로 넘침·콘솔 오류·깨진 실험 (로컬 서버 8765)
python3 build/check_missions.py  # 연습장 미션 판정 (로컬 서버 8765)
python3 build/make_requests.py && python3 build/make_requests_make.py   # 그림 요청문
```
写作方针：`docs/WRITING_POLICY.md` · 角色检查：`docs/persona_review.md`

撰文 安相善（M-Robo 公司 CEO）· [作者简介](https://adminmrobo.github.io/who_am_i/who_am_i.html)
角色名称、设定与图片未经版权所有者安相善许可，不得使用。

---

<a id="ja"></a>

# 描く研究室01 · 気分編

> Same Face, Different Mind — recognize mood from the body even without the face; learn the six emotions (喜怒哀楽 plus 驚 and 虚), eyes drawn on a sphere, and light and shadow that add mood through experiments; then carry it into AI expression sentences, masked regions, and VFX expression values.

**Site:** https://adminmrobo.github.io/drawing_lab_01/index.ja.html
**Previous series:** [Character Drawing Lab, Structure First](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) · [Drawing Lab 01 Structure First · Wardrobe Edition](https://adminmrobo.github.io/structure_first_drawing_lab_01/)

## Language

This series can be viewed in the original Korean and six foreign-language editions.

- How to choose: pick from the 🌐 language selector in the top menu, or from the 🌐 banner at the bottom right. The chosen language is remembered in the browser.
- Auto switch: when you first enter a Korean page, if the browser language is a supported language, it moves to that language edition. If you enter through a translation address, it opens as is.
- Adding `?lang=en` like this to the end of the address opens that language directly.
- Language edition files are named in the form `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | Open directly |
|---|---|---|
| 한국어 | `index.html` | [Open](https://adminmrobo.github.io/drawing_lab_01/index.html) |
| English | `index.en.html` | [Open](https://adminmrobo.github.io/drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [Open](https://adminmrobo.github.io/drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [Open](https://adminmrobo.github.io/drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Open](https://adminmrobo.github.io/drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [Open](https://adminmrobo.github.io/drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Open](https://adminmrobo.github.io/drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## Characters
| Role | Character |
|---|---|
| Model | Assistant Haru (Parts 1 and 4), Intern 2 Moa (Part 2), Intern 1 Sia (Part 3), all three in Part 5 |
| Guest model | Dr. (Part 2 anger, Part 4 two lights) |
| Painters | Abacus Bot (rushes to face and result), Fruit Fly Researcher (doubts body and principle) |
| Panel | X1·X2·X3 (likeness · principle · naturalness) |
| Commentary | 博士 |

All models are adult researchers in their 20s (Dr. is an adult man). Principle practice uses lab outfits.

## Structure
| Part | Page | What it covers |
|---|---|---|
| Index | `index.html` | Three-line summary, reading order and time, part list, overall flow, characters, principles and sources |
| Part 1 | `01_body_mood.html` | Mood read from the silhouette, three lines of head, neck, and shoulders, range of the neck (body + neck), steps (stride = height × (0.35 + 0.15 × mood)) |
| Part 2 | `02_six_emotions.html` | Two axes of brows and mouth, two stages of anger, whites of the eyes (1 − r²), bright and dark blankness |
| Part 3 | `03_eyes.html` | Eye width by angle (cos), pupils on the sphere, eyelid stages and closed-eye curve, eyes by mood |
| Part 4 | `04_light_mood.html` | Direction of light (intensity × cos), bright/mid/dark from two lights, backlight · rim light · reflector, mood touch |
| Part 5 | `05_ai_vfx.html` | Six pieces of expression sentence, redrawing by masking only the face (area ratio), blending expression values (weighted sum), exaggeration multiplier by art style |
| Part 6 | `06_failure_lab.html` | Diagnosis order + eight facial-drawing failures + the phenomenon of expression words changing age |
| Part 7 | `practice/index.html` | Practice room: stage · expression workshop · light room · diagnosis desk |

第1〜7部には、各部に2つずつ**プロンプト練習課題**（自分で書いて繋げる段階的プロンプト、予想結果の図、確認表、よくある間違い）があります。予想結果の図14枚の依頼文は `docs/image_requests_drill/` にあり、14枚すべて反映しています。1回目の出来が弱かった6枚は作り直し（`docs/image_requests_retry/`）、ページに1回目・2回目の結果と直したプロンプトを並べて置いています。

第1〜6部の終わりには**プロンプトで自分で作ってみる**があります。このページの図を作るプロンプト（A）と、原理を抜いたり変えたりした比較文（B）、結果の確認表、参考図（`assets/refs/`）のダウンロードを載せています。

すべての実験は外部ライブラリなしで動き、図のファイルがなくてもページは完成した状態です。

## 図
- 図33枚（表紙8＋本文17＋失敗8）はGensparkで作ります。依頼文は `docs/image_requests/` にあります（保存名は `checklist.csv`）。
- 比較図（Bの結果）12枚の依頼文は `docs/image_requests_make/` にあります。パック1を受け取ってから進めてください。
- 本文用33枚と比較用11枚を反映しました（2026-11-23）。第5部「顔の描き直し」のBの結果は、第6部のf8の図で代わりに示しています。
- 図は原寸のまま入れます（表紙は1920×1080の無劣化WebP）。ドット絵の表紙を縮小するとピクセルが崩れます。
- 図を差し替えるときは `assets/img/{名前}.webp` に入れ、`python3 build/build.py`、表紙は `python3 build/make_og.py` まで実行し直してください。
- 表紙は16bit RPG風のドット絵、本文はアニメ風（第5部の4段階目だけ君の画風）です。実写風はキャラをコスプレした架空の成人モデルです。

## Principles and sources
1〜4部の原理は林晃（Go office）・九分くりん『キャラの気持ちの描き方 — 表情・感情の表と裏を描き分けよう』p.11〜70を参考にしました。数式や技法の出典（ランバート余弦則、ブレンドシェイプ、RePaint 2022、潜在拡散モデル 2022 など）は各ページの末尾にあります。

## ビルドと点検
```
python3 build/build.py           # 페이지 + panels.js
python3 build/check_numbers.py   # 본문 숫자 검산
python3 build/make_og.py         # 공유 미리보기
python3 build/check_pages.py     # 390px·1280px 가로 넘침·콘솔 오류·깨진 실험 (로컬 서버 8765)
python3 build/check_missions.py  # 연습장 미션 판정 (로컬 서버 8765)
python3 build/make_requests.py && python3 build/make_requests_make.py   # 그림 요청문
```
執筆方針：`docs/WRITING_POLICY.md` · ペルソナ検査：`docs/persona_review.md`

文 · 安尚宣（(株)M-Robo 代表） · [著者紹介](https://adminmrobo.github.io/who_am_i/who_am_i.html)
キャラクターの名前・設定・図は、著作権者である安尚宣の許可なく使用できません。

---

<a id="uz"></a>

# Chizish laboratoriyasi 01 · Kayfiyat bo‘limi

> Bir xil yuz, boshqa-boshqa his — yuz ko‘rinmasa ham o‘qiladigan tana kayfiyati, 喜怒哀楽+驚虚 olti hissiyoti, to‘p ustiga chiziladigan ko‘z, kayfiyatni kuchaytiradigan yorug‘lik va soya — tajribalar orqali o‘rganiladi, AI yuz matni, qoplangan soha va VFX yuz qiymatlariga o‘tkaziladi.

**Sayt:** https://adminmrobo.github.io/drawing_lab_01/index.uz.html
**Oldingi seriya:** [Tuzilmani avval ko‘rib chizish laboratoriyasi](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) · [Tuzilmani avval chizish laboratoriyasi 01 · Kiyim javoni](https://adminmrobo.github.io/structure_first_drawing_lab_01/)

## Til

Bu seriya koreys asl nusxasi va 6 ta chet el tilida ko‘rilishi mumkin.

- Tanlash: sahifa tepasidagi menyudagi 🌐 til tanlovchi yoki pastki o‘ngdagi 🌐 banner orqali tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o‘tish: koreys sahifasiga birinchi kirganingizda brauzer tili qo‘llab-quvvatlanadigan bo‘lsa, o‘sha til versiyasiga o‘tiladi. Tarjima manziliga to‘g‘ridan-to‘g‘ri kirsangiz, shu holatda ochiladi.
- Manzil oxiriga `?lang=en` kabi qo‘shsangiz, o‘sha tilda darhol ochiladi.
- Til fayli `nom.tilkodi.html` ko‘rinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ochish |
|---|---|---|
| 한국어 | `index.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_01/index.html) |
| English | `index.en.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## Qahramonlar
| Rol | Qahramon |
|---|---|
| Model | Yordamchi Haru (1 va 4-bo‘lim), stajyor 2 Moa (2-bo‘lim), stajyor 1 Sia (3-bo‘lim), 5-bo‘limda uchalasi |
| Mehmon model | Doktor (2-bo‘lim g‘azab, 4-bo‘lim ikki yorug‘lik) |
| Rassomlar | Hisobchi-bot (yuz va natijadan shoshiladi), Meva pashshasi tadqiqotchisi (tana va qonundan shubhalanadi) |
| Ekspertlar | X1·X2·X3 (o‘xshashlik · qonun · tabiiylik) |
| Sharhlovchi | Doktor |

Modellar — hammasi 20 yoshli kattalar tadqiqotchilari (doktor — katta yoshli erkak). Qonun mashqlari laboratoriya kiyimlarida bajariladi.

## Tuzilishi
| Bo‘lim | Sahifa | Nimalar yoritiladi |
|---|---|---|
| Mundarija | `index.html` | Uch qatorli xulosa, o‘qish tartibi va vaqt, bo‘limlar ro‘yxati, umumiy oqim, qahramonlar, asos va manbalar |
| 1-bo‘lim | `01_body_mood.html` | Siluet orqali o‘qiladigan kayfiyat, bosh-bo‘yin-yelka uchta chizig‘i, bo‘yin doirasi (tana + bo‘yin), qadam (qadam uzunligi = bo‘y × (0.35 + 0.15 × kayfiyat)) |
| 2-bo‘lim | `02_six_emotions.html` | Qosh-og‘iz ikki o‘qi, g‘azabning ikki darajasi, hayratdagi oq qism (1 − r²), yorqin va qorong‘i hayron qarash |
| 3-bo‘lim | `03_eyes.html` | Burchakka ko‘ra ko‘z kengligi (cos), sharning ustidagi qorachiq, qovoq bosqichlari va yopiq ko‘z egri chizig‘i, kayfiyatga qarab ko‘z |
| 4-bo‘lim | `04_light_mood.html` | Yorug‘lik yo‘nalishi (kuch × cos), ikki yorug‘lik — yorqin, o‘rta va soya, qarama-qarshi yorug‘lik, chekka yorug‘lik va aks ettiruvchi ekran, kayfiyat teguvi |
| 5-bo‘lim | `05_ai_vfx.html` | Yuz ifodasi matnining olti bo‘lagi, faqat yuzni niqoblab qayta chizish (yuz maydoni nisbati), yuz qiymatlarini aralashtirish (og‘irlikli yig‘indi), uslub bo‘yicha ortiqcha ta’kid ko‘paytmasi |
| 6-bo‘lim | `06_failure_lab.html` | Tashxis tartibi + yuz chizmasining 8 ta xatosi + yuz so‘zi yoshni o‘zgartiradigan hodisa |
| 7-bo‘lim | `practice/index.html` | Amaliy mashg‘ulot xonasi: sahna, yuz ustaxonasi, yorug‘lik xonasi, tashxis stoli |

Har bir qism uchun ikkita **promptni mashq qilish vazifasi** bor: bosqichma-bosqich oʻzingiz yozib, bir-biriga ulaydigan promptlar, kutilgan natija rasmi, tekshiruv jadvali va odatiy xatolar. Kutilgan natija rasmlarining 14 ta soʻrov matni: `docs/image_requests_drill/` (14 tasi ham aks ettirilgan). Birinchi urinishda sust chiqqan 6 ta rasm qayta soʻralgan (`docs/image_requests_retry/`), sahifada birinchi va ikkinchi natijalar hamda tuzatilgan promptlar yonma-yon qoʻyilgan.

1–6-qismlar oxirida **promptlar bilan oʻzingiz yasab koʻring** boʻlimi bor: bu sahifa rasmini yasash prompti (A), prinsipi olib tashlangan yoki oʻzgartirilgan taqqoslash matni (B), natija tekshiruv jadvali va koʻrsatma rasmlari (`assets/refs/`) yuklab olish havolasi berilgan.

Barcha tajribalar tashqi kutubxonasiz ishlaydi va rasm fayllari boʻlmasa ham sahifa toʻliq holda tayyor.

## Rasm
- 33 ta rasm (muqova 8 + matn ichidagi 17 + muvaffaqiyatsiz 8) Genspark orqali yasaladi. Soʻrov matnlari: `docs/image_requests/` (saqlash nomi `checklist.csv`).
- Taqqoslash rasmlari (B natijasi) uchun 12 ta soʻrov matni: `docs/image_requests_make/` — 1-toʻplamni olgach bajariladi.
- Matn uchun 33 ta va taqqoslash uchun 11 ta rasm aks ettirildi (2026-11-23). 5-qismdagi «yuzni qayta chizish»ning B natijasi oʻrniga 6-qismdagi f8 rasmi koʻrsatiladi.
- Rasmlar asl oʻlchamida (aniqligini yoʻqotmasdan, 1920×1080 WebP) joylanadi. Piksel-art muqovani kichraytirsangiz piksellar xiralashadi.
- Rasmni almashtirish uchun uni `assets/img/{nom}.webp` nomi bilan joylang, soʻng `python3 build/build.py`, muqova uchun `python3 build/make_og.py` ni qayta ishga tushiring.
- Muqova 16-bitli RPG uslubidagi piksel-art, matn esa anime uslubida (5-qismning 4-bosqichi sizning uslubingizda). Realistik uslub — qahramonlar kostyumida koʻrsatilgan xayoliy katta yoshli model.

## Prinsiplar va manbalar
1–4-qismlardagi prinsiplar 林晃 (Go office) va 九分くりん «キャラの気持ちの描き方 — 表情・感情の表と裏を描き分けよう» kitobining 11–70-betlariga asoslangan. Formulalar va usullarning manbalari (Lambert kosinus qonuni, blendshape, 2022-yildagi RePaint, 2022-yildagi latent diffuziya modeli va boshqalar) har bir sahifa pastki qismida.

## Yigʻish va tekshiruv
```
python3 build/build.py           # 페이지 + panels.js
python3 build/check_numbers.py   # 본문 숫자 검산
python3 build/make_og.py         # 공유 미리보기
python3 build/check_pages.py     # 390px·1280px 가로 넘침·콘솔 오류·깨진 실험 (로컬 서버 8765)
python3 build/check_missions.py  # 연습장 미션 판정 (로컬 서버 8765)
python3 build/make_requests.py && python3 build/make_requests_make.py   # 그림 요청문
```
Yozish tamoyillari: `docs/WRITING_POLICY.md` · Persona tekshiruvi: `docs/persona_review.md`

Muallif: Ahn Sangsun (M-Robo kompaniyasi rahbari) · [Muallif haqida](https://adminmrobo.github.io/who_am_i/who_am_i.html)
Qahramonlarning ismlari, sozlamalari va rasmlari muallif Ahn Sangsunning roziligisiz ishlatilishi mumkin emas.

---

<a id="ru"></a>

# Лаборатория рисования 01 · Часть о настроении

> Одно лицо, разные чувства — узнаваемое настроение по телу даже без лица, шесть эмоций (喜怒哀楽+驚虚), глаза на шаре, свет и тень, усиливающие настроение, — изучаем через опыты и переносим в AI-фразы для выражений, области перекрытия и значения выражений для VFX.

**Сайт:** https://adminmrobo.github.io/drawing_lab_01/index.ru.html
**Предыдущая серия:** [Лаборатория рисования персонажей со строения](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) · [Лаборатория рисования со строения 01 · Часть о гардеробе](https://adminmrobo.github.io/structure_first_drawing_lab_01/)

## Язык

Эта серия доступна на корейском (оригинал) и ещё на шести языках.

- Как выбрать: в верхнем меню выберите язык в поле 🌐 или нажмите баннер 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автопереход: при первом открытии корейской страницы, если язык браузера поддерживается, страница откроется на этом языке. Адрес переводной версии открывается сразу.
- Чтобы открыть сразу на языке, добавьте к адресу `?lang=en` и т. п.
- Имя файла языковой версии имеет вид `имя.код-языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_01/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## Персонажи
| Роль | Персонаж |
|---|---|
| Модель | Ассистент Хару (части 1 и 4), стажёр 2 Моа (часть 2), стажёр 1 Сия (часть 3), часть 5 — все три |
| Гость-модель | Доктор (часть 2, гнев; часть 4, два источника света) |
| Художники | АбаБот (спешит с лицом и результатом), Исследователь-дрозофила (сомневается в теле и принципах) |
| Жюри | X1·X2·X3 (сходство · принцип · естественность) |
| Комментарии | Доктор |

Все модели — взрослые научные сотрудники 20 лет (Доктор — взрослый мужчина). Практика принципов проходит в лабораторной одежде.

## Состав
| Часть | Страница | Что рассматривается |
|---|---|---|
| Оглавление | `index.html` | Три строки коротко, порядок чтения и время, список частей, общий ход, персонажи, принципы и источники |
| Часть 1 | `01_body_mood.html` | Настроение, читаемое по силуэту, три линии головы, шеи и плеч, диапазон шеи (тело + шея), шаг (длина шага = рост × (0,35 + 0,15 × настроение)) |
| Часть 2 | `02_six_emotions.html` | Две оси бровей и рта, два уровня гнева, белки при удивлении (1 − r²), светлое и тёмное оцепенение |
| Часть 3 | `03_eyes.html` | Ширина глаза по углу (cos), зрачок на шаре, ступени век и линия закрытых глаз, глаза по настроению |
| Часть 4 | `04_light_mood.html` | Направление света (сила × cos), светлый, средний и тёмный тон при двух источниках, контровой свет, кромочный свет и отражатель, касания настроения |
| Часть 5 | `05_ai_vfx.html` | Шесть кусочков фразы о выражении, перерисовка закрытой области (по доле площади), смешивание значений выражения (взвешенная сумма), коэффициент преувеличения по стилю |
| Часть 6 | `06_failure_lab.html` | Порядок диагностики + 8 ошибок рисунка выражения + явление, когда слова о выражении меняют возраст |
| Часть 7 | `practice/index.html` | Практическая лаборатория: сцена, мастерская выражений, световая комната, диагностический стол |

В главах 1–7 к каждой главе есть два **упражнения на промпты** (пошаговые промпты, которые вы пишете и дописываете сами, картинки ожидаемого результата, таблица проверки и типичные ошибки). Запросы на 14 картинок ожидаемого результата: `docs/image_requests_drill/` (учтены все 14). Шесть картинок, где первая попытка вышла слабой, перезапрошены (`docs/image_requests_retry/`), и на странице первый и второй результаты с исправленным промптом показаны рядом.

В конце глав 1–6 есть **практика: сделайте сами по промпту**. Здесь промпт (A), которым создаётся картинка этой страницы, сравнительная формулировка (B) без принципа или с изменённым принципом, таблица проверки результата и загрузка опорных картинок (`assets/refs/`).

Все эксперименты работают без внешних библиотек, и страница полностью готова даже без файлов картинок.

## Рисунок
- 33 картинки (обложки 8 + основной текст 17 + неудачные 8) создаются в Genspark. Запросы: `docs/image_requests/` (сохраняйте под именем `checklist.csv`).
- 12 картинок для сравнения (результат B) — запросы в `docs/image_requests_make/`. Приступайте, получив пакет 1.
- Учтены 33 картинки для основного текста и 11 для сравнения (2026-11-23). Результат B для переделки лица в главе 5 показан вместо этого картинкой f8 из главы 6.
- Картинки вставляются в исходном разрешении (обложка 1920×1080 в WebP без потерь). Если уменьшить пиксельную обложку, пиксели размоются.
- Чтобы заменить картинку, положите файл в `assets/img/{имя}.webp`, затем запустите `python3 build/build.py`, а для обложек ещё `python3 build/make_og.py`.
- Обложки — пиксель-арт в стиле 16-битной RPG, основной текст — аниме-стиль (только шаг 4 главы 5 в вашей манере). Фотореалистичные картинки — вымышленные взрослые модели, одетые в образы персонажей.

## Принципы и источники
Принципы глав 1–4 основаны на книге 林晃 (Go office) и 九分くりん «キャラの気持ちの描き方 — 表情・感情の表と裏を描き分けよう», стр. 11–70. Источники формул и техник (закон косинусов Ламберта, blendshape, RePaint 2022, латентные диффузионные модели 2022 и др.) указаны в нижнем колонтитуле каждой страницы.

## Сборка и проверка
```
python3 build/build.py           # 페이지 + panels.js
python3 build/check_numbers.py   # 본문 숫자 검산
python3 build/make_og.py         # 공유 미리보기
python3 build/check_pages.py     # 390px·1280px 가로 넘침·콘솔 오류·깨진 실험 (로컬 서버 8765)
python3 build/check_missions.py  # 연습장 미션 판정 (로컬 서버 8765)
python3 build/make_requests.py && python3 build/make_requests_make.py   # 그림 요청문
```
Правила написания: `docs/WRITING_POLICY.md` · проверка персонажей: `docs/persona_review.md`

Текст: Ahn Sangsun (генеральный директор M-Robo) · [об авторе](https://adminmrobo.github.io/who_am_i/who_am_i.html)
Имена персонажей, сеттинг и картинки охраняются авторским правом Ahn Sangsun и не могут использоваться без его разрешения.

---

<a id="vi"></a>

# Phòng vẽ 01 · Tập tâm trạng

> Cùng một khuôn mặt, những lòng khác nhau — tâm trạng đọc được qua cơ thể dù không thấy mặt, sáu cảm xúc hỷ nộ ai lạc + kinh hư, mắt vẽ trên quả cầu, ánh sáng và bóng làm tăng tâm trạng. Học bằng thí nghiệm rồi chuyển sang câu biểu cảm AI, vùng che và giá trị biểu cảm VFX.

**Trang web:** https://adminmrobo.github.io/drawing_lab_01/index.vi.html
**Loạt trước:** [Phòng vẽ nhân vật xem cấu trúc trước](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) · [Phòng vẽ 01 xem cấu trúc trước · Tập tủ đồ](https://adminmrobo.github.io/structure_first_drawing_lab_01/)

## Ngôn ngữ

Loạt này có bản gốc tiếng Hàn và 6 bản dịch.

- Cách chọn: chọn trong hộp 🌐 ngôn ngữ ở menu trên cùng, hoặc ở biểu ngữ 🌐 góc dưới bên phải. Ngôn ngữ đã chọn được trình duyệt ghi nhớ.
- Tự chuyển: khi vào trang tiếng Hàn lần đầu, nếu ngôn ngữ trình duyệt được hỗ trợ thì sẽ chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng bản đó.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mãngônngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_01/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## Nhân vật
| Vai trò | Nhân vật |
|---|---|
| Người mẫu | Trợ lý Haru (phần 1·4), thực tập sinh 2 Moa (phần 2), thực tập sinh 1 Sia (phần 3), phần 5 có cả ba |
| Người mẫu khách | Tiến sĩ (phần 2 giận, phần 4 hai nguồn sáng) |
| Họa sĩ | AbaBot (vội vàng từ khuôn mặt và kết quả), Nhà nghiên cứu Ruồi giấm (nghi ngờ từ cơ thể và nguyên lý) |
| Hội đồng | X1·X2·X3 (độ giống·nguyên lý·độ tự nhiên) |
| Giải thích | Tiến sĩ |

Người mẫu đều là người trưởng thành ngoài 20 tuổi (Tiến sĩ là nam giới trưởng thành). Phần thực hành nguyên lý dùng trang phục phòng thí nghiệm.

## Cấu trúc
| Phần | Trang | Nội dung |
|---|---|---|
| Mục lục | `index.html` | Tóm tắt ba dòng, thứ tự đọc và thời gian, danh sách phần, toàn cảnh, nhân vật, nguyên lý và nguồn |
| Phần 1 | `01_body_mood.html` | Tâm trạng đọc được qua hình bóng, ba đường đầu-cổ-vai, phạm vi cổ (thân + cổ), bước đi (độ dài bước = chiều cao × (0.35 + 0.15 × tâm trạng)) |
| Phần 2 | `02_six_emotions.html` | Hai trục lông mày-miệng, hai mức giận, lòng trắng kinh ngạc (1 − r²), thẫn thờ sáng và thẫn thờ tối |
| Phần 3 | `03_eyes.html` | Độ rộng mắt theo góc (cos), con ngươi trên quả cầu, các bậc mi mắt và đường mắt nhắm, mắt theo tâm trạng |
| Phần 4 | `04_light_mood.html` | Hướng sáng (độ mạnh × cos), độ sáng-vừa-tối của hai nguồn sáng, ngược sáng·viền sáng·tấm phản xạ, chạm tâm trạng |
| Phần 5 | `05_ai_vfx.html` | Sáu mảnh câu biểu cảm, vẽ lại chỉ vùng khuất mặt (theo tỷ lệ diện tích), trộn giá trị biểu cảm (tổng có trọng số), hệ số phóng đại theo phong cách họa |
| Phần 6 | `06_failure_lab.html` | Trình tự chẩn đoán + tám lỗi tranh biểu cảm + hiện tượng từ chỉ biểu cảm làm đổi tuổi |
| Phần 7 | `practice/index.html` | Phòng luyện tập thực chiến: sân khấu·xưởng biểu cảm·phòng ánh sáng·bàn chẩn đoán |

Ở các phần 1–7, mỗi phần đều có hai **bài tập luyện prompt**: các prompt từng bước để bạn tự viết và ghép lại, hình ảnh kết quả dự kiến, bảng kiểm tra và những lỗi thường gặp. Yêu cầu tạo 14 hình kết quả dự kiến nằm ở `docs/image_requests_drill/` (đã phản ánh đủ 14 hình). Sáu hình ở lần 1 còn yếu được yêu cầu lại (`docs/image_requests_retry/`), và trang hiển thị song song kết quả lần 1, lần 2 cùng prompt đã sửa.

Cuối các phần 1–6 có phần **tự tay tạo bằng prompt**: prompt (A) để tạo hình minh họa của trang này, câu so sánh (B) đã bỏ hoặc đổi nguyên lý, bảng kiểm tra kết quả, và nơi tải hình tham chiếu (`assets/refs/`).

Mọi thí nghiệm đều chạy không cần thư viện bên ngoài, và trang vẫn hoàn chỉnh ngay cả khi thiếu file hình.

## Hình
- 33 hình (bìa 8 + nội dung 17 + thất bại 8) được tạo bằng Genspark. Yêu cầu: `docs/image_requests/` (lưu tên là `checklist.csv`).
- Yêu cầu tạo 12 hình so sánh (kết quả B) nằm ở `docs/image_requests_make/` — tiến hành sau khi nhận gói 1.
- Đã phản ánh 33 hình cho phần nội dung và 11 hình so sánh (23-11-2026). Kết quả B của phần 5 (vẽ lại khuôn mặt) được thay bằng hình f8 của phần 6.
- Hình được đưa vào đúng độ phân giải gốc (bìa WebP không mất dữ liệu 1920×1080). Thu nhỏ bìa pixel art sẽ làm vỡ điểm ảnh.
- Khi thay hình, đặt vào `assets/img/{tên}.webp` rồi chạy lại `python3 build/build.py`; với bìa, chạy thêm `python3 build/make_og.py`.
- Bìa theo phong cách pixel art RPG 16-bit, phần nội dung theo phong cách anime (chỉ bước 4 của phần 5 là phong cách của bạn). Phong cách người thật là mẫu người lớn hư cấu hóa trang thành nhân vật.

## Nguyên lý và nguồn
Nguyên lý của các phần 1–4 tham khảo 林晃 (Go office) và 九分くりん『キャラの気持ちの描き方 — 表情・感情の表と裏を描き分けよう』 tr. 11–70. Nguồn của các công thức và kỹ thuật (định luật cos Lambert, blendshape, RePaint 2022, mô hình khuếch tán tiềm ẩn 2022, v.v.) nằm ở chân trang của từng phần.

## Xây dựng và kiểm tra
```
python3 build/build.py           # 페이지 + panels.js
python3 build/check_numbers.py   # 본문 숫자 검산
python3 build/make_og.py         # 공유 미리보기
python3 build/check_pages.py     # 390px·1280px 가로 넘침·콘솔 오류·깨진 실험 (로컬 서버 8765)
python3 build/check_missions.py  # 연습장 미션 판정 (로컬 서버 8765)
python3 build/make_requests.py && python3 build/make_requests_make.py   # 그림 요청문
```
Chính sách viết: `docs/WRITING_POLICY.md` · Kiểm tra nhân vật: `docs/persona_review.md`

Văn bản · Ahn Sangsun (Giám đốc điều hành M-Robo) · [Giới thiệu tác giả](https://adminmrobo.github.io/who_am_i/who_am_i.html)
Tên, thiết lập và hình ảnh nhân vật thuộc quyền của tác giả Ahn Sangsun, không được sử dụng nếu không có sự cho phép.

---

<a id="vi"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# Phòng vẽ 01 · Tập tâm trạng

> Cùng một khuôn mặt, những lòng khác nhau — tâm trạng đọc được qua cơ thể dù không thấy mặt, sáu cảm xúc hỷ nộ ai lạc + kinh hư, mắt vẽ trên quả cầu, ánh sáng và bóng làm tăng tâm trạng. Học bằng thí nghiệm rồi chuyển sang câu biểu cảm AI, vùng che và giá trị biểu cảm VFX.

**Trang web:** https://adminmrobo.github.io/drawing_lab_01/index.vi.html
**Loạt trước:** [Phòng vẽ nhân vật xem cấu trúc trước](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) · [Phòng vẽ 01 xem cấu trúc trước · Tập tủ đồ](https://adminmrobo.github.io/structure_first_drawing_lab_01/)

## Ngôn ngữ

Loạt này có bản gốc tiếng Hàn và 6 bản dịch.

- Cách chọn: chọn trong hộp 🌐 ngôn ngữ ở menu trên cùng, hoặc ở biểu ngữ 🌐 góc dưới bên phải. Ngôn ngữ đã chọn được trình duyệt ghi nhớ.
- Tự chuyển: khi vào trang tiếng Hàn lần đầu, nếu ngôn ngữ trình duyệt được hỗ trợ thì sẽ chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng bản đó.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mãngônngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_01/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## Nhân vật
| Vai trò | Nhân vật |
|---|---|
| Người mẫu | Trợ lý Haru (phần 1·4), thực tập sinh 2 Moa (phần 2), thực tập sinh 1 Sia (phần 3), phần 5 có cả ba |
| Người mẫu khách | Tiến sĩ (phần 2 giận, phần 4 hai nguồn sáng) |
| Họa sĩ | AbaBot (vội vàng từ khuôn mặt và kết quả), Nhà nghiên cứu Ruồi giấm (nghi ngờ từ cơ thể và nguyên lý) |
| Hội đồng | X1·X2·X3 (độ giống·nguyên lý·độ tự nhiên) |
| Giải thích | Tiến sĩ |

Người mẫu đều là người trưởng thành ngoài 20 tuổi (Tiến sĩ là nam giới trưởng thành). Phần thực hành nguyên lý dùng trang phục phòng thí nghiệm.

## Cấu trúc
| Phần | Trang | Nội dung |
|---|---|---|
| Mục lục | `index.html` | Tóm tắt ba dòng, thứ tự đọc và thời gian, danh sách phần, toàn cảnh, nhân vật, nguyên lý và nguồn |
| Phần 1 | `01_body_mood.html` | Tâm trạng đọc được qua hình bóng, ba đường đầu-cổ-vai, phạm vi cổ (thân + cổ), bước đi (độ dài bước = chiều cao × (0.35 + 0.15 × tâm trạng)) |
| Phần 2 | `02_six_emotions.html` | Hai trục lông mày-miệng, hai mức giận, lòng trắng kinh ngạc (1 − r²), thẫn thờ sáng và thẫn thờ tối |
| Phần 3 | `03_eyes.html` | Độ rộng mắt theo góc (cos), con ngươi trên quả cầu, các bậc mi mắt và đường mắt nhắm, mắt theo tâm trạng |
| Phần 4 | `04_light_mood.html` | Hướng sáng (độ mạnh × cos), độ sáng-vừa-tối của hai nguồn sáng, ngược sáng·viền sáng·tấm phản xạ, chạm tâm trạng |
| Phần 5 | `05_ai_vfx.html` | Sáu mảnh câu biểu cảm, vẽ lại chỉ vùng khuất mặt (theo tỷ lệ diện tích), trộn giá trị biểu cảm (tổng có trọng số), hệ số phóng đại theo phong cách họa |
| Phần 6 | `06_failure_lab.html` | Trình tự chẩn đoán + tám lỗi tranh biểu cảm + hiện tượng từ chỉ biểu cảm làm đổi tuổi |
| Phần 7 | `practice/index.html` | Phòng luyện tập thực chiến: sân khấu·xưởng biểu cảm·phòng ánh sáng·bàn chẩn đoán |

Ở các phần 1–7, mỗi phần đều có hai **bài tập luyện prompt**: các prompt từng bước để bạn tự viết và ghép lại, hình ảnh kết quả dự kiến, bảng kiểm tra và những lỗi thường gặp. Yêu cầu tạo 14 hình kết quả dự kiến nằm ở `docs/image_requests_drill/` (đã phản ánh đủ 14 hình). Sáu hình ở lần 1 còn yếu được yêu cầu lại (`docs/image_requests_retry/`), và trang hiển thị song song kết quả lần 1, lần 2 cùng prompt đã sửa.

Cuối các phần 1–6 có phần **tự tay tạo bằng prompt**: prompt (A) để tạo hình minh họa của trang này, câu so sánh (B) đã bỏ hoặc đổi nguyên lý, bảng kiểm tra kết quả, và nơi tải hình tham chiếu (`assets/refs/`).

Mọi thí nghiệm đều chạy không cần thư viện bên ngoài, và trang vẫn hoàn chỉnh ngay cả khi thiếu file hình.

## Hình
- 33 hình (bìa 8 + nội dung 17 + thất bại 8) được tạo bằng Genspark. Yêu cầu: `docs/image_requests/` (lưu tên là `checklist.csv`).
- Yêu cầu tạo 12 hình so sánh (kết quả B) nằm ở `docs/image_requests_make/` — tiến hành sau khi nhận gói 1.
- Đã phản ánh 33 hình cho phần nội dung và 11 hình so sánh (23-11-2026). Kết quả B của phần 5 (vẽ lại khuôn mặt) được thay bằng hình f8 của phần 6.
- Hình được đưa vào đúng độ phân giải gốc (bìa WebP không mất dữ liệu 1920×1080). Thu nhỏ bìa pixel art sẽ làm vỡ điểm ảnh.
- Khi thay hình, đặt vào `assets/img/{tên}.webp` rồi chạy lại `python3 build/build.py`; với bìa, chạy thêm `python3 build/make_og.py`.
- Bìa theo phong cách pixel art RPG 16-bit, phần nội dung theo phong cách anime (chỉ bước 4 của phần 5 là phong cách của bạn). Phong cách người thật là mẫu người lớn hư cấu hóa trang thành nhân vật.

## Nguyên lý và nguồn
Nguyên lý của các phần 1–4 tham khảo 林晃 (Go office) và 九分くりん『キャラの気持ちの描き方 — 表情・感情の表と裏を描き分けよう』 tr. 11–70. Nguồn của các công thức và kỹ thuật (định luật cos Lambert, blendshape, RePaint 2022, mô hình khuếch tán tiềm ẩn 2022, v.v.) nằm ở chân trang của từng phần.

## Xây dựng và kiểm tra
```
python3 build/build.py           # 페이지 + panels.js
python3 build/check_numbers.py   # 본문 숫자 검산
python3 build/make_og.py         # 공유 미리보기
python3 build/check_pages.py     # 390px·1280px 가로 넘침·콘솔 오류·깨진 실험 (로컬 서버 8765)
python3 build/check_missions.py  # 연습장 미션 판정 (로컬 서버 8765)
python3 build/make_requests.py && python3 build/make_requests_make.py   # 그림 요청문
```
Chính sách viết: `docs/WRITING_POLICY.md` · Kiểm tra nhân vật: `docs/persona_review.md`

Văn bản · Ahn Sangsun (Giám đốc điều hành M-Robo) · [Giới thiệu tác giả](https://adminmrobo.github.io/who_am_i/who_am_i.html)
Tên, thiết lập và hình ảnh nhân vật thuộc quyền của tác giả Ahn Sangsun, không được sử dụng nếu không có sự cho phép.

---

<a id="en"></a>

# Drawing lab 01 · Mood edition

> Same Face, Different Heart — learn through experiments the mood read from the body even without the face, the six emotions of joy, anger, sorrow, pleasure with surprise and blankness, eyes drawn on a sphere, and light and shadow that add mood, then carry them into AI expression sentences, occlusion areas, and VFX expression values.

**Site:** https://adminmrobo.github.io/drawing_lab_01/index.en.html
**Earlier series:** [Structure-First Character Drawing Lab](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) · [Structure-First Drawing Lab 01 · Wardrobe edition](https://adminmrobo.github.io/structure_first_drawing_lab_01/)

## Language

This series can be viewed in the Korean original and six foreign-language editions.

- How to choose: pick it from the 🌐 language selector in the top menu, or from the 🌐 banner at the bottom right. The chosen language is remembered by the browser.
- Automatic switching: when you first enter the Korean page, if the browser language is a supported one, it moves to that language edition. If you enter through a translated address, it opens as is.
- Adding `?lang=en` to the end of the address opens that language directly.
- Language edition files are named in the form `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | View directly |
|---|---|---|
| 한국어 | `index.html` | [View directly](https://adminmrobo.github.io/drawing_lab_01/index.html) |
| English | `index.en.html` | [View directly](https://adminmrobo.github.io/drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [View directly](https://adminmrobo.github.io/drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [View directly](https://adminmrobo.github.io/drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View directly](https://adminmrobo.github.io/drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [View directly](https://adminmrobo.github.io/drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View directly](https://adminmrobo.github.io/drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## Cast
| Role | Character |
|---|---|
| Model | Assistant Haru (Parts 1 and 4), intern 2 Moa (Part 2), intern 1 Sia (Part 3), all three in Part 5 |
| Guest model | Doctor (Part 2 anger, Part 4 two lights) |
| Painter | AbaBot (rushes to the face and the result), Fruit Fly Researcher (doubts the body and the principle) |
| Panel | X1·X2·X3 (resemblance, principle, naturalness) |
| Commentary | Doctor |

All models are adult researchers in their 20s (the Doctor is an adult man). Principle practice uses lab outfits.

## Structure
| Part | Page | What it covers |
|---|---|---|
| Contents | `index.html` | Three-line summary, reading order and time, parts list, overall flow, cast, principles and sources |
| Part 1 | `01_body_mood.html` | Mood read from the silhouette, three lines of head, neck, and shoulders, range of the neck (body + neck), steps (stride = height × (0.35 + 0.15 × mood)) |
| Part 2 | `02_six_emotions.html` | Two axes of brows and mouth, two levels of anger, whites of the eyes in surprise (1 − r²), bright and dark blankness |
| Part 3 | `03_eyes.html` | Eye width by angle (cos), pupils on the sphere, lid levels and closed-eye curves, eyes by mood |
| Part 4 | `04_light_mood.html` | Light direction (strength × cos), bright, mid, and dark from two lights, backlight, rim light and reflector, mood touches |
| Part 5 | `05_ai_vfx.html` | Six pieces of an expression sentence, redrawing only the occluded area (area ratio), mixing expression values (weighted sum), exaggeration multiplier by art style |
| Part 6 | `06_failure_lab.html` | Diagnostic order + eight expression-drawing failures + the phenomenon of expression words changing age |
| Part 7 | `practice/index.html` | Practice room: stage, expression workshop, lighting room, diagnosis desk |

Each of Parts 1 through 7 has two **prompt practice exercises**: step-by-step prompts you write and chain together, expected-result images, a checklist, and common mistakes. The request prompts for the 14 expected-result images are in `docs/image_requests_drill/` (all 14 reflected). The six images from the first round that came out weak were requested again (`docs/image_requests_retry/`), and the page shows the first- and second-round results side by side with the revised prompts.

At the end of Parts 1 through 6 there is **Try it yourself with prompts**. It contains prompt (A) that produces this page's image, a comparison sentence (B) with the principle removed or changed, a results checklist, and a link to download the reference images (`assets/refs/`).

Every experiment runs without external libraries, and the page is complete even when the image files are missing.

## Figure
- The 33 images (8 cover + 17 body + 8 failure) are made with Genspark. Request prompts: `docs/image_requests/` (save names go in `checklist.csv`).
- The 12 comparison images (B results) request prompts are in `docs/image_requests_make/`. Proceed after receiving bundle 1.
- The 33 body images and 11 comparison images have been incorporated (2026-11-23). In Part 5's B result for redrawing faces, the Part 6 f8 image is shown instead.
- Images are placed at their original resolution (cover: 1920×1080 lossless WebP). Shrinking the pixel-art cover will blur the pixels.
- To replace an image, place it at `assets/img/{name}.webp` and rerun `python3 build/build.py`; for the cover, run `python3 build/make_og.py` as well.
- The cover is 16-bit RPG-style pixel art; the body is anime style (only the 4th step of Part 5 is in your style). Photorealistic images use fictional adult models cosplaying the characters.

## Principles and Sources
The principles in Parts 1 through 4 draw on Akira Hayashi (Go office) and Kurin Kubun, 『キャラの気持ちの描き方 — 表情・感情の表と裏を描き分けよう』, pp. 11–70. Sources for formulas and techniques (Lambert's cosine law, blendshapes, RePaint 2022, latent diffusion models 2022, etc.) are in each page's footer.

## Build and Checks
```
python3 build/build.py           # 페이지 + panels.js
python3 build/check_numbers.py   # 본문 숫자 검산
python3 build/make_og.py         # 공유 미리보기
python3 build/check_pages.py     # 390px·1280px 가로 넘침·콘솔 오류·깨진 실험 (로컬 서버 8765)
python3 build/check_missions.py  # 연습장 미션 판정 (로컬 서버 8765)
python3 build/make_requests.py && python3 build/make_requests_make.py   # 그림 요청문
```
Writing policy: `docs/WRITING_POLICY.md` · Persona review: `docs/persona_review.md`

Written by Ahn Sangsun (CEO, M-Robo Inc.) · [About the author](https://adminmrobo.github.io/who_am_i/who_am_i.html)
Character names, settings, and images may not be used without permission from the copyright holder, Ahn Sangsun.

---

<a id="zh"></a>

# 绘画研究室 01 · 心情篇

> 同一张脸，不同的心 — 通过实验学习：即使看不到脸，身体也能读出心情；喜怒哀乐+惊虚六种情绪；画在球面上的眼睛；用光影增添心情，并将其转化为AI表情文本、遮挡区域与VFX表情数值。

**网站：** https://adminmrobo.github.io/drawing_lab_01/index.zh.html
**前作系列：** [先看结构的角色绘画研究室](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) · [先看结构的绘画研究室 01 · 衣柜篇](https://adminmrobo.github.io/structure_first_drawing_lab_01/)

## 语言

本系列提供韩语原版及6种外语版本。

- 选择方法：在页面顶部菜单的🌐语言选择框，或右下角🌐横幅中选择。所选语言会记录在浏览器中。
- 自动切换：首次访问韩语页面时，如浏览器语言为支持的语言，会切换到该语言版本。通过翻译版网址访问时直接打开。
- 在网址末尾加上`?lang=en`等即可直接以该语言打开。
- 语言版文件名为`名称.语言代码.html`格式。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_01/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## 登场人物
| 角色 | 人物 |
|---|---|
| 模特 | 助手小春（第1·4部分）、实习生2茉雅（第2部分）、实习生1西娅（第3部分），第5部分为三人全员 |
| 客座模特 | 博士（第2部分愤怒、第4部分两束光） |
| 画家 | 算盘宝（先看脸、先看结果）、果蝇研究员（先怀疑身体与原理） |
| 评审团 | X1·X2·X3（相似度·原理·自然度） |
| 讲解 | 博士 |

模特均为20多岁的成年研究员（博士为成年男性）。原理练习使用研究室服装。

## 结构
| 部分 | 页面 | 内容 |
|---|---|---|
| 目录 | `index.html` | 三行摘要、阅读顺序与时间、篇目列表、整体流程、登场人物、原理与出处 |
| 第1部分 | `01_body_mood.html` | 只看剪影能读出的心情、头·颈·肩三条线、颈部活动范围（身体 + 颈）、步伐（步幅 = 身高 × (0.35 + 0.15 × 心情)） |
| 第2部分 | `02_six_emotions.html` | 眉毛·嘴两条轴，愤怒的两个层级，惊讶的眼白（1 − r²），明亮的发呆与暗淡的发呆 |
| 第3部分 | `03_eyes.html` | 按角度的眼宽（cos），球面上的瞳孔，眼睑层级与闭眼曲线，各种心情的眼睛 |
| 第4部分 | `04_light_mood.html` | 光的方向（强度 × cos），两束光的明·中·暗，逆光·轮廓光·反光板，心情触感 |
| 第5部分 | `05_ai_vfx.html` | 表情文本六块拼图，只遮住脸重绘（面积比例），表情数值混合（加权和），按画风的夸张倍数 |
| 第6部分 | `06_failure_lab.html` | 诊断步骤 + 表情画八种失败 + 表情词语改变年龄的现象 |
| 第7部分 | `practice/index.html` | 实战练习场：舞台·表情工坊·灯光室·诊断台 |

第1–7部每部各有两个**提示词练习题**（亲手写并逐步拼接的提示词、预期结果图、检查表、常见错误）。预期结果图14张的请求文档：`docs/image_requests_drill/`（14张全部已纳入）。对第一轮效果较弱的6张，已重新请求（`docs/image_requests_retry/`），页面上并列展示第一轮与第二轮的结果以及修改后的提示词。

第1–6部末尾有**亲手制作**的环节。包括生成本页图片的提示词（A）、去掉原理或改动后的对比句子（B）、结果检查表，以及参考图（`assets/refs/`）的下载。

所有实验都无需外部库即可运行，即使没有图片文件，页面也已完整。

## 图
- 33张图（封面8张 + 正文17张 + 失败案例8张）由Genspark生成。请求文档：`docs/image_requests/`（保存名为`checklist.csv`）。
- 对比图（B结果）12张的请求文档：`docs/image_requests_make/` —— 获取第1包后再进行。
- 已纳入正文用的33张图和对比用的11张图（2026-11-23）。第5部“重新绘制脸部”的B结果，改由第6部的f8图代为展示。
- 图片按原始分辨率原样嵌入（封面为1920×1080无损WebP）。若缩小像素艺术封面，像素会糊掉。
- 更换图片时，请放入`assets/img/{名称}.webp`，然后重新运行`python3 build/build.py`；封面还需运行`python3 build/make_og.py`。
- 封面为16位RPG风像素艺术，正文为动漫风（仅第5部第4步为你的画风）。写实风是对角色进行cosplay的虚构成人模特。

## 原理与出处
第1–4部的原理参考了林晃（Go office）、九分くりん《キャラの気持ちの描き方 — 表情・感情の表と裏を描き分けよう》p.11–70。公式与技法的出处（兰伯特余弦定律、混合形状、RePaint 2022、潜在扩散模型2022等）见各页页脚。

## 构建与检查
```
python3 build/build.py           # 페이지 + panels.js
python3 build/check_numbers.py   # 본문 숫자 검산
python3 build/make_og.py         # 공유 미리보기
python3 build/check_pages.py     # 390px·1280px 가로 넘침·콘솔 오류·깨진 실험 (로컬 서버 8765)
python3 build/check_missions.py  # 연습장 미션 판정 (로컬 서버 8765)
python3 build/make_requests.py && python3 build/make_requests_make.py   # 그림 요청문
```
写作方针：`docs/WRITING_POLICY.md` · 角色检查：`docs/persona_review.md`

撰文 安相善（M-Robo 公司 CEO）· [作者简介](https://adminmrobo.github.io/who_am_i/who_am_i.html)
角色名称、设定与图片未经版权所有者安相善许可，不得使用。

---

<a id="ja"></a>

# 描く研究室01 · 気分編

> Same Face, Different Mind — recognize mood from the body even without the face; learn the six emotions (喜怒哀楽 plus 驚 and 虚), eyes drawn on a sphere, and light and shadow that add mood through experiments; then carry it into AI expression sentences, masked regions, and VFX expression values.

**Site:** https://adminmrobo.github.io/drawing_lab_01/index.ja.html
**Previous series:** [Character Drawing Lab, Structure First](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) · [Drawing Lab 01 Structure First · Wardrobe Edition](https://adminmrobo.github.io/structure_first_drawing_lab_01/)

## Language

This series can be viewed in the original Korean and six foreign-language editions.

- How to choose: pick from the 🌐 language selector in the top menu, or from the 🌐 banner at the bottom right. The chosen language is remembered in the browser.
- Auto switch: when you first enter a Korean page, if the browser language is a supported language, it moves to that language edition. If you enter through a translation address, it opens as is.
- Adding `?lang=en` like this to the end of the address opens that language directly.
- Language edition files are named in the form `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | Open directly |
|---|---|---|
| 한국어 | `index.html` | [Open](https://adminmrobo.github.io/drawing_lab_01/index.html) |
| English | `index.en.html` | [Open](https://adminmrobo.github.io/drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [Open](https://adminmrobo.github.io/drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [Open](https://adminmrobo.github.io/drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Open](https://adminmrobo.github.io/drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [Open](https://adminmrobo.github.io/drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Open](https://adminmrobo.github.io/drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## Characters
| Role | Character |
|---|---|
| Model | Assistant Haru (Parts 1 and 4), Intern 2 Moa (Part 2), Intern 1 Sia (Part 3), all three in Part 5 |
| Guest model | Dr. (Part 2 anger, Part 4 two lights) |
| Painters | Abacus Bot (rushes to face and result), Fruit Fly Researcher (doubts body and principle) |
| Panel | X1·X2·X3 (likeness · principle · naturalness) |
| Commentary | 博士 |

All models are adult researchers in their 20s (Dr. is an adult man). Principle practice uses lab outfits.

## Structure
| Part | Page | What it covers |
|---|---|---|
| Index | `index.html` | Three-line summary, reading order and time, part list, overall flow, characters, principles and sources |
| Part 1 | `01_body_mood.html` | Mood read from the silhouette, three lines of head, neck, and shoulders, range of the neck (body + neck), steps (stride = height × (0.35 + 0.15 × mood)) |
| Part 2 | `02_six_emotions.html` | Two axes of brows and mouth, two stages of anger, whites of the eyes (1 − r²), bright and dark blankness |
| Part 3 | `03_eyes.html` | Eye width by angle (cos), pupils on the sphere, eyelid stages and closed-eye curve, eyes by mood |
| Part 4 | `04_light_mood.html` | Direction of light (intensity × cos), bright/mid/dark from two lights, backlight · rim light · reflector, mood touch |
| Part 5 | `05_ai_vfx.html` | Six pieces of expression sentence, redrawing by masking only the face (area ratio), blending expression values (weighted sum), exaggeration multiplier by art style |
| Part 6 | `06_failure_lab.html` | Diagnosis order + eight facial-drawing failures + the phenomenon of expression words changing age |
| Part 7 | `practice/index.html` | Practice room: stage · expression workshop · light room · diagnosis desk |

第1〜7部には、各部に2つずつ**プロンプト練習課題**（自分で書いて繋げる段階的プロンプト、予想結果の図、確認表、よくある間違い）があります。予想結果の図14枚の依頼文は `docs/image_requests_drill/` にあり、14枚すべて反映しています。1回目の出来が弱かった6枚は作り直し（`docs/image_requests_retry/`）、ページに1回目・2回目の結果と直したプロンプトを並べて置いています。

第1〜6部の終わりには**プロンプトで自分で作ってみる**があります。このページの図を作るプロンプト（A）と、原理を抜いたり変えたりした比較文（B）、結果の確認表、参考図（`assets/refs/`）のダウンロードを載せています。

すべての実験は外部ライブラリなしで動き、図のファイルがなくてもページは完成した状態です。

## 図
- 図33枚（表紙8＋本文17＋失敗8）はGensparkで作ります。依頼文は `docs/image_requests/` にあります（保存名は `checklist.csv`）。
- 比較図（Bの結果）12枚の依頼文は `docs/image_requests_make/` にあります。パック1を受け取ってから進めてください。
- 本文用33枚と比較用11枚を反映しました（2026-11-23）。第5部「顔の描き直し」のBの結果は、第6部のf8の図で代わりに示しています。
- 図は原寸のまま入れます（表紙は1920×1080の無劣化WebP）。ドット絵の表紙を縮小するとピクセルが崩れます。
- 図を差し替えるときは `assets/img/{名前}.webp` に入れ、`python3 build/build.py`、表紙は `python3 build/make_og.py` まで実行し直してください。
- 表紙は16bit RPG風のドット絵、本文はアニメ風（第5部の4段階目だけ君の画風）です。実写風はキャラをコスプレした架空の成人モデルです。

## Principles and sources
1〜4部の原理は林晃（Go office）・九分くりん『キャラの気持ちの描き方 — 表情・感情の表と裏を描き分けよう』p.11〜70を参考にしました。数式や技法の出典（ランバート余弦則、ブレンドシェイプ、RePaint 2022、潜在拡散モデル 2022 など）は各ページの末尾にあります。

## ビルドと点検
```
python3 build/build.py           # 페이지 + panels.js
python3 build/check_numbers.py   # 본문 숫자 검산
python3 build/make_og.py         # 공유 미리보기
python3 build/check_pages.py     # 390px·1280px 가로 넘침·콘솔 오류·깨진 실험 (로컬 서버 8765)
python3 build/check_missions.py  # 연습장 미션 판정 (로컬 서버 8765)
python3 build/make_requests.py && python3 build/make_requests_make.py   # 그림 요청문
```
執筆方針：`docs/WRITING_POLICY.md` · ペルソナ検査：`docs/persona_review.md`

文 · 安尚宣（(株)M-Robo 代表） · [著者紹介](https://adminmrobo.github.io/who_am_i/who_am_i.html)
キャラクターの名前・設定・図は、著作権者である安尚宣の許可なく使用できません。

---

<a id="uz"></a>

# Chizish laboratoriyasi 01 · Kayfiyat bo‘limi

> Bir xil yuz, boshqa-boshqa his — yuz ko‘rinmasa ham o‘qiladigan tana kayfiyati, 喜怒哀楽+驚虚 olti hissiyoti, to‘p ustiga chiziladigan ko‘z, kayfiyatni kuchaytiradigan yorug‘lik va soya — tajribalar orqali o‘rganiladi, AI yuz matni, qoplangan soha va VFX yuz qiymatlariga o‘tkaziladi.

**Sayt:** https://adminmrobo.github.io/drawing_lab_01/index.uz.html
**Oldingi seriya:** [Tuzilmani avval ko‘rib chizish laboratoriyasi](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) · [Tuzilmani avval chizish laboratoriyasi 01 · Kiyim javoni](https://adminmrobo.github.io/structure_first_drawing_lab_01/)

## Til

Bu seriya koreys asl nusxasi va 6 ta chet el tilida ko‘rilishi mumkin.

- Tanlash: sahifa tepasidagi menyudagi 🌐 til tanlovchi yoki pastki o‘ngdagi 🌐 banner orqali tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o‘tish: koreys sahifasiga birinchi kirganingizda brauzer tili qo‘llab-quvvatlanadigan bo‘lsa, o‘sha til versiyasiga o‘tiladi. Tarjima manziliga to‘g‘ridan-to‘g‘ri kirsangiz, shu holatda ochiladi.
- Manzil oxiriga `?lang=en` kabi qo‘shsangiz, o‘sha tilda darhol ochiladi.
- Til fayli `nom.tilkodi.html` ko‘rinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ochish |
|---|---|---|
| 한국어 | `index.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_01/index.html) |
| English | `index.en.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## Qahramonlar
| Rol | Qahramon |
|---|---|
| Model | Yordamchi Haru (1 va 4-bo‘lim), stajyor 2 Moa (2-bo‘lim), stajyor 1 Sia (3-bo‘lim), 5-bo‘limda uchalasi |
| Mehmon model | Doktor (2-bo‘lim g‘azab, 4-bo‘lim ikki yorug‘lik) |
| Rassomlar | Hisobchi-bot (yuz va natijadan shoshiladi), Meva pashshasi tadqiqotchisi (tana va qonundan shubhalanadi) |
| Ekspertlar | X1·X2·X3 (o‘xshashlik · qonun · tabiiylik) |
| Sharhlovchi | Doktor |

Modellar — hammasi 20 yoshli kattalar tadqiqotchilari (doktor — katta yoshli erkak). Qonun mashqlari laboratoriya kiyimlarida bajariladi.

## Tuzilishi
| Bo‘lim | Sahifa | Nimalar yoritiladi |
|---|---|---|
| Mundarija | `index.html` | Uch qatorli xulosa, o‘qish tartibi va vaqt, bo‘limlar ro‘yxati, umumiy oqim, qahramonlar, asos va manbalar |
| 1-bo‘lim | `01_body_mood.html` | Siluet orqali o‘qiladigan kayfiyat, bosh-bo‘yin-yelka uchta chizig‘i, bo‘yin doirasi (tana + bo‘yin), qadam (qadam uzunligi = bo‘y × (0.35 + 0.15 × kayfiyat)) |
| 2-bo‘lim | `02_six_emotions.html` | Qosh-og‘iz ikki o‘qi, g‘azabning ikki darajasi, hayratdagi oq qism (1 − r²), yorqin va qorong‘i hayron qarash |
| 3-bo‘lim | `03_eyes.html` | Burchakka ko‘ra ko‘z kengligi (cos), sharning ustidagi qorachiq, qovoq bosqichlari va yopiq ko‘z egri chizig‘i, kayfiyatga qarab ko‘z |
| 4-bo‘lim | `04_light_mood.html` | Yorug‘lik yo‘nalishi (kuch × cos), ikki yorug‘lik — yorqin, o‘rta va soya, qarama-qarshi yorug‘lik, chekka yorug‘lik va aks ettiruvchi ekran, kayfiyat teguvi |
| 5-bo‘lim | `05_ai_vfx.html` | Yuz ifodasi matnining olti bo‘lagi, faqat yuzni niqoblab qayta chizish (yuz maydoni nisbati), yuz qiymatlarini aralashtirish (og‘irlikli yig‘indi), uslub bo‘yicha ortiqcha ta’kid ko‘paytmasi |
| 6-bo‘lim | `06_failure_lab.html` | Tashxis tartibi + yuz chizmasining 8 ta xatosi + yuz so‘zi yoshni o‘zgartiradigan hodisa |
| 7-bo‘lim | `practice/index.html` | Amaliy mashg‘ulot xonasi: sahna, yuz ustaxonasi, yorug‘lik xonasi, tashxis stoli |

Har bir qism uchun ikkita **promptni mashq qilish vazifasi** bor: bosqichma-bosqich oʻzingiz yozib, bir-biriga ulaydigan promptlar, kutilgan natija rasmi, tekshiruv jadvali va odatiy xatolar. Kutilgan natija rasmlarining 14 ta soʻrov matni: `docs/image_requests_drill/` (14 tasi ham aks ettirilgan). Birinchi urinishda sust chiqqan 6 ta rasm qayta soʻralgan (`docs/image_requests_retry/`), sahifada birinchi va ikkinchi natijalar hamda tuzatilgan promptlar yonma-yon qoʻyilgan.

1–6-qismlar oxirida **promptlar bilan oʻzingiz yasab koʻring** boʻlimi bor: bu sahifa rasmini yasash prompti (A), prinsipi olib tashlangan yoki oʻzgartirilgan taqqoslash matni (B), natija tekshiruv jadvali va koʻrsatma rasmlari (`assets/refs/`) yuklab olish havolasi berilgan.

Barcha tajribalar tashqi kutubxonasiz ishlaydi va rasm fayllari boʻlmasa ham sahifa toʻliq holda tayyor.

## Rasm
- 33 ta rasm (muqova 8 + matn ichidagi 17 + muvaffaqiyatsiz 8) Genspark orqali yasaladi. Soʻrov matnlari: `docs/image_requests/` (saqlash nomi `checklist.csv`).
- Taqqoslash rasmlari (B natijasi) uchun 12 ta soʻrov matni: `docs/image_requests_make/` — 1-toʻplamni olgach bajariladi.
- Matn uchun 33 ta va taqqoslash uchun 11 ta rasm aks ettirildi (2026-11-23). 5-qismdagi «yuzni qayta chizish»ning B natijasi oʻrniga 6-qismdagi f8 rasmi koʻrsatiladi.
- Rasmlar asl oʻlchamida (aniqligini yoʻqotmasdan, 1920×1080 WebP) joylanadi. Piksel-art muqovani kichraytirsangiz piksellar xiralashadi.
- Rasmni almashtirish uchun uni `assets/img/{nom}.webp` nomi bilan joylang, soʻng `python3 build/build.py`, muqova uchun `python3 build/make_og.py` ni qayta ishga tushiring.
- Muqova 16-bitli RPG uslubidagi piksel-art, matn esa anime uslubida (5-qismning 4-bosqichi sizning uslubingizda). Realistik uslub — qahramonlar kostyumida koʻrsatilgan xayoliy katta yoshli model.

## Prinsiplar va manbalar
1–4-qismlardagi prinsiplar 林晃 (Go office) va 九分くりん «キャラの気持ちの描き方 — 表情・感情の表と裏を描き分けよう» kitobining 11–70-betlariga asoslangan. Formulalar va usullarning manbalari (Lambert kosinus qonuni, blendshape, 2022-yildagi RePaint, 2022-yildagi latent diffuziya modeli va boshqalar) har bir sahifa pastki qismida.

## Yigʻish va tekshiruv
```
python3 build/build.py           # 페이지 + panels.js
python3 build/check_numbers.py   # 본문 숫자 검산
python3 build/make_og.py         # 공유 미리보기
python3 build/check_pages.py     # 390px·1280px 가로 넘침·콘솔 오류·깨진 실험 (로컬 서버 8765)
python3 build/check_missions.py  # 연습장 미션 판정 (로컬 서버 8765)
python3 build/make_requests.py && python3 build/make_requests_make.py   # 그림 요청문
```
Yozish tamoyillari: `docs/WRITING_POLICY.md` · Persona tekshiruvi: `docs/persona_review.md`

Muallif: Ahn Sangsun (M-Robo kompaniyasi rahbari) · [Muallif haqida](https://adminmrobo.github.io/who_am_i/who_am_i.html)
Qahramonlarning ismlari, sozlamalari va rasmlari muallif Ahn Sangsunning roziligisiz ishlatilishi mumkin emas.

---

<a id="ru"></a>

# Лаборатория рисования 01 · Часть о настроении

> Одно лицо, разные чувства — узнаваемое настроение по телу даже без лица, шесть эмоций (喜怒哀楽+驚虚), глаза на шаре, свет и тень, усиливающие настроение, — изучаем через опыты и переносим в AI-фразы для выражений, области перекрытия и значения выражений для VFX.

**Сайт:** https://adminmrobo.github.io/drawing_lab_01/index.ru.html
**Предыдущая серия:** [Лаборатория рисования персонажей со строения](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) · [Лаборатория рисования со строения 01 · Часть о гардеробе](https://adminmrobo.github.io/structure_first_drawing_lab_01/)

## Язык

Эта серия доступна на корейском (оригинал) и ещё на шести языках.

- Как выбрать: в верхнем меню выберите язык в поле 🌐 или нажмите баннер 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автопереход: при первом открытии корейской страницы, если язык браузера поддерживается, страница откроется на этом языке. Адрес переводной версии открывается сразу.
- Чтобы открыть сразу на языке, добавьте к адресу `?lang=en` и т. п.
- Имя файла языковой версии имеет вид `имя.код-языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_01/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## Персонажи
| Роль | Персонаж |
|---|---|
| Модель | Ассистент Хару (части 1 и 4), стажёр 2 Моа (часть 2), стажёр 1 Сия (часть 3), часть 5 — все три |
| Гость-модель | Доктор (часть 2, гнев; часть 4, два источника света) |
| Художники | АбаБот (спешит с лицом и результатом), Исследователь-дрозофила (сомневается в теле и принципах) |
| Жюри | X1·X2·X3 (сходство · принцип · естественность) |
| Комментарии | Доктор |

Все модели — взрослые научные сотрудники 20 лет (Доктор — взрослый мужчина). Практика принципов проходит в лабораторной одежде.

## Состав
| Часть | Страница | Что рассматривается |
|---|---|---|
| Оглавление | `index.html` | Три строки коротко, порядок чтения и время, список частей, общий ход, персонажи, принципы и источники |
| Часть 1 | `01_body_mood.html` | Настроение, читаемое по силуэту, три линии головы, шеи и плеч, диапазон шеи (тело + шея), шаг (длина шага = рост × (0,35 + 0,15 × настроение)) |
| Часть 2 | `02_six_emotions.html` | Две оси бровей и рта, два уровня гнева, белки при удивлении (1 − r²), светлое и тёмное оцепенение |
| Часть 3 | `03_eyes.html` | Ширина глаза по углу (cos), зрачок на шаре, ступени век и линия закрытых глаз, глаза по настроению |
| Часть 4 | `04_light_mood.html` | Направление света (сила × cos), светлый, средний и тёмный тон при двух источниках, контровой свет, кромочный свет и отражатель, касания настроения |
| Часть 5 | `05_ai_vfx.html` | Шесть кусочков фразы о выражении, перерисовка закрытой области (по доле площади), смешивание значений выражения (взвешенная сумма), коэффициент преувеличения по стилю |
| Часть 6 | `06_failure_lab.html` | Порядок диагностики + 8 ошибок рисунка выражения + явление, когда слова о выражении меняют возраст |
| Часть 7 | `practice/index.html` | Практическая лаборатория: сцена, мастерская выражений, световая комната, диагностический стол |

В главах 1–7 к каждой главе есть два **упражнения на промпты** (пошаговые промпты, которые вы пишете и дописываете сами, картинки ожидаемого результата, таблица проверки и типичные ошибки). Запросы на 14 картинок ожидаемого результата: `docs/image_requests_drill/` (учтены все 14). Шесть картинок, где первая попытка вышла слабой, перезапрошены (`docs/image_requests_retry/`), и на странице первый и второй результаты с исправленным промптом показаны рядом.

В конце глав 1–6 есть **практика: сделайте сами по промпту**. Здесь промпт (A), которым создаётся картинка этой страницы, сравнительная формулировка (B) без принципа или с изменённым принципом, таблица проверки результата и загрузка опорных картинок (`assets/refs/`).

Все эксперименты работают без внешних библиотек, и страница полностью готова даже без файлов картинок.

## Рисунок
- 33 картинки (обложки 8 + основной текст 17 + неудачные 8) создаются в Genspark. Запросы: `docs/image_requests/` (сохраняйте под именем `checklist.csv`).
- 12 картинок для сравнения (результат B) — запросы в `docs/image_requests_make/`. Приступайте, получив пакет 1.
- Учтены 33 картинки для основного текста и 11 для сравнения (2026-11-23). Результат B для переделки лица в главе 5 показан вместо этого картинкой f8 из главы 6.
- Картинки вставляются в исходном разрешении (обложка 1920×1080 в WebP без потерь). Если уменьшить пиксельную обложку, пиксели размоются.
- Чтобы заменить картинку, положите файл в `assets/img/{имя}.webp`, затем запустите `python3 build/build.py`, а для обложек ещё `python3 build/make_og.py`.
- Обложки — пиксель-арт в стиле 16-битной RPG, основной текст — аниме-стиль (только шаг 4 главы 5 в вашей манере). Фотореалистичные картинки — вымышленные взрослые модели, одетые в образы персонажей.

## Принципы и источники
Принципы глав 1–4 основаны на книге 林晃 (Go office) и 九分くりん «キャラの気持ちの描き方 — 表情・感情の表と裏を描き分けよう», стр. 11–70. Источники формул и техник (закон косинусов Ламберта, blendshape, RePaint 2022, латентные диффузионные модели 2022 и др.) указаны в нижнем колонтитуле каждой страницы.

## Сборка и проверка
```
python3 build/build.py           # 페이지 + panels.js
python3 build/check_numbers.py   # 본문 숫자 검산
python3 build/make_og.py         # 공유 미리보기
python3 build/check_pages.py     # 390px·1280px 가로 넘침·콘솔 오류·깨진 실험 (로컬 서버 8765)
python3 build/check_missions.py  # 연습장 미션 판정 (로컬 서버 8765)
python3 build/make_requests.py && python3 build/make_requests_make.py   # 그림 요청문
```
Правила написания: `docs/WRITING_POLICY.md` · проверка персонажей: `docs/persona_review.md`

Текст: Ahn Sangsun (генеральный директор M-Robo) · [об авторе](https://adminmrobo.github.io/who_am_i/who_am_i.html)
Имена персонажей, сеттинг и картинки охраняются авторским правом Ahn Sangsun и не могут использоваться без его разрешения.

---

<a id="vi"></a>

# Phòng vẽ 01 · Tập tâm trạng

> Cùng một khuôn mặt, những lòng khác nhau — tâm trạng đọc được qua cơ thể dù không thấy mặt, sáu cảm xúc hỷ nộ ai lạc + kinh hư, mắt vẽ trên quả cầu, ánh sáng và bóng làm tăng tâm trạng. Học bằng thí nghiệm rồi chuyển sang câu biểu cảm AI, vùng che và giá trị biểu cảm VFX.

**Trang web:** https://adminmrobo.github.io/drawing_lab_01/index.vi.html
**Loạt trước:** [Phòng vẽ nhân vật xem cấu trúc trước](https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/) · [Phòng vẽ 01 xem cấu trúc trước · Tập tủ đồ](https://adminmrobo.github.io/structure_first_drawing_lab_01/)

## Ngôn ngữ

Loạt này có bản gốc tiếng Hàn và 6 bản dịch.

- Cách chọn: chọn trong hộp 🌐 ngôn ngữ ở menu trên cùng, hoặc ở biểu ngữ 🌐 góc dưới bên phải. Ngôn ngữ đã chọn được trình duyệt ghi nhớ.
- Tự chuyển: khi vào trang tiếng Hàn lần đầu, nếu ngôn ngữ trình duyệt được hỗ trợ thì sẽ chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng bản đó.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mãngônngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_01/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_01/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_01/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_01/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_01/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_01/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_01/index.vi.html) |
<!-- /i18n:langtable -->

## Nhân vật
| Vai trò | Nhân vật |
|---|---|
| Người mẫu | Trợ lý Haru (phần 1·4), thực tập sinh 2 Moa (phần 2), thực tập sinh 1 Sia (phần 3), phần 5 có cả ba |
| Người mẫu khách | Tiến sĩ (phần 2 giận, phần 4 hai nguồn sáng) |
| Họa sĩ | AbaBot (vội vàng từ khuôn mặt và kết quả), Nhà nghiên cứu Ruồi giấm (nghi ngờ từ cơ thể và nguyên lý) |
| Hội đồng | X1·X2·X3 (độ giống·nguyên lý·độ tự nhiên) |
| Giải thích | Tiến sĩ |

Người mẫu đều là người trưởng thành ngoài 20 tuổi (Tiến sĩ là nam giới trưởng thành). Phần thực hành nguyên lý dùng trang phục phòng thí nghiệm.

## Cấu trúc
| Phần | Trang | Nội dung |
|---|---|---|
| Mục lục | `index.html` | Tóm tắt ba dòng, thứ tự đọc và thời gian, danh sách phần, toàn cảnh, nhân vật, nguyên lý và nguồn |
| Phần 1 | `01_body_mood.html` | Tâm trạng đọc được qua hình bóng, ba đường đầu-cổ-vai, phạm vi cổ (thân + cổ), bước đi (độ dài bước = chiều cao × (0.35 + 0.15 × tâm trạng)) |
| Phần 2 | `02_six_emotions.html` | Hai trục lông mày-miệng, hai mức giận, lòng trắng kinh ngạc (1 − r²), thẫn thờ sáng và thẫn thờ tối |
| Phần 3 | `03_eyes.html` | Độ rộng mắt theo góc (cos), con ngươi trên quả cầu, các bậc mi mắt và đường mắt nhắm, mắt theo tâm trạng |
| Phần 4 | `04_light_mood.html` | Hướng sáng (độ mạnh × cos), độ sáng-vừa-tối của hai nguồn sáng, ngược sáng·viền sáng·tấm phản xạ, chạm tâm trạng |
| Phần 5 | `05_ai_vfx.html` | Sáu mảnh câu biểu cảm, vẽ lại chỉ vùng khuất mặt (theo tỷ lệ diện tích), trộn giá trị biểu cảm (tổng có trọng số), hệ số phóng đại theo phong cách họa |
| Phần 6 | `06_failure_lab.html` | Trình tự chẩn đoán + tám lỗi tranh biểu cảm + hiện tượng từ chỉ biểu cảm làm đổi tuổi |
| Phần 7 | `practice/index.html` | Phòng luyện tập thực chiến: sân khấu·xưởng biểu cảm·phòng ánh sáng·bàn chẩn đoán |

Ở các phần 1–7, mỗi phần đều có hai **bài tập luyện prompt**: các prompt từng bước để bạn tự viết và ghép lại, hình ảnh kết quả dự kiến, bảng kiểm tra và những lỗi thường gặp. Yêu cầu tạo 14 hình kết quả dự kiến nằm ở `docs/image_requests_drill/` (đã phản ánh đủ 14 hình). Sáu hình ở lần 1 còn yếu được yêu cầu lại (`docs/image_requests_retry/`), và trang hiển thị song song kết quả lần 1, lần 2 cùng prompt đã sửa.

Cuối các phần 1–6 có phần **tự tay tạo bằng prompt**: prompt (A) để tạo hình minh họa của trang này, câu so sánh (B) đã bỏ hoặc đổi nguyên lý, bảng kiểm tra kết quả, và nơi tải hình tham chiếu (`assets/refs/`).

Mọi thí nghiệm đều chạy không cần thư viện bên ngoài, và trang vẫn hoàn chỉnh ngay cả khi thiếu file hình.

## Hình
- 33 hình (bìa 8 + nội dung 17 + thất bại 8) được tạo bằng Genspark. Yêu cầu: `docs/image_requests/` (lưu tên là `checklist.csv`).
- Yêu cầu tạo 12 hình so sánh (kết quả B) nằm ở `docs/image_requests_make/` — tiến hành sau khi nhận gói 1.
- Đã phản ánh 33 hình cho phần nội dung và 11 hình so sánh (23-11-2026). Kết quả B của phần 5 (vẽ lại khuôn mặt) được thay bằng hình f8 của phần 6.
- Hình được đưa vào đúng độ phân giải gốc (bìa WebP không mất dữ liệu 1920×1080). Thu nhỏ bìa pixel art sẽ làm vỡ điểm ảnh.
- Khi thay hình, đặt vào `assets/img/{tên}.webp` rồi chạy lại `python3 build/build.py`; với bìa, chạy thêm `python3 build/make_og.py`.
- Bìa theo phong cách pixel art RPG 16-bit, phần nội dung theo phong cách anime (chỉ bước 4 của phần 5 là phong cách của bạn). Phong cách người thật là mẫu người lớn hư cấu hóa trang thành nhân vật.

## Nguyên lý và nguồn
Nguyên lý của các phần 1–4 tham khảo 林晃 (Go office) và 九分くりん『キャラの気持ちの描き方 — 表情・感情の表と裏を描き分けよう』 tr. 11–70. Nguồn của các công thức và kỹ thuật (định luật cos Lambert, blendshape, RePaint 2022, mô hình khuếch tán tiềm ẩn 2022, v.v.) nằm ở chân trang của từng phần.

## Xây dựng và kiểm tra
```
python3 build/build.py           # 페이지 + panels.js
python3 build/check_numbers.py   # 본문 숫자 검산
python3 build/make_og.py         # 공유 미리보기
python3 build/check_pages.py     # 390px·1280px 가로 넘침·콘솔 오류·깨진 실험 (로컬 서버 8765)
python3 build/check_missions.py  # 연습장 미션 판정 (로컬 서버 8765)
python3 build/make_requests.py && python3 build/make_requests_make.py   # 그림 요청문
```
Chính sách viết: `docs/WRITING_POLICY.md` · Kiểm tra nhân vật: `docs/persona_review.md`

Văn bản · Ahn Sangsun (Giám đốc điều hành M-Robo) · [Giới thiệu tác giả](https://adminmrobo.github.io/who_am_i/who_am_i.html)
Tên, thiết lập và hình ảnh nhân vật thuộc quyền của tác giả Ahn Sangsun, không được sử dụng nếu không có sự cho phép.
