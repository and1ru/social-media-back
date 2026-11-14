import { describe, it, expect, beforeAll, afterAll } from 'vitest'
import request from 'supertest'
import { app } from '../../../app'
import { tokenTest } from '../../../helpers/tokenTest'
import { generateTokenTest } from '../../../helpers/generateTokenTest'
import { ObjectId, type Document, type InsertOneResult } from 'mongodb'
import { createPost } from '../../create_post/create_post.repository'
import { myDb } from '../../../helpers/pool'

describe("Route POST /comment", () => {
    let post:InsertOneResult<Document>
    const userId = new ObjectId().toString()

    beforeAll(async () => {
        post = await createPost({ content: "mocked", fecha:"mocked data", name: "mocked name", userId})
    })

    afterAll(async () => {
        await myDb.collection("posts").deleteOne({_id: post.insertedId})
    })

    it("should return 201 and post commented", async () => {
        const response = await request(app)
            .post("/comment")
            .set("Cookie", generateTokenTest(userId))
            .send({ comment:"mocked comment", postId:post.insertedId })

        expect(response.status).toBe(201)
        expect(response.body).toEqual({message:"post commented", success:true})
    })

    it("should return 400 due to content is required", () => {

    })

    it("should return 400 due to content is undefined", () => {

    })

    it("should return 400 due to post id is required", () => {

    })

    it("should return 400 due to post id is undefined", () => {

    })

    it("should return 400 due to post id is not valid", () => {

    })

    it("postId is required", async () => {
        const response = await request(app)
            .post("/comment")
            .set("Cookie", generateTokenTest(userId))
            .send({ comment:"mock comment"})

        expect(response.status).toBe(400)
        expect(response.body).toEqual({message:"error en los campos", success:false})
    })

    it("comment is required", async () => {
        const response = await request(app)
            .post("/comment")
            .set("Cookie", generateTokenTest(userId))
            .send({postId:"mock postId"})

        expect(response.status).toBe(400)
        expect(response.body).toEqual({message:"error en los campos", success:false})
    })

    it("did not found post", async () => {
        const response = await request(app)
            .post("/comment")
            .set("Cookie", generateTokenTest(userId))
            .send({ comment: "mocked comment", postId: new ObjectId()})

        expect(response.status).toBe(404)
        expect(response.body).toEqual({message:"no post", success:false})
    })

    tokenTest("/comment", "post")
})