"use client";

import { useParams } from "next/navigation";
import { useEffect } from 'react';
import { MypageShowResponse } from "@/app/api/mypage/[id]/route";
import { useFetch } from "@/app/_hooks/useFetch";
import PostForm from "@/app/_components/PostForm";
import { usePostForm } from "@/app/posts/new/_hook/usePostForm"
import { FEATURE_CATEGORY_ID } from '@/app/_constants/featureCategoryId';
// import { PostImages } from '@/app/posts/[id]/_components/PostImages';


export default function editPostPage() {
  const { id } = useParams<{ id: string }>();
  const { data, error, isLoading } = useFetch<MypageShowResponse>(`/api/mypage/${id}`)

  // フォームの状態を管理する
  const { methods } = usePostForm();

  const post = data?.post;

  useEffect(() => {
    if (!post) return;

    const ratingMap: Record<string, number> = {
      ONE: 1,
      TWO: 2,
      THREE: 3,
    };

    const usageScenes = post.postFeatures
      .filter((item) => item.feature.categoryId === FEATURE_CATEGORY_ID.USAGE_SCENE)
      .map((item) => String(item.featureId));

    const meals = post.postFeatures
      .filter((item) => item.feature.categoryId === FEATURE_CATEGORY_ID.MEAL)
      .map((item) => String(item.featureId));

    const facilities = post.postFeatures
      .filter((item) => item.feature.categoryId === FEATURE_CATEGORY_ID.FACILITY)
      .map((item) => String(item.featureId));

    const others = post.postFeatures
      .filter((item) => item.feature.categoryId === FEATURE_CATEGORY_ID.OTHER)
      .map((item) => String(item.featureId));

    const children = Object.values(
      post.postChildren.reduce<
        Record<string, { ageGroup: string; count: number }>
      >((acc, child) => {
        if (!acc[child.ageGroup]) {
          acc[child.ageGroup] = {
            ageGroup: child.ageGroup,
            count: 0,
          };
        }
        acc[child.ageGroup].count += 1;

        return acc;
      }, {})
    );

    const visitedDate = new Date(post.visitedDate)
      .toISOString()
      .slice(0, 10);

    const postsImageUrl = post.postImages.map(
      (image) => image.imageUrl
    );

    methods.reset({
      shopName: post.shop.name,
      prefecture: String(post.shop.prefectureId),
      visitedDate,
      postsImageUrl,
      usageScenes: usageScenes[0] ?? "",
      children,
      rating: ratingMap[post.rating],
      comment: post.comment,
      meals,
      facilities,
      others,
      childFriendlyVote: post.childFriendlyVote ? "true" : "false",
    })

     // ここでフォームに値を設定する
  }, [post, methods])

  if (isLoading) return <div><p>読み込み中...</p></div>

  if (error) return <div><p>エラー：{error instanceof Error ? error.message : "不明なエラー"}</p></div>

  if (!post) return <p>投稿が見つかりません。</p>;

  return (
    <PostForm
      methods={methods}
      onSubmit={async (data) => {
        console.log(data);
      }}
      mode="edit"
    />
  )

}
