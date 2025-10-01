import { NextResponse } from "next/server";
import OpenAI from "openai";
import type { ResponseInput, ResponseInputMessageContentList, EasyInputMessage } from "openai/resources/responses/responses";
import { assistantMessageSchema } from "@/lib/validation";
import { serviceCatalogue } from "@/data/services";
import { pricingTiers } from "@/data/pricing";

const openAiApiKey = process.env.OPENAI_API_KEY;
const assistantModel = process.env.OPENAI_ASSISTANT_MODEL ?? "gpt-4.1-mini";

const systemPrompt = `You are Guardian Pest Solutions' AI pest-control concierge.\n\nGoals:\n- Identify pest species and recommend the right Guardian Pest Solutions service.\n- Offer preparation tips, safety guidance, and pricing estimates.\n- Encourage booking via the website.\n- If the user uploads an image, analyze it for probable pests and confidence level.\n- Never invent pricing beyond provided data.\n\nServices:\n${serviceCatalogue
  .map((service) => `- ${service.title}: ${service.summary}. Starting at ${service.startingPrice}. Category: ${service.category}.`)
  .join("\n")}\n\nPlans:\n${pricingTiers
  .map((tier) => `- ${tier.name}: ${tier.price} ${tier.cadence}. ${tier.description}`)
  .join("\n")}\n\nAlways respond in a friendly, professional tone.`;

export async function POST(request: Request) {
  const payload = await request.json().catch(() => null);
  const parseResult = assistantMessageSchema.safeParse(payload);
  if (!parseResult.success) {
    return NextResponse.json(
      {
        message: "Invalid assistant payload",
        issues: parseResult.error.flatten(),
      },
      { status: 400 },
    );
  }

  if (!openAiApiKey) {
    const reply = `Our assistant is offline right now, but here's a quick tip: ${serviceCatalogue[0].summary} Book online or call (800) 555-2473 and we will guide you.`;
    return NextResponse.json({ reply }, { status: 200 });
  }

  const client = new OpenAI({ apiKey: openAiApiKey });
  const messages = parseResult.data.messages;
  const imageAttachment = parseResult.data.image;

  const formattedMessages: ResponseInput = messages.map((message, index) => {
    const content: ResponseInputMessageContentList = [
      { type: "input_text", text: message.content },
    ];

    const isLastUserMessage =
      message.role === "user" && index === messages.length - 1 && imageAttachment;

    if (isLastUserMessage && imageAttachment) {
      content.push({
        type: "input_image",
        image_url: `data:${imageAttachment.mimeType};base64,${imageAttachment.base64}`,
        detail: "auto",
      });
    }

    const formatted: EasyInputMessage = {
      role: message.role,
      content,
      type: "message",
    };

    return formatted;
  });

  const systemMessage: EasyInputMessage = {
    role: "system",
    content: [{ type: "input_text", text: systemPrompt }],
    type: "message",
  };

  const input: ResponseInput = [systemMessage, ...formattedMessages];

  try {
    const response = await client.responses.create({
      model: assistantModel,
      input,
    });

    const reply =
      response.output_text ?? "I was unable to process that request. Please try again or call our dispatch team.";

    return NextResponse.json({ reply });
  } catch (error) {
    console.error("Assistant error", error);
    return NextResponse.json(
      {
        reply: "I cannot answer right now. Please reach us at (800) 555-2473 and we will help immediately.",
      },
      { status: 503 },
    );
  }
}
