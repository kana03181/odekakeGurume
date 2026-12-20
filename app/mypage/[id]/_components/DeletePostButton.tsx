
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useSupabaseSession } from "@/app/_hooks/useSupabaseSession";


type DeletePostButtonProps = {
  postId: number;
};

export const DeletePostButton = ({
  postId,
}: DeletePostButtonProps) => {

  const { token, isLoading: isSessionLoading } = useSupabaseSession();
  const router = useRouter();
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    if (isSessionLoading || isDeleting) return;

    if (!token) {
      alert("ログイン情報を取得できませんでした。");
      return;
    }

    const confirmed = window.confirm(
      "この記事を削除しますか？\n削除した記事は元に戻せません。"
    );

    if (!confirmed) return;

    try {
      setIsDeleting(true);

      const res = await fetch(`/api/mypage/${postId}`, {
        method: "DELETE",
        headers: {
          Authorization: token,
        },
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
      disabled={isDeleting || isSessionLoading}
      className="font-sm font-medium rounded-full py-1.5 px-4 mypage-post-delete-bg mypage-post-delete-text"
    >
    {isSessionLoading
      ? "ユーザー情報確認中..."
      : isDeleting
        ? "削除中..." : "記事を削除"
    }


    </button>
  )
}
