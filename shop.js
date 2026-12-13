
/* THANIIQ - MULTI PRODUCT STOREFRONT */

(() => {

    const config = window.THANI.shop;
    const products = config.products;
    const maxQuantity = config.maxQuantity || 99;

    const key = 'thaniiq-cart-v4';
    const get = id => document.getElementById(id);

    const productContainer = get('shop-product');
    const drawer = get('cart-drawer');

    const money = n => new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(n / 100);

    const escapeHTML = value => String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');

    const clamp = n => Math.max(
        0,
        Math.min(maxQuantity, Math.floor(Number(n) || 0))
    );

    let cart = {};
    let selected = {};
    let opener;

    /* LOAD SAVED CART */

    function normalizeCart(data) {

        return Object.fromEntries(
            products.map(p => [
                p.id,
                clamp(data?.[p.id])
            ])
        );

    }

    try {

        const saved = localStorage.getItem(key);

        if (saved !== null) {

            cart = normalizeCart(JSON.parse(saved));

        } else {

            const oldCount = clamp(
                JSON.parse(
                    localStorage.getItem('thaniiq-cart-v3') || '0'
                )
            );

            cart = normalizeCart({
                [products[0].id]: oldCount
            });

            localStorage.setItem(key, JSON.stringify(cart));

        }

    } catch (e) {

        cart = normalizeCart({});

    }

    products.forEach(p => {
        selected[p.id] = 1;
    });

    /* PRODUCT FEATURE ICONS */

    const features = `

        <div class="product-features">

            <div class="product-feature">

                <svg viewBox="0 0 24 24"
                     fill="none"
                     stroke="currentColor"
                     stroke-width="1.6">

                    <path d="M4 3h6a2 2 0 0 1 2 2v16
                             a3 3 0 0 0-3-3H4z"/>

                    <path d="M20 3h-6a2 2 0 0 0-2 2v16
                             a3 3 0 0 1 3-3h5z"/>

                </svg>

                <span>Digital menus</span>

            </div>

            <div class="product-feature">

                <svg viewBox="0 0 24 24"
                     fill="none"
                     stroke="currentColor"
                     stroke-width="1.6">

                    <rect x="2" y="3"
                          width="20" height="14" rx="2"/>

                    <path d="M8 21h8M12 17v4"/>

                </svg>

                <span>Promotions</span>

            </div>

            <div class="product-feature">

                <svg viewBox="0 0 24 24"
                     fill="none"
                     stroke="currentColor"
                     stroke-width="1.6">

                    <path d="M5 8h14l2 13H3z"/>

                    <path d="M9 9V6a3 3 0 0 1 6 0v3"/>

                </svg>

                <span>Table ordering</span>

            </div>

        </div>

    `;

    /* CREATE PRODUCT CARDS */

    productContainer.innerHTML = `

        <div class="product-grid">

            ${products.map(p => `

                <article class="product-card"
                         data-product="${escapeHTML(p.id)}">

                    <div class="product-top">

                        <span>THANIIQ HARDWARE</span>

                        <span class="product-series">
                            ${escapeHTML(p.series)}
                        </span>

                    </div>

                    <div class="product-body">

                        <div class="product-left">

                            <div class="product-photo">

                                <img
                                    src="${escapeHTML(p.image)}"
                                    alt="${escapeHTML(p.name)} ThaniIQ display">

                            </div>

                            ${features}

                        </div>

                        <div class="product-right">

                            <h3>${escapeHTML(p.name)}</h3>

                            <p class="product-description">
                                ${escapeHTML(p.description)}
                            </p>

                            <div class="product-old-price">

                                <s>${money(p.originalPrice)}</s>

                                ${p.originalPrice > p.price ? `
                                    <span class="product-saving">
                                        Save ${money(p.originalPrice - p.price)}
                                    </span>
                                ` : ''}

                            </div>

                            <strong class="product-price">
                                ${money(p.price)}
                            </strong>

                            <div class="product-monthly">

                                <strong>${money(p.monthly)}</strong>

                                <span>/ device / month</span>

                            </div>

                            <p class="subscription-label">
                                Required software subscription
                            </p>

                            <div class="product-quantity">

                                <span>Quantity</span>

                                <div class="product-stepper">

                                    <button type="button"
                                            data-action="minus"
                                            aria-label="Decrease quantity">
                                        −
                                    </button>

                                    <output data-field="quantity">1</output>

                                    <button type="button"
                                            data-action="plus"
                                            aria-label="Increase quantity">
                                        +
                                    </button>

                                </div>

                            </div>

                            <div class="product-totals">

                                <div class="product-total-row">

                                    <span>Hardware total</span>

                                    <strong data-field="hardware"></strong>

                                </div>

                                <div class="product-total-row">

                                    <span>Monthly total</span>

                                    <strong data-field="monthly"></strong>

                                </div>

                            </div>

                            <button type="button"
                                    class="product-add"
                                    data-action="add">

                                <svg viewBox="0 0 24 24"
                                     fill="none"
                                     stroke="currentColor"
                                     stroke-width="1.7"
                                     aria-hidden="true">

                                    <path d="M3 3h2l2.5 12h12L22 6H6"/>

                                    <circle cx="9" cy="20" r="1"/>

                                    <circle cx="19" cy="20" r="1"/>

                                </svg>

                                <span>Add to Cart</span>

                                <span aria-hidden="true">→</span>

                            </button>

                            <div class="product-cart-note">

                                <span data-field="in-cart"></span>

                                <button type="button"
                                        data-action="view">
                                    View cart
                                </button>

                            </div>

                        </div>

                    </div>

                </article>

            `).join('')}

        </div>

    `;

    /* PRODUCT REFERENCES */

    const cards = new Map(
        Array.from(
            productContainer.querySelectorAll('[data-product]')
        ).map(card => [card.dataset.product, card])
    );

    /* UPDATE PRODUCT QUANTITY AND PRICE */

    function updateProduct(p) {

        const card = cards.get(p.id);
        const quantity = selected[p.id];
        const count = cart[p.id] || 0;

        card.querySelector('[data-field="quantity"]')
            .textContent = quantity;

        card.querySelector('[data-field="hardware"]')
            .textContent = money(quantity * p.price);

        card.querySelector('[data-field="monthly"]')
            .textContent = money(quantity * p.monthly) + '/mo';

        card.querySelector('[data-field="in-cart"]')
            .textContent = count
                ? `${count} in cart ·`
                : 'Not in cart ·';

        card.querySelector('[data-action="minus"]')
            .disabled = quantity <= 1;

        card.querySelector('[data-action="plus"]')
            .disabled = quantity >= maxQuantity;

        card.querySelector('[data-action="add"]')
            .disabled = count + quantity > maxQuantity;

    }

    /* PRODUCT EVENTS */

    productContainer.addEventListener('click', e => {

        const button = e.target.closest('[data-action]');

        if (!button || button.disabled) return;

        const card = button.closest('[data-product]');

        if (!card) return;

        const id = card.dataset.product;
        const p = products.find(item => item.id === id);

        if (!p) return;

        switch (button.dataset.action) {

            case 'minus':

                selected[id] = Math.max(
                    1,
                    selected[id] - 1
                );

                updateProduct(p);

                break;

            case 'plus':

                selected[id] = Math.min(
                    maxQuantity,
                    selected[id] + 1
                );

                updateProduct(p);

                break;

            case 'add':

                if ((cart[id] || 0) + selected[id] <= maxQuantity) {

                    cart[id] = (cart[id] || 0) + selected[id];

                    saveCart();
                    openCart();

                }

                break;

            case 'view':

                openCart();

                break;

        }

    });

    /* CART CALCULATIONS */

    function getCartCount() {

        return products.reduce(
            (total, p) => total + (cart[p.id] || 0),
            0
        );

    }

    function getHardwareTotal() {

        return products.reduce(
            (total, p) => total + (cart[p.id] || 0) * p.price,
            0
        );

    }

    function getMonthlyTotal() {

        return products.reduce(
            (total, p) => total + (cart[p.id] || 0) * p.monthly,
            0
        );

    }

    /* SAVE CART */

    function saveCart() {

        cart = normalizeCart(cart);

        try {

            localStorage.setItem(
                key,
                JSON.stringify(cart)
            );

        } catch (e) {}

        renderCart();

        get('shop-status').textContent =
            `Cart updated: ${getCartCount()} devices`;

    }

    /* OPEN AND CLOSE CART */

    function openCart() {

        if (drawer.open) return;

        opener = document.activeElement;

        drawer.showModal();

        document.body.classList.add('cart-open');

        get('cart-close').focus();

    }

    function closeCart() {

        drawer.close();

    }

    /* RENDER CART */

    function renderCart() {

        const count = getCartCount();

        get('cart-count').textContent = count;

        products.forEach(updateProduct);

        const items = products.filter(
            p => (cart[p.id] || 0) > 0
        );

        get('cart-items').innerHTML = items.length

            ? items.map(p => `

                <article class="cart-line"
                         data-cart-product="${escapeHTML(p.id)}">

                    <img
                        src="${escapeHTML(p.image)}"
                        alt="${escapeHTML(p.name)}">

                    <div>

                        <strong>
                            ${escapeHTML(p.name)}
                        </strong>

                        <p>${escapeHTML(p.series)}</p>

                        <p>
                            ${money(p.price)} +
                            ${money(p.monthly)}/mo each
                        </p>

                        <div class="stepper">

                            <button type="button"
                                    data-cart-action="minus"
                                    aria-label="Decrease cart quantity">
                                −
                            </button>

                            <output>${cart[p.id]}</output>

                            <button type="button"
                                    data-cart-action="plus"
                                    aria-label="Increase cart quantity"
                                    ${cart[p.id] >= maxQuantity ? 'disabled' : ''}>
                                +
                            </button>

                        </div>

                        <button type="button"
                                class="text-button"
                                data-cart-action="remove">

                            Remove

                        </button>

                    </div>

                    <strong>
                        ${money(cart[p.id] * p.price)}
                    </strong>

                </article>

            `).join('')

            : `

                <div class="empty-cart">

                    <h3>Your cart is empty</h3>

                    <p>Add a device to get started.</p>

                    <button id="browse"
                            class="button primary">

                        Browse devices

                    </button>

                </div>

            `;

        get('cart-summary').innerHTML = count ? `

            <div class="summary-row">

                <span>Hardware subtotal</span>

                <strong>${money(getHardwareTotal())}</strong>

            </div>

            <div class="summary-row">

                <span>Monthly subscription</span>

                <strong>${money(getMonthlyTotal())}/mo</strong>

            </div>

            <p class="billing-note">

                Subscription billed monthly per device.
                Taxes and shipping not included.

            </p>

            <button id="checkout"
                    class="button primary">

                Continue to checkout

            </button>

            <p id="checkout-note" role="status"></p>

            <button id="continue-shopping"
                    class="text-button">

                Continue shopping

            </button>

        ` : '';

        if (count) {

            get('continue-shopping').onclick = closeCart;

            get('checkout').onclick = () => {

                get('checkout-note').textContent =
                    'Secure checkout is not connected yet. ' +
                    'No payment has been collected.';

            };

        } else {

            get('browse').onclick = () => {

                closeCart();

                get('pricing').scrollIntoView({
                    behavior: 'smooth'
                });

            };

        }

    }

    /* CART QUANTITY EVENTS */

    get('cart-items').addEventListener('click', e => {

        const button = e.target.closest('[data-cart-action]');

        if (!button || button.disabled) return;

        const line = button.closest('[data-cart-product]');

        if (!line) return;

        const id = line.dataset.cartProduct;
        const action = button.dataset.cartAction;

        switch (action) {

            case 'minus':

                cart[id] = clamp(cart[id] - 1);

                break;

            case 'plus':

                cart[id] = clamp(cart[id] + 1);

                break;

            case 'remove':

                cart[id] = 0;

                break;

        }

        saveCart();

        const updatedLine = Array.from(
            get('cart-items').querySelectorAll('[data-cart-product]')
        ).find(item => item.dataset.cartProduct === id);

        const nextButton = updatedLine?.querySelector(
            `[data-cart-action="${action}"]`
        );

        if (nextButton && !nextButton.disabled) {

            nextButton.focus();

        } else {

            (get('browse') || get('cart-close')).focus();

        }

    });

    /* CART DRAWER EVENTS */

    get('cart-tab').onclick = openCart;

    get('cart-close').onclick = closeCart;

    drawer.addEventListener('close', () => {

        document.body.classList.remove('cart-open');

        opener?.focus();

    });

    drawer.addEventListener('click', e => {

        if (e.target !== drawer) return;

        const r = drawer.getBoundingClientRect();

        if (
            e.clientX < r.left ||
            e.clientX > r.right ||
            e.clientY < r.top ||
            e.clientY > r.bottom
        ) {

            closeCart();

        }

    });

    /* SYNCHRONIZE CART BETWEEN TABS */

    window.addEventListener('storage', e => {

        if (e.key === key || e.key === null) {

            try {

                cart = normalizeCart(
                    JSON.parse(e.newValue || '{}')
                );

                renderCart();

            } catch (e) {}

        }

    });

    renderCart();

})();
