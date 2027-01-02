import { CustomerPortal } from "@dodopayments/astro";
import { DODO_PAYMENTS_API_KEY, DODO_PAYMENTS_ENVIRONMENT } from "astro:env/server";

export const prerender = false;

export const GET = CustomerPortal({
  bearerToken: DODO_PAYMENTS_API_KEY,
  environment: DODO_PAYMENTS_ENVIRONMENT,
});
