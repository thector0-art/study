# 수학 공책 검사 도구
이 저장소의 `math/`를 검사한다. 다른 곳의 것을 보려면 `MATH=.../math`를 준다.
화면을 쓰는 것은 playwright 필요: `NODE_PATH=$(npm root -g) node 파일`. 화면 그림은 /tmp 에 저장된다. 각각 1분 안에 끝난다.
- check-answers.js: 시우 기본이 아닌 유형의 답과 풀이 식 확인. "다른 것 1500"은 v6.단위(1 m³ = 1000000 cm³) 단위 환산을 못 읽어서 나오는 것이라 정상. 다른 유형이 나오면 고칠 것
- check-deep.js: 여러 단계 심화 유형의 답과 풀이 식 (다른 것 0이어야 함)
- sim-repeat.js: 90일 흉내. 같은 문제 비율, 섞는 비율, 1·3·7일 복습 간격. app.js에서 REV~pickList 사이를 잘라 쓰므로 그 부분을 옮기면 같이 고칠 것
- ui-score.js: 점수(30/15/0), 난이도 바뀜, 풀던 날 이어 가기, 설정 화면
- shop.js: 린우 점수(30/15), 옛 기록과 산 물건이 그대로인지, 꾸미기 물건 사기와 함께 쓰기
- sync-mock.js: 가짜 깃허브로 태블릿 세 대 기록 모으기, 토큰이 새지 않는지
- family-key-mock.js: 가짜 열쇠로 저절로 연결, 끊기, 다시 연결
- calendar.js, pin.js, offline.js, layout.js, sound.js: 달력, 비밀번호, 인터넷 없이, 화면 크기, 효과음. offline.js의 "저장된 파일 0"은 늘 나오는 글이고, 캐릭터 3명이 보이면 통과
- voice-check.js: 읽을 말이 모두 목소리 파일에 있는지
- voice-chunks.js, voice-index.js: 목소리 만들기(`math/README.md`의 목소리)
- ship.sh: 공개 앱 만들기, 서명, 올리기, 가상 태블릿 시험 시작
- english-data.js: 영어 자료와 문제 만들기, 말로 한 답 맞추기, 60일 흉내
- english.js: 영어 화면, 자판과 가짜 마이크, 점수, 부모님 화면, 예전 기록 이어받기. `ONLY=l|p|m`, `PORT=`로 나누어 함께 돌릴 수 있다
- voice-english.js: 영어 문제의 우리말 가운데 목소리 파일이 없는 것
- farm.js: 슈연린팜으로 하기. 고르기 조합, 아이들 기록이 그대로인지, 부모님 화면, 기록 모으기, 화면 크기
