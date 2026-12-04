import type { NextFunction, Request, Response } from "express";
import { loginSchema } from "./login.schema.ts";
import { LoginService } from "./login.service.ts";
import { envs } from "../../helpers/envs.ts";

export class LoginController {
  constructor(private service:LoginService){}

  login = async (req: Request, res: Response, next: NextFunction) => {    
    const data = loginSchema.safeParse(req.body);
    if (!data.success) return next(data.error)

      console.log("controller")
      console.log(data.data)
    try {
      const { email, password } = data.data
      const token = await this.service.login(email, password);
      
      res.cookie("token", token, {
          maxAge: 1000 * 60 * 60,
          httpOnly: true,
          secure: false,
          sameSite: envs.cookie_same_site as "lax" | "none"
        }
      )

      return res.status(200).json({message:"login", success:true});
    } catch (error) {
      return next(error)
    }
  };
}