interface PseudocodeBlockProps {
  code: string;        // pseudocódigo o código real
  language?: string;   // "text" | "python"
}

export default function PseudocodeBlock({ code, language = "text" }: PseudocodeBlockProps) {
  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    alert("Código copiado al portapapeles");
  };

  return (
    <div style={{ marginTop: "10px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span>{language === "python" ? "Código Python" : "Pseudocódigo"}</span>
        <button onClick={handleCopy} style={{
          backgroundColor: "#4f46e5",
          color: "white",
          border: "none",
          padding: "5px 10px",
          borderRadius: "5px",
          cursor: "pointer"
        }}>
          Copiar
        </button>
      </div>
      <pre style={{
        backgroundColor: "#f5f5f5",
        padding: "10px",
        borderRadius: "5px",
        overflowX: "auto",
        fontFamily: "monospace"
      }}>
        {code}
      </pre>
    </div>
  );
}