/* =========================
   ACTIVE NAV LINK
========================= */
(function () {
    const links = document.querySelectorAll(".main-nav a");
    const currentPage = window.location.pathname.split("/").pop();
  
    links.forEach(link => {
      if (link.getAttribute("href") === currentPage) {
        link.classList.add("active");
      }
    });
  })();
  
  /* =========================
     SMOOTH PAGE LOAD (UX)
  ========================= */
  document.addEventListener("DOMContentLoaded", () => {
    document.body.classList.add("loaded");
  });
  
  /* =========================
     WHATSAPP SAFETY CONFIRM (OPTIONAL)
     (Builds trust, avoids misclicks)
  ========================= */
  const whatsappLinks = document.querySelectorAll('a[href*="wa.me"]');
  
  whatsappLinks.forEach(link => {
    link.addEventListener("click", () => {
      console.log("WhatsApp appointment initiated");
    });
  });
  
  /* =========================
     SIMPLE PAGE FADE-IN
  ========================= */
  window.addEventListener("load", () => {
    document.body.style.opacity = "1";
  });
  

/* =========================
   APPOINTMENT FORM SUBMIT
========================= */

const form = document.getElementById("appointmentForm");
const successMsg = document.getElementById("successMsg");

if (form) {
  form.addEventListener("submit", async function (e) {
    e.preventDefault();

    const patientName = document.getElementById("patientName").value;
    const phone = document.getElementById("phone").value;
    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;

    try {
      const res = await fetch("/api/appointments/book", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          patientName,
          phone,
          date,
          time
        })
      });

      const data = await res.json();

      if (res.ok) {
        successMsg.style.display = "block";
        form.reset();
      } else {
        alert(data.message || "Something went wrong");
      }

    } catch (error) {
      alert("Server error");
      console.error(error);
    }
  });
}

if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const patientName = document.getElementById("patientName").value;
    const phone = document.getElementById("phone").value;
    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;

    const response = await fetch("/api/appointments/book", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        patientName,
        phone,
        date,
        time
      })
    });

    if (response.ok) {
      successMsg.style.display = "block";
      form.reset();
    } else {
      alert("Failed to book appointment");
    }
  });
}

/* DOCTOR LOGIN */
const loginForm = document.getElementById("doctorLoginForm");

if (loginForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const res = await fetch("/api/doctors/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    if (res.ok) {
      localStorage.setItem("doctorToken", data.token);
      window.location.href = "doctor-dashboard.html";
    } else {
      document.getElementById("errorMsg").innerText = data.message;
    }
  });
}

/* LOAD APPOINTMENTS */
async function loadAppointments() {
  const token = localStorage.getItem("doctorToken");
  if (!token) return;

  const res = await fetch("/api/appointments/all", {
    headers: { Authorization: `Bearer ${token}` }
  });

  const data = await res.json();
  const tbody = document.querySelector("#appointmentsTable tbody");
  tbody.innerHTML = "";

  data.forEach(a => {
    const row = `
      <tr>
        <td>${a.patientName}</td>
        <td>${a.phone}</td>
        <td>${a.date}</td>
        <td>${a.time}</td>
      </tr>`;
    tbody.innerHTML += row;
  });
}

if (document.getElementById("appointmentsTable")) {
  loadAppointments();
}

/* LOGOUT */
function logout() {
  localStorage.removeItem("doctorToken");
  window.location.href = "doctor-login.html";
}

// COUROSEL SLIDER **

const carousel = document.getElementById("conditionsCarousel");
const slides = document.querySelectorAll(".glass-carousel .slide");

let currentIndex = 0;
const slideWidth = slides[0].offsetWidth + 24; // width + gap

function moveCarousel() {
  // remove active class
  slides.forEach(slide => slide.classList.remove("active"));

  // add active to current
  slides[currentIndex].classList.add("active");

  // calculate center offset
  const centerOffset = (carousel.offsetWidth / 2) - (slides[0].offsetWidth / 2);

  // move carousel
  carousel.style.transform = `translateX(${
    centerOffset - currentIndex * slideWidth
  }px)`;
}

// initial position
moveCarousel();

// auto slide every 3 seconds
setInterval(() => {
  currentIndex++;
  if (currentIndex >= slides.length) {
    currentIndex = 0;
  }
  moveCarousel();
}, 3000);

