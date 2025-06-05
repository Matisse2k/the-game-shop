import { IUserService } from "@api/interfaces/IUserService";
import { UserService } from "@api/services/UserService";
import { LoggedInUser } from "@shared/types";
import { Request, Response } from "express";

export class UserController {
    private readonly _UserService: IUserService = new UserService();

    public async getLoggedInUser(req: Request, res: Response): Promise<void> {
        const userData: LoggedInUser | undefined = await this._UserService.getUserByUserId(
            req.userId
        );
        res.json({
            username: userData?.username,
            email: userData?.email,
        });
    }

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
