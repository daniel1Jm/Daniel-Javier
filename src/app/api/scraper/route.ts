import { NextResponse } from "next/server";
import { runScraper } from "@/lib/scraper/core";

export async function GET() {
  try {
    await runScraper();
    return NextResponse.json({ success: true, message: "Scraper finished validation." });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
