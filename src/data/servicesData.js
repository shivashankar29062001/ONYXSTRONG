import heroPanoramicImg from '../../assets/hero-panoramic.webp'
import heroCorridorImg from '../../assets/hero-rail-corridor.webp'
import aboutTeamImg from '../../assets/about-team-work.webp'
import sidingYardImg from '../../assets/railway-siding-yard.webp'
import trackLayingImg from '../../assets/track-laying.webp'
import signallingMastImg from '../../assets/signalling-mast.webp'
import signallingInterlockingImg from '../../assets/signalling-interlocking.webp'
import controlRoomImg from '../../assets/interlocking-control-room.webp'
import oheElectrificationImg from '../../assets/ohe-electrification.webp'
import oheTrackImg from '../../assets/ohe-track.png'
import highwayCorridorImg from '../../assets/highway-corridor.webp'
import roadWorksImg from '../../assets/road-works.png'
import railwayBridgeArchImg from '../../assets/railway-bridge-arch.webp'
import bridgeViaductImg from '../../assets/bridge-viaduct.webp'
import bridgeRobEngineeringImg from '../../assets/bridge-rob-engineering.jpg'
import bridgeCulvertHydraulicImg from '../../assets/bridge-culvert-hydraulic.jpg'
import bridgeSteelSubstructureImg from '../../assets/bridge-steel-substructure.jpg'
import droneSurveyImg from '../../assets/drone-survey-terrain.webp'
import {
  RAILWAY_ENGINEERING,
  SIGNALLING_TELECOM,
  ELECTRICAL_ROADS,
  BRIDGES_STRUCTURES,
  SURVEY_GEOSPATIAL,
} from './siteContent'

export const SERVICES_NAV_ITEMS = [
  {
    slug: 'railway-engineering',
    name: 'Railway Engineering',
    shortDesc: 'Alignment geometry, sidings, yards & DPRs.',
    iconName: 'TrainTrack',
  },
  {
    slug: 'signalling-telecom',
    name: 'Signalling & Telecom',
    shortDesc: 'Interlocking plans, route charts & circuit diagrams.',
    iconName: 'Radio',
  },
  {
    slug: 'electrical-ohe',
    name: 'Electrical & OHE',
    shortDesc: 'Overhead electrification, cabling & illumination.',
    iconName: 'Zap',
  },
  {
    slug: 'roads-highways',
    name: 'Roads & Highways',
    shortDesc: 'Road geometry, pavement, drainage & DPRs.',
    iconName: 'Route',
  },
  {
    slug: 'bridges-structures',
    name: 'Bridges & Structures',
    shortDesc: 'Railway bridges, ROB/RUB, culverts & RCC design.',
    iconName: 'Landmark',
  },
  {
    slug: 'survey-geospatial',
    name: 'Survey & Geospatial',
    shortDesc: 'Drone/UAV, DGPS, Total Station & GIS mapping.',
    iconName: 'Compass',
  },
]

export const SERVICES_DETAIL_MAP = {
  'railway-engineering': {
    slug: 'railway-engineering',
    eyebrow: 'Core Railway Practice',
    title: RAILWAY_ENGINEERING.title,
    intro: RAILWAY_ENGINEERING.intro,
    closingNote: RAILWAY_ENGINEERING.closing,
    heroImage: {
      src: sidingYardImg,
      alt: 'Multi-track railway siding yard with turnout switches and concrete sleepers',
    },
    groups: RAILWAY_ENGINEERING.columns.map((col) => ({
      code: col.code,
      title: col.title,
      items: col.items.map((item) => ({ title: item })),
    })),
    gallery: [
      {
        src: trackLayingImg,
        alt: 'Precision ballasted railway track alignment on concrete sleepers',
        caption: 'Alignment & Track Geometry',
      },
      {
        src: heroCorridorImg,
        alt: 'Multi-track railway corridor and industrial rail connectivity',
        caption: 'Industrial Rail Connectivity',
      },
      {
        src: heroPanoramicImg,
        alt: 'Sweeping multi-track railway and highway interchange corridor',
        caption: 'Corridor & Yard Integration',
      },
    ],
  },

  'signalling-telecom': {
    slug: 'signalling-telecom',
    eyebrow: SIGNALLING_TELECOM.subtitle,
    title: SIGNALLING_TELECOM.title,
    intro: SIGNALLING_TELECOM.paragraphs[0],
    secondaryText: SIGNALLING_TELECOM.paragraphs[1],
    complianceNote: SIGNALLING_TELECOM.complianceNote,
    heroImage: {
      src: signallingMastImg,
      alt: 'Trackside railway signal mast displaying green and amber aspects',
    },
    groups: [
      {
        code: 'S&T',
        title: 'Signalling & Interlocking Deliverables',
        items: SIGNALLING_TELECOM.cards.map((card) => ({
          title: card.title,
          description: card.description,
        })),
      },
    ],
    gallery: [
      {
        src: controlRoomImg,
        alt: 'Electronic interlocking control room with track routing wall display',
        caption: 'Electronic Interlocking Control',
      },
      {
        src: signallingInterlockingImg,
        alt: 'Trackside colour-light railway signal and wayside relay cabinet',
        caption: 'Trackside Signal & Equipment Housing',
      },
      {
        src: aboutTeamImg,
        alt: 'Engineers reviewing railway interlocking schematics and CAD layouts',
        caption: 'Design Review & Sanction Documentation',
      },
    ],
  },

  'electrical-ohe': {
    slug: 'electrical-ohe',
    eyebrow: 'Traction & Power Systems',
    title: ELECTRICAL_ROADS.panels[0].title,
    intro: ELECTRICAL_ROADS.intro,
    heroImage: {
      src: oheElectrificationImg,
      alt: '25kV railway overhead electrification portal frames and catenary wires',
    },
    groups: [
      {
        code: 'OHE',
        title: 'Electrical & OHE Scope',
        items: ELECTRICAL_ROADS.panels[0].items.map((item) => ({ title: item })),
      },
    ],
    gallery: [
      {
        src: oheTrackImg,
        alt: 'Overhead railway electrification masts beside curved ballasted track',
        caption: 'OHE Mast & Catenary Coordination',
      },
      {
        src: heroCorridorImg,
        alt: 'Electrified multi-track railway corridor in morning daylight',
        caption: 'Electrified Yard & Corridor Systems',
      },
    ],
  },

  'roads-highways': {
    slug: 'roads-highways',
    eyebrow: 'Highway & Pavement Engineering',
    title: ELECTRICAL_ROADS.panels[1].title,
    intro: ELECTRICAL_ROADS.intro,
    heroImage: {
      src: highwayCorridorImg,
      alt: 'Curved multi-lane highway corridor with landscaped median and drainage channels',
    },
    groups: [
      {
        code: 'IRC',
        title: 'Roads & Highway Scope',
        items: ELECTRICAL_ROADS.panels[1].items.map((item) => ({ title: item })),
      },
    ],
    gallery: [
      {
        src: roadWorksImg,
        alt: 'Multi-lane highway construction and pavement works',
        caption: 'Pavement & Highway Construction Support',
      },
      {
        src: heroPanoramicImg,
        alt: 'Elevated highway interchange and rail corridor alignment',
        caption: 'Interchange & Corridor Integration',
      },
    ],
  },

  'bridges-structures': {
    slug: 'bridges-structures',
    eyebrow: 'Structural Engineering',
    title: BRIDGES_STRUCTURES.title,
    intro: BRIDGES_STRUCTURES.paragraphs[0],
    secondaryText: BRIDGES_STRUCTURES.paragraphs[1],
    complianceNote:
      'Every bridge and structural scheme is engineered in accordance with IRS Bridge Rules, IRC:6 / IRC:112 / IRC:78, RDSO standard drawings, and BIS seismic codes for Railway Authority approval and contractor tendering.',
    heroImage: {
      src: bridgeRobEngineeringImg,
      alt: 'Modern reinforced concrete Road Over Bridge and steel-girder railway bridge spanning an electrified multi-track corridor',
    },
    highlights: [
      { label: 'Core Deliverables', value: 'GADs & Working Drawings' },
      { label: 'Analysis Suite', value: 'STAAD.Pro & Civil 3D' },
      { label: 'Design Codes', value: 'IRS, IRC & IS Standards' },
      { label: 'Sanction Readiness', value: 'Railway & PWD Approvals' },
    ],
    groups: [
      {
        code: 'STR',
        title: 'Structural & Bridge Capabilities',
        items: [
          {
            title: BRIDGES_STRUCTURES.cards[0].title,
            description: BRIDGES_STRUCTURES.cards[0].description,
            bullets: [
              'Minor & major bridge General Arrangement Drawings (GADs)',
              'Hydrological study, HFL estimation & scour depth analysis',
              'Abutment, pier, bearing pedestal & seismic arrester detailing',
            ],
            image: railwayBridgeArchImg,
            imageAlt: 'Major steel truss and concrete pier railway bridge spanning a river valley',
          },
          {
            title: BRIDGES_STRUCTURES.cards[1].title,
            description: BRIDGES_STRUCTURES.cards[1].description,
            bullets: [
              'Level crossing elimination & OHE vertical/horizontal clearances',
              'Railway span & approach viaduct coordination with PWD / NHAI',
              'Box-pushing & precast segmental RUB construction drawings',
            ],
            image: bridgeRobEngineeringImg,
            imageAlt: 'Modern reinforced concrete Road Over Bridge crossing over an electrified railway corridor',
          },
          {
            title: BRIDGES_STRUCTURES.cards[2].title,
            description: BRIDGES_STRUCTURES.cards[2].description,
            bullets: [
              'Single & multi-cell RCC box culverts under high embankments',
              'NP3 / NP4 pipe culverts, headwalls, wing walls & aprons',
              'Hydraulic adequacy checks & earth-pressure load combinations',
            ],
            image: bridgeCulvertHydraulicImg,
            imageAlt: 'Three-cell reinforced concrete box culvert with flared wing walls and drainage channel',
          },
          {
            title: BRIDGES_STRUCTURES.cards[3].title,
            description: BRIDGES_STRUCTURES.cards[3].description,
            bullets: [
              'Open, raft, bored cast-in-situ pile & well foundation designs',
              'Steel & RCC retaining walls, breast walls & approach structures',
              '3D STAAD.Pro analysis, Bar Bending Schedules (BBS) & BOQs',
            ],
            image: bridgeSteelSubstructureImg,
            imageAlt: 'Reinforced concrete hammerhead piers, elastomeric bearings, and steel plate girders',
          },
        ],
      },
    ],
    schematic: true,
    typologies: [
      {
        name: 'PSC I-Girder & Box Girder',
        spanRange: '18 m – 45 m',
        loading: '25T / MBG / IRC Class 70R',
        application: 'Major river bridges, approach viaducts & multi-span flyovers',
        notes:
          'Pre-stressed concrete girders optimised for rapid precast erection, minimal deflection, and long-term durability in aggressive environments.',
      },
      {
        name: 'Open-Web Steel Truss',
        spanRange: '30.5 m – 76.2 m',
        loading: '25T / DFC Heavy Haul',
        application: 'Long-span railway river crossings & deep gorge alignments',
        notes:
          'RDSO-compliant through and semi-through steel truss spans engineered for high fatigue resistance and skewed river crossings.',
      },
      {
        name: 'Composite Steel-Concrete',
        spanRange: '12 m – 36 m',
        loading: 'IRS / IRC Class A & 70R',
        application: 'ROB main railway spans over live electrified tracks',
        notes:
          'Lightweight steel plate girders with cast-in-situ RCC deck slabs, enabling fast launching during short railway traffic blocks.',
      },
      {
        name: 'RCC Box & Pipe Culverts',
        spanRange: '1.2 m – 10 m (Multi-Cell)',
        loading: 'Embankment + 25T Axle',
        application: 'Minor waterways, RUBs & trenchless box-pushing',
        notes:
          'Closed-frame RCC box and NP3/NP4 pipe culverts designed for full hydraulic discharge, scour protection, and high earth-fill loads.',
      },
    ],
    standards: [
      {
        code: 'IRS Codes',
        title: 'Indian Railways Bridge Rules & Codes',
        detail:
          'Full compliance with IRS Bridge Rules, IRS Concrete Bridge Code, IRS Steel Bridge Code, and IRS Substructure & Foundation Code for 25T and DFC axle loadings.',
      },
      {
        code: 'IRC Guidelines',
        title: 'Indian Roads Congress Standards',
        detail:
          'Adherence to IRC:6 (Loads & Stresses), IRC:112 (Concrete Road Bridges), IRC:24 (Steel Bridges), and IRC:78 (Foundations & Substructure) for ROB/RUB approaches.',
      },
      {
        code: 'RDSO & IS Codes',
        title: 'RDSO Drawings & BIS Seismic Standards',
        detail:
          'Integration of RDSO standard span drawings with IS 456, IS 800, IS 1893 (Seismic), and IS 2911 (Pile Foundations) for statutory proof-checking.',
      },
    ],
    workflow: [
      {
        step: '01',
        title: 'Topographic & Hydrological Input',
        detail:
          'Integrating DGPS / Total Station contours, geotechnical borehole logs, and catchment hydrology to establish founding strata, HFL, and waterway requirements.',
      },
      {
        step: '02',
        title: 'Span Arrangement & GAD Approval',
        detail:
          'Preparing optimised General Arrangement Drawings (GADs) with vertical/horizontal and OHE clearances for Railway Authority & PWD sanction.',
      },
      {
        step: '03',
        title: '3D Structural Analysis & Design',
        detail:
          'Running STAAD.Pro structural models across dead, live (MBG / 25T / IRC Class 70R), braking, centrifugal, wind, and seismic load combinations.',
      },
      {
        step: '04',
        title: 'Working Drawings, BBS & Tendering',
        detail:
          'Issuing construction-ready reinforcement drawings, Bar Bending Schedules (BBS), structural design reports, and BOQs for contractor tendering.',
      },
    ],
    deliverables: [
      'General Arrangement Drawings (GADs) for Railway & Highway Sanctions',
      'Structural Design Basis Reports (DBR) & STAAD.Pro Calculation Packages',
      'Foundation & Substructure Drawings (Open, Pile & Well Foundations)',
      'Superstructure Working Drawings (PSC, RCC, Composite & Steel Truss)',
      'Box Culvert, Pipe Culvert & Cross-Drainage Hydraulic/Structural Drawings',
      'Bar Bending Schedules (BBS), Material Schedules & Tender BOQ Estimates',
    ],
    closingNote:
      'From hydraulic sizing and foundation engineering to proof-checked GADs and Bar Bending Schedules, our structural team delivers construction-ready packages built for safety, longevity, and faster regulatory clearances.',
    gallery: [
      {
        src: railwayBridgeArchImg,
        alt: 'Steel truss and concrete pier railway bridge spanning a green river valley',
        caption: 'Major & Minor Railway Bridges',
      },
      {
        src: bridgeCulvertHydraulicImg,
        alt: 'Three-cell reinforced concrete box culvert with flared wing walls beneath a railway embankment',
        caption: 'Multi-Cell Box Culverts & Cross Drainage',
      },
      {
        src: bridgeSteelSubstructureImg,
        alt: 'Reinforced concrete hammerhead piers, elastomeric bearings, and steel plate-girder superstructure',
        caption: 'Piers, Bearings & Steel Superstructures',
      },
    ],
  },

  'survey-geospatial': {
    slug: 'survey-geospatial',
    eyebrow: 'Field Capture & GIS Intelligence',
    title: SURVEY_GEOSPATIAL.title,
    intro: SURVEY_GEOSPATIAL.fieldSurveys.paragraphs[0],
    secondaryText: `${SURVEY_GEOSPATIAL.fieldSurveys.paragraphs[1]} ${SURVEY_GEOSPATIAL.geospatial.intro}`,
    heroImage: {
      src: droneSurveyImg,
      alt: 'Surveying quadcopter UAV flying above a rail and highway alignment corridor',
    },
    groups: [
      {
        code: 'FLD',
        title: SURVEY_GEOSPATIAL.fieldSurveys.title,
        items: SURVEY_GEOSPATIAL.fieldSurveys.items.map((item) => ({
          title: item.title,
          description: item.description,
        })),
      },
      {
        code: 'GIS',
        title: SURVEY_GEOSPATIAL.geospatial.title,
        items: SURVEY_GEOSPATIAL.geospatial.items.map((item) => ({
          title: item.title,
          description: item.description,
        })),
      },
    ],
    gallery: [
      {
        src: aboutTeamImg,
        alt: 'Geospatial and CAD mapping workstation with terrain models',
        caption: 'AutoCAD, Civil 3D & ArcGIS Outputs',
      },
      {
        src: trackLayingImg,
        alt: 'Corridor ground control along ballasted railway alignment',
        caption: 'Alignment & Corridor Mapping',
      },
      {
        src: sidingYardImg,
        alt: 'Topographic railway yard layout for boundary surveys',
        caption: 'Topographic Yard & Siding Surveys',
      },
    ],
  },
}
