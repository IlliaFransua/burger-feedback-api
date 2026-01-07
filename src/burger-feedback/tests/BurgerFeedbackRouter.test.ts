import mongoose from "mongoose";
import request from "supertest";
import { app } from "../../main.ts";
import { config } from "dotenv";

config({ path: ".env.test" });

const clearDataBase = async () => {
  if (mongoose.connection.db) {
    await mongoose.connection.db.dropDatabase();
  }
};

beforeAll(async () => {
  const mongoUrl = process.env.MONGO_URL_TEST;

  if (!mongoUrl) {
    throw new Error(
      "MONGO_URL_TEST is not defined in .env.test. Integration tests cannot proceed.",
    );
  }

  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }

  await mongoose.connect(mongoUrl);
  await clearDataBase();
});

afterAll(async () => {
  await mongoose.connection.close();
});

const baseUrl = "/api/burgers/feedbacks";

describe("Burger Feedback API (create new feedback)", () => {
  afterEach(clearDataBase);

  it("Should create a feedback", async () => {
    const response = await request(app).post(baseUrl).send({
      burgerId: 2,
      comment: "That's amaizing burger!",
    });
    expect(response.status).toBe(201);
    expect(response.body.burgerId).toBe(2);
    expect(response.body.comment).toBe("That's amaizing burger!");
  });

  describe("Negative scenarios (Validation errors)", () => {
    it("Should return 400 if a required field is missing (no comment)", async () => {
      const response = await request(app).post(baseUrl).send({
        burgerId: 2,
      });
      expect(response.status).toBe(400);
    });

    it("Should return 400 if burgerId is not a number", async () => {
      const response = await request(app).post(baseUrl).send({
        burgerId: "not-a-number",
        comment: "Good burger",
      });
      expect(response.status).toBe(400);
    });

    it("Should return 400 if comment is empty", async () => {
      const response = await request(app).post(baseUrl).send({
        burgerId: 2,
        comment: "",
      });
      expect(response.status).toBe(400);
    });

    it("Should return 400 if fields have wrong types (arrays instead of primitives)", async () => {
      const response = await request(app)
        .post(baseUrl)
        .send({
          burgerId: [1, 2, 3],
          comment: { text: "Cool" },
        });
      expect(response.status).toBe(400);
    });
  });
});

describe("Burger Feedback API (find all feedbacks by burgerId with filter options)", () => {
  afterEach(clearDataBase);

  it("Should return feedbacks only for the requested burgerId", async () => {
    await request(app)
      .post(baseUrl)
      .send({ burgerId: 2, comment: "First for 2" });
    await request(app)
      .post(baseUrl)
      .send({ burgerId: 2, comment: "Second for 2" });
    await request(app)
      .post(baseUrl)
      .send({ burgerId: 5, comment: "Other burger" });

    const response = await request(app).get(baseUrl).query({ burgerId: 2 });

    expect(response.status).toBe(200);
    expect(response.body).toHaveLength(2);
    expect(response.body[0].burgerId).toBe(2);
    expect(response.body[1].burgerId).toBe(2);
  });

  it("Should correctly apply pagination (size and from)", async () => {
    await request(app)
      .post(baseUrl)
      .send({ burgerId: 2, comment: "Feedback 1" });
    await request(app)
      .post(baseUrl)
      .send({ burgerId: 2, comment: "Feedback 2" });
    await request(app)
      .post(baseUrl)
      .send({ burgerId: 2, comment: "Feedback 3" });

    const response = await request(app)
      .get(baseUrl)
      .query({ burgerId: 2, size: 2, from: 1 });

    expect(response.status).toBe(200);
    expect(response.body).toHaveLength(2);
    expect(response.body[0].comment).toBe("Feedback 2");
  });

  describe("Negative scenarios (Validation)", () => {
    it("Should return 400 if burgerId is missing even if data exists", async () => {
      await request(app).post(baseUrl).send({ burgerId: 2, comment: "Test" });

      const response = await request(app).get(baseUrl).query({ size: 10 });
      expect(response.status).toBe(400);
    });

    it("Should return 400 if size is negative (-1)", async () => {
      const response = await request(app)
        .get(baseUrl)
        .query({ burgerId: 2, size: -1 });
      expect(response.status).toBe(400);
    });

    it("Should return 400 if from is negative (-5)", async () => {
      const response = await request(app)
        .get(baseUrl)
        .query({ burgerId: 2, from: -5 });
      expect(response.status).toBe(400);
    });
  });
});

const countsUrl = `${baseUrl}/_counts`;

describe("Burger Feedback API - POST /_counts", () => {
  beforeEach(async () => {
    await request(app).post(baseUrl).send({ burgerId: 4, comment: "Good" });
    await request(app).post(baseUrl).send({ burgerId: 4, comment: "Nice" });
    await request(app).post(baseUrl).send({ burgerId: 4, comment: "Great" });
    await request(app).post(baseUrl).send({ burgerId: 5, comment: "Okay" });
  });

  afterEach(clearDataBase);

  it("Should return correct counts, including 0 for burgers without feedbacks", async () => {
    const burgerIds = [4, 5, 6, 999];

    const response = await request(app).post(countsUrl).send({ burgerIds });

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body).toHaveLength(4);

    const count4 = response.body.find((item: any) => item.burgerId === 4);
    const count5 = response.body.find((item: any) => item.burgerId === 5);
    const count6 = response.body.find((item: any) => item.burgerId === 6);
    const count999 = response.body.find((item: any) => item.burgerId === 999);

    expect(count4?.count).toBe(3);
    expect(count5?.count).toBe(1);
    expect(count6?.count).toBe(0);
    expect(count999?.count).toBe(0);
  });

  describe("Validation errors for /_counts", () => {
    it("Should return 400 if burgerIds is missing", async () => {
      const response = await request(app).post(countsUrl).send({});
      expect(response.status).toBe(400);
    });

    it("Should return 400 if burgerIds is not an array", async () => {
      const response = await request(app)
        .post(countsUrl)
        .send({ burgerIds: "not-an-array" });
      expect(response.status).toBe(400);
    });

    it("Should return 200 if burgerIds array contains string-number values", async () => {
      const response = await request(app)
        .post(countsUrl)
        .send({ burgerIds: [4, "5", 6] });

      expect(response.status).toBe(200);
    });

    it("Should return 400 or 200 for empty array depending on schema", async () => {
      const response = await request(app)
        .post(countsUrl)
        .send({ burgerIds: [] });

      const expectedStatus = response.status;
      expect([200, 400]).toContain(response.status);
    });
  });
});
