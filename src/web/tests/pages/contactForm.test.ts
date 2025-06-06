import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { ContactFormPageComponent } from "@web/pages/contactform";

describe("ContactFormPageComponent", () => {
    let component: ContactFormPageComponent;
    let shadowRoot: ShadowRoot;

    // Mock fetch functie
    const originalFetch = window.fetch;

    beforeEach(() => {
        // Component instantieren
        component = new ContactFormPageComponent();
        document.body.appendChild(component);

        // Zorg ervoor dat de shadowRoot beschikbaar is
        shadowRoot = component.shadowRoot as ShadowRoot;

        // Mock fetch
        window.fetch = vi.fn();
    });

    afterEach(() => {
        // Opruimen
        document.body.removeChild(component);
        window.fetch = originalFetch;
        vi.clearAllMocks();
    });

    it("moet correct renderen met alle verwachte elementen", () => {
        // Controleer of alle benodigde elementen aanwezig zijn
        expect(shadowRoot.querySelector(".app-title")).not.toBeNull();
        expect(shadowRoot.querySelector("#name-input")).not.toBeNull();
        expect(shadowRoot.querySelector("#email-input")).not.toBeNull();
        expect(shadowRoot.querySelector("#message-input")).not.toBeNull();
        expect(shadowRoot.querySelector("#send-button")).not.toBeNull();
        expect(shadowRoot.querySelector("#message-box")).not.toBeNull();
    });

    it("moet een foutmelding tonen als velden niet zijn ingevuld", async () => {
        // Bereid de test voor
        const sendButton = shadowRoot.querySelector("#send-button") as HTMLButtonElement;
        const messageBox = shadowRoot.querySelector("#message-box") as HTMLElement;

        // Trigger het verzenden van een leeg formulier
        sendButton.click();

        // Controleer of de juiste foutmelding wordt weergegeven
        expect(messageBox.textContent).toBe("Alle velden zijn verplicht.");
        expect(messageBox.className).toContain("error");
        expect(messageBox.style.display).toBe("block");
    });

    it("moet het formulier succesvol verzenden met geldige gegevens", async () => {
        // Mock van een succesvolle response
        (window.fetch as any).mockResolvedValueOnce({
            ok: true,
            json: async () => ({}),
        });

        // Bereid de test voor
        const nameInput = shadowRoot.querySelector("#name-input") as HTMLInputElement;
        const emailInput = shadowRoot.querySelector("#email-input") as HTMLInputElement;
        const messageInput = shadowRoot.querySelector("#message-input") as HTMLInputElement;
        const sendButton = shadowRoot.querySelector("#send-button") as HTMLButtonElement;
        const messageBox = shadowRoot.querySelector("#message-box") as HTMLElement;

        // Vul de velden in
        nameInput.value = "Test Gebruiker";
        emailInput.value = "test@voorbeeld.nl";
        messageInput.value = "Dit is een testbericht";

        // Trigger het verzenden
        sendButton.click();

        // Wacht op asynchrone operaties
        await new Promise((resolve) => setTimeout(resolve, 0));

        // // Controleer of fetch correct is aangeroepen
        // expect(window.fetch).toHaveBeenCalledWith("http://localhost:3001/contact", {
        //     method: "POST",
        //     headers: { "Content-Type": "application/json" },
        //     body: JSON.stringify({
        //         name: "Test Gebruiker",
        //         email: "test@voorbeeld.nl",
        //         message: "Dit is een testbericht",
        //     }),
        // });

        // Controleer of de succesmelding correct wordt weergegeven
        expect(messageBox.textContent).toBe("Bericht succesvol verzonden!");
        expect(messageBox.className).toContain("success");
        expect(messageBox.style.display).toBe("block");

        // Controleer of de velden zijn geleegd
        expect(nameInput.value).toBe("");
        expect(emailInput.value).toBe("");
        expect(messageInput.value).toBe("");
    });

    it("moet een foutmelding tonen bij een mislukte API-aanroep", async () => {
        // Mock van een mislukte response
        (window.fetch as any).mockResolvedValueOnce({
            ok: false,
            json: async () => ({ error: "Serverprobleem" }),
        });

        // Bereid de test voor
        const nameInput = shadowRoot.querySelector("#name-input") as HTMLInputElement;
        const emailInput = shadowRoot.querySelector("#email-input") as HTMLInputElement;
        const messageInput = shadowRoot.querySelector("#message-input") as HTMLInputElement;
        const sendButton = shadowRoot.querySelector("#send-button") as HTMLButtonElement;
        const messageBox = shadowRoot.querySelector("#message-box") as HTMLElement;

        // Vul de velden in
        nameInput.value = "Test Gebruiker";
        emailInput.value = "test@voorbeeld.nl";
        messageInput.value = "Dit is een testbericht";

        // Trigger het verzenden
        sendButton.click();

        // Wacht op asynchrone operaties
        await new Promise((resolve) => setTimeout(resolve, 0));

        // Controleer of de foutmelding correct wordt weergegeven
        expect(messageBox.textContent).toBe("Fout: Serverprobleem");
        expect(messageBox.className).toContain("error");
        expect(messageBox.style.display).toBe("block");
    });

    it("moet een algemene foutmelding tonen bij een netwerkfout", async () => {
        // Mock een netwerkfout
        (window.fetch as any).mockRejectedValueOnce(new Error("Netwerkfout"));

        // Bereid de test voor
        const nameInput = shadowRoot.querySelector("#name-input") as HTMLInputElement;
        const emailInput = shadowRoot.querySelector("#email-input") as HTMLInputElement;
        const messageInput = shadowRoot.querySelector("#message-input") as HTMLInputElement;
        const sendButton = shadowRoot.querySelector("#send-button") as HTMLButtonElement;
        const messageBox = shadowRoot.querySelector("#message-box") as HTMLElement;

        // Vul de velden in
        nameInput.value = "Test Gebruiker";
        emailInput.value = "test@voorbeeld.nl";
        messageInput.value = "Dit is een testbericht";

        // Moeten de console.error mocken
        const originalConsoleError = console.error;
        console.error = vi.fn();

        // Trigger het verzenden
        sendButton.click();

        // Wacht op asynchrone operaties
        await new Promise((resolve) => setTimeout(resolve, 0));

        // Controleer of de foutmelding correct wordt weergegeven
        expect(messageBox.textContent).toBe("Er is een fout opgetreden bij het verzenden van je bericht.");
        expect(messageBox.className).toContain("error");
        expect(messageBox.style.display).toBe("block");

        // Controleer of console.error correct is aangeroepen
        expect(console.error).toHaveBeenCalled();

        // Herstel console.error
        console.error = originalConsoleError;
    });

    it("moet de showMessage methode correct werken", () => {
        // Krijg toegang tot de private methode via type assertie
        const showMessage = (component as any).showMessage.bind(component);

        // Test een succesmelding
        const messageBox = shadowRoot.querySelector("#message-box") as HTMLElement;
        showMessage("Test succesmelding");

        expect(messageBox.textContent).toBe("Test succesmelding");
        expect(messageBox.className).toContain("success");
        expect(messageBox.style.display).toBe("block");

        // Test een foutmelding
        showMessage("Test foutmelding", true);

        expect(messageBox.textContent).toBe("Test foutmelding");
        expect(messageBox.className).toContain("error");
        expect(messageBox.style.display).toBe("block");

        // Test de timer (moet vi.useFakeTimers() gebruiken)
        vi.useFakeTimers();
        showMessage("Test timermelding");
        expect(messageBox.style.display).toBe("block");

        vi.advanceTimersByTime(5000);
        expect(messageBox.style.display).toBe("none");

        vi.useRealTimers();
    });
});
