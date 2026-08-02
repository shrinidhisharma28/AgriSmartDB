-- =====================================================
-- AgriSmartDB
-- Smart Crop Management System
-- Database Schema
-- =====================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =====================================================
-- ENUM TYPES
-- =====================================================

CREATE TYPE crop_status AS ENUM (
    'PLANNED',
    'SOWN',
    'GERMINATING',
    'GROWING',
    'FLOWERING',
    'READY_FOR_HARVEST',
    'HARVESTED',
    'FAILED'
);

CREATE TYPE soil_type_enum AS ENUM (
    'SANDY',
    'CLAY',
    'LOAM',
    'SILT',
    'PEAT',
    'CHALK'
);

-- =====================================================
-- AUTO UPDATE TIMESTAMP FUNCTION
-- =====================================================

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS
$$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- =====================================================
-- FARM
-- =====================================================

CREATE TABLE Farm (

    farm_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

    farm_name VARCHAR(100) NOT NULL,

    owner_name VARCHAR(100) NOT NULL,

    contact_number VARCHAR(15),

    email VARCHAR(150),

    location VARCHAR(255),

    total_area DECIMAL(10,2) NOT NULL CHECK (total_area > 0),

    soil_type soil_type_enum,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

);

-- =====================================================
-- CROP MASTER
-- =====================================================

CREATE TABLE CropMaster (

    crop_master_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

    crop_name VARCHAR(100) NOT NULL,

    crop_variety VARCHAR(100),

    description TEXT

);

-- =====================================================
-- FERTILIZER MASTER
-- =====================================================

CREATE TABLE FertilizerMaster (

    fertilizer_master_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

    fertilizer_name VARCHAR(100) NOT NULL,

    manufacturer VARCHAR(100),

    nitrogen DECIMAL(5,2),

    phosphorus DECIMAL(5,2),

    potassium DECIMAL(5,2),

    fertilizer_type VARCHAR(50)

);

-- =====================================================
-- CROP
-- =====================================================

CREATE TABLE Crop (

    crop_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

    farm_id UUID NOT NULL,

    crop_master_id UUID NOT NULL,

    season VARCHAR(50),

    field_area DECIMAL(10,2) CHECK (field_area > 0),

    sowing_date DATE,

    expected_harvest_date DATE,

    status crop_status NOT NULL DEFAULT 'PLANNED',

    notes TEXT,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_crop_farm
        FOREIGN KEY (farm_id)
        REFERENCES Farm(farm_id)
        ON DELETE CASCADE,

    CONSTRAINT fk_crop_master
        FOREIGN KEY (crop_master_id)
        REFERENCES CropMaster(crop_master_id)

);

-- =====================================================
-- IRRIGATION
-- =====================================================

CREATE TABLE Irrigation (

    irrigation_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

    crop_id UUID NOT NULL,

    irrigation_date DATE NOT NULL,

    irrigation_method VARCHAR(100),

    water_quantity DECIMAL(10,2) CHECK (water_quantity >= 0),

    remarks TEXT,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_irrigation_crop
        FOREIGN KEY (crop_id)
        REFERENCES Crop(crop_id)
        ON DELETE CASCADE

);

-- =====================================================
-- FERTILIZER APPLICATION
-- =====================================================

CREATE TABLE FertilizerApplication (

    application_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

    crop_id UUID NOT NULL,

    fertilizer_master_id UUID NOT NULL,

    quantity DECIMAL(10,2) CHECK (quantity > 0),

    application_date DATE NOT NULL,

    remarks TEXT,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_application_crop
        FOREIGN KEY (crop_id)
        REFERENCES Crop(crop_id)
        ON DELETE CASCADE,

    CONSTRAINT fk_application_fertilizer
        FOREIGN KEY (fertilizer_master_id)
        REFERENCES FertilizerMaster(fertilizer_master_id)

);

-- =====================================================
-- HARVEST
-- =====================================================

CREATE TABLE Harvest (

    harvest_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

    crop_id UUID NOT NULL,

    harvest_date DATE,

    yield_quantity DECIMAL(10,2) CHECK (yield_quantity >= 0),

    market_price DECIMAL(10,2) CHECK (market_price >= 0),

    remarks TEXT,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_harvest_crop
        FOREIGN KEY (crop_id)
        REFERENCES Crop(crop_id)
        ON DELETE CASCADE

);

-- =====================================================
-- YIELD PREDICTION
-- =====================================================

CREATE TABLE YieldPrediction (

    prediction_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

    crop_id UUID NOT NULL,

    predicted_yield DECIMAL(10,2),

    confidence_score DECIMAL(5,2)
        CHECK (confidence_score BETWEEN 0 AND 100),

    prediction_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    model_version VARCHAR(50),

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_prediction_crop
        FOREIGN KEY (crop_id)
        REFERENCES Crop(crop_id)
        ON DELETE CASCADE

);

-- =====================================================
-- INDEXES
-- =====================================================

CREATE INDEX idx_crop_farm
ON Crop(farm_id);

CREATE INDEX idx_crop_master
ON Crop(crop_master_id);

CREATE INDEX idx_irrigation_crop
ON Irrigation(crop_id);

CREATE INDEX idx_application_crop
ON FertilizerApplication(crop_id);

CREATE INDEX idx_application_fertilizer
ON FertilizerApplication(fertilizer_master_id);

CREATE INDEX idx_harvest_crop
ON Harvest(crop_id);

CREATE INDEX idx_prediction_crop
ON YieldPrediction(crop_id);

-- =====================================================
-- UPDATED_AT TRIGGERS
-- =====================================================

CREATE TRIGGER trg_farm_updated_at
BEFORE UPDATE ON Farm
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trg_crop_updated_at
BEFORE UPDATE ON Crop
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();