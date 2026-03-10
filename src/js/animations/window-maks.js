import { gsap } from "gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";

export default () => {
gsap.registerPlugin(ScrollTrigger);

const mm = gsap.matchMedia();

function createReveal(maskSize) {
  return gsap.to(".js-reveal-block", {
  maskSize: maskSize,
  webkitMaskSize: maskSize,

  scrollTrigger: {
    trigger: ".js-reveal-section",

    start: "top 0%",
    end: "bottom bottom",

    scrub: true,

    pin: ".js-reveal-block",

    anticipatePin: 1
  }
});
}

mm.add("(max-width: 767px)", () => {
  createReveal("220%");
});

mm.add("(min-width: 768px) and (orientation: portrait)", () => {
  createReveal("150%");
});

mm.add("(min-width: 768px) and (orientation: landscape)", () => {
  createReveal("110%");
});

};