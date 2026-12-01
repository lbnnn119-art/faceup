document.addEventListener("DOMContentLoaded", () => {
  const CART_KEY = "faceupCart";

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

  const PRODUCTS = [
    {
      id: "globe-grip-death",
      brand: "globe",
      category: "griptape",
      title: "Шкурка для скейта 11' Globe Death Mob",
      price: 700,
      image: "images/products/globe-grip-death.png"
    },
    {
      id: "globe-wheels-pink",
      brand: "globe",
      category: "wheels",
      title: "Колеса для скейта Globe Drifter Wheel 70 Pink",
      price: 4000,
      image: "images/products/globe-wheels-pink.png"
    },
    {
      id: "globe-complete-insignia",
      brand: "globe",
      category: "completes",
      title: "Скейт в сборе 7.75' G1 Insignia (Maple/Thornbush) Globe",
      price: 9000,
      image: "images/products/globe-complete-insignia.png"
    },
    {
      id: "globe-wheels-blue",
      brand: "globe",
      category: "wheels",
      title: "Колеса для скейта Globe Drifter Wheel 70 Blue",
      price: 4000,
      image: "images/products/globe-wheels-blue.png"
    },
    {
      id: "globe-complete-redline",
      brand: "globe",
      category: "completes",
      title: "Скейт в сборе 8' G1 Full On Redline Globe",
      price: 8000,
      image: "images/products/globe-complete-redline.png"
    },
    {
      id: "globe-grip-assort",
      brand: "globe",
      category: "griptape",
      title: "Шкурка для скейта Globe Grip N' Stick Assort",
      price: 400,
      image: "images/products/globe-grip-assort.png"
    },
    {
      id: "sc-deck-screaming",
      brand: "santa-cruz",
      category: "decks",
      title: "Дека для скейта 8’ Screaming Hand Santa Cruz",
      price: 6500,
      image: "images/products/deck-santa.png"
    },
    {
      id: "sc-complete-spotlight",
      brand: "santa-cruz",
      category: "completes",
      title: "Скейт в сборе 7.75in Mini Spotlight Dot Santa Cruz",
      price: 10700,
      image: "images/products/sc-complete-spotlight.png"
    },
    {
      id: "sc-wheels-slime",
      brand: "santa-cruz",
      category: "wheels",
      title: "Колеса для скейта Santa Cruz Slime Balls Mega Balls Metallic Green 80/78A",
      price: 4800,
      image: "images/products/sc-wheels-slime.png"
    },
    {
      id: "sc-wheels-eggs",
      brand: "santa-cruz",
      category: "wheels",
      title: "Колеса для скейта Santa Cruz Slime Balls Og Eggs Mini Chubbies Gitd 45/99A",
      price: 4500,
      image: "images/products/sc-wheels-eggs.png"
    },
    {
      id: "sc-grip-slasher",
      brand: "santa-cruz",
      category: "griptape",
      title: "Шкурка для скейта 11in Santa Cruz Slasher Mob",
      price: 1500,
      image: "images/products/sc-grip-slasher.png"
    },
    {
      id: "sc-deck-payoff",
      brand: "santa-cruz",
      category: "decks",
      title: "Дека для скейта 8.5’ Pay Off Strip Santa Cruz Birch",
      price: 6000,
      image: "images/products/sc-deck-payoff.png"
    },
    {
      id: "vans-slipon-navy",
      brand: "vans",
      category: "slip-ons",
      title: "Слипоны Vans Ua Classic Slip-On Navy Blue/White. Размер 7",
      price: 6070,
      image: "images/products/shoes-vans.png"
    },
    {
      id: "vans-sk8hi-nami",
      brand: "vans",
      category: "shoes",
      title: "Кеды Vans Skate Sk8-Hi One Piece Wanted Nami Orange. Размер 7",
      price: 7090,
      image: "images/products/vans-sk8hi-nami.png"
    },
    {
      id: "vans-slipon-flame",
      brand: "vans",
      category: "slip-ons",
      title: "Слипоны Vans Classic Slip-On (Flame) Black/White. Размер 7",
      price: 4500,
      image: "images/products/vans-slipon-flame.png"
    },
    {
      id: "vans-oldskool-red",
      brand: "vans",
      category: "shoes",
      title: "Кеды Vans Skate Old Skool Red/Gum. Размер 7",
      price: 6850,
      image: "images/products/vans-oldskool-red.png"
    },
    {
      id: "vans-slipon-checker",
      brand: "vans",
      category: "slip-ons",
      title: "Слипоны Vans Skate Slip-On Checkerboard Black/Off White. Размер 7",
      price: 7090,
      image: "images/products/vans-slipon-checker.png"
    },
    {
      id: "vans-halfcab-black",
      brand: "vans",
      category: "shoes",
      title: "Кеды Vans Skate Half Cab Black/White. Размер 7",
      price: 8090,
      image: "images/products/vans-halfcab-black.png"
    },
    {
      id: "fallen-patriot-red",
      brand: "fallen",
      category: "shoes",
      title: "Кеды Fallen Patriot X Blood Wizard - Blood Red/Black/Dark Gum",
      price: 9900,
      image: "images/products/shoes-fallen.png"
    },
    {
      id: "fallen-patriot-heroin",
      brand: "fallen",
      category: "shoes",
      title: "Кеды fallen patriot vulc x her*in skateboards (dalton dern c.w.)",
      price: 7200,
      image: "images/products/fallen-patriot-heroin.png"
    },
    {
      id: "fallen-tremont-mid",
      brand: "fallen",
      category: "shoes",
      title: "Кеды Fallen Tremont Mid Cupsole - White/Red",
      price: 4500,
      image: "images/products/fallen-tremont-mid.png"
    },
    {
      id: "fallen-heritage-stone",
      brand: "fallen",
      category: "shoes",
      title: "Кеды Fallen Heritage - Stone/Black/Gum",
      price: 9900,
      image: "images/products/fallen-heritage-stone.png"
    },
    {
      id: "fallen-bomber-black",
      brand: "fallen",
      category: "shoes",
      title: "Кеды Fallen Bomber Black/White",
      price: 7800,
      image: "images/products/fallen-bomber-black.png"
    },
    {
      id: "fallen-heritage-checkers",
      brand: "fallen",
      category: "shoes",
      title: "Кеды Fallen Heritage White/Black/Checkers",
      price: 5000,
      image: "images/products/fallen-heritage-checkers.png"
    }
  ];

  if (localStorage.getItem(CART_KEY) === null) {
    localStorage.setItem(CART_KEY, JSON.stringify([]));
  }

  function getCart() {
    try {
      const parsed = JSON.parse(localStorage.getItem(CART_KEY));
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveCart(items) {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
  }

  function addToCart(product) {
    const cart = getCart();
    const existing = cart.find((item) => item.id === product.id);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({
        id: product.id,
        title: product.title,
        price: Number(product.price) || 0,
        image: product.image,
        qty: 1
      });
    }
    saveCart(cart);
  }

  let toastTimer = null;
  function showCartToast(productTitle) {
    let toast = document.getElementById("cartToast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "cartToast";
      toast.className = "cart-toast";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      toast.innerHTML = `
        <div class="cart-toast__body">
          <span class="cart-toast__title">Товар добавлен в корзину</span>
          <span class="cart-toast__item" id="cartToastItem"></span>
        </div>
        <a class="cart-toast__link" href="cart.html">В корзину</a>
      `;
      document.body.appendChild(toast);
    }

    toast.querySelector("#cartToastItem").textContent = productTitle;
    toast.classList.remove("is-visible");
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        toast.classList.add("is-visible");
      });
    });

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 3000);
  }

  const catalogNav = document.querySelector(".header__nav");
  const catalogMenuToggle = document.getElementById("catalogMenuToggle") || document.querySelector(".header__catalog");
  const catalogDropdown = document.getElementById("catalogDropdown");
  let closeDropdownTimer = null;

  function openDropdown() {
    clearTimeout(closeDropdownTimer);
    if (catalogDropdown) catalogDropdown.hidden = false;
  }

  function scheduleCloseDropdown() {
    clearTimeout(closeDropdownTimer);
    closeDropdownTimer = setTimeout(() => {
      if (catalogDropdown) catalogDropdown.hidden = true;
    }, 150);
  }

  if (catalogNav && catalogDropdown) {
    [catalogNav, catalogDropdown].forEach((el) => {
      el.addEventListener("mouseenter", () => {
        if (window.innerWidth > 640) openDropdown();
      });
      el.addEventListener("mouseleave", () => {
        if (window.innerWidth > 640) scheduleCloseDropdown();
      });
    });

    if (catalogMenuToggle) {
      catalogMenuToggle.addEventListener("click", (e) => {
        if (window.innerWidth <= 640) {
          e.preventDefault();
          catalogDropdown.hidden = !catalogDropdown.hidden;
        }
      });
    }
  }

  const headerSearchForm = document.getElementById("headerSearchForm") || document.querySelector(".header__search");
  const headerSearchInput = document.getElementById("headerSearchInput") || document.querySelector(".header__search-input");
  const productsGrid = document.getElementById("productsGrid");
  const brandFilter = document.getElementById("brandFilter");
  const categoryFilter = document.getElementById("categoryFilter");
  const brandBanner = document.querySelector(".brand-banner");
  const brandLogo = document.getElementById("brandLogo");
  const brandDescription = document.getElementById("brandDescription");

  function updateUrlParam(key, value) {
    const url = new URL(window.location.href);
    if (!value || value === "all") {
      url.searchParams.delete(key);
    } else {
      url.searchParams.set(key, value);
    }
    window.history.replaceState({}, "", url);
  }

  function syncBrandBanner(selectedBrand, hasSearchQuery) {
    if (!brandBanner) return;
    const showBanner = Boolean(
      selectedBrand &&
      selectedBrand !== "all" &&
      BRANDS[selectedBrand] &&
      !hasSearchQuery
    );

    brandBanner.hidden = !showBanner;
    if (showBanner && brandLogo && brandDescription) {
      const info = BRANDS[selectedBrand];
      brandLogo.src = info.logo;
      brandLogo.alt = info.name;
      brandDescription.textContent = info.desc;
    }
  }

  function renderCatalog() {
    if (!productsGrid) return;

    const params = new URLSearchParams(window.location.search);
    const brandParam = params.get("brand");
    const categoryParam = params.get("category");
    const searchParam = (params.get("search") || "").trim();

    if (brandFilter && !brandFilter.dataset.initialized) {
      brandFilter.value = brandParam && BRANDS[brandParam] ? brandParam : "all";
      brandFilter.dataset.initialized = "1";
    }

    if (categoryFilter && !categoryFilter.dataset.initialized) {
      categoryFilter.value = categoryParam || "all";
      categoryFilter.dataset.initialized = "1";
    }

    if (headerSearchInput && searchParam && !headerSearchInput.dataset.initialized) {
      headerSearchInput.value = searchParam;
      headerSearchInput.dataset.initialized = "1";
    }

    const activeBrand = brandFilter ? brandFilter.value : (brandParam || "all");
    const activeCategory = categoryFilter ? categoryFilter.value : (categoryParam || "all");
    const activeSearch = headerSearchInput
      ? headerSearchInput.value.trim().toLowerCase()
      : searchParam.toLowerCase();

    syncBrandBanner(activeBrand, Boolean(activeSearch));

    const filtered = PRODUCTS.filter((item) => {
      const matchBrand = activeBrand === "all" || item.brand === activeBrand;
      const matchCategory = activeCategory === "all" || item.category === activeCategory;
      const matchSearch = !activeSearch || item.title.toLowerCase().includes(activeSearch);
      return matchBrand && matchCategory && matchSearch;
    });

    if (filtered.length === 0) {
      productsGrid.innerHTML = '<p class="cart-items__empty">По выбранным параметрам товары не найдены.</p>';
      return;
    }

    productsGrid.innerHTML = filtered
      .map(
        (item) => `
          <article class="product-card" data-id="${item.id}">
            <div class="product-card__frame">
              <div class="product-card__img-box">
                <img src="${item.image}" alt="${item.title}">
              </div>
            </div>
            <h2 class="product-card__title">${item.title}</h2>
            <p class="product-card__price">${item.price.toLocaleString("ru-RU")} рублей</p>
            <button class="product-card__btn" type="button" data-add-id="${item.id}">Добавить в корзину</button>
          </article>
        `
      )
      .join("");
  }

  if (headerSearchForm && headerSearchInput) {
    headerSearchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const query = headerSearchInput.value.trim();
      if (productsGrid) {
        updateUrlParam("search", query);
        renderCatalog();
      } else {
        const targetUrl = new URL("catalog.html", window.location.href);
        if (query) targetUrl.searchParams.set("search", query);
        window.location.href = targetUrl.toString();
      }
    });

    if (productsGrid) {
      headerSearchInput.addEventListener("input", () => {
        updateUrlParam("search", headerSearchInput.value.trim());
        renderCatalog();
      });
    }
  }

  if (productsGrid) {
    renderCatalog();

    if (brandFilter) {
      brandFilter.addEventListener("change", () => {
        updateUrlParam("brand", brandFilter.value);
        renderCatalog();
      });
    }

    if (categoryFilter) {
      categoryFilter.addEventListener("change", () => {
        updateUrlParam("category", categoryFilter.value);
        renderCatalog();
      });
    }

    productsGrid.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-add-id]");
      if (!btn) return;
      const product = PRODUCTS.find((p) => p.id === btn.dataset.addId);
      if (!product) return;

      addToCart(product);
      showCartToast(product.title);
    });
  }

  const cartList = document.getElementById("cartList");
  const clearCartBtn = document.getElementById("clearCartBtn");
  const cartTotalCount = document.getElementById("cartTotalCount");
  const cartTotalPrice = document.getElementById("cartTotalPrice");
  const checkoutBtn = document.getElementById("checkoutBtn");

  function renderCart() {
    if (!cartList || !cartTotalCount || !cartTotalPrice) return;
    const cart = getCart();

    const totals = cart.reduce(
      (acc, item) => {
        const qty = Number(item.qty) || 0;
        const price = Number(item.price) || 0;
        acc.count += qty;
        acc.sum += price * qty;
        return acc;
      },
      { count: 0, sum: 0 }
    );

    cartTotalCount.textContent = totals.count;
    cartTotalPrice.textContent = totals.sum.toLocaleString("ru-RU");

    if (cart.length === 0) {
      cartList.innerHTML = '<p class="cart-items__empty">Корзина пуста</p>';
      return;
    }

    cartList.innerHTML = cart
      .map(
        (item) => `
          <article class="cart-item" data-id="${item.id}">
            <div class="cart-item__img-wrap">
              <img src="${item.image}" alt="${item.title}">
            </div>
            <div class="cart-item__info">
              <h2 class="cart-item__title">${item.title}</h2>
              <div class="cart-item__bottom">
                <p class="cart-item__price"><strong>${Number(item.price).toLocaleString("ru-RU")}</strong> рублей</p>
                <div class="cart-item__qty">
                  <button class="cart-item__qty-btn" type="button" data-action="minus">-</button>
                  <span class="cart-item__qty-val">${item.qty}</span>
                  <button class="cart-item__qty-btn" type="button" data-action="plus">+</button>
                </div>
              </div>
            </div>
          </article>
        `
      )
      .join("");
  }

  if (cartList) {
    renderCart();

    cartList.addEventListener("click", (e) => {
      const btn = e.target.closest(".cart-item__qty-btn");
      if (!btn) return;

      const card = btn.closest(".cart-item");
      const id = card && card.dataset.id;
      let cart = getCart();
      const target = cart.find((item) => item.id === id);
      if (!target) return;

      if (btn.dataset.action === "plus") {
        target.qty += 1;
      } else if (btn.dataset.action === "minus") {
        if (target.qty > 1) {
          target.qty -= 1;
        } else {
          cart = cart.filter((item) => item.id !== id);
        }
      }

      saveCart(cart);
      renderCart();
    });
  }

  if (clearCartBtn && cartList) {
    clearCartBtn.addEventListener("click", () => {
      saveCart([]);
      renderCart();
    });
  }

  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {
      if (getCart().length === 0) {
        alert("Корзина пуста — добавьте товары перед оформлением заказа.");
        return;
      }
      alert("Заказ оформлен!");
      saveCart([]);
      renderCart();
    });
  }

  const authModal = document.getElementById("authModal");
  const openAuthBtn = document.getElementById("openAuthBtn");
  const authBackdrop = document.getElementById("authBackdrop");
  const switchAuthMode = document.getElementById("switchAuthMode");
  const authTitle = document.getElementById("authTitle");
  const confirmGroup = document.getElementById("confirmGroup");
  const authConfirm = document.getElementById("authConfirm");
  const authForm = document.getElementById("authForm");
  const loginLabel = document.getElementById("loginLabel");

  let isRegister = false;

  function setMode(registerMode) {
    isRegister = registerMode;
    authTitle.textContent = isRegister ? "Регистрация" : "Авторизация";
    confirmGroup.hidden = !isRegister;
    authConfirm.required = isRegister;
    switchAuthMode.textContent = isRegister
      ? "Есть аккаунт? тык сюда"
      : "Ещё нет аккаунта? тык сюда";
  }

  if (openAuthBtn && authModal) {
    openAuthBtn.addEventListener("click", () => {
      if (localStorage.getItem("faceupAuth") === "1") {
        window.location.href = "profile.html";
        return;
      }
      setMode(false);
      authModal.hidden = false;
    });
  }

  if (authBackdrop && authModal) {
    authBackdrop.addEventListener("click", () => {
      authModal.hidden = true;
    });
  }

  if (switchAuthMode) {
    switchAuthMode.addEventListener("click", () => setMode(!isRegister));
  }

  if (authForm) {
    authForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const loginVal = document.getElementById("authLogin").value.trim();
      const passVal = document.getElementById("authPassword").value;

      if (isRegister && passVal !== authConfirm.value) {
        alert("Пароли не совпадают");
        return;
      }

      localStorage.setItem("faceupAuth", "1");
      if (loginVal) localStorage.setItem("faceupLogin", loginVal);
      window.location.href = "profile.html";
    });
  }

  if (loginLabel && localStorage.getItem("faceupAuth") === "1") {
    loginLabel.textContent = "кабинет";
  }

  const profileForm = document.getElementById("profileForm");
  const logoutBtn = document.getElementById("logoutBtn");
  const deleteProfileBtn = document.getElementById("deleteProfileBtn");

  if (profileForm) {
    profileForm.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("Данные профиля сохранены");
    });
  }

  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      localStorage.removeItem("faceupAuth");
      window.location.href = "index.html";
    });
  }

  if (deleteProfileBtn) {
    deleteProfileBtn.addEventListener("click", () => {
      if (confirm("Удалить профиль?")) {
        localStorage.removeItem("faceupAuth");
        localStorage.removeItem("faceupLogin");
        window.location.href = "index.html";
      }
    });
  }

  const feedbackForm = document.getElementById("feedbackForm");
  const successModal = document.getElementById("successModal");
  const closeSuccessBtn = document.getElementById("closeSuccessBtn");
  const successBackdrop = document.getElementById("successBackdrop");

  if (feedbackForm) {
    feedbackForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const nameInput = document.getElementById("feedbackName");
      const emailInput = document.getElementById("feedbackEmail");
      const msgInput = document.getElementById("feedbackMessage");
      let valid = true;

      [nameInput, emailInput, msgInput].forEach((field) => {
        const errEl = field.parentElement.querySelector(".form-error");
        field.classList.remove("is-invalid");
        if (errEl) errEl.textContent = "";

        if (!field.value.trim()) {
          field.classList.add("is-invalid");
          if (errEl) errEl.textContent = "Обязательное поле";
          valid = false;
        }
      });

      if (emailInput && emailInput.value.trim() && !emailInput.value.includes("@")) {
        const errEl = emailInput.parentElement.querySelector(".form-error");
        emailInput.classList.add("is-invalid");
        if (errEl) errEl.textContent = "Введите корректный email";
        valid = false;
      }

      if (valid) {
        feedbackForm.reset();
        if (successModal) {
          successModal.hidden = false;
        } else {
          alert("Сообщение отправлено!");
        }
      }
    });
  }

  if (closeSuccessBtn && successModal) {
    closeSuccessBtn.addEventListener("click", () => {
      successModal.hidden = true;
    });
  }

  if (successBackdrop && successModal) {
    successBackdrop.addEventListener("click", () => {
      successModal.hidden = true;
    });
  }
});