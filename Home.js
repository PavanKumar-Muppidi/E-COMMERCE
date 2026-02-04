let product = [];
function fetchData(){
  fetch("https://dummyjson.com/products").then((res)=>{
    return res.json();
  }).then((val)=>{
    console.log(val.products);
    product = val.products;
    localStorage.setItem("allproducts" , JSON.stringify(product))
    displayProduct(product)
  })
}
fetchData()

function displayProduct(prod){
  let output = "";
  prod.map((val)=>{
    console.log(val);
    output+=`<main>
      <div id="image">
        <img src="${val.thumbnail}"/>
      </div>
      <h3>${val.title}</h3>
      <div id="info-1">
      <h3>Rating:${val.rating}</h3>
      <h3>Price: ₹${Math.round(val.price*90)}</h3>
      </div>
      <div id="info-2">
      <h3>Instock:${val.stock}</h3>
      <button onclick="details(${val.id})">Details</button>
      </div>
    </main>`
  })
  document.getElementById("productContainer").innerHTML=output
}

document.getElementById("searchbar").addEventListener("input",function searchItem(event){
  let searchTerm = event.target.value.toLowerCase();
  let filteredProduct = product.filter((v)=>{
    return (v.title.toLowerCase().includes(searchTerm)||
  v.category.toLowerCase().includes(searchTerm));
  });
  displayProduct(filteredProduct);
})

function details(productId){
  localStorage.setItem("productId" , productId);
  window.location.href="../viewDetails/viewDetails.html"
}