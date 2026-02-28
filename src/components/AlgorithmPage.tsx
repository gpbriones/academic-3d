import { useParams } from "react-router-dom";
import GeneticSimulation from "../algorithms/genetic/Simulation";
import { geneticPseudocode } from "../algorithms/genetic/pseudocode";

import PsoSimulation from "../algorithms/pso/Simulation";
import { psoPseudocode } from "../algorithms/pso/pseudocode";

import PseudocodeBlock from "./PseudocodeBlock";

import BubbleSimulation from "../algorithms/burbuja/Simulation";
import BubbleResumen  from "../algorithms/burbuja/Resumen";
import { bubblePseudocode } from "../algorithms/burbuja/pseudocode";
import { bubblePythonCode } from "../algorithms/burbuja/code";

import {topics} from "../data/topics"

export default function AlgorithmPage() {
  const { id } = useParams();

  const renderTopic = () => {
    const topic = topics.find(t=>t.id === id)
    return topic ? topic.name : null;
  }

   const renderResumen = () => {
    if (id === "genetic") return <GeneticSimulation />;
    if (id === "pso") return <PsoSimulation />;
    if (id === "burbuja") return <BubbleResumen />;
    return null;
  };


  const renderSimulation = () => {
    if (id === "genetic") return <GeneticSimulation />;
    if (id === "pso") return <PsoSimulation />;
    if (id === "burbuja") return <BubbleSimulation />;
    return null;
  };

  const renderPseudocode = () => {
    if (id === "genetic") return geneticPseudocode;
    if (id === "pso") return psoPseudocode;
    if (id === "burbuja") return bubblePseudocode;
    return "";
  };

  const renderPythonCode = () => {
    if (id === "genetic") return geneticPseudocode;
    if (id === "pso") return psoPseudocode;
    if (id === "burbuja") return bubblePythonCode;
    return "";
  };

return (
  <div style={pageContainer}>
    <div style={contentWrapper}>
      
      <h1 style={title}>{renderTopic()}</h1>

      <div style={gridLayout}>
        
        {/* Columna izquierda */}
        <section style={cardSection}>
          <h2 style={sectionTitle}>Resumen</h2>
          {renderResumen()}

          <h2 style={sectionTitle}>Pseudocódigo</h2>
          <PseudocodeBlock code={renderPseudocode()} language="text" />

        </section>

        {/* Columna derecha */}
        <section style={cardSection}>
          
          {id === "burbuja" && (
            <>
              <h2 style={sectionTitle}>Código ejecutable</h2>
              <PseudocodeBlock code={renderPythonCode()} language="python" />
            </>
          )}

          <div style={simulationWrapper}>
            {renderSimulation()}
          </div>

        </section>

      </div>
    </div>
  </div>
);
}

const pageContainer = {
  minHeight: "100vh",
  background: "linear-gradient(to bottom, #ffffff, #faf1f1)",
  padding: "0.5rem 1.5rem",
};

const contentWrapper = {
  maxWidth: "1200px",
  margin: "0 auto",
};

const title = {
  textAlign: "center" as const,
  color: "black",
  marginBottom: "0.5rem",
};

const gridLayout = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))",
  gap: "2rem",
};

const cardSection = {
  background: "rgba(255,255,255,0.05)",
  backdropFilter: "blur(10px)",
  border: "1px solid rgba(255,255,255,0.08)",
  borderRadius: "16px",
  padding: "2rem",
  color: "black",
  display: "flex",
  flexDirection: "column" as const,
  gap: "1.5rem",
};

const sectionTitle = {
  marginBottom: "0.5rem",
};

const simulationWrapper = {
  minHeight: "300px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};