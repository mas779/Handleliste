import { useState } from "react";
import "./App.css";
import AddForm from "./assets/component/AddForm";
import ShoppingList from "./assets/component/ShoppingList";

// Hovedkomponent for handlelisten
function App() {
  // State for å lagre alle varene i handlelisten
  const [items, setItems] = useState([
    {
      id: 1,
      name: "Melk",
      quantity: 2,
      purchased: false
    },
    {
      id: 2,
      name: "Egg",
      quantity: 1,
      purchased: true
    }
  ])

  const addItem = (name, quantity) => {
    const newItem = {
      id: Date.now(),
      name: name,
      quantity: Number(quantity),
      purchased: false
    }

    setItems([newItem, ...items])
  }

  const togglePurchased = (id) => {
    setItems(
      items.map((item) =>
        item.id === id
          ? { ...item, purchased: !item.purchased }
          : item
      )
    )
  }

  const updateQuantity = (id, newQuantity) => {
    const amount = Number(newQuantity)

    if (amount < 1) return

    setItems(
      items.map((item) =>
        item.id === id
          ? { ...item, quantity: amount }
          : item
      )
    )
  }

  return (
    <main>
      <h1>Handleliste</h1>

      <AddForm onAdd={addItem} />

      <ShoppingList
        items={items}
        onToggle={togglePurchased}
        onUpdateQuantity={updateQuantity}
      />
    </main>
  )
}

export default App
