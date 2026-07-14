import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export async function GET() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  if (!url || !key) {
    return NextResponse.json({ error: "Missing env vars", url: !!url, key: !!key });
  }

  const supabase = createClient(url, key);

  // Test read
  const { data: readData, error: readError } = await supabase
    .from("emails")
    .select("*")
    .limit(5);

  if (readError) {
    return NextResponse.json({ error: "READ failed", message: readError.message, details: readError.details });
  }

  // Test insert
  const { data: insertData, error: insertError } = await supabase
    .from("emails")
    .insert([{ email: "test@test.com" }])
    .select();

  if (insertError) {
    return NextResponse.json({ error: "INSERT failed", message: insertError.message, details: insertError.details, hint: insertError.hint, code: insertError.code });
  }

  return NextResponse.json({ success: true, readData, insertData });
}
