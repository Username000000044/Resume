import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Plus } from "lucide-react";
import { Button } from "#/components/ui/button";
import resume from "@/assets/resume.svg";

import "#/styles/animations.css";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return (
    <div className="max-w-[110rem] mx-auto h-screen">
      <div className="grid grid-cols-8 grid-rows-6 h-full">
        {/* Text */}
        <div className="relative top-4 flex flex-col items-center col-start-3 col-end-7 row-start-2 self-end">
          <h2 className="relative top-6 text-4xl font-serif tracking-[0.8rem]">
            ATS
          </h2>
          <h1 className="text-[7rem] font-normal tracking-[3rem] -mr-[3rem]">
            RE&sect;UMES
          </h1>
        </div>

        {/* Resume */}
        <div className="relative col-start-3 col-end-7 row-start-3 row-end-8 bg-linear-to-b from-primary/8 to-primary/12 rounded px-4 pt-4">
          <div className="flex justify-center items-center bg-white w-full h-full">
            <div className="flex flex-col items-center gap-10">
              {/* Icon Resume */}
              <div className="relative">
                <div className="size-44 rounded-full bg-primary" />
                <img
                  src={resume}
                  alt="Resume Icon"
                  className="absolute -top-8 left-0 drop-shadow-md scale-120 rotate-10"
                />
              </div>
              {/* Button */}
              <Button size="lg" className="gap-20 cursor-pointer">
                Create Resume <Plus />
              </Button>
            </div>
          </div>

          {/* My Resumes */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
            <Button
              variant="link"
              className="font-normal text-muted-foreground/40 text-sm cursor-pointer"
            >
              My Resumes
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
