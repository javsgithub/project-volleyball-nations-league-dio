import { PlayerModel } from "../models/player-model";
import fs from "fs/promises";

// Read data from JSON file
const getDataFromRepos = async (): Promise<PlayerModel[]> => {
    const data = await fs.readFile("./src/data/players.json", "utf-8");
    const players: PlayerModel[] = JSON.parse(data);
    return players;
}

// Save data to JSON file
const saveDataToRepos = async (players: PlayerModel[]): Promise<void> => {
    await fs.writeFile("./src/data/players.json", JSON.stringify(players));
}

export const findAllPlayers = async (): Promise<PlayerModel[]> => {
    const players = await getDataFromRepos();
    return players;
};

export const findPlayerById = async (id:number): Promise<PlayerModel | undefined> => {
    const players = await getDataFromRepos();
    return players.find(player => player.id === id);
}

export const deletePlayerById = async (id: number) => {
    const players = await getDataFromRepos();
    const index = players.findIndex(player => player.id === id);

    if (index !== -1) {
        players.splice(index, 1);
        await saveDataToRepos(players);
        return true;
    }

    return false;
}

export const insertPlayer = async (player: PlayerModel) => {
    const players = await getDataFromRepos();
    players.push(player);
    await saveDataToRepos(players);
}

export const findPlayerAndModifyIt = async (id: number, player: PlayerModel): Promise<PlayerModel> => {
    const players = await getDataFromRepos();
    const playerIndex = players.findIndex(player => player.id === id);

    if(playerIndex !== -1) {
        players[playerIndex].position = player.position;
        await saveDataToRepos(players);
    }
    return players[playerIndex];
}