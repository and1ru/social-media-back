import { ObjectId } from "mongodb"
import { myDb } from "../../helpers/pool.ts"
import type { ResultUsers } from "../../shared/repositories/findUser/findUser.repository.ts"

export const findUsers = async (name:string, userId:string) => {
    return await myDb.collection<ResultUsers>("users").find({
        name: {
            $regex: name,
            $options: "i"
        },
        _id:{
            // $ne -> not equal
            // esto lo que hace es que saque de los resultados el id de quien esta haciendo la peticion
            $ne: new ObjectId(userId) 
        }
    },{projection:{_id:1, name:1}}).limit(20).toArray()
}

interface FriendRequest {
    sender: string;
    receiver: string;
}

export const findRequestsBetweenUsers = async (
    userId: string,
    otherUserIds: string[]
) => {
    if (otherUserIds.length === 0) {
        return [];
    }

    return await myDb.collection<FriendRequest>("friend_requests")
        .find({
            $or: [
                {
                    sender: userId,
                    receiver: { $in: otherUserIds }
                },
                {
                    sender: { $in: otherUserIds },
                    receiver: userId
                }
            ]
        })
        .toArray();
};