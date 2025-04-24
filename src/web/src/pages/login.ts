import "@web/components/NavigationComponent";
import "@web/components/WelcomeComponent";
import { css, html, htmlArray } from "@web/helpers/webComponents";
const styles: string = css`
.container {
}

.content {

margin: auto;
}

.form-container {
    width: 60%;
    margin: auto;
    border-radius: 13px;

    box-shadow: 0px 1px 5px rgba(0, 0, 0, 0.1);
    padding: 2rem;

    display: flex;
    flex-direction: column;
    align-items: center;
}

.form-item {
    width:80%;
    border-radius: 13px;
    padding: 10px;
    
    border: 1px solid #cccccc;
    margin-bottom: 1rem;
}

.form-submit {
    width:80%;
    border-radius: 13px;
    padding: 10px;

    box-sizing: content-box;

    color: white;
    background-color: #003459;
    border: none;
    transition: background-color 0.3s ease;
}

.form-submit:hover {
    cursor: pointer;
    background-color:rgb(3, 74, 126);
}

`;
export class LoginPageComponent extends HTMLElement {
    public connectedCallback(): void {
        this.attachShadow({ mode: "open" });

        if (!this.shadowRoot) {
            return;
        }

        this.render();
    }

    private render(): void {
        if (!this.shadowRoot) {
            return;
        }

        const element: HTMLElement = html`
            <div class="container">
                <main class="content">
                    <form id="login-form">
                        <section class="form-container">
                            <h2>Login</h2>
                            <input class="form-item" type="text" id="username" name="username" placeholder="Username" required />
                            <input class="form-item" type="password" id="password" name="password" placeholder="Password" required />
                            <input class="form-submit" type="submit" id="form-submit" name="form-submit" value="Submit" /> 
                        </section>
                    </form>
                </main>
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
    }
}

window.customElements.define("login-page", LoginPageComponent);
