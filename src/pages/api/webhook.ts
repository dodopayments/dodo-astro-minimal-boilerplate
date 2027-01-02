import { Webhooks } from "@dodopayments/astro";
import { DODO_PAYMENTS_WEBHOOK_KEY } from "astro:env/server";

export const prerender = false;

export const POST = Webhooks({
  webhookKey: DODO_PAYMENTS_WEBHOOK_KEY,
  // Event handlers
  onSubscriptionActive: async (payload) => {
    console.log("Subscription activated:", payload);
    // Handle active subscription
  },

  onSubscriptionCancelled: async (payload) => {
    console.log("Subscription cancelled:", payload);
    // Handle cancelled subscription
  },
});
