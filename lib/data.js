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
      careers: "careers@dpjgroup.lk", // used on the Careers page only
      piling: ["info@dpjpiling.com", "gm@dpjpiling.com"], // DPJ's note spells the second one dpjpilig.com: confirm
      construction: ["info.dpjconstruction@gmail.com"]
    },
    whatsapp: "94770000000",
    map: "DPJ Tower, 717 Baseline Road, Colombo 09, Sri Lanka"
  },

  /* Subsidiary pages: lead, paras, figures and services from "DPJ subsidiary pages: text content" (Dec 2026); hero from "DPJ Website Content" (Karalliyadda One, Dec 2026).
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
      lead: "DPJ Construction provides comprehensive construction solutions, undertaking a wide range of projects through complete turnkey services. Our turnkey approach covers every stage of a project, from initial planning, design development, engineering, and cost estimation to procurement, construction, installation, testing, commissioning, and final handover. This integrated approach ensures seamless project coordination, efficient resource management, and a single point of responsibility throughout the project lifecycle.",
      paras: ["Supported by a team of highly experienced engineers, technical professionals, and skilled personnel, we undertake diverse construction works, including residential, commercial, industrial, and institutional buildings, structural works, foundations, groundworks, infrastructure development, renovations, and refurbishment projects.", "In addition to civil and structural construction, our capabilities extend to Mechanical, Electrical, and Plumbing (MEP) services, including electrical installations, plumbing and sanitary systems, air-conditioning and ventilation, fire protection systems, and other essential building services.", "With our technical expertise, experienced workforce, and commitment to quality, safety, and timely delivery, DPJ Construction strives to provide reliable, cost-effective, and integrated construction solutions that meet the unique requirements of every client and project."],
      strip: "CIDA Reg. No. C-17312 · Grade C4 · Specialty: Building",
      services: [["building", "Building Construction Company in Sri Lanka", "CIDA C4 registered building contractor for residential, commercial, industrial and institutional buildings across Sri Lanka."], ["hardhat", "Design and Build Construction in Sri Lanka", "Turnkey design and build contracts covering planning, design, cost estimation, procurement, construction and final handover."], ["road", "Civil Engineering and Infrastructure Works in Sri Lanka", "Civil construction of pumping stations, ancillary buildings and water and wastewater infrastructure in Colombo."], ["layers", "Foundation and Sub-Structure Construction in Sri Lanka", "Foundations, groundworks, pile caps, capping beams and piers, with the piling done by DPJ Piling."], ["beam", "Reinforced Concrete Structural Works in Sri Lanka", "RC frames, slabs and structural works for new buildings, floor extensions and roof-top additions."], ["bolt", "MEP Contractors in Sri Lanka", "Electrical, plumbing and sanitary, air-conditioning and ventilation, and fire protection installations for buildings."], ["home", "Building Renovation and Refurbishment in Sri Lanka", "Renovation, refurbishment, finishing works and extensions to existing commercial and institutional buildings in Colombo."], ["ruler", "Construction Project Management in Sri Lanka", "Planning, BOQ preparation, quantity surveying, QA/QC and site supervision, led by a chartered civil engineer."]],
      figures: [["60", "+", "Years of experience"], ["328", " Mn", "Largest contract value (LKR)"], ["2", "", "Pumping stations in Colombo"], ["10", "", "Stages, from design to handover"]] },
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
      lead: "D.P. Jayasinghe Piling (Pvt) Ltd is one of Sri Lanka's leading specialist foundation engineering companies, recognised for its technical expertise, quality workmanship, and ability to undertake complex construction projects. Supported by local and international expertise, modern technology, and extensive resources, the company delivers reliable and effective foundation engineering solutions to meet the evolving needs of its clients.",
      paras: ["With a workforce of over 200 professionals, including qualified engineers, technical specialists, equipment operators, and experienced support personnel, the company combines decades of industry experience with continuous investment in technology, training, and workforce development. Our strength lies in the knowledge, dedication, and commitment of our people, enabling us to maintain high standards of service and build lasting relationships with our clients.", "We provide specialised foundation engineering, design, and construction solutions for building, road, expressway, and shoring projects throughout Sri Lanka. With a proven track record in challenging projects, including piling works for the Southern and Central Expressways, high-rise and low-rise buildings, and complex shoring systems, the company has established a reputation for quality, reliability, and technical excellence. Supported by modern European-built piling rigs, advanced equipment, and experienced professionals, the company delivers customised foundation solutions to suit diverse soil conditions and project requirements, ensuring durable and reliable foundations."],
      strip: "CIDA Registration: GP-B1 · Established 2013",
      services: [["piling", "Construction of Bored Cast In-Situ Piles in Sri Lanka", "Bored cast in-situ pile foundations up to 2,300 mm in diameter, socketed into rock for high-rise buildings, bridges and ports."], ["shield", "Construction of Secant Pile Walls in Sri Lanka", "Watertight secant pile walls for basements, pumping stations and deep excavations in Colombo and across Sri Lanka."], ["layers", "Construction of Contiguous Pile Walls in Sri Lanka", "Contiguous bored pile retaining walls for basements and cut-and-cover works on tight urban sites."], ["hardhat", "Shoring and Deep Excavation Support in Sri Lanka", "Temporary and permanent shoring systems that protect excavations and neighbouring buildings during construction."], ["road", "Piling for Expressways and Bridges in Sri Lanka", "Pile foundations for highway structures, including piling works on the Southern and Central Expressways."], ["drill", "Pile Hacking Services in Sri Lanka", "Breaking pile heads down to cut-off level and exposing clean reinforcement for pile cap construction."], ["gauge", "Maintained Load Test for Piles in Sri Lanka", "Static maintained load testing that confirms each pile's working capacity before the superstructure begins."], ["ruler", "Design of Bored Cast In-Situ Pile Foundations in Sri Lanka", "In-house pile foundation design based on each site's structural loads and soil investigation results."], ["shield", "Design of Secant Pile Walls in Sri Lanka", "Secant pile wall design for retaining height, groundwater level and the buildings around the site."]],
      figures: [["200", "+", "Engineers and specialists"], ["11", "", "BAUER piling rigs"], ["2300", " mm", "Maximum pile diameter"], ["555", "", "Piles for the Colombo West terminal"]] },
    { slug: "transport", groupName: "DPJ Tours & Transport", name: "DPJ Tours & Transport", short: "Transport", icon: "truck", tone: "terra",
      title: "Crane Hire Sri Lanka | Premier Since 1960 | DPJ Transport",
      description: "Mobile cranes up to 250 tons with operators, from one of Sri Lanka's premier heavy machinery groups since 1960. Container haulage and a yard near Colombo Port.",
      heroEyebrow: "DPJ Tours & Transport · Where the DPJ Group began, 1960",
      heroTitle: "Crane hire from one of Sri Lanka's premier heavy machinery groups",
      heroLead: "Mobile cranes from 80 to 250 tons with experienced crews, plus low-bed and high-bed trailers for heavy equipment transport.",
      line: "Cranes, heavy machinery and haulage for Sri Lankan contractors.",
      tagline: "Mobile cranes, heavy machinery and container haulage for Sri Lanka's construction industry.",
      heroPhoto: "DPJ mobile crane lifting on site · hero photo",
      lead: "Established in 1960, D.P. Jayasinghe Tours & Transport is the founding company of the D.P. Jayasinghe Group of Companies. Initially contributing to Sri Lanka's tourism industry through its fleet of luxury passenger buses, the company has since evolved to specialise in heavy lifting, equipment handling, and transportation services.",
      paras: ["Today, the company operates an extensive fleet of mobile cranes, low-bed and high-bed trailers, supported by a large equipment yard and a team of highly experienced professionals. Our skilled workforce has specialised expertise in heavy lifting, precise equipment placement, loading, and transportation, enabling us to handle complex and challenging operations with safety and efficiency.", "Our crane fleet includes high-capacity units of 250-ton, 200-ton, 100-ton, and 80-ton capacities, together with a range of additional lower-capacity cranes to cater to diverse project requirements. Supported by our extensive equipment resources and operational facilities, we are well-equipped to undertake projects of varying scales and complexities.", "Over the years, D.P. Jayasinghe Tours & Transport has successfully contributed to numerous challenging projects across Sri Lanka, earning a reputation for reliability, operational expertise, and dependable heavy lifting and transportation solutions."],
      strip: "Founded 1960 · Container yard, Orugodawatta · Clearing and forwarding",
      services: [["crane", "Mobile Crane Hire in Sri Lanka", "80 to 250-ton mobile cranes and smaller cranes for hire with experienced operators, anywhere in Sri Lanka."], ["hardhat", "Heavy Lifting Services in Sri Lanka", "Planned heavy lifts of machinery, tanks, concrete beams and ship hatch covers at ports, factories and power plants."], ["layers", "Machinery Installation and Placement in Sri Lanka", "Lifting, positioning and offloading of industrial machinery such as brewing tanks, ball mills and rotary machines."], ["truck", "Low Bed Trailer Transport in Sri Lanka", "Low-bed and high-bed trailers for transporting heavy machinery, plant and oversized loads by road."], ["building", "Construction Equipment Hire in Sri Lanka", "Earth-moving, road-building and building-construction machinery for hire to contractors."], ["package", "Container Yard in Colombo, Sri Lanka", "A 4-acre container yard in Orugodawatta, near the Port of Colombo, for container and trailer storage."], ["route", "Clearing and Forwarding Services in Sri Lanka", "Customs clearing, freight forwarding, packing and shipping for import and export cargo through the Port of Colombo."]],
      figures: [["1960", null, "Year established"], ["250", " t", "Largest crane capacity"], ["4", "", "High-capacity mobile cranes"], ["4", " acres", "Container yard near Colombo Port"]],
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
      lead: "D.P. JAYASINGHE STEEL ENGINEERING (PVT) LTD was established in 2026 as a specialized steel engineering company, backed by the strength, experience, and resources of the D.P. Jayasinghe Group of Companies, a pioneer in Sri Lanka's construction industry with a history dating back to 1960.",
      paras: ["The company operates as the local agent of GB Industrial Steel Joint Stock Company, Vietnam, bringing international expertise and advanced engineering capabilities in Pre-Engineered Steel Building (PEB) systems to the Sri Lankan market.", "Our core business covers the design, engineering, manufacturing, supply, and erection of pre-engineered steel buildings, delivered through a comprehensive turnkey solution. Our services can be integrated with civil, structural, MEP, and other associated works, enabling us to provide complete building solutions for a wide range of applications, including industrial, commercial, warehouse, logistics, institutional, and other specialized buildings.", "Being part of the D.P. Jayasinghe Group of Companies provides us with access to extensive construction expertise, technical capabilities, resources, and a strong fleet of heavy machinery. The Group has established a longstanding presence in Sri Lanka's construction sector and has developed significant experience across diverse areas of construction.", "With the combination of international steel engineering expertise and decades of local construction experience, D.P. Jayasinghe Steel Engineering is committed to delivering quality, cost-effective, durable, and timely building solutions while maintaining high standards of engineering, safety, and project execution."],
      strip: "Established 2026 · Local agent of GB Industrial, Vietnam · Turnkey PEB solutions",
      services: [["factory", "Pre-Engineered Steel Buildings in Sri Lanka", "PEB steel buildings designed, fabricated and erected as one bolted system, with wide column-free floor space."], ["package", "Steel Warehouse Construction in Sri Lanka", "Pre-engineered steel warehouses and logistics buildings, like the 4,000 m² Maliban warehouse by GB Industrial."], ["building", "Steel Factory Buildings in Sri Lanka", "Pre-engineered factory buildings, production halls and plant structures, such as a 2,600 m² mixing plant."], ["home", "Commercial Steel Buildings in Sri Lanka", "Steel-framed showrooms, workshops, schools and institutional buildings, where a steel frame cuts time on site."], ["ruler", "PEB Design and Engineering in Sri Lanka", "Structural analysis, connection design, detailing and shop drawings by GB Industrial, to international standards."], ["beam", "Steel Structure Fabrication in Sri Lanka", "Built-up columns, rafters, purlins and girts, cut, welded, shot-blasted and painted in a 30,000 m² factory."], ["layers", "Roofing and Cladding for Steel Buildings in Sri Lanka", "Kliplock and Seamlock roof sheeting, insulated sandwich panels, trims and gutters, supplied and installed."], ["crane", "Steel Structure Erection in Sri Lanka", "Crane-assisted steel erection, alignment and bolting, using the DPJ Group's own mobile cranes."], ["hardhat", "Turnkey Steel Building Contractors in Sri Lanka", "Civil works, foundations, piling and MEP delivered together with the steel structure, through to handover."]],
      figures: [["30000", " m²", "Factory floor area"], ["2000", " t", "Monthly production capacity"], ["9", "", "Quality-checked production stages"], ["4000", " m²", "Maliban warehouse, Sri Lanka"]],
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
