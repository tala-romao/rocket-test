import gsap from "gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";

export default () => {
gsap.registerPlugin(ScrollTrigger);

function splitWords(element) {
  if (!element.dataset.originalHtml) {
    element.dataset.originalHtml = element.innerHTML;
  }

  element.innerHTML = element.dataset.originalHtml;

  const words = element.dataset.originalHtml.split(' ');
  element.innerHTML = words
    .map(word => `<span class="js-word-wrapper"><span class="js-word">${word}</span></span>`)
    .join(' ');
}

function initSplitLines(selector) {
  const elements = document.querySelectorAll(selector);

  function run() {
    elements.forEach(el => splitWords(el));

	const words = document.querySelectorAll('.js-word');

	words.forEach(word => {
	  gsap.to(word, {
		y: '0%',
		duration: 0.6,
		ease: 'power3.out',

		scrollTrigger: {
		trigger: word,
		start: 'bottom 95%',
		toggleActions: 'play none none none',
		once: true
		}
	  });
	});
  }

  run();

  let resizeTimer;

  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);

    resizeTimer = setTimeout(() => {
      run();
    }, 150);
  });
}

initSplitLines('.js-split-text');

};
