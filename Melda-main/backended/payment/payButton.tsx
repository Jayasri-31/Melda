const handlePayment = async () => {

  const response = await fetch(
    "http://localhost:5000/api/payments/create-order",
    {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        amount: 100000,
      }),
    }
  );

  const order = await response.json();

  const options = {

    key:
      import.meta.env
        .VITE_RAZORPAY_KEY_ID,

    amount: order.amount,

    currency: order.currency,

    order_id: order.id,

    name: "Therapy App",

    handler: async function (response) {

      const verify = await fetch(
        "http://localhost:5000/api/payments/verify-payment",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify(response),
        }
      );

      const result = await verify.json();

      if (result.success) {
        alert("Payment Success");
      } else {
        alert("Verification Failed");
      }
    },
  };

  const razor =
    new window.Razorpay(options);

  razor.open();
};

export default function PayButton() {

  return (
    <button onClick={handlePayment}>
      Pay Now
    </button>
  );
}