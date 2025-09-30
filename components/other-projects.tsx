"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Github, ExternalLink } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion"
import type { MouseEvent } from "react"

const otherProjects = [
  {
    title: "IFS 3D Attractor",
    description: "Ứng dụng web tương tác để tạo và khám phá các fractal 3D bằng Hệ thống Hàm Lặp (IFS).",
    tech: ["Next.js", "React Three Fiber", "Three.js", "TypeScript"],
    liveUrl: "https://ifs-3d-attractor.netlify.app",
    githubUrl: "#",
  },
  {
    title: "Theory Practice Exam Test",
    description:
      "Nền tảng luyện thi lý thuyết CNTT toàn diện với câu hỏi tương tác, giải thích chi tiết, theo dõi tiến độ, hỗ trợ công thức toán học và chế độ thi có bấm giờ.",
    tech: ["Next.js 15", "React 19", "TypeScript", "MathJax", "Framer Motion", "shadcn/ui"],
    liveUrl: "https://theory-practice-exam-test.netlify.app",
    githubUrl: "#",
  },
  {
    title: "Clone Anki",
    description: "Phiên bản web của ứng dụng flashcard nổi tiếng Anki với thuật toán lặp lại ngắt quãng (SM-2).",
    tech: ["Vite", "React", "TypeScript", "Spaced Repetition"],
    githubUrl: "#",
  },
  {
    title: "ICPC AI Agent System",
    description: "Hệ thống multi-agent tự trị để hỗ trợ giải các bài toán lập trình thi đấu.",
    tech: ["Python", "OpenRouter API", "Ollama", "C++", "LLM"],
    githubUrl: "#",
  },
  {
    title: "EHOU Automation Suite",
    description: "Bộ công cụ dòng lệnh Python tự động hóa các tác vụ trên hệ thống E-learning của EHOU.",
    tech: ["Python", "Selenium", "Web Scraping", "CLI"],
    githubUrl: "#",
  },
  {
    title: "Automated PRF PE Grader",
    description: "Công cụ chấm bài lập trình C tự động bằng Python với khả năng thực thi và so sánh output.",
    tech: ["Python", "Subprocess", "Testing", "Automation"],
    githubUrl: "#",
  },
  {
    title: "Macro Crawl & PDF Generator",
    description: "Công cụ tự động hóa chụp màn hình và ghép thành file PDF để tiện in ấn và ôn tập.",
    tech: ["Python", "PyAutoGUI", "PDF Generation", "PIL"],
    githubUrl: "#",
  },
  {
    title: "PowerPoint to PDF Converter",
    description: "Script PowerShell tự động chuyển đổi hàng loạt file PowerPoint sang PDF.",
    tech: ["PowerShell", "COM Automation", "Batch Processing"],
    githubUrl: "#",
  },
  {
    title: "YouTube Audio Downloader",
    description: "Ứng dụng đa nền tảng Python tải về âm thanh chất lượng gốc từ video YouTube.",
    tech: ["Python", "yt-dlp", "Tkinter", "CLI"],
    githubUrl: "#",
  },
]

function ProjectCard3D({ project, index }: { project: (typeof otherProjects)[0]; index: number }) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const mouseXSpring = useSpring(x)
  const mouseYSpring = useSpring(y)

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7.5deg", "-7.5deg"])
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-7.5deg", "7.5deg"])

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const width = rect.width
    const height = rect.height
    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top
    const xPct = mouseX / width - 0.5
    const yPct = mouseY / height - 0.5
    x.set(xPct)
    y.set(yPct)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className="h-full"
    >
      <Card className="h-full flex flex-col transition-shadow hover:shadow-xl">
        <CardHeader>
          <CardTitle className="text-xl">{project.title}</CardTitle>
          <CardDescription>{project.description}</CardDescription>
        </CardHeader>
        <CardContent className="flex-1 flex flex-col justify-between">
          <div className="flex flex-wrap gap-2 mb-4">
            {project.tech.map((tech) => (
              <Badge key={tech} variant="outline" className="text-xs">
                {tech}
              </Badge>
            ))}
          </div>
          <div className="flex gap-2">
            {project.liveUrl && (
              <Button asChild variant="default" size="sm" className="flex-1">
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                  <ExternalLink className="h-4 w-4" />
                  Live Demo
                </a>
              </Button>
            )}
            <Button asChild variant="ghost" size="sm" className={project.liveUrl ? "flex-1" : "w-full"}>
              <a href={project.githubUrl} className="flex items-center gap-2">
                <Github className="h-4 w-4" />
                GitHub
              </a>
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

export function OtherProjects() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-3xl sm:text-4xl font-bold mb-12">Các dự án khác</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {otherProjects.map((project, index) => (
            <ProjectCard3D key={index} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
