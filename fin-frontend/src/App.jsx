import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Payment from "./pages/payment";
import PaymentSuccess from "./pages/paymentSuccess";
import PaymentFailure from "./pages/paymentFailure";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Payment />} />
        <Route path="/payment-success" element={<PaymentSuccess />} />
        <Route path="/payment-failure" element={<PaymentFailure />} />
      </Routes>
    </Router>
  );
}

export default App;
