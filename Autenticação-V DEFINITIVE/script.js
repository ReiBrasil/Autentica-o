document.addEventListener('DOMContentLoaded', function () {
  const checkbox   = document.getElementById('aceite-termos');
  const btnAceitar = document.getElementById('btn-aceitar');
  const msgSucesso = document.getElementById('msg-sucesso');
  const overlay    = document.getElementById('loading-overlay');

  // --- Capturar parâmetros enviados pelo AP Intelbras ---
  const q = new URLSearchParams(window.location.search);
  const redirectUri = q.get('redirect_uri') || '';
  const ts          = q.get('ts') || '';
  const userHash    = q.get('user_hash') || '';
  const desiredUrl  = q.get('continue') || 'https://biospherasaude.com.br';

  // Preenche inputs hidden (apenas p/ referência)
  const hRedirect = document.getElementById('param-redirect');
  const hContinue = document.getElementById('param-continue');
  const hTs       = document.getElementById('param-ts');
  const hUhash    = document.getElementById('param-uhash');
  if (hRedirect) hRedirect.value = redirectUri;
  if (hContinue) hContinue.value = desiredUrl;
  if (hTs) hTs.value = ts;
  if (hUhash) hUhash.value = userHash;

  // Botão inicial como botão "normal"
  if (btnAceitar) btnAceitar.setAttribute('type', 'button');

  function atualizarBotao() {
    if (!checkbox || !btnAceitar) return;
    const marcado = checkbox.checked;
    btnAceitar.disabled = !marcado;
    btnAceitar.classList.toggle('enabled', marcado);
    btnAceitar.setAttribute('aria-disabled', (!marcado).toString());
  }
  atualizarBotao();
  ['change','input','click','keyup'].forEach(evt => {
    if (checkbox) checkbox.addEventListener(evt, atualizarBotao);
  });

  // Clique em "Aceitar e Continuar"
  if (btnAceitar) {
    btnAceitar.addEventListener('click', function () {
      if (btnAceitar.disabled) return;

      if (!redirectUri || !userHash || !ts) {
        // Teste local (sem parâmetros do AP)
        if (overlay) overlay.classList.add('show');
        setTimeout(function () {
          if (overlay) overlay.classList.remove('show');
          if (msgSucesso) msgSucesso.style.display = 'block';
        }, 1000);
        console.warn('Sem parâmetros do AP. Apenas simulação local.');
        return;
      }

      // Parâmetros opcionais (limites e tempo de sessão)
      const sessionTimeout = 0;
      const idleTimeout    = 0;
      const downloadKbps   = 0;
      const uploadKbps     = 0;

      const params = new URLSearchParams({
        ts: ts,
        user_hash: userHash,
        continue: desiredUrl
      });
      if (sessionTimeout) params.set('session_timeout', String(sessionTimeout));
      if (idleTimeout)    params.set('idle_timeout', String(idleTimeout));
      if (downloadKbps)   params.set('download_kbps', String(downloadKbps));
      if (uploadKbps)     params.set('upload_kbps', String(uploadKbps));

      if (overlay) overlay.classList.add('show');
      window.location.href = `${redirectUri}${redirectUri.includes('?') ? '&' : '?'}${params.toString()}`;
    });
  }

  // --- Pop-up de contato (mesmo da versão anterior) ---
  const floatingCallBtn = document.querySelector('.floating-call-btn-right');
  const contactPopup = document.getElementById('contact-popup');
  const contactPopupCloseBtn = document.querySelector('.contact-popup-close');

  if (floatingCallBtn && contactPopup) {
    floatingCallBtn.addEventListener('click', function(event) {
      event.preventDefault();
      contactPopup.classList.add('show');
      contactPopup.setAttribute('aria-hidden', 'false');
    });
  }
  if (contactPopupCloseBtn && contactPopup) {
    contactPopupCloseBtn.addEventListener('click', function() {
      contactPopup.classList.remove('show');
      contactPopup.setAttribute('aria-hidden', 'true');
    });
  }
  document.addEventListener('click', function(event) {
    if (contactPopup && contactPopup.classList.contains('show') &&
        !contactPopup.contains(event.target) &&
        !floatingCallBtn.contains(event.target)) {
      contactPopup.classList.remove('show');
      contactPopup.setAttribute('aria-hidden', 'true');
    }
  });
});