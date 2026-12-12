document.getElementById("year").textContent = new Date().getFullYear();

const navigation = document.querySelector("nav");
const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      const link = navigation.querySelector(`a[href="#${entry.target.id}"]`);
      if (!link) continue;
      if (entry.isIntersecting) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    }
  },
  { rootMargin: "-20% 0px -65%" },
);

document.querySelectorAll("main section[id]").forEach((section) => {
  observer.observe(section);
});

const hero = document.querySelector(".hero");
const pass = document.querySelector(".pass");
const canvas = document.querySelector(".landscape");
const context = canvas.getContext("2d");
const canTilt = matchMedia(
  "(pointer: fine) and (prefers-reduced-motion: no-preference)",
);
let offsetX = 0;
let offsetY = 0;
let frame = 0;

function drawLandscape() {
  frame = 0;
  if (!context) return;
  const { width, height } = canvas.getBoundingClientRect();
  const scale = Math.min(devicePixelRatio || 1, 2);
  const pixels = Math.round(width * scale);
  const rows = Math.round(height * scale);
  if (pixels !== canvas.width || rows !== canvas.height) {
    canvas.width = pixels;
    canvas.height = rows;
  }
  context.setTransform(scale, 0, 0, scale, 0, 0);
  context.clearRect(0, 0, width, height);
  const color = context.createLinearGradient(0, height, width, 0);
  color.addColorStop(0, "rgba(80, 179, 220, .33)");
  color.addColorStop(0.45, "rgba(130, 144, 224, .19)");
  color.addColorStop(1, "rgba(178, 144, 245, .42)");
  context.strokeStyle = color;
  context.lineWidth = 0.8;
  for (let band = 0; band < 44; band++) {
    context.beginPath();
    for (let x = 0; x <= width + 8; x += 8) {
      const t = x / width;
      const phase = t * 6 + band * 0.038 + offsetX * 0.18;
      const y =
        height * (0.84 - t * 0.29 + Math.sin(phase) * 0.16) +
        band * 3.9 +
        Math.sin(t * 10 - band * 0.04) * 14 +
        offsetY * 7;
      if (x === 0) context.moveTo(x, y);
      else context.lineTo(x, y);
    }
    context.stroke();
  }
}

function scheduleLandscape() {
  if (!frame) frame = requestAnimationFrame(drawLandscape);
}

function setView(x, y) {
  offsetX = x;
  offsetY = y;
  pass.style.setProperty("--yaw", x * 6 + "deg");
  pass.style.setProperty("--pitch", -y * 4 + "deg");
  scheduleLandscape();
}

hero.addEventListener("pointermove", (event) => {
  if (!canTilt.matches) return;
  const bounds = hero.getBoundingClientRect();
  setView(
    (2 * (event.clientX - bounds.left)) / bounds.width - 1,
    (2 * (event.clientY - bounds.top)) / bounds.height - 1,
  );
});
hero.addEventListener("pointerleave", () => setView(0, 0));
canTilt.addEventListener("change", () => setView(0, 0));
new ResizeObserver(scheduleLandscape).observe(hero);
