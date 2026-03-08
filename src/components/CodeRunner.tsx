import { useState, useRef } from "react";
import Editor from "@monaco-editor/react";


type CodeRunnerProps = {
  defaultCode?: string;
  language?: string;
};

export default function CodeRunner({
  defaultCode = "",
  language = "javascript",
}: CodeRunnerProps) {

  const [code, setCode] = useState(defaultCode);
  const [output, setOutput] = useState("");

  const pyodideRef = useRef<any>(null);

  const runCode = async() => {
    try {
      if (language === "javascript"){
      // ejecuta javascript
         const result = eval(code);
         if(result !== undefined){
          setOutput(JSON.stringify(result,null,2));
        }
      }

      if (language === "python") {
        if (!pyodideRef.current) {
          pyodideRef.current = await (window as any).loadPyodide({
            indexURL: "https://cdn.jsdelivr.net/pyodide/v0.25.0/full/"
          });
        }
        const result = pyodideRef.current.runPython(code);
        setOutput(result?.toString() || "");
      }
       

      

    } catch (err:any) {
      setOutput(err.message);
    }
  };

  return (

    <div
      style={{
        border:"1px solid #ddd",
        borderRadius:"10px",
        overflow:"hidden",
        marginTop:"20px"
      }}
    >

      <Editor
        height="300px"
        language={language}
        value={code}
        theme="vs-dark"
        onChange={(value)=>setCode(value || "")}
      />

      <div
        style={{
          padding:"10px",
          background:"#f3f4f6",
          borderTop:"1px solid #ddd"
        }}
      >

        <button
          onClick={runCode}
          style={{
            padding:"6px 14px",
            background:"#2563eb",
            color:"white",
            border:"none",
            borderRadius:"6px",
            cursor:"pointer"
          }}
        >
          ▶ Run
        </button>

      </div>

      <pre
        style={{
          margin:0,
          padding:"12px",
          background:"#111",
          color:"#22c55e",
          minHeight:"60px",
          fontFamily:"monospace"
        }}
      >
{output}
      </pre>

    </div>
  );
}