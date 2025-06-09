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

/* Popup Modal Styles */
.modal-overlay {
    display: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.7);
    z-index: 1000;
    backdrop-filter: blur(4px);
}

.modal-content {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background-color: rgb(49, 47, 130);
    color: white;
    padding: 2.5rem;
    border-radius: 16px;
    box-shadow: 0px 8px 32px rgba(0, 0, 0, 0.3);
    width: 90%;
    max-width: 500px;
    text-align: center;
    position: relative;
    overflow: hidden;
    box-sizing: border-box;
}

.modal-content::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 5px;
    background-color: #ecae20;
}

.modal-title {
    font-size: 1.6rem;
    font-weight: 600;
    margin-bottom: 1rem;
    color: white;
}

.modal-subtitle {
    font-size: 1rem;
    margin-bottom: 2rem;
    color: rgba(255, 255, 255, 0.8);
    line-height: 1.5;
}

.verification-code-container {
    margin: 2rem 0;
    background-color: rgba(255, 255, 255, 0.1);
    border-radius: 12px;
    padding: 1.5rem;
    border: 2px dashed rgba(236, 174, 32, 0.5);
}

.verification-code-input {
    width: 100%;
    text-align: center;
    font-size: 2rem;
    font-weight: 700;
    letter-spacing: 0.5rem;
    padding: 1rem;
    border: 2px solid #cccccc;
    border-radius: 10px;
    background-color: rgba(255, 255, 255, 0.9);
    color: rgb(49, 47, 130);
    transition: all 0.3s ease;
    box-sizing: border-box;
}

.verification-code-input:focus {
    outline: none;
    border-color: #ecae20;
    box-shadow: 0 0 0 3px rgba(236, 174, 32, 0.3);
    transform: translateY(-2px);
}

.modal-buttons {
    display: flex;
    gap: 1rem;
    margin-top: 2rem;
    flex-wrap: wrap;
}

.modal-button {
    flex: 1;
    min-width: 120px;
    padding: 12px 16px;
    border-radius: 10px;
    font-size: 1rem;
    font-weight: 600;
    border: none;
    cursor: pointer;
    transition: all 0.3s ease;
    box-sizing: border-box;
}

.btn-primary {
    background-color: #ecae20;
    color: rgb(49, 47, 130);
}

.btn-primary:hover {
    background-color: white;
    transform: translateY(-2px);
    box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.15);
}

.btn-secondary {
    background-color: rgba(255, 255, 255, 0.2);
    color: white;
    border: 1px solid rgba(255, 255, 255, 0.3);
}

.btn-secondary:hover {
    background-color: rgba(255, 255, 255, 0.3);
    transform: translateY(-2px);
}

.btn-tertiary {
    background-color: transparent;
    color: #ecae20;
    border: 1px solid #ecae20;
}

.btn-tertiary:hover {
    background-color: #ecae20;
    color: rgb(49, 47, 130);
    transform: translateY(-2px);
}

.modal-button:disabled {
    background-color: #cccccc;
    color: #666666;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
}

.timer-text {
    font-size: 0.9rem;
    color: rgba(255, 255, 255, 0.7);
    margin-top: 1rem;
    font-style: italic;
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

.hidden {
    display: none !important;
}

@media (max-width: 600px) {
    .modal-content {
        padding: 2rem 1.5rem;
        margin: 1rem;
        width: calc(100% - 2rem);
    }
    
    .modal-buttons {
        flex-direction: column;
    }
    
    .verification-code-input {
        font-size: 1.5rem;
        letter-spacing: 0.3rem;
    }
}
`;

interface EmailResponse {
    success: boolean;
    message?: string;
    debugCode?: string;
}

interface VerifyResponse {
    success: boolean;
    message?: string;
    verified?: boolean;
    email?: string;
    name?: string;
}

interface ResendResponse {
    success: boolean;
    message?: string;
    debugCode?: string;
}

/// <reference types="vite/client" />

export class RegisterPageComponent extends HTMLElement {
    private _registerService: RegisterService = new RegisterService();
    private _formElement: HTMLFormElement | null = null;
    private _modalOverlay: HTMLElement | null = null;
    private _verificationTimer: NodeJS.Timeout | null = null;
    private _pendingUserData: User | null = null;
    private emailVerificationComponent: EmailVerificationComponent | null = null;

    public connectedCallback(): void {
        this.attachShadow({ mode: "open" });

        if (!this.shadowRoot) {
            return;
        }
        this.setupEmailVerificationComponent();

        this.render();
    }

    public disconnectedCallback(): void {
        if (this._verificationTimer) {
            clearInterval(this._verificationTimer);
        }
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

            <!-- Email Verification Modal -->
            <div class="modal-overlay" id="verification-modal">
                <div class="modal-content">
                    <h2 class="modal-title">🌟 Email Verification</h2>
                    <p class="modal-subtitle">
                        We've sent a 4-digit verification code to your email address. 
                        Please enter the code below to complete your registration.
                    </p>
                    
                    <div class="verification-code-container">
                        <input 
                            type="text" 
                            id="verification-code" 
                            class="verification-code-input" 
                            placeholder="0000"
                            maxlength="4"
                            pattern="[0-9]{4}"
                        />
                    </div>
                    
                    <div class="modal-buttons">
                        <button class="modal-button btn-primary" id="verify-code-btn">
                            Verify Code
                        </button>
                        <button class="modal-button btn-secondary" id="resend-code-btn">
                            Resend Code
                        </button>
                        <button class="modal-button btn-tertiary" id="cancel-verification-btn">
                            Cancel
                        </button>
                    </div>
                    
                    <div class="timer-text" id="timer-text"></div>
                </div>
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
        this._modalOverlay = this.shadowRoot.querySelector("#verification-modal");

        if (this._formElement) {
            this._formElement.addEventListener("submit", this.handleRegister.bind(this));
        }

        this.setupModalEventListeners();
    }

    private setupModalEventListeners(): void {
        if (!this.shadowRoot) return;

        const verifyBtn: Element | null = this.shadowRoot.querySelector("#verify-code-btn");
        const resendBtn: Element | null = this.shadowRoot.querySelector("#resend-code-btn");
        const cancelBtn: Element | null = this.shadowRoot.querySelector("#cancel-verification-btn");
        const codeInput: HTMLInputElement = this.shadowRoot.querySelector("#verification-code") as HTMLInputElement;

        verifyBtn?.addEventListener("click", this.handleVerifyCode.bind(this));
        resendBtn?.addEventListener("click", this.handleResendCode.bind(this));
        cancelBtn?.addEventListener("click", this.closeModal.bind(this));

        // Auto-format code input (only numbers)
        codeInput.addEventListener("input", e => {
            const target: HTMLInputElement = e.target as HTMLInputElement;
            target.value = target.value.replace(/[^0-9]/g, "");
        });

        // Submit on Enter
        codeInput.addEventListener("keypress", e => {
            if (e.key === "Enter") {
                void this.handleVerifyCode();
            }
        });

        // Close modal when clicking overlay
        this._modalOverlay?.addEventListener("click", e => {
            if (e.target === this._modalOverlay) {
                this.closeModal();
            }
        });
    }

    private setupEmailVerificationComponent(): void {
        // Try to find the email verification component, but it might not exist yet
        // The component will be looked up again when needed if not found here
        setTimeout(() => {
            this.emailVerificationComponent = document.querySelector("email-verification") as EmailVerificationComponent;
        }, 500); // Longer timeout
    }

    private async handleRegister(event: Event): Promise<void> {
        event.preventDefault();

        if (!this._formElement) {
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

        // Check existing user
        try {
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
        }
        catch (error) {
            console.error("Error checking existing user:", error);
            errors.push("Unable to verify user information. Please try again.");
        }

        // Display user check errors
        errorList.innerHTML = "";
        successMessage.style.display = "none";

        if (errors.length > 0) {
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

        // Disable submit button during email sending
        submitBtn.disabled = true;
        submitBtn.innerHTML = "<span class=\"loading-spinner\"></span>Sending verification email...";

        const API_URL: string = import.meta.env.VITE_API_URL || "http://localhost:3001";

        try {
            // Send verification email - FIXED: Added missing slash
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

            // Check if response is ok before parsing JSON
            if (!emailResponse.ok) {
                const errorText: string = await emailResponse.text();
                throw new Error(`Server error: ${emailResponse.status} ${emailResponse.statusText} - ${errorText}`);
            }

            // Check if response has content before parsing JSON
            const contentType: string | null = emailResponse.headers.get("content-type");
            if (!contentType || !contentType.includes("application/json")) {
                throw new Error("Server did not return valid JSON response");
            }

            const jsonResponse: unknown = await emailResponse.json();
            const emailResult: EmailResponse = jsonResponse as EmailResponse;

            if (emailResult.success) {
                // Store user data for later registration
                this._pendingUserData = {
                    username: username,
                    email: email,
                    password: password,
                };

                // Show success message and open modal
                successMessage.textContent = "Verification email sent! Please check your inbox.";
                successMessage.style.display = "block";

                // Open the verification modal
                this.openModal();

                // Log debug code if available (development mode)
                if (emailResult.debugCode) {
                    console.log("Debug verification code:", emailResult.debugCode);
                }

                if (this.emailVerificationComponent) {
                    this.emailVerificationComponent.show({
                        email: email,
                        username: username,
                        onSuccess: () => {
                            void this.completeRegistration();
                        },
                        onCancel: () => {
                            console.log("Email verification cancelled");
                        },
                        onError: (error: string) => {
                            console.error("Verification error:", error);
                        },
                    });
                }
                else {
                    // Fallback: probeer het element direct te vinden
                    const emailVerificationElement: Element | null = document.querySelector("email-verification");
                    if (emailVerificationElement instanceof EmailVerificationComponent) {
                        emailVerificationElement.show({
                            email: email,
                            username: username,
                            onSuccess: () => {
                                void this.completeRegistration();
                            },
                            onCancel: () => {
                                console.log("Email verification cancelled");
                            },
                            onError: (error: string) => {
                                console.error("Verification error:", error);
                            },
                        });
                    }
                    else {
                        console.error("EmailVerificationComponent still not found");
                    }
                }
            }
            else {
                throw new Error(emailResult.message || "Failed to send verification email");
            }
        }
        catch (error) {
            console.error("Error sending verification email:", error);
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
        if (!this._pendingUserData) return;

        try {
            // Hier roep je je bestaande registratie service aan
            await this._registerService.createUser(this._pendingUserData);

            // Redirect naar login of dashboard
            window.location.href = "/login.html";
        }
        catch (error) {
            console.error("Registration completion failed:", error);
        }
    }

    private async handleVerifyCode(): Promise<void> {
        if (!this.shadowRoot || !this._pendingUserData) return;

        const codeInput: HTMLInputElement = this.shadowRoot.querySelector("#verification-code") as HTMLInputElement;
        const verifyBtn: HTMLButtonElement = this.shadowRoot.querySelector("#verify-code-btn") as HTMLButtonElement;
        const code: string = codeInput.value.trim();

        if (code.length !== 4) {
            alert("Please enter a valid 4-digit code.");
            return;
        }

        verifyBtn.disabled = true;
        verifyBtn.innerHTML = "<span class=\"loading-spinner\"></span>Verifying...";

        const API_URL: string = import.meta.env.VITE_API_URL || "http://localhost:3001";

        try {
            // Verify the code - FIXED URL
            const verifyResponse: Response = await fetch(`${API_URL}/verify-email-code`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                credentials: "include",
                body: JSON.stringify({
                    email: this._pendingUserData.email,
                    code: code,
                }),
            });

            if (!verifyResponse.ok) {
                const errorText: string = await verifyResponse.text();
                throw new Error(`Server error: ${verifyResponse.status} ${verifyResponse.statusText} - ${errorText}`);
            }

            const jsonResponse: unknown = await verifyResponse.json();
            const verifyResult: VerifyResponse = jsonResponse as VerifyResponse;

            if (verifyResult.success) {
                // Code is valid, now create the user
                try {
                    await this._registerService.createUser(this._pendingUserData);

                    // Show success and redirect
                    alert("Registration successful! Redirecting to login page...");
                    window.location.href = "/login";
                }
                catch (createError) {
                    console.error("Error creating user:", createError);
                    alert("Verification successful but failed to create account. Please try again or contact support.");
                }
            }
            else {
                alert(verifyResult.message || "Invalid verification code. Please try again.");
                codeInput.focus();
            }
        }
        catch (error) {
            console.error("Error verifying code:", error);
            if (error instanceof Error) {
                if (error.message.includes("404")) {
                    alert("Verification code not found. Please request a new code.");
                }
                else if (error.message.includes("410")) {
                    alert("Verification code has expired. Please request a new code.");
                }
                else if (error.message.includes("401")) {
                    alert("Invalid verification code. Please check and try again.");
                }
                else {
                    alert(`Verification failed: ${error.message}`);
                }
            }
            else {
                alert("Verification failed. Please try again.");
            }
            codeInput.focus();
        }
        finally {
            verifyBtn.disabled = false;
            verifyBtn.textContent = "Verify Code";
        }
    }

    private async handleResendCode(): Promise<void> {
        if (!this.shadowRoot || !this._pendingUserData) return;

        const resendBtn: HTMLButtonElement = this.shadowRoot.querySelector("#resend-code-btn") as HTMLButtonElement;

        resendBtn.disabled = true;
        resendBtn.innerHTML = "<span class=\"loading-spinner\"></span>Resending...";

        try {
            // FIXED URL
            const API_URL: string = import.meta.env.VITE_API_URL || "http://localhost:3001";
            const resendResponse: Response = await fetch(`${API_URL}/send-verification-email`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                credentials: "include",
                body: JSON.stringify({
                    toEmail: this._pendingUserData.email,
                    toName: this._pendingUserData.username,
                }),
            });

            if (!resendResponse.ok) {
                const errorText: string = await resendResponse.text();
                throw new Error(`Server error: ${resendResponse.status} ${resendResponse.statusText} - ${errorText}`);
            }

            const jsonResponse: unknown = await resendResponse.json();
            const resendResult: ResendResponse = jsonResponse as ResendResponse;

            if (resendResult.success) {
                alert("Verification code has been resent to your email!");

                // Log debug code if available (development mode)
                if (resendResult.debugCode) {
                    console.log("Debug verification code:", resendResult.debugCode);
                }

                this.startTimer(); // Restart timer

                // Clear and focus input
                const codeInput: HTMLInputElement = this.shadowRoot.querySelector("#verification-code") as HTMLInputElement;
                codeInput.value = "";
                codeInput.focus();
            }
            else {
                alert(resendResult.message || "Failed to resend verification code.");
            }
        }
        catch (error) {
            console.error("Error resending code:", error);
            if (error instanceof Error) {
                if (error.message.includes("404")) {
                    alert("No active verification found. Please start registration again.");
                    this.closeModal();
                }
                else {
                    alert(`Failed to resend code: ${error.message}`);
                }
            }
            else {
                alert("Failed to resend verification code. Please try again.");
            }
        }
        finally {
            resendBtn.disabled = false;
            resendBtn.textContent = "Resend Code";
        }
    }

    private openModal(): void {
        if (this._modalOverlay) {
            this._modalOverlay.style.display = "block";
            // Focus on code input
            setTimeout(() => {
                const codeInput: HTMLInputElement = this.shadowRoot?.querySelector("#verification-code") as HTMLInputElement;
                codeInput.focus();
            }, 100);
        }
    }

    private closeModal(): void {
        if (this._modalOverlay) {
            this._modalOverlay.style.display = "none";
            this._pendingUserData = null;

            if (this._verificationTimer) {
                clearInterval(this._verificationTimer);
                this._verificationTimer = null;
            }

            // Clear the code input
            const codeInput: HTMLInputElement = this.shadowRoot?.querySelector("#verification-code") as HTMLInputElement;
            codeInput.value = "";
        }
    }

    private startTimer(): void {
        if (!this.shadowRoot) return;

        if (this._verificationTimer) {
            clearInterval(this._verificationTimer);
        }

        const timerText: HTMLElement = this.shadowRoot.querySelector("#timer-text") as HTMLElement;
        let timeLeft: number = 600; // 10 minutes in seconds

        this._verificationTimer = setInterval(() => {
            const minutes: number = Math.floor(timeLeft / 60);
            const seconds: number = timeLeft % 60;

            timerText.textContent = `Code expires in ${minutes}:${seconds.toString().padStart(2, "0")}`;

            timeLeft--;

            if (timeLeft < 0) {
                if (this._verificationTimer) {
                    clearInterval(this._verificationTimer);
                    this._verificationTimer = null;
                }
                timerText.textContent = "Verification code has expired. Please request a new one.";

                // Disable verify button when expired
                const verifyBtn: HTMLButtonElement = this.shadowRoot?.querySelector("#verify-code-btn") as HTMLButtonElement;
                verifyBtn.disabled = true;
                verifyBtn.textContent = "Code Expired";
            }
        }, 1000);
    }
}

window.customElements.define("register-page", RegisterPageComponent);
