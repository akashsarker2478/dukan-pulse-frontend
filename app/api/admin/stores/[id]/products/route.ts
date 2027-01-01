
import { NextRequest } from "next/server";
import { handleApiResponse } from "@/lib/api/api-handler";

const backendUrl = process.env.BACKEND_API_URL;

// Get all products
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    if (!backendUrl) {
      return Response.json(
        {
          success: false,
          message: "Backend API URL is not configured",
        },
        { status: 500 },
      );
    }

    const { id } = await params;

    const backendResponse = await fetch(
      `${backendUrl}/stores/${id}/products${request.nextUrl.search}`,
      {
        method: "GET",
        headers: {
          Cookie: request.headers.get("cookie") ?? "",
        },
        cache: "no-store",
      },
    );

    return handleApiResponse(backendResponse);
  } catch {
    return Response.json(
      {
        success: false,
        message: "Unable to connect to the server. Please try again.",
      },
      { status: 500 },
    );
  }
}

// Create a new product
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    if (!backendUrl) {
      return Response.json(
        {
          success: false,
          message: "Backend API URL is not configured",
        },
        { status: 500 },
      );
    }

    const { id } = await params;
    const body = await request.json();

    const backendResponse = await fetch(
      `${backendUrl}/stores/${id}/products`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Cookie: request.headers.get("cookie") ?? "",
        },
        body: JSON.stringify(body),
        cache: "no-store",
      },
    );

    return handleApiResponse(backendResponse);
  } catch {
    return Response.json(
      {
        success: false,
        message: "Unable to connect to the server. Please try again.",
      },
      { status: 500 },
    );
  }
}
