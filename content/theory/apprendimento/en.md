# lettura

### More equations than unknowns

Let there be $n$ measurements $y_1, \ldots, y_n$ and suppose that each ought to be a combination of $p$ known quantities, with unknown coefficients $w_1, \ldots, w_p$. When the known quantities are collected in a table $X$ of $n$ rows and $p$ columns, the predictions are $\hat{y} = X w$. With $n > p$ the system $X w = y$ in general has no solution, and Legendre’s criterion chooses the coefficients that make $|y - X w|^2$ smallest.

:::teorema{#minimi-quadrati} Least squares
The vector $w$ makes $|y - X w|^2$ smallest if and only if the residuals are orthogonal to each column of the table,

$$X^{\top} (X w - y) = 0.$$ {#equazioni-normali}

The minimum is unique when no column is a combination of the others.
:::

:::dimostrazione
Let $w$ be a solution of (@equazioni-normali) and $w + d$ another vector. Expanding the square,

$$|y - X(w + d)|^2 = |y - X w|^2 + |X d|^2 + 2\, d^{\top} X^{\top} (X w - y),$$

and the last term is zero. The sum therefore cannot decrease, and remains equal only if $X d = 0$, that is $d = 0$ when the columns are independent. Conversely, if $g = X^{\top} (X w - y)$ is not zero, a displacement $d = -\varepsilon g$ with $\varepsilon$ small and positive decreases the sum by about $2 \varepsilon |g|^2$.
:::

The equations are as many as the unknowns, as Legendre had noted. Geometrically $X w$ runs over a plane as $w$ varies, and (@equazioni-normali) identifies the foot of the perpendicular drawn from $y$ to the plane ([Murphy I, § 11.2.2]({{fonte:murphy1}})). When the table has a single column of ones, the only equation is $\sum_i (w - y_i) = 0$, and the solution is the mean.

# registro

### What is being sought

:::definizione{#def-modello} Model and parameters
A model is a family of rules $\hat{y} = f(x; w)$, one for each value of the parameters $w$. To train the model means to choose $w$ so that a measure of the error on the data available, the loss, is as small as possible.
:::

The two choices, of the family and of the criterion, precede the data and condition the reading of them. The family $\hat{y} = w x$ asserts that without wind the line is perfect and that every degree has the same effect. No quantity of measurements can correct an assertion contained in the form of the rule.

Nor can a rule predict everything. The altered digits out of one hundred fluctuate from one evening to another even with equal wind, and the best that can be asked is a good prediction of their distribution. The following section specifies what this means, and shows that the answer depends on the loss.

# perdita

### The loss decides what is predicted

:::teorema{#media-condizionata} The target of squares
If the response has finite second moment, among all square-integrable predictors $f$, the one that makes $\mathbb{E}\left[(y - f(x))^2\right]$ smallest is the conditional mean $m(x) = \mathbb{E}[y ∣ x]$, and for every other

$$\mathbb{E}\left[(y - f(x))^2\right] = \mathbb{E}\left[(y - m(x))^2\right] + \mathbb{E}\left[(m(x) - f(x))^2\right].$$ {#rumore-errore}
:::

:::dimostrazione
Write $y - f = (y - m) + (m - f)$ and expand the square. With $x$ fixed, the second term is constant and the first has zero mean, hence the double product has zero mean.
:::

The first term of (@rumore-errore) is the fluctuation of the measurements around their mean, and no rule that reads only $x$ can reduce it. The second measures how far the rule departs from the best one, and is the only part on which training can act.

:::proposizione{#quantile-perdita} Different penalties in the two directions
Suppose underprediction costs $a > 0$ per unit and overprediction costs $b > 0$. If the response $y$ has finite absolute first moment, any forecast $c$ satisfying $P(y < c) \le a/(a+b) \le P(y \le c)$ is optimal.
:::

:::dimostrazione
The expected loss is convex. Its left derivative at $c$ is $(a+b)P(y < c)-a$ and its right derivative is $(a+b)P(y \le c)-a$. The difference comes from exact predictions. At a minimum the left derivative is nonpositive and the right derivative nonnegative, giving the two inequalities.
:::

With $a = b$ we obtain the median. If the response has no mass at $c$, the probability of exceeding the forecast is $b/(a+b)$. When underprediction costs nine times as much as overprediction, that probability is one tenth ([Murphy II, § 14.3.2.1]({{fonte:murphy2}})).

:::esempio{#scarti-presi-senza} The deviations taken without a sign
For the four evenings the sum of the absolute values is $|2w - 6| + |4w - 8| + |3w - 5| + |w - 3|$, a broken line with its minimum at $w = 2$, where it is 4. If on the fourth evening a clerk transcribes 30 in place of 3, with the absolute values the best weight remains 2. With the squares it passes from 2.067 to 2.967, because a deviation ten times as great weighs a hundred times as much. Legendre knew the danger and advised removing the equations whose error appeared too great.
:::

# pendenza

### The derivative of the loss

:::proposizione{#tangente-gradiente} From the tangent to the gradient
For $L(w) = (w x - y)^2/2$ the derivative is

$$L'(w) = (w x - y)\, x.$$ {#gradiente-sera}

With more parameters and prediction $\hat{y} = w \cdot x$ the derivative with respect to $w_j$ is $(\hat{y} - y)\, x_j$.
:::

:::dimostrazione
A small variation of the weight alters the prediction by $x$ times as much, and a small variation of the prediction alters the loss in proportion to the deviation, because the derivative of $u^2/2$ is $u$. The two effects are multiplied.
:::

For $w = 1$ the formula (@gradiente-sera) gives $-4 \cdot 2 = -8$. It can be checked without derivatives: with weights of 1.01 and 0.99 the loss is 7.9202 and 8.0802, and the difference divided by 0.02 gives $-8$ again. The vector of the derivatives with respect to all the parameters is called the gradient.

### When there is only one bottom

:::definizione{#def-convessa} Convex function
A function $L$ is convex if its graph lies below every chord, that is $L(s u + (1 - s) v) \le s L(u) + (1 - s) L(v)$ for $0 \le s \le 1$.
:::

:::teorema{#minimo-globale} The minima of a convex function
If $L$ is convex, a point at which the gradient is zero makes $L$ smallest over the whole space. The sum of convex functions is convex, and so is the composition of a convex function with an affine function.
:::

:::dimostrazione
For fixed $v$ divide by $s$ the inequality $L(v + s(u - v)) - L(v) \le s (L(u) - L(v))$ and let $s$ tend to zero. One obtains $\nabla L(v) \cdot (u - v) \le L(u) - L(v)$, and if the gradient at $v$ is zero $L(u) \ge L(v)$ for every $u$. The other two properties follow by adding the inequalities, or by substituting the affine function in the definition.
:::

For a rule that is linear in the parameters the quadratic loss is therefore convex, whatever the data, and descending leads to the minimum from any starting point. With an intermediate layer the guarantee [fails](../generazione/#due-apparecchi-indistinguibili).

# laboratorio

### How long a step can be

:::teorema{#discesa-garantita} A step that reduces the loss
Let the slope of $L$ change by no more than $M$ times the displacement, $|\nabla L(u) - \nabla L(v)| \le M |u - v|$. Then

$$L(w - \eta\, \nabla L(w)) \le L(w) - \eta \left(1 - \frac{\eta M}{2}\right) |\nabla L(w)|^2,$$ {#diminuzione-passo}

and the loss decreases for every $0 < \eta < 2/M$, as long as the gradient is not zero.
:::

:::dimostrazione
Along the displacement $d = -\eta \nabla L(w)$ the loss varies by the integral of $\nabla L(w + s d) \cdot d$ for $s$ from zero to one. The integrand differs from $\nabla L(w) \cdot d$ by at most $M s |d|^2$, hence the variation does not exceed $\nabla L(w) \cdot d + M |d|^2/2$. Substituting $d$ gives (@diminuzione-passo).
:::

The strongest guarantee comes from $\eta = 1/M$, when the loss decreases by at least $|\nabla L|^2/(2M)$. The theorem does not require the loss to be convex, and holds for the networks of the following chapters, where however $M$ is unknown and the rate is found by trial ([Murphy I, § 8.2.2]({{fonte:murphy1}})).

:::esempio{#lunghezza-passo} The length of the step
For a single evening the loss is a parabola with $M = x^2$, and the calculation can be done in full. Substituting the new weight in the prediction one finds $w' x - y = (1 - \eta x^2)(w x - y)$. The deviation decreases if $0 < \eta < 2/x^2$. With wind of force 4 the limit is 0.125. A rate of 0.2, harmless on evenings of force 1, would multiply by $-2.2$ the deviation of an evening of force 4.
:::

:::esempio{#quattro-sere-equazione} The four evenings in a single equation
If the measurements are already all available (@equazioni-normali) is solved at once. With a single column $2(2w - 6) + 4(4w - 8) + 3(3w - 5) + (w - 3) = 0$, that is $30 w = 62$ and $w \approx 2.067$. The sum of the squares of the deviations is 5.867. With the weight of 2.2, which balanced the signs, it was 6.4. After the four evening corrections, with the weight at 1.8408, it is still 7.397.
:::

The evening correction uses the gradient of one evening at a time. Every step reduces the loss of that evening and may increase that of the others, so that with a constant rate the weight oscillates and does not come to rest. The advantage is that the measurements need not be kept and that a line which changes in time can be followed. The same rule was applied by Bernard Widrow and Marcian Hoff in 1960 to the weights of an artificial neuron ([Floreano and Mattiussi, § 3.8]({{fonte:floreano}})), and the steady-state behaviour of descent with noise is computed [further on](../strati/#regime-sgd).

# calma

### The line with two parameters

:::proposizione{#due-incognite-due} Two unknowns and two equations
For the rule $\hat{y} = a + b x$ the condition (@equazioni-normali) is equivalent to

$$b = \frac{\sum_i (x_i - \bar{x})(y_i - \bar{y})}{\sum_i (x_i - \bar{x})^2}, \quad a = \bar{y} - b \bar{x}.$$ {#retta-centrata}
:::

:::dimostrazione
The column of ones requires that the sum of the deviations be zero, whence $a = \bar{y} - b \bar{x}$. On substituting, the deviations become $b (x_i - \bar{x}) - (y_i - \bar{y})$. Their orthogonality to the column of the winds is equivalent to that to $x_i - \bar{x}$, because the sum is zero, and gives the value of $b$.
:::

For the four evenings $\bar{x} = 2.5$ and $\bar{y} = 5.5$, whence $b = 7/5 = 1.4$ and $a = 2$. The sum of the squares falls from 5.867 to 3.2. In the absence of any information about the wind only $a$ would remain, and the first equation would give the mean of the four counts, 5.5 digits.

### A narrow valley

With two parameters the loss is a valley in two dimensions, and its curvature depends on the direction. In the direction of curvature $\lambda$ the deviation from the bottom is multiplied at every step by $1 - \eta \lambda$. The rate must be smaller than $2/\lambda_{\max}$, and the least curved direction then proceeds with a factor no better than $1 - 2 \lambda_{\min}/\lambda_{\max}$.

For the four evenings the table $X^{\top} X$ has the rows 4, 10 and 10, 30, and its curvatures are 33.40 and 0.599. The ratio is 55.8, and the descent moves in zigzags in a narrow valley. If the wind is measured from its mean, 2.5, the table becomes diagonal with 4 and 5 and the ratio falls to 1.25. The predictions attainable are the same, and the bottom is reached in a few steps. Subtracting the mean from the inputs, and bringing them to comparable sizes, is one of the simplest and most effective devices of training.

# prova

### Why the error on the data used is deceptive

:::teorema{#scarto-atteso} Deviations on the data used and on new data
Let the measurements be $y = X w^{*} + e$, with independent errors of zero mean and variance $\sigma^2$, and let $w$ be estimated by least squares on $n$ measurements with $p$ parameters. The mean sum of the squares of the deviations on the measurements used is $(n - p)\, \sigma^2$. On new measurements, taken at the same points, it is $(n + p)\, \sigma^2$.
:::

:::dimostrazione
The predictions $X w$ are the projection of $y$ on the plane generated by the columns, which has dimension $p$. In a system of axes with the first $p$ in the plane, the errors have variance $\sigma^2$ in every direction. The deviations are the part of $e$ perpendicular to the plane, which has $n - p$ components. The error of the predictions with respect to $X w^{*}$ is the part contained in the plane, with $p$ components, and on new measurements it is added to their $n$ errors, which are independent of it.
:::

The mean difference is $2 p\, \sigma^2$. Every parameter takes a part of the noise away from the deviations and adds as much to the future predictions. With $p = n = 4$ the deviations are zero whatever may have happened, and the error on new evenings is twice the unavoidable one, even at the points already visited. Outside their interval the third-degree curve is far more mistaken, as was seen at zero wind.

The theorem supposes that the true law belongs to the family. When it does not the mean error has a further part.

:::proposizione{#distorsione-varianza} Bias and variance
Let $\hat{f}$ be the rule derived from a random set of data, $\bar{f}$ its mean over all the possible sets and $m$ the conditional mean. At every point

$$\mathbb{E}\left[(\hat{f} - m)^2\right] = (\bar{f} - m)^2 + \mathbb{E}\left[(\hat{f} - \bar{f})^2\right].$$ {#distorsione-formula}
:::

:::dimostrazione
Write $\hat{f} - m = (\hat{f} - \bar{f}) + (\bar{f} - m)$. The second term is constant, the first has zero mean, and the double product disappears.
:::

A poor family is always mistaken in the same way, a rich one chases the data and changes with them ([Murphy I, § 4.7.6]({{fonte:murphy1}})). The two terms of (@distorsione-formula) cannot be observed separately, and one has recourse to data kept aside.

### Cross-validation

Set one evening aside, fit the parameters on the other three and measure the error on the evening left out. Repeat for each evening and add the squared errors. The totals are 8.84 with one parameter, 9.43 with two and 142.2 with three ([Murphy I, § 4.5.5]({{fonte:murphy1}})). Three evenings cannot determine a curve with four parameters. The curve with three parameters fares poorly on this test. The choice between the two lines remains uncertain. The first has a slight advantage in cross-validation, while the second predicts the fifth and sixth evenings better. Knowing how the line behaves on calm evenings would help us choose.

:::esempio{#oscilla-sera} How much an evening fluctuates
For one hundred independent digits with probability $p$ of inversion the typical deviation of the count is $\sqrt{100\, p (1 - p)}$. With $p = 0.055$ it is about 2.28 digits. By [@scarto-atteso] the line with two parameters suggests $\sigma^2 \approx 3.2/2 = 1.6$, that is 1.26 digits. Four fortunate evenings may give the impression of a rule more precise than the line allows. To halve the relative fluctuation one must send four hundred zeros in place of one hundred.
:::

# colore

### A cost that rewards sincerity

:::teorema{#parte-costo-evitare} The part of the cost that can be avoided
Let an event occur with probability $p$ and the prediction declared be $q$. The mean cost in bits is

$$L(q) = -p \log_2 q - (1 - p) \log_2 (1 - q) = H_2(p) + D(p \,\|\, q),$$ {#costo-previsione}

where $D$ is the divergence between the two distributions. It is smallest only for $q = p$.
:::

:::dimostrazione
Add and subtract $H_2(p) = -p \log_2 p - (1 - p) \log_2 (1 - p)$. The difference is $p \log_2 (p/q) + (1 - p) \log_2 ((1 - p)/(1 - q))$, which by [Gibbs’ inequality](../informazione/#disuguaglianza-gibbs-limite) is positive if $q \ne p$.
:::

With $p = 0.8$ the minimum is 0.722 bits. The excess is 0.132 bits for whoever declares 60% and 0.618 for whoever declares 99%. A criterion whose minimum is obtained by declaring the probability one holds to be true is called proper. The number of right answers is not so, because it remains equal for any confidence above one half, and does not distinguish the two clerks. The square of the deviation between $q$ and the outcome is also a proper criterion, as follows from [@media-condizionata], but it punishes a wrong certainty with a finite penalty. The logarithm punishes it without limit, and is the only one of the two that can be read as the length of a message.

# fiducia

### From the probability to its logarithm

:::proposizione{#rimane-soltanto-scarto} Why only the deviation remains
With $q = \sigma(z) = 1/(1 + e^{-z})$ the mean cost of cards saved with frequency $p$ has the derivatives

$$\frac{dL}{dz} = \frac{q - p}{\ln 2}, \quad \frac{d^2 L}{dz^2} = \frac{q (1 - q)}{\ln 2}.$$ {#derivate-fiducia}
:::

:::dimostrazione
From (@costo-previsione) the derivative with respect to $q$ is $(q - p)/(q (1 - q) \ln 2)$, and the derivative of the sigmoid is $q (1 - q)$. The product simplifies. Differentiating again with respect to $z$ one obtains the second formula.
:::

The second derivative is positive for every finite value of $z$. If $0 < p < 1$ there is a unique minimum, at $q = p$. If all the cards survived or all were lost, the cost approaches zero as the score goes further and further in one direction or the other. The second derivative never exceeds $1/(4 \ln 2) \approx 0.361$. By [@discesa-garantita], a positive learning rate below $8 \ln 2 \approx 5.55$ reduces the cost at every step as long as the gradient is nonzero. Starting at $z = 0$ with $p = 0.8$, we find a gradient of about $-0.433$. The laboratory step of 1.7 takes us to $z \approx 0.736$, a confidence of 67.6%.

The simplification depends on having coupled the sigmoid with the logarithmic cost. If the square of the deviation were used, the derivative with respect to $z$ would contain the factor $q (1 - q)$, and whoever declared 99.9% and was wrong would receive an almost zero correction. With (@derivate-fiducia) the correction is greatest precisely when the error is great.

# vento

### Logistic regression

:::definizione{#def-logistica} Logistic regression
To every card, with inputs $x$ and outcome $t$ equal to one or zero, is assigned the probability $q = \sigma(a + b x)$. The parameters are those that make smallest the total cost of the outcomes.
:::

:::teorema{#stessa-correzione-due} The same correction for the two problems
If the cost is measured with natural logarithms, its gradient is the sum over the cards of $(q - t)$ multiplied by the input, where the input of $a$ is always one. The cost is convex, and at the minimum the sum of the declared probabilities is equal to the number of the cards saved.
:::

:::dimostrazione
For each card one applies (@derivate-fiducia) with $p = t$ and without the factor $\ln 2$, and multiplies by the derivative of $z = a + b x$ with respect to the parameter. The cost is convex in $z$, which is affine in the parameters. Setting the derivative with respect to $a$ to zero one obtains the last assertion.
:::

The gradient has the form $(\text{prediction} - \text{outcome})\, x$ already found for the line with (@gradiente-sera), as [MacKay (§ 39.3)]({{fonte:mackay}}) and [Murphy I (§ 10.2)]({{fonte:murphy1}}) observe. The equality of the sums can be checked on the eighty cards: the probabilities 0.973, 0.945, 0.890 and 0.792, multiplied by twenty, add up to 72, which is the number of the cards saved.

The minimum may also not exist. If all the cards saved come from evenings calmer than all those of the cards lost, on multiplying $a$ and $b$ by an increasing factor the confidence tends to the certainty of the observed outcome and the cost to zero, without ever reaching it. The parameters then grow without limit, and the rule becomes a sharp threshold derived from a few cases.

:::proposizione{#pesi-preferiti} An initial opinion on the weights
If before the data the weights are held to be distributed like a bell of zero mean and variance $s^2$, the most probable weights after the data make smallest the cost, in natural logarithms, increased by

$$\frac{1}{2 s^2} \sum_j w_j^2.$$ {#penalita-pesi}
:::

:::dimostrazione
By Bayes’ rule the logarithm of the final probability is the sum of that of the likelihood, which is the cost with its sign changed, and of that of the initial distribution, which up to constants is (@penalita-pesi) with its sign changed.
:::

With this addition the minimum always exists and is unique. [MacKay (§ 41.1)]({{fonte:mackay}}) interprets training in this way as an inference, in which the penalty expresses a declared hypothesis. From his point of view a single vector of weights is in any case a poor summary, since many others explain the outcomes almost as well.

:::proposizione{#incertezza-pesi} How uncertain the parameters are
Near the minimum the cost is approximately a parabola, with the table of curvatures $\sum_i q_i (1 - q_i)\, x_i x_i^{\top}$. The inverse of this table is the variance of the bell that approximates the distribution of the parameters after the data.
:::

:::dimostrazione
The table is the second derivative of the cost, which is derived from the second of (@derivate-fiducia) as in the preceding theorem. The exponential of a parabola with its sign changed is a bell, whose precision is the curvature.
:::

For the eighty cards the uncertainty about $b \approx -0.754$ is 0.402, more than half of its value. For an evening of force 5, never observed, the score $a + 5b$ is 0.581 with an uncertainty of 0.826, and the confidence of 64.1% is to be understood as a value lying roughly between 44% and 80%. The 74.0% obtained in the other way falls within the interval.

# unita

### The law that makes the mean true

:::teorema{#gauss-media} Gauss’s theorem
Let the density of the errors $f$ be positive, continuously differentiable and symmetric. If for every set of independent observations the most probable value of the quantity is the arithmetic mean, then

$$f(e) = \frac{1}{\sigma \sqrt{2\pi}}\, e^{-e^2/(2\sigma^2)}.$$ {#campana-gauss}
:::

:::dimostrazione
Let $\psi$ be the derivative of $\ln f$. The most probable value $m$ satisfies $\sum_i \psi(x_i - m) = 0$, and by hypothesis this occurs every time that $\sum_i (x_i - m) = 0$. By symmetry $\psi$ is odd. With three observations of deviations $u$, $v$ and $-(u + v)$ we have $\psi(u) + \psi(v) = \psi(u + v)$ for every $u$ and $v$. A continuous function with this property is proportional to its argument, $\psi(e) = -e/\sigma^2$, where the sign is negative so that $f$ may have a finite integral. On integrating one finds (@campana-gauss).
:::

Gauss’s argument starts from what astronomers already did and derives from it the hypothesis on the errors that justifies it. The connection with squares is immediate.

:::proposizione{#densita-costo-lettura} The density and the cost of a reading
With Gaussian noise of constant width $\sigma$

$$-\log_2 f(y ∣ x) = \frac{(y - \hat{y})^2}{2 \sigma^2 \ln 2} + \log_2 (\sigma \sqrt{2\pi}).$$ {#costo-lettura}

The parameters that make the measurements most probable are those of least squares, and the most probable width has for its square the mean of the squares of the deviations.
:::

:::dimostrazione
The formula (@costo-lettura) is the logarithm of (@campana-gauss). On summing over the measurements, the second term does not depend on the parameters of the rule. For the width, if $S$ is the sum of the squares, one differentiates $S/(2\sigma^2) + n \ln \sigma$ and finds $\sigma^2 = S/n$.
:::

A count admits only whole numbers, and its probability is obtained by integrating the density over an interval of width $\Delta$. If $\Delta$ is small compared with $\sigma$ the result is about $f \Delta$, and $-\log_2 \Delta$ also appears in the cost. The addition is the same for all the rules. With the most probable width the mean cost of an evening differs between the two lines by $\frac{1}{2} \log_2 (5.867/3.2) \approx 0.437$ bits, and in four evenings the second parameter saves 1.749 bits, which hardly repay the expense of communicating it. The verdict coincides with that of cross-validation.

The formula (@costo-lettura) also shows what changes with other hypotheses. If the errors follow the law $e^{-|e|/s}/(2s)$, which has wider tails, the cost grows with the absolute value, and the most probable estimate is the one that follows the median. To choose a loss is therefore equivalent to declaring what kind of errors one expects.
