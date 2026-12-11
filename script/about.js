
// Update Cart Count

function updateCartCount() {

    const cart =
        JSON.parse(localStorage.getItem("aromaCart")) || [];

    const totalItems = cart.reduce(
        (total, item) => total + (item.quantity || 1),
        0
    );

    document.getElementById("cart-count").textContent = totalItems;

}


// Cart Button

function showCart() {

    alert("Your cart items are saved!");

}


// Profile Button

function showProfile() {

    alert("Profile section will be added soon!");

}


// Initial Cart Count

updateCartCount();
