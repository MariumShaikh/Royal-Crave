console.log("JS is working");

const orderBtn = document.getElementById("orderBtn");

if (orderBtn) {
  orderBtn.addEventListener("click", function(){
    alert("Welcome! Start ordering your favorite cake 🎂");
  });
}



const menuBtn = document.getElementById("menuToggle");
const navMenu = document.querySelector("#navMenu ul"); // 👈 IMPORTANT

menuBtn.addEventListener("click", () => {
  navMenu.classList.toggle("show");
});

// Dropdown click (mobile)
const dropdownToggle = document.querySelector(".dropdown > a");
const dropdown = document.querySelector(".dropdown");

if (dropdownToggle && dropdown) {
  dropdownToggle.addEventListener("click", function(e) {

    // Mobile ke liye
    if (window.innerWidth <= 768) {
      e.preventDefault(); // 👈 page open hone se rokta hai
      dropdown.classList.toggle("active");
    }

  });
}

  // URL se cake name lena
  const params = new URLSearchParams(window.location.search);
  const cake = params.get("cake");

  // Dropdown select karna
  if (cake) {
    document.getElementById("cake").value = cake;
  }


  