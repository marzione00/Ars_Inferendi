# lettura

### The value of a first step

The owl’s reasoning can be isolated in a case that is calculated in full. The field is divided into $N \ge 2$ squares and the mouse is in one of them, with equal probability. There is time for two flights. With one flight the owl can come down on a square, or else climb and see where the mouse is.

:::proposizione{#salire-conviene} When it pays to climb
Coming down twice the owl finds the mouse with probability $2/N$, climbing and then coming down it finds it with certainty. Climbing is preferable if $N > 2$.
:::

:::dimostrazione
Two descents on different squares examine two of the $N$ squares. After the climb the square is known, and one descent suffices.
:::

The first flight, judged by what it yields on its own, is worth zero in one case and $1/N$ in the other. Whoever chose one step at a time would never climb. It is thus necessary to assess the whole path together, or else to attribute a value also to the change that a step produces in beliefs. Active inference follows the second way, and for this purpose requires a model to be declared in advance.

:::definizione{#def-generativo} Generative model
A generative model assigns a probability to the states $s$ that are not seen, to the observations $o$ that depend on them and to the effect of actions on both. Whoever possesses it derives from it, given an observation, the belief $P(s ∣ o)$, and before observing the prediction $P(o)$.
:::

Two quantities govern the theory. The first concerns what has already been observed, and serves to correct beliefs. The second concerns future observations, and serves to choose actions ([Parr, Pezzulo and Friston, §§ 2.6–2.8]({{fonte:parr2022}})).

# umido

### Variational free energy

The first quantity was introduced in the [chapter on inference](../inferenza/#energia-libera-bayes). For a belief $q$ about the states and an observation $o$ it is, in bits,

$$F(q) = \sum_s q(s) \log_2 \frac{q(s)}{P(o, s)} = D(q \,\|\, P(s ∣ o)) - \log_2 P(o).$$ {#energia-bit}

The second term does not depend on $q$. Correcting the belief reduces the first, which vanishes with Bayes’s rule.

:::esempio{#due-costi-guardiana} The two costs of the keeper
The lamp lights with probability $\frac{1}{2} \cdot \frac{3}{4} + \frac{1}{2} \cdot \frac{1}{4} = \frac{1}{2}$, and the surprise is one bit. The Bayesian belief is 3/4. With $q = 1/2$ the distance is $\frac{1}{2} \log_2 \frac{2}{3} + \frac{1}{2} \log_2 2 \approx 0.208$ and the sum 1.208. With $q = 1$ the distance is $\log_2 \frac{4}{3} \approx 0.415$.
:::

:::teorema{#chiama-energia} Why it is called energy
Writing $\mathbb{E}_q$ for the mean according to $q$,

$$F(q) = \mathbb{E}_q[-\log_2 P(o, s)] - H(q) = D(q \,\|\, P(s)) + \mathbb{E}_q[-\log_2 P(o ∣ s)].$$ {#due-forme}
:::

:::dimostrazione
In the first sum of (@energia-bit) separate the logarithm of the quotient, and $-H(q)$ is recognised. For the second form write $P(o, s) = P(s)\, P(o ∣ s)$ and join $P(s)$ to $q(s)$.
:::

The first form of (@due-forme) is a mean energy diminished by an entropy, like the free energy of thermodynamics, which is least for the [canonical distribution](../informazione/#distribuzione-canonica-principio). The place of the energy of a state is taken by $-\log_2 P(o, s)$. The analogy concerns the equations, and the authors warn against looking in them for the energy of a body ([Parr, Pezzulo and Friston, box 3.2]({{fonte:parr2022}})).

The second form separates the cost of having changed one’s mind from that of explaining badly what is seen. With the Bayesian belief the keeper pays 0.189 bits for the first and 0.811 for the second, one in all. If she stays at one half she pays nothing for the first, and 1.208 for the second. Moving towards damp pays as long as the better explanation of the lamp makes up for the distance from the initial belief.

# stufa

### Perceiving and acting

:::proposizione{#percepire-agire} Beliefs and actions
With the observation $o$ held fixed, no belief takes $F$ below $-\log_2 P(o)$. An action that replaces $o$ by $o'$ changes this minimum by $\log_2 \left(P(o)/P(o')\right)$.
:::

:::dimostrazione
The first statement is (@energia-bit), in which the divergence is not negative. The second is the difference between the two minima.
:::

If the keeper predicts dry air seven times in eight, passing from “damp” to “dry” is worth $\log_2 7 \approx 2.807$ bits. For the action to have this effect the prediction must stay still while the world changes. A prediction that adapted itself at once to the damp room would remove every reason for lighting the stove. Preferences are, in this language, the predictions that one is not prepared to revise.

# parete

### What passes through a wall

The mutual information between $X$ and $M$ given $S$ is the mean, over the values of $S$, of the mutual information calculated with the conditional probabilities. It is zero only if the two quantities are independent given $S$.

:::teorema{#nulla-si-aggiunge} Nothing is added
If $X$ and $M$ are independent given $S$, then $I(X; M) \le I(X; S)$.
:::

:::dimostrazione
By the [chain rule](../informazione/#regola-catena) the information that $S$ and $M$ together give about $X$ can be counted in two ways,

$$I(X; S) + I(X; M ∣ S) = I(X; M) + I(X; S ∣ M).$$

The second term on the left is zero by assumption, the last on the right is not negative.
:::

The notebook, written by looking only at the hygrometer, cannot know more about the air than the hygrometer. The result holds for any processing of the reading, however ingenious.

:::esempio{#due-errori-dieci} Two errors of ten per cent
Suppose the two errors are independent of each other and of the state of the air. The notebook disagrees with the air when only one of the two passages has erred. It is the case of an [odd number of inversions](../comunicazione/#numero-dispari), with probability $2 \cdot 0.1 \cdot 0.9 = 0.18$. The air is worth one bit. The hygrometer transmits $1 - H_2(0.1) \approx 0.531$ of it, the notebook $1 - H_2(0.18) \approx 0.320$.
:::

### The Markov blanket

:::definizione{#def-coperta} Markov blanket
In a set of quantities, the blanket of $M$ is a group of other quantities that, once known, make $M$ independent of all the remaining ones.
:::

:::teorema{#coperta-grafo} The blanket in a graph
If the joint distribution factorises according to a directed acyclic graph, the origins of $M$, the quantities that depend directly on $M$ and the other origins of the latter form a blanket of $M$.
:::

:::dimostrazione
The joint probability is the product of the probabilities of each quantity given its own origins. With all the others fixed, the probability of a value of $M$ is proportional only to the factors that contain it. These are that of $M$, which concerns its origins, and those of the quantities that depend on it, in which the other origins also appear. No other quantity figures there.
:::

If the keeper lights the stove according to what she has written in the notebook, the latter has the reading as its origin and the stove as its consequence. Hygrometer and stove form its blanket. Once both are known, the notebook says nothing more about today’s air, nor about tomorrow’s, which the stove will have modified.

The theorem starts from a graph already drawn. If a quantity previously neglected is added, such as a window through which the keeper sees it raining, the blanket changes. Active inference proposes to recognise in it the boundary of an organism ([Parr, Pezzulo and Friston, § 3.2]({{fonte:parr2022}})). The passage from the model to the thing requires reasons that the theorem does not contain.

# omeostasi

### The steady state of a room

:::proposizione{#notte-sette-mattina} From one night in seven to one morning in eight
Let a dry room become damp, from one morning to the next, with probability $g$, and a damp one return to dry with probability $r$. If $0 < g+r < 2$, the probability of finding the room damp tends to

$$u = \frac{g}{g + r},$$ {#regime}

and the signed difference from this value is multiplied every night by $1 - g - r$.
:::

:::dimostrazione
If on one morning the probability of damp is $v$, on the next it is $v (1 - r) + (1 - v) g$. The value $u$ is left unchanged, and subtracting it one finds $(v - u)(1 - g - r)$. By assumption the multiplier has absolute value less than one.
:::

With $g = 1/7$ and without the stove, $r = 1/7$, (@regime) gives 1/2, and the factor is 5/7. Starting from a dry room, after two weeks less than five thousandths separate it from the steady state. Lighting the stove on half the damp mornings gives $r=1/2+(1/2)(1/7)=4/7$. Lighting it every damp morning gives $r=1$ and the frequency is 1/8.

The mean surprise of an observer who observes with frequencies $\pi$ and predicts with probabilities $P$ is a [cross-entropy](../informazione/#costo-risparmiare), $H(\pi) + D(\pi \,\|\, P)$. For a prediction of 1/8 one has

<div class="sheet"><table><thead><tr><th scope="col">Stove</th><th scope="col">Damp mornings</th><th scope="col">Entropy</th><th scope="col">Distance</th><th scope="col">Sum</th></tr></thead><tbody><tr><th scope="row">Out</th><td>1/2</td><td>1</td><td>0.596</td><td>1.596</td></tr><tr><th scope="row">Half the time</th><td>1/5</td><td>0.722</td><td>0.032</td><td>0.754</td></tr><tr><th scope="row">Always</th><td>1/8</td><td>0.544</td><td>0</td><td>0.544</td></tr></tbody></table></div>

:::esempio{#quiete-paga} A calm that has to be paid for
The keeper’s readings have less entropy than those of an abandoned room. The second law is not violated, because the wood burnt gives up heat to the outside, and the entropy produced there more than makes up for what is missing within. A system of this kind lives on a continuous exchange, far from equilibrium, and on the day the wood runs out it returns to damp mornings half the time.
:::

### The walled room

The prediction come true is not, however, the most economical way of observing.

:::teorema{#stanza-murata} The least mean surprise
With the prediction $P$ held fixed, the mean surprise is not less than $-\log_2 \max_o P(o)$. The minimum is reached by always observing the most probable outcome.
:::

:::dimostrazione
The mean surprise is a mean, with weights $\pi(o)$, of the numbers $-\log_2 P(o)$, and cannot be less than the smallest of them. Equality requires the weights to fall only where the minimum is reached.
:::

For the keeper the minimum is $\log_2 \frac{8}{7} \approx 0.193$ bits, against the 0.544 of a room that behaves as predicted. To minimise the mean surprise and to make the prediction come true are therefore two distinct ends, and whoever pursued only the first would look for the most monotonous environment. Distinct from both is the reduction of entropy, which depends on what happens and not on what is expected.

# depositi

### Measuring preferences

:::definizione{#def-preferenza} Preference
The preference for an observation is the logarithm of the probability with which it is predicted, $C(o) = \log_2 P(o)$, up to a constant that is the same for all.
:::

The constant does not matter when paths with the same number of stages are compared, because it adds the same quantity to each. With the values 3, 0 and −3 bits the probabilities are to one another as 8, 1 and 1/8. Dividing by the sum gives 64/73, 8/73 and 1/73, that is 87.7%, 11.0% and 1.4%. The messenger behaves like someone who predicts that nearly all her stages will be spent copying.

The utility scales of economics have an arbitrary unit. Here the unit is the bit, the same as that of information, and this makes it possible to add the two quantities. The arbitrariness does not disappear. It moves to the choice of the probabilities, since to double all the preferences is the same as to halve the weight of information.

In the 2016 article the path is not chosen with certainty. In our example, with equal prior probabilities and unit precision, a path of value $V(a)$ can be given probability proportional to $2^{V(a)}$, in the form of the [softmax](../transformer/#variazionale) ([Friston and others, § 2]({{fonte:friston2016}})). With the values 4, 1 and 1 of the next section the register would be chosen eight times in ten. In the story the messenger always takes the best path, which is the limiting case in which all the values are multiplied by a very large number.

# indizio

### Expected free energy

Before observing, $F$ cannot be calculated. What can be calculated is a mean over the observations that the path $a$ will make possible, distributed according to $P(o ∣ a) = \sum_s P(s ∣ a)\, P(o ∣ s)$.

:::definizione{#def-attesa} Expected free energy
The expected free energy of a path $a$ is the quantity $G(a)$ defined by

$$-G(a) = I(S; O) + \mathbb{E}[\log_2 P(O)],$$ {#valore-strada}

where the mutual information and the mean are calculated for the path $a$ and $P(O)$ expresses the preferences.
:::

:::teorema{#due-scomposizioni} Risk and ambiguity
The same quantity can be written

$$G(a) = D(P(o ∣ a) \,\|\, P(o)) + \mathbb{E}[H(O ∣ S = s)].$$ {#rischio-ambiguita}
:::

:::dimostrazione
Substitute $I(S; O) = H(O) - H(O ∣ S)$ in (@valore-strada). Then $G(a) = -H(O) - \mathbb{E}[\log_2 P(O)] + H(O ∣ S)$. The first two terms form the divergence between the observations that the path procures and the preferred ones.
:::

The first term of (@rischio-ambiguita) is called risk, the second ambiguity, and it is the uncertainty that remains about the observation when the state is known ([Parr, Pezzulo and Friston, § 2.8]({{fonte:parr2022}})). The two expressions throw light on different aspects of the same choice. In the first one looks for what teaches and for what pleases, in the second one avoids what leads away from the preferences and what remains obscure. The sign in front of the information is opposite to that of perception. With the observation at hand one reduces the distance between the belief and the Bayesian one, whereas while waiting for the observation one prefers that which promises to shift the belief the most.

:::proposizione{#conto-soglia} The calculation of the threshold
Let a copied page be worth $c > 0$ bits, a lost stage $-c$ and the custodian’s house zero. If the tape is in the east with probability $b \ge 1/2$, the register is preferable when $b < 3/4$, whatever $c$ may be.
:::

:::dimostrazione
Going east the two stages are both good or both lost, and on average they yield $2c (2b - 1)$. The register assures a page at the second stage and yields $c$. The two paths both teach $H_2(b)$, which is taken off both sides. What remains is $2 (2b - 1) < 1$.
:::

At $b=3/4$ the register and the east are tied. If the west is more likely, the same calculation applies with $1-b$. Thus the register is among the best choices for $1/4 \le b \le 3/4$. With $b = 1/2$ and $c = 3$ the register is worth 4 and the east 1. Information has disappeared from the comparison. In this problem a messenger indifferent to bits, provided that she assesses the whole day, behaves in the same way.

:::teorema{#piani-decisi-partenza} Plans decided at the start
The best plan that chooses the second stage after having read the news yields, in expected preferences, at least as much as the best sequence fixed in advance.
:::

:::dimostrazione
A plan that waits can ignore the news and follow the fixed sequence. It is the result on the [free observation](../inferenza/#informazione-gratuita).
:::

In the article whole sequences are assessed, fixed at departure. The sequence “register and then east” has mean preference zero, like “east and then east”, and neither of the two recognises that after the register it will be possible to choose. The advantage of the cue must then come from the information. With the food in the right place 98 times in 100 the depot teaches $1 - H_2(0.02) \approx 0.859$ bits, the signal a whole one, and the difference is 0.141 bits. Curiosity is therefore necessary when plans are fixed at departure. With a plan that waits for the news it no longer is.

# almanacco

### Learning something useless

:::teorema{#notizia-o-rumore} News or noise
If the model includes, besides $S$, a second hidden quantity $D$, the expected information grows by

$$I(S, D; O) - I(S; O) = I(D; O ∣ S) \ge 0,$$ {#stati-aggiunti}

and the ambiguity decreases by the same amount.
:::

:::dimostrazione
The equality is the chain rule. The entropy of the observation does not depend on which states are named, and what the information gains is taken from $H(O ∣ S)$.
:::

A page with the date of another rain has entropy $\log_2 30 \approx 4.907$ bits in any case. If the date is among the states of the model the page is all news. If it is not, the same page is all ambiguity, like the 2.585 bits of the die. The expected information is therefore calculated with respect to what one has decided to want to know, and (@stati-aggiunti) shows that whoever enlarges the model finds more things to learn.

:::proposizione{#ritorno-incarico} When the curious messenger returns to her errand
With $b = 1/2$, an almanac that reveals one among $N$ equally probable cases unconnected with the tape is preferred to the register as long as a page is worth $c < \log_2 N$ bits.
:::

:::dimostrazione
After the almanac the messenger enters a depot blindly. She learns $\log_2 N + 1$ bits in all and her mean preference is zero. With the register she learns one bit and copies one page, and the value is $1 + c$.
:::

For thirty days and $c = 3$ the values are 5.907 and 4. Whoever looks only at the preference compares 0 with $c$, and chooses the register for every $c > 0$. An unrelated piece of news separates the two rules only when it is worth more than the page. At equality the curious messenger is indifferent.

For a question already asked the right rule is the second. The value of a document is measured by the [cost that it allows one to avoid](../assistente/#valore-informazione), and it is zero if none of its contents would change the decision ([MacKay, § 36.1]({{fonte:mackay}})). The first rule has a different justification, which concerns future questions. Whoever does not know what decisions lie ahead may attribute a price to bits, as one keeps a reserve without knowing its use. The price is an assumption about the future, and no theorem determines it.

# abitudine

### Counting and forgetting

The messenger attributes an uncertain probability to the east, and corrects it by counting.

:::proposizione{#fiducia-conteggi} The confidence derived from the counts
If the initial belief is equivalent to having already found $h$ tapes on each side, after $n$ mornings in the east and $k$ in the west the probability of the east is

$$\frac{h + n}{2h + n + k}.$$ {#fiducia}
:::

:::dimostrazione
With $h = 1$ it is the [rule of succession](../inferenza/#regola-successione), which holds for an initially uniform probability. For larger $h$ start from the uniform one and add $h - 1$ imaginary observations on each side.
:::

:::teorema{#tre-mattine-viaggio} Three mornings for a journey
After $n$ mornings in the east, if the tapes move west and ties favour the register, the number of wasted journeys before returning to the register is $\max(0,\lceil(n-2h)/3\rceil)$.
:::

:::dimostrazione
At the first return to the register confidence in the east must fall to 3/4 or less. By (@fiducia) this happens when $4(h+n) \le 3(2h+n+k)$, or $k \ge (n-2h)/3$. The first non-negative integer satisfying the inequality does not exceed $n$, so confidence in the east is still at least 1/2.
:::

With $h = 8$ and $n = 32$ one finds $k \ge 5.33$, and the wasted journeys are six. The delay grows in proportion to the length of the experience, and after a hundred years of tapes in the east decades of refutations would be needed. The fault does not lie in the calculation. The model assumes that the probability is always the same, and under this assumption every observation, old or recent, has the same value.

:::teorema{#dimenticare} A memory that grows shorter
Multiply the counts each evening by $0 < \lambda < 1$ before adding the day’s observation. After an eastern run at steady state, confidence in the east falls to 3/4 or less after $\lceil\ln (4/3)/\ln(1/\lambda)\rceil$ tapes in the west. For independent observations with constant probability the steady-state variance is that of a mean of $(1+\lambda)/(1-\lambda)$ observations.
:::

:::dimostrazione
In the steady state the eastern count is $1+\lambda+\lambda^2+\cdots=1/(1-\lambda)$. After $k$ contrary mornings it is multiplied by $\lambda^k$, while the sum of the two counts stays the same. Confidence is $\lambda^k$ and we require it not to exceed 3/4. For the second part the estimate is a mean with weights $(1-\lambda)\lambda^i$. By independence the variance of a single observation is multiplied by the sum of their squares, $(1-\lambda)^2/(1-\lambda^2)=(1-\lambda)/(1+\lambda)$. The reciprocal of this factor gives the equivalent number of observations.
:::

With $\lambda = 0.9$ three journeys are enough, however long the habit has been. The price is a steady-state variance equal to that of a mean over 19 mornings. For $\lambda<1/4$ a single contrary observation takes her straight to the west without returning to the register. A third possibility is to declare in the model that the depot may change, with a probability to be estimated. The result is a [hidden Markov chain](../catena/#def-catena-nascosta), in which how much to forget is not decided in advance.

### How much one more morning teaches

The counts too are a form of knowledge, and a morning increases it. The expected information about the unknown probability of the east is the mean reduction of its uncertainty after one more tape.

:::proposizione{#novita} Novelty runs out
If the counts, including the initial ones, add up to $m$, the information that a new tape brings about the probability of the east is about $1/(2 (m + 1) \ln 2)$ bits.
:::

:::dimostrazione
It is the mean of the divergence between the law of the next tape, once the probability $p$ is known, and the prediction $\bar{p}$. For a narrow distribution it is about $J(\bar{p}) (p - \bar{p})^2/(2 \ln 2)$, according to the [link between divergence and Fisher information](../inferenza/#informazione-fisher-costo). The mean of the squared deviation is $\bar{p} (1 - \bar{p})/(m + 1)$, and $J(\bar{p}) = 1/(\bar{p} (1 - \bar{p}))$.
:::

The first morning teaches 0.044 bits about the way in which the tapes are distributed, the seventeenth 0.022. The approximation gives 0.042 and 0.022. In [Parr, Pezzulo and Friston (§ 7.5)]({{fonte:parr2022}}) this part of the information is called novelty, and is added to that about the place of today’s tape. A curious behaviour thus dies out by itself, as the mornings come to resemble one another, and habit takes its place.

# limiti

### A theory that describes every conduct

:::teorema{#ogni-condotta} Every conduct is optimal for some preference
Consider a problem with finitely many states, actions, observations and stages. Allow preferences over whole histories, actions included. For any deterministic rule assigning an action to every past history there are preferences making it optimal among deterministic rules.
:::

:::dimostrazione
Give value zero to histories that follow the rule and $-K$ to the others. A rule with zero probability of ever departing from it induces the same distribution of histories. Among the finitely many remaining rules let $p>0$ be the smallest probability of departing at least once. Let $I$ be the greatest information obtainable in the whole day. The gain in information over the prescribed rule cannot exceed $I$, while the mean loss of preference is at least $pK$. It suffices to choose $K>I/p$. If no rule departs with positive probability, all are equivalent.
:::

This is an elementary version of the theorem recalled in [Friston and others (§ 6)]({{fonte:friston2016}}). For the copyist much less is enough. If a stage at home is worth $v$ bits, staying there all day is worth $2v$, the register 4, and his conduct is optimal when $v > 2$.

An explanation that fits every behaviour is refuted by none. It can, however, be more or less economical. With four possible first stages, east, west, register and home, writing out the choices of $n$ mornings takes $2n$ binary digits. A model that fixes the preferences once, and leaves only the mornings that depart from them to be recorded, explains something if the overall description is shorter. It is the criterion of the [two-part description](../compressione/#def-mdl). If the preferences have to be rewritten every day the saving is nil, and the name of preference adds nothing to the diary.

The theorem also has a positive use. Since suitable preferences always exist, they can be estimated from a person’s choices and compared with those of another. The predictions that can be refuted then concern the way in which the preferences estimated in one task are found again in another, and the processes of the brain that ought to carry out the calculation.

# ritorno

### Keeping for future questions

:::proposizione{#conservare} When it pays to keep
Keeping a document costs $c$. A question arises with probability $p$. If it does, the document saves $v$ in the same units. For $v > 0$, keeping the document pays if $p > c/v$.
:::

:::dimostrazione
Whoever keeps it spends $c$ and saves $p v$ on average.
:::

As with the decision to [open the sluice](../inferenza/#costo-atteso-decisione), we must do the calculation before choosing. Suppose we want only the date of the rain and the calibration results from the second chapter apply. If the relay first trips on day $t$, the [weights in the file](../inferenza/#silenzi) give a maximum probability of $27/(7(t-1)+27+9(30-t))$. Even on the last day this reaches only $27/230$. If the relay is silent all month, every date retains equal weight. Abstaining is best whatever the outcome. For this decision the saving is therefore $v = 0$. At the time of recording, the clerk would still have had to estimate which other questions might arise and how much the tape would save in each case.

The quantities of the book measure how much it costs to describe what happens to whoever has a prediction. Expected free energy adds to them how much one may hope to learn. Which part of the world deserves a prediction is a choice that precedes them all, and that the calculation receives from whoever makes it.
