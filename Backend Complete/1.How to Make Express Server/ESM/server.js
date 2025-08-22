import { config} from "dotenv";
import express from "express";

config();  // ✅ Correct function call

const app = express();
const port = process.env.PORT;

app.get("/", (req, res) => {
    res.send("HomePage");
});

app.listen(port, () => {
    console.log(`Listening on port: ${port}`);
});
