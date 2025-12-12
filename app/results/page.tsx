"use client";

import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { User, Building2, Star } from "lucide-react";

export default function ResultsPage() {
  const [profils, setProfils] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    chargerProfils();
  }, []);

  async function chargerProfils() {
    const res = await fetch("/api/get-all-profiles");
    const data = await res.json();
    setProfils(data || []);
    setLoading(false);
  }

  return (
    <>
      <Navbar />

      <div className="wrapper">
        <div className="hero">
          <h1 className="title">Profils scrappés</h1>
          <p className="subtitle">
            Tous les profils récoltés, enrichis et analysés par l’IA.
          </p>
        </div>


        {!loading && profils.length === 0 && (
          <div className="empty">
            <img
              src="https://cdn-icons-png.flaticon.com/512/9845/9845746.png"
              width="120"
            />
            <h3>Aucun profil trouvé</h3>
            <p>Effectuez un scraping pour générer des résultats.</p>
          </div>
        )}

        {!loading && profils.length > 0 && (
          <div className="table-card">
            <table>
              <thead>
                <tr>
                  <th>Profil</th>
                  <th>Titre</th>
                  <th>Entreprise</th>
                  <th>Résumé IA</th>
                  <th>Score</th>
                  <th>Tâche</th>
                </tr>
              </thead>

              <tbody>
                {profils.map((p) => (
                  <tr key={p.id} className="row">
                    <td className="user-cell">
                      <div className="avatar">
                        <User size={16} />
                      </div>
                      {p.nom_complet}
                    </td>

                    <td>{p.titre_poste}</td>

                    <td className="company">
                      <Building2 size={14} />
                      {p.entreprise}
                    </td>

                    <td className="resume">{p.resume_ia}</td>

                    <td>
                      <div className="score">
                        <Star size={14} />
                        {p.score_pertinence}
                      </div>
                    </td>

                    <td className="task-id">{p.tache_id?.slice(0, 8)}…</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <style jsx>{`
        .wrapper {
          padding: 60px 30px;
          background: #f5f5f7;
          min-height: 100vh;
        }

        .hero {
          text-align: center;
          margin-bottom: 40px;
        }

        .title {
          font-size: 40px;
          font-weight: 700;
        }

        .subtitle {
          color: #666;
          margin-top: 8px;
        }

        .loading {
          text-align: center;
          margin-top: 40px;
        }

        .empty {
          text-align: center;
          margin-top: 60px;
          color: #888;
        }

        .table-card {
          max-width: 1100px;
          margin: auto;
          padding: 30px;
          background: white;
          border-radius: 22px;
          box-shadow: 0 10px 35px rgba(0, 0, 0, 0.07);
        }

        table {
          width: 100%;
          border-collapse: separate;
          border-spacing: 0 12px;
        }

        thead th {
          text-align: left;
          font-size: 13px;
          color: #777;
          padding-bottom: 10px;
          border-bottom: 1px solid #ddd;
        }

        .row {
          background: white;
          border-radius: 12px;
          transition: 0.2s ease;
        }

        .row:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.06);
        }

        td {
          padding: 16px;
          font-size: 15px;
        }

        .user-cell {
          display: flex;
          gap: 12px;
          align-items: center;
        }

        .avatar {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          background: #eee;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #777;
        }

        .company {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .resume {
          max-width: 300px;
          line-height: 1.4;
          color: #444;
        }

        .score {
          background: black;
          color: white;
          padding: 6px 12px;
          border-radius: 8px;
          display: inline-flex;
          align-items: center;
          gap: 4px;
        }

        .task-id {
          font-family: monospace;
          color: #666;
        }
      `}</style>
    </>
  );
}
