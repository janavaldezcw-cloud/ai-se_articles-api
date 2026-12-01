import type { Request, Response } from 'express';
import { readFileSync } from 'fs';
import { PDFParse } from 'pdf-parse';


export const uploadDocument = async (req: Request, res: Response) => {
    if (!req.file) {
        return;
    }
    const buffer = readFileSync(req.file.path);
    const parser = new PDFParse ({data:buffer})


    const { text } = 
};

export const getDocuments = async (_req: Request, _res: Response) => {};