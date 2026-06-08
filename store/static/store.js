// Sample product database (This matches the structures in your HTML layout placeholders)
const sampleProducts = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 49.99,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300",
        desc: "High-quality sound with deep bass and clear audio quality. Features include soft over-ear cushions for comfort and up to 30 hours of continuous playing runtime."
    },
    {
        id: 2,
        name: "Minimalist Watch",
        price: 120.00,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300",
        desc: "Elegant, modern analog watch built with genuine leather straps. Perfect combination of form, minimalism, and utility suited for any formal or daily occasion."
    },
    {
        id: 3,
        name: "Mechanical Keyboard",
        price: 85.50,
        image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=300",
        desc: "Tactile switches and customizable RGB backlighting for a clean, responsive typing experience."
    },
    {
        id: 4,
        name: "Ergonomic Mouse",
        price: 35.00,
        image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=300",
        desc: "Comfortable wireless design built to reduce wrist strain over long hours of work or gaming."
    },
    {
        id: 5,
        name: "Smart Water Bottle",
        price: 29.99,
        image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=300",
        desc: "Insulated stainless steel bottle that tracks your daily hydration levels and reminds you to drink water."
    },
    {
        id: 6,
        name: "Portable Speaker",
        price: 55.00,
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=300",
        desc: "Waterproof Bluetooth speaker with powerful sound output and long-lasting battery life."
    }
];

// Load the cart array from local storage, or initialize it empty if nothing exists yet
let cart = JSON.parse(localStorage.getItem('shopCart')) || [];

// =================================================
// 2. SHARED UTILITY FUNCTIONS (Runs on every page)
// =================================================

// Updates the navigation bar cart count number indicator
function updateCartCountDisplay() {
    const cartCountElement = document.getElementById('cart-count');
    if (cartCountElement) {
        // Calculate total number of all items combined in the cart
        const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
        cartCountElement.innerText = totalItems;
    }
}

// Saves the current cart array data into browser local storage memory
function saveCartToStorage() {
    localStorage.setItem('shopCart', JSON.stringify(cart));
    updateCartCountDisplay();
}

// Helper utility to safely extract dynamic IDs from standard Django clean URL paths
function getDjangoProductId() {
    const segments = window.location.pathname.split('/').filter(Boolean);
    // If the URL looks like /product/4/, the id '4' will be the last segment
    return parseInt(segments[segments.length - 1]) || 1;
}

// ==========================================
// 3. PAGE-SPECIFIC INITIALIZATION LOGIC
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    // Check global nav tracker badge immediately when any page loads
    updateCartCountDisplay();

    // ---- A. HOME PAGE (index.html) LOGIC ----
    const productGrid = document.getElementById('product-grid');
    if (productGrid) {
        // Clear the existing static template rows
        productGrid.innerHTML = '';
        
        // Loop and inject structured code blocks dynamically for each item
        sampleProducts.forEach(product => {
            const card = document.createElement('div');
            card.style.cssText = "background-color: white; border: 1px solid #ddd; border-radius: 8px; overflow: hidden; padding: 15px; display: flex; flex-direction: column; justify-content: space-between;";
            
            card.innerHTML = `
                <img src="${product.image}" alt="${product.name}" style="width: 100%; height: 200px; object-fit: cover; border-radius: 4px;">
                <h3 style="margin: 10px 0 5px 0; color: #333;">${product.name}</h3>
                <p style="font-size: 14px; color: #666; margin: 0 0 15px 0;">${product.desc.substring(0, 75)}...</p>
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <span style="font-size: 18px; font-weight: bold; color: #e44d26;">$${product.price.toFixed(2)}</span>
                    <div>
                        <a href="/product/${product.id}/" style="background-color: #f4f4f4; color: #333; text-decoration: none; padding: 5px 10px; border-radius: 4px; border: 1px solid #ccc; font-size: 14px; margin-right: 5px;">View</a>
                        <button onclick="handleAddToCart(${product.id}, 1)" style="background-color: #007bff; color: white; border: none; padding: 6px 12px; border-radius: 4px; cursor: pointer; font-size: 14px;">Add</button>
                    </div>
                </div>
            `;
            productGrid.appendChild(card);
        });
    }

    // ---- B. DETAILS PAGE (product-detail.html) LOGIC ----
    const productContainer = document.getElementById('product-container');
    if (productContainer) {
        // Read clean path parameter to find product ID structure
        const productId = getDjangoProductId();
        const matchedProduct = sampleProducts.find(p => p.id === productId);

        if (matchedProduct) {
            productContainer.innerHTML = `
                <div style="flex: 1; min-width: 300px;">
                    <img src="${matchedProduct.image}" alt="${matchedProduct.name}" style="width: 100%; border-radius: 4px;">
                </div>
                <div style="flex: 1; min-width: 300px; display: flex; flex-direction: column; justify-content: space-between;">
                    <div>
                        <h1 style="margin: 0 0 10px 0; color: #333;">${matchedProduct.name}</h1>
                        <p style="font-size: 24px; font-weight: bold; color: #e44d26; margin: 0 0 15px 0;">$${matchedProduct.price.toFixed(2)}</p>
                        <h4 style="margin: 0 0 5px 0; color: #555;">Product Overview:</h4>
                        <p style="color: #666; line-height: 1.5; margin: 0 0 20px 0;">${matchedProduct.desc}</p>
                    </div>
                    <div style="border-top: 1px solid #eee; padding-top: 15px;">
                        <label for="qty-input" style="font-weight: bold; font-size: 14px; color: #333;">Select Quantity:</label>
                        <input type="number" id="qty-input" value="1" min="1" style="width: 60px; padding: 6px; border: 1px solid #ccc; border-radius: 4px; margin-left: 10px; margin-bottom: 15px; text-align: center;">
                        <button id="add-to-cart-btn" style="width: 100%; background-color: #007bff; color: white; border: none; padding: 12px; font-size: 16px; font-weight: bold; border-radius: 4px; cursor: pointer;">
                            Add to Shopping Cart
                        </button>
                    </div>
                </div>
            `;

            // Setup Event Listener button handle tracking configuration on the details view
            document.getElementById('add-to-cart-btn').addEventListener('click', () => {
                const quantityInput = parseInt(document.getElementById('qty-input').value) || 1;
                handleAddToCart(matchedProduct.id, quantityInput);
            });
        }
    }

    // ---- C. CART & CHECKOUT PAGE (cart.html) LOGIC ----
    const cartItemsContainer = document.getElementById('cart-items-container');
    if (cartItemsContainer) {
        renderCartItems();

        // Listen for form submission inside checking target components
        const checkoutForm = document.getElementById('checkout-form');
        if (checkoutForm) {
            checkoutForm.addEventListener('submit', (event) => {
                event.preventDefault();
                
                if (cart.length === 0) {
                    alert("Your cart is completely empty. Add products before placing an order!");
                    return;
                }

                alert("Thank you! Your order has been successfully placed and processed.");
                cart = []; // Empty out system array state
                saveCartToStorage();
                window.location.href = "/"; // Fixed: Redirect to Django server root homepage path
            });
        }
    }

    // ---- D. USER LOGIN & REGISTRATION LOGIC ----
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert("Login simulation successful!");
            window.location.href = "/"; // Fixed: Redirect to clean server root homepage
        });
    }

    const registerForm = document.getElementById('register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert("Account registration successful! Please log in.");
            window.location.href = "/login/"; // Fixed: Redirect to dynamic login URL mapping route
        });
    }
});

// ==========================================
// 4. FUNCTION CORE LOGIC OPERATIONS
// ==========================================

// Global context execution function handling item quantity checks inside the array
window.handleAddToCart = function(productId, quantity) {
    const targetProduct = sampleProducts.find(p => p.id === productId);
    if (!targetProduct) return;

    // Check if item details are already present inside matching shopping tracks
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: targetProduct.id,
            name: targetProduct.name,
            price: targetProduct.price,
            image: targetProduct.image,
            quantity: quantity
        });
    }

    saveCartToStorage();
    alert(`${quantity} x ${targetProduct.name} added to cart!`);
};

// Builds out view elements inside cart tracking views layouts
function renderCartItems() {
    const container = document.getElementById('cart-items-container');
    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = `<div style="background-color: white; padding: 30px; text-align: center; border: 1px solid #ddd; border-radius: 6px; color: #666;">Your shopping cart is empty.</div>`;
        updateSummaryTotals(0);
        return;
    }

    container.innerHTML = '';
    let rollingSubtotal = 0;

    cart.forEach(item => {
        const rowTotalCost = item.price * item.quantity;
        rollingSubtotal += rowTotalCost;

        const baseRowItem = document.createElement('div');
        baseRowItem.style.cssText = "background-color: white; padding: 15px; border: 1px solid #ddd; border-radius: 6px; display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px;";
        
        baseRowItem.innerHTML = `
            <div style="display: flex; align-items: center; gap: 15px;">
                <img src="${item.image}" alt="${item.name}" style="width: 60px; height: 60px; object-fit: cover; border-radius: 4px;">
                <div>
                    <h4 style="margin: 0; color: #333;">${item.name}</h4>
                    <p style="margin: 5px 0 0 0; font-size: 14px; color: #666;">$${item.price.toFixed(2)} each</p>
                </div>
            </div>
            <div style="display: flex; align-items: center; gap: 20px;">
                <span style="font-size: 14px; font-weight: bold; color: #555;">Qty: ${item.quantity}</span>
                <span style="font-weight: bold; color: #333;">$${rowTotalCost.toFixed(2)}</span>
                <button onclick="handleRemoveCartItem(${item.id})" style="background-color: #dc3545; color: white; border: none; padding: 5px 10px; border-radius: 4px; cursor: pointer; font-size: 12px;">Remove</button>
            </div>
        `;
        container.appendChild(baseRowItem);
    });

    updateSummaryTotals(rollingSubtotal);
}

// Modifies final mathematical layouts inside cart pricing structures
function updateSummaryTotals(subtotal) {
    const subtotalField = document.getElementById('summary-subtotal');
    const totalField = document.getElementById('summary-total');

    if (subtotalField) subtotalField.innerText = `$${subtotal.toFixed(2)}`;
    if (totalField) totalField.innerText = `$${subtotal.toFixed(2)}`; // Free shipping, so amount mirrors subtotal
}

// Drops array records dynamically based on selection values
window.handleRemoveCartItem = function(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCartToStorage();
    renderCartItems(); // Redraw UI structures completely
};