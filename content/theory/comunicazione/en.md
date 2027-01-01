# lettura

### The problem of transmission

:::definizione{#def-canale} Channel and code
For one use of a channel the table $P(y ∣ x)$ gives the distribution of the symbol received, $y$, for each symbol sent, $x$. The channel is memoryless if, given the word sent, the symbols received are independent and each follows the row of the table specified by the corresponding input symbol. A code for $M$ messages assigns a word of $n$ symbols to each message and a message to each word received. Its rate is

$$R = \frac{\log_2 M}{n}$$ {#ritmo}

bits per symbol, and its probability of error is the probability that the message reconstructed differs from the one sent.
:::

For $M = 2^k$, (@ritmo) gives $k/n$ bits per use of the channel. Repeat each digit three, five or seven times and the rate falls to one third, one fifth or one seventh. Must we resign ourselves to sending messages ever more slowly if we wish to make them ever more reliable? This is the question from which [MacKay (§ 1.2)]({{fonte:mackay}}) sets out.

# controllo

### The parity digit

The binary symmetric channel inverts every digit with probability $p$, independently of the others. A received word that differs from the one sent in $d$ given positions therefore has probability

$$P(y ∣ x) = p^d (1 - p)^{n - d}.$$ {#verosimiglianza-distanza}

:::teorema{#numero-dispari} An odd number of inversions
On $n$ digits the probability that the inversions are odd in number is

$$\frac{1 - (1 - 2p)^n}{2}.$$ {#probabilita-dispari}
:::

:::dimostrazione
Assign to every digit the number $-1$ if it is inverted, $+1$ if it is not. The product of the $n$ numbers is $-1$ when the inversions are odd. The mean of each number is $1 - 2p$, and by independence the mean of the product is $(1 - 2p)^n$. If $s$ is the probability sought, the same mean is $1 - 2s$.
:::

The parity check reports a fault precisely when an odd number of digits have flipped. For $0 < p < 1$, (@probabilita-dispari) tends to one half as $n$ grows. In a very long block at least one digit is almost sure to change, yet the check rejects only about half the faulty blocks.

:::esempio{#controllo-parita-bel} The parity check in fine weather
A card of seven digits arrives intact with probability $0.99^7 \approx 0.932$. With the check digit the digits are eight. The formula (@probabilita-dispari) gives a signal in 7.46% of the cases, while in 0.26% an even, non-zero number of inversions escapes the check. One faulty card in fifteen thus becomes one unrecognised faulty card in almost four hundred, and in exchange one transmission in every thirteen or fourteen must be repeated.
:::

# copie

### The most probable explanation

:::teorema{#parola-vicina} The nearest word
If the messages are equiprobable and $p < 1/2$, the probability of error is smallest when one decides for the word of the code that differs from the one received in the fewest positions.
:::

:::dimostrazione
By Bayes’ rule, with equiprobable messages, the most probable word after reception is the one that makes (@verosimiglianza-distanza) greatest. For $p = 0$ the word arrives intact. For $0 < p < 1/2$ the ratio of the likelihoods at distances $d + 1$ and $d$ is $p/(1 - p) < 1$, and the probability decreases as the distance grows. Deciding each time for the most probable message makes the overall error smallest, as we shall see when we study [classification](../strutture/#regola-migliore).
:::

Each assumption plays a part. If $p$ exceeds one half, the farthest word is the better choice. If flips are dependent, two errors close together may be more likely than two errors far apart and distance alone may no longer suffice. If the messages are not equally likely, we must multiply each likelihood by the prior probability of the message. The door to the dock will give us an example.

# laboratorio

### Distance and correction

:::teorema{#inversioni-possono-riparare} How many inversions can be repaired
Let $d$ be the smallest distance between two words of a code. The choice of the nearest word corrects every configuration of at most $t$ inversions if and only if $2t < d$. The code allows every configuration of at most $d - 1$ inversions to be noticed.
:::

:::dimostrazione
Let $2t < d$ and let the received word $y$ be at a distance of at most $t$ from the one sent $x$. For every other word $x'$ the distance from $y$ is at least $d - t > t$, because the distance between $x$ and $x'$ does not exceed the sum of the distances from $y$. The nearest is therefore $x$. If on the other hand $2t \ge d$, starting from one of two words at distance $d$ and inverting $t$ of the positions in which they differ, or all of them if they are fewer, one arrives at a word no nearer to the first than to the second. As for detection, fewer than $d$ inversions cannot transform one word of the code into another.
:::

Take the vertex 000 of the cube with its three neighbours 100, 010 and 001, then the vertex 111 with its three neighbours. The two groups of four vertices are disjoint and together fill the cube. This way of counting puts a limit on the number of messages.

:::proposizione{#limite-hamming} The Hamming limit
A code of $M$ words of $n$ digits that corrects $t$ inversions satisfies

$$M \sum_{i=0}^{t} \binom{n}{i} \le 2^n.$$ {#sfere-hamming}
:::

:::dimostrazione
The words at a distance of at most $t$ from a word of the code are $\sum_{i \le t} \binom{n}{i}$. For two different words these sets have no elements in common, and all together they are contained in the $2^n$ possible words.
:::

When equality holds in (@sfere-hamming) the code is called perfect. The three copies are so, with $2 \cdot 4 = 8$. Perfect codes are rare, and [MacKay (§§ 13.3–13.4)]({{fonte:mackay}}) shows that for long blocks the pursuit of perfection leads astray.

# rischio

### The vote among many copies

:::proposizione{#vantaggio-voto-suoi} The advantage of the vote and its limits
With three independent copies the risk is $3p^2 - 2p^3$, and differs from that of one copy by

$$3p^2 - 2p^3 - p = p (1 - p)(2p - 1).$$ {#differenza-voto}

With $N$ copies, $N$ odd, and with $p < 1/2$ the risk does not exceed $\frac{1}{2} \left(4p(1 - p)\right)^{N/2}$.
:::

:::dimostrazione
The first formula is verified by expanding the product. As for the second, the vote is wrong if the inversions are $k > N/2$. Every configuration of this kind has probability $p^k (1 - p)^{N - k} \le (p(1 - p))^{N/2}$, and the configurations are half of $2^N$. The product is $2^{N-1} (p(1 - p))^{N/2}$.
:::

For $0 < p < 1/2$, (@differenza-voto) is negative and it pays to take a vote. With one flip in ten, three copies give a risk of 0.028, five give 0.0086 and seven give 0.0027. To bring the risk down to about $10^{-15}$ takes some sixty copies. The risk falls exponentially, but the rate is only $1/N$. For $p > 1/2$ we must first reverse the readings.

Independence is essential. If a single cause inverts all the copies together the risk remains $p$, whatever $N$ may be. Interleaving distributes the common cause among different messages, and gives back to the copies of each an approximate independence.

# posizione

### Checks that indicate a place

Hamming’s checks use sums in which $1 + 1 = 0$. Write a column $h_i$ for position $i$, putting a one against each check that watches over it and a zero elsewhere. Every check finds an even number of ones if and only if $\sum_i x_i h_i = 0$. This is the condition for the word $x$ to belong to the code.

:::teorema{#sindrome} The syndrome
For a received word $y$ the outcome of the checks, $s = \sum_i y_i h_i$, depends only on the inverted positions and is the sum of their columns. The code corrects every isolated inversion if and only if the columns are different from zero and different from one another.
:::

:::dimostrazione
The received word is the one sent plus a word with ones in the inverted positions. The contribution of the word sent is zero, and the sum of the inverted columns remains. If the inversion is a single one the outcome is its column. This is distinguished from the absence of errors if it is not zero, and indicates the position if no other column is equal to it.
:::

In Hamming’s arrangement the column $h_i$ is the binary representation of $i$. We can now see how two errors might deceive the clerk. If positions 1 and 4 are reversed, the columns 0001 and 0100 add up to 0101, just as if position 5 alone were wrong. Positions 4 and 8, on the other hand, give 1100, or 12. The card has only eleven positions, so the clerk knows that a single error cannot account for the result.

:::esempio{#numero-necessario-controlli} The number of checks required
With $r$ checks the columns different from zero are $2^r - 1$, and must be enough for the $m$ useful digits and for the $r$ checks, hence $2^r \ge m + r + 1$. It is the limit (@sfere-hamming) with $t = 1$, and equality gives the perfect codes with 7, 15, 31 digits and so on. For $m = 7$ four checks are needed, since 16 exceeds 12 while 8 is smaller than 11. With ten checks up to 1,013 useful digits are watched over. At a fixed error rate per digit, however, a longer block is more likely to suffer two or more flips.
:::

:::esempio{#conto-schede-errate} The count of the wrong cards
With four checks we count a wrong card and a rejected card alike as failures. We succeed if and only if at most one digit has flipped. In fine weather the complementary probability is $1 - 0.99^{11} - 11 \cdot 0.01 \cdot 0.99^{10} \approx 0.0052$. For the three copies the risk of one digit is 0.000298, and on seven digits $1 - (1 - 0.000298)^7 \approx 0.0021$. For a strip sent in full, a single false reading suffices for failure. Among the words of Hamming’s code the smallest distance is three, the same that separates 000 from 111. Each of the 128 admitted words governs the eleven that are one inversion away from it, and the regions occupy 1,536 of the 2,048 possible words.
:::

# spia

### How much a reading reveals

The mutual information defined in the [first chapter](../informazione/#informazione-mutua-capacita) measures the mean reduction of the uncertainty. For the binary symmetric channel it is computed in full.

:::proposizione{#incertezza-dopo-lettura} The uncertainty after the reading
If the input is one with probability $u$, the output is one with probability $v = u (1 - p) + (1 - u) p$, and

$$I(X; Y) = H_2(v) - H_2(p).$$ {#informazione-canale}

The maximum, $1 - H_2(p)$, is reached for $u = 1/2$.
:::

:::dimostrazione
Write $I(X; Y) = H(Y) - H(Y ∣ X)$. Once we know the input, all that remains in doubt is whether the digit was reversed. Thus $H(Y ∣ X) = H_2(p)$. The output entropy reaches one bit at $v = 1/2$. Choosing $u = 1/2$ suffices. If $p = 1/2$, every choice of $u$ gives the same result and we learn nothing about the digit sent.
:::

With the motor running half the time and 10% of the digits reversed, the gain is $1 - 0.469 \approx 0.531$ bits. Interchanging the wires of the lamp replaces $p$ by $1 - p$ and leaves (@informazione-canale) unchanged. In the extreme case a lamp that is always wrong is worth as much as one that is always right, provided we know how to read it. An emergency pump is idle most of the time. Here $v$ is close to $p$ and the mean gain is small.

The residual uncertainty in its turn sets a limit to the quality of any decision.

:::teorema{#disuguaglianza-fano} Fano’s inequality
Let $X$ be one of $M \ge 2$ messages and $\hat{X}$ an estimate derived from $Y$, wrong with probability $e$. Then

$$H(X ∣ Y) \le H_2(e) + e \log_2 (M - 1).$$ {#fano}
:::

:::dimostrazione
Let $Z$ be equal to one if the estimate is wrong, to zero if it is right. Knowing $\hat{X}$, in order to know $X$ one must know whether there is an error, at the mean cost of at most $H_2(e)$ bits, and in case of error which message it is among the remaining $M - 1$. Hence $H(X ∣ \hat{X}) \le H_2(e) + e \log_2 (M - 1)$. Since $\hat{X}$ is a function of $Y$, knowing $Y$ cannot leave a greater uncertainty.
:::

The result is found in [Polyanskiy and Wu (theorem 6.3)]({{fonte:polyanskiyWu}}). As long as there remains uncertainty about the message, no procedure can cancel the error.

# capacita

### The limit

:::definizione{#def-capacita} Capacity
The capacity of a memoryless channel is the maximum of the mutual information between input and output, as the frequencies of the input vary, $C = \max_{P(x)} I(X; Y)$.
:::

:::teorema{#oltre-capacita} Beyond the capacity
A code of rate $R > 0$ on blocks of $n$ symbols has, for equiprobable messages, a probability of error

$$e \ge 1 - \frac{C}{R} - \frac{1}{n R}.$$ {#errore-inevitabile}
:::

:::dimostrazione
Let $W$ be the message, $H(W) = nR$. The information that the received word possesses about the message does not exceed that between the word sent and the word received, and this does not exceed $nC$. For $H(Y_1, \ldots, Y_n) \le \sum_i H(Y_i)$, while given the input the outputs are independent and $H(Y ∣ X) = \sum_i H(Y_i ∣ X_i)$. The difference is at most the sum of $n$ terms $I(X_i; Y_i) \le C$. The inequality (@fano) then gives $nR - nC \le H(W ∣ Y) \le 1 + e\, n R$, which proves the claim.
:::

For $R > C$ the lower bound in (@errore-inevitabile) approaches $1 - C/R$ as the blocks grow longer. In a storm the lighthouse line has a capacity of 0.531 bits per use and Hamming’s code has rate $7/11 \approx 0.636$. At this rate the lower bound on the fraction of messages in error tends to about 16.6%.

### How close we can come to the limit

Shannon leaves the choice of codewords to chance. A count is needed first.

:::proposizione{#conteggio-nubi-capacita} The count of the clouds
For $0 < \lambda \le 1/2$ the words of $n$ digits at a distance of at most $\lambda n$ from a given word are at most $2^{n H_2(\lambda)}$.
:::

:::dimostrazione
Expand $1 = (\lambda + (1 - \lambda))^n$. The terms with $k \le \lambda n$ have the form $\binom{n}{k} \lambda^k (1 - \lambda)^{n - k}$, and since $\lambda \le 1 - \lambda$ each is at least $\binom{n}{k} \lambda^{\lambda n} (1 - \lambda)^{(1 - \lambda) n} = \binom{n}{k}\, 2^{-n H_2(\lambda)}$. Their sum does not exceed one.
:::

:::teorema{#sotto-capacita} Channel coding theorem
For the binary symmetric channel with $p < 1/2$ and for every rate $R < 1 - H_2(p)$ there exist codes whose probability of error tends to zero as $n$ grows.
:::

:::dimostrazione
Choose $\lambda$ between $p$ and one half such that $R < 1 - H_2(\lambda)$, and draw at random the $M = \lfloor 2^{nR} \rfloor$ words of the code, with all the digits equiprobable and independent. The receiver looks for the words at a distance of at most $\lambda n$ from the one received, and if it finds only one it chooses it. It may be wrong in two ways. The inversions are more than $\lambda n$, and by the law of large numbers the probability $T_n$ of this event tends to zero. Or another word is found within the same distance. Each of the other words, drawn independently of the word sent and of the noise, falls there with probability at most $2^{n H_2(\lambda)}/2^n$, and the other words are fewer than $M$. On average over the codes

$$e \le T_n + 2^{-n (1 - H_2(\lambda) - R)},$$ {#errore-casuale}

and both terms tend to zero. At least one of the codes has an error not greater than the mean.
:::

The argument is that of [MacKay (§§ 10.1–10.5)]({{fonte:mackay}}) and of [Polyanskiy and Wu (§§ 18–19)]({{fonte:polyanskiyWu}}), here reduced to the binary case. It shows that almost all the codes drawn at random are good, but leaves the receiver a formidable task. Comparing the received word with $2^{nR}$ others is impossible already for $n$ of a few hundred, and the construction of codes with a structure that allows a rapid decoding occupied half a century. In fine weather, at Hamming’s rate and with $n = 100$, we can repeat the reckoning that led to (@errore-casuale), taking clouds of radius five. The probability of more than five flips is 0.0535%. An exact count of the words in the cloud puts the second term below 0.0898%. The resulting bound is less than 0.144%, or about 0.14%. Hamming’s code loses 0.52% of the cards of eleven digits, and nine of them in a row would all be exact in 95.4% of the cases.

:::esempio{#prezzo-rimescolamento} The price of the shuffling
Interleaving gives up a useful piece of information, because the inversions produced by a discharge lie close together. Let the transmission be divided into blocks of one hundred digits, one in five of which is struck, and in the blocks struck let each digit be flipped independently with probability one half. Whoever shuffles treats the inversions as independent, and has $1 - H_2(0.1) \approx 0.531$ at his disposal. Whoever keeps the order considers lost the digits of the blocks struck and must moreover establish which they are, with an uncertainty of $H_2(0.2)$ bits per block. For independent blocks this estimate counts the burst and the flips separately. Even during a burst, every digit could happen to remain unchanged. Neglecting this possibility gives the lower estimate $1 - 0.2 - H_2(0.2)/100 \approx 0.793$, one and a half times the first. The example is proposed by [MacKay (exercise 11.4)]({{fonte:mackay}}).
:::

# fruscio

### A channel with continuous values

:::teorema{#massima-entropia-gaussiana} The bell has the greatest entropy
Among the densities with variance $v$ the Gaussian has the greatest differential entropy, $\frac{1}{2} \log_2 (2 \pi e\, v)$.
:::

:::dimostrazione
Translating a density leaves its entropy unchanged. Let $f$ be a density of zero mean and variance $v$, and $g$ the Gaussian with the same variance. The divergence $\int f \log_2 (f/g)$ is not negative, hence $-\int f \log_2 f \le -\int f \log_2 g$. The logarithm of $g$ is a quadratic polynomial, and the right-hand side depends on $f$ only through the variance. It is therefore equal to the value it takes for $f = g$, which is the entropy of $g$.
:::

:::teorema{#shannon-hartley} Capacity of a line with Gaussian noise
If the mean power of the signal does not exceed $P$ and to each value is added Gaussian noise of zero mean and power $N$, independent of the signal and from one transmission to the next, the capacity is

$$\frac{1}{2} \log_2 \left(1 + \frac{P}{N}\right)$$ {#capacita-gaussiana}

bits per value transmitted. An ideal line of bandwidth $W$ with white noise carries $2W$ independent values a second, and its capacity is $C = W \log_2 (1 + P/N)$.
:::

:::dimostrazione
The mutual information is the entropy of the output less that of the noise, $\frac{1}{2} \log_2 (2 \pi e N)$. The output has a variance of at most $P + N$, and by [@massima-entropia-gaussiana] its entropy does not exceed $\frac{1}{2} \log_2 (2 \pi e (P + N))$. The difference is (@capacita-gaussiana), reached when the signal is Gaussian with zero mean and variance $P$. The $2W$ values a second are those that determine a signal of bandwidth $W$ according to the sampling theorem.
:::

It is the same expression we shall meet again for [the information of a measurement](../rotta/#fusione-campane) ([MacKay, §§ 11.1–11.3]({{fonte:mackay}})). With a thousand cycles a second and a ratio of fifteen one has four thousand bits a second. At a fixed signal-to-noise ratio capacity grows in proportion to the bandwidth and at fixed bandwidth only as the logarithm of $1 + P/N$. To add one bit to every cycle $1 + P/N$ must be doubled.

:::esempio{#due-livelli-filo} Two levels only on the wire
Let the path be divided into ten stretches, each with a ratio of fifteen between signal and noise. When the signal is amplified at every stretch the noise collected is amplified as well, and on arrival the ratio is 1.5, with a capacity of about 1,322 bits a second. If only two levels of equal magnitude and opposite sign are admitted on the wire, every station can decide which has been sent and retransmit it clean. With two thousand digits a second each stretch inverts about one in eighteen thousand six hundred. After ten stretches one in 1,861 is altered, and the capacity is about 1,987 bits a second. On a single stretch giving up the intermediate levels halves the rate, on ten it is worth while. The same exchange between distinguishable levels and tolerance of noise governs digital circuits ([Floreano and Mattiussi, § 1.16]({{fonte:floreano}})).
:::

:::proposizione{#energia-necessaria-bit} The energy required for one bit
With thermal noise of power $N = k T W$ and fixed power $P$, the capacity grows with the bandwidth and tends to $P/(k T \ln 2)$. Every bit therefore requires a received energy greater than $k T \ln 2$.
:::

:::dimostrazione
Set $a = P/(kT)$. The function $W \log_2 (1 + a/W)$ is increasing in $W$, because $\ln(1 + u)/u$ is decreasing in $u$, and for $u \to 0$ that ratio tends to one. The limit is $a/\ln 2$. Dividing the power by the rate one obtains the energy per bit.
:::

At 300 kelvin it is about $2.87 \cdot 10^{-21}$ joules. The result concerns a line without limits of bandwidth and with codes of unlimited length. In telecommunications it is expressed by the ratio between the energy per bit and the density of the noise, which cannot go below $\ln 2$, about $-1.59$ decibels ([Polyanskiy and Wu, § 21.1]({{fonte:polyanskiyWu}})). The same quantity of energy appears in the [erasure of a bit](../informazione/#costo-risparmiare), and the common origin is thermal agitation.

# limiti

### Deciding after having received

The majority vote supposes that the messages are equiprobable. When they are not, it pays to express the prior odds in bits as well. To this initial weight we shall add the weight of the evidence.

:::teorema{#somma-prove} Independent pieces of evidence
Let $A$ and $B$ be two hypotheses and $y_1, \ldots, y_n$ signals that are independent under each of them. If both hypotheses have positive prior probabilities and give positive probability to the entire observation $y$,

$$\log_2 \frac{P(A ∣ y)}{P(B ∣ y)} = \log_2 \frac{P(A)}{P(B)} + \sum_i \log_2 \frac{P(y_i ∣ A)}{P(y_i ∣ B)}.$$ {#somma-pesi}
:::

:::dimostrazione
Write Bayes’ rule for the two hypotheses and divide. The common denominator cancels, and by independence the probability of the signals is a product. The logarithm transforms it into a sum.
:::

At the dock we start with $\log_2(1/99) \approx -6.63$ bits. Each “open” adds $\log_2 9 \approx 3.17$ bits and each “closed” takes as many away. The tally ends at 2.880 bits with three reports of “open” and at $-3.459$ with two against one, giving probabilities of 88.0% and 8.3%. To overcome the initial disadvantage the excess of “open” over “closed” must exceed $\log_2 99/\log_2 9 \approx 2.09$. Of three copies we need all three. Of five, four would suffice.

:::proposizione{#soglia-allarme} When to sound the siren
If the only choices are silence and the siren, and overlooking an open door costs $a$ and a false alarm $b$, the mean cost is smallest when the siren is sounded for $P(\text{open} ∣ y) > b/(a + b)$.
:::

:::dimostrazione
If $r$ is the probability that the door is open, silence costs on average $a r$ and sounding $b (1 - r)$. It is worth sounding when $b (1 - r) < a r$.
:::

With equal costs the threshold is one half, and all three reports must say “open”. If ignoring an open door cost twenty times as much, the threshold would fall to 4.8%, and the siren ought to sound even with two signals against one. The decision unites three elements that it is well to keep distinct: the table of the channel, the frequency of the states and the price of the errors. Only the first belongs to the line.
