import {db} from "./bd.js";

export const vehiculosModels = {
    findall : async ()=>{
        const sql = "SELECT * FROM vehiculos";
        const [rows] = await db.query(sql);
        return rows;
    },

    getbyPlaca : async(placa)=>{
        const sql = "SELECT * FROM vehiculos WHERE placa = ?";
        const [rows] = await db.query(sql, [placa]);
        return rows;
    },
    
    create : async (data)=>{
        const sql = "INSERT INTO vehiculos (placa,descripcion,cilindraje,marca,modelo,fotografia,observaciones) VALUES (?,?,?,?,?,?,?)";
        const [rows] = await db.query(sql,[data.placa,data.descripcion,data.cilindraje,data.marca,data.modelo,data.fotografia,data.observaciones]);
        return rows;
    },

    update : async (data,placa)=>{
        const sql = "UPDATE vehiculos SET descripcion=?, cilindraje=?, marca=?, modelo=?, fotografia=?, observaciones=? WHERE placa=?";
        const [rows] = await db.query(sql,[data.descripcion,data.cilindraje,data.marca,data.modelo,data.fotografia,data.observaciones,placa]);
        return rows;
    },

    delete : async (placa)=>{
        const sql = "DELETE FROM vehiculos WHERE placa=?"
        const [rows] = await db.query(sql,[placa]);
        return rows;
    }
    


}