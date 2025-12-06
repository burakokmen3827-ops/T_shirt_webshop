const express = require("express");
const router = express.Router();
const Stripe = require("stripe");

// Buraya kendi Stripe SECRET KEY'ini yaz:
const stripe = new Stripe("sk_test_51SVUF6R3YklOOvbMy5YNE59Wmu56Wh5yBwq9bjJLfn8zTLK4ZoKytZBUXqtPqpO3Lliew8vtZIFcd28gR1tAu5cB00w0xzlyle");

router.post("/", async (req, res) => {
  try {
    const order = req.body;

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "eur",
            product_data: {
              name: order.name || "Custom T-shirt",
            },
            unit_amount: order.price || 2500,
          },
          quantity: 1,
        },
      ],
      success_url: "http://127.0.0.1:5500/client/public/success.html",
      cancel_url: "http://127.0.0.1:5500/client/public/cancel.html",
    });

    res.json({ url: session.url });
  } catch (err) {
    console.error("Stripe error:", err);
    res.status(500).json({ error: "checkout_failed" });
  }
});

module.exports = router;
