import { IUserService } from "@web/interfaces/IUserService";
import { LoggedInUser } from "@shared/types";

export class UserService implements IUserService {
    /**
     * Fetches the user from the database.
     *
     * @returns A `LoggedInUser` object containing the user's data, or `undefined` if the user is not found.
     * @throws An error if the api call fails.
    */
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

    /**
     * Deletes the user session from the database.
     *
     * @returns A boolean (true or false) depending on whether the api call successful.
     * @throws An error if the api call fails.
    */
    public async deleteUserSession(): Promise<boolean | undefined> {
        const response: Response = await fetch(`${VITE_API_URL}usersession`, {
            method: "DELETE",
            credentials: "include",
        });
        if (!response.ok) {
            console.error("Failed to fetch user data:", response.statusText);
            return false;
        }

        return true;
    }
}
