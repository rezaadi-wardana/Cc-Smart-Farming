# Smart Farming - Project Structure

## Complete File Structure

```
Smart-Farming/
├── backend/                          # Laravel 12 API Backend
│   ├── app/
│   │   ├── Http/
│   │   │   └── Controllers/
│   │   │       ├── Controller.php
│   │   │       └── Api/
│   │   │           ├── LandController.php
│   │   │           ├── UserController.php
│   │   │           └── WeatherController.php
│   │   └── Models/
│   │       ├── Land.php
│   │       └── User.php
│   ├── config/
│   │   └── cors.php
│   ├── database/
│   │   ├── factories/
│   │   │   ├── LandFactory.php
│   │   │   └── UserFactory.php
│   │   ├── migrations/
│   │   │   ├── 2024_01_01_000001_create_lands_table.php
│   │   │   └── 2024_01_01_000002_create_users_table.php
│   │   └── seeders/
│   │       ├── DatabaseSeeder.php
│   │       └── LandSeeder.php
│   ├── routes/
│   │   └── api.php
│   ├── .env.example
│   └── composer.json
│
├── frontend/                         # React.js Frontend
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── home/
│   │   │   │   ├── GreetingSection.jsx
│   │   │   │   ├── Tagline.jsx
│   │   │   │   └── WeatherCard.jsx
│   │   │   ├── lands/
│   │   │   │   ├── LandDetailPanel.jsx
│   │   │   │   ├── LandItemCard.jsx
│   │   │   │   ├── LandListSection.jsx
│   │   │   │   └── SensorCard.jsx
│   │   │   ├── layout/
│   │   │   │   ├── BottomNavigation.jsx
│   │   │   │   ├── MobileLayout.jsx
│   │   │   │   └── TopStatusBar.jsx
│   │   │   └── ui/
│   │   │       └── ToggleSwitch.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── LandDetail.jsx
│   │   │   ├── Lands.jsx
│   │   │   ├── Settings.jsx
│   │   │   └── Statistics.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   └── vite.config.js
│
└── STRUCTURE.md
```

## API Endpoints

| Method | Endpoint                          | Description              |
|--------|-----------------------------------|--------------------------|
| GET    | /api/v1/user                      | Get current user         |
| GET    | /api/v1/weather                   | Get current weather      |
| GET    | /api/v1/lands                     | List all lands           |
| GET    | /api/v1/lands/{id}                | Get land by ID           |
| POST   | /api/v1/lands                     | Create new land          |
| PUT    | /api/v1/lands/{id}                | Update land              |
| DELETE | /api/v1/lands/{id}                | Delete land              |
| POST   | /api/v1/lands/{id}/toggle-watering    | Toggle auto watering  |
| POST   | /api/v1/lands/{id}/toggle-fertilizing | Toggle auto fertilizing |

## Database Schema

### lands table
| Column           | Type          | Description                    |
|------------------|---------------|--------------------------------|
| id               | bigint        | Primary key                    |
| name             | string        | Land name                      |
| size             | decimal(8,2)  | Land size in Hectares          |
| crop_type        | string        | Type of crop                   |
| location         | string        | Location description           |
| icon_url         | string        | Icon URL                       |
| auto_watering    | boolean       | Auto watering enabled          |
| auto_fertilizing | boolean       | Auto fertilizing enabled       |
| npk              | decimal(8,2)  | NPK sensor value (ppm)         |
| soil_temperature | decimal(5,2)  | Soil temperature (°C)          |
| soil_ph          | decimal(4,2)  | Soil pH level                  |
| soil_moisture    | decimal(5,2)  | Soil moisture (%)              |
| env_temperature  | decimal(5,2)  | Environment temperature (°C)   |
| env_humidity     | decimal(5,2)  | Environment humidity (%)       |
| created_at       | timestamp     | Creation timestamp             |
| updated_at       | timestamp     | Last update timestamp          |

## Setup Instructions

### Backend (Laravel)

```bash
cd backend

# Install dependencies
composer install

# Copy environment file
cp .env.example .env

# Generate app key
php artisan key:generate

# Create MySQL database 'smart_farming'

# Run migrations
php artisan migrate

# Seed database
php artisan db:seed

# Start server
php artisan serve
```

### Frontend (React)

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

### Access
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000/api/v1
