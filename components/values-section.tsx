import { Leaf, Heart, Sparkles, Globe } from "lucide-react"

const values = [
  {
    icon: Leaf,
    number: "01",
    title: "지속 가능성",
    description: "환경을 생각하는 소재 선택과 생산 과정을 통해 지구와 함께 성장하는 패션을 만듭니다."
  },
  {
    icon: Heart,
    number: "02",
    title: "품질 우선",
    description: "최고의 소재와 장인 정신으로 오래도록 함께할 수 있는 의류를 제작합니다."
  },
  {
    icon: Sparkles,
    number: "03",
    title: "타임리스 디자인",
    description: "트렌드를 넘어 시간이 지나도 변하지 않는 클래식한 아름다움을 추구합니다."
  },
  {
    icon: Globe,
    number: "04",
    title: "윤리적 생산",
    description: "공정한 노동 환경과 투명한 공급망을 통해 모든 과정에서 책임을 다합니다."
  }
]

export function ValuesSection() {
  return (
    <section id="values" className="py-24 lg:py-32 bg-card">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs uppercase tracking-widest text-accent font-medium mb-4">Our Values</p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium text-foreground text-balance">
            우리가 추구하는 가치
          </h2>
          <p className="mt-6 text-lg text-muted-foreground text-pretty">
            MODELLE은 단순한 패션 브랜드가 아닙니다. 더 나은 세상을 만들어가는 여정에 함께합니다.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {values.map((value) => (
            <div
              key={value.number}
              className="p-8 lg:p-10 bg-background rounded-lg border border-border hover:border-accent/30 transition-colors group"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center group-hover:bg-accent/10 transition-colors">
                  <value.icon className="h-5 w-5 text-foreground group-hover:text-accent transition-colors" />
                </div>
                <span className="font-serif text-4xl lg:text-5xl font-medium text-border group-hover:text-accent/30 transition-colors">
                  {value.number}
                </span>
              </div>
              <h3 className="font-serif text-2xl font-medium text-foreground mb-4">
                {value.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
