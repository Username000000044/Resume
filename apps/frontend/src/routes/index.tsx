import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html, Svg } from "@react-three/drei";
import { createFileRoute } from "@tanstack/react-router";
import { Plus } from "lucide-react";
import { Button } from "#/components/ui/button";
import resumeSvg from "@/assets/resume.svg";

import "#/styles/animations.css";
import { useEffect, useRef } from "react";

export const Route = createFileRoute("/")({ component: Home });

type CursorCords = {
  x: number;
  y: number;
};
type ResumeSVGProps = {
  position: [x: number, y: number, z: number];
  scale: number;
  rotationDeg: [x: number, y: number, z: number];
};

function CursorOrbit() {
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
}

function ResumeSVG({ position, scale, rotationDeg }: ResumeSVGProps) {
  const rotationXRad = rotationDeg[0] * (Math.PI / 180);
  const rotationYRad = rotationDeg[1] * (Math.PI / 180);
  const rotationZRad = rotationDeg[2] * (Math.PI / 180);

  return (
    <Svg
      src={resumeSvg}
      position={[position[0], position[1], position[2]]}
      scale={scale}
      rotation={[rotationXRad, rotationYRad, rotationZRad]}
      fillMaterial={{ color: "white" }}
      strokeMaterial={{ color: "#222" }}
    />
  );
}

function CallToAction() {
  return (
    <Html
      center
      transform
      position={[0, -0.6, 0]}
      distanceFactor={2.8}
      zIndexRange={[1, 0]}
      style={{ width: "min(80rem, 85vw)", height: "85vh" }}
    >
      <div className="mx-auto flex h-full w-full flex-col items-center justify-center">
        {/* Text */}
        <div className="flex flex-col items-center">
          <h2 className="relative top-8 text-3xl font-serif tracking-[0.8rem]">
            ATS
          </h2>
          <h1 className="relative top-4 -mr-[3rem] text-[5rem] font-normal tracking-[3rem]">
            RE&sect;UMES
          </h1>
        </div>

        {/* Resume */}
        <div className="relative flex h-[68%] min-h-0 w-[min(50rem,90%)] flex-col rounded bg-linear-to-b from-primary/8 to-primary/12 px-4 pt-4">
          <div className="flex flex-1 items-center justify-center bg-white">
            <div className="flex flex-col items-center gap-10">
              {/* Icon Resume */}
              <div className="relative">
                <div className="size-40 rounded-full bg-primary" />
                <img
                  src={resumeSvg}
                  alt="Resume Icon"
                  className="absolute -top-8 left-0 scale-110 rotate-10 drop-shadow-md"
                />
              </div>

              {/* Button */}
              <Button className="cursor-pointer gap-16">
                Create Resume <Plus />
              </Button>
            </div>
          </div>

          {/* My Resumes */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
            <Button
              variant="link"
              className="cursor-pointer text-sm font-normal text-muted-foreground/40"
            >
              My Resumes
            </Button>
          </div>
        </div>
      </div>
    </Html>
  );
}

function Home() {
  return (
    <div className="relative h-screen w-screen overflow-hidden">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 50 }}
        onCreated={({ renderer }) => {
          Object.assign(renderer.domElement.style, {
            position: "absolute",
            inset: "0",
            zIndex: "2",
            pointerEvents: "none",
          });
        }}
      >
        <CursorOrbit />

        {/* CTA */}
        <CallToAction />

        {/* Floating Resumes */}
        <ResumeSVG
          position={[-2.5, -0.5, 3]}
          scale={0.01}
          rotationDeg={[0, 0, -20]}
        />
        <ResumeSVG
          position={[-5, 2, -1]}
          scale={0.006}
          rotationDeg={[-10, 0, -20]}
        />
        <ResumeSVG
          position={[2.8, 1, 2]}
          scale={0.006}
          rotationDeg={[0, 180, -20]}
        />
        {/* <ResumeSVG
          position={[7, -4, -6]}
          scale={0.006}
          rotationDeg={[0, 0, -20]}
        /> */}
      </Canvas>
    </div>
  );
}
