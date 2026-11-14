import type { NextFunction, Request, Response } from "express"
import { findUsersSchema } from "./find_users.schema.ts";
import { FindUsersService } from "./find_users.service.ts";

export class FindUsersController {
    constructor( private service: FindUsersService){}
    
    findUsers = async (req:Request, res:Response, next:NextFunction) => {
        const data = findUsersSchema.safeParse(req.params)
        const userId = req.user.id

        if(!data.success){
            return next(data.error)
        }

        try {
            const { name } = data.data
            const result = await this.service.findUsers(name, userId)
            return res.status(200).json({message:"got users by name", success:true, result})
        } catch (error) {
            return next(error)
        }
    }
}