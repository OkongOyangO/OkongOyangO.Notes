---
title: "😕Probability Theory Note | Expectation, Characteristic Functions, the Central Limit Theorem, and an Introduction to Stochastic Processes"
date: 2020-02-18T15:18:11+08:00
draft: false
math: true
tags: ["Probability Theory", "Mathematics", "Handwritten Notes"]
categories: ["Physics Notes"]
---

😐I used the winter break to preview (and copy out excerpts of) some probability theory, and I'm sharing the notes here. Discussion and corrections from all the experts are welcome😐

<!--more-->

**Handwritten original (PDF):** [probability_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/probability/probability_handwritten.pdf)

**LaTeX typeset version (PDF):** [probability_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/probability/probability_latex.pdf)

> Originally published on Zhihu (in Chinese): <https://zhuanlan.zhihu.com/p/107610292>

---

## 1　Properties of the Expectation

By Thm 2.1, $\exists\,E(X)\iff\exists\,E(|X|)$.

> **【Thm 2.2】**
>
> If $E(|X_j|)<\infty$ and $c_0,\dots,c_n\in\mathbb R$, then
>
> 1.  the linear combination $Y=c_0+c_1X_1+\dots+c_nX_n$ has an expectation, and $E(Y)=c_0+c_1E(X_1)+\dots+c_nE(X_n)$;
>
> 2.  if $\{X_j\}$ are mutually independent, then $Z=X_1\cdots X_n$ has an expectation, and $E(Z)=E(X_1)\cdots E(X_n)$;
>
> 3.  if $X_1\le X_2$ a.s., then $E(X_1)\le E(X_2)$.

*Proof.* We only prove the case where $\boldsymbol X$ has a joint density $f(\boldsymbol x)$.

\(1\)

$$
\begin{aligned} E(|Y|)&\le|c_0|+\sum_{j=1}^n|c_j|\int_{\mathbb R^n}|x_j|f(\boldsymbol x)\,d\boldsymbol x =|c_0|+\sum_{j=1}^n|c_j|\,E(|X_j|)<\infty,\\ E(Y)&=c_0+\sum_{j=1}^nc_j\int_{\mathbb R^n}x_jf(\boldsymbol x)\,d\boldsymbol x=c_0+\sum_{j=1}^nc_jE(X_j). \end{aligned}
$$

This is (1).

\(2\) Independence $\Rightarrow$

$$
E(|Z|)=\int_{\mathbb R^n}|x_1\cdots x_n|f(\boldsymbol x)\,d\boldsymbol x =\int_{-\infty}^{+\infty}|x_1|f(x_1)\,dx_1\cdots\int_{-\infty}^{+\infty}|x_n|f(x_n)\,dx_n=\prod_jE(|X_j|),
$$

and likewise $E(Z)=\prod_{j=1}^nE(X_j)$.

\(3\) We only prove the case where $Y=X_2-X_1$ has a probability density:

$$
E(X_2)-E(X_1)=E(Y)\ge0,\qquad g(y)\begin{cases}\ge0,&y\ge0,\\ =0,&y<0.\end{cases}
$$

$\square$

Note: for simplicity, the parentheses of $E$ are omitted.

**Example 1** 2.6 (hypergeometric distribution $H(n,M,N)$)　 Among $N$ products there are $M$ genuine ones. If we draw $n$ of them, how many genuine ones do we expect?

$$
X_i=\begin{cases}1,&\text{draw }i\text{ gives a genuine item},\\ 0,&\text{draw }i\text{ gives a defective item}.\end{cases}
$$

We always have $EX_i=M/N$, whether or not the draws are replaced. Then

$$
EY=EX_1+\dots+EX_n=\frac{nM}{N},\qquad P(Y=k)=\frac{C_M^kC_{N-M}^{n-k}}{C_N^n}.
$$

**Example 2** 2.7　 $n$ distinct letters are put at random into $n$ addressed envelopes. On average, how many are matched correctly?

$$
X_i=\begin{cases}1,&\text{letter }i\text{ is paired correctly},\\ 0,&\text{letter }i\text{ is paired wrongly},\end{cases}\qquad EX_i=\frac1n,
$$

then $EY=EX_1+\dots+EX_n=\dfrac nn=1$.

**Example 3** 2.8 (the collector's problem)　 A box holds a set of $N$ stamps, drawn <u>with replacement</u>. What is the expected number of draws needed to collect $k$ distinct stamps?

*Solution.* Let $S_k$ be the number of draws needed to collect $k$ distinct stamps, with $S_0=0$. Then $X_k=S_k-S_{k-1}$ is the number of draws spent waiting for the $k$-th (next) new stamp to appear,

$$
EX_k=\frac1p=\frac{1}{\frac{N-k+1}{N}}=\frac{N}{N-k+1},
$$

so

$$
ES_k=\sum_{j=1}^kEX_j=\sum_{j=1}^k\frac{N}{N-j+1}=N\Big(\sum_{j=1}^N\frac1j-\sum_{j=1}^{N-k}\frac1j\Big).
$$

From $\ln(N+1)\le\sum_{j=1}^N\frac1j\le\ln N+1$,

$$
\sum_{j=1}^k\frac{N}{N-j+1}\approx N\ln\frac{N+1}{N-k+1}.
$$

Hence

- for $k=[\frac N2]$ and $N\to\infty$, $ES_{[N/2]}\approx N\ln2=0.693N$;

- for $k=N$ and $N\to\infty$, $ES_N\approx N\ln(N+1)$.

**Example 4** 2.9 (proof of Jordan's formula)

$$
P\Big(\bigcup_{i=1}^nA_i\Big)=\sum_{k=1}^n(-1)^{k-1}p_k,\qquad p_k=\sum_{1\le j_1<\dots< j_k\le n}P(A_{j_1}\cdots A_{j_k}).
$$

*Proof.* Let $I[A]$ be the **indicator function** of $A$. Then $I[A]=1-I[\bar A]$ and $I[A]I[B]=I[AB]$. Hence

$$
\begin{aligned} I\Big[\bigcup_{j=1}^nA_j\Big]&=1-I\Big[\overline{\bigcup_{j=1}^nA_j}\Big]=1-I\Big[\bigcap_{j=1}^n\bar A_j\Big] =1-I[\bar A_1]I[\bar A_2]\cdots I[\bar A_n]\\ &=1-(1-I[A_1])(1-I[A_2])\cdots(1-I[A_n])\\ &=(-1)^0\big(I[A_1]+\dots+I[A_n]\big)\\ &\quad+(-1)^1\big(I[A_1A_2]+I[A_1A_3]+\dots+I[A_1A_n]+I[A_2A_3]+\dots+I[A_{n-1}A_n]\big)\\ &\quad+(-1)^2\big(I[A_1A_2A_3]+\dots+I[A_{n-2}A_{n-1}A_n]\big)\\ &\quad+\cdots+(-1)^{n-1}\big(I[A_1A_2\cdots A_n]\big). \end{aligned}
$$

By the formula $EI[A]=P(A)$, we get

$$
EI\Big[\bigcup_{j=1}^nA_j\Big]=P\Big(\bigcup_{j=1}^nA_j\Big)=\sum_{k=1}^n(-1)^{k-1}p_k.
$$

$\square$

**Example 5** 2.10　 If $E|X|=0$, then $P(X=0)=1$.

*Proof.* $I[n|X|>1]\le n|X|$, so

$$
P(n|X|>1)=EI[n|X|>1]\le nE|X|=0,
$$

so $P(n|X|>1)=0$, $\forall n$; thus $P(|X|>\frac1n)=0$; thus $P(|X|=0)=1$. $\square$

This example shows that $E|X|=0\iff X=0$ a.s.

> **【Def 2.1】**
>
> Let $X$ be a random variable and $m$ a positive integer with $E|X|^m<\infty$. Then $EX^m$ is called the **raw moment** of $X$ of order $m$, and $E(X-EX)^m$ is called the **central moment** of $X$ of order $m$. For $m>2$, raw moments and central moments are collectively called higher-order moments.

**Thm.** If $\exists\,\mu=EX$, then $E|X|^m<\infty\iff E|X-\mu|^m<\infty$.

**Exercise 4.2** (2)

$$
\begin{aligned} E(X+Y)&=\int_0^2\!\!\int_0^1(x+y)f(x,y)\,dx\,dy =\frac25\int_0^2\!\!\int_0^1(x+y)(3x^3+xy)\,dx\,dy\\ &=\frac25\int_0^2\!\!\int_0^1\big(3x^4+(3x^3+x^2)y+xy^2\big)\,dx\,dy =\frac25\int_0^2\Big(\frac35+\frac{13}{12}y+\frac12y^2\Big)dy\\ &=\frac25\cdot\frac{47}{10}=\frac{47}{25}. \end{aligned}
$$

## 2　Variance of a Random Variable

## 2.1　Definition of the Variance

> **【Def】**
>
> If $\exists\,\mu=EX$, then $\operatorname{var}(X)=\sigma_{XX}=E(X-\mu)^2$ is the **variance**. When $\operatorname{var}(X)<\infty$, we say the variance of $X$ is finite; $\sigma_X=\sqrt{\operatorname{var}(X)}$ is the **standard deviation** of $X$.
> 
> $$\operatorname{var}(X)=E(X-\mu)^2=E(X^2-2\mu X+\mu^2)=EX^2-(EX)^2.$$
>

\(1\) $B(n,p)$, $q=1-p$, $EX=np$, $P(X=j)=C_n^jp^jq^{n-j}$, $0\le j\le n$. Then

$$
\begin{aligned} E(X^2)&=E[X(X-1)]+EX=\sum_{j=0}^nC_n^j\,j(j-1)p^jq^{n-j}+np =p^2\frac{d^2}{dx^2}\sum_{j=0}^nC_n^jx^jq^{n-j}\Big|_{x=p}+np\\ &=p^2\,n(n-1)(x+q)^{n-2}\big|_{x=p}+np=n(n-1)p^2+np, \end{aligned}
$$

so $\operatorname{var}(X)=EX^2-(EX)^2=np-np^2=npq$.

\(3\) $P(\lambda)$, $EX=\lambda$.

$$
EX^2=E[X(X-1)]+EX=\sum_{k=0}^\infty k(k-1)\frac{\lambda^k}{k!}e^{-\lambda}+\lambda =\lambda^2\sum_{k=2}^\infty\frac{\lambda^{k-2}}{(k-2)!}e^{-\lambda}+\lambda=\lambda^2+\lambda,
$$

so $\operatorname{var}(X)=\lambda$.

\(4\) Geometric distribution $P(X=j)=pq^{j-1}$.

$$
\begin{aligned} EX^2&=E[X(X-1)]+EX=\sum_{j=0}^\infty j(j-1)pq^{j-1}+\frac1p=pq\Big(\sum_{j=0}^\infty q^j\Big)''+\frac1p\\ &=pq\Big(\frac1{1-q}\Big)''+\frac1p=\frac{2pq}{(1-q)^3}+\frac1p=\frac{2q}{p^2}+\frac1p=\frac{1+q}{p^2}, \end{aligned}
$$

$\operatorname{var}(X)=\dfrac{q}{p^2}$.

\(5\) $\mathcal U(a,b)$.

$$
\begin{aligned} E(X^2)&=\int_a^b\frac{x^2}{b-a}\,dx=\frac{b^3-a^3}{3(b-a)},\\ \operatorname{var}(X)&=\frac{b^3-a^3}{3(b-a)}-\Big(\frac{a+b}2\Big)^2=\frac{b^2+ab+a^2}{3}-\frac{a^2+2ab+b^2}{4}=\frac{(b-a)^2}{12}. \end{aligned}
$$

\(6\) $\mathcal E(\lambda)$, $EX=\dfrac1\lambda$.

$$
EX^2=\int_0^\infty x^2\lambda e^{-\lambda x}\,dx=\frac1{\lambda^2}\int_0^\infty t^2e^{-t}\,dt=\frac{\Gamma(3)}{\lambda^2} =\frac{2\Gamma(2)}{\lambda^2}=\frac{2\Gamma(1)}{\lambda^2}=\frac2{\lambda^2},
$$

so $\operatorname{var}(X)=\dfrac1{\lambda^2}$.

\(7\) $N(\mu,\sigma^2)$.

$$
\operatorname{var}(X)=\int_{-\infty}^\infty(x-\mu)^2\frac1{\sqrt{2\pi}\sigma}e^{-\frac{(x-\mu)^2}{2\sigma^2}}\,dx =\frac{\sigma^2}{\sqrt{2\pi}}\int_{-\infty}^\infty t^2e^{-\frac{t^2}2}\,dt=\sigma^2.
$$

Thus $\mu$ and $\sigma^2$ are exactly the expectation and variance of the normal distribution.

If we know $(X,Y)\sim N(\mu_1,\mu_2;\sigma_1^2,\sigma_2^2;\rho)$, then $X\sim N(\mu_1,\sigma_1^2)$ and $Y\sim N(\mu_2,\sigma_2^2)$, so $EX=\mu_1$, $EY=\mu_2$, $\operatorname{var}(X)=\sigma_1^2$, $\operatorname{var}(Y)=\sigma_2^2$.

\(8\) $\Gamma(\alpha,\beta)$ distribution, $EX=\dfrac\alpha\beta$.

$$
\begin{aligned} E(X^2)&=\int_0^\infty\frac{\beta^\alpha}{\Gamma(\alpha)}x^{\alpha+1}e^{-\beta x}\,dx=\frac{1}{\beta^2\Gamma(\alpha)}\int_0^\infty t^{\alpha+1}e^{-t}\,dt =\frac{\Gamma(\alpha+2)}{\beta^2\Gamma(\alpha)}=\frac{(\alpha+1)\alpha}{\beta^2},\\ \operatorname{var}(X)&=\frac{\alpha}{\beta^2}. \end{aligned}
$$

## 2.2　Properties of the Variance

> **【Thm 3.1】**
>
> If $EX_j=\mu_j$ and $\operatorname{var}(X_j)<\infty$, then
>
> 1.  $\operatorname{var}(a+bX)=b^2\operatorname{var}(X)$;
>
> 2.  $\operatorname{var}(X)=E(X-\mu)^2\le E(X-c)^2$, with equality attained at $\mu=c$;
>
> 3.  $\operatorname{var}(X)=0\iff X=\mu$ a.s.;
>
> 4.  $\operatorname{var}\Big(\sum_{j=1}^nX_j\Big)=\sum_{i=1}^n\sum_{j=1}^n\big[E(X_iX_j)-\mu_i\mu_j\big]$;
>
> 5.  when $\{X_j\}$ are mutually independent, $\operatorname{var}\Big(\sum_{j=1}^nX_j\Big)=\sum_{j=1}^n\operatorname{var}(X_j)$.

*Proof.* (1) $E(a+bX)=a+b\mu$, and $\operatorname{var}(a+bX)=E\big(b^2(X-\mu)^2\big)=b^2E(X-\mu)^2=b^2\operatorname{var}(X)$.

\(2\)

$$
\begin{aligned} E(X-c)^2&=E\big((X-\mu)+(\mu-c)\big)^2=E(X-\mu)^2+2(\mu-c)\underbrace{E(X-\mu)}_{=0}+(\mu-c)^2\\ &=E(X-\mu)^2+(\mu-c)^2\ge E(X-\mu)^2, \end{aligned}
$$

with equality only at $\mu=c$.

\(3\) $E|(X-\mu)^2|=0\iff(X-\mu)^2=0$ a.s. $\iff X=\mu$ a.s.

\(4\)

$$
\begin{aligned} \operatorname{var}\Big(\sum_{j=1}^nX_j\Big)&=E\Big(\sum_{j=1}^nX_j\Big)^2-\Big(E\sum_{j=1}^nX_j\Big)^2 =E\Big(\sum_{i=1}^n\sum_{j=1}^nX_iX_j\Big)-\Big(\sum_{j=1}^nEX_j\Big)^2\\ &=\sum_{i=1}^n\sum_{j=1}^nE(X_iX_j)-\sum_{i=1}^n\sum_{j=1}^n\mu_i\mu_j=\sum_{i=1}^n\sum_{j=1}^n\big(E(X_iX_j)-\mu_i\mu_j\big). \end{aligned}
$$

Proven.

\(5\) When $\{X_j\}$ are mutually independent, $E(X_iX_j)=(EX_i)(EX_j)=\mu_i\mu_j$ for $i\ne j$. By (4),

$$
\operatorname{var}\Big(\sum_{j=1}^nX_j\Big)=\sum_{i=1}^n\big(EX_i^2-(EX_i)^2\big)=\sum_{i=1}^n\operatorname{var}(X_i).
$$

$\square$

**Example 1** 3.2　 If $\operatorname{var}(X)<\infty$ and $Y=\dfrac{X-EX}{\sigma}$, then $EY=0$ and $\operatorname{var}(Y)=1$. $Y$ is then called the **standardization** of $X$. In particular, when $X\sim N(\mu,\sigma^2)$, $Y\sim N(0,1)$.

**Example 2** 3.3　 If $\{X_j\}$ are mutually independent with a common variance $\sigma^2<\infty$, then

$$
\operatorname{var}\Big(\frac1n\sum_{j=1}^nX_j\Big)=\frac1n\sigma^2.
$$

easy to prove!

Let $X_i$ be the value of the $i$-th measurement, with mean-square error $\operatorname{var}(X_i)=\sigma^2$. If we take the average of $n$ measurements, $\mu$, as the measured value, the mean-square error is reduced by a factor of $n$.

**Example 3** 3.4 (binomial distribution $B(n,p)$)　 Let $X_1,X_2,\dots,X_n$ be i.i.d., each following $B(1,p)$, and $Y=X_1+X_2+\dots+X_n\sim B(n,p)$. From $\operatorname{var}(X_1)=pq$ we get $\operatorname{var}(Y)=npq$.

**Example 4** 3.6 (hypergeometric distribution $H(n,M,N)$)　 Let $X_i$ be the number of genuine items obtained at the $i$-th draw, $Y=\sum_{i=1}^nX_i$, $EX_i=M/N$. For $i< j$, by the lottery principle (drawing lots)

$$
E(X_jX_i)=P(X_j=1,X_i=1)=P(X_j=1\mid X_i=1)P(X_i=1)=\frac{M-1}{N-1}\cdot\frac MN.
$$

Then

$$
\begin{aligned} \operatorname{var}(Y)&=\sum_{i=1}^n\sum_{j=1}^n\big[E(X_iX_j)-\mu_i\mu_j\big] =\underbrace{n(n-1)\Big[E(X_1X_2)-\Big(\frac MN\Big)^2\Big]}_{\text{$n(n-1)$ cases with $i\ne j$}}+n\big[EX_1^2-(EX_1)^2\big]\\ &\overset{X_1^2=X_1}{=}n(n-1)\Big(\frac{M-1}{N-1}\cdot\frac MN-\Big(\frac MN\Big)^2\Big)+n\Big[\frac MN-\Big(\frac MN\Big)^2\Big]\\ &=n\frac MN\Big[\frac{(n-1)(M-1)}{N-1}-\frac{(n-1)M}{N}+\Big(1-\frac MN\Big)\Big]\\ &=n\frac MN\Big[\frac{(n-1)(M-1)}{N-1}-n\frac MN+1\Big]=n\frac MN\cdot\frac{N-M}{N}\cdot\frac{N-n}{N-1}. \end{aligned}
$$

(Since $X_1^2=X_1$, we have $EX_1^2=EX_1$.)

For sampling with replacement, $Y\sim B(n,\frac MN)$,

$$
\operatorname{var}(Y)=n\frac MN\Big(\frac{N-M}{N}\Big)\quad\text{exceeds}\quad n\frac MN\cdot\frac{N-M}{N}\cdot\frac{N-n}{N-1}
$$

so for estimating the mean, sampling without replacement is more accurate.

**Example 5** 3.6　 $n$ distinct letters are put at random into $n$ addressed envelopes. Let $Y$ be the number of correct matches; find $\operatorname{var}(Y)$.

Let $X_i$ indicate whether envelope $i$ receives its own letter, with $EX_i=\dfrac1n$. Then

$$
E(X_iX_j)=P(X_i=1\mid X_j=1)P(X_j=1)=\frac1{n-1}\cdot\frac1n.
$$

Then

$$
\begin{aligned} \operatorname{var}(Y)&=\sum_{i=1}^n\sum_{j=1}^n\big[E(X_iX_j)-\mu_i\mu_j\big] =(n-1)n\Big[\frac1{(n-1)n}-\frac1{n^2}\Big]+n\cdot\Big(\frac1n-\frac1{n^2}\Big)\\ &=1-\frac{n-1}{n}+1-\frac1n=1. \end{aligned}
$$

**Example 6** 3.7 (survey on a sensitive question)　 A bag contains red balls in proportion $p_0$ (drawing one means telling the truth). The proportion of <u>answers</u> that are "yes" is $p_1$. Find the proportion $p$ whose true answer is "yes".

$$
\begin{aligned} p_1=P(\text{says "yes"})&=P(\text{says "yes"}\mid\text{red})\,p_0+P(\text{says "yes"}\mid\text{white})\,q_0\\ &=pp_0+(1-p)(1-p_0)=2pp_0-p-p_0+1, \end{aligned}
$$

so

$$
p=\frac{p_1-(1-p_0)}{2p_0-1}=\frac{p_1-q_0}{p_0-q_0}.
$$

This is an estimator of $p$ (for $p_0\ne q_0$); call it $\hat p$. Then $E\hat p=p$ and

$$
\operatorname{var}(\hat p)=\frac1n\Big(\frac1{4(p_0-q_0)^2}+p(1-p)-\frac14\Big).
$$

*Proof.* Suppose $n$ households are surveyed, and define i.i.d. random variables

$$
X_i=\begin{cases}1,&\text{household }i\text{ answers "yes"},\\ 0,&\text{"no"}.\end{cases}
$$

$$
EX_i=P(X_i=1)=P(X_i=1\mid\text{red})p_0+P(X_i=1\mid\text{white})q_0=pp_0+(1-p)q_0=p(p_0-q_0)+q_0 .
$$

$\hat p_1=\dfrac{X_1+\dots+X_n}{n}$ is a random variable with $E\hat p_1=EX_i$, and $\hat p=\dfrac{\hat p_1-q_0}{p_0-q_0}$, so

$$
E\hat p=\frac{E\hat p_1-q_0}{p_0-q_0}=\frac{p(p_0-q_0)}{p_0-q_0}=p .
$$

From

$$
\begin{aligned} \operatorname{var}(\hat p_1)&=\frac1n\operatorname{var}(X_i)=\frac1nEX_1(1-EX_1) =\frac1n\big(p(p_0-q_0)+q_0\big)\big(p_0-p(p_0-q_0)\big)\\ &=\frac1n\big[p_0q_0+p(p_0-q_0)^2-p^2(p_0-q_0)^2\big], \end{aligned}
$$

we then get

$$
\operatorname{var}(\hat p)=\frac{1}{(p_0-q_0)^2}\operatorname{var}(\hat p_1) =\frac1n\Big[\frac{p_0q_0}{(p_0-q_0)^2}+p(1-p)\Big] =\frac1n\Big[\frac{1}{4(p_0-q_0)^2}+p(1-p)-\frac14\Big].
$$

Proven! $\square$

## 2.3　Two Inequalities

> **【Thm 3.2 [Markov inequality]】**
>
> For a random variable $X$ and $\varepsilon>0$,
> 
> $$P(|X|\ge\varepsilon)\le\frac1{\varepsilon^\alpha}E|X|^\alpha,\qquad\alpha>0 .$$
>

> **【Cor 3.2】**
>
> Taking $\alpha=2$ and using $X-EX$ in place of $X$, we get
> 
> $$P(|X-EX|\ge\varepsilon)\le\frac1{\varepsilon^2}\operatorname{var}(X),\qquad\varepsilon>0 .$$
>

*Proof.* $\forall\alpha>0$ we have $I[|X|\ge\varepsilon]\le\dfrac{|X|^\alpha}{\varepsilon^\alpha}$, so $EI[|X|\ge\varepsilon]\le E\Big(\dfrac{|X|^\alpha}{\varepsilon^\alpha}\Big)\Rightarrow P(|X|\ge\varepsilon)\le\dfrac1{\varepsilon^\alpha}E|X|^\alpha$. $\square$

The Markov inequality with $\alpha=2$ is called the **Chebyshev inequality**.

From $P(|X|\ge\varepsilon)=P(|X|^{\alpha/2}\ge\varepsilon^{\alpha/2})$ we see that the Markov and Chebyshev inequalities can be derived from each other.

**Example 7** 3.8　 $X\sim N(0,1)$, $P(|X|\ge1.96)=2\Phi(-1.96)=0.05$. Chebyshev gives $P(|X|\ge1.96)\le\dfrac1{1.96^2}\approx0.26$, which is a very loose inequality.

> **【Thm 3.3 (inner-product inequality)】**
>
> If $EX^2<\infty$ and $EY^2<\infty$, then
> 
> $$E(XY)\le\sqrt{EX^2\,EY^2}.$$
>
> A necessary and sufficient condition for equality: there exist constants $a,b$, not both zero, such that $aX+bY=0$ a.s.
>

*Proof.*

$$
E(aX+bY)^2=a^2E(X^2)+2abE(XY)+b^2E(Y^2)=(a\ b)\,\Sigma\,(a\ b)^{\mathsf T},\qquad \Sigma=\begin{pmatrix}EX^2&EXY\\ EXY&EY^2\end{pmatrix}.
$$

Since this is $E(aX+bY)^2$, we have $E(aX+bY)^2=(a\ b)\Sigma(a\ b)^{\mathsf T}\ge0$ for arbitrary constants $a,b$, so $\Sigma$ is positive semidefinite, hence $EX^2,EY^2\ge0$ and $\det(\Sigma)=EX^2EY^2-(EXY)^2\ge0$, which proves the claim.

Equality condition: $\exists\,a$ or $b\ne0$ s.t. $E(aX+bY)^2=0$, so $aX+bY=0$ a.s. $\square$

**Example 8** 3.9　 $X_1,\dots,X_n$ are mutually independent with the same expectation $\mu$ and variance $\sigma^2$. In <u>statistics</u>, we use

$$
\hat\mu=\frac1n\sum_{j=1}^nX_j,\qquad\hat\sigma^2=\frac1{n-1}\sum_{j=1}^n(X_j-\hat\mu)^2
$$

to estimate the true $\mu,\sigma^2$. One can compute $E\hat\mu=\mu$ and $E\hat\sigma^2=\sigma^2$, so $\hat\mu$ is called an **unbiased estimator** of $\mu$, and $\hat\sigma^2$ an unbiased estimator of $\sigma^2$.

When using $\hat\sigma=\sqrt{\hat\sigma^2}$ as an estimator of $\sigma$, if <u>there are no constants $a,b$, not both zero,</u> s.t. $P(a\hat\sigma+b=0)=1$ ($\Leftrightarrow P(\hat\sigma=\text{constant})=1$; that is, the equality condition in Thm 3.3: there exist constants $a,b$, not both zero, such that $aX+bY=0$ a.s.), then by the inner-product inequality:

$$
E\hat\sigma=E(\hat\sigma\cdot1)<\sqrt{E\hat\sigma^2\,E1}=\sqrt{\sigma^2}=\sigma .
$$

If such constants exist, then $E\hat\sigma=\sigma$. So if the probability that $\hat\sigma=\text{constant}$ is not 1, $\hat\sigma$ is not an unbiased estimator of $\sigma$; if $\hat\sigma=\text{constant}$ a.s., $\hat\sigma$ is an unbiased estimator of $\sigma$.

**Exercise 4.3** (1) Let $X$ be a non-negative random variable with distribution function $F(x)$. Prove that for a positive number $M$

$$
P(X>M)\le\sqrt{[1-F(M)]\,EX^2}\,\big/M .
$$

*Proof.* $1-F(M)=P(X>M)$, so the original inequality $\iff P(X>M)\le\dfrac{EX^2}{M^2}$, which is just Chebyshev. $\square$

\(2\) Let $X$ be a non-negative random variable with probability density $f(x)$. Prove $P(X\ge M)\le\dfrac1M\displaystyle\int_M^\infty xf(x)\,dx$.

*Proof.* $\displaystyle\int_M^\infty xf(x)\,dx\ge\int_M^\infty Mf(x)\,dx=MP(X\ge M)$. Proven! $\square$

## 3　Covariance and Correlation Coefficient

## 3.1　Covariance and Correlation Coefficient

To study the relation between random variables $X,Y$, we introduce the definitions of covariance and correlation coefficient. $\sigma_X=\sqrt{\sigma_{XX}}$ and $\sigma_Y=\sqrt{\sigma_{YY}}$ are the standard deviations of $X,Y$.

> **【Def 4.1】**
>
> If $\exists\,\mu_X=EX$ and $\mu_Y=EY$, then when $E|(X-\mu_X)(Y-\mu_Y)|<\infty$, $E[(X-\mu_X)(Y-\mu_Y)]$ is called the **covariance** of $X,Y$, written $\operatorname{cov}(X,Y)$ or $\sigma_{XY}$. When $\operatorname{cov}(X,Y)=0$, $X,Y$ are said to be <u>uncorrelated</u>. When $0<\sigma_X\sigma_Y<\infty$,
> 
> $$\rho_{XY}=\frac{\sigma_{XY}}{\sigma_X\sigma_Y}$$
>
> is called the **correlation coefficient** of $X,Y$, sometimes written $\rho(X,Y)$.
>

Introduce the <u>standardizations</u> of $X,Y$ (see Example 3.2: if $\operatorname{var}(X)<\infty$ and $Y=\frac{X-EX}{\sigma}$, then $EY=0$ and $\operatorname{var}(Y)=1$, and $Y$ is called the standardization of $X$), $\dfrac{X-\mu_X}{\sigma_X}$ and $\dfrac{Y-\mu_Y}{\sigma_Y}$. Then

$$
\rho_{XY}=E\Big[\Big(\frac{X-\mu_X}{\sigma_X}\Big)\Big(\frac{Y-\mu_Y}{\sigma_Y}\Big)\Big],\qquad \sigma_{XY}=E(XY)-(EX)(EY)\quad\text{easy to prove!}
$$

> **【Thm 4.1 (properties of the correlation coefficient)】**
>
> 1.  $|\rho_{XY}|\le1$;
>
> 2.  $|\rho_{XY}|=1\iff\exists$ constants $a,b$ s.t. $P(Y=a+bX)=1$;
>
> 3.  if $X,Y$ are independent, then $X,Y$ are uncorrelated.

This uses the inner-product inequality: $[E(XY)]^2\le EX^2EY^2$, with $X\to X-\mu_X$, $Y\to Y-\mu_Y$ $\Rightarrow\sigma_{XY}^2\le\sigma_X^2\sigma_Y^2\Rightarrow|\rho_{XY}|\le1$.

If $X,Y$ are independent: $\sigma_{XY}=E(XY)-E(X)E(Y)=E(X)E(Y)-E(X)E(Y)=0$. Proven!

From Thm 4.1 (2) we see that when $|\rho_{XY}|=1$, $X,Y$ have a linear relation; we also say that $X,Y$ are **linearly correlated**.

If $(X_i,Y_i)$ are i.i.d. and $\rho_{XY}$ denotes the correlation coefficient of $X_1,Y_1$, then when $|\rho_{XY}|$ is close to 1, as $X_i$ increases $Y_i$ also tends to increase, and the data points $(X_i,Y_i)$ tend to lie on a straight line.

**Example 1** 4.1　 $(X,Y)$ is uniformly distributed in $D=\{(x,y)\mid x^2+y^2\le1\}$. Show that $X,Y$ are uncorrelated but not independent.

$$
\begin{aligned} &E(X)=E(Y)=0,\\ &\operatorname{cov}(X,Y)=E(XY)-E(X)E(Y)=\int_{\mathbb R^2}xyf(x,y)\,dx\,dy\\ &\phantom{\operatorname{cov}(X,Y)}=\int_{-1}^1\int_{-\sqrt{1-y^2}}^{\sqrt{1-y^2}}xy\cdot\frac1\pi\,dx\,dy =\frac1\pi\int_{-1}^1y\cdot0\,dy=0 . \end{aligned}
$$

So $X,Y$ are uncorrelated. Also,

$$
f_X(x)=\frac2\pi\sqrt{1-x^2},\qquad f_Y(y)=\frac2\pi\sqrt{1-y^2}\qquad(|x|,|y|\le1),
$$

so $f(x,y)\ne f_X(x)f_Y(y)$, and $X,Y$ are not independent.

Hence independent $\underset{\not\Longleftarrow}{\Longrightarrow}$ uncorrelated.

**Example 2** 4.2　 $(X,Y)\sim N(\mu_1,\mu_2;\sigma_1^2,\sigma_2^2;\rho)$. Then $\rho_{XY}=\rho$, and $X,Y$ are independent $\iff$ $X,Y$ are uncorrelated.

*Proof.*

$$
\begin{aligned} f(x,y)&=\frac{1}{2\pi\sigma_1\sigma_2\sqrt{1-\rho^2}}\exp\Big\{-\frac{1}{2(1-\rho^2)}\Big[\frac{(x-\mu_1)^2}{\sigma_1^2}-\frac{2\rho(x-\mu_1)(y-\mu_2)}{\sigma_1\sigma_2}+\frac{(y-\mu_2)^2}{\sigma_2^2}\Big]\Big\},\\ f_X(x)&=\frac1{\sqrt{2\pi}\sigma_1}\exp\Big[-\frac{(x-\mu_1)^2}{2\sigma_1^2}\Big],\qquad f_Y(y)=\frac1{\sqrt{2\pi}\sigma_2}\exp\Big[-\frac{(y-\mu_2)^2}{2\sigma_2^2}\Big]. \end{aligned}
$$

Then

$$
\begin{aligned} \rho_{XY}&=E\Big[\frac{(X-\mu_1)(Y-\mu_2)}{\sigma_1\sigma_2}\Big]=\int_{\mathbb R^2}\frac{x-\mu_1}{\sigma_1}\,\frac{y-\mu_2}{\sigma_2}f(x,y)\,dx\,dy\\ &=\frac{1}{2\pi\sqrt{1-\rho^2}}\int_{\mathbb R^2}uv\exp\Big[-\frac{1}{2(1-\rho^2)}(u^2-2\rho uv+v^2)\Big]du\,dv\\ &=\frac{(1-\rho^2)^{3/2}}{2\pi}\int_{\mathbb R^2}st\exp\Big[-\frac12(s^2-2\rho st+t^2)\Big]ds\,dt\\ &=\frac{(1-\rho^2)^{3/2}}{2\pi}\int_{-\infty}^{+\infty}\!\!\int_{-\infty}^{+\infty}st\exp\Big[-\frac12(s-\rho t)^2\Big]\exp\Big[-\frac12(1-\rho^2)t^2\Big]ds\,dt\\ &=\frac{(1-\rho^2)^{3/2}}{2\pi}\int_{-\infty}^{+\infty}t\exp\Big[-\frac12(1-\rho^2)t^2\Big]\Big(\int_{-\infty}^{+\infty}s\exp\Big[-\frac12(s-\rho t)^2\Big]ds\Big)dt . \end{aligned}
$$

It is easy to see that $\dfrac1{\sqrt{2\pi}}\displaystyle\int_{-\infty}^{+\infty}s\exp\Big[-\frac12(s-\rho t)^2\Big]ds=\rho t$ (treat $\rho t$ as $\mu$), so

$$
\begin{aligned} \text{LHS}&=\frac{(1-\rho^2)^{3/2}}{\sqrt{2\pi}}\int_{-\infty}^{+\infty}\rho t^2\exp\Big[-\frac12(1-\rho^2)t^2\Big]dt\\ &=\frac{\rho}{\sqrt{2\pi}}\int_{-\infty}^{+\infty}\big(\sqrt{1-\rho^2}\,t\big)^2\exp\Big[-\frac12\big(\sqrt{1-\rho^2}\,t\big)^2\Big]d\big(\sqrt{1-\rho^2}\,t\big)\\ &=\rho\cdot\frac1{\sqrt{2\pi}}\int_{-\infty}^{+\infty}r^2\exp\Big(-\frac{r^2}2\Big)dr, \end{aligned}
$$

$$
\begin{aligned} \int_{-\infty}^{+\infty}r^2\exp\Big(-\frac{r^2}2\Big)dr&=\int_{-\infty}^{+\infty}r\,d\Big[-\exp\Big(-\frac{r^2}2\Big)\Big]\\ &=r\Big[-\exp\Big(-\frac{r^2}2\Big)\Big]\Big|_{-\infty}^{+\infty}+\int_{-\infty}^{+\infty}\exp\Big(-\frac{r^2}2\Big)dr=0+\sqrt{2\pi}, \end{aligned}
$$

so $\rho_{XY}=\rho$.

We showed before that $\rho=0\iff X,Y$ are independent, so

$$
\rho=\rho_{XY}=0\iff X,Y\ \text{independent},\qquad\text{while }\rho_{XY}=0\iff X,Y\ \text{uncorrelated}.
$$

Proven! $\square$

## 3.2　Covariance Matrix

Let $\boldsymbol X=(X_1,\dots,X_n)$ be a random vector. If $\forall i$, $\exists\,\mu_i\overset{\text{def}}{=}EX_i$, we say the expectation of $\boldsymbol X$ exists,

$$
E\boldsymbol X\overset{\text{def}}{=}(EX_1,\dots,EX_n),\qquad\boldsymbol\mu\overset{\text{def}}{=}E\boldsymbol X=(\mu_1,\dots,\mu_n).
$$

If $\forall i,j$, $\exists\,EX_{ij}$, we say the expectation exists for the matrix with $X_{ij}$ as its $(i,j)$ element,

$$
Y=\begin{pmatrix}X_{11}&X_{12}&\cdots&X_{1n}\\ X_{21}&X_{22}&\cdots&X_{2n}\\ \vdots&\vdots&&\vdots\\ X_{m1}&X_{m2}&\cdots&X_{mn}\end{pmatrix}
$$

and

$$
EY\overset{\text{def}}{=}\begin{pmatrix}EX_{11}&\cdots&EX_{1n}\\ \vdots&&\vdots\\ EX_{m1}&\cdots&EX_{mn}\end{pmatrix}.
$$

Let $\boldsymbol a$ $(1\times n)$, $A$ $(k\times m)$, $B$ $(n\times j)$ be constant matrices. Then

$$
E(\boldsymbol a\boldsymbol X^{\mathsf T})=\boldsymbol aE\boldsymbol X^{\mathsf T},\quad (EY)^{\mathsf T}=E(Y^{\mathsf T}),\quad E(AY)=AE(Y),
$$

$$
E(YB)=E(Y)B,\quad E(AYB)=AE(Y)B .
$$

> **【Def 4.2】**
>
> Let $\boldsymbol X=(X_1,\dots,X_n)$. If $\exists\,\boldsymbol\mu=E\boldsymbol X$ and $\operatorname{var}(X_i)<\infty$, $\forall i$, then
> 
> $$\Sigma=E\big[(\boldsymbol X-\boldsymbol\mu)^{\mathsf T}(\boldsymbol X-\boldsymbol\mu)\big]=(\sigma_{ij})_{n\times n}$$
>
> is the **covariance matrix** of $\boldsymbol X$, and $\sigma_{ij}=\operatorname{cov}(X_i,X_j)$ is the covariance of $X_i$ and $X_j$. $\Sigma$ is a symmetric matrix. If $\det(\Sigma)=0$, $\Sigma$ is called **degenerate**.
>

> **【Thm 4.2 (properties of $\Sigma$)】**
>
> 1.  $\Sigma$ is a non-negative definite matrix;
>
> 2.  $\Sigma$ is degenerate $\iff$ there exist constants $a_1,\dots,a_n$, not all zero, such that $\sum_{i=1}^na_i(X_i-\mu_i)=0$ a.s.

*Proof.* Let $\boldsymbol a=(a_1,\dots,a_n)$ be an arbitrary constant vector,

$$
\begin{aligned} \boldsymbol a\Sigma\boldsymbol a^{\mathsf T}&=\sum_{i=1}^n\sum_{j=1}^na_ia_j\sigma_{ij} =\sum_{i=1}^n\sum_{j=1}^na_ia_jE\big[(X_i-\mu_i)(X_j-\mu_j)\big] =E\Big[\sum_{i=1}^n\sum_{j=1}^na_ia_j(X_i-\mu_i)(X_j-\mu_j)\Big]\\ &=E\Big\{\Big[\sum_{i=1}^na_i(X_i-\mu_i)\Big]^2\Big\}=\operatorname{var}\Big[\sum_{i=1}^na_i(X_i-\mu_i)\Big]\ge0 . \end{aligned}
$$

so $\Sigma$ is non-negative definite.

The condition for equality is $\operatorname{var}\big[\sum_{i=1}^na_i(X_i-\mu_i)\big]=0$ $\iff\exists\,\boldsymbol a\ne0$ s.t. $(\boldsymbol X-\boldsymbol\mu)\boldsymbol a^{\mathsf T}=0$ a.s., that is, $\sum_{i=1}^na_i(X_i-\mu_i)=0$ a.s. $\square$

When $\sum_{i=1}^na_i(X_i-\mu_i)=0$ a.s. holds, $X_1,X_2,\dots,X_n$ are called <u>linearly correlated</u>.

**Exercise 4.4** (1) The density function of $X$ is even, and $0< EX^2<\infty$. Prove: $|X|$ and $X$ are uncorrelated but not independent.

$$
\begin{aligned} &EX=\int_{-\infty}^{+\infty}xf(x)\,dx=0,\qquad E|X|=\int_{-\infty}^{+\infty}|x|f(x)\,dx=2\int_0^{+\infty}xf(x)\,dx,\\ &\sigma_X^2=\int_{-\infty}^{+\infty}x^2f(x)\,dx=2\int_0^{+\infty}x^2f(x)\,dx,\qquad\sigma_{|X|}^2=\sigma_X^2-(E|X|)^2,\\ &E(X|X|)=\int_{-\infty}^{+\infty}x|x|f(x)\,dx=0 . \end{aligned}
$$

so $\sigma_{X,|X|}=E(X|X|)-E(X)E|X|=0$ and $\rho_{X,|X|}=0$: they are uncorrelated. If they were independent, $f(x,y)=f_X(x)f_{|X|}(y)$,

$$
1=\int_{|x|=y}f(x,y)\,dx\,dy=0,\quad\text{contradiction}.
$$

\(2\) $\operatorname{cov}(X,Y)=0$. Prove $\rho(X+Y,X-Y)=\dfrac{\operatorname{var}(X)-\operatorname{var}(Y)}{\operatorname{var}(X)+\operatorname{var}(Y)}$.

$$
\begin{aligned} \rho(X+Y,X-Y)&=\frac{E\big((X+Y)(X-Y)\big)-E(X+Y)E(X-Y)}{\sqrt{\operatorname{var}(X+Y)\operatorname{var}(X-Y)}},\\ \operatorname{cov}(X,Y)&=E(XY)-(EX)(EY)=0,\\ \operatorname{var}(X+Y)&=E(X+Y)^2-\big(E(X+Y)\big)^2\\ &=EX^2+EY^2+2EXY-(EX)^2-(EY)^2-2EXEY\\ &=\operatorname{var}(X)+\operatorname{var}(Y),\\ \operatorname{var}(X-Y)&=E(X-Y)^2-(EX-EY)^2=\operatorname{var}(X)+\operatorname{var}(Y),\\ \rho(X+Y,X-Y)&=\frac{EX^2-EY^2-(EX)^2+(EY)^2}{\operatorname{var}(X)+\operatorname{var}(Y)}\\ &=\frac{\operatorname{var}(X)-\operatorname{var}(Y)}{\operatorname{var}(X)+\operatorname{var}(Y)} . \end{aligned}
$$

Proven!

## 4　Conditional Expectation and Entropy

## 4.1　Definition of Conditional Expectation

Let the random vector $(X,Y)$ have a joint density $f(x,y)$, and let $f_Y(y)=\int_{-\infty}^{+\infty}f(x,y)\,dx$ be the marginal density of $Y$. Where $f_Y(y)>0$, i.e. for every such $y$, given $Y=y$, $X$ has the conditional density

$$
f_{X|Y}(x|y)=\frac{f(x,y)}{f_Y(y)},\qquad x\in\mathbb R.
$$

The conditional density is the density function, under the condition $Y=y$, of the random variable $X$. So as long as $E(|X|\,|\,Y=y)\overset{\text{def}}{=}\int_{-\infty}^{+\infty}|x|f_{X|Y}(x|y)\,dx<\infty$, we can define, under the condition $Y=y$, the expectation of $X$,

$$
m(y)\overset{\text{def}}{=}\int_{-\infty}^{+\infty}xf_{X|Y}(x|y)\,dx .
$$

$m(y)$ is the <u>conditional expectation</u> when $Y=y$ of $X$, and so $m(Y)$ is, given $Y$, the <u>conditional expectation</u> of $X$.

If $(X,Y)$ is a discrete random vector with probability distribution $p_{ij}=P(X=x_i,Y=y_j)>0$, $i,j=1,2,\dots$, then $Y$ has the marginal distribution

$$
P(Y=y_j)=\sum_{i=1}^\infty p_{ij}.
$$

For a fixed $Y=y_j$, $X$ has the fixed conditional distribution

$$
P(X=x_i\mid Y=y_j)=\frac{P(X=x_i,Y=y_j)}{P(Y=y_j)}=\frac{p_{ij}}{\sum_{i=1}^\infty p_{ij}}=\frac{p_{ij}}{q_j}.
$$

So as long as $E(|X|\,|\,Y=y_j)\overset{\text{def}}{=}\sum_{i=1}^\infty|x_i|P(X=x_i\mid Y=y_j)<\infty$, we define, under the condition $Y=y_j$, the expectation of $X$ as

$$
m(y_j)\overset{\text{def}}{=}E(X\mid Y=y_j)=\sum_{i=1}^\infty x_iP(X=x_i\mid Y=y_j).
$$

It is not hard to see that $m(Y)$ is also a random variable (since it is a function of a random variable).

> **【Def 5.1】**
>
> Let $(X,Y)$ be a random vector with $E|X|<\infty$. If $m(y)$ is, under the condition $Y=y$, the expectation of $X$, $m(y)=E(X\mid Y=y)$, then $m(Y)$ is called, given $Y$, the expectation of $X$, or **conditional expectation** for short, and is written $E(X\mid Y)$.

To compute the conditional expectation $E(X\mid Y)$, we need to compute $m(y)=E(X\mid Y=y)$.

Since $E(\cdot\mid Y=y)$ means taking the expectation given the condition $Y=y$ (that is, under a new condition; it is still an expectation), $E(\cdot\mid Y=y)$ has the same properties as $E(\cdot)$.

**Example 1** 5.1　 The environment index $Y$ of a computer's operating conditions follows the $\Gamma(\alpha,\beta)$ distribution, with probability density $f_Y(y)=\dfrac{\beta^\alpha}{\Gamma(\alpha)}y^{\alpha-1}e^{-\beta y}$, $y>0$. Given $Y=y$, the computer's lifetime $X\sim\mathcal E(y)$. Compute the conditional expectations $E(X\mid Y)$ and $E(Y\mid X)$.

*Solution.*

$$
f_{X|Y}(x|y)=ye^{-xy}=\frac{f(x,y)}{f_Y(y)},\quad x>0,\qquad\text{hence}\quad f(x,y)=\frac{\beta^\alpha y^\alpha}{\Gamma(\alpha)}e^{-(\beta+x)y},\quad x,y>0 .
$$

$$
\begin{aligned} E(X\mid Y=y)&=\int_0^\infty xf_{X|Y}(x|y)\,dx=\int_0^\infty xye^{-xy}\,dx\\ &\overset{xy=t}{=}\frac1y\int_0^\infty te^{-t}\,dt=\frac1y\Big[t(-e^{-t})\Big|_0^\infty+\int_0^\infty e^{-t}\,dt\Big]=\frac1y , \end{aligned}
$$

so $E(X\mid Y)=\dfrac1Y$.

$$
\begin{aligned} f_X(x)&=\int_{\mathbb R}f(x,y)\,dy=\int_0^\infty\frac{\beta^\alpha y^\alpha}{\Gamma(\alpha)}e^{-(\beta+x)y}\,dy \overset{(\beta+x)y=s}{=}\frac{\beta^\alpha}{(\beta+x)^{\alpha+1}}\int_0^\infty\frac{s^\alpha e^{-s}}{\Gamma(\alpha)}\,ds\\ &=\frac{\beta^\alpha}{(\beta+x)^{\alpha+1}}\frac{\Gamma(\alpha+1)}{\Gamma(\alpha)}=\frac{\alpha\beta^\alpha}{(\beta+x)^{\alpha+1}} . \end{aligned}
$$

$$
f_{Y|X}(y|x)=\frac{f(x,y)}{f_X(x)}=\frac{\frac{\beta^\alpha y^\alpha}{\Gamma(\alpha)}e^{-(\beta+x)y}}{\frac{\alpha\beta^\alpha}{(\beta+x)^{\alpha+1}}} =\frac{(\beta+x)^{\alpha+1}y^\alpha e^{-(\beta+x)y}}{\Gamma(\alpha+1)},\qquad y,x>0,
$$

Then

$$
\begin{aligned} E(Y\mid X=x)&=\int_0^\infty y\cdot\frac{(\beta+x)^{\alpha+1}y^\alpha e^{-(\beta+x)y}}{\Gamma(\alpha+1)}\,dy \overset{v=(\beta+x)y}{=}\frac1{\beta+x}\int_0^\infty\frac{v^{\alpha+1}e^{-v}}{\Gamma(\alpha+1)}\,dv\\ &=\frac1{\beta+x}\frac{\Gamma(\alpha+2)}{\Gamma(\alpha+1)}=\frac{\alpha+1}{\beta+x}, \end{aligned}
$$

so $E(Y\mid X)=\dfrac{\alpha+1}{\beta+X}$.

**Example 2** 5.2　 $(X,Y)\sim N(\mu_1,\mu_2;\sigma_1^2,\sigma_2^2;\rho)$. Find $E(X\mid Y)$ and $E(Y\mid X)$.

*Solution.* It is easy to get $X\sim N(\mu_1,\sigma_1^2)$ and $Y\sim N(\mu_2,\sigma_2^2)$. Then

$$
\begin{aligned} f_{X|Y}(x|y)&=\frac{f(x,y)}{f_Y(y)} =\frac{\frac{1}{2\pi\sigma_1\sigma_2\sqrt{1-\rho^2}}\exp\Big\{-\frac{1}{2(1-\rho^2)}\Big[\frac{(x-\mu_1)^2}{\sigma_1^2}-\frac{2\rho(x-\mu_1)(y-\mu_2)}{\sigma_1\sigma_2}+\frac{(y-\mu_2)^2}{\sigma_2^2}\Big]\Big\}} {\frac{1}{\sqrt{2\pi}\sigma_2}\exp\Big[-\frac{(y-\mu_2)^2}{2\sigma_2^2}\Big]}\\ &=\frac{1}{\sqrt{2\pi}\,\sigma_1\sqrt{1-\rho^2}}\exp\Big\{-\frac{1}{2(1-\rho^2)}\Big[\frac{(x-\mu_1)^2}{\sigma_1^2}-\frac{2\rho(x-\mu_1)(y-\mu_2)}{\sigma_1\sigma_2}+\frac{\rho^2(y-\mu_2)^2}{\sigma_2^2}\Big]\Big\}\\ &=\frac{1}{\sqrt{2\pi}\,\sigma_1\sqrt{1-\rho^2}}\exp\Big\{-\frac{1}{2(1-\rho^2)\sigma_1^2}\Big[(x-\mu_1)-\frac{\sigma_1\rho(y-\mu_2)}{\sigma_2}\Big]^2\Big\}. \end{aligned}
$$

Then, under the condition $Y=y$,

$$
X\mid Y=y\sim N\Big(\mu_1+\rho\frac{\sigma_1}{\sigma_2}(y-\mu_2),\ (1-\rho^2)\sigma_1^2\Big),
$$

so $E(X\mid Y=y)=\mu_1+\rho\dfrac{\sigma_1}{\sigma_2}(y-\mu_2)$, that is, $E(X\mid Y)=\mu_1+\rho\dfrac{\sigma_1}{\sigma_2}(Y-\mu_2)$. Likewise $E(Y\mid X)=\mu_2+\rho\dfrac{\sigma_2}{\sigma_1}(X-\mu_1)$.

## 4.2　Properties of Conditional Expectation

> **【Thm 5.1】**
>
> Let $X,Y$ be random variables, $g(x)$ and $h(y)$ real functions, $E|g(X)|<\infty$, and let $X_1,\dots,X_n$ have finite expectations.
>
> 1.  $E\Big(c_0+\sum_{j=1}^nc_jX_j\,\Big|\,Y\Big)=c_0+\sum_{j=1}^nc_jE(X_j\mid Y)$;
>
> 2.  $E[h(Y)g(X)\mid Y]=h(Y)E[g(X)\mid Y]$;
>
> 3.  when $X,Y$ are independent, $E(g(X)\mid Y)=Eg(X)$;
>
> 4.  $E[E(g(X)\mid Y)]=E(g(X))$.

Below we prove (4) only for the case where $(X,Y)$ has a joint density $f(x,y)$.

*Proof.*

$$
\begin{aligned} E(g(X)\mid Y=y)&=\int_{\mathbb R}g(x)\frac{f(x,y)}{f_Y(y)}\,dx,\\ E[E(g(X)\mid Y)]&=\int_{\mathbb R}E(g(X)\mid Y=y)f_Y(y)\,dy=\int_{\mathbb R^2}g(x)f(x,y)\,dx\,dy=E(g(X)). \end{aligned}
$$

Proven! $\square$

\# Next we consider the relation between conditional probability and conditional expectation. Let $A$ be a random event, $X$ a random variable, and consider the conditional probability $P(A\mid X)$. $P(\cdot\mid X=x)$ is the probability under the condition $X=x$, so

$$
P(A\mid X=x)=E(I_A\mid X=x),\qquad\text{hence}\quad P(A\mid X)=E(I_A\mid X),
$$

so $E[P(A\mid X)]=E[E(I_A\mid X)]=EI_A=P(A)$.#

**Example 3** 5.3 (continuing Example 5.1)　 We have $E(X)=E[E(X\mid Y)]$. By Example 5.1, $E(X\mid Y)=Y^{-1}$, so

$$
E(X)=E(Y^{-1})=\int_0^\infty y^{-1}\frac{\beta^\alpha y^{\alpha-1}}{\Gamma(\alpha)}e^{-\beta y}\,dy=\frac{\beta\Gamma(\alpha-1)}{\Gamma(\alpha)} =\begin{cases}\dfrac{\beta}{\alpha-1},&\alpha>1,\\[4pt] \infty,&\alpha\in(0,1].\end{cases}
$$

because $\Gamma(\alpha-1)=\int_0^\infty t^{\alpha-2}e^{-t}\,dt=\infty$ when $\alpha\le1$. This shows that the smaller $EY=\dfrac\alpha\beta$ is, the larger the computer's average lifetime $EX$.

**Example 4** 5.4　 The total number of customers $N$ at a supermarket on a Sunday follows the Poisson distribution $P(\lambda)$. Suppose the customers' spending amounts are i.i.d. and independent of $N$, and let $S$ be the day's total revenue. Given that the average spending per customer is $\mu$, find $E(S\mid N)$ and $E(S)$.

*Solution.*

$$
E(S\mid N=k)=E(X_1+\dots+X_k\mid N=k)=E(X_1+\dots+X_k)=k\mu ,
$$

so $E(S\mid N)=N\mu$, and $E(S)=E[E(S\mid N)]=E[\mu N]=\lambda\mu$.

**Example 5** 5.5 (radioactive emission of $\alpha$ particles)　 The observation time $T$ is a random variable, with $\mu=ET$. Suppose that within $(0,t)$ the observed polonium emits a number of $\alpha$ particles, $N(t)$, that follows the Poisson distribution $P(t\lambda)$. How many $\alpha$ particles do we expect to observe?

*Solution.* $E(N\mid T)=\lambda T$, so $E(N)=E[E(N\mid T)]=E[\lambda T]=\lambda ET=\lambda\mu$. Within $(0,T]$, this is the expected number of $\alpha$ particles observed.

**Example 6** 5.6　 $X,Y$ are random variables and $h(x)$ is a real function. If $EX^2<\infty$ and $E[h^2(Y)]<\infty$, then

$$
E[(X-E(X\mid Y))h(Y)]=0 .
$$

*Proof.*

$$
\begin{aligned} E[(X-E(X\mid Y))h(Y)]&=E[Xh(Y)]-E[E(X\mid Y)h(Y)]=E[Xh(Y)]-E[E(Xh(Y)\mid Y)]\\ &=E[Xh(Y)]-E[Xh(Y)]=0 . \end{aligned}
$$

Proven. (Here $E|Xh(Y)|\le\sqrt{EX^2Eh^2(Y)}<\infty$, by the inner-product inequality.) $\square$

**Example 7** 5.7 (<u>the best-prediction problem</u>)　 $EX^2<\infty$ and $m(Y)=E(X\mid Y)$. Then for any real function $g(y)$,

$$
E[X-m(Y)]^2\le E[X-g(Y)]^2,
$$

with equality if and only if $g(Y)=m(Y)$ a.s.

*Proof.* (1) When $Eg^2(Y)=\infty$: from $b^2\le2(a-b)^2+2a^2$ $\iff(4a^2-4ab+b^2)\ge0$, we get

$$
\infty=Eg^2(Y)\le2E[X-g(Y)]^2+2EX^2,
$$

so $E[X-g(Y)]^2=\infty$, and the claim holds.

(2) When $Eg^2(Y)<\infty$: the inner-product inequality

$$
[E(X\mid Y=y)]^2\le E(X^2\mid Y=y)
$$

(from $|E(XY)|\le\sqrt{EX^2EY^2}\Rightarrow|E(X)|\le\sqrt{EX^2E1^2}$) gives $[E(X\mid Y)]^2\le E(X^2\mid Y)$, that is, $m^2(Y)\le E(X^2\mid Y)$,

$$
E[m^2(Y)]\le E\big(E(X^2\mid Y)\big)\Rightarrow Em^2(Y)\le EX^2<\infty .
$$

Let $h(Y)=m(Y)-g(Y)$. Then

$$
Eh^2(Y)=Em^2(Y)+Eg^2(Y)-2Em(Y)g(Y),
$$

so $Eh^2(Y)<\infty$.

$$
\begin{aligned} E[X-g(Y)]^2&=E[X-m(Y)+m(Y)-g(Y)]^2\\ &=E[X-m(Y)]^2+E[m(Y)-g(Y)]^2+2E[(X-m(Y))h(Y)]\\ &=E[X-m(Y)]^2+Eh^2(Y)+2E[(X-E(X\mid Y))h(Y)]\\ &=E[X-m(Y)]^2+Eh^2(Y)+2E[Xh(Y)-E(Xh(Y)\mid Y)]\\ &=E[X-m(Y)]^2+Eh^2(Y)+2E[Xh(Y)]-2E[Xh(Y)]\\ &=E[X-m(Y)]^2+Eh^2(Y)\ge E[X-m(Y)]^2 . \end{aligned}
$$

The necessary and sufficient condition for equality is $h(Y)=0$ a.s. $\iff m(Y)=g(Y)$ a.s. $\square$

Since $E[X-m(Y)]^2\le E[X-g(Y)]^2$, where $g(Y)$ is a prediction, given $Y$, of $X$ and $E[X-g(Y)]^2$ is its variance, $m(Y)$ is the prediction with the smallest variance among all predictions. $m(Y)$ is therefore called the **best predictor** of $X$.

**Example 8** 5.8　 $(X,Y)\sim N(\mu_1,\mu_2;\sigma_1^2,\sigma_2^2;\rho)$. From Example 5.2 we get

$$
m(Y)=E(X\mid Y)=\mu_1+\frac{\rho\sigma_1}{\sigma_2}(Y-\mu_2),
$$

which is a linear combination of $Y$, and hence a linear predictor of $X$. So for the normal distribution, the best predictor $=$ the best linear predictor.

**Example 9** 5.9　 $(X,Y)$ follows a bivariate normal distribution and $E(X\mid Y)=\mu$ (a constant). Prove that $X,Y$ are independent.

*Proof.* $E(E(X\mid Y))=EX=\mu$ and $E(X-\mu\mid Y)=E(X\mid Y)-\mu=0$, so

$$
\begin{aligned} &YE(X-\mu\mid Y)=E((X-\mu)Y\mid Y)=Y\times0=0,\\ &E(YE(X-\mu\mid Y))=E(E((X-\mu)Y\mid Y))=E((X-\mu)Y)=0,\\ &\operatorname{cov}(X,Y)=EXY-\mu EY=E(XY-\mu Y)=E((X-\mu)Y)=0, \end{aligned}
$$

so $\rho=0$, and hence they are independent. $\square$

Next we introduce a useful formula for computing conditional expectations.

> **【Thm 5.2】**
>
> $P(A)>0$ and $X$ is a **non-negative** random variable,
> 
> $$E(X\mid A)=\frac{E(XI[A])}{P(A)} .$$
>

*Proof.*

$$
\begin{aligned} E(X\mid A)&=\int_0^\infty P(X>x\mid A)\,dx=\frac1{P(A)}\int_0^\infty P(\{X>x\}\cap A)\,dx\\ &=\frac1{P(A)}\int_0^\infty P(XI[A]>x)\,dx=\frac{E(XI[A])}{P(A)} . \end{aligned}
$$

Here we use the result of Problem 4.26. $\square$

**Problem 4.26** Let $F(x)$ be the distribution function of a non-negative random variable $X$. (1) $E(X)=\int_0^\infty[1-F(x)]\,dx$; (2) $E(X^\alpha)=\int_0^\infty\alpha x^{\alpha-1}(1-F(x))\,dx$.

Prove (2) directly:

*Proof.*

$$
\begin{aligned} E(X^\alpha)&=\int_{x=0}^{x=\infty}x^\alpha\,dF(x)=-\int_{x=0}^{x=\infty}x^\alpha\,d[1-F(x)] =\int_{x=\infty}^{x=0}x^\alpha\,d[1-F(x)]\\ &=x^\alpha(1-F(x))\Big|_{x=\infty}^{x=0}-\int_{x=\infty}^{x=0}\alpha x^{\alpha-1}[1-F(x)]\,dx =\int_0^\infty\alpha x^{\alpha-1}[1-F(x)]\,dx . \end{aligned}
$$

Proven. $\square$

> **【Cor 5.3】**
>
> $P(A)>0$ and $E(X\mid A)$ exists, then
> 
> $$E(X\mid A)=\frac{E(XI[A])}{P(A)} .$$
>

*Proof.* Define, for $X$, the positive part $X^+$ and the negative part $X^-$:

$$
X^+=\begin{cases}X,&X\ge0,\\0,&X<0,\end{cases}\qquad X^-=\begin{cases}|X|,&X<0,\\0,&X\ge0,\end{cases}
$$

Then $X\equiv X^+-X^-$,

$$
\begin{aligned} E(X\mid A)&=E(X^+\mid A)-E(X^-\mid A)=\frac{E(X^+I[A])}{P(A)}-\frac{E(X^-I[A])}{P(A)}\\ &=\frac{E\big((X^+-X^-)I[A]\big)}{P(A)}=\frac{E(XI[A])}{P(A)} . \end{aligned}
$$

Proven! $\square$

**Example 10** 5.10　 $X\sim\mathcal E(\lambda)$. For $a>0$, prove $E(X-a\mid X>a)=EX$.

*Proof.*

$$
E(X-a\mid X>a)=\frac{E\big((X-a)I[\{X>a\}]\big)}{P(X>a)},\qquad (X-a)I[\{X>a\}]=\begin{cases}X-a,&X>a,\\0,&X\le a.\end{cases}
$$

Since $X\sim\mathcal E(\lambda)$,

$$
\begin{aligned} E\big((X-a)I[\{X>a\}]\big)&=\int_a^{+\infty}(x-a)f(x)\,dx=\int_a^{+\infty}(x-a)\lambda e^{-\lambda x}\,dx\\ &=\frac1\lambda\Big(\int_{\lambda a}^\infty te^{-t}\,dt\Big)-ae^{-\lambda a} =\frac1\lambda\Big(-te^{-t}\Big|_{\lambda a}^\infty+\int_{\lambda a}^\infty e^{-t}\,dt\Big)-ae^{-\lambda a}\\ &=\frac1\lambda\big(\lambda ae^{-\lambda a}+e^{-\lambda a}\big)-ae^{-\lambda a}=\frac1\lambda e^{-\lambda a}, \end{aligned}
$$

$P(X>a)=e^{-\lambda a}$, and $E(X-a\mid X>a)=\dfrac1\lambda=EX$. $\square$

This actually proves the memorylessness of the exponential distribution.

## 4.3　Entropy of a Probability Distribution

Two experiments: (1) toss a fair coin and observe whether it lands heads up; (2) pick one card from a 54-card deck and observe whether it is the ace of clubs. The uncertainty of experiment (1) is clearly greater than that of experiment (2).

**Entropy**: a quantity describing the uncertainty of a random phenomenon, proposed by the American mathematician Shannon.

**1. Entropy of a discrete distribution**

An experiment $S$ has $n$ possible outcomes, and the $j$-th outcome occurs with probability $p_j$, so $p_1,\dots,p_n$ is a discrete probability distribution. The entropy of the experiment $S$, or of the probability distribution $(p_1,\dots,p_n)$, is defined as

$$
H(S)=H(\alpha)=-\sum_{j=1}^np_j\ln p_j ,
$$

with the convention $0\cdot\ln0=0$.

By this definition: (1) toss a fair coin and observe whether it lands heads up; (2) pick one card from a 54-card deck and observe whether it is the ace of clubs.

The probability distribution of experiment (1) is $\alpha_1=(\frac12,\frac12)$,

$$
H(\alpha_1)=-\Big(\frac12\ln\frac12+\frac12\ln\frac12\Big)=\ln2=0.6931 .
$$

The probability distribution of experiment (2) is $\alpha_2=(\frac1{54},\frac{53}{54})$,

$$
H(\alpha_2)=-\Big(\frac1{54}\ln\frac1{54}+\frac{53}{54}\ln\frac{53}{54}\Big)=0.0922 .
$$

$H(\alpha_2)< H(\alpha_1)$, so experiment (1) has higher uncertainty.

(3) Roll a fair die and let $X$ be the number of pips. The probability distribution of $X$ is $\beta=(\frac16,\frac16,\frac16,\frac16,\frac16,\frac16)$, with entropy $H(\beta)=-\sum_{j=1}^6\frac16\ln\frac16=1.7918$.

(4) Pick one card from a 54-card deck, with $X=j$ meaning that the $j$-th card is drawn. The probability distribution of $X$ is $\gamma=(\frac1{54},\dots,\frac1{54})$, with entropy $H(\gamma)=\ln54=3.9890$.

$H(\alpha_1)< H(\beta)< H(\gamma)$ (the number of equally likely outcomes increases $\longrightarrow$), which also agrees with what we require of uncertainty.

In the classical (equally likely) model, the more equally likely outcomes an experiment has, the greater the uncertainty and the greater the entropy.

From the definition of entropy $H(S)=H(\alpha)=-\sum_{j=1}^np_j\ln p_j$:

1.  $H(\alpha)=0\iff\exists\,p_j=1$; in all other cases the entropy is greater than zero;

2.  $H(\alpha)$ is a continuous function of $\alpha$;

3.  in the classical model, the more equally likely outcomes an experiment has, the greater the uncertainty and the greater the entropy;

4.  when $p_j=\frac1n$, $H(\alpha)$ reaches its maximum value $\ln n$, so the classical model has the maximum entropy;

5.  if the experiments $S_1,S_2$ are mutually independent, the entropy of the joint experiment $S_1S_2$ satisfies $H(S_1S_2)=H(S_1)+H(S_2)$.

**2. Entropy of a continuous distribution**

Let a random variable $X$ have probability density $f(x)$. Then

$$
H(X)=-\int_{-\infty}^\infty f(x)\ln f(x)\,dx
$$

is called the entropy of $X$. If $(X,Y)$ has joint density $f(x,y)$,

$$
H(X,Y)=-\int_{-\infty}^{+\infty}\!\!\int_{-\infty}^{+\infty}f(x,y)\ln f(x,y)\,dx\,dy .
$$

Let $D=\{x\mid f(x)>0\}$. Properties of the entropy of continuous random variables:

1.  when $m(D)=\int_Ddx<\infty$, the uniform distribution on $D$ has the largest entropy, $H(X)_{\max}\big|_{m(D)<\infty}=\ln m(D)$;

2.  when $D=(-\infty,\infty)$ and $\operatorname{var}(X)=\sigma^2<\infty$, the normal distribution has the largest entropy, $H(X)_{\max}\big|_{D=\mathbb R,\ \operatorname{var}(X)<\infty}=\ln\sqrt{2\pi e\sigma^2}$;

3.  when $D=(0,\infty)$ and $E(X)=\mu$, the exponential distribution has the largest entropy, $H(X)_{\max}\big|_{D=\mathbb R^+,\ EX=\mu}=\ln(\mu e)$;

4.  when $X,Y$ are independent, $H(X,Y)=H(X)+H(Y)$.

**Exercise 4.5**

\(1\) If $E|X|<\infty$, prove: (a) $|E(X\mid Y)|\le E(|X|\,|\,Y)$; (b) $[E(X\mid Y)]^2\le E(X^2\mid Y)$.

*Proof.* (1.a)

$$
\begin{aligned}|E(X_+-X_-\mid Y)|&=|E(X_+\mid Y)-E(X_-\mid Y)|\le|E(X_+\mid Y)|+|E(X_-\mid Y)|\\&=E(X_++X_-\mid Y)=E(|X|\,|\,Y).\end{aligned}
$$

(1.b) $E(X\cdot1\mid Y)\le\sqrt{E(X^2\mid Y)E(1^2\mid Y)}=\sqrt{E(X^2\mid Y)}$, so $[E(X\mid Y)]^2\le E(X^2\mid Y)$. $\square$

\(2\) For a discrete random vector, prove $E[E(g(X)\mid Y)]=Eg(X)$.

*Proof.*

$$
E(g(X)\mid Y=y)=\sum_{i=1}^ng(x_i)P(X=x_i\mid Y=y)=\sum_{i=1}^ng(x_i)\frac{P(X=x_i,Y=y)}{P(Y=y)},
$$

$$
\begin{aligned} E[E(g(X)\mid Y)]&=\sum_{j=1}^mP(Y=y_j)\cdot\sum_{i=1}^ng(x_i)\frac{P(X=x_i,Y=y_j)}{P(Y=y_j)}\\ &=\sum_{i=1}^ng(x_i)\Big(\sum_{j=1}^mP(X=x_i,Y=y_j)\Big)\\ &=\sum_{i=1}^ng(x_i)P(X=x_i)=E(g(X)). \end{aligned}
$$

Proven! $\square$

\(3\) $X,Y$ are independent, $X\sim\mathcal E(\lambda)$, $Y\sim\mathcal E(\mu)$. Find $E(X\mid X< Y)$.

$$
\begin{aligned} &f_{Y>X}(x,y)=\frac{f(x,y)}{\iint_{x< y}f(x,y)\,dx\,dy},\\ &\iint_{x< y}f(x,y)\,dx\,dy=\int_0^\infty dx\int_x^\infty\lambda e^{-\lambda x}\mu e^{-\mu y}\,dy=\int_0^\infty e^{-\mu x}\lambda e^{-\lambda x}\,dx=\frac{\lambda}{\lambda+\mu}, \end{aligned}
$$

so $f_{Y>X}(x,y)=(\lambda+\mu)\mu e^{-\lambda x-\mu y}$, $y>x$.

$$
\begin{aligned} E(X\mid X< Y)&=\int_0^\infty dx\int_x^\infty xf_{Y>X}(x,y)\,dy=\int_0^\infty\!\!\int_x^\infty(\lambda+\mu)\mu xe^{-\lambda x}e^{-\mu y}\,dy\,dx\\ &=\int_0^\infty(\lambda+\mu)xe^{-(\lambda+\mu)x}\,dx=\frac1{\lambda+\mu}\int_0^\infty te^{-t}\,dt=\frac1{\lambda+\mu}. \end{aligned}
$$

**Chapter 5: Characteristic Functions and Probability Limit Theorems**

## 5　Probability Generating Functions

In this section all random variables are discrete random variables taking non-negative integer values.

For a random variable $X$ and $s\in[-1,1]$, the random variable $s^X$ has absolute value $|s^X|\le1$ [define $0^0=1$], so we can define

$$
g(s)=E(s^X)=\sum_{j=0}^\infty s^jP(X=j),\qquad s\in[-1,1].
$$

> **【Def 1.1】**
>
> The function
> 
> $$g(s)=E(s^X)=\sum_{j=0}^\infty s^jP(X=j),\qquad s\in[-1,1]$$
>
> is called the **probability generating function** of $X$, or <u>generating function</u> for short.
>

Since $g(s)$ is <u>absolutely convergent</u> on $[-1,1]$ (easy to prove), we obtain its properties:

> **【Thm 1.1】**
>
> If $g(s)$ is the generating function of $X$, then:
>
> 1.  $P(X=k)=\dfrac1{k!}g^{(k)}(0)$, $k=0,1,\dots$;
>
> 2.  $EX=g'(1)$;
>
> 3.  if $EX<\infty$, $\operatorname{var}(X)=g''(1)+g'(1)-(g'(1))^2$;
>
> 4.  if $X_1,\dots,X_n$ are mutually independent and $g_i(s)=Es^{X_i}$ is the generating function of $X_i$, then $Y=X_1+\dots+X_n$ has the generating function
> 
> $$g_Y(s)=g_1(s)g_2(s)\cdots g_n(s),\qquad s\in[-1,1].$$
>

*Proof.* (1) easy to prove!

\(2\) $g'(1)=\sum_{j=0}^\infty jP(X=j)=EX$.

\(3\) $g''(1)=\sum_{j=0}^\infty j(j-1)P(X=j)=EX^2-EX$, and $\operatorname{var}(X)=EX^2-(EX)^2=g''(1)+g'(1)-(g'(1))^2$.

\(4\) $g_Y(s)=Es^Y=Es^{X_1}s^{X_2}\cdots s^{X_n}=Es^{X_1}\cdots Es^{X_n}=g_1(s)\cdots g_n(s)$. $\square$

Conclusion (1) says that the generating function and the probability distribution determine each other uniquely.

Below are the generating functions of some common distributions.

**Example 1** 1.1　 If $X\sim B(n,p)$, $P(X=k)=C_n^kp^k(1-p)^{n-k}$,

$$
g(s)=\sum_{j=0}^\infty s^jP(X=j)=\sum_{j=0}^ns^jC_n^jp^j(1-p)^{n-j}=\sum_{j=0}^nC_n^j(ps)^jq^{n-j}=(q+sp)^n .
$$

Moreover, let $X_1,\dots,X_m$ be mutually independent with $X_i\sim B(n_i,p)$. Then for $Y=X_1+\dots+X_m$,

$$
g_Y(s)=(q+sp)^{n_1}(q+sp)^{n_2}\cdots(q+sp)^{n_m}\overset{N=n_1+\dots+n_m}{=}(q+sp)^N .
$$

**Example 2** 1.2　 If $X\sim P(\lambda)$, then $P(X=k)=\dfrac{\lambda^k}{k!}e^{-\lambda}$, so

$$
g(s)=\sum_{j=0}^\infty s^j\frac{\lambda^j}{j!}e^{-\lambda}=\sum_{j=0}^\infty\frac{(s\lambda)^j}{j!}e^{-s\lambda}e^{(s-1)\lambda}=e^{\lambda(s-1)} .
$$

Moreover, let $X_1,\dots,X_m$ be mutually independent with $X_i\sim P(\lambda_i)$. Then for $Y=X_1+\dots+X_m$,

$$
g_Y(s)=e^{(\lambda_1+\dots+\lambda_m)(s-1)}\overset{\Lambda=\lambda_1+\dots+\lambda_m}{=}e^{\Lambda(s-1)} .
$$

**Example 3** 1.3　 Geometric distribution $P(X=j)=pq^{j-1}$, $j=1,2,\dots$, so

$$
g(s)=\sum_{j=1}^\infty s^jpq^{j-1}=\frac pq\sum_{j=1}^\infty(qs)^j=\frac pq\cdot\frac{qs}{1-qs}=\frac{ps}{1-qs} .
$$

Moreover, let $X_1,\dots,X_m$ be mutually independent with $X_i\sim G(p)$. Then for $Y=X_1+\dots+X_m$, $g_Y(s)=\Big(\dfrac{ps}{1-qs}\Big)^m$.

Expanding $g_Y(s)=\Big(\dfrac{ps}{1-qs}\Big)^m$ in a Taylor series, we get

$$
g_m(s)=(sp)^m\sum_{j=0}^\infty\frac{m(m+1)\cdots(m+j-1)}{j!}(sq)^j =(sp)^m\sum_{j=0}^\infty C_{m+j-1}^{m-1}(sq)^j=\sum_{k=m}^\infty C_{k-1}^{m-1}p^mq^{k-m}s^k ,
$$

which gives the **Pascal distribution**

$$
P(S_m=k)=C_{k-1}^{m-1}p^mq^{k-m},
$$

$S_m$ is, when each shot hits with probability $p$, the total number of shots when the $m$-th hit occurs.

**Example 4** 1.4　 Roll three dice. What is the probability that the sum of the pips is 9? Let $X_i$ be the number of pips on the $i$-th die and $Y=X_1+X_2+X_3$, with $g_1(s)=\frac16(s+s^2+\dots+s^6)=g_2(s)=g_3(s)$.

$$
g_Y(s)=g_1(s)g_2(s)g_3(s)=\frac1{6^3}(s+\dots+s^6)^3=\frac{s^3}{6^3}\frac{(1-s^6)^3}{(1-s)^3} =\frac1{6^3}s^3(1-3s^6+3s^{12}-s^{18})\sum_{k=0}^\infty C_{k+2}^2s^k .
$$

Taylor expansion:

$$
\frac1{(1-s)^3}=\frac1{2!}\frac{d^2}{ds^2}\Big(\frac1{1-s}\Big)=\frac1{2!}\frac{d^2}{ds^2}\Big(\sum_{j=0}^\infty s^j\Big)=\sum_{j=0}^\infty\frac{(j+1)(j+2)}{2!}s^j=\sum_{k=0}^\infty C_{k+2}^2s^k .
$$

The coefficient of $s^9$ is

$$
P(Y=9)=\frac1{6^3}\big(C_{6+2}^2-3C_{0+2}^2\big)=\frac{25}{216} .
$$

**Exercise 5.1** $p=(1-q)\in(0,1)$, the logarithmic distribution

$$
P(X=k)=-\frac{q^k}{k\ln p},\qquad k=1,2,\dots
$$

Verify that its generating function is $g(s)=\dfrac{\ln(1-qs)}{\ln p}$ and its expectation is $EX=\dfrac{-q}{p\ln p}$.

*Proof.*

$$
g(s)=\sum_{j=1}^\infty s^j\cdot\Big(-\frac{q^j}{j\ln p}\Big)=\sum_{j=1}^\infty-\frac{(qs)^j}{j\ln(1-qs)}\cdot\frac{\ln(1-qs)}{\ln p}=\frac{\ln(1-qs)}{\ln p},
$$

$$
EX=g'(1)=-\frac{q}{(1-qs)\ln p}\Big|_{s=1}=-\frac{q}{p\ln p}.
$$

Proven! $\square$

## 6　Characteristic Functions

## 6.1　Characteristic Function of a Random Variable

We first introduce complex-valued random variables and their expectations.

> **【Def 2.1】**
>
> If $\xi,\eta$ are random variables, then $Z=\xi+i\eta$ is a **complex random variable**, and $EZ\overset{\text{def}}{=}E\xi+iE\eta$.

We can define

$$
\phi(t)\overset{\text{def}}{=}Ee^{itX}=E\cos(tX)+iE\sin(tX),\qquad t\in\mathbb R.
$$

> **【Def 2.2】**
>
> $\phi(t)$ is called the **characteristic function** of $X$, $\phi(t)=Ee^{itX}$.

> **【Thm 2.1 (inversion formula)】**
>
> If $\phi(t)$ is the characteristic function of $X$ and $F(x)$ is the distribution function of $X$, and $F(x)$ is continuous at $a,b$, then
> 
> $$F(b)-F(a)=\frac1{2\pi}\lim_{T\to\infty}\int_{-T}^{T}\frac{e^{-ita}-e^{-itb}}{it}\phi(t)\,dt .$$
>

From the definition of the characteristic function and the inversion formula, the characteristic function and the distribution function of a random variable <u>determine each other uniquely</u>.

> **【Thm 2.2】**
>
> If $\phi(t)=Ee^{itX}$, then
>
> 1.  $\phi(0)=1$, $|\phi(t)|\le1$, $\phi(-t)=\overline{\phi(t)}$;
>
> 2.  $\phi(t)$ is uniformly continuous on $(-\infty,\infty)$;
>
> 3.  if $\exists\,EX^k$, then $\phi^{(k)}(t)=i^kE(X^ke^{itX})$ and $\phi^{(k)}(0)=i^kEX^k$;
>
> 4.  non-negative definiteness: $\forall a_1,\dots,a_n\in\mathbb C$, the quadratic form $\sum_{k=1}^n\sum_{j=1}^n\phi(t_k-t_j)a_k\bar a_j\ge0$; that is, if $A_{kj}=\phi(t_k-t_j)$, then $A$ is a positive semidefinite matrix;
>
> 5.  if $X_i$ has characteristic function $\phi_i(t)$ and $X_1,\dots,X_n$ are mutually independent, then $Y=X_1+\dots+X_n$ has characteristic function $\phi_Y(t)=\phi_1(t)\phi_2(t)\cdots\phi_n(t)$.

*Proof.* (1) easy to prove!

\(2\) $\forall\varepsilon>0$, $\exists M>0$ s.t.

$$
2\int_{|x|>M}f(x)\,dx<\frac\varepsilon2 .
$$

<u>For this $M$</u>, there is $\delta>0$ s.t. $\forall|x|\le\delta$ we have $|e^{ixM}-1|<\dfrac\varepsilon2$ ($\forall|s-t|\le\delta$ we have $|e^{-i(s-t)M}-1|<\frac\varepsilon2$; and if we take $M$ to be a number smaller in absolute value than $M$, the inequality above also holds).

Then as long as $|s-t|\le\delta$, we have

$$
\begin{aligned} |\phi(t)-\phi(s)|&=|E(e^{itX}-e^{isX})|=\Big|\int_{-\infty}^{\infty}(e^{itx}-e^{isx})f(x)\,dx\Big| \le\int_{-\infty}^{\infty}|e^{itx}-e^{isx}|f(x)\,dx\\ &=\int_{|x|\le M}|e^{i(t-s)x}-1|f(x)\,dx+\int_{|x|>M}|e^{i(t-s)x}-1|f(x)\,dx\\ &\le2\int_{|x|>M}f(x)\,dx+|e^{-i(s-t)x}-1| \le\frac\varepsilon2+\frac\varepsilon2=\varepsilon , \end{aligned}
$$

where $|e^{itx}-e^{isx}|=\Big|\dfrac{e^{itx}-e^{isx}}{e^{isx}}\Big|=|e^{i(t-s)x}-1|$. In summary, $\forall\varepsilon>0$, $\exists\,\delta>0$ s.t. $\forall|s-t|<\delta$, $|\phi(t)-\phi(s)|<\varepsilon$.

\(3\) From $E|X^k|=\int_{-\infty}^{\infty}|x^k|f(x)\,dx<\infty$, the following operations are valid:

$$
\phi^{(k)}(t)=\frac{d^k}{dt^k}\Big(\int_{-\infty}^{\infty}e^{itx}f(x)\,dx\Big)=\int_{-\infty}^{\infty}\frac{d^k}{dt^k}e^{itx}f(x)\,dx =i^k\int_{-\infty}^{\infty}x^ke^{itx}f(x)\,dx=i^kE(X^ke^{itX}).
$$

\(4\) $\forall$ complex vectors $\boldsymbol a=(a_1,\dots,a_n)$,

$$
\begin{aligned} \sum_{k=1}^n\sum_{j=1}^n\phi(t_k-t_j)a_k\bar a_j&=E\Big(\sum_{k=1}^n\sum_{j=1}^ne^{i(t_k-t_j)X}a_k\bar a_j\Big)\\ &=E\Big(\sum_{k=1}^ne^{it_kX}a_k\overline{\sum_{j=1}^ne^{it_jX}a_j}\Big)=E\Big|\sum_{k=1}^na_ke^{it_kX}\Big|^2\ge0 . \end{aligned}
$$

\(5\) If $X,Y$ are independent,

$$
\begin{aligned} Ee^{it(X+Y)}&=E(e^{itX}e^{itY})=\int_{\mathbb R^2}e^{itx}e^{ity}f_X(x)f_Y(y)\,dx\,dy\\ &=\int_{-\infty}^{\infty}e^{itx}f_X(x)\,dx\int_{-\infty}^{+\infty}e^{ity}f_Y(y)\,dy=Ee^{itX}\cdot Ee^{itY}, \end{aligned}
$$

By induction $\Rightarrow$ Proven! $\square$

**Characteristic functions of common distributions**

**Example 1** 2.1　 If $X\sim B(n,p)$, $\phi(t)=Ee^{itX}=\sum_{j=0}^ne^{itj}C_n^jp^jq^{n-j}=(pe^{it}+q)^n$.

**Example 2** 2.2　 If $X\sim P(\lambda)$,

$$
\phi(t)=\sum_{j=0}^\infty e^{itj}\frac{\lambda^j}{j!}e^{-\lambda}=\sum_{j=0}^\infty\frac{(\lambda e^{it})^j}{j!}e^{-\lambda}=e^{\lambda(e^{it}-1)} .
$$

**Example 3** 2.3　 If $X\sim G(p)$, $\phi(t)=\sum_{j=1}^\infty e^{itj}pq^{j-1}=\dfrac{pe^{it}}{1-qe^{it}}$.

**Example 4** 2.4　 If $X\sim N(\mu,\sigma^2)$,

$$
\begin{aligned} \phi(t)=Ee^{itX}&=\int_{-\infty}^\infty e^{itx}\frac1{\sqrt{2\pi}\sigma}e^{-\frac{(x-\mu)^2}{2\sigma^2}}\,dx =\int_{-\infty}^\infty\frac1{\sqrt{2\pi}\sigma}e^{-\frac{x^2-2(\mu+it\sigma^2)x+(\mu+it\sigma^2)^2+t^2\sigma^4-i2\mu\sigma^2t}{2\sigma^2}}\,dx\\ &=\exp\Big(i\mu t-\frac12\sigma^2t^2\Big). \end{aligned}
$$

When $X\sim N(0,1)$, $\phi(t)=\exp(-\frac{t^2}2)$.

If $X_1,\dots,X_m$ are mutually independent and $X_j\sim N(\mu_j,\sigma_j^2)$, then for $Y=X_1+\dots+X_m$,

$$
\phi_Y(t)=\phi_{X_1}(t)\cdots\phi_{X_m}(t)=\prod_{j=1}^m\exp\Big(i\mu_jt-\frac12\sigma_j^2t^2\Big) =\exp\Big[i\Big(\sum_{j=1}^m\mu_j\Big)t-\frac12\Big(\sum_{j=1}^m\sigma_j^2\Big)t^2\Big],
$$

so $Y\sim N\Big(\sum_{j=1}^m\mu_j,\ \sum_{j=1}^m\sigma_j^2\Big)$.

To introduce the <u>continuity theorem</u> for characteristic functions, we first introduce convergence in distribution of random variables.

> **【Def 2.3】**
>
> Let $X$ have distribution function $F(x)$ and $X_n$ have distribution function $F_n(x)$. If $x$ is a continuity point of $F(x)$ and $\lim_{n\to\infty}F_n(x)=F(x)$, then $X_n$ is said to **converge in distribution** to $X$, written $X_n\xrightarrow{d}X$; or equivalently, $F_n$ is said to **converge weakly** to $F$, written $F_n\xrightarrow{w}F$.

Here convergence in distribution means

$$
P(a< X_n\le b)=F_n(b)-F_n(a)\to P(a< X\le b),
$$

so for large $n$, the distribution of $X$ can be used to approximate the distribution of $X_n$.

> **【Thm 2.3 (continuity theorem)】**
>
> Let $X_n$ have characteristic function $\phi_n(t)$ and $X$ have characteristic function $\phi(t)$. Then a necessary and sufficient condition for $X_n$ to converge in distribution to $X$ is
> 
> $$\forall t,\quad\lim_{n\to\infty}\phi_n(t)=\phi(t).$$
>

## 6.2　Characteristic Function of a Random Vector

If $\boldsymbol X=(X_1,\dots,X_n)$ is a random vector, the characteristic function of $\boldsymbol X$ is defined as

$$
\phi(\boldsymbol t)=E\exp(i\boldsymbol t\boldsymbol X^{\mathsf T}),\qquad\boldsymbol t=(t_1,\dots,t_n)\in\mathbb R^n .
$$

> **【Thm 2.4】**
>
> If $\phi(\boldsymbol t)$ is the characteristic function of $\boldsymbol X$ and $\phi_j(t)$ is the characteristic function of $X_j$, then
>
> 1.  (inversion formula) $\phi(\boldsymbol t)$ and the joint distribution of $\boldsymbol X$ determine each other uniquely;
>
> 2.  a necessary and sufficient condition for $X_1,\dots,X_n$ to be mutually independent is $\phi(\boldsymbol t)=\phi_1(t_1)\cdots\phi_n(t_n)$;
>
> 3.  (continuity theorem) if, as $m\to\infty$, the characteristic function of $\boldsymbol X_m$, $\phi_m(\boldsymbol t)$, converges to a function that is continuous at $\boldsymbol t=0$, $g(\boldsymbol t)$, then $g(\boldsymbol t)$ is the characteristic function of some random vector $\boldsymbol Y$, and $\forall\boldsymbol a\in\mathbb R^n$, $\boldsymbol a\boldsymbol X_m^{\mathsf T}\xrightarrow{d}\boldsymbol a\boldsymbol Y^{\mathsf T}$.

**Exercise 5.2**

\(2\) $X\sim\mathcal U(a,b)$, $\phi(t)=Ee^{itX}=\displaystyle\int_a^be^{itx}\frac1{b-a}\,dx=\frac{e^{ibt}-e^{iat}}{it(b-a)}$.

\(3\) $X\sim\mathcal E(\lambda)$, $\phi(t)=\displaystyle\int_0^\infty e^{itx}\lambda e^{-\lambda x}\,dx=\frac{\lambda}{\lambda-it}=\Big(1-\frac{it}{\lambda}\Big)^{-1}$.
## 7　Multivariate Normal Distribution

In this section all vectors are column vectors.

> **[Def 3.1]**
>
> Let $\boldsymbol\mu=\begin{pmatrix}\mu_1\\ \vdots\\ \mu_n\end{pmatrix}\in\mathbb R^n$, let $B$ be an $n\times m$ constant matrix, and let $\varepsilon_1,\dots,\varepsilon_m$ be mutually independent with $N(0,1)$ distribution. If
>
> $$\boldsymbol X=\boldsymbol\mu+B\boldsymbol\varepsilon,$$
>
> then $\boldsymbol X$ is said to have an $n$-variate **normal distribution** (multivariate normal distribution), written $\boldsymbol X\sim N(\boldsymbol\mu,BB^{\mathsf T})$. In particular, when $BB^{\mathsf T}$ is degenerate, the corresponding normal distribution is called a **degenerate normal distribution**.
>

Since the covariance matrix of $\boldsymbol\varepsilon$, $E(\boldsymbol\varepsilon\boldsymbol\varepsilon^{\mathsf T})$, is the identity matrix $I$,

$$
\begin{aligned} &E\boldsymbol X=\boldsymbol\mu+BE\boldsymbol\varepsilon=\boldsymbol\mu,\\ &\Sigma\overset{\text{def}}{=}E\big((\boldsymbol X-\boldsymbol\mu)(\boldsymbol X-\boldsymbol\mu)^{\mathsf T}\big) =E(B\boldsymbol\varepsilon\boldsymbol\varepsilon^{\mathsf T}B^{\mathsf T})=BE(\boldsymbol\varepsilon\boldsymbol\varepsilon^{\mathsf T})B^{\mathsf T}=BIB^{\mathsf T}=BB^{\mathsf T}. \end{aligned}
$$

If $\Sigma=0$, then $\operatorname{var}(X_j)=0$ ($j=1,2,\dots,n$), so $\boldsymbol X=\boldsymbol\mu$ a.s.

Since $\varepsilon_j$ has characteristic function $E[\exp(it\varepsilon_j)]=\exp(-\frac{t^2}2)$, $t\in\mathbb R$, the random vector $\boldsymbol\varepsilon=(\varepsilon_1,\dots,\varepsilon_m)^{\mathsf T}$ has characteristic function

$$
\phi_{\boldsymbol\varepsilon}(\boldsymbol t)=E\exp(i\boldsymbol t^{\mathsf T}\boldsymbol\varepsilon)=\prod_{j=1}^m\exp\Big(-\frac{t_j^2}2\Big)=\exp\Big(-\frac{\boldsymbol t^{\mathsf T}\boldsymbol t}2\Big).
$$

Then $\boldsymbol X$ has characteristic function

$$
\begin{aligned} \phi_{\boldsymbol X}(\boldsymbol t)&=E\exp(i\boldsymbol t^{\mathsf T}\boldsymbol X)=E\exp(i\boldsymbol t^{\mathsf T}\boldsymbol\mu+i\boldsymbol t^{\mathsf T}B\boldsymbol\varepsilon) =\exp(i\boldsymbol t^{\mathsf T}\boldsymbol\mu)\,E\exp\big(i(B^{\mathsf T}\boldsymbol t)^{\mathsf T}\boldsymbol\varepsilon\big)\\ &=\exp(i\boldsymbol t^{\mathsf T}\boldsymbol\mu)\exp\Big(-\frac12(B^{\mathsf T}\boldsymbol t)^{\mathsf T}(B^{\mathsf T}\boldsymbol t)\Big) =\exp\Big(i\boldsymbol t^{\mathsf T}\underset{(\boldsymbol\mu)}{\boldsymbol\mu}-\frac12\boldsymbol t^{\mathsf T}\underset{(\Sigma)}{\Sigma}\boldsymbol t\Big). \end{aligned}
$$

So the expectation and the covariance matrix of $\boldsymbol X$ uniquely determine the characteristic function of $\boldsymbol X$. Since $\phi(\boldsymbol t)$ and the joint distribution of $\boldsymbol X$ determine each other uniquely, the distribution of $\boldsymbol X$ is uniquely determined by $\boldsymbol\mu,\Sigma$:

$$
(\boldsymbol\mu,\Sigma)\Rightarrow\phi_{\boldsymbol X}(\boldsymbol t)\iff F_{\boldsymbol X}(\boldsymbol x).
$$

In fact one can show: if $\boldsymbol Z$ has characteristic function $\phi(\boldsymbol t)=\exp\big(i\boldsymbol t^{\mathsf T}\boldsymbol\mu-\frac12\boldsymbol t^{\mathsf T}\Sigma\boldsymbol t\big)$, then $\boldsymbol Z$ can always be written as $\boldsymbol Z=\boldsymbol\mu+B\boldsymbol\varepsilon$.

Q: How do we decide whether a random vector is normally distributed?

> **[Thm 3.1]**
>
> $$\boldsymbol X=(X_1,\dots,X_n)^{\mathsf T}\sim N(\boldsymbol\mu,\Sigma)\iff\forall\boldsymbol a\in\mathbb R^n,\ Y\overset{\text{def}}{=}\boldsymbol a^{\mathsf T}\boldsymbol X\sim N(\boldsymbol a^{\mathsf T}\boldsymbol\mu,\ \boldsymbol a^{\mathsf T}\Sigma\boldsymbol a).$$
>

*Proof.* "$\Rightarrow$": easy to prove. "$\Leftarrow$": then

$$
\phi_Y(t)=E\exp[i(t\boldsymbol a^{\mathsf T})\boldsymbol X]=\exp\Big[i(t\boldsymbol a^{\mathsf T}\boldsymbol\mu)-\frac12t^2(\boldsymbol a^{\mathsf T}\Sigma\boldsymbol a)\Big].
$$

Setting $t=1$:

$$
E\exp(i\boldsymbol a^{\mathsf T}\boldsymbol X)=\exp\Big(i\boldsymbol a^{\mathsf T}\boldsymbol\mu-\frac12\boldsymbol a^{\mathsf T}\Sigma\boldsymbol a\Big) \iff E\exp(i\boldsymbol t^{\mathsf T}\boldsymbol X)=\exp\Big(i\boldsymbol t^{\mathsf T}\boldsymbol\mu-\frac12\boldsymbol t^{\mathsf T}\Sigma\boldsymbol t\Big).
$$

So the characteristic function of $\boldsymbol X$ is $\exp\big(i\boldsymbol t^{\mathsf T}\boldsymbol\mu-\frac12\boldsymbol t^{\mathsf T}\Sigma\boldsymbol t\big)$. Since a characteristic function and its distribution determine each other uniquely, $\boldsymbol X\sim N(\boldsymbol\mu,\Sigma)$. $\square$

**Example 1** 3.1 (Has the fresh milk been watered down?) The freezing point of 16 samples is measured. The standard deviation of a single measurement is known to be $0.007\,{}^\circ\mathrm C$, and the freezing point of natural milk is $-0.545\,{}^\circ\mathrm C$. If no water has been added, find the probability that the average freezing point of the 16 samples is higher than $-0.54\,{}^\circ\mathrm C$.

*Solution.* $n=16$, and $X_i$ is the freezing point of the $i$-th sample. If no water has been added, the $X_i$ are i.i.d.,

$$
X_i\sim N(\mu,\sigma^2),\qquad \mu=-0.545,\quad \sigma^2=(0.007)^2 .
$$

Let $\overline{X}_n=\dfrac1n\sum_{i=1}^nX_i$. Then

$$
\overline{X}_n\sim N\Big(\mu,\frac{\sigma^2}{n}\Big),\qquad P(\overline{X}_n\ge-0.54)=0.0021 .
$$

> **[Def 3.2 (Independence of random vectors)]**
>
> An $n$-dimensional random vector $\boldsymbol X_1$ and an $m$-dimensional random vector $\boldsymbol X_2$ are said to be **independent** if, for any (measurable) subset of $\mathbb R^n$, call it $C$, and any measurable subset of $\mathbb R^m$, call it $D$,
>
> $$P(\boldsymbol X_1\in C,\ \boldsymbol X_2\in D)=P(\boldsymbol X_1\in C)\,P(\boldsymbol X_2\in D).$$
>

For a random vector $\begin{pmatrix}\boldsymbol X_1\\ \boldsymbol X_2\end{pmatrix}$ we have:

> **[Thm 3.2]**
>
> The following statements are equivalent:
>
> 1.  $\boldsymbol X_1$ and $\boldsymbol X_2$ are independent;
>
> 2.  $\phi(\boldsymbol t_1,\boldsymbol t_2)=\phi_1(\boldsymbol t_1)\,\phi_2(\boldsymbol t_2)$, $\forall(\boldsymbol t_1,\boldsymbol t_2)\in\mathbb R^{n+m}$;
>
> 3.  $f(\boldsymbol x_1,\boldsymbol x_2)=f_1(\boldsymbol x_1)\,f_2(\boldsymbol x_2)$, $\forall(\boldsymbol x_1,\boldsymbol x_2)\in\mathbb R^{n+m}$;
>
> 4.  $F(\boldsymbol x_1,\boldsymbol x_2)=F_1(\boldsymbol x_1)\,F_2(\boldsymbol x_2)$, $\forall(\boldsymbol x_1,\boldsymbol x_2)\in\mathbb R^{n+m}$.

Next we present some commonly used properties of the multivariate normal distribution.

> **[Property 1]**
>
> If $\boldsymbol X\sim N(\boldsymbol\mu,\Sigma)$, then $\boldsymbol Y=\boldsymbol b+A\boldsymbol X\sim N(\boldsymbol b+A\boldsymbol\mu,\ A\Sigma A^{\mathsf T})$.

*Proof.* It follows from $\boldsymbol Y=\boldsymbol b+A\boldsymbol X=(\boldsymbol b+A\boldsymbol\mu)+(AB\boldsymbol\varepsilon)$ (note $AB(AB)^{\mathsf T}=A\Sigma A^{\mathsf T}$). $\square$

> **[Property 2]**
>
> Let $\boldsymbol X\sim N(\boldsymbol\mu,\Sigma)$. If
>
> $$\boldsymbol X=\begin{pmatrix}\boldsymbol X_1\\ \boldsymbol X_2\end{pmatrix},\qquad \boldsymbol\mu=\begin{pmatrix}\boldsymbol\mu_1\\ \boldsymbol\mu_2\end{pmatrix},\qquad \Sigma=\begin{pmatrix}\Sigma_{11}&0\\0&\Sigma_{22}\end{pmatrix}\quad\text{(block sizes matching)},$$
>
> then $\boldsymbol X_1$ and $\boldsymbol X_2$ are independent, and $\boldsymbol X_1\sim N(\boldsymbol\mu_1,\Sigma_{11})$, $\boldsymbol X_2\sim N(\boldsymbol\mu_2,\Sigma_{22})$.
>

*Proof.*

$$
\begin{aligned} \phi(\boldsymbol t)=\phi(\boldsymbol t_1,\boldsymbol t_2) &=\exp\Big[i\boldsymbol t^{\mathsf T}\boldsymbol\mu-\tfrac12\boldsymbol t^{\mathsf T}\Sigma\boldsymbol t\Big]\\ &=\exp\Big[i\boldsymbol t_1^{\mathsf T}\boldsymbol\mu_1+i\boldsymbol t_2^{\mathsf T}\boldsymbol\mu_2-\tfrac12\boldsymbol t_1^{\mathsf T}\Sigma_{11}\boldsymbol t_1-\tfrac12\boldsymbol t_2^{\mathsf T}\Sigma_{22}\boldsymbol t_2\Big]\\ &=\phi_1(\boldsymbol t_1)\,\phi_2(\boldsymbol t_2), \end{aligned}
$$

and the claim follows from Thm 3.2. $\square$

> **[Property 3]**
>
> If $\boldsymbol X\sim N(\boldsymbol\mu,\Sigma)$, then $X_1,\dots,X_n$ are mutually independent $\iff$ $\Sigma=\operatorname{diag}(\sigma_1^2,\dots,\sigma_n^2)$.

*Proof.* Show that $\phi(\boldsymbol t)=\phi_1(t_1)\cdots\phi_n(t_n)$. $\square$

> **[Property 4]**
>
> When $BB^{\mathsf T}=\Sigma$ is positive definite, $\boldsymbol X$ is a continuous random vector with joint density
>
> $$f(\boldsymbol x)=\frac{1}{(\sqrt{2\pi})^n\sqrt{\det\Sigma}}\exp\Big[-\frac12(\boldsymbol x-\boldsymbol\mu)^{\mathsf T}\Sigma^{-1}(\boldsymbol x-\boldsymbol\mu)\Big].$$
>

*Proof.* $\boldsymbol X=\boldsymbol\mu+B\boldsymbol\varepsilon\sim N(\boldsymbol\mu,\Sigma)$, $\Sigma=BB^{\mathsf T}$.

When $B$ is not square, since $\Sigma$ is positive definite there exists an invertible square matrix $A$ with $\Sigma=AA^{\mathsf T}$. Then $\boldsymbol\eta=A^{-1}B\boldsymbol\varepsilon$ has a multivariate normal distribution,

$$
E\boldsymbol\eta=\boldsymbol 0,\qquad E(\boldsymbol\eta\boldsymbol\eta^{\mathsf T})=A^{-1}B(A^{-1}B)^{\mathsf T}=I,
$$

so $\boldsymbol\eta\sim N(\boldsymbol 0,I)$, and hence $\boldsymbol X=\boldsymbol\mu+A\boldsymbol\eta$. So it suffices to give the proof for square $B$.

Let $\boldsymbol X=\boldsymbol\mu+B\boldsymbol\varepsilon$ ($B$ square); then $\det\Sigma=[\det B]^2$. $\boldsymbol\varepsilon$ has joint density $\dfrac{1}{(\sqrt{2\pi})^n}\exp\big(-\tfrac12\boldsymbol t^{\mathsf T}\boldsymbol t\big)$. Then

$$
\{\boldsymbol X=\boldsymbol x\}=\{\boldsymbol\varepsilon=B^{-1}(\boldsymbol x-\boldsymbol\mu)\},
$$

and $\boldsymbol t=B^{-1}(\boldsymbol x-\boldsymbol\mu)$ is an invertible transformation from $D=\mathbb R^n$ to $D_1=\mathbb R^n$,

$$
\Big|\frac{\partial\boldsymbol t}{\partial\boldsymbol x}\Big|=|\det B^{-1}|=\frac{1}{\sqrt{\det\Sigma}}>0 .
$$

Therefore

$$
f(\boldsymbol x)=f_{\boldsymbol\varepsilon}\big(B^{-1}(\boldsymbol x-\boldsymbol\mu)\big)\Big|\frac{\partial\boldsymbol t}{\partial\boldsymbol x}\Big| =\frac{1}{(\sqrt{2\pi})^n\sqrt{\det\Sigma}}\exp\Big[-\frac12(\boldsymbol x-\boldsymbol\mu)^{\mathsf T}\Sigma^{-1}(\boldsymbol x-\boldsymbol\mu)\Big].
$$

$\square$

> **[Property 5 (Conditional distribution)]**
>
> If $\boldsymbol X\sim N(\boldsymbol\mu,\Sigma)$, $\det\Sigma>0$, and we have the block decomposition
>
> $$\boldsymbol X=\begin{pmatrix}\boldsymbol X_1\\ \boldsymbol X_2\end{pmatrix},\qquad \boldsymbol\mu=\begin{pmatrix}\boldsymbol\mu_1\\ \boldsymbol\mu_2\end{pmatrix},\qquad \Sigma=\begin{pmatrix}\Sigma_{11}&\Sigma_{12}\\ \Sigma_{21}&\Sigma_{22}\end{pmatrix},$$
>
> then, conditional on $\boldsymbol X_1=\boldsymbol x_1$, $\boldsymbol X_2$ has the multivariate normal distribution
>
> $$N\big(\boldsymbol\mu_2+\Sigma_{21}\Sigma_{11}^{-1}(\boldsymbol x_1-\boldsymbol\mu_1),\ \Sigma_{22}-\Sigma_{21}\Sigma_{11}^{-1}\Sigma_{12}\big).$$
>

*Proof.* Introduce $\boldsymbol Y_1=\boldsymbol X_1-\boldsymbol\mu_1$ and $\boldsymbol Y_2=\boldsymbol X_2-\boldsymbol\mu_2$. We look for a matrix $C$ such that $\boldsymbol Y_1$ and $\boldsymbol Z_2=C\boldsymbol Y_1+\boldsymbol Y_2$ are independent. By Property 2, it suffices that

$$
E\big[(C\boldsymbol Y_1+\boldsymbol Y_2)\boldsymbol Y_1^{\mathsf T}\big]=C\Sigma_{11}+\Sigma_{21}=0,\qquad\text{so}\quad C=-\Sigma_{21}\Sigma_{11}^{-1}.
$$

The covariance matrix equals $E[(\boldsymbol X-\boldsymbol\mu)(\boldsymbol X-\boldsymbol\mu)^{\mathsf T}]=\Sigma$. Writing $\boldsymbol X,\boldsymbol\mu$ in blocks gives the block form of $\Sigma$, and hence each block. By Property 2, independence of $\boldsymbol X_1,\boldsymbol X_2$ requires $\Sigma$ to be block diagonal:

$$
\begin{aligned} \Sigma&=E\left[\begin{pmatrix}\boldsymbol X_1-\boldsymbol\mu_1\\ \boldsymbol X_2-\boldsymbol\mu_2\end{pmatrix}\big((\boldsymbol X_1-\boldsymbol\mu_1)^{\mathsf T}\ \ (\boldsymbol X_2-\boldsymbol\mu_2)^{\mathsf T}\big)\right]\\ &=E\begin{pmatrix}\boldsymbol Y_1\boldsymbol Y_1^{\mathsf T}&\boldsymbol Y_1\boldsymbol Y_2^{\mathsf T}\\ \boldsymbol Y_2\boldsymbol Y_1^{\mathsf T}&\boldsymbol Y_2\boldsymbol Y_2^{\mathsf T}\end{pmatrix} =\begin{pmatrix}E\boldsymbol Y_1\boldsymbol Y_1^{\mathsf T}&E\boldsymbol Y_1\boldsymbol Y_2^{\mathsf T}\\ E\boldsymbol Y_2\boldsymbol Y_1^{\mathsf T}&E\boldsymbol Y_2\boldsymbol Y_2^{\mathsf T}\end{pmatrix} =\begin{pmatrix}\Sigma_{11}&\Sigma_{12}\\ \Sigma_{21}&\Sigma_{22}\end{pmatrix}. \end{aligned}
$$

$\boldsymbol X_2=\boldsymbol Y_2+\boldsymbol\mu_2=\boldsymbol Z_2-C\boldsymbol Y_1+\boldsymbol\mu_2$, so

$$
\begin{aligned} P(\boldsymbol X_2\le\boldsymbol x_2\mid\boldsymbol X_1=\boldsymbol x_1) &=P(\boldsymbol Z_2-C\boldsymbol Y_1+\boldsymbol\mu_2\le\boldsymbol x_2\mid\boldsymbol Y_1=\boldsymbol x_1-\boldsymbol\mu_1)\\ &=P\big(\boldsymbol Z_2+\boldsymbol\mu_2-C(\boldsymbol x_1-\boldsymbol\mu_1)\le\boldsymbol x_2\mid\boldsymbol Y_1=\boldsymbol x_1-\boldsymbol\mu_1\big)\\ &=P\big(\boldsymbol Z_2+\boldsymbol\mu_2-C(\boldsymbol x_1-\boldsymbol\mu_1)\le\boldsymbol x_2\big)\qquad\text{($\boldsymbol Z_2$ and $\boldsymbol Y_1$ independent)}. \end{aligned}
$$

Under the condition $\boldsymbol X_1=\boldsymbol x_1$, $\boldsymbol X_2$ has the same distribution as $\boldsymbol\xi=\boldsymbol Z_2+\boldsymbol\mu_2-C(\boldsymbol x_1-\boldsymbol\mu_1)$. By Property 1, $\boldsymbol\xi$ also has a multivariate normal distribution.

**Expectation** (with $\boldsymbol X_1=\boldsymbol x_1$ given):

$$
E\boldsymbol\xi=\boldsymbol 0+\boldsymbol\mu_2-C(\boldsymbol x_1-\boldsymbol\mu_1)=\boldsymbol\mu_2+\Sigma_{21}\Sigma_{11}^{-1}(\boldsymbol x_1-\boldsymbol\mu_1).
$$

**Covariance matrix**:

$$
\begin{aligned} E\big[(\boldsymbol\xi-E\boldsymbol\xi)(\boldsymbol\xi-E\boldsymbol\xi)^{\mathsf T}\big]&=E\big[\boldsymbol Z_2\boldsymbol Z_2^{\mathsf T}\big] =E\big[(C\boldsymbol Y_1+\boldsymbol Y_2)(\boldsymbol Y_1^{\mathsf T}C^{\mathsf T}+\boldsymbol Y_2^{\mathsf T})\big]\\ &=E\big[C\boldsymbol Y_1\boldsymbol Y_1^{\mathsf T}C^{\mathsf T}+C\boldsymbol Y_1\boldsymbol Y_2^{\mathsf T}+\boldsymbol Y_2\boldsymbol Y_1^{\mathsf T}C^{\mathsf T}+\boldsymbol Y_2\boldsymbol Y_2^{\mathsf T}\big]\\ &=C\,E(\boldsymbol Y_1\boldsymbol Y_1^{\mathsf T})C^{\mathsf T}+C\,E(\boldsymbol Y_1\boldsymbol Y_2^{\mathsf T})+E(\boldsymbol Y_2\boldsymbol Y_1^{\mathsf T})C^{\mathsf T}+E(\boldsymbol Y_2\boldsymbol Y_2^{\mathsf T}). \end{aligned}
$$

Using the block results above, we get

$$
\begin{aligned} E\big[(\boldsymbol\xi-E\boldsymbol\xi)(\boldsymbol\xi-E\boldsymbol\xi)^{\mathsf T}\big] &=C\Sigma_{11}C^{\mathsf T}+C\Sigma_{12}+\Sigma_{21}C^{\mathsf T}+\Sigma_{22}\\ &=\Sigma_{21}\Sigma_{11}^{-1}\Sigma_{11}(\Sigma_{11}^{-1})^{\mathsf T}\Sigma_{21}^{\mathsf T}-\Sigma_{21}\Sigma_{11}^{-1}\Sigma_{12}-\Sigma_{21}(\Sigma_{11}^{-1})^{\mathsf T}\Sigma_{21}^{\mathsf T}+\Sigma_{22}\\ &=\Sigma_{21}\Sigma_{11}^{-1}\Sigma_{12}-\Sigma_{21}\Sigma_{11}^{-1}\Sigma_{12}-\Sigma_{21}\Sigma_{11}^{-1}\Sigma_{12}+\Sigma_{22}\\ &=\Sigma_{22}-\Sigma_{21}\Sigma_{11}^{-1}\Sigma_{12}. \end{aligned}
$$

Here we used $\Sigma=\Sigma^{\mathsf T}\Rightarrow\Sigma_{11}=\Sigma_{11}^{\mathsf T}$, $\Sigma_{22}=\Sigma_{22}^{\mathsf T}$, $\Sigma_{12}^{\mathsf T}=\Sigma_{21}$; $\Sigma_{11}^{\mathsf T}(\Sigma_{11}^{-1})^{\mathsf T}=(\Sigma_{11}^{-1}\Sigma_{11})^{\mathsf T}$; and $(\Sigma_{11}^{-1})^{\mathsf T}=(\Sigma_{11}^{\mathsf T})^{-1}=\Sigma_{11}^{-1}$.

So, given $\boldsymbol X_1=\boldsymbol x_1$, we have

$$
P(\boldsymbol X_2\le\boldsymbol x_2\mid\boldsymbol X_1=\boldsymbol x_1)=P\big(\boldsymbol Z_2+\boldsymbol\mu_2-C(\boldsymbol x_1-\boldsymbol\mu_1)\le\boldsymbol x_2\big).
$$

Since

$$
\begin{aligned}\boldsymbol\xi=\boldsymbol Z_2+\boldsymbol\mu_2-C(\boldsymbol x_1-\boldsymbol\mu_1)&\sim N\big(E\boldsymbol\xi,\ E[(\boldsymbol\xi-E\boldsymbol\xi)(\boldsymbol\xi-E\boldsymbol\xi)^{\mathsf T}]\big)\\ &=N\big(\boldsymbol\mu_2+\Sigma_{21}\Sigma_{11}^{-1}(\boldsymbol x_1-\boldsymbol\mu_1),\ \Sigma_{22}-\Sigma_{21}\Sigma_{11}^{-1}\Sigma_{12}\big),\end{aligned}
$$

we conclude

$$
\boldsymbol X_2\mid\boldsymbol X_1=\boldsymbol x_1\ \sim\ N\big(\boldsymbol\mu_2+\Sigma_{21}\Sigma_{11}^{-1}(\boldsymbol x_1-\boldsymbol\mu_1),\ \Sigma_{22}-\Sigma_{21}\Sigma_{11}^{-1}\Sigma_{12}\big).
$$

Proven! Given $\boldsymbol X_1=\boldsymbol x_1$, $\boldsymbol X_2$ has a (multivariate) normal distribution. $\square$

**Example 2** 3.2 If $X_1,X_2,\dots,X_n$ are i.i.d. with the standard normal distribution, then the sum of squares

$$
\xi_n^2=X_1^2+\dots+X_n^2
$$

has probability density

$$
f_n(z)=\frac{1}{2^{n/2}\Gamma(n/2)}\,z^{\frac n2-1}e^{-\frac z2},\qquad z\ge0 .
$$

In this case $\xi_n^2$ is said to have $n$ degrees of freedom and the **$\chi^2$ distribution** (chi-squared distribution); in fact it is the $\Gamma(n/2,\,1/2)$ distribution. $\Gamma(\alpha,\beta)$: $f(x)=\dfrac{\beta^\alpha}{\Gamma(\alpha)}x^{\alpha-1}e^{-\beta x}$.

*Proof.* Integral formula: $B(a,b)=\displaystyle\int_0^1t^{a-1}(1-t)^{b-1}\,dt=\frac{\Gamma(a)\Gamma(b)}{\Gamma(a+b)}$.

We use induction. For $n=1$, $\xi_1^2$ has probability density ($\varphi(x)=\frac{1}{\sqrt{2\pi}}e^{-x^2/2}$)

$$
f_1(z)=\frac{1}{2\sqrt z}\big(\varphi(\sqrt z)+\varphi(-\sqrt z)\big)=\frac{1}{\sqrt{2\pi z}}e^{-\frac z2}=\frac{1}{2^{1/2}\Gamma(\frac12)}z^{\frac12-1}e^{-\frac z2},
$$

where $\Gamma(\frac12)=\displaystyle\int_0^\infty\frac{1}{\sqrt x}e^{-x}\,dx=\sqrt\pi$. So the claim holds for $n=1$. Suppose it holds for $n-1$. Since $\xi_n^2=\xi_{n-1}^2+X_n^2$,

$$
\begin{aligned} f_n(z)&=\int_0^zf_{n-1}(x)\,f_1(z-x)\,dx\\ &=\int_0^z\frac{1}{2^{\frac{n-1}2}\Gamma(\frac{n-1}2)}x^{\frac{n-1}2-1}e^{-\frac x2}\cdot\frac{1}{2^{\frac12}\Gamma(\frac12)}(z-x)^{\frac12-1}e^{-\frac{z-x}2}\,dx\\ &=\frac{1}{2^{\frac n2}}e^{-\frac z2}\frac{1}{\Gamma(\frac{n-1}2)\Gamma(\frac12)}\int_0^zx^{\frac{n-1}2-1}(z-x)^{\frac12-1}\,dx\\ &=\frac{1}{2^{\frac n2}}e^{-\frac z2}\frac{z^{\frac n2-1}}{\Gamma(\frac{n-1}2)\Gamma(\frac12)}\int_0^1\Big(\frac xz\Big)^{\frac{n-1}2-1}\Big(1-\frac xz\Big)^{\frac12-1}d\frac xz\\ &=\frac{1}{2^{\frac n2}}e^{-\frac z2}\frac{z^{\frac n2-1}}{\Gamma(\frac{n-1}2)\Gamma(\frac12)}\cdot\frac{\Gamma(\frac{n-1}2)\Gamma(\frac12)}{\Gamma(\frac n2)} =\frac{1}{2^{\frac n2}\Gamma(\frac n2)}z^{\frac n2-1}e^{-\frac z2}. \end{aligned}
$$

Proven. $\square$

where

$$
\int_0^1t^{a-1}(1-t)^{b-1}\,dt=\frac{\Gamma(a)\Gamma(b)}{\Gamma(a+b)}=\frac{\int_0^\infty x^{a-1}e^{-x}\,dx\int_0^\infty y^{b-1}e^{-y}\,dy}{\int_0^\infty z^{a+b-1}e^{-z}\,dz}.
$$

> **[The $\Gamma$ function and the $B$ function]**
>
> $$\Gamma(\alpha)=\int_0^\infty x^{\alpha-1}e^{-x}\,dx\ \ (\alpha>0),\qquad \alpha\Gamma(\alpha)=\Gamma(\alpha+1),\quad \Gamma(n)=(n-1)!,\quad \Gamma(\tfrac12)=\sqrt\pi,$$
>
> $$B(a,b)=\int_0^1x^{a-1}(1-x)^{b-1}\,dx\ \ (a,b>0),\qquad B(a,b)=\frac{\Gamma(a)\Gamma(b)}{\Gamma(a+b)}.$$
>

**Example 3** 3.3 If $X_1,\dots,X_n$ are i.i.d., then $\overline X_n=\dfrac1n\sum_{j=1}^nX_j$ is called the **sample mean**, and $\hat\sigma^2=\dfrac{1}{n-1}\sum_{j=1}^n(X_j-\overline X_n)^2$ is called the **sample variance**. When the $X_i$ have the standard normal distribution:

1.  $\overline X_n$ and $\hat\sigma^2$ are independent;

2.  $(n-1)\hat\sigma^2\sim\chi^2(n-1)$.

*Proof.* Define the orthogonal matrix

$$
T=\frac{1}{\sqrt n}\begin{pmatrix}1&1&\cdots&1\\ \cdots&\cdots&\cdots&\cdots\\ \cdots&\cdots&\cdots&\cdots\end{pmatrix},
$$

that is, an orthogonal matrix whose first row is $(1,1,\dots,1)/\sqrt n$, $T=\begin{pmatrix}\boldsymbol t_1^{\mathsf T}\\ \vdots\\ \boldsymbol t_n^{\mathsf T}\end{pmatrix}$. From $\boldsymbol X=(X_1,\dots,X_n)^{\mathsf T}\sim N(\boldsymbol 0,I)$ and (Property 1) we know

$$
\boldsymbol Y=T\boldsymbol X\sim N(\boldsymbol 0,I)\qquad(\boldsymbol\mu_Y=T\boldsymbol\mu_X=\boldsymbol 0,\ \ \Sigma_Y=T\Sigma_XT^{\mathsf T}=I),
$$

so $Y_1,Y_2,\dots,Y_n$ are i.i.d. and all have the standard normal distribution.

Using $\overline X_n=Y_1/\sqrt n$ and $\sum_{j=1}^nX_j^2=\boldsymbol X^{\mathsf T}\boldsymbol X=\boldsymbol Y^{\mathsf T}\boldsymbol Y=\sum_{j=1}^nY_j^2$:

$$
\begin{aligned} (n-1)\hat\sigma^2&=\sum_{j=1}^n(X_j-\overline X_n)^2=\sum_{j=1}^nX_j^2-2\Big[\sum_{j=1}^nX_j\Big]\overline X_n+n\overline X_n^2\\ &=\sum_{j=1}^nX_j^2-n\overline X_n^2=\sum_{j=1}^nY_j^2-Y_1^2=\sum_{j=2}^nY_j^2 \qquad\Big(Y_1=\frac{1}{\sqrt n}\sum_{j=1}^nX_j=\sqrt n\,\overline X_n\Big). \end{aligned}
$$

As stated above, $Y_1,Y_2,\dots,Y_n$ are i.i.d. and all standard normal, so $\sum_{j=2}^nY_j^2\sim\chi^2(n-1)$. Proven. $\square$

**Exercise 5.3.**

1.  $\boldsymbol Y\sim N(A\boldsymbol\mu+\boldsymbol a,\ A\Sigma A^{\mathsf T})$.

2.  $Y=(1\ 1\ \cdots\ 1)\boldsymbol X$, $\boldsymbol a=(1,\dots,1)^{\mathsf T}$, $Y\sim N(\boldsymbol a^{\mathsf T}\boldsymbol\mu,\ \boldsymbol a^{\mathsf T}\Sigma\boldsymbol a)$, where $\boldsymbol a^{\mathsf T}\boldsymbol\mu=\sum_{j=1}^n\mu_j$ and $\boldsymbol a^{\mathsf T}\Sigma\boldsymbol a=\sum_{j=1}^n\sum_{k=1}^n\sigma_{jk}$.

3.  $\boldsymbol X=\begin{pmatrix}\boldsymbol X_1\\ \boldsymbol X_2\end{pmatrix}$: use induction and permutation matrices.

## 8　Laws of Large Numbers

In $n$ independent repeated trials, introduce

$$
\xi_j=\begin{cases}1,&\text{if trial }j\text{ succeeds},\\ 0,&\text{if trial }j\text{ fails},\end{cases}
$$

Then $S_n=\xi_1+\dots+\xi_n$ is the number of successes in the $n$ trials. By the frequency definition of probability,

$$
\lim_{n\to\infty}\frac{S_n}{n}=P(\xi_1=1)=E\xi_1 .
$$

Q: How can we prove such a statement mathematically?

## 8.1　The Weak Law of Large Numbers

First we introduce the definition of convergence in probability for a sequence of random variables. A sequence of random variables $\{\xi_n\}=\{\xi_1,\xi_2,\dots\}$ is called a **random sequence**. Def: if $\{\xi_n\}$ is a random sequence and $\xi$ is a random variable, and $\forall\varepsilon>0$ we have $\lim_{n\to\infty}P(|\xi_n-\xi|\ge\varepsilon)=0$, then $\xi_n$ is said to converge in probability to $\xi$, written $\xi_n\xrightarrow{P}\xi$. $\xi_n\xrightarrow{P}\xi$ means ...

> **[Def 4.1 (Convergence in probability)]**
>
> If $\{\xi_n\}$ is a random sequence, $\xi$ is a random variable, and $\forall\varepsilon>0$ we have
>
> $$\lim_{n\to\infty}P(|\xi_n-\xi|\ge\varepsilon)=0,$$
>
> then $\xi_n$ is said to **converge in probability** to $\xi$, written $\xi_n\xrightarrow{P}\xi$.
>

$\xi_n\xrightarrow{P}\xi$ means: $\forall\varepsilon>0$ and $\delta>0$, $\exists n_0$ such that $\forall n\ge n_0$,

$$
P(|\xi_n-\xi|\ge\varepsilon)\le\delta .
$$

Equivalently, whenever $n\ge n_0$ we have $P(|\xi_n-\xi|<\varepsilon)\ge1-\delta$. For sufficiently large $n$, $\xi_n$ is close enough to $\xi$ with very high probability.

**Convergence in distribution**: if $\forall x\in\{F(x)\text{'s continuity points}\}$, $\lim_{n\to\infty}F_n(x)=F(x)$, then $X_n$ is said to **converge in distribution** to $X$, written $X_n\xrightarrow{d}X$; or equivalently, $F_n$ is said to **converge weakly** to $F$, written $F_n\xrightarrow{w}F$.

> **[Thm 4.1 (Chebyshev's weak law of large numbers)]**
>
> If the random variables in the random sequence $\{X_n\}$ are pairwise uncorrelated, $\operatorname{cov}(X_i,X_j)=0$ ($i\neq j$), and $\mu_j=EX_j$, $\operatorname{var}(X_j)\le C$ ($j=1,2,\dots$, $C$ a constant; the variances are finite with a common upper bound), then
>
> $$\frac1n\sum_{j=1}^n(X_j-\mu_j)\xrightarrow{P}0 .$$
>
> In particular, when $\forall j$, $EX_j=\mu_j=\mu$, $\dfrac1n\sum_{j=1}^nX_j\xrightarrow{P}\mu$.
>

*Proof.* $S_n=X_1+\dots+X_n$ is the partial sum. By **Markov's inequality**

$$
P(|X|\ge\varepsilon)\le\frac{1}{\varepsilon^\alpha}E|X|^\alpha
$$

(proof: $P(|X|\ge\varepsilon)=E\,I[|X|\ge\varepsilon]\le E\dfrac{|X|^\alpha}{\varepsilon^\alpha}=\dfrac{1}{\varepsilon^\alpha}E|X|^\alpha$),

$$
\begin{aligned} P\Big(\Big|\frac1n\sum_{j=1}^n(X_j-\mu_j)\Big|\ge\varepsilon\Big) &=P(|S_n-ES_n|\ge n\varepsilon)\le\frac{1}{n^2\varepsilon^2}\operatorname{var}(S_n)\\ &=\frac{1}{n^2\varepsilon^2}\sum_{j=1}^n\operatorname{var}(X_j)\le\frac{1}{n\varepsilon^2}C\to0\qquad(n\to\infty), \end{aligned}
$$

so $\dfrac1n\sum_{j=1}^n(X_j-\mu_j)\xrightarrow{P}0$. $\square$

> **[Thm 4.2 (Bernoulli's weak law of large numbers)]**
>
> If $\{X_j\}$ is an i.i.d. random sequence and $\mu=EX_1$, then $\dfrac1n\sum_{j=1}^nX_j\xrightarrow{P}\mu$.

When the number of independent repeated trials is large enough, the frequency converges in probability to the probability. When $\operatorname{var}(X_1)<\infty$, Thm 4.2 is a corollary of Thm 4.1. Results like $\frac1n\sum_{j=1}^n(X_j-\mu_j)\xrightarrow{P}0$ and $\frac1n\sum_{j=1}^nX_j\xrightarrow{P}\mu$ are collectively called the **weak law of large numbers**.

## 8.2　The Strong Law of Large Numbers

To prove statements like $\lim_{n\to\infty}\frac{S_n}{n}=P(\xi_1=1)=E\xi_1$, we also need the strong law of large numbers.

> **[Def 4.2 (Almost sure convergence)]**
>
> If $\{\xi_n\}$ is a random sequence, $\xi$ is a random variable, and
>
> $$P\big(\lim_{n\to\infty}\xi_n=\xi\big)=1,$$
>
> then $\xi_n$ is said to **converge almost surely** to $\xi$, or to **converge with probability 1** to $\xi$, written $\xi_n\to\xi$ a.s. ($\xi_n\xrightarrow{\text{a.s.}}\xi$).
>

If $\xi,\xi_n$ ($n=1,2,\dots$) are all random variables on the probability space $(\Omega,\mathcal F,P)$, then $\xi_n,\xi$ are all real-valued functions on $\Omega$ (by the definition of a random variable). Define

$$
\Omega_0=\{\omega\mid\lim_{n\to\infty}\xi_n(\omega)=\xi(\omega)\},\qquad\text{so}\quad \xi_n\to\xi\ \text{a.s.}\iff P(\Omega_0)=1 .
$$

> **[Thm 4.3 (Strong law of large numbers)]**
>
> If $\{X_j\}$ is i.i.d. and $\mu=EX_1$, then $\dfrac1n\sum_{j=1}^nX_j\to\mu$ a.s.

*Proof.* (\*) We only prove the case $E(X_1-\mu)^4<\infty$.

$$
\frac1n\sum_{j=1}^nX_j\to\mu\ \text{a.s.}\iff\frac1n\sum_{j=1}^n(X_j-\mu)\to0\ \text{a.s.},
$$

so it suffices to prove the case $\mu=0$. $S_n=X_1+\dots+X_n$ denotes the partial sum. For pairwise distinct $i,j,k,l$, by independence

$$
E(X_i^3X_j)=EX_i^3\,EX_j=0,\quad E(X_i^2X_jX_k)=EX_i^2\,EX_j\,EX_k=0,
$$

$$
E(X_iX_jX_kX_l)=EX_i\,EX_j\,EX_k\,EX_l=0 .
$$

Hence (we bound $ES_n^4$ in order to show convergence; the bracket is the expansion of $(\sum_jX_j)^2$)

$$
\begin{aligned} ES_n^4&=E\Big(\sum_{j=1}^nX_j^2+2\sum_{j< k}X_jX_k\Big)^2\\ &=E\Big(\sum_{j=1}^nX_j^2\Big)^2+4E\Big(\sum_{j< k}X_jX_k\Big)^2+\underbrace{4E\Big(\sum_{j=1}^nX_j^2\sum_{k< l}X_kX_l\Big)}_{=0}\\ &=E\Big(\sum_{j=1}^n\sum_{k=1}^nX_j^2X_k^2\Big)+4E\Big(\sum_{j< k}X_j^2X_k^2\Big)\\ &=E\Big(\sum_{j=1}^nX_j^4\Big)+2E\Big(\sum_{j< k}X_j^2X_k^2\Big)+4E\Big(\sum_{j< k}X_j^2X_k^2\Big)\\ &=nEX_1^4+3n(n-1)(EX_1^2)^2\ \le\ n^2C_0,\qquad C_0\ \text{is a positive constant}. \end{aligned}
$$

The cross terms all vanish by independence; $EX_j^2X_k^2=EX_j^2\,EX_k^2$ (i.i.d.); and $\sum_{j< k}$ has $\frac{n(n-1)}2$ terms. So for $\varepsilon_n=n^{-1/8}$ (choosing a suitable rate of shrinkage), by Markov's inequality

$$
\sum_{n=1}^\infty P\Big(\Big|\frac1nS_n\Big|\ge\varepsilon_n\Big)=\sum_{n=1}^\infty P(|S_n|\ge n\varepsilon_n) \le\sum_{n=1}^\infty\frac{1}{n^4\varepsilon_n^4}ES_n^4 \le\sum_{n=1}^\infty\frac{n^2C_0}{n^{4-\frac12}}=C_0\sum_{n=1}^\infty\frac{1}{n^{3/2}}<\infty
$$

(the series converges). Then by the Borel–Cantelli lemma,

$$
\sum_{n=1}^\infty I\Big[\Big|\frac1nS_n\Big|\ge\varepsilon_n\Big]<\infty\quad\text{a.s.}
$$

**Review: the Borel–Cantelli lemma.** (1) If $\sum_{j=1}^\infty P(A_j)<\infty$, then $\sum_{j=1}^\infty I[A_j]<\infty$ a.s. (this is the part used here); (2) if $\{A_n\}$ is a sequence of independent events and $\sum_{j=1}^\infty P(A_j)=\infty$, then $\sum_{j=1}^\infty I[A_j]=\infty$ a.s.

That is, for almost every fixed $\omega\in\Omega$, once $n$ is large enough we have $I\big[|\frac1nS_n|\ge\varepsilon_n\big]\to0$, i.e.

$$
\Big|\frac1nS_n\Big|=\Big|\frac1n\sum_{j=1}^nX_j(\omega)\Big|\le\varepsilon_n .
$$

Here $\varepsilon_n=n^{-1/8}$, so $\forall\varepsilon$, taking $n\ge1/\varepsilon^8$ gives $|\frac1nS_n|\le\varepsilon$. Hence for $\mu=0$, $\frac1n\sum_{j=1}^nX_j\to0$ a.s., and therefore $\forall\mu$, $\frac1n\sum_{j=1}^nX_j\to\mu$ a.s. $\square$

> **[Thm 4.4 (Kolmogorov)]**
>
> If $\{X_n\}$ are mutually independent with the same expectation $\mu=EX_j$, and
>
> $$\sum_{j=1}^\infty\frac{\operatorname{var}(X_j)}{j^2}<\infty,$$
>
> then $\dfrac1n\sum_{j=1}^nX_j\to\mu$ a.s.
>

Identical distribution is not needed; only $\sum_{j=1}^\infty\operatorname{var}(X_j)/j^2<\infty$ is required. We omit the proof of Thm 4.4. Results like $\frac1n\sum_{j=1}^nX_j\to\mu$ a.s. are collectively called the **strong law of large numbers**. The strong law shows that the frequency definition of probability is reasonable.

**Example 1** 4.1 In many independent repeated trials, an event of small probability is bound to occur. Indeed, let $p$ be an arbitrarily small positive number and let the events $A_1,A_2,\dots$ be mutually independent with $P(A_j)=p$. Let $I[A_i]$ denote the indicator function of $A_i$; then the $I[A_i]$ ($i=1,2,\dots$) are i.i.d., and by the strong law of large numbers

$$
\frac1n\sum_{i=1}^nI[A_i]\to p\quad\text{a.s.}\ (n\to\infty).
$$

By the strong law $\frac1n\sum_{j=1}^nX_j\to\mu$ a.s., with $E\,I[A_i]=P(A_i)=p$, just take $I[A_i]$ as the random variables. Then

$$
\sum_{i=1}^\infty I[A_i]=\lim_{n\to\infty}n\cdot\Big(\frac1n\sum_{i=1}^nI[A_i]\Big)=\lim_{n\to\infty}n\cdot\lim_{n\to\infty}\frac1n\sum_{i=1}^nI[A_i]=\lim_{n\to\infty}np=\infty,
$$

which shows that the probability that infinitely many $A_i$ occur is 1.

**Example 2** 4.2 (The principle behind computing $n$-fold integrals on a computer) In many applications one needs to compute an $n$-fold integral

$$
\int_Dg(\boldsymbol x)\,d\boldsymbol x,
$$

where $D$ is a bounded region and $g(\boldsymbol x)$ is an absolutely integrable function. The integral can be computed using random numbers generated by a computer.

Take a rectangular box in $\mathbb R^n$, call it $A$, containing $D$. Use the computer to generate, for a sequence of mutually independent random variables uniformly distributed on $A$, the observed values $\{\boldsymbol\xi_n\}$. Define

$$
I_D(\boldsymbol\xi_j)=\begin{cases}1,&\boldsymbol\xi_j\in D,\\ 0,&\boldsymbol\xi_j\in\overline D,\end{cases}
$$

Then $\{g(\boldsymbol\xi_j)I_D(\boldsymbol\xi_j)\}$ is an i.i.d. random sequence. By Thm 4.3,

$$
\begin{aligned} \lim_{n\to\infty}\frac1n\sum_{j=1}^ng(\boldsymbol\xi_j)I_D(\boldsymbol\xi_j)&=E\big[g(\boldsymbol\xi_1)I_D(\boldsymbol\xi_1)\big] =\int_{\mathbb R^n}g(\boldsymbol\xi_1)I_D(\boldsymbol\xi_1)\,f(\boldsymbol\xi_1)\,d\boldsymbol\xi_1\\ &=\int_Dg(\boldsymbol x)\frac{1}{m(A)}\,d\boldsymbol x=\frac{1}{m(A)}\int_Dg(\boldsymbol x)\,d\boldsymbol x . \end{aligned}
$$

$g(\boldsymbol\xi_1)I_D(\boldsymbol\xi_1)$ is a function of a random vector, and we take its expectation; $g\,I_D$ restricts the integration region to $D$, and the joint density is $f=1/m(A)$. Hence

$$
m(A)\lim_{n\to\infty}\frac1n\sum_{j=1}^ng(\boldsymbol\xi_j)I_D(\boldsymbol\xi_j)=\int_Dg(\boldsymbol x)\,d\boldsymbol x .
$$

So when enough points are taken, i.e. $n$ is large enough,

$$
\frac{m(A)}{n}\sum_{j=1}^ng(\boldsymbol\xi_j)I_D(\boldsymbol\xi_j)\approx\int_Dg(\boldsymbol x)\,d\boldsymbol x .
$$

**Example 3** 4.3 If $g(\boldsymbol x)$ is an absolutely integrable function on $\mathbb R^n$, the integral $\int_{\mathbb R^n}g(\boldsymbol x)\,d\boldsymbol x$ can likewise be approximated using random numbers.

First generate observed values $\{\boldsymbol\xi_j\}$ of a sequence of i.i.d. random vectors. The simplest way is to take the components of $\boldsymbol\xi_j$ i.i.d. with the **Cauchy distribution**. Cauchy distribution: $U=X/Y$ ($V=X^2+Y^2$), where $X,Y$ are independent standard normal; then $U$ has density $\dfrac{1}{\pi(1+u^2)}$. Let $f(\boldsymbol x)$ denote the joint density of $\boldsymbol\xi_j$; then

$$
\frac{g(\boldsymbol\xi_j)}{f(\boldsymbol\xi_j)},\qquad j=1,2,\dots
$$

is an i.i.d. random sequence. By Thm 4.3,

$$
\lim_{n\to\infty}\frac1n\sum_{j=1}^n\frac{g(\boldsymbol\xi_j)}{f(\boldsymbol\xi_j)}=E\Big(\frac{g(\boldsymbol\xi_j)}{f(\boldsymbol\xi_j)}\Big)=\int_{\mathbb R^n}\frac{g(\boldsymbol x)}{f(\boldsymbol x)}f(\boldsymbol x)\,d\boldsymbol x=\int_{\mathbb R^n}g(\boldsymbol x)\,d\boldsymbol x\quad\text{a.s.}
$$

For large $n$,

$$
\frac1n\sum_{j=1}^n\frac{g(\boldsymbol\xi_j)}{f(\boldsymbol\xi_j)}\approx\int_{\mathbb R^n}g(\boldsymbol x)\,d\boldsymbol x .
$$

In fact, over all of $\mathbb R^n$ any density $f(\boldsymbol x)$ with full support will do.

**Example 4** 4.4 Let $\{X_j\}$ be an i.i.d. random sequence on the probability space $(\Omega,\mathcal F,P)$, and let $x_j$ denote the observed value of $X_j$ (i.e. for a fixed $\omega\in\Omega$, $x_j=X_j(\omega)$). Then with probability 1, the observed sequence $\{x_j\}$ determines the distribution function of $X_j$, $F(x)$.

*Proof.* $\forall x\in(-\infty,\infty)$, define (i.e. $I[\{X_j\le x\}]$)

$$
g(X_j)=\begin{cases}1,&X_j\le x,\\ 0,&X_j>x,\end{cases}\qquad j=1,2,\dots
$$

Then $\{g(X_j)\}$ is an i.i.d. random sequence (which follows from $\{X_j\}$ being i.i.d.). By the strong law of large numbers,

$$
\lim_{n\to\infty}\frac1n\sum_{j=1}^ng(X_j)=Eg(X_j)=P(X_j\le x)=F(x)\quad\text{a.s.},
$$

so with probability 1 we have $\displaystyle\lim_{n\to\infty}\frac1n\sum_{j=1}^ng(x_j)=F(x)$. $\square$

The strong law is a stronger statement than the weak law: strong $\Rightarrow$ weak.

> **[Thm 4.5]**
>
> If $\xi_n\to\xi$ a.s., then $\xi_n\xrightarrow{P}\xi$.

Recall: $\xi_n\xrightarrow{P}\xi\iff\lim_{n\to\infty}P(|\xi_n-\xi|\ge\varepsilon)=0$.

*Proof.* $\forall\varepsilon>0$, the event $\bigcap_{n=1}^\infty\bigcup_{k=n}^\infty\{|\xi_k-\xi|\ge\varepsilon\}$ (the upper limit) means that infinitely many of the $\{|\xi_k-\xi|\ge\varepsilon\}$ occur. Then

$$
\xi_n\to\xi\ \text{a.s.}\ \Rightarrow\ P\Big(\bigcap_{n=1}^\infty\bigcup_{k=n}^\infty\{|\xi_k-\xi|\ge\varepsilon\}\Big)=0
$$

(a.s. convergence $\Rightarrow$ infinitely many $\{|\xi_k-\xi|<\varepsilon\}$ occur, only finitely many $\{|\xi_k-\xi|\ge\varepsilon\}$ occur $\Rightarrow$ the probability above is 0). $\bigcap_{n=1}^\infty\bigcup_{k=n}^\infty\{|\xi_k-\xi|\ge\varepsilon\}$ is the upper limit. From $\{|\xi_n-\xi|\ge\varepsilon\}\subset\bigcup_{k=n}^\infty\{|\xi_k-\xi|\ge\varepsilon\}$ and the continuity of probability,

$$
\lim_{n\to\infty}P(|\xi_n-\xi|\ge\varepsilon)\le\lim_{n\to\infty}P\Big(\bigcup_{k=n}^\infty\{|\xi_k-\xi|\ge\varepsilon\}\Big)=P\Big(\bigcap_{n=1}^\infty\bigcup_{k=n}^\infty\{|\xi_k-\xi|\ge\varepsilon\}\Big)=0 .
$$

So $\xi_n\to\xi$ a.s. $\Rightarrow$ $\xi_n\xrightarrow{P}\xi$. $\square$

**Exercise 5.4.**

1.  Let $X$ be a random variable and $a$ a constant. Prove that $E(X^4)<\infty\iff E(X-a)^4<\infty$.

2.  Let $\{X_k\}$ be i.i.d. with common expectation $\mu$. Prove that $S_n=\sum_{k=1}^nX_k$ grows at rate $n$ in probability, i.e. $\forall\varepsilon>0$,

$$
\lim_{n\to\infty}P\big(n(\mu-\varepsilon)\le S_n\le n(\mu+\varepsilon)\big)=1 .
$$

*Proof.*

$$
\iff\lim_{n\to\infty}P\Big(\Big|\frac1nS_n-\mu\Big|\le\varepsilon\Big)=1
$$

$$
\iff\lim_{n\to\infty}P\Big(\Big|\frac1nS_n-\mu\Big|\ge\varepsilon\Big)=0\iff\frac1nS_n\xrightarrow{P}\mu\quad\text{(weak law of large numbers)},
$$

by i.i.d., easy to prove.

## 9　The Central Limit Theorem

The strong and weak laws of large numbers discuss, respectively, the convergence in probability and the almost sure convergence of partial sums of a random sequence. The **central limit theorem** discusses, for sufficiently large $n$, the probability distribution of the partial sum $X_1+\dots+X_n$ of random variables.

## 9.1　The Distribution of a Sum of Random Variables

**Example 1** 5.1 If $\{X_j\}$ are i.i.d. with the two-point distribution $B(1,p)$, then the partial sum $S_n=\sum_{j=1}^nX_j\sim B(n,p)$. The probability distribution of $B(n,p)$ looks more and more like a normal density.

**Example 2** 5.2 If $\{X_j\}$ are i.i.d. with the Poisson distribution $P(\lambda)$, then $S_n\sim P(n\lambda)$. As $n$ increases, the broken-line plot of the probability distribution looks more and more like a normal density.

**Example 3** 5.3 If $\{X_j\}$ are i.i.d. with the geometric distribution $G(p)$, then $S_n$ has the **Pascal distribution**

$$
P(S_n=k)=C_{k-1}^{n-1}p^nq^{k-n}.
$$

As $n$ increases, the broken-line plot of the probability distribution looks more and more like a normal density.

**Example 4** 5.4 $X\sim\mathcal E(\lambda)$ has characteristic function

$$
\phi(t)=Ee^{itX}=\int_0^\infty e^{itx}\lambda e^{-\lambda x}\,dx=\Big(1-\frac{it}{\lambda}\Big)^{-1}.
$$

If $X_j\sim\mathcal E(\lambda)$ and $\{X_j\}$ are i.i.d., then $S_n$ has characteristic function

$$
\phi_n(t)=[\phi(t)]^n=\Big(1-\frac{it}{\lambda}\Big)^{-n}.
$$

We find that the characteristic function of the $\Gamma(n,\lambda)$ distribution is

$$
\begin{aligned} \phi_\Gamma(t)&=\int_0^\infty e^{itx}\frac{\lambda^n}{\Gamma(n)}x^{n-1}e^{-\lambda x}\,dx =\frac{\lambda^n}{(\lambda-it)^n\Gamma(n)}\int_0^\infty[(\lambda-it)x]^{n-1}e^{-(\lambda-it)x}\,d(\lambda-it)x\\ &=\Big(\frac{\lambda}{\lambda-it}\Big)^n=\Big(1-\frac{it}{\lambda}\Big)^{-n}, \end{aligned}
$$

so $S_n$ has the $\Gamma(n,\lambda)$ distribution. As $n$ increases, the broken-line plot of the probability distribution looks more and more like a normal density.

**Example 5** 5.5 If $X_1,X_2,X_3$ are mutually independent and uniformly distributed on $(0,1)$, then $S_3=X_1+X_2+X_3$ has probability density

$$
f(x)=\begin{cases}x^2/2,&x\in[0,1),\\ -x^2+3x-\frac32,&x\in[1,2),\\ (3-x)^2/2,&x\in[2,3].\end{cases}
$$

The probability density is proportional to the area of the cross-section of the cube cut by a plane with normal vector $\boldsymbol n$.

![Figure 1](/posts/probability-theory-note/fig_1.png)

Using $ES_3=\frac32$, $\operatorname{var}(X_1)=\frac1{12}$, $\operatorname{var}(S_3)=3\operatorname{var}(X_1)=\frac14$, we can standardize it to the random variable

$$
\xi=\frac{S_3-ES_3}{\sqrt{\operatorname{var}(S_3)}}=\frac{S_3-3/2}{\sqrt{1/4}}=2S_3-3 .
$$

$\xi$ has density function

$$
g(\xi)=\Big|\frac{\partial s_3}{\partial\xi}\Big|f(s_3(\xi))=\frac12f\Big(\frac{\xi+3}2\Big),\qquad\text{i.e.}\quad g(x)=\frac12f\Big(\frac{x+3}2\Big),
$$

and $g(x)$ is essentially the same as the standard normal density $\varphi(x)$.

In computer simulations one often takes the standardized sum of 12 i.i.d. random variables uniformly distributed on $(0,1)$, $X_1,\dots,X_{12}$,

$$
\xi=\frac{\sum_{j=1}^{12}X_j-6}{\sqrt{12/12}}=\sum_{j=1}^{12}X_j-6
$$

as a standard normal random variable; its distribution is then almost indistinguishable from $\varphi(x)$. Compare §3.4 eg. 4.6, where standard normal random numbers are generated with the formulas $X_1=\sqrt{-2\ln U_1}\cos(2\pi U_2)$, $Y_1=\sqrt{-2\ln U_1}\sin(2\pi U_2)$. The present method saves computing time when a large number of normal random numbers are needed.

All the examples above show that the distribution of a sum of i.i.d. random variables is approximately normal. This is exactly the central limit theorem below.

## 9.2　The Central Limit Theorem

> **[Thm 5.1 (Central limit theorem)]**
>
> If the random sequence $\{X_j\}$ is i.i.d. with common expectation $\mu$ and variance $\sigma^2$, and the partial sum is defined by $S_n=\sum_{j=1}^nX_j$, then the standardization of $S_n$
>
> $$\xi_n=\frac{S_n-n\mu}{\sqrt{n\sigma^2}}$$
>
> **converges in distribution** to the standard normal distribution, i.e.
>
> $$\forall x\in\mathbb R,\qquad\lim_{n\to\infty}P(\xi_n\le x)=\Phi(x),$$
>
> where $\Phi(x)$ is the distribution function of the standard normal distribution.
>

*Proof.* We use characteristic functions. By Thm 2.3, it suffices to show that $\phi_n(t)$ converges to $\phi(t)$ everywhere.

First let $\mu=0$, $\sigma^2=1$.

$$
\phi(t)=Ee^{itX_1},\qquad \phi'(0)=iEX_1=0,\qquad \phi''(0)=i^2EX_1^2=-1 .
$$

Taylor-expanding $\phi(t)$ around $t=0$ gives

$$
\phi(t)=\phi(0)+\phi'(0)t+\frac12\phi''(0)t^2+o(t^2)=1-\frac{t^2}2+o(t^2).
$$

Then with $\xi_n=(X_1+\dots+X_n)/\sqrt n$,

$$
\begin{aligned} \phi_n(t)&=E\exp\Big(i\frac{t}{\sqrt n}(X_1+\dots+X_n)\Big)=\Big[E\exp\Big(i\frac{t}{\sqrt n}X_1\Big)\Big]^n=\Big[\phi\Big(\frac{t}{\sqrt n}\Big)\Big]^n\\ &=\Big[1-\frac{t^2}{2n}+o\Big(\frac{t^2}{n}\Big)\Big]^n, \end{aligned}
$$

$$
\lim_{n\to\infty}\Big(1-\frac{t^2}{2n}+o\Big(\frac{t^2}{n}\Big)\Big)^n=\lim_{n\to\infty}\Big(1-\frac{t^2}{2}\Big(1+2\frac{o(t^2/n)}{t^2/n}\Big)\frac1n\Big)^n=e^{-\frac{t^2}2}.
$$

So as $n\to\infty$, $\phi_n(t)\to e^{-t^2/2}$.

For general $\mu$, first standardize $X_j$ to $Y_j=\dfrac{X_j-\mu}{\sigma}$:

$$
\xi_n=\frac{1}{\sqrt n}\sum_{j=1}^n\frac{X_j-\mu}{\sigma}=\frac{1}{\sqrt n}\sum_{j=1}^n\frac{Y_j-0}{1}=\frac{1}{\sqrt n}\sum_{j=1}^nY_j .
$$

So the theorem holds. $\square$

> **[Cor 5.2]**
>
> Under the conditions of Thm 5.1, for sufficiently large $n$, the probability distribution of the partial sum $S_n=X_1+\dots+X_n$ can be approximated by the normal distribution $N(n\mu,n\sigma^2)$.

This explains the phenomena in eg. 5.1–5.5.

**Example 6** 5.6 Radiation harms the human body when $I_r>0.5\,\text{mr/h}$. A working color TV has $EI_r=0.036\,\text{mr/h}$ and $\operatorname{var}(I_r)=0.0081\,(\text{mr/h})^2$. With 16 color TVs running, find the probability that their radiation harms a person.

*Solution.* $S_n=X_1+\dots+X_{16}$, where $X_i$ is the radiation from the $i$-th TV. Then $\xi_n=\dfrac{S_n-n\mu}{\sqrt{n\sigma^2}}$ is approximately $N(0,1)$,

$$
P(S_n>0.5)=P\Big(\xi_n>\frac{0.5-16\times0.036}{\sqrt{16\times0.0081}}\Big)=P(\xi_n>-0.211)\approx\Phi(0.211)=0.58=58\%.
$$

> **[Cor 5.3]**
>
> If $S_n\sim B(n,p)$, $p=1-q\in(0,1)$, then
>
> $$\frac{S_n-np}{\sqrt{npq}}\xrightarrow{d}N(0,1)\quad\text{(convergence in distribution)}.$$
>

The closer $p$ is to $\frac12$, the faster the distribution of $S_n$ approaches the normal distribution.

**Example 7** 5.7 Let $X\sim N(0,1)$, $S_n\sim B(n,p)$, $p=1-q\in(0,1)$. For sufficiently large $n$, the distribution of $Y=\dfrac{S_n-np}{\sqrt{npq}}$ is approximately equal to that of $X$. For nonnegative integers $a,b$, since $S_n$ takes only nonnegative integer values,

$$
\begin{aligned} P(a\le S_n\le b)&=P(a-0.5\le S_n\le b+0.5) =P\Big(\frac{a-0.5-np}{\sqrt{npq}}\le\frac{S_n-np}{\sqrt{npq}}\le\frac{b+0.5-np}{\sqrt{npq}}\Big)\\ &\approx P\Big(\frac{a-0.5-np}{\sqrt{npq}}\le X\le\frac{b+0.5-np}{\sqrt{npq}}\Big) =\Phi\Big(\frac{b+0.5-np}{\sqrt{npq}}\Big)-\Phi\Big(\frac{a-0.5-np}{\sqrt{npq}}\Big). \end{aligned}
$$

So for nonnegative integers $a,b$ and $S_n\sim B(n,p)$ with $n$ large, we have the approximation formula

> **[Normal approximation to the binomial distribution]**
>
> $$P(a\le S_n\le b)\approx\Phi\Big(\frac{b+0.5-np}{\sqrt{npq}}\Big)-\Phi\Big(\frac{a-0.5-np}{\sqrt{npq}}\Big).$$
>

When $p$ is close to 0 or 1 the approximation is less accurate, so the formula works well when $\min\{np,nq\}\ge5$.

Reason for the $\pm0.5$: $P(a\le S_n\le b)=P(a-1< S_n< b+1)$, so we use $\pm0.5$ as an approximation. When $n$ is not large enough, the approximation $P(a\le S_n\le b)\approx\Phi\big(\frac{b+0.5-np}{\sqrt{npq}}\big)-\Phi\big(\frac{a-0.5-np}{\sqrt{npq}}\big)$ is better.

**Example 8** 5.8 A new drug has an effective rate of 80%. It is tested on 100 patients, and production is approved if at least 75 of them respond. Find the probability of approval.

*Solution.* $X_i=\begin{cases}1,&\text{person }i\text{ responds},\\ 0,&\text{person }i\text{ does not respond},\end{cases}$ $S_n=\sum_{i=1}^{100}X_i\sim B(100,0.8)$.

$$
P(S_n\ge75)=P(S_n>74.5)\approx P\Big(\frac{S_n-np}{\sqrt{npq}}>\frac{74.5-np}{\sqrt{npq}}\Big)=P\Big(\xi_n>-\frac{11}8\Big)=\Phi\Big(\frac{11}8\Big)=0.92,
$$

so the approval rate is 92%.

Thm 5.1 requires $\{X_j\}$ to be i.i.d. For independent but not identically distributed random sequences we have the **Lindeberg–Feller theorem**. If $\{X_j\}$ is an independent sequence,

$$
F_j(x)=P(X_j\le x),\qquad \mu_j=EX_j,\qquad \sigma_j^2=\operatorname{var}(X_j),
$$

define

$$
B_n^2=\operatorname{var}(X_1+\dots+X_n)=\sum_{j=1}^n\sigma_j^2 .
$$

> **[Thm 5.4 (Lindeberg–Feller)]**
>
> If $\{X_j\}$ is an independent sequence whose variance sequence $\{\sigma_j^2\}$ satisfies
>
> $$\lim_{n\to\infty}B_n=\infty,\qquad \lim_{n\to\infty}\sigma_n^2/B_n^2\to0,$$
>
> then the central limit theorem
>
> $$\lim_{n\to\infty}P\Big(\frac1{B_n}\sum_{j=1}^n(X_j-\mu_j)\le x\Big)=\Phi(x)$$
>
> holds if and only if the **Lindeberg condition** holds, i.e.
>
> $$\forall\varepsilon>0,\qquad\lim_{n\to\infty}\frac1{B_n^2}\sum_{j=1}^nE\big((X_j-\mu_j)^2I[|X_j-\mu_j|\ge\varepsilon B_n]\big)=0 .$$
>

The condition $\lim_{n\to\infty}B_n=\infty$, $\lim_{n\to\infty}\sigma_n^2/B_n^2\to0$ is a very weak one: it only requires that the variance of $X_n$ neither tend to 0 too fast nor grow to infinity too fast. Writing it as

$$
\operatorname{var}(X_1+\dots+X_n)\to\infty,\qquad\frac{\operatorname{var}(X_n)}{\operatorname{var}(X_1+\dots+X_n)}\to0
$$

shows that no single random variable in $\{X_j\}$ should play too large a role in the whole sequence.

Under the condition

$$
\forall\varepsilon>0,\qquad\lim_{n\to\infty}\frac1{B_n^2}\sum_{j=1}^nE\big((X_j-\mu_j)^2I[|X_j-\mu_j|\ge\varepsilon B_n]\big)=0
$$

we have

$$
\frac1{B_n}\max_{1\le j\le n}\{|X_j-\mu_j|\}\xrightarrow{P}0 .
$$

Again this is interpreted as: no single random variable plays too large a role in the whole sequence.

*Proof.* $\forall\varepsilon>0$, the Lindeberg condition $\Rightarrow\lim_{n\to\infty}\frac1{B_n^2}\sum_{j=1}^nE\big((X_j-\mu_j)^2I[|X_j-\mu_j|\ge\varepsilon B_n]\big)=0$, and we obtain

$$
\begin{aligned} P\Big(\frac1{B_n}\max_{1\le j\le n}\{|X_j-\mu_j|\}\ge\varepsilon\Big) &=P\Big(\max_{1\le j\le n}\{|X_j-\mu_j|\}\ge\varepsilon B_n\Big) =P\Big(\bigcup_{j=1}^n\{|X_j-\mu_j|\ge\varepsilon B_n\}\Big)\\ &\le\sum_{j=1}^nP(|X_j-\mu_j|\ge\varepsilon B_n)=\sum_{j=1}^nE\,I[|X_j-\mu_j|\ge\varepsilon B_n]\\ &\le\sum_{j=1}^nE\Big(\frac{(X_j-\mu_j)^2}{\varepsilon^2B_n^2}I[|X_j-\mu_j|\ge\varepsilon B_n]\Big)\\ &\le\frac1{\varepsilon^2B_n^2}\sum_{j=1}^nE\big((X_j-\mu_j)^2I[|X_j-\mu_j|\ge\varepsilon B_n]\big)\to0\quad(n\to\infty). \end{aligned}
$$

If $|X_j-\mu_j|\ge\varepsilon B_n$, then $\big(\frac{|X_j-\mu_j|}{\varepsilon B_n}\big)^2=\frac{(X_j-\mu_j)^2}{\varepsilon^2B_n^2}\ge1$, so $\frac{(X_j-\mu_j)^2}{\varepsilon^2B_n^2}I[|X_j-\mu_j|\ge\varepsilon B_n]\ge I[|X_j-\mu_j|\ge\varepsilon B_n]$. Hence $\forall\varepsilon>0$, $\lim_{n\to\infty}P\big(\frac1{B_n}\max_{1\le j\le n}\{|X_j-\mu_j|\}\ge\varepsilon\big)=0$, and so $\frac1{B_n}\max_{1\le j\le n}\{|X_j-\mu_j|\}\xrightarrow{P}0$. $\square$

As applications of Thm 5.4, we present two useful corollaries.

> **[Cor 5.5]**
>
> Let $\{X_j\}$ be an independent sequence. If there is a constant sequence $\{C_n\}$ such that $\forall n\ge1$, $\max_{1\le j\le n}|X_j-\mu_j|\le C_n$ a.s., and $\lim_{n\to\infty}\frac{C_n}{B_n}=0$, then
>
> $$\lim_{n\to\infty}P\Big(\frac1{B_n}\sum_{j=1}^n(X_j-\mu_j)\le x\Big)=\Phi(x).$$
>

*Proof.* It suffices to show that the Lindeberg condition holds. The Lindeberg condition: $\forall\varepsilon>0$,

$$
\lim_{n\to\infty}\frac1{B_n^2}\sum_{j=1}^nE\big((X_j-\mu_j)^2I[|X_j-\mu_j|\ge\varepsilon B_n]\big)=0 .
$$

$\forall\varepsilon>0$, for $n$ sufficiently large, $C_n<\varepsilon B_n$ (from $\lim_{n\to\infty}\frac{C_n}{B_n}=0$), so for $1\le j\le n$ we have $I[|X_j-\mu_j|\ge\varepsilon B_n]=0$ a.s. Therefore $\lim_{n\to\infty}\frac1{B_n^2}\sum_{j=1}^nE\big((X_j-\mu_j)^2I[|X_j-\mu_j|\ge\varepsilon B_n]\big)=0$, and the Lindeberg condition holds.

$\square$

> **[Cor 5.6]**
>
> Let $\{X_j\}$ be an independent sequence. If there is a constant $\delta>0$ such that
>
> $$\lim_{n\to\infty}\frac{1}{B_n^{2+\delta}}\sum_{j=1}^nE|X_j-\mu_j|^{2+\delta}=0,$$
>
> then $\displaystyle\lim_{n\to\infty}P\Big(\frac1{B_n}\sum_{j=1}^n(X_j-\mu_j)\le x\Big)=\Phi(x)$.
>

*Proof.* We only need to verify the Lindeberg condition. $\forall\varepsilon>0$,

$$
\begin{aligned} &\lim_{n\to\infty}\frac1{B_n^2}\sum_{j=1}^nE\big((X_j-\mu_j)^2I[|X_j-\mu_j|\ge\varepsilon B_n]\big)\\ &\le\lim_{n\to\infty}\frac1{B_n^2}\sum_{j=1}^nE\Big(\frac{(X_j-\mu_j)^2|X_j-\mu_j|^\delta}{\varepsilon^\delta B_n^\delta}I[|X_j-\mu_j|\ge\varepsilon B_n]\Big)\\ &\le\lim_{n\to\infty}\frac{1}{\varepsilon^\delta B_n^{2+\delta}}\sum_{j=1}^nE|X_j-\mu_j|^{2+\delta}\\ &=\frac1{\varepsilon^\delta}\lim_{n\to\infty}\frac{1}{B_n^{2+\delta}}\sum_{j=1}^nE|X_j-\mu_j|^{2+\delta}=0 . \end{aligned}
$$

Proven! $\square$

**Exercise 5.5.**

1.  Give an example of an identically distributed random sequence with $\operatorname{var}(X_1)=\sigma^2<\infty$ for which the central limit theorem fails. Not independent: $X_1=X_2=\dots=X_n$.

2.  If $\sqrt n\,\xi_n\xrightarrow{d}N(0,1)$, prove that $\xi_n\xrightarrow{P}0$.

*Proof.* We show that $\lim_{n\to\infty}P(|\xi_n|\ge\varepsilon)=0$, $\forall\varepsilon>0$, i.e. $\xi_n\xrightarrow{P}0$. From $\sqrt n\,\xi_n\xrightarrow{d}N(0,1)$,

$$
\begin{aligned} &\lim_{n\to\infty}P(\sqrt n\,\xi_n\le x)=\Phi(x),\qquad \lim_{n\to\infty}P\Big(\xi_n\le\frac{x}{\sqrt n}\Big)=\Phi(x),\\ &\lim_{n\to\infty}P\Big(|\xi_n|\le\frac{x}{\sqrt n}\Big)=\Phi(x)-\Phi(-x),\qquad \lim_{n\to\infty}P\Big(|\xi_n|\ge\frac{x}{\sqrt n}\Big)=1+\Phi(-x)-\Phi(x). \end{aligned}
$$

$\forall\varepsilon>0$, $|\xi_n|\ge\varepsilon\iff|\xi_n|\ge\frac{x_\varepsilon}{\sqrt n}$, $x_\varepsilon=\sqrt n\,\varepsilon$,

$$
\lim_{n\to\infty}P(|\xi_n|\ge\varepsilon)=\lim_{n\to\infty}\big[1+\Phi(-\sqrt n\,\varepsilon)-\Phi(\sqrt n\,\varepsilon)\big]=1+0-1=0 .
$$

Proven!

3.  Let $X\sim B(n,p)$. For $k\ge1$, use integration by parts to prove

$$
P(X\ge k)=\sum_{j=k}^nC_n^jp^j(1-p)^{n-j}=kC_n^k\int_0^pt^{k-1}(1-t)^{n-k}\,dt .
$$

*Proof.*

$$
\begin{aligned} \text{RHS}&=C_n^k\int_0^p(1-t)^{n-k}\,d(t^k)=C_n^k\,t^k(1-t)^{n-k}\Big|_0^p+C_n^k\int_0^p(n-k)(1-t)^{n-k-1}t^k\,dt\\ &=C_n^kp^k(1-p)^{n-k}+\frac{n!}{k!(n-k)!}\cdot\frac{n-k}{k+1}\int_0^p(1-t)^{n-k-1}(k+1)t^k\,dt\\ &=C_n^kp^k(1-p)^{n-k}+C_n^{k+1}\int_0^p(1-t)^{n-(k+1)}\,d(t^{k+1})=\cdots \end{aligned}
$$

Proven!

4.  If $X\sim B(n,p_1)$, $Y\sim B(n,p_2)$, $p_1< p_2$, then $\forall k\ge1$, $P(X\ge k)< P(Y\ge k)$:

$$
P(X\ge k)=kC_n^k\int_0^{p_1}t^{k-1}(1-t)^{n-k}\,dt,\qquad P(Y\ge k)=kC_n^k\int_0^{p_2}t^{k-1}(1-t)^{n-k}\,dt,
$$

$0< p_1< p_2<1\Rightarrow P(Y\ge k)>P(X\ge k)$.

## 10　Convergence of Random Variables (\*)

Let $\xi_n,\xi$ have distribution functions $F_n(x)=P(\xi_n\le x)$ and $F(x)=P(\xi\le x)$. Let us recall the three modes of convergence of random variables:

1.  If for each continuity point of $F$, call it $x$, we have $F_n(x)\to F(x)$, then $\xi_n$ converges in distribution to $\xi$, $\xi_n\xrightarrow{d}\xi$;

2.  If $\forall\varepsilon>0$, $\lim_{n\to\infty}P(|\xi_n-\xi|\ge\varepsilon)=0$, then $\xi_n$ converges in probability to $\xi$, $\xi_n\xrightarrow{P}\xi$;

3.  If $P(\lim_{n\to\infty}\xi_n=\xi)=1$, then $\xi_n$ converges almost surely to $\xi$, $\xi_n\to\xi$ a.s.

> **[Thm 6.1]**
>
> Among the three modes of convergence, (3) $\Rightarrow$ (2) $\Rightarrow$ (1).

*Proof.* (3) $\Rightarrow$ (2) is Thm 4.5 (strong law $\Rightarrow$ weak law). $P(\lim_{n\to\infty}\xi_n=\xi)=1\Rightarrow$: $\forall\varepsilon>0$, $\bigcap_{n=1}^\infty\bigcup_{k=n}^\infty\{|\xi_k-\xi|\ge\varepsilon\}$ means that infinitely many $\{|\xi_k-\xi|\ge\varepsilon\}$ occur. Since $\xi_n\to\xi$ a.s., infinitely many $\{|\xi_k-\xi|<\varepsilon\}$ occur, so $P\big(\bigcap_{n=1}^\infty\bigcup_{k=n}^\infty\{|\xi_k-\xi|\ge\varepsilon\}\big)=0$. Moreover $P(|\xi_n-\xi|\ge\varepsilon)\le P\big(\bigcup_{k=n}^\infty\{|\xi_k-\xi|\ge\varepsilon\}\big)$,

$$
\lim_{n\to\infty}P(|\xi_n-\xi|\ge\varepsilon)\le\lim_{n\to\infty}P\Big(\bigcup_{k=n}^\infty\{|\xi_k-\xi|\ge\varepsilon\}\Big)=P\Big(\bigcap_{n=1}^\infty\bigcup_{k=n}^\infty\{|\xi_k-\xi|\ge\varepsilon\}\Big)=0
$$

($\bigcup_{k=n}^\infty$ is monotonically decreasing). Proven!

Next we prove (2) $\Rightarrow$ (1). For a continuity point of $F$, call it $x$, take $\delta>0$, $x_0\overset{\text{def}}{=}x-\delta$, $x_1\overset{\text{def}}{=}x+\delta$. (We bound the absolute value from above in both directions.)

$$
\begin{aligned} F_n(x)-F(x)&=P(\xi_n\le x)-F(x)=P(\xi_n\le x,\ \xi>x_1)+P(\xi_n\le x,\ \xi\le x_1)-F(x)\\ &\le P(|\xi_n-\xi|>\delta)+F(x_1)-F(x),\\[2pt] F(x)-F_n(x)&=[1-P(\xi>x)]-[1-P(\xi_n>x)]=P(\xi_n>x)-P(\xi>x)\\ &=P(\xi_n>x,\ \xi\le x_0)+P(\xi_n>x,\ \xi>x_0)-P(\xi>x)\\ &\le P(|\xi_n-\xi|>\delta)+P(\xi>x_0)-P(\xi>x)=P(|\xi_n-\xi|>\delta)+F(x)-F(x_0). \end{aligned}
$$

$\delta$ is required to make $F$ continuous at $x\pm\delta$; since $F$ is continuous at $x$, such a $\delta$ exists. We get (adding the two upper bounds for the absolute value)

$$
{}|F_n(x)-F(x)|\le2P(|\xi_n-\xi|>\delta)+F(x_1)-F(x_0).
$$

As $n\to\infty$, $\lim_{n\to\infty}P(|\xi_n-\xi|>\delta)=0$, so $\varlimsup_{n\to\infty}|F_n(x)-F(x)|\le F(x_1)-F(x_0)$; as $\delta\to0$, $F(x_1)-F(x_0)\to0$, hence $\varlimsup_{n\to\infty}|F_n(x)-F(x)|=0$. $\square$

**Example 1** 6.1 Give an example showing that $\xi_n\xrightarrow{d}\xi$ does not imply $\xi_n\xrightarrow{P}\xi$.

Let $\{\xi_n\}$ be i.i.d. with the $N(0,1)$ distribution. Then the $\xi_n$ share the same distribution function $\Phi(x)$, so $\xi_n\xrightarrow{d}\xi_1$. Since $\xi_n-\xi_1\sim N(0,2)$, we have $\dfrac{\xi_n-\xi_1}{\sqrt2}\sim N(0,1)$, and $\forall n\ge1$,

$$
P(|\xi_n-\xi_1|>\sqrt2)\ge P(|\xi_n-\xi_1|/\sqrt2>1)>0,
$$

so $\xi_n\xrightarrow{P}\xi_1$ does not hold.

**Example 2** 6.2 Give an example showing that $\xi_n\xrightarrow{P}\xi$ does not imply $\xi_n\to\xi$ a.s.

*Solution.* Let $X\sim U(0,1)$, let $\mathcal F$ be the collection of all Borel measurable subsets of $\Omega=[0,1]$, and for an event $A\in\mathcal F$ define $P(A)=P(X\in A)$; then $(\Omega,\mathcal F,P)$ is a probability space. Define

$$
A_{kj}=\Big[\frac{j-1}k,\frac jk\Big],\quad1\le j\le k;
$$

$$
B_1=A_{11},\ \ B_2=A_{21},\ B_3=A_{22},\ \ B_4=A_{31},\ B_5=A_{32},\ B_6=A_{33},\ \dots
$$

Then define random variables on $(\Omega,\mathcal F,P)$ by

$$
\xi_n(\omega)=\begin{cases}1,&\omega\in B_n,\\ 0,&\omega\in\Omega-B_n,\end{cases}\qquad n=1,2,\dots
$$

$\forall\varepsilon\in(0,1)$, $P(\xi_n>\varepsilon)=P(\omega\in B_n)=P(X\in B_n)$. As $n\to\infty$, $k\to\infty$ and $m(B_n)\to0$, so $P(\xi_n>\varepsilon)=P(X\in B_n)\to0$. That is, $\xi_n\xrightarrow{P}0$, but it is easy to see that $\forall\omega\in\Omega$, $\xi_n(\omega)\to0$ fails, i.e. $P(\lim_{n\to\infty}\xi_n=0)$ ... $B_n$ prescribes an interval that keeps moving:

![Figure 2](/posts/probability-theory-note/fig_2.png)

There are two further definitions of convergence of random variables:

1.  If $E|\xi_n-\xi|\to0$, then $\xi_n$ converges in $L^1$ to $\xi$;

2.  If $E(\xi_n-\xi)^2\to0$, then $\xi_n$ converges to $\xi$ in mean square.

> **[Thm 6.2]**
>
> With the statements above, (5) $\Rightarrow$ (4) $\Rightarrow$ (2).

*Proof.* (5) $\Rightarrow$ (4): the inner-product (Cauchy–Schwarz) inequality

$$
E|\xi_n-\xi|\le\big(E(\xi_n-\xi)^2\cdot E(1)\big)^{1/2}\to0 .
$$

(4) $\Rightarrow$ (2): Markov's inequality, $\forall\varepsilon>0$,

$$
P(|\xi_n-\xi|\ge\varepsilon)\le\frac1\varepsilon E|\xi_n-\xi|\to0 .
$$

$\square$

**Example 3** 6.3 Give an example showing that $\xi_n\to\xi$ a.s. does not imply $E|\xi_n-\xi|\to0$.

*Solution.* Take $X$ and $(\Omega,\mathcal F,P)$ from eg. 6.2, and define a sequence of random variables on $(\Omega,\mathcal F,P)$ by

$$
\xi_n(\omega)=\begin{cases}n,&\omega\in(0,1/n),\\ 0,&\omega\in\Omega-(0,1/n),\end{cases}\qquad n=1,2,\dots
$$

Then $\forall\omega\in\Omega$, $\xi_n(\omega)\to\xi\equiv0$ holds, so $\xi_n\to\xi$ a.s. holds. But $E|\xi_n-\xi|=E\xi_n=1\not\to0$.

**Example 4** 6.4 Give an example showing that $E|\xi_n-\xi|\to0$ does not imply $E(\xi_n-\xi)^2\to0$.

*Solution.* In eg. 6.3 above let

$$
\xi_n(\omega)=\begin{cases}\sqrt n,&\omega\in(0,1/n),\\ 0,&\omega\in\Omega-(0,1/n)\end{cases}
$$

Then $E|\xi_n-\xi|=E\xi_n=\frac{1}{\sqrt n}\to0$, but $E(\xi_n-\xi)^2=1\not\to0$.

**Exercise 5.6.** If $\xi_n\xrightarrow{d}c$, where $c$ is a constant, prove that $\xi_n\xrightarrow{P}c$.

*Proof.* $\xi_n\xrightarrow{d}c$, so

$$
F_\xi(x)=\begin{cases}0,&x< c,\\ 1,&x\ge c,\end{cases}\qquad \lim_{n\to\infty}F_{\xi_n}(x)=\begin{cases}0,&x< c,\\ 1,&x>c.\end{cases}
$$

$\xi_n\xrightarrow{P}c\iff\forall\varepsilon>0$, $\lim_{n\to\infty}P(|\xi_n-c|\ge\varepsilon)=0$.

$\forall\varepsilon>0$, $\forall\delta>0$, $\exists N_1$ such that $\forall n\ge N_1$, $|F_{\xi_n}(x)|\le\delta$ ($x< c$), $P(\xi_n\le c-\frac\varepsilon2)\le\frac\delta2$; $\exists N_2$ such that $\forall n\ge N_2$, $P(\xi_n< c+\frac\varepsilon2)\ge1-\frac\delta2$. So $\exists N$ such that $\forall n\ge N$,

$$
P\Big(|\xi_n-c|\le\frac\varepsilon2\Big)\ge1-\delta,\qquad P(|\xi_n-c|\ge\varepsilon)<\delta,
$$

i.e. $\lim_{n\to\infty}P(|\xi_n-c|\ge\varepsilon)=0$.

## Chapter 6　Introduction to Stochastic Processes

All random variables in this chapter are defined on the same probability space $(\Omega,\mathcal F,P)$, which we will not repeat.

## 11　The Poisson Process

## 11.1　Counting Processes

Let $N(t)$ denote the number of events of a certain kind occurring in the time interval $[0,t]$; then $N(t)$ is a random variable. Since $N(t)$ records the number of events occurring from 0 to $t$, $\{N(t);t\ge0\}$ is called a **counting process**, and we abbreviate $\{N(t);t\ge0\}$ as $\{N(t)\}$.

A counting process satisfies the following conditions:

1.  For $t\ge0$, $N(t)$ is a random variable taking nonnegative integer values;

2.  For $t>s\ge0$, $N(t)\ge N(s)$;

3.  For $t>s\ge0$, $N(t)-N(s)$ is the number of events occurring in the time interval $(s,t]$;

4.  For each fixed $\omega\in\Omega$, $N(t,\omega)$, as a function of $t$ on $[0,+\infty)$, is nondecreasing and right-continuous.

For a fixed $\omega\in\Omega$, $\{N(t,\omega)\}$ (a function of $t$ for fixed $\omega$) is usually called a realization or a sample path of the counting process $\{N(t)\}$ (a random variable); it is a record curve of the events that occur as time goes on. This curve is a nondecreasing, right-continuous step function.

For example: $N(t)$ is the number of cars entering a certain university in $[0,t]$; the number of text messages received in $[0,t]$; the number of product-quality complaints received in $[0,t]$.

**① Independent-increment processes.** If the numbers of events occurring in disjoint time intervals are mutually independent, the counting process $\{N(t)\}$ is said to have **independent increments**. Having independent increments is equivalent to the following: for any positive integer $n$ and $0< t_1<\dots< t_n$, the random variables

$$
N(0),\ N(t_1)-N(0),\ \dots,\ N(t_n)-N(t_{n-1})
$$

are mutually independent. A counting process with independent increments is called an **independent-increment process**.

**② Stationary-increment processes.** If the probability distribution of the number of events occurring is the same in time intervals of equal length, the counting process is said to have **stationary increments**: $\forall s>0$, $t_2>t_1\ge0$, the random variables $N(t_2)-N(t_1)$ and $N(s+t_2)-N(s+t_1)$ have the same distribution. A counting process with stationary increments is called a **stationary-increment process**.

**Example 1** 1.1 Let $N(t)$ be the number of particles emitted by the radioactive substance polonium in $[0,t]$ (these are $\alpha$ particles). Then $\{N(t)\}$ is a counting process, and $\{N(t)\}$ has independent and stationary increments, hence an independent-increment process and a stationary-increment process.

## 11.2　The Poisson Process

> **[Def 1.1 (Poisson process)]**
>
> A counting process $\{N(t)\}$ satisfying the following conditions is called a **Poisson process** with intensity $\lambda$:
>
> 1.  $N(0)=0$;
>
> 2.  $\{N(t)\}$ is an independent-increment process;
>
> 3.  $\forall t>0,\ s\ge0$, $N(t+s)-N(s)$ has the Poisson distribution with parameter $\lambda t$, i.e.
>
> $$P\big(N(t+s)-N(s)=k\big)=\frac{(\lambda t)^k}{k!}e^{-\lambda t},\qquad k=0,1,\dots$$
>
> where the positive constant $\lambda$ is called the intensity of the Poisson process $\{N(t)\}$.

Condition (3) shows that a Poisson process is a stationary-increment process: the number of events occurring in $(s,s+t]$ has a Poisson distribution.

From $P(N(t+s)-N(s)=k)=\frac{(\lambda t)^k}{k!}e^{-\lambda t}$ ($k=0,1,\dots$) we know that, with probability 1, a Poisson process can have only finitely many events in a finite time interval $[0,t]$.

$$
EN(t)=E\big(N(t)-N(0)\big)=\lambda t,\qquad \operatorname{var}(N(t))=\lambda t,\qquad\text{hence}\ \ \lambda=\frac{EN(t)}{t},
$$

and $\lambda$ is the average number of events per unit time.

Def 1.1 has the advantage of being simple to use, but to decide whether a process is a Poisson process, the equivalent Def 1.2 is more effective.

> **[Def 1.2 (Equivalent definition of the Poisson process)]**
>
> A counting process $\{N(t)\}$ satisfying the following conditions is called a Poisson process with intensity $\lambda$: (1) $N(0)=0$; (2) $\{N(t)\}$ is an independent-increment process; (3) $\forall t\ge0$, as the positive number $h\to0$,
>
> $$\begin{cases}P\big(N(t+h)-N(t)=1\big)=\lambda h+o(h),\\ P\big(N(t+h)-N(t)\ge2\big)=o(h).\end{cases}$$
>

One can prove that Def 1.1 $\iff$ Def 1.2.

## 11.3　The Distribution of Arrival Times

If $\{N(t)\}$ is a Poisson process with intensity $\lambda$, define $S_0=0$, and let $S_n$ be the time at which the $n$-th event occurs, called the **$n$-th arrival time** (the arrival time of the $n$-th event). We have

$$
\begin{cases}\{N(t)\ge n\}=\{S_n\le t\},\\ \{N(t)=n\}=\{S_n\le t< S_{n+1}\},\end{cases}
$$

which is called the most basic relation between a Poisson process and the arrival times.

Next we compute the probability density of $S_n$. Using the relation above, the distribution function of $S_n$ is

$$
F_n(t)=P(S_n\le t)=P(N(t)\ge n)=1-P(N(t)< n)=1-\sum_{k=0}^{n-1}P(N(t)=k)=1-\sum_{k=0}^{n-1}\frac{(\lambda t)^k}{k!}e^{-\lambda t}.
$$

$F_n(t)$ is continuous and differentiable everywhere except at $t=0$:

$$
\begin{aligned} f_n(t)=\frac{dF_n(t)}{dt}&=-\Big(\sum_{k=0}^{n-1}\frac{(\lambda t)^k}{k!}(-\lambda)e^{-\lambda t}+\sum_{k=1}^{n-1}\frac{(\lambda t)^{k-1}}{(k-1)!}\lambda e^{-\lambda t}\Big) =\lambda e^{-\lambda t}\Big(\sum_{k=0}^{n-1}\frac{(\lambda t)^k}{k!}-\sum_{k=0}^{n-2}\frac{(\lambda t)^k}{k!}\Big)\\ &=\lambda\frac{(\lambda t)^{n-1}}{(n-1)!}e^{-\lambda t}=\frac{\lambda^nt^{n-1}e^{-\lambda t}}{\Gamma(n)},\qquad t\ge0, \end{aligned}
$$

which shows that $S_n\sim\Gamma(n,\lambda)$.

## 11.4　The Distribution of Waiting Times

$S_n$ is the $n$-th arrival time of the Poisson process; introduce $X_n=S_n-S_{n-1}$. $X_n$ is the time one waits, after the event numbered $n-1$ has occurred, for the event numbered $n$ to occur; we call $X_n$ the **$n$-th waiting time** (the waiting time before the $n$-th event).

> **[Thm 1.1]**
>
> The waiting times of a Poisson process $\{N(t)\}$, $X_1,X_2,\dots$, are mutually independent, and each $X_j$ has the exponential distribution with parameter $\lambda$, $\mathcal E(\lambda)$.

$EX_i=\frac1\lambda$ is the mean waiting time, and $\lambda t=EN(t)$ is the mean number of events in $[0,t]$. Hence $(EX_i)(EN(t))=t$ holds, i.e.

$$
[0,t]\ \text{: mean number of events}=\frac{\text{time}\ t}{\text{mean waiting time}} .
$$

## 12　Markov Chains

Let $\{X_n\}=\{X_n\mid n=0,1,\dots\}$ be a random sequence. If every $X_n$ takes values in $S$, then $S$ is called the **state space** of $\{X_n\}$, and the elements of $S$ are called states. When $S$ has only finitely or countably many states, we can number the states in $S$ and obtain a set $I$ of integer labels. For convenience, from now on we denote a state by its label (an isomorphism), so that $I$ becomes the state space of $\{X_n\}$. Below we always assume that the state space of $\{X_n\}$ is $I$, and we use $i,j,k,i_0,i_1$ etc. to denote states in $I$.

## 12.1　Markov Chains and Transition Probability Matrices

> **[Def 2.1 (Markov chain)]**
>
> If, $\forall$ positive integer $n$, we have
>
> $$\begin{aligned}P(X_{n+1}=j\mid X_n=i,X_{n-1}=i_{n-1},\dots,X_0=i_0)&=P(X_{n+1}=j\mid X_n=i)\\&=P(X_1=j\mid X_0=i),\end{aligned}$$
>
> then $\{X_n\}$ is called a time-homogeneous Markov chain, or simply a homogeneous Markov chain, or a Markov chain. In this case
>
> $$p_{ij}=P(X_1=j\mid X_0=i),\qquad i,j\in I$$
>
> is called the **transition probability** of the Markov chain $\{X_n\}$, and the matrix $\boldsymbol P=(p_{ij})=(p_{ij})_{i,j\in I}$ is called the **transition probability matrix** of $\{X_n\}$, or the transition matrix for short.
>

This is like independence at first order: the chain is not completely independent of the past. It is easy to see that each row of the transition matrix $\boldsymbol P$ sums to 1.

The intuitive understanding of a Markov chain is: given the present $B=\{X_n=i\}$, the future $A=\{X_{n+1}=j\}$ is independent of the past $C=\{X_{n-1}=i_{n-1},X_{n-2}=i_{n-2},\dots,X_0=i_0\}$. This property is customarily called the Markov property.

> **[Thm 2.1]**
>
> For events $A,B,C$ with $P(AB)>0$, the condition $P(C\mid BA)=P(C\mid B)$ is equivalent to the condition $P(AC\mid B)=P(A\mid B)P(C\mid B)$.

*Proof.* "$\Rightarrow$": $P(C\mid BA)=P(C\mid B)\Rightarrow$

$$
P(AC\mid B)=\frac{P(CBA)}{P(B)}=\frac{P(C\mid BA)P(BA)}{P(B)}=P(C\mid B)\frac{P(BA)}{P(B)}=P(C\mid B)P(A\mid B).
$$

"$\Leftarrow$":

$$
P(C\mid AB)=\frac{P(ABC)/P(B)}{P(AB)/P(B)}=\frac{P(AC\mid B)}{P(A\mid B)}=\frac{P(A\mid B)P(C\mid B)}{P(A\mid B)}=P(C\mid B).
$$

$\square$

Thm 2.1 says that $P(C\mid BA)=P(C\mid B)$ holds if and only if $P(AC\mid B)=P(A\mid B)P(C\mid B)$, i.e. given that $B$ has occurred, $A$ and $C$ are independent, i.e. under $P_B(\cdot)=P(\cdot\mid B)$, $A,C$ are independent. So the Markov chain $\{X_n\}$ has the Markov property: $\forall n\ge1$, given the present $B=\{X_n=i\}$, the future $A=\{X_{n+1}=j\}$ is independent of the past $C=\{X_{n-1}=i_{n-1},\dots,X_0=i_0\}$.

**Example 1** 2.1 (Simple random walk) A particle performs a simple random walk on the integer points of a line: after reaching a state, it moves one step to the right at the next move with probability $p$, and one step to the left with probability $q=1-p$. Let $X_0$ be the initial state of the particle and $X_n$ its state at time $n$; then $\{X_n\}$ is a Markov chain, and

$$
\begin{cases}p_{i,i-1}=P(X_{n+1}=i-1\mid X_n=i)=q&\text{(one step left)},\\ p_{i,i+1}=P(X_{n+1}=i+1\mid X_n=i)=p&\text{(one step right)}.\end{cases}
$$

**Example 2** 2.2 (Simple random walk with absorbing walls at both ends) The particle walks on the states $\{1,2,\dots,n-1\}$ according to the rule of eg. 2.1; once it reaches state $n$ or 0, it stays at $n$ or 0 forever. Let $X_0$ be the initial state and $X_n$ the state at time $n$; $\{X_n\}$ is a Markov chain:

$$
p_{ij}=\begin{cases}q,&\text{when }1\le i\le n-1,\ j=i-1,\\ p,&\text{when }1\le i\le n-1,\ j=i+1,\\ 1,&\text{when }(i,j)=(0,0)\text{ or }(n,n),\\ 0,&\text{else},\end{cases} \qquad \boldsymbol P=\begin{pmatrix} 1&0&0&0&\cdots&0&0&0\\ q&0&p&0&\cdots&0&0&0\\ 0&q&0&p&\cdots&0&0&0\\ \vdots&&\ddots&\ddots&\ddots&&&\vdots\\ 0&0&0&\cdots&q&0&p&0\\ 0&0&0&\cdots&0&q&0&p\\ 0&0&0&\cdots&0&0&0&1 \end{pmatrix}
$$

is the probability transition matrix (rows $i=0,\dots,n$, columns $j=0,\dots,n$).

Any Markov chain with transition matrix $\boldsymbol P$, $\{X_n\}$, can be interpreted as a random motion of a particle among the states $I$: after reaching state $i$, the probability that the particle moves to state $j$ at the next step is $p_{ij}$, independent of how it moved before reaching $i$.

**Recall:** ① if $P(AB)>0$, then $P_A(C\mid B)=P(C\mid BA)$; ② if $P(A)>0$ and $B_j$ is a complete system of events, then we have the law of total probability $P(C\mid A)=\sum_{j=1}^\infty P(C\mid B_jA)P(B_j\mid A)$.

Next we extend the Markov property.

> **[Thm 2.2]**
>
> If $I$ is the state space of the Markov chain $\{X_n\}$ and $A,A_j\subset I$, then
>
> 1.  $P(X_{n+k}=j\mid X_n=i)=P(X_k=j\mid X_0=i)$;
>
> 2.  $P(X_{n+k}=j\mid X_n=i,X_{n-1}\in A_{n-1},\dots,X_0\in A_0)=P(X_k=j\mid X_0=i)$;
>
> 3.  $P(X_{n+k}\in A\mid X_n=i,X_{n-1}\in A_{n-1},\dots,X_0\in A_0)=P(X_k\in A\mid X_0=i)$.

Thm 2.2 (3) says that, given $X_n=i$, the future $\{X_{n+k}\in A\}$ is independent of the past $C=\{X_{n-1}\in A_{n-1},\dots,X_0\in A_0\}$.

**Note.** If, $\forall$ positive integer $n$, only $P(X_{n+1}=j\mid X_n=i,X_{n-1}=i_{n-1},\dots,X_0=i_0)=P(X_{n+1}=j\mid X_n=i)$ holds, then $\{X_n\}$ is called an **inhomogeneous Markov chain**.

## 12.2　The Kolmogorov–Chapman Equation

By Thm 2.2 (1), the transition probability $P(X_{n+k}=j\mid X_n=i)$ does not depend on $n$, so we define

$$
p_{ij}^{(k)}=P(X_{n+k}=j\mid X_n=i)=P(X_k=j\mid X_0=i),\qquad i,j\in I,
$$

and call $p_{ij}^{(k)}$ the multi-step transition probability of $\{X_n\}$, i.e. the **$k$-step transition probability** ($k$-step for short); $\boldsymbol P^{(k)}=(p_{ij}^{(k)})$ is the multi-step transition probability matrix of $\{X_n\}$, i.e. the $k$-step transition probability matrix, or the $k$-step transition matrix for short. $\boldsymbol P^{(1)}=\boldsymbol P$, $\boldsymbol P^{(0)}=I$.

> **[Thm 2.3 (K–C equation)]**
>
> $\forall m,n\ge0$, we have
>
> $$p_{ij}^{(n+m)}=\sum_{k\in I}p_{ik}^{(m)}p_{kj}^{(n)},\qquad \boldsymbol P^{(n+m)}=\boldsymbol P^{n+m}.$$
>

*Proof.*

$$
\begin{aligned} p_{ij}^{(n+m)}&=P(X_{n+m}=j\mid X_0=i)=\sum_{k\in I}P(X_{n+m}=j\mid X_m=k,X_0=i)\,P(X_m=k\mid X_0=i)\\&\qquad\text{(law of total probability)}\\ &=\sum_{k\in I}P(X_{n+m}=j\mid X_m=k)\,P(X_m=k\mid X_0=i)=\sum_{k\in I}p_{kj}^{(n)}p_{ik}^{(m)} . \end{aligned}
$$

In matrix form this gives $\boldsymbol P^{(n+m)}=\boldsymbol P^{(n)}\boldsymbol P^{(m)}=\cdots=\boldsymbol P\boldsymbol P^{(n+m-1)}=\boldsymbol P^{n+m}$. $\square$

For convenience, below let $I=\{0,1,\dots\}$, let the one-step transition matrix of $\{X_n\}$ be $\boldsymbol P$, and let $X_0$ have probability distribution $p_j=P(X_0=j)$, $j\in I$. Then $\boldsymbol\pi(0)=(p_0,p_1,\dots)$ is called the **initial distribution** of $\{X_n\}$. Introduce the probability distribution of $X_n$, $p_j^{(n)}=P(X_n=j)$, $j\in I$, and $\boldsymbol\pi(n)=(p_0^{(n)},p_1^{(n)},\dots)$.

> **[Thm 2.4]**
>
> $$\boldsymbol\pi(n)=\boldsymbol\pi(n-1)\boldsymbol P=\boldsymbol\pi(0)\boldsymbol P^n .$$
>

*Proof.*

$$
p_j^{(n)}=P(X_n=j)=\sum_{i\in I}P(X_n=j\mid X_{n-1}=i)\,P(X_{n-1}=i)=\sum_{i\in I}p_{ij}\,p_i^{(n-1)}=\sum_{i\in I}p_i^{(n-1)}p_{ij},
$$

i.e. $\boldsymbol\pi(n)=\boldsymbol\pi(n-1)\boldsymbol P$, and hence $\boldsymbol\pi(n)=\boldsymbol\pi(n-1)\boldsymbol P=\boldsymbol\pi(n-2)\boldsymbol P^2=\cdots=\boldsymbol\pi(0)\boldsymbol P^n$.

$\square$

## 13　Time Series

A sequence of random variables $X_1,\dots,X_n,\dots$ arranged in time order is called a **time series**. Many time series exhibit stationarity after a suitable function transformation; a time series with stationarity is called a stationary sequence. For convenience, from now on we use $\mathbb Z$ for the set of all integers, $\mathbb N_+$ for the set of all positive integers, and $\mathbb N$ for either $\mathbb Z$ or $\mathbb N_+$.

## 13.1　Stationary Sequences and Their Autocovariance Functions

> **[Def 3.1 (Stationary sequence)]**
>
> If a time series $\{X_t\}=\{X_t\mid t\in\mathbb N\}$ satisfies
>
> 1.  for any $t\in\mathbb N$, $EX_t^2<\infty$;
>
> 2.  for any $t\in\mathbb N$, $EX_t=\mu$;
>
> 3.  for any $t,s\in\mathbb N$, $E(X_t-\mu)(X_s-\mu)=\gamma_{t-s}$,
>
> then $\{X_t\}$ is called a **stationary time series**, or a **stationary sequence** for short; the real sequence $\{\gamma_t\}$ is called the **autocovariance function** of $\{X_t\}$.

From the definition we see that, for a stationary sequence, the random variable $X_t$ has mean $EX_t$ and variance $\operatorname{var}(X_t)=E(X_t-\mu)^2$, both constants independent of $t$. For any $s,t\in\mathbb N$ and $k\in\mathbb N$, $(X_t,X_s)$ and the pair shifted by $k$ steps, $(X_{t+k},X_{s+k})$, have the same covariance (the covariance depends only on $|s-t|$):

$$
\operatorname{cov}(X_t,X_s)=\operatorname{cov}(X_{t+k},X_{s+k})=\gamma_{s-t}.
$$

The shift invariance of the covariance structure is the characteristic property of stationary sequences. For this reason a stationary sequence is also called a **second-order (covariance) stationary sequence**.

The statistical properties of a stationary sequence are fully reflected in its autocovariance function. One of the important features of time series analysis is to study the statistical properties of stationary sequences through the autocovariance function, so it is necessary to investigate the properties of $\{\gamma_t\}$.

The smaller the variance, the more the random variable concentrates around its expectation. In a stationary sequence every random variable has the same variance $\gamma_0$ and expectation $\mu$: $E(X_t-\mu)(X_t-\mu)=\gamma_{t-t}=\gamma_0$. When $\gamma_0=0$, every observed sample is the constant $\mu$ and there is nothing to analyze. From now on we always assume that the stationary sequences considered have variance $\gamma_0=\operatorname{var}(X_t)>0$.

$\gamma_t$ has the following properties:

1.  Symmetry: $\forall k\in\mathbb N$, $\gamma_k=\gamma_{-k}$;

2.  Non-negative definiteness: $\forall n\in\mathbb N_+$, the $n$-th order autocovariance matrix

$$
\Gamma_n=(\gamma_{k-j})_{k,j=1}^n=\begin{pmatrix}\gamma_0&\gamma_1&\cdots&\gamma_{n-1}\\ \gamma_1&\gamma_0&\cdots&\gamma_{n-2}\\ \vdots&\vdots&&\vdots\\ \gamma_{n-1}&\gamma_{n-2}&\cdots&\gamma_0\end{pmatrix}
$$

is a non-negative definite matrix;

3.  Boundedness: $|\gamma_k|\le|\gamma_0|$, $\forall k\in\mathbb N$.

Any real sequence satisfying properties (1)(2)(3) above is called a **non-negative definite sequence**. So the autocovariance function of every stationary sequence is a non-negative definite sequence. One can prove that every non-negative definite sequence can be the autocovariance function of some stationary sequence.

**Example 1** 3.1 (Harmonic stationary sequence) If $a,b$ are constants and $U\sim U(-\pi,\pi)$, then $X_t=b\cos(at+U)$, $t\in\mathbb N$, is a stationary sequence. Actually,

$$
\begin{aligned} \mu&=EX_t=\frac1{2\pi}\int_{-\pi}^{\pi}b\cos(at+u)\,du=0,\\ \gamma_{t-s}&=E(X_tX_s)=\frac1{2\pi}\int_{-\pi}^{\pi}b^2\cos(at+u)\cos(as+u)\,du\\ &=\frac1{2\pi}\int_{-\pi}^{\pi}b^2\cdot\frac12\big[\cos(a(t+s)+2u)+\cos(a(t-s))\big]\,du\\ &=\frac{b^2}2\cos(a(t-s)). \end{aligned}
$$

So both the observed samples of this stationary sequence and its autocovariance function $\gamma_k=\frac{b^2}2\cos(ak)$ are functions with angular frequency $a$ and period $\frac{2\pi}a$. This example shows that a stationary sequence can be strongly periodic.

## 13.2　White Noise

The simplest stationary sequence is white noise.

> **[Def 3.2 (White noise)]**
>
> If $\{\varepsilon_t\}$ is a stationary sequence and $\forall s,t\in\mathbb N$,
>
> $$E\varepsilon_t=\mu,\qquad \operatorname{cov}(\varepsilon_t,\varepsilon_s)=\begin{cases}\sigma^2,&t=s,\\ 0,&t\neq s,\end{cases}$$
>
> then $\{\varepsilon_t\}$ is called a **white noise**, written $\mathrm{WN}(\mu,\sigma^2)$.
>

If $\forall t\ge0$, $X_t$ is a random variable, then $\{X_t\}=\{X_t\mid t\ge0\}$ is called a **stochastic process**.

**Example 2** 3.2 (Brownian motion and Gaussian white noise) If a stochastic process $\{X_t\}$ satisfies (1) $X_0=0$ and $\forall t>s\ge0$, $X_t-X_s\sim N(0,t-s)$; (2) $\{X_t\}$ has independent increments, then $\{X_t\}$ is called a **standard Brownian motion**. For a standard Brownian motion, let $\varepsilon_n=X_{n+1}-X_n$ (the one-step increment), $n=1,2,\dots$; then $\{\varepsilon_n\}$ is a standard Gaussian white noise:

$$
E\varepsilon_n=0,\qquad \operatorname{cov}(\varepsilon_t,\varepsilon_s)=\begin{cases}1,&t=s,\\ 0,&t\neq s.\end{cases}
$$

## 13.3　Linear Stationary Sequences

If a real sequence $\{a_j\}$ satisfies $\sum_{j=-\infty}^{+\infty}a_j^2<\infty$, then $\{a_j\}$ is called square-summable. For a square-summable real sequence $\{a_j\}$, define the infinite moving sum of a zero-mean white noise $\{\varepsilon_t\}$

$$
X_t=\sum_{j=-\infty}^{\infty}a_j\varepsilon_{t-j},\qquad t\in\mathbb N .
$$

> **[Linear stationary sequence]**
>
> One can prove that $\{X_t\}$ is a stationary sequence with autocovariance function
>
> $$\gamma_k=\sigma^2\sum_{j=-\infty}^{\infty}a_ja_{j+k},\qquad k\in\mathbb N .$$
>

*Proof.*

$$
\begin{aligned} \gamma_k&=\operatorname{cov}(X_s,X_{s+k})=E\Big(\sum_{j=-\infty}^{+\infty}a_j\varepsilon_{s-j}\Big)\Big(\sum_{i=-\infty}^{+\infty}a_i\varepsilon_{s+k-i}\Big) =E\sum_{i,j=-\infty}^{+\infty}a_ia_j\,\varepsilon_{s-j}\varepsilon_{s+k-i}\\ &=\sum_{i,j=-\infty}^{+\infty}a_ia_j\,E(\varepsilon_{s-j}\varepsilon_{s+k-i})=\sum_{s-j=s+k-i}a_ia_j\sigma^2 =\sigma^2\sum_{i-j=k}a_ia_j=\sigma^2\sum_{j=-\infty}^{+\infty}a_{j+k}a_j . \end{aligned}
$$

Proven! $\square$

Linear stationary sequences describe a fairly broad class of stationary sequences. If $x_1,x_2,\dots,x_N$ are observed samples of a stationary sequence, define the sample mean

$$
\bar x=\frac1N\sum_{j=1}^Nx_j .
$$

As $N\to\infty$, as long as the sample autocovariance function

$$
\hat\gamma_k=\frac1N\sum_{t=1}^{N-k}(x_{t+k}-\bar x)(x_t-\bar x),\qquad1\le k\le\sqrt N
$$

tends to zero, this time series can be described by a linear stationary sequence. For most stationary time series encountered in practice, the sample autocovariance function $\hat\gamma_k$ converges to 0, so linear stationary sequences are one of the main objects of study in time series analysis.

The most commonly used model in applied time series analysis is the **one-sided moving average**, also called the one-sided infinite moving sum (only the right half of the sum is present):

$$
X_t=\sum_{j=0}^{\infty}a_j\varepsilon_{t-j},\qquad t\in\mathbb N,
$$

which means that the present observation $X_t$ is produced by the white noise at time $t$ and earlier, and is not affected by the white noise after time $t$ ($a_{j<0}=0$).

## 13.4　Linear Filtering of Time Series

In digital signal analysis and processing, a time series $\{X_t\}$ is called a **signal process**. By the usual definition, the frequency of a signal process is the number of oscillations of the signal per unit time. In some communication engineering problems, one often needs to design a linear filter that filters out the high-frequency noise in a signal; this is called a **linear low-pass filter**.

An absolutely summable real sequence $H=\{h_j\}$ is called a **time-invariant linear filter**. After passing a signal $\{X_t\}$ through the filter $H$, we get the output

$$
Y_t=\sum_{j=-\infty}^{\infty}h_jX_{t-j},\qquad t\in\mathbb N\quad\text{(infinite moving sum)}.
$$

If $\{X_t\}$ is a stationary signal (a stationary sequence) with expectation $EX_t=\mu$ and autocovariance function $\{\gamma_k\}$, one can prove that $\{Y_t\}$ is a stationary signal:

$$
\mu_Y=EY_t=\sum_{j=-\infty}^{\infty}h_jEX_{t-j}=\mu\sum_{j=-\infty}^{\infty}h_j,
$$

and has autocovariance function

$$
\gamma_Y(n)=\operatorname{cov}(Y_{n+1},Y_1)=\sum_{j,k=-\infty}^{+\infty}h_jh_k\,E\big[(X_{n+1-j}-\mu)(X_{1-k}-\mu)\big]=\sum_{j,k=-\infty}^{+\infty}h_jh_k\,\gamma_{n+k-j}.
$$

Let $M$ be a positive integer. If we take the time-invariant linear filter $H$ with

$$
h_j=\begin{cases}\dfrac1{2M+1},&|j|\le M\ \ (\text{}j=-M,\dots,0,\dots,M\text{}),\\[4pt] 0,&|j|>M,\end{cases}
$$

then

$$
Y_t=\frac1{2M+1}(X_{t-M}+\dots+X_t+\dots+X_{t+M}),\qquad t\in\mathbb N .
$$

Here $Y_t$ is a running average of $\{X_t\}$, which smooths the stationary signal $\{X_t\}$ and is effective at suppressing noise, especially high-frequency noise.

**Example 3** 3.3 (Filtering a cosine-wave signal) Let $\{\varepsilon_t\}$ be a zero-mean stationary sequence, $b$ a nonzero constant, $\omega$ a constant in $(0,\pi]$, and let the random variable $U$ be independent of $\{\varepsilon_t\}$ and uniformly distributed on $[0,2\pi]$ ($U\sim U(0,2\pi)$). The observed signal

$$
X_t=b\cos(\omega t+U)+\varepsilon_t,\qquad t\in\mathbb N
$$

is the superposition of the cosine-wave signal $\{b\cos(\omega t+U)\}$ and the random interference noise $\{\varepsilon_t\}$. By eg. 3.1, $\{b\cos(\omega t+U)\}$ is a stationary signal sequence with variance $\frac{b^2}2$ ($\gamma_0=\frac{b^2}2$), which reflects the strength of the signal; the strength of the noise is reflected by the variance of $\{\varepsilon_t\}$, $\sigma^2=\operatorname{var}(\varepsilon_t)$. The signal-to-noise ratio can be defined as $\dfrac{b^2}{2\sigma^2}$; the larger $\dfrac{b^2}{2\sigma^2}$ is, the easier the signal is to identify.

Apply the filter $h_j$ above to the signal $X_t=b\cos(\omega t+U)+\varepsilon_t$ ($t\in\mathbb N$). After processing,

$$
\begin{aligned} Y_t&=\frac1{2M+1}(X_{t-M}+\dots+X_{t+M})=\frac1{2M+1}\sum_{j=-M}^{M}\big[b\cos(\omega(t-j)+U)+\varepsilon_{t-j}\big]\\ &=\Big(\frac1{2M+1}\sum_{j=-M}^{M}b\cos(\omega t+U)\cos(\omega j)\Big)+\eta_t, \end{aligned}
$$

(pair the terms $j$ and $-j$: $b[\cos(\omega(t-j)+U)+\cos(\omega(t+j)+U)]=2b\cos(\omega t+U)\cos\omega j=b\cos(\omega t+U)\cos(\omega j)+b\cos(\omega t+U)\cos(\omega(-j))$; the $j=0$ term is $b\cos(\omega t+U)=b\cos(\omega t+U)$.) where $\eta_t=\dfrac1{2M+1}\sum_{j=-M}^{M}\varepsilon_{t-j}$ is a zero-mean stationary sequence (because $\{\varepsilon_t\}$ is a zero-mean stationary sequence).

## 14　Strictly Stationary Sequences

In time series analysis, two time series $\{X_t:t\in\mathbb N\}$ and $\{Y_t:t\in\mathbb N\}$ are said to have the same distribution if, $\forall$ positive integer $n$ and all $t_1,\dots,t_n\in\mathbb N$, the random vectors $(X(t_1),\dots,X(t_n))$ and $(Y(t_1),\dots,Y(t_n))$ have the same distribution ($X(t)=X_t$).

> **[Def 4.1 (Strictly stationary sequence)]**
>
> Let $\{X_t:t\in\mathbb N\}$ be a time series. If $\forall$ positive integer $n$ and every $k\in\mathbb N$, $(X_1,\dots,X_n)$ and $(X_{1+k},\dots,X_{n+k})$ have the same distribution, then $\{X_t:t\in\mathbb N\}$ is a **strictly stationary sequence**.

A strictly stationary sequence is characterized by the shift invariance of its distribution: $\forall$ fixed $k\ge1$, $\{X_t:t\in\mathbb N\}$ and $\{X_{t+k}:t\in\mathbb N\}$ have the same distribution. Hence $\forall$ multivariate function $\phi(x_1,\dots,x_m)$, $Y_t=\phi(X_{t+1},\dots,X_{t+m})$, $t\in\mathbb N$, is also a strictly stationary sequence.

If a strictly stationary sequence $\{X_t\}$ has finite variance $\operatorname{var}(X_t)$, then $\{X_t\}$ is necessarily a stationary sequence.

Stationary sequences: weakly stationary sequences, wide-sense stationary sequences; strictly stationary sequences.

## References

1.  何书元. *概率论*. 北京：北京大学出版社，2006.
