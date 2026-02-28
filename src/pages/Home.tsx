import { Link } from "react-router-dom";
import { topics } from "../data/topics";

export default function Home() {
  return (
    <div className="container">
      <h1> Ciencias en Computación</h1>

      <Card
          title="Definición de Algoritmo"
          text="Es una secuencia de pasos computacionales finitos y ordenados  que toman un valor o conjunto de valores como entrada y produce un valor o conjunto de valores como salida"
        />

      <div className="grid">
        {topics.map((topic) => (
          <Link
            key={topic.id}
            to={`/algorithm/${topic.id}`}
            className="card"
          >
            <h2>{topic.name}</h2>
            <p>{topic.description}</p>
          </Link>
        ))}
      </div>

    </div>
  );
}


function Card({ title, text }: { title: string; text: string }) {
  return (
    <div style={card}>
      <h3 style={{ marginBottom: "0.5rem" }}>{title}</h3>
      <p>{text}</p>
    </div>
  );
}

const card = {
  padding: "2rem",
  borderRadius: "12px",
  boxShadow: "0 10px 20px rgba(0,0,0,0.08)",
  backgroundColor: "#e6ecf5",
};