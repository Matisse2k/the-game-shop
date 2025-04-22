@Interface
export abstract class IContactRequestService {
    public abstract sendContactRequest(): Promise<void>;
}
