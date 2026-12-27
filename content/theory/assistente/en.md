# lettura

### The criterion and the purpose

Thompson’s episode, which [Floreano and Mattiussi (§ 1.19.3)]({{fonte:floreano}}) report among the examples of evolutionary electronics, belongs to a class of problems common to all procedures of selection. Whoever designs has a purpose and measures a sign of it. As long as selection is weak the sign and the purpose proceed together; when it becomes intense one chooses above all what in the sign is foreign to the purpose. The phenomenon can be measured in a simple case.

:::proposizione{#criterio-scopo} What a measured success is worth
Let $u$ be the real merit of a candidate and $r = u + e$ the measured one, where $u$ and $e$ are independent Gaussian variables, with zero mean and variances $\sigma_u^2$ and $\sigma_e^2$. The mean real merit of the candidates with measured score $r$ is

$$\mathbb{E}[u ∣ r] = \frac{\sigma_u^2}{\sigma_u^2 + \sigma_e^2}\; r.$$ {#merito-reale}
:::

:::dimostrazione
The density of $u$ given $r$ is proportional to the product of the density of $u$ and that of $e = r - u$, that is, to the exponential of $-u^2/2\sigma_u^2 - (r - u)^2/2\sigma_e^2$. The exponent is a quadratic function of $u$, and the density is therefore a Gaussian curve with its mean at the point of maximum. Setting the derivative to zero one has $-u/\sigma_u^2 + (r - u)/\sigma_e^2 = 0$, whence the thesis.
:::

It is the calculation that in [MacKay (§ 36.1)]({{fonte:mackay}}) serves to correct the estimate of a deposit with the result of a prospecting. If the two standard deviations are equal, half of the measured advantage is illusory, and (@merito-reale) shows that the illusory part grows in proportion to the score reached. The error $e$ includes everything that the test rewards without meaning to: the temperature of the room in the case of the circuit, the probability of the continuations in that of the machine of Mneme.

# laboratorio

### The loss on the answer alone

Let $x$ be a question and $y$ its answer. The chain rule divides the cost of the whole sheet into two parts,

$$-\log_2 Q(x, y) = -\log_2 Q(x) - \log_2 Q(y ∣ x),$$ {#costo-foglio}

and the mask keeps only the second. Neglecting the first term of (@costo-foglio) one gives up predicting the questions, which will belong to the visitors, and maximises the likelihood of the answers conditional on the questions. The lowest cost attainable depends on what the model can distinguish.

:::proposizione{#valore-domanda} What it is worth to read the question
Let $X$ be the question and $Y$ the correct answer, drawn from a distribution $P$. A model that ignores the question has a mean cost not less than $H(Y)$, one that reads it can reach $H(Y ∣ X)$, and the difference between the two minima is the mutual information $I(X; Y)$.
:::

:::dimostrazione
By [Gibbs’ inequality](../informazione/#disuguaglianza-gibbs-limite) the mean cost of a fixed distribution $q(y)$ is smallest when $q$ is the marginal distribution of $Y$, and is then $H(Y)$. Applying the same inequality to each question one obtains $H(Y ∣ X)$. The difference is the [mutual information](../informazione/#informazione-mutua-capacita).
:::

In the laboratory the model is reduced to a single weight, common to the two days. The answers are equiprobable and determined by the question, so that $H(Y) = 1$, $H(Y ∣ X) = 0$ and the mutual information is one bit. No value of the weight can take the mean cost of the two days below one bit, and the five corrections made on Tuesday alone increase it: from 1 bit each one passes to 0.351 and 2.212, with a mean of 1.281. It is the most elementary form of forgetting, by which partial training makes the model worse in the cases that it does not include.

:::esempio{#conto-due-giorni} The account of the two days
The probability of “9” is the sigmoid of the weight $b$. With $b = \ln 3$ it is 3/4. Tuesday costs $-\log_2 \frac{3}{4} \approx 0.415$ bits and Wednesday $-\log_2 \frac{1}{4} = 2$. The mean, 1.208 bits, exceeds that of the start, which was one bit.
:::

# lora

### Corrections of limited rank

:::definizione{#def-lora} Low-rank correction
Let $W$ be a table with $m$ rows and $n$ columns. A correction of rank $r$ replaces it with $W + s\, B A$, where $B$ has $m$ rows and $r$ columns, $A$ has $r$ rows and $n$ columns, and $s$ is a fixed number. Only $A$ and $B$ are trained.
:::

The numbers to be trained are $r(m + n)$ instead of $mn$. At the beginning one sets $B = 0$, so that the corrected machine coincides with the original one. The restriction is useful if the correction that one would like to make is well approximated by a matrix of low rank, and the following theorem states what error is inevitable.

Every matrix $M$ can be written as a sum $\sum_k \sigma_k \mathbf{u}_k \mathbf{v}_k^\top$, in which the vectors $\mathbf{u}_k$ are orthogonal to one another and of length one, as are the $\mathbf{v}_k$, and the numbers $\sigma_1 \ge \sigma_2 \ge \ldots \ge 0$ are called singular values. The distance between two matrices is measured by the sum of the squares of the differences between their elements, denoted by $\|\cdot\|^2$.

:::teorema{#migliore-rango} Best approximation of rank $r$
Among the matrices of rank not greater than $r$ the one closest to $M$ is obtained by keeping the first $r$ terms of the sum, and the square of the distance is

$$\sum_{k > r} \sigma_k^2.$$ {#errore-rango}
:::

:::dimostrazione
Let $N$ be a matrix of rank at most $r$. The space generated by its rows has dimension at most $r$, and let $\Pi$ denote the orthogonal projection onto it. Since $N = N \Pi$, the distance $\|M - N\|^2$ is not less than the one found by considering only the components of the rows orthogonal to that space, that is $\|M(I - \Pi)\|^2 = \sum_k \sigma_k^2 (1 - c_k)$, where $c_k = |\Pi \mathbf{v}_k|^2$. The numbers $c_k$ lie between zero and one and their sum does not exceed $r$. The expression is smallest when the $c_k$ relating to the greatest singular values are one and the others zero, and the minimum is (@errore-rango). The first $r$ terms of the sum attain it.
:::

The statement is found in [Murphy I (§ 7.5.5)]({{fonte:murphy1}}), where it serves to compress an image. If (@errore-rango) is already small for a modest $r$, the two strips represent the desired correction almost entirely; if the singular values decrease slowly, no choice of $A$ and $B$ can make up for it. [Hu and others (2021)]({{fonte:arxiv2106_09685}}) adopted the method on the hypothesis that the adaptation to a task is a modification of this kind, and found confirmation of it in their tests. In the example of the notice the ideal correction has a single singular value different from zero, $\sqrt{2}$, and rank one represents it without error.

:::esempio{#numeri-addestrano} How many numbers are trained
With side 1,024 and $r = 4$ the strips contain 8,192 numbers, against the 1,048,576 of the table. In the example of side two they have four, as many as the whole table. The saving begins with large tables.
:::

# preferenze

### From choices to a score

The visitors indicate which of two answers they prefer, and the judgement may vary from one to another. One supposes that every answer $i$ has a score $r_i$, and that the probability of preferring it to answer $j$ is

$$P(i \succ j) = \frac{e^{r_i}}{e^{r_i} + e^{r_j}} = \sigma(r_i - r_j).$$ {#confronto-coppie}

It is the same function that in the [fifth chapter](../apprendimento/#fiducia) transformed a score into the probability of a colour. From (@confronto-coppie) one sees that the scores are determined only up to a common constant. If three visitors out of four choose “9”, the likelihood is greatest when $\sigma(r_9 - r_{10}) = 3/4$, that is, for a difference of $\ln 3$.

The strongest hypothesis contained in (@confronto-coppie) is that preferences derive from an ordering. If there were three answers, and the visitors preferred the first to the second, the second to the third and the third to the first, no choice of scores could represent them.

### The reward held back by the distance

:::teorema{#distribuzione-migliore} Optimal distribution
Let $\rho$ be the reference distribution over the answers, all of positive probability, $r$ the rewards and $\beta > 0$. The quantity

$$J(\pi) = \sum_i \pi_i r_i - \beta\, \KL(\pi \,\|\, \rho),$$ {#obiettivo-premio}

with the divergence in natural units, is greatest only for

$$\pi^{*}_i = \frac{\rho_i\, e^{r_i/\beta}}{Z}, \quad Z = \sum_i \rho_i\, e^{r_i/\beta},$$ {#ottimo-premio}

and the maximum is $\beta \ln Z$.
:::

:::dimostrazione
From (@ottimo-premio) one obtains $r_i = \beta \ln(\pi^{*}_i/\rho_i) + \beta \ln Z$. Substituting in (@obiettivo-premio) the terms with $\ln \rho_i$ cancel and there remains $J(\pi) = \beta \ln Z - \beta\, \KL(\pi \,\|\, \pi^{*})$. The divergence is non-negative and vanishes only for $\pi = \pi^{*}$.
:::

The proof is that of the [softmax as the solution of a maximum problem](../transformer/#variazionale), with the reference distribution in place of the uniform one, and the statement is the formula of Donsker and Varadhan ([Polyanskiy and Wu, § 4.3]({{fonte:polyanskiyWu}})) read as a rule of behaviour. In practice the answers are too many for $Z$ to be computed, and one proceeds by successive corrections, limiting at every step the distance from the previous machine ([Murphy II, § 35.3.4]({{fonte:murphy2}})).

In the case of the two equiprobable answers with an advantage of $\ln 3$, with $\beta = 4$ the probability of “9” is 0.568 and the distance from the reference 0.013 bits; with $\beta = 1$ one has 0.750 and 0.189; with $\beta = 0.25$ one arrives at 0.988 and 0.905, close to the whole bit that certainty costs.

### When the reward leads away from the purpose

The formula (@ottimo-premio) describes a family of distributions as the intensity $\eta = 1/\beta$ with which the reward is pursued varies. One may ask what happens, along the family, to a quantity different from the one rewarded.

:::proposizione{#covarianza-premio} Utility and reward
Let $u_i$ be the real utility of answer $i$. Its mean with respect to the optimal distribution varies with the intensity according to

$$\frac{d}{d\eta}\, \mathbb{E}_{\pi^{*}}[u] = \Cov_{\pi^{*}}(u, r).$$ {#pendenza-utilita}
:::

:::dimostrazione
With $\pi^{*}_i = \rho_i e^{\eta r_i}/Z$ the derivative of the logarithm is $d \ln \pi^{*}_i/d\eta = r_i - \mathbb{E}[r]$, since $d \ln Z/d\eta = \mathbb{E}[r]$. Hence the derivative of $\sum_i \pi^{*}_i u_i$ is $\sum_i \pi^{*}_i u_i (r_i - \mathbb{E}[r])$, that is, the covariance.
:::

Setting $u = r$ one finds that the mean reward always increases, with a slope equal to the variance. The utility increases as long as it is correlated with the reward in the current distribution, and by (@pendenza-utilita) it begins to decrease when the correlation changes sign. On Tuesday reward and truth agree, and increasing the intensity improves the answer. On Sunday the honest sentence has utility one and a lower reward, the covariance is negative at every intensity, and the probability of that sentence falls from 0.5 to 0.25 with $\beta = 1$ and to 0.012 with $\beta = 0.25$. The same control produces the two effects, and no value of $\beta$ separates them: the remedy must concern the judgements collected.

# dpo

### Eliminating the score

The formula (@ottimo-premio) links the optimal distribution to the rewards, and can be read in the opposite direction. For two answers $i$ and $j$ the constant $Z$ cancels, and one has

$$r_i - r_j = \beta \left( \ln \frac{\pi^{*}_i}{\rho_i} - \ln \frac{\pi^{*}_j}{\rho_j} \right).$$ {#premio-implicito}

Every distribution $\pi$ with positive probabilities is therefore optimal for certain rewards, identified up to a constant. Instead of estimating the rewards and then looking for the best distribution one can look directly for the distribution, judging it by the rewards that it implies.

:::proposizione{#rapporto-preferenza} Direct correction on the pairs
Substitute (@premio-implicito) in (@confronto-coppie), and minimise the mean cost of the preferences observed,

$$\ell(\pi) = -\log_2 \sigma(\beta u), \quad u = \ln \frac{\pi_i}{\rho_i} - \ln \frac{\pi_j}{\rho_j}.$$ {#perdita-coppie}

If the preferences are generated by (@confronto-coppie) with rewards $r$, and every pair is compared infinitely many times, the minimum is attained by the optimal distribution (@ottimo-premio).
:::

:::dimostrazione
For every pair the mean cost is a cross-entropy between the true probability of preference, $\sigma(r_i - r_j)$, and the one attributed by the model, $\sigma(\beta u)$. It is smallest when the two coincide, and since $\sigma$ is increasing this requires $\beta u = r_i - r_j$ for every pair. The relation (@premio-implicito) shows that $\pi^{*}$ satisfies the condition. Another distribution with the same ratios $\pi_i/\pi_j$ coincides with it, because the probabilities sum to one.
:::

In the laboratory, with $\beta = 1$ and a uniform reference, the probability 0.75 gives $u = \ln 3$ and a cost of 0.415 bits. The hypothesis of infinite observations is relevant. If in all the pairs collected the first answer always prevails, the loss (@perdita-coppie) decreases without reaching a minimum while $u$ grows, and the machine moves indefinitely away from the reference. In the procedure with the judge the same defect appears as an infinite difference in rewards. In both cases one must stop early or add a term that limits the rewards.

# fonti

### The value of a document

A model that consults an archive produces the answer in two steps, choosing a document $d$ and then an answer $y$. The total probability is

$$p(y ∣ x) = \sum_d p(d ∣ x)\, p(y ∣ x, d),$$ {#con-recupero}

where $x$ is the question. The effect of the document found is measured by the difference in the cost of the correct answer, which by (@con-recupero) can be compared with the case in which the document is unknown.

:::proposizione{#guadagno-documento} Mean gain
If the answer $y$ is generated from the document according to $p(y ∣ x, d)$, the mean gain

$$\sum_{d, y} p(d ∣ x)\, p(y ∣ x, d) \log_2 \frac{p(y ∣ x, d)}{p(y ∣ x)}$$ {#guadagno-medio}

is the mutual information between document and answer, and is never negative.
:::

:::dimostrazione
For every $d$ the sum over $y$ is the divergence between $p(\cdot ∣ x, d)$ and $p(\cdot ∣ x)$, which is non-negative, and (@guadagno-medio) is its mean.
:::

The gain of a single document can instead have either sign. The Tuesday notice takes the probability of “9” from 1/2 to 7/8 and saves 0.807 bits, while the Wednesday one reduces it to 1/8 and costs two bits more. If the two notices arrived with equal frequency the mean of the gains would be $-0.596$ bits, in apparent contrast with the proposition. The hypothesis violated is the one on the answer: the question concerns Tuesday, and the right answer is “9” whichever notice arrives, while the machine treats the Wednesday notice as if it referred to it. An authentic document increases the knowledge only of those who know what it refers to, and for this reason relevance must be ascertained separately from authenticity.

# controllo

### Which accounting makes silence worthwhile

The notebook assigns a mark to every answer, and the machine corrected on the basis of the marks adapts to the rule by which they are given. Suppose that a right answer is worth one, a wrong one $-c$ and abstention zero.

:::proposizione{#voto-astensione} Effect of the marking rule
Whoever attributes probability $p$ to their own best answer obtains the highest mean mark by answering if

$$p > \frac{c}{1 + c}$$ {#soglia-voto}

and by abstaining if $p$ is smaller. If error and abstention receive the same mark, it is always worthwhile to answer.
:::

:::dimostrazione
The mean mark of whoever answers is $p - c(1 - p)$, and it exceeds zero when (@soglia-voto) holds. If $c = 0$ the threshold is zero, and any answer with positive probability is preferable to silence.
:::

The clerk marked as wrong the answer withheld with the document in full view, and in that case the judgement is well founded. Applied to all cases, the same rule would make it worthwhile to invent whenever the information is missing. To encourage the threshold of three quarters, which the next section derives from the costs of the journey, one must set $c = 3$, that is, consider a false opening time three times as serious as an exact answer is meritorious.

The four separate judgements have a second function. An overall mark is a combination of the four columns, and by [@covarianza-premio] a machine that pursues it can improve it by making one of them worse, if in the current answers this varies in the opposite direction to the others. Keeping the columns distinct makes it possible to notice.

### A mark for probabilities

When the machine declares a probability, besides the answer, the mark must encourage it to declare the one that it believes to be true. The cost $-\log_2 q(y)$ possesses this property, because by Gibbs’ inequality its mean value is smallest when $q$ coincides with the distribution according to which the answer occurs. A rule of this kind is called **proper** ([Murphy I, § 5.1.6]({{fonte:murphy1}})). The count of exact answers lacks it: it rewards in the same way whoever declares 0.51 and whoever declares 0.99.

# soglia

### Chow’s rule

:::teorema{#regola-chow} When it is worthwhile to answer
Let a wrong answer cost $e > 0$, abstention $a$ with $0 < a < e$, an exact answer nothing. If the most probable of the answers has probability $p$, the mean cost is smallest by answering when

$$p > 1 - \frac{a}{e},$$ {#soglia-chow}

and by abstaining when $p$ is smaller.
:::

:::dimostrazione
Answering with an entry of probability $q$ the mean cost is $e(1 - q)$, which is smallest for the most probable entry and is then $e(1 - p)$. It is less than $a$ when (@soglia-chow) holds.
:::

The result is known as Chow’s rule ([Murphy I, § 5.1.2.3]({{fonte:murphy1}})). With $e = 4$ hours and $a = 1$ hour the threshold is three quarters. It must be noted that the rule examines only the probability of the best answer, and that the threshold depends on the ratio between the two costs, so that the same machine must behave differently with different interlocutors.

### The value of a piece of information

A third possibility can be introduced into the comparison, that of looking for a document before deciding.

:::definizione{#valore-informazione} Value of information
Let $C(\alpha, y)$ be the cost of choice $\alpha$ when the true answer is $y$, and let $D$ be an observation. The value of $D$ is the reduction of the least mean cost,

$$\min_{\alpha} \mathbb{E}[C(\alpha, y)] - \mathbb{E}_D\left[\min_{\alpha} \mathbb{E}[C(\alpha, y) ∣ D]\right].$$ {#valore-osservazione}
:::

That it is never negative was proved in connection with the [sluice](../inferenza/#informazione-gratuita). Quantity (@valore-osservazione) can be calculated for the case of the reading room. Without a notice the probability is one half, and the lowest cost is one hour, that of abstention. With a notice that takes the probability of the best answer to 7/8 the cost falls to half an hour. If the search always procures a notice of this quality its value is half an hour, and it is worthwhile to carry it out as long as it costs less ([MacKay, § 36.1]({{fonte:mackay}}); [Murphy II, § 34.2.3]({{fonte:murphy2}})). The calculation requires that the observation be able to change the choice: a document that left the probability below the threshold would have no value, however interesting.

### A probability that can be trusted

Both results presuppose that $p$ is the frequency with which the answer turns out to be exact.

:::definizione{#def-calibrazione} Calibration
A model is calibrated if, among the cases in which it attributes probability $p$ to its own answer, the fraction of exact answers is $p$, for every value of $p$.
:::

It is checked by gathering into classes the probabilities declared and comparing in each the mean declared with the frequency observed ([Murphy II, § 14.2.2]({{fonte:murphy2}})). The lack of calibration has a price that is computed with (@soglia-chow). If the machine declares 0.99 where the frequency is one half, it exceeds the threshold and answers, spending on average two hours instead of one. The correction based on rewards can produce precisely this effect, since in (@ottimo-premio) a reward for confidence multiplies the probability of the confident answers without anything having changed in their exactness.

# delegati

### The limit of a search

The last episode shows a machine that refuses to answer and indicates where to look. It can be proved that the refusal was justified, whatever its ability.

:::proposizione{#fano} How much one errs with little information
Let $X$ be a variable with $M$ equiprobable values, and let $\hat{X}$ be an estimate derived from an observation $Y$. The probability of error $P_e = P(\hat{X} \ne X)$ satisfies

$$P_e \ge 1 - \frac{I(X; Y) + 1}{\log_2 M}.$$ {#limite-fano}
:::

:::dimostrazione
In [Fano’s inequality](../comunicazione/#disuguaglianza-fano) replace $H_2(P_e)$ by the larger value one and $M - 1$ by $M$. Since the values are equiprobable $H(X ∣ Y) = \log_2 M - I(X; Y)$, and one has $\log_2 M - I(X; Y) \le 1 + P_e \log_2 M$.
:::

The monthly summary reported a single day of rain, without the date. The information that it contains on the day is zero, and with thirty equiprobable dates (@limite-fano) ensures a probability of error of at least 0.796; the exact value is 29/30. No training can remedy this, because the limitation concerns the data ([Polyanskiy and Wu, § 6.3]({{fonte:polyanskiyWu}})). To come down to zero error one needs an observation that supplies all the $\log_2 30 \approx 4.907$ bits, and the five digits of the tape can contain up to five. Four digits would distinguish at most sixteen dates.

The theorem thus offers the criterion that in the story belongs to the keeper. Before judging an answer one compares the information that the sources can contain with that which the question requires, and if the first is insufficient the only correct answer is the referral to a better source.
