const player = document.querySelector('.event-player');
const videoLink = player.querySelector('a');

// Local files cannot send the HTTP referrer required by YouTube embeds.
if (location.protocol === 'https:' || location.protocol === 'http:') {
  videoLink.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    const video = document.createElement('iframe');
    video.title = 'DMM Event Highlights!';
    video.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    video.referrerPolicy = 'strict-origin-when-cross-origin';
    video.src = 'https://www.youtube-nocookie.com/embed/4BA0qfGXfww?autoplay=1';
    player.replaceChildren(video);
    video.focus();
  });
}
