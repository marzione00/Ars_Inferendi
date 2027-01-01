# lettura

### Predicting and compressing

A sequence of symbols $X_1, X_2, \ldots$ can be transmitted one symbol at a time, and the cost of each depends on what is known of the preceding ones. The [chain rule](../informazione/#regola-catena) gives the overall uncertainty as a sum,

$$H(X_1, \ldots, X_n) = \sum_{t=1}^{n} H(X_t ∣ X_1, \ldots, X_{t-1}).$$ {#catena-simboli}

For a Markov chain of the first order in the steady state every term after the first is $H(X_2 ∣ X_1)$, the entropy of a row of the table of transitions, each row being weighted by the frequency with which it is visited. In Markov’s count it is 0.762 bits per letter, against the 0.987 of whoever knows the frequency of the vowels alone.

Shannon’s experiment shows how the clerk might turn predictions to account. In place of the letter one need only record how many guesses it took to find it. It remains to find an economical way of writing those numbers.

:::proposizione{#testo-ridotto} The reduced text
Let a reader order at every step the possible symbols in a way that depends only on the text already uncovered, and let the place $G_t$ occupied by the true symbol be recorded. The sequence $G_1, \ldots, G_n$ determines the text, and

$$H(X_1, \ldots, X_n) = H(G_1, \ldots, G_n) \le \sum_t H(G_t).$$ {#limite-tentativi}
:::

:::dimostrazione
Knowing the first $t - 1$ symbols one can repeat the ordering of the reader, and the place $G_t$ indicates the symbol $X_t$. Proceeding from the beginning the whole text is reconstructed. The two sequences are therefore invertible functions of each other and have the same entropy. The inequality follows from (@catena-simboli) applied to the $G_t$, since knowing the preceding ones cannot increase the mean uncertainty.
:::

The inequality (@limite-tentativi) allowed Shannon to estimate the entropy of English by counting the attempts, without any explicit model of the language. [MacKay (§ 6.1)]({{fonte:mackay}}) takes up the game as an introduction to codes that depend on the context. The order of the symbols however contains only a part of the prediction. Whoever also knows the probabilities can spend less, and the following paragraphs show how.

# deposito

### How many strips with the same total

A card that reports only the total identifies a class of strips. To find the true one its position in the class must be indicated, at an ideal cost of $\log_2 924 \approx 9.852$ bits for each of the 924 strips. To number them all with words of equal length takes ten digits.

:::teorema{#contare-misurare} Counting and measuring
For $0 \le k \le n$, with $f = k/n$,

$$n H_2(f) - \log_2 (n + 1) \le \log_2 \binom{n}{k} \le n H_2(f).$$ {#binomiale-entropia}
:::

:::dimostrazione
Draw $n$ independent digits, each equal to one with probability $f$. Every strip with $k$ ones has probability $f^k (1 - f)^{n - k} = 2^{-n H_2(f)}$, and the probability that the ones are $k$ is $\binom{n}{k}\, 2^{-n H_2(f)}$. It does not exceed one, whence the second inequality. Among the $n + 1$ possible values of the total, $k = n f$ is the most probable, and its probability is at least $1/(n + 1)$, whence the first.
:::

The count and the entropy of the frequencies therefore coincide up to a logarithm. For the three strips $n = 12$ and $k = 6$. The count gives $\log_2 924 \approx 9.852$ bits, the entropy 12, and the difference does not exceed $\log_2 13 \approx 3.70$. Neither of the two numbers distinguishes the alternating strip from the shuffled one, because both depend on the total alone. A regularity in the order can be exploited only by a model that looks at the order.

# mesi

### The room taken by words

:::teorema{#spazio-occupato-parola} Kraft’s inequality
The lengths $\ell_1, \ell_2, \ldots$ of the words of a prefix code satisfy

$$\sum_i 2^{-\ell_i} \le 1.$$ {#somma-kraft}

Conversely, for every list of lengths that satisfies (@somma-kraft) there exists a prefix code with those lengths.
:::

:::dimostrazione
Make a series of independent tosses of a fair coin. The series begins with word $i$ with probability $2^{-\ell_i}$, and since none is the beginning of another the events exclude one another. The sum of their probabilities does not exceed one. For the converse order the lengths from the smallest to the greatest and arrange on the segment from zero to one, one after another, intervals of width $2^{-\ell_i}$. Interval $i$ begins at a multiple of $2^{-\ell_i}$, because the preceding widths are such, and the first $\ell_i$ binary digits of its beginning form its word. Disjoint intervals give words of which none is the beginning of another.
:::

The same inequality holds for every code that can be deciphered without ambiguity, even by reading ahead ([Polyanskiy and Wu, theorem 10.11]({{fonte:polyanskiyWu}})), so we lose nothing by keeping to prefix codes. In the clerk’s code the dry month and the thirty months with a single day of rain already have words of their own. Of the $2^{30}$ possible continuations after the two digits reserved for the other months, only $2^{30}-31$ are used. The sum is $Z = 2^{-1}+30\cdot 2^{-7}+(2^{30}-31)\cdot 2^{-32}=63/64-31\cdot 2^{-32}$. The two five-digit numbers to which no date belongs are also free.

:::teorema{#lunghezza-energia} The mean length
A prefix code with Kraft sum $Z$ implies the distribution $q_i = 2^{-\ell_i}/Z$. If the outcomes have probabilities $p_i$ the mean length is

$$\sum_i p_i \ell_i = H(p) + D(p \,\|\, q) - \log_2 Z \ge H(p),$$ {#lunghezza-divergenza}

and on the positive-probability support, allowing an empty codeword for a single certain outcome, there is a code with mean length less than $H(p) + 1$.
:::

:::dimostrazione
From the definition $\ell_i = -\log_2 q_i - \log_2 Z$. Taking the mean and adding and subtracting $H(p)$ we have (@lunghezza-divergenza), where the divergence is not negative and $Z \le 1$. For the second part choose $\ell_i$ equal to $-\log_2 p_i$ rounded up. Then $2^{-\ell_i} \le p_i$, (@somma-kraft) is satisfied, and $\ell_i < 1 - \log_2 p_i$.
:::

The ideal length of a word is the surprise of the event, and to choose a code is equivalent to declaring a distribution. It is the Gibbs distribution for energy levels proportional to $\ell_i$, with $\beta \varepsilon = \ln 2$ for every digit ([first chapter](../informazione/#distribuzione-canonica-principio)). In the code of the months the mean is 3.465 and the entropy 2.424. Of the excess of 1.042 bits barely 0.023 depend on the unused room, that is on $-\log_2 Z$, and the rest on the divergence between the true climate and the implied one.

We can now settle a debt from the first chapter. In the [diary](../informazione/#limite-lunghezza-media) a codeword describes a block of days. At the [sluice](../informazione/#domande-decisione) it records the answers the secretary receives up to the moment of decision. In both cases no complete codeword can be the beginning of another. That was all we needed for the lower bound.

### The best code

:::teorema{#codice-huffman} Huffman’s procedure
In a finite list of at least two entries, each of positive probability, join the two least probable entries into one, build the best code for the shortened list, and distinguish the two entries by adding a zero and a one to the common word. The code obtained has the smallest mean length among prefix codes.
:::

:::dimostrazione
In a best code a less probable entry cannot have a shorter word than a more probable one, otherwise by exchanging them the mean would decrease. The longest words are at least two and in pairs differ in the last digit alone, because a word without a companion could be shortened. One may therefore suppose that the two least probable entries, of probabilities $a$ and $b$, have companion words. On removing the last digit one has a code for the shortened list, and the mean decreases by $a + b$, whatever the code. To make the one smallest is equivalent to making the other smallest.
:::

The construction is that of [MacKay (§ 5.5)]({{fonte:mackay}}). Applied to the clerk’s three opening words alone, leaving aside the dates and the rest of the strips, it leads to the same lengths, one digit and twice two, with a mean of 1.260 digits against an entropy of 0.979. The defect comes from the obligation to use at least one digit for the clear months, whose surprise is 0.435 bits. When the opening words of two independent months are encoded together the mean per month falls to 1.002, with three to 0.997, with four to 0.990. By [@lunghezza-energia] applied to the blocks the excess per month does not exceed $1/n$, but the entries of the table are $3^n$, and every change of the probabilities obliges it to be made anew.

# memoria

### Predicting with an empty notebook

This is the [rule of succession](../inferenza/#regola-successione) obtained by ordering the balls on Bayes’ table. Deriving it from probabilities lets us change the prior.

:::teorema{#previsione-taccuino-appena} Laplace’s rule
For a given $\theta$ let the digits be independent, each with probability $\theta$ of being one. Before seeing the data we give $\theta$ a uniform distribution between zero and one. After $n$ digits, of which $k$ equal to one, the probability that the next is one is

$$Q(1 ∣ k, n) = \frac{k + 1}{n + 2}.$$ {#regola-laplace}
:::

:::dimostrazione
After the data the density of $\theta$ is proportional to $\theta^k (1 - \theta)^{n - k}$. The probability sought is the mean of $\theta$, that is, the ratio between the integrals of $\theta^{k+1} (1 - \theta)^{n-k}$ and of $\theta^k (1 - \theta)^{n-k}$. Integrating by parts one finds that the second is $k!\,(n - k)!/(n + 1)!$, and the first $(k + 1)!\,(n - k)!/(n + 2)!$.
:::

The rule (@regola-laplace) is equivalent to writing in advance one mark for each outcome. A new notebook assigns one half to both, and no prediction is ever zero, so that no outcome can have an infinite cost. The observed frequencies, taken alone, do not have this property.

The model of the transitions keeps one notebook for every preceding symbol. We give the two probabilities of passing to one independent uniform distributions. With a context of $r$ symbols the notebooks are $2^r$, and each learns only from the outcomes that concern it. The condition for the recipient to be able to follow is that every prediction depend only on digits already transmitted. Any model respects it, however complicated, provided it is computed in the same way by the two parties, and the same property will be found again in language models.

# intervallo

### A code for any prediction

:::teorema{#codifica-aritmetica} Arithmetic coding
Let a model assign to every digit a probability that depends on the preceding ones, and let the current stretch be divided each time in proportion to the probabilities. After $n$ digits the stretch has width

$$w = \prod_{t=1}^{n} Q(x_t ∣ x_1, \ldots, x_{t-1}) = Q(x_1, \ldots, x_n),$$ {#ampiezza-tratto}

and, if $w > 0$, the strip can be indicated by fewer than $-\log_2 w + 2$ binary digits, such that their interval is contained in the stretch.
:::

:::dimostrazione
At every step the width is multiplied by the probability of the digit, and the product is the probability of the strip by the chain rule. Let $m$ be the smallest integer with $2^{-m} \le w/2$. Among the multiples of $2^{-m}$ the first not smaller than the beginning of the stretch is less than $2^{-m}$ away from it, and the interval of width $2^{-m}$ that begins there ends before the end of the stretch, since $2 \cdot 2^{-m} \le w$. Its $m$ digits are enough, and $m < -\log_2 w + 2$.
:::

The rounding is paid for once only for the whole strip, while codes with separate words pay for it at every symbol. The theorem separates two tasks that in Huffman’s codes went hand in hand. The model predicts, the encoder transforms the predictions into digits, and the latter is already almost perfect ([MacKay, § 6.2]({{fonte:mackay}})). It is the model that leaves most room for improvement.

:::esempio{#prime-quattro-cifre} The first four digits by hand
The initial zero keeps the left half. The one that follows is the first outcome of the notebook of zero and keeps the stretch between 1/4 and 1/2. The third digit is a zero, opens the notebook of one and leaves the stretch between 1/4 and 3/8. For the fourth one returns to the notebook of zero, in which a passage towards one is already recorded, and the probabilities are one third and two thirds. A one arrives, and the left end advances by a third of the stretch, to $1/4 + (3/8 - 1/4)/3 = 7/24$. The width is $3/8 - 7/24 = 1/12$, equal to the product of the four predictions, $\frac{1}{2} \cdot \frac{1}{2} \cdot \frac{1}{2} \cdot \frac{2}{3}$.
:::

# laboratorio

### No code shortens everything

:::teorema{#qualche-striscia-allungarsi} The price of a shorter strip
No code that assigns different words to the strips of $n$ digits can shorten them all. In a prefix code, to shorten one strip we must lengthen another. In either case, for any integer $1 \le c \le n$, the strips on which it saves at least $c$ digits are fewer than one in $2^{c-1}$.
:::

:::dimostrazione
The words shorter than $n$ digits, including the empty one, are $1 + 2 + \ldots + 2^{n-1} = 2^n - 1$, one fewer than the strips. With $2^n$ words of length $n$ the Kraft sum is already one. If one word is shortened, another must therefore grow longer. The words of at most $n - c$ digits are $2^{n-c+1} - 1$, and their fraction with respect to $2^n$ is smaller than $2^{-(c-1)}$.
:::

For twelve digits the strips are 4,096 and the shorter words 4,095. Fewer than one strip in sixteen can save five digits or more, as happens to that of Nereide-7. A compressor succeeds because the strips that really occur are few among all those possible, and because its model has foreseen them. On equally probable strips no prefix code can gain on average.

:::esempio{#nereide-7-bastano} Why seven digits are enough for Nereide-7
For the alternating strip the stretch goes from about 0.317123 to 0.329028. The code 0101001 is 41 in base ten, and its boundaries, 41/128 and 42/128, that is 0.3203125 and 0.328125, both fall within the stretch. With six digits the interval would be 1/64 wide, more than the 1/84 available. The recipient takes the midpoint of the interval received and repeats the divisions of the sender. At every step the side on which the point falls reveals a digit, with which the notebooks are updated. For long sequences the stretch must be enlarged periodically, otherwise the ends would come to coincide within the precision of the calculation.
:::

For the strip of Nereide-7 seven digits are sent, against the 6.392 bits of surprise. By [@codifica-aritmetica] the overall difference remains smaller than two digits at every length, so over $n$ readings the difference per reading is less than $2/n$.

# conto

### What it costs to learn

:::teorema{#costo-taccuino} The cost of a notebook
When the predictions of Laplace’s rule are multiplied, a notebook with $n$ outcomes of which $k$ equal to one assigns to the sequence the probability $k!\,(n - k)!/(n + 1)!$, in whatever order the outcomes come. The cost is

$$\log_2 (n + 1) + \log_2 \binom{n}{k}.$$ {#due-parti-taccuino}
:::

:::dimostrazione
In the numerators of the successive (@regola-laplace) there appear, for the ones, the numbers $1, 2, \ldots, k$, for the zeros $1, 2, \ldots, n - k$, in the denominators $2, 3, \ldots, n + 1$. The order does not matter. Dividing and multiplying by $n!$ one separates the two terms.
:::

The first term of (@due-parti-taccuino) is the cost of communicating which of the $n + 1$ values of $k$ has occurred, the second that of indicating the strip among those with the same total. Take the strip 000000111111 from Helion-9. Of six transitions from zero, one leads to one. All five transitions from one lead to one. The two notebooks give $1/42$ and $1/6$. With the first digit we get $1/504$, or 8.977 bits. With the total unchanged, the mere rearrangement has cost $\log_2 6$ bits more than at Nereide-7. With the shuffled strip from Vesper-3 the cost rises to 14.036 bits.

:::proposizione{#prezzo-apprendimento} The price of learning
After $n > 0$ readings the notebook spends between zero and $\log_2(n + 1)$ bits more than the best of the forecasters who always give one the same probability.
:::

:::dimostrazione
Anyone using the observed frequency $f = k/n$ spends $n H_2(f)$ bits. By (@binomiale-entropia) the second term of (@due-parti-taccuino) does not exceed that value and falls short of it by at most $\log_2 (n + 1)$.
:::

The additional expense grows at most as the logarithm of the duration and, divided by $n$, tends to zero. A model that learns while it transmits in the long run spends as little per reading as the best constant forecaster. On 720 regular readings the overall cost is 17.988 bits, 0.025 per reading.

:::esempio{#mezza-tacca-ciascun} Half a mark for each outcome
Krichevsky and Trofimov proposed halving the initial marks, $Q(1 ∣ k, n) = (k + \frac{1}{2})/(n + 1)$. The strip of Nereide-7 then costs 5.171 bits in place of 6.392, and the 720 regular readings 11.142 in place of 17.988. The shuffled strip costs 15.093, one more than in the preceding calculation. For each notebook with $n > 0$ readings the excess over the best constant forecaster does not exceed $\frac{1}{2} \log_2 n + 1$, and in the worst case no rule can reduce the leading term below $\frac{1}{2} \log_2 n$ ([Polyanskiy and Wu, §§ 13.4 and 13.5]({{fonte:polyanskiyWu}})).
:::

Half a logarithm is the price of an unknown parameter, and will be found again when we ask [how many weights to write](../serie/#prezzo-peso).

# regola

### The shortest description

:::definizione{#def-mdl} Two-part description
Given a set of models, each with a word of length $L(M)$ of a prefix code and a distribution over the data, the two-part length of a set of data is $L(M) + L(\text{data} ∣ M)$, where the second term is $-\log_2 P(\text{data} ∣ M)$. The criterion of the minimum description chooses the model that makes it smallest.
:::

:::teorema{#mdl-bayes} Descriptions and probabilities
If to every model is attributed the initial probability $P(M) \propto 2^{-L(M)}$, the model with the shortest description is the one most probable after the data. The difference between two lengths is the logarithm of the ratio between the final probabilities. The ideal length under the mixture of models, weighted by the prior probabilities, is never longer than the best two-part description.
:::

:::dimostrazione
Put $Z = \sum_M 2^{-L(M)} \le 1$. By Bayes’ rule $P(M ∣ \text{data})$ is proportional to $P(M)\, P(\text{data} ∣ M) = Z^{-1} 2^{-L(M) - L(\text{data} ∣ M)}$, and this proves the first two assertions. The mean of the models assigns to the data the probability $Z^{-1}\sum_M 2^{-L(M)} P(\text{data} ∣ M)$, which is not smaller than any of its terms.
:::

By (@somma-kraft) dividing by $Z$ can only increase the weight of each model or leave it unchanged. The first term of the description prevents the loophole of a model that knows the strip by heart, because its word would have to contain it ([MacKay, § 28.3]({{fonte:mackay}})).

:::esempio{#soglia-dipende-codice} The threshold depends on the code
With $k$ lamps out the rule costs one digit for the method, four for every position and four for the closing, memory always thirteen. The two methods are even when $1 + 4k + 4 = 13$, that is for $k = 2$. With a single instrument stopped the rule costs four digits fewer than memory. If the recipient already knew that exactly one instrument had stopped, the closing would become superfluous and the position would be enough. The comparison always concerns a well-defined pair of codes.
:::

# prova

### What a short description guarantees

The shortest description of one board may be a bad guide to the next, as happened with the transcription. There is nevertheless a link between brevity and the ability to predict, and it can be stated with precision.

:::proposizione{#guadagno-improbabile} An improbable saving
If the data come from the distribution $P$, the probability that another prefix code, fixed in advance, describes them with at least $c$ bits fewer than $-\log_2 P$ does not exceed $2^{-c}$.
:::

:::dimostrazione
The weights $q(x) = 2^{-\ell(x)}$ of the code sum to at most one. The event requires $q(x) \ge 2^c P(x)$. The sum of $P(x)$ over such $x$ does not exceed that of $2^{-c} q(x)$, which is at most $2^{-c}$.
:::

If $P$ is the true law, the chance of saving twenty bits in this way is therefore less than one in a million. It is essential to fix the code beforehand. Once we have seen the strip, we need only give it the word 0 and begin all the others with 1. How is the recipient to know which strip the zero stands for?

:::teorema{#rasoio-occam} A limit for short rules
Let every rule of a certain set have a word of $L$ digits in a prefix code established before seeing the examples. For $0 < \delta < 1$, with probability at least $1 - \delta$, every rule that makes no mistake on $n$ independent examples drawn from the same distribution has a probability of error, on new examples of the same kind, smaller than

$$\frac{L \ln 2 + \ln (1/\delta)}{n}.$$ {#limite-occam}
:::

:::dimostrazione
Let $\varepsilon$ be the probability of error of a rule. The probability that it makes no mistake on any example is $(1 - \varepsilon)^n \le e^{-n \varepsilon}$. If $\varepsilon$ is not smaller than (@limite-occam), the second member does not exceed $\delta\, 2^{-L}$. Summing over all the bad rules, by (@somma-kraft) the probability that at least one of them passes the test does not exceed $\delta$.
:::

A rule of five digits that makes no mistake on one hundred examples has, with a confidence of 95%, an error lower than 6.5%. For the transcription of a board with twelve lamps, thirteen digits long, the same calculation on twelve examples gives a bound just above 100%, which tells us nothing. And if the twelve lamps share a wire, who can assure us that the twelve trials are independent? Brevity does not make a rule true. It reduces the number of the equally simple rules among which one might have fished by chance, and therefore makes the agreement with the data more significant. The hypothesis that the new examples are of the same kind remains entrusted to whoever knows the instruments.
