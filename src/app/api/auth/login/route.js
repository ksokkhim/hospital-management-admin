import { NextResponse } from "next/server";

const BACKEND_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export async function POST(request) {
  try {
    const { username, password } = await request.json();

    const backendRes = await fetch(`${BACKEND_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    const data = await backendRes.json();

    if (!backendRes.ok) {
      return NextResponse.json(
        { message: data.message || "Invalid credentials" },
        { status: backendRes.status }
      );
    }

    const token =
      data.token ||
      data.access_token ||
      data.accessToken ||
      data.jwt ||
      data.data?.token ||
      data.data?.accessToken;

    if (!token) {
      return NextResponse.json(
        { message: "No token received from server" },
        { status: 500 }
      );
    }

    const response = NextResponse.json({
      message: "Login successful",
      token,
    });

    // Set as non-httpOnly so client JS can also read it
    response.cookies.set("medcore_token", token, {
      httpOnly: false,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 8,
    });

    return response;
  } catch (err) {
    return NextResponse.json(
      { message: "Failed to connect to backend server" },
      { status: 500 }
    );
  }
}
