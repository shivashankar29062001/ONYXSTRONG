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
      objectPosition: 'center center',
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
      objectPosition: 'center 25%',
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
      objectPosition: 'center 38%',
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
      objectPosition: 'center 48%',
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
    heroImage: {
      src: railwayBridgeArchImg,
      alt: 'Steel truss and concrete pier railway bridge spanning a green river valley',
      objectPosition: 'center 45%',
    },
    groups: [
      {
        code: 'STR',
        title: 'Structural & Bridge Capabilities',
        items: BRIDGES_STRUCTURES.cards.map((card) => ({
          title: card.title,
          description: card.description,
        })),
      },
    ],
    gallery: [
      {
        src: bridgeViaductImg,
        alt: 'Concrete-pier and steel-girder railway viaduct structure',
        caption: 'Railway Bridges & Viaducts',
      },
      {
        src: highwayCorridorImg,
        alt: 'Concrete-lined roadside drainage and culvert structures',
        caption: 'Culverts & Cross Drainage',
      },
      {
        src: heroPanoramicImg,
        alt: 'Elevated concrete flyover bridge crossing next to rail tracks',
        caption: 'ROB / RUB Crossing Structures',
      },
    ],
  },

  'survey-geospatial': {
    slug: 'survey-geospatial',
    eyebrow: 'Field Capture & GIS Intelligence',
    title: SURVEY_GEOSPATIAL.title,
    intro: SURVEY_GEOSPATIAL.fieldSurveys.paragraphs[0],
    secondaryText: `${SURVEY_GEOSPATIAL.fieldSurveys.paragraphs[1]} ${SURVEY_GEOSPATIAL.geospatial.intro}`,
    heroAlign: 'right',
    heroImage: {
      src: droneSurveyImg,
      alt: 'Surveying quadcopter UAV flying above a rail and highway alignment corridor',
      objectPosition: 'center 32%',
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
