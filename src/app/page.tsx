import React from "react";
import HeroSection from "@/components/home/HeroSection";
import BrandManifesto from "@/components/home/BrandManifesto";
import BestSellersSection from "@/components/home/BestSellersSection";
import SurMesureSection from "@/components/home/SurMesureSection";
import TrustSection from "@/components/home/TrustSection";
import ReviewsSection from "@/components/home/ReviewsSection";
import SocialGallerySection from "@/components/home/SocialGallerySection";
import MiniFaqSection from "@/components/home/MiniFaqSection";
import { getBestSellers, getCollections } from "@/services/articles";

export default async function HomePage() {
  const [bestSellers, collections] = await Promise.all([
    getBestSellers(4),
    getCollections(3),
  ]);

  return (
    <>
      {/* ─── Section 1 : Hero avec transition scroll du logo ─── */}
      <HeroSection />

      {/* ─── Section 2 : Manifesto / Éditorial de marque ─── */}
      <BrandManifesto />

      {/* ─── Section 3 : Sélections d'Atelier & Best-Sellers ─── */}
      <BestSellersSection articles={bestSellers} collections={collections} />

      {/* ─── Section 4 : Offre Sur-Mesure en Argent 925 ─── */}
      <SurMesureSection />

      {/* ─── Section 5 : Réassurance & Engagements (Algérie / DZD) ─── */}
      <TrustSection />

      {/* ─── Section 6 : Avis Clients Authentiques ─── */}
      <ReviewsSection />

      {/* ─── Section 7 : Galerie Réseaux Sociaux (@celestia.bijoux) ─── */}
      <SocialGallerySection />

      {/* ─── Section 8 : Mini-FAQ (Éducation Moissanite & Objections) ─── */}
      <MiniFaqSection />
    </>
  );
}
