import { EmailVerificationComponent } from "@web/components/EmailVerificationComponent";

class EmailVerificationPage {
    private emailVerificationComponent: EmailVerificationComponent | null = null;

    public constructor() {
        this.init();
    }

    private init(): void {
        // Wait for DOM to be ready
        if (document.readyState === "loading") {
            document.addEventListener("DOMContentLoaded", () => this.setupPage());
        }
        else {
            this.setupPage();
        }
    }

    private setupPage(): void {
        // The element should exist in the DOM before this code runs
        this.emailVerificationComponent = document.querySelector("email-verification") as EmailVerificationComponent;

        // Get email and username from URL parameters or localStorage
        const urlParams: URLSearchParams = new URLSearchParams(window.location.search);
        const email: string | null = urlParams.get("email") || localStorage.getItem("registrationEmail");
        const username: string | null = urlParams.get("username") || localStorage.getItem("registrationUsername");

        if (!email) {
            // Redirect to register if no email found
            window.location.href = "/register.html";
            return;
        }

        // Show the verification modal immediately
        this.emailVerificationComponent.show({
            email: email,
            username: username || "User",
            onSuccess: () => this.handleVerificationSuccess(),
            onCancel: () => this.handleVerificationCancel(),
            onError: (error: string) => this.handleVerificationError(error),
        });
    }

    private handleVerificationSuccess(): void {
        // Clear any stored registration data
        localStorage.removeItem("registrationEmail");
        localStorage.removeItem("registrationUsername");

        // Show success message or redirect to login/dashboard
        alert("Email verified successfully! You can now log in.");
        window.location.href = "/login.html";
    }

    private handleVerificationCancel(): void {
        // Redirect back to register page
        window.location.href = "/register.html";
    }

    private handleVerificationError(error: string): void {
        console.error("Verification error:", error);
        // Error is already handled by the component, just log it
    }
}

// Initialize the page
new EmailVerificationPage();
