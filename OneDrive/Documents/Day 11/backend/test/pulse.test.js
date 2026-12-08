import request from "supertest";
import app from "../server.js";
import { resetPulseData } from "../routes/pulseRoutes.js";

describe("PulseWorks API Testing", () => {
  beforeEach(() => {
    resetPulseData();
  });

  const validUser = {
    name: "Kirubashini",
    email: "kiruba@example.com",
    password: "secure123"
  };

  describe("Register API", () => {
    test("registers a valid user", async () => {
      const response = await request(app)
        .post("/api/register")
        .send(validUser);

      expect(response.statusCode).toBe(201);
      expect(response.body.message).toBe("Registration successful");
      expect(response.body.user).toEqual({
        id: 1,
        name: validUser.name,
        email: validUser.email
      });
    });

    test("rejects missing registration fields", async () => {
      const response = await request(app)
        .post("/api/register")
        .send({ name: "Kirubashini" });

      expect(response.statusCode).toBe(400);
    });

    test("rejects duplicate registration", async () => {
      await request(app).post("/api/register").send(validUser);
      const response = await request(app).post("/api/register").send(validUser);

      expect(response.statusCode).toBe(409);
    });
  });

  describe("Login API", () => {
    beforeEach(async () => {
      await request(app).post("/api/register").send(validUser);
    });

    test("logs in with valid credentials", async () => {
      const response = await request(app)
        .post("/api/login")
        .send({ email: validUser.email, password: validUser.password });

      expect(response.statusCode).toBe(200);
      expect(response.body.message).toBe("Login successful");
      expect(response.body.token).toBeTruthy();
    });

    test("rejects invalid credentials", async () => {
      const response = await request(app)
        .post("/api/login")
        .send({ email: validUser.email, password: "wrong-password" });

      expect(response.statusCode).toBe(401);
    });
  });

  async function login() {
    await request(app).post("/api/register").send(validUser);
    const response = await request(app)
      .post("/api/login")
      .send({ email: validUser.email, password: validUser.password });
    return response.body.token;
  }

  describe("Dashboard API", () => {
    test("returns dashboard data with a valid token", async () => {
      const token = await login();
      const response = await request(app)
        .get("/api/dashboard")
        .set("Authorization", `Bearer ${token}`);

      expect(response.statusCode).toBe(200);
      expect(response.body.message).toBe("Welcome to the dashboard");
      expect(response.body.summary).toBeDefined();
    });

    test("rejects dashboard access without a token", async () => {
      const response = await request(app).get("/api/dashboard");

      expect(response.statusCode).toBe(401);
    });
  });

  describe("Analytics API", () => {
    test("returns analytics data with a valid token", async () => {
      const token = await login();
      const response = await request(app)
        .get("/api/analytics")
        .set("Authorization", `Bearer ${token}`);

      expect(response.statusCode).toBe(200);
      expect(response.body.totalUsers).toBe(1);
      expect(response.body.monthlyActivity).toHaveLength(3);
    });

    test("rejects analytics access with an invalid token", async () => {
      const response = await request(app)
        .get("/api/analytics")
        .set("Authorization", "Bearer invalid-token");

      expect(response.statusCode).toBe(401);
    });
  });
});
