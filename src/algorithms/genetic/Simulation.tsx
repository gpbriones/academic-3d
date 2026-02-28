import { Canvas } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { useMemo } from "react";

type Individual = {
  position: [number, number, number];
};

function Population() {
  const individuals = useMemo<Individual[]>(() => {
    return new Array(50).fill(0).map(() => ({
      position: [
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 8,
      ] as [number, number, number], // 👈 importante
    }));
  }, []);

  return (
    <>
      {individuals.map((ind, i) => (
        <Float key={i} speed={1}>
          <mesh position={ind.position}>
            <sphereGeometry args={[0.15]} />
            <meshStandardMaterial color="#111" />
          </mesh>
        </Float>
      ))}
    </>
  );
}

export default function GeneticSimulation() {
  return (
    <Canvas camera={{ position: [0, 0, 10] }}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 5, 5]} />
      <Population />
    </Canvas>
  );
}