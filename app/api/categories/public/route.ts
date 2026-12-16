import { getPublicCategoryController } from "@/backend/controllers/categoryController";
import { NextResponse, connection } from "next/server";

export async function GET() {
  await connection();
  try {
    const category = await getPublicCategoryController();

    return NextResponse.json(
      {
        success: true,
        category,
      },
      {
        status: 200,
      },
    );
  } catch (error) {
    console.error("Get Public Categories Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Internal server error",
      },
      {
        status: 500,
      },
    );
  }
}