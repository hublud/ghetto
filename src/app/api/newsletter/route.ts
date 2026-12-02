import { NextResponse } from "next/server";
import { createAdminClient } from "@/utils/supabase/server";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { email?: string };
    const email = body.email?.trim().toLowerCase();

    if (!email || !email.includes("@")) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from("newsletter_subscribers")
      .upsert({ email }, { onConflict: "email" })
      .select()
      .single();

    if (error) {
      return NextResponse.json(
        {
          error:
            error.code === "PGRST205" || error.code === "42P01"
              ? "Supabase table 'newsletter_subscribers' is not created yet. Run supabase/schema.sql in your Supabase SQL Editor."
              : error.message,
        },
        { status: 503 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "You're on the Oddghetto dispatch list.",
        record: data,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
