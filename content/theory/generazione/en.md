# lettura

### Why two units are enough

The solution with the weights 4, 2 and 1 does not depend on the length of six digits. It is worth proving in general, because the argument shows what an intermediate unit adds to a sum with a threshold.

:::proposizione{#simmetria-due-unita} Recognising symmetry
Let a strip $x_1, \ldots, x_{2m}$ of zeros and ones be read by two units that compute $s$ and $-s$, with

$$s = \sum_{k=1}^{m} 2^{m-k}\, (x_k - x_{2m+1-k}),$$ {#somma-specchio}

and that light up beyond the threshold 1/2. The strip is symmetric if and only if neither of the two is lit.
:::

:::dimostrazione
If the strip is symmetric all the terms are zero. Otherwise let $k$ be the first place at which the mirrored digits differ. Its term is $2^{m-k}$ in absolute value, while the following ones do not exceed together $2^{m-k-1} + \ldots + 1 = 2^{m-k} - 1$. The sum (@somma-specchio) is therefore at least one in absolute value, and one of the two units exceeds the threshold.
:::

A single sum with a threshold cannot succeed, not even with two digits. It would have to answer in the same way to 00 and 11, and in the opposite way to 01 and 10, and this is [impossible for any choice of the weights](../strati/#dimostrazione-tutte-rette). The two units transform the strip into two new digits, $s$ large and $-s$ large, on which a sum with a threshold is sufficient. The intermediate stage recodes the inputs until the problem becomes separable, and its weights must be searched for, since no example says what it ought to answer ([Floreano and Mattiussi, § 3.8]({{fonte:floreano}})).

# avanti

### The general form

:::definizione{#def-rete-strati} Layered network
A network with one hidden layer transforms the input $\mathbf{x}$ into

$$\mathbf{h} = \varphi(\mathbf{x} W + \mathbf{b}), \quad \mathbf{z} = \mathbf{h} V + \mathbf{c},$$ {#rete-due-strati}

where $\varphi$ acts on each component. The matrices $W$, $V$ are the weights, the vectors $\mathbf{b}$, $\mathbf{c}$ the constant terms. The components of $\mathbf{h}$ are called hidden units.
:::

This is the form of [§ 44.1 of MacKay]({{fonte:mackay}}), who describes it as a non-linear function of the inputs governed by the weights. The apparatus of the lighthouse is its smallest case, with one input, one hidden unit and zero constant terms. The function $\varphi$ is the sigmoid, of which two properties will be used.

:::proposizione{#sigmoide-due} Two properties of the sigmoid
For $\sigma(a) = 1/(1 + e^{-a})$ one has

$$\sigma(-a) = 1 - \sigma(a), \quad \sigma'(a) = \sigma(a)\,(1 - \sigma(a)).$$ {#sigmoide-formule}
:::

:::dimostrazione
Multiplying numerator and denominator of $1/(1 + e^{a})$ by $e^{-a}$ one obtains $e^{-a}/(1 + e^{-a}) = 1 - \sigma(a)$. On differentiating, $\sigma'(a) = e^{-a}/(1 + e^{-a})^2$, which is the product of the two factors just found.
:::

The derivative is thus computed from the value already produced, without evaluating other exponentials. It is greatest, 1/4, when the unit is uncertain, and tends to zero when the answer approaches one of the two extremes. For the same incoming signal, a sigmoid near either extreme lets very little through.

# errore

### The backward calculation

A network, however large, reduces to a sequence of elementary operations. Let $u_1, \ldots, u_n$ be the quantities that are computed one after another, from the inputs and the weights to the loss $L = u_n$. Each depends directly on some of the preceding ones, and we shall write $i \to j$ when $u_i$ appears in the operation that produces $u_j$.

:::teorema{#calcolo-ritroso} Backpropagation
The derivatives $\bar{u}_i = \partial L/\partial u_i$ are all obtained, in reverse order, by setting $\bar{u}_n = 1$ and

$$\bar{u}_i = \sum_{j\,:\, i \to j} \bar{u}_j\, \frac{\partial u_j}{\partial u_i}.$$ {#ritorno-somma}

The procedure performs one multiplication and one addition for each link $i \to j$.
:::

:::dimostrazione
Alter $u_i$ while leaving unchanged the quantities that precede it. The loss is affected only through the $u_j$ that use it directly, and these are computed later. If $L$ is considered as a function of the $u_j$ with $i \to j$, the chain rule in several variables is (@ritorno-somma). When one arrives at $i$ all the $\bar{u}_j$ required are already known, because $j > i$, and every link is travelled once.
:::

The forward calculation travels along the same links. The cost of the return is therefore comparable with that of a single evaluation of the loss, and does not increase with the number of the weights except in so far as the network itself increases. The intermediate values must however be kept, since the local derivatives depend on them. The sum in (@ritorno-somma) explains what happens when one unit feeds several, or when the same weight is [used more than once](../memoria/#peso-usato-molte): the returning signals add up.

Applied to (@rete-due-strati), the theorem gives rules that are read layer by layer. Let $\mathbf{\delta}$ be the derivative of the loss with respect to the weighted sum of a layer, $\mathbf{a} = \mathbf{x} W + \mathbf{b}$. Then

$$\frac{\partial L}{\partial W_{ij}} = x_i\, \delta_j, \quad \frac{\partial L}{\partial b_j} = \delta_j, \quad \frac{\partial L}{\partial x_i} = \sum_j W_{ij}\, \delta_j.$$ {#regole-strato}

The derivative of the loss with respect to a weight is the product of what it received going forward and of the signal that comes back to it. If $\mathbf{h} = \varphi(\mathbf{a})$, the signal is further multiplied, component by component, by $\varphi'(a_j)$. With these three rules Floreano and Mattiussi state the whole algorithm (§ 3.8.1), and [Murphy I (§ 13.3.3)]({{fonte:murphy1}}) derives from them the versions for the most common layers.

:::esempio{#conto-ritroso} The calculation of the hazy morning
The derivative of the loss with respect to the second product is the difference between announcement and outcome divided by $\ln 2$,

$$\delta = \frac{q - 1}{\ln 2} \approx -0.961.$$

The rules (@regole-strato) give for the second weight $\delta h \approx -0.6629$. To reach the first one passes through the second weight, the intermediate sigmoid and the reading, $\delta v h (1 - h) x \approx 0.1644$. The signal $\delta$ serves both and is computed only once.
:::

### Forward or backward

The same product of derivatives can be carried out in two directions. Let there be a composite function $f = f_K \circ \ldots \circ f_1$ with $n$ inputs and $m$ outputs, and let $J_1, \ldots, J_K$ be the matrices of the derivatives of the single stages. The overall derivative is the product $J_K \cdots J_1$, and the result does not depend on how the factors are grouped, provided their order is preserved. The cost does ([Murphy I, § 13.3.1]({{fonte:murphy1}})).

:::proposizione{#due-versi} Cost in the two directions
Proceeding from the inputs towards the outputs one performs $n$ times the products of a matrix by a vector along the chain. Proceeding from the outputs towards the inputs one performs them $m$ times.
:::

:::dimostrazione
In the first direction one computes $J_1 \mathbf{e}_j$ for each of the $n$ vectors that are one on one input and zero on the others, and multiplies the result successively by $J_2, \ldots, J_K$. This gives column $j$. In the second one starts from the $m$ analogous rows on the left of $J_K$, and obtains one row each time.
:::

For a loss $m = 1$, while $n$ is the number of weights. A single backward pass takes the place of $n$ forward passes. When the outputs are many and the inputs few, the opposite direction is preferable.

:::esempio{#due-letture-peso} Two readings for every weight
The derivative can also be measured. With $v$ equal to $-0.99$ and to $-1.01$ the loss is 1.575291 and 1.588549 bits. Dividing the difference by 0.02 gives the estimate $-0.6629$. The network of the symmetric strips has seventeen weights, counting the constant terms, and would require thirty-four readings for every strip. With backpropagation one forward pass and one backward pass suffice.
:::

# laboratorio

### What a slope promises

The gradient describes the loss in the immediate neighbourhood of the point at which it was computed. If all the weights are moved by $-\eta$ times their respective slopes, the variation predicted to first order is

$$\Delta L \approx -\eta \left(\frac{\partial L}{\partial w}\right)^2 - \eta \left(\frac{\partial L}{\partial v}\right)^2.$$ {#previsione-lineare}

For the hazy morning, with $\eta = 0.8$, the formula (@previsione-lineare) promises to pass from 1.582 to 1.209 bits. The loss measured after the correction is 1.244. The difference comes from the higher-order terms, beginning with the squares of the displacements and their product. With a rate ten times smaller the prediction would be much closer, and the path longer. The conditions under which every step really reduces the loss are discussed in the [fifth chapter](../apprendimento/#discesa-garantita).

The slope of the first weight contains the factor $v$. As long as $v$ is negative the first weight decreases, and when $v$ changes sign the same formula makes it grow. In a network the direction of the correction of a weight depends on all those that follow it, and this mutual dependence distinguishes the training of several stages from that of one alone.

# buio

### What the constant term is for

:::proposizione{#senza-costante} Announcements on one side only
If $h > 0$ for every input, the announcement $q = \sigma(v h)$ is greater than 1/2 for all the inputs when $v > 0$, smaller for all when $v < 0$.
:::

:::dimostrazione
The sigmoid exceeds 1/2 only for positive arguments, and $v h$ has the sign of $v$.
:::

The sigmoid cannot produce a zero or negative intermediate value, and the proposition applies to any position of the two knobs. With the constant term and $v \ne 0$ the threshold moves to $h = -c/v$, which may fall between the values taken by $h$ in the two conditions.

### Different networks and equal announcements

:::proposizione{#due-apparecchi-indistinguibili} Indistinguishable apparatuses
For every input $x$

$$v\, \sigma(w x) + c = -v\, \sigma(-w x) + (c + v).$$ {#rovesciamento}

A network with $m$ hidden units of this kind therefore has at least $2^m\, m!$ different settings that give the same announcements, provided the exchanges and reversals give distinct settings.
:::

:::dimostrazione
The identity (@rovesciamento) is obtained by substituting $\sigma(wx) = 1 - \sigma(-wx)$, which is the first of (@sigmoide-formule). The reversal may be carried out or not for each of the $m$ units, in $2^m$ ways. Moreover the units can be arranged in $m!$ orders, by exchanging together the weights that enter and those that leave.
:::

The apparatus of the lamp, with weights $-4.40$ and $-13.74$ and constant term 2.79, is equivalent to the one with weights 4.40 and 13.74 and constant term $-10.95$, whose middle stage responds to light. The data do not allow one to be preferred to the other, and the meaning attributed to a unit must be read together with the weights that follow it. For the network of the symmetric strips, with two units distinct even up to sign, the equivalent settings are at least eight.

The equivalence has a consequence for the shape of the loss. If this were a convex function of the weights, the point halfway between two equally good settings would be at least as good. With the weights just given, counting the morning with light 0.8 and the night with light 0.1 equally, both settings cost 0.115 bits on average. Halfway between them both weights are zero and the constant term is $-4.08$. Whatever the light, the prediction is $\sigma(-4.08)$ and the mean cost rises to 2.967 bits. The loss of the lamp is therefore non-convex.

# gemelli

### Equality is preserved

:::teorema{#unita-gemelle} Twin units
Let two units of the same layer have the same function, the same constant term and the same incoming and outgoing weights. If they are treated alike in each calculation, gradient descent keeps them equal at every step.
:::

:::dimostrazione
The two units receive the same inputs and compute the same sum $a$ and the same value $h$. By (@ritorno-somma) the returning signal of a unit is the sum of the signals of the following layer multiplied by its outgoing weights, which are equal by hypothesis. From (@regole-strato) it follows that the derivatives with respect to the incoming weights coincide, and so do those with respect to the outgoing weights, which contain the same $h$. The weights remain equal after the step, and the reasoning is repeated.
:::

Under these conditions, if all units in each hidden layer start alike, they will always do the work of a single unit. If all the weights are zero, by the third of (@regole-strato) no signal reaches the intermediate layers at the first step. Drawing the weights at random breaks the tie. It remains to decide their scale.

:::proposizione{#scala-iniziale} The initial size
Let $a = \sum_{j=1}^{n} w_j x_j$ with independent weights, of zero mean and variance $s^2$, independent of the inputs. Then $a$ has zero mean and $\mathbb{E}[a^2] = s^2 \sum_j \mathbb{E}[x_j^2]$. If the inputs have mean square $g^2$, the mean square is preserved when $s^2 = 1/n$.
:::

:::dimostrazione
When the square is expanded, the terms with different weights have zero mean. There remains $\sum_j \mathbb{E}[w_j^2]\, \mathbb{E}[x_j^2] = n s^2 g^2$.
:::

A larger variance amplifies the mean square of the sum, a smaller one attenuates it. The function applied to the sum also changes the scale. The same calculation for the returning signal requires $s^2 = 1/n'$, where $n'$ is the number of units in the following layer, and in practice an intermediate value is adopted ([Murphy I, § 13.4.5]({{fonte:murphy1}})).

# ritmo

### Composing by drawing

:::definizione{#def-catena-uno} Markov chain
A sequence of symbols is a first-order Markov chain if the probability of each, given all the preceding ones, depends only on the last. The transition probabilities $A_{ij} = P(x_{t+1} = j ∣ x_t = i)$ form a table whose rows have sum one.
:::

The two notebooks of Nereide-7 are the two rows of the table ([Murphy II, § 2.6]({{fonte:murphy2}})). The wheel derives a symbol from them by dividing the turn into parts as long as the probabilities. A number uniform between zero and one falls in the part of length $p_j$ with probability $p_j$, and the strip composed therefore has the probabilities required.

What is the probability of finding a zero far from the start of the strip, and how much does the choice of the first symbol matter?

:::teorema{#frequenze-lunghe} Frequencies in the long run
Let $a$ be the probability of passing from 0 to 1 and $b$ that of passing from 1 to 0, with $0 < a + b < 2$. The probability $\pi_t$ that the symbol in place $t$ is 0 satisfies

$$\pi_t - \pi^{*} = (1 - a - b)^t\, (\pi_0 - \pi^{*}), \quad \pi^{*} = \frac{b}{a + b}.$$ {#rilassamento}
:::

:::dimostrazione
The next symbol is 0 if the present one is 0 and does not change, or is 1 and changes, hence $\pi_{t+1} = (1 - a)\pi_t + b(1 - \pi_t) = b + (1 - a - b)\pi_t$. The value $\pi^{*}$ satisfies $\pi^{*} = b + (1 - a - b)\pi^{*}$. On subtracting the two equalities the deviation is multiplied at every step by $1 - a - b$, which is smaller than one in absolute value.
:::

For Nereide-7 we have $a = 7/8$ and $b = 6/7$, whence $\pi^{*} \approx 0.495$. The factor is $-0.732$, and the negative sign expresses the alternation: after a zero the probability of another zero is smaller than the final value, after two steps greater, and the oscillations die out. The hypotheses exclude two cases. If $a = b = 0$ the chain keeps the first symbol for ever. If $a = b = 1$ it alternates without end, and the probability in place $t$ goes on depending on the start. For a finite chain, mutual reachability of all states and aperiodicity suffice for convergence to the same distribution from every initial state ([Murphy II, § 2.6.4]({{fonte:murphy2}})).

### How much chance is needed

In the [game of questions](../informazione/#domande-decisione) the answer was already in the drawer and we had to find it. Here the drawer is empty. Each toss of a fair coin takes us down one branch of the tree until we reach a leaf that tells us which symbol to write. Each symbol must occur with its assigned probability. How many tosses will that cost us on average?

:::proposizione{#lanci-minimi} Tosses required
A procedure that derives a symbol $X$ from tosses of a fair coin, stopping when the tosses already seen determine it, uses on average at least $H(X)$ of them.
:::

:::dimostrazione
The sequences of tosses on which the procedure stops are the leaves of a binary tree, and the one that requires $\ell$ tosses has probability $2^{-\ell}$. The entropy of the leaf reached is $\sum 2^{-\ell}\, \ell$, that is, the mean number of tosses. The symbol is a function of the leaf, and its entropy cannot be greater.
:::

:::esempio{#compressore-letto-contrario} The compressor read backwards
The [interval code](../compressione/#intervallo) transforms a strip into almost equiprobable digits. Its decoder, fed with tosses of a coin, returns strips with the probabilities foreseen by the notebooks, and uses almost the smallest possible number of tosses ([MacKay, § 6.3]({{fonte:mackay}})). The entropies of the two rows are 0.544 and 0.592 bits, their mean with the weights of (@rilassamento) is 0.568, and for a thousand digits about 568 tosses are needed on average, plus a small supplement. The wheel requires many more, because every number drawn carries more digits than the choice makes use of. MacKay examines an extreme case, a thousand draws between two outcomes with probabilities 0.99 and 0.01: 32,000 bits with numbers of thirty-two binary digits, about 81 with the decoder.
:::

# contesto

### From the chain rule to the models

The [chain rule](../informazione/#regola-catena) allows every distribution to be described by predicting one symbol at a time, and contains no hypothesis. The hypothesis enters when one establishes what the prediction may read. A Markov model of order $k$ confines itself to the last $k$ symbols ([Murphy II, § 2.6.1.3]({{fonte:murphy2}})). The cost of the renunciation is measured in bits.

:::teorema{#prezzo-memoria-corta} The price of a short memory
Let $C$ be the sequence of the last $k$ symbols and $R$ that of the preceding ones. The smallest mean cost of a model that reads only $C$ exceeds that of a model that reads everything by

$$H(X ∣ C) - H(X ∣ C, R) = I(X; R ∣ C) \ge 0.$$ {#prezzo-ordine}
:::

:::dimostrazione
For a fixed context $c$ the mean cost of a prediction $q$ is the entropy of $P(\cdot ∣ c)$ plus a non-negative divergence, which is zero when $q$ coincides with $P(\cdot ∣ c)$. The mean minimum is therefore $H(X ∣ C)$, and with the complete context $H(X ∣ C, R)$. The difference is by definition the conditional mutual information, which is not negative.
:::

Among the twenty digits of the two strips, 0 is followed by four zeros and six ones, 1 by five of each. With two digits of memory the counts of zeros and ones are (4, 1) after 00, (5, 1) after 01, (0, 5) after 10 and (0, 4) after 11. Weighting each row’s entropy by its frequency gives 0.985 bits with one digit of memory and 0.375 with two. The difference, 0.610 bits, is how much the last digit but one says about the next when the last is already known. The number of notebooks, however, is $2^k$, and doubles with every digit. A layered network that reads $k$ digits with two hidden units has $2k + 5$ weights, 25 for $k = 10$, against 1,024 notebooks. Its prediction is a smooth function of the digits, and contexts never seen receive an answer derived from similar ones. To the cost of (@prezzo-ordine) there is then added that of the tables which the network is unable to represent.

### More than two symbols

:::proposizione{#piu-due-simboli} The error signal of a softmax
Let $q_i = e^{z_i}/\sum_j e^{z_j}$ and the loss $L = -\log_2 q_c$, where $c$ is the symbol observed. Then

$$\frac{\partial L}{\partial z_i} = \frac{q_i - y_i}{\ln 2},$$ {#errore-softmax}

where $y_c = 1$ and the other $y_i$ are zero.
:::

:::dimostrazione
We have $L \ln 2 = \ln \sum_j e^{z_j} - z_c$. The derivative of the first term with respect to $z_i$ is $e^{z_i}/\sum_j e^{z_j} = q_i$, that of the second is $-y_i$.
:::

The form is the same as in the case of two symbols, [Murphy I (§ 13.3.3.1)]({{fonte:murphy1}}) derives it in the same way, and the signals of all the symbols have sum zero. The formula (@errore-softmax) is the point from which the return starts in every network that predicts symbols, including those of the following chapters. In the derivative with respect to the score, softmax introduces no further factor. If the symbol observed was thought almost impossible, the magnitude of this derivative approaches its upper bound, $1/\ln 2$.
