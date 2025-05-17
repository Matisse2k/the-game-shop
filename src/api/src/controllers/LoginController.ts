import { ILoginService } from "@api/interfaces/ILoginService";
import { LoginService } from "@api/services/LoginService";
import { UserLogin } from "@shared/types";
import { Request, Response } from "express";

export class LoginController {
    private readonly _LoginService: ILoginService = new LoginService();

    public async loginUser(req: Request, res: Response): Promise<boolean> {
        const userInput: UserLogin = req.body as UserLogin;
        const result: number | undefined = await this._LoginService.getUserByUsernameAndPassword(
            userInput.username,
            userInput.password
        );

        if (!result) {
            res
                .json({
                    result: "",
                });
            return false;
        }
        // Assign userId to session after login
        const sessionId: string | undefined = await this._LoginService.createSession(
            result
        );

        if (!sessionId) {
            res
                .json({
                    result: "",
                });
            return false;
        }
        res
            .cookie("session", sessionId)
            .json({
                result: result,
                sessionId: sessionId,
            });

        return true;
    }
}
