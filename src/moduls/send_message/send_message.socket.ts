import type { Server } from "socket.io";
import { myDb } from "../../helpers/pool.ts";
import { ObjectId } from "mongodb";
import { CustomError } from "../../helpers/customError.ts";

interface Chat {
  _id: string;
  participants: number[];
  createdAt?: Date;
}

interface findUser {
  friends: string[]
}

const verifyFriendly = async (userId: string, friendId: string) => {
  try {
    const findUser = await myDb.collection<findUser>("users").findOne({ _id: new ObjectId(userId) })

    if (!findUser) {
      throw new CustomError("error with authenticated user", 404)
    }

    const findFriend = findUser.friends.some((friend) => friend === friendId)
    if (!findFriend) {
      throw new CustomError("you can not chat with this user", 403)
    }

  } catch (error) {
    console.log(error)
  }
}

export function chatFriend(io: Server) {
  io.on("connection", (socket) => {
    const userId = socket.data.userId



    socket.on("join-chat", async (data) => {
      // debe de agregar una opcion para verificar que en realidad son amigos
      try {
        await verifyFriendly(userId, data.friendId)
        await verifyFriendly(data.friendId, userId)

        const room = [userId, data.friendId].sort().join("-")
        socket.join(room)
      } catch (error) {
        socket.emit("chat-error", {
          message: error instanceof Error ? error.message : "Unable to join chat"
        });
      }
    })

    socket.on("leave-room", (data) => {
      const room = [userId, data.friendId].sort().join("-")
      socket.leave(room)
    })

    socket.on("send-message", async (data) => {
      const date = new Date()

      const room = [userId, data.friendId].sort().join("-")

      const newMessage = {
        senderId: userId,
        message: data.message,
        createAt: `${date.getHours()}:${date.getMinutes()}`
      }

      // este mensaje tiene que ser guardado en la base de datos
      const chat = await myDb.collection<Chat>("chats").findOne({ _id: room })

      if (!chat) {
        await myDb.collection<Chat>("chats").insertOne({ _id: room, participants: [userId, data.friendId] })
      }

      await myDb.collection("messages").insertOne({ ...newMessage, chatId: room })

      io.to(room).emit("receive-message", newMessage)
      // socket.emit("receive-message", newMessage)
    })

    socket.on("disconnect", () => { });
  });
}