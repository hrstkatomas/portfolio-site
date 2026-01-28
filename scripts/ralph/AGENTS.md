# Ralph Agent Instructions

## Overview

Ralph is an autonomous AI agent loop that runs claude code repeatedly until all PRD items are complete. Each iteration is a fresh claude code instance with clean context.

## Commands

```bash
# Run Ralph (from your project that has prd.json)
./ralph.sh [max_iterations]
```

## Key Files

- `ralph.sh` - The bash loop that spawns fresh claude code instances
- `prompt.md` - Instructions given to each Amp instance
- `prd.json.example` - Example PRD format

## Patterns

- Each iteration spawns a fresh claude code instance with clean context
- Memory persists via git history, `progress.txt`, and `prd.json`
- Stories should be small enough to complete in one context window
- Always update AGENTS.md with discovered patterns for future iterations

## Critical Constraints

### DO NOT Run Persistent Server Processes

- **NEVER** run `npm run dev`, `npm run start`, or any long-running server commands
- These commands block the Ralph loop and prevent progression to next tasks
- Development servers are persistent processes that will halt autonomous workflow
- Use `npm run build` for verification instead - it completes and exits
- Manual browser testing should be done outside the Ralph loop after all stories complete

## Discovered Patterns (US-002)

### Hero Section Best Practices

- Use `min-h-screen` to ensure full viewport height for hero sections
- Apply `scroll-smooth` class to `<html>` for smooth scroll behavior
- Use `backdrop-blur-sm` with `bg-background/80` for semi-transparent glass effect
- Layer with `relative z-10` for content and prepare for 3D background at `z-0`
- Use `animate-bounce` for scroll indicators to draw attention

### Component Structure

- Keep hero sections client-side (`"use client"`) for interactivity
- Use semantic HTML with proper ARIA labels for accessibility
- Responsive typography: use `text-5xl sm:text-6xl md:text-7xl` pattern for scaling

### Next.js Typography

- Import Google Fonts from `next/font/google` for optimal loading
- Apply font className to `<body>` tag in layout for consistent typography
- Inter font works well for modern developer portfolios

## Discovered Patterns (US-004)

### Lazy Loading 3D Scenes

- Use `next/dynamic` with `{ ssr: false }` to prevent server-side rendering of 3D components
- Implement `useState` + `useEffect` pattern to delay 3D loading until after component mount
- This ensures hero content is visible immediately while 3D scene loads progressively
- Page component must be client-side (`"use client"`) when using hooks for lazy loading

### 3D Background Positioning

- Use `fixed inset-0 z-0` for full-viewport 3D background that stays in place on scroll
- Apply `z-10` to content sections (hero, CV, etc.) to layer them above 3D background
- Add `relative` class to parent container when layering sections
- Fixed positioning keeps 3D scene visible behind scrolling content

### Dynamic Imports Pattern

```tsx
const ThreeBackground = dynamic(
  () => import('@/components/three-background').then(mod => ({ default: mod.ThreeBackground })),
  { ssr: false }
);
```

- Named export requires `.then(mod => ({ default: mod.ComponentName }))` transform
- `{ ssr: false }` prevents hydration issues with browser-only APIs (WebGL)
- Component loads only on client, reducing initial bundle size

## Discovered Patterns (US-005)

### 3D Model Setup

- Use `useRef<THREE.Mesh>(null)` for accessing mesh instances in React Three Fiber
- Import `* as THREE` from 'three' for TypeScript types like `THREE.Mesh`
- Position models at origin `[0, 0, 0]` (default) for center placement
- Set camera at `[0, 0, 5]` with `fov: 75` for good perspective view

### Lighting Best Practices

- Use `ambientLight` with `intensity={0.5}` for base illumination
- Add `directionalLight` at `position={[10, 10, 5]}` with `intensity={1}` for depth
- This combination creates good visibility and shadow definition
- Standard material (`meshStandardMaterial`) responds well to both light types

### Animation with useFrame

- `useFrame((state, delta) => {})` provides smooth animation loop
- Use `delta` (time since last frame) for consistent rotation speed across devices
- Multiply rotation by small values (0.2-0.3) for subtle, pleasant movement
- Always check ref exists before modifying: `if (meshRef.current) { ... }`

### Material Properties

- `metalness={0.3}` and `roughness={0.4}` create professional, realistic materials
- Use hex colors like `#6366f1` (indigo) for modern, professional appearance
- Avoid overly bright colors like "hotpink" for production 3D scenes

## Discovered Patterns (US-006)

### Mouse-Reactive Camera Rotation

- Use separate component for camera control logic (MouseReactiveCamera)
- Access camera via `useThree()` hook from @react-three/fiber
- Track both target rotation (from mouse) and current rotation (interpolated)
- Use `useRef` for rotation values to avoid re-renders

### Mouse Position Normalization

- Normalize mouse coordinates to -1 to 1 range for consistent rotation
- Formula: `(event.clientX / window.innerWidth) * 2 - 1`
- Invert Y-axis with negative sign for natural camera movement
- Multiply by small factor (0.3) for subtle, non-distracting effect

### Smooth Interpolation (Lerp)

- Use lerp factor of 0.1 for smooth, natural camera movement
- Formula: `current += (target - current) * lerpFactor`
- Apply in `useFrame` hook for every animation frame
- Lower lerp factor = smoother/slower, higher = more responsive/snappier

### Touch Device Support

- Add `touchmove` event listener alongside `mousemove`
- Use `event.touches[0]` to get primary touch point
- Apply same normalization logic as mouse input
- Use `{ passive: true }` option for better scroll performance
- Clean up both event listeners in useEffect return function

### Camera Rotation vs Model Rotation

- Rotating camera creates parallax effect (looking around the scene)
- Rotating model would spin the object itself
- Camera rotation is better for mouse-reactive backgrounds as it feels more natural
- Apply rotation directly to `camera.rotation.x` and `camera.rotation.y`

## Discovered Patterns (US-007)

### CV Section Layout

- Use `relative z-10` to layer content above 3D background
- Apply `bg-background/95` with `backdrop-blur-sm` for semi-transparent background
- Use `max-w-4xl mx-auto` for centered content container with readable width
- Add responsive padding: `py-20 px-4 sm:px-6 lg:px-8`

### Timeline-Style Achievements

- Use `border-l-2 border-primary` for left border timeline effect
- Add `pl-6` padding to offset content from timeline border
- Use `space-y-8` for consistent vertical spacing between achievements
- Flex layout with `sm:flex-row sm:justify-between` for responsive date placement
- Apply `last:pb-0` to remove padding from last item

### Skills Display with Badges

- Use ShadcnUI Badge component for skill tags
- Install with `npx shadcn@latest add badge --yes`
- Group skills by category with clear headings
- Use `flex flex-wrap gap-2` for responsive badge layout
- Apply `variant="secondary"` for subtle, professional appearance

### Responsive Typography

- Scale headings with breakpoints: `text-4xl sm:text-5xl` for main heading
- Use `text-2xl sm:text-3xl` for section subheadings
- Apply `text-muted-foreground` for secondary text like dates and descriptions
- Use `leading-relaxed` for readable paragraph text

## Discovered Patterns (US-008)

### External Links with Hover Effects

- Use anchor tags with `target="_blank"` for external links
- Always include `rel="noopener noreferrer"` for security and performance
- Wrap links in `block` with `group` class for coordinated hover effects
- Use `group-hover:` prefix to change multiple elements on hover

### Interactive Link Cards

- Create card-like links with `border border-border` and `rounded-lg`
- Apply `hover:border-primary` for visual feedback on hover
- Use `transition-colors duration-200` for smooth transitions
- Add `p-4` padding for comfortable touch targets

### Icon Integration with lucide-react

- Import icons from `lucide-react` (e.g., `ExternalLink`)
- Position icons with flex layout: `flex items-start justify-between`
- Use `flex-shrink-0` on icons to prevent compression
- Apply `group-hover:text-primary` to icons for coordinated color changes
- Size icons consistently with `w-5 h-5` for visual balance

## Discovered Patterns (US-009)

### Blog Data Structure

- Create TypeScript interfaces in dedicated `lib/blog.ts` file for reusability
- Define `BlogPost` interface with required fields: title, slug, date, excerpt, content
- Add optional fields (author, tags) for extensibility
- Separate `BlogPostMetadata` interface for listing pages to optimize data loading

### Content Directory Structure

- Store blog posts in `content/blog/` directory at project root
- Support both `.md` and `.mdx` file extensions for flexibility
- Use YAML frontmatter between `---` delimiters for metadata
- Keep content separate from source code for easier management

### Type-Safe Content Loading

- Use `gray-matter` package for parsing markdown frontmatter
- Create utility functions in `lib/get-blog-posts.ts`:
  - `getAllPostSlugs()`: Read filesystem for available posts
  - `getPostBySlug(slug)`: Load single post with validation
  - `getAllPosts()`: Load and sort all posts by date
  - `getPostMetadata()`: Extract metadata only (no full content)
- Use Node.js `fs` and `path` modules for filesystem access (server-side only)
- Validate required frontmatter fields and throw descriptive errors

### Filesystem Best Practices

- Use `process.cwd()` to get project root in Next.js (not `__dirname`)
- Check file existence with `fs.existsSync()` before reading
- Try both `.md` and `.mdx` extensions when loading posts
- Return `null` for missing posts rather than throwing
- Log errors with `console.error()` for debugging

### Type Guards and Filtering

- Use type predicate filters to maintain correct TypeScript types
- Pattern: `.filter((post): post is BlogPost => post !== null)`
- This narrows Array<BlogPost | null> to Array<BlogPost>

### Date Sorting

- Store dates as strings in "YYYY-MM-DD" format
- Sort using `new Date(date).getTime()` for numeric comparison
- Default sort: newest first (descending order)

### Frontmatter Requirements

- Required fields: title, date, excerpt (throw if missing)
- Optional fields: author, tags (undefined if not present)
- Example frontmatter:
  ```yaml
  ---
  title: "Post Title"
  date: "2026-01-28"
  excerpt: "Brief description"
  author: "Author Name"
  tags: ["tag1", "tag2"]
  ---
  ```

## Discovered Patterns (US-010)

### Blog Listing Page Structure

- Create route at `app/blog/page.tsx` for blog listing
- Use server components by default (no "use client" needed) for better performance
- Call `getAllPostsMetadata()` directly in component (server-side data fetching)
- Responsive layout: `max-w-6xl` for wider content area (vs. `max-w-4xl` for reading)

### ShadcnUI Card Component

- Install Card component: `npx shadcn@latest add card --yes`
- Use `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent` for structured layout
- Cards provide consistent spacing and visual hierarchy out of the box
- Apply `h-full` to cards in grid to maintain equal heights

### Responsive Grid Layout

- Use `grid` with responsive columns: `md:grid-cols-2 lg:grid-cols-3`
- Apply `gap-6` for comfortable spacing between cards
- Single column on mobile by default, scales up on larger screens
- This pattern works well for blog post listings and similar content

### Interactive Link Cards

- Wrap entire Card in Link component for clickable area
- Add `group` class to Link for coordinated hover effects
- Apply `hover:shadow-lg` and `hover:border-primary` to Card for visual feedback
- Use `group-hover:text-primary` on CardTitle for coordinated color change
- Add `transition-all duration-200` for smooth hover animations

### Date Formatting

- Use `new Date(dateString).toLocaleDateString()` for readable dates
- Format options: `{ year: 'numeric', month: 'long', day: 'numeric' }`
- This creates dates like "January 28, 2026" from "2026-01-28"
- Display date in CardDescription for appropriate visual hierarchy

### Empty State Handling

- Check `posts.length === 0` for empty states
- Display friendly message: "No blog posts yet. Check back soon!"
- Use `text-center py-12` for empty state layout
- Always handle empty states to avoid broken layouts

### Tag Display with Badges

- Use Badge component from ShadcnUI for post tags
- Apply `variant="secondary"` for subtle appearance
- Use `flex flex-wrap gap-2` for responsive tag layout
- Add `text-xs` to badges for compact display
- Conditionally render: `{post.tags && post.tags.length > 0 && ...}`

### Page Header Best Practices

- Center header content with `text-center mb-12`
- Use `text-4xl sm:text-5xl` for main heading scaling
- Add descriptive subtitle with `text-xl text-muted-foreground`
- Provide context about blog content in subtitle

## Discovered Patterns (US-011)

### Dynamic Routes in Next.js

- Create dynamic routes with `[param]` folder naming: `app/blog/[slug]/page.tsx`
- Use `generateStaticParams()` to pre-render all dynamic routes at build time
- Access route parameters via `params` prop as Promise: `const { slug } = await params`
- Use `notFound()` from `next/navigation` for 404 handling when content doesn't exist

### Markdown Rendering with react-markdown

- Install packages: `react-markdown`, `rehype-highlight`, `rehype-raw`, `remark-gfm`
- Use `remarkPlugins` for markdown features (e.g., `remark-gfm` for GitHub Flavored Markdown)
- Use `rehypePlugins` for HTML transformations (e.g., `rehype-highlight` for syntax highlighting)
- Import highlight.js styles: `import 'highlight.js/styles/github-dark.css'`

### Syntax Highlighting Configuration

- `rehype-highlight` automatically detects code language from fenced code blocks
- No additional configuration needed - works with markdown code fences like ````typescript`
- Customize code block styling with `components` prop in ReactMarkdown
- Apply different styles for inline code vs code blocks

### Tailwind Typography Plugin

- Install `@tailwindcss/typography` package for prose styling
- Add to plugins array: `plugins: [require("@tailwindcss/typography")]`
- Use `prose` class on markdown content wrapper for automatic styling
- Add dark mode support: `prose-slate dark:prose-invert`
- Remove max-width constraint: `max-w-none` to fill container

### Blog Post Page Structure

- Use article semantic HTML tag for blog post content
- Create header section with title, date, author, and tags
- Add border separator: `border-b border-border pb-8` after header
- Include back navigation at top and bottom for better UX
- Apply `min-h-screen` for full viewport height

### Custom Markdown Component Styling

- Customize markdown rendering with `components` prop
- Differentiate inline code from code blocks by checking for `className`
- Inline code: `bg-muted px-1.5 py-0.5 rounded text-sm`
- Code blocks: `rounded-lg p-4 overflow-x-auto` on pre element
- This ensures consistent styling with ShadcnUI theme

### Date and Time Display

- Use semantic `<time>` element with `dateTime` attribute for accessibility
- Format date for display: `toLocaleDateString('en-US', options)`
- Display metadata with text separators using `•` character
- Apply `text-sm text-muted-foreground` for metadata styling

### Navigation Patterns

- Use `Link` component from `next/link` for internal navigation
- Add back navigation with arrow icon for clear affordance
- Include hover state: `hover:text-primary transition-colors duration-200`
- Position back link at both top and bottom of long content

### Post Metadata Display

- Display title as large heading: `text-4xl sm:text-5xl font-bold`
- Group metadata items with flex layout and separators
- Show tags as badges below metadata line
- Conditionally render optional fields (author, tags)

### Content Width and Spacing

- Use `max-w-4xl mx-auto` for optimal reading width on blog posts
- Apply consistent spacing: `px-4 sm:px-6 lg:px-8 py-12`
- Add generous margin between sections: `mb-8`, `mt-12`
- Use border separators to divide header, content, and footer areas

## Discovered Patterns (US-013)

### React.memo for Performance Optimization

- Wrap components with `React.memo()` to prevent unnecessary re-renders
- Particularly important for 3D components that run on every frame
- Always add `displayName` to memoized components for better debugging
- Pattern: `const Component = memo(() => { ... }); Component.displayName = 'Component'`

### Canvas Performance Settings

- Use `dpr={[1, 2]}` to set device pixel ratio range (prevents high DPR devices from over-rendering)
- Apply `performance={{ min: 0.5 }}` to allow frame rate degradation under load
- Set `frameloop="always"` for continuous animation (default, but explicit is clear)
- These settings ensure smooth performance across device capabilities

### Animation Loop Optimization

- `useFrame` is already optimized - using delta for frame-rate-independent animations is key
- Avoid creating new objects or functions inside useFrame callback
- Use `useRef` for values that change on every frame to prevent re-renders
- Don't access DOM or perform expensive operations in animation loop

### When Frustum Culling is Needed

- Frustum culling automatically enabled in Three.js by default
- Only needed explicitly for very complex scenes with many objects
- For simple scenes (single model, few lights), default culling is sufficient
- If implementing, use `<Bounds>` from @react-three/drei for automatic frustum culling

### Performance Checklist

1. Wrap all 3D components with React.memo
2. Add displayName to memoized components for debugging
3. Configure Canvas with dpr and performance props
4. Use useRef for animation values to avoid re-renders
5. Keep useFrame callbacks lightweight and efficient
6. Monitor FPS on target devices (aim for 60 FPS)

## Discovered Patterns (US-014)

### Metadata Configuration

- Use Next.js Metadata API for all pages (export const metadata: Metadata)
- Define title.template in root layout for consistent page titles across site
- Pattern: `title: { default: "Site Title", template: "%s | Site Title" }`
- Export generateMetadata() async function for dynamic metadata in dynamic routes
- Access route params via props: `async function generateMetadata({ params }: Props)`

### OpenGraph and Social Media Tags

- Include OpenGraph tags for better social media sharing: type, locale, url, title, description, siteName
- Add Twitter Card metadata: card, title, description
- Use summary_large_image for Twitter card type when you have images
- Set metadataBase in root layout for absolute URL generation
- OpenGraph type "article" for blog posts, "website" for other pages

### SEO Best Practices

- Add keywords array for relevant search terms (not heavily weighted by search engines but doesn't hurt)
- Include authors array with author name: `authors: [{ name: "Author Name" }]`
- Set creator field to identify content creator
- Configure robots metadata to control search engine crawling behavior
- Use googleBot specific settings for Google crawler optimization

### Robots Configuration

- Set `index: true, follow: true` to allow search engine indexing
- Configure max-video-preview, max-image-preview, max-snippet for rich results
- Use -1 value for no limit on snippet/preview length
- Create public/robots.txt file with User-agent and Sitemap directives
- Sitemap URL in robots.txt helps search engines discover your sitemap

### Dynamic Sitemap Generation

- Create app/sitemap.ts file that exports default function returning MetadataRoute.Sitemap
- Sitemap function returns array of URL objects with url, lastModified, changeFrequency, priority
- Use getAllPostSlugs() or similar to dynamically include all blog posts
- Priority values: 1.0 for homepage, 0.8 for main sections, 0.7 for content pages
- changeFrequency: 'monthly' for stable pages, 'weekly' for blog listings, 'weekly' for posts
- Next.js automatically generates /sitemap.xml route from this file

### Semantic HTML Structure

- Use semantic tags throughout: article, header, main, section, time, nav, footer
- Apply dateTime attribute to time elements for machine-readable dates
- Ensure all images have alt attributes (even if decorative, use empty alt="")
- Use heading hierarchy properly: h1 for page title, h2 for sections, etc.
- ARIA labels improve accessibility for icon-only buttons and interactive elements

### Metadata Template Usage

- Root layout title.template applies to all child pages automatically
- Child pages can override with simple string: `title: "Page Title"`
- Template %s gets replaced with child page title
- Pages without title use default from root layout
- Dynamic pages use generateMetadata for per-page customization
