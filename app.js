// Tap anywhere on a reel to start it. The video element is already on the page, so this
// play() call runs inside the tap and iOS accepts it as a user gesture. Taps on the
// bottom strip are left to the native controls so pause, seek and volume still work.
document.querySelectorAll('.pf-video').forEach(function (holder) {
  var video = holder.querySelector('video');
  if (!video) return;
  holder.addEventListener('click', function (event) {
    var rect = video.getBoundingClientRect();
    if (event.clientY > rect.bottom - 48) return;
    if (!video.paused) return;
    var started = video.play();
    if (started && started.catch) started.catch(function () {});
  });
});
