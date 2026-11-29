import { cn } from "@/app/_libs/cn";

type PostsTotalProps = {
  totalCount: number;
  className?: string;
};

export const PostsTotal = ({
  totalCount,
  className
}: PostsTotalProps ) => {
  return(
    <p className={cn("text-sm font-semibold px-3 py-2 posts-postsTotal posts-postsTotalBg rounded-full", className )}>
      {totalCount}件
    </p>
  )
}
