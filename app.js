// The tap layer starts the reel. The video element is already in the page, so play()
// runs inside the tap and iOS counts it as a user gesture; the layer then removes itself
// and the native controls handle pause, seek and volume.
document.querySelectorAll('.pf-video').forEach(function (holder) {
  var video = holder.querySelector('video');
  var layer = holder.querySelector('.pf-play');
  if (!video || !layer) return;
  layer.addEventListener('click', function (event) {
    event.preventDefault();
    event.stopPropagation();
    var started = video.play();
    layer.remove();
    if (started && started.catch) started.catch(function () {});
  });
});
