require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();

// ⬇⬇ MongoDB bağlantısını başlat
connectDB();

// ⬇⬇ CORS — en üst düzeyde ve doğru ayarlar ile
app.use(cors({
  origin: "*",
  methods: "GET,POST,PUT,DELETE,OPTIONS",
  allowedHeaders: "Content-Type",
}));

// ⬇⬇ Preflight (OPTIONS) isteklerini kabul et
app.options("/api/checkout", cors());
app.options("/api/products", cors());

// ⬇⬇ JSON verilerini kabul et
app.use(express.json());

// ⬇⬇ Debug log (istekleri terminalde gösterir)
app.use((req, res, next) => {
  console.log("➡️ Incoming:", req.method, req.url);
  next();
});

// ⬇⬇ Route'ları bağla
const productsRoute = require("./routes/products");
const checkoutRoute = require("./routes/checkout");

app.use("/api/products", productsRoute);
app.use("/api/checkout", checkoutRoute);

// ⬇⬇ Root endpoint (isteğe bağlı test için)
app.get("/", (req, res) => res.send("API OK 🚀"));

// ⬇⬇ Sunucuyu başlat
const PORT = 8500;
app.listen(PORT, () => {
  console.log(`🟢 Server running at http://127.0.0.1:${PORT}`);
});