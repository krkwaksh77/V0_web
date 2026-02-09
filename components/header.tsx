"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X, ShoppingBag } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="font-serif text-2xl lg:text-3xl font-bold tracking-tight text-foreground">
            MODELLE
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="#about" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              소개
            </Link>
            <Link href="#story" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              브랜드 스토리
            </Link>
            <Link href="#values" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              핵심 가치
            </Link>
            <Link href="#team" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              팀 소개
            </Link>
            <Link href="#contact" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              연락처
            </Link>
          </nav>

          {/* Right Side */}
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="hidden md:flex">
              <ShoppingBag className="h-5 w-5" />
              <span className="sr-only">장바구니</span>
            </Button>
            <Button className="hidden md:flex bg-primary text-primary-foreground hover:bg-primary/90">
              쇼핑하기
            </Button>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              <span className="sr-only">메뉴</span>
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col gap-4">
              <Link
                href="#about"
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                소개
              </Link>
              <Link
                href="#story"
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                브랜드 스토리
              </Link>
              <Link
                href="#values"
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                핵심 가치
              </Link>
              <Link
                href="#team"
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                팀 소개
              </Link>
              <Link
                href="#contact"
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                연락처
              </Link>
              <Button className="w-full mt-2 bg-primary text-primary-foreground">쇼핑하기</Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
