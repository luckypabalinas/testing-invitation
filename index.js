function getWeddingDate() {
    const now = new Date()
    const year = now.getFullYear()

    let wedding = new Date(year,11,25,0,0,0)

    if (now > wedding) {
        wedding.setFullYear(year + 1)
    }
    return wedding.getTime()
}

const targetDate = getWeddingDate()

const timer = setInterval(function() {
      const now = new Date().getTime();
      const distance = targetDate - now;

      // Time calculations for days, hours, minutes, and seconds
      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      // Display the result in the HTML element
      document.getElementById("countdown").innerHTML = 
        `${days}d ${hours}h ${minutes}m ${seconds}s`;

      // Stop the timer and display a message when the date is reached
      if (distance < 0) {
        clearInterval(timer);
        document.getElementById("countdown").innerHTML = "Merry Christmas!";
      }
    }, 1000);

// Select the element
window.addEventListener("DOMContentLoaded", () => {
  const weddingName = document.querySelector(".wedding-name");
  if (!weddingName) return;

  requestAnimationFrame(() => {
    setTimeout(() => {
      weddingName.classList.add("active");
    }, 200);
  });
});

window.addEventListener("DOMContentLoaded", () => {
  const weddingText = document.querySelector(".wedding-text");
  if (!weddingText) return;

  requestAnimationFrame(() => {
    setTimeout(() => {
      weddingText.classList.add("active");
    }, 200);
  });
});

window.addEventListener("DOMContentLoaded", () => {
  const weddingInfo = document.querySelector(".wedding-info");
  if (!weddingInfo) return;

  requestAnimationFrame(() => {
    setTimeout(() => {
      weddingInfo.classList.add("active");
    }, 500);
  });
});

window.addEventListener("DOMContentLoaded", () => {
  const storyHeader = document.querySelector(".story-header");
  if (!storyHeader) return;

  function toggleStoryHeader() {
    if (window.scrollY > 150) {
      storyHeader.classList.add("active");
    } else {
      storyHeader.classList.remove("active");
    }
  }

  toggleStoryHeader(); // run once on load
  window.addEventListener("scroll", toggleStoryHeader, { passive: true });
});

window.addEventListener("DOMContentLoaded", () => {
  const storyImg = document.querySelector(".storyImg");
  if (!storyImg) return;

  function toggleStoryImg() {
    if (window.scrollY > 350) {
      storyImg.classList.add("active");
    } else {
      storyImg.classList.remove("active");
    }
  }

  toggleStoryImg(); // run once on load
  window.addEventListener("scroll", toggleStoryImg, { passive: true });
});