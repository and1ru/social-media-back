import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { Response, Request, NextFunction } from 'express'
import { AcceptRequestController } from '../accept_request.controller'
import { AcceptRequestService } from '../accept_request.service'
import { ObjectId } from 'mongodb'

describe("Controller PUT /accept-request", () => {
    let res: Response
    let next: NextFunction
    let service: AcceptRequestService
    let controller: AcceptRequestController

    beforeEach(() => {
        res = {
            status: vi.fn().mockReturnThis(),
            json: vi.fn()
        } as unknown as Response

        next = vi.fn()

        service = {
            acceptRequest: vi.fn()    
        }

        controller = new AcceptRequestController(service)
    })

    it("should return 200 request accepted", async () => {
        const req = {
            body: {
                id: "1234567890"
            },
            user: {
                id: "fake id"
            }
        } as Request

        vi.mocked(service.acceptRequest)

        await controller.acceptRequest(req, res, next)

        expect(service.acceptRequest).toHaveBeenCalledWith(req.body.id, req.user.id)
        expect(res.status).toHaveBeenCalledWith(200)
        expect(res.json).toHaveBeenCalledWith({message:"request accepted", success:true})
        expect(next).not.toHaveBeenCalled()
    })

    it("should call next function due to request id is required", async () => {
        const req = {
            body: {},
            user: { id: "fake id" }
        } as Request

        vi.mocked(service.acceptRequest)

        await controller.acceptRequest(req, res, next)

        expect(next).toHaveBeenCalled()
        expect(service.acceptRequest).not.toHaveBeenCalled()
        expect(res.json).not.toHaveBeenCalled()
        expect(res.status).not.toHaveBeenCalled()
    })

    it("should call next funtion due to request id is empty", async () => {
        const req = {
            body: { id: undefined },
            user: { id: "fake id" }
        } as Request

        vi.mocked(service.acceptRequest)

        await controller.acceptRequest(req, res, next)

        expect(next).toHaveBeenCalled()
        expect(service.acceptRequest).not.toHaveBeenCalled()
        expect(res.json).not.toHaveBeenCalled()
        expect(res.status).not.toHaveBeenCalled()
    })

    it("shoud call next function due to request id is not valid", async () => {
        const req = {
            body: { id: "123456789" },
            user: { id: "fake id" }
        } as Request

        vi.mocked(service.acceptRequest)

        await controller.acceptRequest(req, res, next)

        expect(next).toHaveBeenCalled()

        expect(res.json).not.toHaveBeenCalled()
        expect(res.status).not.toHaveBeenCalled()
        expect(service.acceptRequest).not.toHaveBeenCalled()
    })

    it("should call next function due to service error", async () => {
        const req = {
            body: {
                id: new ObjectId().toString()
            },
            user: { id: "fake id"}
        } as Request

        const error = new Error()
        vi.mocked(service.acceptRequest).mockRejectedValue(error)
        await controller.acceptRequest(req, res, next)

        expect(service.acceptRequest).toHaveBeenCalledWith(req.body.id, req.user.id)
        expect(next).toHaveBeenCalled()
        expect(res.json).not.toHaveBeenCalled()
        expect(res.status).not.toHaveBeenCalled()
    })
})