import type { ReactNode } from "react";
type ContainerProps = {
  children: ReactNode;
  className?: string;
  as?: "div" | "section" | "header" | "footer";
};
/**  * Layout constraint wrapper.  * max-w-layout (1280px) with responsive horizontal padding.  */ export function Container({
  children,
  className = "",
  as: Tag = "div",
}: ContainerProps) {
  return (
    <Tag
      className={`mx-auto w-full max-w-layout px-6 sm:px-8 lg:px-12 ${className}`}
    >
      {" "}
      {children}{" "}
    </Tag>
  );
}
