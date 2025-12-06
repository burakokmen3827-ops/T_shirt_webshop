async function fetchProducts() {
  try {
    const res = await fetch("http://127.0.0.1:8500/api/products");
    const products = await res.json();

    const productContainer = document.querySelector(".product-grid");
    productContainer.innerHTML = "";

    products.forEach((product) => {
      productContainer.innerHTML += `
        <div class="product-card">
          <img src="${product.image}" alt="${product.name}" style="width: 200px; height: 200px; object-fit: cover;">
          <h3>${product.name}</h3>
          <p>€${(product.price / 100).toFixed(2)}</p>
          <button onclick="customizeProduct('${product._id}', ${product.price})">
            Customize
          </button>
        </div>
      `;
    });
  } catch (error) {
    console.error("Ürün yüklenemedi:", error);
  }
}

// Yeni: Fiyatı localStorage’a kaydediyoruz
function customizeProduct(id, price) {
  localStorage.setItem("oko-base-price", price);
  window.location.href = `design.html?product=${id}`;
}

fetchProducts();
