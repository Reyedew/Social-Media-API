import { Post } from "../Post.js";
import mongoose from "mongoose";
import request from "supertest";
import dotenv from "dotenv";
import app from "../app.js";


dotenv.config();
let accessToken;
let refreshCookie;
let postId;
beforeAll(async () => {
  await mongoose.connect(process.env.TEST_DB_URL);
  console.log(mongoose.connection.name);
  if (mongoose.connection.name !== "social_media_test") {
    throw new Error("incorrect test database");
  }
  await mongoose.connection.dropDatabase();
  for (const model of Object.values(mongoose.models)) {
    await model.createCollection();
    await model.syncIndexes();
  }
});
afterAll(async () => {
  await mongoose.disconnect();
});
test("Register user", async () => {
  const response = await request(app).post("/api/auth/register").send({
    username: "TestUser",
    email: "test@example.com",
    password: "TestPassword123",
  });
  expect(response.status).toBe(201);
});
test("Login user", async () => {
  const response = await request(app)
    .post("/api/auth/login")
    .send({ email: "test@example.com", password: "TestPassword123" });
  expect(response.status).toBe(200);
  accessToken = response.body.accessToken;
  expect(response.body.accessToken).toBeDefined();
  refreshCookie = response.headers["set-cookie"];
  expect(refreshCookie).toBeDefined();
});
test("Refresh token", async () => {
  const response = await request(app)
    .post("/api/auth/refresh")
    .set("Cookie", refreshCookie[0].split(";")[0]);
  expect(response.status).toBe(200);
  accessToken = response.body.accessToken;
  expect(response.body.accessToken).toBeDefined();
  refreshCookie = response.headers["set-cookie"];
  expect(refreshCookie).toBeDefined();
});
test("Login with incorrect password", async () => {
  const response = await request(app).post("/api/auth/login").send({
    email: "test@example.com",
    password: "WrongPassword123",
  });
  expect(response.status).toBe(401);
  expect(response.body.accessToken).toBeUndefined();
});
test("Register with duplicate email", async () => {
  const response = await request(app).post("/api/auth/register").send({
    username: "SecondUser",
    email: "test@example.com",
    password: "TestPassword123",
  });
  expect(response.status).toBe(409);
});
test("Refresh without cookie", async () => {
  const response = await request(app).post("/api/auth/refresh");
  expect(response.status).toBe(401);
  expect(response.body.accessToken).toBeUndefined();
});
test("Refresh with invalid token", async () => {
  const response = await request(app)
    .post("/api/auth/refresh")
    .set("Cookie", "refreshToken=invalidToken");
  expect(response.status).toBe(401);
  expect(response.body.accessToken).toBeUndefined();
});
test("Create Post", async () => {
  const response = await request(app)
    .post("/api/posts")
    .set("Authorization", `Bearer ${accessToken}`)
    .send({
      title: "Test123",
      content: "Testing123",
    });
  expect(response.status).toBe(201);
  expect(response.body.title).toBe("Test123");
  expect(response.body.content).toBe("Testing123");
  postId = response.body._id;
});
test("Create Post without authorization", async () => {
  const response = await request(app).post("/api/posts").send({
    title: "Test123",
    content: "Testing123",
  });
  expect(response.status).toBe(401);
});
test("Get All Post", async () => {
  const response = await request(app)
    .get("/api/posts")
    .set("Authorization", `Bearer ${accessToken}`);
  
  expect(response.status).toBe(200);
  expect(Array.isArray(response.body.posts)).toBe(true);
  expect(response.body.posts.length).toBeGreaterThan(0);
});
test("Update Post", async()=>{
  const response = await request(app).patch(`/api/posts/${postId}`).set("Authorization", `Bearer ${accessToken}`).send({
    title: "Updated Title",
    content: "Updated Content"
  })
  expect(response.status).toBe(200)
  expect(response.body.title).toBe("Updated Title")
  expect(response.body.content).toBe("Updated Content")
   
})
test("Update Post without authorization", async ()=> {
  const response = await request(app).patch(`/api/posts/${postId}`).send({
    title: "Updated Title",
    content: "Updated Content"
  })
  expect(response.status).toBe(401)
})
test("Get Post by ID", async () => {
  const response = await request(app).get(`/api/posts/${postId}`)
  expect(response.status).toBe(200)
  expect(response.body._id).toBe(postId)
  expect(response.body.title).toBe("Updated Title")
  expect(response.body.content).toBe("Updated Content")
})
test("Get nonexistent Post", async()=>{
    const fakeId = new mongoose.Types.ObjectId().toString();
    const response = await request(app).get(`/api/posts/${fakeId}`)
    expect(response.status).toBe(404)
})
test("Like Post", async()=>{
  const response = await request(app).post(`/api/posts/${postId}/like`).set("Authorization", `Bearer ${accessToken}`)
  expect(response.status).toBe(200)
})
test("Unlike Post", async()=>{
  const response = await request(app).delete(`/api/posts/${postId}/like`).set("Authorization", `Bearer ${accessToken}`)
  expect(response.status).toBe(200)
})
test("Delete Post without authorization", async()=>{
  const response = await request(app).delete(`/api/posts/${postId}`)
  expect(response.status).toBe(401)
})
test("Get Post with invalid ID", async () => {
  const response = await request(app)
    .get("/api/posts/invalidId");

  expect(response.status).toBe(400);
});

test("Create Post with empty data", async () => {
  const response = await request(app)
    .post("/api/posts")
    .set("Authorization", `Bearer ${accessToken}`)
    .send({});

  expect(response.status).toBe(400);
});

test("Update nonexistent Post", async () => {
  const fakeId = new mongoose.Types.ObjectId().toString();

  const response = await request(app)
    .patch(`/api/posts/${fakeId}`)
    .set("Authorization", `Bearer ${accessToken}`)
    .send({
      title: "Updated Title",
      content: "Updated Content",
    });

  expect(response.status).toBe(404);
});

test("Delete nonexistent Post", async () => {
  const fakeId = new mongoose.Types.ObjectId().toString();

  const response = await request(app)
    .delete(`/api/posts/${fakeId}`)
    .set("Authorization", `Bearer ${accessToken}`);

  expect(response.status).toBe(404);
});

test("Like Post without authorization", async () => {
  const response = await request(app)
    .post(`/api/posts/${postId}/like`);

  expect(response.status).toBe(401);
});

test("Unlike Post without authorization", async () => {
  const response = await request(app)
    .delete(`/api/posts/${postId}/like`);

  expect(response.status).toBe(401);
});

let secondAccessToken;

test("Update another user's Post", async () => {
  const register = await request(app)
    .post("/api/auth/register")
    .send({
      username: "AnotherUser",
      email: "another@example.com",
      password: "TestPassword123",
    });

  expect(register.status).toBe(201);

  const login = await request(app)
    .post("/api/auth/login")
    .send({
      email: "another@example.com",
      password: "TestPassword123",
    });

  expect(login.status).toBe(200);
  secondAccessToken = login.body.accessToken;
  expect(secondAccessToken).toBeDefined();

  const response = await request(app)
    .patch(`/api/posts/${postId}`)
    .set("Authorization", `Bearer ${secondAccessToken}`)
    .send({
      title: "Unauthorized Title",
      content: "Unauthorized Content",
    });

  expect(response.status).toBe(403);
});

test("Delete another user's Post", async () => {
  const response = await request(app)
    .delete(`/api/posts/${postId}`)
    .set("Authorization", `Bearer ${secondAccessToken}`);

  expect(response.status).toBe(403);

  const post = await Post.findById(postId);
  expect(post).not.toBeNull();
});







test("Delete Post", async () => {
  const response = await request(app)
    .delete(`/api/posts/${postId}`)
    .set("Authorization", `Bearer ${accessToken}`);
  expect(response.status).toBe(204);
  const post = await Post.findById(postId);
  expect(post).toBeNull();
});


