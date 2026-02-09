import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 lg:py-32">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-medium tracking-tight text-foreground text-balance leading-tight">
            당신만의 스타일을
            <br />
            완성하는 공간
          </h1>
          <p className="mt-8 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            MODELLE은 일상에서 특별함을 찾는 분들을 위한 프리미엄 패션 브랜드입니다.
            지속 가능한 패션과 타임리스한 디자인으로 당신의 이야기를 완성합니다.
          </p>

          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-base">
              브랜드 스토리 보기
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" className="px-8 py-6 text-base border-foreground/20 hover:bg-foreground/5 bg-transparent">
              컬렉션 둘러보기
            </Button>
          </div>
        </div>

        {/* Decorative Links */}
        <div className="mt-20 flex flex-col md:flex-row items-center justify-between gap-8 md:gap-16">
          <div className="text-center group cursor-pointer">
            <p className="text-xs uppercase tracking-widest text-muted-foreground mb-2">우리의 이야기</p>
            <div className="flex items-center gap-2 text-accent group-hover:text-accent/80 transition-colors">
              <span className="w-8 h-8 rounded-full border border-accent flex items-center justify-center">
                <ArrowRight className="h-3 w-3" />
              </span>
            </div>
          </div>

          <div className="text-center group cursor-pointer">
            <p className="text-xs uppercase tracking-widest text-muted-foreground mb-2">최신 컬렉션</p>
            <div className="flex items-center gap-2 text-accent group-hover:text-accent/80 transition-colors">
              <span className="w-8 h-8 rounded-full border border-accent flex items-center justify-center">
                <ArrowRight className="h-3 w-3" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
