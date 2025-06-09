import { IRegisterService } from "@web/interfaces/IRegisterService";
import { LoggedInUser, User } from "@shared/types";

/**
 * This controller demonstrates the use of sessions, cookies and Services.
 *
 * @remarks This class should be removed from the final product!
 */
export class RegisterService implements IRegisterService {
    public async checkExistingUser(userData: LoggedInUser): Promise<LoggedInUser | undefined> {
        const response: Response = await fetch(`${VITE_API_URL}check-user`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(userData),
            credentials: "include",
        });

        const user: LoggedInUser | undefined = await response.json() as unknown as LoggedInUser | undefined;

        return user;
    }

    public async createUser(User: User): Promise<User | undefined> {
        const response: Response = await fetch(`${VITE_API_URL}register`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(User),
            credentials: "include",
        });

        const user: User | undefined = await response.json() as unknown as User | undefined;

        return user;
    }
}
