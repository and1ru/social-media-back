import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import request from 'supertest'
import { app } from '../../../app'
import { myDb } from '../../../helpers/pool'
import { ObjectId, type Document, type InsertOneResult } from 'mongodb'
import { generateTokenTest } from '../../../helpers/generateTokenTest'
import { tokenTest } from '../../../helpers/tokenTest'

describe("Route PUT /accept-request", () => {
    let result:InsertOneResult<Document>
    const userId = new ObjectId()
    const senderId = new ObjectId()

    beforeEach( async () => {
        result = await myDb.collection("friend_requests").insertOne({ 
            content:"no importa", 
            sender:senderId.toString(),
            receiver: userId.toString()
        })
    })

    afterEach( async () => {
        await myDb.collection("friend_requests").deleteOne({_id: result.insertedId})
    })

    it("should return 200 and request is accepted", async () => {
        const response = await request(app)
            .put("/accept-request")
            .set("Cookie", generateTokenTest(userId.toString()))
            .send({ id: result.insertedId.toString() })

        expect(response.status).toBe(200)
        expect(response.body).toEqual({message:"request accepted", success:true})
    })

    it("should throw 400 due to request id is not valid", async () => {
        const response = await request(app)
            .put("/accept-request")
            .set("Cookie", generateTokenTest(userId.toString()))
            .send({ id: "invalid request id" })

        expect(response.status).toBe(400)
        expect(response.body).toEqual({message:"request id is no valid", success:false})
    })

    it("should throw 400 due to request id is required", async () => {
        const response = await request(app)
            .put("/accept-request")
            .set("Cookie", generateTokenTest(userId.toString()))

        expect(response.status).toBe(400)
        expect(response.body).toEqual({message:"error en los campos", success:false})
    })

    it("should throw 400 due to request id is empty", async () => {
        const response = await request(app)
            .put("/accept-request")
            .set("Cookie", generateTokenTest(userId.toString()))
            .send({ id: undefined })

        expect(response.status).toBe(400)
        expect(response.body).toEqual({message:"error en los campos", success:false})
    })

    it("should throw 404 due to dit not find request", async () => {
        const response = await request(app)
            .put("/accept-request")
            .set("Cookie", generateTokenTest(userId.toString()))
            .send({ id: new ObjectId() })

        expect(response.status).toBe(404)
        expect(response.body).toEqual({message:"no request", success:false})
    })

    it("shoud throw 403 due to authenticated user is not receiver", async () => {
        const response = await request(app)
            .put("/accept-request")
            .set("Cookie", generateTokenTest(new ObjectId().toString()))
            .send({ id: result.insertedId.toString() })

        expect(response.status).toBe(403)
        expect(response.body).toEqual({message:"can not accept this request", success:false})
    })
    
    tokenTest("/accept-request", "put")
})