import { NextRequest, NextResponse } from "next/server";

/**
 * @param {NextRequest} request
 * @returns
 */
export async function GET(request) {
  return NextResponse.json({ message: "Bad Request" }, { status: 502 });
}

/**
 * @param {NextRequest} request
 * @returns
 */
export async function POST(request) {
  try {
    const body = await request.json();

    const captchaToken = body["-h-token-"];

    if (!captchaToken) {
      return NextResponse.json({ message: "Bad Request" }, { status: 502 });
    }

    const responseCaptcha = await fetch(process.env.VERIFY_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        secret: process.env.SECRET_KEY,
        response: captchaToken,
      }),
    });

    const data = await responseCaptcha.json();
    /**
     * @type {string}
     */
    const bodyWebhook = body["-webhook-"];

    if (!data.success || !bodyWebhook) {
      return NextResponse.json({ message: "Bad Request" }, { status: 502 });
    }

    const response = await fetch(process.env.WEBHOOK_KEY, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: bodyWebhook,
    });

    if (response.ok) {
      return NextResponse.json(
        { message: "Message send successfully" },
        { status: 200, headers: { "Content-Type": "application/json" } },
      );
    } else {
      // const errorText = await response.text();
      return NextResponse.json(
        { error: "Message not send" },
        { status: response.status },
      );
    }
  } catch (error) {
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}
