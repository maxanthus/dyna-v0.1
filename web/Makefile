# Dyna Web Makefile

.PHONY: dev build start install clean test lint storybook

# Development
dev:
	npm run dev

# Build
build:
	npm run build

# Start production server
start:
	npm run start

# Install dependencies
install:
	npm install

# Clean build artifacts
clean:
	rm -rf .next
	rm -rf node_modules
	rm -rf dist

# Run tests
test:
	npm run test

# Run linting
lint:
	npm run lint

# Start Storybook
storybook:
	npm run storybook

# Build Storybook
build-storybook:
	npm run build-storybook

# Setup development environment
setup:
	cp .env.example .env.local
	@echo "Please edit .env.local with your configuration"

# Install and setup
init: install setup
	@echo "Dyna Web initialized successfully!"

# Help
help:
	@echo "Available commands:"
	@echo "  dev          - Start development server"
	@echo "  build        - Build for production"
	@echo "  start        - Start production server"
	@echo "  install      - Install dependencies"
	@echo "  clean        - Clean build artifacts"
	@echo "  test         - Run tests"
	@echo "  lint         - Run linting"
	@echo "  storybook    - Start Storybook"
	@echo "  setup        - Setup environment variables"
	@echo "  init         - Install and setup"
	@echo "  help         - Show this help"

