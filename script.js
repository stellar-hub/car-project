function toggleHeart(button) {
  const icon = button.querySelector("i");
  if (icon.classList.contains("fas")) {
    icon.classList.remove("fas");
    icon.classList.add("far");
    button.classList.remove("text-red-500");
    button.classList.add("text-gray-400");
  } else {
    icon.classList.remove("far");
    icon.classList.add("fas");
    button.classList.remove("text-gray-400");
    button.classList.add("text-red-500");
  }
}

function setActiveNav(element) {
  // this remove active class from all navigation items
  document.querySelectorAll(".nav-item").forEach((item) => {
    item.classList.remove("active");
    item.classList.add("text-gray-400");
  });

  // this adds active class to the clicked item
  element.classList.add("active");
  element.classList.remove("text-gray-400");
}

// this adds search functionality
document
  .querySelector('input[placeholder="Search"]')
  .addEventListener("input", function (e) {
    console.log("Searching for:", e.target.value);
    // Add search logic here
  });

// this adds brand click handlers
document.querySelectorAll(".brand-logo").forEach((brand) => {
  brand.addEventListener("click", function () {
    console.log("Selected brand:", this.querySelector("p").textContent);
    // Add brand selection logic here
  });
});
