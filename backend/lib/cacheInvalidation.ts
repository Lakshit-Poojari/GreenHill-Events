import { revalidateTag } from "next/cache";

export function invalidateCaseStudyCache() {
  revalidateTag("home-case-studies", { expire: 0 });
  revalidateTag("public-case-studies", { expire: 0 });
}