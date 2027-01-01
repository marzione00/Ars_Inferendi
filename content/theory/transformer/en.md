# lettura

### The path of information

In [the translator of Bahdanau and his colleagues](../memoria/#attenzione) the second network could consult all the states of the first. The paper of 2017 retains the consultation and dispenses with recurrence. To judge what is gained one must compare the paths that information travels in the two architectures.

Consider a sequence of $n$ tokens and represent the one in place $i$ by a row vector $\mathbf{x}_i$ of $D$ coordinates. A recurrent network computes the states $\mathbf{h}_i = f(\mathbf{h}_{i-1}, \mathbf{x}_i)$ one after another. The contribution of state $j$ to state $i$ passes through $i - j$ applications of the same function, and by the chain rule the corresponding derivative is a product of as many matrices, with the larger indices on the left:

$$\frac{\partial \mathbf{h}_i}{\partial \mathbf{h}_j} = \prod_{l=j+1}^{i} \frac{\partial \mathbf{h}_l}{\partial \mathbf{h}_{l-1}}.$$ {#catena}

As we saw in the [previous chapter](../memoria/#attenuazione-esplosione-limite), as the product (@catena) grows longer the returning signal may dwindle to nothing or grow without limit. When one position is allowed to read another, attention connects them in a single step, however far apart the two words may be.

### The cost of the direct connection

The price of the shorter path is measured by counting the pairs. If every position consults itself and those that precede it, position $i$ is entitled to $i$ comparisons, and in all there are

$$\sum_{i=1}^{n} i = \frac{n(n+1)}{2}.$$ {#coppie}

For the four scribes the sum is ten and for a thousand words 500,500. Each comparison is a scalar product between vectors of $d$ coordinates, and the work of the comparisons therefore grows as $n^2 d$. A recurrent network multiplies, at every step, a state of $d$ coordinates by a matrix of order $d$, and its work grows as $n d^2$. A convolutional network, which combines $k$ adjacent positions at a time, requires an amount proportional to $k n d^2$, and must stack layers until two distant words fall within the same window ([Murphy I, § 15.5.5]({{fonte:murphy1}}), which takes up table 1 of [Vaswani and others]({{fonte:arxiv1706_03762}})). For the same width, the ratio of the work of the comparisons to that of the recurrent network therefore grows as $n/d$. When $n$ is of the order of $d$ the two terms are comparable. To say where the balance tips one would also have to count the constants and the projections that prepare the comparison.

The difference that matters most in practice concerns the order of the operations. In a recurrent network state $i$ can be computed only when state $i - 1$ is known, and $n$ successive steps are needed even with an unlimited number of processors. If the whole sentence is already on the table, the products counted by (@coppie) are independent of one another. All ten, or all 500,500, can be started together if there are enough hands.

# laboratorio

### Three projections of the same vector

Let the $n$ vectors be arranged as the rows of a matrix $X$ with $n$ rows and $D$ columns.

:::definizione{#def-qkv} Query, key and value
Let $W_Q$ and $W_K$ be two matrices of parameters with $D$ rows and $d$ columns, and $W_V$ a matrix of parameters with $D$ rows and $d_v$ columns. The rows of the matrices

$$Q = X W_Q, \quad K = X W_K, \quad V = X W_V$$

are called queries, keys and values.
:::

The three tables are common to all positions, and the number of their elements, $D(2d + d_v)$, is independent of the length of the sequence. The comparison between position $i$ and position $j$ is the scalar product of the query of the first with the key of the second, divided by a constant that will be justified in the next section. Substituting the definitions gives

$$s_{ij} = \frac{\mathbf{q}_i \cdot \mathbf{k}_j}{\sqrt{d}} = \frac{1}{\sqrt{d}}\,\mathbf{x}_i\, W_Q W_K^\top\, \mathbf{x}_j^\top.$$ {#bilineare}

The last expression shows that the score is a bilinear form of the two input vectors, identified by the matrix $B = W_Q W_K^\top$ alone, which is square, of order $D$ and of rank not greater than $d$. The factorisation limits to $d$ the number of directions along which two words can be compared and reduces the parameters from $D^2$ to $2Dd$, with an actual saving when $d$ is smaller than $D/2$.

### Why queries and keys have different tables

Setting $W_Q = W_K$ would save one table. The following proposition establishes what limitation would result.

:::proposizione{#tabelle-uguali} Effect of two equal tables
If $W_Q = W_K$ the matrix of the scores is symmetric, and for every pair of positions

$$s_{ij} \le \max(s_{ii}, s_{jj}).$$ {#diagonale}
:::

:::dimostrazione
The hypothesis implies $\mathbf{q}_i = \mathbf{k}_i$, and hence $s_{ij} = \mathbf{q}_i \cdot \mathbf{q}_j / \sqrt{d} = s_{ji}$. Expanding the square of the distance between two queries, which cannot be negative, one has

$$0 \le |\mathbf{q}_i - \mathbf{q}_j|^2 = |\mathbf{q}_i|^2 + |\mathbf{q}_j|^2 - 2\,\mathbf{q}_i \cdot \mathbf{q}_j,$$

that is $s_{ij} \le (s_{ii} + s_{jj})/2$. The mean of two numbers does not exceed the greater of them, and the inequality is proved.
:::

By (@diagonale) at least one of the two positions assigns itself a score not smaller than the one it reserves for the other, whatever the text and whatever the weights learnt. A grammatical relation is as a rule asymmetric, since the verb must look for its subject while the subject may ignore the verb, and two distinct tables make it possible to represent this. In the laboratory that follows the query of “vicino” is $(1, -1)$ and its key is $(-1, 1)$. Their product is $-2$, a sign that would be impossible with two equal tables, since the square of a length would appear on the diagonal.

### Which quantities have a meaning

Let $R$ be an invertible matrix of order $d$. Replacing $W_Q$ with $W_Q R$ and $W_K$ with $W_K (R^{-1})^\top$ leaves the product $B$ unchanged, and with it all the scores (@bilineare). Infinitely many pairs of tables therefore describe the same reading, and training reaches one that depends on the initial weights. It follows that a single coordinate of a query has no meaning of its own, which belongs instead to the scores and to the quantities that depend on them. Whoever wishes to interpret the rule of comparison learnt therefore examines the matrix $B$, following the approach of [Elhage and others (2021)]({{fonte:circuiti2021}}).

# riga

### A dictionary consulted by degrees

A dictionary associates a value with every key, and is consulted by looking for the key equal to one’s question. A small change in the question leaves the answer unchanged or makes it jump. In the first case the slope is zero. At a jump the derivative does not exist. Neither case helps us to correct the weights. Attention is its gradual version: the question is compared with all the keys, and the answer is the mean of the values, with a weight that grows with similarity ([Murphy I, § 15.4.1]({{fonte:murphy1}})). The exact search is recovered as a limiting case, when one score far exceeds all the others.

Similarity can be measured in several ways. Additive attention, which in the [previous chapter](../memoria/#attenzione) served to reread the notes, computes the score with a small network,

$$s(\mathbf{q}, \mathbf{k}) = \tanh(\mathbf{q} U_1 + \mathbf{k} U_2) \cdot \mathbf{u},$$ {#additiva}

in which $U_1$, $U_2$ and $\mathbf{u}$ are parameters. The scalar product has none and reduces to a product of matrices, the operation that computers perform best, while (@additiva) requires the network to be evaluated for every pair of positions. This is the practical reason for the preference accorded to the product ([Murphy I, § 15.4.3]({{fonte:murphy1}})).

### From scores to weights

:::definizione{#def-attenzione} Scalar product attention
Given the scores $s_{ij}$, the weights of position $i$ and its output are

$$a_{ij} = \frac{e^{s_{ij}}}{\sum_{l=1}^{n} e^{s_{il}}}, \quad \mathbf{o}_i = \sum_{j=1}^{n} a_{ij}\,\mathbf{v}_j.$$ {#attenzione-riga}

In matrix form $O = \softmax(Q K^\top / \sqrt{d})\, V$, with the softmax applied to each row.
:::

The weights are positive and add up to one. Each coordinate of the mean therefore lies between the smallest and largest entries in that coordinate. If we copy the entire pack, each slip shares its weight with its copy and the mean stays the same. Copying just one slip can shift the mean towards the value written on it.

# pendenze

### How the weights are distributed

The choice of the exponential admits a justification that takes up [Jaynes’s principle](../informazione/#distribuzione-canonica-principio).

:::proposizione{#variazionale} The softmax as the solution of a maximum problem
Among all the distributions $a$ over $n$ sheets, the softmax of the scores $s_1, \ldots, s_n$ is the only one that maximises the sum of the mean score and the entropy in natural units,

$$F(a) = \sum_{j} a_j s_j - \sum_{j} a_j \ln a_j,$$ {#compromesso}

and the maximum value is $\ln Z$, with $Z = \sum_j e^{s_j}$.
:::

:::dimostrazione
Let $p_j = e^{s_j}/Z$ denote the softmax, for which $s_j = \ln p_j + \ln Z$. Substituting in (@compromesso) and recalling that the $a_j$ sum to one, one obtains

$$F(a) = \ln Z - \sum_j a_j \ln \frac{a_j}{p_j}.$$

The last sum is the Kullback–Leibler divergence between $a$ and $p$. By [Gibbs’ inequality](../informazione/#disuguaglianza-gibbs-limite) it is positive when $a$ differs from $p$ and vanishes when the two distributions coincide.
:::

The result is the one that in statistical physics characterises equilibrium as a minimum of the free energy, with the scores, changed in sign, in place of the energies ([MacKay, § 33.1]({{fonte:mackay}})), and it is a particular case of the variational formula of Donsker and Varadhan ([Polyanskiy and Wu, § 4.3]({{fonte:polyanskiyWu}})). The first term of (@compromesso) grows if the weight gathers on the sheets with the highest score, the second if it spreads over all of them. Multiplying the scores by a positive constant $\beta$ gives the same weights as dividing the entropy term by $\beta$. As $\beta$ grows, the weight concentrates on the slips with the highest score, in equal shares if several tie. At $\beta = 0$ every slip receives the same weight. The divisor $\sqrt{d}$ governs this balance.

:::esempio{#conto-vicino} The row of “vicino”
The query is $(1, -1)$ and $d = 2$. The products with the four keys are divided by $\sqrt{2}$, and the softmax gives the weights of the fourth column.

<div class="sheet"><table><thead><tr><th scope="col">Word</th><th scope="col">Key</th><th scope="col">Product</th><th scope="col">Weight</th><th scope="col">Value</th></tr></thead><tbody><tr><th scope="row">il</th><td>(0, 1)</td><td>−1</td><td>0.131</td><td>(1, 0)</td></tr><tr><th scope="row">cane</th><td>(1, 1)</td><td>0</td><td>0.266</td><td>(1, 2)</td></tr><tr><th scope="row">del</th><td>(1, 0)</td><td>1</td><td>0.539</td><td>(0, 2)</td></tr><tr><th scope="row">vicino</th><td>(−1, 1)</td><td>−2</td><td>0.065</td><td>(1, −2)</td></tr></tbody></table></div>

The mean of the values is about (0.461, 1.480). The mean score is 0.197, the entropy of the weights 1.129 in natural units, and their sum, 1.326, coincides with $\ln Z$ as [@variazionale] requires. The greatest weight goes to “del”, because the vectors were chosen as an exercise in calculation and know nothing of grammar.
:::

### The link with regression

The problem of estimating a quantity as a weighted mean of nearby observations is older than neural networks. In 1964 Èlizbar Nadaraya and Geoffrey Watson proposed to reconstruct a function, of which noisy values $\mathbf{v}_j$ are known at the points $\mathbf{k}_j$, with weights that decrease as the distance from the point $\mathbf{q}$ of interest increases. If the weight is a Gaussian curve of variance $\tau$ the estimator is

$$\hat{\mathbf{v}}(\mathbf{q}) = \frac{\sum_{j} e^{-|\mathbf{q} - \mathbf{k}_j|^2 / 2\tau}\,\mathbf{v}_j}{\sum_{l} e^{-|\mathbf{q} - \mathbf{k}_l|^2 / 2\tau}}.$$ {#nadaraya}

:::proposizione{#nucleo} Attention as regression
If the keys all have the same length, the estimator (@nadaraya) with $\tau = \sqrt{d}$ coincides with the output of attention (@attenzione-riga).
:::

:::dimostrazione
We have $|\mathbf{q} - \mathbf{k}_j|^2 = |\mathbf{q}|^2 + |\mathbf{k}_j|^2 - 2\,\mathbf{q} \cdot \mathbf{k}_j$. By hypothesis the first two terms are the same for every $j$, and the factor that comes from them cancels between numerator and denominator. There remains $e^{\mathbf{q} \cdot \mathbf{k}_j / \tau}$, which for $\tau = \sqrt{d}$ is the exponential of the score.
:::

For the weights to agree the keys must have equal lengths. If the keys have different lengths, the score that reproduces the regression contains the additional term $-|\mathbf{k}_j|^2 / 2\tau$, and the plain scalar product favours the longer keys. The substantial difference between the two procedures lies in the origin of the space in which distances are measured, which in statistics is assigned with the data and in the Transformer is built by training through $W_Q$ and $W_K$ ([Murphy I, § 15.4.2]({{fonte:murphy1}}), and [Murphy II, § 16.2.7]({{fonte:murphy2}})). The parameter $\tau$ governs the width of the curve: if it is too small the regression reproduces every observation with its noise, if it is too large it confuses them all.

### The slope of the weights

Let us return to the [calculation in the previous chapter](../memoria/#derivata-attenzione), distinguishing this time between changes in the weights and changes in the mean. Fix a row and omit the index $i$. Differentiating (@attenzione-riga), and denoting by $\delta_{jl}$ the number that equals one if $j = l$ and zero otherwise, one finds

$$\frac{\partial a_j}{\partial s_l} &= a_j(\delta_{jl} - a_l) \\
\frac{\partial \mathbf{o}}{\partial s_l} &= \sum_j a_j(\delta_{jl} - a_l)\,\mathbf{v}_j = a_l(\mathbf{v}_l - \mathbf{o})$$ {#pendenza}

Increasing the score of a sheet moves the output towards its content, in proportion to the weight it already possesses and to the distance still to be covered. In the example of “vicino” the derivative with respect to the score of “cane” is about (0.143, 0.138). An increase of 0.1 in that score takes the output from (0.461, 1.480) to (0.476, 1.494), in agreement with the linear prediction to the third decimal place.

Since $s_l = \mathbf{q} \cdot \mathbf{k}_l / \sqrt{d}$, the derivative with respect to the query is obtained by summing over the sheets. Let $r$ denote a coordinate of the output and $t$ a coordinate of the query:

$$\frac{\partial o_r}{\partial q_t} &= \frac{1}{\sqrt{d}} \sum_l a_l (v_{lr} - o_r)\, k_{lt} \\
&= \frac{1}{\sqrt{d}} \Cov_a(v_r, k_t)$$ {#covarianza}

The sum is the covariance between the value and the key when the sheet is drawn with probability $a_l$, because the deviations $v_{lr} - o_r$ have zero weighted mean and the mean of the keys can be subtracted without altering the result. If all the sheets read have the same content, or the same key, the covariance is zero and the query receives no correction. The expression (@covarianza) also vanishes when the weight is concentrated entirely on one sheet, a circumstance that explains the importance of the divisor.

### The divisor

The constant in (@bilineare) is justified by a calculation of variance.

:::proposizione{#radice-varianza} Variance of a scalar product
Let $q_1, \ldots, q_d$ and $k_1, \ldots, k_d$ be independent random variables with zero mean and unit variance. The product $\mathbf{q} \cdot \mathbf{k} = \sum_t q_t k_t$ has zero mean and variance $d$.
:::

:::dimostrazione
By independence the mean of $q_t k_t$ is the product of the means, that is zero, and the mean of $q_t^2 k_t^2$ is the product of the variances, that is one. If $t \ne u$, the mean of $q_t k_t q_u k_u$ is the product of four zero means. The terms are therefore uncorrelated, the variance of the sum is the sum of the variances, and these are $d$ numbers equal to one.
:::

The typical deviation of the products grows as $\sqrt{d}$, and the division brings it back to one in every dimension. To see what happens without the divisor, let $m$ be the greatest weight of a row. From (@pendenza) it follows that

$$\sum_j \left|\frac{\partial a_j}{\partial s_l}\right| = 2 a_l (1 - a_l) \le 2(1 - m),$$ {#saturazione}

because if $a_l = m$ the factor $a_l$ does not exceed one, and if $a_l$ is another weight it does not exceed $1 - m$. A row in which a single sheet gathers almost all the weight has almost null slopes with respect to every score. In the workshop’s trial with 256 coordinates and no divisor the largest weight averaged 0.93. The bound (@saturazione) therefore averaged only 0.14.

Independence of the coordinates is an idealisation of the initial conditions, when the weights are drawn at random. The tables learnt may introduce correlations and enlarge the scores. [@radice-varianza] therefore suggests a scale to start from and says nothing about the trained model. The authors of the paper of 2017 themselves present the explanation as a suspicion, confirmed by the behaviour observed; the calculation of the variance is taken up in [Murphy I, § 15.4.3]({{fonte:murphy1}}).

# ordine

### The mask as conditioning

:::definizione{#def-maschera} Causal mask
Attention is called causal if, before the softmax, the scores $s_{ij}$ with $j > i$ are replaced by $-\infty$, with the convention $e^{-\infty} = 0$.
:::

If $a_{ij}$ are the weights computed without a mask, the masked ones are zero for $j > i$ and for the other sheets are

$$\tilde{a}_{ij} = \frac{a_{ij}}{\sum_{l=1}^{i} a_{il}}.$$ {#condizionata}

It is the same operation that defines a [conditional probability](../inferenza/#condizione), applied to the event “the sheet is among those allowed”. In the row of “del” the scores are $1/\sqrt{2}$, $1/\sqrt{2}$, $0$ and $1/\sqrt{2}$, and the free weights 0.286, 0.286, 0.141 and 0.286. Once “vicino” is excluded, the other three sum to 0.714 and become 0.401, 0.401 and 0.198.

The division in (@condizionata) is indispensable. If the forbidden weights were set to zero without redistributing the remaining ones, the size of the output would depend on the sum of the suppressed weights, and part of the information about the future would still reach the position that must be deprived of it.

### Causality in depth

:::teorema{#protezione-vale-tutti} Causality of a stack of layers
Let a network be composed of causal attention layers, of functions applied separately to each position and of sums carried out position by position. Its output at position $i$ depends only on $\mathbf{x}_1, \ldots, \mathbf{x}_i$.
:::

:::dimostrazione
Consider two sequences that coincide up to position $i$ and differ afterwards. At the input the first $i$ rows are equal. Suppose that they are equal at the input of one of the operations. A function applied to each position, or a sum, produces equal rows from equal rows. In a causal attention layer the output of row $r \le i$ depends on the query of $r$ and on the keys and values of the rows $j \le r$, all of which are among the first $i$, and it is therefore the same in the two cases. The equality is thus passed on from one operation to the next up to the output, which is consequently independent of what follows position $i$.
:::

The hypothesis that the other functions act on one position at a time is essential. A normalisation that computed the mean of all the rows would introduce into row $i$ a quantity that depends on the following rows, and would violate causality in spite of the mask.

### What the machine without a mask was learning

The surprise of a text is decomposed by the [chain rule](../informazione/#regola-catena):

$$-\log_2 &P(w_1, \ldots, w_n) = \\
&-\sum_{i=1}^{n} \log_2 P(w_i ∣ w_1, \ldots, w_{i-1})$$ {#catena-testo}

Feed the network the start sign followed by the first $n-1$ words. By [@protezione-vale-tutti] a single pass through the network supplies all the terms, since the output of each position has read only the words that precede the one to be predicted. A sentence of $n$ words offers in this way $n$ exercises in prediction carried out together.

When the mask is missing, the output that must predict $w_i$ may depend on $w_i$, and the cost measured during the lessons loses the meaning that it has in (@catena-testo). Copying the next sheet gives the right answer, and in this trial gradient descent approaches that solution. The cost of 0.032 bits recorded in the archive and that of 3.689 recorded in the evening therefore belong to two different problems. The second is about one bit lower than $\log_2 26 \approx 4.700$, the cost paid by whoever assigns the same probability to all the 26 entries of the register. With the mask the two measurements coincide by construction, at 1.578 bits.

### The order of the words

:::teorema{#equivarianza} Equivariance under permutations
Let $f$ be an attention layer without a mask and let $P$ be a permutation matrix of order $n$. For every $X$ we have $f(PX) = P f(X)$.
:::

:::dimostrazione
Replacing $X$ with $PX$, the matrices $Q$, $K$ and $V$ become $PQ$, $PK$ and $PV$, and that of the scores becomes $P S P^\top$, in which rows and columns are reordered in the same way. The softmax acts on one row at a time and is unaffected by the order of the terms in the denominator, so that the matrix of the weights passes from $A$ to $P A P^\top$. Since $P^\top P$ is the identity matrix,

$$f(PX) = P A P^\top P V = P A V = P f(X).$$
:::

Applying the same function to each position preserves this property, which thus extends to the whole network in the absence of a mask and of information about position. Reordering the words reorders the outputs without changing any of them, and “il cane del vicino” and “il vicino del cane” produce the same four vectors. The causal mask breaks the symmetry partially. With a single layer the last position remains indifferent to the order of those before it; from the second layer onwards it may distinguish the orders, because the intermediate rows already depend on which words each has been able to read. [Haviv and others (2022)]({{fonte:arxiv2203_16634}}) observed that causal models trained without any indication of place nevertheless derive an implicit notion of it.

The simplest remedy consists in adding to the vector of each word a vector that depends on its place, setting $\mathbf{x}_i = \mathbf{e}(w_i) + \mathbf{p}_i$. One could write the number $i$ in base two and use its digits as coordinates: the last changes at every place, the last but one every two, the one before it every four ([Murphy I, § 15.5.3]({{fonte:murphy1}})). The paper of 2017 replaces the digits, which jump from zero to one, with functions that oscillate regularly, faster in the first coordinates and slower in the last. For even $D$ each pair of coordinates, numbered from $k = 0$ to $D/2 - 1$, has its own frequency:

$$p_{i,2k} &= \sin \omega_k i \\
p_{i,2k+1} &= \cos \omega_k i \\
\omega_k &= 10000^{-2k/D}$$ {#seni}

The choice is motivated by the addition formulas, by which a shift of $m$ places is a rotation:

$$\pmatrix{\sin \omega(i + m) \\ \cos \omega(i + m)} = \pmatrix{\cos \omega m & \sin \omega m \\ -\sin \omega m & \cos \omega m} \pmatrix{\sin \omega i \\ \cos \omega i}.$$ {#rotazione}

The matrix in (@rotazione) depends on $m$ and is independent of $i$, so that a linear map, such as $W_Q$ and $W_K$ are, can represent the relation “$m$ places before” in the same way at every point of the sentence. The authors report that the vectors (@seni) and those learnt together with the other weights give almost identical results. The model of this book adopts the second solution, with a table of sixteen places; the rotation returns, applied directly to queries and keys, in the [chapter on scale](../scala/#posizione).

Adding positions lifts the restriction of [@equivarianza]. For sequences of fixed length [Yun and others (2020)]({{fonte:arxiv1912_10077}}) proved that unmasked Transformers can approximate any continuous function between sequences on a compact set, in the $L^p$ norm with $1 \le p < \infty$. Without positions the result holds for functions equivariant under permutations. The theorem guarantees that suitable weights exist and leaves open the question of how many examples are needed to find them.

# teste

### Several distributions for the same row

If an attention matrix is a measure of similarity between words, it is natural to want more than one, since two words may be close in grammar and distant in subject ([Murphy I, § 15.5.2]({{fonte:murphy1}})). In a single head the weights $a_{ij}$ are common to all the coordinates of the value. A position that must collect the number of the subject from one sheet and the identity of the last word from another is obliged to divide a single distribution between the two, and receives the two contents attenuated and summed in the same space. With several heads each search has a distribution of its own.

:::definizione{#def-teste} Multi-head attention
Take $d_v = d$. For $h = 1, \ldots, H$ let $O^{(h)} = A^{(h)} X W_V^{(h)}$ be the output of a head provided with tables of its own, with $n$ rows and $d$ columns. The output of the layer is the matrix $[O^{(1)}, \ldots, O^{(H)}]\, W_O$, in which $W_O$ has $Hd$ rows and $D$ columns.
:::

Dividing $W_O$ into $H$ blocks of $d$ rows, denoted by $W_O^{(h)}$, the product becomes a sum:

$$[O^{(1)}, \ldots, &O^{(H)}]\, W_O \\
&= \sum_{h=1}^{H} A^{(h)}\, X\, W_V^{(h)} W_O^{(h)}$$ {#somma-teste}

The heads therefore contribute separately, and each is described by two matrices of rank not greater than $d$: $W_Q^{(h)} (W_K^{(h)})^\top$ establishes which sheets to read, $W_V^{(h)} W_O^{(h)}$ what to transfer from them. Setting $d = D/H$, as is customary, the number of parameters is $3HDd + HdD = 4D^2$ for any number of heads. Increasing them leaves the count unchanged, which for $D = 32$ is 4,096 weights, and lowers the bound on the rank of each.

### Weight and contribution

The contribution of word $j$ to position $i$ through head $h$ is the vector $a_{ij}^{(h)} \mathbf{x}_j W_V^{(h)} W_O^{(h)}$. The weight is only one of its factors, and a word that is read a great deal may contribute little if its value is almost zero in the directions used by the following layers. The 96% assigned by “vicino” to “cane” establishes what the head reads; to measure the effect of the whole head on the prediction, one removes its term from (@somma-teste) and repeats the measurement.

Let $P$ be the distribution of the texts, $Q$ that of the whole model and $Q_h$ that of the model deprived of head $h$. Adding and subtracting $\log_2 P$ in the mean variation of the cost gives

$$\Delta L &= \sum_w P(w) \log_2 \frac{Q(w)}{Q_h(w)} \\
&= \KL(P \,\|\, Q_h) - \KL(P \,\|\, Q)$$ {#spegnimento}

The difference of two non-negative quantities can have either sign. If the suppression brings the model closer to the distribution of the texts the cost decreases. In the laboratory the two heads bearing the same number, one in each block, are switched off together. The test cost falls when both second heads are switched off. That many heads can be removed from a trained model with little loss is a fact observed in large models too ([Murphy II, § 16.2.7]({{fonte:murphy2}})). The expression (@spegnimento) requires a mean over all texts, while the measurement uses four, and a variation of 0.041 bits is too small for an effect of the sample to be excluded. It must also be considered that the rest of the network was trained in the presence of the suppressed head, and that the test says nothing about a model that had lacked it from the beginning.

:::esempio{#differenza-bit} The difference in bits
If the word observed had probability 0.80 with the whole machine and 0.25 after the intervention, its cost rises from 0.322 to 2 bits. The difference, 1.678 bits, concerns that word and that model. The mean over many new sentences may be very different, and even of the opposite sign.
:::

# blocco

### The contraction produced by means

Attention replaces every vector with a mean, and a mean attenuates differences. The following proposition measures by how much.

:::proposizione{#contrazione} Contraction of differences
Let $A$ be a matrix of order $n$ with elements $a_{ij} \ge \varepsilon > 0$ and with every row summing to one. For every column vector $\mathbf{z}$, let $\osc(\mathbf{z})$ be the difference between its greatest coordinate and its least. Then

$$\osc(A\mathbf{z}) \le (1 - n\varepsilon) \osc(\mathbf{z}).$$ {#oscillazione}
:::

:::dimostrazione
Coordinate $i$ of $A\mathbf{z}$ is written

$$\sum_j a_{ij} z_j = \varepsilon \sum_j z_j + \sum_j (a_{ij} - \varepsilon)\, z_j.$$

The first term is common to all the rows. In the second the coefficients are non-negative and sum to $1 - n\varepsilon$, so that its value lies between $1 - n\varepsilon$ times the least coordinate of $\mathbf{z}$ and $1 - n\varepsilon$ times the greatest. Two means therefore differ by at most $1 - n\varepsilon$ times the difference between the greatest and the least coordinates of $\mathbf{z}$.
:::

Applying (@oscillazione) to $L$ successive means, we find that the final oscillation is at most the initial oscillation multiplied by $(1 - n\varepsilon)^L$. With four positions and weights not smaller than 0.05 the factor is 0.8, and after twenty-four layers the differences have fallen below 0.5% of the initial value. All the positions tend to the same vector and the words become indistinguishable. For networks made of attention alone, including the tables learnt, [Dong, Cordonnier and Loukas (2021)]({{fonte:arxiv2103_03404}}) proved, under suitable hypotheses on the weights, an even faster convergence, doubly exponential in the depth. The residual connection and the inner network can counteract it. Information theory has long known this effect: for any channel the contraction coefficient of the total variation distance is the greatest distance between two rows of its matrix ([Polyanskiy and Wu, theorem 33.4]({{fonte:polyanskiyWu}})), and [@contrazione] gives an elementary estimate of it. The hypothesis $\varepsilon > 0$ excludes the causal mask, which gives future words zero weight.

### The sum with the input

The residual connection, introduced in 2015 by [He and others]({{fonte:res}}) for networks that recognise images, makes each branch compute the variation of its own input:

$$X_{l+1} = X_l + F_l(X_l).$$ {#residua}

Denoting by $J_l$ the matrix of the derivatives of $F_l$ and by $I$ the identity, the chain rule gives

$$\frac{\partial X_L}{\partial X_0} = (I + J_{L-1}) \cdots (I + J_1)(I + J_0).$$ {#cammini}

Expanding the product gives $2^L$ terms, one for each set of branches traversed, and one of them is the identity. The derivative of the loss therefore has a direct path to the first layer even when all the matrices $J_l$ are small ([Murphy I, § 13.4.4]({{fonte:murphy1}})). In a single dimension, with $J_l = 0.1$ and twenty-four branches, the product (@cammini) is about 9.85, whereas without the sum it would be $10^{-24}$. With $J_l = -0.1$ the product falls to $0.9^{24} \approx 0.080$. The other terms may thus reinforce the direct path or offset its effect.

### Normalisation

:::definizione{#def-layernorm} LayerNorm
Let $\mathbf{x}$ be a vector of $D$ coordinates, and let $\mu$ and $\sigma$ be the mean and the standard deviation of its coordinates. For $\sigma > 0$ one sets

$$\LN(\mathbf{x}) = \mathbf{g} \odot \frac{\mathbf{x} - \mu}{\sigma} + \mathbf{b},$$ {#layernorm}

where the sign $\odot$ denotes the product coordinate by coordinate and the vectors $\mathbf{g}$ and $\mathbf{b}$ are parameters. In the model of this book the coordinates of $\mathbf{g}$ are one and those of $\mathbf{b}$ zero.
:::

For every $\alpha > 0$ and every $\beta$ we have $\LN(\alpha\mathbf{x} + \beta) = \LN(\mathbf{x})$, because the mean becomes $\alpha\mu + \beta$ and the standard deviation $\alpha\sigma$. With the values of $\mathbf{g}$ and $\mathbf{b}$ just given, the mean of the coordinates is zero and their variance is one. This is a property of a single vector, distinct from the probabilistic hypotheses of [@radice-varianza]. To avoid division by zero the computer uses $\sqrt{\sigma^2 + 10^{-5}}$ in the denominator. The variance becomes $\sigma^2/(\sigma^2 + 10^{-5})$ and invariance to a change of scale is only approximate. The quantities $\mu$ and $\sigma$ are computed on the coordinates of a single position, and (@layernorm) consequently satisfies the conditions of [@protezione-vale-tutti]. In the block described here the normalisation precedes each operation and is internal to the branch, so that the direct path of (@cammini) remains free of it. The paper of 2017 placed it after the sum (@residua) ([Murphy I, §§ 14.2.4.2 and 15.5.4]({{fonte:murphy1}})).

### The inner network

Once the weights are fixed, the output of attention is a linear function of the values. The non-linear transformation of the contents is entrusted to a network applied to each position, which in our model has no constant terms:

$$\text{FFN}(\mathbf{x}) &= \GELU(\mathbf{x} W_1)\, W_2 \\
\GELU(t) &= t\, \Phi(t)$$ {#ffn}

The function $\Phi$ is the probability that a Gaussian variable, with zero mean and unit variance, is smaller than $t$. For large positive values $\Phi$ is close to one and the GELU lets the number through, for large negative values it returns a number close to zero, and in between it joins the two behaviours; we have $\GELU(1) \approx 0.841$ and $\GELU(-1) \approx -0.159$. The little model uses an approximation to GELU based on the hyperbolic tangent. The two matrices of (@ffn) have $32 \cdot 64$ elements each. Adding them to the 4,096 weights of the four tables of attention gives the 8,192 parameters of a block, divided equally between the reading of the other sheets and the processing of one’s own.

# famiglie

### Two ways of decomposing a sentence

A causal model supplies the factors of (@catena-testo), and their product is a probability distribution over sentences of length $n$. With it one can compute the cost of a text or generate one, drawing a word at a time. A model that completes deleted words is trained with another loss. If $M$ is the set of the hidden positions and $w_{\setminus M}$ the text that remains, the loss is

$$\ell = -\frac{1}{|M|} \sum_{i \in M} \log_2 Q(w_i ∣ w_{\setminus M}).$$ {#mascherato}

Equation (@mascherato) gives the average log loss at the masked positions ([Murphy I, § 15.7.1.3]({{fonte:murphy1}})). If just one word is masked, the model sees the entire past and the following words. By the [conditional entropy inequality](../informazione/#informazione-mutua-capacita), the optimal expected cost for that word is then at most the cost given the past alone. Masking several words changes the comparison. Toss a fair coin and write the resulting digit twice. Anyone who sees the first digit knows the second. With both hidden, predicting the second costs one bit. It remains to ask whether the learned conditionals are compatible with a joint distribution over sentences.

:::proposizione{#compatibilita} Incompatible conditionals
There exist conditional distributions $Q(a ∣ b)$ and $Q(b ∣ a)$, all positive, that do not come from any joint distribution.
:::

:::dimostrazione
Let $a$ and $b$ be two variables with values zero and one. If a joint distribution $P$ existed, the ratio

$$\rho = \frac{P(1,1)\,P(0,0)}{P(0,1)\,P(1,0)}$$

could be computed from either of the two families, because the marginal probabilities appear both in the numerator and in the denominator and cancel. Choose $Q(a = 1 ∣ b = 1) = 0.8$ and $Q(a = 1 ∣ b = 0) = 0.2$, which give $\rho = 16$. Then choose $Q(b = 1 ∣ a = 1) = 0.6$ and $Q(b = 1 ∣ a = 0) = 0.4$, which give $\rho = 2.25$. The two values ought to coincide, and the distribution $P$ does not exist.
:::

The loss (@mascherato) alone does not require the network to learn compatible conditionals. The network is suited to restoring a word or to providing vectors for a later analysis, tasks in which the whole text is available, while to assign a probability to a sentence or to continue it one turns to the causal model.

### Cross-attention

The third family, to which T5 belongs, keeps the request, of $m$ words, separate from the answer, of $n$, and treats every task as the transformation of one text into another ([Murphy I, § 15.7.2.3]({{fonte:murphy1}})). If $X$ and $Y$ are the matrices that represent them, the answer consults the request with queries of its own and with the keys and values of the other:

$$O = \softmax\left(\frac{Y W_Q (X W_K)^\top}{\sqrt{d}}\right) X W_V.$$ {#incrociata}

The matrix of the weights has $n$ rows and $m$ columns and requires no mask, since the request is known in full before the answer begins. The number of readings is $m^2$ in the request, $n(n+1)/2$ in the answer and $nm$ in (@incrociata). A causal model that receives the two parts one after the other, as a single sequence, carries out $(m+n)(m+n+1)/2$. Subtracting, one finds a difference of

$$m^2 + \frac{n(n+1)}{2} + nm &- \frac{(m+n)(m+n+1)}{2} \\
&= \frac{m(m-1)}{2},$$

that is, exactly the number of readings with which the words of the request consult those that follow them. For four words of request and four of answer the counts give 42 and 36, with a difference of 6. A causal model can therefore treat a request as the beginning of a text to be continued, and gives up only the rereading of its first words in the light of the last; the chapters that follow make use of this possibility.
