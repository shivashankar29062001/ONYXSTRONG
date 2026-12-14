export const COMPANY_INFO = {
  name: 'ONYXSTRONG WORKS PRIVATE LIMITED',
  shortName: 'ONYXSTRONG WORKS',
  phones: ['+91-87995-16691', '+91-40318-64461'],
  email: 'Info@onyxstrongworks.in',
  offices: [
    {
      id: 'secunderabad',
      label: 'Secunderabad Office',
      address: '#94, Jawahar Rail Colony, Secunderabad, Telangana 500009',
      mapQuery: 'Jawahar Rail Colony, Secunderabad, Telangana 500009',
      coords: { lat: 17.4585, lng: 78.488 },
    },
    {
      id: 'muzaffarnagar',
      label: 'Muzaffarnagar Office',
      address: '#1258, Radhikapuram, Muzaffarnagar, Uttar Pradesh 251001',
      mapQuery: 'Radhikapuram, Muzaffarnagar, Uttar Pradesh 251001',
      coords: { lat: 29.464, lng: 77.705 },
    },
  ],
}

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Survey', href: '#survey' },
  { label: 'Software', href: '#software' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Contact', href: '#contact' },
]

export const HERO_CONTENT = {
  badges: ['RAILWAYS · ROADS · INFRASTRUCTURE', 'MULTIDISCIPLINARY ENGINEERING'],
  headlineLines: ['Engineering railways,', 'roads and infrastructure', 'across India'],
  subtext:
    'Engineering Consultancy for Railways, Roads & Infrastructure — delivering technically sound, cost-effective, and standards-compliant solutions for railway sidings, industrial corridors, roads, bridges, and associated infrastructure across India.',
  primaryCta: 'Request a proposal',
  secondaryCta: 'Explore services',
}

export const WHO_WE_ARE = {
  title: 'Who We Are',
  paragraphs: [
    'ONYXSTRONG WORKS PRIVATE LIMITED is a multidisciplinary engineering consultancy specialising in planning, design, detailed engineering, surveying, and execution support across the full lifecycle of railway and road infrastructure projects.',
    'Serving railway project owners, government agencies, industrial units seeking rail connectivity, infrastructure developers, and engineering procurement teams, our hallmark is accurate, rapidly produced documentation built to Indian Railways standards and IRC guidelines.',
  ],
  commitmentTitle: 'Our Core Commitment',
  commitmentText:
    'We are dedicated to providing technically advanced, economically viable, and safely compliant engineering solutions that stand up to scrutiny and deliver lasting value for every infrastructure project we undertake.',
  teamTitle: 'Team Composition',
  teamRoles: [
    'Senior Railway Engineers',
    'Signalling & S&T Specialists',
    'Survey & Geospatial Professionals',
    'Structural & Civil Designers',
    'CAD & BIM Drafting Experts',
    'Project Planning Consultants',
  ],
}

export const RAILWAY_ENGINEERING = {
  title: 'Railway Engineering & Detailed Design',
  intro:
    'Our railway engineering practice forms the cornerstone of our consultancy offering. We provide end-to-end technical consultancy for the planning, geometric design, and detailed engineering of railway sidings, yard infrastructure, and industrial rail connectivity. Every engagement is driven by rigorous adherence to Indian Railways standards and client-specific operational requirements.',
  columns: [
    {
      code: '01',
      title: 'Alignment & Geometry',
      items: [
        'Alignment Plans & Longitudinal Profiles',
        'Track Geometry Design',
        'L-Sections & Cross Sections',
        'GAD Drawings',
      ],
    },
    {
      code: '02',
      title: 'Yard & Siding Planning',
      items: [
        'Railway Siding Detailed Design',
        'Yard Planning & Optimisation',
        'Loop Line & Marshalling Yard',
        'Station Yard Remodelling',
      ],
    },
    {
      code: '03',
      title: 'Connectivity & Documentation',
      items: [
        'Industrial Rail Connectivity Planning',
        'Track Linking & Point/Crossing Layouts',
        'DPR Preparation',
        'BOQ & Quantity Estimation',
      ],
    },
  ],
  closing:
    'From initial concept through to construction-ready drawing packages, our railway design team ensures every submission meets the technical scrutiny of Railway Authorities, enabling smoother approvals and faster project execution for our clients.',
}

export const SIGNALLING_TELECOM = {
  title: 'Signalling & Telecommunication (S&T)',
  subtitle: 'Specialised S&T Engineering',
  paragraphs: [
    'Railway signalling systems demand the highest levels of precision, safety compliance, and technical rigour. Our S&T engineering team brings deep specialist knowledge in interlocking design, route control, and telecommunications infrastructure, preparing drawings and documentation that are fully compliant with applicable Railway Board standards and safety protocols.',
    'We work closely with clients and Railway authorities to develop signalling schemes that are operationally effective, maintainable, and designed for long-term reliability. Our deliverables are structured to facilitate seamless review and approval at all stages of the sanction and execution process.',
  ],
  complianceNote:
    'All S&T designs conform to relevant Indian Railways signalling standards, specifications, and safety regulations.',
  cards: [
    {
      title: 'Interlocking Plans (PI/SIP)',
      description:
        'Complete signalling interlocking plans and station interlocking plans for new and remodelled yards.',
    },
    {
      title: 'Route Control Charts',
      description:
        'Comprehensive route locking and control charts for panel and electronic interlocking systems.',
    },
    {
      title: 'Panel & EI Drawings',
      description:
        'Detailed drawings for panel interlocking and electronic interlocking configurations.',
    },
    {
      title: 'Wiring & Circuit Diagrams',
      description:
        'Cable route plans, wiring diagrams, relay room layouts, and block instrument documentation.',
    },
  ],
}

export const ELECTRICAL_ROADS = {
  title: 'Electrical, OHE & Roads Engineering',
  intro:
    'Beyond railway track and signalling, our technical scope extends to electrical systems, overhead electrification engineering, and comprehensive roads and highway consultancy — providing clients with a truly integrated infrastructure partner.',
  panels: [
    {
      id: 'ohe',
      title: 'Electrical & OHE Engineering',
      imageKey: 'ohe',
      imageAlt: 'Overhead railway electrification masts and ballasted rail track',
      items: [
        'Wiring Diagrams & Power Supply Layouts',
        'Electrical General Arrangement Drawings',
        'Cable Schedules',
        'OHE Coordination Drawings',
        'Yard & Station Illumination Layouts',
      ],
    },
    {
      id: 'roads',
      title: 'Roads & Highway Engineering',
      imageKey: 'roads',
      imageAlt: 'Multi-lane highway construction and pavement works',
      items: [
        'Road Alignment & Geometric Design',
        'Pavement Design',
        'Cross Drainage Structures',
        'Industrial Internal Road Planning',
        'Traffic Circulation Planning',
        'DPR Preparation for Roads',
      ],
    },
  ],
}

export const BRIDGES_STRUCTURES = {
  title: 'Bridge & Structural Engineering',
  paragraphs: [
    'Our structural engineering services cover a comprehensive range of railway and road-related structures. From major railway bridges and road-over-bridges to culverts, drainage structures, and foundation systems, we deliver design documentation that meets both technical and statutory requirements.',
    'We provide full structural analysis and design support, ensuring that all bridge and structural schemes are engineered for safety, longevity, and constructability. Our team prepares General Arrangement Drawings (GADs), foundation and substructure drawings, and structural design reports that are routinely used for Railway Authority approvals and contractor tendering.',
  ],
  cards: [
    {
      title: 'Railway Bridges',
      description:
        'Structural design and GAD preparation for minor and major railway bridges over streams, rivers, and road crossings.',
    },
    {
      title: 'ROB / RUB Coordination',
      description:
        'Design coordination and drawing preparation for Road Over Bridges and Road Under Bridges at level crossing locations.',
    },
    {
      title: 'Culverts & Drainage',
      description:
        'Box culverts, pipe culverts, and cross drainage structures designed for full hydraulic and structural compliance.',
    },
    {
      title: 'Steel & RCC Structures',
      description:
        'Structural analysis and design for steel and reinforced concrete elements including foundations and substructures.',
    },
  ],
}

export const SURVEY_GEOSPATIAL = {
  title: 'Survey & Geospatial Services',
  fieldSurveys: {
    title: 'High-Precision Field Surveys',
    paragraphs: [
      'Accurate survey data is the bedrock of every successful infrastructure project. ONYXSTRONG deploys advanced survey technologies to capture high-precision topographic, corridor, and utility data that feeds directly into engineering design. Our survey team operates across diverse terrains and project scales, from compact railway siding surveys to extended highway corridor mapping assignments.',
      'We utilise DGPS, Total Station, and Drone/UAV survey platforms in combination, ensuring comprehensive spatial data capture with the accuracy and resolution demanded by modern engineering design software.',
    ],
    items: [
      {
        title: 'Drone / UAV Surveys',
        description:
          'High-resolution aerial imagery and point cloud data for rapid corridor and site capture.',
      },
      {
        title: 'DGPS Surveys',
        description:
          'Differential GPS surveys delivering centimetre-level accuracy for control network establishment.',
      },
      {
        title: 'Total Station Surveys',
        description:
          'Ground-truth topographic and boundary surveys using precision total station equipment.',
      },
    ],
  },
  geospatial: {
    title: 'Geospatial & Mapping Services',
    intro:
      'Our geospatial team integrates survey data with GIS platforms, satellite imagery, and digital terrain modelling to produce intelligent mapping products that support alignment planning, corridor analysis, and infrastructure decision-making. All mapping outputs are prepared in AutoCAD, Civil 3D, and ArcGIS environments, ensuring seamless compatibility with downstream design workflows.',
    items: [
      {
        title: 'GIS-Based Mapping',
        description:
          'Spatial database creation and thematic mapping for infrastructure corridor planning.',
      },
      {
        title: 'Digital Terrain Modelling',
        description:
          'DTM generation from survey data for volumetric analysis, earthwork estimation, and design input.',
      },
      {
        title: 'Satellite Imagery Integration',
        description:
          'High-resolution satellite imagery processing and integration with survey and design data.',
      },
      {
        title: 'Alignment & Corridor Mapping',
        description:
          'Precise corridor mapping and alignment documentation using Civil 3D and AutoCAD platforms.',
      },
    ],
  },
}

export const SOFTWARE_EXPERTISE = {
  title: 'Software & Technical Expertise',
  intro:
    'Our engineering team is proficient across the full spectrum of industry-standard design, survey, analysis, and project management software platforms. This technical capability enables us to deliver integrated, high-quality engineering outputs that are compatible with client systems and ready for submission to regulatory authorities.',
  platforms: [
    {
      name: 'AutoCAD & Civil 3D',
      category: 'Drafting & Corridor Design',
      description:
        'Primary drafting and civil design platform for all drawing production and corridor design.',
    },
    {
      name: 'MX Road & OpenRail Designer',
      category: 'Alignment & Geometry',
      description:
        'Advanced road and rail alignment design tools for geometric design and profile generation.',
    },
    {
      name: 'MicroStation',
      category: 'Railway CAD Production',
      description:
        'Professional CAD platform used for complex drawing production and railway engineering documentation.',
    },
    {
      name: 'ArcGIS',
      category: 'Geospatial & Mapping',
      description:
        'GIS platform for spatial analysis, corridor mapping, and geospatial data management.',
    },
    {
      name: 'STAAD Pro',
      category: 'Structural Analysis',
      description:
        'Structural analysis and design software for bridges, culverts, and reinforced concrete structures.',
    },
    {
      name: 'Primavera & MS Project',
      category: 'Planning & Scheduling',
      description:
        'Enterprise project planning and scheduling tools for programme management and progress reporting.',
    },
  ],
}

export const WHY_CHOOSE_US = {
  title: 'Why Choose ONYXSTRONG WORKS',
  intro:
    'Clients select ONYXSTRONG WORKS because we combine deep technical expertise with a commitment to delivery excellence in the infrastructure consultancy sector. Our value proposition defines how we work and why clients return for successive projects.',
  pillars: [
    {
      number: '01',
      title: 'Experienced Multidisciplinary Team',
      description:
        'Our professionals span railway engineering, signalling, electrical, civil, structural, survey, and geospatial disciplines — enabling us to address the full technical complexity of integrated infrastructure projects without the need for multiple specialist sub-consultants.',
    },
    {
      number: '02',
      title: 'Railway & Industrial Infrastructure Expertise',
      description:
        'We focus exclusively on railway and infrastructure engineering, ensuring that our technical knowledge is deep, current, and aligned with the specific challenges of Railway Authority approvals, industrial siding projects, and large-scale infrastructure programmes.',
    },
    {
      number: '03',
      title: 'Standards Compliance — Railways & IRC',
      description:
        'All deliverables are prepared in strict accordance with Indian Railways standards, IRC codes, and applicable regulatory specifications. This commitment to compliance reduces revision cycles and accelerates the approval process for our clients.',
    },
    {
      number: '04',
      title: 'Accurate Deliverables & Fast Turnaround',
      description:
        'We understand that project timelines are critical. Our workflows are structured to deliver accurate, complete, and fully checked engineering documentation within tight timeframes, providing clients with a competitive advantage in project execution.',
    },
    {
      number: '05',
      title: 'End-to-End Project Support',
      description:
        'From initial DPR and feasibility through to construction support and as-built documentation, we provide continuous technical support across every stage of the project lifecycle, ensuring consistency and accountability from inception to completion.',
    },
  ],
}

export const VISION_MISSION = {
  title: 'Our Vision, Mission & Areas of Expertise',
  visionTitle: 'Our Vision',
  visionText:
    'To become a trusted engineering consultancy partner delivering innovative, sustainable, and technically advanced infrastructure solutions for railways, roads, and industrial development — recognised for our quality, integrity, and commitment to nation-building infrastructure.',
  missionTitle: 'Our Mission',
  missionPoints: [
    'To provide reliable and efficient engineering consultancy services that meet the highest professional standards.',
    "To deliver technically optimised and economically viable infrastructure solutions tailored to each client's operational needs.",
    'To maintain uncompromising standards of quality, safety, and professionalism across every project and deliverable.',
  ],
  areasTitle: 'Areas of Expertise',
  areas: [
    'Railway Siding Projects',
    'Industrial Rail Connectivity',
    'Railway Yard Engineering',
    'Signalling & Interlocking',
    'Roads & Highway Infrastructure',
    'Bridges & Structures',
    'Topographical & DGPS Surveys',
    'Detailed Project Reports (DPR)',
  ],
  proposalBanner:
    'To discuss your project requirements or to request a technical proposal, contact ONYXSTRONG WORKS PRIVATE LIMITED — your trusted partner for railway, road, and infrastructure engineering consultancy.',
}
