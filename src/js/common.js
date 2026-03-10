import gsap from 'gsap';
import ScrollTrigger from 'gsap/dist/ScrollTrigger';
import setFullHeight from './helpers/setFullHeight';
// import slider from './animations/slider';
import textColor from './animations/text-color';
import windowMaks from './animations/window-maks';
import textShowUp from './animations/text-show-up';
import morphShape from './animations/morph-shape';

export default () => {
	setFullHeight(); //Set VH variable for mobile safari 100VH, use scss mixin fullheight()
	// slider();
	morphShape();
	textColor();
	windowMaks();
	textShowUp();

	gsap.registerPlugin(ScrollTrigger);
	ScrollTrigger.refresh();
};
