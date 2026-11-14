import { describe, expect, it } from 'vitest'
import { tokenTest } from '../../../helpers/tokenTest'
import request from 'supertest'
import { app } from '../../../app'
import { generateTokenTest } from '../../../helpers/generateTokenTest'
import { ObjectId } from 'mongodb'

describe("Route GET /me", () => {
    it("shoud return 200", async () => {
        const response = await request(app)
            .get("/me")
            .set("Cookie", generateTokenTest(new ObjectId().toString()))

        expect(response.status).toBe(200)
        const result = {
            name: "mocked name",
            userId: "mocked id"
        }

        expect(response.body).toEqual({success: true, message: "authenticated", result})
    })

    tokenTest("/me", "get")
})