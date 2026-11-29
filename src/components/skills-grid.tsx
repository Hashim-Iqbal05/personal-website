import { skills } from "@/content/profile";
import { cn } from "@/lib/utils";

/** Skills by group, as plain lists. */
export function SkillsGrid({ className }: { className?: string }) {
  return (
    <div className={cn("grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-5", className)}>
      {skills.map((group) => (
        <div key={group.title}>
          <h3 className="border-b border-line pb-3 text-sm font-medium text-muted">{group.title}</h3>
          <ul className="mt-3 grid gap-1.5">
            {group.items.map((item) => (
              <li key={item.name} className={cn("leading-snug transition-[color,transform] duration-300 ease-out-expo hover:translate-x-1 hover:text-fg", item.learning && "text-muted")}>
                {item.name}
                {item.learning && <span className="text-sm"> (learning)</span>}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
