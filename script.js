const params = new URLSearchParams(window.location.search);
const src = params.get("src");

if (src) {
  const vid = document.createElement("video");
  vid.src = src;
  vid.autoplay = true;
  vid.playsInline = true;
  document.body.appendChild(vid);

  vid.play().catch(() => {
    vid.muted = true;
    vid.play();
    document.addEventListener("click", () => { vid.muted = false; }, { once: true });
  });
}
