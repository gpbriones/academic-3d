import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, useState, useMemo } from "react";
import * as THREE from "three";

type Particle = {
  position: THREE.Vector3;
  velocity: THREE.Vector3;
  bestPosition: THREE.Vector3;
  bestFitness: number;
};

const objectiveFunction = (x: number, y: number, z: number) => {
  // Sphere function simple
  return x * x + y * y + z * z;
};

function Swarm() {
  const meshRefs = useRef<THREE.Mesh[]>([]);
  const [globalBest, setGlobalBest] = useState<THREE.Vector3>(
    new THREE.Vector3(0, 0, 0)
  );

  const particles = useMemo<Particle[]>(() => {
    return new Array(30).fill(0).map(() => {
      const position = new THREE.Vector3(
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 10
      );

      const fitness = objectiveFunction(
        position.x,
        position.y,
        position.z
      );

      return {
        position,
        velocity: new THREE.Vector3(
          (Math.random() - 0.5) * 0.1,
          (Math.random() - 0.5) * 0.1,
          (Math.random() - 0.5) * 0.1
        ),
        bestPosition: position.clone(),
        bestFitness: fitness,
      };
    });
  }, []);

  useFrame(() => {
    const w = 0.7;
    const c1 = 1.4;
    const c2 = 1.4;

    particles.forEach((p, i) => {
      const r1 = Math.random();
      const r2 = Math.random();

      // Update velocity
      const cognitive = p.bestPosition.clone().sub(p.position).multiplyScalar(c1 * r1);
      const social = globalBest.clone().sub(p.position).multiplyScalar(c2 * r2);

      p.velocity.multiplyScalar(w).add(cognitive).add(social);

      // Update position
      p.position.add(p.velocity);

      // Evaluate fitness
      const fitness = objectiveFunction(
        p.position.x,
        p.position.y,
        p.position.z
      );

      if (fitness < p.bestFitness) {
        p.bestFitness = fitness;
        p.bestPosition = p.position.clone();
      }

      // Update global best
      if (fitness < objectiveFunction(globalBest.x, globalBest.y, globalBest.z)) {
        setGlobalBest(p.position.clone());
      }

      // Update mesh position
      if (meshRefs.current[i]) {
        meshRefs.current[i].position.copy(p.position);
      }
    });
  });

  return (
    <>
      {particles.map((_, i) => (
        <mesh
          key={i}
          ref={(el) => {
            if (el) meshRefs.current[i] = el;
          }}
        >
          <sphereGeometry args={[0.15]} />
          <meshStandardMaterial color="#111" />
        </mesh>
      ))}

      {/* Global Best Indicator */}
      <mesh position={globalBest}>
        <sphereGeometry args={[0.3]} />
        <meshStandardMaterial color="red" />
      </mesh>
    </>
  );
}

export default function PsoSimulation() {
  return (
    <Canvas
      camera={{ position: [0, 0, 15] }}
      style={{ width: "100%", height: "100%" }}
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 5, 5]} />
      <Swarm />
    </Canvas>
  );
}