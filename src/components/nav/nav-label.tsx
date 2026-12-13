import type { NavGroup } from "@/config/navigation";

interface NavLabelProps {
  group: NavGroup;
}

export function NavLabel({ group }: NavLabelProps) {
  return (
    <span className="relative isolate">
      <span
        aria-hidden="true"
        className="nav-stroke"
        style={{ backgroundColor: `var(--${group.color})` }}
      />
      {group.label}
    </span>
  );
}
