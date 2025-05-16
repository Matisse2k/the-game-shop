import { cartResponse } from "@shared/types";
import { html } from "@web/helpers/webComponents";
import { ICartService } from "@web/interfaces/ICartService";
import { CartService } from "@web/services/CartService";

class CartComponent extends HTMLElement {
    private _cartService: ICartService = new CartService();
    public connectedCallback(): void {
        this.attachShadow({ mode: "open" });

        this.render();
    }

    private render(): void {
        if (!this.shadowRoot) {
            return;
        }

        const style: HTMLElement = html`
        <style>
        * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
        }
    
        .shopping-cart {
            padding: 2rem;
            font-family: Arial, sans-serif;
        }
    
        h1 {
            font-size: 2rem;
            font-style: italic;
            margin-bottom: 1rem;
        }
    
        .cart-container {
            display: flex;
            gap: 2rem;
            flex-wrap: wrap;
        }
    
        .cart-items {
            flex: 3;
            background: #f9f9f9;
            padding: 1.5rem;
            border-radius: 10px;
        }
    
        .item {
            display: flex;
            align-items: center;
            gap: 1.5rem;
            margin-bottom: 2rem;
            border-bottom: 1px solid #ccc;
            padding-bottom: 1rem;
        }
    
        .item img {
            width: 180px;
            height: auto;
            border-radius: 10px;
        }
    
        .info {
            flex: 1;
        }
    
        .price {
            font-weight: bold;
            background: #e0e0e0;
            padding: 0.75rem 1.25rem;
            border-radius: 12px;
            font-size: 1.1rem;
        }
    
        .order-summary {
            flex: 1;
            background: #003b63;
            color: white;
            padding: 1.5rem;
            border-radius: 10px;
        }
    
        .order-summary h2 {
            font-style: italic;
            margin-bottom: 1rem;
        }

        .apply {
            background: #007bff;
            color: white;
            border: none;
            padding: 0.5rem 1rem;
            border-radius: 6px;
            cursor: pointer;
        }
    
        .total {
            display: flex;
            justify-content: space-between;
            margin-top: 1rem;
            font-size: 1.2rem;
        }
    
        .checkout {
            background: #1e90ff;
            color: white;
            width: 100%;
            padding: 0.75rem;
            margin-top: 1rem;
            border: none;
            border-radius: 12px;
            cursor: pointer;
            font-weight: bold;
        }

        .addToCart {
            background: #1e90ff;
            color: white;
            width: 100%;
            padding: 0.75rem;
            margin-top: 1rem;
            border: none;
            border-radius: 12px;
            cursor: pointer;
            font-weight: bold;
        }
        </style>
        `;
        /* TODO: make sure all static html prices are replaced with dynamic prices */
        const elements: HTMLElement = html`
            <div class="shopping-cart">
                <div class="cart-container">
                    <div class="cart-items">
                        <div class="item">
                            <img src="assets/lost-city-of-azarath.jpg" alt="Game Cover" />
                            <div class="info">
                                <h3>The Lost City of Azarath</h3>
                                <p>After years alone, it’s calling you too...</p>
                            </div>
                            <div class="price">*static*€14,99</div>
                        </div>
                        <div class="item">
                            <img src="assets/fever-dream.jpg" alt="Game Cover" />
                            <div class="info">
                                <h3>Fever Dream</h3>
                                <p>Step into a twisted world of hallucinations.</p>
                            </div>
                            <div class="price">*static*€14,99</div>
                        </div>
                    </div>
                    <div class="order-summary">
                        <h2>Order Summary</h2>
                        <div>Shipping: Free</div>
                        <div class="total">
                            <span>Total:</span>
                            <span>€29,98</span>
                        </div>
                        <button id="checkout" class="checkout">Checkout</button>
                        <button id="addToCart" class="addToCart">Add to cart</button>
                    </div>
                </div>
            </div>
        `;
        this.shadowRoot.firstChild?.remove();
        this.shadowRoot.append(style, elements);

        const addToCartButton: HTMLButtonElement = elements.querySelector("#addToCart") as HTMLButtonElement;

        addToCartButton.addEventListener("click", async () => {
            console.log("Clicked addToCart button");
            const cartresponse: cartResponse = await this._cartService.addToCart(1, 1);
            if (cartresponse.success) {
                console.log("Added to cart successfully");
            }
            else {
                console.error("Failed to add to cart");
                console.error(cartresponse.message);
            }
        });
    }
}

window.customElements.define("cart-component", CartComponent);
