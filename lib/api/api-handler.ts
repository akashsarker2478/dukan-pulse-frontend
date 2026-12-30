
import { NextResponse } from "next/server";

export async function handleApiResponse(response: Response) {
  try {
    const data = await response.json();

    return NextResponse.json(data, {
      status: response.status,
    });
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Invalid response received from server",
      },
      {
        status: response.status,
      },
    );
  }
}
