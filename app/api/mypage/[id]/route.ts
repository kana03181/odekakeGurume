import { prisma } from '@/app/_libs/prisma';
import { NextRequest, NextResponse } from 'next/server';
import { getAuthUser } from "@/app/_libs/getAuthUser";


// マイページの投稿詳細GETレスポンスの型
export type MypageShowResponse = {
  post: {
    id: number,
    shop: {
      id: number;
      prefectureId: number;
      name: string;
      address: string;
    }
    visitedDate: Date;
    rating: string;
    childFriendlyVote: boolean;
    comment: string;
    createdAt: Date;

    user: {
      userName: string | null;
      thumbnailUrl: string | null;
    };

    postChildren: {
      ageGroup: string;
    }[];

    postImages: {
      imageUrl: string;
    }[];

    postFeatures: {
      featureId: number;
      feature: {
        name: string;
        categoryId: number;
        category: {
          label: string
        }
      }
    }[];
  }
}

export const GET = async (
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },

) => {

  //tokenの確認
  const { user, error } = await getAuthUser(request);

  if ( error ){
    return NextResponse.json(
      { message: error.message },
      { status: 401 }
    );
  }

  if ( !user ) {
    return NextResponse.json(
      { message: "ログインが必要です" },
      { status: 401 }
    )
  }

  // 認証後にIDを取得
  const { id } = await params

  try {
    // ここからDB処理
    const postId = Number(id);

    if (!Number.isInteger(postId) || postId <= 0) {
      return NextResponse.json(
        { message: "不正な投稿IDです。" },
        { status:400 }
      );
    }

    // DBのユーザー情報を取得
    const dbUser = await prisma.user.findUnique({
      where: {
        supabaseUserId: user.id
      }
    })

    // DBにユーザー情報がなかったらエラー
    if (!dbUser) {
      return NextResponse.json(
        { message: "ユーザーが存在しません" },
        { status: 404 }
      );
    }


    const post = await prisma.post.findFirst({
      where: {
        id: postId,
        userId: dbUser.id,
      },

      include: {
        user: true,
        shop: true,
        postImages: true,
        postFeatures: {
          include: {
            feature:{
              include: {
                category: true,
              }
            },
          },
        },
        postChildren: true,
      },
    })

    if(!post){
      return NextResponse.json(
        { message: "投稿が見つかりません。" },
        { status: 404 }
      );
    }

    //レスポンスを返す
    return NextResponse.json<MypageShowResponse>(
      { post },
      { status: 200 }
    );

  } catch (error) {
    return NextResponse.json(
      {
        message: error instanceof Error
          ? error.message
          : "不明なエラーが発生しました。",
      },
      { status: 500 }
    );
  }

}


// 削除API
export const DELETE = async (
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) => {
  //tokenの確認
  const { user, error } = await getAuthUser(request);

  if ( error ){
    return NextResponse.json(
      { message: error.message },
      { status: 401 }
    );
  }

  if ( !user ) {
    return NextResponse.json(
      { message: "ログインが必要です" },
      { status: 401 }
    );
  }

  // 認証後にIDを取得
  const { id } = await params

  try {
    // ここからDB処理
    const postId = Number(id);

    if (!Number.isInteger(postId) || postId <= 0) {
      return NextResponse.json(
        { message: "不正な投稿IDです。" },
        { status:400 }
      );
    }

    // DBのユーザー情報を取得
    const dbUser = await prisma.user.findUnique({
      where: {
        supabaseUserId: user.id
      }
    })

    // DBにユーザー情報がなかったらエラー
    if (!dbUser) {
      return NextResponse.json(
        { message: "ユーザーが存在しません" },
        { status: 404 }
      )
    }

    // 自分の投稿か確認
    const post = await prisma.post.findFirst({
      where: {
        id: postId,
        userId : dbUser.id,
      },
    });

    if(!post){
      return NextResponse.json(
        { message: "投稿が見つかりません。" },
        { status: 404 }
      )
    }

    // 投稿を削除
    await prisma.post.delete({
      where:{
        id: postId,
      },
    })

    // 削除成功レスポンス
    return NextResponse.json(
      { message: "投稿を削除しました。" },
      { status: 200 }
    );

  } catch (error) {
    console.error("投稿削除エラー:", error);

    return NextResponse.json(
      { message: "投稿を削除に失敗しました。" },
      { status: 500 }
    );

  }

}
