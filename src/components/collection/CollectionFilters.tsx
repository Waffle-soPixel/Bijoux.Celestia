"use client";

import React, { useState, useRef, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import styles from "@/StylePages/collection.module.css";
import { CollectionItem } from "@/services/articles";
import pierresData from "@/data/pierres.json";

interface CollectionFiltersProps {
  collections: CollectionItem[];
  availableCategories: string[];
  totalCount: number;
}

const TRI_OPTIONS = [
  { label: "Plus populaires", value: "bestsellers" },
  { label: "Nouveautés", value: "nouveautes" },
  { label: "Prix : croissant", value: "prix_asc" },
  { label: "Prix : décroissant", value: "prix_desc" },
];

export default function CollectionFilters({
  collections,
  availableCategories,
  totalCount,
}: CollectionFiltersProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Valeurs actives dans l'URL
  const activeCollection = searchParams.get("collection") || "";
  const activeCategorie = searchParams.get("categorie") || "";
  const activePierre = searchParams.get("pierre") || "";
  const activePromo = searchParams.get("promo") || "";
  const activeTri = searchParams.get("tri") || "bestsellers";

  // Fermer les dropdowns quand on clique à l'extérieur
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const updateParam = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    setOpenDropdown(null);
    router.push(`/collection?${params.toString()}`);
  };

  const clearAllFilters = () => {
    router.push("/collection");
  };

  const hasActiveFilters =
    Boolean(activeCollection) ||
    Boolean(activeCategorie) ||
    Boolean(activePierre) ||
    Boolean(activePromo);

  // Recherche du label de la pierre active dans pierres.json
  const findPierreLabel = (val: string) => {
    if (!val) return "Pierre";
    if (val === "sans_pierre") return "Sans pierre";
    for (const group of pierresData) {
      const found = group.pierres.find((p) => p.id === val);
      if (found) return found.label;
    }
    return val.charAt(0).toUpperCase() + val.slice(1);
  };

  // Libellés affichés pour les boutons dropdowns
  const currentCollectionName =
    collections.find((c) => c.slug?.toLowerCase() === activeCollection.toLowerCase())?.nom ||
    "Collection";

  const currentCategorieName = activeCategorie
    ? activeCategorie.charAt(0).toUpperCase() + activeCategorie.slice(1).replace("_", " ")
    : "Catégorie";

  const currentPierreName = findPierreLabel(activePierre);

  const currentTriName =
    TRI_OPTIONS.find((t) => t.value === activeTri)?.label || "Trier par";

  return (
    <div ref={dropdownRef}>
      {/* ─── Barre de sélection horizontale ─── */}
      <div className={styles.filterBar}>
        <div className={styles.filtersGroup}>
          {/* Dropdown Catégories */}
          <div className={styles.dropdownWrapper}>
            <button
              type="button"
              className={`${styles.dropdownBtn} ${activeCategorie ? styles.dropdownBtnActive : ""}`}
              onClick={() =>
                setOpenDropdown(openDropdown === "categorie" ? null : "categorie")
              }
            >
              <span>{currentCategorieName}</span>
              <span
                className={`${styles.dropdownArrow} ${
                  openDropdown === "categorie" ? styles.dropdownArrowOpen : ""
                }`}
              >
                ▼
              </span>
            </button>
            {openDropdown === "categorie" && (
              <div className={styles.dropdownMenu}>
                <button
                  type="button"
                  className={`${styles.dropdownItem} ${
                    !activeCategorie ? styles.dropdownItemSelected : ""
                  }`}
                  onClick={() => updateParam("categorie", "")}
                >
                  Toutes les catégories
                </button>
                {availableCategories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={`${styles.dropdownItem} ${
                      activeCategorie === cat ? styles.dropdownItemSelected : ""
                    }`}
                    onClick={() => updateParam("categorie", cat)}
                  >
                    {cat.charAt(0).toUpperCase() + cat.slice(1).replace("_", " ")}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Dropdown Collections */}
          <div className={styles.dropdownWrapper}>
            <button
              type="button"
              className={`${styles.dropdownBtn} ${activeCollection ? styles.dropdownBtnActive : ""}`}
              onClick={() =>
                setOpenDropdown(openDropdown === "collection" ? null : "collection")
              }
            >
              <span>{currentCollectionName}</span>
              <span
                className={`${styles.dropdownArrow} ${
                  openDropdown === "collection" ? styles.dropdownArrowOpen : ""
                }`}
              >
                ▼
              </span>
            </button>
            {openDropdown === "collection" && (
              <div className={styles.dropdownMenu}>
                <button
                  type="button"
                  className={`${styles.dropdownItem} ${
                    !activeCollection ? styles.dropdownItemSelected : ""
                  }`}
                  onClick={() => updateParam("collection", "")}
                >
                  Toutes les collections
                </button>
                {collections.map((col) => (
                  <button
                    key={col.id}
                    type="button"
                    className={`${styles.dropdownItem} ${
                      activeCollection === col.slug ? styles.dropdownItemSelected : ""
                    }`}
                    onClick={() => updateParam("collection", col.slug || "")}
                  >
                    {col.nom}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Dropdown Pierres & Gemmes (Hiérarchisé depuis pierres.json) */}
          <div className={styles.dropdownWrapper}>
            <button
              type="button"
              className={`${styles.dropdownBtn} ${activePierre ? styles.dropdownBtnActive : ""}`}
              onClick={() =>
                setOpenDropdown(openDropdown === "pierre" ? null : "pierre")
              }
            >
              <span>{currentPierreName}</span>
              <span
                className={`${styles.dropdownArrow} ${
                  openDropdown === "pierre" ? styles.dropdownArrowOpen : ""
                }`}
              >
                ▼
              </span>
            </button>
            {openDropdown === "pierre" && (
              <div className={styles.dropdownMenu}>
                <button
                  type="button"
                  className={`${styles.dropdownItem} ${
                    !activePierre ? styles.dropdownItemSelected : ""
                  }`}
                  onClick={() => updateParam("pierre", "")}
                >
                  Toutes les pierres
                </button>
                <button
                  type="button"
                  className={`${styles.dropdownItem} ${
                    activePierre === "sans_pierre" ? styles.dropdownItemSelected : ""
                  }`}
                  onClick={() => updateParam("pierre", "sans_pierre")}
                >
                  Sans pierre (Argent pur)
                </button>

                {pierresData.map((group) => (
                  <React.Fragment key={group.categorie}>
                    <div className={styles.dropdownHeader}>{group.categorie}</div>
                    {group.pierres.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        className={`${styles.dropdownItem} ${
                          activePierre === p.id ? styles.dropdownItemSelected : ""
                        }`}
                        onClick={() => updateParam("pierre", p.id)}
                      >
                        <span>{p.label}</span>
                        {"couleur" in p && p.couleur && (
                          <span style={{ fontSize: "11px", opacity: 0.6 }}>{p.couleur}</span>
                        )}
                      </button>
                    ))}
                  </React.Fragment>
                ))}
              </div>
            )}
          </div>

          {/* Filtre Promotions */}
          <button
            type="button"
            className={`${styles.dropdownBtn} ${activePromo === "true" ? styles.dropdownBtnActive : ""}`}
            onClick={() => updateParam("promo", activePromo === "true" ? "" : "true")}
          >
            <span>Promotions</span>
          </button>
        </div>

        {/* Droite : Tri & Compteur */}
        <div className={styles.sortWrapper}>
          <div className={styles.dropdownWrapper}>
            <button
              type="button"
              className={styles.dropdownBtn}
              onClick={() => setOpenDropdown(openDropdown === "tri" ? null : "tri")}
            >
              <span>{currentTriName}</span>
              <span
                className={`${styles.dropdownArrow} ${
                  openDropdown === "tri" ? styles.dropdownArrowOpen : ""
                }`}
              >
                ▼
              </span>
            </button>
            {openDropdown === "tri" && (
              <div className={styles.dropdownMenu} style={{ right: 0, left: "auto" }}>
                {TRI_OPTIONS.map((t) => (
                  <button
                    key={t.value}
                    type="button"
                    className={`${styles.dropdownItem} ${
                      activeTri === t.value ? styles.dropdownItemSelected : ""
                    }`}
                    onClick={() => updateParam("tri", t.value)}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <span className={styles.countInfo}>
            {totalCount} {totalCount > 1 ? "créations" : "création"}
          </span>
        </div>
      </div>

      {/* ─── Rangée des Badges de Filtres Actifs ─── */}
      {hasActiveFilters && (
        <div className={styles.activeBadgesRow}>
          {activeCollection && (
            <button
              type="button"
              className={styles.activeBadge}
              onClick={() => updateParam("collection", "")}
            >
              <span>Collection : {currentCollectionName}</span>
              <span className={styles.activeBadgeRemove}>×</span>
            </button>
          )}

          {activeCategorie && (
            <button
              type="button"
              className={styles.activeBadge}
              onClick={() => updateParam("categorie", "")}
            >
              <span>Catégorie : {currentCategorieName}</span>
              <span className={styles.activeBadgeRemove}>×</span>
            </button>
          )}

          {activePierre && (
            <button
              type="button"
              className={styles.activeBadge}
              onClick={() => updateParam("pierre", "")}
            >
              <span>Pierre : {currentPierreName}</span>
              <span className={styles.activeBadgeRemove}>×</span>
            </button>
          )}

          {activePromo === "true" && (
            <button
              type="button"
              className={styles.activeBadge}
              onClick={() => updateParam("promo", "")}
            >
              <span>En promotion</span>
              <span className={styles.activeBadgeRemove}>×</span>
            </button>
          )}

          <button
            type="button"
            className={styles.clearAllBtn}
            onClick={clearAllFilters}
          >
            Réinitialiser tout
          </button>
        </div>
      )}
    </div>
  );
}
