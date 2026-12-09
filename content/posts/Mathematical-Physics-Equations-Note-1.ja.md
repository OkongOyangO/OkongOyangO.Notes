---
title: "🤤数理方程式ノート(1)｜2階常微分方程式の級数解法、線型偏微分方程式の一般解"
date: 2020-11-23T16:49:22+08:00
draft: false
math: true
tags: ["Mathematical Physics", "Differential Equations", "Special Functions", "Handwritten Notes"]
categories: ["Physics Notes"]
---

完全にネタです：）

<!--more-->

T大生がノートを書かずにサボる（咕咕咕）のはいったいどういうことなのか？ T大生といえば皆さんもよくご存じでしょうが、では T大生のノートの鳩化とはいったい何なのか、さっそく編集部が皆さんと一緒に見ていきましょう。T大生がノートをサボる、それは要するに数理方程式が難しいからです。皆さんは驚くかもしれません、数理方程式が難しいとはどういうことなのか？ 数理方程式といえば皆さんもよくご存じでしょうが、数理方程式が難しいとはいったい何なのか、さっそく編集部が皆さんと一緒に見ていきましょう。

数理方程式が難しいのは、その予備知識として2階常微分方程式の級数解法と線型偏微分方程式の一般解が含まれているからです。数理方程式がそんなに難しいなんて、と皆さんは驚くかもしれませんが、事実そうなのです。編集部もとても驚いています。以上が数理方程式が難しいという話でした。皆さんはどう思いましたか？ ぜひコメント欄で編集部に教えてください、一緒に議論しましょう！

**手書き原稿（PDF）：**[mathphys_01_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/mathphys_01/mathphys_01_handwritten.pdf)

**LaTeX 組版版（PDF）：**[mathphys_01_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/mathphys_01/mathphys_01_latex.pdf)

> 原文は知乎（中国語）に掲載：<https://zhuanlan.zhihu.com/p/307939435>

---

2020-07-06

## Chapter 1.　予備知識：2階線型 ODE の冪級数解法（一）

## 1.2　通常点と特異点

> **【Def 1.2.1（2階線型同次 ODE の標準形）】**
>
> $$\frac{d^2w}{dz^2}+p(z)\frac{dw}{dz}+q(z)w=0,$$
>
> $p(z)$、$q(z)$ は係数である。
>

方程式の一般解は係数によって完全に決まる。

解の解析性は係数の解析性によって完全に決まる。

級数解法 $\Rightarrow$ ある点 $z_0$ の近傍での無限級数。

> **【Def 1.2.2】**
>
> $p(z)$、$q(z)$ が $z_0$ で解析的 $\Rightarrow$ $z_0$ は**通常点**（ordinary point）；
> $p(z)$、$q(z)$ が $z_0$ で解析的でない $\Rightarrow$ $z_0$ は**特異点**（singular point）。

**例 1** 超幾何方程式（Hypergeometric equation）

$$
z(1-z)\frac{d^2w}{dz^2}+\big[\gamma-(1+\alpha+\beta)z\big]\frac{dw}{dz}-\alpha\beta w=0 ,
$$

このとき

$$
p(z)=\frac{\gamma-(1+\alpha+\beta)z}{z(1-z)},\qquad q(z)=-\frac{\alpha\beta}{z(1-z)},
$$

よって $z_0=0$、$z_1=1$ は特異点（有限遠）である。

**例 2** Legendre 方程式

$$
(1-x^2)\frac{d^2y}{dx^2}-2x\frac{dy}{dx}+l(l+1)y=0 .
$$

有限遠では、$x=\pm1$ が特異点である。

置換 $z=\frac1t$ を行い、$t=0$ での特異性から $z=\infty$ での特異性を判定する。

置換：

$$
\frac{d}{d(\frac1t)}=\frac{d}{dt}\frac{dt}{d(\frac1t)}=-t^2\frac{d}{dt},
$$

$$
\begin{aligned} &t^2\frac{d}{dt}\Big(t^2\frac{d}{dt}w\Big)-t^2p\Big(\frac1t\Big)\frac{dw}{dt}+q\Big(\frac1t\Big)w=0\\ \Rightarrow\ &t^4\frac{d^2w}{dt^2}+2t^3\frac{dw}{dt}-t^2p\Big(\frac1t\Big)\frac{dw}{dt}+q\Big(\frac1t\Big)w=0\\ \Rightarrow\ &\frac{d^2w}{dt^2}+\Big(\frac2t-\frac1{t^2}p\Big(\frac1t\Big)\Big)\frac{dw}{dt}+\frac1{t^4}q\Big(\frac1t\Big)w=0 . \end{aligned}
$$

$t=0$（$z=\infty$）が通常点となる条件：

$$
p\Big(\frac1t\Big)=2t+a_2t^2+\cdots,\qquad q\Big(\frac1t\Big)=b_4t^4+b_5t^5+\cdots,
$$

すなわち

$$
p(z)=\frac2z+\frac{a_2}{z^2}+\frac{a_3}{z^3}+\cdots,\qquad q(z)=\frac{b_4}{z^4}+\frac{b_5}{z^5}+\cdots .
$$

超幾何方程式：$p(z)=\dfrac{\gamma-(1+\alpha+\beta)z}{z(1-z)}$、

$$
p\Big(\frac1t\Big)=\frac{\gamma t^2-(1+\alpha+\beta)t}{t-1},
$$

$$
\frac2t-\frac1{t^2}p\Big(\frac1t\Big)=\frac2t-\frac{\gamma t-(1+\alpha+\beta)}{t(t-1)} =\frac{2(1-t)+\gamma t-(1+\alpha+\beta)}{t(1-t)}=\frac{(\gamma-2)t+(1-\alpha-\beta)}{t(1-t)} .
$$

よって $\infty$ は超幾何方程式の特異点である。

Legendre 方程式：

$$
p\Big(\frac1t\Big)=\frac{-2(\frac1t)}{1-\frac1{t^2}}=\frac{2t}{1-t^2},\qquad \frac2t-\frac1{t^2}p\Big(\frac1t\Big)=\frac2t-\frac{2}{t(1-t^2)}=-\frac{2t^2}{t(1-t^2)}=-\frac{2t}{1-t^2},
$$

$$
q\Big(\frac1t\Big)=\frac{l(l+1)}{1-\frac1{t^2}}=\frac{l(l+1)t^2}{t^2-1},\qquad \frac1{t^4}q\Big(\frac1t\Big)=\frac{l(l+1)}{t^2(t^2-1)},
$$

よって $\infty$ は特異点である。

## 1.3　通常点近傍での解

> **【Thm 1.3.1】**
>
> $p(z)$、$q(z)$ が $|z-z_0|< R$ 内で一価解析的であれば、この円内の初期値問題
>
> $$w''+pw'+qw=0,\qquad w(z_0)=c_0,\quad w'(z_0)=c_1$$
>
> は一意解 $w(z)$ をもち、かつ $w(z)$ は $|z-z_0|< R$ 内で一価解析的である。
>

*証明.* $u\triangleq w'$ とおくと、1階の連立 ODE に書き換えられる。

$$
\begin{cases} u'=-pu-qw,\\ w'=u, \end{cases}
$$

$\Rightarrow$ 積分方程式系

$$
\begin{cases} u=c_1-\displaystyle\int_{z_0}^{z}(pu+qw)\,ds,\\[2mm] w=c_0+\displaystyle\int_{z_0}^{z}u\,ds, \end{cases}\qquad |z-z_0|< R .
$$

**反復法で解く。**

$$
\begin{cases}u_0=c_1\\ w_0=c_0\end{cases}\ \xrightarrow{\text{代入}}\ \begin{cases}u_1\\ w_1\end{cases}\ \to\cdots \ \to\ \begin{cases} u_{n+1}=c_1-\displaystyle\int_{z_0}^{z}(pu_n+qw_n)\,ds,\\[2mm] w_{n+1}=c_0+\displaystyle\int_{z_0}^{z}u_n\,ds . \end{cases}
$$

漸化関係：

$$
\begin{cases} u_{n+1}-u_n=-\displaystyle\int_{z_0}^{z}\big[p(u_n-u_{n-1})+q(w_n-w_{n-1})\big]\,ds,\\[2mm] w_{n+1}-w_n=\displaystyle\int_{z_0}^{z}(u_n-u_{n-1})\,ds . \end{cases}
$$

$n=0$ を代入すると

$$
u_1=c_1-\int_{z_0}^{z}(pc_1+qc_0)\,ds,\qquad w_1=c_0+\int_{z_0}^{z}c_1\,ds .
$$

解析的 $\to$ 積分は経路によらない。$z-z_0\equiv\rho e^{i\varphi}$ とおくと

$$
u_1=c_1-\int_0^{\rho}\big(c_1p(z_0+re^{i\varphi})+c_0q(z_0+re^{i\varphi})\big)e^{i\varphi}\,dr,\qquad w_1=c_0+\int_0^{\rho}c_1e^{i\varphi}\,dr .
$$

積分経路上では、必ず $\exists\,M>0$ s.t. $|p|< M$、$|q|< M$ となる。$m=\max\{|c_0|,|c_1|\}$ とおくと、

$$
{}|u_1-u_0|<2mM\rho,\qquad |w_1-w_0|< mM\rho<2mM\rho .
$$

上の漸化関係を繰り返し用いる（積分経路は常に線分 $z_0\to z$ であり、$m$、$M$ は不変）：

$$
\begin{cases} u_{n+1}-u_n=-\displaystyle\int_{z_0}^{z}\big[p(u_n-u_{n-1})+q(w_n-w_{n-1})\big]\,ds,\\[2mm] w_{n+1}-w_n=\displaystyle\int_{z_0}^{z}(u_n-u_{n-1})\,ds, \end{cases}
$$

より

$$
{}|u_1-u_0|<2mM\rho,\qquad |w_1-w_0|<2mM\rho,
$$

$$
{}|u_2-u_1|<2M\rho(mM\rho)=\frac{m(2M\rho)^2}{2!},\qquad |w_2-w_1|<\frac{m(2M\rho)^2}{2!},
$$

$$
\vdots
$$

$$
{}|u_n-u_{n-1}|<\frac{m(2M\rho)^n}{n!},\qquad |w_n-w_{n-1}|<\frac{m(2M\rho)^n}{n!} .
$$

級数：

$$
u-c_1=(u_1-u_0)+(u_2-u_1)+\cdots,\qquad w-c_0=(w_1-w_0)+(w_2-w_1)+\cdots,
$$

一方

$$
me^{2M\rho}=m+2mM\rho+\cdots+\frac{m(2M\rho)^n}{n!}+\cdots .
$$

Weierstrass の M 判定法により、$u-c_1$ と $w-c_0$ はともに一様収束し、$u$ と $w$ はともに $|z-z_0|< R$ 内で広義一様収束する解析関数である。

次に一意性を示す。背理法：もう一つの解 $w^*$ があるとすると、

$$
\begin{cases} u-u^*=-\displaystyle\int_{z_0}^{z}\big[p(u-u^*)+q(w-w^*)\big]\,dz,\\[2mm] w-w^*=\displaystyle\int_{z_0}^{z}(u-u^*)\,dz . \end{cases}
$$

関数は領域内で解析的 $\Rightarrow$ 閉領域内で有界

$$
\Rightarrow\ \exists\,A>0\ \text{s.t.}\ |u-u^*|< A,\ |w-w^*|< A,\qquad \forall\,z\in\{|z-z_0|< R\} .
$$

上式に代入して $n$ 回反復すると

$$
{}|u-u^*|<\frac{A(2M\rho)^n}{n!},\qquad |w-w^*|<\frac{A(2M\rho)^n}{n!} .
$$

十分小さい $\rho$ に対して $n\to\infty$ とすると $|u-u^*|=0$、$|w-w^*|=0$ を得る。これにより解の一意性が示された。 $\square$

解は通常点の近傍で Taylor 級数に展開でき、最初の2項の係数は $c_0$、$c_1$ である。

**例 3** Legendre 方程式

$$
(1-x^2)\frac{d^2y}{dx^2}-2x\frac{dy}{dx}+l(l+1)y=0,
$$

$x=0$ の近傍での解を求める。

**Sol.** $x=0$ は通常点である。解を

$$
y=\sum_{k=0}^{\infty}c_kx^k ,
$$

とおくと、

$$
\begin{aligned} &\sum_{k=0}^{\infty}c_{k+2}(k+1)(k+2)x^k-x^2\sum_{k=0}^{\infty}c_kk(k-1)x^{k-2}-2x\sum_{k=0}^{\infty}c_k\,k\,x^{k-1}+l(l+1)\sum_{k=0}^{\infty}c_kx^k=0\\ \Rightarrow\ &(k+1)(k+2)c_{k+2}-k(k-1)c_k-2kc_k+l(l+1)c_k=0\\ \Rightarrow\ &(k+2)(k+1)c_{k+2}-\big[k(k+1)-l(l+1)\big]c_k=0 . \end{aligned}
$$

漸化関係が得られる：

$$
c_{k+2}=\frac{(k-l)(k+l+1)}{(k+2)(k+1)}c_k .
$$

$$
\begin{aligned} c_{2n}&=\frac{(2n-l-2)(2n+l-1)}{2n(2n-1)}c_{2n-2} =\frac{(2n-l-2)(2n+l-1)}{2n(2n-1)}\frac{(2n-l-4)(2n+l-3)}{(2n-2)(2n-3)}c_{2n-4}=\cdots\\ &=\frac{c_0}{(2n)!}(2n-l-2)(2n-l-4)\cdots(-l)\times(2n+l-1)(2n+l-3)\cdots(l+1) . \end{aligned}
$$

$\Gamma$ 関数を導入する：

$$
\Gamma(z+1)=z\Gamma(z),\qquad \Gamma(z+n+1)=(z+n)(z+n-1)\cdots(z+1)z\Gamma(z) .
$$

$\Gamma$ 関数を用いて簡単にすると

$$
\begin{aligned} c_{2n}&=\frac{c_02^{2n}}{(2n)!}\Big(n-\frac l2-1\Big)\Big(n-\frac l2-2\Big)\cdots\Big(-\frac l2\Big) \times\Big(n+\frac{l+1}2-1\Big)\Big(n+\frac{l+1}2-2\Big)\cdots\Big(\frac{l+1}2\Big)\\ &=\frac{c_02^{2n}}{(2n)!}\frac{\Gamma(n-\frac l2)}{\Gamma(-\frac l2)}\frac{\Gamma(n+\frac{l+1}2)}{\Gamma(\frac{l+1}2)} . \end{aligned}
$$

奇数項の係数：

$$
\begin{aligned} c_{2n+1}&=\frac{(2n-l-1)(2n+l)}{(2n+1)(2n)}c_{2n-1} =\frac{(2n-l-1)(2n+l)}{(2n+1)(2n)}\frac{(2n-l-3)(2n+l-2)}{(2n-1)(2n-2)}c_{2n-3}=\cdots\\ &=\frac{c_12^{2n}}{(2n+1)!}\Big(n-\frac{l-1}2-1\Big)\Big(n-\frac{l-1}2-2\Big)\cdots\Big(-\frac{l-1}2\Big)\\ &\qquad\times\Big(n+\frac l2\Big)\Big(n+\frac l2-1\Big)\cdots\Big(1+\frac l2\Big)\\ &=\frac{c_12^{2n}}{(2n+1)!}\frac{\Gamma(n-\frac{l-1}2)}{\Gamma(-\frac{l-1}2)}\frac{\Gamma(n+1+\frac l2)}{\Gamma(1+\frac l2)} . \end{aligned}
$$

したがって Legendre 方程式の解は

$$
y(x)=c_0y_1(x)+c_1y_2(x),
$$

ここで $c_0$、$c_1$ は定数であり、

$$
\begin{aligned} y_1&=\sum_{n=0}^{\infty}\frac{c_{2n}}{c_0}x^{2n}=\sum_{n=0}^{\infty}\frac{2^{2n}}{(2n)!}\frac{\Gamma(n-\frac l2)}{\Gamma(-\frac l2)}\frac{\Gamma(n+\frac{l+1}2)}{\Gamma(\frac{l+1}2)}x^{2n},\\ y_2&=\sum_{n=0}^{\infty}\frac{2^{2n}}{(2n+1)!}\frac{\Gamma(n-\frac{l-1}2)}{\Gamma(-\frac{l-1}2)}\frac{\Gamma(n+1+\frac l2)}{\Gamma(1+\frac l2)}x^{2n+1} . \end{aligned}
$$

明らかに $y_1$、$y_2$ は線型独立である。

$y(x)$ が Legendre 方程式の解なら $y(-x)$ もその解であることは容易に示せる。線型同次方程式の重ね合わせの性質より

$$
\Rightarrow\quad y_1(x)=\frac12\big[y(x)+y(-x)\big]\ \ \text{偶函数解},\qquad y_2(x)=\frac12\big[y(x)-y(-x)\big]\ \ \text{奇函数解}.
$$

$\Downarrow$

Legendre 方程式は空間反転対称性（パリティ保存）をもつ
$\Downarrow$
方程式が空間反転対称性をもつので、奇解と偶解が存在する。

一般の係数の漸化関係には $c_{k+1}$、$c_k$、$c_{k-1}$、さらにはそれ以上が同時に現れるので、$c_k$ は一般に $c_0$、$c_1$ に依存する：

$$
c_{k+1}=\sum_{l=0}^{k}d_l(k)c_l=A(k)c_0+B(k)c_1 .
$$

解の一般形：

$$
w(z)=\sum_{n=0}^{\infty}c_n(z-z_0)^n=\sum_{n=0}^{\infty}\big[A(n)c_0+B(n)c_1\big](z-z_0)^n =c_0\sum_{n=0}^{\infty}A(n)(z-z_0)^n+c_1\sum_{n=0}^{\infty}B(n)(z-z_0)^n .
$$

<strong>定理の別証明の方針：$z_0$ 近傍の解を考える。</strong>一般性を失わず $z_0=0$ とおくと、

$$
p(z)=\sum_{n=0}^{\infty}p_nz^n,\qquad q(z)=\sum_{n=0}^{\infty}q_nz^n .
$$

解が $w(z)=\sum_{n=0}^{\infty}c_nz^n$ であるとすると、

$$
\begin{aligned} \Rightarrow\ &\sum_{n=0}^{\infty}c_nn(n-1)z^{n-2}+\sum_{k=0}^{\infty}p_kz^k\sum_{l=0}^{\infty}c_l\,l\,z^{l-1}+\sum_{k=0}^{\infty}q_kz^k\sum_{l=0}^{\infty}c_lz^l=0\\ \Rightarrow\ &\sum_{n=0}^{\infty}c_{n+2}(n+2)(n+1)z^n+\sum_{n=0}^{\infty}z^n\Big(\sum_{k=0}^{n}p_{n-k}c_{k+1}(k+1)\Big)+\sum_{n=0}^{\infty}z^n\Big(\sum_{k=0}^{n}q_{n-k}c_k\Big)=0, \end{aligned}
$$

より

$$
c_{n+2}=-\frac{\sum_{k=0}^{n}\big[p_{n-k}c_{k+1}(k+1)+q_{n-k}c_k\big]}{(n+2)(n+1)} .
$$

**Q：収束半径は？**

$p(z)$、$q(z)$ が $|z|< R$ 内で収束するなら、必ず $M>1$ が存在して s.t.

$$
{}|p_k|<\frac{M}{R^{k+1}},\qquad |q_k|<\frac{M}{R^{k+2}} .
$$

十分大きな正の実数 $m$ を取り、s.t. $|c_0|< m$、$|c_1|<\dfrac{mM}{R}$ とする。すると漸化関係から

$$
{}|c_2|<\frac{m(M+1)M}{2R^2}<\frac{mM^2}{R^2} .
$$

数学的帰納法により

$$
{}|c_k|<\frac{mM^k}{R^k},
$$

が示せるので、級数は少なくとも $|z-z_0|< R/M$ 内で収束する。

図の要旨：冪級数解法によって、方程式のある領域内での解が得られる。異なる領域の解の式は互いに解析接続になっているので、ある領域の解の式から解析接続によって他の領域の解の式を導くことができる。

異なる領域の解は、互いに解析接続である。

**例 4** 1.3.2　 $w_1$ が

$$
w''+p(z)w'+q(z)w=0
$$

の解で $G_1$ で解析的であり、$\tilde w_1$ が $w_1$ の $G_2$ への解析接続である、すなわち $\forall\,z\in G_1\cap G_2$ で $\tilde w_1(z)=w_1(z)$ ならば、$\tilde w_1$ も方程式の解である。

*証明.* $g(z)=\tilde w_1''+p\tilde w_1'+q\tilde w_1$ とおくと、$g(z)$ は $G_2$ 内で解析的である。$w_1$ は $G_1$ 内での方程式の解であり、かつ $w_1\equiv\tilde w_1$、$\forall\,z\in G_1\cap G_2$ なので、

$$
\tilde w_1''+p\tilde w_1'+q\tilde w_1=0,\qquad\forall\,z\in G_1\cap G_2,
$$

したがって $\forall\,z\in G_1\cap G_2$ で $g\equiv0$ である。解析関数の一意性より、$G_2$ 内で $g$ は $g\equiv0$ でしかありえない。 $\square$

**例 5** 1.3.3　 $w_1$、$w_2$ を方程式の二つの線型独立な解（$G_1$ 内）とし、$\tilde w_1$、$\tilde w_2$ を $w_1$、$w_2$ の $G_2$ への解析接続とする。$\tilde w_1$、$\tilde w_2$ も線型独立であることを示せる。

*証明.* **Wronski 行列式**（Wronskian）

$$
\Delta[w_1,w_2]=\begin{vmatrix}w_1&w_2\\ w_1'&w_2'\end{vmatrix}\neq0,\qquad\forall\,z\in G_1 .
$$

次のようにおく。

$$
\Delta[\tilde w_1,\tilde w_2]=\begin{vmatrix}\tilde w_1&\tilde w_2\\ \tilde w_1'&\tilde w_2'\end{vmatrix}=g(z),\qquad z\in G_2,
$$

$g$ は $G_2$ で解析的である。$z\in G_1\cap G_2$ のとき $\tilde w_1\equiv w_1$、$\tilde w_2\equiv w_2$ なので、$g(z)\neq0$、$\forall\,z\in G_1\cap G_2$ となる。よって $g(z)\neq0$、$\forall\,z\in G_2$（解析関数の一意性）。 $\square$

## 2.1　確定特異点近傍での解

> **【Thm 2.1.1】**
>
> $z_0$ が $w''+p(z)w'+q(z)w=0$ の特異点であるとき、$p(z)$、$q(z)$ がともに解析的な環状領域 $0<|z-z_0|< R$ 内で、二つの線型独立な解は
>
> $$w_1(z)=(z-z_0)^{\rho_1}\sum_{k=-\infty}^{+\infty}c_k(z-z_0)^k,$$
>
> $$w_2(z)=g\,w_1(z)\ln(z-z_0)+(z-z_0)^{\rho_2}\sum_{k=-\infty}^{+\infty}d_k(z-z_0)^k,$$
>
> $\rho_1$、$\rho_2$、$g$ はいずれも定数である。
>

解を代入して $\Longrightarrow$ 漸化式を作っても、係数の一般式は得られない。一般には $-\infty\sim+\infty$ の項があるからである。

負冪の項が有限個しかないなら、$\rho_1$、$\rho_2$ を調整して級数に負冪の項がないようにできる。そのとき漸化を繰り返して $\Rightarrow$ 係数の一般式が得られる：

$$
w_1(z)=(z-z_0)^{\rho_1}\sum_{k={0}}^{+\infty}c_k(z-z_0)^k,
$$

$$
w_2(z)=g\,w_1(z)\ln(z-z_0)+(z-z_0)^{\rho_2}\sum_{k={0}}^{+\infty}d_k(z-z_0)^k .
$$

まず $\rho$ を決めなければならない。**正則解**。

- $g\neq0$：$w_2$ には対数項が余分に付くので、別々に解く必要がある；

- $g=0$：$w_2$ と $w_1$ は同じ形になる。

> **【Thm】**
>
> 方程式が特異点 $z_0$ の近傍 $0<|z-z_0|< R$ で**正則解**（regular solution）
>
> $$w_1(z)=(z-z_0)^{\rho_1}\sum_{k=0}^{+\infty}c_k(z-z_0)^k\quad(c_0\neq0),$$
>
> $$w_2(z)=g\,w_1(z)\ln(z-z_0)+(z-z_0)^{\rho_2}\sum_{k=0}^{+\infty}d_k(z-z_0)^k\quad(g\text{ 或 }d_0\neq0)$$
>
> をもつための必要十分条件：$z_0$ が $p(z)$ の高々1位の極であり、かつ $q(z)$ の高々2位の極であること。
>

> **【Def 2.1.1（確定特異点と方程式の指数）】**
>
> $z_0$ が方程式の**確定特異点**（regular singular point） $\iff$ $\begin{cases}p(z)\ \text{高々1位の極}\\ q(z)\ \text{高々2位の極}\end{cases}$ $\iff$ $(z-z_0)p(z)$ と $(z-z_0)^2q(z)$ が $z_0$ で解析的。
> このとき $\rho_1$、$\rho_2$ を正則解の**指数**（index / indicial exponent）という。

例：$z=0$、$z=1$ はいずれも超幾何方程式

$$
z(1-z)w''(z)+\big[\gamma-(1+\alpha+\beta)z\big]w'(z)-\alpha\beta w(z)=0
$$

の確定特異点であり、$z=\pm1$ はいずれも Legendre 方程式の確定特異点である。

**Q：$\infty$ は確定特異点か？**

復習：$z=\frac1t$ $\to$ 係数は $\frac2t-\frac1{t^2}p(\frac1t)$ と $\frac1{t^4}q(\frac1t)$ になる。必要十分条件：

$$
2-\frac1tp\Big(\frac1t\Big)\quad\text{与}\quad\frac1{t^2}q\Big(\frac1t\Big)\quad\text{在 } t=0 \text{ 解析},
$$

すなわち、$z=\infty$ が変換前の特異点であり、かつ $zp(z)$、$z^2q(z)$ が $\infty$ で解析的であること。$\infty$ が超幾何方程式と Legendre 方程式の確定特異点であることは容易に分かる。

**Q：確定特異点近傍の解はどう求めるか？**

A：

1.  正則解 $w_1$、$w_2$ を方程式に代入する；

2.  係数を比較し、指数と漸化関係を求める；

3.  係数の一般式を求める。

実際には：まず $w_1(z)$ を代入 $\to$ 二つの解が得られる $\to$ Solved! 解が一つしか得られない場合（$\rho_1=\rho_2$ など）$\to$ $w_2(z)$ の形を代入して解く。

$w_1$、$w_2$ は次を満たす。

$$
\begin{aligned} &\frac{d^2w_1}{dz^2}+p(z)\frac{dw_1}{dz}+q(z)w_1=0, \qquad(1)\\ &\frac{d^2w_2}{dz^2}+p(z)\frac{dw_2}{dz}+q(z)w_2=0 . \qquad(2) \end{aligned}
$$

たすき掛けに掛けて引く：$w_2\times(1)-w_1\times(2)$

$$
\Rightarrow\ w_1\frac{d^2w_2}{dz^2}-w_2\frac{d^2w_1}{dz^2}+p(z)\Big(w_1\frac{dw_2}{dz}-w_2\frac{dw_1}{dz}\Big)=0 .
$$

ここで

$$
\frac{d}{dz}\Big(w_1\frac{dw_2}{dz}-w_2\frac{dw_1}{dz}\Big)=w_1\frac{d^2w_2}{dz^2}-w_2\frac{d^2w_1}{dz^2}\qquad\text{（有两项相消！）}
$$

> **【Def（Wronski 行列式）】**
>
> $$\Delta(z)=\begin{vmatrix}w_1&w_2\\ w_1'&w_2'\end{vmatrix}=w_1w_2'-w_1'w_2 .$$
>
> 元の方程式は $\dfrac{d\Delta}{dz}+p(z)\Delta(z)=0$ となる。すなわち
>
> $$\Delta(z)=\Delta(z_0)\,e^{-\int_{z_0}^{z}p(z)\,dz} .$$
>

**Review（Wronski 行列式の性質）**

方程式の解が線型従属 $\iff$ $\Delta\equiv0$ （解析領域全体で 0） $\iff$ $\exists\,z_0\in G$ s.t. $\Delta(z_0)=0$ （一点で 0）。

$$
\Rightarrow\ w_1\frac{dw_2}{dz}-w_2\frac{dw_1}{dz}=A\,e^{-\int_{z_0}^{z}p(z)\,dz} .
$$

さらに

$$
\frac{d}{dz}\Big(\frac{w_2}{w_1}\Big)=\frac1{w_1}\frac{dw_2}{dz}-\frac{w_2}{w_1^2}\frac{dw_1}{dz},
$$

を用いると

$$
\frac{d}{dz}\Big(\frac{w_2}{w_1}\Big)=\frac1{w_1^2}A\,e^{-\int_{z_0}^{z}p(\zeta)\,d\zeta},
$$

すなわち

$$
w_2(z)=w_1(z)\int^{z}\frac{A}{(w_1(z))^2}\,e^{-\int_{z_0}^{z}p(\zeta)\,d\zeta}\,dz .
$$

図の要旨：$w_1$ は一般に級数の形なので、上式は実際には使いにくい。第二解を求める実用的な方法は、やはり正則解の形を方程式に代入して解くのが普通である。

**例 6** Legendre 方程式　 $(1-x^2)y''-2xy'+l(l+1)y=0$ の $x=1$ 付近での有界解。

**Sol.**

$$
y(x)=(x-1)^{\rho}\sum_{n=0}^{\infty}c_n(x-1)^n .
$$

とおく。方程式に代入すると：

$$
\begin{aligned} y'&=\rho(x-1)^{\rho-1}\sum_{n=0}^{\infty}c_n(x-1)^n+(x-1)^{\rho}\sum_{n=0}^{\infty}nc_n(x-1)^{n-1} =(x-1)^{\rho}\sum_{n=0}^{\infty}(\rho+n)c_n(x-1)^{n-1},\\ y''&=(x-1)^{\rho}\sum_{n=0}^{\infty}(\rho+n)(\rho+n-1)c_n(x-1)^{n-2} . \end{aligned}
$$

方程式は

$$
(1-x^2)\sum_{n=0}^{\infty}(n+\rho)(n+\rho-1)c_n(x-1)^{n-2}-2x\sum_{n=0}^{\infty}(n+\rho)c_n(x-1)^{n-1}+l(l+1)\sum_{n=0}^{\infty}c_n(x-1)^n=0,
$$

となる。すると

$$
\sum_{n=0}^{\infty}c_n\big[(n+\rho)(n+\rho+1)-l(l+1)\big](x-1)^{n+1}+2\sum_{n=0}^{\infty}c_n(n+\rho)^2(x-1)^n=0 .
$$

**指数方程式**（indicial equation） $\rho^2=0$（第2項の $n=0$）と、漸化関係

$$
c_n=-\frac{n(n-1)-l(l+1)}{2n^2}c_{n-1} .
$$

が得られる。

指数方程式の解は $\rho_1=\rho_2=0$ である。

図の要旨：Legendre 方程式の $x=1$ 点近傍における第一解は、円領域 $|x-1|<2$ 内で解析的であり、$x=1$ で有界である。第二解は必ず対数項を含み、$x=1$ を分岐点とし、$x=1$ で発散する。

$$
\begin{aligned} c_n&=\frac{(l+n)(l+1-n)}{2n^2}c_{n-1}=\frac{(l+n)(l+1-n)}{2n^2}\frac{(l+n-1)(l+1-n+1)}{2(n-1)^2}c_{n-2}=\cdots\\ &=\frac1{2^n}\frac1{(n!)^2}(l+n)(l+n-1)\cdots(l+1)\,l\,(l-1)\cdots(l+1-n)\,c_0 =\frac1{2^n(n!)^2}\frac{\Gamma(l+n+1)}{\Gamma(l-n+1)}c_0 . \end{aligned}
$$

これが Legendre 方程式の第一解（$l$ 次の**第一種 Legendre 関数**（Legendre function of the first kind））である。

>
> $$P_l(x)=\sum_{n=0}^{\infty}\frac1{(n!)^2}\frac{\Gamma(l+n+1)}{\Gamma(l-n+1)}\Big(\frac{x-1}2\Big)^n .$$
>

第二解をさらに求めるには、

$$
y_2(x)=g\,P_l(x)\ln(x-1)+\sum_{n=0}^{\infty}d_n(x-1)^n,
$$

とおき、$g$ と $\{d_n\}$ を代入によって求める。

以下では、

$$
\frac{d^2w}{dz^2}+p(z)\frac{dw}{dz}+q(z)w=0
$$

の確定特異点近傍の解を求める一般的な手順を論じ、第2解に対数項が現れない場合と現れる場合を議論する。

> **【Dis 1】**
>
> 指数が $\mathrm{Re}\,\rho_1\ge\mathrm{Re}\,\rho_2$ を満たすとき、第二解における対数項は：
>
> $\rho_1-\rho_2\neq$ 非負整数のとき；必ず含まない。
>
> $\rho_1-\rho_2=0$ のとき；必ず含む。
>
> $\rho_1-\rho_2=$ 正整数のとき；含む可能性がある。

一般性を失わず $z=0$ を確定特異点とすると、$z=0$ 近傍での Laurent 展開は

$$
p(z)=\sum_{l=0}^{\infty}p_lz^{l-1},\qquad q(z)=\sum_{l=0}^{\infty}q_lz^{l-2},
$$

第一の解

$$
w(z)=z^{\rho}\sum_{k=0}^{\infty}c_kz^k .
$$

を代入すると

$$
\begin{aligned} &\sum_{k=0}^{\infty}c_k(k+\rho)(k+\rho-1)z^{k+\rho-2}+\sum_{l=0}^{\infty}p_lz^{l-1}\cdot\sum_{k=0}^{\infty}c_k(k+\rho)z^{k+\rho-1}+\sum_{l=0}^{\infty}q_lz^{l-2}\cdot\sum_{k=0}^{\infty}c_kz^{k+\rho}=0\\ \Rightarrow\ &\sum_{k=0}^{\infty}z^k\Big[c_k(k+\rho)(k+\rho-1)+\sum_{l=0}^{k}c_{k-l}\big(p_l(k+\rho-l)+q_l\big)\Big]=0 . \end{aligned}
$$

最低次の冪を比較して

$$
c_0\big[\rho(\rho-1)+(p_0\rho+q_0)\big]=0,
$$

これが指数方程式である。

> **【指数方程式】**
>
> $$\rho(\rho-1)+p_0\rho+q_0=0,\qquad \mathrm{Re}\,\rho_1\ge\mathrm{Re}\,\rho_2,\qquad p_0=\lim_{z\to0}zp(z),\quad q_0=\lim_{z\to0}z^2q(z) .$$
>

$z^n$ の係数を比較して漸化関係を得る：

$$
\begin{aligned} &(n+\rho)(n+\rho-1)c_n+\sum_{l=0}^{n}\big(p_l(n+\rho-l)+q_l\big)c_{n-l}=0\\ =\ &\big[(n+\rho)(n+\rho-1)+(n+\rho)p_0+q_0\big]c_n+\sum_{l=1}^{n}\big(p_l(n+\rho-l)+q_l\big)c_{n-l}\\ \Rightarrow\ &c_n=-\frac{\sum_{l=1}^{n}\big(p_l(n+\rho-l)+q_l\big)c_{n-l}}{(n+\rho)(n+\rho-1)+(n+\rho)p_0+q_0} . \end{aligned}
$$

この式には $\rho$ が含まれている。$\rho=\rho_1$ を代入すれば第一の解が得られ、さらに $\rho=\rho_2$ を代入すれば $w_2(z)$ が得られる。

- $\rho_1-\rho_2\neq$ 整数のとき、二つの線型独立な特解が得られる；

- $\rho_1=\rho_2$ のとき、第二解は必ず対数項を含む。そうでなければ線型従属になる；

- $\rho_1-\rho_2=$ 正整数 $m$ のとき、係数 $\{c_n^{(2)}\}$ の中の $c_m^{(2)}$ の項を考える：

$$
c_m^{(2)}=-\frac{\sum_{l=1}^{m}\big(p_l(m+\rho_2-l)+q_l\big)c_{m-l}^{(2)}}{(m+\rho_2)(m+\rho_2-1)+p_0(m+\rho_2)+q_0} .
$$

$\rho_2+m=\rho_1$ である。上式の分母を見ると、すなわち

$$
(m+\rho_2)(m+\rho_2-1)+p_0(m+\rho_2)+q_0=\rho_1(\rho_1-1)+p_0\rho_1+q_0=0 .
$$

よって

1.  $\sum_{l=1}^{m}\big(p_l(\rho_1-l)+q_l\big)c_{m-l}^{(2)}\neq0$ のとき、$c_m^{(2)}$ は解なし；

2.  $\sum_{l=1}^{m}\big(p_l(\rho_1-l)+q_l\big)c_{m-l}^{(2)}=0$ のとき、$c_m^{(2)}$ は任意。

① の場合、第二解は必ず対数項をもつ；② の場合、第二解は対数項を含まず、$c_m=0$ と取れる。$c_m\neq0$ と取ると、解は $c_0$ と $c_m$ の線型結合を同時に含むことになり、$c_0$ の部分と $c_m$ の部分に分けられるが、$c_m$ を含む部分は $w_1$ と関係している。

## 2.2　Bessel 方程式の解

**Bessel 方程式**（Bessel equation）

$$
\frac{d^2w}{dz^2}+\frac1z\frac{dw}{dz}+\Big(1-\frac{\nu^2}{z^2}\Big)w=0,
$$

$\nu$ は定数で、$\mathrm{Re}\,\nu\ge0$ とする。$z=0$ は方程式の確定特異点、$z=\infty$ は方程式の不確定特異点である。

$|z|>0$ での解を議論する。

$$
w(z)=z^{\rho}\sum_{k=0}^{\infty}c_kz^k,\qquad c_0\neq0 .
$$

代入すると：

$$
\sum_{k=0}^{\infty}\big[c_k(k+\rho)(k+\rho-1)+c_k(k+\rho)-\nu^2c_k\big]z^{k+\rho-2}+\sum_{k=0}^{\infty}c_kz^{k+\rho}=0 .
$$

最低次の冪の係数（$c_0\neq0$）$\Rightarrow$ $\rho^2-\nu^2=0$、これが指数方程式である。$\rho_1=\nu$、$\rho_2=-\nu$ と取る。$\mathrm{Re}\,\nu\ge0$ なので $\mathrm{Re}\,\rho_1\ge\mathrm{Re}\,\rho_2$ である。

次に $z^1$ の係数を見ると

$$
c_1\big((\rho+1)^2-\nu^2\big)=0,\qquad\text{即}\quad c_1(2\rho+1)=0 .
$$

$c_1=0$（$\rho\neq-\frac12$ のとき）；$c_1$ は任意（$\rho=-\frac12$ のとき、それでも 0 と取れる）。

$z^n$ の係数の漸化関係から

$$
c_n\big[(\rho+n)^2-\nu^2\big]+c_{n-2}=0,\qquad\text{即}\quad c_n=-\frac{1}{n(n+2\rho)}c_{n-2} .
$$

偶数項の係数：

$$
\begin{aligned} c_{2n}&=-\frac{1}{2n(2n+2\rho)}c_{2n-2}=\Big(-\frac{1}{2n(2n+2\rho)}\Big)\Big(-\frac{1}{(2n-2)(2n-2+2\rho)}\Big)c_{2n-4}\\ &=\cdots=\frac{(-1)^n}{n!}\frac{1}{(\rho+1)_n}\frac{1}{2^{2n}}c_0, \end{aligned}
$$

$$
(\rho+1)_n=(\rho+1)(\rho+2)\cdots(\rho+n)=\frac{\Gamma(\rho+n+1)}{\Gamma(\rho+1)},
$$

よって

$$
c_{2n}=\frac{(-1)^n\,\Gamma(\rho+1)}{n!\,\Gamma(\rho+n+1)}\frac{c_0}{2^{2n}} .
$$

奇数項の係数：

$$
\begin{aligned} c_{2n+1}&=\Big(-\frac{1}{(2n+1)(2n+1+2\rho)}\Big)\Big(-\frac{1}{(2n-1)(2n-1+2\rho)}\Big)\cdots\Big(-\frac{1}{3\cdot(2\rho+3)}\Big)c_1\\ &=\frac{(-1)^n}{2^{2n}}\cdot\frac{1}{(3/2)_n}\frac{1}{(\rho+\frac32)_n}c_1=0 . \end{aligned}
$$

$\rho_1=\nu$ を代入すると

$$
w_1(z)=c_0z^{\nu}\sum_{k=0}^{\infty}\frac{(-1)^k}{k!\,(\nu+1)_k}\Big(\frac z2\Big)^{2k} .
$$

$c_0=\dfrac{1}{2^{\nu}\Gamma(\nu+1)}$ と取ると、

> **【$\nu$ 次 Bessel 関数】**
>
> $$J_\nu(z)=\sum_{k=0}^{\infty}\frac{(-1)^k}{k!\,\Gamma(k+\nu+1)}\Big(\frac z2\Big)^{2k+\nu} .$$
>

$\rho_2=-\nu$ を代入すると

$$
w_2(z)=c_0z^{-\nu}\sum_{k=0}^{\infty}\frac{(-1)^k}{k!\,(-\nu+1)_k}\Big(\frac z2\Big)^{2k} .
$$

$\nu\neq$ 正整数のとき、$c_0=2^{\nu}/\Gamma(-\nu+1)$ として

$$
J_{-\nu}(z)=\sum_{k=0}^{\infty}\frac{(-1)^k}{k!\,\Gamma(k-\nu+1)}\Big(\frac z2\Big)^{2k-\nu} .
$$

したがって $\rho\neq-\frac12$ のとき、解は $J_\nu(z)$、$J_{-\nu}(z)$ である。

ここで $\rho=-\frac12$ の場合（$\nu=\frac12$、$\rho_2=-\frac12$）を議論しておく。$c_1\neq0$ なら、

$$
c_{2n+1}=\frac{(-1)^n}{(3/2)_n(1)_n}\frac{1}{2^{2n}}c_1=\frac{(-1)^n}{(3/2)_n\,n!}\frac{1}{2^{2n}}c_1 ,
$$

となり

$$
z^{-1/2}\sum_{n=0}^{\infty}c_{2n+1}z^{2n+1}=c_1\sum_{n=0}^{\infty}\frac{\sqrt2\,\Gamma(\frac32)(-1)^n}{n!\,\Gamma(n+3/2)}\Big(\frac z2\Big)^{2n+\frac12} =c_1\sqrt{\frac\pi2}\,J_{1/2}(z),
$$

すなわち $w_2(z)$ に第一解をさらに重ねただけである。

**Q：Bessel 方程式を解くという課題は完了したのか？**

$\nu\neq$ 整数の場合は完了している。このとき $J_\nu(x)$ と $J_{-\nu}(x)$ の二つの解は線型独立である。

$\nu=0$ のとき、$J_\nu$ と $J_{-\nu}$ は同じ解であり、

$$
J_0(x)=\sum_{k=0}^{\infty}\frac{(-1)^k}{(k!)^2}\Big(\frac x2\Big)^{2k},
$$

第二解は対数項を含まなければならない、すなわち

$$
y_2(x)=g\,J_0(x)\ln x+\sum_{k=0}^{\infty}d_kx^k,\qquad g\neq0 .
$$

$\nu=n$、$n=1,2,3$ のときも同じ解のままである：

$$
J_{-n}(x)=\sum_{k=0}^{\infty}\frac{(-1)^k}{k!\,\Gamma(k-n+1)}\Big(\frac x2\Big)^{2k-n},
$$

$k=0,1,\cdots,n-1$ の各項の係数はすべて 0 である。$k-n=l$ とおくと、

$$
J_{-n}=\sum_{l=0}^{\infty}\frac{(-1)^{n+l}}{(n+l)!\,\Gamma(l+1)}\Big(\frac x2\Big)^{2l+n} =(-1)^n\sum_{l=0}^{\infty}\frac{(-1)^l}{l!\,\Gamma(n+l+1)}\Big(\frac x2\Big)^{2l+n}=(-1)^nJ_n,
$$

よって線型従属である。

級数解法では、もともと級数解の初項の係数は 0 でないと約束していた。$J_{-\nu}(x)$（$\nu=1,2,3,\cdots$）を導く際には $c_0=2^{\nu}/\Gamma(1-\nu)$ と取ったが、この約束を捨てると、$y_2(x)$ の級数では $k=0,1,2,\cdots$

しかしそうすると $k=n$ から係数が無限大になってしまう。

$$
c_{2k}=-\frac{1}{k(k-\nu)}\frac{1}{2^2}c_{2k-2},
$$

より、$\nu=n$ のとき、明らかに $c_{2n}$ は意味をなさず、したがってそれ以降の数項も意味を失う。第二解は必ず対数項を含む：

$$
y_2(x)=g\,J_n(x)\ln x+\sum_{k=0}^{\infty}d_kx^{k-n},\qquad g\neq0 .
$$

> **【まとめ】**
>
> $\nu\neq$ 非負整数のとき、Bessel 方程式の解は $J_\nu$ と $J_{-\nu}$；
> $\nu=0,1,2,\cdots$ のとき、解は $J_\nu$ と、対数項を含む次の関数である。
>
> $$y_2(x)=g\,J_n(x)\ln x+\sum_{k=0}^{\infty}d_kx^{k-n},\qquad g\neq0 .$$
>

**Bessel 方程式の第二解を求める別の方法**

まず $J_\nu(z)$ と $J_{-\nu}(z)$ の Wronski 行列式を計算する。

$$
\Delta[J_\nu(z),J_{-\nu}(z)]=\begin{vmatrix}J_\nu(z)&J_{-\nu}(z)\\ J_\nu'(z)&J_{-\nu}'(z)\end{vmatrix} =A\exp\Big[-\int^{z}\frac{d\zeta}{\zeta}\Big]=\frac Az .
$$

（$A\exp[\cdots]$ は $\Delta(z_0)\exp\big[-\int^{z}p(\zeta)\,d\zeta\big]$ のことである）

積分定数 $A$ を決めるために、

$$
\Delta[J_\nu(z),J_{-\nu}(z)]=J_\nu(z)J_{-\nu}'(z)-J_{-\nu}(z)J_\nu'(z),
$$

その中の $z^{-1}$ の項の係数を見つければよい。

$$
J_\nu(z)=\sum_{k=0}^{\infty}\frac{(-1)^k}{k!\,\Gamma(k+\nu+1)}(z/2)^{2k+\nu},\qquad J_{-\nu}(z)=\sum_{k=0}^{\infty}\frac{(-1)^k}{k!\,\Gamma(k-\nu+1)}(z/2)^{2k-\nu},
$$

を用いると

$$
\begin{aligned} A&=\frac{-\nu}{\Gamma(\nu+1)\Gamma(-\nu+1)}-\frac{\nu}{\Gamma(\nu+1)\Gamma(-\nu+1)}\\ &=-\frac{2\nu}{\Gamma(1+\nu)\Gamma(1-\nu)}=-\frac{2}{\Gamma(\nu)\Gamma(1-\nu)}=-\frac2\pi\sin\pi\nu, \end{aligned}
$$

$$
\Rightarrow\ \Delta(z)=-\frac{2}{\pi z}\sin\pi\nu .
$$

$\nu=n$、$n=0,1,2,\cdots$ のとき、$J_\nu$ と $J_{-\nu}$ は線型従属である。

$$
w_2(z)=\frac{c\,J_\nu(z)-J_{-\nu}(z)}{\sin\pi\nu},
$$

と取ると $\Delta[J_\nu,w_2]=\dfrac{2}{\pi z}$ となる。$w_2(z)$ が意味をもつようにするため、$J_{-n}(z)=(-1)^nJ_n(z)$、$(-1)^n=\cos\pi n$ に注意して、$c=\cos\pi\nu$ と取ればよい。

> **【Def 2.2.1（$\nu$ 次 Neumann 関数）】**
>
> $$N_\nu(z)=\frac{\cos\pi\nu\,J_\nu(z)-J_{-\nu}(z)}{\sin\pi\nu} .$$
>

$\nu=n$、$n=0,1,2,\cdots$ のときは、L’Hôpital の定理に従って極限を求める：

$$
\begin{aligned} N_n(z)&=\lim_{\nu\to n}N_\nu(z)=\lim_{\nu\to n}\frac{\cos\nu\pi\,J_\nu(z)-J_{-\nu}(z)}{\sin\nu\pi} =\frac{-\pi\sin\nu\pi\,J_\nu(z)+\cos\nu\pi\,\frac{\partial J_\nu(z)}{\partial\nu}-\frac{\partial J_{-\nu}(z)}{\partial\nu}}{\pi\cos\nu\pi}\\ &=\frac1\pi\Big[\frac{\partial J_\nu(z)}{\partial\nu}-(-1)^n\frac{\partial J_{-\nu}(z)}{\partial\nu}\Big]_{\nu=n} . \end{aligned}
$$

このページの末尾の $\frac{\partial J_{\pm\nu}}{\partial\nu}$ を代入すると：

$$
\begin{aligned} &=\frac1\pi\Big\{J_\nu(z)\ln\frac z2-\sum_{k=0}^{\infty}\frac{(-1)^k}{k!}\frac{\psi(k+\nu+1)}{\Gamma(k+\nu+1)}\Big(\frac z2\Big)^{2k+\nu}\\ &\qquad+(-1)^nJ_{-\nu}(z)\ln\frac z2-(-1)^{n}\sum_{k=0}^{\infty}\frac{(-1)^k}{k!}\frac{\psi(k-\nu+1)}{\Gamma(k-\nu+1)}\Big(\frac z2\Big)^{2k-\nu}\Big\}_{\nu=n}\\ &=\frac2\pi J_n(z)\ln\frac z2-\frac1\pi\sum_{k=0}^{\infty}\frac{(-1)^k}{k!}\frac{\psi(k+n+1)}{\Gamma(k+n+1)}\Big(\frac z2\Big)^{2k+n}\\ &\qquad-\frac1\pi\sum_{k=0}^{\infty}\frac{(-1)^k}{(k+n)!}\frac{\psi(k+1)}{\Gamma(k+1)}\Big(\frac z2\Big)^{2k+n}+(k\le n-1\ \text{的项}) \end{aligned}
$$

> **【$n$ 次 Neumann 関数】**
>
> $$\begin{aligned} N_n(z)=\ &\frac2\pi J_n(z)\ln\frac z2-\frac1\pi\sum_{k=0}^{n-1}\frac{(n-k-1)!}{k!}\Big(\frac z2\Big)^{2k-n}\\ &-\frac1\pi\sum_{k=0}^{\infty}\frac{(-1)^k}{k!\,(n+k)!}\big[\psi(n+k+1)+\psi(k+1)\big]\Big(\frac z2\Big)^{2k+n} . \end{aligned}$$
>

ここで次を用いた。

$$
J_\nu(z)=\sum_{k=0}^{\infty}\frac{(-1)^k}{k!\,\Gamma(k+\nu+1)}\Big(\frac z2\Big)^{2k+\nu},
$$

$$
\begin{aligned} \frac{\partial J_\nu(z)}{\partial\nu}&=J_\nu(z)\ln\frac z2+\sum_{k=0}^{\infty}\frac{(-1)^k}{k!}\Big(\frac z2\Big)^{2k+\nu}\frac{\partial}{\partial\nu}\Big(\frac{1}{\Gamma(k+\nu+1)}\Big)\\ &=J_\nu(z)\ln\frac z2-\sum_{k=0}^{\infty}\frac{(-1)^k}{k!}\frac{\psi(k+\nu+1)}{\Gamma(k+\nu+1)}\Big(\frac z2\Big)^{2k+\nu},\\ \frac{\partial J_{-\nu}(z)}{\partial\nu}&=-J_{-\nu}(z)\ln\frac z2+\sum_{k=0}^{\infty}\frac{(-1)^k}{k!}\frac{\psi(k-\nu+1)}{\Gamma(k-\nu+1)}\Big(\frac z2\Big)^{2k-\nu} . \end{aligned}
$$

以下では $\nu=0$ のときの Bessel 方程式の第二解を例にとる。このとき

$$
\frac{d^2w}{dz^2}+\frac1z\frac{dw}{dz}+w=0,
$$

第二解の形は

$$
\begin{aligned} w_2(z)&=g\ln z\,J_0(z)+\sum_{k=0}^{\infty}d_kz^k =g\ln z\sum_{k=0}^{\infty}\frac{(-1)^k}{k!}\frac{1}{\Gamma(k+1)}\Big(\frac z2\Big)^{2k}+\sum_{k=0}^{\infty}d_kz^k\\ &=g\ln z\sum_{k=0}^{\infty}\frac{(-1)^k}{(k!)^2}\Big(\frac z2\Big)^{2k}+\sum_{k=0}^{\infty}d_kz^k . \end{aligned}
$$

方程式に代入すると

$$
\begin{aligned} w_2'(z)&=g\sum_{k=0}^{\infty}\frac{(-1)^k}{(k!)^2}\frac12\Big(\frac z2\Big)^{2k-1} +g\ln z\sum_{k=0}^{\infty}\frac{(-1)^k}{(k!)^2}\,k\Big(\frac z2\Big)^{2k-1}+\sum_{k=0}^{\infty}kd_kz^{k-1},\\ w_2''(z)&=g\sum_{k=0}^{\infty}\frac{(-1)^k}{(k!)^2}\frac{1}{2^2}(2k-1)\Big(\frac z2\Big)^{2k-2} +g\sum_{k=0}^{\infty}\frac{(-1)^k}{(k!)^2}\frac k2\Big(\frac z2\Big)^{2k-2}\\ &\quad+g\ln z\sum_{k=0}^{\infty}\frac{(-1)^k}{(k!)^2}\,k\,\frac{2k-1}{2}\Big(\frac z2\Big)^{2k-2} +\sum_{k=0}^{\infty}k(k-1)d_kz^{k-2}, \end{aligned}
$$

$$
\begin{aligned} \Rightarrow\ &g\sum_{k=0}^{\infty}\frac{(-1)^k}{(k!)^2}\frac{1}{2^2}(2k-1)\Big(\frac z2\Big)^{2k-2} +g\sum_{k=0}^{\infty}\frac{(-1)^k}{(k!)^2}\frac k2\Big(\frac z2\Big)^{2k-2} +g\ln z\sum_{k=0}^{\infty}\frac{(-1)^k}{(k!)^2}\,k\,\frac{2k-1}{2}\Big(\frac z2\Big)^{2k-2}\\ &+\sum_{k=0}^{\infty}k(k-1)d_kz^{k-2} +g\sum_{k=0}^{\infty}\frac{(-1)^k}{(k!)^2}\frac1{2^2}\Big(\frac z2\Big)^{2k-2} +g\ln z\sum_{k=0}^{\infty}\frac{(-1)^k}{(k!)^2}\frac k2\Big(\frac z2\Big)^{2k-2} +\sum_{k=0}^{\infty}kd_kz^{k-2}\\ &+g\ln z\sum_{k=0}^{\infty}\frac{(-1)^k}{(k!)^2}\Big(\frac z2\Big)^{2k}+\sum_{k=0}^{\infty}d_kz^k=0 \end{aligned}
$$

$$
\Rightarrow\ \frac{2g}{z}J_0'(z)+\frac{d_1}{z}+\sum_{k=0}^{\infty}\big(d_{k+2}(k+2)^2+d_k\big)z^k=0
$$

$\Rightarrow$ $d_0$ は任意、$d_1=0$ であり、奇数次の係数はすべて 0 で、さらに

$$
d_{2k+2}(2k+2)^2=\frac{(-1)^k}{k!\,(k+1)!}\frac{1}{2^{2k}}\,g-d_{2k} .
$$

$d_0=g$ とおくと $d_2=0$、$d_4=-g/128$、$\cdots$ となる。

## 2.3　方程式の正則解の根源

一般性を失わず $z=0$ を方程式の**確定特異点**とすると、

$$
p(z)=\frac{p_0}{z}+\cdots,\qquad q(z)=\frac{q_0}{z^2}+\cdots .
$$

$z\to0$ では、$p_0/z$、$q_0/z^2$ の項だけが主要項となる。

$$
\Rightarrow\ \frac{d^2w}{dz^2}+\frac{p_0}{z}\frac{dw}{dz}+\frac{q_0}{z^2}w=0 .
$$

これが **Euler 方程式**（Euler equation）であり、解の形は $z^\rho$ で、パラメータ方程式

$$
\rho(\rho-1)+p_0\rho+q_0=0 .
$$

を満たす。

$\rho_1=\rho_2=\rho$ のとき、第二解は $w_2=z^\rho\ln z$ と取る。

## 2.4　Frobenius の方法

**Frobenius の方法**（Frobenius method）：第一解から出発して第二解を求める方法。

一般性を失わず $z=0$ を $w''+pw'+qw=0$ の確定特異点とする。演算子

$$
L[w]=z^2w''+z(zp)w'+(z^2q)w,
$$

を定める（$L[w]=(\text{左辺})\times z^2$；$zp$ の第1項は $p_0$、$z^2q$ の第1項は $q_0$）。$z=0$ は確定特異点なので、$L[w]$ の係数は $z=0$ の近傍で解析的である。

$$
w(z)=\sum_{n=0}^{\infty}c_nz^{n+\rho}
$$

を方程式に代入すると

$$
w''=\sum_{n=0}^{\infty}(n+\rho)(n+\rho-1)c_nz^{n+\rho-2},\qquad w'=\sum_{n=0}^{\infty}(n+\rho)c_nz^{n+\rho-1},
$$

$$
\begin{aligned} L[w]&=\sum_{n=0}^{\infty}(n+\rho)(n+\rho-1)c_nz^{n+\rho} +\Big(\sum_{k=0}^{\infty}p_kz^k\Big)\Big(\sum_{l=0}^{\infty}(l+\rho)c_lz^{l+\rho}\Big) +\Big(\sum_{k=0}^{\infty}q_kz^k\Big)\Big(\sum_{l=0}^{\infty}c_lz^{l+\rho}\Big)\\ &=\sum_{n=0}^{\infty}(n+\rho)(n+\rho-1)c_nz^{n+\rho} +\sum_{n=0}^{\infty}z^{n+\rho}\Big(\sum_{k=0}^{n}p_k(n-k+\rho)c_{n-k}\Big) +\sum_{n=0}^{\infty}z^{n+\rho}\Big(\sum_{k=0}^{n}q_kc_{n-k}\Big) . \end{aligned}
$$

次のようにおく。

$$
f_0(x)=x(x-1)+p_0x+q_0\ \ \text{（}c_n\text{ 前的系数）},\qquad f_k(x)=p_k(x-k)+q_k .
$$

$$
\Rightarrow\ L[w]=z^\rho\Big\{\sum_{n=1}^{\infty}\Big[c_nf_0(\rho+n)+\sum_{k=1}^{n}c_{n-k}f_k(n+\rho)\Big]z^n+c_0f_0(\rho)\Big\} .
$$

方程式より $\Rightarrow$ $L[w]=0$。漸化関係（$z^n$、$n=1,\cdots$ の係数が 0）を取ると

$$
c_nf_0(\rho+n)+\sum_{k=1}^{n}c_{n-k}f_k(n+\rho)=0,
$$

より

>
> $$L[w]=c_0z^\rho f_0(\rho)=c_0z^\rho(\rho-\rho_1)(\rho-\rho_2) .$$
>

$\rho_1$、$\rho_2$ のさまざまな場合を議論する：

① $\rho_1-\rho_2\neq$ 整数のとき、$\rho_1$、$\rho_2$ を上式に代入すれば二つの線型独立な解が得られる。

② $\rho_1=\rho_2$ のとき、上式は $L[w]=c_0z^\rho(\rho-\rho_1)^2$ となり、$\rho=\rho_1$ を代入すると一つの解 $w_1(z)$ が得られる。第二の解を得るために、上式の両辺を $\rho$ で微分する。

$$
L\Big[\frac{\partial w}{\partial\rho}\Big]=c_0\ln z\cdot z^\rho(\rho-\rho_1)^2+2c_0z^\rho(\rho-\rho_1) .
$$

$\rho=\rho_1$ を上式に代入すると、もう一つの線型独立な解が得られる（$\rho=\rho_1$ では $L\big[(\frac{\partial w}{\partial\rho})_{\rho=\rho_1}\big]=0$ なので、$(\frac{\partial w}{\partial\rho})_{\rho=\rho_1}$ は方程式を満たす）。

$$
w_2(z)=\Big(\frac{\partial w}{\partial\rho}\Big)_{\rho=\rho_1}=w_1(z)\ln z+z^{\rho_1}\sum_{n=1}^{\infty}\Big(\frac{\partial c_n}{\partial\rho}\Big)_{\rho=\rho_1}z^n .
$$

（$(\partial c_n/\partial\rho)_{\rho=\rho_1}$ は、正則解の形における $g\,d_n$ にほかならない）

③ $\rho_1-\rho_2=$ 正整数のとき。$\rho=\rho_2$ では **$c_m$ が発散しうる**ので、上の方法はそのままでは使えない。$c_0=c_0'(\rho-\rho_2)$ とおき、$\rho=\rho_2$ を代入すると、係数は $c_1=c_2=\cdots=c_{m-1}=0$ となる。このとき $c_m$ はもう発散せず、級数は $c_m$ に依存し、かつ $w_1$ と線型従属である。$L[w]$ に代入すると

$$
L[w]=c_0'z^\rho(\rho-\rho_1)(\rho-\rho_2)^2 .
$$

方程式の両辺を $\rho$ で微分する。

$$
L\Big[\frac{\partial w}{\partial\rho}\Big]=c_0'\ln z\,z^\rho(\rho-\rho_1)(\rho-\rho_2)^2+c_0'z^\rho(\rho-\rho_2)^2+2c_0'z^\rho(\rho-\rho_1)(\rho-\rho_2) .
$$

$\rho=\rho_2$ と取ると、もう一つの線型独立な解が得られる（このとき $L\big[(\frac{\partial w}{\partial\rho})_{\rho=\rho_2}\big]=0$ なので、方程式を満たす）。第二の解は

$$
w_2(z)=\Big(\frac{\partial w_1(z)}{\partial\rho}\Big)_{\rho=\rho_2} =\ln z\cdot z^{\rho_2}\sum_{n=m}^{\infty}(c_n)_{\rho=\rho_2}z^n+z^{\rho_2}\sum_{n=0}^{\infty}\Big(\frac{\partial c_n}{\partial\rho}\Big)_{\rho=\rho_2}z^n,
$$

ここで $c_0=c_0'(\rho-\rho_2)$ である。$w_1$ と線型従属

> **【まとめ：Frobenius 法による第二解の求め方】**
>
> $\rho$ をパラメータとみなす。
>
> - $\rho_1=\rho_2$ のとき、$\rho=\rho_1$ を $w_1$ のパラメータとみなし、$\rho$ で微分すれば第二解が得られる；
>
> - $\rho_1-\rho_2=$ 正整数のとき、$w_1$ を単純に $\rho$ で微分してはならない。

たとえば Bessel 方程式で $\nu=n>0$ のとき、第二解は $\dfrac{\partial J_\nu}{\partial\nu}$ からは得られず、係数を計算し直す必要がある（具体的には、$c_0=c_0'(\rho-\rho_2)$ とおく）。

$$
c_k=-\frac{1}{(\rho+\nu+k)(\rho-\nu+k)}c_{k-2}
$$

および $\nu=n$ より

$$
c_{2k}=-\frac{1}{2^2\big(\frac{\rho+n}2+k\big)\big(\frac{\rho-n}2+k\big)}c_{2k-2}
$$

$$
\Rightarrow\ w(z)=2^\rho\,\Gamma\Big(\frac{\rho+n}2+1\Big)\Gamma\Big(\frac{\rho-n}2+1\Big)\times\sum_{k=0}^{\infty}\frac{(-1)^k}{\Gamma(\frac{\rho+n}2+k+1)\Gamma(\frac{\rho-n}2+k+1)}\Big(\frac z2\Big)^{2k+\rho} .
$$

$\rho=-n$ のとき、因子 $2^\rho\Gamma(\frac{\rho+n}2+1)\Gamma(\frac{\rho-n}2+1)\to2^{-n}\Gamma(1-n)$ は発散する（因子に発散項が存在する）。

$\rho$ で微分して $\rho=-n$ と取ると

$$
\begin{gather*}
w_2(z)=\frac{(-1)^n}{2}\Big[2J_n(z)\ln\frac z2-\sum_{k=0}^{n-1}\frac{(n-k-1)!}{k!}\Big(\frac z2\Big)^{2k-n}\\
-\sum_{k=0}^{\infty}\frac{(-1)^k}{k!\,(k+n)!}\big[\psi(n+k+1)+\psi(k+1)\big]\Big(\frac z2\Big)^{2k+n}\Big],
\end{gather*}
$$

$N_n(z)$ と線型従属である。

本質：係数 $c_0$ を $c_0'(\rho-\rho_2)$ に取り替える。$\rho_1-\rho_2=m=$ 正整数。漸化関係より

$$
c_{2k}=\frac{(-1)^k\Gamma(\frac{\rho+n}2+1)\Gamma(\frac{\rho-n}2+1)}{2^{2k}\Gamma(\frac{\rho+n}2+k+1)\Gamma(\frac{\rho-n}2+k+1)}c_0 =\frac{(-1)^k\Gamma(\frac{\rho+n}2+1)\Gamma(\frac{\rho-n}2+1)}{2^{2k}\Gamma(\frac{\rho+n}2+k+1)\Gamma(\frac{\rho-n}2+k+1)}c_0'(\rho-\rho_2) .
$$

第二の解は

$$
\begin{aligned} w_2(z)&=\Big(\frac{\partial w_1}{\partial\rho}\Big)_{\rho=\rho_2} =\ln z\cdot z^{\rho_2}\sum_{k=m}^{\infty}(c_k)_{\rho=\rho_2}z^k+z^{\rho_2}\sum_{k=0}^{\infty}\Big(\frac{\partial c_k}{\partial\rho}\Big)_{\rho=\rho_2}z^k\\ &=\ln z\cdot\sum_{k=2n}^{\infty}(c_k)_{\rho=-n}z^{k-n}+\sum_{k=0}^{\infty}\Big(\frac{\partial c_k}{\partial\rho}\Big)_{\rho=-n}z^{k-n} \end{aligned}
$$

## Chapter 3.　予備その3：2階線型 ODE の冪級数解法（三）

## 3.1　不確定特異点近傍で解を求める方針

> **【Def 3.1.1（不確定特異点）】**
>
> $z=z_0$ が方程式の極型の特異点であって確定特異点でないとき、$z=z_0$ を方程式の**不確定特異点**（irregular singular point）という。

不確定特異点近傍の解は、通常、無限に多くの負冪の項をもつ。すなわち、不確定特異点近傍の解の Laurent 展開は「真性特異点」になる。

一般性を失わず $z=0$ を不確定特異点とし、$w(z)=e^{S(z)}$ とおいて代入すると $\Rightarrow$ $S(z)$ の満たす方程式が得られる。**最も重要な**項だけを残して、近似解 $S(z)=S_0(z)$ を得る。さらに $S(z)=S_0(z)+S_1(z)$ とおいて、$S_1(z)$ の近似解を求める $\cdots$

毎回最も重要な項だけを残すので、どの解も次の形になる。

$$
S_i(z)=a_iz^{\nu_i},\qquad \mathrm{Re}\,\nu_0<\mathrm{Re}\,\nu_1<\cdots<0 .
$$

この過程は永遠には続かない。ある解が $S_n(z)=\rho\ln z$ となるところまで求めると、対応する元の方程式の解は $z^\rho$、すなわち正則な項である。さらに続ければ定数項や正冪の項が得られ、もう特異性はない。$\Rightarrow$ 解の形は次のようになる：

> **【主項バランス法】**
>
> $$w(z)=A\,e^{S(z)}z^\rho\sum_{k=0}^{\infty}c_kz^k,\qquad c_0=1,$$
>
> ここで $S(z)=S_0(z)+S_1(z)+\cdots+S_{n-1}(z)$；$A\,e^{S(z)}z^\rho$ $\Rightarrow$ 方程式の解の**主項**である。
>

**例 7**　 $z=\infty$ は Bessel 方程式の不確定特異点である。その近傍の解を求める。

$w(z)=e^{S(z)}$ とおくと、

$$
\frac{dw}{dz}=S'(z)e^{S(z)},\qquad \frac{d^2w}{dz^2}=\big(S''(z)+S'(z)^2\big)e^{S(z)}
$$

$$
\Rightarrow\ (S''e^S+S'^2e^S)+\frac1zS'e^S+\Big(1-\frac{\nu^2}{z^2}\Big)e^S=0 .
$$

整理すると $\Rightarrow$

$$
S''+\Big(S'+\frac1z\Big)S'+1-\frac{\nu^2}{z^2}=0 .
$$

$z=\infty$ の近傍では $\dfrac{\nu^2}{z^2}=o(1)$ であり、$S''=o(S'^2)$、$\frac1z=o(S')$ を考慮する。高次の微小量を落とすと

$$
S_0'^2+1=0,
$$

すなわち $S_0'=\pm i$、よって $S_0=\pm iz$ である。

さらに $S(z)=\pm iz+S_1(z)$、$S_1(z)=o(z)$ とおいて代入すると $\Rightarrow$

$$
\begin{aligned} &S_1''(z)+\Big(\pm i+S_1'(z)+\frac1z\Big)\big(\pm i+S_1'(z)\big)+1-\frac{\nu^2}{z^2}=0\\ \Rightarrow\ &S_1''+2(\pm i)S_1'(z)+S_1'^2(z)-\frac{\nu^2}{z^2}+\Big(\pm\frac iz\Big)+\frac1zS_1'(z)=0 . \end{aligned}
$$

近似：$S_1''(z)=o(S_1')$、$S_1'=o(i)$

$$
\Rightarrow\ S_1'(z)=-\frac1{2z},\qquad\text{即}\quad S_1(z)=-\frac12\ln z .
$$

よって、Bessel 方程式の無限遠 $\infty$ での解は

$$
w(z)=A\exp\Big(\pm iz-\frac12\ln z\Big)\sum_{k=0}^{\infty}\frac{c_k}{z^k}=A\frac{\exp(\pm iz)}{\sqrt z}\sum_{k=0}^{\infty}\frac{c_k}{z^k} .
$$

**例 8** 1次元調和振動子の定常 Schrödinger 方程式

$$
\varphi''(x)+(\lambda-x^2)\varphi(x)=0 .
$$

原点は方程式の通常点であり、級数解が求められ、収束範囲は全平面となる。しかしこの解き方はよくない：$x\to\pm\infty$ で解は発散するが、量子力学は得られた解が二乗可積分であることを要求する $\Rightarrow$ $\pm\infty$ での解の振る舞いを調べる $\Rightarrow$ $\pm\infty$ での解を調べる。

$\varphi(x)=e^{S(x)}$ とおくと、

$$
S''+S'^2+\lambda-x^2=0 .
$$

$x\to\infty$ では $S''=o(S')$ と取り、同時に $\lambda=o(x^2)$ として

$$
\Rightarrow\ S'^2-x^2=0\ \Rightarrow\ S'=\pm x\ \Rightarrow\ S=\pm\frac12x^2,
$$

$S_0(x)=\pm\frac12x^2$ を得る。$S(x)=S_0(x)+S_1(x)$ とおいて代入すると

$$
\begin{aligned} &\pm1+S_1''+(\pm x+S_1')^2+\lambda-x^2=0\\ \Rightarrow\ &\pm1+S_1''\pm2xS_1'+S_1'^2+\lambda=0 . \end{aligned}
$$

$x\to\infty$：$S_1(x)=o(x^2)$、$S_1'(x)=o(x)$、$S_1''(x)=o(1)$、$S_1'(x)^2=o(xS_1'(x))$

$$
\Rightarrow\ \pm1+\lambda\pm2xS_1'=0 .
$$

$\varphi(x)$ は二乗可積分でなければならないので、

$$
\Rightarrow\ -1+\lambda=2xS_1'\ \Rightarrow\ S_1'=\frac{\frac{\lambda-1}2}{x}\ \Rightarrow\ S_1=\frac{\lambda-1}2\ln x .
$$

よって解は

$$
\varphi(x)=A\exp\Big(-\frac{x^2}2\Big)x^{\frac{\lambda-1}2}\sum_{k=0}^{\infty}\frac{c_k}{x^k} .
$$

$\varphi(x)=\exp(-x^2/2)u(x)$ とおくと、$u(x)$ の満たす方程式は Hermite 方程式である。

> **【Def 3.1.2（Hermite Equation）】**
>
> $$u''-2xu'+(\lambda-1)u=0 .$$
>

係数の漸化関係は容易に得られる：

$$
c_{k+2}=\frac{2k-\lambda+1}{(k+2)(k+1)}c_k .
$$

$\lambda-1=2n$、$n=0,1,2,\cdots$ のとき、$u(x)$ は多項式解をもつ。これを **Hermite 多項式**（Hermite polynomial）という。

**方程式の不確定特異点については、主項バランス法で求めた級数は収束するとは限らず、多くの場合は漸近級数にすぎない。**

## 3.2　常微分方程式の積分解法

2階線型同次 ODE は次のように書ける。

$$
p_0(z)\frac{d^2u}{dz^2}+p_1(z)\frac{du}{dz}+p_2(z)u=0\qquad\text{或}\qquad L[u]=0,
$$

$L$ は微分演算子 $L=p_0(z)\dfrac{d^2}{dz^2}+p_1(z)\dfrac{d}{dz}+p_2(z)$ である。

<strong>Basic Principle：積分変換を導入する。</strong>解が次の形（Fourier 変換に似ている）であるとする。

$$
u(z)=\int_CK(z,t)\,v(t)\,dt\qquad\text{（$K$：標準波；$v$：波数分布）},
$$

こうして微分方程式を解く問題は $v(t)$ を求める問題に変わる。ここで $K(z,t)$ は積分変換の核であり、積分経路 $C$ とともに、具体的な微分方程式（各種の微分方程式）に応じて選ぶ。

なぜなら

$$
L[u]=\int_CL_z[K(z,t)]\,v(t)\,dt\qquad\text{（$L_z$：$z$ を変数として作用する演算子）},
$$

適切な積分変換の核と、$t$ に作用するもう一つの線型微分演算子 $M_t$ を見つけて、

$$
L_z[K(z,t)]=M_t[K(z,t)]\qquad\text{（左辺は $z$ に、右辺は $t$ に作用する）},
$$

を満たすようにできれば、部分積分により、

$$
L[u]=\int_CK(z,t)\,\overline{M}_t[v(t)]\,dt+\big\{Q[K,v]\big\}_C,
$$

が得られる（$\{\ \}_C$ は Newton–Leibniz の記号 $f(x)\big|_a^b$ に似ている）

- $\overline{M}_t$ は $M_t$ の**随伴演算子**（adjoint operator）；

- $Q$ は $K$ と $v$ に作用する**双線型付随式**（bilinear concomitant）；

- $\{\ \}_C$ は経路 $C$ に沿った変化量を表す。

> **【積分解法】**
>
> 適切な $v(t)$ と積分経路 $C$ を見つけて、s.t.
>
> $$\overline{M}_t[v(t)]=0\quad\text{并且}\quad\big\{Q[K,v]\big\}_C=0,$$
>
> ならば、$u(z)=\displaystyle\int_CK(z,t)\,v(t)\,dt$ が微分方程式の積分形の解である。
>

よく使う積分変換：

- Laplace 変換、$K(z,t)=e^{zt}$；

- Euler 変換、$K(z,t)=(z-t)^\mu$；

- Mellin 変換、$K(z,t)=z^t$。

**Laplace 型方程式**（Laplace-type equation）の標準形：

$$
(a_0z+b_0)u''+(a_1z+b_1)u'+(a_2z+b_2)u=0 .
$$

Laplace 型方程式には Laplace 変換が便利である。

$$
\begin{aligned} L[u]&=\int_Cv(t)\,L_z[e^{zt}]\,dt =\int_Cv(t)\big\{(a_0z+b_0)t^2+(a_1z+b_1)t+(a_2z+b_2)\big\}e^{zt}\,dt\\ &=\int_Cv(t)\,M_t[e^{zt}]\,dt, \end{aligned}
$$

ここで

$$
M_t=(a_0t^2+a_1t+a_2)\frac{\partial}{\partial t}+(b_0t^2+b_1t+b_2) .
$$

このような $M_t$ 演算子は条件 $L_z[K(z,t)]=M_t[K(z,t)]$ を満たす：

$$
\begin{aligned} \text{LHS}&=(a_0z+b_0)t^2e^{zt}+(a_1z+b_1)te^{zt}+(a_2z+b_2)e^{zt},\\ \text{RHS}&=(a_0t^2+a_1t+a_2)ze^{zt}+(b_0t^2+b_1t+b_2)e^{zt}=\text{LHS}.\qquad\text{Q.E.D.} \end{aligned}
$$

部分積分を用いると、

$$
\int_Cv(t)\,M_t[e^{zt}]\,dt=\Big\{v(t)\cdot\int M_t[e^{zt}]\,dt\Big\}_C-\int_C\Big(\int M_t[e^{zt}]\,dt\Big)v'(t)\,dt
$$

が得られる。

「部分積分にまだ疑問が残る」!!!

$$
\begin{aligned} L[u]=\ &\int_C\underbrace{e^{zt}}_{K(z,t)}\underbrace{\Big\{-\frac{d}{dt}\big[(a_0t^2+a_1t+a_2)v(t)\big]+(b_0t^2+b_1t+b_2)v(t)\Big\}}_{\overline{M}_t[v(t)]}dt\\ &+\Big\{\underbrace{(a_0t^2+a_1t+a_2)v(t)e^{zt}}_{Q[K,v]}\Big\}_C . \end{aligned}
$$

すなわち、

$$
-\frac{d}{dt}\big[(a_0t^2+a_1t+a_2)v(t)\big]+(b_0t^2+b_1t+b_2)v(t)=0,
$$

を要求し、さらに適切な積分経路 $C$ を選んで s.t.

$$
\big\{Q(z,t)\big\}_C=\big\{(a_0t^2+a_1t+a_2)v(t)e^{zt}\big\}_C=0 .
$$

係数 $a_0$、$a_1$、$a_2$ が同時にゼロになることはないので、原理的に $v(t)$ が求まる：

$$
\frac{d}{dt}\ln v=\frac{b_0t^2+(b_1-2a_0)t+b_2-a_1}{a_0t^2+a_1t+a_2}=\mu+\frac{\lambda_1}{t-\alpha_1}+\frac{\lambda_2}{t-\alpha_2},
$$

すなわち

$$
v(t)=e^{\mu t}(t-\alpha_1)^{\lambda_1}(t-\alpha_2)^{\lambda_2} .
$$

また、

$$
Q(z,t)=a_0e^{(\mu+z)t}(t-\alpha_1)^{\lambda_1+1}(t-\alpha_2)^{\lambda_2+1} .
$$

積分経路は実際の状況に応じて選ぶ：

1.  $\mathrm{Re}\,\lambda_1,\mathrm{Re}\,\lambda_2>-1$ ならば、$t=\alpha_1$ から $t=\alpha_2$ への任意の区分的に滑らかな曲線、たとえば線分を取れる。

2.  $\lambda_1$、$\lambda_2$ がともに整数でなければ、二点のまわりをそれぞれ時計回り・反時計回りに一周する閉じた周回路、いわゆる**双周回路**（double-loop contour）を選べる。ただし $\lambda_1$、$\lambda_2$ に整数があると、この周回積分は 0 になり、非零の解は得られない。

3.  $\mathrm{Re}\,(\mu+z)>0$ で、ある $\lambda$ が整数でなければ、$-\infty$ から出発して対応する $\alpha$ のまわりを一周し、再び $-\infty$ に戻ることができる。

**例 9** Bessel 方程式の積分表示　 Bessel 方程式は Laplace 型方程式ではない

$$
y''+\frac1zy'+\Big(1-\frac{\nu^2}{z^2}\Big)y=0,
$$

しかし変換 $y=z^\nu u(z)$ により Laplace 型方程式に帰着できる：

$$
\begin{aligned} \Rightarrow\ &y'=\nu z^{\nu-1}u+z^\nu u',\qquad y''=z^\nu u''+2\nu z^{\nu-1}u'+\nu(\nu-1)z^{\nu-2}u\\ \Rightarrow\ &z^\nu u''+2\nu z^{\nu-1}u'+\nu(\nu-1)z^{\nu-2}u+\nu z^{\nu-2}u+z^{\nu-1}u'+z^\nu u-\nu^2z^{\nu-2}u\\ \Rightarrow\ &z^\nu u''+(2\nu+1)z^{\nu-1}u'+z^\nu u=0\\ \Rightarrow\ &zu''+(2\nu+1)u'+zu=0, \end{aligned}
$$

Laplace 型方程式になる。

前述の方法を用いると

$$
\begin{aligned} \frac{d}{dt}\ln v=\frac{v'}{v}&=\mu+\frac{\lambda_1}{t-\alpha_1}+\frac{\lambda_2}{t-\alpha_2} =\frac{b_0t^2+(b_1-2a_0)t+b_2-a_1}{a_0t^2+a_1t+a_2}\\ &=\frac{0t^2+[(2\nu+1)-2]t+0}{t^2+0t+1}=\frac{(2\nu-1)t}{t^2+1}, \end{aligned}
$$

すなわち

$$
v(t)=A(1+t^2)^{\nu-\frac12},\qquad\text{解は }u(z)=\displaystyle\int_Ce^{zt}v(t)\,dt\text{} .
$$

$\mathrm{Re}\,\nu>\frac12$ のとき、$t$ を $it$ に置き換えると、積分経路は $t$ が $-1$ から $1$ への直線（すなわち $t$ が $-i$ から $i$）にできる。$-i$、$i$ が $\alpha_1$、$\alpha_2$ であり、$\alpha_1$ から $\alpha_2$ まで $v(t)$ は 0 から 0 に変わり、$Q(K,v)$ は双線型なので、$\{Q\}_C=0$ となる。$\arg(1-t^2)$ を指定すれば、

$$
y(z)=Az^\nu\int_{-1}^{1}e^{izt}(1-t^2)^{\nu-\frac12}\,dt .
$$

解を $z$ の冪級数に展開し、$J_\nu(z)$ と比較すれば $A$ が求まる。あるいは：

$$
J_\nu(z)=\frac{(z/2)^\nu}{\sqrt\pi\,\Gamma(\nu+\frac12)}\int_{-1}^{1}e^{izt}(1-t^2)^{\nu-\frac12}\,dt .
$$

$t=\cos\theta$ とおくと、**Poisson 積分表示**（Poisson integral representation）が得られる。

> **【Poisson 積分】**
>
> $$J_\nu(z)=\frac{(z/2)^\nu}{\sqrt\pi\,\Gamma(\nu+\frac12)}\int_0^{\pi}e^{iz\cos\theta}\sin^{2\nu}\theta\,d\theta .$$
>
## Review

> **【定理（特異点近傍の解）】**
> 
> $$\frac{d^2w}{dz^2}+p(z)\frac{dw}{dz}+q(z)w=0 .$$
>
> $z=z_0$ が正則特異点ならば、$p$、$q$ がともに解析的な環状領域 $0<|z-z_0|< R$ 内で、方程式の線形独立な解は
> 
> $$w_1(z)=(z-z_0)^{\rho_1}\sum_{k=-\infty}^{+\infty}c_k(z-z_0)^k,$$
> 
> $$w_2(z)=g\,w_1(z)\ln(z-z_0)+(z-z_0)^{\rho_2}\sum_{k=-\infty}^{+\infty}d_k(z-z_0)^k .$$
>

正則解：係数の部分に負の無限大の項がない $\iff$ $z_0$ が方程式の正則特異点に対応する（$(z-z_0)p(z)$ と $(z-z_0)^2q(z)$ が $z_0$ で解析的）

$$
\Rightarrow\ \text{正則解は}\quad \begin{cases} w_1(z)=(z-z_0)^{\rho_1}\displaystyle\sum_{k={0}}^{\infty}c_k(z-z_0)^k,\\[2mm] w_2(z)=g\,w_1(z)\ln(z-z_0)+(z-z_0)^{\rho_2}\displaystyle\sum_{k={0}}^{\infty}d_k(z-z_0)^k, \end{cases}
$$

$\rho_1$、$\rho_2$：指数。

一般的な手順：① $w_1$、$w_2$ を代入 $\Rightarrow$ ② 決定方程式と漸化式 $\Rightarrow$ ③ 係数の一般的な表式。

$w_1$ を代入 $\longrightarrow$ $f(\rho)=0$ $\longrightarrow$

- $\rho_1\neq\rho_2$ $\to$ 二つの独立な解（対数部分なし）；

- $\rho_1=\rho_2$ $\to$ $w_2$ の形を代入する。

$$
\begin{cases} w_1''+pw_1'+qw_1=0\\ w_2''+pw_2'+qw_2=0 \end{cases} \ \Rightarrow\ w_1w_2''-w_2w_1''+p(w_1w_2'-w_2w_1')=0 .
$$

$(w_1w_2'-w_1'w_2)'=w_1w_2''-w_1''w_2$ であるから、

$$
\Delta\overset{\text{def}}{=}\begin{vmatrix}w_1&w_2\\ w_1'&w_2'\end{vmatrix},\qquad \Delta(z)=\Delta(z_0)\,e^{-\int_{z_0}^{z}p(z)\,dz} .
$$

$\Delta$ はすなわち Wronski 行列式である：

1.  線形従属 $\iff$ $\Delta\equiv0$；

2.  $\Delta(z_0)=0$ $\iff$ $\Delta(z)=0$、$\forall\,z,z_0\in$ 同一の解析領域。

すると

$$
w_1w_2'-w_1'w_2=A\,e^{-\int_{z_0}^{z}p(z)\,dz} .
$$

さらに

$$
\Big(\frac{w_2}{w_1}\Big)'=\frac1{w_1^2}(w_1w_2'-w_1'w_2)=\frac{A}{w_1^2}e^{-\int_{z_0}^{z}p(z)\,dz},
$$

ゆえに

$$
w_2=w_1\int\frac{A}{w_1^2}e^{-\int p(z)\,dz}\,dz\qquad\text{（一般には実用的でなく、直接代入する方がよい）} .
$$

**例 10** Legendre　 $(1-x^2)y''-2xy'+l(l+1)y=0$、$x=1$ の近傍での解。

$$
\big[-2(x-1)-(x-1)^2\big]y''+\big[-2-2(x-1)\big]y'+l(l+1)y=0,
$$

$x=1$ $\to$ 正則特異点。$y(x)=(x-1)^\rho\sum_{n=0}^{\infty}c_n(x-1)^n$ を代入する

$$
\begin{aligned} &\sum_{n=0}^{\infty}\big[-(\rho+n)(\rho+n-1)c_n-2(\rho+n)c_n+l(l+1)c_n\big](x-1)^{\rho+n}\\ &+\sum_{n=0}^{\infty}\big[-2(\rho+n)(\rho+n-1)c_n-2(\rho+n)c_n\big](x-1)^{\rho+n-1}=0 . \end{aligned}
$$

第二の和の $n=0$ の項は 0 $\Rightarrow$ $\rho(\rho-1)+\rho=\rho^2=0$、$\rho_1=\rho_2=0$；漸化式は

$$
c_n=-\frac{n(n-1)-l(l+1)}{2n^2}c_{n-1} .
$$

$$
\begin{aligned} c_n&=\frac{(l+n)(l+1-n)}{2n^2}c_{n-1} =\frac{(l+n)(l+1-n)}{2n^2}\frac{(l+n-1)(l+2-n)}{2(n-1)^2}\cdots\frac{(l+1)l}{2\cdot1^2}c_0\\ &=\frac{1}{(n!)^2}\frac{\Gamma(l+n+1)}{\Gamma(l-n+1)}\Big(\frac12\Big)^nc_0 . \end{aligned}
$$

Legendre 方程式の第一の解

$$
P_l(x)=\sum_{n=0}^{\infty}\frac1{(n!)^2}\frac{\Gamma(l+n+1)}{\Gamma(l-n+1)}\Big(\frac{x-1}2\Big)^n .
$$

第二の解

$$
y_2=g\,P_l\ln(x-1)+\sum_{n=0}^{\infty}d_n(x-1)^n,
$$

代入して $g$、$\{d_n\}$ を求めればよい。

指数が $\mathrm{Re}\,\rho_1\ge\mathrm{Re}\,\rho_2$ のとき：

$\rho_1-\rho_2\neq$ 非負整数；$w_2$ は必ず $\ln$ を含まない。

$\rho_1-\rho_2=0$；$w_2$ は必ず $\ln$ を含む。

$\rho_1-\rho_2=$ 正の整数；$w_2$ は $\ln$ を含む可能性がある。

正則特異点を、一般性を失わず 0 にとると、

$$
p(z)=\sum_{l=0}^{\infty}p_lz^{l-1},\qquad q(z)=\sum_{l=0}^{\infty}q_lz^{l-2} .
$$

解を $w(z)=z^\rho\sum_{k=0}^{\infty}c_kz^k$ とおくと、

$$
\begin{aligned} \Rightarrow\ &\sum_{k=0}^{\infty}c_k(k+\rho)(k+\rho-1)z^{k+\rho-2}+\sum_{k=0}^{\infty}c_k(k+\rho)z^{k+\rho-1}\sum_{l=0}^{\infty}p_lz^{l-1}+\sum_{k=0}^{\infty}c_kz^{k+\rho}\sum_{l=0}^{\infty}q_lz^{l-2}=0\\ \Rightarrow\ &\sum_{k=0}^{\infty}c_k(k+\rho)(k+\rho-1)z^k+\sum_{k=0}^{\infty}\sum_{l=0}^{k}\big(p_l(k+\rho-l)+q_l\big)c_{k-l}z^k=0 . \end{aligned}
$$

最低次のべき $\Rightarrow$ 決定方程式（$c_0\neq0$ であるから）

$$
\Rightarrow\ \rho(\rho-1)+p_0\rho+q_0=0 .
$$

その解を $\rho_1$、$\rho_2$ とし、$\mathrm{Re}\,\rho_1\ge\mathrm{Re}\,\rho_2$ とする。また

$$
p_0=\lim_{z\to0}zp(z),\qquad q_0=\lim_{z\to0}z^2q(z) .
$$

漸化式は次のようになる

$$
c_n=-\frac{\sum_{l=1}^{n}\big(p_l(n+\rho-l)+q_l\big)c_{n-l}}{(n+\rho)(n+\rho-1)+p_0(n+\rho)+q_0} .
$$

$\rho=\rho_1$ を代入して $w_1(z)$ が得られ、$\rho=\rho_2$ を代入して $w_2(z)$ が得られる。いま求めている特解はべき関数である $\Downarrow$

1.  $\rho_1=\rho_2$ ならば従属であり、$w_2$ にはさらに必ず対数項が現れる；

2.  $\rho_1-\rho_2\neq$ 整数ならば、必ず独立；

3.  $\rho_1-\rho_2=$ 正の整数 $m$ のとき、$w_2$ に $\ln$ 項がないとすると、第二の係数列の第 $m$ 項は

$$
c_m^{(2)}=-\frac{\sum_{l=1}^{m}\big(p_l(m+\rho_2-l)+q_l\big)c_{m-l}^{(2)}}{(m+\rho_2)(m+\rho_2-1)+p_0(m+\rho_2)+q_0},\qquad m+\rho_2=\rho_1 .
$$

分母が 0 $\longrightarrow$

1.  $\sum_{l=1}^{m}\big(p_l(\rho_1-l)+q_l\big)c_{m-l}^{(2)}\neq0$：解なし（純粋なべき級数解は存在しない）、必ず $\ln$ を含む；

2.  $\sum_{l=1}^{m}\big(p_l(\rho_1-l)+q_l\big)c_{m-l}^{(2)}=0$：解あり、$c_m^{(2)}$ は任意；$c_0^{(2)}=0$ とおくと、$w_2$ は $c_m^{(2)}$ のみに依存するべき級数となる。

**例 11** Bessel

$$
w''+\frac1zw'+\Big(1-\frac{\nu^2}{z^2}\Big)w=0\qquad(\mathrm{Re}\,\nu\ge0),
$$

$$
w(z)=z^\rho\sum_{k=0}^{\infty}c_kz^k,\qquad c_0\neq0,
$$

$w_1$ の形を代入する（$c_0\neq0$ は $\rho$ を一意にするため）。代入すると

$$
\begin{aligned} &\sum\big[c_k(k+\rho)(k+\rho-1)+(k+\rho)c_k-\nu^2c_k\big]z^{k+\rho-2}+\sum c_kz^{k+\rho}=0\\ \Rightarrow\ &\sum_{k=0}^{\infty}c_k\big[(k+\rho)^2-\nu^2\big]z^k+\sum_{k=0}^{\infty}c_kz^{k+2}=0 . \end{aligned}
$$

決定方程式 $\rho^2-\nu^2=0$、$\rho_1=\nu$、$\rho_2=-\nu$ とおく。さらに

$$
c_1\big[(\rho+1)^2-\nu^2\big]=0\ \Rightarrow\ c_1(2\rho+1)=0,
$$

$c_1=0$ とおける（$\rho$ が $-\frac12$ かどうかによらず）。漸化式 $\Rightarrow$ $c_n=-\dfrac{c_{n-2}}{n(n+2\rho)}$

$$
\begin{aligned} \Rightarrow\ c_{2n}&=-\frac1{2^2}\frac{1}{n(n+\rho)}c_{2(n-1)} =(-1)^2\Big(\frac1{2^2}\Big)^2\frac{1}{n(n-1)(n+\rho-1)(n+\rho)}c_{2(n-2)}\\ &=\cdots=(-1)^n\frac1{2^{2n}}\frac{1}{(n\cdots1)\big[(\rho+1)\cdots(n+\rho)\big]}c_0 =\frac{(-1)^n}{n!}\frac{1}{(\rho+1)_n}\frac{c_0}{2^{2n}} . \end{aligned}
$$

奇数番目の項はすべて 0（$c_1=0$）。$\rho_1=\nu$ を代入すると

$$
w_1(z)=c_0z^\nu\sum_{k=0}^{\infty}\frac{(-1)^k}{k!\,(\nu+1)_k}\Big(\frac z2\Big)^{2k},
$$

$c_0=\dfrac{1}{2^\nu\Gamma(\nu+1)}$ とおくと、解

$$
J_\nu(z)=\sum_{k=0}^{\infty}\frac{(-1)^k}{k!\,\Gamma(k+\nu+1)}\Big(\frac z2\Big)^{2k+\nu} .
$$

$\nu\neq$（正の）整数のとき、$c_0\triangleq2^\nu/\Gamma(-\nu+1)$ とおくと

$$
J_{-\nu}(z)=\sum_{k=0}^{\infty}\frac{(-1)^k}{k!\,\Gamma(k-\nu+1)}\Big(\frac z2\Big)^{2k-\nu} .
$$

$\rho=-\frac12$ ならば、$c_1\neq0$ とおくと、

$$
c_{2n+1}=\frac{(-1)^n}{(3/2)_n(1)_n}\frac1{2^{2n}}c_1,
$$

$z^{-1/2}\sum c_{2n+1}z^{2n+1}$ （$w_2$ の奇数番目の項の部分）は

$$
=c_1\sum_{n=0}^{\infty}\frac{(-1)^n}{n!\,\Gamma(n+3/2)}\Big(\frac z2\Big)^{2n+\frac12}\sqrt{\frac\pi2}=c_1\sqrt{\pi/2}\,J_{1/2}(z),
$$

$w_2$ は結局 $w_1$ をさらに重ね合わせたものにすぎない。

$\nu=0$ のとき、第一の解は

$$
J_0(x)=\sum_{k=0}^{\infty}\frac{(-1)^k}{(k!)^2}\Big(\frac x2\Big)^{2k},
$$

第二の解は必ず対数項を持つ

$$
y_2(x)=g\,J_0(x)\ln x+\sum_{k=0}^{\infty}d_kx^k .
$$

$\nu=1,2,3,\cdots$ のとき、

$$
\begin{aligned} J_{-n}(x)&=\sum_{k=0}^{\infty}\frac{(-1)^k}{k!\,\Gamma(k-n+1)}\Big(\frac x2\Big)^{2k-n} =\sum_{l=0}^{\infty}\frac{(-1)^{n+l}}{(n+l)!\,\Gamma(l+1)}\Big(\frac x2\Big)^{2(n+l)-n}\\ &=(-1)^n\sum_{l=0}^{\infty}\frac{(-1)^l}{l!\,\Gamma(n+l+1)}\Big(\frac x2\Big)^{2l+n}=(-1)^nJ_n(x) . \end{aligned}
$$

$$
\Delta[J_\nu,J_{-\nu}]=A\exp\Big(-\int^{z}\frac{d\zeta}{\zeta}\Big)=\frac Az,\qquad \Delta=J_\nu J_{-\nu}'-J_{-\nu}J_\nu' ,
$$

$\Delta$ の $z^{-1}$ の項を見つければ $A$ が得られる。

$$
J_\nu(z)=\sum_{k=0}^{\infty}\frac{(-1)^k}{k!\,\Gamma(k+\nu+1)}\Big(\frac z2\Big)^{2k+\nu},\qquad J_{-\nu}(z)=\sum_{k=0}^{\infty}\frac{(-1)^k}{k!\,\Gamma(k-\nu+1)}\Big(\frac z2\Big)^{2k-\nu},
$$

$$
\begin{aligned} A&=\frac1{\Gamma(\nu+1)}\cdot\frac1{\Gamma(1-\nu)}\cdot(-\nu)-\frac1{\Gamma(1-\nu)}\frac1{\Gamma(1+\nu)}\cdot(\nu)\\ &=-\frac{2\nu}{\Gamma(1+\nu)\Gamma(1-\nu)}=-\frac{2}{\Gamma(\nu)\Gamma(1-\nu)}=-\frac2\pi\sin\pi\nu, \end{aligned}
$$

ゆえに

$$
\Delta[J_\nu,J_{-\nu}]=-\frac{2\sin\pi\nu}{\pi z} .
$$

$\nu=0,1,2,\cdots$ のとき、$\Delta=0$。そこで

$$
w_2(z)=\frac{c\,J_\nu-J_{-\nu}}{\sin\pi\nu}\qquad\text{（$c\,J_\nu$ の項は $J_\nu$ と従属）},
$$

すると $\Delta[J_\nu,w_2]=\dfrac{2}{\pi z}$。$w_2(z)$ が意味を持つようにするため、$J_{-n}=(-1)^nJ_n$ であるから、$c=\cos\pi\nu$ とおくと

$$
N_\nu(z)=\frac{\cos\pi\nu\,J_\nu(z)-J_{-\nu}(z)}{\sin\pi\nu} .
$$

$\nu=0,1,2,\cdots$ のとき、

$$
\begin{aligned} N_n(z)&=\lim_{\nu\to n}\frac{\cos\nu\pi\,J_\nu(z)-J_{-\nu}(z)}{\sin\nu\pi} =\frac1\pi\Big(\frac{\partial J_\nu(z)}{\partial\nu}-(-1)^n\frac{\partial J_{-\nu}(z)}{\partial\nu}\Big)_{\nu=n}\\ &=\frac2\pi J_n\ln\frac z2-\frac1\pi\sum_{k=0}^{n-1}\frac{(n-k-1)!}{k!}\Big(\frac z2\Big)^{2k-n}\\ &\qquad-\frac1\pi\sum_{k=0}^{\infty}\frac{(-1)^k}{k!\,(n+k)!}\big[\psi(n+k+1)+\psi(k+1)\big]\Big(\frac z2\Big)^{2k+n}, \end{aligned}
$$

$$
\psi(\zeta)=\frac{\Gamma'(\zeta)}{\Gamma(\zeta)} .
$$

**正則解の根源**

$$
p(z)=\frac{p_0}{z}+\cdots,\qquad q(z)=\frac{q_0}{z^2}+\cdots,
$$

$z\to0$ のとき、$p$、$q$ は最初の項だけが支配的になる

$$
\to\ \frac{d^2w}{dz^2}+\frac{p_0}{z}\frac{dw}{dz}+\frac{q_0}{z^2}w=0\qquad\text{あるいは}\qquad z^2\frac{d^2w}{dz^2}+p_0z\frac{dw}{dz}+q_0w=0,
$$

Euler 方程式であり、解は $w=z^\rho$、$\rho$ は $\rho(\rho-1)+p_0\rho+q_0=0$ を満たす。$\rho_1=\rho_2=\rho$ のとき、第二の解は $w_2=z^\rho\ln z$。

**2.4　Frobenius の方法**

一般性を失わず $z=0$ を $w''+pw'+qw=0$ の正則特異点とし、演算子

$$
L=z^2\frac{d^2}{dz^2}+z(zp)\frac{d}{dz}+(z^2q),
$$

$L[w]$ は $z=0$ の近傍で解析的である。$w(z)=\sum_{n=0}^{\infty}c_nz^{n+\rho}$ を代入すると

$$
L[w]=z^\rho\Big\{\sum_{n=1}^{\infty}\Big[c_nf_0(\rho+n)+\sum_{k=1}^{n}c_{n-k}f_k(\rho+n)\Big]z^n+c_0f_0(\rho)\Big\},
$$

$$
f_0(x)=x(x-1)+p_0x+q_0,\quad f_k(x)=p_k(x-k)+q_k .
$$

漸化式より（$L[w]=0$ であるから）

$$
c_nf_0(\rho+n)+\sum_{k=1}^{n}c_{n-k}f_k(\rho+n)=0,\qquad n=1,2,\cdots
$$

$$
\Rightarrow\ L[w]=c_0f_0(\rho)z^\rho=c_0z^\rho(\rho-\rho_1)(\rho-\rho_2) .
$$

- $\rho_1-\rho_2\neq$ 整数のとき、$\rho=\rho_1$、$\rho=\rho_2$ を $w=z^\rho\sum c_kz^k$ に代入すれば、上式により線形独立な解が得られる。

- $\rho_1=\rho_2$ のとき、$L[w]=c_0z^\rho(\rho-\rho_1)^2$、$\rho=\rho_1$ を代入して $w_1(z)$ が得られる。$w_2$ を得るために、両辺を $\rho$ で偏微分する

$$
\frac{\partial}{\partial\rho}\big(L[w]\big)=L\Big[\frac{\partial w}{\partial\rho}\Big]=c_0\ln z\cdot z^\rho(\rho-\rho_1)^2+2c_0z^\rho(\rho-\rho_1)
$$

（$\frac{\partial}{\partial\rho}$ は $\rho$ に、$L$ は $z$ に作用するので、交換できる）。よって $\frac{\partial w}{\partial\rho}$ について $L\big[(\frac{\partial w}{\partial\rho})_{\rho=\rho_1}\big]=0$ が成り立ち、すると

$$
w_2(z)=\Big(\frac{\partial w}{\partial\rho}\Big)_{\rho=\rho_1}=w_1(z)\ln z+z^{\rho_1}\sum_{n=1}^{\infty}\Big(\frac{\partial c_n}{\partial\rho}\Big)_{\rho=\rho_1}z^n .
$$

- $\rho_1-\rho_2=$ 正の整数 $m$ のとき、$\rho=\rho_2$ では $c_m$ が発散しうる。$c_0=c_0'(\rho-\rho_2)$ ととり、$\rho=\rho_2$ では $c_0=c_1=\cdots=c_{m-1}=0$ となり、$c_m$ はもはや発散せず、級数は $c_m$ に依存して $w_1$ と線形従属になる。

$$
L[w]=c_0'z^\rho(\rho-\rho_1)(\rho-\rho_2)^2 .
$$

$$
L\Big[\frac{\partial w}{\partial\rho}\Big]=c_0'\ln z\cdot z^\rho(\rho-\rho_1)(\rho-\rho_2)^2+c_0'z^\rho(\rho-\rho_2)^2+2c_0'z^\rho(\rho-\rho_1)(\rho-\rho_2) .
$$

$\rho=\rho_2$ とおくと、もう一つの線形独立な解は

$$
w_2(z)=\Big(\frac{\partial w}{\partial\rho}\Big)_{\rho=\rho_2}=\ln z\cdot z^{\rho_2}\sum_{n=m}^{\infty}(c_n)_{\rho=\rho_2}z^n+z^{\rho_2}\sum_{n=0}^{\infty}\Big(\frac{\partial c_n}{\partial\rho}\Big)_{\rho=\rho_2}z^n,
$$

ただし $c_0=c_0'(\rho-\rho_2)$。

> **【まとめ（Frobenius の方法）】**
>
> 1.  $\rho_1-\rho_2\neq$ 整数：$w_1$、$w_2$ はともにべき級数；
>
> 2.  $\rho_1=\rho_2$：$w_2=\big(\frac{\partial w}{\partial\rho}\big)_{\rho=\rho_1}$；
>
> 3.  $\rho_1-\rho_2=$ 正の整数 $m$：$w_2=\big(\frac{\partial w}{\partial\rho}\big)_{\rho=\rho_2}$、$c_0=c_0'(\rho-\rho_2)$。

**3.1　非正則特異点の近傍での解**

通常は無限に多くの負べき項が現れる。$z=0$ を非正則特異点とする。主要項の釣り合いの方法：$w(z)=e^{S(z)}$ とおき、方程式の重要な項を残す $\Rightarrow$ 近似解 $S(z)=S_0(z)$。さらに $S(z)=S_0(z)+S_1(z)+\cdots$ とおき、$S_n(z)=\rho\ln z$（べき級数に達する）となるまで続けると、$e^{S_n(z)}=z^\rho$ となり、方程式は正則な項になる。解の形は

$$
w(z)=A\,e^{S(z)}z^\rho\sum_{k=0}^{\infty}c_kz^k,\qquad c_0=1 .
$$

**3.2　常微分方程式の積分による解法**

$$
L=p_0(z)\frac{d^2}{dz^2}+p_1(z)\frac{d}{dz}+p_2(z) .
$$

積分変換を導入する

$$
u(z)=\int_CK(z,t)\,v(t)\,dt\qquad\text{（$K$：核、標準形；$v$：分布）}.
$$

$L[u]=\displaystyle\int_CL_z[K(z,t)]\,v(t)\,dt$ であるから、適当な核と、$t$ に関するもう一つの線形微分演算子 $M_t$ を見つけることができれば、

$$
L_z[K(z,t)]=M_t[K(z,t)],
$$

部分積分により

$$
L[u]=\int_CK(z,t)\,\overline{M}_t[v(t)]\,dt+\big\{Q[K,v]\big\}_C .
$$

適当な $v(t)$ と積分路 $C$ があって、$\overline{M}_t[v(t)]=0$ かつ $\{Q[K,v]\}_C=0$ ならば、すると

$$
u(z)=\int_CK(z,t)\,v(t)\,dt\qquad\text{（このとき }L[u]=0\text{）},
$$

すなわち積分形の解が得られる。

Laplace 型：$K(z,t)=e^{zt}$、$p_i=a_iz+b_i$（$i=0,1,2$）

$$
\Rightarrow\ L_z[u]=p_0u''+p_1u'+p_2u,\qquad M_t=(a_0t^2+a_1t+a_2)\frac{\partial}{\partial t}+(b_0t^2+b_1t+b_2) .
$$

すると部分積分により

$$
L[u]=\int_Ce^{zt}\Big\{-\frac{d}{dt}\big[(a_0t^2+a_1t+a_2)v(t)\big]+(b_0t^2+b_1t+b_2)v(t)\Big\}dt+\Big\{(a_0t^2+a_1t+a_2)v(t)e^{zt}\Big\}_C .
$$

要請するのは

$$
-\frac{d}{dt}\big[(a_0t^2+a_1t+a_2)v(t)\big]+(b_0t^2+b_1t+b_2)v(t)=0\quad\&\quad \big\{Q(z,t)\big\}=\big\{(a_0t^2+a_1t+a_2)v(t)e^{zt}\big\}_C=0 .
$$

原理的には $v(t)$ が求まる：

$$
\frac{d}{dt}\ln v=\frac{b_0t^2+(b_1-2a_0)t+b_2-a_1}{a_0t^2+a_1t+a_2}=\mu+\frac{\lambda_1}{t-\alpha_1}+\frac{\lambda_2}{t-\alpha_2},
$$

すなわち

$$
v=e^{\mu t}(t-\alpha_1)^{\lambda_1}(t-\alpha_2)^{\lambda_2},\qquad Q(z,t)=a_0e^{(\mu+z)t}(t-\alpha_1)^{\lambda_1+1}(t-\alpha_2)^{\lambda_2+1} .
$$

積分路の選び方：

1.  $\mathrm{Re}\,\lambda_1,\mathrm{Re}\,\lambda_2>-1$：$t=\alpha_1\ \longrightarrow\ t=\alpha_2$。

2.  $\lambda_1$、$\lambda_2$ がともに整数でない：二重周回路（下の左図）。

3.  $\mathrm{Re}\,(\mu+z)>0$ かつ、ある $\lambda_i$ が整数でない：$-\infty$ から出発して $\alpha_i$ を一周し、再び $-\infty$ に戻る（下の右図）。

![図 1](/posts/mathematical-physics-equations-note-1/fig_1.png)

*図中の表記：双周围道 = 二重周回路、绕 … 的回路 = …を周回する経路*

**例 12**　 Bessel 方程式は（$y=z^\nu u(z)$）に書き換えられて

$$
zu''+(2\nu+1)u'+zu=0,
$$

$v(t)=A(1+t^2)^{\nu-\frac12}$ を得る。$\mathrm{Re}\,\nu>-\frac12$、$t$ を $it$ に置き換えると、積分路は $t$ が $-1$ から $1$ まで（置き換えなければ $-i$ から $i$）となる。$\arg(1-t^2)=0$ と定めると、すると

$$
y(z)=Az^\nu\int_{-1}^{1}e^{-izt}(1-t^2)^{\nu-\frac12}\,dt .
$$

$z$ についてべき級数展開 $\Rightarrow$ 比較 $\Rightarrow$

$$
y(z)=\frac{(z/2)^\nu}{\sqrt\pi\,\Gamma(\nu+\frac12)}\int_{-1}^{1}e^{izt}(1-t^2)^{\nu-\frac12}\,dt .
$$

$t=\cos\theta$ とおくと、

$$
J_\nu(z)=\frac{(z/2)^\nu}{\sqrt\pi\,\Gamma(\nu+\frac12)}\int_0^{\pi}e^{iz\cos\theta}\sin^{2\nu}\theta\,d\theta .
$$

**Euler 変換**

$$
w(z)=\int_C(z-t)^\mu\,v(t)\,dt\qquad\text{（}\mu\text{ は未定）},
$$

三つの正則特異点（うち一つは $\infty$）を持つ **Fox 型方程式**（Fox-type equation）を解くのに適している：

$$
p_0=a_0z^2+b_0z+c_0,\qquad p_1=b_1z+c_1,\qquad p_2=c_2 .
$$

$$
\begin{aligned} p_0(z)&=p_0(t)+p_0'(t)(z-t)+\frac12p_0''(t)(z-t)^2=(a_0t^2+b_0t+c_0)+(2a_0t+b_0)(z-t)+a_0(z-t)^2,\\ p_1(z)&=p_1(t)+p_1'(t)(z-t)=(b_1t+c_1)+b_1(z-t),\\ p_2(z)&=p_2(t)=c_2 . \end{aligned}
$$

これより（$M_t[K(z,t)]=L_z[K(z,t)]$）

$$
\begin{aligned} L[w]&=\int_C\Big\{p_0(t)\mu(\mu-1)(z-t)^{\mu-2}+\big[p_0'(t)\mu(\mu-1)+p_1(t)\mu\big](z-t)^{\mu-1}\\ &\qquad+\Big[\frac12p_0''(t)\mu(\mu-1)+p_1'(t)\mu+p_2(t)\Big](z-t)^\mu\Big\}v(t)\,dt\\ &=\int_Cv(t)\Big\{p_0(t)\frac{\partial^2}{\partial t^2}-\big[p_0'(t)(\mu-1)+p_1(t)\big]\frac{\partial}{\partial t}\\ &\qquad+\Big[\frac12p_0''(t)\mu(\mu-1)+p_1'(t)\mu+p_2(t)\Big]\Big\}(z-t)^\mu\,dt\qquad\big(\{\cdots\}:\ M_t\ \text{演算子}\big) . \end{aligned}
$$

ここでパラメータを次のようにとる

$$
\frac12p_0''(t)\mu(\mu-1)+p_1'(t)\mu+p_2(t)\equiv a_0\mu(\mu-1)+b_1\mu+c_2=0,
$$

すると

$$
L[w]\equiv\int_Cv(t)\,M_t\big[(z-t)^\mu\big]\,dt,\qquad M_t=\alpha\frac{\partial^2}{\partial t^2}-\beta\frac{\partial}{\partial t},\quad \alpha=p_0(t),\quad \beta=p_0'(t)(\mu-1)+p_1(t) .
$$

部分積分により

$$
L[w]=\int_C(z-t)^\mu\,\overline{M}_t[v(t)]\,dt+\Big\{Q\big[(z-t)^\mu,v(t)\big]\Big\}_C,
$$

$$
\overline{M}_t[v(t)]\equiv\frac{d^2}{dt^2}(\alpha v)+\frac{d}{dt}(\beta v)=\frac{d}{dt}\big[(\alpha v)'+(\beta v)\big],
$$

$$
Q\big[(z-t)^\mu,v(t)\big]\equiv-\mu\alpha v(z-t)^{\mu-1}-\big[(\alpha v)'+\beta v\big](z-t)^\mu .
$$

$v(t)$ は $(\alpha v)'+\beta v=0$ を満たすようにとる。すなわち

$$
v(t)=A\big[p_0(t)\big]^{-\mu}\exp\Big\{-\int^{t}\frac{p_1(\zeta)}{p_0(\zeta)}\,d\zeta\Big\},
$$

このとき

$$
Q\big[(z-t)^\mu,v(t)\big]=-\mu p_0(t)\,v\,(z-t)^{\mu-1} .
$$

この式は被積分関数と単値の因子 $\mu p_0(t)(z-t)^{-1}$ しか違わないので、積分路 $C$ は閉じた周回路にとることができ、$t$ が $C$ に沿って始点に戻ったとき被積分関数は元に戻る。

**例 13** 超幾何方程式

$$
z(1-z)\frac{d^2w}{dz^2}+\big[\gamma-(\alpha+\beta+1)z\big]\frac{dw}{dz}-\alpha\beta w(z)=0,
$$

明らかに Fox 型である：

$$
p_0(z)=-z^2+z,\qquad p_1(z)=-(\alpha+\beta+1)z+\gamma,\qquad p_2(z)=-\alpha\beta .
$$

先の手順に従うと

$$
-\mu(\mu-1)-(\alpha+\beta+1)\mu-\alpha\beta=0,
$$

解は $\mu=-\alpha$ または $\mu=-\beta$。$v(t)$ は次を満たす必要がある

$$
v(t)=At^{-\mu}(1-t)^{-\mu}\exp\Big\{-\int^{t}\frac{\gamma-(\alpha+\beta+1)\zeta}{\zeta(1-\zeta)}\,d\zeta\Big\} .
$$

$\mu=-\alpha$ とおくと、

$$
v(t)=At^{\alpha-\gamma}(1-t)^{\gamma-\beta-1},\qquad w(z)=A\int_Ct^{\alpha-\gamma}(1-t)^{\gamma-\beta-1}(z-t)^{-\alpha}\,dt,
$$

を得て、

$$
Q\big[(z-t)^\mu,v\big]=A\alpha\,t^{\alpha-\gamma+1}(1-t)^{\gamma-\beta}(z-t)^{-\alpha-1} .
$$

$\mathrm{Re}\,\gamma>\mathrm{Re}\,\beta>0$ のとき、$C$ は実軸に沿った $1$ から $\infty$ への直線にとる

$$
w(z)=A\int_1^{\infty}t^{\alpha-\gamma}(1-t)^{\gamma-\beta-1}(z-t)^{-\alpha}\,dt\qquad\text{（}z\notin[1,\infty)\text{ でありさえすればよい）} .
$$

$t\to\frac1t$ と置き換えると、

$$
w(z)=A'\int_0^{1}t^{\beta-1}(1-t)^{\gamma-\beta-1}(1-zt)^{-\alpha}\,dt .
$$

**例 14**　 Legendre 方程式も典型的な Fox 型方程式である

$$
(1-x^2)y''-2xy'+\nu(\nu+1)y=0,
$$

同様に Euler 変換が適用できる

$$
y(x)=\int_C(x-t)^\mu\,v(t)\,dt .
$$

$\mu$ は次を満たす

$$
\mu(\mu-1)+2\mu-\nu(\nu+1)=0\ \Rightarrow\ \mu=\nu\ \ \text{or}\ \ \mu=-\nu-1 .
$$

$\mu=-\nu-1$ とすると、$v(t)=A(1-t^2)^\nu$ を得る。$\nu=n=0,1,2,\cdots$ の場合に注目する：積分路を $t=x$ のまわりの周回路にとり、$A$ を特定の値に定めると、

> **【Schläfli の公式】**
> 
> $$P_n(x)=\frac{1}{2\pi i}\oint_C\frac{(t^2-1)^n}{2^n(t-x)^{n+1}}\,dt .$$
>

留数定理 $\Rightarrow$

> **【Rodrigues の公式】**
> 
> $$P_n(x)=\frac{1}{2^nn!}\frac{d^n}{dx^n}(x^2-1)^n .$$
>

$|x^2-1|^{1/2}$ を半径、$x$ を中心とする円形の周回路をとれば、**Laplace の第一積分表示**（Laplace’s first integral）として表される

$$
P_n(x)=\frac1\pi\int_0^{\pi}\big(x+\sqrt{x^2-1}\cos\varphi\big)^n\,d\varphi .
$$

## Chapter 4.　モデルの構築：方程式と付帯条件

## 4.1　物理学における数理方程式

### 4.1.1　弦の横振動方程式

![図 2](/posts/mathematical-physics-equations-note-1/fig_2.png)

$$
(\rho\,dx)\frac{\partial^2u}{\partial t^2}=T\Big[\Big(\frac{\partial u}{\partial x}\Big)_{x+dx}-\Big(\frac{\partial u}{\partial x}\Big)_x\Big]=T\frac{\partial^2u}{\partial x^2}dx \ \Rightarrow\ \frac{\partial^2u}{\partial t^2}-a^2\frac{\partial^2u}{\partial x^2}=0,\qquad a=\sqrt{T/\rho}\ \ \text{（波速）} .
$$

弦に横方向の外力もはたらく場合（単位長さあたりの外力を $F(x)$ とする。上の右図）、方程式は次のようになる

$$
\frac{\partial^2u}{\partial t^2}-a^2\frac{\partial^2u}{\partial x^2}=f(x),\qquad f(x)=\frac{F(x)}{\rho} .
$$

### 4.1.2　棒の振動

![図 3](/posts/mathematical-physics-equations-note-1/fig_3.png)

*図中の表記：平衡位置 = 平衡位置*

断面 $x$ を通して弾性力 $P(x,t)S$ を受け、断面 $x+dx$ を通して弾性力 $P(x+dx,t)S$ を受ける（張力を正とする）

$$
\Rightarrow\ dm\frac{\partial^2u}{\partial t^2}=\big[P(x+dx,t)-P(x,t)\big]S,\qquad dm=\rho S\,dx\ \Rightarrow\ \rho\frac{\partial^2u}{\partial t^2}=\frac{\partial P}{\partial x} .
$$

棒の垂直方向の変形は無視する。Hooke の法則：応力 $P$ はひずみ $\frac{\partial u}{\partial x}$ に比例する

$$
P=E\frac{\partial u}{\partial x}\qquad(E\text{：Young 率}),
$$

より

> **【波動方程式】**
> 
> $$\frac{\partial^2u}{\partial t^2}-a^2\frac{\partial^2u}{\partial x^2}=0,\qquad a=\sqrt{E/\rho} .$$
>
> 三次元空間では
> 
> $$\frac{\partial^2u}{\partial t^2}-a^2\Big(\frac{\partial^2u}{\partial x^2}+\frac{\partial^2u}{\partial y^2}+\frac{\partial^2u}{\partial z^2}\Big)=0 .$$
>

**Laplace 演算子**（Laplace operator）

$$
\nabla^2=\frac{\partial^2}{\partial x^2}+\frac{\partial^2}{\partial y^2}+\frac{\partial^2}{\partial z^2}=\nabla\cdot\nabla \ \Rightarrow\ \frac{\partial^2u}{\partial t^2}-a^2\nabla^2u=0 .
$$

### 熱伝導方程式

**Fourier の法則**（Fourier’s law）

$$
q=-k\frac{\partial u}{\partial x}\qquad\text{（$q$：熱流密度；$u$：温度）} .
$$

注：

1.  $k$ は $u$ に依存するが、$u$ の変化は大きくないので、近似的に定数とみなす；

2.  これは定常条件下の法則であり、$u$ が時間変化しないことを要する；

3.  温度が時間とともに急速に変化する過程には適さない。

三次元：$\vec q=-k\nabla u$。

単位時間に単位体積へ流入する正味の熱量：$x$ 方向

![図 4](/posts/mathematical-physics-equations-note-1/fig_4.png)

$$
k\Big(\frac{\partial^2u}{\partial x^2}\Big)dx\,dy\,dz\,dt ;
$$

$y$、$z$：$\cdots$；合計：$k\nabla^2u\,dx\,dy\,dz\,dt$。

（熱）ほかの熱源がないとき：

$$
dQ_{\text{吸収}}=k\nabla^2u\,dx\,dy\,dz\,dt=c(\rho\,dx\,dy\,dz)\cdot du \ \Rightarrow\ \frac{\partial u}{\partial t}-\kappa\nabla^2u=0,\qquad \kappa=\frac{k}{\rho c},
$$

$\kappa$：拡散率（温度伝導率）。

熱源がある場合：

$$
k\nabla^2u\,dx\,dy\,dz\,dt+F(x,y,z,t)\,dx\,dy\,dz\,dt=\rho c\,dx\,dy\,dz\,du
$$

$$
\Rightarrow\ \frac{\partial u}{\partial t}-\kappa\nabla^2u=\frac1{\rho c}F(x,y,z,t)=f(x,y,z,t) .
$$

$\Rightarrow$ 微視的なレベルでは：熱の伝達 $\iff$ 粒子間のエネルギー交換 $\Downarrow$ ほかの不均一性へも一般化できる。

**拡散方程式**（diffusion equation）

$$
\frac{\partial u}{\partial t}-D\nabla^2u=f(x,y,z,t),
$$

$u$：分子濃度；$D$：拡散率；$f(x,y,z,t)$：単位時間・単位体積あたりの分子の生成率。

### 4.1.4　定常問題

熱伝導問題

$$
\frac{\partial u}{\partial t}-\kappa\nabla^2u=\frac1{\rho c}F(x,y,z,t)=f(x,y,z,t),
$$

温度が定常のとき $\nabla^2u=-f/\kappa$、Poisson 方程式；$f=0$ $\Rightarrow$ Laplace 方程式：$\nabla^2u=0$。

静電場の Gauss の法則：$\nabla\cdot\vec E=\rho/\varepsilon_0$ $\Rightarrow$ $\nabla^2u=-\rho/\varepsilon_0$。$\rho=0$ ならば $\Rightarrow$ $\nabla^2u=0$、静電ポテンシャルの Laplace 方程式。

波動方程式 $\dfrac{\partial^2u}{\partial t^2}-a^2\nabla^2u=0$。$u$ が時間について周期的に変化する、すなわち

$$
u(x,y,z,t)=v(x,y,z)e^{-i\omega t},
$$

とすると、$v(x,y,z)$ は Helmholtz 方程式を満たす

> **【Helmholtz 方程式】**
> 
> $$\nabla^2v(x,y,z)+k^2v(x,y,z)=0,\qquad k=\omega/a\ \ \text{（波数、空間周波数）} .$$
>

波動方程式；波動の過程；**双曲型方程式**（hyperbolic）。

熱伝導方程式；拡散の過程；**放物型方程式**（parabolic）。

Poisson、Laplace、Helmholtz；定常状態；**楕円型方程式**（elliptic）。

## 4.2　境界条件と初期条件

定解には、さらに境界条件と初期条件が必要である。

**初期条件**（initial condition）は、初期時刻（$t=0$）における媒質内部および境界上の任意の点の状態を完全に記述しなければならない。

- 波動方程式：初期時刻の変位と速度を与える

$$
u\big|_{t=0}=\varphi(x,y,z),\qquad \frac{\partial u}{\partial t}\Big|_{t=0}=\psi(x,y,z),\qquad (x,y,z)\in\overline V .
$$

- 熱伝導方程式：次を与える

$$
u\big|_{t=0}=\varphi(x,y,z),\qquad (x,y,z)\in\overline V .
$$

### 4.2.1　境界条件

原則：**境界条件**（boundary condition）は、境界上の各点の任意の時刻（$t\ge0$）における状態を完全に記述しなければならない。

**例 15** 弦の横振動　 弦の両端が固定：$u\big|_{x=0}=u\big|_{x=l}=0$。

棒の縦振動：$x=0$ 端が固定 $\Rightarrow$ 境界条件 $u\big|_{x=0}=0$。$x=l$ 端が外力を受けるとき、微小要素の解析により：

![図 5](/posts/mathematical-physics-equations-note-1/fig_5.png)

$$
F(t)S-P(l-\varepsilon,t)S=\rho\varepsilon S\frac{\partial^2u}{\partial t^2} \ \overset{\varepsilon\to0}{\Longrightarrow}\ P(l,t)=F(t),
$$

$$
P=E\frac{\partial u}{\partial x}\ \Rightarrow\ \frac{\partial u}{\partial x}\Big|_{x=l}=\frac1EF(t) .
$$

外力が 0 $\Rightarrow$ $x=l$ 端は自由端：$\dfrac{\partial u}{\partial x}\Big|_{x=l}=0$。

$F(t)$ が未知で、ばねが弾性力を与えるならば、

$$
F(t)=-k\big[u(l,t)-u_0\big]\ \Rightarrow\ \Big[\frac{\partial u}{\partial x}+\frac kEu\Big]\Big|_{x=l}=\frac kEu_0 .
$$

**熱伝導の境界問題**：いくつかの代表的なタイプ。

1.  境界の各点の温度が既知：$u\big|_\Sigma=\varphi(\Sigma,t)$、$\Sigma$ は境界上の動点を表し、同時にそれらの点の座標も表す。

2.  熱流が既知：

$$
\frac{\partial u}{\partial n}\Big|_\Sigma=\frac1k\psi(\Sigma,t),
$$

$\dfrac{\partial}{\partial n}$ は**法線微分**（normal derivative）と呼ばれ、$\dfrac{\partial}{\partial n}=\vec n\cdot\nabla$。境界が断熱：$\dfrac{\partial u}{\partial n}\Big|_\Sigma=0$。

3.  境界を通して、媒質が Newton の冷却法則に従って放熱する

$$
\Rightarrow\ -k\frac{\partial u}{\partial n}\Big|_\Sigma=H\big(u|_\Sigma-u_0\big),\qquad\text{すなわち}\quad \Big[\frac{\partial u}{\partial n}+hu\Big]_\Sigma=hu_0 .
$$

> **【三種類の境界条件】**
> 
> $$\text{①}\ \ u\big|_\Sigma=\varphi(\Sigma,t);\qquad \text{②}\ \ \frac{\partial u}{\partial n}\Big|_\Sigma=f(\Sigma,t);\qquad \text{③}\ \ \Big[\frac{\partial u}{\partial n}+hu\Big]_\Sigma=f(\Sigma,t) .$$
>

注：

- 境界全体で、各点の境界条件の形は同じとは限らない；

- 非有界空間では、無限遠での極限的な振る舞いを与えなければならない。

境界条件と初期条件はまったく異なる！一階の常微分方程式には境界条件がない！

### 4.2.2　接続条件

各媒質の内部にはそれぞれ独立な方程式があり、その形は互いに異なってよい。内部の分界面には**接続条件**（junction condition）を課さなければならない。

**例 16**

- 熱伝導問題の接続条件：界面に垂直な温度と熱流量が等しい；

- 棒の振動の接続問題：界面での振幅と受ける力が等しい；

- 静電場の問題：電位が連続で、界面に垂直な電束密度が等しく、界面に平行な電場の強さが等しい。

## 4.3　定解問題の適切性

$$
\text{偏微分方程式}+\text{付帯条件}=\text{定解問題} .
$$

> **【適切性】**
>
> 解の存在性；——；付帯条件が多すぎて、互いに矛盾しないか？。
>
> 一意性；——；付帯条件がちょうどよい。
>
> 安定性；——；既知の条件がわずかに変わっても、解もわずかしか変わらない。
>
> 三者を総称して**適切性**（well-posedness）という；すべて満たす $\iff$ **適切**（適切な問題）。

## 第五章　線形偏微分方程式の一般解

## 5.1　常微分方程式

**例 17**

方程式；特解の形；特性方程式が重根を持つとき、第二の解。

定数係数；$y''+by'+cy=0$；$y=e^{rx}$；$y=xe^{rx}$。

Euler；$x^2y''+bxy'+cy=0$；$y=x^\rho$；$y=\ln x\cdot x^\rho$。

解の重ね合わせにより、一般解が得られる。

非斉次 $L[y(x)]=f(x)$ ならば、まず特解 $y^*$ を求める。

**定数変化法**（variation of parameters）：$y^*=c_1(x)y_1+c_2(x)y_2$ とおく

$$
\Rightarrow\ \begin{cases} c_1'y_1+c_2'y_2=0,\\ c_1'y_1'+c_2'y_2'=f . \end{cases}
$$

最終的な一般解の形は

$$
y(x)=c_1y_1(x)+c_2y_2(x)+y^* .
$$

$f(x)$ が単純な関数ならば、特解を推測できる：

- 定数係数方程式：$f(x)=x^n$、$y^*(x)=\sum_{k=0}^{n+2}a_kx^k$；$f(x)=e^{ax}$、$y^*=Ae^{ax}$。

- Euler：$f(x)=x^n$、$y^*=Ax^n$；$f(x)=x^n$ が方程式の根に当たる場合は $y^*=A\ln x\cdot x^n$ とおく必要がある；重根がある場合は $y^*=A\ln^2x\cdot x^n$ とおく必要がある。

## 5.2　線形偏微分方程式

波動方程式；$\dfrac{\partial^2u}{\partial t^2}-a^2\nabla^2u=f$；$L=\dfrac{\partial^2}{\partial t^2}-a^2\nabla^2$。

熱伝導方程式；$\dfrac{\partial u}{\partial t}-\kappa\nabla^2u=f$；$L=\dfrac{\partial}{\partial t}-\kappa\nabla^2$。

Poisson 方程式；$\nabla^2u=f$；$L=\nabla^2$。

まとめて $L[u]=f$ と書く。

> **【定理（解の重ね合わせ）】**
>
> - $L[u_1]=0$、$L[u_2]=0$ $\Rightarrow$ $L[c_1u_1+c_2u_2]=0$；
>
> - $L[u_1]=f$、$L[u_2]=f$ $\Rightarrow$ $L[u_1-u_2]=0$、$u_1-u_2$ は斉次方程式の解；
>
> - $L[u_1]=f_1$、$L[u_2]=f_2$ $\Rightarrow$ $L[c_1u_1+c_2u_2]=c_1f_1+c_2f_2$。

## 5.3　二つの独立変数をもつ線形偏微分方程式

一般形：

$$
\begin{aligned} &A_0\frac{\partial^nu}{\partial x^n}+A_1\frac{\partial^nu}{\partial y\,\partial x^{n-1}}+\cdots+A_n\frac{\partial^nu}{\partial y^n} +B_0\frac{\partial^{n-1}u}{\partial x^{n-1}}+\cdots+B_{n-1}\frac{\partial^{n-1}u}{\partial y^{n-1}}\\ &+\cdots+M\frac{\partial u}{\partial x}+N\frac{\partial u}{\partial y}+Pu=f(x,y) . \end{aligned}
$$

線形演算子

$$
\begin{aligned} L[D_x,D_y]=\ &A_0D_x^n+A_1D_x^{n-1}D_y+\cdots+A_nD_y^n+B_0D_x^{n-1}+\cdots+B_{n-1}D_y^{n-1}+MD_x+ND_y+P,\\ &D_x\equiv\frac{\partial}{\partial x},\qquad D_y\equiv\frac{\partial}{\partial y} . \end{aligned}
$$

## 5.4　定数係数線形斉次偏微分方程式の一般解 1

斉次式

$$
\big[A_0D_x^n+\cdots+A_nD_y^n\big]u(x,y)=0,
$$

と書く

$$
L[D_x,D_y]=A_0(D_x-\alpha_1D_y)\cdots(D_x-\alpha_nD_y) .
$$

試行解 $u(x,y)=\phi(y+\alpha x)$ をとると、

$$
D_x^ku=\alpha^k\phi^{(k)}(y+\alpha x),\qquad D_y^lu=\phi^{(l)}(y+\alpha x),\qquad D_x^kD_y^lu=\alpha^k\phi^{(k+l)}(y+\alpha x) .
$$

方程式に代入して

$$
\big[A_0\alpha^n+A_1\alpha^{n-1}+\cdots+A_n\big]\phi^{(n)}(y+\alpha x)=0 .
$$

$\phi^{(n)}(y+\alpha x)$ が恒等的に 0 でないことが必要なので、

$$
A_0\alpha^n+\cdots+A_n=A_0(\alpha-\alpha_1)(\alpha-\alpha_2)\cdots(\alpha-\alpha_n)=0,
$$

解は $\alpha=\alpha_i$、$i=1,2,\cdots,n$。

$\alpha_i$ が互いに異なるならば、一般解は

$$
u=\phi_1(y+\alpha_1x)+\cdots+\phi_n(y+\alpha_nx) .
$$

**例 18** 5.4.1

$$
\frac{\partial^2u}{\partial x^2}-a^2\frac{\partial^2u}{\partial y^2}=0,
$$

付随方程式 $\alpha^2-a^2=0$ $\Rightarrow$ $\alpha_1=a$、$\alpha_2=-a$。一般解は

$$
u=\phi_1(y+ax)+\phi_2(y-ax) .
$$

$\bigstar$ 重根

- 二重根 $(D_x-\alpha D_y)^2u=0$ の一般解は

$$
u=x\phi_1(y+\alpha x)+\phi_2(y+\alpha x)\qquad\text{（}\alpha\text{ で偏微分して第二の解を得る）} .
$$

- $n$ 重根 $(D_x-\alpha D_y)^nu=0$ の一般解は

$$
u=x^{n-1}\phi_1(y+\alpha x)+x^{n-2}\phi_2(y+\alpha x)+\cdots+\phi_n(y+\alpha x) .
$$

**例 19**　 $(D_x^2-2D_xD_y+D_y^2)u=0$、

$$
u=x\phi_1(y+x)+\phi_2(y+x) .
$$

## 5.5　波動方程式の進行波解

波動方程式 $\dfrac{\partial^2u}{\partial t^2}-a^2\dfrac{\partial^2u}{\partial x^2}=0$ の一般解は

> **【進行波解】**
> 
> $$u=\underbrace{f(x-at)}_{\text{右向きに伝播}}+\underbrace{g(x+at)}_{\text{左向きに伝播}},$$
>
> 両者は独立で、互いに干渉しない；$f$、$g$ は付帯条件によって決まる。
>

**例 20** 5.5.1（一次元波動方程式の定解問題）

$$
\begin{cases} \dfrac{\partial^2u}{\partial t^2}-a^2\dfrac{\partial^2u}{\partial x^2}=0, & -\infty< x<+\infty,\ t>0,\\[2mm] u(x,t)\big|_{t=0}=\varphi(x),\\[1mm] \dfrac{\partial u}{\partial t}\Big|_{t=0}=\psi(x) . \end{cases}
$$

すでに $u=f(x-at)+g(x+at)$ が分かっている

$$
\Rightarrow\ \begin{cases} f(x)+g(x)=\varphi(x),\\ a\big[f'(x)-g'(x)\big]=-\psi(x) \end{cases} \ \Rightarrow\ f(x)-g(x)=-\frac1a\int_0^x\psi(\xi)\,d\xi+C
$$

$$
\Rightarrow\ f(x)=\frac12\varphi(x)-\frac1{2a}\int_0^x\psi(\xi)\,d\xi+\frac C2,\qquad g(x)=\frac12\varphi(x)+\frac1{2a}\int_0^x\psi(\xi)\,d\xi-\frac C2 .
$$

ゆえに

$$
\begin{aligned} u(x,t)&=\frac12\varphi(x-at)-\frac1{2a}\int_0^{x-at}\psi(\xi)\,d\xi+\frac C2+\frac12\varphi(x+at)+\frac1{2a}\int_0^{x+at}\psi(\xi)\,d\xi-\frac C2 \end{aligned}
$$

> **【d’Alembert の解】**
> 
> $$u(x,t)=\frac12\big[\varphi(x-at)+\varphi(x+at)\big]+\frac1{2a}\int_{x-at}^{x+at}\psi(\xi)\,d\xi .$$
>

進行波解、**d’Alembert の解**（d’Alembert’s formula）。

![図 6](/posts/mathematical-physics-equations-note-1/fig_6.png)

*図中の表記：影响范围 = 影響範囲、依赖范围 = 依存範囲*

## 5.6　Laplace 方程式の定性的な議論

二次元 Laplace 方程式：

$$
\nabla^2u=\Big(\frac{\partial^2}{\partial x^2}+\frac{\partial^2}{\partial y^2}\Big)u=0,
$$

一般解は

$$
u=\phi_1(x+iy)+\phi_2(x-iy) .
$$

方程式の解：二次元の調和関数であり、解析関数 $f(x+iy)=u(x,y)+iv(x,y)$ の実部または虚部である。

解析関数は平均値の定理を満たす

$$
f(a)=\frac{1}{2\pi}\oint_{|z-a|=R}f(z)\,d\theta .
$$

実部と虚部に分けて見ると

$$
u(x_0,y_0)=\frac1{2\pi R}\oint_Cu(x,y)\,dl,\qquad C:\ |z-a|=R .
$$

したがって、$u(x,y)\neq$ 定数ならば、最大値・最小値は円周上にのみ現れる。

## 5.7　定数係数線形斉次偏微分方程式の一般解 2

$L[D_x,D_y]$ が $D_x$、$D_y$ の斉次式でない場合、まず一階の偏微分方程式を考える

$$
(D_x-\alpha D_y-\beta)u=0 .
$$

$\beta=0$ のとき、解は $u=\phi(y+\alpha x)$。$\beta\neq0$ のとき、解を $u=f(x)\phi(y+\alpha x)$ とおき（定数変化法）、代入すると

$$
f(x)(D_x-\alpha D_y)\phi(y+\alpha x)+\phi(y+\alpha x)(D_x-\beta)f(x)=\phi(y+\alpha x)\big(f'(x)-\beta f(x)\big) .
$$

$\phi$ は恒等的に 0 ではないので、

$$
f'(x)-\beta f(x)=0\ \Rightarrow\ f(x)=e^{\beta x} .
$$

偏微分方程式 $(D_x-\alpha D_y-\beta)u=0$ の一般解は

>
> $$u(x,y)=e^{\beta x}\phi(y+\alpha x),\qquad \beta=0\ \text{は特別な場合} .$$
>

Q：$u(x,y)=g(y)\phi^*(y+\alpha x)$ ととってもよいか？（$x$、$y$ は対称）すると次を得るはずである

$$
u(x,y)=e^{-\frac{\beta}{\alpha}y}\phi^*(y+\alpha x)=e^{-\frac{\beta}{\alpha}(y+\alpha x)}\phi^*(y+\alpha x)\cdot e^{\beta x}=\psi(y+\alpha x)\cdot e^{\beta x},
$$

で、一致する。

$L[D_x,D_y]$ が $D_x$、$D_y$ の斉次式でなくても、$n$ 個の線形因子 $(D_x-\alpha_iD_y-\beta_i)$ に分解できるならば、解 $e^{\beta_i x}\phi_i(y+\alpha_ix)$ が得られる。

線形因子が重複する場合（$\overset{\ \partial/\partial\alpha\ }{\Longrightarrow}$）：

$$
u(x,y)=xe^{\beta x}\phi_1(y+\alpha x)+e^{\beta x}\phi_2(y+\alpha x) .
$$

**例 21**　 方程式を解け

$$
\frac{\partial^2u}{\partial x^2}-\frac{\partial^2u}{\partial x\,\partial y}-2\frac{\partial^2u}{\partial y^2}+2\frac{\partial u}{\partial x}+2\frac{\partial u}{\partial y}=0
$$

$$
\Rightarrow\ (D_x^2-D_xD_y-2D_y^2+2D_x+2D_y)u=(D_x+D_y)(D_x-2D_y+2)u=0 .
$$

解は $u_1(x,y)=\phi_1(y-x)$、$u_2(x,y)=e^{-2x}\phi_2(y+2x)$。一般解は

$$
u=\underbrace{\phi(y-x)}_{\text{順方向の波}}+\underbrace{e^{-2x}}_{\text{減衰因子}}\underbrace{\psi(y+2x)}_{\text{逆方向の波}} .
$$

## 5.8　定数係数線形非斉次方程式の一般解

$$
L[D_x,D_y]u=f(x,y) .
$$

対応する斉次方程式の一般解はすでに見つかっているので、さらに一つの特解 $u_0$ を見つける：

$$
u_0=\frac1{L[D_x,D_y]}f(x,y) .
$$

いくつかの特殊な場合を見てみよう：

- $\bigstar$ $f(x,y)\sim e^{ax+by}$：

$$
\frac1{L[D_x,D_y]}f(x,y)=\frac1{L[a,b]}e^{ax+by} .
$$

$L[a,b]=0$ のとき、たとえば $L[D_x,D_y]=bD_x-aD_y$ ならば、$u(x,y)=g(x,y)e^{ax+by}$ とおく

$$
\Rightarrow\ (bD_x-aD_y)g(x,y)=1,
$$

無数の解があり、たとえば $g(x,y)=x/b$。

**例 22**　 $(2D_x-3D_y)(D_x+D_y)u=5e^{x-y}$。斉次方程式の一般解は $\phi(y-x)+\psi(2y+3x)$；非斉次方程式の特解（$u_0=g(x,y)e^{x-y}$ とおく）

$$
u_0=\frac5{(2D_x-3D_y)(D_x+D_y)}e^{x-y}=\frac1{D_x+D_y}e^{x-y}=xe^{x-y} .
$$

一般解：

$$
u(x,y)=\phi(y-x)+\psi(2y+3x)+xe^{x-y} .
$$

- $\bigstar$ $f(x,y)\sim\cos(ax+by)$：Euler の公式を用いる。

- $\bigstar$ $f(x,y)\sim e^{ax+by}g(x,y)$：

$$
u_0=\frac1{L[D_x,D_y]}e^{ax+by}g(x,y)=\frac{e^{ax+by}}{L[D_x+a,D_y+b]}g(x,y),
$$

$L[D_x,D_y]u_0=e^{ax+by}g(x,y)$、

$$
\begin{aligned} L[D_x,D_y]\Big(\frac{u_0}{e^{ax+by}}\Big)&=\frac1{e^{ax+by}}L[D_x,D_y]u_0+u_0L[-a,-b]e^{-ax-by}\\ &=g(x,y)-u_0L[a,b]e^{-ax-by} \end{aligned}
$$

$$
\Rightarrow\ L[D_x+a,D_y+b]\Big(\frac{u_0}{e^{ax+by}}\Big)=g(x,y)\ \Rightarrow\ u_0=e^{ax+by}\frac{g(x,y)}{L[D_x+a,D_y+b]} .
$$

- $\bigstar$ $f(x,y)\sim x^my^n$：$1/L[D_x,D_y]$ を $D_x$、$D_y$ のべき級数に展開して解く。

**例 23**　 $(D_x^2-2D_xD_y+D_y^2)u=12xy$ の特解：

$$
\begin{aligned} u_0&=\frac{12}{(D_x-D_y)^2}xy=\frac{12}{D_x^2}\Big(1-\frac{D_y}{D_x}\Big)^{-2}xy =\frac{12}{D_x^2}\Big[1+2\frac{D_y}{D_x}+\cdots\Big]xy\\ &=\frac{12}{D_x^2}\Big(xy+\frac2{D_x}x\Big)=12\Big(\frac16x^3y+\frac1{12}x^4\Big)=x^4+2x^3y . \end{aligned}
$$

- $\bigstar$ $f(x,y)\sim f^{(n)}(ax+by)$ で、$L[D_x,D_y]$ が $D_x$、$D_y$ の斉 $n$ 次式であり、$L[a,b]\neq0$ のとき：

$$
\frac1{L[D_x,D_y]}f^{(n)}(ax+by)=\frac1{L[a,b]}f(ax+by) .
$$

**例 24**　 $(D_x^2+D_y^2)u=12(x+y)$。特解：

$$
u_0=\frac{12}{D_x^2+D_y^2}(x+y)=\frac{12}{1^2+1^2}\cdot\Big[\frac16(x+y)^3\Big]=(x+y)^3 .
$$

斉次方程式の一般解は $u=\phi(x+iy)+\psi(x-iy)$；一般解は

$$
u=(x+y)^3+\phi(x+iy)+\psi(x-iy) .
$$

$L[a,b]=0$ のとき、$(D_x-\alpha D_y)u=\phi(x)\psi(y+\alpha x)$ を考えよう：

$$
u_0(x,y)=f(x)\psi(y+\alpha x)\ \Rightarrow\ f'(x)=\phi(x),
$$

$(D_x-\alpha D_y)\big[f(x)\psi(y+\alpha x)\big]=f'(x)\psi(y+\alpha x)=\phi(x)\psi(y+\alpha x)$。 これより次が得られる：

$$
\frac1{D_x-\alpha D_y}f'(x)\psi(y+\alpha x)=f(x)\psi(y+\alpha x) .
$$

さらに：

$$
\frac1{(D_x-\alpha D_y)^n}f^{(n)}(x)\psi(y+\alpha x)=f(x)\psi(y+\alpha x) .
$$

**例 25**　 $(D_x^2-6D_xD_y+9D_y^2)u=6x+2y$

$$
\Rightarrow\ u_0=\frac2{(D_x-3D_y)^2}(y+3x)=\frac2{(D_x-3D_y)^2}\Big(\frac12x^2\Big)''(y+3x)=x^2(y+3x) .
$$

方程式の一般解は

$$
u(x,y)=x^2(y+3x)+x\phi(y+3x)+\psi(y+3x) .
$$

> **【一般に】**
> 
> $$\frac1{(D_x-\alpha D_y)^n}f^{(n)}(x)\psi(y+\alpha x)=f(x)\psi(y+\alpha x) .$$
>

Q：方程式 $(D_x-\alpha D_y)u=\phi(y)\psi(y+\alpha x)$（役割を入れ替えたもの）および $(D_x-\alpha D_y)u=\phi(x,y)\psi(y+\alpha x)$ はどう解くか？

## 5.9　特殊な変数係数の斉次微分方程式

$x^my^nD_x^mD_y^nu$ の形の項を論じよう——指数による変数変換。$x=e^t$、$y=e^s$、$t=\ln x$、$s=\ln y$ とおくと

$$
D_t=xD_x,\qquad D_s=yD_y\qquad\text{（変数変換）},
$$

$$
x^2D_x^2=D_t(D_t-1),\quad x^3D_x^3=D_t(D_t-1)(D_t-2),\quad\cdots;
$$

$$
y^2D_y^2=D_s(D_s-1),\quad y^3D_y^3=D_s(D_s-1)(D_s-2) .
$$

一般に

>
> $$x^my^nD_x^mD_y^n=D_t(D_t-1)\cdots(D_t-m+1)\times D_s(D_s-1)\cdots(D_s-n+1) .$$
>

$x^my^nD_x^mD_y^n$ の形の項に対しては、この変数変換で置き換えられる。

**例 26**

$$
x^2\frac{\partial^2u}{\partial x^2}-y^2\frac{\partial^2u}{\partial y^2}+x\frac{\partial u}{\partial x}-y\frac{\partial u}{\partial y}=0 .
$$

変換 $x=e^t$、$y=e^s$ により

$$
\big[D_t(D_t-1)-D_s(D_s-1)+D_t-D_s\big]u=0\ \Rightarrow\ (D_t^2-D_s^2)u=0,\quad (D_t+D_s)(D_t-D_s)u=0 .
$$

すると一般解は

$$
u=f(s+t)+g(s-t)=f(\ln xy)+g\Big(\ln\frac yx\Big)=\psi(xy)+\phi\Big(\frac yx\Big) .
$$

## 5.10　熱伝導方程式の定性的な議論

$\bigstar$ 熱伝導方程式

$$
\frac{\partial u}{\partial t}-\kappa\frac{\partial^2u}{\partial x^2}=(D_t-\kappa D_x^2)u=0,
$$

熱伝導方程式には進行波解がない。

$\kappa D_x^2$ を $t$ に依存しない定数とみなすと、形式解

$$
u(x,t)=e^{\kappa tD_x^2}\phi(x)=\sum_{n=0}^\infty\frac{(\kappa t)^n}{n!}D_x^{2n}\phi(x),
$$

ただし $\phi(x)=u(x,t)\big|_{t=0}$。$\pm\infty$ での境界条件を考えて、$\phi(x)=e^{ikx}$ ととれば、

$$
u_k(x,t)=e^{-\kappa k^2t+ikx} .
$$

$k$ を一つ与えるごとに方程式の特解が一つ得られ、$k$ が異なれば $u_k$ は互いに独立である。

無限個の特解を重ね合わせる $\Rightarrow$ 一般解

$$
u(x,t)=\sum_kA_ke^{-\kappa k^2t+ikx}\ \longrightarrow\ \int_{-\infty}^{+\infty}A(k)e^{-\kappa k^2t+ikx}\,dk .
$$

$A(k)=1$ とおくと、

$$
u(x,t)=\sqrt{\frac{\pi}{\kappa t}}\,e^{-\frac{x^2}{4\kappa t}} .
$$

![図 7](/posts/mathematical-physics-equations-note-1/fig_7.png)

*図中の表記：增大 = 増大*

注：

- $t>0$ のとき、どの時刻でも温度は Gauss 分布になる；

- 時間発展とともに、Gauss 分布のピークは広がる；

- 不可逆である；

- $t\to0$ では、温度分布は $\delta(x)$ になる。

熱伝導の速度は**無限大**である。Fourier の伝導理論は温度変化がゆるやかな場合に適しており、温度変化が速すぎる過程には適さない。

変化が非常に速い場合：

$$
\varepsilon\frac{\partial^2u}{\partial t^2}+\Big[\frac{\partial u}{\partial t}-\kappa\frac{\partial^2u}{\partial x^2}\Big]=0,\qquad\varepsilon>0 .
$$

$\varepsilon$ が小さいとき、方程式は熱伝導の過程を表し、$\varepsilon$ によって熱伝導の速度が無限大にならないことが保証される；$\varepsilon$ が非常に大きいと、波動は減衰する。

先の特解 $u_k(x,t)=e^{-\kappa k^2t+ikx}$ で、$\kappa\to i\kappa$ とおくと、波動解が得られる

$$
\psi_k(x,t)=e^{-i\kappa k^2t+ikx}=e^{i(kx-\kappa k^2t)} .
$$

波の位相速度は $v=\kappa k$ で、一定値ではない。対応する方程式は

$$
\frac{\partial u}{\partial t}-i\kappa\frac{\partial^2u}{\partial x^2}=0,
$$

自由粒子の Schrödinger 方程式 $i\hbar\dfrac{\partial}{\partial t}\psi=-\dfrac{\hbar^2}{2m}\nabla^2\psi$ に相当する。

## 『数学物理方程』季孝達　Chap. 1　偏微分方程式の定解問題 補足と Review

$\triangle$ 線形偏微分方程式 $\Rightarrow$ 物理問題の一次近似 $\overset{\text{精密化}}{\Longrightarrow}$ 非線形項。

たとえば $\dfrac{\partial u}{\partial t}+a\dfrac{\partial u}{\partial x}=0$ に、分散項 $\dfrac{\partial^3u}{\partial x^3}$ と非線形の効果 $u\dfrac{\partial u}{\partial x}$ を加えると

$$
\Rightarrow\ \frac{\partial u}{\partial t}+a\frac{\partial u}{\partial x}+\alpha\frac{\partial^3u}{\partial x^3}+\beta u\frac{\partial u}{\partial x}=0\qquad\text{（三階の非線形方程式）} .
$$

変換 $\Rightarrow$ $\tau=\alpha t$、$\xi=x-at$、$\eta=\frac{\beta}{\alpha}u$ $\Rightarrow$ **KdV（Korteweg–de Vries）方程式**（KdV equation）

$$
\frac{\partial\eta}{\partial\tau}+\frac{\partial^3\eta}{\partial\xi^3}+\eta\frac{\partial\eta}{\partial\xi}=0 .
$$

$\bar\tau=c_1\tau$、$\bar\xi=c_2\xi$、$\bar\eta=c_3\eta$ とスケール変換すれば係数を変えられる。よく使われるのは：

$$
\frac{\partial\eta}{\partial\tau}+\frac{\partial^3\eta}{\partial\xi^3}+6\eta\frac{\partial\eta}{\partial\xi}=0 .
$$

$\triangle$ 境界条件の分類

- 第 I 種境界条件：$u\big|_{x=x_1}=\mu_1(t)$ （境界の駆動の仕方が既知）；$\mu_1(t)\equiv0$：第 I 種斉次境界条件、境界は固定。

- 第 II 種境界条件：$\dfrac{\partial u}{\partial x}\Big|_{x=x_1}=f(t)$ （境界の荷重が既知）；$f(t)\equiv0$：第 II 種斉次境界条件、境界は自由。

- 第 III 種境界条件：$\Big(ku-T_1\dfrac{\partial u}{\partial x}\Big)=F_1(t)$ （弾性力と既知の負荷）；$F_1(t)\equiv0$：第 III 種斉次境界条件、既知の荷重が 0。

$\circ$ 一階線形（準線形）偏微分方程式

**1.3.1　二つの独立変数をもつ一階線形 PDE**

$$
\big[a(x,y)D_x+b(x,y)D_y+c(x,y)\big]u=f(x,y) .
$$

$a(x,y)\equiv0$、$b(x,y)\neq0$ ならば：

$$
\frac{\partial u}{\partial y}+\frac{c(x,y)}{b(x,y)}u=\frac{f(x,y)}{b(x,y)},
$$

一般解が得られる

$$
u(x,y)=e^{-\int\frac cb\,dy}\Big(\int\exp\Big(\int\frac cb\,dy\Big)\cdot\frac fb\,dy+g(x)\Big),\qquad g(x)\ \text{は任意関数} .
$$

$a(x,y)b(x,y)\neq0$ ならば、直接積分して解くことはできない。

## 参考文献

1.  季孝达. *数学物理方程*. 北京: 科学出版社. 

2.  吴崇试. *数学物理方法*. 北京: 北京大学出版社.
