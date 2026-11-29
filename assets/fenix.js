/* Fênix Policiais Nordeste · páginas de produto
   Pixel da Meta do Fênix (mesmo do site e do blog), ViewContent com o produto,
   InitiateCheckout no clique de compra, UTMs repassados ao checkout e barra fixa no celular. */
(function () {
  var PIXEL_ID = '954597454245810';
  var body = document.body;
  var produto = body.getAttribute('data-produto') || '';
  var valor = parseFloat(body.getAttribute('data-valor') || '0');

  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
  n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
  document,'script','https://connect.facebook.net/en_US/fbevents.js');
  fbq('init', PIXEL_ID);
  fbq('track', 'PageView');
  fbq('track', 'ViewContent', { content_name: produto, value: valor, currency: 'BRL' });

  var params = new URLSearchParams(location.search), utm = [];
  ['utm_source','utm_medium','utm_campaign','utm_content','utm_term','src'].forEach(function (k) {
    if (params.get(k)) utm.push(k + '=' + encodeURIComponent(params.get(k)));
  });

  document.querySelectorAll('a[data-checkout]').forEach(function (a) {
    if (utm.length) { var h = a.getAttribute('href'); a.setAttribute('href', h + (h.indexOf('?') > -1 ? '&' : '?') + utm.join('&')); }
    a.addEventListener('click', function () {
      fbq('track', 'InitiateCheckout', { content_name: produto + ' · ' + (a.getAttribute('data-checkout') || ''), value: parseFloat(a.getAttribute('data-valor') || valor), currency: 'BRL' });
    });
  });
  document.querySelectorAll('a[data-zap]').forEach(function (a) {
    a.addEventListener('click', function () { fbq('trackCustom', 'CliqueWhatsApp', { content_name: produto }); });
  });

  var barra = document.querySelector('.barra'), hero = document.querySelector('.hero'), planos = document.getElementById('planos');
  if (barra && hero && 'IntersectionObserver' in window) {
    var heroVisivel = true, planosVisivel = false;
    var upd = function () { barra.classList.toggle('on', !heroVisivel && !planosVisivel); };
    new IntersectionObserver(function (e) { heroVisivel = e[0].isIntersecting; upd(); }).observe(hero);
    if (planos) new IntersectionObserver(function (e) { planosVisivel = e[0].isIntersecting; upd(); }, { threshold: 0.15 }).observe(planos);
  }
})();
