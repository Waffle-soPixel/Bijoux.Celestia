import { NextResponse } from "next/server";
import { getArticles } from "@/services/articles";

export async function GET() {
  try {
    const articles = await getArticles();
    return NextResponse.json(articles);
  } catch {
    return NextResponse.json([], { status: 500 });
  }
}

