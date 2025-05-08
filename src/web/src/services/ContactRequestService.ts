import { IContactRequestService } from "@web/interfaces/IContactRequest";

/**
 * This controller demonstrates the use of sessions, cookies and Services.
 *
 * @remarks This class should be removed from the final product!
 */
export class ContactRequestService implements IContactRequestService {
    public async sendContactRequest(): Promise<void> {
        const response: Response = await fetch(`${VITE_API_URL}contact`, {
            method: "POST",
            credentials: "include",
        });

        if (!response.ok) {
            throw new Error("Failed to send contact request");
        }
    }
}
