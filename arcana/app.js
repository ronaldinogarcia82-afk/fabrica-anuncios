(function () {
  var A = window.AV || {};
  document.querySelectorAll('.pr').forEach(function (e) { e.textContent = A.PRECIO; });
  document.querySelectorAll('.pa').forEach(function (e) { e.textContent = A.PRECIO_ANTES; });
  function pagar(ev) {
    ev.preventDefault();
    if (window.fbq) fbq('track', 'InitiateCheckout', { value: A.PRECIO, currency: 'USD', content_name: 'Arcana Viva', content_ids: ['arcana-viva'], content_type: 'product' });
    if (A.LINK_PAGO) location.href = A.LINK_PAGO; else alert('El link de pago se está configurando. Intenta de nuevo en unos minutos.');
  }
  // El botón dentro de la oferta va al pago; los demás bajan a la oferta (o pagan directo si ya se ve).
  document.querySelectorAll('.oferta .comprar').forEach(function (b) { b.addEventListener('click', pagar); });
  var ofe = document.getElementById('oferta'), flot = document.getElementById('flot'), visto = false;
  if (ofe && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (es) {
      if (es[0].isIntersecting && !visto) { visto = true; if (window.fbq) fbq('track', 'ViewContent', { content_name: 'Arcana Viva', content_ids: ['arcana-viva'], content_type: 'product', value: A.PRECIO, currency: 'USD' }); }
    }).observe(ofe);
  }
  if (flot) window.addEventListener('scroll', function () {
    var r = ofe ? ofe.getBoundingClientRect() : null;
    var enOferta = r && r.top < innerHeight && r.bottom > 0;
    flot.classList.toggle('ver', scrollY > 700 && !enOferta && !flot.dataset.bloqueado);
  }, { passive: true });

  // VSL: video con sonido al tocar; la oferta aparece en el segundo configurado.
  var v = document.getElementById('vsl');
  if (v) {
    v.src = A.VIDEO || 'vsl.mp4';
    var capa = document.getElementById('sonido');
    var ocultos = document.querySelectorAll('.tras-video');
    var mostrado = false;
    function mostrar() {
      if (mostrado) return; mostrado = true;
      ocultos.forEach(function (o) { o.classList.remove('oculto'); o.classList.add('aparece'); });
      if (flot) delete flot.dataset.bloqueado;
    }
    if (flot) flot.dataset.bloqueado = '1';
    v.muted = true; v.play().catch(function () {});
    capa.addEventListener('click', function () { v.currentTime = 0; v.muted = false; v.play(); capa.style.display = 'none'; v.controls = false; });
    v.addEventListener('timeupdate', function () { if (v.currentTime >= (A.SEGUNDO_OFERTA || 240)) mostrar(); });
    v.addEventListener('ended', mostrar);
    if (/[?&]oferta/.test(location.search)) mostrar();
  }
})();
