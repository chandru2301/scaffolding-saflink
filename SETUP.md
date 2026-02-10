# Setup Instructions

## Quick Start

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm start
   ```

3. **Open Browser**
   Navigate to `http://localhost:4200/`

## Project Structure

```
saflinkUI/
├── src/
│   ├── app/
│   │   ├── shared/
│   │   │   └── components/
│   │   │       ├── logo/
│   │   │       │   ├── logo.component.ts
│   │   │       │   └── logo.component.scss
│   │   │       └── navbar/
│   │   │           ├── navbar.component.ts
│   │   │           └── navbar.component.scss
│   │   ├── pages/
│   │   │   └── home/
│   │   │       ├── home.component.ts
│   │   │       └── home.component.scss
│   │   ├── app.component.ts
│   │   └── app.routes.ts
│   ├── assets/
│   ├── styles.scss
│   ├── index.html
│   └── main.ts
├── angular.json
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── tsconfig.json
```

## Color Scheme

The application uses the following color palette defined in `src/styles.scss`:

- **Primary Blue**: `#1232A5`
- **Primary Orange**: `#F89100`
- **Blue Light**: `#7277BF`
- **Blue Hover**: `#1231AA`

These colors are also available as Tailwind CSS custom colors in `tailwind.config.js`.

## Components

### LogoComponent
- **Location**: `src/app/shared/components/logo/`
- **Purpose**: Reusable logo component
- **Inputs**: 
  - `logoText`: Text to display (default: 'Saflink')
  - `imageUrl`: Optional image URL
  - `altText`: Alt text for image
  - `width`, `height`, `fontSize`: Size customization

### NavbarComponent
- **Location**: `src/app/shared/components/navbar/`
- **Features**:
  - Sticky on scroll
  - Responsive mobile menu
  - Navigation links (Home, About, Services, Projects, Contact)
  - Primary CTA button ("Get Quote")

### HomeComponent
- **Location**: `src/app/pages/home/`
- **Features**:
  - Hero section with call-to-action buttons
  - Uses NavbarComponent
  - Responsive design

## Development Notes

- All components are **standalone** (no NgModules)
- Uses **Tailwind CSS** for utility classes
- **SCSS** for component-specific styles
- **TypeScript** with strict mode enabled
- Follows Angular best practices and style guide

## Next Steps

- Implement routing for navigation links
- Add additional pages (About, Services, Projects, Contact)
- Add backend integration
- Implement business logic

