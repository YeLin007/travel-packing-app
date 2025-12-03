export default function Item({ item, onToggleItem, onDeleteItem }) {
  const { id, description, quantity, packed } = item;

  return (
    <li className={`item ${packed ? "item-packed" : ""}`}>
      <div className="item-main">
        <input
          className="item-checkbox"
          type="checkbox"
          checked={packed}
          onChange={() => onToggleItem(id)}
        />

        <div className="item-text">
          <span className={`item-title ${packed ? "packed" : ""}`}>
            {quantity}× {description}
          </span>
          <div className="item-meta">
            <span className="item-pill">
              {packed ? "Packed" : "Not packed yet"}
            </span>
          </div>
        </div>
      </div>

      <button
        className="btn-icon"
        type="button"
        aria-label="Remove item"
        onClick={() => onDeleteItem(id)}
      >
        ✕
      </button>
    </li>
  );
}
