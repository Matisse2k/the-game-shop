declare global {
    const VITE_API_PRICE_URL: string;
    namespace Express {
        export interface Request {
            sessionId?: string;
            userId?: number;
        }
    }
}

export { };
