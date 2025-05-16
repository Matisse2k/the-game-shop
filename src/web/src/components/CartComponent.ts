import { cartResponse, CartItemDetail, GetCartResponse } from "@shared/types";
import { html } from "@web/helpers/webComponents";
import { ICartService } from "@web/interfaces/ICartService";
import { CartService } from "@web/services/CartService";

class CartComponent extends HTMLElement {
    private _cartService: ICartService = new CartService();

    public connectedCallback(): void {
        this.attachShadow({ mode: "open" });
        void this.render();
    }

    private async render(): Promise<void> {
        if (!this.shadowRoot) return;

        // ─── TS-LOGICA: data ophalen ──────────────────────────────────
        const cartresponse: GetCartResponse = await this._cartService.getCart();
        const items: CartItemDetail[] = cartresponse.success ? cartresponse.items : [];

        // ─── TS-LOGICA: totale prijs berekenen ────────────────────────
        const total: number = items.reduce((sum, i) => sum + i.price, 0);

        // ─── STYLES ───────────────────────────────────────────────────
        const style: HTMLElement = html`
      <style>
        * { box-sizing: border-box; margin: 0; padding: 0; }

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
        .info { flex: 1; }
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
        .total {
          display: flex;
          justify-content: space-between;
          margin-top: 1rem;
          font-size: 1.2rem;
        }
        .checkout, .addToCart {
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

        // ─── DYNAMISCHE MARKUP ────────────────────────────────────────
        const elements: HTMLElement = html`
      <div class="shopping-cart">
        <div class="cart-container">
          <div class="cart-items">
            ${items.map(item => html`
              <div class="item">
                <img src="${item.image}" alt="${item.title}" />
                <div class="info">
                  <h3>${item.title}</h3>
                </div>
                <div class="price">€${item.price}</div>
              </div>
            `)}
          </div>
          <div class="order-summary">
            <h2>Order Summary</h2>
            <div>Shipping: Free</div>
            <div class="total">
              <span>Total:</span>
              <span>€${total}</span>
            </div>
            <button id="checkout" class="checkout">Checkout</button>
            <button id="addToCart" class="addToCart">Add to cart</button>
          </div>
        </div>
      </div>
    `;

        // ─── RENDEREN ──────────────────────────────────────────────────
        this.shadowRoot.innerHTML = "";
        this.shadowRoot.append(style, elements);

        const addToCartButton: HTMLButtonElement = elements.querySelector("#addToCart") as HTMLButtonElement;

        addToCartButton.addEventListener("click", async () => {
            console.log("Clicked addToCart button");
            const gameId: number = 1; // Replace with the actual game ID you want to add to the cart
            const cartresponse: cartResponse = await this._cartService.addToCart(gameId);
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
