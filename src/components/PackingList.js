import Item from "./Item";

export default function PackingList({
  items,
  onToggleItem,
  onDeleteItem,
  onClearList,
}) {
  const totalCount = items.length;

  return (
    <section className="list-panel">
      <header className="list-header">
        <div className="list-title">Packing items</div>

        <div className="list-meta">
          <span className="list-count">
            {totalCount === 0
              ? "No items yet"
              : `${totalCount} item${totalCount > 1 ? "s" : ""}`}
          </span>

          {totalCount > 0 && (
            <button className="btn-secondary" onClick={onClearList}>
              Clear all
            </button>
          )}
        </div>
      </header>

      {items.length === 0 ? (
        <p className="empty-message">
          Your packing list is empty. Start adding a few essentials.
        </p>
      ) : (
        <ul className="list">
          {items.map((item) => (
            <Item
              key={item.id}
              item={item}
              onToggleItem={onToggleItem}
              onDeleteItem={onDeleteItem}
            />
          ))}
        </ul>
      )}
    </section>
  );
}


