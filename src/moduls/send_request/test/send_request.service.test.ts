
import { describe, it, expect, vi, beforeEach } from "vitest";
import { ObjectId } from "mongodb";

import { SendRequestService } from "../send_request.service";
import { findUserById } from "../../../shared/repositories/findUser/findUser.repository";
import { findRequest } from "../../../shared/repositories/findRequest/findRequest.repository";
import { sendRequest } from "../send_request.repository";

vi.mock("../../../shared/repositories/findUser/findUser.repository", () => ({
    findUserById: vi.fn()
}));

vi.mock("../../../shared/repositories/findRequest/findRequest.repository", () => ({
    findRequest: vi.fn()
}));

vi.mock("../send_request.repository", () => ({
    sendRequest: vi.fn()
}));

const receiver = new ObjectId().toString();
const sender = new ObjectId().toString();
const userName = "test-user";

describe("Service sendRequest POST /send-request", () => {
    it("should send request", () => {})

    it("should throw 400 due to can not send request to yourself", () => {})
    it("should throw 404 due to did not find receiver", () => {})
    it("should throw 400 due to both are friends", () => {})
    it("should throw 400 due to request already exist", () => {})
    it("should thorw 400 due to receiver already sent a request", () => {})
})
