import type { ReactNode } from "react";
import { pillars } from "./catalog/pillars";

export function PillarIntro({
  index,
  title,
  children,
}: {
  index: 0 | 1 | 2;
  title: ReactNode;
  children: ReactNode;
}) {
  return (
    <header className="why">
      <strong className="pillarName">{pillars[index].name}</strong>
      <h2>{title}</h2>
      <p>{children}</p>
    </header>
  );
}
