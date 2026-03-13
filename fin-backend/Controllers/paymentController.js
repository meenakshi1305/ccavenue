const qs = require("querystring");
const { encrypt, decrypt } = require("../Utils/ccavutil");
const User = require("../Models/User");

exports.initiatePayment = async (req, res) => {
  try {
    const { name, email, mobileNumber, amount, terms, status } = req.body;

    if (!name || !email || !mobileNumber || !amount || !terms) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const order_id = "ORD" + Date.now();

    await User.create({
      name,
      email,
      mobileNumber,
      amount,
      orderId: order_id,
      terms,
      status,
    });

    const merchantId = process.env.CCAVENUE_MERCHANT_ID;
    const accessCode = process.env.CCAVENUE_ACCESS_CODE;
    const workingKey = process.env.CCAVENUE_WORKING_KEY;
    const redirectURL = process.env.REDIRECT_URL;
    const cancelURL = process.env.CANCEL_URL;

    const data = {
      merchant_id: merchantId,
      order_id,
      currency: "INR",
      amount: parseFloat(amount).toFixed(2),
      redirect_url: redirectURL,
      cancel_url: cancelURL,
      billing_name: name,
      billing_email: email,
      billing_tel: mobileNumber,
      language: "EN",
    };

    const plainText = qs.stringify(data);

    const encryptedData = encrypt(plainText, workingKey);

    const paymentURL =
      "https://test.ccavenue.com/transaction/transaction.do?command=initiateTransaction";

    return res.json({
      payment_url: paymentURL,
      encRequest: encryptedData,
      accessCode: accessCode,
      order_id: order_id,
    });
  } catch (error) {
    console.error("Initiate Payment Error:", error);
    return res.status(500).json({ error: "Payment initiation failed" });
  }
};

exports.paymentResponse = async (req, res) => {
  try {
    const encResp = req.body.encResp;

    if (!encResp) {
      return res.status(400).send("No response received");
    }
    const redirectURL = process.env.REDIRECT_URL;
    const cancelURL = process.env.CANCEL_URL;
    const workingKey = process.env.CCAVENUE_WORKING_KEY;

    const decrypted = decrypt(encResp, workingKey);

    console.log("Decrypted Response:", decrypted);

    const responseData = qs.parse(decrypted);

    const orderStatus = responseData.order_status;
    const orderId = responseData.order_id;

    console.log("CCAvenue Parsed Response:", responseData);

    if (!orderId) {
      return res.status(400).send("Invalid order response");
    }

    if (orderStatus === "Success") {
      await User.findOneAndUpdate({ orderId }, { status: "approved" });
      return res.redirect(redirectURL);
    } else {
      await User.findOneAndUpdate({ orderId }, { status: "rejected" });
      return res.redirect(cancelURL);
    }
  } catch (error) {
    console.error("Payment Response Error:", error);
    return res.status(500).send("Error processing payment response");
  }
};
