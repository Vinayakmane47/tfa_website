import { GoogleGenerativeAI } from "@google/generative-ai";
import { SYSTEM_PROMPT } from "./system-prompt";

const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT = 20;
const RATE_WINDOW_MS = 60_000;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);

  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }

  entry.count++;
  return entry.count > RATE_LIMIT;
}

export async function POST(request: Request) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
      "unknown";

    if (isRateLimited(ip)) {
      return new Response(
        JSON.stringify({
          error:
            "You've sent too many messages. Please wait a moment and try again.",
        }),
        { status: 429, headers: { "Content-Type": "application/json" } }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === "your-gemini-api-key-here") {
      return new Response(
        JSON.stringify({
          error:
            "The chat service is not configured yet. Please call us on (03) 9123 4567 or visit our contact page to get in touch.",
        }),
        { status: 503, headers: { "Content-Type": "application/json" } }
      );
    }

    const { messages } = await request.json();

    if (!Array.isArray(messages) || messages.length === 0) {
      return new Response(
        JSON.stringify({ error: "No messages provided." }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
      systemInstruction: SYSTEM_PROMPT,
    });

    // Convert messages to Gemini format
    const history = messages.slice(0, -1).map((msg: { role: string; content: string }) => ({
      role: msg.role === "assistant" ? "model" : "user",
      parts: [{ text: msg.content }],
    }));

    const lastMessage = messages[messages.length - 1].content;

    const chat = model.startChat({ history });

    let result;
    try {
      result = await chat.sendMessageStream(lastMessage);
    } catch (apiError: unknown) {
      const errorMsg = apiError instanceof Error ? apiError.message : "";
      if (errorMsg.includes("429") || errorMsg.includes("quota")) {
        return new Response(
          JSON.stringify({
            error:
              "Our chat assistant is temporarily unavailable due to high demand. Please call us on (03) 9123 4567 or book a consultation through our contact page.",
          }),
          { status: 429, headers: { "Content-Type": "application/json" } }
        );
      }
      throw apiError;
    }

    // Stream the response
    const stream = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of result.stream) {
            const text = chunk.text();
            if (text) {
              controller.enqueue(new TextEncoder().encode(text));
            }
          }
          controller.close();
        } catch {
          controller.enqueue(
            new TextEncoder().encode(
              "\n\nI'm having trouble responding right now. Please try again, or call us on (03) 9123 4567."
            )
          );
          controller.close();
        }
      },
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-cache",
      },
    });
  } catch (error) {
    console.error("Chat API error:", error);
    return new Response(
      JSON.stringify({
        error:
          "Something went wrong. Please try again, or call us on (03) 9123 4567.",
      }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
