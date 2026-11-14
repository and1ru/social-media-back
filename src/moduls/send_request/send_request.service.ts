import { CustomError } from "../../helpers/customError.ts";
import { findRequest } from "../../shared/repositories/findRequest/findRequest.repository.ts";
import { findUserById } from "../../shared/repositories/findUser/findUser.repository.ts";
import { sendRequest } from "./send_request.repository.ts";

export class SendRequestService {
  sendRequest = async (receiver: string, sender: string, userName: string) => {

    if (receiver === sender) {
      throw new CustomError("you cannot send a friend request to yourself", 400);
    }

    // verificar que exista el remitente
    const senderUser = await findUserById(sender);

    if (!senderUser) {
      throw new CustomError("user not found", 404);
    }

    // verificar que exista el receptor
    const receiverUser = await findUserById(receiver);

    if (!receiverUser) {
      throw new CustomError("receiver not found", 404);
    }

    // verificar si ya son amigos
    const senderIsFriend = senderUser.friends.some(
      (friend) => friend.toString() === receiver
    );

    const receiverIsFriend = receiverUser.friends.some(
      (friend) => friend.toString() === sender
    );

    if (senderIsFriend || receiverIsFriend) {
      throw new CustomError("both are friends", 400);
    }

    // verificar si ya existe una solicitud sender -> receiver
    const existingRequest = await findRequest(sender, receiver);

    if (existingRequest) {
      throw new CustomError("request already had been sent", 400);
    }

    // verificar si ya existe una solicitud receiver -> sender
    const inverseRequest = await findRequest(receiver, sender);

    if (inverseRequest) {
      throw new CustomError("this user already sent you a friend request", 400);
    }

    const newRequest = {
      userName,
      receiver,
      sender,
      createdAt: new Date(),
      status: "pending",
    };

    await sendRequest(newRequest);
  };
}