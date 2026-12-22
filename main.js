// JavaScript principal do site Subsolo.
// Os recursos são inicializados após o HTML, pois este arquivo é carregado no fim da página.
(() => {
  {
    // Configurações da banda
    const WHATS = "5531996784868"; // número da banda com DDI, ex.: 5531999999999

    // Repertório: filtros e renderização
    const rep = {
      "Rock nacional": ["Pitty", "Charlie Brown Jr.", "Barão Vermelho", "Legião Urbana", "Paralamas do Sucesso", "Cazuza", "Raimundos", "Titãs", "Capital Inicial", "NX Zero"],
      "Pop e MPB": ["Vanessa da Mata", "Cássia Eller", "Tim Maia", "Roupa Nova", "Adele"],
      "Rock internacional": ["Rage Against the Machine", "System Of A Down", "Black Sabbath", "Metallica", "Aerosmith", "Bon Jovi", "Scorpions"]
    };
    const repCats = ["Tudo", ...Object.keys(rep)]; let repSel = "Tudo";
    const repChips = document.getElementById('repChips'), arts = document.getElementById('arts');
    function drawRep() {
      repChips.innerHTML = repCats.map(c => `<button class="chip" aria-pressed="${c === repSel}" data-c="${c}">${c}</button>`).join('');
      const list = Object.entries(rep).filter(([c]) => repSel === "Tudo" || c === repSel).flatMap(([c, a]) => a.map(x => [x, c]));
      arts.innerHTML = list.map(([a, c]) => `<span class="art">${a}${repSel === "Tudo" ? `<small>${c}</small>` : ""}</span>`).join('');
    }
    repChips.addEventListener('click', e => { const b = e.target.closest('.chip'); if (b) { repSel = b.dataset.c; drawRep() } }); drawRep();

    // Shows e galeria: filtros, lightbox e navegação
    const shows = [
      ["vivace", "Escolas", "Escola de Música Vivace"],
      ["palco1", "Festival", "Festa de Santa Rita"],
      ["casa", "Bares e clubes", "Clube Dom Pedro II"],
      ["bar", "Bares e clubes", "Lot 60"],
      ["nazare", "Festival", "Nazaré Rock Festival"],
      ["rita1", "Festival", "Rock in Rita"],
      ["rep1", "Bares e clubes", "República Refugiados"],
      ["unipac", "Escolas", "Unipac Lafaiete"],
      ["walnut", "Bares e clubes", "Cervejaria Walnut"],
      ["bar2", "Bares e clubes", "Mar D'morros"],
      ["kurumin", "Festival", "Festival Kurumin"],
      ["ifmg", "Escolas", "IFMG Ouro Branco"],
      ["ifmgc", "Escolas", "IFMG Congonhas"]
    ];
    const cities = ["Todos", "Festival", "Bares e clubes", "Escolas"]; let city = "Todos", view = [], cur = 0;
    const cityChips = document.getElementById('cityChips'), gal = document.getElementById('gal');
    function drawGal() {
      cityChips.innerHTML = cities.map(c => `<button class="chip" aria-pressed="${c === city}" data-c="${c}">${c}</button>`).join('');
      view = shows.filter(s => city === "Todos" || s[1] === city);
      gal.innerHTML = view.map(([f, c, e], i) => `<button class="shot" data-i="${i}" aria-label="Ampliar foto: ${e}"><img src="img/${f}.jpg" alt="${e}" loading="lazy"><span>${e}<em>${c}</em></span></button>`).join('');
    }
    cityChips.addEventListener('click', e => { const b = e.target.closest('.chip'); if (b) { city = b.dataset.c; drawGal() } });
    const lb = document.getElementById('lb'), lbBig = document.getElementById('lbBig'), lbCap = document.getElementById('lbCap');
    function openShot(i) { cur = (i + view.length) % view.length; const [f, c, e] = view[cur]; lbBig.innerHTML = `<img src="img/${f}.jpg" alt="${e}">`; lbCap.textContent = e; if (!lb.open) lb.showModal() }
    gal.addEventListener('click', e => { const b = e.target.closest('.shot'); if (b) openShot(+b.dataset.i) });
    document.getElementById('prev').onclick = () => openShot(cur - 1); document.getElementById('next').onclick = () => openShot(cur + 1);
    document.getElementById('close').onclick = () => lb.close();
    lb.addEventListener('click', e => { if (e.target === lb) lb.close() });
    document.addEventListener('keydown', e => { if (!lb.open) return; if (e.key === "ArrowLeft") openShot(cur - 1); if (e.key === "ArrowRight") openShot(cur + 1) });
    drawGal();

    // Formulário de contratação e geração das mensagens
    const ids = ["local", "cidade", "data", "hora", "tipo", "outro", "obs"], v = id => document.getElementById(id).value.trim();
    const out = document.getElementById('out'), wa = document.getElementById('wa'), st = document.getElementById('st');
    function fmt(d) { if (!d) return ""; const [y, m, dd] = d.split('-'); return `${dd}/${m}/${y}` }
    function build() {
      const t = ["Olá, Subsolo! Quero conversar sobre um show.",
        `Local: ${v('local') || "—"}`, `Cidade: ${v('cidade') || "—"}`, `Data: ${fmt(v('data')) || "—"}`, `Horário: ${v('hora') || "—"}`, `Tipo: ${v('tipo') === 'Outro' ? (v('outro') || 'Outro') : (v('tipo') || '—')}`];
      if (v('obs')) t.push(`Obs.: ${v('obs')}`);
      out.textContent = t.join("\n");
      wa.href = WHATS ? `https://wa.me/${WHATS}?text=${encodeURIComponent(out.textContent)}` : "#contratar";
      document.getElementById('em').href = `mailto:subsolo6767@gmail.com?subject=${encodeURIComponent('Contratação Subsolo')}&body=${encodeURIComponent(out.textContent)}`;
    }
    ids.forEach(id => document.getElementById(id).addEventListener('input', build));
    document.getElementById('tipo').addEventListener('change', () => { const o = v('tipo') === 'Outro'; document.getElementById('outroWrap').hidden = !o; if (o) document.getElementById('outro').focus(); build() }); build();
    wa.addEventListener('click', e => { if (!WHATS) { e.preventDefault(); st.textContent = "O WhatsApp da banda ainda não foi configurado nesta página." } });

    // Player de Melhores Momentos (vídeo local)
    {
      const f = document.getElementById('vf');
      if (f) {
        const fv = f.querySelector('video');
        const btn = f.querySelector('.vfplay');
        if (fv && btn) {
          btn.addEventListener('click', async () => {
            f.classList.add('on');
            fv.controls = true;
            try {
              await fv.play();
            } catch (erro) {
              console.error('Erro ao reproduzir Melhores Momentos:', erro);
              alert('Não foi possível reproduzir o vídeo. Verifique o arquivo melhores.mp4.');
            }
          });
        }
      }
    }

    // Player de vídeos em destaque e modal
    {
      const d = document.getElementById('vd');
      const player = document.getElementById('youtube-player');
      const t = document.getElementById('vdt');
      const youtubeVideos = {
        killing: "E-DwqqUre-U",
        equalize: "6VxMrSgeRLQ",
        toxicity: "g_0Uzl0naxE",
        dreamon: "3MAFHsrvufw",
        chip: "sujfwpAto2A",
        razoes: "yG7Z1Bw0bDE",
        estante: "IDjxUFaivFI",
        mascara: "atp_8vSFg8w",
        malandragem: "Dyachv4a-_w"
      };

      function limparPlayer() {
        player.innerHTML = '';
      }

      document.querySelector('.vtiles').addEventListener('click', e => {
        const b = e.target.closest('.vt');
        if (!b) return;
        limparPlayer();
        const videoId = youtubeVideos[b.dataset.v];
        if (videoId) {
          const iframe = document.createElement('iframe');
          iframe.src =
            `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
          iframe.title = b.dataset.t;
          iframe.allow =
            'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
          iframe.allowFullscreen = true;
          iframe.referrerPolicy = 'strict-origin-when-cross-origin';
          player.appendChild(iframe);
        } else {
          const video = document.createElement('video');
          video.controls = true;
          video.playsInline = true;
          video.src = `vid/${b.dataset.v}.mp4`;
          player.appendChild(video);
          video.play().catch(() => { });
        }
        t.textContent = b.dataset.t;
        d.showModal();
      });

      function fecharPlayer() {
        limparPlayer();
        d.close();
      }

      document.getElementById('vdc').onclick = fecharPlayer;
      d.addEventListener('click', e => {
        if (e.target === d) fecharPlayer();
      });
      d.addEventListener('close', limparPlayer);
    }

    // Componentes interativos complementares
    document.querySelectorAll('.mem').forEach(m => m.addEventListener('click', () => { const o = m.getAttribute('aria-expanded') === 'true'; document.querySelectorAll('.mem').forEach(x => x.setAttribute('aria-expanded', 'false')); m.setAttribute('aria-expanded', String(!o)) }));
    { const b = document.getElementById('vmb'), g = document.getElementById('vt'); b.onclick = () => { const o = g.hidden; g.hidden = !o; b.textContent = o ? 'Ver menos' : 'Ver mais vídeos'; b.setAttribute('aria-expanded', String(o)); if (!o) document.getElementById('videos').scrollIntoView({ behavior: 'smooth' }) }; }
    document.querySelectorAll('.hs').forEach(h => {
      const sc = h.querySelector('.gal,.vtiles'), l = h.querySelector('.ar.l'), r = h.querySelector('.ar.r'); let W = 0, busy = false;
      const jump = x => { sc.style.scrollBehavior = 'auto'; sc.scrollLeft = x; requestAnimationFrame(() => sc.style.scrollBehavior = '') };
      const setup = () => {
        busy = true; sc.querySelectorAll('.clone').forEach(c => c.remove()); const o = [...sc.children]; W = 0;
        if (o.length && sc.clientWidth) {
          const mk = () => o.map(n => { const c = n.cloneNode(true); c.classList.add('clone'); c.setAttribute('aria-hidden', 'true'); c.tabIndex = -1; return c });
          const pre = mk(), post = mk(); sc.prepend(...pre); sc.append(...post); W = post[0].offsetLeft - o[0].offsetLeft; if (W <= sc.clientWidth) { [...pre, ...post].forEach(c => c.remove()); W = 0 } else jump(W)
        }
        const show = W > 0 || sc.scrollWidth > sc.clientWidth + 5; l.hidden = r.hidden = !show; mo.takeRecords(); busy = false
      };
      const fix = () => { if (!W) return; if (sc.scrollLeft < W * .5) jump(sc.scrollLeft + W); else if (sc.scrollLeft > W * 1.5) jump(sc.scrollLeft - W) };
      let t; sc.addEventListener('scroll', () => { clearTimeout(t); t = setTimeout(fix, 140) }, { passive: true });
      l.onclick = () => { fix(); sc.scrollBy({ left: -sc.clientWidth * .8 }) }; r.onclick = () => { fix(); sc.scrollBy({ left: sc.clientWidth * .8 }) };
      const mo = new MutationObserver(() => { if (!busy) setup() }); mo.observe(sc, { childList: true });
      let lw = 0; new ResizeObserver(() => { if (sc.clientWidth !== lw) { lw = sc.clientWidth; setup() } }).observe(sc); setup()
    });
    const youtubeVideos = {
      killing: "E-DwqqUre-U",
      equalize: "6VxMrSgeRLQ",
      toxicity: "g_0Uzl0naxE",
      dreamon: "3MAFHsrvufw",
      chip: "sujfwpAto2A",
      razoes: "yG7Z1Bw0bDE",
      estante: "IDjxUFaivFI",
      mascara: "atp_8vSFg8w",
      malandragem: "Dyachv4a-_w"
    };
    document.addEventListener('play', e => { for (const v of document.querySelectorAll('video')) if (v !== e.target) v.pause() }, true);
    document.getElementById('copy').addEventListener('click', async () => { try { await navigator.clipboard.writeText(out.textContent); st.textContent = "Mensagem copiada." } catch (err) { st.textContent = "Não deu para copiar: selecione o texto e copie manualmente." } });
  }
})();
