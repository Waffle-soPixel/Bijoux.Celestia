"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import styles from "@/StylePages/footer.module.css";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer aria-label="Pied de page Celestia" className={styles.footer}>
      <div className={styles.container}>

        {/* ─── Partie Haute : Tagline + 3 colonnes de liens ─── */}
        <div className={styles.topRow}>

          {/* Tagline éditoriale */}
          <div className={styles.taglineCol}>
            <p className={styles.tagline}>{t.footer.tagline}</p>
          </div>

          {/* Grille des 3 colonnes de liens */}
          <div className={styles.navCols}>

            {/* Colonne 1 : La boutique */}
            <div className={styles.col}>
              <h3 className={styles.colTitle}>{t.footer.boutique.title}</h3>
              <ul className={styles.linkList}>
                <li>
                  <Link href="/collection" className={styles.link}>
                    {t.footer.boutique.all}
                  </Link>
                </li>
                <li>
                  <Link href="/collection?filtre=nouveautes" className={styles.link}>
                    {t.footer.boutique.news}
                  </Link>
                </li>
                <li>
                  <Link href="/collection?categorie=bague" className={styles.link}>
                    {t.footer.boutique.rings}
                  </Link>
                </li>
                <li>
                  <Link href="/collection?categorie=collier" className={styles.link}>
                    {t.footer.boutique.necklaces}
                  </Link>
                </li>
                <li>
                  <Link href="/collection?collection=sur-mesure" className={styles.link}>
                    {t.footer.boutique.custom}
                  </Link>
                </li>
              </ul>
            </div>

            {/* Colonne 2 : À votre service */}
            <div className={styles.col}>
              <h3 className={styles.colTitle}>{t.footer.service.title}</h3>
              <ul className={styles.linkList}>
                <li>
                  <Link href="/livraison" className={styles.link}>
                    {t.footer.service.delivery}
                  </Link>
                </li>
                <li>
                  <Link href="/guide-taille" className={styles.link}>
                    {t.footer.service.sizeGuide}
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className={styles.link}>
                    Contact & Atelier
                  </Link>
                </li>
                <li>
                  <a
                    href="https://ig.me/m/bijoux.celestia"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.link}
                  >
                    {t.footer.service.orderInstagram}
                  </a>
                </li>
                <li>
                  <a
                    href="https://wa.me/213557326658?text=Bonjour%20Celestia,%20j'aimerais%20passer%20commande."
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.link}
                  >
                    {t.footer.service.orderWhatsApp}
                  </a>
                </li>
              </ul>
            </div>

            {/* Colonne 3 : La maison CELESTIA */}
            <div className={styles.col}>
              <h3 className={styles.colTitle}>{t.footer.maison.title}</h3>
              <ul className={styles.linkList}>
                <li>
                  <Link href="/savoir-faire" className={styles.link}>
                    {t.footer.maison.savoirFaire}
                  </Link>
                </li>
                <li>
                  <a
                    href="https://www.instagram.com/bijoux.celestia/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.link}
                  >
                    {t.footer.maison.instagram}
                  </a>
                </li>
              </ul>
            </div>

          </div>
        </div>

        {/* ─── Partie Basse : Ligne de métadonnées (Fidèle Wireframe) ─── */}
        <div className={styles.metaRow}>
          {/* Droits d'auteur */}
          <div className={styles.copyrightCol}>
            <p className={styles.copyright}>{t.footer.bottom.rights}</p>
          </div>

          {/* Spécifications nobles au centre */}
          <div className={styles.legalCol}>
            <ul className={styles.legalLinks}>
              <li className={styles.legalLink}>{t.footer.bottom.legal}</li>
              <li className={styles.legalSep}>·</li>
              <li className={styles.legalLink}>{t.footer.bottom.privacy}</li>
            </ul>
          </div>

          {/* Paiement & Livraison 58 Wilayas */}
          <div className={styles.paymentCol}>
            <p className={styles.paymentText}>{t.footer.bottom.payment}</p>
          </div>
        </div>

        {/* ─── Signature Logo Celestia majestueux en bas (sans aucune intersection) ─── */}
        <div className={styles.signatureWrapper}>
          <Link href="/" aria-label="Bijoux Celestia – Accueil" className={styles.signatureLogo}>
            Celestia
          </Link>
        </div>

      </div>
    </footer>
  );
}
