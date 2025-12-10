# API Utils

Wrapper methods for common Playwright API operations.

## Usage

### Basic Usage

```typescript
import { test } from "@playwright/test";
import { ApiUtils } from "@utils/apiutils/api-utils";

test("example API test", async ({ request }) => {
  const api = new ApiUtils();
  
  // Set request context and base URL once
  api.setRequestContext(request, "https://api.example.com");

  // GET request - only endpoint and user-facing options
  const getResponse = await api.get("/users/1");
  console.log(getResponse.body);

  // POST request
  const postResponse = await api.post("/users", {
    data: { name: "John", email: "john@example.com" },
  });

  // PUT request
  const putResponse = await api.put("/users/1", {
    data: { name: "Jane" },
  });

  // DELETE request
  const deleteResponse = await api.delete("/users/1");

  // PATCH request
  const patchResponse = await api.patch("/users/1", {
    data: { email: "newemail@example.com" },
  });
});
```

### With Custom Headers

```typescript
const api = new ApiUtils();
api.setRequestContext(request, "https://api.example.com");
api.setDefaultHeaders({ Authorization: "Bearer token123" });
api.addDefaultHeader("X-Custom-Header", "value");

const response = await api.get("/protected-endpoint");
```

### With Query Parameters

```typescript
const api = new ApiUtils();
api.setRequestContext(request, "https://api.example.com");

const response = await api.get("/users", {
  params: { page: 1, limit: 10, active: true },
});
```

### Error Handling

```typescript
const api = new ApiUtils();
api.setRequestContext(request, "https://api.example.com");

try {
  const response = await api.get("/users/1", {
    failOnStatusCode: false, // Don't throw on non-2xx status
  });

  ApiUtils.verifyStatus(response, 200);
  ApiUtils.verifyResponseContains(response, { name: "John" });
} catch (error) {
  console.error("Request failed:", error);
}
```

### Custom Request Method

```typescript
const api = new ApiUtils();
api.setRequestContext(request, "https://api.example.com");

const response = await api.customRequest("OPTIONS", "/endpoint", {
  headers: { "Custom-Header": "value" },
});
```

### Override Base URL Per Request

You can override the base URL for individual requests:

```typescript
const api = new ApiUtils();
api.setRequestContext(request, "https://api.example.com");

// Uses default base URL
const response1 = await api.get("/users/1");

// Override base URL for this request
const response2 = await api.get("/users/1", {
  baseURL: "https://other-api.example.com",
});
```

### Full URL Support

You can also use full URLs instead of baseURL + endpoint:

```typescript
const api = new ApiUtils();
api.setRequestContext(request);

const response = await api.get("https://api.example.com/users/1");
```

