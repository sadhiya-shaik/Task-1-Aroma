
// Product Details

const perfumes = [

    {
        id: 1,
        name: "Dior Sauvage",
        brand: "Dior",
        price: 6500,
        type: "Woody",
        image: "images/dior-img.jpg"
    },

    {
        id: 2,
        name: "Chanel No. 5",
        brand: "Chanel",
        price: 7200,
        type: "Floral",
        image: "images/chanel-img.jpg"
    },

    {
        id: 3,
        name: "Bright Crystal",
        brand: "Versace",
        price: 2800,
        type: "Fresh",
        image: "images/versace-img.jpg"
    },

    {
        id: 4,
        name: "Gucci Bloom",
        brand: "Gucci",
        price: 4500,
        type: "Floral",
        image: "images/gucci-img.jpg"
    },

    {
        id: 5,
        name: "YSL Libre",
        brand: "YSL",
        price: 5500,
        type: "Oriental",
        image: "images/libre-img.jpg"
    },

    {
        id: 6,
        name: "Lattafa Khamrah",
        brand: "Lattafa",
        price: 1800,
        type: "Oriental",
        image: "images/lattafa-img.jpg"
    }

];


// HTML Elements

const productList = document.getElementById("product-list");
const productCount = document.getElementById("product-count");


// Display Products

function displayProducts(products) {

    productList.innerHTML = "";

    productCount.textContent = `${products.length} products found`;

    if (products.length === 0) {

        productList.innerHTML =
            `<p class="no-products">No perfumes found.</p>`;

        return;
    }

    products.forEach(perfume => {

        const card = document.createElement("div");

        card.className = "product-card";

        card.innerHTML = `

            <img src="${perfume.image}" alt="${perfume.name}">

            <div class="product-info">

                <h3>${perfume.name}</h3>

                <p class="brand">${perfume.brand}</p>

                <p class="price">
                    ₹${perfume.price.toLocaleString("en-IN")}
                </p>

                <button onclick="addToCart(${perfume.id})">
                    Add to Cart
                </button>

            </div>

        `;

        productList.appendChild(card);

    });

}


// Search, Filter and Sort

function applyFilters() {

    const searchText =
        document.getElementById("search-input").value.toLowerCase().trim();


    const selectedBrands = [
        ...document.querySelectorAll(".brand-filter:checked")
    ].map(input => input.value);


    const selectedTypes = [
        ...document.querySelectorAll(".type-filter:checked")
    ].map(input => input.value);


    const selectedPrice =
        document.querySelector('input[name="price"]:checked').value;


    const params = new URLSearchParams(window.location.search);

    const selectedBrand = params.get("brand");


    let filteredProducts = perfumes.filter(perfume => {

        const searchMatch =
            perfume.name.toLowerCase().includes(searchText) ||
            perfume.brand.toLowerCase().includes(searchText);


        const brandMatch =
            selectedBrands.length === 0 ||
            selectedBrands.includes(perfume.brand);


        const typeMatch =
            selectedTypes.length === 0 ||
            selectedTypes.includes(perfume.type);


        const urlBrandMatch =
            !selectedBrand ||
            perfume.brand.toLowerCase() === selectedBrand.toLowerCase();


        let priceMatch = true;

        if (selectedPrice === "1000") {
            priceMatch = perfume.price < 1000;
        }

        else if (selectedPrice === "3000") {
            priceMatch =
                perfume.price >= 1000 && perfume.price <= 3000;
        }

        else if (selectedPrice === "5000") {
            priceMatch =
                perfume.price > 3000 && perfume.price <= 5000;
        }

        else if (selectedPrice === "above") {
            priceMatch = perfume.price > 5000;
        }


        return searchMatch &&
               brandMatch &&
               typeMatch &&
               urlBrandMatch &&
               priceMatch;

    });


    // Sorting

    const sortValue =
        document.getElementById("sort-products").value;


    if (sortValue === "low-high") {
        filteredProducts.sort((a, b) => a.price - b.price);
    }

    else if (sortValue === "high-low") {
        filteredProducts.sort((a, b) => b.price - a.price);
    }

    else if (sortValue === "name") {
        filteredProducts.sort((a, b) =>
            a.name.localeCompare(b.name)
        );
    }


    displayProducts(filteredProducts);

}


// Search Button

document.getElementById("search-btn").addEventListener("click", applyFilters);


// Search while typing

document.getElementById("search-input").addEventListener("input", applyFilters);


// Brand Filter

document.querySelectorAll(".brand-filter").forEach(input => {

    input.addEventListener("change", applyFilters);

});


// Type Filter

document.querySelectorAll(".type-filter").forEach(input => {

    input.addEventListener("change", applyFilters);

});


// Price Filter

document.querySelectorAll('input[name="price"]').forEach(input => {

    input.addEventListener("change", applyFilters);

});


// Sort Products

document.getElementById("sort-products").addEventListener("change", applyFilters);


// Clear All Filters

document.getElementById("clear-filters").addEventListener("click", () => {

    document.querySelectorAll(
        ".brand-filter, .type-filter"
    ).forEach(input => {

        input.checked = false;

    });


    document.querySelector(
        'input[name="price"][value="all"]'
    ).checked = true;


    document.getElementById("search-input").value = "";

    document.getElementById("sort-products").value = "default";


    // Remove selected brand from URL
    window.history.replaceState({}, "", "category.html");

    applyFilters();

});


// Add to Cart

function addToCart(id) {

    const perfume = perfumes.find(item => item.id === id);

    let cart = JSON.parse(localStorage.getItem("aromaCart")) || [];

    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {

        existingItem.quantity =
            (existingItem.quantity || 1) + 1;

    }

    else {

        cart.push({
            ...perfume,
            quantity: 1
        });

    }

    localStorage.setItem("aromaCart", JSON.stringify(cart));

    updateCartCount();

    alert(`${perfume.name} added to cart!`);

}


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


// Initial Display

updateCartCount();

applyFilters();
