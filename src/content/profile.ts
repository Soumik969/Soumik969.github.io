/**
 * Single source of truth for personal facts. Every value here comes from the CV
 * (public/cv/Soumik_Sahoo_CV.pdf). Update this file when the CV changes.
 */

export const profile = {
  firstName: "Soumik",
  lastName: "Sahoo",
  name: "Soumik Sahoo",
  institute: "Indian Institute of Technology Bombay",
  instituteUrl: "https://www.iitb.ac.in/",
  /** Portrait photo (3:4) at public/profile.jpg; set to null to show initials instead. */
  photo: "/profile.jpg" as string | null,
  emails: {
    personal: "soumiksahoo000@gmail.com",
    academic: "soumik.sahoo@iitb.ac.in",
  },
  github: "https://github.com/Soumik969",
  githubHandle: "Soumik969",
  cvPath: `/cv/Soumik_Sahoo_CV.pdf?v=${process.env.NEXT_PUBLIC_CV_VERSION ?? "1"}`,
  /** The same CV on Google Drive, for viewing in the browser. */
  cvDriveUrl: "https://drive.google.com/file/d/1tbqN5EJOrrzsoAyIzM-qcC_IzSl5zGDi/view?usp=sharing",
  researchInterests:
    "My research interests are in experimental quantum devices: readout and coherence of solid-state qubits in semiconductor quantum dots and superconducting circuits, and low-temperature transport in hybrid and 2D-material devices with superconducting or topological phases. I have hands-on experience with millikelvin charge sensing and with RF and on-chip readout of gate-defined quantum dots, and a theory background in proximity-induced superconductivity and nanoscale transport.",
};
