import { playFilm } from "./film.js";
import { memories } from "../chapters/prologue.js";
import { newGame } from "../maps/index.js";
import { el, reduced } from "./dom.js";

export function prologue(saved, start) {
  const book = el("book"),
    menu = el("title"),
    art = el("painting");
  menu.hidden = true;
  const choice = 3;
  let index = 0,
    keepsake,
    pages = memories();
  function close() {
    book.hidden = true;
    menu.hidden = false;
    el("fresh").focus();
  }
  function finish() {
    if (saved) {
      const confirm = el("confirm");
      confirm.returnValue = "";
      confirm.onclose = () => {
        if (confirm.returnValue === "yes") launch();
      };
      confirm.showModal();
    } else launch();
  }
  function launch() {
    book.hidden = true;
    start({ ...newGame(), keepsake });
  }
  function show() {
    const choosing = index === choice;
    const [heading, copy] = pages[index];
    el("choices").hidden = !choosing;
    el("reading").hidden = choosing;
    el("previous").textContent = index === 0 ? "Menu" : "Back";
    el("folio").textContent =
      "Prologue   ✦   " + (index + 1) + " / " + pages.length;
    el("heading").textContent = heading;
    el("copy").textContent = copy;
    el("next").textContent =
      index === pages?.length - 1 ? "Enter chapel" : "Next";
    el("skip").hidden = index === pages?.length - 1;
    const frame = [0, 1, 2, 1, 2, 4, 5, 3][index] ?? 1;
    art.style.backgroundImage =
      frame === 0
        ? 'url("./assets/foundling.png")'
        : frame === 4
          ? 'url("./assets/title.png")'
          : frame === 5
            ? 'url("./assets/chapel.png")'
            : 'url("./assets/prologue.png")';
    art.style.backgroundSize =
      frame === 0 || frame >= 4 ? "cover" : "200% 200%";
    art.style.backgroundPosition =
      frame === 4
        ? "80% center"
        : frame === 5
          ? "center top"
          : (frame % 2 ? "right" : "left") +
            " " +
            (frame > 1 ? "bottom" : "top");
    if (!reduced())
      art.animate([{ opacity: 0.3 }, { opacity: 1 }], { duration: 420 });
    el("leaf").scrollTop = 0;
    el("heading").focus({ preventScroll: true });
  }
  for (const button of el("choices").querySelectorAll("[data-token]")) {
    button.onclick = () => {
      keepsake = button.dataset.token;
      pages = memories(keepsake);
      index = choice + 1;
      show();
    };
  }
  el("cancelBook").onclick = () => {
    index--;
    show();
  };
  el("previous").onclick = () => {
    if (index === 0) return close();

    index--;
    show();
  };
  el("next").onclick = () => {
    if (index === pages.length - 1) finish();
    else {
      index++;
      show();
    }
  };
  el("skip").onclick = () => {
    if (index < choice) {
      index = choice;
      show();
    } else finish();
  };
  function read() {
    book.hidden = false;
    show();
  }
  if (reduced()) read();
  else
    playFilm(
      "opening",
      () => {
        if (saved) {
          index = pages.length - 1;
          read();
        }
        finish();
      },
      read,
    );
}
