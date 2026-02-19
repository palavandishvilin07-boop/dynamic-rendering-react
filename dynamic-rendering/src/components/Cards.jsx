import { useEffect, useState } from "react";
import "./Cards.css";

function Cards() {
  const [cards, setCards] = useState([]);

  useEffect(() => {
    fetch("https://raw.githubusercontent.com/palavandishvilin07-boop/react-dynamic-data/refs/heads/main/cardsdata.json")
      .then((response) => response.json())
      .then((data) => setCards(data))
      .catch((error) => console.error("Error fetching data:", error));
  }, []);

  return (
    <div className="cards-container">
      {cards.map((card) => (
        <div className="card" key={card.id}>
          <h2>{card.title}</h2>
          <p>{card.description}</p>
          <span>{card.level}</span>
        </div>
      ))}
    </div>
  );
}

export default Cards;
