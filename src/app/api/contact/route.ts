import { NextResponse } from "next/server";
import { createAdminClient } from "@/utils/supabase/server";

export interface ContactInquiryPayload {
  name: string;
  email: string;
  department: string;
  organization?: string;
  message: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<ContactInquiryPayload>;

    if (!body.name?.trim() || !body.email?.trim() || !body.message?.trim()) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    const supabase = createAdminClient();
    const payload = {
      name: body.name.trim(),
      email: body.email.trim(),
      department: body.department?.trim() || "General",
      organization: body.organization?.trim() || "",
      message: body.message.trim(),
    };

    const { data, error } = await supabase
      .from("contact_inquiries")
      .insert(payload)
      .select()
      .single();

    if (error) {
      return NextResponse.json(
        {
          error:
            error.code === "PGRST205" || error.code === "42P01"
              ? "Supabase table 'contact_inquiries' is not created yet. Run supabase/schema.sql in your Supabase SQL Editor."
              : error.message,
        },
        { status: 503 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Inquiry saved to Oddghetto database.",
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
