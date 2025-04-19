// app/components/DarkSection.tsx
import { ReactNode } from "react";

type DarkSectionProps = {
  children: ReactNode;
  className?: string;
};

export default function DarkSection({ children, className = "" }: DarkSectionProps) {
  return (
    <section
      className={`bg-white dark:bg-[#0d1117] text-gray-900 dark:text-gray-200 px-6 md:px-20 py-16 font-sans ${className}`}
    >
      {children}
    </section>
  );
}
