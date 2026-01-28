import { Badge } from "@/components/ui/badge"

interface Achievement {
  title: string
  date: string
  description: string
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
    <section className="relative z-10 min-h-screen py-20 px-4 sm:px-6 lg:px-8 bg-background/95 backdrop-blur-sm">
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
