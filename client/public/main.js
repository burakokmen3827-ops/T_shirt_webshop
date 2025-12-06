// Public API: Fetch random quote
async function loadQuote() {
  try {
    const res = await fetch("https://api.quotable.io/random");
    const data = await res.json();
    document.getElementById("quoteBox").innerText = data.content;
  } catch (err) {
    document.getElementById("quoteBox").innerText = "Could not load quote.";
  }
}

loadQuote();

// Checkout button → Backend Stripe API (later)
document.getElementById("checkoutBtn").addEventListener("click", async () => {
  alert("Checkout will be connected to Stripe backend later.");
});