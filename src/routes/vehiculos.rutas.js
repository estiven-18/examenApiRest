import { Router } from "express";

import * as vehiculosController from "../controllers/vehiculos.controller.js";

const router = Router();

router.get("/vehiculos",vehiculosController.getVehiculos);
router.get("/vehiculos/:placa", vehiculosController.getVehiculosByPlaca);
router.post("/vehiculos", vehiculosController.create);
router.put("/vehiculos/:placa", vehiculosController.update);
router.delete("/vehiculos/:placa", vehiculosController.borrado);





export default router;
