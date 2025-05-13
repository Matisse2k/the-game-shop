import { IImportPriceService } from "@api/interfaces/IImportPriceService";
import { ImportPriceService } from "@api/services/ImportPriceService";
import { Request, Response } from "express";

export class ImportPriceController {
    private readonly _ImportService: IImportPriceService = new ImportPriceService();

    public async importPrices(_req: Request, _res: Response): Promise<void> {
        await this._ImportService.updateGamePrice();
    }
}
