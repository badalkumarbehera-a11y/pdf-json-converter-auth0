

```markdown
# PDF to JSON Converter

A powerful web application that converts PDF documents to structured JSON data using AI. Built with Next.js, Auth0, MongoDB, and OpenAI's GPT models.

## 🚀 Features

- **PDF Upload & Processing**: Upload PDF files and extract structured data
- **AI-Powered Extraction**: Uses OpenAI GPT models to intelligently parse PDF content
- **Custom JSON Schemas**: Define custom schemas to structure your extracted data
- **Multi-Organization Support**: Manage multiple organizations with separate data isolation
- **User Authentication**: Secure authentication with Auth0
- **Extraction History**: View and manage past PDF extractions
- **Real-time Processing**: Live processing status and results display
- **Responsive Design**: Modern, mobile-friendly interface

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS
- **Authentication**: Auth0 with Next.js SDK
- **Database**: MongoDB with Mongoose
- **AI Processing**: OpenAI GPT-4o-mini, LandingAI ADE
- **UI Components**: Radix UI, Lucide React icons
- **State Management**: React hooks, sessionStorage
- **File Handling**: FormData, PDF processing

## 📋 Prerequisites

- Node.js 18+ 
- MongoDB database
- Auth0 account
- OpenAI API key
- LandingAI API key

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd pdf-json-auth0
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Setup

Create a `.env.local` file in the root directory:

```env
# Application Configuration
APP_BASE_URL=http://localhost:3000
AUTH0_SECRET=your-secret-key-here
SESSION_ENCRYPTION_SECRET=your-secret-key-here

# Auth0 Configuration
AUTH0_SECRET=your-auth0-secret
AUTH0_BASE_URL=http://localhost:3000
AUTH0_ISSUER_BASE_URL=https://your-domain.auth0.com
AUTH0_CLIENT_ID=your-client-id
AUTH0_CLIENT_SECRET=your-client-secret

# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017/pdf-json-converter
MONGODB_DATABASE=pdf-json-converter

# OpenAI Configuration
OPENAI_API_KEY=your-openai-api-key

# LandingAI Configuration
LANDINGAI_API_KEY=your-landingai-api-key

# Auth0 Management API
AUTH0_MANAGEMENT_CLIENT_ID=your-management-client-id
AUTH0_MANAGEMENT_CLIENT_SECRET=your-management-client-secret
AUTH0_MANAGEMENT_DOMAIN=your-domain.auth0.com

# Custom Claims (Optional)
CUSTOM_CLAIMS_NAMESPACE=https://your-app.com
AUTH0_MEMBER_ROLE_ID=your-member-role-id
AUTH0_ADMIN_ROLE_ID=your-admin-role-id
```

### 4. Auth0 Setup

1. **Create Auth0 Application**:
   - Go to Auth0 Dashboard → Applications → Create Application
   - Choose "Regular Web Application"
   - Set Callback URL: `http://localhost:3000/api/auth/callback`
   - Set Logout URL: `http://localhost:3000`

2. **Enable Organizations**:
   - Go to Auth0 Dashboard → Organizations
   - Enable Organizations feature
   - Create your first organization

3. **Set up Roles** (Optional):
   - Go to User Management → Roles
   - Create "member" and "admin" roles
   - Assign roles to users

### 5. MongoDB Setup

1. **Install MongoDB** locally or use MongoDB Atlas
2. **Create Database**: `pdf-json-converter`
3. **Collections**: The app will automatically create required collections

### 6. Run the Application

```bash
npm run dev
```

Visit `http://localhost:3000` to see the application.

## 📁 Project Structure

```
pdf-json-auth0/
├── app/
│   ├── api/
│   │   └── extract/           # PDF processing API routes
│   ├── dashboard/             # Main dashboard pages
│   │   ├── history/          # Extraction history
│   │   ├── organization/     # Organization settings
│   │   └── result/           # Extraction results
│   ├── onboarding/           # User onboarding flow
│   └── page.tsx              # Home page
├── components/               # Reusable UI components
├── lib/                      # Utility libraries
│   ├── auth0.ts             # Auth0 configuration
│   ├── mongodb.ts           # MongoDB connection
│   └── models.ts            # Database models
├── types/                    # TypeScript type definitions
└── public/                   # Static assets
```

## 🔧 Key Components

### PDF Processing Flow

1. **Upload**: User uploads PDF file
2. **Extraction**: LandingAI ADE extracts markdown content
3. **AI Processing**: OpenAI GPT processes content with custom schema
4. **Storage**: Results stored in MongoDB with organization context
5. **Display**: Results shown in side-by-side view (PDF + JSON)

### Organization Management

- **Multi-tenant**: Each organization has isolated data
- **Role-based Access**: Admin and member roles
- **Organization Switching**: Seamless switching between organizations
- **URL-based Context**: Organization ID preserved in URLs

### Authentication Flow

- **Auth0 Integration**: Secure authentication
- **Session Management**: Persistent user sessions
- **Organization Context**: Automatic organization assignment
- **Role Management**: Role-based access control

## 🎯 Usage

### Basic PDF Processing

1. **Login** to your account
2. **Select Organization** (if you have multiple)
3. **Upload PDF** file (max 10MB)
4. **Optional**: Add custom JSON schema
5. **Click "Convert to JSON"**
6. **View Results** in the results page

### Custom JSON Schemas

Define custom schemas to structure your extracted data:

```json
{
  "type": "object",
  "properties": {
    "invoiceNumber": { "type": "string" },
    "date": { "type": "string" },
    "totalAmount": { "type": "number" },
    "vendor": { "type": "string" }
  }
}
```

### Organization Management

- **Switch Organizations**: Use the organization switcher in the navigation
- **View History**: See all extractions for the current organization
- **Manage Settings**: Access organization settings (admin only)

## 🔒 Security Features

- **Auth0 Authentication**: Industry-standard authentication
- **Role-based Access**: Admin and member permissions
- **Organization Isolation**: Data separation between organizations
- **Secure File Handling**: Safe PDF processing
- **Environment Variables**: Sensitive data protection

## 🚀 Deployment

### Vercel Deployment

1. **Connect Repository** to Vercel
2. **Set Environment Variables** in Vercel dashboard
3. **Deploy** automatically on push

### Environment Variables for Production

```env
# Application Configuration
APP_BASE_URL=http://localhost:3000

# Global Auth0 SDK configuration
NEXT_PUBLIC_AUTH0_DOMAIN=your-domain.auth0.com
AUTH0_MANAGEMENT_API_DOMAIN=your-domain.auth0.com
SESSION_ENCRYPTION_SECRET=your-secret-key-here

# Client ID and secret for the application within the context of an organization
AUTH0_CLIENT_ID=your-client-id
AUTH0_CLIENT_SECRET=your-client-secret

# Client ID and secret for the application used to allow a user to manage organizations
AUTH0_MANAGEMENT_CLIENT_ID=your-management-client-id
AUTH0_MANAGEMENT_CLIENT_SECRET=your-management-client-secret

# Roles assigned to the members of an organization
AUTH0_ADMIN_ROLE_ID=your-admin-role-id
AUTH0_MEMBER_ROLE_ID=your-member-role-id

# The default connection ID users will use to create an account with during onboarding
DEFAULT_CONNECTION_ID=your-default-connection-id

# The namespace used to prefix custom claims
CUSTOM_CLAIMS_NAMESPACE=https://your-app.com

# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017/pdf-json-converter
MONGODB_DATABASE=pdf-json-converter

# OpenAI Configuration
OPENAI_API_KEY=your-openai-api-key

# LandingAI Configuration
LANDINGAI_API_KEY=your-landingai-api-key

# Auth0 Secret (required for session management)
AUTH0_SECRET=your-auth0-secret-key
```

## 🐛 Troubleshooting

### Common Issues

1. **"Organization ID not found"**:
   - Ensure Auth0 organizations are properly configured
   - Check organization ID in URL parameters

2. **"User not authenticated"**:
   - Verify Auth0 configuration
   - Check callback URLs

3. **PDF processing fails**:
   - Verify OpenAI API key
   - Check LandingAI API key
   - Ensure PDF file is valid

4. **Database connection issues**:
   - Verify MongoDB URI
   - Check database permissions



## 📊 API Endpoints

- `POST /api/extract` - Process PDF file
- `GET /api/extract/history` - Get extraction history
- `DELETE /api/extract/[id]` - Delete extraction
- `GET /api/auth/login` - Auth0 login
- `GET /api/auth/logout` - Auth0 logout
- `GET /api/auth/callback` - Auth0 callback

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the troubleshooting section
- Review Auth0 and MongoDB documentation

## 🔄 Updates

- **v1.0.0**: Initial release with basic PDF processing
- **v1.1.0**: Added organization management
- **v1.2.0**: Enhanced AI processing with custom schemas
- **v1.3.0**: Added extraction history and management

---

Built with ❤️ using Next.js, Auth0, and OpenAI
```

This README provides:

- **Clear project overview** and features
- **Complete setup instructions** with all required environment variables
- **Detailed project structure** explanation
- **Usage examples** and workflows
- **Security and deployment** information
- **Troubleshooting guide** for common issues
- **API documentation** and endpoints

You can customize this README further by adding your specific branding, contact information, or additional features as needed.
