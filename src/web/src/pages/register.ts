import { LoggedInUser, User } from "@shared/types";
import { RegisterService } from "@web/services/RegisterService";
import "@web/components/NavigationComponent";
import "@web/components/WelcomeComponent";
import { css, html, htmlArray } from "@web/helpers/webComponents";

const styles: string = css`
.container {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    width: 100%;
    box-sizing: border-box; 
}

.content {
    margin: auto;
    padding: 1rem;
    width: 100%;
    max-width: 1200px;
    display: flex;
    flex-direction: column;
    align-items: center;
    box-sizing: border-box;
}

.form-container {
    background-color: rgb(49, 47, 130);
    color: white;
    width: 800px;
    max-width: 90%;
    margin: 2rem auto;
    border-radius: 16px;
    box-shadow: 0px 4px 15px rgba(0, 0, 0, 0.2);
    padding: 2.5rem;
    display: flex;
    flex-direction: column;
    align-items: center;
    position: relative;
    overflow: hidden;
    box-sizing: border-box;
}

.form-container::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 5px;
    background-color: #ecae20;
}

.form-title {
    margin-bottom: 1.5rem;
    font-size: 1.8rem;
    font-weight: 600;
    text-align: center;
}

.form-item {
    width: 100%;
    border-radius: 10px;
    padding: 12px 16px;
    border: 1px solid #cccccc;
    margin-bottom: 1.2rem;
    font-size: 1rem;
    background-color: rgba(255, 255, 255, 0.9);
    transition: transform 0.2s, box-shadow 0.2s;
    box-sizing: border-box;
}

.form-item:focus {
    outline: none;
    border-color: #ecae20;
    box-shadow: 0 0 0 2px rgba(236, 174, 32, 0.3);
    transform: translateY(-2px);
}

.form-submit {
    width: 100%;
    border-radius: 10px;
    padding: 12px 16px;
    font-size: 1rem;
    font-weight: 600;
    color: rgb(49, 47, 130);
    background-color: #ecae20;
    border: none;
    box-shadow: 0px 2px 4px rgba(0, 0, 0, 0.1);
    transition: all 0.3s ease;
    cursor: pointer;
    margin-top: 1rem;
}

.form-submit:hover {
    background-color: white;
    color: rgb(49, 47, 130);
    transform: translateY(-2px);
    box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.15);
}

.form-submit:active {
    transform: translateY(0);
    box-shadow: 0px 2px 4px rgba(0, 0, 0, 0.1);
}

.error-list {
    display: none;
    color: #ff6666;
    margin-top: 1.5rem;
    list-style: inside disc;
    background-color: rgba(255, 102, 102, 0.1);
    padding: 0.8rem 1rem;
    border-radius: 8px;
    width: 100%;
}

.login-link {
    margin-top: 1.5rem;
    color: white;
    text-align: center;
    font-size: 0.9rem;
}

.login-link a {
    color: #ecae20;
    text-decoration: none;
    font-weight: 600;
    transition: color 0.2s;
}

.login-link a:hover {
    color: white;
    text-decoration: underline;
}

.form-group {
    position: relative;
    width: 100%;
    margin-bottom: 1.2rem;
}

.form-icon {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    left: 12px;
    color: rgb(49, 47, 130);
    opacity: 0.7;
}

.icon-input {
    padding-left: 40px;
}
`;

export class RegisterPageComponent extends HTMLElement {
    private _registerService: RegisterService = new RegisterService();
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
            <webshop-navigation></webshop-navigation>
                <main class="content">
                    <form id="register-form">
                        <section class="form-container">
                            <h2 class="form-title">Create Account</h2>
                            <div class="form-group">
                                <input class="form-item" type="text" id="username" name="username" placeholder="Username" />
                            </div>
                            <div class="form-group">
                                <input class="form-item" type="text" id="email" name="email" placeholder="Email Address" />
                            </div>
                            <div class="form-group">
                                <input class="form-item" type="password" id="password" name="password" placeholder="Password" />
                            </div>
                            <div class="form-group">
                                <input class="form-item" type="password" id="password-repeat" name="password-repeat" placeholder="Repeat Password" />
                            </div>
                            <input class="form-submit" type="submit" id="form-submit" name="form-submit" value="Register" /> 
                            <ul class="error-list">
                            </ul>
                            <p class="login-link">
                                Already have an account? <a href="/login">Login here</a>
                            </p>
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
            this._formElement.addEventListener("submit", this.handleRegister.bind(this));
        }
    }

    // Handles the register form
    private async handleRegister(event: Event): Promise<void> {
        // Prevents default form event
        event.preventDefault();

        // Returns if form element doesn't exist
        if (!this._formElement) {
            return;
        }

        const formData: FormData = new FormData(this._formElement);

        const errorList: HTMLUListElement = this._formElement.querySelector(".error-list") as HTMLUListElement;

        // Store user input in variables
        const username: string = formData.get("username") as string;
        const email: string = formData.get("email") as string;
        const password: string = formData.get("password") as string;
        const passwordRepeat: string = formData.get("password-repeat") as string;

        const errors: string[] = [];

        // fetch user based on username and email
        const userCheck: LoggedInUser = { username, email };
        const fetchedUser: LoggedInUser | undefined = await this._registerService.checkExistingUser(userCheck);

        if (fetchedUser) {
            if (fetchedUser.username === username) {
                errors.push("Username is already taken.");
            }
            if (fetchedUser.email === email) {
                errors.push("Email is already in use.");
            }
        }
        // Check for empty inputs
        if (!username || !email || !password || !passwordRepeat) {
            errors.push("All fields are required.");
        }

        // Username validation
        if (!username || username.trim().length < 4) {
            errors.push("Username must be at least 4 characters long.");
        }

        // Email validation
        const emailRegex: RegExp = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email || !emailRegex.test(email)) {
            errors.push("Please enter a valid email address.");
        }

        // Password validation
        const hasLetter: boolean = /[a-zA-Z]/.test(password);
        const hasNumber: boolean = /[0-9]/.test(password);

        if (!password || password.length < 4 || !hasLetter || !hasNumber) {
            errors.push("Password must be at least 4 characters long and contain at least 1 letter and 1 number.");
        }

        // Repeat password validation
        if (password !== passwordRepeat) {
            errors.push("Passwords do not match.");
        }

        // Display errors
        errorList.innerHTML = "";

        if (errors.length > 0) {
            errorList.style.display = "block";

            for (const error of errors) {
                const li: HTMLLIElement = document.createElement("li");
                li.textContent = error;
                errorList.appendChild(li);
            }

            return; // Prevent form submission
        }
        else {
            errorList.style.display = "none";
        }

        const userData: User = {
            username: username,
            email: email,
            password: password,
        };

        await this._registerService.createUser(userData);
        window.location.href = ("/login");
    }
}

window.customElements.define("register-page", RegisterPageComponent);
