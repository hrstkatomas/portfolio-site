import { Badge } from "@/components/ui/badge"
import { ExternalLink } from "lucide-react"

interface Achievement {
  title: string
  date: string
  description: string
}

interface Talk {
  title: string
  date: string
  url: string
}

interface SkillCategory {
  category: string
  skills: string[]
}

export function CVSection() {
  const achievements: Achievement[] = [
    {
      title: "Senior Full-Stack Developer",
      date: "2022 - Present",
      description: "Leading development of modern web applications using Next.js, TypeScript, and React. Architecting scalable solutions and mentoring junior developers."
    },
    {
      title: "Full-Stack Developer",
      date: "2020 - 2022",
      description: "Built and maintained multiple production applications. Specialized in React, Node.js, and cloud infrastructure."
    },
    {
      title: "Frontend Developer",
      date: "2018 - 2020",
      description: "Developed responsive web interfaces and improved user experience across multiple projects. Focused on performance optimization and accessibility."
    }
  ]

  const talks: Talk[] = [
    {
      title: "Building Modern Web Apps with Next.js and TypeScript",
      date: "October 2023",
      url: "https://example.com/talks/nextjs-typescript"
    },
    {
      title: "3D Web Experiences with React Three Fiber",
      date: "June 2023",
      url: "https://example.com/talks/react-three-fiber"
    },
    {
      title: "Scaling React Applications",
      date: "March 2023",
      url: "https://example.com/talks/scaling-react"
    }
  ]

  const skillCategories: SkillCategory[] = [
    {
      category: "Frontend",
      skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Three.js"]
    },
    {
      category: "Backend",
      skills: ["Node.js", "Python", "PostgreSQL", "REST APIs", "GraphQL"]
    },
    {
      category: "Tools & DevOps",
      skills: ["Git", "Docker", "AWS", "CI/CD", "Jest"]
    }
  ]

  return (
    <section id="cv" className="relative z-10 min-h-screen py-20 px-4 sm:px-6 lg:px-8 bg-background/95 backdrop-blur-sm">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl sm:text-5xl font-bold mb-12 text-center">
          Experience & Skills
        </h2>

        {/* Achievements Section */}
        <div className="mb-16">
          <h3 className="text-2xl sm:text-3xl font-semibold mb-8">
            Professional Experience
          </h3>
          <div className="space-y-8">
            {achievements.map((achievement, index) => (
              <div
                key={index}
                className="border-l-2 border-primary pl-6 pb-6 last:pb-0"
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-2">
                  <h4 className="text-xl font-semibold">{achievement.title}</h4>
                  <span className="text-sm text-muted-foreground mt-1 sm:mt-0">
                    {achievement.date}
                  </span>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  {achievement.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Talks Section */}
        <div className="mb-16">
          <h3 className="text-2xl sm:text-3xl font-semibold mb-8">
            Talks & Presentations
          </h3>
          <div className="space-y-4">
            {talks.map((talk, index) => (
              <a
                key={index}
                href={talk.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block group p-4 rounded-lg border border-border hover:border-primary transition-colors duration-200"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <h4 className="text-lg font-semibold group-hover:text-primary transition-colors duration-200 mb-1">
                      {talk.title}
                    </h4>
                    <span className="text-sm text-muted-foreground">{talk.date}</span>
                  </div>
                  <ExternalLink className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors duration-200 flex-shrink-0" />
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Skills Section */}
        <div>
          <h3 className="text-2xl sm:text-3xl font-semibold mb-8">
            Technical Skills
          </h3>
          <div className="space-y-6">
            {skillCategories.map((category, index) => (
              <div key={index}>
                <h4 className="text-lg font-medium mb-3">{category.category}</h4>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <Badge key={skillIndex} variant="secondary">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
