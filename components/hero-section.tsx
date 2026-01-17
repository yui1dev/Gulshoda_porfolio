"use client"

import { ArrowDown, Github, Linkedin, Mail } from "lucide-react"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="min-h-screen flex flex-col justify-center px-6 pt-20">
      <div className="max-w-6xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <div className="space-y-6 animate-in fade-in slide-in-from-left-4 duration-700">
            <div className="space-y-2">
              <p className="text-primary font-mono text-sm tracking-wider">Hello, I'm</p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
                Qo'ldasheva Gulshoda
              </h1>
              <h2 className="text-xl md:text-2xl text-primary font-medium">Frontend Developer</h2>
            </div>

            <p className="text-muted-foreground text-lg max-w-xl leading-relaxed">
              I build accessible, pixel-perfect digital experiences for the web. Passionate about crafting beautiful
              interfaces with clean, efficient code.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-4 pt-4">
              <Link
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                aria-label="GitHub"
              >
                <Github size={20} />
              </Link>
              <Link
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </Link>
              <Link
                href="mailto:gulshoda@example.com"
                className="p-3 rounded-lg bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                aria-label="Email"
              >
                <Mail size={20} />
              </Link>
            </div>
          </div>

          {/* Right Column - Decorative */}
          <div className="hidden lg:flex items-center justify-center animate-in fade-in slide-in-from-right-4 duration-700 delay-200">
            <div className="relative">
              <div className="w-72 h-72 rounded-full bg-primary/10 flex items-center justify-center">
                <div className="w-56 h-56 rounded-full bg-primary/20 flex items-center justify-center">
                  <div className="text-6xl font-bold text-primary">GQ</div>
                </div>
              </div>
              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 px-4 py-2 bg-card rounded-lg border border-border shadow-lg animate-bounce-slow">
                <span className="text-sm font-mono text-primary">{"<React />"}</span>
              </div>
              <div className="absolute -bottom-4 -left-4 px-4 py-2 bg-card rounded-lg border border-border shadow-lg animate-bounce-slow delay-500">
                <span className="text-sm font-mono text-primary">{"CSS"}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="flex justify-center mt-16 animate-bounce">
          <Link href="#about" aria-label="Scroll to about section">
            <ArrowDown className="text-muted-foreground" size={24} />
          </Link>
        </div>
      </div>
    </section>
  )
}
