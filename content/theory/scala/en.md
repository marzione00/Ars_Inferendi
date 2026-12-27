# lettura

### Two kinds of memory

The memory required by a language model is divided into a fixed part, which contains the weights, and a part proportional to the conversations open. If the model has $N$ weights each written with $b$ binary digits, and if every position read leaves $m$ bytes in store, $c$ conversations of length $n$ need

$$S = \frac{N b}{8} + c\, n\, m$$ {#memoria-totale}

bytes. The chapter examines one after another the factors of (@memoria-totale) and the means of reducing them. The number $N$ is fixed by the shape of the network, $m$ by the way in which keys and values are kept, $b$ by the precision with which the numbers are written.

### How many distinct models

The first part of (@memoria-totale) also has a statistical meaning. With $N$ weights of $b$ digits at most $2^{Nb}$ different models can be written, and training chooses one of them. Learning theory links the breadth of this choice to the confidence that can be placed in the results obtained on the examples already seen.

:::teorema{#limite-occam} Gap between observed error and expected error
Let $\mathcal{H}$ be a finite set of rules that answer yes or no, and let $M$ examples be drawn independently from the same distribution. The probability that for some rule the mean error on the examples differs from the expected error by more than $\varepsilon$ does not exceed $2\,|\mathcal{H}|\, e^{-2M\varepsilon^2}$.
:::

:::dimostrazione
For a fixed rule Hoeffding’s inequality bounds the probability of a gap greater than $\varepsilon$ by $2 e^{-2M\varepsilon^2}$. The event that the gap occurs for at least one rule is the union of $|\mathcal{H}|$ events, and the probability of a union does not exceed the sum of the probabilities ([Murphy I, § 5.4.4.1]({{fonte:murphy1}})).
:::

Setting $|\mathcal{H}| = 2^{Nb}$ one finds that, to keep the gap within $\varepsilon$ with probability at least $1 - \delta$, it is enough to have

$$M = \frac{N b \ln 2 + \ln(2/\delta)}{2 \varepsilon^2}$$ {#esempi-necessari}

examples. The number grows in proportion to the memory occupied by the weights. For the little GPT, with 18,560 weights of sixteen digits, $\varepsilon = 0.1$ and $\delta = 0.05$, the formula (@esempi-necessari) requires about 10.3 million of them, while the machine learnt from twenty-eight sentences. The theorem supplies a sufficient condition, which holds for every distribution and for the worst rule, and a particular machine can succeed with much less if the structure of the network agrees with that of the data. The inequality explains, however, why reducing the digits of a weight, the operation with which the chapter ends, has a favourable effect on the confidence in the predictions as well.

# laboratorio

### The number of the weights

:::proposizione{#conto-pesi} Weights of a causal model
A model with a vocabulary of $V$ entries, vectors of $d$ coordinates, $L$ blocks and inner networks that widen the vector $r$ times has, neglecting the normalisations and the constant terms,

$$N = V d + L\,(4 + 2r)\, d^2$$ {#pesi-modello}

weights, if the table of the words also serves for the output.
:::

:::dimostrazione
The table has $V$ rows and $d$ columns. In every block the tables of queries, keys, values and output of the attention have $d^2$ elements each, whatever the [number of heads](../transformer/#def-teste). The inner network has a matrix of $d$ rows and $rd$ columns and one with the dimensions exchanged, for a total of $2r d^2$ elements.
:::

With $r = 4$, the most common value, the coefficient in (@pesi-modello) is 12. The second term prevails over the first when $V < 12 L d$: for the same number of weights one can double the width by reducing the number of blocks to a quarter. Two thirds of the weights of every block belong to the inner network.

### The number of operations

:::proposizione{#fattore-sei} The factor six
Processing a token during training requires about $6N$ operations, if only the products between the vector of the token and the tables of weights are counted.
:::

:::dimostrazione
Let $W$ be a table with $p$ rows and $q$ columns. On the way forward one computes $\mathbf{y} = \mathbf{x} W$, with $pq$ multiplications and as many additions. On the way back the derivative $\mathbf{\delta}$ of the loss with respect to $\mathbf{y}$ is known, and from it one obtains the derivative with respect to $W$, which is $\mathbf{x}^\top \mathbf{\delta}$, and that with respect to $\mathbf{x}$, which is $\mathbf{\delta} W^\top$. Each requires $pq$ multiplications and $pq$ additions. In all there are $6pq$ operations for every table, and summing over the tables one obtains $6N$.
:::

For the model of the estimate and a hundred million tokens the operations are about 4.4 million billion ([Kaplan and others, 2020]({{fonte:arxiv2001_08361}})). The count neglects the comparisons between positions. For a sequence of $n$ tokens every block computes the products $Q K^\top$ and $A V$, which cost $2 n^2 d$ operations each. Taking into account the way back, which triples the expense, and dividing by $n$, every token accounts for

$$12\, L\, n\, d$$ {#confronti-token}

operations. Comparing (@confronti-token) with the term of the blocks, $6 \cdot 12 L d^2$, one sees that the comparisons equal the rest of the work when $n = 6d$. For the model of the estimate this happens at 1,536 positions; with longer texts the expense is dominated by the number of pairs. The causal mask halves the useful comparisons and doubles the length at which the two are equal, if the program avoids computing those that will be discarded.

### How to divide the expense

A larger model predicts better, and so does one trained on more text. Since the total expense for $T$ tokens is $C = 6NT$, an increase in $N$ is paid for with a decrease in $T$. The same authors observed that the loss decreases according to power laws, and [Hoffmann and others (2022)]({{fonte:arxiv2203_15556}}) described it by the formula

$$\ell(N, T) = E + \frac{A}{N^{\alpha}} + \frac{B}{T^{\beta}},$$ {#legge-scala}

in which $E$ represents the uncertainty of the text itself and the other two terms what is lost because the model and the register are finite.

:::proposizione{#ripartizione} Division of the expense
If the loss follows (@legge-scala) and the expense $C = 6NT$ is fixed, the loss is smallest when

$$\frac{\alpha A}{N^{\alpha}} = \frac{\beta B}{T^{\beta}},$$ {#equilibrio-spesa}

and as the expense grows one has $N \propto C^{\beta/(\alpha + \beta)}$ and $T \propto C^{\alpha/(\alpha + \beta)}$.
:::

:::dimostrazione
Set $u = \ln N$ and $v = \ln T$, with $u + v$ constant. The loss becomes $E + A e^{-\alpha u} + B e^{-\beta v}$, a convex function of $u$ when $v$ is expressed by means of $u$. Setting the derivative to zero one has $-\alpha A e^{-\alpha u} + \beta B e^{-\beta v} = 0$, which is (@equilibrio-spesa). It follows that $T^{\beta} \propto N^{\alpha}$, and substituting in the expense one obtains the two exponents.
:::

If the two exponents are equal, model and register must grow in the same proportion, and this is the conclusion reached by the authors of 2022 on the basis of more than four hundred training runs. The law (@legge-scala) is a description of measurements made over a certain range, without a proof, and the proposition inherits its limits.

:::esempio{#preventivo-otto-blocchi} The estimate for eight blocks
<div class="sheet"><table><thead><tr><th scope="col">Part</th><th scope="col">Weights</th><th scope="col">Space at 16 bits</th></tr></thead><tbody><tr><th scope="row">Table of the words</th><td>1,048,576</td><td>2 MiB</td></tr><tr><th scope="row">Attention</th><td>2,097,152</td><td>4 MiB</td></tr><tr><th scope="row">Inner networks</th><td>4,194,304</td><td>8 MiB</td></tr><tr><th scope="row">Total</th><td>7,340,032</td><td>14 MiB</td></tr></tbody></table></div>

One MiB is $1024 \cdot 1024$ bytes. The calculation neglects the normalisations and the constant terms. During training the intermediate outputs, the slopes and the memory of the optimiser are needed as well.
:::

# posizione

### What is asked of the place

The defect discovered with the [sentence that was too long](../gpt/#limiti) depended on a table that assigns to every place a row independent of the others. One would like the comparison between two words to depend on their distance, and to remain the same when the whole sentence is shifted. The request can be expressed precisely. Apply to the query of place $i$ and to the key of place $j$ a matrix that depends on the place, respectively $U_i$ and $U_j$, and compute the scalar product of the two results.

:::teorema{#rotazioni-necessarie} Rotations as the only choice
Let $U_0 = I, U_1, U_2, \ldots$ be square matrices of order $d$. The product $(U_i \mathbf{q}) \cdot (U_j \mathbf{k})$ depends on $i$ and $j$ only through the difference $j - i$, for every pair of vectors $\mathbf{q}$ and $\mathbf{k}$, if and only if there exists an orthogonal matrix $R$ such that $U_i = R^i$.
:::

:::dimostrazione
If $U_i = R^i$ with $R$ orthogonal, one has $U_i^\top U_j = R^{-i} R^{j} = R^{j - i}$, and the product is $\mathbf{q}^\top R^{j-i} \mathbf{k}$. Conversely, if the product depends only on the difference for all vectors, the matrix $U_i^\top U_j$ is a function of $j - i$, and can be denoted by $S_{j-i}$. For $i = 0$ one finds $U_j = S_j$. For $j = i$ one finds $U_i^\top U_i = S_0 = U_0 = I$, and hence every $U_i$ is orthogonal. Then $U_{i+1} = U_i\, U_i^\top U_{i+1} = U_i S_1$, whence $U_i = S_1^i$. Set $R = S_1$.
:::

A real orthogonal matrix reduces, in a suitable basis, to rotations of independent planes and to possible changes of sign. The choice of Su and his colleagues, which divides the coordinates two by two and makes each pair rotate at its own speed, is therefore the general form of the solutions, up to a change of basis that the tables of queries and keys can absorb.

:::proposizione{#conto-distanza} The score with rotations
Let $\theta_1, \ldots, \theta_{d/2}$ be the speeds of the $d/2$ pairs. If $\rho_t$ and $\varphi_t$ denote the product of the lengths and the angle between the components of $\mathbf{q}$ and $\mathbf{k}$ in pair $t$, the score between positions $i$ and $j$ is

$$\sum_{t=1}^{d/2} \rho_t \cos\left(\varphi_t + (j - i)\theta_t\right).$$ {#somma-coseni}
:::

:::dimostrazione
In every plane the scalar product of two vectors is the product of their lengths and the cosine of the angle between them. The rotation preserves the lengths and adds to the angle the quantity $j\theta_t - i\theta_t$.
:::

With a single speed of 30 degrees the sum (@somma-coseni) takes the same value again every twelve places, and two distances that differ by twelve are indistinguishable. Several different speeds postpone the repetition, as happens with the hands of a clock, of which one alone is not enough to tell the time. The theorem ensures invariance under shifts and promises nothing about distances never met: for them (@somma-coseni) takes well-defined values, over which training has exercised no control.

# cache

### Why the store is enough

The procedure rests on the [causality of the stack of layers](../transformer/#protezione-vale-tutti). When a token is added at the end the vectors of the preceding positions remain unchanged in every layer, and with them their keys and their values. The new position needs its own query, which is computed, and all the keys and values, which are in store. The result coincides with that of a complete reading.

:::proposizione{#pareggio-cache} Memory of a conversation
A model with $L$ blocks and vectors of $d$ coordinates, which writes numbers with $\beta$ bytes, stores $m = 2 L d \beta$ bytes per position. If the weights, written with the same precision, are counted by (@pesi-modello) with $r = 4$, a conversation occupies as much as the weights at the length

$$n^{*} = \frac{V}{2L} + 6d.$$ {#lunghezza-pareggio}
:::

:::dimostrazione
Every block stores a key and a value, and the coordinates of the heads added together are $d$ for each of the two. Equating $2 L d \beta\, n$ to $\beta (V d + 12 L d^2)$ and dividing by $2 L d \beta$ one has the thesis.
:::

For the model of the estimate the formula (@lunghezza-pareggio) gives $4096/16 + 6 \cdot 256 = 1792$ positions. The term that prevails is $6d$, the same value at which the comparisons between positions equal the rest of the calculation: beyond a few thousand positions, both the time and the space of a model of this width are spent on the past of the conversation.

### The price of a fixed memory

A recurrent network instead keeps a state of constant size. One may ask whether attention too admits a similar form. The answer is affirmative when the exponential of the score is replaced by the product of two positive functions, one of the query and one of the key ([Murphy I, § 15.6.4]({{fonte:murphy1}})).

:::proposizione{#attenzione-ricorrente} Attention with constant memory
Let $\phi$ be a vector-valued function with $M$ positive coordinates, and let the weights $a_{ij}$ be proportional to $\phi(\mathbf{q}_i) \cdot \phi(\mathbf{k}_j)$ for $j \le i$. The output at position $i$ can be computed knowing only the sums

$$G_i = \sum_{j \le i} \phi(\mathbf{k}_j)^\top \mathbf{v}_j, \quad \mathbf{g}_i = \sum_{j \le i} \phi(\mathbf{k}_j),$$ {#stato-lineare}

which are updated by one addition at every new token.
:::

:::dimostrazione
The numerator of the output is $\sum_{j \le i} (\phi(\mathbf{q}_i) \cdot \phi(\mathbf{k}_j))\, \mathbf{v}_j = \phi(\mathbf{q}_i)\, G_i$, and the denominator is $\phi(\mathbf{q}_i) \cdot \mathbf{g}_i$. Both depend on the past through the two sums.
:::

The state (@stato-lineare) has a size independent of the length of the text, and the loss that follows from it is inevitable.

:::proposizione{#memoria-finita} Capacity of a state
A procedure that summarises every text of $n$ tokens in a state of $B$ binary digits can return the text exactly only if $B \ge n \log_2 V$.
:::

:::dimostrazione
The possible texts are $V^n$ and the states at most $2^B$. If $2^B < V^n$ two different texts have the same state, and no rule can return both.
:::

The store of keys and values, which grows in proportion to $n$, is therefore the condition for every word of the past to be recalled exactly. The bound of [@memoria-finita] is however much lower than what the machine occupies: in the model of the estimate a token is worth twelve binary digits, and its store contains 65,536. The gap measures how much space could be saved, and justifies the attempts described in the next section.

:::esempio{#byte-posizione} The bytes of a position
Every position leaves a key and a value in each head of each block. With 16 coordinates, two heads, two blocks and two bytes per number the result is $2 \cdot 16 \cdot 2 \cdot 2 \cdot 2 = 256$ bytes. For the model of the estimate they are $2 \cdot 256 \cdot 8 \cdot 2 = 8192$, that is 8 KiB per position. After 1,792 positions the conversation takes up as much as the weights.
:::

# gruppi

### What is reduced and what remains

With $H$ query heads and $g$ registers, each shared by $H/g$ heads, the store is reduced in the ratio

$$\frac{m_g}{m_H} = \frac{g}{H},$$ {#rapporto-gruppi}

and in the same proportion the tables of keys and values are reduced, which pass from $2d^2$ to $2d^2 g/H$ weights per block. With eight heads, twelve blocks, 1,024 positions, 64 coordinates per head and two bytes per number the whole store is $2 \cdot 8 \cdot 12 \cdot 1024 \cdot 64 \cdot 2$ bytes, that is 24 MiB, and (@rapporto-gruppi) gives 6 MiB for two registers and 3 for one.

The heads of the same group compare different queries with the same keys, and derive different distributions from them. Their outputs are however means of the same values, and all lie in the convex set that these generate. Two heads with separate registers can look for the same sheet and read different things in it; two heads of the same group, when they assign the same weights, necessarily read the same thing. The loss of capacity is therefore real, and only training can tell how much it weighs on a given task. [Ainslie and others (2023)]({{fonte:arxiv2305_13245}}) measured it on large models, finding for intermediate groups a quality close to that of separate registers.

The number of pairs can also be reduced by limiting the sheets that are visible. If every position reads only the $w$ most recent ones the store stops growing beyond $w$ and the comparisons pass from $n^2/2$ to about $nw$, at the price of making what is further away unreachable in a single layer ([Murphy I, § 15.6.1]({{fonte:murphy1}})). With $L$ layers stacked, information can travel $L(w - 1)$ places, as in a convolutional network.

# esperti

### From a mixture of predictions to a working shift

The idea of entrusting different cases to different models is older than deep networks. In a **mixture of experts** the probability of the answer $y$ to the input $x$ is

$$p(y ∣ x) &= \sum_{k=1}^{K} g_k(x)\, p_k(y ∣ x) \\
g(x) &= \softmax(f(x)),$$ {#mescolanza}

where $p_k$ is the prediction of expert $k$ and the weights $g_k$, produced by a network called the gate, depend on the input ([Murphy I, § 13.6.2]({{fonte:murphy1}})). The model is suited to problems in which several plausible answers correspond to the same input, which a single expert would confuse in a meaningless mean. If only the expert with the greatest weight is computed one obtains a conditional computation, in which the work depends on the input.

In language models the mixture (@mescolanza) is applied to the outputs of the inner networks, instead of the final probabilities. If $S(\mathbf{x})$ is the set of the $m$ experts with the highest score, the output is

$$\mathbf{y} = \sum_{k \in S(\mathbf{x})} \frac{g_k(\mathbf{x})}{\sum_{l \in S(\mathbf{x})} g_l(\mathbf{x})}\, E_k(\mathbf{x}).$$ {#esperti-scelti}

If the common parts have $N_0$ weights and every expert has $N_1$, the space occupied is proportional to $N_0 + K N_1$ and the work per token to $N_0 + m N_1$. The advantage lies in being able to increase $K$ without increasing the work.

### The balance of the shifts

The derivative of (@esperti-scelti) with respect to the weights of an excluded expert is zero, and an expert seldom called receives few corrections, improves less and is called even less. Imbalances therefore tend to grow, if training does not oppose them. Their effect on time is easily computed when the experts work in parallel.

:::proposizione{#turni} Cost of an imbalance
If $n$ tokens require $m$ experts each and expert $k$ receives $c_k$ calls, with the experts in parallel the time is proportional to $\max_k c_k$, which is not less than $nm/K$. Equality holds only if all receive the same number of calls.
:::

:::dimostrazione
The sum of the $c_k$ is $nm$, and the maximum of $K$ numbers is not less than their mean, with equality only when the numbers are equal.
:::

In the six tokens of the laboratory the calls are 4, 1 and 1. The time is that of four calls, twice the two that a uniform division would have required. The entropy of the distribution of the calls, 1.252 bits against the $\log_2 3 \approx 1.585$ of the uniform division, sums up the imbalance in a single number, and it is a quantity that can be added to the loss in order to correct it.

# precisione

### The rounding error

Suppose that numbers between $-w$ and $w$ are to be written with $b$ binary digits. With a symmetrical scale one has the integers from $-(2^{b-1} - 1)$ to $2^{b-1} - 1$, and the distance between two marks is

$$\Delta = \frac{w}{2^{b-1} - 1}.$$ {#passo-scala}

:::proposizione{#errore-arrotondamento} Mean square error
If in the interval of width $\Delta$ around a mark the numbers to be rounded are uniformly distributed, the rounding error has zero mean and variance $\Delta^2/12$.
:::

:::dimostrazione
The error $\epsilon$ is uniform between $-\Delta/2$ and $\Delta/2$. Its mean is zero by symmetry, and the variance is

$$\frac{1}{\Delta} \int_{-\Delta/2}^{\Delta/2} \epsilon^2\, d\epsilon = \frac{1}{\Delta} \cdot \frac{2}{3} \left(\frac{\Delta}{2}\right)^3 = \frac{\Delta^2}{12}.$$
:::

The hypothesis of uniformity is plausible when the marks are dense with respect to the variations in the density of the numbers, a condition called high resolution ([Polyanskiy and Wu, § 24.1.1]({{fonte:polyanskiyWu}})). By (@passo-scala) every digit added roughly halves $\Delta$ and divides the square error by four, which in the logarithmic scale of engineers is 6.02 decibels per digit.

The prediction can be compared with the little GPT. The 832 weights of the output table have a greatest absolute value of 0.504. The ratio between the root of the mean square error measured and the value $\Delta/\sqrt{12}$ is 0.997 with eight digits, 0.967 with four and 1.082 with two. The formula remains accurate even where the hypothesis that justifies it has become untenable, since with two digits there are only three marks.

### From the error on the weights to the error on the scores

:::proposizione{#errore-punteggio-quantizzato} Error on a score
Let $z = \mathbf{h} \cdot \mathbf{u}$ be a score, and let the rounding errors of the coordinates of $\mathbf{u}$ be independent, with zero mean and variance $\Delta^2/12$. The error on $z$ has zero mean and standard deviation $|\mathbf{h}|\, \Delta / \sqrt{12}$.
:::

:::dimostrazione
The error is $\sum_t h_t \epsilon_t$. By independence its variance is $\sum_t h_t^2\, \Delta^2/12$.
:::

The vector $\mathbf{h}$ comes out of a [normalisation](../transformer/#def-layernorm), and its length is exactly $\sqrt{32}$. With four digits the standard deviation of a score is 0.118, and it alters a probability by a factor close to 1.12. With two digits it rises to 0.823, and the typical factor is 2.28. The loss remains almost unchanged as long as the error on the scores is small with respect to their differences, and grows abruptly when it becomes of the same order: from 1.578 bits per token one passes to 1.585 with four digits and to 2.003 with two.

### Unequal marks

If the numbers to be written are more frequent around zero, it is convenient to place the marks more densely in that region. Denoting by $p$ the density of the numbers, Panter and Dite showed that at high resolution the best density of the marks is proportional to $p^{1/3}$ ([Polyanskiy and Wu, § 24.1.4]({{fonte:polyanskiyWu}})). The advantage disappears if the integers thus obtained are then compressed with a code of variable length, since in that case equidistant marks are optimal in the limit of high resolution ([§ 24.1.5]({{fonte:polyanskiyWu}})). In models one usually prefers a uniform scale for every group of weights, which adapts $\Delta$ to the greatest value of the group and preserves the simplicity of calculation with integers.

### When the two accounts can be added

The bits of memory and those of prediction have the same unit and different meanings. Their sum acquires a precise sense if one establishes how many tokens the model will have to deal with. Transmitting to a receiver the weights and then $T$ tokens compressed with the model costs in all

$$N b + T\, \ell(b)$$ {#descrizione-totale}

digits, where $\ell(b)$ is the loss with weights of $b$ digits. It is the criterion of the shortest description, and the best precision is the one that minimises (@descrizione-totale) ([MacKay, § 28.3]({{fonte:mackay}})).

:::proposizione{#precisione-ottima} Optimal precision
If as an effect of rounding the loss increases by $\kappa\, 4^{-b}$, the total (@descrizione-totale) is smallest for

$$b^{*} = \frac{1}{2} \log_2 \frac{2 \kappa \ln 2 \cdot T}{N}.$$ {#cifre-ottime}
:::

:::dimostrazione
The derivative of $Nb + T\kappa\, 4^{-b}$ with respect to $b$ is $N - T \kappa \ln 4 \cdot 4^{-b}$. Setting it to zero one has $4^{b} = 2\kappa \ln 2 \cdot T/N$. The second derivative is positive, and the point is a minimum.
:::

The hypothesis on the loss follows from the preceding propositions: near a minimum the loss grows with the square of the errors on the weights, and these have variance proportional to $4^{-b}$. According to (@cifre-ottime) every time the use of the model quadruples it is convenient to add one digit to all the weights. For the output table alone the comparison can be made directly. Passing from four to two digits one saves 208 bytes, that is 1,664 bits, and loses 0.418 bits per token: the coarser table is convenient for texts that do not exceed 3,984 tokens.

:::esempio{#griglia-quattro-cifre} A grid with four digits
With four binary digits the fifteen whole numbers from −7 to 7 are used. If the largest weight is 0.7, the marks are $0.7/7 = 0.1$ apart, and the weight 0.23 becomes the whole number 2. A hundred weights take up 400 bits, plus the 32 of the scale. A single very large weight widens the marks for all. For this reason many scales are preferred, one for each group of weights, and the space to write them is paid for.
:::
