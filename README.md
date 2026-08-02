# 🌾 AgriSmartDB

A Full-Stack Smart Agriculture Management System built using **React**, **Node.js**, **Express.js**, and **PostgreSQL (ShaktiDB)**.

AgriSmartDB enables farmers and administrators to efficiently manage agricultural operations, including farms, crops, irrigation, fertilizers, harvests, and smart yield prediction through an intuitive web interface.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?logo=node.js&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/Database-PostgreSQL-336791?logo=postgresql&logoColor=white)
![License](https://img.shields.io/badge/License-Educational-orange)

---

![Dashboard](screenshots/dashboard.png)

---

# 📖 Project Overview

Agriculture involves managing a significant amount of information, including crop details, irrigation schedules, fertilizer applications, harvest records, and productivity analysis.

AgriSmartDB centralizes all these activities into a single platform while introducing a **Smart Yield Prediction Engine** that analyzes historical farm data and generates intelligent yield predictions along with recommendations.

The system demonstrates the integration of database management, REST APIs, authentication, and intelligent decision support within a modern full-stack web application.

---

# ✨ Features

## 🔐 Authentication

- Secure User Registration
- JWT Authentication
- Protected Routes
- User Profile
- Role-Based Access

---

## 📊 Dashboard

- Farm Statistics
- Crop Statistics
- Irrigation Summary
- Fertilizer Summary
- Harvest Summary
- Yield Prediction Overview

---

## 🚜 Farm Management

- Add Farm
- Edit Farm
- Delete Farm
- Search Farms
- Pagination Support

---

## 🌱 Crop Master

- Maintain Crop Catalogue
- Crop Variety Information
- Crop Description

---

## 🌾 Crop Management

- Add Crops
- Update Crops
- Delete Crops
- Crop Status Tracking
- Farm Association

---

## 💧 Irrigation Management

- Record Irrigation Activities
- Water Quantity Tracking
- Irrigation History

---

## 🧪 Fertilizer Master

- Add Fertilizers
- Update Fertilizers
- Delete Fertilizers
- Manufacturer Details
- Nutrient Composition

---

## 🌿 Fertilizer Applications

- Record Fertilizer Usage
- Crop-wise Fertilizer History
- Quantity Tracking
- Application Date

---

## 🌾 Harvest Management

- Harvest Date
- Yield Quantity
- Market Price
- Harvest Remarks

---

## 🤖 Smart Yield Prediction

The Smart Prediction Engine analyzes:

- Crop Information
- Farm Details
- Soil Type
- Irrigation History
- Fertilizer Applications
- Previous Harvest History

and generates:

- Predicted Yield
- Confidence Score
- Expected Revenue
- Intelligent Farming Recommendations

---

# 🧠 Smart Prediction Workflow

```
                 Crop Selected
                       │
                       ▼
         Collect Crop & Farm Information
                       │
                       ▼
      Retrieve Irrigation History
                       │
                       ▼
    Retrieve Fertilizer Applications
                       │
                       ▼
      Retrieve Harvest History
                       │
                       ▼
      Rule-Based Prediction Engine
                       │
                       ▼
     Predicted Yield + Confidence
                       │
                       ▼
 AI Recommendations & Revenue Estimate
```

---

# 🛠 Technology Stack

## Frontend

- React
- React Router DOM
- Axios
- CSS3

---

## Backend

- Node.js
- Express.js
- JWT Authentication
- Express Validator

---

## Database

- PostgreSQL
- ShaktiDB

---

## Development Tools

- Git
- GitHub
- VS Code
- Postman

---

# 📂 Project Structure

```
AgriSmartDB
│
├── backend
│   ├── config
│   ├── controllers
│   ├── middleware
│   ├── repositories
│   ├── routes
│   ├── services
│   ├── validators
│   └── utils
│
├── frontend
│   ├── public
│   ├── src
│   │   ├── components
│   │   ├── context
│   │   ├── layouts
│   │   ├── pages
│   │   ├── routes
│   │   └── services
│
├── database
├── docs
├── screenshots
└── README.md
```

---

# 🚀 Installation

## Clone Repository

```bash
git clone https://github.com/shrinidhisharma28/AgriSmartDB.git
```

```bash
cd AgriSmartDB
```

---

# Backend Setup

```bash
cd backend
```

Install dependencies

```bash
npm install
```

Create a `.env` file

```
PORT=5000

DB_HOST=localhost
DB_PORT=5432
DB_NAME=agrismartdb
DB_USER=postgres
DB_PASSWORD=your_password

JWT_SECRET=your_secret_key
```

Run Backend

```bash
npm run dev
```

---

# Frontend Setup

```bash
cd frontend
```

Install dependencies

```bash
npm install
```

Run Frontend

```bash
npm run dev
```

---

# 📸 Application Screenshots

## Login

![Login](screenshots/login.png)

---

## Registration

![Registration](screenshots/register.png)

---

## Dashboard

![Dashboard](screenshots/dashboard.png)

---

## Farm Management

![Farm](screenshots/farm.png)

---

## Crop Management

![Crop](screenshots/crop.png)

---

## Irrigation Management

![Irrigation](screenshots/irrigation.png)

---

## Fertilizer Management

![Fertilizer](screenshots/fertilizer.png)

---

## Harvest Management

![Harvest](screenshots/harvest.png)

---

## Smart Yield Prediction

![Yield Prediction](screenshots/yieldPrediction.png)

---

## User Profile

![Profile](screenshots/profile.png)

---

# 📊 Modules

- Authentication
- Dashboard
- Farm Management
- Crop Master
- Crop Management
- Irrigation Management
- Fertilizer Master
- Fertilizer Applications
- Harvest Management
- Smart Yield Prediction

---

# 🔮 Future Scope

The current version implements a rule-based Smart Prediction Engine. Future versions can extend the project into a complete AI-powered agricultural decision support platform.

Planned enhancements include:

- Machine Learning Based Yield Prediction
- AI Dashboard Analytics
- Weather API Integration
- Prediction History & Trend Analysis
- IoT Sensor Integration
- Satellite Image Analysis
- Intelligent Recommendation Engine
- Mobile Application
- Cloud Deployment
- Advanced Interactive Charts

---

# 👨‍💻 Author

**S Shrinidhi Sharma**

B.Tech Computer Science Engineering

AgriSmartDB — Smart Agriculture Management System

---

# License

This project has been developed for educational and research purposes.
