"use client";

import { supabase } from "@/lib/supabaseClient";
import { useEffect, useState } from "react";

export default function ExecutionsPage() {
  const [taches, setTaches] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTaches();
  }, []);

  async function loadTaches() {
    const { data } = await supabase
      .from("taches_scraping")
      .select("*")
      .order("date_creation", { ascending: false });

    setTaches(data || []);
    setLoading(false);
  }

  return (
    <div className="page">
      <h1 className="title">Historique des tâches</h1>
      <p className="subtitle">
        Suivez en temps réel l’état de vos automatisations de scraping.
      </p>

      {loading && <div className="loader">Chargement…</div>}

      {!loading && taches.length === 0 && (
        <div className="empty">
          <img
            src="https://cdn-icons-png.flaticon.com/512/9845/9845746.png"
            alt=""
          />
          <h3>Aucune tâche encore</h3>
          <p>Lancez un scraping depuis le formulaire pour voir l’historique.</p>
        </div>
      )}

      {!loading && taches.length > 0 && (
        <div className="table-card">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Mot-clé</th>
                <th>Statut</th>
                <th></th>
              </tr>
            </thead>

            <tbody>
              {taches.map((t) => (
                <tr key={t.id}>
                  <td className="id">{t.id.slice(0, 8)}…</td>
                  <td>{t.mot_cle}</td>

                  <td>
                    <span
                      className={
                        t.statut === "en_attente"
                          ? "badge pending"
                          : t.statut === "en_cours"
                          ? "badge running"
                          : "badge done"
                      }
                    >
                      {t.statut.replace("_", " ")}
                    </span>
                  </td>

                  <td>
                    <a className="button" href={`/results?job_id=${t.id}`}>
                      Voir détails →
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* ---------------- STYLES ---------------- */}
      <style jsx>{`
        .page {
          padding: 60px;
          font-family: Inter, sans-serif;
           text-align: center;   
           }

        .title {
          font-size: 42px;
          font-weight: 800;
          margin-bottom: 10px;
        }

        .subtitle {
          font-size: 18px;
          color: #666;
          margin-bottom: 40px;
        }

        /* ---------- EMPTY STATE ---------- */
        .empty {
          text-align: center;
          margin-top: 60px;
          color: #666;
        }

        .empty img {
          width: 120px;
          opacity: 0.6;
          margin-bottom: 20px;
        }

        /* ---------- TABLE CARD ---------- */
        .table-card {
          background: #fff;
          border-radius: 18px;
          padding: 20px 30px;
          box-shadow: 0 12px 35px rgba(0, 0, 0, 0.07);
        }

        table {
          width: 100%;
          border-collapse: collapse;
        }

        th {
          text-align: center;
          padding: 14px 10px;
          font-size: 14px;
          color: #777;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        td {
          padding: 16px 10px;
          border-top: 1px solid #eee;
          font-size: 16px;
        }

        .id {
          font-family: monospace;
          color: #555;
        }

        /* ---------- BADGES (statuts) ---------- */
        .badge {
          padding: 6px 14px;
          border-radius: 30px;
          font-size: 13px;
          font-weight: 600;
          display: inline-block;
          text-transform: capitalize;
        }

        .pending {
          background: #fff3cd;
          color: #d39e00;
        }

        .running {
          background: #d1ecf1;
          color: #0c5460;
        }

        .done {
          background: #d4edda;
          color: #155724;
        }

        /* ---------- BUTTON ---------- */
        .button {
          color: #6b46ff;
          font-weight: 600;
          border-radius: 10px;
        }

        .button:hover {
          text-decoration: underline;
        }

        /* ---------- LOADER ---------- */
        .loader {
          font-size: 18px;
          color: #666;
        }
      `}</style>
    </div>
  );
}
