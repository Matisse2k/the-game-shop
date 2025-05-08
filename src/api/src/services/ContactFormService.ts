import { PoolConnection, ResultSetHeader } from "mysql2/promise";
import { DatabaseService } from "./DatabaseService";
import {
    IContactFormService,
    ContactFormQueryResult,
    ContactFormStatus
} from "@api/interfaces/IContactFormService";

export class ContactFormService implements IContactFormService {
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
                INSERT INTO contact_requests (name, email, message)
                VALUES (?, ?, ?)
                `,
                name,
                email,
                message
            );

            return result.affectedRows > 0 ? result.insertId : undefined;
        }
        catch (e: unknown) {
            throw new Error(`Failed to create contact form entry: ${e}`);
        }
        finally {
            connection.release();
        }
    }

    // ✅ Één formulier ophalen op basis van ID
    public async getContactFormById(id: number): Promise<ContactFormQueryResult | undefined> {
        const connection: PoolConnection = await this._databaseService.openConnection();

        try {
            const result: ContactFormQueryResult[] = await this._databaseService.query<ContactFormQueryResult[]>(
                connection,
                `
                SELECT id, name, email, message, created_at, status
                FROM contact_requests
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

    // ✅ Alle contactformulieren ophalen (bijvoorbeeld voor admin)
    public async getContactForms(): Promise<ContactFormQueryResult[]> {
        const connection: PoolConnection = await this._databaseService.openConnection();

        try {
            const result: ContactFormQueryResult[] = await this._databaseService.query<ContactFormQueryResult[]>(
                connection,
                `
                SELECT id, name, email, message, created_at, status
                FROM contact_requests
                ORDER BY created_at DESC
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

    // ✅ Status bijwerken
    public async updateContactFormStatus(id: number, status: ContactFormStatus): Promise<boolean> {
        const connection: PoolConnection = await this._databaseService.openConnection();

        try {
            const result: ResultSetHeader = await this._databaseService.query<ResultSetHeader>(
                connection,
                `
                UPDATE contact_requests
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
