export function AboutSection() {
  return (
    <section id="about" className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="relative aspect-[4/5] bg-secondary rounded-lg overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80"
              alt="패션 스튜디오"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Content */}
          <div>
            <p className="text-xs uppercase tracking-widest text-accent font-medium mb-4">About Us</p>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium text-foreground mb-8 text-balance">
              패션으로 표현하는
              <br />
              당신의 이야기
            </h2>
            <div className="space-y-6 text-muted-foreground leading-relaxed">
              <p>
                2015년 서울에서 시작된 MODELLE은 &apos;모든 사람은 자신만의 스타일을 가질 자격이 있다&apos;는
                철학으로 탄생했습니다. 우리는 단순히 옷을 판매하는 것이 아니라, 고객 한 분 한 분의
                개성과 이야기를 담을 수 있는 패션을 제안합니다.
              </p>
              <p>
                지속 가능한 소재와 윤리적인 생산 과정을 통해 환경과 사람을 모두 생각하는 패션을
                만들어갑니다. 트렌드를 넘어 오래도록 사랑받을 수 있는 타임리스한 디자인을 추구합니다.
              </p>
            </div>

            {/* Stats */}
            <div className="mt-12 grid grid-cols-3 gap-8">
              <div>
                <p className="font-serif text-4xl lg:text-5xl font-medium text-foreground">10+</p>
                <p className="text-sm text-muted-foreground mt-2">Years of Experience</p>
              </div>
              <div>
                <p className="font-serif text-4xl lg:text-5xl font-medium text-foreground">50K+</p>
                <p className="text-sm text-muted-foreground mt-2">Happy Customers</p>
              </div>
              <div>
                <p className="font-serif text-4xl lg:text-5xl font-medium text-foreground">12</p>
                <p className="text-sm text-muted-foreground mt-2">Store Locations</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
