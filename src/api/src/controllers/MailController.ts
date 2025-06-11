import { Request, Response } from "express";
import { MailService } from "../services/MailService";

// Interface voor verificatiecode opslag
interface VerificationCode {
    code: string;
    email: string;
    name: string;
    timestamp: number;
    expires: number;
}

export class MailController {
    private mailService: MailService = new MailService();
    // In-memory opslag voor verificatiecodes (in productie zou je een database gebruiken)
    private verificationCodes: Map<string, VerificationCode> = new Map();

    // Cleanup interval voor verlopen codes
    private cleanupInterval: NodeJS.Timeout;

    public constructor() {
        // Cleanup verlopen codes elke 5 minuten
        this.cleanupInterval = setInterval(() => {
            this.cleanupExpiredCodes();
        }, 5 * 60 * 1000);
    }

    public async sendVerificationEmail(req: Request, res: Response): Promise<void> {
        try {
            const { toEmail, toName } = req.body as { toEmail: string; toName: string };

            // Validatie
            if (!toEmail || !toName) {
                res.status(400).json({
                    success: false,
                    message: "Verplichte velden ontbreken: toEmail of toName",
                });
                return;
            }

            // Email validatie
            const emailRegex: RegExp = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(toEmail)) {
                res.status(400).json({
                    success: false,
                    message: "Ongeldig email adres",
                });
                return;
            }

            // Genereer een willekeurige 4-cijferige code
            const code: string = Math.floor(1000 + Math.random() * 9000).toString();
            const timestamp: number = Date.now();
            const expires: number = timestamp + (10 * 60 * 1000); // 10 minuten geldig

            // Verstuur de email
            await this.mailService.sendVerificationEmail(toEmail, code, toName);

            // Sla de verificatiecode op
            this.verificationCodes.set(toEmail, {
                code,
                email: toEmail,
                name: toName,
                timestamp,
                expires,
            });

            console.log(`Verification code sent to ${toEmail}: ${code}`);

            res.status(200).json({
                success: true,
                message: "Verificatie email succesvol verzonden",
                // Voor development/testing doeleinden - verwijder in productie
                debugCode: process.env.NODE_ENV === "development" ? code : undefined,
            });
        }
        catch (error) {
            console.error("Error sending verification email:", error);
            res.status(500).json({
                success: false,
                message: "Fout bij het verzenden van de verificatie email",
                error: error instanceof Error ? error.message : "Onbekende fout",
            });
        }
    }

    public verifyCode(req: Request, res: Response): void {
        try {
            const { email, code } = req.body as { email: string; code: string };

            // Validatie
            if (!email || !code) {
                res.status(400).json({
                    success: false,
                    message: "Email en code zijn verplicht",
                });
                return;
            }

            // Zoek de verificatiecode
            const storedVerification: VerificationCode | undefined = this.verificationCodes.get(email);

            if (!storedVerification) {
                res.status(404).json({
                    success: false,
                    message: "Geen verificatiecode gevonden voor dit email adres",
                });
                return;
            }

            // Controleer of de code is verlopen
            if (Date.now() > storedVerification.expires) {
                this.verificationCodes.delete(email);
                res.status(410).json({
                    success: false,
                    message: "Verificatiecode is verlopen. Vraag een nieuwe code aan.",
                });
                return;
            }

            // Controleer of de code correct is
            if (storedVerification.code !== code.trim()) {
                res.status(401).json({
                    success: false,
                    message: "Ongeldige verificatiecode",
                });
                return;
            }

            // Code is geldig - verwijder uit opslag
            this.verificationCodes.delete(email);

            res.status(200).json({
                success: true,
                message: "Email succesvol geverifieerd",
                verified: true,
                email: email,
                name: storedVerification.name,
            });
        }
        catch (error) {
            console.error("Error verifying code:", error);
            res.status(500).json({
                success: false,
                message: "Fout bij het verifiëren van de code",
                error: error instanceof Error ? error.message : "Onbekende fout",
            });
        }
    }

    public async resendVerificationCode(req: Request, res: Response): Promise<void> {
        try {
            const { email } = req.body as { email: string };

            if (!email) {
                res.status(400).json({
                    success: false,
                    message: "Email is verplicht",
                });
                return;
            }

            // Zoek bestaande verificatiecode
            const existingVerification: VerificationCode | undefined = this.verificationCodes.get(email);

            if (!existingVerification) {
                res.status(404).json({
                    success: false,
                    message: "Geen actieve verificatie gevonden voor dit email adres",
                });
                return;
            }

            // Verstuur nieuwe code door de sendVerificationEmail functie aan te roepen
            req.body = {
                toEmail: email,
                toName: existingVerification.name,
            };

            await this.sendVerificationEmail(req, res);
        }
        catch (error) {
            console.error("Error resending verification code:", error);
            res.status(500).json({
                success: false,
                message: "Fout bij het opnieuw versturen van de verificatiecode",
                error: error instanceof Error ? error.message : "Onbekende fout",
            });
        }
    }

    public getVerificationStatus(req: Request, res: Response): void {
        try {
            const { email } = req.query as { email: string };

            if (!email) {
                res.status(400).json({
                    success: false,
                    message: "Email parameter is verplicht",
                });
                return;
            }

            const verification: VerificationCode | undefined = this.verificationCodes.get(email);

            if (!verification) {
                res.status(404).json({
                    success: false,
                    hasActiveCode: false,
                    message: "Geen actieve verificatiecode",
                });
                return;
            }

            const isExpired: boolean = Date.now() > verification.expires;

            if (isExpired) {
                this.verificationCodes.delete(email);
                res.status(410).json({
                    success: false,
                    hasActiveCode: false,
                    message: "Verificatiecode is verlopen",
                });
                return;
            }

            const timeRemaining: number = Math.ceil((verification.expires - Date.now()) / 1000);

            res.status(200).json({
                success: true,
                hasActiveCode: true,
                timeRemaining: timeRemaining,
                message: `Verificatiecode is nog ${Math.ceil(timeRemaining / 60)} minuten geldig`,
            });
        }
        catch (error) {
            console.error("Error getting verification status:", error);
            res.status(500).json({
                success: false,
                message: "Fout bij het ophalen van verificatie status",
                error: error instanceof Error ? error.message : "Onbekende fout",
            });
        }
    }

    private cleanupExpiredCodes(): void {
        const now: number = Date.now();
        let cleanedCount: number = 0;

        for (const [email, verification] of this.verificationCodes.entries()) {
            if (now > verification.expires) {
                this.verificationCodes.delete(email);
                cleanedCount++;
            }
        }

        if (cleanedCount > 0) {
            console.log(`Cleaned up ${cleanedCount} expired verification codes`);
        }
    }

    // Cleanup resources
    public destroy(): void {
        clearInterval(this.cleanupInterval);
    }
}
