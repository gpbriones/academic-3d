type Props = {
  code: string;
};

export default function Pseudocode({ code }: Props) {

  return (

    <div
      style={{
        background: "#0f172a",
        color: "#e5e7eb",
        padding: "20px",
        borderRadius: "10px",
        fontFamily: "monospace",
        fontSize: "14px",
        lineHeight: "1.6",
        overflowX: "auto",
        marginTop: "15px",
        marginBottom: "15px"
      }}
    >

      <pre style={{margin:0}}>
{code}
      </pre>

    </div>

  );

}