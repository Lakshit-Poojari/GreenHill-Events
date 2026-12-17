import { invalidateCaseStudyCache } from "../lib/cacheInvalidation";
import { deleteImage } from "../lib/deleteImage";
import { uploadImage } from "../lib/uploadImage";
import {
  createCaseStudyModel,
  deleteCaseStudyModel,
  getAllCaseStudyModel,
  getBlogCaseStudiesModel,
  getCaseStudiesBySlug,
  getCaseStudyPageModel,
  getHomeCaseStudiesModel,
  getSingleCaseStudyModel,
  updateCaseStudyModel,
} from "../models/caseStudiesModel";
import {
  CreateCaseStudy,
  UpdateCaseStudy,
  UpdateCaseStudyDB,
} from "../types/caseStudies";
import { cacheLife, cacheTag, revalidateTag } from "next/cache";

export async function createCaseStudiesService(caseStudies: CreateCaseStudy) {
  try {
    if (!caseStudies.title) {
      throw new Error("Title is required.");
    }

    if (!caseStudies.image) {
      throw new Error("Image is required.");
    }

    if (!caseStudies.description) {
      throw new Error("Description is required.");
    }

    if (!caseStudies.status) {
      throw new Error("Status is required.");
    }

    if (caseStudies.created_by == null) {
      throw new Error("Created by is required.");
    }
    const slug = caseStudies.title
      .trim()
      .toLowerCase()
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-");

    const CaseStudyExist = await getCaseStudiesBySlug(slug);

    if (CaseStudyExist.length > 0) {
      throw new Error("Case study already exist.");
    }
    const imagePath = await uploadImage(caseStudies.image, "caseStudies");

    const result = await createCaseStudyModel({
      ...caseStudies,
      slug,
      image: imagePath,
    });

    invalidateCaseStudyCache();

    return result;
  } catch (error) {
    console.error("Create case Study service error", error);
    throw error;
  }
}

export async function getCaseStudyBySlugService(slug: string) {
  const result = await getCaseStudiesBySlug(slug);

  if (!result || result.length === 0) {
    return null;
  }

  return result[0];
}

export async function getHomeCaseStudiesService() {
  "use cache: remote";

  cacheLife("hours");
  cacheTag("home-case-studies");
  console.log("[CACHE] Home Case Studies Cached function executing");

  try {
    // console.log("[DB] Fetching home case studies");
    // console.log("[SERVICE] Execution started");

    const caseStudies = await getHomeCaseStudiesModel();

    // console.log("[SERVICE] Database query completed");
    // console.log("[SERVICE] Total records:", caseStudies.length);
    // console.log("[SERVICE] Returning data");

    return caseStudies;
  } catch (error) {
    console.error("Get home case studies service error", error);
    throw error;
  }
}

export async function getBlogCaseStudiesService() {
  "use cache: remote";
  cacheLife("hours");
  cacheTag("blog-case-studies");

  console.log("[CACHE] blog Case Studies Cached function executing");

  try {
    const caseStudies = await getBlogCaseStudiesModel();

    return caseStudies;
  } catch (error) {
    console.error("Get home case studies service error", error);
    throw error;
  }
}

export async function getCaseStudyService() {
  "use cache: remote";

  cacheLife("hours");
  cacheTag("public-case-studies");

  console.log("[CACHE]  Case Studies page Cached function executing");

  try {
    const caseStudies = await getCaseStudyPageModel();

    return caseStudies;
  } catch (error) {
    console.error("Get home case studies service error", error);
    throw error;
  }
}

export async function getAllCaseStudiesService() {
  try {
    const result = await getAllCaseStudyModel();
    return result;
  } catch (error) {
    console.error("Get all case Study service error", error);
    throw error;
  }
}

export async function updateCaseStudiesService(
  id: number,
  caseStudies: UpdateCaseStudy,
) {
  try {
    if (!id) {
      throw new Error("Case study ID is required.");
    }

    if (!caseStudies.title) {
      throw new Error("Title is required.");
    }

    if (!caseStudies.description) {
      throw new Error("Description is required.");
    }

    if (!caseStudies.status) {
      throw new Error("Status is required.");
    }

    if (caseStudies.updated_by == null) {
      throw new Error("Updated by is required.");
    }

    const existingCaseStudy = await getSingleCaseStudyModel(id);

    if (existingCaseStudy.length === 0) {
      throw new Error("Case study not found.");
    }

    const slug = caseStudies.title
      .trim()
      .toLowerCase()
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-");

    const duplicateCaseStudy = await getCaseStudiesBySlug(slug);

    if (duplicateCaseStudy.length > 0 && duplicateCaseStudy[0].id !== id) {
      throw new Error("Case study already exists.");
    }

    // Keep existing image
    let imagePath = existingCaseStudy[0].image;
    const oldImage = existingCaseStudy[0].image;

    // Upload new image if provided
    if (caseStudies.image instanceof File && caseStudies.image.size > 0) {
      imagePath = await uploadImage(caseStudies.image, "caseStudies");
    }

    const data: UpdateCaseStudyDB = {
      title: caseStudies.title,
      slug,
      image: imagePath,
      description: caseStudies.description,
      youtube_url: caseStudies.youtube_url,
      status: caseStudies.status,
      show_home: caseStudies.show_home ?? false,
      show_blog: caseStudies.show_blog ?? false,
      show_case_study: caseStudies.show_case_study ?? false,
      updated_by: caseStudies.updated_by,
    };

    const result = await updateCaseStudyModel(id, data);

    invalidateCaseStudyCache();

    // Delete old image after database update succeeds
    if (
      caseStudies.image instanceof File &&
      caseStudies.image.size > 0 &&
      oldImage
    ) {
      await deleteImage(oldImage);
    }

    return result;
  } catch (error) {
    console.error("Update Case Study Service Error", error);
    throw error;
  }
}

export async function getSingleCaseStudiesService(id: number) {
  try {
    const result = await getSingleCaseStudyModel(id);

    return result;
  } catch (error) {
    console.error("Get single case Study service error", error);
    throw error;
  }
}

export async function deleteCaseStudiesService(id: number) {
  try {
    const existingCaseStudy = await getSingleCaseStudyModel(id);

    if (existingCaseStudy.length === 0) {
      throw new Error("Case study not found.");
    }

    const imagePath = existingCaseStudy[0].image;

    const result = await deleteCaseStudyModel(id);

    invalidateCaseStudyCache();

    // Delete image after database record is deleted
    if (imagePath) {
      await deleteImage(imagePath);
    }

    return result;
  } catch (error) {
    console.error("Delete case Study service error", error);
    throw error;
  }
}
