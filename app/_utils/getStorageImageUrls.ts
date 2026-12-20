import { supabase } from "@/app/_libs/supabase";

type Props = {
  bucket: string;
  imageKeys: string[];
};

export const getStorageImageUrls = ({
  bucket,
  imageKeys
}: Props) => {

  return imageKeys.map((imageKey) => {
    const {
      data: { publicUrl },
    } = supabase.storage
      .from(bucket)
      .getPublicUrl(imageKey);

    return publicUrl;
  });

}
