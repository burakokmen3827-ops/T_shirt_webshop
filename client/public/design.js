// -------------------------
// PREMIUM DESIGN TOOL JS
// -------------------------

// Add text to T-shirt
function updateText() {
  const input = document.getElementById("textInput").value.trim();
  const previewText = document.getElementById("previewText");

  previewText.innerText = input;

  // Show / hide text element
  previewText.style.display = input ? "block" : "none";
}

// Change T-shirt color
function changeColor() {
  const selectedColor = document.getElementById("colorSelect").value;
  const previewArea = document.getElementById("tshirtPreview");
  const previewText = document.getElementById("previewText");

  previewArea.style.background = selectedColor;

  // Auto adjust text color for readability
  previewText.style.color = selectedColor === "black" ? "white" : "#1d1d1f";
}

// Upload image to T-shirt
function uploadImage() {
  const fileInput = document.getElementById("imageUpload");
  const file = fileInput.files[0];
  const previewImg = document.getElementById("previewImage");

  if (!file) {
    previewImg.style.display = "none";
    return;
  }

  previewImg.src = URL.createObjectURL(file);
  previewImg.style.display = "block";
}

// Fake AI suggestion (temporary)
function fakeAI() {
  const resultBox = document.getElementById("aiResult");
  resultBox.innerText = "AI Suggestion: 'Minimalist signature style looks great!'";
}

// Add design to cart (placeholder)
function addToCart() {
  const basePrice = Number(localStorage.getItem("oko-base-price")) || 2500;

  const product = {
    name: "Custom T-shirt",
    color: document.getElementById("colorSelect").value,
    text: document.getElementById("previewText").innerText || "",
    image: document.getElementById("previewImage").src || "",
    price: basePrice
  };

  localStorage.setItem("oko-product", JSON.stringify(product));
  alert("Design saved! Redirecting to checkout...");
  window.location = "checkout.html";
}
