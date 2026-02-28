export default function BubbleResumen() {
  return (
    <div
      style={{
        maxWidth: "750px",
        background: "#f1f1f1",
        borderRadius: "16px",
        padding: "1px",
        marginBottom: "35px",
        border: "1px solid #e5e7eb",
        boxShadow: "0 8px 24px rgba(0,0,0,0.06)",
      }}
    >
 
      {/* Descripción breve */}
      <p
        style={{
          marginTop: 0,
          marginBottom: "20px",
          fontSize: "15px",
          color: "#4b5563",
          lineHeight: "1.6",
        }}
      >
          Es un método sencillo que ordena una lista recorriendola con dos indices j e i, compara el elemento a[j] con a[j+1] si a[j] &gt; a[j+1]
        entonces intercambia  a[j] con a[j+1], esto lo hace desde i==0 hasta i=n-1 veces
      </p>

      {/* Sección compacta */}
      <div style={{ fontSize: "14px", color: "#374151", lineHeight: "1.7" }}>
        <p><strong>Entrada:</strong>  A := {"{a"}<sub>1</sub>{", a"}<sub>2</sub>{", ... a"}<sub>j</sub>{", ... ,a"}<sub>n</sub>{"}"}</p>
        <p><strong>Salida:</strong> Arreglo A ordenado.</p>
        <div style={{ marginTop: "6px" }}>
          <strong>Complejidad:</strong>
          <div style={{ marginTop: "4px", paddingLeft: "10px" }}>
            <div>Mejor caso: <strong>O(n)</strong></div>
            <div>Promedio: <strong>O(n²)</strong></div>
            <div>Peor caso: <strong>O(n²)</strong></div>
          </div>
        </div>
        <p><strong>Nota:</strong> No es eficiente para grandes volúmenes de datos</p>
      </div>
    </div>
  );
}