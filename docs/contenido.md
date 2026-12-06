# Contenido del portafolio: fuente de verdad

> Documento de trabajo. Todo lo que está aquí es lo que irá a la web; lo marcado con `[PENDIENTE]` no se publica
> hasta tener el dato. Idioma por defecto: **EN**, con botón a **ES**.
>
> El texto publicado vive en `src/content.js`. Desde la versión React la página usa menos texto que este documento
> y no tiene franja de cifras aparte.
>
> Reglas de confidencialidad: no se nombra al empleador; TITA se describe de forma genérica, sin repo,
> coautor ni entidad; no se publican nombres de autoridades ni datos de estudiantes; Summit sin nombres de empresas.

---

## 0. Meta / SEO

| | EN | ES |
|---|---|---|
| Title | Gabriel Calderón · Data Science for Fraud Prevention | Gabriel Calderón · Ciencia de datos para prevención de fraude |
| Description | Fraud analytics, anomaly detection and automation for financial services. Software Engineer from Ecuador, open to remote roles. | Analítica de fraude, detección de anomalías y automatización para servicios financieros. Ingeniero de Software, disponible para trabajo remoto. |

Navegación: About · Impact · Experience · Projects · Leadership · Skills · Contact  /  Sobre mí · Impacto · Experiencia · Proyectos · Liderazgo · Skills · Contacto

---

## 1. Hero

Enfoque (dic 2026): perfil de datos para ciberfraude. Orden: cifras (36 h → 5 min, 112+ h/semana), nombre, titular,
subtítulo, stack y CTAs. Confirmado y publicable: detección de anomalías con desviaciones estándar, reglas y árboles;
entrenamiento y evaluación de modelos con precision, recall y F1-score. La foto va en «About».

**EN**
- Eyebrow: `Data & ML · Fraud Prevention`
- H1: **Gabriel Calderón**
- Headline: Data science for fraud: from transaction data to alerts in minutes.
- Sub: Fraud analytics trainee and final-semester Software Engineering student, open to remote roles.
- CTAs: `Get in touch` · `LinkedIn` · `GitHub` · (`Download CV` → [PENDIENTE: PDF])

**ES**
- Eyebrow: `Data & ML · Prevención de fraude`
- H1: **Gabriel Calderón**
- Headline: Ciencia de datos contra el fraude: de la transacción a la alerta en minutos.
- Sub: Trainee de analítica de fraude y estudiante de último semestre de Software, disponible en remoto.
- CTAs: `Hablemos` · `LinkedIn` · `GitHub` · (`Descargar CV` → [PENDIENTE])

---

## 2. Impact (franja de cifras)

| Cifra | EN | ES |
|---|---|---|
| **36 h → 5 min** | Fraud alert detection time | Tiempo de detección de alertas de fraude |
| **112+ h/week** | Manual team work now fully automated | Horas semanales de trabajo manual, hoy automáticas |
| **3,000+** | Attendees at university events powered by apps I led | Asistentes en eventos universitarios con apps que lideré |
| **71** | People in the student government team I helped organize | Personas en el equipo de gobierno estudiantil que ayudé a organizar |

---

## 3. About

**EN**
I'm a Software Engineer who ended up falling for fraud. At work I moved a fraud team from spreadsheets and
after-the-fact reviews to real-time observability, anomaly detection and automated alerts. My thesis goes one step
further: a system that recommends anti-fraud rules and simulates their impact before they go live.

Outside work I like building things for people at scale: I served as Vice President of my university's student
government, where I treated a 71-person volunteer organization like a company, with roles, processes and
data, and led apps used by thousands of students. I also run the university running club, because good
teams are built off the screen too.

**ES**
Soy Ingeniero de Software y terminé enamorándome del fraude. En el trabajo llevé a un equipo de fraude de los Excel y
las revisiones a posteriori a observabilidad en tiempo real, detección de anomalías y alertas automáticas. Mi tesis va
un paso más allá: un sistema que recomienda reglas antifraude y simula su impacto antes de ponerlas en producción.

Fuera del trabajo me gusta construir cosas para muchas personas: fui Vicepresidente del gobierno estudiantil de mi
universidad, donde manejé una organización de 71 voluntarios como una empresa, con roles, procesos y datos, y lideré
apps que usaron miles de estudiantes. También presido el club de running de la U, porque los buenos equipos
también se construyen fuera de la pantalla.

Foto: `static/img/foto_actual.jpeg` (a confirmar en diseño).

---

## 4. Experience

### Fraud Analytics Trainee · Financial services company (Ecuador) · 2025 – Present
**EN**: From reactive to proactive fraud monitoring.
- Replaced spreadsheet-based monitoring with an observability dashboard for transactional behavior.
- Built anomaly detection and automated alerting: detection time dropped from up to **36 hours to 5 minutes**,
  and decision time followed.
- Automated team processes that took hours down to seconds, removing **112+ hours/week** of manual work.
- Stack: Python · Polars · SQL · ETL pipelines · dashboards.

**ES**: Del monitoreo reactivo al proactivo.
- Reemplacé el monitoreo en Excel por un tablero de observabilidad del comportamiento transaccional.
- Implementé detección de anomalías y alertas automáticas: la detección pasó de hasta **36 horas a 5 minutos**, y
  la toma de decisiones con ella.
- Automaticé procesos del equipo que tomaban horas y hoy toman segundos, eliminando **más de 112 h/semana** de trabajo
  manual.

### Software Engineering · Universidad de las Américas (UDLA) · Graduating Feb 2027
- GPA 9.39/10. Thesis: anti-fraud rule recommendation with impact simulation (see Projects).
- ES: Promedio 9.39/10. Tesis: recomendación de reglas antifraude con simulación de impacto.

---

## 5. Featured projects (caso de estudio: problema → lo que hice → impacto)

### 5.1 Anti-fraud rule recommender (Thesis) · Product Owner
**EN**
- *Problem*: Fraud teams tune blocking rules by intuition, and every bad rule either lets fraud through or blocks
  good customers.
- *What I did*: Product Owner of a two-person team. Defined the product, backlog and experiments for a system that
  recommends anti-fraud rules and simulates their effect on a transaction authorizer before deployment.
  Synthetic data only.
- *Impact*: [PENDIENTE: resultado presentable al cierre de la tesis, p. ej. métrica de experimento].
- Tags: Python · Polars · DuckDB · scikit-learn · FastAPI · Streamlit · Scrum/Jira
- Sin enlace a repo.

**ES**
- *Problema*: los equipos de fraude ajustan sus reglas de bloqueo por intuición, y cada regla mal calibrada deja pasar
  fraude o bloquea a buenos clientes.
- *Qué hice*: Product Owner de un equipo de dos personas. Definí producto, backlog y experimentos de un sistema que
  recomienda reglas antifraude y simula su efecto en un autorizador de transacciones antes de desplegarlas. Solo
  con datos sintéticos.

### 5.2 Fiestas de Quito: event platform · Lead
**EN**
- *Problem*: Event sign-ups ran on plain Google Forms, with no restrictions, no terms of use and no way to verify payments.
- *What I did*: Built a fully themed platform that centralizes the event's logistics: payment receipt validation,
  **OCR-based duplicate receipt detection**, anti-abuse policies and an **auditable online raffle** with
  transparent verification.
- *Impact*: **3,500+ people** across **3 simultaneous sub-events** on 3 campuses; budget of over **US$12,000**;
  the site handled **1,400+ requests** on event day.
- Detalle (no publicado): 70 personas en Colón, 1.200 en Granados y el resto en UDLA Park.
- [PENDIENTE: comprobantes validados y duplicados detectados].
- Tags: [PENDIENTE: stack] · OCR · Fraud-prevention logic
- Repo privado → sin enlace (o se hace público).

**ES**
- *Problema*: las inscripciones se manejaban con formularios de Google planos, sin restricciones, sin términos de uso
  y sin forma de verificar pagos.
- *Qué hice*: una plataforma ambientada por completo en Fiestas de Quito que centraliza la logística: validación de
  comprobantes, **deduplicación de comprobantes con OCR**, políticas antiabuso y una **rifa online auditable** con
  verificación transparente.
- *Impacto*: **más de 3.500 personas** en **3 subeventos simultáneos** en 3 campus; presupuesto de más de
  **US$12.000**; la web soportó **más de 1.400 peticiones** el día del evento.

### 5.3 Operación Pantera: gamified onboarding rally · Lead
**EN**
- *Problem*: Freshman inductions were long talks that new students forgot by the next day.
- *What I did*: Led a web app for a gamified survival rally. Students scan a QR code and log in, are instantly
  assigned to a squad and mentor, and complete 10 on-campus stations while organizers track groups and scores live.
- *Impact*: Roster of **2,874 students and 185 mentors**. [PENDIENTE: confirmar si ya se ejecutó y la asistencia real].
- Tags: Next.js · Supabase · Vercel · Playwright · AI-agent-assisted development

**ES**
- *Problema*: las inducciones eran charlas largas que los nuevos estudiantes olvidaban al día siguiente.
- *Qué hice*: lideré una web app para un rally de supervivencia gamificado. El estudiante escanea un QR, entra y
  queda asignado al instante a un escuadrón y un padrino, y recorre 10 estaciones mientras la organización sigue
  grupos y puntajes en vivo.

### 5.4 Business Summit: digital passport · Product / Project Manager
**EN**
- *Problem*: A career summit with **20 of the country's largest companies** had no visibility into how students
  moved through the event.
- *What I did*: Wrote the requirements and managed a development team to build a digital passport that tracked foot
  traffic, identified the most visited companies and showed students job opportunities in real time. I also designed
  the volunteer operation so every area ran in parallel.
- Tags: Requirements · Product management · Next.js · Supabase · Vercel

**ES**
- *Problema*: un summit de empleabilidad con **20 de las empresas más grandes del país** no sabía cómo se movían los
  estudiantes durante el evento.
- *Qué hice*: escribí los requerimientos y gestioné al equipo de desarrollo de un pasaporte digital que registraba el
  flujo de personas, identificaba las empresas más visitadas y mostraba oportunidades en tiempo real. También diseñé
  la operación de voluntarios para que todas las áreas trabajaran en simultáneo.

### 5.5 (secundario) FCORE: fraud detection core · Open source, in development
- EN: A fraud detection platform simulating a real banking scenario, built on Clean Architecture with JWT auth and
  role-based access; rules and ML scoring on the roadmap.
- ES: Plataforma de detección de fraude que simula un escenario bancario real, con Clean Architecture, autenticación
  JWT y control de acceso por roles; reglas y scoring con ML en el roadmap.
- Enlace: https://github.com/G4B0CM/FCORE-Project

---

## 6. Leadership & community

### Vice President, Student Government (ASEUDLA) · UDLA · Nov 2025 – Jan 2027
**EN**: Turned a volunteer council into an organization that runs like a company: role and responsibility design
(RACI), process mapping, a project lifecycle with approval gates, shared databases and feedback systems for a
**71-person team**. Led apps that elevated events with **3,000+ attendees**.
**ES**: Transformé un consejo de voluntarios en una organización que funciona como empresa: diseño de cargos y
responsabilidades (RACI), mapeo de procesos, ciclo de vida de proyectos con puntos de aprobación, bases de datos
compartidas y sistemas de feedback para un **equipo de 71 personas**. Lideré apps que potenciaron eventos de
**más de 3.000 asistentes**.

### President, Faculty of Engineering & Applied Sciences (FICA) · UDLA · 2024 – Nov 2025
**EN**: Organized the FICA Hackathon for the UN SDGs with **100+ participants**.
**ES**: Organicé el Hackathon FICA por los ODS con **más de 100 participantes**.

### President, UDLA Running Club · Present
**EN**: Built a **400-member** community that averages ~50 runners per session. Ran it with data: a survey of **71
members** reshaped schedules, routes and pace groups (39% wanted a beginner-friendly 3 km group; 86% asked for a new
route every month).
**ES**: Una comunidad de **400 miembros** con un promedio de ~50 corredores por actividad. La gestiono con datos: una
encuesta a **71 miembros** redefinió horarios, rutas y grupos por ritmo (39% pidió un grupo de 3 km para empezar; 86%
quiere una ruta nueva cada mes).

### Mentor, STEMHer Educathon 2025 · WARMI & Codeis
**EN**: Mentored teams of young women building tech solutions, promoting women's leadership in STEM.
**ES**: Mentoré equipos de jóvenes mujeres que desarrollaban soluciones tecnológicas, impulsando el liderazgo femenino
en STEM.

---

## 7. Awards

- **1st Place, Interact2Hack**, Universidad San Francisco de Quito · Mar 2025. Built a video game in 24 h (university
  category). / **1.er lugar**: videojuego desarrollado en 24 h.
- STEMHer Educathon 2025, recognition as mentor / reconocimiento como mentor.
- [PENDIENTE: reconocimientos de enero 2027]

---

## 8. Skills

| Grupo | Items |
|---|---|
| Data & ML | Python · Polars · SQL · ETL · Anomaly detection · scikit-learn · DuckDB · Dashboards |
| AI Engineering | LLM agents · Multi-agent workflows & parallelism · Claude Code |
| Product & Delivery | Product Owner · Scrum · Jira · Requirements · Process mapping · RACI |
| Web | Next.js · FastAPI · Supabase · Vercel |
| Languages | Spanish (native) · English (B2, working toward C1) |

---

## 9. Certifications

- Software Architecture & Design of Modern Large Scale Systems · Udemy · Jul 2025
- Design Thinking and Global Startup · KAIST (Coursera) · May 2024 · verify: coursera.org/verify/E7F8CUNT6JSU
- Software Processes and Agile Practices · University of Alberta (Coursera) · Nov 2022 · verify: coursera.org/verify/P47RGJWQGT7Q
- + 25 more → Drive (enlace actual)

---

## 10. Recommendations (oculta hasta tener cartas)
[PENDIENTE: decano · Coordinación de Participación Estudiantil · Cancillería]

## 11. Contact
**EN**: Looking for a remote role in Data/ML or Fraud Analytics. If you're fighting fraud with data, let's talk.
**ES**: Busco un rol remoto en Data/ML o Fraud Analytics. Si estás combatiendo el fraude con datos, hablemos.
- gabriel1302cm@gmail.com · LinkedIn · GitHub

## Fuera del sitio
Gráfico de GitHub simulado · Go/Rust/React · Cyber Grid · WhatsApp Order System · Catering · "the software of the future".
