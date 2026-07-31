-- Migration for ETL Tables

CREATE TABLE IF NOT EXISTS nationalities (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    region VARCHAR(100)
);

ALTER TABLE employees ADD COLUMN nationality_id INT REFERENCES nationalities(id);

CREATE TABLE IF NOT EXISTS staffing_distribution (
    id SERIAL PRIMARY KEY,
    department_id INT NOT NULL REFERENCES departments(id) ON DELETE CASCADE,
    shift VARCHAR(50),
    nurse_count INT DEFAULT 0,
    patient_count INT DEFAULT 0,
    ratio NUMERIC(5, 2),
    recorded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS fte (
    id SERIAL PRIMARY KEY,
    department_id INT NOT NULL REFERENCES departments(id) ON DELETE CASCADE,
    available_fte NUMERIC(6, 2),
    required_fte NUMERIC(6, 2),
    variance_fte NUMERIC(6, 2),
    month DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS bed_capacity (
    id SERIAL PRIMARY KEY,
    department_id INT NOT NULL REFERENCES departments(id) ON DELETE CASCADE,
    total_beds INT DEFAULT 0,
    occupied_beds INT DEFAULT 0,
    available_beds INT DEFAULT 0,
    occupancy_rate NUMERIC(5, 2),
    recorded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS census (
    id SERIAL PRIMARY KEY,
    department_id INT NOT NULL REFERENCES departments(id) ON DELETE CASCADE,
    date DATE NOT NULL,
    admissions INT DEFAULT 0,
    discharges INT DEFAULT 0,
    transfers_in INT DEFAULT 0,
    transfers_out INT DEFAULT 0,
    total_patients INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS critical_departments (
    id SERIAL PRIMARY KEY,
    department_id INT NOT NULL REFERENCES departments(id) ON DELETE CASCADE,
    severity VARCHAR(50),
    reason TEXT,
    action_taken TEXT,
    status VARCHAR(50) DEFAULT 'Open',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS kpis (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    category VARCHAR(100),
    target_value NUMERIC(10, 2),
    current_value NUMERIC(10, 2),
    unit VARCHAR(50),
    measured_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS dashboard_metrics (
    id SERIAL PRIMARY KEY,
    metric_key VARCHAR(100) NOT NULL UNIQUE,
    metric_value JSONB,
    last_calculated TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
