import { useEffect, useState } from "react";
import { bubblePythonCode } from "./code";

export default function BubbleSimulation() {
  const [consoleOutput, setConsoleOutput] = useState<string>(
    "Cargando Pyodide...\n"
  );
  const [pyodideInstance, setPyodideInstance] = useState<any>(null);

  // Carga Pyodide
  useEffect(() => {
    const loadPyodideAsync = async () => {
      // @ts-ignore
      const pyodide = await window.loadPyodide();
      setPyodideInstance(pyodide);
      setConsoleOutput("Presiona 'Ejecutar / Reiniciar'\n");
    };
    loadPyodideAsync();
  }, []);

  const runBubbleSort = async () => {
    if (!pyodideInstance) return;

    setConsoleOutput("Ejecutando ordenamiento de burbuja...\n");

    // Redirigir stdout
    await pyodideInstance.runPythonAsync(`
import sys
import io
sys.stdout = io.StringIO()
`);

    try {
      // Ejecutar código Bubble Sort
      await pyodideInstance.runPythonAsync(bubblePythonCode);

      // Obtener los pasos
      const pySteps: number[][] = pyodideInstance.globals.get("steps").toJs();

      // Mostrar cada paso en la consola
      for (let i = 0; i < pySteps.length; i++) {
        const arr = pySteps[i];
        setConsoleOutput(prev => prev + `Paso ${i + 1}: ${arr.join(", ")}\n`);
        await new Promise(res => setTimeout(res, 500));
      }

      setConsoleOutput(prev =>
        prev + "\nSalida ordenada: " + pySteps[pySteps.length - 1].join(", ") + "\n"
      );
    } catch (err: any) {
      setConsoleOutput(prev => prev + "\nERROR: " + err.message + "\n");
    }
  };

  return (
    <div>
      <h3>Consola de Ejecución</h3>
      <button
        onClick={runBubbleSort}
        style={{ margin: "10px 0", padding: "5px 10px" }}
      >
        Ejecutar / Reiniciar
      </button>
      <h4>Consola:</h4>
      <pre
        style={{
          backgroundColor: "#1e1e1e",
          color: "#f5f5f5",
          padding: "10px",
          borderRadius: "5px",
          minHeight: "200px",
          maxHeight: "300px",
          overflowY: "auto",
          fontFamily: "monospace",
        }}
      >
        {consoleOutput}
      </pre>
    </div>
  );
}