import { Request, Response } from "express";
import { ContactFormService } from "@api/services/ContactFormService";

export class ContactFormController {
    private readonly _contactFormService = new ContactFormService();

    // POST /api/contact
    public async createContactForm(req: Request, res: Response): Promise<void> {
        interface ContactFormRequestBody {
            name: string;
            email: string;
            message: string;
        }

        const { name, email, message }: ContactFormRequestBody = req.body as ContactFormRequestBody;
        console.log("Ontvangen request body:", req.body);

        if (!name || !email || !message) {
            res.status(400).json({ error: "Alle velden zijn verplicht." });
            return;
        }

        try {
            const insertId: number | undefined = await this._contactFormService.createContactForm(name, email, message);

            if (insertId === undefined) {
                res.status(500).json({ error: "Opslaan mislukt." });
                return;
            }

            if (!insertId) {
                res.status(500).json({ error: "Opslaan mislukt." });
                return;
            }

            res.status(201).json({ success: true, id: insertId });
        }
        catch (error) {
            res.status(500).json({ error: (error as Error).message });
            console.log(req.body);
        }
    }

    // GET /api/contact/:id
    // public async getContactFormById(req: Request, res: Response): Promise<void> {
    //     const id: number = parseInt(req.params.id);

    //     if (isNaN(id)) {
    //         res.status(400).json({ error: "Ongeldig ID" });
    //         return;
    //     }

    //     try {
    //         const form: ContactForm | null = await this._contactFormService.getContactFormById(id);

    //         if (!form) {
    //             res.status(404).json({ error: "Niet gevonden" });
    //             return;
    //         }

    //         res.json(form);
    //     }
    //     catch (error) {
    //         res.status(500).json({ error: (error as Error).message });
    //     }
    // }

    // GET /api/contact
    // public async getAllContactForms(_req: Request, res: Response): Promise<void> {
    //     try {
    //         const forms: ContactForm[] = await this._contactFormService.getContactForms();
    //         res.json(forms);
    //     }
    //     catch (error) {
    //         res.status(500).json({ error: (error as Error).message });
    //     }
    // }

    // PUT /api/contact/:id/status
    // public async updateStatus(req: Request, res: Response): Promise<void> {
    //     const id: number = parseInt(req.params.id);
    //     const { status }: { status: ContactFormStatus } = req.body;

    //     if (isNaN(id) || !["new", "read", "archived"].includes(String(status))) {
    //         res.status(400).json({ error: "Ongeldige input" });
    //         return;
    //     }

    //     try {
    //         const success: boolean = await this._contactFormService.updateContactFormStatus(id, status);

    //         if (!success) {
    //             res.status(404).json({ error: "Formulier niet gevonden of niet geüpdatet" });
    //             return;
    //         }

    //         res.status(200).json({ success: true });
    //     }
    //     catch (error) {
    //         res.status(500).json({ error: (error as Error).message });
    //     }
    // }
}
