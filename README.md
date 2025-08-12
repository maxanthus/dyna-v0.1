# Dyna Web

Dyna Web is a modern, responsive web application for AI-powered data analytics. Built with Next.js, React, and TypeScript, it provides an intuitive interface for data exploration and visualization.

## Features

- 🚀 **Modern Tech Stack**: Built with Next.js 14, React 18, and TypeScript
- 🎨 **Beautiful UI**: Custom design system with Tailwind CSS and Radix UI
- 📊 **Data Visualization**: Interactive charts and dashboards
- 🔐 **Authentication**: Supabase-powered authentication
- 📱 **Responsive**: Works seamlessly on desktop and mobile
- ⚡ **Fast**: Optimized for performance with Next.js App Router

## Quick Start

1. **Install dependencies**
   ```bash
   cd web
   npm install
   ```

2. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Edit `.env.local` and configure your environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`: Your Supabase project URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Your Supabase anonymous key
   - `NEXT_PUBLIC_API_URL`: Your API service URL (optional for standalone mode)

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Standalone Mode

Dyna Web can run in standalone mode without requiring the full Buster API service. In this mode:

- Authentication is handled by Supabase
- Data storage uses Supabase database
- Some advanced features may require the API service

### Standalone Configuration

Set these environment variables for standalone mode:

```env
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
NEXT_PUBLIC_APP_NAME=Dyna Web
NODE_ENV=development
```

## Docker Deployment

```bash
# Build and run with Docker Compose
docker-compose up --build

# Or build and run manually
docker build -t dyna-web .
docker run -p 3000:3000 dyna-web
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run test` - Run tests
- `npm run storybook` - Start Storybook

## Project Structure

```
web/
├── src/
│   ├── app/                 # Next.js App Router pages
│   ├── components/          # Reusable UI components
│   ├── context/            # React context providers
│   ├── hooks/              # Custom React hooks
│   ├── lib/                # Utility functions
│   ├── api/                # API integration
│   └── styles/             # Global styles and Tailwind config
├── public/                 # Static assets
├── scripts/                # Build and deployment scripts
└── assets/                 # Project assets
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.