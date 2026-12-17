
/* =====================================
   FURNITURE MARK GALLERY
   CATALOGUE JAVASCRIPT
===================================== */


// =====================================
// PRODUCT DATABASE
// =====================================

const products = [

    // PRODUCT 1 - STEELCASE CHAIR

    {
        id: 1,
        name: "Steelcase Lets B Chair",
        category: "chairs",
        description: "Black ergonomic office chair.",
        price: null,

        image: "JmnqfOR8cxs76YWzJYOxkTwk81KGumg9Dg7ozilz4BO-9X7enst2no2PCFd7hCGixfh4ZCmKvtC64pQNNOJMyIGZBtnO0bXH0gDNUrcpmHWNNVS7PZwkzDFpZfnXiMyy9qMMdfMndOMYtljYKG7yY4qMFMuleJtxyBdX-nkUZEIFPQ8-kVjaPXmYGVUPpBO1.jpeg",

        images: [
            "JmnqfOR8cxs76YWzJYOxkTwk81KGumg9Dg7ozilz4BO-9X7enst2no2PCFd7hCGixfh4ZCmKvtC64pQNNOJMyIGZBtnO0bXH0gDNUrcpmHWNNVS7PZwkzDFpZfnXiMyy9qMMdfMndOMYtljYKG7yY4qMFMuleJtxyBdX-nkUZEIFPQ8-kVjaPXmYGVUPpBO1.jpeg",

            "Qw3t-OCqZUUYrKlnUqCX5WFSBI_NxD652dMOK5EWlxfGaOp3PE5lmsKl2KVw_pR58InA_43Na_3TazFSqc4j7psEKXr52KBF7AbiwbFVMzw2pOzW1o-z921JPmpTxaDiuq5x8j1qSleAnyUksJGiZJsKxhXlmgiM18RReyJLnK9MRZw2HNxNMcrQfUGHE2R6.jpeg"
        ]
    },


    // PRODUCT 2 - FEATHERLITE HEIGHT ADJUSTABLE TABLE

    {
        id: 2,
        name: "Featherlite Height Adjustable Table",
        category: "tables",

        description: "Premium 5 × 2.5 ft height-adjustable workstation featuring a light wood-finish tabletop, sturdy black metal frame and digital control panel.",

        price: null,

        image: "WhatsApp Image 2026-12-16 at 6.45.19 PM.jpeg",

        images: [
            "WhatsApp Image 2026-12-16 at 6.45.19 PM.jpeg",
            "WhatsApp Image 2026-12-16 at 6.37.45 PM.jpeg",
            "WhatsApp Image 2026-12-16 at 6.45.41 PM.jpeg",
            "WhatsApp Image 2026-12-16 at 6.45.29 PM.jpeg",
            "WhatsApp Image 2026-12-16 at 6.37.45 .jpeg"
        ]
    },


    // PRODUCT 3 - BRISTOL ELECTRIC HEIGHT ADJUSTABLE TABLE

    {
        id: 3,
        name: "Bristol Electric Height Adjustable Table",
        category: "tables",

        description: "Modern 4 × 2 ft electric sit-stand workstation featuring a white rounded-edge tabletop, sturdy dark metal frame and convenient button-controlled height adjustment.",

        price: null,

        image: "WhatsApp Image 2026-12-16 at 6.38.17 PM.jpeg",

        images: [
            "WhatsApp Image 2026-12-16 at 6.38.17 PM.jpeg",
            "WhatsApp Image 2026-12-16 at 6.38.18 PM.jpeg",
            "WhatsApp Image 2026-12-16 at 6.38.19 PM.jpeg"
        ]
    }

];


// =====================================
// SHOPPING CART
// =====================================

let cart = [];


// =====================================
// CATEGORY CONNECTIONS
// =====================================

const categoryContainers = {
    tables: "tables-products",
    chairs: "chairs-products",
    sofas: "sofas-products",
    storage: "storage-products",
    home: "home-products"
};


// =====================================
// CATEGORY PAGE LINKS
// =====================================

const categoryLinks = {
    tables: "tables.html",
    chairs: "office-chairs.html",
    sofas: "sofas.html",
    storage: "storage.html",
    home: "home-furniture.html"
};


// =====================================
// DISPLAY PRODUCTS ON CATEGORY PAGES
// =====================================

function displayProducts() {

    const categoryCounts = {};

    // CLEAR CATEGORY CONTAINERS

    Object.values(categoryContainers).forEach(id => {

        const container = document.getElementById(id);

        if (container) {
            container.innerHTML = "";
        }

    });


    // DISPLAY EACH PRODUCT

    products.forEach(product => {

        const containerId =
            categoryContainers[product.category];

        if (!containerId) return;

        const container =
            document.getElementById(containerId);

        if (!container) return;


        categoryCounts[product.category] =
            (categoryCounts[product.category] || 0) + 1;


        // PRODUCT CARD

        const card = document.createElement("div");

        card.className = "product-card";


        // MAIN IMAGE

        const image = document.createElement("img");

        image.src = product.image;
        image.alt = product.name;
        image.className = "product-main-image";
        image.loading = "lazy";

        card.appendChild(image);


        // IMAGE THUMBNAILS

        if (product.images && product.images.length > 1) {

            const gallery = document.createElement("div");

            gallery.className = "product-thumbnails";

            product.images.forEach((imageSrc, index) => {

                const thumbnail = document.createElement("img");

                thumbnail.src = imageSrc;

                thumbnail.alt =
                    product.name + " view " + (index + 1);

                thumbnail.className = "product-thumbnail";
                thumbnail.loading = "lazy";


                if (index === 0) {
                    thumbnail.classList.add("active");
                }


                thumbnail.addEventListener("click", () => {

                    image.src = imageSrc;

                    gallery.querySelectorAll("img").forEach(img => {
                        img.classList.remove("active");
                    });

                    thumbnail.classList.add("active");

                });


                gallery.appendChild(thumbnail);

            });


            card.appendChild(gallery);

        }


        // PRODUCT INFORMATION

        const info = document.createElement("div");

        info.className = "product-info";


        const name = document.createElement("h3");

        name.textContent = product.name;


        const description = document.createElement("p");

        description.textContent = product.description;


        const price = document.createElement("div");

        price.className = "product-price";

        price.textContent = product.price === null
            ? "Price on request"
            : "₹" + product.price.toLocaleString("en-IN");


        // ADD TO CART BUTTON

        const button = document.createElement("button");

        button.className = "add-cart";

        button.textContent = "ADD TO CART";

        button.addEventListener("click", () => {

            addToCart(product.id);

        });


        info.append(
            name,
            description,
            price,
            button
        );

        card.appendChild(info);

        container.appendChild(card);

    });


    // SHOW EMPTY MESSAGE ONLY WHEN THERE ARE NO PRODUCTS

    Object.entries(categoryContainers).forEach(([category, id]) => {

        const container = document.getElementById(id);

        if (!container) return;

        if (!categoryCounts[category]) {

            container.innerHTML =
                '<p class="empty-message">Our collection is being updated. Check back soon!</p>';

        }

    });

}


// =====================================
// ADD PRODUCT TO CART
// =====================================

function addToCart(productId) {

    const product = products.find(
        item => item.id === productId
    );

    if (!product) return;


    const existing = cart.find(
        item => item.id === productId
    );


    if (existing) {

        existing.quantity++;

    } else {

        cart.push({
            ...product,
            quantity: 1
        });

    }


    updateCart();

    alert(product.name + " added to your cart!");

}


// =====================================
// CHANGE PRODUCT QUANTITY
// =====================================

function changeQuantity(productId, amount) {

    const item = cart.find(
        item => item.id === productId
    );

    if (!item) return;


    item.quantity += amount;


    if (item.quantity <= 0) {

        cart = cart.filter(
            item => item.id !== productId
        );

    }


    updateCart();

}


// =====================================
// REMOVE PRODUCT
// =====================================

function removeFromCart(productId) {

    cart = cart.filter(
        item => item.id !== productId
    );

    updateCart();

}


// =====================================
// UPDATE CART DISPLAY
// =====================================

function updateCart() {

    const cartItems =
        document.getElementById("cart-items");

    const cartCount =
        document.getElementById("cart-count");


    if (cartCount) {

        const totalItems = cart.reduce(
            (total, item) => total + item.quantity,
            0
        );

        cartCount.textContent = totalItems;

    }


    if (!cartItems) return;


    if (cart.length === 0) {

        cartItems.textContent =
            "Your cart is currently empty.";

        return;

    }


    cartItems.innerHTML = "";


    cart.forEach(item => {

        const row = document.createElement("div");

        row.className = "cart-item";


        const name = document.createElement("strong");

        name.textContent = item.name;


        const quantity = document.createElement("span");

        quantity.textContent =
            " Quantity: " + item.quantity;


        // MINUS BUTTON

        const minus = document.createElement("button");

        minus.textContent = " − ";

        minus.addEventListener("click", () => {

            changeQuantity(item.id, -1);

        });


        // PLUS BUTTON

        const plus = document.createElement("button");

        plus.textContent = " + ";

        plus.addEventListener("click", () => {

            changeQuantity(item.id, 1);

        });


        // REMOVE BUTTON

        const remove = document.createElement("button");

        remove.textContent = "Remove";

        remove.addEventListener("click", () => {

            removeFromCart(item.id);

        });


        // ITEM PRICE

        const itemTotal = document.createElement("p");

        itemTotal.textContent = item.price === null

            ? "Price to be confirmed"

            : "₹" + (
                item.price * item.quantity
            ).toLocaleString("en-IN");


        row.append(
            name,
            document.createElement("br"),
            quantity,
            minus,
            plus,
            remove,
            itemTotal
        );


        cartItems.appendChild(row);

    });


    // CART TOTAL

    const hasUnknownPrice = cart.some(
        item => item.price === null
    );


    const total = cart.reduce((sum, item) => {

        return sum + (
            item.price === null
                ? 0
                : item.price * item.quantity
        );

    }, 0);


    const totalDisplay = document.createElement("h3");


    totalDisplay.textContent = hasUnknownPrice

        ? "Estimated total: ₹" +
          total.toLocaleString("en-IN") +
          " + products awaiting prices"

        : "Total: ₹" +
          total.toLocaleString("en-IN");


    cartItems.appendChild(totalDisplay);

}


// =====================================
// ENQUIRY CHECKOUT
// =====================================

const checkoutButton =
    document.getElementById("checkout-button");


if (checkoutButton) {

    checkoutButton.addEventListener("click", () => {

        if (cart.length === 0) {

            alert(
                "Please add products to your cart first!"
            );

            return;

        }


        alert(
            "Your cart is ready! " +
            "The customer enquiry form will be connected next."
        );

    });

}


// =====================================
// HOMEPAGE FEATURED PRODUCTS
// =====================================

function displayFeaturedProducts() {

    const container =
        document.getElementById("featured-products-track");

    if (!container) return;


    container.innerHTML = "";


    // USE THE SAME PRODUCT DATABASE

    products.slice(0, 4).forEach(product => {

        const card = document.createElement("div");

        card.className = "featured-product-card";


        // PRODUCT IMAGE

        const image = document.createElement("img");

        image.src = product.image;
        image.alt = product.name;
        image.loading = "lazy";


        // PRODUCT INFORMATION

        const info = document.createElement("div");

        info.className = "featured-product-info";


        const name = document.createElement("h3");

        name.textContent = product.name;


        const description = document.createElement("p");

        description.textContent = product.description;


        // PRODUCT PRICE

        const price = document.createElement("div");

        price.className = "featured-product-price";

        price.textContent = product.price === null
            ? "Price on request"
            : "₹" + product.price.toLocaleString("en-IN");


        // VIEW COLLECTION BUTTON

        const link = document.createElement("a");

        link.href =
            categoryLinks[product.category] || "catalogue.html";

        link.className = "featured-product-button";

        link.textContent = "VIEW COLLECTION";


        info.append(
            name,
            description,
            price,
            link
        );

        card.append(
            image,
            info
        );

        container.appendChild(card);

    });

}


// =====================================
// INITIALISE CATALOGUE
// =====================================

displayProducts();

displayFeaturedProducts();

updateCart();
