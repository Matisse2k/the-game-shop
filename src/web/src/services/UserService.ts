import { IUserService } from "@web/interfaces/IUserService";
import { LoggedInUser } from "@shared/types";

export class UserService implements IUserService {
    public async getUser(): Promise<LoggedInUser | undefined> {
        const response: Response = await fetch(`${VITE_API_URL}user`, {
            credentials: "include",
        });

        if (!response.ok) {
            console.error("Failed to fetch user data:", response.statusText);
            return undefined;
        }

        const LoggedInUser: LoggedInUser | undefined = response.json() as unknown as LoggedInUser | undefined;

        return LoggedInUser;
    }

    public async deleteUserSession(): Promise<void> {
        await fetch(`${VITE_API_URL}usersession`, {
            method: "DELETE",
            credentials: "include",
        });
    }
}
