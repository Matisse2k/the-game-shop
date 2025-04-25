import { ILoginService } from "@web/interfaces/ILoginService";
import { UserLogin } from "@shared/types";

type LoginResult = {
    result: string;
};

/**
 * This controller demonstrates the use of sessions, cookies and Services.
 *
 * @remarks This class should be removed from the final product!
 */
export class LoginService implements ILoginService {
    public async loginUser(userData: UserLogin): Promise<LoginResult | undefined> {
        const response: Response = await fetch(`${VITE_API_URL}login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(userData),
            credentials: "include",
        });

        const LoginResult: LoginResult | undefined = response.json() as unknown as LoginResult | undefined;

        return LoginResult;
    }
}
