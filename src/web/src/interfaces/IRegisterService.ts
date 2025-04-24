import { User } from "@shared/types";

export abstract class IRegisterService {
    public abstract createUser(User?: User): Promise<User | undefined>;
}
