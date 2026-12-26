"use client"

import { useSignedUrls } from "@/app/_hooks/useSignedUrls";

// ローカルパス（/ 始まり）や外部URL（http:// / https://）を弾くガード
function isStoragePath(value: string | null | undefined): value is string {
if(!value) return false;
  if(value.startsWith("/") || /^https?:\/\//.test(value)) return false;
  return true;
}

/**
 * 単一の画像パスから署名付きURLを取得するフック
 */
export function useSignedUrl(
  bucket: string,
  path: string | null | undefined,
  expiresIn: number = 3600
) {
  const isTargetPath = isStoragePath(path);
  // 単一のパスを [path] と配列包みにし、上記の複数用フックに処理を丸投げ
  const { signedUrls, loading } = useSignedUrls(
    bucket,
    isTargetPath ? [path] : [],
    expiresIn
  );

  // 返ってきた配列の先頭（0番目）の要素だけを取り出して単一用として返す
  return { signedUrl: signedUrls[0] ?? null, loading };
}
