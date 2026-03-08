import MarkdownRenderer from "../../components/MarkdownRenderer";

export default function BubbleResumen() {

const content = `
Es un método sencillo que ordena una lista recorriéndola con dos índices $i$ y $j$.
Compara el elemento $a_j$ con $a_{j+1}$.

Si $$a_j > a_{j+1}$$
entonces intercambia ambos elementos.

El proceso se repite desde $i=0$ hasta $i=n-1$.

---
**Entrada:**
$$
A = \\{a_1, a_2, ..., a_j, ..., a_n\\}
$$

**Salida:**
Arreglo $A$ ordenado.

---

**Complejidad**
- Mejor caso: $O(n)$
- Promedio: $O(n^2)$
- Peor caso: $O(n^2)$

**Nota:** No es eficiente para grandes volúmenes de datos.
`;

  return (
    <div
      style={{
        maxWidth: "750px",
        background: "#f1f1f1",
        borderRadius: "16px",
        padding: "20px",
        marginBottom: "35px",
        border: "1px solid #e5e7eb",
        boxShadow: "0 8px 24px rgba(0,0,0,0.06)",
      }}
    >
      <MarkdownRenderer content={content} />
    </div>
  );
}