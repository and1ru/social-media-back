import request from 'supertest'
import { describe, it, expect, afterEach, beforeEach } from 'vitest'
import { app } from '../../../app'
import { myDb } from '../../../helpers/pool'
import { RegisterService } from '../../register/register.service'
import { tokenTest } from '../../../helpers/tokenTest'

describe("Route POST /login", () => {
    beforeEach(async () => {
        const service = new RegisterService()
        await service.register({ name: "andres", email: "andres@gmail.com", password: "123456789" })
    })

    afterEach(async () => {
        await myDb.collection("users").deleteOne({ email: "andres@gmail.com" })
    })

    it("should return 200", async () => {
        const response = await request(app)
            .post("/login")
            .send({ email: "andres@gmail.com", password: "123456789" })

        expect(response.status).toBe(200)
        expect(response.body).toEqual({ message: "login", success: true })
    })

    it("should return 400 due to email is required", () => {})

    it("should return 400 due to email is not valid", async () => {
        const response = await request(app)
            .post("/login")
            .send({ email: "andres", password: "123456789" })

        expect(response.status).toBe(400)
        expect(response.body).toEqual({ message: "error en los campos", success: false })
    })

    it("should return 400 due to password is required", () => {})

    it("should return 400 due to password must be at least 8 length", async () => {
        const response = await request(app)
            .post("/login")
            .send({ email: "andres@gmail.com", password: "123" })

        expect(response.status).toBe(400)
        expect(response.body).toEqual({ message: "error en los campos", success: false })
    })

    it("should throw an error due to passwords not match", async () => {
        const response = await request(app)
            .post("/login")
            .send({ email: "andres@gmail.com", password: "1234567890" })

        expect(response.status).toBe(400)
        expect(response.body).toEqual({ message: "passwords did not match", success: false })
    })

    it("should return 404 due to did not find user", async () => {
        const response = await request(app)
            .post("/login")
            .send({ email: "felipe@gmail.com", password: "123456789" })

        expect(response.status).toBe(400)
        expect(response.body).toEqual({ message: "no user", success: false })
    })

    it("should return 429 due to too many requests", async () => {
        const response = await request(app)
            .post("/login")
            .send({ email: "felipe@gmail.com", password: "123456789" })

        expect(response.status).toBe(429)
        expect(response.body).toEqual({ message: "too many request, try again later", success: false })
    })

    tokenTest("/login", "post")
    
})