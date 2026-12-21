import type { FaqItem } from "@/components/ui/FaqAccordion";
import type { ServiceDivisionFull, ServiceSubItem } from "./services";

/**
 * IT, solar, and safety & security services. The scope comes from the client's
 * December 2026 corrections and the company profile: no added metrics,
 * brands, projects or guarantees.
 */

type ServiceEntry = ServiceSubItem & {
  capabilities: [title: string, description: string][];
  faqs: [question: string, answer: string][];
};

const engagementModels = [
  { title: "Turnkey project", description: "One team for the survey, design, supply, installation, testing, and handover.", bestFor: "New sites and complete system replacements." },
  { title: "Design and supply", description: "System design, estimates, and equipment supply, with installation scoped around your own contractors.", bestFor: "Organizations with in-house engineering or an appointed contractor." },
  { title: "Maintenance contract", description: "After-sales service under an AMC or SLA, with coverage agreed for your site.", bestFor: "Keeping installed systems in working order." },
];

const itServices: ServiceEntry[] = [
  {
    slug: "structured-cabling-optical-fiber",
    title: "Structured Cabling and Optical Fiber",
    tagline: "Copper and fiber cabling planned for the data rates and cable counts your site needs.",
    overview: "Copper is less expensive and easier to install, while fiber carries far more data at higher speeds. We design and install structured cabling that uses each where it fits, so your network is easier to run, extend, and maintain.",
    deliverables: [
      "Site survey and cabling design for each floor, building, or campus",
      "Copper and optical fiber cable supply and installation",
      "Racks, patch panels, and labeled cable runs",
      "Link testing and as-built documentation at handover",
    ],
    whoItIsFor: ["Offices and campuses", "Hospitals and institutions", "Factories", "Data center operators"],
    relatedServices: ["datacenter-infrastructure-development", "ip-pabx-pa-systems"],
    capabilities: [
      ["Cabling design", "Plan routes, cable types, and network points around your building and the equipment you will connect."],
      ["Copper and fiber installation", "Install copper for everyday connections and fiber for backbone links or longer distances."],
      ["Testing and documentation", "Test each link and hand over labeled drawings so your team can trace and extend the network."],
    ],
    faqs: [
      ["Should we use copper or fiber?", "It depends on distance, speed, and budget. Copper is less expensive and easier to install, while fiber carries more data at higher speeds. Many sites use both, and we recommend the mix after a survey."],
      ["Can you extend our existing network?", "Yes. We review your current cabling and equipment first, then plan how new runs will connect to what is already in place."],
      ["Can cabling connect separate buildings?", "Yes. Optical fiber suits links between buildings. We survey the route and agree on the installation method before work starts."],
      ["What do you need for a quotation?", "Share your floor plans or site layout, the number of network points, the distance between buildings, and your target date."],
    ],
  },
  {
    slug: "datacenter-infrastructure-development",
    title: "Datacenter Infrastructure Development",
    tagline: "End-to-end copper and fiber connectivity for data centers and server rooms.",
    overview: "We take a complete, end-to-end approach to data center cabling and connectivity, using high-density and pre-terminated products designed for easier installation, cable management, and access.",
    deliverables: [
      "Assessment of the site and its connectivity needs",
      "Infrastructure design covering racks, cabling, and cable management",
      "Supply and installation of the agreed equipment",
      "Testing, documentation, and handover to your team",
    ],
    whoItIsFor: ["Data center operators", "Utilities and public institutions", "Banks and telecom operators", "Enterprises with on-site servers"],
    relatedServices: ["structured-cabling-optical-fiber", "ip-pabx-pa-systems"],
    capabilities: [
      ["Infrastructure planning", "Review the space, equipment, and expected growth to set out a practical data center layout."],
      ["High-density connectivity", "Use high-density, pre-terminated copper and fiber systems that save space and simplify installation."],
      ["Cable management and access", "Organize cabling so your team can reach, trace, and change connections with less disruption."],
    ],
    faqs: [
      ["Do you build new data centers or upgrade existing ones?", "Both can be scoped. We start by assessing the site, the equipment you have, and the capacity you expect to need."],
      ["What does the infrastructure work cover?", "It can cover design, racks, copper and fiber cabling, cable management, testing, and documentation. We confirm the exact scope with your team."],
      ["Can work be done while our systems stay online?", "We plan the work in stages with your team and agree on any maintenance windows before starting."],
      ["Do you provide support after handover?", "Yes. Maintenance can be arranged under an AMC or SLA, with coverage agreed for your site."],
    ],
  },
  {
    slug: "ip-pabx-pa-systems",
    title: "IP PABX and PA Systems",
    tagline: "Office telephony over your data network, and announcements that reach every area.",
    overview: "An IP PABX carries calls over your data network, so users share external lines and branches connect on one platform. PA and intercom systems carry announcements and emergency messages across institutional and commercial buildings.",
    deliverables: [
      "Telephony and announcement plan for your building or branches",
      "IP PABX setup with extensions and shared external lines",
      "PA speakers, zones, and intercom points",
      "Configuration, testing, and user guidance",
    ],
    whoItIsFor: ["Organizations with several branches", "Schools and universities", "Hospitals", "Factories and commercial buildings"],
    relatedServices: ["structured-cabling-optical-fiber", "datacenter-infrastructure-development"],
    capabilities: [
      ["IP telephony", "Switch internal calls over your data network and let users share external phone lines."],
      ["Branch connectivity", "Connect branch offices on one platform so staff can be reached on their own extension from another branch."],
      ["PA and intercom", "Cover institutional and commercial buildings with speakers for announcements and emergencies, with intercom points where people need to reply."],
    ],
    faqs: [
      ["What is an IP PABX?", "It is a telephone system that carries calls as data over an IP network. Internal calls stay on your network, and users share the same external phone lines."],
      ["Can our branches share one phone system?", "Yes. Branches can connect on a unified platform, so staff can be reached on their extension from another branch."],
      ["Can the PA system make emergency announcements?", "Yes. PA systems can carry both routine announcements and emergency messages. We plan speaker coverage and zones for your building."],
      ["Can we keep our current phone lines?", "In many cases, yes. We review your lines, phones, and network first, then confirm what can be reused."],
    ],
  },
];

const solarServices: ServiceEntry[] = [
  {
    slug: "industrial-megawatt-solar-epc",
    title: "Industrial & Megawatt Solar EPC",
    tagline: "Rooftop and ground-mounted systems for factories, textile and RMG facilities, manufacturing plants and industrial parks.",
    overview: "We provide consulting, engineering, contracting, and commissioning for industrial solar on a turnkey basis. Each system is designed around your load, roof or land, and grid connection.",
    deliverables: ["Site survey and load review", "System design and estimate", "Supply, erection, and commissioning", "Operation and maintenance plan"],
    whoItIsFor: ["Factories", "Textile and RMG facilities", "Manufacturing plants", "Industrial parks"],
    relatedServices: ["ground-mounted-open-access-solar", "battery-energy-storage"],
    capabilities: [
      ["Engineering and design", "Review roof structure, available land, and electricity use to size the system and plan its layout."],
      ["Supply and construction", "Coordinate equipment, mounting, electrical work, and commissioning under one project plan."],
      ["Operation and maintenance", "Agree on monitoring, inspection, and maintenance for the plant after handover."],
    ],
    faqs: [
      ["What does EPC mean?", "EPC stands for engineering, procurement, and construction. One team designs the system, supplies the equipment, and builds and commissions the plant."],
      ["Can solar be installed without stopping production?", "We plan access, lifting, and electrical connection work around your operations and agree on any shutdown with your team in advance."],
      ["Is our factory roof suitable?", "A site survey checks roof area, structure, shading, and condition. If the roof is not suitable, ground-mounted options can be reviewed."],
      ["What should we send for an initial estimate?", "Share your location, recent electricity bills, roof or land area, and any drawings you have."],
    ],
  },
  {
    slug: "commercial-rooftop-solar",
    title: "Commercial Rooftop Solar",
    tagline: "Grid-connected rooftop systems for offices, hospitals, educational campuses, shopping centres and logistics facilities.",
    overview: "Put unused roof space to work with a grid-connected system sized for your building and daytime electricity use.",
    deliverables: ["Roof survey and shading review", "System layout and electrical design", "Installation and grid connection support", "Testing and handover documents"],
    whoItIsFor: ["Offices", "Hospitals", "Educational campuses", "Shopping centres and logistics facilities"],
    relatedServices: ["industrial-megawatt-solar-epc", "building-integrated-pv"],
    capabilities: [
      ["Rooftop assessment", "Check usable area, structure, access, and shading before proposing a system size."],
      ["Grid-connected design", "Design the system to work alongside your existing supply and building electrical system."],
      ["Installation and handover", "Install and test the system, then hand over documents and operating guidance to your facilities team."],
    ],
    faqs: [
      ["What is a grid-connected system?", "It works alongside your utility supply. Your building uses solar power when it is available and draws the rest from the grid."],
      ["Will it work during a power cut?", "A standard grid-connected system stops during an outage for safety. Battery storage or a hybrid design can be reviewed if you need backup."],
      ["How much roof space do we need?", "It depends on the system size and on shading, access paths, and rooftop equipment. We confirm the usable area during the survey."],
      ["Can you help with net metering?", "We can discuss net metering requirements for your utility and prepare the technical information needed for an application."],
    ],
  },
  {
    slug: "residential-solar-hybrid-storage",
    title: "Residential Solar & Hybrid Storage",
    tagline: "On-grid and hybrid solutions for homes, duplexes and residential estates, with battery storage for backup where required.",
    overview: "Our team visits your home, reviews how you use electricity, and recommends an on-grid or hybrid system that suits your roof and your need for backup.",
    deliverables: ["Home visit and basic guidance", "On-grid or hybrid system proposal", "Installation and testing", "User guidance and maintenance options"],
    whoItIsFor: ["Homeowners", "Duplex owners", "Apartment buildings", "Residential estates"],
    relatedServices: ["battery-energy-storage", "building-integrated-pv"],
    capabilities: [
      ["Home assessment", "Look at your roof, wiring, and electricity use to recommend a suitable system."],
      ["On-grid or hybrid design", "Choose between a simpler grid-connected system and a hybrid one with battery backup."],
      ["Safe installation", "Install panels, inverter, and protection equipment neatly, then explain how to use and look after the system."],
    ],
    faqs: [
      ["What is the difference between on-grid and hybrid solar?", "An on-grid system works with your utility supply and has no battery. A hybrid system adds a battery, so selected loads can keep running during an outage."],
      ["Do I need batteries?", "Only if you want backup power or to use more of your solar energy at night. We can compare both options for your home."],
      ["Will you visit my home first?", "Yes. Our team visits, checks the roof and wiring, and gives basic guidance before proposing a system."],
      ["Can an apartment building share one system?", "It can be planned for shared loads such as lifts, pumps, and lighting. We review the roof and connections with the building’s committee or owner."],
    ],
  },
  {
    slug: "agricultural-solar-irrigation",
    title: "Agricultural Solar & Irrigation",
    tagline: "Solar pumping, irrigation, fisheries, poultry, cold storage and agro-processing applications.",
    overview: "Solar can power pumps and farm equipment where grid supply is limited or costly. We size each system around your water demand, equipment, and working hours.",
    deliverables: ["Review of water demand and equipment loads", "Pump and solar system design", "Supply and installation", "Operating guidance and maintenance options"],
    whoItIsFor: ["Farms and irrigation groups", "Fisheries", "Poultry farms", "Cold storage and agro-processing"],
    relatedServices: ["floating-solar", "ground-mounted-open-access-solar"],
    capabilities: [
      ["Solar pumping", "Match the pump and solar array to your water source, depth, and daily demand."],
      ["Farm and fishery power", "Supply aeration, lighting, and other equipment for fisheries and poultry farms."],
      ["Cold storage and processing", "Plan solar support for cooling and agro-processing loads, with storage where required."],
    ],
    faqs: [
      ["Can solar run our existing pump?", "Possibly. We check the pump type, power rating, and operating hours, then confirm whether it can be used or should be replaced."],
      ["Does solar irrigation need batteries?", "Usually not, because pumping can follow daylight hours and water can be stored in a tank. Batteries can be reviewed for other loads."],
      ["What information do you need?", "Share your location, water source and depth, land area, crops or farm type, and the equipment you want to run."],
      ["Can the same system power other farm equipment?", "It can be designed that way. We list your loads and working hours first so the system is sized correctly."],
    ],
  },
  {
    slug: "building-integrated-pv",
    title: "Building-Integrated PV (BIPV)",
    tagline: "Solar roofing integrated into the building envelope to combine weather protection and electricity generation, confirmed for each project.",
    overview: "Integrated solar panels replace a section of roofing material instead of sitting on top of it. They become part of the roof, giving a cleaner appearance while generating electricity.",
    deliverables: ["Review of roof design and structure", "Integrated roof layout and details", "Coordination with your architect or builder", "Installation, testing, and handover"],
    whoItIsFor: ["New homes and buildings", "Roof replacement projects", "Architects and developers", "Commercial buildings"],
    relatedServices: ["residential-solar-hybrid-storage", "commercial-rooftop-solar"],
    capabilities: [
      ["In-roof solar design", "Plan panels as part of the roof, including drainage, ventilation, and edge details."],
      ["Design coordination", "Work with your architect and builder early so the solar roof fits the structure and schedule."],
      ["Project confirmation", "Confirm products, weather protection, and electrical details for each building before installation."],
    ],
    faqs: [
      ["How is BIPV different from normal solar panels?", "Standard panels are mounted on top of a finished roof. BIPV panels replace part of the roofing material and become part of the building."],
      ["Is BIPV suitable for an existing building?", "It is usually easiest with a new roof or a roof replacement. We review the structure before recommending it."],
      ["When should we involve you?", "As early as possible in the design, so roof slope, drainage, and cable routes can be planned together."],
      ["Does the solar roof keep out the weather?", "It is designed to combine weather protection and electricity generation. The products and roof details are confirmed for each project."],
    ],
  },
  {
    slug: "floating-solar",
    title: "Floating Solar (FPV)",
    tagline: "Water-mounted PV concepts for suitable reservoirs, industrial ponds, lakes and aquaculture sites, subject to site assessment.",
    overview: "Floating solar places panels on water, so land stays free for other uses. We develop concepts for suitable sites and confirm feasibility through an assessment.",
    deliverables: ["Initial site review", "Concept layout and capacity estimate", "Mooring, access, and connection considerations", "Recommendation on next steps"],
    whoItIsFor: ["Reservoir owners", "Industries with ponds", "Aquaculture sites", "Public water bodies"],
    relatedServices: ["ground-mounted-open-access-solar", "agricultural-solar-irrigation"],
    capabilities: [
      ["Site assessment", "Review water depth, level changes, wind, access, and existing uses of the water body."],
      ["Concept design", "Prepare a layout covering floats, mooring, cable routes, and grid connection."],
      ["Feasibility review", "Compare the concept with land or rooftop options and agree on whether to continue."],
    ],
    faqs: [
      ["Which water bodies are suitable?", "Reservoirs, industrial ponds, lakes, and aquaculture sites can be considered. Suitability depends on depth, water level changes, wind, and access."],
      ["Can fish farming continue under the panels?", "It may be possible. Coverage and access need to be planned with the farm, and we review this during the site assessment."],
      ["Why choose floating solar?", "It helps where land is limited or needed for other uses."],
      ["What is the first step?", "Share the location, approximate water area and depth, and current use. We then arrange a site assessment."],
    ],
  },
  {
    slug: "battery-energy-storage",
    title: "Battery Energy Storage (BESS)",
    tagline: "Energy storage integration for selected commercial and industrial applications, including solar-plus-storage.",
    overview: "Battery storage keeps energy for when you need it, whether for backup or to use more of your own solar power. We review your load and existing systems to see where storage makes sense.",
    deliverables: ["Load and backup requirement review", "Storage sizing and system design", "Integration with solar, grid, or generator", "Testing, handover, and maintenance options"],
    whoItIsFor: ["Factories", "Commercial buildings", "Sites with sensitive equipment", "Solar plant owners"],
    relatedServices: ["industrial-megawatt-solar-epc", "residential-solar-hybrid-storage"],
    capabilities: [
      ["Storage sizing", "Use your load profile and backup needs to estimate suitable power and energy capacity."],
      ["Solar-plus-storage", "Combine solar and batteries so surplus daytime energy can be used later."],
      ["System integration", "Plan protection, controls, and connection with your grid supply and existing generators."],
    ],
    faqs: [
      ["What can battery storage do for a business?", "It can provide backup for selected loads and store surplus solar energy for later use."],
      ["Can storage be added to an existing solar plant?", "Often, yes. We check the inverter, protection, and connection arrangement before recommending a design."],
      ["Can it replace our diesel generator?", "It may reduce generator use, but this depends on your load and how long you need backup. We review both together."],
      ["What information do you need?", "Share your electricity bills or load data, details of existing solar or generators, and the equipment that needs backup."],
    ],
  },
  {
    slug: "ground-mounted-open-access-solar",
    title: "Ground-mounted & Open-access Solar",
    tagline: "Site-specific ground-mounted systems and open-access configurations where technically, commercially and legally applicable.",
    overview: "Ground-mounted plants suit sites with available land. We review the land, grid connection, and applicable rules before proposing a configuration.",
    deliverables: ["Land and grid connection review", "Plant layout and energy estimate", "Engineering, supply, and construction plan", "Commissioning and maintenance plan"],
    whoItIsFor: ["Industrial land owners", "Large energy users", "Project developers", "Public institutions"],
    relatedServices: ["industrial-megawatt-solar-epc", "floating-solar"],
    capabilities: [
      ["Site and grid review", "Check land condition, flood level, access, and the nearest connection point."],
      ["Plant engineering", "Plan foundations, structures, layout, and electrical design for the specific site."],
      ["Open-access assessment", "Review whether an open-access arrangement is technically, commercially, and legally applicable to your case."],
    ],
    faqs: [
      ["How much land is needed?", "It depends on capacity, layout, and site shape. We estimate this after reviewing the location and land details."],
      ["What does open access mean?", "It refers to supplying power from a plant to a user through the grid. Whether it applies depends on current rules, the utility, and the project’s terms."],
      ["Can low-lying land be used?", "Sometimes. Flood level, soil, and foundation design need to be checked first."],
      ["Who arranges approvals?", "We agree responsibilities at the start and can prepare technical documents to support your applications."],
    ],
  },
];

const securityServices: ServiceEntry[] = [
  {
    slug: "video-surveillance-systems",
    title: "Video Surveillance Systems",
    tagline: "HD and IP CCTV for security, monitoring, and loss prevention.",
    overview: "We integrate analogue and digital IP cameras with recording and monitoring. CCTV can also connect with fire, intrusion, and access systems for centralized command and control.",
    deliverables: ["Site survey and camera plan", "HD or IP cameras and recorders", "Monitoring screens and remote viewing setup", "Testing, user guidance, and maintenance options"],
    whoItIsFor: ["Factories and warehouses", "Offices and institutions", "Hospitals", "Public infrastructure"],
    relatedServices: ["video-content-analytics", "command-control-systems"],
    capabilities: [
      ["HD and IP cameras", "Select and position cameras for entrances, perimeters, and work areas, including thermal and license plate models where needed."],
      ["Recording and storage", "Set up digital and network video recorders for one site or several locations."],
      ["Integration", "Connect CCTV with fire, intrusion, and access control for a centralized view."],
    ],
    faqs: [
      ["Can we keep our existing analogue cameras?", "Often, yes. Analogue and IP cameras can be integrated in one system. We check their condition and compatibility first."],
      ["Can we watch several sites from one place?", "Yes. Networked recorders and central management can bring several locations into one monitoring view."],
      ["How long is video kept?", "That depends on storage size, camera count, and quality settings. We agree on the retention period with you before sizing the storage."],
      ["Do you maintain the system after installation?", "Yes. Maintenance can be arranged under an AMC or SLA."],
    ],
  },
  {
    slug: "video-content-analytics",
    title: "Video Content Analytics (VCA)",
    tagline: "Analytics that help your team find the incidents that matter in hours of video.",
    overview: "Security teams rarely have time to watch every hour of footage. Video analytics helps review it, reduces the workload on security and management staff, and helps you get more value from your IP cameras.",
    deliverables: ["Review of cameras and monitoring needs", "Analytics rules for the agreed events", "Alert and review workflow", "Testing and adjustment with your security team"],
    whoItIsFor: ["Control rooms", "Sites with many cameras", "Transport and public areas", "Industrial facilities"],
    relatedServices: ["video-surveillance-systems", "command-control-systems"],
    capabilities: [
      ["Event detection", "Define the events and areas that matter so analytics can flag them for your team."],
      ["Faster video review", "Search recorded video for relevant activity without watching it from start to finish."],
      ["Alerts for staff", "Send alerts to the right person, with people confirming what happened and deciding the response."],
    ],
    faqs: [
      ["Does analytics replace security staff?", "No. It helps staff find and review incidents. People still confirm alerts and decide what to do."],
      ["Will it work with our current cameras?", "It depends on camera type, position, and image quality. We review these before recommending analytics."],
      ["Are alerts always correct?", "No system is perfect. We test the rules at your site and adjust them with your team to reduce unwanted alerts."],
      ["How is privacy handled?", "We agree on who can access video, how long it is kept, and which features are enabled before the system goes live."],
    ],
  },
  {
    slug: "perimeter-protection-system",
    title: "Perimeter Protection System",
    tagline: "A first layer of defense for critical infrastructure and commercial assets.",
    overview: "Perimeter security protects people and assets by blocking or detecting unauthorized entry. We help you combine fencing, sensors, and monitoring in layers that deter and detect intruders.",
    deliverables: ["Perimeter survey and risk review", "Layered protection design", "Supply and installation of the agreed equipment", "Connection to central monitoring"],
    whoItIsFor: ["Critical infrastructure", "Factories and depots", "Power plants and substations", "Large private properties"],
    relatedServices: ["access-control", "command-control-systems"],
    capabilities: [
      ["Fencing systems", "Plan security or power fencing suited to your boundary and safety requirements."],
      ["Beam and sensor detection", "Use optical beam barriers and synchronized beam sensors on walls and enclosed areas."],
      ["Central monitoring", "Bring perimeter alarms and cameras into one place so staff can check and respond."],
    ],
    faqs: [
      ["What is layered perimeter security?", "It combines several measures, such as fencing, sensors, and cameras, so that one supports another if an intruder gets past the first."],
      ["Which technology is right for our boundary?", "It depends on length, terrain, risks, and nearby activity. We recommend options after a survey."],
      ["Can it guard against animals as well as people?", "Yes. Options can be selected for animal or human intrusion, depending on your property."],
      ["Can alarms link to our cameras?", "Yes. Alarms can be connected to video surveillance and central command and control."],
    ],
  },
  {
    slug: "command-control-systems",
    title: "Command & Control Systems",
    tagline: "One view of video, access, and perimeter alarms for a faster, more consistent response.",
    overview: "A command and control system connects video surveillance, perimeter detection, access control, and analytics. Operators can monitor sites in real time, see areas of concern, and respond to alerts from one place.",
    deliverables: ["Review of existing security systems", "Control room and integration design", "Operator screens, alerts, and user roles", "Testing and operator guidance"],
    whoItIsFor: ["Control rooms", "Multi-site organizations", "Public infrastructure", "Large industrial sites"],
    relatedServices: ["video-surveillance-systems", "perimeter-protection-system"],
    capabilities: [
      ["System integration", "Connect video, perimeter detection, access control, and analytics in a shared platform."],
      ["Real-time monitoring", "Show live status and areas of concern with the details operators need."],
      ["Alerts and response", "Notify the right people and support an agreed response procedure for each type of incident."],
    ],
    faqs: [
      ["Which systems can be connected?", "Video surveillance, perimeter intrusion detection, access control, and video and audio analytics can be considered, depending on compatibility."],
      ["Do we need to replace our current systems?", "Not always. We review what you have and identify what can be connected and what needs upgrading."],
      ["Can one control room cover several sites?", "Yes, provided the network links between sites are suitable. We check this during the design."],
      ["Do you train operators?", "Operator guidance is part of the handover, and further training can be added to the scope."],
    ],
  },
  {
    slug: "access-control",
    title: "Access Control",
    tagline: "Controlled entry from a single door to a multi-site network.",
    overview: "Decide who can enter each area, and when. Systems range from one standalone door to networked, multi-location access control, using PIN, card, or biometric identification.",
    deliverables: ["Door and user access plan", "Readers, controllers, and locks", "Access rules and reports", "Testing, user guidance, and maintenance options"],
    whoItIsFor: ["Offices", "Data centers and server rooms", "Hospitals and institutions", "Factories"],
    relatedServices: ["perimeter-protection-system", "video-surveillance-systems"],
    capabilities: [
      ["PIN, card, and biometric entry", "Choose codes, smart cards, or biometric readers according to the risk at each door."],
      ["Standalone or networked", "Start with a single door or manage many doors and locations from one system."],
      ["Automated gates", "Connect vehicle or pedestrian gates to the same access rules where required."],
    ],
    faqs: [
      ["Can we start with one door?", "Yes. A standalone system can cover one door, and a networked design allows more doors to be added later."],
      ["Which identification methods are available?", "PIN codes, cards, and biometrics such as fingerprint, iris, or face. We help you match the method to each area."],
      ["What happens in an emergency?", "Doors on escape routes need a safe release. We plan this with your fire and safety requirements."],
      ["Can access records be reviewed?", "Networked systems can report who used which door and when. We agree on who can see those records."],
    ],
  },
];

export const engineeringDivisions: ServiceDivisionFull[] = [
  {
    id: "it-enabled-services",
    slug: "it-enabled-services",
    title: "IT Enabled Services",
    tagline: "Cabling, data center, and communication systems that keep your organization connected.",
    color: "#4776d4",
    heroHighlight: "connected infrastructure",
    description: "Plan, install, and maintain the cabling, data center infrastructure, and communication systems your organization depends on.",
    vizType: "grid",
    workflow: [
      { step: "01", title: "Survey the site", description: "Review your building, current equipment, and what the network needs to support." },
      { step: "02", title: "Design the system", description: "Agree on the layout, equipment, and estimate before work begins." },
      { step: "03", title: "Install and test", description: "Complete the installation in planned stages and test it with your team." },
      { step: "04", title: "Hand over and support", description: "Provide documents and guidance, with maintenance available under an AMC or SLA." },
    ],
    engagementModels,
    tools: ["Copper cabling", "Optical fiber", "Racks and cable management", "IP PABX", "PA systems", "Intercom"],
    faqs: [
      { question: "Do you handle both design and installation?", answer: "Yes. We can cover the survey, design, supply, installation, testing, and handover, or only the parts you need." },
      { question: "Can you work with equipment we already own?", answer: "Yes. We review your current systems first and confirm what can be kept, extended, or replaced." },
      { question: "Can one project combine cabling, telephony, and PA?", answer: "Yes. Planning them together helps avoid repeated work on cable routes and ceilings." },
      { question: "Is maintenance available after handover?", answer: "Yes. After-sales service can be arranged under an AMC or SLA with coverage agreed for your site." },
    ],
    services: itServices,
  },
  {
    id: "solar-power-solutions",
    slug: "solar-power-solutions",
    title: "Solar Power Solutions",
    tagline: "Solar design, supply, installation, and maintenance for industry, business, homes, and farms.",
    color: "#ffb54d",
    heroHighlight: "clean energy",
    description: "Generate your own clean electricity with solar systems designed, installed, and commissioned for your roof, land, or water body.",
    vizType: "growth",
    workflow: [
      { step: "01", title: "Visit and assess", description: "Review your site, electricity use, and goals, and give basic guidance." },
      { step: "02", title: "Engineer the system", description: "Prepare the layout, equipment, and estimate for your location." },
      { step: "03", title: "Install and commission", description: "Erect, connect, and test the system before it goes into use." },
      { step: "04", title: "Operate and maintain", description: "Agree on monitoring, inspection, and maintenance after handover." },
    ],
    engagementModels,
    tools: ["Solar PV modules", "Integrated roof panels", "Inverters", "Battery storage", "Mounting structures", "Monitoring systems"],
    faqs: [
      { question: "Which type of solar system is right for us?", answer: "It depends on your roof or land, electricity use, and need for backup. We compare suitable options after a site visit." },
      { question: "Do you provide turnkey solar projects?", answer: "Yes. We offer consulting, engineering, contracting, and commissioning on a turnkey basis." },
      { question: "Can solar work with a generator or battery?", answer: "Yes, with the right design. We review your generator, inverter, and loads before recommending a hybrid setup." },
      { question: "What should we share for a proposal?", answer: "Share your location, recent electricity bills, roof or land size, and whether you need backup power." },
    ],
    services: solarServices,
  },
  {
    id: "safety-security",
    slug: "safety-security",
    title: "Safety & Security Services",
    tagline: "Electronic systems that protect people, property, and business assets.",
    color: "#7fb2d9",
    heroHighlight: "integrated protection",
    description: "Protect people and assets with video surveillance, analytics, perimeter protection, and access control brought together under central monitoring.",
    vizType: "orbits",
    workflow: [
      { step: "01", title: "Review the risks", description: "Walk the site with your team and identify the areas and events that matter most." },
      { step: "02", title: "Design the layers", description: "Choose cameras, sensors, and access controls that support each other." },
      { step: "03", title: "Install and integrate", description: "Set up the equipment, connect it to monitoring, and test it with your team." },
      { step: "04", title: "Guide and maintain", description: "Guide your operators and agree on maintenance under an AMC or SLA." },
    ],
    engagementModels,
    tools: ["HD and IP cameras", "Network video recorders", "Video analytics", "Beam sensors", "Security fencing", "Card and biometric readers"],
    faqs: [
      { question: "Can you integrate our existing security systems?", answer: "Often, yes. We review your cameras, alarms, and access systems and confirm what can be connected." },
      { question: "Do you survey the site before quoting?", answer: "Yes. A survey helps us place equipment correctly and avoid gaps in coverage." },
      { question: "Can we introduce the system in stages?", answer: "Yes. You can begin with the highest-risk areas and add more cameras, doors, or sites later." },
      { question: "Is after-sales support available?", answer: "Yes. Maintenance contracts can be arranged under an AMC or SLA, with coverage agreed for your site." },
    ],
    services: securityServices,
  },
];

const entries = [...itServices, ...solarServices, ...securityServices];

export const engineeringCapabilities: Record<string, ServiceEntry["capabilities"]> =
  Object.fromEntries(entries.map(({ slug, capabilities }) => [slug, capabilities]));

export const engineeringFaqs: Record<string, FaqItem[]> =
  Object.fromEntries(entries.map(({ slug, faqs }) => [slug, faqs.map(([question, answer]) => ({ question, answer }))]));
