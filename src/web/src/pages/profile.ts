// Import the ProfileComponent to register the custom element
import "../components/ProfileComponent";

// Import services if needed for any additional initialization
import { ProfileService } from "@web/services/ProfileService";
import { LoggedInUser } from "@shared/types";

/**
 * Interface for the ProfileComponent custom element
 */
interface ProfileComponentElement extends HTMLElement {
    currentUser?: LoggedInUser;
    cancelEdit(): void;
    saveProfile(): void;
}

/**
 * Profile page initialization
 * This file serves as the entry point for the profile page
 */
class ProfilePage {
    private profileService: ProfileService;
    private profileComponent: ProfileComponentElement | null = null;

    // Changed from private to public constructor to allow instantiation
    public constructor() {
        this.profileService = new ProfileService();
        this.init();
    }

    /**
     * Initialize the profile page
     */
    private init(): void {
        // Wait for DOM to be fully loaded
        if (document.readyState === "loading") {
            document.addEventListener("DOMContentLoaded", () => this.setupPage());
        }
        else {
            this.setupPage();
        }
    }

    /**
     * Setup the profile page after DOM is ready
     */
    private setupPage(): void {
        try {
            // Find the profile component in the DOM
            this.profileComponent = document.querySelector("profile-page");

            if (!this.profileComponent) {
                console.error("Profile component not found in DOM");
                return;
            }

            // Add any global error handlers
            this.setupGlobalErrorHandlers();

            // Setup page-specific features
            this.setupPageFeatures();

            console.log("Profile page initialized successfully");
        }
        catch (error) {
            console.error("Failed to initialize profile page:", error);
            this.showErrorMessage("Failed to load profile page. Please refresh and try again.");
        }
    }

    /**
     * Setup global error handlers for the profile page
     */
    private setupGlobalErrorHandlers(): void {
        // Handle unhandled promise rejections
        window.addEventListener("unhandledrejection", event => {
            console.error("Unhandled promise rejection in profile page:", event.reason);
            // Don't prevent default to allow normal error handling
        });

        // Handle general errors
        window.addEventListener("error", event => {
            console.error("Error in profile page:", event.error);
        });
    }

    /**
     * Setup additional page features
     */
    private setupPageFeatures(): void {
        // Add keyboard shortcuts
        this.setupKeyboardShortcuts();

        // Setup page title updates
        this.setupPageTitle();
    }

    /**
     * Setup keyboard shortcuts for the profile page
     */
    private setupKeyboardShortcuts(): void {
        document.addEventListener("keydown", event => {
            // Escape key to cancel editing (if in edit mode)
            if (event.key === "Escape") {
                if (this.profileComponent) {
                    try {
                        this.profileComponent.cancelEdit();
                    }
                    catch (error) {
                        console.warn("Could not cancel edit mode:", error);
                    }
                }
            }

            // Ctrl/Cmd + S to save (if in edit mode)
            if ((event.ctrlKey || event.metaKey) && event.key === "s") {
                event.preventDefault();
                if (this.profileComponent) {
                    try {
                        this.profileComponent.saveProfile();
                    }
                    catch (error) {
                        console.warn("Could not save profile:", error);
                    }
                }
            }
        });
    }

    /**
     * Setup dynamic page title updates
     */
    private setupPageTitle(): void {
        // Update page title when user data loads
        const updateTitle: () => void = () => {
            try {
                if (this.profileComponent && this.profileComponent.currentUser) {
                    const username: string = this.profileComponent.currentUser.username;
                    document.title = `${username}'s Profile - LucaStars Webshop`;
                }
            }
            catch (error) {
                console.warn("Could not update page title:", error);
            }
        };

        // Set up a periodic check for user data (simple approach)
        // In a real app, you might use custom events or observers
        setTimeout(() => {
            updateTitle();
            // Check again after a delay in case data takes time to load
            setTimeout(updateTitle, 2000);
        }, 1000);
    }

    /**
     * Setup page-specific styling
     */

    /**
     * Show error message to user
     */
    private showErrorMessage(message: string): void {
        // Create a simple error display
        const errorDiv: HTMLDivElement = document.createElement("div");
        errorDiv.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background-color: #fee;
            color: #c33;
            border: 1px solid #fcc;
            padding: 12px 16px;
            border-radius: 10px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.1);
            z-index: 9999;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        `;
        errorDiv.textContent = message;

        document.body.appendChild(errorDiv);

        // Auto-remove after 5 seconds
        setTimeout(() => {
            if (document.body.contains(errorDiv)) {
                document.body.removeChild(errorDiv);
            }
        }, 5000);
    }

    /**
     * Get the profile service instance
     */
    public getProfileService(): ProfileService {
        return this.profileService;
    }

    /**
     * Get the profile component instance
     */
    public getProfileComponent(): ProfileComponentElement | null {
        return this.profileComponent;
    }
}

// Initialize the profile page
new ProfilePage();
