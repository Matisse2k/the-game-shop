export abstract class IImportService {
    public abstract importPrices(): Promise<void>;
}
