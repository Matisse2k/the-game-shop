import { LoggedInUser, User } from "@shared/types";
import { RegisterService } from "@web/services/RegisterService";
import "@web/components/NavigationComponent";
import "@web/components/WelcomeComponent";
import { css, html, htmlArray } from "@web/helpers/webComponents";
import { EmailVerificationComponent } from "@web/components/EmailVerificationComponent";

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

.form-submit:disabled {
    background-color: #cccccc;
    color: #666666;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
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

.success-message {
    display: none;
    color: #4CAF50;
    margin-top: 1.5rem;
    background-color: rgba(76, 175, 80, 0.1);
    padding: 0.8rem 1rem;
    border-radius: 8px;
    width: 100%;
    text-align: center;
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

.loading-spinner {
    display: inline-block;
    width: 20px;
    height: 20px;
    border: 2px solid rgba(255, 255, 255, 0.3);
    border-radius: 50%;
    border-top-color: white;
    animation: spin 1s ease-in-out infinite;
    margin-right: 8px;
}

@keyframes spin {
    to { transform: rotate(360deg); }
}
`;

interface EmailResponse {
    success: boolean;
    message?: string;
    debugCode?: string;
}

/// <reference types="vite/client" />

export class RegisterPageComponent extends HTMLElement {
    private _registerService: RegisterService = new RegisterService();
    private _formElement: HTMLFormElement | null = null;
    private _pendingUserData: User | null = null;
    private emailVerificationComponent: EmailVerificationComponent | null = null;

    public connectedCallback(): void {
        console.log("🔄 RegisterPageComponent connected");
        this.attachShadow({ mode: "open" });

        if (!this.shadowRoot) {
            console.error("❌ Shadow root not created");
            return;
        }
        this.setupEmailVerificationComponent();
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
                            <ul class="error-list"></ul>
                            <div class="success-message"></div>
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
            console.log("✅ Form event listener attached");
        }
        else {
            console.error("❌ Form element not found");
        }
    }

    private setupEmailVerificationComponent(): void {
        console.log("🔍 Setting up email verification component...");
        // Try to find the email verification component, but it might not exist yet
        // The component will be looked up again when needed if not found here
        setTimeout(() => {
            const element: Element | null = document.querySelector("email-verification");
            if (element) {
                this.emailVerificationComponent = element as EmailVerificationComponent;
                console.log("✅ Email verification component found");
            }
            else {
                this.emailVerificationComponent = null;
                console.log("⚠️ Email verification component not found initially");
            }
        }, 500);
    }

    private async handleRegister(event: Event): Promise<void> {
        console.log("📝 Form submitted");
        event.preventDefault();

        if (!this._formElement) {
            console.error("❌ Form element not available");
            return;
        }

        const formData: FormData = new FormData(this._formElement);
        const errorList: HTMLUListElement = this._formElement.querySelector(".error-list") as HTMLUListElement;
        const successMessage: HTMLElement = this._formElement.querySelector(".success-message") as HTMLElement;
        const submitBtn: HTMLButtonElement = this._formElement.querySelector(".form-submit") as HTMLButtonElement;

        // Store user input in variables
        const username: string = formData.get("username") as string;
        const email: string = formData.get("email") as string;
        const password: string = formData.get("password") as string;
        const passwordRepeat: string = formData.get("password-repeat") as string;

        console.log("📋 Form data:", { username, email, password: "***", passwordRepeat: "***" });

        const errors: string[] = [];

        // Basic validation first
        if (!username || !email || !password || !passwordRepeat) {
            errors.push("All fields are required.");
        }

        if (!username || username.trim().length < 4) {
            errors.push("Username must be at least 4 characters long.");
        }

        const emailRegex: RegExp = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email || !emailRegex.test(email)) {
            errors.push("Please enter a valid email address.");
        }

        const hasLetter: boolean = /[a-zA-Z]/.test(password);
        const hasNumber: boolean = /[0-9]/.test(password);

        if (!password || password.length < 4 || !hasLetter || !hasNumber) {
            errors.push("Password must be at least 4 characters long and contain at least 1 letter and 1 number.");
        }

        if (password !== passwordRepeat) {
            errors.push("Passwords do not match.");
        }

        // Show basic validation errors first
        if (errors.length > 0) {
            console.log("❌ Validation errors:", errors);
            errorList.innerHTML = "";
            errorList.style.display = "block";
            successMessage.style.display = "none";

            for (const error of errors) {
                const li: HTMLLIElement = document.createElement("li");
                li.textContent = error;
                errorList.appendChild(li);
            }
            return;
        }

        console.log("✅ Basic validation passed");

        // Check existing user
        try {
            console.log("🔍 Checking for existing user...");
            // Using type assertion to bypass the type check since we only need username and email for checking
            const userCheck: LoggedInUser = { username, email } as LoggedInUser;
            const fetchedUser: LoggedInUser | undefined = await this._registerService.checkExistingUser(userCheck);

            if (fetchedUser) {
                console.log("⚠️ Existing user found:", fetchedUser);
                if (fetchedUser.username === username) {
                    errors.push("Username is already taken.");
                }
                if (fetchedUser.email === email) {
                    errors.push("Email is already in use.");
                }
            }
            else {
                console.log("✅ No existing user found");
            }
        }
        catch (error) {
            console.error("❌ Error checking existing user:", error);
            errors.push("Unable to verify user information. Please try again.");
        }

        // Display user check errors
        errorList.innerHTML = "";
        successMessage.style.display = "none";

        if (errors.length > 0) {
            console.log("❌ User check errors:", errors);
            errorList.style.display = "block";
            for (const error of errors) {
                const li: HTMLLIElement = document.createElement("li");
                li.textContent = error;
                errorList.appendChild(li);
            }
            return;
        }
        else {
            errorList.style.display = "none";
        }

        console.log("✅ User check passed, sending verification email...");

        // Disable submit button during email sending
        submitBtn.disabled = true;
        submitBtn.innerHTML = "<span class=\"loading-spinner\"></span>Sending verification email...";

        const API_URL: string = import.meta.env.VITE_API_URL || "http://localhost:3001";
        console.log("🌐 API URL:", API_URL);

        try {
            // Send verification email
            console.log("📧 Sending verification email...");
            const emailResponse: Response = await fetch(`${API_URL}/send-verification-email`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                credentials: "include",
                body: JSON.stringify({
                    toEmail: email,
                    toName: username,
                }),
            });

            console.log("📧 Email response status:", emailResponse.status);

            // Check if response is ok before parsing JSON
            if (!emailResponse.ok) {
                const errorText: string = await emailResponse.text();
                console.error("❌ Email response not ok:", errorText);
                throw new Error(`Server error: ${emailResponse.status} ${emailResponse.statusText} - ${errorText}`);
            }

            // Check if response has content before parsing JSON
            const contentType: string | null = emailResponse.headers.get("content-type");
            if (!contentType || !contentType.includes("application/json")) {
                console.error("❌ Invalid content type:", contentType);
                throw new Error("Server did not return valid JSON response");
            }

            const jsonResponse: unknown = await emailResponse.json();
            const emailResult: EmailResponse = jsonResponse as EmailResponse;
            console.log("📧 Email result:", emailResult);

            if (emailResult.success) {
                console.log("✅ Email sent successfully");

                // Store user data for later registration
                this._pendingUserData = {
                    username: username,
                    email: email,
                    password: password,
                };
                console.log("💾 Stored pending user data");

                // Show success message
                successMessage.textContent = "Verification email sent! Please check your inbox.";
                successMessage.style.display = "block";

                // Log debug code if available (development mode)
                if (emailResult.debugCode) {
                    console.log("🔍 Debug verification code:", emailResult.debugCode);
                }

                // Use the EmailVerificationComponent
                if (this.emailVerificationComponent) {
                    console.log("📧 Using EmailVerificationComponent");
                    this.emailVerificationComponent.show({
                        email: email,
                        username: username,
                        onSuccess: () => {
                            console.log("🎉 Email verification successful - calling completeRegistration");
                            void this.completeRegistration();
                        },
                        onCancel: () => {
                            console.log("❌ Email verification cancelled");
                            // Reset de form state
                            submitBtn.disabled = false;
                            submitBtn.innerHTML = "Register";
                        },
                        onError: (error: string) => {
                            console.error("❌ Verification error:", error);
                            // Toon de error in de form
                            errorList.innerHTML = "";
                            errorList.style.display = "block";
                            const li: HTMLLIElement = document.createElement("li");
                            li.textContent = `Verification failed: ${error}`;
                            errorList.appendChild(li);

                            // Reset de form state
                            submitBtn.disabled = false;
                            submitBtn.innerHTML = "Register";
                        },
                    });
                }
                else {
                    console.log("⚠️ EmailVerificationComponent not found, trying fallback");
                    // Fallback: try to find the element directly
                    const emailVerificationElement: Element | null = document.querySelector("email-verification");
                    if (emailVerificationElement instanceof EmailVerificationComponent) {
                        console.log("📧 Found EmailVerificationComponent via querySelector");
                        emailVerificationElement.show({
                            email: email,
                            username: username,
                            onSuccess: () => {
                                console.log("🎉 Email verification successful (fallback) - calling completeRegistration");
                                void this.completeRegistration();
                            },
                            onCancel: () => {
                                console.log("❌ Email verification cancelled (fallback)");
                                submitBtn.disabled = false;
                                submitBtn.innerHTML = "Register";
                            },
                            onError: (error: string) => {
                                console.error("❌ Verification error (fallback):", error);
                                errorList.innerHTML = "";
                                errorList.style.display = "block";
                                const li: HTMLLIElement = document.createElement("li");
                                li.textContent = `Verification failed: ${error}`;
                                errorList.appendChild(li);

                                submitBtn.disabled = false;
                                submitBtn.innerHTML = "Register";
                            },
                        });
                    }
                    else {
                        console.error("❌ EmailVerificationComponent not found anywhere");
                        errorList.innerHTML = "";
                        errorList.style.display = "block";
                        const li: HTMLLIElement = document.createElement("li");
                        li.textContent = "Email verification component not available. Please contact support.";
                        errorList.appendChild(li);

                        submitBtn.disabled = false;
                        submitBtn.innerHTML = "Register";
                    }
                }
            }
            else {
                throw new Error(emailResult.message || "Failed to send verification email");
            }
        }
        catch (error) {
            console.error("❌ Error sending verification email:", error);
            errorList.style.display = "block";
            const li: HTMLLIElement = document.createElement("li");

            if (error instanceof Error) {
                if (error.message.includes("404")) {
                    li.textContent = "Email verification service is not available. Please contact support.";
                }
                else {
                    li.textContent = error.message;
                }
            }
            else {
                li.textContent = "Failed to send verification email. Please try again.";
            }

            errorList.appendChild(li);
        }
        finally {
            // Re-enable submit button
            submitBtn.disabled = false;
            submitBtn.innerHTML = "Register";
        }
    }

    private async completeRegistration(): Promise<void> {
        console.log("🔄 Starting registration completion...");

        if (!this._pendingUserData) {
            console.error("❌ No pending user data found");
            alert("Error: No user data found. Please try registering again.");
            return;
        }

        console.log("📋 Pending user data:", {
            username: this._pendingUserData.username,
            email: this._pendingUserData.email,
            password: "***",
        });

        try {
            console.log("🚀 Calling createUser service...");

            // Call your existing service to create user in database
            const createdUser: User | undefined = await this._registerService.createUser(this._pendingUserData);

            console.log("✅ CreateUser response:", createdUser);

            if (!createdUser) {
                console.error("❌ CreateUser returned undefined");
                throw new Error("User creation failed - no user returned from service");
            }

            // Clear pending data
            this._pendingUserData = null;
            console.log("🧹 Cleared pending user data");

            // Show success message
            const successMessage: HTMLElement | null = this._formElement ? this._formElement.querySelector<HTMLElement>(".success-message") : null;
            if (successMessage) {
                successMessage.textContent = "✅ Registration completed successfully! Redirecting to login...";
                successMessage.style.display = "block";
                console.log("📝 Success message displayed");
            }

            // Clear form
            if (this._formElement) {
                this._formElement.reset();
                console.log("🧽 Form cleared");

                // Hide any existing error messages
                const errorList: HTMLUListElement = this._formElement.querySelector(".error-list") as HTMLUListElement;
                errorList.style.display = "none";
            }

            console.log("⏰ Setting redirect timer for 3 seconds...");

            // Redirect to login page - probeer meerdere methodes
            setTimeout(() => {
                console.log("🔄 Attempting redirect to login page...");

                // Probeer eerst window.location.href
                try {
                    console.log("🔄 Trying window.location.href = '/login.html'");
                    window.location.href = "/login.html";
                }
                catch (error) {
                    console.error("❌ window.location.href failed:", error);

                    // Fallback: probeer window.location.replace
                    try {
                        console.log("🔄 Trying window.location.replace('/login.html')");
                        window.location.replace("/login.html");
                    }
                    catch (error2) {
                        console.error("❌ window.location.replace failed:", error2);

                        // Probeer zonder .html extensie
                        try {
                            console.log("🔄 Trying window.location.href = '/login'");
                            window.location.href = "/login";
                        }
                        catch (error3) {
                            console.error("❌ Alternative redirect failed:", error3);

                            // Laatste fallback: gebruik history API
                            try {
                                console.log("🔄 Trying history.pushState + reload");
                                window.history.pushState({}, "", "/login");
                                window.location.reload();
                            }
                            catch (error4) {
                                console.error("❌ All redirect methods failed:", error4);
                                alert("Registration successful! Please manually navigate to the login page at /login or /login.html");
                            }
                        }
                    }
                }
            }, 3000); // 3 seconden zodat je de success message kunt zien
        }
        catch (error) {
            console.error("❌ Registration completion failed:", error);

            // Log meer details over de error
            if (error instanceof Error) {
                console.error("Error name:", error.name);
                console.error("Error message:", error.message);
                console.error("Error stack:", error.stack);
            }

            // Show error message
            const errorList: HTMLUListElement | null = this._formElement ? this._formElement.querySelector<HTMLUListElement>(".error-list") : null;
            const successMessage: HTMLElement | null = this._formElement ? this._formElement.querySelector<HTMLElement>(".success-message") : null;

            // Hide success message
            if (successMessage) {
                successMessage.style.display = "none";
            }

            if (errorList) {
                errorList.innerHTML = "";
                errorList.style.display = "block";

                const li: HTMLLIElement = document.createElement("li");
                if (error instanceof Error) {
                    li.textContent = `Registration failed: ${error.message}`;
                }
                else {
                    li.textContent = "Registration failed. Please try again.";
                }
                errorList.appendChild(li);
            }
            else {
                // Fallback alert als error list niet gevonden wordt
                const errorMsg: string = error instanceof Error ? error.message : "Unknown error";
                alert(`Registration failed: ${errorMsg}`);
                console.error("❌ Could not find error list element to display error");
            }
        }
    }
}

window.customElements.define("register-page", RegisterPageComponent);
