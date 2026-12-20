// Email link: the address is put together here, so the page source never
// holds it as plain text for address-harvesting crawlers to pick up.
// Without JavaScript the page shows it spelled out instead (see <noscript>).
(function () {
  Array.prototype.forEach.call(document.querySelectorAll('a[data-u][data-d]'), function (a) {
    a.setAttribute('href', 'mailto:' + a.getAttribute('data-u') + '@' + a.getAttribute('data-d'));
  });
})();

// Demo clips on publication thumbnails.
// Nothing is downloaded until the visitor hovers (or, on a phone, taps) the image.
(function () {
  var canHover = window.matchMedia('(hover: hover)').matches;

  if (!canHover) {
    Array.prototype.forEach.call(document.querySelectorAll('.hint'), function (el) {
      el.textContent = '(⇑ Tap the image for a short demo video!)';
    });
  }

  Array.prototype.forEach.call(document.querySelectorAll('.thumb.has-video'), function (thumb) {
    var video = null;

    function start() {
      if (!video) {
        video = document.createElement('video');
        video.muted = true;
        video.loop = true;
        video.setAttribute('playsinline', '');
        video.src = thumb.getAttribute('data-video');
        thumb.appendChild(video);
      }
      var p = video.play();
      if (p && p.catch) p.catch(function () {});
      thumb.classList.add('playing');
    }

    function stop() {
      if (video) video.pause();
      thumb.classList.remove('playing');
    }

    if (canHover) {
      thumb.addEventListener('mouseenter', start);
      thumb.addEventListener('mouseleave', stop);
    } else {
      thumb.addEventListener('click', function () {
        if (thumb.classList.contains('playing')) stop(); else start();
      });
    }
  });
})();

// Publications: the Selected / Full switch.
(function () {
  var section = document.getElementById('Publications');
  if (!section) return;
  var buttons = section.querySelectorAll('.pub-view button');

  function setView(view) {
    section.setAttribute('data-view', view);
    Array.prototype.forEach.call(buttons, function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-view') === view ? 'true' : 'false');
    });
  }

  Array.prototype.forEach.call(buttons, function (b) {
    b.addEventListener('click', function () { setView(b.getAttribute('data-view')); });
  });

  // A link to a paper that the Selected view leaves out (from Research, from
  // Experience, or a URL ending in #paper) switches to Full first, so that the
  // paper is there to scroll to.
  function hiddenPaper(hash) {
    var el = hash.length > 1 && document.getElementById(decodeURIComponent(hash.slice(1)));
    return el && el.classList.contains('full-only') && section.getAttribute('data-view') !== 'full' ? el : null;
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[href^="#"]') : null;
    if (a && hiddenPaper(a.getAttribute('href'))) setView('full');
  });

  function onHash() {
    var el = hiddenPaper(location.hash);
    if (el) { setView('full'); el.scrollIntoView(); }
  }
  window.addEventListener('hashchange', onHash);
  onHash();
})();

// News: fade the top edge of the list in as it is scrolled away from the top.
(function () {
  var news = document.querySelector('.news');
  if (!news) return;
  function update() {
    news.style.setProperty('--fade-top', Math.min(news.scrollTop, 30) + 'px');
  }
  news.addEventListener('scroll', update, { passive: true });
  update();
})();
