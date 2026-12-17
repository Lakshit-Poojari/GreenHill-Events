import { connection, NextResponse } from "next/server";
import { getBlogCaseStudiesController } from "@/backend/controllers/caseStudyController";

export async function GET() {
  await connection();
  try {
    const result = await getBlogCaseStudiesController();

    return NextResponse.json(result, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message:
          error instanceof Error
            ? error.message
            : "Failed to fetch home case studies.",
      },
      { status: 500 },
    );
  }
}
