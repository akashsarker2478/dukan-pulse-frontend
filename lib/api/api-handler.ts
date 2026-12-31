
import { NextResponse } from "next/server";

export async function handleApiResponse(response: Response) {
  try {
    const data = await response.json();

    const nextResponse = NextResponse.json(data, {
      status: response.status,
    });

    // Forward all cookies from the backend response
    const cookies = response.headers.getSetCookie();

    cookies.forEach((cookie) => {
      nextResponse.headers.append("Set-Cookie", cookie);
    });

    return nextResponse;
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
