# Fashion Forward Shopping Experience

## Overview
- **Frontend**: Vite + React
- **Backend**: Express (Node.js)
- **Assets**: AWS S3
- **Auth**: Spotify OAuth
- **Affiliate**: CollectiveVoice links

## Features
- Product search & display
- Recommendations (trend analysis)
- Outfit builder
- Wishlist & shopping bag
- Affiliate links

## Getting Started

### Frontend
```bash
cd client
npm install
npm run dev
```

### Backend
```bash
cd server
npm install
npm run dev
```
Add your secrets to `server/.env`.

### AWS S3
Edit `infra/s3.tf` as needed, then:
```bash
cd infra
terraform init
terraform apply
```

## How to Add Products

Edit `server/products.json` and add new product objects:

```json
[
  {
    "id": 1,
    "name": "Trend Jacket",
    "affiliate": "https://www.collectivevoice.com/shoplink/12345"
  },
  {
    "id": 2,
    "name": "Stylish Boots",
    "affiliate": "https://www.collectivevoice.com/shoplink/67890"
  },
  {
    "id": 3,
    "name": "New Product Name",
    "affiliate": "https://www.collectivevoice.com/shoplink/yourNewLink"
  }
]
```

Save the file and your changes will be picked up automatically.

## Manual
See `/docs/manual.md` for deeper usage and admin notes (coming soon).