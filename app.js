import UIfx from "./uifx.js";

const beepUrl = new URL("./audio/beep.mp3", import.meta.url).href;
const tickUrl = new URL("./audio/tick.mp3", import.meta.url).href;

const errorEl = document.querySelector("#error");

function report(error) {
  errorEl.hidden = false;
  errorEl.textContent = error instanceof Error ? error.message : String(error);
}

const beep = new UIfx(beepUrl, { onError: report });
const tick = new UIfx(tickUrl, {
  volume: 0.4,
  throttleMs: 50,
  onError: report,
});

const mark = document.querySelector("#mark");
const signup = document.querySelector("#signup");
const quiet = document.querySelector("#quiet");
const countEl = document.querySelector("#count");
const slider = document.querySelector("#slider");
const sliderValue = document.querySelector("#slider-value");

let presses = 0;

function flash() {
  mark.classList.remove("is-hit");
  void mark.offsetWidth;
  mark.classList.add("is-hit");
  window.setTimeout(() => mark.classList.remove("is-hit"), 140);
}

mark.addEventListener("click", () => {
  flash();
  beep.play();
});

signup.addEventListener("click", () => {
  flash();
  beep.play();
  presses += 1;
  countEl.textContent = `Pressed ${presses} ${presses === 1 ? "time" : "times"}`;
});

quiet.addEventListener("click", () => {
  flash();
  beep.play(0.25);
});

slider.addEventListener("input", () => {
  sliderValue.textContent = slider.value;
  flash();
  tick.play();
});
