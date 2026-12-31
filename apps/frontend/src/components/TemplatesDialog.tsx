import {
  Filter,
  Hammer,
  NotepadText,
  PaperBag,
  Pen,
  Pipette,
  Plus,
  Shredder,
} from "lucide-react";
import { Dialog, DialogContent, DialogTrigger } from "./ui/dialog";
import {
  Empty,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  EmptyDescription,
} from "./ui/empty";
import type { TemplateListType } from "#/types/trpc";
import { ScrollArea, ScrollBar } from "./ui/scroll-area";
import { Button } from "./ui/button";

import { cn } from "#/lib/utils";
import { useTemplateStore } from "#/store/useTemplateStore";
import { useShallow } from "zustand/react/shallow";
import { useEffect } from "react";
import { pageSizeMap } from "@resume/renderer/constants";

interface DialogTypes {
  templateList: TemplateListType;
  redirect: (templateId: string) => void;
}

export const TemplatesDialog = ({ templateList, redirect }: DialogTypes) => {
  const { selectedTemplate, setSelectedTemplate } = useTemplateStore(
    useShallow((store) => ({
      selectedTemplate: store.selectedTemplate,
      setSelectedTemplate: store.setSelectedTemplate,
    })),
  );

  useEffect(() => {
    if (!templateList.length) return;
    setSelectedTemplate(templateList[0]);
  }, [templateList]);

  if (!templateList.length || !selectedTemplate) {
    return (
      <DialogContent showCloseButton={false}>
        <Empty className="h-full bg-muted">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <Shredder />
            </EmptyMedia>
            <EmptyTitle>No Templates</EmptyTitle>
            <EmptyDescription className="max-w-xs">
              We&apos;re out of stock. Don&apos;t worry, we&apos;ve already put
              in another order.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      </DialogContent>
    );
  }

  const selectedTemplateSize =
    pageSizeMap[selectedTemplate.default_config.pageSize];

  return (
    <DialogContent
      className="top-1/2 h-[90dvh] max-h-[90dvh] min-w-[80vw] -translate-y-1/2 bg-transparent p-0 shadow-none ring-0"
      showCloseButton={false}
    >
      {/* Filter Options */}
      {/* <div className="flex gap-2 ml-auto">
        <Field orientation="horizontal">
          <Input
            type="search"
            placeholder="Search Templates"
            className="max-w-md"
          />
        </Field>
        <Button variant="link">
          <Filter /> Sort
        </Button>
      </div> */}

      <div className="grid h-full min-h-0 w-full grid-cols-1 grid-rows-[minmax(0,1fr)] gap-8 lg:grid-cols-[1fr_2fr]">
        {/* Template Selection Col */}
        <div className="relative h-full min-h-0 w-full">
          {/* Scroll Area */}
          <ScrollArea className="h-full rounded-lg">
            <div className="grid grid-cols-2 content-start gap-2 bg-transparent">
              {/* Templates */}
              {templateList.map((template) => (
                <button
                  key={template.id}
                  type="button"
                  onClick={() => {
                    setSelectedTemplate(template);
                    console.log("Changed:" + template.id);
                  }}
                  aria-pressed={selectedTemplate?.id === template.id}
                  className={cn("rounded-lg", {
                    "border-2": template.id === selectedTemplate?.id,
                  })}
                >
                  <img
                    src={template.thumbnail}
                    alt={template.name ?? "Template"}
                    className="aspect-[8.5/11] shadow-md rounded-lg"
                  />
                </button>
              ))}

              {/* Filler Templates */}
              {Array.from({ length: 10 }, (_, i) => (
                <div
                  key={i}
                  className="aspect-[8.5/11] bg-gray-200/30 rounded-lg shadow-md"
                />
              ))}
            </div>
          </ScrollArea>

          {/* Template Selection Button */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2">
            <Button
              className="flex gap-8 cursor-pointer font-light"
              size="lg"
              onClick={() => redirect(selectedTemplate.id)}
            >
              {" "}
              Customize this template
              <Hammer />
            </Button>
          </div>
        </div>

        {/* Preview Col  */}
        <div className="hidden h-full min-h-0 w-full bg-white lg:block px-8 py-12 overflow-y-hidden rounded-lg">
          {/* Template Name */}
          <h2 className="text-[3rem]/12 font-bold">{selectedTemplate.name}</h2>
          {/* Subheader */}
          <div className="flex justify-between items-center">
            <h2 className="text-muted-foreground">
              Resume (Portrait) {selectedTemplateSize.w} x{" "}
              {selectedTemplateSize.h} in
            </h2>
            <div className="flex gap-2">
              <div className="flex items-center justify-center size-6 bg-primary rounded-full">
                <NotepadText size={14} className="text-white" />
              </div>
              <p className="text-muted-foreground">
                by <span className="underline cursor-pointer">Resume</span>
              </p>
            </div>
          </div>
          {/* Large Template Preview */}
          <div className="bg-linear-to-b from-primary/8 to-primary/12 p-4 mt-12 rounded-lg">
            <img
              src={selectedTemplate.thumbnail}
              alt="Large Template Preivew"
              className="w-full overflow-y-hidden shadow-md"
            />
          </div>
        </div>
      </div>
    </DialogContent>
  );
};
