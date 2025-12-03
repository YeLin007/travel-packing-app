import { useState } from "react";

export default function Form({ onAddItem }) {
  const [description, setDescription] = useState("");
  const [quantity, setQuantity] = useState(1);

  function handleSubmit(e) {
    e.preventDefault();

    if (!description.trim()) return;

    const newItem = {
      id: Date.now(),
      description: description.trim(),
      quantity,
      packed: false,
    };

    onAddItem(newItem);
    setDescription("");
    setQuantity(1);
  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <div className="form-header">
        <h2>Trip inventory</h2>
        <span className="form-caption">
          Add what you need to bring for your journey.
        </span>
      </div>

      <div className="form-grid">
        <div className="field">
          <span className="field-label">Quantity</span>
          <input
            type="number"
            min="1"
            max="99"
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value) || 1)}
          />
        </div>

        <div className="field">
          <span className="field-label">Item description</span>
          <input
            type="text"
            placeholder="e.g. Laptop charger, passport, hoodie…"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <button className="btn-primary" type="submit">
          Add to list
        </button>
      </div>
    </form>
  );
}
