import React, { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

function createGenericLabelTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d");

  // Gradiente botânico genérico
  const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
  grad.addColorStop(0, "#052e16");
  grad.addColorStop(0.5, "#166534");
  grad.addColorStop(1, "#064e3b");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Faixas decorativas minimalistas
  ctx.fillStyle = "#dcfce7";
  ctx.fillRect(0, 120, canvas.width, 10);
  ctx.fillRect(0, 894, canvas.width, 10);

  ctx.strokeStyle = "rgba(220, 252, 231, 0.2)";
  ctx.lineWidth = 4;
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    ctx.arc(512, 512, 160 + i * 48, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Tipografia genérica da marca fictícia VerdeLab
  ctx.fillStyle = "#ffffff";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "bold 92px sans-serif";
  ctx.fillText("VERDELAB", 512, 470);

  ctx.fillStyle = "#dcfce7";
  ctx.font = "600 32px sans-serif";
  ctx.fillText("BOTANICAL SPARKLING TEA", 512, 545);

  ctx.fillStyle = "rgba(255, 255, 255, 0.7)";
  ctx.font = "500 22px sans-serif";
  ctx.fillText("350 ML  •  CONCEPT 3D", 512, 610);

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(1, 1);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

export function SodaCan(props) {
  const groupRef = useRef();

  const texture = useMemo(() => createGenericLabelTexture(), []);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.3;
    }
  });

  const aluminumMaterial = new THREE.MeshStandardMaterial({
    color: "#b8cad4",
    metalness: 0.9,
    roughness: 0.1,
  });

  const labelMaterial = new THREE.MeshStandardMaterial({
    map: texture,
    metalness: 0.2,
    roughness: 0.25,
    side: THREE.DoubleSide,
  });

  // Dimensões da lata "slim"
  const mainRadius = 1;
  const topRadius = 0.9;
  const baseRadius = 0.9;

  const mainHeight = 4.2;
  const taperHeight = 0.2;

  const topTaperY = mainHeight / 2 + taperHeight / 2;
  const bottomTaperY = -(mainHeight / 2) - taperHeight / 2;
  const topRimY = topTaperY + taperHeight / 2 + 0.02;
  const bottomRimY = bottomTaperY - taperHeight / 2;

  return (
    <group ref={groupRef} {...props} dispose={null}>
      {/* Corpo (Rótulo) */}
      <mesh material={labelMaterial} position={[0, 0, 0]}>
        <cylinderGeometry args={[mainRadius, mainRadius, mainHeight, 64]} />
      </mesh>

      {/* Ombro Superior */}
      <mesh material={aluminumMaterial} position={[0, topTaperY, 0]}>
        <cylinderGeometry args={[topRadius, mainRadius, taperHeight, 64]} />
      </mesh>

      {/* Borda Superior (Anel) */}
      <mesh
        material={aluminumMaterial}
        position={[0, topRimY, 0]}
        rotation={[Math.PI / 2, 0, 0]}
      >
        <torusGeometry args={[topRadius - 0.02, 0.03, 16, 64]} />
      </mesh>

      {/* Tampa */}
      <mesh material={aluminumMaterial} position={[0, topRimY - 0.02, 0]}>
        <cylinderGeometry
          args={[topRadius - 0.03, topRadius - 0.03, 0.02, 64]}
        />
      </mesh>

      {/* Base Inclinada */}
      <mesh material={aluminumMaterial} position={[0, bottomTaperY, 0]}>
        <cylinderGeometry args={[mainRadius, baseRadius, taperHeight, 64]} />
      </mesh>

      {/* Borda Inferior */}
      <mesh material={aluminumMaterial} position={[0, bottomRimY, 0]}>
        <cylinderGeometry args={[baseRadius, baseRadius, 0.05, 64]} />
      </mesh>

      {/* Fundo */}
      <mesh position={[0, bottomRimY - 0.05, 0]}>
        <cylinderGeometry
          args={[baseRadius * 0.9, baseRadius * 0.9, 0.1, 64]}
        />
        <meshStandardMaterial color="#aaaaaa" metalness={0.8} roughness={0.2} />
      </mesh>
    </group>
  );
}
