import { IUserService } from "@api/interfaces/IUserService";
import { UserService } from "@api/services/UserService";
import { LoggedInUser } from "@shared/types";
import { Request, Response } from "express";

export class UserController {
    private readonly _UserService: IUserService = new UserService();

    /**
     * Retrieves the currently logged-in user's information (username and email).
     *
     * @param req - The Express request object, which includes the userId from the session.
     * @param res - The Express response object used to return the user data.
     * @returns Sends a JSON response containing the user's username and email.
    */
    public async getLoggedInUser(req: Request, res: Response): Promise<void> {
        const userData: LoggedInUser | undefined = await this._UserService.getUserByUserId(
            req.userId
        );
        res.json({
            username: userData?.username,
            email: userData?.email,
        });
    }

    /**
     * Deletes the current user's session and clears the session cookie.
     *
     * @param req - The Express request object, which includes the userId from the session.
     * @param res - The Express response object used to confirm session deletion.
     * @returns Sends a 204 No Content response on success, or 400 Bad Request if deletion fails.
    */
    public async deleteUserSession(req: Request, res: Response): Promise<void> {
        const result: boolean | undefined = await this._UserService.deleteSession(
            req.userId
        );

        if (!result) {
            res.status(400).end();

            return;
        }

        // Clear the cookie
        res.clearCookie("session");

        res.status(204).end();
    }
}
