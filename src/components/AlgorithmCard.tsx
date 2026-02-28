import { Link } from "react-router-dom";

export default function AlgorithmCard({ topic }: any) {
  return (
    <Link to={topic.path} style={{ textDecoration: "none", color: "inherit" }}>
      <div className="card">
        <h3>{topic.name}</h3>
        <p>{topic.description}</p>
      </div>
    </Link>
  );
}