import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const monthlyPhases = [
  {
    month: "Janeiro 2026",
    phase: "Fase 1: Fundação",
    objective: "Estabelecer awareness com introdução à numerologia",
    themes: ["Ano Novo", "Verão", "Renovação energética"],
    focus: "Conteúdos educativos sobre renovação energética. Calendário focado em temas de início de ciclo.",
    color: "bg-amber-50 dark:bg-amber-950 text-amber-900 dark:text-amber-100 border-amber-200 dark:border-amber-800",
  },
  {
    month: "Fevereiro 2026",
    phase: "Fase 2: Engajamento",
    objective: "Aumentar interações com personalização B2C",
    themes: ["Carnaval", "Dia dos Namorados"],
    focus: "Conteúdos interativos e românticos. Calendário alinhado a datas comemorativas.",
    color:
      "bg-orange-50 dark:bg-orange-950 text-orange-900 dark:text-orange-100 border-orange-200 dark:border-orange-800",
  },
  {
    month: "Março 2026",
    phase: "Fase 3: Conversão",
    objective: "Impulsionar vendas B2C com temas de equilíbrio",
    themes: ["Dia da Mulher", "Início do Outono", "Equinócio"],
    focus: "Promoções temáticas e chamadas para ação sazonais. Primeira reunião trimestral.",
    color: "bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 border-stone-200 dark:border-stone-800",
    quarterly: true,
  },
  {
    month: "Abril 2026",
    phase: "Fase 4: Expansão",
    objective: "Ampliar reach B2C via parcerias",
    themes: ["Páscoa", "Dia do Consumidor", "Outono"],
    focus: "Colaborações com temas de renovação. Calendário integrando conteúdos colaborativos.",
    color: "bg-amber-50 dark:bg-amber-950 text-amber-900 dark:text-amber-100 border-amber-200 dark:border-amber-800",
  },
  {
    month: "Maio 2026",
    phase: "Fase 5: Otimização",
    objective: "Refinar estratégias B2C",
    themes: ["Dia das Mães", "Datas familiares"],
    focus: "Análise de engajamento. Calendário otimizado para datas familiares.",
    color:
      "bg-orange-50 dark:bg-orange-950 text-orange-900 dark:text-orange-100 border-orange-200 dark:border-orange-800",
  },
  {
    month: "Junho 2026",
    phase: "Fase 6: Consolidação",
    objective: "Solidificar lealdade do consumidor final",
    themes: ["Dia dos Namorados", "São João", "Inverno"],
    focus: "Programas de fidelidade temáticos. Segunda reunião trimestral para coleções de inverno.",
    color: "bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 border-stone-200 dark:border-stone-800",
    quarterly: true,
  },
]

export function MonthlyPlan() {
  return (
    <section className="py-16 md:py-24 px-4 md:px-6 bg-gradient-to-b from-muted/20 to-background">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-balance text-foreground">Plano Mensal B2C</h2>
          <p className="text-base md:text-lg text-foreground/80 max-w-3xl mx-auto leading-relaxed">
            6 fases mensais com objetivos B2C integrados à numerologia e datas comemorativas estratégicas
          </p>
        </div>
        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {monthlyPhases.map((item, index) => (
            <Card
              key={index}
              className={`border-2 bg-[rgba(255,255,255,1)] ${item.color} hover:shadow-lg transition-all duration-300 hover:scale-[1.02]`}
            >
              <CardHeader>
                <div className="flex items-start justify-between gap-3 mb-2 flex-wrap">
                  <Badge variant="outline" className="font-mono text-xs font-semibold">
                    {String(index + 1).padStart(2, "0")}
                  </Badge>
                  {item.quarterly && (
                    <Badge className="bg-amber-600 dark:bg-amber-700 text-white text-xs">Reunião Trimestral</Badge>
                  )}
                </div>
                <CardTitle className="text-lg md:text-xl font-bold">{item.month}</CardTitle>
                <CardDescription className="font-medium text-sm md:text-base">{item.phase}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-xs font-semibold text-foreground/70 uppercase tracking-wide mb-2">Objetivo</p>
                  <p className="text-sm leading-relaxed text-foreground/90">{item.objective}</p>
                </div>

                <div>
                  <p className="text-xs font-semibold text-foreground/70 uppercase tracking-wide mb-2">
                    Temas & Datas
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {item.themes.map((theme, i) => (
                      <Badge key={i} variant="secondary" className="text-xs">
                        {theme}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-foreground/10">
                  <p className="text-xs md:text-sm text-foreground/80 leading-relaxed">{item.focus}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
