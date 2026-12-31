import { NextRequest, NextResponse } from "next/server";
import { StatusCodes } from "http-status-codes";
import { handleApiResponse } from "@/lib/api/api-handler";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;

    const backendUrl = process.env.BACKEND_API_URL;

    if (!backendUrl) {
      return NextResponse.json(
        {
          success: false,
          message: "Backend API URL is not configured",
        },
        { status: StatusCodes.INTERNAL_SERVER_ERROR },
      );
    }

    const backendResponse = await fetch(
      `${backendUrl}/auth/registration-status/${id}`,
      {
        method: "GET",
        cache: "no-store",
      },
    );

    return handleApiResponse(backendResponse);
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Unable to connect to the server. Please try again.",
      },
      { status: StatusCodes.INTERNAL_SERVER_ERROR },
    );
  }
}