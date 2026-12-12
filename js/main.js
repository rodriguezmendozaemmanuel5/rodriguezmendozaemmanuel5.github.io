/**
 * Shared Portfolio Engine — Emmanuel Rodríguez Mendoza
 * Handles:
 *  - Multi-Tab HD Case Study Lightbox Modal (all 4 projects)
 *  - "About & Quantified Impact" Modal (Dock Avatar + "More about me")
 *  - Magnetic Circular CTA Physics (#455CE9 Get in touch button)
 *  - Category Filtering on projects.html
 *  - Smooth Back-to-Top & Graceful Image Fallbacks
 */

(() => {
    'use strict';

    // =========================================================================
    // 1. CENTRALIZED CASE STUDY DATA
    // =========================================================================
    const PROJECTS = {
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
                    caption: 'SuperHUB Executive Command Center — Real-time monitoring of automated extraction queues, bot health, and throughput KPIs.'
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
    };

    // =========================================================================
    // 2. INJECT SHARED MODALS (CASE STUDY LIGHTBOX + ABOUT & IMPACT MODAL)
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
                        <button type="button" id="cs-modal-close" aria-label="Close case study"
                                class="shrink-0 w-11 h-11 rounded-full bg-[#262626] text-[#D4D4D4] hover:bg-white hover:text-black transition flex items-center justify-center">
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
                                    <span class="font-mono text-[11px] text-[#7E7E7E] shrink-0">← / → keys to switch views</span>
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
                                <span class="font-mono text-xs uppercase tracking-widest text-[#7E7E7E]">About & Quantified Impact</span>
                                <h3 id="about-modal-title" class="font-['DM_Sans'] text-2xl md:text-3xl font-medium text-white">Emmanuel Rodríguez Mendoza</h3>
                                <p class="font-['DM_Sans'] text-sm font-light text-[#AAAAAA]">People & Data Analytics Specialist • Python Automation Developer</p>
                            </div>
                        </div>
                        <button type="button" id="about-modal-close" aria-label="Close profile modal"
                                class="shrink-0 w-11 h-11 rounded-full bg-[#262626] text-[#D4D4D4] hover:bg-white hover:text-black transition flex items-center justify-center">
                            <i class="fas fa-times text-base"></i>
                        </button>
                    </div>

                    <!-- Quantified Impact Strip -->
                    <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
                        <div class="rounded-[22px] bg-[#1E1E1E] p-5 border border-[#262626]">
                            <div class="font-mono text-[11px] uppercase tracking-wider text-[#7E7E7E]">Analyzed Workforce</div>
                            <div class="font-['DM_Sans'] text-3xl font-medium text-white mt-1">4,500+</div>
                            <div class="font-['DM_Sans'] text-xs font-light text-[#AAAAAA] mt-1">Granular employee records modeled</div>
                        </div>
                        <div class="rounded-[22px] bg-[#1E1E1E] p-5 border border-[#262626]">
                            <div class="font-mono text-[11px] uppercase tracking-wider text-[#7E7E7E]">P&L Impact Exposure</div>
                            <div class="font-['DM_Sans'] text-3xl font-medium text-white mt-1">$6.44M</div>
                            <div class="font-['DM_Sans'] text-xs font-light text-[#AAAAAA] mt-1">Turnover & SLA penalty risk quantified</div>
                        </div>
                        <div class="rounded-[22px] bg-[#1E1E1E] p-5 border border-[#262626]">
                            <div class="font-mono text-[11px] uppercase tracking-wider text-[#7E7E7E]">DAX Simulation ROI</div>
                            <div class="font-['DM_Sans'] text-3xl font-medium text-white mt-1">7,470%</div>
                            <div class="font-['DM_Sans'] text-xs font-light text-[#AAAAAA] mt-1">Dynamic ROI with 0.2-month payback</div>
                        </div>
                        <div class="rounded-[22px] bg-[#1E1E1E] p-5 border border-[#262626]">
                            <div class="font-mono text-[11px] uppercase tracking-wider text-[#7E7E7E]">Compliance Audits</div>
                            <div class="font-['DM_Sans'] text-3xl font-medium text-white mt-1">100%</div>
                            <div class="font-['DM_Sans'] text-xs font-light text-[#AAAAAA] mt-1">Automated .docx & SMTP reporting</div>
                        </div>
                    </div>

                    <!-- Narrative -->
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div class="rounded-[24px] bg-[#1E1E1E] p-6 space-y-2.5">
                            <div class="font-['DM_Sans'] text-lg font-medium text-white">Multidisciplinary Foundation</div>
                            <p class="font-['DM_Sans'] text-sm font-light text-[#AAAAAA] leading-relaxed">
                                Combining a <strong class="text-white font-medium">Master’s in HR Management</strong>, a <strong class="text-white font-medium">Psychology background</strong>, and <strong class="text-white font-medium">Software Analysis & Development (ADSO)</strong> to bridge executive business strategy with hands-on technical execution.
                            </p>
                        </div>
                        <div class="rounded-[24px] bg-[#1E1E1E] p-6 space-y-2.5">
                            <div class="font-['DM_Sans'] text-lg font-medium text-white">Technical Focus</div>
                            <p class="font-['DM_Sans'] text-sm font-light text-[#AAAAAA] leading-relaxed">
                                Relational querying & Kimball Star Schemas in <strong class="text-white font-medium">SQL & PostgreSQL</strong>, prescriptive C-Level simulators in <strong class="text-white font-medium">Power BI (DAX)</strong>, and modular <strong class="text-white font-medium">Python RPA, OCR & document automation</strong> pipelines.
                            </p>
                        </div>
                    </div>

                    <!-- Footer Actions -->
                    <div class="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#262626]">
                        <div class="font-mono text-xs text-[#7E7E7E]">
                            Colombia • Remote & Relocation Ready
                        </div>
                        <div class="flex flex-wrap items-center gap-3">
                            <a href="mailto:mendozarm2308@gmail.com?subject=Portfolio%20Inquiry%20%E2%80%94%20Emmanuel%20Rodr%C3%ADguez"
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
    // 3. CASE STUDY LIGHTBOX CONTROLLER
    // =========================================================================
    let activeProject = null;
    let activeTabIndex = 0;

    function renderTabMedia(project, index) {
        const tab = project.tabs[index];
        if (!tab) return;
        activeTabIndex = index;

        const stage = document.getElementById('cs-modal-stage');
        const caption = document.getElementById('cs-modal-caption');
        caption.textContent = tab.caption;

        // Render image with clean editorial fallback if asset is not yet uploaded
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
                    <p class="font-mono text-xs text-[#7E7E7E] max-w-md">Preview asset <code class="text-[#D4D4D4]">${tab.src}</code> ready for upload into <code>assets/</code>.</p>
                </div>
            `;
        };
        stage.appendChild(img);

        // Update active tab button styling
        document.querySelectorAll('#cs-modal-tabs button').forEach((btn, idx) => {
            if (idx === index) {
                btn.className = 'px-4 py-2 rounded-full text-xs font-mono bg-white text-black font-medium transition';
            } else {
                btn.className = 'px-4 py-2 rounded-full text-xs font-mono bg-[#1E1E1E] text-[#AAAAAA] hover:text-white border border-[#262626] transition';
            }
        });
    }

    function openCaseStudy(projectId) {
        const project = PROJECTS[projectId];
        if (!project) return;
        activeProject = project;
        activeTabIndex = 0;

        document.getElementById('cs-modal-badge').textContent = project.badge;
        document.getElementById('cs-modal-title').textContent = project.title;
        document.getElementById('cs-modal-subtitle').textContent = project.subtitle;

        // Metrics
        document.getElementById('cs-modal-metrics').innerHTML = project.metrics
            .map(m => `
                <div class="rounded-[20px] bg-[#1E1E1E] border border-[#262626] px-4 py-3.5">
                    <div class="font-mono text-[11px] uppercase tracking-wider text-[#7E7E7E]">${m.label}</div>
                    <div class="font-['DM_Sans'] text-xl md:text-2xl font-medium text-white mt-0.5">${m.value}</div>
                </div>
            `)
            .join('');

        // Tabs
        const tabsContainer = document.getElementById('cs-modal-tabs');
        tabsContainer.innerHTML = '';
        project.tabs.forEach((tab, idx) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.textContent = tab.label;
            btn.addEventListener('click', () => renderTabMedia(project, idx));
            tabsContainer.appendChild(btn);
        });

        // Architecture
        document.getElementById('cs-modal-arch').innerHTML = project.architecture
            .map(item => `
                <div class="rounded-[22px] bg-[#1E1E1E] p-5 border border-[#262626] space-y-1.5">
                    <div class="font-['DM_Sans'] text-base font-medium text-white">${item.title}</div>
                    <p class="font-['DM_Sans'] text-xs md:text-sm font-light text-[#AAAAAA] leading-relaxed">${item.text}</p>
                </div>
            `)
            .join('');

        // Stack
        document.getElementById('cs-modal-stack').innerHTML = project.stack
            .map(s => `<span class="px-3.5 py-1.5 rounded-full bg-[#1E1E1E] border border-[#262626] font-mono text-xs text-[#D4D4D4]">${s}</span>`)
            .join('');

        // Repo link
        const repoLink = document.getElementById('cs-modal-repo');
        repoLink.href = project.repoUrl;
        document.getElementById('cs-modal-repo-label').textContent = project.repoLabel;

        // Render initial tab
        renderTabMedia(project, 0);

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
        activeProject = null;
        document.body.style.overflow = '';
    }

    // =========================================================================
    // 4. ABOUT MODAL CONTROLLER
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
    // 5. MAGNETIC CTA PHYSICS (#455CE9 BUTTON)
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
    // 6. PROJECTS CATEGORY FILTERING (projects.html)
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
    // 7. BOOTSTRAP ON DOM READY
    // =========================================================================
    document.addEventListener('DOMContentLoaded', () => {
        injectModals();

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

        // Bind About Modal Triggers (Dock Avatar + "More about me")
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
            } else if (activeProject && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
                const count = activeProject.tabs.length;
                const nextIdx = e.key === 'ArrowRight'
                    ? (activeTabIndex + 1) % count
                    : (activeTabIndex - 1 + count) % count;
                renderTabMedia(activeProject, nextIdx);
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

    // =========================================================================
    // 8. SINGLE-PAGE DOCK SCROLL-SPY (#home -> #projects -> #skills -> #contact)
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

            // If scrolled near the bottom of the page, highlight contact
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
    // 9. SUBTLE SCROLL REVEAL FOR SECTIONS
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
    // 10. EMAIL CTA FEEDBACK TOAST (MAILTO + CLIPBOARD + GMAIL WEB FALLBACK)
    // =========================================================================
    function initEmailTriggerToast() {
        const EMAIL = 'mendozarm2308@gmail.com';
        const GMAIL_URL = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(EMAIL)}&su=${encodeURIComponent('Project Inquiry — Emmanuel Rodríguez')}`;

        let toastEl = null;
        let hideTimer = null;

        function showToast() {
            if (!toastEl) {
                toastEl = document.createElement('div');
                toastEl.className = 'fixed bottom-24 left-1/2 -translate-x-1/2 z-[120] bg-[#171717] text-white border border-[#262626] rounded-full px-5 py-3 shadow-2xl flex items-center gap-4 text-xs sm:text-sm font-mono transition-opacity duration-300';
                toastEl.innerHTML = `
                    <span class="flex items-center gap-2">
                        <span class="w-2 h-2 rounded-full bg-[#455CE9]"></span>
                        <span><strong>${EMAIL}</strong> copied</span>
                    </span>
                    <a href="${GMAIL_URL}" target="_blank" rel="noopener noreferrer"
                       class="px-3.5 py-1 rounded-full bg-[#455CE9] hover:bg-[#364bd4] text-white font-sans font-medium text-xs transition">
                        Open Gmail ↗
                    </a>
                `;
                document.body.appendChild(toastEl);
            }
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
})();
