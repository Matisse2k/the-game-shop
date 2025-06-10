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
}

export type ownedGame = {
    id: number;
    user_id: number;
    game_id: number;
};

export type ownedGameList = {
    games: ownedGame[];
};
