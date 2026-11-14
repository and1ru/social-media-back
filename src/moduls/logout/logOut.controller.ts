import type { Request, Response } from "express"
import { envs } from "../../helpers/envs"
export class LogOutController {
    logOut = (_req:Request,res:Response) => {
        // agregar configuracion de las cookies
        res.clearCookie("token", {
          maxAge: 1000 * 60 * 60,
          httpOnly: true,
          secure: false,
          sameSite: envs.cookie_same_site as "lax" | "none"
        })
        return res.status(200).json({status:true, message:"loged out"})
    }
}