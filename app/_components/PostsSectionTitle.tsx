import { cn } from "@/app/_libs/cn";


type PostsSectionTitleProps = {
  text: string;
  className?: string;
}

export const PostsSectionTitle = ({
  text,
  className,
}:PostsSectionTitleProps) => {

  return(
    <p className={cn(`posts-section-text font-medium text-base mb-4`, className)}>
      {text}
    </p>


  )
}
