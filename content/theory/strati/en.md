# lettura

### Rosenblatt’s rule

Add to the measurements of every card a constant coordinate equal to one, so that the third knob becomes a weight like the others. A card is then a vector $\mathbf{x}$, the knobs a vector $\mathbf{w}$, and the lamp lights when $\mathbf{w} \cdot \mathbf{x} \ge 0$. Let $y$ denote the desired answer, $+1$ for lit and $-1$ for unlit. The rule corrects only when the answer is wrong, setting

$$\mathbf{w} \leftarrow \mathbf{w} + y\, \mathbf{x}.$$ {#regola-percettrone}

A correction improves the answer to the card that provoked it, because it increases $y\, \mathbf{w} \cdot \mathbf{x}$ by $|\mathbf{x}|^2$, and may make the others worse. That the procedure stops is therefore not evident. The following theorem gives the condition for it.

:::teorema{#convergenza-percettrone} Convergence of the perceptron
Let there exist a vector $\mathbf{u}$ of length one and a number $\gamma > 0$ such that $y\, \mathbf{u} \cdot \mathbf{x} \ge \gamma$ for every card, and let $R$ be the greatest length of the vectors $\mathbf{x}$. Starting from $\mathbf{w} = 0$ the rule makes at most $R^2/\gamma^2$ corrections, in whatever order the cards are presented.
:::

:::dimostrazione
After $k$ corrections we have $\mathbf{w} \cdot \mathbf{u} \ge k\gamma$, because every correction increases the product by $y\, \mathbf{x} \cdot \mathbf{u} \ge \gamma$. On the other hand $|\mathbf{w} + y\mathbf{x}|^2 = |\mathbf{w}|^2 + 2y\, \mathbf{w} \cdot \mathbf{x} + |\mathbf{x}|^2$, and the middle term is not positive, since the answer was wrong. The square of the length therefore increases by at most $R^2$ each time, and after $k$ corrections $|\mathbf{w}| \le R\sqrt{k}$. The scalar product with a vector of length one does not exceed the length, so that $k\gamma \le R\sqrt{k}$, that is $k \le R^2/\gamma^2$.
:::

For the rule “at least one high measurement” we have $R^2 = 3$ and the best margin is $\gamma = 1/3$, obtained with $\mathbf{u} = (2, 2, -1)/3$. The theorem ensures that the corrections do not exceed 27, and the workshop counted five. If the cards are not separable the hypothesis fails, and with it the conclusion: the rule (@regola-percettrone) goes on correcting for ever, passing again and again through a finite number of settings, as happened with the rule of Nereide-7. The difference between the two behaviours does not however allow the second case to be recognised in advance, because 27 corrections and a million are both compatible with a very small margin ([Murphy I, § 10.2.5]({{fonte:murphy1}})).

# laboratorio

### The error of a measured slope

:::proposizione{#differenze-centrate} Centred differences
Let $L$ be differentiable four times. The slope measured with two readings at distance $\varepsilon$ from the point $w$ is

$$\frac{L(w + \varepsilon) - L(w - \varepsilon)}{2\varepsilon} = L'(w) + \frac{\varepsilon^2}{6} L'''(w) + \ldots$$ {#sviluppo-centrato}
:::

:::dimostrazione
Expand $L(w \pm \varepsilon)$ by Taylor’s formula. In the difference the terms with even powers of $\varepsilon$ cancel, those with odd powers double. Dividing by $2\varepsilon$ gives the result.
:::

For a parabola the third derivative is zero, and (@sviluppo-centrato) is exact at every distance. In general it is convenient to bring the two readings close together, but the numbers of a machine are rounded with a relative error $\nu$, and the difference of two almost equal values is increasingly affected by it. The overall error is of the order of $\varepsilon^2 |L'''|/6 + \nu |L|/\varepsilon$, smallest for $\varepsilon$ proportional to the cube root of $\nu$. With the usual numbers of sixteen decimal digits the best distance is around one hundred-thousandth, and the slope is obtained with about ten exact digits.

### Why one descends along the gradient

With many knobs the slopes form a vector $\nabla L$, and for a small displacement $\mathbf{d}$ the loss varies by $\nabla L \cdot \mathbf{d}$. Among all the displacements of fixed length the product is smallest when $\mathbf{d}$ has the direction opposite to $\nabla L$, since $\nabla L \cdot \mathbf{d} \ge -|\nabla L|\, |\mathbf{d}|$ with equality in that case alone ([Murphy I, § 8.2.1]({{fonte:murphy1}})). Measuring the gradient by differences requires two evaluations of the loss for every weight, and for a network with a million weights two million evaluations at every correction. The [backward calculation](../generazione/#errore) obtains it at the cost of a few, and the differences serve to check it.

# xor

### How many tables a line can produce

:::proposizione{#dimostrazione-tutte-rette} Impossibility for XOR
No choice of $a$, $b$ and $c$ makes the score $s(x, y) = ax + by + c$ non-negative at $(1, 0)$ and $(0, 1)$ and negative at $(0, 0)$ and $(1, 1)$.
:::

:::dimostrazione
We have $s(1, 0) + s(0, 1) = a + b + 2c = s(0, 0) + s(1, 1)$. The first sum ought to be non-negative, the second negative.
:::

The case of the four cards is the first of a sequence that can be computed in full. Consider $N$ cards described by $K$ numbers, arranged in general position, that is, in such a way that every group of $K$ is formed of independent vectors, and count the tables of answers that a neuron with $K$ weights can produce.

:::teorema{#schede-ricordare-retta} Tables that a neuron can produce
The number of tables that can be produced on $N$ points in general position with $K$ weights is

$$T(N, K) = 2 \sum_{k=0}^{K-1} \binom{N - 1}{k}.$$ {#conteggio-cover}
:::

:::dimostrazione
Every point $\mathbf{x}$ divides the space of the weights into two parts by the plane $\mathbf{w} \cdot \mathbf{x} = 0$, and the tables that can be produced correspond to the regions into which the $N$ planes divide the space. Add the $N$-th plane to the preceding ones. It cuts in two the regions that it crosses and leaves the others whole, and their number increases by the number of regions into which the other $N - 1$ planes divide the new one, which is a space of dimension $K - 1$. Hence

$$T(N, K) = T(N - 1, K) + T(N - 1, K - 1).$$

With $T(1, K) = 2$ and $T(N, 1) = 2$ the formula (@conteggio-cover) satisfies the same conditions, by the rule of Pascal’s triangle, and coincides with the solution.
:::

The argument is that of [MacKay (§ 40.3)]({{fonte:mackay}}). With two measurements and the constant we have $K = 3$, and (@conteggio-cover) becomes $2[1 + (N - 1) + (N - 1)(N - 2)/2]$.

<div class="sheet"><table><thead><tr><th scope="col">Cards</th><th scope="col">Tables obtainable</th><th scope="col">All tables</th><th scope="col">Share</th></tr></thead><tbody><tr><th scope="row">3</th><td>8</td><td>8</td><td>1</td></tr><tr><th scope="row">4</th><td>14</td><td>16</td><td>0.875</td></tr><tr><th scope="row">5</th><td>22</td><td>32</td><td>0.6875</td></tr><tr><th scope="row">6</th><td>32</td><td>64</td><td>0.5</td></tr></tbody></table></div>

:::proposizione{#capacita-neurone} Two cards per weight
We have $T(N, K) = 2^N$ for $N \le K$, and $T(2K, K) = 2^{2K}/2$.
:::

:::dimostrazione
For $N \le K$ the sum includes all the coefficients $\binom{N-1}{k}$ and is $2^{N-1}$. For $N = 2K$ it includes the first $K$ of the $2K$ coefficients $\binom{2K - 1}{k}$, which by symmetry are half of the total $2^{2K-1}$.
:::

A neuron remembers any table up to $K$ cards, and remembers half of them when the cards are $2K$. MacKay proves that for large $K$ the passage from almost all to almost none takes place in an ever narrower interval around that value, and derives from it a capacity of two bits per weight.

# strati

### What a layer adds

:::proposizione{#aggiungere-stadi-senza} Composition of affine transformations
If $\mathbf{h} = \mathbf{x} A + \mathbf{b}$ and $\mathbf{z} = \mathbf{h} B + \mathbf{d}$, we have $\mathbf{z} = \mathbf{x}(AB) + (\mathbf{b}B + \mathbf{d})$, which is again an affine transformation.
:::

:::dimostrazione
Substituting the first expression in the second we have $(\mathbf{x} A + \mathbf{b}) B + \mathbf{d}$. The product of tables is distributive with respect to addition and associative, and the terms that do not contain $\mathbf{x}$ are gathered into a single vector.
:::

To obtain something new one must interpose an operation that is not affine. With the ReLU, or with the threshold of the lamp, a single intermediate layer is enough to produce every table.

:::proposizione{#ogni-tabella} Every table with one hidden layer
For every function that associates zero or one with $K$ levers there exists a network with one hidden layer of threshold units that computes it, with one unit for each of the cards on which the function is one.
:::

:::dimostrazione
Let $\mathbf{a}$ be one of these cards. Give weight $+1$ to the levers raised in $\mathbf{a}$, weight $-1$ to the others, and set the threshold at the number of the raised levers. The weighted sum reaches the threshold only when the levers are exactly those of $\mathbf{a}$. The final unit lights if at least one of the intermediate units is lit, a rule that a sum with a threshold produces.
:::

The construction proves that the network exists ([Murphy I, § 13.2.1]({{fonte:murphy1}})) and reveals its price: the units may be as many as half of the cards, that is, a number that doubles with every lever added. It is a memory, and on a card never seen it has nothing sensible to say.

### The advantage of depth

With numerical inputs a network of ReLUs computes a function made of linear pieces, and the number of the pieces measures the complexity of what it can represent.

:::teorema{#vantaggio-profondita} Few wide layers and many narrow ones
A network with one input, one hidden layer of $n$ ReLUs and one output has at most $n + 1$ linear pieces. There exists a network with $L$ layers of two ReLUs each whose output has $2^L$ pieces between zero and one.
:::

:::dimostrazione
In the first case the output is a sum of $n$ terms, each of which changes slope at a single point, and $n$ points divide the line into $n + 1$ parts. For the second consider $g(x) = 2\,\ReLU(x) - 4\,\ReLU(x - 1/2)$, which rises from zero to one in the first half of the interval and returns to zero in the second. When it is applied again, each of the pieces runs through the whole interval from zero to one and is in its turn folded in two. After $L$ applications the pieces are $2^L$.
:::

To reproduce the second function with a single layer $2^L - 1$ units would be needed. With twenty layers, and forty units in all, the pieces are more than a million. The example is built on purpose, and shows what can be gained when the problem has a structure on several levels, in which every layer reuses what the preceding ones have computed ([Murphy I, § 13.2.5]({{fonte:murphy1}})). That training finds such solutions is a separate question, to which in our case the thousand random starts reply.

# softmax

### Odds and scores

The softmax transforms the scores $z_1, \ldots, z_V$ into probabilities $q_i = e^{z_i}/\sum_j e^{z_j}$. With only two entries it reduces to the sigmoid of the difference, $q_1 = \sigma(z_1 - z_2)$, and the results of the [fifth chapter](../apprendimento/#fiducia) are a particular case of it. The effect of a change is read more easily on the odds than on the probabilities.

:::proposizione{#raddoppiare-peso-raddoppiare} Effect of a score
If the score of entry $i$ increases by $\delta$ and the others stay fixed, the odds $q_i/(1 - q_i)$ are multiplied by $e^{\delta}$, and the ratios between the other probabilities do not change.
:::

:::dimostrazione
The odds are $e^{z_i}$ divided by the sum of the other exponentials, which does not depend on $z_i$. For two entries $j$ and $k$ different from $i$ the ratio $q_j/q_k = e^{z_j - z_k}$ does not contain $z_i$.
:::

Starting from three equiprobable entries the odds of “abbaia” are one half. If the score increases by $\ln 2$ they become one and the probability one half, with a cost of one bit; if it increases by one the odds become $e/2$, the probability 0.576 and the cost 0.796 bits. The second part of the proposition also points to a limit. If a synonym of “abbaia” is added to the vocabulary, it takes probability away from all the entries in the same proportion, while it would be reasonable for it to take it above all from “abbaia”; it is for the preceding layers to modify the scores so that this happens.

:::esempio{#manopole-dispacci} How many knobs for the dispatches
A trigram model with ten entries has a hundred contexts, and nine free probabilities for each. This makes 900 numbers, and only a small part of them is observed in the four dispatches. A network that reads two words with rows of two coordinates, combines them in three hidden units and gives a score to every entry has far fewer.

<div class="sheet"><table><thead><tr><th scope="col">Part</th><th scope="col">Calculation</th><th scope="col">Numbers</th></tr></thead><tbody><tr><th scope="row">Table of rows</th><td>$10 \cdot 2$</td><td>20</td></tr><tr><th scope="row">Hidden layer</th><td>$4 \cdot 3 + 3$</td><td>15</td></tr><tr><th scope="row">Scores</th><td>$3 \cdot 10 + 10$</td><td>40</td></tr><tr><th scope="row">Total</th><td>$20 + 15 + 40$</td><td>75</td></tr></tbody></table></div>

The saving has a price. Seventy-five numbers cannot describe an arbitrary choice of nine hundred.
:::

# ottimizzatore

### The noise of a sample

Let the loss be a mean over many examples, and let its gradient be estimated by that of a group of $B$ examples sampled independently with replacement. The estimate is correct on average, and its variance is inversely proportional to $B$. Doubling the group doubles the work and halves the variance, and the typical error is reduced only by a factor $\sqrt{2}$. It is therefore convenient to take many imprecise steps, as long as the noise does not become the dominant factor. The following proposition says when this happens.

:::proposizione{#regime-sgd} Descent with noise
Let $\frac{1}{2} h (w - w^{*})^2$ be minimised with steps $w \leftarrow w - \eta\,(h (w - w^{*}) + \xi)$, where $\xi$ is at every step an independent noise with zero mean and variance $s^2/B$. If $0 < \eta h < 2$, the mean value of $(w - w^{*})^2$ tends to

$$\frac{\eta\, s^2}{B\, h\, (2 - \eta h)}.$$ {#rumore-residuo}
:::

:::dimostrazione
Setting $e = w - w^{*}$, the step is $e \leftarrow (1 - \eta h) e - \eta \xi$. The noise is independent of $e$ and has zero mean, and the mean square $m$ follows the law $m \leftarrow (1 - \eta h)^2 m + \eta^2 s^2/B$. Since $|1 - \eta h| < 1$ the sequence converges to the point at which $m\,(1 - (1 - \eta h)^2) = \eta^2 s^2/B$, that is $m\, \eta h (2 - \eta h) = \eta^2 s^2 / B$.
:::

With a fixed rate the machine does not stop at the minimum and oscillates around it, with an amplitude that by (@rumore-residuo) is roughly proportional to the ratio $\eta/B$. From this come the two most common practices, reducing the rate in the course of training or enlarging the group. The rate must decrease enough to extinguish the noise, and slowly enough for the sum of the steps to remain unlimited and the minimum to be reachable from any starting point ([Murphy I, § 8.4.3]({{fonte:murphy1}})).

### A step for every weight

:::definizione{#correzione-adam} Adam
Let $g_t$ be the slope of a weight at step $t$. With $\beta_1$, $\beta_2$ smaller than one compute

$$m_t = \beta_1 m_{t-1} + (1 - \beta_1) g_t, \quad s_t = \beta_2 s_{t-1} + (1 - \beta_2) g_t^2,$$ {#medie-adam}

starting from zero, and move the weight by $-\eta\, \hat{m}_t / (\sqrt{\hat{s}_t} + \epsilon)$, where $\hat{m}_t = m_t/(1 - \beta_1^t)$ and $\hat{s}_t = s_t/(1 - \beta_2^t)$.
:::

The divisors correct the start from zero. If the slopes were all equal to $g$, the first of (@medie-adam) would give $m_t = (1 - \beta_1^t) g$, and the correction returns $g$ ([Murphy I, § 8.4.6.3]({{fonte:murphy1}})). Neglecting $\epsilon$, the displacement does not change if all the slopes of a weight are multiplied by a positive constant, because numerator and denominator are multiplied in the same way. At the first step it is exactly $\eta$, with the sign opposite to that of the slope. The method therefore adapts the length of the step to each weight, and the choice of $\eta$ is left to the programmer.

:::esempio{#numeri-tre-correzioni} The numbers of the three corrections
For an answer $y$, zero or one, the slope of the cost in bits is $(q - y)/\ln 2$. For the batch $y$ is replaced by the mean of the answers. The rate is 0.2.

<div class="sheet"><table><thead><tr><th scope="col">Correction</th><th scope="col">Slope</th><th scope="col">New weight</th><th scope="col">Mean cost</th></tr></thead><tbody><tr><th scope="row">First yes</th><td>−0.7213</td><td>0.1443</td><td>0.952</td></tr><tr><th scope="row">First no</th><td>0.7213</td><td>−0.1443</td><td>1.056</td></tr><tr><th scope="row">Batch</th><td>−0.3607</td><td>0.0721</td><td>0.975</td></tr><tr><th scope="row">Adam</th><td>−0.3607</td><td>0.2000</td><td>0.935</td></tr></tbody></table></div>

The minimum is reached when the probability announced is 3/4, with $w = \ln 3 \approx 1.099$. The cost is then 0.811 bits, the entropy of the answers, and no correction can go below it.
:::

# vettori

### What the rows learn

The skip-gram model assigns to every noun $n$ a row $\mathbf{v}_n$, to every verb $c$ a row $\mathbf{u}_c$, and sets $Q(c ∣ n) = e^{\mathbf{v}_n \cdot \mathbf{u}_c}/Z_n$ ([Murphy I, § 20.5.2.2]({{fonte:murphy1}})). For a noun that in the register is followed by the verbs with frequencies $P(c ∣ n)$, the derivative of the mean cost in natural units with respect to its row is

$$\frac{\partial \ell_n}{\partial \mathbf{v}_n} = \sum_c \left(Q(c ∣ n) - P(c ∣ n)\right) \mathbf{u}_c.$$ {#gradiente-skipgram}

The correction brings the row of the noun closer to those of the verbs that follow it more often than the model predicts, and moves it away from the others.

:::proposizione{#stessi-vicini} Nouns with the same neighbours
If two nouns have the same frequencies $P(c ∣ n)$, their rows have the same cost function. The minimum of each is reached at the same points, and two equal rows receive the same correction.
:::

:::dimostrazione
The cost of a noun is $-\sum_c P(c ∣ n) \ln Q(c ∣ n)$, which depends on the noun only through its row and the frequencies. If these coincide the two functions are identical, and identical are the derivatives (@gradiente-skipgram) at the same point.
:::

The cost of each noun is convex in its row, once those of the verbs are fixed, and the descent takes the two nouns towards the same set of minima. This is what happens to “cane” and “cucciolo”, which start from different points and end up close together, while “gatto”, with a different verb, moves away. The closeness between the rows expresses the similarity of the distributions of the contexts, and knows nothing of the meaning except what the contexts reveal of it.

### The table hidden in the products

If the coordinates were as many as the entries, the minimum of the cost would be reached with $Q(c ∣ n) = P(c ∣ n)$, that is

$$\mathbf{v}_n \cdot \mathbf{u}_c = \ln P(c ∣ n) + a_n,$$ {#fattorizzazione}

where $a_n$ is an arbitrary constant for every noun. The rows learnt therefore carry out a decomposition of the table of the logarithms of the probabilities into a product of two tables. With few coordinates (@fattorizzazione) can be satisfied only approximately, and the approximation is the source of the credit between words: the table of low rank cannot reproduce the irregularities of every row, and completes those that are poor in data with the shape of the others. The link with the singular value decomposition, and with the pointwise information between word and context, is discussed in [Murphy I (§ 20.5.5)]({{fonte:murphy1}}).

### What a coordinate means

:::definizione{#significa-coordinata} Local and distributed encoding
An encoding is local when every entry has a box of its own, distributed when every entry occupies all the coordinates and every coordinate serves all the entries.
:::

The distinction is found in [Floreano and Mattiussi (§ 3.5)]({{fonte:floreano}}). In the rows that are learnt it would be imprudent to read “animal” in the first coordinate and “barks” in the second. If the rows of the nouns and those of the verbs are rotated together the products stay the same, and with them all the predictions. The meaning lies in the relative positions, and these depend on the data and on the starting point.
