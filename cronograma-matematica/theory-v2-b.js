window.THEORY_V2_B = {
  "16": {
    intro: "Em uma contagem, descreva primeiro o que torna dois resultados diferentes. Uma comissão é um grupo. Já um número, uma senha ou uma lista de cargos tem posições que podem distinguir os resultados.",
    tip: "Em números com limite superior, compare os algarismos da esquerda para a direita. Na primeira posição diferente, o menor algarismo decide. Se a paridade também for exigida, reserve a unidade ou organize casos que já deixem a unidade disponível.",
    sections: [
      {
        title: "Escolhas sucessivas e casos disjuntos",
        text: String.raw`Quando a escolha é feita em etapas, multiplique o número de opções disponíveis em cada etapa. Com quatro trajetos de ida e três de volta, cada ida pode ser combinada com cada volta e há $4\cdot3=12$ pares. Se o enunciado permitir apenas ida ou apenas volta, são $4+3=7$ escolhas, porque as duas alternativas não se sobrepõem.
Se o número de continuações variar, separe em casos. Uma placa começa com A e termina em um dos quatro dígitos permitidos para A, ou começa com B e termina em um dos seis permitidos para B. São $1\cdot4+1\cdot6=10$ placas. Multiplicar $2$ por alguma contagem de dígitos exigiria a mesma quantidade de continuações para ambas as letras.`
      },
      {
        title: "Algarismos distintos sob um limite",
        text: String.raw`Quantos números de três algarismos distintos, feitos com $0,1,2,3,4$, são menores que $320$? A centena precisa ser diferente de zero. Com centena $1$ ou $2$, toda continuação fica abaixo do limite. Retirada a centena, sobram quatro opções para a dezena e três para a unidade, o que dá $2\cdot4\cdot3=24$.
Com centena $3$, a dezena pode ser $0$ ou $1$. Em ambos os casos, sobram três unidades, dando $2\cdot3=6$. Se a dezena for $2$, a unidade teria de ser menor que zero. Logo o total é $24+6=30$. O zero só é impedido na primeira posição. Em uma senha, confira se a primeira posição pode ser zero.`
      },
      {
        title: "Complemento e ordens possíveis",
        text: String.raw`Para contar os resultados que têm pelo menos um elemento com certa propriedade, subtraia os que não têm nenhum. Em uma senha de quatro posições, com sete símbolos disponíveis e repetição permitida, há $7^4$ sequências. Se um símbolo específico nunca aparece, restam $6^4$. Portanto, $7^4-6^4=1105$ senhas têm o símbolo pelo menos uma vez. Uma soma por posição contaria mais de uma vez as senhas em que ele aparece repetidamente.
Se duas condições forem mutuamente exclusivas, a soma direta funciona. Por exemplo, uma senha com exatamente um desses símbolos em quatro posições tem $4\cdot6^3$ possibilidades. O fator $4$ escolhe a posição única em que ele aparece.`
      },
      {
        title: "Cargos, comissões e restrições de composição",
        text: String.raw`O fatorial $n!=n(n-1)\cdots1$ conta ordens de todos os $n$ elementos distintos, com $0!=1$. Para preencher $k$ cargos distintos com $n$ pessoas, o arranjo é $\displaystyle A_{n,k}=\frac{n!}{(n-k)!}$. Em uma comissão sem cargos, cada grupo apareceria em $k!$ ordens, então dividimos por esse fator e obtemos $\displaystyle\binom nk=\frac{n!}{k!(n-k)!}$.
Uma comissão de três pessoas deve ter ao menos uma representante do turno da manhã. Há quatro candidatas de manhã e cinco à tarde. Do total $\binom93=84$, exclua as $\binom53=10$ com todas as pessoas à tarde. Restam $74$. Também se pode separar por quantidade de pessoas da manhã. Os casos dão $\binom41\binom52=40$, $\binom42\binom51=30$ e $\binom43=4$.`
      },
      {
        title: "Filas, blocos e permutações",
        text: String.raw`Se quatro livros de uma coleção precisam ficar juntos entre sete livros distintos, compacte a coleção em um bloco. São quatro objetos para alinhar, incluindo o bloco. Cada ordem admite $4!$ arranjos internos e produz $4!\cdot4!=576$ filas. Para seis pessoas distintas à mesa circular, fixar uma como referência elimina apenas a duplicação por rotação. Restam $5!=120$ posições quando as reflexões são consideradas distintas.
Na palavra ARARA, trocar os três A entre si ou os dois R entre si não muda a escrita. Cada ordem visível é contada $3!\cdot2!$ vezes ao distinguir provisoriamente as letras. O total é $\displaystyle\frac{5!}{3!\,2!}=10$.`
      },
      {
        title: "Caminhos mínimos e distribuição de unidades",
        text: String.raw`Para ir seis quarteirões a leste e dois ao norte em um percurso mínimo sem obstáculos, todo caminho tem oito passos. Escolher as duas posições ocupadas pelos passos ao norte determina as seis restantes. Há $\binom82=28$ trajetos.
Para distribuir nove fichas iguais entre três caixas identificadas, todas com pelo menos uma ficha, reserve uma ficha para cada caixa. Entre as seis restantes, cada distribuição corresponde a uma fila de seis marcas e dois separadores. Separadores juntos indicam que uma caixa não recebeu fichas adicionais. Escolher suas duas posições dá $\binom82=28$. Se as caixas não fossem identificadas, várias dessas distribuições passariam a representar o mesmo resultado.`
      }
    ]
  },
  "17": {
    intro: "Para extrair um coeficiente, descubra quais escolhas dentro do produto geram a potência pedida. Para operar com números complexos, use a relação entre a unidade imaginária e as potências de expoente inteiro.",
    tip: "O primeiro termo do binômio corresponde a $k=0$. Ponha a parcela negativa entre parênteses antes de elevar. Na forma polar, determine o quadrante pelas partes real e imaginária.",
    sections: [
      {
        title: "Por que aparecem os coeficientes binomiais",
        text: String.raw`Em $(a+b)^n$ há $n$ fatores iguais. De cada fator sai um $a$ ou um $b$. Escolher $b$ em $k$ fatores gera $a^{n-k}b^k$. Como podemos escolher as posições de $\binom nk$ maneiras, o termo de posição $k+1$ é $\displaystyle T_{k+1}=\binom nk a^{n-k}b^k$.
No desenvolvimento de $(2x-1)^5$, o termo com $x^3$ precisa de três fatores $2x$ e dois fatores $-1$. Logo, é $\binom52(2x)^3(-1)^2=10\cdot8x^3=80x^3$. O coeficiente pedido é $80$. Se fossem três fatores $-1$, o sinal seria negativo.`
      },
      {
        title: "Termo independente e expoentes negativos",
        text: String.raw`Um termo independente de $x$ tem expoente total zero. Em $\displaystyle\left(x^2+\frac{2}{x}\right)^6$, com $x\ne0$, o termo que usa a segunda parcela $k$ vezes é $\binom6k2^kx^{12-3k}$. O expoente vem de $2(6-k)-k$.
Ao impor $12-3k=0$, obtemos $k=4$. Como $4$ é um índice permitido, o termo procurado é $\binom64\cdot2^4=15\cdot16=240$. Se a equação exigisse índice fracionário ou fora de $0$ a $6$, não haveria termo independente nesse desenvolvimento.`
      },
      {
        title: "Somas de coeficientes e posição do máximo",
        text: String.raw`Em qualquer polinômio $P$, substituir $x$ por $1$ faz cada potência valer $1$. Assim, $P(1)$ é a soma dos coeficientes. Para $P(x)=(3x-2)^4$, a soma é $(3-2)^4=1$. Em $P(-1)$, os termos de expoente ímpar mudam de sinal. A média de $P(1)$ e $P(-1)$ recupera a soma dos coeficientes de expoente par.
No caso de $(1+x)^n$, a razão de um coeficiente para o anterior, a partir de $\binom nk$, é $\displaystyle\frac{\binom n{k+1}}{\binom nk}=\frac{n-k}{k+1}$. Enquanto essa razão é maior que $1$, os valores crescem. Há um máximo central para $n$ par e dois iguais para $n$ ímpar. Para parcelas com outros fatores, as potências de seus coeficientes também precisam entrar na comparação.`
      },
      {
        title: "Unidade imaginária, produtos e potências",
        text: String.raw`Em $z=a+bi$, a parte real é $a$ e a imaginária é $b$. Como $i^2=-1$, as potências de $i$ começando em $i^0$ seguem $1,i,-1,-i$ e se repetem a cada quatro expoentes. Como $74=4\cdot18+2$, temos $i^{74}=-1$.
Para potências de um binômio complexo, use distributiva ou agrupamentos. Por exemplo, $(2+i)^2=4+4i+i^2=3+4i$. Logo, $(2+i)^4=(3+4i)^2=9+24i-16=-7+24i$. Trocar $i^2$ por $1$ alteraria a parte real. No produto geral, $(a+bi)(c+di)=(ac-bd)+(ad+bc)i$.`
      },
      {
        title: "Conjugado, módulo e divisão",
        text: String.raw`O conjugado de $a+bi$ é $a-bi$. Ao multiplicá-los, os termos imaginários se cancelam e resulta $a^2+b^2=|z|^2$. O módulo $|z|=\sqrt{a^2+b^2}$ mede a distância do ponto $(a,b)$ à origem.
Para calcular $\displaystyle\frac{3+2i}{1-i}$, multiplique numerador e denominador por $1+i$. O numerador se torna $3+3i+2i-2=1+5i$, e o denominador, $1+1=2$. Portanto, obtemos $\displaystyle\frac{1}{2}+\frac{5}{2}i$. O conjugado deve ser aplicado aos dois termos da razão para preservar o quociente.`
      },
      {
        title: "Forma polar e teorema de De Moivre",
        text: String.raw`Para $z\ne0$, escreva $z=r(\cos\theta+i\sin\theta)$, com $r=|z|$. O ângulo indica a direção do vetor. Ao multiplicar dois números complexos, multiplicam-se os módulos e somam-se os argumentos, pelas fórmulas de adição de seno e cosseno. Por isso, elevar à potência inteira positiva $n$ leva a $r^n(\cos n\theta+i\sin n\theta)$.
O ponto $1-i$ está no quarto quadrante. Seu módulo é $\sqrt2$ e um argumento é $-45^\circ$. Elevando à sexta potência, obtemos módulo $8$ e argumento $-270^\circ$, equivalente a $90^\circ$. Logo, $(1-i)^6=8i$. A forma polar também funciona em radianos, contanto que toda a conta use a mesma unidade angular.`
      }
    ]
  },
  "18": {
    intro: "Nesta revisão, associe cada dado à operação que o recupera. Diferenças revelam termos de uma soma, pivôs mostram o que o sistema determina e o índice do binômio revela a potência procurada.",
    tip: "Um determinante igual a zero avisa que a inversa não existe e a solução de um sistema quadrado não pode ser única. Use o escalonamento para decidir se o sistema tem infinitas soluções ou nenhuma.",
    sections: [
      {
        title: "Termos, soma, produto e Fibonacci",
        text: String.raw`Para uma soma acumulada $S_n=a_1+\cdots+a_n$, a diferença $S_n-S_{n-1}$ deixa só $a_n$. Se $S_n=n^2+3n$, com $S_0=0$, então $a_n=n^2+3n-[(n-1)^2+3(n-1)]=2n+2$. Os termos começam em $4$ e formam uma PA de razão $2$.
Em três termos de PA, a escrita $m-r,m,m+r$ ajuda a usar soma e produto juntos. Se a soma é $24$, o termo central é $8$. Se o produto dos extremos é $39$, então $(8-r)(8+r)=64-r^2=39$, logo $|r|=5$. Na ordem crescente, os termos são $3,8,13$.
Se Fibonacci começa com $F_1=F_2=1$, os termos seguintes são $2,3,5,8,\ldots$. Da relação $F_j=F_{j+2}-F_{j+1}$, somar de $j=1$ a $j=n$ dá $F_{n+2}-1$, pois todos os termos intermediários se cancelam. Confira o índice inicial antes de usar uma posição.`
      },
      {
        title: "PG finita, infinita e contagem de parcelas",
        text: String.raw`Em uma PG, cada termo é obtido multiplicando o anterior pela razão $q$. Um percurso começa com $81$ m e cada nova etapa mede um terço da anterior. Após quatro etapas, são $81+27+9+3=120$ m. O total de infinitas etapas é $\displaystyle\frac{81}{1-\frac{1}{3}} = 121{,}5$ m.
A dedução usa $S_n-qS_n=a_1-a_1q^n$, de modo que $\displaystyle S_n=\frac{a_1(1-q^n)}{1-q}$ para $q\ne1$. O termo $q^n$ tende a zero quando $|q|<1$. Na lista $81,27,9,3,1$, o $1$ é o quinto termo. Encontrar quatro multiplicações pela razão significa contar quatro intervalos, aos quais se soma o termo inicial.`
      },
      {
        title: "Índices, multiplicação e determinantes",
        text: String.raw`O índice de $a_{ij}$ indica linha $i$ e coluna $j$. No produto $AB$, a entrada $(AB)_{ij}$ é obtida multiplicando a linha $i$ de $A$ e a coluna $j$ de $B$ posição por posição e somando. Com linha $(3,-1,2)$ e coluna $(4,5,0)$, o resultado é $12-5+0=7$.
Se uma linha de uma matriz quadrada é combinação linear das demais, o determinante é zero. Isso ocorre nas linhas $(1,3)$ e $(2,6)$, pois a segunda é o dobro da primeira e $1\cdot6-3\cdot2=0$. Para matrizes quadradas de mesma ordem, vale $\det(AB)=\det A\det B$. Como a transposição não altera o determinante, se $\det A=3$ então $\det(A^TA)=9$.`
      },
      {
        title: "Inversa, equação matricial e classificação",
        text: String.raw`Se $AX=B$ e $A$ é invertível, a multiplicação à esquerda por $A^{-1}$ dá $X=A^{-1}B$. A identidade atua sobre $X$. Em $XA=B$, a multiplicação correta ocorre à direita e dá $X=BA^{-1}$.
Para $A$ com linhas $(2,1)$ e $(1,1)$, o determinante é $2\cdot1-1\cdot1=1$. A inversa tem linhas $(1,-1)$ e $(-1,2)$, o que se confirma pelo produto com $A$. Com $B$ coluna $(9,6)$, o produto fornece $X$ coluna $(3,3)$. Substituir nas equações originais dá $2\cdot3+3=9$ e $3+3=6$.
Quando uma equação vira $0=4$ ao subtrair duas linhas, há contradição. Se ela vira $0=0$, verifique as demais linhas. Em um sistema consistente com duas incógnitas e apenas um pivô, uma incógnita pode ser escolhida livremente e a outra depende dela.`
      },
      {
        title: "Contagem com restrições e coeficientes",
        text: String.raw`Com os algarismos $0,1,2,3$, monte números pares de três algarismos distintos. Terminando em zero, a centena tem três opções e a dezena tem duas, dando seis. Terminando em dois, a centena tem duas opções, $1$ ou $3$, e a dezena tem duas, pois o zero continua disponível. Chegamos a $6+4=10$. Separar as unidades é importante porque o zero altera o número de centenas disponíveis.
Para o coeficiente de $x^3$ em $(2x-3)^4$, escolha três fatores $2x$ e um fator $-3$. A contribuição é $\binom43\cdot2^3(-3)=-96$. Se o enunciado pedir a soma de todos os coeficientes, substitua $x$ por $1$ e obtenha $(2-3)^4=1$.`
      },
      {
        title: "Ciclos, inversos e raízes complexas",
        text: String.raw`Sendo $i^4=1$, reduzir o expoente módulo $4$ basta para potências de $i$. Assim, $i^{59}=i^3=-i$. Para $z\ne0$, vale $\displaystyle\frac{1}{z}=\frac{\bar z}{|z|^2}$. Em particular, o inverso de $3i$ é $\displaystyle-\frac{i}{3}$, porque o produto $\displaystyle3i\cdot\left(-\frac{i}{3}\right)$ vale $1$.
Em $z^3=-8$, cada raiz tem módulo $2$. Para os argumentos, $3\theta$ pode ser $180^\circ$, $540^\circ$ ou $900^\circ$ dentro de três voltas consecutivas. Portanto, $\theta$ pode ser $60^\circ$, $180^\circ$ ou $300^\circ$ em uma volta. A raiz real é $-2$ e há outras duas raízes complexas.`
      }
    ]
  },
  "19": {
    intro: "Média, mediana e moda respondem a perguntas diferentes sobre o centro dos dados. Variância e desvio padrão medem quanto os valores se afastam da média.",
    tip: "Ordene a lista antes de procurar a mediana. Para a variância, veja se o enunciado pede a medida populacional ou a estimativa amostral corrigida.",
    sections: [
      {
        title: "Média aritmética e recuperação do total",
        text: String.raw`A média aritmética é o valor que cada observação teria se o total fosse repartido em partes iguais. Para $n$ valores, $\displaystyle\bar x=\frac{\sum x_i}{n}$. Se cinco dias tiveram consumo médio de $14$ litros, o total foi $5\cdot14=70$ litros. Sabendo que quatro dias registraram $8,12,13$ e $17$ litros, a leitura restante é $70-(8+12+13+17)=20$ litros.
Para reunir médias de grupos, refaça seus totais. Um grupo de $15$ estudantes com média $6$ contribui com $90$ pontos. Outro com $25$ estudantes e média $8$ contribui com $200$. A média dos $40$ estudantes é $\displaystyle\frac{90+200}{40}=7{,}25$. Fazer só a média entre $6$ e $8$ daria a cada grupo o mesmo peso.`
      },
      {
        title: "Média geométrica e incógnitas",
        text: String.raw`Para números positivos, a média geométrica de $n$ observações é a raiz $n$-ésima do produto. Se o produto for repartido em fatores iguais, todos eles terão esse valor. Para $4$ e $9$, as médias aritmética e geométrica são $\displaystyle\frac{4+9}{2}=6{,}5$ e $\sqrt{4\cdot9}=6$.
Se dois números positivos têm médias aritmética $10$ e geométrica $8$, sua soma é $20$ e seu produto é $64$. Eles podem ser escritos como $10-d$ e $10+d$, então $100-d^2=64$, o que dá $d=6$. Os números são $4$ e $16$. Para crescimento sucessivo, use a média geométrica dos fatores. Um aumento de $44\%$ seguido de estabilidade dá fator total $1{,}44\cdot1=1{,}44$, equivalente a $\sqrt{1{,}44}=1{,}20$ por período, ou $20\%$.`
      },
      {
        title: "Mediana, moda e valores extremos",
        text: String.raw`A mediana divide a lista ordenada ao meio. Com $n$ ímpar, leia a posição $\displaystyle\frac{n+1}{2}$. Com $n$ par, faça a média das posições $\displaystyle\frac{n}{2}$ e $\displaystyle\frac{n}{2}+1$. A moda é o valor com maior frequência. Se vários valores empatam na frequência máxima, a distribuição pode ter mais de uma moda. Em listas sem repetição, é comum a prova usar a convenção amodal.
Os tempos em minutos $5,5,7,10,12,31$ têm posições centrais $7$ e $10$, então a mediana é $8{,}5$. O valor mais frequente é $5$. Se $31$ for corrigido para $19$, a mediana e a moda se mantêm e a média cai $\displaystyle\frac{31-19}{6}=2$ minutos. Isso mostra como a média responde a valores extremos.`
      },
      {
        title: "Dispersão populacional e amostral",
        text: String.raw`A amplitude é o máximo menos o mínimo. A variância começa calculando os desvios $x_i-\bar x$. Os desvios somariam zero, por isso elevamos cada um ao quadrado. Para a população completa, dividimos sua soma por $n$. Na estimativa amostral corrigida, dividimos por $n-1$, com $n>1$, porque a média já foi estimada a partir dos próprios dados.
Para as medidas $3,6,9$ em centímetros, a amplitude é $6$ cm, a média é $6$ cm e a soma dos quadrados dos desvios é $(-3)^2+0^2+3^2=18$. A variância populacional é $\displaystyle\frac{18}{3}=6$ cm² e o desvio padrão é $\sqrt6$ cm. Se forem uma amostra e a questão pedir a correção, a variância é $\displaystyle\frac{18}{2}=9$ cm² e o desvio padrão é $3$ cm. Tirar a raiz recupera a unidade dos dados.`
      },
      {
        title: "Transformações nos dados",
        text: String.raw`Em $Y=aX+b$, a média se torna $a\bar x+b$. Subtraindo a média nova de cada dado novo, a constante $b$ desaparece e cada desvio é multiplicado por $a$. A variância fica multiplicada por $a^2$ e o desvio padrão por $|a|$.
Se a média original é $7$ e o desvio padrão é $2$, a transformação $Y=3X-1$ dá média $20$ e desvio padrão $6$. Somar uma mesma quantidade a todos os dados desloca o centro inteiro e preserva os afastamentos.`
      }
    ]
  },
  "20": {
    intro: "Em tabelas e gráficos, identifique o que cada frequência representa e qual é a unidade. Ao juntar registros, reconstrua a distribuição antes de calcular proporções ou medidas de posição.",
    tip: "Densidade demográfica mede pessoas por área. Em histogramas de densidade, a área da barra representa frequência. Confira o significado de densidade em cada questão.",
    sections: [
      {
        title: "Frequências absolutas, relativas e acumuladas",
        text: String.raw`A frequência absoluta $f_i$ é a contagem de uma categoria. A relativa é $\displaystyle\frac{f_i}{N}$, em que $N$ é o total. Em $120$ atendimentos, se $45$ foram pela manhã, a frequência relativa é $\displaystyle\frac{45}{120}=37{,}5\%$. Categorias que se excluem e cobrem todos os registros têm porcentagens somando $100\%$, salvo arredondamento.
A frequência acumulada conta até o valor indicado. Se a tabela mostra $7,19,26$ como acumulados para zero, uma e duas faltas, então houve $7$ pessoas sem faltas, $19-7=12$ com uma e $26-19=7$ com duas. A expressão “no máximo uma falta” corresponde ao acumulado de $19$.`
      },
      {
        title: "Mediana após juntar registros de duas séries",
        text: String.raw`Duas turmas registraram a quantidade de livros lidos. Nos valores $0,1,2,3$, a turma A tem frequências $1,3,2,0$ e a turma B tem $0,1,1,4$. Some as frequências por quantidade de livros. A tabela conjunta é $1,4,3,4$ e tem $12$ estudantes.
Os acumulados são $1,5,8,12$. As posições centrais são a sexta e a sétima. Ambas aparecem depois da quinta e até a oitava, dentro do valor $2$, então a mediana conjunta é $2$ livros. A mediana de A é $1$ e a de B é $3$. Nesse caso, a média das duas coincide com o resultado. Isso pode mudar mesmo com turmas de igual tamanho. Em listas $0,0,7$ e $1,6,6$, a média das medianas é $3$, mas a lista conjunta tem mediana $3{,}5$.`
      },
      {
        title: "Média por frequência e registros agrupados",
        text: String.raw`Em uma tabela de valores exatos, cada valor $x_i$ participa $f_i$ vezes. Portanto, $\displaystyle\bar x=\frac{\sum x_i f_i}{\sum f_i}$. Com $4$ dias de zero chamados, $3$ dias de um chamado e $3$ dias de três chamados, a média é $\displaystyle\frac{0\cdot4+1\cdot3+3\cdot3}{10}=1{,}2$ chamado por dia. Os zeros ainda representam quatro dias no denominador.
Quando a tabela só informa intervalos, a marca de classe é o ponto médio. Com duas observações em $[10,20)$ e seis em $[20,30)$, a estimativa é $\displaystyle\frac{2\cdot15+6\cdot25}{8}=22{,}5$. A média exata depende das observações dentro de cada intervalo. Também se distingue a classe mediana do valor exato da mediana.`
      },
      {
        title: "Gráficos de barras, setores e histogramas",
        text: String.raw`Em um gráfico de barras, leia a escala do eixo e a legenda antes de comparar alturas. Em um gráfico de setores, o giro completo de $360^\circ$ representa o total. Uma categoria com $28$ registros entre $80$ ocupa $\displaystyle\frac{28}{80}\cdot360^\circ=126^\circ$. Procure a base de cada porcentagem se o gráfico exibir vários grupos.
Num histograma cujo eixo vertical é densidade absoluta de frequência, a área é a contagem. Uma classe de largura $5$ com altura $6$ representa $30$ observações. Outra de largura $10$ com altura $4$ representa $40$, embora seja visualmente mais baixa. Se a altura estiver em densidade relativa, as áreas dão frações ou porcentagens do total.`
      },
      {
        title: "Densidade demográfica, ponderação e variação",
        text: String.raw`A densidade demográfica é população dividida pela área. Um município com $12000$ habitantes e $40$ km² tem $300$ habitantes por km². Outro com $12000$ habitantes e $80$ km² tem $150$ habitantes por km². Juntos, são $24000$ habitantes e $120$ km², resultando em $200$ habitantes por km². A ponderação usa as áreas, porque elas são a base da taxa.
A variação absoluta usa a diferença entre os valores. A relativa compara essa diferença com a medida inicial. Se uma cobertura sobe de $40\%$ para $50\%$, aumentou $10$ pontos percentuais, ou $\displaystyle\frac{50-40}{40}=25\%$ da cobertura inicial. Identifique qual das duas leituras foi pedida.`
      }
    ]
  },
  "21": {
    intro: "Antes de dividir casos favoráveis pelo total, indique os resultados elementares e verifique se todos têm a mesma chance. A informação dada em um problema condicional muda quais resultados ainda são possíveis.",
    tip: "Veja se há reposição e se o enunciado aceita qualquer ordem. Para um evento descrito como “pelo menos um”, conte primeiro o caso em que nenhum acontece.",
    sections: [
      {
        title: "Espaço amostral e sorteio de números primos",
        text: String.raw`O espaço amostral $\Omega$ reúne os resultados possíveis de um experimento. Um evento $A$ é um subconjunto de $\Omega$. Se todos os resultados forem equiprováveis, $\displaystyle P(A)=\frac{|A|}{|\Omega|}$. Essa condição vale em um sorteio uniforme de fichas distintas.
Sorteie uma ficha numerada de $11$ a $28$, inclusive. A quantidade de fichas é $28-11+1=18$. Os primos nesse intervalo são $11,13,17,19,23$, resultando em $\displaystyle P(\text{primo})=\frac{5}{18}$. Para verificar se um número é primo, teste divisibilidade pelos primos até sua raiz quadrada. Entre os ímpares do intervalo, por exemplo, $21$, $25$ e $27$ são compostos. O $1$ não é primo.`
      },
      {
        title: "União, interseção e complemento",
        text: String.raw`Em $A\cup B$ entram os resultados de pelo menos um dos eventos. Os que pertencem a ambos entram em $A\cap B$. Como somar $P(A)$ e $P(B)$ conta a interseção duas vezes, a regra é $P(A\cup B)=P(A)+P(B)-P(A\cap B)$.
Entre $1$ e $36$, há $12$ múltiplos de $3$ e $9$ múltiplos de $4$. O mínimo múltiplo comum de $3$ e $4$ é $12$. Há $3$ múltiplos comuns. A chance de obter um múltiplo de pelo menos um dos dois é $\displaystyle\frac{12+9-3}{36}=\frac{1}{2}$. O complemento reúne os resultados que não atendem a nenhum critério e tem probabilidade $\displaystyle 1-\frac{1}{2}=\frac{1}{2}$.`
      },
      {
        title: "Probabilidade condicionada e independência",
        text: String.raw`Quando $B$ já é conhecido, a referência passa a ser a probabilidade de $B$. Assim, para $P(B)>0$, $\displaystyle P(A\mid B)=\frac{P(A\cap B)}{P(B)}$. Entre $40$ estudantes, $16$ usam transporte escolar e $6$ desses $16$ estudam no turno da manhã. A chance de o estudante ser da manhã, sabendo que usa transporte, é $\displaystyle\frac{6}{16}=\frac{3}{8}$.
Há independência quando saber a ocorrência de um evento preserva a chance do outro. Nesse caso, $P(A\cap B)=P(A)P(B)$. Em dois lançamentos de uma moeda justa e independentes, cara no primeiro e coroa no segundo ocorrem juntos com chance $\displaystyle\frac{1}{2}\cdot\frac{1}{2}=\frac{1}{4}$. Já em um só lançamento os eventos cara e coroa são mutuamente exclusivos, e a ocorrência de um impede a do outro.`
      },
      {
        title: "Retiradas sem reposição e ordens distintas",
        text: String.raw`Uma caixa contém quatro fichas verdes e três azuis. Sem reposição, a chance de retirar verde e depois azul é $\displaystyle\frac{4}{7}\cdot\frac{3}{6}=\frac{2}{7}$. A segunda fração usa seis fichas restantes. As três azuis continuam na caixa porque saiu uma verde.
Se a pergunta pedir uma de cada cor em qualquer ordem, some também azul seguida de verde, com probabilidade $\displaystyle\frac{3}{7}\cdot\frac{4}{6}=\frac{2}{7}$. O resultado é $\displaystyle\frac{4}{7}$. Com reposição e sorteios independentes, ambos os denominadores seriam $7$. Em sorteios sem reposição, apenas repetir a primeira fração ignora a alteração do conjunto.`
      },
      {
        title: "Probabilidade total e teorema de Bayes",
        text: String.raw`Quando um resultado pode surgir de grupos disjuntos que cobrem o universo, some a probabilidade de cada caminho. Em uma escola, $60\%$ dos alunos são do turno da manhã e $40\%$, da tarde. Entre os da manhã, $10\%$ participam de um clube. Entre os da tarde, participam $25\%$. Os caminhos “manhã e clube” e “tarde e clube” têm probabilidades $0{,}60\cdot0{,}10=0{,}06$ e $0{,}40\cdot0{,}25=0{,}10$. A probabilidade total de participação é $0{,}06+0{,}10=0{,}16$.
Se o aluno sorteado já é conhecido como participante, o novo denominador é $0{,}16$. A chance de ser do turno da tarde é $\displaystyle P(\text{tarde}\mid\text{clube})=\frac{0{,}10}{0{,}16}=62{,}5\%$. O teorema de Bayes usa a probabilidade conjunta no numerador e a total do evento observado no denominador. A taxa de participação entre alunos da tarde, $25\%$, responde à condicional na outra direção.`
      },
      {
        title: "Ensaios independentes e contagem binomial",
        text: String.raw`Em $n$ tentativas independentes com probabilidade constante $p$, uma ordem específica com $k$ sucessos tem probabilidade $p^k(1-p)^{n-k}$. Selecionar as $k$ posições dos sucessos multiplica por $\binom nk$. Em cinco tentativas com $p=0{,}2$, a chance de exatamente duas ocorrências é $\binom52(0{,}2)^2(0{,}8)^3=0{,}2048$.
A chance de ao menos uma ocorrência é $1$ menos a chance de nenhuma. Nesse exemplo, $1-(0{,}8)^5=0{,}67232$. Se parte das tentativas modificar a chance das próximas, reavalie o produto antes de usar a fórmula binomial.`
      }
    ]
  },
  "22": {
    intro: "Identifique a base de cada porcentagem e a unidade de tempo de cada taxa. Em juros simples, o rendimento de cada período é calculado sobre o capital inicial.",
    tip: "Quando uma taxa de imposto incide sobre o rendimento, aplique-a aos juros. Some ao capital o rendimento líquido para calcular quanto será resgatado.",
    sections: [
      {
        title: "Proporção direta e inversa",
        text: String.raw`Se uma equipe mantém a produtividade $r$ por pessoa e por hora, uma equipe de $m$ pessoas em $t$ horas produz $Q=rmt$. Se três pessoas preparam $90$ caixas em duas horas, cada pessoa prepara $\displaystyle\frac{90}{3\cdot2}=15$ caixas por hora. Cinco pessoas em quatro horas preparam $15\cdot5\cdot4=300$ caixas.
Se o volume de trabalho é fixo e a produtividade não muda, o produto $mt$ é constante. Para duplicar a quantidade de pessoas, o prazo precisa cair à metade. Se quatro pessoas terminam em nove dias, seis pessoas levarão $\displaystyle\frac{4\cdot9}{6}=6$ dias. Confira se o número de horas por dia é o mesmo para ambas as equipes.`
      },
      {
        title: "Partilha e percentuais com total variável",
        text: String.raw`Em uma partilha de $\mathrm{R\$}\,840$ nas razões $2:3:7$, há $2+3+7=12$ partes de $\mathrm{R\$}\,70$. As cotas são $\mathrm{R\$}\,140$, $\mathrm{R\$}\,210$ e $\mathrm{R\$}\,490$. A soma das cotas recupera o total.
Em um curso de $80$ pessoas, $25\%$ participam de uma atividade, ou seja, $20$ pessoas. Entram $20$ novas pessoas e seis participam. Agora são $26$ participantes de um total de $100$, logo a participação é $26\%$. A nova porcentagem precisa da nova base. Se a pergunta pedir quanto cresceu o número de participantes, a base é o número antigo de participantes e a variação é $\displaystyle\frac{6}{20}=30\%$.`
      },
      {
        title: "Fatores de aumento e desconto",
        text: String.raw`Um aumento de $p$ em forma decimal multiplica o valor por $1+p$. Um desconto do mesmo percentual sobre o novo valor multiplica por $1-p$. O produto dos fatores é $1-p^2$. Para um preço inicial de $\mathrm{R\$}\,250$ e duas variações de $20\%$, primeiro se chega a $\mathrm{R\$}\,300$ e depois a $\mathrm{R\$}\,240$. O desconto em reais incide sobre a base atualizada.
Para descobrir de quanto era o preço antes de um desconto de $12\%$, use a equação $P_{\text{final}}=0{,}88P_{\text{inicial}}$. Com preço final de $\mathrm{R\$}\,132$, o valor original é $\displaystyle\frac{132}{0{,}88}=150$ reais. Ao voltar à base original, divide-se pelo fator de retenção.`
      },
      {
        title: "Juros simples, montante e imposto",
        text: String.raw`Se o capital é $C$ e a taxa decimal por período é $i$, a parcela de juros de um período é $Ci$. Em $n$ períodos, $J=Cin$ e $M=C+J=C(1+in)$. Em uma aplicação de $\mathrm{R\$}\,2400$ a $1{,}5\%$ ao mês por cinco meses, o rendimento bruto é $2400\cdot0{,}015\cdot5=180$ reais.
Com imposto de $20\%$ apenas sobre o rendimento, pagam-se $180\cdot0{,}20=36$ reais. Restam $144$ reais de juros líquidos e o resgate é de $\mathrm{R\$}\,2544$. Se a questão pedir a rentabilidade líquida total, compare os $144$ reais com o capital de $2400$ reais. O resultado é $6\%$ no período inteiro.`
      },
      {
        title: "Prazo em dias e convenções de ano",
        text: String.raw`Com taxa anual e $d$ dias, o prazo comercial em anos é $\displaystyle n=\frac{d}{360}$. Na convenção de juro exato, use o número de dias do ano indicado no problema, por exemplo, $365$ em um ano comum. Se o prazo for dado por duas datas, primeiro conte os dias conforme a convenção de contagem do enunciado.
Para $\mathrm{R\$}\,6000$ a $9\%$ ao ano por $45$ dias, a parcela de juros comercial é $\displaystyle6000\cdot0{,}09\cdot\frac{45}{360}=67{,}50$ reais. Pela base $365$, dá $\displaystyle\frac{24300}{365}\approx66{,}58$ reais. Se o enunciado der juros e pedir prazo, isole o fator temporal e converta apenas depois de compatibilizar taxa e unidade.`
      },
      {
        title: "Primeira comparação com juros compostos",
        text: String.raw`Nos compostos, o saldo cresce por um fator $1+i$ a cada período. Com $\mathrm{R\$}\,1000$ a $4\%$ ao mês por dois meses, o primeiro saldo é $\mathrm{R\$}\,1040$ e o segundo é $1040\cdot1{,}04=1081{,}60$ reais. O segundo juro é $\mathrm{R\$}\,41{,}60$, pois inclui rendimentos sobre os $40$ reais do primeiro mês.
Pelo regime simples, cada mês renderia $\mathrm{R\$}\,40$ e o saldo seria $\mathrm{R\$}\,1080$. Descrever a base de cada parcela esclarece por que o modelo de juros compostos usa $C(1+i)^n$ e o modelo simples usa $C(1+in)$.`
      }
    ]
  },
  "23": {
    intro: "Organize os pagamentos em uma linha do tempo. Capitalização leva um valor para diante e desconto o antecipa. Em cada fórmula, identifique a base de incidência da taxa.",
    tip: "Diferencie valor nominal, valor atual e valor líquido. Peça do enunciado qual deles entra no cálculo e mantenha a precisão até o arredondamento final.",
    sections: [
      {
        title: "Montante, taxa e capital em juros compostos",
        text: String.raw`Se $i$ é a taxa efetiva por período, cada saldo é o anterior multiplicado por $1+i$. Depois de $n$ períodos, $M=C(1+i)^n$. Para descobrir o capital inicial de um montante de $\mathrm{R\$}\,1452$ após dois períodos a $10\%$, desfaça os dois fatores. Obtemos $\displaystyle C=\frac{1452}{(1{,}10)^2}=\frac{1452}{1{,}21}=1200$ reais.
Se forem dados capital e montante no mesmo exemplo, $\displaystyle\frac{M}{C}=1{,}21$. A raiz quadrada dá $1{,}10$, o fator de um período. Subtraindo $1$, resulta taxa de $10\%$. Dividir a variação de $21\%$ por dois trataria as mudanças como se ambas incidissem sobre o mesmo saldo inicial.`
      },
      {
        title: "Prazo e conversão de taxas",
        text: String.raw`Para determinar o prazo, transforme a capitalização em equação exponencial. Um capital de $\mathrm{R\$}\,800$ deve alcançar $\mathrm{R\$}\,1064{,}80$ a $10\%$ por mês. Como $\displaystyle\frac{1064{,}80}{800}=1{,}331=(1{,}10)^3$, o prazo é de três meses. Sem potência facilmente reconhecível, use $\displaystyle n=\frac{\log\left(\frac{M}{C}\right)}{\log(1+i)}$ com $i\ne0$ e argumentos positivos. Se o problema pedir o primeiro período completo que atinge um piso com taxa positiva, arredonde o prazo para cima.
Dada uma taxa nominal anual de $24\%$ com capitalização mensal, a taxa por mês é $\displaystyle\frac{24\%}{12}=2\%$. A taxa efetiva de três meses usa $(1{,}02)^3-1=6{,}1208\%$. Para converter uma taxa efetiva, iguale os fatores de crescimento no mesmo intervalo. O rótulo “nominal” indica a convenção da primeira divisão.`
      },
      {
        title: "Taxa real e inflação",
        text: String.raw`O rendimento nominal mede a mudança no saldo em reais. O rendimento real mede como mudou o poder de compra. Se $i$ é a taxa nominal efetiva do período e $\pi$ é a inflação do mesmo período, o fator de rendimento real é $\displaystyle 1+r=\frac{1+i}{1+\pi}$. A divisão compara a multiplicação do saldo com a dos preços.
Uma aplicação rende $9{,}2\%$ em um ano de inflação de $4\%$. Seu saldo foi multiplicado por $1{,}092$, e os preços, por $1{,}04$. Dividindo, $\displaystyle\frac{1{,}092}{1{,}04}=1{,}05$. A taxa real é $5\%$. A diferença simples entre os percentuais dá uma aproximação, enquanto o quociente produz o resultado exato para os fatores informados.`
      },
      {
        title: "Equivalência de capitais e data focal",
        text: String.raw`Dois fluxos são equivalentes a uma taxa quando atingem o mesmo valor na mesma data. Se $V$ vence na data $t$ e a data focal é $T$, use $V(1+i)^{T-t}$ em juros compostos. Um valor futuro trazido ao presente é dividido pelo fator correspondente.
Um contrato prevê $\mathrm{R\$}\,300$ hoje e $\mathrm{R\$}\,588$ daqui a dois meses, com taxa de $5\%$ ao mês. Para substituir por um pagamento no mês um, leve a primeira parcela para a frente e a segunda para trás. O valor equivalente é $\displaystyle300\cdot1{,}05+\frac{588}{1{,}05}=315+560=875$ reais. Somar as parcelas diretamente juntaria valores de datas diferentes.`
      },
      {
        title: "Desconto comercial simples e valor líquido",
        text: String.raw`O desconto comercial simples, ou por fora, incide sobre o nominal $N$. Com taxa $d$ e prazo $n$, $D=Ndn$ e $A=N-D$. Em um título de $\mathrm{R\$}\,2000$ antecipado em três meses a $2\%$ ao mês, o desconto é $2000\cdot0{,}02\cdot3=120$ reais, então o valor atual é $\mathrm{R\$}\,1880$.
Se houver uma tarifa única de $1\%$ sobre o nominal, ela vale $20$ reais e o líquido é $\mathrm{R\$}\,1860$. Se a tarifa for cobrada sobre o valor atual, ela vale $18{,}80$ reais e o líquido é $\mathrm{R\$}\,1861{,}20$. Leia a base indicada para cada cobrança.`
      },
      {
        title: "Desconto racional e regimes compostos",
        text: String.raw`No desconto racional simples, ou por dentro, o valor nominal resulta de capitalizar o valor atual a juros simples. Portanto, $N=A(1+in)$ e $\displaystyle A=\frac{N}{1+in}$. Para $N=1800$, $i=5\%$ e $n=2$, o valor atual é $\displaystyle\frac{1800}{1{,}10}\approx1636{,}36$ reais. O desconto é a diferença entre o nominal e o atual.
No racional composto, desfaça os fatores de crescimento por $\displaystyle A=\frac{N}{(1+i)^n}$. No comercial composto, cada período retém a fração $1-d$, de modo que $A=N(1-d)^n$. Com $N=1210$, $n=2$ e ambas as taxas iguais a $10\%$, o racional traz $1000$ reais ao presente e o comercial dá $1210\cdot0{,}9^2=980{,}10$ reais. Taxas com o mesmo número podem produzir valores diferentes sob convenções distintas.`
      },
      {
        title: "Custo efetivo para quem recebe o líquido",
        text: String.raw`Se uma pessoa recebe $L$ hoje e devolve $N$ daqui a um período, seu custo efetivo é $\displaystyle\frac{N-L}{L}$. Receber $\mathrm{R\$}\,900$ e devolver $\mathrm{R\$}\,990$ um mês depois dá custo de $\displaystyle\frac{90}{900}=10\%$ ao mês.
Para um único pagamento ao fim de $n$ períodos, iguale os fatores por $L(1+i)^n=N$. Assim, $\displaystyle i=\left(\frac{N}{L}\right)^{\frac{1}{n}}-1$. A taxa mede o acréscimo sobre o dinheiro que esteve disponível no início. Em parcelamentos, leve cada data em conta ao estabelecer a equivalência.`
      }
    ]
  },
  "24": {
    intro: "Em problemas de revisão, nomeie o denominador antes de calcular. Ele pode ser o número de registros, o espaço amostral condicionado, o capital ou o valor nominal.",
    tip: "Na correção, registre a base de cálculo escolhida. Se duas porcentagens forem aplicadas em etapas, escreva um fator para cada etapa.",
    sections: [
      {
        title: "Reconstrução de médias e posições centrais",
        text: String.raw`Uma turma de $12$ estudantes tinha média $7$. Um registro de nota $4$ foi corrigido para $10$. O total inicial era $84$ e aumentou $10-4=6$, dando $90$. Como a turma ainda tem $12$ pessoas, a média nova é $\displaystyle\frac{90}{12}=7{,}5$. Uma correção desloca a média pela mudança no total dividida pelo número de registros.
Para localizar uma mediana em tabela conjunta, some as frequências das séries para cada valor e só então calcule as acumuladas. Se a lista ordenada tem $14$ registros e o acumulado chega a $6$ no valor $2$ e a $10$ no valor $3$, o sétimo e o oitavo registros valem $3$. Assim, a mediana é $3$.`
      },
      {
        title: "Variabilidade e gráfico de frequências",
        text: String.raw`O desvio padrão tem a unidade dos dados. O coeficiente de variação $\displaystyle\frac{\sigma}{\mu}$, com média positiva, compara a dispersão em relação ao centro. Para média de $40$ minutos e desvio de $6$ minutos, ele vale $15\%$. Para média de $80$ minutos e desvio de $8$ minutos, vale $10\%$. O segundo grupo tem maior desvio em minutos e menor dispersão relativa.
Se a frequência acumulada passa de $35\%$ para $75\%$ em uma pesquisa de $150$ pessoas, essa classe contém $40\%$ da amostra, ou $60$ pessoas. Em um gráfico de setores da mesma pesquisa, o ângulo dessa classe seria $0{,}40\cdot360^\circ=144^\circ$.`
      },
      {
        title: "Escalas, totais e taxas de grupo",
        text: String.raw`Em uma escala de $1:25000$, cada centímetro no mapa corresponde a $25000$ cm reais. Então $6$ cm indicam $150000$ cm, que equivalem a $1{,}5$ km. Para áreas em figuras semelhantes, o fator linear deve ser elevado ao quadrado. Comece convertendo para a mesma unidade.
Uma região com $4500$ pessoas ocupa $15$ km² e outra com $7500$ pessoas ocupa $45$ km². A densidade conjunta é $\displaystyle\frac{4500+7500}{15+45}=200$ habitantes por km². A área de cada região determina o peso de sua densidade na média conjunta.`
      },
      {
        title: "Condição, retirada e complemento",
        text: String.raw`Uma caixa tem três fichas amarelas e cinco brancas. Sem reposição, obter uma de cada pode começar com qualquer cor. A soma das duas ordens é $\displaystyle\frac{3}{8}\cdot\frac{5}{7}+\frac{5}{8}\cdot\frac{3}{7}=\frac{15}{28}$. Se já se sabe que a primeira é branca, só importa a retirada seguinte e a chance de uma amarela é $\displaystyle\frac{3}{7}$.
Em quatro tentativas independentes com chance $25\%$ de sucesso em cada uma, a chance de pelo menos um sucesso por complemento é $1-(0{,}75)^4\approx68{,}36\%$. Se os eventos de interesse fossem mutuamente exclusivos, a chance de nenhum seria $1$ menos a soma das probabilidades. O produto dos complementos exige independência.`
      },
      {
        title: "Preço, prazo e rendimento líquido",
        text: String.raw`Um produto custa $\mathrm{R\$}\,204$ após desconto de $15\%$. O valor atual é $85\%$ do antigo, então o preço original é $\displaystyle\frac{204}{0{,}85}=240$ reais.
Um capital de $\mathrm{R\$}\,3000$ a juros simples de $2\%$ ao mês rende $\mathrm{R\$}\,60$ a cada mês. Para totalizar $\mathrm{R\$}\,240$ de juros brutos, são necessários quatro meses. Se o imposto de $25\%$ incide sobre esses juros, o rendimento líquido é $240\cdot0{,}75=180$ reais e o resgate soma $\mathrm{R\$}\,3180$.`
      },
      {
        title: "Desconto, capitalização e data comum",
        text: String.raw`Um título de $\mathrm{R\$}\,1200$, antecipado dois meses a $3\%$ ao mês pelo desconto comercial simples, tem desconto $1200\cdot0{,}03\cdot2=72$ reais. Com desconto racional simples à mesma taxa, o valor atual seria $\displaystyle\frac{1200}{1{,}06}\approx1132{,}08$ reais. A base comercial é o nominal, enquanto a racional é o valor atual.
Para igualar um pagamento atual a $\mathrm{R\$}\,1102{,}50$ em dois meses com taxa composta de $5\%$ ao mês, use $\displaystyle\frac{1102{,}50}{(1{,}05)^2}=1000$ reais. O fator de dois meses é $1{,}1025$ e a taxa acumulada é $10{,}25\%$.`
      }
    ]
  },
  "25": {
    intro: "O limite descreve valores próximos de um ponto. A derivada mede a taxa de variação que se obtém ao tomar o limite da inclinação de uma secante.",
    tip: "Em otimização, imponha as restrições do contexto antes de derivar. Em um intervalo fechado, verifique os extremos do intervalo e os pontos críticos interiores.",
    sections: [
      {
        title: "Limite por fatoração e por conjugado",
        text: String.raw`Se $f(x)$ se aproxima de $L$ pelo lado esquerdo e pelo lado direito de $c$, existe o limite em $c$. A função pode ter outro valor no ponto ou nem estar definida ali. Em $\displaystyle\lim_{x\to7}\frac{x^2-49}{x-7}$, substituir $7$ produz a forma indeterminada de zero dividido por zero. Para $x\ne7$, temos $x^2-49=(x-7)(x+7)$, e o quociente vale $x+7$. O limite é $14$.
Em $\displaystyle\lim_{h\to0}\frac{\sqrt{25+h}-5}{h}$, multiplique os dois termos da fração pelo conjugado $\sqrt{25+h}+5$. O numerador vira $(25+h)-25=h$, que se cancela para $h\ne0$. Agora a expressão tem a forma $\displaystyle\frac{1}{\sqrt{25+h}+5}$ e seu limite é $\displaystyle\frac{1}{10}$.`
      },
      {
        title: "Limite trigonométrico e no infinito",
        text: String.raw`Em radianos, $\displaystyle\lim_{u\to0}\frac{\sin u}{u}=1$. Para $\displaystyle\lim_{x\to0}\frac{\sin(7x)}{3x}$, escreva o quociente como $\displaystyle\frac{7}{3}\cdot\frac{\sin(7x)}{7x}$. Quando $x$ tende a zero, $7x$ também tende a zero e a segunda fração tende a $1$. O limite é $\displaystyle\frac{7}{3}$. O argumento do seno e o denominador da razão de referência precisam ser a mesma expressão.
Em $\displaystyle\lim_{x\to+\infty}\frac{4x^2-3}{5x^2+x}$, divida por $x^2$ todos os termos. A fração fica $\displaystyle\frac{4-\frac{3}{x^2}}{5+\frac{1}{x}}$. Como as parcelas com $x$ no denominador tendem a zero, resta $\displaystyle\frac{4}{5}$.`
      },
      {
        title: "Continuidade e teorema do valor intermediário",
        text: String.raw`Para continuidade em um ponto interior $c$, a função deve estar definida no ponto e os dois limites laterais devem coincidir com $f(c)$. Se $f(x)=kx+1$ para $x<2$ e $f(x)=x^2+3$ para $x\ge2$, o limite à esquerda é $2k+1$, enquanto o valor e o limite à direita são $7$. Igualar dá $k=3$.
Para praticar a leitura lateral, considere $g(x)=x+1$ se $x<1$, $g(1)=4$ e $g(x)=3-x$ se $x>1$. Com $x=0{,}9$ pela esquerda e $x=1{,}1$ pela direita, os resultados são ambos $1{,}9$. Pelas expressões laterais, ambos tendem a $2$ quando $x$ se aproxima de $1$. Logo, o limite existe e vale $2$. Como o valor isolado é $4$, há descontinuidade removível. Redefinir $g(1)=2$ torna a função contínua. Se o ramo da direita fosse $4-x$, o limite à direita seria $3$, e mudar apenas $g(1)$ não resolveria o salto.
Uma função contínua assume todos os valores entre as imagens dos extremos de um intervalo. Como $f(x)=x^3+x-5$ é contínua, $f(1)=-3$ e $f(2)=5$, existe uma raiz entre $1$ e $2$. Para concluir que é única, acrescente um argumento, como $f'(x)=3x^2+1>0$ em toda a reta.`
      },
      {
        title: "Definição da derivada e reta tangente",
        text: String.raw`A inclinação da secante entre os pontos com abscissas $c$ e $c+h$ é $\displaystyle\frac{f(c+h)-f(c)}{h}$. Seu limite quando $h\to0$, se existir e for finito, é a derivada $f'(c)$.
Para $f(x)=x^2+2$ em $c=4$, o numerador é $(4+h)^2-16=8h+h^2$. A inclinação da secante é $8+h$ para $h\ne0$, então $f'(4)=8$. A tangente passa por $(4,18)$ e tem equação $y-18=8(x-4)$.`
      },
      {
        title: "Regras de derivação e movimento",
        text: String.raw`A regra da potência dá $(x^n)'=nx^{n-1}$ para $n$ inteiro positivo. Para produtos, $(uv)'=u'v+uv'$. Para quocientes, $\displaystyle\left(\frac{u}{v}\right)'=\frac{u'v-uv'}{v^2}$ quando $v\ne0$. Para composições, aplique a regra da cadeia. Em $g(x)=(1+2x)^4$, a derivada de fora dá $4(1+2x)^3$, multiplicada pela derivada interna $2$. Logo, $g'(x)=8(1+2x)^3$.
As derivadas básicas $(e^x)'=e^x$ e $\displaystyle(\ln x)'=\frac{1}{x}$, para $x>0$, podem ser combinadas com as outras regras. No produto $f(x)=x^2e^x$, derive um fator por vez. Assim, $f'(x)=2xe^x+x^2e^x$. Na composição $g(x)=\ln(1+x^2)$, a derivada do logaritmo dá o inverso do argumento e a cadeia multiplica pela derivada interna. O resultado é $\displaystyle g'(x)=\frac{2x}{1+x^2}$. Pelo mesmo motivo, $(e^{3x})'=3e^{3x}$.
Quando $y$ depende de $x$, a cadeia também vale implicitamente. De $x^2+y^2=25$, deduzimos $2x+2yy'=0$, ou $\displaystyle y'=-\frac{x}{y}$ se $y\ne0$. No movimento, se $s(t)=t^3+2t$ é a posição em metros, a velocidade é $s'(t)=3t^2+2$ em metros por segundo e a aceleração é $s''(t)=6t$ em metros por segundo ao quadrado.`
      },
      {
        title: "Otimização, cantos e concavidade",
        text: String.raw`Um retângulo com perímetro de $36$ m tem lados $x$ e $18-x$. A área é $A(x)=18x-x^2$, com $0<x<18$. Como $A'(x)=18-2x$, ela cresce até $x=9$ e decresce depois. O quadrado de lado $9$ m tem área máxima de $81$ m². A verificação de sinal mostra que o ponto estacionário é de máximo.
Em $f(x)=|x-2|$, há mínimo em $x=2$. Nesse ponto, as inclinações laterais são $-1$ e $1$, e a derivada não existe. Na análise de inflexão, procure mudança de concavidade. Em $g(x)=x^4$, $g''(0)=0$, mas $g''(x)=12x^2$ é positivo para todo $x\ne0$, portanto não há inflexão em zero.`
      }
    ]
  },
  "26": {
    intro: "Uma primitiva recupera uma função a partir de sua taxa de variação. Uma integral definida soma as contribuições da taxa ao longo de um intervalo.",
    tip: "Antes de integrar, declare a unidade e o que se quer acumular. Área geométrica e distância são positivas, enquanto variação líquida admite parcelas negativas.",
    sections: [
      {
        title: "Primitivas e dado inicial",
        text: String.raw`Se $F'=f$ em um intervalo, todas as primitivas de $f$ têm a forma $F+C$. A derivada de uma constante é zero. Para $p\ne-1$ onde a potência está definida, $\displaystyle\int x^p\,dx=\frac{x^{p+1}}{p+1}+C$, porque derivar divide e multiplica pelo mesmo fator $p+1$. Para o expoente $-1$, use $\displaystyle\int\frac{1}{x}\,dx=\ln|x|+C$ em intervalos que não cruzem zero.
Se a taxa de produção é $P'(t)=4t+3$ peças por hora e $P(0)=12$ peças, então $P(t)=2t^2+3t+C$. Substituir $t=0$ determina $C=12$. Depois de três horas há $18+9+12=39$ peças segundo o modelo.`
      },
      {
        title: "Integral definida e teorema fundamental",
        text: String.raw`Para uma função contínua em $[a,b]$, a integral definida é o limite de somas em que cada contribuição tem a altura $f(x)$ multiplicada pela largura do pequeno intervalo. Se $F'=f$, o teorema fundamental fornece $\displaystyle\int_a^b f(x)\,dx=F(b)-F(a)$. Em $\displaystyle\int_1^3(2x+1)\,dx$, a primitiva é $x^2+x$. O resultado é $(9+3)-(1+1)=10$.
Para uma função acumulada $G(x)=\displaystyle\int_0^{x^2}(t+1)\,dt$, variar $x$ desloca o limite superior $x^2$. O teorema fundamental combinado com a cadeia dá $G'(x)=(x^2+1)\cdot2x$.`
      },
      {
        title: "Simetria, substituição e integração por partes",
        text: String.raw`A integral é linear e pode ser somada em subintervalos adjacentes. Em $[-a,a]$, a parcela ímpar de um integrando se cancela e a parcela par contribui duas vezes o valor de $[0,a]$. Por exemplo, $\displaystyle\int_{-2}^{2}(x+x^2)\,dx=2\int_0^2x^2\,dx=\frac{16}{3}$.
Na substituição, reconheça uma composição e a derivada da expressão interna. Em $\displaystyle\int_0^1 2x(1+x^2)^3\,dx$, use $u=1+x^2$, de modo que $du=2x\,dx$. Os extremos passam de $0$ e $1$ para $1$ e $2$, então o resultado é $\displaystyle\int_1^2u^3\,du=\frac{2^4-1^4}{4}=\frac{15}{4}$.
Da regra do produto sai $\displaystyle\int u\,dv=uv-\int v\,du$. Para $\displaystyle\int xe^x\,dx$, escolha $u=x$ e $dv=e^x\,dx$. Assim $du=dx$, $v=e^x$, e a primitiva é $xe^x-e^x+C$.`
      },
      {
        title: "Área entre curvas e valor médio",
        text: String.raw`A área entre dois gráficos em $[a,b]$ é a integral da altura de uma curva sobre a outra. Para $y=x$ e $y=x^2$ entre $0$ e $1$, a reta fica acima porque $x\ge x^2$. Assim, $\displaystyle A=\int_0^1(x-x^2)\,dx=\frac{1}{2}-\frac{1}{3}=\frac{1}{6}$. Se houver cruzamento no interior do intervalo, divida a integral.
O valor médio de $f$ é a altura de um retângulo que tem a mesma integral no intervalo. Para $a<b$, $\displaystyle f_{\text{médio}}=\frac{\int_a^b f(x)\,dx}{b-a}$. Em $[0,3]$, a integral de $2x$ vale $9$, logo a média é $3$. Dividir pelo comprimento do intervalo produz uma quantidade na mesma unidade de $f$.`
      },
      {
        title: "Vazão, deslocamento e distância",
        text: String.raw`Se um tanque já tem $40$ litros e a vazão de entrada é $q(t)=3+2t$ litros por minuto, a variação após quatro minutos é $\displaystyle\int_0^4(3+2t)\,dt=12+16=28$ litros. O volume final é $40+28=68$ litros.
Se a velocidade é $v(t)=t-2$ para $0\le t\le3$, o trecho de $0$ a $2$ contribui com $-2$ unidades de deslocamento e o de $2$ a $3$ com $\displaystyle\frac{1}{2}$. O deslocamento líquido é $\displaystyle-\frac{3}{2}$ e a distância é $\displaystyle 2+\frac{1}{2}=\frac{5}{2}$. Os dois resultados atendem a perguntas diferentes.`
      },
      {
        title: "Volumes de revolução e integrais impróprias",
        text: String.raw`Ao girar em torno do eixo horizontal a região entre $y=x$ e esse eixo, de $0$ a $2$, a seção em $x$ é um disco de raio $x$. Integre sua área $\pi x^2$ para obter $\displaystyle V=\pi\int_0^2x^2\,dx=\frac{8\pi}{3}$ unidades cúbicas.
Para um intervalo com extremo infinito, calcule primeiro uma integral finita. Temos $\displaystyle\int_2^b\frac{1}{x^2}\,dx=\frac{1}{2}-\frac{1}{b}$. Ao fazer $b\to+\infty$, o resultado converge para $\displaystyle\frac{1}{2}$. Se o limite não for finito, a integral imprópria não converge.`
      }
    ]
  },
  "27": {
    intro: "Observe como diferentes tradições registraram procedimentos de medição, cálculo e demonstração. Ao traduzir uma técnica histórica para a notação atual, mantenha visíveis as convenções da época.",
    tip: "Em comparações históricas, diferencie uso, sistematização e difusão de uma técnica. Em transcrições sexagesimais, verifique qual posição corresponde às unidades.",
    sections: [
      {
        title: "Egito e escrita por frações unitárias",
        text: String.raw`Registros egípcios apresentam muitos cálculos de razões como somas de frações unitárias, cujos numeradores são $1$. Uma ilustração com notação atual é $\displaystyle\frac{7}{12}=\frac{1}{2}+\frac{1}{12}$. A primeira parcela vale $\displaystyle\frac{6}{12}$, por isso falta exatamente $\displaystyle\frac{1}{12}$. Os denominadores da decomposição são distintos.
Ao comparar essa decomposição com a escrita atual, observe que a mesma quantidade pode ser representada de maneiras equivalentes. A forma dos símbolos e a convenção de registro fazem parte da interpretação histórica.`
      },
      {
        title: "Babilônia, valor posicional e base sessenta",
        text: String.raw`Na numeração posicional sexagesimal babilônica, cada posição à esquerda vale sessenta vezes a seguinte. Com a convenção moderna em que o ponto e vírgula separa a parte inteira da fracionária, a transcrição $2;24,30$ representa $\displaystyle 2+\frac{24}{60}+\frac{30}{60^2}=2{,}4083\ldots$. Se $2,24,30$ representar três posições inteiras, o valor é $2\cdot60^2+24\cdot60+30=8670$. O contexto ajuda a estabelecer a ordem de grandeza da leitura.
Esse sistema ajuda a compreender divisões em base $60$, como graus, minutos e segundos de arco. Para converter $37^\circ 42'$ em graus decimais, use $\displaystyle 37+\frac{42}{60}=37{,}7$ graus. Somar como se $42$ fosse a parte decimal produziria uma medida diferente.
A base $60$ também determina quando reagrupar em operações. Some duas medidas angulares de $18^\circ47'38''$ e $7^\circ28'45''$. Comece pelos segundos. Como $38+45=83$, escreva $23''$ e leve $1'$ à coluna dos minutos. Então $47+28+1=76$ minutos, que se reagrupam em $1^\circ16'$. Somando os graus, $18+7+1=26$. O resultado é $26^\circ16'23''$. O princípio é o mesmo do transporte na adição decimal, mas o reagrupamento acontece ao atingir sessenta. Na subtração, tomar emprestado um grau acrescenta sessenta minutos, e tomar emprestado um minuto acrescenta sessenta segundos.
Uma questão pode pedir tanto a leitura posicional quanto uma operação como essa. Escreva a unidade sobre cada coluna. Assim, você consegue conferir que nenhuma parcela final de minutos ou segundos ficou igual ou superior a sessenta.`
      },
      {
        title: "China, Índia e procedimentos de cálculo",
        text: String.raw`A tradição chinesa de Os nove capítulos da arte matemática contém procedimentos de eliminação em arranjos de números. Uma ilustração moderna começa com $3x+2y=19$ e $x+2y=9$. Subtraindo a segunda equação da primeira, os termos em $y$ se cancelam, obtemos $2x=10$ e então $x=5$, $y=2$.
Na tradição indiana, as regras associadas a Brahmagupta tratam quantidades positivas e negativas incluindo a linguagem de fortunas e dívidas. Representadas hoje com sinais, uma fortuna de $13$ e uma dívida de $8$ somam $13+(-8)=5$. A escrita algébrica atual é uma ferramenta para compreender o procedimento em seu contexto.`
      },
      {
        title: "Dedução grega, medida e incomensurabilidade",
        text: String.raw`Nos Elementos de Euclides, definições, postulados e noções comuns dão o ponto de partida para demonstrações. Uma verificação em alguns desenhos ajuda a formular uma hipótese. Na demonstração dedutiva, o encadeamento explica por que a conclusão vale para todos os casos previstos nas hipóteses.
Em um problema de medida, um procedimento pode calcular o comprimento de uma diagonal com lados conhecidos. Para um retângulo de lados $5$ e $12$, obter $\sqrt{25+144}=13$ resolve aquele caso. Uma demonstração toma um triângulo retângulo qualquer, identifica as hipóteses sobre seus lados e justifica uma relação geral. Por exemplo, o argumento moderno por semelhança usa a altura à hipotenusa. Se os catetos são $a,b$, a hipotenusa é $c$ e suas projeções são $p,q$, a semelhança dá $a^2=cp$ e $b^2=cq$. Somando, obtemos $a^2+b^2=c(p+q)=c^2$, já que $p$ e $q$ compõem a hipotenusa.
O procedimento numérico produz uma medida. O argumento dedutivo permite entender por que o procedimento se aplica a todo triângulo retângulo e quais hipóteses devem estar presentes para usá-lo. A ilustração por semelhança expressa esse modo de raciocinar em notação atual.
Para a diagonal de um quadrado de lado $s$, Pitágoras dá $d^2=2s^2$, então $\displaystyle\frac{d}{s}=\sqrt2$. Se $\displaystyle \sqrt2=\displaystyle\frac{p}{q}$ em forma irredutível, então $p^2=2q^2$ e $p$ é par. Substituindo $p=2m$, conclui-se que $q^2=2m^2$, logo $q$ também é par. Isso contradiz a forma irredutível e mostra que lado e diagonal não têm uma unidade comum que caiba um número inteiro de vezes em ambos.
Nos métodos de medida associados a Arquimedes, polígonos inscritos e circunscritos fornecem limites para o comprimento de uma circunferência. Refinar a construção estreita os limites. O crivo associado a Eratóstenes usa uma ideia distinta, a de riscar múltiplos compostos para identificar primos.`
      },
      {
        title: "Álgebra, comércio, logaritmos e probabilidade",
        text: String.raw`Al-Khwarizmi sistematizou procedimentos para tipos de equações, acompanhados de justificativas geométricas. Uma ilustração de completar um quadrado é transformar $x^2+6x=16$ em $(x+3)^2=25$ ao somar $9$ a ambos os lados. A escrita simbólica deste exemplo é moderna.
O Liber Abaci de Leonardo de Pisa, conhecido como Fibonacci, ajudou a difundir na Europa latina a numeração indo-arábica e práticas de cálculo comercial. Séculos depois, as tabelas de logaritmos associadas a Napier facilitaram multiplicações porque $\log_a(uv)=\log_a u+log_a v$, para base e argumentos válidos. Descartes e Fermat relacionaram curvas e equações. Pascal e Fermat discutiram a divisão de prêmios em jogos interrompidos, considerando os resultados futuros possíveis.`
      },
      {
        title: "Cálculo, grafos, geometrias e infinito",
        text: String.raw`Newton e Leibniz desenvolveram métodos de cálculo ligados a problemas de movimento, tangentes e áreas. A notação de Leibniz $\int$ remete a uma soma, enquanto o ponto em $\dot x$ se associa à descrição do movimento em Newton. Hoje, $\displaystyle\frac{d}{dx}\int_0^x2t\,dt=2x$ ilustra a relação entre acumulação e taxa instantânea.
No problema das pontes de Königsberg, Euler representou regiões por vértices e pontes por arestas. Em um percurso que usa cada aresta uma vez, entradas e saídas se emparelham em cada vértice salvo, quando distintas, as extremidades. Outra mudança de perspectiva ocorre nas geometrias não euclidianas, que examinam o que se deduz ao modificar postulados. Na teoria dos conjuntos de Cantor, a bijeção $n\mapsto2n$ mostra que os naturais positivos e os pares positivos têm a mesma cardinalidade.`
      }
    ]
  },
  "28": {
    intro: "Leia situações de ensino procurando três pontos. Identifique o objetivo de aprendizagem, a evidência que a turma produziu e a decisão que o professor toma a partir dela.",
    tip: "A função da avaliação depende do uso da evidência. Observe se a decisão é conhecer os saberes prévios, ajustar o ensino durante a aprendizagem ou sintetizar o desempenho alcançado.",
    sections: [
      {
        title: "Avaliações diagnóstica, formativa e somativa",
        text: String.raw`A avaliação diagnóstica identifica conhecimentos prévios e dificuldades para orientar o planejamento. Antes de ensinar funções afins, a professora pode pedir interpretações de uma tabela de preços e usar as respostas para descobrir se a turma já distingue valor fixo de variação por unidade.
A avaliação formativa acompanha a aprendizagem e orienta intervenções e revisões. Durante a sequência, a professora percebe que vários estudantes tratam a taxa por quilômetro como valor inicial. Ela discute o que a tabela indica em zero quilômetro, pede uma revisão da solução e propõe outro caso para verificar a compreensão.
A avaliação somativa sintetiza o desempenho ao final de um período ou unidade, com critérios definidos. Uma tarefa sobre a mesma tabela pode cumprir uma função diferente em cada situação. Pergunte o que será feito com a evidência coletada.`
      },
      {
        title: "Instrumentos, critérios e evidências de aprendizagem",
        text: String.raw`Use um instrumento que permita observar o objetivo da atividade. Para avaliar como o estudante interpreta uma taxa, peça a leitura do gráfico e a justificativa em palavras. Uma rubrica pode descrever níveis de desempenho para identificar variáveis, explicar o significado da taxa e verificar a resposta no contexto.
Um portfólio fica mais informativo quando reúne versões de soluções, as devolutivas recebidas e justificativas das revisões. Uma autoavaliação pode pedir que a pessoa indique uma estratégia que passou a usar, mostre uma solução que evidencia esse avanço e indique o próximo aspecto que precisa desenvolver.`
      },
      {
        title: "Erros, devolutiva e reavaliação",
        text: String.raw`Se alguém calcula $\displaystyle\frac{1}{3}+\frac{1}{6}=\frac{2}{9}$, peça que represente as duas parcelas em tiras do mesmo comprimento. Uma terça parte equivale a dois sextos, de modo que a soma é $\displaystyle\frac{2}{6}+\frac{1}{6}=\frac{3}{6}=\frac{1}{2}$. A estimativa também ajuda, pois $\displaystyle\frac{2}{9}$ ficaria abaixo da maior parcela. Para verificar se a intervenção produziu aprendizagem, proponha uma soma com denominadores diferentes e peça uma justificativa.
Quando um estudante registra $26$ como duas unidades e seis dezenas, use material de base decimal para ligar a palavra dezena ao agrupamento de dez unidades. A intervenção ganha sentido se o aluno puder explicar o que mudou na representação e por que o valor permanece o mesmo ao trocar uma dezena por dez unidades.`
      },
      {
        title: "Conjectura, demonstração e contraexemplo",
        text: String.raw`Uma conjectura é uma afirmação investigada a partir de evidências. Em geometria dinâmica, o arraste pode sugerir uma propriedade dos pontos médios. Para demonstrar que o segmento que os une mede metade do terceiro lado em todo triângulo, use a semelhança dos triângulos correspondentes e justifique a razão entre os lados.
Para refutar “todo retângulo com perímetro $20$ tem a mesma área”, basta um par de dimensões que satisfaça a hipótese e produza áreas diferentes. Retângulos de lados $2$ e $8$ e de lados $4$ e $6$ têm o mesmo perímetro $20$ e áreas $16$ e $24$. Os exemplos aqui cumprem o papel lógico de contraexemplos.`
      },
      {
        title: "Resolução de problemas e modelagem",
        text: String.raw`No ensino por resolução de problemas, a turma pode começar com uma situação antes da fórmula formal. Uma entrega custa $\mathrm{R\$}\,8$ fixos mais $\mathrm{R\$}\,3$ por quilômetro. Peça que os estudantes comparem tabela, gráfico e expressão. A tabela mostra $8$ reais na coluna de zero quilômetro e cresce de $3$ em $3$. A expressão $C(x)=8+3x$ reúne essas informações.
Na modelagem, explicite quais variáveis e hipóteses descrevem a situação. Se dados reais indicarem acréscimos diferentes acima de certa distância, discuta a adequação de uma regra por trechos e valide as previsões com novos dados. Resolver a equação é uma etapa do processo, junto da interpretação e da validação do modelo.`
      },
      {
        title: "Calculadora, planilha, simulação e cultura",
        text: String.raw`Antes de usar a calculadora, a turma pode estimar que $19{,}7\cdot5{,}1$ deve ficar próximo de $100$. A estimativa oferece um critério para revisar erros de digitação e posição decimal. Na planilha, para uma sequência de saldos mensais, a referência ao saldo anterior deve acompanhar a cópia de cada linha. A referência à célula da taxa deve ficar absoluta se for a mesma taxa em todo o período.
Em uma simulação probabilística, compare frequências relativas em diferentes quantidades de ensaios e repetições. Na etnomatemática, convide os participantes de uma prática local a explicar seus próprios procedimentos, como identificar padrões em uma peça de tecelagem. Relacione sua linguagem a sequências ou simetrias escolares, preservando os propósitos e o contexto histórico da técnica.`
      }
    ]
  },
  "29": {
    intro: "Antes de operar, traduza o enunciado em uma relação matemática e registre as restrições. Nesta revisão, pratique a passagem de tabelas, gráficos descritos e situações de medida para expressões que possam ser verificadas.",
    tip: "No registro de correção, anote o primeiro passo em que o raciocínio se desviou. Revise se foi uma condição de domínio, uma unidade, uma base de porcentagem ou a interpretação de uma palavra.",
    sections: [
      {
        title: "Números, ciclos e conjuntos",
        text: String.raw`Para converter $x=0{,}5\overline{18}$ em fração, alinhe as caudas periódicas. Como $10x=5{,}1818\ldots$ e $1000x=518{,}1818\ldots$, a subtração dá $990x=513$. Assim, $\displaystyle x=\frac{513}{990}=\frac{57}{110}$. É possível conferir dividindo o numerador pelo denominador.
Para potências de $2$ módulo $5$, os restos positivos sucessivos são $2,4,3,1$ e se repetem. Como $27=4\cdot6+3$, o resto de $2^{27}$ é $3$. Para um produto cartesiano de conjuntos finitos, cada elemento do primeiro combina com todos os do segundo. Se $|B|=|A|+2$ e $|A\times B|=35$, resolva $n(n+2)=35$. Como $5\cdot7=35$, $|A|=5$ e $|B|=7$. Uma solução negativa da equação não representa cardinalidade.`
      },
      {
        title: "Domínio, imagem e composição",
        text: String.raw`Para $\displaystyle h(x)=\frac{\sqrt{10-2x}}{x-1}$, a raiz pede $x\le5$ e o denominador pede $x\ne1$. O valor $5$ é permitido, pois zera apenas o numerador. Em uma tabela nos pontos $-2,0,1,3$ com saídas $4,0,1,1$, a imagem é $\{0,1,4\}$. As duas ocorrências de $1$ mostram que essa função não é injetiva. Para decidir sobrejetividade, compare a imagem com o contradomínio declarado.
Se $f(t)=3t-4$ e $f(g(x))=6x+11$, então $3g(x)-4=6x+11$. Isolando, $g(x)=2x+5$. Para conferir, substitua em $f$: $3(2x+5)-4=6x+11$. Em uma composição, a saída da função interna precisa pertencer ao domínio da externa.`
      },
      {
        title: "Retas, comparação de planos e vértice",
        text: String.raw`Uma taxa fixa de serviço e um custo unitário constante dão uma função afim. Se uma tabela informa $26$ reais para duas unidades e $50$ reais para seis unidades, o custo por unidade é $\displaystyle\frac{50-26}{6-2}=6$ reais. Pela primeira linha, o custo fixo é $26-2\cdot6=14$ reais e o plano é $A(x)=14+6x$.
Se outro plano custa $B(x)=32+3x$, igualar resulta em $3x=18$ e $x=6$. Para $x>6$, o plano $B$ passa a custar menos por ter menor coeficiente angular. Com quantidade inteira, o primeiro valor é $7$. Para uma quadrática como $f(x)=2(x-4)^2+k$, o mínimo é $k$ em $x=4$, já que o quadrado é zero ali e positivo nos demais pontos. Se o problema informa mínimo $-3$, isso determina $k=-3$.`
      },
      {
        title: "Exponenciais, inequações e escalas logarítmicas",
        text: String.raw`Uma população que passa de $400$ para $576$ em dois períodos com fator constante satisfaz $400b^2=576$. Daí $b=1{,}2$, pois o fator é positivo. A taxa é $20\%$ por período. Em uma inequação como $\displaystyle \left(\frac{1}{3}\right)^x>\left(\frac{1}{3}\right)^4$, obtém-se $x<4$, já que a base entre zero e um faz a função decrescer.
No modelo $pH=-\log_{10}[H^+]$, se duas soluções têm concentrações $10^{-4}$ e $10^{-7}$, seus valores são $4$ e $7$. A primeira concentração é mil vezes a segunda. Em problemas que definem a diferença de magnitude como $\displaystyle\log_{10}\frac{A_2}{A_1}$, uma diferença de $2$ unidades representa razão de amplitudes $100$. Sempre use os argumentos e a base dados na fórmula da questão.`
      },
      {
        title: "Medidas, trigonometria e coordenadas",
        text: String.raw`Uma rampa mede $10$ m e forma ângulo de $30^\circ$ com o solo. A altura é o cateto oposto e vale $10\sin30^\circ=5$ m. A projeção horizontal é $10\cos30^\circ=5\sqrt3$ m. Identifique de onde o ângulo é medido antes de escolher a razão trigonométrica.
Em um triângulo com $A=(1,6)$, $B=(-2,0)$ e $C=(4,0)$, o ponto médio de $BC$ é $(1,0)$. A mediana de $A$ a esse ponto tem comprimento $6$. Para verificar qual é a mediana, primeiro encontre o ponto médio do lado oposto. Uma altura usa perpendicularidade, que pode produzir um ponto diferente em outros triângulos.
Para revestir uma parede de $9$ m² com placas de área $0{,}09$ m², a divisão fornece $100$ placas quando não há perdas e o revestimento é viável. Se o enunciado acrescentar $8\%$ de reserva sobre a quantidade calculada, são $108$ placas.`
      },
      {
        title: "Sequências, matriz, sistema e complexo",
        text: String.raw`Se uma PA tem $a_3=11$ e $a_8=31$, há cinco intervalos de índice, portanto a razão é $\displaystyle\frac{31-11}{8-3}=4$. O primeiro termo é $11-2\cdot4=3$. A soma dos oito primeiros é $\displaystyle\frac{8(3+31)}{2}=136$. Em uma PG com razão entre zero e um, a soma infinita usa $\displaystyle\frac{a_1}{1-q}$, porque a potência $q^n$ tende a zero.
Uma matriz com linhas $(k,2)$ e $(3,4)$ tem determinante $4k-6$. Ela é invertível para $\displaystyle k\ne\frac{3}{2}$. Se a matriz contiver os coeficientes de um sistema, a igualdade a zero pede análise das equações. Em complexos, $i^{2026}=-1$ porque o expoente deixa resto $2$ na divisão por $4$. O produto de $2-3i$ pelo conjugado $2+3i$ é $13$, o quadrado do módulo.`
      },
      {
        title: "Contagem, dados e finanças",
        text: String.raw`Escolher dois de seis professores e um de quatro estudantes para uma comissão dá $\binom62\binom41=60$ grupos. Se os dois professores ocuparem cargos diferentes, são $6\cdot5\cdot4=120$ resultados. Em $(2x+1)^4$, o coeficiente de $x^2$ é $\binom42\cdot2^2=24$, porque dois dos quatro fatores devem fornecer $2x$.
Se a taxa de atendimento de uma unidade é $80\%$ em $50$ casos e a de outra é $70\%$ em $150$ casos, o percentual conjunto é $\displaystyle\frac{40+105}{200}=72{,}5\%$. Se $\mathrm{R\$}\,1500$ rendem $2\%$ ao mês em regime composto por três meses, o saldo é $1500(1{,}02)^3=1591{,}812$ reais, arredondado para $\mathrm{R\$}\,1591{,}81$. Reconstrua o total em ambos os casos antes de interpretar a porcentagem.`
      }
    ]
  },
  "30": {
    intro: "Use esta síntese antes do simulado. Em cada problema, decida qual grandeza deve ser encontrada, escolha o modelo e confira a resposta por substituição, unidade ou estimativa.",
    tip: "Após o simulado, refaça uma questão de cada tipo de erro que apareceu. Explique por escrito o critério que permite decidir o primeiro passo.",
    sections: [
      {
        title: "Divisibilidade, razão e numeração",
        text: String.raw`Para formar o maior número de kits idênticos usando todas as $84$ fichas verdes e $126$ azuis, calcule o MDC. Como $126=84+42$ e $84=2\cdot42$, o MDC é $42$. Cada kit contém $\displaystyle\frac{84}{42}=2$ verdes e $\displaystyle\frac{126}{42}=3$ azuis. Confira se a pergunta pede a quantidade de kits ou a de fichas por kit.
No Crivo de Eratóstenes, risque os múltiplos compostos de cada primo até a raiz quadrada do limite. Até $30$, basta trabalhar com $2,3,5$, pois todo composto tem algum divisor primo até sua raiz quadrada. Em base sexagesimal, $2$ horas e $45$ minutos correspondem a $\displaystyle 2+\frac{45}{60}=2{,}75$ horas.
A contrapositiva de “se $P$, então $Q$” é “se $Q$ é falsa, então $P$ é falsa”. As duas afirmações são equivalentes porque uma implicação só falha quando a hipótese é verdadeira e a conclusão é falsa. Por exemplo, “se um inteiro é divisível por $12$, então é divisível por $3$” equivale a “se não é divisível por $3$, então não é divisível por $12$”. Inverter os papéis sem negar a hipótese e a conclusão daria a recíproca. Ela falha nesse caso, pois $9$ é divisível por $3$ e não por $12$.`
      },
      {
        title: "Classificação, relação inversa e equações",
        text: String.raw`A função $f(x)=(x-2)^2$ de $\mathbb R$ em $[0,+\infty)$ é sobrejetiva, pois todo $y\ge0$ tem pré-imagem $2+\sqrt y$. Ela não é injetiva nesse domínio, pois $1$ e $3$ dão a mesma saída. Quando se restringe o domínio a $[2,+\infty)$ e mantém o contradomínio, a mesma regra torna-se bijetiva, com inversa $f^{-1}(y)=2+\sqrt y$. A paridade, por sua vez, exige domínio simétrico e comparação de $f(x)$ com $f(-x)$.
O resto de dividir um polinômio por $x-r$ é $P(r)$. Se $P(x)=x^2+ax+1$ tem resto $13$ na divisão por $x-2$, temos $P(2)=5+2a=13$ e $a=4$. Em $\log_2(x-1)+\log_2(x+1)=3$, exija $x>1$. Da equação $x^2-1=8$ saem $x=3$ e $x=-3$, mas só $3$ pertence ao domínio.`
      },
      {
        title: "Escalas, áreas, volume e retas",
        text: String.raw`Se dois terrenos semelhantes têm áreas $49$ m² e $196$ m², a razão entre as áreas é $4$ e a razão entre os comprimentos é $\sqrt4=2$. Ao ampliar um sólido semelhante por fator linear $2$, o volume cresce por fator $2^3=8$. Em um cilindro vertical de raio $3$ dm, a queda de $2$ dm no nível corresponde a volume $\pi\cdot3^2\cdot2=18\pi$ dm³, equivalente a $18\pi$ litros.
De $x^2+y^2-6x+2y=6$, completar quadrados dá $(x-3)^2+(y+1)^2=16$. O centro é $(3,-1)$ e o raio é $4$. A reta pelos pontos $(1,8)$ e $(5,0)$ tem inclinação $\displaystyle\frac{0-8}{5-1}=-2$ e equação $y-8=-2(x-1)$. A inclinação negativa informa que a saída cai duas unidades para cada unidade de avanço horizontal.
Se dois lados de um triângulo medem $6$ e $10$ e o ângulo entre eles tem cosseno $\displaystyle\frac{3}{5}$, o seno é $\displaystyle\frac{4}{5}$, pois o ângulo é interno e seu seno é positivo. A área é $\displaystyle\frac{1}{2}\cdot6\cdot10\cdot\frac{4}{5}=24$ unidades quadradas.`
      },
      {
        title: "Álgebra, sistemas e complexos",
        text: String.raw`Em um evento há $40$ ingressos a $8$ ou $12$ reais e receita de $400$ reais. Se todos custassem $8$ reais, a receita seria $320$. Cada ingresso de $12$ acrescenta $4$, de modo que $\displaystyle\frac{400-320}{4}=20$ ingressos custaram $12$ reais. Pelo sistema, as equações são $x+y=40$ e $12x+8y=400$, com a mesma conclusão.
Para achar $(AB)_{23}$, pegue a segunda linha de $A$ e a terceira coluna de $B$. Se forem $(2,-1,4)$ e coluna $(1,3,5)$, o produto é $2-3+20=19$. Já em um quociente complexo, por exemplo $\displaystyle\frac{1+3i}{2-i}$, multiplique pelo conjugado $2+i$ no numerador e denominador. O resultado é $\displaystyle\frac{-1+7i}{5}$.`
      },
      {
        title: "Sequências, capitalização e tarifas",
        text: String.raw`Se um objeto cai inicialmente de $12$ m e cada ressalto chega à metade da altura anterior, a primeira queda contribui uma vez. As alturas seguintes $6,3,1{,}5,\ldots$ contribuem duas vezes, pela subida e descida. A soma delas é $\displaystyle\frac{6}{1-\frac{1}{2}}=12$ m, então o percurso total é $12+2\cdot12=36$ m.
Para saber em quantos meses $\mathrm{R\$}\,500$ chegam a $\mathrm{R\$}\,665{,}50$ a $10\%$ ao mês, divida os capitais. O fator $1{,}331$ é $1{,}10^3$, então são três meses. Em desconto comercial simples de $2\%$ ao mês por dois meses sobre um título de $\mathrm{R\$}\,750$, descontam-se $30$ reais e chegam $720$ reais, antes de tarifas.
Se uma tabela de tributação cobra $10\%$ apenas sobre o que excede $2000$ reais até $3000$ reais e $20\%$ sobre a parte seguinte, uma base de $3500$ reais gera $0{,}10\cdot1000+0{,}20\cdot500=200$ reais de tributo nessas duas faixas. Observe se a tabela define cobrança sobre cada parcela ou uma regra de alíquota e dedução.`
      },
      {
        title: "Contagem, estatística e probabilidade",
        text: String.raw`Fixada uma letra M inicial em MAMAMA, restam dois M e três A. Trate as cinco posições como distintas e divida pelas trocas internas de letras iguais. Isso dá $\displaystyle\frac{5!}{2!\,3!}=10$ anagramas. Em uma comissão, a escolha de pessoas é indiferente à ordem desde a definição do resultado.
Nos dados $1,3,3,8$, a média é $\displaystyle\frac{15}{4}=3{,}75$, a mediana é $3$ e a moda é $3$. Se as medidas passam por $Y=2X+1$, a média passa a $8{,}5$ e a variância passa a quatro vezes a original. Na leitura de tabelas, faça a ordenação ou use acumuladas antes de buscar as posições da mediana. A frequência relativa é a proporção de registros de uma categoria no total. No mesmo conjunto de quatro dados, o valor $3$ tem frequência absoluta $2$ e frequência relativa $\displaystyle\frac{2}{4}=50\%$.
Em um sorteio uniforme de fichas numeradas de $1$ a $16$, se já se sabe que o número é par, o universo tem oito fichas. Entre elas, só $2$ é primo. Portanto, a probabilidade condicional é $\displaystyle\frac{1}{8}$. O denominador deve representar apenas os resultados ainda possíveis sob a condição.`
      },
      {
        title: "Cálculo e evidências de aprendizagem",
        text: String.raw`Em $\displaystyle\lim_{x\to6}\frac{x^2-36}{x-6}$, fatore e simplifique a $x+6$ para $x\ne6$. O limite é $12$. Para maximizar o produto de duas parcelas não negativas que somam $20$, modele $P(x)=x(20-x)$ em $[0,20]$. A derivada $20-2x$ é positiva antes de $10$ e negativa depois. O produto máximo é $100$, com parcelas iguais. Comparar com os extremos $0$ e $20$ confirma o resultado.
Uma população de $80$ indivíduos cresce à taxa $P'(t)=2t+5$ por dia. Em quatro dias, o acréscimo é $\displaystyle\int_0^4(2t+5)\,dt=16+20=36$ indivíduos no modelo, chegando a $116$ ao somar o valor inicial.
Em uma atividade de ensino, se a turma resolve o limite por substituição e considera zero dividido por zero como zero, peça que compare valores próximos e use a fatoração para justificar seu comportamento. Em seguida, proponha outro caso para verificar se a distinção entre valor no ponto e limite foi compreendida. O uso da resposta para ajustar a aprendizagem caracteriza a avaliação formativa.`
      }
    ]
  }
};
