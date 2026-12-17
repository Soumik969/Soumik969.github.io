/**
 * Research and course projects, from the "Key Projects" and "Course Projects"
 * sections of the CV. Bullets are lightly edited for the web; their factual
 * content is unchanged.
 */

export type ProjectCategory = "Research" | "Course Projects";

export type Project = {
  slug: string;
  category: ProjectCategory;
  title: string;
  /** One-line summary shown on cards and under the page title. */
  summary: string;
  dates: string;
  ongoing: boolean;
  people: string[];
  /** e.g. "Research internship" or a course code. */
  kind?: string;
  institution: string;
  note?: string;
  details: string[];
  keywords: string[];
  links?: { label: string; href: string }[];
};

export const projects: Project[] = [
  // ───────────── Research ─────────────
  {
    slug: "quantum-dots",
    category: "Research",
    title: "Characterization and Readout of Gate-Defined Quantum Dots",
    summary:
      "Tuning a GaAs/AlGaAs double quantum dot at millikelvin temperatures, RF-reflectometry and on-chip readout, and pulse sequences for spin relaxation.",
    dates: "Aug 2025 – Present",
    ongoing: true,
    people: ["Prof. Uditendu Mukhopadhyay", "Prof. Suddhasatta Mahapatra"],
    kind: "B.Tech thesis (BTP-1, BTP-2)",
    institution: "Department of Physics, IIT Bombay",
    details: [
      "Tuned a GaAs/AlGaAs double quantum dot to the few-electron regime at millikelvin temperatures, mapped its charge-stability diagram with a charge sensor, and extracted the interdot tunnel coupling, which sets the exchange interaction in spin qubits, by fitting the interdot transition with a two-level model.",
      "Setting up RF-reflectometry charge sensing to overcome the bandwidth limit of DC readout, and modeling the resonator circuit to find where the signal is lost, as a step toward single-shot spin readout.",
      "Designing pulse sequences to measure the spin relaxation time T₁ of single electrons in the double dot.",
      "Contributing to an on-chip heterojunction bipolar transistor (HBT) amplifier that boosts the sensor signal of accumulation-mode Si/SiGe and FDSOI quantum dots, where RF reflectometry is hard to implement.",
      "Wire-bonded samples, set up cryogenic RF wiring on a Bluefors dilution refrigerator, and automated measurements in QCoDeS with DACs, SMUs, lock-in amplifiers, a VNA, a quantum analyzer and an AWG.",
    ],
    keywords: ["quantum dots", "charge sensing", "tunnel coupling", "RF reflectometry", "HBT amplifier", "spin relaxation", "dilution refrigerator"],
  },
  {
    slug: "mti-superconductivity",
    category: "Research",
    title: "Induced Superconductivity in Magnetic Topological-Insulator Thin Films",
    summary: "A Green’s-function theory of the proximity effect in magnetic topological-insulator thin films coupled to a conventional s-wave superconductor.",
    dates: "Jun 2026 – Dec 2026",
    ongoing: false,
    people: ["Prof. Thomas Schmidt"],
    kind: "Research internship",
    institution: "Department of Physics and Materials Science, University of Luxembourg",
    note: "Paper on arXiv (arXiv:2512.03797), in revision at Phys. Rev. B",
    details: [
      "Extended a Green’s-function theory of the pairing that an s-wave superconductor induces in a magnetic topological-insulator film, a candidate host for chiral Majorana modes; computed the corrections to fourth order in tunneling and showed that all odd orders vanish by fermion parity.",
      "Summed the tunneling series to all orders with a Dyson equation at the interface (self-energy kernels by k_z contour integration), reducing film and superconductor exactly to an energy-dependent 8 × 8 BdG Hamiltonian in which the pairing acts on only one orbital combination.",
      "Showed that the film becomes a chiral topological superconductor (|N| = 1) once the magnetization exceeds the distance from the Fermi level to the nearest film level but not to the next, with induced gaps of 0.2–0.4 meV for a 1-meV parent gap.",
      "Mapped the Chern-number phase diagrams of Bi₂Se₃, Bi₂Te₃ and Sb₂Te₃ films, reading off N at Γ̄ by rotation symmetry and confirming it with Z2Pack Wilson loops and the Fukui–Hatsugai–Suzuki method.",
    ],
    keywords: ["Green’s functions", "proximity effect", "topological insulators", "BdG Hamiltonian", "Chern number", "Majorana edge modes"],
    links: [{ label: "Paper on arXiv", href: "https://arxiv.org/abs/2512.03797" }],
  },
  {
    slug: "non-hermitian-topology",
    category: "Research",
    title: "Interaction-Induced Caging in Non-Hermitian Lattices",
    summary:
      "Interaction-driven caging and de-caging of bosons under the non-Hermitian skin effect, from the Hatano–Nelson chain to a 2D hybrid SSH–Hatano–Nelson lattice.",
    dates: "Jan 2026 – Apr 2026",
    ongoing: false,
    people: ["Prof. Ching Hua Lee"],
    institution: "Department of Physics, National University of Singapore",
    details: [
      "Derived the generalized Brillouin zone of the Hatano–Nelson chain and the inverse localization length of its skin modes, κ = ln(t_L/t_R)/2, and confirmed it numerically from the roots of the characteristic polynomial.",
      "Built a 2D SSH–Hatano–Nelson model with an isolated corner trap and spectral winding number W = 1.",
      "Constructed the Bose–Hubbard Hamiltonian in Fock space, reproduced the non-monotonic caging and de-caging of bosonic clusters, and mapped the hard-core limit onto a non-Hermitian XXZ chain.",
    ],
    keywords: ["non-Hermitian skin effect", "bosonic caging", "Hatano–Nelson model", "spectral winding", "Bose–Hubbard model"],
    links: [{ label: "Project materials", href: "https://drive.google.com/drive/folders/1PyJeLWLa_XVr0hy7UhyRCW0L-wq_2rDL?usp=drive_link" }],
  },
  {
    slug: "free-fermions-in-disguise",
    category: "Research",
    title: "Free Fermions in Disguise",
    summary:
      "Fendley’s spin chain of four-fermion terms that has an exact free-fermion spectrum, with its conserved charges and raising and lowering operators.",
    dates: "Aug 2025 – Dec 2025",
    ongoing: false,
    people: ["Prof. Sumiran Pujari"],
    kind: "Supervised learning project (guided research)",
    institution: "Department of Physics, IIT Bombay",
    details: [
      "Analyzed Fendley’s spin chain, which has only four-fermion terms yet an exact free-fermion spectrum.",
      "Constructed its conserved charges, commuting transfer matrices, and explicit free-fermion raising and lowering operators for the open chain, accounting for the exponential degeneracies of the spectrum.",
      "Verified the spectra numerically up to M ≈ 8 and extended the approach to the transverse-field Ising model.",
    ],
    keywords: ["spin chains", "free fermions", "transfer matrices", "transverse-field Ising model"],
    links: [{ label: "Report", href: "https://drive.google.com/file/d/1N7tRzXa1z82nbgbG98B9QJDUtZrYIUlg/view?usp=sharing" }],
  },
  {
    slug: "fqhe-perturbation",
    category: "Research",
    title: "Perturbation Theory for the Fractional Quantum Hall Effect",
    summary: "A perturbative route to the fractional quantum Hall effect from the integer state with continuously attached flux, using the plasma analogy.",
    dates: "Jun 2025 – Aug 2025",
    ongoing: false,
    people: ["Prof. Prashant Kumar"],
    kind: "Report",
    institution: "Department of Physics, IIT Bombay",
    details: [
      "Explored perturbation theory for the FQH effect around the integer state, with continuously attached flux m as expansion parameter, to probe the universality class of the FQH–insulator transition.",
      "Derived the n-particle distribution functions of the filled lowest Landau level in determinantal form from the plasma analogy (2D one-component plasma at Γ = 2); these enter every order of the expansion.",
    ],
    keywords: ["fractional quantum Hall effect", "plasma analogy", "perturbation theory", "determinantal kernels"],
  },
  {
    slug: "electronic-transport",
    category: "Research",
    title: "Electronic Transport and Scattering in Conductors",
    summary: "Boltzmann transport, electron–phonon and electron–electron scattering, and the temperature dependence of resistivity.",
    dates: "Jan 2025 – Apr 2025",
    ongoing: false,
    people: ["Prof. Soumya Bera"],
    institution: "Department of Physics, IIT Bombay",
    details: [
      "Modeled impurity and Umklapp scattering with the relaxation-time Boltzmann equation.",
      "Derived the temperature dependence of the resistivity from electron–phonon and electron–electron scattering, recovering the Bloch–Grüneisen and T² laws.",
    ],
    keywords: ["Boltzmann equation", "electron–phonon scattering", "Umklapp scattering", "resistivity"],
  },
  {
    slug: "negf",
    category: "Research",
    title: "Non-Equilibrium Green’s Function Formalism",
    summary: "A non-equilibrium Green’s function (Keldysh) solver for coherent transport through nanoscale conductors, with a self-consistent potential.",
    dates: "Dec 2024 – Jan 2025",
    ongoing: false,
    people: [],
    kind: "Computational physics project",
    institution: "IIT Bombay",
    details: [
      "Wrote a non-equilibrium Green’s function (Keldysh) solver for coherent transport through nanoscale conductors, computing I–V characteristics and reproducing conductance quantization.",
      "Coupled the solver to a self-consistent potential, with band-structure and subband models, to compute the density of states, local density of states, potential profile and transmission.",
    ],
    keywords: ["NEGF", "quantum transport", "self-consistent field", "conductance quantization"],
    links: [{ label: "Project link", href: "https://drive.google.com/file/d/1cxeUaHOcAXiAoIf0vvqzNrwXRYYv_XZN/view?usp=sharing" }],
  },

  // ───────────── Course projects ─────────────
  {
    slug: "kitaev-chains",
    category: "Course Projects",
    title: "Spectra of Kitaev Chains",
    summary: "Kitaev chains in the Fock and BdG bases, and how to tell genuine poor man’s Majorana modes from trivial look-alikes.",
    dates: "Jan 2026 – Apr 2026",
    ongoing: false,
    people: ["Prof. Soumya Bera"],
    kind: "PH 554",
    institution: "Department of Physics, IIT Bombay",
    details: [
      "Formulated finite Kitaev chains in the many-body Fock basis and the quadratic BdG (Nambu) basis, comparing Hilbert-space scaling, Hamiltonian structure and low-energy spectra.",
      "Computed Zeeman-dependent spectra, topological invariants and finite-size scaling to distinguish genuine poor man’s Majorana modes from trivial look-alikes under uniform and site-dependent fields.",
    ],
    keywords: ["Kitaev chain", "Majorana modes", "BdG formalism"],
    links: [{ label: "Presentation", href: "https://drive.google.com/file/d/1F2xGaOUyQ5_-gXMDi-_sxuzO7E8MRqYQ/view?usp=sharing" }],
  },
  {
    slug: "klein-paradox-graphene",
    category: "Course Projects",
    title: "Chiral Tunneling and the Klein Paradox in Graphene",
    summary: "Relativistic tunneling across electrostatic barriers, and how pseudospin gives perfect Klein tunneling in graphene.",
    dates: "Aug 2025 – Nov 2025",
    ongoing: false,
    people: ["Prof. Hridish Pal"],
    kind: "PH 436",
    institution: "Department of Physics, IIT Bombay",
    details: [
      "Derived relativistic reflection and transmission amplitudes across electrostatic barriers, using wave-vector matching and group-velocity corrections to resolve the Klein paradox at oblique incidence.",
      "Obtained graphene’s low-energy Dirac Hamiltonian from the tight-binding model, linking pseudospin to perfect Klein tunneling in monolayer and anti-Klein reflection in bilayer graphene.",
    ],
    keywords: ["graphene", "Klein tunnelling", "Dirac points", "pseudospin"],
    links: [{ label: "Presentation", href: "https://drive.google.com/file/d/1036URxQshrjSexFFmPG0Fmv0usoAeZCk/view?usp=sharing" }],
  },
  {
    slug: "orbital-hall-effect",
    category: "Course Projects",
    title: "Orbital Hall Effect",
    summary: "Quantum, spin and orbital Hall effects compared, and how orbital currents arise without net spin polarization.",
    dates: "Aug 2025 – Nov 2025",
    ongoing: false,
    people: ["Prof. Sayantika Bhowal"],
    kind: "PH 557",
    institution: "Department of Physics, IIT Bombay",
    details: [
      "Reviewed the theory and experiments on the orbital Hall effect in a five-member team, from two-orbital tight-binding models and orbital Berry curvature to its 2023 observation in titanium.",
      "Presented the quantum Hall and quantum spin Hall effects and how the orbital Hall effect differs from them.",
    ],
    keywords: ["orbital Hall effect", "spin Hall effect", "orbitronics"],
    links: [{ label: "Presentation", href: "https://drive.google.com/file/d/1spXh4TjuaoIHnCPv_p0ujqdGX235sSTH/view?usp=sharing" }],
  },
  {
    slug: "orbital-dynamics",
    category: "Course Projects",
    title: "Orbital Dynamics of Similar and Dissimilar Objects",
    summary: "An Arduino Mega–TFT simulator of binary-star and satellite–planet orbits, validated against analytical results.",
    dates: "Jan 2025 – Apr 2025",
    ongoing: false,
    people: ["Prof. Pradeep Sarin"],
    kind: "PH 222",
    institution: "Department of Physics, IIT Bombay",
    details: [
      "Built an Arduino Mega–TFT display system to simulate binary-star and satellite–planet orbital trajectories.",
      "Validated the simulated trajectories, energies and periods against analytical results to within 0.02% error.",
    ],
    keywords: ["Arduino", "orbital mechanics", "numerical integration"],
  },
  {
    slug: "duffing-oscillator",
    category: "Course Projects",
    title: "Nonlinear Dynamics of the Chaotic Duffing Oscillator",
    summary: "Driven Duffing dynamics from periodic motion through bifurcations to chaos.",
    dates: "Aug 2024 – Dec 2024",
    ongoing: false,
    people: ["Prof. Punit Parmananda"],
    kind: "PH 567",
    institution: "Department of Physics, IIT Bombay",
    details: [
      "Simulated the driven Duffing oscillator across periodic, bifurcating and chaotic regimes.",
      "Analyzed stability with time series, phase portraits, Poincaré sections and an analog circuit.",
    ],
    keywords: ["nonlinear dynamics", "chaos", "Poincaré sections"],
    links: [{ label: "Report (PDF)", href: "/reports/duffing-oscillator.pdf" }],
  },
  {
    slug: "physics-informed-quantum",
    category: "Course Projects",
    title: "Physics-Informed Quantum System Analysis",
    summary: "Physics-informed neural networks for quantum harmonic-oscillator wavefunctions.",
    dates: "Aug 2024 – Dec 2024",
    ongoing: false,
    people: ["Prof. Alok Shukla", "Prof. Sadhana Dash"],
    kind: "PH 227",
    institution: "Department of Physics, IIT Bombay",
    details: [
      "Generated training data from numerical solutions of the Schrödinger equation and trained physics-informed neural networks (PINNs) to predict harmonic-oscillator wavefunctions.",
      "Reached a mean squared error of 0.00077, about 17 times lower than random forests (0.01295) and 40 times lower than XGBoost (0.03213).",
    ],
    keywords: ["PINNs", "machine learning", "Schrödinger equation"],
    links: [{ label: "Report (PDF)", href: "/reports/pinns-quantum.pdf" }],
  },
];

export const projectCategories: ProjectCategory[] = ["Research", "Course Projects"];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
