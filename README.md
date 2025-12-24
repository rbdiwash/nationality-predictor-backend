<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

## Description

🌍 **Nationality Predictor Backend** - A full-stack application that predicts nationality from names, visualizes probabilities on a world map, and uses AI to explain predictions.

### Features

- 🔮 **Name-based Nationality Prediction** - Predicts likely nationalities from names using the Nationalize.io API
- 🗺️ **Map Visualization Ready** - Returns country codes and probabilities for frontend map rendering
- 🤖 **AI-Powered Explanations** - Uses OpenAI GPT to generate insightful explanations about name origins
- 💾 **Caching & History** - Stores predictions in PostgreSQL for fast retrieval and history tracking
- 🚀 **Production Ready** - Built with NestJS, includes error handling, logging, and validation

## Project setup

### Prerequisites

- Node.js (v18 or higher)
- PostgreSQL database
- OpenAI API key (for AI explanations)

### Installation

1. **Clone and install dependencies:**
```bash
$ yarn install
```

2. **Set up environment variables:**
```bash
$ cp .env.example .env
```

Edit `.env` and configure:
- `DATABASE_URL` - Your PostgreSQL connection string
- `OPENAI_API_KEY` - Your OpenAI API key
- `PORT` - Server port (default: 3000)
- `FRONTEND_URL` - Frontend URL for CORS (default: *)

3. **Set up the database:**
```bash
# Generate Prisma Client
$ npx prisma generate

# Run migrations
$ npx prisma migrate dev

# (Optional) Seed database
$ npx prisma db seed
```

## Compile and run the project

```bash
# development
$ yarn run start

# watch mode (recommended for development)
$ yarn run start:dev

# production mode
$ yarn run start:prod
```

## API Endpoints

### 1. Predict Nationality
**POST** `/nationality/predict`

Predicts nationality from a name without AI explanation.

**Request Body:**
```json
{
  "name": "John"
}
```

**Response:**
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
  ]
}
```

### 2. Predict with AI Insight
**POST** `/nationality/predict-with-insight`

Predicts nationality and generates an AI explanation.

**Request Body:**
```json
{
  "name": "John"
}
```

**Response:**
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
  "insight": "The name 'John' has strong associations with English-speaking countries, particularly the United States and United Kingdom. This is due to its biblical origins and widespread adoption in these regions throughout history."
}
```

### 3. Get Prediction History
**GET** `/nationality/history/:name`

Retrieves cached prediction for a name.

**Example:**
```
GET /nationality/history/John
```

## Architecture

### Project Structure

```
src/
├── ai/                    # AI service for generating explanations
│   ├── ai.module.ts
│   └── ai.service.ts
├── common/                # Shared utilities
│   ├── filters/          # Exception filters
│   └── interceptors/     # Logging interceptors
├── nationality/          # Nationality prediction module
│   ├── dto/             # Data Transfer Objects
│   ├── nationality.controller.ts
│   ├── nationality.service.ts
│   └── nationality.module.ts
├── prisma/              # Database module
│   ├── prisma.module.ts
│   └── prisma.service.ts
├── app.module.ts
└── main.ts
```

### Database Schema

- **Name** - Stores name predictions
- **NameCountry** - Stores country probabilities for each name
- **NameInsight** - Stores AI-generated explanations

### Technology Stack

- **Framework:** NestJS
- **Database:** PostgreSQL with Prisma ORM
- **AI:** OpenAI GPT-4o-mini
- **External API:** Nationalize.io
- **Validation:** class-validator, class-transformer

## Run tests

```bash
# unit tests
$ yarn run test

# e2e tests
$ yarn run test:e2e

# test coverage
$ yarn run test:cov
```

## Deployment

When you're ready to deploy your NestJS application to production, there are some key steps you can take to ensure it runs as efficiently as possible. Check out the [deployment documentation](https://docs.nestjs.com/deployment) for more information.

If you are looking for a cloud-based platform to deploy your NestJS application, check out [Mau](https://mau.nestjs.com), our official platform for deploying NestJS applications on AWS. Mau makes deployment straightforward and fast, requiring just a few simple steps:

```bash
$ yarn install -g @nestjs/mau
$ mau deploy
```

With Mau, you can deploy your application in just a few clicks, allowing you to focus on building features rather than managing infrastructure.

## Resources

Check out a few resources that may come in handy when working with NestJS:

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).
