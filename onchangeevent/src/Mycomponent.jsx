import React, { useState } from "react";

function MyComponent() {
  const [name, setName] = useState("Guest");
  const [quantity, setQuantity] = useState(1);
  const [comment, setComment] = useState("N/A");
  const [payment, setPayment] = useState("");
  const [shipping, setShipping] = useState("");

  return (
    <>
      <input value={name} onChange={(e) => setName(e.target.value)} />
      <p>Name: {name}</p>

      <input
        type="number"
        value={quantity}
        onChange={(e) => setQuantity(Number(e.target.value))}
      />
      <p>Quantity: {quantity}</p>

      <textarea
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        placeholder="Enter delivery instructions"
      />
      <p>Comment: {comment}</p>

      <select value={payment} onChange={(e) => setPayment(e.target.value)}>
        <option value="">Select an option</option>
        <option value="Visa">Visa</option>
        <option value="Binance">Binance</option>
        <option value="Paypal">Paypal</option>
      </select>
      <p>Payment Method: {payment}</p>

      <label>
        <input
          type="radio"
          value="Pickup"
          checked={shipping === "Pickup"}
          onChange={(e) => setShipping(e.target.value)}
        />
        Pick up
      </label>

      <label>
        <input
          type="radio"
          value="Delivery"
          checked={shipping === "Delivery"}
          onChange={(e) => setShipping(e.target.value)}
        />
        Delivery
      </label>

      <p>Shipping: {shipping}</p>
    </>
  );
}

export default MyComponent;
