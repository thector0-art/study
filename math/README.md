# 비법노트 (수학 + 영어)

2027-01-01에 playground 저장소의 `math/`(커밋 82a537b)에서 옮겨 왔어요.

- 화면과 문제: `index.html`, `app.js`(화면), `problems.js`(문제), `net.js`(태블릿 기록 모으기), `scene.js`·`avatar.js`·`people.js`·`rides.js`·`toys.js`(3D), `say.js`(읽어 주기), `voice/`(목소리 mp3)
- 영어: `english-data.js`(글, 낱말, 문장, 알파벳), `english.js`(문제 만들기와 하루 문제 고르기), `mic.js`(말로 답하기)
- `app/math.apk`: 열쇠가 없는 공개용 앱 5판
- `dev/`: 앱을 만들고 시험할 때만 쓰는 것. 앱 안에는 들어가지 않아요.

웹 파일을 고치면 `sw.js`의 `CACHE` 번호를 하나 올려요(`dev/tests/offline.js`의 번호도 같이).

## 꼭 지킬 것
- **이미 낸 문제를 만드는 함수(유형)는 고치거나 지우지 않아요.** 기록에는 유형 이름과 seed만 있어서, 바꾸면 옛 기록의 문제가 달라져요. 그만 낼 유형은 `problems.js`의 `OLDT`에 넣어요.
- 기록 이름(localStorage `mathbook-v1`, IndexedDB `mathbook`)을 바꾸지 않아요. 바꾸면 기록이 사라진 것처럼 보여요.

## 시우 수학 난이도
- `app.js`의 `MIX`가 20문제에 섞는 수(기본, 어려운 문제, 6학년 1학기, 심화)예요. 3단계(12·4·3·1)에서 시작해 20문제마다 한 단계씩 오르내려요.
- 틀린 유형 복습도 이 수 안에서만 내요. 섞는 수를 바꾸면 `REV.siwoo`를 하나 올려야 오늘 남은 문제에도 적용돼요.

## 영어에서 지킬 것
- 영어 유형은 이름 가운데가 `e1`, `e2`, `e3`이에요. 기록의 seed를 1000으로 나눈 나머지가 몇 번째 자료인지라서, `english-data.js`의 **순서를 바꾸거나 지우지 말고 새 자료는 맨 뒤에** 더해요.
- 아이 목소리는 기기 안에서만 알아들어요. 보통 음성 인식(`createSpeechRecognizer`, `processLocally` 없는 웹 음성 인식)은 목소리를 서버로 보낼 수 있어 쓰지 않아요.
- 알아들은 말은 아이가 확인을 눌러야 채점해요.
- 하루 영어는 수학과 같은 20·10·10문제예요. 시우는 문장 읽기 10문제, 쉬운 낱말 8문제, 문장 규칙 2문제예요.
- 시우 영어는 2027-01-02에 글(5학년 수준)을 그만 내고 문장 하나씩(미국 3학년, AR 3.0쯤으로 추정)으로 바꿨어요. 예전 단원 `e1`, `e2`는 `KIDS.siwoo.old`에 있고 옛 기록을 보여 줄 때만 써요. 지우지 않아요.
- 시우 문제 구성을 바꾸면 `app.js`의 `REVE`를 하나 올려야 오늘 남은 문제에도 적용돼요.
- 글 문제는 정답이 늘 가장 긴 보기가 되지 않게 오답 길이를 섞어요(`dev/tests/english-data.js`가 세어 줘요).
- 과목을 더할 때는 `app.js`의 `SUBJ`, `DAY`, `COVER`에 더하면 첫 화면에 공책이 하나 더 생겨요.
- 영어 소리는 기기의 영어 목소리로, 연우와 린우의 우리말 안내는 `voice/`의 목소리로 읽어요. 빠진 말은 `dev/tests/voice-english.js`로 찾아요.

## 슈연린팜 (부모님 시험용)
- 첫 화면의 "슈연린팜으로 하기"예요. 부모님 비밀번호를 넣고 아이, 과목, 단원, 난이도, 유형을 골라 풀어 봐요.
- 기록은 `st.kids.farm`에만, 모으는 저장소에는 `k4-연-월.json`으로 적어요. 아이들 목록 `IDS`에 `farm`을 넣으면 순위와 난이도 계산에 섞이니 넣지 않아요.
- 문제지에 `farm: 1`이 있으면 `solve()`가 아이 대신 슈연린팜에 적어요.
- 고친 뒤에는 `dev/tests/farm.js`로 아이들 기록이 그대로인지 봐요.

## 목소리
연우와 린우의 문제나 힌트 글을 바꿨을 때만 해요.
1. `node math/dev/tests/voice-chunks.js 300 "더할 말|더할 말"`로 말을 모아요.
2. 새 말을 `dev/voice.json`에 `[sha1 앞 10자리, 말]`로 더하고, Actions "수학 공책 목소리"를 돌려요.
3. `WRITE=1 node math/dev/tests/voice-index.js`, 그다음 `voice-check.js`로 빠진 말이 없는지 봐요.

## 검사
`dev/tests/`에 있어요. 쓰는 법은 그 안의 README를 봐요.

## 앱 만들기
```
python3 -I math/dev/make-app.py 6 new.unsigned.apk       # pillow 필요, 다음 판은 6부터
zipalign -f -p 4 new.unsigned.apk math.apk
apksigner sign --ks 서명키.jks --v4-signing-enabled false math.apk
```
- 깔린 앱 위에 업데이트되려면 앱 ID `io.github.thector0art.mathbook`와 서명 키가 그대로여야 해요.
  지금 키의 SHA-256: `DA:56:58:B3:83:6B:F6:3B:11:3B:28:52:19:FD:01:3C:11:A7:F8:B5:AF:8A:B9:0A:70:58:C7:C0:7C:05:E5:A8`
- 가족용 앱은 `make-app.py` 맨 뒤에 열쇠 파일을 더 주면 돼요. 만든 앱은 비공개 저장소 `mathbook-data`의 `app/math-family.apk`에만 둬요.
- `dev/shell.apk`는 속이 빈 앱 틀이고, `dev/shell-src/`가 그 코드예요. 코드를 고쳐 올리면 Actions "비법노트 앱 틀"이 새 틀을 만들어 같은 가지에 올려요.
- `dev/cmp-apk.py`로 두 앱의 속이 같은지 볼 수 있어요.

## GitHub Actions
- 비법노트 앱 시험: 지금 소스로 임시 앱을 만들어 가상 태블릿에서 풀어 봐요.
- 수학 공책 목소리: `dev/voice.json`에 있는데 `voice/`에 없는 말을 만들어요.
