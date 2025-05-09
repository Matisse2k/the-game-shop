import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { ContactFormComponent } from '@web/components/ContactFormComponent';


vi.mock('@web/services/ContactRequestService'); // Mock de ContactRequestService

describe('ContactFormComponent', () => {
    let contactFormComponent: ContactFormComponent;
    let sendContactRequestButton: HTMLElement;

    beforeEach(() => {
        contactFormComponent = new ContactFormComponent();
        document.body.appendChild(contactFormComponent); // Voeg de component toe aan de DOM
        sendContactRequestButton = contactFormComponent.shadowRoot?.querySelector('#send-contact-request-button')!;
    });

    afterEach(() => {
        contactFormComponent.remove(); // Verwijder de component na elke test
    });

    it('moet een event dispatchen wanneer de knop wordt geklikt', async () => {
        // Stel in dat de mock van de service een gesimuleerde succesvolle reactie geeft
        const mockSendContactRequest = vi.fn().mockResolvedValue(true);
        (contactFormComponent as any)._contactRequestService.sendContactRequest = mockSendContactRequest;

        // Maak een mock voor het event
        const eventListener = vi.fn();
        contactFormComponent.addEventListener('ContactRequestSent', eventListener);

        // Simuleer de klik op de knop
        sendContactRequestButton.click();

        // Wacht even om ervoor te zorgen dat het event wordt verstuurd
        await new Promise(process.nextTick);

        // Controleer of de mock van de service is aangeroepen
        expect(mockSendContactRequest).toHaveBeenCalledTimes(1);

        // Controleer of het event is verstuurd
        expect(eventListener).toHaveBeenCalledWith(expect.objectContaining({ detail: 'Contact request sent!' }));
    });
});
