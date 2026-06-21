const homeBtn = document.getElementById("homeBtn");
const productsBtn = document.getElementById("productsBtn");
const aboutBtn = document.getElementById("aboutBtn");
const contactBtn = document.getElementById("contactBtn");

const homeSection = document.getElementById("homeSection");
const productsSection = document.getElementById("productsSection");
const aboutSection = document.getElementById("aboutSection");
const contactSection = document.getElementById("contactSection");
const productDetails = document.getElementById("productDetails");

const template = document.getElementById("products_template");
const productsContainer = document.getElementById("products");
const search = document.getElementById("search");

const detailImage = document.getElementById("detailImage");
const detailTitle = document.getElementById("detailTitle");
const detailDescription =
    document.getElementById("detailDescription");
const detailPrice =
    document.getElementById("detailPrice");

const backBtn =
    document.getElementById("backBtn");

let allProducts = [];

/* Home */
homeBtn.onclick = () => {
    showSection(homeSection);
};

/* Products */
productsBtn.onclick = () => {
    showSection(productsSection);

    if (allProducts.length === 0) {
        fetchProducts();
    }
};

/* About */
aboutBtn.onclick = () => {
    showSection(aboutSection);
};

/* Contact */
contactBtn.onclick = () => {
    showSection(contactSection);
};

function showSection(section) {

    homeSection.style.display = "none";
    productsSection.style.display = "none";
    aboutSection.style.display = "none";
    contactSection.style.display = "none";
    productDetails.style.display = "none";

    if (section === homeSection) {
        section.style.display = "flex";
    } else {
        section.style.display = "block";
    }
}

/* Fetch Products */

async function fetchProducts() {

    const response =
        await fetch("https://dummyjson.com/products");

    const data =
        await response.json();

    allProducts = data.products;

    displayProducts(allProducts);
}

/* Display Products */

function displayProducts(products) {

    productsContainer.innerHTML = "";

    products.forEach((product) => {

        const clone =
            template.content.cloneNode(true);

        const card =
            clone.querySelector(".product-card");

        clone.querySelector(".image").src =
            product.thumbnail;

        clone.querySelector(".title").textContent =
            product.title;

        clone.querySelector(".description").textContent =
            product.description;

        clone.querySelector(".price").textContent =
            `$${product.price}`;

        card.onclick = () => {
            showProduct(product);
        };

        productsContainer.appendChild(clone);
    });
}

/* Search */

search.addEventListener("input", () => {

    const value =
        search.value.toLowerCase();

    const filtered =
        allProducts.filter((product) =>
            product.title
                .toLowerCase()
                .includes(value)
        );

    displayProducts(filtered);
});

/* Product Details */

function showProduct(product) {

    showSection(productDetails);

    detailImage.src =
        product.thumbnail;

    detailTitle.textContent =
        product.title;

    detailDescription.textContent =
        product.description;

    detailPrice.textContent =
        `$${product.price}`;
}

/* Back Button */

backBtn.onclick = () => {
    showSection(homeSection);
};