# JeevanVriksha 🌱
### Digitizing ASHA Work, Strengthening Community Healthcare

<p align="center">
  <strong>A Digital Healthcare Management Platform for ASHA Workers</strong>
</p>

<p align="center">
  <a href="https://jeevanvriksha.vercel.app/">Live Application</a> •
</p>

---

## 📌 About the Project

**JeevanVriksha** is a digital healthcare management platform designed to simplify and digitize the everyday work of ASHA (Accredited Social Health Activist) workers.

ASHA workers play an important role in connecting communities with India's public healthcare system. Their responsibilities include maintaining patient records, monitoring pregnant women, tracking newborn and child health, coordinating vaccinations, conducting follow-ups, and spreading healthcare awareness.

Much of this work involves manual documentation, registers, and coordination. Managing these activities across multiple households can become difficult and time-consuming.

JeevanVriksha aims to bring these activities together through a centralized digital platform where ASHA workers can manage beneficiaries, maintain health records, monitor maternal and child healthcare, track important health activities, and receive timely alerts.

The platform focuses on reducing administrative effort, improving access to organized health information, and supporting more efficient community-level healthcare management.

> **In simple terms:** JeevanVriksha transforms an ASHA worker's traditional paper-based record-keeping into an organized digital healthcare management system.

## 🎯 Problem Statement

Community-level healthcare workers handle a wide range of responsibilities, often while managing information manually.

Some of the common challenges include:

- Maintaining and updating records for multiple beneficiaries.
- Tracking pregnancy-related check-ups and important health indicators.
- Remembering vaccination schedules and upcoming appointments.
- Monitoring newborn and child growth.
- Identifying patients who require special attention or follow-ups.
- Keeping medical histories and health information organized.
- Coordinating healthcare activities across different households.

Without an organized digital system, important information can become difficult to maintain, retrieve, and monitor.

JeevanVriksha addresses these challenges by providing a unified platform for managing healthcare information and day-to-day ASHA activities.

## 💡 Project Objectives

1. **Digitize ASHA workflows:** Reduce dependency on manual registers and scattered records.
2. **Centralize patient information:** Maintain organized patient profiles and medical histories.
3. **Improve maternal healthcare monitoring:** Track pregnancies, health indicators, and important check-ups.
4. **Support child healthcare:** Monitor newborn health, growth, and vaccination schedules.
5. **Enable timely follow-ups:** Identify pending activities and important healthcare events.
6. **Improve accessibility:** Make healthcare information easier to manage and retrieve.
7. **Build a foundation for intelligent assistance:** Introduce AI-powered support and regional-language interaction as the platform evolves.

---

## Login Credentials

ASHA-ID => ASHA2003
Pass => test123

## ✨ Features and Functionalities

### 1. ASHA Worker Dashboard

A centralized dashboard that helps ASHA workers manage their healthcare activities.

- Overview of registered beneficiaries.
- Organized access to patient information.
- Monitoring of maternal and child healthcare activities.
- Visibility into upcoming appointments and follow-ups.
- Important health alerts and notifications.
- Data visualizations for understanding healthcare records and progress.

### 2. Patient Management

A dedicated patient-management system for maintaining beneficiary information.

- Register and manage patient profiles.
- Store personal and contact information.
- Maintain medical history and health-related details.
- Record important health indicators and vitals.
- Update patient information when required.
- Access individual patient records through a dedicated profile.

### 3. Medical Records and Vitals

Maintain essential health information in a structured digital format.

Health information can include:

- Blood pressure.
- Weight.
- Blood glucose.
- Heart rate.
- Blood group.
- Allergies.
- Existing medical conditions.
- Other relevant medical observations.

This information helps maintain a patient's health history and makes previous records easier to access.

### 4. Pregnancy Tracking

A dedicated module for monitoring maternal health throughout pregnancy.

- Maintain pregnancy-related patient information.
- Track pregnancy trimester and expected delivery date.
- Record blood pressure and weight.
- Maintain hemoglobin information.
- Track iron-tablet intake.
- Add pregnancy-related observations and notes.
- Monitor important check-ups and follow-ups.
- Highlight potential high-risk pregnancy indicators.

The objective is to help ASHA workers maintain organized maternal healthcare records and identify cases that may require additional attention.

### 5. Newborn and Child Healthcare

Support the monitoring of newborn and child health.

- Maintain newborn-related information.
- Track child growth and health observations.
- Monitor vaccination schedules.
- Maintain important child healthcare records.
- Support follow-ups and routine health monitoring.

### 6. Vaccination Management

Help ASHA workers maintain and monitor vaccination information.

- Record vaccination details.
- Maintain vaccination history.
- Track upcoming vaccine doses.
- Identify missed or pending vaccinations.
- Access vaccination information through patient records.

### 7. Smart Health Alerts

Important health activities can be highlighted through alerts to help ASHA workers prioritize follow-ups.

Examples include:

- Upcoming pregnancy check-ups.
- Missed or pending vaccinations.
- Patients requiring follow-up.
- Potential high blood pressure concerns.
- Underweight child indicators.
- Important maternal and newborn healthcare activities.

These alerts are intended to support timely attention. They are not a replacement for clinical diagnosis or professional medical judgment.

### 8. Patient Dashboard

A dedicated patient-facing interface for accessing personal healthcare information.

- View personal health information.
- Access relevant medical records.
- Monitor healthcare details.
- View available health-related updates and information.

### 9. Digital Health ID and Health Card

Make patient identification and access to health information more convenient.

- QR-based Health ID functionality.
- Digital health card generation.
- Access to relevant patient information through QR-based identification.
- Downloadable health card for convenient access and sharing.

### 10. Health Education and Notifications

Support healthcare awareness and communication.

- Health-related information and tips.
- Maternal and child healthcare awareness.
- Important healthcare reminders.
- Notifications related to relevant health activities.

### 11. AI-Powered Healthcare Assistance

JeevanVriksha includes an AI-assistance component intended to make healthcare information more accessible and support ASHA workers.

The broader vision includes:

- Conversational assistance for healthcare-related queries.
- Easier access to relevant health information.
- Regional-language interaction.
- Voice-based assistance for workers who are more comfortable speaking than typing.

AI assistance is intended to support information access, not replace doctors or make independent medical decisions.

### 12. Analytics and Data Visualization

Visual representation of healthcare information to make monitoring easier.

- Dashboard-level statistics.
- Patient and healthcare activity summaries.
- Charts for relevant health indicators.
- Visual monitoring of available maternal and child healthcare data.

---

## 👥 User Roles

JeevanVriksha is designed around two primary user groups.

| User | Purpose |
|---|---|
| ASHA Worker | Manages beneficiaries, patient records, maternal and child healthcare information, vaccinations, and follow-ups. |
| Patient | Accesses personal healthcare information and relevant updates through the patient-facing dashboard. |

Access to information and functionality is intended to be role-based.

---

## 🛠️ Technology Stack

### Frontend

| Technology | Purpose |
|---|---|
| React.js 19 | Component-based user interface |
| Vite | Frontend development and build tooling |
| Tailwind CSS 4 | Responsive UI styling |
| Framer Motion | UI animations and transitions |
| React Router | Client-side navigation |
| Axios | API communication |
| Recharts | Data visualization |
| Firebase | Frontend Firebase integration |
| i18next / react-i18next | Internationalization support |
| Lucide React | Icons |
| QR Code libraries | QR-based health identification |
| html2canvas | Capturing UI elements |
| jsPDF | PDF generation |
| Dexie.js | IndexedDB-based local data storage |

### Backend

| Technology | Purpose |
|---|---|
| Node.js | Server-side JavaScript runtime |
| Express.js 5 | Backend API framework |
| MongoDB | Database |
| Mongoose | MongoDB object modeling |
| Firebase Admin SDK | Firebase server-side integration |
| JWT | Authentication and authorization |
| bcrypt.js | Password hashing |
| Multer | File-upload handling |
| Google Generative AI SDK | AI integration |

### Development Tools

- Git and GitHub
- Visual Studio Code
- Postman
- Vercel

---

## 🏗️ Project Architecture

JeevanVriksha follows a frontend-backend architecture.

```text
                    JEEVANVRIKSHA
                          |
             +------------+------------+
             |                         |
         FRONTEND                   BACKEND
             |                         |
       React.js + Vite             Node.js
             |                         |
       Tailwind CSS               Express.js
             |                         |
       React Router               REST APIs
             |                         |
       Axios / API Calls          Authentication
             |                         |
             +------------+------------+
                          |
                       DATABASE
                          |
                       MongoDB
                          |
              +-----------+-----------+
              |                       |
         Patient Data             User Data
              |                       |
       Health Records           Account Details
              |
       +------+------+
       |             |
   Pregnancy     Vaccination
    Records       Records
```

The frontend communicates with backend APIs to manage application data. The backend handles application logic, authentication, database operations, and integrations.

*This is a conceptual overview; the exact collection relationships and API implementation should be checked against the current source code.*

---

## 📁 Repository Structure

The repository is organized into separate frontend and backend directories.

```text
JeevanVriksha/
│
├── backend/
│   ├── package.json
│   ├── index.js
│   └── ...backend source files
│
├── jeevanVriksha-frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── ...frontend source files
│
└── README.md
```

The exact source-file structure may evolve as the application develops.

---

## 🚀 Running the Project Locally

### Prerequisites

Make sure the following are installed:

- Node.js and npm
- MongoDB connection (local or cloud)
- Git
- Firebase project credentials, if required by the configured authentication flow
- Google Generative AI API key, if using the AI functionality

### 1. Clone the Repository

```bash
git clone https://github.com/Sujal-g1/JeevanVriksha.git

cd JeevanVriksha
```

### 2. Configure the Backend

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory and configure the environment variables required by the backend source code.

Typical configuration values may include:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
FIREBASE_PROJECT_ID=your_firebase_project_id
GOOGLE_AI_API_KEY=your_google_ai_api_key
```

Use the exact variable names expected by the current backend implementation. Firebase Admin may also require service-account credentials or an equivalent secure deployment configuration.

Never commit real API keys, private keys, service-account files, or database credentials to GitHub.

### 3. Start the Backend

From the backend directory, run the configured server entry point.

If `index.js` is the entry point:

```bash
node index.js
```

### 4. Configure the Frontend

Open a separate terminal:

```bash
cd jeevanVriksha-frontend
npm install
```

Configure the frontend environment variables according to the application's current API and Firebase configuration.

### 5. Start the Frontend

```bash
npm run dev
```

Vite will display the local development URL in the terminal, generally:

```text
http://localhost:5173
```

### 6. Create a Production Build

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

---

## 🔐 Demo Login Credentials

Use the following section to provide access to evaluator or demonstration accounts.

**Important:** The credentials below are placeholders. Replace them with real test accounts created in your deployed application before publishing this README.

| Account | Email / Username | Password |
|---|---|---|
| ASHA Worker | `ADD_ASHA_DEMO_EMAIL` | `ADD_ASHA_DEMO_PASSWORD` |
| Patient | `ADD_PATIENT_DEMO_EMAIL` | `ADD_PATIENT_DEMO_PASSWORD` |

**Live Application:** https://jeevanvriksha.vercel.app/

For security:

- Use dedicated demo accounts, not personal accounts.
- Do not publish production credentials.
- Do not use real patient information in demonstration accounts.
- Keep demo data fictional and non-sensitive.
- Reset demo passwords if they are exposed or shared publicly.

---

## 🌍 Future Scope and Vision

JeevanVriksha is envisioned as more than a digital patient-record system. The long-term goal is to build a comprehensive digital companion for ASHA workers and community-level healthcare management.

### 1. Regional-Language Voice Assistant

Develop a more capable voice-based assistant that understands regional languages and allows ASHA workers to interact naturally.

Potential capabilities:

- Voice-based patient search.
- Adding health observations through speech.
- Asking questions about upcoming follow-ups.
- Accessing healthcare information through conversational queries.
- Speech-to-text and text-to-speech support.

### 2. Offline-First Functionality

Internet connectivity can be unreliable in many rural areas.

Future improvements could include:

- Offline patient-record access.
- Local data entry.
- Background synchronization.
- Conflict handling when multiple updates occur.
- Reliable synchronization when internet connectivity returns.

### 3. Advanced Health Monitoring

Expand the alert system with configurable monitoring rules.

- More comprehensive maternal health tracking.
- Child growth monitoring.
- Risk indicators based on recorded health parameters.
- Follow-up prioritization.
- Escalation workflows for cases requiring professional attention.

Any risk-identification functionality would need clinically validated rules and appropriate healthcare oversight.

### 4. Government Healthcare Integration

Explore integration with relevant public healthcare systems and standards, subject to approvals and available APIs.

Possible directions:

- ABHA and Ayushman Bharat Digital Mission compatibility.
- Standardized digital health records.
- Interoperability with authorized healthcare systems.
- Better coordination between ASHA workers and healthcare facilities.

### 5. Doctor and Healthcare Facility Connectivity

Introduce workflows that help ASHA workers coordinate with healthcare professionals.

- Referral management.
- Follow-up status tracking.
- Healthcare facility information.
- Doctor consultation coordination.
- Referral history.

### 6. Improved Analytics

Introduce more advanced dashboards for monitoring community healthcare activities.

- Area-wise health summaries.
- Maternal and child healthcare trends.
- Vaccination coverage.
- Follow-up completion rates.
- Workload and activity reports.

### 7. Improved Accessibility

Make the platform easier to use across different devices and user groups.

- Better support for low-end smartphones.
- Simplified interfaces.
- Accessibility improvements.
- Additional regional languages.
- More efficient data-entry workflows.

---

## 🎯 Expected Impact

JeevanVriksha aims to contribute to:

- Reduced manual documentation for ASHA workers.
- More organized healthcare records.
- Better tracking of maternal and child healthcare activities.
- Timely follow-ups and reminders.
- Improved visibility into pending healthcare activities.
- Better coordination between community workers and healthcare services.

The platform aligns particularly with the following United Nations Sustainable Development Goals:

| SDG | Goal | Project Relevance |
|---|---|---|
| SDG 3 | Good Health and Well-being | Supports community healthcare management. |
| SDG 5 | Gender Equality | Supports women-led community healthcare work. |
| SDG 9 | Industry, Innovation and Infrastructure | Promotes digital healthcare infrastructure. |
| SDG 10 | Reduced Inequalities | Aims to improve access to organized healthcare information. |

---

## 🔒 Privacy and Security Considerations

Healthcare information is sensitive. The platform should be operated with appropriate privacy and security safeguards.

Key considerations include:

- Secure authentication.
- Password hashing.
- Role-based access control.
- Protected API endpoints.
- Secure handling of environment variables.
- Restricted access to patient records.
- Use of fictional data for demonstrations.
- Appropriate consent and authorization for handling real patient information.

JeevanVriksha is intended as a healthcare management and assistance platform, not a substitute for qualified medical professionals, clinical diagnosis, or emergency medical services.

---

## 👨‍💻 Project Information

| Detail | Information |
|---|---|
| Project Name | JeevanVriksha |
| Category | Healthcare Technology / Full-Stack Web Application |
| Primary Users | ASHA Workers and Patients |
| Development | Independently developed |
| Frontend | React.js, Vite, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| Deployment | Vercel (frontend application) |

### Developer

**Sujal Garg**

B.Tech – Computer Science and Engineering

- GitHub: https://github.com/Sujal-g1
- Project Repository: https://github.com/Sujal-g1/JeevanVriksha
- Live Application: https://jeevanvriksha.vercel.app/

---

## 🌱 Our Vision

We envision JeevanVriksha as a platform that empowers ASHA workers with accessible digital tools, reduces the burden of manual healthcare management, and strengthens the connection between communities and the healthcare system.

By bringing patient records, maternal and child healthcare monitoring, vaccination tracking, intelligent assistance, and follow-up management into one place, we aim to make community-level healthcare more organized, accessible, and efficient.

**JeevanVriksha — Digitizing ASHA Work, Strengthening Community Healthcare.**

---

<p align="center">
  <strong>Built with the vision of making community healthcare more connected, organized, and accessible. 🌱</strong>
</p>