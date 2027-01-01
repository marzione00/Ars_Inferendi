# lettura

### The state and the measurements

:::definizione{#def-spazio-stati} State-space model
A state $x_t$, which may be a number or a vector, evolves by a law $P(x_t ∣ x_{t-1})$ and produces at every instant a measurement $y_t$ with law $P(y_t ∣ x_t)$. Given the present state, the future does not depend on the past, and the measurement does not depend on anything else. The model is called linear and Gaussian when

$$x_t = F x_{t-1} + u_t, \quad y_t = H x_t + r_t,$$ {#modello-lineare}

where the initial state is Gaussian and the Gaussian noises $u_t$ and $r_t$ have zero mean and covariances $Q$ and $R$. They are independent of each other, across time and of the initial state.
:::

The hypotheses of independence are those of the [hidden chain](../catena/#lettura), and the reasoning that leads to the filter is repeated without modification, except that the sum over the states is replaced by an integral.

:::teorema{#filtro-generale} The Bayes filter
The distribution of the state given the measurements up to $t$ is obtained from that of the preceding instant by a prediction and a correction,

$$P(x_t ∣ y_{<t}) &= \int P(x_t ∣ x_{t-1}) \\ &\quad \cdot P(x_{t-1} ∣ y_{<t})\, dx_{t-1}, \\ P(x_t ∣ y_{\le t}) &= \frac{P(y_t ∣ x_t)\, P(x_t ∣ y_{<t})}{P(y_t ∣ y_{<t})}.$$ {#due-mosse}
:::

:::dimostrazione
The first formula sums over the preceding position, and uses the hypothesis that $x_t$, given $x_{t-1}$, does not depend on the past measurements. The second is Bayes’ rule with initial distribution $P(x_t ∣ y_{<t})$, and uses the hypothesis that the measurement, given the state, does not depend on the preceding ones.
:::

By (@due-mosse), the current state distribution can replace the entire record. A general density requires a function. For model (@modello-lineare) a mean and a covariance matrix suffice. Starting from a Gaussian state, both linear prediction with Gaussian noise and conditioning on the next observation preserve the Gaussian form ([Murphy II, § 8.2]({{fonte:murphy2}})).

# fusione

### The product of two bells

:::teorema{#fusione-campane} Fusion of two pieces of Gaussian information
Let the state have an initial Gaussian distribution of mean $m$ and variance $P > 0$, and let the measurement $y$ be the state plus an independent Gaussian error of mean zero and variance $R > 0$. After the measurement the state is Gaussian with

$$m' = m + K (y - m), \quad P' = (1 - K)\, P, \quad K = \frac{P}{P + R}.$$ {#guadagno-uno}

The inverse of the variance, called the precision, adds up, $1/P' = 1/P + 1/R$.
:::

:::dimostrazione
The logarithm of the final distribution is, up to a constant, $-\frac{1}{2}\left[(x - m)^2/P + (y - x)^2/R\right]$. It is a trinomial of second degree in $x$, hence the distribution is Gaussian. The coefficient of $x^2$ gives the precision $1/P + 1/R$, that is $P' = PR/(P + R) = (1 - K) P$. The coefficient of $x$ gives the mean, $P'(m/P + y/R)$, which is $(1 - K) m + K y$.
:::

For measurements of the same quantity with independent errors the precisions add up as if every source brought a quantity of certainty, and the order in which the measurements arrive is indifferent. The information obtained is the difference between the entropies of the two bells,

$$I(x; y) = \frac{1}{2} \log_2 \frac{P}{P'} = \frac{1}{2} \log_2 \left(1 + \frac{P}{R}\right).$$ {#informazione-misura}

With $P = 4$ and $R = 1$ the formulas (@guadagno-uno) give $K = 0.8$, the estimate 102.4 and the variance 0.8, and (@informazione-misura) 1.161 bits. The fall in entropy does not depend on the value read. A surprising measurement moves the estimate more, and does not make it more uncertain. It is a property of Gaussian bells, which need not hold for other distributions.

:::proposizione{#conto-peso} Why that weight in particular
Let $m$ and $y$ be two estimates of the same quantity with uncorrelated errors, of zero mean and variances $P$ and $R$, with $P + R > 0$, whatever their distribution. Among the combinations $(1 - K) m + K y$ the one with the smallest mean square error has the weight $K = P/(P + R)$.
:::

:::dimostrazione
The error of the combination has variance $(1 - K)^2 P + K^2 R$. The derivative $-2(1 - K) P + 2 K R$ vanishes at $K = P/(P + R)$, and the second derivative is positive.
:::

With $P = 4$ and $R = 1$ the variance is 4 for $K = 0$, 1 for $K = 1$, 1.25 for $K = 1/2$ and 0.8 at the minimum. The Gaussian hypothesis of the theorem thus serves to establish that no rule, not even a non-linear one, can do better. If it is abandoned, the filter remains the best among the linear ones.

# guadagno

### The steady state

Consider a level that moves at random, $x_t = x_{t-1} + u_t$ with $u_t$ of variance $q$, read with an error of variance $r > 0$. From (@guadagno-uno), if $P_t$ is the variance before the reading, that before the next reading is

$$P_{t+1} = \frac{P_t\, r}{P_t + r} + q.$$ {#ricorrenza-varianza}

The values read do not appear in it. The uncertainty can be computed even before beginning.

:::teorema{#guadagno-regime} The steady-state gain
For $q > 0$ the recurrence (@ricorrenza-varianza) converges, from any positive initial value, to

$$P = \frac{q + \sqrt{q^2 + 4 q r}}{2},$$ {#varianza-regime}

and near the limit the deviation is reduced at every step by the factor $(1 - K)^2$, with $K = P/(P + r)$.
:::

:::dimostrazione
A fixed point satisfies $P^2 - q P - q r = 0$, which has a single positive root. The difference between two sequences that follow the same rule is multiplied at every step by $r^2/((P + r)(\tilde{P} + r))$, where $P$ and $\tilde{P}$ are the two present values. After the first step both are at least $q$, and the factor does not exceed $r^2/(q + r)^2 < 1$. Take the second sequence to be constant at the fixed point. The bound forces the first sequence to converge to it. The factor tends to $(r/(P + r))^2 = (1 - K)^2$.
:::

With $q = r = 1$ one finds $P = (1 + \sqrt{5})/2 \approx 1.618$ and $K \approx 0.618$. Near the limit the deviation is reduced each time to less than a sixth, and after a few readings the initial uncertainty matters very little. For a positive limit the hypothesis $q > 0$ is essential. With $q = 0$ the variance tends to zero, and with it the gain, with the consequences that will be seen.

### Exponential smoothing

In the steady state the estimate after the reading is $m_t = m_{t-1} + K (y_t - m_{t-1})$. By iteration, in the limit of an indefinitely long past,

$$m_t = \sum_{j \ge 0} K (1 - K)^j\, y_{t-j},$$ {#pesi-esponenziali}

that is, a mean of the past readings with weights that decrease in geometric progression and have sum one. The mean age of a reading is $(1 - K)/K$, and with a gain of 0.267 today’s reading carries the weight of one in $1/K \approx 3.7$ in an equally weighted mean.

:::proposizione{#muth} From the filter gain to the moving average coefficient
In the steady state the differences of the readings are a first-order moving average,

$$y_t - y_{t-1} = e_t - (1 - K)\, e_{t-1},$$ {#differenze-innovazioni}

where $e_t = y_t - m_{t-1}$ is the innovation. In the Gaussian model the innovations in the steady state are independent and all have variance $P + r$.
:::

:::dimostrazione
We have $y_t = m_{t-1} + e_t$ and $m_{t-1} = m_{t-2} + K e_{t-1}$. On subtracting $y_{t-1} = m_{t-2} + e_{t-1}$ there remains (@differenze-innovazioni).
:::

It is the model that in the [seventh chapter](../serie/#livello-arima) had been derived from the covariances, with $\theta = K - 1$. For $q = r = 1$ the two ways give the same correlation at one step, $-1/3$. The equivalence makes clear in what circumstance the old rule of the warehouses is the best, and supplies the weight that used to be chosen by eye.

# navetta

### Several quantities together

When the state is a vector, the errors of its components may be linked, and the variance becomes a matrix. The decisive step is a property of bells in several dimensions.

:::proposizione{#condizionamento-gaussiano} Conditioning of a bell
Let $x$ and $y$ be jointly Gaussian, with means $m$ and $\hat{y}$, variances $P$ and $S$ and covariance $C$ between $x$ and $y$. Let $S$ be invertible. Given $y$, the vector $x$ is Gaussian with mean $m + C S^{-1} (y - \hat{y})$ and variance $P - C S^{-1} C^{\top}$.
:::

:::dimostrazione
Set $z = x - m - C S^{-1} (y - \hat{y})$. The covariance between $z$ and $y$ is $C - C S^{-1} S = 0$. Two jointly Gaussian and uncorrelated variables are independent, and the distribution of $z$ does not change when $y$ is known. Since $x$ is $z$ plus a term which is then fixed, its mean is the one indicated and its variance that of $z$, which is $P - C S^{-1} C^{\top}$.
:::

:::teorema{#distanza-velocita-insieme} Kalman filter
For the model (@modello-lineare) the distribution of the state is Gaussian at every instant. The prediction is

$$m' = F m, \quad P' = F P F^{\top} + Q,$$ {#previsione-matrici}

and the correction, with $S = H P' H^{\top} + R$ invertible and $K = P' H^{\top} S^{-1}$,

$$m = m' + K (y - H m'), \quad P = (I - K H)\, P'.$$ {#correzione-matrici}
:::

:::dimostrazione
A linear transformation of a Gaussian variable, with the addition of an independent Gaussian noise, is Gaussian. Its mean and its variance are (@previsione-matrici). The state and the measurement are then jointly Gaussian, with $\hat{y} = H m'$, variance of the measurement $S$ and covariance $C = P' H^{\top}$. The formulas (@correzione-matrici) are [@condizionamento-gaussiano].
:::

This is the derivation of [Murphy II (§ 8.2.2)]({{fonte:murphy2}}). For the shuttle the state is the pair formed by distance and speed, $F$ adds the speed to the distance, $H$ extracts the distance. Writing $P'$ with the variances $p$ and $v$ and the covariance $c$, the two gains are

$$K_1 = \frac{p}{p + R}, \quad K_2 = \frac{c}{p + R}.$$ {#due-guadagni}

The speed is not measured, and its correction is proportional to the link $c$ between the two errors. The link arises from the prediction, because a speed greater than believed brings a distance greater than foreseen. At the eighth minute the two gains are 0.350 and 0.064.

If $H$ extracted only the speed, the initial distance would remain unknown for ever, since no reading would bear any trace of it. The condition for the state to be derivable from the measurements is called observability, and requires that the successive readings $H x$, $H F x$, $H F^2 x$ and so on, in the absence of noise, determine $x$. With two readings of the distance one minute apart the speed is their difference, and the condition is satisfied.

:::proposizione{#minuti-silenzio} The cost of silence
If a reading is missing the correction is skipped. Let $p$, $v$ and $c$ now be the two variances and the covariance after the last reading. Let the accelerations, constant within each minute and of variance $q$, be independent of one another and of the initial state. After $k$ minutes without readings the variance of the distance is

$$p + 2 k c + k^2 v + q\, \frac{k (4 k^2 - 1)}{12}.$$ {#varianza-silenzio}
:::

:::dimostrazione
The distance after $k$ minutes is the initial one, plus $k$ times the initial speed, plus the effects of the accelerations. The acceleration during the minute after which $j$ whole minutes remain moves the shuttle by $j + 1/2$ times its own value, for $j$ from 0 to $k - 1$. The variances add up, and the sum of the squares of $j + 1/2$ is $k(4k^2 - 1)/12$.
:::

After the eighth reading $p = 5.602$, $c = 1.025$ and $v = 0.402$, with $q = 0.09$. After four minutes (@varianza-silenzio) gives 22.13, that is, an uncertainty of 4.7 km. The term $k^2 v$ due to speed is about 6.4. The term $2 k c$ due to the link between the two errors is larger still, 8.2. When the reading returns the gains of (@due-guadagni) are 0.649 and 0.091, and the innovation of $-7.3$ km corrects the distance and the speed by $-4.7$ km and $-0.66$ km a minute.

# fiume

### Rereading with what followed

:::teorema{#ritorno-rts} The backward path
Let $m_t$, $P_t$ be the mean and variance after the reading for a level that moves with variance $q > 0$. At the last instant $T$ set $\tilde{m}_T = m_T$ and $\tilde{P}_T = P_T$. The estimate that uses the entire register is obtained by working back towards the first instant with

$$\tilde{m}_t &= m_t + J_t (\tilde{m}_{t+1} - m_t), \\ \tilde{P}_t &= P_t + J_t^2 (\tilde{P}_{t+1} - P_t - q),$$ {#ritroso-formule}

where $J_t = P_t/(P_t + q)$.
:::

:::dimostrazione
Given $x_{t+1}$, the measurements after $t$ add nothing about $x_t$. The state $x_{t+1}$ is a measurement of $x_t$ with an error of variance $q$, and by [@fusione-campane] the distribution of $x_t$ has mean $m_t + J_t (x_{t+1} - m_t)$ and variance $(1 - J_t) P_t$. As $x_{t+1}$ is not known it is replaced by its distribution given the entire register. The mean is the first formula, and the variance is $(1 - J_t) P_t + J_t^2 \tilde{P}_{t+1}$. Since $J_t P_t = J_t^2 (P_t + q)$, it coincides with the second.
:::

The parameter $J_t$ says how much tomorrow informs about today, and approaches one when the level moves little. No final estimate is more uncertain than that of the filter, because $\tilde{P}_{t+1}$ does not exceed $P_t + q$.

In a gap of $n$ readings the news from the two margins meets. Suppose the steady state has been reached in both directions, with variance $P$ after the reading at either margin. At the end of the gap the filter has accumulated the variance $P + n q$. At distance $k$ from the last preceding reading and $l$ from the first following one the precisions of the two predictions add up, and the variance is

$$\frac{(P + k q)(P + l q)}{2 P + (k + l) q}.$$ {#varianza-vuoto}

For the Nile $q = 1469 \approx 38.3^2$ and in the steady state the uncertainty of the filter is 63.5. At the end of a gap of twenty years it is 183, and at the centre (@varianza-vuoto), with $k = 10$ and $l = 11$, gives 98.6.

The two standard deviations, 38 for the drift and 123 for the error, are derived from the register itself. We start from the reading of 1871 with variance $r$. From the second year we add the costs of the innovations, each Gaussian with variance $S_t = P_{t-1} + q + r$, and seek the values that make the sum smallest. For the other models too we leave out the cost of the first year and add the price of the parameters, following the convention of the preceding chapter for the two hidden levels.

# sordo

### A filter too sure of itself

:::proposizione{#guadagno-evanescente} The gain that dies out
If $q = 0$ is declared and one starts without information, after $t$ readings the filter computes their mean, the gain is $1/t$ and the declared variance $r/t$. If the true level is $\mu_1$ for the first $n$ readings and $\mu_2$ for the $m$ that follow, the mean of the estimate minus $\mu_2$ is

$$\frac{n}{n + m}\, (\mu_1 - \mu_2).$$ {#ritardo-stima}
:::

:::dimostrazione
The precisions add up, and after $t$ readings the precision is $t/r$. After the first reading, for $t > 1$, the gain $P/(P + r)$ with $P = r/(t - 1)$ is $1/t$, and the rule $m_t = m_{t-1} + (y_t - m_{t-1})/t$ is that of the mean. The mean of $n$ readings of level $\mu_1$ and $m$ of level $\mu_2$ is $(n \mu_1 + m \mu_2)/(n + m)$, whence (@ritardo-stima).
:::

The distance is reduced in inverse proportion to the time, while the declared variance is already small. For the Nile, with twenty-eight years at the first level and seventy-two at the second, in 1970 the estimate is still 69 units above the present level, and the filter declares an uncertainty of 12. The steady-state gain of (@varianza-regime) would have absorbed the same jump in a few years.

### How to notice it

:::teorema{#innovazioni-bianche} Unpredictable innovations
If the model is exact, the innovations $e_t = y_t - \mathbb{E}[y_t ∣ y_{<t}]$ have zero mean and are uncorrelated.
:::

:::dimostrazione
Given the past values, the mean of $e_t$ is zero by definition, hence so is the overall mean. For $s < t$ the innovation $e_s$ is a function of the values up to $s$, and $\mathbb{E}[e_t e_s] = \mathbb{E}\left[e_s\, \mathbb{E}[e_t ∣ y_{<t}]\right] = 0$.
:::

The test is carried out without knowing the true state. For jointly Gaussian and uncorrelated innovations, hence independent ones, the probability of all the signs being alike in a group of twelve is $2 \cdot 2^{-12} = 1/2048$. In the drifting level model, positive correlations between neighbouring innovations suggest too low a gain, negative correlations too high a gain. The check suggests where to look for the error. Increasing $q$ is a remedy that acknowledges the ignorance and leaves the filter the possibility of correcting itself.

:::proposizione{#decimali-finiscono} When the decimals run out
For any value of $K$, even a rounded one, the expression

$$P' = (1 - K)^2 P + K^2 R$$ {#forma-stabile}

is not negative. If $K$ differs from the optimal one by an amount $\varepsilon$, its value exceeds the minimum by $\varepsilon^2 (P + R)$, while $(1 - K) P$ differs from the minimum by $\varepsilon P$, in one direction or the other.
:::

:::dimostrazione
The expression (@forma-stabile) is a sum of non-negative terms, and is a parabola in $K$ with its minimum at the optimal gain and second-degree coefficient $P + R$. The second expression is linear in $K$.
:::

With few digits the shorter form may therefore lose precision or even fall below zero if the calculation gives $K > 1$. Care is needed above all when $R$ is very small compared with $P$ and $K$ is close to one. James Potter proposed keeping the root of the variance, which when squared cannot be negative, and the on-board computer of Apollo adopted his form. Present-day programs still follow the same idea ([Murphy II, § 8.2.2.6]({{fonte:murphy2}})).

# particelle

### When one bell is not enough

The measurement of the distance from the lighthouse is not a linear function of the position, and the distribution that results from it has two maxima. A bell can all the same be chosen in the best way, in a precise sense.

:::proposizione{#migliore-campana} The nearest bell
Let $p$ be a density with finite entropy and finite positive variance. Among all the Gaussian bells $q$, the one that makes smallest the divergence $D(p \,\|\, q)$ from $p$ has the mean and the variance of $p$.
:::

:::dimostrazione
We have $D(p \,\|\, q) = \mathbb{E}_p[\ln p] - \mathbb{E}_p[\ln q]$, and only the second term depends on $q$. For a bell of mean $m$ and variance $s^2$ the term $-\mathbb{E}_p[\ln q]$ is $\frac{1}{2} \ln (2 \pi s^2) + \mathbb{E}_p[(x - m)^2]/(2 s^2)$. The minimum in $m$ is at the mean of $p$, and on differentiating with respect to $s^2$ one finds that $s^2$ is the variance.
:::

For the boat the best bell is centred on the lighthouse, with a typical deviation of 3.74 km. It assigns 21% to the strip within one kilometre of the rocks, where the true distribution has 4%. The criterion guarantees only that no other bell is better.

### A crowd in place of a formula

:::teorema{#pesi-importanza} Sampling with weights
Let $x_1, \ldots, x_n$ be drawn independently from the predicted distribution $P(x)$. For the reading $y$ let the density $P(y ∣ x)$ be positive and bounded as $x$ varies. Set $w_i = P(y ∣ x_i)/\sum_j P(y ∣ x_j)$. For every function $g$ of finite variance under $P(x)$ we have, almost surely,

$$\sum_i w_i\, g(x_i) \to \mathbb{E}[g(x) ∣ y], \quad n \to \infty.$$ {#media-pesata-folla}
:::

:::dimostrazione
Divide both numerator and denominator by $n$. By the law of large numbers the first tends to $\int g(x)\, P(y ∣ x)\, P(x)\, dx$, the second to $\int P(y ∣ x)\, P(x)\, dx = P(y)$. The ratio is the mean according to Bayes’ rule.
:::

The particle filter carries out in this way the correction of (@due-mosse), and obtains the prediction by moving every particle with the law of motion. In a single correction with independent draws, under the preceding assumptions, the typical error decreases as $1/\sqrt{n}$, and at no point has it been required that the laws be linear or Gaussian ([Murphy II, § 13.2]({{fonte:murphy2}})).

If the weights were multiplied from step to step, a single particle might end up collecting almost all of them. The new drawing according to the weights replaces the useless particles with copies of the good ones. A measure of the need for it is the effective number

$$n^{*} = \frac{1}{\sum_i w_i^2},$$ {#numero-efficace-folla}

equal to $n$ when the weights are equal and to one when only one is different from zero. The copies are not however new information, and by dint of drawing the crowd may be reduced to the descendants of a few positions. The number needed grows rapidly with the dimension of the state. If the weights are products of $d$ independent factors, for large crowds the ratio of (@numero-efficace-folla) to $n$ tends to the product of the ratios for the individual components. To see this, divide the sum of the raw weights and the sum of their squares by $n$ and apply the law of large numbers. If each component leaves a fraction $c$, the fraction left in all is $c^d$, and with $c = 1/3$ and ten components one particle in every 59,049 remains.

:::esempio{#campana-folla} Between the bell and the crowd
The astronauts’ measurements were not proportional to the position. The extended filter replaces at every step the curved law $h(x)$ with the straight line tangent at the current estimate, $h(m) + h'(m)(x - m)$, and applies (@correzione-matrici) with $H = h'(m)$ and innovation $y - h(m)$ ([Murphy II, § 8.3.2]({{fonte:murphy2}})). The filter called unscented passes through the curved law $2d + 1$ points chosen around the mean and makes the bell again on the results (§ 8.4). Both cost little, and require that the curvature be small within the present uncertainty and that one bell be enough. For the echo of the lighthouse the tangent at $m = 0$ does not exist, and a single bell would describe the result badly in any case.
:::

# stato

### What to keep from the past

The three chapters on measurements in time have applied the same scheme, that of (@due-mosse), to states of a different nature.

<div class="sheet"><table><thead><tr><th scope="col">Model</th><th scope="col">Summary</th><th scope="col">Prediction</th><th scope="col">Correction</th></tr></thead><tbody><tr><th scope="row">Autoregression</th><td>The last values, read without error</td><td>Combination with fixed weights</td><td>The new value replaces the oldest</td></tr><tr><th scope="row">Hidden chain</th><td>A probability for every state</td><td>Product by the table of transitions</td><td>Bayes’ rule, state by state</td></tr><tr><th scope="row">Kalman filter</th><td>Mean and covariance</td><td>Linear transformation and added noise</td><td>A part of the innovation</td></tr><tr><th scope="row">Particle filter</th><td>A crowd of positions</td><td>Every position moves</td><td>Weights and a new drawing</td></tr></tbody></table></div>

Under the model assumptions, once we know the distribution of the current state, past measurements add nothing to predictions of future ones. A particle filter approximates that distribution. Predictable innovations can warn us that the summary misses part of the motion. Uncorrelated innovations alone cannot establish that the model is correct.
