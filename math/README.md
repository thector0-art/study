# 수학 공책

2027-01-01에 playground 저장소의 `math/`(커밋 82a537b)에서 옮겨 왔어요.

- 화면과 문제: `index.html`, `app.js`(화면), `problems.js`(문제), `net.js`(태블릿 기록 모으기), `scene.js`·`avatar.js`·`people.js`·`rides.js`·`toys.js`(3D), `say.js`(읽어 주기), `voice/`(목소리 mp3)
- `app/math.apk`: 열쇠가 없는 공개용 앱 5판
- `dev/`: 앱을 만들고 시험할 때만 쓰는 것. 앱 안에는 들어가지 않아요.

웹 파일을 고치면 `sw.js`의 `CACHE` 번호를 하나 올려요(`dev/tests/offline.js`의 번호도 같이).

## 꼭 지킬 것
- **이미 낸 문제를 만드는 함수(유형)는 고치거나 지우지 않아요.** 기록에는 유형 이름과 seed만 있어서, 바꾸면 옛 기록의 문제가 달라져요. 그만 낼 유형은 `problems.js`의 `OLDT`에 넣어요.
- 기록 이름(localStorage `mathbook-v1`, IndexedDB `mathbook`)을 바꾸지 않아요. 바꾸면 기록이 사라진 것처럼 보여요.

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
- `dev/shell.apk`는 놀이터 앱에서 게임을 뺀 틀이고, `dev/shell-src/`는 그 틀의 원본 코드예요(참고용).
- `dev/cmp-apk.py`로 두 앱의 속이 같은지 볼 수 있어요.

## GitHub Actions (직접 눌렀을 때만 돌아요)
- 수학 공책 앱 시험: `app/math.apk`를 가상 태블릿에서 풀어 봐요.
- 수학 공책 목소리: `dev/voice.json`에 있는데 `voice/`에 없는 말을 만들어요.
