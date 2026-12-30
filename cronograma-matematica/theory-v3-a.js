// Revisão teórica. Os IDs de references correspondem a bibliografia.json.
window.THEORY_V3_A = {
  "4": {
    "intro": "Aprenda a escolher uma família de funções a partir dos dados e a ler o significado matemático de suas raízes, taxas e extremos. Uma boa justificativa recupera a regra e testa se ela atende às condições do problema.",
    "tip": "Associe taxa constante a reta, extremo ao quadrado completado, distância ao módulo e divisibilidade pelo fator linear à avaliação na raiz.",
    "references": [
      "high-school-sbm",
      "affine-open",
      "polynomial-open",
      "functions-open"
    ],
    "sections": [
      {
        "title": "Taxa fixa, valor inicial e mudança de faixa",
        "text": "Na função afim $f(x)=ax+b$, variar a entrada em $h$ varia a saída em $ah$. Basta subtrair $f(x+h)-f(x)$ para ver por que essa diferença independe de $x$. Assim, $a$ é a taxa de variação e $b=f(0)$, quando zero pertence ao domínio. Caso $a=0$, a regra é constante. Caso $b=0$, a forma $ax$ corresponde à função linear.\nEm um gráfico, a inclinação entre dois pontos de abscissas distintas é o quociente entre a variação vertical e a horizontal. Em funções por partes, cada regra vale somente no intervalo indicado. Nas fronteiras, leia os sinais de igualdade antes de avaliar a função."
      },
      {
        "title": "Vértice, raízes, módulo e fator",
        "text": "Para $a\\ne0$, completar o quadrado separa o valor do vértice de uma parcela cujo sinal é o de $a$.\n\\[ax^2+bx+c=a\\left(x+\\frac{b}{2a}\\right)^2+c-\\frac{b^2}{4a}.\\]\nO extremo em toda a reta ocorre em $x=-\\frac{b}{2a}$. Em intervalo fechado que exclui esse ponto, compare as extremidades. Uma raiz é uma entrada de saída zero. O discriminante é $\\Delta=b^2-4ac$. Para a quadrática, completar o quadrado dá $\\left(x+\\frac{b}{2a}\\right)^2=\\frac{\\Delta}{4a^2}$ ao impor $f(x)=0$. Assim, $\\Delta>0$ dá duas raízes reais distintas, $\\Delta=0$ dá uma raiz real dupla e $\\Delta<0$ exclui raízes reais. Em uma raiz de multiplicidade par, o gráfico pode tocar o eixo sem mudar de sinal, pois o fator correspondente tem expoente par.\nO módulo real satisfaz $|u|=u$ se $u\\ge0$ e $|u|=-u$ se $u<0$. Para $r>0$, $|x-a|\\le r$ descreve as entradas a distância de no máximo $r$ de $a$. Para um polinômio $P$, a divisão por $x-r$ dá $P(x)=(x-r)Q(x)+R$ com resto constante. Substituir $x=r$ mostra $R=P(r)$. Por isso $x-r$ divide $P$ exatamente quando $P(r)=0$."
      },
      {
        "title": "Exemplo resolvido: comparar dois planos por faixas",
        "text": "Um plano A cobra $16$ reais mais $3$ por unidade. O plano B cobra $25$ reais até quatro unidades, mais $1$ por unidade excedente. Para $x\\ge0$, $A(x)=16+3x$ e $B(x)=25$ se $x\\le4$, ou $B(x)=21+x$ se $x>4$. Na primeira faixa, igualar os preços dá $x=3$, entrada válida. Na segunda, a equação $16+3x=21+x$ dá $x=\\frac52$, fora da faixa. Logo B fica mais barato para $x>3$. Conferir $x=4$ dá $28$ e $25$, coerente com a mudança de faixa."
      },
      {
        "title": "Exemplo resolvido: máximo em domínio restrito",
        "text": "Uma quantidade segue $Q(x)=30+12x-2x^2$ para $0\\le x\\le2$. A reescrita $Q(x)=48-2(x-3)^2$ mostra a posição do vértice. O ponto admissível mais próximo de $3$ é $2$. Logo a quantidade máxima disponível é $Q(2)=46$. O gráfico é apenas o trecho da parábola entre $0$ e $2$."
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
        "title": "Erros frequentes e síntese",
        "text": "Uma raiz da equação usada para cruzar duas tarifas só vale na faixa onde a equação foi montada. Em questões de máximo, separe a entrada ótima do valor que ela produz. Confira o sinal da inclinação de acordo com a ordem das coordenadas.\nAssocie taxa constante a reta, extremo ao quadrado completado, distância ao módulo e divisibilidade pelo fator linear à avaliação na raiz."
      },
      {
        "title": "Referências para aprofundar",
        "text": "LIMA, Elon Lages; CARVALHO, Paulo Cezar P.; WAGNER, Eduardo; MORGADO, Augusto César. A Matemática do Ensino Médio. Vols. 1–4. SBM. Obra identificada pela ementa institucional; texto integral não consultado. Vols. 1 e 4 em MA 11 para números e funções; vol. 2 em MA 12 e MA 13; vol. 3 em MA 23 e MA 39.\nOPENSTAX. Algebra and Trigonometry 2e. Síntese do capítulo 4: Linear Functions. Texto ou seção pública consultada. Retas, coeficientes, gráficos e modelos lineares.\nOPENSTAX. Algebra and Trigonometry 2e. Síntese do capítulo 5: Polynomial and Rational Functions. Texto ou seção pública consultada. Quadráticas, zeros, multiplicidades, divisão polinomial e funções racionais.\nOPENSTAX. Algebra and Trigonometry 2e. Síntese do capítulo 3: Functions. Texto ou seção pública consultada. Domínio, gráficos, composição, transformações, valor absoluto e inversão."
      }
    ]
  },
  "5": {
    "intro": "Exponenciais descrevem mudanças proporcionais ao que já existe. Logaritmos recuperam o expoente. Para resolver problemas, compare fatores multiplicativos, valide o domínio e observe se a base preserva ou inverte a ordem.",
    "tip": "Escreva a base, o argumento e o intervalo válido. Na modelagem, identifique o fator por período ou subtraia o equilíbrio antes de localizar o fator.",
    "references": [
      "exponential-open",
      "high-school-sbm"
    ],
    "sections": [
      {
        "title": "Por que os logaritmos têm essas regras?",
        "text": "Para $b>0$ e $b\\ne1$, a função $b^x$ é uma bijeção de $\\mathbb R$ em $(0,+\\infty)$. Sua inversa é $\\log_b$, então $\\log_b M$ é o expoente necessário para produzir $M>0$. Se $M=b^u$ e $N=b^v$, o produto é $b^{u+v}$. Logo $\\log_b(MN)=\\log_b M+\\log_b N$. O quociente corresponde à diferença de expoentes, com ambos os argumentos positivos.\nPara $b>1$, comparar potências de mesma base preserva a ordem dos expoentes. Se $0<b<1$, escreva $b=\\frac{1}{c}$ com $c>1$. A expressão $c^{-x}$ diminui quando $x$ aumenta. A inversa logarítmica também é decrescente: ao comparar dois logaritmos de base nessa faixa, a ordem dos argumentos é inversa."
      },
      {
        "title": "Do fator constante para o modelo",
        "text": "Se a quantidade multiplica pelo mesmo fator $q$ a cada intervalo fixo, após $n$ intervalos vale $Q_0q^n$. Com $q>1$ há crescimento, e com $0<q<1$ há decaimento. Quando há um nível de equilíbrio $L$, pode ser a distância ao equilíbrio que segue um fator constante. Nessa situação, use $Q(n)-L=(Q_0-L)q^n$ e interprete o sinal de $Q_0-L$."
      },
      {
        "title": "Exemplo resolvido: uma inequação com base menor que um",
        "text": "Resolva $\\log_{\\frac12}(2x-1)\\ge-2$. O domínio exige $x>\\frac12$. Como $(1/2)^{-2}=4$, a função decrescente transforma a comparação em $2x-1\\le4$. Combinando, obtemos $\\frac12<x\\le\\frac52$. O extremo direito dá igualdade e o esquerdo zeraria o argumento."
      },
      {
        "title": "Exemplo resolvido: mesma diferença na escala, mesma razão",
        "text": "Defina uma escala fictícia $I=2\\log_{10}(q)$ para $q>0$. Dois registros têm índices $4$ e $10$. Subtrair os índices dá $6=2\\log_{10}\\left(\\frac{q_2}{q_1}\\right)$, logo $\\frac{q_2}{q_1}=10^3=1000$. A distância de seis unidades na escala mede uma diferença de expoentes; no fenômeno, ela representa uma razão."
      },
      {
        "title": "Operações e equações",
        "text": "Para argumentos positivos na mesma base, $\\log_a(uv)=\\log_a u+\\log_a v$, $\\displaystyle \\log_a\\left(\\frac{u}{v}\\right)=\\log_a u-\\log_a v$ e $\\log_a(u^r)=r\\log_a u$.\nEm $\\log_5 x+\\log_5(x-1)=\\log_5 12$, exija $x>1$. Então $x^2-x-12=0$ fornece $4$ e $-3$. Só $4$ pertence ao domínio.\nPara mudar de base, escreva $u=a^v$ e aplique o logaritmo em uma base válida $b$. De $\\log_b u=v\\log_b a$ resulta $\\displaystyle \\log_a u=\\frac{\\log_b u}{\\log_b a}$.\nPor exemplo, $\\displaystyle \\log_4 8=\\frac{\\log_2 8}{\\log_2 4}=\\frac{3}{2}$. Para conferir, $\\displaystyle 4^{\\frac{3}{2}}=(\\sqrt4)^3=8$. A regra do produto exige multiplicação interna. Uma soma de argumentos não se separa desse modo."
      },
      {
        "title": "Resfriamento e valor de equilíbrio",
        "text": "Quando o ambiente permanece a $20^\\circ\\mathrm C$ e o líquido começa a $84^\\circ\\mathrm C$, a diferença inicial é $64^\\circ\\mathrm C$. Se essa diferença cai à metade a cada cinco minutos, use $\\displaystyle T(t)=20+64\\left(\\frac{1}{2}\\right)^{\\frac{t}{5}}$, com $t$ em minutos.\nPara saber quando a leitura chega a $28^\\circ\\mathrm C$, retire o valor de equilíbrio. Resta $\\displaystyle 8=64\\left(\\frac{1}{2}\\right)^{\\frac{t}{5}}$. Como $\\displaystyle \\frac{8}{64}=\\left(\\frac{1}{2}\\right)^3$, passam-se três intervalos, ou $15$ minutos. É a diferença para o ambiente que diminui geometricamente."
      },
      {
        "title": "pH e amplitude na escala Richter",
        "text": "No modelo escolar de soluções diluídas, $\\mathrm{pH}=-\\log_{10}c$, com $c$ representando o valor numérico da concentração de íons hidrogênio em mol por litro. Para $c=2\\cdot10^{-5}$, use $\\log_{10}2\\approx0{,}301$. O resultado é $5-0{,}301=4{,}699$. Multiplicar a concentração por dez reduz o pH em uma unidade.\nEm uma escala de magnitude com referência comum, $\\displaystyle M=\\log_{10}\\frac{A}{A_0}$. Subtraia as magnitudes para cancelar a referência e obtenha $\\displaystyle \\frac{A_2}{A_1}=10^{M_2-M_1}$. Uma diferença de $1{,}5$ corresponde a $10\\sqrt{10}\\approx31{,}6$ vezes a amplitude. Essa razão compara amplitudes, sem calcular energia."
      },
      {
        "title": "Erros frequentes e síntese",
        "text": "As propriedades dos logaritmos se aplicam a produtos, quocientes e potências sob condições. Confira o domínio antes de fundir logaritmos. Uma base decrescente exige a reversão da desigualdade.\nEscreva a base, o argumento e o intervalo válido. Na modelagem, identifique o fator por período ou subtraia o equilíbrio antes de localizar o fator."
      },
      {
        "title": "Referências para aprofundar",
        "text": "OPENSTAX. Algebra and Trigonometry 2e. Síntese do capítulo 6: Exponential and Logarithmic Functions. Texto ou seção pública consultada. Funções exponenciais e logarítmicas, propriedades e resolução de equações.\nLIMA, Elon Lages; CARVALHO, Paulo Cezar P.; WAGNER, Eduardo; MORGADO, Augusto César. A Matemática do Ensino Médio. Vols. 1–4. SBM. Obra identificada pela ementa institucional; texto integral não consultado. Vols. 1 e 4 em MA 11 para números e funções; vol. 2 em MA 12 e MA 13; vol. 3 em MA 23 e MA 39."
      }
    ]
  },
  "6": {
    "intro": "Nesta retomada de números e funções, escolha a técnica a partir do dado que controla o problema. Resolva cada exemplo em duas etapas: determine o conjunto de candidatos e verifique cada condição na expressão original.",
    "tip": "Para cada problema, registre a hipótese, o método e uma verificação independente, como substituição, gráfico ou contraexemplo.",
    "references": [
      "arithmetic-sbm",
      "reals-open",
      "functions-open",
      "polynomial-open",
      "exponential-open"
    ],
    "sections": [
      {
        "title": "Decidir o método antes de operar",
        "text": "Entradas inteiras com restrições de divisibilidade pedem fatoração, divisão com resto ou organização de múltiplos. Restrições de raízes, denominadores e logaritmos pedem a interseção das condições de existência. Uma pergunta sobre saída possível pede procurar a pré-imagem. Em igualdades ou desigualdades com potências, verifique primeiro a base e seu sentido de variação."
      },
      {
        "title": "Exemplo resolvido: reunir logaritmo, quociente e domínio inteiro",
        "text": "Conte os inteiros em $[-2,8]$ que satisfazem $\\log_2\\left(\\frac{x-1}{x-4}\\right)\\ge1$. A base é crescente, então o argumento deve ser pelo menos $2$. Isso já garante sua positividade. Com $x\\ne4$, subtrair $2$ transforma a condição em $\\frac{7-x}{x-4}\\ge0$. A fração é negativa à esquerda de $4$, positiva entre $4$ e $7$, zero em $7$ e negativa depois. Restam $5,6,7$. Testar $4$ na regra original mostra por que a fronteira esquerda é aberta."
      },
      {
        "title": "Exemplo resolvido: ler uma restrição pela reta",
        "text": "Considere $f(x)=\\frac{x^2-9}{x-3}$ para $-2\\le x\\le5$, quando definida. A reta simplificada é $x+3$. Seus valores ao longo do intervalo seriam $[1,8]$. Como a reta é injetiva e a entrada $3$ foi removida, a saída $6$ também fica ausente. A imagem é $[1,6)\\cup(6,8]$. No desenho, deixe um ponto aberto em $(3,6)$."
      },
      {
        "title": "Divisores e múltiplos",
        "text": "Para cortar sem perda com comprimento máximo, use o MDC, produto dos primos comuns com menores expoentes. Com fitas de $30$ e $45$ unidades, a medida é $15$ e o total é $\\displaystyle \\frac{30}{15}+\\frac{45}{15}=5$ pedaços.\nO MMC usa todos os primos com maiores expoentes. Se ele vale $m$, o primeiro múltiplo estritamente acima de $L$ é $\\displaystyle m\\left(\\left\\lfloor \\frac{L}{m}\\right\\rfloor+1\\right)$. Para $m=12$ e $L=48$, resulta $60$.\nSe uma oficina dispõe de $42$ chapas de madeira e $70$ peças metálicas, o maior número de conjuntos iguais é $\\mathrm{MDC}(42,70)=14$. Cada conjunto usa $3$ chapas e $5$ peças. Se cada conjunto receber uma etiqueta de uma caixa com $20$, restarão $6$ etiquetas. A terceira quantidade só limita o problema se também for exigida sua distribuição integral."
      },
      {
        "title": "Fatores e contagem de raízes",
        "text": "O grau do produto de polinômios não nulos é a soma dos graus. Para $|u|=c>0$, resolva $u=\\pm c$. Em $|x^2-2|=3$, só $x^2=5$ tem raízes reais, pois $x^2=-1$ é impossível.\nPara $(x+1)(x-4)\\le0$, os fatores têm sinais opostos ou algum vale zero. O intervalo $[-1,4]$ contém $4-(-1)+1=6$ inteiros.\nSe houver outra condição, corte o intervalo antes de contar. Com $(x+1)(x-4)\\le0$ e $3x>2$, restam $\\displaystyle \\frac{2}{3}<x\\le4$, ou seja, os inteiros $1,2,3,4$. A união dos intervalos aceitaria entradas que satisfazem apenas uma exigência."
      },
      {
        "title": "Erros frequentes e síntese",
        "text": "Fechar um extremo sem testar sua entrada, multiplicar desigualdade por denominador de sinal incerto e confundir contagem de candidatos com contagem de soluções são erros diferentes.\nPara cada problema, registre a hipótese, o método e uma verificação independente, como substituição, gráfico ou contraexemplo."
      },
      {
        "title": "Referências para aprofundar",
        "text": "HEFEZ, Abramo. Aritmética. 3. ed. SBM, 2022. Coleção PROFMAT. ISBN 978-85-8337-181-6. Ficha, sumário ou prefácio público consultado. Inteiros, divisão nos inteiros e números primos.\nOPENSTAX. Algebra and Trigonometry 2e. Seção 1.1: Real Numbers: Algebra Essentials. Texto ou seção pública consultada. Números naturais, inteiros, racionais, irracionais e reais.\nOPENSTAX. Algebra and Trigonometry 2e. Síntese do capítulo 3: Functions. Texto ou seção pública consultada. Domínio, gráficos, composição, transformações, valor absoluto e inversão.\nOPENSTAX. Algebra and Trigonometry 2e. Síntese do capítulo 5: Polynomial and Rational Functions. Texto ou seção pública consultada. Quadráticas, zeros, multiplicidades, divisão polinomial e funções racionais.\nOPENSTAX. Algebra and Trigonometry 2e. Síntese do capítulo 6: Exponential and Logarithmic Functions. Texto ou seção pública consultada. Funções exponenciais e logarítmicas, propriedades e resolução de equações."
      }
    ]
  },
  "7": {
    "intro": "Ângulos e proporções entre lados revelam medidas que o problema não fornece diretamente. A ordem em que você identifica paralelas, ângulo reto e lados correspondentes determina qual resultado pode usar.",
    "tip": "Marque paralelas e ângulos, escreva a correspondência dos vértices e selecione Tales, semelhança ou Pitágoras pelas hipóteses.",
    "references": [
      "geometry-sbm",
      "plane-obmep",
      "measure-open"
    ],
    "sections": [
      {
        "title": "De paralelas a triângulos semelhantes",
        "text": "Uma transversal a duas retas paralelas forma ângulos correspondentes congruentes. Em triângulos, dois pares de ângulos congruentes garantem a semelhança pelo critério ângulo–ângulo. Escreva os nomes dos triângulos na mesma ordem dos vértices correspondentes. Isso orienta as razões entre os lados.\nSe $D\\in AB$ e $E\\in AC$ em um triângulo $ABC$ e $DE$ é paralelo a $BC$, a semelhança dá $\\frac{AD}{AB}=\\frac{AE}{AC}=\\frac{DE}{BC}$. Como $AB=AD+DB$ e $AC=AE+EC$, também resulta $\\frac{AD}{DB}=\\frac{AE}{EC}$ quando os denominadores são positivos. Essas igualdades de Tales têm correspondências diferentes."
      },
      {
        "title": "Pitágoras a partir da altura",
        "text": "No triângulo retângulo, trace a altura do ângulo reto até a hipotenusa. Os dois triângulos menores são semelhantes ao original. Se a hipotenusa mede $c$ e suas partes medem $m,n$, as proporções dão $a^2=cm$ e $b^2=cn$ para os catetos correspondentes. Somar resulta em $a^2+b^2=c(m+n)=c^2$.\nPara verificar se três lados podem formar um triângulo, basta comparar o maior à soma dos outros dois. A desigualdade deve ser estrita para haver área positiva."
      },
      {
        "title": "Exemplo resolvido: recuperar medidas por uma paralela",
        "text": "Em $ABC$, são conhecidos $AB=15$, $AC=20$ e $BC=18$. $D$ está em $AB$ com $AD=9$, e por $D$ passa uma paralela a $BC$ que intercepta $AC$ em $E$. Como a razão menor/maior é $\\frac9{15}=\\frac35$, temos $AE=12$ e $DE=10{,}8$. Na figura, os lados $AD,AE,DE$ correspondem a $AB,AC,BC$ nessa ordem."
      },
      {
        "title": "Exemplo resolvido: a diagonal que vira hipotenusa",
        "text": "Uma moldura retangular tem largura $9$ cm e diagonal $15$ cm. A diagonal, junto da largura e altura, forma um triângulo retângulo. Logo $h^2=15^2-9^2=144$, então $h=12$ cm. Traçar a outra diagonal gera um triângulo congruente, confirmando a mesma medida."
      },
      {
        "title": "Ângulos nas paralelas",
        "text": "Ângulos complementares somam $90^\\circ$ e suplementares somam $180^\\circ$. Entre paralelas cortadas por uma transversal, os alternos internos são iguais e os colaterais internos são suplementares. Correspondentes também são iguais.\nSe um ângulo interno mede $68^\\circ$, o colateral interno mede $180^\\circ-68^\\circ=112^\\circ$.\nPara localizar a relação sem depender da posição do desenho, veja se os ângulos estão na faixa entre as paralelas. Se estiverem dentro dela e em lados opostos da transversal, são alternos internos. No mesmo lado, são colaterais internos.\nSe dois colaterais internos medem $(3x+10)^\\circ$ e $(2x+20)^\\circ$, então $5x+30=180$. Daí $x=30$, e as medidas são $100^\\circ$ e $80^\\circ$. A soma confirma o resultado."
      },
      {
        "title": "Existência de um triângulo",
        "text": "Dados lados positivos $a,b$, o terceiro deve satisfazer $|a-b|<c<a+b$. A igualdade colocaria os três vértices na mesma reta.\nPara $7$ e $11$, resulta $4<c<18$. Se a medida for inteira, a menor é $5$ e a maior é $17$.\nSe o perímetro também for limitado a $30$ unidades, então $7+11+c\\le30$, logo $c\\le12$. Combine com $4<c<18$. Os comprimentos inteiros vão de $5$ a $12$, totalizando $12-5+1=8$ possibilidades. Uma nova condição pode eliminar valores que satisfaziam a desigualdade triangular."
      },
      {
        "title": "Semelhança e sombras",
        "text": "Dois pares de ângulos correspondentes iguais garantem semelhança. Se a razão entre lados correspondentes é $k$, o perímetro é multiplicado por $k$ e a área por $k^2$.\nCom raios solares paralelos e solo horizontal, a razão entre altura vertical e sombra é constante. Se uma vara de $3$ metros projeta $2$ metros, uma sombra de $10$ metros corresponde a $\\displaystyle 10\\cdot\\frac{3}{2}=15$ metros de altura.\nA razão de áreas tem expoente dois porque tanto a base quanto a altura variam por $k$. Se a base passa de $6$ para $9$, a razão é $\\displaystyle \\frac{3}{2}$. A altura correspondente passa de $4$ para $6$. A área inicial é $12$, e a final é $27$, confirmando $\\displaystyle \\frac{27}{12}=\\left(\\frac{3}{2}\\right)^2$."
      },
      {
        "title": "Erros frequentes e síntese",
        "text": "Proporções exigem correspondências consistentes. Dois triângulos com alturas ou lados horizontais no desenho não são automaticamente semelhantes. A hipotenusa é o lado oposto ao ângulo reto.\nMarque paralelas e ângulos, escreva a correspondência dos vértices e selecione Tales, semelhança ou Pitágoras pelas hipóteses."
      },
      {
        "title": "Referências para aprofundar",
        "text": "MUNIZ NETO, Antonio Caminha. Tópicos de Matemática Elementar. Volume 2: Geometria Euclidiana Plana. SBM. Obra identificada pela ementa institucional; texto integral não consultado. MA 13 referencia a obra para geometria plana. O programa inclui ângulos, polígonos, circunferência, semelhança, áreas e Pitágoras.\nIMPA. Portal da OBMEP. 1º ano do Ensino Médio, módulos de Geometria. Página pública do módulo consultada. Semelhança de triângulos, Tales e módulos de geometria e trigonometria.\nOPENSTAX. Prealgebra 2e. Síntese do capítulo 9: Math Models and Geometry. Texto ou seção pública consultada. Figuras planas, áreas, perímetros, volumes e aplicações."
      }
    ]
  },
  "8": {
    "intro": "Área mede a região e perímetro mede sua fronteira. Em figuras compostas, descrever essas partes separadamente ajuda a identificar quais comprimentos e superfícies entram em cada cálculo.",
    "tip": "Desenhe a fronteira antes de somar distâncias e sombreie a região antes de somar ou subtrair áreas.",
    "references": [
      "geometry-sbm",
      "plane-obmep",
      "measure-open"
    ],
    "sections": [
      {
        "title": "Polígonos, setores e efeito da escala",
        "text": "Um polígono convexo de $n$ lados se divide, por diagonais a partir de um vértice, em $n-2$ triângulos. Por isso a soma interna é $(n-2)180^\\circ$. Cada vértice tem $n-3$ diagonais incidentes, e somar sobre todos os vértices conta cada diagonal duas vezes. São $\\frac{n(n-3)}{2}$ diagonais.\nUm arco de ângulo central $\\theta$ em graus ocupa a fração $\\frac{\\theta}{360^\\circ}$ da circunferência. O setor de mesmo ângulo ocupa a mesma fração da área do disco. Ao ampliar a figura por fator $k>0$, comprimentos multiplicam por $k$ e áreas por $k^2$, pois cada uma das duas direções da área cresce por $k$."
      },
      {
        "title": "Área a partir dos três lados",
        "text": "Para lados $a,b,c$ de um triângulo e semiperímetro $s=\\frac{a+b+c}{2}$, a fórmula de Heron dá $A=\\sqrt{s(s-a)(s-b)(s-c)}$. Ela pode ser deduzida isolando $\\cos C$ pela lei dos cossenos e substituindo em $A=\\frac12 ab\\sin C$. Ao elevar ao quadrado, fatorar $1-\\cos^2 C$ gera os quatro fatores de Heron. Antes de usá-la, confira se o maior lado é menor que a soma dos outros."
      },
      {
        "title": "Exemplo resolvido: área pelo semiperímetro",
        "text": "Um triângulo tem lados $13$, $14$ e $15$ cm. A condição de existência vale porque $15<13+14$. O semiperímetro é $21$, e a área é $\\sqrt{21\\cdot8\\cdot7\\cdot6}=84$ cm². Tomando o lado $14$ por base, a altura correspondente deve ser $\\frac{2\\cdot84}{14}=12$ cm. Isso dá uma segunda leitura para o resultado."
      },
      {
        "title": "Exemplo resolvido: pista com arcos e retas",
        "text": "Uma pista tem dois segmentos retos de $36$ m e dois semicírculos de raio $8$ m. Junte mentalmente os dois arcos: sua soma é a circunferência de raio $8$. O percurso mede $72+16\\pi$ m. Já a área interna, formada por um retângulo de largura $16$ m e dois meios discos, vale $576+64\\pi$ m². O diâmetro está no interior da região e não integra seu contorno."
      },
      {
        "title": "Bases, alturas e diagonais",
        "text": "A altura é perpendicular à base. Um triângulo tem área $\\displaystyle \\frac{bh}{2}$ e um trapézio tem área $\\displaystyle \\frac{(B+b)h}{2}$, pois duas cópias formam um paralelogramo. Com bases $4,10$ e altura $5$, a área do trapézio é $35$.\nAs diagonais perpendiculares de um losango dividem a região em quatro triângulos. Sua área é $\\displaystyle \\frac{Dd}{2}$. Com diagonais $14$ e $6$, resulta $42$.\nPara achar uma área parcial, desenhe a região maior e identifique as peças retiradas. De um retângulo de $12$ por $8$, retire um triângulo de base $6$ e altura $4$. A área retirada é $12$ e restam $96-12=84$. A fração preservada é $\\displaystyle \\frac{84}{96}=\\frac{7}{8}$. A pergunta sobre fração usa a área inicial como referência."
      },
      {
        "title": "Setores e coroas",
        "text": "A área do disco é $\\pi r^2$. O setor de ângulo central $\\theta$ ocupa a fração $\\displaystyle \\frac{\\theta}{360^\\circ}$ do disco. Para $90^\\circ$ e raio $10$, a área é $\\displaystyle \\frac{100\\pi}{4}=25\\pi$.\nPara raios concêntricos $R>r$, subtraia áreas, obtendo $\\pi(R^2-r^2)$. Com raios $8$ e $5$, resulta $39\\pi$. Elevar a diferença dos raios ao quadrado daria outra região.\nPara uma faixa em forma de setor de coroa, combine as duas operações. Primeiro retire o disco menor, depois aplique a fração angular. Com raios $10$ e $6$ e ângulo $45^\\circ$, a diferença é $64\\pi$. A fração $\\displaystyle \\frac{45}{360}=\\frac{1}{8}$ dá área $8\\pi$.\nA mesma fração angular aplicada à circunferência exterior mede o arco externo, $\\displaystyle \\frac{1}{8}\\cdot20\\pi=\\frac{5\\pi}{2}$. O arco tem unidade linear."
      },
      {
        "title": "Revestimento e escala de planta",
        "text": "Uma planta em escala $1:50$ mostra uma sala de $9$ por $6$ centímetros. Cada comprimento real é cinquenta vezes o desenhado. Converta para $4{,}5$ por $3$ metros e calcule $13{,}5\\,\\mathrm m^2$. Partir da área desenhada também funciona, desde que se multiplique por $50^2$.\nSe cada placa quadrada tem lado de $30$ centímetros, converta para $0{,}30$ metro antes de elevar ao quadrado. Uma placa cobre $0{,}09\\,\\mathrm m^2$. A sala comporta $15$ por $10$ placas, total de $150$, sem recortes.\nPara comprar com reserva adicional de $12\\%$, calcule $150\\cdot1{,}12=168$. Em caixas de dez, a razão $16{,}8$ exige comprar $17$ caixas. Em outras dimensões, verifique se recortes e reaproveitamento foram especificados."
      },
      {
        "title": "Erros frequentes e síntese",
        "text": "Área e perímetro usam unidades diferentes. Um raio não substitui o diâmetro. O contorno externo exige descartar linhas que servem apenas para decompor a região.\nDesenhe a fronteira antes de somar distâncias e sombreie a região antes de somar ou subtrair áreas."
      },
      {
        "title": "Referências para aprofundar",
        "text": "MUNIZ NETO, Antonio Caminha. Tópicos de Matemática Elementar. Volume 2: Geometria Euclidiana Plana. SBM. Obra identificada pela ementa institucional; texto integral não consultado. MA 13 referencia a obra para geometria plana. O programa inclui ângulos, polígonos, circunferência, semelhança, áreas e Pitágoras.\nIMPA. Portal da OBMEP. 1º ano do Ensino Médio, módulos de Geometria. Página pública do módulo consultada. Semelhança de triângulos, Tales e módulos de geometria e trigonometria.\nOPENSTAX. Prealgebra 2e. Síntese do capítulo 9: Math Models and Geometry. Texto ou seção pública consultada. Figuras planas, áreas, perímetros, volumes e aplicações."
      }
    ]
  },
  "9": {
    "intro": "Planificações expõem as faces de um sólido e ajudam com áreas. Seções paralelas revelam o que ocorre com sua capacidade. Em problemas, procure primeiro a base e a altura perpendicular.",
    "tip": "Identifique a base, marque a altura perpendicular e decida se a pergunta mede a superfície ou a região tridimensional.",
    "references": [
      "high-school-sbm",
      "space-obmep",
      "space-curved-obmep",
      "measure-open"
    ],
    "sections": [
      {
        "title": "Volume pelas seções e área pela superfície",
        "text": "Um prisma ou cilindro de área da base $A_b$ tem seções paralelas à base com a mesma área. Assim $V=A_bh$, onde $h$ é a distância perpendicular entre as bases. Pirâmide ou cone têm seções semelhantes à base. A uma fração $u$ da altura a partir do vértice, as medidas lineares multiplicam por $u$ e a área por $u^2$. Em comparação com prisma ou cilindro da mesma base e altura, o fator de volume é $\\int_0^1u^2\\,du=\\frac13$. A integração dá uma justificativa do fator que se pode verificar no dia 26.\nNo cilindro circular reto, a área lateral é a de um retângulo com lados $2\\pi r$ e $h$. Para a área total, conte também as bases que pertencem à superfície descrita. No cone circular reto, desdobrar a lateral dá um setor de raio igual à geratriz e arco igual ao perímetro da base. Assim sua área lateral é $\\pi rg$. A esfera de raio $r$ tem área $4\\pi r^2$ e volume $\\frac43\\pi r^3$."
      },
      {
        "title": "Exemplo resolvido: da aresta lateral ao volume de uma pirâmide",
        "text": "Uma pirâmide reta de base quadrada tem lado $12$ cm e aresta lateral $9$ cm. Trace o segmento do centro do quadrado a um vértice: ele mede metade da diagonal, $6\\sqrt2$ cm. Com a altura ele forma os catetos de um triângulo retângulo cuja hipotenusa é a aresta $9$. Então $h^2=81-72=9$ e $h=3$ cm. Assim $V=\\frac13\\cdot144\\cdot3=144\\text{ cm}^3$. Usar $6$ cm no lugar da semidiagonal corresponderia ao pé do apótema de uma face, e não ao vértice."
      },
      {
        "title": "Exemplo resolvido: reservatório aberto e volume disponível",
        "text": "Um cilindro reto de raio interno $2$ m e altura $3$ m é aberto em cima. A capacidade é $12\\pi$ m³. Se o revestimento é aplicado só no interior, ele cobre a lateral de $12\\pi$ m² e uma base de $4\\pi$ m², totalizando $16\\pi$ m². Observe que $12\\pi$ aparece com unidades diferentes porque provém de fórmulas distintas."
      },
      {
        "title": "Esfera",
        "text": "A superfície mede $4\\pi r^2$ e o volume é $\\displaystyle \\frac{4\\pi r^3}{3}$. Se o diâmetro é $8$, o raio é $4$, a área vale $64\\pi$ e o volume vale $\\displaystyle \\frac{256\\pi}{3}$. Dobrar o raio quadruplica a área e multiplica o volume por oito.\nSe uma esfera maciça de raio $6$ for fundida em esferas de raio $2$ sem perdas, compare volumes. O fator comum $\\displaystyle \\frac{4\\pi}{3}$ se cancela e a quantidade é $\\displaystyle \\left(\\frac{6}{2}\\right)^3=27$. As superfícies novas somam $27\\cdot16\\pi=432\\pi$, enquanto a original media $144\\pi$. A fusão conservou volume, mas mudou a área exposta."
      },
      {
        "title": "Relação de Euler",
        "text": "Em poliedro convexo, o número de vértices menos o de arestas mais o de faces satisfaz $V-A+F=2$. Para $8$ vértices e $12$ arestas, há $2-8+12=6$ faces. Aqui $V$ conta vértices.\nNum prisma de base com $n$ lados, as duas bases têm $2n$ vértices e $2n$ arestas, às quais se somam $n$ arestas laterais. Há $n$ faces laterais e duas bases. A verificação $2n-3n+(n+2)=2$ recupera Euler.\nSe a informação vier pelas faces, some seus números de lados e divida por dois, pois cada aresta liga duas faces. Num prisma triangular, $2\\cdot3+3\\cdot4=18$ incidências correspondem a $9$ arestas."
      },
      {
        "title": "Queda de nível em reservatórios",
        "text": "Num cilindro vertical, toda seção horizontal tem a mesma área $A_b=\\pi r^2$. O volume retirado é a diferença entre os volumes inicial e final, $\\Delta V=\\pi r^2(h_i-h_f)$. Só a diferença de alturas entra na conta.\nUm tanque de diâmetro interno $4$ metros sofre uma queda de $25$ centímetros. O raio é $2$ metros e a queda é $0{,}25$ metro. Calcule $4\\pi\\cdot0{,}25=\\pi\\,\\mathrm m^3$, ou $1000\\pi$ litros. Se a questão adotar $\\pi=3{,}14$, são $3140$ litros.\nA mesma multiplicação direta não vale em um tanque cônico, pois a área da seção varia com a altura. Nesse caso, recupere os raios por semelhança e subtraia os volumes."
      },
      {
        "title": "Erros frequentes e síntese",
        "text": "A geratriz do cone e a aresta lateral da pirâmide diferem da altura. Em conversões, $1$ m³ corresponde a $1000$ L. Para área de um recipiente aberto, verifique quais bases existem.\nIdentifique a base, marque a altura perpendicular e decida se a pergunta mede a superfície ou a região tridimensional."
      },
      {
        "title": "Referências para aprofundar",
        "text": "LIMA, Elon Lages; CARVALHO, Paulo Cezar P.; WAGNER, Eduardo; MORGADO, Augusto César. A Matemática do Ensino Médio. Vols. 1–4. SBM. Obra identificada pela ementa institucional; texto integral não consultado. Vols. 1 e 4 em MA 11 para números e funções; vol. 2 em MA 12 e MA 13; vol. 3 em MA 23 e MA 39.\nIMPA. Portal da OBMEP. 3º ano do Ensino Médio, módulos de Geometria Espacial. Página pública do módulo consultada. Posições relativas, poliedros, prismas, pirâmides, cilindros, cones e esferas.\nIMPA. Portal da OBMEP. Geometria Espacial 3 — Volumes e Áreas de Cilindros, Cones e Esferas. Página pública do módulo consultada. Áreas e volumes de cilindros, cones e esferas.\nOPENSTAX. Prealgebra 2e. Síntese do capítulo 9: Math Models and Geometry. Texto ou seção pública consultada. Figuras planas, áreas, perímetros, volumes e aplicações."
      }
    ]
  },
  "10": {
    "intro": "A geometria analítica descreve propriedades da figura por equações. A distância vem de Pitágoras, e as condições de paralelismo, interseção e tangência podem ser testadas por cálculo.",
    "tip": "Passe da definição geométrica para a equação, resolva e confira substituindo coordenadas ou recompondo a distância.",
    "references": [
      "high-school-sbm",
      "coordinates-open",
      "affine-open"
    ],
    "sections": [
      {
        "title": "Segmentos, inclinação e forma geral da reta",
        "text": "Para $A=(x_1,y_1)$ e $B=(x_2,y_2)$, a distância é $\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$ porque as diferenças formam os catetos. O ponto médio faz a média das duas abscissas e das duas ordenadas, pois divide cada variação coordenada ao meio.\nA reta de inclinação $m$ que passa por $(x_0,y_0)$ satisfaz $y-y_0=m(x-x_0)$. Se $x_1=x_2$ em dois pontos distintos, a reta é vertical, $x=x_1$. Em $ax+by+c=0$, com $(a,b)\\ne(0,0)$, o vetor $(a,b)$ é perpendicular a qualquer deslocamento ao longo da reta, pois sua multiplicação escalar por esse deslocamento dá zero. A distância de um ponto à reta vem da projeção na direção desse vetor normal.\n\\[d\\bigl((u,v),r\\bigr)=\\frac{|au+bv+c|}{\\sqrt{a^2+b^2}}.\\]"
      },
      {
        "title": "Circunferência e posição relativa",
        "text": "Os pontos a distância $R>0$ do centro $(p,q)$ satisfazem $(x-p)^2+(y-q)^2=R^2$. Compare a distância do centro a uma reta com $R$. Se for menor, há duas interseções. Na igualdade, a projeção perpendicular é o ponto único de tangência. Se a distância for maior, não há interseção."
      },
      {
        "title": "Exemplo resolvido: mediana em coordenadas",
        "text": "Para $A=(1,5)$, $B=(-2,1)$ e $C=(4,1)$, o ponto médio de $BC$ é $M=(1,1)$. A mediana de $A$ é o segmento de reta vertical entre $A$ e $M$, mede $4$ e está na reta $x=1$. Se os extremos de $BC$ trocarem de nome, o ponto médio e o comprimento ficam iguais."
      },
      {
        "title": "Exemplo resolvido: tangência pelo pé da perpendicular",
        "text": "A circunferência tem centro $(1,2)$ e raio $3$. Para a reta $4x-3y+17=0$, a distância ao centro é $\\frac{|4-6+17|}{5}=3$. Logo a reta é tangente. O ponto mais próximo na reta é obtido deslocando o centro contra o vetor normal $(4,-3)$ por um fator $\\frac{15}{25}=\\frac35$. O ponto é $\\left(-\\frac75,\\frac{19}{5}\\right)$, que satisfaz a reta e está a distância $3$ do centro."
      },
      {
        "title": "Interseção e perpendicularidade",
        "text": "Duas retas não verticais distintas com mesma inclinação são paralelas. Se forem perpendiculares, $m_1m_2=-1$. Uma vertical é perpendicular a uma horizontal.\nPara cruzar $y=4x-7$ e $y=8-x$, iguale as ordenadas. De $5x=15$, saem $x=3$ e $y=5$. Uma perpendicular à primeira tem inclinação $\\displaystyle -\\frac{1}{4}$.\nPara escrever a perpendicular à reta $y=4x-7$ por $(2,-1)$, use a forma ponto-inclinação, $\\displaystyle y+1=-\\frac{1}{4}(x-2)$. Elimine o denominador, obtendo $x+4y+2=0$. A substituição $2+4(-1)+2=0$ confirma que o ponto dado pertence à nova reta."
      },
      {
        "title": "Área por coordenadas",
        "text": "Escolha dois vértices como base e use a distância do terceiro à reta da base como altura. Em uma base horizontal, basta o módulo da diferença das ordenadas.\nPara $(1,2),(7,2),(4,-3)$, a base mede $6$ e a altura mede $|-3-2|=5$. A área é $\\displaystyle 6\\cdot\\frac{5}{2}=15$.\nQuando a base é oblíqua, use a distância do terceiro vértice à reta que contém a base. Para $A=(0,0)$, $B=(3,4)$ e $C=(0,5)$, a base $AB$ mede $5$ e a reta é $4x-3y=0$. A altura é $\\displaystyle \\frac{|-15|}{5}=3$.\nA área é $\\displaystyle \\frac{5\\cdot3}{2}=\\frac{15}{2}$. Escolher $AC$ como base vertical dá a mesma resposta, pois a distância de $B$ ao eixo vertical é $3$."
      },
      {
        "title": "Erros frequentes e síntese",
        "text": "Retas horizontal e vertical podem ser perpendiculares mesmo sem dois coeficientes angulares finitos. Em equação de circunferência, leia o sinal dos termos dentro dos quadrados e extraia a raiz de $R^2$.\nPasse da definição geométrica para a equação, resolva e confira substituindo coordenadas ou recompondo a distância."
      },
      {
        "title": "Referências para aprofundar",
        "text": "LIMA, Elon Lages; CARVALHO, Paulo Cezar P.; WAGNER, Eduardo; MORGADO, Augusto César. A Matemática do Ensino Médio. Vols. 1–4. SBM. Obra identificada pela ementa institucional; texto integral não consultado. Vols. 1 e 4 em MA 11 para números e funções; vol. 2 em MA 12 e MA 13; vol. 3 em MA 23 e MA 39.\nOPENSTAX. Algebra and Trigonometry 2e. Síntese do capítulo 2: Equations and Inequalities. Texto ou seção pública consultada. Coordenadas, distância, ponto médio, equação da circunferência e complexos algébricos.\nOPENSTAX. Algebra and Trigonometry 2e. Síntese do capítulo 4: Linear Functions. Texto ou seção pública consultada. Retas, coeficientes, gráficos e modelos lineares."
      }
    ]
  }
};
