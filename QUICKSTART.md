# 🚀 Quick Start Guide

Get your Nationality Predictor backend up and running in 5 minutes!

## Step 1: Install Dependencies

```bash
yarn install
```

## Step 2: Set Up Environment

Create a `.env` file in the root directory:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/nationality_predictor?schema=public"
OPENAI_API_KEY="your-openai-api-key"
PORT=3000
FRONTEND_URL="http://localhost:3001"
```

## Step 3: Set Up Database

```bash
# Generate Prisma Client
npx prisma generate

# Create database and run migrations
npx prisma migrate dev --name init
```

## Step 4: Start the Server

```bash
# Development mode (with hot reload)
yarn start:dev
```

The server will start on `http://localhost:3000`

## Step 5: Test the API

### Using cURL:

```bash
# Basic prediction
curl -X POST http://localhost:3000/nationality/predict \
  -H "Content-Type: application/json" \
  -d '{"name": "John"}'

# Prediction with AI insight
curl -X POST http://localhost:3000/nationality/predict-with-insight \
  -H "Content-Type: application/json" \
  -d '{"name": "John"}'
```

### Using Postman/Insomnia:

1. **POST** `http://localhost:3000/nationality/predict`
   - Body (JSON): `{ "name": "John" }`

2. **POST** `http://localhost:3000/nationality/predict-with-insight`
   - Body (JSON): `{ "name": "Maria" }`

3. **GET** `http://localhost:3000/nationality/history/John`
   - Retrieves cached prediction

## Expected Response

```json
{
  "name": "John",
  "countries": [
    {
      "countryCode": "US",
      "probability": 0.45,
      "countryName": "United States"
    },
    {
      "countryCode": "GB",
      "probability": 0.32,
      "countryName": "United Kingdom"
    }
  ],
  "insight": "The name 'John' has strong associations with English-speaking countries..."
}
```

## Troubleshooting

### Database Connection Error
- Ensure PostgreSQL is running
- Check `DATABASE_URL` in `.env`
- Verify database exists: `createdb nationality_predictor`

### OpenAI API Error
- Verify `OPENAI_API_KEY` is set correctly
- Check your OpenAI account has credits
- The API will still work without OpenAI (just no insights)

### Port Already in Use
- Change `PORT` in `.env`
- Or kill the process using port 3000

## Next Steps

1. **Connect Frontend:** Update `FRONTEND_URL` in `.env` to your frontend URL
2. **View Database:** Run `npx prisma studio` to see your data
3. **Read Full Docs:** Check `README.md` and `FEATURE_BLUEPRINT.md`

## Development Tips

- Use `yarn start:dev` for hot reload during development
- Check logs in terminal for API calls and errors
- Use Prisma Studio to inspect database: `npx prisma studio`
- All predictions are cached - check database after first API call

---

**Happy Coding! 🎉**

