import { useLocation } from "react-router-dom";

const PaymentFailure = () => {
  const query = new URLSearchParams(useLocation().search);
  const orderId = query.get("order_id");

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1 style={{ color: "red" }}>Payment Failed</h1>
      <p>Order ID: {orderId}</p>
      <a href="/">Try Again</a>
    </div>
  );
};

export default PaymentFailure;
