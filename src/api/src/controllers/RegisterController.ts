import { IRegisterService } from "@api/interfaces/IRegisterService";
import { RegisterService } from "@api/services/RegisterService";
import { Request, Response } from "express";
import { LoggedInUser, User } from "@shared/types";

export class RegisterController {
    private readonly _registerService: IRegisterService = new RegisterService();

    public async checkExistingUser(req: Request, res: Response): Promise<boolean> {
        const request: LoggedInUser = req.body as LoggedInUser;

        const userData: LoggedInUser | undefined = await this._registerService.checkExistingUser(
            request.username,
            request.email
        );

        if (!userData) {
            return false;
        }

        res.json({
            username: userData.username,
            email: userData.email,
        });

        return true;
    }

    public async createUser(req: Request, res: Response): Promise<void> {
        const request: User = req.body as User;

        const saveUser: User | undefined = await this._registerService.createUser(
            request
        );

        res.json(saveUser);
    }
}
