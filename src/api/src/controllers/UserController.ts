import { IUserService } from "@api/interfaces/IUserService";
import { UserService } from "@api/services/UserService";
import { LoggedInUser } from "@shared/types";
import { Request, Response } from "express";

export class UserController {
    private readonly _UserService: IUserService = new UserService();

    public async checkIfUserExists(req: Request, res: Response): Promise<void> {
        if (req.userId) {
            const userData: LoggedInUser | undefined = await this._UserService.getUserByUserId(
                req.userId
            );
            res.json({
                username: userData?.username,
                email: userData?.email,
            });
        }
        return;
    }
}
