import type { NextFunction, Request, Response } from "express"
import { acceptRequestSchema } from "./accept_request.schema.ts"
import { AcceptRequestService } from "./accept_request.service.ts"

export class AcceptRequestController {
    constructor (private service:AcceptRequestService){}
    acceptRequest = async (req:Request, res:Response, next:NextFunction) => {
        const { id:userId } = req.user
        const data = acceptRequestSchema.safeParse(req.body)
        if(!data.success){
            return next(data.error)
        }

        try {
            const { id:requestId } = data.data
            await this.service.acceptRequest(requestId, userId)
            return res.status(200).json({message:"request accepted", success:true})
        } catch (error) {
            return next(error)
        }
    }
}