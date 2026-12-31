
import { NextRequest } from "next/server";
import { handleApiResponse } from "@/lib/api/api-handler";

type RouteContext = {
  params: Promise<{ storeId: string; staffId: string }>;
};

export async function GET(
  request: NextRequest,
  { params }: RouteContext,
) {
  try {
    const backendUrl = process.env.BACKEND_API_URL;
    const { storeId, staffId } = await params;

    if (!backendUrl) {
      return Response.json(
        { success: false, message: "Backend API URL is not configured" },
        { status: 500 },
      );
    }

    const backendResponse = await fetch(
      `${backendUrl}/stores/${storeId}/staff/${staffId}`,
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

export async function PATCH(
  request: NextRequest,
  { params }: RouteContext,
) {
  try {
    const backendUrl = process.env.BACKEND_API_URL;
    const { storeId, staffId } = await params;

    if (!backendUrl) {
      return Response.json(
        { success: false, message: "Backend API URL is not configured" },
        { status: 500 },
      );
    }

    const body = await request.json();

    const backendResponse = await fetch(
      `${backendUrl}/stores/${storeId}/staff/${staffId}`,
      {
        method: "PATCH",
        headers: {
          Cookie: request.headers.get("cookie") ?? "",
          "Content-Type": "application/json",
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
