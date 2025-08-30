import express from "express";
import Stripe from "stripe";
import bodyParser from "body-parser";
import cors from "cors";

const app = express();
const stripe = new Stripe("pk_live_51RuSnHQXop5tU0stV8Qm2dyRN6d5ex2cIF0fCMZCsnLh6jGfj4sPBc19OfTVQEOD4jaNYrdGEE07h4VJIbg7vpm500jzUldEOG';"); // 🔑 Replace with your secret key

app.use(bodyParser.json());
app.use(cors());

// Create a Checkout session
app.post("/create-checkout-session", async (req, res) => {
  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "payment",
      line_items: [
        {
          price: req.body.priceId, // Price ID from your Stripe product
          quantity: 1,
        },
      ],
      success_url: "http://localhost:5500/success.html", // Change to your hosted site
      cancel_url: "http://localhost:5500/cancel.html",
    });
    res.json({ id: session.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(4242, () => console.log("Server running on http://localhost:4242"));

const express = require("express");
const app = express();
const stripe = require("stripe")("sk_test_xxx"); // Replace with your real Secret Key
const bodyParser = require("body-parser");
const cors = require("cors");

app.use(cors());
app.use(bodyParser.json());

const YOUR_DOMAIN = "http://localhost:5500"; // Live Server URL

app.post("/create-checkout-session", async (req, res) => {
  const { priceId } = req.body;
  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      mode: "payment",
      success_url: `${YOUR_DOMAIN}/success.html`,
      cancel_url: `${YOUR_DOMAIN}/cancel.html`,
    });
    res.json({ id: session.id });
  } catch (error) {
    res.status(500).send({ error: error.message });
  }
});

app.listen(4242, () => console.log("Running on port 4242"));
