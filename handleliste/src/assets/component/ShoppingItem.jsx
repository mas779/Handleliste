// Komponent for en enkelt vare i listen
function ShoppingItem({ item, onToggle, onUpdateQuantity }) {
  return (
    <li>
      {/* Avkryssingsboks for å markere vare som kjøpt */}
      <label>
        <input
          type="checkbox"
          checked={item.purchased}
          onChange={() => onToggle(item.id)}
        />
        <span>{item.name}</span>
      </label>

      {/* Input-felt for å endre antall */}
      <input
        type="number"
        min="1"
        value={item.quantity}
        onChange={(e) =>
          onUpdateQuantity(item.id, e.target.value)
        }
      />
    </li>
  )
}

export default ShoppingItem
