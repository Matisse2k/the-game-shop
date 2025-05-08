import { LoggedInUser, User } from "@shared/types";

@Interface
export abstract class IRegisterService {
    public abstract createUser(User?: User): Promise<User | undefined>;
    public abstract checkExistingUser(username: string, email: string): Promise<LoggedInUser | undefined>;
}
