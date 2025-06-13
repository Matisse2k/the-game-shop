import { LoggedInUser } from "@shared/types";
import { css, html, htmlArray } from "@web/helpers/webComponents";
import { UserService } from "@web/services/UserService";
import { CartService } from "@web/services/CartService";
import { ICartService } from "@web/interfaces/ICartService";

const styles: string = css`
* {
  box-sizing: border-box;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.navbar {
  height: 90px;
  border-radius: 15px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: linear-gradient(135deg, #373e98 0%, #2d3277 100%);
  padding: 0 30px;
  color: white;
  position: relative;
  margin-bottom: 2rem;
  box-shadow: 0 4px 15px rgba(55, 62, 152, 0.3);
  transition: all 0.3s ease;
}

.navbar:hover {
  box-shadow: 0 6px 20px rgba(55, 62, 152, 0.4);
}

.left-section {
  display: flex;
  align-items: center;
  gap: 25px;
}

.site-logo {
  display: flex;
  align-items: center;
}

.logo-image {
  height: 40px;
  width: auto;
  transition: transform 0.3s ease;
  cursor: pointer;
}

.logo-image:hover {
  transform: scale(1.05);
}

.logo a {
  color: white;
  text-decoration: none;
  font-size: 28px;
  font-weight: bold;
  letter-spacing: 0.5px;
  transition: color 0.3s ease;
  position: relative;
}

.logo a:hover {
  color: #ecae20;
}

.logo a::after {
  content: '';
  position: absolute;
  width: 0;
  height: 3px;
  bottom: -5px;
  left: 0;
  background-color: #ecae20;
  transition: width 0.3s ease;
}

.logo a:hover::after {
  width: 100%;
}

.hamburger {
  font-size: 28px;
  cursor: pointer;
  background: none;
  border: none;
  color: white;
  transition: color 0.3s ease, transform 0.3s ease;
  padding: 8px;
  border-radius: 50%;
}

.hamburger:hover {
  color: #ecae20;
  transform: scale(1.1);
}

/* Nav Links Styling */
.nav-links {
  border-radius: 18px;
  position: absolute;
  top: 90px;
  left: 20px;
  background: rgba(45, 50, 119, 0.95);
  backdrop-filter: blur(10px);
  width: 250px;
  display: none;
  flex-direction: column;
  padding: 15px 0;
  z-index: 100;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.25);
  transform: translateY(-15px);
  opacity: 0;
  transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275), opacity 0.4s ease;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.nav-links.active {
  display: flex;
  transform: translateY(0);
  opacity: 1;
}

.nav-links li {
  list-style: none;
  padding: 0;
  margin: 6px 15px;
  border-radius: 12px;
  overflow: hidden;
  transition: all 0.3s ease;
}

.nav-links li a {
  color: white;
  text-decoration: none;
  font-weight: 500;
  padding: 14px 20px;
  display: flex;
  align-items: center;
  transition: all 0.3s ease;
  position: relative;
  z-index: 1;
}

.nav-links li a::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  height: 100%;
  width: 0;
  background: linear-gradient(90deg, rgba(236, 174, 32, 0.2) 0%, rgba(236, 174, 32, 0) 100%);
  z-index: -1;
  transition: width 0.3s ease-out;
}

.nav-links li a:hover::before {
  width: 100%;
}

.nav-links li a .menu-icon {
  width: 20px;
  height: 20px;
  margin-right: 12px;
  transition: transform 0.3s ease;
  filter: brightness(0) saturate(100%) invert(75%) sepia(85%) saturate(1465%) hue-rotate(318deg) brightness(101%) contrast(97%);
}

.nav-links li a:hover .menu-icon {
  transform: translateX(3px) scale(1.1);
}

.nav-links li a .menu-text {
  position: relative;
}

.nav-links li a .menu-text::after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 0;
  width: 0;
  height: 2px;
  background-color: #ecae20;
  transition: width 0.3s ease;
}

.nav-links li a:hover .menu-text::after {
  width: 100%;
}

.nav-links li:hover {
  background-color: rgba(255, 255, 255, 0.05);
}

.nav-links li.active {
  background-color: rgba(236, 174, 32, 0.15);
}

.nav-links li.active a {
  color: #ecae20;
}

.nav-links li.active a .menu-icon {
  filter: brightness(0) saturate(100%) invert(67%) sepia(85%) saturate(1465%) hue-rotate(318deg) brightness(101%) contrast(97%);
}

.nav-links li.active a .menu-text::after {
  width: 100%;
}

.right-section {
  display: flex;
  gap: 15px;
  align-items: center;
}

.right-section button {
  padding: 10px 22px;
  background: #ecae20;
  color: #373e98;
  border: none;
  cursor: pointer;
  border-radius: 30px;
  font-weight: 600;
  font-size: 15px;
  transition: all 0.3s ease;
  box-shadow: 0 4px 10px rgba(236, 174, 32, 0.3);
}

.right-section button:hover {
  background: white;
  color: #373e98;
  transform: translateY(-2px);
  box-shadow: 0 6px 15px rgba(236, 174, 32, 0.4);
}

.right-section a {
  color: white;
  text-decoration: none;
}

/* CART BUTTON WITH COUNTER STYLING */
.cart-container {
  position: relative;
  display: inline-block;
}

.cart-button {
  background: #ecae20 !important;
  color: #373e98 !important;
  border: none;
  border-radius: 50%;
  padding: 12px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  transition: all 0.3s ease;
  font-size: 20px;
  box-shadow: 0 4px 12px rgba(236, 174, 32, 0.4);
  margin-right: 10px;
}

.cart-button:hover {
  background: white !important;
  color: #373e98 !important;
  transform: translateY(-2px);
  box-shadow: 0 6px 15px rgba(236, 174, 32, 0.5);
}

.cart-button:active {
  transform: translateY(0px);
  box-shadow: 0 2px 8px rgba(236, 174, 32, 0.4);
}

.cart-counter {
  position: absolute;
  top: -5px;
  right: 5px;
  background: #ff3860;
  color: white;
  border-radius: 50%;
  width: 22px;
  height: 22px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: bold;
  box-shadow: 0 2px 6px rgba(255, 56, 96, 0.4);
  border: 2px solid white;
}

.cart-counter.hidden {
  display: none;
}

.user-profile {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 15px;
  border-radius: 30px;
  background-color: rgba(255, 255, 255, 0.1);
  transition: all 0.3s ease;
  cursor: pointer;
  position: relative;
}

.user-profile:hover {
  background-color: rgba(255, 255, 255, 0.2);
}

.user-profile p {
  font-size: 16px;
  margin: 0;
  font-weight: 500;
}

.user-icon {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid #ecae20;
}

.notification-dot {
  position: absolute;
  top: 5px;
  right: 5px;
  width: 8px;
  height: 8px;
  background-color: #ecae20;
  border-radius: 50%;
}

.user-dropdown {
  position: absolute;
  top: 80px;
  right: 20px;
  background: #2d3277;
  border-radius: 15px;
  width: 200px;
  padding: 15px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
  display: none;
  z-index: 100;
  transform: translateY(-10px);
  opacity: 0;
  transition: transform 0.3s ease, opacity 0.3s ease;
}

.user-dropdown.active {
  display: block;
  transform: translateY(0);
  opacity: 1;
}

.dropdown-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px;
  color: white;
  text-decoration: none;
  transition: all 0.3s ease;
  border-radius: 8px;
}

.dropdown-item:hover {
  background-color: rgba(236, 174, 32, 0.1);
  color: #ecae20;
}

.dropdown-icon {
  font-size: 18px;
  width: 20px;
  text-align: center;
}

.dropdown-divider {
  height: 1px;
  background-color: rgba(255, 255, 255, 0.1);
  margin: 10px 0;
}

.logout-btn {
  width: 100%;
  text-align: center;
  margin-top: 10px;
  background-color: rgba(255, 255, 255, 0.1);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 10px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.logout-btn:hover {
  background-color: rgba(255, 0, 0, 0.2);
  color: #ff6b6b;
}

@media (max-width: 768px) {
  .navbar {
    padding: 0 20px;
    height: 80px;
  }
  
  .logo a {
    font-size: 22px;
  }
  
  .right-section button {
    padding: 8px 16px;
    font-size: 14px;
  }

  .cart-button {
    width: 42px;
    height: 42px;
    font-size: 18px;
  }

  .cart-counter {
    width: 20px;
    height: 20px;
    font-size: 11px;
    top: -4px;
    right: 4px;
  }

  .nav-links {
    width: 220px;
  }
}

@media (max-width: 480px) {
  .left-section {
    gap: 15px;
  }
  
  .right-section {
    gap: 10px;
  }
  
  .right-section button {
    padding: 7px 14px;
    font-size: 13px;
  }

  .cart-button {
    width: 38px;
    height: 38px;
    font-size: 16px;
    margin-right: 5px;
  }

  .cart-counter {
    width: 18px;
    height: 18px;
    font-size: 10px;
    top: -3px;
    right: 3px;
  }
  
  .user-profile p {
    display: none;
  }

  .nav-links {
    width: 200px;
    left: 10px;
  }
}
`;

export class NavigationComponent extends HTMLElement {
    private _userService: UserService = new UserService();
    private _cartService: ICartService = new CartService();
    private hamburger: HTMLElement | null = null;
    private navLinks: HTMLElement | null = null;
    private userDropdown: HTMLElement | null = null;
    private logoutBtn: HTMLElement | null = null;
    private cartButton: HTMLElement | null = null;
    private cartCounter: HTMLElement | null = null;

    public connectedCallback(): void {
        this.attachShadow({ mode: "open" });
        this.render();
    }

    private render(): void {
        if (!this.shadowRoot) {
            return;
        }

        const element: HTMLElement = html`
      <nav class="navbar">
        <div class="left-section">
          <button class="hamburger" id="hamburger">&#9776;</button>
          <div class="site-logo">
            <img src="assets/images/logo.png" alt="Lucastore Logo" class="logo-image">
          </div>
          <div class="logo">
            <a href="/index.html">Lucastore</a>
          </div>
        </div>

        <div class="right-section" id="right-section"></div>

        <ul class="nav-links" id="navLinks">
          <li><a href="index.html" class="nav-link" data-page="home"><img src="assets/images/HomeIcon.png" alt="Home" class="menu-icon"><span class="menu-text">Home</span></a></li>
          <li><a href="games.html" class="nav-link" data-page="games"><img src="assets/images/allgames.png" alt="All Games" class="menu-icon"><span class="menu-text">All Games</span></a></li>
          <li><a href="library.html" class="nav-link" data-page="library"><img src="assets/images/library.png" alt="Library" class="menu-icon"><span class="menu-text">Library</span></a></li>
          <li><a href="wishlist.html" class="nav-link" data-page="wishlist"><img src="assets/images/wishlist.png" alt="Wishlist" class="menu-icon"><span class="menu-text">Wishlist</span></a></li>
        </ul>

        <div class="user-dropdown" id="userDropdown">
          <a href="/profile" class="dropdown-item">
            <i class="fas fa-user dropdown-icon"></i>
            <span>Profile</span>
          </a>
          <div class="dropdown-divider"></div>
          <div class="logout-btn" id="logoutBtn">
            <i class="fas fa-sign-out-alt dropdown-icon"></i>
            <span>Logout</span>
          </div>
        </div>
      </nav>
    `;

        this.shadowRoot.innerHTML = "";

        const elements: HTMLElement[] = htmlArray`
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/all.min.css">
      <style>
        ${styles}
      </style>
      ${element}
    `;
        this.shadowRoot.append(...elements);

        // Initialize elements after they've been added to DOM
        setTimeout(() => {
            this.initializeElements();
            this.setupEventListeners();
            this.highlightCurrentPage();
            void this.checkUserLogin();
        }, 0);
    }

    private initializeElements(): void {
        if (!this.shadowRoot) return;

        this.hamburger = this.shadowRoot.getElementById("hamburger");
        this.navLinks = this.shadowRoot.getElementById("navLinks");
        this.userDropdown = this.shadowRoot.getElementById("userDropdown");
        this.logoutBtn = this.shadowRoot.getElementById("logoutBtn");
        this.cartButton = this.shadowRoot.getElementById("cartButton");
        this.cartCounter = this.shadowRoot.getElementById("cartCounter");
    }

    private setupEventListeners(): void {
        // Hamburger menu toggle
        this.hamburger?.addEventListener("click", e => {
            e.stopPropagation();
            this.navLinks?.classList.toggle("active");
            this.userDropdown?.classList.remove("active");
        });

        // Logout button event
        this.logoutBtn?.addEventListener("click", () => {
            void this.logout();
        });

        // Cart button event
        this.cartButton?.addEventListener("click", () => {
            window.location.href = "cart.html";
        });

        // Close nav menu when clicking outside
        document.addEventListener("click", event => {
            const target: Node = event.target as Node;

            // Check if click was outside our component
            if (!this.shadowRoot?.contains(target)) {
                this.navLinks?.classList.remove("active");
                this.userDropdown?.classList.remove("active");
            }
        });

        // Prevent closing when clicking inside the navLinks
        this.navLinks?.addEventListener("click", e => {
            e.stopPropagation();
        });

        // Logo click event
        const logoImage: HTMLElement | null = this.shadowRoot?.querySelector(".logo-image") as HTMLElement | null;
        logoImage?.addEventListener("click", () => {
            window.location.href = "/index.html";
        });
    }

    private highlightCurrentPage(): void {
        if (!this.shadowRoot) return;

        const currentPath: string = window.location.pathname;
        const navLinks: NodeListOf<Element> = this.shadowRoot.querySelectorAll(".nav-link");

        navLinks.forEach(link => {
            const linkElement: HTMLElement = link as HTMLElement;
            const parentLi: HTMLElement | null = linkElement.parentElement as HTMLElement;
            const page: string | null = linkElement.getAttribute("data-page");

            // Remove active class from all items first
            parentLi.classList.remove("active");

            // Check if current page matches
            if (page && (currentPath.includes(`${page}.html`) ||
              (currentPath.includes("/games") && page === "games") ||
              (currentPath.includes("/library") && page === "library") ||
              (currentPath.includes("/wishlist") && page === "wishlist") ||
              ((currentPath === "/" || currentPath.includes("/index") || currentPath === "/index.html") && page === "home"))) {
                parentLi.classList.add("active");
            }
        });
    }

    private async checkUserLogin(): Promise<void> {
        if (!this.shadowRoot) return;

        const profileSection: HTMLElement | null = this.shadowRoot.getElementById("right-section");
        if (!profileSection) return;

        const sessionId: string | undefined = this.getCookie("session");

        if (sessionId) {
            try {
                // Check if the user is logged in
                const userInfo: LoggedInUser | undefined = await this._userService.getUser();

                if (userInfo) {
                    // Check if we're on cart page to hide cart button
                    const isOnCartPage: boolean = window.location.pathname.includes("cart.html") || window.location.pathname.includes("cart");

                    profileSection.innerHTML = `
                        <div class="cart-container" id="cartContainer" ${isOnCartPage ? "style=\"display: none;\"" : ""}>
                            <button class="cart-button" id="cartButton" title="View Cart">🛒</button>
                            <div class="cart-counter hidden" id="cartCounter">0</div>
                        </div>
                        <div class="user-profile" id="userProfileBtn">
                            <p>${userInfo.username}</p>
                            <img class="user-icon" src="assets/images/default-user.png">
                        </div>
                    `;

                    // Re-initialize cart elements after innerHTML update
                    this.cartButton = this.shadowRoot.getElementById("cartButton");
                    this.cartCounter = this.shadowRoot.getElementById("cartCounter");

                    this.cartButton?.addEventListener("click", () => {
                        window.location.href = "cart.html";
                    });

                    const userProfileBtn: HTMLElement | null = this.shadowRoot.getElementById("userProfileBtn");
                    userProfileBtn?.addEventListener("click", e => {
                        e.stopPropagation();
                        this.userDropdown?.classList.toggle("active");
                        this.navLinks?.classList.remove("active");
                    });

                    // Load cart count
                    await this.updateCartCounter();
                }
                else {
                    // Delete the session cookie
                    document.cookie = "session=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
                }
            }
            catch (error) {
                console.error("Error fetching user info:", error);
                this.showLoginButtons(profileSection);
            }
        }
        else {
            this.showLoginButtons(profileSection);
        }
    }

    private async updateCartCounter(): Promise<void> {
        try {
            const cartData: Awaited<ReturnType<ICartService["getCart"]>> = await this._cartService.getCart();
            if (cartData.success && this.cartCounter) {
                const itemCount: number = cartData.items.length;
                this.cartCounter.textContent = itemCount.toString();

                if (itemCount > 0) {
                    this.cartCounter.classList.remove("hidden");
                }
                else {
                    this.cartCounter.classList.add("hidden");
                }
            }
        }
        catch (error) {
            console.error("Error updating cart counter:", error);
            if (this.cartCounter) {
                this.cartCounter.classList.add("hidden");
            }
        }
    }

    // Public method to update cart counter from other components
    public async refreshCartCounter(): Promise<void> {
        await this.updateCartCounter();
    }

    private showLoginButtons(container: HTMLElement): void {
        container.innerHTML = `
            <a href="login.html"><button>Login</button></a>
            <a href="register.html"><button>Register</button></a>
        `;
    }

    private async logout(): Promise<void> {
        // Delete the session
        await this._userService.deleteUserSession();
        document.cookie = "session=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";

        // Refresh the page
        window.location.reload();
    }

    public getCookie(name: string): string | undefined {
        const cookies: string[] = document.cookie.split("; ");
        for (const cookie of cookies) {
            const [key, value] = cookie.split("=");
            if (key === name) {
                return decodeURIComponent(value);
            }
        }
        return undefined;
    }
}

window.customElements.define("webshop-navigation", NavigationComponent);
