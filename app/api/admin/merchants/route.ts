import { NextRequest } from "next/server";
import { handleApiResponse } from "@/lib/api/api-handler";

export async function GET(request: NextRequest) {
  try {
    const backendUrl = process.env.BACKEND_API_URL;

    if (!backendUrl) {
      return Response.json(
        {
          success: false,
          message: "Backend API URL is not configured",
        },
        { status: 500 },
      );
    }

    const searchParams = request.nextUrl.searchParams.toString();

    const backendResponse = await fetch(
      `${backendUrl}/admin/merchants${searchParams ? `?${searchParams}` : ""}`,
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