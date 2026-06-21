// netlify/functions/stripe-webhook.js
// Stripe calls this automatically after every payment.
// It confirms orders, sends confirmation emails, and notifies your dashboard.

const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);

exports.handler = async (event) => {
  const sig = event.headers["stripe-signature"];
  let stripeEvent;

  // Verify the webhook is genuinely from Stripe (security check)
  try {
    stripeEvent = stripe.webhooks.constructEvent(
      event.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (err) {
    console.error("Webhook signature verification failed:", err.message);
    return { statusCode: 400, body: `Webhook Error: ${err.message}` };
  }

  // Handle different payment events
  switch (stripeEvent.type) {

    case "checkout.session.completed": {
      const session = stripeEvent.data.object;
      console.log("✅ Payment received:", {
        id: session.id,
        amount: session.amount_total / 100,
        currency: session.currency.toUpperCase(),
        customer_email: session.customer_email,
        shipping: session.shipping_details,
      });

      // ── TODO: Add your order fulfillment logic here ──
      // Examples:
      // 1. Save order to your database (Supabase, Firebase, etc.)
      // 2. Send confirmation email via Klaviyo/Mailchimp/SendGrid
      // 3. Notify your drop-ship supplier via their API
      // 4. Update inventory counts

      // Example order object you'd save:
      const order = {
        stripeSessionId: session.id,
        customerEmail: session.customer_email,
        amountPaid: session.amount_total / 100,
        currency: session.currency,
        shippingName: session.shipping_details?.name,
        shippingAddress: session.shipping_details?.address,
        status: "paid",
        createdAt: new Date().toISOString(),
      };

      console.log("Order to fulfill:", order);
      break;
    }

    case "payment_intent.payment_failed": {
      const intent = stripeEvent.data.object;
      console.log("❌ Payment failed:", intent.last_payment_error?.message);
      // Optionally notify customer or log for follow-up
      break;
    }

    case "charge.refunded": {
      const charge = stripeEvent.data.object;
      console.log("↩️ Refund issued:", charge.id);
      // Update order status to "refunded" in your database
      break;
    }

    default:
      console.log(`Unhandled event type: ${stripeEvent.type}`);
  }

  return { statusCode: 200, body: JSON.stringify({ received: true }) };
};
