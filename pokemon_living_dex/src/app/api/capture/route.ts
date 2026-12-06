import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const DATA_PATH = path.join(process.cwd(), "src", "data", "pokedex.json");

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json();
    const { dex_number, captured } = body as { dex_number: string; captured: boolean };

    if (typeof dex_number !== "string" || typeof captured !== "boolean") {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }

    const raw = fs.readFileSync(DATA_PATH, "utf-8");
    const pokedex = JSON.parse(raw);

    const entry = pokedex.find((p: { dex_number: string }) => p.dex_number === dex_number);
    if (!entry) {
      return NextResponse.json({ error: "Pokémon not found" }, { status: 404 });
    }

    entry.captured = captured;

    fs.writeFileSync(DATA_PATH, JSON.stringify(pokedex, null, 2), "utf-8");

    return NextResponse.json({ success: true, dex_number, captured });
  } catch (err) {
    console.error("[PATCH /api/capture]", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
