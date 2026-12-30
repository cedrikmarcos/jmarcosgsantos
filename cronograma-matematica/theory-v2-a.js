window.THEORY_V2_A = {
  "1": {
    "intro": "Identifique o conjunto numérico e traduza expressões como “sem sobras” e “dos que restaram” antes de calcular.",
    "tip": "Teste o resultado na divisão original. Com dividendos negativos, o resto ainda precisa ser não negativo.",
    "sections": [
      {
        "title": "Números e representações",
        "text": "Vale $\\mathbb N\\subset\\mathbb Z\\subset\\mathbb Q\\subset\\mathbb R$. Racionais são razões de inteiros com denominador não nulo. Sua escrita decimal termina ou se torna periódica. Os demais reais são irracionais.\nPara $x=0{,}2\\overline7$, subtraia as escritas com caudas iguais. De $100x-10x=25$ resulta $\\displaystyle x=\\frac{5}{18}$. Para comparar frações, use um denominador comum positivo.\nPara escolher os multiplicadores, conte primeiro as casas antes do período e depois as casas do bloco que se repete. Em $y=3{,}04\\overline{27}$, os dois algarismos iniciais pedem $100y=304{,}\\overline{27}$. Avance outro bloco, obtendo $10000y=30427{,}\\overline{27}$.\nSubtraia os termos alinhados. A cauda desaparece e resta $9900y=30123$. Dividir ambos por $9$ dá $\\displaystyle y=\\frac{3347}{1100}$. Os únicos primos que dividem o denominador são $2,5,11$ e nenhum divide o numerador. A fração é irredutível."
      },
      {
        "title": "Frações e potências",
        "text": "Se $\\displaystyle \\frac{1}{4}$ saiu e depois saiu $\\displaystyle \\frac{2}{5}$ do restante, ficou $\\displaystyle (\\frac{3}{4})(\\frac{3}{5})=\\frac{9}{20}$ do total. Cada etapa muda a base de cálculo.\nPotências precedem produtos e divisões, que precedem somas e subtrações. Assim, $-4^2=-16$ e $(-4)^2=16$. Em notação científica, ajuste $1\\le |a|<10$ em $a\\cdot10^n$. Por exemplo, $25\\cdot10^{-6}=2{,}5\\cdot10^{-5}$.\nUma maneira de validar uma conta com frações é reconstruir as quantidades. Se havia $80$ pessoas no exemplo, saíram $20$ na primeira etapa. Na segunda saíram $\\displaystyle \\frac{2}{5}\\cdot60=24$. As $36$ restantes representam $\\displaystyle \\frac{36}{80}=\\frac{9}{20}$ do grupo inicial.\nPara comparar duas frações com denominadores positivos, multiplique ambas pelo produto dos denominadores. Por exemplo, $\\displaystyle \\frac{7}{11}>\\frac{5}{8}$ porque $7\\cdot8=56$ supera $5\\cdot11=55$."
      },
      {
        "title": "Divisão e ciclos",
        "text": "Para divisor $d>0$, escreva $a=dq+r$, com $0\\le r<d$. Assim, $-23=5(-5)+2$. Entre $A$ e $B$, inclusive, há $\\displaystyle \\lfloor \\frac{B}{d}\\rfloor-\\lfloor\\frac{A-1}{d}\\rfloor$ múltiplos de $d$ para extremos inteiros. O piso arredonda para baixo.\nNas potências positivas de $4$ módulo $7$, os restos são $4,2,1$ e se repetem. Como $20=6\\cdot3+2$, o resto de $4^{20}$ é $2$.\nPara descobrir um ciclo sem calcular números grandes, multiplique o último resto pela base e tome novamente o resto. No exemplo, $4\\cdot4=16$ deixa $2$ e $2\\cdot4=8$ deixa $1$. O fator seguinte reinicia a sequência.\nSe o expoente for $30$, a divisão por $3$ deixa zero. Como o ciclo começa no expoente $1$, escolha a última posição do bloco, cujo resto é $1$."
      },
      {
        "title": "Critérios e primos",
        "text": "Para divisibilidade por $3$ ou $9$, teste a soma dos algarismos. Para $4$, teste os dois últimos algarismos juntos. Para $11$, teste a soma alternada, inclusive se der zero. Para $2$ ou $5$, basta testar o último algarismo.\nUm primo tem exatamente dois divisores positivos. Se $n>1$ é composto, algum primo até $\\sqrt n$ o divide. Em $\\displaystyle n=\\prod p_i^{e_i}$ com primos distintos, cada expoente de um divisor varia de $0$ a $e_i$. Assim, $28=2^2\\cdot7$ tem $3\\cdot2=6$ divisores.\nSe o numeral $\\overline{42a8}$ precisa ser múltiplo de $9$ e $4$, comece pela soma $14+a$. No intervalo de $14$ a $23$, o único múltiplo de $9$ é $18$, o que exige $a=4$. Termine testando os dois últimos algarismos. O número $48$ é divisível por $4$, então as duas condições valem."
      },
      {
        "title": "Agrupamentos e períodos",
        "text": "O MDC usa os menores expoentes comuns da fatoração e dá a maior medida que divide todas as quantidades. O MMC usa os maiores expoentes de todos os primos e dá a primeira coincidência positiva de ciclos iniciados juntos.\nPara $18$ e $24$, o MDC é $6$ e o MMC é $72$. Para dois positivos, $\\mathrm{MDC}(a,b)\\mathrm{MMC}(a,b)=ab$. Se as divisões por ambos deixam o mesmo resto $r$, então $n-r$ é múltiplo do MMC.\nEm problemas com restos iguais, liste candidatos em ordem crescente. Para resto $2$ nas divisões por $6$ e $8$, o MMC é $24$ e os candidatos positivos são $2,26,50,74,\\ldots$. Se o número também deve ser divisível por $5$, o primeiro que serve é $50$. A verificação dá $50=6\\cdot8+2=8\\cdot6+2$."
      },
      {
        "title": "Quadrados e raízes",
        "text": "Um inteiro positivo é quadrado perfeito quando todos os expoentes primos são pares. Multiplique $45=3^2\\cdot5$ por $5$ para obter $225$. Daí $\\sqrt{45}=3\\sqrt5$ é irracional e, por $36<45<49$, fica entre $6$ e $7$.\nDistinguir afirmações universais de exemplos evita generalizações falsas. Se $r$ é racional e $u$ irracional, $r+u$ é irracional. Caso a soma fosse racional, subtrair $r$ produziria o racional $u$, uma contradição.\nDois irracionais podem ter produto racional, pois $\\sqrt3\\cdot\\sqrt3=3$, ou produto irracional, pois $\\sqrt3\\cdot\\sqrt5=\\sqrt{15}$. Para um inteiro positivo $n$, a raiz $\\sqrt n$ é racional exatamente quando $n$ é quadrado perfeito. Na fatoração do quadrado de uma fração, todos os expoentes primos são pares."
      },
      {
        "title": "Zeros finais",
        "text": "Cada zero final consome um fator $10=2\\cdot5$. Em $n!=1\\cdot2\\cdots n$ sobram fatores $2$. Conte os fatores $5$ por $\\displaystyle \\sum_{j\\ge1}\\lfloor \\frac{n}{5^j}\\rfloor$. Em $32!$, há $6+1=7$ zeros, pois o múltiplo de $25$ contribui duas vezes.\nPara ver por que a contagem soma parcelas, considere $125!$. Há $25$ múltiplos de $5$. Entre eles, $5$ são múltiplos de $25$ e acrescentam um segundo fator. O próprio $125$ acrescenta o terceiro. São $25+5+1=31$ zeros finais.\nSe o pedido for a quantidade de fatores de outro primo $p$ em $n!$, repita o processo com $p,p^2,p^3,\\ldots$ até a potência exceder $n$."
      },
      {
        "title": "Conjuntos e produto cartesiano",
        "text": "A união $A\\cup B$ aceita quem está em pelo menos um conjunto. A interseção $A\\cap B$ exige pertencer aos dois. A diferença $A\\setminus B$ conserva apenas os elementos de $A$ que estão fora de $B$. Se $A=\\{1,2,3\\}$ e $B=\\{3,4\\}$, a união tem quatro elementos e a diferença $A\\setminus B$ é $\\{1,2\\}$.\nNo produto $A\\times B$, cada escolha da primeira coordenada admite todas as segundas coordenadas de $B$. Portanto $|A\\times B|=|A||B|$, mesmo quando os conjuntos têm elementos comuns.\nSuponha $|A|=x-2$, $|B|=x+1$ e $|A\\times B|=18$. A equação $(x-2)(x+1)=18$ equivale a $(x-5)(x+4)=0$. A raiz $-4$ produziria tamanhos negativos. Para $x=5$, os tamanhos são $3$ e $6$, confirmando os $18$ pares.\nPara testar uma implicação “se $P$, então $Q$”, procure um caso com $P$ verdadeiro e $Q$ falso. Todo múltiplo de $12$ é múltiplo de $3$, pois $12k=3(4k)$. A recíproca falha em $9$. A negação da frase universal seria “existe um múltiplo de $12$ que não é múltiplo de $3$”."
      },
      {
        "title": "Implicação, contrapositiva e leis de De Morgan",
        "text": "Uma proposição é uma afirmação que pode ser verdadeira ou falsa. Usamos $\\neg P$ para “não $P$”, $P\\land Q$ para “$P$ e $Q$” e $P\\lor Q$ para “$P$ ou $Q$”, incluindo o caso em que ambas são verdadeiras. Duas expressões são equivalentes quando têm o mesmo valor lógico em todos os casos.\nA implicação $P\\to Q$ só é falsa se $P$ for verdadeira e $Q$ falsa. Logo $P\\to Q\\equiv\\neg P\\lor Q$. Para construir a contrapositiva, troque a ordem e negue as duas proposições. O resultado $\\neg Q\\to\\neg P$ falha exatamente no mesmo caso e, por isso, é equivalente à original.\nA recíproca $Q\\to P$ apenas troca a ordem. Se $P$ for falsa e $Q$ verdadeira, a original será verdadeira e a recíproca será falsa. Já negar a implicação significa afirmar justamente a situação que a contradiz, $\\neg(P\\to Q)\\equiv P\\land\\neg Q$.\nAs leis de De Morgan mostram como negar um bloco. Para negar que ambas as condições se cumpram, basta que uma falhe, $\\neg(P\\land Q)\\equiv\\neg P\\lor\\neg Q$. Para negar que ao menos uma se cumpra, ambas precisam falhar, $\\neg(P\\lor Q)\\equiv\\neg P\\land\\neg Q$.\nConsidere a regra “Se houve chuva ou ventania, então o treino foi transferido”. Primeiro, represente chuva por $C$, ventania por $V$ e transferência por $T$. A regra é $(C\\lor V)\\to T$. Em seguida, trate a condição inteira como um bloco e obtenha a contrapositiva $\\neg T\\to\\neg(C\\lor V)$.\nPor fim, aplique De Morgan ao bloco negado. Chega-se a $\\neg T\\to(\\neg C\\land\\neg V)$. Em palavras, se o treino não foi transferido, não houve chuva nem ventania. Para desmentir a regra, seria preciso observar chuva ou ventania com o treino mantido no local original, ou seja, $(C\\lor V)\\land\\neg T$."
      }
    ]
  },
  "2": {
    "intro": "A mesma expressão pode definir funções com propriedades diferentes quando se muda o conjunto de partida ou o de chegada.",
    "tip": "Para verificar se um valor pertence à imagem, resolva a equação correspondente e confira se a entrada encontrada é permitida.",
    "sections": [
      {
        "title": "Função e igualdade",
        "text": "Em $f:A\\to B$, cada elemento do domínio $A$ recebe exatamente uma saída em $B$, o contradomínio. Em uma lista de pares, confira todas as primeiras coordenadas. Saídas podem se repetir.\nDuas funções iguais têm os mesmos domínio e contradomínio e coincidem em cada entrada. Para polinômios em $\\mathbb R$, compare coeficientes após expandir. A expressão $\\displaystyle \\frac{x^2-16}{x-4}$ se reduz a $x+4$ apenas em $x\\ne4$.\nObserve o que muda com o cancelamento. A reta $y=x+4$ teria o ponto $(4,8)$. A expressão original não o admite, logo falta também o valor $8$ em sua imagem. Para obter igualdade, restrinja ambas ao mesmo domínio e mantenha o mesmo contradomínio.\nEm um diagrama, sair uma única seta de cada entrada é obrigatório. Duas entradas apontarem para a mesma saída só impede a injetividade."
      },
      {
        "title": "Domínio máximo real",
        "text": "Exija denominadores não nulos, radicandos de raízes pares não negativos e argumentos de logaritmos positivos. Faça a interseção das condições. Multiplicar uma desigualdade por número negativo inverte a ordem.\nEm $\\displaystyle \\frac{\\sqrt{8-2x}}{x+1}$, valem $x\\le4$ e $x\\ne-1$. Em $\\displaystyle \\frac{1}{\\sqrt{x^2-25}}$, é preciso $x^2>25$, portanto $x<-5$ ou $x>5$.\nResolva as condições em linhas separadas. Em $\\displaystyle h(x)=\\frac{\\sqrt{x+4}}{x^2-4}$, a raiz permite $x\\ge-4$. Fatorar o denominador como $(x-2)(x+2)$ exclui $2$ e $-2$.\nNa reta real, comece com ponto fechado em $-4$ e remova os dois pontos proibidos. Fica $[-4,-2)\\cup(-2,2)\\cup(2,+\\infty)$. A verificação $h(-4)=0$ explica o extremo fechado."
      },
      {
        "title": "Valores atingidos",
        "text": "A imagem é $\\{f(x):x\\in A\\}$. Em conjuntos finitos conte apenas saídas distintas. Em intervalos, verifique extremos, mudanças de sentido e inclusão dos limites.\nEm $[-3,1)$, a função $x^2$ atinge todos os valores em $[0,9]$, inclusive $1$, pois $-1$ pertence ao domínio. Já $7-2x$ percorre $(5,13]$.\nEm uma tabela com entradas $-2,-1,0,1,2$ e saídas $5,2,1,2,5$, leia a segunda linha, elimine repetições e obtenha $\\{1,2,5\\}$. O valor $3$ não aparece. Ligar os pontos criaria valores que a tabela sozinha não autoriza.\nEm um gráfico formado por segmentos contínuos, projete os traços sobre o eixo vertical. Se um trecho percorre de $1$ incluso até $4$ excluído e outro de $3$ até $6$ inclusos, a união é $[1,6]$. O segundo trecho atinge o valor $4$."
      },
      {
        "title": "Teste de pré-imagem",
        "text": "Para $\\displaystyle y=5+\\frac{2}{x}$, obtemos $\\displaystyle x=\\frac{2}{y-5}$ quando $y\\ne5$. Essa entrada nunca é nula. Como $\\displaystyle \\frac{2}{x}$ nunca vale zero, a imagem é $\\mathbb R\\setminus\\{5\\}$.\nPara $y=k+a(x-h)^2$ com $a>0$ em todo o eixo real, o mínimo é $k$ e todo $y\\ge k$ tem pré-imagem $\\displaystyle h+\\sqrt{\\frac{y-k}{a}}$.\nSe houver uma restrição adicional, verifique a entrada reconstruída. Para $\\displaystyle y=5+\\frac{2}{x}$ com $x\\ge1$, a fração é positiva e, no máximo, $2$. Portanto $5<y\\le7$.\nPara provar que não há lacunas, tome um $y$ desse intervalo. Como $0<y-5\\le2$, a entrada $\\displaystyle \\frac{2}{y-5}$ é pelo menos $1$, como exigido. Essa segunda etapa confirma que todos os valores propostos ocorrem."
      },
      {
        "title": "Injeção, sobrejeção e bijeção",
        "text": "Uma função é injetiva se $f(u)=f(v)$ implica $u=v$. É sobrejetiva se a imagem coincide com o contradomínio. É bijetiva quando cada elemento do destino tem exatamente uma pré-imagem.\nA regra $n\\mapsto3n$ é injetiva em $\\mathbb Z$, mas só cobre os múltiplos de $3$. Em $\\mathbb R\\to\\mathbb R$, $ax+b$ é bijetiva se e somente se $a\\ne0$. Para uma parábola, escolha um único ramo e seu conjunto de saídas para obter uma bijeção.\nConsidere $f(x)=(x-2)^2+3$. Em todo o eixo real, $f(1)=f(3)=4$ impede a injeção. Mudar o destino para $[3,+\\infty)$ garante cobertura, mas a repetição persiste.\nRestrinja também o domínio a $[2,+\\infty)$. Agora, para cada $y\\ge3$, o ramo escolhido fornece uma única entrada $x=2+\\sqrt{y-3}$. Em $y=3$, as duas fórmulas de raiz coincidem. A função é bijetiva. Escolher o ramo esquerdo também funciona, com o sinal oposto."
      },
      {
        "title": "Contagem de funções",
        "text": "Com $m$ entradas e $n$ destinos há $n^m$ funções. Para injeções, há $n(n-1)\\cdots(n-m+1)$ escolhas se $m\\le n$. Com mais entradas que destinos, haverá repetição. Com menos, faltará alguma saída.\nDuas entradas e seis destinos permitem $6\\cdot5=30$ injeções. Entre conjuntos de mesmo tamanho $n$, cada bijeção corresponde a uma das $n!$ ordenações.\nPara contar sobrejeções de três entradas em duas saídas, comece com as $2^3=8$ funções possíveis. Exatamente duas deixam uma saída sem uso, as duas funções constantes. Assim, $8-2=6$ são sobrejetivas.\nFaça o teste de tamanho antes de contar. Se o domínio tivesse uma única entrada e o destino duas, nenhuma escolha poderia atingir ambas."
      }
    ]
  },
  "3": {
    "intro": "Observe em que ordem as operações atuam e como cada transformação altera o gráfico.",
    "tip": "Antes de aceitar uma raiz, substitua-a na expressão original. Um cancelamento pode esconder um ponto excluído.",
    "sections": [
      {
        "title": "Composição",
        "text": "Em $(f\\circ g)(x)=f(g(x))$, aplique primeiro $g$. Exija $x$ no domínio de $g$ e $g(x)$ no domínio de $f$.\nCom $f(t)=t+4$ e $g(t)=t^2-1$, temos $(f\\circ g)(2)=7$ e $(g\\circ f)(2)=35$. Para zerar a segunda composição, resolva $(x+4)^2=1$, o que dá $-5$ ou $-3$.\nPara recuperar a função interna, desfaça a externa. Se $f(t)=3t-2$ e $f(g(x))=6x^2+7$, escreva $3g(x)-2=6x^2+7$. Some $2$ e divida por $3$, obtendo $g(x)=2x^2+3$. Substituir o resultado em $f$ recupera a expressão inicial.\nO procedimento dá uma única resposta quando a externa é injetiva no conjunto de valores admissíveis. Se a externa for $t^2$, conhecer apenas o quadrado pode deixar o sinal indeterminado."
      },
      {
        "title": "Função inversa",
        "text": "Uma bijeção admite inversa que desfaz a correspondência. Vale $f^{-1}(f(x))=x$. Para obter $f^{-1}(y)$, isole a entrada em $y=f(x)$.\nSe $\\displaystyle y=\\frac{3x-4}{5}$, então $\\displaystyle x=\\frac{5y+4}{3}$. Logo, $f^{-1}(1)=3$, pois $f(3)=1$. O recíproco $\\displaystyle \\frac{1}{f(x)}$ é uma operação diferente.\nO domínio da inversa é a imagem original. Por exemplo, $f(x)=(x+1)^2$ com $x\\ge-1$ tem imagem $[0,+\\infty)$. Ao resolver $y=(x+1)^2$, use $x+1\\ge0$, logo $f^{-1}(y)=\\sqrt y-1$.\nPara inverter uma composição de bijeções, reverta a ordem. Se primeiro se soma $5$ e depois se dobra, o resultado é $2(x+5)$. Desfaça a dobra antes de retirar $5$, obtendo $\\displaystyle \\frac{y}{2}-5$."
      },
      {
        "title": "Paridade",
        "text": "Em domínio simétrico em relação a zero, uma função par satisfaz $f(-x)=f(x)$ e seu gráfico é simétrico em relação ao eixo vertical. Uma ímpar satisfaz $f(-x)=-f(x)$, com simetria central na origem. Se definida em zero, a ímpar tem $f(0)=0$.\nA função $x^4-3x^2$ é par e $x^5+4x$ é ímpar. Já $x^2+x$ assume $2$ e $0$ em $1$ e $-1$, portanto não tem nenhuma dessas paridades.\nSe a questão fornecer apenas alguns valores, use a simetria declarada. Para uma função ímpar com $f(6)=9$, segue $f(-6)=-9$. A identidade na origem vem de $f(0)=-f(0)$, que dá $2f(0)=0$.\nUm par de entradas pode refutar uma simetria. Para demonstrá-la em domínio infinito, substitua uma entrada genérica por seu oposto e simplifique."
      },
      {
        "title": "Monotonia",
        "text": "Para $u<v$, uma função estritamente crescente satisfaz $f(u)<f(v)$ e uma estritamente decrescente satisfaz $f(u)>f(v)$. Na afim $ax+b$, o sinal de $a$ decide o sentido. Se $a=0$, ela é constante.\nA parábola $a(x-h)^2+k$ com $a>0$ decresce até $h$ e cresce de $h$ em diante. Com $a<0$, invertem-se os sentidos. O vértice pertence aos dois intervalos máximos.\nEm $f(x)=9-(x+2)^2$, marque o vértice em $x=-2$. À esquerda, avançar em direção ao vértice reduz o quadrado e aumenta a saída. À direita, afastar-se aumenta o quadrado e reduz a saída. Portanto há crescimento em $(-\\infty,-2]$ e decrescimento em $[-2,+\\infty)$.\nSe uma função estritamente decrescente atua depois de outra decrescente, a primeira etapa troca a ordem das entradas e a segunda a restabelece."
      },
      {
        "title": "Zeros e sinal",
        "text": "Liste os zeros do numerador e os pontos proibidos pelo denominador. Separe a reta nesses valores e teste o sinal em cada intervalo. Um fator com multiplicidade par conserva o sinal ao atravessar sua raiz.\nEm $(x-1)(x+6)$, o produto é negativo em $(-6,1)$, onde os sinais são opostos. Em $\\displaystyle \\frac{x^2-36}{x+6}$, só $6$ é zero, pois $-6$ é proibido.\nPara o quociente $\\displaystyle \\frac{x-4}{x+2}$, os pontos decisivos são $-2$ e $4$. Teste as entradas $-3$, $0$ e $5$. O sinal é, respectivamente, positivo, negativo e positivo. Para resultado não negativo, aceite $4$ e descarte $-2$, obtendo $(-\\infty,-2)\\cup[4,+\\infty)$."
      },
      {
        "title": "Inequações simultâneas",
        "text": "Cada desigualdade restringe as mesmas entradas. Resolva separadamente e faça a interseção. Se $2x-1>4$, então $\\displaystyle x>\\frac{5}{2}$. Se $11-3x\\ge-7$, então $-3x\\ge-18$ e $x\\le6$, pois a divisão por um negativo inverte a ordem.\nA faixa comum é $\\displaystyle (\\frac{5}{2},6]$. O menor inteiro permitido é $3$ e o maior é $6$. Há $6-3+1=4$ inteiros. Se o limite inferior fosse inteiro e aberto, seria preciso avançar uma unidade."
      }
    ]
  },
  "4": {
    "intro": "Relacione cada coeficiente ao que ele controla no gráfico e no problema.",
    "tip": "Diferencie a entrada que maximiza a função do valor máximo atingido. A pergunta determina qual coordenada do vértice usar.",
    "sections": [
      {
        "title": "Constante, linear e afim",
        "text": "Na forma $f(x)=ax+b$, $b=f(0)$ é a parcela fixa. Se $a=0$, a função é constante. Com $b=0$, a regra linear $f(x)=ax$ expressa proporcionalidade direta.\nSe $f(x)=(3k+6)x-1$, a constância exige $k=-2$. Se uma função linear leva $5$ em $20$, o fator é $\\displaystyle \\frac{20}{5}=4$ e ela leva $9$ em $36$.\nPara descobrir duas incógnitas, converta os dados em duas equações. Se $f(x)=(k-1)x+b$, $f(0)=-3$ e $f(2)=5$, a primeira condição dá $b=-3$. Na segunda, $2(k-1)-3=5$, então $k=5$.\nA regra final é $f(x)=4x-3$. Uma combinação de valores, como $2f(1)-f(-1)$, torna-se $2\\cdot1-(-7)=9$. Use parênteses ao subtrair uma saída negativa."
      },
      {
        "title": "Taxa de variação",
        "text": "Por dois pontos de abscissas distintas, a inclinação é $\\displaystyle a=\\frac{y_2-y_1}{x_2-x_1}$. Obtenha $b=y_1-ax_1$.\nUma corrida custa $14$ reais por $2$ quilômetros e $26$ por $5$. O acréscimo por quilômetro é $\\displaystyle \\frac{12}{3}=4$, e o custo fixo é $14-8=6$. Para um total de $38$, a distância é $\\displaystyle \\frac{38-6}{4}=8$ quilômetros.\nEm uma escala de temperatura fictícia, $0$ graus Celsius correspondem a $20$ unidades e $100$ graus Celsius a $170$. Calcule a inclinação $\\displaystyle \\frac{170-20}{100-0}=\\frac{3}{2}$. O valor em zero fornece o intercepto, logo $\\displaystyle E(C)=\\frac{3}{2} C+20$.\nPara converter $80$ unidades de volta, subtraia $20$ e divida por $\\displaystyle \\frac{3}{2}$, obtendo $40$ graus Celsius. Se as leituras diminuírem enquanto a entrada cresce, a inclinação será negativa."
      },
      {
        "title": "Vértice e concavidade",
        "text": "Para $f(x)=ax^2+bx+c$, com $a\\ne0$, defina $\\Delta=b^2-4ac$. O vértice tem $\\displaystyle x_v=-\\frac{b}{2a}$ e $\\displaystyle y_v=-\\frac{\\Delta}{4a}$. Há mínimo quando $a>0$ e máximo quando $a<0$.\nEm $-2x^2+8x+1=-2(x-2)^2+9$, o quadrado é não negativo, portanto o máximo vale $9$ em $x=2$.\nSe o vértice é dado parcialmente, use primeiro a coordenada conhecida. Para $f(x)=-x^2+mx+4$ com máximo em $x=5$, a fórmula do eixo dá $\\displaystyle \\frac{m}{2}=5$, logo $m=10$.\nSubstituindo, $f(5)=-25+50+4=29$. A forma $29-(x-5)^2$ confirma o máximo. Se o domínio fosse $[0,3]$, o vértice ficaria fora e o maior valor seria $f(3)=25$."
      },
      {
        "title": "Raízes e parâmetros",
        "text": "As raízes são $\\displaystyle \\frac{-b\\pm\\sqrt\\Delta}{2a}$. Se $\\Delta>0$, há duas reais distintas. Se $\\Delta=0$, há uma dupla. Se $\\Delta<0$, não há raízes reais. Pela expansão de $a(x-r)(x-s)$, temos $\\displaystyle r+s=-\\frac{b}{a}$ e $\\displaystyle rs=\\frac{c}{a}$.\nEm $2x^2-12x+m=0$, a raiz dupla exige $144-8m=0$, logo $m=18$. A soma das raízes, contando a repetição, é $6$.\nPara montar uma quadrática a partir das raízes $-2$ e $5$, escreva $a(x+2)(x-5)$. Se o gráfico passa por $(0,20)$, então $-10a=20$ e $a=-2$. Ao expandir, obtém-se $-2x^2+6x+20$. Verifique a soma $3$ e o produto $-10$ pelas relações de Viète."
      },
      {
        "title": "Módulo como distância",
        "text": "Para $c>0$, $|u|=c$ equivale a $u=c$ ou $u=-c$. Se $c=0$, basta $u=0$. Com $c<0$, não há solução.\nEm $|5-3x|=7$, os dois casos dão $\\displaystyle x=-\\frac{2}{3}$ e $x=4$. Compare os resultados depois de resolver ambos.\nPara desenhar $|2x-6|$, determine onde a expressão interna muda de sinal. Se $x<3$, o módulo vale $6-2x$. Se $x\\ge3$, vale $2x-6$. As duas retas se encontram em $(3,0)$.\nUma horizontal em $y=4$ cruza os dois ramos em $x=1$ e $x=5$. A simetria em relação a $x=3$ permite conferir a resposta."
      },
      {
        "title": "Polinômios, resto e fator",
        "text": "Ao dividir $P(x)$ por $x-r$, escreve-se $P(x)=(x-r)Q(x)+R$. Avaliando em $r$, fica $R=P(r)$. Há divisão exata quando esse valor é zero.\nSe $x+4$ divide $x^2+x+k$, então $16-4+k=0$ e $k=-12$. O sinal trocado vem de resolver $x+4=0$.\nA mesma avaliação permite determinar um termo desconhecido quando o resto é dado. Se $P(x)=2x^3+ax+5$ deixa resto $9$ na divisão por $x-2$, use $P(2)=9$. Assim $16+2a+5=9$ e $a=-6$. Para confirmar, $2x^3-6x-4=(x-2)(2x^2+4x+2)$."
      },
      {
        "title": "Tarifas por faixa e comparação de planos",
        "text": "Um serviço cobra $24$ reais por até $6$ unidades de uso e $4$ reais por unidade excedente. Para $0\\le x\\le6$, $A(x)=24$. Acima disso, $A(x)=24+4(x-6)=4x$. O termo $x-6$ impede cobrar de novo o consumo incluído.\nCompare com $B(x)=10+2x$. Na primeira faixa, $B(x)\\le22$, portanto é mais barato. Na segunda, $A(x)-B(x)=2x-10>0$ para $x>6$. O plano B continua mais barato. A igualdade algébrica $4x=10+2x$ fornece $x=5$, fora do trecho usado.\nEm uma cobrança progressiva, some o custo completo de cada faixa vencida ao custo da parte restante. Se o pedido for o custo médio por unidade consumida, divida o total pelo consumo positivo.\nNuma tabela de tributação hipotética, a primeira parcela de $1200$ reais é isenta, os $800$ seguintes pagam $5\\%$ e o excedente paga $10\\%$. Para uma base de $2300$, separe $1200+800+300$. O tributo é $0+40+30=70$ reais. Aplicar a maior alíquota ao total ignoraria a progressividade."
      }
    ]
  },
  "5": {
    "intro": "Exponencial e logaritmo são funções inversas. A base determina em que sentido ordenar os valores.",
    "tip": "Antes de juntar logaritmos, registre a positividade de cada argumento. Um produto positivo pode esconder dois fatores negativos.",
    "sections": [
      {
        "title": "Potências e crescimento",
        "text": "Para $a>0$, $a^u a^v=a^{u+v}$, $(a^u)^v=a^{uv}$ e $\\displaystyle a^{-v}=\\frac{1}{a^v}$. Com $a\\ne1$, o gráfico de $a^x$ passa por $(0,1)$, assume apenas valores positivos e se aproxima do eixo horizontal em uma direção.\nUma quantidade inicial de $12$ que quadruplica a cada etapa atinge $12\\cdot4^3=768$ no quarto registro, contando a quantidade inicial como primeira.\nPara ajustar $N(t)=Cb^t$ com $C>0$, comece em $t=0$, quando $b^0=1$. Se $N(0)=50$ e $N(3)=400$, então $C=50$ e $\\displaystyle b^3=\\frac{400}{50}=8$. Como a base deve ser positiva, $b=2$.\nUma verificação usa duas etapas consecutivas. O modelo prevê $N(1)=100$ e $N(2)=200$. O crescimento absoluto muda, mas o quociente entre os valores consecutivos permanece constante.\nSe faltar a leitura inicial, divida as equações para isolar a base. Quando $N(2)=45$ e $N(4)=405$, obtemos $\\displaystyle b^2=\\frac{405}{45}=9$. A base é $3$ e o coeficiente inicial é $\\displaystyle C=\\frac{45}{3^2}=5$."
      },
      {
        "title": "Igualar bases",
        "text": "Se $a>0$ e $a\\ne1$, então $a^u=a^v$ implica $u=v$. Para $a>1$, a função cresce. Para $0<a<1$, decresce, invertendo a ordem ao comparar expoentes.\nEm $5^{x-2}=125$, resulta $x-2=3$ e $x=5$. Em $\\displaystyle (\\frac{1}{4})^x<16=(\\frac{1}{4})^{-2}$, resulta $x>-2$.\nSe a questão pede o menor inteiro $n$ com $3^{2n-1}>81$, reescreva $81=3^4$. A base crescente dá $2n-1>4$, ou $\\displaystyle n>\\frac{5}{2}$. O menor inteiro é $3$.\nConfira a fronteira. Para $n=2$, obtém-se $27$, insuficiente. Para $n=3$, obtém-se $243$. Se a fronteira fosse inteira e a desigualdade estrita, seria preciso passar ao inteiro seguinte."
      },
      {
        "title": "Definição de logaritmo",
        "text": "Para $a>0$, $a\\ne1$ e $u>0$, $\\log_a u=v$ significa $a^v=u$. O gráfico passa por $(1,0)$ e tem o eixo vertical como assíntota. Assim, $\\displaystyle \\log_5(\\frac{1}{25})=-2$. Se $\\log_a16=2$, a base válida é $4$.\nO domínio de $\\log_4(7-2x)$ exige $7-2x>0$, ou $\\displaystyle x<\\frac{7}{2}$.\nPara determinar um parâmetro na base, imponha as restrições antes de resolver. Se $\\log_{k-1}25=2$, exige-se $k>1$ e $k\\ne2$. A equação $(k-1)^2=25$ fornece $k=6$ ou $k=-4$. Somente $6$ deixa base positiva e diferente de um."
      },
      {
        "title": "Operações e equações",
        "text": "Para argumentos positivos na mesma base, $\\log_a(uv)=\\log_a u+\\log_a v$, $\\displaystyle \\log_a(\\frac{u}{v})=\\log_a u-\\log_a v$ e $\\log_a(u^r)=r\\log_a u$.\nEm $\\log_5 x+\\log_5(x-1)=\\log_5 12$, exija $x>1$. Então $x^2-x-12=0$ fornece $4$ e $-3$. Só $4$ pertence ao domínio.\nPara mudar de base, escreva $u=a^v$ e aplique o logaritmo em uma base válida $b$. De $\\log_b u=v\\log_b a$ resulta $\\displaystyle \\log_a u=\\frac{\\log_b u}{\\log_b a}$.\nPor exemplo, $\\displaystyle \\log_4 8=\\frac{\\log_2 8}{\\log_2 4}=\\frac{3}{2}$. Para conferir, $\\displaystyle 4^{\\frac{3}{2}}=(\\sqrt4)^3=8$. A regra do produto exige multiplicação interna. Uma soma de argumentos não se separa desse modo."
      },
      {
        "title": "Inequações logarítmicas",
        "text": "O logaritmo segue a monotonia da exponencial de mesma base. Compare com $\\log_a(a^k)=k$ e intercepte com o domínio.\nEm $\\displaystyle \\log_{\\frac{1}{4}}(x+1)\\ge1$, obtemos $\\displaystyle 0<x+1\\le\\frac{1}{4}$, portanto $\\displaystyle -1<x\\le-\\frac{3}{4}$.\nPara uma base maior que um, a comparação conserva a ordem. Se $\\log_3(2x-1)<2$, então $0<2x-1<9$. Somar uma unidade e dividir por dois dá $\\displaystyle \\frac{1}{2}<x<5$. O extremo esquerdo zera o argumento e o direito produz igualdade."
      },
      {
        "title": "Quocientes e distâncias",
        "text": "Em uma fração algébrica, marque zeros e pontos proibidos e teste os sinais. Por exemplo, $\\displaystyle \\frac{x+2}{x-6}\\le0$ vale em $[-2,6)$. Não multiplique pelo denominador sem saber seu sinal.\nPara $r>0$, $|x-c|<r$ descreve $c-r<x<c+r$. Assim, $|x+1|<2$ equivale a $-3<x<1$.\nPara a condição oposta, $|x-c|\\ge r$ com $r>0$, procure os pontos a pelo menos $r$ unidades de $c$. As possibilidades são $x\\le c-r$ ou $x\\ge c+r$. Por exemplo, $|x+2|\\ge3$ aceita $x\\le-5$ ou $x\\ge1$. O centro $-2$ deve ficar excluído."
      },
      {
        "title": "Resfriamento e valor de equilíbrio",
        "text": "Quando o ambiente permanece a $20^\\circ\\mathrm C$ e o líquido começa a $84^\\circ\\mathrm C$, a diferença inicial é $64^\\circ\\mathrm C$. Se essa diferença cai à metade a cada cinco minutos, use $\\displaystyle T(t)=20+64(\\frac{1}{2})^{\\frac{t}{5}}$, com $t$ em minutos.\nPara saber quando a leitura chega a $28^\\circ\\mathrm C$, retire o valor de equilíbrio. Resta $\\displaystyle 8=64(\\frac{1}{2})^{\\frac{t}{5}}$. Como $\\displaystyle \\frac{8}{64}=(\\frac{1}{2})^3$, passam-se três intervalos, ou $15$ minutos. É a diferença para o ambiente que diminui geometricamente."
      },
      {
        "title": "pH e amplitude na escala Richter",
        "text": "No modelo escolar de soluções diluídas, $\\mathrm{pH}=-\\log_{10}c$, com $c$ representando o valor numérico da concentração de íons hidrogênio em mol por litro. Para $c=2\\cdot10^{-5}$, use $\\log_{10}2\\approx0{,}301$. O resultado é $5-0{,}301=4{,}699$. Multiplicar a concentração por dez reduz o pH em uma unidade.\nEm uma escala de magnitude com referência comum, $\\displaystyle M=\\log_{10}\\frac{A}{A_0}$. Subtraia as magnitudes para cancelar a referência e obtenha $\\displaystyle \\frac{A_2}{A_1}=10^{M_2-M_1}$. Uma diferença de $1{,}5$ corresponde a $10\\sqrt{10}\\approx31{,}6$ vezes a amplitude. Essa razão compara amplitudes, sem calcular energia."
      }
    ]
  },
  "6": {
    "intro": "Nesta revisão, determine primeiro a natureza do resultado pedido. Uma medida, uma quantidade de peças e um conjunto de soluções exigem leituras diferentes.",
    "tip": "Ao contar soluções inteiras, desenhe o intervalo com extremos abertos ou fechados e conte somente os inteiros incluídos.",
    "sections": [
      {
        "title": "Divisores e múltiplos",
        "text": "Para cortar sem perda com comprimento máximo, use o MDC, produto dos primos comuns com menores expoentes. Com fitas de $30$ e $45$ unidades, a medida é $15$ e o total é $\\displaystyle \\frac{30}{15}+\\frac{45}{15}=5$ pedaços.\nO MMC usa todos os primos com maiores expoentes. Se ele vale $m$, o primeiro múltiplo estritamente acima de $L$ é $\\displaystyle m(\\lfloor \\frac{L}{m}\\rfloor+1)$. Para $m=12$ e $L=48$, resulta $60$.\nSe uma oficina dispõe de $42$ chapas de madeira e $70$ peças metálicas, o maior número de conjuntos iguais é $\\mathrm{MDC}(42,70)=14$. Cada conjunto usa $3$ chapas e $5$ peças. Se cada conjunto receber uma etiqueta de uma caixa com $20$, restarão $6$ etiquetas. A terceira quantidade só limita o problema se também for exigida sua distribuição integral."
      },
      {
        "title": "Ciclos e recíprocos",
        "text": "No último algarismo das potências de $7$, o ciclo é $7,9,3,1$. Como $24$ é múltiplo de $4$, use a última posição do ciclo.\nSe $x=0{,}\\overline{27}$, então $100x-x=27$, logo $\\displaystyle x=\\frac{3}{11}$. Seu inverso multiplicativo é $\\displaystyle \\frac{11}{3}$, pois o produto vale $1$.\nQuando há parte não periódica, desloque-a primeiro. Para $z=0{,}4\\overline{12}$, temos $10z=4{,}\\overline{12}$ e $1000z=412{,}\\overline{12}$. Subtraindo, $990z=408$, portanto $\\displaystyle z=\\frac{68}{165}$. Seu recíproco é $\\displaystyle \\frac{165}{68}$, e o produto dos dois vale um."
      },
      {
        "title": "Domínio, imagem e igualdade",
        "text": "A raiz par admite radicando zero. Por isso $\\sqrt{16-x^2}$ exige $-4\\le x\\le4$. Como $|x|$ percorre $[0,\\infty)$, $6-2|x|$ percorre $(-\\infty,6]$.\nSobrejeção exige cobrir cada elemento do contradomínio, logo são necessárias pelo menos tantas entradas quanto saídas distintas. Para comparar polinômios em todo o eixo real, expanda os produtos e iguale coeficientes de cada potência.\nEm uma tabela, uma saída repetida elimina a injetividade. Se o domínio é $\\{-1,0,1\\}$, a regra $x^2+1$ produz $2,1,2$. Com destino $\\{1,2\\}$, há sobrejeção. Com destino $\\{1,2,3\\}$, falta uma saída.\nCompare com uma contagem de pares. Se $|A|=x$ e $|B|=x+2$, então $|A\\times B|=15$ implica $x^2+2x-15=0$. Como $(x-3)(x+5)=0$ e tamanhos são não negativos, $x=3$."
      },
      {
        "title": "Ler entradas e compor",
        "text": "Se $f(2t+1)=t-4$, para achar $f(7)$ resolva $2t+1=7$. Assim $t=3$ e $f(7)=-1$. Na bijeção, $f^{-1}(f(u))=u$.\nA identidade $f(-x)=-f(x)$ caracteriza a paridade ímpar em domínio simétrico. Para estudar $f(g(x))$, acompanhe a ordem de duas entradas. Cada função decrescente inverte essa ordem, então duas inversões a preservam.\nPara recuperar uma operação desconhecida, escreva as etapas em ordem inversa. Se $h(x)=2x+7$ e $h(u(x))=x^2-1$, retire $7$ da saída e divida por $2$. Resulta $\\displaystyle u(x)=\\frac{x^2-8}{2}$. Teste $x=4$ e veja que $h(u(4))=h(4)=15$, a mesma saída de $4^2-1$."
      },
      {
        "title": "Retas e extremos",
        "text": "Dados dois pontos, obtenha $\\displaystyle a=\\frac{\\Delta y}{\\Delta x}$, $b=y-ax$ e, para $a\\ne0$, o zero $\\displaystyle -\\frac{b}{a}$.\nCom perímetro fixo $P$, os lados de um retângulo são $x$ e $\\displaystyle \\frac{P}{2}-x$. A área é $\\displaystyle \\frac{P^2}{16}-(x-\\frac{P}{4})^2$, máxima quando os lados são iguais. Para $P=28$, o lado ótimo é $7$ e a área é $49$.\nPara decidir entre planos, estude o sinal da diferença. Com $P(x)=18+5x$ e $Q(x)=42+2x$, a igualdade exige $3x=24$, logo $x=8$. Como $P-Q=3x-24$, para consumo abaixo de oito unidades o primeiro plano custa menos. Acima desse ponto, o segundo custa menos.\nNo empate ambos custam $58$ reais. Se o consumo precisar ser inteiro, o primeiro valor em que o segundo plano é estritamente mais barato é $9$."
      },
      {
        "title": "Fatores e contagem de raízes",
        "text": "O grau do produto de polinômios não nulos é a soma dos graus. Para $|u|=c>0$, resolva $u=\\pm c$. Em $|x^2-2|=3$, só $x^2=5$ tem raízes reais, pois $x^2=-1$ é impossível.\nPara $(x+1)(x-4)\\le0$, os fatores têm sinais opostos ou algum vale zero. O intervalo $[-1,4]$ contém $4-(-1)+1=6$ inteiros.\nSe houver outra condição, corte o intervalo antes de contar. Com $(x+1)(x-4)\\le0$ e $3x>2$, restam $\\displaystyle \\frac{2}{3}<x\\le4$, ou seja, os inteiros $1,2,3,4$. A união dos intervalos aceitaria entradas que satisfazem apenas uma exigência."
      },
      {
        "title": "Expoentes e logaritmos",
        "text": "Use $a^{u+v}=a^ua^v$ e $\\displaystyle a^{-u}=\\frac{1}{a^u}$. Se $9^x=5$, então $3^{2x+2}=9\\cdot5=45$. Em $\\displaystyle 3^{t-1}\\le\\frac{1}{9}$, a base crescente dá $t-1\\le-2$, ou $t\\le-1$.\nPara argumentos positivos, a diferença de logaritmos de mesma base é o logaritmo da razão. Por exemplo, $\\log_2 40-\\log_2 5=\\log_2 8=3$.\nConsidere uma população descrita por $N(t)=120(1{,}5)^t$. Para superar $300$, primeiro divida por $120$. A condição é $(1{,}5)^t>2{,}5$. A base é crescente, então $\\displaystyle t>\\frac{\\log 2{,}5}{\\log 1{,}5}$.\nPara achar o menor período inteiro, também se podem testar potências. Como $(1{,}5)^2=2{,}25$ e $(1{,}5)^3=3{,}375$, o primeiro período que serve é o terceiro."
      }
    ]
  },
  "7": {
    "intro": "Marque no desenho os ângulos iguais, as paralelas e os lados correspondentes. Essas marcas indicam quando usar uma soma, uma proporção ou uma relação métrica.",
    "tip": "Na proporção, mantenha a ordem dos lados correspondentes. Misturar uma parte com o comprimento total altera a razão.",
    "sections": [
      {
        "title": "Ângulos nas paralelas",
        "text": "Ângulos complementares somam $90^\\circ$ e suplementares somam $180^\\circ$. Entre paralelas cortadas por uma transversal, os alternos internos são iguais e os colaterais internos são suplementares. Correspondentes também são iguais.\nSe um ângulo interno mede $68^\\circ$, o colateral interno mede $180^\\circ-68^\\circ=112^\\circ$.\nPara localizar a relação sem depender da posição do desenho, veja se os ângulos estão na faixa entre as paralelas. Se estiverem dentro dela e em lados opostos da transversal, são alternos internos. No mesmo lado, são colaterais internos.\nSe dois colaterais internos medem $(3x+10)^\\circ$ e $(2x+20)^\\circ$, então $5x+30=180$. Daí $x=30$, e as medidas são $100^\\circ$ e $80^\\circ$. A soma confirma o resultado."
      },
      {
        "title": "Triângulos",
        "text": "Os três ângulos internos somam $180^\\circ$. Um ângulo externo suplementar de um interno mede a soma dos outros dois internos. No isósceles, lados iguais se opõem a ângulos iguais.\nSe o ângulo entre os lados iguais mede $44^\\circ$, cada ângulo da base mede $\\displaystyle \\frac{180^\\circ-44^\\circ}{2}=68^\\circ$. Um externo na base mede $44^\\circ+68^\\circ=112^\\circ$.\nSe o ângulo externo do vértice entre os lados iguais for $116^\\circ$, o interno adjacente mede $180^\\circ-116^\\circ=64^\\circ$. Os outros dois são iguais e somam $116^\\circ$, logo medem $58^\\circ$ cada. Observe que o ângulo externo já fornece a soma que deve ser repartida."
      },
      {
        "title": "Existência de um triângulo",
        "text": "Dados lados positivos $a,b$, o terceiro deve satisfazer $|a-b|<c<a+b$. A igualdade colocaria os três vértices na mesma reta.\nPara $7$ e $11$, resulta $4<c<18$. Se a medida for inteira, a menor é $5$ e a maior é $17$.\nSe o perímetro também for limitado a $30$ unidades, então $7+11+c\\le30$, logo $c\\le12$. Combine com $4<c<18$. Os comprimentos inteiros vão de $5$ a $12$, totalizando $12-5+1=8$ possibilidades. Uma nova condição pode eliminar valores que satisfaziam a desigualdade triangular."
      },
      {
        "title": "Semelhança e sombras",
        "text": "Dois pares de ângulos correspondentes iguais garantem semelhança. Se a razão entre lados correspondentes é $k$, o perímetro é multiplicado por $k$ e a área por $k^2$.\nCom raios solares paralelos e solo horizontal, a razão entre altura vertical e sombra é constante. Se uma vara de $3$ metros projeta $2$ metros, uma sombra de $10$ metros corresponde a $\\displaystyle 10\\cdot\\frac{3}{2}=15$ metros de altura.\nA razão de áreas tem expoente dois porque tanto a base quanto a altura variam por $k$. Se a base passa de $6$ para $9$, a razão é $\\displaystyle \\frac{3}{2}$. A altura correspondente passa de $4$ para $6$. A área inicial é $12$, e a final é $27$, confirmando $\\displaystyle \\frac{27}{12}=(\\frac{3}{2})^2$."
      },
      {
        "title": "Teorema de Tales",
        "text": "Paralelas determinam segmentos proporcionais em duas transversais. Se os segmentos consecutivos são $a,b$ e $c,d$ na mesma ordem, então $\\displaystyle \\frac{a}{b}=\\frac{c}{d}$.\nCom $4,7$ na primeira e $6,x$ na segunda, o fator de ampliação é $\\displaystyle \\frac{6}{4}$. Portanto $\\displaystyle x=7\\cdot\\frac{6}{4}=10{,}5$.\nSe uma paralela à base recorta um triângulo menor, use lados inteiros correspondentes. Suponha que o lado esquerdo foi partido em $6$ e $4$ a partir do vértice e que o lado direito inteiro mede $15$. A fração retida é $\\displaystyle \\frac{6}{6+4}=\\frac{3}{5}$.\nO segmento direito junto ao vértice mede $\\displaystyle \\frac{3}{5}\\cdot15=9$ e o restante mede $6$. A fração da área no triângulo menor é $\\displaystyle \\frac{9}{25}$. Na faixa entre as bases fica $\\displaystyle 1-\\frac{9}{25}=\\frac{16}{25}$ da área original."
      },
      {
        "title": "Pitágoras e altura",
        "text": "No triângulo retângulo de hipotenusa $c$ e catetos $a,b$, $c^2=a^2+b^2$. Se a escada mede $17$ e a base dista $8$ da parede, a altura é $\\sqrt{17^2-8^2}=15$.\nA altura à hipotenusa divide-a em projeções $m,n$. Pela semelhança dos triângulos menores, $\\displaystyle \\frac{h}{m}=\\frac{n}{h}$, logo $h=\\sqrt{mn}$. Para $m=4$ e $n=9$, resulta $h=6$.\nPara obter também os catetos, use $c=m+n$, $a^2=cm$ e $b^2=cn$, associando cada cateto à sua própria projeção. Para as projeções $4$ e $9$, obtemos $c=13$, $a=2\\sqrt{13}$ e $b=3\\sqrt{13}$. A soma dos quadrados é $52+117=169=13^2$.\nSe forem dados os catetos em vez das projeções, iguale as duas expressões da área, $\\displaystyle \\frac{ab}{2}=\\frac{ch}{2}$. Para catetos $5$ e $12$, a hipotenusa é $13$, a altura vale $\\displaystyle \\frac{60}{13}$ e as projeções são $\\displaystyle \\frac{25}{13}$ e $\\displaystyle \\frac{144}{13}$. A soma delas recupera a hipotenusa."
      }
    ]
  },
  "8": {
    "intro": "Distinga o comprimento de um contorno da área da região que ele limita. Decompor a figura ajuda a reconstruir as fórmulas.",
    "tip": "Se o problema fornece o diâmetro, divida-o por dois antes de calcular a área do disco.",
    "sections": [
      {
        "title": "Ângulos de polígonos",
        "text": "Um polígono convexo de $n$ lados pode ser dividido em $n-2$ triângulos a partir de um vértice. Assim, $S=(n-2)180^\\circ$. Os ângulos externos, um por vértice no mesmo sentido, somam uma volta.\nNo regular, cada externo mede $\\displaystyle \\frac{360^\\circ}{n}$ e o interno mede $\\displaystyle 180^\\circ-\\frac{360^\\circ}{n}$. Um externo de $24^\\circ$ indica $\\displaystyle \\frac{360}{24}=15$ lados.\nSe o dado for o ângulo interno de um polígono regular, calcule o externo por suplementaridade. Um interno de $156^\\circ$ deixa um externo de $24^\\circ$. O número de lados encontrado deve ser inteiro e pelo menos três. Essa verificação detecta medidas incompatíveis com a regularidade."
      },
      {
        "title": "Diagonais",
        "text": "De cada vértice exclua o próprio vértice e seus dois vizinhos. Restam $n-3$ ligações. Cada diagonal aparece nas duas pontas, então $\\displaystyle D=\\frac{n(n-3)}{2}$.\nEm um heptágono convexo, há $\\displaystyle 7\\cdot\\frac{4}{2}=14$ diagonais ao todo, mas apenas $4$ partem de um vértice escolhido.\nNa direção inversa, se há $35$ diagonais, então $n(n-3)=70$. Reorganize como $n^2-3n-70=0$ e fatore em $(n-10)(n+7)=0$. O valor $-7$ não representa número de vértices. Com $n=10$, cada vértice origina sete diagonais e as duas pontas explicam a divisão final por dois."
      },
      {
        "title": "Bases, alturas e diagonais",
        "text": "A altura é perpendicular à base. Um triângulo tem área $\\displaystyle \\frac{bh}{2}$ e um trapézio tem área $\\displaystyle \\frac{(B+b)h}{2}$, pois duas cópias formam um paralelogramo. Com bases $4,10$ e altura $5$, a área do trapézio é $35$.\nAs diagonais perpendiculares de um losango dividem a região em quatro triângulos. Sua área é $\\displaystyle \\frac{Dd}{2}$. Com diagonais $14$ e $6$, resulta $42$.\nPara achar uma área parcial, desenhe a região maior e identifique as peças retiradas. De um retângulo de $12$ por $8$, retire um triângulo de base $6$ e altura $4$. A área retirada é $12$ e restam $96-12=84$. A fração preservada é $\\displaystyle \\frac{84}{96}=\\frac{7}{8}$. A pergunta sobre fração usa a área inicial como referência."
      },
      {
        "title": "Hexágono regular",
        "text": "Ao ligar o centro aos vértices, formam-se seis triângulos equiláteros. Para lado $s$, a altura de cada um é $\\displaystyle \\sqrt{s^2-(\\frac{s}{2})^2}=\\frac{s\\sqrt3}{2}$.\nA área total é $\\displaystyle \\frac{6s^2\\sqrt3}{4}$. Para $s=2$, obtemos $6\\sqrt3$, enquanto o perímetro é $6s=12$.\nO apótema é a distância perpendicular do centro a um lado. Em qualquer polígono regular, os triângulos com vértice no centro têm essa altura comum. Somando suas áreas, obtém-se $\\displaystyle A=\\frac{Pa}{2}$, com perímetro $P$ e apótema $a$.\nNo hexágono de lado $2$, $a=\\sqrt3$ e $P=12$. Essa segunda construção reproduz $\\displaystyle A=\\frac{12\\sqrt3}{2}=6\\sqrt3$."
      },
      {
        "title": "Circunferência e movimento",
        "text": "O comprimento da circunferência é $C=2\\pi r=\\pi d$. Sem deslizamento, cada volta completa avança exatamente $C$.\nUma roda de diâmetro $0{,}8\\,\\mathrm m$ em $15$ voltas avança $15\\cdot0{,}8\\pi=12\\pi\\,\\mathrm m$.\nSe o problema pede a quantidade de voltas para percorrer $18\\pi$ metros com essa roda, divida a distância pelo comprimento de uma volta. Obtemos $\\displaystyle \\frac{18\\pi}{0{,}8\\pi}=22{,}5$. Isso significa $22$ voltas completas e meia volta adicional. Se for preciso completar um número inteiro de voltas para atingir ou ultrapassar a marca, use $23$."
      },
      {
        "title": "Setores e coroas",
        "text": "A área do disco é $\\pi r^2$. O setor de ângulo central $\\theta$ ocupa a fração $\\displaystyle \\frac{\\theta}{360^\\circ}$ do disco. Para $90^\\circ$ e raio $10$, a área é $\\displaystyle \\frac{100\\pi}{4}=25\\pi$.\nPara raios concêntricos $R>r$, subtraia áreas, obtendo $\\pi(R^2-r^2)$. Com raios $8$ e $5$, resulta $39\\pi$. Elevar a diferença dos raios ao quadrado daria outra região.\nPara uma faixa em forma de setor de coroa, combine as duas operações. Primeiro retire o disco menor, depois aplique a fração angular. Com raios $10$ e $6$ e ângulo $45^\\circ$, a diferença é $64\\pi$. A fração $\\displaystyle \\frac{45}{360}=\\frac{1}{8}$ dá área $8\\pi$.\nA mesma fração angular aplicada à circunferência exterior mede o arco externo, $\\displaystyle \\frac{1}{8}\\cdot20\\pi=\\frac{5\\pi}{2}$. O arco tem unidade linear."
      },
      {
        "title": "Revestimento e escala de planta",
        "text": "Uma planta em escala $1:50$ mostra uma sala de $9$ por $6$ centímetros. Cada comprimento real é cinquenta vezes o desenhado. Converta para $4{,}5$ por $3$ metros e calcule $13{,}5\\,\\mathrm m^2$. Partir da área desenhada também funciona, desde que se multiplique por $50^2$.\nSe cada placa quadrada tem lado de $30$ centímetros, converta para $0{,}30$ metro antes de elevar ao quadrado. Uma placa cobre $0{,}09\\,\\mathrm m^2$. A sala comporta $15$ por $10$ placas, total de $150$, sem recortes.\nPara comprar com reserva adicional de $12\\%$, calcule $150\\cdot1{,}12=168$. Em caixas de dez, a razão $16{,}8$ exige comprar $17$ caixas. Em outras dimensões, verifique se recortes e reaproveitamento foram especificados."
      }
    ]
  },
  "9": {
    "intro": "Comece por identificar a base e a altura perpendicular. Para revestir o sólido, some superfícies. Para preenchê-lo, calcule o volume.",
    "tip": "Em reservatórios parcialmente cheios, use a altura do líquido e converta o volume apenas depois de uniformizar as unidades.",
    "sections": [
      {
        "title": "Cubo e caixa retangular",
        "text": "O cubo de aresta $a$ tem volume $a^3$ e área total $6a^2$. A caixa retangular de dimensões $a,b,c$ tem volume $abc$ e diagonal $\\sqrt{a^2+b^2+c^2}$, por duas aplicações de Pitágoras.\nCom dimensões $3,4,12$, a diagonal da base mede $5$ e a espacial mede $\\sqrt{25+144}=13$.\nImagine uma ampliação de razão $k$. A diagonal, como qualquer comprimento, passa a $k$ vezes o valor inicial. Cada face é multiplicada por $k^2$ e o volume por $k^3$.\nPara uma caixa cujas dimensões aumentam em $50\\%$, $k=1{,}5$. A área total fica $2{,}25$ vezes a anterior e a capacidade fica $3{,}375$ vezes a inicial. O aumento percentual do volume é $(3{,}375-1)\\cdot100\\%=237{,}5\\%$."
      },
      {
        "title": "Prismas e capacidade",
        "text": "Em todo prisma, $V=A_bh$. Na base triangular, use a altura do triângulo para obter $\\displaystyle A_b=\\frac{bt}{2}$ e a distância entre as bases para $h$. Com $b=6$, $t=5$ e $h=11$, resulta $V=165$.\nComo $1\\,\\mathrm m^3=1000\\,\\mathrm L$, um tanque com área de base $1{,}5\\,\\mathrm m^2$ e lâmina de água de $0{,}4\\,\\mathrm m$ contém $0{,}6\\,\\mathrm m^3=600\\,\\mathrm L$.\nSe o problema pede a altura ocupada, comece convertendo os litros. Um tanque retangular de $2{,}5$ por $1{,}2$ metros recebe $900$ litros, ou $0{,}9\\,\\mathrm m^3$. A base mede $3\\,\\mathrm m^2$. Assim a água sobe $\\displaystyle \\frac{0{,}9}{3}=0{,}3$ metro, ou $30$ centímetros, desde que haja capacidade disponível."
      },
      {
        "title": "Pirâmides",
        "text": "Com mesma base e altura, uma pirâmide ocupa um terço do volume do prisma. Assim $\\displaystyle V=\\frac{A_bh}{3}$. Para uma base quadrada de lado $8$ e altura vertical $6$, obtemos $\\displaystyle 8^2\\cdot\\frac{6}{3}=128$. A aresta inclinada não fornece diretamente a altura.\nNuma pirâmide regular de base quadrada, a altura da face lateral une o vértice ao ponto médio de uma aresta da base. Com os dados anteriores, o apótema lateral mede $g=\\sqrt{6^2+4^2}=2\\sqrt{13}$.\nCada face lateral tem área $\\displaystyle \\frac{8g}{2}$. Some quatro faces e a base para obter $A_T=64+32\\sqrt{13}$. A altura $6$ usada no volume e a altura $g$ usada na face são segmentos diferentes."
      },
      {
        "title": "Cilindros e cones retos",
        "text": "A base circular mede $\\pi r^2$. O cilindro tem $V=\\pi r^2h$ e área lateral $2\\pi rh$. O cone tem $\\displaystyle V=\\frac{\\pi r^2h}{3}$ e área lateral $\\pi rg$, com geratriz $g=\\sqrt{r^2+h^2}$.\nNo cone de raio $5$ e altura $12$, $g=13$. A lateral mede $65\\pi$ e a área total, incluindo a base, é $90\\pi$.\nPara reconstruir a área lateral do cilindro, abra a superfície ao longo de uma geratriz. Forma-se um retângulo de largura $2\\pi r$ e altura $h$. Em uma lata sem tampa, acrescente somente a base inferior. Para raio $3$ e altura $8$, a área de material é $48\\pi+9\\pi=57\\pi$.\nUma planificação do cone produz um setor de raio $g$ e arco $2\\pi r$. A fração do círculo completo é $\\displaystyle \\frac{2\\pi r}{2\\pi g}=\\frac{r}{g}$, justificando a área lateral $\\displaystyle \\frac{r}{g}\\pi g^2=\\pi rg$."
      },
      {
        "title": "Esfera",
        "text": "A superfície mede $4\\pi r^2$ e o volume é $\\displaystyle \\frac{4\\pi r^3}{3}$. Se o diâmetro é $8$, o raio é $4$, a área vale $64\\pi$ e o volume vale $\\displaystyle \\frac{256\\pi}{3}$. Dobrar o raio quadruplica a área e multiplica o volume por oito.\nSe uma esfera maciça de raio $6$ for fundida em esferas de raio $2$ sem perdas, compare volumes. O fator comum $\\displaystyle \\frac{4\\pi}{3}$ se cancela e a quantidade é $\\displaystyle (\\frac{6}{2})^3=27$. As superfícies novas somam $27\\cdot16\\pi=432\\pi$, enquanto a original media $144\\pi$. A fusão conservou volume, mas mudou a área exposta."
      },
      {
        "title": "Relação de Euler",
        "text": "Em poliedro convexo, o número de vértices menos o de arestas mais o de faces satisfaz $V-A+F=2$. Para $8$ vértices e $12$ arestas, há $2-8+12=6$ faces. Aqui $V$ conta vértices.\nNum prisma de base com $n$ lados, as duas bases têm $2n$ vértices e $2n$ arestas, às quais se somam $n$ arestas laterais. Há $n$ faces laterais e duas bases. A verificação $2n-3n+(n+2)=2$ recupera Euler.\nSe a informação vier pelas faces, some seus números de lados e divida por dois, pois cada aresta liga duas faces. Num prisma triangular, $2\\cdot3+3\\cdot4=18$ incidências correspondem a $9$ arestas."
      },
      {
        "title": "Queda de nível em reservatórios",
        "text": "Num cilindro vertical, toda seção horizontal tem a mesma área $A_b=\\pi r^2$. O volume retirado é a diferença entre os volumes inicial e final, $\\Delta V=\\pi r^2(h_i-h_f)$. Só a diferença de alturas entra na conta.\nUm tanque de diâmetro interno $4$ metros sofre uma queda de $25$ centímetros. O raio é $2$ metros e a queda é $0{,}25$ metro. Calcule $4\\pi\\cdot0{,}25=\\pi\\,\\mathrm m^3$, ou $1000\\pi$ litros. Se a questão adotar $\\pi=3{,}14$, são $3140$ litros.\nA mesma multiplicação direta não vale em um tanque cônico, pois a área da seção varia com a altura. Nesse caso, recupere os raios por semelhança e subtraia os volumes."
      }
    ]
  },
  "10": {
    "intro": "Traduza propriedades geométricas em relações entre coordenadas. Uma substituição direta costuma confirmar a resposta.",
    "tip": "Na equação reduzida da circunferência, o lado direito é o quadrado do raio. Leia o centro pelos valores que anulam os parênteses.",
    "sections": [
      {
        "title": "Segmentos",
        "text": "Para $A=(x_1,y_1)$ e $B=(x_2,y_2)$, o comprimento é $d=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$ e o ponto médio é $\\displaystyle M=(\\frac{x_1+x_2}{2},\\frac{y_1+y_2}{2})$.\nEntre $(-3,2)$ e $(2,14)$, a distância é $\\sqrt{25+144}=13$ e o ponto médio é $\\displaystyle (-\\frac{1}{2},8)$.\nPara medir uma mediana, obtenha primeiro o ponto médio do lado oposto ao vértice de partida. No triângulo $A=(2,7)$, $B=(-1,1)$ e $C=(9,3)$, o ponto médio de $BC$ é $M=(4,2)$.\nAgora calcule $AM=\\sqrt{(4-2)^2+(2-7)^2}=\\sqrt{29}$. Uma mediana divide o lado oposto ao meio, sem exigir perpendicularidade. Para encontrar uma extremidade desconhecida, inverta a média coordenada a coordenada, $C=2M-B$."
      },
      {
        "title": "Reta por dois pontos",
        "text": "Se $x_1\\ne x_2$, a inclinação é $\\displaystyle m=\\frac{y_2-y_1}{x_2-x_1}$ e a reta satisfaz $y-y_1=m(x-x_1)$. Com abscissas iguais, a reta por pontos distintos é vertical, $x=x_1$.\nPor $(2,1)$ e $(4,9)$, temos $m=4$ e $y=4x-7$. Um terceiro ponto $(5,k)$ está alinhado se $k=13$.\nPara ler uma reta em um gráfico, escolha dois cruzamentos exatos da malha e confirme a escala de cada eixo. Se a reta passa por $(-2,9)$ e $(4,-3)$, a inclinação é $\\displaystyle \\frac{-3-9}{4-(-2)}=-2$. A cada unidade para a direita, a ordenada diminui duas.\nEm $y=-2x+b$, use o ponto $(4,-3)$ para obter $b=5$. A reta cruza o eixo vertical em $(0,5)$ e o horizontal em $\\displaystyle (\\frac{5}{2},0)$. O intercepto vertical difere do zero da função."
      },
      {
        "title": "Interseção e perpendicularidade",
        "text": "Duas retas não verticais distintas com mesma inclinação são paralelas. Se forem perpendiculares, $m_1m_2=-1$. Uma vertical é perpendicular a uma horizontal.\nPara cruzar $y=4x-7$ e $y=8-x$, iguale as ordenadas. De $5x=15$, saem $x=3$ e $y=5$. Uma perpendicular à primeira tem inclinação $\\displaystyle -\\frac{1}{4}$.\nPara escrever a perpendicular à reta $y=4x-7$ por $(2,-1)$, use a forma ponto-inclinação, $\\displaystyle y+1=-\\frac{1}{4}(x-2)$. Elimine o denominador, obtendo $x+4y+2=0$. A substituição $2+4(-1)+2=0$ confirma que o ponto dado pertence à nova reta."
      },
      {
        "title": "Distância de ponto a reta",
        "text": "A menor distância de $(u,v)$ à reta $ax+by+c=0$ é $\\displaystyle \\frac{|au+bv+c|}{\\sqrt{a^2+b^2}}$, com $a,b$ não simultaneamente nulos.\nDa origem a $5x-12y+39=0$, a distância é $\\displaystyle \\frac{39}{13}=3$. Mantenha o módulo mesmo se o termo independente for negativo.\nPara calcular a distância entre paralelas $ax+by+c_1=0$ e $ax+by+c_2=0$, use $\\displaystyle \\frac{|c_2-c_1|}{\\sqrt{a^2+b^2}}$ depois de tornar iguais os coeficientes de $x$ e $y$.\nPor exemplo, divida $6x+8y-20=0$ por dois antes de comparar com $3x+4y+5=0$. Os termos constantes ficam $-10$ e $5$. A distância é $\\displaystyle \\frac{15}{5}=3$."
      },
      {
        "title": "Circunferência",
        "text": "A condição de distância fixa ao centro $(h,k)$ é $(x-h)^2+(y-k)^2=r^2$. Use $x^2+2px=(x+p)^2-p^2$ para completar quadrados.\nEm $x^2+y^2+8x-2y+8=0$, obtemos $(x+4)^2+(y-1)^2=9$. O centro é $(-4,1)$ e o raio é $3$.\nPara decidir se uma reta corta a circunferência, compare a distância do centro à reta com o raio. Se a distância é menor, há duas interseções. Se é igual, há tangência. Se é maior, não há ponto comum.\nCom centro $(-4,1)$ e raio $3$, a reta $x=-1$ está a $|-4-(-1)|=3$ unidades do centro. O ponto de contato é $(-1,1)$."
      },
      {
        "title": "Área por coordenadas",
        "text": "Escolha dois vértices como base e use a distância do terceiro à reta da base como altura. Em uma base horizontal, basta o módulo da diferença das ordenadas.\nPara $(1,2),(7,2),(4,-3)$, a base mede $6$ e a altura mede $|-3-2|=5$. A área é $\\displaystyle 6\\cdot\\frac{5}{2}=15$.\nQuando a base é oblíqua, use a distância do terceiro vértice à reta que contém a base. Para $A=(0,0)$, $B=(3,4)$ e $C=(0,5)$, a base $AB$ mede $5$ e a reta é $4x-3y=0$. A altura é $\\displaystyle \\frac{|-15|}{5}=3$.\nA área é $\\displaystyle \\frac{5\\cdot3}{2}=\\frac{15}{2}$. Escolher $AC$ como base vertical dá a mesma resposta, pois a distância de $B$ ao eixo vertical é $3$."
      }
    ]
  },
  "11": {
    "intro": "Escolha o ângulo de referência. Ao trocar de ângulo agudo, os dois catetos trocam de papel.",
    "tip": "Verifique se a distância dada acompanha a inclinação ou a horizontal. Essa leitura decide entre seno e tangente no cálculo do desnível.",
    "sections": [
      {
        "title": "Três razões",
        "text": "Para ângulo agudo $\\alpha$, chame o cateto oposto de $o$, o adjacente de $a$ e a hipotenusa de $h$. Defina $\\displaystyle \\operatorname{sen}\\alpha=\\frac{o}{h}$, $\\displaystyle \\cos\\alpha=\\frac{a}{h}$ e $\\displaystyle \\operatorname{tg}\\alpha=\\frac{o}{a}$. A semelhança garante que dependam só do ângulo.\nCom $a=8$ e $h=17$, resulta $o=\\sqrt{17^2-8^2}=15$, logo $\\displaystyle \\operatorname{tg}\\alpha=\\frac{15}{8}$.\nSe a questão informa $\\displaystyle \\cos\\alpha=\\frac{12}{13}$ e hipotenusa $39$, associe a fração ao cateto adjacente. O tamanho real é três vezes o do triângulo de referência, logo $a=36$. Por Pitágoras, $o=\\sqrt{39^2-36^2}=\\sqrt{225}=15$.\nA área usa os dois catetos, que já são perpendiculares. Assim $\\displaystyle A=\\frac{36\\cdot15}{2}=270$ unidades quadradas. Como conferência, $\\displaystyle \\sin\\alpha=\\frac{15}{39}=\\frac{5}{13}$."
      },
      {
        "title": "Ângulos notáveis",
        "text": "Na ordem $30^\\circ,45^\\circ,60^\\circ$, os senos são $\\displaystyle \\frac{1}{2},\\frac{\\sqrt2}{2},\\frac{\\sqrt3}{2}$. Os cossenos seguem a ordem inversa. As tangentes são $\\displaystyle \\frac{\\sqrt3}{3},1,\\sqrt3$.\nPara reconstruir esses valores, divida um equilátero de lado $2$ pela altura e um quadrado de lado $1$ pela diagonal. Os triângulos obtidos têm lados $1,\\sqrt3,2$ e $1,1,\\sqrt2$.\nNo equilátero dividido ao meio, a altura também divide o ângulo de $60^\\circ$ em dois de $30^\\circ$. O lado oposto ao ângulo menor é a metade da base, de comprimento $1$. A hipotenusa mede $2$, o que explica $\\displaystyle \\sin30^\\circ=\\frac{1}{2}$.\nNo quadrado, a diagonal divide o ângulo reto ao meio. Para $45^\\circ$, os catetos coincidem e a tangente é $1$. Como a hipotenusa é $\\sqrt2$, o seno e o cosseno valem $\\displaystyle \\frac{1}{\\sqrt2}=\\frac{\\sqrt2}{2}$."
      },
      {
        "title": "Identidades",
        "text": "Dividir Pitágoras por $h^2$ dá $\\operatorname{sen}^2\\alpha+\\cos^2\\alpha=1$. Para ângulos agudos, escolha a raiz positiva. Se $\\displaystyle \\operatorname{sen}\\alpha=\\frac{8}{17}$, então $\\displaystyle \\cos\\alpha=\\sqrt{1-\\frac{64}{289}}=\\frac{15}{17}$.\nComo os ângulos agudos são complementares, $\\operatorname{sen}\\alpha=\\cos(90^\\circ-\\alpha)$. Por exemplo, $\\operatorname{sen}17^\\circ=\\cos73^\\circ$.\nSe a única informação for $\\displaystyle \\operatorname{tg}\\alpha=\\frac{7}{24}$, escolha catetos proporcionais a $7$ e $24$. A hipotenusa do triângulo de referência mede $\\sqrt{49+576}=25$. Assim $\\displaystyle \\sin\\alpha=\\frac{7}{25}$ e $\\displaystyle \\cos\\alpha=\\frac{24}{25}$.\nDividir o seno pelo cosseno recupera $\\displaystyle \\frac{7}{24}$. Sem um comprimento real, é possível determinar as razões, mas não uma única área."
      },
      {
        "title": "Rampas e cabos",
        "text": "Para comprimento inclinado $L$ e ângulo $\\theta$ com a horizontal, a subida é $L\\operatorname{sen}\\theta$ e a projeção horizontal é $L\\cos\\theta$.\nUm cabo a $45^\\circ$ alcança altura $5$ quando $\\displaystyle L=\\frac{5}{\\frac{\\sqrt2}{2}}=5\\sqrt2$. A projeção horizontal mede $5$.\nEm uma rampa de comprimento $14$ metros a $60^\\circ$ da horizontal, a projeção horizontal é $14\\cos60^\\circ=7$ metros e o desnível é $14\\sin60^\\circ=7\\sqrt3$ metros. Verifique $7^2+(7\\sqrt3)^2=196$.\nSe o ângulo for medido com a parede vertical, a altura passa a ser adjacente ao ângulo informado. Nesse caso, troque a razão ou use o ângulo complementar com o piso."
      },
      {
        "title": "Elevação, sombra e declive",
        "text": "Se $d$ é a distância horizontal, a diferença de alturas é $d\\operatorname{tg}\\theta$. Some a altura dos olhos para obter a altura total em terreno plano. Com $d=12$, $\\theta=45^\\circ$ e olhos a $1{,}6$ metro, o topo está a $13{,}6$ metros do solo.\nNa sombra de um poste, use o comprimento da sombra como $d$. Uma estrada que sobe $7$ metros em $50$ horizontais tem tangente $\\displaystyle \\frac{7}{50}=0{,}14$, ou declividade de $14\\%$.\nDuas observações permitem descobrir uma distância ausente. De um ponto no solo, o topo de uma torre é visto a $30^\\circ$. Após avançar $20$ metros na direção da base, a elevação passa a $60^\\circ$. Seja $x$ a distância final à base e $h$ a altura acima da linha dos olhos.\nA observação próxima dá $h=x\\sqrt3$. A distante dá $\\displaystyle h=\\frac{x+20}{\\sqrt3}$. Igualando e multiplicando por $\\sqrt3$, obtemos $3x=x+20$, logo $x=10$ e $h=10\\sqrt3$. Se os olhos estavam acima do solo, ainda falta acrescentar essa altura."
      },
      {
        "title": "Ciclo trigonométrico",
        "text": "Na circunferência de raio unitário centrada na origem, o ponto de ângulo $\\theta$ tem coordenadas $(\\cos\\theta,\\sin\\theta)$. Meça a partir do eixo horizontal positivo, no sentido anti-horário para ângulos positivos. Uma volta vale $360^\\circ=2\\pi$ radianos. Para passar de graus a radianos, multiplique por $\\displaystyle \\frac{\\pi}{180}$.\nPara $\\displaystyle 150^\\circ=\\frac{5\\pi}{6}$, use o ângulo de referência $30^\\circ$. O ponto fica no segundo quadrante, com abscissa negativa e ordenada positiva. Assim $\\displaystyle \\cos150^\\circ=-\\frac{\\sqrt3}{2}$ e $\\displaystyle \\sin150^\\circ=\\frac{1}{2}$. A tangente é $\\displaystyle -\\frac{\\sqrt3}{3}$.\nSeno e cosseno repetem os valores a cada volta. A tangente se repete a cada meia-volta e não existe quando o cosseno é zero. Ao deduzir o seno de um cosseno pelo quadrado, verifique o quadrante antes de escolher o sinal da raiz."
      }
    ]
  },
  "12": {
    "intro": "Nesta síntese, faça um esboço e indique o que se conserva em cada comparação, como ângulo, proporção ou área da base.",
    "tip": "Use as unidades para conferir a potência da razão de semelhança. Comprimentos, áreas e volumes respondem de maneiras diferentes à mesma ampliação.",
    "sections": [
      {
        "title": "Ângulos e proporções",
        "text": "Suplementares somam $180^\\circ$ e complementares somam $90^\\circ$, como os agudos de um triângulo retângulo. Na razão $p:q$, divida a soma por $p+q$ e multiplique cada parte pelo respectivo peso.\nNa razão $2:3$, os complementares medem $36^\\circ$ e $54^\\circ$. Em polígono regular convexo de $n$ lados, cada interno vale $\\displaystyle 180^\\circ-\\frac{360^\\circ}{n}$.\nUm polígono regular com ângulo interno de $150^\\circ$ tem externo de $30^\\circ$. Como as mudanças de direção completam uma volta, o número de lados é $\\displaystyle \\frac{360}{30}=12$. A soma interna dá uma verificação independente, pois $12\\cdot150^\\circ=(12-2)180^\\circ$."
      },
      {
        "title": "Paralelismo e escala",
        "text": "Se $DE$ é paralelo a $BC$, com $D,E$ em $AB,AC$, então $\\displaystyle \\frac{AD}{AB}=\\frac{AE}{AC}$. Com $AD=4$, $DB=6$ e $AC=20$, temos $AE=8$ e $EC=12$.\nPara razão linear $k$, perímetros variam por $k$ e áreas por $k^2$. Um quadrado de lado $s$ tem diagonal $s\\sqrt2$ por Pitágoras. Se a área fica $16$ vezes maior, a diagonal e o perímetro quadruplicam.\nPara calcular a área do trapézio sob a paralela do exemplo, use a razão linear $\\displaystyle \\frac{4}{10}=\\frac{2}{5}$. A área do triângulo junto ao vértice é $\\displaystyle \\frac{4}{25}$ da total. A faixa restante ocupa $\\displaystyle \\frac{21}{25}$. Se a área original for $150$, a faixa mede $126$.\nEm um triângulo retângulo, a altura à hipotenusa também cria triângulos semelhantes. Se a hipotenusa mede $25$ e uma projeção mede $9$, a outra mede $16$. A altura vale $\\sqrt{9\\cdot16}=12$."
      },
      {
        "title": "Faixas e setores",
        "text": "Uma faixa interna de largura $t$ em retângulo $a$ por $b$ ocupa $ab-(a-2t)(b-2t)$ quando sobra um centro retangular. Para $12$ por $9$ e largura $2$, são $108-8\\cdot5=68$ unidades quadradas.\nUm disco de diâmetro $d$ dividido em $n$ setores iguais dá área $\\displaystyle \\frac{\\pi(\\frac{d}{2})^2}{n}$ por setor. Para $d=18$ e $n=3$, são $27\\pi$ por setor.\nSe uma faixa de $68\\,\\mathrm m^2$ receber revestimento de placas com área de $0{,}25\\,\\mathrm m^2$, o mínimo por área é $\\displaystyle \\frac{68}{0{,}25}=272$ placas. Com oito por caixa, isso corresponde a $34$ caixas antes da margem para perdas.\nNuma planta de escala $1:100$, uma área desenhada de $68\\,\\mathrm{cm}^2$ representa $68\\cdot100^2\\,\\mathrm{cm}^2=68\\,\\mathrm m^2$. Elevar a escala ao quadrado é essencial para comparar áreas."
      },
      {
        "title": "Superfícies e volumes",
        "text": "Com base de área $B$ e altura $h$, um cilindro tem volume $Bh$ e um cone tem $\\displaystyle \\frac{Bh}{3}$. A superfície da esfera de raio $r$ mede $4\\pi r^2$. Um prisma de base com $n$ lados tem $2n$ arestas nas bases e $n$ laterais.\nUm cubo de aresta interna $3\\,\\mathrm m$ contém $27\\,\\mathrm m^3$. Com $40\\%$ da capacidade, contém $0{,}4\\cdot27\\cdot1000=10800$ litros.\nSe o nível de um tanque cilíndrico vertical de raio $1{,}5$ metro baixa $20$ centímetros, o volume retirado é $\\pi(1{,}5)^2\\cdot0{,}2=0{,}45\\pi$ metro cúbico, ou $450\\pi$ litros. A queda já mede a altura da camada retirada.\nNa ampliação de um modelo por fator $3$, as superfícies aumentam por $9$ e os volumes por $27$. Para conservar a capacidade, seria necessário ajustar pelo menos uma das dimensões."
      },
      {
        "title": "Pontos, retas e tangência",
        "text": "Substitua as coordenadas para decidir se um ponto pertence à reta. A vertical por $(u,v)$ é $x=u$. Uma circunferência de centro $(u,v)$ tangente ao eixo horizontal tem raio $|v|$, distância à reta $y=0$.\nSe $M$ é ponto médio de $AB$, então $B=2M-A$ coordenada a coordenada. Com $M=(3,-1)$ e $A=(4,2)$, resulta $B=(2,-4)$.\nPara a mediana que parte de $A=(1,6)$ em direção ao lado entre $B=(-2,0)$ e $C=(8,0)$, comece pelo ponto médio $M=(3,0)$. A distância procurada é $\\sqrt{(3-1)^2+(0-6)^2}=2\\sqrt{10}$.\nA reta da mediana tem inclinação $\\displaystyle \\frac{0-6}{3-1}=-3$ e equação $y=-3x+9$. Teste $A$ e $M$ na equação para verificar a construção."
      },
      {
        "title": "Reconstruir o triângulo",
        "text": "Se $\\displaystyle \\operatorname{tg}\\alpha=\\frac{p}{q}$ para $p,q>0$ e ângulo agudo, tome catetos oposto $p$ e adjacente $q$. Divida cada um por $\\sqrt{p^2+q^2}$ para achar seno e cosseno. Com $p=5,q=12$, a soma das razões é $\\displaystyle \\frac{17}{13}$.\nNo triângulo retângulo isósceles, cada cateto é a hipotenusa dividida por $\\sqrt2$. Para altura e sombra, $\\operatorname{tg}\\theta$ é altura dividida pelo avanço horizontal. Para $30^\\circ,45^\\circ,60^\\circ$, vale respectivamente $\\displaystyle \\frac{1}{\\sqrt3},1,\\sqrt3$.\nQuando o cosseno de um ângulo agudo é $\\displaystyle \\frac{4}{5}$ e a hipotenusa mede $30$, o cateto adjacente mede $24$. O oposto mede $\\sqrt{900-576}=18$. A área é $\\displaystyle \\frac{24\\cdot18}{2}=216$.\nPara transportar o raciocínio ao ciclo, uma reflexão do ponto no eixo vertical preserva a ordenada e troca o sinal da abscissa. Por isso $\\sin(180^\\circ-\\alpha)=\\sin\\alpha$ e $\\cos(180^\\circ-\\alpha)=-\\cos\\alpha$."
      }
    ]
  },
  "13": {
    "intro": "Pergunte se a regra soma uma quantidade fixa, multiplica por um fator ou combina termos anteriores. Depois separe o valor de uma etapa do total acumulado.",
    "tip": "Do primeiro ao último termo, o número de avanços é uma unidade menor que o número de termos.",
    "sections": [
      {
        "title": "Recorrência",
        "text": "Uma recorrência define termos por meio dos anteriores. Na convenção $F_1=F_2=1$, Fibonacci segue $F_n=F_{n-1}+F_{n-2}$ a partir do terceiro termo.\nA mesma regra com início $2,6$ dá $8,14,22,36$ em seguida. O sexto termo é $36$, contando os dois iniciais.\nUma convenção frequente usa $F_0=0$ e $F_1=1$. Nesse caso, $F_2=1$ e os termos coincidem com os da convenção anterior para índices positivos. Já uma lista cujo primeiro termo é $a_1=0$ desloca os índices. Anote sempre o índice sobre cada termo antes de contar posições.\nPara somar sem listar todos os termos, escreva $F_j=F_{j+2}-F_{j+1}$. Ao somar de $j=1$ até $n$, as parcelas internas se cancelam e sobra $F_{n+2}-F_2$. Assim, os seis primeiros termos iniciados em $1,1$ somam $F_8-1=21-1=20$."
      },
      {
        "title": "Progressão aritmética",
        "text": "Na PA, $a_{n+1}-a_n=r$, logo $a_n=a_1+(n-1)r$. Dados dois termos, $\\displaystyle r=\\frac{a_j-a_i}{j-i}$. Se $a_3=14$ e $a_7=34$, então $r=5$ e $a_1=14-2\\cdot5=4$.\nOs múltiplos positivos de $d>0$ formam uma PA iniciada em $d$. Até $N>0$, inclusive, há $\\displaystyle \\lfloor \\frac{N}{d}\\rfloor$ termos, usando o inteiro imediatamente abaixo ou igual ao quociente.\nCom um limite superior, isole o índice antes de arredondar. Na PA $11,18,25,\\ldots$, queremos $11+7(n-1)\\le100$. Então $\\displaystyle n\\le1+\\frac{89}{7}$, e o maior índice inteiro é $13$. O último termo aceito é $95$ e o próximo é $102$.\nPara contar de uma posição até outra, inclua as duas pontas. Do quarto ao décimo terceiro termo são $13-4+1=10$ termos.\nSe o problema for atingir uma meta, arredonde para cima. Um lote inicial de $11$ peças recebe $7$ por dia. Para alcançar pelo menos $100$, são necessários $\\displaystyle \\lceil\\frac{100-11}{7}\\rceil=13$ dias de acréscimos. Isso corresponde ao décimo quarto registro quando o primeiro registra o lote inicial."
      },
      {
        "title": "Interpolação e soma da PA",
        "text": "Ao inserir $k$ meios entre $a$ e $b$, criam-se $k+1$ intervalos. A razão é $\\displaystyle \\frac{b-a}{k+1}$. Entre $2$ e $18$, três meios dão passos de $4$ e termos internos $6,10,14$.\nEmparelhando os extremos, a média dos termos é $\\displaystyle \\frac{a_1+a_n}{2}$. Logo $\\displaystyle S_n=\\frac{n(a_1+a_n)}{2}$. Na sequência anterior, $\\displaystyle S_5=\\frac{5(2+18)}{2}=50$.\nTrês termos consecutivos podem ser escritos como $m-r,m,m+r$. Se a soma é $30$ e o produto é $840$, comece por $3m=30$, logo $m=10$. Use a diferença de quadrados no produto, $10(100-r^2)=840$.\nAssim, $100-r^2=84$, de onde $r^2=16$. A condição de PA crescente seleciona $r=4$ e os termos são $6,10,14$. Sem essa condição, a ordem inversa também satisfaz os dados."
      },
      {
        "title": "Progressão geométrica",
        "text": "Na PG, $a_{n+1}=qa_n$ e $a_n=a_1q^{n-1}$. Para $j>i$ e $a_i\\ne0$, $\\displaystyle q^{j-i}=\\frac{a_j}{a_i}$. Se $a_2=8$, $a_4=72$ e os termos são positivos, $q=\\sqrt9=3$.\nUma razão negativa alterna o sinal dos termos não nulos. Com $a_1=5$ e $q=-3$, obtemos $a_4=5(-3)^3=-135$.\nPara quatro termos positivos $a,aq,aq^2,aq^3$, coloque os fatores comuns em evidência. As somas do primeiro e do segundo par são $a(1+q)$ e $aq^2(1+q)$. Dividir a segunda soma pela primeira elimina $a$ e fornece $q^2$.\nSe as somas são $20$ e $180$, então $q^2=9$. A positividade dá $q=3$ e $\\displaystyle a=\\frac{20}{1+3}=5$. Os termos $5,15,45,135$ confirmam as duas somas."
      },
      {
        "title": "Somas geométricas finitas e infinitas",
        "text": "Subtrair $qS_n$ de $S_n$ cancela os termos internos. Para $q\\ne1$, $\\displaystyle S_n=\\frac{a_1(1-q^n)}{1-q}$. Para $q=1$, $S_n=na_1$. Assim, $\\displaystyle 2+6+18+54=\\frac{2(1-3^4)}{1-3}=80$.\nQuando $|q|<1$, $q^n$ tende a zero e $\\displaystyle S_\\infty=\\frac{a_1}{1-q}$. A soma de $8,4,2,\\ldots$ converge para $16$.\nNa direção inversa, se $S_\\infty=45$ e $\\displaystyle q=\\frac{2}{5}$, multiplique pelo denominador. O primeiro termo é $\\displaystyle a_1=45(1-\\frac{2}{5})=27$. O total que sobra após esse termo é $18$, igual a $\\displaystyle \\frac{2}{5}$ do total inicial.\nPara três termos positivos consecutivos, a relação $b^2=ac$ em $a,b,c$ implica $abc=b^3$. Se o produto é $216$ e a soma $21$, então $b=6$, $a+c=15$ e $ac=36$. Os extremos são as raízes de $t^2-15t+36=0$, ou $3$ e $12$. Em ordem crescente, a razão é $2$."
      }
    ]
  },
  "14": {
    "intro": "Separe o cálculo de uma entrada da matriz do cálculo de seu determinante. O primeiro usa índices, o segundo depende de toda a matriz quadrada.",
    "tip": "Multiplicar uma linha por um número afeta o determinante uma vez. Multiplicar a matriz inteira afeta cada linha.",
    "sections": [
      {
        "title": "Índices e simetria",
        "text": "Em $A=(a_{ij})$, o primeiro índice identifica a linha e o segundo a coluna. Com $a_{ij}=2i+j^2$, $a_{23}=4+9=13$.\nA transposta troca linhas por colunas. Se $A=A^T$, então $a_{ij}=a_{ji}$. Assim, $a_{12}=3x-1$ e $a_{21}=8$ exigem $x=3$ numa matriz simétrica.\nPara montar uma matriz quadrada de ordem três definida por $m_{ij}=j^2-i+1$, fixe primeiro $i=1$ e percorra $j=1,2,3$. Obtenha $1,4,9$. Aumentar o índice da linha em uma unidade reduz todas as entradas em um.\nAs linhas seguintes são $(0,3,8)$ e $(-1,2,7)$. A diferença constante antecipa uma dependência entre linhas, útil antes de desenvolver o determinante."
      },
      {
        "title": "Produto de matrizes",
        "text": "Se $A$ é $m\\times n$ e $B$ é $n\\times p$, então $AB$ é $m\\times p$, com $(AB)_{ij}=\\sum_{k=1}^n a_{ik}b_{kj}$. A ordem dos fatores importa.\nPara linha $(2,-3,4)$ e coluna com entradas $5,1,-2$, a entrada do produto é $10-3-8=-1$.\nConsidere $\\displaystyle A=\\begin{pmatrix}1&2\\\\0&-1\\end{pmatrix}$ e $\\displaystyle B=\\begin{pmatrix}3&1\\\\2&4\\end{pmatrix}$. Para a primeira linha de $AB$, use a linha $(1,2)$ com cada coluna de $B$. Saem $1\\cdot3+2\\cdot2=7$ e $1\\cdot1+2\\cdot4=9$.\nRepita com $(0,-1)$ e obtenha $\\displaystyle AB=\\begin{pmatrix}7&9\\\\-2&-4\\end{pmatrix}$. Já a primeira entrada de $BA$ vale $3\\cdot1+1\\cdot0=3$, confirmando que a ordem pode mudar o resultado."
      },
      {
        "title": "Determinante e singularidade",
        "text": "Para linhas $(a,b)$ e $(c,d)$, o determinante é $ad-bc$. Uma matriz quadrada é singular quando seu determinante é zero. Com linhas $(t,6)$ e $(2,4)$, a singularidade exige $4t-12=0$, ou $t=3$.\nEm matriz triangular superior ou inferior, multiplique as entradas da diagonal principal. Para $-1,5,-6$, resulta $30$.\nQuando o parâmetro aparece em várias entradas, o determinante pode ser quadrático. Para $\\displaystyle A=\\begin{pmatrix}k&2\\\\8&k\\end{pmatrix}$, $D=k^2-16=(k-4)(k+4)$. Há dois valores singulares, $4$ e $-4$. Para todos os demais reais existe inversa."
      },
      {
        "title": "Operações elementares",
        "text": "Trocar duas linhas muda o sinal do determinante. Multiplicar uma linha por $k$ multiplica o determinante por $k$. Somar a uma linha um múltiplo de outra preserva o valor.\nSe o determinante era $-6$, uma troca seguida de uma soma desse tipo deixa $6$. Para uma matriz de ordem $n$, $\\det(kA)=k^n\\det A$.\nRetome as linhas da matriz definida por $m_{ij}=j^2-i+1$. A relação $L_1-2L_2+L_3=0$ significa que uma linha pode ser escrita como combinação das outras. Fazendo $L_3\\leftarrow L_3+L_1$ e depois $L_3\\leftarrow L_3-2L_2$, obtém-se uma linha nula sem alterar o determinante. Portanto ele é zero.\nEsse argumento também funciona em ordem três para $m_{ij}=u_i+v_j$. As linhas são combinações do vetor $(v_1,v_2,v_3)$ e de $(1,1,1)$. Três vetores gerados por apenas dois são dependentes."
      },
      {
        "title": "Produto e inversa",
        "text": "Para quadradas de mesma ordem, $\\det(AB)=\\det A\\det B$. Como $AA^{-1}=I$ e $\\det I=1$, temos $\\displaystyle \\det(A^{-1})=\\frac{1}{\\det A}$ se $A$ for invertível.\nCom $\\det A=-2$ e $\\det B=9$, segue $\\displaystyle \\det(A^{-1}B)=\\frac{9}{-2}=-\\frac{9}{2}$. A transposta conserva o determinante.\nPara calcular a inversa da matriz com linhas $(a,b),(c,d)$ e $D=ad-bc\\ne0$, troque os termos da diagonal principal, inverta os sinais dos demais e divida por $D$. A fórmula é $\\displaystyle A^{-1}=\\frac{1}{D}\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix}$.\nSe $\\displaystyle A=\\begin{pmatrix}3&2\\\\1&2\\end{pmatrix}$, então $D=4$ e $\\displaystyle A^{-1}=\\frac{1}{4}\\begin{pmatrix}2&-2\\\\-1&3\\end{pmatrix}$. Para conferir a primeira linha do produto $AA^{-1}$, calcule $\\displaystyle \\frac{6-2}{4}=1$ e $\\displaystyle \\frac{-6+6}{4}=0$."
      },
      {
        "title": "Expansão por cofatores",
        "text": "No determinante de ordem três, escolha uma linha com zeros. Cada parcela é a entrada multiplicada por $(-1)^{i+j}$ e pelo determinante da matriz que resta ao retirar a linha $i$ e a coluna $j$. Na primeira linha, os sinais são $+,-,+$.\nPara $\\displaystyle M=\\begin{pmatrix}2&0&1\\\\1&3&4\\\\0&2&5\\end{pmatrix}$, o termo central desaparece. O primeiro menor vale $3\\cdot5-4\\cdot2=7$ e o último vale $1\\cdot2-3\\cdot0=2$. Logo $\\det M=2\\cdot7+1\\cdot2=16$. Um determinante não nulo confirma a independência das linhas."
      }
    ]
  },
  "15": {
    "intro": "Um sistema pede valores que satisfaçam todas as equações ao mesmo tempo. Escolha a operação que elimina uma incógnita ou produz diretamente a expressão solicitada.",
    "tip": "Um determinante nulo exclui a solução única no sistema quadrado. Ainda é preciso distinguir contradição de redundância.",
    "sections": [
      {
        "title": "Modelagem",
        "text": "Represente os dois tipos por $x,y$. Registre a quantidade total $x+y=N$ e o valor $ax+by=T$. Uma penalidade entra com sinal negativo.\nEm $15$ itens com $3$ pontos por acerto e perda de $2$ por erro, uma pontuação de $25$ exige $3x-2(15-x)=25$. Assim $5x=55$, ou $11$ acertos e $4$ erros.\nNum problema com dois preços, obtenha primeiro o custo mínimo de referência. Se foram vendidos $45$ ingressos de $8$ ou $13$ reais, com arrecadação de $450$, o custo de todos a $8$ seria $360$. Cada ingresso mais caro acrescenta $5$.\nPortanto há $\\displaystyle \\frac{450-360}{5}=18$ ingressos caros e $45-18=27$ baratos. Confirme as duas informações, $18+27=45$ e $18\\cdot13+27\\cdot8=450$. Uma resposta fracionária exigiria revisar o modelo ou os dados."
      },
      {
        "title": "Eliminação",
        "text": "Somar a uma equação um múltiplo de outra preserva as soluções. Em $2x+y=13$ e $x-y=2$, somar dá $3x=15$. Logo $x=5$ e $y=3$.\nSe os primeiros membros são $x+y$, $y+z$ e $x+z$, sua soma vale $2(x+y+z)$. Para achar apenas o total, divida a soma dos segundos membros por dois.\nSe os coeficientes ainda não se cancelam, multiplique as linhas por fatores convenientes. Para $3x+2y=16$ e $5x-3y=14$, triplique a primeira e duplique a segunda. As novas linhas são $9x+6y=48$ e $10x-6y=28$.\nSomando, $19x=76$, logo $x=4$. Volte à primeira equação e obtenha $2y=4$, ou $y=2$. Para uma expressão pedida, como $x-2y$, substitua ao final, obtendo zero."
      },
      {
        "title": "Escalonamento",
        "text": "Na matriz aumentada, a última coluna contém os termos independentes. Troque linhas, multiplique uma linha por constante não nula ou some a ela um múltiplo de outra até obter zeros abaixo dos pivôs.\nEm $x+y+z=11$, $y-2z=1$ e $3z=6$, comece pela última linha. Resultam $z=2$, depois $y=5$ e finalmente $x=4$.\nPara construir a forma escalonada, parta de $x+y+z=6$, $2x+3y+z=11$ e $x+2y+3z=14$. Subtraia duas vezes a primeira linha da segunda e uma vez a primeira da terceira. Sobram $y-z=-1$ e $y+2z=8$.\nSubtraia a nova segunda da terceira para obter $3z=9$. Daí $z=3$, $y=2$ e $x=1$. Na matriz aumentada, aplique cada operação também à última coluna."
      },
      {
        "title": "Classificação",
        "text": "Um sistema possível e determinado tem solução única. Um possível e indeterminado tem infinitas soluções reais. Um impossível apresenta contradição como $0=3$. A igualdade $0=0$ apenas indica uma linha redundante.\nPara $x-2y=3$ e $2x-4y=b$, a segunda é o dobro da primeira quando $b=6$, deixando uma variável livre. Qualquer outro $b$ produz contradição.\nPara dois parâmetros, separe os casos sem dividir por uma expressão que pode zerar. Nas equações $x+y=4$ e $2x+ky=b$, elimine $x$ pela operação $L_2\\leftarrow L_2-2L_1$. Resta $(k-2)y=b-8$.\nSe $k\\ne2$, há solução única. Se $k=2$ e $b=8$, a segunda equação desaparece e as soluções são $(4-t,t)$ para $t\\in\\mathbb R$. Com $k=2$ e $b\\ne8$, a igualdade é impossível."
      },
      {
        "title": "Cramer e parâmetros",
        "text": "Em $AX=B$ quadrado, se $D=\\det A\\ne0$, a solução única tem $\\displaystyle x_j=\\frac{D_j}{D}$, com $D_j$ obtido trocando a coluna da incógnita por $B$. Se $D=-6$ e $D_y=9$, então $\\displaystyle y=-\\frac{3}{2}$.\nPara linhas $(k,3)$ e $(2,2)$, $D=2k-6$. Analise separadamente $k=3$, único caso em que Cramer não se aplica.\nEm $2x+3y=12$ e $x-y=1$, o determinante principal é $D=2(-1)-3\\cdot1=-5$. Substitua a coluna de $x$ pelos termos $12,1$, obtendo $D_x=12(-1)-3\\cdot1=-15$. Substitua a de $y$ na matriz original, dando $D_y=2\\cdot1-12\\cdot1=-10$.\nDivida separadamente por $D$. Resultam $x=3$ e $y=2$. As contas recuperam $2\\cdot3+3\\cdot2=12$ e $3-2=1$."
      },
      {
        "title": "Sistemas homogêneos",
        "text": "Se $B=0$, a solução nula sempre existe. Com $n$ incógnitas e posto $r$ igual ao número de pivôs da matriz dos coeficientes, há $n-r$ variáveis livres. Para uma matriz quadrada de determinante não nulo, todos os pivôs existem e só a solução nula é possível.\nPor exemplo, $x-2y+z=0$ e $y+z=0$ têm dois pivôs e três incógnitas. Tome $z=t$. A segunda equação fornece $y=-t$. A primeira dá $x=2y-z=-3t$. As soluções são $(-3t,-t,t)$ para todo $t$ real.\nA escolha $t=0$ produz a solução nula. Qualquer outro valor fornece uma solução não nula, mostrando por que a presença de uma variável livre em sistema homogêneo real implica infinitas soluções."
      },
      {
        "title": "Equações matriciais",
        "text": "Para resolver $AX=B$ com $A$ invertível, multiplique à esquerda por $A^{-1}$ e obtenha $X=A^{-1}B$. Já em $XA=B$, multiplique à direita, obtendo $X=BA^{-1}$. Manter a ordem dos fatores é indispensável.\nSe $\\displaystyle A=\\begin{pmatrix}2&1\\\\1&1\\end{pmatrix}$ e $\\displaystyle B=\\begin{pmatrix}7&4\\\\5&3\\end{pmatrix}$, cada coluna de $X$ em $AX=B$ resolve um sistema com os mesmos coeficientes. Para a primeira, $2x+y=7$ e $x+y=5$, logo $x=2$ e $y=3$.\nNa segunda, $2u+v=4$ e $u+v=3$, de onde $u=1$ e $v=2$. Reúna as soluções em colunas, $\\displaystyle X=\\begin{pmatrix}2&1\\\\3&2\\end{pmatrix}$. Multiplicar $A$ por $X$ reproduz as duas colunas de $B$."
      }
    ]
  }
};
