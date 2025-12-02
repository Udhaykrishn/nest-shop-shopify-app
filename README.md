# Shopify Announcement Bar App

A production-ready Shopify app that enables merchants to create and manage announcement messages displayed on their storefront. Built with modern web technologies and following best practices for code quality and maintainability.

## ✨ Features

- **Built with Shopify's official React Router template** - Leveraging the latest Shopify app development framework
- **Admin panel to create and update announcement messages** - Intuitive interface for managing announcements
- **Stores data using Shopify Metafields** - Secure and native data storage solution
- **Storefront rendering powered by Theme App Extensions** - Seamless integration with any Shopify theme
- **Clean and modular folder structure** - Well-organized codebase for easy maintenance
- **Uses GraphQL Admin API for secure data operations** - Type-safe and efficient data management

## 🛠 Tech Stack

- **[React Router](https://reactrouter.com/)** - Modern routing framework for React applications
- **[Shopify GraphQL Admin API](https://shopify.dev/docs/api/admin-graphql)** - Powerful API for Shopify data operations
- **[Theme App Extension](https://shopify.dev/docs/apps/online-store/theme-app-extensions)** - Native storefront integration
- **[Node.js](https://nodejs.org/)** / **[TypeScript](https://www.typescriptlang.org/)** - Type-safe backend development
- **[Prisma](https://www.prisma.io/)** - Modern database ORM for session management
- **[Polaris](https://polaris.shopify.com/)** - Shopify's design system for consistent UI
- **[React Query](https://tanstack.com/query)** - Powerful data synchronization for React

## 📁 Project Structure

```
nest-shop/
├── app/
│   ├── components/          # Reusable React components
│   │   └── announcement/    # Announcement-specific components
│   ├── hooks/               # Custom React hooks
│   ├── routes/              # React Router routes
│   ├── schema/              # GraphQL schemas
│   ├── services/            # Business logic and API calls
│   └── utils/               # Utility functions
├── extensions/              # Shopify theme app extensions
├── prisma/                  # Database schema and migrations
└── public/                  # Static assets
```

## 🚀 Quick Start

### Prerequisites

Before you begin, ensure you have the following:

1. **Node.js**: [Download and install](https://nodejs.org/en/download/) (v18 or higher recommended)
2. **Shopify Partner Account**: [Create an account](https://partners.shopify.com/signup)
3. **Test Store**: Set up a [development store](https://help.shopify.com/en/partners/dashboard/development-stores#create-a-development-store)
4. **Shopify CLI**: Install the latest version
   ```shell
   npm install -g @shopify/cli@latest
   ```

### Installation

1. **Clone or initialize the app**
   ```shell
   shopify app init --template=https://github.com/Shopify/shopify-app-template-react-router
   ```

2. **Install dependencies**
   ```shell
   npm install
   ```

3. **Set up the database**
   ```shell
   npm run setup
   ```

### Local Development

Start the development server:

```shell
shopify app dev
```

Press **P** to open the app URL in your browser. Once you install the app, you can start developing.

The Shopify CLI provides:
- Automatic authentication
- Environment variable management
- Tunnel creation for local development
- Hot module replacement

## 💡 Code Quality & Best Practices

This project follows industry best practices for maintainability and scalability:

### Component Architecture
- **Separation of Concerns**: UI components are separated from business logic
- **Reusable Components**: Modular components in `/app/components` for easy reuse
- **Type Safety**: Full TypeScript support for compile-time error detection

### Code Organization
- **Service Layer**: Business logic isolated in `/app/services`
- **Custom Hooks**: React hooks for state management and side effects
- **Schema Definitions**: GraphQL queries organized in `/app/schema`

### Performance Optimization
- **React Query**: Efficient data fetching with automatic caching
- **Lazy Loading**: Components loaded on-demand for faster initial load
- **Optimistic Updates**: Immediate UI feedback for better UX

### Development Standards
- **ESLint**: Code linting for consistent style
- **Prettier**: Automatic code formatting
- **TypeScript**: Static type checking
- **GraphQL Code Generator**: Type-safe GraphQL operations

## 📝 How It Works

### Admin Flow
1. Merchant navigates to the Announcement settings page
2. Enters announcement message (5-70 characters)
3. Clicks "Save Announcement"
4. Data is stored in Shopify Metafields via GraphQL API
5. Real-time update reflects in the admin panel

### Storefront Flow
1. Theme App Extension loads on storefront
2. Fetches announcement data from Metafields
3. Renders announcement bar at the top of the page
4. Automatically updates when merchant changes the message

## 🔧 Key Files

- **`app/routes/app.announcement.tsx`** - Main announcement admin page
- **`app/components/announcement/`** - Announcement UI components
- **`app/hooks/useAnnouncement.tsx`** - Custom hook for announcement operations
- **`app/services/announcement/`** - Announcement service layer
- **`app/schema/announcement.ts`** - GraphQL query definitions
- **`extensions/announcement-bar/`** - Theme app extension for storefront

## 🎨 Customization

### Modifying the Announcement Bar
Edit the theme app extension in `extensions/announcement-bar/blocks/announcement-bar.liquid`

### Changing Data Storage
Update the GraphQL queries in `app/schema/announcement.ts` and service methods in `app/services/announcement/`

### Styling
Customize the admin UI using Polaris components or add custom CSS

## 🚢 Deployment

When ready for production, follow the [Shopify deployment guide](https://shopify.dev/docs/apps/launch/deployment).

Recommended hosting options:
- [Google Cloud Run](https://shopify.dev/docs/apps/launch/deployment/deploy-to-google-cloud-run)
- [Fly.io](https://fly.io/docs/js/shopify/)
- [Render](https://render.com/docs/deploy-shopify-app)

**Important**: Set `NODE_ENV=production` in your environment variables.

## 📚 Resources

### Shopify Documentation
- [Shopify App Development](https://shopify.dev/docs/apps/getting-started)
- [React Router for Shopify Apps](https://shopify.dev/docs/api/shopify-app-react-router)
- [GraphQL Admin API](https://shopify.dev/docs/api/admin-graphql)
- [Theme App Extensions](https://shopify.dev/docs/apps/online-store/theme-app-extensions)
- [Shopify CLI](https://shopify.dev/docs/apps/tools/cli)

### Framework Documentation
- [React Router](https://reactrouter.com/home)
- [Polaris Design System](https://polaris.shopify.com/)
- [Prisma ORM](https://www.prisma.io/docs)
- [TanStack Query](https://tanstack.com/query/latest)

## 🤝 Contributing

Contributions are welcome! Please follow these guidelines:
1. Fork the repository
2. Create a feature branch
3. Follow the existing code style
4. Write meaningful commit messages
5. Submit a pull request

## 📄 License

This project is based on Shopify's official app template and follows the same license terms.

## 🐛 Troubleshooting

### Database tables don't exist
```shell
npm run setup
```

### Embedded app navigation issues
- Use `Link` from `react-router` or `@shopify/polaris`
- Use `redirect` from `authenticate.admin`, not from `react-router`
- Use `useSubmit` from `react-router`

### Webhooks not updating
Declare webhooks in `shopify.app.toml` instead of the `afterAuth` hook for automatic syncing.

### JWT "nbf" claim error
Enable "Set time and date automatically" in your system's Date & Time settings.

For more troubleshooting tips, see the [original template README](https://github.com/Shopify/shopify-app-template-react-router#gotchas--troubleshooting).
