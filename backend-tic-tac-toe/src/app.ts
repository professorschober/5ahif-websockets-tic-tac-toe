import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
    return res.json({ ok: true });
});

app.get("/", (req, res) => {
    res.send("HTTP Teil läuft");
});

export default app;


