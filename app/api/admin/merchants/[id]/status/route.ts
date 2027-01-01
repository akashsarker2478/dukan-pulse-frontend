import { NextRequest } from "next/server";
import { handleApiResponse } from "@/lib/api/api-handler";

type RouteContext = {
  params: Promise<{
    id: string;
  }>;
};

export async function PATCH(
  request: NextRequest,
  { params }: RouteContext,
) {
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

    const { id } = await params;
    const body = await request.json();

    const backendResponse = await fetch(
      `${backendUrl}/admin/merchants/${id}/status`,
      {
        method: "PATCH",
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