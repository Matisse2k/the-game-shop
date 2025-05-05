import { LoggedInUser } from "@shared/types";
import { css, html, htmlArray } from "@web/helpers/webComponents";
import { UserService } from "@web/services/UserService";

const styles: string = css`
* {
    box-sizing: border-box;
}

.navbar {
    height: 100px;
    border-radius: 13px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    background-color: #373e98;
    padding: 20px 30px;
    color: white;
    position: relative;

    margin-bottom: 2rem;
}

.left-section {
    display: flex;
    align-items: center;
    gap: 15px;
}

.logo a {
    color: white;
    text-decoration: none;
    font-size: 20px;
    font-weight: bold;
}

.hamburger {
    font-size: 28px;
    cursor: pointer;
    background: none;
    border: none;
    color: white;
}

.nav-links {
    border-radius: 13px;
    position: absolute;
    top: 80px;
    left: 0;
    background-color: #373e98;
    width: 200px;
    display: none;
    flex-direction: column;
    padding: 10px 0;
    z-index: 100;
}

.nav-links.active {
    display: flex;
}

.nav-links li {
    list-style: none;
    padding: 10px 20px;
}

.nav-links li a {
    color: white;
    text-decoration: none;
    font-style: italic;
}

.nav-links li a:hover {
    color: #ecae20;
}

.right-section {
    display: flex;
    gap: 10px;
    padding: 5px;
}

.right-section button {
    padding: 10px 20px;
    background: #ecae20;
    color: black;
    border: none;
    cursor: pointer;
    border-radius: 13px;
}

.right-section button:hover {
    background: white;
    color: #373e98;
}

.right-section a {
    color: white;
    text-decoration: none;
    font-size: 15px;
}

.user-profile {
    display: flex;
    gap: 10px;
}

.user-profile:hover {
    cursor:  pointer;
}

.user-profile p {
    font-size: 25px;
    margin: 0;
}

.user-icon {
    width: 25px;
    object-fit: contain;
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
                        <a href="/index.html">Lukastore</a>
                    </div>
                </div>
                <div class="right-section" id="right-section">
                </div>
                <ul class="nav-links" id="navLinks">
                    <li><a href="#">→ favorites</a></li>
                    <li><a href="#">→ library</a></li>
                    <li><a href="#">→ point shop</a></li>
                </ul>
            </nav>
        `;

        this.shadowRoot.firstChild?.remove();

        const elements: HTMLElement[] = htmlArray`
                <style>
                    ${styles}
                </style>
                ${element}
                `;
        this.shadowRoot.append(...elements);

        const hamburger: HTMLDivElement = this.shadowRoot.getElementById("hamburger") as HTMLDivElement;
        const navLinks: HTMLUListElement = this.shadowRoot.getElementById("navLinks") as HTMLUListElement;

        hamburger.addEventListener("click", () => {
            navLinks.classList.toggle("active");
        });

        const profilePage: HTMLDivElement = this.shadowRoot.getElementById("right-section") as HTMLDivElement;
        const sessionId: string | undefined = this.getCookie("session");
        if (sessionId) {
            // Check if the user is logged in
            const userInfo: LoggedInUser | undefined = await this._userService.getUser();

            if (userInfo) {
                profilePage.innerHTML = `
            <a href="/">
                <div class="user-profile">
                    <p>${userInfo.username}</p>
                    <img class="user-icon" src="assets/images/default-user.png">
                </div>
            </a>
            `;
            }
        }
        else {
            profilePage.innerHTML = `
        <a href="/login"><button>Login</button></a>
        <a href="/register"><button>Register</button></a>
        `;
        }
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
