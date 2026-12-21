//src/components/admin/categories/types.ts
import type { ImageInfo } from "@/lib/media";

export type CategoryRow = {
  id: string;
  name: string;
  description: string | null;
  active: boolean;
  dishCount: number;
  image: ImageInfo | null;
};