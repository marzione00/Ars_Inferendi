# lettura

### Lloyd’s problem

:::definizione{#def-quantizzatore} Quantiser
A quantiser with $K$ levels assigns to every value $x$ one of $K$ numbers $c_1, \ldots, c_K$. If $X$ is the signal and $q(X)$ the level chosen, the noise power is $\mathbb{E}\left[(X - q(X))^2\right]$.
:::

The regions in which each level is used, and the levels themselves, can be chosen freely. Lloyd’s two conditions say what must hold in an optimal choice.

:::teorema{#condizioni-lloyd} The two conditions
If $\mathbb{E}[X^2]$ is finite and a quantiser minimises noise power, then

- with probability one the value is assigned to one of the nearest levels;
- every level in use is the mean of the values assigned to it, $c_k = \mathbb{E}[X ∣ q(X) = c_k]$.
:::

:::dimostrazione
With the levels fixed, the noise is the mean of $(x - q(x))^2$, and every value gives the smallest contribution when it is assigned to the nearest level. With the regions fixed, the contribution of region $k$ is its probability times the mean of $(X - c)^2$ over it. For every variable with finite second moment

$$\mathbb{E}\left[(X - c)^2\right] = \Var X + (\mathbb{E}[X] - c)^2,$$ {#spostamento-media}

because on expanding the square of $(X - \mathbb{E}[X]) + (\mathbb{E}[X] - c)$ the double product has zero mean. The minimum is reached when $c$ is the mean.
:::

If in place of a distribution we have $n$ cards, each with probability $1/n$, the noise is the sum of the squares of the deviations divided by $n$, and the problem becomes that of dividing the cards into groups ([Polyanskiy and Wu, § 24.1.3]({{fonte:polyanskiyWu}})). Quantisation and grouping are the same problem, studied with two vocabularies.

# domanda

### Threshold rules

:::definizione{#def-classificatore} Classification rule
Given a measurement $x$ and a name $y$, a classification rule is a function that associates a name with every measurement. The rule with threshold $s$ answers with one name when $x \le s$, with the other when $x > s$.
:::

If the probabilities were known, the best rule would be evident.

:::proposizione{#regola-migliore} The rule with the fewest errors
Among all rules, the one that assigns to every measurement the most probable name, given $x$, has the smallest probability of error, $1 - \mathbb{E}\left[\max_y P(y ∣ x)\right]$.
:::

:::dimostrazione
For a measurement $x$ the rule that answers $y$ is right with probability $P(y ∣ x)$, which is greatest for the most probable name. One then takes the mean over $x$.
:::

Not even the best rule is infallible, if two stations may have the same humidity. The probabilities however are not known, and there are eight cards. A threshold rule on the eight cards in order can divide them in only seven non-trivial ways, and the search is reduced to comparing them. The comparison by the number of errors is often undecided. A more sensitive measure considers also how sure the answers are.

# guadagno

### The entropy of a group

:::definizione{#def-guadagno} Information gain
Let $Y$ be the name of a card taken at random from the bundle and $R$ the answer to a question. The gain is $G = H(Y) - H(Y ∣ R)$, where $H(Y ∣ R) = \sum_r P(r)\, H(Y ∣ R = r)$ and all the probabilities are frequencies in the bundle.
:::

:::teorema{#guadagno-positivo} No question does harm
We have $0 \le G \le H(Y)$. The gain is zero if and only if all nonempty groups have the same proportions of names, and it reaches $H(Y)$ if and only if each nonempty group contains a single name.
:::

:::dimostrazione
The gain is the [mutual information](../informazione/#informazione-mutua-capacita) between $Y$ and $R$, that is, the mean over the groups of the divergence between the proportions of the group and those of the bundle. The divergence is not negative, and is zero only between equal distributions. Moreover $H(Y ∣ R) \ge 0$, with equality when in every group the name is certain.
:::

:::esempio{#confronto-sei-sette} The comparison between six and seven notches
With the threshold at six the low group has zero entropy. In the other the cards of Helion-9 are one in five and the entropy is 0.722 bits. Five cards out of eight fall in it, and $G(6) = 1 - \frac{5}{8} \cdot 0.722 \approx 0.549$. With the threshold at seven the two groups have mirrored proportions, three to one and one to three, and the same entropy of 0.811 bits, hence $G(7) \approx 0.189$.
:::

The Gini index, $1 - \sum_y p_y^2$, has the same properties. What counts in the proof is that the uncertainty is a strictly concave function of the proportions, so that when the proportions differ the weighted mean of the group uncertainties is smaller than the uncertainty of the weighted mean. The frequency of the errors, $1 - \max_y p_y$, is concave without being strictly so, and may remain equal after a useful question. For this reason trees are built with the entropy or with the Gini index ([Murphy I, § 18.1.2]({{fonte:murphy1}})).

# laboratorio

### The proportions in a leaf

Drawn on paper, a question with its consequences looks like a tree turned upside down. The first question is its root, the answers are its branches. Where the questions stop there is a leaf, and the prediction is written there.

:::proposizione{#guadagno-risparmio-bit} The gain as a saving in bits
Let a leaf declare a probability for every name. The mean cost of its cards is smallest when the probabilities are the frequencies of the names in the leaf, and is then the entropy of those frequencies. The gain of a question is the mean saving per card compared with whoever knows only the frequencies of the bundle.
:::

:::dimostrazione
If the leaf contains the names with frequencies $f_y$ and declares $q_y$, the mean cost is $-\sum_y f_y \log_2 q_y$. By [Gibbs’ inequality](../informazione/#disuguaglianza-gibbs-limite) it is not smaller than $H(f)$, with equality for $q = f$. The mean of the minimum costs over the leaves, weighted by their frequencies, is $H(Y ∣ R)$, the cost without the question is $H(Y)$, and the difference is the gain.
:::

The calculation holds for the cards used in the choice. A leaf that contained only Helion-9 would give zero probability to Nereide-7, and a new card of that station would have infinite cost. By adding to every name a count $a > 0$ the leaf declares

$$q_y = \frac{n_y + a}{\sum_z (n_z + a)},$$

which is the rule used for the [notebooks](../compressione/#memoria), and never assigns zero.

# ramo

### The gain adds up along the branches

:::proposizione{#guadagno-rami} Successive questions
If the question $R_1$ is followed by a second one $R_2$, which may depend on the first answer, the overall gain is

$$I(Y; R_1, R_2) = I(Y; R_1) + I(Y; R_2 ∣ R_1).$$ {#guadagno-sommato}

A question put in branch $r$ alone contributes its own gain multiplied by the fraction of the cards that arrive there.
:::

:::dimostrazione
Add and subtract $H(Y ∣ R_1)$ in the difference $H(Y) - H(Y ∣ R_1, R_2)$. The second term is a mean over the branches, weighted by their frequencies, and a branch that receives no other question contributes zero.
:::

For the first bundle (@guadagno-sommato) gives $0.549 + \frac{5}{8} \cdot 0.322 + \frac{2}{8} \cdot 1 \approx 1$ bit, that is, the whole of the initial uncertainty. Choosing each time the question that is best at the moment does not always lead to the best tree. The search for the latter is difficult. The decision problem of whether there is an exact tree with at most a given number of nodes is NP-complete ([Murphy I, § 18.1.2]({{fonte:murphy1}})).

:::esempio{#due-domande-sole} Two questions that are silent on their own
Four cards have two measurements, each low or high. Each of the four combinations occurs once. Those in which the two measurements agree are from Helion-9, the others from Nereide-7. Each measurement, taken alone, leaves in either group one card per station, hence $I(Y; R_1) = I(Y; R_2) = 0$. The two together are worth one bit, and in (@guadagno-sommato) the second term contains everything. A rule that insists on a strictly positive gain for its first question stops before beginning. The arrangement will return in the chapter on [layers](../strati/#xor).
:::

{{figura:coppie}}

### The price of the search

The largest of many gains can be positive even when no question bears on the name.

:::proposizione{#prezzo-ricerca} Many questions tried
If for each of $M$ questions unrelated to the name the probability of a gain of at least $g$ is at most $p$, the probability that the best one reaches $g$ is at most $M p$.
:::

:::dimostrazione
The event is the union of $M$ events, and the probability of a union does not exceed the sum of the probabilities.
:::

:::esempio{#guadagno-dovuto-caso} A gain due to chance
Shuffle the names of the eight cards leaving the humidities where they are. The arrangements are seventy. If for each one chooses the best threshold among the seven possible, the mean gain is 0.325 bits, and in sixteen cases out of seventy 0.549 is reached or exceeded. A threshold fixed in advance at seven notches would give on average 0.115.
:::

{{figura:caso}}

The length of the description offers a criterion for stopping. To indicate which threshold has been chosen among seven costs $\log_2 7 \approx 2.81$ bits, and the first question saves $8 \cdot 0.549 \approx 4.39$ of them. The second, chosen among four thresholds, costs two bits and saves $5 \cdot 0.322 \approx 1.61$. The first repays itself and the second does not, in agreement with the outcome of the test on the cards from the harbour. The calculation neglects the cost of the proportions in the leaves, which would make the criterion even more severe. The programs in use adopt equivalent remedies, a minimum number of cards per group or pruning, by which one removes the branches that do not reduce the error on cards kept aside ([Murphy I, § 18.1.3]({{fonte:murphy1}})).

# gruppi

### The dispersion divided in two

:::teorema{#scomposizione-dispersione} Decomposition of the dispersion
Let $n$ points be divided into groups of $n_k$ elements with means $m_k$, and let $m$ be the general mean. Then

$$\sum_i |x_i - m|^2 &= \sum_k \sum_{i \in k} |x_i - m_k|^2 \\ &\quad + \sum_k n_k\, |m_k - m|^2.$$ {#dentro-fuori}
:::

:::dimostrazione
Apply (@spostamento-media) to each group, with $c = m$ and the uniform probability on its elements, and multiply by $n_k$. With more measurements the equality holds for every coordinate, and the coordinates add up.
:::

The first member does not depend on the division. To make the internal dispersion smallest is therefore equivalent to making greatest that between the centres. For the six temperatures the total dispersion is 70.83, and with the groups 1, 2, 3 and 6, 9, 10 it is divided into 10.67 internal and 60.17 between the means 2 and 8.33.

:::esempio{#centro-tre-schede} One centre for three cards
For the cards with 1, 2 and 3 degrees (@spostamento-media) is written $(1 - c)^2 + (2 - c)^2 + (3 - c)^2 = 2 + 3(c - 2)^2$. The first term is the dispersion around the mean, the second the penalty for having moved away from it, multiplied by the number of the cards.
:::

Under absolute loss the best centre is a [median](../apprendimento/#quantile-perdita). At most half the observations lie strictly on either side of $c$, even when several cards show the same number. An extreme value has little effect on the median and shifts the mean in proportion to its distance. Minimising the largest deviation instead gives the midpoint of the two extremes.

# centri

### Two steps that never increase the sum

:::teorema{#procedimento-arresta} Why the procedure stops
Assign each point to its nearest centre. In a tie keep the previous assignment if it is still among the best, otherwise choose the centre with the lowest index. Use the same index rule for initial ties. Move each centre to the mean of its points, leaving it in place if its group is empty. The sum of squares never increases and the assignments stop changing after finitely many steps.
:::

:::dimostrazione
By [@condizioni-lloyd] each of the two steps makes the sum smallest while holding fixed what the other modifies, and therefore cannot increase it. In case of a tie let the preceding assignment be kept. Then a step that changes an assignment decreases the sum. The possible assignments are finite in number, and one already abandoned, which had a greater sum, cannot appear again.
:::

This is the theorem stated by [Polyanskiy and Wu (theorem 24.1)]({{fonte:polyanskiyWu}}) and by [MacKay (§ 20.1)]({{fonte:mackay}}). The regions that result have a simple form. The points nearer to one centre than to another are those on one side of a plane, and every region is the intersection of half-spaces, hence convex. Groups of another form, such as two concentric rings, cannot be separated in this way, whatever the number of repetitions.

:::proposizione{#scheda-volta} One card at a time
If after every new card $x$ the centre of a group passes from $c$ to

$$c' = c + \frac{1}{n} (x - c),$$ {#centro-corrente}

where $n$ is the number of the cards of the group including the last, the centre always coincides with the mean.
:::

:::dimostrazione
If $c$ is the mean of $n - 1$ cards, their sum is $(n - 1) c$, and the new mean is $((n - 1) c + x)/n = c + (x - c)/n$.
:::

To the group of mean 8.33 let a card of 11 degrees be added. With $n = 4$ the centre passes to 9. The rule (@centro-corrente) is a descent along the gradient of $(x - c)^2/2$ with rate $1/n$. With a constant rate the centre would give more weight to the recent cards and could follow a population that changes. The same rule describes a layer of neurons in competition, in which only the unit whose weights most resemble the input brings its own weights closer to the input received ([Floreano and Mattiussi, § 3.7.3]({{fonte:floreano}})).

# arresto

### Still and best

The conditions of [@condizioni-lloyd] are necessary. An arrangement that satisfies them resists every modification of the centres alone and every modification of the assignments alone, and may be improved by changing both together. With a single measurement the minimum can nevertheless be found with certainty.

:::proposizione{#cinque-divisioni-possibili} The possible divisions in one dimension
With a single measurement one can always choose an optimal partition into groups of consecutive points. The divisions of $n$ distinct points into $K$ non-empty consecutive groups are $\binom{n-1}{K-1}$, and the minimum is computed by the recurrence

$$S_K(j) = \min_{i < j} \left[S_{K-1}(i) + s(i + 1, j)\right],$$ {#ricorrenza-gruppi}

where $S_K(j)$ is the minimum for the first $j$ points and $s(a, b)$ the internal dispersion of the points from $a$ to $b$. Start from $S_1(j) = s(1,j)$ and for $2 \le K \le j$ consider only indices $i \ge K-1$.
:::

:::dimostrazione
By Lloyd’s first condition every point goes to the nearest centre, and the boundary between two centres is a point of the scale. A consecutive division is obtained by choosing $K - 1$ of the $n - 1$ intervals between successive points. In (@ricorrenza-gruppi) the last group begins after a certain $i$, and the preceding ones must be divided in the best way, as in [Viterbi’s algorithm](../catena/#cammino).
:::

<div class="sheet"><table><thead><tr><th scope="col">Cards in the cold group</th><th scope="col">Sum of the squares</th></tr></thead><tbody><tr><th scope="row">1</th><td>50</td></tr><tr><th scope="row">2</th><td>30.5</td></tr><tr><th scope="row">3</th><td>10.67</td></tr><tr><th scope="row">4</th><td>14.5</td></tr><tr><th scope="row">5</th><td>42.8</td></tr></tbody></table></div>

The divisions are five, and 10.67 is the minimum. If two of the six cards are taken as initial centres, breaking ties to the left, nine pairs out of fifteen lead to the minimum and six to 14.5. Repeating the calculation from several starts, and keeping the best result, rapidly reduces the risk. With more measurements there is no natural order of the points, and in the worst case the problem is as difficult as the NP-complete ones ([Polyanskiy and Wu, § 24.1.3]({{fonte:polyanskiyWu}})).

# quanti

### Digits and fidelity

:::proposizione{#livelli-uno-bit} A single bit for a bell
For a Gaussian signal with mean zero and variance one the two best levels are $\pm\sqrt{2/\pi} \approx \pm 0.798$, and the noise is $1 - 2/\pi \approx 0.363$.
:::

:::dimostrazione
For a Gaussian density the optimal two-level quantiser is unique up to the order of the levels and the choice at the boundary ([Polyanskiy and Wu, § 24.1.3]({{fonte:polyanskiyWu}})). By symmetry the boundary is zero. The positive level is the mean of $|X|$, which is $2 \int_0^{\infty} x\, e^{-x^2/2}\, dx/\sqrt{2\pi} = \sqrt{2/\pi}$. By (@spostamento-media) the noise is the variance of $|X|$, that is $1 - 2/\pi$.
:::

With more levels it is convenient to alternate the two conditions as Lloyd did. When the levels are many one can reason on their density.

:::teorema{#molti-livelli} Many levels
For large $K$ and a continuous density $p$ with a finite absolute moment of order greater than two, the minimum noise power is approximately

$$\frac{1}{12 K^2} \left(\int p(x)^{1/3}\, dx\right)^3,$$ {#panter-dite}

and the density of the levels is proportional to $p(x)^{1/3}$.
:::

:::dimostrazione
Near $x$ let the levels be $\Delta(x) = 1/(K \lambda(x))$ apart, where $\lambda$ is their density, of integral one. Within so short an interval $p$ is almost constant, the error is approximately uniform and its mean square is $\Delta^2/12$. The noise is therefore $\frac{1}{12 K^2} \int p\, \lambda^{-2}\, dx$. By Hölder’s inequality $\int p^{1/3}\, dx = \int (p \lambda^{-2})^{1/3} \lambda^{2/3}\, dx \le \left(\int p \lambda^{-2}\, dx\right)^{1/3}$, with equality when $\lambda$ is proportional to $p^{1/3}$.
:::

It is a result of Panter and Dite ([Polyanskiy and Wu, § 24.1.4]({{fonte:polyanskiyWu}})). When $K$ is doubled, that is, when one digit is added, the noise of (@panter-dite) is divided by four, and the quality grows by 6.02 decibels. For the bell the constant is $\pi \sqrt{3}/2 \approx 2.72$.

:::esempio{#livelli-campana} The levels for a bell
The table gives the levels computed by Lloyd for independent Gaussian samples of mean zero and variance one. The last column is the theoretical limit $2^{-2R}$, the noise below which no code with $R$ bits per value can go, not even by encoding many values together ([Polyanskiy and Wu, § 26.1.2]({{fonte:polyanskiyWu}})).

<div class="sheet"><table><thead><tr><th scope="col">Digits</th><th scope="col">Positive levels</th><th scope="col">Noise</th><th scope="col">Limit</th></tr></thead><tbody><tr><th scope="row">1</th><td>0.798</td><td>0.3634</td><td>0.25</td></tr><tr><th scope="row">2</th><td>0.453 and 1.510</td><td>0.1175</td><td>0.0625</td></tr><tr><th scope="row">3</th><td>0.245, 0.756, 1.344 and 2.152</td><td>0.0345</td><td>0.0156</td></tr></tbody></table></div>
:::

On the cards the sum of the squares never increases when a centre is added, because the new one can be placed on a card and the others left still. It cannot therefore indicate by itself how many centres to keep. The same usually happens on new cards as well, unlike what was seen for trees, since closer centres leave less empty space ([Murphy I, § 21.3.7]({{fonte:murphy1}})). The number is established by a price for every digit, given by the line, or by a probabilistic model of the groups, which can be asked how credible the cards are.

# confronto

### From groups to bells

:::definizione{#def-miscela} Mixture of bells
Every measurement comes from a group $k$, chosen with probability $\pi_k$ and not observed, and within the group has a Gaussian distribution of mean $\mu_k$ and variance $\sigma^2$. Its density is $\sum_k \pi_k\, N(x; \mu_k, \sigma^2)$.
:::

Membership becomes a probability, which Bayes’ rule derives from the measurement,

$$r_k(x) = \frac{\pi_k\, N(x; \mu_k, \sigma^2)}{\sum_j \pi_j\, N(x; \mu_j, \sigma^2)}.$$ {#responsabilita}

:::esempio{#appartenenza-misurata-bit} A membership measured in bits
With centres $2$ and $25/3$, variance $\sigma^2 = 16/9$ and equally frequent groups, the card at 6 degrees gives $\left[(6 - 2)^2 - (6 - 25/3)^2\right]/(2\sigma^2 \ln 2) \approx 4.28$ bits of evidence in favour of the warmer group, corresponding to a probability of 95.1%. The card at 3 degrees gives 11.14 bits in the other direction.
:::

To estimate the parameters we seek the maximum of the log likelihood. Each card contributes the logarithm of a sum. The following procedure avoids maximising it directly.

:::teorema{#em-monotono} Expectation–maximisation
Let $P(x, z ∣ \theta)$ be a model with observed variables $x$ and hidden ones $z$. Assume the joint probabilities are positive on the same support and that the following expectations are finite. Given $\theta$, compute the distribution $P(z ∣ x, \theta)$ and choose $\theta'$ so as to make greatest

$$Q(\theta') = \sum_z P(z ∣ x, \theta)\, \log P(x, z ∣ \theta').$$ {#attesa-completa}

Then $P(x ∣ \theta') \ge P(x ∣ \theta)$.
:::

:::dimostrazione
For every $z$ we have $\log P(x ∣ \theta') = \log P(x, z ∣ \theta') - \log P(z ∣ x, \theta')$. Taking the mean with the probabilities $P(z ∣ x, \theta)$ and subtracting the same equality written for $\theta$ one finds

$$\log \frac{P(x ∣ \theta')}{P(x ∣ \theta)} &= Q(\theta') - Q(\theta) \\ &\quad + D(P(z ∣ x, \theta) \,\|\, P(z ∣ x, \theta')).$$

The difference between the values of $Q$ is not negative by the choice of $\theta'$, and the divergence never is.
:::

The procedure is called EM, from the initials of its two steps ([Murphy II, § 6.5.3]({{fonte:murphy2}})). For the mixture with fixed variance and proportions, maximising (@attesa-completa) amounts to minimising a sum of weighted squares. The second step therefore has an immediate solution, $\mu_k = \sum_i r_k(x_i)\, x_i / \sum_i r_k(x_i)$. Every centre is the mean of all the cards, each according to its own degree of membership. Starting from $2$ and $25/3$ the centres become 2.06 and 8.37, and the cost of the six cards falls from 20.700 to 20.692 bits.

:::proposizione{#limite-assegnazioni} The return to sharp assignments
Keep the positive group proportions fixed and suppose that each card has a unique nearest centre and every centre receives at least one card. As $\sigma^2$ tends to zero, (@responsabilita) tends to one for the nearest centre and to zero for the others, and the two steps become those of K-means.
:::

:::dimostrazione
The ratio between the memberships of the centres $j$ and $k$ is $(\pi_j/\pi_k) \exp\left(\left[(x - \mu_k)^2 - (x - \mu_j)^2\right]/(2\sigma^2)\right)$. If $j$ is the nearest the exponent is positive and grows without limit.
:::

It is the relation that [MacKay (§ 20.2)]({{fonte:mackay}}) describes by a parameter of stiffness. K-means tacitly supposes groups of the same width and neglects their frequencies, and may divide badly two groups that are very different. The probabilistic model makes these hypotheses explicit and allows them to be modified, without altering the nature of the result: a group found in this way is a component of the mixture, and nothing ensures that it has a name outside the calculation.
