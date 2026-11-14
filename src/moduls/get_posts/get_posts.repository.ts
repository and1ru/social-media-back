import { myDb } from "../../helpers/pool.ts"

export const getPosts = async (countPost:number) => {
    return await myDb.collection("posts").find().limit(countPost).toArray()
}