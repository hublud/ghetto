import { NextResponse } from "next/server";
import { createAdminClient } from "@/utils/supabase/server";

export interface JoinSubmissionPayload {
  fullName: string;
  email: string;
  track: string;
  portfolioUrl: string;
  location?: string;
  notes: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<JoinSubmissionPayload>;

    if (!body.fullName?.trim() || !body.email?.trim() || !body.track?.trim()) {
      return NextResponse.json(
        { error: "Full name, email, and track are required." },
        { status: 400 }
      );
    }

    const supabase = createAdminClient();
    const payload = {
      full_name: body.fullName.trim(),
      email: body.email.trim(),
      track: body.track.trim(),
      portfolio_url: body.portfolioUrl?.trim() || "",
      location: body.location?.trim() || "Lagos, Nigeria",
      notes: body.notes?.trim() || "",
    };

    const { data, error } = await supabase
      .from("join_submissions")
      .insert(payload)
      .select()
      .single();

    if (error) {
      return NextResponse.json(
        {
          error:
            error.code === "PGRST205" || error.code === "42P01"
              ? "Supabase table 'join_submissions' is not created yet. Run supabase/schema.sql in your Supabase SQL Editor."
              : error.message,
        },
        { status: 503 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Application saved to the Oddghetto talent database.",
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
