import { uploadImage } from "../lib/uploadImage";
import { deleteImage } from "../lib/deleteImage";
import {
  createCategoryModel,
  deleteCategoryModel,
  getAllCategoryModel,
  getCategoryBySlug,
  getSingleCategoryModel,
  updateCategoryModel,
  updateCategoryStatusModel,
} from "../models/categoryModel";
import {
  CategoryStatus,
  CreateCategoryType,
  UpdateCategoryType,
} from "../types/categoryType";
import { cacheLife, cacheTag, revalidateTag } from "next/cache";
import { getPublicCategoryModel } from "../models/categoryModel";
import { invalidateCategoryCache } from "../lib/cacheInvalidation";

export async function createCategoryService(category: CreateCategoryType) {
  try {
    const slugSource = category.menu_name || category.category_name;

    const slug = slugSource
      .toLowerCase()
      .trim()
      .replace(/&/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");

    if (
      !category.category_name ||
      !category.image ||
      !category.description ||
      !category.status ||
      !category.created_by
    ) {
      if (!category.category_name) throw new Error("Category Name Required");
      if (!category.image) throw new Error("Image Required");
      if (!category.description) throw new Error("Description Required");
      if (!category.status) throw new Error("Status Required");
      if (!category.created_by) throw new Error("Created By Required");
    }

    if (category.has_details) {
      if (!category.menu_name) {
        throw new Error("Menu Name Required");
      }

      // if (!category.long_description) {
      //   throw new Error("Long Description Required");
      // }
    }

    const existingCategory = await getCategoryBySlug(slug);

    if (existingCategory.length > 0) {
      throw new Error("Category already exists.");
    }

    const imagePath = await uploadImage(category.image, "categories");

    const result = await createCategoryModel({
      ...category,
      slug,
      image: imagePath as any,
    });

    invalidateCategoryCache();

    return result;
  } catch (error) {
    console.error("Create Category Service Error", error);
    throw error;
  }
}

// this getAll is for Admin panel
export async function getAllCategoryService() {
  try {
    const result = await getAllCategoryModel();
    return result;
  } catch (error) {
    console.error("Get All Category Service Error", error);
    throw error;
  }
}

// this getPublic is for public page
export async function getPublicCategoryService() {
  "use cache: remote";

  cacheLife("hours");
  cacheTag("public-categories");

  console.log("[CACHE] Public categories cached function executing");

  try {
    const result = await getPublicCategoryModel();

    return result.map((category) => ({
      id: category.id,
      category_name: category.category_name,
      menu_name: category.menu_name,
      slug: category.slug,
      image: category.image,
      description: category.description,
      has_details: category.has_details,
      status: category.status,
    }));
  } catch (error) {
    console.error("Get Public Category Service Error:", error);
    throw error;
  }
}

export async function getSingleCategoryService(id: number) {
  try {
    const [result] = await getSingleCategoryModel(id);
    return result;
  } catch (error) {
    console.error("Get All Category Service Error", error);
    throw error;
  }
}

export async function getCategoryBySlugService(slug: string) {
  "use cache: remote";

  cacheLife("hours");

  cacheTag("category-by-slug");
  cacheTag(`category-by-slug-${slug}`);

  console.log("[SERVICE] Fetching category cached function executing:", slug);

  try {
    const category = await getCategoryBySlug(slug);

    if (!category) {
      return {
        success: false,
        message: "Category not found.",
      };
    }

    return {
      success: true,
      category,
    };
  } catch (error) {
    console.error("Get Category By Slug Service Error:", error);

    return {
      success: false,
      message: "Failed to fetch category.",
    };
  }
}

export async function updateCategoryService(
  id: number,
  category: UpdateCategoryType,
  updatedBy: number,
) {
  try {
    const slugSource = category.menu_name || category.category_name;

    const slug = slugSource
      .toLowerCase()
      .trim()
      .replace(/&/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");

    if (!category.category_name || !category.description || !category.status) {
      throw new Error("Category Name, Description and Status are required.");
    }

    if (category.has_details && !category.menu_name) {
      throw new Error("Menu Name is required.");
    }

    const existingCategory = await getSingleCategoryModel(id);

    if (existingCategory.length === 0) {
      throw new Error("Category not found.");
    }

    const duplicateCategory = await getCategoryBySlug(slug);

    if (duplicateCategory.length > 0 && duplicateCategory[0].id !== id) {
      throw new Error("Category already exists.");
    }

    // Keep existing image by default
    let imagePath = existingCategory[0].image;
    const oldImage = existingCategory[0].image;

    // Upload new image if provided
    if (category.image instanceof File && category.image.size > 0) {
      imagePath = await uploadImage(category.image, "categories");
    }

    const result = await updateCategoryModel(
      id,
      {
        ...category,
        image: imagePath,
      },
      slug,
      updatedBy,
    );

    invalidateCategoryCache();

    // Delete old image only after database update succeeds
    if (category.image instanceof File && category.image.size > 0 && oldImage) {
      await deleteImage(oldImage);
    }

    return result;
  } catch (error) {
    console.error("Update Category Service Error", error);
    throw error;
  }
}

export async function updateCategoryStatusService(
  id: number,
  status: CategoryStatus,
) {
  try {
    if (!id || !status) {
      throw new Error("Category ID and status are required");
    }

    const existingCategory = await getSingleCategoryModel(id);

    if (!existingCategory || existingCategory.length === 0) {
      throw new Error("Category not found");
    }

    const result = await updateCategoryStatusModel(id, status);

    invalidateCategoryCache();

    return result;
  } catch (error) {
    console.error("Update Category Status Service Error:", error);
    throw error;
  }
}

export async function deleteCategoryService(id: number) {
  try {
    const existingCategory = await getSingleCategoryModel(id);

    if (existingCategory.length === 0) {
      throw new Error("Category not found.");
    }

    const imagePath = existingCategory[0].image;

    const result = await deleteCategoryModel(id);

    invalidateCategoryCache();

    // Delete image after database record is deleted
    if (imagePath) {
      await deleteImage(imagePath);
    }

    return result;
  } catch (error: any) {
    console.error("Delete Category Service Error", error);

    if (error?.code === "ER_ROW_IS_REFERENCED_2") {
      throw new Error(
        "This category cannot be deleted because it is assigned to one or more offering category. Please delete the associated offerings first.",
      );
    }

    throw error;
  }
}
