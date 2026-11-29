//-------- mouse tracking --------\\

// disable if reduce motion/touchscreen
const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isTouch = window.matchMedia('(pointer: coarse)').matches;
const shouldRun = !isReducedMotion && !isTouch;

if (shouldRun) {
    let mx=0,my=0
    const pointer = document.querySelector('.pointer');
        document.addEventListener('mousemove', (e) => {
        mx = e.clientX; my = e.clientY;
        });
    
    // allow to pause for performance if needed
    function animate() {
        pointer.style.setProperty('--mx', `${mx}px`); 
        pointer.style.setProperty('--my', `${my}px`);
        requestAnimationFrame(animate);
    }
    animate();
}

// ------------ IntersectionObserver for animations ------------
const documentEntries = document.querySelectorAll(
  ".reveal-down, .class"
);

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      // check if each one is intersecting, then add the class
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      } else {
        entry.target.classList.remove("show");
      }
    });
  },
  { threshold: 0, rootMargin: "0px 0px 0px 0px" },
);

documentEntries.forEach((img) => observer.observe(img));

// -----------------Initialize Lenis for Smooth Scrolling-----------------
const lenis = new Lenis({
  autoRaf: true,
  autoToggle: true,
  anchors: true,
  allowNestedScroll: true,
  naiveDimensions: true,
  stopInertiaOnNavigate: true,
  orientation: "vertical", // Forces vertical orientation
  gestureOrientation: "vertical", // Ensures gestures (like trackpad) are vertical only
});

// Use requestAnimationFrame to continuously update the scroll
function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}

requestAnimationFrame(raf);