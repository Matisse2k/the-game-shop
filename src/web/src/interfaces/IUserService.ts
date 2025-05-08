import { LoggedInUser } from "@shared/types";

export abstract class IUserService {
    public abstract getUser(): Promise<LoggedInUser | undefined>;
}
