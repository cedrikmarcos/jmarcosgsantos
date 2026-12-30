// Revisão teórica. Os IDs de references correspondem a bibliografia.json.
window.THEORY_V3_B = {
  "11": {
    "intro": "Seno, cosseno e tangente permitem recuperar distâncias quando alguns comprimentos ou ângulos estão disponíveis. As relações do triângulo retângulo também ajudam a prever o comportamento das funções no círculo unitário.",
    "tip": "Faça um esboço com os dados e escolha a razão que inclui uma medida conhecida e a incógnita.",
    "references": [
      "geometry-sbm",
      "plane-obmep",
      "trig-open"
    ],
    "sections": [
      {
        "title": "Um ângulo, três razões",
        "text": "Escolha um ângulo agudo $\\theta$. Seno é cateto oposto sobre hipotenusa, cosseno é cateto adjacente sobre hipotenusa e tangente é oposto sobre adjacente. Triângulos retângulos com o mesmo ângulo agudo são semelhantes. Assim o fator de escala cancela e cada razão depende somente de $\\theta$.\nDividir a identidade de Pitágoras pelo quadrado da hipotenusa dá $\\sin^2\\theta+\\cos^2\\theta=1$. Dividir seno por cosseno cancela as hipotenusas e dá a tangente quando o cosseno é não nulo.\nNo círculo unitário, o ângulo medido a partir do eixo horizontal positivo determina o ponto $(\\cos\\theta,\\sin\\theta)$. Por isso $\\cos\\theta=\\sin\\left(\\theta+\\frac{\\pi}{2}\\right)$. Essa relação compara fases no gráfico e preserva amplitude e período."
      },
      {
        "title": "Exemplo resolvido: achar área com hipotenusa e cosseno",
        "text": "Um triângulo retângulo tem hipotenusa $20$ cm e um ângulo agudo com cosseno $\\frac35$. O cateto adjacente mede $20\\cdot\\frac35=12$ cm. Pelo teorema de Pitágoras o oposto mede $\\sqrt{400-144}=16$ cm. Os catetos são perpendiculares, então a área é $\\frac12\\cdot12\\cdot16=96$ cm²."
      },
      {
        "title": "Exemplo resolvido: comparar duas oscilações",
        "text": "Considere $f(t)=3\\sin(2t)$ e $g(t)=3\\cos(2t)$. Ambas têm amplitude $3$ e período $\\pi$, pois aumentar $t$ em $\\pi$ aumenta o ângulo em $2\\pi$. Como $g(t)=f\\bigl(t+\\frac{\\pi}{4}\\bigr)$, o gráfico de $g$ é o de $f$ antecipado em $\\frac{\\pi}{4}$. Em $t=0$, $g$ já está no máximo que $f$ atinge em $t=\\frac{\\pi}{4}$."
      },
      {
        "title": "Ângulos notáveis",
        "text": "Na ordem $30^\\circ,45^\\circ,60^\\circ$, os senos são $\\displaystyle \\frac{1}{2},\\frac{\\sqrt2}{2},\\frac{\\sqrt3}{2}$. Os cossenos seguem a ordem inversa. As tangentes são $\\displaystyle \\frac{\\sqrt3}{3},1,\\sqrt3$.\nPara reconstruir esses valores, divida um equilátero de lado $2$ pela altura e um quadrado de lado $1$ pela diagonal. Os triângulos obtidos têm lados $1,\\sqrt3,2$ e $1,1,\\sqrt2$.\nNo equilátero dividido ao meio, a altura também divide o ângulo de $60^\\circ$ em dois de $30^\\circ$. O lado oposto ao ângulo menor é a metade da base, de comprimento $1$. A hipotenusa mede $2$, o que explica $\\displaystyle \\sin30^\\circ=\\frac{1}{2}$.\nNo quadrado, a diagonal divide o ângulo reto ao meio. Para $45^\\circ$, os catetos coincidem e a tangente é $1$. Como a hipotenusa é $\\sqrt2$, o seno e o cosseno valem $\\displaystyle \\frac{1}{\\sqrt2}=\\frac{\\sqrt2}{2}$."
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
        "title": "Erros frequentes e síntese",
        "text": "Identifique o ângulo antes de nomear os catetos e use a unidade angular indicada. Ao comparar fases, divida a diferença angular pelo coeficiente que multiplica a variável.\nFaça um esboço com os dados e escolha a razão que inclui uma medida conhecida e a incógnita."
      },
      {
        "title": "Referências para aprofundar",
        "text": "MUNIZ NETO, Antonio Caminha. Tópicos de Matemática Elementar. Volume 2: Geometria Euclidiana Plana. SBM. Obra identificada pela ementa institucional; texto integral não consultado. MA 13 referencia a obra para geometria plana. O programa inclui ângulos, polígonos, circunferência, semelhança, áreas e Pitágoras.\nIMPA. Portal da OBMEP. 1º ano do Ensino Médio, módulos de Geometria. Página pública do módulo consultada. Semelhança de triângulos, Tales e módulos de geometria e trigonometria.\nOPENSTAX. Algebra and Trigonometry 2e. Seção 7.2: Right Triangle Trigonometry. Texto ou seção pública consultada. Razões trigonométricas, ângulos agudos e problemas de medida indireta."
      }
    ]
  },
  "12": {
    "intro": "Uma mesma figura pode ser vista como construção plana, corte de um sólido ou conjunto de pontos coordenados. Escolha a representação que deixa a relação procurada visível.",
    "tip": "Escolha o desenho inicial, declare o tipo de grandeza e confira se a unidade final combina com a pergunta.",
    "references": [
      "geometry-sbm",
      "coordinates-open",
      "space-obmep",
      "trig-open"
    ],
    "sections": [
      {
        "title": "Reconhecer o tipo de grandeza",
        "text": "Proporções lineares vêm da semelhança. Para figuras semelhantes na razão $k>0$, perímetros multiplicam por $k$, áreas por $k^2$ e volumes por $k^3$. Aplique as razões apenas a medidas correspondentes e em unidades compatíveis.\nEm problema de altura indireta, desenhe o triângulo retângulo. Se a distância horizontal e o ângulo são conhecidos, a tangente dá a variação vertical. Em plano coordenado, teste incidência na equação e tangência pela igualdade entre raio e distância do centro à reta."
      },
      {
        "title": "Exemplo resolvido: do corte triangular ao volume",
        "text": "O corte perpendicular à cumeeira de um galpão tem formato de triângulo isósceles. A base mede $12$ m e cada rampa forma $\\theta$ com a horizontal, com $\\tan\\theta=\\frac23$. A altura divide o corte em dois triângulos retângulos com cateto horizontal $6$ m. Então a altura é $4$ m e a área do corte é $24$ m². Se o galpão tem seção constante ao longo de $18$ m, o volume da parte triangular é $432$ m³."
      },
      {
        "title": "Exemplo resolvido: a reta de um corte no plano",
        "text": "Represente a metade direita do corte do exemplo por $(0,4)$ e $(6,0)$. A inclinação é $-\\frac23$ e a reta é $y=4-\\frac23 x$. Em $x=3$, a altura é $2$ m, metade do valor na cumeeira. A equação também mostra por que avançar $3$ m na direção horizontal diminui $2$ m na vertical."
      },
      {
        "title": "Paralelismo e escala",
        "text": "Se $DE$ é paralelo a $BC$, com $D,E$ em $AB,AC$, então $\\displaystyle \\frac{AD}{AB}=\\frac{AE}{AC}$. Com $AD=4$, $DB=6$ e $AC=20$, temos $AE=8$ e $EC=12$.\nPara razão linear $k$, perímetros variam por $k$ e áreas por $k^2$. Um quadrado de lado $s$ tem diagonal $s\\sqrt2$ por Pitágoras. Se a área fica $16$ vezes maior, a diagonal e o perímetro quadruplicam.\nPara calcular a área do trapézio sob a paralela do exemplo, use a razão linear $\\displaystyle \\frac{4}{10}=\\frac{2}{5}$. A área do triângulo junto ao vértice é $\\displaystyle \\frac{4}{25}$ da total. A faixa restante ocupa $\\displaystyle \\frac{21}{25}$. Se o ângulo $A$ for reto, a área original é $100$ e a faixa mede $84$.\nEm um triângulo retângulo, a altura à hipotenusa também cria triângulos semelhantes. Se a hipotenusa mede $25$ e uma projeção mede $9$, a outra mede $16$. A altura vale $\\sqrt{9\\cdot16}=12$."
      },
      {
        "title": "Faixas e setores",
        "text": "Uma faixa interna de largura $t$ em retângulo $a$ por $b$ ocupa $ab-(a-2t)(b-2t)$ quando sobra um centro retangular. Para $12$ por $9$ e largura $2$, são $108-8\\cdot5=68$ unidades quadradas.\nUm disco de diâmetro $d$ dividido em $n$ setores iguais dá área $\\displaystyle \\frac{\\pi\\left(\\frac{d}{2}\\right)^2}{n}$ por setor. Para $d=18$ e $n=3$, são $27\\pi$ por setor.\nSe uma faixa de $68\\,\\mathrm m^2$ receber revestimento de placas com área de $0{,}25\\,\\mathrm m^2$, o mínimo por área é $\\displaystyle \\frac{68}{0{,}25}=272$ placas. Com oito por caixa, isso corresponde a $34$ caixas antes da margem para perdas.\nNuma planta de escala $1:100$, uma área desenhada de $68\\,\\mathrm{cm}^2$ representa $68\\cdot100^2\\,\\mathrm{cm}^2=68\\,\\mathrm m^2$. Elevar a escala ao quadrado é essencial para comparar áreas."
      },
      {
        "title": "Pontos, retas e tangência",
        "text": "Substitua as coordenadas para decidir se um ponto pertence à reta. A vertical por $(u,v)$ é $x=u$. Uma circunferência de centro $(u,v)$ tangente ao eixo horizontal tem raio $|v|$, distância à reta $y=0$.\nSe $M$ é ponto médio de $AB$, então $B=2M-A$ coordenada a coordenada. Com $M=(3,-1)$ e $A=(4,2)$, resulta $B=(2,-4)$.\nPara a mediana que parte de $A=(1,6)$ em direção ao lado entre $B=(-2,0)$ e $C=(8,0)$, comece pelo ponto médio $M=(3,0)$. A distância procurada é $\\sqrt{(3-1)^2+(0-6)^2}=2\\sqrt{10}$.\nA reta da mediana tem inclinação $\\displaystyle \\frac{0-6}{3-1}=-3$ e equação $y=-3x+9$. Teste $A$ e $M$ na equação para verificar a construção."
      },
      {
        "title": "Erros frequentes e síntese",
        "text": "Evite misturar o ângulo de inclinação com o ângulo do vértice. Se a escala foi dada como razão linear, converta-a antes de recuperar áreas ou volumes.\nEscolha o desenho inicial, declare o tipo de grandeza e confira se a unidade final combina com a pergunta."
      },
      {
        "title": "Referências para aprofundar",
        "text": "MUNIZ NETO, Antonio Caminha. Tópicos de Matemática Elementar. Volume 2: Geometria Euclidiana Plana. SBM. Obra identificada pela ementa institucional; texto integral não consultado. MA 13 referencia a obra para geometria plana. O programa inclui ângulos, polígonos, circunferência, semelhança, áreas e Pitágoras.\nOPENSTAX. Algebra and Trigonometry 2e. Síntese do capítulo 2: Equations and Inequalities. Texto ou seção pública consultada. Coordenadas, distância, ponto médio, equação da circunferência e complexos algébricos.\nIMPA. Portal da OBMEP. 3º ano do Ensino Médio, módulos de Geometria Espacial. Página pública do módulo consultada. Posições relativas, poliedros, prismas, pirâmides, cilindros, cones e esferas.\nOPENSTAX. Algebra and Trigonometry 2e. Seção 7.2: Right Triangle Trigonometry. Texto ou seção pública consultada. Razões trigonométricas, ângulos agudos e problemas de medida indireta."
      }
    ]
  },
  "13": {
    "intro": "Uma sequência pode ser definida pela posição ou pelo modo de construir o termo seguinte. Identificar se o padrão é aditivo, multiplicativo ou depende de dois termos facilita recuperar posições e calcular somas.",
    "tip": "Identifique primeiro se a regra usa diferença, fator ou recorrência. A partir daí, declare o índice inicial e escreva o termo ou a soma correspondente.",
    "references": [
      "discrete-sbm",
      "sequences-open"
    ],
    "sections": [
      {
        "title": "Recorrência e fórmulas de progressão",
        "text": "Uma recorrência precisa de condições iniciais. Na convenção $F_0=0,F_1=1$, Fibonacci satisfaz $F_{n+2}=F_{n+1}+F_n$ para $n\\ge0$. A convenção de começar em $F_1=F_2=1$ preserva os termos positivos, mas muda as posições se a contagem do enunciado incluir zero.\nEm PA de razão $d$, atingir a posição $n$ exige $n-1$ acréscimos: $a_n=a_1+(n-1)d$. Escreva a soma em ordem direta e inversa. Cada coluna soma $a_1+a_n$, dando $S_n=\\frac{n(a_1+a_n)}{2}$. Em PG de razão $q$, $a_n=a_1q^{n-1}$. Subtrair $qS_n$ de $S_n$ cancela os termos internos e dá, para $q\\ne1$, $S_n=\\frac{a_1(1-q^n)}{1-q}$. Para $q=1$, a soma é $na_1$.\nSe $|q|<1$, então $q^n\\to0$ e o limite da soma é $\\frac{a_1}{1-q}$. A condição é necessária para a convergência da soma infinita de uma PG não nula, pois seus termos precisam tender a zero."
      },
      {
        "title": "Exemplo resolvido: primeiro termo estritamente acima do limite",
        "text": "Uma PA inicia em $17$ e tem razão $6$. Procuramos o primeiro termo acima de $100$. Resolvendo $17+6(n-1)>100$, obtemos $n>\\frac{89}{6}$. O menor índice inteiro é $15$. De fato, $a_{14}=95$ e $a_{15}=101$."
      },
      {
        "title": "Exemplo resolvido: somar um caminho alternado",
        "text": "Um móvel faz deslocamentos de $18$ m, $-6$ m, $2$ m e assim por diante, com razão $-\\frac13$. O deslocamento acumulado converge para $\\frac{18}{1+\\frac13}=13{,}5$ m. Para a distância total, some os módulos, uma PG de razão $\\frac13$. A distância é $\\frac{18}{1-\\frac13}=27$ m."
      },
      {
        "title": "Recorrência",
        "text": "Uma recorrência define termos por meio dos anteriores. Na convenção $F_1=F_2=1$, Fibonacci segue $F_n=F_{n-1}+F_{n-2}$ a partir do terceiro termo.\nA mesma regra com início $2,6$ dá $8,14,22,36$ em seguida. O sexto termo é $36$, contando os dois iniciais.\nUma convenção frequente usa $F_0=0$ e $F_1=1$. Nesse caso, $F_2=1$ e os termos coincidem com os da convenção anterior para índices positivos. Já uma lista cujo primeiro termo é $a_1=0$ desloca os índices. Anote sempre o índice sobre cada termo antes de contar posições.\nPara somar sem listar todos os termos, escreva $F_j=F_{j+2}-F_{j+1}$. Ao somar de $j=1$ até $n$, as parcelas internas se cancelam e sobra $F_{n+2}-F_2$. Assim, os seis primeiros termos iniciados em $1,1$ somam $F_8-1=21-1=20$."
      },
      {
        "title": "Interpolação e soma da PA",
        "text": "Ao inserir $k$ meios entre $a$ e $b$, criam-se $k+1$ intervalos. A razão é $\\displaystyle \\frac{b-a}{k+1}$. Entre $2$ e $18$, três meios dão passos de $4$ e termos internos $6,10,14$.\nEmparelhando os extremos, a média dos termos é $\\displaystyle \\frac{a_1+a_n}{2}$. Logo $\\displaystyle S_n=\\frac{n(a_1+a_n)}{2}$. Na sequência anterior, $\\displaystyle S_5=\\frac{5(2+18)}{2}=50$.\nTrês termos consecutivos podem ser escritos como $m-r,m,m+r$. Se a soma é $30$ e o produto é $840$, comece por $3m=30$, logo $m=10$. Use a diferença de quadrados no produto, $10(100-r^2)=840$.\nAssim, $100-r^2=84$, de onde $r^2=16$. A condição de PA crescente seleciona $r=4$ e os termos são $6,10,14$. Sem essa condição, a ordem inversa também satisfaz os dados."
      },
      {
        "title": "Erros frequentes e síntese",
        "text": "Conte os intervalos entre termos e preserve a exigência de desigualdade estrita no arredondamento do índice. Antes de somar infinitos termos, confira a razão e o tipo de grandeza.\nIdentifique primeiro se a regra usa diferença, fator ou recorrência. A partir daí, declare o índice inicial e escreva o termo ou a soma correspondente."
      },
      {
        "title": "Referências para aprofundar",
        "text": "MORGADO, Augusto César; CARVALHO, Paulo Cezar Pinto. Matemática Discreta. 3. ed. SBM, 2022. Coleção PROFMAT. ISBN 978-85-8337-178-6. Ficha, sumário ou prefácio público consultado. Progressões, matemática financeira, combinatória e probabilidade no sumário editorial.\nOPENSTAX. Algebra and Trigonometry 2e. Síntese do capítulo 13: Sequences, Probability, and Counting Theory. Texto ou seção pública consultada. Sequências, somas, progressões, princípio de contagem, permutações, combinações e binômio."
      }
    ]
  },
  "14": {
    "intro": "Matrizes organizam relações entre linhas e colunas. O produto combina essas relações e o determinante informa se uma transformação quadrada é reversível.",
    "tip": "Anote dimensões antes do produto e identifique operações reversíveis antes de calcular determinante ou inversa.",
    "references": [
      "linear-sbm",
      "linear-obmep"
    ],
    "sections": [
      {
        "title": "Produto, dimensão e ordem",
        "text": "Se $A$ tem dimensões $m\\times n$ e $B$ tem dimensões $n\\times p$, a entrada $(i,j)$ de $AB$ é $\\sum_{k=1}^n a_{ik}b_{kj}$. O índice $k$ percorre a linha de $A$ e a coluna de $B$, então as dimensões internas devem coincidir. O resultado tem dimensões $m\\times p$. A distribuição $A(B+C)=AB+AC$ decorre de distribuir cada termo dentro da soma, sob compatibilidade de dimensões."
      },
      {
        "title": "Determinante, dependência e inversa",
        "text": "Para uma matriz quadrada, trocar duas linhas muda o sinal do determinante. Multiplicar uma linha por $k$ multiplica o determinante por $k$. Somar a uma linha um múltiplo de outra preserva o determinante. Essas propriedades permitem fazer eliminação, registrando os fatores e sinais até obter uma matriz triangular. Nela, o determinante é o produto dos elementos da diagonal.\nSe uma linha é combinação de outras, elimine-a usando somas de múltiplos. A linha nula resultante mostra que o determinante é zero. Se $A$ é invertível, $AA^{-1}=I$ dá $\\det(A)\\det(A^{-1})=1$. Na outra direção, se o determinante é não nulo, o escalonamento produz pivô em cada coluna e permite reduzir $A$ à identidade. Aplicar as mesmas operações à identidade produz a inversa."
      },
      {
        "title": "Exemplo resolvido: produto é calculado na ordem indicada",
        "text": "Sejam $A=\\begin{pmatrix}1&2\\\\0&1\\end{pmatrix}$ e $B=\\begin{pmatrix}2&0\\\\1&3\\end{pmatrix}$. A entrada superior esquerda de $AB$ dá $1\\cdot2+2\\cdot1=4$, enquanto a de $BA$ dá $2\\cdot1+0\\cdot0=2$. Uma única diferença prova que os produtos não coincidem. Já $AB+AC$ pode ser reagrupado em $A(B+C)$ quando a soma faz sentido."
      },
      {
        "title": "Exemplo resolvido: ver singularidade sem expandir o determinante",
        "text": "Considere $M=\\begin{pmatrix}1&0&2\\\\0&1&-1\\\\3&2&4\\end{pmatrix}$. A terceira linha é três vezes a primeira mais duas vezes a segunda. Subtrair esses múltiplos preserva o determinante e produz uma linha nula. Logo $\\det M=0$ e $M$ não admite inversa. A verificação da combinação usa também a última coluna: $3\\cdot2+2\\cdot(-1)=4$."
      },
      {
        "title": "Índices e simetria",
        "text": "Em $A=(a_{ij})$, o primeiro índice identifica a linha e o segundo a coluna. Com $a_{ij}=2i+j^2$, $a_{23}=4+9=13$.\nA transposta troca linhas por colunas. Se $A=A^T$, então $a_{ij}=a_{ji}$. Assim, $a_{12}=3x-1$ e $a_{21}=8$ exigem $x=3$ numa matriz simétrica.\nPara montar uma matriz quadrada de ordem três definida por $m_{ij}=j^2-i+1$, fixe primeiro $i=1$ e percorra $j=1,2,3$. Obtenha $1,4,9$. Aumentar o índice da linha em uma unidade reduz todas as entradas em um.\nAs linhas seguintes são $(0,3,8)$ e $(-1,2,7)$. A diferença constante antecipa uma dependência entre linhas, útil antes de desenvolver o determinante."
      },
      {
        "title": "Expansão por cofatores",
        "text": "No determinante de ordem três, escolha uma linha com zeros. Cada parcela é a entrada multiplicada por $(-1)^{i+j}$ e pelo determinante da matriz que resta ao retirar a linha $i$ e a coluna $j$. Na primeira linha, os sinais são $+,-,+$.\nPara $\\displaystyle M=\\begin{pmatrix}2&0&1\\\\1&3&4\\\\0&2&5\\end{pmatrix}$, o termo central desaparece. O primeiro menor vale $3\\cdot5-4\\cdot2=7$ e o último vale $1\\cdot2-3\\cdot0=2$. Logo $\\det M=2\\cdot7+1\\cdot2=16$. Um determinante não nulo confirma a independência das linhas."
      },
      {
        "title": "Erros frequentes e síntese",
        "text": "A ordem no produto importa e as dimensões podem tornar apenas uma das ordens possível. Para calcular o determinante por eliminação, registre trocas e multiplicações de linhas.\nAnote dimensões antes do produto e identifique operações reversíveis antes de calcular determinante ou inversa."
      },
      {
        "title": "Referências para aprofundar",
        "text": "HEFEZ, Abramo; FERNANDEZ, Cecília S. Introdução à Álgebra Linear. 3. ed. SBM, 2022. Coleção PROFMAT. ISBN 978-85-8337-167-0. Ficha, sumário ou prefácio público consultado. Material de Álgebra Linear; no sumário, sistemas lineares e matrizes, e determinantes.\nIMPA. Portal da OBMEP. Matrizes e Sistemas Lineares. Material teórico. Texto ou seção pública consultada. Sistemas lineares e resolução por escalonamento."
      }
    ]
  },
  "15": {
    "intro": "Um sistema reúne condições que devem valer ao mesmo tempo. Escalonar preserva suas soluções, enquanto os pivôs revelam quais variáveis já estão determinadas.",
    "tip": "Mantenha os termos independentes visíveis no escalonamento e valide a solução nas equações originais.",
    "references": [
      "linear-sbm",
      "linear-obmep"
    ],
    "sections": [
      {
        "title": "Por que a eliminação preserva soluções?",
        "text": "Trocar equações, multiplicar uma equação por escalar não nulo ou somar a ela um múltiplo de outra são operações reversíveis. Dessa forma, cada solução da forma original também satisfaz o sistema transformado e vice-versa.\nNo sistema escalonado, leia o termo independente de cada linha. Uma equação $0=b$ com $b\\ne0$ impede qualquer solução. Se todas as equações são consistentes e há pivô em cada coluna das incógnitas, a solução é única. Se o sistema é consistente e faltam pivôs, as variáveis livres geram infinitas soluções sobre os reais. Quando a matriz de coeficientes $A$ é quadrada com $\\det A\\ne0$, a regra de Cramer dá $x_i=\\frac{\\det A_i}{\\det A}$. A matriz $A_i$ é obtida substituindo a coluna $i$ de $A$ pelo vetor $B$ dos termos independentes."
      },
      {
        "title": "Exemplo resolvido: uma família com três tipos de solução",
        "text": "Considere $x+y=4$ e $2x+ay=b$. Subtraia duas vezes a primeira equação da segunda. A equação restante é $(a-2)y=b-8$. Se $a\\ne2$, ela determina $y$ e a primeira determina $x$. Se $a=2$ e $b=8$, as duas retas coincidem, e qualquer $y$ fornece $x=4-y$. Se $a=2$ e $b\\ne8$, surge uma contradição."
      },
      {
        "title": "Exemplo resolvido: reconstruir idades em dois momentos",
        "text": "As idades atuais de duas pessoas somam $54$ anos. Há seis anos, a idade da mais velha era o dobro da idade da mais nova. Se $u$ e $v$ são as idades atuais, $u+v=54$ e $u-6=2(v-6)$. Simplificar a segunda dá $u=2v-6$. Da soma, $3v=60$, então $v=20$ e $u=34$. Há seis anos, $28$ e $14$ confirmam a relação."
      },
      {
        "title": "Escalonamento",
        "text": "Na matriz aumentada, a última coluna contém os termos independentes. Troque linhas, multiplique uma linha por constante não nula ou some a ela um múltiplo de outra até obter zeros abaixo dos pivôs.\nEm $x+y+z=11$, $y-2z=1$ e $3z=6$, comece pela última linha. Resultam $z=2$, depois $y=5$ e finalmente $x=4$.\nPara construir a forma escalonada, parta de $x+y+z=6$, $2x+3y+z=11$ e $x+2y+3z=14$. Subtraia duas vezes a primeira linha da segunda e uma vez a primeira da terceira. Sobram $y-z=-1$ e $y+2z=8$.\nSubtraia a nova segunda da terceira para obter $3z=9$. Daí $z=3$, $y=2$ e $x=1$. Na matriz aumentada, aplique cada operação também à última coluna."
      },
      {
        "title": "Sistemas homogêneos",
        "text": "Se $B=0$, a solução nula sempre existe. Com $n$ incógnitas e posto $r$ igual ao número de pivôs da matriz dos coeficientes, há $n-r$ variáveis livres. Para uma matriz quadrada de determinante não nulo, todos os pivôs existem e só a solução nula é possível.\nPor exemplo, $x-2y+z=0$ e $y+z=0$ têm dois pivôs e três incógnitas. Tome $z=t$. A segunda equação fornece $y=-t$. A primeira dá $x=2y-z=-3t$. As soluções são $(-3t,-t,t)$ para todo $t$ real.\nA escolha $t=0$ produz a solução nula. Qualquer outro valor fornece uma solução não nula, mostrando por que a presença de uma variável livre em sistema homogêneo real implica infinitas soluções."
      },
      {
        "title": "Equações matriciais",
        "text": "Para resolver $AX=B$ com $A$ invertível, multiplique à esquerda por $A^{-1}$ e obtenha $X=A^{-1}B$. Já em $XA=B$, multiplique à direita, obtendo $X=BA^{-1}$. Manter a ordem dos fatores é indispensável.\nSe $\\displaystyle A=\\begin{pmatrix}2&1\\\\1&1\\end{pmatrix}$ e $\\displaystyle B=\\begin{pmatrix}7&4\\\\5&3\\end{pmatrix}$, cada coluna de $X$ em $AX=B$ resolve um sistema com os mesmos coeficientes. Para a primeira, $2x+y=7$ e $x+y=5$, logo $x=2$ e $y=3$.\nNa segunda, $2u+v=4$ e $u+v=3$, de onde $u=1$ e $v=2$. Reúna as soluções em colunas, $\\displaystyle X=\\begin{pmatrix}2&1\\\\3&2\\end{pmatrix}$. Multiplicar $A$ por $X$ reproduz as duas colunas de $B$."
      },
      {
        "title": "Erros frequentes e síntese",
        "text": "Determinante nulo exclui solução única, mas é a consistência que distingue sistema impossível de indeterminado. Em problemas de tempo, aplique a mudança a todas as grandezas avaliadas na mesma data.\nMantenha os termos independentes visíveis no escalonamento e valide a solução nas equações originais."
      },
      {
        "title": "Referências para aprofundar",
        "text": "HEFEZ, Abramo; FERNANDEZ, Cecília S. Introdução à Álgebra Linear. 3. ed. SBM, 2022. Coleção PROFMAT. ISBN 978-85-8337-167-0. Ficha, sumário ou prefácio público consultado. Material de Álgebra Linear; no sumário, sistemas lineares e matrizes, e determinantes.\nIMPA. Portal da OBMEP. Matrizes e Sistemas Lineares. Material teórico. Texto ou seção pública consultada. Sistemas lineares e resolução por escalonamento."
      }
    ]
  },
  "16": {
    "intro": "Uma contagem depende daquilo que distingue dois resultados. Desenhar as escolhas ou separar casos ajuda a explicar por que se deve somar, multiplicar ou dividir.",
    "tip": "Identifique cada resultado, determine se ordem e repetição importam e documente por que os casos não se sobrepõem.",
    "references": [
      "discrete-sbm",
      "sequences-open"
    ],
    "sections": [
      {
        "title": "Critérios de contagem",
        "text": "Multiplique as quantidades de opções quando cada etapa é seguida pelo mesmo número de escolhas viáveis. Se esse número varia, separe casos disjuntos ou some as continuações de cada ramo. Na seleção de $k$ pessoas entre $n$ sem repetição, se a ordem interessa, a contagem é $n(n-1)\\cdots(n-k+1)$. Se a ordem é irrelevante, as $k!$ permutações de cada grupo descrevem o mesmo resultado, dando $\\binom nk$. Em restrições do tipo “pelo menos um”, o complemento pode reduzir o número de casos."
      },
      {
        "title": "Exemplo resolvido: vizinhança proibida pela contagem complementar",
        "text": "Cinco livros distintos ocupam uma prateleira e dois títulos específicos devem ficar separados. Há $5!=120$ ordens totais. Conte as proibidas tratando os dois títulos juntos como um bloco: os quatro objetos resultantes se ordenam de $4!$ modos, e o bloco tem duas ordens internas. Sobram $120-2\\cdot24=72$ linhas válidas."
      },
      {
        "title": "Exemplo resolvido: casos com restrição de paridade",
        "text": "Quantos números pares de três algarismos distintos podem ser feitos com $0,1,2,3,4$? Se a unidade é zero, a centena tem quatro escolhas e a dezena três, dando $12$. Se a unidade é $2$ ou $4$, há duas escolhas para ela, três para a centena não nula e três para a dezena, dando $18$. Os casos são disjuntos, portanto o total é $30$."
      },
      {
        "title": "Cargos, comissões e restrições de composição",
        "text": "O fatorial $n!=n(n-1)\\cdots1$ conta ordens de todos os $n$ elementos distintos, com $0!=1$. Para preencher $k$ cargos distintos com $n$ pessoas, o arranjo é $\\displaystyle A_{n,k}=\\frac{n!}{(n-k)!}$. Em uma comissão sem cargos, cada grupo apareceria em $k!$ ordens, então dividimos por esse fator e obtemos $\\displaystyle\\binom nk=\\frac{n!}{k!(n-k)!}$.\nUma comissão de três pessoas deve ter ao menos uma representante do turno da manhã. Há quatro candidatas de manhã e cinco à tarde. Do total $\\binom93=84$, exclua as $\\binom53=10$ com todas as pessoas à tarde. Restam $74$. Também se pode separar por quantidade de pessoas da manhã. Os casos dão $\\binom41\\binom52=40$, $\\binom42\\binom51=30$ e $\\binom43=4$."
      },
      {
        "title": "Filas, blocos e permutações",
        "text": "Se quatro livros de uma coleção precisam ficar juntos entre sete livros distintos, compacte a coleção em um bloco. São quatro objetos para alinhar, incluindo o bloco. Cada ordem admite $4!$ arranjos internos e produz $4!\\cdot4!=576$ filas. Para seis pessoas distintas à mesa circular, fixar uma como referência elimina apenas a duplicação por rotação. Restam $5!=120$ posições quando as reflexões são consideradas distintas.\nNa palavra ARARA, trocar os três A entre si ou os dois R entre si não muda a escrita. Cada ordem visível é contada $3!\\cdot2!$ vezes ao distinguir provisoriamente as letras. O total é $\\displaystyle\\frac{5!}{3!\\,2!}=10$."
      },
      {
        "title": "Caminhos mínimos e distribuição de unidades",
        "text": "Para ir seis quarteirões a leste e dois ao norte em um percurso mínimo sem obstáculos, todo caminho tem oito passos. Escolher as duas posições ocupadas pelos passos ao norte determina as seis restantes. Há $\\binom82=28$ trajetos.\nPara distribuir nove fichas iguais entre três caixas identificadas, todas com pelo menos uma ficha, reserve uma ficha para cada caixa. Entre as seis restantes, cada distribuição corresponde a uma fila de seis marcas e dois separadores. Separadores juntos indicam que uma caixa não recebeu fichas adicionais. Escolher suas duas posições dá $\\binom82=28$. Se as caixas não fossem identificadas, várias dessas distribuições passariam a representar o mesmo resultado."
      },
      {
        "title": "Erros frequentes e síntese",
        "text": "Colocar zero na primeira posição produz um código de três posições, mas não um número de três algarismos. Contar separadamente cada ocorrência de uma condição pode repetir resultados.\nIdentifique cada resultado, determine se ordem e repetição importam e documente por que os casos não se sobrepõem."
      },
      {
        "title": "Referências para aprofundar",
        "text": "MORGADO, Augusto César; CARVALHO, Paulo Cezar Pinto. Matemática Discreta. 3. ed. SBM, 2022. Coleção PROFMAT. ISBN 978-85-8337-178-6. Ficha, sumário ou prefácio público consultado. Progressões, matemática financeira, combinatória e probabilidade no sumário editorial.\nOPENSTAX. Algebra and Trigonometry 2e. Síntese do capítulo 13: Sequences, Probability, and Counting Theory. Texto ou seção pública consultada. Sequências, somas, progressões, princípio de contagem, permutações, combinações e binômio."
      }
    ]
  },
  "17": {
    "intro": "A expansão binomial transforma a escolha de fatores em contagem. As formas algébrica e polar dos números complexos permitem escolher entre operar com componentes ou com módulo e argumento.",
    "tip": "Isole o expoente no binômio e use a forma que torna a operação complexa mais simples, visualizando o resultado no plano.",
    "references": [
      "discrete-sbm",
      "sequences-open",
      "coordinates-open",
      "complex-open"
    ],
    "sections": [
      {
        "title": "O termo binomial vem de escolhas",
        "text": "Em $(a+b)^n$, com $n$ inteiro não negativo, selecione $b$ de exatamente $k$ fatores. As outras parcelas são $a$. Cada escolha produz $a^{n-k}b^k$ e existem $\\binom nk$ escolhas. Por isso o termo de índice $k$ é $\\binom nk a^{n-k}b^k$ e sua posição é $k+1$. Se as parcelas dependem de $x$, monte a equação do expoente e só aceite índices inteiros em $0,1,\\ldots,n$."
      },
      {
        "title": "Representações do número complexo",
        "text": "Em $z=a+bi$, com $i^2=-1$, o ponto $(a,b)$ representa o número no plano. Seu módulo é $\\sqrt{a^2+b^2}$ e seu conjugado é $a-bi$. Multiplicar $z$ por seu conjugado dá $|z|^2$, resultado real que permite dividir por um complexo não nulo. Para $z\\ne0$, escreva $z=r(\\cos\\theta+i\\sin\\theta)$. A multiplicação nessa forma multiplica módulos e soma argumentos. A dedução é a distributiva associada às fórmulas de soma de ângulos."
      },
      {
        "title": "Exemplo resolvido: coeficiente de um expoente específico",
        "text": "Em $\\left(2x^2-\\frac{1}{x}\\right)^5$ com $x\\ne0$, o termo que escolhe a segunda parcela $k$ vezes tem expoente $2(5-k)-k=10-3k$. Para $x^4$, resolvemos $10-3k=4$, logo $k=2$. O coeficiente é $\\binom52 2^3(-1)^2=80$. O sinal depende da escolha da parcela negativa."
      },
      {
        "title": "Exemplo resolvido: uma potência por reflexão e rotação",
        "text": "O complexo $-1-i$ tem módulo $\\sqrt2$ e argumento $\\frac{5\\pi}{4}$, pois suas duas coordenadas são negativas. Ao elevar à quarta potência, o módulo vira $4$ e o argumento $5\\pi$, equivalente a $\\pi$. O valor é $-4$. Como verificação, $(-1-i)^2=2i$ e $(2i)^2=-4$."
      },
      {
        "title": "Somas de coeficientes e posição do máximo",
        "text": "Em qualquer polinômio $P$, substituir $x$ por $1$ faz cada potência valer $1$. Assim, $P(1)$ é a soma dos coeficientes. Para $P(x)=(3x-2)^4$, a soma é $(3-2)^4=1$. Em $P(-1)$, os termos de expoente ímpar mudam de sinal. A média de $P(1)$ e $P(-1)$ recupera a soma dos coeficientes de expoente par.\nNo caso de $(1+x)^n$, a razão de um coeficiente para o anterior, a partir de $\\binom nk$, é $\\displaystyle\\frac{\\binom n{k+1}}{\\binom nk}=\\frac{n-k}{k+1}$. Enquanto essa razão é maior que $1$, os valores crescem. Há um máximo central para $n$ par e dois iguais para $n$ ímpar. Para parcelas com outros fatores, as potências de seus coeficientes também precisam entrar na comparação."
      },
      {
        "title": "Conjugado, módulo e divisão",
        "text": "O conjugado de $a+bi$ é $a-bi$. Ao multiplicá-los, os termos imaginários se cancelam e resulta $a^2+b^2=|z|^2$. O módulo $|z|=\\sqrt{a^2+b^2}$ mede a distância do ponto $(a,b)$ à origem.\nPara calcular $\\displaystyle\\frac{3+2i}{1-i}$, multiplique numerador e denominador por $1+i$. O numerador se torna $3+3i+2i-2=1+5i$, e o denominador, $1+1=2$. Portanto, obtemos $\\displaystyle\\frac{1}{2}+\\frac{5}{2}i$. O conjugado deve ser aplicado aos dois termos da razão para preservar o quociente."
      },
      {
        "title": "Forma polar e teorema de De Moivre",
        "text": "Para $z\\ne0$, escreva $z=r(\\cos\\theta+i\\sin\\theta)$, com $r=|z|$. O ângulo indica a direção do vetor. Ao multiplicar dois números complexos, multiplicam-se os módulos e somam-se os argumentos, pelas fórmulas de adição de seno e cosseno. Por isso, elevar à potência inteira positiva $n$ leva a $r^n(\\cos n\\theta+i\\sin n\\theta)$.\nO ponto $1-i$ está no quarto quadrante. Seu módulo é $\\sqrt2$ e um argumento é $-45^\\circ$. Elevando à sexta potência, obtemos módulo $8$ e argumento $-270^\\circ$, equivalente a $90^\\circ$. Logo, $(1-i)^6=8i$. A forma polar também funciona em radianos, contanto que toda a conta use a mesma unidade angular."
      },
      {
        "title": "Erros frequentes e síntese",
        "text": "O termo que escolhe zero ocorrências de uma parcela ainda existe. Na forma polar, mantenha a unidade angular e confira o quadrante por ambas as coordenadas.\nIsole o expoente no binômio e use a forma que torna a operação complexa mais simples, visualizando o resultado no plano."
      },
      {
        "title": "Referências para aprofundar",
        "text": "MORGADO, Augusto César; CARVALHO, Paulo Cezar Pinto. Matemática Discreta. 3. ed. SBM, 2022. Coleção PROFMAT. ISBN 978-85-8337-178-6. Ficha, sumário ou prefácio público consultado. Progressões, matemática financeira, combinatória e probabilidade no sumário editorial.\nOPENSTAX. Algebra and Trigonometry 2e. Síntese do capítulo 13: Sequences, Probability, and Counting Theory. Texto ou seção pública consultada. Sequências, somas, progressões, princípio de contagem, permutações, combinações e binômio.\nOPENSTAX. Algebra and Trigonometry 2e. Síntese do capítulo 2: Equations and Inequalities. Texto ou seção pública consultada. Coordenadas, distância, ponto médio, equação da circunferência e complexos algébricos.\nOPENSTAX. Algebra and Trigonometry 2e. Seção 10.5: Polar Form of Complex Numbers. Texto ou seção pública consultada. Plano complexo, módulo, argumento, forma polar e fórmula de De Moivre."
      }
    ]
  },
  "18": {
    "intro": "Nesta revisão, compare os testes que confirmam uma sequência, uma solução de sistema e uma contagem. Cada um exige um dado estrutural que pode ficar escondido na fórmula.",
    "tip": "Após resolver, use uma verificação que faça sentido para a representação: substituir, contar de outro modo ou confrontar módulo e posição.",
    "references": [
      "discrete-sbm",
      "sequences-open",
      "linear-sbm",
      "complex-open"
    ],
    "sections": [
      {
        "title": "Escolher um teste independente",
        "text": "Para validar PA ou PG, compare diferenças ou fatores de termos consecutivos. Em um sistema, substitua a solução nas equações iniciais. Em uma contagem, confronte casos com complemento se as duas abordagens forem simples. Num binômio, confirme o índice pelo expoente procurado. Para um complexo polar, compare o quadrante e o módulo com o resultado de cálculo algébrico."
      },
      {
        "title": "Exemplo resolvido: sequência e contagem com um mesmo índice",
        "text": "Os termos de uma PA são $5,9,13,\\ldots$. Quantos pares de posições distintas podem ser escolhidos entre os termos positivos menores que $30$? A condição $5+4(n-1)<30$ equivale a $n<\\frac{29}{4}$. Logo há sete posições, de $1$ a $7$. Como um par de posições não tem ordem, a resposta é $\\binom72=21$. Se a questão pedisse primeiro e segundo lugares, seriam $7\\cdot6=42$."
      },
      {
        "title": "Exemplo resolvido: inversa e solução conferida",
        "text": "Considere $A=\\begin{pmatrix}1&1\\\\2&3\\end{pmatrix}$ e $b=\\begin{pmatrix}5\\\\13\\end{pmatrix}$. Como $\\det A=1$, a solução de $Ax=b$ é única. Subtraindo duas vezes a primeira linha da segunda, obtemos $x_2=3$. Então $x_1=2$. O vetor resolve a primeira por $2+3=5$ e a segunda por $4+9=13$."
      },
      {
        "title": "PG finita, infinita e contagem de parcelas",
        "text": "Em uma PG, cada termo é obtido multiplicando o anterior pela razão $q$. Um percurso começa com $81$ m e cada nova etapa mede um terço da anterior. Após quatro etapas, são $81+27+9+3=120$ m. O total de infinitas etapas é $\\displaystyle\\frac{81}{1-\\frac{1}{3}} = 121{,}5$ m.\nA dedução usa $S_n-qS_n=a_1-a_1q^n$, de modo que $\\displaystyle S_n=\\frac{a_1(1-q^n)}{1-q}$ para $q\\ne1$. O termo $q^n$ tende a zero quando $|q|<1$. Na lista $81,27,9,3,1$, o $1$ é o quinto termo. Encontrar quatro multiplicações pela razão significa contar quatro intervalos, aos quais se soma o termo inicial."
      },
      {
        "title": "Contagem com restrições e coeficientes",
        "text": "Com os algarismos $0,1,2,3$, monte números pares de três algarismos distintos. Terminando em zero, a centena tem três opções e a dezena tem duas, dando seis. Terminando em dois, a centena tem duas opções, $1$ ou $3$, e a dezena tem duas, pois o zero continua disponível. Chegamos a $6+4=10$. Separar as unidades é importante porque o zero altera o número de centenas disponíveis.\nPara o coeficiente de $x^3$ em $(2x-3)^4$, escolha três fatores $2x$ e um fator $-3$. A contribuição é $\\binom43\\cdot2^3(-3)=-96$. Se o enunciado pedir a soma de todos os coeficientes, substitua $x$ por $1$ e obtenha $(2-3)^4=1$."
      },
      {
        "title": "Ciclos, inversos e raízes complexas",
        "text": "Sendo $i^4=1$, reduzir o expoente módulo $4$ basta para potências de $i$. Assim, $i^{59}=i^3=-i$. Para $z\\ne0$, vale $\\displaystyle\\frac{1}{z}=\\frac{\\bar z}{|z|^2}$. Em particular, o inverso de $3i$ é $\\displaystyle-\\frac{i}{3}$, porque o produto $\\displaystyle3i\\cdot\\left(-\\frac{i}{3}\\right)$ vale $1$.\nEm $z^3=-8$, cada raiz tem módulo $2$. Para os argumentos, $3\\theta$ pode ser $180^\\circ$, $540^\\circ$ ou $900^\\circ$ dentro de três voltas consecutivas. Portanto, $\\theta$ pode ser $60^\\circ$, $180^\\circ$ ou $300^\\circ$ em uma volta. A raiz real é $-2$ e há outras duas raízes complexas."
      },
      {
        "title": "Erros frequentes e síntese",
        "text": "Uma desigualdade de índice pode ser estrita. Uma multiplicação à direita em equação matricial não pode ser trocada pela mesma multiplicação à esquerda. Índice binomial e posição diferem em uma unidade.\nApós resolver, use uma verificação que faça sentido para a representação: substituir, contar de outro modo ou confrontar módulo e posição."
      },
      {
        "title": "Referências para aprofundar",
        "text": "MORGADO, Augusto César; CARVALHO, Paulo Cezar Pinto. Matemática Discreta. 3. ed. SBM, 2022. Coleção PROFMAT. ISBN 978-85-8337-178-6. Ficha, sumário ou prefácio público consultado. Progressões, matemática financeira, combinatória e probabilidade no sumário editorial.\nOPENSTAX. Algebra and Trigonometry 2e. Síntese do capítulo 13: Sequences, Probability, and Counting Theory. Texto ou seção pública consultada. Sequências, somas, progressões, princípio de contagem, permutações, combinações e binômio.\nHEFEZ, Abramo; FERNANDEZ, Cecília S. Introdução à Álgebra Linear. 3. ed. SBM, 2022. Coleção PROFMAT. ISBN 978-85-8337-167-0. Ficha, sumário ou prefácio público consultado. Material de Álgebra Linear; no sumário, sistemas lineares e matrizes, e determinantes.\nOPENSTAX. Algebra and Trigonometry 2e. Seção 10.5: Polar Form of Complex Numbers. Texto ou seção pública consultada. Plano complexo, módulo, argumento, forma polar e fórmula de De Moivre."
      }
    ]
  },
  "19": {
    "intro": "Medidas de centro descrevem valores típicos, mas conjuntos com o mesmo centro podem ter distribuições muito diferentes. As medidas de dispersão quantificam essa diferença.",
    "tip": "Pergunte o que a medida resume, que denominador é adequado e se um único valor extremo pode alterar muito a leitura.",
    "references": [
      "statistics-gen",
      "statistics-open"
    ],
    "sections": [
      {
        "title": "Centro e efeitos de uma mudança nos dados",
        "text": "A média de $n$ valores é a soma dividida por $n$. Se os valores são organizados em grupos, cada média de grupo precisa ser multiplicada pelo tamanho do grupo para recuperar sua soma. A mediana usa a posição central após ordenar os valores. Em quantidade par de valores, toma-se a média dos dois centrais. A moda é um valor de frequência máxima, e pode haver mais de uma moda em uma série."
      },
      {
        "title": "Variância e desvio padrão",
        "text": "Para uma população de tamanho $n$, a variância é $\\sigma^2=\\frac1n\\sum_{j=1}^n(x_j-\\mu)^2$. Os quadrados evitam cancelamentos e atribuem peso maior aos valores mais distantes. O desvio padrão $\\sigma$ restaura a unidade original. Na variância amostral usual que estima a variância populacional, usa-se $n-1$ no denominador para $n\\ge2$. Leia a descrição do conjunto antes de decidir.\nSomar a mesma constante a todos os valores desloca a média pela mesma constante. As diferenças para a nova média ficam iguais e o desvio padrão se mantém. Multiplicar os valores por $a$ multiplica cada diferença por $a$, a variância por $a^2$ e o desvio padrão por $|a|$."
      },
      {
        "title": "Exemplo resolvido: mesmo centro, dispersões distintas",
        "text": "As séries $A=(8,10,10,10,12)$ e $B=(4,10,10,10,16)$ têm média, mediana e moda iguais a $10$. Em $A$, as duas diferenças não nulas têm módulo $2$, dando variância populacional $\\frac85$. Em $B$, o módulo é $6$, dando $\\frac{72}{5}$. O desvio padrão de $B$ é três vezes o de $A$ porque todas as diferenças em relação a $10$ foram multiplicadas por três."
      },
      {
        "title": "Exemplo resolvido: média combinada de turmas",
        "text": "Uma turma de $18$ pessoas obteve média $7$ e outra de $12$ teve média $8{,}5$. Juntas, as somas são $18\\cdot7+12\\cdot8{,}5=228$. Dividir por $30$ dá média $7{,}6$, mais próxima da média da turma maior. A mediana conjunta não pode ser determinada apenas por essas duas médias."
      },
      {
        "title": "Mediana, moda e valores extremos",
        "text": "A mediana divide a lista ordenada ao meio. Com $n$ ímpar, leia a posição $\\displaystyle\\frac{n+1}{2}$. Com $n$ par, faça a média das posições $\\displaystyle\\frac{n}{2}$ e $\\displaystyle\\frac{n}{2}+1$. A moda é o valor com maior frequência. Se vários valores empatam na frequência máxima, a distribuição pode ter mais de uma moda. Em listas sem repetição, é comum a prova usar a convenção amodal.\nOs tempos em minutos $5,5,7,10,12,31$ têm posições centrais $7$ e $10$, então a mediana é $8{,}5$. O valor mais frequente é $5$. Se $31$ for corrigido para $19$, a mediana e a moda se mantêm e a média cai $\\displaystyle\\frac{31-19}{6}=2$ minutos. Isso mostra como a média responde a valores extremos."
      },
      {
        "title": "Transformações nos dados",
        "text": "Em $Y=aX+b$, a média se torna $a\\bar x+b$. Subtraindo a média nova de cada dado novo, a constante $b$ desaparece e cada desvio é multiplicado por $a$. A variância fica multiplicada por $a^2$ e o desvio padrão por $|a|$.\nSe a média original é $7$ e o desvio padrão é $2$, a transformação $Y=3X-1$ dá média $20$ e desvio padrão $6$. Somar uma mesma quantidade a todos os dados desloca o centro inteiro e preserva os afastamentos."
      },
      {
        "title": "Erros frequentes e síntese",
        "text": "Diferencie variância populacional de amostral e escreva a unidade do resultado. Média resume todos os valores, enquanto mediana exige a ordenação.\nPergunte o que a medida resume, que denominador é adequado e se um único valor extremo pode alterar muito a leitura."
      },
      {
        "title": "Referências para aprofundar",
        "text": "MORETTIN, Pedro A.; BUSSAB, Wilton O. Estatística Básica. 10. ed. Saraiva Uni. ISBN 978-65-87958-49-1. Ficha, sumário ou prefácio público consultado. Descrição editorial da edição, estatística descritiva e análise exploratória.\nOPENSTAX. Introductory Statistics 2e. Síntese do capítulo 2: Descriptive Statistics. Texto ou seção pública consultada. Medidas de posição e dispersão, tabelas e tipos de gráficos."
      }
    ]
  },
  "20": {
    "intro": "Tabelas e gráficos comunicam distribuição. Para extrair uma conclusão, identifique a variável, as fronteiras de classe, o denominador das proporções e o significado da altura ou da área do desenho.",
    "tip": "Confira o total pela última frequência acumulada e leia a escala vertical para saber o que a altura de cada gráfico mede.",
    "references": [
      "statistics-gen",
      "statistics-open",
      "histogram-open"
    ],
    "sections": [
      {
        "title": "Aprender a ler tabela e classes",
        "text": "A frequência absoluta conta registros e a relativa divide essa contagem pelo total. A acumulada soma as classes anteriores e a atual. Ela só é interpretável na ordem natural da variável ou das classes.\nUm gráfico de barras representa categorias. Em histograma, as colunas representam intervalos e a área traduz frequência. Se as classes têm larguras diferentes, a altura deve ser a frequência por unidade de largura. Uma média calculada com pontos médios de classes geralmente é aproximada, porque os valores individuais dentro de cada intervalo são desconhecidos."
      },
      {
        "title": "Exemplo resolvido: mediana após juntar dois turnos",
        "text": "As quantidades de atrasos $0,1,2,3$ têm frequências $(4,6,2,0)$ de manhã e $(3,1,4,2)$ à tarde. Some as frequências por número de atrasos: $(7,7,6,2)$. São $22$ registros e as posições centrais são a $11^a$ e a $12^a$. A frequência acumulada até zero é $7$ e até um é $14$, então as duas posições correspondem a um atraso. A mediana conjunta é $1$."
      },
      {
        "title": "Exemplo resolvido: larguras diferentes no histograma",
        "text": "Tempos entre $0$ e $5$ minutos reúnem $20$ ocorrências. Tempos entre $5$ e $15$ minutos reúnem $30$. Com classes $[0,5)$ e $[5,15)$, as alturas são $\\frac{20}{5}=4$ e $\\frac{30}{10}=3$ ocorrências por minuto. A classe mais larga tem menor altura e maior área. Um tempo exatamente igual a $5$ pertence apenas à segunda classe."
      },
      {
        "title": "Média por frequência e registros agrupados",
        "text": "Em uma tabela de valores exatos, cada valor $x_i$ participa $f_i$ vezes. Portanto, $\\displaystyle\\bar x=\\frac{\\sum x_i f_i}{\\sum f_i}$. Com $4$ dias de zero chamados, $3$ dias de um chamado e $3$ dias de três chamados, a média é $\\displaystyle\\frac{0\\cdot4+1\\cdot3+3\\cdot3}{10}=1{,}2$ chamado por dia. Os zeros ainda representam quatro dias no denominador.\nQuando a tabela só informa intervalos, a marca de classe é o ponto médio. Com duas observações em $[10,20)$ e seis em $[20,30)$, a estimativa é $\\displaystyle\\frac{2\\cdot15+6\\cdot25}{8}=22{,}5$. A média exata depende das observações dentro de cada intervalo. Também se distingue a classe mediana do valor exato da mediana."
      },
      {
        "title": "Densidade demográfica, ponderação e variação",
        "text": "A densidade demográfica é população dividida pela área. Um município com $12000$ habitantes e $40$ km² tem $300$ habitantes por km². Outro com $12000$ habitantes e $80$ km² tem $150$ habitantes por km². Juntos, são $24000$ habitantes e $120$ km², resultando em $200$ habitantes por km². A ponderação usa as áreas, porque elas são a base da taxa.\nA variação absoluta usa a diferença entre os valores. A relativa compara essa diferença com a medida inicial. Se uma cobertura sobe de $40\\%$ para $50\\%$, aumentou $10$ pontos percentuais, ou $\\displaystyle\\frac{50-40}{40}=25\\%$ da cobertura inicial. Identifique qual das duas leituras foi pedida."
      },
      {
        "title": "Erros frequentes e síntese",
        "text": "Não compare as alturas de um histograma de classes desiguais como se fossem contagens. Na junção de grupos, combine as frequências das mesmas categorias antes de localizar a mediana.\nConfira o total pela última frequência acumulada e leia a escala vertical para saber o que a altura de cada gráfico mede."
      },
      {
        "title": "Referências para aprofundar",
        "text": "MORETTIN, Pedro A.; BUSSAB, Wilton O. Estatística Básica. 10. ed. Saraiva Uni. ISBN 978-65-87958-49-1. Ficha, sumário ou prefácio público consultado. Descrição editorial da edição, estatística descritiva e análise exploratória.\nOPENSTAX. Introductory Statistics 2e. Síntese do capítulo 2: Descriptive Statistics. Texto ou seção pública consultada. Medidas de posição e dispersão, tabelas e tipos de gráficos.\nOPENSTAX. Introductory Statistics 2e. Seção 2.2: Histograms, Frequency Polygons, and Time Series Graphs. Texto ou seção pública consultada. Construção e leitura de histogramas, polígonos de frequência e séries temporais."
      }
    ]
  }
};
