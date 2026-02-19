import { useState } from "react"

// Komponent for skjema som legger til nye varer
export default function AddForm({ onAdd }) {
  // State for skjemafeltene
  const [name, setName] = useState("") // Varenavn
  const [quantity, setQuantity] = useState("") // Antall
  const [error, setError] = useState("") // Feilmelding

  // Håndter form-innsending
  const handleSubmit = (e) => {
    e.preventDefault() // Forhindrer siden fra å laste på nytt

    // Validering: sjekk om feltene er fylt inn
    if (!name && !quantity) {
      setError("Du må fylle inn vare og antall.")
      return
    }

    if (!name) {
      setError("Du må skrive inn navnet på varen.")
      return
    }

    if (!quantity) {
      setError("Du må skrive inn antall.")
      return
    }

    // Send data til foreldre-komponent
    onAdd(name, quantity)

    // Tøm skjemaet etter innsending
    setName("")
    setQuantity("")
    setError("")
  }

  // Renderering av skjemaet
  return (
    <section>
      <form onSubmit={handleSubmit}>
        {/* Felt for varenavn */}
        <label>
          Vare
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </label>

        {/* Felt for antall */}
        <label>
          Antall
          <input
            type="number"
            min="1"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
          />
        </label>

        {/* Knapp for å legge til varen */}
        <button type="submit">Legg til vare</button>
      </form>

      {/* Vis feilmelding hvis det finnes */}
      {error && <p>{error}</p>}
    </section>
  )
}