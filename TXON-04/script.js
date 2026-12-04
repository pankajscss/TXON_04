
/* =====================================
   1. Local Product JSON Dataset
===================================== */

const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        category: "Electronics",
        price: 2499,
        rating: 4.5,
        description: "Premium wireless headphones with clear sound, deep bass and comfortable ear cushions.",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600"
    },
    {
        id: 2,
        name: "Smart Watch",
        category: "Electronics",
        price: 3999,
        rating: 4.7,
        description: "A stylish smart watch with fitness tracking, notifications and heart rate monitoring.",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"
    },
    {
        id: 3,
        name: "Running Shoes",
        category: "Fashion",
        price: 1999,
        rating: 4.3,
        description: "Lightweight and comfortable running shoes designed for everyday activities.",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"
    },
    {
        id: 4,
        name: "Casual Backpack",
        category: "Accessories",
        price: 1499,
        rating: 4.2,
        description: "A spacious and durable backpack suitable for college, travel and daily use.",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600"
    },
    {
        id: 5,
        name: "Digital Camera",
        category: "Electronics",
        price: 15999,
        rating: 4.8,
        description: "Capture beautiful photos with this compact digital camera.",
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600"
    },
    {
        id: 6,
        name: "Men's T-Shirt",
        category: "Fashion",
        price: 699,
        rating: 4.1,
        description: "Soft cotton casual T-shirt with a comfortable fit for everyday wear.",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600"
    },
    {
        id: 7,
        name: "Sunglasses",
        category: "Accessories",
        price: 999,
        rating: 4.4,
        description: "Modern sunglasses with a stylish frame for everyday outdoor use.",
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600"
    },
    {
        id: 8,
        name: "Coffee Maker",
        category: "Home",
        price: 2799,
        rating: 4.6,
        description: "Prepare delicious coffee at home with this easy-to-use coffee maker.",
        image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600"
    },
    {
        id: 9,
        name: "Desk Lamp",
        category: "Home",
        price: 1199,
        rating: 4.3,
        description: "A modern desk lamp providing comfortable lighting for reading and working.",
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600"
    }
];


/* =====================================
   2. Select HTML Elements
===================================== */

const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");

const categoryButtons =
    document.getElementById("categoryButtons");

const productCount =
    document.getElementById("productCount");

const emptyMessage =
    document.getElementById("emptyMessage");

// Modal elements
const productModal =
    document.getElementById("productModal");

const closeModal =
    document.getElementById("closeModal");

const modalImage =
    document.getElementById("modalImage");

const modalTitle =
    document.getElementById("modalTitle");

const modalCategory =
    document.getElementById("modalCategory");

const modalDescription =
    document.getElementById("modalDescription");

const modalPrice =
    document.getElementById("modalPrice");

const modalRating =
    document.getElementById("modalRating");


/* =====================================
   3. Application Variables
===================================== */

let selectedCategory = "All";

let searchText = "";


/* =====================================
   4. Format Price
===================================== */

function formatPrice(price) {

    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0
    }).format(price);

}


/* =====================================
   5. Generate Category Buttons
===================================== */

function renderCategories() {

    const categories = [
        "All",
        ...new Set(products.map(product => product.category))
    ];

    categoryButtons.innerHTML = "";

    categories.forEach(category => {

        const button = document.createElement("button");

        button.textContent = category;

        button.className = "category-btn";

        if (category === selectedCategory) {
            button.classList.add("active");
        }

        button.dataset.category = category;

        categoryButtons.appendChild(button);

    });

}


/* =====================================
   6. Display Product Cards
===================================== */

function displayProducts(productArray) {

    productGrid.innerHTML = "";

    productArray.forEach(product => {

        const card = document.createElement("article");

        card.className = "product-card";

        // Product Image
        const image = document.createElement("img");

        image.src = product.image;

        image.alt = product.name;

        image.className = "product-image";

        image.loading = "lazy";

        image.addEventListener("error", function() {
            image.alt = "Product image unavailable";
        });

        // Product Information
        const info = document.createElement("div");

        info.className = "product-info";

        const category = document.createElement("span");

        category.className = "product-category";

        category.textContent = product.category;

        const name = document.createElement("h3");

        name.textContent = product.name;

        const description = document.createElement("p");

        description.className = "product-description";

        description.textContent = product.description;

        // Bottom Section
        const bottom = document.createElement("div");

        bottom.className = "product-bottom";

        const price = document.createElement("span");

        price.className = "product-price";

        price.textContent = formatPrice(product.price);

        const viewButton = document.createElement("button");

        viewButton.className = "view-button";

        viewButton.textContent = "View Details";

        viewButton.dataset.id = product.id;

        // Build Product Card
        bottom.appendChild(price);

        bottom.appendChild(viewButton);

        info.appendChild(category);

        info.appendChild(name);

        info.appendChild(description);

        info.appendChild(bottom);

        card.appendChild(image);

        card.appendChild(info);

        productGrid.appendChild(card);

    });

    // Update Product Count
    productCount.textContent =
        `${productArray.length} products`;

    // Show Empty Message
    emptyMessage.hidden = productArray.length !== 0;

}


/* =====================================
   7. Search and Filter Products
===================================== */

function filterProducts() {

    let filteredProducts = products.filter(product => {

        const matchesSearch =
            product.name.toLowerCase().includes(searchText) ||
            product.category.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        return matchesSearch && matchesCategory;

    });


    /* =================================
       8. Sort Products by Price
    ================================= */

    const sortValue = sortSelect.value;

    if (sortValue === "low-high") {

        filteredProducts.sort((a, b) => {
            return a.price - b.price;
        });

    }

    else if (sortValue === "high-low") {

        filteredProducts.sort((a, b) => {
            return b.price - a.price;
        });

    }

    displayProducts(filteredProducts);

}


/* =====================================
   9. Live Search
===================================== */

searchInput.addEventListener("input", function() {

    searchText = searchInput.value.trim().toLowerCase();

    filterProducts();

});


/* =====================================
   10. Category Filtering
===================================== */

categoryButtons.addEventListener("click", function(event) {

    const button = event.target.closest(".category-btn");

    if (!button) return;

    selectedCategory = button.dataset.category;

    // Update active category
    document.querySelectorAll(".category-btn").forEach(btn => {

        btn.classList.remove("active");

    });

    button.classList.add("active");

    filterProducts();

});


/* =====================================
   11. Price Sorting
===================================== */

sortSelect.addEventListener("change", function() {

    filterProducts();

});


/* =====================================
   12. Open Product Detail Modal
===================================== */

productGrid.addEventListener("click", function(event) {

    const button = event.target.closest(".view-button");

    if (!button) return;

    const productId = Number(button.dataset.id);

    const product = products.find(item => {
        return item.id === productId;
    });

    if (product) {

        openProductModal(product);

    }

});


/* =====================================
   13. Display Modal Information
===================================== */

function openProductModal(product) {

    modalImage.src = product.image;

    modalImage.alt = product.name;

    modalTitle.textContent = product.name;

    modalCategory.textContent = product.category;

    modalDescription.textContent = product.description;

    modalPrice.textContent = formatPrice(product.price);

    modalRating.textContent =
        `⭐ Rating: ${product.rating} / 5`;

    productModal.hidden = false;

    document.body.style.overflow = "hidden";

    closeModal.focus();

}


/* =====================================
   14. Close Modal
===================================== */

function hideModal() {

    productModal.hidden = true;

    document.body.style.overflow = "";

}


// Close Button
closeModal.addEventListener("click", hideModal);


// Close When Clicking Outside Modal
productModal.addEventListener("click", function(event) {

    if (event.target === productModal) {

        hideModal();

    }

});


// Close Using Escape Key
document.addEventListener("keydown", function(event) {

    if (event.key === "Escape" && !productModal.hidden) {

        hideModal();

    }

});


/* =====================================
   15. Initialize Application
===================================== */

renderCategories();

filterProducts();
