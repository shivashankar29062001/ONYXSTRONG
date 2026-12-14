
import React, { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import trackLayingImg from '../../assets/track-laying.webp'
import sidingYardImg from '../../assets/railway-siding-yard.webp'
import railCorridorImg from '../../assets/hero-rail-corridor.webp'

import {
  ArrowRight,
  Check,
  TrainTrack,
  Building2,
  Mail,
  Phone,
  MapPin,
  Globe,
  FileText,
  Ruler,
  Network,
  ChevronRight,
  ArrowUpRight,
  ClipboardCheck
} from 'lucide-react'

// =====================================================
// COMPANY INFORMATION
// =====================================================

const company = {
  name: 'ONYXSTRONG WORKS',
  fullName: 'ONYXSTRONG WORKS PRIVATE LIMITED',
  email: 'Info@onyxstrongworks.in',
  phone: '+91-87995-16691',
  alternatePhone: '+91-40318-64461',
  website: 'www.onyxstrongworks.in'
}

// =====================================================
// RAILWAY ENGINEERING SERVICES
// =====================================================

const services = [
  {
    id: 'alignment',
    number: '01',
    title: 'Alignment & Geometry',
    short: 'Precision railway alignment and track geometry engineering.',
    image:
      trackLayingImg,
    description:
      'We provide comprehensive railway alignment and track geometry design services, ensuring safe, efficient and standards-compliant railway infrastructure.',
    items: [
      'Alignment Plans & Longitudinal Profiles',
      'Track Geometry Design',
      'L-Sections & Cross Sections',
      'GAD Drawings'
    ],
    details: [
      {
        title: 'Alignment Plans & Longitudinal Profiles',
        text: 'Detailed horizontal and vertical railway alignment plans, gradients, curves and longitudinal profiles for reliable railway infrastructure.'
      },
      {
        title: 'Track Geometry Design',
        text: 'Engineering of track parameters, curves, transitions, gradients and track layouts to support safe and efficient railway operations.'
      },
      {
        title: 'L-Sections & Cross Sections',
        text: 'Detailed longitudinal and cross-sectional drawings showing formation levels, earthwork requirements and track profiles.'
      },
      {
        title: 'GAD Drawings',
        text: 'General Arrangement Drawings for engineering review, coordination and construction planning.'
      }
    ]
  },
  {
    id: 'yard',
    number: '02',
    title: 'Yard & Siding Planning',
    short: 'Efficient railway yard layouts and siding design solutions.',
    image:
      sidingYardImg,
    description:
      'We design and optimise railway yards and industrial sidings to improve operational efficiency, connectivity and railway logistics.',
    items: [
      'Railway Siding Detailed Design',
      'Yard Planning & Optimisation',
      'Loop Line & Marshalling Yard',
      'Station Yard Remodelling'
    ],
    details: [
      {
        title: 'Railway Siding Detailed Design',
        text: 'End-to-end siding layouts, track arrangements, design drawings and engineering documentation for industrial connectivity.'
      },
      {
        title: 'Yard Planning & Optimisation',
        text: 'Optimised yard layouts that support efficient train movement, operational flexibility and future expansion.'
      },
      {
        title: 'Loop Line & Marshalling Yard',
        text: 'Planning and engineering of loop lines and marshalling yards for improved railway movement and handling capacity.'
      },
      {
        title: 'Station Yard Remodelling',
        text: 'Station yard layout improvements, track reconfiguration and engineering proposals for better operational performance.'
      }
    ]
  },
  {
    id: 'connectivity',
    number: '03',
    title: 'Connectivity & Documentation',
    short: 'Industrial rail connectivity and complete engineering documentation.',
    image:
      railCorridorImg,
    description:
      'We provide industrial railway connectivity planning and technical documentation to support project approvals and execution.',
    items: [
      'Industrial Rail Connectivity Planning',
      'Track Linking & Point/Crossing Layouts',
      'DPR Preparation',
      'BOQ & Quantity Estimation'
    ],
    details: [
      {
        title: 'Industrial Rail Connectivity Planning',
        text: 'Engineering solutions for connecting industrial facilities, logistics terminals and manufacturing units with existing railway networks.'
      },
      {
        title: 'Track Linking & Point/Crossing Layouts',
        text: 'Detailed track linking, turnout arrangements, point and crossing layouts for safe railway connectivity.'
      },
      {
        title: 'DPR Preparation',
        text: 'Detailed Project Reports with technical scope, project requirements and engineering documentation.'
      },
      {
        title: 'BOQ & Quantity Estimation',
        text: 'Quantity calculations, engineering estimates and Bill of Quantities preparation for project planning.'
      }
    ]
  }
]

const gallery = [
  {
    title: 'Alignment & Track Geometry',
    image: services[0].image,
    service: 'alignment'
  },
  {
    title: 'Railway Yard & Siding',
    image: services[1].image,
    service: 'yard'
  },
  {
    title: 'Industrial Rail Connectivity',
    image: services[2].image,
    service: 'connectivity'
  }
]

const processSteps = [
  {
    number: '01',
    title: 'Requirement Study',
    text: 'Understand client requirements and project scope.'
  },
  {
    number: '02',
    title: 'Engineering Design',
    text: 'Prepare engineering layouts and detailed designs.'
  },
  {
    number: '03',
    title: 'Technical Review',
    text: 'Review technical drawings and documentation.'
  },
  {
    number: '04',
    title: 'Final Deliverables',
    text: 'Provide project-ready engineering documents.'
  }
]

// =====================================================
// MAIN COMPONENT
// =====================================================

export default function RailwayEngineering() {
  const navigate = useNavigate()
  const { serviceId } = useParams()

  const [form, setForm] = useState({
    name: '',
    organisation: '',
    email: '',
    phone: '',
    expertise: 'Railway Siding Projects',
    requirements: ''
  })


  const selectedService = services.find(
    service => service.id === serviceId
  )

  const goToProposal = () => {
    navigate('/services/railway-engineering/proposal')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const goToService = id => {
    navigate(`/services/railway-engineering/${id}`)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const goHome = () => {
    navigate('/services/railway-engineering')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const updateForm = e => {
    const { name, value } = e.target

    setForm(previous => ({
      ...previous,
      [name]: value
    }))
  }

  const submitEnquiry = e => {
    e.preventDefault()

    const subject = encodeURIComponent(
      `Engineering Enquiry - ${form.expertise}`
    )

    const body = encodeURIComponent(
      `Name: ${form.name}
Organisation: ${form.organisation}
Email: ${form.email}
Phone: ${form.phone}
Expertise: ${form.expertise}

Project Requirements:
${form.requirements}`
    )

    window.location.href =
      `mailto:${company.email}?subject=${subject}&body=${body}`
  }

  const isProposal = window.location.pathname.endsWith('/proposal')

  return (
    <div className="railway-page">
      <style>{styles}</style>

      {/* OPTIONAL BREADCRUMB */}

      {(selectedService || isProposal) && (
        <div className="railway-breadcrumb">
          <button onClick={goHome}>Home</button>
          <ChevronRight size={15} />
          <button onClick={goHome}>Railway Engineering</button>

          {selectedService && (
            <>
              <ChevronRight size={15} />
              <span>{selectedService.title}</span>
            </>
          )}

          {isProposal && (
            <>
              <ChevronRight size={15} />
              <span>Technical Proposal</span>
            </>
          )}
        </div>
      )}

      {/* HOME PAGE */}

      {!selectedService && !isProposal && (
        <HomePage
          navigate={goToService}
          goToProposal={goToProposal}
        />
      )}

      {/* SERVICE DETAIL PAGE */}

      {selectedService && (
        <ServicePage
          service={selectedService}
          navigate={goToService}
          goToProposal={goToProposal}
        />
      )}

      {/* PROPOSAL PAGE */}

      {isProposal && (
        <ProposalPage
          form={form}
          updateForm={updateForm}
          submitEnquiry={submitEnquiry}
        />
      )}
    </div>
  )
}

// =====================================================
// HOME PAGE
// =====================================================

function HomePage({ navigate, goToProposal }) {
  return (
    <main>
      {/* HERO SECTION */}

      <section className="rail-hero">
        <div className="rail-hero-overlay" />

        <div className="rail-hero-content">

          <div className="rail-tags">
            <span>RAILWAYS</span>
            <span>ROADS</span>
            <span>INFRASTRUCTURE</span>
          </div>

          <div className="rail-eyebrow">
            <TrainTrack size={17} />
            MULTIDISCIPLINARY ENGINEERING
          </div>

          <h1>
            Engineering
            <br />
            railways, roads
            <br />
            and infrastructure
            <br />
            <span>across India.</span>
          </h1>

          <p>
            Engineering Consultancy for Railways, Roads &
            Infrastructure — delivering technically sound,
            cost-effective, and standards-compliant solutions
            for railway sidings, industrial corridors, roads,
            bridges, and associated infrastructure across India.
          </p>

          <div className="rail-hero-actions">
            <button
              className="rail-primary-btn"
              onClick={goToProposal}
            >
              Request a proposal
              <ArrowRight size={18} />
            </button>

            <button
              className="rail-outline-btn"
              onClick={() =>
                document.getElementById('rail-services')?.scrollIntoView({
                  behavior: 'smooth'
                })
              }
            >
              Explore services
              <ArrowRight size={17} />
            </button>
          </div>

          <div className="rail-company-email">
            <Building2 size={17} />
            {company.fullName}
            <span>•</span>
            <a href={`mailto:${company.email}`}>
              {company.email}
            </a>
          </div>
        </div>

        <div className="rail-hero-side-image">
          <img
            src={services[0].image}
            alt="Railway infrastructure"
          />
        </div>

        <div className="rail-side-marker">
          <TrainTrack size={22} />
          <div />
          <span>01</span>
        </div>

        <div className="rail-hero-bottom">
          ENGINEERING THE FUTURE OF CONNECTIVITY
        </div>
      </section>

      {/* ENGINEERING SERVICES */}

      <section
        className="rail-section rail-intro"
        id="rail-services"
        data-station="02"
        data-station-label="Railway Engineering"
        data-railway-pin="true"
      >
        <div className="rail-section-heading">

          <div className="rail-eyebrow">
            <TrainTrack size={17} />
            OUR ENGINEERING EXPERTISE
          </div>

          <h2>
            Railway Engineering
            <br />
            & Detailed Design
          </h2>

          <p>
            Our railway engineering practice forms the cornerstone
            of our consultancy offering. We provide end-to-end
            technical consultancy for the planning, geometric design,
            and detailed engineering of railway sidings, yard
            infrastructure, and industrial rail connectivity.
            Every engagement is driven by rigorous adherence to
            Indian Railways standards and client-specific
            operational requirements.
          </p>
        </div>

        <div className="rail-service-grid">
          {services.map(service => (
            <article
              className="rail-service-card"
              key={service.id}
            >
              <div className="rail-card-top">
                <span>{service.number}</span>
                <span className="rail-green-dot" />
              </div>

              <h3>{service.title}</h3>

              <p className="rail-card-short">
                {service.short}
              </p>

              <div className="rail-service-list">
                {service.items.map(item => (
                  <div className="rail-service-item" key={item}>
                    <Check size={17} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <button
                className="rail-card-link"
                onClick={() => navigate(service.id)}
              >
                Explore service
                <ArrowRight size={17} />
              </button>
            </article>
          ))}
        </div>

        <p className="rail-bottom-description">
          From initial concept through to construction-ready
          drawing packages, our railway design team ensures
          every submission meets the technical scrutiny of
          Railway Authorities, enabling smoother approvals
          and faster project execution for our clients.
        </p>
      </section>

      {/* ENGINEERING GALLERY */}

      <section className="rail-section rail-highlights">

        <div className="rail-highlight-heading">
          <div>
            <div className="rail-eyebrow">
              DISCIPLINE VISUALS
            </div>

            <h2>Engineering Scope Highlights</h2>

            <p>
              Explore our railway engineering capabilities
              across different technical disciplines.
            </p>
          </div>

          <button
            className="rail-primary-btn"
            onClick={goToProposal}
          >
            Discuss your project
            <ArrowRight size={18} />
          </button>
        </div>

        <div className="rail-gallery-grid">
          {gallery.map(item => (
            <button
              className="rail-gallery-card"
              key={item.title}
              onClick={() => navigate(item.service)}
            >
              <img src={item.image} alt={item.title} />

              <div className="rail-gallery-overlay">
                <span>{item.title}</span>
                <ArrowUpRight size={23} />
              </div>
            </button>
          ))}
        </div>

        {/* OTHER SERVICES */}

        <div className="rail-other-services">
          <div className="rail-eyebrow">
            OUR CAPABILITIES
          </div>

          <h3>Explore Other Engineering Services</h3>

          <div className="rail-other-grid">
            {[
              'Signalling & Telecom',
              'Electrical & OHE',
              'Roads & Highways',
              'Bridges & Structures',
              'Survey & Geospatial'
            ].map(item => (
              <button
                key={item}
                onClick={goToProposal}
              >
                {item}
                <ArrowRight size={16} />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* PROPOSAL STRIP */}

      <section className="rail-proposal-strip">
        <div>
          <div className="rail-eyebrow">
            LET'S WORK TOGETHER
          </div>

          <h2>Have a project in mind?</h2>

          <p>
            Connect with our engineering consultancy team
            to discuss your project requirements.
          </p>
        </div>

        <button
          className="rail-primary-btn"
          onClick={goToProposal}
        >
          Request a technical proposal
          <ArrowRight size={18} />
        </button>
      </section>
    </main>
  )
}

// =====================================================
// SERVICE DETAIL PAGE
// =====================================================

function ServicePage({ service, navigate, goToProposal }) {
  return (
    <main>

      <section className="rail-detail-hero">

        <div className="rail-detail-text">
          <div className="rail-eyebrow">
            RAILWAY ENGINEERING / {service.number}
          </div>

          <h1>{service.title}</h1>

          <p>{service.description}</p>

          <button
            className="rail-primary-btn"
            onClick={goToProposal}
          >
            Discuss your project
            <ArrowRight size={18} />
          </button>
        </div>

        <div className="rail-detail-image">
          <img src={service.image} alt={service.title} />
        </div>
      </section>

      {/* SCOPE OF WORK */}

      <section className="rail-section rail-detail-section">

        <div className="rail-eyebrow">
          OUR SCOPE OF WORK
        </div>

        <h2>Engineering Services & Deliverables</h2>

        <p className="rail-detail-intro">
          Our team delivers detailed engineering solutions
          designed around project requirements, technical
          standards and operational objectives.
        </p>

        <div className="rail-detail-grid">
          {service.details.map((detail, index) => (
            <article
              className="rail-detail-card"
              key={detail.title}
            >
              <span className="rail-detail-number">
                0{index + 1}
              </span>

              <div className="rail-detail-icon">
                {index === 0 && <Ruler size={22} />}
                {index === 1 && <Network size={22} />}
                {index === 2 && <FileText size={22} />}
                {index === 3 && <ClipboardCheck size={22} />}
              </div>

              <h3>{detail.title}</h3>

              <p>{detail.text}</p>

              <Check
                className="rail-detail-check"
                size={20}
              />
            </article>
          ))}
        </div>
      </section>

      {/* PROCESS */}

      <section className="rail-process-section">

        <div className="rail-section">

          <div className="rail-eyebrow">
            OUR APPROACH
          </div>

          <h2>From Concept to Construction</h2>

          <div className="rail-process-grid">
            {processSteps.map(step => (
              <article
                className="rail-process-card"
                key={step.number}
              >
                <span>{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* RELATED SERVICES */}

      <section className="rail-section rail-related-section">

        <div className="rail-eyebrow">
          DISCOVER MORE
        </div>

        <h2>Other Railway Engineering Services</h2>

        <div className="rail-related-grid">
          {services
            .filter(item => item.id !== service.id)
            .map(item => (
              <button
                className="rail-related-card"
                key={item.id}
                onClick={() => navigate(item.id)}
              >
                <img src={item.image} alt={item.title} />

                <div>
                  <h3>{item.title}</h3>
                  <span>
                    Explore service <ArrowRight size={15} />
                  </span>
                </div>
              </button>
            ))}
        </div>

        <div className="rail-proposal-banner">
          <div>
            <h2>Have a railway engineering project?</h2>
            <p>
              Let's discuss your technical requirements.
            </p>
          </div>

          <button
            className="rail-primary-btn"
            onClick={goToProposal}
          >
            Request a proposal
            <ArrowRight size={18} />
          </button>
        </div>
      </section>
    </main>
  )
}

// =====================================================
// PROPOSAL PAGE
// =====================================================

function ProposalPage({ form, updateForm, submitEnquiry }) {
  return (
    <main className="rail-proposal-page">

      <div className="rail-proposal-form-card">

        <div className="rail-eyebrow">
          GET IN TOUCH
        </div>

        <h1>Request a Technical Proposal</h1>

        <p className="rail-form-intro">
          Share your project scope below to prepare an enquiry
          for our engineering consultancy team.
        </p>

        <form onSubmit={submitEnquiry}>

          <div className="rail-form-grid">

            <FormField
              label="FULL NAME *"
              name="name"
              value={form.name}
              onChange={updateForm}
              placeholder="Your name"
              required
            />

            <FormField
              label="ORGANISATION"
              name="organisation"
              value={form.organisation}
              onChange={updateForm}
              placeholder="Company or agency"
            />

            <FormField
              label="EMAIL *"
              name="email"
              value={form.email}
              onChange={updateForm}
              placeholder="you@company.com"
              type="email"
              required
            />

            <FormField
              label="PHONE NUMBER"
              name="phone"
              value={form.phone}
              onChange={updateForm}
              placeholder="+91..."
            />
          </div>

          <label className="rail-form-label">
            AREA OF EXPERTISE
          </label>

          <select
            name="expertise"
            value={form.expertise}
            onChange={updateForm}
          >
            <option>Railway Siding Projects</option>
            <option>Alignment & Geometry</option>
            <option>Yard & Siding Planning</option>
            <option>Industrial Rail Connectivity</option>
            <option>DPR Preparation</option>
            <option>BOQ & Quantity Estimation</option>
            <option>Other Engineering Services</option>
          </select>

          <label className="rail-form-label">
            PROJECT REQUIREMENTS *
          </label>

          <textarea
            name="requirements"
            value={form.requirements}
            onChange={updateForm}
            placeholder="Briefly describe your siding, corridor, survey, or structural engineering scope..."
            required
          />

          <button
            type="submit"
            className="rail-primary-btn rail-submit-btn"
          >
            <Mail size={18} />
            Open Email to {company.email}
          </button>

          <p className="rail-form-note">
            Clicking this button opens your default email app
            with a pre-filled message.
          </p>
        </form>
      </div>

      <ContactCard />
    </main>
  )
}

// =====================================================
// REUSABLE FORM FIELD
// =====================================================

function FormField({
  label,
  name,
  value,
  onChange,
  placeholder,
  type = 'text',
  required = false
}) {
  return (
    <div>
      <label className="rail-form-label">
        {label}
      </label>

      <input
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        type={type}
        required={required}
      />
    </div>
  )
}

// =====================================================
// COMPANY CONTACT CARD
// =====================================================

function ContactCard() {
  return (
    <aside className="rail-contact-card">

      <img
        className="rail-contact-image"
        src={services[1].image}
        alt="Railway engineering project"
      />

      <h2>{company.fullName}</h2>

      <p>
        Engineering Consultancy for Railways, Roads &
        Infrastructure across India.
      </p>

      <div className="rail-contact-row">
        <span><Phone size={19} /></span>
        <div>
          {company.phone}
          <br />
          {company.alternatePhone}
        </div>
      </div>

      <div className="rail-contact-row">
        <span><Mail size={19} /></span>
        <a href={`mailto:${company.email}`}>
          {company.email}
        </a>
      </div>

      <div className="rail-contact-row">
        <span><Globe size={19} /></span>
        <a
          href="https://www.onyxstrongworks.in"
          target="_blank"
          rel="noreferrer"
        >
          {company.website}
        </a>
      </div>

      <div className="rail-contact-row">
        <span><MapPin size={19} /></span>
        <div>
          <strong>SECUNDERABAD OFFICE</strong>
          <br />
          #94, Jawahar Rail Colony, Secunderabad,
          Telangana 500009
        </div>
      </div>

      <div className="rail-contact-row">
        <span><MapPin size={19} /></span>
        <div>
          <strong>MUZAFFARNAGAR OFFICE</strong>
          <br />
          #1258, Radhikapuram, Muzaffarnagar,
          Uttar Pradesh 251001
        </div>
      </div>
    </aside>
  )
}

// =====================================================
// COMPLETE CSS STYLING
// =====================================================

const styles = `

@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Montserrat:wght@500;600;700;800;900&display=swap');

.railway-page {
  --rail-navy: #303f72;
  --rail-green: #11745e;
  --rail-mint: #e5f7f2;
  --rail-light: #f1faf7;
  --rail-border: #b9e6dc;
  --rail-text: #42527e;

  font-family: 'DM Sans', sans-serif;
  color: var(--rail-text);
  background: #fff;
  overflow: hidden;
}

.railway-page * {
  box-sizing: border-box;
}

.railway-page button,
.railway-page input,
.railway-page select,
.railway-page textarea {
  font: inherit;
}

.railway-page button {
  cursor: pointer;
}

.railway-page img {
  display: block;
  max-width: 100%;
}

.railway-page h1,
.railway-page h2,
.railway-page h3 {
  font-family: 'Montserrat', sans-serif;
}

.railway-page a {
  text-decoration: none;
}

/* BREADCRUMB */

.railway-breadcrumb {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  padding: 16px 7%;
  color: var(--rail-green);
  font-size: 13px;
  background: #f8fcfa;
}

.railway-breadcrumb button {
  background: transparent;
  color: var(--rail-text);
}

.railway-breadcrumb span {
  font-weight: 700;
}

/* BUTTONS */

.rail-primary-btn,
.rail-outline-btn {
  display: inline-flex;
  justify-content: center;
  align-items: center;
  gap: 12px;
  border-radius: 50px;
  padding: 16px 27px;
  font-weight: 800;
  transition: all .3s ease;
}

.rail-primary-btn {
  background: var(--rail-green);
  color: white;
  border: 1px solid var(--rail-green);
}

.rail-primary-btn:hover {
  background: #095b49;
  transform: translateY(-3px);
  box-shadow: 0 8px 20px #11745e35;
}

.rail-outline-btn {
  background: white;
  color: var(--rail-navy);
  border: 1px solid #1caa8c;
}

.rail-outline-btn:hover {
  background: var(--rail-mint);
  transform: translateY(-3px);
}

/* HERO */

.rail-hero {
  min-height: 790px;
  position: relative;
  overflow: hidden;
  background:
    url('${trackLayingImg}')
    center/cover no-repeat;
}

.rail-hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    90deg,
    rgba(255,255,255,.98) 0%,
    rgba(255,255,255,.93) 38%,
    rgba(255,255,255,.65) 68%,
    rgba(255,255,255,.15) 100%
  );
}

.rail-hero-content {
  position: relative;
  z-index: 2;
  max-width: 900px;
  padding: 80px 0 65px 11.5%;
  animation: railFadeUp .9s ease both;
}

.rail-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 22px;
}

.rail-tags span {
  border: 1px solid #9bd7c8;
  background: #e9f8f3e8;
  color: var(--rail-green);
  border-radius: 30px;
  padding: 9px 15px;
  letter-spacing: 1.3px;
  font-size: 11px;
  font-weight: 800;
}

.rail-eyebrow {
  display: flex;
  align-items: center;
  gap: 9px;
  color: var(--rail-green);
  letter-spacing: 2.5px;
  font-size: 12px;
  font-weight: 800;
  margin-bottom: 17px;
}

.rail-hero h1 {
  color: var(--rail-navy);
  font-size: clamp(43px, 5vw, 68px);
  line-height: 1.1;
  letter-spacing: -2px;
  font-weight: 900;
}

.rail-hero h1 span {
  color: var(--rail-green);
}

.rail-hero-content > p {
  max-width: 650px;
  margin-top: 27px;
  font-size: 17px;
  line-height: 1.8;
}

.rail-hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
  margin-top: 32px;
}

.rail-company-email {
  margin-top: 35px;
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 13px;
  padding: 15px 19px;
  border-radius: 15px;
  background: #ffffffdf;
  border: 1px solid var(--rail-border);
  color: var(--rail-green);
  font-size: 12px;
  font-weight: 700;
}

.rail-company-email a {
  color: var(--rail-green);
}

.rail-hero-side-image {
  position: absolute;
  z-index: 2;
  right: 10%;
  top: 20%;
  width: 175px;
  height: 410px;
  border: 4px solid white;
  border-radius: 27px;
  overflow: hidden;
  box-shadow: 0 15px 40px #142b3c30;
  animation: railFadeUp 1.2s ease both;
}

.rail-hero-side-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.rail-side-marker {
  position: absolute;
  top: 20px;
  left: 18px;
  bottom: 20px;
  width: 48px;
  border-radius: 35px;
  background: #ffffffd9;
  border: 1px solid var(--rail-border);
  display: flex;
  align-items: center;
  flex-direction: column;
  padding: 15px 0;
  z-index: 3;
  color: var(--rail-green);
}

.rail-side-marker > div {
  flex: 1;
  width: 3px;
  margin: 15px 0;
  background: repeating-linear-gradient(
    to bottom,
    #65bba7 0px,
    #65bba7 2px,
    transparent 2px,
    transparent 25px
  );
}

.rail-side-marker > span {
  color: white;
  background: var(--rail-green);
  padding: 5px 9px;
  border-radius: 20px;
  font-size: 10px;
}

.rail-hero-bottom {
  position: absolute;
  bottom: 20px;
  right: 7%;
  z-index: 2;
  color: var(--rail-green);
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 2px;
}

/* GENERAL SECTIONS */

.rail-section {
  padding: 90px 7%;
}

.rail-section h2 {
  font-size: clamp(29px, 3.2vw, 43px);
  line-height: 1.2;
  color: var(--rail-navy);
  font-weight: 900;
}

.rail-section-heading {
  max-width: 970px;
}

.rail-section-heading > p {
  line-height: 1.85;
  font-size: 16px;
  margin-top: 22px;
}

/* SERVICE CARDS */

.rail-service-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 25px;
  margin-top: 43px;
}

.rail-service-card {
  display: flex;
  flex-direction: column;
  min-height: 390px;
  padding: 30px;
  background: var(--rail-mint);
  border: 1px solid var(--rail-border);
  border-radius: 22px;
  transition: .35s ease;
  animation: railFadeUp .8s ease both;
}

.rail-service-card:hover {
  transform: translateY(-8px);
  background: #dcf5ed;
  box-shadow: 0 18px 35px #274c5220;
}

.rail-card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.rail-card-top > span:first-child {
  color: white;
  background: var(--rail-green);
  border-radius: 30px;
  padding: 8px 18px;
  font-weight: 800;
}

.rail-green-dot {
  height: 12px;
  width: 12px;
  border-radius: 50%;
  background: #1ba98b;
}

.rail-service-card h3 {
  color: var(--rail-navy);
  font-size: 22px;
  line-height: 1.35;
  margin: 24px 0 10px;
}

.rail-card-short {
  font-size: 13px;
  line-height: 1.7;
  color: var(--rail-text);
  margin-bottom: 16px;
}

.rail-service-list {
  display: grid;
  gap: 13px;
  margin-top: 5px;
  flex: 1;
}

.rail-service-item {
  display: flex;
  align-items: flex-start;
  gap: 11px;
  font-size: 13px;
  line-height: 1.6;
}

.rail-service-item svg {
  flex-shrink: 0;
  color: var(--rail-green);
  margin-top: 2px;
}

.rail-card-link {
  background: transparent;
  color: var(--rail-green);
  font-size: 14px;
  font-weight: 800;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin-top: 27px;
  width: fit-content;
}

.rail-card-link svg {
  transition: transform .3s;
}

.rail-card-link:hover svg {
  transform: translateX(6px);
}

.rail-bottom-description {
  max-width: 1000px;
  line-height: 1.85;
  margin-top: 35px;
}

/* GALLERY */

.rail-highlights {
  background: #fff;
}

.rail-highlight-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 25px;
  margin-bottom: 40px;
}

.rail-highlight-heading p {
  margin-top: 15px;
  line-height: 1.7;
}

.rail-gallery-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 25px;
}

.rail-gallery-card {
  position: relative;
  height: 300px;
  padding: 0;
  border: 1px solid var(--rail-border);
  border-radius: 22px;
  overflow: hidden;
  background: var(--rail-mint);
  text-align: left;
}

.rail-gallery-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform .6s ease;
}

.rail-gallery-card:hover img {
  transform: scale(1.08);
}

.rail-gallery-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 23px;
  color: white;
  font-family: Montserrat, sans-serif;
  font-weight: 800;
  background: linear-gradient(transparent, #101c30df);
}

.rail-gallery-overlay svg {
  flex-shrink: 0;
}

.rail-other-services {
  margin-top: 75px;
  padding: 40px;
  background: var(--rail-light);
  border: 1px solid var(--rail-border);
  border-radius: 24px;
}

.rail-other-services h3 {
  color: var(--rail-navy);
  font-size: 24px;
  margin-bottom: 25px;
}

.rail-other-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 12px;
}

.rail-other-grid button {
  background: white;
  border: 1px solid var(--rail-border);
  border-radius: 15px;
  padding: 16px;
  text-align: left;
  color: var(--rail-navy);
  font-size: 12px;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  transition: .3s;
}

.rail-other-grid button:hover {
  border-color: var(--rail-green);
  color: var(--rail-green);
  transform: translateY(-3px);
}

/* SERVICE DETAIL HERO */

.rail-detail-hero {
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  gap: 50px;
  padding: 75px 7%;
  background: var(--rail-light);
}

.rail-detail-text h1 {
  color: var(--rail-navy);
  font-size: clamp(39px, 4.5vw, 59px);
  line-height: 1.15;
  font-weight: 900;
}

.rail-detail-text > p {
  font-size: 16px;
  line-height: 1.8;
  margin: 24px 0 30px;
  max-width: 600px;
}

.rail-detail-image {
  height: 390px;
  overflow: hidden;
  border-radius: 25px;
  box-shadow: 0 15px 35px #203a3a25;
}

.rail-detail-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform .6s;
}

.rail-detail-image:hover img {
  transform: scale(1.05);
}

/* DETAIL CARDS */

.rail-detail-intro {
  max-width: 850px;
  margin-top: 20px;
  line-height: 1.8;
}

.rail-detail-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 22px;
  margin-top: 40px;
}

.rail-detail-card {
  position: relative;
  border: 1px solid var(--rail-border);
  padding: 32px;
  border-radius: 21px;
  background: white;
  transition: .3s;
}

.rail-detail-card:hover {
  background: var(--rail-light);
  transform: translateY(-5px);
  box-shadow: 0 12px 30px #274c5215;
}

.rail-detail-number {
  color: #169879;
  font-weight: 900;
  font-size: 14px;
}

.rail-detail-icon {
  width: 46px;
  height: 46px;
  display: grid;
  place-items: center;
  border-radius: 14px;
  color: var(--rail-green);
  background: var(--rail-mint);
  margin: 18px 0;
}

.rail-detail-card h3 {
  color: var(--rail-navy);
  font-size: 20px;
  line-height: 1.4;
  margin-bottom: 13px;
}

.rail-detail-card p {
  font-size: 14px;
  line-height: 1.8;
}

.rail-detail-check {
  position: absolute;
  right: 25px;
  top: 25px;
  color: var(--rail-green);
}

/* PROCESS */

.rail-process-section {
  background: var(--rail-mint);
}

.rail-process-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-top: 40px;
}

.rail-process-card {
  padding: 27px;
  background: white;
  border-radius: 18px;
  border: 1px solid var(--rail-border);
  transition: .3s;
}

.rail-process-card:hover {
  transform: translateY(-5px);
}

.rail-process-card > span {
  color: var(--rail-green);
  font-size: 30px;
  font-family: Montserrat, sans-serif;
  font-weight: 900;
}

.rail-process-card h3 {
  color: var(--rail-navy);
  font-size: 17px;
  margin: 20px 0 10px;
}

.rail-process-card p {
  font-size: 13px;
  line-height: 1.8;
}

/* RELATED SERVICES */

.rail-related-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  margin-top: 32px;
}

.rail-related-card {
  display: flex;
  align-items: center;
  text-align: left;
  background: var(--rail-light);
  border: 1px solid var(--rail-border);
  border-radius: 18px;
  overflow: hidden;
  transition: .3s;
  padding: 0;
}

.rail-related-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 25px #274c5215;
}

.rail-related-card img {
  width: 36%;
  height: 145px;
  object-fit: cover;
}

.rail-related-card > div {
  padding: 20px;
}

.rail-related-card h3 {
  color: var(--rail-navy);
  font-size: 16px;
  line-height: 1.4;
  margin-bottom: 12px;
}

.rail-related-card span {
  color: var(--rail-green);
  font-size: 12px;
  font-weight: 800;
  display: flex;
  align-items: center;
  gap: 7px;
}

/* PROPOSAL BANNER */

.rail-proposal-banner,
.rail-proposal-strip {
  background: var(--rail-mint);
  border: 1px solid var(--rail-border);
  border-radius: 22px;
  padding: 40px;
  margin-top: 55px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 25px;
}

.rail-proposal-banner h2,
.rail-proposal-strip h2 {
  color: var(--rail-navy);
  font-size: 25px;
  margin-bottom: 10px;
}

.rail-proposal-banner p,
.rail-proposal-strip p {
  line-height: 1.7;
}

.rail-proposal-strip {
  margin: 25px 7% 80px;
}

/* PROPOSAL FORM */

.rail-proposal-page {
  display: grid;
  grid-template-columns: 1.3fr .9fr;
  align-items: start;
  gap: 40px;
  padding: 70px 7%;
}

.rail-proposal-form-card,
.rail-contact-card {
  border: 1px solid var(--rail-border);
  border-radius: 25px;
  padding: 38px;
  background: var(--rail-light);
}

.rail-proposal-form-card h1 {
  font-size: clamp(30px, 3vw, 43px);
  line-height: 1.2;
  color: var(--rail-navy);
}

.rail-form-intro {
  margin: 16px 0 30px;
  line-height: 1.8;
}

.rail-form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.rail-form-label {
  display: block;
  font-size: 12px;
  color: var(--rail-navy);
  font-weight: 800;
  margin: 19px 0 10px;
}

.rail-proposal-form-card input,
.rail-proposal-form-card select,
.rail-proposal-form-card textarea {
  width: 100%;
  padding: 15px;
  background: white;
  border: 1px solid var(--rail-border);
  border-radius: 13px;
  outline: none;
  color: var(--rail-navy);
  transition: .3s;
}

.rail-proposal-form-card input:focus,
.rail-proposal-form-card select:focus,
.rail-proposal-form-card textarea:focus {
  border-color: var(--rail-green);
  box-shadow: 0 0 0 3px #11745e15;
}

.rail-proposal-form-card textarea {
  height: 130px;
  resize: vertical;
}

.rail-submit-btn {
  width: 100%;
  margin-top: 25px;
}

.rail-form-note {
  font-size: 12px;
  margin-top: 12px;
  line-height: 1.7;
}

/* CONTACT CARD */

.rail-contact-card {
  background: white;
}

.rail-contact-image {
  height: 190px;
  width: 100%;
  border-radius: 17px;
  object-fit: cover;
  margin-bottom: 25px;
}

.rail-contact-card h2 {
  color: var(--rail-navy);
  font-size: 22px;
  line-height: 1.4;
}

.rail-contact-card > p {
  margin: 15px 0 25px;
  line-height: 1.7;
  font-size: 14px;
}

.rail-contact-row {
  display: flex;
  gap: 15px;
  align-items: flex-start;
  margin: 22px 0;
  line-height: 1.7;
  font-size: 13px;
  overflow-wrap: anywhere;
}

.rail-contact-row > span {
  min-width: 43px;
  height: 43px;
  border-radius: 12px;
  display: grid;
  place-items: center;
  background: var(--rail-mint);
  color: var(--rail-green);
}

.rail-contact-row a {
  color: var(--rail-green);
  font-weight: 700;
}

.rail-contact-row strong {
  color: var(--rail-green);
  font-size: 11px;
  letter-spacing: 1px;
}

/* ANIMATIONS */

@keyframes railFadeUp {
  from {
    opacity: 0;
    transform: translateY(25px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* ACCESSIBILITY */

@media (prefers-reduced-motion: reduce) {
  .railway-page *,
  .railway-page *::before,
  .railway-page *::after {
    scroll-behavior: auto !important;
    animation-duration: .01ms !important;
    transition-duration: .01ms !important;
  }
}

/* TABLET */

@media (max-width: 1100px) {
  .rail-hero-content {
    padding-left: 9%;
  }

  .rail-hero-side-image {
    right: 5%;
    width: 140px;
  }

  .rail-other-grid {
    grid-template-columns: repeat(3, 1fr);
  }

  .rail-service-card {
    padding: 24px;
  }
}

/* MOBILE / TABLET */

@media (max-width: 800px) {
  .rail-hero {
    min-height: 750px;
  }

  .rail-hero-content {
    padding: 65px 8%;
  }

  .rail-hero-side-image,
  .rail-side-marker,
  .rail-hero-bottom {
    display: none;
  }

  .rail-hero h1 {
    font-size: 48px;
  }

  .rail-service-grid,
  .rail-gallery-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .rail-detail-hero {
    grid-template-columns: 1fr;
  }

  .rail-detail-image {
    height: 300px;
  }

  .rail-process-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .rail-proposal-page {
    grid-template-columns: 1fr;
  }

  .rail-highlight-heading {
    align-items: flex-start;
    flex-direction: column;
  }
}

/* SMALL MOBILE */

@media (max-width: 550px) {
  .rail-hero {
    min-height: 720px;
  }

  .rail-hero-content {
    padding: 55px 6%;
  }

  .rail-hero h1 {
    font-size: 39px;
    letter-spacing: -1px;
  }

  .rail-hero-content > p {
    font-size: 14px;
  }

  .rail-tags span {
    font-size: 9px;
  }

  .rail-hero-actions {
    flex-direction: column;
    align-items: flex-start;
  }

  .rail-company-email {
    font-size: 10px;
    gap: 8px;
  }

  .rail-section {
    padding: 60px 6%;
  }

  .rail-service-grid,
  .rail-gallery-grid,
  .rail-detail-grid,
  .rail-process-grid,
  .rail-related-grid,
  .rail-form-grid {
    grid-template-columns: 1fr;
  }

  .rail-service-card {
    min-height: auto;
  }

  .rail-gallery-card {
    height: 235px;
  }

  .rail-other-services {
    padding: 25px;
  }

  .rail-other-grid {
    grid-template-columns: 1fr;
  }

  .rail-detail-hero {
    padding: 55px 6%;
  }

  .rail-detail-text h1 {
    font-size: 39px;
  }

  .rail-detail-image {
    height: 230px;
  }

  .rail-proposal-page {
    padding: 40px 5%;
  }

  .rail-proposal-form-card,
  .rail-contact-card {
    padding: 24px;
  }

  .rail-proposal-banner,
  .rail-proposal-strip {
    flex-direction: column;
    align-items: flex-start;
    padding: 25px;
  }

  .rail-proposal-strip {
    margin: 20px 5% 50px;
  }

  .rail-related-card img {
    width: 35%;
  }
}
`
