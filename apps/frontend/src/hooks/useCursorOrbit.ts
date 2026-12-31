import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";

type CursorCords = {
  x: number;
  y: number;
};

export const CursorOrbit = () => {
  const pointer = useRef<CursorCords>({ x: 0, y: 0 });
  const { camera } = useThree();

  useEffect(() => {
    function handlePointerMove(event: PointerEvent) {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
    }

    window.addEventListener("pointermove", handlePointerMove);
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, []);

  useFrame(() => {
    const radius = 6;
    const centerY = -0.3;
    const maxAngle = 0.2;
    const angle = pointer.current.x * maxAngle;

    const targetX = Math.sin(angle) * radius;
    const targetZ = Math.cos(angle) * radius;

    camera.position.x += (targetX - camera.position.x) * 0.02;
    camera.position.y += (centerY - camera.position.y) * 0.02;
    camera.position.z += (targetZ - camera.position.z) * 0.02;
    camera.lookAt(0, centerY, 0);
  });

  return null;
};
