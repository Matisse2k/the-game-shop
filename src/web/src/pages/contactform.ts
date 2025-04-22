// import "@web/components/NavigationComponent";
// import "@web/components/WelcomeComponent";
import { html } from "@web/helpers/webComponents";
import 

export class ContactFormPageComponent extends HTMLElement {
    public connectedCallback(): void {
        this.attachShadow({ mode: "open" });
        this.render();
    }

    private render(): void {
        if (!this.shadowRoot) {
            return;
        }

        const element: HTMLElement = html`
   <div class="background">
            <div class="container">
                <div class="screen">
                    <div class="screen-header">
                        <div class="screen-header-left">
                            <div class="screen-header-button close"></div>
                            <div class="screen-header-button maximize"></div>
                            <div class="screen-header-button minimize"></div>
                        </div>
                        <div class="screen-header-right">
                            <div class="screen-header-ellipsis"></div>
                            <div class="screen-header-ellipsis"></div>
                            <div class="screen-header-ellipsis"></div>
                        </div>
                    </div>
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
                                    <input class="app-form-control"
                                        placeholder="NAME"
                                        value="Krisantus Wanandi">
                                </div>
                                <div class="app-form-group">
                                    <input class="app-form-control"
                                        placeholder="EMAIL">
                                </div>

                                <div class="app-form-group message">
                                    <input class="app-form-control"
                                        placeholder="MESSAGE">
                                </div>
                                <div class="app-form-group buttons">
                                    <button
                                        class="app-form-button">CANCEL</button>
                                    <button
                                        class="app-form-button">SEND</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        `;

        this.shadowRoot.firstChild?.remove();
        this.shadowRoot.append(element);
    }
}

window.customElements.define("webshop-contact-form", ContactFormPageComponent);
