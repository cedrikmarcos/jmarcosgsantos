// Original review for days 1–3. The intro, sections and tip use the current renderer's data shape.
// Reference IDs resolve in bibliografia.json. The reference labels are also in the rendered sections.
window.THEORY_V3_PILOT = {
  1: {
    intro: 'Classificar um número revela que operações e representações fazem sentido. A lógica ajuda a ler as condições do enunciado. A aritmética dos inteiros transforma perguntas sobre agrupamentos, repetições e restos em cálculos verificáveis.',
    tip: 'Antes de calcular, identifique o universo, a operação entre as condições e o tipo de resultado pedido. Um resto comum pede múltiplos do MMC deslocados pelo resto. Uma divisão em grupos de mesmo tamanho costuma pedir divisores comuns.',
    references: ['arithmetic-sbm', 'logic-open', 'reals-open'],
    sections: [
      {
        title: 'Conceitos fundamentais: afirmações e conjuntos',
        text: String.raw`Uma proposição pode ser verdadeira ou falsa. Em $P\land Q$, as duas condições devem valer. Em $P\lor Q$, basta que uma delas valha, inclusive quando valem as duas. A implicação $P\to Q$ falha precisamente quando $P$ vale e $Q$ falha. Assim, para refutar “todo múltiplo de seis é par”, seria preciso exibir um múltiplo de seis que fosse ímpar.
A contrapositiva $\neg Q\to\neg P$ é equivalente à implicação, pois falha no mesmo caso. A recíproca $Q\to P$ precisa de uma verificação própria. O número $8$ é par e já refuta “todo par é múltiplo de seis”.
Quando um conjunto reúne as entradas que satisfazem uma condição, a interseção representa “e”, a união representa “ou” e o complemento representa a negação, dentro do universo declarado. Ao negar “todos têm a propriedade”, procure ao menos um elemento que falhe. Ao negar “existe alguém com a propriedade”, todos os elementos precisam falhar.
Se $A$ contém os múltiplos de $2$ e $B$ os de $3$ em $U=\{1,2,\ldots,12\}$, então $A\cap B=\{6,12\}$. O complemento dessa interseção reúne quem falha em pelo menos uma das duas condições. Esse raciocínio dá a primeira lei abaixo. Para ficar fora da união, é preciso falhar nas duas, o que dá a segunda.
\[\begin{aligned}(A\cap B)^c &= A^c\cup B^c,\\ (A\cup B)^c &= A^c\cap B^c.\end{aligned}\]
Em conjuntos finitos, $|A\cup B|=|A|+|B|-|A\cap B|$, pois os elementos comuns entram duas vezes na soma. O produto cartesiano conta pares ordenados. Cada elemento de $A$ gera $|B|$ pares e, por isso, $|A\times B|=|A|\,|B|$.`
      },
      {
        title: 'Conceitos fundamentais: números e representações',
        text: String.raw`Adotamos $\mathbb N=\{0,1,2,\ldots\}$ e indicamos quando o problema começar em $1$. Os inteiros $\mathbb Z$ incluem números negativos, zero e positivos. Um racional é um número que pode ser escrito como razão de dois inteiros, com denominador diferente de zero. Os irracionais são os reais fora de $\mathbb Q$. Na reta real, os irracionais também ocupam pontos, mesmo quando suas expansões decimais não se repetem.
\[\mathbb N\subsetneq\mathbb Z\subsetneq\mathbb Q\subsetneq\mathbb R.\]
Para um racional em forma irredutível, o decimal termina exatamente quando o denominador é da forma $2^a5^b$, com $a,b\ge 0$. Se o decimal termina, ele tem uma representação com denominador $10^n$ e a redução só pode deixar os fatores $2$ e $5$. Na outra direção, escolha $n\ge\max(a,b)$ para escrever a mesma fração com denominador $10^n$.
Na divisão longa por $q>0$, cada etapa tem apenas $q$ restos possíveis. Se aparece zero, o decimal termina. Se um resto não nulo se repete, os algarismos seguintes voltam a se repetir. Por isso a expansão decimal de todo racional termina ou é periódica.
A soma de um racional com um irracional é irracional. Se a soma fosse racional, subtrair o racional dado provaria que o irracional é racional. Já dois irracionais podem produzir um racional, como $\sqrt{7}\cdot\sqrt{7}=7$.`
      },
      {
        title: 'Resultados: divisão, fatoração e contagem',
        text: String.raw`Dados $a\in\mathbb Z$ e $d\in\mathbb Z$ com $d>0$, há um único quociente inteiro $q$ e um único resto $r$ tais que $a=dq+r$ e $0\le r<d$. Pense no maior múltiplo de $d$ que não supera $a$. A distância desse múltiplo até $a$ é menor que $d$. Isso vale inclusive abaixo de zero. Por exemplo, $-26=7\cdot(-4)+2$.
Um inteiro $d>0$ divide $a$ quando $r=0$. Critérios em base dez vêm da divisão das potências de $10$. Para $3$ ou $9$, cada $10^k$ deixa resto $1$, então basta somar os algarismos. Para $4$, todas as parcelas a partir da centena são múltiplas de $4$, então bastam os dois últimos algarismos.
Um inteiro maior que $1$ é primo quando tem apenas dois divisores positivos. Se um número é composto, algum fator primo é menor ou igual à sua raiz quadrada, pois em qualquer fatoração $n=ab$ com $1<a\le b$ temos $a^2\le n$. Pela fatoração única, se $n=p_1^{e_1}\cdots p_k^{e_k}$, cada divisor positivo escolhe um expoente de $0$ a $e_i$ para cada $p_i$. Assim há $(e_1+1)\cdots(e_k+1)$ divisores.
Para dois inteiros positivos, o MDC toma o menor expoente de cada primo e o MMC toma o maior. Isso funciona porque um divisor comum precisa caber em ambas as fatorações, enquanto um múltiplo comum precisa conter ambas. O produto do MDC pelo MMC devolve o produto dos dois inteiros, pois mínimo mais máximo é a soma dos dois expoentes de cada primo.`
      },
      {
        title: 'Exemplo resolvido: classificar uma dízima',
        text: String.raw`Queremos descobrir a menor família de números que contém $x=0{,}4\overline{18}$. Primeiro desloque o algarismo que antecede o período. Depois desloque mais dois algarismos, para alinhar as caudas infinitas antes da subtração.
\[\begin{aligned}10x &= 4{,}\overline{18},\\1000x &= 418{,}\overline{18},\\990x &= 414,\\x &= \frac{414}{990}=\frac{23}{55}.\end{aligned}\]
O número é racional e está entre zero e um, logo fica fora dos inteiros. A fração irredutível tem denominador $55=5\cdot11$. A presença do primo $11$ confirma que a expansão decimal é periódica sem terminar.
Compare com $\sqrt{18}$. Se fosse racional, seu quadrado teria expoente par para cada primo na fatoração racional, pois elevar ao quadrado dobra todos os expoentes, inclusive os negativos. Mas $18=2\cdot3^2$ tem expoente ímpar para $2$. Assim $\sqrt{18}$ é irracional e se situa entre $4$ e $5$, já que $16<18<25$.`
      },
      {
        title: 'Exemplo resolvido: grupos, coincidências e restos',
        text: String.raw`Queremos dividir $84$ fichas azuis e $126$ verdes em tantos kits iguais quanto possível, usando todas as fichas. A quantidade de kits precisa dividir as duas quantidades. Como $84=2^2\cdot3\cdot7$ e $126=2\cdot3^2\cdot7$, o MDC é $42$. Cada kit recebe duas fichas azuis e três verdes.
Agora procure o menor inteiro maior que $5$ que deixa resto $5$ nas divisões por $12$ e $18$. Subtrair $5$ produz um múltiplo positivo de ambos. O MMC é $36$, portanto o inteiro procurado é $41$. A verificação é $41=12\cdot3+5=18\cdot2+5$.
A divisão com resto também localiza uma etapa em um ciclo. As potências positivas de $2$ deixam os restos $2,4,1$ módulo $7$ e a sequência recomeça porque o último resto é $1$. Como $202=3\cdot67+1$, $2^{202}$ deixa resto $2$. Para expoente positivo divisível por $3$, use a última posição do ciclo, cujo resto é $1$.
Para contar zeros finais de $40!$, cada par formado por um fator $2$ e um fator $5$ gera um fator $10$. Os fatores $2$ sobram. Os oito múltiplos de $5$ dão pelo menos oito fatores $5$, e $25$ dá um a mais. Assim $40!$ termina em nove zeros.`
      },
      {
        title: 'Erros frequentes e síntese',
        text: String.raw`Trocar a implicação pela recíproca ou interpretar “ou” como exclusivo pode alterar o problema. Declare o universo antes de tomar um complemento. Só chame um número decimal de irracional depois de justificar que sua expansão é infinita e não periódica, ou de argumentar por outra propriedade.
Na divisão euclidiana, escreva o intervalo permitido para o resto. Para comparar duas frações multiplicando em cruz, confirme primeiro que ambos os denominadores são positivos. Para agrupar sem sobras, comece pelo MDC. Para exigir coincidência de múltiplos, comece pelo MMC. Para analisar padrões de restos, verifique onde o ciclo começa.
Teste de síntese. Explique por que “ser múltiplo de $24$” implica “ser múltiplo de $8$”, dê um contraexemplo para a recíproca e explique por que $\frac{7}{40}$ tem decimal finito. O fator $3$ em $24=8\cdot3$, o inteiro $16$ e a fatoração $40=2^3\cdot5$ sustentam as três respostas.`
      },
      {
        title: 'Referências para aprofundar',
        text: 'Abramo Hefez, Aritmética (SBM, amostra editorial consultada para identificação e escopo). Oscar Levin, Discrete Mathematics: An Open Introduction (seção sobre lógica). OpenStax, Algebra and Trigonometry 2e (seção sobre números reais).'
      }
    ]
  },
  2: {
    intro: 'Uma função especifica as entradas permitidas, o conjunto de chegada e a regra que relaciona os dois. Entender o papel de cada parte permite decidir se duas funções são iguais e se cada saída tem nenhuma, uma ou várias entradas que a produzem.',
    tip: 'Para provar a imagem, mostre as duas inclusões. Primeiro limite as saídas possíveis. Depois, para um valor qualquer no conjunto previsto, exiba uma entrada admissível que realmente o produz.',
    references: ['functions-obmep', 'bijective-obmep', 'functions-open', 'calculus-sbm'],
    sections: [
      {
        title: 'Conceitos fundamentais: regra, domínio e imagem',
        text: String.raw`Em $f\colon A\to B$, cada elemento de $A$ tem exatamente uma imagem em $B$. O domínio é $A$, o contradomínio é $B$ e a imagem reúne os valores que alguma entrada efetivamente produz. Se $f(2)=5$, a imagem da entrada $2$ é $5$, e $2$ é uma pré-imagem de $5$.
\[\operatorname{Im}(f)=\bigl\{y\in B\mid \text{existe }x\in A\text{ tal que }f(x)=y\bigr\}.\]
Em um diagrama de setas, confira se toda entrada tem exatamente uma seta saindo. Em um gráfico, cada reta vertical sobre uma entrada permitida intercepta o gráfico exatamente uma vez. Projete os pontos do gráfico no eixo horizontal para ver as entradas e no vertical para ver os valores atingidos.
Pela convenção adotada aqui, duas funções são iguais quando têm domínio e contradomínio iguais e coincidem em cada entrada. Uma igualdade de fórmulas em entradas comuns pode ocultar diferenças. Por exemplo, $\frac{x^2-25}{x-5}=x+5$ para $x\ne5$. A primeira expressão tem um ponto ausente na reta, em $(5,10)$, quando se usa seu domínio natural. Para obter a mesma função a partir da segunda expressão, restrinja seu domínio e use o mesmo contradomínio.`
      },
      {
        title: 'Propriedades: quantas pré-imagens existem?',
        text: String.raw`A injeção exige que cada valor no contradomínio tenha no máximo uma pré-imagem. Prove que $f(u)=f(v)$ implica $u=v$, ou refute a injeção com duas entradas diferentes de mesma saída. No gráfico, uma reta horizontal toca uma função injetiva no máximo uma vez.
A sobrejeção exige que cada valor do contradomínio tenha pelo menos uma pré-imagem. Para prová-la, escolha um $y$ qualquer no contradomínio, resolva $f(x)=y$ e comprove que ao menos uma solução está no domínio. Para refutá-la, encontre um alvo permitido no contradomínio que o gráfico jamais atinge.
Na bijeção, cada elemento do contradomínio tem exatamente uma pré-imagem, reunindo injeção e sobrejeção. Para visualizar as três condições em um domínio finito, leia as linhas da tabela como setas. O contradomínio é $\{0,1,2,3\}$.
\[\begin{array}{c|ccc}x & -1 & 0 & 1\\ \hline f(x)& 1 & 0 & 1\end{array}\]
O valor $1$ tem duas pré-imagens, $0$ tem uma e os valores $2$ e $3$ têm nenhuma. A imagem é $\{0,1\}$. Restringir o contradomínio a essa imagem produz uma sobrejeção. Se também retirarmos a entrada $-1$, cada valor passa a ter exatamente uma pré-imagem.`
      },
      {
        title: 'Exemplo resolvido: qual é o domínio máximo?',
        text: String.raw`Encontre o domínio real máximo de $h(x)=\frac{\sqrt{5-x}}{\sqrt{x+3}}$. A raiz do numerador existe para $5-x\ge0$. A raiz do denominador precisa existir e ser não nula, portanto $x+3>0$. Reúna as condições por interseção.
\[\begin{aligned}5-x&\ge0 &&\Longleftrightarrow x\le 5,\\ x+3&>0 &&\Longleftrightarrow x>-3,\\ \operatorname{Dom}(h)&=(-3,5].\end{aligned}\]
Na reta, $-3$ é um extremo aberto e $5$ é fechado. Em $x=5$, o numerador vale zero e o denominador é positivo, então $h(5)=0$. Em $x=-3$, a divisão teria denominador zero.`
      },
      {
        title: 'Exemplo resolvido: imagem sem lacunas',
        text: String.raw`Determine a imagem de $f\colon [1,+\infty)\to\mathbb R$ dada por $f(x)=2+\frac{6}{x+1}$. Como $x+1\ge2$, o termo fracionário é positivo e vale no máximo $3$. Portanto toda saída satisfaz $2<f(x)\le5$. Isso ainda deixa a possibilidade de algum valor intermediário faltar.
Escolha agora qualquer $y\in(2,5]$. Resolva a equação para localizar uma pré-imagem.
\[\begin{aligned}y-2&=\frac{6}{x+1},\\ x&=\frac{6}{y-2}-1.\end{aligned}\]
Como $0<y-2\le3$, a fração é pelo menos $2$ e o $x$ encontrado é pelo menos $1$. Substituir esse $x$ em $f$ produz $y$. As duas inclusões dão a imagem $(2,5]$. A saída $5$ ocorre em $x=1$. A saída $2$ exigiria que a parcela positiva fosse zero.`
      },
      {
        title: 'Exemplo resolvido: fazer uma parábola bijetiva',
        text: String.raw`Considere $f\colon \mathbb R\to\mathbb R$ com $f(x)=(x-3)^2+2$. As entradas $2$ e $4$ dão saída $3$, portanto a injeção falha. Como todo quadrado é não negativo, a saída $1$ é impossível e a sobrejeção também falha.
No ramo direito, $x\ge3$. Para cada $y\ge2$, a equação $f(x)=y$ fornece exatamente uma solução nesse ramo, $x=3+\sqrt{y-2}$. A outra raiz satisfaz $x<3$ quando $y>2$, e ambas coincidem quando $y=2$. Logo a restrição de partida a $[3,+\infty)$ e a escolha de $[2,+\infty)$ como chegada tornam a função bijetiva.
No gráfico, o vértice $(3,2)$ pertence aos dois ramos. Cortar o ramo esquerdo elimina uma das duas interseções em cada altura superior a $2$. Escolher o contradomínio a partir dessa altura garante que nenhuma reta horizontal relevante fique sem interseção.`
      },
      {
        title: 'Erros frequentes e síntese',
        text: String.raw`A fórmula pode ser válida em um conjunto maior que o domínio especificado. Uma igualdade após cancelar fatores vale apenas nas entradas originais em que o denominador era não nulo. Uma reta horizontal que não toca o gráfico importa para a sobrejeção apenas quando sua altura pertence ao contradomínio.
Para analisar uma função, escreva os três componentes. Marque entradas proibidas, verifique quais saídas aparecem e conte quantas vezes cada alvo pode ser atingido. Em domínios finitos, se há mais entradas que saídas possíveis, alguma saída precisa repetir. Para uma função de um conjunto de $m$ elementos para um de $n$ elementos, com $m,n>0$, há $n^m$ escolhas de regra, pois cada entrada admite qualquer um dos $n$ alvos. Se $m\le n$, as injeções têm $n(n-1)\cdots(n-m+1)$ escolhas, pois o alvo usado sai das opções da próxima entrada.
Teste de síntese. Classifique $g\colon\mathbb Z\to\mathbb Z$, $g(n)=3n+1$. Igualar saídas força entradas iguais. O alvo $0$ exigiria $n=-\frac{1}{3}$, fora do domínio. Logo $g$ é injetiva e falha em ser sobrejetiva.`
      },
      {
        title: 'Referências para aprofundar',
        text: 'IMPA/Portal da OBMEP, Funções — Noções Básicas e Introdução ao Cálculo — Funções — Parte 2. OpenStax, Algebra and Trigonometry 2e (síntese do capítulo sobre funções). Antonio Caminha Muniz Neto, Fundamentos de Cálculo (SBM, amostra editorial consultada para o sumário de funções).'
      }
    ]
  },
  3: {
    intro: 'Compor funções significa usar a saída de uma como a entrada da próxima. Inverter exige recuperar a entrada a partir da saída. Paridade, monotonia, zeros e sinais permitem descrever como a regra se comporta em conjuntos de entradas.',
    tip: 'Em composição, comece pela função interna. Em inversão, declare domínio e destino da inversa. Em inequações, marque primeiro as entradas onde a regra é indefinida e confira separadamente quais zeros entram na resposta.',
    references: ['bijective-obmep', 'functions-open', 'inverse-open', 'calculus-sbm'],
    sections: [
      {
        title: 'Exemplo resolvido: ordem e domínio da composição',
        text: String.raw`A composta $f\circ g$ usa primeiro $g$ e depois $f$. Uma entrada $x$ precisa pertencer ao domínio de $g$ e o valor intermediário $g(x)$ precisa pertencer ao domínio de $f$. Em particular, se todas as saídas de $g$ pertencem ao domínio de $f$, a composição pode ser aplicada em todo o domínio de $g$.
\[\begin{aligned}(f\circ g)(x)&=f\bigl(g(x)\bigr),\\ \operatorname{Dom}(f\circ g)&=\bigl\{x\in\operatorname{Dom}(g)\mid g(x)\in\operatorname{Dom}(f)\bigr\}.\end{aligned}\]
Tome $f(t)=\sqrt{t-2}$ e $g(x)=x^2-2$. Para calcular $(f\circ g)(x)$, a saída de $g$ precisa ser pelo menos $2$. Isso dá $x^2\ge4$, ou seja, $x\le-2$ ou $x\ge2$. Para calcular $(g\circ f)(x)$, basta $x\ge2$ porque $g$ aceita todo real. A regra nesse segundo domínio simplifica para $x-4$. O cancelamento da raiz pela potência preserva a restrição $x\ge2$.
Em $x=-3$, a primeira composição vale $\sqrt5$ e a segunda sequer está definida. Em $x=3$, ambas estão definidas e dão $\sqrt5$ e $-1$, respectivamente. Assim a ordem pode alterar tanto as entradas permitidas como as saídas.`
      },
      {
        title: 'Exemplo resolvido: cálculo e verificação da inversa',
        text: String.raw`Se $f\colon A\to B$ é bijetiva, cada $y\in B$ provém de um único $x\in A$. Defina $f^{-1}(y)$ como esse $x$. A inversa tem domínio $B$ e contradomínio $A$. Uma função que só é injetiva pode ser invertida após tomar a própria imagem como contradomínio. A notação $f^{-1}$ designa essa regra de retorno. O recíproco $\frac{1}{f(x)}$ calcula o inverso multiplicativo da saída quando ela é diferente de zero.
Seja $f\colon [1,+\infty)\to[4,+\infty)$, $f(x)=(x-1)^2+4$. Como o ramo é crescente e para cada $y\ge4$ a resolução dá uma única entrada admissível, obtemos a inversa.
\[\begin{aligned}y-4&=(x-1)^2,\\ x-1&=\sqrt{y-4} &&(x\ge1),\\ f^{-1}(y)&=1+\sqrt{y-4} &&(y\ge4).\end{aligned}\]
Confira as duas direções. Substituir $1+\sqrt{y-4}$ em $f$ devolve $y$. Aplicar a inversa a $f(x)$ devolve $1+\sqrt{(x-1)^2}=1+|x-1|=x$ porque $x\ge1$. A relação geométrica também ajuda. Cada ponto $(x,y)$ de $f$ produz $(y,x)$ na inversa, uma reflexão na reta $y=x$.
Ao inverter uma sequência de bijeções, desfaça a última antes da primeira. Se $g$ soma $4$ e $f$ triplica, $(f\circ g)(x)=3(x+4)$. Para recuperar $x$, divida por $3$ e depois subtraia $4$.`
      },
      {
        title: 'Paridade e monotonia',
        text: String.raw`A paridade exige domínio simétrico em relação a zero. A função é par quando $f(-x)=f(x)$ em todo o domínio, o que dá simetria em relação ao eixo vertical. É ímpar quando $f(-x)=-f(x)$, o que dá simetria por meia-volta em torno da origem. Se uma função ímpar é definida em zero, $f(0)=0$ decorre de $f(0)=-f(0)$. A função identicamente nula, em domínio simétrico, satisfaz as duas identidades.
Dado $u<v$ num intervalo, a função é estritamente crescente se $f(u)<f(v)$ e estritamente decrescente se $f(u)>f(v)$. Se as desigualdades permitem igualdade, usamos os termos não decrescente e não crescente. Uma função estritamente monótona é injetiva nesse intervalo porque entradas diferentes geram saídas ordenadas e diferentes.
Em $p(x)=(x-2)^2+1$, à esquerda de $2$ avançar aumenta $x$ e reduz a distância até $2$, então o quadrado diminui. À direita de $2$, aumentar $x$ aumenta a distância e o quadrado cresce. Logo a função é estritamente decrescente em $(-\infty,2]$ e estritamente crescente em $[2,+\infty)$. A mudança de sentido no vértice explica por que os dois ramos juntos repetem saídas.
Para comparar paridade, substitua $-x$ simbolicamente. Em $k(x)=x^3-4x$, ambos os termos mudam de sinal, então $k$ é ímpar. Para refutar uma paridade, basta um contraexemplo, mas testar alguns pares de pontos por si só não estabelece a identidade em todo o domínio.`
      },
      {
        title: 'Exemplo resolvido: zeros, pontos proibidos e sinal',
        text: String.raw`Resolva $r(x)\ge0$ para a função abaixo. O denominador exclui $x=-1$. Entre as entradas permitidas, o numerador zera em $-2$ e $3$.
\[r(x)=\frac{(x+2)(x-3)^2}{x+1}.\]
Nos intervalos determinados por $-2$, $-1$ e $3$, o quadrado tem sinal positivo. Os demais sinais podem ser lidos diretamente pela posição de $x$ em relação a $-2$ e $-1$.
\[\begin{array}{c|cccc}x & (-\infty,-2)&(-2,-1)&(-1,3)&(3,+\infty)\\ \hline x+2 & - & + & + & +\\ x+1 & - & - & + & +\\ r(x) & + & - & + & +\end{array}\]
O zero $-2$ entra na resposta e encerra o primeiro intervalo. O zero $3$ também entra e reúne os dois intervalos à direita de $-1$. O ponto $-1$ permanece excluído. A solução é $(-\infty,-2]\cup(-1,+\infty)$.
Para um polinômio ou uma função racional, antes de atravessar uma raiz ou uma exclusão, examine a multiplicidade dos fatores. Em $3$, o fator quadrático volta a ser positivo dos dois lados, enquanto a função se anula no próprio ponto. Se houvesse desigualdade estrita, esse zero ficaria de fora apesar da ausência de mudança de sinal.`
      },
      {
        title: 'Erros frequentes e síntese',
        text: String.raw`Escrever apenas a fórmula simplificada da composição pode apagar restrições. Isolar uma incógnita por extração de raiz pode trazer dois ramos. Escolha o ramo pela entrada permitida na função original. Um teste de paridade exige domínio simétrico desde o início. Em uma inequação, valide cada ponto de fronteira na expressão original.
Quando uma questão impõe duas inequações, tome a interseção dos conjuntos solução. Dividir por um número negativo inverte a desigualdade. Dividir por expressão de sinal desconhecido requer separar casos, ou reescrever como quociente e estudar o sinal.
Teste de síntese. Mostre por que $\sqrt{x^2}=|x|$ para todo real e diga em que entradas $\sqrt{x^2}=x$. A raiz quadrada é a solução não negativa de $u^2=x^2$. Ela coincide com $x$ precisamente em $[0,+\infty)$, condição que também explica a escolha de ramo no cálculo da inversa.`
      },
      {
        title: 'Referências para aprofundar',
        text: 'IMPA/Portal da OBMEP, Introdução ao Cálculo — Funções — Parte 2. OpenStax, Algebra and Trigonometry 2e (síntese de funções e seção sobre inversas). Antonio Caminha Muniz Neto, Fundamentos de Cálculo (SBM, amostra editorial consultada para o sumário de monotonicidade, composição e inversão).'
      }
    ]
  }
};
