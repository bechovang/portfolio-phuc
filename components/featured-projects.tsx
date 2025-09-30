"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github } from "lucide-react"
import { motion } from "framer-motion"

const featuredProjects = [
  {
    title: "Bechovang FAP Dashboard",
    description:
      "Một bộ công cụ gồm extension trình duyệt và ứng dụng web giúp sinh viên FPT tự động thu thập và trực quan hóa dữ liệu học tập từ FAP.",
    features: [
      "Thu thập dữ liệu toàn diện: Extension tự động cào điểm, lịch học, lịch thi từ FAP",
      "Trực quan hóa thông minh: Web app hiển thị dữ liệu dưới dạng biểu đồ và bảng biểu dễ hiểu",
      "Kiến trúc Monorepo hiện đại: Tối ưu hóa quy trình phát triển cho cả web app và extension",
    ],
    tech: ["Next.js 15", "React 19", "TypeScript", "Vite", "Chrome Extension API"],
    image: "/data-dashboard.png",
    liveUrl: "https://v0-web-app-logic.vercel.app/",
    githubUrl: "#",
  },
  {
    title: "Trợ lý Học tập Trắc nghiệm AI",
    description:
      'Công cụ tự động hóa mạnh mẽ sử dụng Python để "nhìn" vào màn hình, tự động chụp và nhận dạng (OCR) các câu hỏi trắc nghiệm.',
    features: [
      "Tích hợp Gemini AI để định dạng và cung cấp giải thích chi tiết",
      "Xử lý hình ảnh và OCR tự động từ Google Slides",
      "Tự động hóa quy trình ôn tập hiệu quả và nhanh chóng",
    ],
    tech: ["Python", "Gemini AI", "OCR", "PyAutoGUI", "Google Slides API"],
    image: "/ai-assistant-analyzing-quiz-questions.jpg",
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "ClassroomPro",
    description:
      "Ứng dụng web thời gian thực giúp giáo viên quản lý lớp học một cách hiệu quả, bao gồm quản lý sinh viên, gọi tên ngẫu nhiên, hệ thống tính điểm và câu đố tương tác.",
    features: [
      "Cập nhật thời gian thực với Supabase",
      "Hệ thống xác thực và phân quyền người dùng",
      "Quản lý trạng thái phức tạp và nhiều tính năng tương tác",
    ],
    tech: ["Next.js", "TypeScript", "Supabase", "Real-time", "PostgreSQL"],
    image: "/classroom-management-interface-with-student-list.jpg",
    liveUrl: "https://classroom-quiz-fpt.vercel.app",
    githubUrl: "#",
  },
  {
    title: "MathPractice (MAE Exam Web)",
    description:
      "Nền tảng luyện thi trắc nghiệm toán học với giao diện hiện đại, hỗ trợ hiển thị công thức phức tạp (MathJax) và chế độ sáng/tối.",
    features: [
      "Giao diện người dùng hiện đại với Next.js 14 và shadcn/ui",
      "Hỗ trợ công thức toán học phức tạp với MathJax",
      "Tập trung vào trải nghiệm học tập tối ưu",
    ],
    tech: ["Next.js 14", "TypeScript", "MathJax", "shadcn/ui", "Tailwind CSS"],
    image: "/math-exam-interface-with-formulas.jpg",
    liveUrl: "https://mae-exam-web.netlify.app",
    githubUrl: "#",
  },
]

export function FeaturedProjects() {
  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-3xl sm:text-4xl font-bold mb-12">Dự án nổi bật</h2>
        <div className="space-y-16">
          {featuredProjects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <Card className="overflow-hidden hover:shadow-xl transition-shadow">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="relative h-64 md:h-auto bg-muted overflow-hidden group">
                    <motion.img
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>
                  <div className="p-6 flex flex-col justify-between">
                    <div>
                      <CardHeader className="p-0 mb-4">
                        <CardTitle className="text-2xl mb-2">{project.title}</CardTitle>
                        <CardDescription className="text-base">{project.description}</CardDescription>
                      </CardHeader>
                      <CardContent className="p-0 space-y-4">
                        <ul className="space-y-2">
                          {project.features.map((feature, i) => (
                            <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                              <span className="text-primary mt-1">•</span>
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="flex flex-wrap gap-2">
                          {project.tech.map((tech) => (
                            <Badge key={tech} variant="secondary">
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </CardContent>
                    </div>
                    <div className="flex gap-3 mt-6">
                      <Button asChild variant="default" size="sm">
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                          <ExternalLink className="h-4 w-4" />
                          Live Demo
                        </a>
                      </Button>
                      <Button asChild variant="outline" size="sm">
                        <a href={project.githubUrl} className="flex items-center gap-2">
                          <Github className="h-4 w-4" />
                          Source Code
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
