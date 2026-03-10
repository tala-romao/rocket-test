import gsap from 'gsap';
import ScrollTrigger from 'gsap/dist/ScrollTrigger';
import { interpolate } from "flubber";

export default () => {
gsap.registerPlugin(ScrollTrigger);

const diamondPath =
"M268.5-36.4L394.4,89.5L268.5,215.4L142.6,89.5L268.5-36.4z";

const finalPath =
"M181,233.5L356,9.3v-63.8L181,171.9V233.5z";

const morphToFinal = interpolate(diamondPath, finalPath, {
  maxSegmentLength: 2
});

const morphState = { progress: 0 };

const svgTL = gsap.timeline();

svgTL.to(".js-morph-figure-left",{
  rotation:45,
  x:'100%',
  transformOrigin:"50% 50%",
  duration:1,
  ease:"power2.inOut"
},0)

.to(".js-morph-figure-right",{
  rotation:-45,
  x:'-100%',
  transformOrigin:"50% 50%",
  duration:1,
  ease:"power2.inOut"
},0)

.to([
  ".js-morph-figure-center",
  ".js-morph-figure-right"
],{
  autoAlpha:0,
  duration:0.2
})

.to({},{
  duration:0.2
})

.to(".js-morph-figure-romb", {
	opacity:1,
	fill:"#A9472C",
	duration:0.4
})

.to(".js-morph-figure-left", {
	opacity:0,
	duration:0.4
}, "<")

.to(morphState,{
  progress:1,
  duration:0.8,
  ease:"none",

  onUpdate(){
    const d = morphToFinal(morphState.progress);
    document
      .querySelector(".js-morph-figure-romb")
      .setAttribute("d", d);
  }
});

const texts = gsap.utils.toArray(".js-morph-text");
const bg = document.querySelector(".js-morph-bg");

ScrollTrigger.create({
  trigger: ".js-morph-section",
  start: "top top",
  end: "bottom bottom",
  scrub: true,
  animation:svgTL,

  onUpdate(self) {

    const progress = self.progress;

    svgTL.progress(progress);

    let step = 0;

    if (progress > 0.66) step = 2;
    else if (progress > 0.33) step = 1;

    updateScene(step);
  }

});

let currentStep = -1;

function updateScene(step) {

  if (step === currentStep) return;

  currentStep = step;

  texts.forEach((text) => {
	const i = +text.dataset.index;
    if (i === step) {
      gsap.to(text, {
        opacity: 1,
        duration: 0.3
      });
    } else {
      gsap.to(text, {
        opacity: 0,
        duration: 0.3
      });
    }
  });

  if (step === 0) {
    bg.classList.remove('hero__slide--beige');
	bg.classList.remove('hero__slide--red');
	bg.classList.add('hero__slide--black');
  }

  if (step === 1) {
    bg.classList.remove('hero__slide--black');
	bg.classList.remove('hero__slide--beige');
	bg.classList.add('hero__slide--red');
  }

  if (step === 2) {
    bg.classList.remove('hero__slide--red');
	bg.classList.remove('hero__slide--black');
	bg.classList.add('hero__slide--beige');
  }

}
};