import { ObjectId } from "mongodb";
import { addFriends } from "./accept_request.repository.ts";
import { CustomError } from "../../helpers/customError.ts";
import { findRequestById } from "../../shared/repositories/findRequest/findRequest.repository.ts";

export class AcceptRequestService {
  acceptRequest = async (requestId: string, userId:string ) => {
    const request = await findRequestById(requestId);
    if (!request) {
      throw new CustomError("no request", 404);
    }

    if(userId !== request.receiver){
      throw new CustomError("can not accept this request", 403)
    }

    const senderId = new ObjectId(request.sender);
    const receiverId = new ObjectId(request.receiver);

    await addFriends(receiverId, senderId, requestId);
  };
}