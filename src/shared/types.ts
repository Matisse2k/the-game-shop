/**
 * Represents a session
 */
export type SessionResponse = {
    /** ID of the session */
    sessionId: string;
};

/**
 * Represents a welcome message
 */
export type WelcomeResponse = {
    /** Contents of the welcome message */
    message: string;
};

/**
 * Represents a secret message
 */
export type SecretResponse = {
    /** ID of the session */
    sessionId: string;
    /** ID of the user */
    userId: string;
};

/**
 * Creates User types
 */
export type User = {
    username: string;
    email: string;
    password: string;
    id?: string; // Optional id property
};

export type LoggedInUser = {
    id: string;
    username: string;
    email: string;
};

export type UserLogin = {
    username: string;
    password: string;
};

export type UserSession = {
    id: string;
};

export interface Game {
    id: number;
    title: string;
    description: string;
    image: string;
    price: number;
    genre: string;
    url: string;
}

export type ownedGame = {
    id: number;
    user_id: number;
    game_id: number;
};

export type ownedGameList = {
    games: ownedGame[];
};

export type Cart = {
    game_id: number;
};

export type cartResponse = {
    success: boolean;
    message?: string;
};

export type CartItemDetail = {
    id: number;
    title: string;
    image: string;
    price: number;
};

export type GetCartResponse = {
    success: boolean;
    items: CartItemDetail[];
    total: number; // Voeg total toe als verplicht veld
};

/**
 * Represents a discount code from the external API
 */
export type DiscountCode = {
    /** Discount amount in the specified currency */
    amount: number;
    /** Unique discount code identifier */
    code: string;
    /** Currency of the discount (e.g., "EURO") */
    currency: string;
    /** Date when the discount code expires */
    validUntil: string;
    /** Date when the discount code was created */
    createdOn: string;
    /** Date when the discount code was used (null if unused) */
    usedOn: string | null;
    /** Whether the discount code is currently valid */
    valid: boolean;
};

/**
 * Response from discount code validation
 */
export type DiscountCodeResponse = {
    success: boolean;
    discountCode?: DiscountCode;
    message?: string;
};

/**
 * Response from applying discount code
 */
export type ApplyDiscountResponse = {
    success: boolean;
    discountCode?: DiscountCode;
    originalTotal: number;
    discountAmount: number;
    finalTotal: number;
    message?: string;
};
