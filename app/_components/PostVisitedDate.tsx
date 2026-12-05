
type PostVisitedDateProps = {
  visitedDate: Date | string;
}

export const PostVisitedDate = ({
  visitedDate
}:PostVisitedDateProps) => {
  const formattedDate = new Date(visitedDate).toLocaleDateString(
    "ja-JP",
    {
      year: "numeric",
      month: "numeric",
      day: "numeric"
    }
  );

  return (
    <p className="posts-section-text font-medium text-sm text-right">
      来店日：{formattedDate}
      </p>

  )
}
