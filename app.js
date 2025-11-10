const products = [
    { name: "Olma", price: 15000, quantity: 0 },
    { name: "Banan", price: 25000, quantity: 0 },
    { name: "Shaftoli", price: 30000, quantity: 0 },
    { name: "Kiwi", price: 32000, quantity: 0 },
    { name: "Anor", price: 40000, quantity: 0 },
    { name: "Nok", price: 27000, quantity: 0 },
    { name: "O'rik", price: 10000, quantity: 0 },
    { name: "Mango", price: 75000, quantity: 0 },
];
let cart = [];
function updateQuantity(index, action) {
    if (action === 'increase') {
        products[index].quantity++;
    } else if (action === 'decrease' && products[index].quantity > 0) {
        products[index].quantity--;
    }
    document.getElementById(`quantity${index}`).textContent = products[index].quantity;
}
function addToCart() {
    products.forEach((product, i) => {
        if (product.quantity > 0) {
            const existing = cart.find(item => item.name === product.name);
            if (existing) {
                existing.quantity += product.quantity;
            } else {
                cart.push({ ...product });
            }
            product.quantity = 0;
            document.getElementById(`quantity${i}`).textContent = 0;
        }
    });
    updateCart();
}
function updateCart() {
    const box = document.getElementById('cart-items');
    box.innerHTML = "";
    let total = 0;
    cart.forEach(item => {
        const div = document.createElement('div');
        div.textContent = `${item.name} - ${item.quantity} ta - ${item.price * item.quantity} UZS`;
        box.appendChild(div);

        total += item.price * item.quantity;
    });
    document.getElementById('total-price').textContent = total;
}
function clearCart() {
    cart = [];
    updateCart();
}
function checkout() {
    alert("To'lov muvaffaqiyatli amalga oshirildi !!!");
    clearCart();
}
function toggleCart() {
    const menu = document.getElementById('cart-menu');
    menu.style.right = menu.style.right === "0px" ? "-300px" : "0px";
}
function toggleCart() {
    const menu = document.getElementById("cart-menu");
    const cartItems = document.getElementById("cart-items");
    const totalPrice = document.getElementById("total-price");
    if (cart.length === 0) {
        cartItems.innerHTML = "<p style='text-align:center;'> Savat bo‘sh</p>";
        totalPrice.textContent = 0;
    }
    menu.style.right = menu.style.right === "0px" ? "-400px" : "0px";
}
