function login() {
  alert("Login Successful");
  window.location = "events.html";
}
function register() {
  alert("Registration Successful");
  window.location = "index.html";
}
function logout() {
  alert("Logged out successfully");
  window.location = "index.html";
}
function addToCart(name, price) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let existing = cart.find(item => item.name === name);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ name, price, qty: 1 });
  }
  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Added to cart");
}
function loadCart() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let table = document.getElementById("cartTable");
  let total = 0;
  table.innerHTML = "";
  cart.forEach((item, index) => {
    let row = `<tr>
      <td>${item.name}</td>
      <td>${item.qty}</td>
      <td>$${item.price}</td>
      <td>$${item.price * item.qty}</td>
      <td><button class="btn btn-danger" onclick="removeItem(${index})">Remove</button></td>
    </tr>`;
    table.innerHTML += row;
    total += item.price * item.qty;
  });
  document.getElementById("total").innerText = "Total: $" + total;
}
function removeItem(index) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  location.reload();
}
function checkout() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  if (cart.length === 0) {
    alert("Cart is empty!");
    return;
  }
  alert("Booking Confirmed!");
  localStorage.removeItem("cart");
  window.location = "events.html";
}