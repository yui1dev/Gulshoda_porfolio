export function AboutSection() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Section Label */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-px bg-primary"></div>
                <span className="text-sm font-mono text-primary uppercase tracking-wider">About</span>
              </div>
              <h2 className="text-3xl font-bold text-foreground">Get to know me</h2>
            </div>
          </div>

          {/* Content */}
          <div className="lg:col-span-2 space-y-6">
            <p className="text-lg text-muted-foreground leading-relaxed">
              I'm a passionate <span className="text-foreground font-medium">Frontend Developer</span> dedicated to
              creating beautiful, user-friendly, and accessible web experiences. My journey in web development started
              with curiosity about how websites work, and it has evolved into a deep love for crafting pixel-perfect
              interfaces.
            </p>

            <p className="text-lg text-muted-foreground leading-relaxed">
              I specialize in building responsive web applications using modern technologies like
              <span className="text-primary font-medium"> React</span>,
              <span className="text-primary font-medium"> Next.js</span>, and
              <span className="text-primary font-medium"> TypeScript</span>. I believe in writing clean, maintainable
              code and following best practices to deliver high-quality products.
            </p>

            <p className="text-lg text-muted-foreground leading-relaxed">
              When I'm not coding, you can find me exploring new web technologies, contributing to open-source projects,
              or sharing knowledge with the developer community. I'm always eager to learn and grow as a developer.
            </p>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 pt-8">
              <div className="p-4 rounded-lg bg-card border border-border">
                <div className="text-3xl font-bold text-primary">2+</div>
                <div className="text-sm text-muted-foreground">Years Experience</div>
              </div>
              <div className="p-4 rounded-lg bg-card border border-border">
                <div className="text-3xl font-bold text-primary">15+</div>
                <div className="text-sm text-muted-foreground">Projects Completed</div>
              </div>
              <div className="p-4 rounded-lg bg-card border border-border">
                <div className="text-3xl font-bold text-primary">10+</div>
                <div className="text-sm text-muted-foreground">Happy Clients</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
