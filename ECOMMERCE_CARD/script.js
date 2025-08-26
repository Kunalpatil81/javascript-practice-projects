document.addEventListener("DOMContentLoaded", () => {
    const products = [
        { id: 1, name: "Product 1", price: 29.99 },
        { id: 2, name: "Product 2", price: 19.99 },
        { id: 3, name: "Product 3", price: 69.99 },
    ];

    const productList = document.getElementById("product-list");
    const cartItems = document.getElementById("cart-items");
    const emptyCartMessage = document.getElementById("empty-cart");
    const cartTotalMessage = document.getElementById("cart-total");
    const totalPriceDisplay = document.getElementById("total-price");
    const checkoutBtn = document.getElementById("checkout-btn");

    let cart = JSON.parse(localStorage.getItem("items")) || [];
    renderCart();

    products.forEach((product) => {
        const productdiv = document.createElement("div");
        productdiv.classList.add("product");
        productdiv.innerHTML = `<span>${
            product.name
        } - $${product.price.toFixed()}</span>
        <button data-id="${product.id}">Add to cart</button>
        `;
        productList.appendChild(productdiv);
    });

    productList.addEventListener("click", (e) => {
        e.stopPropagation();
        if (e.target.tagName === "BUTTON") {
            let productId = Number(e.target.getAttribute("data-id"));
            let product = products.find((p) => p.id === productId);
            addToCart(product);
        }
    });

    function addToCart(product) {
        cart.push(product);
        saveItem();
        renderCart();
    }

    function saveItem() {
        localStorage.setItem("items", JSON.stringify(cart));
    }

    function renderCart() {
        cartItems.innerHTML = "";
        emptyCartMessage.classList.add("hidden");
        let totalPrice = 0;
        if (cart.length) {
            emptyCartMessage.classList.add("hidden");
            cartTotalMessage.classList.remove("hidden");
            cartItems.classList.remove("hidden");

            cart.forEach((item, index) => {
                totalPrice += item.price;
                const cartItem = document.createElement("div");
                cartItem.innerHTML = `${item.name} - ${item.price} <button>remove</button>`;
                cartItems.appendChild(cartItem);
                totalPriceDisplay.textContent = `${totalPrice.toFixed(2)}`;

                cartItem
                    .querySelector("button")
                    .addEventListener("click", function (e) {
                        e.stopPropagation()
                        cart.splice(index, 1);
                        cartItem.remove();
                        saveItem();
                        renderCart();
                    });
            });

            saveItem();
        } else {
            emptyCartMessage.classList.remove("hidden");
            cartItems.classList.add("hidden");
            totalPriceDisplay.textContent = `$0.00`;
        }
    }

    checkoutBtn.addEventListener("click", () => {
        cart.length = 0;
        alert("Checkout Successfully");
        renderCart();
        totalPriceDisplay.textContent = `$0.00`;
    });
});
