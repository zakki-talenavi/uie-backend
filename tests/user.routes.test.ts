import { describe, it, expect } from "vitest";
import app from "../src/app";

describe("User Routes", () => {
  it("GET /users/me harus return user data", async () => {
    // bikin request langsung
    const res = await app.request("/users/me");

    // parse response JSON
    const body = await res.json();

    expect(res.status).toBe(200);
    expect(body.success).toBe(true);
    expect(body.user).toEqual({ id: 1, name: "Zakki" });
  });
});
