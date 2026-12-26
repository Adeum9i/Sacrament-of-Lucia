export function controls(scene, stick) {
  const keys = scene.input.keyboard.addKeys("W,A,S,D,UP,LEFT,DOWN,RIGHT");
  let x = 0,
    y = 0,
    id = null;
  function drag(e) {
    if (e.pointerId !== id) return;
    const rect = stick.getBoundingClientRect(),
      r = rect.width * 0.3;
    const dx = e.clientX - rect.left - rect.width / 2,
      dy = e.clientY - rect.top - rect.height / 2;
    const d = Math.max(r, Math.hypot(dx, dy));
    x = dx / d;
    y = dy / d;
    stick.firstElementChild.style.transform =
      "translate(" + x * r + "px," + y * r + "px)";
  }
  function reset() {
    id = null;
    x = y = 0;
    stick.firstElementChild.style.transform = "";
  }
  stick.onpointerdown = (e) => {
    if (id === null) {
      id = e.pointerId;
      stick.setPointerCapture(id);
      drag(e);
    }
  };
  stick.onpointermove = drag;
  stick.onlostpointercapture = (e) => {
    if (id === e.pointerId) reset();
  };
  window.addEventListener("blur", reset);
  scene.events.once("shutdown", () => {
    reset();
    window.removeEventListener("blur", reset);
    stick.onpointerdown =
      stick.onpointermove =
      stick.onlostpointercapture =
        null;
  });
  const down = (a, b) => Number(keys[a].isDown || keys[b].isDown);
  return () => [
    x + down("D", "RIGHT") - down("A", "LEFT"),
    y + down("S", "DOWN") - down("W", "UP"),
  ];
}
