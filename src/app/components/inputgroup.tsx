import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowBigRight } from "lucide-react";
export default function RepoInput() {
  return (
    <div className="w-full max-w-2xl mx-auto px-4 py-8">
      <div className="flex gap-2">
        <Input
          placeholder="Enter repository URL..."
          className="flex-1 text-white"
        />
        <Button variant={"outline"}>
          <ArrowBigRight />
        </Button>
      </div>
    </div>
  );
}
