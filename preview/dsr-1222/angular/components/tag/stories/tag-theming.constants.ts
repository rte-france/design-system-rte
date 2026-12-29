import type { TagColor, TagStatus } from "@design-system-rte/core/components/tag/tag.interface";

interface TagThemingStatusExample {
  status: TagStatus;
  label: string;
  compactSpacing?: boolean;
}

interface TagThemingStatusColumn {
  key: TagStatus;
  examples: readonly TagThemingStatusExample[];
}

interface TagThemingDecorativeExample {
  color: TagColor;
  label: string;
  iconName: string;
}

export const tagThemingStatusColumns: readonly TagThemingStatusColumn[] = [
  {
    key: "success",
    examples: [
      { status: "success", label: "Validé" },
      { status: "success", label: "Payé", compactSpacing: true },
      { status: "success", label: "Approuvé" },
      { status: "success", label: "Publié", compactSpacing: true },
    ],
  },
  {
    key: "information",
    examples: [
      { status: "information", label: "Ouvert" },
      { status: "information", label: "Actif", compactSpacing: true },
    ],
  },
  {
    key: "warning",
    examples: [
      { status: "warning", label: "Expiré" },
      { status: "warning", label: "Niveau bas", compactSpacing: true },
      { status: "warning", label: "En attente" },
      { status: "warning", label: "Non publié", compactSpacing: true },
    ],
  },
  {
    key: "alert",
    examples: [
      { status: "alert", label: "Erreur" },
      { status: "alert", label: "Abandonné", compactSpacing: true },
      { status: "alert", label: "Suspendu" },
      { status: "alert", label: "Supprimé", compactSpacing: true },
    ],
  },
];

export const tagThemingDecorativeRows: readonly (readonly TagThemingDecorativeExample[])[] = [
  [
    { color: "brand", label: "Data", iconName: "database" },
    { color: "violet", label: "Consommation", iconName: "power-plug" },
    { color: "vert-digital", label: "Ventes", iconName: "trending-up" },
    { color: "bleu-digital", label: "Sécurisé", iconName: "lock" },
    { color: "jaune-indications", label: "Public", iconName: "public" },
  ],
  [
    { color: "brand", label: "Data", iconName: "database" },
    { color: "violet-bold", label: "Consommation", iconName: "power-plug" },
    { color: "vert-digital-bold", label: "Ventes", iconName: "trending-up" },
    { color: "bleu-digital-bold", label: "Sécurisé", iconName: "lock" },
    { color: "jaune-indications-bold", label: "Public", iconName: "public" },
  ],
];
