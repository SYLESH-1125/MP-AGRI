# AgriAssist - Smart Farming Dashboard

A comprehensive farming assistance platform with AI-powered insights, crop management, and market analysis.

## Features

- **Dashboard**: Real-time farm overview with stats, market prices, and activity timeline
- **All Crops**: Complete crop management with 24-month historical data, charts, and analytics
- **Market Analysis**: Live market insights for your crops with demand forecasting
- **Smart Calendar**: Farming activity scheduling with alerts and reminders
- **Weather Forecast**: 7-day detailed weather predictions
- **Risk Assessment**: Farm health monitoring and risk evaluation
- **Sensor Data**: Real-time soil and environmental monitoring
- **Mobile Responsive**: Optimized for both desktop and mobile devices

## All Crops Feature

The All Crops feature provides comprehensive crop management with:

### Data Generation
Run the data generation script to create 24 months of realistic crop data:

\`\`\`bash
node scripts/generate-crop-data.js
\`\`\`

This generates:
- `public/data/crops-history.json` - Complete historical records
- `public/data/crops-history.csv` - CSV export of all records

### API Endpoints

**GET /api/crops**
- Query params: `year`, `cropType`, `region`, `season`
- Returns: Summary statistics and crop list with aggregates

**GET /api/crops/[cropId]/history**
- Query params: `start`, `end` (date range)
- Returns: Time-series data for specific crop

### UI Components

1. **All Crops Page** (`/all-crops`)
   - Grid view of all crops with ROI-based color coding
   - KPI tiles showing total profit, ROI, and water usage
   - Advanced filters (date range, crop type, region, season)
   - Sorting options (profit, water, ROI)
   - CSV export functionality

2. **Crop Detail Modal**
   - Interactive charts (profit trend, water usage)
   - Historical data table view
   - Individual crop CSV export
   - Summary statistics

### Crop Data

10 Indian crops with realistic data:
- Rice (Assam)
- Wheat (Punjab)
- Maize (Karnataka)
- Sugarcane (Maharashtra)
- Cotton (Gujarat)
- Tomato (Tamil Nadu)
- Potato (Uttar Pradesh)
- Onion (Maharashtra)
- Chillies (Andhra Pradesh)
- Banana (Kerala)

Each crop includes:
- Monthly records for 24 months
- Input costs, profits, water usage, yield
- Seasonal variations
- Irrigation methods
- ROI calculations

## Getting Started

1. Install dependencies:
\`\`\`bash
npm install
\`\`\`

2. Generate crop data:
\`\`\`bash
node scripts/generate-crop-data.js
\`\`\`

3. Run development server:
\`\`\`bash
npm run dev
\`\`\`

4. Open [http://localhost:3000](http://localhost:3000)

## Technology Stack

- **Framework**: Next.js 15 with App Router
- **Styling**: Tailwind CSS v4
- **Charts**: Recharts
- **UI Components**: shadcn/ui
- **Icons**: Lucide React
- **Language**: TypeScript

## Project Structure

\`\`\`
├── app/
│   ├── page.tsx                    # Dashboard
│   ├── all-crops/
│   │   └── page.tsx               # All Crops page
│   └── api/
│       └── crops/                 # API endpoints
├── components/
│   ├── app-sidebar.tsx            # Navigation
│   ├── crop-detail-modal.tsx     # Crop details with charts
│   ├── market-analysis.tsx       # Market insights
│   └── ...
├── public/
│   └── data/
│       ├── crops-history.json    # Generated data
│       ├── crops-history.csv     # CSV export
│       └── crops-metadata.json   # Crop metadata
└── scripts/
    └── generate-crop-data.js     # Data generation script
\`\`\`

## Data Schema

### Crop Record
\`\`\`typescript
{
  cropId: string
  cropName: string
  region: string
  month: string (YYYY-MM)
  plantedDate: string (YYYY-MM-DD)
  harvestDate: string (YYYY-MM-DD)
  timeDurationDays: number
  inputCost: number
  profit: number
  waterUsedLiters: number
  yieldKg: number
  irrigationMethod: "drip" | "flood" | "sprinkler"
  notes: string
}
\`\`\`

## License

MIT
