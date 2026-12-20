
// Automatically display current year
const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// Smooth navigation
document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', function () {
    console.log("Navigating to:", this.getAttribute("href"));
  });
});
