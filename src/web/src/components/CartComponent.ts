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
        * { 
          box-sizing: border-box; 
          margin: 0; 
          padding: 0; 
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }

        .shopping-cart {
          max-width: 1200px;
          margin: 0 auto;
          padding: 2rem 20px;
        }
        
        h1 {
          font-size: 2.2rem;
          font-weight: 600;
          margin-bottom: 2rem;
          color: rgb(255, 255, 255);
          text-align: center;
          position: relative;
          padding-bottom: 0.5rem;
        }
        
        h1::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 80px;
          height: 3px;
          background-color: #ecae20;
        }
        
        .cart-container {
          display: flex;
          gap: 2rem;
          flex-wrap: wrap;
        }
        
        .cart-items {
          flex: 3;
          background: white;
          padding: 2rem;
          border-radius: 20px;
          min-height: 300px;
          display: flex;
          flex-direction: column;
          box-shadow: 0 8px 25px rgba(55, 62, 152, 0.15);
          transition: box-shadow 0.3s ease;
        }
        
        .cart-items:hover {
          box-shadow: 0 12px 35px rgba(55, 62, 152, 0.2);
        }
        
        .empty-cart {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          flex: 1;
          text-align: center;
          color: #888;
          padding: 3rem;
        }
        
        .empty-cart-icon {
          font-size: 120px;
          margin-bottom: 1.5rem;
          opacity: 0.5;
          color: #373e98;
        }
        
        .empty-cart h3 {
          font-size: 1.8rem;
          margin-bottom: 0.5rem;
          color: #373e98;
          font-weight: 600;
        }
        
        .empty-cart p {
          font-size: 1.1rem;
          color: #888;
        }
        
        .item {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          margin-bottom: 2rem;
          border-bottom: 1px solid rgba(55, 62, 152, 0.1);
          padding-bottom: 1.5rem;
          transition: transform 0.3s ease;
        }
        
        .item:hover {
          transform: translateY(-2px);
        }
        
        .item img {
          width: 180px;
          height: 120px;
          border-radius: 15px;
          object-fit: cover;
          box-shadow: 0 4px 15px rgba(0,0,0,0.1);
          transition: transform 0.3s ease;
        }
        
        .item img:hover {
          transform: scale(1.05);
        }
        
        .info { 
          flex: 1; 
        }
        
        .info h3 {
          color: #373e98;
          font-size: 1.3rem;
          font-weight: 600;
          margin-bottom: 0.5rem;
        }
        
        .price {
          font-weight: bold;
          background: linear-gradient(135deg, #ecae20, #f4c430);
          color: white;
          padding: 0.75rem 1.25rem;
          border-radius: 25px;
          font-size: 1.1rem;
          box-shadow: 0 4px 12px rgba(236, 174, 32, 0.3);
          text-shadow: 1px 1px 2px rgba(0,0,0,0.2);
        }
        
        .remove-btn {
          background: linear-gradient(135deg, #ff6b6b, #ff5252);
          color: white;
          border: none;
          border-radius: 50%;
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
          transform: translateY(-2px) scale(1.05);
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
          background: linear-gradient(135deg, #373e98, #4a5bc4);
          color: white;
          padding: 2rem;
          border-radius: 20px;
          box-shadow: 0 8px 25px rgba(55, 62, 152, 0.3);
          min-height: fit-content;
        }
        
        .order-summary h2 {
          font-size: 1.8rem;
          font-weight: 600;
          margin-bottom: 1.5rem;
          text-align: center;
          position: relative;
          padding-bottom: 0.5rem;
        }
        
        .order-summary h2::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 60px;
          height: 2px;
          background-color: #ecae20;
        }
        
        .shipping-line {
          color: rgba(255,255,255,0.8);
          margin: 1rem 0;
          font-size: 1rem;
        }
        
        /* Discount Code Section */
        .discount-section {
          margin: 1.5rem 0;
          padding: 1.5rem 0;
          border-top: 1px solid rgba(255,255,255,0.2);
          border-bottom: 1px solid rgba(255,255,255,0.2);
        }
        
        .discount-input-group {
          display: flex;
          gap: 0.75rem;
          margin-bottom: 1rem;
        }
        
        .discount-input {
          flex: 1;
          padding: 0.875rem;
          border: 2px solid rgba(255,255,255,0.3);
          border-radius: 25px;
          font-size: 0.95rem;
          text-transform: uppercase;
          background: rgba(255,255,255,0.1);
          color: white;
          transition: all 0.3s ease;
        }
        
        .discount-input::placeholder {
          color: rgba(255,255,255,0.6);
        }
        
        .discount-input:focus {
          outline: none;
          border-color: #ecae20;
          background: rgba(255,255,255,0.15);
          box-shadow: 0 0 0 3px rgba(236, 174, 32, 0.2);
        }
        
        .apply-discount-btn {
          background: linear-gradient(135deg, #ecae20, #f4c430);
          color: #373e98;
          border: none;
          border-radius: 25px;
          padding: 0.875rem 1.5rem;
          cursor: pointer;
          font-weight: bold;
          transition: all 0.3s ease;
          white-space: nowrap;
          box-shadow: 0 4px 12px rgba(236, 174, 32, 0.3);
        }
        
        .apply-discount-btn:hover {
          background: linear-gradient(135deg, #f4c430, #ecae20);
          transform: translateY(-2px);
          box-shadow: 0 6px 16px rgba(236, 174, 32, 0.4);
        }
        
        .apply-discount-btn:disabled {
          background: #6c757d;
          cursor: not-allowed;
          transform: none;
          box-shadow: none;
        }
        
        .discount-status {
          font-size: 0.9rem;
          margin-top: 0.75rem;
          padding: 0.75rem;
          border-radius: 15px;
          display: none;
          text-align: center;
        }
        
        .discount-success {
          background: rgba(40, 167, 69, 0.2);
          color: #28a745;
          border: 1px solid rgba(40, 167, 69, 0.3);
        }
        
        .discount-error {
          background: rgba(220, 53, 69, 0.2);
          color: #ff6b6b;
          border: 1px solid rgba(220, 53, 69, 0.3);
        }
        
        .total {
          display: flex;
          justify-content: space-between;
          margin-top: 1.5rem;
          font-size: 1.4rem;
          font-weight: bold;
          padding-top: 1rem;
          border-top: 1px solid rgba(255,255,255,0.3);
        }
        
        .checkout {
          background: linear-gradient(135deg, #ecae20, #f4c430);
          color: #373e98;
          width: 100%;
          padding: 1rem;
          margin-top: 1.5rem;
          border: none;
          border-radius: 25px;
          cursor: pointer;
          font-weight: bold;
          font-size: 1.1rem;
          transition: all 0.3s ease;
          box-shadow: 0 4px 15px rgba(236, 174, 32, 0.3);
        }
        
        .checkout:hover {
          background: linear-gradient(135deg, #f4c430, #ecae20);
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(236, 174, 32, 0.4);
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
          backdrop-filter: blur(5px);
        }
        
        .modal-content {
          background: linear-gradient(135deg, white, #f8f9fa);
          margin: 15% auto;
          padding: 2rem;
          border-radius: 20px;
          width: 350px;
          text-align: center;
          box-shadow: 0 20px 40px rgba(0,0,0,0.3);
        }
        
        .modal-content p {
          color: #373e98;
          font-size: 1.1rem;
          margin-bottom: 1.5rem;
          font-weight: 500;
        }
        
        .modal-buttons {
          margin-top: 1.5rem;
          display: flex;
          gap: 1rem;
          justify-content: center;
        }
        
        .modal-btn {
          padding: 0.75rem 1.5rem;
          border: none;
          border-radius: 25px;
          cursor: pointer;
          font-weight: bold;
          font-size: 1rem;
          transition: all 0.3s ease;
        }
        
        .modal-btn.yes {
          background: linear-gradient(135deg, #ff6b6b, #ff5252);
          color: white;
          box-shadow: 0 4px 12px rgba(255, 107, 107, 0.3);
        }
        
        .modal-btn.yes:hover {
          background: linear-gradient(135deg, #ff5252, #e53935);
          transform: translateY(-2px);
          box-shadow: 0 6px 16px rgba(255, 107, 107, 0.4);
        }
        
        .modal-btn.no {
          background: linear-gradient(135deg, #6c757d, #5a6268);
          color: white;
          box-shadow: 0 4px 12px rgba(108, 117, 125, 0.3);
        }
        
        .modal-btn.no:hover {
          background: linear-gradient(135deg, #5a6268, #495057);
          transform: translateY(-2px);
          box-shadow: 0 6px 16px rgba(108, 117, 125, 0.4);
        }

        @media (max-width: 768px) {
          .cart-container {
            flex-direction: column;
          }
          
          .cart-items {
            padding: 1.5rem;
          }
          
          .item {
            flex-direction: column;
            text-align: center;
          }
          
          .item img {
            width: 150px;
            height: 100px;
          }
          
          .order-summary {
            padding: 1.5rem;
          }
          
          h1 {
            font-size: 1.8rem;
          }
        }

        @media (max-width: 480px) {
          .shopping-cart {
            padding: 1rem 15px;
          }
          
          .discount-input-group {
            flex-direction: column;
            gap: 0.5rem;
          }
          
          .apply-discount-btn {
            width: 100%;
          }
          
          .modal-content {
            width: 300px;
            padding: 1.5rem;
          }
          
          .modal-buttons {
            flex-direction: column;
            gap: 0.75rem;
          }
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
