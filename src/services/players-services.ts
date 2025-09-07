import { PlayerModel } from "../models/player-model";
import * as PlayerRepository from "../repositories/players-repository";
import * as httpResponse from "../utils/http-helpers";

export const getPlayerService = async() => {
    const data = await PlayerRepository.findAllPlayers();
    let response = null;
    
    if (data) {
        response = await httpResponse.ok(data);
    } else {
        response = await httpResponse.noContent();
    }
    return response;
}

export const deletePlayerByIdService = async(id: number) => {
    let response = null;    
    const isDeleted = await PlayerRepository.deletePlayerById(id);

    if (!isDeleted) {
        response = await httpResponse.badRequest({message: "Player already deleted or does not exist"});
        return response;
    } else {
        response = await httpResponse.ok({message: "Player deleted successfully"});
        return response;        
    }
    
}

export const getPlayerByIdService = async(id: number) => {
    const data = await PlayerRepository.findPlayerById(id);
    let response = null;
    
    if (data) {
        response = await httpResponse.ok(data);
    } else {
        response = await httpResponse.noContent();
    }
    return response;
}

export const createPlayerService = async (player: PlayerModel) => {
    let response = null;

    //verifica se está vazio
    if (Object.keys(player).length !== 0) {
        await PlayerRepository.insertPlayer(player);
        response = await httpResponse.created();
    } else {
        response = await httpResponse.badRequest({message: "Player not created, check the data and try again"});
    }
    return response;
}

export const updatePlayerByIdService = async (id: number, player: PlayerModel) => {
    let response = null;

    const data = await PlayerRepository.findPlayerAndModifyIt(id, player);

    if (Object.keys(data).length !== 0) {
        response = await httpResponse.ok({message: "Player updated successfully"});
    } else {
        response = await httpResponse.badRequest({message: "Player not updated, check the data and try again"});
    }
    return response
}