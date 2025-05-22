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
};

export type LoggedInUser = {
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
