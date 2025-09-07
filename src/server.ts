import createApp from "./app";

const app = createApp(); // create an express application / servidor criado!
const port = process.env.PORT;


app.listen(port, ()=>{
    console.log(`Server is running on port ${port}`);
})

