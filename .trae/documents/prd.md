## 1. Product Overview
AIKYAM is a modern technology startup building intelligent digital systems. The official website aims to establish a premium, futuristic brand presence with smooth, interactive experiences.
- Target audience: Potential clients, partners, and talent seeking a sophisticated tech partner
- Key goal: Showcase AIKYAM's identity, mission, services, and capabilities with a production-grade, visually striking website

## 2. Core Features

### 2.2 Feature Module
1. **Home page**: Hero section, navigation, 10 core sections, left progress navigation, interactive elements

### 2.3 Page Details
| Page Name | Module Name | Feature description |
|-----------|-------------|---------------------|
| Home page | Hero section | Premium headline, 3D abstract object, CTAs, atmospheric background, cursor-responsive movement |
| Home page | Left Progress Nav | Fixed vertical progress line with section labels, updates on scroll |
| Home page | Sections | 10 sections (Identity, Problem, Mission, Philosophy, Services, Technologies, Promise, Contact) with varied layouts |
| Home page | Interactions | Magnetic buttons, cursor light, card hover effects, smooth scroll, animated borders |
| Home page | Contact | Contact form using React Hook Form + Zod |

## 3. Core Process
User navigates through the website, explores sections, interacts with elements, and can submit contact form.
```mermaid
flowchart LR
    A["Landing on Hero"] --> B["Scrolling through sections"]
    B --> C["Interacting with elements"]
    C --> D["Submitting Contact Form"]
```

## 4. User Interface Design
### 4.1 Design Style
- Primary colors: Deep navy, near-black blue, soft white
- Secondary colors: Muted cyan, subtle silver, restrained gold accents
- Buttons: Glassmorphism, magnetic hover effects
- Fonts: Distinctive display font + refined body font (avoiding Inter/Roboto)
- Layout: Asymmetrical, layered depth, generous whitespace
- Icons: Lucide React or custom SVG
- Visual details: Glass panels, soft shadows, fine lines, subtle gradients

### 4.2 Page Design Overview
| Page Name | Module Name | UI Elements |
|-----------|-------------|-------------|
| Home page | Hero section | Dark premium palette, 3D orb/abstract object, glass CTAs, atmospheric background |
| Home page | Sections | Split layouts, timeline-style, statement sections, refined cards |
| Home page | Motion | Purposeful animations, parallax, floating objects, smooth reveals |

### 4.3 Responsiveness
Desktop-first, responsive to laptop, tablet, mobile. On mobile: simplify 3D, reduce motion, collapse progress nav.

### 4.4 3D Scene Guidance
- Environment: Dark, atmospheric, subtle lighting
- Camera: Smooth parallax following cursor
- Composition: Abstract glass orb/intelligence core on hero right
- Performance: Lazy load, suspense fallback, mobile fallback
