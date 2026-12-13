/**
 * Shared Portfolio Engine — Emmanuel Rodríguez Mendoza
 * Handles:
 *  - Automatic Spanish / English Localization (navigator.language + EN/ES Switcher)
 *  - Multi-Tab HD Case Study Lightbox Modal (all 4 projects)
 *  - "About & Quantified Impact" Modal (Dock Avatar + "More about me")
 *  - Magnetic Circular CTA Physics (#455CE9 Get in touch button)
 *  - Category Filtering, Dock Scroll-Spy & Scroll Reveal
 *  - Email Trigger Toast (mailto + clipboard + Gmail web fallback)
 */

(() => {
    'use strict';

    const EMAIL = 'mendozarm2308@gmail.com';
    const STORAGE_KEY = 'portfolio_lang';

    // =========================================================================
    // 1. BILINGUAL UI DICTIONARY (EN <-> ES)
    // =========================================================================
    const TRANSLATIONS = {
        en: {
            'meta.title': 'Emmanuel Rodríguez | People Analytics, SQL, BI & Software Automation',
            'meta.description': 'People & Data Analytics Specialist and Python Automation Developer, dedicated to turning SQL, Power BI, and RPA pipelines into measurable P&L impact.',
            'hero.tagline': 'People & Data Analytics Specialist and Python Automation Developer, dedicated to turning SQL, Power BI, and RPA pipelines into measurable P&L impact.',
            'hero.marquee': 'People Analytics & Software Developer —',
            'hero.scrollAria': 'Scroll to introduction',
            'intro.headline': 'Bridging quantitative data engineering in SQL & PostgreSQL with executive P&L strategy. I build Kimball dimensional models, prescriptive Power BI simulators, and Python RPA pipelines that eliminate operational friction.',
            'intro.subcopy': 'Combining a Master’s in HR Management, a Psychology background, and Software Development (ADSO) to turn workforce and compliance data into automated systems.',
            'intro.cta': 'More about me',
            'projects.title': 'Impressive Works',
            'projects.subtitle': 'HERE’S A SELECTION OF PROJECTS THAT SHOWCASE MY PASSION FOR DATA ENGINEERING, BI, AND AUTOMATION.',
            'projects.filterAll': 'All (4)',
            'projects.filterBi': 'People Analytics & BI',
            'projects.filterRpa': 'Python & RPA',
            'projects.card1Badge': 'People Analytics • Power BI & DAX',
            'projects.card2Badge': 'Python RPA • Computer Vision & OCR',
            'projects.card2Tag': 'OCR Vault',
            'projects.card3Badge': 'Python Automation • Res. 3100',
            'projects.card3Title': 'IPS Healthcare Audit Bot (Res. 3100)',
            'projects.card4Meta': '4,500+ Employees • Conformed Views',
            'projects.card4Cta': 'Inspect Schema →',
            'projects.exploreSkills': 'Explore skills',
            'skills.headline': 'Skills that fuel my passion',
            'skills.c1_1Title': 'Data Analytics & BI',
            'skills.c1_1Desc': 'Prescriptive Power BI dashboards, advanced DAX modeling, What-If simulations, and Kimball Star Schemas engineered for executive P&L visibility.',
            'skills.c1_2Title': 'Backend Engineering (Python & Node.js)',
            'skills.c1_2Desc': 'Modular Python & Node.js backend services, FastAPI endpoints, Pandas ETL transformations, and resilient REST APIs for automated data workflows.',
            'skills.pillDim': 'Dimensional Modeling',
            'skills.pillEtl': 'ETL Architecture',
            'skills.pillOop': 'OOP',
            'skills.pillQuality': 'Data Quality',
            'skills.pillSysDesign': 'System Design',
            'skills.c1_3Title': 'Core Data & Engineering Concepts',
            'skills.c1_3Desc': 'Strong relational fundamentals ensuring historical auditability, clean schema normalization, and maintainable analytical systems.',
            'skills.pillPnl': 'P&L Financial Impact',
            'skills.pillStory': 'Executive Storytelling',
            'skills.pillLead': 'Cross-Functional Leadership',
            'skills.c1_4Title': 'Leadership & Strategic Domain',
            'skills.c1_4Desc': 'Translating technical outputs into boardroom decisions grounded in HR Management, organizational psychology, and measurable ROI.',
            'skills.c2_1Title': 'RPA & Document Automation',
            'skills.c2_1Desc': 'Unattended web/desktop bots, programmatic Word (.docx) audit minutes, spreadsheet validation, and automated SMTP executive alerts.',
            'skills.c2_2Title': 'Computer Vision & OCR',
            'skills.c2_2Desc': 'Image preprocessing with OpenCV, high-accuracy text extraction via Tesseract OCR, and PDF parsing pipelines with PyMuPDF.',
            'skills.c2_3Title': 'Cloud, Containers & Deployment',
            'skills.c2_3Desc': 'Containerized environments with Docker, automated GitHub Pages & Actions delivery, and PostgreSQL server deployments.',
            'skills.c2_4Title': 'Testing, Security & Auditing',
            'skills.c2_4Desc': 'Automated test suites with Pytest, JWT/Bcrypt access controls, and deterministic rule engines for healthcare Resolution 3100 audits.',
            'skills.c3_1Title': 'Programming & Query Languages',
            'skills.c3_1Desc': 'Fluent in Python for automation, advanced SQL for relational analytics, and clean JavaScript/HTML5/CSS3 for interactive web interfaces.',
            'skills.c3_2Title': 'Database Management',
            'skills.c3_2Desc': 'Relational & NoSQL querying, complex joins, views, and DDL/DML optimization across PostgreSQL, MySQL, MongoDB, and SQLite.',
            'skills.c3_3aTitle': 'Frontend & UI',
            'skills.c3_3aDesc': 'Responsive Tailwind CSS systems & clean dashboards.',
            'skills.c3_3bTitle': 'Version Control & Collaboration',
            'skills.c3_3bDesc': 'Branching workflows, conventional commits, and release tagging.',
            'skills.c3_4Title': 'Workforce & Financial Modeling',
            'skills.c3_4Desc': 'Quantifying turnover costs, absenteeism spell risk, compensation parity, and SLA breach exposure directly against corporate P&L.',
            'contact.eyebrow': "That's all for now.",
            'contact.headlineHtml': 'Got a project in mind?<br>Let’s talk',
            'contact.cta': 'Get in touch',
            'contact.emailLabel': 'Email:',
            'contact.locationLabel': 'Location:',
            'contact.locationValue': 'Colombia • Remote & Relocation Ready',
            'contact.mailSubject': 'Project Inquiry — Emmanuel Rodríguez',
            'footer.tagline': 'data meets automation.',
            'footer.topAria': 'Back to top',
            'dock.home': 'Home',
            'dock.projects': 'Projects',
            'dock.skills': 'Skills',
            'dock.about': 'About & Quantified Impact',
            'dock.contact': 'Contact',
            'modal.closeCase': 'Close case study',
            'modal.closeAbout': 'Close profile modal',
            'modal.switchKeys': '← / → keys to switch views',
            'modal.previewFallback': 'Preview asset ready in assets/.',
            'about.eyebrow': 'About & Quantified Impact',
            'about.role': 'People & Data Analytics Specialist • Software & Automation Developer',
            'about.kpi1Label': 'Analyzed Workforce',
            'about.kpi1Sub': 'Granular employee records modeled',
            'about.kpi2Label': 'P&L Impact Exposure',
            'about.kpi2Sub': 'Turnover & SLA penalty risk quantified',
            'about.kpi3Label': 'DAX Simulation ROI',
            'about.kpi3Sub': 'Dynamic ROI with 0.2-month payback',
            'about.kpi4Label': 'Compliance Audits',
            'about.kpi4Sub': 'Automated .docx & SMTP reporting',
            'about.card1Title': 'Multidisciplinary Foundation',
            'about.card1Html': 'Combining a <strong class="text-white font-medium">Master’s in HR Management</strong>, a <strong class="text-white font-medium">Psychology background</strong>, and <strong class="text-white font-medium">Software Analysis &amp; Development (ADSO)</strong> to bridge executive business strategy with hands-on technical execution.',
            'about.card2Title': 'Technical Focus',
            'about.card2Html': 'Relational querying &amp; Kimball Star Schemas in <strong class="text-white font-medium">SQL &amp; PostgreSQL</strong>, prescriptive C-Level simulators in <strong class="text-white font-medium">Power BI (DAX)</strong>, and modular <strong class="text-white font-medium">Python RPA, OCR &amp; document automation</strong> pipelines.',
            'about.emailCta': 'Email Me',
            'toast.copied': 'copied',
            'toast.openGmail': 'Open Gmail ↗'
        },
        es: {
            'meta.title': 'Emmanuel Rodríguez | People Analytics, SQL, BI y Desarrollo de Software',
            'meta.description': 'Especialista en People & Data Analytics y Desarrollador de Automatización en Python, enfocado en convertir SQL, Power BI y pipelines RPA en impacto medible en P&L.',
            'hero.tagline': 'Especialista en People & Data Analytics y Desarrollador de Automatización en Python, dedicado a convertir SQL, Power BI y pipelines RPA en impacto medible en P&L.',
            'hero.marquee': 'People Analytics & Desarrollador de Software —',
            'hero.scrollAria': 'Bajar a la introducción',
            'intro.headline': 'Conectando la ingeniería analítica en SQL y PostgreSQL con la estrategia financiera (P&L). Construyo modelos dimensionales Kimball, simuladores prescriptivos en Power BI y pipelines RPA en Python que eliminan la fricción operativa.',
            'intro.subcopy': 'Combinando una Maestría en Dirección de RR. HH., formación en Psicología y Desarrollo de Software (ADSO) para transformar datos de talento y cumplimiento en sistemas automatizados.',
            'intro.cta': 'Más sobre mí',
            'projects.title': 'Proyectos Destacados',
            'projects.subtitle': 'UNA SELECCIÓN DE PROYECTOS QUE REFLEJAN MI PASIÓN POR LOS DATOS, LA INTELIGENCIA DE NEGOCIOS Y LA AUTOMATIZACIÓN.',
            'projects.filterAll': 'Todos (4)',
            'projects.filterBi': 'People Analytics & BI',
            'projects.filterRpa': 'Python & RPA',
            'projects.card1Badge': 'People Analytics • Power BI & DAX',
            'projects.card2Badge': 'RPA en Python • Visión Artificial & OCR',
            'projects.card2Tag': 'Bóveda OCR',
            'projects.card3Badge': 'Automatización Python • Res. 3100',
            'projects.card3Title': 'Bot de Auditoría IPS (Res. 3100)',
            'projects.card4Meta': '4,500+ Empleados • Vistas Conformadas',
            'projects.card4Cta': 'Inspeccionar Esquema →',
            'projects.exploreSkills': 'Explorar habilidades',
            'skills.headline': 'Habilidades que impulsan mi pasión',
            'skills.c1_1Title': 'Analítica de Datos & BI',
            'skills.c1_1Desc': 'Dashboards prescriptivos en Power BI, modelado DAX avanzado, simuladores What-If y esquemas estrella Kimball diseñados para visibilidad financiera en P&L.',
            'skills.c1_2Title': 'Ingeniería Backend (Python & Node.js)',
            'skills.c1_2Desc': 'Servicios backend modulares en Python y Node.js, endpoints con FastAPI, transformaciones ETL con Pandas y APIs REST para flujos automatizados.',
            'skills.pillDim': 'Modelado Dimensional',
            'skills.pillEtl': 'Arquitectura ETL',
            'skills.pillOop': 'POO',
            'skills.pillQuality': 'Calidad de Datos',
            'skills.pillSysDesign': 'Diseño de Sistemas',
            'skills.c1_3Title': 'Fundamentos de Datos e Ingeniería',
            'skills.c1_3Desc': 'Sólidas bases relacionales que garantizan auditabilidad histórica, normalización limpia y sistemas analíticos mantenibles.',
            'skills.pillPnl': 'Impacto Financiero P&L',
            'skills.pillStory': 'Storytelling Ejecutivo',
            'skills.pillLead': 'Liderazgo Transversal',
            'skills.c1_4Title': 'Liderazgo & Dominio Estratégico',
            'skills.c1_4Desc': 'Traduciendo hallazgos técnicos en decisiones directivas basadas en gestión de talento, psicología organizacional y retorno de inversión medible.',
            'skills.c2_1Title': 'RPA & Automatización Documental',
            'skills.c2_1Desc': 'Bots web y de escritorio desatendidos, actas de auditoría programáticas en Word (.docx), validación de hojas de cálculo y alertas ejecutivas vía SMTP.',
            'skills.c2_2Title': 'Visión Artificial & OCR',
            'skills.c2_2Desc': 'Preprocesamiento de imágenes con OpenCV, extracción de texto de alta precisión con Tesseract OCR y procesamiento de PDFs con PyMuPDF.',
            'skills.c2_3Title': 'Nube, Contenedores & Despliegue',
            'skills.c2_3Desc': 'Entornos contenerizados con Docker, entregas automatizadas con GitHub Pages & Actions y despliegues sobre servidores PostgreSQL.',
            'skills.c2_4Title': 'Pruebas, Seguridad & Auditoría',
            'skills.c2_4Desc': 'Suites de pruebas automatizadas con Pytest, control de acceso con JWT/Bcrypt y motores determinísticos para auditorías de salud (Resolución 3100).',
            'skills.c3_1Title': 'Lenguajes de Programación & Consulta',
            'skills.c3_1Desc': 'Dominio de Python para automatización, SQL avanzado para analítica relacional y JavaScript/HTML5/CSS3 para interfaces web interactivas.',
            'skills.c3_2Title': 'Gestión de Bases de Datos',
            'skills.c3_2Desc': 'Consultas relacionales y NoSQL, joins complejos, vistas y optimización DDL/DML en PostgreSQL, MySQL, MongoDB y SQLite.',
            'skills.c3_3aTitle': 'Frontend & UI',
            'skills.c3_3aDesc': 'Sistemas responsivos con Tailwind CSS y tableros limpios.',
            'skills.c3_3bTitle': 'Control de Versiones & Colaboración',
            'skills.c3_3bDesc': 'Flujos de ramas, conventional commits y versionado de lanzamientos.',
            'skills.c3_4Title': 'Modelado Financiero & de Talento',
            'skills.c3_4Desc': 'Cuantificación de costos de rotación, riesgo de ausentismo, equidad salarial y exposición a multas SLA directamente sobre el P&L.',
            'contact.eyebrow': 'Eso es todo por ahora.',
            'contact.headlineHtml': '¿Tienes un proyecto en mente?<br>Hablemos',
            'contact.cta': 'Contáctame',
            'contact.emailLabel': 'Correo:',
            'contact.locationLabel': 'Ubicación:',
            'contact.locationValue': 'Colombia • Remoto y Disponible para Reubicación',
            'contact.mailSubject': 'Consulta de Proyecto — Emmanuel Rodríguez',
            'footer.tagline': 'datos y automatización.',
            'footer.topAria': 'Volver arriba',
            'dock.home': 'Inicio',
            'dock.projects': 'Proyectos',
            'dock.skills': 'Habilidades',
            'dock.about': 'Sobre mí e Impacto',
            'dock.contact': 'Contacto',
            'modal.closeCase': 'Cerrar caso de estudio',
            'modal.closeAbout': 'Cerrar perfil',
            'modal.switchKeys': 'Teclas ← / → para cambiar de vista',
            'modal.previewFallback': 'Vista previa lista para assets/.',
            'about.eyebrow': 'Sobre Mí e Impacto Cuantificado',
            'about.role': 'Especialista en People & Data Analytics • Desarrollador de Software y Automatización',
            'about.kpi1Label': 'Talento Analizado',
            'about.kpi1Sub': 'Registros granulares de empleados modelados',
            'about.kpi2Label': 'Exposición en P&L',
            'about.kpi2Sub': 'Riesgo cuantificado por rotación y multas SLA',
            'about.kpi3Label': 'ROI Simulación DAX',
            'about.kpi3Sub': 'ROI dinámico con retorno en 0.2 meses',
            'about.kpi4Label': 'Auditorías Normativas',
            'about.kpi4Sub': 'Reportes .docx y alertas SMTP automatizadas',
            'about.card1Title': 'Base Multidisciplinaria',
            'about.card1Html': 'Combinando una <strong class="text-white font-medium">Maestría en Dirección de RR. HH.</strong>, formación en <strong class="text-white font-medium">Psicología</strong> y <strong class="text-white font-medium">Análisis y Desarrollo de Software (ADSO)</strong> para conectar la estrategia ejecutiva con la ejecución técnica.',
            'about.card2Title': 'Enfoque Técnico',
            'about.card2Html': 'Consultas relacionales y esquemas Kimball en <strong class="text-white font-medium">SQL y PostgreSQL</strong>, simuladores prescriptivos en <strong class="text-white font-medium">Power BI (DAX)</strong> y pipelines modulares en <strong class="text-white font-medium">Python RPA, OCR y automatización documental</strong>.',
            'about.emailCta': 'Enviar Correo',
            'toast.copied': 'copiado',
            'toast.openGmail': 'Abrir Gmail ↗'
        }
    };

    // =========================================================================
    // 2. CENTRALIZED BILINGUAL CASE STUDY DATA
    // =========================================================================
    const PROJECTS_DATA = {
        en: {
            'workforce-dynamic-lens': {
                id: 'workforce-dynamic-lens',
                badge: 'Enterprise BI • People Analytics',
                category: 'bi',
                title: 'Workforce Dynamic Lens',
                subtitle: 'Prescriptive People & Financial Analytics Suite with Real-Time DAX Scenario Simulation.',
                repoUrl: 'https://github.com/rodriguezmendozaemmanuel5/workforce-dynamic-lens',
                repoLabel: 'View Repository & Documentation',
                metrics: [
                    { label: 'Analyzed Workforce', value: '4,500+' },
                    { label: 'P&L Exposure', value: '$6.44M' },
                    { label: 'Simulated ROI', value: '7,470%' },
                    { label: 'Payback Period', value: '0.2 mo' }
                ],
                tabs: [
                    {
                        label: '1. Boardroom Overview (P&L)',
                        src: 'assets/dashboard_01_hr_overview.png',
                        caption: 'C-Level Executive View — Active Headcount (3,300), Voluntary Attrition Rate (12.5%), Total Severance Cost ($22M USD), and B2B SLA Penalties.'
                    },
                    {
                        label: '2. HRBP Center & Bradford Factor',
                        src: 'assets/dashboard_02_absenteeism_diagnostic.png',
                        caption: 'Tactical HRBP Diagnostic — Absenteeism spell-frequency dispersion (23k days, 15k spells), Bradford Factor Score, and 141 employees below market Compa-Ratio (< 1.0).'
                    },
                    {
                        label: '3. What-If Financial Simulator',
                        src: 'assets/dashboard_03_workforce_risk.png',
                        caption: 'Real-Time Prescriptive Simulator — Disconnected DAX parameters modeling Turnover Reduction, SLA Improvement, and USD Investment to calculate $6.44M Gross Savings and 7,470% ROI.'
                    }
                ],
                architecture: [
                    {
                        title: 'SQL & PostgreSQL Modeling',
                        text: 'Kimball Star Schema with Fact_Attendance_Logs, Fact_Sla_Events, and Fact_Terminations joined to conformed enterprise dimensions.'
                    },
                    {
                        title: 'SCD Type 2 Historical Tracking',
                        text: 'Granular historical tracking of role, compensation, and department transitions to preserve audit integrity across reporting periods.'
                    },
                    {
                        title: 'Advanced DAX & P&L Analytics',
                        text: 'Quadratic Bradford Factor scoring, compensation Compa-Ratio parity, SLA penalty amortization, and dynamic What-If financial simulation.'
                    }
                ],
                stack: ['SQL', 'PostgreSQL', 'Kimball Star Schema', 'SCD Type 2', 'Power BI', 'Advanced DAX', 'What-If Simulation', 'Python ETL']
            },
            'superhub-rpa-ocr': {
                id: 'superhub-rpa-ocr',
                badge: 'Enterprise RPA • Computer Vision & OCR',
                category: 'rpa',
                title: 'SuperHUB Enterprise RPA & OCR',
                subtitle: 'End-to-end desktop & web automation hub combining optical character recognition, structured extraction vaults, and secure role-based access.',
                repoUrl: 'https://github.com/rodriguezmendozaemmanuel5',
                repoLabel: 'Explore GitHub Profile',
                metrics: [
                    { label: 'Extraction Mode', value: 'OCR + RPA' },
                    { label: 'Pipeline Speed', value: 'Automated' },
                    { label: 'Security', value: 'RBAC / JWT' },
                    { label: 'Manual Friction', value: '-90%' }
                ],
                tabs: [
                    {
                        label: '1. Control Dashboard',
                        src: 'assets/superhub_dashboard.png',
                        caption: 'SuperHUB Executive Command Center — Real-time monitoring of automated extraction batches, bot health, and throughput KPIs.'
                    },
                    {
                        label: '2. Extraction Center',
                        src: 'assets/superhub_extraccion.png',
                        caption: 'Centro de Extracción — Automated batch ingestion and parsing pipeline for high-volume operational documents.'
                    },
                    {
                        label: '3. OCR Vault',
                        src: 'assets/superhub_boveda_ocr.png',
                        caption: 'Bóveda OCR — Computer Vision & Tesseract/PyMuPDF document vault with structured text indexing and verification.'
                    },
                    {
                        label: '4. System Configuration',
                        src: 'assets/superhub_sistema.png',
                        caption: 'System Governance Module — Scheduler rules, worker node monitoring, and audit trail logging.'
                    },
                    {
                        label: '5. Secure Authentication',
                        src: 'assets/superhub_login.png',
                        caption: 'Enterprise Authentication Gate — Role-based access control protecting sensitive operational records.'
                    }
                ],
                architecture: [
                    {
                        title: 'RPA & Orchestration Core',
                        text: 'Modular Python automation workers handling scheduled web/document extraction, retry policies, and exception logging.'
                    },
                    {
                        title: 'Computer Vision & OCR Engine',
                        text: 'OpenCV preprocessing, PyMuPDF rendering, and Tesseract OCR pipelines converting unstructured scans into clean structured records.'
                    },
                    {
                        title: 'FastAPI & Secure Vault',
                        text: 'RESTful backend services with JWT/Bcrypt authentication, relational persistence, and centralized audit observability.'
                    }
                ],
                stack: ['Python 3.x', 'FastAPI', 'OpenCV', 'Tesseract OCR', 'PyMuPDF', 'Playwright / Selenium', 'PostgreSQL', 'Docker']
            },
            'ips-audit-bot': {
                id: 'ips-audit-bot',
                badge: 'Healthcare Compliance • Python Automation',
                category: 'rpa',
                title: 'IPS Healthcare Audit Bot (Res. 3100)',
                subtitle: 'Automated regulatory compliance auditing pipeline for Colombian healthcare institutions (Resolution 3100), dynamic Word (.docx) reporting, and SMTP executive alerts.',
                repoUrl: 'https://github.com/rodriguezmendozaemmanuel5/IPS_Smart_Audit_-_Compliance_Bot',
                repoLabel: 'View Code & Modules',
                metrics: [
                    { label: 'Manual Audit Cut', value: '100%' },
                    { label: 'Regulation', value: 'Res. 3100' },
                    { label: 'Report Engine', value: '.docx Auto' },
                    { label: 'Alert Dispatch', value: 'SMTP HTML' }
                ],
                tabs: [
                    {
                        label: '1. Word (.docx) Audit Report',
                        src: 'assets/acta_word_dashboard.png',
                        caption: 'Official Audit Record dynamically compiled in Python (python-docx) with cutoff timestamp, system health state, and Resolution 3100 findings.'
                    },
                    {
                        label: '2. HTML Email Alert (SMTP)',
                        src: 'assets/correo_notificacion_html.png',
                        caption: 'Automated Executive Notification — Responsive HTML daily audit digest with the official Word report programmatically attached via SMTP.'
                    },
                    {
                        label: '3. Staff & Expirations DB',
                        src: 'assets/db_modelo_sheets.png',
                        caption: 'IPS Control System — Relational staff database tracking contract expirations, background checks, and occupational health exams.'
                    },
                    {
                        label: '4. Res. 3100 Standards Matrix',
                        src: 'assets/db_modelo_sheets2.png',
                        caption: 'Resolution 3100 Compliance Matrix — Human Talent, Mandatory Committees, Medical Equipment, Pharmacy, and Clinical Records.'
                    },
                    {
                        label: '5. Clinical Records Audit',
                        src: 'assets/db_modelo_sheets3.png',
                        caption: 'Clinical Records Audit — Monthly compliance percentages, audit findings, and healthcare accreditation indicators.'
                    }
                ],
                architecture: [
                    {
                        title: 'Data Ingestion & Quality (Pandas)',
                        text: 'Automated extraction of institutional spreadsheets, cross-validation of IDs, expiration date checks, and anomaly detection.'
                    },
                    {
                        title: 'Dynamic Document Engine (python-docx)',
                        text: 'Programmatic injection of KPIs and structured tables into branded formal audit minutes with conditional risk highlighting.'
                    },
                    {
                        title: 'SMTP Distribution Pipeline',
                        text: 'MIME multipart packaging combining responsive HTML executive summaries with authenticated file attachments and error logging.'
                    }
                ],
                stack: ['Python 3.x', 'Pandas', 'OpenPyXL', 'python-docx', 'SMTP HTML Mail', 'Healthcare Res. 3100', 'Data Quality']
            },
            'kimball-dwh': {
                id: 'kimball-dwh',
                badge: 'Dimensional Modeling • SQL & PostgreSQL',
                category: 'bi',
                title: 'People Analytics & Kimball DWH',
                subtitle: 'Enterprise relational data warehouse design using Kimball Star Schema, Slowly Changing Dimensions (SCD Type 2), and analytical SQL views in PostgreSQL.',
                repoUrl: 'https://github.com/rodriguezmendozaemmanuel5/workforce-dynamic-lens',
                repoLabel: 'Inspect Schema & Queries',
                metrics: [
                    { label: 'Schema Pattern', value: 'Star Schema' },
                    { label: 'History Layer', value: 'SCD Type 2' },
                    { label: 'Engine', value: 'PostgreSQL' },
                    { label: 'Employees', value: '4,500+' }
                ],
                tabs: [
                    {
                        label: '1. Dimensional Absenteeism & Equity',
                        src: 'assets/dashboard_02_absenteeism_diagnostic.png',
                        caption: 'Analytical layer powered by PostgreSQL views — Joins attendance facts, compensation bands, and employee SCD Type 2 history for Compa-Ratio & Bradford Factor analysis.'
                    },
                    {
                        label: '2. Executive P&L Aggregation',
                        src: 'assets/dashboard_01_hr_overview.png',
                        caption: 'Enterprise KPI Aggregation — Conformed Date, Department, and Job Family dimensions feeding executive turnover and SLA penalty models.'
                    }
                ],
                architecture: [
                    {
                        title: 'Conformed Fact & Dimension Tables',
                        text: 'Normalized staging into analytical Star Schema with Fact_Attendance_Logs, Fact_Terminations, Fact_Sla_Events, and Dim_Employee.'
                    },
                    {
                        title: 'PostgreSQL Analytical Views & CTEs',
                        text: 'Complex window functions, joins, and materialized aggregations engineered for low-latency Power BI ingestion and auditability.'
                    },
                    {
                        title: 'Point-in-Time SCD Type 2 Integrity',
                        text: 'Effective start/end timestamps preserving exact historical salary, role, and department snapshots for longitudinal workforce planning.'
                    }
                ],
                stack: ['PostgreSQL', 'SQL (CTEs & Window Functions)', 'Kimball Star Schema', 'SCD Type 2', 'DDL / DML', 'Data Quality', 'Power BI']
            }
        },
        es: {
            'workforce-dynamic-lens': {
                id: 'workforce-dynamic-lens',
                badge: 'BI Empresarial • People Analytics',
                category: 'bi',
                title: 'Workforce Dynamic Lens',
                subtitle: 'Suite prescriptiva de People Analytics y analítica financiera con simulación de escenarios en tiempo real mediante DAX.',
                repoUrl: 'https://github.com/rodriguezmendozaemmanuel5/workforce-dynamic-lens',
                repoLabel: 'Ver Repositorio y Documentación',
                metrics: [
                    { label: 'Talento Analizado', value: '4,500+' },
                    { label: 'Exposición P&L', value: '$6.44M' },
                    { label: 'ROI Simulado', value: '7,470%' },
                    { label: 'Retorno (Payback)', value: '0.2 meses' }
                ],
                tabs: [
                    {
                        label: '1. Vista Directiva (P&L)',
                        src: 'assets/dashboard_01_hr_overview.png',
                        caption: 'Vista Ejecutiva C-Level — Headcount activo (3,300), tasa de rotación voluntaria (12.5%), costo total de desvinculación ($22M USD) y penalizaciones SLA B2B.'
                    },
                    {
                        label: '2. Centro HRBP & Bradford Factor',
                        src: 'assets/dashboard_02_absenteeism_diagnostic.png',
                        caption: 'Diagnóstico Táctico HRBP — Dispersión de frecuencia de ausencias (23k días, 15k eventos), índice Bradford Factor y 141 empleados por debajo de banda salarial (Compa-Ratio < 1.0).'
                    },
                    {
                        label: '3. Simulador Financiero What-If',
                        src: 'assets/dashboard_03_workforce_risk.png',
                        caption: 'Simulador Prescriptivo en Tiempo Real — Parámetros desconectados en DAX que modelan reducción de rotación, mejora de SLA e inversión en USD para proyectar $6.44M de ahorro bruto y 7,470% de ROI.'
                    }
                ],
                architecture: [
                    {
                        title: 'Modelado en SQL & PostgreSQL',
                        text: 'Esquema Estrella Kimball con Fact_Attendance_Logs, Fact_Sla_Events y Fact_Terminations conectadas a dimensiones conformadas.'
                    },
                    {
                        title: 'Trazabilidad Histórica SCD Tipo 2',
                        text: 'Seguimiento granular de cambios de rol, salario y departamento preservando la integridad histórica para auditorías.'
                    },
                    {
                        title: 'DAX Avanzado & Analítica P&L',
                        text: 'Fórmula cuadrática de Bradford Factor, paridad salarial (Compa-Ratio), amortización de multas SLA y simulación financiera What-If.'
                    }
                ],
                stack: ['SQL', 'PostgreSQL', 'Kimball Star Schema', 'SCD Type 2', 'Power BI', 'DAX Avanzado', 'Simulación What-If', 'Python ETL']
            },
            'superhub-rpa-ocr': {
                id: 'superhub-rpa-ocr',
                badge: 'RPA Empresarial • Visión Artificial & OCR',
                category: 'rpa',
                title: 'SuperHUB Enterprise RPA & OCR',
                subtitle: 'Plataforma integral de automatización web/escritorio que combina reconocimiento óptico de caracteres, bóveda de extracción estructurada y control de acceso por roles.',
                repoUrl: 'https://github.com/rodriguezmendozaemmanuel5',
                repoLabel: 'Explorar Perfil en GitHub',
                metrics: [
                    { label: 'Modo Extracción', value: 'OCR + RPA' },
                    { label: 'Flujo Operativo', value: 'Automatizado' },
                    { label: 'Seguridad', value: 'RBAC / JWT' },
                    { label: 'Fricción Manual', value: '-90%' }
                ],
                tabs: [
                    {
                        label: '1. Panel de Control',
                        src: 'assets/superhub_dashboard.png',
                        caption: 'Centro de Mando Ejecutivo SuperHUB — Monitoreo en tiempo real de lotes de extracción automática, estado de bots e indicadores de rendimiento.'
                    },
                    {
                        label: '2. Centro de Extracción',
                        src: 'assets/superhub_extraccion.png',
                        caption: 'Centro de Extracción — Ingesta masiva automatizada y procesamiento estructurado de documentos operativos.'
                    },
                    {
                        label: '3. Bóveda OCR',
                        src: 'assets/superhub_boveda_ocr.png',
                        caption: 'Bóveda OCR — Repositorio documental con Visión Artificial, Tesseract y PyMuPDF con indexación de texto y verificación.'
                    },
                    {
                        label: '4. Configuración del Sistema',
                        src: 'assets/superhub_sistema.png',
                        caption: 'Módulo de Gobernanza — Reglas de programación, monitoreo de nodos de ejecución y registro de auditoría.'
                    },
                    {
                        label: '5. Autenticación Segura',
                        src: 'assets/superhub_login.png',
                        caption: 'Acceso Empresarial Seguro — Control basado en roles protegiendo registros operativos sensibles.'
                    }
                ],
                architecture: [
                    {
                        title: 'Núcleo RPA & Orquestación',
                        text: 'Workers modulares en Python encargados de extracción web/documental programada, reintentos y bitácora de excepciones.'
                    },
                    {
                        title: 'Motor de Visión & OCR',
                        text: 'Preprocesamiento con OpenCV, renderizado con PyMuPDF y OCR con Tesseract transformando escaneos en datos estructurados.'
                    },
                    {
                        title: 'FastAPI & Bóveda Segura',
                        text: 'Servicios RESTful con autenticación JWT/Bcrypt, persistencia relacional y trazabilidad centralizada.'
                    }
                ],
                stack: ['Python 3.x', 'FastAPI', 'OpenCV', 'Tesseract OCR', 'PyMuPDF', 'Playwright / Selenium', 'PostgreSQL', 'Docker']
            },
            'ips-audit-bot': {
                id: 'ips-audit-bot',
                badge: 'Cumplimiento en Salud • Automatización Python',
                category: 'rpa',
                title: 'Bot de Auditoría IPS (Res. 3100)',
                subtitle: 'Pipeline automatizado de auditoría normativa para instituciones de salud en Colombia (Resolución 3100), generación dinámica de actas en Word (.docx) y alertas ejecutivas vía SMTP.',
                repoUrl: 'https://github.com/rodriguezmendozaemmanuel5/IPS_Smart_Audit_-_Compliance_Bot',
                repoLabel: 'Ver Código y Módulos',
                metrics: [
                    { label: 'Auditoría Manual', value: '-100%' },
                    { label: 'Normativa', value: 'Res. 3100' },
                    { label: 'Motor Actas', value: '.docx Auto' },
                    { label: 'Notificación', value: 'SMTP HTML' }
                ],
                tabs: [
                    {
                        label: '1. Acta de Auditoría (.docx)',
                        src: 'assets/acta_word_dashboard.png',
                        caption: 'Acta Oficial de Auditoría compilada dinámicamente en Python (python-docx) con fecha de corte, estado de salud del sistema y hallazgos de Resolución 3100.'
                    },
                    {
                        label: '2. Alerta por Correo HTML (SMTP)',
                        src: 'assets/correo_notificacion_html.png',
                        caption: 'Notificación Ejecutiva Automatizada — Resumen diario en HTML responsivo con el acta oficial en Word adjunta programáticamente vía SMTP.'
                    },
                    {
                        label: '3. Base de Personal y Vigencias',
                        src: 'assets/db_modelo_sheets.png',
                        caption: 'Sistema de Control IPS — Base relacional de talento humano con control de vencimientos de contratos, antecedentes y exámenes ocupacionales.'
                    },
                    {
                        label: '4. Matriz Estándares Res. 3100',
                        src: 'assets/db_modelo_sheets2.png',
                        caption: 'Matriz de Cumplimiento Resolución 3100 — Talento Humano, Comités Obligatorios, Dotación Biomédica, Farmacia e Historias Clínicas.'
                    },
                    {
                        label: '5. Auditoría Historias Clínicas',
                        src: 'assets/db_modelo_sheets3.png',
                        caption: 'Auditoría de Historias Clínicas — Porcentajes mensuales de cumplimiento, hallazgos e indicadores de habilitación en salud.'
                    }
                ],
                architecture: [
                    {
                        title: 'Ingesta & Calidad de Datos (Pandas)',
                        text: 'Extracción automática de hojas institucionales, validación cruzada de identificaciones, vigencias y detección de anomalías.'
                    },
                    {
                        title: 'Motor Documental (python-docx)',
                        text: 'Inyección programática de indicadores y tablas estructuradas en actas oficiales con resaltado condicional de riesgos.'
                    },
                    {
                        title: 'Pipeline de Envío SMTP',
                        text: 'Empaquetado MIME multiparte combinando resúmenes ejecutivos HTML responsivos, adjuntos autenticados y registro de errores.'
                    }
                ],
                stack: ['Python 3.x', 'Pandas', 'OpenPyXL', 'python-docx', 'Correo SMTP HTML', 'Res. 3100 Salud', 'Calidad de Datos']
            },
            'kimball-dwh': {
                id: 'kimball-dwh',
                badge: 'Modelado Dimensional • SQL & PostgreSQL',
                category: 'bi',
                title: 'People Analytics & Kimball DWH',
                subtitle: 'Diseño de Data Warehouse relacional con esquema estrella Kimball, Dimensiones Lentamente Cambiantes (SCD Tipo 2) y vistas analíticas SQL en PostgreSQL.',
                repoUrl: 'https://github.com/rodriguezmendozaemmanuel5/workforce-dynamic-lens',
                repoLabel: 'Inspeccionar Esquema y SQL',
                metrics: [
                    { label: 'Patrón', value: 'Star Schema' },
                    { label: 'Capa Histórica', value: 'SCD Tipo 2' },
                    { label: 'Motor', value: 'PostgreSQL' },
                    { label: 'Empleados', value: '4,500+' }
                ],
                tabs: [
                    {
                        label: '1. Ausentismo & Equidad Dimensional',
                        src: 'assets/dashboard_02_absenteeism_diagnostic.png',
                        caption: 'Capa analítica alimentada por vistas PostgreSQL — Cruza hechos de asistencia, bandas salariales e historial SCD Tipo 2 para análisis de Compa-Ratio y Bradford Factor.'
                    },
                    {
                        label: '2. Agregación Ejecutiva P&L',
                        src: 'assets/dashboard_01_hr_overview.png',
                        caption: 'Agregación de KPIs Corporativos — Dimensiones conformadas de Fecha, Departamento y Familia de Cargos alimentando modelos de rotación y multas SLA.'
                    }
                ],
                architecture: [
                    {
                        title: 'Tablas de Hechos & Dimensiones',
                        text: 'Capa staging normalizada hacia esquema estrella analítico con Fact_Attendance_Logs, Fact_Terminations, Fact_Sla_Events y Dim_Employee.'
                    },
                    {
                        title: 'Vistas Analíticas & CTEs en PostgreSQL',
                        text: 'Funciones de ventana complejas, joins y agregaciones optimizadas para consumo de baja latencia en Power BI y auditabilidad.'
                    },
                    {
                        title: 'Integridad Histórica SCD Tipo 2',
                        text: 'Marcas temporales de vigencia preservando instantáneas históricas exactas de salarios, cargos y áreas para planeación de talento.'
                    }
                ],
                stack: ['PostgreSQL', 'SQL (CTEs y Window Functions)', 'Kimball Star Schema', 'SCD Tipo 2', 'DDL / DML', 'Calidad de Datos', 'Power BI']
            }
        }
    };

    // =========================================================================
    // 3. LANGUAGE DETECTION & SWITCHING ENGINE
    // =========================================================================
    let currentLang = 'en';
    let activeProjectId = null;
    let activeTabIndex = 0;

    function detectInitialLanguage() {
        try {
            const params = new URLSearchParams(window.location.search);
            const urlLang = params.get('lang');
            if (urlLang === 'es' || urlLang === 'en') return urlLang;

            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved === 'es' || saved === 'en') return saved;

            const browserLangs = navigator.languages && navigator.languages.length
                ? navigator.languages
                : [navigator.language || navigator.userLanguage || 'en'];

            for (const lang of browserLangs) {
                if (typeof lang === 'string' && lang.toLowerCase().startsWith('es')) {
                    return 'es';
                }
            }
        } catch (_) {
            // Fallback safely
        }
        return 'en';
    }

    function t(key) {
        const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
        return dict[key] ?? TRANSLATIONS.en[key] ?? '';
    }

    function applyLanguage(lang, persist = false) {
        currentLang = lang === 'es' ? 'es' : 'en';
        document.documentElement.lang = currentLang;

        if (persist) {
            try {
                localStorage.setItem(STORAGE_KEY, currentLang);
            } catch (_) {}
        }

        // Document title & meta description
        document.title = t('meta.title');
        const metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc) metaDesc.setAttribute('content', t('meta.description'));

        // Text nodes
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.dataset.i18n;
            const val = t(key);
            if (val) el.textContent = val;
        });

        // HTML nodes (where <br> or <strong> is intentional)
        document.querySelectorAll('[data-i18n-html]').forEach(el => {
            const key = el.dataset.i18nHtml;
            const val = t(key);
            if (val) el.innerHTML = val;
        });

        // Title & aria-label attributes
        document.querySelectorAll('[data-i18n-title]').forEach(el => {
            const val = t(el.dataset.i18nTitle);
            if (val) {
                el.setAttribute('title', val);
                el.setAttribute('aria-label', val);
            }
        });

        document.querySelectorAll('[data-i18n-aria]').forEach(el => {
            const val = t(el.dataset.i18nAria);
            if (val) el.setAttribute('aria-label', val);
        });

        // Update mailto subject links dynamically
        const mailtoHref = `mailto:${EMAIL}?subject=${encodeURIComponent(t('contact.mailSubject'))}`;
        document.querySelectorAll('.js-email-trigger').forEach(el => {
            el.setAttribute('href', mailtoHref);
        });

        // Update EN / ES switcher button active states
        document.querySelectorAll('[data-lang-btn]').forEach(btn => {
            const isSelected = btn.dataset.langBtn === currentLang;
            btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
            if (isSelected) {
                btn.classList.add('bg-[#FFFFFF]', 'text-[#000000]', 'font-medium');
                btn.classList.remove('text-[#FFFFFF]/85', 'hover:text-[#FFFFFF]');
            } else {
                btn.classList.remove('bg-[#FFFFFF]', 'text-[#000000]', 'font-medium');
                btn.classList.add('text-[#FFFFFF]/85', 'hover:text-[#FFFFFF]');
            }
        });

        // Refresh toast if already constructed
        updateToastLanguage();

        // If Case Study modal is currently open, re-render it in the new language keeping active tab
        if (activeProjectId) {
            const preservedTab = activeTabIndex;
            openCaseStudy(activeProjectId, preservedTab);
        }
    }

    // =========================================================================
    // 4. INJECT SHARED MODALS (CASE STUDY LIGHTBOX + ABOUT & IMPACT MODAL)
    // =========================================================================
    function injectModals() {
        if (document.getElementById('case-study-modal')) return;

        const modalWrapper = document.createElement('div');
        modalWrapper.innerHTML = `
            <!-- MULTI-TAB HD CASE STUDY LIGHTBOX MODAL -->
            <div id="case-study-modal"
                 class="fixed inset-0 z-[100] hidden items-center justify-center bg-black/85 backdrop-blur-md p-4 md:p-8"
                 role="dialog" aria-modal="true" aria-labelledby="cs-modal-title">
                <div class="relative w-full max-w-6xl max-h-[92vh] overflow-y-auto rounded-[32px] bg-[#141414] border border-[#262626] text-white shadow-2xl">
                    <!-- Sticky Modal Header -->
                    <div class="sticky top-0 z-20 flex items-start justify-between gap-4 bg-[#141414]/95 backdrop-blur-md border-b border-[#262626] px-6 md:px-10 py-6">
                        <div class="space-y-1">
                            <span id="cs-modal-badge" class="inline-block font-mono text-xs uppercase tracking-widest text-[#AAAAAA]"></span>
                            <h3 id="cs-modal-title" class="font-['DM_Sans'] text-2xl md:text-3xl font-medium text-white tracking-tight"></h3>
                            <p id="cs-modal-subtitle" class="font-['DM_Sans'] text-sm md:text-base font-light text-[#AAAAAA] max-w-3xl"></p>
                        </div>
                        <button type="button" id="cs-modal-close" data-i18n-aria="modal.closeCase" aria-label="Close case study"
                                class="shrink-0 w-11 h-11 rounded-full bg-[#262626] text-[#D4D4D4] hover:bg-white hover:text-black transition flex items-center justify-center cursor-pointer">
                            <i class="fas fa-times text-base"></i>
                        </button>
                    </div>

                    <!-- Modal Body -->
                    <div class="p-6 md:p-10 space-y-8">
                        <!-- Quantified Metrics Row -->
                        <div id="cs-modal-metrics" class="grid grid-cols-2 md:grid-cols-4 gap-3"></div>

                        <!-- Interactive Tabs -->
                        <div class="space-y-4">
                            <div id="cs-modal-tabs" class="flex flex-wrap gap-2"></div>

                            <!-- HD Media Stage -->
                            <div class="rounded-[24px] overflow-hidden border border-[#262626] bg-black">
                                <div id="cs-modal-stage" class="relative w-full min-h-[260px] md:min-h-[420px] flex items-center justify-center bg-black">
                                    <img id="cs-modal-img" src="" alt="Project preview"
                                         class="w-full max-h-[62vh] object-contain">
                                </div>
                                <div class="px-5 py-3.5 bg-[#1E1E1E] border-t border-[#262626] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                                    <p id="cs-modal-caption" class="font-mono text-xs text-[#D4D4D4] leading-relaxed"></p>
                                    <span data-i18n="modal.switchKeys" class="font-mono text-[11px] text-[#7E7E7E] shrink-0">← / → keys to switch views</span>
                                </div>
                            </div>
                        </div>

                        <!-- Architecture 3-Column Breakdown -->
                        <div id="cs-modal-arch" class="grid grid-cols-1 md:grid-cols-3 gap-4"></div>

                        <!-- Stack Tags + Repo CTA -->
                        <div class="flex flex-col md:flex-row md:items-center justify-between gap-6 pt-4 border-t border-[#262626]">
                            <div id="cs-modal-stack" class="flex flex-wrap gap-2"></div>
                            <a id="cs-modal-repo" href="#" target="_blank" rel="noopener noreferrer"
                               class="shrink-0 inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-[#455CE9] hover:bg-[#364bd4] text-white font-['DM_Sans'] font-medium text-sm transition">
                                <i class="fab fa-github text-base"></i>
                                <span id="cs-modal-repo-label">View Repository</span>
                                <i class="fas fa-arrow-up-right-from-square text-xs"></i>
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            <!-- ABOUT & QUANTIFIED IMPACT MODAL -->
            <div id="about-modal"
                 class="fixed inset-0 z-[100] hidden items-center justify-center bg-black/85 backdrop-blur-md p-4 md:p-8"
                 role="dialog" aria-modal="true" aria-labelledby="about-modal-title">
                <div class="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-[32px] bg-[#141414] border border-[#262626] text-white shadow-2xl p-6 md:p-10 space-y-8">
                    <!-- Header -->
                    <div class="flex items-start justify-between gap-4 border-b border-[#262626] pb-6">
                        <div class="flex items-center gap-4">
                            <div class="w-16 h-16 rounded-full overflow-hidden bg-[#1E1E1E] border border-[#262626] shrink-0 flex items-center justify-center">
                                <img src="assets/profile.jpg" alt="Emmanuel Rodríguez Mendoza"
                                     class="w-full h-full object-cover object-top grayscale contrast-110"
                                     onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                                <span class="hidden w-full h-full items-center justify-center font-['DM_Sans'] font-medium text-lg text-white">ER</span>
                            </div>
                            <div>
                                <span data-i18n="about.eyebrow" class="font-mono text-xs uppercase tracking-widest text-[#7E7E7E]">About &amp; Quantified Impact</span>
                                <h3 id="about-modal-title" class="font-['DM_Sans'] text-2xl md:text-3xl font-medium text-white">Emmanuel Rodríguez Mendoza</h3>
                                <p data-i18n="about.role" class="font-['DM_Sans'] text-sm font-light text-[#AAAAAA]">People &amp; Data Analytics Specialist • Software &amp; Automation Developer</p>
                            </div>
                        </div>
                        <button type="button" id="about-modal-close" data-i18n-aria="modal.closeAbout" aria-label="Close profile modal"
                                class="shrink-0 w-11 h-11 rounded-full bg-[#262626] text-[#D4D4D4] hover:bg-white hover:text-black transition flex items-center justify-center cursor-pointer">
                            <i class="fas fa-times text-base"></i>
                        </button>
                    </div>

                    <!-- Quantified Impact Strip -->
                    <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
                        <div class="rounded-[22px] bg-[#1E1E1E] p-5 border border-[#262626]">
                            <div data-i18n="about.kpi1Label" class="font-mono text-[11px] uppercase tracking-wider text-[#7E7E7E]">Analyzed Workforce</div>
                            <div class="font-['DM_Sans'] text-3xl font-medium text-white mt-1">4,500+</div>
                            <div data-i18n="about.kpi1Sub" class="font-['DM_Sans'] text-xs font-light text-[#AAAAAA] mt-1">Granular employee records modeled</div>
                        </div>
                        <div class="rounded-[22px] bg-[#1E1E1E] p-5 border border-[#262626]">
                            <div data-i18n="about.kpi2Label" class="font-mono text-[11px] uppercase tracking-wider text-[#7E7E7E]">P&amp;L Impact Exposure</div>
                            <div class="font-['DM_Sans'] text-3xl font-medium text-white mt-1">$6.44M</div>
                            <div data-i18n="about.kpi2Sub" class="font-['DM_Sans'] text-xs font-light text-[#AAAAAA] mt-1">Turnover &amp; SLA penalty risk quantified</div>
                        </div>
                        <div class="rounded-[22px] bg-[#1E1E1E] p-5 border border-[#262626]">
                            <div data-i18n="about.kpi3Label" class="font-mono text-[11px] uppercase tracking-wider text-[#7E7E7E]">DAX Simulation ROI</div>
                            <div class="font-['DM_Sans'] text-3xl font-medium text-white mt-1">7,470%</div>
                            <div data-i18n="about.kpi3Sub" class="font-['DM_Sans'] text-xs font-light text-[#AAAAAA] mt-1">Dynamic ROI with 0.2-month payback</div>
                        </div>
                        <div class="rounded-[22px] bg-[#1E1E1E] p-5 border border-[#262626]">
                            <div data-i18n="about.kpi4Label" class="font-mono text-[11px] uppercase tracking-wider text-[#7E7E7E]">Compliance Audits</div>
                            <div class="font-['DM_Sans'] text-3xl font-medium text-white mt-1">100%</div>
                            <div data-i18n="about.kpi4Sub" class="font-['DM_Sans'] text-xs font-light text-[#AAAAAA] mt-1">Automated .docx &amp; SMTP reporting</div>
                        </div>
                    </div>

                    <!-- Narrative -->
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div class="rounded-[24px] bg-[#1E1E1E] p-6 space-y-2.5">
                            <div data-i18n="about.card1Title" class="font-['DM_Sans'] text-lg font-medium text-white">Multidisciplinary Foundation</div>
                            <p data-i18n-html="about.card1Html" class="font-['DM_Sans'] text-sm font-light text-[#AAAAAA] leading-relaxed">
                                Combining a <strong class="text-white font-medium">Master’s in HR Management</strong>, a <strong class="text-white font-medium">Psychology background</strong>, and <strong class="text-white font-medium">Software Analysis &amp; Development (ADSO)</strong> to bridge executive business strategy with hands-on technical execution.
                            </p>
                        </div>
                        <div class="rounded-[24px] bg-[#1E1E1E] p-6 space-y-2.5">
                            <div data-i18n="about.card2Title" class="font-['DM_Sans'] text-lg font-medium text-white">Technical Focus</div>
                            <p data-i18n-html="about.card2Html" class="font-['DM_Sans'] text-sm font-light text-[#AAAAAA] leading-relaxed">
                                Relational querying &amp; Kimball Star Schemas in <strong class="text-white font-medium">SQL &amp; PostgreSQL</strong>, prescriptive C-Level simulators in <strong class="text-white font-medium">Power BI (DAX)</strong>, and modular <strong class="text-white font-medium">Python RPA, OCR &amp; document automation</strong> pipelines.
                            </p>
                        </div>
                    </div>

                    <!-- Footer Actions -->
                    <div class="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#262626]">
                        <div data-i18n="contact.locationValue" class="font-mono text-xs text-[#7E7E7E]">
                            Colombia • Remote &amp; Relocation Ready
                        </div>
                        <div class="flex flex-wrap items-center gap-3">
                            <a href="mailto:mendozarm2308@gmail.com?subject=Project%20Inquiry%20%E2%80%94%20Emmanuel%20Rodr%C3%ADguez"
                               data-i18n="about.emailCta"
                               class="js-email-trigger px-5 py-2.5 rounded-full bg-[#455CE9] hover:bg-[#364bd4] text-white text-sm font-['DM_Sans'] font-medium transition">
                                Email Me
                            </a>
                            <a href="https://www.linkedin.com/in/emmanuel-rodríguez-mendoza-aa638a220" target="_blank" rel="noopener noreferrer"
                               class="px-5 py-2.5 rounded-full bg-[#262626] hover:bg-[#333333] text-white text-sm font-['DM_Sans'] font-normal transition">
                                LinkedIn
                            </a>
                            <a href="https://github.com/rodriguezmendozaemmanuel5" target="_blank" rel="noopener noreferrer"
                               class="px-5 py-2.5 rounded-full bg-[#262626] hover:bg-[#333333] text-white text-sm font-['DM_Sans'] font-normal transition">
                                GitHub
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        `;
        document.body.appendChild(modalWrapper);
    }

    // =========================================================================
    // 5. CASE STUDY LIGHTBOX CONTROLLER
    // =========================================================================
    function getProjectsMap() {
        return PROJECTS_DATA[currentLang] || PROJECTS_DATA.en;
    }

    function renderTabMedia(project, index) {
        const tab = project.tabs[index];
        if (!tab) return;
        activeTabIndex = index;

        const stage = document.getElementById('cs-modal-stage');
        const caption = document.getElementById('cs-modal-caption');
        caption.textContent = tab.caption;

        stage.innerHTML = '';
        const img = document.createElement('img');
        img.src = tab.src;
        img.alt = `${project.title} — ${tab.label}`;
        img.className = 'w-full max-h-[62vh] object-contain transition-opacity duration-200';
        img.onerror = () => {
            stage.innerHTML = `
                <div class="w-full py-16 px-8 flex flex-col items-center justify-center text-center space-y-3 bg-[#0A0A0A]">
                    <div class="w-16 h-16 rounded-full bg-[#1E1E1E] border border-[#262626] flex items-center justify-center text-[#D4D4D4]">
                        <i class="fas fa-layer-group text-2xl"></i>
                    </div>
                    <div class="font-['DM_Sans'] text-lg font-medium text-white">${project.title} — ${tab.label}</div>
                    <p class="font-mono text-xs text-[#7E7E7E] max-w-md">${t('modal.previewFallback')} <code class="text-[#D4D4D4]">${tab.src}</code></p>
                </div>
            `;
        };
        stage.appendChild(img);

        document.querySelectorAll('#cs-modal-tabs button').forEach((btn, idx) => {
            if (idx === index) {
                btn.className = 'px-4 py-2 rounded-full text-xs font-mono bg-white text-black font-medium transition cursor-pointer';
            } else {
                btn.className = 'px-4 py-2 rounded-full text-xs font-mono bg-[#1E1E1E] text-[#AAAAAA] hover:text-white border border-[#262626] transition cursor-pointer';
            }
        });
    }

    function openCaseStudy(projectId, initialTabIndex = 0) {
        const project = getProjectsMap()[projectId];
        if (!project) return;
        activeProjectId = projectId;
        activeTabIndex = Math.min(initialTabIndex, project.tabs.length - 1);

        document.getElementById('cs-modal-badge').textContent = project.badge;
        document.getElementById('cs-modal-title').textContent = project.title;
        document.getElementById('cs-modal-subtitle').textContent = project.subtitle;

        document.getElementById('cs-modal-metrics').innerHTML = project.metrics
            .map(m => `
                <div class="rounded-[20px] bg-[#1E1E1E] border border-[#262626] px-4 py-3.5">
                    <div class="font-mono text-[11px] uppercase tracking-wider text-[#7E7E7E]">${m.label}</div>
                    <div class="font-['DM_Sans'] text-xl md:text-2xl font-medium text-white mt-0.5">${m.value}</div>
                </div>
            `)
            .join('');

        const tabsContainer = document.getElementById('cs-modal-tabs');
        tabsContainer.innerHTML = '';
        project.tabs.forEach((tab, idx) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.textContent = tab.label;
            btn.addEventListener('click', () => renderTabMedia(project, idx));
            tabsContainer.appendChild(btn);
        });

        document.getElementById('cs-modal-arch').innerHTML = project.architecture
            .map(item => `
                <div class="rounded-[22px] bg-[#1E1E1E] p-5 border border-[#262626] space-y-1.5">
                    <div class="font-['DM_Sans'] text-base font-medium text-white">${item.title}</div>
                    <p class="font-['DM_Sans'] text-xs md:text-sm font-light text-[#AAAAAA] leading-relaxed">${item.text}</p>
                </div>
            `)
            .join('');

        document.getElementById('cs-modal-stack').innerHTML = project.stack
            .map(s => `<span class="px-3.5 py-1.5 rounded-full bg-[#1E1E1E] border border-[#262626] font-mono text-xs text-[#D4D4D4]">${s}</span>`)
            .join('');

        const repoLink = document.getElementById('cs-modal-repo');
        repoLink.href = project.repoUrl;
        document.getElementById('cs-modal-repo-label').textContent = project.repoLabel;

        renderTabMedia(project, activeTabIndex);

        const modal = document.getElementById('case-study-modal');
        modal.classList.remove('hidden');
        modal.classList.add('flex');
        document.body.style.overflow = 'hidden';
    }

    function closeCaseStudy() {
        const modal = document.getElementById('case-study-modal');
        if (!modal) return;
        modal.classList.add('hidden');
        modal.classList.remove('flex');
        activeProjectId = null;
        document.body.style.overflow = '';
    }

    // =========================================================================
    // 6. ABOUT MODAL CONTROLLER
    // =========================================================================
    function openAboutModal() {
        const modal = document.getElementById('about-modal');
        if (!modal) return;
        modal.classList.remove('hidden');
        modal.classList.add('flex');
        document.body.style.overflow = 'hidden';
    }

    function closeAboutModal() {
        const modal = document.getElementById('about-modal');
        if (!modal) return;
        modal.classList.add('hidden');
        modal.classList.remove('flex');
        document.body.style.overflow = '';
    }

    // =========================================================================
    // 7. MAGNETIC CTA PHYSICS (#455CE9 BUTTON)
    // =========================================================================
    function initMagneticButtons() {
        if (window.matchMedia('(pointer: coarse)').matches ||
            window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            return;
        }

        document.querySelectorAll('.magnetic-btn').forEach(btn => {
            const strength = Number(btn.dataset.magneticStrength || 26);

            btn.addEventListener('mousemove', e => {
                const rect = btn.getBoundingClientRect();
                const relX = e.clientX - (rect.left + rect.width / 2);
                const relY = e.clientY - (rect.top + rect.height / 2);
                const moveX = (relX / (rect.width / 2)) * strength;
                const moveY = (relY / (rect.height / 2)) * strength;
                btn.style.transform = `translate3d(${moveX.toFixed(1)}px, ${moveY.toFixed(1)}px, 0)`;
            });

            btn.addEventListener('mouseleave', () => {
                btn.style.transform = 'translate3d(0, 0, 0)';
            });
        });
    }

    // =========================================================================
    // 8. PROJECTS CATEGORY FILTERING
    // =========================================================================
    function initProjectFilters() {
        const filterButtons = document.querySelectorAll('[data-filter-btn]');
        const projectCards = document.querySelectorAll('[data-project-category]');
        if (!filterButtons.length || !projectCards.length) return;

        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const selected = btn.dataset.filterBtn;

                filterButtons.forEach(b => {
                    const isActive = b === btn;
                    b.setAttribute('aria-pressed', isActive ? 'true' : 'false');
                    if (isActive) {
                        b.classList.add('bg-[#000000]', 'text-[#FFFFFF]', 'border-[#000000]');
                        b.classList.remove('bg-[#FFFFFF]', 'text-[#000000]');
                    } else {
                        b.classList.remove('bg-[#000000]', 'text-[#FFFFFF]');
                        b.classList.add('bg-[#FFFFFF]', 'text-[#000000]', 'border-[#000000]');
                    }
                });

                projectCards.forEach(card => {
                    const cat = card.dataset.projectCategory;
                    const show = selected === 'all' || cat === selected;
                    card.classList.toggle('hidden', !show);
                });
            });
        });
    }

    // =========================================================================
    // 9. SINGLE-PAGE DOCK SCROLL-SPY (#home -> #projects -> #skills -> #contact)
    // =========================================================================
    function initDockScrollSpy() {
        const dockLinks = Array.from(document.querySelectorAll('[data-dock-section]'));
        if (!dockLinks.length) return;

        const sections = dockLinks
            .map(link => document.getElementById(link.dataset.dockSection))
            .filter(Boolean);

        const setActive = (sectionId) => {
            dockLinks.forEach(link => {
                const isActive = link.dataset.dockSection === sectionId;
                if (isActive) {
                    link.classList.add('bg-[#D4D4D4]', 'text-[#000000]');
                    link.classList.remove('bg-[#262626]', 'text-[#D4D4D4]', 'hover:bg-[#333333]', 'hover:text-white');
                    link.setAttribute('aria-current', 'location');
                } else {
                    link.classList.remove('bg-[#D4D4D4]', 'text-[#000000]');
                    link.classList.add('bg-[#262626]', 'text-[#D4D4D4]', 'hover:bg-[#333333]', 'hover:text-white');
                    link.removeAttribute('aria-current');
                }
            });
        };

        const updateFromScroll = () => {
            const scrollMid = window.scrollY + window.innerHeight * 0.38;
            let currentId = sections[0]?.id || 'home';

            for (const sec of sections) {
                if (sec.offsetTop <= scrollMid) {
                    currentId = sec.id;
                }
            }

            if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 120) {
                if (document.getElementById('contact')) currentId = 'contact';
            }

            setActive(currentId);
        };

        let ticking = false;
        window.addEventListener('scroll', () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    updateFromScroll();
                    ticking = false;
                });
                ticking = true;
            }
        }, { passive: true });

        updateFromScroll();
    }

    // =========================================================================
    // 10. SUBTLE SCROLL REVEAL FOR SECTIONS
    // =========================================================================
    function initScrollReveal() {
        const targets = document.querySelectorAll('.reveal-section');
        if (!targets.length) return;

        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
            targets.forEach(el => el.classList.add('is-visible'));
            return;
        }

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08 });

        targets.forEach(el => observer.observe(el));
    }

    // =========================================================================
    // 11. EMAIL CTA FEEDBACK TOAST (MAILTO + CLIPBOARD + GMAIL WEB FALLBACK)
    // =========================================================================
    let toastEl = null;
    let hideTimer = null;

    function updateToastLanguage() {
        if (!toastEl) return;
        const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(EMAIL)}&su=${encodeURIComponent(t('contact.mailSubject'))}`;
        const copiedEl = toastEl.querySelector('.js-toast-copied');
        const gmailEl = toastEl.querySelector('.js-toast-gmail');
        if (copiedEl) copiedEl.textContent = t('toast.copied');
        if (gmailEl) {
            gmailEl.textContent = t('toast.openGmail');
            gmailEl.setAttribute('href', gmailUrl);
        }
    }

    function initEmailTriggerToast() {
        function showToast() {
            if (!toastEl) {
                toastEl = document.createElement('div');
                toastEl.className = 'fixed bottom-24 left-1/2 -translate-x-1/2 z-[120] bg-[#171717] text-white border border-[#262626] rounded-full px-5 py-3 shadow-2xl flex items-center gap-4 text-xs sm:text-sm font-mono transition-opacity duration-300';
                toastEl.innerHTML = `
                    <span class="flex items-center gap-2">
                        <span class="w-2 h-2 rounded-full bg-[#455CE9]"></span>
                        <span><strong>${EMAIL}</strong> <span class="js-toast-copied"></span></span>
                    </span>
                    <a href="#" target="_blank" rel="noopener noreferrer"
                       class="js-toast-gmail px-3.5 py-1 rounded-full bg-[#455CE9] hover:bg-[#364bd4] text-white font-sans font-medium text-xs transition">
                    </a>
                `;
                document.body.appendChild(toastEl);
            }
            updateToastLanguage();
            toastEl.style.opacity = '1';
            toastEl.style.pointerEvents = 'auto';
            clearTimeout(hideTimer);
            hideTimer = setTimeout(() => {
                if (toastEl) {
                    toastEl.style.opacity = '0';
                    toastEl.style.pointerEvents = 'none';
                }
            }, 6500);
        }

        document.querySelectorAll('.js-email-trigger').forEach(el => {
            el.addEventListener('click', () => {
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    navigator.clipboard.writeText(EMAIL).catch(() => {});
                }
                showToast();
            });
        });
    }

    // =========================================================================
    // 12. BOOTSTRAP ON DOM READY
    // =========================================================================
    document.addEventListener('DOMContentLoaded', () => {
        injectModals();

        // Detect and immediately apply language (auto ES for Spanish browsers + manual toggle)
        applyLanguage(detectInitialLanguage(), false);

        // Bind EN / ES Switcher buttons
        document.querySelectorAll('[data-lang-btn]').forEach(btn => {
            btn.addEventListener('click', () => {
                applyLanguage(btn.dataset.langBtn, true);
            });
        });

        // Bind Case Study Triggers
        document.querySelectorAll('[data-project-id]').forEach(el => {
            el.addEventListener('click', () => openCaseStudy(el.dataset.projectId));
            el.addEventListener('keydown', e => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openCaseStudy(el.dataset.projectId);
                }
            });
        });

        // Bind About Modal Triggers
        document.querySelectorAll('[data-open-about]').forEach(el => {
            el.addEventListener('click', e => {
                e.preventDefault();
                openAboutModal();
            });
        });

        // Close buttons & backdrop clicks
        const csModal = document.getElementById('case-study-modal');
        document.getElementById('cs-modal-close')?.addEventListener('click', closeCaseStudy);
        csModal?.addEventListener('click', e => {
            if (e.target === csModal) closeCaseStudy();
        });

        const aboutModal = document.getElementById('about-modal');
        document.getElementById('about-modal-close')?.addEventListener('click', closeAboutModal);
        aboutModal?.addEventListener('click', e => {
            if (e.target === aboutModal) closeAboutModal();
        });

        // Keyboard navigation
        document.addEventListener('keydown', e => {
            if (e.key === 'Escape') {
                closeCaseStudy();
                closeAboutModal();
            } else if (activeProjectId && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
                const project = getProjectsMap()[activeProjectId];
                if (!project) return;
                const count = project.tabs.length;
                const nextIdx = e.key === 'ArrowRight'
                    ? (activeTabIndex + 1) % count
                    : (activeTabIndex - 1 + count) % count;
                renderTabMedia(project, nextIdx);
            }
        });

        // Back-to-top buttons
        document.querySelectorAll('.js-back-to-top').forEach(btn => {
            btn.addEventListener('click', () => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        });

        initMagneticButtons();
        initProjectFilters();
        initDockScrollSpy();
        initScrollReveal();
        initEmailTriggerToast();
    });
})();
