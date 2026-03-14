import express from "express";
import cors from "cors";
import vehiculosRoutes from "./src/routes/vehiculos.rutas.js";


const app = express();

app.use(cors());

app.use(express.json());

app.use("/", vehiculosRoutes);

export default app;