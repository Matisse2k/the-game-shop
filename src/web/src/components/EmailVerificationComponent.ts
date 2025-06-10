import { css, html, htmlArray } from "@web/helpers/webComponents";

const styles: string = css`
/* Modal Overlay */
.modal-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.8);
    z-index: 1000;
    backdrop-filter: blur(6px);
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s ease;
}

.modal-overlay.show {
    opacity: 1;
    visibility: visible;
}

/* Modal Content */
.modal-content {
    background: linear-gradient(135deg, rgb(49, 47, 130) 0%, rgb(42, 37, 120) 100%);
    color: white;
    padding: 2.5rem;
    border-radius: 20px;
    box-shadow: 0px 20px 60px rgba(0, 0, 0, 0.4);
    width: 90%;
    max-width: 500px;
    text-align: center;
    position: relative;
    overflow: hidden;
    box-sizing: border-box;
    transform: scale(0.8) translateY(50px);
    transition: all 0.3s ease;
}

.modal-overlay.show .modal-content {
    transform: scale(1) translateY(0);
}

/* Header Accent */
.modal-content::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 6px;
    background: linear-gradient(90deg, #ecae20 0%, #f4c430 50%, #ecae20 100%);
}

/* Star Pattern Background */
.modal-content::after {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="stars" x="0" y="0" width="25" height="25" patternUnits="userSpaceOnUse"><circle cx="12.5" cy="12.5" r="0.8" fill="rgba(236,174,32,0.1)"/><circle cx="6" cy="18" r="0.5" fill="rgba(255,255,255,0.05)"/><circle cx="19" cy="7" r="0.6" fill="rgba(236,174,32,0.08)"/></pattern></defs><rect width="100" height="100" fill="url(%23stars)"/></svg>');
    opacity: 0.6;
    pointer-events: none;
}

/* Content */
.modal-header {
    position: relative;
    z-index: 1;
    margin-bottom: 1.5rem;
}

.modal-title {
    font-size: 1.8rem;
    font-weight: 700;
    margin-bottom: 0.5rem;
    color: white;
    text-shadow: 0 2px 4px rgba(0,0,0,0.3);
}

.modal-subtitle {
    font-size: 1rem;
    margin-bottom: 0;
    color: rgba(255, 255, 255, 0.85);
    line-height: 1.6;
    font-weight: 400;
}

.modal-body {
    position: relative;
    z-index: 1;
    margin: 2rem 0;
}

/* Verification Code Container */
.verification-container {
    background: rgba(255, 255, 255, 0.1);
    border-radius: 16px;
    padding: 2rem 1.5rem;
    border: 2px dashed rgba(236, 174, 32, 0.4);
    margin: 1.5rem 0;
    backdrop-filter: blur(10px);
    box-shadow: inset 0 2px 10px rgba(0, 0, 0, 0.1);
}

.code-label {
    font-size: 0.95rem;
    color: rgba(255, 255, 255, 0.9);
    margin-bottom: 1rem;
    font-weight: 500;
}

.verification-input {
    width: 100%;
    text-align: center;
    font-size: 2.2rem;
    font-weight: 800;
    letter-spacing: 1rem;
    padding: 1.2rem 1rem;
    border: 3px solid rgba(255, 255, 255, 0.2);
    border-radius: 12px;
    background: rgba(255, 255, 255, 0.95);
    color: rgb(49, 47, 130);
    transition: all 0.3s ease;
    box-sizing: border-box;
    font-family: 'Courier New', monospace;
}

.verification-input:focus {
    outline: none;
    border-color: #ecae20;
    box-shadow: 0 0 0 4px rgba(236, 174, 32, 0.2), 0 8px 20px rgba(0, 0, 0, 0.1);
    transform: translateY(-3px);
    background: rgba(255, 255, 255, 1);
}

.verification-input::placeholder {
    color: rgba(49, 47, 130, 0.4);
    font-weight: 600;
}

/* Timer Display */
.timer-container {
    margin: 1.5rem 0;
    padding: 0.8rem;
    background: rgba(236, 174, 32, 0.1);
    border-radius: 10px;
    border: 1px solid rgba(236, 174, 32, 0.2);
}

.timer-text {
    font-size: 0.9rem;
    color: rgba(255, 255, 255, 0.8);
    font-weight: 500;
    margin: 0;
}

.timer-expired {
    color: #ff6b6b;
    font-weight: 600;
}

/* Button Container */
.button-container {
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    gap: 1rem;
    margin-top: 2rem;
}

.btn {
    padding: 1rem 1.5rem;
    border-radius: 12px;
    font-size: 1rem;
    font-weight: 600;
    border: none;
    cursor: pointer;
    transition: all 0.3s ease;
    box-sizing: border-box;
    position: relative;
    overflow: hidden;
    text-transform: uppercase;
    letter-spacing: 0.5px;
}

.btn::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
    transition: left 0.5s;
}

.btn:hover::before {
    left: 100%;
}

.btn-primary {
    background: linear-gradient(135deg, #ecae20 0%, #f4c430 100%);
    color: rgb(49, 47, 130);
    box-shadow: 0 4px 15px rgba(236, 174, 32, 0.3);
}

.btn-primary:hover {
    background: linear-gradient(135deg, #f4c430 0%, #ecae20 100%);
    transform: translateY(-3px);
    box-shadow: 0 8px 25px rgba(236, 174, 32, 0.4);
}

.btn-secondary {
    background: rgba(255, 255, 255, 0.1);
    color: white;
    border: 2px solid rgba(255, 255, 255, 0.2);
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

.btn-secondary:hover {
    background: rgba(255, 255, 255, 0.2);
    border-color: rgba(255, 255, 255, 0.4);
    transform: translateY(-3px);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2);
}

.btn-tertiary {
    background: transparent;
    color: #ecae20;
    border: 2px solid #ecae20;
}

.btn-tertiary:hover {
    background: #ecae20;
    color: rgb(49, 47, 130);
    transform: translateY(-3px);
    box-shadow: 0 8px 25px rgba(236, 174, 32, 0.3);
}

.btn:disabled {
    background: rgba(150, 150, 150, 0.3) !important;
    color: rgba(255, 255, 255, 0.5) !important;
    cursor: not-allowed !important;
    transform: none !important;
    box-shadow: none !important;
    border-color: rgba(150, 150, 150, 0.3) !important;
}

.btn:disabled::before {
    display: none;
}

/* Loading Spinner */
.loading-spinner {
    display: inline-block;
    width: 18px;
    height: 18px;
    border: 2px solid rgba(255, 255, 255, 0.3);
    border-radius: 50%;
    border-top-color: currentColor;
    animation: spin 1s linear infinite;
    margin-right: 8px;
    vertical-align: middle;
}

@keyframes spin {
    to { transform: rotate(360deg); }
}

/* Success/Error Messages */
.message {
    padding: 1rem;
    border-radius: 10px;
    margin: 1rem 0;
    font-weight: 500;
    text-align: center;
}

.message-success {
    background: rgba(76, 175, 80, 0.2);
    border: 1px solid rgba(76, 175, 80, 0.4);
    color: #4CAF50;
}

.message-error {
    background: rgba(244, 67, 54, 0.2);
    border: 1px solid rgba(244, 67, 54, 0.4);
    color: #f44336;
}

/* Mobile Responsiveness */
@media (max-width: 600px) {
    .modal-content {
        padding: 2rem 1.5rem;
        margin: 1rem;
        width: calc(100% - 2rem);
        border-radius: 16px;
    }
    
    .verification-input {
        font-size: 1.8rem;
        letter-spacing: 0.8rem;
        padding: 1rem;
    }
    
    .button-container {
        gap: 0.8rem;
    }
    
    .btn {
        padding: 0.9rem 1.2rem;
        font-size: 0.9rem;
    }
}

/* Animation for code input success */
@keyframes codeSuccess {
    0% { transform: scale(1); }
    50% { transform: scale(1.05); }
    100% { transform: scale(1); }
}

.verification-input.success {
    animation: codeSuccess 0.3s ease;
    border-color: #4CAF50;
    box-shadow: 0 0 0 4px rgba(76, 175, 80, 0.2);
}

/* Hide component by default */
:host {
    display: none;
}

:host(.show) {
    display: block;
}
`;

interface EmailVerificationOptions {
    email: string;
    username: string;
    onSuccess?: () => void;
    onCancel?: () => void;
    onError?: (error: string) => void;
}

interface VerificationResponse {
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

export class EmailVerificationComponent extends HTMLElement {
    private _options: EmailVerificationOptions | null = null;
    private _timer: NodeJS.Timeout | null = null;
    private _timeLeft: number = 600; // 10 minutes
    private _isVerifying: boolean = false;
    private _isResending: boolean = false;

    public connectedCallback(): void {
        this.attachShadow({ mode: "open" });
        this.render();
    }

    public disconnectedCallback(): void {
        this.cleanup();
    }

    public show(options: EmailVerificationOptions): void {
        this._options = options;
        this.classList.add("show");
        this.startTimer();

        // Focus on input after animation
        setTimeout(() => {
            const input: HTMLInputElement = this.shadowRoot?.querySelector(".verification-input") as HTMLInputElement;
            input.focus();
        }, 300);
    }

    public hide(): void {
        this.classList.remove("show");
        this.cleanup();
        // ✅ FIXED: Don't reset _options here anymore
        // this._options = null; // Removed this line
    }

    // ✅ FIXED: Added new reset method
    public reset(): void {
        this._options = null;
    }

    private render(): void {
        if (!this.shadowRoot) return;

        const element: HTMLElement = html`
            <div class="modal-overlay" id="modal-overlay">
                <div class="modal-content">
                    <div class="modal-header">
                        <h2 class="modal-title">🌟 Email Verification</h2>
                        <p class="modal-subtitle">
                            We've sent a 4-digit verification code to your email address.<br>
                            Please enter the code below to complete your registration.
                        </p>
                    </div>
                    
                    <div class="modal-body">
                        <div class="verification-container">
                            <p class="code-label">Enter your verification code:</p>
                            <input 
                                type="text" 
                                class="verification-input" 
                                id="verification-code"
                                placeholder="0000"
                                maxlength="4"
                                autocomplete="off"
                                inputmode="numeric"
                                pattern="[0-9]{4}"
                            />
                        </div>
                        
                        <div class="timer-container">
                            <p class="timer-text" id="timer-text">Code expires in 10:00</p>
                        </div>
                        
                        <div id="message-container"></div>
                    </div>
                    
                    <div class="button-container">
                        <button class="btn btn-primary" id="verify-btn">
                            Verify Code
                        </button>
                        <button class="btn btn-secondary" id="resend-btn">
                            Resend Code
                        </button>
                        <button class="btn btn-tertiary" id="cancel-btn">
                            Cancel
                        </button>
                    </div>
                </div>
            </div>
        `;

        const elements: HTMLElement[] = htmlArray`
            <style>${styles}</style>
            ${element}
        `;

        this.shadowRoot.append(...elements);
        this.setupEventListeners();
    }

    private setupEventListeners(): void {
        if (!this.shadowRoot) return;

        const overlay: Element | null = this.shadowRoot.querySelector("#modal-overlay");
        const input: HTMLInputElement = this.shadowRoot.querySelector("#verification-code") as HTMLInputElement;
        const verifyBtn: HTMLButtonElement = this.shadowRoot.querySelector("#verify-btn") as HTMLButtonElement;
        const resendBtn: HTMLButtonElement = this.shadowRoot.querySelector("#resend-btn") as HTMLButtonElement;
        const cancelBtn: HTMLButtonElement = this.shadowRoot.querySelector("#cancel-btn") as HTMLButtonElement;

        // Show modal when component becomes visible
        setTimeout(() => {
            overlay?.classList.add("show");
        }, 50);

        // Input formatting and validation
        input.addEventListener("input", e => {
            const target: HTMLInputElement = e.target as HTMLInputElement;
            const value: string = target.value.replace(/[^0-9]/g, "");
            target.value = value;

            // Auto-verify when 4 digits are entered
            if (value.length === 4) {
                setTimeout(() => void this.handleVerify(), 100);
            }
        });

        // Enter key to verify
        input.addEventListener("keypress", e => {
            if (e.key === "Enter") {
                void this.handleVerify();
            }
        });

        // Button event listeners
        verifyBtn.addEventListener("click", () => void this.handleVerify());
        resendBtn.addEventListener("click", () => void this.handleResend());
        cancelBtn.addEventListener("click", () => this.handleCancel());

        // Close on overlay click
        overlay?.addEventListener("click", e => {
            if (e.target === overlay) {
                this.handleCancel();
            }
        });

        // Escape key to close
        document.addEventListener("keydown", e => {
            if (e.key === "Escape" && this.classList.contains("show")) {
                this.handleCancel();
            }
        });
    }

    private async handleVerify(): Promise<void> {
        if (!this.shadowRoot || !this._options || this._isVerifying) return;

        const input: HTMLInputElement = this.shadowRoot.querySelector("#verification-code") as HTMLInputElement;
        const verifyBtn: HTMLButtonElement = this.shadowRoot.querySelector("#verify-btn") as HTMLButtonElement;
        const code: string = input.value.trim();

        if (code.length !== 4) {
            this.showMessage("Please enter a valid 4-digit code.", "error");
            input.focus();
            return;
        }

        this._isVerifying = true;
        verifyBtn.disabled = true;
        verifyBtn.innerHTML = "<span class=\"loading-spinner\"></span>Verifying...";

        try {
            const API_URL: string = import.meta.env.VITE_API_URL || "http://localhost:3001";

            const response: Response = await fetch(`${API_URL}/verify-email-code`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                credentials: "include",
                body: JSON.stringify({
                    email: this._options.email,
                    code: code,
                }),
            });

            if (!response.ok) {
                throw new Error(`Server error: ${response.status}`);
            }

            const result: VerificationResponse = await response.json() as VerificationResponse;

            if (result.success) {
                // Show success animation
                input.classList.add("success");
                this.showMessage("✅ Code verified successfully!", "success");

                // Update button to show completion
                verifyBtn.innerHTML = "✅ Verified!";
                verifyBtn.style.background = "#4CAF50";

                // ✅ FIXED: Call success callback BEFORE hide and reset
                setTimeout(() => {
                    console.log("🎉 Calling onSuccess callback...");
                    this._options?.onSuccess?.(); // Call callback first
                    this.hide();
                    this.reset(); // Reset after callback
                }, 800);

                console.log("Verification successful, user creation and redirect handled in onSuccess callback.");
            }
            else {
                throw new Error(result.message || "Invalid verification code");
            }
        }
        catch (error) {
            console.error("Verification error:", error);

            let errorMessage: string = "Verification failed. Please try again.";
            if (error instanceof Error) {
                if (error.message.includes("404")) {
                    errorMessage = "Verification code not found. Please request a new code.";
                }
                else if (error.message.includes("410")) {
                    errorMessage = "Verification code has expired. Please request a new code.";
                }
                else if (error.message.includes("401")) {
                    errorMessage = "Invalid verification code. Please check and try again.";
                }
                else if (error.message.includes("Server error")) {
                    errorMessage = "Server error. Please try again later.";
                }
                else {
                    errorMessage = error.message;
                }
            }

            this.showMessage(errorMessage, "error");
            this._options.onError?.(errorMessage);
            input.focus();
            input.select();
        }
        finally {
            this._isVerifying = false;
            if (!verifyBtn.innerHTML.includes("✅")) {
                verifyBtn.disabled = false;
                verifyBtn.textContent = "Verify Code";
            }
        }
    }

    private async handleResend(): Promise<void> {
        if (!this.shadowRoot || !this._options || this._isResending) return;

        const resendBtn: HTMLButtonElement = this.shadowRoot.querySelector("#resend-btn") as HTMLButtonElement;

        this._isResending = true;
        resendBtn.disabled = true;
        resendBtn.innerHTML = "<span class=\"loading-spinner\"></span>Sending...";

        try {
            const API_URL: string = import.meta.env.VITE_API_URL || "http://localhost:3001";

            const response: Response = await fetch(`${API_URL}/resend-verification-code`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                credentials: "include",
                body: JSON.stringify({
                    email: this._options.email,
                    username: this._options.username,
                }),
            });

            if (!response.ok) {
                throw new Error(`Server error: ${response.status}`);
            }

            const result: ResendResponse = await response.json() as ResendResponse;

            if (result.success) {
                this.showMessage("✅ New verification code sent!", "success");
                this.startTimer(); // Reset the timer
            }
            else {
                throw new Error(result.message || "Failed to resend verification code");
            }
        }
        catch (error) {
            console.error("Resend error:", error);

            let errorMessage: string = "Failed to resend verification code. Please try again.";
            if (error instanceof Error) {
                if (error.message.includes("429")) {
                    errorMessage = "Too many requests. Please wait before requesting a new code.";
                }
                else if (error.message.includes("Server error")) {
                    errorMessage = "Server error. Please try again later.";
                }
                else {
                    errorMessage = error.message;
                }
            }

            this.showMessage(errorMessage, "error");
            this._options.onError?.(errorMessage);
        }
        finally {
            this._isResending = false;
            resendBtn.disabled = false;
            resendBtn.textContent = "Resend Code";
        }
    }

    // ✅ FIXED: Modified handleCancel to call callback before hide/reset
    private handleCancel(): void {
        this._options?.onCancel?.(); // Call callback first
        this.hide();
        this.reset(); // Reset after callback
    }

    private startTimer(): void {
        if (this._timer) {
            clearInterval(this._timer);
        }

        this._timeLeft = 600; // 10 minutes
        this.updateTimerDisplay();

        this._timer = setInterval(() => {
            this._timeLeft--;
            this.updateTimerDisplay();

            if (this._timeLeft <= 0) {
                this.handleTimerExpired();
            }
        }, 1000);
    }

    private updateTimerDisplay(): void {
        if (!this.shadowRoot) return;

        const timerText: HTMLElement = this.shadowRoot.querySelector("#timer-text") as HTMLElement;
        const minutes: number = Math.floor(this._timeLeft / 60);
        const seconds: number = this._timeLeft % 60;

        if (this._timeLeft > 0) {
            timerText.textContent = `Code expires in ${minutes}:${seconds.toString().padStart(2, "0")}`;
            timerText.classList.remove("timer-expired");
        }
        else {
            timerText.textContent = "Verification code has expired";
            timerText.classList.add("timer-expired");
        }
    }

    private handleTimerExpired(): void {
        if (this._timer) {
            clearInterval(this._timer);
            this._timer = null;
        }

        const verifyBtn: HTMLButtonElement = this.shadowRoot?.querySelector("#verify-btn") as HTMLButtonElement;
        verifyBtn.disabled = true;
        verifyBtn.textContent = "Code Expired";

        this.showMessage("⏰ Code has expired. Please request a new one.", "error");
    }

    private showMessage(message: string, type: "success" | "error"): void {
        if (!this.shadowRoot) return;

        const container: HTMLElement = this.shadowRoot.querySelector("#message-container") as HTMLElement;
        container.innerHTML = `
            <div class="message message-${type}">
                ${message}
            </div>
        `;

        // Auto-hide success messages
        if (type === "success") {
            setTimeout(() => {
                container.innerHTML = "";
            }, 3000);
        }
    }

    private cleanup(): void {
        if (this._timer) {
            clearInterval(this._timer);
            this._timer = null;
        }
        this._timeLeft = 600;
        this._isVerifying = false;
        this._isResending = false;
    }
}

// Register the custom element
window.customElements.define("email-verification", EmailVerificationComponent);
