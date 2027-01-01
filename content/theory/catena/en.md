# lettura

### The model

:::definizione{#def-catena-nascosta} Hidden Markov model
A sequence of states $s_1, \ldots, s_T$, each among $N$ possible ones, is a Markov chain with initial probabilities $\pi_i$ and transition probabilities $A_{ij} = P(s_{t+1} = j ∣ s_t = i)$. At every step the state produces a sign $o_t$ with probability $E_j(o_t) = P(o_t ∣ s_t = j)$, without regard to the other states and the other signs. Only the signs are observed.
:::

The definition contains two hypotheses of independence. Given the present state, the future of the chain does not depend on the past. Given the present state, the sign does not depend on anything else. It follows that the joint probability of a history and of a register is a product,

$$P(o, s) = \pi_{s_1} E_{s_1}(o_1) \prod_{t=2}^{T} A_{s_{t-1} s_t} E_{s_t}(o_t).$$ {#prodotto-storia}

The signs taken by themselves may depend on one another even a long way apart. The link runs through the states. Here the model differs from the [mixture of bells](../strutture/#lettura). If all the rows of $A$ were alike, knowing which bell gave today’s sign would tell us nothing about the choice of tomorrow’s bell ([Murphy II, § 29.2]({{fonte:murphy2}})).

# nastro

### The three questions

The director’s questions correspond to three different operations on (@prodotto-storia).

- The credibility of the tape is the sum over all the histories, $P(o) = \sum_s P(o, s)$.
- For a single day one seeks the conditional distribution $P(s_t ∣ o)$, which is obtained by summing over all the other days. The entire diary is the history that makes $P(o, s)$ greatest.
- To estimate the unknown probabilities one seeks the values of $\pi$, $A$ and $E$ that make $P(o)$ greatest.

A direct solution to each would require a list of $N^T$ histories, and in the three cases the list is avoided for the same reason. The expression (@prodotto-storia) is a product of factors that link only neighbouring days, and a sum, or a maximum, over a product of this kind can be carried out one day at a time.

:::esempio{#giorno-quattro} One day in four
Let $u$ be the frequency of the days of rain. In the steady state as many begin as end, $(1 - u) \cdot 0.1 = u \cdot 0.3$, and $u = 1/4$, as the [theorem on frequencies](../generazione/#frequenze-lunghe) requires. A click thus occurs on $\frac{1}{4} \cdot 0.3 + \frac{3}{4} \cdot 0.1 = 0.15$ of the days.
:::

The persistence of the weather is transmitted to the clicks, attenuated by the noise of the relay.

:::proposizione{#correlazione-segni} Correlation between the signs
In a stationary chain with two states and probabilities of change $a$ and $b$, let $e_0$ and $e_1$ be the probabilities of a click in the two states and $u$ the frequency of the second. Then, for $k \ge 1$,

$$&\Cov(o_t, o_{t+k}) \\ &\quad = (e_1 - e_0)^2\, u (1 - u)\, (1 - a - b)^k.$$ {#covarianza-segni}
:::

:::dimostrazione
Given the states, the signs of two different days are independent and have means $e_{s_t}$ and $e_{s_{t+k}}$. The covariance of the signs is therefore that of the two means, which differ from a constant by $(e_1 - e_0)$ times the indicator of rain. The indicator has variance $u(1 - u)$, and its covariance with the initial value is multiplied at every step by $1 - a - b$, as is the deviation of the probability from its stationary value.
:::

For Vesper-3 the expression (@covarianza-segni) is 0.0045 at one day. A click takes the probability of the next from 0.15 to 0.18. The decay is that of an [autoregression](../serie/#cisterna) with factor 0.6, while the variance of a sign contains in addition the noise proper to the relay, which leaves no trace on the following days.

# avanti

### The sum carried out one day at a time

:::teorema{#ricorsione-avanti} Forward recurrence
Let $a_t(j) = P(o_1, \ldots, o_t, s_t = j)$. Then $a_1(j) = \pi_j E_j(o_1)$ and

$$a_t(j) = E_j(o_t) \sum_{i} a_{t-1}(i)\, A_{ij}, \quad P(o) = \sum_j a_T(j).$$ {#avanti-formula}

The calculation requires a number of operations proportional to $N^2 T$.
:::

:::dimostrazione
The probability $P(o_1, \ldots, o_t, s_{t-1} = i, s_t = j)$ is the product of $a_{t-1}(i)$, of $A_{ij}$ and of $E_j(o_t)$, by the two hypotheses of independence. Summing over $i$ one obtains $a_t(j)$. The last equality sums over the final state. At every step $N$ sums of $N$ products are computed.
:::

The sum over $N^T$ histories is reduced to $T$ steps because all the histories that arrive in the same state assign the same probability to any given continuation, and the common factor can be collected once only. It is the distributive property, and [MacKay (§ 25.3)]({{fonte:mackay}}) presents the algorithm in this form, as the passing of messages along a trellis. The procedure would break down if today’s sign depended directly on a distant state, because two histories that had arrived in the same box would no longer be equivalent.

### Predicting and correcting

The numbers $a_t(j)$ rapidly become minute. It is convenient to divide them at every step by their sum, and the result has a more direct meaning.

:::proposizione{#filtro-stati} The filter
Let $f_t(j) = P(s_t = j ∣ o_1, \ldots, o_t)$ for a register with $P(o) > 0$. Prediction starts with $p_1(j) = \pi_j$. The first formula below holds from the second day on, the other two from the first.

$$p_t(j) = \sum_i f_{t-1}(i)\, A_{ij}, \quad f_t(j) = \frac{E_j(o_t)\, p_t(j)}{Z_t}, \quad Z_t = \sum_j E_j(o_t)\, p_t(j).$$ {#filtro-formule}

The number $Z_t$ is the probability of the sign $o_t$ given the preceding ones, and the cost of the register is $-\sum_t \log_2 Z_t$ bits.
:::

:::dimostrazione
The first formula sums over yesterday’s possible states. The second is [Bayes’ rule](../inferenza/#regola) with initial probability $p_t$. The denominator sums the joint probabilities of the sign and of the state, given the past signs. The product of the $Z_t$ is $P(o)$ by the [chain rule](../informazione/#regola-catena).
:::

Every day thus comprises a prediction, which spreads the probability according to the table of transitions, and a correction, which concentrates it according to the sign read ([Murphy II, § 9.2.2]({{fonte:murphy2}})). The same alternation will be found again in the following chapter with continuous states. The tape 0010111000 costs 11.832 bits. With independent days and the same probability of a click, 12.355 are needed. On this tape the memory of the weather thus saves just over half a bit.

# indietro

### The message that goes back

:::teorema{#conto-ritroso} Backward recurrence
Let $b_t(i) = P(o_{t+1}, \ldots, o_T ∣ s_t = i)$, with $b_T(i) = 1$. Then

$$b_t(i) = \sum_j A_{ij}\, E_j(o_{t+1})\, b_{t+1}(j), \quad P(s_t = j ∣ o) = \frac{a_t(j)\, b_t(j)}{\sum_i a_t(i)\, b_t(i)}.$$ {#indietro-formula}

The denominator is equal to $P(o)$ for every $t$.
:::

:::dimostrazione
Sum over $s_{t+1} = j$. Given $s_{t+1}$, the observation $o_{t+1}$ is independent of both $s_t$ and the entire string of later observations. Once the new state is known, the law of that string no longer depends on the old state either. This gives the three factors. The observations within the string may still depend on one another. For the second formula, given $s_t$, the observations up to and including that day are independent of those that follow. Hence $P(o, s_t = j) = a_t(j)\, b_t(j)$. Summing over $j$ gives $P(o)$ whichever day we choose.
:::

The last observation offers a free check. If the results for two days differ, apart from rounding and with the rows left unscaled, one of the two tables contains an error. The factor $b_t$ is not a probability distribution over the states, and its two entries may both be small. What counts is their ratio. For the fourth day of the tape $\log_2 (b_4(\text{rain})/b_4(\text{dry})) \approx 1.811$, and the probability of rain passes from 31% to 61.2%.

:::proposizione{#futuro-aiuta} The future helps on average
The mean uncertainty about the state of a day, given the entire register, is not greater than the one had by knowing only the signs up to that day.
:::

:::dimostrazione
It is the inequality $H(s_t ∣ o_1, \ldots, o_T) \le H(s_t ∣ o_1, \ldots, o_t)$. The difference is the mutual information between the state and the future signs, given the past ones, which is not negative.
:::

The statement concerns the mean over all the possible registers. In a particular case the future may increase the doubt. In the tape examined the sum of the uncertainties of the ten days is 8.721 bits with the filter and 8.875 with smoothing, because the clicks of the fifth, sixth and seventh day call into question evenings that the filter had judged almost certainly dry.

# cammino

### The maximum in place of the sum

:::teorema{#viterbi} Viterbi’s algorithm
Let $m_t(j)$ be the smallest cost, in bits, of a history that ends in $j$ on day $t$ and explains the first $t$ signs. Start with $m_1(j) = -\log_2[\pi_j E_j(o_1)]$, assigning infinite cost to probability zero. For $t \ge 2$ one has

$$m_t(j) &= \min_i \left[m_{t-1}(i) - \log_2 A_{ij}\right] \\ &\quad - \log_2 E_j(o_t).$$ {#viterbi-formula}

If for every box the state $i$ that gives the minimum is noted down, the most probable history is traced back from the least costly box of the last day.
:::

:::dimostrazione
The cost of a history is the sum of the costs of the initial state, the transitions and the signs, by taking the negative logarithm of (@prodotto-storia). Consider the best history that ends in $j$ passing through $i$ the day before. Its part up to day $t - 1$ must be the best among those that end in $i$. If it were not, it could be replaced by a less costly one, leaving the rest unchanged. The minimum over $i$ is the formula.
:::

The formula (@viterbi-formula) is obtained from (@avanti-formula) by replacing the sum with the minimum and the product with the sum of the costs, and the two recurrences travel along the same trellis. MacKay calls them the min–sum algorithm and the sum–product algorithm (§§ 25.3 and 26.3).

:::esempio{#costo-casella} A cost for every box
On the first day, with a silence, dry costs $-\log_2(0.75 \cdot 0.9) \approx 0.567$ bits and rain $-\log_2(0.25 \cdot 0.7) \approx 2.515$. On the second day the “rain” box is reached from dry with $0.567 - \log_2 0.1 \approx 3.889$, from rain with $2.515 - \log_2 0.7 \approx 3.029$. The second path is kept, the cost of the silence, 0.515, is added, and the origin is noted down.
:::

### Two answers to two questions

:::proposizione{#due-diari} What each diary minimises
The diary composed day by day with the most probable state according to $P(s_t ∣ o)$ makes the mean number of wrong days smallest. Viterbi’s history makes smallest the probability that the diary contains at least one error.
:::

:::dimostrazione
The mean number of errors of a diary $d$ is $\sum_t (1 - P(s_t = d_t ∣ o))$. Every term depends on one day only and is minimised separately. The probability that the diary is entirely exact is $P(s = d ∣ o)$, greatest for the most probable history.
:::

On the tape of ten days the first diary, with rain from the third to the seventh, is wrong on average on 3.22 days, and is exact throughout with a probability of 4.8%. The dry history is wrong on average on 5.17 days, and is exact with a probability of 5.6%. The choice depends on the use. In a chain that forbids certain transitions, choosing the days separately may even give an impossible diary. In a code the distinction is between the most probable word and the most probable single bits, and MacKay observes that the two decodings may not coincide.

# taratura

### Fractional counts

For discrete signs and a complete diary, (@prodotto-storia) is a product of probabilities raised to the counts, and the values that make it greatest are the observed frequencies. When the diary is missing the transitions can be counted on average, according to the distribution of the histories that the present model holds credible.

:::proposizione{#passaggi-attesi} Probability of a transition
The probability that on day $t$ the chain is in $i$ and on the following one in $j$, given the register, is

$$x_t(i, j) = \frac{a_t(i)\, A_{ij}\, E_j(o_{t+1})\, b_{t+1}(j)}{P(o)}.$$ {#passaggio-doppio}
:::

:::dimostrazione
The numerator is the joint probability of the signs up to $t$ with $s_t = i$, of the transition, of the sign $o_{t+1}$ and of the following ones. The two independence assumptions give the four factors in the formula.
:::

:::teorema{#baum-welch} Baum and Welch’s method
For discrete signs and $P(o) > 0$, compute the expected transitions with the present probabilities. For each row with a positive denominator set

$$A_{ij}' = \frac{\sum_{t<T} x_t(i, j)}{\sum_{t<T} P(s_t = i ∣ o)}.$$ {#nuovi-passaggi}

Set $\pi'_i = P(s_1 = i ∣ o)$. For the signs, count the expected visits to $i$ on the days on which each sign appears and divide by the expected visits to $i$ on all days, the last included. For both transitions and signs, keep the old row when the denominator is zero. With the new values $P(o)$ is no smaller than with the old.
:::

:::dimostrazione
It is a case of the [expectation–maximisation method](../strutture/#em-monotono), in which the hidden variables are the states. By the general theorem it is enough that the new values make greatest the mean of $\log P(o, s)$ computed with the present probabilities of the histories. For the transitions it contains $\sum_{i,j} n_{ij} \log A_{ij}$, where $n_{ij} = \sum_{t<T} x_t(i, j)$ is the expected count. For every row $i$ with positive total count the sum is greatest when $A_{ij}$ is proportional to $n_{ij}$, by virtue of [Gibbs’ inequality](../informazione/#disuguaglianza-gibbs-limite), and the sum over $j$ of the counts is the denominator of (@nuovi-passaggi).
:::

The theorem ensures that the credibility does not decrease, and nothing more ([Murphy II, § 29.4.1]({{fonte:murphy2}})). The procedure may stop at a local maximum, and it is convenient to repeat it from different starts. If the two states exchange names, the probabilities of the register remain identical, and which of the two is called “high” depends on the start. Finally, since the factor $A_{ij}$ appears in (@passaggio-doppio), a transition that has received zero probability keeps it for ever. A start with a zero is equivalent to a prohibition.

# fiume

### How many years to notice a change

For the flows, the densities of the two bells take the place of the probabilities of the signs. Each year enters the mean of a level with the weight assigned to it by smoothing. The squared deviations from the new means, with the same weights, give the common variance. After tuning the levels are 1,097 and 851, the common width 127, and the probability of passing from the first to the second 0.036 a year. With these values, estimated over the entire century, the filter of (@filtro-formule) compares the two explanations every year, and the clearest way of following it consists in counting the bits in favour of one or the other.

:::proposizione{#prove-annuali} Evidence gathered every year
Let two bells with means $\mu_1$ and $\mu_2$ and the same width $\sigma$ explain independent measurements. If the measurements come from the second, the mean weight of a measurement in its favour is

$$D = \frac{(\mu_1 - \mu_2)^2}{2 \sigma^2 \ln 2} \text{ bits}.$$ {#peso-annuale}
:::

:::dimostrazione
The natural logarithm of the ratio between the two densities at $x$ is $\left[(x - \mu_1)^2 - (x - \mu_2)^2\right]/(2\sigma^2)$. The mean of the first square, when $x$ comes from the second bell, is $\sigma^2 + (\mu_1 - \mu_2)^2$, that of the second is $\sigma^2$. Dividing by $\ln 2$ one passes to bits.
:::

For the Nile (@peso-annuale) gives 2.7 bits a year. If the level was certainly high, a change to the low level starts $\log_2 (0.964/0.036) \approx 4.7$ bits short of even odds. We might thus expect it to take a couple of years. On the register the filter gives nearly even odds at the end of 1899, then 11% and 2.5% for the high level. Smoothing, which also has the following years at its disposal, locates the jump more precisely.

The likelihood reached corresponds to 908.8 bits. Here we count the five numbers used throughout the century, the two levels, the width and two transition probabilities. The initial probability too is updated, but it concerns the first year alone and by convention is not charged the price of a number estimated over a hundred years. At the [price](../serie/#prezzo-peso) of $\frac{1}{2} \log_2 100 \approx 3.32$ bits each one arrives at 925.4.

# limiti

### How long a state lasts

:::proposizione{#durata-geometrica} Geometric durations
If a state that has lasted until the current step persists for another step with constant probability $0 \le r < 1$, the probability that it lasts exactly $d$ steps is $r^{d-1}(1 - r)$, and the mean duration is $1/(1 - r)$.
:::

:::dimostrazione
The state must be kept $d - 1$ times and then change. The duration exceeds $d$ with probability $r^d$, and the mean is the sum of these probabilities for $d \ge 0$.
:::

The probabilities never increase, and the most frequent duration is a single step. For the rain of Vesper-3 the mean is $1/0.3 \approx 3.3$ days. Durations with a measure of their own are obtained by replacing a state with a row of $n$ states with the same distribution of signs, visited in order. The duration becomes the sum of $n$ geometric durations, and for $n > 1$ it can no longer be a single step ([Murphy II, § 29.5.1]({{fonte:murphy2}})).

### A summary of the past

:::teorema{#memoria-illimitata} No window is sufficient
In the model of Vesper-3 the probability of a click, given the past, is not a function of the last $k$ signs, for any $k$.
:::

:::dimostrazione
Let $q$ be the probability of rain predicted for today. The probability of a click is $0.1 + 0.2\, q$. If the click occurs, the rain predicted for tomorrow becomes

$$q' = 0.1 + 0.6\, \frac{0.3\, q}{0.1 + 0.2\, q},$$ {#aggiornamento-scatto}

which is a strictly increasing function of $q$. Two registers of $k+1$ days that differ in the first sign and end with $k$ clicks have two different values of $q$ just before the $k$ clicks. By (@aggiornamento-scatto) these remain different after every click, and with them the predictions.
:::

The predictions after zero, one, two and three clicks are 0.15, 0.18, 0.20 and 0.21, and tend to 0.217, a value obtained by setting $q' = q$. The entire past acts through the single number $q$. A summary of this kind, updated at every sign and sufficient for prediction, is called a sufficient statistic. Here its meaning has been established by the model. In [recurrent networks](../memoria/#laboratorio) the form of the calculation is the same, and the summary is learnt.

:::esempio{#conto-stati} How many states
With two levels and a single width the Nile requires five numbers. With $N$ states the free transitions are $N(N - 1)$, because every row has sum one, and the data must pay for them all. With three levels and the same convention for the first year there are ten numbers, three levels, one width and six transitions. Over the century of the Nile the third level would have to save more than $5 \cdot 3.32 = 16.6$ bits on the flows to pay for its description.
:::
