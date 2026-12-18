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
