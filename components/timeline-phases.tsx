import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar, Target, Users, Sparkles, TrendingUp, Zap, Settings } from "lucide-react"

const phases = [
  {
    number: "01",
    title: "Pesquisa e Planejamento",
    period: "23/12 - 06/01",
    duration: "15 dias",
    icon: Target,
    color: "from-amber-600 to-orange-600",
    subtitle: "Fundação estratégica com numerologia e calendário de datas comemorativas",
    objectives: ["Pesquisa expandida", "Mapeamento de datas", "Planejamento 6 meses"],
    team: "Equipe Taggo",
  },
  {
    number: "02",
    title: "Lançamento MVP",
    period: "23/12 - 29/12",
    duration: "7 dias",
    icon: Zap,
    color: "from-amber-700 to-orange-700",
    subtitle: "Mercado Livre configurado com automações e mensagens temáticas",
    objectives: ["MVP no ar", "Automações ativas", "Mensagens personalizadas"],
    team: "Equipe Taggo",
  },
  {
    number: "03",
    title: "Desenvolvimento Site",
    period: "23/12 - 23/02",
    duration: "2 meses",
    icon: Sparkles,
    color: "from-amber-600 to-orange-600",
    subtitle: "Site completo com ferramenta de numerologia e calendário interativo",
    objectives: ["Numerologia interativa", "Calendário dinâmico", "Design responsivo"],
    team: "Equipe Taggo",
  },
  {
    number: "04",
    title: "Produção de Conteúdo",
    period: "A partir de 07/01",
    duration: "Ongoing",
    icon: Calendar,
    color: "from-amber-700 to-orange-700",
    subtitle: "Agendamento flexível para produção de conteúdo estratégico",
    objectives: ["Vídeos e posts alinhados", "Calendário de postagens", "Liberados para marcar visitas"],
    team: "Cliente + Taggo",
  },
  {
    number: "05",
    title: "Estratégia B2C com Numerologia",
    period: "20/01 - 19/02",
    duration: "30 dias",
    icon: Users,
    color: "from-amber-600 to-orange-600",
    subtitle: "Estratégia B2C focada em produtos personalizados através da numerologia",
    objectives: [
      "Conexão emocional via numerologia",
      "Produtos personalizados por perfil",
      "Jornada do cliente individualizada",
    ],
    team: "Equipe Taggo",
  },
  {
    number: "06",
    title: "Anúncios e Monitoramento",
    period: "A partir de 25/01",
    duration: "Mensal",
    icon: TrendingUp,
    color: "from-amber-700 to-orange-700",
    subtitle: "Campanhas impulsionadas por datas comemorativas e numerologia",
    objectives: ["Campanhas segmentadas", "Monitoramento contínuo", "Otimização baseada em dados"],
    team: "Equipe Taggo",
  },
  {
    number: "07",
    title: "Temas & Datas Comemorativas",
    period: "Durante todo o projeto",
    duration: "Recorrente",
    icon: Calendar,
    color: "from-amber-600 to-orange-600",
    subtitle: "Integração de datas comemorativas com coleções temáticas",
    objectives: ["Calendário anual de datas", "Coleções sazonais", "Outros temas estratégicos"],
    team: "Cliente + Taggo",
  },
  {
    number: "08",
    title: "Manutenção e Automação",
    period: "A partir de 25/01",
    duration: "Ongoing",
    icon: Settings,
    color: "from-amber-700 to-orange-700",
    subtitle: "Automação de fluxos e expansão contínua",
    objectives: ["Fluxos automatizados", "Lembretes inteligentes", "Expansão temática"],
    team: "Equipe Taggo",
  },
]

export function TimelinePhases() {
  return (
    <section className="py-16 md:py-24 px-4 md:px-6 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 md:mb-20">
          <div className="inline-flex items-center gap-2 bg-amber-100 dark:bg-amber-950 px-4 py-2 rounded-full mb-6">
            <Sparkles className="h-4 w-4 text-amber-700 dark:text-amber-400" />
            <span className="text-sm text-amber-800 dark:text-amber-300 font-medium">Estratégia Semestral</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-balance">8 Fases da Estratégia</h2>
          <p className="text-base md:text-lg text-foreground/80 max-w-2xl mx-auto leading-relaxed">
            Timeline completa integrando numerologia, aromaterapia e datas estratégicas. Estratégia semestral estará
            pronta com todos os marcos definidos.
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-4 md:left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-amber-200 via-orange-200 to-amber-200 dark:from-amber-800 dark:via-orange-800 dark:to-amber-800 rounded-full hidden sm:block" />

          <div className="space-y-8 md:space-y-12">
            {phases.map((phase, index) => {
              const Icon = phase.icon
              return (
                <div key={index} className="relative group">
                  <div
                    className={`absolute left-4 md:left-8 top-6 -translate-x-1/2 w-4 h-4 rounded-full bg-gradient-to-br ${phase.color} border-4 border-background hidden sm:block shadow-md group-hover:scale-125 transition-all duration-300`}
                  />

                  <Card className="sm:ml-12 md:ml-20 hover:shadow-lg transition-all duration-300 border border-border/50 hover:border-amber-200 dark:hover:border-amber-800">
                    <CardHeader className="space-y-4">
                      <div className="flex items-start justify-between gap-4 flex-wrap">
                        <div className="flex items-start gap-3 md:gap-4">
                          <div
                            className={`flex h-12 w-12 md:h-14 md:w-14 items-center justify-center rounded-xl bg-gradient-to-br ${phase.color} shadow-md flex-shrink-0`}
                          >
                            <Icon className="h-6 w-6 md:h-7 md:w-7 text-white" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 md:gap-3 mb-2 flex-wrap">
                              <Badge variant="outline" className="font-mono font-semibold text-sm px-2.5 py-0.5">
                                {phase.number}
                              </Badge>
                              <Badge variant="secondary" className="text-xs font-medium">
                                {phase.duration}
                              </Badge>
                            </div>
                            <CardTitle className="text-xl md:text-2xl mb-2 text-balance">{phase.title}</CardTitle>
                            <CardDescription className="text-sm md:text-base">{phase.period}</CardDescription>
                          </div>
                        </div>
                        <Badge className="bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-200 border-amber-200 dark:border-amber-800 font-medium px-3 py-1 text-xs">
                          {phase.team}
                        </Badge>
                      </div>
                      <p className="text-sm md:text-base text-foreground/80 leading-relaxed pl-0 md:pl-[4.5rem]">
                        {phase.subtitle}
                      </p>
                    </CardHeader>
                    <CardContent className="space-y-4 pl-6 md:pl-[5.5rem]">
                      <div>
                        <h4 className="font-semibold mb-3 text-xs text-foreground/70 uppercase tracking-wider flex items-center gap-2">
                          <Target className="h-3.5 w-3.5" />
                          Objetivos Principais
                        </h4>
                        <ul className="space-y-2.5">
                          {phase.objectives.map((objective, i) => (
                            <li key={i} className="flex items-start gap-3">
                              <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-amber-600 dark:bg-amber-500 flex-shrink-0" />
                              <span className="text-sm leading-relaxed text-foreground/90">{objective}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
