document.addEventListener("DOMContentLoaded", () => {
  const revealElements = document.querySelectorAll(".reveal");
  if (!revealElements.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  revealElements.forEach((element) => observer.observe(element));
});

//preloader animation

document.addEventListener("DOMContentLoaded", function () {

  const preloader = document.getElementById("preloader");
  const logo = document.getElementById("loader-logo");
  const header = document.querySelector(".site-header");
   const finalLogo = document.getElementById("final-site-logo");

  if (preloader) {

    window.addEventListener("load", () => {

     
      setTimeout(() => {
        logo.src = "assets/images/preloader/CommonLogo_Animation.gif";
      }, 2000);

     setTimeout(() => {
        logo.src = "assets/images/preloader/Common_Logo.svg"; 
      }, 7700); 

setTimeout(() => {
        logo.classList.add("zoom-out");
      }, 9500);

      setTimeout(() => {
        const loaderRect = logo.getBoundingClientRect();
        const finalRect = finalLogo.getBoundingClientRect();

        const deltaX = finalRect.left - loaderRect.left;
        const deltaY = finalRect.top - loaderRect.top;

        const scale = finalRect.width / loaderRect.width;

        logo.style.transform = `
          translate(${deltaX}px, ${deltaY}px)
          scale(${scale})
        `;
      //    header.classList.add("show");
      //  logo.classList.add("move-top-left");
      //    preloader.classList.add("fade-out");
      }, 10000);

    
      setTimeout(() => {
               

      header.classList.add("show");
      }, 10300);
      setTimeout(() => {
               

        preloader.classList.add("fade-out");
      }, 12500);

   
      preloader.addEventListener("transitionend", function () {
        preloader.remove();
      });

    });

  }

});
// document.addEventListener("DOMContentLoaded", function () {

//   const preloader = document.getElementById("preloader");
//   const logo = document.getElementById("loader-logo");
//   const header = document.querySelector(".site-header");

//   if (!preloader) return;

//   window.addEventListener("load", function () {

//     // 1️⃣ After 2s change to second GIF
//     setTimeout(function () {
//       logo.src = "assets/images/preloader/CommonLogo_Animation.gif";

//       // 2️⃣ Let second GIF play fully (8500ms)
//       setTimeout(function () {

//         // Shrink effect
//         logo.classList.add("shrink");

//         // After shrink (1s) → move + show header + fade
//         setTimeout(function () {

//           logo.classList.add("move-top-left");
//           header.classList.add("show");
//           preloader.classList.add("fade-out");

//           // Remove preloader after fade
//           setTimeout(function () {
//             preloader.remove();
//           }, 2000);

//         }, 1000); // shrink animation time

//       }, 7000); 

//     }, 2000);

//   });

// });

// home page image zoom effect

// const images = document.querySelectorAll(".homegallery img");
// const images = document.querySelectorAll(".homegallery .img-wrapper");

// let current = 0;

// function zoomNextImage() {
//   console.log();
  
   
//     images.forEach(img => img.classList.remove("active"));
//     images[current].classList.add("active");

//     current++;

//     if (current >= images.length) {
//         current = 0;
//     }
// }

// zoomNextImage();

// setInterval(zoomNextImage, 5000);
