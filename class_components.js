<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Shoe Shop</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      background: #f4f4f4;
      margin: 0;
      padding: 0;
    }
    header {
      background: #333;
      color: white;
      padding: 15px;
      text-align: center;
    }
    .container {
      display: flex;
      justify-content: center;
      flex-wrap: wrap;
      margin: 20px;
    }
    .card {
      background: white;
      width: 220px;
      margin: 15px;
      padding: 15px;
      border-radius: 10px;
      box-shadow: 0 4px 6px rgba(0,0,0,0.1);
      text-align: center;
    }
    .card img {
      width: 100%;
      height: 150px;
      object-fit: cover;
      border-radius: 8px;
    }
    .card h3 {
      margin: 10px 0;
    }
    .card p {
      color: green;
      font-weight: bold;
    }
    button {
      background: #333;
      color: white;
      border: none;
      padding: 10px;
      cursor: pointer;
      border-radius: 5px;
    }
    button:hover {
      background: #555;
    }
    #cart {
      margin: 20px;
      text-align: center;
      font-size: 18px;
    }
  </style>
</head>
<body>

  <header>
    <h1>👟 Shoe Shopping</h1>
  </header>

  <div class="container">
    <div class="card">
      <img src="https://via.placeholder.com/200x150?text=Red+Sneakers" alt="Red Sneakers">
      <h3>Red Sneakers</h3>
      <p>$50</p>
      <button onclick="addToCart('Red Sneakers')">Add to Cart</button>
    </div>
    <div class="card">
      <img src="https://via.placeholder.com/200x150?text=Blue+Shoes" alt="Blue Shoes">
      <h3>Blue Shoes</h3>
      <p>$60</p>
      <button onclick="addToCart('Blue Shoes')">Add to Cart</button>
    </div>
    <div class="card">
      <img src="https://via.placeholder.com/200x150?text=Black+Sports" alt="Black Sports">
      <h3>Black Sports</h3>
      <p>$70</p>
      <button onclick="addToCart('Black Sports')">Add to Cart</button>
    </div>
  </div>

  <div id="cart">
    🛒 Cart: <span id="cart-count">0</span> items
  </div>

  <script>
    let cartCount = 0;
    function addToCart(item) {
      cartCount++;
      document.getElementById("cart-count").innerText = cartCount;
      alert(item + " added to cart!");
    }
  </script>

</body>
</html>
