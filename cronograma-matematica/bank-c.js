window.BANK_C={
  "25": [
    {
      "q": "Determine $\\lim_{x\\to 3}\\frac{x^2-9}{x-3}$.",
      "options": [
        "$0$",
        "$6$",
        "$9$",
        "$3$"
      ],
      "answer": 1,
      "solution": "Para $x\\ne 3$, a fração simplifica-se para $x+3$. Logo, o limite é $6$."
    },
    {
      "q": "O limite $\\lim_{h\\to 0}\\frac{\\sqrt{9+h}-3}{h}$ vale quanto?",
      "options": [
        "$1/6$",
        "$1/3$",
        "$0$",
        "$3/2$"
      ],
      "answer": 0,
      "solution": "Multiplicando pelo conjugado, obtém-se $1/(\\sqrt{9+h}+3)$, que tende a $1/6$."
    },
    {
      "q": "Com os ângulos em radianos, calcule $\\lim_{x\\to 0}\\frac{\\sin(5x)}{2x}$.",
      "options": [
        "$2/5$",
        "$5/2$",
        "$1$",
        "$0$"
      ],
      "answer": 1,
      "solution": "Escreva a expressão como $\\frac52\\frac{\\sin(5x)}{5x}$ e aplique o limite fundamental do seno."
    },
    {
      "q": "Quando $x\\to +\\infty$, para qual valor tende $\\frac{4x^2-3}{2-5x^2}$?",
      "options": [
        "$4/5$",
        "$0$",
        "$-5/4$",
        "$-4/5$"
      ],
      "answer": 3,
      "solution": "Dividindo os dois termos da fração por $x^2$, os termos com $1/x^2$ tendem a zero. Resta $4/(-5)$."
    },
    {
      "q": "Se $f(x)=ax+1$ para $x<2$ e $f(x)=x^2-1$ para $x\\ge 2$, qual valor de $a$ garante continuidade em $2$?",
      "options": [
        "$3$",
        "$1/2$",
        "$2$",
        "$1$"
      ],
      "answer": 3,
      "solution": "O limite à esquerda é $2a+1$. Ele deve coincidir com $f(2)=3$, de onde $a=1$."
    },
    {
      "q": "Analise $g(x)=\\frac{|x|}{x}$ no entorno de zero. Qual afirmação é correta?",
      "options": [
        "A função admite extensão contínua em zero.",
        "Os limites laterais existem e são diferentes.",
        "O limite bilateral é zero.",
        "Ambos os limites laterais são $1$."
      ],
      "answer": 1,
      "solution": "À esquerda, $|x|=-x$ e o quociente vale $-1$. À direita, ele vale $1$. A divergência dos limites laterais impede a extensão contínua."
    },
    {
      "q": "Uma função contínua em $[1,5]$ satisfaz $f(1)=-2$ e $f(5)=3$. O que se pode garantir?",
      "options": [
        "Há uma única raiz no intervalo.",
        "O ponto médio do intervalo é uma raiz.",
        "Há pelo menos uma raiz em $(1,5)$.",
        "A função é crescente em todo o intervalo."
      ],
      "answer": 2,
      "solution": "Pelo teorema do valor intermediário, a função assume o valor zero entre os extremos. A hipótese não assegura monotonicidade nem unicidade."
    },
    {
      "q": "Se $f$ é derivável em $4$ e $f'(4)=-3$, qual é o valor de $\\lim_{h\\to0}\\frac{f(4+2h)-f(4)}{h}$?",
      "options": [
        "$-6$",
        "$6$",
        "$-3$",
        "$-3/2$"
      ],
      "answer": 0,
      "solution": "Tomando $u=2h$, o limite é $2f'(4)=2(-3)=-6$."
    },
    {
      "q": "Para $p(x)=2x^3-5x^2+7$, determine $p'(-1)$.",
      "options": [
        "$16$",
        "$-16$",
        "$4$",
        "$-4$"
      ],
      "answer": 0,
      "solution": "A regra da potência fornece $p'(x)=6x^2-10x$. Em $-1$, temos $6+10=16$."
    },
    {
      "q": "Qual é a derivada de $f(x)=(x^2+1)e^x$?",
      "options": [
        "$e^x(x+1)^2$",
        "$2xe^x$",
        "$e^x(x-1)^2$",
        "$e^x(x^2+1)$"
      ],
      "answer": 0,
      "solution": "Pela regra do produto, $f'(x)=e^x(2x+x^2+1)=e^x(x+1)^2$."
    },
    {
      "q": "Se $g(x)=\\frac{2x-1}{x+3}$, calcule $g'(0)$.",
      "options": [
        "$-1/3$",
        "$2/3$",
        "$7/9$",
        "$5/9$"
      ],
      "answer": 2,
      "solution": "Pela regra do quociente, $g'(x)=[2(x+3)-(2x-1)]/(x+3)^2=7/(x+3)^2$. Substitua $x=0$."
    },
    {
      "q": "Para $f(x)=\\ln(1+3x^2)$, calcule $f'(1)$.",
      "options": [
        "$1/4$",
        "$3/4$",
        "$3/2$",
        "$6$"
      ],
      "answer": 2,
      "solution": "A regra da cadeia dá $f'(x)=6x/(1+3x^2)$. Em $1$, o resultado é $6/4$."
    },
    {
      "q": "Qual é a equação da reta tangente à curva $y=x^2-3x$ no ponto de abscissa $2$?",
      "options": [
        "$y=x-4$",
        "$y=2x-6$",
        "$y=-x$",
        "$y=x-2$"
      ],
      "answer": 0,
      "solution": "O ponto é $(2,-2)$ e a inclinação é $2(2)-3=1$. Logo, $y+2=x-2$."
    },
    {
      "q": "A posição de um móvel, em metros, é $s(t)=t^3-6t^2+9t$, com $t$ em segundos. Qual é a aceleração em $t=3$?",
      "options": [
        "$9\\,\\mathrm{m/s}^2$",
        "$-6\\,\\mathrm{m/s}^2$",
        "$0\\,\\mathrm{m/s}^2$",
        "$6\\,\\mathrm{m/s}^2$"
      ],
      "answer": 3,
      "solution": "A aceleração é a segunda derivada da posição. Assim, $s''(t)=6t-12$ e $s''(3)=6$."
    },
    {
      "q": "Para a curva $x^2+y^2=25$, qual é a inclinação da tangente em $(3,4)$?",
      "options": [
        "$3/4$",
        "$-3/4$",
        "$4/3$",
        "$-4/3$"
      ],
      "answer": 1,
      "solution": "Derivando implicitamente, $2x+2yy'=0$. Assim, $y'=-x/y=-3/4$."
    },
    {
      "q": "A função $f(x)=x^3-12x$ é estritamente decrescente em qual dos intervalos a seguir?",
      "options": [
        "$(-5,-2)$",
        "$(-2,2)$",
        "$(2,5)$",
        "$(1,4)$"
      ],
      "answer": 1,
      "solution": "A derivada $3(x^2-4)$ é negativa quando $-2<x<2$. Nos demais intervalos propostos, há trechos em que é positiva."
    },
    {
      "q": "Qual é o valor máximo absoluto de $f(x)=x^3-3x$ em $[-2,3]$?",
      "options": [
        "$2$",
        "$9$",
        "$-2$",
        "$18$"
      ],
      "answer": 3,
      "solution": "Os pontos críticos são $-1$ e $1$. Nos candidatos $-2,-1,1,3$, os valores são $-2,2,-2,18$, respectivamente."
    },
    {
      "q": "Um terreno retangular usará $60\\,\\mathrm{m}$ de cerca em três lados. O quarto lado acompanha um muro. Qual é a área máxima possível?",
      "options": [
        "$225\\,\\mathrm{m}^2$",
        "$900\\,\\mathrm{m}^2$",
        "$450\\,\\mathrm{m}^2$",
        "$400\\,\\mathrm{m}^2$"
      ],
      "answer": 2,
      "solution": "Com largura $x$ perpendicular ao muro, a área é $x(60-2x)$. A derivada zera em $x=15$ e a concavidade é para baixo. A área máxima é $15\\cdot30$."
    },
    {
      "q": "A respeito de $f(x)=|x-2|$, qual afirmação é correta?",
      "options": [
        "Há máximo em $2$.",
        "A função é descontínua em $2$.",
        "Há mínimo em $2$, embora a derivada nesse ponto não exista.",
        "A derivada em $2$ é zero."
      ],
      "answer": 2,
      "solution": "O menor valor é zero. As inclinações laterais são $-1$ e $1$, logo a derivada em $2$ não existe."
    },
    {
      "q": "Em qual abscissa a curva $y=x^3-6x^2+5$ apresenta ponto de inflexão?",
      "options": [
        "$6$",
        "$4$",
        "$0$",
        "$2$"
      ],
      "answer": 3,
      "solution": "A segunda derivada é $6x-12$. Ela passa de negativa a positiva em $x=2$, caracterizando mudança de concavidade."
    }
  ],
  "26": [
    {
      "q": "Qual é a família de primitivas de $6x^2-4x+3$?",
      "options": [
        "$12x-4+C$",
        "$2x^3-2x^2+3x+C$",
        "$2x^3-2x^2+3+C$",
        "$2x^3-4x^2+3x+C$"
      ],
      "answer": 1,
      "solution": "Integre cada potência somando $1$ ao expoente e dividindo pelo novo expoente. A constante $3$ produz o termo $3x$."
    },
    {
      "q": "Para $x>0$, qual é uma primitiva de $2/x+1/\\sqrt{x}$?",
      "options": [
        "$\\ln x+2\\sqrt{x}$",
        "$2\\ln x+\\sqrt{x}$",
        "$2\\ln x+2\\sqrt{x}$",
        "$-2/x^2+2\\sqrt{x}$"
      ],
      "answer": 2,
      "solution": "As derivadas de $\\ln x$ e $2\\sqrt{x}$ são $1/x$ e $1/\\sqrt{x}$, respectivamente."
    },
    {
      "q": "Se $F'(x)=4x-1$ e $F(2)=9$, determine $F(0)$.",
      "options": [
        "$6$",
        "$9$",
        "$3$",
        "$1$"
      ],
      "answer": 2,
      "solution": "Temos $F(x)=2x^2-x+C$. Como $6+C=9$, segue que $F(0)=C=3$."
    },
    {
      "q": "Calcule $\\int_1^3(2x+1)\\,dx$.",
      "options": [
        "$10$",
        "$6$",
        "$8$",
        "$12$"
      ],
      "answer": 0,
      "solution": "Uma primitiva é $x^2+x$. Subtraindo os valores nos extremos, obtemos $12-2=10$."
    },
    {
      "q": "Sabendo que $\\int_0^5 f(x)\\,dx=9$ e $\\int_0^2 f(x)\\,dx=4$, calcule $\\int_5^2 f(x)\\,dx$.",
      "options": [
        "$13$",
        "$-13$",
        "$-5$",
        "$5$"
      ],
      "answer": 2,
      "solution": "Por aditividade, a integral de $2$ a $5$ é $9-4=5$. A inversão dos limites troca o sinal."
    },
    {
      "q": "Se $\\int_a^b f=3$ e $\\int_a^b g=-2$, quanto vale $\\int_a^b(4f-3g)$?",
      "options": [
        "$18$",
        "$-6$",
        "$10$",
        "$6$"
      ],
      "answer": 0,
      "solution": "Pela linearidade, o resultado é $4(3)-3(-2)=18$."
    },
    {
      "q": "Determine $\\int_{-2}^2(x^5-3x+2)\\,dx$.",
      "options": [
        "$4$",
        "$16$",
        "$0$",
        "$8$"
      ],
      "answer": 3,
      "solution": "A parte ímpar tem integral nula no intervalo simétrico. A constante $2$ integrada em um intervalo de comprimento $4$ fornece $8$."
    },
    {
      "q": "Qual é o valor de $\\int_0^1 2x(x^2+1)^3\\,dx$?",
      "options": [
        "$15/8$",
        "$7/3$",
        "$4$",
        "$15/4$"
      ],
      "answer": 3,
      "solution": "Faça $u=x^2+1$. Com $du=2x\\,dx$, os novos limites são $1$ e $2$. Avalie $u^4/4$ nesses limites."
    },
    {
      "q": "Calcule $\\int_0^{\\pi/4}\\cos(2x)\\,dx$.",
      "options": [
        "$0$",
        "$1/2$",
        "$-1/2$",
        "$1$"
      ],
      "answer": 1,
      "solution": "A primitiva $\\sin(2x)/2$ vale $1/2$ no limite superior e zero no inferior."
    },
    {
      "q": "Qual é o valor de $\\int_0^{\\ln 2}e^{3x}\\,dx$?",
      "options": [
        "$7$",
        "$7/3$",
        "$8/3$",
        "$1/3$"
      ],
      "answer": 1,
      "solution": "Use $e^{3x}/3$ como primitiva. Como $e^{3\\ln 2}=8$, a diferença é $(8-1)/3$."
    },
    {
      "q": "Calcule $\\int_1^e \\ln x\\,dx$.",
      "options": [
        "$0$",
        "$1$",
        "$e-1$",
        "$e$"
      ],
      "answer": 1,
      "solution": "Por partes, uma primitiva é $x\\ln x-x$. Ela vale zero em $e$ e $-1$ em $1$."
    },
    {
      "q": "Se $G(x)=\\int_1^x\\sqrt{1+t^4}\\,dt$, quanto vale $G'(2)$?",
      "options": [
        "$\\sqrt{17}$",
        "$16$",
        "$\\sqrt{5}$",
        "$16/\\sqrt{17}$"
      ],
      "answer": 0,
      "solution": "Pelo teorema fundamental do cálculo, $G'(x)=\\sqrt{1+x^4}$. Substituindo $2$, obtém-se $\\sqrt{17}$."
    },
    {
      "q": "Dada $H(x)=\\int_0^{x^2}(1+t^2)\\,dt$, determine $H'(2)$.",
      "options": [
        "$34$",
        "$17$",
        "$68$",
        "$20$"
      ],
      "answer": 2,
      "solution": "Pela regra da cadeia, $H'(x)=(1+x^4)2x$. Em $2$, temos $17\\cdot4=68$."
    },
    {
      "q": "Qual é a área entre a reta $y=x-1$ e o eixo horizontal no intervalo $[0,3]$?",
      "options": [
        "$5/2$",
        "$3$",
        "$2$",
        "$3/2$"
      ],
      "answer": 0,
      "solution": "Os dois triângulos têm áreas $1/2$ e $2$. A área geométrica soma as duas contribuições em módulo."
    },
    {
      "q": "Determine a área da região limitada por $y=x$ e $y=x^2$.",
      "options": [
        "$1/2$",
        "$5/6$",
        "$1/3$",
        "$1/6$"
      ],
      "answer": 3,
      "solution": "As interseções ocorrem em $0$ e $1$. Nesse intervalo, $x\\ge x^2$. A integral da diferença é $1/2-1/3=1/6$."
    },
    {
      "q": "Qual é o valor médio de $f(x)=3x^2$ em $[1,3]$?",
      "options": [
        "$9$",
        "$13$",
        "$12$",
        "$26$"
      ],
      "answer": 1,
      "solution": "A integral vale $3^3-1^3=26$. Divida pelo comprimento do intervalo, que é $2$."
    },
    {
      "q": "Uma bomba fornece $4+2t$ litros por minuto, com $t$ em minutos. Quantos litros fornece entre $t=1$ e $t=4$?",
      "options": [
        "$27$",
        "$15$",
        "$32$",
        "$24$"
      ],
      "answer": 0,
      "solution": "A integral da vazão nesse intervalo é $[4t+t^2]_1^4=32-5=27$."
    },
    {
      "q": "Um móvel tem velocidade $v(t)=2t-4$ em $\\mathrm{m/s}$. Qual distância percorre de $0$ a $5$ segundos?",
      "options": [
        "$17\\,\\mathrm{m}$",
        "$5\\,\\mathrm{m}$",
        "$9\\,\\mathrm{m}$",
        "$13\\,\\mathrm{m}$"
      ],
      "answer": 3,
      "solution": "A velocidade muda de sinal em $2$. Os deslocamentos de $0$ a $2$ e de $2$ a $5$ são $-4\\,\\mathrm{m}$ e $9\\,\\mathrm{m}$. A distância é $4+9\\,\\mathrm{m}$."
    },
    {
      "q": "A região sob $y=\\sqrt{x}$, acima do eixo $x$, de $0$ a $4$, gira em torno desse eixo. Qual é o volume gerado?",
      "options": [
        "$4\\pi$",
        "$16\\pi$",
        "$8\\pi$",
        "$16\\pi/3$"
      ],
      "answer": 2,
      "solution": "Cada disco tem área $\\pi(\\sqrt{x})^2=\\pi x$. A integral de $0$ a $4$ resulta em $8\\pi$."
    },
    {
      "q": "Qual é o valor da integral imprópria $\\int_2^\\infty x^{-2}\\,dx$?",
      "options": [
        "$2$",
        "$1/4$",
        "A integral diverge.",
        "$1/2$"
      ],
      "answer": 3,
      "solution": "Integre até $b>2$ e obtenha $1/2-1/b$. O limite quando $b$ tende a infinito é $1/2$."
    }
  ],
  "27": [
    {
      "q": "Em uma atividade sobre frações no Egito antigo, pede-se uma decomposição de $2/5$ em frações unitárias distintas. Qual atende ao pedido?",
      "options": [
        "$1/5+1/5$",
        "$1/4+1/10$",
        "$1/3+1/15$",
        "$1/2+1/10$"
      ],
      "answer": 2,
      "solution": "Frações unitárias têm numerador $1$. A soma $5/15+1/15=6/15$ equivale a $2/5$, com denominadores distintos."
    },
    {
      "q": "Em uma transcrição moderna do sistema sexagesimal babilônico, os grupos $2$, $15$ e $30$ ocupam, nessa ordem, as posições $60^1,60^0,60^{-1}$. Qual é o valor decimal?",
      "options": [
        "$135{,}5$",
        "$150{,}5$",
        "$135{,}3$",
        "$2\\,153$"
      ],
      "answer": 0,
      "solution": "Calcule $2\\cdot60+15+30/60=135{,}5$. A posição de cada grupo define seu peso."
    },
    {
      "q": "Um procedimento do tratado chinês Os nove capítulos da arte matemática organiza dados de problemas em arranjos e elimina incógnitas. Que conteúdo atual permite comparar estratégias semelhantes?",
      "options": [
        "Cálculo de limites laterais",
        "Construção de polígonos regulares",
        "Decomposição em fatores primos",
        "Sistemas lineares por escalonamento"
      ],
      "answer": 3,
      "solution": "Transformações nos arranjos eliminam incógnitas de forma comparável ao escalonamento de sistemas."
    },
    {
      "q": "Que característica da organização dos Elementos de Euclides é central para estudar o raciocínio dedutivo?",
      "options": [
        "Usar um plano cartesiano em cada construção.",
        "Tomar toda propriedade observada como postulado.",
        "Validar teoremas pela frequência de exemplos favoráveis.",
        "Demonstrar proposições a partir de premissas e resultados anteriores."
      ],
      "answer": 3,
      "solution": "A obra organiza definições, postulados, noções comuns e proposições em uma sequência de argumentos dedutivos."
    },
    {
      "q": "Um professor reproduz a estratégia de Arquimedes para estimar $\\pi$ usando polígonos regulares inscritos e circunscritos. Qual é a função de usar os dois tipos?",
      "options": [
        "Obter o valor exato de $\\pi$ com um hexágono.",
        "Obter limites inferiores e superiores para o comprimento da circunferência.",
        "Mostrar que o perímetro inscrito supera o circunscrito.",
        "Demonstrar que a razão depende do raio."
      ],
      "answer": 1,
      "solution": "O comprimento da circunferência fica entre os perímetros. Dividi-los pelo diâmetro fornece limites para $\\pi$."
    },
    {
      "q": "A incomensurabilidade entre a diagonal e o lado de um quadrado foi um problema importante na matemática grega. Em linguagem atual, qual fato a expressa?",
      "options": [
        "A diagonal mede o dobro do lado.",
        "$\\sqrt{2}$ é irracional.",
        "A razão entre a diagonal e o lado depende da unidade.",
        "$\\sqrt{2}$ é transcendental."
      ],
      "answer": 1,
      "solution": "Por Pitágoras, a razão é $\\sqrt{2}$. Ela não pode ser escrita como quociente de inteiros, embora seja raiz de $x^2-2=0$."
    },
    {
      "q": "Ao aplicar o algoritmo de Euclides a $252$ e $105$, que último resto não nulo se obtém?",
      "options": [
        "$7$",
        "$3$",
        "$21$",
        "$42$"
      ],
      "answer": 2,
      "solution": "As divisões sucessivas produzem restos $42$, $21$ e $0$. O último resto não nulo é o máximo divisor comum."
    },
    {
      "q": "Uma aula sobre a matemática indiana destaca as regras de Brahmagupta envolvendo dívidas e fortunas. Qual operação moderna representa a combinação de uma dívida de $8$ com uma fortuna de $5$?",
      "options": [
        "$8+5=13$",
        "$-8-5=-13$",
        "$8-5=3$",
        "$-8+5=-3$"
      ],
      "answer": 3,
      "solution": "Ao associar dívida a quantidade negativa e fortuna a positiva, resta uma dívida de $3$. Essa representação ajuda a interpretar os sinais."
    },
    {
      "q": "O termo álgebra deriva de al-jabr, presente no título de uma obra de Al-Khwarizmi. Qual tema se relaciona diretamente a essa obra?",
      "options": [
        "Fundamentação da teoria dos conjuntos infinitos",
        "Resolução sistemática de equações de primeiro e segundo graus",
        "Classificação das geometrias não euclidianas",
        "Definição de integrais por somas de Riemann"
      ],
      "answer": 1,
      "solution": "Al-Khwarizmi organizou tipos de equações e procedimentos de resolução expressos verbalmente, incluindo justificativas geométricas."
    },
    {
      "q": "Uma turma compara cálculos comerciais descritos no Liber Abaci, de Leonardo de Pisa, com os atuais. Qual contribuição histórica a atividade pode destacar?",
      "options": [
        "A criação da escrita cuneiforme na Mesopotâmia.",
        "A introdução dos logaritmos no comércio medieval.",
        "A difusão da numeração indo-arábica na Europa latina.",
        "A invenção dos algarismos decimais na Itália."
      ],
      "answer": 2,
      "solution": "Leonardo de Pisa, conhecido como Fibonacci, divulgou métodos de cálculo com algarismos indo-arábicos em aplicações comerciais."
    },
    {
      "q": "Qual problema de cálculo foi facilitado pela publicação das tabelas de logaritmos de John Napier e pelo desenvolvimento de tabelas posteriores?",
      "options": [
        "Efetuar produtos extensos com auxílio de adições.",
        "Converter qualquer irracional em fração exata.",
        "Resolver equações de grau arbitrário por radicais.",
        "Encontrar todos os primos por subtração."
      ],
      "answer": 0,
      "solution": "Na formulação atual, $\\log(ab)=\\log a+\\log b$ para argumentos positivos e base válida. As tabelas permitiam explorar essa relação."
    },
    {
      "q": "Qual ideia une os trabalhos de Descartes e Fermat relacionados ao surgimento da geometria analítica?",
      "options": [
        "Estudar lugares geométricos por meio de relações algébricas.",
        "Substituir equações por construções sem medidas.",
        "Determinar probabilidades por tabelas de frequências.",
        "Definir a continuidade usando vizinhanças abertas."
      ],
      "answer": 0,
      "solution": "Ao relacionar coordenadas por equações, é possível estudar curvas e interseções com recursos algébricos."
    },
    {
      "q": "No problema dos pontos, debatido por Pascal e Fermat, uma partida é interrompida antes do fim. Qual critério fundamenta a divisão justa do prêmio entre jogadores de igual habilidade?",
      "options": [
        "A proporção entre os pontos já obtidos, em qualquer placar.",
        "A ordem em que os jogadores marcaram o primeiro ponto.",
        "As chances de vitória de cada jogador se a partida prosseguisse.",
        "A duração das rodadas já disputadas."
      ],
      "answer": 2,
      "solution": "O problema considera os possíveis desfechos futuros e suas probabilidades. Essa discussão contribuiu para o desenvolvimento da teoria da probabilidade."
    },
    {
      "q": "Qual par de problemas está associado ao desenvolvimento do cálculo infinitesimal por Newton e Leibniz no século XVII?",
      "options": [
        "Coloração de mapas e classificação de grafos",
        "Determinação de tangentes e cálculo de áreas",
        "Amostragem aleatória e intervalos de confiança",
        "Criptografia digital e circuitos lógicos"
      ],
      "answer": 1,
      "solution": "Tangentes envolvem taxas de variação, e áreas envolvem acumulação. O teorema fundamental do cálculo relaciona essas operações."
    },
    {
      "q": "Qual representação atual preserva uma notação de integração introduzida por Leibniz?",
      "options": [
        "$\\dot{x}$",
        "$\\Delta x$",
        "$f'(x)$",
        "$\\int f(x)\\,dx$"
      ],
      "answer": 3,
      "solution": "O sinal de integral deriva de um S alongado associado à ideia de soma. A notação com ponto é ligada às fluxões de Newton."
    },
    {
      "q": "Ao estudar o problema das pontes de Königsberg, Euler abstraiu o formato do terreno. O que representam as arestas no grafo correspondente?",
      "options": [
        "As pontes entre porções de terra.",
        "As áreas das ilhas.",
        "As porções de terra separadas pelo rio.",
        "Os comprimentos dos trajetos em metros."
      ],
      "answer": 0,
      "solution": "Cada porção de terra é um vértice e cada ponte é uma aresta. Preservam-se as conexões relevantes para o percurso."
    },
    {
      "q": "Qual propriedade mostra a ruptura da geometria hiperbólica com a formulação euclidiana das paralelas?",
      "options": [
        "Por um ponto exterior a uma reta passam infinitas retas coplanares que não a interceptam.",
        "Todo triângulo tem soma angular igual a $180^\\circ$.",
        "Por um ponto exterior passa uma única reta que não intercepta a dada.",
        "Toda dupla de retas distintas se intercepta."
      ],
      "answer": 0,
      "solution": "No plano hiperbólico, há infinitas retas pelo ponto exterior que não encontram a reta dada. A unicidade caracteriza o plano euclidiano."
    },
    {
      "q": "Na teoria de Cantor, que argumento mostra que os naturais positivos e os pares positivos têm a mesma cardinalidade?",
      "options": [
        "A igualdade das somas dos primeiros dez termos.",
        "A correspondência bijetiva $n\\mapsto2n$.",
        "A inclusão dos pares nos naturais, por si só.",
        "A existência de um maior número par."
      ],
      "answer": 1,
      "solution": "Cada natural positivo corresponde a um único par positivo e todo par positivo possui uma única pré-imagem. A bijeção demonstra a igualdade de cardinalidades."
    },
    {
      "q": "Organize cronologicamente as obras Elementos, Liber Abaci e A Geometria, de Descartes, da mais antiga à mais recente.",
      "options": [
        "Liber Abaci, Elementos, A Geometria",
        "A Geometria, Elementos, Liber Abaci",
        "Elementos, Liber Abaci, A Geometria",
        "Elementos, A Geometria, Liber Abaci"
      ],
      "answer": 2,
      "solution": "Os Elementos remontam à Antiguidade grega. O Liber Abaci surgiu em 1202, e A Geometria foi publicada em 1637."
    },
    {
      "q": "Uma turma traduz para símbolos atuais um procedimento algébrico antigo descrito em palavras. Que cuidado favorece uma leitura histórica rigorosa?",
      "options": [
        "Atribuir ao autor antigo os símbolos usados na tradução.",
        "Avaliar a contribuição apenas pela semelhança com o livro atual.",
        "Inferir que a ausência de letras impedia qualquer generalização.",
        "Distinguir a tradução moderna da linguagem registrada na fonte."
      ],
      "answer": 3,
      "solution": "Separar o registro original da interpretação contemporânea evita atribuir ao passado uma notação posterior e permite comparar modos de raciocínio."
    }
  ],
  "28": [
    {
      "q": "Antes de iniciar proporcionalidade, a professora propõe comparar receitas e usa as respostas para selecionar as tarefas iniciais. Qual função da avaliação predomina?",
      "options": [
        "Certificadora",
        "Somativa",
        "Diagnóstica",
        "Classificatória"
      ],
      "answer": 2,
      "solution": "O levantamento identifica conhecimentos prévios e dificuldades para orientar o planejamento da unidade."
    },
    {
      "q": "Após ler as justificativas de uma turma, o professor devolve comentários específicos, reorganiza os grupos e permite nova resolução. Que função predomina?",
      "options": [
        "Formativa",
        "Certificadora",
        "Seletiva",
        "Classificatória"
      ],
      "answer": 0,
      "solution": "A produção dos estudantes orienta intervenções durante a aprendizagem e oferece oportunidade de revisão."
    },
    {
      "q": "Ao encerrar o trimestre, uma escola reúne desempenhos de várias tarefas para emitir um conceito final de aproveitamento. Qual função se destaca nesse uso dos resultados?",
      "options": [
        "Somativa",
        "Regulação imediata da tarefa",
        "Exploratória de conhecimentos prévios",
        "Diagnóstica inicial"
      ],
      "answer": 0,
      "solution": "A síntese dos desempenhos ao fim de um período caracteriza a função somativa, mesmo quando utiliza instrumentos variados."
    },
    {
      "q": "Dois professores aplicam a mesma prova. Um usa as respostas para planejar retomadas, e o outro para compor a nota final. Qual conclusão é adequada?",
      "options": [
        "O formato dos itens determina sozinho a função da avaliação.",
        "O uso de notas torna a prova diagnóstica.",
        "Uma prova escrita tem função exclusivamente somativa.",
        "A finalidade do uso dos resultados distingue as funções avaliativas."
      ],
      "answer": 3,
      "solution": "O instrumento é a prova. A análise para reorientar o ensino cumpre função formativa, e a composição da nota final cumpre função somativa."
    },
    {
      "q": "Uma professora quer documentar como cada estudante aprimora suas demonstrações ao longo do semestre. Qual organização do portfólio oferece melhor evidência desse progresso?",
      "options": [
        "Uma lista das páginas lidas em cada semana.",
        "Somente a demonstração com maior nota.",
        "Uma coleção de respostas finais sem autoria.",
        "Versões datadas, comentários e justificativas das revisões."
      ],
      "answer": 3,
      "solution": "A comparação de produções sucessivas e das razões das alterações evidencia mudanças na argumentação."
    },
    {
      "q": "Para avaliar uma apresentação de modelagem, o docente deseja explicitar níveis de desempenho em formulação de hipóteses, cálculos e validação. Qual instrumento atende diretamente a essa finalidade?",
      "options": [
        "Registro de presença no grupo",
        "Gabarito numérico único",
        "Rubrica analítica com descritores por critério",
        "Escala de satisfação com a atividade"
      ],
      "answer": 2,
      "solution": "Uma rubrica analítica descreve níveis de qualidade para cada dimensão, permitindo localizar avanços e dificuldades específicas."
    },
    {
      "q": "Um aluno escreve $1/2+1/3=2/5$. Que intervenção ajuda a investigar o raciocínio e verificar a plausibilidade da resposta?",
      "options": [
        "Substituir a questão por uma soma de inteiros positivos.",
        "Solicitar que memorize as somas mais frequentes.",
        "Pedir que compare a soma com $1/2$ e represente as parcelas na mesma unidade.",
        "Fornecer a regra do mínimo múltiplo comum e encerrar a discussão."
      ],
      "answer": 2,
      "solution": "Somar uma parcela positiva deve aumentar $1/2$, mas $2/5$ é menor. A representação ajuda a discutir a necessidade de partes de mesmo tamanho."
    },
    {
      "q": "O objetivo é avaliar a capacidade de justificar por que a soma de dois ímpares é par. Qual tarefa produz a evidência mais direta?",
      "options": [
        "Cronometrar uma sequência de adições.",
        "Pedir cinco exemplos de pares consecutivos.",
        "Pedir a identificação do último algarismo de uma soma específica.",
        "Solicitar argumento válido para quaisquer dois ímpares."
      ],
      "answer": 3,
      "solution": "A justificativa geral pode escrever os ímpares como $2m+1$ e $2n+1$. A soma é $2(m+n+1)$, sempre par."
    },
    {
      "q": "Em um trabalho coletivo, como obter evidências da compreensão individual sobre a estratégia do grupo?",
      "options": [
        "Pedir a cada integrante que explique uma etapa e resolva uma variação do problema.",
        "Repetir para todos a nota do relator.",
        "Considerar apenas a apresentação visual do cartaz.",
        "Usar o tempo total do grupo como indicador individual."
      ],
      "answer": 0,
      "solution": "Explicações e aplicações individuais permitem verificar se cada aluno compreendeu o procedimento coletivo."
    },
    {
      "q": "Qual proposta de autoavaliação favorece a regulação da aprendizagem de equações?",
      "options": [
        "Comparar a velocidade de resolução com a do colega.",
        "Identificar um erro próprio, explicar a correção e definir como conferir a próxima resolução.",
        "Atribuir uma nota à própria simpatia pelo conteúdo.",
        "Registrar apenas o número de exercícios copiados."
      ],
      "answer": 1,
      "solution": "A reflexão sobre erros e a escolha de uma ação futura ajudam o estudante a acompanhar e ajustar suas estratégias."
    },
    {
      "q": "No ensino por resolução de problemas, pretende-se construir o conceito de função afim. Qual sequência é coerente com esse objetivo?",
      "options": [
        "Apresentar a fórmula, resolver um modelo e pedir sua cópia com os mesmos dados.",
        "Propor uma tarifa com parcela fixa e variável, confrontar estratégias e formalizar a expressão geral.",
        "Fornecer a expressão de cada situação e avaliar apenas a substituição numérica.",
        "Apresentar a tabela pronta e solicitar sua reprodução sem discutir as relações."
      ],
      "answer": 1,
      "solution": "O problema serve de ponto de partida. A comparação das estratégias permite reconhecer a taxa constante e o valor inicial antes da formalização."
    },
    {
      "q": "Uma turma estima o consumo de água da escola. Qual etapa caracteriza a validação do modelo produzido?",
      "options": [
        "Escolher o título da pesquisa.",
        "Selecionar o gráfico mais colorido para a apresentação.",
        "Confrontar as previsões com medições e reexaminar as hipóteses diante das diferenças.",
        "Definir letras para as variáveis antes de coletar dados."
      ],
      "answer": 2,
      "solution": "A validação investiga se o modelo descreve adequadamente a situação e se as hipóteses exigem revisão."
    },
    {
      "q": "Ao usar tiras de papel para discutir a equivalência entre $2/3$ e $4/6$, que condição garante a comparação direta dos comprimentos pintados?",
      "options": [
        "Usar tiras de mesmo comprimento e subdivisões iguais dentro de cada tira.",
        "Pintar duas partes em cada tira, independentemente da divisão.",
        "Exigir que todas as partes das duas tiras tenham o mesmo comprimento entre si.",
        "Usar tiras de comprimentos quaisquer e contar somente as partes pintadas."
      ],
      "answer": 0,
      "solution": "A unidade de referência deve ser comum. Cada terço pode ser subdividido em dois sextos, preservando o comprimento pintado."
    },
    {
      "q": "Com material dourado, um aluno reúne $14$ cubinhos e $3$ barras. Se cada barra vale $10$ cubinhos, que intervenção evidencia o valor posicional na escrita usual?",
      "options": [
        "Manter as peças e concatenar $3$ e $14$ para formar $314$.",
        "Contar as $17$ peças e registrar $17$ unidades.",
        "Trocar uma barra por um cubinho e registrar $2$ dezenas e $15$ unidades.",
        "Trocar $10$ cubinhos por uma barra e registrar $4$ dezenas e $4$ unidades."
      ],
      "answer": 3,
      "solution": "A troca preserva o total e explicita o agrupamento decimal. Temos $30+14=40+4=44$."
    },
    {
      "q": "O professor quer discutir a relação entre perímetro e área com um geoplano. Qual tarefa refuta a conjectura de que perímetros iguais implicam áreas iguais?",
      "options": [
        "Girar um retângulo mantendo seus lados.",
        "Comparar quadrados de lados $2$ e $3$.",
        "Construir retângulos de lados $1$ e $5$, e $2$ e $4$, e comparar as medidas.",
        "Construir retângulos de lados $1$ e $6$, e $2$ e $3$, e comparar as medidas."
      ],
      "answer": 2,
      "solution": "Os dois primeiros retângulos propostos como contraexemplo têm perímetro $12$ e áreas $5$ e $8$. Um único contraexemplo refuta a afirmação universal."
    },
    {
      "q": "O objetivo da aula é estimar e controlar a ordem de grandeza dos resultados. Qual uso da calculadora favorece essa meta?",
      "options": [
        "Substituir os fatores por inteiros sem discutir o efeito da aproximação.",
        "Estimar $19{,}8\\cdot 5{,}1$, calcular e explicar a proximidade com $100$.",
        "Registrar apenas o número de teclas pressionadas.",
        "Copiar o visor antes de analisar os fatores."
      ],
      "answer": 1,
      "solution": "A referência $20\\cdot5=100$ permite avaliar se o resultado exibido, $100{,}98$, é plausível."
    },
    {
      "q": "Uma calculadora exibe $0{,}33333333$ para $1/3$. Que atividade distingue a aproximação do valor exato?",
      "options": [
        "Concluir que toda fração tem representação decimal finita.",
        "Multiplicar o decimal finito escrito por $3$ e comparar com $3\\cdot(1/3)$.",
        "Tratar o número de casas do visor como propriedade da fração.",
        "Eliminar os últimos algarismos e declarar o valor exato."
      ],
      "answer": 1,
      "solution": "O decimal finito multiplicado por $3$ produz $0{,}99999999$, enquanto o produto exato é $1$. O visor tem precisão limitada."
    },
    {
      "q": "Na geometria dinâmica, os alunos arrastam os vértices de um triângulo e observam o encontro das medianas. Como avançar da observação para a demonstração?",
      "options": [
        "Substituir a prova pela captura de tela de um triângulo equilátero.",
        "Concluir que a propriedade depende do tamanho da tela.",
        "Aceitar o resultado após cem arrastes.",
        "Formular uma conjectura e justificá-la com propriedades geométricas ou coordenadas."
      ],
      "answer": 3,
      "solution": "A exploração sugere uma regularidade. O argumento dedutivo estabelece sua validade para todo triângulo não degenerado."
    },
    {
      "q": "Em uma planilha, a célula B2 contém o saldo inicial e E1 contém a taxa mensal em formato percentual. Que procedimento permite copiar a fórmula de B3 para baixo e modelar juros compostos com taxa fixa?",
      "options": [
        "Multiplicar o saldo da linha anterior por um mais a taxa, mantendo E1 absoluta.",
        "Multiplicar sempre o saldo inicial pelo mesmo fator mensal.",
        "Somar a taxa diretamente ao saldo da linha anterior.",
        "Multiplicar o saldo da linha anterior por um mais a taxa, mantendo E1 relativa."
      ],
      "answer": 0,
      "solution": "A referência ao saldo precisa avançar uma linha por mês. A referência à taxa deve permanecer fixa, e o fator de atualização é um mais a taxa."
    },
    {
      "q": "Uma escola pretende trabalhar práticas de medição usadas por artesãos locais. Que proposta se aproxima da perspectiva etnomatemática?",
      "options": [
        "Substituir os nomes dos personagens nos exercícios sem investigar as práticas.",
        "Investigar os procedimentos com os artesãos e comparar seus significados e usos com medidas escolares.",
        "Classificar todo procedimento local como erro antes de conhecer seu uso.",
        "Omitir as razões práticas das unidades empregadas e cobrar só conversões."
      ],
      "answer": 1,
      "solution": "A investigação considera o contexto cultural de produção dos conhecimentos e promove diálogo entre estratégias locais e escolares."
    }
  ],
  "29": [
    {
      "q": "Três sinais soam juntos às $8\\,\\mathrm{h}$ e voltam a soar a cada $12$, $18$ e $30$ minutos, respectivamente. A que horas voltarão a coincidir pela primeira vez?",
      "options": [
        "$11\\,\\mathrm{h}$",
        "$12\\,\\mathrm{h}$",
        "$9\\,\\mathrm{h}$",
        "$10\\,\\mathrm{h}$"
      ],
      "answer": 0,
      "solution": "O mínimo múltiplo comum é $2^2\\cdot3^2\\cdot5=180$ minutos. Somam-se três horas ao horário inicial."
    },
    {
      "q": "Qual número está estritamente entre $7/5$ e $\\sqrt{2}$?",
      "options": [
        "$1{,}41$",
        "$1{,}42$",
        "$1{,}4$",
        "$1{,}39$"
      ],
      "answer": 0,
      "solution": "Temos $7/5=1{,}4$ e $1{,}41^2=1{,}9881<2$. Já $1{,}42^2>2$."
    },
    {
      "q": "Determine o domínio real de $f(x)=\\frac{\\sqrt{x+2}}{x-1}$.",
      "options": [
        "$[-2,1)\\cup(1,+\\infty)$",
        "$(-2,+\\infty)$",
        "$(-\\infty,-2]\\cup(1,+\\infty)$",
        "$[1,+\\infty)$"
      ],
      "answer": 0,
      "solution": "O radicando exige $x\\ge-2$, e o denominador exclui $1$."
    },
    {
      "q": "Para $f(x)=2x-1$ e $g(x)=x^2+3$, calcule $(g\\circ f)(-2)$.",
      "options": [
        "$22$",
        "$13$",
        "$12$",
        "$28$"
      ],
      "answer": 3,
      "solution": "Primeiro, $f(-2)=-5$. Depois, $g(-5)=25+3=28$."
    },
    {
      "q": "A função $f:\\mathbb R\\to\\mathbb R$ é dada por $f(x)=5-2x$. Qual é a inversa?",
      "options": [
        "$f^{-1}(x)=(x-5)/2$",
        "$f^{-1}(x)=1/(5-2x)$",
        "$f^{-1}(x)=(5-x)/2$",
        "$f^{-1}(x)=5+2x$"
      ],
      "answer": 2,
      "solution": "Isolando $x$ em $y=5-2x$, temos $x=(5-y)/2$. A função afim com coeficiente angular não nulo é bijetiva nesse caso."
    },
    {
      "q": "Qual é o conjunto solução de $x^2-5x+6\\le0$?",
      "options": [
        "$(2,3)$",
        "$[2,3]$",
        "$(-\\infty,2]\\cup[3,+\\infty)$",
        "$[-3,-2]$"
      ],
      "answer": 1,
      "solution": "O produto $(x-2)(x-3)$ é negativo entre as raízes e nulo nelas. A desigualdade inclui ambos os extremos."
    },
    {
      "q": "Resolva $\\log_2(x-1)+\\log_2(x+1)=3$ no conjunto dos reais.",
      "options": [
        "$4$",
        "$9$",
        "$-3$",
        "$3$"
      ],
      "answer": 3,
      "solution": "O domínio requer $x>1$. A equação equivale a $x^2-1=8$, e apenas a raiz $3$ pertence ao domínio."
    },
    {
      "q": "Um trapézio tem bases de $14\\,\\mathrm{cm}$ e $8\\,\\mathrm{cm}$. Sua área é $66\\,\\mathrm{cm}^2$. Qual é a altura?",
      "options": [
        "$11\\,\\mathrm{cm}$",
        "$3\\,\\mathrm{cm}$",
        "$12\\,\\mathrm{cm}$",
        "$6\\,\\mathrm{cm}$"
      ],
      "answer": 3,
      "solution": "A área vale $(14+8)h/2=11h$. Portanto, $h=66/11=6\\,\\mathrm{cm}$."
    },
    {
      "q": "Uma rampa retilínea de $8\\,\\mathrm{m}$ forma um ângulo de $30^\\circ$ com a horizontal. Qual é o desnível vertical?",
      "options": [
        "$4\\sqrt{3}\\,\\mathrm{m}$",
        "$8\\sqrt{3}\\,\\mathrm{m}$",
        "$4\\,\\mathrm{m}$",
        "$2\\,\\mathrm{m}$"
      ],
      "answer": 2,
      "solution": "O desnível é o cateto oposto ao ângulo. Ele mede $8\\sin30^\\circ=4\\,\\mathrm{m}$."
    },
    {
      "q": "Um cilindro circular reto tem raio $3\\,\\mathrm{cm}$ e altura $10\\,\\mathrm{cm}$. Qual é a área total, incluindo as duas bases?",
      "options": [
        "$60\\pi\\,\\mathrm{cm}^2$",
        "$69\\pi\\,\\mathrm{cm}^2$",
        "$90\\pi\\,\\mathrm{cm}^2$",
        "$78\\pi\\,\\mathrm{cm}^2$"
      ],
      "answer": 3,
      "solution": "As bases somam $18\\pi$ e a área lateral é $2\\pi\\cdot3\\cdot10=60\\pi$. A soma é $78\\pi\\,\\mathrm{cm}^2$."
    },
    {
      "q": "Qual equação representa a reta perpendicular a $y=2x+1$ que passa por $(4,3)$?",
      "options": [
        "$x-2y=-2$",
        "$2x+y=11$",
        "$x+2y=10$",
        "$2x-y=5$"
      ],
      "answer": 2,
      "solution": "A inclinação perpendicular é $-1/2$. Escrevendo $y-3=-(x-4)/2$, resulta $x+2y=10$."
    },
    {
      "q": "Em uma PA, $a_3=10$ e $a_8=30$. Qual é a soma dos dez primeiros termos?",
      "options": [
        "$200$",
        "$240$",
        "$220$",
        "$180$"
      ],
      "answer": 0,
      "solution": "Os índices $3$ e $8$ somam $11$. Assim, $a_3+a_8=a_1+a_{10}=40$. Os cinco pares simétricos totalizam $200$."
    },
    {
      "q": "Na sequência de Fibonacci com $F_1=F_2=1$, quanto vale $F_9-F_7$?",
      "options": [
        "$13$",
        "$34$",
        "$8$",
        "$21$"
      ],
      "answer": 3,
      "solution": "Como $F_9=F_8+F_7$, a diferença é $F_8$. A sequência começa com $1$, $1$, $2$, $3$, $5$, $8$, $13$, $21$."
    },
    {
      "q": "Para qual valor de $k$ a matriz $\\begin{pmatrix}k&6\\\\2&3\\end{pmatrix}$ não admite inversa?",
      "options": [
        "$4$",
        "$2$",
        "$6$",
        "$12$"
      ],
      "answer": 0,
      "solution": "A matriz é singular quando o determinante $3k-12$ é zero. Logo, $k=4$."
    },
    {
      "q": "Uma comissão de $3$ pessoas será formada entre $5$ docentes e $4$ técnicos. Quantas comissões têm exatamente $2$ docentes?",
      "options": [
        "$20$",
        "$60$",
        "$40$",
        "$80$"
      ],
      "answer": 2,
      "solution": "Escolhem-se dois docentes sem considerar a ordem e um técnico. Portanto, $\\binom52\\binom41=10\\cdot4=40$."
    },
    {
      "q": "Em $(2x+1)^5$, qual é o coeficiente de $x^3$?",
      "options": [
        "$10$",
        "$80$",
        "$20$",
        "$40$"
      ],
      "answer": 1,
      "solution": "Escolhem-se três fatores que contribuem com $2x$. O coeficiente é $\\binom53 2^3=10\\cdot8$."
    },
    {
      "q": "As notas $4$, $6$ e $8$ ocorreram com frequências $2$, $3$ e $5$, respectivamente. Qual é a média da turma?",
      "options": [
        "$7{,}0$",
        "$6{,}0$",
        "$6{,}6$",
        "$6{,}4$"
      ],
      "answer": 2,
      "solution": "A média ponderada é $(4\\cdot2+6\\cdot3+8\\cdot5)/10=66/10=6{,}6$."
    },
    {
      "q": "Um preço sofre aumento de $25\\%$ e depois desconto de $20\\%$ sobre o novo valor. Qual é a variação em relação ao original?",
      "options": [
        "Aumento de $10\\%$",
        "$0\\%$",
        "Aumento de $5\\%$",
        "Redução de $5\\%$"
      ],
      "answer": 1,
      "solution": "Os fatores sucessivos são $1{,}25$ e $0{,}80$. Como o produto é $1$, o preço original é recuperado."
    },
    {
      "q": "Em uma urna há $4$ bolas azuis e $3$ amarelas. Retiram-se duas ao acaso, sem reposição. Qual é a probabilidade de que sejam de cores diferentes?",
      "options": [
        "$3/7$",
        "$4/7$",
        "$12/49$",
        "$2/7$"
      ],
      "answer": 1,
      "solution": "As ordens azul-amarela e amarela-azul produzem $4/7\\cdot3/6+3/7\\cdot4/6=4/7$."
    },
    {
      "q": "Para $z=3-2i$, qual é o produto de $z$ por seu conjugado?",
      "options": [
        "$\\sqrt{13}$",
        "$13$",
        "$5$",
        "$5-12i$"
      ],
      "answer": 1,
      "solution": "O produto $(3-2i)(3+2i)$ é $9-4i^2=13$, pois $i^2=-1$."
    }
  ],
  "30": [
    {
      "q": "Uma escola vai repartir $96$ cadernos e $144$ lápis em tantos kits idênticos quanto possível, sem sobras. Quantos objetos haverá em cada kit?",
      "options": [
        "$24$",
        "$48$",
        "$5$",
        "$6$"
      ],
      "answer": 2,
      "solution": "O máximo divisor comum de $96$ e $144$ é $48$. Cada kit terá $2$ cadernos e $3$ lápis, totalizando $5$ objetos."
    },
    {
      "q": "Considere $f:\\mathbb R\\to[0,+\\infty)$ dada por $f(x)=\\lvert x\\rvert$. Como classificá-la?",
      "options": [
        "Par e sobrejetiva",
        "Par e bijetiva",
        "Ímpar e sobrejetiva",
        "Ímpar e injetiva"
      ],
      "answer": 0,
      "solution": "Como $f(-x)=f(x)$, ela é par. Todo valor não negativo é atingido, mas $1$ e $-1$ têm a mesma imagem."
    },
    {
      "q": "O resto da divisão de $P(x)=x^3+ax-6$ por $x-2$ é $4$. Qual é o valor de $a$?",
      "options": [
        "$1$",
        "$3$",
        "$2$",
        "$-1$"
      ],
      "answer": 0,
      "solution": "Pelo teorema do resto, $P(2)=8+2a-6=4$. Logo, $2a=2$."
    },
    {
      "q": "Qual desigualdade descreve a solução real de $(1/3)^{2x-1}>1/27$?",
      "options": [
        "$x>2$",
        "$x<1$",
        "$x>1$",
        "$x<2$"
      ],
      "answer": 3,
      "solution": "Como $1/27=(1/3)^3$ e a função exponencial é decrescente, segue $2x-1<3$, ou seja, $x<2$."
    },
    {
      "q": "Duas figuras planas semelhantes têm áreas de $36\\,\\mathrm{cm}^2$ e $81\\,\\mathrm{cm}^2$. Se o perímetro da menor é $20\\,\\mathrm{cm}$, qual é o da maior?",
      "options": [
        "$30\\,\\mathrm{cm}$",
        "$40\\,\\mathrm{cm}$",
        "$25\\,\\mathrm{cm}$",
        "$45\\,\\mathrm{cm}$"
      ],
      "answer": 0,
      "solution": "A razão linear é a raiz da razão entre as áreas, $\\sqrt{81/36}=3/2$. Multiplique $20$ por essa razão."
    },
    {
      "q": "Uma esfera de raio $3\\,\\mathrm{cm}$ é fundida para produzir cones de raio $1\\,\\mathrm{cm}$ e altura $3\\,\\mathrm{cm}$, sem perda de material. Quantos cones inteiros são obtidos?",
      "options": [
        "$12$",
        "$108$",
        "$27$",
        "$36$"
      ],
      "answer": 3,
      "solution": "O volume da esfera é $4\\pi(3^3)/3=36\\pi\\,\\mathrm{cm}^3$. Cada cone ocupa $\\pi(1^2)3/3=\\pi\\,\\mathrm{cm}^3$."
    },
    {
      "q": "Qual é o centro da circunferência $x^2+y^2-6x+4y-12=0$?",
      "options": [
        "$(6,-4)$",
        "$(3,-2)$",
        "$(3,2)$",
        "$(-3,2)$"
      ],
      "answer": 1,
      "solution": "Completando quadrados, resulta $(x-3)^2+(y+2)^2=25$. O centro é $(3,-2)$."
    },
    {
      "q": "Em um auditório, a venda de $80$ entradas, algumas de $12$ reais e outras de $20$ reais, rendeu $1\\,280$ reais. Quantas entradas custaram $20$ reais?",
      "options": [
        "$48$",
        "$32$",
        "$64$",
        "$40$"
      ],
      "answer": 3,
      "solution": "Se $x$ entradas custaram $20$ reais, então $20x+12(80-x)=1280$. Assim, $8x=320$ e $x=40$."
    },
    {
      "q": "A primeira linha de uma matriz $A$ é $(1,-2,3)$ e a segunda coluna de uma matriz $B$ é $(4,0,-1)^T$. Se o produto $AB$ existe, qual é seu elemento na primeira linha e segunda coluna?",
      "options": [
        "$-1$",
        "$4$",
        "$1$",
        "$7$"
      ],
      "answer": 2,
      "solution": "O elemento é o produto da linha pela coluna, $1\\cdot4+(-2)\\cdot0+3(-1)=1$."
    },
    {
      "q": "Uma bola cai de $12\\,\\mathrm{m}$ e, após cada impacto, alcança metade da altura anterior. Qual é a distância vertical total, incluindo a queda inicial, no limite de infinitos saltos?",
      "options": [
        "$30\\,\\mathrm{m}$",
        "$36\\,\\mathrm{m}$",
        "$48\\,\\mathrm{m}$",
        "$24\\,\\mathrm{m}$"
      ],
      "answer": 1,
      "solution": "As alturas das subidas somam $6/(1-1/2)=12\\,\\mathrm{m}$. Cada subida tem uma descida correspondente. Ao todo, $12+2\\cdot12=36\\,\\mathrm{m}$."
    },
    {
      "q": "Quantos anagramas distintos da palavra ARARA começam com a letra A?",
      "options": [
        "$10$",
        "$6$",
        "$12$",
        "$24$"
      ],
      "answer": 1,
      "solution": "Após fixar o A, restam dois As e dois Rs. As permutações distintas são $4!/(2!2!)=6$."
    },
    {
      "q": "Em uma turma de $30$ estudantes, $18$ participam do clube de leitura, $12$ do clube de jogos e $7$ de ambos. Entre os participantes do clube de jogos, escolhe-se um ao acaso. Qual é a probabilidade de ele também participar do clube de leitura?",
      "options": [
        "$12/30$",
        "$7/30$",
        "$7/12$",
        "$7/18$"
      ],
      "answer": 2,
      "solution": "O grupo de referência tem $12$ integrantes. Desses, $7$ estão na interseção, o que resulta em $7/12$."
    },
    {
      "q": "Um conjunto de dados tem média $8$ e variância populacional $9$. Cada valor $x$ é substituído por $2x-3$. Quais são a nova média e a nova variância?",
      "options": [
        "$13$ e $18$",
        "$13$ e $15$",
        "$13$ e $36$",
        "$16$ e $36$"
      ],
      "answer": 2,
      "solution": "A média torna-se $2(8)-3=13$. Os desvios em relação à média dobram, portanto a variância é multiplicada por $4$."
    },
    {
      "q": "Uma aplicação rende $2\\%$ efetivos ao mês, com capitalização composta. Qual é a taxa efetiva equivalente em três meses?",
      "options": [
        "$6\\%$",
        "$8\\%$",
        "$6{,}12\\%$",
        "$6{,}1208\\%$"
      ],
      "answer": 3,
      "solution": "O fator trimestral é $1{,}02^3=1{,}061208$. Subtraindo $1$ e convertendo para porcentagem, obtemos $6{,}1208\\%$."
    },
    {
      "q": "Um título de $5\\,000$ reais é antecipado em três meses com desconto comercial simples de $2\\%$ ao mês. Sem outras tarifas, qual é o valor recebido?",
      "options": [
        "$4\\,700$ reais",
        "$4\\,900$ reais",
        "$4\\,600$ reais",
        "$4\\,717$ reais"
      ],
      "answer": 0,
      "solution": "O desconto comercial simples incide sobre o valor nominal. Ele é $5000\\cdot0{,}02\\cdot3=300$ reais. O valor líquido é $4\\,700$ reais."
    },
    {
      "q": "Qual é a forma algébrica de $\\frac{1+i}{1-i}$?",
      "options": [
        "$i$",
        "$-1$",
        "$-i$",
        "$1$"
      ],
      "answer": 0,
      "solution": "Multiplicando numerador e denominador por $1+i$, obtém-se $(1+i)^2/2=2i/2=i$."
    },
    {
      "q": "Uma empresa modela o custo total por $C(q)=q^2+40q+900$ para $q>0$. Qual quantidade minimiza o custo médio $C(q)/q$?",
      "options": [
        "$90$",
        "$20$",
        "$30$",
        "$40$"
      ],
      "answer": 2,
      "solution": "O custo médio é $q+40+900/q$. Sua derivada $1-900/q^2$ passa de negativa a positiva em $q=30$, ponto de mínimo."
    },
    {
      "q": "Uma população inicia com $100$ indivíduos e apresenta taxa de variação $P'(t)=6t+4$, em indivíduos por dia. Segundo o modelo, qual é a população após quatro dias?",
      "options": [
        "$128$",
        "$164$",
        "$212$",
        "$64$"
      ],
      "answer": 1,
      "solution": "A variação acumulada é $[3t^2+4t]_0^4=64$. Adicionando a população inicial, chegamos a $164$."
    },
    {
      "q": "Ao ensinar números primos, o professor propõe listar os inteiros de $2$ a $100$ e riscar os múltiplos de cada primo maiores que o próprio primo, começando por $2$. A qual método histórico a atividade corresponde?",
      "options": [
        "Método de Newton",
        "Crivo de Eratóstenes",
        "Algoritmo de Euclides",
        "Método da exaustão"
      ],
      "answer": 1,
      "solution": "O crivo elimina os compostos pelos múltiplos dos primos. Para o limite $100$, basta considerar os primos até $\\sqrt{100}=10$."
    },
    {
      "q": "Uma turma usa um programa para simular lançamentos de um dado equilibrado. Após $60$ lançamentos, o número $6$ aparece $14$ vezes. Qual intervenção favorece a compreensão da probabilidade frequentista?",
      "options": [
        "Garantir que os próximos lançamentos compensarão o excesso de ocorrências.",
        "Rejeitar a simulação porque o número $6$ deveria aparecer exatamente dez vezes.",
        "Adotar $14/60$ como probabilidade teórica definitiva do resultado $6$.",
        "Comparar frequências relativas de várias séries e observar sua evolução com o aumento do número de lançamentos."
      ],
      "answer": 3,
      "solution": "A frequência relativa varia entre amostras. Em séries longas de lançamentos independentes, ela tende à probabilidade teórica $1/6$, sem exigir compensação imediata."
    }
  ]
};
