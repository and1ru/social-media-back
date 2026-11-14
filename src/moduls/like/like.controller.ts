import type { NextFunction, Response, Request } from "express";
import type { LikesService } from "./like.service";
import { ObjectId } from "mongodb";
import { likeSchema } from "./like.schema";
import { CustomError } from "../../helpers/customError";

export class LikesController {
    constructor(private service:LikesService){}
    likes = async (req:Request, res:Response, next:NextFunction) => {
        const { id } = req.user
        const data = likeSchema.safeParse(req.body)

        if(!data.success){
            return next(data.error)
        }

        try {
            const { postId } = data.data

            if(!ObjectId.isValid(postId)){
                return next(new CustomError("postId is not valid", 400))
            }

            const result = await this.service.likes(postId, id)
            const { liked, likes} = result
            return res.status(200).json({ message:"se dio o se quito el like", success:true, liked, likes })
        } catch (error) {
            return next(error)
        }
    }
}