import { State, City } from "country-state-city";
import "./payment.css";
import { useState } from "react";
import axios from "axios";

const payment = () => {
  const [totalAmount, setTotalAmount] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    mobileNumber: "",
    email: "",
    state: "",
    city: "",
    pinCode: "",
    country: "",
    gstDetails: "",
    amount: "",
    terms: false,
  });
  const [errors, setErrors] = useState({});

  const states = State.getStatesOfCountry("IN");
  const cities = City.getCitiesOfState("IN", formData.state);

  const handleAmountChange = (e) => {
    const amount = Number(e.target.value);

    if (!amount) {
      setTotalAmount("");
      return;
    }

    const gst = amount * 0.18;
    const total = amount + gst;

    setTotalAmount(total.toFixed(2));

    setFormData((prev) => ({
      ...prev,
      amount: amount,
    }));
  };

  const validateForm = () => {
    let errors = {};

    if (!formData.name.trim()) errors.name = true;
    if (!/^[6-9]\d{9}$/.test(formData.mobileNumber)) errors.mobileNumber = true;
    if (!/^[a-zA-Z0-9._%+-]+@gmail\.com$/.test(formData.email))
      errors.email = true;
    if (!formData.state) errors.state = true;
    if (!formData.city) errors.city = true;
    if (!/^\d{6}$/.test(formData.pinCode)) errors.pinCode = true;
    if (!formData.country) errors.country = true;
    if (!formData.amount) errors.amount = true;
    if (!formData.terms) errors.terms = true;

    setErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const getInputClass = (field) => {
    return errors[field] ? "form-input error-border" : "form-input";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (!validateForm()) return;

      const res = await axios.post("http://localhost:5000/api/pay", {
        ...formData,
        amount: totalAmount,
      });

      const { payment_url, encRequest, accessCode } = res.data;

      const form = document.createElement("form");
      form.method = "POST";
      form.action = payment_url;

      const encRequestInput = document.createElement("input");
      encRequestInput.type = "hidden";
      encRequestInput.name = "encRequest";
      encRequestInput.value = encRequest;

      const accessCodeInput = document.createElement("input");
      accessCodeInput.type = "hidden";
      accessCodeInput.name = "access_code";
      accessCodeInput.value = accessCode;

      form.appendChild(encRequestInput);
      form.appendChild(accessCodeInput);

      document.body.appendChild(form);
      form.submit();
    } catch (error) {
      console.log("Payment Error:", error);
    }
  };

  return (
    <div className="main-container">
      <div className="left-section">
        <div className="profile-wrapper">
          <img src=" " alt="Profile" className="profile-img" />
        </div>
        <h2 className="brand-name">Finwallet</h2>
      </div>

      <div className="right-section">
        <div className="tabs">
          <h1 className="active-tab">Form</h1>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>
              Name : <span>*</span>
            </label>
            <input
              type="text"
              placeholder="Name"
              className={getInputClass("name")}
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
            />
          </div>

          <div className="form-group">
            <label>
              Mobile Number : <span>*</span>
            </label>
            <input
              type="text"
              placeholder="Please enter mobile number"
              className={getInputClass("mobileNumber")}
              value={formData.mobileNumber}
              onChange={(e) =>
                setFormData({ ...formData, mobileNumber: e.target.value })
              }
            />
          </div>

          <div className="form-group">
            <label>
              Email : <span>*</span>
            </label>
            <input
              type="email"
              placeholder="Please enter email"
              className={getInputClass("email")}
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
            />
          </div>

          <div className="form-group">
            <label>
              State : <span>*</span>
            </label>
            <select
              value={formData.state}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  state: e.target.value,
                  city: "",
                })
              }
              className={getInputClass("state")}
            >
              <option value="">-- Select --</option>
              {states.map((state) => (
                <option key={state.isoCode} value={state.isoCode}>
                  {state.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>
              City : <span>*</span>
            </label>
            <select
              value={formData.city}
              onChange={(e) =>
                setFormData({ ...formData, city: e.target.value })
              }
              className={getInputClass("city")}
              disabled={!formData.state}
            >
              <option value="">-- Select --</option>
              {cities.map((city) => (
                <option key={city.name} value={city.name}>
                  {city.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>
              Pin Code/ Zip Code : <span>*</span>
            </label>
            <input
              type="text"
              placeholder="Pin Code/ Zip Code"
              className={getInputClass("pinCode")}
              value={formData.pinCode}
              onChange={(e) =>
                setFormData({ ...formData, pinCode: e.target.value })
              }
            />
          </div>

          <div className="form-group">
            <label>
              Country : <span>*</span>
            </label>
            <input
              type="text"
              placeholder="Country"
              className={getInputClass("country")}
              value={formData.country}
              onChange={(e) =>
                setFormData({ ...formData, country: e.target.value })
              }
            />
          </div>

          <div className="form-group">
            <label>GST Details :</label>
            <textarea
              placeholder="GST Details"
              value={formData.gstDetails}
              onChange={(e) =>
                setFormData({ ...formData, gstDetails: e.target.value })
              }
            ></textarea>
          </div>

          <div className="form-group">
            <label>
              Amount : <span>*</span>
            </label>
            <select
              value={formData.amount}
              onChange={handleAmountChange}
              className={getInputClass("amount")}
            >
              <option value="">-- Select --</option>
              <option value="5000">5000 + GST 900</option>
              <option value="15000">15000 + GST 2700</option>
              <option value="25000">25000 + GST 4500</option>
            </select>
          </div>

          <div className="terms">
            <input
              type="checkbox"
              checked={formData.terms}
              className={getInputClass("terms")}
              onChange={(e) =>
                setFormData({ ...formData, terms: e.target.checked })
              }
              required
            />
            <span>I accept Terms & Conditions</span>
          </div>

          <div className="pay-now-container">
            <input
              type="text"
              value={totalAmount}
              className="total-amt"
              readOnly
            />
            <button type="submit">Pay Now</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default payment;
