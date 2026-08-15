const stripe = require("./stripe");

/**
 * CREATE PAYMENT INTENT
 */
exports.createPayment = async (req, res) => {
  try {
    const { amount, currency } = req.body;

    if (!amount || amount < 100) {
      return res.status(400).json({
        error: "Invalid amount",
      });
    }

    const paymentIntent =
      await stripe.paymentIntents.create({
        amount, // smallest unit (cents / paise)
        currency: currency || "usd",
        automatic_payment_methods: {
          enabled: true,
        },
      });

    res.json({
      clientSecret:
        paymentIntent.client_secret,
      id: paymentIntent.id,
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({
      error: "Payment creation failed",
    });
  }
};

/**
 * GET PAYMENT STATUS
 */
exports.getPayment = async (req, res) => {
  try {
    const { id } = req.params;

    const payment =
      await stripe.paymentIntents.retrieve(id);

    res.json(payment);

  } catch (err) {
    console.log(err);
    res.status(500).json({
      error: "Fetch failed",
    });
  }
};