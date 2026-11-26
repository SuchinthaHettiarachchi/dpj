/* =========================================================
   DPJ Group – sample content (design stage)
   Everything here is realistic placeholder copy marked
   [to confirm] until DPJ's requirement form is filled.
   In production this comes from the CMS (Projects, Careers,
   Blog, News & CSR, Home hero).
   ========================================================= */
window.DPJ = {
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

  subsidiaries: [
    { slug: "construction", name: "DPJ Construction", short: "Construction", icon: "building", tone: "ink",
      line: "Buildings, roads and bridges, from design to handover.",
      tagline: "Roads, bridges and buildings across Sri Lanka.",
      services: [["building","Commercial buildings","Offices, retail and mixed-use developments."],["road","Roads & bridges","Highways, interchanges and rural access roads."],["home","Residential","Apartments and housing schemes."],["factory","Industrial","Warehouses, plants and logistics hubs."],["hardhat","Design & build","Single-point delivery from concept to handover."],["ruler","Project management","Planning, cost control and site supervision."]],
      figures: [["45","+","Years building"],["320","+","Projects delivered"],["600","+","Site workforce"],["9","","Provinces covered"]] },
    { slug: "piling", name: "DPJ Piling", short: "Piling", icon: "piling", tone: "steel",
      line: "Deep foundations for bridges, towers and industrial sites.",
      tagline: "Bored, driven and sheet piling, with our own rigs and test equipment.",
      services: [["piling","Bored cast-in-situ piles","Large-diameter piles for heavy structures."],["layers","Driven piles","Precast and steel piles for fast installation."],["shield","Sheet piling","Retaining walls and excavation support."],["gauge","Pile load testing","Static and dynamic testing with reports."],["drill","Soil investigation","Boreholes and geotechnical reporting."],["anchor","Ground anchors","Slope stabilisation and anchoring."]],
      figures: [["30","+","Years of piling"],["12000","+","Piles installed"],["18","","Piling rigs"],["60","m","Max pile depth"]] },
    { slug: "transport", name: "DPJ Transport", short: "Transport", icon: "truck", tone: "terra",
      line: "Heavy haulage and logistics for construction and industry.",
      tagline: "Plant, machinery and materials, delivered to site.",
      services: [["truck","Heavy haulage","Low-bed transport for plant and machinery."],["package","Material logistics","Aggregate, sand and cement delivery."],["crane","Crane hire","Mobile cranes with certified operators."],["route","Fleet management","GPS-tracked fleet and route planning."],["clock","24/7 dispatch","Round-the-clock scheduling for sites."],["shield","Safety & compliance","Trained drivers and maintained vehicles."]],
      figures: [["35","+","Years on the road"],["150","+","Vehicles in fleet"],["24","/7","Dispatch"],["1","M+","Km a year"]] },
    { slug: "steel", name: "DPJ Steel", short: "Steel", icon: "beam", tone: "sand",
      line: "Structural steel fabrication, supply and erection.",
      tagline: "Structural steel fabricated in our own yard and erected on site.",
      services: [["beam","Structural fabrication","Beams, columns, trusses and frames."],["factory","Pre-engineered buildings","Warehouses and factory buildings."],["layers","Rebar supply","Cut-and-bend reinforcement to schedule."],["hardhat","Erection","On-site steel erection and bolting."],["spark","Welding & finishing","Certified welding and protective coatings."],["ruler","Shop drawings","Detailing and connection design."]],
      figures: [["25","+","Years in steel"],["40","k t","Steel fabricated"],["8000","m²","Fabrication yard"],["200","+","Structures erected"]] }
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
