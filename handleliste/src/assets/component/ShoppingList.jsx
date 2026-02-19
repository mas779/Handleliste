import ShoppingItem from "./ShoppingItem"

// Komponent som viser liste med alle varene
export default function ShoppingList({ items, onToggle, onUpdateQuantity }) {
  return (
    <section>
      <ul>
        {/* Gjenta hver vare og lag en ShoppingItem komponent */}
        {items.map((item) => (
          <ShoppingItem
            key={item.id}
            item={item}
            onToggle={onToggle}
            onUpdateQuantity={onUpdateQuantity}
          />
        ))}
      </ul>
    </section>
  )
}

