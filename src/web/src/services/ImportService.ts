import { IImportService } from "@web/interfaces/IImportService";

export class ImportService implements IImportService {
    public async importPrices(): Promise<void> {
        await fetch(`${VITE_API_URL}prices`, {
            credentials: "include",
        });

        return;
    }
}
