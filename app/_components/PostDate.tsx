import { cn } from "@/app/_libs/cn";

type PostDateProps = {
  date: Date | string;
  className?: string;
}

export const PostDate = ({
  date,
  className,
 }:PostDateProps) => {
  return (
    <p className={cn("font-medium text-xs text-left posts-postDate", className)}>
      投稿日：
      {new Date(date).toLocaleDateString("ja-JP", {
        year: "numeric",
        month: "numeric",
        day: "numeric",
      })}
    </p>
  )
}
