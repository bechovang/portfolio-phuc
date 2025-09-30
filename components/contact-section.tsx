import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Mail, Github, Linkedin } from "lucide-react"

export function ContactSection() {
  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-3xl sm:text-4xl font-bold mb-8 text-center">Liên hệ</h2>
        <Card>
          <CardContent className="p-8 text-center space-y-6">
            <p className="text-lg text-muted-foreground">
              Mình luôn sẵn sàng cho những cơ hội mới và rất mong nhận được liên hệ từ bạn. Bạn có thể gửi email cho mình hoặc
              kết nối qua mạng xã hội.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <a href="mailto:phuchcm2006@gmail.com" className="flex items-center gap-2">
                  <Mail className="h-5 w-5" />
                  phuchcm2006@gmail.com
                </a>
              </Button>
              <div className="flex gap-3">
                <Button asChild variant="outline" size="icon">
                  <a href="https://www.linkedin.com/in/nguyen-ngoc-lphuc-926a45374/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                    <Linkedin className="h-5 w-5" />
                  </a>
                </Button>
                <Button asChild variant="outline" size="icon">
                  <a href="https://github.com/bechovang" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                    <Github className="h-5 w-5" />
                  </a>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
