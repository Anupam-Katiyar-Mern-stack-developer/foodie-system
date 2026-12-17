import "dotenv/config";
import http from "http";
import app from "./app.js";
import supabase from "./config/supabase.js";
import { connectDatabase } from "./config/database.js";
import { initializeSocket } from "./socket/socket.js";
import { expireDeliveryOffersService } from "./services/delivery.service.js";
import { emitDeliveryOfferResponse } from "./socket/order.socket.js";
import { reconcilePendingPaymentsService } from "./services/payment.service.js";
import { processOrderEmails } from "./services/notification.service.js";
import { paymentConfigured } from "./services/payment.service.js";

import { connectRedis } from "./config/redis.js";

const PORT = process.env.PORT || 5000;

const httpServer = http.createServer(app);

initializeSocket(httpServer);

let paymentTimer;
const checkPayments = async () => {
  try {
    await reconcilePendingPaymentsService();
  } catch (error) {
    console.error("Payment recovery worker:", error.message);
  } finally {
    if (!expiryStopped) {
      paymentTimer = setTimeout(checkPayments, 30000);
      paymentTimer.unref();
    }
  }
};

let expiryTimer;
let expiryStopped = false;

const checkExpiredOffers = async () => {
  try {
    const expiredOffers = await expireDeliveryOffersService();
    await processOrderEmails().catch((error) =>
      console.error("Order email worker:", error.message),
    );

    for (const offer of expiredOffers) {
      try {
        emitDeliveryOfferResponse(offer);
      } catch (error) {
        console.error(
          "Delivery offer expiry socket error:",
          offer.assignmentId,
          error.message,
        );
      }
    }
  } catch (error) {
    console.error("Delivery offer expiry error:", error.message);
  } finally {
    if (!expiryStopped) {
      expiryTimer = setTimeout(checkExpiredOffers, 5000);
      expiryTimer.unref();
    }
  }
};

httpServer.on("close", () => {
  expiryStopped = true;
  clearTimeout(expiryTimer);
  clearTimeout(paymentTimer);
});

const startServer = async () => {
  console.log("Supabase client initialized:", !!supabase);

  try {
    await connectRedis();
    await connectDatabase();
    console.log(
      `Razorpay: ${paymentConfigured() ? "configured" : "missing keys"} (${process.env.RAZORPAY_KEY_ID?.startsWith("rzp_live_") ? "live" : "test"} mode)`,
    );

    httpServer.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
      void checkExpiredOffers();
      void checkPayments();
    });
  } catch (error) {
    console.error("Server start error:", error.message);
    process.exit(1);
  }
};

startServer();
