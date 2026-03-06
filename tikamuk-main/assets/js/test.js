document.addEventListener("DOMContentLoaded", function () {

  const wrappers = document.querySelectorAll(".img-wrapper");
  const modal = document.getElementById("portfolioModal");
  const slider = document.querySelector(".modal-slider");
  const modalTitle = document.querySelector(".modal-title");
  const modalDesc = document.querySelector(".modal-desc");
  const closeBtn = document.querySelector(".close-modal");

  if (!modal || !closeBtn) return;

  let interval;
  let index = 0;

  // Create arrow buttons once
  const prevBtn = document.createElement("button");
  prevBtn.classList.add("prev");
  prevBtn.innerHTML = "&#10094;";

  const nextBtn = document.createElement("button");
  nextBtn.classList.add("next");
  nextBtn.innerHTML = "&#10095;";

  wrappers.forEach(wrapper => {
    wrapper.addEventListener("click", function () {

      slider.innerHTML = "";
      index = 0;

      modal.classList.add("active");

      // Grab all images inside the wrapper (main + hidden)
      const allImages = wrapper.querySelectorAll("img");

      allImages.forEach(img => {
        const newImg = document.createElement("img");
        newImg.src = img.src;
        slider.appendChild(newImg);
      });

      // Add arrows after images if more than 1
      if (allImages.length > 1) {
        slider.appendChild(prevBtn);
        slider.appendChild(nextBtn);
      }

      // Stop any previous interval
      clearInterval(interval);
      startSlider();

      // Update modal text from hidden section if exists
      const hidden = wrapper.querySelector(".hide-section");
      modalTitle.textContent = hidden?.querySelector("h3")?.textContent || "";
      modalDesc.textContent = hidden?.querySelector("p")?.textContent || "";
    });
  });

  function startSlider() {
    const slides = slider.querySelectorAll("img");
    if (slides.length === 0) return;

    slides.forEach((img, i) => {
      img.style.display = i === 0 ? "block" : "none";
    });

    interval = setInterval(nextSlide, 2500);
  }

  function showSlide(i) {
    const slides = slider.querySelectorAll("img");
    slides[index].style.display = "none";
    index = (i + slides.length) % slides.length;
    slides[index].style.display = "block";
  }

  function nextSlide() {
    showSlide(index + 1);
  }

  function prevSlide() {
    showSlide(index - 1);
  }

  // Arrow Events
  nextBtn.addEventListener("click", nextSlide);
  prevBtn.addEventListener("click", prevSlide);

  // Pause on hover
  slider.addEventListener("mouseenter", () => clearInterval(interval));
  slider.addEventListener("mouseleave", () => interval = setInterval(nextSlide, 2500));

  // Close modal
  closeBtn.addEventListener("click", () => {
    modal.classList.remove("active");
    clearInterval(interval);
  });

  // Close modal on outside click
  modal.addEventListener("click", function (e) {
    const modalBox = document.querySelector(".modal-box");
    if (!modalBox.contains(e.target)) {
      modal.classList.remove("active");
      clearInterval(interval);
    }
  });

});