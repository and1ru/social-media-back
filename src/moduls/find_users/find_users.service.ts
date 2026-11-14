import { CustomError } from "../../helpers/customError.ts";
import { findUserById } from "../../shared/repositories/findUser/findUser.repository.ts";
import { findRequestsBetweenUsers, findUsers } from "./find_users.repository.ts";

export class FindUsersService {
    findUsers = async (name: string, userId: string) => {
        const me = await findUserById(userId);

        if (!me) {
            throw new CustomError("user not found", 404);
        }

        const users = await findUsers(name, userId);

        const currentUserId = me._id.toString();

        // Obtener todas las solicitudes en una sola consulta
        const requests = await findRequestsBetweenUsers(
            currentUserId,
            users.map(user => user._id.toString())
        );

        // Preparar las relaciones para consultarlas en memoria
        const friends = new Set(
            me.friends.map(friend => friend.toString())
        );

        const sentRequests = new Set<string>();
        const receivedRequests = new Set<string>();

        for (const request of requests) {
            if (request.sender === currentUserId) {
                sentRequests.add(request.receiver);
            }

            if (request.receiver === currentUserId) {
                receivedRequests.add(request.sender);
            }
        }

        // Construir la respuesta
        return users.map(user => {
            const id = user._id.toString();

            let relation = "none";

            if (friends.has(id)) {
                relation = "friend";
            } else if (sentRequests.has(id)) {
                relation = "pendding_sent";
            } else if (receivedRequests.has(id)) {
                relation = "pendding_received";
            }

            return {
                id,
                name: user.name,
                relation
            };
        });
    };
}