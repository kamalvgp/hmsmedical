-- Users table for signup data
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(20) DEFAULT 'user',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE patients (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    gender VARCHAR(10) NOT NULL,
    dob DATE NOT NULL,
    address VARCHAR(255) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    email VARCHAR(100) NOT NULL,
    bloodType VARCHAR(5) NOT NULL,
    insurance VARCHAR(100)
);
-- Doctor table for Admindoctor.js
CREATE TABLE doctors (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    specialty VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    phone VARCHAR(30) NOT NULL,
    status ENUM('Active', 'On Leave', 'Inactive') NOT NULL DEFAULT 'Active'
);
CREATE TABLE appointments (
    id INT PRIMARY KEY,
    doctor_id INT,
    patient_name VARCHAR(100),
    patient_email VARCHAR(100),
    patient_phone VARCHAR(20),
    date DATE,
    time VARCHAR(20),
    status VARCHAR(20),
    specialty VARCHAR(50),
    reason TEXT,
    FOREIGN KEY (doctor_id) REFERENCES doctors(id)
);

CREATE TABLE MedicalRecords (
    id INT PRIMARY KEY IDENTITY(1,1),
    date DATE NOT NULL,
    patient NVARCHAR(100) NOT NULL,
    doctor NVARCHAR(100) NOT NULL,
    diagnosis NVARCHAR(255) NOT NULL,
    prescription NVARCHAR(255) NOT NULL
);

-- Health Records table
CREATE TABLE health_records (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    date DATE NOT NULL,
    weight DECIMAL(5,2),
    bp INT,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Payments table
CREATE TABLE payments (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    date DATE NOT NULL,
    amount DECIMAL(10,2) NOT NULL,
    status ENUM('Paid', 'Unpaid') NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Service Requests table
CREATE TABLE service_requests (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    service_type VARCHAR(50) NOT NULL,
    preferred_date DATE NOT NULL,
    preferred_time TIME NOT NULL,
    request_date DATETIME NOT NULL,
    status ENUM('Pending', 'Confirmed', 'Scheduled', 'Completed', 'Cancelled') NOT NULL,
    notes TEXT,
    details JSON,
    FOREIGN KEY (user_id) REFERENCES users(id)
);