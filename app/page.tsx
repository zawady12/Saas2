"use client";

import Navbar from "./components/Navbar";
import { Sparkles, Users, Bot, Globe } from "lucide-react";
import "./home.css"; // <-- NOUVEAU : fichier CSS externe

export default function Home() {
  return (
    <div className="container">
      <Navbar />

      {/* HERO */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
            Automatisez votre Prospection
            <br />
            <span className="gradient">Grâce à l’IA & au Scraping</span>
          </h1>

          <p className="hero-subtitle">
            Votre nouveau copilote de croissance : extraction intelligente,
            analyse IA, agents autonomes connectés à LinkedIn, Google, CRM,
            WhatsApp et plus encore.
          </p>

          <button className="cta">Démarrer maintenant</button>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200"
            alt="Scraping futuriste"
          />
        </div>
      </section>

      {/* FEATURES */}
      <section className="features">
        <h2 className="section-title">Une plateforme pensée pour vous</h2>

        <div className="grid">
          <div className="card">
            <Sparkles className="icon" />
            <h3>Scraping LinkedIn intelligent</h3>
            <p>
              Récupération automatique des profils, entreprises, emails,
              compétences et informations clés.
            </p>
          </div>

          <div className="card">
            <Bot className="icon" />
            <h3>Agents IA connectés</h3>
            <p>
              Automatisations avancées branchées sur Google, CRM, WhatsApp,
              WordPress & API OAuth2.
            </p>
          </div>

          <div className="card">
            <Users className="icon" />
            <h3>Analyse IA + scoring</h3>
            <p>
              Résumés automatiques, niveau de séniorité, matching, score IA.
            </p>
          </div>

          <div className="card">
            <Globe className="icon" />
            <h3>Automations n8n</h3>
            <p>
              Déclenchement en temps réel des scénarios : relances, messages,
              enrichissement.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <h2>Boostez votre productivité maintenant</h2>
        <p>
          Lancez votre premier scraping + IA en moins de 2 minutes. Aucun code,
          aucune configuration.
        </p>
        <button className="cta-secondary">Commencer gratuitement</button>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>© 2025 – SaaS Scraping + Agents IA. Tous droits réservés.</p>
      </footer>
    </div>
  );
}
