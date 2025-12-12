import { NextResponse } from "next/server";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const tacheId = searchParams.get("job_id");

    const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
    const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

    // Choix dynamique du endpoint Supabase
    const endpoint = tacheId
      ? `${url}/rest/v1/profils?tache_id=eq.${tacheId}&select=*`
      : `${url}/rest/v1/profils?select=*`;

    // Appel Supabase
    const res = await fetch(endpoint, {
      headers: {
        apikey: anon,
        Authorization: `Bearer ${anon}`,
      },
      cache: "no-store",
    });

    if (!res.ok) {
      console.error("Erreur Supabase:", await res.text());
      return NextResponse.json(
        { error: "Erreur lors de la récupération des profils" },
        { status: 500 }
      );
    }

    const data = await res.json();
    return NextResponse.json(data);
  } catch (err) {
    console.error("Erreur GET /api/get-results :", err);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}
