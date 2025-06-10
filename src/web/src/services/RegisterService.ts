import { IRegisterService } from "@web/interfaces/IRegisterService";
import { LoggedInUser, User } from "@shared/types";

export class RegisterService implements IRegisterService {
    public async checkExistingUser(userData: LoggedInUser): Promise<LoggedInUser | undefined> {
        try {
            const response: Response = await fetch(`${VITE_API_URL}check-user`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(userData),
                credentials: "include",
            });

            if (!response.ok) {
                throw new Error(`Server error: ${response.status} ${response.statusText}`);
            }

            const user: LoggedInUser | undefined = await response.json() as LoggedInUser | undefined;
            return user;
        }
        catch (error) {
            console.error("Error checking existing user:", error);
            throw error;
        }
    }

    public async createUser(user: User): Promise<User | undefined> {
        try {
            const response: Response = await fetch(`${VITE_API_URL}register`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(user),
                credentials: "include",
            });

            if (!response.ok) {
                const errorText: string = await response.text();
                throw new Error(`Server error: ${response.status} ${response.statusText} - ${errorText}`);
            }

            const createdUser: User | undefined = await response.json() as User | undefined;

            if (!createdUser) {
                throw new Error("User creation failed - no user returned from server");
            }

            return createdUser;
        }
        catch (error) {
            console.error("Error creating user:", error);
            throw error;
        }
    }
}
