import { UserLogin } from "@shared/types";

export abstract class ILoginService {
    public abstract loginUser(userData: UserLogin): Promise<void>;
}
