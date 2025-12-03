export default function Stats({ items }) {
  if (items.length === 0) {
    return (
      <footer className="stats">
        <div className="stats-main">
          <span>No items packed yet.</span>
          <span className="stats-sub">
            Add a few things above to start tracking your packing progress.
          </span>
        </div>
      </footer>
    );
  }

  const total = items.length;
  const packed = items.filter((item) => item.packed).length;
  const percent = Math.round((packed / total) * 100);

  return (
    <footer className="stats">
      <div className="stats-main">
        <span>
          <strong>{packed}</strong> / {total} items packed
        </span>
        <span className="stats-sub">
          You are <strong>{percent}%</strong> ready for your trip.
        </span>
      </div>
    </footer>
  );
}
