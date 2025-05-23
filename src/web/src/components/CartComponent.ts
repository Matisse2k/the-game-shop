import { CartItemDetail, cartResponse, GetCartResponse } from "@shared/types";
import { html } from "@web/helpers/webComponents";
import { ICartService } from "@web/interfaces/ICartService";
import { CartService } from "@web/services/CartService";

/**
 * Shopping cart web component that displays cart items, handles item removal,
 * and provides checkout functionality with a responsive UI.
 *
 * Features:
 * - Displays cart items with images, titles, and prices
 * - Confirmation modal for item removal
 * - Order summary with total calculation
 * - Empty cart state with friendly message
 * - Responsive design with flexbox layout
 *
 * @example
 * ```html
 * <cart-component></cart-component>
 * ```
 */
class CartComponent extends HTMLElement {
    /** Service for handling cart operations (add, remove, fetch) */
    private _cartService: ICartService = new CartService();

    /**
     * Lifecycle callback invoked when the component is added to the DOM.
     * Initializes shadow DOM and triggers the initial render.
     */
    public connectedCallback(): void {
        this.attachShadow({ mode: "open" });
        void this.render();
    }

    /**
     * Renders the complete cart component including styles and markup.
     * Fetches cart data from the service and displays items or empty state.
     *
     * @private
     * @returns Promise that resolves when rendering is complete
     */
    private async render(): Promise<void> {
        if (!this.shadowRoot) return;

        // ─── TS-LOGICA: data ophalen ──────────────────────────────────
        /** Response containing cart items and total from the backend */
        const cartresponse: GetCartResponse = await this._cartService.getCart();

        /** Array of cart items to display, empty array if fetch failed */
        const items: CartItemDetail[] = cartresponse.success ? cartresponse.items : [];

        // ─── TS-LOGICA: totale prijs van backend gebruiken ────────────
        /** Total price calculated by backend, 0 if fetch failed */
        const total: number = cartresponse.success ? cartresponse.total : 0;

        // ─── STYLES ───────────────────────────────────────────────────
        /** CSS styles for the cart component with responsive design */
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
          min-height: 300px;
          display: flex;
          flex-direction: column;
        }
        .empty-cart {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          flex: 1;
          text-align: center;
          color: #666;
          padding: 2rem;
        }
        .empty-cart-icon {
          font-size: 120px;
          margin-bottom: 1.5rem;
          opacity: 0.5;
          color: #666;
        }
        .empty-cart h3 {
          font-size: 1.5rem;
          margin-bottom: 0.5rem;
          color: #333;
        }
        .empty-cart p {
          font-size: 1rem;
          color: #666;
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
        .remove-btn {
          background: linear-gradient(135deg, #ff6b6b, #ff5252);
          color: white;
          border: none;
          border-radius: 12px;
          padding: 0.75rem;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 48px;
          height: 48px;
          transition: all 0.3s ease;
          box-shadow: 0 4px 12px rgba(255, 107, 107, 0.3);
          position: relative;
          overflow: hidden;
        }
        .remove-btn:hover {
          background: linear-gradient(135deg, #ff5252, #e53935);
          transform: translateY(-2px);
          box-shadow: 0 6px 16px rgba(255, 107, 107, 0.4);
        }
        .remove-btn:active {
          transform: translateY(0px);
          box-shadow: 0 2px 8px rgba(255, 107, 107, 0.3);
        }
        .remove-btn svg {
          width: 24px;
          height: 24px;
          fill: none;
          stroke: currentColor;
          stroke-width: 2.5;
          stroke-linecap: round;
          stroke-linejoin: round;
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
        
        /* Modal styles */
        .modal {
          display: none;
          position: fixed;
          z-index: 1000;
          left: 0;
          top: 0;
          width: 100%;
          height: 100%;
          background-color: rgba(0,0,0,0.5);
        }
        .modal-content {
          background-color: white;
          margin: 15% auto;
          padding: 20px;
          border-radius: 10px;
          width: 300px;
          text-align: center;
        }
        .modal-buttons {
          margin-top: 20px;
          display: flex;
          gap: 10px;
          justify-content: center;
        }
        .modal-btn {
          padding: 10px 20px;
          border: none;
          border-radius: 5px;
          cursor: pointer;
          font-weight: bold;
        }
        .modal-btn.yes {
          background: #ff4444;
          color: white;
        }
        .modal-btn.no {
          background: #ccc;
          color: black;
        }
      </style>
    `;

        // ─── DYNAMISCHE MARKUP ────────────────────────────────────────
        /** Main cart elements including items list and order summary */
        const elements: HTMLElement = html`
      <div class="shopping-cart">
        <div class="cart-container">
          <div class="cart-items">
            ${items.length === 0
                ? html`
              <div class="empty-cart">
                <div class="empty-cart-icon">🛒</div>
                <h3>Your cart is empty</h3>
                <p>Add some games to get started!</p>
              </div>
            `
                : items.map(item => html`
              <div class="item">
                <img src="${item.image}" alt="${item.title}" />
                <div class="info">
                  <h3>${item.title}</h3>
                </div>
                <div class="price">€${typeof item.price === "number" ? item.price.toFixed(2) : parseFloat(item.price).toFixed(2)}</div>
                <button class="remove-btn" data-game-id="${item.id}" title="Remove from cart">
                  <svg viewBox="0 0 24 24">
                    <path d="M3 6h18"></path>
                    <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"></path>
                    <path d="M10 11v6"></path>
                    <path d="M14 11v6"></path>
                  </svg>
                </button>
              </div>
            `)}
          </div>
          <div class="order-summary">
            <h2>Order Summary</h2>
            <div>Shipping: Free</div>
            <div class="total">
              <span>Total:</span>
              <span>€${typeof total === "number" ? total.toFixed(2) : parseFloat(total).toFixed(2)}</span>
            </div>
            <button id="checkout" class="checkout">Checkout</button>
          </div>
        </div>
        
        <!-- Modal for confirmation -->
        <div id="removeModal" class="modal">
          <div class="modal-content">
            <p>Are you sure you want to remove this product from your cart?</p>
            <div class="modal-buttons">
              <button class="modal-btn yes" id="confirmRemove">Yes</button>
              <button class="modal-btn no" id="cancelRemove">No</button>
            </div>
          </div>
        </div>
      </div>
    `;

        // ─── RENDEREN ──────────────────────────────────────────────────
        this.shadowRoot.innerHTML = "";
        this.shadowRoot.append(style, elements);

        // ─── EVENT LISTENERS ───────────────────────────────────────────
        this.setupEventListeners();
    }

    /**
     * Sets up all event listeners for cart interactions including:
     * - Remove button clicks (shows confirmation modal)
     * - Modal confirmation and cancellation
     * - Click outside modal to close
     *
     * @private
     */
    private setupEventListeners(): void {
        if (!this.shadowRoot) return;

        /** Confirmation modal element */
        const modal: HTMLElement | null = this.shadowRoot.querySelector("#removeModal");

        /** Confirm removal button in modal */
        const confirmBtn: HTMLElement | null = this.shadowRoot.querySelector("#confirmRemove");

        /** Cancel removal button in modal */
        const cancelBtn: HTMLElement | null = this.shadowRoot.querySelector("#cancelRemove");

        /** ID of the game item pending removal, null when no removal is pending */
        let gameIdToRemove: number | null = null;

        // Remove button clicks
        this.shadowRoot.querySelectorAll(".remove-btn").forEach(btn => {
            btn.addEventListener("click", e => {
                /** Button element that was clicked */
                const target: HTMLElement = e.currentTarget as HTMLElement;
                gameIdToRemove = parseInt(target.dataset.gameId || "0");
                modal?.style.setProperty("display", "block");
            });
        });

        // Confirm removal
        confirmBtn?.addEventListener("click", async () => {
            if (gameIdToRemove) {
                /** Result of the remove operation from the service */
                const result: cartResponse = await this._cartService.removeFromCart(gameIdToRemove);
                if (result.success) {
                    // Refresh the cart to reflect changes
                    await this.render();
                }
                else {
                    alert("Failed to remove item from cart");
                }
            }
            modal?.style.setProperty("display", "none");
            gameIdToRemove = null;
        });

        // Cancel removal
        cancelBtn?.addEventListener("click", () => {
            modal?.style.setProperty("display", "none");
            gameIdToRemove = null;
        });

        // Close modal when clicking outside
        modal?.addEventListener("click", e => {
            if (e.target === modal) {
                modal.style.setProperty("display", "none");
                gameIdToRemove = null;
            }
        });
    }
}

// Register the custom element
window.customElements.define("cart-component", CartComponent);
