/** Papers and preprints, newest first. `me` is the author name to set in bold. */

export type Publication = {
  title: string;
  authors: string[];
  venue: string;
  year: string;
  url: string;
  pdf?: string;
  /** Short label for the paper's status, e.g. "Preprint". */
  status?: string;
  /** Slug of the related project page, if any. */
  project?: string;
};

export const me = "Soumik Sahoo";

export const publications: Publication[] = [
  {
    title: "Proximity-induced superconductivity in magnetic topological insulator films",
    authors: ["Daniele Di Miceli", "Soumik Sahoo", "Eduárd Zsurka", "Kristof Moors", "Llorenç Serra", "Thomas L. Schmidt"],
    venue: "arXiv:2512.03797 (2025, revised 2026)",
    year: "2025",
    url: "https://arxiv.org/abs/2512.03797",
    pdf: "https://arxiv.org/pdf/2512.03797",
    status: "In revision at Phys. Rev. B",
    project: "mti-superconductivity",
  },
];
