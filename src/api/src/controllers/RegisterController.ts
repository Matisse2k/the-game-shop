import { IRegisterService } from "@api/interfaces/IRegisterService";
import { RegisterService } from "@api/services/RegisterService";
import { Request, Response } from "express";
import { User } from "@shared/types";

export class RegisterController {
    private readonly _registerService: IRegisterService = new RegisterService();

    public async createUser(req: Request, res: Response): Promise<void> {
        const request: User = req.body as User;

        const saveUser: User | undefined = await this._registerService.createUser(
            request
        );

        res.json(saveUser);
    }
}
