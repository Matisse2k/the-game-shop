import { LoggedInUser } from "@shared/types";

@Interface
export abstract class IUserService {
    public abstract getUserByUserId(userId: number | undefined): Promise<LoggedInUser | undefined>;
    public abstract deleteSession(userId: number | undefined): Promise<boolean>;
}
