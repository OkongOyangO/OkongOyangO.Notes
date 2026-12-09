---
title: "🤤数理方程note(1)｜二阶常微分方程级数解法、线性偏微分方程的通解"
date: 2020-11-23T16:49:22+08:00
draft: false
math: true
tags: ["Mathematical Physics", "Differential Equations", "Special Functions", "Handwritten Notes"]
categories: ["Physics Notes"]
---

纯属搞笑：）

<!--more-->

T大学子咕笔记是怎么回事呢？T大学子相信大家都很熟悉，但是T大学子咕笔记是怎么回事呢，下面就让小编带大家一起了解吧。T大学子咕笔记，其实就是因为数理方程很难，大家可能会很惊讶，数理方程很难是怎么回事呢？数理方程相信大家都很熟悉，但是数理方程很难是怎么回事呢，下面就让小编带大家一起了解吧。

数理方程很难，其实就是数理方程先导知识包括二阶常微分方程的级数解法和线性偏微分方程的通解，大家可能会很惊讶数理方程怎么会很难呢？但事实就是这样，小编也感到非常惊讶。这就是关于数理方程很难的事情了，大家有什么想法呢，欢迎在评论区告诉小编一起讨论哦！

**手写原稿 PDF：**[mathphys_01_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/mathphys_01/mathphys_01_handwritten.pdf)

**LaTeX 排版 PDF：**[mathphys_01_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/mathphys_01/mathphys_01_latex.pdf)

> 原文发表于知乎：<https://zhuanlan.zhihu.com/p/307939435>

---

2020-07-06

## Chapter 1.　预备知识：二阶线性 ODE 幂级数解法（一）

## 1.2　常点 & 奇点

> **【Def 1.2.1（二阶线性齐次 ODE 标准形式）】**
> 
> $$\frac{d^2w}{dz^2}+p(z)\frac{dw}{dz}+q(z)w=0,$$
>
> $p(z)$、$q(z)$ 为系数。
>

方程通解完全由系数决定。

解的解析性完全由系数解析性决定。

级数解法 $\Rightarrow$ 某点 $z_0$ 邻域内的无穷级数。

> **【Def 1.2.2】**
>
> $p(z)$、$q(z)$ 在 $z_0$ 解析 $\Rightarrow$ $z_0$ 为**常点**（ordinary point）；  
> $p(z)$、$q(z)$ 在 $z_0$ 不解析 $\Rightarrow$ $z_0$ 为**奇点**（singular point）。

**例 1** 超几何方程（Hypergeometric equation）

$$
z(1-z)\frac{d^2w}{dz^2}+\big[\gamma-(1+\alpha+\beta)z\big]\frac{dw}{dz}-\alpha\beta w=0 ,
$$

then

$$
p(z)=\frac{\gamma-(1+\alpha+\beta)z}{z(1-z)},\qquad q(z)=-\frac{\alpha\beta}{z(1-z)},
$$

then $z_0=0$、$z_1=1$ 为奇点（有限远）。

**例 2** Legendre 方程

$$
(1-x^2)\frac{d^2y}{dx^2}-2x\frac{dy}{dx}+l(l+1)y=0 .
$$

有限远处，$x=\pm1$ 为奇点。

作代换 $z=\frac1t$，由 $t=0$ 的奇性，可判断 $z=\infty$ 处的奇性。

代换

$$
\frac{d}{d(\frac1t)}=\frac{d}{dt}\frac{dt}{d(\frac1t)}=-t^2\frac{d}{dt},
$$

$$
\begin{aligned} &t^2\frac{d}{dt}\Big(t^2\frac{d}{dt}w\Big)-t^2p\Big(\frac1t\Big)\frac{dw}{dt}+q\Big(\frac1t\Big)w=0\\ \Rightarrow\ &t^4\frac{d^2w}{dt^2}+2t^3\frac{dw}{dt}-t^2p\Big(\frac1t\Big)\frac{dw}{dt}+q\Big(\frac1t\Big)w=0\\ \Rightarrow\ &\frac{d^2w}{dt^2}+\Big(\frac2t-\frac1{t^2}p\Big(\frac1t\Big)\Big)\frac{dw}{dt}+\frac1{t^4}q\Big(\frac1t\Big)w=0 . \end{aligned}
$$

$t=0$（$z=\infty$）为常点条件：

$$
p\Big(\frac1t\Big)=2t+a_2t^2+\cdots,\qquad q\Big(\frac1t\Big)=b_4t^4+b_5t^5+\cdots,
$$

即

$$
p(z)=\frac2z+\frac{a_2}{z^2}+\frac{a_3}{z^3}+\cdots,\qquad q(z)=\frac{b_4}{z^4}+\frac{b_5}{z^5}+\cdots .
$$

超几何方程：$p(z)=\dfrac{\gamma-(1+\alpha+\beta)z}{z(1-z)}$，

$$
p\Big(\frac1t\Big)=\frac{\gamma t^2-(1+\alpha+\beta)t}{t-1},
$$

$$
\frac2t-\frac1{t^2}p\Big(\frac1t\Big)=\frac2t-\frac{\gamma t-(1+\alpha+\beta)}{t(t-1)} =\frac{2(1-t)+\gamma t-(1+\alpha+\beta)}{t(1-t)}=\frac{(\gamma-2)t+(1-\alpha-\beta)}{t(1-t)} .
$$

可见 $\infty$ 为超几何方程奇点。

Legendre 方程：

$$
p\Big(\frac1t\Big)=\frac{-2(\frac1t)}{1-\frac1{t^2}}=\frac{2t}{1-t^2},\qquad \frac2t-\frac1{t^2}p\Big(\frac1t\Big)=\frac2t-\frac{2}{t(1-t^2)}=-\frac{2t^2}{t(1-t^2)}=-\frac{2t}{1-t^2},
$$

$$
q\Big(\frac1t\Big)=\frac{l(l+1)}{1-\frac1{t^2}}=\frac{l(l+1)t^2}{t^2-1},\qquad \frac1{t^4}q\Big(\frac1t\Big)=\frac{l(l+1)}{t^2(t^2-1)},
$$

故 $\infty$ 为奇点。

## 1.3　常点邻域的解

> **【Thm 1.3.1】**
>
> 若 $p(z)$、$q(z)$ 在 $|z-z_0|< R$ 内单值解析，则此圆内的初值问题
> 
> $$w''+pw'+qw=0,\qquad w(z_0)=c_0,\quad w'(z_0)=c_1$$
>
> 有唯一解 $w(z)$，且 $w(z)$ 在 $|z-z_0|< R$ 内单值解析。
>

*证明.* 令 $u\triangleq w'$，则变为一阶 ODEs

$$
\begin{cases} u'=-pu-qw,\\ w'=u, \end{cases}
$$

$\Rightarrow$ 积分方程组

$$
\begin{cases} u=c_1-\displaystyle\int_{z_0}^{z}(pu+qw)\,ds,\\[2mm] w=c_0+\displaystyle\int_{z_0}^{z}u\,ds, \end{cases}\qquad |z-z_0|< R .
$$

<strong>迭代法求解。</strong>令

$$
\begin{cases}u_0=c_1\\ w_0=c_0\end{cases}\ \xrightarrow{\text{代入}}\ \begin{cases}u_1\\ w_1\end{cases}\ \to\cdots \ \to\ \begin{cases} u_{n+1}=c_1-\displaystyle\int_{z_0}^{z}(pu_n+qw_n)\,ds,\\[2mm] w_{n+1}=c_0+\displaystyle\int_{z_0}^{z}u_n\,ds . \end{cases}
$$

递推关系：

$$
\begin{cases} u_{n+1}-u_n=-\displaystyle\int_{z_0}^{z}\big[p(u_n-u_{n-1})+q(w_n-w_{n-1})\big]\,ds,\\[2mm] w_{n+1}-w_n=\displaystyle\int_{z_0}^{z}(u_n-u_{n-1})\,ds . \end{cases}
$$

将 $n=0$ 代入得

$$
u_1=c_1-\int_{z_0}^{z}(pc_1+qc_0)\,ds,\qquad w_1=c_0+\int_{z_0}^{z}c_1\,ds .
$$

解析 $\to$ 积分与路径无关，$z-z_0\equiv\rho e^{i\varphi}$，则

$$
u_1=c_1-\int_0^{\rho}\big(c_1p(z_0+re^{i\varphi})+c_0q(z_0+re^{i\varphi})\big)e^{i\varphi}\,dr,\qquad w_1=c_0+\int_0^{\rho}c_1e^{i\varphi}\,dr .
$$

在积分路径上，必 $\exists\,M>0$ s.t. $|p|< M$，$|q|< M$。取 $m=\max\{|c_0|,|c_1|\}$，then

$$
{}|u_1-u_0|<2mM\rho,\qquad |w_1-w_0|< mM\rho<2mM\rho .
$$

不断利用上述递推关系（积分路径始终为 $z_0\to z$ 线段，$m$、$M$ 不变）：

$$
\begin{cases} u_{n+1}-u_n=-\displaystyle\int_{z_0}^{z}\big[p(u_n-u_{n-1})+q(w_n-w_{n-1})\big]\,ds,\\[2mm] w_{n+1}-w_n=\displaystyle\int_{z_0}^{z}(u_n-u_{n-1})\,ds, \end{cases}
$$

有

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

级数：

$$
u-c_1=(u_1-u_0)+(u_2-u_1)+\cdots,\qquad w-c_0=(w_1-w_0)+(w_2-w_1)+\cdots,
$$

而

$$
me^{2M\rho}=m+2mM\rho+\cdots+\frac{m(2M\rho)^n}{n!}+\cdots .
$$

由 Weierstrass M 判据，$u-c_1$ 与 $w-c_0$ 均一致收敛，$u$ 与 $w$ 均为 $|z-z_0|< R$ 内闭一致收敛的解析函数。

再证唯一性。反证法：if 还有一个解 $w^*$，then

$$
\begin{cases} u-u^*=-\displaystyle\int_{z_0}^{z}\big[p(u-u^*)+q(w-w^*)\big]\,dz,\\[2mm] w-w^*=\displaystyle\int_{z_0}^{z}(u-u^*)\,dz . \end{cases}
$$

函数在区域内解析 $\Rightarrow$ 闭区域内有界

$$
\Rightarrow\ \exists\,A>0\ \text{s.t.}\ |u-u^*|< A,\ |w-w^*|< A,\qquad \forall\,z\in\{|z-z_0|< R\} .
$$

代入上式迭代 $n$ 次

$$
{}|u-u^*|<\frac{A(2M\rho)^n}{n!},\qquad |w-w^*|<\frac{A(2M\rho)^n}{n!} .
$$

对比较小的 $\rho$，$n\to\infty$ 有 $|u-u^*|=0$，$|w-w^*|=0$。由此可证解的唯一性。 $\square$

解在常点附近可展开为 Taylor 级数，且首两项系数为 $c_0$、$c_1$。

**例 3** Legendre 方程

$$
(1-x^2)\frac{d^2y}{dx^2}-2x\frac{dy}{dx}+l(l+1)y=0,
$$

求 $x=0$ 邻域的解。

**Sol.** $x=0$ 为常点。令解为

$$
y=\sum_{k=0}^{\infty}c_kx^k ,
$$

$$
\begin{aligned} &\sum_{k=0}^{\infty}c_{k+2}(k+1)(k+2)x^k-x^2\sum_{k=0}^{\infty}c_kk(k-1)x^{k-2}-2x\sum_{k=0}^{\infty}c_k\,k\,x^{k-1}+l(l+1)\sum_{k=0}^{\infty}c_kx^k=0\\ \Rightarrow\ &(k+1)(k+2)c_{k+2}-k(k-1)c_k-2kc_k+l(l+1)c_k=0\\ \Rightarrow\ &(k+2)(k+1)c_{k+2}-\big[k(k+1)-l(l+1)\big]c_k=0 . \end{aligned}
$$

得递推关系

$$
c_{k+2}=\frac{(k-l)(k+l+1)}{(k+2)(k+1)}c_k .
$$

$$
\begin{aligned} c_{2n}&=\frac{(2n-l-2)(2n+l-1)}{2n(2n-1)}c_{2n-2} =\frac{(2n-l-2)(2n+l-1)}{2n(2n-1)}\frac{(2n-l-4)(2n+l-3)}{(2n-2)(2n-3)}c_{2n-4}=\cdots\\ &=\frac{c_0}{(2n)!}(2n-l-2)(2n-l-4)\cdots(-l)\times(2n+l-1)(2n+l-3)\cdots(l+1) . \end{aligned}
$$

引入 $\Gamma$ 函数

$$
\Gamma(z+1)=z\Gamma(z),\qquad \Gamma(z+n+1)=(z+n)(z+n-1)\cdots(z+1)z\Gamma(z) .
$$

利用 $\Gamma$ 函数化简

$$
\begin{aligned} c_{2n}&=\frac{c_02^{2n}}{(2n)!}\Big(n-\frac l2-1\Big)\Big(n-\frac l2-2\Big)\cdots\Big(-\frac l2\Big) \times\Big(n+\frac{l+1}2-1\Big)\Big(n+\frac{l+1}2-2\Big)\cdots\Big(\frac{l+1}2\Big)\\ &=\frac{c_02^{2n}}{(2n)!}\frac{\Gamma(n-\frac l2)}{\Gamma(-\frac l2)}\frac{\Gamma(n+\frac{l+1}2)}{\Gamma(\frac{l+1}2)} . \end{aligned}
$$

奇项系数：

$$
\begin{aligned} c_{2n+1}&=\frac{(2n-l-1)(2n+l)}{(2n+1)(2n)}c_{2n-1} =\frac{(2n-l-1)(2n+l)}{(2n+1)(2n)}\frac{(2n-l-3)(2n+l-2)}{(2n-1)(2n-2)}c_{2n-3}=\cdots\\ &=\frac{c_12^{2n}}{(2n+1)!}\Big(n-\frac{l-1}2-1\Big)\Big(n-\frac{l-1}2-2\Big)\cdots\Big(-\frac{l-1}2\Big)\\ &\qquad\times\Big(n+\frac l2\Big)\Big(n+\frac l2-1\Big)\cdots\Big(1+\frac l2\Big)\\ &=\frac{c_12^{2n}}{(2n+1)!}\frac{\Gamma(n-\frac{l-1}2)}{\Gamma(-\frac{l-1}2)}\frac{\Gamma(n+1+\frac l2)}{\Gamma(1+\frac l2)} . \end{aligned}
$$

then Legendre 方程的解为

$$
y(x)=c_0y_1(x)+c_1y_2(x),
$$

其中 $c_0$、$c_1$ 为常数，

$$
\begin{aligned} y_1&=\sum_{n=0}^{\infty}\frac{c_{2n}}{c_0}x^{2n}=\sum_{n=0}^{\infty}\frac{2^{2n}}{(2n)!}\frac{\Gamma(n-\frac l2)}{\Gamma(-\frac l2)}\frac{\Gamma(n+\frac{l+1}2)}{\Gamma(\frac{l+1}2)}x^{2n},\\ y_2&=\sum_{n=0}^{\infty}\frac{2^{2n}}{(2n+1)!}\frac{\Gamma(n-\frac{l-1}2)}{\Gamma(-\frac{l-1}2)}\frac{\Gamma(n+1+\frac l2)}{\Gamma(1+\frac l2)}x^{2n+1} . \end{aligned}
$$

显然 $y_1$、$y_2$ 线性无关。

易证 if $y(x)$ 为 Legendre 解，$y(-x)$ 也为 Legendre 解。由线性齐次方程叠加性质

$$
\Rightarrow\quad y_1(x)=\frac12\big[y(x)+y(-x)\big]\ \ \text{偶函数解},\qquad y_2(x)=\frac12\big[y(x)-y(-x)\big]\ \ \text{奇函数解}.
$$

$\Downarrow$

Legendre 方程具有空间反射对称性（宇称守恒）  
$\Downarrow$  
方程有空间反射对称性，有奇、偶解。

一般系数递推关系，同时含 $c_{k+1}$、$c_k$、$c_{k-1}$，甚至更多，故 $c_k$ 一般依赖于 $c_0$、$c_1$：

$$
c_{k+1}=\sum_{l=0}^{k}d_l(k)c_l=A(k)c_0+B(k)c_1 .
$$

解的一般形式：

$$
w(z)=\sum_{n=0}^{\infty}c_n(z-z_0)^n=\sum_{n=0}^{\infty}\big[A(n)c_0+B(n)c_1\big](z-z_0)^n =c_0\sum_{n=0}^{\infty}A(n)(z-z_0)^n+c_1\sum_{n=0}^{\infty}B(n)(z-z_0)^n .
$$

<strong>定理证明的另一种思路：考虑 $z_0$ 附近解。</strong>不妨令 $z_0=0$，

$$
p(z)=\sum_{n=0}^{\infty}p_nz^n,\qquad q(z)=\sum_{n=0}^{\infty}q_nz^n .
$$

若解为 $w(z)=\sum_{n=0}^{\infty}c_nz^n$，

$$
\begin{aligned} \Rightarrow\ &\sum_{n=0}^{\infty}c_nn(n-1)z^{n-2}+\sum_{k=0}^{\infty}p_kz^k\sum_{l=0}^{\infty}c_l\,l\,z^{l-1}+\sum_{k=0}^{\infty}q_kz^k\sum_{l=0}^{\infty}c_lz^l=0\\ \Rightarrow\ &\sum_{n=0}^{\infty}c_{n+2}(n+2)(n+1)z^n+\sum_{n=0}^{\infty}z^n\Big(\sum_{k=0}^{n}p_{n-k}c_{k+1}(k+1)\Big)+\sum_{n=0}^{\infty}z^n\Big(\sum_{k=0}^{n}q_{n-k}c_k\Big)=0, \end{aligned}
$$

得

$$
c_{n+2}=-\frac{\sum_{k=0}^{n}\big[p_{n-k}c_{k+1}(k+1)+q_{n-k}c_k\big]}{(n+2)(n+1)} .
$$

**Q：收敛半径？**

if $p(z)$、$q(z)$ 在 $|z|< R$ 内收敛，必存在 $M>1$ s.t.

$$
{}|p_k|<\frac{M}{R^{k+1}},\qquad |q_k|<\frac{M}{R^{k+2}} .
$$

取足够大的正实数 $m$，s.t. $|c_0|< m$，$|c_1|<\dfrac{mM}{R}$。那么由递推关系

$$
{}|c_2|<\frac{m(M+1)M}{2R^2}<\frac{mM^2}{R^2} .
$$

数学归纳法可证

$$
{}|c_k|<\frac{mM^k}{R^k},
$$

then 级数至少在 $|z-z_0|< R/M$ 内收敛。

贴图大意：用幂级数解法得到方程在一定区域内的解；不同区域内的解式互为解析延拓，因此可由某一区域内的解式经解析延拓推出其他区域内的解式。

不同区域的解，互为解析延拓。

**例 4** 1.3.2　 if $w_1$ 为

$$
w''+p(z)w'+q(z)w=0
$$

的解，在 $G_1$ 解析，if $\tilde w_1$ 为 $w_1$ 在 $G_2$ 的解析延拓，即 $\forall\,z\in G_1\cap G_2$ 有 $\tilde w_1(z)=w_1(z)$，则 $\tilde w_1$ 也为方程的解。

*证明.* if $g(z)=\tilde w_1''+p\tilde w_1'+q\tilde w_1$，then $g(z)$ 在 $G_2$ 内解析。因为 $w_1$ 为方程在 $G_1$ 内的解，且 $w_1\equiv\tilde w_1$，$\forall\,z\in G_1\cap G_2$，故

$$
\tilde w_1''+p\tilde w_1'+q\tilde w_1=0,\qquad\forall\,z\in G_1\cap G_2,
$$

then $\forall\,z\in G_1\cap G_2$ 有 $g\equiv0$。由解析函数的唯一性，在 $G_2$ 内 $g$ 只能是 $g\equiv0$。 $\square$

**例 5** 1.3.3　 $w_1$、$w_2$ 为方程的两线性无关解（$G_1$ 中），$\tilde w_1$、$\tilde w_2$ 为 $w_1$、$w_2$ 在 $G_2$ 的解析延拓。可证 $\tilde w_1$、$\tilde w_2$ 也线性无关。

*证明.* **Wronski 行列式**（Wronskian）

$$
\Delta[w_1,w_2]=\begin{vmatrix}w_1&w_2\\ w_1'&w_2'\end{vmatrix}\neq0,\qquad\forall\,z\in G_1 .
$$

if

$$
\Delta[\tilde w_1,\tilde w_2]=\begin{vmatrix}\tilde w_1&\tilde w_2\\ \tilde w_1'&\tilde w_2'\end{vmatrix}=g(z),\qquad z\in G_2,
$$

$g$ 在 $G_2$ 解析。由于 $z\in G_1\cap G_2$ 时 $\tilde w_1\equiv w_1$，$\tilde w_2\equiv w_2$，then $g(z)\neq0$，$\forall\,z\in G_1\cap G_2$；then $g(z)\neq0$，$\forall\,z\in G_2$（解析函数唯一性）。 $\square$

## 2.1　正则奇点邻域的解

> **【Thm 2.1.1】**
>
> if $z_0$ 为 $w''+p(z)w'+q(z)w=0$ 的奇点，then 在 $p(z)$、$q(z)$ 均解析的环域 $0<|z-z_0|< R$ 内，两线性无关解为
> 
> $$w_1(z)=(z-z_0)^{\rho_1}\sum_{k=-\infty}^{+\infty}c_k(z-z_0)^k,$$
> 
> $$w_2(z)=g\,w_1(z)\ln(z-z_0)+(z-z_0)^{\rho_2}\sum_{k=-\infty}^{+\infty}d_k(z-z_0)^k,$$
>
> $\rho_1$、$\rho_2$、$g$ 均为常数。
>

将解代入 $\Longrightarrow$ 递推式，不能得系数普遍表达式，因为一般有 $-\infty\sim+\infty$ 项。

if 仅有有限负幂项，总可以调整 $\rho_1$、$\rho_2$，使级数中无负幂项，then 反复递推 $\Rightarrow$ 系数普遍表达式：

$$
w_1(z)=(z-z_0)^{\rho_1}\sum_{k={0}}^{+\infty}c_k(z-z_0)^k,
$$

$$
w_2(z)=g\,w_1(z)\ln(z-z_0)+(z-z_0)^{\rho_2}\sum_{k={0}}^{+\infty}d_k(z-z_0)^k .
$$

应先确定 $\rho$。**正则解**。

- $g\neq0$：$w_2$ 多一对数项，需分别求解；

- $g=0$：$w_2$、$w_1$ 形式相同。

> **【Thm】**
>
> 方程在奇点 $z_0$ 邻域 $0<|z-z_0|< R$ 有**正则解**（regular solution）
> 
> $$w_1(z)=(z-z_0)^{\rho_1}\sum_{k=0}^{+\infty}c_k(z-z_0)^k\quad(c_0\neq0),$$
> 
> $$w_2(z)=g\,w_1(z)\ln(z-z_0)+(z-z_0)^{\rho_2}\sum_{k=0}^{+\infty}d_k(z-z_0)^k\quad(g\text{ 或 }d_0\neq0)$$
>
> 的充要条件：$z_0$ 为 $p(z)$ 不超过一阶的极点、$q(z)$ 不超过二阶的极点。
>

> **【Def 2.1.1（正则奇点 & 方程的指标）】**
>
> $z_0$ 为方程**正则奇点**（regular singular point） $\iff$ $\begin{cases}p(z)\ \text{不超过一阶的极点}\\ q(z)\ \text{不超过二阶的极点}\end{cases}$ $\iff$ $(z-z_0)p(z)$ & $(z-z_0)^2q(z)$ 在 $z_0$ 解析。  
> 同时 $\rho_1$、$\rho_2$ 为正则解的**指标**（index / indicial exponent）。

例：$z=0$、$z=1$ 均为超几何方程

$$
z(1-z)w''(z)+\big[\gamma-(1+\alpha+\beta)z\big]w'(z)-\alpha\beta w(z)=0
$$

的正则奇点；$z=\pm1$ 均为 Legendre 方程的正则奇点。

**Q：$\infty$ 是否为正则奇点？**

Review：$z=\frac1t$ $\to$ 系数变为 $\frac2t-\frac1{t^2}p(\frac1t)$ 与 $\frac1{t^4}q(\frac1t)$。充要条件：

$$
2-\frac1tp\Big(\frac1t\Big)\quad\text{与}\quad\frac1{t^2}q\Big(\frac1t\Big)\quad\text{在 } t=0 \text{ 解析},
$$

即 $z=\infty$ 为变换前奇点 & $zp(z)$、$z^2q(z)$ 在 $\infty$ 解析。易得 $\infty$ 为超几何、Legendre 方程的正则奇点。

**Q：如何求正则奇点附近的解？**

A：

1.  正则解 $w_1$、$w_2$ 代入方程；

2.  比较系数，求指标 & 递推关系；

3.  求出系数普遍表达式。

实际：先代 $w_1(z)$ $\to$ 两个解 $\to$ Solved! 若只得一个解（如 $\rho_1=\rho_2$）$\to$ 以 $w_2(z)$ 形式代入求解。

$w_1$、$w_2$ 满足

$$
\begin{aligned} &\frac{d^2w_1}{dz^2}+p(z)\frac{dw_1}{dz}+q(z)w_1=0, \qquad(1)\\ &\frac{d^2w_2}{dz^2}+p(z)\frac{dw_2}{dz}+q(z)w_2=0 . \qquad(2) \end{aligned}
$$

交叉相乘再相减：$w_2\times(1)-w_1\times(2)$

$$
\Rightarrow\ w_1\frac{d^2w_2}{dz^2}-w_2\frac{d^2w_1}{dz^2}+p(z)\Big(w_1\frac{dw_2}{dz}-w_2\frac{dw_1}{dz}\Big)=0 .
$$

由于

$$
\frac{d}{dz}\Big(w_1\frac{dw_2}{dz}-w_2\frac{dw_1}{dz}\Big)=w_1\frac{d^2w_2}{dz^2}-w_2\frac{d^2w_1}{dz^2}\qquad\text{（有两项相消！）}
$$

> **【Def（Wronski 行列式）】**
> 
> $$\Delta(z)=\begin{vmatrix}w_1&w_2\\ w_1'&w_2'\end{vmatrix}=w_1w_2'-w_1'w_2 .$$
>
> 原方程变为 $\dfrac{d\Delta}{dz}+p(z)\Delta(z)=0$，即
> 
> $$\Delta(z)=\Delta(z_0)\,e^{-\int_{z_0}^{z}p(z)\,dz} .$$
>

**Review（Wronski 行列式的性质）**

方程解线性相关 $\iff$ $\Delta\equiv0$ （整个解析域均为 0） $\iff$ $\exists\,z_0\in G$ s.t. $\Delta(z_0)=0$ （一点为 0）。

$$
\Rightarrow\ w_1\frac{dw_2}{dz}-w_2\frac{dw_1}{dz}=A\,e^{-\int_{z_0}^{z}p(z)\,dz} .
$$

再利用

$$
\frac{d}{dz}\Big(\frac{w_2}{w_1}\Big)=\frac1{w_1}\frac{dw_2}{dz}-\frac{w_2}{w_1^2}\frac{dw_1}{dz},
$$

得

$$
\frac{d}{dz}\Big(\frac{w_2}{w_1}\Big)=\frac1{w_1^2}A\,e^{-\int_{z_0}^{z}p(\zeta)\,d\zeta},
$$

即

$$
w_2(z)=w_1(z)\int^{z}\frac{A}{(w_1(z))^2}\,e^{-\int_{z_0}^{z}p(\zeta)\,d\zeta}\,dz .
$$

贴图大意：$w_1$ 一般是级数形式，上式实际上不便使用；求第二解的实用办法通常还是按正则解的形式代入方程求解。

**例 6** Legendre 方程　 $(1-x^2)y''-2xy'+l(l+1)y=0$ 在 $x=1$ 附近的有界解。

**Sol.** 设

$$
y(x)=(x-1)^{\rho}\sum_{n=0}^{\infty}c_n(x-1)^n .
$$

代入方程：

$$
\begin{aligned} y'&=\rho(x-1)^{\rho-1}\sum_{n=0}^{\infty}c_n(x-1)^n+(x-1)^{\rho}\sum_{n=0}^{\infty}nc_n(x-1)^{n-1} =(x-1)^{\rho}\sum_{n=0}^{\infty}(\rho+n)c_n(x-1)^{n-1},\\ y''&=(x-1)^{\rho}\sum_{n=0}^{\infty}(\rho+n)(\rho+n-1)c_n(x-1)^{n-2} . \end{aligned}
$$

方程变为

$$
(1-x^2)\sum_{n=0}^{\infty}(n+\rho)(n+\rho-1)c_n(x-1)^{n-2}-2x\sum_{n=0}^{\infty}(n+\rho)c_n(x-1)^{n-1}+l(l+1)\sum_{n=0}^{\infty}c_n(x-1)^n=0,
$$

则

$$
\sum_{n=0}^{\infty}c_n\big[(n+\rho)(n+\rho+1)-l(l+1)\big](x-1)^{n+1}+2\sum_{n=0}^{\infty}c_n(n+\rho)^2(x-1)^n=0 .
$$

得**指标方程**（indicial equation） $\rho^2=0$（第 2 项 $n=0$），以及递推关系

$$
c_n=-\frac{n(n-1)-l(l+1)}{2n^2}c_{n-1} .
$$

指标方程的解为 $\rho_1=\rho_2=0$。

贴图大意：Legendre 方程在 $x=1$ 点邻域内的第一解在圆域 $|x-1|<2$ 内解析，在 $x=1$ 有界；第二解一定含对数项，以 $x=1$ 为支点，在 $x=1$ 发散。

$$
\begin{aligned} c_n&=\frac{(l+n)(l+1-n)}{2n^2}c_{n-1}=\frac{(l+n)(l+1-n)}{2n^2}\frac{(l+n-1)(l+1-n+1)}{2(n-1)^2}c_{n-2}=\cdots\\ &=\frac1{2^n}\frac1{(n!)^2}(l+n)(l+n-1)\cdots(l+1)\,l\,(l-1)\cdots(l+1-n)\,c_0 =\frac1{2^n(n!)^2}\frac{\Gamma(l+n+1)}{\Gamma(l-n+1)}c_0 . \end{aligned}
$$

此为 Legendre 方程的第一解（$l$ 次**第一类 Legendre 函数**（Legendre function of the first kind））

>
> $$P_l(x)=\sum_{n=0}^{\infty}\frac1{(n!)^2}\frac{\Gamma(l+n+1)}{\Gamma(l-n+1)}\Big(\frac{x-1}2\Big)^n .$$
>

若要继续求出第二解，应设

$$
y_2(x)=g\,P_l(x)\ln(x-1)+\sum_{n=0}^{\infty}d_n(x-1)^n,
$$

代入并求出 $g$ 和 $\{d_n\}$。

下面讨论求

$$
\frac{d^2w}{dz^2}+p(z)\frac{dw}{dz}+q(z)w=0
$$

正则奇点邻域解的一般步骤，并讨论何时第 2 解无对数项、何时有对数项。

> **【Dis 1】**
>
> 若指标满足 $\mathrm{Re}\,\rho_1\ge\mathrm{Re}\,\rho_2$，则第二解中的对数项：
>
> when $\rho_1-\rho_2\neq$ 非负整数；一定不含。
>
> $\rho_1-\rho_2=0$；一定含有。
>
> $\rho_1-\rho_2=$ 正整数；可能含有。

不妨设 $z=0$ 为正则奇点，$z=0$ 邻域的 Laurent 展开

$$
p(z)=\sum_{l=0}^{\infty}p_lz^{l-1},\qquad q(z)=\sum_{l=0}^{\infty}q_lz^{l-2},
$$

第一个解

$$
w(z)=z^{\rho}\sum_{k=0}^{\infty}c_kz^k .
$$

代入得

$$
\begin{aligned} &\sum_{k=0}^{\infty}c_k(k+\rho)(k+\rho-1)z^{k+\rho-2}+\sum_{l=0}^{\infty}p_lz^{l-1}\cdot\sum_{k=0}^{\infty}c_k(k+\rho)z^{k+\rho-1}+\sum_{l=0}^{\infty}q_lz^{l-2}\cdot\sum_{k=0}^{\infty}c_kz^{k+\rho}=0\\ \Rightarrow\ &\sum_{k=0}^{\infty}z^k\Big[c_k(k+\rho)(k+\rho-1)+\sum_{l=0}^{k}c_{k-l}\big(p_l(k+\rho-l)+q_l\big)\Big]=0 . \end{aligned}
$$

比较最低次幂得

$$
c_0\big[\rho(\rho-1)+(p_0\rho+q_0)\big]=0,
$$

此为指标方程

> **【指标方程】**
> 
> $$\rho(\rho-1)+p_0\rho+q_0=0,\qquad \mathrm{Re}\,\rho_1\ge\mathrm{Re}\,\rho_2,\qquad p_0=\lim_{z\to0}zp(z),\quad q_0=\lim_{z\to0}z^2q(z) .$$
>

比较 $z^n$ 系数得递推关系

$$
\begin{aligned} &(n+\rho)(n+\rho-1)c_n+\sum_{l=0}^{n}\big(p_l(n+\rho-l)+q_l\big)c_{n-l}=0\\ =\ &\big[(n+\rho)(n+\rho-1)+(n+\rho)p_0+q_0\big]c_n+\sum_{l=1}^{n}\big(p_l(n+\rho-l)+q_l\big)c_{n-l}\\ \Rightarrow\ &c_n=-\frac{\sum_{l=1}^{n}\big(p_l(n+\rho-l)+q_l\big)c_{n-l}}{(n+\rho)(n+\rho-1)+(n+\rho)p_0+q_0} . \end{aligned}
$$

表达式中有 $\rho$，$\rho=\rho_1$ 代入得第一个解，再把 $\rho=\rho_2$ 代入得 $w_2(z)$。

- when $\rho_1-\rho_2\neq$ 整数，得两个线性无关特解；

- $\rho_1=\rho_2$ 时，第二解一定含对数项，否则线性相关；

- $\rho_1-\rho_2=$ 正整数 $m$ 时，考虑 $\{c_n^{(2)}\}$ 系数中的 $c_m^{(2)}$ 项：

$$
c_m^{(2)}=-\frac{\sum_{l=1}^{m}\big(p_l(m+\rho_2-l)+q_l\big)c_{m-l}^{(2)}}{(m+\rho_2)(m+\rho_2-1)+p_0(m+\rho_2)+q_0} .
$$

$\rho_2+m=\rho_1$，来看上式的分母，即

$$
(m+\rho_2)(m+\rho_2-1)+p_0(m+\rho_2)+q_0=\rho_1(\rho_1-1)+p_0\rho_1+q_0=0 .
$$

故

1.  when $\sum_{l=1}^{m}\big(p_l(\rho_1-l)+q_l\big)c_{m-l}^{(2)}\neq0$，$c_m^{(2)}$ 无解；

2.  when $\sum_{l=1}^{m}\big(p_l(\rho_1-l)+q_l\big)c_{m-l}^{(2)}=0$，$c_m^{(2)}$ 任意。

① 情形，第二解必然有对数项；② 情形，第二解不含对数项，可取 $c_m=0$。若取 $c_m\neq0$，则解同时含有 $c_0$、$c_m$ 线性组合，可拆为 $c_0$、$c_m$ 部分，而含有 $c_m$ 的部分与 $w_1$ 相关。

## 2.2　Bessel 方程的解

**Bessel 方程**（Bessel equation）

$$
\frac{d^2w}{dz^2}+\frac1z\frac{dw}{dz}+\Big(1-\frac{\nu^2}{z^2}\Big)w=0,
$$

$\nu$ 为常数，$\mathrm{Re}\,\nu\ge0$。$z=0$ 为方程正则奇点，$z=\infty$ 为方程的非正则奇点。

讨论 $|z|>0$ 的解

$$
w(z)=z^{\rho}\sum_{k=0}^{\infty}c_kz^k,\qquad c_0\neq0 .
$$

代入得：

$$
\sum_{k=0}^{\infty}\big[c_k(k+\rho)(k+\rho-1)+c_k(k+\rho)-\nu^2c_k\big]z^{k+\rho-2}+\sum_{k=0}^{\infty}c_kz^{k+\rho}=0 .
$$

最低次幂系数（$c_0\neq0$）$\Rightarrow$ $\rho^2-\nu^2=0$，指标方程。取 $\rho_1=\nu$，$\rho_2=-\nu$。因为 $\mathrm{Re}\,\nu\ge0$，故 $\mathrm{Re}\,\rho_1\ge\mathrm{Re}\,\rho_2$。

再看 $z^1$ 的系数

$$
c_1\big((\rho+1)^2-\nu^2\big)=0,\qquad\text{即}\quad c_1(2\rho+1)=0 .
$$

$c_1=0$ if $\rho\neq-\frac12$；$c_1$ 任意 if $\rho=-\frac12$ （仍可取 0）。

由 $z^n$ 系数递推关系

$$
c_n\big[(\rho+n)^2-\nu^2\big]+c_{n-2}=0,\qquad\text{即}\quad c_n=-\frac{1}{n(n+2\rho)}c_{n-2} .
$$

偶数项系数：

$$
\begin{aligned} c_{2n}&=-\frac{1}{2n(2n+2\rho)}c_{2n-2}=\Big(-\frac{1}{2n(2n+2\rho)}\Big)\Big(-\frac{1}{(2n-2)(2n-2+2\rho)}\Big)c_{2n-4}\\ &=\cdots=\frac{(-1)^n}{n!}\frac{1}{(\rho+1)_n}\frac{1}{2^{2n}}c_0, \end{aligned}
$$

$$
(\rho+1)_n=(\rho+1)(\rho+2)\cdots(\rho+n)=\frac{\Gamma(\rho+n+1)}{\Gamma(\rho+1)},
$$

得

$$
c_{2n}=\frac{(-1)^n\,\Gamma(\rho+1)}{n!\,\Gamma(\rho+n+1)}\frac{c_0}{2^{2n}} .
$$

奇数项系数：

$$
\begin{aligned} c_{2n+1}&=\Big(-\frac{1}{(2n+1)(2n+1+2\rho)}\Big)\Big(-\frac{1}{(2n-1)(2n-1+2\rho)}\Big)\cdots\Big(-\frac{1}{3\cdot(2\rho+3)}\Big)c_1\\ &=\frac{(-1)^n}{2^{2n}}\cdot\frac{1}{(3/2)_n}\frac{1}{(\rho+\frac32)_n}c_1=0 . \end{aligned}
$$

用 $\rho_1=\nu$ 代入得

$$
w_1(z)=c_0z^{\nu}\sum_{k=0}^{\infty}\frac{(-1)^k}{k!\,(\nu+1)_k}\Big(\frac z2\Big)^{2k} .
$$

取 $c_0=\dfrac{1}{2^{\nu}\Gamma(\nu+1)}$，则

> **【$\nu$ 阶 Bessel 函数】**
> 
> $$J_\nu(z)=\sum_{k=0}^{\infty}\frac{(-1)^k}{k!\,\Gamma(k+\nu+1)}\Big(\frac z2\Big)^{2k+\nu} .$$
>

$\rho_2=-\nu$ 代入得

$$
w_2(z)=c_0z^{-\nu}\sum_{k=0}^{\infty}\frac{(-1)^k}{k!\,(-\nu+1)_k}\Big(\frac z2\Big)^{2k} .
$$

$\nu\neq$ 正整数时，$c_0=2^{\nu}/\Gamma(-\nu+1)$，得

$$
J_{-\nu}(z)=\sum_{k=0}^{\infty}\frac{(-1)^k}{k!\,\Gamma(k-\nu+1)}\Big(\frac z2\Big)^{2k-\nu} .
$$

故 $\rho\neq-\frac12$ 时，解为 $J_\nu(z)$、$J_{-\nu}(z)$。

现在讨论一下 $\rho=-\frac12$ 的情形（$\nu=\frac12$，$\rho_2=-\frac12$）。if $c_1\neq0$，有

$$
c_{2n+1}=\frac{(-1)^n}{(3/2)_n(1)_n}\frac{1}{2^{2n}}c_1=\frac{(-1)^n}{(3/2)_n\,n!}\frac{1}{2^{2n}}c_1 ,
$$

有

$$
z^{-1/2}\sum_{n=0}^{\infty}c_{2n+1}z^{2n+1}=c_1\sum_{n=0}^{\infty}\frac{\sqrt2\,\Gamma(\frac32)(-1)^n}{n!\,\Gamma(n+3/2)}\Big(\frac z2\Big)^{2n+\frac12} =c_1\sqrt{\frac\pi2}\,J_{1/2}(z),
$$

即在 $w_2(z)$ 中只不过再叠加上第一解。

**Q：是否完成了 Bessel 方程的求解任务？**

$\nu\neq$ 整数已完成，此时 $J_\nu(x)$ 与 $J_{-\nu}(x)$ 两个解线性无关。

$\nu=0$ 时，$J_\nu$ 与 $J_{-\nu}$ 为同一个解，

$$
J_0(x)=\sum_{k=0}^{\infty}\frac{(-1)^k}{(k!)^2}\Big(\frac x2\Big)^{2k},
$$

说明第二解应含有对数项，即

$$
y_2(x)=g\,J_0(x)\ln x+\sum_{k=0}^{\infty}d_kx^k,\qquad g\neq0 .
$$

$\nu=n$，$n=1,2,3$ 时仍为同一个解：

$$
J_{-n}(x)=\sum_{k=0}^{\infty}\frac{(-1)^k}{k!\,\Gamma(k-n+1)}\Big(\frac x2\Big)^{2k-n},
$$

$k=0,1,\cdots,n-1$ 各项系数均为 0。令 $k-n=l$，有

$$
J_{-n}=\sum_{l=0}^{\infty}\frac{(-1)^{n+l}}{(n+l)!\,\Gamma(l+1)}\Big(\frac x2\Big)^{2l+n} =(-1)^n\sum_{l=0}^{\infty}\frac{(-1)^l}{l!\,\Gamma(n+l+1)}\Big(\frac x2\Big)^{2l+n}=(-1)^nJ_n,
$$

故线性相关。

在级数解法中，本来约定级数解首项系数不为 0，在导出 $J_{-\nu}(x)$（$\nu=1,2,3,\cdots$）时取 $c_0=2^{\nu}/\Gamma(1-\nu)$，若舍弃此规定，$y_2(x)$ 级数中 $k=0,1,2,\cdots$

但势必导致 $k=n$ 开始系数变为无穷。由

$$
c_{2k}=-\frac{1}{k(k-\nu)}\frac{1}{2^2}c_{2k-2},
$$

when $\nu=n$，显然 $c_{2n}$ 无意义，因而后几项也失去意义，第二解必含对数项

$$
y_2(x)=g\,J_n(x)\ln x+\sum_{k=0}^{\infty}d_kx^{k-n},\qquad g\neq0 .
$$

> **【综上】**
>
> $\nu\neq$ 非负整数时，Bessel 方程解为 $J_\nu$ 与 $J_{-\nu}$；  
> $\nu=0,1,2,\cdots$ 时，解为 $J_\nu$ 与含对数项的
> 
> $$y_2(x)=g\,J_n(x)\ln x+\sum_{k=0}^{\infty}d_kx^{k-n},\qquad g\neq0 .$$
>

**求 Bessel 方程第二解的另一种方法**

先计算 $J_\nu(z)$ 与 $J_{-\nu}(z)$ 的 Wronski 行列式

$$
\Delta[J_\nu(z),J_{-\nu}(z)]=\begin{vmatrix}J_\nu(z)&J_{-\nu}(z)\\ J_\nu'(z)&J_{-\nu}'(z)\end{vmatrix} =A\exp\Big[-\int^{z}\frac{d\zeta}{\zeta}\Big]=\frac Az .
$$

（$A\exp[\cdots]$ 即 $\Delta(z_0)\exp\big[-\int^{z}p(\zeta)\,d\zeta\big]$）

为定出积分常数 $A$，

$$
\Delta[J_\nu(z),J_{-\nu}(z)]=J_\nu(z)J_{-\nu}'(z)-J_{-\nu}(z)J_\nu'(z),
$$

找其中的 $z^{-1}$ 项系数即可。利用

$$
J_\nu(z)=\sum_{k=0}^{\infty}\frac{(-1)^k}{k!\,\Gamma(k+\nu+1)}(z/2)^{2k+\nu},\qquad J_{-\nu}(z)=\sum_{k=0}^{\infty}\frac{(-1)^k}{k!\,\Gamma(k-\nu+1)}(z/2)^{2k-\nu},
$$

得

$$
\begin{aligned} A&=\frac{-\nu}{\Gamma(\nu+1)\Gamma(-\nu+1)}-\frac{\nu}{\Gamma(\nu+1)\Gamma(-\nu+1)}\\ &=-\frac{2\nu}{\Gamma(1+\nu)\Gamma(1-\nu)}=-\frac{2}{\Gamma(\nu)\Gamma(1-\nu)}=-\frac2\pi\sin\pi\nu, \end{aligned}
$$

$$
\Rightarrow\ \Delta(z)=-\frac{2}{\pi z}\sin\pi\nu .
$$

when $\nu=n$，$n=0,1,2,\cdots$ 时，$J_\nu$ 与 $J_{-\nu}$ 线性相关。取

$$
w_2(z)=\frac{c\,J_\nu(z)-J_{-\nu}(z)}{\sin\pi\nu},
$$

则 $\Delta[J_\nu,w_2]=\dfrac{2}{\pi z}$。为保证 $w_2(z)$ 有意义，注意到 $J_{-n}(z)=(-1)^nJ_n(z)$，$(-1)^n=\cos\pi n$，取 $c=\cos\pi\nu$ 即可

> **【Def 2.2.1（$\nu$ 阶 Neumann 函数）】**
> 
> $$N_\nu(z)=\frac{\cos\pi\nu\,J_\nu(z)-J_{-\nu}(z)}{\sin\pi\nu} .$$
>

when $\nu=n$，$n=0,1,2,\cdots$ 时，按 L’Hôpital 法则求极限：

$$
\begin{aligned} N_n(z)&=\lim_{\nu\to n}N_\nu(z)=\lim_{\nu\to n}\frac{\cos\nu\pi\,J_\nu(z)-J_{-\nu}(z)}{\sin\nu\pi} =\frac{-\pi\sin\nu\pi\,J_\nu(z)+\cos\nu\pi\,\frac{\partial J_\nu(z)}{\partial\nu}-\frac{\partial J_{-\nu}(z)}{\partial\nu}}{\pi\cos\nu\pi}\\ &=\frac1\pi\Big[\frac{\partial J_\nu(z)}{\partial\nu}-(-1)^n\frac{\partial J_{-\nu}(z)}{\partial\nu}\Big]_{\nu=n} . \end{aligned}
$$

代入本页末的 $\frac{\partial J_{\pm\nu}}{\partial\nu}$：

$$
\begin{aligned} &=\frac1\pi\Big\{J_\nu(z)\ln\frac z2-\sum_{k=0}^{\infty}\frac{(-1)^k}{k!}\frac{\psi(k+\nu+1)}{\Gamma(k+\nu+1)}\Big(\frac z2\Big)^{2k+\nu}\\ &\qquad+(-1)^nJ_{-\nu}(z)\ln\frac z2-(-1)^{n}\sum_{k=0}^{\infty}\frac{(-1)^k}{k!}\frac{\psi(k-\nu+1)}{\Gamma(k-\nu+1)}\Big(\frac z2\Big)^{2k-\nu}\Big\}_{\nu=n}\\ &=\frac2\pi J_n(z)\ln\frac z2-\frac1\pi\sum_{k=0}^{\infty}\frac{(-1)^k}{k!}\frac{\psi(k+n+1)}{\Gamma(k+n+1)}\Big(\frac z2\Big)^{2k+n}\\ &\qquad-\frac1\pi\sum_{k=0}^{\infty}\frac{(-1)^k}{(k+n)!}\frac{\psi(k+1)}{\Gamma(k+1)}\Big(\frac z2\Big)^{2k+n}+(k\le n-1\ \text{的项}) \end{aligned}
$$

> **【$n$ 阶 Neumann 函数】**
> 
> $$\begin{aligned} N_n(z)=\ &\frac2\pi J_n(z)\ln\frac z2-\frac1\pi\sum_{k=0}^{n-1}\frac{(n-k-1)!}{k!}\Big(\frac z2\Big)^{2k-n}\\ &-\frac1\pi\sum_{k=0}^{\infty}\frac{(-1)^k}{k!\,(n+k)!}\big[\psi(n+k+1)+\psi(k+1)\big]\Big(\frac z2\Big)^{2k+n} . \end{aligned}$$
>

其中用到

$$
J_\nu(z)=\sum_{k=0}^{\infty}\frac{(-1)^k}{k!\,\Gamma(k+\nu+1)}\Big(\frac z2\Big)^{2k+\nu},
$$

$$
\begin{aligned} \frac{\partial J_\nu(z)}{\partial\nu}&=J_\nu(z)\ln\frac z2+\sum_{k=0}^{\infty}\frac{(-1)^k}{k!}\Big(\frac z2\Big)^{2k+\nu}\frac{\partial}{\partial\nu}\Big(\frac{1}{\Gamma(k+\nu+1)}\Big)\\ &=J_\nu(z)\ln\frac z2-\sum_{k=0}^{\infty}\frac{(-1)^k}{k!}\frac{\psi(k+\nu+1)}{\Gamma(k+\nu+1)}\Big(\frac z2\Big)^{2k+\nu},\\ \frac{\partial J_{-\nu}(z)}{\partial\nu}&=-J_{-\nu}(z)\ln\frac z2+\sum_{k=0}^{\infty}\frac{(-1)^k}{k!}\frac{\psi(k-\nu+1)}{\Gamma(k-\nu+1)}\Big(\frac z2\Big)^{2k-\nu} . \end{aligned}
$$

下面以$\nu=0$ 时 Bessel 方程的第二解为例。此时

$$
\frac{d^2w}{dz^2}+\frac1z\frac{dw}{dz}+w=0,
$$

第二解形式为

$$
\begin{aligned} w_2(z)&=g\ln z\,J_0(z)+\sum_{k=0}^{\infty}d_kz^k =g\ln z\sum_{k=0}^{\infty}\frac{(-1)^k}{k!}\frac{1}{\Gamma(k+1)}\Big(\frac z2\Big)^{2k}+\sum_{k=0}^{\infty}d_kz^k\\ &=g\ln z\sum_{k=0}^{\infty}\frac{(-1)^k}{(k!)^2}\Big(\frac z2\Big)^{2k}+\sum_{k=0}^{\infty}d_kz^k . \end{aligned}
$$

代入方程

$$
\begin{aligned} w_2'(z)&=g\sum_{k=0}^{\infty}\frac{(-1)^k}{(k!)^2}\frac12\Big(\frac z2\Big)^{2k-1} +g\ln z\sum_{k=0}^{\infty}\frac{(-1)^k}{(k!)^2}\,k\Big(\frac z2\Big)^{2k-1}+\sum_{k=0}^{\infty}kd_kz^{k-1},\\ w_2''(z)&=g\sum_{k=0}^{\infty}\frac{(-1)^k}{(k!)^2}\frac{1}{2^2}(2k-1)\Big(\frac z2\Big)^{2k-2} +g\sum_{k=0}^{\infty}\frac{(-1)^k}{(k!)^2}\frac k2\Big(\frac z2\Big)^{2k-2}\\ &\quad+g\ln z\sum_{k=0}^{\infty}\frac{(-1)^k}{(k!)^2}\,k\,\frac{2k-1}{2}\Big(\frac z2\Big)^{2k-2} +\sum_{k=0}^{\infty}k(k-1)d_kz^{k-2}, \end{aligned}
$$

$$
\begin{aligned} \Rightarrow\ &g\sum_{k=0}^{\infty}\frac{(-1)^k}{(k!)^2}\frac{1}{2^2}(2k-1)\Big(\frac z2\Big)^{2k-2} +g\sum_{k=0}^{\infty}\frac{(-1)^k}{(k!)^2}\frac k2\Big(\frac z2\Big)^{2k-2} +g\ln z\sum_{k=0}^{\infty}\frac{(-1)^k}{(k!)^2}\,k\,\frac{2k-1}{2}\Big(\frac z2\Big)^{2k-2}\\ &+\sum_{k=0}^{\infty}k(k-1)d_kz^{k-2} +g\sum_{k=0}^{\infty}\frac{(-1)^k}{(k!)^2}\frac1{2^2}\Big(\frac z2\Big)^{2k-2} +g\ln z\sum_{k=0}^{\infty}\frac{(-1)^k}{(k!)^2}\frac k2\Big(\frac z2\Big)^{2k-2} +\sum_{k=0}^{\infty}kd_kz^{k-2}\\ &+g\ln z\sum_{k=0}^{\infty}\frac{(-1)^k}{(k!)^2}\Big(\frac z2\Big)^{2k}+\sum_{k=0}^{\infty}d_kz^k=0 \end{aligned}
$$

$$
\Rightarrow\ \frac{2g}{z}J_0'(z)+\frac{d_1}{z}+\sum_{k=0}^{\infty}\big(d_{k+2}(k+2)^2+d_k\big)z^k=0
$$

$\Rightarrow$ $d_0$ 任意，$d_1=0$ 以及所有奇次系数均为 0，且有

$$
d_{2k+2}(2k+2)^2=\frac{(-1)^k}{k!\,(k+1)!}\frac{1}{2^{2k}}\,g-d_{2k} .
$$

不妨令 $d_0=g$，则 $d_2=0$，$d_4=-g/128$，$\cdots$

## 2.3　方程正则解的根源

不妨设 $z=0$ 为方程的**正则奇点**，则

$$
p(z)=\frac{p_0}{z}+\cdots,\qquad q(z)=\frac{q_0}{z^2}+\cdots .
$$

$z\to0$ 时，仅有 $p_0/z$、$q_0/z^2$ 项为主要项

$$
\Rightarrow\ \frac{d^2w}{dz^2}+\frac{p_0}{z}\frac{dw}{dz}+\frac{q_0}{z^2}w=0 .
$$

此为 **Euler 方程**（Euler equation），解形式为 $z^\rho$，满足参数方程

$$
\rho(\rho-1)+p_0\rho+q_0=0 .
$$

$\rho_1=\rho_2=\rho$ 时，第二解取 $w_2=z^\rho\ln z$。

## 2.4　Frobenius 方法

**Frobenius 方法**（Frobenius method）：从第一解出发到第二解的方法。

不妨令 $z=0$ 为 $w''+pw'+qw=0$ 的正则奇点。令算符

$$
L[w]=z^2w''+z(zp)w'+(z^2q)w,
$$

（$L[w]=(\text{LHS})\times z^2$；$zp$ 的第一项为 $p_0$，$z^2q$ 的第一项为 $q_0$）。$z=0$ 为正则奇点，因此 $L[w]$ 的系数在 $z=0$ 邻域内解析。把

$$
w(z)=\sum_{n=0}^{\infty}c_nz^{n+\rho}
$$

代入方程得

$$
w''=\sum_{n=0}^{\infty}(n+\rho)(n+\rho-1)c_nz^{n+\rho-2},\qquad w'=\sum_{n=0}^{\infty}(n+\rho)c_nz^{n+\rho-1},
$$

$$
\begin{aligned} L[w]&=\sum_{n=0}^{\infty}(n+\rho)(n+\rho-1)c_nz^{n+\rho} +\Big(\sum_{k=0}^{\infty}p_kz^k\Big)\Big(\sum_{l=0}^{\infty}(l+\rho)c_lz^{l+\rho}\Big) +\Big(\sum_{k=0}^{\infty}q_kz^k\Big)\Big(\sum_{l=0}^{\infty}c_lz^{l+\rho}\Big)\\ &=\sum_{n=0}^{\infty}(n+\rho)(n+\rho-1)c_nz^{n+\rho} +\sum_{n=0}^{\infty}z^{n+\rho}\Big(\sum_{k=0}^{n}p_k(n-k+\rho)c_{n-k}\Big) +\sum_{n=0}^{\infty}z^{n+\rho}\Big(\sum_{k=0}^{n}q_kc_{n-k}\Big) . \end{aligned}
$$

令

$$
f_0(x)=x(x-1)+p_0x+q_0\ \ \text{（}c_n\text{ 前的系数）},\qquad f_k(x)=p_k(x-k)+q_k .
$$

$$
\Rightarrow\ L[w]=z^\rho\Big\{\sum_{n=1}^{\infty}\Big[c_nf_0(\rho+n)+\sum_{k=1}^{n}c_{n-k}f_k(n+\rho)\Big]z^n+c_0f_0(\rho)\Big\} .
$$

由方程 $\Rightarrow$ $L[w]=0$。取递推关系（$z^n$，$n=1,\cdots$ 系数为 0）

$$
c_nf_0(\rho+n)+\sum_{k=1}^{n}c_{n-k}f_k(n+\rho)=0,
$$

得

>
> $$L[w]=c_0z^\rho f_0(\rho)=c_0z^\rho(\rho-\rho_1)(\rho-\rho_2) .$$
>

讨论 $\rho_1$、$\rho_2$ 各种情况：

① 当 $\rho_1-\rho_2\neq$ 整数，把 $\rho_1$、$\rho_2$ 代入上式可得两线性无关的解。

② $\rho_1=\rho_2$ 时，上式变为 $L[w]=c_0z^\rho(\rho-\rho_1)^2$，代入 $\rho=\rho_1$ 得一个解 $w_1(z)$。为了得到第二个解，上式两端对 $\rho$ 求微商

$$
L\Big[\frac{\partial w}{\partial\rho}\Big]=c_0\ln z\cdot z^\rho(\rho-\rho_1)^2+2c_0z^\rho(\rho-\rho_1) .
$$

把 $\rho=\rho_1$ 代入上式得到另一个线性无关解（因为 $\rho=\rho_1$ 时有 $L\big[(\frac{\partial w}{\partial\rho})_{\rho=\rho_1}\big]=0$，故 $(\frac{\partial w}{\partial\rho})_{\rho=\rho_1}$ 满足方程）

$$
w_2(z)=\Big(\frac{\partial w}{\partial\rho}\Big)_{\rho=\rho_1}=w_1(z)\ln z+z^{\rho_1}\sum_{n=1}^{\infty}\Big(\frac{\partial c_n}{\partial\rho}\Big)_{\rho=\rho_1}z^n .
$$

（$(\partial c_n/\partial\rho)_{\rho=\rho_1}$ 即正则解形式中的 $g\,d_n$）

③ $\rho_1-\rho_2=$ 正整数。由于 $\rho=\rho_2$ 时 **$c_m$ 可能发散**，不直接用上述方法。令 $c_0=c_0'(\rho-\rho_2)$，代入 $\rho=\rho_2$ 时，系数 $c_1=c_2=\cdots=c_{m-1}=0$。此时 $c_m$ 不再发散，级数依赖于 $c_m$，且与 $w_1$ 线性相关。代入 $L[w]$ 得

$$
L[w]=c_0'z^\rho(\rho-\rho_1)(\rho-\rho_2)^2 .
$$

方程两边对 $\rho$ 微商

$$
L\Big[\frac{\partial w}{\partial\rho}\Big]=c_0'\ln z\,z^\rho(\rho-\rho_1)(\rho-\rho_2)^2+c_0'z^\rho(\rho-\rho_2)^2+2c_0'z^\rho(\rho-\rho_1)(\rho-\rho_2) .
$$

取 $\rho=\rho_2$，得另一个线性无关解（此时 $L\big[(\frac{\partial w}{\partial\rho})_{\rho=\rho_2}\big]=0$，满足方程）。第二个解为

$$
w_2(z)=\Big(\frac{\partial w_1(z)}{\partial\rho}\Big)_{\rho=\rho_2} =\ln z\cdot z^{\rho_2}\sum_{n=m}^{\infty}(c_n)_{\rho=\rho_2}z^n+z^{\rho_2}\sum_{n=0}^{\infty}\Big(\frac{\partial c_n}{\partial\rho}\Big)_{\rho=\rho_2}z^n,
$$

其中 $c_0=c_0'(\rho-\rho_2)$。与 $w_1$ 线性相关

> **【综上：利用 Frobenius 法求第二解】**
>
> 将 $\rho$ 视为一个参数。
>
> - $\rho_1=\rho_2$ 时，把 $\rho=\rho_1$ 视为 $w_1$ 的参数，对 $\rho$ 求微商即得第二解；
>
> - $\rho_1-\rho_2=$ 正整数时，不能简单用 $w_1$ 对 $\rho$ 求导。

如 Bessel 方程 $\nu=n>0$ 时，第二解不能由 $\dfrac{\partial J_\nu}{\partial\nu}$ 得到，需重新算系数（具体做法：令 $c_0=c_0'(\rho-\rho_2)$）。由

$$
c_k=-\frac{1}{(\rho+\nu+k)(\rho-\nu+k)}c_{k-2}
$$

以及 $\nu=n$ 得

$$
c_{2k}=-\frac{1}{2^2\big(\frac{\rho+n}2+k\big)\big(\frac{\rho-n}2+k\big)}c_{2k-2}
$$

$$
\Rightarrow\ w(z)=2^\rho\,\Gamma\Big(\frac{\rho+n}2+1\Big)\Gamma\Big(\frac{\rho-n}2+1\Big)\times\sum_{k=0}^{\infty}\frac{(-1)^k}{\Gamma(\frac{\rho+n}2+k+1)\Gamma(\frac{\rho-n}2+k+1)}\Big(\frac z2\Big)^{2k+\rho} .
$$

when $\rho=-n$，因子 $2^\rho\Gamma(\frac{\rho+n}2+1)\Gamma(\frac{\rho-n}2+1)\to2^{-n}\Gamma(1-n)$ 发散（因子存在发散项）。

对 $\rho$ 求导并取 $\rho=-n$ 得

$$
\begin{gather*}
w_2(z)=\frac{(-1)^n}{2}\Big[2J_n(z)\ln\frac z2-\sum_{k=0}^{n-1}\frac{(n-k-1)!}{k!}\Big(\frac z2\Big)^{2k-n}\\
-\sum_{k=0}^{\infty}\frac{(-1)^k}{k!\,(k+n)!}\big[\psi(n+k+1)+\psi(k+1)\big]\Big(\frac z2\Big)^{2k+n}\Big],
\end{gather*}
$$

与 $N_n(z)$ 线性相关。

本质：换系数 $c_0$ 为 $c_0'(\rho-\rho_2)$，$\rho_1-\rho_2=m=$ 正整数。递推关系得

$$
c_{2k}=\frac{(-1)^k\Gamma(\frac{\rho+n}2+1)\Gamma(\frac{\rho-n}2+1)}{2^{2k}\Gamma(\frac{\rho+n}2+k+1)\Gamma(\frac{\rho-n}2+k+1)}c_0 =\frac{(-1)^k\Gamma(\frac{\rho+n}2+1)\Gamma(\frac{\rho-n}2+1)}{2^{2k}\Gamma(\frac{\rho+n}2+k+1)\Gamma(\frac{\rho-n}2+k+1)}c_0'(\rho-\rho_2) .
$$

第二个解为

$$
\begin{aligned} w_2(z)&=\Big(\frac{\partial w_1}{\partial\rho}\Big)_{\rho=\rho_2} =\ln z\cdot z^{\rho_2}\sum_{k=m}^{\infty}(c_k)_{\rho=\rho_2}z^k+z^{\rho_2}\sum_{k=0}^{\infty}\Big(\frac{\partial c_k}{\partial\rho}\Big)_{\rho=\rho_2}z^k\\ &=\ln z\cdot\sum_{k=2n}^{\infty}(c_k)_{\rho=-n}z^{k-n}+\sum_{k=0}^{\infty}\Big(\frac{\partial c_k}{\partial\rho}\Big)_{\rho=-n}z^{k-n} \end{aligned}
$$

## Chapter 3.　预备三：二阶线性 ODE 幂级数解法（三）

## 3.1　方程非正则奇点邻域内求解的思路

> **【Def 3.1.1（非正则奇点）】**
>
> if $z=z_0$ 为方程极点类型的奇点，但不是方程的正则奇点，则称 $z=z_0$ 为方程的**非正则奇点**（irregular singular point）。

非正则奇点邻域的解，通常有无穷多个负幂项，即非正则奇点邻域解的 Laurent 展开的“本性奇点”。

不妨令 $z=0$ 为非正则奇点，令 $w(z)=e^{S(z)}$，代入 $\Rightarrow$ $S(z)$ 满足的方程。仅保留**最重要**的项，得到近似解 $S(z)=S_0(z)$。进一步令 $S(z)=S_0(z)+S_1(z)$，求出 $S_1(z)$ 近似解 $\cdots$

每次仅保留最重要项，故每个解都形如

$$
S_i(z)=a_iz^{\nu_i},\qquad \mathrm{Re}\,\nu_0<\mathrm{Re}\,\nu_1<\cdots<0 .
$$

此过程不会一直重复下去，求到某个解为 $S_n(z)=\rho\ln z$ 时，对应原方程解为 $z^\rho$，即正则项；继续则得到常数项、正幂项，不再有奇性。$\Rightarrow$ 解的形式为：

> **【主项平衡法】**
> 
> $$w(z)=A\,e^{S(z)}z^\rho\sum_{k=0}^{\infty}c_kz^k,\qquad c_0=1,$$
>
> 其中 $S(z)=S_0(z)+S_1(z)+\cdots+S_{n-1}(z)$；$A\,e^{S(z)}z^\rho$ $\Rightarrow$ 方程解的**主项**。
>

**例 7**　 $z=\infty$ 为 Bessel 方程的非正则奇点，求其邻域解。

令 $w(z)=e^{S(z)}$，

$$
\frac{dw}{dz}=S'(z)e^{S(z)},\qquad \frac{d^2w}{dz^2}=\big(S''(z)+S'(z)^2\big)e^{S(z)}
$$

$$
\Rightarrow\ (S''e^S+S'^2e^S)+\frac1zS'e^S+\Big(1-\frac{\nu^2}{z^2}\Big)e^S=0 .
$$

化简 $\Rightarrow$

$$
S''+\Big(S'+\frac1z\Big)S'+1-\frac{\nu^2}{z^2}=0 .
$$

在 $z=\infty$ 邻域，有$\dfrac{\nu^2}{z^2}=o(1)$，考虑到 $S''=o(S'^2)$，$\frac1z=o(S')$。略去高阶小量

$$
S_0'^2+1=0,
$$

即 $S_0'=\pm i$，得 $S_0=\pm iz$。

再令 $S(z)=\pm iz+S_1(z)$，$S_1(z)=o(z)$，代入 $\Rightarrow$

$$
\begin{aligned} &S_1''(z)+\Big(\pm i+S_1'(z)+\frac1z\Big)\big(\pm i+S_1'(z)\big)+1-\frac{\nu^2}{z^2}=0\\ \Rightarrow\ &S_1''+2(\pm i)S_1'(z)+S_1'^2(z)-\frac{\nu^2}{z^2}+\Big(\pm\frac iz\Big)+\frac1zS_1'(z)=0 . \end{aligned}
$$

近似：$S_1''(z)=o(S_1')$，$S_1'=o(i)$

$$
\Rightarrow\ S_1'(z)=-\frac1{2z},\qquad\text{即}\quad S_1(z)=-\frac12\ln z .
$$

则 Bessel 方程在无穷远 $\infty$ 处解为

$$
w(z)=A\exp\Big(\pm iz-\frac12\ln z\Big)\sum_{k=0}^{\infty}\frac{c_k}{z^k}=A\frac{\exp(\pm iz)}{\sqrt z}\sum_{k=0}^{\infty}\frac{c_k}{z^k} .
$$

**例 8** 一维谐振子定态 Schrödinger 方程

$$
\varphi''(x)+(\lambda-x^2)\varphi(x)=0 .
$$

零点为方程常点，可求级数解，且收敛范围为全平面，但这种解法不好：when $x\to\pm\infty$，解发散，而 Q.M. 要求求得的解模方可积 $\Rightarrow$ 考查 $\pm\infty$ 处解的行为 $\Rightarrow$ 考查 $\pm\infty$ 处的解。

令 $\varphi(x)=e^{S(x)}$，得

$$
S''+S'^2+\lambda-x^2=0 .
$$

$x\to\infty$ 时，取 $S''=o(S')$，同时 $\lambda=o(x^2)$

$$
\Rightarrow\ S'^2-x^2=0\ \Rightarrow\ S'=\pm x\ \Rightarrow\ S=\pm\frac12x^2,
$$

得 $S_0(x)=\pm\frac12x^2$。令 $S(x)=S_0(x)+S_1(x)$，代入

$$
\begin{aligned} &\pm1+S_1''+(\pm x+S_1')^2+\lambda-x^2=0\\ \Rightarrow\ &\pm1+S_1''\pm2xS_1'+S_1'^2+\lambda=0 . \end{aligned}
$$

$x\to\infty$：$S_1(x)=o(x^2)$，$S_1'(x)=o(x)$，$S_1''(x)=o(1)$，$S_1'(x)^2=o(xS_1'(x))$

$$
\Rightarrow\ \pm1+\lambda\pm2xS_1'=0 .
$$

由于 $\varphi(x)$ 需模方可积

$$
\Rightarrow\ -1+\lambda=2xS_1'\ \Rightarrow\ S_1'=\frac{\frac{\lambda-1}2}{x}\ \Rightarrow\ S_1=\frac{\lambda-1}2\ln x .
$$

故解为

$$
\varphi(x)=A\exp\Big(-\frac{x^2}2\Big)x^{\frac{\lambda-1}2}\sum_{k=0}^{\infty}\frac{c_k}{x^k} .
$$

令 $\varphi(x)=\exp(-x^2/2)u(x)$，则 $u(x)$ 满足的方程为 Hermite 方程

> **【Def 3.1.2（Hermite Equation）】**
> 
> $$u''-2xu'+(\lambda-1)u=0 .$$
>

易得系数递推关系

$$
c_{k+2}=\frac{2k-\lambda+1}{(k+2)(k+1)}c_k .
$$

when $\lambda-1=2n$，$n=0,1,2,\cdots$ 时，$u(x)$ 有多项式解，称为 **Hermite 多项式**（Hermite polynomial）。

**对于方程的非正则奇点，主项平衡法求得级数不一定收敛，往往仅为渐近级数。**

## 3.2　常微分方程的积分解法

二阶线性齐次 ODE 可写成

$$
p_0(z)\frac{d^2u}{dz^2}+p_1(z)\frac{du}{dz}+p_2(z)u=0\qquad\text{或}\qquad L[u]=0,
$$

$L$ 为微分算符 $L=p_0(z)\dfrac{d^2}{dz^2}+p_1(z)\dfrac{d}{dz}+p_2(z)$。

<strong>Basic Principle：引入积分变换。</strong>若解为该形式（类似 Fourier 变换）

$$
u(z)=\int_CK(z,t)\,v(t)\,dt\qquad\text{（$K$：标准波；$v$：波数分布）},
$$

把求解微分方程变为 $v(t)$ 的求解，其中 $K(z,t)$ 为积分变换的核，它和积分路径 $C$ 根据具体微分方程（各型微分方程）选取。

因为

$$
L[u]=\int_CL_z[K(z,t)]\,v(t)\,dt\qquad\text{（$L_z$：以 $z$ 为自变量作用的算符）},
$$

若能找到适合的积分变换的核和另外一个对应对 $t$ 的线性微分算子 $M_t$，满足

$$
L_z[K(z,t)]=M_t[K(z,t)]\qquad\text{（左边对 $z$ 作用，右边对 $t$ 作用）},
$$

利用分部积分法，得

$$
L[u]=\int_CK(z,t)\,\overline{M}_t[v(t)]\,dt+\big\{Q[K,v]\big\}_C,
$$

（$\{\ \}_C$ 类似 Newton–Leibniz 符号 $f(x)\big|_a^b$）

- $\overline{M}_t$ 为 $M_t$ 的**伴随算子**（adjoint operator）；

- $Q$ 是作用在 $K$ 和 $v$ 上的**双线性伴式**（bilinear concomitant）；

- $\{\ \}_C$ 表示沿着路径 $C$ 的变化。

> **【积分解法】**
>
> 若能找到合适的 $v(t)$ 以及积分路径 $C$，s.t.
> 
> $$\overline{M}_t[v(t)]=0\quad\text{并且}\quad\big\{Q[K,v]\big\}_C=0,$$
>
> 则 $u(z)=\displaystyle\int_CK(z,t)\,v(t)\,dt$ 即为微分方程积分形式的解。
>

常见积分变换：

- Laplace 变换，$K(z,t)=e^{zt}$；

- Euler 变换，$K(z,t)=(z-t)^\mu$；

- Mellin 变换，$K(z,t)=z^t$。

**Laplace 型方程**（Laplace-type equation）标准形式：

$$
(a_0z+b_0)u''+(a_1z+b_1)u'+(a_2z+b_2)u=0 .
$$

对于 Laplace 型方程，Laplace 变换很方便。

$$
\begin{aligned} L[u]&=\int_Cv(t)\,L_z[e^{zt}]\,dt =\int_Cv(t)\big\{(a_0z+b_0)t^2+(a_1z+b_1)t+(a_2z+b_2)\big\}e^{zt}\,dt\\ &=\int_Cv(t)\,M_t[e^{zt}]\,dt, \end{aligned}
$$

其中

$$
M_t=(a_0t^2+a_1t+a_2)\frac{\partial}{\partial t}+(b_0t^2+b_1t+b_2) .
$$

这样的 $M_t$ 算符满足条件 $L_z[K(z,t)]=M_t[K(z,t)]$：

$$
\begin{aligned} \text{LHS}&=(a_0z+b_0)t^2e^{zt}+(a_1z+b_1)te^{zt}+(a_2z+b_2)e^{zt},\\ \text{RHS}&=(a_0t^2+a_1t+a_2)ze^{zt}+(b_0t^2+b_1t+b_2)e^{zt}=\text{LHS}.\qquad\text{Q.E.D.} \end{aligned}
$$

利用分部积分，可得

$$
\int_Cv(t)\,M_t[e^{zt}]\,dt=\Big\{v(t)\cdot\int M_t[e^{zt}]\,dt\Big\}_C-\int_C\Big(\int M_t[e^{zt}]\,dt\Big)v'(t)\,dt
$$

「分部积分尚有疑问」!!!

$$
\begin{aligned} L[u]=\ &\int_C\underbrace{e^{zt}}_{K(z,t)}\underbrace{\Big\{-\frac{d}{dt}\big[(a_0t^2+a_1t+a_2)v(t)\big]+(b_0t^2+b_1t+b_2)v(t)\Big\}}_{\overline{M}_t[v(t)]}dt\\ &+\Big\{\underbrace{(a_0t^2+a_1t+a_2)v(t)e^{zt}}_{Q[K,v]}\Big\}_C . \end{aligned}
$$

即要求

$$
-\frac{d}{dt}\big[(a_0t^2+a_1t+a_2)v(t)\big]+(b_0t^2+b_1t+b_2)v(t)=0,
$$

以及选择恰当的积分路径 $C$ s.t.

$$
\big\{Q(z,t)\big\}_C=\big\{(a_0t^2+a_1t+a_2)v(t)e^{zt}\big\}_C=0 .
$$

系数 $a_0$、$a_1$、$a_2$ 不会同时为零，因此原则上可求出 $v(t)$：

$$
\frac{d}{dt}\ln v=\frac{b_0t^2+(b_1-2a_0)t+b_2-a_1}{a_0t^2+a_1t+a_2}=\mu+\frac{\lambda_1}{t-\alpha_1}+\frac{\lambda_2}{t-\alpha_2},
$$

即

$$
v(t)=e^{\mu t}(t-\alpha_1)^{\lambda_1}(t-\alpha_2)^{\lambda_2} .
$$

另外，

$$
Q(z,t)=a_0e^{(\mu+z)t}(t-\alpha_1)^{\lambda_1+1}(t-\alpha_2)^{\lambda_2+1} .
$$

积分路径根据实际情况选择：

1.  若 $\mathrm{Re}\,\lambda_1,\mathrm{Re}\,\lambda_2>-1$，则可取 $t=\alpha_1$ 到 $t=\alpha_2$ 的任意分段光滑曲线，如直线段。

2.  若 $\lambda_1$、$\lambda_2$ 均不为整数，可选择分别绕两点顺、逆时针各绕一周的封闭围道，即所谓**双周围道**（double-loop contour）。但当 $\lambda_1$、$\lambda_2$ 有整数时，该围道积分为 0，给不出非零解。

3.  若 $\mathrm{Re}\,(\mu+z)>0$ 且某 $\lambda$ 不为整数，可从 $-\infty$ 出发绕对应 $\alpha$ 一周再回到 $-\infty$。

**例 9** Bessel 方程的积分表示　 Bessel 方程并非 Laplace 型方程

$$
y''+\frac1zy'+\Big(1-\frac{\nu^2}{z^2}\Big)y=0,
$$

但可通过变换 $y=z^\nu u(z)$ 化为 Laplace 型方程：

$$
\begin{aligned} \Rightarrow\ &y'=\nu z^{\nu-1}u+z^\nu u',\qquad y''=z^\nu u''+2\nu z^{\nu-1}u'+\nu(\nu-1)z^{\nu-2}u\\ \Rightarrow\ &z^\nu u''+2\nu z^{\nu-1}u'+\nu(\nu-1)z^{\nu-2}u+\nu z^{\nu-2}u+z^{\nu-1}u'+z^\nu u-\nu^2z^{\nu-2}u\\ \Rightarrow\ &z^\nu u''+(2\nu+1)z^{\nu-1}u'+z^\nu u=0\\ \Rightarrow\ &zu''+(2\nu+1)u'+zu=0, \end{aligned}
$$

变为 Laplace 型方程。

用前述方法

$$
\begin{aligned} \frac{d}{dt}\ln v=\frac{v'}{v}&=\mu+\frac{\lambda_1}{t-\alpha_1}+\frac{\lambda_2}{t-\alpha_2} =\frac{b_0t^2+(b_1-2a_0)t+b_2-a_1}{a_0t^2+a_1t+a_2}\\ &=\frac{0t^2+[(2\nu+1)-2]t+0}{t^2+0t+1}=\frac{(2\nu-1)t}{t^2+1}, \end{aligned}
$$

即

$$
v(t)=A(1+t^2)^{\nu-\frac12},\qquad\text{解为 }u(z)=\displaystyle\int_Ce^{zt}v(t)\,dt\text{} .
$$

当 $\mathrm{Re}\,\nu>\frac12$ 时，把 $t$ 换为 $it$，积分路径可以变为 $t$ 从 $-1$ 到 $1$ 的直线（即 $t$ 从 $-i$ 到 $i$）。因为 $-i$、$i$ 为 $\alpha_1$、$\alpha_2$，从 $\alpha_1$ 到 $\alpha_2$，$v(t)$ 由 0 变为 0，$Q(K,v)$ 双线性，故 $\{Q\}_C=0$。若规定 $\arg(1-t^2)$ ，则

$$
y(z)=Az^\nu\int_{-1}^{1}e^{izt}(1-t^2)^{\nu-\frac12}\,dt .
$$

把解按 $z$ 做幂级数展开，并与 $J_\nu(z)$ 比较，可得 $A$。或：

$$
J_\nu(z)=\frac{(z/2)^\nu}{\sqrt\pi\,\Gamma(\nu+\frac12)}\int_{-1}^{1}e^{izt}(1-t^2)^{\nu-\frac12}\,dt .
$$

令 $t=\cos\theta$，得 **Poisson 积分表达式**（Poisson integral representation）

> **【Poisson 积分】**
> 
> $$J_\nu(z)=\frac{(z/2)^\nu}{\sqrt\pi\,\Gamma(\nu+\frac12)}\int_0^{\pi}e^{iz\cos\theta}\sin^{2\nu}\theta\,d\theta .$$
>

## Review

> **【Thm（奇点邻域的解）】**
> 
> $$\frac{d^2w}{dz^2}+p(z)\frac{dw}{dz}+q(z)w=0 .$$
>
> if $z=z_0$ 为正则奇点，则在 $p$、$q$ 均解析的环域 $0<|z-z_0|< R$ 内，方程线性无关解为
> 
> $$w_1(z)=(z-z_0)^{\rho_1}\sum_{k=-\infty}^{+\infty}c_k(z-z_0)^k,$$
> 
> $$w_2(z)=g\,w_1(z)\ln(z-z_0)+(z-z_0)^{\rho_2}\sum_{k=-\infty}^{+\infty}d_k(z-z_0)^k .$$
>

正则解：系数部分无负无穷项 $\iff$ 对应 $z_0$ 为方程正则奇点（$(z-z_0)p(z)$ 与 $(z-z_0)^2q(z)$ 在 $z_0$ 处解析）

$$
\Rightarrow\ \text{正则解为}\quad \begin{cases} w_1(z)=(z-z_0)^{\rho_1}\displaystyle\sum_{k={0}}^{\infty}c_k(z-z_0)^k,\\[2mm] w_2(z)=g\,w_1(z)\ln(z-z_0)+(z-z_0)^{\rho_2}\displaystyle\sum_{k={0}}^{\infty}d_k(z-z_0)^k, \end{cases}
$$

$\rho_1$、$\rho_2$：指标。

一般步骤：① $w_1$、$w_2$ 代入 $\Rightarrow$ ② 指标方程、递推方程 $\Rightarrow$ ③ 系数普遍表达式。

$w_1$ 代入 $\longrightarrow$ $f(\rho)=0$ $\longrightarrow$

- $\rho_1\neq\rho_2$ $\to$ 两个无关解（无对数部分）；

- $\rho_1=\rho_2$ $\to$ 代入 $w_2$ 形式。

$$
\begin{cases} w_1''+pw_1'+qw_1=0\\ w_2''+pw_2'+qw_2=0 \end{cases} \ \Rightarrow\ w_1w_2''-w_2w_1''+p(w_1w_2'-w_2w_1')=0 .
$$

由于 $(w_1w_2'-w_1'w_2)'=w_1w_2''-w_1''w_2$，故

$$
\Delta\overset{\text{def}}{=}\begin{vmatrix}w_1&w_2\\ w_1'&w_2'\end{vmatrix},\qquad \Delta(z)=\Delta(z_0)\,e^{-\int_{z_0}^{z}p(z)\,dz} .
$$

$\Delta$ 即 Wronski 行列式：

1.  线性相关 $\iff$ $\Delta\equiv0$；

2.  $\Delta(z_0)=0$ $\iff$ $\Delta(z)=0$，$\forall\,z,z_0\in$ 同一解析域。

then

$$
w_1w_2'-w_1'w_2=A\,e^{-\int_{z_0}^{z}p(z)\,dz} .
$$

又由

$$
\Big(\frac{w_2}{w_1}\Big)'=\frac1{w_1^2}(w_1w_2'-w_1'w_2)=\frac{A}{w_1^2}e^{-\int_{z_0}^{z}p(z)\,dz},
$$

故

$$
w_2=w_1\int\frac{A}{w_1^2}e^{-\int p(z)\,dz}\,dz\qquad\text{（一般不实用，不如直接代入）} .
$$

**例 10** Legendre　 $(1-x^2)y''-2xy'+l(l+1)y=0$，$x=1$ 邻域解。

$$
\big[-2(x-1)-(x-1)^2\big]y''+\big[-2-2(x-1)\big]y'+l(l+1)y=0,
$$

$x=1$ $\to$ 正则奇点。$y(x)=(x-1)^\rho\sum_{n=0}^{\infty}c_n(x-1)^n$ 代入

$$
\begin{aligned} &\sum_{n=0}^{\infty}\big[-(\rho+n)(\rho+n-1)c_n-2(\rho+n)c_n+l(l+1)c_n\big](x-1)^{\rho+n}\\ &+\sum_{n=0}^{\infty}\big[-2(\rho+n)(\rho+n-1)c_n-2(\rho+n)c_n\big](x-1)^{\rho+n-1}=0 . \end{aligned}
$$

第二个求和 $n=0$ 项为 0 $\Rightarrow$ $\rho(\rho-1)+\rho=\rho^2=0$，$\rho_1=\rho_2=0$；递推

$$
c_n=-\frac{n(n-1)-l(l+1)}{2n^2}c_{n-1} .
$$

$$
\begin{aligned} c_n&=\frac{(l+n)(l+1-n)}{2n^2}c_{n-1} =\frac{(l+n)(l+1-n)}{2n^2}\frac{(l+n-1)(l+2-n)}{2(n-1)^2}\cdots\frac{(l+1)l}{2\cdot1^2}c_0\\ &=\frac{1}{(n!)^2}\frac{\Gamma(l+n+1)}{\Gamma(l-n+1)}\Big(\frac12\Big)^nc_0 . \end{aligned}
$$

Legendre 方程第一解

$$
P_l(x)=\sum_{n=0}^{\infty}\frac1{(n!)^2}\frac{\Gamma(l+n+1)}{\Gamma(l-n+1)}\Big(\frac{x-1}2\Big)^n .
$$

第二解

$$
y_2=g\,P_l\ln(x-1)+\sum_{n=0}^{\infty}d_n(x-1)^n,
$$

代入求得 $g$、$\{d_n\}$ 即可。

若指标 $\mathrm{Re}\,\rho_1\ge\mathrm{Re}\,\rho_2$：

$\rho_1-\rho_2\neq$ 非负整数；$w_2$ 一定不含 $\ln$。

$\rho_1-\rho_2=0$；$w_2$ 一定含 $\ln$。

$\rho_1-\rho_2=$ 正整数；$w_2$ 可能含有 $\ln$。

正则奇点，不妨取为 0，

$$
p(z)=\sum_{l=0}^{\infty}p_lz^{l-1},\qquad q(z)=\sum_{l=0}^{\infty}q_lz^{l-2} .
$$

解为 $w(z)=z^\rho\sum_{k=0}^{\infty}c_kz^k$，

$$
\begin{aligned} \Rightarrow\ &\sum_{k=0}^{\infty}c_k(k+\rho)(k+\rho-1)z^{k+\rho-2}+\sum_{k=0}^{\infty}c_k(k+\rho)z^{k+\rho-1}\sum_{l=0}^{\infty}p_lz^{l-1}+\sum_{k=0}^{\infty}c_kz^{k+\rho}\sum_{l=0}^{\infty}q_lz^{l-2}=0\\ \Rightarrow\ &\sum_{k=0}^{\infty}c_k(k+\rho)(k+\rho-1)z^k+\sum_{k=0}^{\infty}\sum_{l=0}^{k}\big(p_l(k+\rho-l)+q_l\big)c_{k-l}z^k=0 . \end{aligned}
$$

最低次幂 $\Rightarrow$ 指标方程（因为 $c_0\neq0$）

$$
\Rightarrow\ \rho(\rho-1)+p_0\rho+q_0=0 .
$$

令解为 $\rho_1$、$\rho_2$，$\mathrm{Re}\,\rho_1\ge\mathrm{Re}\,\rho_2$，而

$$
p_0=\lim_{z\to0}zp(z),\qquad q_0=\lim_{z\to0}z^2q(z) .
$$

递推关系则为

$$
c_n=-\frac{\sum_{l=1}^{n}\big(p_l(n+\rho-l)+q_l\big)c_{n-l}}{(n+\rho)(n+\rho-1)+p_0(n+\rho)+q_0} .
$$

$\rho=\rho_1$ 代入得 $w_1(z)$，$\rho=\rho_2$ 代入有 $w_2(z)$。我们的特解为幂函数 $\Downarrow$

1.  $\rho_1=\rho_2$，则相关，$w_2$ 一定还有对数项；

2.  $\rho_1-\rho_2\neq$ integer，一定无关；

3.  $\rho_1-\rho_2=$ 正整数 $m$，若 $w_2$ 无 $\ln$ 项，第二组系数的第 $m$ 项

$$
c_m^{(2)}=-\frac{\sum_{l=1}^{m}\big(p_l(m+\rho_2-l)+q_l\big)c_{m-l}^{(2)}}{(m+\rho_2)(m+\rho_2-1)+p_0(m+\rho_2)+q_0},\qquad m+\rho_2=\rho_1 .
$$

分母为 0 $\longrightarrow$

1.  $\sum_{l=1}^{m}\big(p_l(\rho_1-l)+q_l\big)c_{m-l}^{(2)}\neq0$：无解（无纯幂级数解），一定含 $\ln$；

2.  $\sum_{l=1}^{m}\big(p_l(\rho_1-l)+q_l\big)c_{m-l}^{(2)}=0$：有解，$c_m^{(2)}$ 任意；令 $c_0^{(2)}=0$，then $w_2$ 为仅与 $c_m^{(2)}$ 有关的幂级数。

**例 11** Bessel

$$
w''+\frac1zw'+\Big(1-\frac{\nu^2}{z^2}\Big)w=0\qquad(\mathrm{Re}\,\nu\ge0),
$$

$$
w(z)=z^\rho\sum_{k=0}^{\infty}c_kz^k,\qquad c_0\neq0,
$$

$w_1$ 形式代入（$c_0\neq0$ 为使 $\rho$ 唯一）。代入

$$
\begin{aligned} &\sum\big[c_k(k+\rho)(k+\rho-1)+(k+\rho)c_k-\nu^2c_k\big]z^{k+\rho-2}+\sum c_kz^{k+\rho}=0\\ \Rightarrow\ &\sum_{k=0}^{\infty}c_k\big[(k+\rho)^2-\nu^2\big]z^k+\sum_{k=0}^{\infty}c_kz^{k+2}=0 . \end{aligned}
$$

指标方程 $\rho^2-\nu^2=0$，令 $\rho_1=\nu$，$\rho_2=-\nu$。还有

$$
c_1\big[(\rho+1)^2-\nu^2\big]=0\ \Rightarrow\ c_1(2\rho+1)=0,
$$

可令 $c_1=0$（无论 $\rho$ 是否为 $-\frac12$）。递推 $\Rightarrow$ $c_n=-\dfrac{c_{n-2}}{n(n+2\rho)}$

$$
\begin{aligned} \Rightarrow\ c_{2n}&=-\frac1{2^2}\frac{1}{n(n+\rho)}c_{2(n-1)} =(-1)^2\Big(\frac1{2^2}\Big)^2\frac{1}{n(n-1)(n+\rho-1)(n+\rho)}c_{2(n-2)}\\ &=\cdots=(-1)^n\frac1{2^{2n}}\frac{1}{(n\cdots1)\big[(\rho+1)\cdots(n+\rho)\big]}c_0 =\frac{(-1)^n}{n!}\frac{1}{(\rho+1)_n}\frac{c_0}{2^{2n}} . \end{aligned}
$$

奇数项均为 0（$c_1=0$）。$\rho_1=\nu$ 代入

$$
w_1(z)=c_0z^\nu\sum_{k=0}^{\infty}\frac{(-1)^k}{k!\,(\nu+1)_k}\Big(\frac z2\Big)^{2k},
$$

令 $c_0=\dfrac{1}{2^\nu\Gamma(\nu+1)}$，有解

$$
J_\nu(z)=\sum_{k=0}^{\infty}\frac{(-1)^k}{k!\,\Gamma(k+\nu+1)}\Big(\frac z2\Big)^{2k+\nu} .
$$

$\nu\neq$（正）整数，$c_0\triangleq2^\nu/\Gamma(-\nu+1)$，有

$$
J_{-\nu}(z)=\sum_{k=0}^{\infty}\frac{(-1)^k}{k!\,\Gamma(k-\nu+1)}\Big(\frac z2\Big)^{2k-\nu} .
$$

if $\rho=-\frac12$，令 $c_1\neq0$，

$$
c_{2n+1}=\frac{(-1)^n}{(3/2)_n(1)_n}\frac1{2^{2n}}c_1,
$$

有 $z^{-1/2}\sum c_{2n+1}z^{2n+1}$ （$w_2$ 中奇数项部分）

$$
=c_1\sum_{n=0}^{\infty}\frac{(-1)^n}{n!\,\Gamma(n+3/2)}\Big(\frac z2\Big)^{2n+\frac12}\sqrt{\frac\pi2}=c_1\sqrt{\pi/2}\,J_{1/2}(z),
$$

$w_2$ 不过再叠加上 $w_1$ 而已。

$\nu=0$ 时，第一解

$$
J_0(x)=\sum_{k=0}^{\infty}\frac{(-1)^k}{(k!)^2}\Big(\frac x2\Big)^{2k},
$$

第二解必有对数项

$$
y_2(x)=g\,J_0(x)\ln x+\sum_{k=0}^{\infty}d_kx^k .
$$

$\nu=1,2,3,\cdots$ 时，

$$
\begin{aligned} J_{-n}(x)&=\sum_{k=0}^{\infty}\frac{(-1)^k}{k!\,\Gamma(k-n+1)}\Big(\frac x2\Big)^{2k-n} =\sum_{l=0}^{\infty}\frac{(-1)^{n+l}}{(n+l)!\,\Gamma(l+1)}\Big(\frac x2\Big)^{2(n+l)-n}\\ &=(-1)^n\sum_{l=0}^{\infty}\frac{(-1)^l}{l!\,\Gamma(n+l+1)}\Big(\frac x2\Big)^{2l+n}=(-1)^nJ_n(x) . \end{aligned}
$$

$$
\Delta[J_\nu,J_{-\nu}]=A\exp\Big(-\int^{z}\frac{d\zeta}{\zeta}\Big)=\frac Az,\qquad \Delta=J_\nu J_{-\nu}'-J_{-\nu}J_\nu' ,
$$

找出 $\Delta$ 的 $z^{-1}$ 项即有 $A$。

$$
J_\nu(z)=\sum_{k=0}^{\infty}\frac{(-1)^k}{k!\,\Gamma(k+\nu+1)}\Big(\frac z2\Big)^{2k+\nu},\qquad J_{-\nu}(z)=\sum_{k=0}^{\infty}\frac{(-1)^k}{k!\,\Gamma(k-\nu+1)}\Big(\frac z2\Big)^{2k-\nu},
$$

$$
\begin{aligned} A&=\frac1{\Gamma(\nu+1)}\cdot\frac1{\Gamma(1-\nu)}\cdot(-\nu)-\frac1{\Gamma(1-\nu)}\frac1{\Gamma(1+\nu)}\cdot(\nu)\\ &=-\frac{2\nu}{\Gamma(1+\nu)\Gamma(1-\nu)}=-\frac{2}{\Gamma(\nu)\Gamma(1-\nu)}=-\frac2\pi\sin\pi\nu, \end{aligned}
$$

故

$$
\Delta[J_\nu,J_{-\nu}]=-\frac{2\sin\pi\nu}{\pi z} .
$$

$\nu=0,1,2,\cdots$，$\Delta=0$。令

$$
w_2(z)=\frac{c\,J_\nu-J_{-\nu}}{\sin\pi\nu}\qquad\text{（$c\,J_\nu$ 一项与 $J_\nu$ 相关）},
$$

then $\Delta[J_\nu,w_2]=\dfrac{2}{\pi z}$。为保证 $w_2(z)$ 有意义，由于 $J_{-n}=(-1)^nJ_n$，故令 $c=\cos\pi\nu$，有

$$
N_\nu(z)=\frac{\cos\pi\nu\,J_\nu(z)-J_{-\nu}(z)}{\sin\pi\nu} .
$$

$\nu=0,1,2,\cdots$ 时，

$$
\begin{aligned} N_n(z)&=\lim_{\nu\to n}\frac{\cos\nu\pi\,J_\nu(z)-J_{-\nu}(z)}{\sin\nu\pi} =\frac1\pi\Big(\frac{\partial J_\nu(z)}{\partial\nu}-(-1)^n\frac{\partial J_{-\nu}(z)}{\partial\nu}\Big)_{\nu=n}\\ &=\frac2\pi J_n\ln\frac z2-\frac1\pi\sum_{k=0}^{n-1}\frac{(n-k-1)!}{k!}\Big(\frac z2\Big)^{2k-n}\\ &\qquad-\frac1\pi\sum_{k=0}^{\infty}\frac{(-1)^k}{k!\,(n+k)!}\big[\psi(n+k+1)+\psi(k+1)\big]\Big(\frac z2\Big)^{2k+n}, \end{aligned}
$$

$$
\psi(\zeta)=\frac{\Gamma'(\zeta)}{\Gamma(\zeta)} .
$$

**正则解根源**

$$
p(z)=\frac{p_0}{z}+\cdots,\qquad q(z)=\frac{q_0}{z^2}+\cdots,
$$

$z\to0$ 时，$p$、$q$ 仅第一项显著

$$
\to\ \frac{d^2w}{dz^2}+\frac{p_0}{z}\frac{dw}{dz}+\frac{q_0}{z^2}w=0\qquad\text{或}\qquad z^2\frac{d^2w}{dz^2}+p_0z\frac{dw}{dz}+q_0w=0,
$$

Euler 方程，解为 $w=z^\rho$，$\rho$ 满足 $\rho(\rho-1)+p_0\rho+q_0=0$。$\rho_1=\rho_2=\rho$ 时，第二解 $w_2=z^\rho\ln z$。

**2.4　Frobenius 方法**

不妨令 $z=0$ 为 $w''+pw'+qw=0$ 正则奇点，算符

$$
L=z^2\frac{d^2}{dz^2}+z(zp)\frac{d}{dz}+(z^2q),
$$

有 $L[w]$ 在 $z=0$ 邻域解析。把 $w(z)=\sum_{n=0}^{\infty}c_nz^{n+\rho}$ 代入

$$
L[w]=z^\rho\Big\{\sum_{n=1}^{\infty}\Big[c_nf_0(\rho+n)+\sum_{k=1}^{n}c_{n-k}f_k(\rho+n)\Big]z^n+c_0f_0(\rho)\Big\},
$$

$$
f_0(x)=x(x-1)+p_0x+q_0,\quad f_k(x)=p_k(x-k)+q_k .
$$

由递推关系（因为 $L[w]=0$）

$$
c_nf_0(\rho+n)+\sum_{k=1}^{n}c_{n-k}f_k(\rho+n)=0,\qquad n=1,2,\cdots
$$

$$
\Rightarrow\ L[w]=c_0f_0(\rho)z^\rho=c_0z^\rho(\rho-\rho_1)(\rho-\rho_2) .
$$

- $\rho_1-\rho_2\neq$ 整数时，把 $\rho=\rho_1$、$\rho=\rho_2$ 代入 $w=z^\rho\sum c_kz^k$，上式有线性无关解。

- $\rho_1=\rho_2$ 时，$L[w]=c_0z^\rho(\rho-\rho_1)^2$，$\rho=\rho_1$ 代入有 $w_1(z)$。为得 $w_2$，两端对 $\rho$ 取偏导

$$
\frac{\partial}{\partial\rho}\big(L[w]\big)=L\Big[\frac{\partial w}{\partial\rho}\Big]=c_0\ln z\cdot z^\rho(\rho-\rho_1)^2+2c_0z^\rho(\rho-\rho_1)
$$

（$\frac{\partial}{\partial\rho}$ 对 $\rho$，$L$ 对 $z$，故可交换）。故 $\frac{\partial w}{\partial\rho}$ 有 $L\big[(\frac{\partial w}{\partial\rho})_{\rho=\rho_1}\big]=0$，then

$$
w_2(z)=\Big(\frac{\partial w}{\partial\rho}\Big)_{\rho=\rho_1}=w_1(z)\ln z+z^{\rho_1}\sum_{n=1}^{\infty}\Big(\frac{\partial c_n}{\partial\rho}\Big)_{\rho=\rho_1}z^n .
$$

- $\rho_1-\rho_2=$ 正整数 $m$，$\rho=\rho_2$ 时 $c_m$ 可能发散。取$c_0=c_0'(\rho-\rho_2)$，$\rho=\rho_2$ 时，then $c_0=c_1=\cdots=c_{m-1}=0$，$c_m$ 不再发散，then 级数依赖于 $c_m$ 且与 $w_1$ 线性相关，

$$
L[w]=c_0'z^\rho(\rho-\rho_1)(\rho-\rho_2)^2 .
$$

$$
L\Big[\frac{\partial w}{\partial\rho}\Big]=c_0'\ln z\cdot z^\rho(\rho-\rho_1)(\rho-\rho_2)^2+c_0'z^\rho(\rho-\rho_2)^2+2c_0'z^\rho(\rho-\rho_1)(\rho-\rho_2) .
$$

取 $\rho=\rho_2$，得另一线性无关解为

$$
w_2(z)=\Big(\frac{\partial w}{\partial\rho}\Big)_{\rho=\rho_2}=\ln z\cdot z^{\rho_2}\sum_{n=m}^{\infty}(c_n)_{\rho=\rho_2}z^n+z^{\rho_2}\sum_{n=0}^{\infty}\Big(\frac{\partial c_n}{\partial\rho}\Big)_{\rho=\rho_2}z^n,
$$

其中 $c_0=c_0'(\rho-\rho_2)$。

> **【Summary（Frobenius 方法）】**
>
> 1.  $\rho_1-\rho_2\neq$ 整数：$w_1$、$w_2$ 均幂级数；
>
> 2.  $\rho_1=\rho_2$：$w_2=\big(\frac{\partial w}{\partial\rho}\big)_{\rho=\rho_1}$；
>
> 3.  $\rho_1-\rho_2=$ 正整数 $m$：$w_2=\big(\frac{\partial w}{\partial\rho}\big)_{\rho=\rho_2}$，$c_0=c_0'(\rho-\rho_2)$。

**3.1　非正则奇点邻域的解**

通常有无穷多负幂项，不妨令 $z=0$ 非正则奇点。主项平衡法：令 $w(z)=e^{S(z)}$，保留方程中重要项 $\Rightarrow$ 近似解 $S(z)=S_0(z)$。再令 $S(z)=S_0(z)+S_1(z)+\cdots$，直至 $S_n(z)=\rho\ln z$（达到幂级数），$e^{S_n(z)}=z^\rho$，方程正则项。解形式

$$
w(z)=A\,e^{S(z)}z^\rho\sum_{k=0}^{\infty}c_kz^k,\qquad c_0=1 .
$$

**3.2　常微分方程积分解法**

$$
L=p_0(z)\frac{d^2}{dz^2}+p_1(z)\frac{d}{dz}+p_2(z) .
$$

引入积分变换

$$
u(z)=\int_CK(z,t)\,v(t)\,dt\qquad\text{（$K$：核，标准形式；$v$：分布）}.
$$

由于 $L[u]=\displaystyle\int_CL_z[K(z,t)]\,v(t)\,dt$，若能找到合适的核和另一对 $t$ 的线性微分算子 $M_t$，有

$$
L_z[K(z,t)]=M_t[K(z,t)],
$$

分部积分

$$
L[u]=\int_CK(z,t)\,\overline{M}_t[v(t)]\,dt+\big\{Q[K,v]\big\}_C .
$$

若有合适的 $v(t)$ 以及积分路径 $C$，s.t. $\overline{M}_t[v(t)]=0$ & $\{Q[K,v]\}_C=0$，then

$$
u(z)=\int_CK(z,t)\,v(t)\,dt\qquad\text{（这样 }L[u]=0\text{）},
$$

即积分形式的解。

Laplace 型：$K(z,t)=e^{zt}$，$p_i=a_iz+b_i$（$i=0,1,2$）

$$
\Rightarrow\ L_z[u]=p_0u''+p_1u'+p_2u,\qquad M_t=(a_0t^2+a_1t+a_2)\frac{\partial}{\partial t}+(b_0t^2+b_1t+b_2) .
$$

则分部积分

$$
L[u]=\int_Ce^{zt}\Big\{-\frac{d}{dt}\big[(a_0t^2+a_1t+a_2)v(t)\big]+(b_0t^2+b_1t+b_2)v(t)\Big\}dt+\Big\{(a_0t^2+a_1t+a_2)v(t)e^{zt}\Big\}_C .
$$

要求

$$
-\frac{d}{dt}\big[(a_0t^2+a_1t+a_2)v(t)\big]+(b_0t^2+b_1t+b_2)v(t)=0\quad\&\quad \big\{Q(z,t)\big\}=\big\{(a_0t^2+a_1t+a_2)v(t)e^{zt}\big\}_C=0 .
$$

原则上可求得 $v(t)$：

$$
\frac{d}{dt}\ln v=\frac{b_0t^2+(b_1-2a_0)t+b_2-a_1}{a_0t^2+a_1t+a_2}=\mu+\frac{\lambda_1}{t-\alpha_1}+\frac{\lambda_2}{t-\alpha_2},
$$

即

$$
v=e^{\mu t}(t-\alpha_1)^{\lambda_1}(t-\alpha_2)^{\lambda_2},\qquad Q(z,t)=a_0e^{(\mu+z)t}(t-\alpha_1)^{\lambda_1+1}(t-\alpha_2)^{\lambda_2+1} .
$$

积分路径选取：

1.  $\mathrm{Re}\,\lambda_1,\mathrm{Re}\,\lambda_2>-1$：$t=\alpha_1\ \longrightarrow\ t=\alpha_2$。

2.  $\lambda_1$、$\lambda_2$ 均不为整数：双周围道（下左图）。

3.  $\mathrm{Re}\,(\mu+z)>0$ 且某个 $\lambda_i$ 不为整数：从 $-\infty$ 出发绕 $\alpha_i$ 一周再回到 $-\infty$（下右图）。

![图 1](/posts/mathematical-physics-equations-note-1/fig_1.png)

**例 12**　 Bessel 方程化为（$y=z^\nu u(z)$）

$$
zu''+(2\nu+1)u'+zu=0,
$$

有 $v(t)=A(1+t^2)^{\nu-\frac12}$。$\mathrm{Re}\,\nu>-\frac12$，$t$ 换为 $it$，积分路径变为 $t$ 从 $-1$ 到 $1$ （不换应为 $-i$ 到 $i$）。规定 $\arg(1-t^2)=0$，then

$$
y(z)=Az^\nu\int_{-1}^{1}e^{-izt}(1-t^2)^{\nu-\frac12}\,dt .
$$

对 $z$ 幂级数展开 $\Rightarrow$ 比较 $\Rightarrow$

$$
y(z)=\frac{(z/2)^\nu}{\sqrt\pi\,\Gamma(\nu+\frac12)}\int_{-1}^{1}e^{izt}(1-t^2)^{\nu-\frac12}\,dt .
$$

令 $t=\cos\theta$，

$$
J_\nu(z)=\frac{(z/2)^\nu}{\sqrt\pi\,\Gamma(\nu+\frac12)}\int_0^{\pi}e^{iz\cos\theta}\sin^{2\nu}\theta\,d\theta .
$$

**Euler 变换**

$$
w(z)=\int_C(z-t)^\mu\,v(t)\,dt\qquad\text{（}\mu\text{ 待定）},
$$

适于求解带三个正则奇点（其中一个为 $\infty$）的 **Fox 型方程**（Fox-type equation）：

$$
p_0=a_0z^2+b_0z+c_0,\qquad p_1=b_1z+c_1,\qquad p_2=c_2 .
$$

$$
\begin{aligned} p_0(z)&=p_0(t)+p_0'(t)(z-t)+\frac12p_0''(t)(z-t)^2=(a_0t^2+b_0t+c_0)+(2a_0t+b_0)(z-t)+a_0(z-t)^2,\\ p_1(z)&=p_1(t)+p_1'(t)(z-t)=(b_1t+c_1)+b_1(z-t),\\ p_2(z)&=p_2(t)=c_2 . \end{aligned}
$$

由此（$M_t[K(z,t)]=L_z[K(z,t)]$）

$$
\begin{aligned} L[w]&=\int_C\Big\{p_0(t)\mu(\mu-1)(z-t)^{\mu-2}+\big[p_0'(t)\mu(\mu-1)+p_1(t)\mu\big](z-t)^{\mu-1}\\ &\qquad+\Big[\frac12p_0''(t)\mu(\mu-1)+p_1'(t)\mu+p_2(t)\Big](z-t)^\mu\Big\}v(t)\,dt\\ &=\int_Cv(t)\Big\{p_0(t)\frac{\partial^2}{\partial t^2}-\big[p_0'(t)(\mu-1)+p_1(t)\big]\frac{\partial}{\partial t}\\ &\qquad+\Big[\frac12p_0''(t)\mu(\mu-1)+p_1'(t)\mu+p_2(t)\Big]\Big\}(z-t)^\mu\,dt\qquad\big(\{\cdots\}:\ M_t\ \text{算符}\big) . \end{aligned}
$$

现在取参数令

$$
\frac12p_0''(t)\mu(\mu-1)+p_1'(t)\mu+p_2(t)\equiv a_0\mu(\mu-1)+b_1\mu+c_2=0,
$$

then

$$
L[w]\equiv\int_Cv(t)\,M_t\big[(z-t)^\mu\big]\,dt,\qquad M_t=\alpha\frac{\partial^2}{\partial t^2}-\beta\frac{\partial}{\partial t},\quad \alpha=p_0(t),\quad \beta=p_0'(t)(\mu-1)+p_1(t) .
$$

分部积分

$$
L[w]=\int_C(z-t)^\mu\,\overline{M}_t[v(t)]\,dt+\Big\{Q\big[(z-t)^\mu,v(t)\big]\Big\}_C,
$$

$$
\overline{M}_t[v(t)]\equiv\frac{d^2}{dt^2}(\alpha v)+\frac{d}{dt}(\beta v)=\frac{d}{dt}\big[(\alpha v)'+(\beta v)\big],
$$

$$
Q\big[(z-t)^\mu,v(t)\big]\equiv-\mu\alpha v(z-t)^{\mu-1}-\big[(\alpha v)'+\beta v\big](z-t)^\mu .
$$

取 $v(t)$ 满足 $(\alpha v)'+\beta v=0$，即

$$
v(t)=A\big[p_0(t)\big]^{-\mu}\exp\Big\{-\int^{t}\frac{p_1(\zeta)}{p_0(\zeta)}\,d\zeta\Big\},
$$

此时

$$
Q\big[(z-t)^\mu,v(t)\big]=-\mu p_0(t)\,v\,(z-t)^{\mu-1} .
$$

此式与被积函数仅差一个单值因子 $\mu p_0(t)(z-t)^{-1}$，故积分路径 $C$ 可取封闭围道，且 $t$ 沿着 $C$ 回到起点时被积函数还原。

**例 13** 超几何方程

$$
z(1-z)\frac{d^2w}{dz^2}+\big[\gamma-(\alpha+\beta+1)z\big]\frac{dw}{dz}-\alpha\beta w(z)=0,
$$

显然为 Fox 型：

$$
p_0(z)=-z^2+z,\qquad p_1(z)=-(\alpha+\beta+1)z+\gamma,\qquad p_2(z)=-\alpha\beta .
$$

按前述步骤

$$
-\mu(\mu-1)-(\alpha+\beta+1)\mu-\alpha\beta=0,
$$

解为 $\mu=-\alpha$ 或 $\mu=-\beta$。$v(t)$ 需满足

$$
v(t)=At^{-\mu}(1-t)^{-\mu}\exp\Big\{-\int^{t}\frac{\gamma-(\alpha+\beta+1)\zeta}{\zeta(1-\zeta)}\,d\zeta\Big\} .
$$

取 $\mu=-\alpha$，

$$
v(t)=At^{\alpha-\gamma}(1-t)^{\gamma-\beta-1},\qquad w(z)=A\int_Ct^{\alpha-\gamma}(1-t)^{\gamma-\beta-1}(z-t)^{-\alpha}\,dt,
$$

有

$$
Q\big[(z-t)^\mu,v\big]=A\alpha\,t^{\alpha-\gamma+1}(1-t)^{\gamma-\beta}(z-t)^{-\alpha-1} .
$$

当 $\mathrm{Re}\,\gamma>\mathrm{Re}\,\beta>0$ 时，$C$ 取沿实轴 $1$ 到 $\infty$ 直线

$$
w(z)=A\int_1^{\infty}t^{\alpha-\gamma}(1-t)^{\gamma-\beta-1}(z-t)^{-\alpha}\,dt\qquad\text{（只要 }z\notin[1,\infty)\text{）} .
$$

代换 $t\to\frac1t$，

$$
w(z)=A'\int_0^{1}t^{\beta-1}(1-t)^{\gamma-\beta-1}(1-zt)^{-\alpha}\,dt .
$$

**例 14**　 Legendre 方程也为典型 Fox 型方程

$$
(1-x^2)y''-2xy'+\nu(\nu+1)y=0,
$$

同样适于 Euler 变换

$$
y(x)=\int_C(x-t)^\mu\,v(t)\,dt .
$$

$\mu$ 满足

$$
\mu(\mu-1)+2\mu-\nu(\nu+1)=0\ \Rightarrow\ \mu=\nu\ \ \text{or}\ \ \mu=-\nu-1 .
$$

取 $\mu=-\nu-1$，得 $v(t)=A(1-t^2)^\nu$。关注 $\nu=n=0,1,2,\cdots$ 的情形：积分路径取绕 $t=x$ 的围道，并限制 $A$ 取特定值，得

> **【Schläfli 公式】**
> 
> $$P_n(x)=\frac{1}{2\pi i}\oint_C\frac{(t^2-1)^n}{2^n(t-x)^{n+1}}\,dt .$$
>

留数 Thm $\Rightarrow$

> **【Rodrigues 公式】**
> 
> $$P_n(x)=\frac{1}{2^nn!}\frac{d^n}{dx^n}(x^2-1)^n .$$
>

若取以 $|x^2-1|^{1/2}$ 为半径、以 $x$ 为圆心的圆形围道，可表示为 **Laplace 第一积分表示**（Laplace’s first integral）

$$
P_n(x)=\frac1\pi\int_0^{\pi}\big(x+\sqrt{x^2-1}\cos\varphi\big)^n\,d\varphi .
$$

## Chapter 4.　模型的建立：方程 & 定解条件

## 4.1　物理学中的数学物理方程

### 4.1.1　弦的横振动方程

![图 2](/posts/mathematical-physics-equations-note-1/fig_2.png)

$$
(\rho\,dx)\frac{\partial^2u}{\partial t^2}=T\Big[\Big(\frac{\partial u}{\partial x}\Big)_{x+dx}-\Big(\frac{\partial u}{\partial x}\Big)_x\Big]=T\frac{\partial^2u}{\partial x^2}dx \ \Rightarrow\ \frac{\partial^2u}{\partial t^2}-a^2\frac{\partial^2u}{\partial x^2}=0,\qquad a=\sqrt{T/\rho}\ \ \text{（波速）} .
$$

若弦在横向还有外力（单位长外力为 $F(x)$，上右图），then 方程变为

$$
\frac{\partial^2u}{\partial t^2}-a^2\frac{\partial^2u}{\partial x^2}=f(x),\qquad f(x)=\frac{F(x)}{\rho} .
$$

### 4.1.2　杆振动

![图 3](/posts/mathematical-physics-equations-note-1/fig_3.png)

通过截面 $x$，受到弹性力 $P(x,t)S$ 的作用；通过截面 $x+dx$，受弹性力 $P(x+dx,t)S$ 的作用（张力为正）

$$
\Rightarrow\ dm\frac{\partial^2u}{\partial t^2}=\big[P(x+dx,t)-P(x,t)\big]S,\qquad dm=\rho S\,dx\ \Rightarrow\ \rho\frac{\partial^2u}{\partial t^2}=\frac{\partial P}{\partial x} .
$$

略去垂直方向杆的形变。Hooke 定律：应力 $P$ 与应变 $\frac{\partial u}{\partial x}$ 成正比

$$
P=E\frac{\partial u}{\partial x}\qquad(E\text{：Young 模量}),
$$

得

> **【波动方程】**
> 
> $$\frac{\partial^2u}{\partial t^2}-a^2\frac{\partial^2u}{\partial x^2}=0,\qquad a=\sqrt{E/\rho} .$$
>
> 三维空间
> 
> $$\frac{\partial^2u}{\partial t^2}-a^2\Big(\frac{\partial^2u}{\partial x^2}+\frac{\partial^2u}{\partial y^2}+\frac{\partial^2u}{\partial z^2}\Big)=0 .$$
>

**Laplace 算子**（Laplace operator）

$$
\nabla^2=\frac{\partial^2}{\partial x^2}+\frac{\partial^2}{\partial y^2}+\frac{\partial^2}{\partial z^2}=\nabla\cdot\nabla \ \Rightarrow\ \frac{\partial^2u}{\partial t^2}-a^2\nabla^2u=0 .
$$

### 热传导方程

**Fourier 定律**（Fourier’s law）

$$
q=-k\frac{\partial u}{\partial x}\qquad\text{（$q$：热流密度；$u$：温度）} .
$$

Note：

1.  $k$ 与 $u$ 有关，但 $u$ 变化不大，近似视为常数；

2.  此为稳定条件下的定律，要求 $u$ 不随时间变化；

3.  不适合温度随时间快速变化的过程。

三维：$\vec q=-k\nabla u$。

单位时间流入单位体积净热量：$x$ 方向

![图 4](/posts/mathematical-physics-equations-note-1/fig_4.png)

$$
k\Big(\frac{\partial^2u}{\partial x^2}\Big)dx\,dy\,dz\,dt ;
$$

$y$、$z$：$\cdots$；total：$k\nabla^2u\,dx\,dy\,dz\,dt$。

（热）无其他能源时：

$$
dQ_{\text{吸}}=k\nabla^2u\,dx\,dy\,dz\,dt=c(\rho\,dx\,dy\,dz)\cdot du \ \Rightarrow\ \frac{\partial u}{\partial t}-\kappa\nabla^2u=0,\qquad \kappa=\frac{k}{\rho c},
$$

$\kappa$：扩散率（温度传导率）。

有热源：

$$
k\nabla^2u\,dx\,dy\,dz\,dt+F(x,y,z,t)\,dx\,dy\,dz\,dt=\rho c\,dx\,dy\,dz\,du
$$

$$
\Rightarrow\ \frac{\partial u}{\partial t}-\kappa\nabla^2u=\frac1{\rho c}F(x,y,z,t)=f(x,y,z,t) .
$$

$\Rightarrow$ 微观层面：热量传递 $\iff$ 粒子能量交换 $\Downarrow$ 推广到其他不均匀性。

**扩散方程**（diffusion equation）

$$
\frac{\partial u}{\partial t}-D\nabla^2u=f(x,y,z,t),
$$

$u$：分子浓度；$D$：扩散率；$f(x,y,z,t)$：单位时间单位体积分子产率。

### 4.1.4　稳定问题

热传导问题

$$
\frac{\partial u}{\partial t}-\kappa\nabla^2u=\frac1{\rho c}F(x,y,z,t)=f(x,y,z,t),
$$

温度稳定时 $\nabla^2u=-f/\kappa$，Poisson；$f=0$ $\Rightarrow$ Laplace：$\nabla^2u=0$。

静电场 Gauss：$\nabla\cdot\vec E=\rho/\varepsilon_0$ $\Rightarrow$ $\nabla^2u=-\rho/\varepsilon_0$。若 $\rho=0$ $\Rightarrow$ $\nabla^2u=0$，静电势 Laplace。

波动方程 $\dfrac{\partial^2u}{\partial t^2}-a^2\nabla^2u=0$。若 $u$ 随时间作周期变化，即

$$
u(x,y,z,t)=v(x,y,z)e^{-i\omega t},
$$

$v(x,y,z)$ 满足 Helmholtz 方程

> **【Helmholtz 方程】**
> 
> $$\nabla^2v(x,y,z)+k^2v(x,y,z)=0,\qquad k=\omega/a\ \ \text{（波数，空间频率）} .$$
>

波动方程；波动过程；**双曲型方程**（hyperbolic）。

热传导方程；扩散过程；**抛物型方程**（parabolic）。

Poisson、Laplace、Helmholtz；稳恒态；**椭圆型方程**（elliptic）。

## 4.2　边界条件 & 初始条件

定解还需边界条件 & 初始条件。

**初始条件**（initial condition）应完全描写初始时刻（$t=0$ 时）介质内部及边界上任意一点的状况。

- 波动方程：应给出初始时刻的位移和速度

$$
u\big|_{t=0}=\varphi(x,y,z),\qquad \frac{\partial u}{\partial t}\Big|_{t=0}=\psi(x,y,z),\qquad (x,y,z)\in\overline V .
$$

- 热传导方程：给出

$$
u\big|_{t=0}=\varphi(x,y,z),\qquad (x,y,z)\in\overline V .
$$

### 4.2.1　边界条件

原则：**边界条件**（boundary condition）应完全描写边界上各点在任一时刻（$t\ge0$）的状况。

**例 15** 弦的横振动　 弦两端固定：$u\big|_{x=0}=u\big|_{x=l}=0$。

杆的纵振动：$x=0$ 端固定 $\Rightarrow$ 边界条件 $u\big|_{x=0}=0$。$x=l$ 端受外力作用，then 微元分析：

![图 5](/posts/mathematical-physics-equations-note-1/fig_5.png)

$$
F(t)S-P(l-\varepsilon,t)S=\rho\varepsilon S\frac{\partial^2u}{\partial t^2} \ \overset{\varepsilon\to0}{\Longrightarrow}\ P(l,t)=F(t),
$$

$$
P=E\frac{\partial u}{\partial x}\ \Rightarrow\ \frac{\partial u}{\partial x}\Big|_{x=l}=\frac1EF(t) .
$$

外力为 0 $\Rightarrow$ $x=l$ 端自由：$\dfrac{\partial u}{\partial x}\Big|_{x=l}=0$。

$F(t)$ 未知，为弹簧提供弹力，则

$$
F(t)=-k\big[u(l,t)-u_0\big]\ \Rightarrow\ \Big[\frac{\partial u}{\partial x}+\frac kEu\Big]\Big|_{x=l}=\frac kEu_0 .
$$

**热传导的边界问题**：几种常见类型。

1.  边界各点温度已知：$u\big|_\Sigma=\varphi(\Sigma,t)$，$\Sigma$ 表示边界上的变点，同时也表示这些点的坐标。

2.  热流已知：

$$
\frac{\partial u}{\partial n}\Big|_\Sigma=\frac1k\psi(\Sigma,t),
$$

$\dfrac{\partial}{\partial n}$ 称为**法向微商**（normal derivative），$\dfrac{\partial}{\partial n}=\vec n\cdot\nabla$。边界绝热：$\dfrac{\partial u}{\partial n}\Big|_\Sigma=0$。

3.  边界介质通过边界按 Newton 冷却定律散热

$$
\Rightarrow\ -k\frac{\partial u}{\partial n}\Big|_\Sigma=H\big(u|_\Sigma-u_0\big),\qquad\text{即}\quad \Big[\frac{\partial u}{\partial n}+hu\Big]_\Sigma=hu_0 .
$$

> **【三类边界条件】**
> 
> $$\text{①}\ \ u\big|_\Sigma=\varphi(\Sigma,t);\qquad \text{②}\ \ \frac{\partial u}{\partial n}\Big|_\Sigma=f(\Sigma,t);\qquad \text{③}\ \ \Big[\frac{\partial u}{\partial n}+hu\Big]_\Sigma=f(\Sigma,t) .$$
>

Note：

- 整个边界各点边界条件形式不一定（相同）；

- 对无界空间，应给出无穷远处的极限行为。

边界条件与初条件非常不同！一阶常微分方程没有边界条件！

### 4.2.2　连接条件

各介质内有独立的方程，形式可互不相同，必需在内部的分界面上加**连接条件**（junction condition）。

**例 16**　

- 热传导问题连接条件：垂直于界面的温度和热流量相等；

- 杆振动连接问题：界面振幅 & 受力相等；

- 静电场问题：电势连续，垂直于界面电位移相等，平行于界面电场强度相等。

## 4.3　定解问题的适定性

$$
\text{偏微分方程}+\text{定解条件}=\text{定解问题} .
$$

> **【适定性】**
>
> 解的存在性；——；定解条件过多，互相矛盾？。
>
> 唯一性；——；定解条件恰好。
>
> 稳定性；——；已知条件微小改变，解也只有微小改变。
>
> 三者统称**适定性**（well-posedness）；都满足 $\iff$ **适定**。

## 第五章　线性偏微分方程的通解

## 5.1　常微分方程

**例 17**　

方程；特解形式；特征方程重根，第二解。

常系数；$y''+by'+cy=0$；$y=e^{rx}$；$y=xe^{rx}$。

Euler；$x^2y''+bxy'+cy=0$；$y=x^\rho$；$y=\ln x\cdot x^\rho$。

由解的叠加性，得到通解。

若非齐次 $L[y(x)]=f(x)$，则先求出特解 $y^*$。

**常数变易法**（variation of parameters）：令 $y^*=c_1(x)y_1+c_2(x)y_2$

$$
\Rightarrow\ \begin{cases} c_1'y_1+c_2'y_2=0,\\ c_1'y_1'+c_2'y_2'=f . \end{cases}
$$

最终通解的形式为

$$
y(x)=c_1y_1(x)+c_2y_2(x)+y^* .
$$

若 $f(x)$ 为简单函数，则可猜得特解：

- 常系数方程：$f(x)=x^n$，$y^*(x)=\sum_{k=0}^{n+2}a_kx^k$；$f(x)=e^{ax}$，$y^*=Ae^{ax}$。

- Euler：$f(x)=x^n$，$y^*=Ax^n$；若 $f(x)=x^n$ 为方程根，则需设 $y^*=A\ln x\cdot x^n$；若有重根，则需设 $y^*=A\ln^2x\cdot x^n$。

## 5.2　线性偏微分方程

波动方程；$\dfrac{\partial^2u}{\partial t^2}-a^2\nabla^2u=f$；$L=\dfrac{\partial^2}{\partial t^2}-a^2\nabla^2$。

热传导方程；$\dfrac{\partial u}{\partial t}-\kappa\nabla^2u=f$；$L=\dfrac{\partial}{\partial t}-\kappa\nabla^2$。

Poisson 方程；$\nabla^2u=f$；$L=\nabla^2$。

统一写成 $L[u]=f$。

> **【Thm（解的叠加性）】**
>
> - $L[u_1]=0$，$L[u_2]=0$ $\Rightarrow$ $L[c_1u_1+c_2u_2]=0$；
>
> - $L[u_1]=f$，$L[u_2]=f$ $\Rightarrow$ $L[u_1-u_2]=0$，$u_1-u_2$ 为齐次方程解；
>
> - $L[u_1]=f_1$，$L[u_2]=f_2$ $\Rightarrow$ $L[c_1u_1+c_2u_2]=c_1f_1+c_2f_2$。

## 5.3　两自变量线性偏微分方程

一般形式：

$$
\begin{aligned} &A_0\frac{\partial^nu}{\partial x^n}+A_1\frac{\partial^nu}{\partial y\,\partial x^{n-1}}+\cdots+A_n\frac{\partial^nu}{\partial y^n} +B_0\frac{\partial^{n-1}u}{\partial x^{n-1}}+\cdots+B_{n-1}\frac{\partial^{n-1}u}{\partial y^{n-1}}\\ &+\cdots+M\frac{\partial u}{\partial x}+N\frac{\partial u}{\partial y}+Pu=f(x,y) . \end{aligned}
$$

线性算符

$$
\begin{aligned} L[D_x,D_y]=\ &A_0D_x^n+A_1D_x^{n-1}D_y+\cdots+A_nD_y^n+B_0D_x^{n-1}+\cdots+B_{n-1}D_y^{n-1}+MD_x+ND_y+P,\\ &D_x\equiv\frac{\partial}{\partial x},\qquad D_y\equiv\frac{\partial}{\partial y} . \end{aligned}
$$

## 5.4　常系数线性齐次偏微分方程的通解 1

齐次式

$$
\big[A_0D_x^n+\cdots+A_nD_y^n\big]u(x,y)=0,
$$

写成

$$
L[D_x,D_y]=A_0(D_x-\alpha_1D_y)\cdots(D_x-\alpha_nD_y) .
$$

取试探解 $u(x,y)=\phi(y+\alpha x)$，

$$
D_x^ku=\alpha^k\phi^{(k)}(y+\alpha x),\qquad D_y^lu=\phi^{(l)}(y+\alpha x),\qquad D_x^kD_y^lu=\alpha^k\phi^{(k+l)}(y+\alpha x) .
$$

代入方程得

$$
\big[A_0\alpha^n+A_1\alpha^{n-1}+\cdots+A_n\big]\phi^{(n)}(y+\alpha x)=0 .
$$

我们需 $\phi^{(n)}(y+\alpha x)$ 不恒为零，则

$$
A_0\alpha^n+\cdots+A_n=A_0(\alpha-\alpha_1)(\alpha-\alpha_2)\cdots(\alpha-\alpha_n)=0,
$$

解为 $\alpha=\alpha_i$，$i=1,2,\cdots,n$。

若 $\alpha_i$ 互不相同，通解为

$$
u=\phi_1(y+\alpha_1x)+\cdots+\phi_n(y+\alpha_nx) .
$$

**例 18** 5.4.1

$$
\frac{\partial^2u}{\partial x^2}-a^2\frac{\partial^2u}{\partial y^2}=0,
$$

附加方程 $\alpha^2-a^2=0$ $\Rightarrow$ $\alpha_1=a$，$\alpha_2=-a$。通解为

$$
u=\phi_1(y+ax)+\phi_2(y-ax) .
$$

$\bigstar$ 重根

- 二重根 $(D_x-\alpha D_y)^2u=0$，通解为

$$
u=x\phi_1(y+\alpha x)+\phi_2(y+\alpha x)\qquad\text{（对 }\alpha\text{ 求偏导得第二解）} .
$$

- $n$ 重根 $(D_x-\alpha D_y)^nu=0$，通解为

$$
u=x^{n-1}\phi_1(y+\alpha x)+x^{n-2}\phi_2(y+\alpha x)+\cdots+\phi_n(y+\alpha x) .
$$

**例 19**　 $(D_x^2-2D_xD_y+D_y^2)u=0$，

$$
u=x\phi_1(y+x)+\phi_2(y+x) .
$$

## 5.5　波动方程的行波解

波动方程 $\dfrac{\partial^2u}{\partial t^2}-a^2\dfrac{\partial^2u}{\partial x^2}=0$ 通解为

> **【行波解】**
> 
> $$u=\underbrace{f(x-at)}_{\text{向右传播}}+\underbrace{g(x+at)}_{\text{向左传播}},$$
>
> 两者独立、不干扰；$f$、$g$ 由定解条件决定。
>

**例 20** 5.5.1（一维波动方程的定解问题）

$$
\begin{cases} \dfrac{\partial^2u}{\partial t^2}-a^2\dfrac{\partial^2u}{\partial x^2}=0, & -\infty< x<+\infty,\ t>0,\\[2mm] u(x,t)\big|_{t=0}=\varphi(x),\\[1mm] \dfrac{\partial u}{\partial t}\Big|_{t=0}=\psi(x) . \end{cases}
$$

我们已知 $u=f(x-at)+g(x+at)$

$$
\Rightarrow\ \begin{cases} f(x)+g(x)=\varphi(x),\\ a\big[f'(x)-g'(x)\big]=-\psi(x) \end{cases} \ \Rightarrow\ f(x)-g(x)=-\frac1a\int_0^x\psi(\xi)\,d\xi+C
$$

$$
\Rightarrow\ f(x)=\frac12\varphi(x)-\frac1{2a}\int_0^x\psi(\xi)\,d\xi+\frac C2,\qquad g(x)=\frac12\varphi(x)+\frac1{2a}\int_0^x\psi(\xi)\,d\xi-\frac C2 .
$$

故

$$
\begin{aligned} u(x,t)&=\frac12\varphi(x-at)-\frac1{2a}\int_0^{x-at}\psi(\xi)\,d\xi+\frac C2+\frac12\varphi(x+at)+\frac1{2a}\int_0^{x+at}\psi(\xi)\,d\xi-\frac C2 \end{aligned}
$$

> **【d’Alembert 解】**
> 
> $$u(x,t)=\frac12\big[\varphi(x-at)+\varphi(x+at)\big]+\frac1{2a}\int_{x-at}^{x+at}\psi(\xi)\,d\xi .$$
>

行波解，**d’Alembert 解**（d’Alembert’s formula）。

![图 6](/posts/mathematical-physics-equations-note-1/fig_6.png)

## 5.6　Laplace 方程定性讨论

二维 Laplace：

$$
\nabla^2u=\Big(\frac{\partial^2}{\partial x^2}+\frac{\partial^2}{\partial y^2}\Big)u=0,
$$

通解为

$$
u=\phi_1(x+iy)+\phi_2(x-iy) .
$$

方程的解：二维调和函数，为解析函数 $f(x+iy)=u(x,y)+iv(x,y)$ 的实部或虚部。

解析函数满足均值 Thm

$$
f(a)=\frac{1}{2\pi}\oint_{|z-a|=R}f(z)\,d\theta .
$$

分实、虚部来看

$$
u(x_0,y_0)=\frac1{2\pi R}\oint_Cu(x,y)\,dl,\qquad C:\ |z-a|=R .
$$

因此，若 $u(x,y)\neq$ 常数，最大值、最小值只能出现在圆周上。

## 5.7　常系数线性齐次偏微分方程的通解 2

若 $L[D_x,D_y]$ 不是 $D_x$、$D_y$ 齐次式，最先考虑一阶偏微分方程

$$
(D_x-\alpha D_y-\beta)u=0 .
$$

$\beta=0$ 时，解为 $u=\phi(y+\alpha x)$。$\beta\neq0$ 时，解设为 $u=f(x)\phi(y+\alpha x)$ （常数变易），代入

$$
f(x)(D_x-\alpha D_y)\phi(y+\alpha x)+\phi(y+\alpha x)(D_x-\beta)f(x)=\phi(y+\alpha x)\big(f'(x)-\beta f(x)\big) .
$$

$\phi$ 不恒为零，故

$$
f'(x)-\beta f(x)=0\ \Rightarrow\ f(x)=e^{\beta x} .
$$

偏微分方程 $(D_x-\alpha D_y-\beta)u=0$ 通解为

>
> $$u(x,y)=e^{\beta x}\phi(y+\alpha x),\qquad \beta=0\ \text{为特例} .$$
>

Q：是否可取 $u(x,y)=g(y)\phi^*(y+\alpha x)$？（$x$、$y$ 对称）应得

$$
u(x,y)=e^{-\frac{\beta}{\alpha}y}\phi^*(y+\alpha x)=e^{-\frac{\beta}{\alpha}(y+\alpha x)}\phi^*(y+\alpha x)\cdot e^{\beta x}=\psi(y+\alpha x)\cdot e^{\beta x},
$$

一致。

when $L[D_x,D_y]$ 不是 $D_x$、$D_y$ 的齐次式，但若可分解为 $n$ 个线性因子 $(D_x-\alpha_iD_y-\beta_i)$，则有解 $e^{\beta_i x}\phi_i(y+\alpha_ix)$。

线性因子重复（$\overset{\ \partial/\partial\alpha\ }{\Longrightarrow}$）：

$$
u(x,y)=xe^{\beta x}\phi_1(y+\alpha x)+e^{\beta x}\phi_2(y+\alpha x) .
$$

**例 21**　 解方程

$$
\frac{\partial^2u}{\partial x^2}-\frac{\partial^2u}{\partial x\,\partial y}-2\frac{\partial^2u}{\partial y^2}+2\frac{\partial u}{\partial x}+2\frac{\partial u}{\partial y}=0
$$

$$
\Rightarrow\ (D_x^2-D_xD_y-2D_y^2+2D_x+2D_y)u=(D_x+D_y)(D_x-2D_y+2)u=0 .
$$

解为 $u_1(x,y)=\phi_1(y-x)$，$u_2(x,y)=e^{-2x}\phi_2(y+2x)$。通解

$$
u=\underbrace{\phi(y-x)}_{\text{正向波}}+\underbrace{e^{-2x}}_{\text{衰减因子}}\underbrace{\psi(y+2x)}_{\text{逆向波}} .
$$

## 5.8　常系数线性非齐次方程的通解

$$
L[D_x,D_y]u=f(x,y) .
$$

对应齐次方程通解已找到，再找一个特解 $u_0$：

$$
u_0=\frac1{L[D_x,D_y]}f(x,y) .
$$

找一些特殊情况：

- $\bigstar$ $f(x,y)\sim e^{ax+by}$：

$$
\frac1{L[D_x,D_y]}f(x,y)=\frac1{L[a,b]}e^{ax+by} .
$$

若 $L[a,b]=0$，如 $L[D_x,D_y]=bD_x-aD_y$，则令 $u(x,y)=g(x,y)e^{ax+by}$

$$
\Rightarrow\ (bD_x-aD_y)g(x,y)=1,
$$

有无穷多解，e.g. $g(x,y)=x/b$。

**例 22**　 $(2D_x-3D_y)(D_x+D_y)u=5e^{x-y}$。齐次方程通解 $\phi(y-x)+\psi(2y+3x)$；非齐次特解（令 $u_0=g(x,y)e^{x-y}$）

$$
u_0=\frac5{(2D_x-3D_y)(D_x+D_y)}e^{x-y}=\frac1{D_x+D_y}e^{x-y}=xe^{x-y} .
$$

通解：

$$
u(x,y)=\phi(y-x)+\psi(2y+3x)+xe^{x-y} .
$$

- $\bigstar$ $f(x,y)\sim\cos(ax+by)$：欧拉公式。

- $\bigstar$ $f(x,y)\sim e^{ax+by}g(x,y)$：

$$
u_0=\frac1{L[D_x,D_y]}e^{ax+by}g(x,y)=\frac{e^{ax+by}}{L[D_x+a,D_y+b]}g(x,y),
$$

$L[D_x,D_y]u_0=e^{ax+by}g(x,y)$，

$$
\begin{aligned} L[D_x,D_y]\Big(\frac{u_0}{e^{ax+by}}\Big)&=\frac1{e^{ax+by}}L[D_x,D_y]u_0+u_0L[-a,-b]e^{-ax-by}\\ &=g(x,y)-u_0L[a,b]e^{-ax-by} \end{aligned}
$$

$$
\Rightarrow\ L[D_x+a,D_y+b]\Big(\frac{u_0}{e^{ax+by}}\Big)=g(x,y)\ \Rightarrow\ u_0=e^{ax+by}\frac{g(x,y)}{L[D_x+a,D_y+b]} .
$$

- $\bigstar$ $f(x,y)\sim x^my^n$：将 $1/L[D_x,D_y]$ 展开为 $D_x$、$D_y$ 幂级数求解。

**例 23**　 $(D_x^2-2D_xD_y+D_y^2)u=12xy$ 特解：

$$
\begin{aligned} u_0&=\frac{12}{(D_x-D_y)^2}xy=\frac{12}{D_x^2}\Big(1-\frac{D_y}{D_x}\Big)^{-2}xy =\frac{12}{D_x^2}\Big[1+2\frac{D_y}{D_x}+\cdots\Big]xy\\ &=\frac{12}{D_x^2}\Big(xy+\frac2{D_x}x\Big)=12\Big(\frac16x^3y+\frac1{12}x^4\Big)=x^4+2x^3y . \end{aligned}
$$

- $\bigstar$ $f(x,y)\sim f^{(n)}(ax+by)$，且 $L[D_x,D_y]$ 为 $D_x$、$D_y$ 齐 $n$ 次式，if $L[a,b]\neq0$：

$$
\frac1{L[D_x,D_y]}f^{(n)}(ax+by)=\frac1{L[a,b]}f(ax+by) .
$$

**例 24**　 $(D_x^2+D_y^2)u=12(x+y)$。特解：

$$
u_0=\frac{12}{D_x^2+D_y^2}(x+y)=\frac{12}{1^2+1^2}\cdot\Big[\frac16(x+y)^3\Big]=(x+y)^3 .
$$

齐次通解 $u=\phi(x+iy)+\psi(x-iy)$；通解

$$
u=(x+y)^3+\phi(x+iy)+\psi(x-iy) .
$$

$L[a,b]=0$ 时，我们来讨论 $(D_x-\alpha D_y)u=\phi(x)\psi(y+\alpha x)$：

$$
u_0(x,y)=f(x)\psi(y+\alpha x)\ \Rightarrow\ f'(x)=\phi(x),
$$

$(D_x-\alpha D_y)\big[f(x)\psi(y+\alpha x)\big]=f'(x)\psi(y+\alpha x)=\phi(x)\psi(y+\alpha x)$。 由此可得：

$$
\frac1{D_x-\alpha D_y}f'(x)\psi(y+\alpha x)=f(x)\psi(y+\alpha x) .
$$

进一步：

$$
\frac1{(D_x-\alpha D_y)^n}f^{(n)}(x)\psi(y+\alpha x)=f(x)\psi(y+\alpha x) .
$$

**例 25**　 $(D_x^2-6D_xD_y+9D_y^2)u=6x+2y$

$$
\Rightarrow\ u_0=\frac2{(D_x-3D_y)^2}(y+3x)=\frac2{(D_x-3D_y)^2}\Big(\frac12x^2\Big)''(y+3x)=x^2(y+3x) .
$$

方程通解为

$$
u(x,y)=x^2(y+3x)+x\phi(y+3x)+\psi(y+3x) .
$$

> **【一般地】**
> 
> $$\frac1{(D_x-\alpha D_y)^n}f^{(n)}(x)\psi(y+\alpha x)=f(x)\psi(y+\alpha x) .$$
>

Q：如何求解方程 $(D_x-\alpha D_y)u=\phi(y)\psi(y+\alpha x)$（交换地位）及 $(D_x-\alpha D_y)u=\phi(x,y)\psi(y+\alpha x)$？

## 5.9　特殊的变系数齐次微分方程

来讨论形如 $x^my^nD_x^mD_y^nu$ 的项——指数换元。令 $x=e^t$，$y=e^s$，$t=\ln x$，$s=\ln y$，then

$$
D_t=xD_x,\qquad D_s=yD_y\qquad\text{（换元）},
$$

$$
x^2D_x^2=D_t(D_t-1),\quad x^3D_x^3=D_t(D_t-1)(D_t-2),\quad\cdots;
$$

$$
y^2D_y^2=D_s(D_s-1),\quad y^3D_y^3=D_s(D_s-1)(D_s-2) .
$$

一般地

>
> $$x^my^nD_x^mD_y^n=D_t(D_t-1)\cdots(D_t-m+1)\times D_s(D_s-1)\cdots(D_s-n+1) .$$
>

对于形如 $x^my^nD_x^mD_y^n$ 的项，可用换元替换。

**例 26**

$$
x^2\frac{\partial^2u}{\partial x^2}-y^2\frac{\partial^2u}{\partial y^2}+x\frac{\partial u}{\partial x}-y\frac{\partial u}{\partial y}=0 .
$$

变换 $x=e^t$，$y=e^s$，then

$$
\big[D_t(D_t-1)-D_s(D_s-1)+D_t-D_s\big]u=0\ \Rightarrow\ (D_t^2-D_s^2)u=0,\quad (D_t+D_s)(D_t-D_s)u=0 .
$$

then 通解为

$$
u=f(s+t)+g(s-t)=f(\ln xy)+g\Big(\ln\frac yx\Big)=\psi(xy)+\phi\Big(\frac yx\Big) .
$$

## 5.10　热传导方程的定性讨论

$\bigstar$ 热传导方程

$$
\frac{\partial u}{\partial t}-\kappa\frac{\partial^2u}{\partial x^2}=(D_t-\kappa D_x^2)u=0,
$$

热传导方程没有行波解。

把 $\kappa D_x^2$ 看作与 $t$ 无关的常数，则有形式解

$$
u(x,t)=e^{\kappa tD_x^2}\phi(x)=\sum_{n=0}^\infty\frac{(\kappa t)^n}{n!}D_x^{2n}\phi(x),
$$

其中 $\phi(x)=u(x,t)\big|_{t=0}$。考虑 $\pm\infty$ 边界条件，可取 $\phi(x)=e^{ikx}$，得

$$
u_k(x,t)=e^{-\kappa k^2t+ikx} .
$$

每给定一个 $k$，便得到一个方程的特解，且不同 $k$，$u_k$ 相互独立。

无穷特解叠加 $\Rightarrow$ 通解

$$
u(x,t)=\sum_kA_ke^{-\kappa k^2t+ikx}\ \longrightarrow\ \int_{-\infty}^{+\infty}A(k)e^{-\kappa k^2t+ikx}\,dk .
$$

取 $A(k)=1$，则

$$
u(x,t)=\sqrt{\frac{\pi}{\kappa t}}\,e^{-\frac{x^2}{4\kappa t}} .
$$

![图 7](/posts/mathematical-physics-equations-note-1/fig_7.png)

Note：

- 当 $t>0$ 时，任一时刻温度均为 Gauss 分布；

- 时间演化，Gauss 峰弥散；

- 不可逆；

- $t\to0$，温度分布为 $\delta(x)$。

热传导的速度**无穷大**。Fourier 传导 Thm 适于温度变化缓慢情形，不适于温度变化过快的过程。

if 变化很快：

$$
\varepsilon\frac{\partial^2u}{\partial t^2}+\Big[\frac{\partial u}{\partial t}-\kappa\frac{\partial^2u}{\partial x^2}\Big]=0,\qquad\varepsilon>0 .
$$

$\varepsilon$ 较小时，方程体现了热传导过程，$\varepsilon$ 保证热传导速度非无穷大；$\varepsilon$ 很大，阻尼波动。

前述特解 $u_k(x,t)=e^{-\kappa k^2t+ikx}$，发现 $\kappa\to i\kappa$，得波动解

$$
\psi_k(x,t)=e^{-i\kappa k^2t+ikx}=e^{i(kx-\kappa k^2t)} .
$$

波的相速度 $v=\kappa k$，不是定值。对应方程

$$
\frac{\partial u}{\partial t}-i\kappa\frac{\partial^2u}{\partial x^2}=0,
$$

相当于自由粒子 Schrödinger 方程 $i\hbar\dfrac{\partial}{\partial t}\psi=-\dfrac{\hbar^2}{2m}\nabla^2\psi$。

## 《数学物理方程》季孝达　Chap. 1　偏微分方程的定解问题 补充 & Review

$\triangle$ 线性偏微分方程 $\Rightarrow$ 物理问题的一阶近似 $\overset{\text{精确化}}{\Longrightarrow}$ 非线性项。

如 $\dfrac{\partial u}{\partial t}+a\dfrac{\partial u}{\partial x}=0$，加上色散项 $\dfrac{\partial^3u}{\partial x^3}$ & 非线性影响 $u\dfrac{\partial u}{\partial x}$

$$
\Rightarrow\ \frac{\partial u}{\partial t}+a\frac{\partial u}{\partial x}+\alpha\frac{\partial^3u}{\partial x^3}+\beta u\frac{\partial u}{\partial x}=0\qquad\text{（三阶非线性方程）} .
$$

变换 $\Rightarrow$ $\tau=\alpha t$，$\xi=x-at$，$\eta=\frac{\beta}{\alpha}u$ $\Rightarrow$ **KdV（Korteweg–de Vries）方程**（KdV equation）

$$
\frac{\partial\eta}{\partial\tau}+\frac{\partial^3\eta}{\partial\xi^3}+\eta\frac{\partial\eta}{\partial\xi}=0 .
$$

可放缩 $\bar\tau=c_1\tau$，$\bar\xi=c_2\xi$，$\bar\eta=c_3\eta$ 可改变系数。常用：

$$
\frac{\partial\eta}{\partial\tau}+\frac{\partial^3\eta}{\partial\xi^3}+6\eta\frac{\partial\eta}{\partial\xi}=0 .
$$

$\triangle$ 边界条件分类

- 第 I 类边界条件：$u\big|_{x=x_1}=\mu_1(t)$ （已知边界驱动方式）；$\mu_1(t)\equiv0$：第 I 类齐次边界条件，边界固定。

- 第 II 类边界条件：$\dfrac{\partial u}{\partial x}\Big|_{x=x_1}=f(t)$ （已知边界载荷）；$f(t)\equiv0$：第 II 类齐次边界条件，边界自由。

- 第 III 类边界条件：$\Big(ku-T_1\dfrac{\partial u}{\partial x}\Big)=F_1(t)$ （弹性力 + 已知负荷）；$F_1(t)\equiv0$：第 III 类齐次边界条件，已知载荷为 0。

$\circ$ 一阶线性（拟线性）偏微分方程

**1.3.1　两自变量一阶线性 PDE**

$$
\big[a(x,y)D_x+b(x,y)D_y+c(x,y)\big]u=f(x,y) .
$$

若 $a(x,y)\equiv0$，$b(x,y)\neq0$：

$$
\frac{\partial u}{\partial y}+\frac{c(x,y)}{b(x,y)}u=\frac{f(x,y)}{b(x,y)},
$$

得通解

$$
u(x,y)=e^{-\int\frac cb\,dy}\Big(\int\exp\Big(\int\frac cb\,dy\Big)\cdot\frac fb\,dy+g(x)\Big),\qquad g(x)\ \text{任意函数} .
$$

若 $a(x,y)b(x,y)\neq0$，则不能直接积分求解。

## 参考文献

1.  季孝达. *数学物理方程*. 北京: 科学出版社. 

2.  吴崇试. *数学物理方法*. 北京: 北京大学出版社.
