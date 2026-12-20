// Click-to-play: each card shows its poster until the visitor asks for the video.
document.querySelectorAll('.pf-play').forEach(function (btn) {
  btn.addEventListener('click', function () {
    var video = document.createElement('video');
    video.src = btn.getAttribute('data-video');
    video.poster = btn.getAttribute('data-poster');
    video.controls = true;
    video.autoplay = true;
    video.playsInline = true;
    video.preload = 'metadata';
    var label = (btn.getAttribute('aria-label') || '').replace(/^[^:]*:\s*/, '');
    if (label) video.setAttribute('aria-label', label);
    var holder = btn.closest('.pf-video');
    if (holder && holder.getAttribute('dir')) video.setAttribute('dir', holder.getAttribute('dir'));
    btn.replaceWith(video);
    var playing = video.play();
    if (playing && playing.catch) playing.catch(function () {});
  });
});
