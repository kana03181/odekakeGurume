import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { postsSchema, type PostsForm, type ValidatedPostsForm } from "@/app/_libs/schemas/posts.schema";

export const usePostForm = () => {
  const methods = useForm<PostsForm, unknown, ValidatedPostsForm>({
    mode: "onChange",
    defaultValues: {
      shopName: "",
      prefecture: "",
      visitedDate: "",
      comment: "",
      postsImageUrl: [],
      usageScenes: "",
      children: [],
      rating: 0,
      meals: [],
      facilities: [],
      others: [],
      childFriendlyVote: "",
    },
    resolver: zodResolver(postsSchema),
  });

  const {
    control,
    setValue,
    watch,
    getValues,
  } = methods

  const children = useWatch({
    control,
    name: "children"
  })

  const handleIncrease = (index: number) => {
    const currentCount = children?.[index]?.count ?? 0;

    setValue(
      `children.${index}.count`,
      currentCount + 1
    );
  };

  const handleDecrease = (index: number) => {
    const currentCount = children?.[index]?.count ?? 0;

    setValue(
      `children.${index}.count`,
      Math.max(0, currentCount - 1)
    );
  };

  // const postsSubmit = async (data: PostsForm) => {
  //   console.log(data);
  //   console.log("送信完了");
  // }

  return {
    methods,
    children,
    watch,
    setValue,
    getValues,
    handleIncrease,
    handleDecrease,
  };
};
