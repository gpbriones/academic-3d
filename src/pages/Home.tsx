import { Link } from "react-router-dom";
import { topics } from "../data/topics";
//import { color } from "three/tsl";
//import type { ConstNode } from "three/webgpu";
import ReactMarkdown from "react-markdown";
import remarkMath from "remark-math";
import remarkGfm from "remark-gfm";
import rehypeKatex from "rehype-katex";
import "katex/dist/katex.min.css";

export default function Home() {
  return (
    <div className="container">
      <h1> Ciencias en Computación</h1>

      <DinamicCard
          estilo={card}
          title="Definición de Algoritmo"
          descripcion="Es una secuencia de pasos computacionales finitos y ordenados  que toman un valor o conjunto de valores como entrada y produce un valor o conjunto de valores como salida"
          text=""
        />

        <DinamicCard
          estilo={subcard}
          title="Algoritmos de ordenamiento"
          descripcion="Son de los algoritmos más comunes, resuelven el problemas de ordenamiento tomando 
          como entrada una secuencia de números, los cuales son devueltos a la salida ya ordenados"
          text={`
Entrada: Una secuencia de numeros $n$
$$\\{a_1,a_2,\\dots,a_n\\}$$

Salida: Una permutacion de la secuencia de entrada $$\\{a'_1,a'_2,\\dots,a'_n\\}$$ donde $$a'_1 \\le a'_2 \\le \\dots \\le a'_n$$
`               }

        />


      <div className="grid">
        {topics.map((topic) => (
          <Link
            key={topic.id}
            to={`/algorithm/${topic.id}`}
            className="card"
          >
            <h2>{topic.name}</h2>
            {/*<p>{topic.description}</p> */}
          </Link>
        ))}
      </div>
         <div>
    </div>
    </div>
    
  );
}



function DinamicCard({ title,descripcion, text , estilo}: { title: string; descripcion: string; text: string ; estilo:React.CSSProperties } ) {
  return (
    <div style={estilo}>
      <h3 style={{ marginBottom: "0.5rem" }}>{title}</h3>
      <p>{descripcion}</p>
      <ReactMarkdown
        remarkPlugins={[remarkMath, remarkGfm]}
        rehypePlugins={[rehypeKatex]}
      >
        {text}
      </ReactMarkdown>
    </div>
  );
}


const card = {
  color: "black",
  marginBottom: "0.5rem" ,
  padding: "2rem",
  borderRadius: "18px",
  boxShadow: "0 10px 20px rgba(0,0,0,0.08)",
  backgroundColor: "#f0f8ff",
};

const subcard = {
  color: "black",
  marginBottom: "0.5rem" ,
  padding: "2rem",
  borderRadius: "18px",
  boxShadow: "0 10px 20px rgba(0,0,0,0.08)",
  backgroundColor: "#77adff",
};