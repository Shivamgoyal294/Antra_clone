
  AOS.init({
 
    once: true       // animation chale sirf ek baar
  });
var swiper = new Swiper(".mySwiper", {
  slidesPerView: 1,
  spaceBetween: 0,
  loop: false,
  autoplay: {
    delay: 6000, // 6 seconds
    disableOnInteraction: false,
  },
  speed: 1000, // Slide transition speed
});
var swiper = new Swiper(".mySwiper2", {
  slidesPerView: 3,
  spaceBetween: 25,
  loop: true,
  centeredSlides: true,
  autoplay: {
    delay: 4000, // 6 seconds
    disableOnInteraction: false,
  },

  speed: 1000, // Slide transition speed
  breakpoints: {
    992: {
      // Large screens (>=1400px)
      slidesPerView: 3,
      spaceBetween: 25,
    },
    768: {
      // Medium screens (>=992px)
      slidesPerView: 2.5,
      spaceBetween: 20,
    },
    300: {
      slidesPerView: 1,
    },
  },
});
var swiper = new Swiper(".mySwiper3", {
  slidesPerView: 1,
  spaceBetween: 0,
  loop: true,
  autoplay: {
    delay: 3000, // 6 seconds
    disableOnInteraction: false,
  },
  speed: 1000, // Slide transition speed
});
var swiper = new Swiper(".mySwiper4", {
  slidesPerView: 6,
  spaceBetween: 120,
  loop: true,
  autoplay: {
    delay: 4000, // 6 seconds
    disableOnInteraction: true,
  },
  speed: 1000, // Slide transition speed
  breakpoints: {
    1400: {
      // Large screens (>=1400px)
      slidesPerView: 6,
      spaceBetween: 120,
    },
    992: {
      // Medium screens (>=992px)
      slidesPerView: 4,
      spaceBetween: 160,
    },
    768: {
      slidesPerView: 3,
      spaceBetween: 260,
    },
    300: {
      slidesPerView: 2,
      spaceBetween: 140,
    },
  },
});
var swiper = new Swiper(".mySwiper5", {
  slidesPerView: 3,
  spaceBetween: 25,
  loop: true,
  autoplay: {
    delay: 4000, // 6 seconds
    disableOnInteraction: true,
  },
  speed: 1000, // Slide transition speed
  breakpoints: {
    1400: {
      // Large screens (>=1400px)
      slidesPerView: 3,
      spaceBetween: 25,
    },
    992: {
      // Medium screens (>=992px)
      slidesPerView: 3,
      spaceBetween: 25,
    },
    768: {
      slidesPerView: 2,
      spaceBetween: 25,
    },
    300: {
      slidesPerView: 1,
    },
  },
});
const accordanchor = document.querySelectorAll(".accord1-section4 a");
const bgimg = document.querySelector(".section4-img");
const imgcontent = document.querySelector(".section4-glassmorphism p");
let currentImg = "";
function changeBg(imgurl, text) {
  if (currentImg == imgurl) return;

  bgimg.style.transition = "none";
  bgimg.style.opacity = "0";
  bgimg.style.transform = "translateY(30px)";

  setTimeout(() => {
    bgimg.style.backgroundImage = `url('${imgurl}')`;
    imgcontent.innerText = text;

    bgimg.style.transition = "opacity 0.5s ease, transform 1s ease";
    bgimg.style.opacity = "1";
    bgimg.style.transform = "translateY(0)";
  }, 100);

  currentImg = imgurl;
}

accordanchor.forEach((link) => {
  link.addEventListener("mouseenter", () => {
    accordanchor.forEach((l) => l.classList.remove("active"));

    link.classList.add("active");

    if (link.className.includes("no-01")) {
      changeBg(
        "./images/service-6.jpg",
        "Tailored design services for private homes, including room makeovers and complete home transformations."
      );
    } else if (link.className.includes("no-02")) {
      changeBg(
        "./images/service-4.jpg",
        "Extending design services to outdoor spaces such as gardens, patios, and decks."
      );
    } else if (link.className.includes("no-03")) {
      changeBg(
        "./images/service-3.jpg",
        "Providing professional advice on concepts, color schemes & material selection."
      );
    } else if (link.className.includes("no-04")) {
      changeBg(
        "./images/service-5.jpg",
        "Designing functional and attractive interiors for businesses, including offices, retail spaces, and hospitality venues."
      );
    } else if (link.className.includes("no-05")) {
      changeBg(
        "./images/service-2.jpg",
        "Overhauling existing spaces to modernize and improve functionality and aesthetics."
      );
    } else if (link.className.includes("no-06")) {
      changeBg(
        "./images/service-1.jpg",
        "Realistic 3D visualizations to help you envision your space before it’s build in real life. There are a variety…"
      );
    }
  });
});

const meetExpertLink = document.querySelectorAll(".designer-details");
const expertImage = document.querySelector(".section12-img");
let currentExpertImg = "";
function changeBg1(imageUrl) {
  if (currentExpertImg == imageUrl) return;
  const oldImage = currentExpertImg;
  currentExpertImg = imageUrl;

  if (oldImage) {
    expertImage.style.transition = "opacity 2s ease, transform 0.5s ease";
    expertImage.style.opacity = "0";
    expertImage.style.transform = "translateX(-40px)";
  }

  setTimeout(() => {
    expertImage.style.backgroundImage = `url("${imageUrl}")`;
    expertImage.style.transition = "opacity 2s ease, transform 0.5s ease";
    expertImage.style.opacity = "1";
    expertImage.style.transform = "translateX(-40px)";

    setTimeout(() => {
      expertImage.style.opacity = "1";
      expertImage.style.transform = "translateX(0)";
    }, 0);
  }, 300);
}

meetExpertLink.forEach((link) => {
  link.addEventListener("mouseenter", () => {
    meetExpertLink.forEach((li) => li.classList.remove("active"));

    link.classList.add("active");
    if (link.className.includes("expert-1")) {
      changeBg1("./images/team-2.jpg");
    } else if (link.className.includes("expert-2")) {
      changeBg1("./images/team-3.jpg");
    } else if (link.className.includes("expert-3")) {
      changeBg1("./images/team-6.jpg");
    } else if (link.className.includes("expert-4")) {
      changeBg1("./images/team-4.jpg");
    } else if (link.className.includes("expert-5")) {
      changeBg1("./images/team-5.jpg");
    }
  });
});

const clickFinder = document.querySelector(".video-iframe");
const openIframeVideo = document.querySelector(".iframe-overlay");
const closeButtonIframe = document.querySelector(".section13-close");
clickFinder.addEventListener("click", () => {
  openIframeVideo.style.display = "flex";

  closeButtonIframe.addEventListener("click", () => {
    openIframeVideo.style.display = "none";
  });
});

window.addEventListener("scroll", () => {
  let mainsection = document.querySelector(".mySwiper5");
  let section = document.querySelector(".first-gallery");
  let section2 = document.querySelector(".first-gallery2");

  let sectionStart = mainsection.offsetTop;
  let scrollY = window.scrollY - sectionStart;

  if (scrollY > 0) {
    section.style.transform = `translateX(-${scrollY * 0.5}px)`;

    let sec2Width = section2.scrollWidth - 1500;
    section2.style.transform = `translateX(-${sec2Width - scrollY * 0.5}px)`;
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const counters = document.querySelectorAll(".recordnum");
  const totalduration = 2000;

  function animateCounter(counter) {
    let targetstr = counter.getAttribute("target");
    let target = parseInt(targetstr);
    let count = 0;
    let steps = 8;
    let speed = totalduration / (target / steps);

    let interval = setInterval(() => {
      count += steps;
      if (count >= target) {
        count = target;
        clearInterval(interval);
      }
      counter.innerText = count + (targetstr.includes("+") ? "+" : "");
    }, speed);
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((counter) => {
    observer.observe(counter);
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const counters = document.querySelectorAll(".ratingcounter h1"); // select all counters

  function animateCounter(counterEl) {
    let counter = 0;
    const target = parseFloat(counterEl.getAttribute("target")); // convert string to number
    const increment = 0.1;
    const interval = setInterval(() => {
      if (counter < target) {
        counter += increment;
        counterEl.innerText = counter.toFixed(2);
      } else {
        counterEl.innerText = target.toFixed(2);
        clearInterval(interval);
      }
    }, 15);
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((counter) => {
    observer.observe(counter);
  });
});




const zoomimgDiv = document.querySelector(".div-zoom-in-out");
const zoomElement = document.querySelector(".zoominout-img img");
let zoom = 1.2;
const overflow = document.body;
const zoomSpeed = 0.01;
zoomimgDiv.addEventListener("mouseover", function () {
  overflow.style.overflow = "hidden";
});
zoomimgDiv.addEventListener("mouseout", function () {
  overflow.style.overflow = "visible";
});

zoomElement.addEventListener("wheel", function (e) {
  if (e.deltaY > 0) {
    zoom = Math.max(1, zoom - zoomSpeed);
  } else {
    // zoom in
    zoom = zoom + zoomSpeed;
  }
  zoomElement.style.transform = `scale(${zoom})`;
});

gsap.utils.toArray(".sectionborder").forEach((list) => {
  gsap.to(list.querySelectorAll(".border-section1-hor"), {
    width: 250,

    scrollTrigger: {
      trigger: list,
      scroller: "body",
      start: "top 30%",
      end: "bottom 30%",
      scrub: 0.5,
    },
  });
  gsap.to(list.querySelectorAll(".border-section1-ver"), {
    width: 180,
    scrollTrigger: {
      trigger: list,
      scroller: "body",
      start: "top 30%",
      end: "bottom 70%",
      scrub: 0.5,
    },
  });
});

const main = document.querySelector("body");
let cursorVisible = false;
const cursor = document.querySelector(".cursor");
const anchorTag = document.querySelectorAll("a");
const button = document.querySelectorAll("button");
const H1 = document.querySelectorAll(".heading-section2 h1, .section2-cards .cards h5");
const H2 = document.querySelectorAll(".section3-heading h2,.section13-heading h2");
const imageinvert=document.querySelectorAll(".image-gsap-invert");
const accordonImg=document.querySelectorAll(".gsapView");
const accordonImgpara=document.querySelectorAll(".section4-glassmorphism");
main.addEventListener("mousemove", function (dets) {
  gsap.to(cursor, {
    x: dets.x,
    y: dets.y,
    duration: 0.4,
  });
  if (!cursorVisible) {
    gsap.to(cursor, { opacity: 1 });
    cursorVisible = true;
  }
});
anchorTag.forEach((anchor) => {
  anchor.addEventListener("mouseenter", function () {
    cursor.style.opacity = "0";
  });
  anchor.addEventListener("mouseleave", () => {
    cursor.style.opacity = "1";
  });
});
button.forEach((anchor) => {
  anchor.addEventListener("mouseenter", function () {
    cursor.style.opacity = "0";
  });
  anchor.addEventListener("mouseleave", () => {
    cursor.style.opacity = "1";
  });
});
H1.forEach((anchor) => {
  anchor.addEventListener("mouseenter", function () {
    gsap.to(cursor, {
      scale: 7,
      backgroundColor: "black",
      
    });
  });

  anchor.addEventListener("mouseleave", () => {
    // Reset cursor
    gsap.to(cursor, {
      scale: 1,
      backgroundColor: "#caa05c",
    });
  });
});
H2.forEach((anchor) => {
  anchor.addEventListener("mouseenter", function () {
    gsap.to(cursor, {
      scale: 7,
      backgroundColor: "#e8e8e8",   
      mixBlendMode:"difference" 
    });
  });
  anchor.addEventListener("mouseleave", () => {
    // Reset cursor
    gsap.to(cursor, {
      scale: 1,
      backgroundColor: "#caa05c",  
      mixBlendMode:"normal"     
    });
  });
});
imageinvert.forEach((anchor) => {
  
  anchor.addEventListener("mouseenter", function () {
    gsap.to(cursor, {
      scale: 7,
      backgroundColor: "#e8e8e8",   
      mixBlendMode:"difference" 
    });
  });
  anchor.addEventListener("mouseleave", () => {
    // Reset cursor
    gsap.to(cursor, {
      scale: 1,
      backgroundColor: "#caa05c",  
      mixBlendMode:"normal"     
    });
  });
});
accordonImg.forEach((anchor) => {
  anchor.addEventListener("mouseenter", function () {
    cursor.innerHTML="View";
    gsap.to(cursor, {
      scale: 7,
      backgroundColor: "#252525e8",
    });

  });

  anchor.addEventListener("mouseleave", () => {
    // Reset cursor
    cursor.innerHTML="";
    gsap.to(cursor, {
      scale: 1,
      backgroundColor: "#caa05c",
    });
  });
});
accordonImgpara.forEach((anchor) => {
  anchor.addEventListener("mouseenter", function () {
    cursor.innerHTML="";
    gsap.to(cursor, {
      scale: 1,
      backgroundColor: "#caa05c",
    });
  });

  anchor.addEventListener("mouseleave", () => {
    // Reset cursor
 cursor.innerHTML="View";
    gsap.to(cursor, {
      scale: 7,
      backgroundColor: "#252525e8",
    });
  });
});
main.addEventListener("mouseenter", function () {
  cursor.style.opacity = "1";
});
main.addEventListener("mouseleave", function () {
  cursor.style.opacity = "0";
});


