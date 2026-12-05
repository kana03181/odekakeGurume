"use client";

import { useParams } from "next/navigation";
import { MypageShowResponse } from "@/app/api/mypage/[id]/route";
import { useFetch } from "@/app/_hooks/useFetch";
import Image from "next/image";
import { Rating } from "@/app/posts/[id]/_components/Rating";
import { PostChildSection } from "@/app/posts/[id]/_components/PostChildren";
import { FeatureList } from "@/app/posts/[id]/_components/FeatureList";
import { UserAvatar } from "@/app/_components/UserAvatar";
import { EditPostButton } from "@/app/_components/EditPostButton";
import { DeletePostButton } from "@/app/_components/DeletePostButton";
import { PostImages } from "@/app/posts/[id]/_components/PostImages";
import { FEATURE_CATEGORY_ID } from "@/app/_constants/featureCategoryId";


export default function DetailPostPage() {
  const { id } = useParams<{ id: string }>();
  const { data, error, isLoading } = useFetch<MypageShowResponse>(`/api/mypage/${id}`)

  const post = data?.post;

  if (isLoading) return <div><p>読み込み中...</p></div>

  if (error) return <div><p>エラー：{error instanceof Error ? error.message : "不明なエラー"}</p></div>

  if (!post) return <div><p>投稿が見つかりません。</p></div>

  const mealFeatures = post.postFeatures.filter((feature) => {
    return feature.feature.categoryId === FEATURE_CATEGORY_ID.MEAL
  })

  const facilityFeatures = post.postFeatures.filter((feature) => {
    return feature.feature.categoryId === FEATURE_CATEGORY_ID.FACILITY
  })

  return (
    <div className="flex items-center justify-center flex-col pt-60">
      <div className="w-full max-w-100 flex items-center justify-end pb-6 gap-2">
        <EditPostButton postId={post.id} />
        <DeletePostButton postId={post.id} />
      </div>
      <article className="space-y-8 w-full max-w-100 posts-detail-bg rounded-4xl shadow-[0_8px_30px_0_rgb(0_0_0_/_0.04)]">
        <div className="p-6">
          <div className="mb-4 flex items-center gap-3">
            <div className="postUserIcon">
              <UserAvatar
                thumbnailUrl={post.user.thumbnailUrl}
                userName={post.user.userName}
              />
            </div>
            <div className="postUserName">
              <p className="text-base font-bold">{post.user.userName}</p>
            </div>
          </div>
          <div className="grid gap-8">
            <h3 className="text-3xl font-medium">{post.shop.name}</h3>
            <div className="postVote flex items-center justify-end flex-row-reverse gap-4 posts-detail-section-bg p-5 rounded-3xl">
              <div className="grid">
                <p className="text-base font-medium posts-recommend-text">オススメ度</p>
                <div className="star">
                  <Rating rating={post.rating} />
                </div>
              </div>
              <div className="w-fit bg-accent-primary p-3.5 rounded-full">
                <Image
                  width={20}
                  height={20}
                  loading='lazy'
                  src={post.childFriendlyVote ? "/posts/recommend.svg" : "/posts/bad.svg"}
                  alt=""
                  className="aspect-square"
                />
              </div>
            </div>
            <div className="postChildren">
              <p className="posts-section-text font-medium text-base mb-4">子供の人数・年齢層</p>
              <div className="grid gap-3">
                <PostChildSection
                  postChildren={post.postChildren}
                />
              </div>

            </div>
            { mealFeatures.length > 0 && (
              <div className="postMeal">
                <p className="posts-section-text font-medium text-base mb-4">お食事</p>
                <div className="grid grid-cols-2 gap-3">
                  <FeatureList
                    features={post.postFeatures}
                    categoryId={FEATURE_CATEGORY_ID.MEAL}
                  />
                </div>
              </div>
            )}
            { facilityFeatures.length > 0 && (
              <div className="postFacility">
                <p className="posts-section-text font-medium text-base mb-4">設備</p>
                <div className="grid grid-cols-2 gap-3">
                  <FeatureList
                    features={post.postFeatures}
                    categoryId={FEATURE_CATEGORY_ID.FACILITY}
                  />
                </div>
              </div>
            )}
            {post.comment.trim() !== "" && (
              <div className="postComment">
                <p className="posts-section-text font-medium text-base mb-4">コメント</p>
                <p className="posts-bg-primary p-6 rounded-2xl text-primary text-sm font-medium min-h-28">{ post.comment }</p>
              </div>
            )}
            <div className="overflow-x-auto scrollbar-hide">
              {post.postImages.length > 0 && (
                <div className="postImages">
                  <PostImages
                    images={post.postImages}
                    width={160}
                    height={160}
                  />
                </div>
              )}
            </div>
            <div className="postTime">
              <p className="posts-section-text font-medium text-sm text-right">来店日：{ new Date(post.visitedDate).toLocaleDateString("ja-JP", { year: "numeric", month: "numeric", day: "numeric" })}</p>
            </div>
          </div>
        </div>
      </article>
    </div>
  )

}
