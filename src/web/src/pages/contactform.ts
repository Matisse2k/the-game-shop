import { html } from "@web/helpers/webComponents";

export class ContactFormPageComponent extends HTMLElement {
    public connectedCallback(): void {
        this.attachShadow({ mode: "open" });
        this.render();
    }

    private showMessage(message: string, isError: boolean = false): void {
        const messageBox: HTMLElement | null = this.shadowRoot ? this.shadowRoot.querySelector("#message-box") : null;
        if (messageBox instanceof HTMLElement) {
            messageBox.textContent = message;
            messageBox.className = `message-box ${isError ? "error" : "success"}`;
            messageBox.style.display = "block";

            setTimeout(() => {
                messageBox.style.display = "none";
            }, 5000);
        }
    }

    private render(): void {
        if (!this.shadowRoot) return;

        const style: HTMLStyleElement = document.createElement("style");
        style.textContent = `
        *, *:before, *:after {
            box-sizing: border-box;
            -webkit-font-smoothing: antialiased;
            -moz-osx-font-smoothing: grayscale;
        }

        body {
            font-size: 12px;
        }

        body, button, input {
            font-family: 'Montserrat', sans-serif;
            font-weight: 700;
            letter-spacing: 1.4px;
        }

        .background {
            display: flex;
            min-height: 100vh;
        }

        .container {
            flex: 0 1 700px;
            margin: auto;
            padding: 10px;
        }

        .screen {
            position: relative;
            background: #003459;
            border-radius: 15px;
        }

        .screen:after {
            content: '';
            display: block;
            position: absolute;
            top: 0;
            left: 20px;
            right: 20px;
            bottom: 0;
            border-radius: 15px;
            box-shadow: 0 20px 40px rgba(0, 0, 0, .4);
            z-index: -1;
        }

        .screen-header {
            display: flex;
            align-items: center;
            padding: 10px 20px;
            background: #003459;
            border-top-left-radius: 15px;
            border-top-right-radius: 15px;
        }

        .screen-header-left {
            margin-right: auto;
        }

        .screen-header-button {
            display: inline-block;
            width: 8px;
            height: 8px;
            margin-right: 3px;
            border-radius: 8px;
            background: white;
        }

        .screen-body {
            display: flex;
        }

        .screen-body-item {
            flex: 1;
            padding: 50px;
        }

        .screen-body-item.left {
            display: flex;
            flex-direction: column;
        }

        .app-title {
            display: flex;
            flex-direction: column;
            position: relative;
            color: #ea1d6f;
            font-size: 26px;
        }

        .app-contact {
            margin-top: auto;
            font-size: 8px;
            color: #888;
        }

        .app-form-group {
            margin-bottom: 15px;
        }

        .app-form-group.message {
            margin-top: 40px;
        }

        .app-form-group.buttons {
            margin-bottom: 0;
            text-align: right;
        }

        .app-form-control {
            width: 100%;
            padding: 10px 0;
            background: none;
            border: none;
            border-bottom: 1px solid #666;
            color: #ddd;
            font-size: 14px;
            text-transform: uppercase;
            outline: none;
            transition: border-color .2s;
        }

        .app-form-control::placeholder {
            color: #666;
        }

        .app-form-control:focus {
            border-bottom-color: #ddd;
        }

        .app-form-button {
            background: none;
            border: none;
            color: #ea1d6f;
            font-size: 14px;
            cursor: pointer;
            outline: none;
        }

        .app-form-button:hover {
            color: #b9134f;
        }

        .message-box {
            margin-top: 15px;
            padding: 10px;
            border-radius: 5px;
            font-size: 12px;
            font-weight: bold;
            text-align: center;
            display: none;
        }

        .message-box.success {
            background-color: #4caf50;
            color: white;
        }

        .message-box.error {
            background-color: #f44336;
            color: white;
        }

        @media screen and (max-width: 520px) {
            .screen-body {
                flex-direction: column;
            }

            .screen-body-item.left {
                margin-bottom: 30px;
            }

            .app-title {
                flex-direction: row;
            }

            .app-title span {
                margin-right: 12px;
            }

            .app-title:after {
                display: none;
            }
        }

        @media screen and (max-width: 600px) {
            .screen-body {
                padding: 40px;
            }

            .screen-body-item {
                padding: 0;
            }
        }
        `;

        const element: HTMLElement = html`
            <div class="background">
                <div class="container">
                    <div class="screen">

                        <div class="screen-body">
                            <div class="screen-body-item left">
                                <div class="app-title">
                                    <span>CONTACT</span>
                                    <span>US</span>
                                </div>
                            </div>
                            <div class="screen-body-item">
                                <div class="app-form">
                                    <div class="app-form-group">
                                        <input class="app-form-control" placeholder="NAME" id="name-input" />
                                    </div>
                                    <div class="app-form-group">
                                        <input class="app-form-control" placeholder="EMAIL" id="email-input" />
                                    </div>
                                    <div class="app-form-group message">
                                        <input class="app-form-control" placeholder="MESSAGE" id="message-input" />
                                    </div>
                                    <div class="app-form-group buttons">
                                        <button class="app-form-button" id="send-button">SEND</button>
                                        <div id="message-box" class="message-box"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        this.shadowRoot.innerHTML = "";
        this.shadowRoot.append(style, element);

        const sendButton: HTMLButtonElement | null = this.shadowRoot.querySelector("#send-button");
        const nameInput: HTMLInputElement | null = this.shadowRoot.querySelector("#name-input");
        const emailInput: HTMLInputElement | null = this.shadowRoot.querySelector("#email-input");
        const messageInput: HTMLInputElement | null = this.shadowRoot.querySelector("#message-input");

        if (!sendButton || !nameInput || !emailInput || !messageInput) {
            console.error("Required form elements not found");
            return;
        }

        sendButton.addEventListener("click", async e => {
            e.preventDefault();

            const name: string = nameInput.value.trim();
            const email: string = emailInput.value.trim();
            const message: string = messageInput.value.trim();

            if (!name || !email || !message) {
                this.showMessage("Alle velden zijn verplicht.", true);
                return;
            }

            try {
                const response: Response = await fetch(`${VITE_API_URL}contact`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ name, email, message }),
                });

                const result: { error?: string | undefined } = await response.json() as { error?: string | undefined };

                if (response.ok) {
                    this.showMessage("Bericht succesvol verzonden!");
                    nameInput.value = "";
                    emailInput.value = "";
                    messageInput.value = "";
                }
                else {
                    this.showMessage(`Fout: ${result.error}`, true);
                }
            }
            catch (error) {
                console.error("Fout tijdens verzenden:", error);
                this.showMessage("Er is een fout opgetreden bij het verzenden van je bericht.", true);
            }
        });
    }
}

window.customElements.define("webshop-contact-form", ContactFormPageComponent);
