import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

import Home from './Home.jsx'

// --- Guía (Lead Magnet) — Portillo & Lukas ---
import GuiaLanding from './webs/guia/GuiaLanding.jsx'
import GuiaForm from './webs/guia/GuiaForm.jsx'
import GuiaThx from './webs/guia/GuiaThx.jsx'

// --- VSL / Método Estratégico ---
import AsesoriaSuizaVsl from './webs/vsl/Vsl.jsx'

// --- Trabajo Construcción Suiza — Portillo & Lukas ---
import TrabajoPage from './webs/trabajo/TrabajoPage.jsx'
import TrabajoThx from './webs/trabajo/TrabajoThx.jsx'

// --- Webinar — Portillo & Lukas ---
import WebinarLanding from './webs/webinar/WebinarLanding.jsx'
import WebinarThx from './webs/webinar/WebinarThx.jsx'
import WebinarConTrabajo from './webs/webinar/WebinarConTrabajo.jsx'
import WebinarReplay from './webs/webinar/WebinarReplay.jsx'
import WebinarAgendar from './webs/webinar/WebinarAgendar.jsx'

// --- Swiss Consulting funnel (test de viabilidad) — Portillo & Lukas ---
import SwissLanding from './webs/swiss/SwissLanding.jsx'
import SwissVsl from './webs/swiss/SwissVsl.jsx'
import SwissThx from './webs/swiss/SwissThx.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        {/* Guía — Swiss Consulting (Portillo) */}
        <Route path="/AsesoriaSuizaGuia" element={<GuiaLanding owner="portillo" />} />
        <Route path="/AsesoriaSuizaGuia/form" element={<GuiaForm owner="portillo" />} />
        <Route path="/AsesoriaSuizaGuia/thx" element={<GuiaThx owner="portillo" />} />

        {/* VSL / Método Estratégico */}
        <Route path="/AsesoriaSuiza" element={<AsesoriaSuizaVsl />} />

        {/* Swiss Consulting — funnel test de viabilidad (Portillo) */}
        <Route path="/swiss-consulting" element={<SwissLanding owner="portillo" />} />
        <Route path="/swiss-consulting/diagnostico" element={<SwissVsl owner="portillo" />} />
        <Route path="/swiss-consulting/reservada" element={<SwissThx owner="portillo" />} />
        {/* Swiss Seguros — funnel Lukas */}
        <Route path="/swiss-seguros" element={<SwissLanding owner="lukas" />} />
        <Route path="/swiss-seguros/diagnostico" element={<SwissVsl owner="lukas" />} />
        <Route path="/swiss-seguros/reservada" element={<SwissThx owner="lukas" />} />

        {/* Guía — Lukas */}
        <Route path="/LukasGuia" element={<GuiaLanding owner="lukas" />} />
        <Route path="/LukasGuia/form" element={<GuiaForm owner="lukas" />} />
        <Route path="/LukasGuia/thx" element={<GuiaThx owner="lukas" />} />

        {/* Trabajo Construcción Suiza */}
        <Route path="/suizatrabajo" element={<TrabajoPage owner="portillo" />} />
        <Route path="/suizatrabajo/thx" element={<TrabajoThx owner="portillo" />} />
        <Route path="/trabajosuiza" element={<TrabajoPage owner="lukas" />} />
        <Route path="/trabajosuiza/thx" element={<TrabajoThx owner="lukas" />} />

        {/* Webinar — Portillo */}
        <Route path="/AsesoriaSuizaWebinar" element={<WebinarLanding owner="portillo" />} />
        <Route path="/AsesoriaSuizaWebinar/thx" element={<WebinarThx owner="portillo" />} />
        <Route path="/AsesoriaSuizaWebinar/con-trabajo" element={<WebinarConTrabajo owner="portillo" />} />
        <Route path="/AsesoriaSuizaWebinar/replay" element={<WebinarReplay owner="portillo" />} />
        <Route path="/AsesoriaSuizaWebinar/agendar" element={<WebinarAgendar owner="portillo" />} />

        {/* Webinar — Lukas */}
        <Route path="/LukasWebinar" element={<WebinarLanding owner="lukas" />} />
        <Route path="/LukasWebinar/thx" element={<WebinarThx owner="lukas" />} />
        <Route path="/LukasWebinar/con-trabajo" element={<WebinarConTrabajo owner="lukas" />} />
        <Route path="/LukasWebinar/replay" element={<WebinarReplay owner="lukas" />} />
        <Route path="/LukasWebinar/agendar" element={<WebinarAgendar owner="lukas" />} />

        {/* Aliases en minúscula (compat) */}
        <Route path="/asesoriasuizaguia" element={<Navigate to="/AsesoriaSuizaGuia" replace />} />
        <Route path="/asesoriasuizaguia/form" element={<Navigate to="/AsesoriaSuizaGuia/form" replace />} />
        <Route path="/asesoriasuizaguia/thx" element={<Navigate to="/AsesoriaSuizaGuia/thx" replace />} />
        <Route path="/asesoriasuiza" element={<Navigate to="/AsesoriaSuiza" replace />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
)
