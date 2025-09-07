import {Request, Response} from 'express'
import * as Service from '../services/players-services';
import { PlayerModel } from '../models/player-model';

export const getPlayer = async (req: Request, res: Response) => {
        const httpResponse = await Service.getPlayerService();       
        res.status(httpResponse.statusCode).json(httpResponse.body);
}

export const getPlayerById = async (req: Request, res: Response) => {
        const id = parseInt(req.params.id);
        const httpResponse = await Service.getPlayerByIdService(id);
        res.status(httpResponse.statusCode).json(httpResponse.body);
}

export const deletePlayerById = async (req: Request, res: Response) => {
        const id = parseInt(req.params.id);
        const httpResponse = await Service.deletePlayerByIdService(id);
        res.status(httpResponse.statusCode).json(httpResponse.body);
}

export const postPlayer = async (req: Request, res: Response)  => {
        const bodyValue = req.body;
        const httpResponse = await Service.createPlayerService(bodyValue);

        if (httpResponse){
                res.status(httpResponse.statusCode).json(httpResponse.body);                
        }
}

export const updatePlayerById = async (req: Request, res: Response) => {
        const id = parseInt(req.params.id);
        const bodyValue: PlayerModel = req.body;
        const httpResponse = await Service.updatePlayerByIdService(id, bodyValue);
        res.status(httpResponse.statusCode).json(httpResponse.body);
}
