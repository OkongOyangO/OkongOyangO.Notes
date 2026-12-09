---
title: "😕確率論ノート｜数学的期待値、特性関数、中心極限定理、確率過程入門"
date: 2020-02-18T15:18:11+08:00
draft: false
math: true
tags: ["Probability Theory", "Mathematics", "Handwritten Notes"]
categories: ["Physics Notes"]
---

😐冬休みを利用して確率論の関連内容を予習（抜粋）したので、ここで共有する。dl の皆さんの交流とご指摘を歓迎する😐

<!--more-->

**手書き原稿（PDF）：**[probability_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/probability/probability_handwritten.pdf)

**LaTeX 組版版（PDF）：**[probability_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/probability/probability_latex.pdf)

> 原文は知乎（中国語）に掲載：<https://zhuanlan.zhihu.com/p/107610292>

---

## 1　数学的期待値の性質

Thm 2.1 より、$\exists\,E(X)\iff\exists\,E(|X|)$。

> **【Thm 2.2】**
>
> $E(|X_j|)<\infty$、$c_0,\dots,c_n\in\mathbb R$ ならば、
>
> 1.  線形結合 $Y=c_0+c_1X_1+\dots+c_nX_n$ の数学的期待値が存在し、$E(Y)=c_0+c_1E(X_1)+\dots+c_nE(X_n)$ である；
>
> 2.  $\{X_j\}$ が互いに独立ならば、$Z=X_1\cdots X_n$ の数学的期待値が存在し、$E(Z)=E(X_1)\cdots E(X_n)$ である；
>
> 3.  $X_1\le X_2$ a.s. ならば、$E(X_1)\le E(X_2)$ である。

*証明.* $\boldsymbol X$ が同時密度 $f(\boldsymbol x)$ をもつ場合のみ証明を与える。

\(1\)

$$
\begin{aligned} E(|Y|)&\le|c_0|+\sum_{j=1}^n|c_j|\int_{\mathbb R^n}|x_j|f(\boldsymbol x)\,d\boldsymbol x =|c_0|+\sum_{j=1}^n|c_j|\,E(|X_j|)<\infty,\\ E(Y)&=c_0+\sum_{j=1}^nc_j\int_{\mathbb R^n}x_jf(\boldsymbol x)\,d\boldsymbol x=c_0+\sum_{j=1}^nc_jE(X_j). \end{aligned}
$$

以上が (1) である。

\(2\) 独立 $\Rightarrow$

$$
E(|Z|)=\int_{\mathbb R^n}|x_1\cdots x_n|f(\boldsymbol x)\,d\boldsymbol x =\int_{-\infty}^{+\infty}|x_1|f(x_1)\,dx_1\cdots\int_{-\infty}^{+\infty}|x_n|f(x_n)\,dx_n=\prod_jE(|X_j|),
$$

同様に $E(Z)=\prod_{j=1}^nE(X_j)$。

\(3\) $Y=X_2-X_1$ が確率密度をもつ場合のみ証明を与える：

$$
E(X_2)-E(X_1)=E(Y)\ge0,\qquad g(y)\begin{cases}\ge0,&y\ge0,\\ =0,&y<0.\end{cases}
$$

$\square$

Note：簡単のため、$E$ の括弧は省略する。

**例 1** 2.6（超幾何分布 $H(n,M,N)$）　 $N$ 個の製品のうち $M$ 個が正品であるとき、$n$ 個を無作為に取り出すと、期待される正品の個数はいくつか？

$$
X_i=\begin{cases}1,&\text{第 }i\text{ 次取得正品},\\ 0,&\text{第 }i\text{ 次取得次品}.\end{cases}
$$

復元・非復元によらず、常に $EX_i=M/N$ である。したがって

$$
EY=EX_1+\dots+EX_n=\frac{nM}{N},\qquad P(Y=k)=\frac{C_M^kC_{N-M}^{n-k}}{C_N^n}.
$$

**例 2** 2.7　 $n$ 枚の異なる便箋を、宛名を書いた $n$ 通の封筒に無作為に入れるとき、平均して何通が正しい組み合わせになるか？

$$
X_i=\begin{cases}1,&\text{第 }i\text{ 通が正しく対応},\\ 0,&\text{第 }i\text{ 通が誤って対応},\end{cases}\qquad EX_i=\frac1n,
$$

したがって $EY=EX_1+\dots+EX_n=\dfrac nn=1$。

**例 3** 2.8（コレクター問題）　 箱の中に切手が一組、全部で $N$ 枚入っている。<u>復元抽出</u>で引いていき、異なる切手を $k$ 枚集めるのに必要な抽出回数の期待値を求める。

*解.* $S_k$：異なる切手を $k$ 枚集めるのに要する抽出回数、$S_0=0$。このとき $X_k=S_k-S_{k-1}$ は $k$ 枚目（次の一枚）が出るまでの待ち抽出回数であり、

$$
EX_k=\frac1p=\frac{1}{\frac{N-k+1}{N}}=\frac{N}{N-k+1},
$$

したがって

$$
ES_k=\sum_{j=1}^kEX_j=\sum_{j=1}^k\frac{N}{N-j+1}=N\Big(\sum_{j=1}^N\frac1j-\sum_{j=1}^{N-k}\frac1j\Big).
$$

$\ln(N+1)\le\sum_{j=1}^N\frac1j\le\ln N+1$ より、

$$
\sum_{j=1}^k\frac{N}{N-j+1}\approx N\ln\frac{N+1}{N-k+1}.
$$

よって

- $k=[\frac N2]$、$N\to\infty$ のとき、$ES_{[N/2]}\approx N\ln2=0.693N$；

- $k=N$、$N\to\infty$ のとき、$ES_N\approx N\ln(N+1)$。

**例 4** 2.9（Jordan 公式の証明）

$$
P\Big(\bigcup_{i=1}^nA_i\Big)=\sum_{k=1}^n(-1)^{k-1}p_k,\qquad p_k=\sum_{1\le j_1<\dots< j_k\le n}P(A_{j_1}\cdots A_{j_k}).
$$

*証明.* $I[A]$ を $A$ の**指示関数**（indicator function）とすると、$I[A]=1-I[\bar A]$、$I[A]I[B]=I[AB]$ である。したがって

$$
\begin{aligned} I\Big[\bigcup_{j=1}^nA_j\Big]&=1-I\Big[\overline{\bigcup_{j=1}^nA_j}\Big]=1-I\Big[\bigcap_{j=1}^n\bar A_j\Big] =1-I[\bar A_1]I[\bar A_2]\cdots I[\bar A_n]\\ &=1-(1-I[A_1])(1-I[A_2])\cdots(1-I[A_n])\\ &=(-1)^0\big(I[A_1]+\dots+I[A_n]\big)\\ &\quad+(-1)^1\big(I[A_1A_2]+I[A_1A_3]+\dots+I[A_1A_n]+I[A_2A_3]+\dots+I[A_{n-1}A_n]\big)\\ &\quad+(-1)^2\big(I[A_1A_2A_3]+\dots+I[A_{n-2}A_{n-1}A_n]\big)\\ &\quad+\cdots+(-1)^{n-1}\big(I[A_1A_2\cdots A_n]\big). \end{aligned}
$$

公式 $EI[A]=P(A)$ より、

$$
EI\Big[\bigcup_{j=1}^nA_j\Big]=P\Big(\bigcup_{j=1}^nA_j\Big)=\sum_{k=1}^n(-1)^{k-1}p_k.
$$

$\square$

**例 5** 2.10　 $E|X|=0$ ならば、$P(X=0)=1$。

*証明.* $I[n|X|>1]\le n|X|$ であるから、

$$
P(n|X|>1)=EI[n|X|>1]\le nE|X|=0,
$$

よって $P(n|X|>1)=0$、$\forall n$；すなわち $P(|X|>\frac1n)=0$；したがって $P(|X|=0)=1$。 $\square$

この問題は $E|X|=0\iff X=0$ a.s. を示している。

> **【Def 2.1】**
>
> $X$ を確率変数、$m$ を正の整数とし、$E|X|^m<\infty$ とする。このとき $EX^m$ を $X$ の $m$ 次の**原点まわりのモーメント**（raw moment）、$E(X-EX)^m$ を $X$ の $m$ 次の**中心モーメント**（central moment）と呼ぶ。$m>2$ のとき、原点まわりのモーメントと中心モーメントを合わせて高次モーメントと呼ぶ。

**Thm.** $\exists\,\mu=EX$ ならば、$E|X|^m<\infty\iff E|X-\mu|^m<\infty$。

**練習問題 4.2** (2)

$$
\begin{aligned} E(X+Y)&=\int_0^2\!\!\int_0^1(x+y)f(x,y)\,dx\,dy =\frac25\int_0^2\!\!\int_0^1(x+y)(3x^3+xy)\,dx\,dy\\ &=\frac25\int_0^2\!\!\int_0^1\big(3x^4+(3x^3+x^2)y+xy^2\big)\,dx\,dy =\frac25\int_0^2\Big(\frac35+\frac{13}{12}y+\frac12y^2\Big)dy\\ &=\frac25\cdot\frac{47}{10}=\frac{47}{25}. \end{aligned}
$$

## 2　確率変数の分散

## 2.1　分散の定義

> **【Def】**
>
> $\exists\,\mu=EX$ のとき、$\operatorname{var}(X)=\sigma_{XX}=E(X-\mu)^2$ を**分散**（variance）という。 $\operatorname{var}(X)<\infty$ のとき、$X$ の分散は有限であるといい、$\sigma_X=\sqrt{\operatorname{var}(X)}$ を $X$ の**標準偏差**（standard deviation）という。
>
> $$\operatorname{var}(X)=E(X-\mu)^2=E(X^2-2\mu X+\mu^2)=EX^2-(EX)^2.$$
>

\(1\) $B(n,p)$、$q=1-p$、$EX=np$、$P(X=j)=C_n^jp^jq^{n-j}$、$0\le j\le n$。このとき

$$
\begin{aligned} E(X^2)&=E[X(X-1)]+EX=\sum_{j=0}^nC_n^j\,j(j-1)p^jq^{n-j}+np =p^2\frac{d^2}{dx^2}\sum_{j=0}^nC_n^jx^jq^{n-j}\Big|_{x=p}+np\\ &=p^2\,n(n-1)(x+q)^{n-2}\big|_{x=p}+np=n(n-1)p^2+np, \end{aligned}
$$

よって $\operatorname{var}(X)=EX^2-(EX)^2=np-np^2=npq$。

\(3\) $P(\lambda)$、$EX=\lambda$。

$$
EX^2=E[X(X-1)]+EX=\sum_{k=0}^\infty k(k-1)\frac{\lambda^k}{k!}e^{-\lambda}+\lambda =\lambda^2\sum_{k=2}^\infty\frac{\lambda^{k-2}}{(k-2)!}e^{-\lambda}+\lambda=\lambda^2+\lambda,
$$

よって $\operatorname{var}(X)=\lambda$。

\(4\) 幾何分布 $P(X=j)=pq^{j-1}$。

$$
\begin{aligned} EX^2&=E[X(X-1)]+EX=\sum_{j=0}^\infty j(j-1)pq^{j-1}+\frac1p=pq\Big(\sum_{j=0}^\infty q^j\Big)''+\frac1p\\ &=pq\Big(\frac1{1-q}\Big)''+\frac1p=\frac{2pq}{(1-q)^3}+\frac1p=\frac{2q}{p^2}+\frac1p=\frac{1+q}{p^2}, \end{aligned}
$$

$\operatorname{var}(X)=\dfrac{q}{p^2}$。

\(5\) $\mathcal U(a,b)$。

$$
\begin{aligned} E(X^2)&=\int_a^b\frac{x^2}{b-a}\,dx=\frac{b^3-a^3}{3(b-a)},\\ \operatorname{var}(X)&=\frac{b^3-a^3}{3(b-a)}-\Big(\frac{a+b}2\Big)^2=\frac{b^2+ab+a^2}{3}-\frac{a^2+2ab+b^2}{4}=\frac{(b-a)^2}{12}. \end{aligned}
$$

\(6\) $\mathcal E(\lambda)$、$EX=\dfrac1\lambda$。

$$
EX^2=\int_0^\infty x^2\lambda e^{-\lambda x}\,dx=\frac1{\lambda^2}\int_0^\infty t^2e^{-t}\,dt=\frac{\Gamma(3)}{\lambda^2} =\frac{2\Gamma(2)}{\lambda^2}=\frac{2\Gamma(1)}{\lambda^2}=\frac2{\lambda^2},
$$

よって $\operatorname{var}(X)=\dfrac1{\lambda^2}$。

\(7\) $N(\mu,\sigma^2)$。

$$
\operatorname{var}(X)=\int_{-\infty}^\infty(x-\mu)^2\frac1{\sqrt{2\pi}\sigma}e^{-\frac{(x-\mu)^2}{2\sigma^2}}\,dx =\frac{\sigma^2}{\sqrt{2\pi}}\int_{-\infty}^\infty t^2e^{-\frac{t^2}2}\,dt=\sigma^2.
$$

したがって $\mu$ と $\sigma^2$ はまさに正規分布の数学的期待値と分散である。

$(X,Y)\sim N(\mu_1,\mu_2;\sigma_1^2,\sigma_2^2;\rho)$ が既知ならば、$X\sim N(\mu_1,\sigma_1^2)$、$Y\sim N(\mu_2,\sigma_2^2)$ であり、したがって $EX=\mu_1$、$EY=\mu_2$、$\operatorname{var}(X)=\sigma_1^2$、$\operatorname{var}(Y)=\sigma_2^2$ である。

\(8\) $\Gamma(\alpha,\beta)$ 分布、$EX=\dfrac\alpha\beta$。

$$
\begin{aligned} E(X^2)&=\int_0^\infty\frac{\beta^\alpha}{\Gamma(\alpha)}x^{\alpha+1}e^{-\beta x}\,dx=\frac{1}{\beta^2\Gamma(\alpha)}\int_0^\infty t^{\alpha+1}e^{-t}\,dt =\frac{\Gamma(\alpha+2)}{\beta^2\Gamma(\alpha)}=\frac{(\alpha+1)\alpha}{\beta^2},\\ \operatorname{var}(X)&=\frac{\alpha}{\beta^2}. \end{aligned}
$$

## 2.2　分散の性質

> **【Thm 3.1】**
>
> $EX_j=\mu_j$、$\operatorname{var}(X_j)<\infty$ ならば、
>
> 1.  $\operatorname{var}(a+bX)=b^2\operatorname{var}(X)$；
>
> 2.  $\operatorname{var}(X)=E(X-\mu)^2\le E(X-c)^2$、等号は $\mu=c$ のとき成立する；
>
> 3.  $\operatorname{var}(X)=0\iff X=\mu$ a.s.；
>
> 4.  $\operatorname{var}\Big(\sum_{j=1}^nX_j\Big)=\sum_{i=1}^n\sum_{j=1}^n\big[E(X_iX_j)-\mu_i\mu_j\big]$；
>
> 5.  $\{X_j\}$ が互いに独立のとき、$\operatorname{var}\Big(\sum_{j=1}^nX_j\Big)=\sum_{j=1}^n\operatorname{var}(X_j)$。

*証明.* (1) $E(a+bX)=a+b\mu$、$\operatorname{var}(a+bX)=E\big(b^2(X-\mu)^2\big)=b^2E(X-\mu)^2=b^2\operatorname{var}(X)$。

\(2\)

$$
\begin{aligned} E(X-c)^2&=E\big((X-\mu)+(\mu-c)\big)^2=E(X-\mu)^2+2(\mu-c)\underbrace{E(X-\mu)}_{=0}+(\mu-c)^2\\ &=E(X-\mu)^2+(\mu-c)^2\ge E(X-\mu)^2, \end{aligned}
$$

等号は $\mu=c$ のときに限り成立する。

\(3\) $E|(X-\mu)^2|=0\iff(X-\mu)^2=0$ a.s. $\iff X=\mu$ a.s.

\(4\)

$$
\begin{aligned} \operatorname{var}\Big(\sum_{j=1}^nX_j\Big)&=E\Big(\sum_{j=1}^nX_j\Big)^2-\Big(E\sum_{j=1}^nX_j\Big)^2 =E\Big(\sum_{i=1}^n\sum_{j=1}^nX_iX_j\Big)-\Big(\sum_{j=1}^nEX_j\Big)^2\\ &=\sum_{i=1}^n\sum_{j=1}^nE(X_iX_j)-\sum_{i=1}^n\sum_{j=1}^n\mu_i\mu_j=\sum_{i=1}^n\sum_{j=1}^n\big(E(X_iX_j)-\mu_i\mu_j\big). \end{aligned}
$$

Proven.

\(5\) $\{X_j\}$ が互いに独立ならば、$E(X_iX_j)=(EX_i)(EX_j)=\mu_i\mu_j$、$i\ne j$。(4) より、

$$
\operatorname{var}\Big(\sum_{j=1}^nX_j\Big)=\sum_{i=1}^n\big(EX_i^2-(EX_i)^2\big)=\sum_{i=1}^n\operatorname{var}(X_i).
$$

$\square$

**例 1** 3.2　 $\operatorname{var}(X)<\infty$ のとき、$Y=\dfrac{X-EX}{\sigma}$ とすると $EY=0$、$\operatorname{var}(Y)=1$ である。 このとき $Y$ を $X$ の**標準化**（standardization）という。特に $X\sim N(\mu,\sigma^2)$ のとき、$Y\sim N(0,1)$。

**例 2** 3.3　 $\{X_j\}$ が互いに独立で、共通の分散 $\sigma^2<\infty$ をもつならば、

$$
\operatorname{var}\Big(\frac1n\sum_{j=1}^nX_j\Big)=\frac1n\sigma^2.
$$

easy to prove!

$X_i$ を $i$ 回目の測定値とし、測定の平均二乗誤差を $\operatorname{var}(X_i)=\sigma^2$ とすると、$n$ 回測定して平均値 $\mu$ を測定値とする場合、平均二乗誤差は $n$ 分の 1 に下がる。

**例 3** 3.4（二項分布 $B(n,p)$）　 $X_1,X_2,\dots,X_n$ は独立同分布で、いずれも $B(1,p)$ に従う。 $Y=X_1+X_2+\dots+X_n\sim B(n,p)$。$\operatorname{var}(X_1)=pq$ より、$\operatorname{var}(Y)=npq$ を得る。

**例 4** 3.6（超幾何分布 $H(n,M,N)$）　 $X_i$ を $i$ 番目に正品を引いたかどうかを表す変数とし、$Y=\sum_{i=1}^nX_i$、$EX_i=M/N$ とする。$i< j$ に対し、くじ引きの原理より

$$
E(X_jX_i)=P(X_j=1,X_i=1)=P(X_j=1\mid X_i=1)P(X_i=1)=\frac{M-1}{N-1}\cdot\frac MN.
$$

したがって

$$
\begin{aligned} \operatorname{var}(Y)&=\sum_{i=1}^n\sum_{j=1}^n\big[E(X_iX_j)-\mu_i\mu_j\big] =\underbrace{n(n-1)\Big[E(X_1X_2)-\Big(\frac MN\Big)^2\Big]}_{\text{$n(n-1)$ 個の $i\ne j$ の場合}}+n\big[EX_1^2-(EX_1)^2\big]\\ &\overset{X_1^2=X_1}{=}n(n-1)\Big(\frac{M-1}{N-1}\cdot\frac MN-\Big(\frac MN\Big)^2\Big)+n\Big[\frac MN-\Big(\frac MN\Big)^2\Big]\\ &=n\frac MN\Big[\frac{(n-1)(M-1)}{N-1}-\frac{(n-1)M}{N}+\Big(1-\frac MN\Big)\Big]\\ &=n\frac MN\Big[\frac{(n-1)(M-1)}{N-1}-n\frac MN+1\Big]=n\frac MN\cdot\frac{N-M}{N}\cdot\frac{N-n}{N-1}. \end{aligned}
$$

（$X_1^2=X_1$ なので、$EX_1^2=EX_1$。）

復元抽出の場合は $Y\sim B(n,\frac MN)$ であり、

$$
\operatorname{var}(Y)=n\frac MN\Big(\frac{N-M}{N}\Big)\quad\text{は}\quad n\frac MN\cdot\frac{N-M}{N}\cdot\frac{N-n}{N-1}
$$

より大きい。よって平均の推定については、非復元抽出のほうが推定が正確である。

**例 5** 3.6　 $n$ 枚の異なる便箋を、宛名を書いた $n$ 通の封筒に無作為に入れ、正しい組み合わせの個数を $Y$ で表す。$\operatorname{var}(Y)$ を求めよ。

$X_i$ を $i$ 番目の封筒に対応する便箋が入ったかどうかを表す変数とすると、$EX_i=\dfrac1n$ であり、

$$
E(X_iX_j)=P(X_i=1\mid X_j=1)P(X_j=1)=\frac1{n-1}\cdot\frac1n.
$$

したがって

$$
\begin{aligned} \operatorname{var}(Y)&=\sum_{i=1}^n\sum_{j=1}^n\big[E(X_iX_j)-\mu_i\mu_j\big] =(n-1)n\Big[\frac1{(n-1)n}-\frac1{n^2}\Big]+n\cdot\Big(\frac1n-\frac1{n^2}\Big)\\ &=1-\frac{n-1}{n}+1-\frac1n=1. \end{aligned}
$$

**例 6** 3.7（センシティブな質問の調査）　 袋の中に赤玉を割合 $p_0$ で入れておき（引いたら本当のことを答える）、<u>「はい」と答えた</u>割合が $p_1$ であるとき、真に「はい」である割合 $p$ を求める。

$$
\begin{aligned} p_1=P(\text{「はい」と答える})&=P(\text{「はい」と答える}\mid\text{红})\,p_0+P(\text{「はい」と答える}\mid\text{白})\,q_0\\ &=pp_0+(1-p)(1-p_0)=2pp_0-p-p_0+1, \end{aligned}
$$

したがって

$$
p=\frac{p_1-(1-p_0)}{2p_0-1}=\frac{p_1-q_0}{p_0-q_0}.
$$

これは $p$ の推定量であり（$p_0\ne q_0$）、$\hat p$ とおく。このとき $E\hat p=p$、

$$
\operatorname{var}(\hat p)=\frac1n\Big(\frac1{4(p_0-q_0)^2}+p(1-p)-\frac14\Big).
$$

*証明.* $n$ 世帯を調査したとして、独立同分布の確率変数を次のように定義する

$$
X_i=\begin{cases}1,&\text{第 }i\text{ 家回答“是”},\\ 0,&\text{“否”}.\end{cases}
$$

$$
EX_i=P(X_i=1)=P(X_i=1\mid\text{红})p_0+P(X_i=1\mid\text{白})q_0=pp_0+(1-p)q_0=p(p_0-q_0)+q_0 .
$$

$\hat p_1=\dfrac{X_1+\dots+X_n}{n}$ は確率変数であり、$E\hat p_1=EX_i$、$\hat p=\dfrac{\hat p_1-q_0}{p_0-q_0}$ であるから、

$$
E\hat p=\frac{E\hat p_1-q_0}{p_0-q_0}=\frac{p(p_0-q_0)}{p_0-q_0}=p .
$$

さらに

$$
\begin{aligned} \operatorname{var}(\hat p_1)&=\frac1n\operatorname{var}(X_i)=\frac1nEX_1(1-EX_1) =\frac1n\big(p(p_0-q_0)+q_0\big)\big(p_0-p(p_0-q_0)\big)\\ &=\frac1n\big[p_0q_0+p(p_0-q_0)^2-p^2(p_0-q_0)^2\big], \end{aligned}
$$

より、

$$
\operatorname{var}(\hat p)=\frac{1}{(p_0-q_0)^2}\operatorname{var}(\hat p_1) =\frac1n\Big[\frac{p_0q_0}{(p_0-q_0)^2}+p(1-p)\Big] =\frac1n\Big[\frac{1}{4(p_0-q_0)^2}+p(1-p)-\frac14\Big].
$$

Proven! $\square$

## 2.3　二つの不等式

> **【Thm 3.2［マルコフ（Markov）の不等式］】**
>
> 確率変数 $X$ と $\varepsilon>0$ に対して
>
> $$P(|X|\ge\varepsilon)\le\frac1{\varepsilon^\alpha}E|X|^\alpha,\qquad\alpha>0 .$$
>

> **【Cor 3.2】**
>
> $\alpha=2$ とし、$X-EX$ を $X$ の代わりに用いると、
>
> $$P(|X-EX|\ge\varepsilon)\le\frac1{\varepsilon^2}\operatorname{var}(X),\qquad\varepsilon>0 .$$
>

*証明.* $\forall\alpha>0$ に対して $I[|X|\ge\varepsilon]\le\dfrac{|X|^\alpha}{\varepsilon^\alpha}$ であるから、$EI[|X|\ge\varepsilon]\le E\Big(\dfrac{|X|^\alpha}{\varepsilon^\alpha}\Big)\Rightarrow P(|X|\ge\varepsilon)\le\dfrac1{\varepsilon^\alpha}E|X|^\alpha$。 $\square$

$\alpha=2$ のときの Markov の不等式を**チェビシェフの不等式**（Chebyshev inequality）という。

$P(|X|\ge\varepsilon)=P(|X|^{\alpha/2}\ge\varepsilon^{\alpha/2})$ からわかるように、Markov の不等式と Chebyshev の不等式は互いに導き合える。

**例 7** 3.8　 $X\sim N(0,1)$、$P(|X|\ge1.96)=2\Phi(-1.96)=0.05$。 Chebyshev：$P(|X|\ge1.96)\le\dfrac1{1.96^2}\approx0.26$ であり、非常に緩い不等式である。

> **【Thm 3.3（内積不等式）】**
>
> $EX^2<\infty$、$EY^2<\infty$ ならば、
>
> $$E(XY)\le\sqrt{EX^2\,EY^2}.$$
>
> 等号が成立するための必要十分条件：少なくとも一方がゼロでない定数 $a,b$ が存在して $aX+bY=0$ a.s. となること。
>

*証明.*

$$
E(aX+bY)^2=a^2E(X^2)+2abE(XY)+b^2E(Y^2)=(a\ b)\,\Sigma\,(a\ b)^{\mathsf T},\qquad \Sigma=\begin{pmatrix}EX^2&EXY\\ EXY&EY^2\end{pmatrix}.
$$

$E(aX+bY)^2$ であるから、$E(aX+bY)^2=(a\ b)\Sigma(a\ b)^{\mathsf T}\ge0$ であり、$a,b$ は任意の定数なので、 $\Sigma$ は半正定値行列である。よって $EX^2,EY^2\ge0$、$\det(\Sigma)=EX^2EY^2-(EXY)^2\ge0$ となり、証明された。

等号条件：$\exists\,a$ or $b\ne0$ s.t. $E(aX+bY)^2=0$ ならば、$aX+bY=0$ a.s. $\square$

**例 8** 3.9　 $X_1,\dots,X_n$ は互いに独立で、同じ数学的期待値 $\mu$ と分散 $\sigma^2$ をもつ。<u>統計学</u>では、

$$
\hat\mu=\frac1n\sum_{j=1}^nX_j,\qquad\hat\sigma^2=\frac1{n-1}\sum_{j=1}^n(X_j-\hat\mu)^2
$$

を用いて真の $\mu,\sigma^2$ を推定する。$E\hat\mu=\mu$、$E\hat\sigma^2=\sigma^2$ が計算でき、$\hat\mu$ を $\mu$ の**不偏推定量**（unbiased estimator）、$\hat\sigma^2$ を $\sigma^2$ の不偏推定量という。

$\hat\sigma=\sqrt{\hat\sigma^2}$ を $\sigma$ の推定量とするとき、<u>少なくとも一方がゼロでない</u>定数 $a,b$ で $P(a\hat\sigma+b=0)=1$ となるものが存在しなければ （$\Leftrightarrow P(\hat\sigma=\text{定数})=1$ でない；すなわち Thm 3.3 における等号成立の必要十分条件：少なくとも一方がゼロでない定数 $a,b$ が存在して $aX+bY=0$ a.s.）、 内積不等式を用いて：

$$
E\hat\sigma=E(\hat\sigma\cdot1)<\sqrt{E\hat\sigma^2\,E1}=\sqrt{\sigma^2}=\sigma .
$$

もし存在すれば、$E\hat\sigma=\sigma$ である。したがって $\hat\sigma=\text{定数}$ となる確率が 1 でなければ、$\hat\sigma$ は $\sigma$ の不偏推定量ではない； $\hat\sigma=\text{定数}$ a.s. ならば、$\hat\sigma$ は $\sigma$ の不偏推定量である。

**練習 4.3** (1) 非負の確率変数 $X$ が分布関数 $F(x)$ をもつとき、正の数 $M$ に対して次を示せ

$$
P(X>M)\le\sqrt{[1-F(M)]\,EX^2}\,\big/M .
$$

*証明.* $1-F(M)=P(X>M)$ であり、元の不等式 $\iff P(X>M)\le\dfrac{EX^2}{M^2}$、すなわち Chebyshev である。 $\square$

\(2\) 非負の確率変数 $X$ が確率密度 $f(x)$ をもつとき、$P(X\ge M)\le\dfrac1M\displaystyle\int_M^\infty xf(x)\,dx$ を示せ。

*証明.* $\displaystyle\int_M^\infty xf(x)\,dx\ge\int_M^\infty Mf(x)\,dx=MP(X\ge M)$。Proven! $\square$

## 3　共分散と相関係数

## 3.1　共分散と相関係数

確率変数 $X,Y$ の関係を調べるために、共分散と相関係数を定義する。 $\sigma_X=\sqrt{\sigma_{XX}}$、$\sigma_Y=\sqrt{\sigma_{YY}}$ は $X,Y$ の標準偏差である。

> **【Def 4.1】**
>
> $\exists\,\mu_X=EX$、$\mu_Y=EY$ のとき、$E|(X-\mu_X)(Y-\mu_Y)|<\infty$ ならば、$E[(X-\mu_X)(Y-\mu_Y)]$ を $X,Y$ の**共分散**（covariance）といい、 $\operatorname{cov}(X,Y)$ または $\sigma_{XY}$ と書く。$\operatorname{cov}(X,Y)=0$ のとき、$X,Y$ は<u>無相関</u>であるという。 $0<\sigma_X\sigma_Y<\infty$ のとき、
>
> $$\rho_{XY}=\frac{\sigma_{XY}}{\sigma_X\sigma_Y}$$
>
> を $X,Y$ の**相関係数**（correlation coefficient）といい、$\rho(X,Y)$ と書くこともある。
>

$X,Y$ の<u>標準化</u>（例 3.2 を参照：$\operatorname{var}(X)<\infty$、$Y=\frac{X-EX}{\sigma}$ ならば $EY=0$、$\operatorname{var}(Y)=1$ であり、このとき $Y$ を $X$ の標準化という） $\dfrac{X-\mu_X}{\sigma_X}$、$\dfrac{Y-\mu_Y}{\sigma_Y}$ を導入すると、

$$
\rho_{XY}=E\Big[\Big(\frac{X-\mu_X}{\sigma_X}\Big)\Big(\frac{Y-\mu_Y}{\sigma_Y}\Big)\Big],\qquad \sigma_{XY}=E(XY)-(EX)(EY)\quad\text{easy to prove!}
$$

> **【Thm 4.1（相関係数の性質）】**
>
> 1.  $|\rho_{XY}|\le1$；
>
> 2.  $|\rho_{XY}|=1\iff\exists$ 定数 $a,b$ s.t. $P(Y=a+bX)=1$；
>
> 3.  $X,Y$ が独立ならば、$X,Y$ は無相関である。

内積不等式：$[E(XY)]^2\le EX^2EY^2$ において、$X\to X-\mu_X$、$Y\to Y-\mu_Y$ とすると $\Rightarrow\sigma_{XY}^2\le\sigma_X^2\sigma_Y^2\Rightarrow|\rho_{XY}|\le1$ を用いた。

$X,Y$ が独立：$\sigma_{XY}=E(XY)-E(X)E(Y)=E(X)E(Y)-E(X)E(Y)=0$。Proven!

Thm 4.1 (2) からわかるように、$|\rho_{XY}|=1$ のとき $X,Y$ は線形な関係にあり、$X,Y$ は**線形従属**（linearly correlated）であるともいう。

$(X_i,Y_i)$ が独立同分布で、$\rho_{XY}$ を $X_1,Y_1$ の相関係数とするとき、$|\rho_{XY}|$ が 1 に近いと、$X_i$ が増えれば $Y_i$ も増える傾向があり、 データ点 $(X_i,Y_i)$ は一直線上に分布する傾向をもつ。

**例 1** 4.1　 $(X,Y)$ は $D=\{(x,y)\mid x^2+y^2\le1\}$ 内で一様分布する。示せ：$X,Y$ は無相関であるが、独立ではない。

$$
\begin{aligned} &E(X)=E(Y)=0,\\ &\operatorname{cov}(X,Y)=E(XY)-E(X)E(Y)=\int_{\mathbb R^2}xyf(x,y)\,dx\,dy\\ &\phantom{\operatorname{cov}(X,Y)}=\int_{-1}^1\int_{-\sqrt{1-y^2}}^{\sqrt{1-y^2}}xy\cdot\frac1\pi\,dx\,dy =\frac1\pi\int_{-1}^1y\cdot0\,dy=0 . \end{aligned}
$$

よって $X,Y$ は無相関である。さらに

$$
f_X(x)=\frac2\pi\sqrt{1-x^2},\qquad f_Y(y)=\frac2\pi\sqrt{1-y^2}\qquad(|x|,|y|\le1),
$$

であるから、$f(x,y)\ne f_X(x)f_Y(y)$ となり、$X,Y$ は独立でもない。

したがって、独立 $\underset{\not\Longleftarrow}{\Longrightarrow}$ 無相関。

**例 2** 4.2　 $(X,Y)\sim N(\mu_1,\mu_2;\sigma_1^2,\sigma_2^2;\rho)$ ならば、$\rho_{XY}=\rho$ であり、かつ $X,Y$ が独立 $\iff$ $X,Y$ が無相関である。

*証明.*

$$
\begin{aligned} f(x,y)&=\frac{1}{2\pi\sigma_1\sigma_2\sqrt{1-\rho^2}}\exp\Big\{-\frac{1}{2(1-\rho^2)}\Big[\frac{(x-\mu_1)^2}{\sigma_1^2}-\frac{2\rho(x-\mu_1)(y-\mu_2)}{\sigma_1\sigma_2}+\frac{(y-\mu_2)^2}{\sigma_2^2}\Big]\Big\},\\ f_X(x)&=\frac1{\sqrt{2\pi}\sigma_1}\exp\Big[-\frac{(x-\mu_1)^2}{2\sigma_1^2}\Big],\qquad f_Y(y)=\frac1{\sqrt{2\pi}\sigma_2}\exp\Big[-\frac{(y-\mu_2)^2}{2\sigma_2^2}\Big]. \end{aligned}
$$

よって

$$
\begin{aligned} \rho_{XY}&=E\Big[\frac{(X-\mu_1)(Y-\mu_2)}{\sigma_1\sigma_2}\Big]=\int_{\mathbb R^2}\frac{x-\mu_1}{\sigma_1}\,\frac{y-\mu_2}{\sigma_2}f(x,y)\,dx\,dy\\ &=\frac{1}{2\pi\sqrt{1-\rho^2}}\int_{\mathbb R^2}uv\exp\Big[-\frac{1}{2(1-\rho^2)}(u^2-2\rho uv+v^2)\Big]du\,dv\\ &=\frac{(1-\rho^2)^{3/2}}{2\pi}\int_{\mathbb R^2}st\exp\Big[-\frac12(s^2-2\rho st+t^2)\Big]ds\,dt\\ &=\frac{(1-\rho^2)^{3/2}}{2\pi}\int_{-\infty}^{+\infty}\!\!\int_{-\infty}^{+\infty}st\exp\Big[-\frac12(s-\rho t)^2\Big]\exp\Big[-\frac12(1-\rho^2)t^2\Big]ds\,dt\\ &=\frac{(1-\rho^2)^{3/2}}{2\pi}\int_{-\infty}^{+\infty}t\exp\Big[-\frac12(1-\rho^2)t^2\Big]\Big(\int_{-\infty}^{+\infty}s\exp\Big[-\frac12(s-\rho t)^2\Big]ds\Big)dt . \end{aligned}
$$

$\dfrac1{\sqrt{2\pi}}\displaystyle\int_{-\infty}^{+\infty}s\exp\Big[-\frac12(s-\rho t)^2\Big]ds=\rho t$ であることは容易にわかる（$\rho t$ を $\mu$ とみなす）。したがって

$$
\begin{aligned} \text{LHS}&=\frac{(1-\rho^2)^{3/2}}{\sqrt{2\pi}}\int_{-\infty}^{+\infty}\rho t^2\exp\Big[-\frac12(1-\rho^2)t^2\Big]dt\\ &=\frac{\rho}{\sqrt{2\pi}}\int_{-\infty}^{+\infty}\big(\sqrt{1-\rho^2}\,t\big)^2\exp\Big[-\frac12\big(\sqrt{1-\rho^2}\,t\big)^2\Big]d\big(\sqrt{1-\rho^2}\,t\big)\\ &=\rho\cdot\frac1{\sqrt{2\pi}}\int_{-\infty}^{+\infty}r^2\exp\Big(-\frac{r^2}2\Big)dr, \end{aligned}
$$

$$
\begin{aligned} \int_{-\infty}^{+\infty}r^2\exp\Big(-\frac{r^2}2\Big)dr&=\int_{-\infty}^{+\infty}r\,d\Big[-\exp\Big(-\frac{r^2}2\Big)\Big]\\ &=r\Big[-\exp\Big(-\frac{r^2}2\Big)\Big]\Big|_{-\infty}^{+\infty}+\int_{-\infty}^{+\infty}\exp\Big(-\frac{r^2}2\Big)dr=0+\sqrt{2\pi}, \end{aligned}
$$

よって $\rho_{XY}=\rho$。

先に $\rho=0\iff X,Y$ が独立であることは示したので、

$$
\rho=\rho_{XY}=0\iff X,Y\ \text{独立},\qquad\text{一方 }\rho_{XY}=0\iff X,Y\ \text{無相関}.
$$

Proven! $\square$

## 3.2　共分散行列

$\boldsymbol X=(X_1,\dots,X_n)$ を確率ベクトルとする。$\forall i$ に対して $\exists\,\mu_i\overset{\text{def}}{=}EX_i$ ならば、$\boldsymbol X$ の数学的期待値が存在するという。

$$
E\boldsymbol X\overset{\text{def}}{=}(EX_1,\dots,EX_n),\qquad\boldsymbol\mu\overset{\text{def}}{=}E\boldsymbol X=(\mu_1,\dots,\mu_n).
$$

$\forall i,j$ に対して $\exists\,EX_{ij}$ ならば、$X_{ij}$ を第 $(i,j)$ 成分とする行列

$$
Y=\begin{pmatrix}X_{11}&X_{12}&\cdots&X_{1n}\\ X_{21}&X_{22}&\cdots&X_{2n}\\ \vdots&\vdots&&\vdots\\ X_{m1}&X_{m2}&\cdots&X_{mn}\end{pmatrix}
$$

の数学的期待値が存在するといい、

$$
EY\overset{\text{def}}{=}\begin{pmatrix}EX_{11}&\cdots&EX_{1n}\\ \vdots&&\vdots\\ EX_{m1}&\cdots&EX_{mn}\end{pmatrix}.
$$

$\boldsymbol a$ $(1\times n)$、$A$ $(k\times m)$、$B$ $(n\times j)$ を定数行列とすると、

$$
E(\boldsymbol a\boldsymbol X^{\mathsf T})=\boldsymbol aE\boldsymbol X^{\mathsf T},\quad (EY)^{\mathsf T}=E(Y^{\mathsf T}),\quad E(AY)=AE(Y),
$$

$$
E(YB)=E(Y)B,\quad E(AYB)=AE(Y)B .
$$

> **【Def 4.2】**
>
> $\boldsymbol X=(X_1,\dots,X_n)$ について、$\exists\,\boldsymbol\mu=E\boldsymbol X$ かつ $\operatorname{var}(X_i)<\infty$、$\forall i$ ならば、
>
> $$\Sigma=E\big[(\boldsymbol X-\boldsymbol\mu)^{\mathsf T}(\boldsymbol X-\boldsymbol\mu)\big]=(\sigma_{ij})_{n\times n}$$
>
> を $\boldsymbol X$ の**共分散行列**（covariance matrix）といい、$\sigma_{ij}=\operatorname{cov}(X_i,X_j)$ は $X_i$ と $X_j$ の共分散である。 $\Sigma$ は対称行列である。$\det(\Sigma)=0$ のとき、$\Sigma$ は**退化している**（degenerate）という。
>

> **【Thm 4.2（$\Sigma$ の性質）】**
>
> 1.  $\Sigma$ は非負定値行列である；
>
> 2.  $\Sigma$ が退化 $\iff$ 少なくとも一つはゼロでない定数 $a_1,\dots,a_n$ が存在して $\sum_{i=1}^na_i(X_i-\mu_i)=0$ a.s.

*証明.* $\boldsymbol a=(a_1,\dots,a_n)$ を任意にとった定数ベクトルとすると、

$$
\begin{aligned} \boldsymbol a\Sigma\boldsymbol a^{\mathsf T}&=\sum_{i=1}^n\sum_{j=1}^na_ia_j\sigma_{ij} =\sum_{i=1}^n\sum_{j=1}^na_ia_jE\big[(X_i-\mu_i)(X_j-\mu_j)\big] =E\Big[\sum_{i=1}^n\sum_{j=1}^na_ia_j(X_i-\mu_i)(X_j-\mu_j)\Big]\\ &=E\Big\{\Big[\sum_{i=1}^na_i(X_i-\mu_i)\Big]^2\Big\}=\operatorname{var}\Big[\sum_{i=1}^na_i(X_i-\mu_i)\Big]\ge0 . \end{aligned}
$$

よって $\Sigma$ は非負定値である。

等号条件は $\operatorname{var}\big[\sum_{i=1}^na_i(X_i-\mu_i)\big]=0$ $\iff\exists\,\boldsymbol a\ne0$ s.t. $(\boldsymbol X-\boldsymbol\mu)\boldsymbol a^{\mathsf T}=0$ a.s.、すなわち $\sum_{i=1}^na_i(X_i-\mu_i)=0$ a.s. $\square$

$\sum_{i=1}^na_i(X_i-\mu_i)=0$ a.s. が成り立つとき、$X_1,X_2,\dots,X_n$ は<u>線形従属</u>であるという。

**練習 4.4** (1) $X$ の密度関数は偶関数で、$0< EX^2<\infty$ とする。示せ：$|X|$ と $X$ は無相関であるが独立ではない。

$$
\begin{aligned} &EX=\int_{-\infty}^{+\infty}xf(x)\,dx=0,\qquad E|X|=\int_{-\infty}^{+\infty}|x|f(x)\,dx=2\int_0^{+\infty}xf(x)\,dx,\\ &\sigma_X^2=\int_{-\infty}^{+\infty}x^2f(x)\,dx=2\int_0^{+\infty}x^2f(x)\,dx,\qquad\sigma_{|X|}^2=\sigma_X^2-(E|X|)^2,\\ &E(X|X|)=\int_{-\infty}^{+\infty}x|x|f(x)\,dx=0 . \end{aligned}
$$

よって $\sigma_{X,|X|}=E(X|X|)-E(X)E|X|=0$、$\rho_{X,|X|}=0$ となり、無相関である。 独立ならば、$f(x,y)=f_X(x)f_{|X|}(y)$、

$$
1=\int_{|x|=y}f(x,y)\,dx\,dy=0,\quad\text{矛盾}.
$$

\(2\) $\operatorname{cov}(X,Y)=0$ のとき、$\rho(X+Y,X-Y)=\dfrac{\operatorname{var}(X)-\operatorname{var}(Y)}{\operatorname{var}(X)+\operatorname{var}(Y)}$ を示せ。

$$
\begin{aligned} \rho(X+Y,X-Y)&=\frac{E\big((X+Y)(X-Y)\big)-E(X+Y)E(X-Y)}{\sqrt{\operatorname{var}(X+Y)\operatorname{var}(X-Y)}},\\ \operatorname{cov}(X,Y)&=E(XY)-(EX)(EY)=0,\\ \operatorname{var}(X+Y)&=E(X+Y)^2-\big(E(X+Y)\big)^2\\ &=EX^2+EY^2+2EXY-(EX)^2-(EY)^2-2EXEY\\ &=\operatorname{var}(X)+\operatorname{var}(Y),\\ \operatorname{var}(X-Y)&=E(X-Y)^2-(EX-EY)^2=\operatorname{var}(X)+\operatorname{var}(Y),\\ \rho(X+Y,X-Y)&=\frac{EX^2-EY^2-(EX)^2+(EY)^2}{\operatorname{var}(X)+\operatorname{var}(Y)}\\ &=\frac{\operatorname{var}(X)-\operatorname{var}(Y)}{\operatorname{var}(X)+\operatorname{var}(Y)} . \end{aligned}
$$

Proven!

## 4　条件付き数学的期待値とエントロピー

## 4.1　条件付き期待値の定義

確率ベクトル $(X,Y)$ が同時密度 $f(x,y)$ をもつとし、$f_Y(y)=\int_{-\infty}^{+\infty}f(x,y)\,dx$ を $Y$ の周辺密度とする。 $f_Y(y)>0$ を満たす $y$ に対し、$Y=y$ が既知のとき、$X$ は条件付き密度

$$
f_{X|Y}(x|y)=\frac{f(x,y)}{f_Y(y)},\qquad x\in\mathbb R.
$$

をもつ。

条件付き密度は $Y=y$ という条件のもとでの確率変数 $X$ の密度関数であるから、$E(|X|\,|\,Y=y)\overset{\text{def}}{=}\int_{-\infty}^{+\infty}|x|f_{X|Y}(x|y)\,dx<\infty$ でありさえすれば、 条件 $Y=y$ のもとでの $X$ の数学的期待値を定義できる

$$
m(y)\overset{\text{def}}{=}\int_{-\infty}^{+\infty}xf_{X|Y}(x|y)\,dx .
$$

$m(y)$ は $Y=y$ のときの $X$ の<u>条件付き数学的期待値</u>であり、 したがって $m(Y)$ は $Y$ が既知のときの $X$ の<u>条件付き数学的期待値</u>である。

$(X,Y)$ が離散型の確率ベクトルで、確率分布 $p_{ij}=P(X=x_i,Y=y_j)>0$、$i,j=1,2,\dots$ をもつならば、$Y$ は周辺分布

$$
P(Y=y_j)=\sum_{i=1}^\infty p_{ij}.
$$

をもつ。

固定した $Y=y_j$ に対し、$X$ は固定された条件付き分布

$$
P(X=x_i\mid Y=y_j)=\frac{P(X=x_i,Y=y_j)}{P(Y=y_j)}=\frac{p_{ij}}{\sum_{i=1}^\infty p_{ij}}=\frac{p_{ij}}{q_j}.
$$

をもつ。

よって $E(|X|\,|\,Y=y_j)\overset{\text{def}}{=}\sum_{i=1}^\infty|x_i|P(X=x_i\mid Y=y_j)<\infty$ でありさえすれば、条件 $Y=y_j$ のもとでの $X$ の数学的期待値を次のように定義する

$$
m(y_j)\overset{\text{def}}{=}E(X\mid Y=y_j)=\sum_{i=1}^\infty x_iP(X=x_i\mid Y=y_j).
$$

$m(Y)$ もまた確率変数であることは容易にわかる（確率変数の関数だからである）。

> **【Def 5.1】**
>
> $(X,Y)$ を確率ベクトルとし、$E|X|<\infty$ とする。$m(y)$ を条件 $Y=y$ のもとでの $X$ の数学的期待値、$m(y)=E(X\mid Y=y)$ とするとき、 $m(Y)$ を $Y$ が既知のときの $X$ の数学的期待値、略して**条件付き期待値**（conditional expectation）といい、$E(X\mid Y)$ と書く。

条件付き数学的期待値 $E(X\mid Y)$ を計算するには、$m(y)=E(X\mid Y=y)$ を計算する必要がある。

$E(\cdot\mid Y=y)$ は、条件 $Y=y$ が既知の場合（つまり新しい条件のもと）で数学的期待値を求めること（どれも数学的期待値を求める操作）を表すから、 $E(\cdot\mid Y=y)$ は $E(\cdot)$ と同じ性質をもつ。

**例 1** 5.1　 コンピュータの使用環境指標 $Y$ は $\Gamma(\alpha,\beta)$ 分布に従い、確率密度は $f_Y(y)=\dfrac{\beta^\alpha}{\Gamma(\alpha)}y^{\alpha-1}e^{-\beta y}$、$y>0$ である。$Y=y$ が既知のとき、コンピュータの使用寿命 $X\sim\mathcal E(y)$ である。 条件付き期待値 $E(X\mid Y)$ と $E(Y\mid X)$ を計算せよ。

*解.*

$$
f_{X|Y}(x|y)=ye^{-xy}=\frac{f(x,y)}{f_Y(y)},\quad x>0,\qquad\text{ならば}\quad f(x,y)=\frac{\beta^\alpha y^\alpha}{\Gamma(\alpha)}e^{-(\beta+x)y},\quad x,y>0 .
$$

$$
\begin{aligned} E(X\mid Y=y)&=\int_0^\infty xf_{X|Y}(x|y)\,dx=\int_0^\infty xye^{-xy}\,dx\\ &\overset{xy=t}{=}\frac1y\int_0^\infty te^{-t}\,dt=\frac1y\Big[t(-e^{-t})\Big|_0^\infty+\int_0^\infty e^{-t}\,dt\Big]=\frac1y , \end{aligned}
$$

よって $E(X\mid Y)=\dfrac1Y$。

$$
\begin{aligned} f_X(x)&=\int_{\mathbb R}f(x,y)\,dy=\int_0^\infty\frac{\beta^\alpha y^\alpha}{\Gamma(\alpha)}e^{-(\beta+x)y}\,dy \overset{(\beta+x)y=s}{=}\frac{\beta^\alpha}{(\beta+x)^{\alpha+1}}\int_0^\infty\frac{s^\alpha e^{-s}}{\Gamma(\alpha)}\,ds\\ &=\frac{\beta^\alpha}{(\beta+x)^{\alpha+1}}\frac{\Gamma(\alpha+1)}{\Gamma(\alpha)}=\frac{\alpha\beta^\alpha}{(\beta+x)^{\alpha+1}} . \end{aligned}
$$

$$
f_{Y|X}(y|x)=\frac{f(x,y)}{f_X(x)}=\frac{\frac{\beta^\alpha y^\alpha}{\Gamma(\alpha)}e^{-(\beta+x)y}}{\frac{\alpha\beta^\alpha}{(\beta+x)^{\alpha+1}}} =\frac{(\beta+x)^{\alpha+1}y^\alpha e^{-(\beta+x)y}}{\Gamma(\alpha+1)},\qquad y,x>0,
$$

したがって

$$
\begin{aligned} E(Y\mid X=x)&=\int_0^\infty y\cdot\frac{(\beta+x)^{\alpha+1}y^\alpha e^{-(\beta+x)y}}{\Gamma(\alpha+1)}\,dy \overset{v=(\beta+x)y}{=}\frac1{\beta+x}\int_0^\infty\frac{v^{\alpha+1}e^{-v}}{\Gamma(\alpha+1)}\,dv\\ &=\frac1{\beta+x}\frac{\Gamma(\alpha+2)}{\Gamma(\alpha+1)}=\frac{\alpha+1}{\beta+x}, \end{aligned}
$$

よって $E(Y\mid X)=\dfrac{\alpha+1}{\beta+X}$。

**例 2** 5.2　 $(X,Y)\sim N(\mu_1,\mu_2;\sigma_1^2,\sigma_2^2;\rho)$ のとき、$E(X\mid Y)$、$E(Y\mid X)$ を求めよ。

*解.* $X\sim N(\mu_1,\sigma_1^2)$、$Y\sim N(\mu_2,\sigma_2^2)$ は容易に得られる。したがって

$$
\begin{aligned} f_{X|Y}(x|y)&=\frac{f(x,y)}{f_Y(y)} =\frac{\frac{1}{2\pi\sigma_1\sigma_2\sqrt{1-\rho^2}}\exp\Big\{-\frac{1}{2(1-\rho^2)}\Big[\frac{(x-\mu_1)^2}{\sigma_1^2}-\frac{2\rho(x-\mu_1)(y-\mu_2)}{\sigma_1\sigma_2}+\frac{(y-\mu_2)^2}{\sigma_2^2}\Big]\Big\}} {\frac{1}{\sqrt{2\pi}\sigma_2}\exp\Big[-\frac{(y-\mu_2)^2}{2\sigma_2^2}\Big]}\\ &=\frac{1}{\sqrt{2\pi}\,\sigma_1\sqrt{1-\rho^2}}\exp\Big\{-\frac{1}{2(1-\rho^2)}\Big[\frac{(x-\mu_1)^2}{\sigma_1^2}-\frac{2\rho(x-\mu_1)(y-\mu_2)}{\sigma_1\sigma_2}+\frac{\rho^2(y-\mu_2)^2}{\sigma_2^2}\Big]\Big\}\\ &=\frac{1}{\sqrt{2\pi}\,\sigma_1\sqrt{1-\rho^2}}\exp\Big\{-\frac{1}{2(1-\rho^2)\sigma_1^2}\Big[(x-\mu_1)-\frac{\sigma_1\rho(y-\mu_2)}{\sigma_2}\Big]^2\Big\}. \end{aligned}
$$

よって $Y=y$ の条件のもとで

$$
X\mid Y=y\sim N\Big(\mu_1+\rho\frac{\sigma_1}{\sigma_2}(y-\mu_2),\ (1-\rho^2)\sigma_1^2\Big),
$$

したがって $E(X\mid Y=y)=\mu_1+\rho\dfrac{\sigma_1}{\sigma_2}(y-\mu_2)$、すなわち $E(X\mid Y)=\mu_1+\rho\dfrac{\sigma_1}{\sigma_2}(Y-\mu_2)$。 同様に $E(Y\mid X)=\mu_2+\rho\dfrac{\sigma_2}{\sigma_1}(X-\mu_1)$。

## 4.2　条件付き期待値の性質

> **【Thm 5.1】**
>
> $X,Y$ を確率変数、$g(x)$、$h(y)$ を実関数とし、$E|g(X)|<\infty$、また $X_1,\dots,X_n$ の数学的期待値は有限とする。
>
> 1.  $E\Big(c_0+\sum_{j=1}^nc_jX_j\,\Big|\,Y\Big)=c_0+\sum_{j=1}^nc_jE(X_j\mid Y)$；
>
> 2.  $E[h(Y)g(X)\mid Y]=h(Y)E[g(X)\mid Y]$；
>
> 3.  $X,Y$ が独立のとき、$E(g(X)\mid Y)=Eg(X)$；
>
> 4.  $E[E(g(X)\mid Y)]=E(g(X))$。

以下では、$(X,Y)$ が同時密度 $f(x,y)$ をもつ場合に限って (4) を証明する。

*証明.*

$$
\begin{aligned} E(g(X)\mid Y=y)&=\int_{\mathbb R}g(x)\frac{f(x,y)}{f_Y(y)}\,dx,\\ E[E(g(X)\mid Y)]&=\int_{\mathbb R}E(g(X)\mid Y=y)f_Y(y)\,dy=\int_{\mathbb R^2}g(x)f(x,y)\,dx\,dy=E(g(X)). \end{aligned}
$$

Proven! $\square$

\# 次に条件付き確率と条件付き期待値の関係を考える。$A$：確率事象、$X$：確率変数、条件付き確率 $P(A\mid X)$。 $P(\cdot\mid X=x)$ は条件 $X=x$ のもとでの確率であり、したがって

$$
P(A\mid X=x)=E(I_A\mid X=x),\qquad\text{因而}\quad P(A\mid X)=E(I_A\mid X),
$$

よって $E[P(A\mid X)]=E[E(I_A\mid X)]=EI_A=P(A)$。#

**例 3** 5.3（例 5.1 の続き）　 $E(X)=E[E(X\mid Y)]$ が成り立つ。例 5.1 より $E(X\mid Y)=Y^{-1}$ であるから、

$$
E(X)=E(Y^{-1})=\int_0^\infty y^{-1}\frac{\beta^\alpha y^{\alpha-1}}{\Gamma(\alpha)}e^{-\beta y}\,dy=\frac{\beta\Gamma(\alpha-1)}{\Gamma(\alpha)} =\begin{cases}\dfrac{\beta}{\alpha-1},&\alpha>1,\\[4pt] \infty,&\alpha\in(0,1].\end{cases}
$$

$\Gamma(\alpha-1)=\int_0^\infty t^{\alpha-2}e^{-t}\,dt=\infty$ （$\alpha\le1$ のとき）だからである。 これは $EY=\dfrac\alpha\beta$ が小さいほど、コンピュータの平均使用寿命 $EX$ が大きいことを意味する。

**例 4** 5.4　 スーパーの日曜日の来客総数 $N$ はポアソン分布 $P(\lambda)$ に従うとし、さらに客同士の消費額は独立同分布で、$N$ とも独立であるとする。 $S$ をその日一日の売上高とする。客の平均消費額が $\mu$ のとき、$E(S\mid N)$、$E(S)$ を求めよ。

*解.*

$$
E(S\mid N=k)=E(X_1+\dots+X_k\mid N=k)=E(X_1+\dots+X_k)=k\mu ,
$$

よって $E(S\mid N)=N\mu$、$E(S)=E[E(S\mid N)]=E[\mu N]=\lambda\mu$。

**例 5** 5.5（物質の $\alpha$ 粒子放射）　 観測時間 $T$ は確率変数で、$\mu=ET$ とする。また、観測しているポロニウムが $(0,t)$ の間に放出する $\alpha$ 粒子数 $N(t)$ はポアソン分布 $P(t\lambda)$ に従うとする。 観測される $\alpha$ 粒子の個数の期待値はいくつか。

*解.* $E(N\mid T)=\lambda T$ であるから、$E(N)=E[E(N\mid T)]=E[\lambda T]=\lambda ET=\lambda\mu$。 これが $(0,T]$ の間に観測される $\alpha$ 粒子数の期待値である。

**例 6** 5.6　 $X,Y$ を確率変数、$h(x)$ を実関数とし、$EX^2<\infty$、$E[h^2(Y)]<\infty$ ならば、

$$
E[(X-E(X\mid Y))h(Y)]=0 .
$$

*証明.*

$$
\begin{aligned} E[(X-E(X\mid Y))h(Y)]&=E[Xh(Y)]-E[E(X\mid Y)h(Y)]=E[Xh(Y)]-E[E(Xh(Y)\mid Y)]\\ &=E[Xh(Y)]-E[Xh(Y)]=0 . \end{aligned}
$$

Proven.（ここで $E|Xh(Y)|\le\sqrt{EX^2Eh^2(Y)}<\infty$ は内積不等式による。） $\square$

**例 7** 5.7（<u>最良予測の問題</u>）　 $EX^2<\infty$、$m(Y)=E(X\mid Y)$ とすると、任意の実関数 $g(y)$ に対して、

$$
E[X-m(Y)]^2\le E[X-g(Y)]^2,
$$

等号が成立するための必要十分条件は $g(Y)=m(Y)$ a.s.

*証明.* ① $Eg^2(Y)=\infty$ のとき：$b^2\le2(a-b)^2+2a^2$ $\iff(4a^2-4ab+b^2)\ge0$ より、

$$
\infty=Eg^2(Y)\le2E[X-g(Y)]^2+2EX^2,
$$

よって $E[X-g(Y)]^2=\infty$ となり、成立する。

② $Eg^2(Y)<\infty$ のとき：内積不等式

$$
[E(X\mid Y=y)]^2\le E(X^2\mid Y=y)
$$

（$|E(XY)|\le\sqrt{EX^2EY^2}\Rightarrow|E(X)|\le\sqrt{EX^2E1^2}$ より）、したがって $[E(X\mid Y)]^2\le E(X^2\mid Y)$、すなわち $m^2(Y)\le E(X^2\mid Y)$、

$$
E[m^2(Y)]\le E\big(E(X^2\mid Y)\big)\Rightarrow Em^2(Y)\le EX^2<\infty .
$$

$h(Y)=m(Y)-g(Y)$ とおくと、

$$
Eh^2(Y)=Em^2(Y)+Eg^2(Y)-2Em(Y)g(Y),
$$

よって $Eh^2(Y)<\infty$。

$$
\begin{aligned} E[X-g(Y)]^2&=E[X-m(Y)+m(Y)-g(Y)]^2\\ &=E[X-m(Y)]^2+E[m(Y)-g(Y)]^2+2E[(X-m(Y))h(Y)]\\ &=E[X-m(Y)]^2+Eh^2(Y)+2E[(X-E(X\mid Y))h(Y)]\\ &=E[X-m(Y)]^2+Eh^2(Y)+2E[Xh(Y)-E(Xh(Y)\mid Y)]\\ &=E[X-m(Y)]^2+Eh^2(Y)+2E[Xh(Y)]-2E[Xh(Y)]\\ &=E[X-m(Y)]^2+Eh^2(Y)\ge E[X-m(Y)]^2 . \end{aligned}
$$

等号成立の必要十分条件は $h(Y)=0$ a.s. $\iff m(Y)=g(Y)$ a.s. $\square$

$E[X-m(Y)]^2\le E[X-g(Y)]^2$ であり、$g(Y)$ は $Y$ を条件とした $X$ の予測、$E[X-g(Y)]^2$ は分散であるから、 $m(Y)$ はすべての予測の中で分散が最小のものであり、$m(Y)$ を $X$ の**最良予測**（best predictor）という。

**例 8** 5.8　 $(X,Y)\sim N(\mu_1,\mu_2;\sigma_1^2,\sigma_2^2;\rho)$ とする。例 5.2 より

$$
m(Y)=E(X\mid Y)=\mu_1+\frac{\rho\sigma_1}{\sigma_2}(Y-\mu_2),
$$

は $Y$ の線形結合であり、したがって $X$ の線形予測である。よって正規分布に関しては、最良予測 $=$ 最良線形予測である。

**例 9** 5.9　 $(X,Y)$ は二変量正規分布に従い、$E(X\mid Y)=\mu$（定数）とする。$X,Y$ が独立であることを示せ。

*証明.* $E(E(X\mid Y))=EX=\mu$、$E(X-\mu\mid Y)=E(X\mid Y)-\mu=0$ であるから、

$$
\begin{aligned} &YE(X-\mu\mid Y)=E((X-\mu)Y\mid Y)=Y\times0=0,\\ &E(YE(X-\mu\mid Y))=E(E((X-\mu)Y\mid Y))=E((X-\mu)Y)=0,\\ &\operatorname{cov}(X,Y)=EXY-\mu EY=E(XY-\mu Y)=E((X-\mu)Y)=0, \end{aligned}
$$

よって $\rho=0$、したがって独立である。 $\square$

条件付き期待値を計算するための有用な公式をさらに紹介する。

> **【Thm 5.2】**
>
> $P(A)>0$、$X$ を**非負**の確率変数とすると、
>
> $$E(X\mid A)=\frac{E(XI[A])}{P(A)} .$$
>

*証明.*

$$
\begin{aligned} E(X\mid A)&=\int_0^\infty P(X>x\mid A)\,dx=\frac1{P(A)}\int_0^\infty P(\{X>x\}\cap A)\,dx\\ &=\frac1{P(A)}\int_0^\infty P(XI[A]>x)\,dx=\frac{E(XI[A])}{P(A)} . \end{aligned}
$$

ここで演習問題 4.26 の結論を用いた。 $\square$

**演習問題 4.26** $F(x)$ を非負の確率変数 $X$ の分布関数とする。 (1) $E(X)=\int_0^\infty[1-F(x)]\,dx$； (2) $E(X^\alpha)=\int_0^\infty\alpha x^{\alpha-1}(1-F(x))\,dx$。

(2) を直接証明する：

*証明.*

$$
\begin{aligned} E(X^\alpha)&=\int_{x=0}^{x=\infty}x^\alpha\,dF(x)=-\int_{x=0}^{x=\infty}x^\alpha\,d[1-F(x)] =\int_{x=\infty}^{x=0}x^\alpha\,d[1-F(x)]\\ &=x^\alpha(1-F(x))\Big|_{x=\infty}^{x=0}-\int_{x=\infty}^{x=0}\alpha x^{\alpha-1}[1-F(x)]\,dx =\int_0^\infty\alpha x^{\alpha-1}[1-F(x)]\,dx . \end{aligned}
$$

Proven. $\square$

> **【Cor 5.3】**
>
> $P(A)>0$、$E(X\mid A)$ が存在するならば、
>
> $$E(X\mid A)=\frac{E(XI[A])}{P(A)} .$$
>

*証明.* $X$ の正の部分 $X^+$、負の部分 $X^-$ を定義する：

$$
X^+=\begin{cases}X,&X\ge0,\\0,&X<0,\end{cases}\qquad X^-=\begin{cases}|X|,&X<0,\\0,&X\ge0,\end{cases}
$$

すると $X\equiv X^+-X^-$ であり、

$$
\begin{aligned} E(X\mid A)&=E(X^+\mid A)-E(X^-\mid A)=\frac{E(X^+I[A])}{P(A)}-\frac{E(X^-I[A])}{P(A)}\\ &=\frac{E\big((X^+-X^-)I[A]\big)}{P(A)}=\frac{E(XI[A])}{P(A)} . \end{aligned}
$$

Proven! $\square$

**例 10** 5.10　 $X\sim\mathcal E(\lambda)$ とする。$a>0$ に対して $E(X-a\mid X>a)=EX$ を示せ。

*証明.*

$$
E(X-a\mid X>a)=\frac{E\big((X-a)I[\{X>a\}]\big)}{P(X>a)},\qquad (X-a)I[\{X>a\}]=\begin{cases}X-a,&X>a,\\0,&X\le a.\end{cases}
$$

$X\sim\mathcal E(\lambda)$ であるから、

$$
\begin{aligned} E\big((X-a)I[\{X>a\}]\big)&=\int_a^{+\infty}(x-a)f(x)\,dx=\int_a^{+\infty}(x-a)\lambda e^{-\lambda x}\,dx\\ &=\frac1\lambda\Big(\int_{\lambda a}^\infty te^{-t}\,dt\Big)-ae^{-\lambda a} =\frac1\lambda\Big(-te^{-t}\Big|_{\lambda a}^\infty+\int_{\lambda a}^\infty e^{-t}\,dt\Big)-ae^{-\lambda a}\\ &=\frac1\lambda\big(\lambda ae^{-\lambda a}+e^{-\lambda a}\big)-ae^{-\lambda a}=\frac1\lambda e^{-\lambda a}, \end{aligned}
$$

$P(X>a)=e^{-\lambda a}$、$E(X-a\mid X>a)=\dfrac1\lambda=EX$。 $\square$

これは実は指数分布の無記憶性を示したものである。

## 4.3　確率分布のエントロピー

二つの試行： ① 均質なコインを一枚投げ、表が出るかを観察する； ② 54 枚のトランプから一枚を選び、クラブの A が出るかを観測する。 ① の試行の不確定性は、明らかに ② の試行の不確定性より大きい。

**エントロピー**（entropy）：確率的現象の不確定性を記述する量であり、アメリカの数学者シャノン（Shannon）が提案した。

**1. 離散分布のエントロピー**

試行 $S$ に $n$ 通りの結果があり、第 $j$ の結果が出る確率が $p_j$ であるとき、$p_1,\dots,p_n$ は離散確率分布である。試行 $S$ または確率分布 $(p_1,\dots,p_n)$ のエントロピーを次のように定義する

$$
H(S)=H(\alpha)=-\sum_{j=1}^np_j\ln p_j ,
$$

$0\cdot\ln0=0$ と約束する。

上の定義に従うと： ① 均質なコインを一枚投げ、表が出るかを観察する； ② 54 枚のトランプから一枚を選び、クラブの A が出るかを観測する。

試行 ① の確率分布は $\alpha_1=(\frac12,\frac12)$、

$$
H(\alpha_1)=-\Big(\frac12\ln\frac12+\frac12\ln\frac12\Big)=\ln2=0.6931 .
$$

試行 ② の確率分布は $\alpha_2=(\frac1{54},\frac{53}{54})$、

$$
H(\alpha_2)=-\Big(\frac1{54}\ln\frac1{54}+\frac{53}{54}\ln\frac{53}{54}\Big)=0.0922 .
$$

$H(\alpha_2)< H(\alpha_1)$ であるから、試行 ① のほうが不確定性が高い。

③ 均質なサイコロを一つ振り、出た目を $X$ で表す。$X$ の確率分布は $\beta=(\frac16,\frac16,\frac16,\frac16,\frac16,\frac16)$ であり、 対応するエントロピーは $H(\beta)=-\sum_{j=1}^6\frac16\ln\frac16=1.7918$。

④ 54 枚のトランプから一枚を選び、$X=j$ を第 $j$ 番目のカードを引いたこととする。$X$ の確率分布は $\gamma=(\frac1{54},\dots,\frac1{54})$ であり、 対応するエントロピーは $H(\gamma)=\ln54=3.9890$。

$H(\alpha_1)< H(\beta)< H(\gamma)$（同様に確からしい結果の数が増える $\longrightarrow$）であり、これは不確定性に対する我々の要請にも合致する。

古典確率では、同様に確からしい結果が多い試行ほど不確定性が大きく、エントロピーも大きい。

エントロピーの定義 $H(S)=H(\alpha)=-\sum_{j=1}^np_j\ln p_j$ より：

1.  $H(\alpha)=0\iff\exists\,p_j=1$、それ以外の場合はエントロピーはゼロより大きい；

2.  $H(\alpha)$ は $\alpha$ の連続関数である；

3.  古典確率では、同様に確からしい結果が多い試行ほど不確定性が大きく、エントロピーも大きい；

4.  $p_j=\frac1n$ のとき、$H(\alpha)$ は最大値 $\ln n$ に達し、古典確率は最大エントロピーをもつ；

5.  試行 $S_1,S_2$ が互いに独立ならば、結合試行 $S_1S_2$ のエントロピーは $H(S_1S_2)=H(S_1)+H(S_2)$ を満たす。

**2. 連続分布のエントロピー**

確率変数 $X$ が確率密度 $f(x)$ をもつとき、

$$
H(X)=-\int_{-\infty}^\infty f(x)\ln f(x)\,dx
$$

を $X$ のエントロピーという。$(X,Y)$ の同時密度を $f(x,y)$ とすると、

$$
H(X,Y)=-\int_{-\infty}^{+\infty}\!\!\int_{-\infty}^{+\infty}f(x,y)\ln f(x,y)\,dx\,dy .
$$

$D=\{x\mid f(x)>0\}$ とおくと、連続型確率変数のエントロピーの性質は次のとおり：

1.  $m(D)=\int_Ddx<\infty$ のとき、$D$ 上の一様分布のエントロピーが最大で、$H(X)_{\max}\big|_{m(D)<\infty}=\ln m(D)$；

2.  $D=(-\infty,\infty)$、$\operatorname{var}(X)=\sigma^2<\infty$ のとき、正規分布のエントロピーが最大で、$H(X)_{\max}\big|_{D=\mathbb R,\ \operatorname{var}(X)<\infty}=\ln\sqrt{2\pi e\sigma^2}$；

3.  $D=(0,\infty)$、$E(X)=\mu$ のとき、指数分布のエントロピーが最大で、$H(X)_{\max}\big|_{D=\mathbb R^+,\ EX=\mu}=\ln(\mu e)$；

4.  $X,Y$ が独立のとき、$H(X,Y)=H(X)+H(Y)$。

**練習 4.5**

\(1\) $E|X|<\infty$ のとき、Prove：(a) $|E(X\mid Y)|\le E(|X|\,|\,Y)$；(b) $[E(X\mid Y)]^2\le E(X^2\mid Y)$。

*証明.* (1.a)

$$
\begin{aligned}|E(X_+-X_-\mid Y)|&=|E(X_+\mid Y)-E(X_-\mid Y)|\le|E(X_+\mid Y)|+|E(X_-\mid Y)|\\&=E(X_++X_-\mid Y)=E(|X|\,|\,Y).\end{aligned}
$$

(1.b) $E(X\cdot1\mid Y)\le\sqrt{E(X^2\mid Y)E(1^2\mid Y)}=\sqrt{E(X^2\mid Y)}$ であるから、$[E(X\mid Y)]^2\le E(X^2\mid Y)$。 $\square$

\(2\) 離散型の確率ベクトルに対して $E[E(g(X)\mid Y)]=Eg(X)$ を証明せよ。

*証明.*

$$
E(g(X)\mid Y=y)=\sum_{i=1}^ng(x_i)P(X=x_i\mid Y=y)=\sum_{i=1}^ng(x_i)\frac{P(X=x_i,Y=y)}{P(Y=y)},
$$

$$
\begin{aligned} E[E(g(X)\mid Y)]&=\sum_{j=1}^mP(Y=y_j)\cdot\sum_{i=1}^ng(x_i)\frac{P(X=x_i,Y=y_j)}{P(Y=y_j)}\\ &=\sum_{i=1}^ng(x_i)\Big(\sum_{j=1}^mP(X=x_i,Y=y_j)\Big)\\ &=\sum_{i=1}^ng(x_i)P(X=x_i)=E(g(X)). \end{aligned}
$$

Proven! $\square$

\(3\) $X,Y$ は独立で、$X\sim\mathcal E(\lambda)$、$Y\sim\mathcal E(\mu)$ とする。$E(X\mid X< Y)$ を求めよ。

$$
\begin{aligned} &f_{Y>X}(x,y)=\frac{f(x,y)}{\iint_{x< y}f(x,y)\,dx\,dy},\\ &\iint_{x< y}f(x,y)\,dx\,dy=\int_0^\infty dx\int_x^\infty\lambda e^{-\lambda x}\mu e^{-\mu y}\,dy=\int_0^\infty e^{-\mu x}\lambda e^{-\lambda x}\,dx=\frac{\lambda}{\lambda+\mu}, \end{aligned}
$$

よって $f_{Y>X}(x,y)=(\lambda+\mu)\mu e^{-\lambda x-\mu y}$、$y>x$。

$$
\begin{aligned} E(X\mid X< Y)&=\int_0^\infty dx\int_x^\infty xf_{Y>X}(x,y)\,dy=\int_0^\infty\!\!\int_x^\infty(\lambda+\mu)\mu xe^{-\lambda x}e^{-\mu y}\,dy\,dx\\ &=\int_0^\infty(\lambda+\mu)xe^{-(\lambda+\mu)x}\,dx=\frac1{\lambda+\mu}\int_0^\infty te^{-t}\,dt=\frac1{\lambda+\mu}. \end{aligned}
$$

**第五章　特性関数と確率の極限定理**

## 5　確率母関数

本節では、確率変数はすべて非負整数値をとる離散確率変数とする。

確率変数 $X$ と $s\in[-1,1]$ に対し、確率変数 $s^X$ の絶対値は $|s^X|\le1$ ［$0^0=1$ と定義する］であり、次を定義できる

$$
g(s)=E(s^X)=\sum_{j=0}^\infty s^jP(X=j),\qquad s\in[-1,1].
$$

> **【Def 1.1】**
>
> 次の
>
> $$g(s)=E(s^X)=\sum_{j=0}^\infty s^jP(X=j),\qquad s\in[-1,1]$$
>
> を $X$ の**確率母関数**（probability generating function）といい、略して<u>母関数</u>という。
>

$g(s)$ は $[-1,1]$ で<u>絶対収束</u>する（easy to prove）ので、次の性質が得られる：

> **【Thm 1.1】**
>
> $g(s)$ が $X$ の母関数ならば：
>
> 1.  $P(X=k)=\dfrac1{k!}g^{(k)}(0)$、$k=0,1,\dots$；
>
> 2.  $EX=g'(1)$；
>
> 3.  $EX<\infty$ ならば、$\operatorname{var}(X)=g''(1)+g'(1)-(g'(1))^2$；
>
> 4.  $X_1,\dots,X_n$ が互いに独立で、$g_i(s)=Es^{X_i}$ が $X_i$ の母関数ならば、$Y=X_1+\dots+X_n$ の母関数は
>
> $$g_Y(s)=g_1(s)g_2(s)\cdots g_n(s),\qquad s\in[-1,1].$$
>

*証明.* (1) easy to prove!

\(2\) $g'(1)=\sum_{j=0}^\infty jP(X=j)=EX$。

\(3\) $g''(1)=\sum_{j=0}^\infty j(j-1)P(X=j)=EX^2-EX$、$\operatorname{var}(X)=EX^2-(EX)^2=g''(1)+g'(1)-(g'(1))^2$。

\(4\) $g_Y(s)=Es^Y=Es^{X_1}s^{X_2}\cdots s^{X_n}=Es^{X_1}\cdots Es^{X_n}=g_1(s)\cdots g_n(s)$。 $\square$

結論 (1) は、母関数と確率分布が互いに一意に決まることを示している。

以下は代表的な分布の母関数である。

**例 1** 1.1　 $X\sim B(n,p)$、$P(X=k)=C_n^kp^k(1-p)^{n-k}$ ならば、

$$
g(s)=\sum_{j=0}^\infty s^jP(X=j)=\sum_{j=0}^ns^jC_n^jp^j(1-p)^{n-j}=\sum_{j=0}^nC_n^j(ps)^jq^{n-j}=(q+sp)^n .
$$

さらに、$X_1,\dots,X_m$ が互いに独立で、$X_i\sim B(n_i,p)$ ならば、$Y=X_1+\dots+X_m$ に対して

$$
g_Y(s)=(q+sp)^{n_1}(q+sp)^{n_2}\cdots(q+sp)^{n_m}\overset{N=n_1+\dots+n_m}{=}(q+sp)^N .
$$

**例 2** 1.2　 $X\sim P(\lambda)$ ならば、$P(X=k)=\dfrac{\lambda^k}{k!}e^{-\lambda}$ であり、したがって

$$
g(s)=\sum_{j=0}^\infty s^j\frac{\lambda^j}{j!}e^{-\lambda}=\sum_{j=0}^\infty\frac{(s\lambda)^j}{j!}e^{-s\lambda}e^{(s-1)\lambda}=e^{\lambda(s-1)} .
$$

さらに、$X_1,\dots,X_m$ が互いに独立で、$X_i\sim P(\lambda_i)$ ならば、$Y=X_1+\dots+X_m$ に対して、

$$
g_Y(s)=e^{(\lambda_1+\dots+\lambda_m)(s-1)}\overset{\Lambda=\lambda_1+\dots+\lambda_m}{=}e^{\Lambda(s-1)} .
$$

**例 3** 1.3　 幾何分布 $P(X=j)=pq^{j-1}$、$j=1,2,\dots$ ならば、

$$
g(s)=\sum_{j=1}^\infty s^jpq^{j-1}=\frac pq\sum_{j=1}^\infty(qs)^j=\frac pq\cdot\frac{qs}{1-qs}=\frac{ps}{1-qs} .
$$

さらに、$X_1,\dots,X_m$ が互いに独立で、$X_i\sim G(p)$ ならば、$Y=X_1+\dots+X_m$ に対して、 $g_Y(s)=\Big(\dfrac{ps}{1-qs}\Big)^m$。

$g_Y(s)=\Big(\dfrac{ps}{1-qs}\Big)^m$ をテイラー展開すると、

$$
g_m(s)=(sp)^m\sum_{j=0}^\infty\frac{m(m+1)\cdots(m+j-1)}{j!}(sq)^j =(sp)^m\sum_{j=0}^\infty C_{m+j-1}^{m-1}(sq)^j=\sum_{k=m}^\infty C_{k-1}^{m-1}p^mq^{k-m}s^k ,
$$

が得られ、**パスカル分布**（Pascal distribution）

$$
P(S_m=k)=C_{k-1}^{m-1}p^mq^{k-m},
$$

が得られる。

$S_m$ は、一回ごとの命中確率が $p$ のとき、第 $m$ 回目の命中が起こるまでの射撃の総回数である。

**例 4** 1.4　 サイコロを三つ振って、目の和が 9 になる確率は？ $X_i$ を第 $i$ 個のサイコロの目とし、$Y=X_1+X_2+X_3$ とする。 $g_1(s)=\frac16(s+s^2+\dots+s^6)=g_2(s)=g_3(s)$。

$$
g_Y(s)=g_1(s)g_2(s)g_3(s)=\frac1{6^3}(s+\dots+s^6)^3=\frac{s^3}{6^3}\frac{(1-s^6)^3}{(1-s)^3} =\frac1{6^3}s^3(1-3s^6+3s^{12}-s^{18})\sum_{k=0}^\infty C_{k+2}^2s^k .
$$

Taylor 展開：

$$
\frac1{(1-s)^3}=\frac1{2!}\frac{d^2}{ds^2}\Big(\frac1{1-s}\Big)=\frac1{2!}\frac{d^2}{ds^2}\Big(\sum_{j=0}^\infty s^j\Big)=\sum_{j=0}^\infty\frac{(j+1)(j+2)}{2!}s^j=\sum_{k=0}^\infty C_{k+2}^2s^k .
$$

$s^9$ の係数は

$$
P(Y=9)=\frac1{6^3}\big(C_{6+2}^2-3C_{0+2}^2\big)=\frac{25}{216} .
$$

**練習 5.1** $p=(1-q)\in(0,1)$、対数分布

$$
P(X=k)=-\frac{q^k}{k\ln p},\qquad k=1,2,\dots
$$

その母関数が $g(s)=\dfrac{\ln(1-qs)}{\ln p}$、数学的期待値が $EX=\dfrac{-q}{p\ln p}$ であることを確かめよ。

*証明.*

$$
g(s)=\sum_{j=1}^\infty s^j\cdot\Big(-\frac{q^j}{j\ln p}\Big)=\sum_{j=1}^\infty-\frac{(qs)^j}{j\ln(1-qs)}\cdot\frac{\ln(1-qs)}{\ln p}=\frac{\ln(1-qs)}{\ln p},
$$

$$
EX=g'(1)=-\frac{q}{(1-qs)\ln p}\Big|_{s=1}=-\frac{q}{p\ln p}.
$$

Proven! $\square$

## 6　特性関数

## 6.1　確率変数の特性関数

まず複素数値の確率変数とその数学的期待値を導入する。

> **【Def 2.1】**
>
> $\xi,\eta$ が確率変数ならば、$Z=\xi+i\eta$ を**複素数値確率変数**（complex random variable）といい、$EZ\overset{\text{def}}{=}E\xi+iE\eta$ とする。

次を定義できる

$$
\phi(t)\overset{\text{def}}{=}Ee^{itX}=E\cos(tX)+iE\sin(tX),\qquad t\in\mathbb R.
$$

> **【Def 2.2】**
>
> $\phi(t)$ を $X$ の**特性関数**（characteristic function）といい、$\phi(t)=Ee^{itX}$ である。

> **【Thm 2.1（反転公式）】**
>
> $\phi(t)$ を $X$ の特性関数、$F(x)$ を $X$ の分布関数とし、$F(x)$ が $a,b$ で連続ならば、
>
> $$F(b)-F(a)=\frac1{2\pi}\lim_{T\to\infty}\int_{-T}^{T}\frac{e^{-ita}-e^{-itb}}{it}\phi(t)\,dt .$$
>

特性関数の定義と反転公式から、確率変数の特性関数と分布関数は<u>互いに一意に決まる</u>ことがわかる。

> **【Thm 2.2】**
>
> $\phi(t)=Ee^{itX}$ ならば、
>
> 1.  $\phi(0)=1$、$|\phi(t)|\le1$、$\phi(-t)=\overline{\phi(t)}$；
>
> 2.  $\phi(t)$ は $(-\infty,\infty)$ で一様連続である；
>
> 3.  $\exists\,EX^k$ ならば、$\phi^{(k)}(t)=i^kE(X^ke^{itX})$、$\phi^{(k)}(0)=i^kEX^k$；
>
> 4.  非負定値性：$\forall a_1,\dots,a_n\in\mathbb C$ に対し、二次形式 $\sum_{k=1}^n\sum_{j=1}^n\phi(t_k-t_j)a_k\bar a_j\ge0$ であり、 $A_{kj}=\phi(t_k-t_j)$ とすると、$A$ は半正定値行列である；
>
> 5.  $X_i$ が特性関数 $\phi_i(t)$ をもち、$X_1,\dots,X_n$ が互いに独立ならば、$Y=X_1+\dots+X_n$ の特性関数は $\phi_Y(t)=\phi_1(t)\phi_2(t)\cdots\phi_n(t)$ である。

*証明.* (1) easy to prove!

\(2\) $\forall\varepsilon>0$、$\exists M>0$ s.t.

$$
2\int_{|x|>M}f(x)\,dx<\frac\varepsilon2 .
$$

<u>この $M$ に対して</u>、$\delta>0$ s.t. $\forall|x|\le\delta$ に対し $|e^{ixM}-1|<\dfrac\varepsilon2$ が成り立つ （$\forall|s-t|\le\delta$ に対し $|e^{-i(s-t)M}-1|<\frac\varepsilon2$；また $M$ を $M$ の絶対値より小さい数にとっても上式は成り立つ。）

したがって $|s-t|\le\delta$ でありさえすれば、

$$
\begin{aligned} |\phi(t)-\phi(s)|&=|E(e^{itX}-e^{isX})|=\Big|\int_{-\infty}^{\infty}(e^{itx}-e^{isx})f(x)\,dx\Big| \le\int_{-\infty}^{\infty}|e^{itx}-e^{isx}|f(x)\,dx\\ &=\int_{|x|\le M}|e^{i(t-s)x}-1|f(x)\,dx+\int_{|x|>M}|e^{i(t-s)x}-1|f(x)\,dx\\ &\le2\int_{|x|>M}f(x)\,dx+|e^{-i(s-t)x}-1| \le\frac\varepsilon2+\frac\varepsilon2=\varepsilon , \end{aligned}
$$

ここで $|e^{itx}-e^{isx}|=\Big|\dfrac{e^{itx}-e^{isx}}{e^{isx}}\Big|=|e^{i(t-s)x}-1|$。 以上より、$\forall\varepsilon>0$、$\exists\,\delta>0$ s.t. $\forall|s-t|<\delta$、$|\phi(t)-\phi(s)|<\varepsilon$。

\(3\) $E|X^k|=\int_{-\infty}^{\infty}|x^k|f(x)\,dx<\infty$ より、以下の演算が成り立つ：

$$
\phi^{(k)}(t)=\frac{d^k}{dt^k}\Big(\int_{-\infty}^{\infty}e^{itx}f(x)\,dx\Big)=\int_{-\infty}^{\infty}\frac{d^k}{dt^k}e^{itx}f(x)\,dx =i^k\int_{-\infty}^{\infty}x^ke^{itx}f(x)\,dx=i^kE(X^ke^{itX}).
$$

\(4\) $\forall$ 複素ベクトル $\boldsymbol a=(a_1,\dots,a_n)$ に対し、

$$
\begin{aligned} \sum_{k=1}^n\sum_{j=1}^n\phi(t_k-t_j)a_k\bar a_j&=E\Big(\sum_{k=1}^n\sum_{j=1}^ne^{i(t_k-t_j)X}a_k\bar a_j\Big)\\ &=E\Big(\sum_{k=1}^ne^{it_kX}a_k\overline{\sum_{j=1}^ne^{it_jX}a_j}\Big)=E\Big|\sum_{k=1}^na_ke^{it_kX}\Big|^2\ge0 . \end{aligned}
$$

\(5\) $X,Y$ が独立ならば、

$$
\begin{aligned} Ee^{it(X+Y)}&=E(e^{itX}e^{itY})=\int_{\mathbb R^2}e^{itx}e^{ity}f_X(x)f_Y(y)\,dx\,dy\\ &=\int_{-\infty}^{\infty}e^{itx}f_X(x)\,dx\int_{-\infty}^{+\infty}e^{ity}f_Y(y)\,dy=Ee^{itX}\cdot Ee^{itY}, \end{aligned}
$$

帰納法により $\Rightarrow$ Proven! $\square$

**代表的な分布の特性関数**

**例 1** 2.1　 $X\sim B(n,p)$ ならば、 $\phi(t)=Ee^{itX}=\sum_{j=0}^ne^{itj}C_n^jp^jq^{n-j}=(pe^{it}+q)^n$。

**例 2** 2.2　 $X\sim P(\lambda)$ ならば、

$$
\phi(t)=\sum_{j=0}^\infty e^{itj}\frac{\lambda^j}{j!}e^{-\lambda}=\sum_{j=0}^\infty\frac{(\lambda e^{it})^j}{j!}e^{-\lambda}=e^{\lambda(e^{it}-1)} .
$$

**例 3** 2.3　 $X\sim G(p)$ ならば、 $\phi(t)=\sum_{j=1}^\infty e^{itj}pq^{j-1}=\dfrac{pe^{it}}{1-qe^{it}}$。

**例 4** 2.4　 $X\sim N(\mu,\sigma^2)$ ならば、

$$
\begin{aligned} \phi(t)=Ee^{itX}&=\int_{-\infty}^\infty e^{itx}\frac1{\sqrt{2\pi}\sigma}e^{-\frac{(x-\mu)^2}{2\sigma^2}}\,dx =\int_{-\infty}^\infty\frac1{\sqrt{2\pi}\sigma}e^{-\frac{x^2-2(\mu+it\sigma^2)x+(\mu+it\sigma^2)^2+t^2\sigma^4-i2\mu\sigma^2t}{2\sigma^2}}\,dx\\ &=\exp\Big(i\mu t-\frac12\sigma^2t^2\Big). \end{aligned}
$$

$X\sim N(0,1)$ のとき、$\phi(t)=\exp(-\frac{t^2}2)$。

$X_1,\dots,X_m$ が互いに独立で、$X_j\sim N(\mu_j,\sigma_j^2)$ ならば、$Y=X_1+\dots+X_m$ に対して、

$$
\phi_Y(t)=\phi_{X_1}(t)\cdots\phi_{X_m}(t)=\prod_{j=1}^m\exp\Big(i\mu_jt-\frac12\sigma_j^2t^2\Big) =\exp\Big[i\Big(\sum_{j=1}^m\mu_j\Big)t-\frac12\Big(\sum_{j=1}^m\sigma_j^2\Big)t^2\Big],
$$

よって $Y\sim N\Big(\sum_{j=1}^m\mu_j,\ \sum_{j=1}^m\sigma_j^2\Big)$。

特性関数の<u>連続性定理</u>を紹介するために、確率変数の分布収束を導入する。

> **【Def 2.3】**
>
> $X$ が分布関数 $F(x)$、$X_n$ が分布関数 $F_n(x)$ をもつとする。$x$ が $F(x)$ の連続点であるとき常に $\lim_{n\to\infty}F_n(x)=F(x)$ ならば、 $X_n$ は $X$ に**分布収束する**（convergence in distribution）といい、$X_n\xrightarrow{d}X$ と書く； あるいは同値に、$F_n$ は $F$ に**弱収束する**（weak convergence）といい、$F_n\xrightarrow{w}F$ と書く。

ここでの分布収束とは

$$
P(a< X_n\le b)=F_n(b)-F_n(a)\to P(a< X\le b),
$$

を指す。したがって十分大きい $n$ に対しては、$X$ の分布で $X_n$ の分布を近似できる。

> **【Thm 2.3（連続性定理）】**
>
> $X_n$ が特性関数 $\phi_n(t)$、$X$ が特性関数 $\phi(t)$ をもつとき、$X_n$ が $X$ に分布収束するための必要十分条件は
>
> $$\forall t,\quad\lim_{n\to\infty}\phi_n(t)=\phi(t).$$
>

## 6.2　確率ベクトルの特性関数

$\boldsymbol X=(X_1,\dots,X_n)$ が確率ベクトルのとき、$\boldsymbol X$ の特性関数を次のように定義する

$$
\phi(\boldsymbol t)=E\exp(i\boldsymbol t\boldsymbol X^{\mathsf T}),\qquad\boldsymbol t=(t_1,\dots,t_n)\in\mathbb R^n .
$$

> **【Thm 2.4】**
>
> $\phi(\boldsymbol t)$ を $\boldsymbol X$ の特性関数、$\phi_j(t)$ を $X_j$ の特性関数とすると、
>
> 1.  （反転公式）$\phi(\boldsymbol t)$ と $\boldsymbol X$ の同時分布は互いに一意に定まる；
>
> 2.  $X_1,\dots,X_n$ が互いに独立であるための必要十分条件は $\phi(\boldsymbol t)=\phi_1(t_1)\cdots\phi_n(t_n)$ である；
>
> 3.  （連続性定理）$m\to\infty$ のとき、$\boldsymbol X_m$ の特性関数 $\phi_m(\boldsymbol t)$ が $\boldsymbol t=0$ で連続な関数 $g(\boldsymbol t)$ に収束するならば、 $g(\boldsymbol t)$ はある確率ベクトル $\boldsymbol Y$ の特性関数であり、かつ $\forall\boldsymbol a\in\mathbb R^n$ に対して $\boldsymbol a\boldsymbol X_m^{\mathsf T}\xrightarrow{d}\boldsymbol a\boldsymbol Y^{\mathsf T}$ である。

**練習 5.2**

\(2\) $X\sim\mathcal U(a,b)$、 $\phi(t)=Ee^{itX}=\displaystyle\int_a^be^{itx}\frac1{b-a}\,dx=\frac{e^{ibt}-e^{iat}}{it(b-a)}$。

\(3\) $X\sim\mathcal E(\lambda)$、 $\phi(t)=\displaystyle\int_0^\infty e^{itx}\lambda e^{-\lambda x}\,dx=\frac{\lambda}{\lambda-it}=\Big(1-\frac{it}{\lambda}\Big)^{-1}$。
## 7　多変量正規分布

本節ではベクトルはすべて列ベクトルとして定義する。

> **【Def 3.1】**
>
> $\boldsymbol\mu=\begin{pmatrix}\mu_1\\ \vdots\\ \mu_n\end{pmatrix}\in\mathbb R^n$ とし、$B$ を $n\times m$ の定数行列、$\varepsilon_1,\dots,\varepsilon_m$ を互いに独立で $N(0,1)$ に従う確率変数とする。このとき
> 
> $$\boldsymbol X=\boldsymbol\mu+B\boldsymbol\varepsilon,$$
>
> であるならば、$\boldsymbol X$ は $n$ 変量**正規分布**（multivariate normal distribution）に従うといい、$\boldsymbol X\sim N(\boldsymbol\mu,BB^{\mathsf T})$ と書く。 特に $BB^{\mathsf T}$ が退化しているとき、対応する正規分布を**退化した正規分布**（degenerate normal distribution）という。
>

$\boldsymbol\varepsilon$ の共分散行列 $E(\boldsymbol\varepsilon\boldsymbol\varepsilon^{\mathsf T})$ は単位行列 $I$ であるから、

$$
\begin{aligned} &E\boldsymbol X=\boldsymbol\mu+BE\boldsymbol\varepsilon=\boldsymbol\mu,\\ &\Sigma\overset{\text{def}}{=}E\big((\boldsymbol X-\boldsymbol\mu)(\boldsymbol X-\boldsymbol\mu)^{\mathsf T}\big) =E(B\boldsymbol\varepsilon\boldsymbol\varepsilon^{\mathsf T}B^{\mathsf T})=BE(\boldsymbol\varepsilon\boldsymbol\varepsilon^{\mathsf T})B^{\mathsf T}=BIB^{\mathsf T}=BB^{\mathsf T}. \end{aligned}
$$

$\Sigma=0$ ならば $\operatorname{var}(X_j)=0$（$j=1,2,\dots,n$）となり、$\boldsymbol X=\boldsymbol\mu$ a.s. である。

$\varepsilon_j$ の特性関数は $E[\exp(it\varepsilon_j)]=\exp(-\frac{t^2}2)$、$t\in\mathbb R$ であるから、確率ベクトル $\boldsymbol\varepsilon=(\varepsilon_1,\dots,\varepsilon_m)^{\mathsf T}$ の特性関数は

$$
\phi_{\boldsymbol\varepsilon}(\boldsymbol t)=E\exp(i\boldsymbol t^{\mathsf T}\boldsymbol\varepsilon)=\prod_{j=1}^m\exp\Big(-\frac{t_j^2}2\Big)=\exp\Big(-\frac{\boldsymbol t^{\mathsf T}\boldsymbol t}2\Big).
$$

したがって $\boldsymbol X$ の特性関数は

$$
\begin{aligned} \phi_{\boldsymbol X}(\boldsymbol t)&=E\exp(i\boldsymbol t^{\mathsf T}\boldsymbol X)=E\exp(i\boldsymbol t^{\mathsf T}\boldsymbol\mu+i\boldsymbol t^{\mathsf T}B\boldsymbol\varepsilon) =\exp(i\boldsymbol t^{\mathsf T}\boldsymbol\mu)\,E\exp\big(i(B^{\mathsf T}\boldsymbol t)^{\mathsf T}\boldsymbol\varepsilon\big)\\ &=\exp(i\boldsymbol t^{\mathsf T}\boldsymbol\mu)\exp\Big(-\frac12(B^{\mathsf T}\boldsymbol t)^{\mathsf T}(B^{\mathsf T}\boldsymbol t)\Big) =\exp\Big(i\boldsymbol t^{\mathsf T}\underset{(\boldsymbol\mu)}{\boldsymbol\mu}-\frac12\boldsymbol t^{\mathsf T}\underset{(\Sigma)}{\Sigma}\boldsymbol t\Big). \end{aligned}
$$

つまり $\boldsymbol X$ の期待値と共分散行列が $\boldsymbol X$ の特性関数を一意に決める。 $\phi(\boldsymbol t)$ と $\boldsymbol X$ の同時分布は互いに一意に定まるから、$\boldsymbol X$ の分布は $\boldsymbol\mu,\Sigma$ によって一意に決まる。

$$
(\boldsymbol\mu,\Sigma)\Rightarrow\phi_{\boldsymbol X}(\boldsymbol t)\iff F_{\boldsymbol X}(\boldsymbol x).
$$

実際には次が示せる。$\boldsymbol Z$ の特性関数が $\phi(\boldsymbol t)=\exp\big(i\boldsymbol t^{\mathsf T}\boldsymbol\mu-\frac12\boldsymbol t^{\mathsf T}\Sigma\boldsymbol t\big)$ であるならば、$\boldsymbol Z$ は常に $\boldsymbol Z=\boldsymbol\mu+B\boldsymbol\varepsilon$ と表せる。

Q：確率ベクトルが正規分布に従うかどうかは、どう判定するのか。

> **【Thm 3.1】**
> 
> $$\boldsymbol X=(X_1,\dots,X_n)^{\mathsf T}\sim N(\boldsymbol\mu,\Sigma)\iff\forall\boldsymbol a\in\mathbb R^n,\ Y\overset{\text{def}}{=}\boldsymbol a^{\mathsf T}\boldsymbol X\sim N(\boldsymbol a^{\mathsf T}\boldsymbol\mu,\ \boldsymbol a^{\mathsf T}\Sigma\boldsymbol a).$$
>

*証明.* 「$\Rightarrow$」：easy to prove（容易に示せる）。 「$\Leftarrow$」：このとき

$$
\phi_Y(t)=E\exp[i(t\boldsymbol a^{\mathsf T})\boldsymbol X]=\exp\Big[i(t\boldsymbol a^{\mathsf T}\boldsymbol\mu)-\frac12t^2(\boldsymbol a^{\mathsf T}\Sigma\boldsymbol a)\Big].
$$

$t=1$ とおくと

$$
E\exp(i\boldsymbol a^{\mathsf T}\boldsymbol X)=\exp\Big(i\boldsymbol a^{\mathsf T}\boldsymbol\mu-\frac12\boldsymbol a^{\mathsf T}\Sigma\boldsymbol a\Big) \iff E\exp(i\boldsymbol t^{\mathsf T}\boldsymbol X)=\exp\Big(i\boldsymbol t^{\mathsf T}\boldsymbol\mu-\frac12\boldsymbol t^{\mathsf T}\Sigma\boldsymbol t\Big).
$$

よって $\boldsymbol X$ の特性関数は $\exp\big(i\boldsymbol t^{\mathsf T}\boldsymbol\mu-\frac12\boldsymbol t^{\mathsf T}\Sigma\boldsymbol t\big)$ である。 特性関数と分布は互いに一意に決まるから、$\boldsymbol X\sim N(\boldsymbol\mu,\Sigma)$ である。 $\square$

**例 1** 3.1（生乳は水で薄められているか）　 16 個の試料について氷点を測定する。1 回の測定の標準偏差は $0.007\,{}^\circ\mathrm C$、天然の牛乳の氷点は $-0.545\,{}^\circ\mathrm C$ であることが分かっている。 水で薄められていないとき、16 個の試料の平均氷点が $-0.54\,{}^\circ\mathrm C$ より高くなる確率を求めよ。

*解.* $n=16$ とし、$X_i$ を第 $i$ 試料の氷点とする。水で薄められていなければ、$X_i$ は独立同分布で、

$$
X_i\sim N(\mu,\sigma^2),\qquad \mu=-0.545,\quad \sigma^2=(0.007)^2 .
$$

$\overline{X}_n=\dfrac1n\sum_{i=1}^nX_i$ とおくと、

$$
\overline{X}_n\sim N\Big(\mu,\frac{\sigma^2}{n}\Big),\qquad P(\overline{X}_n\ge-0.54)=0.0021 .
$$

> **【Def 3.2（確率ベクトルの独立性）】**
>
> $n$ 次元確率ベクトル $\boldsymbol X_1$ と $m$ 次元確率ベクトル $\boldsymbol X_2$ が**互いに独立**（independent）であるとは、$\mathbb R^n$ の任意の（可測）部分集合 $C$ と $\mathbb R^m$ の任意の可測部分集合 $D$ に対して
> 
> $$P(\boldsymbol X_1\in C,\ \boldsymbol X_2\in D)=P(\boldsymbol X_1\in C)\,P(\boldsymbol X_2\in D).$$
>
> が成り立つことをいう。
>

確率ベクトル $\begin{pmatrix}\boldsymbol X_1\\ \boldsymbol X_2\end{pmatrix}$ について、次が成り立つ。

> **【Thm 3.2】**
>
> 以下の各条件は互いに同値である。
>
> 1.  $\boldsymbol X_1$ と $\boldsymbol X_2$ は互いに独立である。
>
> 2.  $\phi(\boldsymbol t_1,\boldsymbol t_2)=\phi_1(\boldsymbol t_1)\,\phi_2(\boldsymbol t_2)$、$\forall(\boldsymbol t_1,\boldsymbol t_2)\in\mathbb R^{n+m}$。
>
> 3.  $f(\boldsymbol x_1,\boldsymbol x_2)=f_1(\boldsymbol x_1)\,f_2(\boldsymbol x_2)$、$\forall(\boldsymbol x_1,\boldsymbol x_2)\in\mathbb R^{n+m}$。
>
> 4.  $F(\boldsymbol x_1,\boldsymbol x_2)=F_1(\boldsymbol x_1)\,F_2(\boldsymbol x_2)$、$\forall(\boldsymbol x_1,\boldsymbol x_2)\in\mathbb R^{n+m}$。

以下に多変量正規分布のよく使う性質を挙げる。

> **【Property 1】**
>
> $\boldsymbol X\sim N(\boldsymbol\mu,\Sigma)$ ならば、$\boldsymbol Y=\boldsymbol b+A\boldsymbol X\sim N(\boldsymbol b+A\boldsymbol\mu,\ A\Sigma A^{\mathsf T})$ である。

*証明.* $\boldsymbol Y=\boldsymbol b+A\boldsymbol X=(\boldsymbol b+A\boldsymbol\mu)+(AB\boldsymbol\varepsilon)$ より従う（$AB(AB)^{\mathsf T}=A\Sigma A^{\mathsf T}$）。 $\square$

> **【Property 2】**
>
> $\boldsymbol X\sim N(\boldsymbol\mu,\Sigma)$ とする。もし
> 
> $$\boldsymbol X=\begin{pmatrix}\boldsymbol X_1\\ \boldsymbol X_2\end{pmatrix},\qquad \boldsymbol\mu=\begin{pmatrix}\boldsymbol\mu_1\\ \boldsymbol\mu_2\end{pmatrix},\qquad \Sigma=\begin{pmatrix}\Sigma_{11}&0\\0&\Sigma_{22}\end{pmatrix}\quad\text{（行・列の数が対応）},$$
>
> ならば、$\boldsymbol X_1$ と $\boldsymbol X_2$ は互いに独立で、$\boldsymbol X_1\sim N(\boldsymbol\mu_1,\Sigma_{11})$、$\boldsymbol X_2\sim N(\boldsymbol\mu_2,\Sigma_{22})$ である。
>

*証明.*

$$
\begin{aligned} \phi(\boldsymbol t)=\phi(\boldsymbol t_1,\boldsymbol t_2) &=\exp\Big[i\boldsymbol t^{\mathsf T}\boldsymbol\mu-\tfrac12\boldsymbol t^{\mathsf T}\Sigma\boldsymbol t\Big]\\ &=\exp\Big[i\boldsymbol t_1^{\mathsf T}\boldsymbol\mu_1+i\boldsymbol t_2^{\mathsf T}\boldsymbol\mu_2-\tfrac12\boldsymbol t_1^{\mathsf T}\Sigma_{11}\boldsymbol t_1-\tfrac12\boldsymbol t_2^{\mathsf T}\Sigma_{22}\boldsymbol t_2\Big]\\ &=\phi_1(\boldsymbol t_1)\,\phi_2(\boldsymbol t_2), \end{aligned}
$$

Thm 3.2 より示された。 $\square$

> **【Property 3】**
>
> $\boldsymbol X\sim N(\boldsymbol\mu,\Sigma)$ ならば、$X_1,\dots,X_n$ が互いに独立 $\iff$ $\Sigma=\operatorname{diag}(\sigma_1^2,\dots,\sigma_n^2)$ である。

*証明.* $\phi(\boldsymbol t)=\phi_1(t_1)\cdots\phi_n(t_n)$ を示せばよい。 $\square$

> **【Property 4】**
>
> $BB^{\mathsf T}=\Sigma$ が正定値のとき、$\boldsymbol X$ は連続型の確率ベクトルであり、同時密度は
> 
> $$f(\boldsymbol x)=\frac{1}{(\sqrt{2\pi})^n\sqrt{\det\Sigma}}\exp\Big[-\frac12(\boldsymbol x-\boldsymbol\mu)^{\mathsf T}\Sigma^{-1}(\boldsymbol x-\boldsymbol\mu)\Big].$$
>

*証明.* $\boldsymbol X=\boldsymbol\mu+B\boldsymbol\varepsilon\sim N(\boldsymbol\mu,\Sigma)$、$\Sigma=BB^{\mathsf T}$ である。

$B$ が正方行列でないときは、$\Sigma$ が正定値であるから、可逆な正方行列 $A$ が存在して $\Sigma=AA^{\mathsf T}$ となる。このとき $\boldsymbol\eta=A^{-1}B\boldsymbol\varepsilon$ は多変量正規分布に従い、

$$
E\boldsymbol\eta=\boldsymbol 0,\qquad E(\boldsymbol\eta\boldsymbol\eta^{\mathsf T})=A^{-1}B(A^{-1}B)^{\mathsf T}=I,
$$

したがって $\boldsymbol\eta\sim N(\boldsymbol 0,I)$ であり、$\boldsymbol X=\boldsymbol\mu+A\boldsymbol\eta$ となる。よって $B$ が正方行列の場合だけを示せばよい。

$\boldsymbol X=\boldsymbol\mu+B\boldsymbol\varepsilon$（$B$ は正方行列）とすると、$\det\Sigma=[\det B]^2$ である。$\boldsymbol\varepsilon$ の同時密度は $\dfrac{1}{(\sqrt{2\pi})^n}\exp\big(-\tfrac12\boldsymbol t^{\mathsf T}\boldsymbol t\big)$ である。このとき

$$
\{\boldsymbol X=\boldsymbol x\}=\{\boldsymbol\varepsilon=B^{-1}(\boldsymbol x-\boldsymbol\mu)\},
$$

$\boldsymbol t=B^{-1}(\boldsymbol x-\boldsymbol\mu)$ は $D=\mathbb R^n$ から $D_1=\mathbb R^n$ への可逆変換で、

$$
\Big|\frac{\partial\boldsymbol t}{\partial\boldsymbol x}\Big|=|\det B^{-1}|=\frac{1}{\sqrt{\det\Sigma}}>0 .
$$

したがって

$$
f(\boldsymbol x)=f_{\boldsymbol\varepsilon}\big(B^{-1}(\boldsymbol x-\boldsymbol\mu)\big)\Big|\frac{\partial\boldsymbol t}{\partial\boldsymbol x}\Big| =\frac{1}{(\sqrt{2\pi})^n\sqrt{\det\Sigma}}\exp\Big[-\frac12(\boldsymbol x-\boldsymbol\mu)^{\mathsf T}\Sigma^{-1}(\boldsymbol x-\boldsymbol\mu)\Big].
$$

$\square$

> **【Property 5（条件付き分布）】**
>
> $\boldsymbol X\sim N(\boldsymbol\mu,\Sigma)$、$\det\Sigma>0$ とし、次のようにブロックに分ける。
> 
> $$\boldsymbol X=\begin{pmatrix}\boldsymbol X_1\\ \boldsymbol X_2\end{pmatrix},\qquad \boldsymbol\mu=\begin{pmatrix}\boldsymbol\mu_1\\ \boldsymbol\mu_2\end{pmatrix},\qquad \Sigma=\begin{pmatrix}\Sigma_{11}&\Sigma_{12}\\ \Sigma_{21}&\Sigma_{22}\end{pmatrix},$$
>
> このとき、条件 $\boldsymbol X_1=\boldsymbol x_1$ の下で $\boldsymbol X_2$ は多変量正規分布
> 
> $$N\big(\boldsymbol\mu_2+\Sigma_{21}\Sigma_{11}^{-1}(\boldsymbol x_1-\boldsymbol\mu_1),\ \Sigma_{22}-\Sigma_{21}\Sigma_{11}^{-1}\Sigma_{12}\big).$$
>
> に従う。

*証明.* $\boldsymbol Y_1=\boldsymbol X_1-\boldsymbol\mu_1$、$\boldsymbol Y_2=\boldsymbol X_2-\boldsymbol\mu_2$ を導入する。行列 $C$ を求め、$\boldsymbol Y_1$ と $\boldsymbol Z_2=C\boldsymbol Y_1+\boldsymbol Y_2$ が独立になるようにする。Property 2 より、

$$
E\big[(C\boldsymbol Y_1+\boldsymbol Y_2)\boldsymbol Y_1^{\mathsf T}\big]=C\Sigma_{11}+\Sigma_{21}=0,\qquad\text{ならば}\quad C=-\Sigma_{21}\Sigma_{11}^{-1}.
$$

共分散行列は $E[(\boldsymbol X-\boldsymbol\mu)(\boldsymbol X-\boldsymbol\mu)^{\mathsf T}]=\Sigma$ に等しい。$\boldsymbol X,\boldsymbol\mu$ をブロックに分けて書けば $\Sigma$ のブロック表示が得られ、各ブロックが求まる。Property 2 より、$\boldsymbol X_1,\boldsymbol X_2$ が独立であるためには $\Sigma$ がブロック対角行列であることが必要である。

$$
\begin{aligned} \Sigma&=E\left[\begin{pmatrix}\boldsymbol X_1-\boldsymbol\mu_1\\ \boldsymbol X_2-\boldsymbol\mu_2\end{pmatrix}\big((\boldsymbol X_1-\boldsymbol\mu_1)^{\mathsf T}\ \ (\boldsymbol X_2-\boldsymbol\mu_2)^{\mathsf T}\big)\right]\\ &=E\begin{pmatrix}\boldsymbol Y_1\boldsymbol Y_1^{\mathsf T}&\boldsymbol Y_1\boldsymbol Y_2^{\mathsf T}\\ \boldsymbol Y_2\boldsymbol Y_1^{\mathsf T}&\boldsymbol Y_2\boldsymbol Y_2^{\mathsf T}\end{pmatrix} =\begin{pmatrix}E\boldsymbol Y_1\boldsymbol Y_1^{\mathsf T}&E\boldsymbol Y_1\boldsymbol Y_2^{\mathsf T}\\ E\boldsymbol Y_2\boldsymbol Y_1^{\mathsf T}&E\boldsymbol Y_2\boldsymbol Y_2^{\mathsf T}\end{pmatrix} =\begin{pmatrix}\Sigma_{11}&\Sigma_{12}\\ \Sigma_{21}&\Sigma_{22}\end{pmatrix}. \end{aligned}
$$

$\boldsymbol X_2=\boldsymbol Y_2+\boldsymbol\mu_2=\boldsymbol Z_2-C\boldsymbol Y_1+\boldsymbol\mu_2$ であるから、

$$
\begin{aligned} P(\boldsymbol X_2\le\boldsymbol x_2\mid\boldsymbol X_1=\boldsymbol x_1) &=P(\boldsymbol Z_2-C\boldsymbol Y_1+\boldsymbol\mu_2\le\boldsymbol x_2\mid\boldsymbol Y_1=\boldsymbol x_1-\boldsymbol\mu_1)\\ &=P\big(\boldsymbol Z_2+\boldsymbol\mu_2-C(\boldsymbol x_1-\boldsymbol\mu_1)\le\boldsymbol x_2\mid\boldsymbol Y_1=\boldsymbol x_1-\boldsymbol\mu_1\big)\\ &=P\big(\boldsymbol Z_2+\boldsymbol\mu_2-C(\boldsymbol x_1-\boldsymbol\mu_1)\le\boldsymbol x_2\big)\qquad\text{（$\boldsymbol Z_2$ 与 $\boldsymbol Y_1$ 独立）}. \end{aligned}
$$

$\boldsymbol X_1=\boldsymbol x_1$ の条件の下で、$\boldsymbol X_2$ は $\boldsymbol\xi=\boldsymbol Z_2+\boldsymbol\mu_2-C(\boldsymbol x_1-\boldsymbol\mu_1)$ と同じ分布に従う。 Property 1 より $\boldsymbol\xi$ も多変量正規分布に従う。

**期待値**（$\boldsymbol X_1=\boldsymbol x_1$ は既知）：

$$
E\boldsymbol\xi=\boldsymbol 0+\boldsymbol\mu_2-C(\boldsymbol x_1-\boldsymbol\mu_1)=\boldsymbol\mu_2+\Sigma_{21}\Sigma_{11}^{-1}(\boldsymbol x_1-\boldsymbol\mu_1).
$$

**共分散行列**：

$$
\begin{aligned} E\big[(\boldsymbol\xi-E\boldsymbol\xi)(\boldsymbol\xi-E\boldsymbol\xi)^{\mathsf T}\big]&=E\big[\boldsymbol Z_2\boldsymbol Z_2^{\mathsf T}\big] =E\big[(C\boldsymbol Y_1+\boldsymbol Y_2)(\boldsymbol Y_1^{\mathsf T}C^{\mathsf T}+\boldsymbol Y_2^{\mathsf T})\big]\\ &=E\big[C\boldsymbol Y_1\boldsymbol Y_1^{\mathsf T}C^{\mathsf T}+C\boldsymbol Y_1\boldsymbol Y_2^{\mathsf T}+\boldsymbol Y_2\boldsymbol Y_1^{\mathsf T}C^{\mathsf T}+\boldsymbol Y_2\boldsymbol Y_2^{\mathsf T}\big]\\ &=C\,E(\boldsymbol Y_1\boldsymbol Y_1^{\mathsf T})C^{\mathsf T}+C\,E(\boldsymbol Y_1\boldsymbol Y_2^{\mathsf T})+E(\boldsymbol Y_2\boldsymbol Y_1^{\mathsf T})C^{\mathsf T}+E(\boldsymbol Y_2\boldsymbol Y_2^{\mathsf T}). \end{aligned}
$$

上のブロック計算の結果を用いると、

$$
\begin{aligned} E\big[(\boldsymbol\xi-E\boldsymbol\xi)(\boldsymbol\xi-E\boldsymbol\xi)^{\mathsf T}\big] &=C\Sigma_{11}C^{\mathsf T}+C\Sigma_{12}+\Sigma_{21}C^{\mathsf T}+\Sigma_{22}\\ &=\Sigma_{21}\Sigma_{11}^{-1}\Sigma_{11}(\Sigma_{11}^{-1})^{\mathsf T}\Sigma_{21}^{\mathsf T}-\Sigma_{21}\Sigma_{11}^{-1}\Sigma_{12}-\Sigma_{21}(\Sigma_{11}^{-1})^{\mathsf T}\Sigma_{21}^{\mathsf T}+\Sigma_{22}\\ &=\Sigma_{21}\Sigma_{11}^{-1}\Sigma_{12}-\Sigma_{21}\Sigma_{11}^{-1}\Sigma_{12}-\Sigma_{21}\Sigma_{11}^{-1}\Sigma_{12}+\Sigma_{22}\\ &=\Sigma_{22}-\Sigma_{21}\Sigma_{11}^{-1}\Sigma_{12}. \end{aligned}
$$

ここでは $\Sigma=\Sigma^{\mathsf T}\Rightarrow\Sigma_{11}=\Sigma_{11}^{\mathsf T}$、$\Sigma_{22}=\Sigma_{22}^{\mathsf T}$、$\Sigma_{12}^{\mathsf T}=\Sigma_{21}$ と、 $\Sigma_{11}^{\mathsf T}(\Sigma_{11}^{-1})^{\mathsf T}=(\Sigma_{11}^{-1}\Sigma_{11})^{\mathsf T}$、$(\Sigma_{11}^{-1})^{\mathsf T}=(\Sigma_{11}^{\mathsf T})^{-1}=\Sigma_{11}^{-1}$ を用いた。

したがって $\boldsymbol X_1=\boldsymbol x_1$ の下で

$$
P(\boldsymbol X_2\le\boldsymbol x_2\mid\boldsymbol X_1=\boldsymbol x_1)=P\big(\boldsymbol Z_2+\boldsymbol\mu_2-C(\boldsymbol x_1-\boldsymbol\mu_1)\le\boldsymbol x_2\big).
$$

また

$$
\begin{aligned}\boldsymbol\xi=\boldsymbol Z_2+\boldsymbol\mu_2-C(\boldsymbol x_1-\boldsymbol\mu_1)&\sim N\big(E\boldsymbol\xi,\ E[(\boldsymbol\xi-E\boldsymbol\xi)(\boldsymbol\xi-E\boldsymbol\xi)^{\mathsf T}]\big)\\ &=N\big(\boldsymbol\mu_2+\Sigma_{21}\Sigma_{11}^{-1}(\boldsymbol x_1-\boldsymbol\mu_1),\ \Sigma_{22}-\Sigma_{21}\Sigma_{11}^{-1}\Sigma_{12}\big),\end{aligned}
$$

であるから、

$$
\boldsymbol X_2\mid\boldsymbol X_1=\boldsymbol x_1\ \sim\ N\big(\boldsymbol\mu_2+\Sigma_{21}\Sigma_{11}^{-1}(\boldsymbol x_1-\boldsymbol\mu_1),\ \Sigma_{22}-\Sigma_{21}\Sigma_{11}^{-1}\Sigma_{12}\big).
$$

Proven! $\boldsymbol X_1=\boldsymbol x_1$ のとき、$\boldsymbol X_2$ は（多変量）正規分布に従う。 $\square$

**例 2** 3.2　 $X_1,X_2,\dots,X_n$ が独立同分布で標準正規分布に従うとき、平方和

$$
\xi_n^2=X_1^2+\dots+X_n^2
$$

の確率密度は

$$
f_n(z)=\frac{1}{2^{n/2}\Gamma(n/2)}\,z^{\frac n2-1}e^{-\frac z2},\qquad z\ge0 .
$$

である。 このとき $\xi_n^2$ は自由度 $n$ の **$\chi^2$ 分布**（chi-squared distribution）に従うといい、実際には $\Gamma(n/2,\,1/2)$ 分布である。 $\Gamma(\alpha,\beta)$：$f(x)=\dfrac{\beta^\alpha}{\Gamma(\alpha)}x^{\alpha-1}e^{-\beta x}$。

*証明.* 積分公式：$B(a,b)=\displaystyle\int_0^1t^{a-1}(1-t)^{b-1}\,dt=\frac{\Gamma(a)\Gamma(b)}{\Gamma(a+b)}$。

帰納法で示す。$n=1$ のとき $\xi_1^2$ の確率密度は（$\varphi(x)=\frac{1}{\sqrt{2\pi}}e^{-x^2/2}$）

$$
f_1(z)=\frac{1}{2\sqrt z}\big(\varphi(\sqrt z)+\varphi(-\sqrt z)\big)=\frac{1}{\sqrt{2\pi z}}e^{-\frac z2}=\frac{1}{2^{1/2}\Gamma(\frac12)}z^{\frac12-1}e^{-\frac z2},
$$

ここで $\Gamma(\frac12)=\displaystyle\int_0^\infty\frac{1}{\sqrt x}e^{-x}\,dx=\sqrt\pi$ である。 よって $n=1$ のとき結論は成り立つ。$n-1$ のとき成り立つと仮定すると、$\xi_n^2=\xi_{n-1}^2+X_n^2$ より、

$$
\begin{aligned} f_n(z)&=\int_0^zf_{n-1}(x)\,f_1(z-x)\,dx\\ &=\int_0^z\frac{1}{2^{\frac{n-1}2}\Gamma(\frac{n-1}2)}x^{\frac{n-1}2-1}e^{-\frac x2}\cdot\frac{1}{2^{\frac12}\Gamma(\frac12)}(z-x)^{\frac12-1}e^{-\frac{z-x}2}\,dx\\ &=\frac{1}{2^{\frac n2}}e^{-\frac z2}\frac{1}{\Gamma(\frac{n-1}2)\Gamma(\frac12)}\int_0^zx^{\frac{n-1}2-1}(z-x)^{\frac12-1}\,dx\\ &=\frac{1}{2^{\frac n2}}e^{-\frac z2}\frac{z^{\frac n2-1}}{\Gamma(\frac{n-1}2)\Gamma(\frac12)}\int_0^1\Big(\frac xz\Big)^{\frac{n-1}2-1}\Big(1-\frac xz\Big)^{\frac12-1}d\frac xz\\ &=\frac{1}{2^{\frac n2}}e^{-\frac z2}\frac{z^{\frac n2-1}}{\Gamma(\frac{n-1}2)\Gamma(\frac12)}\cdot\frac{\Gamma(\frac{n-1}2)\Gamma(\frac12)}{\Gamma(\frac n2)} =\frac{1}{2^{\frac n2}\Gamma(\frac n2)}z^{\frac n2-1}e^{-\frac z2}. \end{aligned}
$$

Proven. $\square$

ここで

$$
\int_0^1t^{a-1}(1-t)^{b-1}\,dt=\frac{\Gamma(a)\Gamma(b)}{\Gamma(a+b)}=\frac{\int_0^\infty x^{a-1}e^{-x}\,dx\int_0^\infty y^{b-1}e^{-y}\,dy}{\int_0^\infty z^{a+b-1}e^{-z}\,dz}.
$$

> **【$\Gamma$ 関数と $B$ 関数】**
> 
> $$\Gamma(\alpha)=\int_0^\infty x^{\alpha-1}e^{-x}\,dx\ \ (\alpha>0),\qquad \alpha\Gamma(\alpha)=\Gamma(\alpha+1),\quad \Gamma(n)=(n-1)!,\quad \Gamma(\tfrac12)=\sqrt\pi,$$
> 
> $$B(a,b)=\int_0^1x^{a-1}(1-x)^{b-1}\,dx\ \ (a,b>0),\qquad B(a,b)=\frac{\Gamma(a)\Gamma(b)}{\Gamma(a+b)}.$$
>

**例 3** 3.3　 $X_1,\dots,X_n$ が独立同分布のとき、$\overline X_n=\dfrac1n\sum_{j=1}^nX_j$ を**標本平均**（sample mean）、$\hat\sigma^2=\dfrac{1}{n-1}\sum_{j=1}^n(X_j-\overline X_n)^2$ を**標本分散**（sample variance）という。$X_i$ が標準正規分布に従うとき、次が成り立つ。

1.  $\overline X_n$ と $\hat\sigma^2$ は独立である。

2.  $(n-1)\hat\sigma^2\sim\chi^2(n-1)$ である。

*証明.* 直交行列

$$
T=\frac{1}{\sqrt n}\begin{pmatrix}1&1&\cdots&1\\ \cdots&\cdots&\cdots&\cdots\\ \cdots&\cdots&\cdots&\cdots\end{pmatrix},
$$

を定義する。すなわち第 1 行が $(1,1,\dots,1)/\sqrt n$ である直交行列で、$T=\begin{pmatrix}\boldsymbol t_1^{\mathsf T}\\ \vdots\\ \boldsymbol t_n^{\mathsf T}\end{pmatrix}$ とする。 $\boldsymbol X=(X_1,\dots,X_n)^{\mathsf T}\sim N(\boldsymbol 0,I)$ であるから、（性質 1 より）

$$
\boldsymbol Y=T\boldsymbol X\sim N(\boldsymbol 0,I)\qquad(\boldsymbol\mu_Y=T\boldsymbol\mu_X=\boldsymbol 0,\ \ \Sigma_Y=T\Sigma_XT^{\mathsf T}=I),
$$

したがって $Y_1,Y_2,\dots,Y_n$ は独立同分布で、いずれも標準正規分布に従う。

$\overline X_n=Y_1/\sqrt n$ と $\sum_{j=1}^nX_j^2=\boldsymbol X^{\mathsf T}\boldsymbol X=\boldsymbol Y^{\mathsf T}\boldsymbol Y=\sum_{j=1}^nY_j^2$ を用いると、

$$
\begin{aligned} (n-1)\hat\sigma^2&=\sum_{j=1}^n(X_j-\overline X_n)^2=\sum_{j=1}^nX_j^2-2\Big[\sum_{j=1}^nX_j\Big]\overline X_n+n\overline X_n^2\\ &=\sum_{j=1}^nX_j^2-n\overline X_n^2=\sum_{j=1}^nY_j^2-Y_1^2=\sum_{j=2}^nY_j^2 \qquad\Big(Y_1=\frac{1}{\sqrt n}\sum_{j=1}^nX_j=\sqrt n\,\overline X_n\Big). \end{aligned}
$$

先に述べたとおり $Y_1,Y_2,\dots,Y_n$ は独立同分布で、いずれも標準正規分布に従うから、$\sum_{j=2}^nY_j^2\sim\chi^2(n-1)$ である。Proven. $\square$

**練習 5.3.**

1.  $\boldsymbol Y\sim N(A\boldsymbol\mu+\boldsymbol a,\ A\Sigma A^{\mathsf T})$。

2.  $Y=(1\ 1\ \cdots\ 1)\boldsymbol X$、$\boldsymbol a=(1,\dots,1)^{\mathsf T}$ とすると、 $Y\sim N(\boldsymbol a^{\mathsf T}\boldsymbol\mu,\ \boldsymbol a^{\mathsf T}\Sigma\boldsymbol a)$ であり、ここで $\boldsymbol a^{\mathsf T}\boldsymbol\mu=\sum_{j=1}^n\mu_j$、$\boldsymbol a^{\mathsf T}\Sigma\boldsymbol a=\sum_{j=1}^n\sum_{k=1}^n\sigma_{jk}$ である。

3.  $\boldsymbol X=\begin{pmatrix}\boldsymbol X_1\\ \boldsymbol X_2\end{pmatrix}$ について、帰納法で示す。置換行列を用いる。

## 8　大数の法則

$n$ 回の独立な反復試行において、

$$
\xi_j=\begin{cases}1,&\text{第 }j\text{ 回目の試行が成功},\\ 0,&\text{第 }j\text{ 回目の試行が失敗},\end{cases}
$$

を導入すると、$S_n=\xi_1+\dots+\xi_n$ は $n$ 回の試行における成功回数である。確率の頻度による定義より、

$$
\lim_{n\to\infty}\frac{S_n}{n}=P(\xi_1=1)=E\xi_1 .
$$

Q：このような結論を数学的にどう証明するのか。

## 8.1　大数の弱法則

まず、確率変数列の確率収束の定義を導入する。確率変数の列 $\{\xi_n\}=\{\xi_1,\xi_2,\dots\}$ を**確率列**（random sequence）という。 Def：$\{\xi_n\}$ が確率列、$\xi$ が確率変数で、$\forall\varepsilon>0$ に対して $\lim_{n\to\infty}P(|\xi_n-\xi|\ge\varepsilon)=0$ が成り立つとき、$\xi_n$ は $\xi$ に確率収束するといい、$\xi_n\xrightarrow{P}\xi$ と書く。$\xi_n\xrightarrow{P}\xi$ は……を意味する。

> **【Def 4.1（確率収束）】**
>
> $\{\xi_n\}$ を確率列、$\xi$ を確率変数とし、$\forall\varepsilon>0$ に対して
> 
> $$\lim_{n\to\infty}P(|\xi_n-\xi|\ge\varepsilon)=0,$$
>
> が成り立つとき、$\xi_n$ は $\xi$ に**確率収束**（convergence in probability）するといい、$\xi_n\xrightarrow{P}\xi$ と書く。
>

$\xi_n\xrightarrow{P}\xi$ とは、$\forall\varepsilon>0$ と $\delta>0$ に対して $\exists n_0$ が存在し、$\forall n\ge n_0$ で

$$
P(|\xi_n-\xi|\ge\varepsilon)\le\delta .
$$

が成り立つことである。

同じことだが、$n\ge n_0$ でありさえすれば $P(|\xi_n-\xi|<\varepsilon)\ge1-\delta$ が成り立つ。 十分大きな $n$ に対して、$\xi_n$ は非常に高い確率で $\xi$ に十分近くなる。

**分布収束**：$\forall x\in\{F(x)\text{ の連続点}\}$ に対して $\lim_{n\to\infty}F_n(x)=F(x)$ が成り立つとき、$X_n$ は $X$ に**分布収束**（convergence in distribution）するといい、$X_n\xrightarrow{d}X$ と書く。 同じことを、$F_n$ が $F$ に**弱収束**（weak convergence）するともいい、$F_n\xrightarrow{w}F$ と書く。

> **【Thm 4.1（Chebyshev の大数の弱法則）】**
>
> 確率列 $\{X_n\}$ の確率変数が互いに無相関で $\operatorname{cov}(X_i,X_j)=0$（$i\neq j$）、かつ $\mu_j=EX_j$、$\operatorname{var}(X_j)\le C$（$j=1,2,\dots$、$C$ は定数。分散は有限で、共通の上界をもつ）であるならば、
> 
> $$\frac1n\sum_{j=1}^n(X_j-\mu_j)\xrightarrow{P}0 .$$
>
> 特に、$\forall j$ で $EX_j=\mu_j=\mu$ のとき、$\dfrac1n\sum_{j=1}^nX_j\xrightarrow{P}\mu$ である。
>

*証明.* $S_n=X_1+\dots+X_n$ を部分和とする。**Markov の不等式**（Markov inequality）

$$
P(|X|\ge\varepsilon)\le\frac{1}{\varepsilon^\alpha}E|X|^\alpha
$$

（証明：$P(|X|\ge\varepsilon)=E\,I[|X|\ge\varepsilon]\le E\dfrac{|X|^\alpha}{\varepsilon^\alpha}=\dfrac{1}{\varepsilon^\alpha}E|X|^\alpha$）より、

$$
\begin{aligned} P\Big(\Big|\frac1n\sum_{j=1}^n(X_j-\mu_j)\Big|\ge\varepsilon\Big) &=P(|S_n-ES_n|\ge n\varepsilon)\le\frac{1}{n^2\varepsilon^2}\operatorname{var}(S_n)\\ &=\frac{1}{n^2\varepsilon^2}\sum_{j=1}^n\operatorname{var}(X_j)\le\frac{1}{n\varepsilon^2}C\to0\qquad(n\to\infty), \end{aligned}
$$

したがって $\dfrac1n\sum_{j=1}^n(X_j-\mu_j)\xrightarrow{P}0$ である。 $\square$

> **【Thm 4.2（Bernoulli の大数の弱法則）】**
>
> $\{X_j\}$ が独立同分布の確率列で $\mu=EX_1$ ならば、$\dfrac1n\sum_{j=1}^nX_j\xrightarrow{P}\mu$ である。

独立な反復試行の回数が十分多ければ、頻度は確率に確率収束する。 $\operatorname{var}(X_1)<\infty$ のとき、Thm 4.2 は Thm 4.1 の系である。$\frac1n\sum_{j=1}^n(X_j-\mu_j)\xrightarrow{P}0$ や $\frac1n\sum_{j=1}^nX_j\xrightarrow{P}\mu$ のような結論を総称して**大数の弱法則**（weak law of large numbers）という。

## 8.2　大数の強法則

$\lim_{n\to\infty}\frac{S_n}{n}=P(\xi_1=1)=E\xi_1$ のような結論を証明するには、さらに大数の強法則を導入する必要がある。

> **【Def 4.2（概収束）】**
>
> $\{\xi_n\}$ を確率列、$\xi$ を確率変数とし、
> 
> $$P\big(\lim_{n\to\infty}\xi_n=\xi\big)=1,$$
>
> が成り立つとき、$\xi_n$ は $\xi$ に**概収束**（almost sure convergence）する、あるいは $\xi$ に**確率 1 で収束**するといい、$\xi_n\to\xi$ a.s.（$\xi_n\xrightarrow{\text{a.s.}}\xi$）と書く。
>

$\xi,\xi_n$（$n=1,2,\dots$）がいずれも確率空間 $(\Omega,\mathcal F,P)$ 上の確率変数であるとき、$\xi_n,\xi$ はいずれも $\Omega$ 上で定義された実数値関数である（確率変数の定義による）。次を定義する。

$$
\Omega_0=\{\omega\mid\lim_{n\to\infty}\xi_n(\omega)=\xi(\omega)\},\qquad\text{ならば}\quad \xi_n\to\xi\ \text{a.s.}\iff P(\Omega_0)=1 .
$$

> **【Thm 4.3（大数の強法則）】**
>
> $\{X_j\}$ が独立同分布で $\mu=EX_1$ ならば、$\dfrac1n\sum_{j=1}^nX_j\to\mu$ a.s. である。

*証明.* （\*）$E(X_1-\mu)^4<\infty$ の場合に限って証明する。

$$
\frac1n\sum_{j=1}^nX_j\to\mu\ \text{a.s.}\iff\frac1n\sum_{j=1}^n(X_j-\mu)\to0\ \text{a.s.},
$$

よって $\mu=0$ の場合だけを示せばよい。$S_n=X_1+\dots+X_n$ は部分和を表す。互いに異なる $i,j,k,l$ に対し、独立性より

$$
E(X_i^3X_j)=EX_i^3\,EX_j=0,\quad E(X_i^2X_jX_k)=EX_i^2\,EX_j\,EX_k=0,
$$

$$
E(X_iX_jX_kX_l)=EX_i\,EX_j\,EX_k\,EX_l=0 .
$$

そこで（収束を示すため $ES_n^4$ を上から評価する。括弧内は $(\sum_jX_j)^2$ の展開である）

$$
\begin{aligned} ES_n^4&=E\Big(\sum_{j=1}^nX_j^2+2\sum_{j< k}X_jX_k\Big)^2\\ &=E\Big(\sum_{j=1}^nX_j^2\Big)^2+4E\Big(\sum_{j< k}X_jX_k\Big)^2+\underbrace{4E\Big(\sum_{j=1}^nX_j^2\sum_{k< l}X_kX_l\Big)}_{=0}\\ &=E\Big(\sum_{j=1}^n\sum_{k=1}^nX_j^2X_k^2\Big)+4E\Big(\sum_{j< k}X_j^2X_k^2\Big)\\ &=E\Big(\sum_{j=1}^nX_j^4\Big)+2E\Big(\sum_{j< k}X_j^2X_k^2\Big)+4E\Big(\sum_{j< k}X_j^2X_k^2\Big)\\ &=nEX_1^4+3n(n-1)(EX_1^2)^2\ \le\ n^2C_0,\qquad C_0\ \text{は正の定数}. \end{aligned}
$$

交差項は独立性よりすべて 0 になる。$EX_j^2X_k^2=EX_j^2\,EX_k^2$（独立同分布）であり、$\sum_{j< k}$ の項数は $\frac{n(n-1)}2$ である。 そこで $\varepsilon_n=n^{-1/8}$（評価の速さを適切に選ぶ）とおくと、Markov の不等式より

$$
\sum_{n=1}^\infty P\Big(\Big|\frac1nS_n\Big|\ge\varepsilon_n\Big)=\sum_{n=1}^\infty P(|S_n|\ge n\varepsilon_n) \le\sum_{n=1}^\infty\frac{1}{n^4\varepsilon_n^4}ES_n^4 \le\sum_{n=1}^\infty\frac{n^2C_0}{n^{4-\frac12}}=C_0\sum_{n=1}^\infty\frac{1}{n^{3/2}}<\infty
$$

（級数は収束する）。さらに Borel–Cantelli の補題を用いると、

$$
\sum_{n=1}^\infty I\Big[\Big|\frac1nS_n\Big|\ge\varepsilon_n\Big]<\infty\quad\text{a.s.}
$$

**Review：Borel–Cantelli の補題** (1) $\sum_{j=1}^\infty P(A_j)<\infty$ ならば、$\sum_{j=1}^\infty I[A_j]<\infty$ a.s. である（ここで使うのはこちら）。 (2) $\{A_n\}$ が独立な事象列で $\sum_{j=1}^\infty P(A_j)=\infty$ ならば、$\sum_{j=1}^\infty I[A_j]=\infty$ a.s. である。

つまり、ほとんどすべての固定された $\omega\in\Omega$ に対し、$n$ が十分大きければ $I\big[|\frac1nS_n|\ge\varepsilon_n\big]\to0$ となる。すなわち

$$
\Big|\frac1nS_n\Big|=\Big|\frac1n\sum_{j=1}^nX_j(\omega)\Big|\le\varepsilon_n .
$$

ここで $\varepsilon_n=n^{-1/8}$ であるから、$\forall\varepsilon$ に対して $n\ge1/\varepsilon^8$ ととれば $|\frac1nS_n|\le\varepsilon$ が成り立つ。 よって $\mu=0$ のとき $\frac1n\sum_{j=1}^nX_j\to0$ a.s. であり、したがって $\forall\mu$ について $\frac1n\sum_{j=1}^nX_j\to\mu$ a.s. である。 $\square$

> **【Thm 4.4（Kolmogorov）】**
>
> $\{X_n\}$ が互いに独立で、共通の期待値 $\mu=EX_j$ をもち、かつ
> 
> $$\sum_{j=1}^\infty\frac{\operatorname{var}(X_j)}{j^2}<\infty,$$
>
> ならば、$\dfrac1n\sum_{j=1}^nX_j\to\mu$ a.s. である。
>

独立同分布である必要はなく、$\sum_{j=1}^\infty\operatorname{var}(X_j)/j^2<\infty$ でありさえすればよい。 Thm 4.4 の証明は省略する。 $\frac1n\sum_{j=1}^nX_j\to\mu$ a.s. のような結果を総称して**大数の強法則**（strong law of large numbers）という。 大数の強法則の結論から、確率の頻度による定義が妥当であることが分かる。

**例 1** 4.1　 独立な試行を何度も繰り返すと、確率の小さい事象は必ず起こる。実際、$p$ を任意に小さい正数とし、事象 $A_1,A_2,\dots$ が互いに独立で $P(A_j)=p$ であるとする。 $I[A_i]$ を $A_i$ の指示関数とすると、$I[A_i]$（$i=1,2,\dots$）は独立同分布であり、大数の強法則より

$$
\frac1n\sum_{i=1}^nI[A_i]\to p\quad\text{a.s.}\ (n\to\infty).
$$

大数の強法則 $\frac1n\sum_{j=1}^nX_j\to\mu$ a.s. において、$E\,I[A_i]=P(A_i)=p$ であるから、$I[A_i]$ を確率変数にとればよい。 したがって

$$
\sum_{i=1}^\infty I[A_i]=\lim_{n\to\infty}n\cdot\Big(\frac1n\sum_{i=1}^nI[A_i]\Big)=\lim_{n\to\infty}n\cdot\lim_{n\to\infty}\frac1n\sum_{i=1}^nI[A_i]=\lim_{n\to\infty}np=\infty,
$$

これは、無限個の $A_i$ が起こる確率が 1 であることを意味する。

**例 2** 4.2　 （計算機で $n$ 重積分を計算する原理）多くの応用問題では $n$ 重積分

$$
\int_Dg(\boldsymbol x)\,d\boldsymbol x,
$$

の計算が必要になる。 $D$ は有界領域、$g(\boldsymbol x)$ は絶対可積分関数である。計算機で乱数を発生させる方法により、この積分を計算できる。

$\mathbb R^n$ の直方体 $A$ で $D$ を含むものをとる。計算機で、$A$ 上で一様分布し、かつ互いに独立な確率変数列の観測値 $\{\boldsymbol\xi_n\}$ を発生させる。

$$
I_D(\boldsymbol\xi_j)=\begin{cases}1,&\boldsymbol\xi_j\in D,\\ 0,&\boldsymbol\xi_j\in\overline D,\end{cases}
$$

を定義すると、$\{g(\boldsymbol\xi_j)I_D(\boldsymbol\xi_j)\}$ は独立同分布の確率列である。 Thm 4.3 より、

$$
\begin{aligned} \lim_{n\to\infty}\frac1n\sum_{j=1}^ng(\boldsymbol\xi_j)I_D(\boldsymbol\xi_j)&=E\big[g(\boldsymbol\xi_1)I_D(\boldsymbol\xi_1)\big] =\int_{\mathbb R^n}g(\boldsymbol\xi_1)I_D(\boldsymbol\xi_1)\,f(\boldsymbol\xi_1)\,d\boldsymbol\xi_1\\ &=\int_Dg(\boldsymbol x)\frac{1}{m(A)}\,d\boldsymbol x=\frac{1}{m(A)}\int_Dg(\boldsymbol x)\,d\boldsymbol x . \end{aligned}
$$

$g(\boldsymbol\xi_1)I_D(\boldsymbol\xi_1)$ は確率ベクトルの関数であるから、その期待値をとる。$g\,I_D$ は積分領域を $D$ に制限し、同時密度は $f=1/m(A)$ である。 したがって

$$
m(A)\lim_{n\to\infty}\frac1n\sum_{j=1}^ng(\boldsymbol\xi_j)I_D(\boldsymbol\xi_j)=\int_Dg(\boldsymbol x)\,d\boldsymbol x .
$$

よって、点を十分多くとり $n$ を十分大きくすれば、

$$
\frac{m(A)}{n}\sum_{j=1}^ng(\boldsymbol\xi_j)I_D(\boldsymbol\xi_j)\approx\int_Dg(\boldsymbol x)\,d\boldsymbol x .
$$

**例 3** 4.3　 $g(\boldsymbol x)$ が $\mathbb R^n$ 上の絶対可積分関数であるとき、乱数を用いて同様に積分 $\int_{\mathbb R^n}g(\boldsymbol x)\,d\boldsymbol x$ を近似計算できる。

まず独立同分布な確率ベクトル列の観測値 $\{\boldsymbol\xi_j\}$ を発生させる。最も簡単な方法は、$\boldsymbol\xi_j$ の各成分を独立同分布で、いずれも**コーシー分布**（Cauchy distribution）に従うようにとることである。 Cauchy 分布：$U=X/Y$（$V=X^2+Y^2$）、$X,Y$ が独立で標準正規分布に従うとき、$U$ の密度は $\dfrac{1}{\pi(1+u^2)}$ である。 $f(\boldsymbol x)$ を $\boldsymbol\xi_j$ の同時密度とすると、

$$
\frac{g(\boldsymbol\xi_j)}{f(\boldsymbol\xi_j)},\qquad j=1,2,\dots
$$

は独立同分布の確率列である。 Thm 4.3 より、

$$
\lim_{n\to\infty}\frac1n\sum_{j=1}^n\frac{g(\boldsymbol\xi_j)}{f(\boldsymbol\xi_j)}=E\Big(\frac{g(\boldsymbol\xi_j)}{f(\boldsymbol\xi_j)}\Big)=\int_{\mathbb R^n}\frac{g(\boldsymbol x)}{f(\boldsymbol x)}f(\boldsymbol x)\,d\boldsymbol x=\int_{\mathbb R^n}g(\boldsymbol x)\,d\boldsymbol x\quad\text{a.s.}
$$

十分大きい $n$ に対して、

$$
\frac1n\sum_{j=1}^n\frac{g(\boldsymbol\xi_j)}{f(\boldsymbol\xi_j)}\approx\int_{\mathbb R^n}g(\boldsymbol x)\,d\boldsymbol x .
$$

実際には、$\mathbb R^n$ 全体で正となるどんな密度 $f(\boldsymbol x)$ を用いてもよい。

**例 4** 4.4　 $\{X_j\}$ を確率空間 $(\Omega,\mathcal F,P)$ 上の独立同分布の確率列とし、$x_j$ で $X_j$ の観測値を表す （すなわち、ある固定された $\omega\in\Omega$ に対して $x_j=X_j(\omega)$）。このとき確率 1 で、観測値の列 $\{x_j\}$ から $X_j$ の分布関数 $F(x)$ が決まる。

*証明.* $\forall x\in(-\infty,\infty)$ に対し、次のように定義する（すなわち $I[\{X_j\le x\}]$）。

$$
g(X_j)=\begin{cases}1,&X_j\le x,\\ 0,&X_j>x,\end{cases}\qquad j=1,2,\dots
$$

すると $\{g(X_j)\}$ は独立同分布の確率列である（$\{X_j\}$ が独立同分布であることから従う）。 大数の強法則より

$$
\lim_{n\to\infty}\frac1n\sum_{j=1}^ng(X_j)=Eg(X_j)=P(X_j\le x)=F(x)\quad\text{a.s.},
$$

したがって確率 1 で $\displaystyle\lim_{n\to\infty}\frac1n\sum_{j=1}^ng(x_j)=F(x)$ が成り立つ。 $\square$

大数の強法則の結論は弱法則より強い。強 $\Rightarrow$ 弱である。

> **【Thm 4.5】**
>
> $\xi_n\to\xi$ a.s. ならば、$\xi_n\xrightarrow{P}\xi$ である。

復習：$\xi_n\xrightarrow{P}\xi\iff\lim_{n\to\infty}P(|\xi_n-\xi|\ge\varepsilon)=0$。

*証明.* $\forall\varepsilon>0$ に対し、事象 $\bigcap_{n=1}^\infty\bigcup_{k=n}^\infty\{|\xi_k-\xi|\ge\varepsilon\}$（上極限）は、無限個の $\{|\xi_k-\xi|\ge\varepsilon\}$ が起こることを表す。 このとき

$$
\xi_n\to\xi\ \text{a.s.}\ \Rightarrow\ P\Big(\bigcap_{n=1}^\infty\bigcup_{k=n}^\infty\{|\xi_k-\xi|\ge\varepsilon\}\Big)=0
$$

（a.s. 収束 $\Rightarrow$ 無限個の $\{|\xi_k-\xi|<\varepsilon\}$ が起こり、$\{|\xi_k-\xi|\ge\varepsilon\}$ は有限個しか起こらない $\Rightarrow$ 上式の確率は 0 である）。 $\bigcap_{n=1}^\infty\bigcup_{k=n}^\infty\{|\xi_k-\xi|\ge\varepsilon\}$ は上極限である。$\{|\xi_n-\xi|\ge\varepsilon\}\subset\bigcup_{k=n}^\infty\{|\xi_k-\xi|\ge\varepsilon\}$ と確率の連続性より、

$$
\lim_{n\to\infty}P(|\xi_n-\xi|\ge\varepsilon)\le\lim_{n\to\infty}P\Big(\bigcup_{k=n}^\infty\{|\xi_k-\xi|\ge\varepsilon\}\Big)=P\Big(\bigcap_{n=1}^\infty\bigcup_{k=n}^\infty\{|\xi_k-\xi|\ge\varepsilon\}\Big)=0 .
$$

よって $\xi_n\to\xi$ a.s. $\Rightarrow$ $\xi_n\xrightarrow{P}\xi$ である。 $\square$

**練習 5.4.**

1.  $X$ を確率変数、$a$ を定数とするとき、$E(X^4)<\infty\iff E(X-a)^4<\infty$ を示せ。

2.  $\{X_k\}$ が独立同分布で、共通の期待値 $\mu$ をもつとする。$S_n=\sum_{k=1}^nX_k$ が確率的に $n$ の速さで増大すること、すなわち $\forall\varepsilon>0$ に対して

$$
\lim_{n\to\infty}P\big(n(\mu-\varepsilon)\le S_n\le n(\mu+\varepsilon)\big)=1 .
$$

を示せ。

*証明.*

$$
\iff\lim_{n\to\infty}P\Big(\Big|\frac1nS_n-\mu\Big|\le\varepsilon\Big)=1
$$

$$
\iff\lim_{n\to\infty}P\Big(\Big|\frac1nS_n-\mu\Big|\ge\varepsilon\Big)=0\iff\frac1nS_n\xrightarrow{P}\mu\quad\text{（弱大数律）},
$$

独立同分布であるから easy to prove（容易に示せる）。

## 9　中心極限定理

大数の強法則と弱法則は、それぞれ確率列の部分和の確率収束と概収束を論じた。 **中心極限定理**（central limit theorem） は、十分大きな $n$ に対して確率変数の部分和 $X_1+\dots+X_n$ の確率分布がどうなるかを論じるものである。

## 9.1　確率変数の和の分布

**例 1** 5.1　 $\{X_j\}$ が独立同分布で、いずれも二点分布 $B(1,p)$ に従うとき、部分和は $S_n=\sum_{j=1}^nX_j\sim B(n,p)$ である。 $B(n,p)$ の確率分布は、項数が増えるにつれて正規分布の密度にますます近づく。

**例 2** 5.2　 $\{X_j\}$ が独立同分布で、いずれもポアソン分布 $P(\lambda)$ に従うとき、$S_n\sim P(n\lambda)$ である。 $n$ が増えるにつれて、確率分布の折れ線グラフは正規分布の密度にますます近づく。

**例 3** 5.3　 $\{X_j\}$ が独立同分布で、いずれも幾何分布 $G(p)$ に従うとき、$S_n$ は**パスカル分布**（Pascal distribution）

$$
P(S_n=k)=C_{k-1}^{n-1}p^nq^{k-n}.
$$

に従う。 $n$ が増えるにつれて、確率分布の折れ線グラフは正規分布の密度にますます近づく。

**例 4** 5.4　 $X\sim\mathcal E(\lambda)$ の特性関数は

$$
\phi(t)=Ee^{itX}=\int_0^\infty e^{itx}\lambda e^{-\lambda x}\,dx=\Big(1-\frac{it}{\lambda}\Big)^{-1}.
$$

$X_j\sim\mathcal E(\lambda)$ で $\{X_j\}$ が独立同分布ならば、$S_n$ の特性関数は

$$
\phi_n(t)=[\phi(t)]^n=\Big(1-\frac{it}{\lambda}\Big)^{-n}.
$$

$\Gamma(n,\lambda)$ 分布の特性関数が

$$
\begin{aligned} \phi_\Gamma(t)&=\int_0^\infty e^{itx}\frac{\lambda^n}{\Gamma(n)}x^{n-1}e^{-\lambda x}\,dx =\frac{\lambda^n}{(\lambda-it)^n\Gamma(n)}\int_0^\infty[(\lambda-it)x]^{n-1}e^{-(\lambda-it)x}\,d(\lambda-it)x\\ &=\Big(\frac{\lambda}{\lambda-it}\Big)^n=\Big(1-\frac{it}{\lambda}\Big)^{-n}, \end{aligned}
$$

であることに気づく。よって $S_n$ は $\Gamma(n,\lambda)$ 分布に従う。 $n$ が増えるにつれて、確率分布の折れ線グラフは正規分布の密度にますます近づく。

**例 5** 5.5　 $X_1,X_2,X_3$ が互いに独立で $(0,1)$ 上に一様分布するとき、$S_3=X_1+X_2+X_3$ の確率密度は

$$
f(x)=\begin{cases}x^2/2,&x\in[0,1),\\ -x^2+3x-\frac32,&x\in[1,2),\\ (3-x)^2/2,&x\in[2,3].\end{cases}
$$

確率密度は、法線ベクトルが $\boldsymbol n$ の平面と立方体の断面積の大きさに比例する。

![図 1](/posts/probability-theory-note/fig_1.png)

$ES_3=\frac32$、$\operatorname{var}(X_1)=\frac1{12}$、$\operatorname{var}(S_3)=3\operatorname{var}(X_1)=\frac14$ を用いると、これを標準化して確率変数

$$
\xi=\frac{S_3-ES_3}{\sqrt{\operatorname{var}(S_3)}}=\frac{S_3-3/2}{\sqrt{1/4}}=2S_3-3 .
$$

にできる。$\xi$ の密度関数は

$$
g(\xi)=\Big|\frac{\partial s_3}{\partial\xi}\Big|f(s_3(\xi))=\frac12f\Big(\frac{\xi+3}2\Big),\qquad\text{即}\quad g(x)=\frac12f\Big(\frac{x+3}2\Big),
$$

であり、$g(x)$ は標準正規分布 $\varphi(x)$ とほぼ一致する。

計算機シミュレーションでは、$(0,1)$ 上に一様分布する独立同分布な 12 個の確率変数 $X_1,\dots,X_{12}$ の和の標準化

$$
\xi=\frac{\sum_{j=1}^{12}X_j-6}{\sqrt{12/12}}=\sum_{j=1}^{12}X_j-6
$$

を標準正規分布に従う確率変数として用いることが多い。このとき $\varphi(x)$ の分布とほとんど区別がつかない。 §3.4 eg. 4.6 では、公式 $X_1=\sqrt{-2\ln U_1}\cos(2\pi U_2)$、$Y_1=\sqrt{-2\ln U_1}\sin(2\pi U_2)$ で標準正規乱数を発生させていた。 正規乱数を大量に必要とする場面では、この方法のほうが計算機の実行時間を節約できる。

以上の例はいずれも、独立同分布の確率変数の和の分布が正規分布で近似できることを示している。これが次の中心極限定理である。

## 9.2　中心極限定理

> **【Thm 5.1（中心極限定理）】**
>
> 確率列 $\{X_j\}$ が独立同分布で、共通の期待値 $\mu$ と分散 $\sigma^2$ をもち、部分和を $S_n=\sum_{j=1}^nX_j$ で定義するとき、$S_n$ の標準化
> 
> $$\xi_n=\frac{S_n-n\mu}{\sqrt{n\sigma^2}}$$
>
> は標準正規分布に**分布収束**する。すなわち
> 
> $$\forall x\in\mathbb R,\qquad\lim_{n\to\infty}P(\xi_n\le x)=\Phi(x),$$
>
> ここで $\Phi(x)$ は標準正規分布の分布関数である。
>

*証明.* 特性関数を用いて証明する。Thm 2.3 より、$\phi_n(t)$ が $\phi(t)$ に各点収束することを示せばよい。

まず $\mu=0$、$\sigma^2=1$ とする。

$$
\phi(t)=Ee^{itX_1},\qquad \phi'(0)=iEX_1=0,\qquad \phi''(0)=i^2EX_1^2=-1 .
$$

$\phi(t)$ を $t=0$ で Taylor 展開すると、

$$
\phi(t)=\phi(0)+\phi'(0)t+\frac12\phi''(0)t^2+o(t^2)=1-\frac{t^2}2+o(t^2).
$$

$\xi_n=(X_1+\dots+X_n)/\sqrt n$ であるから、

$$
\begin{aligned} \phi_n(t)&=E\exp\Big(i\frac{t}{\sqrt n}(X_1+\dots+X_n)\Big)=\Big[E\exp\Big(i\frac{t}{\sqrt n}X_1\Big)\Big]^n=\Big[\phi\Big(\frac{t}{\sqrt n}\Big)\Big]^n\\ &=\Big[1-\frac{t^2}{2n}+o\Big(\frac{t^2}{n}\Big)\Big]^n, \end{aligned}
$$

$$
\lim_{n\to\infty}\Big(1-\frac{t^2}{2n}+o\Big(\frac{t^2}{n}\Big)\Big)^n=\lim_{n\to\infty}\Big(1-\frac{t^2}{2}\Big(1+2\frac{o(t^2/n)}{t^2/n}\Big)\frac1n\Big)^n=e^{-\frac{t^2}2}.
$$

よって $n\to\infty$ のとき $\phi_n(t)\to e^{-t^2/2}$ である。

一般の $\mu$ については、$X_j$ をまず $Y_j=\dfrac{X_j-\mu}{\sigma}$ と標準化すればよい。

$$
\xi_n=\frac{1}{\sqrt n}\sum_{j=1}^n\frac{X_j-\mu}{\sigma}=\frac{1}{\sqrt n}\sum_{j=1}^n\frac{Y_j-0}{1}=\frac{1}{\sqrt n}\sum_{j=1}^nY_j .
$$

以上で定理が成り立つ。 $\square$

> **【Cor 5.2】**
>
> Thm 5.1 の条件の下で、十分大きな $n$ に対して、部分和 $S_n=X_1+\dots+X_n$ の確率分布は正規分布 $N(n\mu,n\sigma^2)$ で近似できる。

これで eg. 5.1–5.5 の現象が説明される。

**例 6** 5.6　 $I_r>0.5\,\text{mr/h}$ のとき、radiation（放射線）は人体に害を及ぼす。カラーテレビ 1 台が動作しているとき $EI_r=0.036\,\text{mr/h}$、$\operatorname{var}(I_r)=0.0081\,(\text{mr/h})^2$ である。 いま 16 台のカラーテレビが動作しているとき、その放射線が人体に害を及ぼす確率を求めよ。

*解.* $S_n=X_1+\dots+X_{16}$ とし、$X_i$ を第 $i$ 台のカラーテレビの放射量とする。$\xi_n=\dfrac{S_n-n\mu}{\sqrt{n\sigma^2}}$ は近似的に $N(0,1)$ に従うから、

$$
P(S_n>0.5)=P\Big(\xi_n>\frac{0.5-16\times0.036}{\sqrt{16\times0.0081}}\Big)=P(\xi_n>-0.211)\approx\Phi(0.211)=0.58=58\%.
$$

> **【Cor 5.3】**
>
> $S_n\sim B(n,p)$、$p=1-q\in(0,1)$ ならば、
> 
> $$\frac{S_n-np}{\sqrt{npq}}\xrightarrow{d}N(0,1)\quad\text{（依分布收敛）}.$$
>

$p$ が $\frac12$ に近いほど、$S_n$ の分布は速く正規分布に近づく。

**例 7** 5.7　 $X\sim N(0,1)$、$S_n\sim B(n,p)$、$p=1-q\in(0,1)$ とする。$n$ が十分大きいとき、$Y=\dfrac{S_n-np}{\sqrt{npq}}$ の分布は $X$ の分布とほぼ等しい。 非負整数 $a,b$ に対して、$S_n$ は非負整数しかとらないから、

$$
\begin{aligned} P(a\le S_n\le b)&=P(a-0.5\le S_n\le b+0.5) =P\Big(\frac{a-0.5-np}{\sqrt{npq}}\le\frac{S_n-np}{\sqrt{npq}}\le\frac{b+0.5-np}{\sqrt{npq}}\Big)\\ &\approx P\Big(\frac{a-0.5-np}{\sqrt{npq}}\le X\le\frac{b+0.5-np}{\sqrt{npq}}\Big) =\Phi\Big(\frac{b+0.5-np}{\sqrt{npq}}\Big)-\Phi\Big(\frac{a-0.5-np}{\sqrt{npq}}\Big). \end{aligned}
$$

したがって、非負整数 $a,b$ と $S_n\sim B(n,p)$ について、$n$ が大きいときには次の近似公式が成り立つ。

> **【二項分布の正規近似】**
> 
> $$P(a\le S_n\le b)\approx\Phi\Big(\frac{b+0.5-np}{\sqrt{npq}}\Big)-\Phi\Big(\frac{a-0.5-np}{\sqrt{npq}}\Big).$$
>

$p$ が 0 や 1 に近いと近似公式の精度は低くなるので、$\min\{np,nq\}\ge5$ のときに近似公式はよく成り立つ。

$\pm0.5$ をとる理由：$P(a\le S_n\le b)=P(a-1< S_n< b+1)$ であるから、$\pm0.5$ で近似する。$n$ が十分大きくないとき、 $P(a\le S_n\le b)\approx\Phi\big(\frac{b+0.5-np}{\sqrt{npq}}\big)-\Phi\big(\frac{a-0.5-np}{\sqrt{npq}}\big)$ という近似のほうがよい。

**例 8** 5.8　 新薬の有効率は 80% である。患者 100 人で試験を行い、少なくとも 75 人に有効ならば生産を承認する。承認される確率を求めよ。

*解.* $X_i=\begin{cases}1,&\text{第 }i\text{ 人有効},\\ 0,&\text{第 }i\text{ 人無効},\end{cases}$ $S_n=\sum_{i=1}^{100}X_i\sim B(100,0.8)$。

$$
P(S_n\ge75)=P(S_n>74.5)\approx P\Big(\frac{S_n-np}{\sqrt{npq}}>\frac{74.5-np}{\sqrt{npq}}\Big)=P\Big(\xi_n>-\frac{11}8\Big)=\Phi\Big(\frac{11}8\Big)=0.92,
$$

よって承認される確率は 92% である。

Thm 5.1 は $\{X_j\}$ が独立同分布であることを要求する。独立だが同分布でない確率列については、**リンデベルグ–フェラーの定理**（Lindeberg–Feller theorem）がある。 $\{X_j\}$ が独立列であるとき、

$$
F_j(x)=P(X_j\le x),\qquad \mu_j=EX_j,\qquad \sigma_j^2=\operatorname{var}(X_j),
$$

を考え、

$$
B_n^2=\operatorname{var}(X_1+\dots+X_n)=\sum_{j=1}^n\sigma_j^2 .
$$

を定義する。

> **【Thm 5.4（Lindeberg–Feller）】**
>
> $\{X_j\}$ が独立列で、分散列 $\{\sigma_j^2\}$ が
> 
> $$\lim_{n\to\infty}B_n=\infty,\qquad \lim_{n\to\infty}\sigma_n^2/B_n^2\to0,$$
>
> を満たすとき、中心極限定理
> 
> $$\lim_{n\to\infty}P\Big(\frac1{B_n}\sum_{j=1}^n(X_j-\mu_j)\le x\Big)=\Phi(x)$$
>
> が成り立つための必要十分条件は **Lindeberg 条件**が成り立つことである。すなわち
> 
> $$\forall\varepsilon>0,\qquad\lim_{n\to\infty}\frac1{B_n^2}\sum_{j=1}^nE\big((X_j-\mu_j)^2I[|X_j-\mu_j|\ge\varepsilon B_n]\big)=0 .$$
>

条件 $\lim_{n\to\infty}B_n=\infty$、$\lim_{n\to\infty}\sigma_n^2/B_n^2\to0$ は非常に弱い条件であり、$X_n$ の分散が速すぎる速さで 0 に近づいたり、速すぎる速さで無限大に発散したりしないことだけを要求する。 これを

$$
\operatorname{var}(X_1+\dots+X_n)\to\infty,\qquad\frac{\operatorname{var}(X_n)}{\operatorname{var}(X_1+\dots+X_n)}\to0
$$

と書けば、$\{X_j\}$ のどの確率変数も、列全体の中で大きな役割を果たしてはならないことを要求しているのが分かる。

条件

$$
\forall\varepsilon>0,\qquad\lim_{n\to\infty}\frac1{B_n^2}\sum_{j=1}^nE\big((X_j-\mu_j)^2I[|X_j-\mu_j|\ge\varepsilon B_n]\big)=0
$$

の下で、

$$
\frac1{B_n}\max_{1\le j\le n}\{|X_j-\mu_j|\}\xrightarrow{P}0 .
$$

が成り立つ。これも同様に、各確率変数が列全体の中で大きな役割を果たしてはならないと解釈できる。

*証明.* $\forall\varepsilon>0$ に対し、Lindeberg 条件 $\Rightarrow\lim_{n\to\infty}\frac1{B_n^2}\sum_{j=1}^nE\big((X_j-\mu_j)^2I[|X_j-\mu_j|\ge\varepsilon B_n]\big)=0$ であるから、

$$
\begin{aligned} P\Big(\frac1{B_n}\max_{1\le j\le n}\{|X_j-\mu_j|\}\ge\varepsilon\Big) &=P\Big(\max_{1\le j\le n}\{|X_j-\mu_j|\}\ge\varepsilon B_n\Big) =P\Big(\bigcup_{j=1}^n\{|X_j-\mu_j|\ge\varepsilon B_n\}\Big)\\ &\le\sum_{j=1}^nP(|X_j-\mu_j|\ge\varepsilon B_n)=\sum_{j=1}^nE\,I[|X_j-\mu_j|\ge\varepsilon B_n]\\ &\le\sum_{j=1}^nE\Big(\frac{(X_j-\mu_j)^2}{\varepsilon^2B_n^2}I[|X_j-\mu_j|\ge\varepsilon B_n]\Big)\\ &\le\frac1{\varepsilon^2B_n^2}\sum_{j=1}^nE\big((X_j-\mu_j)^2I[|X_j-\mu_j|\ge\varepsilon B_n]\big)\to0\quad(n\to\infty). \end{aligned}
$$

$|X_j-\mu_j|\ge\varepsilon B_n$ ならば $\big(\frac{|X_j-\mu_j|}{\varepsilon B_n}\big)^2=\frac{(X_j-\mu_j)^2}{\varepsilon^2B_n^2}\ge1$ であり、 したがって $\frac{(X_j-\mu_j)^2}{\varepsilon^2B_n^2}I[|X_j-\mu_j|\ge\varepsilon B_n]\ge I[|X_j-\mu_j|\ge\varepsilon B_n]$ である。 よって $\forall\varepsilon>0$ に対して $\lim_{n\to\infty}P\big(\frac1{B_n}\max_{1\le j\le n}\{|X_j-\mu_j|\}\ge\varepsilon\big)=0$ であり、$\frac1{B_n}\max_{1\le j\le n}\{|X_j-\mu_j|\}\xrightarrow{P}0$ が従う。 $\square$

Thm 5.4 の応用として、有用な系をさらに 2 つ紹介する。

> **【Cor 5.5】**
>
> $\{X_j\}$ を独立列とする。定数列 $\{C_n\}$ が存在して、$\forall n\ge1$ で $\max_{1\le j\le n}|X_j-\mu_j|\le C_n$ a.s. かつ $\lim_{n\to\infty}\frac{C_n}{B_n}=0$ ならば、
> 
> $$\lim_{n\to\infty}P\Big(\frac1{B_n}\sum_{j=1}^n(X_j-\mu_j)\le x\Big)=\Phi(x).$$
>

*証明.* Lindeberg 条件が成り立つことを示せばよい。Lindeberg 条件：$\forall\varepsilon>0$ に対して、

$$
\lim_{n\to\infty}\frac1{B_n^2}\sum_{j=1}^nE\big((X_j-\mu_j)^2I[|X_j-\mu_j|\ge\varepsilon B_n]\big)=0 .
$$

$\forall\varepsilon>0$ に対し、$n$ が十分大きければ $C_n<\varepsilon B_n$ である（$\lim_{n\to\infty}\frac{C_n}{B_n}=0$ より）。 したがって $1\le j\le n$ に対して $I[|X_j-\mu_j|\ge\varepsilon B_n]=0$ a.s. となり、$\lim_{n\to\infty}\frac1{B_n^2}\sum_{j=1}^nE\big((X_j-\mu_j)^2I[|X_j-\mu_j|\ge\varepsilon B_n]\big)=0$、すなわち Lindeberg 条件が成り立つ。

$\square$

> **【Cor 5.6】**
>
> $\{X_j\}$ を独立列とする。定数 $\delta>0$ が存在して
> 
> $$\lim_{n\to\infty}\frac{1}{B_n^{2+\delta}}\sum_{j=1}^nE|X_j-\mu_j|^{2+\delta}=0,$$
>
> ならば、$\displaystyle\lim_{n\to\infty}P\Big(\frac1{B_n}\sum_{j=1}^n(X_j-\mu_j)\le x\Big)=\Phi(x)$ である。
>

*証明.* Lindeberg 条件を確かめればよい。$\forall\varepsilon>0$ に対して、

$$
\begin{aligned} &\lim_{n\to\infty}\frac1{B_n^2}\sum_{j=1}^nE\big((X_j-\mu_j)^2I[|X_j-\mu_j|\ge\varepsilon B_n]\big)\\ &\le\lim_{n\to\infty}\frac1{B_n^2}\sum_{j=1}^nE\Big(\frac{(X_j-\mu_j)^2|X_j-\mu_j|^\delta}{\varepsilon^\delta B_n^\delta}I[|X_j-\mu_j|\ge\varepsilon B_n]\Big)\\ &\le\lim_{n\to\infty}\frac{1}{\varepsilon^\delta B_n^{2+\delta}}\sum_{j=1}^nE|X_j-\mu_j|^{2+\delta}\\ &=\frac1{\varepsilon^\delta}\lim_{n\to\infty}\frac{1}{B_n^{2+\delta}}\sum_{j=1}^nE|X_j-\mu_j|^{2+\delta}=0 . \end{aligned}
$$

Proven! $\square$

**練習 5.5.**

1.  同分布の確率変数列で、$\operatorname{var}(X_1)=\sigma^2<\infty$ であるのに中心極限定理が成り立たないものが存在する例を挙げよ。 独立でない場合：$X_1=X_2=\dots=X_n$。

2.  $\sqrt n\,\xi_n\xrightarrow{d}N(0,1)$ ならば $\xi_n\xrightarrow{P}0$ であることを示せ。

*証明.* $\lim_{n\to\infty}P(|\xi_n|\ge\varepsilon)=0$、$\forall\varepsilon>0$ を示せばよく、これが $\xi_n\xrightarrow{P}0$ である。 $\sqrt n\,\xi_n\xrightarrow{d}N(0,1)$ より、

$$
\begin{aligned} &\lim_{n\to\infty}P(\sqrt n\,\xi_n\le x)=\Phi(x),\qquad \lim_{n\to\infty}P\Big(\xi_n\le\frac{x}{\sqrt n}\Big)=\Phi(x),\\ &\lim_{n\to\infty}P\Big(|\xi_n|\le\frac{x}{\sqrt n}\Big)=\Phi(x)-\Phi(-x),\qquad \lim_{n\to\infty}P\Big(|\xi_n|\ge\frac{x}{\sqrt n}\Big)=1+\Phi(-x)-\Phi(x). \end{aligned}
$$

$\forall\varepsilon>0$ に対して、$|\xi_n|\ge\varepsilon\iff|\xi_n|\ge\frac{x_\varepsilon}{\sqrt n}$、$x_\varepsilon=\sqrt n\,\varepsilon$ であるから、

$$
\lim_{n\to\infty}P(|\xi_n|\ge\varepsilon)=\lim_{n\to\infty}\big[1+\Phi(-\sqrt n\,\varepsilon)-\Phi(\sqrt n\,\varepsilon)\big]=1+0-1=0 .
$$

Proven!

3.  $X\sim B(n,p)$ とする。$k\ge1$ に対し、部分積分の公式を用いて次を示せ。

$$
P(X\ge k)=\sum_{j=k}^nC_n^jp^j(1-p)^{n-j}=kC_n^k\int_0^pt^{k-1}(1-t)^{n-k}\,dt .
$$

*証明.*

$$
\begin{aligned} \text{RHS}&=C_n^k\int_0^p(1-t)^{n-k}\,d(t^k)=C_n^k\,t^k(1-t)^{n-k}\Big|_0^p+C_n^k\int_0^p(n-k)(1-t)^{n-k-1}t^k\,dt\\ &=C_n^kp^k(1-p)^{n-k}+\frac{n!}{k!(n-k)!}\cdot\frac{n-k}{k+1}\int_0^p(1-t)^{n-k-1}(k+1)t^k\,dt\\ &=C_n^kp^k(1-p)^{n-k}+C_n^{k+1}\int_0^p(1-t)^{n-(k+1)}\,d(t^{k+1})=\cdots \end{aligned}
$$

Proven!

4.  $X\sim B(n,p_1)$、$Y\sim B(n,p_2)$、$p_1< p_2$ ならば、$\forall k\ge1$ に対し $P(X\ge k)< P(Y\ge k)$ である。

$$
P(X\ge k)=kC_n^k\int_0^{p_1}t^{k-1}(1-t)^{n-k}\,dt,\qquad P(Y\ge k)=kC_n^k\int_0^{p_2}t^{k-1}(1-t)^{n-k}\,dt,
$$

$0< p_1< p_2<1\Rightarrow P(Y\ge k)>P(X\ge k)$。

## 10　確率変数の収束（\*）

$\xi_n,\xi$ の分布関数を $F_n(x)=P(\xi_n\le x)$、$F(x)=P(\xi\le x)$ とする。ここで確率変数の 3 種類の収束を振り返っておく。

1.  $F$ の各連続点 $x$ で $F_n(x)\to F(x)$ ならば、$\xi_n$ は $\xi$ に分布収束し、$\xi_n\xrightarrow{d}\xi$ と書く。

2.  $\forall\varepsilon>0$ に対して $\lim_{n\to\infty}P(|\xi_n-\xi|\ge\varepsilon)=0$ ならば、$\xi_n$ は $\xi$ に確率収束し、$\xi_n\xrightarrow{P}\xi$ と書く。

3.  $P(\lim_{n\to\infty}\xi_n=\xi)=1$ ならば、$\xi_n$ は $\xi$ に概収束し、$\xi_n\to\xi$ a.s. と書く。

> **【Thm 6.1】**
>
> 3 種類の収束の間には (3) $\Rightarrow$ (2) $\Rightarrow$ (1) が成り立つ。

*証明.* (3) $\Rightarrow$ (2) は Thm 4.5（強法則 $\Rightarrow$ 弱法則）そのものである。$P(\lim_{n\to\infty}\xi_n=\xi)=1\Rightarrow$：$\forall\varepsilon>0$ に対して、 $\bigcap_{n=1}^\infty\bigcup_{k=n}^\infty\{|\xi_k-\xi|\ge\varepsilon\}$ は、無限個の $\{|\xi_k-\xi|\ge\varepsilon\}$ が起こることを表す。 $\xi_n\to\xi$ a.s. であるから、無限個の $\{|\xi_k-\xi|<\varepsilon\}$ が起こり、$P\big(\bigcap_{n=1}^\infty\bigcup_{k=n}^\infty\{|\xi_k-\xi|\ge\varepsilon\}\big)=0$ となる。また $P(|\xi_n-\xi|\ge\varepsilon)\le P\big(\bigcup_{k=n}^\infty\{|\xi_k-\xi|\ge\varepsilon\}\big)$ であるから、

$$
\lim_{n\to\infty}P(|\xi_n-\xi|\ge\varepsilon)\le\lim_{n\to\infty}P\Big(\bigcup_{k=n}^\infty\{|\xi_k-\xi|\ge\varepsilon\}\Big)=P\Big(\bigcap_{n=1}^\infty\bigcup_{k=n}^\infty\{|\xi_k-\xi|\ge\varepsilon\}\Big)=0
$$

（$\bigcup_{k=n}^\infty$ は単調減少）。Proven!

次に (2) $\Rightarrow$ (1) を示す。$F$ の連続点 $x$ に対し、$\delta>0$ をとり、$x_0\overset{\text{def}}{=}x-\delta$、$x_1\overset{\text{def}}{=}x+\delta$ とおく。（正負両方向の絶対値の上界を評価する）

$$
\begin{aligned} F_n(x)-F(x)&=P(\xi_n\le x)-F(x)=P(\xi_n\le x,\ \xi>x_1)+P(\xi_n\le x,\ \xi\le x_1)-F(x)\\ &\le P(|\xi_n-\xi|>\delta)+F(x_1)-F(x),\\[2pt] F(x)-F_n(x)&=[1-P(\xi>x)]-[1-P(\xi_n>x)]=P(\xi_n>x)-P(\xi>x)\\ &=P(\xi_n>x,\ \xi\le x_0)+P(\xi_n>x,\ \xi>x_0)-P(\xi>x)\\ &\le P(|\xi_n-\xi|>\delta)+P(\xi>x_0)-P(\xi>x)=P(|\xi_n-\xi|>\delta)+F(x)-F(x_0). \end{aligned}
$$

$\delta$ は $F$ が $x\pm\delta$ で連続となるようにとる。$F$ は $x$ で連続であるから、そのような $\delta$ は存在する。 これより（正負両方向の絶対値の上界の和をとって）

$$
{}|F_n(x)-F(x)|\le2P(|\xi_n-\xi|>\delta)+F(x_1)-F(x_0).
$$

$n\to\infty$ のとき $\lim_{n\to\infty}P(|\xi_n-\xi|>\delta)=0$ であり、 $\varlimsup_{n\to\infty}|F_n(x)-F(x)|\le F(x_1)-F(x_0)$ である。$\delta\to0$ のとき $F(x_1)-F(x_0)\to0$ であるから、$\varlimsup_{n\to\infty}|F_n(x)-F(x)|=0$ となる。 $\square$

**例 1** 6.1　 $\xi_n\xrightarrow{d}\xi$ であっても、$\xi_n\xrightarrow{P}\xi$ とは限らないことを例で示せ。

$\{\xi_n\}$ が独立同分布で、いずれも $N(0,1)$ 分布に従うとする。すると $\xi_n$ は同じ分布関数 $\Phi(x)$ をもつから、$\xi_n\xrightarrow{d}\xi_1$ である。 $\xi_n-\xi_1\sim N(0,2)$ であるから $\dfrac{\xi_n-\xi_1}{\sqrt2}\sim N(0,1)$ であり、$\forall n\ge1$ に対して、

$$
P(|\xi_n-\xi_1|>\sqrt2)\ge P(|\xi_n-\xi_1|/\sqrt2>1)>0,
$$

よって $\xi_n\xrightarrow{P}\xi_1$ は成り立たない。

**例 2** 6.2　 $\xi_n\xrightarrow{P}\xi$ が成り立っても、$\xi_n\to\xi$ a.s. とは限らないことを例で示せ。

*解.* $X\sim U(0,1)$ とし、$\mathcal F$ を $\Omega=[0,1]$ の Borel 可測集合全体とする。事象 $A\in\mathcal F$ に対して $P(A)=P(X\in A)$ と定義すれば、$(\Omega,\mathcal F,P)$ は確率空間になる。次を定義する。

$$
A_{kj}=\Big[\frac{j-1}k,\frac jk\Big],\quad1\le j\le k;
$$

$$
B_1=A_{11},\ \ B_2=A_{21},\ B_3=A_{22},\ \ B_4=A_{31},\ B_5=A_{32},\ B_6=A_{33},\ \dots
$$

さらに $(\Omega,\mathcal F,P)$ 上の確率変数を

$$
\xi_n(\omega)=\begin{cases}1,&\omega\in B_n,\\ 0,&\omega\in\Omega-B_n,\end{cases}\qquad n=1,2,\dots
$$

と定義する。$\forall\varepsilon\in(0,1)$ に対し、$P(\xi_n>\varepsilon)=P(\omega\in B_n)=P(X\in B_n)$ である。$n\to\infty$ のとき $k\to\infty$ で $m(B_n)\to0$ となり、$P(\xi_n>\varepsilon)=P(X\in B_n)\to0$ である。 すなわち $\xi_n\xrightarrow{P}0$ であるが、$\forall\omega\in\Omega$ について $\xi_n(\omega)\to0$ が成り立たないことは容易に分かる。すなわち $P(\lim_{n\to\infty}\xi_n=0)$ …… $B_n$ が定めるのは、動いていく区間である。

![図 2](/posts/probability-theory-note/fig_2.png)

確率変数の収束については、次の定義もある。

1.  $E|\xi_n-\xi|\to0$ ならば、$\xi_n$ は $L^1$ の意味で $\xi$ に収束する。

2.  $E(\xi_n-\xi)^2\to0$ ならば、$\xi_n$ は $\xi$ に平均二乗収束する。

> **【Thm 6.2】**
>
> 上の各定義の間には、(5) $\Rightarrow$ (4) $\Rightarrow$ (2) が成り立つ。

*証明.* (5) $\Rightarrow$ (4)：内積の不等式

$$
E|\xi_n-\xi|\le\big(E(\xi_n-\xi)^2\cdot E(1)\big)^{1/2}\to0 .
$$

(4) $\Rightarrow$ (2)：Markov の不等式より、$\forall\varepsilon>0$ に対して、

$$
P(|\xi_n-\xi|\ge\varepsilon)\le\frac1\varepsilon E|\xi_n-\xi|\to0 .
$$

$\square$

**例 3** 6.3　 $\xi_n\to\xi$ a.s. が成り立っても、$E|\xi_n-\xi|\to0$ とは限らないことを例で示せ。

*解.* eg. 6.2 の $X$ と $(\Omega,\mathcal F,P)$ をとり、$(\Omega,\mathcal F,P)$ 上の確率変数列を

$$
\xi_n(\omega)=\begin{cases}n,&\omega\in(0,1/n),\\ 0,&\omega\in\Omega-(0,1/n),\end{cases}\qquad n=1,2,\dots
$$

と定義する。すると $\forall\omega\in\Omega$ に対して $\xi_n(\omega)\to\xi\equiv0$ が成り立つから、$\xi_n\to\xi$ a.s. が成り立つ。しかし $E|\xi_n-\xi|=E\xi_n=1\not\to0$ である。

**例 4** 6.4　 $E|\xi_n-\xi|\to0$ が成り立っても、$E(\xi_n-\xi)^2\to0$ とは限らないことを例で示せ。

*解.* 上の eg. 6.3 で

$$
\xi_n(\omega)=\begin{cases}\sqrt n,&\omega\in(0,1/n),\\ 0,&\omega\in\Omega-(0,1/n)\end{cases}
$$

ととればよい。$E|\xi_n-\xi|=E\xi_n=\frac{1}{\sqrt n}\to0$ であるが、$E(\xi_n-\xi)^2=1\not\to0$ である。

**練習 5.6.** $\xi_n\xrightarrow{d}c$（$c$ は定数）ならば $\xi_n\xrightarrow{P}c$ であることを示せ。

*証明.* $\xi_n\xrightarrow{d}c$ であるから、

$$
F_\xi(x)=\begin{cases}0,&x< c,\\ 1,&x\ge c,\end{cases}\qquad \lim_{n\to\infty}F_{\xi_n}(x)=\begin{cases}0,&x< c,\\ 1,&x>c.\end{cases}
$$

$\xi_n\xrightarrow{P}c\iff\forall\varepsilon>0$、$\lim_{n\to\infty}P(|\xi_n-c|\ge\varepsilon)=0$ である。

$\forall\varepsilon>0$、$\forall\delta>0$ に対して、$\exists N_1$ が存在し、$\forall n\ge N_1$ で $|F_{\xi_n}(x)|\le\delta$（$x< c$）、$P(\xi_n\le c-\frac\varepsilon2)\le\frac\delta2$ となる。 また $\exists N_2$ が存在し、$\forall n\ge N_2$ で $P(\xi_n< c+\frac\varepsilon2)\ge1-\frac\delta2$ となる。したがって $\exists N$ が存在し、$\forall n\ge N$ で

$$
P\Big(|\xi_n-c|\le\frac\varepsilon2\Big)\ge1-\delta,\qquad P(|\xi_n-c|\ge\varepsilon)<\delta,
$$

すなわち $\lim_{n\to\infty}P(|\xi_n-c|\ge\varepsilon)=0$ である。

## 第六章　確率過程入門

本章の確率変数はすべて同じ確率空間 $(\Omega,\mathcal F,P)$ 上で定義されており、以後は繰り返さない。

## 11　ポアソン過程

## 11.1　計数過程

$N(t)$ を時間区間 $[0,t]$ に、ある種の事象が起こる回数とすると、$N(t)$ は確率変数である。$N(t)$ は 0 から $t$ までに起こった事象の個数を記録するから、 $\{N(t);t\ge0\}$ を**計数過程**（counting process）といい、$\{N(t);t\ge0\}$ を簡単に $\{N(t)\}$ と書く。

計数過程は次の条件を満たす。

1.  $t\ge0$ に対して、$N(t)$ は非負整数値をとる確率変数である。

2.  $t>s\ge0$ に対して、$N(t)\ge N(s)$ である。

3.  $t>s\ge0$ に対して、$N(t)-N(s)$ は時間区間 $(s,t]$ に事象が起こる回数である。

4.  固定された $\omega\in\Omega$ に対して、$N(t,\omega)$ は $t$ の $[0,+\infty)$ 上の関数として、単調非減少かつ右連続である。

固定された $\omega\in\Omega$ に対し、$\{N(t,\omega)\}$（$t$ の関数で、固定した $\omega$ に対するもの）を、計数過程 $\{N(t)\}$（確率変数）の一つの実現、あるいは一本の見本路という。これは、時間の経過とともに起こった事象を記録した曲線である。 この曲線は、単調非減少で右連続な階段関数である。

例：$N(t)$ が $[0,t]$ に某大学に入る自動車の台数、$[0,t]$ に受信するショートメッセージの数、$[0,t]$ に受け取る商品品質のクレームの件数、など。

**① 独立増分過程.** 互いに交わらない時間区間で起こる事象の個数が互いに独立ならば、対応する計数過程 $\{N(t)\}$ は**独立増分性**（independent increments）をもつという。 独立増分性をもつことは、任意の正整数 $n$ と $0< t_1<\dots< t_n$ に対して、確率変数

$$
N(0),\ N(t_1)-N(0),\ \dots,\ N(t_n)-N(t_{n-1})
$$

が互いに独立であることと同値である。独立増分性をもつ計数過程を**独立増分過程**という。

**② 定常増分過程.** 長さの等しい時間区間において、事象が起こる個数の確率分布が同じならば、対応する計数過程は**定常増分性**（stationary increments）をもつという。 $\forall s>0$、$t_2>t_1\ge0$ に対して、確率変数 $N(t_2)-N(t_1)$ と $N(s+t_2)-N(s+t_1)$ は同分布である。 定常増分性をもつ計数過程を**定常増分過程**という。

**例 1** 1.1　 $N(t)$ を放射性物質ポロニウムが $[0,t]$ に放出する $\alpha$ 粒子の数とすると、$\{N(t)\}$ は計数過程であり、$\{N(t)\}$ は独立増分性と定常増分性をもつ。したがって独立増分過程であり、かつ定常増分過程でもある。

## 11.2　ポアソン過程

> **【Def 1.1（ポアソン過程）】**
>
> 次の条件を満たす計数過程 $\{N(t)\}$ を、強度 $\lambda$ の**ポアソン過程**（Poisson process）という。
>
> 1.  $N(0)=0$。
>
> 2.  $\{N(t)\}$ は独立増分過程である。
>
> 3.  $\forall t>0,\ s\ge0$ に対して、$N(t+s)-N(s)$ はパラメータ $\lambda t$ のポアソン分布に従う。すなわち
> 
> $$P\big(N(t+s)-N(s)=k\big)=\frac{(\lambda t)^k}{k!}e^{-\lambda t},\qquad k=0,1,\dots$$
> 
> ここで正の定数 $\lambda$ をポアソン過程 $\{N(t)\}$ の強度という。

条件 (3) は、ポアソン過程が定常増分過程であることを示している。$(s,s+t]$ に起こる事象の個数はポアソン分布に従う。

$P(N(t+s)-N(s)=k)=\frac{(\lambda t)^k}{k!}e^{-\lambda t}$（$k=0,1,\dots$）から、確率 1 で、有限の時間区間 $[0,t]$ に Poisson process が起こす事象は有限個にとどまることが分かる。

$$
EN(t)=E\big(N(t)-N(0)\big)=\lambda t,\qquad \operatorname{var}(N(t))=\lambda t,\qquad\text{故}\ \ \lambda=\frac{EN(t)}{t},
$$

$\lambda$ は単位時間あたりに事象が起こる平均回数である。

Def 1.1 は使いやすいという利点があるが、ある過程が Poisson process かどうかを判定するには、同値な定義である Def 1.2 のほうが有効である。

> **【Def 1.2（ポアソン過程の同値な定義）】**
>
> 次の条件を満たす計数過程 $\{N(t)\}$ を、強度 $\lambda$ のポアソン過程という。 (1) $N(0)=0$。(2) $\{N(t)\}$ は独立増分過程である。(3) $\forall t\ge0$ に対して、正数 $h\to0$ のとき、
> 
> $$\begin{cases}P\big(N(t+h)-N(t)=1\big)=\lambda h+o(h),\\ P\big(N(t+h)-N(t)\ge2\big)=o(h).\end{cases}$$
>

Def 1.1 $\iff$ Def 1.2 が証明できる。

## 11.3　到着時刻の分布

$\{N(t)\}$ を強度 $\lambda$ のポアソン過程とし、$S_0=0$ と定め、$S_n$ を第 $n$ 番目の事象が起こる時刻とする。これを**第 $n$ 到着時刻**（$n$-th arrival time）という。 このとき

$$
\begin{cases}\{N(t)\ge n\}=\{S_n\le t\},\\ \{N(t)=n\}=\{S_n\le t< S_{n+1}\},\end{cases}
$$

これが Poisson process と到着時刻の最も基本的な関係である。

次に $S_n$ の確率密度を計算する。上の関係を用いると、$S_n$ の分布関数は

$$
F_n(t)=P(S_n\le t)=P(N(t)\ge n)=1-P(N(t)< n)=1-\sum_{k=0}^{n-1}P(N(t)=k)=1-\sum_{k=0}^{n-1}\frac{(\lambda t)^k}{k!}e^{-\lambda t}.
$$

$F_n(t)$ は連続で、$t=0$ を除いて連続的に微分できる。

$$
\begin{aligned} f_n(t)=\frac{dF_n(t)}{dt}&=-\Big(\sum_{k=0}^{n-1}\frac{(\lambda t)^k}{k!}(-\lambda)e^{-\lambda t}+\sum_{k=1}^{n-1}\frac{(\lambda t)^{k-1}}{(k-1)!}\lambda e^{-\lambda t}\Big) =\lambda e^{-\lambda t}\Big(\sum_{k=0}^{n-1}\frac{(\lambda t)^k}{k!}-\sum_{k=0}^{n-2}\frac{(\lambda t)^k}{k!}\Big)\\ &=\lambda\frac{(\lambda t)^{n-1}}{(n-1)!}e^{-\lambda t}=\frac{\lambda^nt^{n-1}e^{-\lambda t}}{\Gamma(n)},\qquad t\ge0, \end{aligned}
$$

これは $S_n\sim\Gamma(n,\lambda)$ であることを示している。

## 11.4　待ち時間の分布

$S_n$ を Poisson process の第 $n$ 到着時刻とし、$X_n=S_n-S_{n-1}$ を導入する。$X_n$ は第 $n-1$ 番目の事象が起こってから第 $n$ 番目の事象が起こるまでの待ち時間であり、$X_n$ を**第 $n$ 待ち時間**（$n$-th waiting time）という。

> **【Thm 1.1】**
>
> Poisson process $\{N(t)\}$ の待ち時間 $X_1,X_2,\dots$ は互いに独立で、各 $X_j$ はパラメータ $\lambda$ の指数分布 $\mathcal E(\lambda)$ に従う。

$EX_i=\frac1\lambda$ は平均待ち時間であり、$\lambda t=EN(t)$ は $[0,t]$ に起こる事象の平均回数である。したがって $(EX_i)(EN(t))=t$ が成り立ち、

$$
[0,t]\ \text{内で平均して起こる事象の数}=\frac{\text{時間}\ t}{\text{平均待ち時間}} .
$$

## 12　マルコフ連鎖

$\{X_n\}=\{X_n\mid n=0,1,\dots\}$ を確率列とする。各 $X_n$ がすべて $S$ の中の値をとるとき、$S$ を $\{X_n\}$ の**状態空間**（state space）といい、$S$ の元を状態という。 $S$ に有限個または可算個の状態しかないときは、$S$ の状態に番号を付けて、整数からなる番号の集合 $I$ を得ることができる。表記の便宜上、以後は状態をその番号で表す（一種の同型）。すると $I$ が $\{X_n\}$ の状態空間となる。 以下では、$\{X_n\}$ の状態空間は常に $I$ であるとし、$i,j,k,i_0,i_1$ などで $I$ の状態を表す。

## 12.1　マルコフ連鎖とその推移確率行列

> **【Def 2.1（マルコフ連鎖）】**
>
> $\forall$ 正整数 $n$ に対して、
> 
> $$\begin{aligned}P(X_{n+1}=j\mid X_n=i,X_{n-1}=i_{n-1},\dots,X_0=i_0)&=P(X_{n+1}=j\mid X_n=i)\\&=P(X_1=j\mid X_0=i),\end{aligned}$$
>
> が成り立つとき、$\{X_n\}$ を時間斉次マルコフ連鎖（time-homogeneous Markov chain）、略して斉次マルコフ連鎖、またはマルコフ連鎖という。 このとき
> 
> $$p_{ij}=P(X_1=j\mid X_0=i),\qquad i,j\in I$$
>
> をマルコフ連鎖 $\{X_n\}$ の**推移確率**といい、行列 $\boldsymbol P=(p_{ij})=(p_{ij})_{i,j\in I}$ を $\{X_n\}$ の**推移確率行列**（transition probability matrix）、略して推移行列という。
>

これは一階の状態における独立性に似ているが、過去と完全に独立というわけではない。 推移行列 $\boldsymbol P$ の各行の和が 1 であることは容易に分かる。

マルコフ連鎖の直観的な理解は次のとおりである。現在 $B=\{X_n=i\}$ が分かっているとき、未来 $A=\{X_{n+1}=j\}$ は過去 $C=\{X_{n-1}=i_{n-1},X_{n-2}=i_{n-2},\dots,X_0=i_0\}$ と独立である。この性質をマルコフ性（Markov property）と呼ぶのが慣例である。

> **【Thm 2.1】**
>
> 事象 $A,B,C$ について、$P(AB)>0$ のとき、条件 $P(C\mid BA)=P(C\mid B)$ と条件 $P(AC\mid B)=P(A\mid B)P(C\mid B)$ は同値である。

*証明.* 「$\Rightarrow$」：$P(C\mid BA)=P(C\mid B)\Rightarrow$

$$
P(AC\mid B)=\frac{P(CBA)}{P(B)}=\frac{P(C\mid BA)P(BA)}{P(B)}=P(C\mid B)\frac{P(BA)}{P(B)}=P(C\mid B)P(A\mid B).
$$

「$\Leftarrow$」：

$$
P(C\mid AB)=\frac{P(ABC)/P(B)}{P(AB)/P(B)}=\frac{P(AC\mid B)}{P(A\mid B)}=\frac{P(A\mid B)P(C\mid B)}{P(A\mid B)}=P(C\mid B).
$$

$\square$

Thm 2.1 は、$P(C\mid BA)=P(C\mid B)$ の必要十分条件が $P(AC\mid B)=P(A\mid B)P(C\mid B)$ であること、すなわち $B$ が起こったと分かっているとき $A$ と $C$ が独立であること、 つまり $P_B(\cdot)=P(\cdot\mid B)$ の下で $A,C$ が独立であることを示している。したがってマルコフ連鎖 $\{X_n\}$ はマルコフ性をもつ。$\forall n\ge1$ について、現在 $B=\{X_n=i\}$ が分かっているとき、 未来 $A=\{X_{n+1}=j\}$ は過去 $C=\{X_{n-1}=i_{n-1},\dots,X_0=i_0\}$ と独立である。

**例 1** 2.1　（単純ランダムウォーク）質点が直線上の整数点で単純ランダムウォークをする。質点がある状態に達した後、次に右へ 1 歩進む確率は $p$、左へ 1 歩進む確率は $q=1-p$ である。 $X_0$ を質点の初期状態、$X_n$ を時刻 $n$ における質点の状態とすると、$\{X_n\}$ はマルコフ連鎖であり、

$$
\begin{cases}p_{i,i-1}=P(X_{n+1}=i-1\mid X_n=i)=q&\text{（向左一步）},\\ p_{i,i+1}=P(X_{n+1}=i+1\mid X_n=i)=p&\text{（向右一步）}.\end{cases}
$$

**例 2** 2.2　（両端が吸収壁の単純ランダムウォーク）質点は状態 $\{1,2,\dots,n-1\}$ では eg. 2.1 の規則に従って動き、状態 $n$ または 0 に達したら、以後は永久に $n$ または 0 にとどまる。 $X_0$ を質点の初期状態、$X_n$ を時刻 $n$ における質点の状態とすると、$\{X_n\}$ はマルコフ連鎖で、

$$
p_{ij}=\begin{cases}q,&\text{when }1\le i\le n-1,\ j=i-1,\\ p,&\text{when }1\le i\le n-1,\ j=i+1,\\ 1,&\text{when }(i,j)=(0,0)\text{ 或 }(n,n),\\ 0,&\text{else},\end{cases} \qquad \boldsymbol P=\begin{pmatrix} 1&0&0&0&\cdots&0&0&0\\ q&0&p&0&\cdots&0&0&0\\ 0&q&0&p&\cdots&0&0&0\\ \vdots&&\ddots&\ddots&\ddots&&&\vdots\\ 0&0&0&\cdots&q&0&p&0\\ 0&0&0&\cdots&0&q&0&p\\ 0&0&0&\cdots&0&0&0&1 \end{pmatrix}
$$

が確率推移行列である（行 $i=0,\dots,n$、列 $j=0,\dots,n$）。

推移行列 $\boldsymbol P$ をもつマルコフ連鎖 $\{X_n\}$ はどれも、状態 $I$ の中での質点のランダムな運動として解釈できる。質点が状態 $i$ に達した後、次のステップで状態 $j$ に移る確率は $p_{ij}$ であり、これは $i$ に達する前の運動状態とは無関係である。

**復習**： ① $P(AB)>0$ ならば $P_A(C\mid B)=P(C\mid BA)$ である。 ② $P(A)>0$ で $B_j$ が完全事象系ならば、全確率の公式 $P(C\mid A)=\sum_{j=1}^\infty P(C\mid B_jA)P(B_j\mid A)$ が成り立つ。

以下ではマルコフ性を拡張する。

> **【Thm 2.2】**
>
> $I$ をマルコフ連鎖 $\{X_n\}$ の状態空間、$A,A_j\subset I$ とすると、
>
> 1.  $P(X_{n+k}=j\mid X_n=i)=P(X_k=j\mid X_0=i)$。
>
> 2.  $P(X_{n+k}=j\mid X_n=i,X_{n-1}\in A_{n-1},\dots,X_0\in A_0)=P(X_k=j\mid X_0=i)$。
>
> 3.  $P(X_{n+k}\in A\mid X_n=i,X_{n-1}\in A_{n-1},\dots,X_0\in A_0)=P(X_k\in A\mid X_0=i)$。

Thm 2.2 (3) は、$X_n=i$ が分かっている条件の下で、未来 $\{X_{n+k}\in A\}$ が過去 $C=\{X_{n-1}\in A_{n-1},\dots,X_0\in A_0\}$ と独立であることを示している。

**Note.** $\forall$ 正整数 $n$ に対して $P(X_{n+1}=j\mid X_n=i,X_{n-1}=i_{n-1},\dots,X_0=i_0)=P(X_{n+1}=j\mid X_n=i)$ だけが成り立つとき、 $\{X_n\}$ を**非斉次マルコフ連鎖**（inhomogeneous Markov chain）という。

## 12.2　コルモゴロフ–チャップマン（Chapman）方程式

Thm 2.2 (1) より、推移確率 $P(X_{n+k}=j\mid X_n=i)$ は $n$ に無関係であるから、

$$
p_{ij}^{(k)}=P(X_{n+k}=j\mid X_n=i)=P(X_k=j\mid X_0=i),\qquad i,j\in I,
$$

と定義する。$p_{ij}^{(k)}$ を $\{X_n\}$ の **$k$ ステップ推移確率**（$k$-step transition probability）、$\boldsymbol P^{(k)}=(p_{ij}^{(k)})$ を $\{X_n\}$ の $k$ ステップ推移確率行列、略して $k$ ステップ推移行列という。 $\boldsymbol P^{(1)}=\boldsymbol P$、$\boldsymbol P^{(0)}=I$ である。

> **【Thm 2.3（K–C 方程式）】**
>
> $\forall m,n\ge0$ に対して、
> 
> $$p_{ij}^{(n+m)}=\sum_{k\in I}p_{ik}^{(m)}p_{kj}^{(n)},\qquad \boldsymbol P^{(n+m)}=\boldsymbol P^{n+m}.$$
>

*証明.*

$$
\begin{aligned} p_{ij}^{(n+m)}&=P(X_{n+m}=j\mid X_0=i)=\sum_{k\in I}P(X_{n+m}=j\mid X_m=k,X_0=i)\,P(X_m=k\mid X_0=i)\\&\qquad\text{（全概率公式）}\\ &=\sum_{k\in I}P(X_{n+m}=j\mid X_m=k)\,P(X_m=k\mid X_0=i)=\sum_{k\in I}p_{kj}^{(n)}p_{ik}^{(m)} . \end{aligned}
$$

行列の形に書けば、$\boldsymbol P^{(n+m)}=\boldsymbol P^{(n)}\boldsymbol P^{(m)}=\cdots=\boldsymbol P\boldsymbol P^{(n+m-1)}=\boldsymbol P^{n+m}$ を得る。 $\square$

記述の便宜上、以下では $I=\{0,1,\dots\}$ とし、$\{X_n\}$ の 1 ステップ推移行列を $\boldsymbol P$、$X_0$ の確率分布を $p_j=P(X_0=j)$、$j\in I$ とする。 このとき $\boldsymbol\pi(0)=(p_0,p_1,\dots)$ を $\{X_n\}$ の**初期分布**（initial distribution）という。$X_n$ の確率分布 $p_j^{(n)}=P(X_n=j)$、$j\in I$、および $\boldsymbol\pi(n)=(p_0^{(n)},p_1^{(n)},\dots)$ を導入する。

> **【Thm 2.4】**
> 
> $$\boldsymbol\pi(n)=\boldsymbol\pi(n-1)\boldsymbol P=\boldsymbol\pi(0)\boldsymbol P^n .$$
>

*証明.*

$$
p_j^{(n)}=P(X_n=j)=\sum_{i\in I}P(X_n=j\mid X_{n-1}=i)\,P(X_{n-1}=i)=\sum_{i\in I}p_{ij}\,p_i^{(n-1)}=\sum_{i\in I}p_i^{(n-1)}p_{ij},
$$

すなわち $\boldsymbol\pi(n)=\boldsymbol\pi(n-1)\boldsymbol P$ であるから、$\boldsymbol\pi(n)=\boldsymbol\pi(n-1)\boldsymbol P=\boldsymbol\pi(n-2)\boldsymbol P^2=\cdots=\boldsymbol\pi(0)\boldsymbol P^n$ である。

$\square$

## 13　時系列

時間の順に並べた確率変数列 $X_1,\dots,X_n,\dots$ を**時系列**（time series）という。 多くの時系列は関数変換を施すと定常性を示す。定常性をもつ時系列を定常列という。 以後、便宜上 $\mathbb Z$ で全整数の集合、$\mathbb N_+$ で全正整数の集合を表し、$\mathbb N$ で $\mathbb Z$ または $\mathbb N_+$ を表す。

## 13.1　定常列とその自己共分散関数

> **【Def 3.1（定常列）】**
>
> 時系列 $\{X_t\}=\{X_t\mid t\in\mathbb N\}$ が
>
> 1.  任意の $t\in\mathbb N$ に対して $EX_t^2<\infty$、
>
> 2.  任意の $t\in\mathbb N$ に対して $EX_t=\mu$、
>
> 3.  任意の $t,s\in\mathbb N$ に対して $E(X_t-\mu)(X_s-\mu)=\gamma_{t-s}$
>
> を満たすとき、$\{X_t\}$ を**定常時系列**（stationary time series）、略して**定常列**という。実数列 $\{\gamma_t\}$ を $\{X_t\}$ の**自己共分散関数**（autocovariance function）という。

定義から、定常列の確率変数 $X_t$ の平均 $EX_t$ と分散 $\operatorname{var}(X_t)=E(X_t-\mu)^2$ は、いずれも $t$ に無関係な定数である。 任意の $s,t\in\mathbb N$ と $k\in\mathbb N$ に対し、$(X_t,X_s)$ と $k$ ステップずらした $(X_{t+k},X_{s+k})$ は同じ共分散をもつ（共分散は $|s-t|$ だけに依存する）。

$$
\operatorname{cov}(X_t,X_s)=\operatorname{cov}(X_{t+k},X_{s+k})=\gamma_{s-t}.
$$

共分散構造の平行移動不変性が定常列の特徴である。このため定常列を**二次モーメント定常列**ともいう。

定常列の統計的性質は、自己共分散関数に十分に表れる。時系列解析の重要な特徴の一つは、自己共分散関数を用いて定常列の統計的性質を調べることであるから、$\{\gamma_t\}$ の性質を調べておく必要がある。

分散が小さいほど、確率変数はその期待値の周りに集中する。定常列では、各確率変数が同じ分散 $\gamma_0$ と期待値 $\mu$ をもつ。 $E(X_t-\mu)(X_t-\mu)=\gamma_{t-t}=\gamma_0$ である。$\gamma_0=0$ のときは、各観測標本がすべて定数 $\mu$ であり、分析の必要がない。以後、考える定常列の分散は常に $\gamma_0=\operatorname{var}(X_t)>0$ とする。

$\gamma_t$ は次の性質を満たす。

1.  対称性：$\forall k\in\mathbb N$ に対して $\gamma_k=\gamma_{-k}$。

2.  非負定値性：$\forall n\in\mathbb N_+$ に対して、$n$ 次の自己共分散行列

$$
\Gamma_n=(\gamma_{k-j})_{k,j=1}^n=\begin{pmatrix}\gamma_0&\gamma_1&\cdots&\gamma_{n-1}\\ \gamma_1&\gamma_0&\cdots&\gamma_{n-2}\\ \vdots&\vdots&&\vdots\\ \gamma_{n-1}&\gamma_{n-2}&\cdots&\gamma_0\end{pmatrix}
$$

は非負定値行列である。

3.  有界性：$|\gamma_k|\le|\gamma_0|$、$\forall k\in\mathbb N$。

上の性質 (1)(2)(3) を満たす実数列を**非負定値列**（non-negative definite sequence）という。 したがって、定常列の自己共分散関数はすべて非負定値列である。逆に、非負定値列はどれも、ある定常列の自己共分散関数になりうることが証明できる。

**例 1** 3.1　（調和定常列）$a,b$ を定数、$U\sim U(-\pi,\pi)$ とすると、$X_t=b\cos(at+U)$、$t\in\mathbb N$ は定常列である。Actually、

$$
\begin{aligned} \mu&=EX_t=\frac1{2\pi}\int_{-\pi}^{\pi}b\cos(at+u)\,du=0,\\ \gamma_{t-s}&=E(X_tX_s)=\frac1{2\pi}\int_{-\pi}^{\pi}b^2\cos(at+u)\cos(as+u)\,du\\ &=\frac1{2\pi}\int_{-\pi}^{\pi}b^2\cdot\frac12\big[\cos(a(t+s)+2u)+\cos(a(t-s))\big]\,du\\ &=\frac{b^2}2\cos(a(t-s)). \end{aligned}
$$

この定常列の観測標本と自己共分散関数 $\gamma_k=\frac{b^2}2\cos(ak)$ は、いずれも $a$ を角周波数、$\frac{2\pi}a$ を周期とする関数である。 この例は、定常列が非常に強い周期性をもちうることを示している。

## 13.2　ホワイトノイズ

最も単純な定常列はホワイトノイズである。

> **【Def 3.2（ホワイトノイズ）】**
>
> $\{\varepsilon_t\}$ が定常列で、$\forall s,t\in\mathbb N$ に対して、
> 
> $$E\varepsilon_t=\mu,\qquad \operatorname{cov}(\varepsilon_t,\varepsilon_s)=\begin{cases}\sigma^2,&t=s,\\ 0,&t\neq s,\end{cases}$$
>
> が成り立つとき、$\{\varepsilon_t\}$ を**ホワイトノイズ**（white noise）といい、$\mathrm{WN}(\mu,\sigma^2)$ と書く。
>

$\forall t\ge0$ に対して $X_t$ が確率変数であるとき、$\{X_t\}=\{X_t\mid t\ge0\}$ を**確率過程**（stochastic process）という。

**例 2** 3.2　（ブラウン運動と正規ホワイトノイズ）確率過程 $\{X_t\}$ が (1) $X_0=0$ かつ $\forall t>s\ge0$ に対して $X_t-X_s\sim N(0,t-s)$、(2) $\{X_t\}$ が独立増分性をもつ、を満たすとき、 $\{X_t\}$ を**標準ブラウン運動**（standard Brownian motion）という。 標準ブラウン運動に対して $\varepsilon_n=X_{n+1}-X_n$（1 ステップの増分）、$n=1,2,\dots$ とおくと、$\{\varepsilon_n\}$ は標準正規ホワイトノイズである。

$$
E\varepsilon_n=0,\qquad \operatorname{cov}(\varepsilon_t,\varepsilon_s)=\begin{cases}1,&t=s,\\ 0,&t\neq s.\end{cases}
$$

## 13.3　線形定常列

実数列 $\{a_j\}$ が $\sum_{j=-\infty}^{+\infty}a_j^2<\infty$ を満たすとき、$\{a_j\}$ は二乗総和可能であるという。 二乗総和可能な実数列 $\{a_j\}$ に対し、零平均ホワイトノイズ $\{\varepsilon_t\}$ の無限移動和を

$$
X_t=\sum_{j=-\infty}^{\infty}a_j\varepsilon_{t-j},\qquad t\in\mathbb N .
$$

と定義する。

> **【線形定常列】**
>
> $\{X_t\}$ が定常列であり、自己共分散関数が
> 
> $$\gamma_k=\sigma^2\sum_{j=-\infty}^{\infty}a_ja_{j+k},\qquad k\in\mathbb N .$$
>
> であることが証明できる。
>

*証明.*

$$
\begin{aligned} \gamma_k&=\operatorname{cov}(X_s,X_{s+k})=E\Big(\sum_{j=-\infty}^{+\infty}a_j\varepsilon_{s-j}\Big)\Big(\sum_{i=-\infty}^{+\infty}a_i\varepsilon_{s+k-i}\Big) =E\sum_{i,j=-\infty}^{+\infty}a_ia_j\,\varepsilon_{s-j}\varepsilon_{s+k-i}\\ &=\sum_{i,j=-\infty}^{+\infty}a_ia_j\,E(\varepsilon_{s-j}\varepsilon_{s+k-i})=\sum_{s-j=s+k-i}a_ia_j\sigma^2 =\sigma^2\sum_{i-j=k}a_ia_j=\sigma^2\sum_{j=-\infty}^{+\infty}a_{j+k}a_j . \end{aligned}
$$

Proven! $\square$

線形定常列は、かなり広い範囲の定常列を記述する。$x_1,x_2,\dots,x_N$ を定常列の観測標本として、標本平均を

$$
\bar x=\frac1N\sum_{j=1}^Nx_j .
$$

と定義する。 $N\to\infty$ のとき、標本自己共分散関数

$$
\hat\gamma_k=\frac1N\sum_{t=1}^{N-k}(x_{t+k}-\bar x)(x_t-\bar x),\qquad1\le k\le\sqrt N
$$

が 0 に収束しさえすれば、この時系列を線形定常列で記述できる。実務で出会う定常時系列の大部分は、標本自己共分散関数 $\hat\gamma_k$ が 0 に収束する性質をもつ。 そのため線形定常列は時系列研究の重点の一つである。

応用時系列解析で最もよく使うのは**片側移動平均**（one-sided moving average）、すなわち片側無限移動和（和の項は右半分のみ）である。

$$
X_t=\sum_{j=0}^{\infty}a_j\varepsilon_{t-j},\qquad t\in\mathbb N,
$$

これは、現在の観測 $X_t$ が時刻 $t$ およびそれ以前のホワイトノイズによって生じ、時刻 $t$ より後のホワイトノイズの影響を受けないことを表す（$a_{j<0}=0$）。

## 13.4　時系列の線形フィルタリング

デジタル信号の解析・処理では、時系列 $\{X_t\}$ を**信号過程**（signal process）という。通常の定義では、信号過程の周波数は単位時間あたりの振動回数である。 通信工学の問題では、信号から高周波ノイズを除くために線形フィルタを設計することがよくあり、これを**線形ローパスフィルタ**（linear low-pass filter）という。

絶対総和可能な実数列 $H=\{h_j\}$ を**時不変線形フィルタ**（time-invariant linear filter）という。信号 $\{X_t\}$ がフィルタ $H$ を通ると、出力

$$
Y_t=\sum_{j=-\infty}^{\infty}h_jX_{t-j},\qquad t\in\mathbb N\quad\text{（無限移動和）}.
$$

が得られる。 $\{X_t\}$ が定常信号（定常列）で、期待値 $EX_t=\mu$ と自己共分散関数 $\{\gamma_k\}$ をもつならば、$\{Y_t\}$ も定常信号であることが証明できる。

$$
\mu_Y=EY_t=\sum_{j=-\infty}^{\infty}h_jEX_{t-j}=\mu\sum_{j=-\infty}^{\infty}h_j,
$$

および自己共分散関数

$$
\gamma_Y(n)=\operatorname{cov}(Y_{n+1},Y_1)=\sum_{j,k=-\infty}^{+\infty}h_jh_k\,E\big[(X_{n+1-j}-\mu)(X_{1-k}-\mu)\big]=\sum_{j,k=-\infty}^{+\infty}h_jh_k\,\gamma_{n+k-j}.
$$

$M$ を正整数として、時不変線形フィルタ $H$ を

$$
h_j=\begin{cases}\dfrac1{2M+1},&|j|\le M\ \ (\text{}j=-M,\dots,0,\dots,M\text{}),\\[4pt] 0,&|j|>M,\end{cases}
$$

を満たすようにとると、

$$
Y_t=\frac1{2M+1}(X_{t-M}+\dots+X_t+\dots+X_{t+M}),\qquad t\in\mathbb N .
$$

となる。このとき $Y_t$ は $\{X_t\}$ の逐次平均であり、定常信号 $\{X_t\}$ を平滑化する働きをもつとともに、ノイズ、特に高周波ノイズの抑制にも有効である。

**例 3** 3.3　（余弦波信号のフィルタリング）$\{\varepsilon_t\}$ を零平均定常列、$b$ を 0 でない定数、$\omega$ を $(0,\pi]$ の定数とし、確率変数 $U$ は $\{\varepsilon_t\}$ と独立で $[0,2\pi]$ 上に一様分布する（$U\sim U(0,2\pi)$）とする。このとき観測信号

$$
X_t=b\cos(\omega t+U)+\varepsilon_t,\qquad t\in\mathbb N
$$

は、余弦波信号 $\{b\cos(\omega t+U)\}$ とランダムな干渉ノイズ $\{\varepsilon_t\}$ の重ね合わせである。 eg. 3.1 より $\{b\cos(\omega t+U)\}$ は定常信号列で、分散は $\frac{b^2}2$（$\gamma_0=\frac{b^2}2$）であり、信号の強さを反映する。 ノイズの強さは $\{\varepsilon_t\}$ の分散 $\sigma^2=\operatorname{var}(\varepsilon_t)$ に反映される。信号雑音比は $\dfrac{b^2}{2\sigma^2}$ で定義でき、$\dfrac{b^2}{2\sigma^2}$ が大きいほど信号は識別しやすい。

上のフィルタ $h_j$ を用いて、信号 $X_t=b\cos(\omega t+U)+\varepsilon_t$（$t\in\mathbb N$）を処理する。処理後は

$$
\begin{aligned} Y_t&=\frac1{2M+1}(X_{t-M}+\dots+X_{t+M})=\frac1{2M+1}\sum_{j=-M}^{M}\big[b\cos(\omega(t-j)+U)+\varepsilon_{t-j}\big]\\ &=\Big(\frac1{2M+1}\sum_{j=-M}^{M}b\cos(\omega t+U)\cos(\omega j)\Big)+\eta_t, \end{aligned}
$$

（$j$ と $-j$ の 2 項をペアにする：$b[\cos(\omega(t-j)+U)+\cos(\omega(t+j)+U)]=2b\cos(\omega t+U)\cos\omega j=b\cos(\omega t+U)\cos(\omega j)+b\cos(\omega t+U)\cos(\omega(-j))$。$j=0$ の項は $b\cos(\omega t+U)=b\cos(\omega t+U)$。） ここで $\eta_t=\dfrac1{2M+1}\sum_{j=-M}^{M}\varepsilon_{t-j}$ は零平均定常列である（$\{\varepsilon_t\}$ が零平均定常列であるため）。

## 14　狭義定常列

時系列解析では、時系列 $\{X_t:t\in\mathbb N\}$ と $\{Y_t:t\in\mathbb N\}$ が同分布であるとは、$\forall$ 正整数 $n$ と $t_1,\dots,t_n\in\mathbb N$ に対して、 確率ベクトル $(X(t_1),\dots,X(t_n))$ と $(Y(t_1),\dots,Y(t_n))$ が同分布であること（$X(t)=X_t$）をいう。

> **【Def 4.1（狭義定常列）】**
>
> $\{X_t:t\in\mathbb N\}$ を時系列とする。$\forall$ 正整数 $n$ と $k\in\mathbb N$ に対して $(X_1,\dots,X_n)$ と $(X_{1+k},\dots,X_{n+k})$ が同分布ならば、$\{X_t:t\in\mathbb N\}$ を**狭義定常列**（strictly stationary sequence）という。

狭義定常列の特徴は、その分布の平行移動不変性である。$\forall$ 固定した $k\ge1$ に対して、$\{X_t:t\in\mathbb N\}$ と $\{X_{t+k}:t\in\mathbb N\}$ は同分布である。 したがって $\forall$ 多変数関数 $\phi(x_1,\dots,x_m)$ に対して、$Y_t=\phi(X_{t+1},\dots,X_{t+m})$、$t\in\mathbb N$ も狭義定常列である。

狭義定常列 $\{X_t\}$ の分散 $\operatorname{var}(X_t)$ が有限ならば、$\{X_t\}$ は必ず定常列である。

定常列：弱定常列、広義定常列。狭義定常列。

## 参考文献

1.  何书元. *概率论*. 北京：北京大学出版社，2006.
