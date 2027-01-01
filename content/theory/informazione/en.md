# lettura

### Clausius’s entropy

Clausius’s quantity arises from comparing the heat exchanged with the temperature at which the exchange takes place.

:::definizione{#def-clausius} Thermodynamic entropy
The change of entropy between two states of equilibrium is the sum of the contributions

$$dS = \frac{\delta Q}{T}$$ {#clausius}

along a reversible path that joins them, where $\delta Q$ is the heat absorbed and $T$ the absolute temperature.
:::

That the sum does not depend on the path chosen is a result of thermodynamics, and allows a value of the entropy to be assigned to each state. The path serves only for the calculation. The transformation that actually took place may be irreversible.

:::proposizione{#bilancio-piccolo-scambio} The account for a small transfer of heat
If heat $Q$ passes from one body to another, their temperatures being held at $T_1$ and $T_2$ respectively, the total entropy changes by

$$\Delta S = Q \left(\frac{1}{T_2} - \frac{1}{T_1}\right),$$ {#scambio-calore}

and the change is positive if and only if $T_1 > T_2$.
:::

:::dimostrazione
For the two vessels of water the reckoning is a good approximation over an interval so short that the temperatures scarcely change. By (@clausius) the entropy of the first changes by $-Q/T_1$ and that of the second by $Q/T_2$.
:::

If 12 joules pass from 400 to 300 kelvin, the hot body loses 0.03 joules per kelvin and the cold one gains 0.04. The difference is 0.01. The direction of spontaneous transformations, which the balance of energy does not distinguish, is that in which the entropy of an isolated system grows.

:::proposizione{#rendimento-carnot} How much work can be obtained
A machine that absorbs the heat $Q$ from a body held at temperature $T_1$, gives up heat to a second held at $T_2 < T_1$ and returns periodically to the same state does work in each cycle amounting to $W \le Q (1 - T_2/T_1)$.
:::

:::dimostrazione
The heat given up is $Q - W$, by the conservation of energy. The machine returns to its own state and its entropy does not change. That of the two bodies changes by $(Q - W)/T_2 - Q/T_1$, which cannot be negative. The statement follows.
:::

Between 400 and 300 kelvin at most one quarter of the heat can become work. The twelve joules that passed directly from one body to the other could have supplied three of work, and after the passage this possibility is lost. The missing work is $T_2 \Delta S = 300 \cdot 0.01$, proportional to the increase in entropy. The definition therefore keeps an account of lost opportunities, and does not say which property of matter it measures. To find out one has to count.

# mneme

### Sources

:::definizione{#def-sorgente} Source
A discrete source is a sequence of random quantities $X_1, X_2, \ldots$ with values in a finite repertoire, together with the law that assigns its probability to every sequence $x_1, \ldots, x_n$. It is memoryless when the quantities are independent and have the same distribution $P$, and in that case

$$P(x_1, \ldots, x_n) = P(x_1)\, P(x_2) \cdots P(x_n).$$ {#senza-memoria}
:::

A source describes the law by which messages are formed. The meaning of the entries does not appear in it, and the same model describes a report, the toss of a loaded coin and the orientation of a magnet. The probabilities of (@senza-memoria) concern what the station may transmit. As soon as the report has been read the uncertainty about its content ceases, and the measure we are looking for refers to the preceding moment ([MacKay, § 2.1]({{fonte:mackay}})).

# bit

### How many questions

A sequence of $n$ answers, each with two values, can distinguish at most $2^n$ cases. To single out one among $M$ thus takes, in the worst case, at least $\log_2 M$ answers, and if $M$ is a power of two these suffice. In the other cases it is the mean that matters.

:::teorema{#numero-cassetti-sia} A cabinet whose size is not a power of two
Let $M = 2^k + m$ with $0 \le m < 2^k$. If the $M$ cases are equally probable, the least mean number of answers that singles them out is

$$k + \frac{2m}{M}.$$ {#media-domande}
:::

:::dimostrazione
A procedure without useless questions is represented by a tree in which every question has two branches and every case is a leaf. Suppose that two leaves lie at depths $a$ and $b$, with $b \ge a + 2$, where $b$ is the greatest. The deepest leaf has a sister. Removing the pair gives a single leaf at depth $b - 1$, and dividing in two the leaf at depth $a$ restores the number of cases. The total of the depths changes by $a + 2 - (b + 1) < 0$, and the tree was not the best. In the best tree, if $d$ is the least depth of a leaf, all leaves lie at depth $d$ or $d+1$. All $2^d$ nodes at the shallower level are present and at least one is a leaf. Thus $2^d \le M < 2^{d+1}$ and $d=k$. Of the $2^k$ nodes at depth $k$ one divides $m$, which give $2m$ leaves, and the other $2^k - m$ are leaves. In all they are $M$, and the mean of the depths is (@media-domande).
:::

For six drawers $k = 2$ and $m = 2$, and the mean is $16/6 \approx 2.667$ answers, against $\log_2 6 \approx 2.585$. The excess depends on the impossibility of dividing six drawers into equal parts at every step. If we look for several keys at once, placed independently and uniformly at random in different cabinets, the combinations are $6^n$ and the mean number of answers per key approaches $\log_2 6$, because the overall excess remains less than one.

# sorpresa

### The logarithm of the probability

:::definizione{#def-sorpresa} Surprise
The surprise of an outcome $x$ of probability $P(x) > 0$ is $I(x) = -\log_2 P(x)$, expressed in bits.
:::

It is never negative, it is zero only for a certain outcome and it grows as the probability decreases.

:::proposizione{#addizione-sorprese} Adding surprises
For two outcomes $A$ and $B$ with $P(A \cap B)>0$ we have $I(A \cap B) = I(A) + I(B ∣ A)$, where $I(B ∣ A) = -\log_2 P(B ∣ A)$. If they are independent, $I(A \cap B) = I(A) + I(B)$.
:::

:::dimostrazione
Take the logarithm of $P(A \cap B) = P(A)\, P(B ∣ A)$. For independent outcomes $P(B ∣ A) = P(B)$.
:::

The news that it is raining both on Nereide-7 and on Helion-9 has probability 1/200 and surprise $1 + 6.644 = 7.644$ bits, provided that rainfall in the two cities is independent. A disturbance common to both would require the conditional probability to be used.

Additivity, which is here a consequence, is enough to determine the formula.

:::teorema{#unicita-misura-puntuale} Uniqueness of the pointwise measure
Let $f(p)$ be continuous for $0 < p \le 1$, with $f(pq) = f(p) + f(q)$ and $f(1/2) = 1$. Then $f(p) = -\log_2 p$.
:::

:::dimostrazione
Put $g(t) = f(2^{-t})$ for $t \ge 0$. Then $g(s + t) = g(s) + g(t)$ and $g(1) = 1$. Adding $m$ times one finds $g(m) = m$, and since $n\, g(m/n) = g(m)$ we have $g(m/n) = m/n$. By continuity $g(t) = t$ for every $t \ge 0$. It remains to put $t = -\log_2 p$.
:::

Whoever wants a measure that depends only on the probability, that adds up for independent pieces of news and that makes no jumps has therefore no choice other than that of the unit. The name of information lends itself, however, to a misunderstanding. The toss of a fair coin yields a whole bit. If the coin is independent of the weather, that bit will be of no help to the fisherman on Nereide-7 in deciding whether to take in his nets ([MacKay, § 4.1]({{fonte:mackay}})).

# entropia

### Definition and properties

:::definizione{#def-entropia} Shannon entropy
The entropy of a quantity $X$ with distribution $P$ is the mean surprise,

$$H(X) = -\sum_x P(x) \log_2 P(x).$$ {#shannon}

Terms with $P(x) = 0$ are counted as zero.
:::

The convention is the only continuous one. With $p = 2^{-t}$ we have $-p \log_2 p = t\, 2^{-t}$, which tends to zero as $t$ grows. An almost impossible outcome surprises greatly, but so seldom that it does not contribute to the mean. The case of a model that declares impossible what can happen is different, because then the probability that weighs and the one that surprises do not coincide and the mean cost is infinite.

:::teorema{#entropia-massima} The extreme values
For a quantity with $M$ possible values $0 \le H(X) \le \log_2 M$. The minimum occurs only when one value is certain, the maximum only when all are equally probable.
:::

:::dimostrazione
Every term of (@shannon) is non-negative, and vanishes only if $P(x)$ is zero or one. For the maximum use $\ln u \le u - 1$, with equality only for $u = 1$. Summing over the values with $P(x) > 0$,

$$H(X) - \log_2 M = \frac{1}{\ln 2} \sum_x P(x) \ln \frac{1}{M P(x)} \le \frac{1}{\ln 2} \sum_x \left(\frac{1}{M} - P(x)\right) \le 0.$$

Equality requires $P(x) = 1/M$ for every value.
:::

:::esempio{#sorgente-binaria-eventi} The binary source
If there are two outcomes, with probabilities $p$ and $1 - p$, the entropy is $H_2(p) = -p \log_2 p - (1 - p) \log_2 (1 - p)$. For Nereide-7 it is one bit, for Vesper-3 0.811, for Helion-9 0.0808.
:::

:::proposizione{#massimo-entropia-binaria} The shape of binary entropy
For $0 < p < 1$ we have $H_2'(p) = \log_2 \left((1 - p)/p\right)$ and $H_2''(p) = -1/(p (1 - p) \ln 2)$. The function grows up to $p = 1/2$, where it is one, then decreases, and it is concave everywhere.
:::

:::dimostrazione
Differentiate $\log_2 p = \ln p/\ln 2$. The first derivative is positive for $p < 1/2$ and negative for $p > 1/2$, the second is always negative.
:::

Concavity has a meaning. If the climate were uncertain between two values $p$ and $q$ with equal probability, the report would have entropy $H_2 \left((p + q)/2\right)$, never less than the mean of $H_2(p)$ and $H_2(q)$. Not knowing which of the two climates is the true one cannot reduce the uncertainty. Near zero the curve rises very steeply, and this is why a rare event, which occupies one hundredth of the days, still requires 0.08 bits.

# microstati

### A choice in two steps

Let $K$ be the reading of an instrument that depends only on the state $M$ of the system. To know $M$ means to know $K$ and then which, among the states compatible with that reading, is the true one.

:::teorema{#singoli-dispacci-regola} From individual dispatches to the grouping rule
If $K$ is a function of $M$,

$$H(M) = H(K) + \sum_k P(K = k)\, H(M ∣ K = k).$$ {#raggruppamento}
:::

:::dimostrazione
For every state $m$ with reading $k$ we have $P(m) = P(k)\, P(m ∣ k)$, and hence $I(m) = I(k) + I(m ∣ k)$. Average over all the states. The first term gives $H(K)$, the second, collected by reading, the sum.
:::

Rule (@raggruppamento) can be applied several times, and the entropy does not depend on the order in which a choice is divided into steps ([MacKay, § 2.5]({{fonte:mackay}})). For the four magnets the readings have probabilities 1/16, 4/16, 6/16, 4/16 and 1/16. The reading carries 2.031 bits on average, and $\frac{8}{16} \log_2 4 + \frac{6}{16} \log_2 6 \approx 1.969$ remain. The sum is four, whatever instrument is used. A different instrument would divide the total differently.

Shannon showed that this property, together with two others that are quite natural, determines the formula.

:::teorema{#misura-shannon} Uniqueness of entropy
Let a measure $H(p_1, \ldots, p_m)$ of the uncertainty of a choice be sought that is continuous in the probabilities, that for $n$ equally probable cases grows with $n$, that satisfies the grouping rule and that is one for two equally probable cases. The only possible one is $-\sum_i p_i \log_2 p_i$.
:::

:::dimostrazione
Let $A(n)$ be the measure for $n$ equally probable cases. Choosing among $nm$ cases is the same as choosing among $n$ groups and then among $m$ cases, and $A(nm) = A(n) + A(m)$. Given a positive integer $k$ let $2^r \le n^k < 2^{r+1}$. Since $A$ grows, $r \le k A(n) < r + 1$, and the same holds for $k\log_2 n$. The two quantities thus differ by less than $1/k$, with $k$ arbitrary, and $A(n) = \log_2 n$. Now let $p_i = n_i/N$ be fractions. Choosing among $N$ equally probable cases is the same as choosing a group with probability $p_i$ and then one of its $n_i$ cases. Hence $\log_2 N = H(p) + \sum_i p_i \log_2 n_i$, from which $H(p) = -\sum_i p_i \log_2 (n_i/N)$. Continuity extends the result to all probabilities.
:::

Other lists of conditions lead to the same formula ([Polyanskiy and Wu, § 1.2]({{fonte:polyanskiyWu}})). What matters more than the axioms, however, is that entropy solves problems stated without naming it, such as that of the [pages needed for a diary](#compressione).

# equilibrio

### Boltzmann, Gibbs and Shannon

:::definizione{#def-gibbs} Statistical entropy
The Boltzmann entropy of a macrostate with $\Omega$ microstates is $S_B = k_B \ln \Omega$. The Gibbs entropy of a distribution $p$ over the microstates is $S_G = -k_B \sum_i p_i \ln p_i$.
:::

If the compatible microstates are equally probable the two coincide. Comparison with (@shannon) gives $S_G = k_B \ln 2 \cdot H$, provided that the two formulae concern the same distribution over the same microstates. One bit corresponds to about $9.57 \cdot 10^{-24}$ joules per kelvin.

:::proposizione{#conteggio-banco-n} Counting arrangements of N magnets
The microstates with $k$ arrows up are $\Omega(k) = \frac{N!}{k!\,(N - k)!}$, and if all $2^N$ photographs are equally probable the reading $k$ has probability $\Omega(k)/2^N$.
:::

:::dimostrazione
The $k$ places are chosen, in order, in $N (N - 1) \cdots (N - k + 1) = N!/(N - k)!$ ways. The same choice has been counted $k!$ times.
:::

:::teorema{#letture-stabili} The stability of the reading
For every $\varepsilon > 0$ the probability that the fraction of arrows up differs from one half by at least $\varepsilon$ does not exceed $1/(4 N \varepsilon^2)$.
:::

:::dimostrazione
An arrow, counted as one or zero, has variance 1/4. The fraction $F$ of $N$ independent arrows has mean one half and variance $1/(4N)$. Since $(F - 1/2)^2 \ge \varepsilon^2$ in all the cases counted, the variance is at least $\varepsilon^2$ multiplied by their probability.
:::

With $\varepsilon = 0.1$ and a hundred magnets the bound is 25%. The exact count gives 5.7%, for a departure of at least ten includes the readings 40 and 60. Leaving out the two end points would give 3.5%. Generous as it is, the bound shows that we can narrow the tolerance in proportion to $1/\sqrt{N}$ and keep the same guarantee. With $10^{22}$ magnets a visible departure is exceedingly unlikely.

### The canonical distribution

A magnet in contact with a heat bath has no fixed energy. Through the temperature its mean value is known.

:::teorema{#distribuzione-canonica-principio} The canonical distribution and Jaynes’s principle
Among the distributions over the microstates with energies $E_i$ and assigned mean $U$, lying strictly between the least and the greatest energy, the one of maximum entropy is

$$p_i = \frac{e^{-\beta E_i}}{Z}, \quad Z = \sum_j e^{-\beta E_j},$$ {#canonica}

with $\beta$ chosen so that the mean is $U$. Its entropy, in natural units, is $S = \beta U + \ln Z$.
:::

:::dimostrazione
From (@canonica) $-\ln p_i = \beta E_i + \ln Z$, and averaging gives $S$. Let $q$ be another distribution with the same mean. Then $-\sum_i q_i \ln p_i = \beta U + \ln Z = S$, and

$$S - \left(-\sum_i q_i \ln q_i\right) = \sum_i q_i \ln \frac{q_i}{p_i} \ge 0.$$

The last quantity is a divergence, non-negative by [Gibbs’ inequality](#disuguaglianza-gibbs-limite) and zero only if $q = p$. Differentiating the mean with respect to $\beta$ gives the negative of the variance of $E$. The mean therefore decreases continuously as $\beta$ runs from $-\infty$ to $+\infty$, with the greatest and least energies as its limits. At an end point the weight is shared equally among the states of that energy alone.
:::

In 1957 Jaynes proposed to read the result as a rule of inference, which requires that nothing be assumed beyond what is known. The sum $Z$ is called the partition function. For the two energy levels zero and $\varepsilon$ with $\beta \varepsilon = \ln 3$ we have $Z = 4/3$, and the arrow is up with probability 1/4. The same form will reappear in the [softmax](../transformer/#variazionale), which turns the scores of a network into probabilities.

The parameter $\beta$ has so far been a number introduced to satisfy a constraint. Two bodies in contact reveal its meaning.

:::teorema{#temperatura-entropia} Temperature
If the mean energy of a canonical system changes by $dU$, with the levels fixed, the entropy changes by $dS = \beta\, dU$. For two bodies that can only exchange energy the total entropy is greatest when the two values of $\beta$ are equal, and it grows if an infinitesimal amount of energy passes from the body with the smaller $\beta$ to the one with the larger $\beta$.
:::

:::dimostrazione
Differentiate $S = \beta U + \ln Z$. The derivative of $\ln Z$ with respect to $\beta$ is $-U$, and $dS = \beta\, dU + U\, d\beta - U\, d\beta$. If the first body gives up an infinitesimal quantity of energy $\delta$ to the second, the total entropy changes by $(\beta_2 - \beta_1)\, \delta$. It is positive if $\beta_2 > \beta_1$. Since $\beta$ decreases when the mean energy grows, as the exchange goes on the two values approach each other, and the entropy is greatest when they coincide.
:::

Comparing $dS = \beta\, dU$ with (@clausius), and returning the entropy to physical units, one finds $\beta = 1/(k_B T)$. Formula (@scambio-calore) and the theorem say the same thing. Heat passes from hot to cold because in that direction the number of arrangements compatible with what is observed grows ([Polyanskiy and Wu, exercise III.16]({{fonte:polyanskiyWu}})). What remains outside the theorem is the way in which the maximum is reached, which requires a description of the motion.

# laboratorio

### A mean over many histories

The mean observed in a diary of $n$ days is $\frac{1}{n} \sum_t I(X_t)$, and the entropy is its expected value. That the former approaches the latter is a theorem.

:::teorema{#fluttuazioni-media-osservata} Fluctuations of the observed mean
For a memoryless source let $v$ be the variance of the surprise of one symbol. The probability that the observed mean differs from $H(X)$ by at least $\varepsilon$ does not exceed $v/(n \varepsilon^2)$.
:::

:::dimostrazione
The surprises of the single days are independent, with mean $H(X)$ and variance $v$. Their mean has variance $v/n$, and the argument is that of [@letture-stabili].
:::

If it rains with probability $0<p<1$, the surprise of rain less that of sunshine is $\log_2 \left((1 - p)/p\right)$, and the variance is $v = p (1 - p) \log_2^2 \left((1 - p)/p\right)$. On Nereide-7 it is zero, because the two outcomes cost the same. On Helion-9 it is 0.435, and after a hundred days the typical deviation of the mean is 0.066 bits, almost as much as the entropy one would like to measure. After a hundred years it is 0.0035.

With probability one the mean of an indefinitely long diary tends to $H(X)$. This result, stronger than the preceding one, is the strong law of large numbers. Neither of the two promises that the deviation decreases at every step, or that a spell of rain is made up for by one of sunshine. The excess rainy days remain in the account, and lose importance because the divisor grows.

# compressione

### Typical diaries

:::definizione{#def-tipica} Typical sequence
A sequence of $n$ symbols is typical, with tolerance $\varepsilon$, when its surprise per symbol differs from $H(X)$ by less than $\varepsilon$.
:::

:::teorema{#diari-tipici} The typical sequences
For a memoryless source the typical sequences have a total probability of at least $1 - v/(n \varepsilon^2)$, and their number does not exceed $2^{n (H + \varepsilon)}$. A set of sequences with $2^{n (H - 2\varepsilon)}$ elements has a probability that tends to zero.
:::

:::dimostrazione
The surprise of a sequence is the sum of the surprises of the symbols, and the first statement is [@fluttuazioni-media-osservata]. Every typical sequence has probability at least $2^{-n (H + \varepsilon)}$. The sum of their probabilities does not exceed one, and this limits their number. In the last set consider separately the sequences that are not typical, whose probability tends to zero. The typical ones each have probability at most $2^{-n (H - \varepsilon)}$, and all together at most $2^{-n \varepsilon}$.
:::

As the length grows, a typical subset of the $2^n$ binary diaries accounts for almost all the probability. The estimate $2^{nH}$ gives the exponential scale of its size ([MacKay, §§ 4.4–4.5]({{fonte:mackay}})). At a fixed tolerance, the surprise per day is close to the entropy. The probabilities of individual diaries can differ by many orders of magnitude. In the thousand days of Helion-9, with $\varepsilon = 0.04$, the typical diaries are those that contain from four to sixteen rainy days. They gather 96.4% of the probability and are about $2^{115}$ out of $2^{1000}$. The wholly sunny diary, which is the most probable of all with $0.99^{1000}$, about one chance in twenty-three thousand, is not typical. Its surprise is 14.5 bits, against the 80.8 of a diary with ten rainy days, but the diaries with ten rainy days are about $2^{77.8}$.

### The limit of the mean length

To go from the diary to the tape we need a result about prefix codes. We shall use it here to do the sum. In the third chapter, when we arrange the codewords for the months on a tree, we shall prove it.

:::teorema{#limite-lunghezza-media} A bound on the mean length
If $L_n$ is the least mean length of a binary prefix code for blocks of $n$ symbols of a memoryless source,

$$H(X) \le \frac{L_n}{n} < H(X) + \frac{1}{n}.$$ {#limite-codice}
:::

:::dimostrazione
A block has entropy $n H(X)$, the sum of those of the symbols. The [theorem on the mean length](../compressione/#lunghezza-energia), applied to the blocks, gives $n H(X) \le L_n < n H(X) + 1$.
:::

The typical sequences explain why the limit can be reached. For our binary diaries write a zero followed by the number of the diary in $\lceil n(H+\varepsilon)\rceil$ digits if it is typical, a one followed by the $n$ original digits otherwise. The first digit tells the recipient how many more to read. If $a_n$ is the probability of an atypical diary, the mean cost per day is at most $H+\varepsilon+2/n+a_n$. The last two terms tend to zero and we can make $\varepsilon$ as small as we please. Formula (@limite-codice) is more precise and holds for short blocks as well. For a month of Helion-9 the entropy is 2.424 bits, whereas the rule of the opening zero spends 8.809 on average.

# canale

### Mutual information

:::definizione{#def-mutua} Conditional entropy and mutual information
The entropy of $X$ given $Y$ is the mean $H(X ∣ Y) = \sum_y P(y)\, H(X ∣ Y = y)$. The mutual information is the mean reduction of the uncertainty, $I(X; Y) = H(X) - H(X ∣ Y)$.
:::

:::teorema{#informazione-mutua-capacita} Properties of mutual information
One has

$$I(X; Y) = \sum_{P(x,y)>0} P(x, y) \log_2 \frac{P(x, y)}{P(x)\, P(y)} \ge 0,$$ {#mutua}

with equality only if $X$ and $Y$ are independent. In particular $I(X; Y) = I(Y; X)$ and $H(X ∣ Y) \le H(X)$.
:::

:::dimostrazione
The difference between the two entropies is the mean of $\log_2 \left(P(x ∣ y)/P(x)\right)$, and $P(x ∣ y) = P(x, y)/P(y)$. The expression obtained is symmetric in the two quantities. It is the divergence between the joint distribution and the product of the two marginals, non-negative by [Gibbs’ inequality](#disuguaglianza-gibbs-limite) and zero only if the two coincide.
:::

The inequality concerns the mean. A particular reading may increase the uncertainty, as will be seen in the [next chapter](../inferenza/#bit). Interchange the records at the two ends of the line and (@mutua) stays the same. From their agreement alone we could never tell at which end the telegraphist sat.

The maximum of $I(X; Y)$ as the input frequencies vary is the [capacity](../comunicazione/#def-capacita) of the channel. For a line that inverts 10% of the digits it is $1 - H_2(0.1) \approx 0.531$ bits per use, and it is reached with equiprobable inputs like those of Nereide-7. With the frequencies of Helion-9 the receiver reads “rain” with probability $0.01\cdot0.9 + 0.99\cdot0.1 = 0.108$. The same line carries only $H_2(0.108) - H_2(0.1) \approx 0.025$ bits.

# modelli

### Cross-entropy and divergence

:::definizione{#costo-risparmiare} The cost that can be saved
If the outcomes have distribution $P$ and the model declares $Q$, the mean cost is the cross-entropy $H(P, Q) = -\sum_x P(x) \log_2 Q(x)$. The Kullback–Leibler divergence, also written $\KL(P \,\|\, Q)$, is its excess over the entropy,

$$D(P \,\|\, Q) = H(P, Q) - H(P) = \sum_x P(x) \log_2 \frac{P(x)}{Q(x)}.$$ {#divergenza}
:::

:::teorema{#disuguaglianza-gibbs-limite} Gibbs’ inequality
For any two distributions $D(P \,\|\, Q) \ge 0$, with equality only if $P = Q$.
:::

:::dimostrazione
If $Q(x) = 0$ for an outcome with $P(x) > 0$ the divergence is infinite. Otherwise, from the inequality $\ln u \le u - 1$ with $u = Q(x)/P(x)$, summing over the outcomes with $P(x) > 0$,

$$-\ln 2 \cdot D(P \,\|\, Q) = \sum_x P(x) \ln \frac{Q(x)}{P(x)} \le \sum_x Q(x) - 1 \le 0.$$

Equality requires $u = 1$ for all these outcomes.
:::

It therefore pays to give an honest forecast. Anyone who believes the distribution to be $P$ and must pay the surprise of each outcome minimises the expected cost by declaring precisely $P$. A score that merely counted how many times the most probable outcome comes true would not have this property, and would reward in the same way Kade and anyone who predicted sunshine with 51%.

The divergence is not a distance, because (@divergenza) can change when the distributions are exchanged. To use the model of Nereide-7 on Helion-9 costs on average 0.919 bits a day more than the right model. On the return journey the extra charge rises to 2.329 bits. The most serious error is to attribute too small a probability to what happens often. On a single day the difference between the costs may have the opposite sign, as on Kade’s first day, and the theorem concerns the mean.

# macchina

### Learning by minimising the cost

Suppose the machine treats the days as independent and gives each the same probability of rain. A record of $n>0$ days with $k$ rainy days does not contain the true probability. It offers a frequency $r = k/n$, and on this the machine adjusts its own prediction $q$.

:::teorema{#criterio-apprendimento} The learning criterion
The mean cost of the record is

$$L(q) = -r \log_2 q - (1 - r) \log_2 (1 - q) = H_2(r) + D(r \,\|\, q),$$ {#costo-registro}

where the divergence is that between the binary sources of probability $r$ and $q$. Its minimum occurs for $q = r$, which is also the value that makes the probability of the record greatest.
:::

:::dimostrazione
Collect the $k$ days of rain and the $n - k$ of sunshine. Adding and subtracting $H_2(r)$ one finds the second form, which by Gibbs’ inequality is least when $q = r$. The model assigns to the record the probability $q^k (1 - q)^{n - k} = 2^{-n L(q)}$, which is greatest when $L$ is least.
:::

:::proposizione{#peso-derivata-distribuzione} One weight, one derivative and a two-level distribution
If the prediction depends on a weight $w$ through $q = 1/(1 + e^{-w})$, then $w = \ln \left(q/(1 - q)\right)$ and

$$\frac{dL}{dw} = \frac{q - r}{\ln 2}.$$ {#derivata-peso}
:::

:::dimostrazione
We have $\frac{dL}{dq} = \frac{q - r}{q (1 - q) \ln 2}$ and $\frac{dq}{dw} = q (1 - q)$. Their product is (@derivata-peso).
:::

In the canonical distribution of a two-level system $q$ is the probability of the upper level, with $w = -\beta \varepsilon$. The correction is proportional to the error of the prediction. For $r = 1/4$ and $w = 0$ the derivative is 0.361, and a unit step takes the weight to −0.361 and the prediction from 50% to 41.08%. If the record contains only sunshine the prediction approaches zero without reaching it with a finite weight.

Minimising the cost on the record may take us away from the minimum expected cost on future days. The latter is $H_2(p) + D(p \,\|\, q)$, with the true probability $p$ in place of $r$. In the ten days of Helion-9 with one rainy day, starting from the exact prediction of 1%, the first step takes $q$ to 1.14%. The cost on the record falls from 0.677 to 0.661 bits, the one expected on the days to come rises from 0.08079 to 0.08092. Going on as far as the minimum of the record, $q = 0.1$, the expected cost would reach 0.184 bits. How far a short record can be trusted is the subject of the [chapter on learning](../apprendimento/#lettura).

# parole

### Breaking up a sequence

:::teorema{#regola-catena} The chain rule
For every distribution $Q$ over sequences, for any sequence whose prefixes have positive probability,

$$Q(x_1, \ldots, x_n) = \prod_{t=1}^{n} Q(x_t ∣ x_1, \ldots, x_{t-1}),$$ {#catena}

and the cost of a sequence is the sum of the costs of its symbols, each assessed with knowledge of the preceding ones. For the entropies, $H(X_1, \ldots, X_n) = \sum_t H(X_t ∣ X_1, \ldots, X_{t-1})$.
:::

:::dimostrazione
For two symbols (@catena) is the definition of conditional probability, and one proceeds by adding one at a time. The logarithm turns the product into a sum. Averaging the costs when $Q$ is the true distribution gives the entropies.
:::

The rule holds however the symbols depend on one another. We can predict a text one symbol at a time. For a stationary source the terms of the sum never increase. To see why, move a stretch of the diary forward by one day. By stationarity the law of the whole stretch stays the same, and so does the mean cost of its last bulletin. [Knowing one more day of its past cannot raise that cost](#informazione-mutua-capacita). Let a fair coin decide the weather on the first day. If sunshine and rain alternate thereafter, the first bulletin costs one bit and the rest cost nothing. If we toss the coin afresh every morning, each bulletin costs one bit. Any single day, taken by itself, has the same distribution in the two diaries.

:::definizione{#def-perplessita} Perplexity
If a model has a mean cost of $b$ bits per symbol on a text, its perplexity is $2^b$, the number of equally probable alternatives that would give the same cost.
:::

The tiny GPT gives “abbaia” a probability of 97.08%. If the word appears, the surprise is 0.04 bits. To judge the calibration of the forecast we need many occasions. In fresh texts mark the places where the model gives some word a probability close to 97%. At what fraction of those places does the proposed word actually occur? With good calibration we expect about 97%.

# nastro

### How much information a decision needs

Suppose again that the days are independent with the same probability of rain and that it rained on just one day of the month. The thirty dates are then equally probable. The five digits of the tape single out the date, which has entropy $\log_2 30 \approx 4.907$ bits. The Council needed to know only whether the rain had fallen by day twelve. This answer is a function $A$ of the date, with probability $12/30$ of a yes, and its entropy is $H_2(0.4) \approx 0.971$ bits.

:::teorema{#domande-decisione} Questions and decisions
Let a procedure ask one question at a time, with two possible answers, choosing each question in the light of the preceding answers, until the quantity $A$ is determined. The mean number of questions is at least $H(A)$.
:::

:::dimostrazione
The possible complete strings of answers form a prefix code. Once we reach the end of one string, we ask no further questions. By the [bound on mean length](../compressione/#lunghezza-energia) we borrowed for the diary, the mean number of questions is at least the entropy of the final string $Z$. Since $A$ is a function of $Z$, (@raggruppamento) gives $H(Z) \ge H(A)$.
:::

Reading the tape from the left, the answer is decided after one digit if this is one, after two if the first are 00, after three if the tape begins with 01. The three groups contain 14, 8 and 8 dates respectively. On average $(14 + 2 \cdot 8 + 3 \cdot 8)/30 = 1.8$ digits are read, almost twice the limit, and the secretary found himself in the longest case. With the first three he had acquired $\log_2 (30/4) \approx 2.907$ bits about the date, more than were needed, and he still lacked two in order to know it.

Had they known the Council’s question in advance at Vesper-3, they could have answered it with a single digit. If they wished to keep the date as well, however, they would have met with a difficulty. A “no” left eighteen possible dates and the remaining four digits of the tape could distinguish only sixteen.
