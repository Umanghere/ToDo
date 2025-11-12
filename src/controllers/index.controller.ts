import { Request, Response } from "express";

export const getUser = (req: Request, res: Response) =>{
    res.statusCode=200,
    res.send({ "message": "User route works!" })
}