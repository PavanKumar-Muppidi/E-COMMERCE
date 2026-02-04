document.addEventListener("DOMContentLoaded", () => {
  let productDetails = document.getElementById("productDetails");
  let allproducts = JSON.parse(localStorage.getItem("allproducts"));
  let productId = localStorage.getItem("productId");

  if (allproducts && productId) {
    let selectedProduct = allproducts.find(p => p.id == productId);

    if (selectedProduct) {
      productDetails.innerHTML = `
        <main>
          <div class="product-container">
            <div class="product-image">
              <img src="${selectedProduct.thumbnail}" alt="${selectedProduct.title}">
            </div>

            <div class="product-info">
              <h1>${selectedProduct.title}</h1>
           
              <p><b>Category:</b> ${selectedProduct.category}</p>
              <p><b>Description:</b> ${selectedProduct.description}</p>
              <p class="price">₹ ${Math.round(selectedProduct.price*90)}</p>

              <div class="btn-group">
                <button class="add-cart">Add to Cart</button>
                <button class="back-home" onclick="history.back()">Back to Home</button>
              </div>
            </div>
          </div>

          <div class="reviews">
            <h2>Customer reviews</h2>
            <hr>
            <div class="review">
              <div class="stars">❤️❤️❤️❤️🖤</div>
              <p>Great product!</p>
              <small>By Liam Garcia</small>
            </div>
             <hr>
            <div class="review">
              <div class="stars">❤️❤️❤️❤️</div>
              <p>Great product!</p>
              <small>By Ruby Andrews</small>
            </div>
              <hr>
            <div class="review">
              <div class="stars">❤️❤️❤️❤️❤️</div>
              <p>Worth buying!</p>
              <small>By Emma Brown</small>
            </div>
          </div>
        </main>
      `;

      document.getElementsByClassName("add-cart")[0].addEventListener("click",()=>{
        addToCart(selectedProduct)
      })
    } else {
      productDetails.innerHTML = `<p>Product not available</p>`;
    }
  } else {
    productDetails.innerHTML = `<p>Product not found</p>`;
  }
});

function addToCart(product){
  let cart =JSON.parse(localStorage.getItem("cart")) || [];
  cart.push(product);
  localStorage.setItem("cart",JSON.stringify(cart))
  alert("Product added successfully");
}


