import { Checkout } from "@dodopayments/astro";
import {
  DODO_PAYMENTS_API_KEY,
  DODO_PAYMENTS_ENVIRONMENT,
  DODO_PAYMENTS_RETURN_URL,
} from "astro:env/server";

export const prerender = false;

export const GET = Checkout({
  bearerToken: DODO_PAYMENTS_API_KEY,
  returnUrl: DODO_PAYMENTS_RETURN_URL,
  environment: DODO_PAYMENTS_ENVIRONMENT,
  type: "static", // for static checkout links
});

// Using checkout sessions (POST)
export const POST = Checkout({
  bearerToken: DODO_PAYMENTS_API_KEY,
  returnUrl: DODO_PAYMENTS_RETURN_URL,
  environment: DODO_PAYMENTS_ENVIRONMENT,
  type: "session", // for checkout sessions
});
