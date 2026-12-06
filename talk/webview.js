/* 노네임 톡톡 웹뷰 공용 도우미 (한결 12/6)
 * - 값은 /talk/menu.json 의 webview 칸 한 곳에서 읽는다. 못 읽으면 쪽 안 <script id="fallback"> 값으로.
 * - [닫기]는 톡톡 웹뷰 안(끼워 넣은 창 + 네이버 스크립트가 다 읽힘)일 때만 보인다. 일반 창에선 숨김.
 * - 손님 식별값을 주소·저장소에 쓰지 않는다(이 쪽은 아무것도 저장하지 않음).
 */
(function () {
  var NN = (window.NNTalk = {})

  NN.load = function (key) {
    var fb = null
    try { fb = JSON.parse(document.getElementById('fallback').textContent) } catch (e) {}
    return fetch('/talk/menu.json', { cache: 'no-cache' })
      .then(function (r) { return r.ok ? r.json() : null })
      .then(function (j) { return (j && j.webview && j.webview[key]) || fb })
      .catch(function () { return fb })
  }

  NN.esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
    })
  }
  // 굵은 글(<b>)만 살리고 나머지 태그는 글자로
  NN.rich = function (s) { return NN.esc(s).replace(/&lt;(\/?)b&gt;/g, '<$1b>') }

  NN.won = function (n) { return Number(n).toLocaleString('ko-KR') + '원' }
  NN.has = function (n) { return typeof n === 'number' && n > 0 }

  // 톡톡 웹뷰 스크립트가 다 읽히면 불림 — 끼워 넣은 창 안일 때만 [닫기]를 보인다
  window.webviewAsyncInit = function () {
    var inFrame = false
    try { inFrame = window.self !== window.top } catch (e) { inFrame = true }
    if (!inFrame || !window.TalkWebview) return
    var bar = document.getElementById('closeBar')
    if (!bar) return
    bar.hidden = false
    document.body.classList.add('has-close')
    document.getElementById('closeBtn').addEventListener('click', function () { window.TalkWebview.close() })
  }
})()
