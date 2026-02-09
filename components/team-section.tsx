const team = [
  {
    name: "김서연",
    role: "CEO & Creative Director",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80",
    description: "10년간 글로벌 패션 하우스에서 경력을 쌓은 후 MODELLE을 설립했습니다."
  },
  {
    name: "이준호",
    role: "Head of Design",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    description: "미니멀리즘과 기능성을 결합한 현대적인 디자인을 이끌고 있습니다."
  },
  {
    name: "박민지",
    role: "Sustainability Director",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
    description: "지속 가능한 소재 개발과 윤리적 생산 프로세스를 담당하고 있습니다."
  },
  {
    name: "최현우",
    role: "Brand Experience",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
    description: "고객 경험 전략과 브랜드 커뮤니케이션을 총괄하고 있습니다."
  }
]

export function TeamSection() {
  return (
    <section id="team" className="py-24 lg:py-32 bg-card">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs uppercase tracking-widest text-accent font-medium mb-4">Our Team</p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium text-foreground text-balance">
            열정적인 팀원들
          </h2>
          <p className="mt-6 text-lg text-muted-foreground text-pretty">
            패션을 사랑하고 더 나은 세상을 꿈꾸는 사람들이 모였습니다.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member) => (
            <div key={member.name} className="group">
              <div className="relative aspect-[3/4] bg-secondary rounded-lg overflow-hidden mb-4">
                <img
                  src={member.image || "/placeholder.svg"}
                  alt={member.name}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                />
              </div>
              <h3 className="font-serif text-xl font-medium text-foreground">{member.name}</h3>
              <p className="text-sm text-accent font-medium mt-1">{member.role}</p>
              <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{member.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
