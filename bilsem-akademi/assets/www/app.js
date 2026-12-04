/* BİLSEM Akademi – uygulama mantığı */
(function () {
  'use strict';

  const app = document.getElementById('app');
  const PASS = 60; // sonraki dersi açmak için gereken başarı yüzdesi
  const EXAM_SIZE = 20;
  const KEY = 'bilsem_akademi_v1';

  // ---------------- Kalıcı veri ----------------
  let store;
  try { store = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { store = {}; }
  store.lessons = store.lessons || {};
  store.muted = !!store.muted;
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {} };

  const best = (id) => (store.lessons[id] && store.lessons[id].best) || 0;
  const watched = (id) => !!(store.lessons[id] && store.lessons[id].watched);
  const passed = (id) => best(id) >= PASS;
  const unlocked = (id) => id === 1 || passed(id - 1);
  const examUnlocked = () => LESSONS.every((l) => passed(l.id));
  const starsFor = (p) => (p >= 90 ? 3 : p >= 75 ? 2 : p >= PASS ? 1 : 0);
  const starStr = (n) => '⭐'.repeat(n) + '☆'.repeat(3 - n);
  const totalStars = () => LESSONS.reduce((s, l) => s + starsFor(best(l.id)), 0);

  // ---------------- Ses efektleri ----------------
  let actx = null;
  function tone(freqs, dur) {
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      freqs.forEach((f, i) => {
        const o = actx.createOscillator();
        const g = actx.createGain();
        o.type = 'sine';
        o.frequency.value = f;
        const t = actx.currentTime + i * dur;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.25, t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        o.connect(g).connect(actx.destination);
        o.start(t);
        o.stop(t + dur + 0.02);
      });
    } catch (e) {}
  }
  const sfxOk = () => tone([660, 880, 1175], 0.11);
  const sfxBad = () => tone([300, 220], 0.18);
  const vibrate = (ms) => { try { navigator.vibrate && navigator.vibrate(ms); } catch (e) {} };

  // ---------------- Sesli anlatım (TTS) ----------------
  // Android'de yerel TextToSpeech köprüsü (AndroidTTS), tarayıcıda speechSynthesis kullanılır.
  let ttsToken = 0;
  let ttsCb = null;
  let ttsSafety = null;
  window.onTtsDone = function (id) {
    if (String(id) === String(ttsToken) && ttsCb) { const cb = ttsCb; ttsCb = null; clearTimeout(ttsSafety); cb(); }
  };
  function trVoice() {
    if (!('speechSynthesis' in window)) return null;
    return speechSynthesis.getVoices().find((v) => /^tr/i.test(v.lang)) || null;
  }
  if ('speechSynthesis' in window) speechSynthesis.onvoiceschanged = () => {};
  function nativeReady() {
    try { return !!(window.AndroidTTS && window.AndroidTTS.isReady()); } catch (e) { return false; }
  }
  const estimate = (text) => Math.max(3500, text.length * 68);

  function speak(text, onDone) {
    stopSpeech();
    const my = ++ttsToken;
    const est = estimate(text);
    const finish = () => { if (my === ttsToken && ttsCb) { const cb = ttsCb; ttsCb = null; clearTimeout(ttsSafety); cb(); } };
    ttsCb = onDone || (() => {});
    if (store.muted) { ttsSafety = setTimeout(finish, est); return est; }
    if (nativeReady()) {
      window.AndroidTTS.speak(text, String(my));
      ttsSafety = setTimeout(finish, est * 1.7 + 2500);
      return est;
    }
    const v = trVoice();
    if (v) {
      const u = new SpeechSynthesisUtterance(text);
      u.voice = v; u.lang = v.lang; u.rate = 0.95; u.pitch = 1.05;
      u.onend = finish; u.onerror = finish;
      speechSynthesis.speak(u);
      ttsSafety = setTimeout(finish, est * 1.7 + 2500);
      return est;
    }
    ttsSafety = setTimeout(finish, est);
    return est;
  }
  function stopSpeech() {
    ttsToken++;
    ttsCb = null;
    clearTimeout(ttsSafety);
    try { if (window.AndroidTTS) window.AndroidTTS.stop(); } catch (e) {}
    try { if ('speechSynthesis' in window) speechSynthesis.cancel(); } catch (e) {}
  }
  function sayOnce(text) { // soru okuma: bitişi beklenmez
    if (store.muted) return;
    stopSpeech();
    if (nativeReady()) { window.AndroidTTS.speak(text, 'q' + (++ttsToken)); return; }
    const v = trVoice();
    if (v) { const u = new SpeechSynthesisUtterance(text); u.voice = v; u.lang = v.lang; u.rate = 0.95; speechSynthesis.speak(u); }
  }
  const plain = (html) => { const d = document.createElement('div'); d.innerHTML = html; return d.textContent; };

  // ---------------- Yardımcılar ----------------
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const lessonById = (id) => LESSONS.find((l) => l.id === id);
  let timers = [];
  const later = (fn, ms) => { const t = setTimeout(fn, ms); timers.push(t); return t; };
  const clearTimers = () => { timers.forEach(clearTimeout); timers = []; };

  let route = { name: 'home' };
  function go(r) {
    clearTimers();
    stopSpeech();
    route = r;
    window.scrollTo(0, 0);
    render();
  }
  function render() {
    if (route.name === 'home') return renderHome();
    if (route.name === 'video') return renderVideo(route.id);
    if (route.name === 'quiz') return renderQuiz();
    if (route.name === 'result') return renderResult();
  }
  // Android geri tuşu: true -> uygulama içinde geri gidildi, false -> uygulamadan çık
  window.appBack = function () {
    if (route.name === 'home') return false;
    if (route.name === 'quiz' && !confirm('Testten çıkmak istiyor musun? İlerlemen kaydedilmeyecek.')) return true;
    go({ name: 'home' });
    return true;
  };

  // ---------------- Ana sayfa ----------------
  function renderHome() {
    const done = LESSONS.filter((l) => passed(l.id)).length;
    const exam = store.exam ? store.exam.best : null;
    app.innerHTML = `
      <div class="top">
        <h1>🎓 BİLSEM Akademi</h1>
        <p>10 derste düşünme becerilerini geliştir!</p>
        <div class="stats">
          <div class="stat"><b>${done}/10</b><span>Tamamlanan</span></div>
          <div class="stat"><b>${totalStars()}</b><span>Yıldız</span></div>
          <div class="stat"><b>${exam === null ? '–' : '%' + exam}</b><span>Deneme</span></div>
        </div>
        <div class="pbar"><i style="width:${done * 10}%"></i></div>
      </div>
      <div class="wrap">
        <details class="info">
          <summary>📅 Eğitim programı nasıl uygulanır?</summary>
          <ol>
            <li>Her gün <b>1 ders</b> çalış (yaklaşık 20 dakika).</li>
            <li>Önce anlatım videosunu sonuna kadar izle, sonra soruları çöz.</li>
            <li>Bir dersten en az <b>%${PASS}</b> alınca sonraki ders açılır. 3 yıldız için %90’ı hedefle!</li>
            <li>Yanlış yaptığın soruların açıklamalarını oku; ertesi gün o dersi bir kez daha çöz.</li>
            <li>10 dersi bitirince <b>Genel Deneme Sınavı</b> açılır.</li>
          </ol>
          <p style="margin:8px 0 0">BİLSEM tanılama süreci; dikkat, görsel–uzamsal düşünme, mantık, sayısal ve sözel akıl yürütme becerilerini ölçer. Bu program bu becerileri adım adım çalıştırır. Ezber değil, <b>düşünme yolu</b> öğretir.</p>
        </details>
        ${LESSONS.map((l) => {
          const u = unlocked(l.id);
          const b = best(l.id);
          const right = !u ? '🔒' : b ? `<div>${starStr(starsFor(b))}</div><div style="font-size:12px;color:var(--muted);font-weight:800">%${b}</div>` : '▶️';
          return `<button class="lesson ${u ? '' : 'locked'}" style="--c:${l.color}" data-id="${l.id}">
              <div class="ic">${l.icon}</div>
              <div class="tx"><div class="day">${l.id}. Gün</div><div class="nm">${esc(l.title)}</div><div class="gl2">${esc(l.goal)}</div></div>
              <div class="st">${right}</div>
            </button>`;
        }).join('')}
        <button class="lesson exam ${examUnlocked() ? '' : 'locked'}" data-exam="1">
          <div class="ic">🏆</div>
          <div class="tx"><div class="day">11. Gün</div><div class="nm">Genel Deneme Sınavı</div><div class="gl2">Tüm derslerden karışık ${EXAM_SIZE} soru</div></div>
          <div class="st">${examUnlocked() ? (exam === null ? '▶️' : '%' + exam) : '🔒'}</div>
        </button>
        <button class="btn ghost" id="mute">${store.muted ? '🔇 Sesli anlatım kapalı' : '🔊 Sesli anlatım açık'}</button>
      </div>`;
    app.querySelectorAll('.lesson[data-id]').forEach((b) =>
      b.addEventListener('click', () => {
        const id = +b.dataset.id;
        if (!unlocked(id)) return toast(`Bu ders, ${id - 1}. dersten en az %${PASS} alınca açılır.`);
        go({ name: 'video', id });
      })
    );
    app.querySelector('[data-exam]').addEventListener('click', () => {
      if (!examUnlocked()) return toast('Deneme sınavı 10 dersi tamamlayınca açılır.');
      startQuiz('exam');
    });
    app.querySelector('#mute').addEventListener('click', () => { store.muted = !store.muted; save(); renderHome(); });
  }

  function toast(msg) {
    const t = document.createElement('div');
    t.textContent = msg;
    t.style.cssText = 'position:fixed;left:50%;bottom:28px;transform:translateX(-50%);background:#1f1d3a;color:#fff;padding:12px 18px;border-radius:14px;font-weight:700;z-index:20;max-width:90%;text-align:center;animation:drop .3s both';
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 2600);
  }

  // ---------------- Video (animasyonlu anlatım) ----------------
  let player = null;
  function renderVideo(id) {
    const L = lessonById(id);
    player = { L, i: 0, playing: true, ended: false };
    app.innerHTML = `
      <div class="top" style="background:linear-gradient(135deg, ${L.color}, #3a2fb8)">
        <div class="topbar"><button class="back" id="bk">‹</button><h2>${L.icon} ${esc(L.title)}</h2></div>
      </div>
      <div class="player" style="--c:${L.color}">
        <div class="stage" id="stage"></div>
        <div class="segs">${L.scenes.map((_, k) => `<div class="seg" data-k="${k}"><i></i></div>`).join('')}</div>
        <div class="caption" id="cap"></div>
        <div class="ctrls">
          <button class="cb" id="prev">⏮</button>
          <button class="cb main" id="play">⏸</button>
          <button class="cb" id="next">⏭</button>
          <button class="cb" id="snd">${store.muted ? '🔇' : '🔊'}</button>
        </div>
      </div>
      <button class="btn" style="--c:${L.color}" id="toQuiz">📝 Sorulara Geç (${L.questions.length} soru)</button>
      <p style="text-align:center;color:var(--muted);font-size:13px;margin:0 16px">Dersi izledikten sonra soruları çöz. İstersen videoyu ileri–geri sarabilirsin.</p>`;
    app.querySelector('#bk').onclick = () => go({ name: 'home' });
    app.querySelector('#prev').onclick = () => showScene(Math.max(0, player.i - 1));
    app.querySelector('#next').onclick = () => (player.i < L.scenes.length - 1 ? showScene(player.i + 1) : endVideo());
    app.querySelector('#play').onclick = togglePlay;
    app.querySelector('#snd').onclick = (e) => {
      store.muted = !store.muted; save();
      e.currentTarget.textContent = store.muted ? '🔇' : '🔊';
      showScene(player.i);
    };
    app.querySelector('#toQuiz').onclick = () => { markWatched(id); startQuiz(id); };
    showScene(0);
  }
  function markWatched(id) { store.lessons[id] = Object.assign({}, store.lessons[id], { watched: true }); save(); }

  function showScene(i) {
    const { L } = player;
    clearTimers();
    player.i = i;
    player.ended = false;
    player.playing = true;
    const sc = L.scenes[i];
    const stage = app.querySelector('#stage');
    stage.innerHTML = `<div class="badge">${i + 1} / ${L.scenes.length}</div><div class="scn">${esc(sc.t)}</div><div class="vis">${sc.v}</div>`;
    app.querySelector('#cap').textContent = sc.s;
    app.querySelector('#play').textContent = '⏸';
    const dur = estimate(sc.s);
    app.querySelectorAll('.seg').forEach((s, k) => {
      s.className = 'seg' + (k < i ? ' done' : '');
      s.querySelector('i').style.animation = 'none';
      void s.offsetWidth;
      s.querySelector('i').style.animation = '';
    });
    const cur = app.querySelector(`.seg[data-k="${i}"]`);
    cur.style.setProperty('--dur', dur + 'ms');
    cur.classList.add('run');
    // Sahne görselleri belirdikten sonra anlatım başlar
    later(() => {
      speak(sc.s, () => {
        cur.classList.remove('run');
        cur.classList.add('done');
        later(() => {
          if (!player.playing) return;
          if (player.i < L.scenes.length - 1) showScene(player.i + 1);
          else endVideo();
        }, 900);
      });
    }, 500);
  }
  function togglePlay() {
    if (player.ended) return showScene(0);
    const btn = app.querySelector('#play');
    const cur = app.querySelector(`.seg[data-k="${player.i}"]`);
    if (player.playing) {
      player.playing = false;
      clearTimers();
      stopSpeech();
      cur.classList.add('paused');
      btn.textContent = '▶️';
    } else {
      showScene(player.i); // sahneyi baştan anlat
    }
  }
  function endVideo() {
    const { L } = player;
    player.ended = true;
    player.playing = false;
    markWatched(L.id);
    app.querySelectorAll('.seg').forEach((s) => (s.className = 'seg done'));
    app.querySelector('#play').textContent = '🔁';
    const stage = app.querySelector('#stage');
    const end = document.createElement('div');
    end.className = 'end';
    end.innerHTML = `<div class="big">🎉</div><div style="font-size:20px;font-weight:900">Ders bitti!</div>
      <button class="btn small" style="--c:${L.color}" id="eq">📝 Sorulara Geç</button>
      <button class="btn small ghost" id="er">🔁 Tekrar İzle</button>`;
    stage.appendChild(end);
    end.querySelector('#eq').onclick = () => startQuiz(L.id);
    end.querySelector('#er').onclick = () => showScene(0);
    speak('Harika! Ders bitti. Şimdi öğrendiklerini sorularla deneyelim.', () => {});
  }

  // ---------------- Test ----------------
  let quiz = null;
  function startQuiz(id) {
    let qs, color, title;
    if (id === 'exam') {
      const pool = [];
      LESSONS.forEach((l) => l.questions.forEach((q) => pool.push(Object.assign({ from: l.title }, q))));
      qs = shuffle(pool).slice(0, EXAM_SIZE);
      color = '#ff9f1c';
      title = 'Genel Deneme';
    } else {
      const L = lessonById(id);
      qs = L.questions.slice();
      color = L.color;
      title = L.title;
    }
    quiz = {
      id, title, color,
      qs: qs.map((q) => {
        const idx = q.o.map((_, k) => k);
        return Object.assign({}, q, { order: q.fixed ? idx : shuffle(idx) });
      }),
      i: 0, right: 0, wrong: [], answered: false,
    };
    go({ name: 'quiz' });
  }

  function renderQuiz() {
    const z = quiz;
    const q = z.qs[z.i];
    z.answered = false;
    app.innerHTML = `
      <div class="top" style="background:linear-gradient(135deg, ${z.color}, #3a2fb8);padding-bottom:18px">
        <div class="topbar"><button class="back" id="bk">✕</button><h2>${esc(z.title)}</h2></div>
      </div>
      <div class="qhead" style="--c:${z.color}">
        <div class="qprog"><i style="width:${(z.i / z.qs.length) * 100}%"></i></div>
        <div class="qnum">${z.i + 1}/${z.qs.length}</div>
      </div>
      <div class="qcard">
        <div class="qtext"><span>${esc(q.q)}</span><button class="say" id="say" title="Soruyu oku">🔊</button></div>
        ${q.v ? `<div class="qvis">${q.v}</div>` : ''}
        <div id="memo"></div>
      </div>
      <div class="opts" id="opts"></div>
      <div id="fb"></div>`;
    app.querySelector('#bk').onclick = () => window.appBack();
    app.querySelector('#say').onclick = () => sayOnce(q.q);

    if (q.memo) {
      const box = app.querySelector('#memo');
      let left = q.memo.sec;
      box.innerHTML = `<div class="qvis">${q.memo.v}</div><div class="memo-timer">Aklında tut! <b id="cd">${left}</b> sn</div>`;
      const tick = () => {
        left--;
        const cd = app.querySelector('#cd');
        if (left > 0) { if (cd) cd.textContent = left; later(tick, 1000); }
        else { box.innerHTML = `<div class="memo-timer">🙈 Resimler gizlendi. Şimdi cevapla!</div>`; showOptions(q); }
      };
      later(tick, 1000);
    } else {
      showOptions(q);
    }
  }

  function showOptions(q) {
    const z = quiz;
    const box = app.querySelector('#opts');
    const letters = ['A', 'B', 'C', 'D'];
    const isLong = q.order.some((k) => plain(q.o[k]).length > 9);
    box.innerHTML = q.order
      .map((k, pos) => `<button class="opt ${isLong ? 'long' : ''}" data-k="${k}" style="animation:pop .3s ${pos * 0.07}s both"><span class="k">${letters[pos]}</span><span class="ov">${q.o[k]}</span></button>`)
      .join('');
    box.querySelectorAll('.opt').forEach((b) => b.addEventListener('click', () => answer(q, +b.dataset.k)));
  }

  function answer(q, k) {
    const z = quiz;
    if (z.answered) return;
    z.answered = true;
    stopSpeech();
    const ok = k === q.a;
    app.querySelectorAll('.opt').forEach((b) => {
      const bk = +b.dataset.k;
      b.style.animation = '';
      if (bk === q.a) b.classList.add('ok'); // doğru cevap her zaman yeşil
      else if (bk === k) b.classList.add('bad'); // yanlış seçilen kırmızı
      else b.classList.add('dim');
    });
    if (ok) { z.right++; sfxOk(); vibrate(30); }
    else { z.wrong.push({ q, picked: k }); sfxBad(); vibrate([60, 40, 60]); }
    const praise = ['Harika! 🎉', 'Süpersin! 🌟', 'Doğru! 👏', 'Mükemmel! 🚀', 'Bravo! 🏅'];
    const fb = app.querySelector('#fb');
    const last = z.i === z.qs.length - 1;
    fb.innerHTML = `
      <div class="feedback ${ok ? 'ok' : 'bad'}"><b>${ok ? praise[Math.floor(Math.random() * praise.length)] : 'Yanlış cevap 😕'}</b>${
        ok ? '' : `Doğru cevap: <span style="font-weight:900">${q.o[q.a]}</span><br>`
      }💡 ${q.e}</div>
      <button class="btn" style="--c:${z.color}" id="nx">${last ? '🏁 Sonucu Gör' : 'Sonraki Soru ➜'}</button>`;
    app.querySelector('.qprog i').style.width = ((z.i + 1) / z.qs.length) * 100 + '%';
    app.querySelector('#nx').onclick = () => {
      if (last) return finishQuiz();
      z.i++;
      renderQuiz();
      window.scrollTo(0, 0);
    };
    fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function finishQuiz() {
    const z = quiz;
    const pct = Math.round((z.right / z.qs.length) * 100);
    z.pct = pct;
    if (z.id === 'exam') {
      store.exam = { best: Math.max(pct, (store.exam && store.exam.best) || 0), last: pct };
      z.wasNewUnlock = false;
    } else {
      const before = passed(z.id);
      const prev = store.lessons[z.id] || {};
      store.lessons[z.id] = Object.assign({}, prev, { best: Math.max(pct, prev.best || 0), last: pct, watched: true });
      z.wasNewUnlock = !before && passed(z.id) && z.id < 10;
    }
    save();
    go({ name: 'result' });
  }

  function confetti() {
    const c = document.createElement('div');
    c.className = 'confetti';
    const cols = ['#ff7a59', '#ffd166', '#6bcb77', '#4d96ff', '#c77dff', '#f15bb5'];
    for (let i = 0; i < 60; i++) {
      const p = document.createElement('i');
      p.style.left = Math.random() * 100 + '%';
      p.style.background = cols[i % cols.length];
      p.style.animationDuration = 1.8 + Math.random() * 1.8 + 's';
      p.style.animationDelay = Math.random() * 0.6 + 's';
      c.appendChild(p);
    }
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 4200);
  }

  function renderResult() {
    const z = quiz;
    const pct = z.pct;
    const st = starsFor(pct);
    const isExam = z.id === 'exam';
    const ok = pct >= PASS;
    const msg = pct >= 90 ? 'Muhteşem! Bu konuda ustalaştın! 🏆'
      : pct >= 75 ? 'Çok iyi! Biraz daha pratikle 3 yıldız senin! 💪'
      : ok ? 'Geçtin! Yanlışlarının açıklamalarını oku ve tekrar dene. 👍'
      : `Neredeyse! Videoyu tekrar izle ve yeniden dene. Geçmek için %${PASS} gerekli. 🌱`;
    app.innerHTML = `
      <div class="top" style="background:linear-gradient(135deg, ${z.color}, #3a2fb8);padding-bottom:18px">
        <div class="topbar"><button class="back" id="bk">‹</button><h2>${esc(z.title)} – Sonuç</h2></div>
      </div>
      <div class="result" style="--c:${z.color}">
        <div class="stars">${[0, 1, 2].map((k) => `<span style="--d:${k}">${k < st ? '⭐' : '☆'}</span>`).join('')}</div>
        <div class="score">%${pct}</div>
        <div class="msg">${z.right} / ${z.qs.length} doğru</div>
        <p class="msg" style="font-size:16px">${msg}</p>
        ${z.wasNewUnlock ? `<p style="font-weight:900;color:var(--ok-d)">🔓 ${z.id + 1}. ders açıldı!</p>` : ''}
        ${!isExam && z.id === 10 && ok && examUnlocked() ? `<p style="font-weight:900;color:var(--ok-d)">🏆 Genel Deneme Sınavı açıldı!</p>` : ''}
      </div>
      ${!isExam && ok && z.id < 10 ? `<button class="btn" style="--c:${lessonById(z.id + 1).color}" id="nextL">➜ ${z.id + 1}. Derse Geç</button>` : ''}
      ${!isExam && ok && z.id === 10 && examUnlocked() ? `<button class="btn" style="--c:#ff9f1c" id="toExam">🏆 Deneme Sınavına Başla</button>` : ''}
      <button class="btn ${ok ? 'ghost' : ''}" style="--c:${z.color}" id="again">🔁 Tekrar Çöz</button>
      ${isExam ? '' : `<button class="btn ghost" id="rewatch">🎬 Videoyu Tekrar İzle</button>`}
      <button class="btn ghost" id="home">🏠 Ana Sayfa</button>
      ${z.wrong.length ? `<div class="review"><h3>📌 Yanlışlarını gözden geçir</h3>${z.wrong.map((w) => `
        <div class="rv"><b>${esc(w.q.q)}</b>
        Senin cevabın: <span style="color:var(--bad);font-weight:800">${w.q.o[w.picked]}</span> &nbsp;
        Doğru: <span class="ra">${w.q.o[w.q.a]}</span><br><span style="color:var(--muted)">💡 ${w.q.e}</span></div>`).join('')}</div>` : ''}`;
    if (ok) { confetti(); tone([523, 659, 784, 1047], 0.13); }
    const on = (sel, fn) => { const el = app.querySelector(sel); if (el) el.onclick = fn; };
    on('#bk', () => go({ name: 'home' }));
    on('#home', () => go({ name: 'home' }));
    on('#again', () => startQuiz(z.id));
    on('#rewatch', () => go({ name: 'video', id: z.id }));
    on('#nextL', () => go({ name: 'video', id: z.id + 1 }));
    on('#toExam', () => startQuiz('exam'));
  }

  render();
})();
