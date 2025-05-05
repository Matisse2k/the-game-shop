import "@web/components/NavigationComponent";
import "@web/components/WelcomeComponent";

class CartPageComponent extends HTMLElement {
    public connectedCallback(): void {
        this.attachShadow({ mode: "open" });

        this.render();
    }

    private render(): void {
        if (!this.shadowRoot) {
            return;
        }

        const style: string = `

        h1 {
            font-size: 2rem;
            font-style: italic;
            margin-bottom: 1rem;
        }
        `;
        /* TODO: make sure all static html prices are replaced with dynamic prices */
        this.shadowRoot.innerHTML = `
            <style>${style}</style>
            <h1> your shopping cart </h1>
        `;
    }
}

window.customElements.define("cart-page", CartPageComponent);
