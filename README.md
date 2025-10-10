# 🚀 NestJS MVP Starter Kit

<div align="center">

![NestJS](https://img.shields.io/badge/nestjs-%23E0234E.svg?style=for-the-badge&logo=nestjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-3982CE?style=for-the-badge&logo=Prisma&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/postgresql-%23316192.svg?style=for-the-badge&logo=postgresql&logoColor=white)

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js Version](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen)](https://nodejs.org/)
[![PNPM](https://img.shields.io/badge/pnpm-%3E%3D8.0.0-orange)](https://pnpm.io/)

**Modular NestJS Starter for MVP & Scalable Products**

_Build production-ready APIs faster with authentication, database integration, and best practices out of the box._

</div>

## ✨ Features

- 🔐 **Multi-provider Authentication** - Email/Password & Google OAuth
- 🗃️ **Database Ready** - PostgreSQL with Prisma ORM
- 🏗️ **Modular Architecture** - Clean, scalable code organization
- 🔒 **Security First** - Helmet, Rate limiting, Input validation
- 📊 **Logging & Monitoring** - Structured logging with Pino
- 🧪 **Testing Setup** - Unit & E2E tests with Jest
- 📝 **API Documentation** - Auto-generated Swagger docs
- ⚡ **Performance** - Compression, caching strategies
- 🛠️ **Developer Experience** - Hot reload, linting, formatting
- 🐳 **Production Ready** - Docker support, health checks

## 🏗️ Project Structure

```
src/
├── common/           # Shared utilities, decorators, helpers
├── config/           # Configuration modules
├── core/             # Core guards, interceptors
├── lib/              # External library integrations
└── modules/          # Feature modules
    ├── auth/         # Authentication (Email, Google OAuth)
    ├── user/         # User management
    └── health/       # Health checks
```

## 🚀 Quick Start

### Prerequisites

- Node.js >= 18.0.0
- pnpm >= 8.0.0
- PostgreSQL database

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/iriyanto1027/nest-mvp-starterkit.git
   cd nest-mvp-starterkit
   ```

2. **Install dependencies**

   ```bash
   pnpm install
   ```

3. **Setup environment**

   ```bash
   cp .env.example .env
   # Edit .env with your database credentials
   ```

4. **Setup database**

   ```bash
   pnpm db:migrate
   pnpm db:seed
   ```

5. **Start development server**
   ```bash
   pnpm start:dev
   ```

Your API will be available at `http://localhost:3000` 🎉

## 📋 Available Scripts

### Development

```bash
pnpm start:dev        # Start with hot reload
pnpm start:debug      # Start with debug mode
pnpm build            # Build for production
pnpm start:prod       # Start production server
```

### Code Quality

```bash
pnpm lint             # Run ESLint with auto-fix
pnpm lint:check       # Check linting without fixing
pnpm format           # Format code with Prettier
pnpm format:check     # Check formatting
pnpm type-check       # TypeScript type checking
```

### Testing

```bash
pnpm test             # Run unit tests
pnpm test:watch       # Run tests in watch mode
pnpm test:cov         # Run tests with coverage
pnpm test:e2e         # Run e2e tests
```

### Database

```bash
pnpm db:generate      # Generate Prisma client
pnpm db:migrate       # Run migrations
pnpm db:push          # Push schema to database
pnpm db:studio        # Open Prisma Studio
pnpm db:seed          # Seed database
```

## 🔐 Authentication

### Email & Password Authentication

```bash
POST /auth/email/register
POST /auth/email/login
POST /auth/refresh
```

### Google OAuth

```bash
GET /auth/google
GET /auth/google/callback
```

### Protected Routes

```typescript
@UseGuards(JwtAuthGuard)
@Get('profile')
getProfile(@Request() req) {
  return req.user;
}
```

## 📊 API Documentation

Once the server is running, visit:

- **Swagger UI**: `http://localhost:3000/api/docs`
- **JSON Schema**: `http://localhost:3000/api/docs-json`

## 🗃️ Database

### Prisma Integration

- **Schema**: `prisma/schema.prisma`
- **Migrations**: `prisma/migrations/`
- **Seeders**: `prisma/seeders/`

### Database Commands

```bash
# Generate Prisma client after schema changes
pnpm db:generate

# Create and apply migrations
pnpm db:migrate

# Reset database (development only)
pnpm db:reset

# Open Prisma Studio
pnpm db:studio
```

## 🧪 Testing

### Unit Tests

```bash
# Run all unit tests
pnpm test

# Run specific test file
pnpm test user.service.spec.ts

# Run with coverage
pnpm test:cov
```

### E2E Tests

```bash
# Run e2e tests
pnpm test:e2e

# Run specific e2e test
pnpm test:e2e --testNamePattern="Auth"
```

## 🐳 Docker Support

```bash
# Build Docker image
docker build -t nest-mvp-starterkit .

# Run with docker-compose
docker-compose up -d
```

## ⚙️ Configuration

Configuration is managed through environment variables and the `@itgorillaz/configify` package.

### Environment Variables

```bash
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/dbname"

# JWT
JWT_SECRET="your-secret-key"
JWT_REFRESH_SECRET="your-refresh-secret"

# Google OAuth
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"
```

## 🛡️ Security Features

- **Helmet**: Security headers
- **CORS**: Cross-origin request handling
- **Rate Limiting**: API rate limiting
- **Input Validation**: Request validation with class-validator
- **Password Hashing**: Argon2 for secure password storage
- **JWT**: Secure authentication tokens

## 📈 Performance Optimizations

- **Compression**: Response compression
- **Caching**: Redis caching strategies
- **Database**: Optimized Prisma queries
- **Logging**: Structured logging with Pnpm

## 🔧 Customization

### Adding New Modules

```bash
# Generate new module
nest g module features/my-feature
nest g controller features/my-feature
nest g service features/my-feature
```

### Database Schema Changes

1. Update `prisma/schema.prisma`
2. Generate migration: `pnpm db:migrate`
3. Generate client: `pnpm db:generate`

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines

- Follow the existing code style
- Add tests for new features
- Update documentation as needed
- Ensure all tests pass

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [NestJS](https://nestjs.com/) - Progressive Node.js framework
- [Prisma](https://prisma.io/) - Next-generation ORM
- [Pino](https://getpino.io/) - Super fast logger

## 📞 Support

- 📧 Email: iriyanto1027@gmail.com
- 🐛 Issues: [GitHub Issues](https://github.com/iriyanto1027/nest-mvp-starterkit/issues)
- 💬 Discussions: [GitHub Discussions](https://github.com/iriyanto1027/nest-mvp-starterkit/discussions)

---

<div align="center">

**Made with ❤️ for the NestJS community**

_Star ⭐ this repo if it helped you build something awesome!_

</div>
