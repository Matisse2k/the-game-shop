import { LoggedInUser, User } from "@shared/types";

export abstract class IRegisterService {
    public abstract createUser(User?: User): Promise<User | undefined>;
    public abstract checkExistingUser(userData: LoggedInUser): Promise<LoggedInUser | undefined>;
}
