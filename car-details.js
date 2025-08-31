function goBack() {
  window.location.href = "index.html";
}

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

function setActiveTab(element, tabName) {
  // this removes active class from all tabs
  document.querySelectorAll(".tab-item").forEach((tab) => {
    tab.classList.remove("active");
    tab.classList.add("text-gray-500");
  });

  // this add active class to clicked tab
  element.classList.add("active");
  element.classList.remove("text-gray-500");

  // this hides all tab content
  document.querySelectorAll(".tab-content").forEach((content) => {
    content.classList.add("hidden");
  });

  // this shows selected tab content
  document.getElementById(tabName + "-content").classList.remove("hidden");
}

// this adds thumbnail click handlers
document.querySelectorAll(".thumbnail").forEach((thumb) => {
  thumb.addEventListener("click", function () {
    console.log("Thumbnail clicked");
    // Add image gallery logic here
  });
});
