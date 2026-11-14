import { describe, expect, vi, it } from "vitest";
import type { SendRequestService } from "../send_request.service";
import type { SendRequestController } from "../send_request.controller";
import type { NextFunction, Request, Response } from "express";

describe("Controller POST /send-request", () => {
    let service: SendRequestService
    let controller: SendRequestController
    let res: Response
    let next: NextFunction

    it("should return 201", async () => {})

    it("should call next function due to receiver is required", async () => {})

    it("should call next function due to receiver is not valid", async () => {})


    it("should call next function due to service throws an error", async () => {})
})