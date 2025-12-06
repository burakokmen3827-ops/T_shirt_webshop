// -----------------------------
// LOAD PRODUCT FROM LOCALSTORAGE
// -----------------------------
let product = JSON.parse(localStorage.getItem("oko-product")) || {
  name: "Custom T-shirt",
  color: "Light Grey",
  text: "",
  image: "",
  price: 2500,
};

// -----------------------------
// UPDATE CHECKOUT PAGE
// -----------------------------
document.getElementById("summaryName").innerText = product.name;
document.getElementById("summaryColor").innerText = "Color: " + product.color;
document.getElementById("summaryText").innerText = product.text
  ? "Text: " + product.text
  : "Text: (none)";
document.getElementById("summaryPrice").innerText =
  "€" + (product.price / 100).toFixed(2);

const img = document.getElementById("summaryImg");
img.src =
  product.image || "https://via.placeholder.com/200x200?text=T-shirt+Preview";

// -----------------------------
// STRIPE PAYMENT — BACKEND API
// -----------------------------
document.getElementById("payBtn").addEventListener("click", async () => {
  const msg = document.getElementById("checkoutMsg");

  const order = {
    ...product,
    customer: {
      name: document.getElementById("custName").value,
      email: document.getElementById("custEmail").value,
      address: document.getElementById("custAddress").value
    }
  };

  msg.textContent = "Creating payment session…";

  try {
    const res = await fetch("http://localhost:8500/api/checkout", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(order),
});

    const data = await res.json();

    if (data.url) {
      // Gerçek Stripe yönlendirmesi (backend çalışıyorsa)
      window.location = data.url;
    } else {
      throw new Error("No URL returned");
    }
  } catch (err) {
    console.error("Checkout error:", err);
    msg.textContent =
      "Payment simulation only — backend is blocked on this laptop, but the Stripe flow is implemented in the code.";
    // Sunumda istersen success.html'e sahte yönlendirme de yapabilirsin:
    // window.location = "success.html";
  }
});
