const skills = [
  {
    category: "Languages",
    items: ["HTML", "CSS", "JavaScript", "TypeScript"],
  },
  {
    category: "Frameworks & Libraries",
    items: ["React", "Next.js", "Vue.js", "Tailwind CSS"],
  },
  {
    category: "Tools & Platforms",
    items: ["Git", "GitHub", "VS Code", "Figma"],
  },
  {
    category: "Other",
    items: ["Responsive Design", "REST APIs", "SEO", "Accessibility"],
  },
]

export function SkillsSection() {
  return (
    <section id="skills" className="py-24 px-6 bg-card/50">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Section Label */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-px bg-primary"></div>
                <span className="text-sm font-mono text-primary uppercase tracking-wider">Skills</span>
              </div>
              <h2 className="text-3xl font-bold text-foreground">Technologies I work with</h2>
            </div>
          </div>

          {/* Skills Grid */}
          <div className="lg:col-span-2">
            <div className="grid md:grid-cols-2 gap-8">
              {skills.map((skillGroup) => (
                <div key={skillGroup.category} className="space-y-4">
                  <h3 className="text-lg font-semibold text-foreground">{skillGroup.category}</h3>
                  <div className="flex flex-wrap gap-2">
                    {skillGroup.items.map((skill) => (
                      <span
                        key={skill}
                        className="px-4 py-2 text-sm font-mono bg-secondary text-secondary-foreground rounded-lg border border-border hover:border-primary hover:text-primary transition-colors duration-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
