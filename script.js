document.addEventListener("DOMContentLoaded", () => {
    /* =========================
       Custom Cursor
    ========================== */
    const cursor = document.querySelector(".cursor");
    const follower = document.querySelector(".cursor-follower");

    let mouseX = 0,
        mouseY = 0;
    let followerX = 0,
        followerY = 0;

    if (cursor && follower) {
        document.addEventListener("mousemove", (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            cursor.style.transform = `translate(${mouseX - 10}px, ${mouseY - 10}px)`;
        });

        function animateFollower() {
            followerX += (mouseX - followerX) * 0.12;
            followerY += (mouseY - followerY) * 0.12;
            follower.style.transform = `translate(${followerX - 20}px, ${followerY - 20}px)`;
            requestAnimationFrame(animateFollower);
        }
        animateFollower();

        const hoverTargets = document.querySelectorAll(
            "a, button, .product-card, .category-card, .auth-card"
        );

        hoverTargets.forEach((el) => {
            el.addEventListener("mouseenter", () => {
                cursor.style.transform += " scale(1.6)";
                cursor.style.borderColor = "var(--secondary)";
            });
            el.addEventListener("mouseleave", () => {
                cursor.style.transform = cursor.style.transform.replace(" scale(1.6)", "");
                cursor.style.borderColor = "var(--primary)";
            });
        });
    }

    /* =========================
       Background Particles
    ========================== */
    const particlesContainer = document.getElementById("particles");
    if (particlesContainer) {
        const createParticle = () => {
            const p = document.createElement("div");
            p.classList.add("particle");

            const size = Math.random() * 3 + 1;
            p.style.width = `${size}px`;
            p.style.height = `${size}px`;
            p.style.left = `${Math.random() * window.innerWidth}px`;
            p.style.top = `${Math.random() * window.innerHeight}px`;
            p.style.animationDuration = `${15 + Math.random() * 15}s`;
            p.style.animationDelay = `${Math.random() * 10}s`;

            particlesContainer.appendChild(p);
        };
        for (let i = 0; i < 90; i++) createParticle();
    }

    /* =========================
       Scroll indicator
    ========================== */
    const scrollIndicator = document.querySelector(".scroll-indicator");
    const updateScrollIndicator = () => {
        if (!scrollIndicator) return;
        const scrollTop = window.scrollY;
        const docHeight = document.body.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        scrollIndicator.style.width = `${progress}%`;
    };
    window.addEventListener("scroll", updateScrollIndicator);
    updateScrollIndicator();

    /* =========================
       Active nav links (home)
    ========================== */
    const navLinks = document.querySelectorAll("nav .nav-links a[href^='#']");
    const handleActiveLinks = () => {
        if (!navLinks.length) return;
        const fromTop = window.scrollY + 150;

        navLinks.forEach((link) => {
            const section = document.querySelector(link.getAttribute("href"));
            if (!section) return;
            if (
                section.offsetTop <= fromTop &&
                section.offsetTop + section.offsetHeight > fromTop
            ) {
                link.classList.add("active-link");
            } else {
                link.classList.remove("active-link");
            }
        });
    };
    window.addEventListener("scroll", handleActiveLinks);
    handleActiveLinks();

    /* =========================
       Product filters (home)
    ========================== */
    const filterBtns = document.querySelectorAll(".filter-btn");
    const productCards = document.querySelectorAll("#products .product-card");

    if (filterBtns.length && productCards.length) {
        filterBtns.forEach((btn) => {
            btn.addEventListener("click", () => {
                filterBtns.forEach((b) => b.classList.remove("active"));
                btn.classList.add("active");

                const filter = btn.dataset.filter;
                productCards.forEach((card) => {
                    if (filter === "all") {
                        card.style.display = "flex";
                    } else {
                        const cat = card.dataset.category || "";
                        card.style.display = cat.includes(filter) ? "flex" : "none";
                    }
                });
            });
        });
    }

    /* =========================
       Add to cart counter (header)
    ========================== */
    const cartCountEl = document.getElementById("cart-count");
    let cartCount = cartCountEl ? parseInt(cartCountEl.textContent || "0", 10) : 0;

    const cartButtons = document.querySelectorAll(".add-cart-btn");
    cartButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            if (cartCountEl) {
                cartCount++;
                cartCountEl.textContent = cartCount;
            }
            btn.classList.add("added");
            const originalText = btn.textContent;
            btn.textContent = "Added!";
            setTimeout(() => {
                btn.classList.remove("added");
                btn.textContent = originalText;
            }, 1000);
        });
    });

    /* =========================
       Cart page quantity buttons
    ========================== */
    const cartItems = document.querySelectorAll(".cart-item");
    cartItems.forEach((item) => {
        const qtyDisplay = item.querySelector(".cart-qty span");
        const minusBtn = item.querySelector(".cart-qty .qty-btn:first-child");
        const plusBtn = item.querySelector(".cart-qty .qty-btn:last-child");

        if (!qtyDisplay || !minusBtn || !plusBtn) return;

        minusBtn.addEventListener("click", () => {
            let val = parseInt(qtyDisplay.textContent || "1", 10);
            if (val > 1) {
                val--;
                qtyDisplay.textContent = val;
            }
        });

        plusBtn.addEventListener("click", () => {
            let val = parseInt(qtyDisplay.textContent || "1", 10);
            val++;
            qtyDisplay.textContent = val;
        });
    });
});
