import { FloatingResume } from "#/components/FloatingResume";
import { Button } from "#/components/ui/button";
import { CursorOrbit } from "#/hooks/useCursorOrbit";
import "#/styles/animations.css";
import { Html } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "#/components/ui/card";
import { createFileRoute } from "@tanstack/react-router";
import { Badge } from "#/components/ui/badge";
import { ResumeCard } from "#/components/storage/ResumeCard";
import { ScrollArea } from "#/components/ui/scroll-area";

export const Route = createFileRoute("/storage")({ component: Home });

function MyResumes() {
  return (
    <Html
      center
      transform
      position={[0, -0.8, 0]}
      distanceFactor={2.8}
      zIndexRange={[1, 0]}
      style={{ width: "min(80rem, 100vw)", height: "90dvh" }}
    >
      <div className="mx-auto flex h-full w-full flex-col items-center justify-center">
        {/* Text */}
        {/* <h1 className="relative top-4 font-normal md:text-[4rem] lg:tracking-[1rem] lg:-mr-[1rem]">
          RE&sect;UMES
        </h1> */}
        {/* Resume */}
        <div className="flex h-[70dvh] min-h-0 w-[min(65rem,90%)] flex-col rounded bg-linear-to-b from-primary/8 to-primary/12 px-4 pt-4">
          <ScrollArea className="min-h-0">
            <div className="grid grid-cols-3 gap-4 flex-1 bg-white p-4">
              {Array.from({ length: 20 }, (_, i) => (
                <ResumeCard />
              ))}
            </div>
          </ScrollArea>
        </div>
      </div>
    </Html>
  );
}

function Home() {
  return (
    <div className="relative h-screen w-screen overflow-hidden">
      <Canvas camera={{ position: [0, 0, 6], fov: 50 }}>
        <CursorOrbit />

        {/* CTA */}
        <MyResumes />

        {/* Floating Resumes */}
        <FloatingResume
          position={[-2.5, -0.5, 3]}
          scale={0.01}
          rotationDeg={[0, 0, -20]}
        />
        <FloatingResume
          position={[-5, 2, -1]}
          scale={0.006}
          rotationDeg={[-10, 0, -20]}
        />
        <FloatingResume
          position={[2.8, 1, 2]}
          scale={0.006}
          rotationDeg={[0, 180, -20]}
        />
        {/* <FloatingResume
          position={[7, -4, -6]}
          scale={0.006}
          rotationDeg={[0, 0, -20]}
        /> */}
      </Canvas>
    </div>
  );
}
