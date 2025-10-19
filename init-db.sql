-- init-db.sql
CREATE EXTENSION IF NOT EXISTS postgis;

-- Tabla de usuarios
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(100) NOT NULL,
  phone VARCHAR(20) UNIQUE NOT NULL,
  email VARCHAR(100),
  role VARCHAR(20) NOT NULL CHECK (role IN ('client', 'rider', 'store')),
  is_verified BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Mandaderos
CREATE TABLE riders (
  user_id UUID PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  vehicle_type VARCHAR(50),
  vehicle_color VARCHAR(30),
  license_plate VARCHAR(20),
  id_card_url TEXT,
  vehicle_photo_url TEXT,
  location GEOGRAPHY(POINT),
  is_approved BOOLEAN DEFAULT false
);

-- Tiendas
CREATE TABLE stores (
  user_id UUID PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  business_name VARCHAR(100) NOT NULL,
  address TEXT NOT NULL,
  location GEOGRAPHY(POINT)
);

-- Pedidos
CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id UUID NOT NULL REFERENCES users(id),
  rider_id UUID REFERENCES users(id),
  store_id UUID REFERENCES stores(user_id),
  pickup_address TEXT,
  delivery_address TEXT,
  delivery_location GEOGRAPHY(POINT),
  order_details TEXT NOT NULL,
  type VARCHAR(10) NOT NULL CHECK (type IN ('normal', 'urgent')),
  amount_cop INTEGER NOT NULL,
  commission_app INTEGER NOT NULL,
  amount_to_recipient INTEGER NOT NULL,
  payment_method VARCHAR(20) NOT NULL CHECK (payment_method IN ('wompi', 'nequi', 'daviplata', 'cash')),
  status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'on_way', 'delivered', 'cancelled')),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Calificaciones
CREATE TABLE reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  reviewer_id UUID NOT NULL REFERENCES users(id),
  reviewed_id UUID NOT NULL REFERENCES users(id),
  rating INTEGER CHECK (rating BETWEEN 1 AND 5),
  comment TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- OTPs
CREATE TABLE otps (
  phone VARCHAR(20) PRIMARY KEY,
  code VARCHAR(6) NOT NULL,
  expires_at TIMESTAMP NOT NULL
);

-- Índices para rendimiento
CREATE INDEX idx_orders_client ON orders(client_id);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_riders_location ON riders USING GIST(location);