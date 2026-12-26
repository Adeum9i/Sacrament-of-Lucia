import { el } from "./dom.js";

// A blob URL also supports seeking on previews without HTTP range requests.
export async function playFilm(name, done, read) {
  const panel = el("cinema"),
    video = el("film"),
    toggle = el("pauseFilm");
  const request = new AbortController();
  let url;
  function leave(next) {
    if (request.signal.aborted) return;
    request.abort();
    video.onended = video.onerror = video.onpause = video.onplaying = null;
    video.pause();
    video.removeAttribute("src");
    video.load();
    if (url) URL.revokeObjectURL(url);
    panel.hidden = true;
    next();
  }
  panel.hidden = false;
  toggle.disabled = true;
  toggle.textContent = "Loading";
  el("skipFilm").onclick = () => leave(done);
  el("readFilm").onclick = () => leave(read);
  video.onended = () => leave(done);
  video.onerror = () => leave(read);
  video.onplaying = () => (toggle.textContent = "Pause");
  video.onpause = () => (toggle.textContent = "Play");
  async function play() {
    try {
      await video.play();
    } catch (error) {
      if (request.signal.aborted) return;
      if (error.name === "NotAllowedError") toggle.textContent = "Play";
      else leave(read);
    }
  }
  toggle.onclick = () => (video.paused ? play() : video.pause());
  try {
    const response = await fetch("./assets/" + name + ".mp4", {
      signal: request.signal,
      cache: "no-cache",
    });
    if (!response.ok) throw Error("Missing film");
    const blob = await response.blob();
    if (request.signal.aborted) return;
    url = URL.createObjectURL(blob);
    video.src = url;
    toggle.disabled = false;
    await play();
  } catch {
    leave(read);
  }
}
