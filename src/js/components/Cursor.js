import { gsap } from 'gsap';
import { isTouch } from './../helpers/detect-device';

export default class {
  constructor() {
    this.cursor = document.querySelector('.cursor');
    this.hoveredElems = document.querySelectorAll('a:not(.no-hovered), button:not(.no-hovered), input:not(.no-hovered), textarea:not(.no-hovered), select:not(.no-hovered), [class*=button]:not(.no-hovered), [class*=btn]:not(.no-hovered), [class*=link]:not(.no-hovered), .hovered');
    this.cursorLeftPosition = document.documentElement.clientWidth / 2;
    this.cursorTopPosition = document.documentElement.clientHeight / 2;
  }

  hideDefaultCursor() {
    const style = document.createElement('style');
    style.innerHTML = '* {cursor: none !important;}';
    document.body.appendChild(style);
  }

  initCursor() {
    this.cursor.classList.remove('cursor--hidden');

    document.addEventListener("mousemove", e => {
      this.cursorLeftPosition = e.clientX;
      this.cursorTopPosition = e.clientY;

      gsap.set(this.cursor, {
        x: this.cursorLeftPosition,
        y: this.cursorTopPosition
      })
    });
  }

  cursorOver() {
    this.cursor.classList.add('cursor--hovered');
  }

  cursorOut() {
    this.cursor.classList.remove('cursor--hovered');
  }

  resetCursor() {
    this.cursorOut();
  }

  toggleHoverState() {
    if (this.hoveredElems.length) {
      this.hoveredElems.forEach(item => {
        item.addEventListener('mouseover', () => {
          this.cursorOver();
        });
        item.addEventListener('mouseout', () => {
          this.cursorOut();
        });
      });
    }
  }

  toggleHoverStateOnScroll() {
    window.addEventListener('scroll', () => {
      this.hoveredElems.forEach((el, i) => {
        const coords = el.getBoundingClientRect();
        const coordLeftTrue = this.cursorLeftPosition > coords.left && this.cursorLeftPosition < coords.right;
        const coordTopTrue = this.cursorTopPosition > coords.top && this.cursorTopPosition < coords.bottom;
        if (coordLeftTrue && coordTopTrue) {
          this.cursorOver();
        } else {
          this.cursorOut();
        }
      });
    });
  }

  toggleCursorVisibility() {
    document.addEventListener('mouseleave', e => {
      this.cursor.classList.add('cursor--hidden');
    })
    document.addEventListener('mouseenter', e => {
      this.cursor.classList.remove('cursor--hidden');
    })
  }

  bindCursor() {
    if (isTouch()) {
      this.cursor.classList.add('cursor--hidden');
    } else {
      this.hideDefaultCursor();
      this.initCursor();
      this.toggleCursorVisibility();
      this.toggleHoverStateOnScroll();
      this.resetCursor();
      this.hoveredCursor();
    }
  }
}
