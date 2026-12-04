
// STYLERACK - ONLINE CLOTHING SHOWCASE

const products = [
    {id:1, name:"Cotton Kurti", price:899, category:"Women", image:"https://images.unsplash.com/photo-1754391851702-e5275cf80e34?auto=format&fit=crop&fm=jpg&q=80&w=800"},
    {id:2, name:"Elegant Saree", price:1899, category:"Women", image:"https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800"},
    {id:3, name:"Floral Maxi Dress", price:1499, category:"Women", image:"https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800"},
    {id:4, name:"Silk Saree", price:1299, category:"Women", image:"https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=800"},
    {id:5, name:"Casual Top", price:699, category:"Women", image:"https://images.unsplash.com/photo-1551163943-3f6a855d1153?w=800"},
    {id:6, name:"Short Skirt", price:999, category:"Women", image:"https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=800"},
    {id:7, name:"Casual shirt", price:999, category:"Men", image:"https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800"},
    {id:8, name:"Denim Jacket", price:1799, category:"Men", image:"https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800"},
    {id:9, name:"Casual T-Shirt", price:599, category:"Men", image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800"},
    {id:10, name:"Formals", price:1199, category:"Men", image:"https://images.unsplash.com/photo-1617137968427-85924c800a22?w=800"},
    {id:11, name:"Classic Jeans", price:1399, category:"Men", image:"https://images.unsplash.com/photo-1542272604-787c3835535d?w=800"},
    {id:12, name:"Casual Hoodie", price:1499, category:"Men", image:"https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800"},
    {id:13, name:"Kids Casual Wear", price:699, category:"Kids", image:"https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=800"},
    {id:14, name:"Kids Party Outfit", price:999, category:"Kids", image:"https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=800"},
    {id:15, name:"Classic Handbag", price:1299, category:"Accessories", image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800"},
    {id:16, name:"Fashion Sunglasses", price:599, category:"Accessories", image:"https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800"},
    {id:17, name:"Wrist Watch", price:1599, category:"Accessories", image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800"},
    {id:18, name:"Stylish Shoes", price:1499, category:"Accessories", image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800"},
    {id:19, name:"Designer Anarkali", price:2199, category:"Women", image:"https://images.unsplash.com/photo-1583391733981-8498402b4b8c?w=800"},
    {id:20, name:"Traditional Men's Wear", price:1699, category:"Men", image:"https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=800"}
];

// CART AND WISHLIST
let cart = [];
let wishlist = [];

// DISPLAY PRODUCTS
function displayProducts(list = products) {
    const container = document.getElementById("product-list");
    container.innerHTML = "";

    if (list.length === 0) {
        container.innerHTML = "<p>No products found.</p>";
        return;
    }

    list.forEach(product => {
        container.innerHTML += `
            <div class="product-card">
                <img src="${product.image}"
                     alt="${product.name}"
                     onerror="this.onerror=null;this.src='https://placehold.co/400x300?text=StyleRack'">

                <h3>${product.name}</h3>
                <p>₹${product.price}</p>

                <button onclick="showDetails(${product.id})">
                    View Details
                </button>

                <button class="secondary" onclick="addToCart(${product.id})">
                    Add to Cart
                </button>

                <button class="secondary" onclick="addToWishlist(${product.id})">
                    ❤️ Wishlist
                </button>
            </div>
        `;
    });
}

// SEARCH AND CATEGORY FILTER
function filterProducts() {
    const search = document.getElementById("search-input").value.toLowerCase();
    const category = document.getElementById("category-filter").value;

    const filtered = products.filter(product =>
        product.name.toLowerCase().includes(search) &&
        (category === "All" || product.category === category)
    );

    displayProducts(filtered);
}

document.getElementById("search-input").addEventListener("input", filterProducts);
document.getElementById("category-filter").addEventListener("change", filterProducts);

// PRODUCT DETAILS AND SIZE
function showDetails(id) {
    const product = products.find(item => item.id === id);

    document.getElementById("product-details").innerHTML = `
        <img src="${product.image}"
             alt="${product.name}"
             onerror="this.onerror=null;this.src='https://placehold.co/400x300?text=StyleRack'">

        <h2>${product.name}</h2>
        <p>Category: ${product.category}</p>
        <h3>₹${product.price}</h3>

        <label>Select Size:</label>

        <select id="selected-size">
            <option value="S">Small (S)</option>
            <option value="M" selected>Medium (M)</option>
            <option value="L">Large (L)</option>
            <option value="XL">Extra Large (XL)</option>
        </select>

        <button onclick="addToCart(${product.id}, document.getElementById('selected-size').value); closeDetails();">
            Add to Cart
        </button>
    `;

    document.getElementById("product-modal").style.display = "flex";
}

function closeDetails() {
    document.getElementById("product-modal").style.display = "none";
}

// ADD TO CART
function addToCart(id, size = "M") {
    const product = products.find(p => p.id === id);

    const existing = cart.find(item =>
        item.id === id && item.size === size
    );

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({...product, size, quantity: 1});
    }

    updateCart();
}

// UPDATE CART
function updateCart() {
    const container = document.getElementById("cart-items");
    container.innerHTML = "";

    if (cart.length === 0) {
        container.innerHTML = "<p>Your cart is empty.</p>";
    }

    let total = 0;

    cart.forEach((item, index) => {
        total += item.price * item.quantity;

        container.innerHTML += `
            <div class="cart-item">
                <span>
                    ${item.name} | Size: ${item.size} | ₹${item.price}
                </span>

                <div>
                    <button onclick="changeQuantity(${index}, -1)">−</button>
                    ${item.quantity}
                    <button onclick="changeQuantity(${index}, 1)">+</button>
                    <button onclick="removeItem(${index})">Remove</button>
                </div>
            </div>
        `;
    });

    document.getElementById("total").textContent = total;
}

// CHANGE QUANTITY
function changeQuantity(index, amount) {
    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    updateCart();
}

// REMOVE CART ITEM
function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}

// WISHLIST
function addToWishlist(id) {
    if (!wishlist.some(product => product.id === id)) {
        wishlist.push(products.find(p => p.id === id));
    }

    updateWishlist();
}

function updateWishlist() {
    const container = document.getElementById("wishlist-items");
    container.innerHTML = "";

    if (wishlist.length === 0) {
        container.innerHTML = "<p>Your wishlist is empty.</p>";
    }

    wishlist.forEach((product, index) => {
        container.innerHTML += `
            <div class="wishlist-item">
                <span>${product.name} - ₹${product.price}</span>

                <button onclick="addToCart(${product.id})">
                    Add to Cart
                </button>

                <button onclick="removeWishlist(${index})">
                    Remove
                </button>
            </div>
        `;
    });
}

function removeWishlist(index) {
    wishlist.splice(index, 1);
    updateWishlist();
}

// CHECKOUT
function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    document.getElementById("checkout-modal").style.display = "flex";
}

function closeCheckout() {
    document.getElementById("checkout-modal").style.display = "none";
}

// PLACE ORDER - DEMO ONLY
function placeOrder() {
    const name = document.getElementById("customer-name").value.trim();
    const address = document.getElementById("customer-address").value.trim();
    const phone = document.getElementById("customer-phone").value.trim();
    const payment = document.getElementById("payment-method").value;

    if (!name || !address || !phone) {
        alert("Please fill in all delivery details.");
        return;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
        alert("Enter a valid 10-digit phone number.");
        return;
    }

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    alert(
        "Order placed successfully!\n" +
        "Customer: " + name + "\n" +
        "Total: ₹" + total + "\n" +
        "Payment: " + payment +
        "\n\nThis is a demo order. No actual payment was processed."
    );

    cart = [];
    updateCart();
    closeCheckout();
}

// INITIALIZE WEBSITE
displayProducts();
updateCart();
updateWishlist();
