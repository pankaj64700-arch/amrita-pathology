import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    {
      error:
        "Report uploads are temporarily unavailable until private file storage and access controls are configured.",
    },
    { status: 503 }
  );
}
