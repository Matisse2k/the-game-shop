import { ownedGameList } from "@shared/types";

type userId = {
    userId: number;
};

export abstract class ILibraryService {
    public abstract getGamesByUser(userId: userId): Promise<ownedGameList | undefined>;
}
