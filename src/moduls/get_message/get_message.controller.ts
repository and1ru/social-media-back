import type { NextFunction, Request, Response } from "express";
import type { GetMessagesService } from "./get_message.service.ts";
import { ObjectId } from "mongodb";
import { CustomError } from "../../helpers/customError.ts";

export class GetMessagesController {
    constructor(private service:GetMessagesService){}

    getMessage = async (req:Request, res:Response, next:NextFunction) => {
        const userId = req.user.id
        const { friendId } = req.params

        if(!friendId || typeof friendId !== "string" || ObjectId.isValid(friendId)){
            return next(new CustomError("error with friendId",400)) 
        }

        try {
            const result = await this.service.getMessage(userId, friendId)
            return res.status(200).json({message:"got messages", result, success:false})
        } catch (error) {
            return next(error)
        }
    }
}