// Revisão teórica. Os IDs de references correspondem a bibliografia.json.
window.THEORY_V3_C = {
  "21": {
    "intro": "Probabilidade exige definir o experimento e a informação disponível. Trocar a condição, retirar elementos sem reposição ou inverter a ordem dos eventos pode mudar o cálculo.",
    "tip": "Declare o espaço, escreva o evento, verifique se há condição e escolha entre contagem, complemento ou regra do produto.",
    "references": [
      "discrete-sbm",
      "probability-open"
    ],
    "sections": [
      {
        "title": "Espaço amostral e regras de cálculo",
        "text": "O espaço amostral $\\Omega$ reúne os resultados possíveis e um evento é um subconjunto de $\\Omega$. Num espaço finito com resultados igualmente prováveis, divida a quantidade de resultados do evento pela quantidade total. Se a equiprobabilidade falhar, some os pesos dos resultados que compõem o evento. A probabilidade do complemento é $P(A^c)=1-P(A)$. Para a união, subtraia a interseção da soma, pois cada resultado comum entra duas vezes."
      },
      {
        "title": "Condicional, independência e disjunção",
        "text": "Se $P(B)>0$, saber que $B$ ocorreu restringe o universo a $B$. A proporção que também pertence a $A$ é $\\frac{P(A\\cap B)}{P(B)}$. Multiplicar os dois lados por $P(B)$ dá a regra do produto. Com independência, $P(A\\cap B)=P(A)P(B)$, o que equivale a $P(A\\mid B)=P(A)$ quando $P(B)>0$. Eventos disjuntos de probabilidades positivas jamais são independentes, porque a interseção vazia tem probabilidade zero e o produto é positivo."
      },
      {
        "title": "Exemplo resolvido: pelo menos uma ocorrência sem reposição",
        "text": "Uma urna tem quatro fichas verdes e seis amarelas. Retire duas fichas sem reposição. Calcule a chance de pelo menos uma verde pelo complemento. Para obter duas amarelas, a primeira escolha tem probabilidade $\\frac6{10}$ e a segunda, condicionada à primeira, $\\frac59$. O produto é $\\frac13$. Portanto a chance procurada é $1-\\frac13=\\frac23$. Usar $\\frac6{10}$ nas duas retiradas corresponderia a outra experiência."
      },
      {
        "title": "Exemplo resolvido: mudar a condição muda o denominador",
        "text": "Em um grupo de $40$ docentes, $16$ ensinam de manhã, $18$ usam transporte coletivo e $9$ fazem ambas as coisas. Condicionando pela manhã, a probabilidade de usar transporte coletivo é $\\frac9{16}$. Entre usuários de transporte coletivo, a probabilidade de trabalhar de manhã é $\\frac9{18}$. As duas contas têm numerador igual e universos de referência diferentes."
      },
      {
        "title": "Probabilidade total e teorema de Bayes",
        "text": "Quando um resultado pode surgir de grupos disjuntos que cobrem o universo, some a probabilidade de cada caminho. Em uma escola, $60\\%$ dos alunos são do turno da manhã e $40\\%$, da tarde. Entre os da manhã, $10\\%$ participam de um clube. Entre os da tarde, participam $25\\%$. Os caminhos “manhã e clube” e “tarde e clube” têm probabilidades $0{,}60\\cdot0{,}10=0{,}06$ e $0{,}40\\cdot0{,}25=0{,}10$. A probabilidade total de participação é $0{,}06+0{,}10=0{,}16$.\nSe o aluno sorteado já é conhecido como participante, o novo denominador é $0{,}16$. A chance de ser do turno da tarde é $\\displaystyle P(\\text{tarde}\\mid\\text{clube})=\\frac{0{,}10}{0{,}16}=62{,}5\\%$. O teorema de Bayes usa a probabilidade conjunta no numerador e a total do evento observado no denominador. A taxa de participação entre alunos da tarde, $25\\%$, responde à condicional na outra direção."
      },
      {
        "title": "Ensaios independentes e contagem binomial",
        "text": "Em $n$ tentativas independentes com probabilidade constante $p$, uma ordem específica com $k$ sucessos tem probabilidade $p^k(1-p)^{n-k}$. Selecionar as $k$ posições dos sucessos multiplica por $\\binom nk$. Em cinco tentativas com $p=0{,}2$, a chance de exatamente duas ocorrências é $\\binom52(0{,}2)^2(0{,}8)^3=0{,}2048$.\nA chance de ao menos uma ocorrência é $1$ menos a chance de nenhuma. Nesse exemplo, $1-(0{,}8)^5=0{,}67232$. Se parte das tentativas modificar a chance das próximas, reavalie o produto antes de usar a fórmula binomial."
      },
      {
        "title": "Erros frequentes e síntese",
        "text": "Confira se cada resultado usado na contagem tem o mesmo peso. A informação “dado B” muda o universo. Na árvore sem reposição, o segundo denominador acompanha a primeira retirada.\nDeclare o espaço, escreva o evento, verifique se há condição e escolha entre contagem, complemento ou regra do produto."
      },
      {
        "title": "Referências para aprofundar",
        "text": "MORGADO, Augusto César; CARVALHO, Paulo Cezar Pinto. Matemática Discreta. 3. ed. SBM, 2022. Coleção PROFMAT. ISBN 978-85-8337-178-6. Ficha, sumário ou prefácio público consultado. Progressões, matemática financeira, combinatória e probabilidade no sumário editorial.\nOPENSTAX. Introductory Statistics 2e. Síntese do capítulo 3: Probability Topics. Texto ou seção pública consultada. Espaço amostral, eventos, condicional, independência e exclusão mútua."
      }
    ]
  },
  "22": {
    "intro": "Proporções, percentuais e juros simples dependem de uma base bem definida. Identifique a grandeza que permanece fixa e traduza cada taxa para a unidade de tempo usada.",
    "tip": "Para comparar valores, mantenha explícitos capital, taxa, regime, duração e unidade de tempo.",
    "references": [
      "finance-ufcg",
      "discrete-sbm"
    ],
    "sections": [
      {
        "title": "Proporcionalidade e a base percentual",
        "text": "Em proporcionalidade direta, $y=kx$ mantém constante o quociente entre $y$ e $x$ para $x\\ne0$. Na inversa, $y=\\frac{k}{x}$ mantém constante o produto. Se $y=\\frac{k}{x^2}$, duplicar $x$ divide $y$ por quatro. Para descobrir o modelo, procure no enunciado a constante e confirme a unidade.\nAumentar uma quantidade em taxa $p$ multiplica por $1+p$. Reduzir pela taxa $p$ multiplica por $1-p$. Quando a segunda taxa tem como base o resultado da primeira, os fatores se multiplicam. Um aumento de $20\\%$ e uma redução de $20\\%$ resultam no fator $1{,}2\\cdot0{,}8=0{,}96$."
      },
      {
        "title": "Juro simples e contagem do tempo",
        "text": "No regime simples, o acréscimo por período sobre o capital inicial $C$ é $Ci$. Após $t$ períodos, $J=Cit$ e $M=C(1+it)$. Quando uma taxa anual é informada e o prazo é medido em dias, declare a convenção de cálculo. Em exercícios, juro comercial costuma usar ano de $360$ dias. Para juro exato, use o número de dias do ano indicado. O número de dias do prazo continua dependendo de como o enunciado define a contagem."
      },
      {
        "title": "Exemplo resolvido: duas porcentagens com totais diferentes",
        "text": "Em uma escola, $48$ de $120$ docentes participaram de uma formação. Depois, ingressam $30$ novos docentes, e $12$ deles participam. A proporção anterior era $\\frac{48}{120}=40\\%$. A atual é $\\frac{48+12}{120+30}=40\\%$. A quantidade que participou aumentou, mas a fração permaneceu igual porque o grupo que ingressou tem a mesma proporção."
      },
      {
        "title": "Exemplo resolvido: juros em dois calendários",
        "text": "Para $C=7\\,300$ reais, taxa simples de $12\\%$ ao ano e prazo de $75$ dias, usando ano comercial o juro é $7\\,300\\cdot0{,}12\\cdot\\frac{75}{360}=182{,}50$ reais. Com ano exato de $365$ dias ele é $7\\,300\\cdot0{,}12\\cdot\\frac{75}{365}=180$ reais. A taxa é idêntica; o prazo expresso como fração do ano é diferente."
      },
      {
        "title": "Proporção direta e inversa",
        "text": "Se uma equipe mantém a produtividade $r$ por pessoa e por hora, uma equipe de $m$ pessoas em $t$ horas produz $Q=rmt$. Se três pessoas preparam $90$ caixas em duas horas, cada pessoa prepara $\\displaystyle\\frac{90}{3\\cdot2}=15$ caixas por hora. Cinco pessoas em quatro horas preparam $15\\cdot5\\cdot4=300$ caixas.\nSe o volume de trabalho é fixo e a produtividade não muda, o produto $mt$ é constante. Para duplicar a quantidade de pessoas, o prazo precisa cair à metade. Se quatro pessoas terminam em nove dias, seis pessoas levarão $\\displaystyle\\frac{4\\cdot9}{6}=6$ dias. Confira se o número de horas por dia é o mesmo para ambas as equipes."
      },
      {
        "title": "Juros simples, montante e imposto",
        "text": "Se o capital é $C$ e a taxa decimal por período é $i$, a parcela de juros de um período é $Ci$. Em $n$ períodos, $J=Cin$ e $M=C+J=C(1+in)$. Em uma aplicação de $\\mathrm{R\\$}\\,2400$ a $1{,}5\\%$ ao mês por cinco meses, o rendimento bruto é $2400\\cdot0{,}015\\cdot5=180$ reais.\nCom imposto de $20\\%$ apenas sobre o rendimento, pagam-se $180\\cdot0{,}20=36$ reais. Restam $144$ reais de juros líquidos e o resgate é de $\\mathrm{R\\$}\\,2544$. Se a questão pedir a rentabilidade líquida total, compare os $144$ reais com o capital de $2400$ reais. O resultado é $6\\%$ no período inteiro."
      },
      {
        "title": "Primeira comparação com juros compostos",
        "text": "Nos compostos, o saldo cresce por um fator $1+i$ a cada período. Com $\\mathrm{R\\$}\\,1000$ a $4\\%$ ao mês por dois meses, o primeiro saldo é $\\mathrm{R\\$}\\,1040$ e o segundo é $1040\\cdot1{,}04=1081{,}60$ reais. O segundo juro é $\\mathrm{R\\$}\\,41{,}60$, pois inclui rendimentos sobre os $40$ reais do primeiro mês.\nPelo regime simples, cada mês renderia $\\mathrm{R\\$}\\,40$ e o saldo seria $\\mathrm{R\\$}\\,1080$. Descrever a base de cada parcela esclarece por que o modelo de juros compostos usa $C(1+i)^n$ e o modelo simples usa $C(1+in)$."
      },
      {
        "title": "Erros frequentes e síntese",
        "text": "Escreva a base de cada porcentagem e a unidade de cada taxa. Diferencie juro de montante. Use a convenção de dias pedida no enunciado.\nPara comparar valores, mantenha explícitos capital, taxa, regime, duração e unidade de tempo."
      },
      {
        "title": "Referências para aprofundar",
        "text": "NASCIMENTO, Sebastião Vieira do. Matemática financeira: capitalização simples. EDUFCG, 2008. ISBN 978-85-89674-31-7. Texto ou seção pública consultada. Ficha, sumário e seções públicas sobre capitalização simples, juros, descontos e equivalência de capitais.\nMORGADO, Augusto César; CARVALHO, Paulo Cezar Pinto. Matemática Discreta. 3. ed. SBM, 2022. Coleção PROFMAT. ISBN 978-85-8337-178-6. Ficha, sumário ou prefácio público consultado. Progressões, matemática financeira, combinatória e probabilidade no sumário editorial."
      }
    ]
  },
  "23": {
    "intro": "Na capitalização composta, cada período aplica o mesmo fator ao saldo acumulado. Comparar parcelas de datas diferentes exige levar todas a uma data comum, sob a mesma convenção financeira.",
    "tip": "Desenhe a linha do tempo, escolha a data focal e verifique a equivalência pela igualdade dos valores nessa data.",
    "references": [
      "finance-ufcg",
      "discrete-sbm",
      "exponential-open"
    ],
    "sections": [
      {
        "title": "Fatores compostos e taxas equivalentes",
        "text": "Se o saldo de cada período é multiplicado por $1+i$, após $n$ períodos temos $M=C(1+i)^n$, com $1+i>0$. Para obter o capital inicial, divida o montante pelo fator acumulado. Para obter o prazo em um caso de crescimento com $i>0$, aplique logaritmos: $n=\\frac{\\log\\left(\\frac{M}{C}\\right)}{\\log(1+i)}$. Uma taxa mensal $i_m$ equivale a uma taxa anual $i_a$ quando $(1+i_m)^{12}=1+i_a$."
      },
      {
        "title": "Data focal e tipos de desconto",
        "text": "Em regime composto, o valor hoje de uma parcela nominal $N$ com vencimento em $n$ períodos é $\\frac{N}{(1+i)^n}$. A equivalência de dois fluxos exige que suas somas coincidam na mesma data focal. Se a comparação for feita em outra data com a mesma taxa e o mesmo regime composto, ambos os fluxos são multiplicados pelo mesmo fator.\nNo desconto comercial simples, o desconto é proporcional ao nominal: $D_c=Ndt$ e o valor líquido é $N(1-dt)$. No desconto racional simples, o valor atual que gera $N$ sob juros simples é $\\frac{N}{1+it}$. Antes de comparar propostas, identifique o regime, a taxa e a base a que a taxa se aplica."
      },
      {
        "title": "Exemplo resolvido: valor presente de parcelas mensais",
        "text": "Compare $2\\,020$ reais à vista com parcelas de $1\\,010$ em um mês e $1\\,020{,}10$ em dois meses. A taxa de comparação é $1\\%$ ao mês. Os valores presentes das parcelas são $\\frac{1\\,010}{1{,}01}=1\\,000$ e $\\frac{1\\,020{,}10}{(1{,}01)^2}=1\\,000$ reais. O fluxo parcelado vale $2\\,000$ hoje, $20$ a menos que a opção à vista nessa taxa."
      },
      {
        "title": "Exemplo resolvido: prazo mínimo em períodos inteiros",
        "text": "Um capital de $3\\,000$ reais precisa atingir ao menos $3\\,600$ com taxa de $5\\%$ por período. Isso exige $(1{,}05)^n\\ge1{,}2$. Como o logaritmo escolhido é crescente, $n\\ge\\frac{\\ln(1{,}2)}{\\ln(1{,}05)}\\approx3{,}74$. Se a capitalização só ocorre no fim de períodos completos, o menor prazo é quatro. Três períodos dão $3\\,472{,}875$ e quatro dão cerca de $3\\,646{,}52$ reais."
      },
      {
        "title": "Taxa real e inflação",
        "text": "O rendimento nominal mede a mudança no saldo em reais. O rendimento real mede como mudou o poder de compra. Se $i$ é a taxa nominal efetiva do período e $\\pi$ é a inflação do mesmo período, o fator de rendimento real é $\\displaystyle 1+r=\\frac{1+i}{1+\\pi}$. A divisão compara a multiplicação do saldo com a dos preços.\nUma aplicação rende $9{,}2\\%$ em um ano de inflação de $4\\%$. Seu saldo foi multiplicado por $1{,}092$, e os preços, por $1{,}04$. Dividindo, $\\displaystyle\\frac{1{,}092}{1{,}04}=1{,}05$. A taxa real é $5\\%$. A diferença simples entre os percentuais dá uma aproximação, enquanto o quociente produz o resultado exato para os fatores informados."
      },
      {
        "title": "Desconto racional e regimes compostos",
        "text": "No desconto racional simples, ou por dentro, o valor nominal resulta de capitalizar o valor atual a juros simples. Portanto, $N=A(1+in)$ e $\\displaystyle A=\\frac{N}{1+in}$. Para $N=1800$, $i=5\\%$ e $n=2$, o valor atual é $\\displaystyle\\frac{1800}{1{,}10}\\approx1636{,}36$ reais. O desconto é a diferença entre o nominal e o atual.\nNo racional composto, desfaça os fatores de crescimento por $\\displaystyle A=\\frac{N}{(1+i)^n}$. No comercial composto, cada período retém a fração $1-d$, de modo que $A=N(1-d)^n$. Com $N=1210$, $n=2$ e ambas as taxas iguais a $10\\%$, o racional traz $1000$ reais ao presente e o comercial dá $1210\\cdot0{,}9^2=980{,}10$ reais. Taxas com o mesmo número podem produzir valores diferentes sob convenções distintas."
      },
      {
        "title": "Custo efetivo para quem recebe o líquido",
        "text": "Se uma pessoa recebe $L$ hoje e devolve $N$ daqui a um período, seu custo efetivo é $\\displaystyle\\frac{N-L}{L}$. Receber $\\mathrm{R\\$}\\,900$ e devolver $\\mathrm{R\\$}\\,990$ um mês depois dá custo de $\\displaystyle\\frac{90}{900}=10\\%$ ao mês.\nPara um único pagamento ao fim de $n$ períodos, iguale os fatores por $L(1+i)^n=N$. Assim, $\\displaystyle i=\\left(\\frac{N}{L}\\right)^{\\frac{1}{n}}-1$. A taxa mede o acréscimo sobre o dinheiro que esteve disponível no início. Em parcelamentos, leve cada data em conta ao estabelecer a equivalência."
      },
      {
        "title": "Erros frequentes e síntese",
        "text": "Em conversão composta, multiplique fatores de crescimento, e não a própria taxa. Evite somar parcelas antes de transportá-las a uma data comum. A taxa comercial incide sobre o nominal.\nDesenhe a linha do tempo, escolha a data focal e verifique a equivalência pela igualdade dos valores nessa data."
      },
      {
        "title": "Referências para aprofundar",
        "text": "NASCIMENTO, Sebastião Vieira do. Matemática financeira: capitalização simples. EDUFCG, 2008. ISBN 978-85-89674-31-7. Texto ou seção pública consultada. Ficha, sumário e seções públicas sobre capitalização simples, juros, descontos e equivalência de capitais.\nMORGADO, Augusto César; CARVALHO, Paulo Cezar Pinto. Matemática Discreta. 3. ed. SBM, 2022. Coleção PROFMAT. ISBN 978-85-8337-178-6. Ficha, sumário ou prefácio público consultado. Progressões, matemática financeira, combinatória e probabilidade no sumário editorial.\nOPENSTAX. Algebra and Trigonometry 2e. Síntese do capítulo 6: Exponential and Logarithmic Functions. Texto ou seção pública consultada. Funções exponenciais e logarítmicas, propriedades e resolução de equações."
      }
    ]
  },
  "24": {
    "intro": "Estatística, probabilidade e matemática financeira compartilham uma pergunta: em relação a qual grupo, base ou instante estamos calculando? Explicitar essa referência evita combinar medidas incompatíveis.",
    "tip": "Em cada fração anote o denominador de referência e, para um valor monetário, inclua sua data.",
    "references": [
      "statistics-open",
      "histogram-open",
      "probability-open",
      "finance-ufcg",
      "discrete-sbm"
    ],
    "sections": [
      {
        "title": "A referência muda o sentido do resultado",
        "text": "Na estatística, conte as observações e identifique a população. Na probabilidade condicional, o evento conhecido limita quais resultados podem ser usados. Na matemática financeira, identifique se a base é capital inicial, saldo acumulado, valor atual ou nominal. A referência deve acompanhar a conta em todas as etapas."
      },
      {
        "title": "Exemplo resolvido: pesos em um percentual combinado",
        "text": "Em uma pesquisa, $30$ de $50$ pessoas de um grupo e $40$ de $100$ de outro aderem a um plano. As taxas são $60\\%$ e $40\\%$, mas a taxa conjunta é $\\frac{70}{150}=\\frac7{15}$, aproximadamente $46{,}7\\%$. Se uma pessoa que aderiu for sorteada, a probabilidade de pertencer ao primeiro grupo é $\\frac{30}{70}=\\frac37$. A primeira taxa usa todos os entrevistados e a segunda usa apenas quem aderiu."
      },
      {
        "title": "Exemplo resolvido: compras comparadas em uma data",
        "text": "Uma escola pode pagar $980$ reais hoje ou $1\\,050$ em dois meses. Com taxa composta mensal de comparação de $3\\%$, a segunda oferta vale hoje $\\frac{1\\,050}{(1{,}03)^2}\\approx989{,}73$ reais. O pagamento imediato é menor por cerca de $9{,}73$. Uma comparação nominal ignoraria a duração de dois meses."
      },
      {
        "title": "Variabilidade e gráfico de frequências",
        "text": "O desvio padrão tem a unidade dos dados. O coeficiente de variação $\\displaystyle\\frac{\\sigma}{\\mu}$, com média positiva, compara a dispersão em relação ao centro. Para média de $40$ minutos e desvio de $6$ minutos, ele vale $15\\%$. Para média de $80$ minutos e desvio de $8$ minutos, vale $10\\%$. O segundo grupo tem maior desvio em minutos e menor dispersão relativa.\nSe a frequência acumulada passa de $34\\%$ para $74\\%$ em uma pesquisa de $150$ pessoas, os totais acumulados são $51$ e $111$. A classe contém $60$ pessoas, ou $40\\%$ da amostra. Em um gráfico de setores da mesma pesquisa, o ângulo dessa classe seria $0{,}40\\cdot360^\\circ=144^\\circ$."
      },
      {
        "title": "Condição, retirada e complemento",
        "text": "Uma caixa tem três fichas amarelas e cinco brancas. Sem reposição, obter uma de cada pode começar com qualquer cor. A soma das duas ordens é $\\displaystyle\\frac{3}{8}\\cdot\\frac{5}{7}+\\frac{5}{8}\\cdot\\frac{3}{7}=\\frac{15}{28}$. Se já se sabe que a primeira é branca, só importa a retirada seguinte e a chance de uma amarela é $\\displaystyle\\frac{3}{7}$.\nEm quatro tentativas independentes com chance $25\\%$ de sucesso em cada uma, a chance de pelo menos um sucesso por complemento é $1-(0{,}75)^4\\approx68{,}36\\%$. Se os eventos de interesse fossem mutuamente exclusivos, a chance de nenhum seria $1$ menos a soma das probabilidades. O produto dos complementos exige independência."
      },
      {
        "title": "Desconto, capitalização e data comum",
        "text": "Um título de $\\mathrm{R\\$}\\,1200$, antecipado dois meses a $3\\%$ ao mês pelo desconto comercial simples, tem desconto $1200\\cdot0{,}03\\cdot2=72$ reais. Com desconto racional simples à mesma taxa, o valor atual seria $\\displaystyle\\frac{1200}{1{,}06}\\approx1132{,}08$ reais. A base comercial é o nominal, enquanto a racional é o valor atual.\nPara igualar um pagamento atual a $\\mathrm{R\\$}\\,1102{,}50$ em dois meses com taxa composta de $5\\%$ ao mês, use $\\displaystyle\\frac{1102{,}50}{(1{,}05)^2}=1000$ reais. O fator de dois meses é $1{,}1025$ e a taxa acumulada é $10{,}25\\%$."
      },
      {
        "title": "Erros frequentes e síntese",
        "text": "Uma média de percentuais pressupõe ponderação coerente. Probabilidades e taxas de grupos diferentes precisam manter seus denominadores explícitos. Em finanças, use a mesma data.\nEm cada fração anote o denominador de referência e, para um valor monetário, inclua sua data."
      },
      {
        "title": "Referências para aprofundar",
        "text": "OPENSTAX. Introductory Statistics 2e. Síntese do capítulo 2: Descriptive Statistics. Texto ou seção pública consultada. Medidas de posição e dispersão, tabelas e tipos de gráficos.\nOPENSTAX. Introductory Statistics 2e. Seção 2.2: Histograms, Frequency Polygons, and Time Series Graphs. Texto ou seção pública consultada. Construção e leitura de histogramas, polígonos de frequência e séries temporais.\nOPENSTAX. Introductory Statistics 2e. Síntese do capítulo 3: Probability Topics. Texto ou seção pública consultada. Espaço amostral, eventos, condicional, independência e exclusão mútua.\nNASCIMENTO, Sebastião Vieira do. Matemática financeira: capitalização simples. EDUFCG, 2008. ISBN 978-85-89674-31-7. Texto ou seção pública consultada. Ficha, sumário e seções públicas sobre capitalização simples, juros, descontos e equivalência de capitais.\nMORGADO, Augusto César; CARVALHO, Paulo Cezar Pinto. Matemática Discreta. 3. ed. SBM, 2022. Coleção PROFMAT. ISBN 978-85-8337-178-6. Ficha, sumário ou prefácio público consultado. Progressões, matemática financeira, combinatória e probabilidade no sumário editorial."
      }
    ]
  },
  "25": {
    "intro": "O limite descreve valores aproximados por entradas próximas. A continuidade compara esse comportamento ao valor definido, e a derivada mede a taxa de variação instantânea.",
    "tip": "Especifique o que tende a quê, distinga valor de limite e confira cada candidato que o teste da derivada produzir.",
    "references": [
      "calculus-sbm",
      "limits-open",
      "derivatives-open",
      "newton-open"
    ],
    "sections": [
      {
        "title": "Limite e continuidade perto de um ponto",
        "text": "Em um ponto interior do domínio, o limite existe quando as aproximações pela esquerda e pela direita convergem ao mesmo valor. Em um extremo de intervalo, considere as aproximações pelo lado que pertence ao domínio. O valor no ponto pode ser diferente ou indefinido. Para continuidade em $a$, exija que $f(a)$ exista, que o limite exista e que sejam iguais. Se aparece $\\frac00$ após substituir em um limite, reduza a expressão em pontos próximos onde ela está definida, usando fatoração ou conjugado conforme a estrutura."
      },
      {
        "title": "Da secante à tangente e aos extremos",
        "text": "A inclinação entre $(a,f(a))$ e $(a+h,f(a+h))$ é $\\frac{f(a+h)-f(a)}{h}$. Se ela converge quando $h\\to0$, o limite é $f'(a)$. A reta tangente tem inclinação $f'(a)$ e passa por $(a,f(a))$.\nPara extremos absolutos em intervalo fechado, se a função é contínua, há máximo e mínimo. Examine fronteiras, pontos internos em que a derivada é zero e pontos internos onde ela não existe. A derivada nula gera candidatos: uma função pode ter derivada zero e continuar crescendo dos dois lados."
      },
      {
        "title": "Método de Newton: da tangente à próxima aproximação",
        "text": "Para aproximar uma raiz de $f$, escolha $x_0$ perto dela e trace a tangente em $(x_0,f(x_0))$. Ao impor saída zero na reta $y=f(x_0)+f'(x_0)(x-x_0)$, obtemos o próximo ponto $x_1=x_0-\\frac{f(x_0)}{f'(x_0)}$, quando $f'(x_0)\\ne0$. Repita a operação com a nova entrada enquanto fizer sentido. Cada iteração encontra o zero da tangente corrente. Um ponto inicial inadequado pode afastar as aproximações ou produzir derivada nula.\nPara $f(x)=x^2-5$ com $x_0=2$, temos $f(2)=-1$ e $f'(2)=4$. Assim $x_1=2+\\frac14=2{,}25$. O quadrado de $2{,}25$ é $5{,}0625$, mais próximo de $5$ que o quadrado de $2$. Uma iteração dá uma aproximação, cuja qualidade pode ser medida substituindo na função."
      },
      {
        "title": "Exemplo resolvido: cancelamento local e valor no ponto",
        "text": "Para $x\\ne3$, tome $g(x)=\\frac{x^2-x-6}{x-3}$. O numerador fatora como $(x-3)(x+2)$. Em uma vizinhança de $3$ com $x\\ne3$, a regra coincide com $x+2$. Logo $\\lim_{x\\to3}g(x)=5$. Para estender $g$ continuamente, atribua $g(3)=5$. O cancelamento justifica o limite e preserva a restrição da expressão original em $3$."
      },
      {
        "title": "Exemplo resolvido: extremos com verificação das bordas",
        "text": "Para $f(x)=x^3-3x$ em $[-2,\\frac32]$, a derivada é $3x^2-3$. Seus zeros são $-1$ e $1$. Compare $f(-2)=-2$, $f(-1)=2$, $f(1)=-2$ e $f\\!\\left(\\frac32\\right)=-\\frac98$. O máximo é $2$ em $-1$. O mínimo $-2$ ocorre em $-2$ e $1$, o que ilustra por que as bordas precisam entrar na avaliação."
      },
      {
        "title": "Limite trigonométrico e no infinito",
        "text": "Em radianos, $\\displaystyle\\lim_{u\\to0}\\frac{\\sin u}{u}=1$. Para $\\displaystyle\\lim_{x\\to0}\\frac{\\sin(7x)}{3x}$, escreva o quociente como $\\displaystyle\\frac{7}{3}\\cdot\\frac{\\sin(7x)}{7x}$. Quando $x$ tende a zero, $7x$ também tende a zero e a segunda fração tende a $1$. O limite é $\\displaystyle\\frac{7}{3}$. O argumento do seno e o denominador da razão de referência precisam ser a mesma expressão.\nEm $\\displaystyle\\lim_{x\\to+\\infty}\\frac{4x^2-3}{5x^2+x}$, divida por $x^2$ todos os termos. A fração fica $\\displaystyle\\frac{4-\\frac{3}{x^2}}{5+\\frac{1}{x}}$. Como as parcelas com $x$ no denominador tendem a zero, resta $\\displaystyle\\frac{4}{5}$."
      },
      {
        "title": "Continuidade e teorema do valor intermediário",
        "text": "Para continuidade em um ponto interior $c$, a função deve estar definida no ponto e os dois limites laterais devem coincidir com $f(c)$. Se $f(x)=kx+1$ para $x<2$ e $f(x)=x^2+3$ para $x\\ge2$, o limite à esquerda é $2k+1$, enquanto o valor e o limite à direita são $7$. Igualar dá $k=3$.\nPara praticar a leitura lateral, considere $g(x)=x+1$ se $x<1$, $g(1)=4$ e $g(x)=3-x$ se $x>1$. Com $x=0{,}9$ pela esquerda e $x=1{,}1$ pela direita, os resultados são ambos $1{,}9$. Pelas expressões laterais, ambos tendem a $2$ quando $x$ se aproxima de $1$. Logo, o limite existe e vale $2$. Como o valor isolado é $4$, há descontinuidade removível. Redefinir $g(1)=2$ torna a função contínua. Se o ramo da direita fosse $4-x$, o limite à direita seria $3$, e mudar apenas $g(1)$ não resolveria o salto.\nUma função contínua assume todos os valores entre as imagens dos extremos de um intervalo. Como $f(x)=x^3+x-5$ é contínua, $f(1)=-3$ e $f(2)=5$, existe uma raiz entre $1$ e $2$. Para concluir que é única, acrescente um argumento, como $f'(x)=3x^2+1>0$ em toda a reta."
      },
      {
        "title": "Regras de derivação e movimento",
        "text": "A regra da potência dá $(x^n)'=nx^{n-1}$ para $n$ inteiro positivo. Para produtos, $(uv)'=u'v+uv'$. Para quocientes, $\\displaystyle\\left(\\frac{u}{v}\\right)'=\\frac{u'v-uv'}{v^2}$ quando $v\\ne0$. Para composições, aplique a regra da cadeia. Em $g(x)=(1+2x)^4$, a derivada de fora dá $4(1+2x)^3$, multiplicada pela derivada interna $2$. Logo, $g'(x)=8(1+2x)^3$.\nAs derivadas básicas $(e^x)'=e^x$ e $\\displaystyle(\\ln x)'=\\frac{1}{x}$, para $x>0$, podem ser combinadas com as outras regras. No produto $f(x)=x^2e^x$, derive um fator por vez. Assim, $f'(x)=2xe^x+x^2e^x$. Na composição $g(x)=\\ln(1+x^2)$, a derivada do logaritmo dá o inverso do argumento e a cadeia multiplica pela derivada interna. O resultado é $\\displaystyle g'(x)=\\frac{2x}{1+x^2}$. Pelo mesmo motivo, $(e^{3x})'=3e^{3x}$.\nQuando $y$ depende de $x$, a cadeia também vale implicitamente. De $x^2+y^2=25$, deduzimos $2x+2yy'=0$, ou $\\displaystyle y'=-\\frac{x}{y}$ se $y\\ne0$. No movimento, se $s(t)=t^3+2t$ é a posição em metros, a velocidade é $s'(t)=3t^2+2$ em metros por segundo e a aceleração é $s''(t)=6t$ em metros por segundo ao quadrado."
      },
      {
        "title": "Erros frequentes e síntese",
        "text": "Limite lateral não deve ser omitido em função definida por partes. Em limite trigonométrico fundamental, o ângulo deve estar em radianos. Para extremos, verifique o domínio incluindo suas fronteiras.\nEspecifique o que tende a quê, distinga valor de limite e confira cada candidato que o teste da derivada produzir."
      },
      {
        "title": "Referências para aprofundar",
        "text": "MUNIZ NETO, Antonio Caminha. Fundamentos de Cálculo. 3. ed. SBM, 2026. Coleção PROFMAT. ISBN 978-85-8337-258-5. Ficha, sumário ou prefácio público consultado. Sumário de funções, monotonicidade, composição, inversão, sequências, limites, derivadas e integrais.\nOPENSTAX. Calculus Volume 1. Síntese do capítulo 2: Limits. Texto ou seção pública consultada. Limites laterais, propriedades e continuidade.\nOPENSTAX. Calculus Volume 1. Síntese do capítulo 4: Applications of Derivatives. Texto ou seção pública consultada. Taxas relacionadas, extremos, análise de gráficos e otimização.\nOPENSTAX. Calculus Volume 1. Seção 4.9: Newton’s Method. Texto ou seção pública consultada. Iteração de Newton, interpretação pela tangente e condições de convergência."
      }
    ]
  },
  "26": {
    "intro": "Integrar reúne pequenas contribuições ao longo de um intervalo. O Teorema Fundamental conecta essa soma à primitiva, enquanto a interpretação define quando sinais somam ou quando se devem somar módulos.",
    "tip": "Decida se está calculando uma função primitiva, uma acumulação com sinal, uma área ou um volume. Use essa decisão para montar a integral.",
    "references": [
      "calculus-sbm",
      "integral-open",
      "integral-apps-open",
      "arc-length-open"
    ],
    "sections": [
      {
        "title": "Primitiva, integral e hipóteses",
        "text": "Uma primitiva $F$ de $f$ satisfaz $F'=f$. Em um intervalo, quaisquer duas primitivas diferem por uma constante, pois a derivada da diferença é zero. Se $f$ é contínua em $[a,b]$, a função acumulada $G(x)=\\int_a^x f(t)\\,dt$ tem $G'(x)=f(x)$ no interior. Se $F$ é uma primitiva nesse intervalo, então $\\int_a^b f(x)\\,dx=F(b)-F(a)$.\nUma integral definida mede contribuição com sinal. A área entre dois gráficos num intervalo usa a integral do valor absoluto da diferença, ou a separação em trechos onde se sabe qual está acima. O volume por seções é a integral da área da seção transversal. As unidades acompanham o produto entre área ou altura e a largura infinitesimal."
      },
      {
        "title": "Comprimento de arco e a soma dos segmentos",
        "text": "Se $f'$ é contínua em $[a,b]$, aproxime o gráfico de $f$ por segmentos entre pontos consecutivos. Um segmento de largura $\\Delta x>0$ tem comprimento $\\Delta x\\sqrt{1+\\left(\\frac{\\Delta y}{\\Delta x}\\right)^2}$ por Pitágoras. À medida que a partição fica fina, a soma converge para\n\\[L=\\int_a^b\\sqrt{1+\\bigl(f'(x)\\bigr)^2}\\,dx.\\]\nPor exemplo, $f(x)=\\frac23(x+1)^{3/2}$ entre $0$ e $3$ tem $f'(x)=\\sqrt{x+1}$. A raiz da fórmula fica $\\sqrt{x+2}$. Integrando, $L=\\frac23\\bigl(5\\sqrt5-2\\sqrt2\\bigr)$. O comprimento é maior que o deslocamento horizontal de $3$ unidades, como se espera para um arco de inclinação positiva."
      },
      {
        "title": "Exemplo resolvido: uma integral nula com área positiva",
        "text": "Entre $x=-2$ e $x=2$, a reta $y=x$ e o eixo horizontal delimitam dois triângulos. A integral de $x$ no intervalo é zero pela simetria ímpar. Para a área, use $\\int_{-2}^0(-x)\\,dx+\\int_0^2x\\,dx=2+2=4$. Os dois triângulos têm base e altura iguais a $2$, confirmando o resultado."
      },
      {
        "title": "Exemplo resolvido: volume por discos",
        "text": "Gire a região $0\\le y\\le\\sqrt{x}$, $0\\le x\\le4$, em torno do eixo horizontal. Cada seção perpendicular ao eixo tem raio $\\sqrt{x}$ e área $\\pi x$. O volume é $\\pi\\int_0^4x\\,dx=8\\pi$. A altura $\\sqrt{x}$ precisa ser elevada ao quadrado para representar área do disco."
      },
      {
        "title": "Primitivas e dado inicial",
        "text": "Se $F'=f$ em um intervalo, todas as primitivas de $f$ têm a forma $F+C$. A derivada de uma constante é zero. Para $p\\ne-1$ onde a potência está definida, $\\displaystyle\\int x^p\\,dx=\\frac{x^{p+1}}{p+1}+C$, porque, ao derivar a potência, o fator $p+1$ cancela o denominador. Para o expoente $-1$, use $\\displaystyle\\int\\frac{1}{x}\\,dx=\\ln|x|+C$ em intervalos que não cruzem zero.\nSe a taxa de produção é $P'(t)=4t+3$ peças por hora e $P(0)=12$ peças, então $P(t)=2t^2+3t+C$. Substituir $t=0$ determina $C=12$. Depois de três horas há $18+9+12=39$ peças segundo o modelo."
      },
      {
        "title": "Simetria, substituição e integração por partes",
        "text": "A integral é linear e pode ser somada em subintervalos adjacentes. Em $[-a,a]$, a parcela ímpar de um integrando se cancela e a parcela par contribui duas vezes o valor de $[0,a]$. Por exemplo, $\\displaystyle\\int_{-2}^{2}(x+x^2)\\,dx=2\\int_0^2x^2\\,dx=\\frac{16}{3}$.\nNa substituição, reconheça uma composição e a derivada da expressão interna. Em $\\displaystyle\\int_0^1 2x(1+x^2)^3\\,dx$, use $u=1+x^2$, de modo que $du=2x\\,dx$. Os extremos passam de $0$ e $1$ para $1$ e $2$, então o resultado é $\\displaystyle\\int_1^2u^3\\,du=\\frac{2^4-1^4}{4}=\\frac{15}{4}$.\nDa regra do produto sai $\\displaystyle\\int u\\,dv=uv-\\int v\\,du$. Para $\\displaystyle\\int xe^x\\,dx$, escolha $u=x$ e $dv=e^x\\,dx$. Assim $du=dx$, $v=e^x$, e a primitiva é $xe^x-e^x+C$."
      },
      {
        "title": "Vazão, deslocamento e distância",
        "text": "Se um tanque já tem $40$ litros e a vazão de entrada é $q(t)=3+2t$ litros por minuto, a variação após quatro minutos é $\\displaystyle\\int_0^4(3+2t)\\,dt=12+16=28$ litros. O volume final é $40+28=68$ litros.\nSe a velocidade é $v(t)=t-2$ para $0\\le t\\le3$, o trecho de $0$ a $2$ contribui com $-2$ unidades de deslocamento e o de $2$ a $3$ com $\\displaystyle\\frac{1}{2}$. O deslocamento líquido é $\\displaystyle-\\frac{3}{2}$ e a distância é $\\displaystyle 2+\\frac{1}{2}=\\frac{5}{2}$. Os dois resultados atendem a perguntas diferentes."
      },
      {
        "title": "Volumes de revolução e integrais impróprias",
        "text": "Ao girar em torno do eixo horizontal a região entre $y=x$ e esse eixo, de $0$ a $2$, a seção em $x$ é um disco de raio $x$. Integre sua área $\\pi x^2$ para obter $\\displaystyle V=\\pi\\int_0^2x^2\\,dx=\\frac{8\\pi}{3}$ unidades cúbicas.\nPara um intervalo com extremo infinito, calcule primeiro uma integral finita. Temos $\\displaystyle\\int_2^b\\frac{1}{x^2}\\,dx=\\frac{1}{2}-\\frac{1}{b}$. Ao fazer $b\\to+\\infty$, o resultado converge para $\\displaystyle\\frac{1}{2}$. Se o limite não for finito, a integral imprópria não converge."
      },
      {
        "title": "Erros frequentes e síntese",
        "text": "A constante de integração pertence à família de primitivas e desaparece na integral definida. Particione a integral em cruzamentos para obter área geométrica. Especifique a variável e ajuste os limites numa substituição.\nDecida se está calculando uma função primitiva, uma acumulação com sinal, uma área ou um volume. Use essa decisão para montar a integral."
      },
      {
        "title": "Referências para aprofundar",
        "text": "MUNIZ NETO, Antonio Caminha. Fundamentos de Cálculo. 3. ed. SBM, 2026. Coleção PROFMAT. ISBN 978-85-8337-258-5. Ficha, sumário ou prefácio público consultado. Sumário de funções, monotonicidade, composição, inversão, sequências, limites, derivadas e integrais.\nOPENSTAX. Calculus Volume 1. Síntese do capítulo 5: Integration. Texto ou seção pública consultada. Integral definida, somas de Riemann, teorema fundamental e substituição.\nOPENSTAX. Calculus Volume 1. Síntese do capítulo 6: Applications of Integration. Texto ou seção pública consultada. Área entre curvas, volumes e outras aplicações.\nOPENSTAX. Calculus Volume 1. Seção 6.4: Arc Length of a Curve and Surface Area. Texto ou seção pública consultada. Comprimento de arco a partir de segmentos, fórmula para gráficos e hipóteses de suavidade."
      }
    ]
  },
  "27": {
    "intro": "Estudar história da matemática ajuda a entender como problemas de registro, medida e demonstração deram forma aos conceitos. Em provas, contexto e cronologia importam tanto quanto nomes.",
    "tip": "Associe o problema, o procedimento registrado e a fonte. Indique quando a cronologia ou autoria depender do tipo de registro disponível.",
    "references": [
      "history-sbm",
      "history-mactutor"
    ],
    "sections": [
      {
        "title": "Leitura histórica de uma técnica",
        "text": "Separe a prática registrada, a notação usada na época e o modo moderno de traduzi-la. Uma representação moderna pode facilitar o cálculo, mas por si só não demonstra que os autores antigos formulavam a técnica com as mesmas definições.\nCompare tradições por problemas concretos. Bases e posições resolvem como registrar quantidades. Procedimentos algébricos organizam transformações para encontrar incógnitas. Geometria dedutiva organiza demonstrações. Essas práticas circularam e foram adaptadas; uma cronologia cuidadosa distingue evidência textual, transmissão e atribuição posterior."
      },
      {
        "title": "Exemplo resolvido: interpretar uma sequência em base sessenta",
        "text": "Como exercício moderno de notação posicional, leia $2,15$ como dois dígitos de um inteiro em base $60$, com o dígito da direita nas unidades. A quantidade é $2\\cdot60+15=135$ em base dez. Se o texto indicar que o segundo dígito representa sexagésimos em vez de unidades, o valor passa a ser $2+\\frac{15}{60}=2{,}25$. Explicitar a posição esclarece o que a transcrição comunica."
      },
      {
        "title": "Exemplo resolvido: compreender uma fração unitária",
        "text": "Uma maneira moderna de escrever $\\frac{5}{6}$ como soma de frações unitárias é $\\frac12+\\frac13$. Para confirmar, use denominador comum $6$ e some $3+2$. O exercício ilustra a representação, e a identificação de um procedimento histórico específico exigiria um documento da tradição analisada."
      },
      {
        "title": "China, Índia e procedimentos de cálculo",
        "text": "A tradição chinesa de Os nove capítulos da arte matemática contém procedimentos de eliminação em arranjos de números. Uma ilustração moderna começa com $3x+2y=19$ e $x+2y=9$. Subtraindo a segunda equação da primeira, os termos em $y$ se cancelam, obtemos $2x=10$ e então $x=5$, $y=2$.\nNa tradição indiana, as regras associadas a Brahmagupta tratam quantidades positivas e negativas incluindo a linguagem de fortunas e dívidas. Representadas hoje com sinais, uma fortuna de $13$ e uma dívida de $8$ somam $13+(-8)=5$. A escrita algébrica atual é uma ferramenta para compreender o procedimento em seu contexto."
      },
      {
        "title": "Dedução grega, medida e incomensurabilidade",
        "text": "Nos Elementos de Euclides, definições, postulados e noções comuns dão o ponto de partida para demonstrações. Uma verificação em alguns desenhos ajuda a formular uma hipótese. Na demonstração dedutiva, o encadeamento explica por que a conclusão vale para todos os casos previstos nas hipóteses.\nEm um problema de medida, um procedimento pode calcular o comprimento de uma diagonal com lados conhecidos. Para um retângulo de lados $5$ e $12$, obter $\\sqrt{25+144}=13$ resolve aquele caso. Uma demonstração toma um triângulo retângulo qualquer, identifica as hipóteses sobre seus lados e justifica uma relação geral. Por exemplo, o argumento moderno por semelhança usa a altura à hipotenusa. Se os catetos são $a,b$, a hipotenusa é $c$ e suas projeções são $p,q$, a semelhança dá $a^2=cp$ e $b^2=cq$. Somando, obtemos $a^2+b^2=c(p+q)=c^2$, já que $p$ e $q$ compõem a hipotenusa.\nO procedimento numérico produz uma medida. O argumento dedutivo permite entender por que o procedimento se aplica a todo triângulo retângulo e quais hipóteses devem estar presentes para usá-lo. A ilustração por semelhança expressa esse modo de raciocinar em notação atual.\nPara a diagonal de um quadrado de lado $s$, Pitágoras dá $d^2=2s^2$, então $\\displaystyle\\frac{d}{s}=\\sqrt2$. Se $\\displaystyle \\sqrt2=\\displaystyle\\frac{p}{q}$ em forma irredutível, então $p^2=2q^2$ e $p$ é par. Substituindo $p=2m$, conclui-se que $q^2=2m^2$, logo $q$ também é par. Isso contradiz a forma irredutível e mostra que lado e diagonal não têm uma unidade comum que caiba um número inteiro de vezes em ambos.\nNos métodos de medida associados a Arquimedes, polígonos inscritos e circunscritos fornecem limites para o comprimento de uma circunferência. Refinar a construção estreita os limites. O crivo associado a Eratóstenes usa uma ideia distinta, a de riscar múltiplos compostos para identificar primos."
      },
      {
        "title": "Álgebra, comércio, logaritmos e probabilidade",
        "text": "Al-Khwarizmi sistematizou procedimentos para tipos de equações, acompanhados de justificativas geométricas. Uma ilustração de completar um quadrado é transformar $x^2+6x=16$ em $(x+3)^2=25$ ao somar $9$ a ambos os lados. A escrita simbólica deste exemplo é moderna.\nO Liber Abaci de Leonardo de Pisa, conhecido como Fibonacci, ajudou a difundir na Europa latina a numeração indo-arábica e práticas de cálculo comercial. Séculos depois, as tabelas de logaritmos associadas a Napier facilitaram multiplicações porque $\\log_a(uv)=\\log_a u+\\log_a v$, para base e argumentos válidos. Descartes e Fermat relacionaram curvas e equações. Pascal e Fermat discutiram a divisão de prêmios em jogos interrompidos, considerando os resultados futuros possíveis."
      },
      {
        "title": "Cálculo, grafos, geometrias e infinito",
        "text": "Newton e Leibniz desenvolveram métodos de cálculo ligados a problemas de movimento, tangentes e áreas. A notação de Leibniz $\\int$ remete a uma soma, enquanto o ponto em $\\dot x$ se associa à descrição do movimento em Newton. Hoje, $\\displaystyle\\frac{d}{dx}\\int_0^x2t\\,dt=2x$ ilustra a relação entre acumulação e taxa instantânea.\nNo problema das pontes de Königsberg, Euler representou regiões por vértices e pontes por arestas. Em um percurso que usa cada aresta uma vez, entradas e saídas se emparelham em cada vértice salvo, quando distintas, as extremidades. Outra mudança de perspectiva ocorre nas geometrias não euclidianas, que examinam o que se deduz ao modificar postulados. Na teoria dos conjuntos de Cantor, a bijeção $n\\mapsto2n$ mostra que os naturais positivos e os pares positivos têm a mesma cardinalidade."
      },
      {
        "title": "Erros frequentes e síntese",
        "text": "Uma tradução com símbolos atuais precisa vir identificada como tal. Ao reconhecer contribuições ao cálculo, diferencie técnicas anteriores, formulações de Newton e Leibniz e a formalização posterior dos limites.\nAssocie o problema, o procedimento registrado e a fonte. Indique quando a cronologia ou autoria depender do tipo de registro disponível."
      },
      {
        "title": "Referências para aprofundar",
        "text": "ROQUE, Tatiana M.; CARVALHO, João B. Pitombeira de. Tópicos de História da Matemática. SBM. Coleção PROFMAT. Obra identificada pela ementa institucional; texto integral não consultado. MA 31, das tradições antigas à álgebra, ao cálculo e à constituição da análise.\nO’CONNOR, John J.; ROBERTSON, Edmund F. An overview of the history of mathematics. MacTutor, University of St Andrews. Texto ou seção pública consultada. Panorama histórico e remissão a tópicos cronológicos e regionais."
      }
    ]
  },
  "28": {
    "intro": "Em Educação Matemática, a escolha da tarefa depende do que se pretende observar. A qualidade da avaliação aparece quando a evidência produzida orienta uma intervenção e pode ser confirmada em nova situação.",
    "tip": "Ligue objetivo, tarefa, evidência e intervenção. Reavalie em outro contexto para saber se o estudante pode transferir o que aprendeu.",
    "references": [
      "bncc-mec",
      "saeb-inep",
      "education-sbm",
      "evaluation-profm"
    ],
    "sections": [
      {
        "title": "Função da avaliação e evidência",
        "text": "Avaliação diagnóstica investiga o que os estudantes já sabem ou quais obstáculos têm. Avaliação formativa usa as evidências durante o ensino para ajustar estratégias, devolver informações e propor nova tentativa. Avaliação somativa sintetiza o desempenho ao final de um percurso. O mesmo instrumento pode assumir funções diferentes conforme seu propósito, seu momento e o uso pedagógico que se faz do resultado.\nUm bom instrumento explicita o objetivo e oferece espaço para a evidência necessária. Para verificar raciocínio proporcional, peça uma justificativa que permita distinguir comparação aditiva de comparação multiplicativa. Matrizes de avaliações externas descrevem o recorte e as habilidades avaliadas pelo exame. A BNCC orienta o currículo por meio de competências e habilidades mais amplas."
      },
      {
        "title": "Metodologia e recurso a serviço do raciocínio",
        "text": "Na resolução de problemas, intercale exploração, formulação de estratégia, justificativa e verificação. Na modelagem, declare o que o modelo simplifica e compare suas previsões com o que ocorre numa situação concreta. Uma tabela, planilha ou gráfico dinâmico é adequado quando torna observável uma relação relevante. Varie um parâmetro por vez para analisar seu efeito antes de pedir uma argumentação geral."
      },
      {
        "title": "Exemplo resolvido: diagnosticar e responder a um erro de proporcionalidade",
        "text": "Proponha: três cadernos custam $18$ reais, todos com o mesmo preço. Quanto custam cinco? Um estudante soma dois ao total e responde $20$. A resposta revela uso aditivo entre grandezas. A devolutiva pode pedir o preço de um caderno e solicitar uma tabela para um, três e cinco cadernos. Retome com preço unitário diferente para verificar se a nova estratégia se transfere."
      },
      {
        "title": "Exemplo resolvido: do gráfico à justificativa",
        "text": "Em uma ferramenta gráfica, apresente $y=ax+2$ e varie apenas $a$. Peça aos estudantes que anotem qual ponto se mantém e o motivo. A observação em alguns gráficos gera uma conjectura. A justificativa geral é $f(0)=a\\cdot0+2=2$ para todo $a$. Um item posterior pode verificar se conseguem identificar o ponto fixo quando o termo constante é outro."
      },
      {
        "title": "Instrumentos, critérios e evidências de aprendizagem",
        "text": "Use um instrumento que permita observar o objetivo da atividade. Para avaliar como o estudante interpreta uma taxa, peça a leitura do gráfico e a justificativa em palavras. Uma rubrica pode descrever níveis de desempenho para identificar variáveis, explicar o significado da taxa e verificar a resposta no contexto.\nUm portfólio fica mais informativo quando reúne versões de soluções, as devolutivas recebidas e justificativas das revisões. Uma autoavaliação pode pedir que a pessoa indique uma estratégia que passou a usar, mostre uma solução que evidencia esse avanço e indique o próximo aspecto que precisa desenvolver."
      },
      {
        "title": "Conjectura, demonstração e contraexemplo",
        "text": "Uma conjectura é uma afirmação investigada a partir de evidências. Em geometria dinâmica, o arraste pode sugerir uma propriedade dos pontos médios. Para demonstrar que o segmento que os une mede metade do terceiro lado em todo triângulo, use a semelhança dos triângulos correspondentes e justifique a razão entre os lados.\nPara refutar “todo retângulo com perímetro $20$ tem a mesma área”, basta um par de dimensões que satisfaça a hipótese e produza áreas diferentes. Retângulos de lados $2$ e $8$ e de lados $4$ e $6$ têm o mesmo perímetro $20$ e áreas $16$ e $24$. Os exemplos aqui cumprem o papel lógico de contraexemplos."
      },
      {
        "title": "Calculadora, planilha, simulação e cultura",
        "text": "Antes de usar a calculadora, a turma pode estimar que $19{,}7\\cdot5{,}1$ deve ficar próximo de $100$. A estimativa oferece um critério para revisar erros de digitação e posição decimal. Na planilha, para uma sequência de saldos mensais, a referência ao saldo anterior deve acompanhar a cópia de cada linha. A referência à célula da taxa deve ficar absoluta se for a mesma taxa em todo o período.\nEm uma simulação probabilística, compare frequências relativas em diferentes quantidades de ensaios e repetições. Na etnomatemática, convide os participantes de uma prática local a explicar seus próprios procedimentos, como identificar padrões em uma peça de tecelagem. Relacione sua linguagem a sequências ou simetrias escolares, preservando os propósitos e o contexto histórico da técnica."
      },
      {
        "title": "Erros frequentes e síntese",
        "text": "O formato do instrumento não determina sua finalidade. Uma nota isolada não identifica o tipo de erro. Um recurso digital precisa produzir evidência ligada ao objetivo.\nLigue objetivo, tarefa, evidência e intervenção. Reavalie em outro contexto para saber se o estudante pode transferir o que aprendeu."
      },
      {
        "title": "Referências para aprofundar",
        "text": "BRASIL. Ministério da Educação. Base Nacional Comum Curricular. Educação Infantil e Ensino Fundamental, área de Matemática. Texto ou seção pública consultada. Unidades temáticas, letramento matemático, argumentação, resolução e elaboração de problemas.\nBRASIL. Instituto Nacional de Estudos e Pesquisas Educacionais Anísio Teixeira. Saeb — Matrizes e Escalas. Texto ou seção pública consultada. Função das matrizes de referência e das escalas de proficiência de avaliação externa.\nGIRALDO, Victor; MATTOS, Francisco Roberto Pinto; CAETANO, Paulo A. Silvani. Recursos Computacionais no Ensino da Matemática. SBM. Coleção PROFMAT. Obra identificada pela ementa institucional; texto integral não consultado. MA 36: calculadora, ambientes gráficos, geometria dinâmica e critérios de seleção de recursos.\nPROFMAT/UFG/RC. Disciplinas e Ementas. MA 42 — Avaliação Educacional. Texto ou seção pública consultada. Avaliação da aprendizagem, construção de instrumentos, avaliação de sistemas e tomada de decisão."
      }
    ]
  },
  "29": {
    "intro": "Use a revisão geral para reencontrar critérios que atravessam o cronograma. Em cada matéria, localize primeiro a hipótese que autoriza a técnica e o teste que valida a resposta.",
    "tip": "Use o registro de erros para selecionar os temas e confirme a recuperação com um exemplo novo.",
    "references": [
      "high-school-sbm",
      "discrete-sbm",
      "statistics-open",
      "calculus-sbm",
      "history-mactutor",
      "bncc-mec"
    ],
    "sections": [
      {
        "title": "Organizar a recuperação pelos erros",
        "text": "Faça uma lista das situações que exigem condição de domínio, contagem de casos, unidade de medida ou verificação de extremos. Quando um erro apareceu, classifique se veio da leitura, da definição, da técnica ou de uma conta. Para revisar, resolva primeiro uma variante em que a condição seja explícita. Depois resolva uma variante em que seja preciso descobri-la."
      },
      {
        "title": "Verificações rápidas por área",
        "text": "Em funções, substitua no domínio inicial. Em geometria, confira correspondências, escalas e unidades. Em sistemas, teste as equações simultâneas. Em probabilidade, escreva o universo e a informação condicionante. Em finanças, compare na mesma data. Em cálculo, distinga valor, taxa e acumulação. Para história e educação, identifique a evidência que sustenta a conclusão."
      },
      {
        "title": "Exemplo resolvido: o mesmo número em duas escalas",
        "text": "Uma planta está na escala $1{:}100$ e uma sala retangular mede $4$ por $6$ cm no papel. As medidas reais são $4$ por $6$ m, logo a área é $24$ m². O resultado também pode ser obtido multiplicando os $24$ cm² do desenho por $100^2$ e convertendo $240\\,000$ cm² em metros quadrados. As duas contas concordam porque os fatores de comprimento se aplicam nas duas direções."
      },
      {
        "title": "Exemplo resolvido: fazer uma estimativa antes da integração",
        "text": "Uma taxa de entrada de água é $r(t)=2+t$ litros por minuto em $0\\le t\\le4$. A taxa fica entre $2$ e $6$, então o total deve estar entre $8$ e $24$ litros. A integral fornece $\\int_0^4(2+t)\\,dt=8+8=16$ litros, dentro da faixa. O resultado também é a área do trapézio sob o gráfico da taxa."
      },
      {
        "title": "Exponenciais, inequações e escalas logarítmicas",
        "text": "Uma população que passa de $400$ para $576$ em dois períodos com fator constante satisfaz $400b^2=576$. Daí $b=1{,}2$, pois o fator é positivo. A taxa é $20\\%$ por período. Em uma inequação como $\\displaystyle \\left(\\frac{1}{3}\\right)^x>\\left(\\frac{1}{3}\\right)^4$, obtém-se $x<4$, já que a base entre zero e um faz a função decrescer.\nNo modelo $pH=-\\log_{10}[H^+]$, se duas soluções têm concentrações $10^{-4}$ e $10^{-7}$, seus valores são $4$ e $7$. A primeira concentração é mil vezes a segunda. Em problemas que definem a diferença de magnitude como $\\displaystyle\\log_{10}\\frac{A_2}{A_1}$, uma diferença de $2$ unidades representa razão de amplitudes $100$. Sempre use os argumentos e a base dados na fórmula da questão."
      },
      {
        "title": "Sequências, matriz, sistema e complexo",
        "text": "Se uma PA tem $a_3=11$ e $a_8=31$, há cinco intervalos de índice, portanto a razão é $\\displaystyle\\frac{31-11}{8-3}=4$. O primeiro termo é $11-2\\cdot4=3$. A soma dos oito primeiros é $\\displaystyle\\frac{8(3+31)}{2}=136$. Em uma PG com razão entre zero e um, a soma infinita usa $\\displaystyle\\frac{a_1}{1-q}$, porque a potência $q^n$ tende a zero.\nUma matriz com linhas $(k,2)$ e $(3,4)$ tem determinante $4k-6$. Ela é invertível para $\\displaystyle k\\ne\\frac{3}{2}$. Se a matriz contiver os coeficientes de um sistema, a igualdade a zero pede análise das equações. Em complexos, $i^{2026}=-1$ porque o expoente deixa resto $2$ na divisão por $4$. O produto de $2-3i$ pelo conjugado $2+3i$ é $13$, o quadrado do módulo."
      },
      {
        "title": "Contagem, dados e finanças",
        "text": "Escolher dois de seis professores e um de quatro estudantes para uma comissão dá $\\binom62\\binom41=60$ grupos. Se os dois professores ocuparem cargos diferentes, são $6\\cdot5\\cdot4=120$ resultados. Em $(2x+1)^4$, o coeficiente de $x^2$ é $\\binom42\\cdot2^2=24$, porque dois dos quatro fatores devem fornecer $2x$.\nSe a taxa de atendimento de uma unidade é $80\\%$ em $50$ casos e a de outra é $70\\%$ em $150$ casos, o percentual conjunto é $\\displaystyle\\frac{40+105}{200}=72{,}5\\%$. Se $\\mathrm{R\\$}\\,1500$ rendem $2\\%$ ao mês em regime composto por três meses, o saldo é $1500(1{,}02)^3=1591{,}812$ reais, arredondado para $\\mathrm{R\\$}\\,1591{,}81$. Reconstrua o total em ambos os casos antes de interpretar a porcentagem."
      },
      {
        "title": "Erros frequentes e síntese",
        "text": "A estratégia escolhida precisa corresponder à pergunta e às hipóteses. Quando duas soluções divergem, localize a primeira diferença e teste-a com um caso simples.\nUse o registro de erros para selecionar os temas e confirme a recuperação com um exemplo novo."
      },
      {
        "title": "Referências para aprofundar",
        "text": "LIMA, Elon Lages; CARVALHO, Paulo Cezar P.; WAGNER, Eduardo; MORGADO, Augusto César. A Matemática do Ensino Médio. Vols. 1–4. SBM. Obra identificada pela ementa institucional; texto integral não consultado. Vols. 1 e 4 em MA 11 para números e funções; vol. 2 em MA 12 e MA 13; vol. 3 em MA 23 e MA 39.\nMORGADO, Augusto César; CARVALHO, Paulo Cezar Pinto. Matemática Discreta. 3. ed. SBM, 2022. Coleção PROFMAT. ISBN 978-85-8337-178-6. Ficha, sumário ou prefácio público consultado. Progressões, matemática financeira, combinatória e probabilidade no sumário editorial.\nOPENSTAX. Introductory Statistics 2e. Síntese do capítulo 2: Descriptive Statistics. Texto ou seção pública consultada. Medidas de posição e dispersão, tabelas e tipos de gráficos.\nMUNIZ NETO, Antonio Caminha. Fundamentos de Cálculo. 3. ed. SBM, 2026. Coleção PROFMAT. ISBN 978-85-8337-258-5. Ficha, sumário ou prefácio público consultado. Sumário de funções, monotonicidade, composição, inversão, sequências, limites, derivadas e integrais.\nO’CONNOR, John J.; ROBERTSON, Edmund F. An overview of the history of mathematics. MacTutor, University of St Andrews. Texto ou seção pública consultada. Panorama histórico e remissão a tópicos cronológicos e regionais.\nBRASIL. Ministério da Educação. Base Nacional Comum Curricular. Educação Infantil e Ensino Fundamental, área de Matemática. Texto ou seção pública consultada. Unidades temáticas, letramento matemático, argumentação, resolução e elaboração de problemas."
      }
    ]
  },
  "30": {
    "intro": "Use esta teoria como revisão curta antes do simulado e como guia de diagnóstico após a correção. Os exemplos treinam uma maneira de justificar escolhas, unidades e hipóteses.",
    "tip": "Transforme cada erro em uma ação verificável: revisar o resultado pertinente, resolver uma variante e conferir a condição que foi esquecida.",
    "references": [
      "high-school-sbm",
      "discrete-sbm",
      "calculus-sbm",
      "statistics-open",
      "bncc-mec"
    ],
    "sections": [
      {
        "title": "Estratégias de identificação e verificação",
        "text": "Em cada questão, escreva em poucas palavras o que se procura e quais dados controlam o resultado. Separe a montagem do modelo das contas. Ao finalizar, verifique pelo menos uma condição: unidade, domínio, ordem de grandeza, caso de fronteira ou substituição na condição inicial. Em questões conceituais, uma alternativa universal pode ser eliminada por um contraexemplo válido."
      },
      {
        "title": "Registro após o simulado",
        "text": "Para cada erro, escreva o tema, a decisão equivocada e a evidência que justificaria corrigir a estratégia. Se confundiu a posição central em uma tabela, por exemplo, coloque a frequência acumulada e marque as posições centrais. Se comparou valores em datas diferentes, acrescente uma linha do tempo ao registro. Depois resolva uma variante curta e verifique se o erro reaparece."
      },
      {
        "title": "Exemplo resolvido: proporção e probabilidade no mesmo enunciado",
        "text": "Num acervo com $30$ livros, um terço é de geometria. Desses, quatro são de geometria analítica. No acervo todo, a chance de sortear um livro de geometria analítica é $\\frac4{30}=\\frac2{15}$. Sabendo que o livro é de geometria, a chance é $\\frac4{10}=\\frac25$. O valor de referência mudou de $30$ para $10$."
      },
      {
        "title": "Exemplo resolvido: usar a unidade para escolher a operação",
        "text": "Um saldo de água em litros é $V(t)=20+3t+t^2$, com $t$ em minutos. Entre $0$ e $2$, a variação é $V(2)-V(0)=10$ litros. No instante $2$, a taxa é $V'(2)=7$ litros por minuto. A unidade pedida diferencia variação total de variação instantânea."
      },
      {
        "title": "Classificação, relação inversa e equações",
        "text": "A função $f(x)=(x-2)^2$ de $\\mathbb R$ em $[0,+\\infty)$ é sobrejetiva, pois todo $y\\ge0$ tem pré-imagem $2+\\sqrt y$. Ela não é injetiva nesse domínio, pois $1$ e $3$ dão a mesma saída. Quando se restringe o domínio a $[2,+\\infty)$ e mantém o contradomínio, a mesma regra torna-se bijetiva, com inversa $f^{-1}(y)=2+\\sqrt y$. A paridade, por sua vez, exige domínio simétrico e comparação de $f(x)$ com $f(-x)$.\nO resto de dividir um polinômio por $x-r$ é $P(r)$. Se $P(x)=x^2+ax+1$ tem resto $13$ na divisão por $x-2$, temos $P(2)=5+2a=13$ e $a=4$. Em $\\log_2(x-1)+\\log_2(x+1)=3$, exija $x>1$. Da equação $x^2-1=8$ saem $x=3$ e $x=-3$, mas só $3$ pertence ao domínio."
      },
      {
        "title": "Álgebra, sistemas e complexos",
        "text": "Em um evento há $40$ ingressos a $8$ ou $12$ reais e receita de $400$ reais. Se todos custassem $8$ reais, a receita seria $320$. Cada ingresso de $12$ acrescenta $4$, de modo que $\\displaystyle\\frac{400-320}{4}=20$ ingressos custaram $12$ reais. Pelo sistema, as equações são $x+y=40$ e $12x+8y=400$, com a mesma conclusão.\nPara achar $(AB)_{23}$, pegue a segunda linha de $A$ e a terceira coluna de $B$. Se forem $(2,-1,4)$ e coluna $(1,3,5)$, o produto é $2-3+20=19$. Já em um quociente complexo, por exemplo $\\displaystyle\\frac{1+3i}{2-i}$, multiplique pelo conjugado $2+i$ no numerador e denominador. O resultado é $\\displaystyle\\frac{-1+7i}{5}$."
      },
      {
        "title": "Cálculo e evidências de aprendizagem",
        "text": "Em $\\displaystyle\\lim_{x\\to6}\\frac{x^2-36}{x-6}$, fatore e simplifique a $x+6$ para $x\\ne6$. O limite é $12$. Para maximizar o produto de duas parcelas não negativas que somam $20$, modele $P(x)=x(20-x)$ em $[0,20]$. A derivada $20-2x$ é positiva antes de $10$ e negativa depois. O produto máximo é $100$, com parcelas iguais. Comparar com os extremos $0$ e $20$ confirma o resultado.\nUma população de $80$ indivíduos cresce à taxa $P'(t)=2t+5$ por dia. Em quatro dias, o acréscimo é $\\displaystyle\\int_0^4(2t+5)\\,dt=16+20=36$ indivíduos no modelo, chegando a $116$ ao somar o valor inicial.\nEm uma atividade de ensino, se a turma resolve o limite por substituição e considera zero dividido por zero como zero, peça que compare valores próximos e use a fatoração para justificar seu comportamento. Em seguida, proponha outro caso para verificar se a distinção entre valor no ponto e limite foi compreendida. O uso da resposta para ajustar a aprendizagem caracteriza a avaliação formativa."
      },
      {
        "title": "Erros frequentes e síntese",
        "text": "A letra marcada é pouco informativa para diagnosticar o erro. Identifique primeiro a evidência que faltou e a decisão matemática que ela muda.\nTransforme cada erro em uma ação verificável: revisar o resultado pertinente, resolver uma variante e conferir a condição que foi esquecida."
      },
      {
        "title": "Referências para aprofundar",
        "text": "LIMA, Elon Lages; CARVALHO, Paulo Cezar P.; WAGNER, Eduardo; MORGADO, Augusto César. A Matemática do Ensino Médio. Vols. 1–4. SBM. Obra identificada pela ementa institucional; texto integral não consultado. Vols. 1 e 4 em MA 11 para números e funções; vol. 2 em MA 12 e MA 13; vol. 3 em MA 23 e MA 39.\nMORGADO, Augusto César; CARVALHO, Paulo Cezar Pinto. Matemática Discreta. 3. ed. SBM, 2022. Coleção PROFMAT. ISBN 978-85-8337-178-6. Ficha, sumário ou prefácio público consultado. Progressões, matemática financeira, combinatória e probabilidade no sumário editorial.\nMUNIZ NETO, Antonio Caminha. Fundamentos de Cálculo. 3. ed. SBM, 2026. Coleção PROFMAT. ISBN 978-85-8337-258-5. Ficha, sumário ou prefácio público consultado. Sumário de funções, monotonicidade, composição, inversão, sequências, limites, derivadas e integrais.\nOPENSTAX. Introductory Statistics 2e. Síntese do capítulo 2: Descriptive Statistics. Texto ou seção pública consultada. Medidas de posição e dispersão, tabelas e tipos de gráficos.\nBRASIL. Ministério da Educação. Base Nacional Comum Curricular. Educação Infantil e Ensino Fundamental, área de Matemática. Texto ou seção pública consultada. Unidades temáticas, letramento matemático, argumentação, resolução e elaboração de problemas."
      }
    ]
  }
};
