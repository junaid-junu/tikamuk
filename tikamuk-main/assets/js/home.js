document.addEventListener("DOMContentLoaded", function () {

  const wrappers = document.querySelectorAll(".homegallery .img-wrapper");
  const showwrappers = document.querySelectorAll(".homegallery .img-wrapper .showimg");

  const popup = document.querySelector(".popup");
  const popupImg = document.querySelector(".popup-img");
  const popupTitle = document.querySelector(".popup-title");
  const popupDesc = document.querySelector(".popup-desc");

let current = 0;
let previous = null;   
let zoomInterval;
let slideInterval;

  // ---------------- SLIDER ----------------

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

  // ---------------- AUTO ZOOM ----------------

  function zoomNextImage() {

  clearInterval(slideInterval);

  // Reset only previous wrapper
  if (previous !== null) {
    
    const prevWrapper = wrappers[previous];
    const prevImg = prevWrapper.querySelector(":scope > img");

    if (prevImg && prevImg.dataset.original) {
      prevImg.src = prevImg.dataset.original;
    }

    prevWrapper.classList.remove("zoom-active");
  }

  const activeWrapper = wrappers[current];
  const activeImg = activeWrapper.querySelector(":scope > img");

  if (activeImg && !activeImg.dataset.original) {
    activeImg.dataset.original = activeImg.src;
  }

  activeWrapper.classList.add("zoom-active");
  startSlider(activeWrapper);

  previous = current;
  current = (current + 1) % wrappers.length;
}

  function startAutoZoom() {
    zoomNextImage();
    zoomInterval = setInterval(zoomNextImage, 10000);
  }

  function stopAutoZoom() {
    clearInterval(zoomInterval);
    clearInterval(slideInterval);
  }

  // ---------------- POPUP ----------------

  showwrappers.forEach((img, index) => {

  img.addEventListener("mouseenter", () => {

    stopAutoZoom(); // stop auto system

    wrappers.forEach(w => w.classList.remove("zoom-active"));

    const wrapper = img.closest(".img-wrapper .showimg");
    console.log(wrapper);
    const hidden = wrapper.querySelector(".hide-section");

    if (!hidden) return;

    popup.classList.add("active");

    popupImg.src = img.src;
    popupTitle.textContent =
      hidden.querySelector("h3")?.textContent || "";
    popupDesc.textContent =
      hidden.querySelector("p")?.textContent || "";
  });

  img.addEventListener("mouseleave", () => {

    popup.classList.remove("active");

    setTimeout(() => {
      startAutoZoom();
    }, 6000);

  });

});

  // Start everything
  startAutoZoom();

});

