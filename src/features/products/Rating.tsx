import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export const Rating = ({ value }: { value: number }) => (
  <span role="img" aria-label={`Rated ${value} out of 5`} className="inline-flex">
    {[1, 2, 3, 4, 5].map((star) => (
      <Star
        key={star}
        aria-hidden="true"
        className={cn("h-4 w-4", star <= value ? "fill-amber-400 text-amber-500" : "text-input")}
      />
    ))}
  </span>
);
