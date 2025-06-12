import { LoggedInUser } from "@shared/types";

/**
 * Interface defining user-related service operations.
*/
export abstract class IUserService {
    /**
     * Fetches the user from the database.
     *
     * @returns A `LoggedInUser` object containing the user's data, or `undefined` if the user is not found.
    */
    public abstract getUser(): Promise<LoggedInUser | undefined>;
    /**
     * Deletes the user session from the database.
     *
     * @returns A boolean (true or false) depending on whether the api call successful.
    */
    public abstract deleteUserSession(): Promise<boolean | undefined>;
}
