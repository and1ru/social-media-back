import { generarToken } from "./generateToken"

export const generateTokenTest = (userId:string) => {
    const token = generarToken({ id: userId, name: "fake name"})
    return [`token=${token}`]
}