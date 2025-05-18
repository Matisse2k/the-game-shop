export abstract class IGetWishlistService {
    public abstract getAllWishlistItems(): Promise<WishlistItem[]>;
}

export interface WishlistItem {
    id: number;
    title: string;
    description: string;
    image: string;
    price: number;
    genre: string;
}
