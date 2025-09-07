import * as Service from "../services/clubs-services";
import { Request, Response } from "express";

export const getClubs = async (req: Request, res: Response) => {
    const httpResponse = await Service.getClubsService();
    res.status(httpResponse.statusCode).json(httpResponse.body);
}