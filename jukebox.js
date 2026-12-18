/* Audio-only jukebox for the picture pages.
   Plays this artist's videos.html songs through a 1px YouTube player
   (no visible video). Tap the round button to start, tap again to stop. */
(function () {
  var videos = readVideos();
  if (!videos.length) return;

  var cycle = [];
  var cursor = 0;
  var lastId = null;
  var player = null;
  var ready = false;
  var playing = false;
  var pendingStart = false;
  var errorStreak = 0;

  var NOTE_SVG = '<svg class="jukebox-icon jukebox-icon-note" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M9 3v10.55A4 4 0 1 0 11 17V7h8v6.55A4 4 0 1 0 21 17V3H9z"/></svg>';
  var STOP_SVG = '<svg class="jukebox-icon jukebox-icon-stop" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2" fill="currentColor"/></svg>';

  var host = document.createElement('div');
  host.id = 'jukeboxHost';
  host.className = 'jukebox-host';
  host.setAttribute('aria-hidden', 'true');
  var mount = document.createElement('div');
  mount.id = 'jukeboxPlayer';
  host.appendChild(mount);

  var button = document.createElement('button');
  button.type = 'button';
  button.id = 'jukeboxBtn';
  button.className = 'jukebox-btn';
  button.innerHTML = NOTE_SVG + STOP_SVG;
  setMode('idle');

  document.body.appendChild(host);
  document.body.appendChild(button);

  button.addEventListener('click', onTap);
  window.addEventListener('pagehide', function () {
    stop();
  });

  /* Warm the player on load so the first tap can call playVideo()
     inside the same gesture once onReady has fired. */
  window.onYouTubeIframeAPIReady = function () {
    player = new YT.Player('jukeboxPlayer', {
      width: 1,
      height: 1,
      host: 'https://www.youtube-nocookie.com',
      playerVars: {
        playsinline: 1,
        autoplay: 0,
        controls: 0,
        rel: 0,
        fs: 0,
        disablekb: 1
      },
      events: {
        onReady: onReady,
        onStateChange: onStateChange,
        onError: onError
      }
    });
  };

  var api = document.createElement('script');
  api.src = 'https://www.youtube.com/iframe_api';
  api.async = true;
  document.head.appendChild(api);

  function readVideos() {
    var list = [];
    var source = window.JUKEBOX_VIDEOS;
    var i;
    if (source && source.length) {
      for (i = 0; i < source.length; i++) {
        if (source[i]) list.push(String(source[i]));
      }
      return list;
    }
    var node = document.querySelector('[data-videos]');
    if (!node) return list;
    var parts = node.getAttribute('data-videos').split(',');
    for (i = 0; i < parts.length; i++) {
      var id = parts[i].replace(/^\s+|\s+$/g, '');
      if (id) list.push(id);
    }
    return list;
  }

  /* Fisher-Yates. A new cycle never starts with the song that just played. */
  function buildCycle(previousId) {
    var next = videos.slice();
    var i, j, tmp;
    for (i = next.length - 1; i > 0; i--) {
      j = Math.floor(Math.random() * (i + 1));
      tmp = next[i];
      next[i] = next[j];
      next[j] = tmp;
    }
    if (previousId && next.length > 1 && next[0] === previousId) {
      j = 1 + Math.floor(Math.random() * (next.length - 1));
      tmp = next[0];
      next[0] = next[j];
      next[j] = tmp;
    }
    return next;
  }

  function takeNext() {
    if (cursor >= cycle.length) {
      cycle = buildCycle(lastId);
      cursor = 0;
    }
    var id = cycle[cursor];
    cursor += 1;
    lastId = id;
    return id;
  }

  function setMode(mode) {
    var on = mode === 'playing' || mode === 'loading';
    button.classList.toggle('is-playing', mode === 'playing');
    button.classList.toggle('is-loading', mode === 'loading');
    button.setAttribute('aria-pressed', on ? 'true' : 'false');
    button.setAttribute('aria-label', on ? 'Stop music' : 'Play random music');
  }

  function hidePlayerFrame() {
    var frame = host.querySelector('iframe');
    if (!frame) return;
    frame.setAttribute('tabindex', '-1');
    frame.setAttribute('aria-hidden', 'true');
    frame.setAttribute('title', 'Jukebox audio');
  }

  function onReady() {
    ready = true;
    hidePlayerFrame();
    if (!pendingStart) return;
    pendingStart = false;
    if (!playing) return;
    setMode('playing');
    playCurrent();
  }

  function playCurrent() {
    if (!playing || !ready || !player) return;
    var id = takeNext();
    player.loadVideoById(id);
    if (!playing || !ready || !player) return;
    player.playVideo();
  }

  function onTap() {
    if (playing || pendingStart) {
      stop();
      return;
    }
    playing = true;
    errorStreak = 0;
    if (!ready) {
      pendingStart = true;
      setMode('loading');
      return;
    }
    setMode('playing');
    playCurrent();
  }

  function stop() {
    playing = false;
    pendingStart = false;
    errorStreak = 0;
    setMode('idle');
    if (player && ready) {
      try { player.stopVideo(); } catch (err) {}
    }
  }

  function onStateChange(event) {
    if (!playing || !event) return;
    if (event.data === YT.PlayerState.PLAYING) {
      errorStreak = 0;
      setMode('playing');
      hidePlayerFrame();
      return;
    }
    if (event.data === YT.PlayerState.ENDED) {
      errorStreak = 0;
      playCurrent();
    }
  }

  function onError() {
    if (!playing || !ready) return;
    errorStreak += 1;
    /* Every song in this list failed in a row: stop instead of looping forever. */
    if (errorStreak >= videos.length) {
      stop();
      return;
    }
    playCurrent();
  }

  window.__jukebox = {
    videos: videos.slice(),
    buildCycle: buildCycle
  };
})();
