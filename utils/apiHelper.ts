import { APIRequestContext, expect } from '@playwright/test';

const API_BASE_URL = process.env.API_BASE_URL || 'https://api.practicesoftwaretesting.com';

export class ApiHelper {
  constructor(private request: APIRequestContext) {}

  async registerAndLoginUser() {
    const timestamp = Date.now();
    const uniqueEmail = `qa.rashed.${timestamp}@testdomain.org`;
    const password = `Rashed#${timestamp}!Aa`;

    // 1. Register user via API (Pre-condition Data Seeding)
    const registerRes = await this.request.post(`${API_BASE_URL}/users/register`, {
      data: {
        first_name: 'Md',
        last_name: 'Rashedujjaman',
        address: {
          street: 'Nikunja-2',
          city: 'Dhaka',
          state: 'Dhaka',
          country: 'BD',
          postal_code: '1229',
        },
        phone: '01932111520',
        dob: '1999-02-28',
        password: password,
        email: uniqueEmail,
      },
    });

    if (registerRes.status() !== 201) {
      console.error('Register API Error:', await registerRes.text());
    }
    expect(registerRes.status()).toBe(201);

    // 2. Authenticate via API and retrieve JWT Access Token
    const loginRes = await this.request.post(`${API_BASE_URL}/users/login`, {
      data: {
        email: uniqueEmail,
        password: password,
      },
    });
    expect(loginRes.status()).toBe(200);
    const loginBody = await loginRes.json();

    return {
      email: uniqueEmail,
      token: loginBody.access_token,
    };
  }

  async getAvailableProduct() {
    const res = await this.request.get(`${API_BASE_URL}/products`);
    expect(res.status()).toBe(200);
    const body = await res.json();
    const inStockProduct = body.data.find((item: any) => item.in_stock === true);
    expect(inStockProduct).toBeDefined();
    return inStockProduct;
  }

  async getProductById(productId: string) {
    const res = await this.request.get(`${API_BASE_URL}/products/${productId}`);
    expect(res.status()).toBe(200);
    return await res.json();
  }
}