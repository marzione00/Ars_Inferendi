# ricordi

### Why the board comes to rest

The board has $I$ lamps, each with state $x_i = \pm 1$. The wires are symmetric, $w_{ij} = w_{ji}$, and no lamp is connected to itself, $w_{ii} = 0$. To consult lamp $i$ means to compute the signal $a_i = \sum_j w_{ij} x_j$ and to set $x_i$ equal to its sign, leaving it as it is if the signal is zero. Since every change alters the signals of all the others, one may fear that the board goes on changing for ever. Hopfield excluded this by associating with every state a number that the consultations can only decrease.

:::teorema{#energia-quadro} Convergence of the board
Let

$$E(\mathbf{x}) = -\frac{1}{2} \sum_{i,j} w_{ij} x_i x_j.$$ {#energia}

If the lamps are consulted one at a time, every change of state decreases $E$. If every lamp is consulted infinitely often, after a finite number of changes the board reaches a state that no consultation alters.
:::

:::dimostrazione
Let lamp $i$ alone change, from $x_i$ to $-x_i$. By the symmetry of the wires the terms of (@energia) that contain it amount together to $-x_i a_i$, and since $w_{ii} = 0$ the signal $a_i$ does not depend on $x_i$. The variation is therefore $2 x_i a_i$. The change takes place only if $x_i$ and $a_i$ have opposite signs, and in that case the variation is $-2|a_i| < 0$. There are $2^I$ states, the energy cannot return to a value already left, and the changes must come to an end. After the last change every lamp will be consulted again and none will change.
:::

A function that the dynamics decreases and that is bounded below is called a Lyapunov function ([MacKay, § 42.4]({{fonte:mackay}})). The states of rest are its local minima with respect to a change of one lamp, allowing ties, and the set of states from which one descends to a memory is its basin. A distorted copy recovers the original when it falls into the right basin.

The conclusion can fail if several lamps are consulted at once or if the wires are asymmetric. Two lamps joined by a positive wire, one lit and the other unlit, exchange their states if they are consulted at the same instant, and go on exchanging them. With different wires in the two directions, $w_{12} = 1$ and $w_{21} = -1$, the first tries to imitate the second and the second to contradict the first, and the board does not come to rest even when they are consulted one at a time.

### Signal and noise

With the rule of the wires a memory $\mathbf{x}^{(n)}$ must hold its own against the other $N - 1$. Place the board exactly in that state and compute the signal of a lamp, separating the contribution of the memory from that of the others,

$$a_i = (I - 1)\, x_i^{(n)} + \sum_{j \ne i} \sum_{m \ne n} x_i^{(m)} x_j^{(m)} x_j^{(n)}.$$ {#segnale-rumore}

The first term keeps the lamp in its place. If a fair coin was tossed independently for each lamp of each memory, the second is a sum of $(I - 1)(N - 1)$ terms equal to $\pm 1$, uncorrelated and with zero mean, and its variance is their number. For large $I$ and $N$ the sum is roughly Gaussian, and the lamp changes state when the noise exceeds the signal in the opposite direction. Neglecting one in comparison with $I$ and $N$, the probability is approximately

$$P(\text{unstable}) \approx \Phi\left(-\sqrt{\frac{I}{N}}\right),$$ {#lampada-instabile}

where $\Phi$ is the cumulative distribution of the standard Gaussian ([MacKay, § 42.7]({{fonte:mackay}})). In this approximation only the ratio between memories and lamps matters. With ten memories in one hundred lamps (@lampada-instabile) gives less than one in a thousand, with twenty about 1.3%.

:::proposizione{#capienza-severa} Capacity without errors
Let $I > 1$ and $0 < \varepsilon < 1$. For the random memories just described, the probability that even a single lamp of a single memory is unstable is at most $\varepsilon$ if

$$N \le \frac{I}{4 \ln I + 2 \ln (1/\varepsilon)}.$$ {#ricordi-esatti}
:::

:::dimostrazione
With a single memory there is no noise. Suppose then that $N > 1$. Fix memory $n$ and the state of lamp $i$ in all the other memories. Multiplied by $-x_i^{(n)}$, the noise is a sum $S$ of $M = (I - 1)(N - 1)$ independent, equally likely signs, one for each coin still to be tossed. The lamp changes if $S > I - 1$. Write $g(t) = (e^t + e^{-t})/2$. For $t > 0$ the mean of $e^{tS}$ is $g(t)^M \le e^{Mt^2/2}$, since $\ln g(t)$ is zero at the origin and has derivative $\tanh t \le t$. Hence $P(S > I - 1) \le e^{-t(I-1)+Mt^2/2}$. Taking $t = 1/(N - 1)$ gives $e^{-(I-1)/(2(N-1))} \le e^{-I/(2N)}$, since (@ricordi-esatti) gives $N < I$. Summing over the $NI$ pairs of lamp and memory gives at most $I^2 e^{-I/(2N)}$, which by the same hypothesis does not exceed $\varepsilon$.
:::

For a thousand lamps and $\varepsilon = 0.01$ one finds 27 memories. By accepting a few errors many more can be stored, but (@lampada-instabile) describes the first consultation only. The lamps that change disturb the others, and beyond a certain density the disturbance becomes an avalanche. For large $I$ the passage is sharp and takes place near $0.138\, I$. Just below that threshold a typical memory still has a state of rest nearby, with about 1.6% of the lamps different. Just above it this state is usually lost.

:::esempio{#bit-filo} How many bits per wire
A random memory contains $I$ bits. If the lamps err independently with probability 0.016 in either direction, the copy transmits $I\,(1 - H_2(0.016))$ of them. There are about $I^2/2$ wires, and at the threshold each is estimated to store

$$\frac{0.138\, I^2\, (1 - H_2(0.016))}{I^2/2} \approx 0.24 \text{ bits}.$$

The neuron that classifies reached [two bits per weight](../strati/#capacita-neurone). The rule of the wires merely adds up pairs, and does not correct the errors that derive from this. If the wires are chosen by a descent of the gradient, so that every lamp is predicted by the others, the capacity increases ([MacKay, § 42.8]({{fonte:mackay}})).
:::

# laboratorio

### The hidden state

:::definizione{#def-rnn} Recurrent network
A recurrent network reads a sequence $\mathbf{x}_1, \mathbf{x}_2, \ldots$ and updates a state $\mathbf{h}_t$ by the same rule at every step,

$$\mathbf{h}_t = \tanh(\mathbf{x}_t U + \mathbf{h}_{t-1} W + \mathbf{b}).$$ {#rnn}

The prediction at step $t$ is a softmax applied to an affine transformation of $\mathbf{h}_t$.
:::

In a window model the words that have left the window have no influence at all, whatever the number of the weights. In (@rnn) the state can depend on the whole sequence read, and the weights remain the same at any length. Compared with [hidden chains](../catena/#lettura) the state is a determinate function of the inputs, and can take a continuum of values ([Murphy I, § 15.2]({{fonte:murphy1}})). It remains to be seen for how long what has been read is kept in it.

In the case of a single unit and of zero inputs the rule reduces to $h_t = \tanh(w\, h_{t-1})$, and the behaviour changes when $w$ exceeds one.

:::proposizione{#punti-fermi} One or two memories
If $0 < w \le 1$, the state tends to zero from any starting value and $|h_t| \le w^t |h_0|$. For $w > 1$, zero remains a fixed point. From any nonzero initial value the sequence converges to the fixed point of the same sign, either $h^{*} > 0$ or its negative.
:::

:::dimostrazione
For $u > 0$ we have $0 < \tanh u < u$, hence $|h_t| \le w |h_{t-1}|$, and by iteration one obtains the first inequality. If $w = 1$ the sequence $|h_t|$ decreases strictly unless it starts at zero and its limit $\ell$ satisfies $\tanh \ell = \ell$, that is $\ell = 0$. Now let $w > 1$ and $h > 0$. The function $\tanh(w h) - h$ is concave, zero at zero, with initial derivative $w - 1 > 0$, and negative at $h = 1$. It therefore vanishes at a single positive point $h^{*}$, before which it is positive and after which it is negative. Since $\tanh(wh)$ is increasing, the sequence approaches $h^{*}$ without going past it and tends to it. For $h < 0$ all the signs are changed.
:::

With $w = 0.8$ the estimate gives 0.410 after four words, and the actual value is 0.288, because the tangent compresses more than the estimate supposes. With $w = 1.5$ one finds $h^{*} \approx 0.859$. The sign of the subject is in theory preserved in both cases. The difference shows itself when the state is disturbed.

### The state as a channel

Let $h_0 = S$, with the two signs equally likely, and let $h_t = \tanh(w h_{t-1} + \xi_t)$, where Gaussian noise $\xi_t$ of mean zero and variance $\sigma^2$ is drawn independently at each step. The subject $S$, the state $h_{t-1}$ and the next state $h_t$ form a Markov chain. The information that the state possesses about the subject can only decrease, $I(S; h_t) \le I(S; h_{t-1})$, since no processing gives back what has been lost ([Polyanskiy and Wu, theorem 3.7]({{fonte:polyanskiyWu}})). How rapidly it decreases depends on the weight. Replacing the hyperbolic tangent by its argument gives, after $t$ words, $w^t h_0$ plus a sum of noises of total variance $\sigma^2 \sum_{j=0}^{t-1} w^{2j}$. For $w \ne 1$ the signal-to-noise ratio is therefore

$$\rho_t = \frac{w^{2t} (1 - w^2)}{\sigma^2 (1 - w^{2t})}.$$ {#rapporto-segnale}

With $w = 1$ the ratio is $1/(t\sigma^2)$. With $0 < w < 1$ the ratio (@rapporto-segnale) is reduced at each word by a factor that tends to $w^2$. The upper bound on the information in the linear model, $\frac{1}{2} \log_2 (1 + \rho_t)$, also tends to zero. For $w = 0.8$ and $\sigma = 0.2$ the bound is 0.746 bits after four words and 0.167 after eight. With the hyperbolic tangent restored, the measured values are 0.502 and 0.054 bits. With $w > 1$ the state tends to return towards $h^{*}$ or $-h^{*}$, and small disturbances near these points die away. A strong disturbance or several in succession can still carry the state to the other side of zero.

:::esempio{#appunto-bit} From the state to the bits
The probability of the plural is the sigmoid of $3h$, and the cost of the right verb is $-\log_2 \sigma(3h)$.

<div class="sheet"><table><thead><tr><th scope="col">Words read</th><th scope="col">State</th><th scope="col">Probability</th><th scope="col">Bits</th></tr></thead><tbody><tr><th scope="row">0</th><td>1</td><td>0.953</td><td>0.070</td></tr><tr><th scope="row">1</th><td>0.664</td><td>0.880</td><td>0.184</td></tr><tr><th scope="row">2</th><td>0.486</td><td>0.811</td><td>0.302</td></tr><tr><th scope="row">4</th><td>0.288</td><td>0.704</td><td>0.507</td></tr><tr><th scope="row">12</th><td>0.046</td><td>0.535</td><td>0.904</td></tr></tbody></table></div>

The sign never changes, and whoever could read it without error would know the subject after a thousand words. The instrument that reads has however a finite precision.
:::

:::esempio{#cancellatura-vera} A true erasure
Round the state to the nearest integer after four words. The values 0.288 and $-0.288$ both become zero. With equiprobable subjects the uncertainty about the verb passes from zero to one bit, and no rule that reads the state alone can remedy it.
:::

# ritorno

### The gradient through time

To train the network one needs the derivative of the loss with respect to a weight that has been used at every word. Imagine the words laid out in a row, with a copy of the same stage for each, and assign to every copy a weight of its own $w_t$. The derivative with respect to the common weight is the sum of the derivatives with respect to the copies, and the [backward calculation](../generazione/#errore) supplies them all in a single backward reading ([Murphy I, § 15.2.5]({{fonte:murphy1}})).

:::proposizione{#peso-usato-molte} One weight used many times
Let $h_t = \tanh(w h_{t-1} + x_t)$ and let the loss $L$ depend on the final state $h_T$ alone. With $\delta_t = \partial L/\partial h_t$, one has

$$\delta_{t-1} = w (1 - h_t^2)\, \delta_t, \quad \frac{\partial L}{\partial w} = \sum_{t=1}^{T} \delta_t (1 - h_t^2)\, h_{t-1}.$$ {#ritorno-tempo}
:::

:::dimostrazione
The derivative of the hyperbolic tangent at the point where its value is $h_t$ is $1 - h_t^2$. The loss depends on $h_{t-1}$ only through $h_t$, and the first formula is the chain rule. If the weights $w_t$ of the various copies are treated as distinct variables, the derivative with respect to $w_t$ is $\delta_t (1 - h_t^2)\, h_{t-1}$, and when they are all set equal to $w$ the derivatives add up.
:::

The cost is proportional to $T$, and the states must be kept until the return. For very long sequences the path is interrupted after a fixed number of steps. The correction obtained then ignores by construction every more distant dependence.

### Attenuation and explosion

:::teorema{#attenuazione-esplosione-limite} Growth of the returning signal
In the network (@rnn) let $s$ be the greatest stretching produced by the matrix $W$, that is, the maximum of $|\mathbf{v} W|/|\mathbf{v}|$ over non-zero vectors. If the loss depends only on the final state, the signal that goes back $k$ steps satisfies

$$|\mathbf{\delta}_{t-k}| \le s^k\, |\mathbf{\delta}_t|.$$ {#limite-segnale}
:::

:::dimostrazione
At every step the signal is multiplied component by component by the numbers $1 - h_{t,i}^2$, lying between zero and one, and then by the transpose of $W$. The first operation does not lengthen the vector. The second lengthens it by at most $s$, because a matrix and its transpose have the same greatest stretching. After $k$ steps we have (@limite-segnale).
:::

If $s < 1$ the signal is attenuated at least exponentially. Explosion requires $s > 1$, which is a necessary condition and does not suffice, since the slopes of the tangent may compensate for it. A constant factor of 0.6 leaves 0.047 of the signal after six steps, one of 1.6 takes it to 16.777. In the network with one unit and $w = 0.8$ the product of the factors is 0.138 after four words and 0.020 after twelve.

Explosion is remedied by limiting the length of the gradient $\mathbf{g}$, which is replaced by

$$\mathbf{g}' = \min\left(1, \frac{c}{|\mathbf{g}|}\right) \mathbf{g}.$$

The step is shorter and the direction of descent is unchanged ([Murphy I, § 13.4.2]({{fonte:murphy1}})). An attenuated signal draws no advantage from it. The sum in (@ritorno-tempo) contains one term for every distance, and those of the distant words can be masked by those of the near ones. The network thus often learns short-range dependencies first, and sometimes these alone.

### A dilemma

One might think of choosing $w > 1$, which can protect the memory from noise. The following proposition shows that even then the returning signal grows weaker near the stable fixed point.

:::proposizione{#dilemma-memoria} Keeping and learning
In the network with one unit, $w > 1$ and zero inputs the factor of the returning signal at the positive fixed point $h^{*}$ is

$$w\,(1 - h^{*2}) < 1.$$ {#fattore-fermo}
:::

:::dimostrazione
The function $\tanh(wh)$ is strictly concave for $h > 0$, and its slope at $h^{*}$ is smaller than the mean slope between zero and $h^{*}$, which is $h^{*}/h^{*} = 1$. The slope at $h^{*}$ is the first member of (@fattore-fermo).
:::

With $w = 1.5$ the factor is 0.394, and after four words the signal is reduced to 0.024, less than with $w = 0.8$. The reason is general. A state resists disturbances when small variations of the past do not alter the present, and in that case the derivative of the present with respect to the past is small as well. An architecture is needed in which preservation does not depend on the compression of the deviations.

# lstm

### Memory as a sum

:::definizione{#def-lstm} LSTM cell
The three gates are vectors with components between zero and one,

$$\mathbf{f}_t &= \sigma(\mathbf{x}_t U_f + \mathbf{h}_{t-1} W_f + \mathbf{b}_f) \\ \mathbf{i}_t &= \sigma(\mathbf{x}_t U_i + \mathbf{h}_{t-1} W_i + \mathbf{b}_i) \\ \mathbf{o}_t &= \sigma(\mathbf{x}_t U_o + \mathbf{h}_{t-1} W_o + \mathbf{b}_o)$$

and the proposed content is $\mathbf{g}_t = \tanh(\mathbf{x}_t U_g + \mathbf{h}_{t-1} W_g + \mathbf{b}_g)$. The memory and the state are

$$\mathbf{c}_t = \mathbf{f}_t \odot \mathbf{c}_{t-1} + \mathbf{i}_t \odot \mathbf{g}_t, \quad \mathbf{h}_t = \mathbf{o}_t \odot \tanh(\mathbf{c}_t).$$ {#cella}
:::

The formulas are those of [Murphy I (§ 15.2.7.2)]({{fonte:murphy1}}). The sign $\odot$ denotes the product component by component. The memory is updated by a sum, while in the simple network the state passed each time through a matrix and a tangent.

:::proposizione{#memoria-svolta} The memory unrolled
For each component

$$c_T = \left(\prod_{t=1}^{T} f_t\right) c_0 + \sum_{s=1}^{T} \left(\prod_{t=s+1}^{T} f_t\right) i_s\, g_s,$$ {#cella-svolta}

and if the gates and proposals after step $s$ are held fixed, the derivative of $c_T$ with respect to $c_s$ is the product of the gates $f_t$ from $s + 1$ to $T$.
:::

:::dimostrazione
For $T = 1$ it is the definition. If it holds up to $T - 1$, on multiplying by $f_T$ and adding $i_T g_T$ one obtains the formula for $T$. The derivative is read off the coefficient of $c_s$ when the recurrence is started from $s$.
:::

Along the direct path the factor at each step is now the gate $f$, which the network can bring close to one without saturating the memory. This avoids the dilemma of (@fattore-fermo). In the limiting case $f = 1$ the memory is an adder. If nothing is written, every value is at rest and deviations are preserved unaltered in both directions of time. The price is that errors are preserved too, and the network must decide when to reset the memory. The gates and proposals depend in turn on the preceding states. The returning signal travels along those paths as well, and the contributions may reinforce or cancel one another. Equation (@cella-svolta) describes the direct contribution.

:::esempio{#quattro-parole-porte} Four words with the gates fixed
With $f = 0.95$ and nothing written, after four words $0.95^4 \approx 0.815$ of the memory remains. With the output gate at 0.9 the state is $0.9 \cdot \tanh(0.815) \approx 0.605$, the probability of the plural 0.860 and the cost 0.218 bits.
:::

### The gate at the start

Before training the weights are small and the gate is about $\sigma(b)$. With $b = 0$ it is therefore about half open. If it stays exactly half open for sixteen words, the contribution of the old memory and the direct contribution of the returning signal are both reduced by a factor of 65,536.

:::proposizione{#termine-porta} The constant term of a gate
With a constant gate $f = \sigma(b)$ and no new writing, retaining half the memory after $T$ steps requires $f = 2^{-1/T}$, that is

$$b = \ln \frac{f}{1 - f} = -\ln\left(2^{1/T} - 1\right) \approx \ln \frac{T}{\ln 2}.$$ {#termine-iniziale}
:::

:::dimostrazione
The first condition is $f^T = 1/2$. The inverse of the sigmoid is $\ln(f/(1 - f))$, and $(1 - f)/f = 2^{1/T} - 1$. For large $T$ we have $2^{1/T} - 1 \approx (\ln 2)/T$.
:::

For sixteen words (@termine-iniziale) requires $b \approx 3.12$, for thirty-two 3.82. The term grows only with the logarithm of the distance, and even an approximate choice lengthens the memory many times over. Murphy points out the same device, without which the performance is often much worse.

# gru

### A mean of past and proposal

:::definizione{#def-gru} GRU cell
With two gates $\mathbf{r}_t$ and $\mathbf{z}_t$, computed like those of the LSTM,

$$\tilde{\mathbf{h}}_t &= \tanh(\mathbf{x}_t U + (\mathbf{r}_t \odot \mathbf{h}_{t-1}) W + \mathbf{b}) \\ \mathbf{h}_t &= \mathbf{z}_t \odot \mathbf{h}_{t-1} + (1 - \mathbf{z}_t) \odot \tilde{\mathbf{h}}_t.$$ {#gru-formule}
:::

When $\mathbf{r}$ is close to one the proposal is that of the simple network, when it is close to zero the new word is read as if nothing preceded it ([Murphy I, § 15.2.7.1]({{fonte:murphy1}})). The second row of (@gru-formule) is a weighted mean, and this has a consequence that the LSTM does not possess.

:::proposizione{#media-stati} The state as a mean
If the components of $\mathbf{h}_0$ lie between $-1$ and $1$ so do those of every $\mathbf{h}_t$. Each component of $\mathbf{h}_T$ is a mean of the initial state and of the proposals $\tilde{h}_1, \ldots, \tilde{h}_T$, with weights $\prod_{t} z_t$ and $(1 - z_s) \prod_{t>s} z_t$ that are non-negative and have sum one.
:::

:::dimostrazione
The form of the weights follows from the recurrence as for the LSTM. Their sum $S_T$ satisfies $S_T = z_T S_{T-1} + (1 - z_T)$ with $S_0 = 1$, and is therefore always one. A mean of numbers lying between $-1$ and $1$ lies between the same extremes.
:::

In the LSTM the gates $f$ and $i$ are separate and the memory can exceed those bounds. In the ideal case $f = 1$ it can count steps simply by adding the same amount at each one. If $f$ never exceeds a value $r < 1$, however, the memory too is bounded, since $|c_t| \le r^t |c_0| + 1/(1-r)$. In the GRU writing a great deal and keeping a great deal in the same component exclude each other. Along the direct path the returning signal is multiplied at every step by $z$, just as it is multiplied by $f$ in the LSTM.

:::proposizione{#prezzo-porte} The price of the gates
With inputs of dimension $d$ and a state of dimension $m$, excluding the output layer, the simple network has $m(d + m + 1)$ weights, the GRU three times as many, the LSTM four.
:::

:::dimostrazione
Every gate and every proposal require a $d \times m$ table for the input, an $m \times m$ one for the state and $m$ constant terms. The simple network has one proposal only, the GRU one proposal and two gates, the LSTM one proposal and three gates.
:::

The networks of four units with two inputs, used in the experiment on distance, therefore have 28 weights in the simple case and 112 in the LSTM, besides the five of the answer.

# riassunto

### What a summary costs

A translator with two machines models the probability of a sentence $y$ given the sentence $x$ as

$$P(y ∣ x) = \prod_t P(y_t ∣ y_1, \ldots, y_{t-1}, \mathbf{h}),$$ {#traduzione}

where $\mathbf{h} = f(x)$ is the final state of the first ([Murphy I, § 15.2.3]({{fonte:murphy1}})). The smallest loss that can be reached with (@traduzione) depends on what $\mathbf{h}$ has kept, and can be computed without knowing the network.

:::teorema{#costo-riassunto} The cost of a summary
If $\mathbf{h}$ is a function of $x$, the minimum mean cost of $y$ in bits for someone who knows only $\mathbf{h}$ exceeds that for someone who knows $x$ by

$$H(Y ∣ \mathbf{h}) - H(Y ∣ X) = I(X; Y ∣ \mathbf{h}).$$ {#perdita-riassunto}

If $\mathbf{h}$ can take at most $2^B$ values, $H(Y ∣ \mathbf{h}) \ge H(Y) - B$.
:::

:::dimostrazione
Since $\mathbf{h}$ is determined by $x$ we have $H(Y ∣ X) = H(Y ∣ X, \mathbf{h})$, and the difference is by definition the conditional mutual information. For the second part, $H(Y) - H(Y ∣ \mathbf{h}) = I(Y; \mathbf{h}) \le H(\mathbf{h}) \le B$.
:::

If “cane nero” and “cane bianco” are equally likely, the summary that keeps the noun alone loses one bit, the uncertainty about the colour. A good summary need only make (@perdita-riassunto) zero, that is, contain as much of the first sentence as the second needs. For a translation this may be almost everything. The number of units and their precision fix $B$. If the information shared by the two sentences grows with their length until it exceeds $B$, the theorem imposes a loss of at least $I(X; Y) - B$ bits that no training can avoid.

During training the second machine receives the true preceding words, even when it would have chosen differently. This is precisely what we condition on in (@traduzione) ([Murphy I, § 15.2.4]({{fonte:murphy1}})). When it translates unaided, the preceding words are its own. One error may lead it to a sentence opening it has never seen in training and provoke others.

# attenzione

### Consulting all the states

:::definizione{#def-additiva} Additive attention
Let $\mathbf{h}_1, \ldots, \mathbf{h}_T$ be the states of the first machine and $\mathbf{q}$ that of the second. With two tables $U$, $W$ and a vector $\mathbf{v}$ that are learnt one computes

$$a_i = \tanh(\mathbf{q} U + \mathbf{h}_i W) \cdot \mathbf{v}, \quad \alpha_i = \frac{e^{a_i}}{\sum_j e^{a_j}}, \quad \mathbf{c} = \sum_i \alpha_i \mathbf{h}_i.$$ {#additiva}
:::

In the language of [Murphy I (§ 15.4.1)]({{fonte:murphy1}}) it is the soft consultation of a dictionary. A query is compared with the keys, and in place of the chosen entry a mean of them all is returned. The choice of a single entry would have no useful derivative, and the mean has a simple one.

:::proposizione{#derivata-attenzione} How an attention is corrected
With the states held fixed, the derivative of the mean with respect to the score $a_j$ is

$$\frac{\partial \mathbf{c}}{\partial a_j} = \alpha_j (\mathbf{h}_j - \mathbf{c}).$$ {#correzione-punteggio}
:::

:::dimostrazione
From the definition of the softmax $\partial \alpha_i/\partial a_j = \alpha_i (\delta_{ij} - \alpha_j)$, where $\delta_{ij}$ is one if $i = j$ and zero otherwise. Multiplying by $\mathbf{h}_i$ and adding up one obtains $\alpha_j \mathbf{h}_j - \alpha_j \sum_i \alpha_i \mathbf{h}_i$.
:::

Increasing a score moves the mean towards the corresponding state, in proportion to the distance that still separates it from that state. At a given distance the score of a state with almost zero weight hardly affects the mean, which explains why it helps to start with almost equal weights. The mean also gives the returning signal a direct path. The derivative of $\mathbf{c}$ with respect to $\mathbf{h}_i$ contains a direct term, the identity matrix multiplied by $\alpha_i$, with no product of factors along the sentence. [@attenuazione-esplosione-limite], which limited the signal of recurrent networks, does not apply to this path.

:::esempio{#tre-appunti-richiesta} Three states and a query
Let the query be zero, the states $+1$, $0$ and $-1$, and the three parameters $U$, $W$ and $v$ equal to one. The scores are the hyperbolic tangents, the exponentials 2.142, 1 and 0.467, the weights 0.593, 0.277 and 0.129. The mean is $0.593 - 0.129 \approx 0.464$. The probability of the plural is computed afterwards, and is $\sigma(3 \cdot 0.464) \approx 0.801$. The weight 0.593 says how much the first state counts in the mean, and must not be read as a probability of the answer.
:::

If state $k$ is removed while the other scores are held fixed, the remaining weights are all divided by $1 - \alpha_k$, and their ratios do not change. When the first is removed in the example the second passes to 0.682 and the third to 0.318.

The cost grows with the product of the lengths. To translate a sentence of $T$ words into one of $S$ one computes $T S$ scores, one for every pair, and the table of the weights shows from which words the machine has drawn for each. The bottleneck described by [@costo-riassunto] disappears, because what the second machine can read grows with the sentence. The states are however still computed one after another, and on machines that carry out many calculations together the wait is unavoidable. The form with the scalar product, and the interpretation of the weighted mean as an optimal answer, are examined in the [following chapter](../transformer/#variazionale).
