import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const BUNNY_API_KEY = process.env.BUNNY_STREAM_API_KEY!;
const BUNNY_LIBRARY_ID = process.env.BUNNY_STREAM_LIBRARY_ID!;
const BUNNY_CDN_HOST = process.env.NEXT_PUBLIC_BUNNY_CDN_HOST!;
const BUNNY_API_BASE = `https://video.bunnycdn.com/library/${BUNNY_LIBRARY_ID}`;

// Helper: verify admin
async function verifyAdmin(req: NextRequest) {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
  const authHeader = req.headers.get("authorization");
  if (!authHeader?.startsWith("Bearer ")) return null;
  const { data: { user } } = await supabase.auth.getUser(authHeader.replace("Bearer ", ""));
  if (!user) return null;
  const { data: profile } = await supabase.from("profiles").select("role").eq("id", user.id).single();
  if (!profile || profile.role !== "admin") return null;
  return user;
}

// POST: Create a video in Bunny and return upload credentials
export async function POST(req: NextRequest) {
  const admin = await verifyAdmin(req);
  if (!admin) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  try {
    const { title } = await req.json();
    if (!title) {
      return NextResponse.json({ error: "Título requerido" }, { status: 400 });
    }

    // 1. Create video entry in Bunny Stream
    const createRes = await fetch(`${BUNNY_API_BASE}/videos`, {
      method: "POST",
      headers: {
        AccessKey: BUNNY_API_KEY,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title }),
    });

    if (!createRes.ok) {
      const errText = await createRes.text();
      return NextResponse.json(
        { error: "Error creando vídeo en Bunny", details: errText },
        { status: 500 }
      );
    }

    const video = await createRes.json();
    const videoId = video.guid;

    // 2. Return video info + TUS upload URL
    // Bunny Stream supports TUS protocol for resumable uploads
    const tusUploadUrl = `https://video.bunnycdn.com/tusupload`;
    const hlsUrl = `https://${BUNNY_CDN_HOST}/${videoId}/playlist.m3u8`;
    const thumbnailUrl = `https://${BUNNY_CDN_HOST}/${videoId}/thumbnail.jpg`;

    return NextResponse.json({
      videoId,
      tusUploadUrl,
      hlsUrl,
      thumbnailUrl,
      libraryId: BUNNY_LIBRARY_ID,
      apiKey: BUNNY_API_KEY, // Needed client-side for TUS auth header
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: "Error interno", details: err.message },
      { status: 500 }
    );
  }
}

// GET: Check video processing status
export async function GET(req: NextRequest) {
  const admin = await verifyAdmin(req);
  if (!admin) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  const videoId = req.nextUrl.searchParams.get("videoId");
  if (!videoId) {
    return NextResponse.json({ error: "videoId requerido" }, { status: 400 });
  }

  try {
    const res = await fetch(`${BUNNY_API_BASE}/videos/${videoId}`, {
      headers: { AccessKey: BUNNY_API_KEY },
    });

    if (!res.ok) {
      return NextResponse.json({ error: "Vídeo no encontrado" }, { status: 404 });
    }

    const video = await res.json();

    return NextResponse.json({
      videoId: video.guid,
      status: video.status, // 0=created, 1=uploaded, 2=processing, 3=transcoding, 4=finished, 5=error
      encodeProgress: video.encodeProgress,
      length: video.length, // duration in seconds
      width: video.width,
      height: video.height,
      thumbnailUrl: `https://${BUNNY_CDN_HOST}/${video.guid}/thumbnail.jpg`,
      hlsUrl: `https://${BUNNY_CDN_HOST}/${video.guid}/playlist.m3u8`,
      isReady: video.status === 4,
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: "Error interno", details: err.message },
      { status: 500 }
    );
  }
}

// DELETE: Remove a video from Bunny
export async function DELETE(req: NextRequest) {
  const admin = await verifyAdmin(req);
  if (!admin) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  const videoId = req.nextUrl.searchParams.get("videoId");
  if (!videoId) {
    return NextResponse.json({ error: "videoId requerido" }, { status: 400 });
  }

  try {
    const res = await fetch(`${BUNNY_API_BASE}/videos/${videoId}`, {
      method: "DELETE",
      headers: { AccessKey: BUNNY_API_KEY },
    });

    if (!res.ok) {
      return NextResponse.json({ error: "Error eliminando vídeo" }, { status: 500 });
    }

    return NextResponse.json({ ok: true });
  } catch (err: any) {
    return NextResponse.json(
      { error: "Error interno", details: err.message },
      { status: 500 }
    );
  }
}
