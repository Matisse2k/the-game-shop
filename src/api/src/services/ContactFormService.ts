import { ISessionService } from "@api/interfaces/ISessionService";
import { PoolConnection, ResultSetHeader } from "mysql2/promise";
import { DatabaseService } from "./DatabaseService";

type ContactFormQueryResult = {
    id: number;
    name: string;
    email: string;
    message: string;
    created: Date;
    status: "new" | "read" | "archived";
};

export class ContactFormService implements ISessionService {
    private readonly _databaseService: DatabaseService = new DatabaseService();

    // ✅ Nieuw contactformulier opslaan
    public async createContactForm(
        name: string,
        email: string,
        message: string
    ): Promise<number | undefined> {
        const connection: PoolConnection = await this._databaseService.openConnection();

        try {
            const result: ResultSetHeader = await this._databaseService.query<ResultSetHeader>(
                connection,
                `
                INSERT INTO contact_form (name, email, message)
                VALUES (?, ?, ?)
                `,
                name,
                email,
                message
            );

            return result.affectedRows > 0 ? result.insertId : undefined;
        } catch (e: unknown) {
            throw new Error(`Failed to create contact form entry: ${e}`);
        } finally {
            connection.release();
        }
    }

    // ✅ Één formulier ophalen op basis van ID
    public async getContactFormById(id: number): Promise<ContactFormQueryResult | undefined> {
        const connection: PoolConnection = await this._databaseService.openConnection();

        try {
            const result = await this._databaseService.query<ContactFormQueryResult[]>(
                connection,
                `
                SELECT id, name, email, message, created, status
                FROM contact_form
                WHERE id = ?
                `,
                id
            );

            return result.length === 1 ? result[0] : undefined;
        }
        catch (e: unknown) {
            throw new Error(`Failed to get contact form entry: ${e}`);
        }
        finally {
            connection.release();
        }
    }

    // ✅ Alle contactformulieren ophalen (voor admin bijvoorbeeld)
    public async getContactForms(): Promise<ContactFormQueryResult[]> {
        const connection: PoolConnection = await this._databaseService.openConnection();

        try {
            const result = await this._databaseService.query<ContactFormQueryResult[]>(
                connection,
                `
                SELECT id, name, email, message, created, status
                FROM contact_form
                ORDER BY created DESC
                `
            );

            return result;
        }
        catch (e: unknown) {
            throw new Error(`Failed to get contact form entries: ${e}`);
        }
        finally {
            connection.release();
        }
    }

    // ✅ Status updaten (bijvoorbeeld als een admin het bericht heeft gelezen)
    public async updateContactFormStatus(id: number, status: "new" | "read" | "archived"): Promise<boolean> {
        const connection: PoolConnection = await this._databaseService.openConnection();

        try {
            const result: ResultSetHeader = await this._databaseService.query<ResultSetHeader>(
                connection,
                `
                UPDATE contact_form
                SET status = ?
                WHERE id = ?
                `,
                status,
                id
            );

            return result.affectedRows > 0;
        }
        catch (e: unknown) {
            throw new Error(`Failed to update contact form entry: ${e}`);
        }
        finally {
            connection.release();
        }
    }
}
