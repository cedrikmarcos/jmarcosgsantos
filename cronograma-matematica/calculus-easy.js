// Questões autorais de prática introdutória para os dias 25 e 26.
window.CALCULUS_EASY = {
  "25": [
    {
      "id": "calc-easy-25-01",
      "q": "Qual é o valor de $\\displaystyle\\lim_{x\\to2}(x^2+2x)$?",
      "options": [
        "$4$",
        "$6$",
        "$8$",
        "$10$"
      ],
      "answer": 2,
      "solution": "O polinômio é contínuo em $x=2$, então podemos substituir $x$ por $2$ na expressão. Assim, $2^2+2\\cdot2=4+4=8$.",
      "origin": "practice"
    },
    {
      "id": "calc-easy-25-02",
      "q": "Calcule $\\displaystyle\\lim_{x\\to3}\\frac{x^2-9}{x-3}$.",
      "options": [
        "$6$",
        "$3$",
        "$0$",
        "O limite não existe."
      ],
      "answer": 0,
      "solution": "Substituir $x=3$ gera a forma indeterminada $\\frac{0}{0}$. Fatore o numerador como $(x-3)(x+3)$. Para $x\\ne3$, o quociente vale $x+3$. Quando $x$ tende a $3$, essa expressão tende a $6$.",
      "origin": "practice"
    },
    {
      "id": "calc-easy-25-03",
      "q": "Calcule $\\displaystyle\\lim_{x\\to1}\\frac{\\sqrt{x+3}-2}{x-1}$.",
      "options": [
        "$\\frac12$",
        "$0$",
        "$4$",
        "$\\frac14$"
      ],
      "answer": 3,
      "solution": "Multiplique o numerador e o denominador pelo conjugado $\\sqrt{x+3}+2$. O novo numerador é $(x+3)-4=x-1$. Para $x\\ne1$, cancele esse fator e obtenha $\\frac{1}{\\sqrt{x+3}+2}$. Esta expressão é contínua em $1$, onde vale $\\frac14$.",
      "origin": "practice"
    },
    {
      "id": "calc-easy-25-04",
      "q": "Se $f(x)=1$ para $x<2$ e $f(x)=4$ para $x\\ge2$, qual é o limite de $f(x)$ quando $x$ tende a $2$?",
      "options": [
        "$1$",
        "O limite não existe.",
        "$4$",
        "$\\frac52$"
      ],
      "answer": 1,
      "solution": "À esquerda de $2$, todos os valores de $f$ são iguais a $1$, então $\\displaystyle\\lim_{x\\to2^-}f(x)=1$. À direita, todos são iguais a $4$, então $\\displaystyle\\lim_{x\\to2^+}f(x)=4$. Como os limites laterais são diferentes, o limite bilateral não existe.",
      "origin": "practice"
    },
    {
      "id": "calc-easy-25-05",
      "q": "Considere $f(x)=x^2+1$ para $x<1$ e $f(x)=kx+3$ para $x\\ge1$. Para que valor de $k$ essa função é contínua em $x=1$?",
      "options": [
        "$1$",
        "$0$",
        "$-1$",
        "$-3$"
      ],
      "answer": 2,
      "solution": "O limite pela esquerda é $1^2+1=2$. Pela direita, o limite vale $k+3$, que é também o valor de $f(1)$. Para haver continuidade, precisamos de $k+3=2$. Logo, $k=-1$.",
      "origin": "practice"
    },
    {
      "id": "calc-easy-25-06",
      "q": "Qual é a derivada de $f(x)=3x^2-4x+5$?",
      "options": [
        "$6x-4$",
        "$6x-4+5$",
        "$3x-4$",
        "$6x$"
      ],
      "answer": 0,
      "solution": "Derive termo a termo. A regra da potência dá $(3x^2)'=6x$. A derivada de $-4x$ é $-4$, e a derivada da constante $5$ é zero. Portanto, $f'(x)=6x-4$.",
      "origin": "practice"
    },
    {
      "id": "calc-easy-25-07",
      "q": "Se $g(x)=(2x+1)^3$, qual é a expressão de $g'(x)$?",
      "options": [
        "$3(2x+1)^2$",
        "$6(2x+1)^3$",
        "$2(2x+1)^2$",
        "$6(2x+1)^2$"
      ],
      "answer": 3,
      "solution": "Pela regra da cadeia, escreva $u=2x+1$. A derivada de $u^3$ em relação a $u$ é $3u^2$, e a derivada de $u$ em relação a $x$ é $2$. Multiplique os fatores e substitua $u$ para obter $g'(x)=6(2x+1)^2$.",
      "origin": "practice"
    },
    {
      "id": "calc-easy-25-08",
      "q": "Qual é a equação da reta tangente ao gráfico de $f(x)=x^2$ no ponto de abscissa $1$?",
      "options": [
        "$y=x$",
        "$y=2x-1$",
        "$y=2x+1$",
        "$y=x+1$"
      ],
      "answer": 1,
      "solution": "O gráfico passa por $(1,f(1))=(1,1)$. A derivada $f'(x)=2x$ dá a inclinação da tangente, que em $x=1$ vale $2$. Use a forma ponto-inclinação, $y-1=2(x-1)$. Simplificando, $y=2x-1$.",
      "origin": "practice"
    },
    {
      "id": "calc-easy-25-09",
      "q": "Em qual valor de $x$ a função $f(x)=x^2-6x+11$ atinge o mínimo em $\\mathbb R$?",
      "options": [
        "$3$",
        "$2$",
        "$6$",
        "$-3$"
      ],
      "answer": 0,
      "solution": "A derivada é $f'(x)=2x-6$. Ela se anula em $x=3$, é negativa para $x<3$ e é positiva para $x>3$. A função decresce até $3$ e cresce a partir daí. Portanto, o mínimo ocorre em $x=3$ e vale $f(3)=2$.",
      "origin": "practice"
    },
    {
      "id": "calc-easy-25-10",
      "q": "A posição de um móvel é $s(t)=2t^2+3t$ metros, com $t$ em segundos. Qual é a velocidade instantânea em $t=2$ segundos?",
      "options": [
        "$7\\,\\mathrm{m\\,s^{-1}}$",
        "$14\\,\\mathrm{m\\,s^{-1}}$",
        "$8\\,\\mathrm{m\\,s^{-1}}$",
        "$11\\,\\mathrm{m\\,s^{-1}}$"
      ],
      "answer": 3,
      "solution": "A velocidade instantânea é a derivada da posição em relação ao tempo. Temos $v(t)=s'(t)=4t+3$. Em $t=2$, a velocidade é $4\\cdot2+3=11$ metros por segundo. Dividir a posição pelo tempo daria a velocidade média desde $t=0$ neste exemplo.",
      "origin": "practice"
    }
  ],
  "26": [
    {
      "id": "calc-easy-26-01",
      "q": "Qual expressão representa todas as primitivas de $f(x)=6x^2$, com $C$ constante real?",
      "options": [
        "$6x^3+C$",
        "$2x^3+C$",
        "$3x^2+C$",
        "$12x+C$"
      ],
      "answer": 1,
      "solution": "Para obter uma primitiva de $x^2$, aumente o expoente para $3$ e divida pelo novo expoente. Então, $6\\cdot\\frac{x^3}{3}=2x^3$. A derivada de $2x^3+C$ é $6x^2$ para qualquer constante real $C$.",
      "origin": "practice"
    },
    {
      "id": "calc-easy-26-02",
      "q": "Uma função $F$ satisfaz $F'(x)=4x-1$ e $F(0)=3$. Qual é a expressão de $F(x)$?",
      "options": [
        "$2x^2-x$",
        "$4x^2-x+3$",
        "$2x^2+x+3$",
        "$2x^2-x+3$"
      ],
      "answer": 3,
      "solution": "Integrando a derivada termo a termo, obtemos $F(x)=2x^2-x+C$. A primeira parcela deriva em $4x$ e a segunda em $-1$. Como $F(0)=C=3$, a função é $F(x)=2x^2-x+3$.",
      "origin": "practice"
    },
    {
      "id": "calc-easy-26-03",
      "q": "Qual é a integral indefinida de $e^x+4$, com $C$ constante real?",
      "options": [
        "$e^x+4x+C$",
        "$e^x+4+C$",
        "$xe^x+4x+C$",
        "$e^x+2x^2+C$"
      ],
      "answer": 0,
      "solution": "Como a derivada de $e^x$ é $e^x$, a própria exponencial é uma primitiva dessa parcela. Uma primitiva de $4$ é $4x$. Somando e acrescentando uma constante arbitrária, obtemos $e^x+4x+C$.",
      "origin": "practice"
    },
    {
      "id": "calc-easy-26-04",
      "q": "Calcule $\\displaystyle\\int_0^3(2x+1)\\,\\mathrm{d}x$.",
      "options": [
        "$9$",
        "$6$",
        "$12$",
        "$15$"
      ],
      "answer": 2,
      "solution": "Uma primitiva de $2x+1$ é $F(x)=x^2+x$. Pelo Teorema Fundamental do Cálculo, a integral vale $F(3)-F(0)$. Logo, o resultado é $(9+3)-(0+0)=12$.",
      "origin": "practice"
    },
    {
      "id": "calc-easy-26-05",
      "q": "Calcule $\\displaystyle\\int_{-2}^{2}x\\,\\mathrm{d}x$.",
      "options": [
        "$2$",
        "$0$",
        "$4$",
        "$-2$"
      ],
      "answer": 1,
      "solution": "Uma primitiva de $x$ é $F(x)=\\frac{x^2}{2}$. Assim, $F(2)-F(-2)=2-2=0$. No gráfico, a contribuição negativa para $x<0$ cancela a contribuição positiva para $x>0$.",
      "origin": "practice"
    },
    {
      "id": "calc-easy-26-06",
      "q": "Qual é a área da região entre a reta $y=2x$ e o eixo horizontal, de $x=0$ até $x=3$?",
      "options": [
        "$3$ unidades de área",
        "$6$ unidades de área",
        "$9$ unidades de área",
        "$18$ unidades de área"
      ],
      "answer": 2,
      "solution": "Como $2x\\ge0$ no intervalo, a área é $\\displaystyle\\int_0^3 2x\\,\\mathrm{d}x=3^2-0^2=9$ unidades de área. O desenho confirma o cálculo. A região forma um triângulo de base $3$ e altura $6$, com área $\\frac{3\\cdot6}{2}=9$.",
      "origin": "practice"
    },
    {
      "id": "calc-easy-26-07",
      "q": "Calcule $\\displaystyle\\int_0^1 2x(1+x^2)^2\\,\\mathrm{d}x$.",
      "options": [
        "$7$",
        "$\\frac13$",
        "$\\frac83$",
        "$\\frac73$"
      ],
      "answer": 3,
      "solution": "Tome $u=1+x^2$, de modo que $\\mathrm{d}u=2x\\,\\mathrm{d}x$. Quando $x$ vai de $0$ a $1$, $u$ vai de $1$ a $2$. A integral vira $\\displaystyle\\int_1^2 u^2\\,\\mathrm{d}u$. Usando a primitiva $\\frac{u^3}{3}$, obtemos $\\frac83-\\frac13=\\frac73$.",
      "origin": "practice"
    },
    {
      "id": "calc-easy-26-08",
      "q": "Qual é a área entre os gráficos de $y=x$ e $y=x^2$ no intervalo $[0,1]$?",
      "options": [
        "$\\frac16$",
        "$\\frac13$",
        "$\\frac12$",
        "$\\frac56$"
      ],
      "answer": 0,
      "solution": "Em $[0,1]$, vale $x^2\\le x$. A altura de uma faixa vertical da região é, então, $x-x^2$. Integre essa diferença: $\\displaystyle\\int_0^1(x-x^2)\\,\\mathrm{d}x=\\frac12-\\frac13=\\frac16$ unidade de área.",
      "origin": "practice"
    },
    {
      "id": "calc-easy-26-09",
      "q": "Um reservatório tem $10$ litros no início. Durante os quatro primeiros minutos, recebe água à taxa de $r(t)=3+2t$ litros por minuto e não perde água. Qual é o volume ao final do quarto minuto?",
      "options": [
        "$28$ litros",
        "$38$ litros",
        "$54$ litros",
        "$44$ litros"
      ],
      "answer": 1,
      "solution": "O volume recebido é a integral da taxa entre $0$ e $4$. Uma primitiva de $3+2t$ é $3t+t^2$. A diferença dos valores nos extremos é $3\\cdot4+4^2=28$ litros. Somando aos $10$ litros iniciais, o volume final é $38$ litros.",
      "origin": "practice"
    },
    {
      "id": "calc-easy-26-10",
      "q": "Se $G(x)=\\displaystyle\\int_0^x(3+t^2)\\,\\mathrm{d}t$, qual é o valor de $G'(2)$?",
      "options": [
        "$4$",
        "$5$",
        "$7$",
        "$\\frac{26}{3}$"
      ],
      "answer": 2,
      "solution": "O integrando $3+t^2$ é contínuo. Pelo Teorema Fundamental do Cálculo, derivar em relação ao limite superior $x$ dá $G'(x)=3+x^2$. Logo, $G'(2)=3+4=7$.",
      "origin": "practice"
    }
  ]
};
