/* 말로 답하기. 아이 목소리를 태블릿 밖으로 보내지 않는 음성 인식만 쓴다(2027-01-01 사용자 결정).
   - 앱: 안드로이드의 기기 안 음성 인식(createOnDeviceSpeechRecognizer)
   - 웹: 브라우저가 기기 안에서만 알아듣는다고 약속하는 경우(processLocally)에만
   둘 다 없으면 state가 'off'이고, 말하기 단추를 보여 주지 않는다. 보통 음성 인식(서버로 보낼 수 있는 것)으로 바꾸어 쓰지 않는다 */
window.Mic = (() => {
  'use strict';
  const A = window.AndroidApp, SR = window.SpeechRecognition || window.webkitSpeechRecognition, M = { state: 'off' };
  const WHY = { deny: '마이크를 쓸 수 없어요. 설정에서 마이크를 허용해 주세요.', model: '말을 알아듣는 파일을 받고 있어요. 조금 뒤에 다시 눌러 주세요.', none: '잘 못 들었어요. 한 번 더 말하거나 눌러서 답해 주세요.', fail: '이 태블릿에서는 말로 답할 수 없어요. 눌러서 답해 주세요.' };
  let cur = null, n = 0; const no = {}; /* 이 기기가 못 알아듣는 말(ko-KR, en-US) */
  const end = (c, r) => { if (cur !== c) return; cur = null; clearTimeout(c.t); c.done(r); };
  if (A && A.micReady) {
    try { if (A.micReady()) M.state = 'app'; } catch (e) { }
    /* 안드로이드 쪽에서 부른다: kind는 ready, part, done, error */
    M.from = (id, kind, data) => { const c = cur; if (!c || c.id !== +id) return; if (kind === 'ready') c.on(''); else if (kind === 'part') c.on(data[0] || ''); else if (kind === 'done') end(c, data.length ? { heard: data } : { why: WHY.none }); else { if (data[0] === 'fail') no[c.lang] = 1; end(c, { why: WHY[data[0]] || WHY.none, off: data[0] === 'fail' }); } };
  } else if (SR && 'processLocally' in SR.prototype && SR.available && navigator.userAgentData && !navigator.userAgentData.mobile && navigator.userAgentData.brands.some(b => b.brand === 'Google Chrome')) {
    /* 컴퓨터 크롬에서만. 음성 인식이 빠진 크로미움 브라우저는 available()을 부르기만 해도 화면이 꺼진다(159에서 확인) */
    M.state = 'web';
  }
  M.ready = async lang => { if (M.state !== 'web') return M.state === 'app' && !no[lang]; try { const o = { langs: [lang], processLocally: true }, a = await SR.available(o); if (a === 'available') return true; if (a === 'downloadable' && SR.install) SR.install(o).catch(() => { }); } catch (e) { } return false; };
  /* 듣기 시작. on(지금까지 들은 말), done({heard: [후보]} 또는 {why: 까닭}) */
  M.listen = (lang, on, done) => {
    M.stop(); const c = cur = { id: ++n, lang, on, done }; c.t = setTimeout(() => { const s = c.stop; end(c, { why: WHY.none }); if (s) s(); }, 15000);
    if (M.state === 'app') { c.stop = () => A.micStop(); A.micStart(String(c.id), lang); return; }
    if (M.state !== 'web') return end(c, { why: WHY.fail, off: true });
    const r = new SR(); r.lang = lang; r.processLocally = true; r.interimResults = true; r.maxAlternatives = 5; c.stop = () => { try { r.abort(); } catch (e) { } };
    r.onstart = () => on(''); r.onresult = e => { const x = e.results[e.results.length - 1], l = Array.from(x, y => y.transcript); if (x.isFinal) end(c, { heard: l }); else on(l[0] || ''); };
    r.onerror = e => end(c, { why: e.error === 'not-allowed' ? WHY.deny : e.error === 'language-not-supported' ? WHY.model : WHY.none }); r.onend = () => end(c, { why: WHY.none }); try { r.start(); } catch (e) { end(c, { why: WHY.fail }); }
  };
  M.stop = () => { const c = cur; if (!c) return; cur = null; clearTimeout(c.t); if (c.stop) c.stop(); };
  document.addEventListener('visibilitychange', () => { if (document.hidden) M.stop(); });
  return M;
})();
