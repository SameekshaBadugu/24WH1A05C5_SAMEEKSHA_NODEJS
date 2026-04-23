function login() {
  alert("Login Successful");
  window.location = "catalog.html";
}

function register() {
  alert("Registration Successful");
  window.location = "index.html";
}

function logout() {
  alert("Logged out successfully");
  window.location = "index.html";
}

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(name, price) {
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
  let table = document.getElementById("cartTable");
  let total = 0;

  cart.forEach((item, index) => {
    let row = table.insertRow();

    row.insertCell(0).innerText = item.name;
    row.insertCell(1).innerText = item.qty;
    row.insertCell(2).innerText = "$" + item.price;
    row.insertCell(3).innerText = "$" + (item.price * item.qty);

    let btn = document.createElement("button");
    btn.innerText = "Remove";
    btn.className = "remove-btn";
    btn.onclick = () => removeItem(index);

    row.insertCell(4).appendChild(btn);

    total += item.price * item.qty;
  });

  document.getElementById("total").innerText = "Total: $" + total;
}

function removeItem(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  location.reload();
}

function proceedToCheckout() {
  if (cart.length === 0) {
    alert("Cart is empty!");
    return;
  }

  alert("Order placed successfully!");
  localStorage.removeItem("cart");
  window.location = "catalog.html";
}