import { Webhook } from "svix";
import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { WebhookEvent } from "@clerk/nextjs/server";
import { neon } from "@neondatabase/serverless";

export async function POST(req: Request) {
  const WEBHOOK_SECRET = process.env.SIGNING_SECRET;
  const DATABASE_URL = process.env.DATABASE_URL;

  if (!WEBHOOK_SECRET) {
    console.error("❌ Missing SIGNING_SECRET in environment variables");
    return new NextResponse("Missing webhook secret", { status: 500 });
  }

  if (!DATABASE_URL) {
    console.error("❌ Missing DATABASE_URL in environment variables");
    return new NextResponse("Missing database URL", { status: 500 });
  }

  // Get headers
  const headerPayload = await headers();
  const svix_id = headerPayload.get("svix-id");
  const svix_timestamp = headerPayload.get("svix-timestamp");
  const svix_signature = headerPayload.get("svix-signature");

  if (!svix_id || !svix_timestamp || !svix_signature) {
    return new NextResponse("Missing Svix headers", { status: 400 });
  }

  // Get body
  const payload = await req.text(); // Clerk expects raw text for verification
  const wh = new Webhook(WEBHOOK_SECRET);

  let evt: WebhookEvent;

  try {
    evt = wh.verify(payload, {
      "svix-id": svix_id,
      "svix-timestamp": svix_timestamp,
      "svix-signature": svix_signature,
    }) as WebhookEvent;

    const { id, first_name, last_name, email_addresses, image_url } = evt.data as any;
    const email = email_addresses?.[0]?.email_address ?? null;

    console.log(`✅ Verified event: ${evt.type} | Clerk ID: ${id}`);

    // ✅ Only handle user.created event
    if (evt.type === "user.created") {
      const sql = neon(DATABASE_URL);

      try {
        await sql`
          INSERT INTO users (clerk_id, first_name, last_name, email, image_url)
          VALUES (${id}, ${first_name}, ${last_name}, ${email}, ${image_url})
          ON CONFLICT (clerk_id) DO NOTHING;
        `;
        console.log(`✅ User ${email ?? id} saved successfully.`);
      } catch (dbErr) {
        console.error("❌ Database insert failed:", dbErr);
      }
    }

    return NextResponse.json({ success: true, event: evt.type });
  } catch (err) {
    console.error("❌ Webhook verification failed:", err);
    return new NextResponse("Invalid signature", { status: 400 });
  }
}
