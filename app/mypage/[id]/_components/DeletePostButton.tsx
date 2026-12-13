
import { useRouter } from "next/navigation";
import { useState } from "react";



type DeletePostButtonProps = {
  postId: number;
};

export const DeletePostButton = ({
  postId,
}: DeletePostButtonProps) => {

  const router = useRouter();
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    const confirmed = window.confirm(
      "この記事を削除しますか？\n削除した記事は元に戻せません。"
    );

    if (!confirmed) return;

    try {
      setIsDeleting(true);

      const res = await fetch(`/api/mypage/${postId}`, {
        method: "DELETE",
      })

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.message || "投稿の削除に失敗しました。");
      }

      router.push("/mypage");
      router.refresh();

    } catch (error) {
      alert(
        error instanceof Error
          ? error.message
          : "不明なエラーが発生しました。"
      );
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleDelete}
      disabled={isDeleting}
      className="font-sm font-medium rounded-full py-1.5 px-4 mypage-post-delete-bg mypage-post-delete-text"
    >
    { isDeleting ? "削除中..." : "記事を削除" }

    </button>
  )
}
