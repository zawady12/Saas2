"use client";

import { useState } from "react";
import Navbar from "../components/Navbar";
import { Search, MapPin, Building2, Hash } from "lucide-react";

export default function ScraperPage() {
  const [form, setForm] = useState({
    mot_cle: "",
    localisation: "",
    entreprise: "",
    hashtag: ""
  });

  const [loading, setLoading] = useState(false);

  async function startScraping() {
    setLoading(true);

    await fetch("/api/start-scraping", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });

    setLoading(false);
    window.location.href = "/executions";
  }

  return (
    <>
      <Navbar />

      <div className="wrapper">

        {/* Section Apple */}
        <div className="hero">
          <h1 className="hero-title">
            Lancer un scraping LinkedIn
          </h1>
<br></br>          <p className="hero-sub">
            Configurez votre recherche en quelques secondes.
          </p>
        </div>

        {/* Carte Formulaire */}
        <div className="card">

          <div className="form">

            {/* Mot-clé */}
            <div className="input-container">
              <input
                placeholder="Mot clé (obligatoire)"
                value={form.mot_cle}
                onChange={(e) => setForm({ ...form, mot_cle: e.target.value })}
              />
            </div>

            {/* Localisation */}
            <div className="input-container">
              <input
                placeholder="Localisation"
                value={form.localisation}
                onChange={(e) =>
                  setForm({ ...form, localisation: e.target.value })
                }
              />
            </div>

            {/* Entreprise */}
            <div className="input-container">
              <input
                placeholder="Entreprise"
                value={form.entreprise}
                onChange={(e) =>
                  setForm({ ...form, entreprise: e.target.value })
                }
              />
            </div>

            {/* Hashtag */}
            <div className="input-container">
              <input
                placeholder="#Hashtag"
                value={form.hashtag}
                onChange={(e) =>
                  setForm({ ...form, hashtag: e.target.value })
                }
              />
            </div>

            <button
              className={`cta ${loading ? "loading" : ""}`}
              onClick={startScraping}
              disabled={loading}
            >
              {loading ? "Démarrage…" : "Lancer le scraping"}
            </button>
          </div>
        </div>
      </div>

      {/* ----------------- STYLE APPLE ----------------- */}
      <style jsx>{`
        /* Wrapper */
        .wrapper {
          padding: 80px 20px;
          min-height: 100vh;
          background: linear-gradient(140deg, #f5f5f7, #ececec, #fafafa);
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        /* HERO */
        .hero {
          text-align: center;
          margin-bottom: 35px;
          animation: fadeIn 0.8s ease-out;
        }

        .hero-title {
          font-size: 42px;
          font-weight: 700;
          background: linear-gradient(120deg, #000, #555);
          -webkit-background-clip: text;
          color: transparent;
          letter-spacing: -1px;
        }

        .hero-sub {
          margin-top: 8px;
          color: #666;
        }

        /* CARD Form */
        .card {
          width: 100%;
          max-width: 520px;
          padding: 35px;
          border-radius: 26px;
          background: rgba(255, 255, 255, 0.6);
          backdrop-filter: blur(22px);
          box-shadow: 0 20px 45px rgba(0, 0, 0, 0.08);
          animation: slideUp 0.8s ease-out;
        }

        .form {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        /* INPUT + Icon inside */
        .input-container {
          position: relative;
        }

        .input-icon {
          position: absolute;
          left: 14px;
          top: 50%;
          transform: translateY(-50%);
          width: 18px;
          height: 18px;
          color: #8a8a8a;
          pointer-events: none;
        }

        input {
          width: 100%;
          padding: 14px 18px 14px 46px;
          border-radius: 12px;
          border: 1px solid #d9d9d9;
          background: rgba(255, 255, 255, 0.8);
          font-size: 15px;
          transition: 0.25s ease;
        }

        input:hover {
          background: rgba(255, 255, 255, 0.95);
        }

        input:focus {
          border-color: #6d4ffb;
          outline: none;
          background: #fff;
          box-shadow: 0 0 0 4px rgba(109, 79, 251, 0.15);
        }

        /* BUTTON */
        .cta {
          margin-top: 10px;
          padding: 16px;
          font-size: 17px;
          border-radius: 14px;
          border: none;
          color: white;
          background: black;
          transition: 0.25s ease;
          cursor: pointer;
        }

        .cta:hover:not(.loading) {
          transform: translateY(-3px);
          background: #222;
        }

        .cta.loading {
          opacity: 0.6;
          cursor: not-allowed;
        }

        /* ANIMATIONS */
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(15px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes slideUp {
          from { opacity: 0; transform: translateY(25px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </>
  );
}
