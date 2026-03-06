
  const wrappers = document.querySelectorAll(".homegallery .img-wrapper");

let current = 0;
let slideInterval = null;

function startSlider(wrapper) {
  const hiddenImages = wrapper.querySelectorAll(".hide-section img");
  const mainImg = wrapper.querySelector(":scope > img");

  if (!hiddenImages.length || !mainImg) return;

  let index = 0;

  slideInterval = setInterval(() => {
    mainImg.src = hiddenImages[index].src;
    index = (index + 1) % hiddenImages.length;
  }, 2000);
}

function zoomNextImage() {

  // Stop previous slider
  if (slideInterval) {
    clearInterval(slideInterval);
    slideInterval = null;
  }

  // Reset ALL wrappers before switching
  wrappers.forEach(wrapper => {
    const img = wrapper.querySelector(":scope > img");

    // Restore original image if stored
    if (img && img.dataset.original) {
      img.src = img.dataset.original;
    }

    wrapper.classList.remove("zoom-active");
  });

  const activeWrapper = wrappers[current];
  const activeImg = activeWrapper.querySelector(":scope > img");

  // Store original image once
  if (activeImg && !activeImg.dataset.original) {
    activeImg.dataset.original = activeImg.src;
  }

  activeWrapper.classList.add("zoom-active");
  startSlider(activeWrapper);

  current++;
  if (current >= wrappers.length) {
    current = 0;
  }
}

zoomNextImage();
setInterval(zoomNextImage, 10000);



// document.addEventListener("DOMContentLoaded", function () {

//   const wrappers = document.querySelectorAll(".img-wrapper");
//   const modal = document.getElementById("portfolioModal");
//   const slider = document.querySelector(".modal-slider");
//   const modalTitle = document.querySelector(".modal-title");
//   const modalDesc = document.querySelector(".modal-desc");
//   const closeBtn = document.querySelector(".close-modal");

//   if (!modal || !closeBtn) return; // safety check

//   let interval;

//   wrappers.forEach(wrapper => {
//     wrapper.addEventListener("mouseenter", function () {

//       const hidden = wrapper.querySelector(".hide-section");
//       if (!hidden) return;

//       slider.innerHTML = "";
//       modal.classList.add("active");

//       const hiddenImages = hidden.querySelectorAll("img");

//       if (hiddenImages.length > 0) {
//         hiddenImages.forEach(img => {
//           const newImg = document.createElement("img");
//           newImg.src = img.src;
//           slider.appendChild(newImg);
//         });

//         startSlider();
//       }

//       modalTitle.textContent =
//         hidden.querySelector("h3")?.textContent || "";

//       modalDesc.textContent =
//         hidden.querySelector("p")?.textContent || "";
//     });
//   });

//   function startSlider() {
//     const slides = slider.querySelectorAll("img");
//     let index = 0;

//     slides.forEach((img, i) => {
//       img.style.display = i === 0 ? "block" : "none";
//     });

//     interval = setInterval(() => {
//       slides[index].style.display = "none";
//       index = (index + 1) % slides.length;
//       slides[index].style.display = "block";
//     }, 2500);
//   }

//   closeBtn.addEventListener("click", () => {
//     modal.classList.remove("active");
//     clearInterval(interval);
//   });

// });
// home page image zoom effect

// const images = document.querySelectorAll(".homegallery img");
// const images = document.querySelectorAll(".homegallery .img-wrapper");

// let current = 0;

// function zoomNextImage() {
//   console.log();
  
   
//     images.forEach(img => img.classList.remove("zoom-active"));
//     images[current].classList.add("zoom-active");

//     current++;

//     if (current >= images.length) {
//         current = 0;
//     }
// }

// zoomNextImage();

// setInterval(zoomNextImage, 10000);

// const wrappers = document.querySelectorAll(".img-wrapper");

// let slideInterval;

// wrappers.forEach(wrapper => {
//   wrapper.addEventListener("mouseenter", () => {
//     wrapper.classList.add("zoom-active");

//     const hiddenImages = wrapper.querySelectorAll(".hide-section img");
//     const mainImg = wrapper.querySelector(":scope > img");

//     if (!hiddenImages.length || !mainImg) return;

//     // Remove previous slides
//     wrapper.querySelectorAll(".slide-img").forEach(img => img.remove());

//     // Create slide images
//     hiddenImages.forEach((img, i) => {
//       const newImg = document.createElement("img");
//       newImg.src = img.src;
//       newImg.classList.add("slide-img");
//       if (i === 0) newImg.classList.add("active-slide");
//       wrapper.appendChild(newImg);
//     });

//     const slides = wrapper.querySelectorAll(".slide-img");
//     let index = 0;

//     slideInterval = setInterval(() => {
//       slides[index].classList.remove("active-slide");
//       index = (index + 1) % slides.length;
//       slides[index].classList.add("active-slide");
//     }, 2500);
//   });

//   wrapper.addEventListener("mouseleave", () => {
//     wrapper.classList.remove("zoom-active");
//     clearInterval(slideInterval);

//     wrapper.querySelectorAll(".slide-img").forEach(img => img.remove());
//   });
// });