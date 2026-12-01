/* Sugestões dos usuários: formulário próprio que envia as respostas ao Google Forms.
   - Abre sozinho depois de qualquer PDF gerado (window.askFeedback()).
   - Usa os tokens de cor do tema ativo (--paper, --ink, --line, --accent, --input-*).
   CONFIGURAÇÃO: veja README, seção "Formulário de sugestões". */
(function () {
  'use strict';

  const FORM_ID = '1FAIpQLSft3Cnvm7YDPX47AdIC5_z1g66DMQKqMYVxAoU3Dj8XL1QYpA';
  const FORM_URL = 'https://docs.google.com/forms/d/e/' + FORM_ID + '/viewform';
  const ACTION = 'https://docs.google.com/forms/d/e/' + FORM_ID + '/formResponse';

  /* Cole aqui o "link pré-preenchido" do Google Forms (ver README). Preencha os campos do
     formulário com as palavras: nome, email, sugestao. O código lê os números "entry.N". */
  const PREFILL_LINK = '';

  const KEY_DONE = 'feedbackDone', KEY_OPTOUT = 'feedbackOptOut';
  const get = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const set = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };

  function parseEntries(link) {
    const map = {};
    (link.match(/entry\.\d+=[^&#]*/g) || []).forEach(p => {
      const [k, v] = p.split('=');
      const name = decodeURIComponent(v.replace(/\+/g, ' ')).trim().toLowerCase();
      if (['nome', 'email', 'sugestao'].includes(name)) map[name] = k;
    });
    return map;
  }
  const ENTRIES = parseEntries(PREFILL_LINK);
  const NATIVE = !!ENTRIES.sugestao;   // sem os IDs dos campos, usa o formulário incorporado como alternativa

  function injectStyle() {
    if (document.getElementById('fb-style')) return;
    const st = document.createElement('style');
    st.id = 'fb-style';
    st.textContent = `
.fb-dialog{border:1px solid var(--line);border-radius:18px;padding:0;width:min(520px,calc(100% - 24px));max-height:calc(100dvh - 24px);overflow:auto;background:var(--paper);color:var(--ink);box-shadow:0 18px 60px rgba(0,0,0,.35)}
.fb-dialog::backdrop{background:rgba(10,12,18,.55)}
.fb-box{padding:clamp(16px,3vw,26px)}
.fb-box h2{margin:0 0 .35rem}
.fb-box p{margin:.25rem 0 .9rem;color:var(--mut)}
.fb-box label{display:block;margin:.8rem 0 .3rem;font-weight:700}
.fb-box label small{font-weight:400}
.fb-box input[type=text],.fb-box input[type=email],.fb-box textarea{width:100%;font:inherit;color:var(--input-text);background:var(--input-bg);border:2px solid var(--input-border);border-radius:10px;padding:.6rem .75rem}
.fb-box textarea{min-height:7.5rem;resize:vertical}
.fb-box .fb-hp{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}
.fb-err{color:var(--danger);font-weight:700;margin:.3rem 0 0!important}
.fb-actions{display:flex;flex-wrap:wrap;gap:.6rem;margin-top:1.1rem}
.fb-actions .btn{flex:1 1 auto}
.fb-optout{margin-top:.8rem;background:none;border:0;padding:.4rem 0;min-height:44px;color:var(--accent-text);font:inherit;font-size:.9rem;text-decoration:underline;cursor:pointer}
.fb-thanks{padding:.5rem 0;font-weight:700}
.fb-frame{display:block;width:100%;height:min(70dvh,640px);border:0;border-radius:12px;background:#fff}
.fb-inline .fb-box{padding:0}
@media print{.fb-dialog{display:none!important}}`;
    document.head.append(st);
  }

  /* Monta o formulário dentro de um contêiner. onClose é chamado ao fechar/concluir (no modal). */
  function buildForm(host, onClose) {
    host.innerHTML = '';
    const box = document.createElement('div');
    box.className = 'fb-box';
    host.append(box);

    if (!NATIVE) {
      box.innerHTML = '<p>Conte o que podemos melhorar:</p>';
      const fr = document.createElement('iframe');
      fr.className = 'fb-frame';
      fr.src = FORM_URL + '?embedded=true';
      fr.title = 'Formulário de sugestões';
      fr.loading = 'lazy';
      box.append(fr);
      const a = document.createElement('p');
      a.innerHTML = '<a href="' + FORM_URL + '" target="_blank" rel="noopener noreferrer">Abrir em outra aba</a>';
      box.append(a);
      if (onClose) box.append(closeButtons(onClose, false));
      return;
    }

    box.innerHTML = `
<form novalidate>
  <label for="fb-sug">Sugestões de melhorias <span aria-hidden="true">*</span><span class="sr-only">(obrigatório)</span></label>
  <textarea id="fb-sug" name="sugestao" rows="5" maxlength="2000" required aria-describedby="fb-sug-err"></textarea>
  <p class="fb-err" id="fb-sug-err" hidden>Escreva sua sugestão antes de enviar.</p>
  <label for="fb-nome">Nome <small>(opcional)</small></label>
  <input id="fb-nome" name="nome" type="text" maxlength="80" autocomplete="name">
  <label for="fb-email">E-mail <small>(opcional)</small></label>
  <input id="fb-email" name="email" type="email" maxlength="120" autocomplete="email">
  <div class="fb-hp" aria-hidden="true"><label>Não preencha<input type="text" name="site" tabindex="-1" autocomplete="off"></label></div>
  <p class="fb-err" id="fb-send-err" hidden role="alert"></p>
  <div class="fb-actions"><button class="btn green" type="submit">Enviar sugestão</button></div>
</form>
<p class="fb-thanks" id="fb-thanks" role="status" hidden>Obrigado! Sua sugestão foi enviada.</p>`;

    const form = box.querySelector('form'), sug = box.querySelector('#fb-sug'),
          sugErr = box.querySelector('#fb-sug-err'), sendErr = box.querySelector('#fb-send-err'),
          thanks = box.querySelector('#fb-thanks'), actions = box.querySelector('.fb-actions');
    if (onClose) actions.append(closeButtons(onClose, true));

    form.addEventListener('submit', async e => {
      e.preventDefault();
      sendErr.hidden = true;
      if (!sug.value.trim()) { sugErr.hidden = false; sug.setAttribute('aria-invalid', 'true'); sug.focus(); return; }
      sugErr.hidden = true; sug.removeAttribute('aria-invalid');
      if (form.site.value) { finish(); return; }            // robô: finge sucesso
      const email = form.email.value.trim();
      if (email && !/^\S+@\S+\.\S+$/.test(email)) { sendErr.textContent = 'Confira o e-mail digitado ou deixe o campo em branco.'; sendErr.hidden = false; form.email.focus(); return; }
      const body = new URLSearchParams();
      body.set(ENTRIES.sugestao, sug.value.trim());
      if (ENTRIES.nome) body.set(ENTRIES.nome, form.nome.value.trim());
      if (ENTRIES.email && email) body.set(ENTRIES.email, email);
      const btn = form.querySelector('[type=submit]'); btn.disabled = true; btn.textContent = 'Enviando…';
      try {
        await fetch(ACTION, { method: 'POST', mode: 'no-cors', body });   // resposta opaca: o Google não devolve status
        finish();
      } catch (err) {
        btn.disabled = false; btn.textContent = 'Enviar sugestão';
        sendErr.textContent = 'Não foi possível enviar agora. Verifique a internet e tente de novo.'; sendErr.hidden = false;
      }
    });

    function finish() {
      set(KEY_DONE, '1');
      form.hidden = true; thanks.hidden = false;
      const live = document.getElementById('status-announcer'); if (live) live.textContent = 'Sugestão enviada. Obrigado!';
      if (onClose) { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn ghost'; b.textContent = 'Fechar'; b.onclick = () => onClose(); box.append(b); b.focus(); }
    }
  }

  function closeButtons(onClose, native) {
    const wrap = document.createElement('div');
    if (native) {
      wrap.style.display = 'contents';
      const later = document.createElement('button');
      later.type = 'button'; later.className = 'btn ghost'; later.textContent = 'Agora não';
      later.onclick = () => onClose();
      wrap.append(later);
    } else {
      const later = document.createElement('button');
      later.type = 'button'; later.className = 'btn ghost'; later.textContent = 'Fechar';
      later.onclick = () => onClose();
      wrap.append(later);
    }
    return wrap;
  }

  let dlg = null, opener = null;
  function openDialog() {
    injectStyle();
    if (dlg && dlg.open) return;
    opener = document.activeElement;
    dlg = document.createElement('dialog');
    dlg.className = 'fb-dialog';
    dlg.setAttribute('aria-labelledby', 'fb-title');
    const head = document.createElement('div');
    head.className = 'fb-box';
    head.innerHTML = '<h2 id="fb-title">Gostou? Ajude a melhorar!</h2><p>Seu PDF foi gerado. Conte em poucas palavras o que podemos melhorar no gerador.</p>';
    const body = document.createElement('div');
    dlg.append(head, body);
    head.style.paddingBottom = '0';
    const close = () => { dlg.close ? dlg.close() : dlg.removeAttribute('open'); };
    buildForm(body, close);

    const opt = document.createElement('div');
    opt.className = 'fb-box'; opt.style.paddingTop = '0';
    opt.innerHTML = '<button type="button" class="fb-optout">Não mostrar este aviso novamente</button>';
    opt.querySelector('button').onclick = () => { set(KEY_OPTOUT, '1'); close(); };
    dlg.append(opt);

    dlg.addEventListener('close', () => { dlg.remove(); dlg = null; if (opener && opener.focus) try { opener.focus(); } catch (e) {} });
    dlg.addEventListener('click', e => { if (e.target === dlg) close(); });   // clique no fundo escuro
    document.body.append(dlg);
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
    const first = dlg.querySelector('textarea, iframe, button'); if (first && first.focus) first.focus();
  }

  /* Chamado depois de cada PDF salvo. Espera um instante para o download começar. */
  window.askFeedback = function () {
    if (get(KEY_DONE) || get(KEY_OPTOUT)) return;
    setTimeout(openDialog, 1200);
  };
  window.openFeedback = openDialog;   // uso manual (ex.: botão "Enviar sugestão")

  /* Página sugestoes.html: formulário embutido na página, sem modal. */
  function initInline() {
    const host = document.getElementById('feedback-inline');
    if (!host) return;
    injectStyle();
    host.classList.add('fb-inline');
    buildForm(host, null);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initInline); else initInline();
})();
