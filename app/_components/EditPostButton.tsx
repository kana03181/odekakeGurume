
import { useRouter } from "next/navigation";


type EditPostButtonProps = {
  postId: number;
};

export const EditPostButton = ({
  postId,
}: EditPostButtonProps) => {

  const router = useRouter();
  const handleEdit = () => {
    router.push(`/mypage/${postId}/edit`);
  };

  return (
    <button
      type="button"
      onClick={handleEdit}
      className="font-sm font-medium rounded-full py-1.5 px-4 mypage-post-edit-bg mypage-post-edit-text"
    >
      記事を修正
    </button>
  )
}
