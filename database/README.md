# AgriSmartDB Database

This directory contains the complete database structure for the AgriSmartDB project.

---

## Database

ShaktiDB 17.10.1.0

The project uses ShaktiDB, a PostgreSQL-compatible database, for storing agricultural records, analytics data, and machine learning predictions.

---

## Files

### schema.sql

Contains the complete database schema including:

- ENUM definitions
- Tables
- Constraints
- Foreign Keys
- Indexes
- Triggers

---

### seed.sql

Contains sample records for testing and development.

---

## Database Structure

```
Farm
│
├──────────── Crop
│                  │
│                  ├──── Irrigation
│                  ├──── FertilizerApplication
│                  ├──── Harvest
│                  └──── YieldPrediction
│
├──────────── CropMaster

└──────────── FertilizerMaster
```

---

## Tables

| Table | Description |
|--------|-------------|
| Farm | Farm information |
| Crop | Crop lifecycle information |
| CropMaster | Crop reference data |
| Irrigation | Irrigation records |
| FertilizerMaster | Fertilizer reference data |
| FertilizerApplication | Fertilizer usage records |
| Harvest | Harvest information |
| YieldPrediction | Machine learning prediction records |

---

## Features

- UUID Primary Keys
- Foreign Key Constraints
- Automatic Timestamp Updates
- ENUM Data Types
- CHECK Constraints
- Indexed Relationships

---

## Database Initialization

Create the database.

```sql
CREATE DATABASE agrismartdb;
```

Execute the schema.

```bash
psql -U postgres -d agrismartdb -f schema.sql
```

Load sample data.

```bash
psql -U postgres -d agrismartdb -f seed.sql
```

---

## Future Expansion

The schema has been designed to support future modules including:

- Weather Integration
- IoT Sensor Data
- Disease Detection
- Recommendation System
- Multi-Farm Management
- Mobile Application