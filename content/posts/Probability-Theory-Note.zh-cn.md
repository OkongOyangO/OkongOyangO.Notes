---
title: "😕概率论note｜数学期望、特征函数、中心极限定理、随机过程简介"
date: 2020-02-18T15:18:11+08:00
draft: false
math: true
tags: ["Probability Theory", "Mathematics", "Handwritten Notes"]
categories: ["Physics Notes"]
---

😐利用寒假时间预习（摘抄）了概率论的相关内容，在此分享，欢迎各位dl交流与指正😐

<!--more-->

**手写原稿 PDF：**[probability_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/probability/probability_handwritten.pdf)

**LaTeX 排版 PDF：**[probability_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/probability/probability_latex.pdf)

> 原文发表于知乎：<https://zhuanlan.zhihu.com/p/107610292>

---

## 1　数学期望的性质

由 Thm 2.1，$\exists\,E(X)\iff\exists\,E(|X|)$。

> **【Thm 2.2】**
>
> 若 $E(|X_j|)<\infty$，$c_0,\dots,c_n\in\mathbb R$，则
>
> 1.  线性组合 $Y=c_0+c_1X_1+\dots+c_nX_n$ 的数学期望存在，且 $E(Y)=c_0+c_1E(X_1)+\dots+c_nE(X_n)$；
>
> 2.  若 $\{X_j\}$ 相互独立，则 $Z=X_1\cdots X_n$ 的数学期望存在，且 $E(Z)=E(X_1)\cdots E(X_n)$；
>
> 3.  若 $X_1\le X_2$ a.s.，则 $E(X_1)\le E(X_2)$。

*证明.* 只对 $\boldsymbol X$ 有联合密度 $f(\boldsymbol x)$ 的情况给出证明。

\(1\)

$$
\begin{aligned} E(|Y|)&\le|c_0|+\sum_{j=1}^n|c_j|\int_{\mathbb R^n}|x_j|f(\boldsymbol x)\,d\boldsymbol x =|c_0|+\sum_{j=1}^n|c_j|\,E(|X_j|)<\infty,\\ E(Y)&=c_0+\sum_{j=1}^nc_j\int_{\mathbb R^n}x_jf(\boldsymbol x)\,d\boldsymbol x=c_0+\sum_{j=1}^nc_jE(X_j). \end{aligned}
$$

以上即 (1)。

\(2\) 独立 $\Rightarrow$

$$
E(|Z|)=\int_{\mathbb R^n}|x_1\cdots x_n|f(\boldsymbol x)\,d\boldsymbol x =\int_{-\infty}^{+\infty}|x_1|f(x_1)\,dx_1\cdots\int_{-\infty}^{+\infty}|x_n|f(x_n)\,dx_n=\prod_jE(|X_j|),
$$

同理 $E(Z)=\prod_{j=1}^nE(X_j)$。

\(3\) 仅对 $Y=X_2-X_1$ 有概率密度的情况给出证明：

$$
E(X_2)-E(X_1)=E(Y)\ge0,\qquad g(y)\begin{cases}\ge0,&y\ge0,\\ =0,&y<0.\end{cases}
$$

$\square$

Note：为简化，将 $E$ 的括号省略。

**例 1** 2.6（超几何分布 $H(n,M,N)$）　 $N$ 件产品中有 $M$ 件正品，任取 $n$ 件，期望有几件正品？

$$
X_i=\begin{cases}1,&\text{第 }i\text{ 次取得正品},\\ 0,&\text{第 }i\text{ 次取得次品}.\end{cases}
$$

总有 $EX_i=M/N$，无论是否放回。则

$$
EY=EX_1+\dots+EX_n=\frac{nM}{N},\qquad P(Y=k)=\frac{C_M^kC_{N-M}^{n-k}}{C_N^n}.
$$

**例 2** 2.7　 $n$ 个不同的信笺随机放入 $n$ 个写好的信封，平均有几封正确搭配？

$$
X_i=\begin{cases}1,&\text{第 }i\text{ 封正确配对},\\ 0,&\text{第 }i\text{ 封错误配对},\end{cases}\qquad EX_i=\frac1n,
$$

则 $EY=EX_1+\dots+EX_n=\dfrac nn=1$。

**例 3** 2.8（收藏问题）　 盒中有一套邮票，共 $N$ 张，<u>有放回</u>地抽取，要收集 $k$ 张不同的邮票，期望抽取次数。

*解.* $S_k$：收集 $k$ 张不同的邮票的抽取次数，$S_0=0$。则 $X_k=S_k-S_{k-1}$ 为等待第 $k$ 张（下一张）出现的抽取次数，

$$
EX_k=\frac1p=\frac{1}{\frac{N-k+1}{N}}=\frac{N}{N-k+1},
$$

则

$$
ES_k=\sum_{j=1}^kEX_j=\sum_{j=1}^k\frac{N}{N-j+1}=N\Big(\sum_{j=1}^N\frac1j-\sum_{j=1}^{N-k}\frac1j\Big).
$$

由 $\ln(N+1)\le\sum_{j=1}^N\frac1j\le\ln N+1$，

$$
\sum_{j=1}^k\frac{N}{N-j+1}\approx N\ln\frac{N+1}{N-k+1}.
$$

于是

- $k=[\frac N2]$，$N\to\infty$，则 $ES_{[N/2]}\approx N\ln2=0.693N$；

- $k=N$，$N\to\infty$，则 $ES_N\approx N\ln(N+1)$。

**例 4** 2.9（Jordan 公式的证明）

$$
P\Big(\bigcup_{i=1}^nA_i\Big)=\sum_{k=1}^n(-1)^{k-1}p_k,\qquad p_k=\sum_{1\le j_1<\dots< j_k\le n}P(A_{j_1}\cdots A_{j_k}).
$$

*证明.* $I[A]$ 为 $A$ 的**示性函数**（indicator function），$I[A]=1-I[\bar A]$，$I[A]I[B]=I[AB]$。则

$$
\begin{aligned} I\Big[\bigcup_{j=1}^nA_j\Big]&=1-I\Big[\overline{\bigcup_{j=1}^nA_j}\Big]=1-I\Big[\bigcap_{j=1}^n\bar A_j\Big] =1-I[\bar A_1]I[\bar A_2]\cdots I[\bar A_n]\\ &=1-(1-I[A_1])(1-I[A_2])\cdots(1-I[A_n])\\ &=(-1)^0\big(I[A_1]+\dots+I[A_n]\big)\\ &\quad+(-1)^1\big(I[A_1A_2]+I[A_1A_3]+\dots+I[A_1A_n]+I[A_2A_3]+\dots+I[A_{n-1}A_n]\big)\\ &\quad+(-1)^2\big(I[A_1A_2A_3]+\dots+I[A_{n-2}A_{n-1}A_n]\big)\\ &\quad+\cdots+(-1)^{n-1}\big(I[A_1A_2\cdots A_n]\big). \end{aligned}
$$

由公式 $EI[A]=P(A)$，得

$$
EI\Big[\bigcup_{j=1}^nA_j\Big]=P\Big(\bigcup_{j=1}^nA_j\Big)=\sum_{k=1}^n(-1)^{k-1}p_k.
$$

$\square$

**例 5** 2.10　 若 $E|X|=0$，则 $P(X=0)=1$。

*证明.* $I[n|X|>1]\le n|X|$，

$$
P(n|X|>1)=EI[n|X|>1]\le nE|X|=0,
$$

则 $P(n|X|>1)=0$，$\forall n$；则 $P(|X|>\frac1n)=0$；则 $P(|X|=0)=1$。 $\square$

本题说明 $E|X|=0\iff X=0$ a.s.

> **【Def 2.1】**
>
> $X$ 为随机变量，$m$ 为正整数，$E|X|^m<\infty$，则称 $EX^m$ 为 $X$ 的 $m$ 阶**原点矩**（raw moment）， 称 $E(X-EX)^m$ 为 $X$ 的 $m$ 阶**中心矩**（central moment）。$m>2$ 时，将原点矩与中心矩统称为高阶矩。

**Thm.** 若 $\exists\,\mu=EX$，则 $E|X|^m<\infty\iff E|X-\mu|^m<\infty$。

**练习题 4.2** (2)

$$
\begin{aligned} E(X+Y)&=\int_0^2\!\!\int_0^1(x+y)f(x,y)\,dx\,dy =\frac25\int_0^2\!\!\int_0^1(x+y)(3x^3+xy)\,dx\,dy\\ &=\frac25\int_0^2\!\!\int_0^1\big(3x^4+(3x^3+x^2)y+xy^2\big)\,dx\,dy =\frac25\int_0^2\Big(\frac35+\frac{13}{12}y+\frac12y^2\Big)dy\\ &=\frac25\cdot\frac{47}{10}=\frac{47}{25}. \end{aligned}
$$

## 2　随机变量的方差

## 2.1　方差的定义

> **【Def】**
>
> 若 $\exists\,\mu=EX$，则 $\operatorname{var}(X)=\sigma_{XX}=E(X-\mu)^2$ 为**方差**（variance）。 当 $\operatorname{var}(X)<\infty$，称 $X$ 的方差有限；$\sigma_X=\sqrt{\operatorname{var}(X)}$ 为 $X$ 的**标准差**（standard deviation）。
> 
> $$\operatorname{var}(X)=E(X-\mu)^2=E(X^2-2\mu X+\mu^2)=EX^2-(EX)^2.$$
>

\(1\) $B(n,p)$，$q=1-p$，$EX=np$，$P(X=j)=C_n^jp^jq^{n-j}$，$0\le j\le n$。则

$$
\begin{aligned} E(X^2)&=E[X(X-1)]+EX=\sum_{j=0}^nC_n^j\,j(j-1)p^jq^{n-j}+np =p^2\frac{d^2}{dx^2}\sum_{j=0}^nC_n^jx^jq^{n-j}\Big|_{x=p}+np\\ &=p^2\,n(n-1)(x+q)^{n-2}\big|_{x=p}+np=n(n-1)p^2+np, \end{aligned}
$$

则 $\operatorname{var}(X)=EX^2-(EX)^2=np-np^2=npq$。

\(3\) $P(\lambda)$，$EX=\lambda$。

$$
EX^2=E[X(X-1)]+EX=\sum_{k=0}^\infty k(k-1)\frac{\lambda^k}{k!}e^{-\lambda}+\lambda =\lambda^2\sum_{k=2}^\infty\frac{\lambda^{k-2}}{(k-2)!}e^{-\lambda}+\lambda=\lambda^2+\lambda,
$$

则 $\operatorname{var}(X)=\lambda$。

\(4\) 几何分布 $P(X=j)=pq^{j-1}$。

$$
\begin{aligned} EX^2&=E[X(X-1)]+EX=\sum_{j=0}^\infty j(j-1)pq^{j-1}+\frac1p=pq\Big(\sum_{j=0}^\infty q^j\Big)''+\frac1p\\ &=pq\Big(\frac1{1-q}\Big)''+\frac1p=\frac{2pq}{(1-q)^3}+\frac1p=\frac{2q}{p^2}+\frac1p=\frac{1+q}{p^2}, \end{aligned}
$$

$\operatorname{var}(X)=\dfrac{q}{p^2}$。

\(5\) $\mathcal U(a,b)$。

$$
\begin{aligned} E(X^2)&=\int_a^b\frac{x^2}{b-a}\,dx=\frac{b^3-a^3}{3(b-a)},\\ \operatorname{var}(X)&=\frac{b^3-a^3}{3(b-a)}-\Big(\frac{a+b}2\Big)^2=\frac{b^2+ab+a^2}{3}-\frac{a^2+2ab+b^2}{4}=\frac{(b-a)^2}{12}. \end{aligned}
$$

\(6\) $\mathcal E(\lambda)$，$EX=\dfrac1\lambda$。

$$
EX^2=\int_0^\infty x^2\lambda e^{-\lambda x}\,dx=\frac1{\lambda^2}\int_0^\infty t^2e^{-t}\,dt=\frac{\Gamma(3)}{\lambda^2} =\frac{2\Gamma(2)}{\lambda^2}=\frac{2\Gamma(1)}{\lambda^2}=\frac2{\lambda^2},
$$

则 $\operatorname{var}(X)=\dfrac1{\lambda^2}$。

\(7\) $N(\mu,\sigma^2)$。

$$
\operatorname{var}(X)=\int_{-\infty}^\infty(x-\mu)^2\frac1{\sqrt{2\pi}\sigma}e^{-\frac{(x-\mu)^2}{2\sigma^2}}\,dx =\frac{\sigma^2}{\sqrt{2\pi}}\int_{-\infty}^\infty t^2e^{-\frac{t^2}2}\,dt=\sigma^2.
$$

故 $\mu$ 与 $\sigma^2$ 即正态分布的数学期望与方差。

若已知 $(X,Y)\sim N(\mu_1,\mu_2;\sigma_1^2,\sigma_2^2;\rho)$，则 $X\sim N(\mu_1,\sigma_1^2)$，$Y\sim N(\mu_2,\sigma_2^2)$， 则 $EX=\mu_1$，$EY=\mu_2$，$\operatorname{var}(X)=\sigma_1^2$，$\operatorname{var}(Y)=\sigma_2^2$。

\(8\) $\Gamma(\alpha,\beta)$ 分布，$EX=\dfrac\alpha\beta$。

$$
\begin{aligned} E(X^2)&=\int_0^\infty\frac{\beta^\alpha}{\Gamma(\alpha)}x^{\alpha+1}e^{-\beta x}\,dx=\frac{1}{\beta^2\Gamma(\alpha)}\int_0^\infty t^{\alpha+1}e^{-t}\,dt =\frac{\Gamma(\alpha+2)}{\beta^2\Gamma(\alpha)}=\frac{(\alpha+1)\alpha}{\beta^2},\\ \operatorname{var}(X)&=\frac{\alpha}{\beta^2}. \end{aligned}
$$

## 2.2　方差的性质

> **【Thm 3.1】**
>
> 若 $EX_j=\mu_j$，$\operatorname{var}(X_j)<\infty$，则
>
> 1.  $\operatorname{var}(a+bX)=b^2\operatorname{var}(X)$；
>
> 2.  $\operatorname{var}(X)=E(X-\mu)^2\le E(X-c)^2$，等号在 $\mu=c$ 时取到；
>
> 3.  $\operatorname{var}(X)=0\iff X=\mu$ a.s.；
>
> 4.  $\operatorname{var}\Big(\sum_{j=1}^nX_j\Big)=\sum_{i=1}^n\sum_{j=1}^n\big[E(X_iX_j)-\mu_i\mu_j\big]$；
>
> 5.  当 $\{X_j\}$ 相互独立，$\operatorname{var}\Big(\sum_{j=1}^nX_j\Big)=\sum_{j=1}^n\operatorname{var}(X_j)$。

*证明.* (1) $E(a+bX)=a+b\mu$，$\operatorname{var}(a+bX)=E\big(b^2(X-\mu)^2\big)=b^2E(X-\mu)^2=b^2\operatorname{var}(X)$。

\(2\)

$$
\begin{aligned} E(X-c)^2&=E\big((X-\mu)+(\mu-c)\big)^2=E(X-\mu)^2+2(\mu-c)\underbrace{E(X-\mu)}_{=0}+(\mu-c)^2\\ &=E(X-\mu)^2+(\mu-c)^2\ge E(X-\mu)^2, \end{aligned}
$$

仅在 $\mu=c$ 时取等。

\(3\) $E|(X-\mu)^2|=0\iff(X-\mu)^2=0$ a.s. $\iff X=\mu$ a.s.

\(4\)

$$
\begin{aligned} \operatorname{var}\Big(\sum_{j=1}^nX_j\Big)&=E\Big(\sum_{j=1}^nX_j\Big)^2-\Big(E\sum_{j=1}^nX_j\Big)^2 =E\Big(\sum_{i=1}^n\sum_{j=1}^nX_iX_j\Big)-\Big(\sum_{j=1}^nEX_j\Big)^2\\ &=\sum_{i=1}^n\sum_{j=1}^nE(X_iX_j)-\sum_{i=1}^n\sum_{j=1}^n\mu_i\mu_j=\sum_{i=1}^n\sum_{j=1}^n\big(E(X_iX_j)-\mu_i\mu_j\big). \end{aligned}
$$

Proven.

\(5\) 当 $\{X_j\}$ 相互独立，则 $E(X_iX_j)=(EX_i)(EX_j)=\mu_i\mu_j$，$i\ne j$。由 (4)，

$$
\operatorname{var}\Big(\sum_{j=1}^nX_j\Big)=\sum_{i=1}^n\big(EX_i^2-(EX_i)^2\big)=\sum_{i=1}^n\operatorname{var}(X_i).
$$

$\square$

**例 1** 3.2　 若 $\operatorname{var}(X)<\infty$，$Y=\dfrac{X-EX}{\sigma}$，则 $EY=0$，$\operatorname{var}(Y)=1$。 这时称 $Y$ 为 $X$ 的**标准化**（standardization）。特别地，当 $X\sim N(\mu,\sigma^2)$，$Y\sim N(0,1)$。

**例 2** 3.3　 若 $\{X_j\}$ 相互独立，且有共同的方差 $\sigma^2<\infty$，则

$$
\operatorname{var}\Big(\frac1n\sum_{j=1}^nX_j\Big)=\frac1n\sigma^2.
$$

easy to prove!

若 $X_i$ 为第 $i$ 次的测量值，测量的均方误差为 $\operatorname{var}(X_i)=\sigma^2$，则通过 $n$ 次测量取平均值为 $\mu$ 作为测量值时，则均方误差降低 $n$ 倍。

**例 3** 3.4（二项分布 $B(n,p)$）　 $X_1,X_2,\dots,X_n$ 独立同分布，都服从 $B(1,p)$， $Y=X_1+X_2+\dots+X_n\sim B(n,p)$。由 $\operatorname{var}(X_1)=pq$，得 $\operatorname{var}(Y)=npq$。

**例 4** 3.6（超几何分布 $H(n,M,N)$）　 $X_i$ 为第 $i$ 个抽到正品的个数，$Y=\sum_{i=1}^nX_i$，$EX_i=M/N$。对 $i< j$，由抽签原理

$$
E(X_jX_i)=P(X_j=1,X_i=1)=P(X_j=1\mid X_i=1)P(X_i=1)=\frac{M-1}{N-1}\cdot\frac MN.
$$

则

$$
\begin{aligned} \operatorname{var}(Y)&=\sum_{i=1}^n\sum_{j=1}^n\big[E(X_iX_j)-\mu_i\mu_j\big] =\underbrace{n(n-1)\Big[E(X_1X_2)-\Big(\frac MN\Big)^2\Big]}_{\text{$n(n-1)$ 个 $i\ne j$ 情况}}+n\big[EX_1^2-(EX_1)^2\big]\\ &\overset{X_1^2=X_1}{=}n(n-1)\Big(\frac{M-1}{N-1}\cdot\frac MN-\Big(\frac MN\Big)^2\Big)+n\Big[\frac MN-\Big(\frac MN\Big)^2\Big]\\ &=n\frac MN\Big[\frac{(n-1)(M-1)}{N-1}-\frac{(n-1)M}{N}+\Big(1-\frac MN\Big)\Big]\\ &=n\frac MN\Big[\frac{(n-1)(M-1)}{N-1}-n\frac MN+1\Big]=n\frac MN\cdot\frac{N-M}{N}\cdot\frac{N-n}{N-1}. \end{aligned}
$$

（$X_1^2=X_1$，故 $EX_1^2=EX_1$。）

若为有放回的抽样，则 $Y\sim B(n,\frac MN)$，

$$
\operatorname{var}(Y)=n\frac MN\Big(\frac{N-M}{N}\Big)\quad\text{比}\quad n\frac MN\cdot\frac{N-M}{N}\cdot\frac{N-n}{N-1}
$$

大，故对均值的估计，无放回的估计更准确。

**例 5** 3.6　 将 $n$ 个不同信笺随机放入 $n$ 个写好地址的信封，用 $Y$ 表示正确搭配的个数，求 $\operatorname{var}(Y)$。

$X_i$ 为第 $i$ 个信封是否放入对应信笺，$EX_i=\dfrac1n$，则

$$
E(X_iX_j)=P(X_i=1\mid X_j=1)P(X_j=1)=\frac1{n-1}\cdot\frac1n.
$$

则

$$
\begin{aligned} \operatorname{var}(Y)&=\sum_{i=1}^n\sum_{j=1}^n\big[E(X_iX_j)-\mu_i\mu_j\big] =(n-1)n\Big[\frac1{(n-1)n}-\frac1{n^2}\Big]+n\cdot\Big(\frac1n-\frac1{n^2}\Big)\\ &=1-\frac{n-1}{n}+1-\frac1n=1. \end{aligned}
$$

**例 6** 3.7（敏感问题调查）　 在袋中放入比例为 $p_0$ 的红球（抽到讲真话），<u>回答</u>“是”的比例为 $p_1$，求真实为“是”的比例 $p$。

$$
\begin{aligned} p_1=P(\text{说“是”})&=P(\text{说“是”}\mid\text{红})\,p_0+P(\text{说“是”}\mid\text{白})\,q_0\\ &=pp_0+(1-p)(1-p_0)=2pp_0-p-p_0+1, \end{aligned}
$$

则

$$
p=\frac{p_1-(1-p_0)}{2p_0-1}=\frac{p_1-q_0}{p_0-q_0}.
$$

此为对 $p$ 的估计（$p_0\ne q_0$），设为 $\hat p$。则 $E\hat p=p$，

$$
\operatorname{var}(\hat p)=\frac1n\Big(\frac1{4(p_0-q_0)^2}+p(1-p)-\frac14\Big).
$$

*证明.* 若调查了 $n$ 个家庭，定义独立同分布的随机变量

$$
X_i=\begin{cases}1,&\text{第 }i\text{ 家回答“是”},\\ 0,&\text{“否”}.\end{cases}
$$

$$
EX_i=P(X_i=1)=P(X_i=1\mid\text{红})p_0+P(X_i=1\mid\text{白})q_0=pp_0+(1-p)q_0=p(p_0-q_0)+q_0 .
$$

$\hat p_1=\dfrac{X_1+\dots+X_n}{n}$ 为随机变量，$E\hat p_1=EX_i$，$\hat p=\dfrac{\hat p_1-q_0}{p_0-q_0}$，则

$$
E\hat p=\frac{E\hat p_1-q_0}{p_0-q_0}=\frac{p(p_0-q_0)}{p_0-q_0}=p .
$$

再由

$$
\begin{aligned} \operatorname{var}(\hat p_1)&=\frac1n\operatorname{var}(X_i)=\frac1nEX_1(1-EX_1) =\frac1n\big(p(p_0-q_0)+q_0\big)\big(p_0-p(p_0-q_0)\big)\\ &=\frac1n\big[p_0q_0+p(p_0-q_0)^2-p^2(p_0-q_0)^2\big], \end{aligned}
$$

则

$$
\operatorname{var}(\hat p)=\frac{1}{(p_0-q_0)^2}\operatorname{var}(\hat p_1) =\frac1n\Big[\frac{p_0q_0}{(p_0-q_0)^2}+p(1-p)\Big] =\frac1n\Big[\frac{1}{4(p_0-q_0)^2}+p(1-p)-\frac14\Big].
$$

Proven! $\square$

## 2.3　两个不等式

> **【Thm 3.2［马尔可夫（Markov）不等式］】**
>
> 对随机变量 $X$ 和 $\varepsilon>0$ 有
> 
> $$P(|X|\ge\varepsilon)\le\frac1{\varepsilon^\alpha}E|X|^\alpha,\qquad\alpha>0 .$$
>

> **【Cor 3.2】**
>
> 取 $\alpha=2$，用 $X-EX$ 代替 $X$，得
> 
> $$P(|X-EX|\ge\varepsilon)\le\frac1{\varepsilon^2}\operatorname{var}(X),\qquad\varepsilon>0 .$$
>

*证明.* $\forall\alpha>0$ 有 $I[|X|\ge\varepsilon]\le\dfrac{|X|^\alpha}{\varepsilon^\alpha}$，则 $EI[|X|\ge\varepsilon]\le E\Big(\dfrac{|X|^\alpha}{\varepsilon^\alpha}\Big)\Rightarrow P(|X|\ge\varepsilon)\le\dfrac1{\varepsilon^\alpha}E|X|^\alpha$。 $\square$

称 $\alpha=2$ 时的 Markov 不等式为**切比雪夫不等式**（Chebyshev inequality）。

从 $P(|X|\ge\varepsilon)=P(|X|^{\alpha/2}\ge\varepsilon^{\alpha/2})$ 可看出，Markov 不等式与 Chebyshev 不等式可以互相推导。

**例 7** 3.8　 $X\sim N(0,1)$，$P(|X|\ge1.96)=2\Phi(-1.96)=0.05$。 Chebyshev：$P(|X|\ge1.96)\le\dfrac1{1.96^2}\approx0.26$，是非常宽的不等式。

> **【Thm 3.3（内积不等式）】**
>
> $EX^2<\infty$，$EY^2<\infty$，则
> 
> $$E(XY)\le\sqrt{EX^2\,EY^2}.$$
>
> 等号成立的充分必要条件：有不全为零的常数 $a,b$，使 $aX+bY=0$ a.s.
>

*证明.*

$$
E(aX+bY)^2=a^2E(X^2)+2abE(XY)+b^2E(Y^2)=(a\ b)\,\Sigma\,(a\ b)^{\mathsf T},\qquad \Sigma=\begin{pmatrix}EX^2&EXY\\ EXY&EY^2\end{pmatrix}.
$$

因为是 $E(aX+bY)^2$，故 $E(aX+bY)^2=(a\ b)\Sigma(a\ b)^{\mathsf T}\ge0$，$a,b$ 为任意常数， 则 $\Sigma$ 为半正定矩阵，则 $EX^2,EY^2\ge0$，$\det(\Sigma)=EX^2EY^2-(EXY)^2\ge0$，得证。

取等条件：$\exists\,a$ or $b\ne0$ s.t. $E(aX+bY)^2=0$，则 $aX+bY=0$ a.s. $\square$

**例 8** 3.9　 $X_1,\dots,X_n$ 相互独立，有相同数学期望 $\mu$ 和方差 $\sigma^2$。<u>统计学</u>中，我们利用

$$
\hat\mu=\frac1n\sum_{j=1}^nX_j,\qquad\hat\sigma^2=\frac1{n-1}\sum_{j=1}^n(X_j-\hat\mu)^2
$$

来估计真实的 $\mu,\sigma^2$。可计算 $E\hat\mu=\mu$，$E\hat\sigma^2=\sigma^2$，则称 $\hat\mu$ 为 $\mu$ 的**无偏估计**（unbiased estimator），$\hat\sigma^2$ 为 $\sigma^2$ 的无偏估计。

用 $\hat\sigma=\sqrt{\hat\sigma^2}$ 作 $\sigma$ 估计时，若<u>没有不全为零</u>的常数 $a,b$ s.t. $P(a\hat\sigma+b=0)=1$ （$\Leftrightarrow P(\hat\sigma=\text{常数})=1$；即 Thm 3.3 中等号成立的充分必要条件：有不全为零的常数 $a,b$ 使 $aX+bY=0$ a.s.）， 则利用内积不等式：

$$
E\hat\sigma=E(\hat\sigma\cdot1)<\sqrt{E\hat\sigma^2\,E1}=\sqrt{\sigma^2}=\sigma .
$$

若有，则 $E\hat\sigma=\sigma$。 故若 $\hat\sigma=\text{常数}$ 的概率不是 1，则 $\hat\sigma$ 便不是 $\sigma$ 的无偏估计； 若 $\hat\sigma=\text{常数}$ a.s.，则 $\hat\sigma$ 便为 $\sigma$ 的无偏估计。

**练习 4.3** (1) 非负随机变量为 $X$，有分布函数 $F(x)$，证明对正数 $M$

$$
P(X>M)\le\sqrt{[1-F(M)]\,EX^2}\,\big/M .
$$

*证明.* $1-F(M)=P(X>M)$，原不等式 $\iff P(X>M)\le\dfrac{EX^2}{M^2}$，即 Chebyshev。 $\square$

\(2\) 非负随机变量为 $X$，概率密度为 $f(x)$，证明 $P(X\ge M)\le\dfrac1M\displaystyle\int_M^\infty xf(x)\,dx$。

*证明.* $\displaystyle\int_M^\infty xf(x)\,dx\ge\int_M^\infty Mf(x)\,dx=MP(X\ge M)$。Proven! $\square$

## 3　协方差与相关系数

## 3.1　协方差与相关系数

为研究随机变量 $X,Y$ 的关系，引入协方差和相关系数的定义。 $\sigma_X=\sqrt{\sigma_{XX}}$，$\sigma_Y=\sqrt{\sigma_{YY}}$ 为 $X,Y$ 的标准差。

> **【Def 4.1】**
>
> 若 $\exists\,\mu_X=EX$，$\mu_Y=EY$，当 $E|(X-\mu_X)(Y-\mu_Y)|<\infty$ 时，称 $E[(X-\mu_X)(Y-\mu_Y)]$ 为 $X,Y$ 的**协方差**（covariance）， 记为 $\operatorname{cov}(X,Y)$ 或 $\sigma_{XY}$。当 $\operatorname{cov}(X,Y)=0$ 时，称 $X,Y$ <u>不相关</u>。 当 $0<\sigma_X\sigma_Y<\infty$ 时，称
> 
> $$\rho_{XY}=\frac{\sigma_{XY}}{\sigma_X\sigma_Y}$$
>
> 为 $X,Y$ 的**相关系数**（correlation coefficient），有时写为 $\rho(X,Y)$。
>

引入 $X,Y$ 的<u>标准化</u>（见例 3.2：若 $\operatorname{var}(X)<\infty$，$Y=\frac{X-EX}{\sigma}$，则 $EY=0$，$\operatorname{var}(Y)=1$，这时称 $Y$ 为 $X$ 的标准化） $\dfrac{X-\mu_X}{\sigma_X}$，$\dfrac{Y-\mu_Y}{\sigma_Y}$，则

$$
\rho_{XY}=E\Big[\Big(\frac{X-\mu_X}{\sigma_X}\Big)\Big(\frac{Y-\mu_Y}{\sigma_Y}\Big)\Big],\qquad \sigma_{XY}=E(XY)-(EX)(EY)\quad\text{easy to prove!}
$$

> **【Thm 4.1（相关系数性质）】**
>
> 1.  $|\rho_{XY}|\le1$；
>
> 2.  $|\rho_{XY}|=1\iff\exists$ 常数 $a,b$ s.t. $P(Y=a+bX)=1$；
>
> 3.  若 $X,Y$ 独立，则 $X,Y$ 不相关。

利用了内积不等式：$[E(XY)]^2\le EX^2EY^2$，$X\to X-\mu_X$，$Y\to Y-\mu_Y$ $\Rightarrow\sigma_{XY}^2\le\sigma_X^2\sigma_Y^2\Rightarrow|\rho_{XY}|\le1$。

$X,Y$ 独立：$\sigma_{XY}=E(XY)-E(X)E(Y)=E(X)E(Y)-E(X)E(Y)=0$。Proven!

由 Thm 4.1 (2) 看出，$|\rho_{XY}|=1$ 时 $X,Y$ 有线性关系，也称 $X,Y$ **线性相关**（linearly correlated）。

若 $(X_i,Y_i)$ 独立同分布，用 $\rho_{XY}$ 表示 $X_1,Y_1$ 相关系数，$|\rho_{XY}|$ 接近于 1 时，$X_i$ 增加，$Y_i$ 也倾向于增加， 数据点 $(X_i,Y_i)$ 趋于分布在一直线上。

**例 1** 4.1　 $(X,Y)$ 在 $D=\{(x,y)\mid x^2+y^2\le1\}$ 内均匀分布。证：$X,Y$ 不相关，也不独立。

$$
\begin{aligned} &E(X)=E(Y)=0,\\ &\operatorname{cov}(X,Y)=E(XY)-E(X)E(Y)=\int_{\mathbb R^2}xyf(x,y)\,dx\,dy\\ &\phantom{\operatorname{cov}(X,Y)}=\int_{-1}^1\int_{-\sqrt{1-y^2}}^{\sqrt{1-y^2}}xy\cdot\frac1\pi\,dx\,dy =\frac1\pi\int_{-1}^1y\cdot0\,dy=0 . \end{aligned}
$$

故 $X,Y$ 不相关。又有

$$
f_X(x)=\frac2\pi\sqrt{1-x^2},\qquad f_Y(y)=\frac2\pi\sqrt{1-y^2}\qquad(|x|,|y|\le1),
$$

故 $f(x,y)\ne f_X(x)f_Y(y)$，则 $X,Y$ 也不独立。

故独立 $\underset{\not\Longleftarrow}{\Longrightarrow}$ 不相关。

**例 2** 4.2　 $(X,Y)\sim N(\mu_1,\mu_2;\sigma_1^2,\sigma_2^2;\rho)$，则 $\rho_{XY}=\rho$，且 $X,Y$ 独立 $\iff$ $X,Y$ 不相关。

*证明.*

$$
\begin{aligned} f(x,y)&=\frac{1}{2\pi\sigma_1\sigma_2\sqrt{1-\rho^2}}\exp\Big\{-\frac{1}{2(1-\rho^2)}\Big[\frac{(x-\mu_1)^2}{\sigma_1^2}-\frac{2\rho(x-\mu_1)(y-\mu_2)}{\sigma_1\sigma_2}+\frac{(y-\mu_2)^2}{\sigma_2^2}\Big]\Big\},\\ f_X(x)&=\frac1{\sqrt{2\pi}\sigma_1}\exp\Big[-\frac{(x-\mu_1)^2}{2\sigma_1^2}\Big],\qquad f_Y(y)=\frac1{\sqrt{2\pi}\sigma_2}\exp\Big[-\frac{(y-\mu_2)^2}{2\sigma_2^2}\Big]. \end{aligned}
$$

则

$$
\begin{aligned} \rho_{XY}&=E\Big[\frac{(X-\mu_1)(Y-\mu_2)}{\sigma_1\sigma_2}\Big]=\int_{\mathbb R^2}\frac{x-\mu_1}{\sigma_1}\,\frac{y-\mu_2}{\sigma_2}f(x,y)\,dx\,dy\\ &=\frac{1}{2\pi\sqrt{1-\rho^2}}\int_{\mathbb R^2}uv\exp\Big[-\frac{1}{2(1-\rho^2)}(u^2-2\rho uv+v^2)\Big]du\,dv\\ &=\frac{(1-\rho^2)^{3/2}}{2\pi}\int_{\mathbb R^2}st\exp\Big[-\frac12(s^2-2\rho st+t^2)\Big]ds\,dt\\ &=\frac{(1-\rho^2)^{3/2}}{2\pi}\int_{-\infty}^{+\infty}\!\!\int_{-\infty}^{+\infty}st\exp\Big[-\frac12(s-\rho t)^2\Big]\exp\Big[-\frac12(1-\rho^2)t^2\Big]ds\,dt\\ &=\frac{(1-\rho^2)^{3/2}}{2\pi}\int_{-\infty}^{+\infty}t\exp\Big[-\frac12(1-\rho^2)t^2\Big]\Big(\int_{-\infty}^{+\infty}s\exp\Big[-\frac12(s-\rho t)^2\Big]ds\Big)dt . \end{aligned}
$$

易知 $\dfrac1{\sqrt{2\pi}}\displaystyle\int_{-\infty}^{+\infty}s\exp\Big[-\frac12(s-\rho t)^2\Big]ds=\rho t$（将 $\rho t$ 作为 $\mu$），则

$$
\begin{aligned} \text{LHS}&=\frac{(1-\rho^2)^{3/2}}{\sqrt{2\pi}}\int_{-\infty}^{+\infty}\rho t^2\exp\Big[-\frac12(1-\rho^2)t^2\Big]dt\\ &=\frac{\rho}{\sqrt{2\pi}}\int_{-\infty}^{+\infty}\big(\sqrt{1-\rho^2}\,t\big)^2\exp\Big[-\frac12\big(\sqrt{1-\rho^2}\,t\big)^2\Big]d\big(\sqrt{1-\rho^2}\,t\big)\\ &=\rho\cdot\frac1{\sqrt{2\pi}}\int_{-\infty}^{+\infty}r^2\exp\Big(-\frac{r^2}2\Big)dr, \end{aligned}
$$

$$
\begin{aligned} \int_{-\infty}^{+\infty}r^2\exp\Big(-\frac{r^2}2\Big)dr&=\int_{-\infty}^{+\infty}r\,d\Big[-\exp\Big(-\frac{r^2}2\Big)\Big]\\ &=r\Big[-\exp\Big(-\frac{r^2}2\Big)\Big]\Big|_{-\infty}^{+\infty}+\int_{-\infty}^{+\infty}\exp\Big(-\frac{r^2}2\Big)dr=0+\sqrt{2\pi}, \end{aligned}
$$

则 $\rho_{XY}=\rho$。

前面已证 $\rho=0\iff X,Y$ 独立，则

$$
\rho=\rho_{XY}=0\iff X,Y\ \text{独立},\qquad\text{而 }\rho_{XY}=0\iff X,Y\ \text{不相关}.
$$

Proven! $\square$

## 3.2　协方差矩阵

$\boldsymbol X=(X_1,\dots,X_n)$ 为随机向量。若 $\forall i$，$\exists\,\mu_i\overset{\text{def}}{=}EX_i$，则称 $\boldsymbol X$ 的数学期望存在，

$$
E\boldsymbol X\overset{\text{def}}{=}(EX_1,\dots,EX_n),\qquad\boldsymbol\mu\overset{\text{def}}{=}E\boldsymbol X=(\mu_1,\dots,\mu_n).
$$

若 $\forall i,j$，$\exists\,EX_{ij}$，则称以 $X_{ij}$ 为第 $(i,j)$ 元素的矩阵

$$
Y=\begin{pmatrix}X_{11}&X_{12}&\cdots&X_{1n}\\ X_{21}&X_{22}&\cdots&X_{2n}\\ \vdots&\vdots&&\vdots\\ X_{m1}&X_{m2}&\cdots&X_{mn}\end{pmatrix}
$$

的数学期望存在，

$$
EY\overset{\text{def}}{=}\begin{pmatrix}EX_{11}&\cdots&EX_{1n}\\ \vdots&&\vdots\\ EX_{m1}&\cdots&EX_{mn}\end{pmatrix}.
$$

$\boldsymbol a$ $(1\times n)$，$A$ $(k\times m)$，$B$ $(n\times j)$ 为常数矩阵，则

$$
E(\boldsymbol a\boldsymbol X^{\mathsf T})=\boldsymbol aE\boldsymbol X^{\mathsf T},\quad (EY)^{\mathsf T}=E(Y^{\mathsf T}),\quad E(AY)=AE(Y),
$$

$$
E(YB)=E(Y)B,\quad E(AYB)=AE(Y)B .
$$

> **【Def 4.2】**
>
> $\boldsymbol X=(X_1,\dots,X_n)$，若 $\exists\,\boldsymbol\mu=E\boldsymbol X$ 且 $\operatorname{var}(X_i)<\infty$，$\forall i$，则
> 
> $$\Sigma=E\big[(\boldsymbol X-\boldsymbol\mu)^{\mathsf T}(\boldsymbol X-\boldsymbol\mu)\big]=(\sigma_{ij})_{n\times n}$$
>
> 为 $\boldsymbol X$ 的**协方差矩阵**（covariance matrix），$\sigma_{ij}=\operatorname{cov}(X_i,X_j)$ 为 $X_i$ 与 $X_j$ 的协方差。 $\Sigma$ 为对称矩阵。若 $\det(\Sigma)=0$，则称 $\Sigma$ 为**退化的**（degenerate）。
>

> **【Thm 4.2（$\Sigma$ 的性质）】**
>
> 1.  $\Sigma$ 为非负定矩阵；
>
> 2.  $\Sigma$ 退化 $\iff$ 有不全为零的常数 $a_1,\dots,a_n$ 使 $\sum_{i=1}^na_i(X_i-\mu_i)=0$ a.s.

*证明.* $\boldsymbol a=(a_1,\dots,a_n)$ 为任取常矢量，

$$
\begin{aligned} \boldsymbol a\Sigma\boldsymbol a^{\mathsf T}&=\sum_{i=1}^n\sum_{j=1}^na_ia_j\sigma_{ij} =\sum_{i=1}^n\sum_{j=1}^na_ia_jE\big[(X_i-\mu_i)(X_j-\mu_j)\big] =E\Big[\sum_{i=1}^n\sum_{j=1}^na_ia_j(X_i-\mu_i)(X_j-\mu_j)\Big]\\ &=E\Big\{\Big[\sum_{i=1}^na_i(X_i-\mu_i)\Big]^2\Big\}=\operatorname{var}\Big[\sum_{i=1}^na_i(X_i-\mu_i)\Big]\ge0 . \end{aligned}
$$

故 $\Sigma$ 非负定。

取等条件为 $\operatorname{var}\big[\sum_{i=1}^na_i(X_i-\mu_i)\big]=0$ $\iff\exists\,\boldsymbol a\ne0$ s.t. $(\boldsymbol X-\boldsymbol\mu)\boldsymbol a^{\mathsf T}=0$ a.s.，即 $\sum_{i=1}^na_i(X_i-\mu_i)=0$ a.s. $\square$

$\sum_{i=1}^na_i(X_i-\mu_i)=0$ a.s. 成立时，称 $X_1,X_2,\dots,X_n$ <u>线性相关</u>。

**练习 4.4** (1) $X$ 密度函数为偶函数，$0< EX^2<\infty$。证明：$|X|$ 与 $X$ 不相关也不独立。

$$
\begin{aligned} &EX=\int_{-\infty}^{+\infty}xf(x)\,dx=0,\qquad E|X|=\int_{-\infty}^{+\infty}|x|f(x)\,dx=2\int_0^{+\infty}xf(x)\,dx,\\ &\sigma_X^2=\int_{-\infty}^{+\infty}x^2f(x)\,dx=2\int_0^{+\infty}x^2f(x)\,dx,\qquad\sigma_{|X|}^2=\sigma_X^2-(E|X|)^2,\\ &E(X|X|)=\int_{-\infty}^{+\infty}x|x|f(x)\,dx=0 . \end{aligned}
$$

则 $\sigma_{X,|X|}=E(X|X|)-E(X)E|X|=0$，$\rho_{X,|X|}=0$，不相关。 若独立，$f(x,y)=f_X(x)f_{|X|}(y)$，

$$
1=\int_{|x|=y}f(x,y)\,dx\,dy=0,\quad\text{矛盾}.
$$

\(2\) $\operatorname{cov}(X,Y)=0$，证 $\rho(X+Y,X-Y)=\dfrac{\operatorname{var}(X)-\operatorname{var}(Y)}{\operatorname{var}(X)+\operatorname{var}(Y)}$。

$$
\begin{aligned} \rho(X+Y,X-Y)&=\frac{E\big((X+Y)(X-Y)\big)-E(X+Y)E(X-Y)}{\sqrt{\operatorname{var}(X+Y)\operatorname{var}(X-Y)}},\\ \operatorname{cov}(X,Y)&=E(XY)-(EX)(EY)=0,\\ \operatorname{var}(X+Y)&=E(X+Y)^2-\big(E(X+Y)\big)^2\\ &=EX^2+EY^2+2EXY-(EX)^2-(EY)^2-2EXEY\\ &=\operatorname{var}(X)+\operatorname{var}(Y),\\ \operatorname{var}(X-Y)&=E(X-Y)^2-(EX-EY)^2=\operatorname{var}(X)+\operatorname{var}(Y),\\ \rho(X+Y,X-Y)&=\frac{EX^2-EY^2-(EX)^2+(EY)^2}{\operatorname{var}(X)+\operatorname{var}(Y)}\\ &=\frac{\operatorname{var}(X)-\operatorname{var}(Y)}{\operatorname{var}(X)+\operatorname{var}(Y)} . \end{aligned}
$$

Proven!

## 4　条件数学期望和熵

## 4.1　条件期望定义

设随机向量 $(X,Y)$ 有联合密度 $f(x,y)$，$f_Y(y)=\int_{-\infty}^{+\infty}f(x,y)\,dx$ 为 $Y$ 的边缘密度。 对满足 $f_Y(y)>0$ 的 $y$，已知 $Y=y$ 时，$X$ 有条件密度

$$
f_{X|Y}(x|y)=\frac{f(x,y)}{f_Y(y)},\qquad x\in\mathbb R.
$$

条件密度为 $Y=y$ 条件下随机变量 $X$ 的密度函数，故只要 $E(|X|\,|\,Y=y)\overset{\text{def}}{=}\int_{-\infty}^{+\infty}|x|f_{X|Y}(x|y)\,dx<\infty$， 可定义条件 $Y=y$ 下 $X$ 的数学期望

$$
m(y)\overset{\text{def}}{=}\int_{-\infty}^{+\infty}xf_{X|Y}(x|y)\,dx .
$$

$m(y)$ 为 $Y=y$ 时 $X$ 的<u>条件数学期望</u>， 故 $m(Y)$ 为已知 $Y$ 时 $X$ 的<u>条件数学期望</u>。

若 $(X,Y)$ 为离散型随机向量，有概率分布 $p_{ij}=P(X=x_i,Y=y_j)>0$，$i,j=1,2,\dots$，则 $Y$ 有边缘分布

$$
P(Y=y_j)=\sum_{i=1}^\infty p_{ij}.
$$

对固定的 $Y=y_j$，$X$ 有固定的条件分布

$$
P(X=x_i\mid Y=y_j)=\frac{P(X=x_i,Y=y_j)}{P(Y=y_j)}=\frac{p_{ij}}{\sum_{i=1}^\infty p_{ij}}=\frac{p_{ij}}{q_j}.
$$

故只要 $E(|X|\,|\,Y=y_j)\overset{\text{def}}{=}\sum_{i=1}^\infty|x_i|P(X=x_i\mid Y=y_j)<\infty$，则定义条件 $Y=y_j$ 下 $X$ 的数学期望为

$$
m(y_j)\overset{\text{def}}{=}E(X\mid Y=y_j)=\sum_{i=1}^\infty x_iP(X=x_i\mid Y=y_j).
$$

不难看出 $m(Y)$ 也是随机变量（因为是随机变量的函数）。

> **【Def 5.1】**
>
> $(X,Y)$ 为随机向量，$E|X|<\infty$。若 $m(y)$ 为条件 $Y=y$ 下 $X$ 的数学期望，$m(y)=E(X\mid Y=y)$， 则称 $m(Y)$ 为已知 $Y$ 时 $X$ 的数学期望，简称**条件期望**（conditional expectation），记做 $E(X\mid Y)$。

要计算条件数学期望 $E(X\mid Y)$，需计算 $m(y)=E(X\mid Y=y)$。

由于 $E(\cdot\mid Y=y)$ 表示在已知条件 $Y=y$ 的情况下（即新的条件下）求数学期望（都是求数学期望）， 则 $E(\cdot\mid Y=y)$ 有和 $E(\cdot)$ 相同的性质。

**例 1** 5.1　 计算机使用的环境指标 $Y$ 服从 $\Gamma(\alpha,\beta)$ 分布，概率密度为 $f_Y(y)=\dfrac{\beta^\alpha}{\Gamma(\alpha)}y^{\alpha-1}e^{-\beta y}$，$y>0$。在已知 $Y=y$ 时，计算机使用寿命 $X\sim\mathcal E(y)$。 计算条件期望 $E(X\mid Y)$ 和 $E(Y\mid X)$。

*解.*

$$
f_{X|Y}(x|y)=ye^{-xy}=\frac{f(x,y)}{f_Y(y)},\quad x>0,\qquad\text{则}\quad f(x,y)=\frac{\beta^\alpha y^\alpha}{\Gamma(\alpha)}e^{-(\beta+x)y},\quad x,y>0 .
$$

$$
\begin{aligned} E(X\mid Y=y)&=\int_0^\infty xf_{X|Y}(x|y)\,dx=\int_0^\infty xye^{-xy}\,dx\\ &\overset{xy=t}{=}\frac1y\int_0^\infty te^{-t}\,dt=\frac1y\Big[t(-e^{-t})\Big|_0^\infty+\int_0^\infty e^{-t}\,dt\Big]=\frac1y , \end{aligned}
$$

故 $E(X\mid Y)=\dfrac1Y$。

$$
\begin{aligned} f_X(x)&=\int_{\mathbb R}f(x,y)\,dy=\int_0^\infty\frac{\beta^\alpha y^\alpha}{\Gamma(\alpha)}e^{-(\beta+x)y}\,dy \overset{(\beta+x)y=s}{=}\frac{\beta^\alpha}{(\beta+x)^{\alpha+1}}\int_0^\infty\frac{s^\alpha e^{-s}}{\Gamma(\alpha)}\,ds\\ &=\frac{\beta^\alpha}{(\beta+x)^{\alpha+1}}\frac{\Gamma(\alpha+1)}{\Gamma(\alpha)}=\frac{\alpha\beta^\alpha}{(\beta+x)^{\alpha+1}} . \end{aligned}
$$

$$
f_{Y|X}(y|x)=\frac{f(x,y)}{f_X(x)}=\frac{\frac{\beta^\alpha y^\alpha}{\Gamma(\alpha)}e^{-(\beta+x)y}}{\frac{\alpha\beta^\alpha}{(\beta+x)^{\alpha+1}}} =\frac{(\beta+x)^{\alpha+1}y^\alpha e^{-(\beta+x)y}}{\Gamma(\alpha+1)},\qquad y,x>0,
$$

则

$$
\begin{aligned} E(Y\mid X=x)&=\int_0^\infty y\cdot\frac{(\beta+x)^{\alpha+1}y^\alpha e^{-(\beta+x)y}}{\Gamma(\alpha+1)}\,dy \overset{v=(\beta+x)y}{=}\frac1{\beta+x}\int_0^\infty\frac{v^{\alpha+1}e^{-v}}{\Gamma(\alpha+1)}\,dv\\ &=\frac1{\beta+x}\frac{\Gamma(\alpha+2)}{\Gamma(\alpha+1)}=\frac{\alpha+1}{\beta+x}, \end{aligned}
$$

故 $E(Y\mid X)=\dfrac{\alpha+1}{\beta+X}$。

**例 2** 5.2　 $(X,Y)\sim N(\mu_1,\mu_2;\sigma_1^2,\sigma_2^2;\rho)$，求 $E(X\mid Y)$，$E(Y\mid X)$。

*解.* 易得 $X\sim N(\mu_1,\sigma_1^2)$，$Y\sim N(\mu_2,\sigma_2^2)$。则

$$
\begin{aligned} f_{X|Y}(x|y)&=\frac{f(x,y)}{f_Y(y)} =\frac{\frac{1}{2\pi\sigma_1\sigma_2\sqrt{1-\rho^2}}\exp\Big\{-\frac{1}{2(1-\rho^2)}\Big[\frac{(x-\mu_1)^2}{\sigma_1^2}-\frac{2\rho(x-\mu_1)(y-\mu_2)}{\sigma_1\sigma_2}+\frac{(y-\mu_2)^2}{\sigma_2^2}\Big]\Big\}} {\frac{1}{\sqrt{2\pi}\sigma_2}\exp\Big[-\frac{(y-\mu_2)^2}{2\sigma_2^2}\Big]}\\ &=\frac{1}{\sqrt{2\pi}\,\sigma_1\sqrt{1-\rho^2}}\exp\Big\{-\frac{1}{2(1-\rho^2)}\Big[\frac{(x-\mu_1)^2}{\sigma_1^2}-\frac{2\rho(x-\mu_1)(y-\mu_2)}{\sigma_1\sigma_2}+\frac{\rho^2(y-\mu_2)^2}{\sigma_2^2}\Big]\Big\}\\ &=\frac{1}{\sqrt{2\pi}\,\sigma_1\sqrt{1-\rho^2}}\exp\Big\{-\frac{1}{2(1-\rho^2)\sigma_1^2}\Big[(x-\mu_1)-\frac{\sigma_1\rho(y-\mu_2)}{\sigma_2}\Big]^2\Big\}. \end{aligned}
$$

则 $Y=y$ 条件下

$$
X\mid Y=y\sim N\Big(\mu_1+\rho\frac{\sigma_1}{\sigma_2}(y-\mu_2),\ (1-\rho^2)\sigma_1^2\Big),
$$

则 $E(X\mid Y=y)=\mu_1+\rho\dfrac{\sigma_1}{\sigma_2}(y-\mu_2)$，即 $E(X\mid Y)=\mu_1+\rho\dfrac{\sigma_1}{\sigma_2}(Y-\mu_2)$。 同理 $E(Y\mid X)=\mu_2+\rho\dfrac{\sigma_2}{\sigma_1}(X-\mu_1)$。

## 4.2　条件期望的性质

> **【Thm 5.1】**
>
> $X,Y$ 为随机变量，$g(x)$，$h(y)$ 为实函数，$E|g(X)|<\infty$，又设 $X_1,\dots,X_n$ 数学期望有限。
>
> 1.  $E\Big(c_0+\sum_{j=1}^nc_jX_j\,\Big|\,Y\Big)=c_0+\sum_{j=1}^nc_jE(X_j\mid Y)$；
>
> 2.  $E[h(Y)g(X)\mid Y]=h(Y)E[g(X)\mid Y]$；
>
> 3.  $X,Y$ 独立时，$E(g(X)\mid Y)=Eg(X)$；
>
> 4.  $E[E(g(X)\mid Y)]=E(g(X))$。

下面仅对 $(X,Y)$ 有联合密度 $f(x,y)$ 的情况证明 (4)。

*证明.*

$$
\begin{aligned} E(g(X)\mid Y=y)&=\int_{\mathbb R}g(x)\frac{f(x,y)}{f_Y(y)}\,dx,\\ E[E(g(X)\mid Y)]&=\int_{\mathbb R}E(g(X)\mid Y=y)f_Y(y)\,dy=\int_{\mathbb R^2}g(x)f(x,y)\,dx\,dy=E(g(X)). \end{aligned}
$$

Proven! $\square$

\# 下面考虑条件概率和条件期望的关系。$A$：随机事件，$X$：随机变量，条件概率 $P(A\mid X)$。 $P(\cdot\mid X=x)$ 为条件 $X=x$ 下的概率，则

$$
P(A\mid X=x)=E(I_A\mid X=x),\qquad\text{因而}\quad P(A\mid X)=E(I_A\mid X),
$$

则 $E[P(A\mid X)]=E[E(I_A\mid X)]=EI_A=P(A)$。#

**例 3** 5.3（接例 5.1）　 有 $E(X)=E[E(X\mid Y)]$。由例 5.1，$E(X\mid Y)=Y^{-1}$，则

$$
E(X)=E(Y^{-1})=\int_0^\infty y^{-1}\frac{\beta^\alpha y^{\alpha-1}}{\Gamma(\alpha)}e^{-\beta y}\,dy=\frac{\beta\Gamma(\alpha-1)}{\Gamma(\alpha)} =\begin{cases}\dfrac{\beta}{\alpha-1},&\alpha>1,\\[4pt] \infty,&\alpha\in(0,1].\end{cases}
$$

因为 $\Gamma(\alpha-1)=\int_0^\infty t^{\alpha-2}e^{-t}\,dt=\infty$ when $\alpha\le1$。 说明 $EY=\dfrac\alpha\beta$ 越小，计算机平均使用寿命 $EX$ 越大。

**例 4** 5.4　 超市周日顾客总数 $N$ 服从泊松分布 $P(\lambda)$，又设顾客间的消费额独立同分布，且与 $N$ 独立， $S$ 表示该日全天营业额。顾客平均消费为 $\mu$ 时，求 $E(S\mid N)$，$E(S)$。

*解.*

$$
E(S\mid N=k)=E(X_1+\dots+X_k\mid N=k)=E(X_1+\dots+X_k)=k\mu ,
$$

故 $E(S\mid N)=N\mu$，$E(S)=E[E(S\mid N)]=E[\mu N]=\lambda\mu$。

**例 5** 5.5（物质放射 $\alpha$ 粒子）　 观测时间 $T$ 为随机变量，$\mu=ET$。又设被观测的钋在 $(0,t)$ 内释放的 $\alpha$ 粒子数 $N(t)$ 服从泊松分布 $P(t\lambda)$。 问期望观测到多少个 $\alpha$ 粒子。

*解.* $E(N\mid T)=\lambda T$，则 $E(N)=E[E(N\mid T)]=E[\lambda T]=\lambda ET=\lambda\mu$。 此为在 $(0,T]$ 内期望观测到的 $\alpha$ 粒子数。

**例 6** 5.6　 $X,Y$ 随机变量，$h(x)$ 为实函数，若 $EX^2<\infty$，$E[h^2(Y)]<\infty$，则

$$
E[(X-E(X\mid Y))h(Y)]=0 .
$$

*证明.*

$$
\begin{aligned} E[(X-E(X\mid Y))h(Y)]&=E[Xh(Y)]-E[E(X\mid Y)h(Y)]=E[Xh(Y)]-E[E(Xh(Y)\mid Y)]\\ &=E[Xh(Y)]-E[Xh(Y)]=0 . \end{aligned}
$$

Proven.（其中 $E|Xh(Y)|\le\sqrt{EX^2Eh^2(Y)}<\infty$，内积不等式。） $\square$

**例 7** 5.7（<u>最佳预测问题</u>）　 $EX^2<\infty$，$m(Y)=E(X\mid Y)$，则对任何实函数 $g(y)$，有

$$
E[X-m(Y)]^2\le E[X-g(Y)]^2,
$$

等号成立充分必要条件 $g(Y)=m(Y)$ a.s.

*证明.* ① 当 $Eg^2(Y)=\infty$：由 $b^2\le2(a-b)^2+2a^2$ $\iff(4a^2-4ab+b^2)\ge0$，得

$$
\infty=Eg^2(Y)\le2E[X-g(Y)]^2+2EX^2,
$$

则 $E[X-g(Y)]^2=\infty$，则成立。

② 当 $Eg^2(Y)<\infty$：内积不等式

$$
[E(X\mid Y=y)]^2\le E(X^2\mid Y=y)
$$

（由 $|E(XY)|\le\sqrt{EX^2EY^2}\Rightarrow|E(X)|\le\sqrt{EX^2E1^2}$），则 $[E(X\mid Y)]^2\le E(X^2\mid Y)$，即 $m^2(Y)\le E(X^2\mid Y)$，

$$
E[m^2(Y)]\le E\big(E(X^2\mid Y)\big)\Rightarrow Em^2(Y)\le EX^2<\infty .
$$

设 $h(Y)=m(Y)-g(Y)$，则

$$
Eh^2(Y)=Em^2(Y)+Eg^2(Y)-2Em(Y)g(Y),
$$

则 $Eh^2(Y)<\infty$。

$$
\begin{aligned} E[X-g(Y)]^2&=E[X-m(Y)+m(Y)-g(Y)]^2\\ &=E[X-m(Y)]^2+E[m(Y)-g(Y)]^2+2E[(X-m(Y))h(Y)]\\ &=E[X-m(Y)]^2+Eh^2(Y)+2E[(X-E(X\mid Y))h(Y)]\\ &=E[X-m(Y)]^2+Eh^2(Y)+2E[Xh(Y)-E(Xh(Y)\mid Y)]\\ &=E[X-m(Y)]^2+Eh^2(Y)+2E[Xh(Y)]-2E[Xh(Y)]\\ &=E[X-m(Y)]^2+Eh^2(Y)\ge E[X-m(Y)]^2 . \end{aligned}
$$

取等充分必要条件 $h(Y)=0$ a.s. $\iff m(Y)=g(Y)$ a.s. $\square$

由于 $E[X-m(Y)]^2\le E[X-g(Y)]^2$，$g(Y)$ 为 $Y$ 条件下对 $X$ 的预测，$E[X-g(Y)]^2$ 为方差， 故 $m(Y)$ 为所有预测中方差最小的，人们称 $m(Y)$ 为 $X$ 的**最佳预测**（best predictor）。

**例 8** 5.8　 $(X,Y)\sim N(\mu_1,\mu_2;\sigma_1^2,\sigma_2^2;\rho)$。由例 5.2 得

$$
m(Y)=E(X\mid Y)=\mu_1+\frac{\rho\sigma_1}{\sigma_2}(Y-\mu_2),
$$

为 $Y$ 的线性组合，因而为 $X$ 的线性预测。故对正态分布来说，最佳预测 $=$ 最佳线性预测。

**例 9** 5.9　 $(X,Y)$ 服从二元正态分布，$E(X\mid Y)=\mu$（常数），证明 $X,Y$ 独立。

*证明.* $E(E(X\mid Y))=EX=\mu$，$E(X-\mu\mid Y)=E(X\mid Y)-\mu=0$，则

$$
\begin{aligned} &YE(X-\mu\mid Y)=E((X-\mu)Y\mid Y)=Y\times0=0,\\ &E(YE(X-\mu\mid Y))=E(E((X-\mu)Y\mid Y))=E((X-\mu)Y)=0,\\ &\operatorname{cov}(X,Y)=EXY-\mu EY=E(XY-\mu Y)=E((X-\mu)Y)=0, \end{aligned}
$$

则 $\rho=0$，则独立。 $\square$

再介绍计算条件期望的有用公式。

> **【Thm 5.2】**
>
> $P(A)>0$，$X$ 为**非负**随机变量，
> 
> $$E(X\mid A)=\frac{E(XI[A])}{P(A)} .$$
>

*证明.*

$$
\begin{aligned} E(X\mid A)&=\int_0^\infty P(X>x\mid A)\,dx=\frac1{P(A)}\int_0^\infty P(\{X>x\}\cap A)\,dx\\ &=\frac1{P(A)}\int_0^\infty P(XI[A]>x)\,dx=\frac{E(XI[A])}{P(A)} . \end{aligned}
$$

此处利用习题 4.26 结论。 $\square$

**习题 4.26** $F(x)$ 为非负随机变量 $X$ 的分布函数， (1) $E(X)=\int_0^\infty[1-F(x)]\,dx$； (2) $E(X^\alpha)=\int_0^\infty\alpha x^{\alpha-1}(1-F(x))\,dx$。

直接证 (2)：

*证明.*

$$
\begin{aligned} E(X^\alpha)&=\int_{x=0}^{x=\infty}x^\alpha\,dF(x)=-\int_{x=0}^{x=\infty}x^\alpha\,d[1-F(x)] =\int_{x=\infty}^{x=0}x^\alpha\,d[1-F(x)]\\ &=x^\alpha(1-F(x))\Big|_{x=\infty}^{x=0}-\int_{x=\infty}^{x=0}\alpha x^{\alpha-1}[1-F(x)]\,dx =\int_0^\infty\alpha x^{\alpha-1}[1-F(x)]\,dx . \end{aligned}
$$

Proven. $\square$

> **【Cor 5.3】**
>
> $P(A)>0$，$E(X\mid A)$ 存在，则
> 
> $$E(X\mid A)=\frac{E(XI[A])}{P(A)} .$$
>

*证明.* 定义 $X$ 的正部 $X^+$、负部 $X^-$：

$$
X^+=\begin{cases}X,&X\ge0,\\0,&X<0,\end{cases}\qquad X^-=\begin{cases}|X|,&X<0,\\0,&X\ge0,\end{cases}
$$

则 $X\equiv X^+-X^-$，

$$
\begin{aligned} E(X\mid A)&=E(X^+\mid A)-E(X^-\mid A)=\frac{E(X^+I[A])}{P(A)}-\frac{E(X^-I[A])}{P(A)}\\ &=\frac{E\big((X^+-X^-)I[A]\big)}{P(A)}=\frac{E(XI[A])}{P(A)} . \end{aligned}
$$

Proven! $\square$

**例 10** 5.10　 $X\sim\mathcal E(\lambda)$，对 $a>0$ 证明 $E(X-a\mid X>a)=EX$。

*证明.*

$$
E(X-a\mid X>a)=\frac{E\big((X-a)I[\{X>a\}]\big)}{P(X>a)},\qquad (X-a)I[\{X>a\}]=\begin{cases}X-a,&X>a,\\0,&X\le a.\end{cases}
$$

有 $X\sim\mathcal E(\lambda)$，则

$$
\begin{aligned} E\big((X-a)I[\{X>a\}]\big)&=\int_a^{+\infty}(x-a)f(x)\,dx=\int_a^{+\infty}(x-a)\lambda e^{-\lambda x}\,dx\\ &=\frac1\lambda\Big(\int_{\lambda a}^\infty te^{-t}\,dt\Big)-ae^{-\lambda a} =\frac1\lambda\Big(-te^{-t}\Big|_{\lambda a}^\infty+\int_{\lambda a}^\infty e^{-t}\,dt\Big)-ae^{-\lambda a}\\ &=\frac1\lambda\big(\lambda ae^{-\lambda a}+e^{-\lambda a}\big)-ae^{-\lambda a}=\frac1\lambda e^{-\lambda a}, \end{aligned}
$$

$P(X>a)=e^{-\lambda a}$，$E(X-a\mid X>a)=\dfrac1\lambda=EX$。 $\square$

其实是证指数分布的无后效性。

## 4.3　概率分布的熵

两个试验： ① 掷一枚均匀硬币，观察正面是否朝上； ② 一副扑克 54 张牌中任选一张，观测看是否出现梅花 A。 ① 试验的不确定性明显大于 ② 试验的不确定性。

**熵**（entropy）：用于描述随机现象的不确定性的量，由美国数学家申农（Shannon）提出。

**1. 离散分布的熵**

试验 $S$ 有 $n$ 个可能，第 $j$ 个结果出现概率为 $p_j$，则 $p_1,\dots,p_n$ 为离散概率分布。定义试验 $S$ 或概率分布 $(p_1,\dots,p_n)$ 的熵为

$$
H(S)=H(\alpha)=-\sum_{j=1}^np_j\ln p_j ,
$$

规定 $0\cdot\ln0=0$。

根据上述定义： ① 掷一枚均匀硬币，观察正面是否朝上； ② 一副扑克 54 张牌中任选一张，观测看是否出现梅花 A。

试验 ① 的概率分布 $\alpha_1=(\frac12,\frac12)$，

$$
H(\alpha_1)=-\Big(\frac12\ln\frac12+\frac12\ln\frac12\Big)=\ln2=0.6931 .
$$

试验 ② 的概率分布 $\alpha_2=(\frac1{54},\frac{53}{54})$，

$$
H(\alpha_2)=-\Big(\frac1{54}\ln\frac1{54}+\frac{53}{54}\ln\frac{53}{54}\Big)=0.0922 .
$$

$H(\alpha_2)< H(\alpha_1)$，故试验 ① 不确定性更高。

③ 掷一颗均匀的骰子，用 $X$ 表示得到的点数，$X$ 的概率分布为 $\beta=(\frac16,\frac16,\frac16,\frac16,\frac16,\frac16)$， 对应熵 $H(\beta)=-\sum_{j=1}^6\frac16\ln\frac16=1.7918$。

④ 在一副扑克 54 张中任选一张，$X=j$ 表示抽到第 $j$ 张，$X$ 概率分布为 $\gamma=(\frac1{54},\dots,\frac1{54})$， 相应的熵 $H(\gamma)=\ln54=3.9890$。

$H(\alpha_1)< H(\beta)< H(\gamma)$（等可能结果递增 $\longrightarrow$），这也符合我们对不确定性的要求。

古典概型下，试验等可能结果越多，不确定性越大，熵越大。

由熵定义 $H(S)=H(\alpha)=-\sum_{j=1}^np_j\ln p_j$：

1.  $H(\alpha)=0\iff\exists\,p_j=1$，其他情况下熵大于零；

2.  $H(\alpha)$ 为 $\alpha$ 的连续函数；

3.  古典概型下，试验等可能结果越多，不确定性越大，熵越大；

4.  当 $p_j=\frac1n$，$H(\alpha)$ 达到最大值 $\ln n$，古典概型有最大熵；

5.  若试验 $S_1,S_2$ 相互独立，则联合试验 $S_1S_2$ 的熵满足 $H(S_1S_2)=H(S_1)+H(S_2)$。

**2. 连续分布的熵**

随机变量 $X$ 有概率密度 $f(x)$，称

$$
H(X)=-\int_{-\infty}^\infty f(x)\ln f(x)\,dx
$$

为 $X$ 的熵。$(X,Y)$ 联合密度为 $f(x,y)$，

$$
H(X,Y)=-\int_{-\infty}^{+\infty}\!\!\int_{-\infty}^{+\infty}f(x,y)\ln f(x,y)\,dx\,dy .
$$

设 $D=\{x\mid f(x)>0\}$，连续型随机变量熵的性质：

1.  当 $m(D)=\int_Ddx<\infty$，$D$ 上均匀分布的熵最大，$H(X)_{\max}\big|_{m(D)<\infty}=\ln m(D)$；

2.  当 $D=(-\infty,\infty)$，$\operatorname{var}(X)=\sigma^2<\infty$，正态分布的熵最大，$H(X)_{\max}\big|_{D=\mathbb R,\ \operatorname{var}(X)<\infty}=\ln\sqrt{2\pi e\sigma^2}$；

3.  当 $D=(0,\infty)$，$E(X)=\mu$，指数分布熵最大，$H(X)_{\max}\big|_{D=\mathbb R^+,\ EX=\mu}=\ln(\mu e)$；

4.  当 $X,Y$ 独立，$H(X,Y)=H(X)+H(Y)$。

**练习 4.5**

\(1\) 若 $E|X|<\infty$，Prove：(a) $|E(X\mid Y)|\le E(|X|\,|\,Y)$；(b) $[E(X\mid Y)]^2\le E(X^2\mid Y)$。

*证明.* (1.a)

$$
\begin{aligned}|E(X_+-X_-\mid Y)|&=|E(X_+\mid Y)-E(X_-\mid Y)|\le|E(X_+\mid Y)|+|E(X_-\mid Y)|\\&=E(X_++X_-\mid Y)=E(|X|\,|\,Y).\end{aligned}
$$

(1.b) $E(X\cdot1\mid Y)\le\sqrt{E(X^2\mid Y)E(1^2\mid Y)}=\sqrt{E(X^2\mid Y)}$，则 $[E(X\mid Y)]^2\le E(X^2\mid Y)$。 $\square$

\(2\) 对离散型随机向量证明 $E[E(g(X)\mid Y)]=Eg(X)$。

*证明.*

$$
E(g(X)\mid Y=y)=\sum_{i=1}^ng(x_i)P(X=x_i\mid Y=y)=\sum_{i=1}^ng(x_i)\frac{P(X=x_i,Y=y)}{P(Y=y)},
$$

$$
\begin{aligned} E[E(g(X)\mid Y)]&=\sum_{j=1}^mP(Y=y_j)\cdot\sum_{i=1}^ng(x_i)\frac{P(X=x_i,Y=y_j)}{P(Y=y_j)}\\ &=\sum_{i=1}^ng(x_i)\Big(\sum_{j=1}^mP(X=x_i,Y=y_j)\Big)\\ &=\sum_{i=1}^ng(x_i)P(X=x_i)=E(g(X)). \end{aligned}
$$

Proven! $\square$

\(3\) $X,Y$ 独立，$X\sim\mathcal E(\lambda)$，$Y\sim\mathcal E(\mu)$，求 $E(X\mid X< Y)$。

$$
\begin{aligned} &f_{Y>X}(x,y)=\frac{f(x,y)}{\iint_{x< y}f(x,y)\,dx\,dy},\\ &\iint_{x< y}f(x,y)\,dx\,dy=\int_0^\infty dx\int_x^\infty\lambda e^{-\lambda x}\mu e^{-\mu y}\,dy=\int_0^\infty e^{-\mu x}\lambda e^{-\lambda x}\,dx=\frac{\lambda}{\lambda+\mu}, \end{aligned}
$$

则 $f_{Y>X}(x,y)=(\lambda+\mu)\mu e^{-\lambda x-\mu y}$，$y>x$。

$$
\begin{aligned} E(X\mid X< Y)&=\int_0^\infty dx\int_x^\infty xf_{Y>X}(x,y)\,dy=\int_0^\infty\!\!\int_x^\infty(\lambda+\mu)\mu xe^{-\lambda x}e^{-\mu y}\,dy\,dx\\ &=\int_0^\infty(\lambda+\mu)xe^{-(\lambda+\mu)x}\,dx=\frac1{\lambda+\mu}\int_0^\infty te^{-t}\,dt=\frac1{\lambda+\mu}. \end{aligned}
$$

**第五章特征函数和概率极限定理**

## 5　概率母函数

本节中随机变量都是取非负整数值的离散随机变量。

对随机变量 $X$ 和 $s\in[-1,1]$，随机变量 $s^X$ 绝对值 $|s^X|\le1$ ［定义 $0^0=1$］，可定义

$$
g(s)=E(s^X)=\sum_{j=0}^\infty s^jP(X=j),\qquad s\in[-1,1].
$$

> **【Def 1.1】**
>
> 称
> 
> $$g(s)=E(s^X)=\sum_{j=0}^\infty s^jP(X=j),\qquad s\in[-1,1]$$
>
> 为 $X$ 的**概率母函数**（probability generating function），简称为<u>母函数</u>。
>

由于 $g(s)$ 在 $[-1,1]$ 中<u>绝对收敛</u>（easy to prove），可得其性质：

> **【Thm 1.1】**
>
> 若 $g(s)$ 为 $X$ 的母函数，则：
>
> 1.  $P(X=k)=\dfrac1{k!}g^{(k)}(0)$，$k=0,1,\dots$；
>
> 2.  $EX=g'(1)$；
>
> 3.  若 $EX<\infty$，$\operatorname{var}(X)=g''(1)+g'(1)-(g'(1))^2$；
>
> 4.  若 $X_1,\dots,X_n$ 相互独立，$g_i(s)=Es^{X_i}$ 为 $X_i$ 的母函数，则 $Y=X_1+\dots+X_n$ 有母函数
> 
> $$g_Y(s)=g_1(s)g_2(s)\cdots g_n(s),\qquad s\in[-1,1].$$
>

*证明.* (1) easy to prove!

\(2\) $g'(1)=\sum_{j=0}^\infty jP(X=j)=EX$。

\(3\) $g''(1)=\sum_{j=0}^\infty j(j-1)P(X=j)=EX^2-EX$，$\operatorname{var}(X)=EX^2-(EX)^2=g''(1)+g'(1)-(g'(1))^2$。

\(4\) $g_Y(s)=Es^Y=Es^{X_1}s^{X_2}\cdots s^{X_n}=Es^{X_1}\cdots Es^{X_n}=g_1(s)\cdots g_n(s)$。 $\square$

结论 (1) 说明：母函数与概率分布相互唯一决定。

下面是常见分布的母函数。

**例 1** 1.1　 若 $X\sim B(n,p)$，$P(X=k)=C_n^kp^k(1-p)^{n-k}$，

$$
g(s)=\sum_{j=0}^\infty s^jP(X=j)=\sum_{j=0}^ns^jC_n^jp^j(1-p)^{n-j}=\sum_{j=0}^nC_n^j(ps)^jq^{n-j}=(q+sp)^n .
$$

此外，设 $X_1,\dots,X_m$ 相互独立，$X_i\sim B(n_i,p)$，则对 $Y=X_1+\dots+X_m$ 有

$$
g_Y(s)=(q+sp)^{n_1}(q+sp)^{n_2}\cdots(q+sp)^{n_m}\overset{N=n_1+\dots+n_m}{=}(q+sp)^N .
$$

**例 2** 1.2　 若 $X\sim P(\lambda)$，则 $P(X=k)=\dfrac{\lambda^k}{k!}e^{-\lambda}$，则

$$
g(s)=\sum_{j=0}^\infty s^j\frac{\lambda^j}{j!}e^{-\lambda}=\sum_{j=0}^\infty\frac{(s\lambda)^j}{j!}e^{-s\lambda}e^{(s-1)\lambda}=e^{\lambda(s-1)} .
$$

此外，设 $X_1,\dots,X_m$ 相互独立，$X_i\sim P(\lambda_i)$，则对 $Y=X_1+\dots+X_m$，

$$
g_Y(s)=e^{(\lambda_1+\dots+\lambda_m)(s-1)}\overset{\Lambda=\lambda_1+\dots+\lambda_m}{=}e^{\Lambda(s-1)} .
$$

**例 3** 1.3　 几何分布 $P(X=j)=pq^{j-1}$，$j=1,2,\dots$，则

$$
g(s)=\sum_{j=1}^\infty s^jpq^{j-1}=\frac pq\sum_{j=1}^\infty(qs)^j=\frac pq\cdot\frac{qs}{1-qs}=\frac{ps}{1-qs} .
$$

此外，设 $X_1,\dots,X_m$ 相互独立，$X_i\sim G(p)$，则对 $Y=X_1+\dots+X_m$， $g_Y(s)=\Big(\dfrac{ps}{1-qs}\Big)^m$。

将 $g_Y(s)=\Big(\dfrac{ps}{1-qs}\Big)^m$ 泰勒展开，得到

$$
g_m(s)=(sp)^m\sum_{j=0}^\infty\frac{m(m+1)\cdots(m+j-1)}{j!}(sq)^j =(sp)^m\sum_{j=0}^\infty C_{m+j-1}^{m-1}(sq)^j=\sum_{k=m}^\infty C_{k-1}^{m-1}p^mq^{k-m}s^k ,
$$

得到**帕斯卡分布**（Pascal distribution）

$$
P(S_m=k)=C_{k-1}^{m-1}p^mq^{k-m},
$$

$S_m$ 为当每次击中概率为 $p$ 时，第 $m$ 次击中时射击总次数。

**例 4** 1.4　 掷三颗骰子，点数和为 9 的概率？$X_i$ 表示第 $i$ 颗点数，$Y=X_1+X_2+X_3$， $g_1(s)=\frac16(s+s^2+\dots+s^6)=g_2(s)=g_3(s)$。

$$
g_Y(s)=g_1(s)g_2(s)g_3(s)=\frac1{6^3}(s+\dots+s^6)^3=\frac{s^3}{6^3}\frac{(1-s^6)^3}{(1-s)^3} =\frac1{6^3}s^3(1-3s^6+3s^{12}-s^{18})\sum_{k=0}^\infty C_{k+2}^2s^k .
$$

Taylor 展开：

$$
\frac1{(1-s)^3}=\frac1{2!}\frac{d^2}{ds^2}\Big(\frac1{1-s}\Big)=\frac1{2!}\frac{d^2}{ds^2}\Big(\sum_{j=0}^\infty s^j\Big)=\sum_{j=0}^\infty\frac{(j+1)(j+2)}{2!}s^j=\sum_{k=0}^\infty C_{k+2}^2s^k .
$$

$s^9$ 系数为

$$
P(Y=9)=\frac1{6^3}\big(C_{6+2}^2-3C_{0+2}^2\big)=\frac{25}{216} .
$$

**练习 5.1** $p=(1-q)\in(0,1)$，对数分布

$$
P(X=k)=-\frac{q^k}{k\ln p},\qquad k=1,2,\dots
$$

验证其母函数为 $g(s)=\dfrac{\ln(1-qs)}{\ln p}$，数学期望 $EX=\dfrac{-q}{p\ln p}$。

*证明.*

$$
g(s)=\sum_{j=1}^\infty s^j\cdot\Big(-\frac{q^j}{j\ln p}\Big)=\sum_{j=1}^\infty-\frac{(qs)^j}{j\ln(1-qs)}\cdot\frac{\ln(1-qs)}{\ln p}=\frac{\ln(1-qs)}{\ln p},
$$

$$
EX=g'(1)=-\frac{q}{(1-qs)\ln p}\Big|_{s=1}=-\frac{q}{p\ln p}.
$$

Proven! $\square$

## 6　特征函数

## 6.1　随机变量的特征函数

先引入复值随机变量及其数学期望。

> **【Def 2.1】**
>
> 若 $\xi,\eta$ 为随机变量，则 $Z=\xi+i\eta$ 为**复值随机变量**（complex random variable），$EZ\overset{\text{def}}{=}E\xi+iE\eta$。

可定义

$$
\phi(t)\overset{\text{def}}{=}Ee^{itX}=E\cos(tX)+iE\sin(tX),\qquad t\in\mathbb R.
$$

> **【Def 2.2】**
>
> 称 $\phi(t)$ 为 $X$ 的**特征函数**（characteristic function），$\phi(t)=Ee^{itX}$。

> **【Thm 2.1（逆转公式）】**
>
> 若 $\phi(t)$ 为 $X$ 的特征函数，$F(x)$ 为 $X$ 的分布函数，若 $F(x)$ 在 $a,b$ 连续，则
> 
> $$F(b)-F(a)=\frac1{2\pi}\lim_{T\to\infty}\int_{-T}^{T}\frac{e^{-ita}-e^{-itb}}{it}\phi(t)\,dt .$$
>

由特征函数的定义及逆转公式可知，随机变量的特征函数和分布函数<u>相互唯一决定</u>。

> **【Thm 2.2】**
>
> 若 $\phi(t)=Ee^{itX}$，则
>
> 1.  $\phi(0)=1$，$|\phi(t)|\le1$，$\phi(-t)=\overline{\phi(t)}$；
>
> 2.  $\phi(t)$ 在 $(-\infty,\infty)$ 一致连续；
>
> 3.  若 $\exists\,EX^k$，则 $\phi^{(k)}(t)=i^kE(X^ke^{itX})$，$\phi^{(k)}(0)=i^kEX^k$；
>
> 4.  非负定性：$\forall a_1,\dots,a_n\in\mathbb C$，二次型 $\sum_{k=1}^n\sum_{j=1}^n\phi(t_k-t_j)a_k\bar a_j\ge0$， 则若 $A_{kj}=\phi(t_k-t_j)$，则 $A$ 为半正定矩阵；
>
> 5.  若 $X_i$ 有特征函数 $\phi_i(t)$，$X_1,\dots,X_n$ 相互独立，则对 $Y=X_1+\dots+X_n$ 有特征函数 $\phi_Y(t)=\phi_1(t)\phi_2(t)\cdots\phi_n(t)$。

*证明.* (1) easy to prove!

\(2\) $\forall\varepsilon>0$，$\exists M>0$ s.t.

$$
2\int_{|x|>M}f(x)\,dx<\frac\varepsilon2 .
$$

<u>对此 $M$</u>，有 $\delta>0$ s.t. $\forall|x|\le\delta$ 有 $|e^{ixM}-1|<\dfrac\varepsilon2$ （$\forall|s-t|\le\delta$ 有 $|e^{-i(s-t)M}-1|<\frac\varepsilon2$；且取 $M$ 为比 $M$ 绝对值小的数，上式也成立。）

则只要 $|s-t|\le\delta$，就有

$$
\begin{aligned} |\phi(t)-\phi(s)|&=|E(e^{itX}-e^{isX})|=\Big|\int_{-\infty}^{\infty}(e^{itx}-e^{isx})f(x)\,dx\Big| \le\int_{-\infty}^{\infty}|e^{itx}-e^{isx}|f(x)\,dx\\ &=\int_{|x|\le M}|e^{i(t-s)x}-1|f(x)\,dx+\int_{|x|>M}|e^{i(t-s)x}-1|f(x)\,dx\\ &\le2\int_{|x|>M}f(x)\,dx+|e^{-i(s-t)x}-1| \le\frac\varepsilon2+\frac\varepsilon2=\varepsilon , \end{aligned}
$$

其中 $|e^{itx}-e^{isx}|=\Big|\dfrac{e^{itx}-e^{isx}}{e^{isx}}\Big|=|e^{i(t-s)x}-1|$。 综上，$\forall\varepsilon>0$，$\exists\,\delta>0$ s.t. $\forall|s-t|<\delta$，$|\phi(t)-\phi(s)|<\varepsilon$。

\(3\) 由 $E|X^k|=\int_{-\infty}^{\infty}|x^k|f(x)\,dx<\infty$ 知以下运算成立：

$$
\phi^{(k)}(t)=\frac{d^k}{dt^k}\Big(\int_{-\infty}^{\infty}e^{itx}f(x)\,dx\Big)=\int_{-\infty}^{\infty}\frac{d^k}{dt^k}e^{itx}f(x)\,dx =i^k\int_{-\infty}^{\infty}x^ke^{itx}f(x)\,dx=i^kE(X^ke^{itX}).
$$

\(4\) $\forall$ 复向量 $\boldsymbol a=(a_1,\dots,a_n)$，

$$
\begin{aligned} \sum_{k=1}^n\sum_{j=1}^n\phi(t_k-t_j)a_k\bar a_j&=E\Big(\sum_{k=1}^n\sum_{j=1}^ne^{i(t_k-t_j)X}a_k\bar a_j\Big)\\ &=E\Big(\sum_{k=1}^ne^{it_kX}a_k\overline{\sum_{j=1}^ne^{it_jX}a_j}\Big)=E\Big|\sum_{k=1}^na_ke^{it_kX}\Big|^2\ge0 . \end{aligned}
$$

\(5\) 若 $X,Y$ 独立，

$$
\begin{aligned} Ee^{it(X+Y)}&=E(e^{itX}e^{itY})=\int_{\mathbb R^2}e^{itx}e^{ity}f_X(x)f_Y(y)\,dx\,dy\\ &=\int_{-\infty}^{\infty}e^{itx}f_X(x)\,dx\int_{-\infty}^{+\infty}e^{ity}f_Y(y)\,dy=Ee^{itX}\cdot Ee^{itY}, \end{aligned}
$$

归纳 $\Rightarrow$ Proven! $\square$

**常见分布的特征函数**

**例 1** 2.1　 若 $X\sim B(n,p)$， $\phi(t)=Ee^{itX}=\sum_{j=0}^ne^{itj}C_n^jp^jq^{n-j}=(pe^{it}+q)^n$。

**例 2** 2.2　 若 $X\sim P(\lambda)$，

$$
\phi(t)=\sum_{j=0}^\infty e^{itj}\frac{\lambda^j}{j!}e^{-\lambda}=\sum_{j=0}^\infty\frac{(\lambda e^{it})^j}{j!}e^{-\lambda}=e^{\lambda(e^{it}-1)} .
$$

**例 3** 2.3　 若 $X\sim G(p)$， $\phi(t)=\sum_{j=1}^\infty e^{itj}pq^{j-1}=\dfrac{pe^{it}}{1-qe^{it}}$。

**例 4** 2.4　 若 $X\sim N(\mu,\sigma^2)$，

$$
\begin{aligned} \phi(t)=Ee^{itX}&=\int_{-\infty}^\infty e^{itx}\frac1{\sqrt{2\pi}\sigma}e^{-\frac{(x-\mu)^2}{2\sigma^2}}\,dx =\int_{-\infty}^\infty\frac1{\sqrt{2\pi}\sigma}e^{-\frac{x^2-2(\mu+it\sigma^2)x+(\mu+it\sigma^2)^2+t^2\sigma^4-i2\mu\sigma^2t}{2\sigma^2}}\,dx\\ &=\exp\Big(i\mu t-\frac12\sigma^2t^2\Big). \end{aligned}
$$

当 $X\sim N(0,1)$，$\phi(t)=\exp(-\frac{t^2}2)$。

若 $X_1,\dots,X_m$ 相互独立，$X_j\sim N(\mu_j,\sigma_j^2)$，则对 $Y=X_1+\dots+X_m$，

$$
\phi_Y(t)=\phi_{X_1}(t)\cdots\phi_{X_m}(t)=\prod_{j=1}^m\exp\Big(i\mu_jt-\frac12\sigma_j^2t^2\Big) =\exp\Big[i\Big(\sum_{j=1}^m\mu_j\Big)t-\frac12\Big(\sum_{j=1}^m\sigma_j^2\Big)t^2\Big],
$$

故 $Y\sim N\Big(\sum_{j=1}^m\mu_j,\ \sum_{j=1}^m\sigma_j^2\Big)$。

为介绍特征函数的<u>连续性定理</u>，引入随机变量依分布收敛。

> **【Def 2.3】**
>
> 若 $X$ 有分布函数 $F(x)$，$X_n$ 有分布函数 $F_n(x)$，若 $x$ 为 $F(x)$ 的连续点，且 $\lim_{n\to\infty}F_n(x)=F(x)$， 则称 $X_n$ **依分布收敛**（convergence in distribution）到 $X$，记为 $X_n\xrightarrow{d}X$； 或等价地称 $F_n$ **弱收敛**（weak convergence）到 $F$，记为 $F_n\xrightarrow{w}F$。

这里依分布收敛指

$$
P(a< X_n\le b)=F_n(b)-F_n(a)\to P(a< X\le b),
$$

则对于较大的 $n$，可用 $X$ 的分布近似 $X_n$ 的分布。

> **【Thm 2.3（连续性定理）】**
>
> 若 $X_n$ 有特征函数 $\phi_n(t)$，$X$ 有特征函数 $\phi(t)$，则 $X_n$ 依分布收敛到 $X$ 的充分必要条件为
> 
> $$\forall t,\quad\lim_{n\to\infty}\phi_n(t)=\phi(t).$$
>

## 6.2　随机向量的特征函数

若 $\boldsymbol X=(X_1,\dots,X_n)$ 为随机向量，$\boldsymbol X$ 的特征函数定义为

$$
\phi(\boldsymbol t)=E\exp(i\boldsymbol t\boldsymbol X^{\mathsf T}),\qquad\boldsymbol t=(t_1,\dots,t_n)\in\mathbb R^n .
$$

> **【Thm 2.4】**
>
> 若 $\phi(\boldsymbol t)$ 为 $\boldsymbol X$ 的特征函数，$\phi_j(t)$ 为 $X_j$ 的特征函数，则
>
> 1.  （逆转公式）$\phi(\boldsymbol t)$ 和 $\boldsymbol X$ 的联合分布相互唯一确定；
>
> 2.  $X_1,\dots,X_n$ 相互独立的充分必要条件为 $\phi(\boldsymbol t)=\phi_1(t_1)\cdots\phi_n(t_n)$；
>
> 3.  （连续性定理）若 $m\to\infty$，$\boldsymbol X_m$ 的特征函数 $\phi_m(\boldsymbol t)$ 收敛到在 $\boldsymbol t=0$ 连续的函数 $g(\boldsymbol t)$， 则 $g(\boldsymbol t)$ 为某个随机向量 $\boldsymbol Y$ 的特征函数，且 $\forall\boldsymbol a\in\mathbb R^n$，$\boldsymbol a\boldsymbol X_m^{\mathsf T}\xrightarrow{d}\boldsymbol a\boldsymbol Y^{\mathsf T}$。

**练习 5.2**

\(2\) $X\sim\mathcal U(a,b)$， $\phi(t)=Ee^{itX}=\displaystyle\int_a^be^{itx}\frac1{b-a}\,dx=\frac{e^{ibt}-e^{iat}}{it(b-a)}$。

\(3\) $X\sim\mathcal E(\lambda)$， $\phi(t)=\displaystyle\int_0^\infty e^{itx}\lambda e^{-\lambda x}\,dx=\frac{\lambda}{\lambda-it}=\Big(1-\frac{it}{\lambda}\Big)^{-1}$。

## 7　多元正态分布

本节中向量均定义为列向量。

> **【Def 3.1】**
>
> 若 $\boldsymbol\mu=\begin{pmatrix}\mu_1\\ \vdots\\ \mu_n\end{pmatrix}\in\mathbb R^n$，$B$ 为 $n\times m$ 常数矩阵， $\varepsilon_1,\dots,\varepsilon_m$ 相互独立且服从 $N(0,1)$，若
> 
> $$\boldsymbol X=\boldsymbol\mu+B\boldsymbol\varepsilon,$$
>
> 则称 $\boldsymbol X$ 服从 $n$ 元**正态分布**（multivariate normal distribution），记为 $\boldsymbol X\sim N(\boldsymbol\mu,BB^{\mathsf T})$。 特别地，当 $BB^{\mathsf T}$ 退化时，称相应的正态分布为**退化的正态分布**（degenerate normal distribution）。
>

由于 $\boldsymbol\varepsilon$ 的协方差矩阵 $E(\boldsymbol\varepsilon\boldsymbol\varepsilon^{\mathsf T})$ 为单位矩阵 $I$，则

$$
\begin{aligned} &E\boldsymbol X=\boldsymbol\mu+BE\boldsymbol\varepsilon=\boldsymbol\mu,\\ &\Sigma\overset{\text{def}}{=}E\big((\boldsymbol X-\boldsymbol\mu)(\boldsymbol X-\boldsymbol\mu)^{\mathsf T}\big) =E(B\boldsymbol\varepsilon\boldsymbol\varepsilon^{\mathsf T}B^{\mathsf T})=BE(\boldsymbol\varepsilon\boldsymbol\varepsilon^{\mathsf T})B^{\mathsf T}=BIB^{\mathsf T}=BB^{\mathsf T}. \end{aligned}
$$

若 $\Sigma=0$，则 $\operatorname{var}(X_j)=0$（$j=1,2,\dots,n$），则 $\boldsymbol X=\boldsymbol\mu$ a.s.

由于 $\varepsilon_j$ 有特征函数 $E[\exp(it\varepsilon_j)]=\exp(-\frac{t^2}2)$，$t\in\mathbb R$， 故随机向量 $\boldsymbol\varepsilon=(\varepsilon_1,\dots,\varepsilon_m)^{\mathsf T}$ 有特征函数

$$
\phi_{\boldsymbol\varepsilon}(\boldsymbol t)=E\exp(i\boldsymbol t^{\mathsf T}\boldsymbol\varepsilon)=\prod_{j=1}^m\exp\Big(-\frac{t_j^2}2\Big)=\exp\Big(-\frac{\boldsymbol t^{\mathsf T}\boldsymbol t}2\Big).
$$

则 $\boldsymbol X$ 有特征函数

$$
\begin{aligned} \phi_{\boldsymbol X}(\boldsymbol t)&=E\exp(i\boldsymbol t^{\mathsf T}\boldsymbol X)=E\exp(i\boldsymbol t^{\mathsf T}\boldsymbol\mu+i\boldsymbol t^{\mathsf T}B\boldsymbol\varepsilon) =\exp(i\boldsymbol t^{\mathsf T}\boldsymbol\mu)\,E\exp\big(i(B^{\mathsf T}\boldsymbol t)^{\mathsf T}\boldsymbol\varepsilon\big)\\ &=\exp(i\boldsymbol t^{\mathsf T}\boldsymbol\mu)\exp\Big(-\frac12(B^{\mathsf T}\boldsymbol t)^{\mathsf T}(B^{\mathsf T}\boldsymbol t)\Big) =\exp\Big(i\boldsymbol t^{\mathsf T}\underset{(\boldsymbol\mu)}{\boldsymbol\mu}-\frac12\boldsymbol t^{\mathsf T}\underset{(\Sigma)}{\Sigma}\boldsymbol t\Big). \end{aligned}
$$

故 $\boldsymbol X$ 的数学期望与协方差矩阵唯一决定了 $\boldsymbol X$ 的特征函数。 由于 $\phi(\boldsymbol t)$ 和 $\boldsymbol X$ 的联合分布相互唯一确定，故 $\boldsymbol X$ 的分布由 $\boldsymbol\mu,\Sigma$ 唯一确定：

$$
(\boldsymbol\mu,\Sigma)\Rightarrow\phi_{\boldsymbol X}(\boldsymbol t)\iff F_{\boldsymbol X}(\boldsymbol x).
$$

实际可证：若 $\boldsymbol Z$ 有特征函数 $\phi(\boldsymbol t)=\exp\big(i\boldsymbol t^{\mathsf T}\boldsymbol\mu-\frac12\boldsymbol t^{\mathsf T}\Sigma\boldsymbol t\big)$， 则 $\boldsymbol Z$ 总能表示为 $\boldsymbol Z=\boldsymbol\mu+B\boldsymbol\varepsilon$。

Q：判定一个随机向量是否服从正态分布？

> **【Thm 3.1】**
> 
> $$\boldsymbol X=(X_1,\dots,X_n)^{\mathsf T}\sim N(\boldsymbol\mu,\Sigma)\iff\forall\boldsymbol a\in\mathbb R^n,\ Y\overset{\text{def}}{=}\boldsymbol a^{\mathsf T}\boldsymbol X\sim N(\boldsymbol a^{\mathsf T}\boldsymbol\mu,\ \boldsymbol a^{\mathsf T}\Sigma\boldsymbol a).$$
>

*证明.* “$\Rightarrow$”：easy to prove。 “$\Leftarrow$”：则

$$
\phi_Y(t)=E\exp[i(t\boldsymbol a^{\mathsf T})\boldsymbol X]=\exp\Big[i(t\boldsymbol a^{\mathsf T}\boldsymbol\mu)-\frac12t^2(\boldsymbol a^{\mathsf T}\Sigma\boldsymbol a)\Big].
$$

令 $t=1$：

$$
E\exp(i\boldsymbol a^{\mathsf T}\boldsymbol X)=\exp\Big(i\boldsymbol a^{\mathsf T}\boldsymbol\mu-\frac12\boldsymbol a^{\mathsf T}\Sigma\boldsymbol a\Big) \iff E\exp(i\boldsymbol t^{\mathsf T}\boldsymbol X)=\exp\Big(i\boldsymbol t^{\mathsf T}\boldsymbol\mu-\frac12\boldsymbol t^{\mathsf T}\Sigma\boldsymbol t\Big).
$$

故 $\boldsymbol X$ 的特征函数为 $\exp\big(i\boldsymbol t^{\mathsf T}\boldsymbol\mu-\frac12\boldsymbol t^{\mathsf T}\Sigma\boldsymbol t\big)$。 特征函数与分布相互唯一决定，则 $\boldsymbol X\sim N(\boldsymbol\mu,\Sigma)$。 $\square$

**例 1** 3.1（鲜奶是否被兑水）　 对 16 样品测冰点，已知单次测量标准差为 $0.007\,{}^\circ\mathrm C$，天然牛奶冰点为 $-0.545\,{}^\circ\mathrm C$。 当没被兑水时，求 16 个样品平均冰点高于 $-0.54\,{}^\circ\mathrm C$ 的概率。

*解.* $n=16$，$X_i$ 表示第 $i$ 个样品的冰点。若未被兑水，则 $X_i$ 独立同分布，

$$
X_i\sim N(\mu,\sigma^2),\qquad \mu=-0.545,\quad \sigma^2=(0.007)^2 .
$$

令 $\overline{X}_n=\dfrac1n\sum_{i=1}^nX_i$，则

$$
\overline{X}_n\sim N\Big(\mu,\frac{\sigma^2}{n}\Big),\qquad P(\overline{X}_n\ge-0.54)=0.0021 .
$$

> **【Def 3.2（随机向量独立）】**
>
> 称 $n$ 维随机向量 $\boldsymbol X_1$ 与 $m$ 维随机向量 $\boldsymbol X_2$ **相互独立**（independent），若对 $\mathbb R^n$ 的任意（可测）子集 $C$、$\mathbb R^m$ 的任意可测子集 $D$，有
> 
> $$P(\boldsymbol X_1\in C,\ \boldsymbol X_2\in D)=P(\boldsymbol X_1\in C)\,P(\boldsymbol X_2\in D).$$
>

对随机向量 $\begin{pmatrix}\boldsymbol X_1\\ \boldsymbol X_2\end{pmatrix}$ 有：

> **【Thm 3.2】**
>
> 以下各条相互等价：
>
> 1.  $\boldsymbol X_1$ 与 $\boldsymbol X_2$ 相互独立；
>
> 2.  $\phi(\boldsymbol t_1,\boldsymbol t_2)=\phi_1(\boldsymbol t_1)\,\phi_2(\boldsymbol t_2)$，$\forall(\boldsymbol t_1,\boldsymbol t_2)\in\mathbb R^{n+m}$；
>
> 3.  $f(\boldsymbol x_1,\boldsymbol x_2)=f_1(\boldsymbol x_1)\,f_2(\boldsymbol x_2)$，$\forall(\boldsymbol x_1,\boldsymbol x_2)\in\mathbb R^{n+m}$；
>
> 4.  $F(\boldsymbol x_1,\boldsymbol x_2)=F_1(\boldsymbol x_1)\,F_2(\boldsymbol x_2)$，$\forall(\boldsymbol x_1,\boldsymbol x_2)\in\mathbb R^{n+m}$。

下面介绍多元正态分布的常用性质。

> **【Property 1】**
>
> 若 $\boldsymbol X\sim N(\boldsymbol\mu,\Sigma)$，则 $\boldsymbol Y=\boldsymbol b+A\boldsymbol X\sim N(\boldsymbol b+A\boldsymbol\mu,\ A\Sigma A^{\mathsf T})$。

*证明.* 由 $\boldsymbol Y=\boldsymbol b+A\boldsymbol X=(\boldsymbol b+A\boldsymbol\mu)+(AB\boldsymbol\varepsilon)$ 可得（$AB(AB)^{\mathsf T}=A\Sigma A^{\mathsf T}$）。 $\square$

> **【Property 2】**
>
> 设 $\boldsymbol X\sim N(\boldsymbol\mu,\Sigma)$。若
> 
> $$\boldsymbol X=\begin{pmatrix}\boldsymbol X_1\\ \boldsymbol X_2\end{pmatrix},\qquad \boldsymbol\mu=\begin{pmatrix}\boldsymbol\mu_1\\ \boldsymbol\mu_2\end{pmatrix},\qquad \Sigma=\begin{pmatrix}\Sigma_{11}&0\\0&\Sigma_{22}\end{pmatrix}\quad\text{（行列数对应）},$$
>
> 则 $\boldsymbol X_1$ 与 $\boldsymbol X_2$ 相互独立，且 $\boldsymbol X_1\sim N(\boldsymbol\mu_1,\Sigma_{11})$，$\boldsymbol X_2\sim N(\boldsymbol\mu_2,\Sigma_{22})$。
>

*证明.*

$$
\begin{aligned} \phi(\boldsymbol t)=\phi(\boldsymbol t_1,\boldsymbol t_2) &=\exp\Big[i\boldsymbol t^{\mathsf T}\boldsymbol\mu-\tfrac12\boldsymbol t^{\mathsf T}\Sigma\boldsymbol t\Big]\\ &=\exp\Big[i\boldsymbol t_1^{\mathsf T}\boldsymbol\mu_1+i\boldsymbol t_2^{\mathsf T}\boldsymbol\mu_2-\tfrac12\boldsymbol t_1^{\mathsf T}\Sigma_{11}\boldsymbol t_1-\tfrac12\boldsymbol t_2^{\mathsf T}\Sigma_{22}\boldsymbol t_2\Big]\\ &=\phi_1(\boldsymbol t_1)\,\phi_2(\boldsymbol t_2), \end{aligned}
$$

由 Thm 3.2 得证。 $\square$

> **【Property 3】**
>
> 若 $\boldsymbol X\sim N(\boldsymbol\mu,\Sigma)$，则 $X_1,\dots,X_n$ 相互独立 $\iff$ $\Sigma=\operatorname{diag}(\sigma_1^2,\dots,\sigma_n^2)$。

*证明.* 证 $\phi(\boldsymbol t)=\phi_1(t_1)\cdots\phi_n(t_n)$。 $\square$

> **【Property 4】**
>
> 当 $BB^{\mathsf T}=\Sigma$ 正定时，$\boldsymbol X$ 为连续型随机向量，有联合密度
> 
> $$f(\boldsymbol x)=\frac{1}{(\sqrt{2\pi})^n\sqrt{\det\Sigma}}\exp\Big[-\frac12(\boldsymbol x-\boldsymbol\mu)^{\mathsf T}\Sigma^{-1}(\boldsymbol x-\boldsymbol\mu)\Big].$$
>

*证明.* $\boldsymbol X=\boldsymbol\mu+B\boldsymbol\varepsilon\sim N(\boldsymbol\mu,\Sigma)$，$\Sigma=BB^{\mathsf T}$。

当 $B$ 不为方阵时，由于 $\Sigma$ 正定，故存在可逆方阵 $A$ 使 $\Sigma=AA^{\mathsf T}$。此时 $\boldsymbol\eta=A^{-1}B\boldsymbol\varepsilon$ 服从多元正态分布，

$$
E\boldsymbol\eta=\boldsymbol 0,\qquad E(\boldsymbol\eta\boldsymbol\eta^{\mathsf T})=A^{-1}B(A^{-1}B)^{\mathsf T}=I,
$$

则 $\boldsymbol\eta\sim N(\boldsymbol 0,I)$，于是 $\boldsymbol X=\boldsymbol\mu+A\boldsymbol\eta$。所以只需对 $B$ 为方阵的情况给出证明即可。

设 $\boldsymbol X=\boldsymbol\mu+B\boldsymbol\varepsilon$（$B$ 为方阵），此时 $\det\Sigma=[\det B]^2$。$\boldsymbol\varepsilon$ 有联合密度 $\dfrac{1}{(\sqrt{2\pi})^n}\exp\big(-\tfrac12\boldsymbol t^{\mathsf T}\boldsymbol t\big)$。则

$$
\{\boldsymbol X=\boldsymbol x\}=\{\boldsymbol\varepsilon=B^{-1}(\boldsymbol x-\boldsymbol\mu)\},
$$

$\boldsymbol t=B^{-1}(\boldsymbol x-\boldsymbol\mu)$ 为 $D=\mathbb R^n$ 到 $D_1=\mathbb R^n$ 的可逆变换，

$$
\Big|\frac{\partial\boldsymbol t}{\partial\boldsymbol x}\Big|=|\det B^{-1}|=\frac{1}{\sqrt{\det\Sigma}}>0 .
$$

于是

$$
f(\boldsymbol x)=f_{\boldsymbol\varepsilon}\big(B^{-1}(\boldsymbol x-\boldsymbol\mu)\big)\Big|\frac{\partial\boldsymbol t}{\partial\boldsymbol x}\Big| =\frac{1}{(\sqrt{2\pi})^n\sqrt{\det\Sigma}}\exp\Big[-\frac12(\boldsymbol x-\boldsymbol\mu)^{\mathsf T}\Sigma^{-1}(\boldsymbol x-\boldsymbol\mu)\Big].
$$

$\square$

> **【Property 5（条件分布）】**
>
> 若 $\boldsymbol X\sim N(\boldsymbol\mu,\Sigma)$，$\det\Sigma>0$，且有分块
> 
> $$\boldsymbol X=\begin{pmatrix}\boldsymbol X_1\\ \boldsymbol X_2\end{pmatrix},\qquad \boldsymbol\mu=\begin{pmatrix}\boldsymbol\mu_1\\ \boldsymbol\mu_2\end{pmatrix},\qquad \Sigma=\begin{pmatrix}\Sigma_{11}&\Sigma_{12}\\ \Sigma_{21}&\Sigma_{22}\end{pmatrix},$$
>
> 则在条件 $\boldsymbol X_1=\boldsymbol x_1$ 下，$\boldsymbol X_2$ 服从多元正态分布
> 
> $$N\big(\boldsymbol\mu_2+\Sigma_{21}\Sigma_{11}^{-1}(\boldsymbol x_1-\boldsymbol\mu_1),\ \Sigma_{22}-\Sigma_{21}\Sigma_{11}^{-1}\Sigma_{12}\big).$$
>

*证明.* 引入 $\boldsymbol Y_1=\boldsymbol X_1-\boldsymbol\mu_1$，$\boldsymbol Y_2=\boldsymbol X_2-\boldsymbol\mu_2$。求矩阵 $C$ 使 $\boldsymbol Y_1$ 与 $\boldsymbol Z_2=C\boldsymbol Y_1+\boldsymbol Y_2$ 独立。由 Property 2，只要

$$
E\big[(C\boldsymbol Y_1+\boldsymbol Y_2)\boldsymbol Y_1^{\mathsf T}\big]=C\Sigma_{11}+\Sigma_{21}=0,\qquad\text{则}\quad C=-\Sigma_{21}\Sigma_{11}^{-1}.
$$

协方差矩阵等于 $E[(\boldsymbol X-\boldsymbol\mu)(\boldsymbol X-\boldsymbol\mu)^{\mathsf T}]=\Sigma$。将 $\boldsymbol X,\boldsymbol\mu$ 分块写，则可以得到 $\Sigma$ 的分块表示形式，从而得到各分块。由 Property 2，$\boldsymbol X_1,\boldsymbol X_2$ 独立需 $\Sigma$ 为准对角分块矩阵：

$$
\begin{aligned} \Sigma&=E\left[\begin{pmatrix}\boldsymbol X_1-\boldsymbol\mu_1\\ \boldsymbol X_2-\boldsymbol\mu_2\end{pmatrix}\big((\boldsymbol X_1-\boldsymbol\mu_1)^{\mathsf T}\ \ (\boldsymbol X_2-\boldsymbol\mu_2)^{\mathsf T}\big)\right]\\ &=E\begin{pmatrix}\boldsymbol Y_1\boldsymbol Y_1^{\mathsf T}&\boldsymbol Y_1\boldsymbol Y_2^{\mathsf T}\\ \boldsymbol Y_2\boldsymbol Y_1^{\mathsf T}&\boldsymbol Y_2\boldsymbol Y_2^{\mathsf T}\end{pmatrix} =\begin{pmatrix}E\boldsymbol Y_1\boldsymbol Y_1^{\mathsf T}&E\boldsymbol Y_1\boldsymbol Y_2^{\mathsf T}\\ E\boldsymbol Y_2\boldsymbol Y_1^{\mathsf T}&E\boldsymbol Y_2\boldsymbol Y_2^{\mathsf T}\end{pmatrix} =\begin{pmatrix}\Sigma_{11}&\Sigma_{12}\\ \Sigma_{21}&\Sigma_{22}\end{pmatrix}. \end{aligned}
$$

$\boldsymbol X_2=\boldsymbol Y_2+\boldsymbol\mu_2=\boldsymbol Z_2-C\boldsymbol Y_1+\boldsymbol\mu_2$，于是

$$
\begin{aligned} P(\boldsymbol X_2\le\boldsymbol x_2\mid\boldsymbol X_1=\boldsymbol x_1) &=P(\boldsymbol Z_2-C\boldsymbol Y_1+\boldsymbol\mu_2\le\boldsymbol x_2\mid\boldsymbol Y_1=\boldsymbol x_1-\boldsymbol\mu_1)\\ &=P\big(\boldsymbol Z_2+\boldsymbol\mu_2-C(\boldsymbol x_1-\boldsymbol\mu_1)\le\boldsymbol x_2\mid\boldsymbol Y_1=\boldsymbol x_1-\boldsymbol\mu_1\big)\\ &=P\big(\boldsymbol Z_2+\boldsymbol\mu_2-C(\boldsymbol x_1-\boldsymbol\mu_1)\le\boldsymbol x_2\big)\qquad\text{（$\boldsymbol Z_2$ 与 $\boldsymbol Y_1$ 独立）}. \end{aligned}
$$

在 $\boldsymbol X_1=\boldsymbol x_1$ 条件下，$\boldsymbol X_2$ 与 $\boldsymbol\xi=\boldsymbol Z_2+\boldsymbol\mu_2-C(\boldsymbol x_1-\boldsymbol\mu_1)$ 同分布。 由 Property 1 知 $\boldsymbol\xi$ 也服从多元正态分布。

**数学期望**（$\boldsymbol X_1=\boldsymbol x_1$ 已知）：

$$
E\boldsymbol\xi=\boldsymbol 0+\boldsymbol\mu_2-C(\boldsymbol x_1-\boldsymbol\mu_1)=\boldsymbol\mu_2+\Sigma_{21}\Sigma_{11}^{-1}(\boldsymbol x_1-\boldsymbol\mu_1).
$$

**协方差矩阵**：

$$
\begin{aligned} E\big[(\boldsymbol\xi-E\boldsymbol\xi)(\boldsymbol\xi-E\boldsymbol\xi)^{\mathsf T}\big]&=E\big[\boldsymbol Z_2\boldsymbol Z_2^{\mathsf T}\big] =E\big[(C\boldsymbol Y_1+\boldsymbol Y_2)(\boldsymbol Y_1^{\mathsf T}C^{\mathsf T}+\boldsymbol Y_2^{\mathsf T})\big]\\ &=E\big[C\boldsymbol Y_1\boldsymbol Y_1^{\mathsf T}C^{\mathsf T}+C\boldsymbol Y_1\boldsymbol Y_2^{\mathsf T}+\boldsymbol Y_2\boldsymbol Y_1^{\mathsf T}C^{\mathsf T}+\boldsymbol Y_2\boldsymbol Y_2^{\mathsf T}\big]\\ &=C\,E(\boldsymbol Y_1\boldsymbol Y_1^{\mathsf T})C^{\mathsf T}+C\,E(\boldsymbol Y_1\boldsymbol Y_2^{\mathsf T})+E(\boldsymbol Y_2\boldsymbol Y_1^{\mathsf T})C^{\mathsf T}+E(\boldsymbol Y_2\boldsymbol Y_2^{\mathsf T}). \end{aligned}
$$

利用上面的分块结果，得

$$
\begin{aligned} E\big[(\boldsymbol\xi-E\boldsymbol\xi)(\boldsymbol\xi-E\boldsymbol\xi)^{\mathsf T}\big] &=C\Sigma_{11}C^{\mathsf T}+C\Sigma_{12}+\Sigma_{21}C^{\mathsf T}+\Sigma_{22}\\ &=\Sigma_{21}\Sigma_{11}^{-1}\Sigma_{11}(\Sigma_{11}^{-1})^{\mathsf T}\Sigma_{21}^{\mathsf T}-\Sigma_{21}\Sigma_{11}^{-1}\Sigma_{12}-\Sigma_{21}(\Sigma_{11}^{-1})^{\mathsf T}\Sigma_{21}^{\mathsf T}+\Sigma_{22}\\ &=\Sigma_{21}\Sigma_{11}^{-1}\Sigma_{12}-\Sigma_{21}\Sigma_{11}^{-1}\Sigma_{12}-\Sigma_{21}\Sigma_{11}^{-1}\Sigma_{12}+\Sigma_{22}\\ &=\Sigma_{22}-\Sigma_{21}\Sigma_{11}^{-1}\Sigma_{12}. \end{aligned}
$$

这里用到 $\Sigma=\Sigma^{\mathsf T}\Rightarrow\Sigma_{11}=\Sigma_{11}^{\mathsf T}$，$\Sigma_{22}=\Sigma_{22}^{\mathsf T}$，$\Sigma_{12}^{\mathsf T}=\Sigma_{21}$； $\Sigma_{11}^{\mathsf T}(\Sigma_{11}^{-1})^{\mathsf T}=(\Sigma_{11}^{-1}\Sigma_{11})^{\mathsf T}$；$(\Sigma_{11}^{-1})^{\mathsf T}=(\Sigma_{11}^{\mathsf T})^{-1}=\Sigma_{11}^{-1}$。

于是在 $\boldsymbol X_1=\boldsymbol x_1$ 下有

$$
P(\boldsymbol X_2\le\boldsymbol x_2\mid\boldsymbol X_1=\boldsymbol x_1)=P\big(\boldsymbol Z_2+\boldsymbol\mu_2-C(\boldsymbol x_1-\boldsymbol\mu_1)\le\boldsymbol x_2\big).
$$

由于

$$
\begin{aligned}\boldsymbol\xi=\boldsymbol Z_2+\boldsymbol\mu_2-C(\boldsymbol x_1-\boldsymbol\mu_1)&\sim N\big(E\boldsymbol\xi,\ E[(\boldsymbol\xi-E\boldsymbol\xi)(\boldsymbol\xi-E\boldsymbol\xi)^{\mathsf T}]\big)\\ &=N\big(\boldsymbol\mu_2+\Sigma_{21}\Sigma_{11}^{-1}(\boldsymbol x_1-\boldsymbol\mu_1),\ \Sigma_{22}-\Sigma_{21}\Sigma_{11}^{-1}\Sigma_{12}\big),\end{aligned}
$$

所以

$$
\boldsymbol X_2\mid\boldsymbol X_1=\boldsymbol x_1\ \sim\ N\big(\boldsymbol\mu_2+\Sigma_{21}\Sigma_{11}^{-1}(\boldsymbol x_1-\boldsymbol\mu_1),\ \Sigma_{22}-\Sigma_{21}\Sigma_{11}^{-1}\Sigma_{12}\big).
$$

Proven! $\boldsymbol X_1=\boldsymbol x_1$ 时，$\boldsymbol X_2$ 服从（多元）正态分布。 $\square$

**例 2** 3.2　 若 $X_1,X_2,\dots,X_n$ 独立同分布，服从标准正态分布，则平方和

$$
\xi_n^2=X_1^2+\dots+X_n^2
$$

有概率密度

$$
f_n(z)=\frac{1}{2^{n/2}\Gamma(n/2)}\,z^{\frac n2-1}e^{-\frac z2},\qquad z\ge0 .
$$

此时称 $\xi_n^2$ 为服从 $n$ 个自由度的 **$\chi^2$ 分布**（chi-squared distribution），事实上为 $\Gamma(n/2,\,1/2)$ 分布。 $\Gamma(\alpha,\beta)$：$f(x)=\dfrac{\beta^\alpha}{\Gamma(\alpha)}x^{\alpha-1}e^{-\beta x}$。

*证明.* 积分运算公式：$B(a,b)=\displaystyle\int_0^1t^{a-1}(1-t)^{b-1}\,dt=\frac{\Gamma(a)\Gamma(b)}{\Gamma(a+b)}$。

用归纳法证明。$n=1$ 时 $\xi_1^2$ 有概率密度（$\varphi(x)=\frac{1}{\sqrt{2\pi}}e^{-x^2/2}$）

$$
f_1(z)=\frac{1}{2\sqrt z}\big(\varphi(\sqrt z)+\varphi(-\sqrt z)\big)=\frac{1}{\sqrt{2\pi z}}e^{-\frac z2}=\frac{1}{2^{1/2}\Gamma(\frac12)}z^{\frac12-1}e^{-\frac z2},
$$

其中 $\Gamma(\frac12)=\displaystyle\int_0^\infty\frac{1}{\sqrt x}e^{-x}\,dx=\sqrt\pi$。 于是 $n=1$ 时结论成立。若 $n-1$ 时结论成立，由 $\xi_n^2=\xi_{n-1}^2+X_n^2$，

$$
\begin{aligned} f_n(z)&=\int_0^zf_{n-1}(x)\,f_1(z-x)\,dx\\ &=\int_0^z\frac{1}{2^{\frac{n-1}2}\Gamma(\frac{n-1}2)}x^{\frac{n-1}2-1}e^{-\frac x2}\cdot\frac{1}{2^{\frac12}\Gamma(\frac12)}(z-x)^{\frac12-1}e^{-\frac{z-x}2}\,dx\\ &=\frac{1}{2^{\frac n2}}e^{-\frac z2}\frac{1}{\Gamma(\frac{n-1}2)\Gamma(\frac12)}\int_0^zx^{\frac{n-1}2-1}(z-x)^{\frac12-1}\,dx\\ &=\frac{1}{2^{\frac n2}}e^{-\frac z2}\frac{z^{\frac n2-1}}{\Gamma(\frac{n-1}2)\Gamma(\frac12)}\int_0^1\Big(\frac xz\Big)^{\frac{n-1}2-1}\Big(1-\frac xz\Big)^{\frac12-1}d\frac xz\\ &=\frac{1}{2^{\frac n2}}e^{-\frac z2}\frac{z^{\frac n2-1}}{\Gamma(\frac{n-1}2)\Gamma(\frac12)}\cdot\frac{\Gamma(\frac{n-1}2)\Gamma(\frac12)}{\Gamma(\frac n2)} =\frac{1}{2^{\frac n2}\Gamma(\frac n2)}z^{\frac n2-1}e^{-\frac z2}. \end{aligned}
$$

Proven. $\square$

其中

$$
\int_0^1t^{a-1}(1-t)^{b-1}\,dt=\frac{\Gamma(a)\Gamma(b)}{\Gamma(a+b)}=\frac{\int_0^\infty x^{a-1}e^{-x}\,dx\int_0^\infty y^{b-1}e^{-y}\,dy}{\int_0^\infty z^{a+b-1}e^{-z}\,dz}.
$$

> **【$\Gamma$ 函数与 $B$ 函数】**
> 
> $$\Gamma(\alpha)=\int_0^\infty x^{\alpha-1}e^{-x}\,dx\ \ (\alpha>0),\qquad \alpha\Gamma(\alpha)=\Gamma(\alpha+1),\quad \Gamma(n)=(n-1)!,\quad \Gamma(\tfrac12)=\sqrt\pi,$$
> 
> $$B(a,b)=\int_0^1x^{a-1}(1-x)^{b-1}\,dx\ \ (a,b>0),\qquad B(a,b)=\frac{\Gamma(a)\Gamma(b)}{\Gamma(a+b)}.$$
>

**例 3** 3.3　 若 $X_1,\dots,X_n$ 独立同分布，称 $\overline X_n=\dfrac1n\sum_{j=1}^nX_j$ 为**样本均值**（sample mean），称 $\hat\sigma^2=\dfrac{1}{n-1}\sum_{j=1}^n(X_j-\overline X_n)^2$ 为**样本方差**（sample variance）。当 $X_i$ 服从标准正态分布时：

1.  $\overline X_n$ 与 $\hat\sigma^2$ 独立；

2.  $(n-1)\hat\sigma^2\sim\chi^2(n-1)$。

*证明.* 定义正交矩阵

$$
T=\frac{1}{\sqrt n}\begin{pmatrix}1&1&\cdots&1\\ \cdots&\cdots&\cdots&\cdots\\ \cdots&\cdots&\cdots&\cdots\end{pmatrix},
$$

即第一行为 $(1,1,\dots,1)/\sqrt n$ 的正交矩阵，$T=\begin{pmatrix}\boldsymbol t_1^{\mathsf T}\\ \vdots\\ \boldsymbol t_n^{\mathsf T}\end{pmatrix}$。 由 $\boldsymbol X=(X_1,\dots,X_n)^{\mathsf T}\sim N(\boldsymbol 0,I)$，（性质 1）知

$$
\boldsymbol Y=T\boldsymbol X\sim N(\boldsymbol 0,I)\qquad(\boldsymbol\mu_Y=T\boldsymbol\mu_X=\boldsymbol 0,\ \ \Sigma_Y=T\Sigma_XT^{\mathsf T}=I),
$$

则 $Y_1,Y_2,\dots,Y_n$ 独立同分布且都服从标准正态分布。

利用 $\overline X_n=Y_1/\sqrt n$ 和 $\sum_{j=1}^nX_j^2=\boldsymbol X^{\mathsf T}\boldsymbol X=\boldsymbol Y^{\mathsf T}\boldsymbol Y=\sum_{j=1}^nY_j^2$：

$$
\begin{aligned} (n-1)\hat\sigma^2&=\sum_{j=1}^n(X_j-\overline X_n)^2=\sum_{j=1}^nX_j^2-2\Big[\sum_{j=1}^nX_j\Big]\overline X_n+n\overline X_n^2\\ &=\sum_{j=1}^nX_j^2-n\overline X_n^2=\sum_{j=1}^nY_j^2-Y_1^2=\sum_{j=2}^nY_j^2 \qquad\Big(Y_1=\frac{1}{\sqrt n}\sum_{j=1}^nX_j=\sqrt n\,\overline X_n\Big). \end{aligned}
$$

由前所述，$Y_1,Y_2,\dots,Y_n$ 独立同分布且都服从标准正态分布，则 $\sum_{j=2}^nY_j^2\sim\chi^2(n-1)$。Proven. $\square$

**练习 5.3.**

1.  $\boldsymbol Y\sim N(A\boldsymbol\mu+\boldsymbol a,\ A\Sigma A^{\mathsf T})$。

2.  $Y=(1\ 1\ \cdots\ 1)\boldsymbol X$，$\boldsymbol a=(1,\dots,1)^{\mathsf T}$， $Y\sim N(\boldsymbol a^{\mathsf T}\boldsymbol\mu,\ \boldsymbol a^{\mathsf T}\Sigma\boldsymbol a)$，其中 $\boldsymbol a^{\mathsf T}\boldsymbol\mu=\sum_{j=1}^n\mu_j$，$\boldsymbol a^{\mathsf T}\Sigma\boldsymbol a=\sum_{j=1}^n\sum_{k=1}^n\sigma_{jk}$。

3.  $\boldsymbol X=\begin{pmatrix}\boldsymbol X_1\\ \boldsymbol X_2\end{pmatrix}$，归纳，用置换矩阵。

## 8　大数律

在 $n$ 次独立重复试验中，引入

$$
\xi_j=\begin{cases}1,&\text{当第 }j\text{ 次试验成功},\\ 0,&\text{当第 }j\text{ 次试验不成功},\end{cases}
$$

则 $S_n=\xi_1+\dots+\xi_n$ 为 $n$ 次试验中试验的成功次数。由概率的频率定义

$$
\lim_{n\to\infty}\frac{S_n}{n}=P(\xi_1=1)=E\xi_1 .
$$

Q：如何在数学上证明类似结论？

## 8.1　弱大数律

先引入随机变量序列依概率收敛的定义。称随机变量序列 $\{\xi_n\}=\{\xi_1,\xi_2,\dots\}$ 为**随机序列**（random sequence）。 Def：若 $\{\xi_n\}$ 为随机序列，$\xi$ 为随机变量，若 $\forall\varepsilon>0$ 有 $\lim_{n\to\infty}P(|\xi_n-\xi|\ge\varepsilon)=0$， 则称 $\xi_n$ 依概率收敛到 $\xi$，记作 $\xi_n\xrightarrow{P}\xi$。$\xi_n\xrightarrow{P}\xi$ 表示……

> **【Def 4.1（依概率收敛）】**
>
> 若 $\{\xi_n\}$ 为随机序列，$\xi$ 为随机变量，且 $\forall\varepsilon>0$ 有
> 
> $$\lim_{n\to\infty}P(|\xi_n-\xi|\ge\varepsilon)=0,$$
>
> 则称 $\xi_n$ **依概率收敛**（convergence in probability）到 $\xi$，记为 $\xi_n\xrightarrow{P}\xi$。
>

$\xi_n\xrightarrow{P}\xi$ 表示：$\forall\varepsilon>0$ 与 $\delta>0$，$\exists n_0$ 使 $\forall n\ge n_0$，

$$
P(|\xi_n-\xi|\ge\varepsilon)\le\delta .
$$

或等价地说，只要 $n\ge n_0$，就有 $P(|\xi_n-\xi|<\varepsilon)\ge1-\delta$。 对充分大的 $n$，$\xi_n$ 以很大的概率充分靠近 $\xi$。

**依分布收敛**：若 $\forall x\in\{F(x)\text{ 的连续点}\}$，$\lim_{n\to\infty}F_n(x)=F(x)$，则称 $X_n$ **依分布收敛**（convergence in distribution）到 $X$，记为 $X_n\xrightarrow{d}X$； 或等价地称 $F_n$ **弱收敛**（weak convergence）到 $F$，记为 $F_n\xrightarrow{w}F$。

> **【Thm 4.1（Chebyshev 弱大数律）】**
>
> 若随机序列 $\{X_n\}$ 中随机变量互不相关：$\operatorname{cov}(X_i,X_j)=0$（$i\neq j$），且 $\mu_j=EX_j$，$\operatorname{var}(X_j)\le C$（$j=1,2,\dots$，$C$ 为常数；方差有限，有共同上界），则
> 
> $$\frac1n\sum_{j=1}^n(X_j-\mu_j)\xrightarrow{P}0 .$$
>
> 特别地，当 $\forall j$，$EX_j=\mu_j=\mu$ 时，$\dfrac1n\sum_{j=1}^nX_j\xrightarrow{P}\mu$。
>

*证明.* $S_n=X_1+\dots+X_n$ 为部分和。由 **Markov 不等式**（Markov inequality）

$$
P(|X|\ge\varepsilon)\le\frac{1}{\varepsilon^\alpha}E|X|^\alpha
$$

（证：$P(|X|\ge\varepsilon)=E\,I[|X|\ge\varepsilon]\le E\dfrac{|X|^\alpha}{\varepsilon^\alpha}=\dfrac{1}{\varepsilon^\alpha}E|X|^\alpha$），

$$
\begin{aligned} P\Big(\Big|\frac1n\sum_{j=1}^n(X_j-\mu_j)\Big|\ge\varepsilon\Big) &=P(|S_n-ES_n|\ge n\varepsilon)\le\frac{1}{n^2\varepsilon^2}\operatorname{var}(S_n)\\ &=\frac{1}{n^2\varepsilon^2}\sum_{j=1}^n\operatorname{var}(X_j)\le\frac{1}{n\varepsilon^2}C\to0\qquad(n\to\infty), \end{aligned}
$$

所以 $\dfrac1n\sum_{j=1}^n(X_j-\mu_j)\xrightarrow{P}0$。 $\square$

> **【Thm 4.2（Bernoulli 弱大数律）】**
>
> 若 $\{X_j\}$ 为独立同分布的随机序列，$\mu=EX_1$，则 $\dfrac1n\sum_{j=1}^nX_j\xrightarrow{P}\mu$。

独立重复试验次数足够多，频率将会依概率收敛到概率。 当 $\operatorname{var}(X_1)<\infty$ 时，Thm 4.2 为 Thm 4.1 的推论。类似于 $\frac1n\sum_{j=1}^n(X_j-\mu_j)\xrightarrow{P}0$、$\frac1n\sum_{j=1}^nX_j\xrightarrow{P}\mu$ 的结论，统称**弱大数律**（weak law of large numbers）。

## 8.2　强大数律

为证明类似 $\lim_{n\to\infty}\frac{S_n}{n}=P(\xi_1=1)=E\xi_1$ 的结论，我们还需要引入强大数律。

> **【Def 4.2（几乎处处收敛）】**
>
> 若 $\{\xi_n\}$ 为随机序列，$\xi$ 为随机变量，且
> 
> $$P\big(\lim_{n\to\infty}\xi_n=\xi\big)=1,$$
>
> 则称 $\xi_n$ **几乎处处收敛**（almost sure convergence）到 $\xi$，或**以概率 1 收敛**到 $\xi$，记作 $\xi_n\to\xi$ a.s.（$\xi_n\xrightarrow{\text{a.s.}}\xi$）。
>

若 $\xi,\xi_n$（$n=1,2,\dots$）均为概率空间 $(\Omega,\mathcal F,P)$ 上的随机变量，则 $\xi_n,\xi$ 均为定义在 $\Omega$ 上的实值函数（由随机变量定义）。定义

$$
\Omega_0=\{\omega\mid\lim_{n\to\infty}\xi_n(\omega)=\xi(\omega)\},\qquad\text{则}\quad \xi_n\to\xi\ \text{a.s.}\iff P(\Omega_0)=1 .
$$

> **【Thm 4.3（强大数律）】**
>
> 若 $\{X_j\}$ 独立同分布，$\mu=EX_1$，则 $\dfrac1n\sum_{j=1}^nX_j\to\mu$ a.s.

*证明.* （\*）仅对 $E(X_1-\mu)^4<\infty$ 的情况证明。

$$
\frac1n\sum_{j=1}^nX_j\to\mu\ \text{a.s.}\iff\frac1n\sum_{j=1}^n(X_j-\mu)\to0\ \text{a.s.},
$$

故仅对 $\mu=0$ 的情况证明即可。$S_n=X_1+\dots+X_n$ 表示部分和。对互不相同的 $i,j,k,l$，由独立性

$$
E(X_i^3X_j)=EX_i^3\,EX_j=0,\quad E(X_i^2X_jX_k)=EX_i^2\,EX_j\,EX_k=0,
$$

$$
E(X_iX_jX_kX_l)=EX_i\,EX_j\,EX_k\,EX_l=0 .
$$

于是（对 $ES_n^4$ 进行放缩，以便说明收敛性；括号内为 $(\sum_jX_j)^2$ 的展开）

$$
\begin{aligned} ES_n^4&=E\Big(\sum_{j=1}^nX_j^2+2\sum_{j< k}X_jX_k\Big)^2\\ &=E\Big(\sum_{j=1}^nX_j^2\Big)^2+4E\Big(\sum_{j< k}X_jX_k\Big)^2+\underbrace{4E\Big(\sum_{j=1}^nX_j^2\sum_{k< l}X_kX_l\Big)}_{=0}\\ &=E\Big(\sum_{j=1}^n\sum_{k=1}^nX_j^2X_k^2\Big)+4E\Big(\sum_{j< k}X_j^2X_k^2\Big)\\ &=E\Big(\sum_{j=1}^nX_j^4\Big)+2E\Big(\sum_{j< k}X_j^2X_k^2\Big)+4E\Big(\sum_{j< k}X_j^2X_k^2\Big)\\ &=nEX_1^4+3n(n-1)(EX_1^2)^2\ \le\ n^2C_0,\qquad C_0\ \text{为正常数}. \end{aligned}
$$

交叉项由独立性可得均为 0；$EX_j^2X_k^2=EX_j^2\,EX_k^2$（独立同分布）；$\sum_{j< k}$ 共有 $\frac{n(n-1)}2$ 项。 于是对于 $\varepsilon_n=n^{-1/8}$（取适当的放缩速度），由 Markov 不等式

$$
\sum_{n=1}^\infty P\Big(\Big|\frac1nS_n\Big|\ge\varepsilon_n\Big)=\sum_{n=1}^\infty P(|S_n|\ge n\varepsilon_n) \le\sum_{n=1}^\infty\frac{1}{n^4\varepsilon_n^4}ES_n^4 \le\sum_{n=1}^\infty\frac{n^2C_0}{n^{4-\frac12}}=C_0\sum_{n=1}^\infty\frac{1}{n^{3/2}}<\infty
$$

（级数收敛）。再利用 Borel–Cantelli 引理，

$$
\sum_{n=1}^\infty I\Big[\Big|\frac1nS_n\Big|\ge\varepsilon_n\Big]<\infty\quad\text{a.s.}
$$

**Review：Borel–Cantelli 引理** (1) 若 $\sum_{j=1}^\infty P(A_j)<\infty$，则 $\sum_{j=1}^\infty I[A_j]<\infty$ a.s.（这里用的是这一条）； (2) 若 $\{A_n\}$ 为独立事件列且 $\sum_{j=1}^\infty P(A_j)=\infty$，则 $\sum_{j=1}^\infty I[A_j]=\infty$ a.s.

也就是说，对几乎每个确定的 $\omega\in\Omega$，只要 $n$ 充分大，有 $I\big[|\frac1nS_n|\ge\varepsilon_n\big]\to0$，即

$$
\Big|\frac1nS_n\Big|=\Big|\frac1n\sum_{j=1}^nX_j(\omega)\Big|\le\varepsilon_n .
$$

此处 $\varepsilon_n=n^{-1/8}$，则 $\forall\varepsilon$，取 $n\ge1/\varepsilon^8$ 即可有 $|\frac1nS_n|\le\varepsilon$。 所以 $\mu=0$ 时 $\frac1n\sum_{j=1}^nX_j\to0$ a.s.，从而 $\forall\mu$，$\frac1n\sum_{j=1}^nX_j\to\mu$ a.s. $\square$

> **【Thm 4.4（Kolmogorov）】**
>
> 若 $\{X_n\}$ 相互独立，有相同数学期望 $\mu=EX_j$，且
> 
> $$\sum_{j=1}^\infty\frac{\operatorname{var}(X_j)}{j^2}<\infty,$$
>
> 则 $\dfrac1n\sum_{j=1}^nX_j\to\mu$ a.s.
>

不用独立同分布，只需 $\sum_{j=1}^\infty\operatorname{var}(X_j)/j^2<\infty$。 略去 Thm 4.4 的证明。类似于 $\frac1n\sum_{j=1}^nX_j\to\mu$ a.s. 的结果统称为**强大数律**（strong law of large numbers）。 从强大数律结论可知，概率的频率定义是合理的。

**例 1** 4.1　 多次独立重复试验过程中，小概率事件必然发生。实际上，设 $p$ 为任意小正数，事件 $A_1,A_2,\dots$ 相互独立，$P(A_j)=p$。 $I[A_i]$ 表示 $A_i$ 的示性函数，则 $I[A_i]$（$i=1,2,\dots$）独立同分布，由强大数律可得

$$
\frac1n\sum_{i=1}^nI[A_i]\to p\quad\text{a.s.}\ (n\to\infty).
$$

强大数律 $\frac1n\sum_{j=1}^nX_j\to\mu$ a.s.，$E\,I[A_i]=P(A_i)=p$，令 $I[A_i]$ 为随机变量即可。 于是

$$
\sum_{i=1}^\infty I[A_i]=\lim_{n\to\infty}n\cdot\Big(\frac1n\sum_{i=1}^nI[A_i]\Big)=\lim_{n\to\infty}n\cdot\lim_{n\to\infty}\frac1n\sum_{i=1}^nI[A_i]=\lim_{n\to\infty}np=\infty,
$$

说明有无穷个 $A_i$ 发生的概率为 1。

**例 2** 4.2　 （计算机计算 $n$ 重积分的原理）在许多应用问题中需计算 $n$ 重积分

$$
\int_Dg(\boldsymbol x)\,d\boldsymbol x,
$$

$D$ 为有界区域，$g(\boldsymbol x)$ 为绝对可积函数。利用计算机产生随机数的方法可计算上述积分。

取 $\mathbb R^n$ 的子长方体 $A$ 包含 $D$。用计算机产生在 $A$ 上均匀分布、且相互独立的随机变量序列的观测值 $\{\boldsymbol\xi_n\}$。定义

$$
I_D(\boldsymbol\xi_j)=\begin{cases}1,&\boldsymbol\xi_j\in D,\\ 0,&\boldsymbol\xi_j\in\overline D,\end{cases}
$$

则 $\{g(\boldsymbol\xi_j)I_D(\boldsymbol\xi_j)\}$ 为独立同分布的随机序列。由 Thm 4.3，

$$
\begin{aligned} \lim_{n\to\infty}\frac1n\sum_{j=1}^ng(\boldsymbol\xi_j)I_D(\boldsymbol\xi_j)&=E\big[g(\boldsymbol\xi_1)I_D(\boldsymbol\xi_1)\big] =\int_{\mathbb R^n}g(\boldsymbol\xi_1)I_D(\boldsymbol\xi_1)\,f(\boldsymbol\xi_1)\,d\boldsymbol\xi_1\\ &=\int_Dg(\boldsymbol x)\frac{1}{m(A)}\,d\boldsymbol x=\frac{1}{m(A)}\int_Dg(\boldsymbol x)\,d\boldsymbol x . \end{aligned}
$$

$g(\boldsymbol\xi_1)I_D(\boldsymbol\xi_1)$ 是随机向量的函数，取其数学期望；$g\,I_D$ 把积分区域限制到 $D$，联合密度 $f=1/m(A)$。 于是

$$
m(A)\lim_{n\to\infty}\frac1n\sum_{j=1}^ng(\boldsymbol\xi_j)I_D(\boldsymbol\xi_j)=\int_Dg(\boldsymbol x)\,d\boldsymbol x .
$$

故取点足够多、$n$ 足够大时，

$$
\frac{m(A)}{n}\sum_{j=1}^ng(\boldsymbol\xi_j)I_D(\boldsymbol\xi_j)\approx\int_Dg(\boldsymbol x)\,d\boldsymbol x .
$$

**例 3** 4.3　 若 $g(\boldsymbol x)$ 为 $\mathbb R^n$ 上绝对可积函数，用随机数同样可以对积分 $\int_{\mathbb R^n}g(\boldsymbol x)\,d\boldsymbol x$ 进行近似计算。

先产生独立同分布的随机向量序列的观测值 $\{\boldsymbol\xi_j\}$。最简单方法为取 $\boldsymbol\xi_j$ 的分量独立同分布，都服从**柯西分布**（Cauchy distribution）。 Cauchy 分布：$U=X/Y$（$V=X^2+Y^2$），$X,Y$ 独立且服从标准正态分布，则 $U$ 有密度 $\dfrac{1}{\pi(1+u^2)}$。 $f(\boldsymbol x)$ 表示 $\boldsymbol\xi_j$ 的联合密度，则

$$
\frac{g(\boldsymbol\xi_j)}{f(\boldsymbol\xi_j)},\qquad j=1,2,\dots
$$

为独立同分布的随机序列。由 Thm 4.3，

$$
\lim_{n\to\infty}\frac1n\sum_{j=1}^n\frac{g(\boldsymbol\xi_j)}{f(\boldsymbol\xi_j)}=E\Big(\frac{g(\boldsymbol\xi_j)}{f(\boldsymbol\xi_j)}\Big)=\int_{\mathbb R^n}\frac{g(\boldsymbol x)}{f(\boldsymbol x)}f(\boldsymbol x)\,d\boldsymbol x=\int_{\mathbb R^n}g(\boldsymbol x)\,d\boldsymbol x\quad\text{a.s.}
$$

对较大的 $n$，

$$
\frac1n\sum_{j=1}^n\frac{g(\boldsymbol\xi_j)}{f(\boldsymbol\xi_j)}\approx\int_{\mathbb R^n}g(\boldsymbol x)\,d\boldsymbol x .
$$

事实上用任何取遍 $\mathbb R^n$ 的密度 $f(\boldsymbol x)$ 均可。

**例 4** 4.4　 设 $\{X_j\}$ 为概率空间 $(\Omega,\mathcal F,P)$ 上独立同分布的随机序列，用 $x_j$ 表示 $X_j$ 的观测值 （即对某个确定的 $\omega\in\Omega$，有 $x_j=X_j(\omega)$），则以概率 1，观测数列 $\{x_j\}$ 可以决定 $X_j$ 的分布函数 $F(x)$。

*证明.* $\forall x\in(-\infty,\infty)$，定义（即 $I[\{X_j\le x\}]$）

$$
g(X_j)=\begin{cases}1,&X_j\le x,\\ 0,&X_j>x,\end{cases}\qquad j=1,2,\dots
$$

则 $\{g(X_j)\}$ 为独立同分布的随机序列（由 $\{X_j\}$ 独立同分布可得）。由强大数律得

$$
\lim_{n\to\infty}\frac1n\sum_{j=1}^ng(X_j)=Eg(X_j)=P(X_j\le x)=F(x)\quad\text{a.s.},
$$

所以以概率 1 有 $\displaystyle\lim_{n\to\infty}\frac1n\sum_{j=1}^ng(x_j)=F(x)$。 $\square$

强大数律结论要比弱大数律强：强 $\Rightarrow$ 弱。

> **【Thm 4.5】**
>
> 若 $\xi_n\to\xi$ a.s.，则 $\xi_n\xrightarrow{P}\xi$。

回顾：$\xi_n\xrightarrow{P}\xi\iff\lim_{n\to\infty}P(|\xi_n-\xi|\ge\varepsilon)=0$。

*证明.* $\forall\varepsilon>0$，事件 $\bigcap_{n=1}^\infty\bigcup_{k=n}^\infty\{|\xi_k-\xi|\ge\varepsilon\}$（上极限）表示有无穷多个 $\{|\xi_k-\xi|\ge\varepsilon\}$ 发生。则

$$
\xi_n\to\xi\ \text{a.s.}\ \Rightarrow\ P\Big(\bigcap_{n=1}^\infty\bigcup_{k=n}^\infty\{|\xi_k-\xi|\ge\varepsilon\}\Big)=0
$$

（a.s. 收敛 $\Rightarrow$ 无穷个 $\{|\xi_k-\xi|<\varepsilon\}$ 发生，只有有限个 $\{|\xi_k-\xi|\ge\varepsilon\}$ 发生 $\Rightarrow$ 上式概率为 0）。 $\bigcap_{n=1}^\infty\bigcup_{k=n}^\infty\{|\xi_k-\xi|\ge\varepsilon\}$ 为上极限。由 $\{|\xi_n-\xi|\ge\varepsilon\}\subset\bigcup_{k=n}^\infty\{|\xi_k-\xi|\ge\varepsilon\}$ 及概率的连续性，

$$
\lim_{n\to\infty}P(|\xi_n-\xi|\ge\varepsilon)\le\lim_{n\to\infty}P\Big(\bigcup_{k=n}^\infty\{|\xi_k-\xi|\ge\varepsilon\}\Big)=P\Big(\bigcap_{n=1}^\infty\bigcup_{k=n}^\infty\{|\xi_k-\xi|\ge\varepsilon\}\Big)=0 .
$$

故 $\xi_n\to\xi$ a.s. $\Rightarrow$ $\xi_n\xrightarrow{P}\xi$。 $\square$

**练习 5.4.**

1.  $X$ 为随机变量，$a$ 为常数，证明 $E(X^4)<\infty\iff E(X-a)^4<\infty$。

2.  $\{X_k\}$ 独立同分布，有共同数学期望 $\mu$。证明 $S_n=\sum_{k=1}^nX_k$ 依概率增长速度为 $n$，即 $\forall\varepsilon>0$，

$$
\lim_{n\to\infty}P\big(n(\mu-\varepsilon)\le S_n\le n(\mu+\varepsilon)\big)=1 .
$$

*证明.*

$$
\iff\lim_{n\to\infty}P\Big(\Big|\frac1nS_n-\mu\Big|\le\varepsilon\Big)=1
$$

$$
\iff\lim_{n\to\infty}P\Big(\Big|\frac1nS_n-\mu\Big|\ge\varepsilon\Big)=0\iff\frac1nS_n\xrightarrow{P}\mu\quad\text{（弱大数律）},
$$

由独立同分布 easy to prove。

## 9　中心极限定理

强大数律与弱大数律分别讨论了随机序列部分和的依概率收敛和几乎处处收敛。 **中心极限定理**（central limit theorem） 是讨论对充分大的 $n$，随机变量的部分和 $X_1+\dots+X_n$ 的概率分布问题。

## 9.1　随机变量和的分布

**例 1** 5.1　 若 $\{X_j\}$ 独立同分布，都服从两点分布 $B(1,p)$，则部分和 $S_n=\sum_{j=1}^nX_j\sim B(n,p)$。 $B(n,p)$ 概率分布越来越接近正态密度。

**例 2** 5.2　 若 $\{X_j\}$ 独立同分布，都服从泊松分布 $P(\lambda)$，则 $S_n\sim P(n\lambda)$。 随着 $n$ 的增加，概率分布的折线图越来越接近正态密度。

**例 3** 5.3　 若 $\{X_j\}$ 独立同分布，都服从几何分布 $G(p)$，则 $S_n$ 服从**帕斯卡分布**（Pascal distribution）

$$
P(S_n=k)=C_{k-1}^{n-1}p^nq^{k-n}.
$$

随着 $n$ 的增加，概率分布的折线图越来越接近正态密度。

**例 4** 5.4　 $X\sim\mathcal E(\lambda)$，特征函数

$$
\phi(t)=Ee^{itX}=\int_0^\infty e^{itx}\lambda e^{-\lambda x}\,dx=\Big(1-\frac{it}{\lambda}\Big)^{-1}.
$$

若 $X_j\sim\mathcal E(\lambda)$，$\{X_j\}$ 独立同分布，则 $S_n$ 有特征函数

$$
\phi_n(t)=[\phi(t)]^n=\Big(1-\frac{it}{\lambda}\Big)^{-n}.
$$

发现 $\Gamma(n,\lambda)$ 分布的特征函数为

$$
\begin{aligned} \phi_\Gamma(t)&=\int_0^\infty e^{itx}\frac{\lambda^n}{\Gamma(n)}x^{n-1}e^{-\lambda x}\,dx =\frac{\lambda^n}{(\lambda-it)^n\Gamma(n)}\int_0^\infty[(\lambda-it)x]^{n-1}e^{-(\lambda-it)x}\,d(\lambda-it)x\\ &=\Big(\frac{\lambda}{\lambda-it}\Big)^n=\Big(1-\frac{it}{\lambda}\Big)^{-n}, \end{aligned}
$$

故 $S_n$ 服从 $\Gamma(n,\lambda)$ 分布。随着 $n$ 的增加，概率分布的折线图越来越接近正态密度。

**例 5** 5.5　 若 $X_1,X_2,X_3$ 相互独立且在 $(0,1)$ 均匀分布，则 $S_3=X_1+X_2+X_3$ 有概率密度

$$
f(x)=\begin{cases}x^2/2,&x\in[0,1),\\ -x^2+3x-\frac32,&x\in[1,2),\\ (3-x)^2/2,&x\in[2,3].\end{cases}
$$

概率密度与法向量为 $\boldsymbol n$ 的平面与立方体截面面积大小成正比。

![图 1](/posts/probability-theory-note/fig_1.png)

利用 $ES_3=\frac32$，$\operatorname{var}(X_1)=\frac1{12}$，$\operatorname{var}(S_3)=3\operatorname{var}(X_1)=\frac14$，可将其标准化为随机变量

$$
\xi=\frac{S_3-ES_3}{\sqrt{\operatorname{var}(S_3)}}=\frac{S_3-3/2}{\sqrt{1/4}}=2S_3-3 .
$$

$\xi$ 有密度函数

$$
g(\xi)=\Big|\frac{\partial s_3}{\partial\xi}\Big|f(s_3(\xi))=\frac12f\Big(\frac{\xi+3}2\Big),\qquad\text{即}\quad g(x)=\frac12f\Big(\frac{x+3}2\Big),
$$

则 $g(x)$ 与标准正态分布 $\varphi(x)$ 基本一致。

计算机模拟试验中，常利用 12 个独立同分布且在 $(0,1)$ 上均匀分布的随机变量 $X_1,\dots,X_{12}$ 的和的标准化

$$
\xi=\frac{\sum_{j=1}^{12}X_j-6}{\sqrt{12/12}}=\sum_{j=1}^{12}X_j-6
$$

作为标准正态分布的随机变量，此时与 $\varphi(x)$ 分布几乎无区别。 比较 §3.4 eg. 4.6 中用公式 $X_1=\sqrt{-2\ln U_1}\cos(2\pi U_2)$，$Y_1=\sqrt{-2\ln U_1}\sin(2\pi U_2)$ 产生标准正态随机数。 此方法在需要大量正态随机数的场合可以节省计算机的运行时间。

上面例子都显示：独立同分布随机变量和的分布近似于正态分布，这便是下面的中心极限定理。

## 9.2　中心极限定理

> **【Thm 5.1（中心极限定理）】**
>
> 若随机序列 $\{X_j\}$ 独立同分布，有共同的数学期望 $\mu$ 和方差 $\sigma^2$，部分和由 $S_n=\sum_{j=1}^nX_j$ 定义，则 $S_n$ 的标准化
> 
> $$\xi_n=\frac{S_n-n\mu}{\sqrt{n\sigma^2}}$$
>
> **依分布收敛**到标准正态分布，即
> 
> $$\forall x\in\mathbb R,\qquad\lim_{n\to\infty}P(\xi_n\le x)=\Phi(x),$$
>
> $\Phi(x)$ 为标准正态分布的分布函数。
>

*证明.* 用特征函数来证明。由 Thm 2.3，只需证 $\phi_n(t)$ 处处收敛到 $\phi(t)$ 即可。

先设 $\mu=0$，$\sigma^2=1$。

$$
\phi(t)=Ee^{itX_1},\qquad \phi'(0)=iEX_1=0,\qquad \phi''(0)=i^2EX_1^2=-1 .
$$

对 $\phi(t)$ 在 $t=0$ 用 Taylor 展开得

$$
\phi(t)=\phi(0)+\phi'(0)t+\frac12\phi''(0)t^2+o(t^2)=1-\frac{t^2}2+o(t^2).
$$

则 $\xi_n=(X_1+\dots+X_n)/\sqrt n$，

$$
\begin{aligned} \phi_n(t)&=E\exp\Big(i\frac{t}{\sqrt n}(X_1+\dots+X_n)\Big)=\Big[E\exp\Big(i\frac{t}{\sqrt n}X_1\Big)\Big]^n=\Big[\phi\Big(\frac{t}{\sqrt n}\Big)\Big]^n\\ &=\Big[1-\frac{t^2}{2n}+o\Big(\frac{t^2}{n}\Big)\Big]^n, \end{aligned}
$$

$$
\lim_{n\to\infty}\Big(1-\frac{t^2}{2n}+o\Big(\frac{t^2}{n}\Big)\Big)^n=\lim_{n\to\infty}\Big(1-\frac{t^2}{2}\Big(1+2\frac{o(t^2/n)}{t^2/n}\Big)\frac1n\Big)^n=e^{-\frac{t^2}2}.
$$

故 $n\to\infty$ 时 $\phi_n(t)\to e^{-t^2/2}$。

对一般的 $\mu$，将 $X_j$ 先标准化为 $Y_j=\dfrac{X_j-\mu}{\sigma}$ 即可：

$$
\xi_n=\frac{1}{\sqrt n}\sum_{j=1}^n\frac{X_j-\mu}{\sigma}=\frac{1}{\sqrt n}\sum_{j=1}^n\frac{Y_j-0}{1}=\frac{1}{\sqrt n}\sum_{j=1}^nY_j .
$$

故定理成立。 $\square$

> **【Cor 5.2】**
>
> 在 Thm 5.1 条件下，对充分大的 $n$，部分和 $S_n=X_1+\dots+X_n$ 的概率分布可用正态分布 $N(n\mu,n\sigma^2)$ 近似。

这便解释了 eg. 5.1–5.5 的现象。

**例 6** 5.6　 $I_r>0.5\,\text{mr/h}$ 时 radiation 对人体造成伤害。一台彩电工作时 $EI_r=0.036\,\text{mr/h}$，$\operatorname{var}(I_r)=0.0081\,(\text{mr/h})^2$。 现有 16 台彩电工作，求其辐射对人造成伤害的概率。

*解.* $S_n=X_1+\dots+X_{16}$，$X_i$ 为第 $i$ 台彩电辐射量。则 $\xi_n=\dfrac{S_n-n\mu}{\sqrt{n\sigma^2}}$ 近似服从 $N(0,1)$，

$$
P(S_n>0.5)=P\Big(\xi_n>\frac{0.5-16\times0.036}{\sqrt{16\times0.0081}}\Big)=P(\xi_n>-0.211)\approx\Phi(0.211)=0.58=58\%.
$$

> **【Cor 5.3】**
>
> $S_n\sim B(n,p)$，$p=1-q\in(0,1)$，则
> 
> $$\frac{S_n-np}{\sqrt{npq}}\xrightarrow{d}N(0,1)\quad\text{（依分布收敛）}.$$
>

$p$ 越接近 $\frac12$，$S_n$ 分布接近正态分布速度越快。

**例 7** 5.7　 设 $X\sim N(0,1)$，$S_n\sim B(n,p)$，$p=1-q\in(0,1)$。$n$ 充分大时，$Y=\dfrac{S_n-np}{\sqrt{npq}}$ 的分布和 $X$ 分布近似相等。 对于非负整数 $a,b$，$S_n$ 只取非负整数，

$$
\begin{aligned} P(a\le S_n\le b)&=P(a-0.5\le S_n\le b+0.5) =P\Big(\frac{a-0.5-np}{\sqrt{npq}}\le\frac{S_n-np}{\sqrt{npq}}\le\frac{b+0.5-np}{\sqrt{npq}}\Big)\\ &\approx P\Big(\frac{a-0.5-np}{\sqrt{npq}}\le X\le\frac{b+0.5-np}{\sqrt{npq}}\Big) =\Phi\Big(\frac{b+0.5-np}{\sqrt{npq}}\Big)-\Phi\Big(\frac{a-0.5-np}{\sqrt{npq}}\Big). \end{aligned}
$$

于是对非负整数 $a,b$，$S_n\sim B(n,p)$，$n$ 较大时有近似公式

> **【二项分布的正态近似】**
> 
> $$P(a\le S_n\le b)\approx\Phi\Big(\frac{b+0.5-np}{\sqrt{npq}}\Big)-\Phi\Big(\frac{a-0.5-np}{\sqrt{npq}}\Big).$$
>

$p$ 接近 0 或 1 时，近似公式精度较低，故当 $\min\{np,nq\}\ge5$ 时近似公式较好。

$\pm0.5$ 的原因：$P(a\le S_n\le b)=P(a-1< S_n< b+1)$，故取 $\pm0.5$ 近似。$n$ 不是足够大时， $P(a\le S_n\le b)\approx\Phi\big(\frac{b+0.5-np}{\sqrt{npq}}\big)-\Phi\big(\frac{a-0.5-np}{\sqrt{npq}}\big)$ 的近似更好。

**例 8** 5.8　 新药品有效率 80%。对 100 患者试验，若至少 75 人有效，则批准生产。求被批准概率。

*解.* $X_i=\begin{cases}1,&\text{第 }i\text{ 人有效},\\ 0,&\text{第 }i\text{ 人无效},\end{cases}$ $S_n=\sum_{i=1}^{100}X_i\sim B(100,0.8)$。

$$
P(S_n\ge75)=P(S_n>74.5)\approx P\Big(\frac{S_n-np}{\sqrt{npq}}>\frac{74.5-np}{\sqrt{npq}}\Big)=P\Big(\xi_n>-\frac{11}8\Big)=\Phi\Big(\frac{11}8\Big)=0.92,
$$

故获批率为 92%。

Thm 5.1 要求 $\{X_j\}$ 独立同分布。对于独立但不同分布的随机序列，我们有**林德伯格–费勒定理**（Lindeberg–Feller theorem）。 若 $\{X_j\}$ 为独立序列，

$$
F_j(x)=P(X_j\le x),\qquad \mu_j=EX_j,\qquad \sigma_j^2=\operatorname{var}(X_j),
$$

定义

$$
B_n^2=\operatorname{var}(X_1+\dots+X_n)=\sum_{j=1}^n\sigma_j^2 .
$$

> **【Thm 5.4（Lindeberg–Feller）】**
>
> 若 $\{X_j\}$ 为独立序列，方差列 $\{\sigma_j^2\}$ 满足
> 
> $$\lim_{n\to\infty}B_n=\infty,\qquad \lim_{n\to\infty}\sigma_n^2/B_n^2\to0,$$
>
> 则中心极限定理
> 
> $$\lim_{n\to\infty}P\Big(\frac1{B_n}\sum_{j=1}^n(X_j-\mu_j)\le x\Big)=\Phi(x)$$
>
> 成立的充分必要条件为 **Lindeberg 条件**成立，即
> 
> $$\forall\varepsilon>0,\qquad\lim_{n\to\infty}\frac1{B_n^2}\sum_{j=1}^nE\big((X_j-\mu_j)^2I[|X_j-\mu_j|\ge\varepsilon B_n]\big)=0 .$$
>

条件 $\lim_{n\to\infty}B_n=\infty$，$\lim_{n\to\infty}\sigma_n^2/B_n^2\to0$ 为一个很弱的条件，仅要求 $X_n$ 的方差不要趋于 0 太快，也不要趋于无穷太快。 写成

$$
\operatorname{var}(X_1+\dots+X_n)\to\infty,\qquad\frac{\operatorname{var}(X_n)}{\operatorname{var}(X_1+\dots+X_n)}\to0
$$

便可看出：要求 $\{X_j\}$ 中随机变量们都不要在整个序列中起太大作用。

在条件

$$
\forall\varepsilon>0,\qquad\lim_{n\to\infty}\frac1{B_n^2}\sum_{j=1}^nE\big((X_j-\mu_j)^2I[|X_j-\mu_j|\ge\varepsilon B_n]\big)=0
$$

下，有

$$
\frac1{B_n}\max_{1\le j\le n}\{|X_j-\mu_j|\}\xrightarrow{P}0 .
$$

类似地有解释：各随机变量在整个序列中不要起太大作用。

*证明.* $\forall\varepsilon>0$，Lindeberg 条件 $\Rightarrow\lim_{n\to\infty}\frac1{B_n^2}\sum_{j=1}^nE\big((X_j-\mu_j)^2I[|X_j-\mu_j|\ge\varepsilon B_n]\big)=0$，得

$$
\begin{aligned} P\Big(\frac1{B_n}\max_{1\le j\le n}\{|X_j-\mu_j|\}\ge\varepsilon\Big) &=P\Big(\max_{1\le j\le n}\{|X_j-\mu_j|\}\ge\varepsilon B_n\Big) =P\Big(\bigcup_{j=1}^n\{|X_j-\mu_j|\ge\varepsilon B_n\}\Big)\\ &\le\sum_{j=1}^nP(|X_j-\mu_j|\ge\varepsilon B_n)=\sum_{j=1}^nE\,I[|X_j-\mu_j|\ge\varepsilon B_n]\\ &\le\sum_{j=1}^nE\Big(\frac{(X_j-\mu_j)^2}{\varepsilon^2B_n^2}I[|X_j-\mu_j|\ge\varepsilon B_n]\Big)\\ &\le\frac1{\varepsilon^2B_n^2}\sum_{j=1}^nE\big((X_j-\mu_j)^2I[|X_j-\mu_j|\ge\varepsilon B_n]\big)\to0\quad(n\to\infty). \end{aligned}
$$

若有 $|X_j-\mu_j|\ge\varepsilon B_n$，则 $\big(\frac{|X_j-\mu_j|}{\varepsilon B_n}\big)^2=\frac{(X_j-\mu_j)^2}{\varepsilon^2B_n^2}\ge1$， 故 $\frac{(X_j-\mu_j)^2}{\varepsilon^2B_n^2}I[|X_j-\mu_j|\ge\varepsilon B_n]\ge I[|X_j-\mu_j|\ge\varepsilon B_n]$。 故 $\forall\varepsilon>0$，$\lim_{n\to\infty}P\big(\frac1{B_n}\max_{1\le j\le n}\{|X_j-\mu_j|\}\ge\varepsilon\big)=0$，则 $\frac1{B_n}\max_{1\le j\le n}\{|X_j-\mu_j|\}\xrightarrow{P}0$。 $\square$

作为 Thm 5.4 的应用，再介绍两个有用的推论。

> **【Cor 5.5】**
>
> 设 $\{X_j\}$ 为独立序列。若存在常数列 $\{C_n\}$ 使 $\forall n\ge1$，$\max_{1\le j\le n}|X_j-\mu_j|\le C_n$ a.s.，且 $\lim_{n\to\infty}\frac{C_n}{B_n}=0$，则
> 
> $$\lim_{n\to\infty}P\Big(\frac1{B_n}\sum_{j=1}^n(X_j-\mu_j)\le x\Big)=\Phi(x).$$
>

*证明.* 只需证 Lindeberg 条件成立即可。Lindeberg 条件：$\forall\varepsilon>0$，

$$
\lim_{n\to\infty}\frac1{B_n^2}\sum_{j=1}^nE\big((X_j-\mu_j)^2I[|X_j-\mu_j|\ge\varepsilon B_n]\big)=0 .
$$

$\forall\varepsilon>0$，$n$ 充分大时 $C_n<\varepsilon B_n$（由 $\lim_{n\to\infty}\frac{C_n}{B_n}=0$ 得）， 于是对 $1\le j\le n$ 有 $I[|X_j-\mu_j|\ge\varepsilon B_n]=0$ a.s.，因此 $\lim_{n\to\infty}\frac1{B_n^2}\sum_{j=1}^nE\big((X_j-\mu_j)^2I[|X_j-\mu_j|\ge\varepsilon B_n]\big)=0$，Lindeberg 条件成立。

$\square$

> **【Cor 5.6】**
>
> 设 $\{X_j\}$ 为独立序列。若存在常数 $\delta>0$ 使
> 
> $$\lim_{n\to\infty}\frac{1}{B_n^{2+\delta}}\sum_{j=1}^nE|X_j-\mu_j|^{2+\delta}=0,$$
>
> 则 $\displaystyle\lim_{n\to\infty}P\Big(\frac1{B_n}\sum_{j=1}^n(X_j-\mu_j)\le x\Big)=\Phi(x)$。
>

*证明.* 只需验证 Lindeberg 条件。$\forall\varepsilon>0$，

$$
\begin{aligned} &\lim_{n\to\infty}\frac1{B_n^2}\sum_{j=1}^nE\big((X_j-\mu_j)^2I[|X_j-\mu_j|\ge\varepsilon B_n]\big)\\ &\le\lim_{n\to\infty}\frac1{B_n^2}\sum_{j=1}^nE\Big(\frac{(X_j-\mu_j)^2|X_j-\mu_j|^\delta}{\varepsilon^\delta B_n^\delta}I[|X_j-\mu_j|\ge\varepsilon B_n]\Big)\\ &\le\lim_{n\to\infty}\frac{1}{\varepsilon^\delta B_n^{2+\delta}}\sum_{j=1}^nE|X_j-\mu_j|^{2+\delta}\\ &=\frac1{\varepsilon^\delta}\lim_{n\to\infty}\frac{1}{B_n^{2+\delta}}\sum_{j=1}^nE|X_j-\mu_j|^{2+\delta}=0 . \end{aligned}
$$

Proven! $\square$

**练习 5.5.**

1.  举例说明存在同分布的随机变量序列，使 $\operatorname{var}(X_1)=\sigma^2<\infty$ 但中心极限定理不成立。 不独立：$X_1=X_2=\dots=X_n$。

2.  若 $\sqrt n\,\xi_n\xrightarrow{d}N(0,1)$，证明 $\xi_n\xrightarrow{P}0$。

*证明.* 证 $\lim_{n\to\infty}P(|\xi_n|\ge\varepsilon)=0$，$\forall\varepsilon>0$，即 $\xi_n\xrightarrow{P}0$。 由 $\sqrt n\,\xi_n\xrightarrow{d}N(0,1)$，

$$
\begin{aligned} &\lim_{n\to\infty}P(\sqrt n\,\xi_n\le x)=\Phi(x),\qquad \lim_{n\to\infty}P\Big(\xi_n\le\frac{x}{\sqrt n}\Big)=\Phi(x),\\ &\lim_{n\to\infty}P\Big(|\xi_n|\le\frac{x}{\sqrt n}\Big)=\Phi(x)-\Phi(-x),\qquad \lim_{n\to\infty}P\Big(|\xi_n|\ge\frac{x}{\sqrt n}\Big)=1+\Phi(-x)-\Phi(x). \end{aligned}
$$

$\forall\varepsilon>0$，$|\xi_n|\ge\varepsilon\iff|\xi_n|\ge\frac{x_\varepsilon}{\sqrt n}$，$x_\varepsilon=\sqrt n\,\varepsilon$，

$$
\lim_{n\to\infty}P(|\xi_n|\ge\varepsilon)=\lim_{n\to\infty}\big[1+\Phi(-\sqrt n\,\varepsilon)-\Phi(\sqrt n\,\varepsilon)\big]=1+0-1=0 .
$$

Proven!

3.  $X\sim B(n,p)$，对 $k\ge1$，用分部积分公式证明

$$
P(X\ge k)=\sum_{j=k}^nC_n^jp^j(1-p)^{n-j}=kC_n^k\int_0^pt^{k-1}(1-t)^{n-k}\,dt .
$$

*证明.*

$$
\begin{aligned} \text{RHS}&=C_n^k\int_0^p(1-t)^{n-k}\,d(t^k)=C_n^k\,t^k(1-t)^{n-k}\Big|_0^p+C_n^k\int_0^p(n-k)(1-t)^{n-k-1}t^k\,dt\\ &=C_n^kp^k(1-p)^{n-k}+\frac{n!}{k!(n-k)!}\cdot\frac{n-k}{k+1}\int_0^p(1-t)^{n-k-1}(k+1)t^k\,dt\\ &=C_n^kp^k(1-p)^{n-k}+C_n^{k+1}\int_0^p(1-t)^{n-(k+1)}\,d(t^{k+1})=\cdots \end{aligned}
$$

Proven!

4.  若 $X\sim B(n,p_1)$，$Y\sim B(n,p_2)$，$p_1< p_2$，则 $\forall k\ge1$，$P(X\ge k)< P(Y\ge k)$：

$$
P(X\ge k)=kC_n^k\int_0^{p_1}t^{k-1}(1-t)^{n-k}\,dt,\qquad P(Y\ge k)=kC_n^k\int_0^{p_2}t^{k-1}(1-t)^{n-k}\,dt,
$$

$0< p_1< p_2<1\Rightarrow P(Y\ge k)>P(X\ge k)$。

## 10　随机变量的收敛性（\*）

$\xi_n,\xi$ 有分布函数 $F_n(x)=P(\xi_n\le x)$ 和 $F(x)=P(\xi\le x)$。现将随机变量的三种收敛性回忆如下：

1.  若对 $F$ 的每个连续点 $x$ 有 $F_n(x)\to F(x)$，则 $\xi_n$ 依分布收敛到 $\xi$，$\xi_n\xrightarrow{d}\xi$；

2.  若 $\forall\varepsilon>0$，$\lim_{n\to\infty}P(|\xi_n-\xi|\ge\varepsilon)=0$，则 $\xi_n$ 依概率收敛到 $\xi$，$\xi_n\xrightarrow{P}\xi$；

3.  若 $P(\lim_{n\to\infty}\xi_n=\xi)=1$，则 $\xi_n$ 几乎处处收敛到 $\xi$，$\xi_n\to\xi$ a.s.

> **【Thm 6.1】**
>
> 三种收敛中 (3) $\Rightarrow$ (2) $\Rightarrow$ (1)。

*证明.* (3) $\Rightarrow$ (2) 即 Thm 4.5（强大数律 $\Rightarrow$ 弱大数律）。$P(\lim_{n\to\infty}\xi_n=\xi)=1\Rightarrow$：$\forall\varepsilon>0$， $\bigcap_{n=1}^\infty\bigcup_{k=n}^\infty\{|\xi_k-\xi|\ge\varepsilon\}$ 表示有无穷个 $\{|\xi_k-\xi|\ge\varepsilon\}$ 发生。 因为 $\xi_n\to\xi$ a.s.，所以无穷个 $\{|\xi_k-\xi|<\varepsilon\}$ 发生，则 $P\big(\bigcap_{n=1}^\infty\bigcup_{k=n}^\infty\{|\xi_k-\xi|\ge\varepsilon\}\big)=0$。又 $P(|\xi_n-\xi|\ge\varepsilon)\le P\big(\bigcup_{k=n}^\infty\{|\xi_k-\xi|\ge\varepsilon\}\big)$，

$$
\lim_{n\to\infty}P(|\xi_n-\xi|\ge\varepsilon)\le\lim_{n\to\infty}P\Big(\bigcup_{k=n}^\infty\{|\xi_k-\xi|\ge\varepsilon\}\Big)=P\Big(\bigcap_{n=1}^\infty\bigcup_{k=n}^\infty\{|\xi_k-\xi|\ge\varepsilon\}\Big)=0
$$

（$\bigcup_{k=n}^\infty$ 单调减）。Proven!

下证 (2) $\Rightarrow$ (1)。对 $F$ 的连续点 $x$，取 $\delta>0$，$x_0\overset{\text{def}}{=}x-\delta$，$x_1\overset{\text{def}}{=}x+\delta$。（估计正负两个方向的绝对值上限）

$$
\begin{aligned} F_n(x)-F(x)&=P(\xi_n\le x)-F(x)=P(\xi_n\le x,\ \xi>x_1)+P(\xi_n\le x,\ \xi\le x_1)-F(x)\\ &\le P(|\xi_n-\xi|>\delta)+F(x_1)-F(x),\\[2pt] F(x)-F_n(x)&=[1-P(\xi>x)]-[1-P(\xi_n>x)]=P(\xi_n>x)-P(\xi>x)\\ &=P(\xi_n>x,\ \xi\le x_0)+P(\xi_n>x,\ \xi>x_0)-P(\xi>x)\\ &\le P(|\xi_n-\xi|>\delta)+P(\xi>x_0)-P(\xi>x)=P(|\xi_n-\xi|>\delta)+F(x)-F(x_0). \end{aligned}
$$

$\delta$ 要求使 $F$ 在 $x\pm\delta$ 连续；由于 $F$ 在 $x$ 连续，故 $\delta$ 存在。 得（取正负两个绝对值上限之和）

$$
{}|F_n(x)-F(x)|\le2P(|\xi_n-\xi|>\delta)+F(x_1)-F(x_0).
$$

$n\to\infty$ 时 $\lim_{n\to\infty}P(|\xi_n-\xi|>\delta)=0$， $\varlimsup_{n\to\infty}|F_n(x)-F(x)|\le F(x_1)-F(x_0)$；$\delta\to0$ 时 $F(x_1)-F(x_0)\to0$，于是 $\varlimsup_{n\to\infty}|F_n(x)-F(x)|=0$。 $\square$

**例 1** 6.1　 举例说明 $\xi_n\xrightarrow{d}\xi$ 时，不必有 $\xi_n\xrightarrow{P}\xi$。

设 $\{\xi_n\}$ 独立同分布，都服从 $N(0,1)$ 分布，则 $\xi_n$ 有相同的分布函数 $\Phi(x)$，于是 $\xi_n\xrightarrow{d}\xi_1$。 由于 $\xi_n-\xi_1\sim N(0,2)$，则 $\dfrac{\xi_n-\xi_1}{\sqrt2}\sim N(0,1)$，$\forall n\ge1$，

$$
P(|\xi_n-\xi_1|>\sqrt2)\ge P(|\xi_n-\xi_1|/\sqrt2>1)>0,
$$

所以 $\xi_n\xrightarrow{P}\xi_1$ 不成立。

**例 2** 6.2　 举例说明 $\xi_n\xrightarrow{P}\xi$ 成立时，不必有 $\xi_n\to\xi$ a.s.

*解.* $X\sim U(0,1)$，$\mathcal F$ 为 $\Omega=[0,1]$ 中的 Borel 可测集全体，对事件 $A\in\mathcal F$，定义 $P(A)=P(X\in A)$，则 $(\Omega,\mathcal F,P)$ 为概率空间。定义

$$
A_{kj}=\Big[\frac{j-1}k,\frac jk\Big],\quad1\le j\le k;
$$

$$
B_1=A_{11},\ \ B_2=A_{21},\ B_3=A_{22},\ \ B_4=A_{31},\ B_5=A_{32},\ B_6=A_{33},\ \dots
$$

再定义 $(\Omega,\mathcal F,P)$ 上的随机变量

$$
\xi_n(\omega)=\begin{cases}1,&\omega\in B_n,\\ 0,&\omega\in\Omega-B_n,\end{cases}\qquad n=1,2,\dots
$$

$\forall\varepsilon\in(0,1)$，$P(\xi_n>\varepsilon)=P(\omega\in B_n)=P(X\in B_n)$。$n\to\infty$ 时 $k\to\infty$，$m(B_n)\to0$，$P(\xi_n>\varepsilon)=P(X\in B_n)\to0$。 即 $\xi_n\xrightarrow{P}0$，但易看到 $\forall\omega\in\Omega$，$\xi_n(\omega)\to0$ 不成立，即 $P(\lim_{n\to\infty}\xi_n=0)$ $B_n$ 规定的是一段会动的区间：

![图 2](/posts/probability-theory-note/fig_2.png)

关于随机变量的收敛性还有如下定义：

1.  若 $E|\xi_n-\xi|\to0$，则 $\xi_n$ 在 $L^1$ 下收敛到 $\xi$；

2.  若 $E(\xi_n-\xi)^2\to0$，则 $\xi_n$ 均方收敛到 $\xi$。

> **【Thm 6.2】**
>
> 在上面的几种叙述下，(5) $\Rightarrow$ (4) $\Rightarrow$ (2)。

*证明.* (5) $\Rightarrow$ (4)：内积不等式

$$
E|\xi_n-\xi|\le\big(E(\xi_n-\xi)^2\cdot E(1)\big)^{1/2}\to0 .
$$

(4) $\Rightarrow$ (2)：Markov 不等式，$\forall\varepsilon>0$，

$$
P(|\xi_n-\xi|\ge\varepsilon)\le\frac1\varepsilon E|\xi_n-\xi|\to0 .
$$

$\square$

**例 3** 6.3　 举例说明 $\xi_n\to\xi$ a.s. 成立时，不必有 $E|\xi_n-\xi|\to0$。

*解.* 取 eg. 6.2 的 $X$、$(\Omega,\mathcal F,P)$，定义 $(\Omega,\mathcal F,P)$ 上的随机变量序列

$$
\xi_n(\omega)=\begin{cases}n,&\omega\in(0,1/n),\\ 0,&\omega\in\Omega-(0,1/n),\end{cases}\qquad n=1,2,\dots
$$

则 $\forall\omega\in\Omega$，$\xi_n(\omega)\to\xi\equiv0$ 成立，所以 $\xi_n\to\xi$ a.s. 成立。但 $E|\xi_n-\xi|=E\xi_n=1\not\to0$。

**例 4** 6.4　 举例说明 $E|\xi_n-\xi|\to0$ 成立时，不必有 $E(\xi_n-\xi)^2\to0$。

*解.* 上题 eg. 6.3 中令

$$
\xi_n(\omega)=\begin{cases}\sqrt n,&\omega\in(0,1/n),\\ 0,&\omega\in\Omega-(0,1/n)\end{cases}
$$

即可：$E|\xi_n-\xi|=E\xi_n=\frac{1}{\sqrt n}\to0$，但 $E(\xi_n-\xi)^2=1\not\to0$。

**练习 5.6.** 若 $\xi_n\xrightarrow{d}c$，$c$ 为常数，证明 $\xi_n\xrightarrow{P}c$。

*证明.* $\xi_n\xrightarrow{d}c$，则

$$
F_\xi(x)=\begin{cases}0,&x< c,\\ 1,&x\ge c,\end{cases}\qquad \lim_{n\to\infty}F_{\xi_n}(x)=\begin{cases}0,&x< c,\\ 1,&x>c.\end{cases}
$$

$\xi_n\xrightarrow{P}c\iff\forall\varepsilon>0$，$\lim_{n\to\infty}P(|\xi_n-c|\ge\varepsilon)=0$。

$\forall\varepsilon>0$，$\forall\delta>0$，$\exists N_1$ 使 $\forall n\ge N_1$，$|F_{\xi_n}(x)|\le\delta$（$x< c$），$P(\xi_n\le c-\frac\varepsilon2)\le\frac\delta2$； $\exists N_2$ 使 $\forall n\ge N_2$，$P(\xi_n< c+\frac\varepsilon2)\ge1-\frac\delta2$。于是 $\exists N$ 使 $\forall n\ge N$，

$$
P\Big(|\xi_n-c|\le\frac\varepsilon2\Big)\ge1-\delta,\qquad P(|\xi_n-c|\ge\varepsilon)<\delta,
$$

即 $\lim_{n\to\infty}P(|\xi_n-c|\ge\varepsilon)=0$。

## 第六章　随机过程简介

本章的随机变量都定义在相同的概率空间 $(\Omega,\mathcal F,P)$ 上，不再赘述。

## 11　泊松过程

## 11.1　计数过程

用 $N(t)$ 表示时间段 $[0,t]$ 内某类事件发生的个数，则 $N(t)$ 为随机变量。由于 $N(t)$ 记录了从 0 到 $t$ 内发生事件的个数， 故称 $\{N(t);t\ge0\}$ 为**计数过程**（counting process），将 $\{N(t);t\ge0\}$ 简记成 $\{N(t)\}$。

计数过程满足如下的条件：

1.  对 $t\ge0$，$N(t)$ 为取非负整数值的随机变量；

2.  对 $t>s\ge0$，$N(t)\ge N(s)$；

3.  对 $t>s\ge0$，$N(t)-N(s)$ 为 $(s,t]$ 时间段中事件发生的个数；

4.  对每个确定的 $\omega\in\Omega$，$N(t,\omega)$ 作为 $t$ 在 $[0,+\infty)$ 的函数，是单调不减右连续的。

对确定的 $\omega\in\Omega$，通常称 $\{N(t,\omega)\}$（关于 $t$ 的函数，对确定的 $\omega$）为计数过程 $\{N(t)\}$（随机变量）的一次实现或一条轨道，为随时间推移、对所发生事件的一条记录曲线。 此曲线为单调不减的右连续阶梯函数。

如：$N(t)$ 表示 $[0,t]$ 进入某大学的汽车数；$[0,t]$ 收到短信数；$[0,t]$ 收到商品质量投诉数。

**① 独立增量过程.** 若在互不相交的时间段内发生事件个数相互独立，则称相应的计数过程 $\{N(t)\}$ 具有**独立增量性**（independent increments）。 具有独立增量性等价于：对于任何正整数 $n$ 和 $0< t_1<\dots< t_n$，随机变量

$$
N(0),\ N(t_1)-N(0),\ \dots,\ N(t_n)-N(t_{n-1})
$$

相互独立。具有独立增量性的计数过程被称为**独立增量过程**。

**② 平稳增量过程.** 若在长度相等时间段内，事件发生个数的概率分布是相同的，则相应的计数过程具有**平稳增量性**（stationary increments）： $\forall s>0$，$t_2>t_1\ge0$，随机变量 $N(t_2)-N(t_1)$ 和 $N(s+t_2)-N(s+t_1)$ 同分布。 具有平稳增量性的计数过程被称为**平稳增量过程**。

**例 1** 1.1　 $N(t)$ 表示放射性物质钋在 $[0,t]$ 内放射出的 $\alpha$ 粒子数，则 $\{N(t)\}$ 为计数过程，且 $\{N(t)\}$ 具有独立增量性和平稳增量性，从而是独立增量过程 & 平稳增量过程。

## 11.2　泊松过程

> **【Def 1.1（泊松过程）】**
>
> 称满足下面条件的计数过程 $\{N(t)\}$ 为强度 $\lambda$ 的**泊松过程**（Poisson process）：
>
> 1.  $N(0)=0$；
>
> 2.  $\{N(t)\}$ 为独立增量过程；
>
> 3.  $\forall t>0,\ s\ge0$，$N(t+s)-N(s)$ 服从参数为 $\lambda t$ 的泊松分布，即
> 
> $$P\big(N(t+s)-N(s)=k\big)=\frac{(\lambda t)^k}{k!}e^{-\lambda t},\qquad k=0,1,\dots$$
> 
> 其中正常数 $\lambda$ 称为泊松过程 $\{N(t)\}$ 的强度。

条件 (3) 说明泊松过程为平稳增量过程：$(s,s+t]$ 内发生事件个数服从泊松分布。

由 $P(N(t+s)-N(s)=k)=\frac{(\lambda t)^k}{k!}e^{-\lambda t}$（$k=0,1,\dots$）知道：以概率 1，在有限时间段 $[0,t]$ 内 Poisson process 只能发生有限个事件。

$$
EN(t)=E\big(N(t)-N(0)\big)=\lambda t,\qquad \operatorname{var}(N(t))=\lambda t,\qquad\text{故}\ \ \lambda=\frac{EN(t)}{t},
$$

$\lambda$ 为单位时间内事件发生的平均数。

Def 1.1 有使用简单的优点，但用于判断一个过程是否为 Poisson process 时，用等价定义 Def 1.2 更有效。

> **【Def 1.2（泊松过程的等价定义）】**
>
> 称满足下面条件的计数过程 $\{N(t)\}$ 为强度 $\lambda$ 的泊松过程： (1) $N(0)=0$；(2) $\{N(t)\}$ 为独立增量过程；(3) $\forall t\ge0$，当正数 $h\to0$ 时，有
> 
> $$\begin{cases}P\big(N(t+h)-N(t)=1\big)=\lambda h+o(h),\\ P\big(N(t+h)-N(t)\ge2\big)=o(h).\end{cases}$$
>

可证明 Def 1.1 $\iff$ Def 1.2。

## 11.3　到达时刻的分布

若 $\{N(t)\}$ 为强度为 $\lambda$ 的泊松过程，定义 $S_0=0$，$S_n$ 表示第 $n$ 个事件发生的时刻，简称为**第 $n$ 个到达时刻**（$n$-th arrival time）。 我们有

$$
\begin{cases}\{N(t)\ge n\}=\{S_n\le t\},\\ \{N(t)=n\}=\{S_n\le t< S_{n+1}\},\end{cases}
$$

称此为 Poisson process 和到达时刻的最基本关系。

下面计算 $S_n$ 的概率密度。利用上述关系，我们有 $S_n$ 的分布函数

$$
F_n(t)=P(S_n\le t)=P(N(t)\ge n)=1-P(N(t)< n)=1-\sum_{k=0}^{n-1}P(N(t)=k)=1-\sum_{k=0}^{n-1}\frac{(\lambda t)^k}{k!}e^{-\lambda t}.
$$

$F_n(t)$ 连续，除去在 $t=0$ 处可连续求导：

$$
\begin{aligned} f_n(t)=\frac{dF_n(t)}{dt}&=-\Big(\sum_{k=0}^{n-1}\frac{(\lambda t)^k}{k!}(-\lambda)e^{-\lambda t}+\sum_{k=1}^{n-1}\frac{(\lambda t)^{k-1}}{(k-1)!}\lambda e^{-\lambda t}\Big) =\lambda e^{-\lambda t}\Big(\sum_{k=0}^{n-1}\frac{(\lambda t)^k}{k!}-\sum_{k=0}^{n-2}\frac{(\lambda t)^k}{k!}\Big)\\ &=\lambda\frac{(\lambda t)^{n-1}}{(n-1)!}e^{-\lambda t}=\frac{\lambda^nt^{n-1}e^{-\lambda t}}{\Gamma(n)},\qquad t\ge0, \end{aligned}
$$

说明 $S_n\sim\Gamma(n,\lambda)$。

## 11.4　等待时间的分布

$S_n$ 为 Poisson process 第 $n$ 个到达时刻，引入 $X_n=S_n-S_{n-1}$。$X_n$ 是第 $n-1$ 个事件发生后，等待第 $n$ 个事件发生的等待时间，我们称 $X_n$ 为**第 $n$ 个等待时间**（$n$-th waiting time）。

> **【Thm 1.1】**
>
> Poisson process $\{N(t)\}$ 的等待时间 $X_1,X_2,\dots$ 相互独立，每个 $X_j$ 都服从参数为 $\lambda$ 的指数分布 $\mathcal E(\lambda)$。

$EX_i=\frac1\lambda$ 为平均等待时间，$\lambda t=EN(t)$ 为 $[0,t]$ 内平均发生事件数。因而 $(EX_i)(EN(t))=t$ 成立，即有

$$
[0,t]\ \text{内平均发生的事件数}=\frac{\text{时间}\ t}{\text{平均等待时间}} .
$$

## 12　马尔可夫链

设 $\{X_n\}=\{X_n\mid n=0,1,\dots\}$ 为随机序列，如果每个 $X_n$ 都在 $S$ 中取值，就称 $S$ 为 $\{X_n\}$ 的**状态空间**（state space），称 $S$ 的元素为状态。 当 $S$ 中只有有限或可列个状态时，可将 $S$ 中的状态进行编号，得到由整数构成的号码集合 $I$。为表达方便，以后更用状态的编号表示该状态（一种同构），则 $I$ 成为 $\{X_n\}$ 的状态空间。 下面总设 $\{X_n\}$ 的状态空间是 $I$，并且用 $i,j,k,i_0,i_1$ 等表示 $I$ 中的状态。

## 12.1　马氏链及其转移概率矩阵

> **【Def 2.1（马尔可夫链）】**
>
> 若 $\forall$ 正整数 $n$，有
> 
> $$\begin{aligned}P(X_{n+1}=j\mid X_n=i,X_{n-1}=i_{n-1},\dots,X_0=i_0)&=P(X_{n+1}=j\mid X_n=i)\\&=P(X_1=j\mid X_0=i),\end{aligned}$$
>
> 则称 $\{X_n\}$ 为时间齐次的马尔可夫链（time-homogeneous Markov chain），或简称为时齐马氏链，或马氏链。 此时称
> 
> $$p_{ij}=P(X_1=j\mid X_0=i),\qquad i,j\in I$$
>
> 为马氏链 $\{X_n\}$ 的**转移概率**，称矩阵 $\boldsymbol P=(p_{ij})=(p_{ij})_{i,j\in I}$ 为 $\{X_n\}$ 的**转移概率矩阵**（transition probability matrix），简称转移矩阵。
>

类似一阶状态下的独立，并非完全与过去独立。 易知，转移矩阵 $\boldsymbol P$ 的各行之和为 1。

对马氏链的直观理解为：已知现在 $B=\{X_n=i\}$，将来 $A=\{X_{n+1}=j\}$ 与过去 $C=\{X_{n-1}=i_{n-1},X_{n-2}=i_{n-2},\dots,X_0=i_0\}$ 独立。人们习惯于称这种性质为马氏性（Markov property）。

> **【Thm 2.1】**
>
> 事件 $A,B,C$，当 $P(AB)>0$ 时，条件 $P(C\mid BA)=P(C\mid B)$ 与条件 $P(AC\mid B)=P(A\mid B)P(C\mid B)$ 等价。

*证明.* “$\Rightarrow$”：$P(C\mid BA)=P(C\mid B)\Rightarrow$

$$
P(AC\mid B)=\frac{P(CBA)}{P(B)}=\frac{P(C\mid BA)P(BA)}{P(B)}=P(C\mid B)\frac{P(BA)}{P(B)}=P(C\mid B)P(A\mid B).
$$

“$\Leftarrow$”：

$$
P(C\mid AB)=\frac{P(ABC)/P(B)}{P(AB)/P(B)}=\frac{P(AC\mid B)}{P(A\mid B)}=\frac{P(A\mid B)P(C\mid B)}{P(A\mid B)}=P(C\mid B).
$$

$\square$

Thm 2.1 说明：$P(C\mid BA)=P(C\mid B)$ 的充分必要条件为 $P(AC\mid B)=P(A\mid B)P(C\mid B)$，即在已知 $B$ 发生时，$A$ 与 $C$ 独立， 即在 $P_B(\cdot)=P(\cdot\mid B)$ 下 $A,C$ 独立。于是马氏链 $\{X_n\}$ 具有马氏性：$\forall n\ge1$，已知现在 $B=\{X_n=i\}$， 将来 $A=\{X_{n+1}=j\}$ 与过去 $C=\{X_{n-1}=i_{n-1},\dots,X_0=i_0\}$ 独立。

**例 1** 2.1　（简单随机游走）一质点在直线上的整数点上作简单随机游走：质点达到某状态后，下次向右移动一步的概率为 $p$，向左一步概率为 $q=1-p$。 $X_0$ 表示质点初始状态，$X_n$ 表示质点在时刻 $n$ 的状态，则 $\{X_n\}$ 为马氏链，且

$$
\begin{cases}p_{i,i-1}=P(X_{n+1}=i-1\mid X_n=i)=q&\text{（向左一步）},\\ p_{i,i+1}=P(X_{n+1}=i+1\mid X_n=i)=p&\text{（向右一步）}.\end{cases}
$$

**例 2** 2.2　（两端是吸收壁的简单随机游走）质点在状态 $\{1,2,\dots,n-1\}$ 按 eg. 2.1 规律游走，一旦质点到达状态 $n$ 或 0，将永远停在 $n$ 或 0。 用 $X_0$ 表示质点的初始状态，$X_n$ 表示质点在时刻 $n$ 的状态，$\{X_n\}$ 为马氏链：

$$
p_{ij}=\begin{cases}q,&\text{when }1\le i\le n-1,\ j=i-1,\\ p,&\text{when }1\le i\le n-1,\ j=i+1,\\ 1,&\text{when }(i,j)=(0,0)\text{ 或 }(n,n),\\ 0,&\text{else},\end{cases} \qquad \boldsymbol P=\begin{pmatrix} 1&0&0&0&\cdots&0&0&0\\ q&0&p&0&\cdots&0&0&0\\ 0&q&0&p&\cdots&0&0&0\\ \vdots&&\ddots&\ddots&\ddots&&&\vdots\\ 0&0&0&\cdots&q&0&p&0\\ 0&0&0&\cdots&0&q&0&p\\ 0&0&0&\cdots&0&0&0&1 \end{pmatrix}
$$

为概率转移矩阵（行 $i=0,\dots,n$，列 $j=0,\dots,n$）。

任何一个具有转移矩阵 $\boldsymbol P$ 的马氏链 $\{X_n\}$ 都可以用质点在状态 $I$ 中的随机运动给出解释：质点到达状态 $i$ 后，下一步移动到状态 $j$ 的概率为 $p_{ij}$，它与到达 $i$ 之前的运动状态无关。

**回忆**： ① 若 $P(AB)>0$，则 $P_A(C\mid B)=P(C\mid BA)$； ② 若 $P(A)>0$，$B_j$ 为完备事件组，则有全概率公式 $P(C\mid A)=\sum_{j=1}^\infty P(C\mid B_jA)P(B_j\mid A)$。

下面将马氏性进行扩充。

> **【Thm 2.2】**
>
> 若 $I$ 为马氏链 $\{X_n\}$ 的状态空间，$A,A_j\subset I$，则
>
> 1.  $P(X_{n+k}=j\mid X_n=i)=P(X_k=j\mid X_0=i)$；
>
> 2.  $P(X_{n+k}=j\mid X_n=i,X_{n-1}\in A_{n-1},\dots,X_0\in A_0)=P(X_k=j\mid X_0=i)$；
>
> 3.  $P(X_{n+k}\in A\mid X_n=i,X_{n-1}\in A_{n-1},\dots,X_0\in A_0)=P(X_k\in A\mid X_0=i)$。

Thm 2.2 (3) 说明：已知 $X_n=i$ 的条件下，将来 $\{X_{n+k}\in A\}$ 与过去 $C=\{X_{n-1}\in A_{n-1},\dots,X_0\in A_0\}$ 独立。

**Note.** 若 $\forall$ 正整数 $n$，只有 $P(X_{n+1}=j\mid X_n=i,X_{n-1}=i_{n-1},\dots,X_0=i_0)=P(X_{n+1}=j\mid X_n=i)$， 则称 $\{X_n\}$ 为**非齐次马尔可夫链**（inhomogeneous Markov chain）。

## 12.2　柯尔莫哥洛夫–切普曼（Chapman）方程

由 Thm 2.2 (1)，转移概率 $P(X_{n+k}=j\mid X_n=i)$ 与 $n$ 无关，则定义

$$
p_{ij}^{(k)}=P(X_{n+k}=j\mid X_n=i)=P(X_k=j\mid X_0=i),\qquad i,j\in I,
$$

称 $p_{ij}^{(k)}$ 为 $\{X_n\}$ 的 **$k$ 步转移概率**（$k$-step transition probability），$\boldsymbol P^{(k)}=(p_{ij}^{(k)})$ 为 $\{X_n\}$ 的 $k$ 步转移概率矩阵，简称 $k$ 步转移矩阵。 $\boldsymbol P^{(1)}=\boldsymbol P$，$\boldsymbol P^{(0)}=I$。

> **【Thm 2.3（K–C 方程）】**
>
> $\forall m,n\ge0$，有
> 
> $$p_{ij}^{(n+m)}=\sum_{k\in I}p_{ik}^{(m)}p_{kj}^{(n)},\qquad \boldsymbol P^{(n+m)}=\boldsymbol P^{n+m}.$$
>

*证明.*

$$
\begin{aligned} p_{ij}^{(n+m)}&=P(X_{n+m}=j\mid X_0=i)=\sum_{k\in I}P(X_{n+m}=j\mid X_m=k,X_0=i)\,P(X_m=k\mid X_0=i)\\&\qquad\text{（全概率公式）}\\ &=\sum_{k\in I}P(X_{n+m}=j\mid X_m=k)\,P(X_m=k\mid X_0=i)=\sum_{k\in I}p_{kj}^{(n)}p_{ik}^{(m)} . \end{aligned}
$$

写成矩阵形式即得 $\boldsymbol P^{(n+m)}=\boldsymbol P^{(n)}\boldsymbol P^{(m)}=\cdots=\boldsymbol P\boldsymbol P^{(n+m-1)}=\boldsymbol P^{n+m}$。 $\square$

为表述方便，下面设 $I=\{0,1,\dots\}$，$\{X_n\}$ 的一步转移矩阵为 $\boldsymbol P$，$X_0$ 有概率分布 $p_j=P(X_0=j)$，$j\in I$， 则称 $\boldsymbol\pi(0)=(p_0,p_1,\dots)$ 为 $\{X_n\}$ 的**初始分布**（initial distribution）。引入 $X_n$ 的概率分布 $p_j^{(n)}=P(X_n=j)$，$j\in I$，和 $\boldsymbol\pi(n)=(p_0^{(n)},p_1^{(n)},\dots)$。

> **【Thm 2.4】**
> 
> $$\boldsymbol\pi(n)=\boldsymbol\pi(n-1)\boldsymbol P=\boldsymbol\pi(0)\boldsymbol P^n .$$
>

*证明.*

$$
p_j^{(n)}=P(X_n=j)=\sum_{i\in I}P(X_n=j\mid X_{n-1}=i)\,P(X_{n-1}=i)=\sum_{i\in I}p_{ij}\,p_i^{(n-1)}=\sum_{i\in I}p_i^{(n-1)}p_{ij},
$$

即 $\boldsymbol\pi(n)=\boldsymbol\pi(n-1)\boldsymbol P$，故 $\boldsymbol\pi(n)=\boldsymbol\pi(n-1)\boldsymbol P=\boldsymbol\pi(n-2)\boldsymbol P^2=\cdots=\boldsymbol\pi(0)\boldsymbol P^n$。

$\square$

## 13　时间序列

指按时间次序排列的随机变量序列 $X_1,\dots,X_n,\dots$，称为**时间序列**（time series）。 许多时间序列经过函数变换后会表现出平稳性，有平稳性的时间序列被称为平稳序列。 为方便，我们以后用 $\mathbb Z$ 表示全体整数，用 $\mathbb N_+$ 表示全体正整数，用 $\mathbb N$ 表示 $\mathbb Z$ 或者 $\mathbb N_+$。

## 13.1　平稳序列及其自协方差函数

> **【Def 3.1（平稳序列）】**
>
> 若时间序列 $\{X_t\}=\{X_t\mid t\in\mathbb N\}$ 满足
>
> 1.  对任何 $t\in\mathbb N$，$EX_t^2<\infty$；
>
> 2.  对任何 $t\in\mathbb N$，$EX_t=\mu$；
>
> 3.  对任何 $t,s\in\mathbb N$，$E(X_t-\mu)(X_s-\mu)=\gamma_{t-s}$，
>
> 则 $\{X_t\}$ 为**平稳时间序列**（stationary time series），简称**平稳序列**；称实数列 $\{\gamma_t\}$ 为 $\{X_t\}$ 的**自协方差函数**（autocovariance function）。

从定义中看出，平稳序列中随机变量 $X_t$ 的均值 $EX_t$、方差 $\operatorname{var}(X_t)=E(X_t-\mu)^2$ 都是与 $t$ 无关的常数。 对任何 $s,t\in\mathbb N$ 和 $k\in\mathbb N$，$(X_t,X_s)$ 和平移 $k$ 步后的 $(X_{t+k},X_{s+k})$ 有相同的协方差（协方差仅与 $|s-t|$ 有关）：

$$
\operatorname{cov}(X_t,X_s)=\operatorname{cov}(X_{t+k},X_{s+k})=\gamma_{s-t}.
$$

协方差结构的平移不变性是平稳序列的特性。为此，又称平稳序列为**二阶矩平稳序列**。

平稳序列的统计特性在自协方差函数中得到充分的体现。时间序列分析的重要特点之一是利用自协方差函数研究平稳序列的统计性质，故有必要对 $\{\gamma_t\}$ 的性质进行探讨。

方差越小，随机变量越向其数学期望集中。平稳序列中每个随机变量都有相同的方差 $\gamma_0$ 和期望 $\mu$： $E(X_t-\mu)(X_t-\mu)=\gamma_{t-t}=\gamma_0$。当 $\gamma_0=0$ 时，每个观测样本都为常数 $\mu$，没有分析必要。以后总认为所述平稳序列的方差 $\gamma_0=\operatorname{var}(X_t)>0$。

$\gamma_t$ 满足以下性质：

1.  对称性：$\forall k\in\mathbb N$，$\gamma_k=\gamma_{-k}$；

2.  非负定性：$\forall n\in\mathbb N_+$，$n$ 阶自协方差矩阵

$$
\Gamma_n=(\gamma_{k-j})_{k,j=1}^n=\begin{pmatrix}\gamma_0&\gamma_1&\cdots&\gamma_{n-1}\\ \gamma_1&\gamma_0&\cdots&\gamma_{n-2}\\ \vdots&\vdots&&\vdots\\ \gamma_{n-1}&\gamma_{n-2}&\cdots&\gamma_0\end{pmatrix}
$$

为非负定矩阵；

3.  有界性：$|\gamma_k|\le|\gamma_0|$，$\forall k\in\mathbb N$。

任何满足上述性质 (1)(2)(3) 的实数列都被称为**非负定序列**（non-negative definite sequence）。 故所有平稳序列的自协方差函数都是非负定序列。可证明，每个非负定序列都可以是一个平稳序列的自协方差函数。

**例 1** 3.1　（调和平稳序列）若 $a,b$ 为常数，$U\sim U(-\pi,\pi)$，则 $X_t=b\cos(at+U)$，$t\in\mathbb N$，为平稳序列。Actually，

$$
\begin{aligned} \mu&=EX_t=\frac1{2\pi}\int_{-\pi}^{\pi}b\cos(at+u)\,du=0,\\ \gamma_{t-s}&=E(X_tX_s)=\frac1{2\pi}\int_{-\pi}^{\pi}b^2\cos(at+u)\cos(as+u)\,du\\ &=\frac1{2\pi}\int_{-\pi}^{\pi}b^2\cdot\frac12\big[\cos(a(t+s)+2u)+\cos(a(t-s))\big]\,du\\ &=\frac{b^2}2\cos(a(t-s)). \end{aligned}
$$

则此平稳序列的观测样本和自协方差函数 $\gamma_k=\frac{b^2}2\cos(ak)$ 都是以 $a$ 为角频率、以 $\frac{2\pi}a$ 为周期的函数。 此例说明平稳序列可以有很强的周期性。

## 13.2　白噪声

最简单的平稳序列为白噪声。

> **【Def 3.2（白噪声）】**
>
> 若 $\{\varepsilon_t\}$ 为一个平稳序列，且 $\forall s,t\in\mathbb N$，
> 
> $$E\varepsilon_t=\mu,\qquad \operatorname{cov}(\varepsilon_t,\varepsilon_s)=\begin{cases}\sigma^2,&t=s,\\ 0,&t\neq s,\end{cases}$$
>
> 则称 $\{\varepsilon_t\}$ 为一个**白噪声**（white noise），记为 $\mathrm{WN}(\mu,\sigma^2)$。
>

若 $\forall t\ge0$，$X_t$ 为随机变量，则称 $\{X_t\}=\{X_t\mid t\ge0\}$ 为**随机过程**（stochastic process）。

**例 2** 3.2　（布朗运动 & 正态白噪声）若随机过程 $\{X_t\}$ 满足 (1) $X_0=0$，且 $\forall t>s\ge0$，$X_t-X_s\sim N(0,t-s)$；(2) $\{X_t\}$ 具有独立增量性， 则称 $\{X_t\}$ 为一个**标准布朗运动**（standard Brownian motion）。 对标准布朗运动，令 $\varepsilon_n=X_{n+1}-X_n$（一步步长），$n=1,2,\dots$，则 $\{\varepsilon_n\}$ 为一个标准正态白噪声：

$$
E\varepsilon_n=0,\qquad \operatorname{cov}(\varepsilon_t,\varepsilon_s)=\begin{cases}1,&t=s,\\ 0,&t\neq s.\end{cases}
$$

## 13.3　线性平稳序列

若实数列 $\{a_j\}$ 满足 $\sum_{j=-\infty}^{+\infty}a_j^2<\infty$，则称 $\{a_j\}$ 平方可和。 对于平方可和的实数列 $\{a_j\}$，定义零均值白噪声 $\{\varepsilon_t\}$ 的无穷滑动和

$$
X_t=\sum_{j=-\infty}^{\infty}a_j\varepsilon_{t-j},\qquad t\in\mathbb N .
$$

> **【线性平稳序列】**
>
> 可证明 $\{X_t\}$ 为平稳序列，有自协方差函数
> 
> $$\gamma_k=\sigma^2\sum_{j=-\infty}^{\infty}a_ja_{j+k},\qquad k\in\mathbb N .$$
>

*证明.*

$$
\begin{aligned} \gamma_k&=\operatorname{cov}(X_s,X_{s+k})=E\Big(\sum_{j=-\infty}^{+\infty}a_j\varepsilon_{s-j}\Big)\Big(\sum_{i=-\infty}^{+\infty}a_i\varepsilon_{s+k-i}\Big) =E\sum_{i,j=-\infty}^{+\infty}a_ia_j\,\varepsilon_{s-j}\varepsilon_{s+k-i}\\ &=\sum_{i,j=-\infty}^{+\infty}a_ia_j\,E(\varepsilon_{s-j}\varepsilon_{s+k-i})=\sum_{s-j=s+k-i}a_ia_j\sigma^2 =\sigma^2\sum_{i-j=k}a_ia_j=\sigma^2\sum_{j=-\infty}^{+\infty}a_{j+k}a_j . \end{aligned}
$$

Proven! $\square$

线性平稳序列描述了相当广泛的一类平稳序列。若 $x_1,x_2,\dots,x_N$ 为平稳序列的观测样本，定义样本均值

$$
\bar x=\frac1N\sum_{j=1}^Nx_j .
$$

当 $N\to\infty$ 时，只要样本自协方差函数

$$
\hat\gamma_k=\frac1N\sum_{t=1}^{N-k}(x_{t+k}-\bar x)(x_t-\bar x),\qquad1\le k\le\sqrt N
$$

趋于零，则可用线性平稳序列描述这个时间序列。实际工作中遇到的大部分平稳时间序列的样本自协方差函数 $\hat\gamma_k$ 都有收敛于 0 的性质， 故线性平稳序列为时间序列的研究重点之一。

应用时间序列分析中最常用的为**单边运动平均**（one-sided moving average），也叫单边无穷滑动和（求和项仅有右半部分）：

$$
X_t=\sum_{j=0}^{\infty}a_j\varepsilon_{t-j},\qquad t\in\mathbb N,
$$

表明现在的观测 $X_t$ 由 $t$ 时刻及以前的白噪声造成，而不受时刻 $t$ 以后的白噪声影响（$a_{j<0}=0$）。

## 13.4　时间序列的线性滤波

在数字信号分析与处理中，时间序列 $\{X_t\}$ 被称为**信号过程**（signal process）。按通常定义，信号过程的频率为单位时间内该信号过程的振动次数。 一些通信工程问题中，常需设计一个线性滤波器滤掉信号中的高频噪声，称为**线性低通滤波器**（linear low-pass filter）。

绝对可和的实数列 $H=\{h_j\}$ 被称为一个**保时线性滤波器**（time-invariant linear filter）。信号 $\{X_t\}$ 通过滤波器 $H$ 后得到输出

$$
Y_t=\sum_{j=-\infty}^{\infty}h_jX_{t-j},\qquad t\in\mathbb N\quad\text{（无穷滑动和）}.
$$

若 $\{X_t\}$ 为平稳信号（平稳序列），有数学期望 $EX_t=\mu$ 和自协方差函数 $\{\gamma_k\}$，则可证明 $\{Y_t\}$ 为平稳信号：

$$
\mu_Y=EY_t=\sum_{j=-\infty}^{\infty}h_jEX_{t-j}=\mu\sum_{j=-\infty}^{\infty}h_j,
$$

及自协方差函数

$$
\gamma_Y(n)=\operatorname{cov}(Y_{n+1},Y_1)=\sum_{j,k=-\infty}^{+\infty}h_jh_k\,E\big[(X_{n+1-j}-\mu)(X_{1-k}-\mu)\big]=\sum_{j,k=-\infty}^{+\infty}h_jh_k\,\gamma_{n+k-j}.
$$

$M$ 为正整数，若取保时线性滤波器 $H$ 满足

$$
h_j=\begin{cases}\dfrac1{2M+1},&|j|\le M\ \ (\text{}j=-M,\dots,0,\dots,M\text{}),\\[4pt] 0,&|j|>M,\end{cases}
$$

则

$$
Y_t=\frac1{2M+1}(X_{t-M}+\dots+X_t+\dots+X_{t+M}),\qquad t\in\mathbb N .
$$

此时 $Y_t$ 为 $\{X_t\}$ 的逐步平均，可对平稳信号 $\{X_t\}$ 起平滑的作用，同时对抑制噪声，特别是抑制高频噪声有效。

**例 3** 3.3　（余弦波信号的滤波）若 $\{\varepsilon_t\}$ 为零均值平稳序列，$b$ 为非零常数，$\omega$ 为 $(0,\pi]$ 的常数，随机变量 $U$ 和 $\{\varepsilon_t\}$ 独立并且在 $[0,2\pi]$ 上均匀分布（$U\sim U(0,2\pi)$）。此时观测信号

$$
X_t=b\cos(\omega t+U)+\varepsilon_t,\qquad t\in\mathbb N
$$

为余弦波信号 $\{b\cos(\omega t+U)\}$ 和随机干扰噪声 $\{\varepsilon_t\}$ 的叠加。由 eg. 3.1 可知 $\{b\cos(\omega t+U)\}$ 为平稳信号序列，有方差 $\frac{b^2}2$（$\gamma_0=\frac{b^2}2$），用于反映信号的强弱； 噪声的强弱由 $\{\varepsilon_t\}$ 的方差 $\sigma^2=\operatorname{var}(\varepsilon_t)$ 反映。信噪比可由 $\dfrac{b^2}{2\sigma^2}$ 定义，$\dfrac{b^2}{2\sigma^2}$ 大，信号易被识别。

用上面的滤波器 $h_j$ 对信号 $X_t=b\cos(\omega t+U)+\varepsilon_t$（$t\in\mathbb N$）进行处理。处理后

$$
\begin{aligned} Y_t&=\frac1{2M+1}(X_{t-M}+\dots+X_{t+M})=\frac1{2M+1}\sum_{j=-M}^{M}\big[b\cos(\omega(t-j)+U)+\varepsilon_{t-j}\big]\\ &=\Big(\frac1{2M+1}\sum_{j=-M}^{M}b\cos(\omega t+U)\cos(\omega j)\Big)+\eta_t, \end{aligned}
$$

（$j$ 与 $-j$ 两项配对：$b[\cos(\omega(t-j)+U)+\cos(\omega(t+j)+U)]=2b\cos(\omega t+U)\cos\omega j=b\cos(\omega t+U)\cos(\omega j)+b\cos(\omega t+U)\cos(\omega(-j))$；$j=0$ 项 $b\cos(\omega t+U)=b\cos(\omega t+U)$。） 其中 $\eta_t=\dfrac1{2M+1}\sum_{j=-M}^{M}\varepsilon_{t-j}$ 为零均值平稳序列（因为 $\{\varepsilon_t\}$ 为零均值平稳序列）。

## 14　严平稳序列

时间序列分析中，称时间序列 $\{X_t:t\in\mathbb N\}$ 和 $\{Y_t:t\in\mathbb N\}$ 同分布，若 $\forall$ 正整数 $n$ 和 $t_1,\dots,t_n\in\mathbb N$， 随机向量 $(X(t_1),\dots,X(t_n))$ 与 $(Y(t_1),\dots,Y(t_n))$ 同分布（$X(t)=X_t$）。

> **【Def 4.1（严平稳序列）】**
>
> $\{X_t:t\in\mathbb N\}$ 为时间序列。若 $\forall$ 正整数 $n$ 与 $k\in\mathbb N$，$(X_1,\dots,X_n)$ 与 $(X_{1+k},\dots,X_{n+k})$ 同分布，则 $\{X_t:t\in\mathbb N\}$ 为**严平稳序列**（strictly stationary sequence）。

严平稳序列特征为其分布的平移不变性：$\forall$ 固定的 $k\ge1$，$\{X_t:t\in\mathbb N\}$ 与 $\{X_{t+k}:t\in\mathbb N\}$ 同分布。 于是 $\forall$ 多元函数 $\phi(x_1,\dots,x_m)$，$Y_t=\phi(X_{t+1},\dots,X_{t+m})$，$t\in\mathbb N$，也为严平稳序列。

严平稳序列 $\{X_t\}$ 方差 $\operatorname{var}(X_t)$ 有限，则 $\{X_t\}$ 一定为平稳序列。

平稳序列：弱平稳序列、宽平稳序列；严平稳序列。

## 参考文献

1.  何书元. *概率论*. 北京：北京大学出版社，2006.
