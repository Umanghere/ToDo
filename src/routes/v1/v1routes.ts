import express from "express"
import { getUser } from "../../controllers/index.controller";

const v1Route = express.Router();

v1Route.get("/", ()=>{
    console.log(`V1 Route Successful`)
})

v1Route.get("/user", getUser)

export default v1Route;