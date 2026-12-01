/* =========================================================
   BASELINE FLOWERS — browser-only interactions
   ========================================================= */
(function () {
    "use strict";

    const products = window.BASELINE_PRODUCTS || [];
    // Candidate ZIP codes mapped to Phoenix/South Mountain, Ahwatukee, Laveen and Tempe.
    // Tempe ZIP 85281 includes the ASU area, which the official shop site excludes;
    // address-level confirmation is still required for ASU and all delivery requests.
    // Confirm the florist's actual delivery boundaries and fees before launch.
    // Confirm with client
    const DELIVERY_ZIPS = [
        "85040", "85041", "85042", // Phoenix / South Mountain
        "85044", "85045", "85048", // Ahwatukee
        "85339",                  // Laveen
        "85281", "85282", "85283", "85284" // Tempe
    ];
    const $ = (selector, scope = document) => scope.querySelector(selector);
    const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

    function getFavorites() {
        try { return JSON.parse(localStorage.getItem("baseline-favorites") || "[]"); }
        catch (error) { return []; }
    }

    function saveFavorites(ids) {
        localStorage.setItem("baseline-favorites", JSON.stringify(ids));
        updateFavoriteCount();
    }

    function updateFavoriteCount() {
        const count = getFavorites().length;
        $$('[data-favorite-count]').forEach((node) => { node.textContent = count; });
    }

    function productCard(product) {
        return `<article class="product-card">
            <a class="product-image" href="product.html?id=${encodeURIComponent(product.id)}">
                <img src="${product.image}" alt="${product.name} flower arrangement placeholder" width="900" height="1100" loading="lazy">
            </a>
            <div class="product-meta">
                <div><h3><a href="product.html?id=${encodeURIComponent(product.id)}">${product.name}</a></h3><p>${product.occasion.replaceAll('-', ' ')}</p></div>
                <span class="product-price">${product.price}</span>
            </div>
        </article>`;
    }

    // Catalogue filters are reflected in the query string so shoppers can share a filtered view.
    function initShop() {
        const grid = $('[data-shop-grid]');
        if (!grid) return;
        const occasion = $('#occasion-filter');
        const color = $('#color-filter');
        const price = $('#price-filter');
        const sort = $('#sort-filter');
        const count = $('[data-result-count]');
        const empty = $('[data-no-results]');
        const params = new URLSearchParams(location.search);
        [occasion, color, price, sort].forEach((control) => {
            if (control && params.has(control.name)) control.value = params.get(control.name);
        });

        function render(updateUrl = true) {
            let filtered = [...products];
            if (occasion.value) filtered = filtered.filter((p) => p.occasion === occasion.value);
            if (color.value) filtered = filtered.filter((p) => p.color === color.value);
            const pricesConfirmed = products.every((product) => Number.isFinite(product.priceValue));
            if (pricesConfirmed && price.value === "under") filtered = filtered.filter((p) => p.priceValue < 75);
            if (pricesConfirmed && price.value === "mid") filtered = filtered.filter((p) => p.priceValue >= 75 && p.priceValue <= 125);
            if (pricesConfirmed && price.value === "over") filtered = filtered.filter((p) => p.priceValue > 125);
            if (pricesConfirmed && sort.value === "low") filtered.sort((a, b) => a.priceValue - b.priceValue);
            if (pricesConfirmed && sort.value === "high") filtered.sort((a, b) => b.priceValue - a.priceValue);
            if (sort.value === "featured") filtered.sort((a, b) => Number(b.featured) - Number(a.featured));
            grid.innerHTML = filtered.map(productCard).join("");
            count.textContent = `Showing ${filtered.length} of ${products.length}`;
            if (!pricesConfirmed && (price.value || sort.value === "low" || sort.value === "high")) {
                count.textContent += " · Price controls require client-confirmed prices";
            }
            empty.hidden = filtered.length !== 0;
            if (updateUrl) {
                const next = new URLSearchParams();
                [occasion, color, price, sort].forEach((control) => { if (control.value) next.set(control.name, control.value); });
                history.replaceState({}, "", `${location.pathname}${next.toString() ? `?${next}` : ""}`);
            }
        }
        [occasion, color, price, sort].forEach((control) => control.addEventListener("change", () => render()));
        $$('[data-reset-filters]').forEach((button) => button.addEventListener("click", () => { [occasion, color, price].forEach((control) => control.value = ""); sort.value = "featured"; render(); }));
        render(false);
    }

    function initProduct() {
        const root = $('[data-product-detail]');
        if (!root) return;
        const id = new URLSearchParams(location.search).get("id");
        const product = products.find((item) => item.id === id) || products[0];
        root.innerHTML = `<div class="product-layout">
            <div class="product-detail-image"><img src="${product.image}" alt="${product.name} arrangement placeholder" width="900" height="1100"></div>
            <div class="product-info"><span class="eyebrow">${product.occasion.replaceAll('-', ' ')}</span>
                <h1>${product.name}</h1><p class="lead">${product.description}</p>
                <p class="product-price" style="text-align:left;font-size:14px">${product.price}</p>
                <h3>Choose a size</h3><div class="size-options" role="group" aria-label="Choose arrangement size">
                    <button class="size-option" data-size="Standard" aria-pressed="true">Standard<br><small>[Price – confirm]</small></button>
                    <button class="size-option" data-size="Deluxe" aria-pressed="false">Deluxe<br><small>[Price – confirm]</small></button>
                    <button class="size-option" data-size="Premium" aria-pressed="false">Premium<br><small>[Price – confirm]</small></button>
                </div>
                <div class="hero-buttons"><button class="favorite-button" data-toggle-favorite>♡ Add to favourites</button><a class="btn" data-order-link href="order.html?product=${product.id}&size=Standard">Order this</a></div>
            </div></div>`;
        let size = "Standard";
        const favoriteButton = $('[data-toggle-favorite]', root);
        function syncFavorite() {
            const active = getFavorites().includes(product.id);
            favoriteButton.textContent = active ? "♥ Saved to favourites" : "♡ Add to favourites";
            favoriteButton.setAttribute("aria-pressed", String(active));
        }
        favoriteButton.addEventListener("click", () => {
            const favorites = getFavorites();
            saveFavorites(favorites.includes(product.id) ? favorites.filter((item) => item !== product.id) : [...favorites, product.id]);
            syncFavorite();
        });
        $$('[data-size]', root).forEach((button) => button.addEventListener("click", () => {
            size = button.dataset.size;
            $$('[data-size]', root).forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
            $('[data-order-link]', root).href = `order.html?product=${product.id}&size=${size}`;
        }));
        syncFavorite();
        const related = products.filter((item) => item.occasion === product.occasion && item.id !== product.id).slice(0, 3);
        $('[data-related]').innerHTML = related.map(productCard).join("");
    }

    function initFavorites() {
        const root = $('[data-favorites]');
        if (!root) return;
        const chosen = products.filter((product) => getFavorites().includes(product.id));
        root.innerHTML = chosen.length ? chosen.map(productCard).join("") : '<p>You have not saved any flowers yet. Browse the shop and tap the heart to keep a favourite here.</p>';
    }

    // Shared ZIP logic is used by both the delivery checker and order request.
    function checkDeliveryZip(zip) {
        const clean = String(zip || "").trim();
        if (!/^\d{5}$/.test(clean)) return { valid: false, message: "Enter a valid 5-digit ZIP code." };
        if (DELIVERY_ZIPS.includes(clean)) return { valid: true, message: "This ZIP is on the candidate delivery list. Coverage and delivery fee: [Confirm with client]." };
        if (DELIVERY_ZIPS.length === 0) {
            return { valid: false, message: "Delivery ZIP coverage has not yet been confirmed. Pickup may be available; please call the shop." };
        }
        return { valid: false, message: "This ZIP is not on the current candidate list. Coverage: [Confirm with client]. Pickup may be available; please call the shop." };
    }

    function initZipCheckers() {
        $$('[data-zip-checker]').forEach((form) => form.addEventListener("submit", (event) => {
            event.preventDefault();
            const input = $('[name="zip"]', form);
            const output = $('[data-zip-result]', form);
            const result = checkDeliveryZip(input.value);
            output.textContent = result.message;
            output.setAttribute("role", "status");
        }));
    }

    function initOrderForm() {
        const form = $('[data-order-form]');
        if (!form) return;
        const params = new URLSearchParams(location.search);
        const productSelect = $('[name="product"]', form);
        productSelect.innerHTML = products.map((p) => `<option value="${p.id}">${p.name}</option>`).join("");
        if (params.has("product")) productSelect.value = params.get("product");
        if (params.has("size")) $('[name="size"]', form).value = params.get("size");
        const steps = $$('.step', form);
        const progress = $$('.progress span', form);
        let current = 0;
        const dateInput = $('[name="deliveryDate"]', form);
        const phoenixDate = new Intl.DateTimeFormat("en-CA", {
            timeZone: "America/Phoenix",
            year: "numeric",
            month: "2-digit",
            day: "2-digit"
        }).format(new Date());
        dateInput.min = phoenixDate;
        const message = $('[name="cardMessage"]', form);
        const counter = $('[data-message-count]', form);
        message.addEventListener("input", () => { counter.textContent = `${message.value.length} / 200`; });
        dateInput.addEventListener("change", () => {
            const selected = new Date(`${dateInput.value}T12:00:00`);
            const note = $('[data-date-note]', form);
            if (selected.getDay() === 0) { dateInput.setCustomValidity("The shop is closed on Sundays. Please choose another date."); note.textContent = "The shop is closed on Sundays. Please choose another date."; }
            else { dateInput.setCustomValidity(""); note.textContent = selected.getDay() === 6 ? "Saturday hours are 9:30 am–12:30 pm." : ""; }
        });
        function showStep(index) {
            current = index;
            steps.forEach((step, i) => step.classList.toggle("active", i === current));
            progress.forEach((step, i) => step.classList.toggle("active", i <= current));
            form.scrollIntoView({ behavior: "smooth", block: "start" });
        }
        $$('[data-next-step]', form).forEach((button) => button.addEventListener("click", () => {
            const fields = $$('input,select,textarea', steps[current]).filter((field) => field.required);
            const invalid = fields.find((field) => !field.reportValidity());
            if (invalid) return;
            if (current === 1 && $('[name="fulfilment"]', form).value === "delivery") {
                const result = checkDeliveryZip($('[name="zip"]', form).value);
                $('[data-order-zip-result]', form).textContent = result.message;
                if (!result.valid) return;
            }
            if (current === 2 && message.value.length > 200) return;
            if (current === 2) renderSummary();
            showStep(Math.min(current + 1, steps.length - 1));
        }));
        $$('[data-prev-step]', form).forEach((button) => button.addEventListener("click", () => showStep(Math.max(current - 1, 0))));
        function renderSummary() {
            const product = products.find((item) => item.id === productSelect.value);
            $('[data-order-summary]', form).innerHTML = `<strong>${product.name}</strong><br>Size: ${$('[name="size"]',form).value}<br>Fulfilment: ${$('[name="fulfilment"]',form).value}<br>Date: ${dateInput.value}<br>Recipient: ${$('[name="recipient"]',form).value}<br><br>We will call you to confirm the price and payment.`;
        }
        form.addEventListener("submit", (event) => {
            event.preventDefault();
            if (!form.reportValidity()) return;
            form.innerHTML = `<div class="success-panel"><span class="eyebrow">Request prepared</span><h2>Thank you for your order request.</h2><p>We will call you to confirm the price and payment.</p><button class="btn" type="button" data-reset-order>Start another request</button></div>`;
            $('[data-reset-order]', form).addEventListener("click", () => location.href = "order.html");
        });
        showStep(0);
    }

    function initForms() {
        $$('[data-local-form]').forEach((form) => form.addEventListener("submit", (event) => {
            event.preventDefault();
            if (!form.reportValidity()) return;
            const success = $('[data-form-success]', form);
            if (success) success.hidden = false;
            form.reset();
        }));
    }

    function initNavigation() {
        const toggle = $('[data-menu-toggle]');
        const nav = $('[data-main-nav]');
        if (!toggle || !nav) return;
        function closeMenu() { nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); }
        toggle.addEventListener("click", () => {
            const open = nav.classList.toggle("open");
            toggle.setAttribute("aria-expanded", String(open));
        });
        document.addEventListener("keydown", (event) => { if (event.key === "Escape") closeMenu(); });
        nav.addEventListener("click", (event) => { if (event.target.closest("a")) closeMenu(); });
    }

    function initFaq() {
        $$('[data-faq-button]').forEach((button) => button.addEventListener("click", () => {
            const item = button.closest(".faq-item");
            const open = item.classList.toggle("open");
            button.setAttribute("aria-expanded", String(open));
        }));
    }

    function initGallery() {
        const lightbox = $('[data-lightbox]');
        if (!lightbox) return;
        const image = $('img', lightbox);
        $$('[data-gallery-image]').forEach((button) => button.addEventListener("click", () => {
            image.src = button.querySelector("img").src;
            image.alt = button.querySelector("img").alt;
            lightbox.classList.add("open");
            lightbox.setAttribute("aria-hidden", "false");
            $('[data-lightbox-close]', lightbox).focus();
        }));
        $('[data-lightbox-close]', lightbox).addEventListener("click", () => { lightbox.classList.remove("open"); lightbox.setAttribute("aria-hidden", "true"); });
        lightbox.addEventListener("click", (event) => { if (event.target === lightbox) $('[data-lightbox-close]', lightbox).click(); });
        document.addEventListener("keydown", (event) => { if (event.key === "Escape" && lightbox.classList.contains("open")) $('[data-lightbox-close]', lightbox).click(); });
    }

    function initPhoenixHours() {
        const status = $('[data-open-status]');
        if (!status) return;
        const parts = new Intl.DateTimeFormat("en-US", { timeZone: "America/Phoenix", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date());
        const get = (type) => parts.find((part) => part.type === type)?.value;
        const day = get("weekday");
        const minutes = Number(get("hour")) * 60 + Number(get("minute"));
        const hours = { Mon: [570,930], Tue: [570,930], Wed: [570,930], Thu: [570,1020], Fri: [570,1020], Sat: [570,750] };
        const range = hours[day];
        const open = range && minutes >= range[0] && minutes < range[1];
        status.textContent = open ? "OPEN NOW" : "CLOSED";
        status.style.background = open ? "#e3ece2" : "#eee9e3";
        status.style.color = open ? "#36573d" : "#71574b";
        const todayRow = $(`[data-day="${day}"]`);
        if (todayRow) todayRow.classList.add("today");
    }

    function initSeasonalBanner() {
        const banner = $('[data-seasonal-banner]');
        if (!banner) return;
        const now = new Date();
        const month = now.getMonth();
        const date = now.getDate();
        let show = false;
        if (month === 1 && date >= 1 && date <= 14) { banner.textContent = "A little love, gathered in flowers. Explore Valentine's arrangements."; show = true; }
        const mayFirst = new Date(now.getFullYear(), 4, 1);
        const secondSunday = new Date(now.getFullYear(), 4, 1 + ((7 - mayFirst.getDay()) % 7) + 7);
        const start = new Date(secondSunday); start.setDate(secondSunday.getDate() - 14);
        if (now >= start && now < secondSunday) { banner.textContent = "Celebrate the people who make life bloom. Explore Mother's Day flowers."; show = true; }
        banner.hidden = !show;
    }


    // Progressive enhancement: reveal content as it enters the viewport.
    // All content remains visible when JavaScript or IntersectionObserver is unavailable.
    function initMotion() {
        const header = $('.site-header');
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (header) {
            const updateHeader = () => header.classList.toggle('is-scrolled', window.scrollY > 12);
            updateHeader();
            window.addEventListener('scroll', updateHeader, { passive: true });
        }

        const currentFile = location.pathname.split('/').pop() || 'index.html';
        $$('[data-main-nav] a').forEach((link) => {
            const target = link.getAttribute('href');
            if (target === currentFile) {
                link.setAttribute('aria-current', 'page');
            } else {
                link.removeAttribute('aria-current');
            }
        });

        if (reducedMotion || !('IntersectionObserver' in window)) return;

        const revealTargets = [
            '.section-head',
            '.occasion-card',
            '.product-card',
            '.story-split',
            '.review-card',
            '.delivery-band-inner',
            '.visit-panel',
            '.page-hero .container',
            '.sympathy-categories article',
            '.gallery-item',
            '.timeline-item',
            '.form-panel',
            '.contact-layout',
            '.faq-item',
            '.history-placeholder'
        ].join(',');

        const elements = $$(revealTargets);
        elements.forEach((element, index) => {
            element.classList.add('js-reveal');
            if (element.matches('.occasion-card, .product-card, .review-card, .sympathy-categories article, .gallery-item')) {
                element.style.setProperty('--reveal-delay', `${(index % 4) * 65}ms`);
            }
        });

        const observer = new IntersectionObserver((entries, activeObserver) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add('is-visible');
                activeObserver.unobserve(entry.target);
            });
        }, {
            root: null,
            rootMargin: '0px 0px -7% 0px',
            threshold: 0.08
        });

        elements.forEach((element) => observer.observe(element));
    }

    document.addEventListener("DOMContentLoaded", () => {
        initMotion(); initNavigation(); updateFavoriteCount(); initShop(); initProduct(); initFavorites(); initZipCheckers(); initOrderForm(); initForms(); initFaq(); initGallery(); initPhoenixHours(); initSeasonalBanner();
    });
})();
