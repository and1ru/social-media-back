import {describe, vi, expect, it} from 'vitest'
import request from 'supertest'
import { app } from '../../../app'
import { generateTokenTest } from '../../../helpers/generateTokenTest'
import { tokenTest } from '../../../helpers/tokenTest'
import { ObjectId } from 'mongodb'

describe("Route POST /create-post", () => {
    const userId = new ObjectId().toString()
    
    it("post created", async () => {
        const response = await request(app)
            .post("/create-post")
            .set("Cookie", generateTokenTest(userId))
            .send({ content: "mocked content"})

        expect(response.status).toBe(201)
        expect(response.body).toEqual({ message: "post created", success:true })
    })

    it("should throw 400 due to content is required", async () => {
        const response = await request(app)
            .post("/create-post")
            .set("Cookie", generateTokenTest(userId))

        expect(response.status).toBe(400)
        expect(response.body).toEqual({ message: "error en los campos", success:false })
    })

    it("should throw 400 due to content is undefined", async () => {
        const response = await request(app)
            .post("/create-post")
            .set("Cookie", generateTokenTest(userId))
            .send({ content: undefined})

        expect(response.status).toBe(400)
        expect(response.body).toEqual({ message: "error en los campos", success:false })
    })

    tokenTest("/create-post", "post")
})