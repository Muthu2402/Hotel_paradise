
// CONTACT FORM VALIDATION

const contactForm = document.getElementById("contactForm");

if (contactForm) {
  const nameField = document.getElementById("name");
  const emailField = document.getElementById("email");
  const messageField = document.getElementById("message");

  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");
  const messageError = document.getElementById("messageError");
  const successMsg = document.getElementById("successMsg");

  // Live validation
  nameField.addEventListener("input", () => {
    if (nameField.value.trim() !== "") nameError.textContent = "";
  });

  emailField.addEventListener("input", () => {
    const pattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (pattern.test(emailField.value)) emailError.textContent = "";
  });

  messageField.addEventListener("input", () => {
    if (messageField.value.trim().length >= 10) messageError.textContent = "";
  });

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    let valid = true;

    if (nameField.value.trim() === "") {
      nameError.textContent = "Please enter your name.";
      valid = false;
    }

    const pattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!pattern.test(emailField.value.trim())) {
      emailError.textContent = "Enter a valid email.";
      valid = false;
    }

    if (messageField.value.trim().length < 10) {
      messageError.textContent = "Message must be at least 10 characters.";
      valid = false;
    }

    if (valid) {
      successMsg.textContent = "Message sent successfully!";
      successMsg.style.color = "green";
      contactForm.reset();
    }
  });
}


// BOOKING FORM VALIDATION & PRICE CALC

document.addEventListener("DOMContentLoaded", function () {
  const bookingForm = document.getElementById("bookingForm");
  if (!bookingForm) return; // run only on booking page

  // Form fields
  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const checkin = document.getElementById("checkin");
  const checkout = document.getElementById("checkout");
  const roomType = document.getElementById("roomType");

  // Error fields
  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");
  const checkinError = document.getElementById("checkinError");
  const checkoutError = document.getElementById("checkoutError");
  const roomError = document.getElementById("roomError");

  // Summary display
  const priceText = document.getElementById("price");
  const nightsText = document.getElementById("nights");
  const totalText = document.getElementById("total");

  // Auto-fill room from URL if exists
  const params = new URLSearchParams(window.location.search);
  const selectedRoom = params.get("room");
  if (selectedRoom) roomType.value = selectedRoom;

  // Calculate price & update display
  function calculatePrice() {
    const price = parseInt(roomType.selectedOptions[0]?.dataset.price) || 0;
    priceText.textContent = price;

    if (checkin.value && checkout.value) {
      const start = new Date(checkin.value);
      const end = new Date(checkout.value);
      let diffDays = (end - start) / (1000 * 60 * 60 * 24);
      if (diffDays > 0) {
        nightsText.textContent = diffDays;
        totalText.textContent = diffDays * price;
      } else {
        nightsText.textContent = 0;
        totalText.textContent = 0;
      }
    }
  }

  // Real-time update
  roomType.addEventListener("change", calculatePrice);
  checkin.addEventListener("change", calculatePrice);
  checkout.addEventListener("change", calculatePrice);

  // FORM SUBMIT
  bookingForm.addEventListener("submit", function (e) {
    e.preventDefault();
    let valid = true;

    // Validation
    if (name.value.trim() === "") {
      nameError.classList.remove("d-none");
      nameError.textContent = "Enter your name.";
      valid = false;
    } else nameError.classList.add("d-none");

    const pattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!pattern.test(email.value)) {
      emailError.classList.remove("d-none");
      emailError.textContent = "Enter valid email.";
      valid = false;
    } else emailError.classList.add("d-none");

    if (!checkin.value) {
      checkinError.classList.remove("d-none");
      checkinError.textContent = "Select check-in date.";
      valid = false;
    } else checkinError.classList.add("d-none");

    if (!checkout.value) {
      checkoutError.classList.remove("d-none");
      checkoutError.textContent = "Select check-out date.";
      valid = false;
    } else if (checkout.value <= checkin.value) {
      checkoutError.classList.remove("d-none");
      checkoutError.textContent = "Checkout must be after check-in.";
      valid = false;
    } else checkoutError.classList.add("d-none");

    if (roomType.value === "") {
      roomError.classList.remove("d-none");
      roomError.textContent = "Select room type.";
      valid = false;
    } else roomError.classList.add("d-none");

    // If all valid → store & go to confirmation
    if (valid) {
      const price = parseInt(roomType.selectedOptions[0].dataset.price) || 0;
      const nights = parseInt(nightsText.textContent) || 1;
      const total = parseInt(totalText.textContent) || price;

      const bookingData = {
        name: name.value,
        email: email.value,
        checkin: checkin.value,
        checkout: checkout.value,
        room: roomType.value,
        pricePerNight: price,
        nights: nights,
        total: total,
      };

      localStorage.setItem("bookingData", JSON.stringify(bookingData));
      window.location.href = "confirmation.html";
    }
  });
});

// CONFIRMATION PAGE DISPLAY

if (window.location.pathname.includes("confirmation.html")) {
  const data = JSON.parse(localStorage.getItem("bookingData"));

  if (data) {
    const detailsDiv = document.getElementById("bookingDetails");
    detailsDiv.innerHTML = `
      <p><b>Name:</b> ${data.name}</p>
      <p><b>Email:</b> ${data.email}</p>
      <p><b>Room Type:</b> ${data.room}</p>
      <p><b>Price per Night:</b> ₹${data.pricePerNight}</p>
      <p><b>Total Nights:</b> ${data.nights}</p>
      <p><b>Check-in:</b> ${data.checkin}</p>
      <p><b>Check-out:</b> ${data.checkout}</p>
      <p><b>Total Amount:</b> ₹${data.total}</p>
    `;
  }
}
