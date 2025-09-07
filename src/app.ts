import express, {json} from "express";
import router from "./routes";
import cors from "cors";

function createApp() {
    const app = express(); // creates an express application / servidor criado!

    app.use(json());//middleware de JSON - converts request body to json and adequates its headers

    app.use("/api", router); // uses the router for all routes starting with "/api"

    app.use(cors()); //middleware de CORS - permits that the backend can be accessed by other origins (domains)

    return app;
}

export default createApp;

