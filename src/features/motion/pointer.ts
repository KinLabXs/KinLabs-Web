// Shared pointer state for every canvas, smoothed once per frame.
// x/y are client pixels; mx/my are eased -1..1 values used for parallax.
export const pointer = { x: -1, y: -1, mx: 0, my: 0, tmx: 0, tmy: 0 };

let bound = false;

export function bindPointer() {
  if (bound || typeof window === "undefined") return;
  bound = true;
  window.addEventListener(
    "pointermove",
    (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.tmx = (e.clientX / innerWidth) * 2 - 1;
      pointer.tmy = (e.clientY / innerHeight) * 2 - 1;
    },
    { passive: true },
  );
}

export function easePointer() {
  pointer.mx += (pointer.tmx - pointer.mx) * 0.04;
  pointer.my += (pointer.tmy - pointer.my) * 0.04;
}
