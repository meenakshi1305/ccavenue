import { useLocation } from "react-router-dom";

const PaymentSuccess = () => {
  const query = new URLSearchParams(useLocation().search);
  const orderId = query.get("order_id");
  const amount = query.get("amount");

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1 style={{ color: "green" }}>Payment Successful</h1>
      <p>Order ID: {orderId}</p>
      <p>Amount Paid: ₹{amount}</p>
      <a href="/">Go Back</a>
    </div>
  );
};

export default PaymentSuccess;
