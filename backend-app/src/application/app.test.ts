import "./app";

import request from "supertest";
import { app } from "./http";

const api = request(app);

describe("Live check", () => {
  it("should return 200", async () => {
    const res = await api.get("/");
    expect(res.statusCode).toBe(200);
  });

  it('should return "alive!"', async () => {
    const res = await api.get("/");
    expect(res.body).toEqual({ message: "alive!" });
  });
});
