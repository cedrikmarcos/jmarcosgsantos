window.THEORY = {
  "1": {
    "intro": "Identifique o conjunto numérico e traduza expressões como “sem sobras” e “dos que restaram” antes de calcular.",
    "tip": "Teste o resultado na divisão original. Com dividendos negativos, o resto ainda precisa ser não negativo.",
    "sections": [
      {
        "title": "Números e representações",
        "text": "Vale $\\mathbb N\\subset\\mathbb Z\\subset\\mathbb Q\\subset\\mathbb R$. Racionais são razões de inteiros com denominador não nulo. Sua escrita decimal termina ou se torna periódica. Os demais reais são irracionais.\nPara $x=0{,}2\\overline7$, subtraia as escritas com caudas iguais. De $100x-10x=25$ resulta $x=5/18$. Para comparar frações, use um denominador comum positivo."
      },
      {
        "title": "Frações e potências",
        "text": "Se $1/4$ saiu e depois saiu $2/5$ do restante, ficou $(3/4)(3/5)=9/20$ do total. Cada etapa muda a base de cálculo.\nPotências precedem produtos e divisões, que precedem somas e subtrações. Assim, $-4^2=-16$ e $(-4)^2=16$. Em notação científica, ajuste $1\\le |a|<10$ em $a\\cdot10^n$. Por exemplo, $25\\cdot10^{-6}=2{,}5\\cdot10^{-5}$."
      },
      {
        "title": "Divisão e ciclos",
        "text": "Para divisor $d>0$, escreva $a=dq+r$, com $0\\le r<d$. Assim, $-23=5(-5)+2$. Entre $A$ e $B$, inclusive, há $\\lfloor B/d\\rfloor-\\lfloor(A-1)/d\\rfloor$ múltiplos de $d$ para extremos inteiros. O piso arredonda para baixo.\nNas potências positivas de $4$ módulo $7$, os restos são $4,2,1$ e se repetem. Como $20=6\\cdot3+2$, o resto de $4^{20}$ é $2$."
      },
      {
        "title": "Critérios e primos",
        "text": "Para divisibilidade por $3$ ou $9$, teste a soma dos algarismos. Para $4$, teste os dois últimos algarismos juntos. Para $11$, teste a soma alternada, inclusive se der zero. Para $2$ ou $5$, basta testar o último algarismo.\nUm primo tem exatamente dois divisores positivos. Se $n>1$ é composto, algum primo até $\\sqrt n$ o divide. Em $n=\\prod p_i^{e_i}$ com primos distintos, cada expoente de um divisor varia de $0$ a $e_i$. Assim, $28=2^2\\cdot7$ tem $3\\cdot2=6$ divisores."
      },
      {
        "title": "Agrupamentos e períodos",
        "text": "O MDC usa os menores expoentes comuns da fatoração e dá a maior medida que divide todas as quantidades. O MMC usa os maiores expoentes de todos os primos e dá a primeira coincidência positiva de ciclos iniciados juntos.\nPara $18$ e $24$, o MDC é $6$ e o MMC é $72$. Para dois positivos, $\\mathrm{MDC}(a,b)\\mathrm{MMC}(a,b)=ab$. Se as divisões por ambos deixam o mesmo resto $r$, então $n-r$ é múltiplo do MMC."
      },
      {
        "title": "Quadrados e raízes",
        "text": "Um inteiro positivo é quadrado perfeito quando todos os expoentes primos são pares. Multiplique $45=3^2\\cdot5$ por $5$ para obter $225$. Daí $\\sqrt{45}=3\\sqrt5$ é irracional e, por $36<45<49$, fica entre $6$ e $7$."
      },
      {
        "title": "Zeros finais",
        "text": "Cada zero final consome um fator $10=2\\cdot5$. Em $n!=1\\cdot2\\cdots n$ sobram fatores $2$. Conte os fatores $5$ por $\\sum_{j\\ge1}\\lfloor n/5^j\\rfloor$. Em $32!$, há $6+1=7$ zeros, pois o múltiplo de $25$ contribui duas vezes."
      }
    ]
  },
  "2": {
    "intro": "A mesma expressão pode definir funções com propriedades diferentes quando se muda o conjunto de partida ou o de chegada.",
    "tip": "Para verificar se um valor pertence à imagem, resolva a equação correspondente e confira se a entrada encontrada é permitida.",
    "sections": [
      {
        "title": "Função e igualdade",
        "text": "Em $f:A\\to B$, cada elemento do domínio $A$ recebe exatamente uma saída em $B$, o contradomínio. Em uma lista de pares, confira todas as primeiras coordenadas. Saídas podem se repetir.\nDuas funções iguais têm os mesmos domínio e contradomínio e coincidem em cada entrada. Para polinômios em $\\mathbb R$, compare coeficientes após expandir. A expressão $(x^2-16)/(x-4)$ se reduz a $x+4$ apenas em $x\\ne4$."
      },
      {
        "title": "Domínio máximo real",
        "text": "Exija denominadores não nulos, radicandos de raízes pares não negativos e argumentos de logaritmos positivos. Faça a interseção das condições. Multiplicar uma desigualdade por número negativo inverte a ordem.\nEm $\\sqrt{8-2x}/(x+1)$, valem $x\\le4$ e $x\\ne-1$. Em $1/\\sqrt{x^2-25}$, é preciso $x^2>25$, portanto $x<-5$ ou $x>5$."
      },
      {
        "title": "Valores atingidos",
        "text": "A imagem é $\\{f(x):x\\in A\\}$. Em conjuntos finitos conte apenas saídas distintas. Em intervalos, verifique extremos, mudanças de sentido e inclusão dos limites.\nEm $[-3,1)$, a função $x^2$ atinge todos os valores em $[0,9]$, inclusive $1$, pois $-1$ pertence ao domínio. Já $7-2x$ percorre $(5,13]$."
      },
      {
        "title": "Teste de pré-imagem",
        "text": "Para $y=5+2/x$, obtemos $x=2/(y-5)$ quando $y\\ne5$. Essa entrada nunca é nula. Como $2/x$ nunca vale zero, a imagem é $\\mathbb R\\setminus\\{5\\}$.\nPara $y=k+a(x-h)^2$ com $a>0$ em todo o eixo real, o mínimo é $k$ e todo $y\\ge k$ tem pré-imagem $h+\\sqrt{(y-k)/a}$."
      },
      {
        "title": "Injeção, sobrejeção e bijeção",
        "text": "Uma função é injetiva se $f(u)=f(v)$ implica $u=v$. É sobrejetiva se a imagem coincide com o contradomínio. É bijetiva quando cada elemento do destino tem exatamente uma pré-imagem.\nA regra $n\\mapsto3n$ é injetiva em $\\mathbb Z$, mas só cobre os múltiplos de $3$. Em $\\mathbb R\\to\\mathbb R$, $ax+b$ é bijetiva se e somente se $a\\ne0$. Para uma parábola, escolha um único ramo e seu conjunto de saídas para obter uma bijeção."
      },
      {
        "title": "Contagem de funções",
        "text": "Com $m$ entradas e $n$ destinos há $n^m$ funções. Para injeções, há $n(n-1)\\cdots(n-m+1)$ escolhas se $m\\le n$. Com mais entradas que destinos, haverá repetição. Com menos, faltará alguma saída.\nDuas entradas e seis destinos permitem $6\\cdot5=30$ injeções. Entre conjuntos de mesmo tamanho $n$, cada bijeção corresponde a uma das $n!$ ordenações."
      }
    ]
  },
  "3": {
    "intro": "Observe em que ordem as operações atuam e como cada transformação altera o gráfico.",
    "tip": "Antes de aceitar uma raiz, substitua-a na expressão original. Um cancelamento pode esconder um ponto excluído.",
    "sections": [
      {
        "title": "Composição",
        "text": "Em $(f\\circ g)(x)=f(g(x))$, aplique primeiro $g$. Exija $x$ no domínio de $g$ e $g(x)$ no domínio de $f$.\nCom $f(t)=t+4$ e $g(t)=t^2-1$, temos $(f\\circ g)(2)=7$ e $(g\\circ f)(2)=35$. Para zerar a segunda composição, resolva $(x+4)^2=1$, o que dá $-5$ ou $-3$."
      },
      {
        "title": "Função inversa",
        "text": "Uma bijeção admite inversa que desfaz a correspondência. Vale $f^{-1}(f(x))=x$. Para obter $f^{-1}(y)$, isole a entrada em $y=f(x)$.\nSe $y=(3x-4)/5$, então $x=(5y+4)/3$. Logo, $f^{-1}(1)=3$, pois $f(3)=1$. O recíproco $1/f(x)$ é uma operação diferente."
      },
      {
        "title": "Paridade",
        "text": "Em domínio simétrico em relação a zero, uma função par satisfaz $f(-x)=f(x)$ e seu gráfico é simétrico em relação ao eixo vertical. Uma ímpar satisfaz $f(-x)=-f(x)$, com simetria central na origem. Se definida em zero, a ímpar tem $f(0)=0$.\nA função $x^4-3x^2$ é par e $x^5+4x$ é ímpar. Já $x^2+x$ assume $2$ e $0$ em $1$ e $-1$, portanto não tem nenhuma dessas paridades."
      },
      {
        "title": "Monotonia",
        "text": "Para $u<v$, uma função estritamente crescente satisfaz $f(u)<f(v)$ e uma estritamente decrescente satisfaz $f(u)>f(v)$. Na afim $ax+b$, o sinal de $a$ decide o sentido. Se $a=0$, ela é constante.\nA parábola $a(x-h)^2+k$ com $a>0$ decresce até $h$ e cresce de $h$ em diante. Com $a<0$, invertem-se os sentidos. O vértice pertence aos dois intervalos máximos."
      },
      {
        "title": "Zeros e sinal",
        "text": "Liste os zeros do numerador e os pontos proibidos pelo denominador. Separe a reta nesses valores e teste o sinal em cada intervalo. Um fator com multiplicidade par conserva o sinal ao atravessar sua raiz.\nEm $(x-1)(x+6)$, o produto é negativo em $(-6,1)$, onde os sinais são opostos. Em $(x^2-36)/(x+6)$, só $6$ é zero, pois $-6$ é proibido."
      }
    ]
  },
  "4": {
    "intro": "Relacione cada coeficiente ao que ele controla no gráfico e no problema.",
    "tip": "Diferencie a entrada que maximiza a função do valor máximo atingido. A pergunta determina qual coordenada do vértice usar.",
    "sections": [
      {
        "title": "Constante, linear e afim",
        "text": "Na forma $f(x)=ax+b$, $b=f(0)$ é a parcela fixa. Se $a=0$, a função é constante. Com $b=0$, a regra linear $f(x)=ax$ expressa proporcionalidade direta.\nSe $f(x)=(3k+6)x-1$, a constância exige $k=-2$. Se uma função linear leva $5$ em $20$, o fator é $20/5=4$ e ela leva $9$ em $36$."
      },
      {
        "title": "Taxa de variação",
        "text": "Por dois pontos de abscissas distintas, a inclinação é $a=(y_2-y_1)/(x_2-x_1)$. Obtenha $b=y_1-ax_1$.\nUma corrida custa $14$ reais por $2$ quilômetros e $26$ por $5$. O acréscimo por quilômetro é $12/3=4$, e o custo fixo é $14-8=6$. Para um total de $38$, a distância é $(38-6)/4=8$ quilômetros."
      },
      {
        "title": "Vértice e concavidade",
        "text": "Para $f(x)=ax^2+bx+c$, com $a\\ne0$, defina $\\Delta=b^2-4ac$. O vértice tem $x_v=-b/(2a)$ e $y_v=-\\Delta/(4a)$. Há mínimo quando $a>0$ e máximo quando $a<0$.\nEm $-2x^2+8x+1=-2(x-2)^2+9$, o quadrado é não negativo, portanto o máximo vale $9$ em $x=2$."
      },
      {
        "title": "Raízes e parâmetros",
        "text": "As raízes são $(-b\\pm\\sqrt\\Delta)/(2a)$. Se $\\Delta>0$, há duas reais distintas. Se $\\Delta=0$, há uma dupla. Se $\\Delta<0$, não há raízes reais. Pela expansão de $a(x-r)(x-s)$, temos $r+s=-b/a$ e $rs=c/a$.\nEm $2x^2-12x+m=0$, a raiz dupla exige $144-8m=0$, logo $m=18$. A soma das raízes, contando a repetição, é $6$."
      },
      {
        "title": "Módulo como distância",
        "text": "Para $c>0$, $|u|=c$ equivale a $u=c$ ou $u=-c$. Se $c=0$, basta $u=0$. Com $c<0$, não há solução.\nEm $|5-3x|=7$, os dois casos dão $x=-2/3$ e $x=4$. Compare os resultados depois de resolver ambos."
      },
      {
        "title": "Resto e fator",
        "text": "Ao dividir $P(x)$ por $x-r$, escreve-se $P(x)=(x-r)Q(x)+R$. Avaliando em $r$, fica $R=P(r)$. Há divisão exata quando esse valor é zero.\nSe $x+4$ divide $x^2+x+k$, então $16-4+k=0$ e $k=-12$. O sinal trocado vem de resolver $x+4=0$."
      }
    ]
  },
  "5": {
    "intro": "Exponencial e logaritmo são funções inversas. A base determina em que sentido ordenar os valores.",
    "tip": "Antes de juntar logaritmos, registre a positividade de cada argumento. Um produto positivo pode esconder dois fatores negativos.",
    "sections": [
      {
        "title": "Potências e crescimento",
        "text": "Para $a>0$, $a^u a^v=a^{u+v}$, $(a^u)^v=a^{uv}$ e $a^{-v}=1/a^v$. Com $a\\ne1$, o gráfico de $a^x$ passa por $(0,1)$, assume apenas valores positivos e se aproxima do eixo horizontal em uma direção.\nUma quantidade inicial de $12$ que quadruplica a cada etapa atinge $12\\cdot4^3=768$ no quarto registro, contando a quantidade inicial como primeira."
      },
      {
        "title": "Igualar bases",
        "text": "Se $a>0$ e $a\\ne1$, então $a^u=a^v$ implica $u=v$. Para $a>1$, a função cresce. Para $0<a<1$, decresce, invertendo a ordem ao comparar expoentes.\nEm $5^{x-2}=125$, resulta $x-2=3$ e $x=5$. Em $(1/4)^x<16=(1/4)^{-2}$, resulta $x>-2$."
      },
      {
        "title": "Definição de logaritmo",
        "text": "Para $a>0$, $a\\ne1$ e $u>0$, $\\log_a u=v$ significa $a^v=u$. O gráfico passa por $(1,0)$ e tem o eixo vertical como assíntota. Assim, $\\log_5(1/25)=-2$. Se $\\log_a16=2$, a base válida é $4$.\nO domínio de $\\log_4(7-2x)$ exige $7-2x>0$, ou $x<7/2$."
      },
      {
        "title": "Operações e equações",
        "text": "Para argumentos positivos na mesma base, $\\log_a(uv)=\\log_a u+\\log_a v$, $\\log_a(u/v)=\\log_a u-\\log_a v$ e $\\log_a(u^r)=r\\log_a u$.\nEm $\\log_5 x+\\log_5(x-1)=\\log_5 12$, exija $x>1$. Então $x^2-x-12=0$ fornece $4$ e $-3$. Só $4$ pertence ao domínio."
      },
      {
        "title": "Inequações logarítmicas",
        "text": "O logaritmo segue a monotonia da exponencial de mesma base. Compare com $\\log_a(a^k)=k$ e intercepte com o domínio.\nEm $\\log_{1/4}(x+1)\\ge1$, obtemos $0<x+1\\le1/4$, portanto $-1<x\\le-3/4$."
      },
      {
        "title": "Quocientes e distâncias",
        "text": "Em uma fração algébrica, marque zeros e pontos proibidos e teste os sinais. Por exemplo, $(x+2)/(x-6)\\le0$ vale em $[-2,6)$. Não multiplique pelo denominador sem saber seu sinal.\nPara $r>0$, $|x-c|<r$ descreve $c-r<x<c+r$. Assim, $|x+1|<2$ equivale a $-3<x<1$."
      }
    ]
  },
  "6": {
    "intro": "Nesta revisão, determine primeiro a natureza do resultado pedido. Uma medida, uma quantidade de peças e um conjunto de soluções exigem leituras diferentes.",
    "tip": "Ao contar soluções inteiras, desenhe o intervalo com extremos abertos ou fechados e conte somente os inteiros incluídos.",
    "sections": [
      {
        "title": "Divisores e múltiplos",
        "text": "Para cortar sem perda com comprimento máximo, use o MDC, produto dos primos comuns com menores expoentes. Com fitas de $30$ e $45$ unidades, a medida é $15$ e o total é $30/15+45/15=5$ pedaços.\nO MMC usa todos os primos com maiores expoentes. Se ele vale $m$, o primeiro múltiplo estritamente acima de $L$ é $m(\\lfloor L/m\\rfloor+1)$. Para $m=12$ e $L=48$, resulta $60$."
      },
      {
        "title": "Ciclos e recíprocos",
        "text": "No último algarismo das potências de $7$, o ciclo é $7,9,3,1$. Como $24$ é múltiplo de $4$, use a última posição do ciclo.\nSe $x=0{,}\\overline{27}$, então $100x-x=27$, logo $x=3/11$. Seu inverso multiplicativo é $11/3$, pois o produto vale $1$."
      },
      {
        "title": "Domínio, imagem e igualdade",
        "text": "A raiz par admite radicando zero. Por isso $\\sqrt{16-x^2}$ exige $-4\\le x\\le4$. Como $|x|$ percorre $[0,\\infty)$, $6-2|x|$ percorre $(-\\infty,6]$.\nSobrejeção exige cobrir cada elemento do contradomínio, logo são necessárias pelo menos tantas entradas quanto saídas distintas. Para comparar polinômios em todo o eixo real, expanda os produtos e iguale coeficientes de cada potência."
      },
      {
        "title": "Ler entradas e compor",
        "text": "Se $f(2t+1)=t-4$, para achar $f(7)$ resolva $2t+1=7$. Assim $t=3$ e $f(7)=-1$. Na bijeção, $f^{-1}(f(u))=u$.\nA identidade $f(-x)=-f(x)$ caracteriza a paridade ímpar em domínio simétrico. Para estudar $f(g(x))$, acompanhe a ordem de duas entradas. Cada função decrescente inverte essa ordem, então duas inversões a preservam."
      },
      {
        "title": "Retas e extremos",
        "text": "Dados dois pontos, obtenha $a=\\Delta y/\\Delta x$, $b=y-ax$ e, para $a\\ne0$, o zero $-b/a$.\nCom perímetro fixo $P$, os lados de um retângulo são $x$ e $P/2-x$. A área é $P^2/16-(x-P/4)^2$, máxima quando os lados são iguais. Para $P=28$, o lado ótimo é $7$ e a área é $49$."
      },
      {
        "title": "Fatores e contagem de raízes",
        "text": "O grau do produto de polinômios não nulos é a soma dos graus. Para $|u|=c>0$, resolva $u=\\pm c$. Em $|x^2-2|=3$, só $x^2=5$ tem raízes reais, pois $x^2=-1$ é impossível.\nPara $(x+1)(x-4)\\le0$, os fatores têm sinais opostos ou algum vale zero. O intervalo $[-1,4]$ contém $4-(-1)+1=6$ inteiros."
      },
      {
        "title": "Expoentes e logaritmos",
        "text": "Use $a^{u+v}=a^ua^v$ e $a^{-u}=1/a^u$. Se $9^x=5$, então $3^{2x+2}=9\\cdot5=45$. Em $3^{t-1}\\le1/9$, a base crescente dá $t-1\\le-2$, ou $t\\le-1$.\nPara argumentos positivos, a diferença de logaritmos de mesma base é o logaritmo da razão. Por exemplo, $\\log_2 40-\\log_2 5=\\log_2 8=3$."
      }
    ]
  },
  "7": {
    "intro": "Marque no desenho os ângulos iguais, as paralelas e os lados correspondentes. Essas marcas indicam quando usar uma soma, uma proporção ou uma relação métrica.",
    "tip": "Na proporção, mantenha a ordem dos lados correspondentes. Misturar uma parte com o comprimento total altera a razão.",
    "sections": [
      {
        "title": "Ângulos nas paralelas",
        "text": "Ângulos complementares somam $90^\\circ$ e suplementares somam $180^\\circ$. Entre paralelas cortadas por uma transversal, os alternos internos são iguais e os colaterais internos são suplementares. Correspondentes também são iguais.\nSe um ângulo interno mede $68^\\circ$, o colateral interno mede $180^\\circ-68^\\circ=112^\\circ$."
      },
      {
        "title": "Triângulos",
        "text": "Os três ângulos internos somam $180^\\circ$. Um ângulo externo suplementar de um interno mede a soma dos outros dois internos. No isósceles, lados iguais se opõem a ângulos iguais.\nSe o ângulo entre os lados iguais mede $44^\\circ$, cada ângulo da base mede $(180^\\circ-44^\\circ)/2=68^\\circ$. Um externo na base mede $44^\\circ+68^\\circ=112^\\circ$."
      },
      {
        "title": "Existência de um triângulo",
        "text": "Dados lados positivos $a,b$, o terceiro deve satisfazer $|a-b|<c<a+b$. A igualdade colocaria os três vértices na mesma reta.\nPara $7$ e $11$, resulta $4<c<18$. Se a medida for inteira, a menor é $5$ e a maior é $17$."
      },
      {
        "title": "Semelhança e sombras",
        "text": "Dois pares de ângulos correspondentes iguais garantem semelhança. Se a razão entre lados correspondentes é $k$, o perímetro é multiplicado por $k$ e a área por $k^2$.\nCom raios solares paralelos e solo horizontal, a razão entre altura vertical e sombra é constante. Se uma vara de $3$ metros projeta $2$ metros, uma sombra de $10$ metros corresponde a $10\\cdot3/2=15$ metros de altura."
      },
      {
        "title": "Teorema de Tales",
        "text": "Paralelas determinam segmentos proporcionais em duas transversais. Se os segmentos consecutivos são $a,b$ e $c,d$ na mesma ordem, então $a/b=c/d$.\nCom $4,7$ na primeira e $6,x$ na segunda, o fator de ampliação é $6/4$. Portanto $x=7\\cdot6/4=10{,}5$."
      },
      {
        "title": "Pitágoras e altura",
        "text": "No triângulo retângulo de hipotenusa $c$ e catetos $a,b$, $c^2=a^2+b^2$. Se a escada mede $17$ e a base dista $8$ da parede, a altura é $\\sqrt{17^2-8^2}=15$.\nA altura à hipotenusa divide-a em projeções $m,n$. Pela semelhança dos triângulos menores, $h/m=n/h$, logo $h=\\sqrt{mn}$. Para $m=4$ e $n=9$, resulta $h=6$."
      }
    ]
  },
  "8": {
    "intro": "Distinga o comprimento de um contorno da área da região que ele limita. Decompor a figura ajuda a reconstruir as fórmulas.",
    "tip": "Se o problema fornece o diâmetro, divida-o por dois antes de calcular a área do disco.",
    "sections": [
      {
        "title": "Ângulos de polígonos",
        "text": "Um polígono convexo de $n$ lados pode ser dividido em $n-2$ triângulos a partir de um vértice. Assim, $S=(n-2)180^\\circ$. Os ângulos externos, um por vértice no mesmo sentido, somam uma volta.\nNo regular, cada externo mede $360^\\circ/n$ e o interno mede $180^\\circ-360^\\circ/n$. Um externo de $24^\\circ$ indica $360/24=15$ lados."
      },
      {
        "title": "Diagonais",
        "text": "De cada vértice exclua o próprio vértice e seus dois vizinhos. Restam $n-3$ ligações. Cada diagonal aparece nas duas pontas, então $D=n(n-3)/2$.\nEm um heptágono convexo, há $7\\cdot4/2=14$ diagonais ao todo, mas apenas $4$ partem de um vértice escolhido."
      },
      {
        "title": "Bases, alturas e diagonais",
        "text": "A altura é perpendicular à base. Um triângulo tem área $bh/2$ e um trapézio tem área $(B+b)h/2$, pois duas cópias formam um paralelogramo. Com bases $4,10$ e altura $5$, a área do trapézio é $35$.\nAs diagonais perpendiculares de um losango dividem a região em quatro triângulos. Sua área é $Dd/2$. Com diagonais $14$ e $6$, resulta $42$."
      },
      {
        "title": "Hexágono regular",
        "text": "Ao ligar o centro aos vértices, formam-se seis triângulos equiláteros. Para lado $s$, a altura de cada um é $\\sqrt{s^2-(s/2)^2}=s\\sqrt3/2$.\nA área total é $6s^2\\sqrt3/4$. Para $s=2$, obtemos $6\\sqrt3$, enquanto o perímetro é $6s=12$."
      },
      {
        "title": "Circunferência e movimento",
        "text": "O comprimento da circunferência é $C=2\\pi r=\\pi d$. Sem deslizamento, cada volta completa avança exatamente $C$.\nUma roda de diâmetro $0{,}8\\,\\mathrm m$ em $15$ voltas avança $15\\cdot0{,}8\\pi=12\\pi\\,\\mathrm m$."
      },
      {
        "title": "Setores e coroas",
        "text": "A área do disco é $\\pi r^2$. O setor de ângulo central $\\theta$ ocupa a fração $\\theta/360^\\circ$ do disco. Para $90^\\circ$ e raio $10$, a área é $100\\pi/4=25\\pi$.\nPara raios concêntricos $R>r$, subtraia áreas, obtendo $\\pi(R^2-r^2)$. Com raios $8$ e $5$, resulta $39\\pi$. Elevar a diferença dos raios ao quadrado daria outra região."
      }
    ]
  },
  "9": {
    "intro": "Comece por identificar a base e a altura perpendicular. Para revestir o sólido, some superfícies. Para preenchê-lo, calcule o volume.",
    "tip": "Em reservatórios parcialmente cheios, use a altura do líquido e converta o volume apenas depois de uniformizar as unidades.",
    "sections": [
      {
        "title": "Cubo e caixa retangular",
        "text": "O cubo de aresta $a$ tem volume $a^3$ e área total $6a^2$. A caixa retangular de dimensões $a,b,c$ tem volume $abc$ e diagonal $\\sqrt{a^2+b^2+c^2}$, por duas aplicações de Pitágoras.\nCom dimensões $3,4,12$, a diagonal da base mede $5$ e a espacial mede $\\sqrt{25+144}=13$."
      },
      {
        "title": "Prismas e capacidade",
        "text": "Em todo prisma, $V=A_bh$. Na base triangular, use a altura do triângulo para obter $A_b=bt/2$ e a distância entre as bases para $h$. Com $b=6$, $t=5$ e $h=11$, resulta $V=165$.\nComo $1\\,\\mathrm m^3=1000\\,\\mathrm L$, um tanque com área de base $1{,}5\\,\\mathrm m^2$ e lâmina de água de $0{,}4\\,\\mathrm m$ contém $0{,}6\\,\\mathrm m^3=600\\,\\mathrm L$."
      },
      {
        "title": "Pirâmides",
        "text": "Com mesma base e altura, uma pirâmide ocupa um terço do volume do prisma. Assim $V=A_bh/3$. Para uma base quadrada de lado $8$ e altura vertical $6$, obtemos $8^2\\cdot6/3=128$. A aresta inclinada não fornece diretamente a altura."
      },
      {
        "title": "Cilindros e cones retos",
        "text": "A base circular mede $\\pi r^2$. O cilindro tem $V=\\pi r^2h$ e área lateral $2\\pi rh$. O cone tem $V=\\pi r^2h/3$ e área lateral $\\pi rg$, com geratriz $g=\\sqrt{r^2+h^2}$.\nNo cone de raio $5$ e altura $12$, $g=13$. A lateral mede $65\\pi$ e a área total, incluindo a base, é $90\\pi$."
      },
      {
        "title": "Esfera",
        "text": "A superfície mede $4\\pi r^2$ e o volume é $4\\pi r^3/3$. Se o diâmetro é $8$, o raio é $4$, a área vale $64\\pi$ e o volume vale $256\\pi/3$. Dobrar o raio quadruplica a área e multiplica o volume por oito."
      },
      {
        "title": "Relação de Euler",
        "text": "Em poliedro convexo, o número de vértices menos o de arestas mais o de faces satisfaz $V-A+F=2$. Para $8$ vértices e $12$ arestas, há $2-8+12=6$ faces. Aqui $V$ conta vértices."
      }
    ]
  },
  "10": {
    "intro": "Traduza propriedades geométricas em relações entre coordenadas. Uma substituição direta costuma confirmar a resposta.",
    "tip": "Na equação reduzida da circunferência, o lado direito é o quadrado do raio. Leia o centro pelos valores que anulam os parênteses.",
    "sections": [
      {
        "title": "Segmentos",
        "text": "Para $A=(x_1,y_1)$ e $B=(x_2,y_2)$, o comprimento é $d=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$ e o ponto médio é $M=((x_1+x_2)/2,(y_1+y_2)/2)$.\nEntre $(-3,2)$ e $(2,14)$, a distância é $\\sqrt{25+144}=13$ e o ponto médio é $(-1/2,8)$."
      },
      {
        "title": "Reta por dois pontos",
        "text": "Se $x_1\\ne x_2$, a inclinação é $m=(y_2-y_1)/(x_2-x_1)$ e a reta satisfaz $y-y_1=m(x-x_1)$. Com abscissas iguais, a reta por pontos distintos é vertical, $x=x_1$.\nPor $(2,1)$ e $(4,9)$, temos $m=4$ e $y=4x-7$. Um terceiro ponto $(5,k)$ está alinhado se $k=13$."
      },
      {
        "title": "Interseção e perpendicularidade",
        "text": "Duas retas não verticais distintas com mesma inclinação são paralelas. Se forem perpendiculares, $m_1m_2=-1$. Uma vertical é perpendicular a uma horizontal.\nPara cruzar $y=4x-7$ e $y=8-x$, iguale as ordenadas. De $5x=15$, saem $x=3$ e $y=5$. Uma perpendicular à primeira tem inclinação $-1/4$."
      },
      {
        "title": "Distância de ponto a reta",
        "text": "A menor distância de $(u,v)$ à reta $ax+by+c=0$ é $|au+bv+c|/\\sqrt{a^2+b^2}$, com $a,b$ não simultaneamente nulos.\nDa origem a $5x-12y+39=0$, a distância é $39/13=3$. Mantenha o módulo mesmo se o termo independente for negativo."
      },
      {
        "title": "Circunferência",
        "text": "A condição de distância fixa ao centro $(h,k)$ é $(x-h)^2+(y-k)^2=r^2$. Use $x^2+2px=(x+p)^2-p^2$ para completar quadrados.\nEm $x^2+y^2+8x-2y+8=0$, obtemos $(x+4)^2+(y-1)^2=9$. O centro é $(-4,1)$ e o raio é $3$."
      },
      {
        "title": "Área por coordenadas",
        "text": "Escolha dois vértices como base e use a distância do terceiro à reta da base como altura. Em uma base horizontal, basta o módulo da diferença das ordenadas.\nPara $(1,2),(7,2),(4,-3)$, a base mede $6$ e a altura mede $|-3-2|=5$. A área é $6\\cdot5/2=15$."
      }
    ]
  },
  "11": {
    "intro": "Escolha o ângulo de referência. Ao trocar de ângulo agudo, os dois catetos trocam de papel.",
    "tip": "Verifique se a distância dada acompanha a inclinação ou a horizontal. Essa leitura decide entre seno e tangente no cálculo do desnível.",
    "sections": [
      {
        "title": "Três razões",
        "text": "Para ângulo agudo $\\alpha$, chame o cateto oposto de $o$, o adjacente de $a$ e a hipotenusa de $h$. Defina $\\operatorname{sen}\\alpha=o/h$, $\\cos\\alpha=a/h$ e $\\operatorname{tg}\\alpha=o/a$. A semelhança garante que dependam só do ângulo.\nCom $a=8$ e $h=17$, resulta $o=\\sqrt{17^2-8^2}=15$, logo $\\operatorname{tg}\\alpha=15/8$."
      },
      {
        "title": "Ângulos notáveis",
        "text": "Na ordem $30^\\circ,45^\\circ,60^\\circ$, os senos são $1/2,\\sqrt2/2,\\sqrt3/2$. Os cossenos seguem a ordem inversa. As tangentes são $\\sqrt3/3,1,\\sqrt3$.\nPara reconstruir esses valores, divida um equilátero de lado $2$ pela altura e um quadrado de lado $1$ pela diagonal. Os triângulos obtidos têm lados $1,\\sqrt3,2$ e $1,1,\\sqrt2$."
      },
      {
        "title": "Identidades",
        "text": "Dividir Pitágoras por $h^2$ dá $\\operatorname{sen}^2\\alpha+\\cos^2\\alpha=1$. Para ângulos agudos, escolha a raiz positiva. Se $\\operatorname{sen}\\alpha=8/17$, então $\\cos\\alpha=\\sqrt{1-64/289}=15/17$.\nComo os ângulos agudos são complementares, $\\operatorname{sen}\\alpha=\\cos(90^\\circ-\\alpha)$. Por exemplo, $\\operatorname{sen}17^\\circ=\\cos73^\\circ$."
      },
      {
        "title": "Rampas e cabos",
        "text": "Para comprimento inclinado $L$ e ângulo $\\theta$ com a horizontal, a subida é $L\\operatorname{sen}\\theta$ e a projeção horizontal é $L\\cos\\theta$.\nUm cabo a $45^\\circ$ alcança altura $5$ quando $L=5/(\\sqrt2/2)=5\\sqrt2$. A projeção horizontal mede $5$."
      },
      {
        "title": "Elevação, sombra e declive",
        "text": "Se $d$ é a distância horizontal, a diferença de alturas é $d\\operatorname{tg}\\theta$. Some a altura dos olhos para obter a altura total em terreno plano. Com $d=12$, $\\theta=45^\\circ$ e olhos a $1{,}6$ metro, o topo está a $13{,}6$ metros do solo.\nNa sombra de um poste, use o comprimento da sombra como $d$. Uma estrada que sobe $7$ metros em $50$ horizontais tem tangente $7/50=0{,}14$, ou declividade de $14\\%$."
      }
    ]
  },
  "12": {
    "intro": "Nesta síntese, faça um esboço e indique o que se conserva em cada comparação, como ângulo, proporção ou área da base.",
    "tip": "Use as unidades para conferir a potência da razão de semelhança. Comprimentos, áreas e volumes respondem de maneiras diferentes à mesma ampliação.",
    "sections": [
      {
        "title": "Ângulos e proporções",
        "text": "Suplementares somam $180^\\circ$ e complementares somam $90^\\circ$, como os agudos de um triângulo retângulo. Na razão $p:q$, divida a soma por $p+q$ e multiplique cada parte pelo respectivo peso.\nNa razão $2:3$, os complementares medem $36^\\circ$ e $54^\\circ$. Em polígono regular convexo de $n$ lados, cada interno vale $180^\\circ-360^\\circ/n$."
      },
      {
        "title": "Paralelismo e escala",
        "text": "Se $DE$ é paralelo a $BC$, com $D,E$ em $AB,AC$, então $AD/AB=AE/AC$. Com $AD=4$, $DB=6$ e $AC=20$, temos $AE=8$ e $EC=12$.\nPara razão linear $k$, perímetros variam por $k$ e áreas por $k^2$. Um quadrado de lado $s$ tem diagonal $s\\sqrt2$ por Pitágoras. Se a área fica $16$ vezes maior, a diagonal e o perímetro quadruplicam."
      },
      {
        "title": "Faixas e setores",
        "text": "Uma faixa interna de largura $t$ em retângulo $a$ por $b$ ocupa $ab-(a-2t)(b-2t)$ quando sobra um centro retangular. Para $12$ por $9$ e largura $2$, são $108-8\\cdot5=68$ unidades quadradas.\nUm disco de diâmetro $d$ dividido em $n$ setores iguais dá área $\\pi(d/2)^2/n$ por setor. Para $d=18$ e $n=3$, são $27\\pi$ por setor."
      },
      {
        "title": "Superfícies e volumes",
        "text": "Com base de área $B$ e altura $h$, um cilindro tem volume $Bh$ e um cone tem $Bh/3$. A superfície da esfera de raio $r$ mede $4\\pi r^2$. Um prisma de base com $n$ lados tem $2n$ arestas nas bases e $n$ laterais.\nUm cubo de aresta interna $3\\,\\mathrm m$ contém $27\\,\\mathrm m^3$. Com $40\\%$ da capacidade, contém $0{,}4\\cdot27\\cdot1000=10800$ litros."
      },
      {
        "title": "Pontos, retas e tangência",
        "text": "Substitua as coordenadas para decidir se um ponto pertence à reta. A vertical por $(u,v)$ é $x=u$. Uma circunferência de centro $(u,v)$ tangente ao eixo horizontal tem raio $|v|$, distância à reta $y=0$.\nSe $M$ é ponto médio de $AB$, então $B=2M-A$ coordenada a coordenada. Com $M=(3,-1)$ e $A=(4,2)$, resulta $B=(2,-4)$."
      },
      {
        "title": "Reconstruir o triângulo",
        "text": "Se $\\operatorname{tg}\\alpha=p/q$ para $p,q>0$ e ângulo agudo, tome catetos oposto $p$ e adjacente $q$. Divida cada um por $\\sqrt{p^2+q^2}$ para achar seno e cosseno. Com $p=5,q=12$, a soma das razões é $17/13$.\nNo retângulo isósceles, cada cateto é a hipotenusa dividida por $\\sqrt2$. Para altura e sombra, $\\operatorname{tg}\\theta$ é altura dividida pelo avanço horizontal. Para $30^\\circ,45^\\circ,60^\\circ$, vale respectivamente $1/\\sqrt3,1,\\sqrt3$."
      }
    ]
  },
  "13": {
    "intro": "Pergunte se a regra soma uma quantidade fixa, multiplica por um fator ou combina termos anteriores. Depois separe o valor de uma etapa do total acumulado.",
    "tip": "Do primeiro ao último termo, o número de avanços é uma unidade menor que o número de termos.",
    "sections": [
      {
        "title": "Recorrência",
        "text": "Uma recorrência define termos por meio dos anteriores. Na convenção $F_1=F_2=1$, Fibonacci segue $F_n=F_{n-1}+F_{n-2}$ a partir do terceiro termo.\nA mesma regra com início $2,6$ dá $8,14,22,36$ em seguida. O sexto termo é $36$, contando os dois iniciais."
      },
      {
        "title": "Progressão aritmética",
        "text": "Na PA, $a_{n+1}-a_n=r$, logo $a_n=a_1+(n-1)r$. Dados dois termos, $r=(a_j-a_i)/(j-i)$. Se $a_3=14$ e $a_7=34$, então $r=5$ e $a_1=14-2\\cdot5=4$.\nOs múltiplos positivos de $d>0$ formam uma PA iniciada em $d$. Até $N>0$, inclusive, há $\\lfloor N/d\\rfloor$ termos, usando o inteiro imediatamente abaixo ou igual ao quociente."
      },
      {
        "title": "Interpolação e soma da PA",
        "text": "Ao inserir $k$ meios entre $a$ e $b$, criam-se $k+1$ intervalos. A razão é $(b-a)/(k+1)$. Entre $2$ e $18$, três meios dão passos de $4$ e termos internos $6,10,14$.\nEmparelhando os extremos, a média dos termos é $(a_1+a_n)/2$. Logo $S_n=n(a_1+a_n)/2$. Na sequência anterior, $S_5=5(2+18)/2=50$."
      },
      {
        "title": "Progressão geométrica",
        "text": "Na PG, $a_{n+1}=qa_n$ e $a_n=a_1q^{n-1}$. Para $j>i$ e $a_i\\ne0$, $q^{j-i}=a_j/a_i$. Se $a_2=8$, $a_4=72$ e os termos são positivos, $q=\\sqrt9=3$.\nUma razão negativa alterna o sinal dos termos não nulos. Com $a_1=5$ e $q=-3$, obtemos $a_4=5(-3)^3=-135$."
      },
      {
        "title": "Somas geométricas",
        "text": "Subtrair $qS_n$ de $S_n$ cancela os termos internos. Para $q\\ne1$, $S_n=a_1(1-q^n)/(1-q)$. Para $q=1$, $S_n=na_1$. Assim, $2+6+18+54=2(1-3^4)/(1-3)=80$.\nQuando $|q|<1$, $q^n$ tende a zero e $S_\\infty=a_1/(1-q)$. A soma de $8,4,2,\\ldots$ converge para $16$."
      }
    ]
  },
  "14": {
    "intro": "Separe o cálculo de uma entrada da matriz do cálculo de seu determinante. O primeiro usa índices, o segundo depende de toda a matriz quadrada.",
    "tip": "Multiplicar uma linha por um número afeta o determinante uma vez. Multiplicar a matriz inteira afeta cada linha.",
    "sections": [
      {
        "title": "Índices e simetria",
        "text": "Em $A=(a_{ij})$, o primeiro índice identifica a linha e o segundo a coluna. Com $a_{ij}=2i+j^2$, $a_{23}=4+9=13$.\nA transposta troca linhas por colunas. Se $A=A^T$, então $a_{ij}=a_{ji}$. Assim, $a_{12}=3x-1$ e $a_{21}=8$ exigem $x=3$ numa matriz simétrica."
      },
      {
        "title": "Produto de matrizes",
        "text": "Se $A$ é $m\\times n$ e $B$ é $n\\times p$, então $AB$ é $m\\times p$, com $(AB)_{ij}=\\sum_{k=1}^n a_{ik}b_{kj}$. A ordem dos fatores importa.\nPara linha $(2,-3,4)$ e coluna com entradas $5,1,-2$, a entrada do produto é $10-3-8=-1$."
      },
      {
        "title": "Determinante e singularidade",
        "text": "Para linhas $(a,b)$ e $(c,d)$, o determinante é $ad-bc$. Uma matriz quadrada é singular quando seu determinante é zero. Com linhas $(t,6)$ e $(2,4)$, a singularidade exige $4t-12=0$, ou $t=3$.\nEm matriz triangular superior ou inferior, multiplique as entradas da diagonal principal. Para $-1,5,-6$, resulta $30$."
      },
      {
        "title": "Operações elementares",
        "text": "Trocar duas linhas muda o sinal do determinante. Multiplicar uma linha por $k$ multiplica o determinante por $k$. Somar a uma linha um múltiplo de outra preserva o valor.\nSe o determinante era $-6$, uma troca seguida de uma soma desse tipo deixa $6$. Para uma matriz de ordem $n$, $\\det(kA)=k^n\\det A$."
      },
      {
        "title": "Produto e inversa",
        "text": "Para quadradas de mesma ordem, $\\det(AB)=\\det A\\det B$. Como $AA^{-1}=I$ e $\\det I=1$, temos $\\det(A^{-1})=1/\\det A$ se $A$ for invertível.\nCom $\\det A=-2$ e $\\det B=9$, segue $\\det(A^{-1}B)=9/(-2)=-9/2$. A transposta conserva o determinante."
      }
    ]
  },
  "15": {
    "intro": "Um sistema pede valores que satisfaçam todas as equações ao mesmo tempo. Escolha a operação que elimina uma incógnita ou produz diretamente a expressão solicitada.",
    "tip": "Um determinante nulo exclui a solução única no sistema quadrado. Ainda é preciso distinguir contradição de redundância.",
    "sections": [
      {
        "title": "Modelagem",
        "text": "Represente os dois tipos por $x,y$. Registre a quantidade total $x+y=N$ e o valor $ax+by=T$. Uma penalidade entra com sinal negativo.\nEm $15$ itens com $3$ pontos por acerto e perda de $2$ por erro, uma pontuação de $25$ exige $3x-2(15-x)=25$. Assim $5x=55$, ou $11$ acertos e $4$ erros."
      },
      {
        "title": "Eliminação",
        "text": "Somar a uma equação um múltiplo de outra preserva as soluções. Em $2x+y=13$ e $x-y=2$, somar dá $3x=15$. Logo $x=5$ e $y=3$.\nSe os primeiros membros são $x+y$, $y+z$ e $x+z$, sua soma vale $2(x+y+z)$. Para achar apenas o total, divida a soma dos segundos membros por dois."
      },
      {
        "title": "Escalonamento",
        "text": "Na matriz aumentada, a última coluna contém os termos independentes. Troque linhas, multiplique uma linha por constante não nula ou some a ela um múltiplo de outra até obter zeros abaixo dos pivôs.\nEm $x+y+z=11$, $y-2z=1$ e $3z=6$, comece pela última linha. Resultam $z=2$, depois $y=5$ e finalmente $x=4$."
      },
      {
        "title": "Classificação",
        "text": "Um sistema possível e determinado tem solução única. Um possível e indeterminado tem infinitas soluções reais. Um impossível apresenta contradição como $0=3$. A igualdade $0=0$ apenas indica uma linha redundante.\nPara $x-2y=3$ e $2x-4y=b$, a segunda é o dobro da primeira quando $b=6$, deixando uma variável livre. Qualquer outro $b$ produz contradição."
      },
      {
        "title": "Cramer e parâmetros",
        "text": "Em $AX=B$ quadrado, se $D=\\det A\\ne0$, a solução única tem $x_j=D_j/D$, com $D_j$ obtido trocando a coluna da incógnita por $B$. Se $D=-6$ e $D_y=9$, então $y=-3/2$.\nPara linhas $(k,3)$ e $(2,2)$, $D=2k-6$. Analise separadamente $k=3$, único caso em que Cramer não se aplica."
      },
      {
        "title": "Sistemas homogêneos",
        "text": "Se $B=0$, a solução nula sempre existe. Com $n$ incógnitas e posto $r$ igual ao número de pivôs da matriz dos coeficientes, há $n-r$ variáveis livres. Para uma matriz quadrada de determinante não nulo, todos os pivôs existem e só a solução nula é possível."
      }
    ]
  },
  "16": {
    "intro": "Decida se trocar dois elementos muda o resultado, se há repetição e se alguma posição tem restrições. Essas respostas determinam a contagem.",
    "tip": "Para uma condição do tipo “pelo menos um”, conte primeiro os casos em que nenhum satisfaz a condição e subtraia do total.",
    "sections": [
      {
        "title": "Etapas e alternativas",
        "text": "Some quantidades de casos disjuntos. Multiplique as escolhas sucessivas quando cada escolha anterior permite o número indicado de continuações. Com três camisas e quatro calças, há $3\\cdot4=12$ pares.\nEm números de vários algarismos, a primeira posição não aceita zero. Com $0,1,2,3,4$, há $4\\cdot4\\cdot3=48$ números de três algarismos distintos, pois o zero volta a ser opção na segunda posição."
      },
      {
        "title": "Senhas e complemento",
        "text": "Em uma senha decimal de comprimento $n$ com repetições e zero inicial permitidos, há $10^n$ sequências. Ao proibir um dígito em todas as posições, ficam $9^n$.\nPara três posições, há $10^3-9^3=271$ senhas que contêm o dígito $7$ ao menos uma vez. Contar por posição sem separar casos duplicaria senhas com vários setes."
      },
      {
        "title": "Cargos e comissões",
        "text": "Defina $n!=n(n-1)\\cdots1$ e $0!=1$. Para $k$ cargos diferentes sem repetição, há $A_{n,k}=n!/(n-k)!$ arranjos. Se só interessa o grupo, divida por $k!$, obtendo $\\binom nk=n!/[k!(n-k)!]$.\nDe seis pessoas, há $30$ duplas com funções distintas ou $15$ pares sem cargos. Para selecionar duas de seis e uma de quatro em grupos separados, são $15\\cdot4=60$ possibilidades."
      },
      {
        "title": "Filas, blocos e rodas",
        "text": "Uma fila de $n$ pessoas distintas tem $n!$ ordens. Para manter três juntas entre seis, trate o trio como uma unidade e permute também seu interior. São $4!\\cdot3!=144$ filas.\nEm roda, se somente rotações são equivalentes, fixe uma pessoa como referência. Restam $(n-1)!$ ordens. As imagens no espelho seguem distintas."
      },
      {
        "title": "Repetições e caminhos",
        "text": "Para multiplicidades $r_1,\\ldots,r_m$ somando $n$, há $n!/(r_1!\\cdots r_m!)$ ordens distintas. A palavra CASA tem $4!/2!=12$ anagramas.\nUm percurso mínimo com $a$ passos numa direção e $b$ na outra tem $\\binom{a+b}a$ ordens. Com $2$ e $5$ passos, há $\\binom72=21$ caminhos."
      },
      {
        "title": "Distribuição de unidades",
        "text": "Para somar $N$ em $k$ variáveis inteiras não negativas, alinhe $N$ marcas e $k-1$ separadores. Separadores juntos ou nas pontas permitem parcelas nulas.\nHá $\\binom{N+k-1}{k-1}$ soluções. Em $x+y+z=8$, são $\\binom{10}2=45$. Se cada parcela tiver de ser positiva, reserve uma unidade para cada variável antes de contar."
      }
    ]
  },
  "17": {
    "intro": "No binômio, conte quantas vezes se escolhe cada parcela. Nos complexos, agrupe termos reais e imaginários depois de reduzir as potências da unidade imaginária.",
    "tip": "O índice do primeiro termo da expansão é zero. Inclua o sinal da segunda parcela na potência correspondente.",
    "sections": [
      {
        "title": "Termo geral",
        "text": "No desenvolvimento de $(a+b)^n$, o termo de posição $k+1$ é $T_{k+1}=\\binom nk a^{n-k}b^k$, para $0\\le k\\le n$. O fator $\\binom nk=n!/[k!(n-k)!]$ conta as escolhas de $k$ parcelas $b$.\nEm $(x-3)^5$, o terceiro termo em ordem decrescente é $\\binom52 x^3(-3)^2=90x^3$. O coeficiente é $90$."
      },
      {
        "title": "Potência procurada",
        "text": "Some os expoentes de $x$ em cada parcela do termo geral. Em $(1+3x)^5$, o coeficiente de $x^2$ é $\\binom52 3^2=90$.\nEm $(x+1/x)^6$, o expoente é $6-2k$. O termo independente exige $k=3$, dando $\\binom63=20$."
      },
      {
        "title": "Soma e maior coeficiente",
        "text": "Em $P(1)$, todas as potências valem um e resta a soma dos coeficientes. Para $P(x)=(4x-2)^5$, a soma é $2^5=32$.\nEm $(1+x)^n$, os coeficientes são simétricos e crescem até o centro pela razão $\\binom n{k+1}/\\binom nk=(n-k)/(k+1)$. Se $n$ é par, há um máximo central. Se é ímpar, há dois máximos iguais."
      },
      {
        "title": "Unidade imaginária e produto",
        "text": "Em $z=a+bi$, as partes real e imaginária são $a$ e $b$. Como $i^2=-1$, as potências a partir de zero seguem $1,i,-1,-i$ e reiniciam. Assim $i^{39}=-i$.\nA distributiva dá $(a+bi)(c+di)=(ac-bd)+(ad+bc)i$. Por exemplo, $(2+i)(4-3i)=11-2i$."
      },
      {
        "title": "Conjugado e divisão",
        "text": "O conjugado é $\\bar z=a-bi$ e $z\\bar z=a^2+b^2=|z|^2$. Para dividir, multiplique numerador e denominador pelo conjugado do denominador não nulo.\nEm $(4+i)/(2-i)$, obtemos $(4+i)(2+i)/5=(7+6i)/5$. A parte imaginária é $6/5$."
      },
      {
        "title": "Módulo e forma polar",
        "text": "O módulo $|z|=\\sqrt{a^2+b^2}$ mede a distância à origem. Para $z\\ne0$, escreva $z=r(\\cos\\theta+i\\operatorname{sen}\\theta)$ com $r=|z|$. Ao elevar a uma potência inteira positiva $m$, o módulo vira $r^m$ e o ângulo vira $m\\theta$. Assim, $|(1+i)^6|=(\\sqrt2)^6=8$."
      }
    ]
  },
  "18": {
    "intro": "Nesta revisão, procure o que se pode obter diretamente de uma diferença, de um determinante ou de uma contagem por blocos.",
    "tip": "Ao usar uma identidade, confirme suas condições. A soma infinita depende da razão e a existência da matriz inversa depende do determinante.",
    "sections": [
      {
        "title": "Sequências e somas",
        "text": "Se $S_n$ acumula os termos até $n$, então $a_n=S_n-S_{n-1}$ com $S_0=0$. Em $S_n=2n^2+n$, obtemos $a_n=4n-1$, uma PA de razão $4$.\nNa sequência de Fibonacci iniciada em $1,1$, cada novo termo soma os dois anteriores. A identidade $\\sum_{j=1}^n F_j=F_{n+2}-1$ vem de somar $F_j=F_{j+2}-F_{j+1}$."
      },
      {
        "title": "Progressão geométrica",
        "text": "A razão é o quociente entre um termo e seu anterior não nulo. Para voltar, divida pela razão não nula. Nos termos $x,18,54$, temos $q=3$ e $x=6$.\nPara $|q|<1$, o total infinito é $a_1/(1-q)$. Trechos de $60$ metros, depois um terço do anterior a cada etapa, totalizam no limite $60/(1-1/3)=90$ metros."
      },
      {
        "title": "Determinantes",
        "text": "Com linhas $(a,b,c),(d,e,f),(g,h,i)$, a expansão pela primeira linha dá $a(ei-fh)-b(di-fg)+c(dh-eg)$. O sinal central é negativo.\nComo $\\det(A^T)=\\det A$ e o determinante de um produto é o produto dos determinantes, $\\det(A^TA)=(\\det A)^2$. Se $\\det A=-5$, resulta $25$."
      },
      {
        "title": "Inversa",
        "text": "Uma matriz $B$ é inversa de $A$ se $AB=BA=I$. Procure um fator que complete o produto identidade. Para linhas $(a,b),(c,d)$, calcule $D=ad-bc$. Se $D\\ne0$, as linhas da inversa são $(d,-b)/D$ e $(-c,a)/D$.\nPara $(4,1),(2,1)$, $D=2$ e a primeira linha da inversa é $(1/2,-1/2)$, cuja soma é zero."
      },
      {
        "title": "Sistemas e posto",
        "text": "Substitua valores conhecidos e subtraia equações com parcelas iguais. Se $3x+4y=29$ e $x+4y=19$, a diferença dá $2x=10$, então $x=5$ e $y=7/2$.\nUm sistema consistente com $n$ incógnitas e $r$ pivôs tem $n-r$ variáveis livres. Em sistemas quadrados, encontre os parâmetros que impedem solução única igualando o determinante a zero."
      },
      {
        "title": "Contagem por restrições",
        "text": "Um jogo único por par de equipes gera $\\binom n2=n(n-1)/2$ partidas. Há $2^n-1$ subconjuntos não vazios, pois cada elemento pode entrar ou ficar de fora e exclui-se o vazio.\nPara números pares, escolha primeiro a unidade par, depois as posições restantes, evitando repetição se exigida e zero inicial. Para dois blocos de $p$ e $q$ livros distintos, as filas possíveis são $2!p!q!$."
      },
      {
        "title": "Coeficientes",
        "text": "Em $(ax+b)^n$, o coeficiente de $x^k$ é $\\binom nk a^kb^{n-k}$. Para $(3x+1)^4$ e $k=2$, temos $6\\cdot9=54$.\nSomar $P(1)$ e $P(-1)$ cancela potências ímpares e duplica as pares. Logo, a soma dos coeficientes pares em grau é $[P(1)+P(-1)]/2$."
      },
      {
        "title": "Inversos e raízes complexas",
        "text": "Para $z\\ne0$, $1/z=\\bar z/|z|^2$, pois $z\\bar z=|z|^2$. Assim $1/(2i)=-i/2$.\nEm $z^n=w$ com $w\\ne0$ e $n$ inteiro positivo, há $n$ raízes complexas distintas, com módulo $\\sqrt[n]{|w|}$ e argumentos espaçados por $2\\pi/n$. Por exemplo, $z^3=8$ tem três raízes de módulo $2$."
      }
    ]
  },
  "19": {
    "intro": "Uma medida de posição descreve o centro ou o valor mais frequente. Uma medida de dispersão descreve o afastamento entre os dados ou em relação ao centro.",
    "tip": "Confira se o enunciado pede a variância populacional ou a amostral corrigida. A soma dos quadrados é a mesma, mas muda o divisor.",
    "sections": [
      {
        "title": "Média e total",
        "text": "Em $n$ observações, $\\bar x=\\sum x_i/n$. Para recuperar um dado, calcule o total $n\\bar x$ e retire os conhecidos.\nSe quatro dados têm média $9$ e três são $4,7,15$, falta $4\\cdot9-(4+7+15)=10$."
      },
      {
        "title": "Pesos e grupos",
        "text": "Na média ponderada, $\\bar x=\\sum w_i x_i/\\sum w_i$. Use como pesos as respectivas quantidades de alunos ao reunir médias de turmas.\nUma turma de $12$ estudantes com média $7$ e outra de $18$ com média $9$ têm média conjunta $(12\\cdot7+18\\cdot9)/30=8{,}2$. A média simples das médias atribuiria igual peso às turmas."
      },
      {
        "title": "Mediana e moda",
        "text": "Ordene os dados. Com $n$ ímpar, a mediana ocupa a posição $(n+1)/2$. Com $n$ par, tire a média das posições $n/2$ e $n/2+1$. A moda é o valor mais frequente e pode haver empate.\nEm $1,2,2,6,8,11$, a mediana é $(2+6)/2=4$ e a moda é $2$. A mediana pode não aparecer na lista."
      },
      {
        "title": "Variância e desvio padrão",
        "text": "Calcule $Q=\\sum(x_i-\\bar x)^2$. Para a população completa, $\\sigma^2=Q/n$. Para estimar a variância pela amostra com correção, $s^2=Q/(n-1)$, com $n>1$. O desvio padrão é a raiz não negativa da variância.\nPara $2,5,8$, a média é $5$ e $Q=9+0+9=18$. A variância populacional é $6$ e a amostral corrigida é $9$, com desvio amostral $3$."
      },
      {
        "title": "Mudança de escala",
        "text": "Se $Y=aX+b$, então $\\bar y=a\\bar x+b$. Os desvios em relação à média são multiplicados por $a$, então a variância é multiplicada por $a^2$ e o desvio padrão por $|a|$.\nCom desvio padrão inicial $6$ e $Y=-2X+9$, o novo desvio é $12$. O acréscimo constante desloca o conjunto inteiro sem alterar sua dispersão."
      }
    ]
  },
  "20": {
    "intro": "Leia os eixos, a legenda e o total de registros. Em tabelas, descubra se cada número conta uma classe isolada ou tudo até aquela classe.",
    "tip": "Em histogramas com densidade no eixo vertical, compare as áreas das barras, especialmente quando as larguras forem diferentes.",
    "sections": [
      {
        "title": "Frequências absoluta e relativa",
        "text": "A frequência absoluta $f_i$ conta ocorrências. A relativa é $f_i/N$, com $N=\\sum f_i$. Categorias exclusivas e exaustivas totalizam $100\\%$.\nSe duas das três categorias representam $18\\%$ e $42\\%$ de $150$ registros, restam $40\\%$, ou $0{,}40\\cdot150=60$ registros."
      },
      {
        "title": "Acumuladas",
        "text": "Em categorias ordenadas, $F_i=f_1+\\cdots+f_i$ conta até a categoria $i$, inclusive. Para desfazer a acumulação, use $f_i=F_i-F_{i-1}$ com $F_0=0$.\nSe os acumulados para $0,1,2$ atrasos são $9,16,22$, há $16$ pessoas com no máximo um atraso e $16-9=7$ com exatamente um."
      },
      {
        "title": "Média em tabelas",
        "text": "Quando cada valor $x_i$ ocorre $f_i$ vezes, $\\bar x=\\sum x_if_i/N$. O valor zero conta para o denominador. Com valores $0,1,2$ e frequências $3,5,2$, a média é $(0+5+4)/10=0{,}9$.\nEm classes, use a marca $(a+b)/2$ do intervalo $[a,b)$ como representante. Com $3$ registros em $[0,4)$ e $1$ em $[4,8)$, a média estimada é $(3\\cdot2+6)/4=3$."
      },
      {
        "title": "Setores e histogramas",
        "text": "Em setores, o ângulo central é $360^\\circ f_i/N$. Uma categoria com $9$ de $30$ registros ocupa $108^\\circ$.\nNum histograma de densidade absoluta, a altura é $f_i/(b-a)$. Multiplique-a pela amplitude para obter a contagem. Uma classe $[5,12)$ de altura $4$ contém $7\\cdot4=28$ registros."
      },
      {
        "title": "Variações em séries",
        "text": "A mudança absoluta é $V_f-V_i$. Para base inicial positiva, a variação relativa é $(V_f-V_i)/V_i$. Em uma série, compare cada observação com a imediatamente anterior.\nPara $40,52,48,60$, as diferenças são $12,-4,12$. Os dois aumentos empatam em unidades, mas correspondem a $12/40=30\\%$ e $12/48=25\\%$."
      }
    ]
  },
  "21": {
    "intro": "Defina os resultados possíveis antes de contar os favoráveis. Informações condicionais e retiradas sem reposição alteram as possibilidades.",
    "tip": "Eventos mutuamente exclusivos não ocorrem juntos. Eventos independentes conservam suas probabilidades quando se conhece a ocorrência do outro.",
    "sections": [
      {
        "title": "Espaço amostral",
        "text": "O espaço $\\Omega$ contém os resultados possíveis. Um evento $A$ é um subconjunto. Em um espaço finito equiprovável, $P(A)=|A|/|\\Omega|$.\nDois dados justos independentes fornecem $36$ pares ordenados. Para soma $10$, servem $(4,6),(5,5),(6,4)$, logo $P=3/36=1/12$. As somas não são equiprováveis."
      },
      {
        "title": "União",
        "text": "A regra $P(A\\cup B)=P(A)+P(B)-P(A\\cap B)$ corrige a contagem dupla. Em eventos disjuntos, a interseção é vazia.\nEntre $1$ e $30$, há $15$ múltiplos de $2$ e $6$ de $5$. Os $3$ múltiplos do MMC, $10$, estão nas duas listas. A probabilidade de um sorteio uniforme satisfazer ao menos um critério é $18/30$."
      },
      {
        "title": "Condicional e independência",
        "text": "Se $P(B)>0$, $P(A\\mid B)=P(A\\cap B)/P(B)$. Se $9$ dos $24$ integrantes de um clube cantam, a chance de alguém cantar dado que foi sorteado nesse clube é $9/24=3/8$.\nNa independência, $P(A\\cap B)=P(A)P(B)$. Em geral, use $P(A\\cap B)=P(B)P(A\\mid B)$."
      },
      {
        "title": "Urnas e reposição",
        "text": "Com $3$ bolas claras e $5$ escuras, a chance de duas claras sem reposição é $(3/8)(2/7)=3/28$. Após retirar uma clara, diminuem o total e a contagem dessa cor.\nCom reposição e sorteios independentes, as proporções se mantêm. Para cores diferentes, some as duas ordens. O resultado é $2(3/8)(5/8)=15/32$."
      },
      {
        "title": "Ensaios repetidos",
        "text": "Em $n$ tentativas independentes com chance constante $p$ de sucesso, a chance de ao menos um é $1-(1-p)^n$. Para exatamente $k$, escolha as posições e multiplique pelas probabilidades, obtendo $\\binom nk p^k(1-p)^{n-k}$.\nEm seis lançamentos independentes de moeda justa, exatamente três caras têm probabilidade $\\binom63/2^6=20/64=5/16$."
      }
    ]
  },
  "22": {
    "intro": "Nos problemas de proporção, identifique qual grandeza permanece fixa. Nos de juros, identifique o valor sobre o qual a taxa incide a cada período.",
    "tip": "Escreva a taxa na forma decimal e expresse o prazo na mesma unidade antes de substituir valores.",
    "sections": [
      {
        "title": "Produtividade e prazo",
        "text": "Com produtividade constante $r$ por máquina e unidade de tempo, a produção é $Q=rmt$. Se duas máquinas produzem $180$ peças em três horas, $r=180/(2\\cdot3)=30$. Cinco máquinas em duas horas produzem $300$.\nPara obra fixa e mesma produtividade, $mt$ permanece constante. Se seis pessoas levam oito dias, quatro pessoas levam $6\\cdot8/4=12$ dias."
      },
      {
        "title": "Partilha proporcional",
        "text": "Para repartir $T$ em proporção direta aos pesos $w_i$, a parcela é $T w_i/\\sum w_i$.\nUma verba de $840$ reais dividida na razão $1:2:4$ tem sete partes de $120$. As cotas são $120$, $240$ e $480$ reais. A soma recupera o total."
      },
      {
        "title": "Porcentagens sucessivas",
        "text": "Aumentar uma fração $p$ equivale a multiplicar por $1+p$. Descontar $p$ equivale a multiplicar por $1-p$. O efeito conjunto é $1-p^2$, porque a segunda taxa atua no valor atualizado.\nCom aumento e desconto de $10\\%$, o preço de $500$ reais passa a $500\\cdot1{,}1\\cdot0{,}9=495$ reais."
      },
      {
        "title": "Juros simples",
        "text": "O capital inicial $C$ rende $Ci$ por período. Em $n$ períodos, $J=Cin$ e $M=C+J=C(1+in)$. Para achar a taxa, isole $i=J/(Cn)$.\nSe $1500$ reais rendem $180$ em seis meses, a taxa mensal é $180/(1500\\cdot6)=0{,}02=2\\%$ e o montante é $1680$ reais."
      },
      {
        "title": "Juro comercial e exato",
        "text": "Com taxa anual e prazo de $d$ dias, o ano comercial usa $n=d/360$. No juro exato, use o número de dias do ano indicado, por exemplo $n=d/365$.\nPara $9000$ reais a $8\\%$ ao ano por $30$ dias, o rendimento comercial é $9000\\cdot0{,}08\\cdot30/360=60$ reais. Na base de $365$ dias, é $21600/365\\approx59{,}18$ reais."
      },
      {
        "title": "Juros compostos",
        "text": "Os juros passam a integrar o saldo. Assim $M=C(1+i)^n$ e $J=M-C$. Em dois períodos, a diferença para o montante simples é $C[(1+i)^2-(1+2i)]=Ci^2$.\nPara $400$ reais a $5\\%$ durante dois períodos, o composto chega a $441$ reais e o simples a $440$ reais."
      }
    ]
  },
  "23": {
    "intro": "Marque as datas de pagamento e identifique o valor nominal, o valor atual e o líquido após despesas. A base da taxa muda conforme o desconto.",
    "tip": "Para comparar dívidas, transporte cada valor à mesma data. Para achar o custo efetivo, use o dinheiro realmente recebido.",
    "sections": [
      {
        "title": "Capitalização e taxa efetiva",
        "text": "Com taxa efetiva $i$ por período, $M=C(1+i)^n$, logo $i=(M/C)^{1/n}-1$ para capitais positivos. Se $800$ passam a $882$ em dois períodos, $i=\\sqrt{882/800}-1=5\\%$.\nUma taxa nominal anual $j$ com capitalização mensal corresponde a $j/12$ por mês. Com $18\\%$ nominais anuais, a taxa efetiva bimestral é $(1{,}015)^2-1=3{,}0225\\%$."
      },
      {
        "title": "Equivalência de capitais",
        "text": "Para levar um valor $V$ na data $t$ à data focal $T$, use $V(1+i)^{T-t}$ em juros compostos. Um expoente negativo representa antecipação.\nCom $5\\%$ ao mês, $400$ devidos hoje e $300$ no mês seguinte equivalem, em dois meses, a $400(1{,}05)^2+300(1{,}05)=756$ reais."
      },
      {
        "title": "Desconto comercial simples",
        "text": "O desconto por fora incide sobre o nominal $N$. Com taxa $d$ e prazo $n$, $D=Ndn$ e $A=N-D$. Uma tarifa única de fração $t$ sobre o nominal deixa líquido $L=N(1-dn-t)$.\nPara $N=1500$, $d=1\\%$, $n=3$ e tarifa única de $2\\%$, subtraem-se $45$ de desconto e $30$ de tarifa. Restam $1425$ reais."
      },
      {
        "title": "Desconto racional simples",
        "text": "O desconto por dentro toma o valor atual $A$ como base. Como $N=A(1+in)$, temos $A=N/(1+in)$ e $D=N-A=Ain$.\nPara um título de $1320$ reais com três períodos a $4\\%$, o valor atual é $1320/1{,}12\\approx1178{,}57$ reais. Arredonde apenas ao final."
      },
      {
        "title": "Descontos compostos",
        "text": "No comercial composto, aplique sucessivamente o fator de retenção, $A=N(1-d)^n$. No racional composto, desfaça a capitalização, $A=N/(1+i)^n$. Em ambos, $D=N-A$.\nPara $N=441$, dois períodos e taxa de $5\\%$, o racional dá $441/1{,}1025=400$ e o comercial dá $441\\cdot0{,}9025=398{,}0025$ antes do arredondamento."
      },
      {
        "title": "Custo para o tomador",
        "text": "Para um único pagamento nominal $N$ após um período, quem recebe líquido $L$ paga custo efetivo $(N-L)/L$. Para $n$ períodos iguais, a taxa composta equivalente por período é $(N/L)^{1/n}-1$.\nReceber $750$ e devolver $900$ após um mês custa $150/750=20\\%$ no mês."
      }
    ]
  },
  "24": {
    "intro": "A revisão reúne interpretação de tabelas, eventos aleatórios, escalas e operações financeiras. Em cada razão, explicite o que o denominador representa.",
    "tip": "Quando uma porcentagem já foi aplicada, recupere o valor inicial dividindo pelo fator correspondente.",
    "sections": [
      {
        "title": "Centro e correções",
        "text": "Para corrigir um registro de $a$ para $b$ sem alterar o tamanho $n$, a nova média é $\\bar x+(b-a)/n$. Se $10$ notas tinham média $6$ e uma cresce $3$ pontos, a média sobe para $6{,}3$.\nA moda é o valor mais frequente. A mediana é o valor central na lista ordenada ou a média dos dois centrais. Em tabelas, localize essas posições na primeira frequência acumulada que as alcançar."
      },
      {
        "title": "Dispersão",
        "text": "A amplitude é máximo menos mínimo. A variância de $aX+b$ é $a^2\\operatorname{Var}(X)$. O desvio padrão é a raiz da variância e, para média positiva, o coeficiente de variação em porcentagem é $100\\sigma/\\mu$.\nCom média $50$ e desvio $4$, o coeficiente vale $8\\%$. Triplicar todos os valores triplica média e desvio e preserva esse coeficiente."
      },
      {
        "title": "Proporções e gráficos",
        "text": "Para um setor de ângulo $\\theta$, a contagem é $N\\theta/360^\\circ$. Em frequências relativas acumuladas, subtraia duas sucessivas e multiplique pelo total. Uma passagem de $20\\%$ a $55\\%$ em $60$ registros representa $21$ casos.\nNa escala $1:m$, multiplique a distância do mapa por $m$ na mesma unidade. Com $3\\,\\mathrm{cm}$ e escala $1:50000$, são $150000\\,\\mathrm{cm}=1{,}5\\,\\mathrm{km}$."
      },
      {
        "title": "Condição e retirada",
        "text": "Condicionar a $B$ restringe o universo a $B$. Para resultados equiprováveis, $P(A\\mid B)=|A\\cap B|/|B|$ se $B$ não for vazio.\nCom $2$ bolas de uma cor e $4$ de outra, retirar uma de cada sem reposição tem probabilidade $(2/6)(4/5)+(4/6)(2/5)=8/15$. Inclua ambas as ordens."
      },
      {
        "title": "Complemento e exclusão",
        "text": "Eventos incompatíveis têm interseção vazia. A chance de nenhum ocorrer é $1-P(A)-P(B)$. Se forem independentes, calcule a chance de ambos os complementos pelo produto.\nEm três usos independentes com risco de falha $0{,}2$ por uso, a chance de ao menos uma falha é $1-0{,}8^3=0{,}488$."
      },
      {
        "title": "Preço e juros simples",
        "text": "Se o preço descontado é $F=P(1-d)$, recupere $P=F/(1-d)$. Assim $72$ reais após desconto de $10\\%$ correspondem a $80$ reais antes.\nEm $J=Cin$, o prazo é $n=J/(Ci)$. Com taxa anual, converta dias em fração de ano pelo divisor indicado, comercial de $360$ dias ou exato de $365$ em ano comum."
      },
      {
        "title": "Desconto e equivalência",
        "text": "O desconto comercial simples é $D=Ndn$ sobre o nominal. No racional simples, $N=A(1+in)$, então $n=(N-A)/(Ai)$ sobre o valor atual $A$.\nEm juros compostos, a taxa acumulada é $(1+i)^n-1$ e o valor atual é $N/(1+i)^n$. A $5\\%$ ao mês por três meses, o fator é $1{,}157625$ e a taxa trimestral é $15{,}7625\\%$."
      }
    ]
  },
  "25": {
    "intro": "O limite descreve o comportamento nas proximidades de um ponto. A derivada usa essa ideia para medir a taxa instantânea de variação e investigar o gráfico.",
    "tip": "Em intervalo fechado, compare os valores nos extremos e em todos os pontos críticos interiores, inclusive onde a derivada não existe.",
    "sections": [
      {
        "title": "Limites e indeterminações",
        "text": "Se a substituição em um quociente produz $0/0$, transforme a expressão para entradas próximas e distintas do ponto. Por fatoração, $(x^2-25)/(x-5)=x+5$ para $x\\ne5$, então o limite em $5$ é $10$.\nCom radicais, multiplique pelo conjugado. Para $h\\ne0$, $(\\sqrt{16+h}-4)/h=1/(\\sqrt{16+h}+4)$. Quando $h\\to0$, o limite é $1/8$."
      },
      {
        "title": "Seno e infinito",
        "text": "Em radianos, $\\lim_{u\\to0}\\sin(u)/u=1$. Assim $\\sin(3x)/(4x)=(3/4)\\sin(3x)/(3x)$ tende a $3/4$ quando $x\\to0$.\nEm frações de polinômios no infinito, divida pela maior potência do denominador. Graus iguais dão a razão dos coeficientes líderes. Por exemplo, $(7x^3+x)/(2x^3-1)$ tende a $7/2$ quando $x\\to+\\infty$."
      },
      {
        "title": "Continuidade e existência de raízes",
        "text": "Em um ponto interior $c$, os limites laterais devem coincidir com $f(c)$ para haver continuidade. Na função por partes $ax$ para $x<3$ e $x+6$ para $x\\ge3$, a condição é $3a=9$, logo $a=3$. Se os limites laterais diferem, redefinir somente o ponto não resolve.\nPelo teorema do valor intermediário, uma função contínua em $[a,b]$ com valores de sinais opostos nos extremos tem pelo menos um zero interior. Podem existir vários."
      },
      {
        "title": "Derivada e tangente",
        "text": "A derivada é $f'(c)=\\lim_{h\\to0}[f(c+h)-f(c)]/h$. Trocando o incremento do numerador por $kh$ e mantendo o denominador $h$, o limite vira $kf'(c)$ para função derivável.\nA reta tangente satisfaz $y-f(c)=f'(c)(x-c)$. Para $f(x)=x^2+1$ em $c=3$, a inclinação é $6$ e a reta é $y-10=6(x-3)$."
      },
      {
        "title": "Regras de derivação",
        "text": "Derive somas termo a termo. Constantes dão zero, $(x^n)'=nx^{n-1}$ para inteiro positivo e $(e^x)'=e^x$. No produto, $(uv)'=u'v+uv'$. No quociente, $(u/v)'=(u'v-uv')/v^2$ para $v\\ne0$.\nNa composição, $[f(u)]'=f'(u)u'$. Por exemplo, $[\\ln(2+x^4)]'=4x^3/(2+x^4)$ e $(xe^x)'=(1+x)e^x$."
      },
      {
        "title": "Dependência implícita e movimento",
        "text": "Ao derivar uma relação com $y=y(x)$, aplique a cadeia. Em $x^2+4y^2=20$, temos $2x+8yy'=0$, logo $y'=-x/(4y)$ para $y\\ne0$.\nPara posição $s(t)$, velocidade é $s'(t)$ e aceleração é $s''(t)$. Se $s(t)=2t^3-t^2$, então $s''(t)=12t-2$ e $s''(2)=22$."
      },
      {
        "title": "Monotonia e otimização",
        "text": "Em um intervalo, derivada positiva indica crescimento estrito e negativa indica decrescimento estrito. Troca de positiva para negativa caracteriza máximo local. A troca inversa caracteriza mínimo local.\nCom $40$ metros de cerca em três lados e um muro no quarto, $A(x)=x(40-2x)$ para $0<x<20$. Como $A'(x)=40-4x$ troca de positiva para negativa em $10$, a área máxima é $200\\,\\mathrm m^2$."
      },
      {
        "title": "Cantos e inflexões",
        "text": "Em $|x+1|$, o mínimo ocorre em $-1$, onde as inclinações laterais são opostas. Há continuidade sem derivabilidade.\nA segunda derivada positiva indica concavidade para cima e a negativa, para baixo. Na inflexão há mudança de concavidade. Em $x^3$, $6x$ muda de sinal em zero. Em $x^4$, $12x^2$ zera ali sem mudar de sinal."
      }
    ]
  },
  "26": {
    "intro": "Integrar pode significar recuperar uma função a partir da derivada ou acumular uma quantidade ao longo de um intervalo. A interpretação determina o papel dos sinais.",
    "tip": "Uma integral definida soma contribuições com sinal. Para área geométrica ou distância percorrida, separe os trechos em que o integrando troca de sinal.",
    "sections": [
      {
        "title": "Primitivas",
        "text": "Se $F'=f$ num intervalo, as primitivas são $F+C$. Para $p\\ne-1$, $\\int x^p\\,dx=x^{p+1}/(p+1)+C$ onde a regra é válida. Para $x\\ne0$, $\\int dx/x=\\ln|x|+C$. Assim $\\int x^{-1/2}\\,dx=2\\sqrt x+C$ para $x>0$.\nSe $F'=6x+2$ e $F(1)=9$, então $F=3x^2+2x+C$ e $C=4$. Diferencie para conferir."
      },
      {
        "title": "Teorema fundamental",
        "text": "Se $f$ é contínua e $F'=f$, então $\\int_a^b f(x)\\,dx=F(b)-F(a)$. Por exemplo, $\\int_0^2(3x^2+1)\\,dx=[x^3+x]_0^2=10$.\nPara $G(x)=\\int_a^{u(x)}f(t)\\,dt$, a cadeia dá $G'(x)=f(u(x))u'(x)$. Se $u(x)=x^3$ e $f(t)=1+t$, resulta $G'(x)=3x^2(1+x^3)$."
      },
      {
        "title": "Linearidade, intervalos e simetria",
        "text": "A integral de uma soma é a soma das integrais e fatores constantes podem sair. Vale $\\int_a^c f=\\int_a^b f+\\int_b^c f$ e $\\int_b^a f=-\\int_a^b f$.\nEm $[-a,a]$, a parte ímpar se cancela e a parte par contribui com o dobro da integral em $[0,a]$. Assim $\\int_{-1}^1(x^3+3x^2)\\,dx=2[x^3]_0^1=2$."
      },
      {
        "title": "Substituição",
        "text": "Se $u=g(x)$, use $du=g'(x)\\,dx$ e transforme os extremos. Para $\\int_0^1 3x^2(x^3+2)^2\\,dx$, faça $u=x^3+2$. Obtemos $\\int_2^3u^2\\,du=(27-8)/3=19/3$.\nPara $k\\ne0$, primitivas de $\\cos(kx)$ e $e^{kx}$ são $\\sin(kx)/k$ e $e^{kx}/k$. A divisão compensa a derivada interna. Use também $e^{k\\ln a}=a^k$ para $a>0$."
      },
      {
        "title": "Integração por partes",
        "text": "Da derivada do produto vem $\\int u\\,dv=uv-\\int v\\,du$. Para o logaritmo, tome $u=\\ln x$ e $dv=dx$. Assim $du=dx/x$, $v=x$ e $\\int\\ln x\\,dx=x\\ln x-x+C$ para $x>0$.\nLogo $\\int_1^2\\ln x\\,dx=[x\\ln x-x]_1^2=2\\ln2-1$."
      },
      {
        "title": "Área e valor médio",
        "text": "A área entre curvas em $[a,b]$ é $\\int_a^b|f-g|\\,dx$. Resolva $f=g$ para localizar cruzamentos e, em cada trecho, subtraia a curva inferior da superior. Entre $y=2x$ e $y=x^2$ de $0$ a $2$, a área é $[x^2-x^3/3]_0^2=4/3$.\nPara $a<b$, o valor médio é $\\int_a^b f(x)\\,dx/(b-a)$. Em $[0,2]$, a média de $x^2$ é $(8/3)/2=4/3$."
      },
      {
        "title": "Taxas e movimento",
        "text": "A integral da vazão fornece o volume acumulado. A integral de $v(t)$ dá o deslocamento e a de $|v(t)|$ dá a distância.\nSe $v(t)=t-1$ de $0$ a $3$, o deslocamento até $1$ é $-1/2$ e o seguinte é $2$. A distância total é $1/2+2=5/2$, enquanto o deslocamento total é $3/2$."
      },
      {
        "title": "Discos e intervalos infinitos",
        "text": "Ao girar uma região entre o eixo horizontal e uma curva de raio $r(x)$ em torno desse eixo, $V=\\pi\\int_a^b r(x)^2\\,dx$. Com $r(x)=x$ em $[0,3]$, obtemos $V=9\\pi$.\nPara extremo infinito, calcule o limite das integrais em intervalos finitos. Por exemplo, $\\int_1^\\infty x^{-3}\\,dx=\\lim_{b\\to\\infty}(1/2-1/(2b^2))=1/2$. Só há convergência se o limite for finito."
      }
    ]
  },
  "27": {
    "intro": "Leia cada procedimento histórico em seu contexto. Um símbolo atual pode explicar um método antigo sem ter feito parte de seu registro original.",
    "tip": "Diferencie criar, sistematizar e difundir um conhecimento. Atribuir toda uma tradição a um único autor apaga contribuições anteriores.",
    "sections": [
      {
        "title": "Egito e Mesopotâmia",
        "text": "Em muitos registros egípcios, razões aparecem como somas de frações unitárias distintas. Para verificar $3/8=1/4+1/8$, expresse ambas em oitavos e confira se os denominadores originais eram diferentes.\nNa numeração posicional sexagesimal babilônica, cada posição vale sessenta vezes a seguinte. Grupos $1,12,45$ nas posições $1,0,-1$ representam $60+12+45/60=72{,}75$. A indicação das posições é essencial para interpretar a transcrição."
      },
      {
        "title": "China e Índia",
        "text": "Em Os nove capítulos da arte matemática, a tradição chinesa apresenta arranjos de números e operações de eliminação. Em linguagem atual, subtrair $x+y=5$ de $2x+y=8$ para obter $x=3$ ilustra a ideia de eliminar uma incógnita.\nNa Índia, Brahmagupta formulou regras com dívidas e fortunas. Ao representar uma dívida de $6$ e uma fortuna de $10$ por números com sinal, temos $-6+10=4$. Essa escrita é uma tradução moderna."
      },
      {
        "title": "Dedução e medida na Grécia",
        "text": "Nos Elementos, por volta de $300$ a.C., Euclides organiza definições, postulados, noções comuns e demonstrações. No algoritmo de Euclides, $\\mathrm{MDC}(a,b)=\\mathrm{MDC}(b,r)$ para resto $r$ de $a$ por $b$. Com $85$ e $35$, os restos são $15,5,0$. O último não nulo é $5$.\nA diagonal e o lado do quadrado não admitem um segmento que caiba um número inteiro de vezes em ambos. Hoje expressamos isso por $d/s=\\sqrt2$, irracional e algébrico. Arquimedes cercou o comprimento da circunferência pelos perímetros de polígonos internos e externos, obtendo limites para $\\pi$ ao dividir pelo diâmetro."
      },
      {
        "title": "Álgebra e comércio",
        "text": "No século IX, Al-Khwarizmi organizou procedimentos verbais para tipos de equações e apresentou justificativas geométricas. A expressão al-jabr, ligada à restauração de termos, está na origem do nome álgebra.\nEm $1202$, o Liber Abaci de Leonardo de Pisa, conhecido como Fibonacci, ajudou a divulgar na Europa latina a numeração indo-arábica e métodos de cálculo aplicados a preços, câmbio e partilhas."
      },
      {
        "title": "Logaritmos, curvas e acaso",
        "text": "No século XVII, as tabelas de Napier e desenvolvimentos posteriores facilitaram multiplicações por meio de somas. Na notação moderna, $\\log_a(uv)=\\log_a u+\\log_a v$ para $u,v,a>0$ e $a\\ne1$.\nDescartes, em A Geometria de $1637$, e Fermat relacionaram curvas a equações. Na correspondência sobre o problema dos pontos, Pascal e Fermat analisaram chances futuras. Se um jogador precisa de uma vitória e o outro de duas, em rodadas justas independentes, o segundo só vence com duas vitórias seguidas. Sua parte justa é $1/4$ do prêmio."
      },
      {
        "title": "Cálculo e notação",
        "text": "Newton e Leibniz desenvolveram o cálculo no século XVII a partir de problemas como taxas de variação, tangentes e áreas. O teorema fundamental relaciona derivação e acumulação. Por exemplo, a derivada de $\\int_0^x 2t\\,dt=x^2$ é $2x$.\nO sinal $\\int$ de Leibniz evoca uma soma por meio de um S alongado. O ponto sobre uma variável, como em $\\dot x$, está associado às fluxões de Newton."
      },
      {
        "title": "Conexões e geometrias",
        "text": "No problema das pontes de Königsberg, Euler representou regiões de terra por vértices e cada ligação por uma aresta. Para percorrer todas as arestas uma vez num grafo conexo, deve haver zero ou dois vértices de grau ímpar, pois entradas e saídas se emparelham, salvo nas possíveis extremidades.\nNo plano euclidiano há uma única reta por um ponto exterior que não encontra a reta dada. No hiperbólico, há infinitas. Mudar um postulado altera as deduções disponíveis."
      },
      {
        "title": "Infinito e leitura histórica",
        "text": "Na teoria de Cantor, dois conjuntos têm a mesma cardinalidade quando existe uma bijeção. Entre naturais positivos e múltiplos positivos de três, $n\\mapsto3n$ tem inversa $m\\mapsto m/3$. Um conjunto infinito pode ter o mesmo tamanho de uma parte própria.\nAo adaptar uma fonte à aula, apresente o problema e o método originais, declare as convenções da tradução e só então compare o procedimento com o contemporâneo."
      }
    ]
  },
  "28": {
    "intro": "Na análise de uma situação didática, identifique o objetivo de aprendizagem, a evidência produzida pelo estudante e a decisão que o professor toma com ela.",
    "tip": "Escolha a intervenção que permite compreender e aperfeiçoar o raciocínio. Uma resposta correta isolada pode esconder uma estratégia inadequada.",
    "sections": [
      {
        "title": "Funções da avaliação",
        "text": "A avaliação diagnóstica identifica conhecimentos prévios para planejar o ensino. A formativa usa evidências durante o percurso para ajustar intervenções e permitir revisão. A somativa sintetiza o desempenho para registrar resultados de um período.\nUm mesmo problema de escalas pode orientar a escolha da primeira aula, motivar uma retomada depois de uma devolutiva ou integrar um conceito final. O uso dos dados determina a função predominante."
      },
      {
        "title": "Instrumentos e critérios",
        "text": "Um portfólio documenta evolução quando reúne versões datadas, comentários e justificativas das mudanças. Uma rubrica analítica descreve níveis de desempenho para cada critério, como construção de hipóteses, cálculo e interpretação.\nPara avaliar uma apresentação coletiva, peça também a cada aluno que aplique a estratégia a um caso novo. Na autoavaliação, solicite uma evidência de avanço, uma dificuldade e uma próxima ação verificável."
      },
      {
        "title": "Erro e representação",
        "text": "Peça que o aluno explique a estratégia, teste a plausibilidade e compare representações. Se alguém soma $1/4+1/2$ e obtém $2/6$, esse total é menor que $1/2$. Em tiras com o mesmo inteiro, reconstrua $1/2=2/4$ e obtenha $3/4$.\nNo material dourado, a troca de dez cubinhos por uma barra preserva o valor e explicita a base decimal. Duas barras e dezessete cubinhos equivalem a três barras e sete cubinhos, ou $37$ unidades."
      },
      {
        "title": "Conjectura, prova e refutação",
        "text": "Exemplos apoiam a formulação de uma conjectura. Para provar uma afirmação universal, peça um argumento geral. Por exemplo, a soma de dois pares é $2m+2n=2(m+n)$ para inteiros $m,n$, portanto é par.\nUm contraexemplo basta para refutar uma universal. No geoplano, retângulos de lados $2,6$ e $3,5$ têm perímetro $16$ e áreas $12$ e $15$. Em geometria dinâmica, o arraste permite investigar invariantes. A demonstração precisa explicar por que a propriedade se mantém."
      },
      {
        "title": "Problemas e modelagem",
        "text": "No ensino por resolução de problemas, apresente uma situação antes da formalização, dê espaço a estratégias pessoais, compare registros e sistematize o conceito. Se uma locação cobra $12$ reais iniciais e $4$ por hora, discuta como a tabela leva a $C(t)=12+4t$.\nNa modelagem, selecione variáveis, explicite hipóteses, produza previsões e confronte-as com dados. Se o consumo estimado diverge das medições, investigue o motivo e revise o modelo. Conferir operações, por si só, não valida as hipóteses."
      },
      {
        "title": "Calculadora e planilha",
        "text": "Para trabalhar ordem de grandeza, estime antes de calcular. Como $49{,}8\\cdot2{,}1$ deve ficar perto de $100$, um resultado perto de $10$ pede revisão. Para discutir precisão, compare $0{,}142857\\cdot7=0{,}999999$ com $(1/7)\\cdot7=1$.\nNa planilha, uma referência relativa acompanha a cópia e uma absoluta conserva linha e coluna. Para $S_{n+1}=S_n(1+i)$, cada linha referencia o saldo anterior de forma relativa e a célula da taxa de forma absoluta, fixando coluna e linha com cifrões."
      },
      {
        "title": "Etnomatemática",
        "text": "Investigue como uma comunidade cria, comunica e valida formas de medir, contar ou organizar o espaço. Registre o vocabulário e o propósito local antes de estabelecer relações com a matemática escolar.\nAo estudar padrões de tecelagem, convide os artesãos a explicar como antecipam repetições. Compare suas estratégias com representações por sequências e simetrias e discuta o que cada representação permite perceber."
      }
    ]
  },
  "29": {
    "intro": "Nesta revisão geral, identifique a estrutura de cada problema antes de operar. A mesma ideia de razão aparece em inclinações, médias e probabilidades.",
    "tip": "Ao obter candidatos por transformação algébrica, volte às restrições iniciais. Em particular, cada logaritmo precisa ter argumento positivo.",
    "sections": [
      {
        "title": "Ciclos e comparação",
        "text": "Para ciclos inteiros que começaram juntos, o primeiro reencontro ocorre após o MMC dos períodos. Use cada fator primo com o maior expoente. Para $8,10,12$ minutos, o MMC é $2^3\\cdot3\\cdot5=120$ minutos, ou duas horas após o início.\nPara comparar uma fração positiva e uma raiz, compare os quadrados. Por exemplo, $17/10<1{,}72<\\sqrt3$, pois $1{,}7<1{,}72$ e $1{,}72^2=2{,}9584<3$."
      },
      {
        "title": "Domínio e operações",
        "text": "Em $\\sqrt{u(x)}/v(x)$ exija simultaneamente $u(x)\\ge0$ e $v(x)\\ne0$. Para $g\\circ f$, calcule $f$ primeiro e confirme se a saída pertence ao domínio de $g$.\nSe $f(x)=7-3x$ e $g(t)=t^2$, então $g(f(1))=4^2=16$. Para inverter $f$, isole $x$ em $y=7-3x$. Assim $f^{-1}(y)=(7-y)/3$."
      },
      {
        "title": "Sinais e logaritmos",
        "text": "Uma quadrática de coeficiente líder positivo com duas raízes reais distintas é negativa entre elas e positiva fora. Em $(x+4)(x-7)\\le0$, os zeros também servem, dando $[-4,7]$.\nPara $a>0$, $a\\ne1$ e $u,v>0$, $\\log_a u+\\log_a v=c$ equivale a $uv=a^c$. Em $\\log_3 x+\\log_3(x-8)=2$, exija $x>8$. De $x(x-8)=9$ vêm $9$ e $-1$. Só $9$ serve."
      },
      {
        "title": "Medidas e retas",
        "text": "No trapézio, $A=(B+b)h/2$, portanto $h=2A/(B+b)$. Na rampa de comprimento inclinado $L$, a altura é $L\\sin\\theta$ para ângulo com a horizontal. Para $30^\\circ$, o seno vale $1/2$.\nNo cilindro reto fechado, some as bases e a lateral, $A_T=2\\pi r^2+2\\pi rh$. Para $r=2,h=5$, são $28\\pi$ unidades quadradas.\nA perpendicular a uma reta de inclinação $m\\ne0$ por $(u,v)$ satisfaz $y-v=-(x-u)/m$. Com $m=-4$ e $(u,v)=(1,2)$, resulta $y-2=(x-1)/4$."
      },
      {
        "title": "Sequências",
        "text": "Na PA, $a_n=a_1+(n-1)r$. Dois termos cujos índices somam $n+1$ somam $a_1+a_n$. Por isso $S_n=n(a_1+a_n)/2$. Se $a_2=9$ e $a_7=24$, então $S_8=4(9+24)=132$.\nCom $F_1=F_2=1$ e $F_n=F_{n-1}+F_{n-2}$, use a diferença $F_n-F_{n-2}=F_{n-1}$ antes de gerar os termos necessários."
      },
      {
        "title": "Matrizes e complexos",
        "text": "Uma matriz de linhas $(a,b),(c,d)$ tem inversa se $ad-bc\\ne0$. Para linhas $(k,5),(3,1)$, o determinante $k-15$ se anula em $15$.\nCom $i^2=-1$, o conjugado de $z=a+bi$ é $a-bi$. O produto $z\\bar z=a^2+b^2$ é o quadrado do módulo. Por exemplo, $(4-5i)(4+5i)=41$."
      },
      {
        "title": "Comissões e coeficientes",
        "text": "Para escolher $k$ de $n$ sem ordem, use $\\binom nk=n!/[k!(n-k)!]$. Multiplique as contagens para quotas fixas de grupos distintos. Escolher dois de sete e um de três gera $\\binom72\\binom31=63$ grupos.\nEm $(ax+b)^n$, a potência $x^k$ vem de escolher $k$ fatores $ax$. Seu coeficiente é $\\binom nk a^kb^{n-k}$. Em $(3x+2)^4$, o coeficiente de $x^2$ é $6\\cdot9\\cdot4=216$."
      },
      {
        "title": "Dados, taxas e sorteios",
        "text": "A média por frequências é $\\sum x_if_i/\\sum f_i$. Duas notas $5$ e três notas $9$ dão $(10+27)/5=7{,}4$. Em aumento $p$ e desconto $d$, a variação relativa é $(1+p)(1-d)-1$.\nPara duas cores com $a$ e $b$ bolas, $N=a+b$, a chance de obter uma de cada sem reposição é $2ab/[N(N-1)]$, somando as duas ordens. Com $2$ e $6$ bolas, resulta $24/56=3/7$."
      }
    ]
  },
  "30": {
    "intro": "No último dia, combine os métodos. Além de obter o resultado, procure uma forma de justificar por que o procedimento funciona e de verificar se ele responde à pergunta.",
    "tip": "Faça uma conferência final das unidades e do que se pede. O número de grupos difere da quantidade por grupo, e uma variação acumulada ainda precisa ser somada ao valor inicial.",
    "sections": [
      {
        "title": "Divisibilidade e história",
        "text": "O MDC usa os fatores primos comuns com menores expoentes. Para formar o máximo de kits com $54$ canetas e $90$ folhas, o divisor é $18$. Cada kit reúne $54/18+90/18=8$ objetos.\nO crivo de Eratóstenes identifica os primos até $N$. Comece em $2$, preserve o próximo primo e risque seus múltiplos compostos. Pode-se iniciar cada rodada em $p^2$, pois os menores múltiplos compostos já foram tratados. Basta usar primos até $\\sqrt N$."
      },
      {
        "title": "Classificação e equações",
        "text": "Uma função é par se $f(-x)=f(x)$ em domínio simétrico, injetiva se entradas distintas dão saídas distintas e sobrejetiva se toda saída do contradomínio é atingida. Por exemplo, $x^2$ em $\\mathbb R$ atinge todos os não negativos, mas $2$ e $-2$ dão o mesmo valor.\nO resto de dividir $P(x)$ por $x-r$ é $P(r)$. Para $P(x)=x^2+ax$ e resto $6$ na divisão por $x-3$, temos $9+3a=6$, logo $a=-1$.\nPara $0<b<1$, $b^u>b^v$ equivale a $u<v$. Assim $(1/2)^{x+1}>1/16$ exige $x+1<4$, ou $x<3$."
      },
      {
        "title": "Escala, volume e centro",
        "text": "Em figuras semelhantes, a razão de perímetros é $\\sqrt{A_2/A_1}$. Se as áreas são $25$ e $100$, a razão linear é $2$.\nEm uma fusão sem perda, divida o volume disponível pelo de cada peça. A esfera tem $V=4\\pi R^3/3$ e o cone tem $V=\\pi r^2h/3$. Para $R=2,r=1,h=4$, cabem $8$ cones.\nComplete quadrados para chegar a $(x-u)^2+(y-v)^2=r^2$. Em $x^2+y^2+2x-8y+1=0$, obtém-se $(x+1)^2+(y-4)^2=16$, com centro $(-1,4)$."
      },
      {
        "title": "Sistemas, matrizes e complexos",
        "text": "Se $x$ entre $N$ entradas custam $b$ e as demais custam $a$, a receita é $bx+a(N-x)$. Com $30$ bilhetes a $6$ ou $10$ reais e receita $220$, há $(220-180)/4=10$ bilhetes caros.\nPara $(AB)_{ij}$, multiplique entradas correspondentes da linha $i$ de $A$ e da coluna $j$ de $B$ e some. Com $(2,1,-1)$ e $(3,4,5)^T$, dá $6+4-5=5$.\nPara dividir complexos, multiplique ambos os termos pelo conjugado do divisor. Assim $(3+i)/(2+i)=(3+i)(2-i)/5=(7-i)/5$."
      },
      {
        "title": "PG e finanças",
        "text": "Para $0<q<1$, uma queda inicial $H$ seguida de saltos de razão $q$ gera percurso $H+2Hq/(1-q)$. A primeira queda ocorre uma vez. Cada subida tem descida igual. Com $H=10$ e $q=1/3$, o total é $20$.\nEm capitalização composta, a taxa efetiva em $n$ períodos é $(1+i)^n-1$. No desconto comercial simples sem tarifas, o líquido é $N(1-dn)$ sobre o nominal $N$. Um título de $600$ a $1\\%$ por quatro períodos rende líquido de $576$."
      },
      {
        "title": "Permutações e dados",
        "text": "Com letra inicial fixa, retire essa ocorrência e só depois conte as permutações das demais, dividindo pelas repetições. Em BATATA, fixando B, restam três letras A e duas letras T, logo $5!/(3!2!)=10$ ordens.\nNa transformação $Y=aX+b$, a média vira $a\\bar x+b$ e a variância vira $a^2\\operatorname{Var}(X)$. Se a média é $5$, a variância é $2$ e $Y=3X+1$, os novos valores são $16$ e $18$."
      },
      {
        "title": "Probabilidade e ensino",
        "text": "Ao sortear apenas entre integrantes de $B$, use $P(A\\mid B)=|A\\cap B|/|B|$ para escolhas equiprováveis. Entre $16$ músicos, se $6$ também dançam, a probabilidade condicional é $6/16=3/8$.\nNa simulação de ensaios independentes com probabilidade fixa, registre a frequência relativa acumulada em amostras crescentes e compare várias séries. Pela lei dos grandes números, ela tende à probabilidade teórica. Um excesso inicial não obriga os próximos resultados a compensá-lo."
      },
      {
        "title": "Otimização e acumulação",
        "text": "Para custo total $C(q)$, minimize o custo médio $C(q)/q$ em $q>0$. Se $C(q)=2q^2+5q+128$, a média é $2q+5+128/q$. Sua derivada $2-128/q^2$ muda de negativa para positiva em $q=8$, o mínimo ocorre nessa quantidade.\nDada uma taxa contínua, $P(t)=P(0)+\\int_0^t P'(u)\\,du$. Se $P(0)=50$ e $P'(t)=4t+3$, após três dias há $50+[2t^2+3t]_0^3=77$ indivíduos."
      }
    ]
  }
};
