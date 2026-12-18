import {
  createOfferingModel,
  deleteOfferingModel,
  getAllOfferingModel,
  getOfferingBySlugModel,
  getOfferingsByCategorySlugModel,
  getPublicOfferingBySlugModel,
  getSingleOfferingModel,
  updateOfferingModel,
  updateOfferingStatusModel,
} from "../models/offeringModel";
import {
  CreateOffering,
  OfferingStatus,
  UpdateOffering,
} from "../types/offeringType";
import { deleteImage } from "../lib/deleteImage";
import { uploadImage } from "../lib/uploadImage";
import { cacheLife, cacheTag } from "next/cache";
import { invalidateOfferingCache } from "../lib/cacheInvalidation";

export async function createOfferingService(
  offering: CreateOffering,
  createdBy: number,
) {
  try {
    const slug = offering.performer_name
      .toLowerCase()
      .trim()
      .replace(/\s+/g, "-")
      .replace(/[^\w-]+/g, "");

    if (
      !offering.performer_name ||
      !offering.small_description ||
      !offering.large_description ||
      !offering.status ||
      !offering.offering_category_id ||
      !offering.image_path
    ) {
      throw new Error("All fields are required.");
    }

    const existingOffering = await getOfferingBySlugModel(slug);

    if (existingOffering?.length > 0) {
      throw new Error("Offering already exists.");
    }

    const imagePath = await uploadImage(offering.image_path, "offerings");

    const result = await createOfferingModel({
      ...offering,
      slug,
      created_by: createdBy,
      image_path: imagePath,
    });

    invalidateOfferingCache();

    return result;
  } catch (error) {
    console.error("Error in Create Offering Service", error);
    throw error;
  }
}

export async function updateOfferingService(
  id: number,
  offering: UpdateOffering,
  updatedBy: number,
) {
  try {
    if (
      !id ||
      !offering.offering_category_id ||
      !offering.performer_name ||
      !offering.small_description ||
      !offering.large_description ||
      !offering.status
    ) {
      throw new Error("All fields are required.");
    }

    const slug = offering.performer_name
      .toLowerCase()
      .trim()
      .replace(/\s+/g, "-")
      .replace(/[^\w-]+/g, "");

    const existingOffering = await getSingleOfferingModel(id);

    if (existingOffering.length === 0) {
      throw new Error("Offering not found.");
    }

    const duplicateOffering = await getOfferingBySlugModel(slug);

    if (duplicateOffering?.length && duplicateOffering[0].id !== id) {
      throw new Error("Offering already exists.");
    }

    // Keep existing image by default
    let imagePath = existingOffering[0].image_path;
    const oldImage = existingOffering[0].image_path;

    // Upload new image if provided
    if (offering.image_path instanceof File && offering.image_path.size > 0) {
      imagePath = await uploadImage(offering.image_path, "offerings");
    }

    const result = await updateOfferingModel(
      id,
      {
        ...offering,
        slug,
        image_path: imagePath,
      },
      updatedBy,
    );

    invalidateOfferingCache();

    // Delete old image after database update succeeds
    if (
      offering.image_path instanceof File &&
      offering.image_path.size > 0 &&
      oldImage
    ) {
      await deleteImage(oldImage);
    }

    return result;
  } catch (error) {
    console.error("Error in Update Offering Service", error);
    throw error;
  }
}

export async function getAllOfferingService() {
  try {
    const result = await getAllOfferingModel();
    return result;
  } catch (error) {
    console.error("Error in Get All Offering Service", error);
    throw error;
  }
}

export async function getSingleOfferingService(id: number) {
  try {
    const result = await getSingleOfferingModel(id);
    return result;
  } catch (error) {
    console.error("Error in Get Single Offering Service", error);
    throw error;
  }
}

export async function deleteOfferingService(id: number) {
  try {
    const existingOffering = await getSingleOfferingModel(id);

    if (existingOffering.length === 0) {
      throw new Error("Offering not found.");
    }

    const imagePath = existingOffering[0].image_path;

    const result = await deleteOfferingModel(id);

    invalidateOfferingCache();

    // Delete image after database record is deleted
    if (imagePath) {
      await deleteImage(imagePath);
    }

    return result;
  } catch (error: any) {
    console.error("Error in Delete Offering Service", error);

    if (error?.code === "ER_ROW_IS_REFERENCED_2") {
      throw new Error(
        "This offering cannot be deleted because it has associated videos. Please delete the associated videos first.",
      );
    }

    throw error;
  }
}

export async function updateOfferingStatusService(
  id: number,
  status: OfferingStatus,
) {
  try {
    if (!id || !status) {
      throw new Error("Offering ID and status are required");
    }

    const existingOffering = await getSingleOfferingModel(id);

    if (!existingOffering || existingOffering.length === 0) {
      throw new Error("Offering not found");
    }

    const result = await updateOfferingStatusModel(id, status);

    invalidateOfferingCache();

    return result;
  } catch (error) {
    console.error("Update Offering Status Service Error:", error);
    throw error;
  }
}

export async function getOfferingsByCategorySlugService(slug: string) {
  "use cache: remote";

  cacheLife("days");
  cacheTag("offering-categories-by-slug");

  console.log("[CACHE] offering categories by slug cached function executing");
  try {
    const offerings = await getOfferingsByCategorySlugModel(slug);
    //  console.log("hello",offerings);
    return {
      success: true,
      offerings,
    };
  } catch (error) {
    console.error("Get Offerings By Category Slug Service Error:", error);

    return {
      success: false,
      message: "Failed to fetch offerings.",
    };
  }
}

export async function getOfferingBySlugService(slug: string) {
  "use cache: remote";

  cacheLife("days");
  cacheTag("offering-by-slug");

  console.log(`[CACHE MISS / REVALIDATION] Fetching performer: ${slug}`);

  try {
    const offering = await getPublicOfferingBySlugModel(slug);

    if (!offering) {
      return {
        success: false,
        message: "Offering not found.",
      };
    }

    return {
      success: true,
      offering,
    };
  } catch (error) {
    console.error("Get Offering By Slug Service Error:", error);

    return {
      success: false,
      message: "Failed to fetch offering.",
    };
  }
}
