/* DPJ Group – sample content (design stage). Placeholder copy marked [to confirm] until DPJ fills the requirement form.
   In production this comes from the CMS (Projects, Careers, Blog, News & CSR, Home hero). */
const DPJ = {
  contact: {
    address: "No. 00, Head Office Road, Colombo, Sri Lanka",
    phone: "+94 11 000 0000",
    phone2: "+94 77 000 0000",
    emails: {
      general: "info@dpjgroup.lk",
      investments: "investments@dpjgroup.lk",
      partnerships: "partnerships@dpjgroup.lk",
      careers: "careers@dpjgroup.lk"
    },
    whatsapp: "94770000000",
    map: "Colombo, Sri Lanka" /* head office pin [to confirm] */
  },

  /* Subsidiary pages: final copy from "DPJ Website Content" (Karalliyadda One, Dec 2026).
     figures: [number, suffix, label] count up; [text, null, label] shows the text as it is (years).
     Still to confirm with DPJ: BG-39 diameter (2,300 mm vs 3,000 mm in 2017 press), which transport
     services and cranes still run, Borella/Maligawatta pumping stations, GB Industrial figures and logo. */
  subsidiaries: [
    { slug: "construction", name: "DPJ Construction", short: "Construction", icon: "building", tone: "ink",
      title: "Building & Civil Construction Company Sri Lanka | DPJ",
      description: "D.P.J. Construction, a CIDA C4 building contractor in Colombo. Buildings, pumping stations, sub-structures and civil works, backed by the DPJ Group.",
      line: "Buildings and civil works for public and private clients.",
      tagline: "CIDA-registered building and civil engineering contractor in Colombo, Sri Lanka.",
      heroPhoto: "Construction team on a building site · hero photo",
      lead: "D.P.J. Construction (Pvt) Ltd is the construction arm of the DP Jayasinghe Group of Companies. We are registered with the Construction Industry Development Authority (CIDA) under No. C-17312, at Grade C4 in the Building specialty.",
      para: "We use the Group's own plant and our own qualified engineers. On larger projects we work with DPJ Piling, DPJ Steel Engineering and DPJ Tours & Transport, so foundations, steel frame, cranes and the building itself can sit under one contract.",
      strip: "CIDA Reg. No. C-17312 · Grade C4 · Specialty: Building",
      services: [["building","Building construction","Commercial, residential and institutional buildings, built to specification and on programme."],["road","Civil & infrastructure works","Pumping stations, ancillary buildings and civil works for water and wastewater projects."],["layers","Sub-structure works","Foundations, capping beams and piers, delivered with DPJ Piling."],["home","Finishing & extensions","Roof-top finishing, floor extensions and refurbishment of existing buildings."],["hardhat","Design & build","Our own engineers can design and construct, from concept to handover."],["ruler","Project management","Planning, quantity surveying, QA/QC and site supervision by chartered engineers."]],
      figures: [["60","+","Years of DPJ Group experience"],["4","","100-ton mobile cranes in our plant fleet"],["328"," Mn","LKR value of our largest contract (Kalinga Mawatha Pumping Station)"],["4","","Pumping station projects for Colombo's sewer network"]] },
    { slug: "piling", name: "DPJ Piling", short: "Piling", icon: "piling", tone: "steel",
      title: "Piling Contractor Sri Lanka | Bored & Secant Piles | DPJ",
      description: "DPJ Piling: bored cast in situ piles, secant and contiguous pile walls, load testing and pile design. 11 BAUER rigs, including South Asia's largest.",
      line: "Deep foundations for expressways, towers and ports.",
      tagline: "Specialist piling contractor in Sri Lanka, running 11 BAUER rigs, including the largest BAUER drilling rig in South Asia.",
      heroPhoto: "BAUER BG-39 piling rig drilling · hero photo",
      lead: "D P Jayasinghe Piling Co. (Pvt) Ltd is one of Sri Lanka's leading specialist foundation engineering companies, CIDA registered at grade GP-B1.",
      para: "Our team of more than 200 people includes civil, geotechnical, structural and mechanical engineers, specialist operators, safety officers and mechanics. We take on foundations others consider too difficult, built for design lives of up to 100 years. On larger jobs we work with the other DPJ companies, so foundations, steel, cranes and the building itself can sit under one contract.",
      strip: "CIDA Registration: GP-B1 · Established 2013",
      services: [["piling","Bored cast in situ piles","Large-diameter piles for buildings, bridges and expressways, in soil and rock."],["shield","Secant pile walls","Watertight shoring for basements, pumping stations and deep excavations."],["layers","Contiguous pile walls","Earth-retaining walls for basements on tight urban sites."],["drill","Pile hacking","Cutting piles to level and preparing pile heads for capping."],["gauge","Maintained load testing","Load tests that confirm pile capacity before construction continues."],["ruler","Pile & secant wall design","In-house design of bored pile foundations and secant pile walls for each site's loads and soil."]],
      figures: [["200","+","Engineers, operators and specialists"],["11","","BAUER piling rigs"],["2300"," mm","Maximum drilling diameter"],["555","","Piles for the Colombo West International Container Terminal"]] },
    { slug: "transport", name: "DPJ Transport", short: "Transport", icon: "truck", tone: "terra",
      title: "Crane Hire & Heavy Machinery Sri Lanka | DPJ Transport",
      description: "Mobile crane hire up to 250 tons, heavy machinery hire, container haulage and a container yard near Colombo Port. DPJ's founding company since 1960.",
      line: "Cranes, heavy machinery and haulage for Sri Lankan contractors.",
      tagline: "Mobile cranes, heavy machinery and container haulage for Sri Lanka's construction industry.",
      heroPhoto: "DPJ mobile crane lifting on site · hero photo",
      lead: "D.P. Jayasinghe Tours & Transport Co. (Pvt) Ltd is where the DPJ Group began, in 1960. Today it supplies mobile cranes, heavy machinery and haulage to construction firms across Sri Lanka.",
      para: "We own and maintain our cranes, earth-moving machines and long vehicles. We run a container yard beside the Colombo Port, and the same fleet supports DPJ Piling, DPJ Construction and DPJ Steel Engineering on their projects.",
      strip: "Founded 1960 · Container yard, Orugodawatta · Clearing and forwarding",
      services: [["crane","Mobile crane hire","Hydraulic telescopic cranes from 80 to 250 tons, with experienced operators."],["hardhat","Heavy machinery hire","Earth-moving, road-building and building-construction plant for contractors."],["truck","Container & heavy haulage","Long vehicles and prime movers for containers and heavy loads."],["package","Container yard","A 4-acre yard in Orugodawatta for stacking containers and trailers."],["route","Clearing & forwarding","Freight handling, clearing, forwarding, packing and shipping."]],
      figures: [["1960",null,"Year DPJ Transport began"],["250"," t","Lifting capacity of our largest mobile crane"],["5","","Hydraulic telescopic mobile cranes"],["4"," acres","Container yard near the Colombo Port"]],
      cranes: [["DEMAG AC 205","80 tons, 55 m boom"],["GROVE 1110","100 tons, 50 m boom"],["Liebherr LTM 1120","150 tons, 55 m boom"],["Liebherr LTM 1160","200 tons, 65 m boom"],["DEMAG AC 615","250 tons, 55 m boom"]] },
    { slug: "steel", name: "DPJ Steel", short: "Steel", icon: "beam", tone: "sand",
      title: "Pre-Engineered Steel Buildings Sri Lanka | DPJ Steel",
      description: "DPJ Steel Engineering, local agent of GB Industrial Vietnam: design, fabrication and erection of pre-engineered steel warehouses and factories.",
      line: "Pre-engineered steel buildings, from design to erection.",
      tagline: "Pre-engineered steel buildings for Sri Lanka, made by GB Industrial in Vietnam and erected by DPJ.",
      heroPhoto: "Steel warehouse frame under erection · hero photo",
      lead: "DP Jayasinghe Steel Engineering (Pvt) Ltd was established in 2026 as the steel arm of the DP Jayasinghe Group, which has worked in Sri Lankan industry since 1960. We are the local agent of GB Industrial Steel JSC, Vietnam.",
      para: "GB Industrial engineers and fabricates each building in its own factory. In Sri Lanka, DPJ coordinates the project, builds the foundations and erects the steel with the Group's own cranes. Civil, piling and MEP works can sit under the same contract.",
      strip: "Established 2026 · Local agent of GB Industrial, Vietnam · Turnkey PEB solutions",
      services: [["factory","Pre-engineered buildings","Factories, warehouses and logistics buildings, designed and supplied as a complete system."],["ruler","Design & engineering","Structural analysis, detailing and shop drawings to international standards, by GB Industrial."],["beam","Steel fabrication","Built-up columns, rafters, purlins and girts from automatic CNC lines, shot-blasted and painted."],["layers","Roofing & cladding","Kliplock, Seamlock and insulated roof and wall panels, with trims and gutters."],["crane","Steel erection","Crane-assisted erection, alignment and bolting, using the DPJ Group's heavy machinery."],["hardhat","Turnkey delivery","Civil, foundation, piling and MEP works coordinated with the steel, up to handover."]],
      figures: [["30000"," m²","GB Industrial factory floor area"],["2000"," t","Steel fabrication capacity a month"],["100"," m","Clear-span frames without internal columns"],["9","","Quality-checked production stages"]],
      partner: {
        paras: ["GB Industrial Steel Joint Stock Company is a Vietnamese manufacturer of pre-engineered steel buildings and steel structures, with nearly 20 years in steel and industrial construction. It provides consulting, design, fabrication and installation, and names Sri Lanka among its international markets.", "Its factories in Dong Nai Province and Ho Chi Minh City cover 30,000 m² and produce up to 2,000 tons of steel a month, using materials certified to ASTM, JIS and BS standards."],
        gb: ["PEB design and engineering", "Structural analysis and detailing", "Steel fabrication", "Quality control", "Shop drawings"],
        dpj: ["Client consultation", "Civil, foundation and piling works", "MEP works", "Steel erection", "Project management and after-sales support"]
      } }
  ],

  projects: [
    { slug: "kurunegala-interchange", title: "Kurunegala Expressway Interchange", sub: "construction", client: "Road Development Authority", location: "Kurunegala", year: 2025, status: "Completed", tone: "ink", featured: true },
    { slug: "colombo-port-city-piling", title: "Port City Mixed-Use Tower Foundations", sub: "piling", client: "Private developer", location: "Colombo 01", year: 2026, status: "Ongoing", tone: "steel", featured: true },
    { slug: "hambantota-warehouse", title: "Hambantota Logistics Warehouse", sub: "steel", client: "Logistics operator", location: "Hambantota", year: 2024, status: "Completed", tone: "sand", featured: true },
    { slug: "central-highway-haulage", title: "Central Expressway Plant Haulage", sub: "transport", client: "Main contractor", location: "Kandy to Kurunegala", year: 2025, status: "Ongoing", tone: "terra", featured: true },
    { slug: "galle-hospital-wing", title: "Galle Teaching Hospital New Wing", sub: "construction", client: "Ministry of Health", location: "Galle", year: 2023, status: "Completed", tone: "yellow", featured: true },
    { slug: "kelani-bridge-piles", title: "Kelani River Bridge Bored Piles", sub: "piling", client: "Road Development Authority", location: "Colombo", year: 2024, status: "Completed", tone: "ink", featured: true },
    { slug: "kandy-office", title: "Kandy Corporate Office Complex", sub: "construction", client: "Private client", location: "Kandy", year: 2026, status: "Ongoing", tone: "steel" },
    { slug: "biyagama-factory", title: "Biyagama Factory Steel Frame", sub: "steel", client: "Manufacturing company", location: "Biyagama", year: 2025, status: "Completed", tone: "terra" },
    { slug: "trinco-port-transport", title: "Trincomalee Port Equipment Transport", sub: "transport", client: "Ports Authority", location: "Trincomalee", year: 2023, status: "Completed", tone: "sand" }
  ],

  posts: [
    { slug: "fifty-years", type: "blog", topic: "Company", title: "Five decades of building: what we have learned", date: "2026-11-12", tone: "ink",
      text: "From a single lorry and a small crew to four specialist companies, here is what three generations of the family have learned about running a contracting business." },
    { slug: "piling-monsoon", type: "blog", topic: "Engineering", title: "How we keep piling on schedule through the monsoon", date: "2026-10-28", tone: "steel",
      text: "Heavy rain changes ground conditions overnight. Our piling teams plan for it with dewatering, casing and daily soil checks so that foundations stay safe and programmes stay on track." },
    { slug: "steel-pre-engineered", type: "blog", topic: "Steel", title: "Why pre-engineered steel buildings save months", date: "2026-10-02", tone: "sand",
      text: "Fabricating frames in our yard while the site is prepared lets warehouses and factories rise in weeks instead of months, with tighter tolerances and less waste on site." },
    { slug: "school-csr", type: "news", topic: "CSR", title: "DPJ rebuilds rural school classrooms in Kurunegala", date: "2026-11-05", tone: "yellow",
      text: "Our teams volunteered weekends and materials to rebuild three classrooms and a library for a rural school, used by more than 300 students." },
    { slug: "fleet-expansion", type: "news", topic: "News", title: "DPJ Transport adds 20 new heavy vehicles to its fleet", date: "2026-10-18", tone: "terra",
      text: "The new low-bed trailers and tippers increase our capacity for expressway and port projects and bring the fleet up to modern safety and emissions standards." },
    { slug: "tree-planting", type: "news", topic: "CSR", title: "10,000 trees planted along our project corridors", date: "2026-09-21", tone: "steel",
      text: "Staff, their families and local residents planted native trees along roads and sites we have built." }
  ],

  jobs: [
    { title: "Civil Site Engineer", sub: "construction", type: "Full-time", location: "Kurunegala", date: "2026-11-15", closing: "2026-12-15",
      text: "Supervise day-to-day site work, check quality against drawings, coordinate subcontractors and report progress to the project manager. BSc in Civil Engineering and 2+ years of site experience required." },
    { title: "Piling Rig Operator", sub: "piling", type: "Full-time", location: "Colombo", date: "2026-11-10", closing: "2026-12-10",
      text: "Operate and maintain bored piling rigs safely on project sites. Valid heavy-machinery licence and at least 3 years' experience on piling rigs required." },
    { title: "Fleet Coordinator", sub: "transport", type: "Full-time", location: "Head office", date: "2026-11-02", closing: "2026-12-02",
      text: "Plan daily dispatch, track vehicles, schedule maintenance and keep drivers and sites informed. Logistics experience and strong communication skills required." }
  ],

  directors: {
    general: [
      ["Chairman", "Founder's family, 2nd generation", "BSc (Eng), CEng, MIESL"],
      ["Managing Director", "Group strategy & operations", "MBA, BSc (QS)"],
      ["Finance Director", "Finance, audit & investments", "FCA, ACMA"],
      ["Business Development Director", "Partnerships & growth", "MSc, BSc (Eng)"]
    ],
    construction: [["Director, DPJ Construction", "", "BSc (Eng), CEng"], ["General Manager, Projects", "", "MSc (Civil)"], ["Head of Design", "", "BSc (Arch)"]],
    piling: [["Director, DPJ Piling", "", "BSc (Eng), MIESL"], ["Chief Geotechnical Engineer", "", "MEng (Geotech)"], ["Operations Manager", "", ""]],
    transport: [["Director, DPJ Transport", "", "MBA"], ["Fleet Manager", "", ""], ["Head of Safety", "", "NEBOSH IGC"]],
    steel: [["Director, DPJ Steel", "", "BSc (Eng)"], ["Fabrication Manager", "", "Certified Welding Inspector"], ["Head of Estimation", "", "BSc (QS)"]]
  }
};

export default DPJ;
export const subOf = slug => DPJ.subsidiaries.find(s => s.slug === slug);
