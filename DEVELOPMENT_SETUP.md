# Rails 8 Application - Development Setup

## Overview
This is a clean Rails 8 application configured with modern development tools and best practices.

## Configuration

### Database
- **SQLite3** - Lightweight, file-based database
- Development: `storage/development.sqlite3`
- Test: `storage/test.sqlite3`
- Production: Multiple databases for different concerns (primary, cache, queue, cable)

### Testing Framework
- **RSpec** - BDD testing framework
- **Factory Bot** - Test data generation
- Configuration files:
  - `.rspec` - RSpec options
  - `spec/spec_helper.rb` - RSpec configuration
  - `spec/rails_helper.rb` - Rails-specific RSpec configuration

### Background Processing & Caching
- **Solid Cache** - Database-backed cache store (configured in production)
- **SolidQueue** - Database-backed job queue (configured in production)
- **Solid Cable** - Database-backed Action Cable adapter

### Additional Tools
- **Kamal** - Container deployment tool
- **Thruster** - HTTP asset caching/compression
- **RuboCop Rails Omakase** - Ruby style guide and linter
- **Brakeman** - Security vulnerability scanner
- **Bundler Audit** - Gem security auditing

## Getting Started

### Prerequisites
- Ruby 3.4.3 (or version specified in `.ruby-version`)
- SQLite3
- Bundler

### Installation
All dependencies are already installed!

### Running the Application

Start the development server:
```bash
bin/dev
```

Or use Rails server directly:
```bash
rails server
```

### Running Tests

Run all specs:
```bash
bundle exec rspec
```

Run specific spec file:
```bash
bundle exec rspec spec/path/to/spec_file.rb
```

### Database Commands

Create databases:
```bash
rails db:create
```

Run migrations:
```bash
rails db:migrate
```

Seed the database:
```bash
rails db:seed
```

Reset database:
```bash
rails db:reset
```

## Project Structure

- `app/` - Application code (models, views, controllers, jobs, mailers)
- `config/` - Configuration files
- `db/` - Database schemas and migrations
- `spec/` - RSpec test files
- `lib/` - Custom library code
- `public/` - Static files
- `storage/` - SQLite database files and Active Storage files
- `bin/` - Executable scripts

## Environment Configuration

The application uses different configurations for:
- **Development**: Hot reloading, detailed logs
- **Test**: Isolated test database
- **Production**: Optimized for performance, uses Solid Cache and SolidQueue

## Next Steps

1. Create your first model: `rails generate model YourModel`
2. Create your first controller: `rails generate controller YourController`
3. Add routes in `config/routes.rb`
4. Write tests in `spec/`
5. Run migrations: `rails db:migrate`

## Useful Commands

- Generate scaffold: `rails generate scaffold Model name:string`
- Generate migration: `rails generate migration AddFieldToModel field:type`
- Check routes: `rails routes`
- Open console: `rails console`
- Run linter: `bin/rubocop`
- Run security scan: `bin/brakeman`

## Notes

- All databases are SQLite-based and stored in the `storage/` directory
- Solid Cache, SolidQueue, and Solid Cable provide database-backed alternatives to Redis
- RSpec is configured and ready for test-driven development
- The application follows Rails 8 conventions and best practices
