import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json();

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const serviceKey = process.env.NEXT_PUBLIC_SUPABASE_SERVICE_KEY!;
  const webhook = process.env.N8N_WEBHOOK_URL!;

  const tacheId = crypto.randomUUID();

  // Création de la tâche dans Supabase
  await fetch(`${supabaseUrl}/rest/v1/taches_scraping`, {
    method: "POST",
    headers: {
      apikey: serviceKey,
      Authorization: `Bearer ${serviceKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      id: tacheId,
      ...body,
      statut: "en_attente"
    })
  });

  // Envoi à n8n
  await fetch(webhook, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      tache_id: tacheId,
      ...body
    })
  });

  return NextResponse.json({ tacheId });
}
