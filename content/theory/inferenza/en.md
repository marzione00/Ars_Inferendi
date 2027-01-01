# lettura

### Bayes’s proof

The table allows the problem to be solved without computing integrals. The first ball W is thrown, then $n$ further balls, and one counts how many come to rest before the line drawn through W.

:::teorema{#tavolo-bayes} The count is uniform
If the line is uniformly distributed, the number of balls that come to rest before it takes the values $0, 1, \ldots, n$ with the same probability, $1/(n + 1)$.
:::

:::dimostrazione
The positions of the $n + 1$ balls, W included, are drawn in the same way and independently. All their orderings are equally probable, and W has the same probability of occupying each of the places from first to last. The number of balls that precede it is its place minus one.
:::

The argument already contains the rule for predicting the next throw.

:::teorema{#regola-successione} Rule of succession
If $k$ of the $n$ balls came to rest before the line, the probability that the next one will do so is

$$\frac{k + 1}{n + 2}.$$ {#successione}
:::

:::dimostrazione
If the positions of the $n+1$ balls were known, the longer intervals would be more likely to receive the newcomer. But we know only the order of the balls. The throws are independent and uniform, so every ordering of the $n+2$ balls is equally probable. For each ordering of the first $n+1$ there are $n+2$ equally likely places in which to insert the last. Of these, $k+1$ precede W.
:::

With two balls before the line and one after it, (@successione) gives 3/5. The formula was found by Laplace, who reached it by integration. The derivation shows how much it depends on the way in which the line was drawn. For a relay nobody has thrown a ball, and the initial uniformity is an assumption about what is not known ([MacKay, § 3.2]({{fonte:mackay}})).

# condizione

### Conditional probability

:::definizione{#def-condizionata} Conditional probability
Write $A \cap R$ for the event that both $A$ and $R$ occur. If $P(R) > 0$, the probability of $A$ given that $R$ has occurred is

$$P(A ∣ R) = \frac{P(A \cap R)}{P(R)}.$$ {#condizionata}

Two facts are independent when $P(A \cap R) = P(A)\, P(R)$, that is when news of the one leaves the probability of the other unchanged.
:::

With $R$ held fixed, the numbers $P(\cdot ∣ R)$ form a probability distribution in their own right. They are not negative, and summed over alternatives that exclude one another and exhaust the cases they give one. Conditioning means excluding the cases incompatible with the news and enlarging the remaining ones in the same proportion, until the total is one again.

:::proposizione{#scambio-condizioni} Exchanging the conditions
We have $P(A ∣ R) = P(R ∣ A)$ if and only if $P(A) = P(R)$, provided $P(A \cap R) > 0$.
:::

:::dimostrazione
By (@condizionata) the two numbers have the same numerator, $P(A \cap R) > 0$, and the denominators $P(R)$ and $P(A)$.
:::

In the bench record the two fractions are 8/80 and 8/14. The first says how often the instrument errs in dry conditions, the second how often a signal is due to an error. To confuse them is to suppose that the signals are as many as the dry trials. The mistake is common in trials and in diagnoses, where the first fraction is known from the laboratory and the second is the one that matters.

# regola

### Bayes’s rule

:::teorema{#molte-ipotesi-divisore} Many hypotheses and one divisor
Let $h$ be the hypotheses of a finite list, which exclude one another and exhaust the possibilities, and $y$ a datum with $P(y) > 0$. Then

$$P(h ∣ y) = \frac{P(h)\, P(y ∣ h)}{\sum_g P(g)\, P(y ∣ g)}.$$ {#bayes}
:::

:::dimostrazione
By the definition of conditional probability $P(h)\, P(y ∣ h)$ and $P(y)\, P(h ∣ y)$ are both the probability that $h$ and $y$ occur together. Dividing by $P(y)$ leaves $P(h ∣ y)$ on its own. To find the divisor we need only sum the joint probabilities $P(g)\,P(y ∣ g)$ over all the hypotheses $g$, which are mutually exclusive and exhaust the possibilities.
:::

The calculation is carried out by preparing a weight $w(h) = P(h)\, P(y ∣ h)$ for each hypothesis and dividing by their sum. Factors common to all the weights may be neglected. If the sum is zero the model has declared impossible what has happened, and the model or the transcription of the measurement must be examined again.

:::proposizione{#aggiornamenti-successivi} Successive updates
For two observations $y_1$ and $y_2$ with positive joint probability, the same final distribution is obtained by using them together, or by using the first and then, with the new initial probabilities, the second with the likelihood $P(y_2 ∣ h, y_1)$. The order is immaterial. A hypothesis with zero initial probability keeps it whatever happens.
:::

:::dimostrazione
In both cases the weight of $h$ is proportional to $P(h)\, P(y_1 ∣ h)\, P(y_2 ∣ h, y_1)$, which is the probability of $h$, $y_1$ and $y_2$ together and does not depend on the order. A product with a zero factor is zero.
:::

It is therefore wise to be cautious in ruling out a hypothesis. An initial zero is a ban that no evidence can revoke, whereas a small probability is a judgement that the evidence can overturn.

# laboratorio

### The weight of the climate

For two hypotheses it is convenient to write the rule with ratios. Dividing (@bayes) for $A$ by the same formula for $B$,

$$\frac{P(A ∣ y)}{P(B ∣ y)} = \frac{P(A)}{P(B)} \cdot \frac{P(y ∣ A)}{P(y ∣ B)}.$$ {#rapporti-bayes}

The first factor depends on the place, the second on the instrument. The same relay, with the same signal, supports opposite conclusions in two cities with different climates, and whoever carries a conclusion from one place to another must recalculate the first factor.

:::esempio{#proporzione-pareggio} The break-even proportion
Let $a$ be the share of dry trials. The weights after the signal are equal when $a \cdot \frac{1}{10} = (1 - a) \cdot \frac{3}{10}$, whence $a = 3/4$. Over two hundred trials, one hundred and fifty dry and fifty with rain, each group would give fifteen signals on average.
:::

:::proposizione{#frequenza-rara} A rare phenomenon
A phenomenon occurs with frequency $0 < f < 1$. An instrument reports it with probability $s > 0$ when it is present and with probability $e$ when it is absent. A report is more often true than false if and only if $f/(1-f) > e/s$.
:::

:::dimostrazione
True reports have frequency $fs$ and false ones $(1-f)e$. Dividing both sides of $fs > (1-f)e$ by $(1-f)s$ gives the stated condition.
:::

On the bench at Vesper-3, with $s = 0.3$ and $e = 0.1$, the reports would be evenly divided if the technician wetted the relay once in four trials. He wetted it once in five. On Helion-9 the share of true reports falls to 2.94%.

# bit

### Evidence adds up

:::definizione{#def-peso} Weight of evidence
The weight of the datum $y$ in favour of $B$ against $A$ is $W(y) = \log_2 \left(P(y ∣ B)/P(y ∣ A)\right)$, expressed in bits.
:::

Interchange $A$ and $B$ in (@rapporti-bayes) and take logarithms. The final advantage of $B$ in bits is its initial advantage plus the weight of the evidence. If the data are independent under each hypothesis the weights add up. The measure was introduced by Turing at Bletchley Park ([MacKay, §§ 18.3–18.4]({{fonte:mackay}})).

:::teorema{#prova-attesa} What to expect from a trial
If the true hypothesis is $B$, the mean weight of a trial in its favour is the divergence between the two distributions of the data, $D(P_B \,\|\, P_A)$, which is never negative. The probability that the data favour the false hypothesis by a factor of at least $c > 1$ does not exceed $1/c$.
:::

:::dimostrazione
The mean of $W(y)$ under $B$ is $\sum_y P(y ∣ B) \log_2 \left(P(y ∣ B)/P(y ∣ A)\right)$, which is the divergence. For the second part, the mean under $B$ of the factor $P(y ∣ A)/P(y ∣ B)$ is the sum of $P(y ∣ A)$ over the data possible under $B$, which does not exceed one. A non-negative quantity whose mean is at most one reaches or exceeds $c$ with probability at most $1/c$.
:::

The bound can be generous. In the rain a silent relay favours dry weather by a factor of $9/7$, while a signal favours rain. In a single trial the chance of favouring dry weather by a factor of ten is therefore zero, though the bound allows one tenth.

:::esempio{#stessa-misura-bletchley} The same measure at Bletchley Park
Turing and his colleagues added up the weights on a scale in base ten, whose unit was the deciban. A signal of the relay is worth $10 \log_{10} 3 \approx 4.77$ decibans, that is $\log_2 3 \approx 1.585$ bits. Silence, which divides 9/10 by 7/10, weighs 0.363 bits in favour of dry weather, a little more than one deciban. The possible settings of Enigma were about eight million million. To single out one of them starting from equal probabilities took 129 decibans, almost 43 bits.
:::

:::proposizione{#guadagno-medio-risparmio} Mean gain as a saving in description length
The mutual information between the state $X$ and the reading $Y$ is the mean, over the readings, of the divergence between the final and the initial distribution of the state,

$$I(X; Y) = \sum_y P(y)\, G(y), \quad G(y) = \sum_x P(x ∣ y) \log_2 \frac{P(x ∣ y)}{P(x)}.$$ {#guadagno-lettura}
:::

:::dimostrazione
Multiplying by $P(y)$ and summing one finds $\sum_{x,y} P(x, y) \log_2 \left(P(x ∣ y)/P(x)\right)$, that is $H(X) - H(X ∣ Y)$.
:::

Formula (@guadagno-lettura) has a meaning in terms of codes. If sender and recipient both know $y$, whoever has to describe $x$ may go on paying $-\log_2 P(x)$ bits or adopt the updated cost. $G(y)$ is the mean saving, assessed on the cases that gave that reading, and it is never negative. For the signal it is 0.1938 bits, for silence 0.0066, and with the weights 0.14 and 0.86 one recovers 0.0328 bits. The difference between the initial entropy and the entropy after the signal compares two different populations instead, and may be negative.

# equilibrio

### Bayes and Gibbs

:::proposizione{#forma-gibbs-pesi} The Gibbs form of the updated weights
If before the measurement the states have the canonical distribution $P(x) \propto e^{-\beta E(x)}$ with $\beta > 0$, then after a reading $y$ of positive probability the states compatible with it have the canonical distribution with energy $E'(x) = E(x) - \frac{1}{\beta} \ln P(y ∣ x)$.
:::

:::dimostrazione
By Bayes’s rule $P(x ∣ y) \propto e^{-\beta E(x)}\, P(y ∣ x) = e^{-\beta E(x) + \ln P(y ∣ x)}$.
:::

The added term depends on the indication received. It represents what has been learnt about the past state, and not an action of the instrument on the magnet, whose description would require another model. The analogy can be carried as far as a minimum property, which in physics characterises equilibrium.

:::teorema{#energia-libera-bayes} Updating as a minimum
Let $P(y)>0$. For any distribution $q$ over the states put, using natural logarithms and hence measuring in nats,

$$F(q) = \sum_x q(x) \ln \frac{q(x)}{P(x)\, P(y ∣ x)}.$$ {#energia-libera-variazionale}

Then $F(q) \ge -\ln P(y)$, with equality if and only if $q(x) = P(x ∣ y)$.
:::

:::dimostrazione
Since $P(x)\, P(y ∣ x) = P(y)\, P(x ∣ y)$, one has

$$F(q) = -\ln P(y) + \sum_x q(x) \ln \frac{q(x)}{P(x ∣ y)}.$$

The last term is a divergence, non-negative and zero only between equal distributions. If $q$ gives positive weight to a state ruled out by the reading, $F(q)$ is $+\infty$.
:::

Quantity (@energia-libera-variazionale) is called the variational free energy. The theorem turns inference into a problem of minimisation, and when the sum in (@bayes) is too long to be carried out one may look for the minimum among distributions of a simple form ([MacKay, § 33.1]({{fonte:mackay}})). The value reached will be an upper bound for $-\ln P(y)$. It is the tool on which the [last chapter](../curiosita/#umido) rests.

# silenzi

### The probability of what has been reported

The likelihood to be used is the probability of the whole of the news received, in the form in which it was collected. For an instrument that stops at the first signal, on day $t$, the news is made up of $t - 1$ silences and of one signal.

:::proposizione{#verosimiglianza-primo-scatto} The first signal
Let it have rained only on day $D$, and let the instrument signal with probability $s$ in the rain and $e$ in dry weather, independently on the various days. The probability that the first signal occurs on day $t$ is

$$(1 - e)^{t-2} (1 - s)\, e, \quad (1 - e)^{t-1} s, \quad (1 - e)^{t-1} e$$ {#tre-casi}

according to whether $D$ is less than $t$, equal to $t$ or greater.
:::

:::dimostrazione
The probabilities of the outcomes of the first $t$ days are multiplied. In the first case one of the silences took place in the rain and the signal is a false alarm. In the second all the silences are in dry weather. In the third the day of rain follows the stop and leaves no trace.
:::

Compare the sixth day with the twenty-third. The former requires us to account for a silence in the rain, the latter for the same silence in dry weather. The rest of the record carries equal weight in the two cases. Hence the ratio $7/9$, which can also be read off from (@tre-casi). Day 12 alone accounts for 10.15%, the first twelve days together for 39.10%.

:::teorema{#regola-arresto} The rule by which one stops
If the decision to break off the trials depends only on the outcomes already observed, the likelihood of the complete record is the same as if the number of trials had been fixed in advance, up to a factor common to all the hypotheses.
:::

:::dimostrazione
The probability of the record is the product of the probabilities of the outcomes, given the hypothesis and the earlier outcomes, and of the probabilities of going on or of stopping. The latter, by assumption, depend on the outcomes and not on the hypothesis, and in Bayes’s rule they cancel.
:::

:::esempio{#conto-trascura-silenzi} What happens if the silences are omitted
An instrument rearmed every morning, with day 12 chosen beforehand as the only reading to keep and a signal recorded that day, would give weight three to day 12 and one to each of the other twenty-nine days. The share in favour of opening would rise to $(11 + 3)/(29 + 3)$, that is to 43.75%. It is the right calculation for another experiment.
:::

The preceding theorem does not authorise one to ignore how the data were chosen. If somebody reports only the readings that suit him, the probability of receiving that news depends on the other readings, and the selection must enter the likelihood.

# grafo

### Conditional independence

:::definizione{#def-indipendenza} Conditional independence
Two quantities $X$ and $S$ are independent given $O$ when $P(s ∣ o, x) = P(s ∣ o)$ for all possible values, that is when news of $X$ adds nothing about $S$ for whoever knows $O$.
:::

A directed acyclic graph with a conditional distribution at each node expresses a set of statements of this kind. The nodes from which arrows lead directly to a node are its parents. The joint law is the product of the probabilities of each value given the values of its parents. For the weather, the umbrella and the signal $P(x, o, s) = P(x)\, P(o ∣ x)\, P(s ∣ o)$. The saving is already visible with three two-valued quantities, for which the complete table would have seven free numbers and the three factors have only $1+2+2=5$.

:::teorema{#messaggio-percorre-albero} A message on a tree
Consider a tree of discrete variables in which the branches at any node are independent given its value. For observations of positive probability, multiply the prior probability of each root value by the likelihood of any observation at the root and by the incoming branch messages and divide each product by their sum. The message from child $o$ to root $x$ is

$$m(x) = \sum_o P(o ∣ x)\, g(o),$$ {#messaggio}

where $g(o)$ multiplies the messages from the children of $o$ by the local observation likelihood, taken to be one when no local observation is available.
:::

:::dimostrazione
Given $x$, the likelihood of the observations is the product of the local likelihood and the branch likelihoods by independence. For the branch starting at $o$ we sum over the values of $o$ and repeat the calculation down to the leaves. Bayes’ rule then supplies the normalisation at the root.
:::

This is the sum–product algorithm ([MacKay, §§ 16.2 and 26.2]({{fonte:mackay}})). Each sum concerns a single variable, whereas the complete list would grow exponentially with the number of nodes. For the walkway (@messaggio) gives $0.8 \cdot 0.9 + 0.2 \cdot 0.1 = 0.74$ with rain and $0.1 \cdot 0.9 + 0.9 \cdot 0.1 = 0.18$ in dry weather. If we find a cycle on ignoring the direction of the arrows, a message may return along another branch. Neither independence of the branches nor exactness of the result is then guaranteed.

A faithful copy $C$ of a photograph $F$ depends on $F$ alone. The factor $P(C ∣ D,F)$ is independent of the date $D$ and the weights stay as they were. A second photograph of the same passer-by might well reveal something left in shadow in the first.

# inchiesta

### From probability to decision

:::teorema{#costo-atteso-decisione} The expected cost of a decision
Let $p$ be the probability that it has already rained, $c > 0$ the cost of opening too early and $d > 0$ that of waiting in vain. The mean cost is least when one opens for $p > c/(c + d)$ and waits in the other cases.
:::

:::dimostrazione
Opening costs $c (1 - p)$ on average, waiting $d p$. The first quantity is smaller when $p (c + d) > c$.
:::

With both reports to hand the probability that it has already rained is 53.71%. At equal costs this exceeds the threshold of one half and the keeper opens the sluice. If the loss to the reservoir is twice that to the glasshouses, the threshold rises to two thirds and the keeper waits. One may agree on every probability and yet decide differently.

:::teorema{#informazione-gratuita} A free observation does no harm
If before deciding one can observe another quantity $Y$ without expense, the least mean cost does not increase.
:::

:::dimostrazione
For each value $y$ the best decision can be chosen. The mean cost is $\sum_y P(y) \min_a \mathbb{E}[c(a) ∣ y]$, and the minimum of each term does not exceed the value obtained with a decision $a$ that is the same for all $y$. Averaging gives back the cost of the decision taken without observing.
:::

The advantage is zero when no outcome would change the decision. An observation rich in information, in the sense of bits, may therefore be worth nothing to whoever has to decide, and a modest one may be worth a great deal.

# limiti

### An uncertain calibration

:::teorema{#rapporto-due-aree} The density of the calibration
If the probability $p$ of a signal is initially uniform, after $k$ signals in $n$ trials independent at a given $p$ its density is

$$f(p ∣ k, n) = \frac{(n + 1)!}{k!\,(n - k)!}\, p^k (1 - p)^{n - k}.$$ {#densita-taratura}

Its mean is $(k + 1)/(n + 2)$ and its variance $m (1 - m)/(n + 3)$, where $m$ is the mean.
:::

:::dimostrazione
Given $p$, the probability of a record with $k$ signals in an assigned order is $p^k (1 - p)^{n - k}$. By [@tavolo-bayes] its integral, multiplied by the number $\binom{n}{k}$ of orders, is $1/(n + 1)$, and this fixes the constant. The mean is the probability of the next signal, that is (@successione). The mean of $p^2$ is the probability of two further signals, $\frac{k + 1}{n + 2} \cdot \frac{k + 2}{n + 3}$, and subtracting the square of the mean gives the variance.
:::

For the three throws of the second ball the density is $12\, p^2 (1 - p)$. The density preserves what the frequency loses, that is the experience on which it rests. With six signals in twenty the mean is 7/22, about 0.318, with a standard deviation of 0.097. With six thousand in twenty thousand the mean is 0.300 and the deviation 0.0032.

The fraction 7/22 can also be read off at the bench. To the twenty trials the reckoning has added two imaginary ones, a signal and a silence. Among twenty thousand trials the two initial marks are scarcely visible.

:::proposizione{#parametri-comuni} A parameter common to several trials
If the calibration is uncertain, the outcomes of successive trials are not independent. The probability of two signals is the mean of $p^2$, which exceeds the square of the mean of $p$ by an amount equal to the variance of $p$.
:::

:::dimostrazione
Given $p$ the probability of two signals is $p^2$. Averaging over the distribution of $p$ gives $\mathbb{E}[p^2] = (\mathbb{E}[p])^2 + \Var p$.
:::

To substitute the mean of $p$ in each factor is to lose this connection. We give too little weight to two successive signals and too much to a signal followed by silence. In either reckoning the discrepancy is the variance of $p$.

# fisher-rao

### Telling two laws apart

:::proposizione{#errore-riconoscimento} The error of recognition
If two laws $P$ and $Q$ are chosen with a fair coin, the rule that names the one under which the observation is more probable errs with probability

$$\frac{1}{2} \sum_k \min(P(k), Q(k)),$$ {#altezze-comuni}

and no other rule errs less.
:::

:::dimostrazione
For each observation $k$ one of the two laws must be chosen, and the joint probability of the observation and of the error is half of the probability assigned to $k$ by the law that is rejected. By choosing the larger one rejects the smaller.
:::

:::esempio{#conto-registro-senza} A record without a single signal
Under the first calibration silence has probability 0.99, under the second 0.94. For a hundred consecutive silences we have $0.99^{100} \approx 0.3660$ and $0.94^{100} \approx 0.0021$, and the record of a hundred silences speaks in favour of 1%. Summing (@altezze-comuni) over all the counts one finds 6.80% for the first relay and 30.78% for the second, with calibrations at 45% and at 50%.
:::

### Fisher information

:::definizione{#def-fisher} Fisher information
For a family of laws $P_\theta$ on a common finite set of outcomes, with positive probabilities twice continuously differentiable in $\theta$, the Fisher information is the mean of the square of the derivative of the logarithm,

$$J(\theta) = \mathbb{E}\left[\left(\frac{\partial}{\partial \theta} \ln P_\theta(X)\right)^2\right].$$ {#fisher}
:::

Let $p$ be the probability that the relay clicks, with $0 < p < 1$. The derivative is $1/p$ for a click and $-1/(1 - p)$ for silence. Hence $J(p) = 1/p + 1/(1 - p) = 1/(p(1 - p))$. For $n$ independent trials the Fisher information is $n J(p)$. The derivatives add, and when we square their sum the cross terms have mean zero. The quantity (@fisher) measures how sensitive the law is to a small change in the parameter. For unbiased estimates this sets a limit to the precision attainable.

:::teorema{#limite-cramer-rao} Cramér–Rao bound
If an estimate $T(X)$ has mean $\theta$ for every value of $\theta$, then wherever $J(\theta)>0$ its variance is not less than $1/J(\theta)$.
:::

:::dimostrazione
Let $V$ be the derivative of the logarithm of the probability. Differentiating with respect to $\theta$ the equalities $\sum_x P_\theta(x) = 1$ and $\sum_x P_\theta(x)\, T(x) = \theta$ one obtains $\mathbb{E}[V] = 0$ and $\mathbb{E}[V T] = 1$. The covariance between $V$ and $T$ is therefore one. Its square does not exceed the product of the variances, $J(\theta)\, \Var T$.
:::

For the relay the frequency of signals in $n$ trials has variance $p(1 - p)/n$, equal to the bound. No estimate free of systematic error can do better.

### A distance between laws

:::teorema{#incidono-tacche} Marking out the scale
Let a displacement $d\theta$ be assigned the length $\sqrt{J(\theta)}\, |d\theta|$. The length of a path does not depend on the parameter chosen to describe the laws. For the relay the distance between two calibrations is

$$d(p, q) = 2\, |\arcsin \sqrt{q} - \arcsin \sqrt{p}|,$$ {#distanza-rele}

that is the length of an arc of a circle of radius two.
:::

:::dimostrazione
If $\theta$ is a function of another parameter $\eta$, the derivative with respect to $\eta$ is the one with respect to $\theta$ multiplied by $d\theta/d\eta$, and $\sqrt{J}$ is multiplied by the absolute value of the same factor. The product $\sqrt{J}\, |d\theta|$ stays the same. For the relay $1/\sqrt{p(1 - p)}$ is the derivative of $2 \arcsin \sqrt{p}$. The point with coordinates $2\sqrt{1 - p}$ and $2\sqrt{p}$ lies at distance two from the origin, at an angle whose sine is $\sqrt{p}$.
:::

A probability of 25% corresponds to an angle of 30 degrees, one of 50% to 45, and between the two the distance is $\pi/6 \approx 0.524$. Formula (@distanza-rele) gives 0.295 between 1% and 6% and 0.100 between 45% and 50%.

:::teorema{#informazione-fisher-costo} From Fisher information to a cost in bits
For two neighbouring laws of the same family

$$D(P_\theta \,\|\, P_{\theta + h}) = \frac{J(\theta)\, h^2}{2 \ln 2} + \text{terms negligible with respect to}\; h^2.$$ {#divergenza-locale}
:::

:::dimostrazione
Let $\ln P_{\theta+h}(x)$ be expanded in powers of $h$. The mean of the first-degree term is zero. The second-degree term contains the second derivative of the logarithm, whose mean is $-J(\theta)$, as is seen by differentiating $\mathbb{E}[V] = 0$. The divergence is the mean of $\ln P_\theta - \ln P_{\theta+h}$, divided by $\ln 2$.
:::

The divergence is therefore, locally, the square of the distance divided by $2 \ln 2$ ([Polyanskiy and Wu, § 2.6.2]({{fonte:polyanskiyWu}})). The two reckonings agree to second order. From 45% to 50% the divergence is 0.00723 bits. Formula (@divergenza-locale), using the scale at the starting point, gives 0.00729. Measuring the arc on the dial and dividing its square by $2 \ln 2$ gives 0.00724. From 1% to 6% the spacing changes too rapidly for us to keep the initial scale. The divergence is 0.0482 bits, the local formula gives 0.1822 and the arc gives 0.0626. Retrace the path and the arc stays the same, while the divergence changes.

# wald

:::teorema{#smettere-provare} Wald’s sequential test
Suppose the trials are independent and the setting stays fixed. The two possible settings give distinct distributions with the same finite support. Add the weights of the observations until the evidence for one setting reaches or exceeds a positive threshold of $b$ bits. Choose that setting. The probability of error is at most $2^{-b}$. If $S$ is the final weight of evidence, signed in favour of the true setting, and the number $N$ of trials has finite mean,

$$\mathbb{E}[S] = \mathbb{E}[N]\; D(P \,\|\, Q),$$ {#identita-wald}

where $P$ is the true law and $Q$ the other.
:::

:::dimostrazione
To err means to stop with a record that favours the false calibration by a factor of at least $2^b$, and [@prova-attesa], applied to the whole record, gives a probability of at most $2^{-b}$. The mean duration is finite. A sufficiently long run of the same outcome of non-zero weight forces an exit from anywhere between the thresholds. In independent blocks of that length the run has the same positive chance of occurring each time. As for the equality, $S$ is the sum of the weights of the trials carried out. Trial $i$ is carried out only if the earlier outcomes have not already decided, and the decision to carry it out is independent of its outcome. Its mean contribution is therefore $D(P \,\|\, Q)$ multiplied by the probability of carrying it out, and the sum of these probabilities is $\mathbb{E}[N]$.
:::

This is the method set out by Abraham Wald in 1945 ([Polyanskiy and Wu, § 16.3]({{fonte:polyanskiyWu}})). With $b = \log_2 19 \approx 4.25$ the error is below 5.3%. With the first relay a signal moves the account by 2.585 bits towards 6%, a silence by 0.075 towards 1%, and if the relay is always silent the test closes at the fifty-seventh silence. When a fair coin decides between the two calibrations, on average 69 trials are needed for the first relay and 539 for the second, with 3.9% and 4.8% of errors, whereas with a number fixed in advance 144 and 1,106 would be needed in order not to err more often. Formula (@identita-wald) explains the disproportion by the two divergences. For the screw at 1% we have $83.2 \cdot 0.0482 \approx 4.01$, for the one at 45% $539.6 \cdot 0.00723 \approx 3.90$, values below 4.25 because some records close in favour of the wrong calibration.
