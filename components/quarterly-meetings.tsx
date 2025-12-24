import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar, TrendingUp, Sparkles, RefreshCw } from "lucide-react"

const quarterlyMeetings = [
  {
    quarter: "1º Trimestre",
    month: "Março 2026",
    icon: Sparkles,
    focus: [
      "Avaliação dos primeiros 3 meses da estratégia B2C",
      "Análise de vendas e engajamento do consumidor final",
      "Feedback sobre MVP e site com numerologia",
      "Planejamento de coleção Outono com aromas terrosos",
      "Temas de introspecção e conexão espiritual",
    ],
  },
  {
    quarter: "2º Trimestre",
    month: "Junho 2026",
    icon: TrendingUp,
    focus: [
      "Revisão de performance B2C do primeiro semestre",
      "Análise de campanhas de datas comemorativas",
      "ROI de parcerias e estratégias de conversão",
      "Desenvolvimento de coleção Inverno",
      "Aromas reconfortantes e temas de aconchego",
    ],
  },
  {
    quarter: "3º Trimestre",
    month: "Setembro 2026",
    icon: RefreshCw,
    focus: [
      "Preparação para alta temporada B2C de fim de ano",
      "Otimização baseada em dados do semestre",
      "Planejamento de coleção Primavera",
      "Temas de renovação e crescimento espiritual",
      "Estratégias para Natal e Ano Novo",
    ],
  },
  {
    quarter: "4º Trimestre",
    month: "Dezembro 2026",
    icon: Calendar,
    focus: [
      "Retrospectiva completa do ano B2C",
      "Celebração de conquistas e aprendizados",
      "Planejamento estratégico para 2027",
      "Definição de novas coleções anuais",
      "Evolução da marca e próximos passos",
    ],
  },
]

export function QuarterlyMeetings() {
  return (
    <section className="py-16 md:py-24 px-4 md:px-6 bg-white dark:bg-background">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-12 md:mb-16">
          <Badge className="mb-4 bg-amber-600 dark:bg-amber-700 text-white">Recorrente</Badge>
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-balance">Reuniões Trimestrais</h2>
          <p className="text-base md:text-lg text-foreground/80 max-w-3xl mx-auto leading-relaxed">
            A cada 3 meses, avaliamos resultados B2C e planejamos novas coleções para manter a marca dinâmica e
            evolutiva
          </p>
        </div>

        <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {quarterlyMeetings.map((meeting, index) => {
            const Icon = meeting.icon
            return (
              <Card
                key={index}
                className="hover:shadow-lg transition-all duration-300 border-2 border-amber-200 dark:border-amber-800 hover:border-amber-300 dark:hover:border-amber-700"
              >
                <CardHeader>
                  <div className="flex items-center gap-4 mb-3">
                    <div className="flex h-12 w-12 md:h-14 md:w-14 items-center justify-center rounded-xl bg-gradient-to-br from-amber-600 to-orange-600 text-white flex-shrink-0 shadow-md">
                      <Icon className="h-6 w-6 md:h-7 md:w-7" />
                    </div>
                    <div>
                      <CardTitle className="text-lg md:text-xl">{meeting.quarter}</CardTitle>
                      <CardDescription className="text-sm md:text-base">{meeting.month}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {meeting.focus.map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="flex h-5 w-5 md:h-6 md:w-6 items-center justify-center rounded-full bg-amber-100 dark:bg-amber-900 text-amber-700 dark:text-amber-300 text-xs font-semibold flex-shrink-0 mt-0.5">
                          {i + 1}
                        </span>
                        <span className="text-sm leading-relaxed text-foreground/90">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <Card className="mt-8 md:mt-12 bg-gradient-to-br from-amber-600 to-orange-600 text-white border-0 shadow-lg bg-[rgba(214,96,66,1)]">
          <CardContent className="p-6 md:p-8">
            <h3 className="text-xl md:text-2xl font-semibold mb-4 text-white">Estratégia Semestral Completa</h3>
            <p className="text-white/90 leading-relaxed text-sm md:text-base">
              Esta abordagem trimestral mantém a marca dinâmica, evita estagnação e capitaliza picos sazonais B2C,
              maximizando vendas em datas de alto tráfego. O calendário de datas comemorativas é revisado como documento
              vivo, garantindo que cada coleção seja relevante, atual e conectada com as necessidades emocionais e
              espirituais do público. A estratégia semestral estará completa com todos os marcos, objetivos e
              entregáveis claramente definidos.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
