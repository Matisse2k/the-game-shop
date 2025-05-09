import { html } from "@web/helpers/webComponents";
import { ContactRequestService } from "@web/services/ContactRequestService";

/**
 * This component demonstrates the use of sessions, cookies and Services.
 *
 * @remarks This class should be removed from the final product!
 */
export class ContactFormComponent extends HTMLElement {
    private _contactRequestService: ContactRequestService = new ContactRequestService();

    public connectedCallback(): void {
        this.attachShadow({ mode: "open" });

        this.render();
    }

    private render(): void {
        if (!this.shadowRoot) {
            return;
        }

        const element: HTMLElement = html`
            <div>
                <div id="result"></div>

                <div>
                    <button id="send-contact-request-button">Verzend contactverzoek</button>
                </div>
            </div>
        `;

        const sendContactRequestButtonElement: HTMLElement = element.querySelector("#send-contact-request-button")!;

        sendContactRequestButtonElement.addEventListener("click", async () => {
            await this._contactRequestService.sendContactRequest();

            const event: CustomEvent<string> = new CustomEvent<string>("ContactRequestSent", { detail: "Contact request sent!" });
            this.dispatchEvent(event);
        });

        this.shadowRoot.firstChild?.remove();
        this.shadowRoot.append(element);
    }
}
window.customElements.define("webshop-contact-form", ContactFormComponent);
