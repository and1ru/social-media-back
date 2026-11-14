import { sendRequestSchema } from "./send_request.schema.ts"
import type { NextFunction, Request, Response } from "express"
import { SendRequestService } from "./send_request.service.ts"
import { ObjectId } from "mongodb"
import { CustomError } from "../../helpers/customError.ts"

export class SendRequestController {
    constructor(private service:SendRequestService){}

    sendRequest = async (req:Request, res:Response, next:NextFunction) => {
        const data = sendRequestSchema.safeParse(req.body)
        const { id:userId, name } = req.user

        if(!data.success){
            return next(data.error)
        }
        
        try {
            const { receiver } = data.data
            if(!ObjectId.isValid(receiver)){
                throw new CustomError("post id is not valid", 400)
            }

            await this.service.sendRequest(receiver, userId, name)
            return res.status(201).json({ message:"friend request sended", success:true })
        } catch (error) {
            return next(error)
        }
    }
}