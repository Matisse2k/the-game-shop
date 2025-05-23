import { LoggedInUser } from "@shared/types";
import { css, html, htmlArray } from "@web/helpers/webComponents";
import { UserService } from "@web/services/UserService";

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

.nav-links {
  border-radius: 15px;
  position: absolute;
  top: 90px;
  left: 20px;
  background: #2d3277;
  width: 220px;
  display: none;
  flex-direction: column;
  padding: 15px 0;
  z-index: 100;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
  transform: translateY(-10px);
  opacity: 0;
  transition: transform 0.3s ease, opacity 0.3s ease;
}

.nav-links.active {
  display: flex;
  transform: translateY(0);
  opacity: 1;
}

.nav-links li {
  list-style: none;
  padding: 0;
  margin: 5px 0;
}

.nav-links li a {
  color: white;
  text-decoration: none;
  font-style: normal;
  font-weight: 500;
  padding: 12px 25px;
  display: block;
  transition: all 0.3s ease;
  position: relative;
}

.nav-links li a:hover {
  color: #ecae20;
  background-color: rgba(236, 174, 32, 0.1);
}

.nav-links li a::before {
  content: '→';
  margin-right: 10px;
  transition: transform 0.3s ease;
  display: inline-block;
}

.nav-links li a:hover::before {
  transform: translateX(5px);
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
  
  .user-profile p {
    display: none;
  }
}
`;

export class NavigationComponent extends HTMLElement {
    private _userService: UserService = new UserService();

    public connectedCallback(): void {
        this.attachShadow({ mode: "open" });
        void this.render();
    }

    private async render(): Promise<void> {
        if (!this.shadowRoot) {
            return;
        }

        const element: HTMLElement = html`
      <nav class="navbar">
        <div class="left-section">
          <button class="hamburger" id="hamburger">&#9776;</button>
          <div class="logo">
            <a href="/index.html">Lucastore</a>
          </div>
        </div>
        <div class="right-section" id="right-section">
        </div>
        <ul class="nav-links" id="navLinks">
          <li><a href="#">Favorites</a></li>
          <li><a href="/library">Library</a></li>
          <li><a href="#">Point Shop</a></li>
          <li><a href="#">Recently Played</a></li>
          <li><a href="/wishlist.html">Wishlist</a></li>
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

        this.shadowRoot.firstChild?.remove();

        const elements: HTMLElement[] = htmlArray`
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/all.min.css">
      <style>
        ${styles}
      </style>
      ${element}
    `;
        this.shadowRoot.append(...elements);

        const hamburger: HTMLDivElement = this.shadowRoot.getElementById("hamburger") as HTMLDivElement;
        const navLinks: HTMLUListElement = this.shadowRoot.getElementById("navLinks") as HTMLUListElement;
        const userDropdown: HTMLDivElement = this.shadowRoot.getElementById("userDropdown") as HTMLDivElement;
        const logoutBtn: HTMLDivElement = this.shadowRoot.getElementById("logoutBtn") as HTMLDivElement;

        hamburger.addEventListener("click", () => {
            navLinks.classList.toggle("active");
            userDropdown.classList.remove("active");
        });

        logoutBtn.addEventListener("click", () => {
            this.logout();
        });

        const profilePage: HTMLDivElement = this.shadowRoot.getElementById("right-section") as HTMLDivElement;
        const sessionId: string | undefined = this.getCookie("session");
        if (sessionId) {
            // Check if the user is logged in
            const userInfo: LoggedInUser | undefined = await this._userService.getUser();

            if (userInfo) {
                profilePage.innerHTML = `
          <div class="user-profile" id="userProfileBtn">
            <p>${userInfo.username}</p>
            <img class="user-icon" src="assets/images/default-user.png">
          </div>
        `;

                const userProfileBtn: HTMLDivElement = this.shadowRoot.getElementById("userProfileBtn") as HTMLDivElement;
                userProfileBtn.addEventListener("click", () => {
                    userDropdown.classList.toggle("active");
                    navLinks.classList.remove("active");
                });

                // Close dropdown when clicking outside
                document.addEventListener("click", (event: MouseEvent) => {
                    const target: Node = event.target as Node;
                    if (!this.shadowRoot?.contains(target) || (target !== userProfileBtn && !userProfileBtn.contains(target) && !userDropdown.contains(target))) {
                        userDropdown.classList.remove("active");
                    }
                });
            }
        }
        else {
            profilePage.innerHTML = `
        <a href="/login"><button>Login</button></a>
        <a href="/register"><button>Register</button></a>
      `;
        }
    }

    private logout(): void {
        // Delete the session cookie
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
