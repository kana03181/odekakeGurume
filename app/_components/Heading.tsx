// import { cn } from "@/app/_libs/cn";

type HeadingProps = {
  level?: 1 | 2 | 3 | 4;
  children: React.ReactNode;
  className?: string;
};

export const Heading = ({
  level = 1,
  children,
  className,
}: HeadingProps) => {
  const tags:Record<HeadingProps["level"] & number, React.ElementType> = {
    1: "h1",
    2: "h2",
    3: "h3",
    4: "h4",
  };

  const Tag = tags[level];

  return (
    <Tag className={className}>
      {children}
    </Tag>
  )
}
