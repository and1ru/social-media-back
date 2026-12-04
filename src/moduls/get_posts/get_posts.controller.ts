import { CustomError } from "../../helpers/customError.ts";
import { GetPostsService } from "./get_posts.service.ts";
import type { Response, Request, NextFunction } from "express";

export class GetPostsController{
    constructor( public service: GetPostsService){}
    getPost = async (req:Request,res:Response, next:NextFunction) => {
        const { countPost } = req.query

        const count = Number(countPost)

        if(typeof count !== "number" || count <= 0  || !count){
            throw new CustomError("count post is not valid", 400)
        }

        try {
            const result = await this.service.getPost(count)
            return res.status(200).json({message:"got posts", result, success:true})
        } catch (error) {
            return next(error)
        }
    }
}