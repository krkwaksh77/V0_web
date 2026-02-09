export function StorySection() {
  return (
    <section id="story" className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs uppercase tracking-widest text-accent font-medium mb-4">Our Story</p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium text-foreground text-balance">
            혁신과 전통이 만나는 곳
          </h2>
        </div>

        {/* Large Image */}
        <div className="relative aspect-[16/9] lg:aspect-[21/9] bg-secondary rounded-lg overflow-hidden mb-16">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600&q=80"
            alt="MODELLE 스토어"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-foreground/30 flex items-center justify-center">
            <p className="font-serif text-3xl md:text-4xl lg:text-5xl text-card font-medium text-center px-6 text-balance">
              &quot;우리는 패션을 통해 사람들의 삶을
              <br className="hidden md:block" />
              더욱 아름답게 만들고 싶습니다&quot;
            </p>
          </div>
        </div>

        {/* Timeline / Milestones */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          <div className="relative pl-8 border-l-2 border-border">
            <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-accent" />
            <p className="font-serif text-2xl font-medium text-foreground mb-2">2015</p>
            <h3 className="font-medium text-foreground mb-2">브랜드 설립</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              서울 성수동 작은 아틀리에에서 시작된 MODELLE. 두 명의 디자이너가 지속 가능한 패션의 꿈을 품고 첫 컬렉션을 선보였습니다.
            </p>
          </div>

          <div className="relative pl-8 border-l-2 border-border">
            <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-accent" />
            <p className="font-serif text-2xl font-medium text-foreground mb-2">2019</p>
            <h3 className="font-medium text-foreground mb-2">글로벌 확장</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              일본, 싱가포르, 홍콩에 진출하며 아시아 시장으로 확대. 온라인 플랫폼을 통해 전 세계 고객들을 만나기 시작했습니다.
            </p>
          </div>

          <div className="relative pl-8 border-l-2 border-border">
            <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-accent" />
            <p className="font-serif text-2xl font-medium text-foreground mb-2">2024</p>
            <h3 className="font-medium text-foreground mb-2">새로운 도약</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              친환경 패션 인증 획득과 함께 리사이클 컬렉션 출시. 더 나은 미래를 위한 지속 가능한 패션의 선두주자로 자리매김했습니다.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
