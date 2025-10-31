/* -------------------------------------------------------
   Pandora Jewellery Boutique - Script
   Handles: Preloader, Smooth Scroll, Cart, Form Validation
-------------------------------------------------------- */

/* 🌸 Preloader Fade Out */
window.addEventListener("load", () => {
  const preloader = document.getElementById("preloader");
  preloader.style.opacity = "0";
  setTimeout(() => {
    preloader.style.display = "none";
  }, 800);
});

/* 🌸 Smooth Scroll - Discover More Button */
const discoverBtn = document.getElementById("discoverBtn");
if (discoverBtn) {
  discoverBtn.addEventListener("click", () => {
    const section = document.getElementById("collections");
    section.scrollIntoView({ behavior: "smooth" });
  });
}

/* 🌸 Cart Logic - Using LocalStorage */
function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function addToCart(product) {
  let cart = getCart();
  const existing = cart.find((item) => item.id === product.id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push(product);
  }
  saveCart(cart);
  alert(`${product.name} added to cart!`);
}

function removeFromCart(productId) {
  let cart = getCart().filter((item) => item.id !== productId);
  saveCart(cart);
  alert("Item removed from cart!");
}

function clearCart() {
  localStorage.removeItem("cart");
}

/* 🌸 Example: Adding to Cart (You’ll use this on product pages)
addToCart({ id: 1, name: "Gold Bracelet", price: 1499, quantity: 1 });
*/

/* 🌸 Simple Form Validation (Login / Signup / Payment) */
function validateForm(formId) {
  const form = document.getElementById(formId);
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;
    const inputs = form.querySelectorAll("input[required]");
    inputs.forEach((input) => {
      if (input.value.trim() === "") {
        input.classList.add("is-invalid");
        valid = false;
      } else {
        input.classList.remove("is-invalid");
      }
    });

    if (valid) {
      if (formId === "paymentForm") {
        alert("Payment Successful! Redirecting to confirmation...");
        window.location.href = "order.html";
      } else {
        alert("Form submitted successfully!");
      }
    }
  });
}

/* 🌸 Initialize all validations on page load */
document.addEventListener("DOMContentLoaded", () => {
  validateForm("loginForm");
  validateForm("signupForm");
  validateForm("addressForm");
  validateForm("paymentForm");
});
// Show logout success message if exists
window.addEventListener("DOMContentLoaded", () => {
  if (localStorage.getItem("logoutSuccess") === "true") {
    const alertBox = document.getElementById("logoutAlert");
    if (alertBox) {
      alertBox.style.display = "block";
      setTimeout(() => {
        alertBox.style.opacity = "0";
        setTimeout(() => alertBox.remove(), 800);
      }, 2000);
    }
    localStorage.removeItem("logoutSuccess");
  }
});
