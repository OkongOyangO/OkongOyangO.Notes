---
title: "🤤Mathematical Physics Equations Note (1) | Power-Series Solutions of Second-Order ODEs and General Solutions of Linear PDEs"
date: 2020-11-23T16:49:22+08:00
draft: false
math: true
tags: ["Mathematical Physics", "Differential Equations", "Special Functions", "Handwritten Notes"]
categories: ["Physics Notes"]
---

Just for fun :)

<!--more-->

So what is going on with T-University students putting off their notes? Everyone knows T-University students well, but what is going on with them putting off their notes? Let the editor walk you through it. T-University students putting off their notes is really just because mathematical physics equations are hard. You may be surprised: why are mathematical physics equations hard? Everyone knows mathematical physics equations well, but why are they hard? Let the editor walk you through it.

Mathematical physics equations are hard simply because their prerequisites include power-series solutions of second-order ODEs and general solutions of linear PDEs. You may be surprised that mathematical physics equations could be that hard, but that is how it is, and the editor is just as surprised. That is all there is to say about why mathematical physics equations are hard. What do you think? Tell the editor in the comments and let's discuss!

**Handwritten original (PDF):** [mathphys_01_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/mathphys_01/mathphys_01_handwritten.pdf)

**LaTeX typeset version (PDF):** [mathphys_01_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/mathphys_01/mathphys_01_latex.pdf)

> Originally published on Zhihu (in Chinese): <https://zhuanlan.zhihu.com/p/307939435>

---

2020-07-06

## Chapter 1.　Preliminaries: Power-Series Solutions of Second-Order Linear ODEs (I)

## 1.2　Ordinary Points & Singular Points

> **【Def 1.2.1 (Standard form of a second-order linear homogeneous ODE)】**
> 
> $$\frac{d^2w}{dz^2}+p(z)\frac{dw}{dz}+q(z)w=0,$$
>
> $p(z)$, $q(z)$ are the coefficients.
>

The general solution of the equation is completely determined by the coefficients.

The analyticity of the solution is completely determined by the analyticity of the coefficients.

Series solution method $\Rightarrow$ an infinite series in a neighborhood of some point $z_0$.

> **【Def 1.2.2】**
>
> $p(z)$, $q(z)$ analytic at $z_0$ $\Rightarrow$ $z_0$ is an **ordinary point**;  
> $p(z)$, $q(z)$ not analytic at $z_0$ $\Rightarrow$ $z_0$ is a **singular point**.

**Example 1** Hypergeometric equation

$$
z(1-z)\frac{d^2w}{dz^2}+\big[\gamma-(1+\alpha+\beta)z\big]\frac{dw}{dz}-\alpha\beta w=0 ,
$$

then

$$
p(z)=\frac{\gamma-(1+\alpha+\beta)z}{z(1-z)},\qquad q(z)=-\frac{\alpha\beta}{z(1-z)},
$$

then $z_0=0$, $z_1=1$ are singular points (at finite distance).

**Example 2** Legendre equation

$$
(1-x^2)\frac{d^2y}{dx^2}-2x\frac{dy}{dx}+l(l+1)y=0 .
$$

At finite distance, $x=\pm1$ are singular points.

Make the substitution $z=\frac1t$; the singularity at $t=0$ tells us the nature of $z=\infty$.

Substitution

$$
\frac{d}{d(\frac1t)}=\frac{d}{dt}\frac{dt}{d(\frac1t)}=-t^2\frac{d}{dt},
$$

$$
\begin{aligned} &t^2\frac{d}{dt}\Big(t^2\frac{d}{dt}w\Big)-t^2p\Big(\frac1t\Big)\frac{dw}{dt}+q\Big(\frac1t\Big)w=0\\ \Rightarrow\ &t^4\frac{d^2w}{dt^2}+2t^3\frac{dw}{dt}-t^2p\Big(\frac1t\Big)\frac{dw}{dt}+q\Big(\frac1t\Big)w=0\\ \Rightarrow\ &\frac{d^2w}{dt^2}+\Big(\frac2t-\frac1{t^2}p\Big(\frac1t\Big)\Big)\frac{dw}{dt}+\frac1{t^4}q\Big(\frac1t\Big)w=0 . \end{aligned}
$$

Condition for $t=0$ ($z=\infty$) to be an ordinary point:

$$
p\Big(\frac1t\Big)=2t+a_2t^2+\cdots,\qquad q\Big(\frac1t\Big)=b_4t^4+b_5t^5+\cdots,
$$

that is,

$$
p(z)=\frac2z+\frac{a_2}{z^2}+\frac{a_3}{z^3}+\cdots,\qquad q(z)=\frac{b_4}{z^4}+\frac{b_5}{z^5}+\cdots .
$$

Hypergeometric equation: $p(z)=\dfrac{\gamma-(1+\alpha+\beta)z}{z(1-z)}$,

$$
p\Big(\frac1t\Big)=\frac{\gamma t^2-(1+\alpha+\beta)t}{t-1},
$$

$$
\frac2t-\frac1{t^2}p\Big(\frac1t\Big)=\frac2t-\frac{\gamma t-(1+\alpha+\beta)}{t(t-1)} =\frac{2(1-t)+\gamma t-(1+\alpha+\beta)}{t(1-t)}=\frac{(\gamma-2)t+(1-\alpha-\beta)}{t(1-t)} .
$$

So $\infty$ is a singular point of the hypergeometric equation.

Legendre equation:

$$
p\Big(\frac1t\Big)=\frac{-2(\frac1t)}{1-\frac1{t^2}}=\frac{2t}{1-t^2},\qquad \frac2t-\frac1{t^2}p\Big(\frac1t\Big)=\frac2t-\frac{2}{t(1-t^2)}=-\frac{2t^2}{t(1-t^2)}=-\frac{2t}{1-t^2},
$$

$$
q\Big(\frac1t\Big)=\frac{l(l+1)}{1-\frac1{t^2}}=\frac{l(l+1)t^2}{t^2-1},\qquad \frac1{t^4}q\Big(\frac1t\Big)=\frac{l(l+1)}{t^2(t^2-1)},
$$

so $\infty$ is a singular point.

## 1.3　Solutions in the Neighborhood of an Ordinary Point

> **【Thm 1.3.1】**
>
> If $p(z)$, $q(z)$ are single-valued and analytic in $|z-z_0|< R$, then the initial-value problem in this disk
> 
> $$w''+pw'+qw=0,\qquad w(z_0)=c_0,\quad w'(z_0)=c_1$$
>
> has a unique solution $w(z)$, and $w(z)$ is single-valued and analytic in $|z-z_0|< R$.
>

*Proof.* Let $u\triangleq w'$; the equation becomes a system of first-order ODEs

$$
\begin{cases} u'=-pu-qw,\\ w'=u, \end{cases}
$$

$\Rightarrow$ a system of integral equations

$$
\begin{cases} u=c_1-\displaystyle\int_{z_0}^{z}(pu+qw)\,ds,\\[2mm] w=c_0+\displaystyle\int_{z_0}^{z}u\,ds, \end{cases}\qquad |z-z_0|< R .
$$

**Solve by iteration.** Let

$$
\begin{cases}u_0=c_1\\ w_0=c_0\end{cases}\ \xrightarrow{\text{substitute}}\ \begin{cases}u_1\\ w_1\end{cases}\ \to\cdots \ \to\ \begin{cases} u_{n+1}=c_1-\displaystyle\int_{z_0}^{z}(pu_n+qw_n)\,ds,\\[2mm] w_{n+1}=c_0+\displaystyle\int_{z_0}^{z}u_n\,ds . \end{cases}
$$

Recurrence relations:

$$
\begin{cases} u_{n+1}-u_n=-\displaystyle\int_{z_0}^{z}\big[p(u_n-u_{n-1})+q(w_n-w_{n-1})\big]\,ds,\\[2mm] w_{n+1}-w_n=\displaystyle\int_{z_0}^{z}(u_n-u_{n-1})\,ds . \end{cases}
$$

Substituting $n=0$ gives

$$
u_1=c_1-\int_{z_0}^{z}(pc_1+qc_0)\,ds,\qquad w_1=c_0+\int_{z_0}^{z}c_1\,ds .
$$

Analytic $\to$ the integral is path-independent; with $z-z_0\equiv\rho e^{i\varphi}$,

$$
u_1=c_1-\int_0^{\rho}\big(c_1p(z_0+re^{i\varphi})+c_0q(z_0+re^{i\varphi})\big)e^{i\varphi}\,dr,\qquad w_1=c_0+\int_0^{\rho}c_1e^{i\varphi}\,dr .
$$

On the integration path, there must be $\exists\,M>0$ s.t. $|p|< M$, $|q|< M$. Take $m=\max\{|c_0|,|c_1|\}$, then

$$
{}|u_1-u_0|<2mM\rho,\qquad |w_1-w_0|< mM\rho<2mM\rho .
$$

Using the recurrence relations repeatedly (the integration path is always the segment $z_0\to z$, and $m$, $M$ stay unchanged):

$$
\begin{cases} u_{n+1}-u_n=-\displaystyle\int_{z_0}^{z}\big[p(u_n-u_{n-1})+q(w_n-w_{n-1})\big]\,ds,\\[2mm] w_{n+1}-w_n=\displaystyle\int_{z_0}^{z}(u_n-u_{n-1})\,ds, \end{cases}
$$

we have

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

Series:

$$
u-c_1=(u_1-u_0)+(u_2-u_1)+\cdots,\qquad w-c_0=(w_1-w_0)+(w_2-w_1)+\cdots,
$$

and

$$
me^{2M\rho}=m+2mM\rho+\cdots+\frac{m(2M\rho)^n}{n!}+\cdots .
$$

By the Weierstrass M-test, $u-c_1$ and $w-c_0$ both converge uniformly, and $u$ and $w$ are analytic functions converging uniformly on compact subsets of $|z-z_0|< R$.

Now prove uniqueness, by contradiction: if there is another solution $w^*$, then

$$
\begin{cases} u-u^*=-\displaystyle\int_{z_0}^{z}\big[p(u-u^*)+q(w-w^*)\big]\,dz,\\[2mm] w-w^*=\displaystyle\int_{z_0}^{z}(u-u^*)\,dz . \end{cases}
$$

A function analytic in a region $\Rightarrow$ bounded in a closed subregion

$$
\Rightarrow\ \exists\,A>0\ \text{s.t.}\ |u-u^*|< A,\ |w-w^*|< A,\qquad \forall\,z\in\{|z-z_0|< R\} .
$$

Substituting into the above and iterating $n$ times

$$
{}|u-u^*|<\frac{A(2M\rho)^n}{n!},\qquad |w-w^*|<\frac{A(2M\rho)^n}{n!} .
$$

For small enough $\rho$, as $n\to\infty$ we get $|u-u^*|=0$, $|w-w^*|=0$. This proves uniqueness of the solution. $\square$

Near an ordinary point the solution can be expanded as a Taylor series, and the coefficients of the first two terms are $c_0$, $c_1$.

**Example 3** Legendre equation

$$
(1-x^2)\frac{d^2y}{dx^2}-2x\frac{dy}{dx}+l(l+1)y=0,
$$

Find the solution in a neighborhood of $x=0$.

**Sol.** $x=0$ is an ordinary point. Let the solution be

$$
y=\sum_{k=0}^{\infty}c_kx^k ,
$$

$$
\begin{aligned} &\sum_{k=0}^{\infty}c_{k+2}(k+1)(k+2)x^k-x^2\sum_{k=0}^{\infty}c_kk(k-1)x^{k-2}-2x\sum_{k=0}^{\infty}c_k\,k\,x^{k-1}+l(l+1)\sum_{k=0}^{\infty}c_kx^k=0\\ \Rightarrow\ &(k+1)(k+2)c_{k+2}-k(k-1)c_k-2kc_k+l(l+1)c_k=0\\ \Rightarrow\ &(k+2)(k+1)c_{k+2}-\big[k(k+1)-l(l+1)\big]c_k=0 . \end{aligned}
$$

We get the recurrence relation

$$
c_{k+2}=\frac{(k-l)(k+l+1)}{(k+2)(k+1)}c_k .
$$

$$
\begin{aligned} c_{2n}&=\frac{(2n-l-2)(2n+l-1)}{2n(2n-1)}c_{2n-2} =\frac{(2n-l-2)(2n+l-1)}{2n(2n-1)}\frac{(2n-l-4)(2n+l-3)}{(2n-2)(2n-3)}c_{2n-4}=\cdots\\ &=\frac{c_0}{(2n)!}(2n-l-2)(2n-l-4)\cdots(-l)\times(2n+l-1)(2n+l-3)\cdots(l+1) . \end{aligned}
$$

Introduce the $\Gamma$ function

$$
\Gamma(z+1)=z\Gamma(z),\qquad \Gamma(z+n+1)=(z+n)(z+n-1)\cdots(z+1)z\Gamma(z) .
$$

Simplify using the $\Gamma$ function

$$
\begin{aligned} c_{2n}&=\frac{c_02^{2n}}{(2n)!}\Big(n-\frac l2-1\Big)\Big(n-\frac l2-2\Big)\cdots\Big(-\frac l2\Big) \times\Big(n+\frac{l+1}2-1\Big)\Big(n+\frac{l+1}2-2\Big)\cdots\Big(\frac{l+1}2\Big)\\ &=\frac{c_02^{2n}}{(2n)!}\frac{\Gamma(n-\frac l2)}{\Gamma(-\frac l2)}\frac{\Gamma(n+\frac{l+1}2)}{\Gamma(\frac{l+1}2)} . \end{aligned}
$$

Odd-term coefficients:

$$
\begin{aligned} c_{2n+1}&=\frac{(2n-l-1)(2n+l)}{(2n+1)(2n)}c_{2n-1} =\frac{(2n-l-1)(2n+l)}{(2n+1)(2n)}\frac{(2n-l-3)(2n+l-2)}{(2n-1)(2n-2)}c_{2n-3}=\cdots\\ &=\frac{c_12^{2n}}{(2n+1)!}\Big(n-\frac{l-1}2-1\Big)\Big(n-\frac{l-1}2-2\Big)\cdots\Big(-\frac{l-1}2\Big)\\ &\qquad\times\Big(n+\frac l2\Big)\Big(n+\frac l2-1\Big)\cdots\Big(1+\frac l2\Big)\\ &=\frac{c_12^{2n}}{(2n+1)!}\frac{\Gamma(n-\frac{l-1}2)}{\Gamma(-\frac{l-1}2)}\frac{\Gamma(n+1+\frac l2)}{\Gamma(1+\frac l2)} . \end{aligned}
$$

then the solution of the Legendre equation is

$$
y(x)=c_0y_1(x)+c_1y_2(x),
$$

where $c_0$, $c_1$ are constants,

$$
\begin{aligned} y_1&=\sum_{n=0}^{\infty}\frac{c_{2n}}{c_0}x^{2n}=\sum_{n=0}^{\infty}\frac{2^{2n}}{(2n)!}\frac{\Gamma(n-\frac l2)}{\Gamma(-\frac l2)}\frac{\Gamma(n+\frac{l+1}2)}{\Gamma(\frac{l+1}2)}x^{2n},\\ y_2&=\sum_{n=0}^{\infty}\frac{2^{2n}}{(2n+1)!}\frac{\Gamma(n-\frac{l-1}2)}{\Gamma(-\frac{l-1}2)}\frac{\Gamma(n+1+\frac l2)}{\Gamma(1+\frac l2)}x^{2n+1} . \end{aligned}
$$

Obviously $y_1$, $y_2$ are linearly independent.

It is easy to show that if $y(x)$ is a Legendre solution, then $y(-x)$ is also one. By the superposition property of linear homogeneous equations

$$
\Rightarrow\quad y_1(x)=\frac12\big[y(x)+y(-x)\big]\ \ \text{even solution},\qquad y_2(x)=\frac12\big[y(x)-y(-x)\big]\ \ \text{odd solution}.
$$

$\Downarrow$

The Legendre equation has spatial reflection symmetry (parity conservation)  
$\Downarrow$  
An equation with spatial reflection symmetry has odd and even solutions.

In general the coefficient recurrence involves $c_{k+1}$, $c_k$, $c_{k-1}$, or even more, so $c_k$ generally depends on $c_0$, $c_1$:

$$
c_{k+1}=\sum_{l=0}^{k}d_l(k)c_l=A(k)c_0+B(k)c_1 .
$$

General form of the solution:

$$
w(z)=\sum_{n=0}^{\infty}c_n(z-z_0)^n=\sum_{n=0}^{\infty}\big[A(n)c_0+B(n)c_1\big](z-z_0)^n =c_0\sum_{n=0}^{\infty}A(n)(z-z_0)^n+c_1\sum_{n=0}^{\infty}B(n)(z-z_0)^n .
$$

**Another way to prove the theorem: consider the solution near $z_0$.** Without loss of generality let $z_0=0$,

$$
p(z)=\sum_{n=0}^{\infty}p_nz^n,\qquad q(z)=\sum_{n=0}^{\infty}q_nz^n .
$$

If the solution is $w(z)=\sum_{n=0}^{\infty}c_nz^n$,

$$
\begin{aligned} \Rightarrow\ &\sum_{n=0}^{\infty}c_nn(n-1)z^{n-2}+\sum_{k=0}^{\infty}p_kz^k\sum_{l=0}^{\infty}c_l\,l\,z^{l-1}+\sum_{k=0}^{\infty}q_kz^k\sum_{l=0}^{\infty}c_lz^l=0\\ \Rightarrow\ &\sum_{n=0}^{\infty}c_{n+2}(n+2)(n+1)z^n+\sum_{n=0}^{\infty}z^n\Big(\sum_{k=0}^{n}p_{n-k}c_{k+1}(k+1)\Big)+\sum_{n=0}^{\infty}z^n\Big(\sum_{k=0}^{n}q_{n-k}c_k\Big)=0, \end{aligned}
$$

we get

$$
c_{n+2}=-\frac{\sum_{k=0}^{n}\big[p_{n-k}c_{k+1}(k+1)+q_{n-k}c_k\big]}{(n+2)(n+1)} .
$$

**Q: What is the radius of convergence?**

If $p(z)$, $q(z)$ converge in $|z|< R$, there must exist $M>1$ s.t.

$$
{}|p_k|<\frac{M}{R^{k+1}},\qquad |q_k|<\frac{M}{R^{k+2}} .
$$

Take a sufficiently large positive real number $m$ s.t. $|c_0|< m$, $|c_1|<\dfrac{mM}{R}$. Then from the recurrence relation

$$
{}|c_2|<\frac{m(M+1)M}{2R^2}<\frac{mM^2}{R^2} .
$$

Mathematical induction shows

$$
{}|c_k|<\frac{mM^k}{R^k},
$$

then the series converges at least in $|z-z_0|< R/M$.

Figure note: the power-series method gives the solution of the equation in a certain region; the solutions in different regions are analytic continuations of one another, so the solution in other regions can be obtained from that in one region by analytic continuation.

Solutions in different regions are analytic continuations of one another.

**Example 4** 1.3.2　 If $w_1$ is a solution of

$$
w''+p(z)w'+q(z)w=0
$$

analytic in $G_1$, and if $\tilde w_1$ is the analytic continuation of $w_1$ into $G_2$, i.e. for $\forall\,z\in G_1\cap G_2$ we have $\tilde w_1(z)=w_1(z)$, then $\tilde w_1$ is also a solution of the equation.

*Proof.* Let $g(z)=\tilde w_1''+p\tilde w_1'+q\tilde w_1$; then $g(z)$ is analytic in $G_2$. Because $w_1$ is a solution of the equation in $G_1$ and $w_1\equiv\tilde w_1$ for $\forall\,z\in G_1\cap G_2$, we have

$$
\tilde w_1''+p\tilde w_1'+q\tilde w_1=0,\qquad\forall\,z\in G_1\cap G_2,
$$

then for $\forall\,z\in G_1\cap G_2$ we have $g\equiv0$. By the uniqueness of analytic functions, in $G_2$ $g$ can only be $g\equiv0$. $\square$

**Example 5** 1.3.3　 $w_1$, $w_2$ are two linearly independent solutions of the equation (in $G_1$), and $\tilde w_1$, $\tilde w_2$ are the analytic continuations of $w_1$, $w_2$ into $G_2$. One can show that $\tilde w_1$, $\tilde w_2$ are also linearly independent.

*Proof.* **Wronskian**

$$
\Delta[w_1,w_2]=\begin{vmatrix}w_1&w_2\\ w_1'&w_2'\end{vmatrix}\neq0,\qquad\forall\,z\in G_1 .
$$

if

$$
\Delta[\tilde w_1,\tilde w_2]=\begin{vmatrix}\tilde w_1&\tilde w_2\\ \tilde w_1'&\tilde w_2'\end{vmatrix}=g(z),\qquad z\in G_2,
$$

$g$ is analytic in $G_2$. Since for $z\in G_1\cap G_2$ we have $\tilde w_1\equiv w_1$, $\tilde w_2\equiv w_2$, then $g(z)\neq0$, $\forall\,z\in G_1\cap G_2$; then $g(z)\neq0$, $\forall\,z\in G_2$ (uniqueness of analytic functions). $\square$

## 2.1　Solutions in the Neighborhood of a Regular Singular Point

> **【Thm 2.1.1】**
>
> If $z_0$ is a singular point of $w''+p(z)w'+q(z)w=0$, then in the annulus where $p(z)$, $q(z)$ are both analytic, $0<|z-z_0|< R$, the two linearly independent solutions are
> 
> $$w_1(z)=(z-z_0)^{\rho_1}\sum_{k=-\infty}^{+\infty}c_k(z-z_0)^k,$$
> 
> $$w_2(z)=g\,w_1(z)\ln(z-z_0)+(z-z_0)^{\rho_2}\sum_{k=-\infty}^{+\infty}d_k(z-z_0)^k,$$
>
> $\rho_1$, $\rho_2$, $g$ are all constants.
>

Substituting the solution $\Longrightarrow$ a recurrence; no general expression for the coefficients can be obtained, because in general there are terms from $-\infty\sim+\infty$.

If there are only finitely many negative powers, one can always adjust $\rho_1$, $\rho_2$ so that the series has no negative powers; then by repeated recursion $\Rightarrow$ a general expression for the coefficients:

$$
w_1(z)=(z-z_0)^{\rho_1}\sum_{k={0}}^{+\infty}c_k(z-z_0)^k,
$$

$$
w_2(z)=g\,w_1(z)\ln(z-z_0)+(z-z_0)^{\rho_2}\sum_{k={0}}^{+\infty}d_k(z-z_0)^k .
$$

$\rho$ should be determined first. **Regular solution**.

- $g\neq0$: $w_2$ has an extra logarithmic term, so the two solutions must be solved for separately;

- $g=0$: $w_2$ and $w_1$ have the same form.

> **【Thm】**
>
> Near the singular point $z_0$, in $0<|z-z_0|< R$, the equation has a **regular solution**
> 
> $$w_1(z)=(z-z_0)^{\rho_1}\sum_{k=0}^{+\infty}c_k(z-z_0)^k\quad(c_0\neq0),$$
> 
> $$w_2(z)=g\,w_1(z)\ln(z-z_0)+(z-z_0)^{\rho_2}\sum_{k=0}^{+\infty}d_k(z-z_0)^k\quad(g\text{ or }d_0\neq0)$$
>
> if and only if $z_0$ is a pole of order at most one of $p(z)$ and a pole of order at most two of $q(z)$.
>

> **【Def 2.1.1 (Regular singular point & indices of the equation)】**
>
> $z_0$ is a **regular singular point** of the equation $\iff$ $\begin{cases}p(z)\ \text{pole of order at most one}\\ q(z)\ \text{pole of order at most two}\end{cases}$ $\iff$ $(z-z_0)p(z)$ & $(z-z_0)^2q(z)$ are analytic at $z_0$.  
> At the same time $\rho_1$, $\rho_2$ are the **indices** (indicial exponents) of the regular solutions.

Example: $z=0$, $z=1$ are both regular singular points of the hypergeometric equation

$$
z(1-z)w''(z)+\big[\gamma-(1+\alpha+\beta)z\big]w'(z)-\alpha\beta w(z)=0
$$

; $z=\pm1$ are both regular singular points of the Legendre equation.

**Q: Is $\infty$ a regular singular point?**

Review: $z=\frac1t$ $\to$ the coefficients become $\frac2t-\frac1{t^2}p(\frac1t)$ and $\frac1{t^4}q(\frac1t)$. Necessary and sufficient condition:

$$
2-\frac1tp\Big(\frac1t\Big)\quad\text{and}\quad\frac1{t^2}q\Big(\frac1t\Big)\quad\text{at } t=0 \text{ analytic},
$$

that is, $z=\infty$ is a singular point before the transformation & $zp(z)$, $z^2q(z)$ are analytic at $\infty$. It is easy to see that $\infty$ is a regular singular point of both the hypergeometric and Legendre equations.

**Q: How do we find the solution near a regular singular point?**

A:

1.  Substitute the regular solutions $w_1$, $w_2$ into the equation;

2.  Compare coefficients to get the indices & the recurrence relation;

3.  Obtain the general expression for the coefficients.

In practice: first substitute $w_1(z)$ $\to$ two solutions $\to$ Solved! If only one solution comes out (e.g. $\rho_1=\rho_2$) $\to$ substitute the form of $w_2(z)$ and solve.

$w_1$, $w_2$ satisfy

$$
\begin{aligned} &\frac{d^2w_1}{dz^2}+p(z)\frac{dw_1}{dz}+q(z)w_1=0, \qquad(1)\\ &\frac{d^2w_2}{dz^2}+p(z)\frac{dw_2}{dz}+q(z)w_2=0 . \qquad(2) \end{aligned}
$$

Cross-multiply and subtract: $w_2\times(1)-w_1\times(2)$

$$
\Rightarrow\ w_1\frac{d^2w_2}{dz^2}-w_2\frac{d^2w_1}{dz^2}+p(z)\Big(w_1\frac{dw_2}{dz}-w_2\frac{dw_1}{dz}\Big)=0 .
$$

Since

$$
\frac{d}{dz}\Big(w_1\frac{dw_2}{dz}-w_2\frac{dw_1}{dz}\Big)=w_1\frac{d^2w_2}{dz^2}-w_2\frac{d^2w_1}{dz^2}\qquad\text{(two terms cancel!)}
$$

> **【Def (Wronskian)】**
> 
> $$\Delta(z)=\begin{vmatrix}w_1&w_2\\ w_1'&w_2'\end{vmatrix}=w_1w_2'-w_1'w_2 .$$
>
> The original equation becomes $\dfrac{d\Delta}{dz}+p(z)\Delta(z)=0$, i.e.
> 
> $$\Delta(z)=\Delta(z_0)\,e^{-\int_{z_0}^{z}p(z)\,dz} .$$
>

**Review (properties of the Wronskian)**

The solutions of the equation are linearly dependent $\iff$ $\Delta\equiv0$ (zero throughout the analytic domain) $\iff$ $\exists\,z_0\in G$ s.t. $\Delta(z_0)=0$ (zero at a single point).

$$
\Rightarrow\ w_1\frac{dw_2}{dz}-w_2\frac{dw_1}{dz}=A\,e^{-\int_{z_0}^{z}p(z)\,dz} .
$$

Using again

$$
\frac{d}{dz}\Big(\frac{w_2}{w_1}\Big)=\frac1{w_1}\frac{dw_2}{dz}-\frac{w_2}{w_1^2}\frac{dw_1}{dz},
$$

we get

$$
\frac{d}{dz}\Big(\frac{w_2}{w_1}\Big)=\frac1{w_1^2}A\,e^{-\int_{z_0}^{z}p(\zeta)\,d\zeta},
$$

that is,

$$
w_2(z)=w_1(z)\int^{z}\frac{A}{(w_1(z))^2}\,e^{-\int_{z_0}^{z}p(\zeta)\,d\zeta}\,dz .
$$

Figure note: $w_1$ is generally in series form, so the formula above is not convenient in practice; the practical way to get the second solution is still to substitute the regular-solution form into the equation and solve.

**Example 6** Legendre equation　 $(1-x^2)y''-2xy'+l(l+1)y=0$: the bounded solution near $x=1$.

**Sol.** Let

$$
y(x)=(x-1)^{\rho}\sum_{n=0}^{\infty}c_n(x-1)^n .
$$

Substitute into the equation:

$$
\begin{aligned} y'&=\rho(x-1)^{\rho-1}\sum_{n=0}^{\infty}c_n(x-1)^n+(x-1)^{\rho}\sum_{n=0}^{\infty}nc_n(x-1)^{n-1} =(x-1)^{\rho}\sum_{n=0}^{\infty}(\rho+n)c_n(x-1)^{n-1},\\ y''&=(x-1)^{\rho}\sum_{n=0}^{\infty}(\rho+n)(\rho+n-1)c_n(x-1)^{n-2} . \end{aligned}
$$

The equation becomes

$$
(1-x^2)\sum_{n=0}^{\infty}(n+\rho)(n+\rho-1)c_n(x-1)^{n-2}-2x\sum_{n=0}^{\infty}(n+\rho)c_n(x-1)^{n-1}+l(l+1)\sum_{n=0}^{\infty}c_n(x-1)^n=0,
$$

then

$$
\sum_{n=0}^{\infty}c_n\big[(n+\rho)(n+\rho+1)-l(l+1)\big](x-1)^{n+1}+2\sum_{n=0}^{\infty}c_n(n+\rho)^2(x-1)^n=0 .
$$

We get the **indicial equation** $\rho^2=0$ (the $n=0$ term of the second sum), and the recurrence relation

$$
c_n=-\frac{n(n-1)-l(l+1)}{2n^2}c_{n-1} .
$$

The solution of the indicial equation is $\rho_1=\rho_2=0$.

Figure note: the first solution of the Legendre equation in a neighborhood of $x=1$ is analytic in the disk $|x-1|<2$ and bounded at $x=1$; the second solution must contain a logarithmic term, has $x=1$ as a branch point, and diverges at $x=1$.

$$
\begin{aligned} c_n&=\frac{(l+n)(l+1-n)}{2n^2}c_{n-1}=\frac{(l+n)(l+1-n)}{2n^2}\frac{(l+n-1)(l+1-n+1)}{2(n-1)^2}c_{n-2}=\cdots\\ &=\frac1{2^n}\frac1{(n!)^2}(l+n)(l+n-1)\cdots(l+1)\,l\,(l-1)\cdots(l+1-n)\,c_0 =\frac1{2^n(n!)^2}\frac{\Gamma(l+n+1)}{\Gamma(l-n+1)}c_0 . \end{aligned}
$$

This is the first solution of the Legendre equation (the **Legendre function of the first kind** of degree $l$)

>
> $$P_l(x)=\sum_{n=0}^{\infty}\frac1{(n!)^2}\frac{\Gamma(l+n+1)}{\Gamma(l-n+1)}\Big(\frac{x-1}2\Big)^n .$$
>

To continue and find the second solution, set

$$
y_2(x)=g\,P_l(x)\ln(x-1)+\sum_{n=0}^{\infty}d_n(x-1)^n,
$$

Substitute and find $g$ and $\{d_n\}$.

Next we discuss how to find the solution of

$$
\frac{d^2w}{dz^2}+p(z)\frac{dw}{dz}+q(z)w=0
$$

in a neighborhood of a regular singular point in general, and when the second solution has no logarithmic term and when it does.

> **【Dis 1】**
>
> If the indices satisfy $\mathrm{Re}\,\rho_1\ge\mathrm{Re}\,\rho_2$, then for the logarithmic term in the second solution:
>
> when $\rho_1-\rho_2\neq$ a non-negative integer: it is certainly absent.
>
> $\rho_1-\rho_2=0$: it is certainly present.
>
> $\rho_1-\rho_2=$ a positive integer: it may be present.

Without loss of generality let $z=0$ be a regular singular point; the Laurent expansion in a neighborhood of $z=0$ is

$$
p(z)=\sum_{l=0}^{\infty}p_lz^{l-1},\qquad q(z)=\sum_{l=0}^{\infty}q_lz^{l-2},
$$

The first solution

$$
w(z)=z^{\rho}\sum_{k=0}^{\infty}c_kz^k .
$$

Substituting gives

$$
\begin{aligned} &\sum_{k=0}^{\infty}c_k(k+\rho)(k+\rho-1)z^{k+\rho-2}+\sum_{l=0}^{\infty}p_lz^{l-1}\cdot\sum_{k=0}^{\infty}c_k(k+\rho)z^{k+\rho-1}+\sum_{l=0}^{\infty}q_lz^{l-2}\cdot\sum_{k=0}^{\infty}c_kz^{k+\rho}=0\\ \Rightarrow\ &\sum_{k=0}^{\infty}z^k\Big[c_k(k+\rho)(k+\rho-1)+\sum_{l=0}^{k}c_{k-l}\big(p_l(k+\rho-l)+q_l\big)\Big]=0 . \end{aligned}
$$

Comparing the lowest powers gives

$$
c_0\big[\rho(\rho-1)+(p_0\rho+q_0)\big]=0,
$$

This is the indicial equation

> **【Indicial equation】**
> 
> $$\rho(\rho-1)+p_0\rho+q_0=0,\qquad \mathrm{Re}\,\rho_1\ge\mathrm{Re}\,\rho_2,\qquad p_0=\lim_{z\to0}zp(z),\quad q_0=\lim_{z\to0}z^2q(z) .$$
>

Comparing the coefficients of $z^n$ gives the recurrence relation

$$
\begin{aligned} &(n+\rho)(n+\rho-1)c_n+\sum_{l=0}^{n}\big(p_l(n+\rho-l)+q_l\big)c_{n-l}=0\\ =\ &\big[(n+\rho)(n+\rho-1)+(n+\rho)p_0+q_0\big]c_n+\sum_{l=1}^{n}\big(p_l(n+\rho-l)+q_l\big)c_{n-l}\\ \Rightarrow\ &c_n=-\frac{\sum_{l=1}^{n}\big(p_l(n+\rho-l)+q_l\big)c_{n-l}}{(n+\rho)(n+\rho-1)+(n+\rho)p_0+q_0} . \end{aligned}
$$

The expression contains $\rho$; substituting $\rho=\rho_1$ gives the first solution, and then substituting $\rho=\rho_2$ gives $w_2(z)$.

- when $\rho_1-\rho_2\neq$ an integer, we get two linearly independent particular solutions;

- when $\rho_1=\rho_2$, the second solution must contain a logarithmic term, otherwise it would be linearly dependent;

- when $\rho_1-\rho_2=$ a positive integer $m$, consider, among the coefficients $\{c_n^{(2)}\}$, the term $c_m^{(2)}$:

$$
c_m^{(2)}=-\frac{\sum_{l=1}^{m}\big(p_l(m+\rho_2-l)+q_l\big)c_{m-l}^{(2)}}{(m+\rho_2)(m+\rho_2-1)+p_0(m+\rho_2)+q_0} .
$$

$\rho_2+m=\rho_1$; look at the denominator of the expression above, namely

$$
(m+\rho_2)(m+\rho_2-1)+p_0(m+\rho_2)+q_0=\rho_1(\rho_1-1)+p_0\rho_1+q_0=0 .
$$

Hence

1.  when $\sum_{l=1}^{m}\big(p_l(\rho_1-l)+q_l\big)c_{m-l}^{(2)}\neq0$, $c_m^{(2)}$ has no solution;

2.  when $\sum_{l=1}^{m}\big(p_l(\rho_1-l)+q_l\big)c_{m-l}^{(2)}=0$, $c_m^{(2)}$ is arbitrary.

In case 1 the second solution necessarily has a logarithmic term; in case 2 the second solution has no logarithmic term, and we may take $c_m=0$. If we take $c_m\neq0$, the solution contains a linear combination of $c_0$ and $c_m$, which can be split into a $c_0$ part and a $c_m$ part, and the part containing $c_m$ is dependent on $w_1$.

## 2.2　Solutions of the Bessel Equation

**Bessel equation**

$$
\frac{d^2w}{dz^2}+\frac1z\frac{dw}{dz}+\Big(1-\frac{\nu^2}{z^2}\Big)w=0,
$$

$\nu$ is a constant, $\mathrm{Re}\,\nu\ge0$. $z=0$ is a regular singular point of the equation, and $z=\infty$ is an irregular singular point.

Discuss the solution for $|z|>0$

$$
w(z)=z^{\rho}\sum_{k=0}^{\infty}c_kz^k,\qquad c_0\neq0 .
$$

Substituting gives:

$$
\sum_{k=0}^{\infty}\big[c_k(k+\rho)(k+\rho-1)+c_k(k+\rho)-\nu^2c_k\big]z^{k+\rho-2}+\sum_{k=0}^{\infty}c_kz^{k+\rho}=0 .
$$

The coefficient of the lowest power ($c_0\neq0$) $\Rightarrow$ $\rho^2-\nu^2=0$, the indicial equation. Take $\rho_1=\nu$, $\rho_2=-\nu$. Since $\mathrm{Re}\,\nu\ge0$, $\mathrm{Re}\,\rho_1\ge\mathrm{Re}\,\rho_2$.

Now look at the coefficient of $z^1$

$$
c_1\big((\rho+1)^2-\nu^2\big)=0,\qquad\text{i.e.}\quad c_1(2\rho+1)=0 .
$$

$c_1=0$ if $\rho\neq-\frac12$; $c_1$ is arbitrary if $\rho=-\frac12$ (it can still be taken to be 0).

From the recurrence relation for the coefficient of $z^n$

$$
c_n\big[(\rho+n)^2-\nu^2\big]+c_{n-2}=0,\qquad\text{i.e.}\quad c_n=-\frac{1}{n(n+2\rho)}c_{n-2} .
$$

Even-term coefficients:

$$
\begin{aligned} c_{2n}&=-\frac{1}{2n(2n+2\rho)}c_{2n-2}=\Big(-\frac{1}{2n(2n+2\rho)}\Big)\Big(-\frac{1}{(2n-2)(2n-2+2\rho)}\Big)c_{2n-4}\\ &=\cdots=\frac{(-1)^n}{n!}\frac{1}{(\rho+1)_n}\frac{1}{2^{2n}}c_0, \end{aligned}
$$

$$
(\rho+1)_n=(\rho+1)(\rho+2)\cdots(\rho+n)=\frac{\Gamma(\rho+n+1)}{\Gamma(\rho+1)},
$$

we get

$$
c_{2n}=\frac{(-1)^n\,\Gamma(\rho+1)}{n!\,\Gamma(\rho+n+1)}\frac{c_0}{2^{2n}} .
$$

Odd-term coefficients:

$$
\begin{aligned} c_{2n+1}&=\Big(-\frac{1}{(2n+1)(2n+1+2\rho)}\Big)\Big(-\frac{1}{(2n-1)(2n-1+2\rho)}\Big)\cdots\Big(-\frac{1}{3\cdot(2\rho+3)}\Big)c_1\\ &=\frac{(-1)^n}{2^{2n}}\cdot\frac{1}{(3/2)_n}\frac{1}{(\rho+\frac32)_n}c_1=0 . \end{aligned}
$$

Substituting $\rho_1=\nu$ gives

$$
w_1(z)=c_0z^{\nu}\sum_{k=0}^{\infty}\frac{(-1)^k}{k!\,(\nu+1)_k}\Big(\frac z2\Big)^{2k} .
$$

Take $c_0=\dfrac{1}{2^{\nu}\Gamma(\nu+1)}$, then

> **【Bessel function of order $\nu$】**
> 
> $$J_\nu(z)=\sum_{k=0}^{\infty}\frac{(-1)^k}{k!\,\Gamma(k+\nu+1)}\Big(\frac z2\Big)^{2k+\nu} .$$
>

Substituting $\rho_2=-\nu$ gives

$$
w_2(z)=c_0z^{-\nu}\sum_{k=0}^{\infty}\frac{(-1)^k}{k!\,(-\nu+1)_k}\Big(\frac z2\Big)^{2k} .
$$

For $\nu\neq$ a positive integer, $c_0=2^{\nu}/\Gamma(-\nu+1)$, giving

$$
J_{-\nu}(z)=\sum_{k=0}^{\infty}\frac{(-1)^k}{k!\,\Gamma(k-\nu+1)}\Big(\frac z2\Big)^{2k-\nu} .
$$

So for $\rho\neq-\frac12$ the solutions are $J_\nu(z)$, $J_{-\nu}(z)$.

Now discuss the case $\rho=-\frac12$ ($\nu=\frac12$, $\rho_2=-\frac12$). If $c_1\neq0$, we have

$$
c_{2n+1}=\frac{(-1)^n}{(3/2)_n(1)_n}\frac{1}{2^{2n}}c_1=\frac{(-1)^n}{(3/2)_n\,n!}\frac{1}{2^{2n}}c_1 ,
$$

we have

$$
z^{-1/2}\sum_{n=0}^{\infty}c_{2n+1}z^{2n+1}=c_1\sum_{n=0}^{\infty}\frac{\sqrt2\,\Gamma(\frac32)(-1)^n}{n!\,\Gamma(n+3/2)}\Big(\frac z2\Big)^{2n+\frac12} =c_1\sqrt{\frac\pi2}\,J_{1/2}(z),
$$

that is, it merely adds the first solution on top of $w_2(z)$.

**Q: Have we finished solving the Bessel equation?**

For $\nu\neq$ an integer we are done: $J_\nu(x)$ and $J_{-\nu}(x)$ are two linearly independent solutions.

For $\nu=0$, $J_\nu$ and $J_{-\nu}$ are the same solution,

$$
J_0(x)=\sum_{k=0}^{\infty}\frac{(-1)^k}{(k!)^2}\Big(\frac x2\Big)^{2k},
$$

which shows the second solution must contain a logarithmic term, i.e.

$$
y_2(x)=g\,J_0(x)\ln x+\sum_{k=0}^{\infty}d_kx^k,\qquad g\neq0 .
$$

For $\nu=n$, $n=1,2,3$ they are still the same solution:

$$
J_{-n}(x)=\sum_{k=0}^{\infty}\frac{(-1)^k}{k!\,\Gamma(k-n+1)}\Big(\frac x2\Big)^{2k-n},
$$

The coefficients of the terms $k=0,1,\cdots,n-1$ are all 0. Let $k-n=l$; then

$$
J_{-n}=\sum_{l=0}^{\infty}\frac{(-1)^{n+l}}{(n+l)!\,\Gamma(l+1)}\Big(\frac x2\Big)^{2l+n} =(-1)^n\sum_{l=0}^{\infty}\frac{(-1)^l}{l!\,\Gamma(n+l+1)}\Big(\frac x2\Big)^{2l+n}=(-1)^nJ_n,
$$

so they are linearly dependent.

In the series method we originally stipulated that the first coefficient of the series solution is nonzero; when deriving $J_{-\nu}(x)$ ($\nu=1,2,3,\cdots$) we took $c_0=2^{\nu}/\Gamma(1-\nu)$. If we drop this stipulation, then in the series for $y_2(x)$, $k=0,1,2,\cdots$

but the coefficients inevitably become infinite starting from $k=n$. From

$$
c_{2k}=-\frac{1}{k(k-\nu)}\frac{1}{2^2}c_{2k-2},
$$

when $\nu=n$, $c_{2n}$ is obviously meaningless, so the later terms lose meaning too, and the second solution must contain a logarithmic term

$$
y_2(x)=g\,J_n(x)\ln x+\sum_{k=0}^{\infty}d_kx^{k-n},\qquad g\neq0 .
$$

> **【Summary】**
>
> For $\nu\neq$ a non-negative integer, the solutions of the Bessel equation are $J_\nu$ and $J_{-\nu}$;  
> for $\nu=0,1,2,\cdots$, the solutions are $J_\nu$ and the one containing a logarithmic term,
> 
> $$y_2(x)=g\,J_n(x)\ln x+\sum_{k=0}^{\infty}d_kx^{k-n},\qquad g\neq0 .$$
>

**Another method for the second solution of the Bessel equation**

First compute the Wronskian of $J_\nu(z)$ and $J_{-\nu}(z)$

$$
\Delta[J_\nu(z),J_{-\nu}(z)]=\begin{vmatrix}J_\nu(z)&J_{-\nu}(z)\\ J_\nu'(z)&J_{-\nu}'(z)\end{vmatrix} =A\exp\Big[-\int^{z}\frac{d\zeta}{\zeta}\Big]=\frac Az .
$$

($A\exp[\cdots]$ is $\Delta(z_0)\exp\big[-\int^{z}p(\zeta)\,d\zeta\big]$)

To fix the integration constant $A$,

$$
\Delta[J_\nu(z),J_{-\nu}(z)]=J_\nu(z)J_{-\nu}'(z)-J_{-\nu}(z)J_\nu'(z),
$$

it suffices to find the coefficient of the $z^{-1}$ term. Using

$$
J_\nu(z)=\sum_{k=0}^{\infty}\frac{(-1)^k}{k!\,\Gamma(k+\nu+1)}(z/2)^{2k+\nu},\qquad J_{-\nu}(z)=\sum_{k=0}^{\infty}\frac{(-1)^k}{k!\,\Gamma(k-\nu+1)}(z/2)^{2k-\nu},
$$

we get

$$
\begin{aligned} A&=\frac{-\nu}{\Gamma(\nu+1)\Gamma(-\nu+1)}-\frac{\nu}{\Gamma(\nu+1)\Gamma(-\nu+1)}\\ &=-\frac{2\nu}{\Gamma(1+\nu)\Gamma(1-\nu)}=-\frac{2}{\Gamma(\nu)\Gamma(1-\nu)}=-\frac2\pi\sin\pi\nu, \end{aligned}
$$

$$
\Rightarrow\ \Delta(z)=-\frac{2}{\pi z}\sin\pi\nu .
$$

When $\nu=n$, $n=0,1,2,\cdots$, $J_\nu$ and $J_{-\nu}$ are linearly dependent. Take

$$
w_2(z)=\frac{c\,J_\nu(z)-J_{-\nu}(z)}{\sin\pi\nu},
$$

then $\Delta[J_\nu,w_2]=\dfrac{2}{\pi z}$. To make $w_2(z)$ well defined, note that $J_{-n}(z)=(-1)^nJ_n(z)$ and $(-1)^n=\cos\pi n$; taking $c=\cos\pi\nu$ suffices

> **【Def 2.2.1 (Neumann function of order $\nu$)】**
> 
> $$N_\nu(z)=\frac{\cos\pi\nu\,J_\nu(z)-J_{-\nu}(z)}{\sin\pi\nu} .$$
>

When $\nu=n$, $n=0,1,2,\cdots$, take the limit by L'Hôpital's rule:

$$
\begin{aligned} N_n(z)&=\lim_{\nu\to n}N_\nu(z)=\lim_{\nu\to n}\frac{\cos\nu\pi\,J_\nu(z)-J_{-\nu}(z)}{\sin\nu\pi} =\frac{-\pi\sin\nu\pi\,J_\nu(z)+\cos\nu\pi\,\frac{\partial J_\nu(z)}{\partial\nu}-\frac{\partial J_{-\nu}(z)}{\partial\nu}}{\pi\cos\nu\pi}\\ &=\frac1\pi\Big[\frac{\partial J_\nu(z)}{\partial\nu}-(-1)^n\frac{\partial J_{-\nu}(z)}{\partial\nu}\Big]_{\nu=n} . \end{aligned}
$$

Substituting the $\frac{\partial J_{\pm\nu}}{\partial\nu}$ given at the end of this page:

$$
\begin{aligned} &=\frac1\pi\Big\{J_\nu(z)\ln\frac z2-\sum_{k=0}^{\infty}\frac{(-1)^k}{k!}\frac{\psi(k+\nu+1)}{\Gamma(k+\nu+1)}\Big(\frac z2\Big)^{2k+\nu}\\ &\qquad+(-1)^nJ_{-\nu}(z)\ln\frac z2-(-1)^{n}\sum_{k=0}^{\infty}\frac{(-1)^k}{k!}\frac{\psi(k-\nu+1)}{\Gamma(k-\nu+1)}\Big(\frac z2\Big)^{2k-\nu}\Big\}_{\nu=n}\\ &=\frac2\pi J_n(z)\ln\frac z2-\frac1\pi\sum_{k=0}^{\infty}\frac{(-1)^k}{k!}\frac{\psi(k+n+1)}{\Gamma(k+n+1)}\Big(\frac z2\Big)^{2k+n}\\ &\qquad-\frac1\pi\sum_{k=0}^{\infty}\frac{(-1)^k}{(k+n)!}\frac{\psi(k+1)}{\Gamma(k+1)}\Big(\frac z2\Big)^{2k+n}+(k\le n-1\ \text{terms}) \end{aligned}
$$

> **【Neumann function of order $n$】**
> 
> $$\begin{aligned} N_n(z)=\ &\frac2\pi J_n(z)\ln\frac z2-\frac1\pi\sum_{k=0}^{n-1}\frac{(n-k-1)!}{k!}\Big(\frac z2\Big)^{2k-n}\\ &-\frac1\pi\sum_{k=0}^{\infty}\frac{(-1)^k}{k!\,(n+k)!}\big[\psi(n+k+1)+\psi(k+1)\big]\Big(\frac z2\Big)^{2k+n} . \end{aligned}$$
>

where we have used

$$
J_\nu(z)=\sum_{k=0}^{\infty}\frac{(-1)^k}{k!\,\Gamma(k+\nu+1)}\Big(\frac z2\Big)^{2k+\nu},
$$

$$
\begin{aligned} \frac{\partial J_\nu(z)}{\partial\nu}&=J_\nu(z)\ln\frac z2+\sum_{k=0}^{\infty}\frac{(-1)^k}{k!}\Big(\frac z2\Big)^{2k+\nu}\frac{\partial}{\partial\nu}\Big(\frac{1}{\Gamma(k+\nu+1)}\Big)\\ &=J_\nu(z)\ln\frac z2-\sum_{k=0}^{\infty}\frac{(-1)^k}{k!}\frac{\psi(k+\nu+1)}{\Gamma(k+\nu+1)}\Big(\frac z2\Big)^{2k+\nu},\\ \frac{\partial J_{-\nu}(z)}{\partial\nu}&=-J_{-\nu}(z)\ln\frac z2+\sum_{k=0}^{\infty}\frac{(-1)^k}{k!}\frac{\psi(k-\nu+1)}{\Gamma(k-\nu+1)}\Big(\frac z2\Big)^{2k-\nu} . \end{aligned}
$$

Below we take the second solution of the Bessel equation for $\nu=0$ as an example. In this case

$$
\frac{d^2w}{dz^2}+\frac1z\frac{dw}{dz}+w=0,
$$

the second solution has the form

$$
\begin{aligned} w_2(z)&=g\ln z\,J_0(z)+\sum_{k=0}^{\infty}d_kz^k =g\ln z\sum_{k=0}^{\infty}\frac{(-1)^k}{k!}\frac{1}{\Gamma(k+1)}\Big(\frac z2\Big)^{2k}+\sum_{k=0}^{\infty}d_kz^k\\ &=g\ln z\sum_{k=0}^{\infty}\frac{(-1)^k}{(k!)^2}\Big(\frac z2\Big)^{2k}+\sum_{k=0}^{\infty}d_kz^k . \end{aligned}
$$

Substitute into the equation

$$
\begin{aligned} w_2'(z)&=g\sum_{k=0}^{\infty}\frac{(-1)^k}{(k!)^2}\frac12\Big(\frac z2\Big)^{2k-1} +g\ln z\sum_{k=0}^{\infty}\frac{(-1)^k}{(k!)^2}\,k\Big(\frac z2\Big)^{2k-1}+\sum_{k=0}^{\infty}kd_kz^{k-1},\\ w_2''(z)&=g\sum_{k=0}^{\infty}\frac{(-1)^k}{(k!)^2}\frac{1}{2^2}(2k-1)\Big(\frac z2\Big)^{2k-2} +g\sum_{k=0}^{\infty}\frac{(-1)^k}{(k!)^2}\frac k2\Big(\frac z2\Big)^{2k-2}\\ &\quad+g\ln z\sum_{k=0}^{\infty}\frac{(-1)^k}{(k!)^2}\,k\,\frac{2k-1}{2}\Big(\frac z2\Big)^{2k-2} +\sum_{k=0}^{\infty}k(k-1)d_kz^{k-2}, \end{aligned}
$$

$$
\begin{aligned} \Rightarrow\ &g\sum_{k=0}^{\infty}\frac{(-1)^k}{(k!)^2}\frac{1}{2^2}(2k-1)\Big(\frac z2\Big)^{2k-2} +g\sum_{k=0}^{\infty}\frac{(-1)^k}{(k!)^2}\frac k2\Big(\frac z2\Big)^{2k-2} +g\ln z\sum_{k=0}^{\infty}\frac{(-1)^k}{(k!)^2}\,k\,\frac{2k-1}{2}\Big(\frac z2\Big)^{2k-2}\\ &+\sum_{k=0}^{\infty}k(k-1)d_kz^{k-2} +g\sum_{k=0}^{\infty}\frac{(-1)^k}{(k!)^2}\frac1{2^2}\Big(\frac z2\Big)^{2k-2} +g\ln z\sum_{k=0}^{\infty}\frac{(-1)^k}{(k!)^2}\frac k2\Big(\frac z2\Big)^{2k-2} +\sum_{k=0}^{\infty}kd_kz^{k-2}\\ &+g\ln z\sum_{k=0}^{\infty}\frac{(-1)^k}{(k!)^2}\Big(\frac z2\Big)^{2k}+\sum_{k=0}^{\infty}d_kz^k=0 \end{aligned}
$$

$$
\Rightarrow\ \frac{2g}{z}J_0'(z)+\frac{d_1}{z}+\sum_{k=0}^{\infty}\big(d_{k+2}(k+2)^2+d_k\big)z^k=0
$$

$\Rightarrow$ $d_0$ is arbitrary, $d_1=0$ and all odd-order coefficients are 0, and

$$
d_{2k+2}(2k+2)^2=\frac{(-1)^k}{k!\,(k+1)!}\frac{1}{2^{2k}}\,g-d_{2k} .
$$

Without loss of generality let $d_0=g$; then $d_2=0$, $d_4=-g/128$, $\cdots$

## 2.3　Origin of the Regular Solutions

Without loss of generality let $z=0$ be a **regular singular point** of the equation; then

$$
p(z)=\frac{p_0}{z}+\cdots,\qquad q(z)=\frac{q_0}{z^2}+\cdots .
$$

As $z\to0$, only the $p_0/z$ and $q_0/z^2$ terms are dominant

$$
\Rightarrow\ \frac{d^2w}{dz^2}+\frac{p_0}{z}\frac{dw}{dz}+\frac{q_0}{z^2}w=0 .
$$

This is the **Euler equation**; its solutions have the form $z^\rho$ and satisfy the parameter equation

$$
\rho(\rho-1)+p_0\rho+q_0=0 .
$$

When $\rho_1=\rho_2=\rho$, the second solution is taken as $w_2=z^\rho\ln z$.

## 2.4　The Frobenius Method

**Frobenius method**: a method going from the first solution to the second.

Without loss of generality let $z=0$ be a regular singular point of $w''+pw'+qw=0$. Define the operator

$$
L[w]=z^2w''+z(zp)w'+(z^2q)w,
$$

($L[w]=(\text{LHS})\times z^2$; the first term of $zp$ is $p_0$, and the first term of $z^2q$ is $q_0$). $z=0$ is a regular singular point, so the coefficients of $L[w]$ are analytic in a neighborhood of $z=0$. Substituting

$$
w(z)=\sum_{n=0}^{\infty}c_nz^{n+\rho}
$$

into the equation gives

$$
w''=\sum_{n=0}^{\infty}(n+\rho)(n+\rho-1)c_nz^{n+\rho-2},\qquad w'=\sum_{n=0}^{\infty}(n+\rho)c_nz^{n+\rho-1},
$$

$$
\begin{aligned} L[w]&=\sum_{n=0}^{\infty}(n+\rho)(n+\rho-1)c_nz^{n+\rho} +\Big(\sum_{k=0}^{\infty}p_kz^k\Big)\Big(\sum_{l=0}^{\infty}(l+\rho)c_lz^{l+\rho}\Big) +\Big(\sum_{k=0}^{\infty}q_kz^k\Big)\Big(\sum_{l=0}^{\infty}c_lz^{l+\rho}\Big)\\ &=\sum_{n=0}^{\infty}(n+\rho)(n+\rho-1)c_nz^{n+\rho} +\sum_{n=0}^{\infty}z^{n+\rho}\Big(\sum_{k=0}^{n}p_k(n-k+\rho)c_{n-k}\Big) +\sum_{n=0}^{\infty}z^{n+\rho}\Big(\sum_{k=0}^{n}q_kc_{n-k}\Big) . \end{aligned}
$$

Let

$$
f_0(x)=x(x-1)+p_0x+q_0\ \ \text{(coefficient of }c_n\text{)},\qquad f_k(x)=p_k(x-k)+q_k .
$$

$$
\Rightarrow\ L[w]=z^\rho\Big\{\sum_{n=1}^{\infty}\Big[c_nf_0(\rho+n)+\sum_{k=1}^{n}c_{n-k}f_k(n+\rho)\Big]z^n+c_0f_0(\rho)\Big\} .
$$

From the equation $\Rightarrow$ $L[w]=0$. Take the recurrence relation (the coefficients of $z^n$, $n=1,\cdots$ vanish)

$$
c_nf_0(\rho+n)+\sum_{k=1}^{n}c_{n-k}f_k(n+\rho)=0,
$$

we get

>
> $$L[w]=c_0z^\rho f_0(\rho)=c_0z^\rho(\rho-\rho_1)(\rho-\rho_2) .$$
>

Discuss the various cases of $\rho_1$, $\rho_2$:

① When $\rho_1-\rho_2\neq$ an integer, substituting $\rho_1$, $\rho_2$ into the formula above gives two linearly independent solutions.

② When $\rho_1=\rho_2$, the formula above becomes $L[w]=c_0z^\rho(\rho-\rho_1)^2$, and substituting $\rho=\rho_1$ gives one solution $w_1(z)$. To obtain the second solution, differentiate both sides of the formula with respect to $\rho$

$$
L\Big[\frac{\partial w}{\partial\rho}\Big]=c_0\ln z\cdot z^\rho(\rho-\rho_1)^2+2c_0z^\rho(\rho-\rho_1) .
$$

Substituting $\rho=\rho_1$ gives another linearly independent solution (because at $\rho=\rho_1$ we have $L\big[(\frac{\partial w}{\partial\rho})_{\rho=\rho_1}\big]=0$, so $(\frac{\partial w}{\partial\rho})_{\rho=\rho_1}$ satisfies the equation)

$$
w_2(z)=\Big(\frac{\partial w}{\partial\rho}\Big)_{\rho=\rho_1}=w_1(z)\ln z+z^{\rho_1}\sum_{n=1}^{\infty}\Big(\frac{\partial c_n}{\partial\rho}\Big)_{\rho=\rho_1}z^n .
$$

($(\partial c_n/\partial\rho)_{\rho=\rho_1}$ is the $g\,d_n$ in the form of the regular solution)

③ $\rho_1-\rho_2=$ a positive integer. Since at $\rho=\rho_2$ **$c_m$ may diverge**, the method above cannot be used directly. Let $c_0=c_0'(\rho-\rho_2)$; substituting $\rho=\rho_2$, the coefficients $c_1=c_2=\cdots=c_{m-1}=0$. Now $c_m$ no longer diverges, the series depends on $c_m$, and is linearly dependent on $w_1$. Substituting into $L[w]$ gives

$$
L[w]=c_0'z^\rho(\rho-\rho_1)(\rho-\rho_2)^2 .
$$

Differentiate both sides of the equation with respect to $\rho$

$$
L\Big[\frac{\partial w}{\partial\rho}\Big]=c_0'\ln z\,z^\rho(\rho-\rho_1)(\rho-\rho_2)^2+c_0'z^\rho(\rho-\rho_2)^2+2c_0'z^\rho(\rho-\rho_1)(\rho-\rho_2) .
$$

Take $\rho=\rho_2$ to get another linearly independent solution (here $L\big[(\frac{\partial w}{\partial\rho})_{\rho=\rho_2}\big]=0$, so it satisfies the equation). The second solution is

$$
w_2(z)=\Big(\frac{\partial w_1(z)}{\partial\rho}\Big)_{\rho=\rho_2} =\ln z\cdot z^{\rho_2}\sum_{n=m}^{\infty}(c_n)_{\rho=\rho_2}z^n+z^{\rho_2}\sum_{n=0}^{\infty}\Big(\frac{\partial c_n}{\partial\rho}\Big)_{\rho=\rho_2}z^n,
$$

where $c_0=c_0'(\rho-\rho_2)$. Linearly dependent on $w_1$

> **【Summary: finding the second solution by the Frobenius method】**
>
> Regard $\rho$ as a parameter.
>
> - When $\rho_1=\rho_2$, regard $\rho=\rho_1$ as the parameter of $w_1$; differentiating with respect to $\rho$ gives the second solution;
>
> - When $\rho_1-\rho_2=$ a positive integer, one cannot simply differentiate $w_1$ with respect to $\rho$.

For example, for the Bessel equation with $\nu=n>0$, the second solution cannot be obtained from $\dfrac{\partial J_\nu}{\partial\nu}$, and the coefficients must be recomputed (concretely: let $c_0=c_0'(\rho-\rho_2)$). From

$$
c_k=-\frac{1}{(\rho+\nu+k)(\rho-\nu+k)}c_{k-2}
$$

and $\nu=n$ we get

$$
c_{2k}=-\frac{1}{2^2\big(\frac{\rho+n}2+k\big)\big(\frac{\rho-n}2+k\big)}c_{2k-2}
$$

$$
\Rightarrow\ w(z)=2^\rho\,\Gamma\Big(\frac{\rho+n}2+1\Big)\Gamma\Big(\frac{\rho-n}2+1\Big)\times\sum_{k=0}^{\infty}\frac{(-1)^k}{\Gamma(\frac{\rho+n}2+k+1)\Gamma(\frac{\rho-n}2+k+1)}\Big(\frac z2\Big)^{2k+\rho} .
$$

When $\rho=-n$, the factor $2^\rho\Gamma(\frac{\rho+n}2+1)\Gamma(\frac{\rho-n}2+1)\to2^{-n}\Gamma(1-n)$ diverges (the factor contains a divergent term).

Differentiating with respect to $\rho$ and setting $\rho=-n$ gives

$$
\begin{gather*}
w_2(z)=\frac{(-1)^n}{2}\Big[2J_n(z)\ln\frac z2-\sum_{k=0}^{n-1}\frac{(n-k-1)!}{k!}\Big(\frac z2\Big)^{2k-n}\\
-\sum_{k=0}^{\infty}\frac{(-1)^k}{k!\,(k+n)!}\big[\psi(n+k+1)+\psi(k+1)\big]\Big(\frac z2\Big)^{2k+n}\Big],
\end{gather*}
$$

which is linearly dependent on $N_n(z)$.

Essence: replace the coefficient $c_0$ by $c_0'(\rho-\rho_2)$, with $\rho_1-\rho_2=m=$ a positive integer. The recurrence relation gives

$$
c_{2k}=\frac{(-1)^k\Gamma(\frac{\rho+n}2+1)\Gamma(\frac{\rho-n}2+1)}{2^{2k}\Gamma(\frac{\rho+n}2+k+1)\Gamma(\frac{\rho-n}2+k+1)}c_0 =\frac{(-1)^k\Gamma(\frac{\rho+n}2+1)\Gamma(\frac{\rho-n}2+1)}{2^{2k}\Gamma(\frac{\rho+n}2+k+1)\Gamma(\frac{\rho-n}2+k+1)}c_0'(\rho-\rho_2) .
$$

The second solution is

$$
\begin{aligned} w_2(z)&=\Big(\frac{\partial w_1}{\partial\rho}\Big)_{\rho=\rho_2} =\ln z\cdot z^{\rho_2}\sum_{k=m}^{\infty}(c_k)_{\rho=\rho_2}z^k+z^{\rho_2}\sum_{k=0}^{\infty}\Big(\frac{\partial c_k}{\partial\rho}\Big)_{\rho=\rho_2}z^k\\ &=\ln z\cdot\sum_{k=2n}^{\infty}(c_k)_{\rho=-n}z^{k-n}+\sum_{k=0}^{\infty}\Big(\frac{\partial c_k}{\partial\rho}\Big)_{\rho=-n}z^{k-n} \end{aligned}
$$

## Chapter 3.　Preliminaries III: Power-Series Solutions of Second-Order Linear ODEs (III)

## 3.1　Approach to Solving in the Neighborhood of an Irregular Singular Point

> **【Def 3.1.1 (Irregular singular point)】**
>
> If $z=z_0$ is a singular point of pole type of the equation but not a regular singular point, then $z=z_0$ is called an **irregular singular point** of the equation.

The solution near an irregular singular point usually has infinitely many negative powers, i.e. an "essential singularity" in the Laurent expansion of the solution near the irregular singular point.

Without loss of generality let $z=0$ be an irregular singular point, and let $w(z)=e^{S(z)}$; substituting $\Rightarrow$ the equation satisfied by $S(z)$. Keep only the **most important** terms to get the approximate solution $S(z)=S_0(z)$. Further let $S(z)=S_0(z)+S_1(z)$ and find the approximate solution for $S_1(z)$ $\cdots$

Each time only the most important terms are kept, so every solution has the form

$$
S_i(z)=a_iz^{\nu_i},\qquad \mathrm{Re}\,\nu_0<\mathrm{Re}\,\nu_1<\cdots<0 .
$$

This process does not repeat forever: when some solution is $S_n(z)=\rho\ln z$, the corresponding solution of the original equation is $z^\rho$, a regular term; continuing gives constant and positive-power terms, with no more singularity. $\Rightarrow$ The form of the solution is:

> **【Dominant balance method】**
> 
> $$w(z)=A\,e^{S(z)}z^\rho\sum_{k=0}^{\infty}c_kz^k,\qquad c_0=1,$$
>
> where $S(z)=S_0(z)+S_1(z)+\cdots+S_{n-1}(z)$; $A\,e^{S(z)}z^\rho$ $\Rightarrow$ the **leading term** of the solution of the equation.
>

**Example 7**　 $z=\infty$ is an irregular singular point of the Bessel equation; find the solution in its neighborhood.

Let $w(z)=e^{S(z)}$,

$$
\frac{dw}{dz}=S'(z)e^{S(z)},\qquad \frac{d^2w}{dz^2}=\big(S''(z)+S'(z)^2\big)e^{S(z)}
$$

$$
\Rightarrow\ (S''e^S+S'^2e^S)+\frac1zS'e^S+\Big(1-\frac{\nu^2}{z^2}\Big)e^S=0 .
$$

Simplify $\Rightarrow$

$$
S''+\Big(S'+\frac1z\Big)S'+1-\frac{\nu^2}{z^2}=0 .
$$

In a neighborhood of $z=\infty$, we have $\dfrac{\nu^2}{z^2}=o(1)$, and consider $S''=o(S'^2)$, $\frac1z=o(S')$. Dropping higher-order small quantities

$$
S_0'^2+1=0,
$$

i.e. $S_0'=\pm i$, so $S_0=\pm iz$.

Now let $S(z)=\pm iz+S_1(z)$, $S_1(z)=o(z)$, and substitute $\Rightarrow$

$$
\begin{aligned} &S_1''(z)+\Big(\pm i+S_1'(z)+\frac1z\Big)\big(\pm i+S_1'(z)\big)+1-\frac{\nu^2}{z^2}=0\\ \Rightarrow\ &S_1''+2(\pm i)S_1'(z)+S_1'^2(z)-\frac{\nu^2}{z^2}+\Big(\pm\frac iz\Big)+\frac1zS_1'(z)=0 . \end{aligned}
$$

Approximations: $S_1''(z)=o(S_1')$, $S_1'=o(i)$

$$
\Rightarrow\ S_1'(z)=-\frac1{2z},\qquad\text{i.e.}\quad S_1(z)=-\frac12\ln z .
$$

Then the solution of the Bessel equation at infinity $\infty$ is

$$
w(z)=A\exp\Big(\pm iz-\frac12\ln z\Big)\sum_{k=0}^{\infty}\frac{c_k}{z^k}=A\frac{\exp(\pm iz)}{\sqrt z}\sum_{k=0}^{\infty}\frac{c_k}{z^k} .
$$

**Example 8**　Stationary Schrödinger equation of the one-dimensional harmonic oscillator

$$
\varphi''(x)+(\lambda-x^2)\varphi(x)=0 .
$$

The origin is an ordinary point of the equation, so a series solution can be found, converging on the whole plane, but this approach is not good: as $x\to\pm\infty$ the solution diverges, while Q.M. requires the solution to be square-integrable $\Rightarrow$ examine the behavior of the solution at $\pm\infty$ $\Rightarrow$ examine the solution at $\pm\infty$.

Let $\varphi(x)=e^{S(x)}$; we get

$$
S''+S'^2+\lambda-x^2=0 .
$$

As $x\to\infty$, take $S''=o(S')$, and also $\lambda=o(x^2)$

$$
\Rightarrow\ S'^2-x^2=0\ \Rightarrow\ S'=\pm x\ \Rightarrow\ S=\pm\frac12x^2,
$$

we get $S_0(x)=\pm\frac12x^2$. Let $S(x)=S_0(x)+S_1(x)$ and substitute

$$
\begin{aligned} &\pm1+S_1''+(\pm x+S_1')^2+\lambda-x^2=0\\ \Rightarrow\ &\pm1+S_1''\pm2xS_1'+S_1'^2+\lambda=0 . \end{aligned}
$$

$x\to\infty$: $S_1(x)=o(x^2)$, $S_1'(x)=o(x)$, $S_1''(x)=o(1)$, $S_1'(x)^2=o(xS_1'(x))$

$$
\Rightarrow\ \pm1+\lambda\pm2xS_1'=0 .
$$

Since $\varphi(x)$ must be square-integrable

$$
\Rightarrow\ -1+\lambda=2xS_1'\ \Rightarrow\ S_1'=\frac{\frac{\lambda-1}2}{x}\ \Rightarrow\ S_1=\frac{\lambda-1}2\ln x .
$$

So the solution is

$$
\varphi(x)=A\exp\Big(-\frac{x^2}2\Big)x^{\frac{\lambda-1}2}\sum_{k=0}^{\infty}\frac{c_k}{x^k} .
$$

Let $\varphi(x)=\exp(-x^2/2)u(x)$; then the equation satisfied by $u(x)$ is the Hermite equation

> **【Def 3.1.2 (Hermite Equation)】**
> 
> $$u''-2xu'+(\lambda-1)u=0 .$$
>

It is easy to get the coefficient recurrence relation

$$
c_{k+2}=\frac{2k-\lambda+1}{(k+2)(k+1)}c_k .
$$

When $\lambda-1=2n$, $n=0,1,2,\cdots$, $u(x)$ has polynomial solutions, called **Hermite polynomials**.

**For an irregular singular point of the equation, the series obtained by the dominant balance method does not necessarily converge, and is often only an asymptotic series.**

## 3.2　Integral Solution Methods for Ordinary Differential Equations

A second-order linear homogeneous ODE can be written as

$$
p_0(z)\frac{d^2u}{dz^2}+p_1(z)\frac{du}{dz}+p_2(z)u=0\qquad\text{or}\qquad L[u]=0,
$$

$L$ is the differential operator $L=p_0(z)\dfrac{d^2}{dz^2}+p_1(z)\dfrac{d}{dz}+p_2(z)$.

**Basic Principle: introduce an integral transform.** If the solution has this form (similar to a Fourier transform)

$$
u(z)=\int_CK(z,t)\,v(t)\,dt\qquad\text{($K$: standard wave; $v$: wavenumber distribution)},
$$

solving the differential equation becomes solving for $v(t)$, where $K(z,t)$ is the kernel of the integral transform; it and the integration path $C$ are chosen according to the specific differential equation (for each type of equation).

Because

$$
L[u]=\int_CL_z[K(z,t)]\,v(t)\,dt\qquad\text{($L_z$: the operator acting with $z$ as the variable)},
$$

if we can find a suitable kernel for the integral transform and a corresponding linear differential operator acting on $t$, $M_t$, satisfying

$$
L_z[K(z,t)]=M_t[K(z,t)]\qquad\text{(the left side acts on $z$, the right side on $t$)},
$$

integrating by parts, we get

$$
L[u]=\int_CK(z,t)\,\overline{M}_t[v(t)]\,dt+\big\{Q[K,v]\big\}_C,
$$

($\{\ \}_C$ is similar to the Newton–Leibniz notation $f(x)\big|_a^b$)

- $\overline{M}_t$ is the **adjoint operator** of $M_t$;

- $Q$ is the **bilinear concomitant** acting on $K$ and $v$;

- $\{\ \}_C$ denotes the change along the path $C$.

> **【Integral solution method】**
>
> If a suitable $v(t)$ and integration path $C$ can be found, s.t.
> 
> $$\overline{M}_t[v(t)]=0\quad\text{and}\quad\big\{Q[K,v]\big\}_C=0,$$
>
> then $u(z)=\displaystyle\int_CK(z,t)\,v(t)\,dt$ is a solution of the differential equation in integral form.
>

Common integral transforms:

- Laplace transform, $K(z,t)=e^{zt}$;

- Euler transform, $K(z,t)=(z-t)^\mu$;

- Mellin transform, $K(z,t)=z^t$.

Standard form of the **Laplace-type equation**:

$$
(a_0z+b_0)u''+(a_1z+b_1)u'+(a_2z+b_2)u=0 .
$$

For a Laplace-type equation, the Laplace transform is very convenient.

$$
\begin{aligned} L[u]&=\int_Cv(t)\,L_z[e^{zt}]\,dt =\int_Cv(t)\big\{(a_0z+b_0)t^2+(a_1z+b_1)t+(a_2z+b_2)\big\}e^{zt}\,dt\\ &=\int_Cv(t)\,M_t[e^{zt}]\,dt, \end{aligned}
$$

where

$$
M_t=(a_0t^2+a_1t+a_2)\frac{\partial}{\partial t}+(b_0t^2+b_1t+b_2) .
$$

Such an operator $M_t$ satisfies the condition $L_z[K(z,t)]=M_t[K(z,t)]$:

$$
\begin{aligned} \text{LHS}&=(a_0z+b_0)t^2e^{zt}+(a_1z+b_1)te^{zt}+(a_2z+b_2)e^{zt},\\ \text{RHS}&=(a_0t^2+a_1t+a_2)ze^{zt}+(b_0t^2+b_1t+b_2)e^{zt}=\text{LHS}.\qquad\text{Q.E.D.} \end{aligned}
$$

Integrating by parts, we get

$$
\int_Cv(t)\,M_t[e^{zt}]\,dt=\Big\{v(t)\cdot\int M_t[e^{zt}]\,dt\Big\}_C-\int_C\Big(\int M_t[e^{zt}]\,dt\Big)v'(t)\,dt
$$

「Still doubtful about the integration by parts」!!!

$$
\begin{aligned} L[u]=\ &\int_C\underbrace{e^{zt}}_{K(z,t)}\underbrace{\Big\{-\frac{d}{dt}\big[(a_0t^2+a_1t+a_2)v(t)\big]+(b_0t^2+b_1t+b_2)v(t)\Big\}}_{\overline{M}_t[v(t)]}dt\\ &+\Big\{\underbrace{(a_0t^2+a_1t+a_2)v(t)e^{zt}}_{Q[K,v]}\Big\}_C . \end{aligned}
$$

That is, we require

$$
-\frac{d}{dt}\big[(a_0t^2+a_1t+a_2)v(t)\big]+(b_0t^2+b_1t+b_2)v(t)=0,
$$

and choose a suitable integration path $C$ s.t.

$$
\big\{Q(z,t)\big\}_C=\big\{(a_0t^2+a_1t+a_2)v(t)e^{zt}\big\}_C=0 .
$$

The coefficients $a_0$, $a_1$, $a_2$ are never all zero, so in principle $v(t)$ can be found:

$$
\frac{d}{dt}\ln v=\frac{b_0t^2+(b_1-2a_0)t+b_2-a_1}{a_0t^2+a_1t+a_2}=\mu+\frac{\lambda_1}{t-\alpha_1}+\frac{\lambda_2}{t-\alpha_2},
$$

that is,

$$
v(t)=e^{\mu t}(t-\alpha_1)^{\lambda_1}(t-\alpha_2)^{\lambda_2} .
$$

In addition,

$$
Q(z,t)=a_0e^{(\mu+z)t}(t-\alpha_1)^{\lambda_1+1}(t-\alpha_2)^{\lambda_2+1} .
$$

The integration path is chosen according to the actual situation:

1.  If $\mathrm{Re}\,\lambda_1,\mathrm{Re}\,\lambda_2>-1$, we can take any piecewise smooth curve from $t=\alpha_1$ to $t=\alpha_2$, such as a straight segment.

2.  If $\lambda_1$, $\lambda_2$ are both non-integers, we can choose a closed contour that goes once around each of the two points, clockwise and counterclockwise respectively, the so-called **double-loop contour**. But when $\lambda_1$, $\lambda_2$ include an integer, this contour integral is 0 and gives no nonzero solution.

3.  If $\mathrm{Re}\,(\mu+z)>0$ and some $\lambda$ is not an integer, we can start from $-\infty$, go once around the corresponding $\alpha$, and return to $-\infty$.

**Example 9** Integral representation of the Bessel equation　 The Bessel equation is not a Laplace-type equation

$$
y''+\frac1zy'+\Big(1-\frac{\nu^2}{z^2}\Big)y=0,
$$

but it can be turned into a Laplace-type equation by the substitution $y=z^\nu u(z)$:

$$
\begin{aligned} \Rightarrow\ &y'=\nu z^{\nu-1}u+z^\nu u',\qquad y''=z^\nu u''+2\nu z^{\nu-1}u'+\nu(\nu-1)z^{\nu-2}u\\ \Rightarrow\ &z^\nu u''+2\nu z^{\nu-1}u'+\nu(\nu-1)z^{\nu-2}u+\nu z^{\nu-2}u+z^{\nu-1}u'+z^\nu u-\nu^2z^{\nu-2}u\\ \Rightarrow\ &z^\nu u''+(2\nu+1)z^{\nu-1}u'+z^\nu u=0\\ \Rightarrow\ &zu''+(2\nu+1)u'+zu=0, \end{aligned}
$$

which is a Laplace-type equation.

Using the method above

$$
\begin{aligned} \frac{d}{dt}\ln v=\frac{v'}{v}&=\mu+\frac{\lambda_1}{t-\alpha_1}+\frac{\lambda_2}{t-\alpha_2} =\frac{b_0t^2+(b_1-2a_0)t+b_2-a_1}{a_0t^2+a_1t+a_2}\\ &=\frac{0t^2+[(2\nu+1)-2]t+0}{t^2+0t+1}=\frac{(2\nu-1)t}{t^2+1}, \end{aligned}
$$

that is,

$$
v(t)=A(1+t^2)^{\nu-\frac12},\qquad\text{the solution is }u(z)=\displaystyle\int_Ce^{zt}v(t)\,dt\text{} .
$$

When $\mathrm{Re}\,\nu>\frac12$, replace $t$ by $it$; the integration path can become the straight line with $t$ from $-1$ to $1$ (i.e. $t$ from $-i$ to $i$). Because $-i$, $i$ are $\alpha_1$, $\alpha_2$, going from $\alpha_1$ to $\alpha_2$, $v(t)$ goes from 0 to 0, and $Q(K,v)$ is bilinear, so $\{Q\}_C=0$. If we fix $\arg(1-t^2)$, then

$$
y(z)=Az^\nu\int_{-1}^{1}e^{izt}(1-t^2)^{\nu-\frac12}\,dt .
$$

Expand the solution as a power series in $z$ and compare with $J_\nu(z)$ to get $A$. Alternatively:

$$
J_\nu(z)=\frac{(z/2)^\nu}{\sqrt\pi\,\Gamma(\nu+\frac12)}\int_{-1}^{1}e^{izt}(1-t^2)^{\nu-\frac12}\,dt .
$$

Let $t=\cos\theta$ to get the **Poisson integral representation**

> **【Poisson integral】**
> 
> $$J_\nu(z)=\frac{(z/2)^\nu}{\sqrt\pi\,\Gamma(\nu+\frac12)}\int_0^{\pi}e^{iz\cos\theta}\sin^{2\nu}\theta\,d\theta .$$
>

## Review

> **[Thm (solutions near a singular point)]**
> 
> $$\frac{d^2w}{dz^2}+p(z)\frac{dw}{dz}+q(z)w=0 .$$
>
> if $z=z_0$ is a regular singular point, then where $p$ and $q$ are both analytic, in the annulus $0<|z-z_0|< R$, the linearly independent solutions of the equation are
> 
> $$w_1(z)=(z-z_0)^{\rho_1}\sum_{k=-\infty}^{+\infty}c_k(z-z_0)^k,$$
> 
> $$w_2(z)=g\,w_1(z)\ln(z-z_0)+(z-z_0)^{\rho_2}\sum_{k=-\infty}^{+\infty}d_k(z-z_0)^k .$$
>

Regular solution: no negative-power terms in the coefficient part $\iff$ $z_0$ is a regular singular point of the equation ($(z-z_0)p(z)$ and $(z-z_0)^2q(z)$ are analytic at $z_0$)

$$
\Rightarrow\ \text{the regular solutions are}\quad \begin{cases} w_1(z)=(z-z_0)^{\rho_1}\displaystyle\sum_{k={0}}^{\infty}c_k(z-z_0)^k,\\[2mm] w_2(z)=g\,w_1(z)\ln(z-z_0)+(z-z_0)^{\rho_2}\displaystyle\sum_{k={0}}^{\infty}d_k(z-z_0)^k, \end{cases}
$$

$\rho_1$, $\rho_2$: indices (exponents).

General procedure: (1) substitute $w_1$, $w_2$ $\Rightarrow$ (2) indicial equation and recurrence relation $\Rightarrow$ (3) general expression for the coefficients.

Substituting $w_1$ $\longrightarrow$ $f(\rho)=0$ $\longrightarrow$

- $\rho_1\neq\rho_2$ $\to$ two independent solutions (no logarithmic part);

- $\rho_1=\rho_2$ $\to$ substitute the form of $w_2$.

$$
\begin{cases} w_1''+pw_1'+qw_1=0\\ w_2''+pw_2'+qw_2=0 \end{cases} \ \Rightarrow\ w_1w_2''-w_2w_1''+p(w_1w_2'-w_2w_1')=0 .
$$

Since $(w_1w_2'-w_1'w_2)'=w_1w_2''-w_1''w_2$, we have

$$
\Delta\overset{\text{def}}{=}\begin{vmatrix}w_1&w_2\\ w_1'&w_2'\end{vmatrix},\qquad \Delta(z)=\Delta(z_0)\,e^{-\int_{z_0}^{z}p(z)\,dz} .
$$

$\Delta$ is the Wronskian determinant:

1.  Linearly dependent $\iff$ $\Delta\equiv0$;

2.  $\Delta(z_0)=0$ $\iff$ $\Delta(z)=0$, $\forall\,z,z_0\in$ the same domain of analyticity.

then

$$
w_1w_2'-w_1'w_2=A\,e^{-\int_{z_0}^{z}p(z)\,dz} .
$$

And from

$$
\Big(\frac{w_2}{w_1}\Big)'=\frac1{w_1^2}(w_1w_2'-w_1'w_2)=\frac{A}{w_1^2}e^{-\int_{z_0}^{z}p(z)\,dz},
$$

hence

$$
w_2=w_1\int\frac{A}{w_1^2}e^{-\int p(z)\,dz}\,dz\qquad\text{(generally not practical; direct substitution is better)} .
$$

**Example 10** Legendre  $(1-x^2)y''-2xy'+l(l+1)y=0$, solution near $x=1$.

$$
\big[-2(x-1)-(x-1)^2\big]y''+\big[-2-2(x-1)\big]y'+l(l+1)y=0,
$$

$x=1$ $\to$ regular singular point. Substitute $y(x)=(x-1)^\rho\sum_{n=0}^{\infty}c_n(x-1)^n$

$$
\begin{aligned} &\sum_{n=0}^{\infty}\big[-(\rho+n)(\rho+n-1)c_n-2(\rho+n)c_n+l(l+1)c_n\big](x-1)^{\rho+n}\\ &+\sum_{n=0}^{\infty}\big[-2(\rho+n)(\rho+n-1)c_n-2(\rho+n)c_n\big](x-1)^{\rho+n-1}=0 . \end{aligned}
$$

The $n=0$ term of the second sum is 0 $\Rightarrow$ $\rho(\rho-1)+\rho=\rho^2=0$, $\rho_1=\rho_2=0$; recurrence

$$
c_n=-\frac{n(n-1)-l(l+1)}{2n^2}c_{n-1} .
$$

$$
\begin{aligned} c_n&=\frac{(l+n)(l+1-n)}{2n^2}c_{n-1} =\frac{(l+n)(l+1-n)}{2n^2}\frac{(l+n-1)(l+2-n)}{2(n-1)^2}\cdots\frac{(l+1)l}{2\cdot1^2}c_0\\ &=\frac{1}{(n!)^2}\frac{\Gamma(l+n+1)}{\Gamma(l-n+1)}\Big(\frac12\Big)^nc_0 . \end{aligned}
$$

First solution of the Legendre equation

$$
P_l(x)=\sum_{n=0}^{\infty}\frac1{(n!)^2}\frac{\Gamma(l+n+1)}{\Gamma(l-n+1)}\Big(\frac{x-1}2\Big)^n .
$$

Second solution

$$
y_2=g\,P_l\ln(x-1)+\sum_{n=0}^{\infty}d_n(x-1)^n,
$$

Substituting gives $g$, $\{d_n\}$.

If the indices satisfy $\mathrm{Re}\,\rho_1\ge\mathrm{Re}\,\rho_2$:

$\rho_1-\rho_2\neq$ non-negative integer; $w_2$ certainly contains no $\ln$.

$\rho_1-\rho_2=0$; $w_2$ certainly contains $\ln$.

$\rho_1-\rho_2=$ positive integer; $w_2$ may contain $\ln$.

Regular singular point, taken to be 0 without loss of generality,

$$
p(z)=\sum_{l=0}^{\infty}p_lz^{l-1},\qquad q(z)=\sum_{l=0}^{\infty}q_lz^{l-2} .
$$

The solution is $w(z)=z^\rho\sum_{k=0}^{\infty}c_kz^k$,

$$
\begin{aligned} \Rightarrow\ &\sum_{k=0}^{\infty}c_k(k+\rho)(k+\rho-1)z^{k+\rho-2}+\sum_{k=0}^{\infty}c_k(k+\rho)z^{k+\rho-1}\sum_{l=0}^{\infty}p_lz^{l-1}+\sum_{k=0}^{\infty}c_kz^{k+\rho}\sum_{l=0}^{\infty}q_lz^{l-2}=0\\ \Rightarrow\ &\sum_{k=0}^{\infty}c_k(k+\rho)(k+\rho-1)z^k+\sum_{k=0}^{\infty}\sum_{l=0}^{k}\big(p_l(k+\rho-l)+q_l\big)c_{k-l}z^k=0 . \end{aligned}
$$

Lowest power $\Rightarrow$ indicial equation (since $c_0\neq0$)

$$
\Rightarrow\ \rho(\rho-1)+p_0\rho+q_0=0 .
$$

Let the roots be $\rho_1$, $\rho_2$ with $\mathrm{Re}\,\rho_1\ge\mathrm{Re}\,\rho_2$, where

$$
p_0=\lim_{z\to0}zp(z),\qquad q_0=\lim_{z\to0}z^2q(z) .
$$

The recurrence relation is then

$$
c_n=-\frac{\sum_{l=1}^{n}\big(p_l(n+\rho-l)+q_l\big)c_{n-l}}{(n+\rho)(n+\rho-1)+p_0(n+\rho)+q_0} .
$$

Substituting $\rho=\rho_1$ gives $w_1(z)$, and $\rho=\rho_2$ gives $w_2(z)$. Our particular solutions are power functions $\Downarrow$

1.  $\rho_1=\rho_2$: the two are dependent, so $w_2$ must contain a logarithmic term;

2.  $\rho_1-\rho_2\neq$ integer: certainly independent;

3.  $\rho_1-\rho_2=$ positive integer $m$: if $w_2$ has no $\ln$ term, the $m$-th term of the second set of coefficients is

$$
c_m^{(2)}=-\frac{\sum_{l=1}^{m}\big(p_l(m+\rho_2-l)+q_l\big)c_{m-l}^{(2)}}{(m+\rho_2)(m+\rho_2-1)+p_0(m+\rho_2)+q_0},\qquad m+\rho_2=\rho_1 .
$$

Denominator is 0 $\longrightarrow$

1.  $\sum_{l=1}^{m}\big(p_l(\rho_1-l)+q_l\big)c_{m-l}^{(2)}\neq0$: no solution (no pure power-series solution), so it must contain $\ln$;

2.  $\sum_{l=1}^{m}\big(p_l(\rho_1-l)+q_l\big)c_{m-l}^{(2)}=0$: a solution exists and $c_m^{(2)}$ is arbitrary; set $c_0^{(2)}=0$, then $w_2$ is a power series depending only on $c_m^{(2)}$.

**Example 11** Bessel

$$
w''+\frac1zw'+\Big(1-\frac{\nu^2}{z^2}\Big)w=0\qquad(\mathrm{Re}\,\nu\ge0),
$$

$$
w(z)=z^\rho\sum_{k=0}^{\infty}c_kz^k,\qquad c_0\neq0,
$$

Substitute the form of $w_1$ ($c_0\neq0$ is required to make $\rho$ unique). Substituting

$$
\begin{aligned} &\sum\big[c_k(k+\rho)(k+\rho-1)+(k+\rho)c_k-\nu^2c_k\big]z^{k+\rho-2}+\sum c_kz^{k+\rho}=0\\ \Rightarrow\ &\sum_{k=0}^{\infty}c_k\big[(k+\rho)^2-\nu^2\big]z^k+\sum_{k=0}^{\infty}c_kz^{k+2}=0 . \end{aligned}
$$

Indicial equation $\rho^2-\nu^2=0$; let $\rho_1=\nu$, $\rho_2=-\nu$. Also

$$
c_1\big[(\rho+1)^2-\nu^2\big]=0\ \Rightarrow\ c_1(2\rho+1)=0,
$$

we may set $c_1=0$ (whether or not $\rho$ is $-\frac12$). Recurrence $\Rightarrow$ $c_n=-\dfrac{c_{n-2}}{n(n+2\rho)}$

$$
\begin{aligned} \Rightarrow\ c_{2n}&=-\frac1{2^2}\frac{1}{n(n+\rho)}c_{2(n-1)} =(-1)^2\Big(\frac1{2^2}\Big)^2\frac{1}{n(n-1)(n+\rho-1)(n+\rho)}c_{2(n-2)}\\ &=\cdots=(-1)^n\frac1{2^{2n}}\frac{1}{(n\cdots1)\big[(\rho+1)\cdots(n+\rho)\big]}c_0 =\frac{(-1)^n}{n!}\frac{1}{(\rho+1)_n}\frac{c_0}{2^{2n}} . \end{aligned}
$$

All odd terms vanish ($c_1=0$). Substituting $\rho_1=\nu$

$$
w_1(z)=c_0z^\nu\sum_{k=0}^{\infty}\frac{(-1)^k}{k!\,(\nu+1)_k}\Big(\frac z2\Big)^{2k},
$$

Let $c_0=\dfrac{1}{2^\nu\Gamma(\nu+1)}$; this gives the solution

$$
J_\nu(z)=\sum_{k=0}^{\infty}\frac{(-1)^k}{k!\,\Gamma(k+\nu+1)}\Big(\frac z2\Big)^{2k+\nu} .
$$

For $\nu\neq$ (positive) integer, with $c_0\triangleq2^\nu/\Gamma(-\nu+1)$, we have

$$
J_{-\nu}(z)=\sum_{k=0}^{\infty}\frac{(-1)^k}{k!\,\Gamma(k-\nu+1)}\Big(\frac z2\Big)^{2k-\nu} .
$$

if $\rho=-\frac12$, let $c_1\neq0$,

$$
c_{2n+1}=\frac{(-1)^n}{(3/2)_n(1)_n}\frac1{2^{2n}}c_1,
$$

we have $z^{-1/2}\sum c_{2n+1}z^{2n+1}$ (the odd-term part of $w_2$)

$$
=c_1\sum_{n=0}^{\infty}\frac{(-1)^n}{n!\,\Gamma(n+3/2)}\Big(\frac z2\Big)^{2n+\frac12}\sqrt{\frac\pi2}=c_1\sqrt{\pi/2}\,J_{1/2}(z),
$$

$w_2$ is just this with $w_1$ added on top.

For $\nu=0$, the first solution

$$
J_0(x)=\sum_{k=0}^{\infty}\frac{(-1)^k}{(k!)^2}\Big(\frac x2\Big)^{2k},
$$

the second solution must contain a logarithmic term

$$
y_2(x)=g\,J_0(x)\ln x+\sum_{k=0}^{\infty}d_kx^k .
$$

For $\nu=1,2,3,\cdots$,

$$
\begin{aligned} J_{-n}(x)&=\sum_{k=0}^{\infty}\frac{(-1)^k}{k!\,\Gamma(k-n+1)}\Big(\frac x2\Big)^{2k-n} =\sum_{l=0}^{\infty}\frac{(-1)^{n+l}}{(n+l)!\,\Gamma(l+1)}\Big(\frac x2\Big)^{2(n+l)-n}\\ &=(-1)^n\sum_{l=0}^{\infty}\frac{(-1)^l}{l!\,\Gamma(n+l+1)}\Big(\frac x2\Big)^{2l+n}=(-1)^nJ_n(x) . \end{aligned}
$$

$$
\Delta[J_\nu,J_{-\nu}]=A\exp\Big(-\int^{z}\frac{d\zeta}{\zeta}\Big)=\frac Az,\qquad \Delta=J_\nu J_{-\nu}'-J_{-\nu}J_\nu' ,
$$

In $\Delta$, the $z^{-1}$ term gives $A$.

$$
J_\nu(z)=\sum_{k=0}^{\infty}\frac{(-1)^k}{k!\,\Gamma(k+\nu+1)}\Big(\frac z2\Big)^{2k+\nu},\qquad J_{-\nu}(z)=\sum_{k=0}^{\infty}\frac{(-1)^k}{k!\,\Gamma(k-\nu+1)}\Big(\frac z2\Big)^{2k-\nu},
$$

$$
\begin{aligned} A&=\frac1{\Gamma(\nu+1)}\cdot\frac1{\Gamma(1-\nu)}\cdot(-\nu)-\frac1{\Gamma(1-\nu)}\frac1{\Gamma(1+\nu)}\cdot(\nu)\\ &=-\frac{2\nu}{\Gamma(1+\nu)\Gamma(1-\nu)}=-\frac{2}{\Gamma(\nu)\Gamma(1-\nu)}=-\frac2\pi\sin\pi\nu, \end{aligned}
$$

Hence

$$
\Delta[J_\nu,J_{-\nu}]=-\frac{2\sin\pi\nu}{\pi z} .
$$

For $\nu=0,1,2,\cdots$, $\Delta=0$. Let

$$
w_2(z)=\frac{c\,J_\nu-J_{-\nu}}{\sin\pi\nu}\qquad\text{($c\,J_\nu$ term is linearly dependent on $J_\nu$)},
$$

then $\Delta[J_\nu,w_2]=\dfrac{2}{\pi z}$. To make $w_2(z)$ well defined, since $J_{-n}=(-1)^nJ_n$, we set $c=\cos\pi\nu$, giving

$$
N_\nu(z)=\frac{\cos\pi\nu\,J_\nu(z)-J_{-\nu}(z)}{\sin\pi\nu} .
$$

For $\nu=0,1,2,\cdots$,

$$
\begin{aligned} N_n(z)&=\lim_{\nu\to n}\frac{\cos\nu\pi\,J_\nu(z)-J_{-\nu}(z)}{\sin\nu\pi} =\frac1\pi\Big(\frac{\partial J_\nu(z)}{\partial\nu}-(-1)^n\frac{\partial J_{-\nu}(z)}{\partial\nu}\Big)_{\nu=n}\\ &=\frac2\pi J_n\ln\frac z2-\frac1\pi\sum_{k=0}^{n-1}\frac{(n-k-1)!}{k!}\Big(\frac z2\Big)^{2k-n}\\ &\qquad-\frac1\pi\sum_{k=0}^{\infty}\frac{(-1)^k}{k!\,(n+k)!}\big[\psi(n+k+1)+\psi(k+1)\big]\Big(\frac z2\Big)^{2k+n}, \end{aligned}
$$

$$
\psi(\zeta)=\frac{\Gamma'(\zeta)}{\Gamma(\zeta)} .
$$

**Origin of the regular solutions**

$$
p(z)=\frac{p_0}{z}+\cdots,\qquad q(z)=\frac{q_0}{z^2}+\cdots,
$$

As $z\to0$, only the first terms of $p$ and $q$ matter

$$
\to\ \frac{d^2w}{dz^2}+\frac{p_0}{z}\frac{dw}{dz}+\frac{q_0}{z^2}w=0\qquad\text{or}\qquad z^2\frac{d^2w}{dz^2}+p_0z\frac{dw}{dz}+q_0w=0,
$$

Euler equation, with solution $w=z^\rho$, where $\rho$ satisfies $\rho(\rho-1)+p_0\rho+q_0=0$. When $\rho_1=\rho_2=\rho$, the second solution is $w_2=z^\rho\ln z$.

**2.4 Frobenius method**

Without loss of generality let $z=0$ be a regular singular point of $w''+pw'+qw=0$, with operator

$$
L=z^2\frac{d^2}{dz^2}+z(zp)\frac{d}{dz}+(z^2q),
$$

$L[w]$ is analytic near $z=0$. Substituting $w(z)=\sum_{n=0}^{\infty}c_nz^{n+\rho}$

$$
L[w]=z^\rho\Big\{\sum_{n=1}^{\infty}\Big[c_nf_0(\rho+n)+\sum_{k=1}^{n}c_{n-k}f_k(\rho+n)\Big]z^n+c_0f_0(\rho)\Big\},
$$

$$
f_0(x)=x(x-1)+p_0x+q_0,\quad f_k(x)=p_k(x-k)+q_k .
$$

From the recurrence relation (since $L[w]=0$)

$$
c_nf_0(\rho+n)+\sum_{k=1}^{n}c_{n-k}f_k(\rho+n)=0,\qquad n=1,2,\cdots
$$

$$
\Rightarrow\ L[w]=c_0f_0(\rho)z^\rho=c_0z^\rho(\rho-\rho_1)(\rho-\rho_2) .
$$

- For $\rho_1-\rho_2\neq$ integer, substituting $\rho=\rho_1$ and $\rho=\rho_2$ into $w=z^\rho\sum c_kz^k$ gives two linearly independent solutions.

- For $\rho_1=\rho_2$, $L[w]=c_0z^\rho(\rho-\rho_1)^2$ and $\rho=\rho_1$ gives $w_1(z)$. To get $w_2$, take the partial derivative of both sides with respect to $\rho$

$$
\frac{\partial}{\partial\rho}\big(L[w]\big)=L\Big[\frac{\partial w}{\partial\rho}\Big]=c_0\ln z\cdot z^\rho(\rho-\rho_1)^2+2c_0z^\rho(\rho-\rho_1)
$$

($\frac{\partial}{\partial\rho}$ acts on $\rho$ and $L$ acts on $z$, so they commute). Hence $\frac{\partial w}{\partial\rho}$ satisfies $L\big[(\frac{\partial w}{\partial\rho})_{\rho=\rho_1}\big]=0$, then

$$
w_2(z)=\Big(\frac{\partial w}{\partial\rho}\Big)_{\rho=\rho_1}=w_1(z)\ln z+z^{\rho_1}\sum_{n=1}^{\infty}\Big(\frac{\partial c_n}{\partial\rho}\Big)_{\rho=\rho_1}z^n .
$$

- For $\rho_1-\rho_2=$ positive integer $m$, at $\rho=\rho_2$ $c_m$ may diverge. Take $c_0=c_0'(\rho-\rho_2)$; at $\rho=\rho_2$, then $c_0=c_1=\cdots=c_{m-1}=0$, $c_m$ no longer diverges, then the series depends on $c_m$ and is linearly dependent on $w_1$,

$$
L[w]=c_0'z^\rho(\rho-\rho_1)(\rho-\rho_2)^2 .
$$

$$
L\Big[\frac{\partial w}{\partial\rho}\Big]=c_0'\ln z\cdot z^\rho(\rho-\rho_1)(\rho-\rho_2)^2+c_0'z^\rho(\rho-\rho_2)^2+2c_0'z^\rho(\rho-\rho_1)(\rho-\rho_2) .
$$

Taking $\rho=\rho_2$ gives another linearly independent solution

$$
w_2(z)=\Big(\frac{\partial w}{\partial\rho}\Big)_{\rho=\rho_2}=\ln z\cdot z^{\rho_2}\sum_{n=m}^{\infty}(c_n)_{\rho=\rho_2}z^n+z^{\rho_2}\sum_{n=0}^{\infty}\Big(\frac{\partial c_n}{\partial\rho}\Big)_{\rho=\rho_2}z^n,
$$

where $c_0=c_0'(\rho-\rho_2)$.

> **[Summary (Frobenius method)]**
>
> 1.  $\rho_1-\rho_2\neq$ integer: $w_1$ and $w_2$ are both power series;
>
> 2.  $\rho_1=\rho_2$: $w_2=\big(\frac{\partial w}{\partial\rho}\big)_{\rho=\rho_1}$;
>
> 3.  $\rho_1-\rho_2=$ positive integer $m$: $w_2=\big(\frac{\partial w}{\partial\rho}\big)_{\rho=\rho_2}$, $c_0=c_0'(\rho-\rho_2)$.

**3.1 Solutions near an irregular singular point**

There are usually infinitely many negative-power terms; let $z=0$ be an irregular singular point. Dominant balance: let $w(z)=e^{S(z)}$ and keep the important terms of the equation $\Rightarrow$ approximate solution $S(z)=S_0(z)$. Then let $S(z)=S_0(z)+S_1(z)+\cdots$, until $S_n(z)=\rho\ln z$ (a power series is reached), $e^{S_n(z)}=z^\rho$, which is the regular part of the equation. The form of the solution is

$$
w(z)=A\,e^{S(z)}z^\rho\sum_{k=0}^{\infty}c_kz^k,\qquad c_0=1 .
$$

**3.2 Integral solution of ordinary differential equations**

$$
L=p_0(z)\frac{d^2}{dz^2}+p_1(z)\frac{d}{dz}+p_2(z) .
$$

Introduce the integral transform

$$
u(z)=\int_CK(z,t)\,v(t)\,dt\qquad\text{($K$: kernel, standard form; $v$: distribution)}.
$$

Since $L[u]=\displaystyle\int_CL_z[K(z,t)]\,v(t)\,dt$, if a suitable kernel and another linear differential operator in $t$, $M_t$, can be found such that

$$
L_z[K(z,t)]=M_t[K(z,t)],
$$

integrating by parts

$$
L[u]=\int_CK(z,t)\,\overline{M}_t[v(t)]\,dt+\big\{Q[K,v]\big\}_C .
$$

If there exist a suitable $v(t)$ and integration path $C$ such that $\overline{M}_t[v(t)]=0$ & $\{Q[K,v]\}_C=0$, then

$$
u(z)=\int_CK(z,t)\,v(t)\,dt\qquad\text{(so that }L[u]=0\text{)},
$$

this is the solution in integral form.

Laplace type: $K(z,t)=e^{zt}$, $p_i=a_iz+b_i$ ($i=0,1,2$)

$$
\Rightarrow\ L_z[u]=p_0u''+p_1u'+p_2u,\qquad M_t=(a_0t^2+a_1t+a_2)\frac{\partial}{\partial t}+(b_0t^2+b_1t+b_2) .
$$

Then, integrating by parts

$$
L[u]=\int_Ce^{zt}\Big\{-\frac{d}{dt}\big[(a_0t^2+a_1t+a_2)v(t)\big]+(b_0t^2+b_1t+b_2)v(t)\Big\}dt+\Big\{(a_0t^2+a_1t+a_2)v(t)e^{zt}\Big\}_C .
$$

We require

$$
-\frac{d}{dt}\big[(a_0t^2+a_1t+a_2)v(t)\big]+(b_0t^2+b_1t+b_2)v(t)=0\quad\&\quad \big\{Q(z,t)\big\}=\big\{(a_0t^2+a_1t+a_2)v(t)e^{zt}\big\}_C=0 .
$$

In principle $v(t)$ can be found:

$$
\frac{d}{dt}\ln v=\frac{b_0t^2+(b_1-2a_0)t+b_2-a_1}{a_0t^2+a_1t+a_2}=\mu+\frac{\lambda_1}{t-\alpha_1}+\frac{\lambda_2}{t-\alpha_2},
$$

that is,

$$
v=e^{\mu t}(t-\alpha_1)^{\lambda_1}(t-\alpha_2)^{\lambda_2},\qquad Q(z,t)=a_0e^{(\mu+z)t}(t-\alpha_1)^{\lambda_1+1}(t-\alpha_2)^{\lambda_2+1} .
$$

Choice of integration path:

1.  $\mathrm{Re}\,\lambda_1,\mathrm{Re}\,\lambda_2>-1$: $t=\alpha_1\ \longrightarrow\ t=\alpha_2$.

2.  $\lambda_1$, $\lambda_2$ both non-integers: double-circuit contour (left figure below).

3.  $\mathrm{Re}\,(\mu+z)>0$ and some $\lambda_i$ is not an integer: start from $-\infty$, go once around $\alpha_i$ and return to $-\infty$ (right figure below).

![Figure 1](/posts/mathematical-physics-equations-note-1/fig_1.png)

*Labels: 双周围道 = double-circuit contour, 绕 = around, 的回路 = loop of.*

**Example 12**  The Bessel equation becomes ($y=z^\nu u(z)$)

$$
zu''+(2\nu+1)u'+zu=0,
$$

we have $v(t)=A(1+t^2)^{\nu-\frac12}$. For $\mathrm{Re}\,\nu>-\frac12$, replace $t$ by $it$, and the integration path becomes $t$ from $-1$ to $1$ (without the replacement it would be $-i$ to $i$). Specify $\arg(1-t^2)=0$, then

$$
y(z)=Az^\nu\int_{-1}^{1}e^{-izt}(1-t^2)^{\nu-\frac12}\,dt .
$$

Expand in a power series in $z$ $\Rightarrow$ compare $\Rightarrow$

$$
y(z)=\frac{(z/2)^\nu}{\sqrt\pi\,\Gamma(\nu+\frac12)}\int_{-1}^{1}e^{izt}(1-t^2)^{\nu-\frac12}\,dt .
$$

Let $t=\cos\theta$,

$$
J_\nu(z)=\frac{(z/2)^\nu}{\sqrt\pi\,\Gamma(\nu+\frac12)}\int_0^{\pi}e^{iz\cos\theta}\sin^{2\nu}\theta\,d\theta .
$$

**Euler transform**

$$
w(z)=\int_C(z-t)^\mu\,v(t)\,dt\qquad\text{(}\mu\text{ to be determined)},
$$

It is suitable for solving the **Fox-type equation** with three regular singular points (one of which is $\infty$):

$$
p_0=a_0z^2+b_0z+c_0,\qquad p_1=b_1z+c_1,\qquad p_2=c_2 .
$$

$$
\begin{aligned} p_0(z)&=p_0(t)+p_0'(t)(z-t)+\frac12p_0''(t)(z-t)^2=(a_0t^2+b_0t+c_0)+(2a_0t+b_0)(z-t)+a_0(z-t)^2,\\ p_1(z)&=p_1(t)+p_1'(t)(z-t)=(b_1t+c_1)+b_1(z-t),\\ p_2(z)&=p_2(t)=c_2 . \end{aligned}
$$

From this ($M_t[K(z,t)]=L_z[K(z,t)]$)

$$
\begin{aligned} L[w]&=\int_C\Big\{p_0(t)\mu(\mu-1)(z-t)^{\mu-2}+\big[p_0'(t)\mu(\mu-1)+p_1(t)\mu\big](z-t)^{\mu-1}\\ &\qquad+\Big[\frac12p_0''(t)\mu(\mu-1)+p_1'(t)\mu+p_2(t)\Big](z-t)^\mu\Big\}v(t)\,dt\\ &=\int_Cv(t)\Big\{p_0(t)\frac{\partial^2}{\partial t^2}-\big[p_0'(t)(\mu-1)+p_1(t)\big]\frac{\partial}{\partial t}\\ &\qquad+\Big[\frac12p_0''(t)\mu(\mu-1)+p_1'(t)\mu+p_2(t)\Big]\Big\}(z-t)^\mu\,dt\qquad\big(\{\cdots\}:\ M_t\ \text{operator}\big) . \end{aligned}
$$

Now choose the parameter such that

$$
\frac12p_0''(t)\mu(\mu-1)+p_1'(t)\mu+p_2(t)\equiv a_0\mu(\mu-1)+b_1\mu+c_2=0,
$$

then

$$
L[w]\equiv\int_Cv(t)\,M_t\big[(z-t)^\mu\big]\,dt,\qquad M_t=\alpha\frac{\partial^2}{\partial t^2}-\beta\frac{\partial}{\partial t},\quad \alpha=p_0(t),\quad \beta=p_0'(t)(\mu-1)+p_1(t) .
$$

integrating by parts

$$
L[w]=\int_C(z-t)^\mu\,\overline{M}_t[v(t)]\,dt+\Big\{Q\big[(z-t)^\mu,v(t)\big]\Big\}_C,
$$

$$
\overline{M}_t[v(t)]\equiv\frac{d^2}{dt^2}(\alpha v)+\frac{d}{dt}(\beta v)=\frac{d}{dt}\big[(\alpha v)'+(\beta v)\big],
$$

$$
Q\big[(z-t)^\mu,v(t)\big]\equiv-\mu\alpha v(z-t)^{\mu-1}-\big[(\alpha v)'+\beta v\big](z-t)^\mu .
$$

Take $v(t)$ satisfying $(\alpha v)'+\beta v=0$, that is

$$
v(t)=A\big[p_0(t)\big]^{-\mu}\exp\Big\{-\int^{t}\frac{p_1(\zeta)}{p_0(\zeta)}\,d\zeta\Big\},
$$

At this point

$$
Q\big[(z-t)^\mu,v(t)\big]=-\mu p_0(t)\,v\,(z-t)^{\mu-1} .
$$

This differs from the integrand only by a single-valued factor $\mu p_0(t)(z-t)^{-1}$, so the integration path $C$ can be a closed contour, and the integrand returns to its original value when $t$ goes around $C$ back to the starting point.

**Example 13** Hypergeometric equation

$$
z(1-z)\frac{d^2w}{dz^2}+\big[\gamma-(\alpha+\beta+1)z\big]\frac{dw}{dz}-\alpha\beta w(z)=0,
$$

Clearly of Fox type:

$$
p_0(z)=-z^2+z,\qquad p_1(z)=-(\alpha+\beta+1)z+\gamma,\qquad p_2(z)=-\alpha\beta .
$$

Following the steps above

$$
-\mu(\mu-1)-(\alpha+\beta+1)\mu-\alpha\beta=0,
$$

The solutions are $\mu=-\alpha$ or $\mu=-\beta$. $v(t)$ must satisfy

$$
v(t)=At^{-\mu}(1-t)^{-\mu}\exp\Big\{-\int^{t}\frac{\gamma-(\alpha+\beta+1)\zeta}{\zeta(1-\zeta)}\,d\zeta\Big\} .
$$

Take $\mu=-\alpha$,

$$
v(t)=At^{\alpha-\gamma}(1-t)^{\gamma-\beta-1},\qquad w(z)=A\int_Ct^{\alpha-\gamma}(1-t)^{\gamma-\beta-1}(z-t)^{-\alpha}\,dt,
$$

we have

$$
Q\big[(z-t)^\mu,v\big]=A\alpha\,t^{\alpha-\gamma+1}(1-t)^{\gamma-\beta}(z-t)^{-\alpha-1} .
$$

When $\mathrm{Re}\,\gamma>\mathrm{Re}\,\beta>0$, take $C$ along the straight line from $1$ to $\infty$ on the real axis

$$
w(z)=A\int_1^{\infty}t^{\alpha-\gamma}(1-t)^{\gamma-\beta-1}(z-t)^{-\alpha}\,dt\qquad\text{(as long as }z\notin[1,\infty)\text{)} .
$$

Substituting $t\to\frac1t$,

$$
w(z)=A'\int_0^{1}t^{\beta-1}(1-t)^{\gamma-\beta-1}(1-zt)^{-\alpha}\,dt .
$$

**Example 14**  The Legendre equation is also a typical Fox-type equation

$$
(1-x^2)y''-2xy'+\nu(\nu+1)y=0,
$$

It is likewise suited to the Euler transform

$$
y(x)=\int_C(x-t)^\mu\,v(t)\,dt .
$$

$\mu$ satisfies

$$
\mu(\mu-1)+2\mu-\nu(\nu+1)=0\ \Rightarrow\ \mu=\nu\ \ \text{or}\ \ \mu=-\nu-1 .
$$

Take $\mu=-\nu-1$, which gives $v(t)=A(1-t^2)^\nu$. Consider the case $\nu=n=0,1,2,\cdots$: take the integration path to be a contour around $t=x$ and restrict $A$ to a particular value, giving

> **[Schläfli formula]**
> 
> $$P_n(x)=\frac{1}{2\pi i}\oint_C\frac{(t^2-1)^n}{2^n(t-x)^{n+1}}\,dt .$$
>

Residue theorem $\Rightarrow$

> **[Rodrigues formula]**
> 
> $$P_n(x)=\frac{1}{2^nn!}\frac{d^n}{dx^n}(x^2-1)^n .$$
>

If we take a circular contour with radius $|x^2-1|^{1/2}$ centered at $x$, it can be written as **Laplace's first integral** representation

$$
P_n(x)=\frac1\pi\int_0^{\pi}\big(x+\sqrt{x^2-1}\cos\varphi\big)^n\,d\varphi .
$$

## Chapter 4.  Building the Model: Equations & Conditions for a Definite Solution

## 4.1 Mathematical-Physics Equations in Physics

### 4.1.1 Transverse vibration equation of a string

![Figure 2](/posts/mathematical-physics-equations-note-1/fig_2.png)

$$
(\rho\,dx)\frac{\partial^2u}{\partial t^2}=T\Big[\Big(\frac{\partial u}{\partial x}\Big)_{x+dx}-\Big(\frac{\partial u}{\partial x}\Big)_x\Big]=T\frac{\partial^2u}{\partial x^2}dx \ \Rightarrow\ \frac{\partial^2u}{\partial t^2}-a^2\frac{\partial^2u}{\partial x^2}=0,\qquad a=\sqrt{T/\rho}\ \ \text{(wave speed)} .
$$

If the string also experiences an external transverse force ($F(x)$ per unit length, right figure above), then the equation becomes

$$
\frac{\partial^2u}{\partial t^2}-a^2\frac{\partial^2u}{\partial x^2}=f(x),\qquad f(x)=\frac{F(x)}{\rho} .
$$

### 4.1.2 Rod vibration

![Figure 3](/posts/mathematical-physics-equations-note-1/fig_3.png)

*Labels: 平衡位置 = equilibrium position.*

Through cross-section $x$ it is acted on by the elastic force $P(x,t)S$; through cross-section $x+dx$ it is acted on by the elastic force $P(x+dx,t)S$ (tension positive)

$$
\Rightarrow\ dm\frac{\partial^2u}{\partial t^2}=\big[P(x+dx,t)-P(x,t)\big]S,\qquad dm=\rho S\,dx\ \Rightarrow\ \rho\frac{\partial^2u}{\partial t^2}=\frac{\partial P}{\partial x} .
$$

Neglect the deformation of the rod in the perpendicular direction. Hooke's law: the stress $P$ is proportional to the strain $\frac{\partial u}{\partial x}$

$$
P=E\frac{\partial u}{\partial x}\qquad(E\text{: Young\'s modulus}),
$$

we obtain

> **[Wave equation]**
> 
> $$\frac{\partial^2u}{\partial t^2}-a^2\frac{\partial^2u}{\partial x^2}=0,\qquad a=\sqrt{E/\rho} .$$
>
> Three-dimensional space
> 
> $$\frac{\partial^2u}{\partial t^2}-a^2\Big(\frac{\partial^2u}{\partial x^2}+\frac{\partial^2u}{\partial y^2}+\frac{\partial^2u}{\partial z^2}\Big)=0 .$$
>

**Laplace operator**

$$
\nabla^2=\frac{\partial^2}{\partial x^2}+\frac{\partial^2}{\partial y^2}+\frac{\partial^2}{\partial z^2}=\nabla\cdot\nabla \ \Rightarrow\ \frac{\partial^2u}{\partial t^2}-a^2\nabla^2u=0 .
$$

### Heat conduction equation

**Fourier's law**

$$
q=-k\frac{\partial u}{\partial x}\qquad\text{($q$: heat flux density; $u$: temperature)} .
$$

Note:

1.  $k$ depends on $u$, but $u$ varies little, so it is treated as approximately constant;

2.  This is a law under steady conditions, requiring $u$ not to change with time;

3.  It does not apply to processes in which the temperature changes rapidly with time.

Three dimensions: $\vec q=-k\nabla u$.

Net heat flowing into a unit volume per unit time: $x$ direction

![Figure 4](/posts/mathematical-physics-equations-note-1/fig_4.png)

$$
k\Big(\frac{\partial^2u}{\partial x^2}\Big)dx\,dy\,dz\,dt ;
$$

$y$, $z$: $\cdots$; total: $k\nabla^2u\,dx\,dy\,dz\,dt$.

(Heat) with no other energy sources:

$$
dQ_{\text{abs}}=k\nabla^2u\,dx\,dy\,dz\,dt=c(\rho\,dx\,dy\,dz)\cdot du \ \Rightarrow\ \frac{\partial u}{\partial t}-\kappa\nabla^2u=0,\qquad \kappa=\frac{k}{\rho c},
$$

$\kappa$: diffusivity (thermal diffusivity).

With a heat source:

$$
k\nabla^2u\,dx\,dy\,dz\,dt+F(x,y,z,t)\,dx\,dy\,dz\,dt=\rho c\,dx\,dy\,dz\,du
$$

$$
\Rightarrow\ \frac{\partial u}{\partial t}-\kappa\nabla^2u=\frac1{\rho c}F(x,y,z,t)=f(x,y,z,t) .
$$

$\Rightarrow$ At the microscopic level: heat transfer $\iff$ exchange of particle energy $\Downarrow$ generalizes to other inhomogeneities.

**Diffusion equation**

$$
\frac{\partial u}{\partial t}-D\nabla^2u=f(x,y,z,t),
$$

$u$: molecular concentration; $D$: diffusivity; $f(x,y,z,t)$: molecular production rate per unit volume per unit time.

### 4.1.4 Steady-state problems

Heat conduction problem

$$
\frac{\partial u}{\partial t}-\kappa\nabla^2u=\frac1{\rho c}F(x,y,z,t)=f(x,y,z,t),
$$

At steady temperature $\nabla^2u=-f/\kappa$, Poisson; $f=0$ $\Rightarrow$ Laplace: $\nabla^2u=0$.

Electrostatic field, Gauss: $\nabla\cdot\vec E=\rho/\varepsilon_0$ $\Rightarrow$ $\nabla^2u=-\rho/\varepsilon_0$. If $\rho=0$ $\Rightarrow$ $\nabla^2u=0$, the Laplace equation for the electrostatic potential.

Wave equation $\dfrac{\partial^2u}{\partial t^2}-a^2\nabla^2u=0$. If $u$ varies periodically in time, i.e.

$$
u(x,y,z,t)=v(x,y,z)e^{-i\omega t},
$$

$v(x,y,z)$ satisfies the Helmholtz equation

> **[Helmholtz equation]**
> 
> $$\nabla^2v(x,y,z)+k^2v(x,y,z)=0,\qquad k=\omega/a\ \ \text{(wavenumber, spatial frequency)} .$$
>

Wave equation; wave process; **hyperbolic equation**.

Heat conduction equation; diffusion process; **parabolic equation**.

Poisson, Laplace, Helmholtz; steady state; **elliptic equation**.

## 4.2 Boundary Conditions & Initial Conditions

A definite solution also needs boundary conditions & initial conditions.

The **initial condition** should completely describe the state of every point inside the medium and on its boundary at the initial time ($t=0$).

- Wave equation: the initial displacement and velocity must be given

$$
u\big|_{t=0}=\varphi(x,y,z),\qquad \frac{\partial u}{\partial t}\Big|_{t=0}=\psi(x,y,z),\qquad (x,y,z)\in\overline V .
$$

- Heat conduction equation: give

$$
u\big|_{t=0}=\varphi(x,y,z),\qquad (x,y,z)\in\overline V .
$$

### 4.2.1 Boundary conditions

Principle: the **boundary condition** should completely describe the state of every point on the boundary at any time ($t\ge0$).

**Example 15** Transverse vibration of a string  Both ends of the string fixed: $u\big|_{x=0}=u\big|_{x=l}=0$.

Longitudinal vibration of a rod: end $x=0$ fixed $\Rightarrow$ boundary condition $u\big|_{x=0}=0$. End $x=l$ is acted on by an external force, then infinitesimal-element analysis:

![Figure 5](/posts/mathematical-physics-equations-note-1/fig_5.png)

$$
F(t)S-P(l-\varepsilon,t)S=\rho\varepsilon S\frac{\partial^2u}{\partial t^2} \ \overset{\varepsilon\to0}{\Longrightarrow}\ P(l,t)=F(t),
$$

$$
P=E\frac{\partial u}{\partial x}\ \Rightarrow\ \frac{\partial u}{\partial x}\Big|_{x=l}=\frac1EF(t) .
$$

Zero external force $\Rightarrow$ end $x=l$ is free: $\dfrac{\partial u}{\partial x}\Big|_{x=l}=0$.

If $F(t)$ is unknown and is supplied by the elastic force of a spring, then

$$
F(t)=-k\big[u(l,t)-u_0\big]\ \Rightarrow\ \Big[\frac{\partial u}{\partial x}+\frac kEu\Big]\Big|_{x=l}=\frac kEu_0 .
$$

**Boundary problems of heat conduction**: several common types.

1.  Temperature at each boundary point known: $u\big|_\Sigma=\varphi(\Sigma,t)$, where $\Sigma$ denotes a variable point on the boundary and also the coordinates of these points.

2.  Heat flux known:

$$
\frac{\partial u}{\partial n}\Big|_\Sigma=\frac1k\psi(\Sigma,t),
$$

$\dfrac{\partial}{\partial n}$ is called the **normal derivative**, $\dfrac{\partial}{\partial n}=\vec n\cdot\nabla$. Adiabatic boundary: $\dfrac{\partial u}{\partial n}\Big|_\Sigma=0$.

3.  The medium at the boundary dissipates heat through the boundary according to Newton's law of cooling

$$
\Rightarrow\ -k\frac{\partial u}{\partial n}\Big|_\Sigma=H\big(u|_\Sigma-u_0\big),\qquad\text{i.e.}\quad \Big[\frac{\partial u}{\partial n}+hu\Big]_\Sigma=hu_0 .
$$

> **[Three types of boundary conditions]**
> 
> $$\text{①}\ \ u\big|_\Sigma=\varphi(\Sigma,t);\qquad \text{②}\ \ \frac{\partial u}{\partial n}\Big|_\Sigma=f(\Sigma,t);\qquad \text{③}\ \ \Big[\frac{\partial u}{\partial n}+hu\Big]_\Sigma=f(\Sigma,t) .$$
>

Note:

- The form of the boundary condition need not be the same at all boundary points;

- For unbounded space, the limiting behavior at infinity must be given.

Boundary conditions are very different from initial conditions! A first-order ODE has no boundary conditions!

### 4.2.2 Junction conditions

Each medium has its own independent equation, and the forms may differ from one another; **junction conditions** must be imposed on the interfaces between them.

**Example 16**

- Heat conduction junction condition: the temperature and the heat flux perpendicular to the interface are equal;

- Rod vibration junction: the amplitude at the interface & the force are equal;

- Electrostatic field: the potential is continuous, the electric displacement perpendicular to the interface is equal, and the electric field parallel to the interface is equal.

## 4.3 Well-Posedness of Problems with Definite-Solution Conditions

$$
\text{PDE}+\text{conditions for a definite solution}=\text{definite-solution problem} .
$$

> **[Well-posedness]**
>
> Existence of a solution; —; are too many conditions mutually contradictory?
>
> Uniqueness; —; the conditions are exactly sufficient.
>
> Stability; —; a small change in the given conditions changes the solution only slightly.
>
> The three together are called **well-posedness**; all satisfied $\iff$ **well-posed**.

## Chapter 5.  General Solutions of Linear Partial Differential Equations

## 5.1 Ordinary Differential Equations

**Example 17**

Equation; form of particular solution; repeated root of the characteristic equation, second solution.

Constant coefficients; $y''+by'+cy=0$; $y=e^{rx}$; $y=xe^{rx}$.

Euler; $x^2y''+bxy'+cy=0$; $y=x^\rho$; $y=\ln x\cdot x^\rho$.

By the superposition of solutions, we obtain the general solution.

For the inhomogeneous case $L[y(x)]=f(x)$, first find a particular solution $y^*$.

**Variation of parameters**: let $y^*=c_1(x)y_1+c_2(x)y_2$

$$
\Rightarrow\ \begin{cases} c_1'y_1+c_2'y_2=0,\\ c_1'y_1'+c_2'y_2'=f . \end{cases}
$$

The general solution finally has the form

$$
y(x)=c_1y_1(x)+c_2y_2(x)+y^* .
$$

If $f(x)$ is a simple function, a particular solution can be guessed:

- Constant-coefficient equation: $f(x)=x^n$, $y^*(x)=\sum_{k=0}^{n+2}a_kx^k$; $f(x)=e^{ax}$, $y^*=Ae^{ax}$.

- Euler: $f(x)=x^n$, $y^*=Ax^n$; if $f(x)=x^n$ is a root of the equation, set $y^*=A\ln x\cdot x^n$; for a repeated root, set $y^*=A\ln^2x\cdot x^n$.

## 5.2 Linear Partial Differential Equations

Wave equation; $\dfrac{\partial^2u}{\partial t^2}-a^2\nabla^2u=f$; $L=\dfrac{\partial^2}{\partial t^2}-a^2\nabla^2$.

Heat conduction equation; $\dfrac{\partial u}{\partial t}-\kappa\nabla^2u=f$; $L=\dfrac{\partial}{\partial t}-\kappa\nabla^2$.

Poisson equation; $\nabla^2u=f$; $L=\nabla^2$.

Written uniformly as $L[u]=f$.

> **[Thm (superposition of solutions)]**
>
> - $L[u_1]=0$, $L[u_2]=0$ $\Rightarrow$ $L[c_1u_1+c_2u_2]=0$;
>
> - $L[u_1]=f$, $L[u_2]=f$ $\Rightarrow$ $L[u_1-u_2]=0$, $u_1-u_2$ is a solution of the homogeneous equation;
>
> - $L[u_1]=f_1$, $L[u_2]=f_2$ $\Rightarrow$ $L[c_1u_1+c_2u_2]=c_1f_1+c_2f_2$.

## 5.3 Linear PDEs in Two Independent Variables

General form:

$$
\begin{aligned} &A_0\frac{\partial^nu}{\partial x^n}+A_1\frac{\partial^nu}{\partial y\,\partial x^{n-1}}+\cdots+A_n\frac{\partial^nu}{\partial y^n} +B_0\frac{\partial^{n-1}u}{\partial x^{n-1}}+\cdots+B_{n-1}\frac{\partial^{n-1}u}{\partial y^{n-1}}\\ &+\cdots+M\frac{\partial u}{\partial x}+N\frac{\partial u}{\partial y}+Pu=f(x,y) . \end{aligned}
$$

Linear operator

$$
\begin{aligned} L[D_x,D_y]=\ &A_0D_x^n+A_1D_x^{n-1}D_y+\cdots+A_nD_y^n+B_0D_x^{n-1}+\cdots+B_{n-1}D_y^{n-1}+MD_x+ND_y+P,\\ &D_x\equiv\frac{\partial}{\partial x},\qquad D_y\equiv\frac{\partial}{\partial y} . \end{aligned}
$$

## 5.4 General Solutions of Homogeneous Linear PDEs with Constant Coefficients, 1

Homogeneous form

$$
\big[A_0D_x^n+\cdots+A_nD_y^n\big]u(x,y)=0,
$$

Written as

$$
L[D_x,D_y]=A_0(D_x-\alpha_1D_y)\cdots(D_x-\alpha_nD_y) .
$$

Take the trial solution $u(x,y)=\phi(y+\alpha x)$,

$$
D_x^ku=\alpha^k\phi^{(k)}(y+\alpha x),\qquad D_y^lu=\phi^{(l)}(y+\alpha x),\qquad D_x^kD_y^lu=\alpha^k\phi^{(k+l)}(y+\alpha x) .
$$

Substituting into the equation gives

$$
\big[A_0\alpha^n+A_1\alpha^{n-1}+\cdots+A_n\big]\phi^{(n)}(y+\alpha x)=0 .
$$

We need $\phi^{(n)}(y+\alpha x)$ not identically zero, so

$$
A_0\alpha^n+\cdots+A_n=A_0(\alpha-\alpha_1)(\alpha-\alpha_2)\cdots(\alpha-\alpha_n)=0,
$$

The solutions are $\alpha=\alpha_i$, $i=1,2,\cdots,n$.

If the $\alpha_i$ are all distinct, the general solution is

$$
u=\phi_1(y+\alpha_1x)+\cdots+\phi_n(y+\alpha_nx) .
$$

**Example 18** 5.4.1

$$
\frac{\partial^2u}{\partial x^2}-a^2\frac{\partial^2u}{\partial y^2}=0,
$$

The auxiliary equation $\alpha^2-a^2=0$ $\Rightarrow$ $\alpha_1=a$, $\alpha_2=-a$. The general solution is

$$
u=\phi_1(y+ax)+\phi_2(y-ax) .
$$

$\bigstar$ Repeated roots

- Double root $(D_x-\alpha D_y)^2u=0$, the general solution is

$$
u=x\phi_1(y+\alpha x)+\phi_2(y+\alpha x)\qquad\text{(differentiating with respect to }\alpha\text{ gives the second solution)} .
$$

- $n$-fold root $(D_x-\alpha D_y)^nu=0$, the general solution is

$$
u=x^{n-1}\phi_1(y+\alpha x)+x^{n-2}\phi_2(y+\alpha x)+\cdots+\phi_n(y+\alpha x) .
$$

**Example 19**  $(D_x^2-2D_xD_y+D_y^2)u=0$,

$$
u=x\phi_1(y+x)+\phi_2(y+x) .
$$

## 5.5 Traveling-Wave Solutions of the Wave Equation

The general solution of the wave equation $\dfrac{\partial^2u}{\partial t^2}-a^2\dfrac{\partial^2u}{\partial x^2}=0$ is

> **[Traveling-wave solution]**
> 
> $$u=\underbrace{f(x-at)}_{\text{right-moving}}+\underbrace{g(x+at)}_{\text{left-moving}},$$
>
> The two are independent and do not interfere; $f$ and $g$ are determined by the conditions for a definite solution.
>

**Example 20** 5.5.1 (definite-solution problem of the 1D wave equation)

$$
\begin{cases} \dfrac{\partial^2u}{\partial t^2}-a^2\dfrac{\partial^2u}{\partial x^2}=0, & -\infty< x<+\infty,\ t>0,\\[2mm] u(x,t)\big|_{t=0}=\varphi(x),\\[1mm] \dfrac{\partial u}{\partial t}\Big|_{t=0}=\psi(x) . \end{cases}
$$

We already know $u=f(x-at)+g(x+at)$

$$
\Rightarrow\ \begin{cases} f(x)+g(x)=\varphi(x),\\ a\big[f'(x)-g'(x)\big]=-\psi(x) \end{cases} \ \Rightarrow\ f(x)-g(x)=-\frac1a\int_0^x\psi(\xi)\,d\xi+C
$$

$$
\Rightarrow\ f(x)=\frac12\varphi(x)-\frac1{2a}\int_0^x\psi(\xi)\,d\xi+\frac C2,\qquad g(x)=\frac12\varphi(x)+\frac1{2a}\int_0^x\psi(\xi)\,d\xi-\frac C2 .
$$

Hence

$$
\begin{aligned} u(x,t)&=\frac12\varphi(x-at)-\frac1{2a}\int_0^{x-at}\psi(\xi)\,d\xi+\frac C2+\frac12\varphi(x+at)+\frac1{2a}\int_0^{x+at}\psi(\xi)\,d\xi-\frac C2 \end{aligned}
$$

> **[d'Alembert solution]**
> 
> $$u(x,t)=\frac12\big[\varphi(x-at)+\varphi(x+at)\big]+\frac1{2a}\int_{x-at}^{x+at}\psi(\xi)\,d\xi .$$
>

Traveling-wave solution, **d'Alembert's formula**.

![Figure 6](/posts/mathematical-physics-equations-note-1/fig_6.png)

*Labels: 影响范围 = range of influence, 依赖范围 = domain of dependence.*

## 5.6 Qualitative Discussion of the Laplace Equation

Two-dimensional Laplace:

$$
\nabla^2u=\Big(\frac{\partial^2}{\partial x^2}+\frac{\partial^2}{\partial y^2}\Big)u=0,
$$

The general solution is

$$
u=\phi_1(x+iy)+\phi_2(x-iy) .
$$

Solutions of the equation: two-dimensional harmonic functions, the real or imaginary part of an analytic function $f(x+iy)=u(x,y)+iv(x,y)$.

Analytic functions satisfy the mean-value theorem

$$
f(a)=\frac{1}{2\pi}\oint_{|z-a|=R}f(z)\,d\theta .
$$

Taking real and imaginary parts separately

$$
u(x_0,y_0)=\frac1{2\pi R}\oint_Cu(x,y)\,dl,\qquad C:\ |z-a|=R .
$$

Therefore, if $u(x,y)\neq$ constant, the maximum and minimum can occur only on the circle.

## 5.7 General Solutions of Homogeneous Linear PDEs with Constant Coefficients, 2

If $L[D_x,D_y]$ is not a homogeneous expression in $D_x$, $D_y$, first consider the first-order PDE

$$
(D_x-\alpha D_y-\beta)u=0 .
$$

For $\beta=0$ the solution is $u=\phi(y+\alpha x)$. For $\beta\neq0$, set the solution as $u=f(x)\phi(y+\alpha x)$ (variation of constants) and substitute

$$
f(x)(D_x-\alpha D_y)\phi(y+\alpha x)+\phi(y+\alpha x)(D_x-\beta)f(x)=\phi(y+\alpha x)\big(f'(x)-\beta f(x)\big) .
$$

$\phi$ is not identically zero, so

$$
f'(x)-\beta f(x)=0\ \Rightarrow\ f(x)=e^{\beta x} .
$$

The general solution of the PDE $(D_x-\alpha D_y-\beta)u=0$ is

>
> $$u(x,y)=e^{\beta x}\phi(y+\alpha x),\qquad \beta=0\ \text{is a special case} .$$
>

Q: can we take $u(x,y)=g(y)\phi^*(y+\alpha x)$? ($x$ and $y$ are symmetric) We should get

$$
u(x,y)=e^{-\frac{\beta}{\alpha}y}\phi^*(y+\alpha x)=e^{-\frac{\beta}{\alpha}(y+\alpha x)}\phi^*(y+\alpha x)\cdot e^{\beta x}=\psi(y+\alpha x)\cdot e^{\beta x},
$$

consistent.

when $L[D_x,D_y]$ is not a homogeneous expression in $D_x$, $D_y$, but can be factored into $n$ linear factors $(D_x-\alpha_iD_y-\beta_i)$, there are solutions $e^{\beta_i x}\phi_i(y+\alpha_ix)$.

Repeated linear factors ($\overset{\ \partial/\partial\alpha\ }{\Longrightarrow}$):

$$
u(x,y)=xe^{\beta x}\phi_1(y+\alpha x)+e^{\beta x}\phi_2(y+\alpha x) .
$$

**Example 21**  Solve the equation

$$
\frac{\partial^2u}{\partial x^2}-\frac{\partial^2u}{\partial x\,\partial y}-2\frac{\partial^2u}{\partial y^2}+2\frac{\partial u}{\partial x}+2\frac{\partial u}{\partial y}=0
$$

$$
\Rightarrow\ (D_x^2-D_xD_y-2D_y^2+2D_x+2D_y)u=(D_x+D_y)(D_x-2D_y+2)u=0 .
$$

The solutions are $u_1(x,y)=\phi_1(y-x)$, $u_2(x,y)=e^{-2x}\phi_2(y+2x)$. The general solution is

$$
u=\underbrace{\phi(y-x)}_{\text{forward wave}}+\underbrace{e^{-2x}}_{\text{decay factor}}\underbrace{\psi(y+2x)}_{\text{backward wave}} .
$$

## 5.8 General Solutions of Inhomogeneous Linear Equations with Constant Coefficients

$$
L[D_x,D_y]u=f(x,y) .
$$

The general solution of the corresponding homogeneous equation has been found; now find one particular solution $u_0$:

$$
u_0=\frac1{L[D_x,D_y]}f(x,y) .
$$

Some special cases:

- $\bigstar$ $f(x,y)\sim e^{ax+by}$:

$$
\frac1{L[D_x,D_y]}f(x,y)=\frac1{L[a,b]}e^{ax+by} .
$$

If $L[a,b]=0$, e.g. $L[D_x,D_y]=bD_x-aD_y$, then let $u(x,y)=g(x,y)e^{ax+by}$

$$
\Rightarrow\ (bD_x-aD_y)g(x,y)=1,
$$

There are infinitely many solutions, e.g. $g(x,y)=x/b$.

**Example 22**  $(2D_x-3D_y)(D_x+D_y)u=5e^{x-y}$. General solution of the homogeneous equation $\phi(y-x)+\psi(2y+3x)$; inhomogeneous particular solution (let $u_0=g(x,y)e^{x-y}$)

$$
u_0=\frac5{(2D_x-3D_y)(D_x+D_y)}e^{x-y}=\frac1{D_x+D_y}e^{x-y}=xe^{x-y} .
$$

General solution:

$$
u(x,y)=\phi(y-x)+\psi(2y+3x)+xe^{x-y} .
$$

- $\bigstar$ $f(x,y)\sim\cos(ax+by)$: Euler's formula.

- $\bigstar$ $f(x,y)\sim e^{ax+by}g(x,y)$:

$$
u_0=\frac1{L[D_x,D_y]}e^{ax+by}g(x,y)=\frac{e^{ax+by}}{L[D_x+a,D_y+b]}g(x,y),
$$

$L[D_x,D_y]u_0=e^{ax+by}g(x,y)$,

$$
\begin{aligned} L[D_x,D_y]\Big(\frac{u_0}{e^{ax+by}}\Big)&=\frac1{e^{ax+by}}L[D_x,D_y]u_0+u_0L[-a,-b]e^{-ax-by}\\ &=g(x,y)-u_0L[a,b]e^{-ax-by} \end{aligned}
$$

$$
\Rightarrow\ L[D_x+a,D_y+b]\Big(\frac{u_0}{e^{ax+by}}\Big)=g(x,y)\ \Rightarrow\ u_0=e^{ax+by}\frac{g(x,y)}{L[D_x+a,D_y+b]} .
$$

- $\bigstar$ $f(x,y)\sim x^my^n$: expand $1/L[D_x,D_y]$ as a power series in $D_x$, $D_y$ and solve.

**Example 23**  $(D_x^2-2D_xD_y+D_y^2)u=12xy$ particular solution:

$$
\begin{aligned} u_0&=\frac{12}{(D_x-D_y)^2}xy=\frac{12}{D_x^2}\Big(1-\frac{D_y}{D_x}\Big)^{-2}xy =\frac{12}{D_x^2}\Big[1+2\frac{D_y}{D_x}+\cdots\Big]xy\\ &=\frac{12}{D_x^2}\Big(xy+\frac2{D_x}x\Big)=12\Big(\frac16x^3y+\frac1{12}x^4\Big)=x^4+2x^3y . \end{aligned}
$$

- $\bigstar$ $f(x,y)\sim f^{(n)}(ax+by)$, and $L[D_x,D_y]$ is a homogeneous polynomial in $D_x$, $D_y$ of degree $n$, if $L[a,b]\neq0$:

$$
\frac1{L[D_x,D_y]}f^{(n)}(ax+by)=\frac1{L[a,b]}f(ax+by) .
$$

**Example 24**  $(D_x^2+D_y^2)u=12(x+y)$. Particular solution:

$$
u_0=\frac{12}{D_x^2+D_y^2}(x+y)=\frac{12}{1^2+1^2}\cdot\Big[\frac16(x+y)^3\Big]=(x+y)^3 .
$$

General solution of the homogeneous equation $u=\phi(x+iy)+\psi(x-iy)$; general solution

$$
u=(x+y)^3+\phi(x+iy)+\psi(x-iy) .
$$

For $L[a,b]=0$, let us discuss $(D_x-\alpha D_y)u=\phi(x)\psi(y+\alpha x)$:

$$
u_0(x,y)=f(x)\psi(y+\alpha x)\ \Rightarrow\ f'(x)=\phi(x),
$$

$(D_x-\alpha D_y)\big[f(x)\psi(y+\alpha x)\big]=f'(x)\psi(y+\alpha x)=\phi(x)\psi(y+\alpha x)$. From this we get:

$$
\frac1{D_x-\alpha D_y}f'(x)\psi(y+\alpha x)=f(x)\psi(y+\alpha x) .
$$

Further:

$$
\frac1{(D_x-\alpha D_y)^n}f^{(n)}(x)\psi(y+\alpha x)=f(x)\psi(y+\alpha x) .
$$

**Example 25**  $(D_x^2-6D_xD_y+9D_y^2)u=6x+2y$

$$
\Rightarrow\ u_0=\frac2{(D_x-3D_y)^2}(y+3x)=\frac2{(D_x-3D_y)^2}\Big(\frac12x^2\Big)''(y+3x)=x^2(y+3x) .
$$

The general solution of the equation is

$$
u(x,y)=x^2(y+3x)+x\phi(y+3x)+\psi(y+3x) .
$$

> **[In general]**
> 
> $$\frac1{(D_x-\alpha D_y)^n}f^{(n)}(x)\psi(y+\alpha x)=f(x)\psi(y+\alpha x) .$$
>

Q: how do we solve the equation $(D_x-\alpha D_y)u=\phi(y)\psi(y+\alpha x)$ (roles exchanged) and $(D_x-\alpha D_y)u=\phi(x,y)\psi(y+\alpha x)$?

## 5.9 A Special Class of Homogeneous Differential Equations with Variable Coefficients

Let us discuss terms of the form $x^my^nD_x^mD_y^nu$ — the exponential substitution. Let $x=e^t$, $y=e^s$, $t=\ln x$, $s=\ln y$, then

$$
D_t=xD_x,\qquad D_s=yD_y\qquad\text{(change of variables)},
$$

$$
x^2D_x^2=D_t(D_t-1),\quad x^3D_x^3=D_t(D_t-1)(D_t-2),\quad\cdots;
$$

$$
y^2D_y^2=D_s(D_s-1),\quad y^3D_y^3=D_s(D_s-1)(D_s-2) .
$$

In general

>
> $$x^my^nD_x^mD_y^n=D_t(D_t-1)\cdots(D_t-m+1)\times D_s(D_s-1)\cdots(D_s-n+1) .$$
>

Terms of the form $x^my^nD_x^mD_y^n$ can be handled by this substitution.

**Example 26**

$$
x^2\frac{\partial^2u}{\partial x^2}-y^2\frac{\partial^2u}{\partial y^2}+x\frac{\partial u}{\partial x}-y\frac{\partial u}{\partial y}=0 .
$$

Make the transformation $x=e^t$, $y=e^s$, then

$$
\big[D_t(D_t-1)-D_s(D_s-1)+D_t-D_s\big]u=0\ \Rightarrow\ (D_t^2-D_s^2)u=0,\quad (D_t+D_s)(D_t-D_s)u=0 .
$$

then the general solution is

$$
u=f(s+t)+g(s-t)=f(\ln xy)+g\Big(\ln\frac yx\Big)=\psi(xy)+\phi\Big(\frac yx\Big) .
$$

## 5.10 Qualitative Discussion of the Heat Conduction Equation

$\bigstar$ Heat conduction equation

$$
\frac{\partial u}{\partial t}-\kappa\frac{\partial^2u}{\partial x^2}=(D_t-\kappa D_x^2)u=0,
$$

The heat conduction equation has no traveling-wave solutions.

Treating $\kappa D_x^2$ as a constant independent of $t$, we have the formal solution

$$
u(x,t)=e^{\kappa tD_x^2}\phi(x)=\sum_{n=0}^\infty\frac{(\kappa t)^n}{n!}D_x^{2n}\phi(x),
$$

where $\phi(x)=u(x,t)\big|_{t=0}$. Considering boundary conditions at $\pm\infty$, we may take $\phi(x)=e^{ikx}$, which gives

$$
u_k(x,t)=e^{-\kappa k^2t+ikx} .
$$

Each given $k$ yields a particular solution of the equation, and for different $k$ the $u_k$ are independent of each other.

Superposing infinitely many particular solutions $\Rightarrow$ general solution

$$
u(x,t)=\sum_kA_ke^{-\kappa k^2t+ikx}\ \longrightarrow\ \int_{-\infty}^{+\infty}A(k)e^{-\kappa k^2t+ikx}\,dk .
$$

Taking $A(k)=1$, then

$$
u(x,t)=\sqrt{\frac{\pi}{\kappa t}}\,e^{-\frac{x^2}{4\kappa t}} .
$$

![Figure 7](/posts/mathematical-physics-equations-note-1/fig_7.png)

*Labels: 增大 = increasing.*

Note:

- For $t>0$, the temperature distribution at any time is Gaussian;

- Under time evolution, the Gaussian peak spreads;

- Irreversible;

- As $t\to0$, the temperature distribution is $\delta(x)$.

The speed of heat conduction is **infinite**. Fourier's conduction law applies when the temperature changes slowly, not when it changes too fast.

If the change is very fast:

$$
\varepsilon\frac{\partial^2u}{\partial t^2}+\Big[\frac{\partial u}{\partial t}-\kappa\frac{\partial^2u}{\partial x^2}\Big]=0,\qquad\varepsilon>0 .
$$

For small $\varepsilon$, the equation describes the heat conduction process, and $\varepsilon$ ensures that the conduction speed is not infinite; for very large $\varepsilon$, damped waves.

For the particular solution above, $u_k(x,t)=e^{-\kappa k^2t+ikx}$, we find that $\kappa\to i\kappa$ gives a wave solution

$$
\psi_k(x,t)=e^{-i\kappa k^2t+ikx}=e^{i(kx-\kappa k^2t)} .
$$

The phase velocity of the wave is $v=\kappa k$, which is not a constant. The corresponding equation

$$
\frac{\partial u}{\partial t}-i\kappa\frac{\partial^2u}{\partial x^2}=0,
$$

is equivalent to the free-particle Schrödinger equation $i\hbar\dfrac{\partial}{\partial t}\psi=-\dfrac{\hbar^2}{2m}\nabla^2\psi$.

## Ji Xiaoda, *Mathematical Physics Equations*, Chap. 1  Definite-Solution Problems of PDEs: Supplement & Review

$\triangle$ Linear PDEs $\Rightarrow$ first-order approximation of physical problems $\overset{\text{refinement}}{\Longrightarrow}$ nonlinear terms.

For example $\dfrac{\partial u}{\partial t}+a\dfrac{\partial u}{\partial x}=0$, adding a dispersion term $\dfrac{\partial^3u}{\partial x^3}$ & the nonlinear effect $u\dfrac{\partial u}{\partial x}$

$$
\Rightarrow\ \frac{\partial u}{\partial t}+a\frac{\partial u}{\partial x}+\alpha\frac{\partial^3u}{\partial x^3}+\beta u\frac{\partial u}{\partial x}=0\qquad\text{(third-order nonlinear equation)} .
$$

Transformation $\Rightarrow$ $\tau=\alpha t$, $\xi=x-at$, $\eta=\frac{\beta}{\alpha}u$ $\Rightarrow$ **KdV (Korteweg–de Vries) equation**

$$
\frac{\partial\eta}{\partial\tau}+\frac{\partial^3\eta}{\partial\xi^3}+\eta\frac{\partial\eta}{\partial\xi}=0 .
$$

Rescaling $\bar\tau=c_1\tau$, $\bar\xi=c_2\xi$, $\bar\eta=c_3\eta$ can change the coefficients. Commonly used:

$$
\frac{\partial\eta}{\partial\tau}+\frac{\partial^3\eta}{\partial\xi^3}+6\eta\frac{\partial\eta}{\partial\xi}=0 .
$$

$\triangle$ Classification of boundary conditions

- Type I boundary condition: $u\big|_{x=x_1}=\mu_1(t)$ (the driving of the boundary is known); $\mu_1(t)\equiv0$: homogeneous type I boundary condition, boundary fixed.

- Type II boundary condition: $\dfrac{\partial u}{\partial x}\Big|_{x=x_1}=f(t)$ (the load on the boundary is known); $f(t)\equiv0$: homogeneous type II boundary condition, boundary free.

- Type III boundary condition: $\Big(ku-T_1\dfrac{\partial u}{\partial x}\Big)=F_1(t)$ (elastic force + known load); $F_1(t)\equiv0$: homogeneous type III boundary condition, the known load is 0.

$\circ$ First-order linear (quasilinear) PDEs

**1.3.1 First-order linear PDE in two independent variables**

$$
\big[a(x,y)D_x+b(x,y)D_y+c(x,y)\big]u=f(x,y) .
$$

If $a(x,y)\equiv0$, $b(x,y)\neq0$:

$$
\frac{\partial u}{\partial y}+\frac{c(x,y)}{b(x,y)}u=\frac{f(x,y)}{b(x,y)},
$$

we obtain the general solution

$$
u(x,y)=e^{-\int\frac cb\,dy}\Big(\int\exp\Big(\int\frac cb\,dy\Big)\cdot\frac fb\,dy+g(x)\Big),\qquad g(x)\ \text{arbitrary function} .
$$

If $a(x,y)b(x,y)\neq0$, it cannot be integrated directly.

## References

1.  季孝达. *数学物理方程*. 北京: 科学出版社. 

2.  吴崇试. *数学物理方法*. 北京: 北京大学出版社.
