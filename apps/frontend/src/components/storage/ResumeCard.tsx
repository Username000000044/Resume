import { Button } from "#/components/ui/button";
import "#/styles/animations.css";
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "#/components/ui/card";
import { Badge } from "../ui/badge";
import { CalendarDays, Notebook, Share, Share2 } from "lucide-react";

export const ResumeCard = () => {
  return (
    <Card className="relative mx-auto w-full max-w-xs h-max pt-0 hover:scale-102 transition duration-300 cursor-pointer">
      <img
        src="https://avatar.vercel.sh/shadcn1"
        alt="Event cover"
        className="relative z-20 aspect-video w-full object-cover brightness-60  dark:brightness-40"
      />
      <CardHeader>
        <CardTitle className="text-lg">Minimal Resume</CardTitle>
        <CardDescription className="flex gap-4">
          <div className="flex items-center gap-1 text-xs">
            <Notebook size={12} /> Minimal Resume
          </div>
          <div className="flex items-center gap-1 text-xs">
            <CalendarDays size={12} /> Last Viewed 23d ago
          </div>
        </CardDescription>
      </CardHeader>
      <CardFooter className="flex gap-2">
        <Button className="flex-1 text-xs cursor-pointer" size="xs">
          Edit
        </Button>
        <Button size="icon-xs">
          <Share2 />
        </Button>
      </CardFooter>
    </Card>
  );
};
