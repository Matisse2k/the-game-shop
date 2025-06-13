import { LoggedInUser, User } from "@shared/types";
import { ProfileService } from "@web/services/ProfileService";

class ProfileComponent extends HTMLElement {
    private profileService: ProfileService = new ProfileService();
    private currentUser: LoggedInUser | null = null;
    private isEditing: boolean = false;

    public connectedCallback(): void {
        this.attachShadow({ mode: "open" });
        this.render();
        void this.loadCurrentUserProfile();
    }

    private async loadCurrentUserProfile(): Promise<void> {
        try {
            this.setLoading(true);

            const userProfile: LoggedInUser | undefined = await this.profileService.getCurrentUserProfile();
            this.currentUser = userProfile || null;
            this.updateProfileDisplay();
        }
        catch (error: unknown) {
            // More detailed error handling based on your backend responses
            if (error instanceof Error) {
                if (error.message.includes("404") || error.message.includes("Profile not found")) {
                    this.showError("Profile not found. Please make sure you're logged in and the API server is running.");
                }
                else if (error.message.includes("401") || error.message.includes("Not authenticated")) {
                    this.showError("Not authenticated. Please log in first.");
                    // Optionally redirect to login page
                    // window.location.href = "/login";
                }
                else if (error.message.includes("Network error") || error.message.includes("fetch")) {
                    this.showError("Network error. Please check if the API server is running.");
                }
                else if (error.message.includes("Server error") || error.message.includes("500")) {
                    this.showError("Server error. Please try again later.");
                }
                else {
                    this.showError(`Failed to load profile: ${error.message}`);
                }
            }
            else {
                this.showError("Failed to load profile. Please try again.");
            }

            // Show debug info in development
        }
        finally {
            this.setLoading(false);
        }
    }

    private setLoading(loading: boolean): void {
        const loadingElement: Element | null | undefined = this.shadowRoot?.querySelector(".loading-spinner");
        const contentElement: Element | null | undefined = this.shadowRoot?.querySelector(".profile-content");

        if (loadingElement && contentElement) {
            if (loading) {
                loadingElement.classList.remove("hidden");
                contentElement.classList.add("hidden");
            }
            else {
                loadingElement.classList.add("hidden");
                contentElement.classList.remove("hidden");
            }
        }
    }

    private updateProfileDisplay(): void {
        if (!this.currentUser || !this.shadowRoot) return;

        const usernameDisplay: HTMLElement = this.shadowRoot.getElementById("username-display") as HTMLElement;
        const emailDisplay: HTMLElement = this.shadowRoot.getElementById("email-display") as HTMLElement;
        const userIdDisplay: HTMLElement = this.shadowRoot.getElementById("user-id-display") as HTMLElement;

        const usernameInput: HTMLInputElement = this.shadowRoot.getElementById("username-input") as HTMLInputElement;
        const emailInput: HTMLInputElement = this.shadowRoot.getElementById("email-input") as HTMLInputElement;

        // Update avatar with first letter of username
        const avatarElement: HTMLElement | null = this.shadowRoot.getElementById("avatar-placeholder");
        if (avatarElement) {
            avatarElement.textContent = this.currentUser.username.charAt(0).toUpperCase();
        }

        usernameDisplay.textContent = this.currentUser.username;
        emailDisplay.textContent = this.currentUser.email;
        userIdDisplay.textContent = `#${String(this.currentUser.id)}`;

        usernameInput.value = this.currentUser.username;
        emailInput.value = this.currentUser.email;
    }

    private toggleEditMode(): void {
        this.isEditing = !this.isEditing;
        this.updateEditMode();
    }

    private updateEditMode(): void {
        if (!this.shadowRoot) return;

        const displayMode: Element | null = this.shadowRoot.querySelector(".display-mode");
        const editMode: Element | null = this.shadowRoot.querySelector(".edit-mode");
        const editButton: Element | null = this.shadowRoot.querySelector(".edit-button");
        const cancelButton: Element | null = this.shadowRoot.querySelector(".cancel-button");

        if (displayMode && editMode && editButton && cancelButton) {
            if (this.isEditing) {
                displayMode.classList.add("hidden");
                editMode.classList.remove("hidden");
                editButton.classList.add("hidden");
                cancelButton.classList.remove("hidden");
            }
            else {
                displayMode.classList.remove("hidden");
                editMode.classList.add("hidden");
                editButton.classList.remove("hidden");
                cancelButton.classList.add("hidden");
            }
        }
    }

    private isValidEmail(email: string): boolean {
        const emailRegex: RegExp = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    private showError(message: string): void {
        this.showMessage(message, "error");
    }

    private showSuccess(message: string): void {
        this.showMessage(message, "success");
    }

    private showInfo(message: string): void {
        this.showMessage(message, "info");
    }

    private showMessage(message: string, type: "error" | "success" | "info"): void {
        if (!this.shadowRoot) return;

        const messageContainer: HTMLElement = this.shadowRoot.querySelector(".message-container") as HTMLElement;

        // Create message element
        const messageElement: HTMLDivElement = document.createElement("div");
        messageElement.className = `message message-${type}`;
        messageElement.textContent = message;

        // Clear previous messages of the same type
        const previousMessages: NodeListOf<Element> = messageContainer.querySelectorAll(`.message-${type}`);
        previousMessages.forEach(elem => elem.remove());

        // Add the new message
        messageContainer.appendChild(messageElement);

        // Auto-hide success and info messages after 3 seconds
        if (type === "success" || type === "info") {
            setTimeout(() => {
                messageElement.remove();
            }, 3000);
        }
    }

    private clearMessages(): void {
        if (!this.shadowRoot) return;
        const messageContainer: HTMLElement = this.shadowRoot.querySelector(".message-container") as HTMLElement;
        messageContainer.innerHTML = "";
    }

    private attachEventListeners(): void {
        if (!this.shadowRoot) return;

        // Edit button
        const editButton: Element | null = this.shadowRoot.querySelector(".edit-button");
        editButton?.addEventListener("click", () => this.toggleEditMode());

        // Cancel button
        const cancelButton: Element | null = this.shadowRoot.querySelector(".cancel-button");
        cancelButton?.addEventListener("click", () => this.cancelEdit());

        // Save button
        const saveButton: Element | null = this.shadowRoot.querySelector(".save-button");
        saveButton?.addEventListener("click", () => void this.saveProfile());

        // Form submission
        const profileForm: HTMLFormElement = this.shadowRoot.querySelector("#profile-form") as HTMLFormElement;
        profileForm.addEventListener("submit", e => {
            e.preventDefault();
            void this.saveProfile();
        });

        // Input validation
        const usernameInput: HTMLInputElement = this.shadowRoot.getElementById("username-input") as HTMLInputElement;
        const emailInput: HTMLInputElement = this.shadowRoot.getElementById("email-input") as HTMLInputElement;

        usernameInput.addEventListener("input", () => this.clearMessages());
        emailInput.addEventListener("input", () => this.clearMessages());
    }

    private render(): void {
        if (!this.shadowRoot) return;

        const style: string = `
            * {
                box-sizing: border-box;
                margin: 0;
                padding: 0;
                font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            }

            .container {
                max-width: 600px;
                margin: 2rem auto;
                padding: 20px;
            }

            .profile-header {
                text-align: center;
                margin-bottom: 2rem;
            }

            .profile-title {
                font-size: 2rem;
                font-weight: 600;
                color:rgb(255, 255, 255);
                margin-bottom: 0.5rem;
                position: relative;
                padding-bottom: 0.5rem;
            }

            .profile-title::after {
                content: '';
                position: absolute;
                bottom: 0;
                left: 50%;
                transform: translateX(-50%);
                width: 60px;
                height: 3px;
                background-color: #ecae20;
            }

            .profile-subtitle {
                color: white;
                font-size: 1rem;
            }

            .profile-card {
                background: white;
                border-radius: 15px;
                padding: 2rem;
                box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
                transition: transform 0.3s ease, box-shadow 0.3s ease;
            }

            .profile-card:hover {
                transform: translateY(-2px);
                box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
            }

            .profile-avatar {
                width: 80px;
                height: 80px;
                border-radius: 50%;
                background: #373e98;
                margin: 0 auto 1.5rem;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 2rem;
                font-weight: bold;
                color: white;
            }

            .profile-content {
                display: flex;
                flex-direction: column;
                gap: 1.5rem;
            }

            .profile-field {
                display: flex;
                flex-direction: column;
                gap: 0.5rem;
            }

            .field-label {
                font-weight: 600;
                color: #373e98;
                font-size: 0.9rem;
                text-transform: uppercase;
                letter-spacing: 0.5px;
            }

            .field-value {
                font-size: 1.1rem;
                color: #333;
                padding: 0.75rem 0;
                border-bottom: 2px solid #f0f0f0;
            }

            .field-input {
                width: 100%;
                padding: 12px 16px;
                border: 2px solid #e0e0e0;
                border-radius: 8px;
                font-size: 1rem;
                transition: all 0.3s ease;
                background-color: #f9f9f9;
            }

            .field-input:focus {
                outline: none;
                border-color: #373e98;
                background-color: white;
                box-shadow: 0 0 0 3px rgba(55, 62, 152, 0.1);
            }

            .button-group {
                display: flex;
                gap: 1rem;
                justify-content: center;
                margin-top: 1.5rem;
            }

            .btn {
                padding: 12px 24px;
                border: none;
                border-radius: 8px;
                font-weight: 600;
                cursor: pointer;
                transition: all 0.3s ease;
                font-size: 1rem;
                min-width: 120px;
            }

            .btn:disabled {
                opacity: 0.6;
                cursor: not-allowed;
            }

            .btn-primary {
                background-color: #373e98;
                color: white;
            }

            .btn-primary:hover:not(:disabled) {
                background-color: #2a3075;
                transform: translateY(-2px);
                box-shadow: 0 4px 12px rgba(55, 62, 152, 0.3);
            }

            .btn-secondary {
                background-color: #ecae20;
                color: white;
            }

            .btn-secondary:hover:not(:disabled) {
                background-color: #d49a1c;
                transform: translateY(-2px);
                box-shadow: 0 4px 12px rgba(236, 174, 32, 0.3);
            }

            .btn-outline {
                background-color: transparent;
                border: 2px solid #373e98;
                color: #373e98;
            }

            .btn-outline:hover:not(:disabled) {
                background-color: #373e98;
                color: white;
                transform: translateY(-2px);
            }

            .hidden {
                display: none !important;
            }

            .loading-spinner {
                display: flex;
                justify-content: center;
                align-items: center;
                padding: 2rem;
            }

            .spinner {
                width: 40px;
                height: 40px;
                border: 4px solid #f3f3f3;
                border-top: 4px solid #373e98;
                border-radius: 50%;
                animation: spin 1s linear infinite;
            }

            @keyframes spin {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
            }

            .message-container {
                margin-bottom: 1rem;
            }

            .message {
                padding: 12px 16px;
                border-radius: 8px;
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 0.5rem;
                animation: slideIn 0.3s ease;
            }

            .message.error {
                background-color: #fee;
                color: #c33;
                border: 1px solid #fcc;
            }

            .message.success {
                background-color: #efe;
                color: #363;
                border: 1px solid #cfc;
            }

            .message.info {
                background-color: #e6f3ff;
                color: #0066cc;
                border: 1px solid #b3d9ff;
            }

            .message-close {
                background: none;
                border: none;
                font-size: 1.2rem;
                cursor: pointer;
                color: inherit;
                opacity: 0.7;
            }

            .message-close:hover {
                opacity: 1;
            }

            @keyframes slideIn {
                from {
                    opacity: 0;
                    transform: translateY(-10px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }

            .user-id {
                text-align: center;
                color: #666;
                font-size: 0.9rem;
                margin-top: 1rem;
                padding-top: 1rem;
                border-top: 1px solid #f0f0f0;
            }

            @media (max-width: 768px) {
                .container {
                    margin: 1rem auto;
                    padding: 10px;
                }

                .profile-card {
                    padding: 1.5rem;
                }

                .profile-title {
                    font-size: 1.8rem;
                }

                .button-group {
                    flex-direction: column;
                }

                .btn {
                    width: 100%;
                }
            }
        `;

        this.shadowRoot.innerHTML = `
            <style>${style}</style>
            <div class="container">
                <div class="profile-header">
                    <h1 class="profile-title">My Profile</h1>
                    <p class="profile-subtitle">Manage your account information</p>
                </div>

                <div class="loading-spinner hidden">
                    <div class="spinner"></div>
                </div>

                <div class="profile-content">
                    <div class="profile-card">
                        <div class="profile-avatar" id="avatar-placeholder">
                            ?
                        </div>

                        <!-- Display Mode -->
                        <div class="display-mode">
                            <div class="profile-field">
                                <label class="field-label">Username</label>
                                <div class="field-value" id="username-display">-</div>
                            </div>

                            <div class="profile-field">
                                <label class="field-label">Email</label>
                                <div class="field-value" id="email-display">-</div>
                            </div>

                            <div class="button-group">
                                <button class="btn btn-secondary edit-button">Edit Profile</button>
                            </div>
                        </div>

                        <!-- Edit Mode -->
                        <div class="edit-mode hidden">
                            <form id="profile-form">
                                <div class="profile-field">
                                    <label class="field-label" for="username-input">Username</label>
                                    <input 
                                        type="text" 
                                        id="username-input" 
                                        class="field-input" 
                                        required 
                                        minlength="3"
                                        maxlength="50"
                                        placeholder="Enter your username"
                                    >
                                </div>

                                <div class="profile-field">
                                    <label class="field-label" for="email-input">Email</label>
                                    <input 
                                        type="email" 
                                        id="email-input" 
                                        class="field-input" 
                                        required
                                        maxlength="100"
                                        placeholder="Enter your email"
                                    >
                                </div>

                                <div class="button-group">
                                    <button type="submit" class="btn btn-primary save-button">Save Changes</button>
                                    <button type="button" class="btn btn-outline cancel-button hidden">Cancel</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        `;

        this.attachEventListeners();
    }

    // Public methods for external access
    public cancelEdit(): void {
        this.isEditing = false;
        this.updateEditMode();
        this.updateProfileDisplay();
        this.clearMessages();
    }

    public async saveProfile(): Promise<void> {
        if (!this.currentUser || !this.shadowRoot) return;

        const usernameInput: HTMLInputElement = this.shadowRoot.getElementById("username-input") as HTMLInputElement;
        const emailInput: HTMLInputElement = this.shadowRoot.getElementById("email-input") as HTMLInputElement;
        const saveButton: HTMLButtonElement = this.shadowRoot.querySelector(".save-button") as HTMLButtonElement;

        const newUsername: string = usernameInput.value.trim();
        const newEmail: string = emailInput.value.trim();

        // Client-side validation (matches backend validation)
        if (!newUsername) {
            this.showError("Username cannot be empty");
            usernameInput.focus();
            return;
        }

        if (newUsername.length < 3) {
            this.showError("Username must be at least 3 characters long");
            usernameInput.focus();
            return;
        }

        if (!newEmail) {
            this.showError("Email cannot be empty");
            emailInput.focus();
            return;
        }

        if (!this.isValidEmail(newEmail)) {
            this.showError("Please enter a valid email address");
            emailInput.focus();
            return;
        }

        // Check if anything changed
        if (newUsername === this.currentUser.username && newEmail === this.currentUser.email) {
            this.showInfo("No changes detected");
            this.cancelEdit();
            return;
        }

        try {
            // Disable save button during save
            saveButton.disabled = true;
            saveButton.textContent = "Saving...";

            this.clearMessages();

            const updateData: Partial<User> = {};

            if (newUsername !== this.currentUser.username) {
                updateData.username = newUsername;
            }

            if (newEmail !== this.currentUser.email) {
                updateData.email = newEmail;
            }

            const updatedUser: LoggedInUser | undefined = await this.profileService.updateCurrentUserProfile(updateData);

            if (updatedUser) {
                this.currentUser = updatedUser;
                this.updateProfileDisplay();
                this.cancelEdit();
                this.showSuccess("Profile updated successfully!");
            }
            else {
                this.showError("Failed to update profile - no data returned");
            }
        }
        catch (error: unknown) {
            if (error instanceof Error) {
                // Handle specific backend error messages
                if (error.message.includes("Username or email already exists") || error.message.includes("409")) {
                    this.showError("Username or email already exists. Please choose different values.");
                }
                else if (error.message.includes("Not authenticated") || error.message.includes("401")) {
                    this.showError("Session expired. Please log in again.");
                    // Optionally redirect to login
                    // setTimeout(() => window.location.href = "/login", 2000);
                }
                else if (error.message.includes("Invalid input") || error.message.includes("400")) {
                    this.showError("Invalid input data. Please check your entries.");
                }
                else if (error.message.includes("Network error")) {
                    this.showError("Network error. Please check your connection and try again.");
                }
                else if (error.message.includes("Server error") || error.message.includes("500")) {
                    this.showError("Server error. Please try again later.");
                }
                else {
                    this.showError(error.message || "Failed to update profile. Please try again.");
                }
            }
            else {
                this.showError("Failed to update profile. Please try again.");
            }
        }
        finally {
            // Re-enable save button
            saveButton.disabled = false;
            saveButton.textContent = "Save Changes";
        }
    }

    // Method to refresh profile data
    public async refreshProfile(): Promise<void> {
        await this.loadCurrentUserProfile();
    }

    // Method to check if user is authenticated
    public isAuthenticated(): boolean {
        return this.currentUser !== null;
    }

    // Method to get current user data
    public getCurrentUser(): LoggedInUser | null {
        return this.currentUser;
    }
}

window.customElements.define("profile-page", ProfileComponent);
