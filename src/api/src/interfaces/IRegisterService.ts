import { User } from "@shared/types";

@Interface
export abstract class IRegisterService {
    public abstract createUser(User?: User): Promise<User | undefined>;
}
