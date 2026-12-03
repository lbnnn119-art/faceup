document.addEventListener("DOMContentLoaded", () => {

    const API = "/api";

    const $ = (selector, root = document) =>
        root.querySelector(selector);

    const money = value =>
        Number(value || 0).toLocaleString("ru-RU");

    function escapeHTML(value) {
        return String(value ?? "").replace(/[&<>"']/g, char => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[char]);
    }

    async function request(url, options = {}) {

        const response = await fetch(API + url, {
            credentials: "same-origin",
            ...options,
            headers: {
                ...(options.body
                    ? { "Content-Type": "application/json" }
                    : {}),
                ...options.headers
            }
        });

        const data = await response.json();

        if (!response.ok) {
            const error = new Error(
                data.message || "Ошибка выполнения запроса."
            );

            error.status = response.status;
            throw error;
        }

        return data;
    }

    function showError(error) {
        alert(error.message || "Произошла ошибка.");
    }
    const productImages = {
        1: "globe-grip-death.png",
        2: "globe-wheels-pink.png",
        3: "globe-complete-insignia.png",
        4: "globe-wheels-blue.png",
        5: "globe-complete-redline.png",
        6: "globe-grip-assort.png",
        7: "deck-santa.png",
        8: "sc-complete-spotlight.png",
        9: "sc-wheels-slime.png",
        10: "sc-wheels-eggs.png",
        11: "sc-grip-slasher.png",
        12: "sc-deck-payoff.png",
        13: "shoes-vans.png",
        14: "vans-sk8hi-nami.png",
        15: "vans-slipon-flame.png",
        16: "vans-oldskool-red.png",
        17: "vans-slipon-checker.png",
        18: "vans-halfcab-black.png",
        19: "shoes-fallen.png",
        20: "fallen-patriot-heroin.png",
        21: "fallen-tremont-mid.png",
        22: "fallen-heritage-stone.png",
        23: "fallen-bomber-black.png",
        24: "fallen-heritage-checkers.png"
    };

    function getProductImage(productId) {

        const filename = productImages[productId];

        return filename
            ? "images/products/" + filename
            : "";
    }

    const BRANDS = {

        globe: {
            name: "Globe",
            logo: "images/brand/globe.svg",
            desc: "Globe — австралийский бренд скейтбордов, обуви и одежды. Деки прессуют на прочном эпоксидном клее. Основан в Мельбурне тремя братьями в 1994 году. Начинали с местного рынка, сейчас торгуют более чем в 100 странах."
        },

        "santa-cruz": {
            name: "Santa Cruz",
            logo: "images/brand/santa.png",
            desc: "Santa Cruz Skateboards, основанная в 1973 году, — одна из старейших скейт-компаний в мире. Благодаря культовой графике она подарила скейтбордингу киктейлы, улучшенные уретановые колёса и прецизионные подшипники."
        },

        vans: {
            name: "Vans",
            logo: "images/brand/vans.svg",
            desc: "Vans основан в 1966 году на солнечных улицах Калифорнии, и с тех пор качественная обувь бренда стала любимым выбором для многих людей как в скейтбордическом сообществе, так и за его пределами."
        },

        fallen: {
            name: "Fallen",
            logo: "images/brand/fallen.png",
            desc: "В Алабаме в 2004-м запустили Fallen. В 2008-м вышло первое видео Ride the Sky с профайлами команды. До апреля 2016 года компания работала по принципу «от райдеров для райдеров», затем объявили о закрытии. В 2018-м Town Connection купила бренд и перезапустила его."
        }
    };

    let currentUser = null;

    async function loadUser() {

        try {

            const data = await request("/me");

            currentUser = data.user;

            const loginLabel = $("#loginLabel");

            if (loginLabel) {
                loginLabel.textContent = currentUser
                    ? "кабинет"
                    : "log in";
            }

            return currentUser;

        } catch (error) {

            console.error(error);
            return null;
        }
    }

    const catalogNav = $(".header__nav");
    const catalogDropdown = $("#catalogDropdown");

    const catalogToggle =
        $("#catalogMenuToggle") || $(".header__catalog");

    let dropdownTimer;

    function openDropdown() {
        clearTimeout(dropdownTimer);

        if (catalogDropdown) {
            catalogDropdown.hidden = false;
        }
    }

    function closeDropdown() {

        dropdownTimer = setTimeout(() => {

            if (catalogDropdown) {
                catalogDropdown.hidden = true;
            }

        }, 150);
    }

    if (catalogNav && catalogDropdown) {

        [catalogNav, catalogDropdown].forEach(element => {

            element.addEventListener("mouseenter", () => {

                if (window.innerWidth > 640) {
                    openDropdown();
                }
            });

            element.addEventListener("mouseleave", () => {

                if (window.innerWidth > 640) {
                    closeDropdown();
                }
            });
        });

        if (catalogToggle) {

            catalogToggle.addEventListener("click", event => {

                if (window.innerWidth <= 640) {

                    event.preventDefault();

                    catalogDropdown.hidden =
                        !catalogDropdown.hidden;
                }
            });
        }
    }

    // ==========================================
    // УВЕДОМЛЕНИЕ О ДОБАВЛЕНИИ В КОРЗИНУ
    // ==========================================

    function showToast(title) {

        let toast = $("#cartToast");

        if (!toast) {

            toast = document.createElement("div");

            toast.id = "cartToast";
            toast.className = "cart-toast";

            toast.setAttribute("role", "status");
            toast.setAttribute("aria-live", "polite");

            toast.innerHTML = `
                <div class="cart-toast__body">
                    <span class="cart-toast__title">
                        Товар добавлен в корзину
                    </span>

                    <span class="cart-toast__item"
                          id="cartToastItem"></span>
                </div>

                <a class="cart-toast__link" href="cart.html">
                    В корзину
                </a>
            `;

            document.body.appendChild(toast);
        }

        $("#cartToastItem").textContent = title;

        toast.classList.remove("is-visible");

        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                toast.classList.add("is-visible");
            });
        });

        clearTimeout(showToast.timer);

        showToast.timer = setTimeout(() => {
            toast.classList.remove("is-visible");
        }, 3000);
    }

    // ==========================================
    // ПОИСК
    // ==========================================

    const searchForm =
        $("#headerSearchForm") || $(".header__search");

    const searchInput =
        $("#headerSearchInput") || $(".header__search-input");

    const productsGrid = $("#productsGrid");

    function updateUrl(key, value) {

        const url = new URL(location.href);

        if (!value || value === "all") {
            url.searchParams.delete(key);
        } else {
            url.searchParams.set(key, value);
        }

        history.replaceState({}, "", url);
    }

    if (searchForm && searchInput) {

        searchForm.addEventListener("submit", event => {

            event.preventDefault();

            const search = searchInput.value.trim();

            if (productsGrid) {

                renderCatalog();

            } else {

                const url = new URL(
                    "catalog.html",
                    location.href
                );

                if (search) {
                    url.searchParams.set("search", search);
                }

                location.href = url.toString();
            }
        });
    }

    const brandFilter = $("#brandFilter");
    const categoryFilter = $("#categoryFilter");

    const brandBanner = $(".brand-banner");
    const brandLogo = $("#brandLogo");
    const brandDescription = $("#brandDescription");

    async function renderCatalog() {

        if (!productsGrid) return;

        const params = new URLSearchParams(location.search);

        if (brandFilter && !brandFilter.dataset.initialized) {

            brandFilter.value =
                params.get("brand") || "all";

            brandFilter.dataset.initialized = "1";
        }

        if (categoryFilter && !categoryFilter.dataset.initialized) {

            categoryFilter.value =
                params.get("category") || "all";

            categoryFilter.dataset.initialized = "1";
        }

        if (searchInput && !searchInput.dataset.initialized) {

            searchInput.value =
                params.get("search") || "";

            searchInput.dataset.initialized = "1";
        }

        const brand = brandFilter
            ? brandFilter.value
            : params.get("brand") || "all";

        const category = categoryFilter
            ? categoryFilter.value
            : params.get("category") || "all";

        const search = searchInput
            ? searchInput.value.trim()
            : params.get("search") || "";

        updateUrl("brand", brand);
        updateUrl("category", category);
        updateUrl("search", search);

        const brandInfo = BRANDS[brand];

        if (brandBanner) {

            const showBanner =
                Boolean(brandInfo && !search);

            brandBanner.hidden = !showBanner;

            if (showBanner && brandLogo && brandDescription) {

                brandLogo.src = brandInfo.logo;
                brandLogo.alt = brandInfo.name;

                brandDescription.textContent =
                    brandInfo.desc;
            }
        }

        productsGrid.setAttribute("aria-busy", "true");

        try {

            const query = new URLSearchParams({
                brand,
                category,
                search
            });

            const products = await request(
                "/products?" + query.toString()
            );

            if (!products.length) {

                productsGrid.innerHTML = `
                    <p class="cart-items__empty">
                        По выбранным параметрам товары не найдены.
                    </p>
                `;

                return;
            }

            productsGrid.innerHTML = products.map(product => {

                const image = getProductImage(product.id);

                return `
                    <article class="product-card"
                             data-id="${product.id}">

                        <div class="product-card__frame">

                            <div class="product-card__img-box">

                                <img
                                    src="${escapeHTML(image)}"
                                    alt="${escapeHTML(product.title)}"
                                    loading="lazy"
                                >

                            </div>
                        </div>

                        <h2 class="product-card__title">
                            ${escapeHTML(product.title)}
                        </h2>

                        <p class="product-card__price">
                            ${money(product.price)} рублей
                        </p>

                        <button
                            class="product-card__btn"
                            type="button"
                            data-add-id="${product.id}"
                        >
                            Добавить в корзину
                        </button>

                    </article>
                `;

            }).join("");

        } catch (error) {

            productsGrid.innerHTML = `
                <p class="cart-items__empty">
                    ${escapeHTML(error.message)}
                </p>
            `;

        } finally {

            productsGrid.removeAttribute("aria-busy");
        }
    }

    let searchTimer;

    if (searchInput && productsGrid) {

        searchInput.addEventListener("input", () => {

            clearTimeout(searchTimer);

            searchTimer = setTimeout(() => {
                renderCatalog();
            }, 300);
        });
    }

    if (productsGrid) {

        renderCatalog();

        if (brandFilter) {
            brandFilter.addEventListener(
                "change",
                renderCatalog
            );
        }

        if (categoryFilter) {
            categoryFilter.addEventListener(
                "change",
                renderCatalog
            );
        }
        productsGrid.addEventListener("click", async event => {

            const button = event.target.closest("[data-add-id]");

            if (!button) return;

            button.disabled = true;

            try {

                await request("/cart", {
                    method: "POST",
                    body: JSON.stringify({
                        productId: Number(button.dataset.addId)
                    })
                });

                const title = $(
                    ".product-card__title",
                    button.closest(".product-card")
                ).textContent;

                showToast(title);

            } catch (error) {

                if (error.status === 401) {

                    alert(
                        "Для добавления товара необходимо войти в аккаунт."
                    );

                    location.href = "index.html?auth=1";

                } else {

                    showError(error);
                }

            } finally {

                button.disabled = false;
            }
        });
    }

    const cartList = $("#cartList");
    const clearCartBtn = $("#clearCartBtn");

    const cartTotalCount = $("#cartTotalCount");
    const cartTotalPrice = $("#cartTotalPrice");

    const checkoutBtn = $("#checkoutBtn");

    async function renderCart() {

        if (!cartList) return;

        try {

            const cart = await request("/cart");

            cartTotalCount.textContent = cart.count;
            cartTotalPrice.textContent = money(cart.total);

            if (!cart.items.length) {

                cartList.innerHTML = `
                    <p class="cart-items__empty">
                        Корзина пуста
                    </p>
                `;

                return;
            }

            cartList.innerHTML = cart.items.map(item => {

                const image = getProductImage(item.productId);

                return `
                    <article class="cart-item"
                             data-id="${item.productId}">

                        <div class="cart-item__img-wrap">

                            <img
                                src="${escapeHTML(image)}"
                                alt="${escapeHTML(item.title)}"
                                loading="lazy"
                            >

                        </div>

                        <div class="cart-item__info">

                            <h2 class="cart-item__title">
                                ${escapeHTML(item.title)}
                            </h2>

                            <div class="cart-item__bottom">

                                <p class="cart-item__price">
                                    <strong>${money(item.price)}</strong>
                                    рублей
                                </p>

                                <div class="cart-item__qty">

                                    <button
                                        class="cart-item__qty-btn"
                                        type="button"
                                        data-action="minus"
                                        aria-label="Уменьшить количество"
                                    >-</button>

                                    <span class="cart-item__qty-val">
                                        ${item.qty}
                                    </span>

                                    <button
                                        class="cart-item__qty-btn"
                                        type="button"
                                        data-action="plus"
                                        aria-label="Увеличить количество"
                                    >+</button>

                                </div>
                            </div>
                        </div>
                    </article>
                `;

            }).join("");

        } catch (error) {

            if (error.status === 401) {

                cartList.innerHTML = `
                    <p class="cart-items__empty">
                        Для просмотра корзины необходимо
                        <a href="index.html?auth=1">войти в аккаунт</a>.
                    </p>
                `;

                cartTotalCount.textContent = "0";
                cartTotalPrice.textContent = "0";

            } else {

                showError(error);
            }
        }
    }

    if (cartList) {

        renderCart();

        cartList.addEventListener("click", async event => {

            const button = event.target.closest(
                ".cart-item__qty-btn"
            );

            if (!button) return;

            const card = button.closest(".cart-item");

            const productId = Number(card.dataset.id);

            const currentQty = Number(
                $(".cart-item__qty-val", card).textContent
            );

            const quantity =
                button.dataset.action === "plus"
                    ? currentQty + 1
                    : currentQty - 1;

            button.disabled = true;

            try {

                await request(`/cart/${productId}`, {
                    method: "PATCH",
                    body: JSON.stringify({
                        quantity: Math.max(0, quantity)
                    })
                });

                await renderCart();

            } catch (error) {

                showError(error);

            } finally {

                button.disabled = false;
            }
        });
    }

    if (clearCartBtn) {

        clearCartBtn.addEventListener("click", async () => {

            if (!confirm("Удалить все товары из корзины?")) {
                return;
            }

            clearCartBtn.disabled = true;

            try {

                await request("/cart", {
                    method: "DELETE"
                });

                await renderCart();

            } catch (error) {

                showError(error);

            } finally {

                clearCartBtn.disabled = false;
            }
        });
    }


    if (checkoutBtn) {

        checkoutBtn.addEventListener("click", async () => {

            checkoutBtn.disabled = true;

            try {

                const result = await request("/orders", {
                    method: "POST",
                    body: JSON.stringify({})
                });

                alert(
                    `Заказ №${result.orderId} успешно оформлен!\n` +
                    `Итого: ${money(result.total)} рублей.`
                );

                await renderCart();

            } catch (error) {

                if (error.status === 401) {

                    alert("Для оформления заказа войдите в аккаунт.");

                    location.href = "index.html?auth=1";

                } else {

                    showError(error);
                }

            } finally {

                checkoutBtn.disabled = false;
            }
        });
    }


    const authModal = $("#authModal");
    const openAuthBtn = $("#openAuthBtn");
    const authBackdrop = $("#authBackdrop");

    const authForm = $("#authForm");
    const authTitle = $("#authTitle");

    const authConfirm = $("#authConfirm");
    const confirmGroup = $("#confirmGroup");

    const switchAuthMode = $("#switchAuthMode");
    const authSubmitBtn = $("#authSubmitBtn");

    let isRegister = false;

    function setAuthMode(register) {

        isRegister = register;

        if (authTitle) {
            authTitle.textContent = register
                ? "Регистрация"
                : "Авторизация";
        }

        if (confirmGroup) {
            confirmGroup.hidden = !register;
        }

        if (authConfirm) {
            authConfirm.required = register;
            authConfirm.value = "";
        }

        if (authSubmitBtn) {
            authSubmitBtn.textContent = register
                ? "Зарегистрироваться"
                : "Войти";
        }

        if (switchAuthMode) {
            switchAuthMode.textContent = register
                ? "Есть аккаунт? Войти"
                : "Ещё нет аккаунта? тык сюда";
        }
    }

    if (openAuthBtn && authModal) {

        openAuthBtn.addEventListener("click", async () => {

            const user = await loadUser();

            if (user) {
                location.href = "profile.html";
                return;
            }

            setAuthMode(false);
            authModal.hidden = false;
        });
    }

    if (authBackdrop && authModal) {

        authBackdrop.addEventListener("click", () => {
            authModal.hidden = true;
        });
    }

    if (switchAuthMode) {

        switchAuthMode.addEventListener("click", () => {
            setAuthMode(!isRegister);
        });
    }

    if (authForm) {

        authForm.addEventListener("submit", async event => {

            event.preventDefault();

            const email = $("#authLogin").value.trim();
            const password = $("#authPassword").value;

            if (isRegister && password !== authConfirm.value) {

                alert("Пароли не совпадают.");

                return;
            }

            authSubmitBtn.disabled = true;

            try {

                const endpoint = isRegister
                    ? "/register"
                    : "/login";

                await request(endpoint, {
                    method: "POST",
                    body: JSON.stringify({
                        email,
                        password
                    })
                });

                await loadUser();

                location.href = "profile.html";

            } catch (error) {

                showError(error);

            } finally {

                authSubmitBtn.disabled = false;
            }
        });
    }

    const profileForm = $("#profileForm");
    const logoutBtn = $("#logoutBtn");
    const deleteProfileBtn = $("#deleteProfileBtn");

    async function initProfile() {

        if (!profileForm) return;

        const user = await loadUser();

        if (!user) {

            location.href = "index.html?auth=1";

            return;
        }

        $("#fullName").value = user.Name_Surname || "";
        $("#phone").value = user.Phone || "";
        $("#email").value = user.Email || "";
        $("#password").value = "";
    }

    if (profileForm) {

        initProfile();

        profileForm.addEventListener("submit", async event => {

            event.preventDefault();

            const button = $("button[type='submit']", profileForm);

            button.disabled = true;

            try {

                await request("/profile", {
                    method: "PUT",

                    body: JSON.stringify({
                        name: $("#fullName").value.trim(),
                        phone: $("#phone").value.trim(),
                        email: $("#email").value.trim(),
                        password: $("#password").value
                    })
                });

                $("#password").value = "";

                alert("Данные профиля успешно сохранены.");

                await loadUser();

            } catch (error) {

                showError(error);

            } finally {

                button.disabled = false;
            }
        });
    }

    if (logoutBtn) {

        logoutBtn.addEventListener("click", async () => {

            try {

                await request("/logout", {
                    method: "POST"
                });

                currentUser = null;

                location.href = "index.html";

            } catch (error) {

                showError(error);
            }
        });
    }
    if (deleteProfileBtn) {

        deleteProfileBtn.addEventListener("click", async () => {

            if (!confirm("Вы действительно хотите удалить профиль?")) {
                return;
            }

            try {

                await request("/profile", {
                    method: "DELETE"
                });

                currentUser = null;

                alert("Профиль удалён.");

                location.href = "index.html";

            } catch (error) {

                showError(error);
            }
        });
    }

    loadUser().then(user => {

        const params = new URLSearchParams(location.search);

        if (
            params.get("auth") === "1" &&
            authModal &&
            !user
        ) {

            setAuthMode(false);

            authModal.hidden = false;

            params.delete("auth");

            const query = params.toString();

            history.replaceState(
                {},
                "",
                location.pathname +
                (query ? "?" + query : "")
            );
        }
    });

});
