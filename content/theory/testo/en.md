# lettura

### A vocabulary that does not close

The poorest model of a language draws every word from an urn, independently of the others. Even for this model one needs to know how the probabilities are distributed, and George Zipf observed that, when the entries are ordered from the most to the least frequent, the probability of the one of rank $r$ is roughly inversely proportional to $r$. Benoît Mandelbrot proposed a formula with two more parameters,

$$p_r = \frac{\kappa}{(r + v)^{\alpha}},$$ {#zipf}

which [MacKay (§ 18.2)]({{fonte:mackay}}) fits to the words of Jane Austen’s *Emma* with $\kappa = 0.56$, $v = 8.0$ and $\alpha = 1.26$. The law (@zipf) describes many texts well and others less so; MacKay’s own handbook, written in a mixture of English and symbols, fits it badly.

A distribution of this kind has an enormous number of rare entries, and the vocabulary of a collection therefore goes on growing with its size. The speed of the growth has a precise probabilistic meaning.

:::proposizione{#crescita-vocabolario} Growth of the vocabulary
Let $N$ words be drawn independently from the distribution $p$, and let $D_N$ be the number of different entries that appear. Then

$$\mathbb{E}[D_{N+1}] - \mathbb{E}[D_N] = \sum_r p_r (1 - p_r)^N,$$ {#prossima-nuova}

and the right-hand side is the probability that the next word is an entry never seen.
:::

:::dimostrazione
Entry $r$ is missing from $N$ draws with probability $(1 - p_r)^N$, and hence $\mathbb{E}[D_N] = \sum_r (1 - (1 - p_r)^N)$. Subtracting the expression with $N$ from the one with $N + 1$ one finds $\sum_r (1 - p_r)^N (1 - (1 - p_r))$, that is (@prossima-nuova). Every term is the probability that entry $r$ is drawn for the first time in position $N + 1$.
:::

The terms of (@prossima-nuova) decrease as $N$ grows, and the vocabulary grows more and more slowly. The sum is however positive for every $N$ as long as there are entries not yet seen, and whoever assigns them zero probability is certain to be proved wrong, sooner or later, at an infinite cost. The difficulty consists in estimating that sum without knowing the $p_r$.

# laboratorio

### N-gram models

:::definizione{#def-ngrammi} N-gram model
An $n$-gram model supposes that the probability of a word depends only on the $n - 1$ that precede it,

$$P(w_1, \ldots, w_T) = \prod_{t=1}^{T} P(w_t ∣ w_{t-n+1}, \ldots, w_{t-1}),$$ {#ngrammi-prodotto}

where the positions before the first are filled with a sign for the beginning.
:::

It is a [Markov chain](../compressione/#memoria) with a memory of $n - 1$ words. If $N(c, w)$ counts how many times the word $w$ follows the context $c$ and $N(c)$ how many times the context is followed by a word, the logarithm of the probability of the register is $\sum_{c,w} N(c,w) \ln P(w ∣ c)$. For each context the sum is greatest, by [Gibbs’ inequality](../informazione/#disuguaglianza-gibbs-limite), when

$$\hat{P}(w ∣ c) = \frac{N(c, w)}{N(c)}.$$ {#frequenze}

The maximum likelihood estimate therefore coincides with the frequency observed.

Lengthening the context cannot increase the minimum cost on the register. One can always copy the old predictions into all the rows that end alike. In the four dispatches, counting the beginning of the sentence too, the mean cost per word is 3.122 bits without context, 0.600 with one word, 0.600 with two and 0.400 with three. How much is owed to the subject alone is told by the mutual information between subject $S$ and verb $Y$. In the four lines, drawn with equal probability, $H(Y) = 2$ and $H(Y ∣ S) = 1$, and the mean saving is one bit. A single word of context can also make the one that follows more surprising; the mean saving, computed with the true probabilities, is never negative. The price of the gain is the number of contexts. Leaving aside contexts that contain the start sign, a vocabulary of $V$ entries gives $V^{n-1}$ contexts, and for each one $V - 1$ free probabilities must be estimated. Ten entries and two words of context already involve 900 numbers, to be obtained in this case from twenty words. Almost all the rows of the table remain empty, and (@frequenze) is not even defined when $N(c) = 0$.

:::esempio{#parola-vale-bit} A word worth one bit
<div class="sheet"><table><thead><tr><th scope="col">Visible words</th><th scope="col">Probability</th><th scope="col">Bits</th></tr></thead><tbody><tr><th scope="row">None</th><td>1/20</td><td>4.322</td></tr><tr><th scope="row">vicino</th><td>1/4</td><td>2</td></tr><tr><th scope="row">del vicino</th><td>1/4</td><td>2</td></tr><tr><th scope="row">cane del vicino</th><td>1/2</td><td>1</td></tr></tbody></table></div>

The third word saves one bit. The second bit remains to be paid. Knowing that there is only one dog does not say whether it is asleep.
:::

# riserva

### Turing’s rule as a theorem

In a fixed register it is enough to count the entries seen just once to know how many words, removed one at a time, would seem new. To pass from this count to the probability of a new word in the last position we need an assumption about order.

:::teorema{#good-turing} Mass of the entries seen r times
Let the words $w_1, \ldots, w_N$ be drawn in such a way that every reordering of them has the same probability. Let $n_r$ be the number of entries that appear exactly $r$ times among the $N$ words. The probability that the last word belongs to an entry that appeared exactly $r$ times among the first $N - 1$ is

$$\frac{(r + 1)\, \mathbb{E}[n_{r+1}]}{N}.$$ {#massa-r}
:::

:::dimostrazione
Let the word in place $i$ be called of type $r$ if its entry appears exactly $r$ times in the other $N - 1$ positions, that is, $r + 1$ times in all. The words of type $r$ are $(r + 1)\, n_{r+1}$, because every entry that appears $r + 1$ times occupies as many positions. By hypothesis all positions have the same probability of being of type $r$, and this is therefore the mean of $(r + 1)\, n_{r+1}$ divided by $N$. In particular it is so for the last.
:::

For $r = 0$, (@massa-r) gives Turing’s rule. The probability, before seeing the register, of a new entry after $N - 1$ words is the expected number of entries occurring just once in all $N$ words, divided by $N$. In practice we use the count in the register in place of its expectation and neglect the difference between $N - 1$ and $N$.

The theorem requires that rearranging the words leave the probability of the sequence unchanged. This property is called exchangeability. Independent draws from the same urn with replacement have it. So do draws without replacement, although each draw then depends on the earlier ones. In the book the order matters. Once the words are shuffled, the prediction of 9.7% is borne out. Read after the first six chapters, the one on the lamp changes the subject and brings in 8.5% new words against the predicted 6.8%.

Dividing the mass (@massa-r) among the $n_r$ entries seen $r$ times one obtains the probability to be attributed to each, which amounts to replacing the count $r$ with a corrected count. The replacement of expected values with those observed is much less safe here, since for large $r$ the $n_r$ are small and irregular.

:::esempio{#voci-viste-poche} The entries seen a few times
The corrected count is $r^{*} = (r + 1)\, n_{r+1}/n_r$. In the seven chapters from which the trial is taken one has

<div class="sheet"><table><thead><tr><th scope="col">Times</th><th scope="col">Entries</th><th scope="col">Corrected count</th></tr></thead><tbody><tr><th scope="row">1</th><td>2,132</td><td>0.66</td></tr><tr><th scope="row">2</th><td>703</td><td>1.50</td></tr><tr><th scope="row">3</th><td>352</td><td>2.57</td></tr><tr><th scope="row">4</th><td>226</td><td>3.65</td></tr></tbody></table></div>

In this table every rare entry gives up part of its own count, and this is how the reserve is built up. In the four dispatches the formula fails. The entries seen once and those seen twice are four and four, and the corrected count of the former would rise to 2. Good recommended smoothing the sequence of counts before making use of it ([§ 3]({{fonte:good1953}})).
:::

# ignoto

### The Dirichlet distribution

The addition of a fixed quantity to every count, which the clerk introduced as an expedient, is the exact answer to a Bayesian problem. The probabilities $\theta_1, \ldots, \theta_V$ of the continuations of a context are unknown. One can describe what is known of them at the start by a density proportional to $\prod_w \theta_w^{\alpha_w - 1}$, called a Dirichlet density, whose parameters $\alpha_w > 0$ are interpreted as imaginary counts that precede the data.

:::proposizione{#dirichlet} Prediction with imaginary counts
Suppose that, given the probabilities $\theta_v$, the continuations are independent draws with these probabilities. If the initial density is a Dirichlet density with parameters $\alpha_1, \ldots, \alpha_V$ and the counts $N_1, \ldots, N_V$ are observed, the probability that the next word is $w$ is

$$P(w ∣ \text{data}) = \frac{N_w + \alpha_w}{N + A}, \quad N = \sum_v N_v, \quad A = \sum_v \alpha_v.$$ {#previsione-dirichlet}
:::

:::dimostrazione
The likelihood of the counts is proportional to $\prod_v \theta_v^{N_v}$, and by Bayes’s rule the final density is again a Dirichlet density, with parameters $N_v + \alpha_v$. The prediction is the mean of $\theta_w$ with respect to this density. The integral of $\prod_v \theta_v^{a_v - 1}$ over probability distributions is $\prod_v \Gamma(a_v) / \Gamma(\sum_v a_v)$. The mean of $\theta_w$ is the ratio between the integral with $a_w$ increased by one and the original one, and since $\Gamma(a + 1) = a\, \Gamma(a)$ it is $a_w / \sum_v a_v$. Substituting $a_v = N_v + \alpha_v$ gives the result.
:::

With parameters all equal to $\alpha$ one recovers the formula of the laboratory, and with only two entries and $\alpha = 1$ [Laplace’s rule](../inferenza/#limiti). For $N = \sum_v N_v > 0$, setting $\alpha_w = A\, m_w$ with $A > 0$ and $m$ a strictly positive starting distribution, the prediction (@previsione-dirichlet) can be rewritten as a mixture,

$$P(w ∣ \text{data}) = (1 - \lambda)\, \frac{N_w}{N} + \lambda\, m_w, \quad \lambda = \frac{A}{N + A}.$$ {#miscela-dirichlet}

The prediction combines the frequency observed with the one supposed, and the weight of the second decreases by itself as the data increase ([Murphy I, § 4.6.3]({{fonte:murphy1}}); [Murphy II, § 3.7.3]({{fonte:murphy2}})).

### Which starting distribution

Distributing the imaginary counts in equal parts amounts to considering all entries equally plausible after any context. Another choice for $m$ is the frequency of the entries in the whole register. With $\lambda = 1/5$ fixed in advance, after “del vicino” the word “abbaia” receives $0.8 \cdot 1/4 + 0.2 \cdot 1/20 = 0.21$ and costs 2.252 bits; after “del” the word “vicino” receives $0.8 \cdot 1 + 0.2 \cdot 1/5 = 0.84$ and costs 0.252 bits. The known entries thus support one another from one context to the next. The Bayesian version (@miscela-dirichlet) has the further merit of making $\lambda$ depend on the context, smaller where much has been observed.

Another rule assigns a weight proportional to the number of different contexts in which an entry has appeared, counting each context only once ([Murphy II, § 3.7.3]({{fonte:murphy2}})). A very frequent word that is tied to a single companion, as the second half of a compound name may be, is a bad candidate in every other place. If $m$ comes solely from counts in the register, absent entries have $m_w = 0$. The resulting mixture falls outside the assumption of positive Dirichlet parameters. A separate reserve for these entries can be estimated by Turing’s rule.

# token

### When a merge is worthwhile

Under a uniform model with a vocabulary of size $V$, the ideal cost of a text of $n$ units is $n \log_2 V$ bits. A fixed-length binary code for individual units rounds the cost per unit up to the next integer whenever it is fractional. We compare ideal costs here. Merging a frequent pair reduces $n$ and increases $V$ by one.

:::proposizione{#guadagno-fusione} Gain of a merge
If the pair chosen can be replaced at $f$ points without overlaps, the merge shortens the text when

$$\frac{f}{n} > 1 - \frac{\log_2 V}{\log_2 (V + 1)}.$$ {#criterio-fusione}
:::

:::dimostrazione
After the merge the units are $n - f$ and the vocabulary has $V + 1$ entries. The condition $(n - f) \log_2 (V + 1) < n \log_2 V$ is equivalent to (@criterio-fusione).
:::

The right-hand side of (@criterio-fusione) is about $1/(V \ln V)$ when $V$ is large. With a vocabulary of a thousand units it is enough for the pair to occur one and a half times in every ten thousand, and the choice of the most frequent pair is at every step the most advantageous. In “cane cani cane” there are 14 signs of six kinds, including the space, and the cost is 36.189 digits. After the first merge the units are 11 and the kinds seven, with a cost of 30.881; after the second the units are 8 and the kinds eight, and the cost falls to 24. The count neglects the list of the merges, which the receiver must possess and which in so short a text would cost more than the saving.

### One word, several divisions

The same text can be composed in several ways with the same pieces. The probability that a model assigns to it is the sum over all the possible divisions, while the usual calculation considers only the one produced by the procedure.

:::proposizione{#divisioni} The cost of a division is an upper bound
Let $P$ be a distribution over sequences of tokens and let $x$ be a text. For every division $s$ of $x$ we have $-\log_2 P(x) \le -\log_2 P(s)$.
:::

:::dimostrazione
Since $P(x) = \sum_{s'} P(s')$, with the sum extended to the divisions of $x$, we have $P(x) \ge P(s)$.
:::

The excess cost depends on the total probability of the other segmentations. If exactly two segmentations are possible and they are equally likely, counting only one costs an extra bit. To establish that the gap is small we must measure how much probability the model assigns to the alternatives.

# tabella

### Vectors without similarity

The representation with a single box switched on has a geometrical property that is also its limit.

:::proposizione{#one-hot} Equidistance of the entries
Two distinct one-hot vectors always have zero scalar product and distance $\sqrt{2}$. Multiplying a one-hot vector by a table $E$ with $V$ rows one obtains the corresponding row.
:::

:::dimostrazione
Two different entries switch on different boxes, and in the scalar product every term contains a zero. The square of the distance is $1 + 1 - 0 = 2$. Coordinate $k$ of the product with $E$ is $\sum_j x_j E_{jk}$, in which the only non-zero term is that of the entry chosen.
:::

“Cane” is therefore as far from “cani” as from “abbaia”, and nothing that is learnt about the one is transferred to the other ([Murphy I, § 1.5.4]({{fonte:murphy1}})). After the product with the table the distance between two entries becomes that between two rows of $E$, and can be small or large according to the numbers written there. With $d$ columns the table contains $Vd$ numbers. A bigram model, which assigns a score to every pair of entries, requires $V^2$ of them; if the score is computed as the product between the row of one table and the column of another $2Vd$ numbers are enough, and two contexts with similar rows receive similar predictions. It is the passage from counts to representations, which the [next chapter](../strati/#vettori) entrusts to training.

:::esempio{#prodotto-esteso} The product in full
Each row of $E$ is weighted by the number in the corresponding box, and the columns are added. If the rows are $(1, 0)$, $(1, 1)$ and $(0, 1)$,

$$(0, 1, 0)\, E = 0 \cdot (1, 0) + 1 \cdot (1, 1) + 0 \cdot (0, 1) = (1, 1).$$

A vector of three numbers, multiplied by a table of three rows and two columns, returns one of two.
:::

# prova

### What a copy is worth

:::proposizione{#copia-registro} Effect of a copy in the register
Let the word $w$ be predicted after a context with counts $N_w$ and $N$, a vocabulary of $V$ entries and a quantity $\alpha > 0$ added to each. Suppose that the context occurs just once in the document under examination and is followed by $w$. If $k$ copies of the document are added to the register, the cost decreases by

$$\log_2 \left( \frac{N_w + k + \alpha}{N_w + \alpha} \cdot \frac{N + \alpha V}{N + k + \alpha V} \right)$$ {#guadagno-copia}

bits.
:::

:::dimostrazione
Without copies the probability is $(N_w + \alpha)/(N + \alpha V)$. With $k$ copies the two counts increase by $k$, and the difference between the costs is the logarithm of the ratio between the two probabilities.
:::

In the laboratory $N_w = 0$, $N = 3$, $V = 10$, $\alpha = 1$ and $k = 1$, and (@guadagno-copia) gives $\log_2(13/7) \approx 0.893$ bits. For fixed $N$, $V$, $k$ and $\alpha$ the rarer the word the greater the gain. In this trial it grows without bound as $\alpha$ tends to zero, because without the copy nobody had seen “abbaia” after “del vicino”. The calculation changes if the word had already been seen.

# costo

### The entropy of a language

For a stationary source on a finite alphabet the limit

$$h = \lim_{n \to \infty} \frac{1}{n} H(w_1, \ldots, w_n)$$ {#tasso-entropia}

exists, and is called the entropy rate. The Shannon–McMillan–Breiman theorem states that for a stationary and ergodic source, in which the means along a single text converge almost surely to those over all texts, the quantity $-\frac{1}{n} \log_2 P(w_1, \ldots, w_n)$ tends to $h$ with probability one ([Polyanskiy and Wu, theorem 12.1]({{fonte:polyanskiyWu}})). If we use a fixed model $Q$ with finite memory that gives every word positive probability in every context, the limit is $h$ plus the divergence rate from $P$ to $Q$. It is this limit that cannot fall below (@tasso-entropia). A single text of finite length may cost less.

### The unit of measurement

:::proposizione{#invarianza-byte} Comparison between models with different tokens
Let a text $x$ of $B$ bytes be divided into $T_1$ tokens by one model and into $T_2$ by another, with total costs $C_1$ and $C_2$. The two costs per token and the two perplexities can be in the opposite order with respect to $C_1$ and $C_2$; the costs per byte, $C_1/B$ and $C_2/B$, always have the same order.
:::

:::dimostrazione
The second statement is immediate, because the divisor is common. For the first an example is enough: with $C_1 = 12$, $T_1 = 4$, $C_2 = 10$ and $T_2 = 2$ the first model spends more in all and less per token, 3 bits against 5.
:::

Perplexity, which is $2^{C/T}$, is useful for comparing models with the same vocabulary ([Murphy I, § 6.1.5]({{fonte:murphy1}})). When the vocabularies differ one returns to the cost of the whole text, the only quantity that a receiver would pay.

:::esempio{#token-byte} Tokens and bytes
<div class="sheet"><table><thead><tr><th scope="col">Measure</th><th scope="col">Unigram</th><th scope="col">Trigram</th></tr></thead><tbody><tr><th scope="row">Total bits</th><td>15.721</td><td>12.129</td></tr><tr><th scope="row">Bits per token</th><td>3.144</td><td>2.426</td></tr><tr><th scope="row">Perplexity</th><td>8.84</td><td>5.37</td></tr><tr><th scope="row">Bits per byte</th><td>0.629</td><td>0.485</td></tr></tbody></table></div>

The clerk added one tally for each of the ten entries. This time he dispensed with the start sign. For the first word even the trigram consults the whole register, for the second it uses the first, then the last two. The five probabilities are $3/30$, $3/12$, $3/12$, $3/12$ and $2/14$. The line takes up 25 bytes, spaces included. The number of words is taken as known and the vocabulary as already shared. Whoever receives a compressed file must be able to reconstruct these as well.
:::
