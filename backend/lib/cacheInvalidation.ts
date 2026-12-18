import { revalidateTag } from "next/cache";

export function invalidateCaseStudyCache() {
  revalidateTag("home-case-studies", { expire: 0 });
  revalidateTag("public-case-studies", { expire: 0 });
  revalidateTag("blog-case-studies", { expire: 0 });
}

export function invalidateCategoryCache() {
  revalidateTag("public-categories", { expire: 0 });
  revalidateTag("category-by-slug", { expire: 0 });
}

export function invalidateOfferingCache() {
  revalidateTag("offering-categories-by-slug", { expire: 0 });
  revalidateTag("offering-by-slug", { expire: 0 });
}