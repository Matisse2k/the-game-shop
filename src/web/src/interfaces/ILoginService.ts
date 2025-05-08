import { UserLogin } from "@shared/types";

type LoginResult = {
    result: string;
};

export abstract class ILoginService {
    public abstract loginUser(userData: UserLogin): Promise<LoginResult | undefined>;
}
