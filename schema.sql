-- Create users table
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR UNIQUE NOT NULL,
    role VARCHAR DEFAULT 'citizen',
    created_at TIMESTAMP DEFAULT NOW()
);

-- Create complaints table
CREATE TABLE complaints (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tracking_id VARCHAR(50) UNIQUE NOT NULL,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    category VARCHAR NOT NULL,
    citizen_name VARCHAR NOT NULL,
    mobile VARCHAR(15) NOT NULL,
    location VARCHAR NOT NULL,
    description TEXT NOT NULL,
    priority VARCHAR DEFAULT 'Standard',
    status VARCHAR DEFAULT 'Pending',
    photo_url TEXT,
    created_at TIMESTAMP DEFAULT NOW()
);
