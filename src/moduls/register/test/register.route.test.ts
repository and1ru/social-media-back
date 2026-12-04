import { describe, expect, vi, it } from "vitest";
import { tokenTest } from "../../../helpers/tokenTest";

describe("Route POST /register", () => {
    it("should return 201", () => {})
    it("should call next function due to name is required", async () => {})
    it("should call next function due to email is required", async () => {})
    it("should call next function due to email is not valid", async () => {})
    it("should call next function due to password is required", async () => {})
    it("should call next function due to password must be at least 8 length", async () => {})
    it("should call next function due to confirm password is required", async () => {})
    it("should call next function due to confirm password must be at least 8 length", async () => {})
    it("should call next function due to password and confirm password are not the same", () => {})
    it("should return 400 due to user already exist")

    tokenTest("/register", "post")

})