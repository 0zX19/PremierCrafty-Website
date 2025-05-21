import { NextRequest, NextResponse } from "next/server";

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

		const responseCaptcha = await fetch(process.env.NEXT_PUBLIC_HCAPTCHA_VERIFY_URL, {
			method: "POST",
			headers: { "Content-Type": "application/x-www-form-urlencoded" },
			body: new URLSearchParams({ secret: process.env.NEXT_PRIVATE_HCAPTCHA_SECRET_KEY, response: captchaToken }),
		});

		const data = await responseCaptcha.json();

		const bodyWebhook = body["-body-webhook-"];

		if (!data.success || !bodyWebhook) {
			return NextResponse.json({ message: "Bad Request", success: false }, { status: 502 });
		}

		const response = await fetch(process.env.NEXT_PUBLIC_WEBHOOK_CONTACTUS, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: bodyWebhook,
		});

		if (response.ok) {
			return NextResponse.json({ message: "Message send successfully", success: true }, { status: 200 });
		} else {
			return NextResponse.json({ message: "Message not send", success: false }, { status: response.status });
		}
	} catch (error) {
		return NextResponse.json({ message: "Internal Server Error", success: false }, { status: 500 });
	}
}

export function GET() {
	return methodNotAllowed();
}
export function PUT() {
	return methodNotAllowed();
}
export function DELETE() {
	return methodNotAllowed();
}
export function PATCH() {
	return methodNotAllowed();
}

function methodNotAllowed() {
	return NextResponse.json({ message: "Method Not Allowed" }, { status: 405 });
}
