import { test, describe, expect } from "bun:test";

test("example test", () => {
  const a = 1 + 2
  if (a !== 3) throw new Error("Test failed")
})

test("signup route should return 200", async () => {
  const response = await fetch("http://localhost:3000/api/v1/user/signup", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      username: "testuser",
      password: "testpassword",
    }),
  });

  expect(response.status).toBe(200);
  const data = await response.json();
  expect(data).toHaveProperty("message");
});

test("signin route should return 200", async () => {
  const response = await fetch("http://localhost:3000/api/v1/user/signin", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      username: "testuser",
      password: "testpassword",
    }),
  });
console.log("response", response)
  expect(response.status).toBe(200);
  const data = await response.json();
  expect(data).toHaveProperty("message");
});

test("health route should return 200", async () => {
  const response = await fetch("http://localhost:3000/api/v1/health", {
    method: "GET",
  });

  expect(response.status).toBe(200);
  const data = await response.json();
  expect(data).toHaveProperty("message");
});