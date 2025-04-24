import { IRegisterService } from "@web/interfaces/IRegisterService";
import { User } from "@shared/types";

/**
 * This controller demonstrates the use of sessions, cookies and Services.
 *
 * @remarks This class should be removed from the final product!
 */
export class RegisterService implements IRegisterService {
    public async createUser(User: User): Promise<User | undefined> {
        const response: Response = await fetch(`${VITE_API_URL}register`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(User),
            credentials: "include",
        });

        const user: User | undefined = response.json() as unknown as User | undefined;

        return user;
    }
}
