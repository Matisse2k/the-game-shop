export type ContactFormStatus = "new" | "read" | "archived";

export type ContactFormQueryResult = {
    id: number;
    name: string;
    email: string;
    message: string;
    created: Date;
    status: ContactFormStatus;
};

export interface IContactFormService {
    createContactForm(name: string, email: string, message: string): Promise<number | undefined>;
    getContactFormById(id: number): Promise<ContactFormQueryResult | undefined>;
    getContactForms(): Promise<ContactFormQueryResult[]>;
    updateContactFormStatus(id: number, status: ContactFormStatus): Promise<boolean>;
}
