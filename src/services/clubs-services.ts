import { findAllClubs } from "../repositories/clubs-repository";
import * as httpResponse from "../utils/http-helpers";

export const getClubsService = async() => {
    const clubs = await findAllClubs();
    const response = httpResponse.ok(clubs);
    return response;
}