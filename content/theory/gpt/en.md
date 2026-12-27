# lettura

### The reduction of a text

The experiment of 1951 served Shannon to estimate the entropy of the English language, for which nobody possessed an adequate table of probabilities. Whoever speaks a language knows its statistics without being able to state them, and the number of attempts needed to guess the next letter gives an indirect measure of them. The procedure can be described in general, replacing the reader with any rule whatever, provided it is always the same.

Let $\mathcal{X}$ be a finite set of $V$ symbols. A **predictor** is a function that associates with every text already read an ordering of the $V$ symbols, from the most to the least expected. Given a text $w_1, \ldots, w_n$, let $r_i$ denote the place occupied by $w_i$ in the ordering that the predictor associates with $w_1, \ldots, w_{i-1}$. The sequence $r_1, \ldots, r_n$ is the reduced text.

:::proposizione{#riduzione} Shannon’s reduction
The reduced text determines the text. If the text is drawn from a distribution $P$, and if $\bar{R}$ is a variable that takes the value $r$ with the mean frequency $\bar{q}(r) = \frac{1}{n} \sum_i P(r_i = r)$, one has

$$H(w_1, \ldots, w_n) \le n\, H(\bar{R}).$$ {#limite-ranghi}
:::

:::dimostrazione
The receiver has the same predictor. Knowing $w_1, \ldots, w_{i-1}$ it reconstructs the ordering used by the sender, reads in it at place $r_i$ the symbol $w_i$, and repeats the operation for the next symbol. The correspondence between texts and reduced texts is therefore one to one, and the two sequences have the same entropy. The entropy of a sequence does not exceed the sum of the entropies of its terms, and by the concavity of the entropy the mean of the entropies of the single $r_i$ does not exceed the entropy of the mean distribution $\bar{q}$.
:::

The inequality (@limite-ranghi) is the result that Shannon used: it suffices to count how many times the reader guesses at the first attempt, how many at the second and so on, and the entropy of those frequencies is an upper bound on the content of the language per symbol. A better predictor concentrates the frequencies on the first place and lowers the bound. [MacKay (§ 6.1)]({{fonte:mackay}}) reports the outcome of the test on an English sentence of 36 characters, chosen among twenty-six letters and the space: 24 were guessed at the first attempt, 6 at the second, and the remaining 6 after a number of attempts between three and seventeen. The entropy of these frequencies is 1.682 bits, against the 4.755 of an alphabet of twenty-seven equiprobable symbols. The value is only indicative, because the frequencies were estimated on the same short sentence to which they are applied.

The proof employs a single hypothesis, the identity of the two predictors, which is more demanding than it seems. In a machine that computes with rounded numbers the order of the operations can change the last digit of a score, and an exchange between two almost equiprobable entries alters the reconstruction from that point to the end of the message. The two devices must therefore share, besides the weights, the exact succession of the calculations.

# laboratorio

### What is lost in the vocabulary

The transformation of the text into indices is a function $\tau$ defined on sequences of words, with values in the sequences of numbers between zero and $V - 1$. On the words of the vocabulary it is invertible. All the others are taken to index 1, and the function ceases to be injective: “il lupo del vicino” and “il topo del vicino” have the same image.

If $x$ is a text and $t = \tau(x)$, the chain rule gives

$$-\log_2 P(x) = -\log_2 P(t) - \log_2 P(x ∣ t).$$ {#costo-lessico}

The model assigns a cost to the first term and ignores the second, which is zero only if all the words are known. Two models with different vocabularies therefore attribute costs to different objects, and the one that confines more words to the common index obtains a cost that is apparently lower. The comparison is legitimate with equal vocabularies, or after adding to each the second term of (@costo-lessico). The [lead type](../testo/#token) of the chapter on text removes the difficulty, since every word can be composed of known pieces.

### The minimum cost of the register

The register contains four subjects and nine complements, and the verb is fixed by the subject. The possible sentences are $4 \cdot 9 = 36$, and the machine has read twenty-eight of them. It is worth establishing what cost one can hope to reach.

:::proposizione{#costo-uniforme} Minimum cost of a set of sentences
Let $S$ be a set of $M$ sentences and let $Q$ be a probability distribution over sentences. If a sentence is drawn from $S$ with uniform probability, the mean cost satisfies

$$-\frac{1}{M} \sum_{x \in S} &\log_2 Q(x) = \log_2 M \\
&- \log_2 Q(S) + \KL(U \,\|\, Q_S),$$ {#scomposizione-costo}

where $Q(S)$ is the total probability that $Q$ assigns to $S$, $Q_S$ the distribution $Q$ conditioned on $S$ and $U$ the uniform one. No model can therefore go below $\log_2 M$ bits per sentence.
:::

:::dimostrazione
For every $x$ in $S$ one has $Q(x) = Q(S)\, Q_S(x)$. The mean of $-\log_2 Q_S(x)$ with respect to the uniform distribution is the entropy of the latter, that is $\log_2 M$, increased by the divergence between $U$ and $Q_S$. The last two terms of (@scomposizione-costo) are non-negative, the first of the two because $Q(S)$ does not exceed one.
:::

For the thirty-six sentences the bound is $\log_2 36 \approx 5.170$ bits, two for the subject and 3.170 for the complement, while the verb and the full stop are free for whoever knows the rule. Our model spends on average 6.181 bits. The excess of 1.011 bits is divided according to (@scomposizione-costo): the machine assigns to the thirty-six sentences a total probability of 0.850, and scatters the rest over sentences foreign to the register, at a cost of 0.234 bits; the remaining 0.777 depend on the inequality with which the probability is distributed among the correct sentences.

A model that reproduced the frequencies of the twenty-eight sentences read would spend on them only $\log_2 28 \approx 4.807$ bits, and would assign zero probability and infinite cost to the eight that remain. The distance between this case and the bound of 5.170 bits measures what is meant by generalisation in so small an example.

# bersaglio

### The loss as likelihood

Let $\theta$ denote the weights and $Q_\theta(w ∣ c)$ the probability that the model assigns to the word $w$ after the context $c$, that is, after all the preceding words of the sentence. Let $N(c, w)$ be the number of times that, in the register, $w$ follows $c$, and $N$ the total number of positions.

:::definizione{#def-perdita} Loss of a language model
The loss is the mean cost per position,

$$L(\theta) = -\frac{1}{N} \sum_{c, w} N(c, w) \log_2 Q_\theta(w ∣ c).$$ {#perdita-gpt}
:::

The probability that the model assigns to the whole register is the product of the probabilities of the single words, and its logarithm with the sign changed and divided by $N$ is (@perdita-gpt). Minimising the loss amounts to choosing the weights that maximise the probability of the data, according to the principle of [maximum likelihood](../inferenza/#limiti). The quantity $2^{L}$ is called perplexity, and it is the number of equiprobable entries that would give the same cost ([Murphy I, § 6.1.5]({{fonte:murphy1}})). The sum contains one position for every word of the text, and no answer has to be added by hand: this is the meaning of self-supervised learning.

The principle admits a geometrical reading. Among the distributions that the model can represent, the one of maximum likelihood is the closest to the frequencies observed, if distance is measured by the Kullback–Leibler divergence ([Murphy I, § 4.2.2]({{fonte:murphy1}})). For a language model the statement holds context by context.

:::proposizione{#minimo-perdita} Minimum of the loss
Setting $N(c) = \sum_w N(c, w)$ and $\hat{P}(w ∣ c) = N(c, w)/N(c)$, one has

$$L(\theta) &= \sum_c \frac{N(c)}{N} H(\hat{P}(\cdot ∣ c)) \\
&+ \sum_c \frac{N(c)}{N} \KL(\hat{P}(\cdot ∣ c) \,\|\, Q_\theta(\cdot ∣ c))$$ {#scomposizione-perdita}

The loss is smallest when $Q_\theta(w ∣ c) = \hat{P}(w ∣ c)$ for every context present in the register.
:::

:::dimostrazione
Collect in (@perdita-gpt) the terms with the same context. For each of them the sum over $w$ is the cross-entropy between $\hat{P}(\cdot ∣ c)$ and $Q_\theta(\cdot ∣ c)$, which is decomposed into [entropy and divergence](../informazione/#costo-risparmiare). The entropy does not depend on the weights, and the divergence vanishes only when the two distributions coincide.
:::

The result has a consequence that deserves attention. By (@scomposizione-perdita) the minimum is reached by the table of the frequencies, that is, by the [register of the counts](../testo/#laboratorio) with the longest possible context, which remembers every sentence and can say nothing of new ones. A model with enough weights and prolonged training tends to that table. The ability to predict sentences never read cannot therefore be attributed to the loss alone: it depends on the constraints of the structure, which obliges similar contexts to share the same weights, and on the moment at which the corrections are interrupted.

It must be noted, finally, that in (@perdita-gpt) every context is made of words from the register, by the procedure called *teacher forcing*, in which the teacher imposes the correct past on the machine. When the machine writes, the context is made of the words that it has itself chosen, and an initial error can lead it into situations that no correction has ever concerned ([Murphy I, § 15.2.4]({{fonte:murphy1}})).

:::esempio{#costo-frase} The cost of a sentence
The probability of a sentence is the product of the probabilities of its words, each given those that come before it, and the cost is the sum of the costs. The final full stop is counted, the beginning is not. To compare two machines the total is divided by the number of words, the lexicon being the same.
:::

# calcolo

### From the final vector to the probabilities

The operations that lead to the final vector are those of the [previous chapter](../transformer/#blocco). Let $\mathbf{h}$ be the row vector of $D$ coordinates that comes out of the last normalisation, and let $U$ be the matrix of the output weights, with $D$ rows and one column $\mathbf{u}_w$ for each entry. The scores and the probabilities are

$$z_w = \mathbf{h} \cdot \mathbf{u}_w, \quad q_w = \frac{e^{z_w}}{\sum_{v} e^{z_v}}.$$ {#uscita}

Adding the same constant to all the scores leaves the probabilities unchanged, since the common factor cancels. An isolated score is therefore meaningless, and only differences have a meaning:

$$\ln \frac{q_a}{q_b} = z_a - z_b = \mathbf{h} \cdot (\mathbf{u}_a - \mathbf{u}_b).$$ {#quota-uscita}

The expression (@quota-uscita) is a linear function of $\mathbf{h}$. The set of vectors for which entry $a$ is preferred to entry $b$ is a half-space, and that of the vectors for which $a$ is the most probable of all is the intersection of $V - 1$ half-spaces, that is, a convex set. The last step merely separates by means of planes, and everything in the prediction that is complex must already have happened in the two blocks, which have the task of taking sentences with a singular subject and sentences with a plural one to different regions.

### How many distributions can be reached

:::proposizione{#rango-uscita} Rank of the logarithms of the probabilities
Consider any $C$ contexts and the matrix $\Lambda$ with $C$ rows and $V$ columns that contains the logarithms of the probabilities (@uscita). Its rank does not exceed $D + 1$.
:::

:::dimostrazione
For context $c$ one has $\ln q_w(c) = \mathbf{h}(c) \cdot \mathbf{u}_w - \ln Z(c)$, where $Z(c)$ is the sum of the exponentials. The matrix $\Lambda$ is thus the sum of the product of two matrices with inner dimension $D$, which has rank at most $D$, and of a matrix whose columns are all equal, which has rank one.
:::

In the model of this chapter the bound has no effect, because $D + 1 = 33$ exceeds the 26 entries of the vocabulary. Large models have tens of thousands of entries and vectors of a few thousand coordinates, and [@rango-uscita] then rules out that the distributions associated with different contexts be chosen freely. [Yang and others (2018)]({{fonte:arxiv1711_03953}}) called this constraint the softmax bottleneck, and showed that prediction improves when it is relaxed.

:::esempio{#ricostruire-punteggio-abbaia} Reconstructing the score of “abbaia”
The first final coordinate is 1.98028, and the weight that joins it to “abbaia” 0.43854. Their product, 0.86844, is the first of the 32 terms, whose sum is 7.02793. The exponential is about 1,127.69, the sum of the exponentials of all the entries 1,161.65. The quotient is 0.97077, and the cost 0.043 bits. The numbers can be read in the [panel](#banco) of the laboratory.
:::

:::esempio{#contare-pesi} Counting the weights
The tables of the words, the places and the output have 26, 16 and 26 rows or columns of 32 numbers, $32\,(26 + 16 + 26) = 2176$ in all. Every block has four square tables for attention and two rectangular ones for the inner network, that is $4 \cdot 32^2 + 2 \cdot 32 \cdot 64 = 8192$ numbers. With two blocks the total is $2176 + 2 \cdot 8192 = 18560$.
:::

# allenamento

### The error on the scores

Training requires the derivative of the loss with respect to every weight, and the first step concerns the scores. The cost in natural units of an observed word $w$ is $\ell = -\ln q_w$.

:::proposizione{#errore-punteggi} Derivative of the cost with respect to the scores
Setting $y_v = 1$ if $v = w$ and $y_v = 0$ otherwise, one has

$$\frac{\partial \ell}{\partial z_v} = q_v - y_v, \quad \frac{\partial \ell}{\partial \mathbf{u}_v} = (q_v - y_v)\, \mathbf{h}.$$ {#errore}
:::

:::dimostrazione
The first formula is that of the [error signal of a softmax](../generazione/#piu-due-simboli), in natural units. The second is obtained from the first by the rule for differentiating composite functions, since by (@uscita) $z_v = \mathbf{h} \cdot \mathbf{u}_v$.
:::

The error is the difference between the probability assigned and the one that the register requires. Its components sum to zero, and what is taken away from the scores of the absent entries is given to that of the entry present. The formula (@errore) also shows why the corrections diminish as the machine learns: when the observed word has probability 0.97, the component that concerns it is only $-0.03$. It is the same formula as that of logistic regression with several classes ([Murphy I, § 10.3.2]({{fonte:murphy1}})), of which the last layer of a language model is an example with as many classes as there are entries. The error is then propagated backwards through the blocks by the procedure described in the chapter on [neurons](../generazione/#errore).

### The cost of an untrained machine

At the beginning the weights are random and the cost is 4.796 bits, more than the 4.700 that a uniform choice among 26 entries would spend. The difference is a general effect.

:::proposizione{#costo-iniziale} Cost of random scores
If the scores $z_1, \ldots, z_V$ are random variables with the same mean, the mean cost of any entry fixed in advance is not less than $\log_2 V$.
:::

:::dimostrazione
Let $\mu$ be the common mean. The mean cost in natural units is $\mathbb{E}[\ln \sum_v e^{z_v}] - \mu$. The function $\ln \sum_v e^{z_v}$ is convex, and by Jensen’s inequality its mean is not less than the value it takes when every score is replaced by $\mu$, that is $\mu + \ln V$.
:::

An untrained machine therefore pays for its own arbitrary preferences, and the initial cost provides an elementary check of the device. A value much greater than $\log_2 V$ signals initial weights that are too large, a smaller value is a sign of an answer visible before its time.

### When to stop

Each correction uses eight sentences drawn at random. The mean of their gradients has the gradient of the whole loss as its expected value, and the direction followed is therefore right on average even when the single step misses it. The cost on the sentences read goes on decreasing towards the minimum of [@minimo-perdita], while that on the validation sentences decreases as long as the two series share the regularity learnt and rises again when the machine begins to tell the sentences apart one by one. In our case the minimum, 1.258, falls at step one hundred. Stopping at that point is a form of regularisation, since it limits the distance that the weights travel from their initial values ([Murphy I, § 4.5.6]({{fonte:murphy1}})).

Choosing the step for which the validation cost is smallest introduces a systematic error. If $L_1, \ldots, L_m$ are estimates of the cost of $m$ versions of the model, each correct on average, one has

$$\mathbb{E}[&\min(L_1, \ldots, L_m)] \\
&\le \min(\mathbb{E}[L_1], \ldots, \mathbb{E}[L_m]),$$ {#ottimismo}

because the minimum does not exceed any of its arguments. The value observed at the chosen point is therefore optimistic, and by (@ottimismo) the final judgement belongs to sentences that have had no part either in the corrections or in the choice. This is the reason why the register is divided into three parts, and why the number of steps was fixed in advance.

# gemello

### From the segment to the digits

The [division of the segment](../compressione/#intervallo) was introduced for a source with two symbols and constant probabilities. Nothing in the procedure requires the probabilities to be the same at every step, and one can therefore employ the model, which recomputes them after every word. MacKay makes this the principal feature of the method, in which the task of predicting remains separate from that of writing the digits ([§ 6.2]({{fonte:mackay}}); [Polyanskiy and Wu, § 13.1]({{fonte:polyanskiyWu}})). Let the $V$ entries be ordered and, once the context $c$ has been read, set

$$F(w ∣ c) = \sum_{v < w} Q(v ∣ c).$$ {#cumulata}

If the current segment begins at $a$ and has length $\lambda$, the word $w$ replaces it with the one that begins at $a + \lambda F(w ∣ c)$ and has length $\lambda\, Q(w ∣ c)$. Starting from zero and one, after the last word the length is the product of the conditional probabilities, that is, the probability $Q(x)$ of the whole text. Different texts have disjoint segments, provided that none is the beginning of another, a condition ensured by the final full stop.

:::teorema{#lunghezza-aritmetica} Length of the interval code
To every text $x$ one can assign a sequence of

$$k(x) = \left\lceil \log_2 \frac{1}{Q(x)} \right\rceil + 1$$ {#cifre-intervallo}

binary digits, in such a way that no sequence is the beginning of another.
:::

:::dimostrazione
A sequence of $k$ digits identifies, between zero and one, the set of the numbers whose binary expansion begins with those digits, that is, a segment of length $2^{-k}$ whose first end is a multiple of $2^{-k}$. By (@cifre-intervallo) one has $2^{-k} \le Q(x)/2$. Let $a$ be the beginning of the segment of $x$ and let $m\, 2^{-k}$ be the smallest multiple of $2^{-k}$ not less than $a$, whose distance from $a$ is less than $2^{-k}$. Then

$$(m + 1)\, 2^{-k} < a + 2 \cdot 2^{-k} \le a + Q(x),$$

and the segment identified by the $k$ digits of $m$ is contained entirely in that of $x$. The segments of different texts are disjoint, and so therefore are those of the respective sequences. If a sequence were the beginning of another, the segment of the second would be contained in that of the first.
:::

The first test sentence costs 9.929 bits and requires 11 digits. The other three cost 10.866, 9.318 and 7.749 bits and require 12, 11 and 9, for a total of 43.

### Comparison with the bound

Let $P$ be the distribution of the texts. Taking the mean of (@cifre-intervallo) and recalling the decomposition of the cross-entropy one finds

$$H(P) + \KL(P \,\|\, Q) &\le \mathbb{E}[k(x)] \\
&< H(P) + \KL(P \,\|\, Q) + 2$$ {#limite-codice}

It is the result that MacKay proposes as exercise 6.1. No unambiguous code goes on average below $H(P)$. The excess is made up of a price for the imperfection of the model and of less than two digits for the rounding, which are paid only once for the whole message. Huffman’s code, which assigns a whole number of digits to every symbol, can lose almost one per word.

The converse also holds. A code whose sequences have lengths $k(x)$, none of them being the beginning of another, satisfies [Kraft’s inequality](../compressione/#spazio-occupato-parola), $\sum_x 2^{-k(x)} \le 1$, and therefore defines a model that assigns to the text $x$ a probability proportional to $2^{-k(x)}$. Compressing and predicting are in this sense the same problem, and by (@limite-codice) a decrease in the loss is translated, digit by digit, into a shorter message. If the model too must be transmitted, the length of the weights is added to that of the message, and the choice between two models becomes the comparison between two total lengths ([MacKay, § 28.3]({{fonte:mackay}})).

:::esempio{#prezzo-macchina} The price of the machine
The twin has to be sent too. At 16 digits per weight the tables take up 296,960, while the twenty-eight sentences of the register, written with equal digits for all the entries, would take up 766. On the test sentences the machine saves on average 3.122 bits per word compared with that writing, and the cost of the tables is recovered after about 95,100 words. This is the criterion of the [shortest description](../compressione/#def-mdl). For a register of a few sentences it is better to send the register.
:::

# scelta

### Drawing a word

The entries with their probabilities divide the segment between zero and one into $V$ consecutive stretches. A number $u$ drawn with uniform probability falls in the stretch of $w$ with a probability equal to its length, $q_w$, and the draw thus reproduces the distribution of the model. The same construction, traversed backwards, is that of (@cumulata): whoever decodes a message and whoever generates a text perform the same operation, with digits that come from the line in the first case and from chance in the second.

Choosing the most probable entry at every step is a different procedure from looking for the most probable sentence. Suppose that the first word can be A, with probability 0.6, or B, with probability 0.4; that after A there are two equiprobable continuations and after B only one. The step-by-step choice begins with A and arrives at a sentence of probability 0.3, while the sentence that begins with B has 0.4.

### Temperature and filters

:::definizione{#temperatura-filtri} Temperature, top-k and top-p
Given the scores $z_w$ and a number $T > 0$, the distribution at temperature $T$ is

$$q_w^{(T)} = \frac{e^{z_w / T}}{\sum_v e^{z_v / T}}.$$ {#con-temperatura}

The top-k filter keeps the $k$ most probable entries, the top-p filter the smallest set of entries, taken in order of probability, whose sum reaches $p$. In both cases the remaining probabilities are divided by their sum.
:::

As $T$ tends to zero the distribution (@con-temperatura) concentrates on the entry with the greatest score, as $T$ grows without limit it tends to the uniform distribution. Between the two extremes the uncertainty varies in one direction only.

:::proposizione{#entropia-temperatura} Entropy increases with temperature
Let $H(T)$ be the entropy in natural units of $q^{(T)}$. If $\Var_T(z)$ denotes the variance of the scores with respect to the same distribution, one has

$$\frac{dH}{dT} = \frac{\Var_T(z)}{T^3} \ge 0.$$ {#pendenza-entropia}
:::

:::dimostrazione
Set $\beta = 1/T$ and $Z(\beta) = \sum_v e^{\beta z_v}$. The definition of entropy gives $H = \ln Z - \beta\, \mathbb{E}[z]$. The derivative of $\ln Z$ with respect to $\beta$ is $\mathbb{E}[z]$, and that of $\mathbb{E}[z]$ is the variance, so that $dH/d\beta = -\beta \Var_T(z)$. Multiplying by $d\beta/dT = -1/T^2$ one obtains the thesis.
:::

In thermodynamics the heat capacity of a system in equilibrium is the variance of the energy divided by the square of the temperature ([MacKay, § 31.1]({{fonte:mackay}})), and the ratio between heat capacity and temperature is the slope of the entropy. The formula (@pendenza-entropia) reproduces this relation, with the scores, changed in sign, in place of the energies, and it justifies the name of the parameter. After “il cane” the entropy of the next word is 2.942 bits; with $T = 0.5$ it falls to 2.211 and with $T = 2$ it rises to 3.902. If the thirty-six sentences were equiprobable it would be 2.725.

The two filters are conditionings on a set $S$ of entries. Among all the distributions concentrated on $S$ the one obtained by dividing by the sum is the closest to the model, in the precise sense that follows.

:::proposizione{#filtro-divergenza} The price of a filter
For every distribution $r$ that is zero outside $S$ one has $\KL(r \,\|\, q) \ge -\log_2 q(S)$, with equality only for $r = q_S$, where $q_S(w) = q_w / q(S)$.
:::

:::dimostrazione
For $w$ in $S$ one has $q_w = q(S)\, q_S(w)$, and hence $\KL(r \,\|\, q) = \KL(r \,\|\, q_S) - \log_2 q(S)$. The first term is non-negative and vanishes only for $r = q_S$.
:::

After “il cane” the top-p filter with $p = 0.9$ keeps six entries, with total probability 0.918, and departs from the model by 0.124 bits. With only three entries the distance rises to 0.761. Top-p was proposed by [Holtzman and others (2020)]({{fonte:arxiv1904_09751}}), who observed that texts composed by always choosing the most probable entries turn out to be repetitive, and that the number of reasonable entries varies greatly from one context to another. Whoever compresses must instead use the probabilities intact, since an excluded entry that did occur would have infinite cost.

# limiti

### Two explanations for the same data

The loss (@perdita-gpt) depends on the model only through the probabilities that it assigns in the contexts present in the register. A limit of principle follows.

:::proposizione{#indistinguibili} Indistinguishable rules
If two models assign the same probabilities in all the contexts that have positive probability under a distribution $P$, their cost coincides on every sample drawn from $P$, whatever its size, and whatever the difference in the remaining contexts.
:::

:::dimostrazione
With probability one a sample drawn from $P$ contains only contexts of positive probability, in which the two models coincide. The two costs are therefore sums of equal terms.
:::

In the twenty-eight sentences the verb always follows the complement and always falls within the sixth position. The rule “after the complement comes the verb” and the rule “beyond the sixth position comes the full stop” agree in all the contexts of the register and of the test sentences, drawn from the same set. By [@indistinguibili] no measurement of the cost on those sentences could separate them, and increasing the number of sentences of the same type would have been useless.

The workshop’s test is of a different nature. Assigning to the last word of the long sentence the row of another place, leaving the rest unaltered, produces an input that no real sentence possesses and in which the two rules give opposite answers. It is an intervention, and it distinguishes the explanations precisely because it breaks the dependence between length and content that the register contained.

### What four successes are worth

:::proposizione{#successi} Bound on the error rate
Let a rule fail each test with probability $\varepsilon$, independently of the others. If the probability of observing $n$ successes out of $n$ is not less than $\alpha$, one has

$$\varepsilon \le 1 - \alpha^{1/n} \le \frac{\ln(1/\alpha)}{n}.$$ {#limite-errore}
:::

:::dimostrazione
The probability of $n$ successes is $(1 - \varepsilon)^n$, and the first inequality is obtained by extracting the root. For the second, write $\alpha^{1/n} = e^{-\ln(1/\alpha)/n}$ and use $e^{-t} \ge 1 - t$.
:::

With four successes out of four and $\alpha = 0.05$ the bound (@limite-errore) allows an error rate of up to 52.7%. A hundred consecutive successes would bring it below 3%. Whoever prefers a single figure can start from a uniform distribution over $\varepsilon$ and update it with Bayes’s rule: after $n$ successes the probability of failing the next test is $1/(n + 2)$, according to Laplace’s rule ([MacKay, § 3.2]({{fonte:mackay}}); [Murphy I, § 4.6.2.9]({{fonte:murphy1}})), and with four successes it is one sixth. The statement concerns in any case sentences drawn from the same distribution as the tests, a hypothesis violated by the fifth sentence, which has two complements. An extensive examination narrows the uncertainty of the sample, and leaves whole the uncertainty that concerns the situations the examination does not contain.
