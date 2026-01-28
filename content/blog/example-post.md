---
title: "Getting Started with Next.js and TypeScript"
date: "2026-01-28"
excerpt: "Learn how to build modern web applications with Next.js 16 and TypeScript for type-safe, performant development."
author: "Your Name"
tags: ["nextjs", "typescript", "react"]
---

# Getting Started with Next.js and TypeScript

This is an example blog post demonstrating the markdown format.

## Why Next.js?

Next.js provides an excellent developer experience with features like:

- Server-side rendering
- Static site generation
- API routes
- File-based routing

## TypeScript Integration

TypeScript adds type safety to your React components and helps catch errors early.

```typescript
interface Props {
  title: string;
  content: string;
}

const BlogPost: React.FC<Props> = ({ title, content }) => {
  return (
    <article>
      <h1>{title}</h1>
      <div>{content}</div>
    </article>
  );
};
```

## Conclusion

Building with Next.js and TypeScript creates robust, maintainable applications.
