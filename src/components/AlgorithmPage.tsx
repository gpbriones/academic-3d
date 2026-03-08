import { useParams } from "react-router-dom";
import QuickSortPage from "../algorithms/quicksort/QuickSortPage";
import BurbujaSortPage from "../algorithms/burbuja/BurbujaPage";
import {topics} from "../data/topics"

export default function AlgorithmPage() {
  const { id } = useParams();

  const renderTopic = () => {
    const topic = topics.find(t=>t.id === id)
    return topic ? topic.name : null;
  }

  const renderAlgoritmo = () => {
    if (id === "quicksort") return  <QuickSortPage />;
    if (id === "burbuja") return <BurbujaSortPage />;
    return "";
  };


return (
  <div style={pageContainer}>
    <div style={contentWrapper}>
      <h1 style={title}>{renderTopic()}</h1>
      <div style={gridLayout}>
         {renderAlgoritmo()}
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

