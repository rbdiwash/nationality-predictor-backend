# 🌍 Nationality Predictor - Full Feature Blueprint

## 🎯 Project Overview

A production-ready full-stack application that predicts nationality from names, visualizes probabilities on an interactive world map, and provides AI-powered explanations for predictions.

---

## 📋 Core Features

### 1. Name-Based Nationality Prediction
- **API Integration:** Uses Nationalize.io API for accurate predictions
- **Caching:** Stores results in PostgreSQL for fast retrieval
- **Response Format:** Returns country codes, probabilities, and country names
- **Error Handling:** Graceful fallbacks and error messages

### 2. World Map Visualization
- **Data Structure:** Country codes (ISO 3166-1 alpha-2) with probabilities
- **Frontend Ready:** JSON response optimized for map libraries (Leaflet, Mapbox, D3.js)
- **Color Coding:** Probability values ready for heatmap visualization
- **Top Countries:** Returns sorted list by probability

### 3. AI-Powered Explanations
- **OpenAI Integration:** Uses GPT-4o-mini for cost-effective insights
- **Contextual Analysis:** Explains linguistic patterns and cultural factors
- **Caching:** Stores insights to avoid redundant API calls
- **Smart Prompts:** Generates culturally sensitive, informative explanations

### 4. Data Persistence
- **PostgreSQL Database:** Reliable data storage
- **Prisma ORM:** Type-safe database access
- **Relationships:** Proper foreign keys and cascading deletes
- **History Tracking:** Retrieve past predictions instantly

---

## 🏗️ Architecture

### Backend Stack
```
NestJS Framework
├── Prisma ORM (PostgreSQL)
├── OpenAI API (GPT-4o-mini)
├── Nationalize.io API
├── class-validator (Request validation)
└── Axios (HTTP client)
```

### Database Schema
```
Name (1) ──< (Many) NameCountry
  │
  └── (1) NameInsight
```

### API Endpoints

#### `POST /nationality/predict`
- **Purpose:** Basic nationality prediction
- **Input:** `{ name: string }`
- **Output:** Countries with probabilities
- **Caching:** ✅ Yes

#### `POST /nationality/predict-with-insight`
- **Purpose:** Prediction + AI explanation
- **Input:** `{ name: string }`
- **Output:** Countries + AI insight
- **Caching:** ✅ Yes (both prediction and insight)

#### `GET /nationality/history/:name`
- **Purpose:** Retrieve cached prediction
- **Input:** Name as URL parameter
- **Output:** Cached data if available
- **Caching:** ✅ Yes

---

## 🎨 Frontend Integration Guide

### Map Visualization

The API returns data in this format:
```json
{
  "name": "John",
  "countries": [
    {
      "countryCode": "US",
      "probability": 0.45,
      "countryName": "United States"
    }
  ],
  "insight": "AI explanation..."
}
```

### Recommended Map Libraries

1. **Leaflet + Leaflet.heat**
   - Lightweight, easy to use
   - Good for probability heatmaps

2. **Mapbox GL JS**
   - Professional, customizable
   - Great for interactive visualizations

3. **D3.js Geo**
   - Maximum control
   - Best for custom visualizations

### Example Frontend Flow

```typescript
// 1. User enters name
const name = "John";

// 2. Call API
const response = await fetch('/nationality/predict-with-insight', {
  method: 'POST',
  body: JSON.stringify({ name }),
});

const data = await response.json();

// 3. Visualize on map
data.countries.forEach(country => {
  const countryGeoJSON = getCountryGeoJSON(country.countryCode);
  const color = getColorByProbability(country.probability);
  map.addLayer({
    id: country.countryCode,
    type: 'fill',
    paint: { 'fill-color': color, 'fill-opacity': 0.6 }
  });
});

// 4. Display insight
displayInsight(data.insight);
```

---

## 🔧 Configuration

### Environment Variables

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/nationality_predictor"

# OpenAI
OPENAI_API_KEY="sk-..."

# Server
PORT=3000
FRONTEND_URL="http://localhost:3001"
NODE_ENV=development
```

### Dependencies

```json
{
  "@nestjs/common": "^11.0.1",
  "@prisma/client": "^6.19.1",
  "openai": "^6.15.0",
  "axios": "^1.13.2",
  "class-validator": "^0.14.1",
  "class-transformer": "^0.5.1"
}
```

---

## 🚀 Deployment Checklist

### Pre-Deployment
- [ ] Set up PostgreSQL database
- [ ] Configure environment variables
- [ ] Run Prisma migrations
- [ ] Test API endpoints
- [ ] Set up CORS for frontend domain
- [ ] Configure OpenAI API key
- [ ] Set up error monitoring (Sentry, etc.)

### Production Considerations
- [ ] Use connection pooling for database
- [ ] Implement rate limiting
- [ ] Add API authentication if needed
- [ ] Set up logging aggregation
- [ ] Configure health check endpoints
- [ ] Set up CI/CD pipeline
- [ ] Add database backups

---

## 📊 Performance Optimizations

### Current Optimizations
- ✅ Database caching for predictions
- ✅ AI insight caching
- ✅ Efficient database queries with Prisma
- ✅ Connection pooling ready

### Future Enhancements
- [ ] Redis caching layer
- [ ] Response compression
- [ ] API rate limiting
- [ ] Database indexing optimization
- [ ] CDN for static assets (if any)

---

## 🧪 Testing Strategy

### Unit Tests
- Service layer logic
- DTO validation
- Error handling

### Integration Tests
- API endpoint testing
- Database operations
- External API mocking

### E2E Tests
- Full prediction flow
- Caching behavior
- Error scenarios

---

## 🔐 Security Considerations

### Implemented
- ✅ Input validation (class-validator)
- ✅ SQL injection protection (Prisma)
- ✅ CORS configuration
- ✅ Error message sanitization

### Recommended
- [ ] Rate limiting
- [ ] API authentication
- [ ] Request size limits
- [ ] HTTPS enforcement
- [ ] API key rotation

---

## 📈 Future Enhancements

### Phase 2 Features
- [ ] Batch name prediction
- [ ] Historical trends analysis
- [ ] User accounts and saved predictions
- [ ] Export predictions (CSV, JSON)
- [ ] Advanced filtering and search

### Phase 3 Features
- [ ] Machine learning model training
- [ ] Custom prediction models
- [ ] Real-time prediction updates
- [ ] Multi-language support
- [ ] Mobile app API

---

## 🎓 Learning Resources

### NestJS
- [Official Documentation](https://docs.nestjs.com)
- [NestJS Best Practices](https://github.com/nestjs/nest)

### Prisma
- [Prisma Documentation](https://www.prisma.io/docs)
- [Prisma with NestJS](https://docs.nestjs.com/recipes/prisma)

### Map Visualization
- [Leaflet Documentation](https://leafletjs.com)
- [Mapbox GL JS](https://docs.mapbox.com/mapbox-gl-js)
- [D3.js Geo](https://d3js.org/d3-geo)

---

## 📝 Notes

- The application uses **Nationalize.io** for predictions (free tier available)
- **OpenAI GPT-4o-mini** is used for cost-effective AI explanations
- Database schema supports future expansion
- API is designed to be frontend-framework agnostic
- All endpoints return consistent JSON responses

---

## 🤝 Contributing

This is a production-ready blueprint. To extend:

1. Follow NestJS best practices
2. Maintain type safety with TypeScript
3. Add tests for new features
4. Update documentation
5. Follow the existing code structure

---

**Built with ❤️ using NestJS**

