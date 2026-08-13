import { cn } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("space-y-3", className)}>
      <div className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-muted-foreground">
        <Separator className="max-w-[40px] flex-1 bg-primary/40" />
        <span>{eyebrow}</span>
        <Separator className="max-w-[40px] flex-1 bg-primary/40" />
      </div>
      <div>
        <h2 className="text-3xl font-semibold text-foreground md:text-4xl">
          {title}
        </h2>
        {description && (
          <p className="mt-2 text-base text-muted-foreground md:text-lg">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}


