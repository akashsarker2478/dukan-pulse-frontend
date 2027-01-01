import { NextRequest } from "next/server";
import { handleApiResponse } from "@/lib/api/api-handler";

const backendUrl = process.env.BACKEND_API_URL;

type RouteContext = {
  params: Promise<{
    id: string;
    productId: string;
  }>;
};

// Get single product
export async function GET(
  request: NextRequest,
  { params }: RouteContext,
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

    const { id, productId } = await params;

    const backendResponse = await fetch(
      `${backendUrl}/stores/${id}/products/${productId}`,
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

// Update product
export async function PATCH(
  request: NextRequest,
  { params }: RouteContext,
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

    const { id, productId } = await params;
    const body = await request.json();

    const backendResponse = await fetch(
      `${backendUrl}/stores/${id}/products/${productId}`,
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

// Delete product
export async function DELETE(
  request: NextRequest,
  { params }: RouteContext,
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

    const { id, productId } = await params;

    const backendResponse = await fetch(
      `${backendUrl}/stores/${id}/products/${productId}`,
      {
        method: "DELETE",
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