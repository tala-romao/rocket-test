import gsap from "gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";

export default () => {
gsap.registerPlugin(ScrollTrigger);

const container = document.querySelector('.js-line-mask');
let lastWidth = window.innerWidth;
let lineAnimation;
let savedProgress = 0;

generateLineBlocks();
animateLines();

window.addEventListener('resize', () => {
  const currentWidth = window.innerWidth;

  if (currentWidth <= 1440) {
      if (lineAnimation) {
        savedProgress = lineAnimation.progress();
        lineAnimation.scrollTrigger.kill();
        lineAnimation.kill();
    }

    generateLineBlocks();
    animateLines();

    ScrollTrigger.refresh();
  }

  lastWidth = currentWidth;
});

function generateLineBlocks() {

  container.querySelectorAll('.js-line-overlay').forEach(el => el.remove());

  const range = document.createRange();
  range.selectNodeContents(container);

  const rects = [...range.getClientRects()];
  const containerRect = container.getBoundingClientRect();

  const lines = [];

  rects.forEach(rect => {
    let line = lines.find(l => Math.abs(l.top - rect.top) < 1);

    if (!line) {
      line = {
        top: rect.top,
        left: rect.left,
        right: rect.right,
        height: rect.height
      };
      lines.push(line);
    } else {
      line.left = Math.min(line.left, rect.left);
      line.right = Math.max(line.right, rect.right);
    }
  });

  lines.forEach(line => {

    const overlay = document.createElement('div');
    overlay.classList.add('js-line-overlay');

    overlay.style.left = `${line.left - containerRect.left}px`;
    overlay.style.top = `${line.top - containerRect.top}px`;
    overlay.style.width = `${line.right - line.left}px`;
    overlay.style.height = `${line.height}px`;

    container.appendChild(overlay);

  });
}

function animateLines() {
  const lines = container.querySelectorAll('.js-line-overlay');

  lineAnimation = gsap.to(lines, {
    scaleX: 0,
    ease: "none",
    scrollTrigger: {
      trigger: container,
      start: "top bottom",
      end: "center center",
      scrub: true
    }
  });

  if (savedProgress) {
    lineAnimation.progress(savedProgress);
  }
}

};