import fs from 'fs/promises'

export const findAllClubs = async () => {
    const data = await fs.readFile("./src/data/clubs.json", "utf-8");
    const clubs = JSON.parse(data);
    return clubs;
}