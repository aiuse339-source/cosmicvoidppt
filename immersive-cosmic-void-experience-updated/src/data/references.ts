export interface Ref {
  title: string;
  by: string;
  note: string;
  url: string;
  used: string;
}
export interface RefGroup {
  name: string;
  blurb: string;
  items: Ref[];
}

export const REFERENCES: RefGroup[] = [
  {
    name: "Black holes, relativity & gravitational waves",
    blurb: "Established observations, theory and the boundaries of each.",
    items: [
      { title: "First M87 Event Horizon Telescope results I–VI", by: "Event Horizon Telescope Collaboration (2019), ApJL 875, L1–L6", note: "First image of a black-hole shadow; M87* mass 6.5 × 10⁹ M☉", url: "https://doi.org/10.3847/2041-8213/ab0ec7", used: "§12, §15" },
      { title: "First Sagittarius A* Event Horizon Telescope results I–V", by: "Event Horizon Telescope Collaboration (2022), ApJL 930, L12–L17", note: "Image of the Milky Way's own central black hole", url: "https://doi.org/10.3847/2041-8213/ac6674", used: "§15" },
      { title: "Detection of the Schwarzschild precession in the orbit of the star S2", by: "GRAVITY Collaboration (2020), A&A 636, L5", note: "General relativity at the Galactic centre; Sgr A* mass", url: "https://arxiv.org/abs/2004.07187", used: "§15" },
      { title: "GW150914: observation of gravitational waves from a binary black hole merger", by: "LIGO & Virgo Collaborations (2016), PRL 116, 061102", note: "First direct detection; 36 + 29 M☉ → 62 M☉ remnant", url: "https://arxiv.org/abs/1602.03837", used: "§11, §15" },
      { title: "GW190521: a binary black hole merger with total mass 142 M☉", by: "LIGO & Virgo Collaborations (2020), PRD 102, 063026", note: "An intermediate-mass-ratio merger", url: "https://arxiv.org/abs/2009.01075", used: "§15" },
      { title: "Cygnus X-1 contains a 21-solar-mass black hole", by: "Miller-Jones et al. (2021), Science 371, 1046", note: "Distance & mass from radio parallax", url: "https://arxiv.org/abs/2106.11316", used: "§10, §15" },
      { title: "Black hole explosions?", by: "Hawking, S. W. (1974), Nature 248, 30", note: "Hawking radiation — theoretical prediction", url: "https://doi.org/10.1038/248030a0", used: "§16" },
      { title: "Über das Gravitationsfeld eines Massenpunktes nach der Einsteinschen Theorie", by: "Schwarzschild, K. (1916), Sitzungsber. Preuss. Akad. Wiss.", note: "The exact exterior solution: event horizon at r = 2GM/c²", url: "https://doi.org/10.1007/BF01627739", used: "§10, §17" },
      { title: "Gravitational field of a rotating mass (Kerr metric)", by: "Kerr, R. P. (1963), Phys. Rev. Lett. 11, 237", note: "Spinning black holes; frame dragging and the ISCO", url: "https://doi.org/10.1103/PhysRevLett.11.237", used: "§12" },
      { title: "What does a black hole look like?", by: "Bardeen, J. M. (1973), in Black Holes (Cambre lectures)", note: "The shadow radius √27 GM/c²", url: "https://ui.adsabs.harvard.edu/abs/1973bhth.book.....B/abstract", used: "§12, §13" },
      { title: "Black Holes: The Reith Lectures (2016)", by: "Hawking, S. W. · BBC / Cambridge", note: "Accessible overviews of horizons, evaporation and information", url: "https://www.bbc.co.uk/programmes/b07qm4jn", used: "§14, §16" },
      { title: "NASA — Black Holes", by: "NASA Science", note: "Mission and mission-related explainers", url: "https://science.nasa.gov/universe/black-holes/", used: "§10–16" },
    ],
  },
  {
    name: "Space agencies & surveys",
    blurb: "Primary mission and survey portals.",
    items: [
      { title: "LAMBDA — Legacy Archive for Microwave Background Data Analysis", by: "NASA / GSFC", note: "WMAP, Planck and other CMB data products", url: "https://lambda.gsfc.nasa.gov/", used: "CMB, Cold Spot" },
      { title: "Wilkinson Microwave Anisotropy Probe (WMAP)", by: "NASA", note: "First all-sky CMB survey in which the Cold Spot was identified", url: "https://map.gsfc.nasa.gov/", used: "CMB" },
      { title: "What is dark energy?", by: "NASA Science", note: "Overview of accelerating expansion and dark energy", url: "https://science.nasa.gov/astrophysics/focus-areas/what-is-dark-energy/", used: "§07, §13" },
      { title: "Planck mission", by: "ESA", note: "Cosmological parameters used for ΛCDM curves", url: "https://www.esa.int/Science_Exploration/Space_Science/Planck", used: "§06, §07, §13" },
      { title: "Euclid mission", by: "ESA", note: "Mapping the dark Universe, including cosmic voids", url: "https://www.esa.int/Science_Exploration/Space_Science/Euclid", used: "§13" },
      { title: "Sloan Digital Sky Survey (SDSS)", by: "SDSS Collaboration", note: "Largest redshift maps; source of void catalogues", url: "https://www.sdss.org/", used: "§02, §04, §12" },
      { title: "Dark Energy Spectroscopic Instrument (DESI)", by: "DESI Collaboration / LBNL", note: "BAO and large-scale structure; void catalogues", url: "https://www.desi.lbl.gov/", used: "§13" },
      { title: "2dF Galaxy Redshift Survey", by: "2dFGRS Team", note: "~220,000 galaxy redshifts revealing the cosmic web", url: "http://www.2dfgrs.net/", used: "§02" },
      { title: "The Millennium Simulation Project", by: "Max Planck Institute for Astrophysics", note: "10-billion-particle ΛCDM structure-formation run", url: "https://wwwmpa.mpa-garching.mpg.de/galform/virgo/millennium/", used: "§04" },
    ],
  },
  {
    name: "Voids, the cosmic web & structure formation",
    blurb: "Peer-reviewed foundations.",
    items: [
      { title: "A million cubic megaparsec void in Boötes?", by: "Kirshner, Oemler, Schechter & Shectman (1981), ApJ 248, L57", note: "Discovery of the Boötes Void", url: "https://ui.adsabs.harvard.edu/abs/1981ApJ...248L..57K/abstract", used: "§08" },
      { title: "A slice of the Universe", by: "de Lapparent, Geller & Huchra (1986), ApJ 302, L1", note: "CfA redshift slice showing voids and walls", url: "https://ui.adsabs.harvard.edu/abs/1986ApJ...302L...1D/abstract", used: "§04" },
      { title: "Cosmic voids: structure, dynamics and galaxies", by: "van de Weygaert & Platen (2011), IJMPS", note: "Comprehensive review", url: "https://arxiv.org/abs/0912.2997", used: "§03, §05" },
      { title: "Cosmic voids in Sloan Digital Sky Survey Data Release 7", by: "Pan, Sutter, Wandelt et al. (2012), MNRAS 421, 926", note: "Void catalogue and volume fraction", url: "https://arxiv.org/abs/1103.4156", used: "§02, §03" },
      { title: "Universal density profile for cosmic voids", by: "Hamaus, Sutter & Wandelt (2014), PRL 112, 251302", note: "Functional form used in §08", url: "https://arxiv.org/abs/1403.5499", used: "§08" },
      { title: "Evolution of the cosmic web", by: "Cautun, van de Weygaert, Jones & Frenk (2014), MNRAS 441, 2923", note: "Mass and volume fractions of nodes, filaments, walls and voids", url: "https://arxiv.org/abs/1401.7866", used: "§04" },
      { title: "The Millennium Simulation / Simulating the joint evolution of quasars, galaxies and their large-scale distribution", by: "Springel et al. (2005), Nature 435, 629", note: "Cosmic-web simulation", url: "https://arxiv.org/abs/astro-ph/0504097", used: "§04" },
      { title: "Cosmic voids: a novel probe to shed light on our Universe", by: "Pisani et al. (2019), Astro2020 white paper", note: "Voids as cosmological probes", url: "https://arxiv.org/abs/1903.05161", used: "§13" },
      { title: "The Laniakea supercluster of galaxies", by: "Tully, Courtois, Hoffman & Pomarède (2014), Nature 513, 71", note: "Supercluster defined by galaxy flows", url: "https://arxiv.org/abs/1409.0880", used: "§08, §14" },
      { title: "The Sloan Great Wall", by: "Gott et al. (2005), ApJ 624, 463", note: "A map of the Universe: ~1.4 billion ly wall", url: "https://arxiv.org/abs/astro-ph/0310571", used: "§14" },
      { title: "A new giant structure: Hercules–Corona Borealis Great Wall", by: "Horváth et al. (2014), A&A 561, L12", note: "Claimed ~10 Gly structure; significance disputed", url: "https://arxiv.org/abs/1401.0533", used: "§14" },
      { title: "Cosmological parameters from the number of galaxies", by: "Conselice et al. (2016), ApJ 830, 83", note: "Galaxy-count estimates for the observable Universe", url: "https://arxiv.org/abs/1607.03909", used: "§02" },
      { title: "On the formation of protogalaxies in the hot-universe theory (Zel'dovich approximation)", by: "Zel'dovich (1970), A&A 5, 84", note: "Model behind the illustrative simulations", url: "https://ui.adsabs.harvard.edu/abs/1970A%26A.....5...84Z/abstract", used: "All simulations" },
    ],
  },
  {
    name: "Dark matter & dark energy",
    blurb: "Evidence for the invisible architecture.",
    items: [
      { title: "Rotation of the Andromeda Nebula / rotation curves", by: "Rubin, Ford & Thonnard (1980), ApJ 238, 471", note: "Flat rotation curves", url: "https://ui.adsabs.harvard.edu/abs/1980ApJ...238..471R/abstract", used: "§06" },
      { title: "A direct empirical proof of the existence of dark matter", by: "Clowe et al. (2006), ApJL 648, L109", note: "Bullet Cluster", url: "https://arxiv.org/abs/astro-ph/0608407", used: "§06" },
      { title: "Planck 2018 results. VI. Cosmological parameters", by: "Aghanim et al. (2020), A&A 641, A6", note: "H₀, Ω_m, Ω_Λ, S₈ used throughout", url: "https://arxiv.org/abs/1807.06209", used: "§07, §10, §13" },
      { title: "DESI 2024 VI: Cosmological constraints from BAO", by: "DESI Collaboration, Adame et al. (2024)", note: "Hints of evolving dark energy", url: "https://arxiv.org/abs/2404.03002", used: "§13" },
    ],
  },
  {
    name: "Supervoids, the Cold Spot & the Hubble tension",
    blurb: "Where the science is still open.",
    items: [
      { title: "Detection of a supervoid aligned with the CMB Cold Spot", by: "Szapudi et al. (2015), MNRAS 450, 288", note: "R = 220 ± 50 h⁻¹ Mpc, z = 0.22 ± 0.03", url: "https://arxiv.org/abs/1405.1566", used: "§09, §14" },
      { title: "The DES view of the Eridanus supervoid and the CMB Cold Spot", by: "Kovács et al. (2022), MNRAS 510, 216", note: "ISW explains ≈10–20% in ΛCDM", url: "https://arxiv.org/abs/2112.07699", used: "§09" },
      { title: "Evidence against a supervoid causing the CMB Cold Spot", by: "Mackenzie et al. (2017), MNRAS 470, 2328", note: "Counter-evidence", url: "https://arxiv.org/abs/1704.03814", used: "§09" },
      { title: "Detection of non-Gaussianity in WMAP 1-year data using spherical wavelets", by: "Vielva et al. (2004), ApJ 609, 22", note: "First identification of the Cold Spot", url: "https://arxiv.org/abs/astro-ph/0310273", used: "§09" },
      { title: "Evidence for a ~300 Mpc scale under-density in the local galaxy distribution", by: "Keenan, Barger & Cowie (2013), ApJ 775, 62", note: "The KBC Void", url: "https://arxiv.org/abs/1304.2884", used: "§10, §14" },
      { title: "A comprehensive measurement of the local value of the Hubble constant (SH0ES)", by: "Riess et al. (2022), ApJL 934, L7", note: "H₀ = 73.04 ± 1.04", url: "https://arxiv.org/abs/2112.04510", used: "§10, §13" },
      { title: "H0LiCOW XIII: A 2.4% measurement of H₀ from lensed quasars", by: "Wong et al. (2020), MNRAS 498, 1420", note: "H₀ = 73.3 +1.7/−1.8", url: "https://arxiv.org/abs/1907.04869", used: "§10" },
      { title: "The local perspective on the Hubble tension: local structure does not impact measurement of H₀", by: "Kenworthy, Scolnic & Riess (2019), ApJ 875, 145", note: "Counter-evidence to void solutions", url: "https://arxiv.org/abs/1901.08681", used: "§10" },
      { title: "The KBC void and Hubble tension contradict ΛCDM on a Gpc scale", by: "Haslbauer, Banik & Kroupa (2020), MNRAS 499, 2845", note: "Opposing view", url: "https://arxiv.org/abs/2009.11292", used: "§10" },
      { title: "Sample variance in the local measurements of the Hubble constant", by: "Wu & Huterer (2017), MNRAS 471, 4946", note: "Cosmic variance estimates", url: "https://arxiv.org/abs/1706.09723", used: "§10" },
      { title: "KiDS-1000 cosmology: 3×2pt", by: "Heymans et al. (2021), A&A 646, A140", note: "S₈ = 0.766 +0.020/−0.014", url: "https://arxiv.org/abs/2007.15632", used: "§13" },
      { title: "DES Year 3 results: cosmological constraints from galaxy clustering and weak lensing", by: "Abbott et al. (2022), PRD 105, 023520", note: "S₈ = 0.776 ± 0.017", url: "https://arxiv.org/abs/2105.13549", used: "§13" },
    ],
  },
  {
    name: "Galaxies in different environments",
    blurb: "How voids shape galaxy evolution.",
    items: [
      { title: "Galaxy morphology in rich clusters: implications for the formation and evolution of galaxies", by: "Dressler (1980), ApJ 236, 351", note: "Morphology–density relation", url: "https://ui.adsabs.harvard.edu/abs/1980ApJ...236..351D/abstract", used: "§12" },
      { title: "Photometric properties of void galaxies in the SDSS", by: "Rojas et al. (2004), ApJ 617, 50", note: "Void galaxies are bluer and more star-forming", url: "https://arxiv.org/abs/astro-ph/0307296", used: "§12" },
      { title: "The Void Galaxy Survey: optical properties and H I content", by: "Kreckel et al. (2012), AJ 144, 16", note: "Gas-rich, blue void galaxies", url: "https://arxiv.org/abs/1204.5186", used: "§12" },
    ],
  },
];
