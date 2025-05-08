import { LoggedInUser, User } from "@shared/types";
import { RegisterService } from "@web/services/RegisterService";
import "@web/components/NavigationComponent";
import "@web/components/WelcomeComponent";
import { css, html, htmlArray } from "@web/helpers/webComponents";
const styles: string = css`
.container {
}

.content {
    margin: auto;
}

.form-container {
    background-color:rgb(49, 47, 130);
    color: white;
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

    color: black;
    background-color:#ecae20;
    border: none;
    transition: background-color 0.3s ease;
}

.form-submit:hover {
    cursor: pointer;
    background-color: white;
    color: #373e98;
    
}

.error-list {
    display: none;
    color: #ff6666;
    margin-top: 5rem;
    list-style: inside disc;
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
                    <form id="login-form">
                        <section class="form-container">
                            <h2>Register</h2>
                            <input class="form-item" type="text" id="username" name="username" placeholder="Username" />
                            <input class="form-item" type="text" id="email" name="email" placeholder="E-mail Address" />

                            <input class="form-item" type="password" id="password" name="password" placeholder="Password" />
                            <input class="form-item" type="password" id="password-repeat" name="password-repeat" placeholder="Repeat Password" />
                            
                            <input class="form-submit" type="submit" id="form-submit" name="form-submit" value="Submit" /> 
                            <ul class="error-list">
                            </ul>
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
