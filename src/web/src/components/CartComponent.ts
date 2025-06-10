import { CartItemDetail, cartResponse, GetCartResponse, ApplyDiscountResponse } from "@shared/types";
import { html } from "@web/helpers/webComponents";
import { ICartService } from "@web/interfaces/ICartService";
import { IDiscountService } from "@web/interfaces/IDiscountService";
import { CartService } from "@web/services/CartService";
import { DiscountService } from "@web/services/DiscountService";

/**
 * Shopping cart web component with discount code functionality
 */
class CartComponent extends HTMLElement {
    private _cartService: ICartService = new CartService();
    private _discountService: IDiscountService = new DiscountService();

    public connectedCallback(): void {
        this.attachShadow({ mode: "open" });
        void this.render();
    }

    private async render(): Promise<void> {
        if (!this.shadowRoot) return;

        // Fetch cart data
        const cartresponse: GetCartResponse = await this._cartService.getCart();
        const items: CartItemDetail[] = cartresponse.success ? cartresponse.items : [];
        const total: number = cartresponse.success ? (cartresponse.total || 0) : 0;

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
        }
        .remove-btn:hover {
          background: linear-gradient(135deg, #ff5252, #e53935);
          transform: translateY(-2px);
          box-shadow: 0 6px 16px rgba(255, 107, 107, 0.4);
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
        
        /* Discount Code Section */
        .discount-section {
          margin: 1rem 0;
          padding: 1rem 0;
          border-top: 1px solid rgba(255,255,255,0.2);
          border-bottom: 1px solid rgba(255,255,255,0.2);
        }
        .discount-input-group {
          display: flex;
          gap: 0.5rem;
          margin-bottom: 0.75rem;
        }
        .discount-input {
          flex: 1;
          padding: 0.75rem;
          border: 1px solid #ccc;
          border-radius: 8px;
          font-size: 0.9rem;
          text-transform: uppercase;
        }
        .discount-input:focus {
          outline: none;
          border-color: #1e90ff;
          box-shadow: 0 0 0 2px rgba(30, 144, 255, 0.2);
        }
        .apply-discount-btn {
          background: #28a745;
          color: white;
          border: none;
          border-radius: 8px;
          padding: 0.75rem 1rem;
          cursor: pointer;
          font-weight: bold;
          transition: background 0.3s;
          white-space: nowrap;
        }
        .apply-discount-btn:hover {
          background: #218838;
        }
        .apply-discount-btn:disabled {
          background: #6c757d;
          cursor: not-allowed;
        }
        .discount-status {
          font-size: 0.85rem;
          margin-top: 0.5rem;
          padding: 0.5rem;
          border-radius: 6px;
          display: none;
        }
        .discount-success {
          background: rgba(40, 167, 69, 0.2);
          color: #28a745;
          border: 1px solid rgba(40, 167, 69, 0.3);
        }
        .discount-error {
          background: rgba(220, 53, 69, 0.2);
          color: #dc3545;
          border: 1px solid rgba(220, 53, 69, 0.3);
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

        const elements: HTMLElement = html`
      <div class="shopping-cart">
        <h1>Shopping Cart</h1>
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
            
            <!-- Discount Code Section -->
            <div class="discount-section">
              <div class="discount-input-group">
                <input 
                  type="text" 
                  id="discountInput" 
                  class="discount-input" 
                  placeholder="Enter discount code"
                  maxlength="20"
                />
                <button id="applyDiscount" class="apply-discount-btn">Apply</button>
              </div>
              <div id="discountStatus" class="discount-status"></div>
            </div>
            
            <div class="total">
              <span>Total:</span>
              <span id="totalAmount">€${total.toFixed(2)}</span>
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

        this.shadowRoot.innerHTML = "";
        this.shadowRoot.append(style, elements);
        this.setupEventListeners();
    }

    private setupEventListeners(): void {
        if (!this.shadowRoot) return;

        const modal: HTMLElement | null = this.shadowRoot.querySelector("#removeModal");
        const confirmBtn: HTMLElement | null = this.shadowRoot.querySelector("#confirmRemove");
        const cancelBtn: HTMLElement | null = this.shadowRoot.querySelector("#cancelRemove");
        const discountInput: HTMLInputElement | null = this.shadowRoot.querySelector("#discountInput");
        const applyDiscountBtn: HTMLElement | null = this.shadowRoot.querySelector("#applyDiscount");
        const discountStatus: HTMLElement | null = this.shadowRoot.querySelector("#discountStatus");

        let gameIdToRemove: number | null = null;

        // Remove button clicks
        this.shadowRoot.querySelectorAll(".remove-btn").forEach(btn => {
            btn.addEventListener("click", e => {
                const target: HTMLElement = e.currentTarget as HTMLElement;
                gameIdToRemove = parseInt(target.dataset.gameId || "0");
                modal?.style.setProperty("display", "block");
            });
        });

        // Confirm removal
        confirmBtn?.addEventListener("click", async () => {
            if (gameIdToRemove) {
                const result: cartResponse = await this._cartService.removeFromCart(gameIdToRemove);
                if (result.success) {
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

        // Discount code application
        applyDiscountBtn?.addEventListener("click", async () => {
            await this.handleApplyDiscount(discountInput, applyDiscountBtn, discountStatus);
        });

        // Enter key in discount input
        discountInput?.addEventListener("keypress", async e => {
            if (e.key === "Enter") {
                await this.handleApplyDiscount(discountInput, applyDiscountBtn, discountStatus);
            }
        });
    }

    private async handleApplyDiscount(
        discountInput: HTMLInputElement | null,
        applyBtn: HTMLElement | null,
        statusElement: HTMLElement | null
    ): Promise<void> {
        if (!discountInput || !applyBtn || !statusElement) return;

        const code: string = discountInput.value.trim().toUpperCase();

        if (!code) {
            this.showDiscountStatus(statusElement, "Please enter a discount code", false);
            return;
        }

        // Disable button and show loading state
        applyBtn.textContent = "Applying...";
        if (applyBtn instanceof HTMLButtonElement) {
            applyBtn.disabled = true;
        }

        try {
            const result: ApplyDiscountResponse = await this._discountService.applyDiscountCode(code);

            if (result.success) {
                // Update the total display immediately
                const totalElement: HTMLElement | null = this.shadowRoot?.querySelector("#totalAmount") || null;
                if (totalElement) {
                    totalElement.textContent = `€${result.finalTotal.toFixed(2)}`;
                }

                this.showDiscountStatus(statusElement,
                    `Discount applied! You saved €${result.discountAmount.toFixed(2)}`,
                    true
                );

                // Clear the input
                discountInput.value = "";

                // Hide apply button since discount is applied
                applyBtn.style.display = "none";
                discountInput.style.display = "none";
            }
            else {
                this.showDiscountStatus(statusElement, result.message || "Failed to apply discount code", false);
            }
        }
        catch (error) {
            console.error("Error applying discount:", error);
            this.showDiscountStatus(statusElement, "Network error while applying discount", false);
        }
        finally {
            // Reset button state
            applyBtn.textContent = "Apply";
            if (applyBtn instanceof HTMLButtonElement) {
                applyBtn.disabled = false;
            }
        }
    }

    private showDiscountStatus(statusElement: HTMLElement, message: string, isSuccess: boolean): void {
        statusElement.textContent = message;
        statusElement.className = `discount-status ${isSuccess ? "discount-success" : "discount-error"}`;
        statusElement.style.display = "block";

        // Hide the status message after 5 seconds
        setTimeout(() => {
            if (!isSuccess) { // Only hide error messages automatically
                statusElement.style.display = "none";
            }
        }, 5000);
    }
}

// Register the custom element
window.customElements.define("cart-component", CartComponent);
