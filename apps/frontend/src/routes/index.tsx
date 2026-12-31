import { FloatingResume } from "#/components/FloatingResume";
import { TemplatesDialog } from "#/components/TemplatesDialog";
import { Button } from "#/components/ui/button";
import { Dialog, DialogTrigger } from "#/components/ui/dialog";
import { CursorOrbit } from "#/hooks/useCursorOrbit";
import "#/styles/animations.css";
import type { TemplateListType } from "#/types/trpc";
import { Html } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import {
  createFileRoute,
  useLoaderData,
  useNavigate,
} from "@tanstack/react-router";
import { Plus } from "lucide-react";

import resumeSvg from "@/assets/resume.svg";

export const Route = createFileRoute("/")({ component: Home });

interface CTAProps {
  templateList: TemplateListType;
  redirect: (templateId?: string) => void;
}
function CallToAction({ templateList, redirect }: CTAProps) {
  return (
    <Html
      center
      transform
      position={[0, -0.6, 0]}
      distanceFactor={2.8}
      zIndexRange={[1, 0]}
      style={{ width: "min(80rem, 100vw)", height: "85vh" }}
    >
      <div className="mx-auto flex h-full w-full flex-col items-center justify-center">
        {/* Text */}
        <div className="flex flex-col items-center">
          <h2 className="relative top-6 md:top-8 md:text-3xl font-serif tracking-[0.8rem]">
            ATS
          </h2>
          <h1 className="relative top-4 font-normal text-[3rem] tracking-[2rem] -mr-[2rem] md:text-[5rem] lg:tracking-[3rem] lg:-mr-[3rem]">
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

              <Dialog>
                <DialogTrigger
                  render={
                    <Button className="cursor-pointer gap-16">
                      Create Resume <Plus />
                    </Button>
                  }
                />
                <TemplatesDialog
                  templateList={templateList}
                  redirect={redirect}
                />
              </Dialog>
            </div>
          </div>

          {/* My Resumes */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
            <Button
              variant="link"
              className="cursor-pointer text-sm font-normal text-muted-foreground/40"
              onClick={() => redirect()}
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
  const { templateList } = useLoaderData({ from: "__root__" });
  const navigate = useNavigate();

  const redirect = (templateId?: string) => {
    if (!templateId) {
      navigate({
        to: "/storage",
      });
    } else {
      navigate({
        to: "/create/$id",
        params: { id: templateId },
      });
    }
  };

  return (
    <div className="relative h-screen w-screen overflow-hidden">
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
        <CursorOrbit />

        {/* CTA */}
        <CallToAction templateList={templateList} redirect={redirect} />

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
