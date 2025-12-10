import { APIRequestContext, APIResponse } from "@playwright/test";

export interface RequestOptions {
  headers?: Record<string, string>;
  params?: Record<string, string | number | boolean>;
  data?: unknown;
  timeout?: number;
  failOnStatusCode?: boolean;
  baseURL?: string; // Optional override for baseURL
}

export interface ApiResponse<T = unknown> {
  status: number;
  statusText: string;
  headers: Record<string, string>;
  body: T;
  ok: boolean;
}

/**
 * API utility class providing wrapper methods for common HTTP operations
 */
export class ApiUtils {
  private request?: APIRequestContext;
  private baseURL?: string;
  private defaultHeaders: Record<string, string>;

  constructor() {
    this.defaultHeaders = {
      "Content-Type": "application/json",
    };
  }

  /**
   * Set the request context and optional base URL
   * This must be called before making any API requests
   */
  setRequestContext(request: APIRequestContext, baseURL?: string): void {
    this.request = request;
    this.baseURL = baseURL;
  }

  /**
   * Set the base URL for all requests
   */
  setBaseURL(baseURL: string): void {
    this.baseURL = baseURL;
  }

  /**
   * Set default headers for all requests
   */
  setDefaultHeaders(headers: Record<string, string>): void {
    this.defaultHeaders = { ...this.defaultHeaders, ...headers };
  }

  /**
   * Add a default header
   */
  addDefaultHeader(key: string, value: string): void {
    this.defaultHeaders[key] = value;
  }

  /**
   * Remove a default header
   */
  removeDefaultHeader(key: string): void {
    delete this.defaultHeaders[key];
  }

  /**
   * Build full URL from base URL and endpoint
   */
  private buildUrl(endpoint: string, overrideBaseURL?: string): string {
    if (endpoint.startsWith("http://") || endpoint.startsWith("https://")) {
      return endpoint;
    }
    const base = overrideBaseURL || this.baseURL;
    return base ? `${base}${endpoint}` : endpoint;
  }

  /**
   * Ensure request context is set
   */
  private ensureRequestContext(): APIRequestContext {
    if (!this.request) {
      throw new Error(
        "Request context not set. Call setRequestContext() before making API requests."
      );
    }
    return this.request;
  }

  /**
   * Merge default headers with request-specific headers
   */
  private mergeHeaders(headers?: Record<string, string>): Record<string, string> {
    return { ...this.defaultHeaders, ...headers };
  }

  /**
   * Parse response and return standardized format
   */
  private async parseResponse<T>(response: APIResponse): Promise<ApiResponse<T>> {
    const contentType = response.headers()["content-type"] || "";
    let body: T;

    try {
      if (contentType.includes("application/json")) {
        body = (await response.json()) as T;
      } else {
        body = (await response.text()) as unknown as T;
      }
    } catch {
      body = (await response.text()) as unknown as T;
    }

    return {
      status: response.status(),
      statusText: response.statusText(),
      headers: response.headers(),
      body,
      ok: response.ok(),
    };
  }

  /**
   * Perform GET request
   */
  async get<T = unknown>(endpoint: string, options?: RequestOptions): Promise<ApiResponse<T>> {
    const request = this.ensureRequestContext();
    const url = this.buildUrl(endpoint, options?.baseURL);
    const headers = this.mergeHeaders(options?.headers);
    const params = options?.params;

    try {
      const response = await request.get(url, {
        headers,
        params,
        timeout: options?.timeout,
        failOnStatusCode: options?.failOnStatusCode ?? true,
      });

      return await this.parseResponse<T>(response);
    } catch (error) {
      console.error(`GET request failed for ${url}:`, error);
      throw error;
    }
  }

  /**
   * Perform POST request
   */
  async post<T = unknown>(endpoint: string, options?: RequestOptions): Promise<ApiResponse<T>> {
    const request = this.ensureRequestContext();
    const url = this.buildUrl(endpoint, options?.baseURL);
    const headers = this.mergeHeaders(options?.headers);

    try {
      const response = await request.post(url, {
        headers,
        data: options?.data,
        timeout: options?.timeout,
        failOnStatusCode: options?.failOnStatusCode ?? true,
      });

      return await this.parseResponse<T>(response);
    } catch (error) {
      console.error(`POST request failed for ${url}:`, error);
      throw error;
    }
  }

  /**
   * Perform PUT request
   */
  async put<T = unknown>(endpoint: string, options?: RequestOptions): Promise<ApiResponse<T>> {
    const request = this.ensureRequestContext();
    const url = this.buildUrl(endpoint, options?.baseURL);
    const headers = this.mergeHeaders(options?.headers);

    try {
      const response = await request.put(url, {
        headers,
        data: options?.data,
        timeout: options?.timeout,
        failOnStatusCode: options?.failOnStatusCode ?? true,
      });

      return await this.parseResponse<T>(response);
    } catch (error) {
      console.error(`PUT request failed for ${url}:`, error);
      throw error;
    }
  }

  /**
   * Perform PATCH request
   */
  async patch<T = unknown>(endpoint: string, options?: RequestOptions): Promise<ApiResponse<T>> {
    const request = this.ensureRequestContext();
    const url = this.buildUrl(endpoint, options?.baseURL);
    const headers = this.mergeHeaders(options?.headers);

    try {
      const response = await request.patch(url, {
        headers,
        data: options?.data,
        timeout: options?.timeout,
        failOnStatusCode: options?.failOnStatusCode ?? true,
      });

      return await this.parseResponse<T>(response);
    } catch (error) {
      console.error(`PATCH request failed for ${url}:`, error);
      throw error;
    }
  }

  /**
   * Perform DELETE request
   */
  async delete<T = unknown>(endpoint: string, options?: RequestOptions): Promise<ApiResponse<T>> {
    const request = this.ensureRequestContext();
    const url = this.buildUrl(endpoint, options?.baseURL);
    const headers = this.mergeHeaders(options?.headers);

    try {
      const response = await request.delete(url, {
        headers,
        data: options?.data,
        timeout: options?.timeout,
        failOnStatusCode: options?.failOnStatusCode ?? true,
      });

      return await this.parseResponse<T>(response);
    } catch (error) {
      console.error(`DELETE request failed for ${url}:`, error);
      throw error;
    }
  }

  /**
   * Perform HEAD request
   */
  async head(endpoint: string, options?: RequestOptions): Promise<ApiResponse> {
    const request = this.ensureRequestContext();
    const url = this.buildUrl(endpoint, options?.baseURL);
    const headers = this.mergeHeaders(options?.headers);

    try {
      const response = await request.head(url, {
        headers,
        timeout: options?.timeout,
        failOnStatusCode: options?.failOnStatusCode ?? true,
      });

      return await this.parseResponse(response);
    } catch (error) {
      console.error(`HEAD request failed for ${url}:`, error);
      throw error;
    }
  }

  /**
   * Perform a custom request with any HTTP method
   */
  async customRequest<T = unknown>(
    method: string,
    endpoint: string,
    options?: RequestOptions
  ): Promise<ApiResponse<T>> {
    const request = this.ensureRequestContext();
    const url = this.buildUrl(endpoint, options?.baseURL);
    const headers = this.mergeHeaders(options?.headers);

    try {
      const response = await request.fetch(url, {
        method,
        headers,
        data: options?.data,
        params: options?.params,
        timeout: options?.timeout,
        failOnStatusCode: options?.failOnStatusCode ?? true,
      });

      return await this.parseResponse<T>(response);
    } catch (error) {
      console.error(`${method} request failed for ${url}:`, error);
      throw error;
    }
  }

  /**
   * Verify response status code
   */
  static verifyStatus(response: ApiResponse, expectedStatus: number): void {
    if (response.status !== expectedStatus) {
      throw new Error(
        `Expected status ${expectedStatus}, but got ${response.status}. Response: ${JSON.stringify(response.body)}`
      );
    }
  }

  /**
   * Verify response contains expected data
   */
  static verifyResponseContains<T>(response: ApiResponse<T>, expectedData: Partial<T>): void {
    const body = response.body as Record<string, unknown>;
    const expected = expectedData as Record<string, unknown>;

    for (const [key, value] of Object.entries(expected)) {
      if (body[key] !== value) {
        throw new Error(
          `Response does not contain expected data. Key: ${key}, Expected: ${String(value)}, Actual: ${String(body[key])}`
        );
      }
    }
  }
}
