/* DPJ Group – sample content (design stage). Placeholder copy marked [to confirm] until DPJ fills the requirement form.
   In production this comes from the CMS (Projects, Careers, Blog, News & CSR, Home hero). */
const DPJ = {
  /* Address and hotlines from DPJ's "Website Text Content" form (R1, Dec 2026). Emails and WhatsApp still to confirm. */
  contact: {
    address: "7th Floor, DPJ Tower, No. 717 Baseline Road, Colombo 09, Sri Lanka",
    addressShort: "DPJ Tower, 717 Baseline Road, Colombo 09",
    phone: "+94 11 2 698 615",
    phone2: "+94 11 2 692 894",
    emails: {
      general: "info@dpjgroup.lk",
      investments: "investments@dpjgroup.lk",
      partnerships: "partnerships@dpjgroup.lk",
      careers: "careers@dpjgroup.lk"
    },
    whatsapp: "94770000000",
    map: "DPJ Tower, 717 Baseline Road, Colombo 09, Sri Lanka"
  },

  /* Subsidiary pages: lead and paras from DPJ's "Website Text Content" form (R1, Dec 2026); hero, services
     and figures from "DPJ Website Content" (Karalliyadda One, Dec 2026).
     figures: [number, suffix, label] count up; [text, null, label] shows the text as it is (years).
     Still to confirm with DPJ: BG-39 diameter (2,300 mm vs 3,000 mm in 2017 press), which transport
     services and cranes still run, Borella/Maligawatta pumping stations, GB Industrial figures and logo. */
  subsidiaries: [
    { slug: "construction", groupName: "DPJ Construction", name: "DPJ Construction", short: "Construction", icon: "building", tone: "ink",
      title: "Most Trusted Construction Company Sri Lanka | DPJ Construction",
      description: "One of Sri Lanka's most respected project management companies, with 60+ years behind us. CIDA C4 building and civil contractor in Colombo. Enquire now.",
      heroEyebrow: "D.P.J. Construction · 60+ years of experience",
      heroTitle: "Respected building and civil contractor in Sri Lanka",
      heroLead: "One of Sri Lanka's most respected project management companies. CIDA C4 contractor in Colombo delivering buildings, pumping stations and sub-structures.",
      line: "Buildings and civil works for public and private clients.",
      tagline: "CIDA-registered building and civil engineering contractor in Colombo, Sri Lanka.",
      heroPhoto: "Construction team on a building site · hero photo",
      lead: "D.P.J. Construction (Pvt) Ltd provides complete construction solutions, taking projects from planning, design, engineering and cost estimation through procurement, construction, testing and commissioning to final handover. One team is responsible from start to finish.",
      paras: ["Our experienced engineers, technical staff and skilled workforce build residential, commercial, industrial and institutional buildings, structural works, foundations, groundworks, infrastructure, renovations and refurbishments.", "Beyond civil and structural work, we carry out Mechanical, Electrical and Plumbing (MEP) services: electrical installations, plumbing and sanitary systems, air-conditioning and ventilation, fire protection and other building services.", "Our aim is reliable, cost-effective construction that meets each client's requirements, delivered safely, to quality and on time."],
      strip: "CIDA Reg. No. C-17312 · Grade C4 · Specialty: Building",
      services: [["building","Building construction","Commercial, residential and institutional buildings, built to specification and on programme."],["road","Civil & infrastructure works","Pumping stations, ancillary buildings and civil works for water and wastewater projects."],["layers","Sub-structure works","Foundations, capping beams and piers, delivered with DPJ Piling."],["home","Finishing & extensions","Roof-top finishing, floor extensions and refurbishment of existing buildings."],["hardhat","Turnkey design & build","Planning, design, procurement, construction, testing and commissioning, through to handover."],["bolt","MEP services","Electrical, plumbing and sanitary, air-conditioning and ventilation, and fire protection systems."],["ruler","Project management","Planning, quantity surveying, QA/QC and site supervision by chartered engineers."]],
      figures: [["60","+","Years of DPJ Group experience"],["4","","100-ton mobile cranes in our plant fleet"],["328"," Mn","LKR value of our largest contract (Kalinga Mawatha Pumping Station)"],["4","","Pumping station projects for Colombo's sewer network"]] },
    { slug: "piling", groupName: "DPJ Piling", name: "DPJ Piling", short: "Piling", icon: "piling", tone: "steel",
      /* the review's description was the Steel one (copy slip): this one is written from the Piling facts, to confirm */
      title: "Sri Lanka's Leading Piling Contractor | South Asia's Largest BAUER Rig",
      description: "Bored piles, secant pile walls and load testing across Sri Lanka, with 11 BAUER rigs including South Asia's largest. 200+ engineers and operators. Get a quote.",
      heroEyebrow: "DPJ Piling · Home of South Asia's largest BAUER drilling rig",
      heroTitle: "One of Sri Lanka's leading piling contractors",
      heroLead: "One of Sri Lanka's premier specialist foundation engineering companies, with 11 BAUER rigs and 200+ engineers, operators and specialists.",
      line: "Deep foundations for expressways, towers and ports.",
      tagline: "Specialist piling contractor in Sri Lanka, running 11 BAUER rigs, including the largest BAUER drilling rig in South Asia.",
      heroPhoto: "BAUER BG-39 piling rig drilling · hero photo",
      whoPhoto: { url: "/assets/img/photos/piling-rig.jpg", width: 1140, alt: "DPJ Piling BAUER rig on a Colombo pumping station site" },
      lead: "D.P. Jayasinghe Piling Co. (Pvt) Ltd is one of Sri Lanka's leading specialist foundation engineering companies, known for its technical expertise, quality workmanship and ability to take on complex projects.",
      paras: ["Our workforce of over 200 includes qualified engineers, technical specialists, equipment operators and experienced support staff. We keep investing in technology, training and our people, and that is what lets us keep standards high and build lasting relationships with clients.", "We design and build foundations for buildings, roads, expressways and shoring projects across Sri Lanka, including piling for the Southern and Central Expressways, high-rise and low-rise buildings and complex shoring systems. With modern European-built piling rigs, we tailor each foundation to the soil and the project."],
      strip: "CIDA Registration: GP-B1 · Established 2013",
      services: [["piling","Bored cast in situ piles","Large-diameter piles for buildings, bridges and expressways, in soil and rock."],["shield","Secant pile walls","Watertight shoring for basements, pumping stations and deep excavations."],["layers","Contiguous pile walls","Earth-retaining walls for basements on tight urban sites."],["drill","Pile hacking","Cutting piles to level and preparing pile heads for capping."],["gauge","Maintained load testing","Load tests that confirm pile capacity before construction continues."],["ruler","Pile & secant wall design","In-house design of bored pile foundations and secant pile walls for each site's loads and soil."]],
      figures: [["200","+","Engineers, operators and specialists"],["11","","BAUER piling rigs"],["2300"," mm","Maximum drilling diameter"],["555","","Piles for the Colombo West International Container Terminal"]] },
    { slug: "transport", groupName: "DPJ Tours & Transport", name: "DPJ Tours & Transport", short: "Transport", icon: "truck", tone: "terra",
      title: "Crane Hire Sri Lanka | Premier Since 1960 | DPJ Transport",
      description: "Mobile cranes up to 250 tons with operators, from one of Sri Lanka's premier heavy machinery groups since 1960. Container haulage and a yard near Colombo Port.",
      heroEyebrow: "DPJ Tours & Transport · Where the DPJ Group began, 1960",
      heroTitle: "Crane hire from one of Sri Lanka's premier heavy machinery groups",
      heroLead: "Mobile cranes from 80 to 250 tons with experienced crews, plus low-bed and high-bed trailers for heavy equipment transport.",
      line: "Cranes, heavy machinery and haulage for Sri Lankan contractors.",
      tagline: "Mobile cranes, heavy machinery and container haulage for Sri Lanka's construction industry.",
      heroPhoto: "DPJ mobile crane lifting on site · hero photo",
      lead: "Established in 1960, D.P. Jayasinghe Tours & Transport Co. Ltd is the founding company of the DPJ Group. It began with a fleet of luxury passenger buses for Sri Lanka's tourism industry, and now specialises in heavy lifting, equipment handling and transport.",
      paras: ["Today we run a large fleet of mobile cranes and low-bed and high-bed trailers from our own equipment yard. Our crews are experienced in heavy lifting, precise placement, loading and transport, so complex lifts are done safely and efficiently.", "Our high-capacity cranes lift 250, 200, 100 and 80 tons, backed by smaller cranes for lighter work. Over the years we have lifted for ports, power plants, factories, bridges and expressways across Sri Lanka."],
      strip: "Founded 1960 · Container yard, Orugodawatta · Clearing and forwarding",
      services: [["crane","Mobile crane hire","Hydraulic telescopic cranes from 80 to 250 tons, with experienced operators."],["hardhat","Heavy machinery hire","Earth-moving, road-building and building-construction plant for contractors."],["truck","Heavy equipment transport","Low-bed and high-bed trailers for machinery, plant and oversized loads."],["layers","Equipment handling","Precise placement, loading and offloading of tanks, machinery and structural members."],["package","Container yard","A 4-acre yard in Orugodawatta for stacking containers and trailers."],["route","Clearing & forwarding","Freight handling, clearing, forwarding, packing and shipping."]],
      figures: [["1960",null,"Year DPJ Transport began"],["250"," t","Lifting capacity of our largest mobile crane"],["4","","High-capacity mobile cranes, 80 to 250 tons"],["4"," acres","Container yard near the Colombo Port"]],
      /* crane jobs from "Tours & Transport - Projects" (DPJ, Dec 2026): [client, job, crane used] */
      lifts: [["China Harbour Engineering Company", "Port City development project, Colombo", ""], ["Logiventures (Pvt) Ltd", "Lifting and placing an 82-ton rotary machine, Uma Oya, Wellawaya", ""], ["Interocean Logistics (Pvt) Ltd", "Lifting and placing a ship's hatch cover, Colombo Port", "250 t"], ["Gas World (Pvt) Ltd", "Lifting and placing empty liquid gas tanks", "100 t"], ["State Development & Construction Corporation", "Lifting and placing concrete beams, Uma Oya project", "250 t"], ["Lion Brewery (Ceylon) PLC", "Lifting and placing brewing tanks, Biyagama factory", "80 t"], ["Royal Ceramics Lanka PLC", "Offloading a 38-ton ball mill, Royal Porcelain factory, Horana", "100 t"], ["Dockyard General Engineering Services (Pvt) Ltd", "CEB diesel generation site, Sapugaskanda", "80 t"], ["China State Construction Engineering Corporation", "Upper Elahera Canal project, Habarana", "100 t"], ["Siam City Cement (Lanka) Ltd", "Replacing the cement kiln shell, INSEE factory, Puttalam", "200 t"], ["Seguwantivu Wind Power (Pvt) Ltd", "Wind turbine installation, Mannar", "200 t"], ["Lion Brewery (Ceylon) PLC", "Lifting and placing brewing tanks", "200 t"], ["Ceylon Petroleum Corporation", "Annual shutdown project", "200 t"], ["GAC Shipping Ltd", "Oil and gas exploration, Mannar Basin, phase I", "200 t and 250 t"], ["Hayleys Advantis", "Oil and gas exploration, phase II", "200 t and 250 t"], ["MAGA Engineering (Pvt) Ltd", "Lifting and placing beams, Kurunegala to Dambulla road", "100 t and 200 t"], ["Holcim Lanka Ltd (INSEE)", "Installing a cement mixing plant", "200 t"], ["ZPMC Lanka Company (Pvt) Ltd", "Installing gantry cranes, East Container Terminal, Colombo", "200 t"], ["China Harbour Engineering Company", "Shangri-La Hotel project, Colombo", "200 t"], ["Tantri Trailers (Pvt) Ltd", "Lifting a train engine, Peradeniya, Kandy", "200 t"]],
      cranes: [["DEMAG AC 205","80 tons, 55 m boom"],["GROVE 1110","100 tons, 50 m boom"],["Liebherr LTM 1160","200 tons, 65 m boom"],["DEMAG AC 615","250 tons, 55 m boom"]] },
    { slug: "steel", groupName: "DPJ Steel Engineering", name: "DPJ Steel Engineering", short: "Steel", icon: "beam", tone: "sand",
      title: "Pre-Engineered Steel Buildings Sri Lanka | 100 m Spans | DPJ",
      description: "Steel warehouses and factories with clear spans up to 100 m, made in a 2,000 t-a-month factory and erected by a Sri Lankan construction pioneer since 1960.",
      heroEyebrow: "DPJ Steel · Backed by a pioneer of Sri Lanka's construction industry since 1960",
      heroTitle: "Pre-engineered steel buildings with spans up to 100 m",
      heroLead: "Made by GB Industrial in a 30,000 m² factory in Vietnam with 2,000 tonnes a month of capacity, and erected in Sri Lanka by the DPJ Group.",
      line: "Pre-engineered steel buildings, from design to erection.",
      tagline: "Pre-engineered steel buildings for Sri Lanka, made by GB Industrial in Vietnam and erected by DPJ.",
      heroPhoto: "Steel warehouse frame under erection · hero photo",
      lead: "D.P. Jayasinghe Steel Engineering (Pvt) Ltd was established in 2026 as a specialist steel engineering company, backed by the experience and resources of the DPJ Group, a pioneer in Sri Lanka's construction industry since 1960.",
      paras: ["We are the local agent of GB Industrial Steel Joint Stock Company, Vietnam, bringing its expertise in Pre-Engineered Steel Building (PEB) systems to Sri Lanka.", "We design, engineer, manufacture, supply and erect pre-engineered steel buildings as a turnkey service, and can combine them with civil, structural and MEP works for industrial, commercial, warehouse, logistics and institutional buildings.", "As part of the DPJ Group we draw on its construction expertise and its fleet of heavy machinery, so every building is delivered to a high standard of engineering and safety, on time and on budget."],
      strip: "Established 2026 · Local agent of GB Industrial, Vietnam · Turnkey PEB solutions",
      services: [["factory","Pre-engineered buildings","Factories, warehouses and logistics buildings, designed and supplied as a complete system."],["ruler","Design & engineering","Structural analysis, detailing and shop drawings to international standards, by GB Industrial."],["beam","Steel fabrication","Built-up columns, rafters, purlins and girts from automatic CNC lines, shot-blasted and painted."],["layers","Roofing & cladding","Kliplock, Seamlock and insulated roof and wall panels, with trims and gutters."],["crane","Steel erection","Crane-assisted erection, alignment and bolting, using the DPJ Group's heavy machinery."],["hardhat","Turnkey delivery","Civil, foundation, piling and MEP works coordinated with the steel, up to handover."]],
      figures: [["30000"," m²","GB Industrial factory floor area"],["2000"," t","Steel fabrication capacity a month"],["100"," m","Clear-span frames without internal columns"],["9","","Quality-checked production stages"]],
      partner: {
        paras: ["GB Industrial Steel Joint Stock Company is a Vietnamese manufacturer of pre-engineered steel buildings and steel structures, with nearly 20 years in steel and industrial construction. It provides consulting, design, fabrication and installation, and names Sri Lanka among its international markets.", "Its factories in Dong Nai Province and Ho Chi Minh City cover 30,000 m² and produce up to 2,000 tons of steel a month, using materials certified to ASTM, JIS and BS standards."],
        gb: ["PEB design and engineering", "Structural analysis and detailing", "Steel fabrication", "Quality control", "Shop drawings"],
        dpj: ["Client consultation", "Civil, foundation and piling works", "MEP works", "Steel erection", "Project management and after-sales support"]
      } }
  ],

  /* clients and partners with logos, from DPJ's "Website Text Content" form (R1, Dec 2026); subs = which companies worked for them */
  clients: [{"name": "K.D.A. Weerasinghe & Company", "logo": "/assets/img/clients/kda-weerasinghe.png", "subs": ["piling"]},
    {"name": "Isuru Engineering", "logo": "/assets/img/clients/isuru-engineering.png", "subs": ["piling"]},
    {"name": "MAGA Engineering", "logo": "/assets/img/clients/maga-engineering.jpg", "subs": ["piling", "transport"]},
    {"name": "TATA Housing Development", "logo": "/assets/img/clients/tata-housing.jpg", "subs": ["piling"]},
    {"name": "Home Lands Skyline", "logo": "/assets/img/clients/home-lands-skyline.png", "subs": ["piling"]},
    {"name": "Ekroma Realtors", "logo": "/assets/img/clients/ekroma-realtors.jpg", "subs": ["piling"]},
    {"name": "Larsen & Toubro", "logo": "/assets/img/clients/larsen-toubro.jpg", "subs": ["piling", "construction"]},
    {"name": "Prime Lands Residencies", "logo": "/assets/img/clients/prime-lands.png", "subs": ["piling"]},
    {"name": "Subasinghe Contractors & Earth Movers", "logo": "/assets/img/clients/subasinghe-contractors.png", "subs": ["piling"]},
    {"name": "Mitko International", "logo": "/assets/img/clients/mitko-international.png", "subs": ["piling"]},
    {"name": "HNJ Towers", "logo": "/assets/img/clients/hnj-towers.jpg", "subs": ["piling"]},
    {"name": "Ministry of Public Administration and Management", "logo": "/assets/img/clients/ministry-public-administration.jpg", "subs": ["piling"]},
    {"name": "International Construction Consortium", "logo": "/assets/img/clients/international-construction-consortium.jpg", "subs": ["piling"]},
    {"name": "RH Group of Companies", "logo": "/assets/img/clients/rh-group.png", "subs": ["piling"]},
    {"name": "Siyapatha Finance PLC", "logo": "/assets/img/clients/siyapatha-finance.jpg", "subs": ["piling"]},
    {"name": "Sierra Piling", "logo": "/assets/img/clients/sierra-piling.jpg", "subs": ["piling"]},
    {"name": "Fairway Aquavista", "logo": "/assets/img/clients/fairway-aquavista.png", "subs": ["piling"]},
    {"name": "China State Construction Engineering Corporation", "logo": "/assets/img/clients/china-state-construction.png", "subs": ["piling", "transport"]},
    {"name": "State Engineering Corporation", "logo": "/assets/img/clients/state-engineering-corporation.png", "subs": ["piling"]},
    {"name": "Sri Lanka Army", "logo": "/assets/img/clients/sri-lanka-army.png", "subs": ["piling"]},
    {"name": "Construction Managers & Planners", "logo": "/assets/img/clients/construction-managers-planners.jpg", "subs": ["piling"]},
    {"name": "Central Engineering Services", "logo": "/assets/img/clients/central-engineering-services.png", "subs": ["piling"]},
    {"name": "Ministry of Justice", "logo": "/assets/img/clients/ministry-of-justice.png", "subs": ["piling"]},
    {"name": "Elish Highrise", "logo": "/assets/img/clients/elish-highrise.png", "subs": ["piling"]},
    {"name": "ESOFT Metro Campus", "logo": "/assets/img/clients/esoft-metro-campus.png", "subs": ["piling"]},
    {"name": "D R Leisure", "logo": "/assets/img/clients/dr-leisure.png", "subs": ["piling"]},
    {"name": "ITD Cementation India", "logo": "/assets/img/clients/itd-cementation.png", "subs": ["piling", "construction"]},
    {"name": "Shanxi Construction Investment Group", "logo": "/assets/img/clients/shanxi-construction.png", "subs": ["piling"]},
    {"name": "Ten Cate X", "logo": "/assets/img/clients/ten-cate-x.png", "subs": ["piling"]},
    {"name": "Power China", "logo": "/assets/img/clients/power-china.png", "subs": ["piling"]},
    {"name": "A. Baur & Co.", "logo": "/assets/img/clients/a-baur.jpg", "subs": ["piling"]},
    {"name": "Heyraa Construction", "logo": "/assets/img/clients/heyraa-construction.png", "subs": ["piling"]},
    {"name": "Home Lands Holdings", "logo": "/assets/img/clients/home-lands-skyline.png", "subs": ["construction"]},
    {"name": "St. Peter's College", "logo": "/assets/img/clients/st-peters-college.png", "subs": ["construction"]},
    {"name": "St. Bridget's Convent", "logo": "/assets/img/clients/st-bridgets-convent.png", "subs": ["construction"]},
    {"name": "GB Industrial Steel, Vietnam", "logo": "/assets/img/clients/gb-industrial.jpg", "subs": ["steel"]}],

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
    { slug: "fifty-years", type: "blog", topic: "Company", title: "Six decades of building: what we have learned", date: "2026-11-12", tone: "ink",
      text: "From a passenger transport company in 1960 to four specialist companies, here is what the family has learned about running a contracting business." },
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
    /* group board from DPJ's "Website Text Content" form (R1, Dec 2026); bios still to come.
       Company leadership below is still placeholder until DPJ sends it. */
    general: [
      { name: "D. Upali Jayasinghe", role: "Chairman and Managing Director", photo: "/assets/img/board/upali-jayasinghe.png" },
      { name: "Sabitha Perera Jayasinghe", role: "Director", photo: "/assets/img/board/sabitha-perera-jayasinghe.png" },
      { name: "Chandupa Jayasinghe", role: "Director", photo: "/assets/img/board/chandupa-jayasinghe.jpg" },
      { name: "Hemani Jayasinghe", role: "Director", photo: "/assets/img/board/hemani-jayasinghe.png" }
    ],
    construction: [["Director, DPJ Construction", "", "BSc (Eng), CEng"], ["General Manager, Projects", "", "MSc (Civil)"], ["Head of Design", "", "BSc (Arch)"]],
    piling: [["Director, DPJ Piling", "", "BSc (Eng), MIESL"], ["Chief Geotechnical Engineer", "", "MEng (Geotech)"], ["Operations Manager", "", ""]],
    transport: [["Director, DPJ Transport", "", "MBA"], ["Fleet Manager", "", ""], ["Head of Safety", "", "NEBOSH IGC"]],
    steel: [["Director, DPJ Steel", "", "BSc (Eng)"], ["Fabrication Manager", "", "Certified Welding Inspector"], ["Head of Estimation", "", "BSc (QS)"]]
  }
};

export default DPJ;
export const subOf = slug => DPJ.subsidiaries.find(s => s.slug === slug);
