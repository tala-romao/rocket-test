import Swiper from "swiper/bundle";

export default () => {

const swiper = new Swiper('.swiper', {
	speed: 800,
	autoplay: {
		delay: 3000,
	},
	effect: 'fade',
	on: {
		init: showElems,
		slideChange: showElems,
	}
});

function showElems(swiper) {
	const slides = swiper.slides;
	const currElems = slides[swiper.activeIndex].querySelectorAll('.js-slider-elem');

	currElems.forEach((elem) => {
		elem.classList.remove('is-invisible');
	});

	if (slides[swiper.previousIndex]) {
		const prevElems = slides[swiper.previousIndex].querySelectorAll('.js-slider-elem');

		prevElems.forEach((elem) => {
			elem.classList.add('is-invisible');
		});
	}
}

};