import { LoggedInUser } from "@shared/types";

/**
 * Interface defining user-related service operations.
 */
@Interface
export abstract class IUserService {
    /**
     * Retrieves a user's information (username and email) by their user id.
     *
     * @param userId - The id of the user.
     * @returns A `LoggedInUser` object containing the user's data, or `undefined` if the user is not found.
     * @throws An error if the database query fails.
    */
    public abstract getUserByUserId(userId: number | undefined): Promise<LoggedInUser | undefined>;
    /**
     * Deletes the user session (logout) for the specified user id.
     *
      * @param userId - The id of the user whose session should be deleted.
      * @returns `true` if the session was successfully deleted, or `false` if no rows were affected.
      * @throws An error if the database query fails.
    */
    public abstract deleteSession(userId: number | undefined): Promise<boolean>;
}
