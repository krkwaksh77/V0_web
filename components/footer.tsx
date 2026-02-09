import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="font-serif text-3xl font-bold tracking-tight">
              MODELLE
            </Link>
            <p className="mt-4 text-primary-foreground/70 leading-relaxed">
              당신만의 스타일을 완성하는 프리미엄 패션 브랜드. 지속 가능한 패션으로 더 나은 내일을 만듭니다.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-medium text-sm uppercase tracking-wider mb-4">Navigation</h3>
            <ul className="space-y-3">
              <li><Link href="#about" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">소개</Link></li>
              <li><Link href="#story" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">브랜드 스토리</Link></li>
              <li><Link href="#values" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">핵심 가치</Link></li>
              <li><Link href="#team" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">팀 소개</Link></li>
              <li><Link href="#contact" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">연락처</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-medium text-sm uppercase tracking-wider mb-4">Services</h3>
            <ul className="space-y-3">
              <li><Link href="#" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">여성 컬렉션</Link></li>
              <li><Link href="#" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">남성 컬렉션</Link></li>
              <li><Link href="#" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">액세서리</Link></li>
              <li><Link href="#" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">세일</Link></li>
              <li><Link href="#" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">신상품</Link></li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="font-medium text-sm uppercase tracking-wider mb-4">Follow Us</h3>
            <ul className="space-y-3">
              <li><Link href="#" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">Instagram</Link></li>
              <li><Link href="#" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">Facebook</Link></li>
              <li><Link href="#" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">YouTube</Link></li>
              <li><Link href="#" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">KakaoTalk</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-primary-foreground/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-primary-foreground/50">
            &copy; 2025 MODELLE. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-primary-foreground/50">
            <Link href="#" className="hover:text-primary-foreground transition-colors">이용약관</Link>
            <Link href="#" className="hover:text-primary-foreground transition-colors">개인정보처리방침</Link>
            <Link href="#" className="hover:text-primary-foreground transition-colors">사업자정보</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
