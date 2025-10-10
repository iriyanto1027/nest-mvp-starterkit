# Contributing to NestJS MVP Starter Kit

First off, thank you for considering contributing to NestJS MVP Starter Kit! 🎉

Following these guidelines helps to communicate that you respect the time of the developers managing and developing this open source project. In return, they should reciprocate that respect in addressing your issue, assessing changes, and helping you finalize your pull requests.

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [How Can I Contribute?](#how-can-i-contribute)
- [Development Setup](#development-setup)
- [Coding Standards](#coding-standards)
- [Commit Guidelines](#commit-guidelines)
- [Pull Request Process](#pull-request-process)

## 📜 Code of Conduct

This project and everyone participating in it is governed by our Code of Conduct. By participating, you are expected to uphold this code.

## 🚀 Getting Started

### Prerequisites

- Node.js >= 18.0.0
- pnpm >= 8.0.0
- PostgreSQL database
- Git

### Development Setup

1. **Fork and clone the repository**

   ```bash
   git clone https://github.com/your-username/nest-mvp-starterkit.git
   cd nest-mvp-starterkit
   ```

2. **Install dependencies**

   ```bash
   pnpm install
   ```

3. **Setup environment**

   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Setup database**

   ```bash
   pnpm db:migrate
   pnpm db:seed
   ```

5. **Run the project**
   ```bash
   pnpm start:dev
   ```

## 🤝 How Can I Contribute?

### 🐛 Reporting Bugs

Before creating bug reports, please check the issue list as you might find out that you don't need to create one. When you are creating a bug report, please include as many details as possible:

- **Use a clear and descriptive title**
- **Describe the exact steps to reproduce the problem**
- **Provide specific examples to demonstrate the steps**
- **Describe the behavior you observed and what behavior you expected**
- **Include screenshots if relevant**

### 💡 Suggesting Enhancements

Enhancement suggestions are tracked as GitHub issues. When creating an enhancement suggestion, please include:

- **Use a clear and descriptive title**
- **Provide a step-by-step description of the suggested enhancement**
- **Provide specific examples to demonstrate the steps**
- **Describe the current behavior and explain which behavior you expected**
- **Explain why this enhancement would be useful**

### 🔧 Pull Requests

Good pull requests—patches, improvements, new features—are a fantastic help. They should remain focused in scope and avoid containing unrelated commits.

**Please ask first** before embarking on any significant pull request (e.g., implementing features, refactoring code), otherwise you risk spending a lot of time working on something that the project's developers might not want to merge into the project.

## 💻 Development Setup

### Project Structure

```
src/
├── common/           # Shared utilities, decorators, helpers
│   ├── decorators/   # Custom decorators
│   ├── helpers/      # Helper functions
│   └── interceptors/ # Response interceptors
├── config/           # Configuration modules
├── core/             # Core guards, interceptors
│   └── guards/       # Authentication guards
├── lib/              # External library integrations
│   ├── pino/         # Logging setup
│   └── prisma/       # Database setup
└── modules/          # Feature modules
    ├── auth/         # Authentication module
    ├── user/         # User management
    └── health/       # Health checks
```

### Running Tests

```bash
# Run unit tests
pnpm test

# Run tests in watch mode
pnpm test:watch

# Run tests with coverage
pnpm test:cov

# Run e2e tests
pnpm test:e2e
```

### Database Operations

```bash
# Generate Prisma client
pnpm db:generate

# Create migration
pnpm db:migrate

# Reset database (development only)
pnpm db:reset

# Seed database
pnpm db:seed
```

## 📏 Coding Standards

### Code Style

We use ESLint and Prettier for code formatting. Please ensure your code follows these standards:

```bash
# Check linting
pnpm lint:check

# Fix linting issues
pnpm lint

# Check formatting
pnpm format:check

# Format code
pnpm format

# Type checking
pnpm type-check
```

### TypeScript Guidelines

- Use TypeScript for all new code
- Provide proper type annotations
- Use interfaces for object shapes
- Use enums for constants
- Avoid `any` type unless absolutely necessary

### NestJS Best Practices

- Use decorators appropriately (`@Injectable()`, `@Controller()`, etc.)
- Implement proper dependency injection
- Use DTOs for request/response validation
- Follow modular architecture
- Use guards for authentication/authorization
- Implement proper error handling

### Database Guidelines

- Use Prisma schema for database models
- Create migrations for schema changes
- Use proper relations between models
- Follow naming conventions (camelCase for fields, PascalCase for models)

## 📝 Commit Guidelines

We follow the [Conventional Commits](https://www.conventionalcommits.org/) specification:

```
<type>[optional scope]: <description>

[optional body]

[optional footer(s)]
```

### Types

- `feat`: A new feature
- `fix`: A bug fix
- `docs`: Documentation only changes
- `style`: Changes that do not affect the meaning of the code
- `refactor`: A code change that neither fixes a bug nor adds a feature
- `perf`: A code change that improves performance
- `test`: Adding missing tests or correcting existing tests
- `chore`: Changes to the build process or auxiliary tools

### Examples

```bash
feat(auth): add Google OAuth integration
fix(user): resolve user profile update issue
docs(readme): update installation instructions
test(auth): add unit tests for auth service
```

## 🔄 Pull Request Process

1. **Create a feature branch**

   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make your changes**
   - Follow coding standards
   - Add tests for new functionality
   - Update documentation if needed

3. **Test your changes**

   ```bash
   pnpm test
   pnpm test:e2e
   pnpm lint:check
   pnpm format:check
   pnpm type-check
   ```

4. **Commit your changes**

   ```bash
   git add .
   git commit -m "feat: add amazing new feature"
   ```

5. **Push to your fork**

   ```bash
   git push origin feature/your-feature-name
   ```

6. **Create a Pull Request**
   - Provide a clear title and description
   - Reference any related issues
   - Ensure all checks pass

### Pull Request Checklist

- [ ] Code follows the project's coding standards
- [ ] Tests pass locally
- [ ] New tests added for new functionality
- [ ] Documentation updated if needed
- [ ] Commit messages follow conventional commits
- [ ] No breaking changes (or clearly documented)

## 🏷️ Versioning

We use [Semantic Versioning](https://semver.org/) for versioning. For the versions available, see the [tags on this repository](https://github.com/iriyanto1027/nest-mvp-starterkit/tags).

## 📞 Getting Help

If you need help, you can:

- 📧 Email: iriyanto1027@gmail.com
- 🐛 Create an issue: [GitHub Issues](https://github.com/iriyanto1027/nest-mvp-starterkit/issues)
- 💬 Start a discussion: [GitHub Discussions](https://github.com/iriyanto1027/nest-mvp-starterkit/discussions)

## 🙏 Recognition

Contributors will be recognized in the README.md file and releases.

Thank you for contributing! 🎉
