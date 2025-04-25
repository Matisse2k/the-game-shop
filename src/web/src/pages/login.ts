import { UserLogin } from "@shared/types";
import "@web/components/NavigationComponent";
import "@web/components/WelcomeComponent";
import { css, html, htmlArray } from "@web/helpers/webComponents";
import { LoginService } from "@web/services/LoginService";
const styles: string = css`
.container {
}

.content {

margin: auto;
}

.form-container {
    width: 60%;
    margin: auto;
    border-radius: 13px;

    box-shadow: 0px 1px 5px rgba(0, 0, 0, 0.1);
    padding: 2rem;

    display: flex;
    flex-direction: column;
    align-items: center;
}

.form-item {
    width:80%;
    border-radius: 13px;
    padding: 10px;
    
    border: 1px solid #cccccc;
    margin-bottom: 1rem;
}

.form-submit {
    width:80%;
    border-radius: 13px;
    padding: 10px;

    box-sizing: content-box;

    color: white;
    background-color: #003459;
    border: none;
    transition: background-color 0.3s ease;
}

.form-submit:hover {
    cursor: pointer;
    background-color:rgb(3, 74, 126);
}

`;
export class LoginPageComponent extends HTMLElement {
    private _loginService: LoginService = new LoginService();
    private _formElement: HTMLFormElement | null = null;

    public connectedCallback(): void {
        this.attachShadow({ mode: "open" });

        if (!this.shadowRoot) {
            return;
        }

        this.render();
    }

    private render(): void {
        if (!this.shadowRoot) {
            return;
        }

        const element: HTMLElement = html`
            <div class="container">
                <main class="content">
                    <form id="login-form">
                        <section class="form-container">
                            <h2>Login</h2>
                            <input class="form-item" type="text" id="username" name="username" placeholder="Username" required />
                            <input class="form-item" type="password" id="password" name="password" placeholder="Password" required />
                            <input class="form-submit" type="submit" id="form-submit" name="form-submit" value="Submit" /> 
                        </section>
                    </form>
                </main>
            </div>
        `;

        this.shadowRoot.firstChild?.remove();

        const elements: HTMLElement[] = htmlArray`
        <style>
            ${styles}
        </style>
        ${element}
        `;
        this.shadowRoot.append(...elements);

        this._formElement = this.shadowRoot.querySelector("form");
        if (this._formElement) {
            this._formElement.addEventListener("submit", this.handleLogin.bind(this));
        }
    }

    // Handles the login form
    private async handleLogin(event: Event): Promise<void> {
        // Prevents default form event
        event.preventDefault();

        // Returns if form element doesn't exist
        if (!this._formElement) {
            return;
        }

        const formData: FormData = new FormData(this._formElement);

        const username: string = formData.get("username") as string;
        const password: string = formData.get("password") as string;

        const userData: UserLogin = {
            username: username,
            password: password,
        };

        await this._loginService.loginUser(userData);
    }
}

window.customElements.define("login-page", LoginPageComponent);
