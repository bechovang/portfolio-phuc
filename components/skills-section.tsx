import { Badge } from "@/components/ui/badge"

const skillCategories = [
  {
    category: "Ngôn ngữ",
    skills: ["TypeScript", "JavaScript", "Python", "Java", "C++", "SQL"],
  },
  {
    category: "Frameworks & Libraries",
    skills: ["React", "Next.js", "Spring Boot", "Flask", "Tailwind CSS", "React Three Fiber", "Three.js"],
  },
  {
    category: "Developer Tools",
    skills: ["Git", "Docker", "Vercel", "Google Cloud", "PostgreSQL", "CI/CD"],
  },
  {
    category: "Chuyên môn khác",
    skills: [
      "AI/ML Integration",
      "Gemini AI",
      "TensorFlow.js",
      "Web Scraping",
      "Automation",
      "Competitive Programming",
    ],
  },
]

export function SkillsSection() {
  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-3xl sm:text-4xl font-bold mb-12">Kỹ năng kỹ thuật</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category) => (
            <div key={category.category} className="space-y-4">
              <h3 className="text-xl font-semibold text-primary">{category.category}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <Badge key={skill} variant="secondary" className="text-sm px-3 py-1">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
