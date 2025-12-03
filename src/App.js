import { useState } from "react";
import Logo from "./components/Logo";
import Form from "./components/Form";
import PackingList from "./components/PackingList";
import Stats from "./components/Stats";

export default function App() {
  const [items, setItems] = useState([]);

  // Add a new item to the packing list
  function handleAddItem(item) {
    setItems((prevItems) => [...prevItems, item]);
  }

  // Toggle packed/unpacked state
  function handleToggleItem(id) {
    setItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id ? { ...item, packed: !item.packed } : item
      )
    );
  }

  // Remove single item
  function handleDeleteItem(id) {
    setItems((prevItems) => prevItems.filter((item) => item.id !== id));
  }

  // Optional improvement: clear entire list
  function handleClearList() {
    const ok = window.confirm("Clear the entire packing list?");
    if (!ok) return;
    setItems([]);
  }

  return (
    <div className="app">
      <div className="app-shell">
        <Logo />
        <Form onAddItem={handleAddItem} />
        <PackingList
          items={items}
          onToggleItem={handleToggleItem}
          onDeleteItem={handleDeleteItem}
          onClearList={handleClearList}
        />
        <Stats items={items} />
      </div>
    </div>
  );
}
