import { vehiculosModels } from "../models/vehiculos.model.js";

export const getVehiculos = async (req, res) => {
  try {
    const resultado = await vehiculosModels.findall();
    res.json({ resultado });

    
  } catch (error) {
    res.status(500).json({ error: "error al mostrar todos" });
  }
};

export const getVehiculosByPlaca = async (req, res)=>{
    try {
        const result = await vehiculosModels.getbyPlaca(req.params.placa);
        res.json({result});

    
    }
    catch (error) {
        res.status(500).json({error:"error al mostrar por placa"+error.message});
    }
};

export const create = async (req, res)=>{
    try {
        const result = await vehiculosModels.create(req.body);
        res.json({result});

    
    }
    catch (error) {
        res.status(500).json({error:"error al crear vehiculos"+error.message});
    }
};

export const update = async (req, res)=>{
    try {
        const result = await vehiculosModels.update(req.body, req.params.placa);
        res.json({result});

    
    }
    catch (error) {
        res.status(500).json({error:"error actualizar vehiculos"+error.message});
    }
};


export const borrado = async (req, res)=>{
    try {
        const result = await vehiculosModels.delete(req.params.placa);
        res.json({result});

    
    }
    catch (error) {
        res.status(500).json({error:"error borrado real vehiculos"+error.message});
    }
};
