---
title: "😃Quantum Mechanics Note (2) | Heisenberg Picture, Central-Potential Problems, the WKB Approximation, Scattering Theory"
date: 2020-05-08T20:58:30+08:00
draft: false
math: true
tags: ["Quantum Mechanics", "Handwritten Notes"]
categories: ["Physics Notes"]
---

## Part.1 Heisenberg Picture, Central-Potential Problems

No updates for two months: in between came the midterms and grinding away on a paper. Procrastination is no good thing, but I'm still doing what my "quantum strength" allows and keep chewing through quantum mechanics☹️ Straight to the pictures, just for the record. Let's keep each other going🤘

<!--more-->

**Handwritten original (PDF):** [qm_02_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/qm_02/qm_02_handwritten.pdf)

**LaTeX typeset version (PDF):** [qm_02_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/qm_02/qm_02_latex.pdf)

> Originally published on Zhihu (in Chinese): <https://zhuanlan.zhihu.com/p/139096177>

---

**Orthogonality of $P_l(x)$**

$$
\int_{-1}^{+1}P_l(x)P_{l'}(x)\,dx=\frac{2}{2l+1}\,\delta_{ll'}
$$

**Recurrence relations of $P_l$**

$$
\begin{aligned} &(l+1)P_{l+1}-(2l+1)xP_l+lP_{l-1}=0\\ &xP_l'-P_{l-1}'=lP_l\\ &P_{l+1}'=xP_l'+(l+1)P_l\\ &P_{l+1}'-P_{l-1}'=(2l+1)P_l\\ &(x^2-1)P_l'=xlP_l-lP_{l-1}\\ &(2l+1)(x^2-1)P_l'=l(l+1)(P_{l+1}-P_{l-1}) \end{aligned}
$$

## Associated Legendre Polynomials

$$
(1-x^2)y''-2xy'+\Big(\lambda-\frac{m^2}{1-x^2}\Big)y=0
$$

Behavior near $x=+1$: let $z=1-x$,

$$
z(2-z)\frac{d^2y}{dz^2}+2(1-z)\frac{dy}{dz}+\Big(\lambda-\frac{m^2}{z(2-z)}\Big)y=0
$$

$$
\Rightarrow\quad \frac{d^2y}{dz^2}+\frac{2(1-z)}{z(2-z)}\frac{dy}{dz}+\Big[\frac{\lambda}{z(2-z)}-\frac{m^2}{z^2(2-z)^2}\Big]y=0
$$

For $z\approx0$ this becomes

$$
\frac{d^2y}{dz^2}+\frac1z\frac{dy}{dz}-\frac{m^2}{4z^2}y=0 .
$$

Let $y=z^s$; this gives $s(s-1)+s-\dfrac{m^2}{4}=0$, so $s=\pm\dfrac{|m|}{2}$.

But when $z\approx0$, $y\propto z^{-|m|/2}\to\infty$; so for $z\approx0$ we take $y\propto z^{|m|/2}=(1-x)^{|m|/2}$.

Likewise, at $x=-1$, $y\propto(1+x)^{|m|/2}$. So we can write the solution of the equation as

$$
y=(1+x)^{\frac{|m|}{2}}(1-x)^{\frac{|m|}{2}}v(x)=(1-x^2)^{\frac{|m|}{2}}v(x)
$$

$$
\begin{aligned} \Rightarrow\ &(1-x^2)\frac{d^2}{dx^2}\Big((1-x^2)^{\frac{|m|}{2}}v(x)\Big)-2x\frac{d}{dx}\Big((1-x^2)^{\frac{|m|}{2}}v(x)\Big) +\Big(\lambda-\frac{m^2}{1-x^2}\Big)(1-x^2)^{\frac{|m|}{2}}v(x)=0\\ \Rightarrow\ &(1-x^2)\frac{d}{dx}\Big(\frac{|m|}{2}(1-x^2)^{\frac{|m|}{2}-1}(-2x)v(x)+(1-x^2)^{\frac{|m|}{2}}v'(x)\Big)\\ &-2x\Big(\frac{|m|}{2}(1-x^2)^{\frac{|m|}{2}-1}(-2x)v(x)+(1-x^2)^{\frac{|m|}{2}}v'(x)\Big) +\Big(\lambda-\frac{m^2}{1-x^2}\Big)(1-x^2)^{\frac{|m|}{2}}v(x)=0\\ \Rightarrow\ &(1-x^2)\Big[\frac{|m|}{2}\frac{|m|-2}{2}(1-x^2)^{\frac{|m|}{2}-2}(-2x)^2v(x)+\frac{|m|}{2}(1-x^2)^{\frac{|m|}{2}-1}(-2)v(x)\\ &\qquad+\frac{|m|}{2}(1-x^2)^{\frac{|m|}{2}-1}(-2x)v'(x)+\frac{|m|}{2}(1-x^2)^{\frac{|m|}{2}-1}(-2x)v'(x)+(1-x^2)^{\frac{|m|}{2}}v''(x)\Big]\\ &-2x\Big(\frac{|m|}{2}(1-x^2)^{\frac{|m|}{2}-1}(-2x)v(x)+(1-x^2)^{\frac{|m|}{2}}v'(x)\Big) +\Big(\lambda-\frac{m^2}{1-x^2}\Big)(1-x^2)^{\frac{|m|}{2}}v(x)=0 \end{aligned}
$$

Rearranging gives

$$
\begin{aligned} &\Big[(m^2-2|m|)(1-x^2)^{\frac{|m|}{2}-1}x^2-|m|(1-x^2)^{\frac{|m|}{2}}+2|m|x^2(1-x^2)^{\frac{|m|}{2}-1}\\ &\qquad +\lambda(1-x^2)^{\frac{|m|}{2}}-m^2(1-x^2)^{\frac{|m|}{2}-1}\Big]v(x)\\ &+\Big(-2|m|(1-x^2)^{\frac{|m|}{2}}x-2x(1-x^2)^{\frac{|m|}{2}}\Big)v'(x)+(1-x^2)^{\frac{|m|}{2}+1}v''(x) \end{aligned}
$$

$$
\begin{aligned} \Rightarrow\ &(\lambda-|m|-m^2)(1-x^2)^{\frac{|m|}{2}}v-2(|m|+1)x(1-x^2)^{\frac{|m|}{2}}v'+(1-x^2)(1-x^2)^{\frac{|m|}{2}}v''=0\\ \Rightarrow\ &(1-x^2)v''-2(|m|+1)xv'+\big[\lambda-|m|(|m|+1)\big]v=0 \qquad(1) \end{aligned}
$$

Differentiating with respect to $x$:

$$
(1-x^2)v'''-2(|m|+2)xv''+\big[\lambda-(|m|+1)(|m|+2)\big]v'=0 \qquad(2)
$$

Comparing (1) and (2): the only change is $|m|\to(|m|+1)$, $v\to v'$.

For $m=0$, (1) is just the Legendre equation, so (1) can be obtained by differentiating the Legendre equation $|m|$ times, and thus

$$
v(x)=\frac{d^{|m|}}{dx^{|m|}}P_l(x),\qquad\text{then}\quad P_l^{|m|}=(1-x^2)^{\frac{|m|}{2}}\frac{d^{|m|}}{dx^{|m|}}P_l(x).
$$

From the Rodrigues formula

$$
P_l(x)=\frac{1}{2^l\,l!}\frac{d^l}{dx^l}(x^2-1)^l ,
$$

for $m\ge0$,

$$
\Rightarrow\quad P_l^{|m|}=\frac{1}{2^l\,l!}(1-x^2)^{\frac{|m|}{2}}\frac{d^{m+l}}{dx^{m+l}}(x^2-1)^l .
$$

One can prove

$$
P_l^{-m}(x)=(-1)^m\frac{(l-m)!}{(l+m)!}P_l^m(x).
$$

> **[Orthogonality of the associated Legendre functions]**
> 
> $$\int_{-1}^{+1}P_l^m(x)P_{l'}^m(x)\,dx=\frac{(l+m)!}{(l-m)!}\,\frac{2}{2l+1}\,\delta_{ll'}$$
>

## Spherical Harmonics

> **[Spherical harmonics]**
> 
> $$Y_{lm}(\theta,\varphi)=(-1)^m\sqrt{\frac{2l+1}{4\pi}\frac{(l-m)!}{(l+m)!}}\,P_l^m(\cos\theta)\,e^{im\varphi},\qquad l=0,1,2,\cdots,\quad m=l,l-1,\cdots,-l$$
>
> are called **spherical harmonics** (spherical harmonic functions). They are the common eigenfunctions of $(\hat l^2,\hat l_z)$.
>

The eigenvalues of both $\hat l^2$ and $\hat l_z$ are quantized: $l$ is the **orbital angular momentum quantum number**, $m$ the **magnetic quantum number**.

For a given $l$, the eigenfunction of $\hat l^2$ is not unique: there are $(2l+1)$ degenerate states; $Y_{lm}$ uses the eigenvalue of $\hat l_z$ to tell these degenerate states apart.

## 4.3.3　Complete Set of Commuting Observables (CSCO)

(complete set of commuting observables)

Systems with many degrees of freedom $\Rightarrow$ degeneracy.

With a set of mutually commuting observables $\hat A\,(\hat A_1,\hat A_2,\cdots)$, once a set of quantum numbers $\alpha$ is given, the degeneracy is lifted and the possible state of the system is uniquely determined.

$$
\forall\psi:\quad \psi=\sum_\alpha a_\alpha\psi_\alpha,\qquad a_\alpha=(\psi_\alpha,\psi),
$$

$|a_\alpha|^2$ is the probability that, in the state $\psi$, measuring $A$ yields $A_\alpha$.

Number of observables in a complete set (in general): classical degrees of freedom $+$ purely quantum extra degrees of freedom (e.g. parity, spin).

The choice is not unique. E.g. for a spinless particle in 3D space one can choose $\{\hat x,\hat y,\hat z\}$, or $\{\hat p_x,\hat p_y,\hat p_z\}$.

**Complete set of commuting conserved observables** CSCCO (a complete set of commuting conserved observables): generally includes the Hamiltonian of the system (when $\partial H/\partial t=0$).

The common eigenstates of a complete set of conserved quantities that includes $H$ are necessarily stationary states ($\psi_\alpha$ time-independent); the corresponding quantum numbers are called **good quantum numbers**. In such an expansion $|a_\alpha|^2$ does not change with time.

> **[Complete set of commuting observables (CSCO)]**
>
> If $\exists$ a set of mutually independent & mutually commuting Hermitian operators $\hat A\,(\hat A_1,\hat A_2,\cdots)$ whose common eigenstates are denoted $\psi_\alpha$, with $\alpha$ a complete set of quantum numbers, and if, once a set of quantum numbers $\alpha$ is given, the unique possible state of the system is determined (like coordinates), then $(\hat A_1,\hat A_2,\cdots)$ is said to form a **complete set of commuting observables** (CSCO), also called a complete set of commuting dynamical variables, or simply a complete set of observables.

By the superposition principle, any state $\psi$ of the system can be expanded in $\{\psi_\alpha\}$:

$$
\psi=\sum_\alpha a_\alpha\psi_\alpha .
$$

Using the orthonormality of $\psi_\alpha$, $a_\alpha=(\psi_\alpha,\psi)$; $|a_\alpha|^2$ is the probability that, in the state $\psi$, measuring the observable $A$ gives $A_\alpha$ (here we assume the quantum numbers $\alpha$, or the values $A_\alpha$, vary discretely). Expansions in the position and momentum representations work the same way.

If the Hamiltonian of the system does not depend explicitly on the time $t$, $\partial H/\partial t=0$, then $H$ is conserved. If the CSCO also contains $H$, then every observable in the complete set is conserved (all $\psi$ are eigenstates of $H$, so $\psi$ does not depend on $t$, so none of the observables of the CSCO depends on $t$).

In this case the CSCO is called a **complete set of commuting conserved observables** (CSCCO). The common eigenstates of a CSCCO containing $H$ are necessarily stationary states; the corresponding quantum numbers $\Rightarrow$ good quantum numbers. In such an expansion $|a_\alpha|^2$ does not change with time (but $a_\alpha$ can pick up a phase $e^{i\varphi}$).

**Example 1** One-dimensional harmonic oscillator　 $H$ (the Hamiltonian) by itself forms a CSCO. The energy eigenfunctions $\psi_n(x)$ (i.e. the common eigenstates) form a complete orthonormal set of functions. Any state of the 1D harmonic oscillator can be expanded in $\{\psi_n\}_{n=0}^{\infty}$, i.e. $\psi(x)=\sum_n a_n\psi_n$.

**Example 2** A particle moving in one dimension　 The momentum eigenstates (plane waves) are $\psi_p(x)\sim e^{ipx/\hbar}$. By the Fourier expansion theorem, any square-integrable wave function can be expanded in them:

$$
\psi(x)=\frac{1}{(2\pi\hbar)^{1/2}}\int_{-\infty}^{+\infty}\varphi(p)\,e^{ipx/\hbar}\,dp ,
$$

so the momentum $p$ forms a complete set of observables for a 1D particle.

**Example 3** Free particle in three dimensions　 $H=\hat{\vec p}^{\,2}/2m$, $[\hat{\vec p},H]=0$:

$$
[\hat{\vec p},H]=\hat{\vec p}\,\frac{\hat{\vec p}^{\,2}}{2m}-\frac{\hat{\vec p}^{\,2}}{2m}\,\hat{\vec p}=0 .
$$

The momentum $\vec p$ is conserved; the three components of $\vec p$, $(p_x,p_y,p_z)$, form a CSCO, and indeed a CSCCO. Their common eigenfunctions (eigenvalue $\vec p$, $-\infty< p_x,p_y,p_z<+\infty$ (real)) are $\psi_{\vec p}(\vec r)\sim e^{i\vec p\cdot\vec r/\hbar}$. Any (square-integrable) wave function $\psi(\vec r)$ can be expanded as

$$
\psi(\vec r)=\frac{1}{(2\pi\hbar)^{3/2}}\int\varphi(\vec p)\,e^{i\vec p\cdot\vec r/\hbar}\,d^3p .
$$

As for the 1D free particle, the coordinates $\vec r\,(x,y,z)$ also form a CSCO, but not a CSCCO.

**Example 4** A particle in a 3D central potential $V(r)$

$$
H=\frac{\vec p^{\,2}}{2m}+V(r)=-\frac{\hbar^2}{2m}\nabla^2+V(r).
$$

One can show $[\vec l,H]=0$, so the angular momentum $\vec l$ is conserved; $(H,\vec l^{\,2},l_z)$ form a CSCO, and it is a CSCCO. Note: $(p_x,p_y,p_z)$ and $(x,y,z)$ each form a CSCO, but neither is a CSCCO.

**Remarks:**

1.  A CSCO is restricted to a minimal set: removing any one observable from a CSCO means it no longer forms a CSCO of the system;

2.  The number of observables in a CSCO generally equals the number of degrees of freedom of the system (it can also be larger);

3.  For a given system one can often find several CSCOs and CSCCOs; the choice of CSCCO members is tied to the symmetries of the system.

Expanding the quantum states of a system in a complete set of mutually commuting observables raises the question of completeness.

> **[T. D. Lee]**
>
> If $\hat H$ is a Hermitian operator of the system and, for any state $\psi$, $(\psi,\hat H\psi)/(\psi,\psi)$ is bounded below but not above, then the set of eigenstates of $\hat H$ (possibly degenerate, i.e. with equal eigenvalues) forms a complete set in the state space of the system.

Two points worth noting:

1.  The Hamiltonian $\hat H$ of any real physical system should be Hermitian (guaranteeing real energy eigenvalues) and bounded below; then any quantum state of the system can always be expanded in the complete set of common eigenstates of a CSCCO that includes $\hat H$.

2.  When $\hat H$ is degenerate, one needs a CSCCO containing $\hat H$ and uses its eigenvalues to determine the quantum state.

> **[One of the basic postulates of quantum mechanics]**
>
> An observable (dynamical variable) of a quantum system can be described by a linear Hermitian operator.

(Whether a basic postulate is correct is decided by experiment.)

Meaning:

1.  Given $\psi$, $\bar A$ (the mean value of the observable) $=\dfrac{(\psi,\hat A\psi)}{(\psi,\psi)}$;

2.  When $A$ is observed in an experiment, a possible value $A'$ is some eigenvalue of $\hat A$; since $A'$ must be real, $\hat A$ is a Hermitian operator;

3.  Relations between observables $\to$ expressed as relations between operators: $[\hat A,\hat B]=0$, they can have definite observed values simultaneously; $[\hat A,\hat B]\neq0$, they cannot$\cdots$

For a system whose $H$ does not depend explicitly on $t$ (energy conservation): if $[\hat A,H]=0$, then $A$ is conserved; otherwise it is not.

## 4.4　"Normalization" of Continuous-Spectrum Eigenfunctions

$$
\begin{array}{cc} \text{Observable} & \text{Eigenvalues}\\ \hline \vec r & \text{continuous}\\ \vec p & \text{continuous}\\ \vec l & \text{discrete}\\ H & \text{continuous or discrete} \end{array}
$$

**Eigenfunctions of a continuous spectrum cannot be normalized!**

E.g. the momentum eigenvalue equation

$$
\hat{\vec p}\,\psi_{\vec p}=\vec p\,\psi_{\vec p},\qquad \hat{\vec p}=-i\hbar\nabla ,
$$

then $\psi_{\vec p}\sim e^{i\vec p\cdot\vec r/\hbar}$, i.e. $\psi_{\vec p}(\vec r)=Ce^{i\vec p\cdot\vec r/\hbar}$, the simultaneous eigenfunction, after the degeneracy is lifted, of the 3 mutually commuting operators $\{\hat p_x,\hat p_y,\hat p_z\}$.

A 3-D free particle has 3 degrees of freedom, so $\{\hat p_x,\hat p_y,\hat p_z\}$ is a CSCO. Eigenvalue spectrum $\Rightarrow$ continuous spectrum:

$$
\int_{\mathbb R^3}|\psi_{\vec p}(\vec r)|^2\,d^3r=|C|^2\int_{\mathbb R^3}d^3r=\infty ,
$$

$\psi_{\vec p}$ cannot possibly be normalized!

**$\delta$-function normalization**

$$
\int_{-\infty}^{+\infty}f(x)\,\delta(x-x_0)\,dx=f(x_0).
$$

Since

$$
f(x_0)=\frac{1}{2\pi}\int_{-\infty}^{+\infty}dx\int_{-\infty}^{+\infty}dk\,f(x)\,e^{ik(x-x_0)} ,
$$

$$
f(x')\ \Rightarrow\ \frac{1}{\sqrt{2\pi}}\int_{-\infty}^{+\infty}dx'\,f(x')\,e^{-ikx'}\ \Rightarrow\ \frac{1}{2\pi}\int_{-\infty}^{+\infty}dk\,e^{ik(x-x')}\int_{-\infty}^{+\infty}f(x')\,dx' ,
$$

then

$$
\delta(x-x_0)=\frac{1}{2\pi}\int_{-\infty}^{+\infty}dk\,e^{ik(x-x_0)} .
$$

$$
\int_{\infty}\psi^*_{\vec p'}(\vec r)\,\psi_{\vec p}(\vec r)\,d^3r=\delta^3(\vec p-\vec p') ,
$$

and also

$$
\int_{\infty}e^{i(\vec p-\vec p')\cdot\vec r/\hbar}\,d^3r=(2\pi\hbar)^3\,\delta^3(\vec p-\vec p'),
$$

so we can take $C=\dfrac{1}{(2\pi\hbar)^{3/2}}$ (ignoring a phase $e^{i\delta}$). Thus

$$
\begin{aligned} \text{1-D:}\quad &(\psi_{p'},\psi_{p''})=\frac{1}{2\pi\hbar}\int_{-\infty}^{+\infty}dx\,e^{i(p''-p')x/\hbar}=\delta(p''-p'),\\ \text{3-D:}\quad &(\psi_{\vec p'},\psi_{\vec p''})=\frac{1}{(2\pi\hbar)^3}\int_{\mathbb R^3}d^3x\,e^{i(\vec p''-\vec p')\cdot\vec r/\hbar}=\delta^3(\vec p''-\vec p'). \end{aligned}
$$

$$
\begin{aligned} \Psi(x,t)&=\int_\infty\Phi(p,t)\,\psi_p(x)\,dp=\int_\infty\Phi(p,t)\frac{1}{\sqrt{2\pi\hbar}}e^{ipx/\hbar}\,dp,\\ \Phi(p,t)&=\int_\infty\Psi(x,t)\,\psi_p^*(x)\,dx=\int_\infty\Psi(x,t)\frac{1}{\sqrt{2\pi\hbar}}e^{-ipx/\hbar}\,dx . \end{aligned}
$$

$\Phi(p,t)$, $\Psi(x,t)$: expansion coefficients over the continuous spectrum; $|\Phi(p,t)|^2$ gives the momentum probability density.

**Normalization of position eigenstates:** the $x$ eigenstate is $\psi_{x'}(x)=\delta(x-x')$, so

$$
(\psi_{x'},\psi_{x''})=\int_{\mathbb R}\delta(x-x')\,\delta(x-x'')\,dx=\delta(x'-x'').
$$

If

$$
i\hbar\frac{\partial\Psi}{\partial t}=\Big(-\frac{\hbar^2}{2m}\frac{\partial^2}{\partial x^2}+V(x)\Big)\Psi ,
$$

then

> **[Schrödinger equation in momentum space]**
> 
> $$i\hbar\frac{\partial\Phi}{\partial t}=\Big(\frac{p^2}{2m}+V\big(i\hbar\tfrac{\partial}{\partial p}\big)\Big)\Phi$$
>
> $i\hbar\,\partial/\partial p$: the position operator in momentum space.
>

**Box normalization**

To "normalize" plane waves, one can first confine the particle to a finite region $[-\frac L2,\frac L2]$ and then let $L\to\infty$. To make $\hat p_x=-i\hbar\frac{\partial}{\partial x}$ a Hermitian operator, the wave functions must satisfy **periodic boundary conditions**.

From the definition of a Hermitian operator, $(\varphi,\hat p\psi)=(\hat p\varphi,\psi)$, so

$$
\int_{-L/2}^{L/2}dx\,\varphi^*\frac{\hbar}{i}\frac{\partial}{\partial x}\psi=\int_{-L/2}^{L/2}dx\Big(\frac{\hbar}{i}\frac{\partial}{\partial x}\varphi\Big)^*\psi ,
$$

then

$$
\int_{-L/2}^{L/2}dx\,\frac{\partial}{\partial x}(\varphi^*\psi)=0,\qquad\text{then}\quad \varphi^*\psi\Big|_{-L/2}^{L/2}=0,
$$

i.e. $\varphi^*(\frac L2)\psi(\frac L2)=\varphi^*(-\frac L2)\psi(-\frac L2)$, $\forall\varphi,\psi$; then

$$
\frac{\varphi^*(L/2)}{\varphi^*(-L/2)}=\frac{\psi(-L/2)}{\psi(L/2)}=\text{Const},\qquad\forall\varphi,\psi .
$$

That is, every wave function $\psi$ satisfies $\dfrac{\psi(-L/2)}{\psi(L/2)}=e^{i\alpha}$. Once $\alpha$ is fixed, it is the same for all wave functions.

For the momentum eigenstate with $p=0$, $\psi_{p=0}=C$, so $\alpha=0$, so $\psi(L/2)=\psi(-L/2)$.

**3.3.** Let $F=\sum_{m,n}C_{mn}x^mp^n$:

$$
\begin{aligned} [p,F]&=pF-Fp\\ &=-i\hbar\frac{\partial}{\partial x}\sum_{m,n}C_{mn}x^mp^n+i\hbar\sum_{m,n}C_{mn}x^mp^n\frac{\partial}{\partial x}\\ &=-i\hbar\frac{\partial}{\partial x}(F)-i\hbar\sum_{m,n}C_{mn}x^mp^n\frac{\partial}{\partial x}+i\hbar\sum_{m,n}C_{mn}x^mp^n\frac{\partial}{\partial x}\\ &=-i\hbar\frac{\partial}{\partial x}(F), \end{aligned}
$$

$$
[x,F]=i\hbar\frac{\partial}{\partial p}\sum C_{mn}x^mp^n-i\hbar\sum C_{mn}x^mp^n\frac{\partial}{\partial p}=i\hbar\frac{\partial}{\partial p}(F).
$$

**3.4. Anticommutator** $[A,B]_+\equiv AB+BA$:

$$
\begin{aligned} [AB,C]&=ABC-CAB=ABC+ACB-ACB-CAB=A[B,C]_+-[A,C]_+B,\\ [A,BC]&=ABC-BCA=ABC+BAC-BAC-BCA=[A,B]_+C-B[A,C]_+ . \end{aligned}
$$

**3.5.** $\vec A\cdot\vec B=\sum_\alpha A_\alpha B_\alpha$, $(\vec A\times\vec B)_\gamma=\sum_{\alpha\beta}\varepsilon_{\alpha\beta\gamma}A_\alpha B_\beta$.

$$
\begin{aligned} \vec A\cdot(\vec B\times\vec C)&=\sum_\gamma A_\gamma(\vec B\times\vec C)_\gamma=\sum_\gamma A_\gamma\sum_{\alpha\beta}\varepsilon_{\alpha\beta\gamma}B_\alpha C_\beta\\ &=\sum_{\alpha\beta\gamma}\varepsilon_{\alpha\beta\gamma}A_\gamma B_\alpha C_\beta=\sum_\beta C_\beta\sum_{\gamma\alpha}\varepsilon_{\gamma\alpha\beta}A_\gamma B_\alpha\\ &=\sum_\gamma C_\gamma\sum_{\alpha\beta}\varepsilon_{\alpha\beta\gamma}A_\alpha B_\beta=(\vec A\times\vec B)\cdot\vec C , \end{aligned}
$$

$$
\begin{aligned} [\vec A\times(\vec B\times\vec C)]_\alpha&=\sum_{\beta\gamma}\varepsilon_{\beta\gamma\alpha}A_\beta(\vec B\times\vec C)_\gamma =\sum_{\beta\gamma}\varepsilon_{\beta\gamma\alpha}A_\beta\sum_{\delta\varepsilon}\varepsilon_{\delta\varepsilon\gamma}B_\delta C_\varepsilon\\ &=\sum_{\beta\gamma\delta\varepsilon}\varepsilon_{\beta\gamma\alpha}\varepsilon_{\delta\varepsilon\gamma}A_\beta B_\delta C_\varepsilon =\sum_{\beta\gamma\delta\varepsilon}\varepsilon_{\alpha\beta\gamma}\varepsilon_{\delta\varepsilon\gamma}A_\beta B_\delta C_\varepsilon\\ &=\sum_{\substack{\alpha=\delta\\ \beta=\varepsilon}}A_\beta B_\delta C_\varepsilon-\sum_{\substack{\alpha=\varepsilon\\ \beta=\delta}}A_\beta B_\delta C_\varepsilon =\sum_\varepsilon A_\varepsilon(B_\alpha C_\varepsilon)-\sum_\delta A_\delta B_\delta C_\alpha\\ &=\vec A\cdot(B_\alpha\vec C)-(\vec A\cdot\vec B)\,C_\alpha . \end{aligned}
$$

Momentum eigenstates $\psi_p(x)\sim e^{ipx/\hbar}$. Under the periodic condition $\psi_p(-\frac L2)=\psi_p(\frac L2)$, so

$$
e^{-i\frac{pL}{2\hbar}}=e^{i\frac{pL}{2\hbar}},\qquad\text{then}\quad \frac{pL}{\hbar}=2n\pi,\quad n=0,\pm1,\cdots,
$$

then

$$
p_n=\frac{2n\pi\hbar}{L}=\frac{nh}{L}\qquad\Big(\text{wavelength }\lambda_n=\Big|\frac{h}{p_n}\Big|=\Big|\frac{L}{n}\Big|\Big)
$$

So as long as $L\neq\infty$, the eigenvalues of $p$ are discrete.

$$
\psi_{p_n}(x)=Ce^{ip_nx/\hbar},\qquad \int_{-L/2}^{L/2}|\psi_{p_n}(x)|^2\,dx=|C|^2L=1,\qquad C=\frac{1}{\sqrt L},
$$

then

$$
\psi_{p_n}(x)=\frac{1}{\sqrt L}e^{ip_nx/\hbar}=\frac{1}{\sqrt L}e^{i2\pi nx/L} .
$$

They satisfy the orthonormality condition:

$$
\int_{-L/2}^{L/2}dx\,\psi^*_{p_n}(x)\psi_{p_m}(x)=\int_{-L/2}^{L/2}\frac1L e^{i2\pi(m-n)x/L}\,dx =\frac{L}{2\pi(m-n)i}\cdot\frac1L\cdot e^{i2\pi(m-n)x/L}\Big|_{-L/2}^{L/2}=\delta_{mn}.
$$

Using the complete orthonormal set of functions $\psi_{p_n}(x)$, we get

> **[Completeness under box normalization]**
> 
> $$\delta(x-x')=\sum_{n=-\infty}^{+\infty}\psi^*_{p_n}(x')\,\psi_{p_n}(x)=\frac1L\sum_{-\infty}^{+\infty}e^{i2n\pi\frac{x-x'}{L}}$$
>

Let $L\to\infty$: $\Delta p_n=p_{n+1}-p_n=h/L\to0$, the momentum tends to a continuous spectrum, so $h/L\to dp$:

$$
\sum_{n=-\infty}^{+\infty}\Delta p_n=\frac hL\sum_{n=-\infty}^{+\infty}\to\int_{-\infty}^{+\infty}dp,\qquad \text{so}\quad \sum_{n=-\infty}^{+\infty}\to\frac Lh\int_{-\infty}^{+\infty}dp ,
$$

then

$$
\delta(x-x')=\frac1L\Big(\sum_{-\infty}^{+\infty}\Big)e^{i2n\pi\frac{x-x'}{L}}=\frac1h\int_{-\infty}^{+\infty}dp\,e^{ip(x-x')/\hbar} .
$$

This agrees with $\delta$-function "normalization".

In concrete problems, to avoid the plane-wave "normalization" issue: first use the box-normalized wave function $\psi_{p_n}(x)$ in place of $\psi_p(x)$, then let $L\to\infty$.

Three dimensions:

$$
\psi_{\vec p}=\frac{1}{L^{3/2}}e^{i\vec p\cdot\vec r/\hbar},\qquad\text{then}\quad \int_{(L^3)}\psi^*_{\vec p'}(\vec r)\,\psi_{\vec p''}(\vec r)\,d\tau=\delta_{p_x'p_x''}\,\delta_{p_y'p_y''}\,\delta_{p_z'p_z''} ,
$$

$$
\delta(\vec r-\vec r')=\delta(x-x')\,\delta(y-y')\,\delta(z-z')=\frac{1}{L^3}\sum_{n,m,l=-\infty}^{+\infty}e^{i2\pi[n(x-x')+l(y-y')+m(z-z')]/L} .
$$

$\Delta p_{x,y,z}=h/L$, $L\to\infty$, $\Delta p\to dp$:

$$
\frac{1}{L^3}\sum_{n,l,m=-\infty}^{+\infty}\ \to\ \frac{1}{h^3}\int_{-\infty}^{+\infty}dp_x\,dp_y\,dp_z
$$

Remark: a volume element $h^3$ of phase space corresponds to one quantum state. Then

$$
\delta(\vec r-\vec r')=\frac{1}{h^3}\int_{-\infty}^{+\infty}d^3p\,e^{i\vec p\cdot(\vec r-\vec r')/\hbar} .
$$

### Exercises 3

**3.1** $F=F_++iF_-$.

**3.2**

$$
\hat{\vec l}=\vec r\times\hat{\vec p}=\vec r\times(-i\hbar\nabla)=-i\hbar\begin{vmatrix}\vec i & x & \partial_x\\ \vec j & y & \partial_y\\ \vec k & z & \partial_z\end{vmatrix} =-i\hbar\begin{pmatrix} y\partial_z-z\partial_y\\ z\partial_x-x\partial_z\\ x\partial_y-y\partial_x\end{pmatrix},
$$

$$
\hat{\vec l}^\dagger=i\hbar\begin{pmatrix} y(-\partial_z)-z(-\partial_y)\\ \vdots\end{pmatrix}=\hat{\vec l} .
$$

$$
\vec r\cdot\hat{\vec p}=-i\hbar\Big(x\frac{\partial}{\partial x}+y\frac{\partial}{\partial y}+z\frac{\partial}{\partial z}\Big),\qquad (\vec r\cdot\hat{\vec p})^\dagger=-i\hbar\Big(\frac{\partial}{\partial x}x+\frac{\partial}{\partial y}y+\frac{\partial}{\partial z}z\Big).
$$

But $\frac12[\vec r\cdot\vec p+\vec p\cdot\vec r]=\vec r\cdot\vec p-\frac{3i\hbar}{2}$ is a Hermitian operator.

$$
\hat{\vec p}\times\hat{\vec l}=-\hbar^2\begin{vmatrix}\vec i & \partial_x & y\partial_z-z\partial_y\\ \vec j & \partial_y & z\partial_x-x\partial_z\\ \vec k & \partial_z & x\partial_y-y\partial_x\end{vmatrix} =-\hbar^2\begin{pmatrix} \partial_y(x\partial_y-y\partial_x)-\partial_z(z\partial_x-x\partial_z)\\ \partial_z(y\partial_z-z\partial_y)-\partial_x(x\partial_y-y\partial_x)\\ \partial_x(z\partial_x-x\partial_z)-\partial_y(y\partial_z-z\partial_y) \end{pmatrix}
$$

$$
=-\hbar^2\begin{pmatrix} x\partial_{yy}-\partial_x-y\partial_{xy}-\partial_x-z\partial_{xz}+x\partial_{zz}\\ y\partial_{zz}-\partial_y-z\partial_{yz}-\partial_y-x\partial_{yx}+y\partial_{xx}\\ z\partial_{xx}-\partial_z-x\partial_{zx}-\partial_z-y\partial_{zy}+z\partial_{yy} \end{pmatrix},
$$

$$
(\hat{\vec p}\times\hat{\vec l})^\dagger=-\hbar^2\begin{pmatrix} x\partial_{yy}+\partial_x-y\partial_{xy}+\partial_x-z\partial_{xz}+x\partial_{zz}\\ y\partial_{zz}+\partial_y-z\partial_{yz}+\partial_y-x\partial_{yx}+y\partial_{xx}\\ z\partial_{xx}+\partial_z-x\partial_{zx}+\partial_z-y\partial_{zy}+z\partial_{yy} \end{pmatrix}\neq(\hat{\vec p}\times\hat{\vec l}) .
$$

$\frac12[(\hat{\vec p}\times\hat{\vec l})-(\hat{\vec l}\times\hat{\vec p})]=\hat{\vec p}\times\hat{\vec l}-i\hbar\hat{\vec p}$ is Hermitian.

## Chapter 4$^*$　Time Evolution of Observables and Symmetry

### 4.1.1　Conserved Quantities

Classical: at every instant there is a definite value.

Quantum: at every instant there is only a definite probability distribution and mean value.

The time-dependent Schrödinger equation $i\hbar\dfrac{\partial}{\partial t}\psi=H\psi$.

$$
\begin{aligned} \bar A(t)&=(\psi(t),A\psi(t)),\\ \frac{d}{dt}\bar A(t)&=\Big(\frac{\partial\psi}{\partial t},A\psi\Big)+\Big(\psi,A\frac{\partial\psi}{\partial t}\Big)+\Big(\psi,\frac{\partial A}{\partial t}\psi\Big)\\ &=\Big(\frac{H\psi}{i\hbar},A\psi\Big)+\Big(\psi,A\frac{H\psi}{i\hbar}\Big)+\Big(\psi,\frac{\partial A}{\partial t}\psi\Big)\\ &=\frac{1}{-i\hbar}(\psi,(HA-AH)\psi)+\Big(\psi,\frac{\partial A}{\partial t}\psi\Big)\\ &=\frac{1}{i\hbar}(\psi,[A,H]\psi)+\Big(\psi,\frac{\partial A}{\partial t}\psi\Big) =\frac{1}{i\hbar}\overline{[A,H]}+\overline{\frac{\partial A}{\partial t}} . \end{aligned}
$$

If $A$ does not depend explicitly on $t$, i.e. $\partial A/\partial t=0$, then

$$
\frac{d}{dt}\bar A=\frac{1}{i\hbar}\overline{[A,H]} .
$$

Hence, if $[A,H]=0$, then $\frac{d}{dt}\bar A=0$, i.e. the mean value in any state $\psi(t)$ does not change with time.

Next we further show that, $\forall\psi$, the probability distribution does not change either.

$[A,H]=0\Rightarrow$ we can choose a CSCO that includes $H$ and $A$, with common eigenstates $\psi_k$ ($k$ a complete set of quantum numbers), i.e.

$$
H\psi_k=E_k\psi_k,\qquad A\psi_k=A_k\psi_k
$$

(the $\psi_k$ are all stationary states). $\forall\psi$, then

$$
\psi(t)=\sum_k a_k(t)\,\psi_k,\qquad a_k(t)=(\psi_k,\psi(t)),
$$

$$
\begin{aligned} \frac{d}{dt}|a_k(t)|^2&=\Big(\frac{da_k^*}{dt}\Big)a_k+a_k^*\frac{da_k}{dt} =\frac{d}{dt}(\psi_k,\psi(t))^*\,(\psi_k,\psi(t))+\text{c.c.}\\ &=(\psi_k,\psi(t))\,\frac{d}{dt}(\psi(t),\psi_k)+\text{c.c.} =(\psi_k,\psi(t))\Big(\frac{\partial}{\partial t}\psi(t),\psi_k\Big)+\text{c.c.}\\ &=(\psi_k,\psi(t))\Big(-\frac{i}{\hbar}H\psi(t),\psi_k\Big)+\text{c.c.}\\ &=-\frac{1}{i\hbar}(\psi(t),H\psi_k)(\psi_k,\psi(t))+(\cdots)\qquad\text{(Hermitian matrix)}\\ &=-\frac{1}{i\hbar}(\psi(t),E_k\psi_k)(\psi_k,\psi(t))+(\cdots) =-\frac{E_k}{i\hbar}(\psi(t),\psi_k)(\psi_k,\psi(t))+(\cdots)\\ &=-\frac{E_k}{i\hbar}|(\psi_k,\psi(t))|^2+(\cdots) =-\frac{E_k}{i\hbar}|a_k|^2+\Big(-\frac{E_k}{i\hbar}|a_k|^2\Big)^*=0 , \end{aligned}
$$

so $|a_k(t)|^2=$ const.

> **[Summary]**
>
> For a system whose Hamiltonian $H$ is time-independent, if $A$ commutes with $H$, $[A,H]=0$, then $\forall\psi$, neither $\bar A$ nor $|a_k(t)|^2$ (i.e. the distribution of measured values of $A$) changes with time.

**Example 5**　 If $H$ does not depend explicitly on $t$, $[H,H]=0$, so $H$ is conserved, i.e. energy conservation (for a particle in a potential, $H=\frac{p^2}{2m}+V(\vec r)$).

**Example 6** Free particle　 $H=\dfrac{p^2}{2m}$, $[\vec p,H]=0$, so $\vec p$ is conserved. Also $[\vec l,H]=\vec r\times\vec p\,H-H\,\vec r\times\vec p=0$.

**Example 7** Particle in a central force field　 $H=\dfrac{p^2}{2m}+V(r)$,

$$
[\vec l,p^2]=0,\qquad [\vec l,V(r)]=0,
$$

so $[\vec l,H]=0$, and $\vec l$ is conserved too.

$$
\hat l_x=i\hbar\Big(\sin\varphi\frac{\partial}{\partial\theta}+\cot\theta\cos\varphi\frac{\partial}{\partial\varphi}\Big),\quad \hat l_y=i\hbar\Big(-\cos\varphi\frac{\partial}{\partial\theta}+\cot\theta\sin\varphi\frac{\partial}{\partial\varphi}\Big),\quad \hat l_z=-i\hbar\frac{\partial}{\partial\varphi}
$$

**Note**

1.  Conserved quantity $\neq$ eigenstate ($\neq$ stationary state $=$ energy eigenstate). If the initial condition is an eigenstate $\to$ it stays an eigenstate afterwards (its quantum numbers are called **good quantum numbers**); if the initial condition is not an eigenstate $\to$ it stays a non-eigenstate afterwards, but $\bar A$ and $|a_k(t)|^2$ do not change.

2.  Conserved quantities cannot necessarily take definite values simultaneously. E.g. for a particle in a central force field, all three components of $\vec l$ are conserved; but since $l_x,l_y,l_z$ do not commute, $[\hat l_\alpha,\hat l_\beta]=\varepsilon_{\alpha\beta\gamma}i\hbar\hat l_\gamma$, in general they cannot take definite values simultaneously.

Observable $\backslash$ quantum state; stationary state (eigenstate); non-stationary state.

Conserved quantity; unchanged; unchanged.

Non-conserved quantity; unchanged; needs study.

Row "conserved quantity", column "stationary state": both the mean value and the probability distribution of measured values are unchanged; non-conserved quantity $\times$ non-stationary state: one must study how the mean value and probability distribution change with time.

### 4.1.2　Degeneracy of Energy Levels and Conserved Quantities

Q: (a) Is an energy level degenerate? (b) If it is degenerate, how do we label the degenerate states?

> **[Thm]**
>
> If the system has two mutually non-commuting conserved quantities $F,G$ ($[F,H]=0$, $[G,H]=0$), but $[F,G]\neq0$, then the energy levels of the system are in general degenerate.

$[F,H]=0\Rightarrow F$ and $H$ can have a common eigenfunction $\psi$:

$$
\hat H\psi=E\psi,\qquad \hat F\psi=F'\psi .
$$

$[G,H]=0\Rightarrow$

$$
\hat H\hat G\psi=\hat G\hat H\psi=\hat GE\psi=E\hat G\psi,\qquad\text{i.e.}\quad \hat H(\hat G\psi)=E(\hat G\psi)
$$

(both $\psi$ and $\hat G\psi$ are eigenstates of $\hat H$ with eigenvalue $E$).

Then Q: are $\hat G\psi$ and $\psi$ the same quantum state? If yes, the level with eigenvalue $E$ may be non-degenerate; if not, the level $E$ is degenerate.

So far we have used the conditions $[F,H]=0$, $[G,H]=0$. Since $[F,G]\neq0$, test with $\hat F$ (because $\psi$ is a common eigenstate of $F$ and $H$) (check whether $\hat F(\hat G\psi)\overset{?}{=}F'(\hat G\psi)$):

$$
\hat F(\hat G\psi)\neq\hat G\hat F\psi=\hat GF'\psi=F'(\hat G\psi),
$$

so $\psi$ and $\hat G\psi$ are not the same quantum state, yet both $\psi$ and $\hat G\psi$ are eigenstates of $H$ with eigenvalue $E$; hence the level $E$ is degenerate.

> **[Cor]**
>
> If the system has a conserved quantity $F$ ($[H,F]=0$) and some energy level of the system is non-degenerate (i.e. for that energy eigenvalue $E$ there is only one eigenstate $\psi_E$, $\hat H\psi_E=E\psi_E$), then $\psi_E$ must be an eigenstate of $F$.

Because

$$
\hat H(\hat F\psi_E)=\hat F\hat H\psi_E=\hat FE\psi_E=E(\hat F\psi_E),
$$

$\hat F\psi_E$ is also an eigenstate of $\hat H$ with eigenvalue $E$. But by assumption the level $E$ is non-degenerate, so $\hat F\psi_E$ and $\psi_E$ are linearly dependent, i.e. $\hat F\psi_E=F'\psi_E$.

**Example 8**　 In the 1D harmonic-oscillator potential $V(x)=\frac12m\omega^2x^2$ the levels are non-degenerate, while the spatial reflection $\hat P$ is conserved, $\hat P\psi(x)=\psi(-x)$, with $[P,H]=0$; so the energy eigenstates $\psi_E$ are also eigenstates of $\hat P$ ($\hat P\psi(x)=P'\psi(-x)$; $P'=1$ even parity, $P'=-1$ odd parity), $\Rightarrow\psi_E$ has definite parity. In fact $P\psi_n(x)=\psi_n(-x)=(-1)^n\psi_n(x)$, with parity $(-1)^n$.

> **[Summary]**
>
> The theorems above $\Rightarrow$ the conserved quantities of a system are always tied to some symmetry, and degeneracy of energy levels is in general tied to some symmetry of the system.

Introducing common eigenstates $\Rightarrow$ removes the orthogonality problem for degenerate states.

E.g. for the plane rotor and the 1D free particle, handling degenerate states $\Rightarrow$ orthogonalization $\Leftarrow$ Gram–Schmidt; $\uparrow$ other observables, common eigenstates.

More generally, when a level is degenerate, analyze the symmetry of the system $\Rightarrow$ find a conserved quantity $F$, so that $[F,H]=0$; then require the energy eigenstates $\psi_E$ to be at the same time common eigenstates of a CSCCO that includes $H$ $\Rightarrow$ Final Goal: label every degenerate state unambiguously.

### The Virial Theorem

When the system is in a stationary state (conserved quantity or not, $\bar F$ does not change), the time dependence of mean values gives the virial theorem.

In a potential $V(\vec r)$, $\hat H=\dfrac{p^2}{2m}+V(\vec r)$,

$$
\begin{aligned} i\hbar\frac{d}{dt}\overline{(\vec r\cdot\vec p)}&=\overline{[\vec r\cdot\vec p,H]}=\frac{1}{2m}\overline{[\vec r\cdot\vec p,p^2]}+\overline{[\vec r\cdot\vec p,V(\vec r)]}\\ &=\frac{1}{2m}\big(2i\hbar\,\overline{p^2}\big)+\big(-i\hbar\,\overline{\vec r\cdot\nabla V}\big) =i\hbar\Big(\frac1m\overline{p^2}-\overline{\vec r\cdot\nabla V}\Big). \end{aligned}
$$

$$
\begin{aligned}\bar A&=(\psi(t),A\psi(t)),\\ \frac{d}{dt}\bar A(t)&=\Big(\frac{H\psi}{i\hbar},A\psi\Big)+\Big(\psi,A\frac{H\psi}{i\hbar}\Big)+\Big(\psi,\frac{\partial A}{\partial t}\psi\Big) =\frac{1}{i\hbar}(\psi,[A,H]\psi)+\overline{\frac{\partial A}{\partial t}}=\frac{1}{i\hbar}\overline{[A,H]}\end{aligned}
$$

(Pulling a coefficient out of the first slot requires complex conjugation; since $A=\vec r\cdot\vec p$ does not depend on $t$, $\partial A/\partial t=0$.)

**Supplement \#**

$$
\begin{aligned} [\vec r\cdot\vec p,p^2]\psi&=\big(\vec r\cdot(-i\hbar\nabla)\big)(-\hbar^2\nabla^2)\psi-(-\hbar^2\nabla^2)\big(\vec r\cdot(-i\hbar\nabla)\big)\psi\\ &=i\hbar^3\big[(\vec r\cdot\nabla)(\nabla^2)\psi-(\nabla^2)(\vec r\cdot\nabla)\psi\big], \end{aligned}
$$

$$
\vec r\cdot\nabla\psi=x\frac{\partial\psi}{\partial x}+y\frac{\partial\psi}{\partial y}+z\frac{\partial\psi}{\partial z},
$$

$$
\begin{aligned} \nabla^2\big((\vec r\cdot\nabla)\psi\big)&=\frac{\partial^2}{\partial x^2}\Big(x\frac{\partial\psi}{\partial x}+y\frac{\partial\psi}{\partial y}+z\frac{\partial\psi}{\partial z}\Big) +\frac{\partial^2}{\partial y^2}\Big(x\frac{\partial\psi}{\partial x}+y\frac{\partial\psi}{\partial y}+z\frac{\partial\psi}{\partial z}\Big)\\ &\quad+\frac{\partial^2}{\partial z^2}\Big(x\frac{\partial\psi}{\partial x}+y\frac{\partial\psi}{\partial y}+z\frac{\partial\psi}{\partial z}\Big), \end{aligned}
$$

$$
\begin{aligned} \frac{\partial^2}{\partial x^2}\Big(x\frac{\partial\psi}{\partial x}+y\frac{\partial\psi}{\partial y}+z\frac{\partial\psi}{\partial z}\Big) &=\frac{\partial}{\partial x}\Big(\frac{\partial}{\partial x}\Big(x\frac{\partial\psi}{\partial x}+y\frac{\partial\psi}{\partial y}+z\frac{\partial\psi}{\partial z}\Big)\Big)\\ &=\frac{\partial}{\partial x}\Big(\frac{\partial\psi}{\partial x}+x\frac{\partial^2\psi}{\partial x^2}+y\frac{\partial^2\psi}{\partial x\partial y}+z\frac{\partial^2\psi}{\partial x\partial z}\Big)\\ &=\underbrace{\frac{\partial^2}{\partial x^2}+\frac{\partial^2}{\partial x^2}}_{\text{left}}+x\frac{\partial^3}{\partial x^3}+y\frac{\partial^3}{\partial x^2\partial y}+z\frac{\partial^3}{\partial x^2\partial z}, \end{aligned}
$$

$$
(\vec r\cdot\nabla)(\nabla^2\psi)=\Big(x\frac{\partial}{\partial x}+y\frac{\partial}{\partial y}+z\frac{\partial}{\partial z}\Big)\Big(\frac{\partial^2}{\partial x^2}+\frac{\partial^2}{\partial y^2}+\frac{\partial^2}{\partial z^2}\Big)
$$

$$
=x\frac{\partial^3}{\partial x^3}+y\frac{\partial^3}{\partial y\partial x^2}+z\frac{\partial^3}{\partial z\partial x^2}+\cdots
$$

Altogether,

$$
[\vec r\cdot\vec p,p^2]\psi=(-2\nabla^2\psi)\,i\hbar^3=-2i\hbar^3\nabla^2\psi=2i\hbar\,p^2\psi,\qquad\text{i.e.}\quad [\vec r\cdot\vec p,p^2]=2i\hbar\,p^2 .
$$

$$
\begin{aligned} [\vec r\cdot\vec p,V(\vec r)]&=-i\hbar(\vec r\cdot\nabla)V(\vec r)+i\hbar V(\vec r)(\vec r\cdot\nabla)\\ &=-i\hbar\,\vec r\cdot(\nabla V+V\nabla)+i\hbar V(\vec r\cdot\nabla)=-i\hbar\,\vec r\cdot\nabla V\qquad\# \end{aligned}
$$

And for a stationary state,

$$
\frac{d}{dt}\overline{\vec r\cdot\vec p}=0=i\hbar\Big(\frac1m\overline{p^2}-\overline{\vec r\cdot\nabla V}\Big),
$$

> **[Virial theorem (stationary states)]**
> 
> $$\frac1m\overline{p^2}=\overline{\vec r\cdot\nabla V},\qquad\text{i.e.}\quad 2\bar T=\overline{\vec r\cdot\nabla V}$$
>

Q: the Hermitized $\vec r\cdot\vec p$ $\Rightarrow$ $\frac12(\vec r\cdot\vec p+\vec p\cdot\vec r)$ $\,=\vec r\cdot\vec p-\frac{3i\hbar}{2}$.

$$
\begin{aligned} i\hbar\frac{d}{dt}\overline{\Big(\tfrac12(\vec r\cdot\vec p+\vec p\cdot\vec r)\Big)}&=\overline{\Big[\tfrac12(\vec r\cdot\vec p+\vec p\cdot\vec r),H\Big]} =\frac12\big([\vec r\cdot\vec p,H]+[\vec p\cdot\vec r,H]\big),\\ [\vec p\cdot\vec r,H]&=\frac{1}{2m}[\vec p\cdot\vec r,p^2]+[\vec p\cdot\vec r,V(\vec r)], \end{aligned}
$$

$$
\begin{aligned} [\vec p\cdot\vec r,p^2]&=(-i\hbar\nabla\cdot\vec r)(-\hbar^2\nabla^2)-(-\hbar^2\nabla^2)(-i\hbar\nabla\cdot\vec r)\\ &=\big(-i\hbar(\vec r\cdot\nabla+3)\big)(-\hbar^2\nabla^2)-(-\hbar^2\nabla^2)\big(-i\hbar(\vec r\cdot\nabla+3)\big)\\ &=[\vec r\cdot\vec p,p^2], \end{aligned}
$$

$$
[\vec p\cdot\vec r,V(\vec r)]=\big(-i\hbar(\vec r\cdot\nabla+3)\big)V-V\big(-i\hbar(\vec r\cdot\nabla+3)\big)=[\vec r\cdot\vec p,V(\vec r)]=-i\hbar\,\vec r\cdot\nabla V .
$$

So

$$
i\hbar\frac{d}{dt}\overline{\Big(\tfrac12(\vec r\cdot\vec p+\vec p\cdot\vec r)\Big)}=\overline{\Big[\tfrac12(\vec r\cdot\vec p+\vec p\cdot\vec r),H\Big]}=\frac12\big([\vec r\cdot\vec p,H]+[\vec p\cdot\vec r,H]\big)=0
$$

This does not prove the virial theorem.

**Exercise:** $V(\vec r)$ is a homogeneous function of $x,y,z$ of degree $n$, $V(c\vec r)=c^nV(\vec r)$.

1.  Harmonic-oscillator potential $V(r)=\frac12m\omega^2r^2$: $\vec r\cdot\nabla V=2V$, so $2\bar V=2\bar T$.

2.  Coulomb $V(r)=\dfrac{\alpha}{r}$: $\nabla V=-\dfrac{\alpha}{r^2}\vec e_r$, $\vec r\cdot\nabla V=-1V$, $-\bar V=2\bar T$.

3.  $\delta$ potential $V(r)=\delta(r)$: $\vec r\cdot\nabla V=-V$, $-\bar V=2\bar T$.

![Figure 1](/posts/quantum-mechanics-note-2/fig_1.png)

### 4.2　Motion of Wave Packets: Ehrenfest Thm

A particle of mass $m$ moving in a potential $V(\vec r)$ is described by a wave packet $\psi(\vec r,t)$; $\psi(\vec r,t)$ must be a non-stationary state, because for a particle in a stationary state the spatial probability density $|\psi(\vec r,t)|^2$ does not change with time (otherwise $\bar{\vec r}$ would be fixed).

The Hamiltonian of the particle is $H=\dfrac{p^2}{2m}+V(\vec r)$. Since $\partial\vec r/\partial t=0$,

$$
\frac{d}{dt}\bar{\vec r}=\frac{1}{i\hbar}\overline{[\vec r,H]}=\frac{\bar{\vec p}}{m},
$$

($\partial\nabla/\partial t=0$)

$$
\frac{d}{dt}\bar{\vec p}=\frac{1}{i\hbar}\overline{[\vec p,H]}=-\overline{\nabla V}=\overline{\vec F(\vec r)} .
$$

\# Supplement:

$$
\begin{aligned}&[\vec r,H]=\Big[\vec r,\frac{p^2}{2m}\Big]+\underbrace{[\vec r,V(\vec r)]}_{=0}=\frac{1}{2m}[\vec r,\hat p\hat p]=\frac{1}{2m}\big(p[r,p]+[r,p]p\big),\\ &[r,p]=-i\hbar(\vec r\nabla-\nabla\vec r)=i\hbar,\qquad\text{then }[\vec r,H]=\frac{i\hbar}{m}\vec p\ \ \#\end{aligned}
$$

\# Supplement 2:

$$
[\vec p,H]=\Big[\vec p,\frac{p^2}{2m}\Big]+[\vec p,V(\vec r)]=0+(-i\hbar\nabla)V-V(-i\hbar\nabla)=-i\hbar\nabla V\ \ \#
$$

These resemble the canonical equations of motion of a classical particle:

$$
\frac{d\vec r}{dt}=\frac{\vec p}{m},\qquad \frac{d\vec p}{dt}=-\nabla V .
$$

From $\frac{d}{dt}\bar{\vec r}=\frac{\bar{\vec p}}{m}$, $\frac{d}{dt}\bar{\vec p}=\overline{\vec F(\vec r)}$, we get

> **[Ehrenfest Thm]**
> 
> $$m\frac{d^2\bar{\vec r}}{dt^2}=\overline{\vec F(\vec r)}$$
>

This resembles Newton's classical equation. But only when $\overline{F(\vec r)}$ is approximately $F(\bar{\vec r})$ does the center of the wave packet move like a classical particle.

Q: When is this approximation allowed?

A. The wave packet is very narrow, comparable to the size of the particle; $V(r)$ varies very slowly in space. And the wave packet also spreads! $\to$ This depends on the packet width & the particle's mass and energy.

One dimension: Taylor-expand about the packet center, $\xi=x-x_c$, $\bar\xi=0$, $\bar x=x_c$:

$$
\frac{\partial V}{\partial x}=\frac{\partial V(x_c)}{\partial x_c}+\xi\frac{\partial^2V(x_c)}{\partial x_c^2}+\frac12\xi^2\frac{\partial^3V(x_c)}{\partial x_c^3}+\cdots
$$

$$
-\overline{F(x)}=\overline{\frac{\partial V}{\partial x}}=\frac{\partial V(x_c)}{\partial x_c}+\frac12\overline{\xi^2}\frac{\partial^3V(x_c)}{\partial x_c^3}+\cdots
$$

Only when $\Big|\dfrac12\overline{\xi^2}\dfrac{\partial^3V(x_c)}{\partial x_c^3}\Big|\ll\Big|\dfrac{\partial V(x_c)}{\partial x_c}\Big|$ can $\overline{F(x)}=-\overline{(\partial V(x)/\partial x)}$ be approximately replaced by $F(x_c)=-\partial V(x_c)/\partial x_c$, which then agrees with Newton's equation.

$\Rightarrow$ We need the condition $\Big|\dfrac12\overline{\xi^2}\dfrac{\partial^3V(x_c)}{\partial x_c^3}\Big|\ll\Big|\dfrac{\partial V(x_c)}{\partial x_c}\Big|$ to hold throughout the motion $\Rightarrow$ (1) the wave packet is narrow and does not spread much; (2) $V$ varies slowly.

Specially, when $V(x)=a+bx+cx^2$, $\dfrac{\partial^3V}{\partial x^3}=0$ $\Rightarrow$ $\Big|\frac12\overline{\xi^2}\frac{\partial^3V(x_c)}{\partial x_c^3}\Big|\ll\Big|\frac{\partial V(x_c)}{\partial x_c}\Big|$ is satisfied automatically!! So in such a potential the particle moves like a classical particle.

**Example 9** Scattering of $\alpha$ particles by atoms

$$
\begin{aligned} &\alpha\text{ particle } E_\alpha\sim5\,\text{MeV}\ \Rightarrow\ p_\alpha\sim\sqrt{2m_\alpha E_\alpha}\sim10^{-14}\,\text{g}\cdot\text{cm}\cdot\text{s}^{-1},\qquad \text{atomic radius } a\sim10^{-10}\,\text{m},\\ &\alpha\text{-particle transit time }\ \delta t\sim\frac{a}{v_\alpha}=\frac{m_\alpha a}{p_\alpha},\qquad \text{wave-packet spreading }\ \delta x\sim\Delta v_\alpha\cdot\delta t=\frac{\Delta p}{m_\alpha}\cdot\frac{m_\alpha a}{p_\alpha}=a\Big(\frac{\Delta p}{p_\alpha}\Big). \end{aligned}
$$

If a trajectory description is approximately valid, then $\dfrac{\Delta p}{p_\alpha}\ll1$:

$$
\Delta p\sim\frac{\hbar}{\Delta x}\sim\frac{\hbar}{a}\sim10^{-19}\,\text{g}\cdot\text{cm}\cdot\text{s}^{-1},\qquad \frac{\Delta p}{p_\alpha}\sim10^{-5}\ll1 ,
$$

which indeed holds! $\alpha$-particle scattering can be approximately described by trajectories.

But for electrons with $E_e\sim100\,\text{eV}$, $p_e\sim\sqrt{2m_eE_e}\sim5.4\times10^{-19}\,\text{g}\cdot\text{cm}\cdot\text{s}^{-1}$, $p_e\sim\Delta p$, and a trajectory description is no longer appropriate.

### 4.3　Schrödinger Picture & Heisenberg Picture

So far: change of observables $\Longrightarrow$ change of $\psi$ (the operator $A$ itself does not change). The time evolution of $\psi(t)$ obeys the Schrödinger Equation:

$$
i\hbar\frac{\partial}{\partial t}\psi(t)=H\psi(t),\qquad \frac{d}{dt}\bar A(t)=\frac{1}{i\hbar}\overline{[A,H]} .
$$

This is the **Schrödinger picture** (representation). Another way to describe it: the **Heisenberg picture**.

From $i\hbar\frac{\partial}{\partial t}\psi(t)=H\psi(t)$, the solution $\psi(t)$ can formally be written as

$$
\psi(t)=U(t,0)\,\psi(0),
$$

so

$$
i\hbar\frac{\partial}{\partial t}U(t,0)\psi(0)=HU(t,0)\psi(0).
$$

And since $\psi(0)$ is arbitrary,

$$
i\hbar\frac{\partial}{\partial t}U(t,0)=HU(t,0) .
$$

From the initial condition, $U(t,0)=e^{-iHt/\hbar}$. $U(t,0)$ can be viewed as a continuous transformation taking $\psi(0)$ to $\psi(t)$, with

$$
U(t,0)^\dagger U(t,0)=U(t,0)U(t,0)^\dagger=I ,
$$

i.e. $U(t,0)$ is a **unitary transformation**, which guarantees $(\psi(t),\psi(t))=(\psi(0),\psi(0))$.

$$
\begin{aligned} \bar A(t)&=(U(t,0)\psi(0),AU(t,0)\psi(0))=(\psi(0),U(t,0)^\dagger AU(t,0)\psi(0))=(\psi(0),A(t)\psi(0)),\\ A(t)&=U(t,0)^\dagger A\,U(t,0), \end{aligned}
$$

Then the change of $\bar A(t)$ is carried by the change of the operator $A(t)$, not by a change of the state function (state vector); the state vector stays fixed at $\psi(0)$. This is the Heisenberg picture.

**Time dependence of the operator $A(t)$**

$$
\frac{d}{dt}A(t)=\Big(\frac{d}{dt}U(t,0)^\dagger\Big)AU(t,0)+U(t,0)^\dagger A\Big(\frac{d}{dt}U(t,0)\Big),
$$

$$
U(t,0)=e^{-iHt/\hbar},\qquad U^\dagger(t,0)=e^{iHt/\hbar},
$$

$$
\frac{d}{dt}\big(e^{-iHt/\hbar}\big)=\frac{1}{i\hbar}HU(t,0),\qquad \frac{d}{dt}\big(e^{iHt/\hbar}\big)=-\frac{1}{i\hbar}U(t,0)^\dagger H ,
$$

$$
\begin{aligned} \frac{d}{dt}A(t)&=\frac{1}{i\hbar}\big(-U(t,0)^\dagger HAU(t,0)+U(t,0)^\dagger AHU(t,0)\big)\\ &=\frac{1}{i\hbar}\big(-U^\dagger HUU^\dagger AU+U^\dagger AUU^\dagger HU\big)\qquad(\text{since }U^\dagger U=I)\\ &=\frac{1}{i\hbar}\big(-HA(t)+A(t)H\big)\qquad(U^\dagger HU=H)\\ &=\frac{1}{i\hbar}[A(t),H], \end{aligned}
$$

> **[Heisenberg equation]**
> 
> $$\frac{d}{dt}A(t)=\frac{1}{i\hbar}[A(t),H]$$
>
> is called the Heisenberg equation; it describes how $A(t)$ changes with time.
>

> **[Summary]**
>
> **Schrödinger picture:** the state vector changes with time, obeying the Schrödinger equation $i\hbar\frac{\partial}{\partial t}\psi(t)=H\psi(t)$; the operators do not change with time. Hence the common eigenstates of a CSCO (the complete basis of a representation) do not change with time either, so the matrix elements of any observable between these basis vectors are fixed; what changes are the projections of the state vector onto these basis vectors.
>
> **Heisenberg picture:** the state vector itself does not change. Hence the common eigenstates of a CSCO (the complete basis of a representation) **do change with time**, so the matrix elements of any observable between these basis vectors **do change**.

Starting from the known observable written as the operator $\hat A$, derive its Heisenberg-picture counterpart $A(t)$: $A(t)\sim\hat A,\,t$.

**Example 10** Free particle　 $H=\dfrac{p^2}{2m}$, $[p,H]=0$, $p$ is conserved, so $p(t)=p(0)=p$. But

$$
\frac{d}{dt}r(t)=\frac{1}{i\hbar}[r(t),H]=\frac{1}{i\hbar}e^{iHt/\hbar}[r,p^2/2m]e^{-iHt/\hbar}=e^{iHt/\hbar}\frac pme^{-iHt/\hbar}=\frac pm ,
$$

so

$$
r(t)=r(0)+\frac pm\,t .
$$

**Example 11** One-dimensional harmonic oscillator　 $H=\dfrac{p^2}{2m}+\dfrac12m\omega^2x^2$,

$$
x(t)=e^{iHt/\hbar}xe^{-iHt/\hbar},\qquad p(t)=e^{iHt/\hbar}pe^{-iHt/\hbar},
$$

$$
\frac{d}{dt}x(t)=\frac{1}{i\hbar}e^{iHt/\hbar}[x,H]e^{-iHt/\hbar}=\frac{p(t)}{m},\qquad \frac{d}{dt}p(t)=\frac{1}{i\hbar}e^{iHt/\hbar}[p,H]e^{-iHt/\hbar}=-m\omega^2x(t),
$$

$$
\Rightarrow\ \frac{d^2}{dt^2}x(t)=\frac1m\frac{d}{dt}p(t)=-\omega^2x(t)\ \Rightarrow\ x(t)=c_1\cos\omega t+c_2\sin\omega t,
$$

$$
p(t)=m\frac{d}{dt}(x(t))=-m\omega c_1\sin\omega t+m\omega c_2\cos\omega t ,
$$

$x(0)=c_1=x$, $p(0)=m\omega c_2=p$,

$$
\Rightarrow\quad x(t)=x\cos\omega t+\frac{p}{m\omega}\sin\omega t,\qquad p(t)=p\cos\omega t-m\omega x\sin\omega t .
$$

### 4.4　Conserved Quantities and Symmetry

$$
i\hbar\frac{\partial}{\partial t}\psi=H\psi
$$

A linear transformation $Q$ ($\exists Q^{-1}$, time-independent): $\psi\to\psi'=Q\psi$.

Invariance of the system under $Q$ $\Rightarrow$ shows up as $\psi'$ and $\psi$ satisfying the same equation of motion:

$$
\begin{aligned} &\Rightarrow\ i\hbar\frac{\partial}{\partial t}\psi'=H\psi'\ \Rightarrow\ i\hbar\frac{\partial}{\partial t}Q\psi=HQ\psi \ \Rightarrow\ Q^{-1}\Big(i\hbar\frac{\partial}{\partial t}Q\psi\Big)=Q^{-1}HQ\psi\\ &\Rightarrow\ i\hbar\frac{\partial}{\partial t}(Q^{-1}Q\psi)=i\hbar\frac{\partial}{\partial t}\psi=Q^{-1}HQ\psi\qquad\text{(}Q\text{ linear, time-independent)} \end{aligned}
$$

Comparing with $i\hbar\frac{\partial}{\partial t}\psi=H\psi$ $\Rightarrow$ $H=Q^{-1}HQ$ $\Rightarrow$ $QH=HQ$ $\Rightarrow$ $[Q,H]=0$.

This is the mathematical expression of the invariance of the system (its Hamiltonian) under the transformation $Q$.

A transformation satisfying $[Q,H]=0$ (such a $Q$) is called a **symmetry transformation** of the system.

Requiring probability conservation, $(\psi',\psi')=(Q\psi,Q\psi)=(\psi,Q^\dagger Q\psi)=(\psi,\psi)$ $\Rightarrow$ $Q$ is a unitary operator, $QQ^\dagger=Q^\dagger Q=I$.

For a continuous transformation, let $Q=I+i\varepsilon F$, $\varepsilon\to0^+$:

$$
Q^\dagger Q=(I-i\varepsilon F^\dagger)(I+i\varepsilon F)=I+i\varepsilon(F-F^\dagger)+O(\varepsilon^2)=I ,
$$

so $F^\dagger=F$. $F$ is a Hermitian operator, called the **infinitesimal generator** of $Q$.

$$
[Q,H]=0\ \Rightarrow\ [I+i\varepsilon F,H]=i\varepsilon(FH-HF)=0\ \Rightarrow\ [F,H]=0 .
$$

> **[Symmetry and conserved quantities]**
>
> $F$ is a conserved quantity of the system.

**Translation invariance & momentum conservation**

Displace the system infinitesimally along $x$: $x\to x'=x+\delta x$; the wave function of the system changes as $\psi\to\psi'\equiv D\psi$, $\psi'(x)=\psi(x-\delta x)$.

![Figure 2](/posts/quantum-mechanics-note-2/fig_2.png)

*Labels: 变换 = transformation.*

Then $\psi'(x')=\psi'(x+\delta x)=\psi(x)$. And since $\psi'(x)=D\psi(x)$,

$$
\psi'(x')=D\psi(x')=D\psi(x+\delta x)=\psi(x)
$$

$$
\Rightarrow\ D\psi(x)=\psi(x-\delta x)\overset{\text{Taylor}}{=}\psi(x)-\delta x\frac{\partial\psi}{\partial x}+\cdots =\sum_{k=0}^{\infty}\frac{(-\delta x)^k}{k!}\Big(\frac{\partial}{\partial x}\Big)^k\psi(x)=\exp\Big[-\delta x\frac{\partial}{\partial x}\Big]\psi(x).
$$

So the operator that translates to the right by $\delta x$ is

$$
D_{\delta x}=D(\delta x)=\exp\Big[-\delta x\frac{\partial}{\partial x}\Big]=\exp[-i\delta x\,\hat p_x/\hbar]\qquad\Big(\hat p_x=-i\hbar\frac{\partial}{\partial x}\Big)
$$

Infinitesimal displacement in 3D space $\vec r\to\vec r'=\vec r+\delta\vec r$:

$$
D(\delta\vec r)=\exp[-i\delta\vec r\cdot\vec p/\hbar]=D_x(\delta x)D_y(\delta y)D_z(\delta z)=\prod_{\alpha=x,y,z}\exp[-i\delta\alpha\,\hat p_\alpha/\hbar],\qquad \vec p=-i\hbar\nabla .
$$

If the system is invariant under translations, then $[D,H]=0$ $\Leftrightarrow[F,H]=0\Leftrightarrow F$ is conserved. Applying this to an infinitesimal translation $D=1-i\delta\vec r\cdot\vec p/\hbar$, we have $Q=D=I+i\varepsilon F$ (considering a tiny transformation):

$$
\varepsilon=|\delta\vec r|/\hbar,\qquad F=-\frac{\delta\vec r\cdot\vec p}{|\delta\vec r|}=-\vec e\cdot\vec p,\qquad [F,H]=0
$$

$\Rightarrow$ $\vec e$ is arbitrary, so the component of $p$ along any direction is conserved; hence $\vec p$ is conserved.

**Rotational symmetry & angular momentum conservation**

First consider rotating the system about the $z$ axis by an infinitesimal angle $\delta\varphi$:

$$
\begin{aligned} &\varphi\to\varphi'=\varphi+\delta\varphi,\qquad \psi\to\psi'\equiv R\psi,\qquad \psi'(\varphi')=\psi'(\varphi+\delta\varphi)=\psi(\varphi)\\ \Rightarrow\ &R\psi(\varphi+\delta\varphi)=\psi(\varphi)\\ \Rightarrow\ &R\psi(\varphi)=\psi(\varphi-\delta\varphi)=\sum_{k=0}^{\infty}\frac{1}{k!}\Big(-\delta\varphi\frac{\partial}{\partial\varphi}\Big)^k\psi=\exp\Big[-\delta\varphi\frac{\partial}{\partial\varphi}\Big]\psi(\varphi)\\ \Rightarrow\ &R(\delta\varphi)=\exp\Big[-\delta\varphi\frac{\partial}{\partial\varphi}\Big]=\exp[-i\delta\varphi\,\hat l_z/\hbar],\qquad \hat l_z=-i\hbar\frac{\partial}{\partial\varphi} . \end{aligned}
$$

Consider an infinitesimal rotation about the direction $\hat n$ in 3D space, which changes the position vector by:

$$
\vec r\to\vec r'=\vec r+\delta\vec r,\qquad \delta\vec r=\delta\vec\varphi\times\vec r=\delta\varphi\,\hat n\times\vec r ,
$$

$$
\begin{aligned} &\psi\to\psi'\equiv R\psi,\qquad \psi'(\vec r')=\psi(\vec r),\qquad R\psi(\vec r+\delta\vec r)=\psi(\vec r),\\ &R\psi(\vec r)=\psi(\vec r-\delta\vec r)=\psi(\vec r-\delta\varphi\,\vec n\times\vec r) =\psi(\vec r)-\delta\varphi(\vec n\times\vec r)\cdot\nabla\psi(\vec r)+\cdots\qquad\text{multivariate Taylor}\\ &\phantom{R\psi(\vec r)}=\exp[-\delta\varphi(\vec n\times\vec r)\cdot\nabla]\,\psi(\vec r)\\ \Rightarrow\ &R(\delta\varphi)=R(\delta\varphi\,\vec n)=\exp[-\delta\varphi(\vec n\times\vec r)\cdot\nabla] =\exp[-i\delta\varphi(\vec n\times\vec r)\cdot\vec p/\hbar]\\ &\phantom{R(\delta\varphi)}=\exp[-i\delta\varphi\,\vec n\cdot(\vec r\times\vec p)/\hbar]=\exp[-i\delta\varphi\,\vec n\cdot\vec l/\hbar]. \end{aligned}
$$

$\delta\varphi\to0$: $R=1-i\delta\varphi\,\vec n\cdot\vec l/\hbar$, so $[\vec l,H]=0$: angular momentum is conserved.

$$
\psi^S_{n_1\cdots n_N}(q_1,\cdots,q_N)=\sqrt{\frac{\prod_i n_i!}{N!}}\sum_P P\big[\varphi_{k_1}(q_1)\cdots\varphi_{k_N}(q_N)\big]
$$

E.g. an $N=3$ system:

1.  $\displaystyle\psi^S_{111}(q_1,q_2,q_3)=\frac{1}{\sqrt{3!}}\big[1+P_{23}P_{31}+P_{12}P_{23}+P_{23}+P_{31}+P_{12}\big]\big[\varphi_1(q_1)\varphi_2(q_2)\varphi_3(q_3)\big]$; there is only one such symmetric state.

2.  $\displaystyle\psi^S_{210}(q_1,q_2,q_3)=\frac{1}{\sqrt3}\big[\varphi_1(q_1)\varphi_1(q_2)\varphi_2(q_3)+\varphi_1(q_1)\varphi_1(q_3)\varphi_2(q_2)+\varphi_1(q_2)\varphi_1(q_3)\varphi_2(q_1)\big]$; there are 6 such symmetric states in all.

3.  $n_1=3$, $n_2=n_3=0$: $\psi^S_{300}(q_1,q_2,q_3)=\varphi_1(q_1)\varphi_1(q_2)\varphi_1(q_3)$.

### 4.5　Systems of Identical Particles and Exchange Symmetry of the Wave Function

**4.5.1 Exchange symmetry**

Particles of the same kind: **identical particles**. This concept is essentially tied to the quantization of particle states.

A many-body system made of particles of the same kind: every observable, in particular the Hamiltonian, is invariant under the exchange of any two particles: **exchange symmetry**.

E.g. the two electrons in He:

$$
H=\frac{p_1^2}{2m}+\frac{p_2^2}{2m}-\frac{2e^2}{r_1}-\frac{2e^2}{r_2}+\frac{e^2}{|\vec r_1-\vec r_2|},
$$

$P_{12}HP_{12}^{-1}=H$, where $P_{12}$ is the exchange operator, i.e. $[P_{12},H]=0$. A system of identical particles has a definite symmetry under particle exchange.

Neglect interactions and construct exchange-symmetric wave functions (with interactions, one can expand in them).

Wave function $\psi(q_1,\cdots,q_i,\cdots,q_j,\cdots,q_N)$, $q_i$: coordinates.

$$
P_{ij}\psi(q_1,\cdots,q_i,\cdots,q_j,\cdots,q_N)\equiv\psi(q_1,\cdots,q_j,\cdots,q_i,\cdots,q_N),
$$

$P_{ij}\psi$ and $\psi$ are the same quantum state, so $P_{ij}\psi=C\psi$, $P_{ij}^2\psi=C^2\psi=\psi$ $\Rightarrow$ $C=\pm1$: $P_{ij}$ has only the two eigenvalues $\pm1$.

So a system of identical particles must have $P_{ij}\psi=+\psi$ or $P_{ij}\psi=-\psi$, $\forall i\neq j$:

$$
P_{ij}\psi=\psi\quad\text{symmetric wave function},\qquad P_{ij}\psi=-\psi\quad\text{antisymmetric wave function}.
$$

Since $[P_{ij},H]=0$, all $P_{ij}$ are conserved; moreover all $P_{ij}$ are on an equal footing $\Rightarrow$ common eigenstates of the $P_{ij}$ exist: totally symmetric / totally antisymmetric.

Experiment $\Rightarrow$ exchange symmetry is related to particle spin:

Bosons; fermions.

Spin; $0,1,2\ \hbar$; $\frac12,\frac32,\frac52\ \hbar$.

Examples; $\pi$ meson ($s=0$), photon ($s=1$); electron, proton, neutron.

Symmetric; antisymmetric.

Composite particles formed from "elementary particles": the $\alpha$ particle. If the internal state does not change, identity still applies:

- An odd number of fermions $\to$ fermion, e.g. ${}^3_1\mathrm H_2$ (tritium), ${}^3_2\mathrm{He}_1$;

- An even number of fermions / bosons $\to$ boson, e.g. ${}^2_1\mathrm H_1$ (deuterium), ${}^4_2\mathrm{He}_2$.

Real examples: the alternating intensities of lines in the rotational spectra of homonuclear diatomic molecules; scattering cross sections of identical particles.

**4.5.2　2-identical particle system**

Neglecting interactions, $H=h(q_1)+h(q_2)$, $h(q)$: single-particle Hamiltonian, $[P_{12},H]=0$.

Eigenvalue equation of $h(q)$: $h(q)\varphi_k(q)=\varepsilon_k\varphi_k(q)$. If one particle is in the state $\varphi_{k_1}$ and one in $\varphi_{k_2}$, then

$$
\varphi_{k_1}(q_1)\varphi_{k_2}(q_2)\quad\text{and}\quad\varphi_{k_1}(q_2)\varphi_{k_2}(q_1)
$$

both have (two-particle) energy $\varepsilon_{k_1}+\varepsilon_{k_2}$: **exchange degeneracy** ($\neq$ exchange symmetry).

**Bosons: exchange-symmetric**

1.  $k_1\neq k_2$:

$$
\psi^S_{k_1k_2}(q_1,q_2)=\frac{1}{\sqrt2}\big[\varphi_{k_1}(q_1)\varphi_{k_2}(q_2)+\varphi_{k_1}(q_2)\varphi_{k_2}(q_1)\big]=\frac{1}{\sqrt2}(1+P_{12})\varphi_{k_1}(q_1)\varphi_{k_2}(q_2),
$$

$\frac{1}{\sqrt2}$: normalization factor.

2.  $k_1=k_2=k$: $\psi^S_{kk}(q_1,q_2)=\varphi_k(q_1)\varphi_k(q_2)$.

**Fermions: antisymmetric**

$$
\begin{aligned} \psi^A_{k_1k_2}(q_1,q_2)&=\frac{1}{\sqrt2}\big[\varphi_{k_1}(q_1)\varphi_{k_2}(q_2)-\varphi_{k_1}(q_2)\varphi_{k_2}(q_1)\big] =\frac{1}{\sqrt2}\begin{vmatrix}\varphi_{k_1}(q_1) & \varphi_{k_1}(q_2)\\ \varphi_{k_2}(q_1) & \varphi_{k_2}(q_2)\end{vmatrix}\\ &=\frac{1}{\sqrt2}(1-P_{12})\varphi_{k_1}(q_1)\varphi_{k_2}(q_2), \end{aligned}
$$

$k_1=k_2\Rightarrow\psi^A\equiv0$.

> **[Pauli exclusion principle]**
>
> No two identical fermions may occupy the same single-particle state.

**Example 12**　 Two identical free particles, both in momentum eigenstates.

\(a\) Without exchange symmetry:

$$
\psi_{k_\alpha k_\beta}(\vec r_1,\vec r_2)=\frac{1}{(2\pi)^3}e^{i(\vec k_\alpha\cdot\vec r_1+\vec k_\beta\cdot\vec r_2)},
$$

$\hbar\vec k_\alpha$ and $\hbar\vec k_\beta$ are the momenta of particles 1 and 2.

$$
\vec r=\vec r_1-\vec r_2,\quad \vec R=\tfrac12(\vec r_1+\vec r_2),\quad \vec k=\tfrac12(\vec k_\alpha-\vec k_\beta),\quad \vec K=\vec k_\alpha+\vec k_\beta
$$

$$
\Rightarrow\ \vec r_1=\vec R+\tfrac12\vec r,\quad \vec r_2=\vec R-\tfrac12\vec r,\quad \vec k_\alpha=\tfrac12\vec K+\vec k,\quad \vec k_\beta=\tfrac12\vec K-\vec k \ \Rightarrow\ \psi_{k_\alpha k_\beta}(\vec r_1,\vec r_2)\sim e^{i\vec K\cdot\vec R+i\vec k\cdot\vec r} .
$$

Under exchange of particles 1 and 2, $\vec R$ is unchanged; the relative-motion part of the wave function is

$$
\phi_{\vec k}(\vec r)=\frac{1}{(2\pi)^{3/2}}e^{i\vec k\cdot\vec r},
$$

so the probability of finding the particle in the spherical shell $(r,r+dr)$ is

$$
r^2dr\int|\phi_{\vec k}(\vec r)|^2d\Omega=\frac{4\pi r^2}{(2\pi)^3}dr=(4\pi r^2dr)P(r),\qquad P(r)=\frac{1}{(2\pi)^3}\ \ \text{probability density}.
$$

\(b\) Exchange-antisymmetric wave function: $1\leftrightarrow2$, $\vec r\to-\vec r$; the antisymmetric relative-motion wave function is

$$
\begin{aligned} \phi^A_{\vec k}(\vec r)&=\frac{1}{\sqrt2}(1-P_{12})\frac{1}{(2\pi)^{3/2}}e^{i\vec k\cdot\vec r} =\frac{1}{\sqrt2}\frac{1}{(2\pi)^{3/2}}e^{i\vec k\cdot\vec r}-\frac{1}{\sqrt2}\frac{1}{(2\pi)^{3/2}}e^{i\vec k\cdot(-\vec r)} =\frac{i\sqrt2}{(2\pi)^{3/2}}\sin(\vec k\cdot\vec r), \end{aligned}
$$

$$
\begin{aligned} 4\pi r^2P^A(r)\,dr&\equiv r^2dr\int|\phi^A_{\vec k}(\vec r)|^2d\Omega=\frac{2r^2dr}{(2\pi)^3}\int\sin^2(\vec k\cdot\vec r)\,d\Omega\\ &=\frac{2r^2dr}{(2\pi)^3}\int_0^{2\pi}d\varphi\int_0^\pi\sin^2(kr\cos\theta)\sin\theta\,d\theta =\frac{4\pi r^2dr}{(2\pi)^3}\Big[1-\frac{\sin(2kr)}{2kr}\Big], \end{aligned}
$$

$$
P^A(r)=\frac{1}{(2\pi)^3}\Big(1-\frac{\sin(2kr)}{2kr}\Big).
$$

(c) Exchange-symmetric wave function:

$$
P^S(r)=\frac{1}{(2\pi)^3}\Big(1+\frac{\sin(2kr)}{2kr}\Big).
$$

![Figure 3](/posts/quantum-mechanics-note-2/fig_3.png)

As $\vec r\to0$, the exchange-antisymmetric probability $\to0$; as $\vec r\to\infty$, the three cases are indistinguishable.

**4.5.3 $N$-Fermi System**

$$
\psi^A_{k_1k_2k_3}(q_1,q_2,q_3)=\frac{1}{\sqrt{3!}}\begin{vmatrix}\varphi_{k_1}(q_1)&\varphi_{k_1}(q_2)&\varphi_{k_1}(q_3)\\ \vdots&\vdots&\vdots\end{vmatrix} =\mathcal A\,\varphi_{k_1}(q_1)\varphi_{k_2}(q_2)\varphi_{k_3}(q_3),
$$

$$
\mathcal A=\frac{1}{\sqrt{3!}}\big[I+P_{23}P_{31}+P_{12}P_{23}-P_{23}-P_{31}-P_{12}\big].
$$

Generalization:

$$
\mathcal A=\frac{1}{\sqrt{N!}}\sum_P\delta_PP,\qquad \delta_P=\begin{cases}1, & \text{even permutation}\\ -1, & \text{odd permutation}\end{cases}
$$

$P$: a permutation of the $N$ particles.

**4.5.4 $N$-Bose System**

Not restricted by the Pauli principle. $n_i$ bosons are in the state $k_i$ ($i=1,2,\cdots,N$), $\sum_{i=1}^Nn_i=N$. The wave function is

$$
\sum_PP\big[\underbrace{\varphi_{k_1}(q_1)\cdots\varphi_{k_1}(q_{n_1})}_{n_1\text{ factors}}\cdot\underbrace{\varphi_{k_2}(q_{n_1+1})\cdots\varphi_{k_2}(q_{n_1+n_2})}_{n_2\text{ factors}}\cdots\big],
$$

where $P$ denotes permutations of particles in different single-particle states; there are $\dfrac{N!}{n_1!\,n_2!\cdots n_N!}$ such permutations in all (dividing $N$ into groups $n_1,\cdots,n_N$).

## Chapter 5　Central Force Fields

### 5.1.1　Conservation of Angular Momentum and the Radial Equation

$$
H=\frac{p^2}{2\mu}+V(r)=-\frac{\hbar^2}{2\mu}\nabla^2+V(r)
$$

*Proof.* ($[\vec l,H]=0$)

$$
[\vec l,p_x^2+p_y^2+p_z^2]=[\hat l_x\vec i+\hat l_y\vec j+\hat l_z\vec k,\ p_x^2+p_y^2+p_z^2],
$$

$$
[\hat l_\alpha,\hat p_\beta]=\varepsilon_{\alpha\beta\gamma}i\hbar p_\gamma,\qquad \sum_\beta[\hat l_\alpha,\hat p_\beta^2]=\sum_\beta\big(p_\beta[\hat l_\alpha,\hat p_\beta]+[\hat l_\alpha,\hat p_\beta]p_\beta\big)=0,
$$

$$
[\vec l,p^2]=0 .
$$

Moreover $[\vec l,H]=0$ $\Rightarrow$ $\vec l=\vec r\times\vec p$ is a conserved quantity. $V(r)$ is spherically symmetric. $\square$

$$
\begin{aligned} p^2=-\hbar^2\nabla^2&=-\frac{\hbar^2}{r^2}\frac{\partial}{\partial r}r^2\frac{\partial}{\partial r}+\frac{\vec l^{\,2}}{r^2} =-\hbar^2\Big[\frac{\partial^2}{\partial r^2}+\frac2r\frac{\partial}{\partial r}\Big]+\frac{\vec l^{\,2}}{r^2} =-\frac{\hbar^2}{r}\frac{\partial^2}{\partial r^2}r+\frac{\vec l^{\,2}}{r^2}. \end{aligned}
$$

**Energy eigenvalue equation**

$$
\Big[\underbrace{-\frac{\hbar^2}{2\mu}\frac1r\frac{\partial^2}{\partial r^2}r}_{\text{radial kinetic energy}}+\underbrace{\frac{\vec l^{\,2}}{2\mu r^2}}_{\text{centrifugal potential}}+V(r)\Big]\psi=E\psi
$$

Every component of $\vec l$ is a conserved quantity, but the components do not commute with each other; by Thm 4.1.2, the energy levels of the system are in general degenerate.

$[\vec l^{\,2},l_\alpha]=0$, so we can take the CSCCO to be $(H,\vec l^{\,2},l_z)$. The solutions of the energy eigenvalue equation can be chosen as eigenstates of $(\vec l^{\,2},l_z)$ (common eigenstates):

$$
\psi(r,\theta,\varphi)=R_l(r)\,Y_{lm}(\theta,\varphi),\qquad l=0,1,2,\cdots,\quad m=l,l-1,\cdots,-l .
$$

**\# Review: common eigenstates of $(\vec l^{\,2},l_z)$**

$$
\begin{cases} \hat l_x=i\hbar\Big(\sin\varphi\dfrac{\partial}{\partial\theta}+\cot\theta\cos\varphi\dfrac{\partial}{\partial\varphi}\Big)\\[2mm] \hat l_y=i\hbar\Big(-\cos\varphi\dfrac{\partial}{\partial\theta}+\cot\theta\sin\varphi\dfrac{\partial}{\partial\varphi}\Big)\\[2mm] \hat l_z=-i\hbar\dfrac{\partial}{\partial\varphi} \end{cases}
$$

Derivation:

$$
\begin{cases} x=r\sin\theta\cos\varphi\\ y=r\sin\theta\sin\varphi\\ z=r\cos\theta\end{cases}\qquad \begin{cases} r=\sqrt{x^2+y^2+z^2}\\ \theta=\arctan\dfrac{\sqrt{x^2+y^2}}{z}\\ \varphi=\arctan\dfrac yx\end{cases}
$$

$$
\begin{aligned} \hat l_z&=-i\hbar\Big(x\frac{\partial}{\partial y}-y\frac{\partial}{\partial x}\Big)\\ &=-i\hbar\Big[r\sin\theta\cos\varphi\Big(\frac{\partial r}{\partial y}\frac{\partial}{\partial r}+\frac{\partial\theta}{\partial y}\frac{\partial}{\partial\theta}+\frac{\partial\varphi}{\partial y}\frac{\partial}{\partial\varphi}\Big) -r\sin\theta\sin\varphi\Big(\frac{\partial r}{\partial x}\frac{\partial}{\partial r}+\frac{\partial\theta}{\partial x}\frac{\partial}{\partial\theta}+\frac{\partial\varphi}{\partial x}\frac{\partial}{\partial\varphi}\Big)\Big]\\ &=-i\hbar\,r\sin\theta\Big[\cos\varphi\Big(\sin\theta\sin\varphi\frac{\partial}{\partial r}+\frac{r\cos\theta}{r^2}\frac{r\sin\theta\sin\varphi}{r\sin\theta}\frac{\partial}{\partial\theta}+\frac{r\sin\theta\cos\varphi}{r^2\sin^2\theta}\frac{\partial}{\partial\varphi}\Big)\\ &\qquad\qquad-\sin\varphi\Big(\sin\theta\cos\varphi\frac{\partial}{\partial r}+\frac{r\cos\theta}{r^2}\cos\varphi\frac{\partial}{\partial\theta}-\frac{r\sin\theta\sin\varphi}{r^2\sin^2\theta}\frac{\partial}{\partial\varphi}\Big)\Big]\\ &=-i\hbar\frac{\partial}{\partial\varphi} . \end{aligned}
$$

$$
\begin{aligned} \vec l^{\,2}&=\hat l_x\hat l_x+\hat l_y\hat l_y+\hat l_z\hat l_z\\ &=-\hbar^2\Big(\sin\varphi\frac{\partial}{\partial\theta}+\cot\theta\cos\varphi\frac{\partial}{\partial\varphi}\Big)\Big(\sin\varphi\frac{\partial}{\partial\theta}+\cot\theta\cos\varphi\frac{\partial}{\partial\varphi}\Big)\\ &\quad-\hbar^2\Big(-\cos\varphi\frac{\partial}{\partial\theta}+\cot\theta\sin\varphi\frac{\partial}{\partial\varphi}\Big)\Big(-\cos\varphi\frac{\partial}{\partial\theta}+\cot\theta\sin\varphi\frac{\partial}{\partial\varphi}\Big) -\hbar^2\frac{\partial^2}{\partial\varphi^2}\\ &=-\hbar^2\Big[\sin^2\varphi\frac{\partial^2}{\partial\theta^2}+2\sin\varphi\cot\theta\cos\varphi\frac{\partial^2}{\partial\theta\partial\varphi}-\frac{1}{\sin^2\theta}\sin\varphi\cos\varphi\frac{\partial}{\partial\varphi}\\ &\qquad\quad+\cot\theta\cos^2\varphi\frac{\partial}{\partial\theta}+\cot^2\theta\cos^2\varphi\frac{\partial^2}{\partial\varphi^2}-\cot^2\theta\cos\varphi\sin\varphi\frac{\partial}{\partial\varphi}\Big]\\ &\quad-\hbar^2\Big[\cos^2\varphi\frac{\partial^2}{\partial\theta^2}-2\cos\varphi\sin\varphi\cot\theta\frac{\partial^2}{\partial\theta\partial\varphi}+\frac{1}{\sin^2\theta}\sin\varphi\cos\varphi\frac{\partial}{\partial\varphi}\\ &\qquad\quad+\cot\theta\sin^2\varphi\frac{\partial}{\partial\theta}+\cot^2\theta\sin^2\varphi\frac{\partial^2}{\partial\varphi^2}+\cot^2\theta\cos\varphi\sin\varphi\frac{\partial}{\partial\varphi}\Big] -\hbar^2\frac{\partial^2}{\partial\varphi^2}\\ &=-\hbar^2\Big(\frac{\partial^2}{\partial\theta^2}+\cot\theta\frac{\partial}{\partial\theta}+\frac{1}{\sin^2\theta}\frac{\partial^2}{\partial\varphi^2}\Big)\qquad(\cot^2\theta+1)\\ &=-\hbar^2\Big[\frac{1}{\sin\theta}\frac{\partial}{\partial\theta}\sin\theta\frac{\partial}{\partial\theta}+\frac{1}{\sin^2\theta}\frac{\partial^2}{\partial\varphi^2}\Big] =-\frac{\hbar^2}{\sin\theta}\frac{\partial}{\partial\theta}\sin\theta\frac{\partial}{\partial\theta}+\frac{1}{\sin^2\theta}\hat l_z^2 . \end{aligned}
$$

Take the eigenstates of $l_z$

$$
\psi_m(\varphi)=\frac{1}{\sqrt{2\pi}}e^{im\varphi},\qquad m=0,\pm1,\pm2,\cdots,
$$

The eigenfunctions of $\vec l^{\,2}$ are then separated: $Y(\theta,\varphi)=\Theta(\theta)\,\psi_m(\varphi)$.

Substituting into $\vec l^{\,2}Y(\theta,\varphi)=\lambda\hbar^2Y(\theta,\varphi)$:

$$
\begin{aligned} \Rightarrow\ &-\frac{\hbar^2}{\sin\theta}\frac{d}{d\theta}\Big[\sin\theta\frac{d}{d\theta}\Theta(\theta)\Big]\frac{1}{\sqrt{2\pi}}e^{im\varphi}+\frac{\hbar^2}{\sqrt{2\pi}}m^2e^{im\varphi}\frac{1}{\sin^2\theta}\Theta(\theta) =\lambda\hbar^2\Theta(\theta)\frac{1}{\sqrt{2\pi}}e^{im\varphi}\\ \Rightarrow\ &\frac{1}{\sin\theta}\frac{d}{d\theta}\big(\sin\theta\,\Theta'(\theta)\big)+\Big(\lambda-\frac{m^2}{\sin^2\theta}\Big)\Theta(\theta)=0 . \end{aligned}
$$

Let $\xi=\cos\theta$:

$$
\frac{d}{d\xi}\Big[(1-\xi^2)\frac{d}{d\xi}\Theta\Big]+\Big(\lambda-\frac{m^2}{1-\xi^2}\Big)\Theta=0,
$$

$$
(1-\xi^2)\frac{d^2}{d\xi^2}\Theta-2\xi\frac{d}{d\xi}\Theta+\Big(\lambda-\frac{m^2}{1-\xi^2}\Big)\Theta=0 ,
$$

i.e. the **associated Legendre equation**.

**Legendre polynomials**

Legendre Equation

$$
(1-x^2)\frac{d^2y}{dx^2}-2x\frac{dy}{dx}+\lambda y=0,
$$

Try a solution $y=\sum_{k=0}^\infty c_kx^k$:

$$
(1-x^2)\sum_{k=2}^\infty c_kx^{k-2}\cdot k(k-1)-2\sum_{k=1}^\infty c_kx^k\,k+\lambda\sum c_kx^k=0,
$$

$$
(k+1)(k+2)c_{k+2}-k(k+1)c_k+\lambda c_k=0\ \Rightarrow\ c_{k+2}=\frac{k(k+1)-\lambda}{(k+1)(k+2)}c_k
$$

$\Rightarrow$ two linearly independent solutions: $c_0\to c_2,c_4,\cdots$; $c_1\to c_3,c_5,\cdots$.

$$
y_1(x)=c_0+c_2x^2+c_4x^4+\cdots,\qquad y_2(x)=c_1x+c_3x^3+\cdots
$$

**Behavior at $x=\pm1$**

$$
k\to\infty:\quad \frac{c_{k+2}}{c_k}\sim1-\frac2k,\qquad k=\text{even}=2m:\quad \frac{c_{k+2}}{c_k}\sim1-\frac1m,\quad \frac{c_{2m+2}}{c_{2m}}=\frac{m-1}{m}.
$$

Compare this with

$$
\begin{aligned} \ln(1+x)+\ln(1-x)=\ln(1-x^2)&=-\sum_{n=1}^\infty\frac{(-1)^n}{n}x^n-\sum_{n=1}^\infty\frac{(-1)^n}{n}(-x)^n\\ &=-\sum_{n=1}^\infty\Big(\frac{1+(-1)^n}{n}\Big)x^n=-\sum_{m=1}^\infty\frac1mx^{2m},\\ \frac{c_{2m+2}}{c_{2m}}&=\frac{\frac{1}{m+1}}{\frac1m}\sim\frac{m-1}{m} \end{aligned}
$$

The coefficient ratios are the same. As $|x|\to1$, $\ln(1-x^2)\to\infty$, so $y_1$ diverges; likewise $y_2$ diverges $\Rightarrow$ the series must terminate as a polynomial

$$
\Rightarrow\ \lambda=l(l+1),\qquad l=0,1,\cdots
$$

By convention one sets $c_l=\dfrac{(2l)!}{2^l(l!)^2}$.

$$
\begin{aligned} c_{k+2}&=\frac{k(k+1)-\lambda}{(k+1)(k+2)}c_k,\qquad c_{k+2}=-\frac{l(l+1)-k(k+1)}{(k+1)(k+2)}c_k,\\ c_k&=-\frac{(k+1)(k+2)}{l(l+1)-k(k+1)}c_{k+2},\\ c_{l-2}&=-\frac{(l-1)l}{l(l+1)-(l-2)(l-1)}c_l=-\frac{l(l-1)}{4l-2}c_l,\\ c_{l-2k}&=-\frac{(l-2k+1)(l-2k+2)}{l(l+1)-(l-2k)(l-2k+1)}c_{l-2k+2}=-\frac{(l-2k+1)(l-2k+2)}{4kl-2k(2k-1)}c_{l-2k+2}\\ &=-\frac{(l-2k+1)(l-2k+2)}{2k(2l-2k+1)}c_{l-2k+2}\\ &=(-1)^k\frac{l(l-1)\cdots(l-2k+1)}{2^kk!\,(2l-1)(2l-3)\cdots(2l-2k+1)}c_l =(-1)^k\frac{\frac{l!}{(l-2k)!}}{2^kk!\,\frac{(2l-1)!!}{(2l-2k-1)!!}}\cdot\frac{(2l)!}{2^l(l!)^2}, \end{aligned}
$$

$$
(2l-1)!!=(2l)!/(2l)!!=\frac{(2l)!}{2^l\,l!},\qquad (2l-2k-1)!!=\frac{(2(l-k))!}{2^{l-k}(l-k)!},
$$

$$
c_{l-2k}=(-1)^k\frac{(2l-2k)!\,2^k\,(l!)^2}{2^kk!\,(l-k)!\,(l-2k)!\,(2l)!}\cdot\frac{(2l)!}{2^l(l!)^2}=(-1)^k\frac{(2l-2k)!}{2^l\,k!\,(l-k)!\,(l-2k)!} .
$$

> **[Legendre Polynomials]**
> 
> $$P_l(x)=\sum_{k=0}^{[l/2]}c_{l-2k}\,x^{l-2k},\qquad c_{l-2k}=(-1)^k\frac{(2l-2k)!}{2^l\,k!\,(l-k)!\,(l-2k)!}$$
>
> We have $P_l(-x)=(-1)^lP_l(x)$; $P_0(x)=1$, $P_1(x)=x$, $P_2(x)=\frac12(3x^2-1)$.
>

**Associated Legendre polynomials**

$$
\frac{d}{dx}\Big[(1-x^2)\frac{dy}{dx}\Big]+\Big(\lambda-\frac{m^2}{1-x^2}\Big)y=0
$$

$z=1-x$:

$$
-\frac{d}{dz}\Big[z(2-z)\Big(-\frac{dy}{dz}\Big)\Big]+\Big(\lambda-\frac{m^2}{z(2-z)}\Big)y=0
$$

$$
\Rightarrow\ \frac{d^2y}{dz^2}+\frac{2(1-z)}{z(2-z)}\frac{dy}{dz}+\Big[\frac{\lambda}{z(2-z)}-\frac{m^2}{z^2(2-z)^2}\Big]y=0 .
$$

$x\to+1$, $z\to0$:

$$
\frac{d^2y}{dz^2}+\frac1z\frac{dy}{dz}-\frac{m^2}{4z^2}y=0 .
$$

Substituting $y=z^s$: $s(s-1)+s-\frac{m^2}{4}=0$ $\Rightarrow$ $s=\pm\frac{|m|}{2}$. But for $s=-\frac{|m|}{2}$, $y=z^{-|m|/2}$ diverges as $z\to0$ $\Rightarrow$ near $z\approx0$ ($x\approx+1$), $y\propto(1-x)^{|m|/2}$. A similar discussion for $x\approx-1$ $\Rightarrow$ $y\propto(1+x)^{|m|/2}$. So we can write the solution as

$$
y(x)=(1+x)^{\frac{|m|}{2}}(1-x)^{\frac{|m|}{2}}v(x)=(1-x^2)^{\frac{|m|}{2}}v(x),
$$

Substituting into $\frac{d}{dx}\big[(1-x^2)\frac{dy}{dx}\big]+\big(\lambda-\frac{m^2}{1-x^2}\big)y=0$:

$$
\begin{aligned} \Rightarrow\ &\frac{d}{dx}\Big[(1-x^2)^{\frac{|m|}{2}}\cdot|m|\cdot(-x)v(x)+(1-x^2)^{\frac{|m|}{2}+1}v'(x)\Big]\\ &+\Big(\lambda-\frac{m^2}{1-x^2}\Big)(1-x^2)^{\frac{|m|}{2}}v(x)=0\\ \Rightarrow\ &(1-x^2)^{\frac{|m|}{2}+1}v''(x)+(|m|+2)(1-x^2)^{\frac{|m|}{2}}(-x)v'(x)\\ &-(1-x^2)^{\frac{|m|}{2}}|m|v(x)+(1-x^2)^{\frac{|m|}{2}-1}|m|^2(x^2)v(x)\\ &-x(1-x^2)^{\frac{|m|}{2}}|m|v'(x)+\lambda(1-x^2)^{\frac{|m|}{2}}v(x)-m^2(1-x^2)^{\frac{|m|}{2}-1}v(x)=0\\ \Rightarrow\ &(1-x^2)v''-2(|m|+1)xv'+\big(\lambda-|m|(|m|+1)\big)v=0\\ \Rightarrow\ &(1-x^2)v'''-2(|m|+2)xv''+\big(\lambda-(|m|+1)(|m|+2)\big)v'=0 \end{aligned}
$$

Observation: $|m|\to|m|+1$, $v\to v'$.

Consider $m=0$: $(1-x^2)v''-2xv'+\lambda v=0$, which is the Legendre equation. Then the solution for $m$ is $v(x)=\dfrac{d^{|m|}}{dx^{|m|}}P_l(x)$, and the associated Legendre solution is

$$
P_l^{|m|}(x)=(1-x^2)^{|m|/2}\frac{d^{|m|}}{dx^{|m|}}P_l(x);\qquad m\ge0\text{:}\quad P_l^m(x)=(1-x^2)^{\frac m2}\frac{d^m}{dx^m}P_l(x).
$$

> **[Rodrigues' Formula]**
> 
> $$P_l(x)=\frac{1}{2^l\cdot l!}\frac{d^l}{dx^l}(x^2-1)^l$$
>

*Proof.*

$$
\begin{aligned} \frac{1}{2^l\cdot l!}\frac{d^l}{dx^l}(x^2-1)^l&=\frac{1}{2^l\cdot l!}\frac{d^l}{dx^l}\Big(\sum_{n=0}^{l}\frac{l!}{n!(l-n)!}(-1)^nx^{2(l-n)}\Big)\\ &=\frac{1}{2^l\cdot l!}\sum_{n=0}^{[l/2]}\frac{l!}{n!(l-n)!}(-1)^n\frac{(2l-2n)!}{(l-2n)!}x^{l-2n}\\ &=\sum_{n=0}^{[l/2]}(-1)^n\frac{(2l-2n)!}{2^l\cdot n!\,(l-n)!\,(l-2n)!}x^{l-2n}=P_l(x)\qquad\# \end{aligned}
$$

$\square$

Using Rodrigues' formula:

$$
P_l^m(x)=\frac{1}{2^l\cdot l!}(1-x^2)^{\frac m2}\frac{d^{l+m}}{dx^{l+m}}(x^2-1)^l .
$$

The formula also holds for negative $m$ ($|m|\le l$):

$$
\begin{aligned} P_l^m(x)&=(1-x^2)^{-\frac m2}\frac{d^{-m}}{dx^{-m}}P_l(x)=\frac{1}{2^l\cdot l!}(1-x^2)^{-\frac m2}\frac{d^{l-m}}{dx^{l-m}}(x^2-1)^l\\ &=\frac{1}{2^l\cdot l!}(1-x^2)^{\frac m2}\cdot(1-x^2)^{-m}\frac{d^{l-m}}{dx^{l-m}}(x^2-1)^l,\\ &(1-x^2)^{-m}\frac{d^{l-m}}{dx^{l-m}}(x^2-1)^l=\frac{d^{l+m}}{dx^{l+m}}(x^2-1)^l . \end{aligned}
$$

> **[Orthogonality of $P_l^m$]**
> 
> $$\int_{-1}^{+1}P_l^mP_{l'}^m\,dx=\frac{(l+m)!}{(l-m)!}\frac{2}{2l+1}\delta_{ll'}$$
>

**Spherical harmonics**

$$
Y_{lm}(\theta,\varphi)=(-1)^m\sqrt{\frac{2l+1}{4\pi}\frac{(l-m)!}{(l+m)!}}\,P_l^m(\cos\theta)\,e^{im\varphi},
$$

$$
l=0,1,2,\cdots,\qquad m=l,l-1,\cdots,0,\cdots,1-l,-l
$$

are the common eigenfunctions of $(\vec l^{\,2},l_z)$:

$$
\vec l^{\,2}Y_{lm}=l(l+1)\hbar^2Y_{lm},\qquad l_zY_{lm}=m\hbar Y_{lm}\qquad\text{($m$ is the $l_z$ quantum number)}
$$

![Figure 4](/posts/quantum-mechanics-note-2/fig_4.png)

One can show $Y^*_{lm}=(-1)^mY_{l,-m}$,

$$
\int_0^{2\pi}d\varphi\int_0^\pi\sin\theta\,d\theta\,Y^*_{lm}(\theta,\varphi)Y_{l'm'}(\theta,\varphi)=\delta_{ll'}\delta_{mm'}\qquad\text{(orthonormality)}.
$$

**Spatial inversion** $\vec r\to-\vec r$: $(r,\theta,\varphi)\mapsto(r,\pi-\theta,\pi+\varphi)$.

$P_l^m(\cos\theta)$ is a polynomial in $\cos\theta$ of degree $(l-m)$, then

$$
P_l^m(\cos(\pi-\theta))=P_l^m(-\cos\theta)=(-1)^{l-m}P_l^m(\cos\theta) .
$$

because

$$
P_l^m(x)=\frac{1}{2^l\cdot l!}(1-x^2)^{m/2}\frac{d^{l+m}}{dx^{l+m}}(x^2-1)^l,
$$

$$
P_l^m(-x)=\frac{1}{2^l\cdot l!}(1-x^2)^{m/2}\frac{d^{l+m}}{d(-x)^{l+m}}\big((-x)^2-1\big)^l\ \ (-1)^{l-m}=(-1)^{l-m}P_l^m(x).
$$

$$
e^{im(\pi+\varphi)}=(-1)^me^{im\varphi}\ \Rightarrow\ Y_{lm}(\pi-\theta,\pi+\varphi)=(-1)^lY_{lm}(\theta,\varphi) .
$$

**Simple Spherical Harmonic function**

$l\ m$; $Y_{lm}(\theta,\varphi)$; $r^lY_{lm}(\theta,\varphi)$.

$0\ 0$; $1/\sqrt{4\pi}$; $1/\sqrt{4\pi}$.

$1\ 0$; $\sqrt{3/4\pi}\,\cos\theta$; $\sqrt{3/4\pi}\,z$.

$1\ \pm1$; $\mp\sqrt{3/8\pi}\,\sin\theta\,e^{\pm i\varphi}$; $\mp\sqrt{3/8\pi}\,(x\pm iy)$.

$2\ 0$; $\sqrt{5/16\pi}\,(3\cos^2\theta-1)$; $\sqrt{5/16\pi}\,(2z^2-x^2-y^2)$.

$2\ \pm1$; $\mp\sqrt{15/8\pi}\,\cos\theta\sin\theta\,e^{\pm i\varphi}$; $\mp\sqrt{15/8\pi}\,(x\pm iy)z$.

$2\ \pm2$; $\frac12\sqrt{15/8\pi}\,\sin^2\theta\,e^{\pm2i\varphi}$; $\frac12\sqrt{15/8\pi}\,(x\pm iy)^2$.

**A few useful expansions**

1.

$$
e^{ikz}=e^{ikr\cos\theta}=\sum_{l=0}^\infty(2l+1)i^l\,j_l(kr)\,P_l(\cos\theta)=\sum_{l=0}^\infty\sqrt{4\pi(2l+1)}\,i^l\,j_l(kr)\,Y_{l0}(\theta),
$$

$$
Y_{l0}(\theta)=\sqrt{\frac{2l+1}{4\pi}}P_l(\cos\theta).
$$

2.

$$
\frac{1}{|\vec r_1-\vec r_2|}=\begin{cases}\dfrac{1}{r_2}\displaystyle\sum_{l=0}^\infty\Big(\frac{r_1}{r_2}\Big)^l\cdot P_l(\cos\theta), & r_1< r_2\\[3mm] \dfrac{1}{r_1}\displaystyle\sum_{l=0}^\infty\Big(\frac{r_2}{r_1}\Big)^l\cdot P_l(\cos\theta), & r_2< r_1\end{cases}
$$

$\theta$ is the angle between $\vec r_1$ and $\vec r_2$.

3.

$$
P_l(\cos\theta)=\frac{4\pi}{2l+1}\sum_{m=-l}^{l}Y^*_{lm}(\theta_1,\varphi_1)\,Y_{lm}(\theta_2,\varphi_2),
$$

$\theta$ is the angle between the direction of $\vec r_1$, $(\theta_1,\varphi_1)$, and the direction of $\vec r_2$, $(\theta_2,\varphi_2)$.

![Figure 5](/posts/quantum-mechanics-note-2/fig_5.png)

If $\theta=0$, $\vec r_1\parallel\vec r_2$: $P_l(1)=1$, $\theta_1=\theta_2=\theta$, $\varphi_1=\varphi_2=\varphi$

> **[Addition Theorem for Spherical Harmonics]**
> 
> $$\sum_{m=-l}^{+l}Y^*_{lm}(\theta,\varphi)\,Y_{lm}(\theta,\varphi)=\frac{2l+1}{4\pi}$$
>

Back to the energy eigenvalue equation in a central potential

$$
\Big[-\frac{\hbar^2}{2\mu}\frac1r\frac{\partial^2}{\partial r^2}r+\frac{\vec l^{\,2}}{2\mu r^2}+V(r)\Big]\psi=E\psi ,
$$

$(H,\vec l^{\,2},l_z)$ form a CSCCO, so the solutions above can be chosen as eigenstates of $(\vec l^{\,2},l_z)$:

$$
\psi(r,\theta,\varphi)=R_l(r)\,Y_{lm}(\theta,\varphi),\qquad l=0,1,2,\cdots,\quad m=-l,\cdots,l .
$$

Substituting gives the condition on $R_l(r)$ ($\vec l^{\,2}\psi=l(l+1)\hbar^2\psi$):

$$
\frac{\hbar^2}{2\mu}\frac1r\frac{d^2}{dr^2}\big(rR_l(r)\big)-\frac{l(l+1)\hbar^2}{2\mu r^2}R_l(r)+[E-V(r)]R_l(r)=0
$$

$$
\Rightarrow\ \frac{d^2}{dr^2}R_l(r)+\frac2r\frac{d}{dr}R_l(r)+\Big(\frac{2\mu}{\hbar^2}(E-V(r))-\frac{l(l+1)}{r^2}\Big)R_l(r)=0 .
$$

Sometimes one makes the substitution $\chi_l(r)=rR_l(r)$:

> **[Radial Equation]**
> 
> $$\chi_l''(r)+\Big(\frac{2\mu}{\hbar^2}[E-V(r)]-\frac{l(l+1)}{r^2}\Big)\chi_l(r)=0$$
>

Then the energy eigenfunctions of different central force fields differ only in the radial wave function $R_l(r)$ or $\chi_l(r)=rR_l(r)$. $R_l(r)$ contains nothing tied to the eigenvalue of $l_z$, i.e. the magnetic quantum number $m$, so $E$ does not depend on $m$ (central symmetry $\Rightarrow$ independent of the orientation of the $z$ axis) $\Rightarrow$ the energy levels of a particle in a central force field have degeneracy $2l+1$. Once $(H,\vec l^{\,2},l_z)$ is chosen, the level degeneracy and the orthogonality of the states are taken care of automatically.

For $l=0$, the centrifugal potential vanishes:

$$
\chi_l''(r)+\frac{2\mu}{\hbar^2}[E-V(r)]\chi_l(r)=0 ,
$$

This resembles a one-dimensional potential $V(x)$; but $V(r)$ is defined on $r\ge0$, whereas $V(x)$ is defined on $-\infty< x<+\infty$.

Boundary conditions: unbound states $\to$ continuous $E$; bound states $\to$ discrete $E$.

Radial equation $\to$ **radial quantum number** $n_r$, $n_r=0,1,2,\cdots$, the number of nodes of $R_l(r)$ (not counting $0,\infty$).

Atomic spectroscopy: states with $l=0,1,2,3,4,5,6,\cdots$ are called $s,p,d,f,g,h,i,\cdots$.

### 5.1.2　Asymptotic Behavior of the Radial Wave Function near $r\to0$

If $\lim_{r\to0}r^2V(r)=0$, then as $r\to0$:

$$
\frac{d^2}{dr^2}R_l(r)+\frac2r\frac{d}{dr}R_l(r)+\Big(\frac{2\mu}{\hbar^2}(E-V(r))-\frac{l(l+1)}{r^2}\Big)R_l(r)=0
$$

$$
\Rightarrow\ \frac{d^2}{dr^2}R_l(r)+\frac2r\frac{d}{dr}R_l(r)-\frac{l(l+1)}{r^2}R_l(r)=0 .
$$

Near $r=0$, $R_l(r)\propto r^s$:

$$
\Rightarrow\ s(s-1)+2s-l(l+1)=0\ \Rightarrow\ s(s+1)=l(l+1)\ \Rightarrow\ s=l\ \text{or}\ -(l+1).
$$

Since we require $\int|\psi|^2d^3r=$ finite, near $r=0$ we need $R_l(r)\propto\dfrac{1}{r^s}$ with $s<\frac32$.

For $l\ge1$, $R_l(r)\propto r^{-(l+1)}$ must be discarded.

For $l=0$, $R_0(r)\propto1/r$ does not violate this requirement, but once $r=0$ is included, $\psi\propto R_0(r)Y_{00}\propto1/r$ is not a solution of the energy eigenvalue equation $\big[-\frac{\hbar^2}{2m}\nabla^2+V(r)\big]\psi=E\psi$:

$$
\begin{aligned} \nabla^2\frac1r&=\frac{1}{r^2}\Big(\frac{\partial}{\partial r}\Big(r^2\frac{\partial}{\partial r}\Big(\frac1r\Big)\Big)\Big)=-4\pi\delta(\vec r),\\ &\int_0^{2\pi}d\varphi\int_0^\pi r^2\sin\theta\,d\theta\int_0^{+\infty}\frac{1}{r^2}\frac{\partial}{\partial r}\Big(r^2\frac{\partial}{\partial r}\Big(\frac1r\Big)\Big)dr\\ &=4\pi\int_0^{+\infty}d\Big(r^2\frac{\partial}{\partial r}\Big(\frac1r\Big)\Big)=4\pi\Big(r^2\frac{\partial}{\partial r}\Big(\frac1r\Big)\Big|_0^{+\infty}\Big)=-4\pi \end{aligned}
$$

$$
\Rightarrow\ -\frac{\hbar^2}{2m}\big(-4\pi\delta(\vec r)\big)=(E-V(r))\frac1r\qquad\text{not satisfied}
$$

$\Rightarrow$ So at $r\to0$ only the solution $R_l(r)\propto r^l$ remains

$$
\Rightarrow\ \lim_{r\to0}\chi_l(r)=0\qquad\text{(}r=0\text{ boundary condition)}
$$

### 5.1.3　Reducing the Two-Body Problem to a One-Body Problem

Particles $m_1$, $m_2$ with interaction $V(|\vec r_1-\vec r_2|)=V(r)$, which depends only on $r=|\vec r_1-\vec r_2|$. Energy eigenvalue equation:

$$
\Big[-\frac{\hbar^2}{2m_1}\nabla_1^2-\frac{\hbar^2}{2m_2}\nabla_2^2+V(|\vec r_1-\vec r_2|)\Big]\psi(\vec r_1,\vec r_2)=E_T\,\psi(\vec r_1,\vec r_2)\qquad(E_T\text{: total energy})
$$

$$
\vec R=\frac{m_1\vec r_1+m_2\vec r_2}{m_1+m_2},\qquad \vec r=\vec r_1-\vec r_2,\qquad \frac{1}{m_1}\nabla_1^2+\frac{1}{m_2}\nabla_2^2=\frac1M\nabla_R^2+\frac1\mu\nabla_r^2 ,
$$

$$
\vec R+\frac{m_2}{m_1+m_2}\vec r=\vec r_1,\qquad \vec R-\frac{m_1}{m_1+m_2}\vec r=\vec r_2,
$$

$$
\frac{d}{dR}=\frac{\partial}{\partial r_1}+\frac{\partial}{\partial r_2},\qquad \frac{d}{dr}=\frac{m_2}{m_1+m_2}\frac{\partial}{\partial r_1}-\frac{m_1}{m_1+m_2}\frac{\partial}{\partial r_2},
$$

$$
\begin{aligned} &\frac{1}{m_1+m_2}\Big(\frac{\partial}{\partial r_1}+\frac{\partial}{\partial r_2}\Big)\Big(\frac{\partial}{\partial r_1}+\frac{\partial}{\partial r_2}\Big)\\ &\quad+\frac{m_1+m_2}{m_1m_2}\Big(\frac{m_2}{m_1+m_2}\frac{\partial}{\partial r_1}-\frac{m_1}{m_1+m_2}\frac{\partial}{\partial r_2}\Big)\Big(\frac{m_2}{m_1+m_2}\frac{\partial}{\partial r_1}-\frac{m_1}{m_1+m_2}\frac{\partial}{\partial r_2}\Big)\\ &=\frac{1}{m_1+m_2}\Big(\frac{\partial^2}{\partial r_1^2}+\frac{\partial^2}{\partial r_2^2}+2\frac{\partial^2}{\partial r_1\partial r_2}\Big)\\ &\quad+\frac{m_2}{m_1(m_1+m_2)}\frac{\partial^2}{\partial r_1^2}+\frac{m_1}{m_2(m_1+m_2)}\frac{\partial^2}{\partial r_2^2}-2\frac{1}{m_1+m_2}\frac{\partial^2}{\partial r_1\partial r_2}\\ &=\frac{1}{m_1}\frac{\partial^2}{\partial r_1^2}+\frac{1}{m_2}\frac{\partial^2}{\partial r_2^2}, \end{aligned}
$$

then it becomes

$$
\Big(-\frac{\hbar^2}{2M}\nabla_R^2-\frac{\hbar^2}{2\mu}\nabla^2+V(r)\Big)\Psi=E_T\Psi .
$$

Separating variables, $\Psi=\phi(\vec R)\psi(\vec r)$:

$$
-\frac{\hbar^2}{2M}\psi(\vec r)\nabla_R^2\phi(\vec R)-\frac{\hbar^2}{2\mu}\phi(\vec R)\nabla^2\psi(\vec r)+V(r)\psi(\vec r)\phi(\vec R)=E_T\,\phi(\vec R)\psi(\vec r)
$$

$$
\Rightarrow\ -\frac{\hbar^2}{2M}\nabla_R^2\phi(\vec R)=E_C\,\phi(\vec R),\qquad \Big(-\frac{\hbar^2}{2\mu}\nabla^2+V(r)\Big)\psi(\vec r)=E\psi(\vec r),\qquad E=E_T-E_C .
$$

Next, let us look at concrete examples of $V(r)$.

### 5.2　Infinite Spherical Square Well

$$
V(r)=\begin{cases}0, & r< a\\ \infty, & r>a\end{cases}\qquad\text{bound states only}
$$

Review: the radial equation, $\chi_l(r)=rR_l(r)$,

$$
\chi_l''(r)+\Big[\frac{2\mu}{\hbar^2}(E-V(r))-\frac{l(l+1)}{r^2}\Big]\chi_l(r)=0 .
$$

For $s$ states ($l=0$):

$$
\chi_0''(r)+\frac{2\mu}{\hbar^2}(E-V(r))\chi_0(r)=0,\qquad \text{boundary conditions: }\ \chi_0(0)=0,\quad \chi_0(a)=0 .
$$

Inside the well ($0\le r\le a$):

$$
\chi_0''(r)+\frac{2\mu}{\hbar^2}E\chi_0(r)=0,\qquad\text{then}\quad k=\frac{\sqrt{2\mu E}}{\hbar} .
$$

From $\chi_0(0)=0$ $\Rightarrow$ $\chi_0(r)\propto\sin(kr)$; from $\chi_0(a)=0$ $\Rightarrow$ $ka=(n_r+1)\pi$, $n_r=0,1,2,\cdots$, then

$$
E_{n_r0}=\frac{\pi^2\hbar^2(n_r+1)^2}{2\mu a^2}\qquad(n_r\text{ is the radial quantum number}),
$$

$$
\chi_{n_r0}(r)=\sqrt{\frac2a}\sin\frac{(n_r+1)\pi}{a}r\qquad\text{(normalized)}
$$

$\Big[\int_0^a[\chi_{n_r0}(r)]^2dr\Big]$, $\Big[\iiint r^2\sin\theta\,|R_l(r)Y_{lm}(\theta,\varphi)|^2d\theta\,d\varphi\,dr\Big]$, $\Big[$with $\iint|Y_{lm}(\theta,\varphi)|^2d\theta\,d\varphi\,\sin\theta=1\Big]$.

Now consider $l\neq0$:

$$
R_l''(r)+\frac2rR_l'(r)+\Big[\frac{2\mu}{\hbar^2}(E-V(r))-\frac{l(l+1)}{r^2}\Big]R_l(r)=0 .
$$

In this case

$$
R_l''(r)+\frac2rR_l'(r)+\Big(k^2-\frac{l(l+1)}{r^2}\Big)R_l(r)=0,\qquad k^2=\frac{2\mu E}{\hbar^2}\qquad(0\le r\le a),
$$

with boundary condition $R_l(a)=0$. Introducing $\rho=kr$:

$$
\frac{d^2}{d\rho^2}R_l+\frac2\rho\frac{d}{d\rho}R_l+\Big[1-\frac{l(l+1)}{\rho^2}\Big]R_l=0 ,
$$

This is the spherical Bessel equation.

**\# Bessel functions**

Bessel equation

$$
\frac{d^2y}{dz^2}+\frac1z\frac{dy}{dz}+\Big(1-\frac{\nu^2}{z^2}\Big)y=0\qquad(\nu\in\mathbb C)
$$

One solution of this equation is

$$
J_\nu(z)=\sum_{k=0}^\infty\frac{(-1)^k}{k!\,\Gamma(\nu+k+1)}\Big(\frac z2\Big)^{2k+\nu},\qquad|\arg z|<\pi .
$$

One can show, for the Wronski determinant:

$$
\begin{vmatrix}J_\nu & J_{-\nu}\\ J_\nu' & J_{-\nu}'\end{vmatrix}=-\frac{2\sin\nu\pi}{\pi z}\qquad\text{(}'\text{: derivative)}
$$

That is, for $\nu\neq n$ (an integer), $\sin\nu\pi\neq0$, $\det\neq0$, i.e. $J_\nu$ and $J_{-\nu}$ are linearly independent; but when $\nu=$ int., $J_n$ and $J_{-n}$ are not independent. As $J_{-n}(z)=(-1)^nJ_n(z)$, the two are one and the same solution.

For the solutions of the Bessel equation one usually takes $J_\nu$ and

$$
N_\nu=\frac{\cos(\nu\pi)J_\nu(z)-J_{-\nu}(z)}{\sin(\nu\pi)} ,
$$

In this way, $J_\nu$ and $N_\nu$ are always linearly independent. $J_\nu$: the **Bessel function**; $N_\nu$: the **Neumann function**. It is easy to show

$$
\begin{vmatrix}J_\nu & N_\nu\\ J_\nu' & N_\nu'\end{vmatrix}=\frac{2}{\pi z} .
$$

To suit different boundary conditions, one often introduces another pair of independent solutions:

$$
H_\nu^{(1)}(z)=J_\nu+iN_\nu,\qquad H_\nu^{(2)}(z)=J_\nu-iN_\nu ,
$$

with

$$
\begin{vmatrix}H_\nu^{(1)} & H_\nu^{(2)}\\ H_\nu^{(1)\prime} & H_\nu^{(2)\prime}\end{vmatrix}=-\frac{4i}{\pi z},
$$

so they are independent.

$|z|\to\infty$:

$$
\begin{aligned} J_\nu(z)&\approx\sqrt{\frac{2}{\pi z}}\cos\Big[z-\Big(\nu+\frac12\Big)\frac\pi2\Big],\\ N_\nu(z)&\approx\sqrt{\frac{2}{\pi z}}\sin\Big[z-\Big(\nu+\frac12\Big)\frac\pi2\Big],\\ H_\nu^{(1)}(z)&\approx\sqrt{\frac{2}{\pi z}}\exp\Big\{i\Big[z-\Big(\nu+\frac12\Big)\frac\pi2\Big]\Big\},\\ H_\nu^{(2)}(z)&\approx\sqrt{\frac{2}{\pi z}}\exp\Big\{-i\Big[z-\Big(\nu+\frac12\Big)\frac\pi2\Big]\Big\}. \end{aligned}
$$

**Bessel functions of integer order**

$$
J_n(z)=\sum_{k=0}^\infty\frac{(-1)^k}{k!\,(n+k)!}\Big(\frac z2\Big)^{2k+n},\qquad n=0,1,2,\cdots
$$

$z=0$ is an ordinary point of $J_n(z)$ but a singular point of $N_n(z)$. As $z\to0$:

$$
\begin{aligned} &J_0(0)=1, && J_n(0)=0,\quad n\ge1,\\ &N_0(z)\approx\frac2\pi\ln\Big(\frac z2\Big), && N_n(z)\approx-\frac{(n-1)!}{\pi}\Big(\frac z2\Big)^{-n},\quad n\ge1,\\ &H_0^{(1)}(z)\approx i\frac2\pi\ln\Big(\frac z2\Big), && H_n^{(1)}(z)\approx-i\frac{(n-1)!}{\pi}\Big(\frac z2\Big)^{-n},\quad n\ge1,\\ &H_0^{(2)}(z)\approx-i\frac2\pi\ln\Big(\frac z2\Big), && H_n^{(2)}(z)\approx i\frac{(n-1)!}{\pi}\Big(\frac z2\Big)^{-n},\quad n\ge1. \end{aligned}
$$

**Spherical Bessel functions**

The spherical Bessel equation is:

$$
\frac{d^2y}{dx^2}+\frac2x\frac{dy}{dx}+\Big[1-\frac{l(l+1)}{x^2}\Big]y=0,\qquad l=0,1,2,\cdots
$$

Let $y=\dfrac{1}{\sqrt x}v(x)$, then

$$
\frac{d^2v}{dx^2}+\frac1x\frac{dv}{dx}+\Big[1-\frac{(l+1/2)^2}{x^2}\Big]v=0 ,
$$

This is the Bessel equation of half-odd-integer order. The usual independent solutions are

$$
j_l(x)=\sqrt{\frac{\pi}{2x}}J_{l+\frac12}(x),\qquad n_l(x)=(-1)^{l+1}\sqrt{\frac{\pi}{2x}}J_{-l-\frac12}(x)=(-1)^{l+1}j_{-l-1}(x),
$$

$j_l$: **spherical Bessel function**; $n_l$: **spherical Neumann function**.

Or one can take their linear combinations: the **spherical Hankel functions**

$$
h_l(x)=j_l(x)+i\,n_l(x),\qquad h_l^*(x)=j_l(x)-i\,n_l(x).
$$

In terms of elementary functions:

$$
\begin{aligned} j_l(x)&=(-1)^lx^l\Big(\frac1x\frac{d}{dx}\Big)^l\frac{\sin x}{x},\qquad n_l(x)=(-1)^{l+1}x^l\Big(\frac1x\frac{d}{dx}\Big)^l\frac{\cos x}{x},\\ h_l(x)&=-i(-1)^lx^l\Big(\frac1x\frac{d}{dx}\Big)^l\frac{e^{ix}}{x}. \end{aligned}
$$

e.g.

$$
\begin{aligned} j_0(x)&=\frac{\sin x}{x}, & j_1(x)&=\frac{\sin x}{x^2}-\frac{\cos x}{x},\\ n_0(x)&=-\frac{\cos x}{x}, & n_1(x)&=-\frac{\cos x}{x^2}-\frac{\sin x}{x},\\ h_0(x)&=-\frac ix e^{ix}, & h_1(x)&=-\Big(\frac1x+\frac{i}{x^2}\Big)e^{ix}. \end{aligned}
$$

$$
x\to0:\quad j_l(x)\approx\frac{x^l}{(2l+1)!!},\quad n_l(x)\approx-\frac{(2l-1)!!}{x^{l+1}},\quad h_l(x)\approx-i\frac{(2l-1)!!}{x^{l+1}};
$$

$$
x\to\infty:\quad j_l(x)\approx\frac1x\sin\Big(x-\frac{l\pi}{2}\Big),\quad n_l(x)\approx-\frac1x\cos\Big(x-\frac{l\pi}{2}\Big),\quad h_l(x)\approx\frac{-i}{x}e^{i(x-\frac{l\pi}{2})}.
$$

**Spherical square well**

$$
R_l''(r)+\frac2rR_l'(r)+\Big(k^2-\frac{l(l+1)}{r^2}\Big)R_l(r)=0 ,
$$

Introducing $\rho=kr$, $k=\sqrt{2\mu E}/\hbar$:

$$
\Rightarrow\ \frac{d^2}{d\rho^2}R_l+\frac2\rho\frac{d}{d\rho}R_l+\Big[1-\frac{l(l+1)}{\rho^2}\Big]R_l=0
$$

$\Rightarrow$ the solutions are $j_l(\rho)$, $n_l(\rho)$. As $\rho\to0$,

$$
j_l(\rho)\to\rho^l/(2l+1)!!,\qquad n_l(\rho)\to-(2l-1)!!\,\rho^{-(l+1)},
$$

For $l>0$, $n_l(\rho)$ is unacceptable, so the solution is $R_l(r)\propto j_l(kr)$. Boundary condition $\Rightarrow$ $j_l(ka)=0$.

For finite $a$, $k$ can only take a discrete set of values. Denote the roots of $j_l(\xi)=0$ by $\xi_{n_rl}$,

> **[Infinite Spherical Square Well]**
>
> Eigenenergies
> 
> $$E_{n_rl}=\frac{\hbar^2}{2\mu a^2}\xi_{n_rl}^2 ,$$
>
> The radial eigenfunctions corresponding to $E_{n_rl}$
> 
> $$R_{n_rl}=C_{n_rl}\,j_l(k_{n_rl}r),\qquad k_{n_rl}=\frac{\xi_{n_rl}}{a}\quad\Big(k=\frac{\sqrt{2\mu E}}{\hbar}>0\Big),$$
> 
> $$C_{n_rl}=\Big[-\frac{2}{a^3}\Big/\big(j_{l-1}(k_{n_rl}a)\,j_{l+1}(k_{n_rl}a)\big)\Big]^{1/2},$$
>
> with $\int_0^aR_{n_rl}(r)R_{n_r'l}(r)\,r^2dr=\delta_{n_rn_r'}$.
>

For $a\to\infty$ $\Rightarrow$ free particle: as $\rho\to\infty$, $j_l(\rho)\to0$, so the boundary condition is satisfied automatically and $k$ and $E$ can vary continuously. "Normalization":

$$
R_{kl}=\sqrt{\frac2\pi}\,k\,j_l(kr),\qquad \int_0^\infty R_{kl}(r)R_{k'l}(r)\,r^2dr=\delta(k-k') .
$$

I really want to go back to campus😣😣😣

---

## Part.2 Identical Particles, the WKB Approximation

I didn't write many notes on the iPad last semester, so this is just a quick tidy-up～

Studying over winter break is way too exhausting. I want to sleep. I want to slack off.

## Chap. 5　Identical Particles

**Two-particle system**: $i\hbar\dfrac{\partial}{\partial t}\Psi=H\Psi$,

$$
H=-\frac{\hbar^2}{2m_1}\nabla_1^2-\frac{\hbar^2}{2m_2}\nabla_2^2+V(\vec r_1,\vec r_2,t) .
$$

Normalization:

$$
\int|\Psi(\vec r_1,\vec r_2,t)|^2\,d^3\vec r_1\,d^3\vec r_2=1 .
$$

Separation of variables (if $V$ does not depend on $t$):

$$
\Psi(\vec r_1,\vec r_2,t)=\psi(\vec r_1,\vec r_2)\,e^{-iEt/\hbar},\qquad H\psi=E\psi .
$$

**P5.1** $\vec r\equiv\vec r_1-\vec r_2$, $\vec R=\dfrac{m_1\vec r_1+m_2\vec r_2}{m_1+m_2}$, if $V=V(\vec r)$. It is easy to show

$$
\left\{ \begin{aligned} \nabla_1&=\frac{\mu}{m_2}\nabla_R+\nabla_r,\\ \nabla_2&=\frac{\mu}{m_1}\nabla_R-\nabla_r, \end{aligned} \right. \qquad \mu\equiv\frac{m_1m_2}{m_1+m_2} .
$$

Hence

$$
H\psi=-\frac{\hbar^2}{2(m_1+m_2)}\nabla_R^2\psi-\frac{\hbar^2}{2\mu}\nabla_r^2\psi+V(\vec r)\psi=E\psi .
$$

We can further separate variables, $\psi(\vec R,\vec r)=\psi_R(\vec R)\,\psi_r(\vec r)$:

$$
\Rightarrow\quad \begin{aligned} &-\frac{\hbar^2}{2(m_1+m_2)}\nabla_R^2\psi_R=E_R\psi_R &&\text{free particle}\\ &-\frac{\hbar^2}{2\mu}\nabla_r^2\psi_r+V(\vec r)\psi_r=E_r\psi_r &&\text{particle in a potential} \end{aligned}
$$

This can be used to correct the H-atom derivation by replacing $m_e$ with $\mu$.

### 1.1　Bosons & Fermions

**Bosons** and **fermions**. Particle 1 is in state $\psi_a(\vec r_1)$ and particle 2 is in state $\psi_b(\vec r_2)$; then the state of the two-particle system is

$$
\psi(\vec r_1,\vec r_2)=\psi_a(\vec r_1)\,\psi_b(\vec r_2) ,
$$

This requires that we can tell particles 1 and 2 apart.

Classical $\to$ always possible; Quantum $\to$ not necessarily! E.g. all electrons are identical.

In Q.M. the wave function can be constructed in two ways:

$$
\psi_\pm(\vec r_1,\vec r_2)=A\big(\psi_a(\vec r_1)\psi_b(\vec r_2)\pm\psi_b(\vec r_1)\psi_a(\vec r_2)\big) .
$$

Bosons take the "$+$" sign (e.g. photons, mesons); Fermions take the "$-$" sign (e.g. protons, electrons).

$$
\text{Spin } 0,1,2,\dots\ \to\ \text{bosons};\qquad \text{Spin } \tfrac12,\tfrac32,\tfrac52,\dots\ \to\ \text{fermions} .
$$

This can be proven in relativistic quantum mechanics; in nonrelativistic theory it is taken as an axiom.

Two identical fermions cannot occupy the same state:

$$
\psi_-(\vec r_1,\vec r_2)=A\big[\psi_a(\vec r_1)\psi_a(\vec r_2)-\psi_a(\vec r_2)\psi_a(\vec r_1)\big]=0 .
$$

**Pauli exclusion principle**.

**Exchange operator** $P$: $Pf(\vec r_1,\vec r_2)=f(\vec r_2,\vec r_1)$. We have $P^2=1$, with eigenvalues $\pm1$.

For identical particles, the Hamiltonian should treat them the same: $m_1=m_2$, $V(\vec r_1,\vec r_2)=V(\vec r_2,\vec r_1)$. Then $[P,H]=0$, they commute, so we can find a complete set of functions (common eigenstates); hence the eigenstates of $H$ (stationary states) are also eigenstates of $P$, with eigenvalues $\pm1$:

$$
\text{}+1\text{ symmetric},\qquad \text{}-1\text{ antisymmetric};\qquad \psi(\vec r_1,\vec r_2)=\pm\psi(\vec r_2,\vec r_1) .
$$

Such states are stationary states, because they are eigenstates of $P$ and of $H$ at the same time. Conversely, **the stationary states of a system of identical particles are either symmetric or antisymmetric**: the **symmetrization requirement**. Moreover, all the $P_{ij}$ are on an equal footing, so it is either Bose statistics or Fermi statistics!

**Example 13** e.g. 5.1 Identical particles in an infinite square well. For a single particle, the stationary states are

$$
\psi_n(x)=\sqrt{\frac2a}\sin\Big(\frac{n\pi}{a}x\Big),\qquad E_n=n^2K,\quad K\equiv\frac{\pi^2\hbar^2}{2ma^2} .
$$

For distinguishable particles (two of them), $\psi_{n_1n_2}(x_1,x_2)=\psi_{n_1}(x_1)\psi_{n_2}(x_2)$, $E_{n_1n_2}=(n_1^2+n_2^2)K$:

$$
\begin{aligned} &\text{ground state} && \psi_{11}=\frac2a\sin\frac{\pi x_1}{a}\sin\frac{\pi x_2}{a}, && E_{11}=2K,\\ &\text{first excited state} && \psi_{12}=\frac2a\sin\frac{\pi x_1}{a}\sin\frac{2\pi x_2}{a}, && E_{12}=5K,\\ & && \psi_{21}=\frac2a\sin\frac{2\pi x_1}{a}\sin\frac{\pi x_2}{a}, && E_{21}=5K, \end{aligned}
$$

Doubly degenerate…

If the two particles are identical bosons, the first excited state is nondegenerate:

$$
\frac{\sqrt2}{a}\Big(\sin\frac{\pi x_1}{a}\sin\frac{2\pi x_2}{a}+\sin\frac{\pi x_2}{a}\sin\frac{2\pi x_1}{a}\Big) .
$$

If they are identical fermions, $\psi_{11}$ does not exist, and the ground state is

$$
\frac{\sqrt2}{a}\Big(\sin\frac{\pi x_1}{a}\sin\frac{2\pi x_2}{a}-\sin\frac{\pi x_2}{a}\sin\frac{2\pi x_1}{a}\Big) .
$$

**Problem 5.4** Normalization of the wave functions of 2 identical particles.

(a) $\psi_\pm(\vec r_1,\vec r_2)=A\big(\psi_a(\vec r_1)\psi_b(\vec r_2)\pm\psi_b(\vec r_1)\psi_a(\vec r_2)\big)$,

$$
\begin{aligned} \int\psi^*\psi&=|A|^2\int\big(\psi_a^*(\vec r_1)\psi_b^*(\vec r_2)\pm\psi_b^*(\vec r_1)\psi_a^*(\vec r_2)\big)\big(\psi_a(\vec r_1)\psi_b(\vec r_2)\pm\psi_b(\vec r_1)\psi_a(\vec r_2)\big)\\ &\overset{\psi_a,\psi_b\ \text{orthogonal}}{=}2|A|^2 , \end{aligned} \qquad A=\frac1{\sqrt2} .
$$

(b) If $\psi_a=\psi_b$,

$$
\psi^*\psi=A^2\,2\psi_a^*(\vec r_1)\psi_a^*(\vec r_2)\cdot2\psi_a(\vec r_1)\psi_a(\vec r_2)\ \Rightarrow\ \int\psi^*\psi=4A^2,\qquad A=\frac12 .
$$

### 5.1.2　Exchange Forces

A two-particle system in one dimension, the particles being in $\psi_a$ and $\psi_b$ respectively, with $\psi_a$, $\psi_b$ orthonormal.

1.  distinguishable: $\psi(x_1,x_2)=\psi_a(x_1)\psi_b(x_2)$;

2.  identical bosons: $\psi_+(x_1,x_2)=\frac1{\sqrt2}\big[\psi_a(x_1)\psi_b(x_2)+\psi_b(x_1)\psi_a(x_2)\big]$;

3.  identical fermions: $\psi_-(x_1,x_2)=\frac1{\sqrt2}\big[\psi_a(x_1)\psi_b(x_2)-\psi_b(x_1)\psi_a(x_2)\big]$.

$$
\langle(x_1-x_2)^2\rangle=\langle x_1^2\rangle+\langle x_2^2\rangle-2\langle x_1x_2\rangle .
$$

(1)

$$
\begin{aligned} \langle x_1^2\rangle&=\langle x^2\rangle_a=\langle \psi_a|x^2|\psi_a\rangle,\qquad \langle x_2^2\rangle=\langle x^2\rangle_b,\\ \langle x_1x_2\rangle&=\langle \psi_a\psi_b|x_1x_2|\psi_a\psi_b\rangle=\langle x\rangle_a\langle x\rangle_b , \end{aligned}
$$

then $\langle(x_1-x_2)^2\rangle=\langle x^2\rangle_a+\langle x^2\rangle_b-2\langle x\rangle_a\langle x\rangle_b$.

(2)(3)

$$
\begin{aligned} \langle x_1^2\rangle&=\int\psi_\pm^*(x_1,x_2)\,x_1^2\,\psi_\pm(x_1,x_2)\,dx_1dx_2\\ &=\frac12\int\big[\psi_a^*(x_1)\psi_b^*(x_2)\pm\psi_b^*(x_1)\psi_a^*(x_2)\big]x_1^2\big[\psi_a(x_1)\psi_b(x_2)\pm\psi_b(x_1)\psi_a(x_2)\big]dx_1dx_2\\ &=\frac12\Big(\langle x^2\rangle_a\pm\langle \psi_b^{(2)}|\psi_a^{(2)}\rangle\langle \psi_a^{(1)}|x_1^2|\psi_b^{(1)}\rangle\\ &\qquad\ \pm\langle \psi_b^{(1)}|x_1^2|\psi_a^{(1)}\rangle\langle \psi_a^{(2)}|\psi_b^{(2)}\rangle+\langle x^2\rangle_b\Big)\\ &=\frac{\langle x^2\rangle_a+\langle x^2\rangle_b}{2} . \end{aligned}
$$

Likewise $\langle x_2^2\rangle=\dfrac{\langle x^2\rangle_a+\langle x^2\rangle_b}{2}$,

$$
\begin{aligned} \langle x_1x_2\rangle=\frac12\Big(&\langle \psi_a|x_1|\psi_a\rangle\langle \psi_b|x_2|\psi_b\rangle\pm\langle \psi_a|x_1|\psi_b\rangle\langle \psi_b|x_2|\psi_a\rangle\\ &\pm\langle \psi_b|x_1|\psi_a\rangle\langle \psi_a|x_2|\psi_b\rangle+\langle \psi_b|x_1|\psi_b\rangle\langle \psi_a|x_2|\psi_a\rangle\Big) \end{aligned}
$$

$$
\begin{aligned} \Rightarrow\ \langle x_1x_2\rangle&=\langle x\rangle_a\langle x\rangle_b\pm\langle x\rangle_{ab}\langle x\rangle_{ba}\\ &=\langle x\rangle_a\langle x\rangle_b\pm|\langle x\rangle_{ab}|^2,\qquad \langle x\rangle_{ab}\equiv\int x\,\psi_a^*\psi_b . \end{aligned}
$$

Therefore

$$
\langle(x_1-x_2)^2\rangle_\pm=\langle x^2\rangle_a+\langle x^2\rangle_b-2\langle x\rangle_a\langle x\rangle_b\mp2|\langle x\rangle_{ab}|^2 ,
$$

An extra interference term $\mp2|\langle x\rangle_{ab}|^2$ appears.

> **[Exchange "Force"]**
> 
> $$\langle(\Delta x)^2\rangle_\pm=\langle(\Delta x)^2\rangle_d\mp2|\langle x\rangle_{ab}|^2\qquad(d:\ \text{distinguishable})$$
>
> Bosons take the "$-$" sign, Fermions take the "$+$" sign. Compared with distinguishable particles, Bosons have a smaller $\langle(\Delta x)^2\rangle$ and Fermions a larger $\langle(\Delta x)^2\rangle$.
>

If $\psi_a$ and $\psi_b$ do not overlap, $\langle x\rangle_{ab}\to0$:

![Figure 6](/posts/quantum-mechanics-note-2/fig_6.png)

*Labels: 相独立 = mutually independent, 要考虑 = must be taken into account.*

It's okay to pretend that electrons with nonoverlapping wave functions are distinguishable (otherwise we would have to study every electron in the universe!).

When overlapping: exchange force

![Figure 7](/posts/quantum-mechanics-note-2/fig_7.png)

This can be used to explain the H$_2$ molecule. If $e^-$ were bosons, the two $e^-$ would come close together ($\oplus\ (e^-e^-)\ \oplus$) $\to$ the electrons would further attract the protons $\to$ covalent bond.

Q: But electrons are Fermions, so would that make H$_2$ fall apart?
A: We have to take spin into account.

The complete wave function of $e^-$ should be

$$
\underbrace{\psi(\vec r)}_{\text{Spatial part}}\ \underbrace{\chi(\vec s)}_{\text{Spin part}} ,
$$

It is the whole works!

The whole system must be **antisymmetric under exchange**.

For the combined spin states of two electrons,

$$
\underbrace{|0\,0\rangle}_{\text{spin singlet}}=\frac1{\sqrt2}(\uparrow\downarrow-\downarrow\uparrow)\quad\text{is antisymmetric}; \qquad \text{spin triplet}\left\{ \begin{aligned} |1\,1\rangle&=\uparrow\uparrow\\ |1\,0\rangle&=\tfrac1{\sqrt2}(\uparrow\downarrow+\downarrow\uparrow)\\ |1\,{-1}\rangle&=\downarrow\downarrow \end{aligned} \right.\quad\text{are all symmetric} .
$$

So the spin singlet is the bonding state, and the triplet is the antibonding state. A covalent bond requires the two electrons to occupy the spin singlet with total spin zero.

**Problem 5.6** (a) Distinguishable: $\psi_n(x)=\sqrt{\dfrac2a}\sin\Big(\dfrac{n\pi x}{a}\Big)$,

$$
\begin{aligned} \langle \psi_n|x^2|\psi_n\rangle&=\int_0^a\frac2a\sin^2\frac{n\pi x}{a}\cdot x^2dx=\langle x^2\rangle_n\\ &=\frac{a^2(4n^3\pi^3-6n\pi)}{12n^3\pi^3}=\frac{a^2}{3}-a^2\frac{1}{2n^2\pi^2}, \end{aligned}
$$

$$
\begin{aligned} \langle(x_1-x_2)^2\rangle&=\langle x^2\rangle_n+\langle x^2\rangle_l-2\langle x\rangle_n\langle x\rangle_l\\ &=\frac23a^2-\frac{a^2}{2\pi^2}\Big(\frac1{n^2}+\frac1{l^2}\Big)-2\,\frac a2\cdot\frac a2\\ &=\Big[\frac16-\frac1{2\pi^2}\Big(\frac1{n^2}+\frac1{l^2}\Big)\Big]a^2 . \end{aligned}
$$

(b) Identical Bosons/Fermions:

$$
\langle(x_1-x_2)^2\rangle_\pm=\Big[\frac16-\frac1{2\pi^2}\Big(\frac1{n^2}+\frac1{l^2}\Big)\Big]a^2\mp2|\langle x\rangle_{nl}|^2 ,
$$

$$
\begin{aligned} \langle x\rangle_{nl}&=\langle \psi_n|x|\psi_l\rangle=\int_0^a\frac2a\sin\frac{n\pi x}{a}\sin\frac{l\pi x}{a}\cdot x\,dx\\ &=\frac{1}{(l^2-n^2)^2\pi^2}\,2a\big(-2ln+l\cos(l\pi)(2n\cos n\pi)\big)\\ &=\frac{4nla}{(l^2-n^2)^2\pi^2}(\cos l\pi\cos n\pi-1)\\ &=\frac{4nla}{(l^2-n^2)^2\pi^2}\big[(-1)^{l+n}-1\big] =\left\{ \begin{aligned} &\frac{-8nla}{(l^2-n^2)^2\pi^2}, && l,n\ \text{opposite parity}\\ &0, && \text{same parity} \end{aligned} \right. \end{aligned}
$$

$$
\Rightarrow\ \langle(x_1-x_2)^2\rangle_\pm=\Big[\frac16-\frac1{2\pi^2}\Big(\frac1{n^2}+\frac1{l^2}\Big)\pm\frac{64n^2l^2}{(l^2-n^2)^4\pi^4}\big((-1)^{l+n}-1\big)\Big]a^2 .
$$

**Problem 5.7** 3-particle system, $\psi_a$, $\psi_b$, $\psi_c$, mutually orthogonal.

\(a\) Distinguishable: $\psi=\psi_a(x_1)\psi_b(x_2)\psi_c(x_3)$.

\(b\) Bosons:

$$
\begin{aligned} \psi=\frac1{\sqrt6}\big[&\psi_a(x_1)\psi_b(x_2)\psi_c(x_3)+\psi_a(x_1)\psi_b(x_3)\psi_c(x_2)+\psi_a(x_2)\psi_b(x_1)\psi_c(x_3)\\ &+\psi_a(x_2)\psi_b(x_3)\psi_c(x_1)+\psi_a(x_3)\psi_b(x_1)\psi_c(x_2)+\psi_a(x_3)\psi_b(x_2)\psi_c(x_1)\big] . \end{aligned}
$$

(c) Fermions:

$$
\psi=\frac1{\sqrt{3!}} \begin{vmatrix} \psi_a(x_1)&\psi_a(x_2)&\psi_a(x_3)\\ \psi_b(x_1)&\psi_b(x_2)&\psi_b(x_3)\\ \psi_c(x_1)&\psi_c(x_2)&\psi_c(x_3) \end{vmatrix} .
$$

**Further generalization:**

\(1\) N-Fermions-System: no two particles are in the same state; suppose the occupied states are $k_1,k_2,\dots,k_N$, then

$$
\begin{aligned} \psi&=\frac1{\sqrt{N!}}\det\big(\varphi_{k_i}(q_j)\big)=\mathcal A\,\varphi_{k_1}(q_1)\varphi_{k_2}(q_2)\varphi_{k_3}(q_3)\cdots\varphi_{k_N}(q_N),\\ \mathcal A&=\frac1{\sqrt{N!}}\sum_P\delta_PP . \end{aligned}
$$

$P$ denotes a permutation; there are $N!$ of them, half of which are odd permutations (an odd number of pairwise swaps) and half even permutations.

$$
\delta_P=\left\{\begin{aligned}&1, && \text{even }P\\ &-1, && \text{odd }P\end{aligned}\right. \qquad\text{using the sign change of a determinant under row/column swaps}
$$

\(2\) N-Bosons-System: Bosons are not restricted by the Pauli principle; $n_i$ particles may be in state $k_i$, $\sum_{i=1}^Nn_i=N$, where $n_i$ can be 0 or greater than 1. The symmetric many-particle wave function can be written as

$$
\sum_PP\big[\varphi_{k_1}(q_1)\cdots\varphi_{k_1}(q_{n_1})\,\varphi_{k_2}(q_{n_1+1})\cdots\varphi_{k_2}(q_{n_1+n_2})\cdots\big] ,
$$

$P$ only exchanges particles in different states (otherwise the terms would not be orthogonal); there are $N!/(n_1!\cdots n_N!)$ such $P$:

$$
\psi^S_{n_1\cdots n_N}(q_1,\dots,q_N)=\sqrt{\frac{\prod_in_i!}{N!}}\sum_PP\big[\varphi(q)\cdots\big] .
$$

### 5.2　Atoms

Hamiltonian:

$$
H=\sum_{j=1}^Z\Big\{\underbrace{-\frac{\hbar^2}{2m}\nabla_j^2}_{\text{electron kinetic energy}}\underbrace{-\Big(\frac1{4\pi\varepsilon_0}\Big)\frac{Ze^2}{r_j}}_{\text{interaction with the nucleus}}\Big\}+\underbrace{\frac12\Big(\frac1{4\pi\varepsilon_0}\Big)\sum_{j\neq k}^Z\frac{e^2}{|\vec r_j-\vec r_k|}}_{\text{electron-electron interaction}} .
$$

TISE: $H\psi=E\psi$. But not every solution is acceptable, because the $e^-$ are identical fermions (antisymmetric under exchange); the solution must include spin, $\psi(\vec r)\chi(\vec s)$.

But only simple cases such as $Z=1$ can be solved exactly.

**Problem 5.8** If we have found a solution $\psi(\vec r_1,\dots,\vec r_Z)$, we can construct

$$
\psi=\frac1{\sqrt{Z!}}\big(P_{11}\pm P_{12}+\cdots\big) ,
$$

$+$ for odd permutations, $-$ for even permutations.

#### 2.1　Helium

$Z=2$,

$$
H=\underbrace{\Big\{-\frac{\hbar^2}{2m}\nabla_1^2-\frac{2e^2}{4\pi\varepsilon_0r_1}\Big\}+\Big\{-\frac{\hbar^2}{2m}\nabla_2^2-\frac{2e^2}{4\pi\varepsilon_0r_2}\Big\}}_{\text{two H-atom Hamiltonians}}+\underbrace{\frac1{4\pi\varepsilon_0}\frac{e^2}{|\vec r_1-\vec r_2|}}_{\text{electron-electron repulsion}} .
$$

If we neglect it, then

$$
\psi(\vec r_1,\vec r_2)=\psi_{nlm}(\vec r_1)\,\psi_{n'l'm'}(\vec r_2) ,
$$

half the Bohr radius, four times the Bohr energy:

$$
E=4(E_n+E_{n'}),\qquad E_n\equiv-\frac{13.6\,\text{eV}}{n^2} ,
$$

$$
\psi_0(\vec r_1,\vec r_2)=\psi_{100}(\vec r_1)\psi_{100}(\vec r_2)=\frac{8}{\pi a^3}e^{-2(r_1+r_2)/a},\qquad E_0=2\cdot4\cdot(-13.6\,\text{eV})=-109\,\text{eV} .
$$

Requirement: antisymmetric! Opposite spins. The actual value is $E_0^{\text{real}}=-78.975\,\text{eV}$.

Excited states: $\psi_{nlm}\psi_{100}$. If both electrons are in excited states, one electron drops back to the ground state and the released energy lets the other electron escape.

We can construct

$$
\begin{array}{ccc} \text{symmetric} & & \text{antisymmetric}\\ \downarrow & & \downarrow\\ \text{triplet spin configuration} & & \text{singlet spin configuration}\ \ \leftarrow\ \text{discussed for the two-electron system}\\[4pt] |1\,1\rangle=\uparrow\uparrow & & |0\,0\rangle=\frac1{\sqrt2}(\uparrow\downarrow-\downarrow\uparrow)\\ |1\,0\rangle=\frac1{\sqrt2}(\uparrow\downarrow+\downarrow\uparrow) & & \text{antisymmetric spin superposition}\\ |1\,{-1}\rangle=\downarrow\downarrow & & \\[4pt] \text{orthohelium} & & \text{parahelium}\\ \text{ground/excited states} & & \text{ground state} \end{array}
$$

A symmetrical spatial state draws the electrons closer together, so the electron interaction energy of parahelium is larger.

**Problem 11** When both electrons are in the ground state, using the estimated wave function

$$
\psi_0=\psi_{100}(\vec r_1)\psi_{100}(\vec r_2)=\frac{8}{\pi a^3}e^{-2(r_1+r_2)/a} ,
$$

$$
\begin{aligned} \Big\langle\frac1{|\vec r_1-\vec r_2|}\Big\rangle &=\int d^3\vec r_1\int d^3\vec r_2\,\frac{1}{\sqrt{r_1^2+r_2^2-2r_1r_2\cos\theta_2}}\Big(\frac{8}{\pi a^3}\Big)^2e^{-4r_1/a}e^{-4r_2/a}\\ &=\int d^3\vec r_1\int_0^\infty\!\!\int_0^\pi\!\!\int_0^{2\pi}\frac{r_2^2\sin\theta_2\,dr_2\,d\theta_2\,d\varphi_2}{\sqrt{r_1^2+r_2^2-2r_1r_2\cos\theta_2}}\Big(\frac{8}{\pi a^3}\Big)^2e^{-4r_1/a}e^{-4r_2/a}\\ &=2\pi\int d^3\vec r_1\int_0^\infty\frac{r_2}{r_1}\sqrt{r_1^2+r_2^2-2r_1r_2\cos\theta_2}\,\Big|_{\theta_2=0}^{\theta_2=\pi}\cdot\frac{64}{\pi^2a^6}e^{-4r_2/a}e^{-4r_1/a}\,dr_2\\ &=2\pi\int d^3\vec r_1\int_0^\infty\frac{r_2}{r_1}\frac{64}{\pi^2a^6}e^{-4r_2/a}e^{-4r_1/a}\big[(r_1+r_2)-|r_1-r_2|\big]dr_2\\ &=2\pi\int d^3\vec r_1\,\frac1{r_1}\frac{64}{\pi^2a^6}e^{-4r_1/a}\Big(\int_0^{r_1}r_2e^{-4r_2/a}\cdot2r_2\,dr_2+\int_{r_1}^\infty r_2e^{-4r_2/a}\cdot2r_1\,dr_2\Big)\\ &=2\pi\int d^3\vec r_1\,\frac1{r_1}\frac{64}{\pi^2a^6}e^{-4r_1/a}\,\frac1{16}a^2e^{-4r_1/a}\big(-2r_1+a(e^{4r_1/a}-1)\big)\\ &=4\pi^2\cdot2\cdot\frac{4}{\pi^2a^4}\int_0^\infty e^{-8r_1/a}\frac1{r_1}\big(-2r_1+a(e^{4r_1/a}-1)\big)\,r_1^2\,dr_1\\ &=2\cdot\frac{16}{a^4}\cdot\frac{5}{128}a^3=\frac{5}{4a} . \end{aligned}
$$

#### 2.2　The Periodic Table

First neglect the electron interactions; each electron occupies an atomic orbital (labeled by the hydrogen quantum numbers $(n,l,m)$: orbitals).

If the $e^-$ were all distinguishable, or bosons, the $e^-$ would all quickly occupy $(1,0,0)$: Dull Chemistry.

For the level $n$ there are $n^2$ wave functions:

$n=1$; $(1,0,0)$; 1.

$n=2$; $(2,1,1)$, $(2,1,0)$, $(2,1,-1)$; $(2,0,0)$; 4.

$n=3$; $(3,2,2)$, $(3,2,1)$, $(3,2,0)$, $(3,2,-1)$, $(3,2,-2)$;

$(3,1,1)$, $(3,1,0)$, $(3,1,-1)$; $(3,0,0)$; 9.

Now include spin: level $n$ can hold $2n^2$ electrons.

He: the $n=1$ shell is filled. Li: 2 in $n=1$, 1 in $n=2$.

Because of the electron interactions, the states with $n=2$ have different energies $\to$ electron repulsion favors the lowest $l$ (smallest orbital angular momentum). Angular momentum throws the $e^-$ further out:

![Figure 8](/posts/quantum-mechanics-note-2/fig_8.png)

the further out it goes, the more effectively the inner $e^-$ **screen** the nucleus: the $e^-$ form a shell that screens the nuclear electric field.

So the 3rd electron of Li first occupies $(2,0,0)$, and so on up to Ne ($Z=10$), where $n=2$ is filled.

Na, Mg: the $e^-$ first occupy $(3,0,0)$; Al, Si, P, S, Cl, Ar: the $e^-$ then occupy $(3,1,\pm1/0)$.

In principle, after Ar there should be 10 elements whose $e^-$ successively occupy $(3,2,x)$, but the screening effect is stronger, so K ($Z=19$) and Ca ($Z=20$) first occupy $n=4$, $l=0$. After that the $e^-$ fill $n=3$, $l=2$; then $n=4$, $l=1$ ($l=0$ having been filled by K and Ca); then $n=5$, $l=0$, another anomalous filling; $\downarrow$ $n=4$, $l=2$; $n=4$, $l=3$; $\downarrow\ \cdots$

archaic nomenclature for atomic states:

$l=0$; s; sharp.

$l=1$; p; principal.

$l=2$; d; diffuse.

$l=3$; f; fundamental.

$l=4,5,6,7,8,9,\dots$; g, h, i, k, l, m, …; $\downarrow$ alphabetic (skip 'j').

**Example 14** The meaning of $(1s)^2(2s)^2(2p)^2$: $2e^-$ in $(1,0,0)$, $2e^-$ in $(2,0,0)$, $2e^-$ in $(2,1,x)$, $x\in\{1,0,-1\}$: the Ground State of Carbon.

In this example two particles have $l=1$, so the total orbital angular momentum is $L=0$ or $1$ or $2$. Meanwhile the 2 $e^-$ in 1s are locked together in the $|0\,0\rangle$ singlet state, $S^{(1s)}_{\text{tot}}=0$: it must be antisymmetric (their orbital wave functions are already identical). The same holds for the 2 $e^-$ in 2s. But the 2 $e^-$ in 2p can be in the singlet or the triplet state, $S^{(2p)}_{\text{tot}}=1$ or $0$. Altogether, the total spin is $=1$ or $0$, and the total A.M. is $J=3$ or $2$ or $1$ or $0$.

**Hund's Rules**: within the same electron subshell, the $e^-$ spread over different orbitals as much as possible, with parallel spins, so that the energy of the whole atom is lowest.

The result is written as ${}^{2S+1}L_J$. For example, the ground-state C atom is written as

$$
{}^{3}P_{0}:\qquad S=1,\quad L=1,\quad J=0 .
$$

**Problem 5.13**

(a) **Hund's First Rule**: Highest total spin ($S$) $\to$ Lowest Energy.

For He: $E_{S=1}< E_{S=0}$, $E_{\text{parahelium}}>E_{\text{orthohelium}}$.

(b) **Hund's Second Rule**: For a given spin, the state with the highest total orbital angular momentum ($L$), *consistent with overall antisymmetrization* $\to$ Lowest energy.

For C:

$$
\begin{array}{cccc} & l=0 & l=0 & l=1\\ & (1s)^2 & (2s)^2 & (2p)^2\\ & \downarrow & \downarrow & \downarrow\\ & S=0 & S=0 & S=0,1 \end{array}
$$

Hund's 1st Rule $\to S=1$ $\to$ Spin Symmetric; $L=2$ $\to$ Orbital A.M. Symmetric $\to\ \times$, so $L=2$ is not allowed.

(c) **Hund's 3rd Rule**: if a subshell $(n,l)$ is no more than half-filled, lowest energy $\to J=|L-S|$; if more than half-filled, lowest energy $\to J=L+S$.

B ($Z=5$): $(1s)^2(2s)^2(2p)^1$, $S=0,\,0,\,\tfrac12$; $l=0,\,0,\,1$. No more than half-filled $\to$ lowest Energy, $J=|L-S|=\tfrac12$, configuration ${}^2P_{1/2}$.

(d) Hund's Rule $+$ (s Spin $+$ a Orbital, or s Orbital $+$ a Spin) (s: symmetric, a: antisymmetric).

C ($Z=6$): $(1s)^2(2s)^2(2p)^2$,

$$
S\to\left\{\begin{aligned}&1 && \text{sym}\\ &0 && \text{anti}\end{aligned}\right.\qquad\qquad L\to\left\{\begin{aligned}&2\\&1\\&0\end{aligned}\right.
$$

### 3.　Solids

The electrons are also affected by the surrounding nuclei. 2 extreme primitive models: (1) the $e^-$ gas theory of Sommerfeld; (2) Bloch theory.

#### 3.1　The Free $e^-$ Gas

A rectangular solid $\to$ approximated as an infinite square well:

$$
V(x,y,z)=\left\{\begin{aligned}&0, && 0< x< l_x,\ 0< y< l_y,\ 0< z< l_z\\ &\infty, && \text{otherwise}\end{aligned}\right.
$$

Separating variables, $\psi=XYZ$, in the region where $V=0$

$$
\Rightarrow\ -\frac{\hbar^2}{2m}\partial_{xx}X=E_xX\quad(Y,Z\ \text{likewise}),\qquad k_{x,y,z}\equiv\frac{\sqrt{2mE_{x,y,z}}}{\hbar} ,
$$

$$
\Rightarrow\ X(x)=A_x\cos k_xx+B_x\sin k_xx,\ \dots
$$

Boundary conditions: zero at the boundary, $k_xl_x=n_x\pi$, …, $n_x,n_y,n_z=1,2,\dots$

$$
\Rightarrow\ \psi_{n_xn_yn_z}=\sqrt{\frac{8}{l_xl_yl_z}}\sin\Big(\frac{n_x\pi x}{l_x}\Big)\sin\Big(\frac{n_y\pi y}{l_y}\Big)\sin\Big(\frac{n_z\pi z}{l_z}\Big) ,
$$

$$
E_{n_xn_yn_z}=\frac{\hbar^2\pi^2}{2m}\Big(\frac{n_x^2}{l_x^2}+\cdots\Big)=\frac{\hbar^2k^2}{2m},\qquad k^2\equiv k_x^2+k_y^2+k_z^2,\quad \vec k\equiv(k_x,k_y,k_z) .
$$

![Figure 9](/posts/quantum-mechanics-note-2/fig_9.png)

*Labels: 整数点 = integer points, 对应一个态 = corresponds to one state, 每个态占 = each state occupies, 空间体积 = volume of space.*

$N$ atoms $\gg1$, $q$ electrons each. The electrons, being Fermions, fill $\frac18$ of a sphere (radius $k_F$), with each pair of electrons occupying $\frac{\pi^3}{V}$:

$$
\Rightarrow\ \frac18\Big(\frac43\pi k_F^3\Big)=\frac{Nq}{2}\Big(\frac{\pi^3}{V}\Big) ,
$$

Both sides are volumes in $k$-space; $Nq$: total number of free electrons; $\pi^3/V$: unit volume in $k$-space; $1/2$: two spins $\uparrow\downarrow$.

$$
\Rightarrow\ k_F=(3\rho\pi^2)^{1/3},\qquad \rho=\frac{Nq}{V}\ \text{number density};\qquad E_F=\frac{\hbar^2}{2m}(3\rho\pi^2)^{2/3}=\frac{\hbar^2k_F^2}{2m}\ \text{energy at the boundary} .
$$

**Fermi Surface** (the boundary surface), **Fermi Energy** (the energy at the boundary).

A shell of thickness $dk$:

$$
dV=\frac18(4\pi k^2)\,dk=\frac12\pi k^2dk ,
$$

The number of electron states in $dV$ is

$$
\frac{2\big(\frac12\pi k^2dk\big)}{\pi^3/V}=\frac{V}{\pi^2}k^2dk ,
$$

$$
dE=\underbrace{\frac{\hbar^2k^2}{2m}}_{\text{single-state energy}}\ \underbrace{\frac{V}{\pi^2}k^2dk}_{\text{number of states}} ,
$$

Integrating gives the total Energy:

$$
E_{\text{tot}}=\frac{\hbar^2V}{2\pi^2m}\int_0^{k_F}k^4dk=\frac{\hbar^2k_F^5V}{10\pi^2m}=\frac{\hbar^2(3\pi^2Nq)^{5/3}}{10\pi^2m}V^{-2/3}\qquad\text{(energy inside the spherical shell)}
$$

Analogous to the thermodynamic internal energy $\to$ an internal energy $\sim$ volume relation, with $V=l_xl_yl_z=$ the volume of the solid.

$$
dE_{\text{tot}}=-\frac23\frac{\hbar^2(3\pi^2Nq)^{5/3}}{10\pi^2m}V^{-5/3}\,dV=-\frac23E_{\text{tot}}\frac{dV}{V} ,
$$

$dW=P\,dV$ is the work done on the surroundings, $dE_{\text{tot}}+dW=0$

$$
\Rightarrow\ P=\frac23\frac{E_{\text{tot}}}{V}=\frac23\frac{\hbar^2k_F^5}{10\pi^2m}=\frac{(3\pi^2)^{2/3}\hbar^2}{5m}\rho^{5/3} .
$$

**Problem 5.15** $\dfrac{E_{\text{tot}}}{Nq}=\dfrac35E_F$.

**Problem 5.16** Fermi Temperature: $k_BT=E_F$.

**Problem 5.17** $B=-V\dfrac{dP}{dV}=\dfrac53P$.

#### 3.2　Band Structure

Improving the free $e^-$ gas model $\Downarrow$ introduce a force on the $e^-$, a potential that varies periodically in space $\Rightarrow$ 1-D Dirac Comb. Periodic potential $V(x+a)=V(x)$.

**Bloch's theorem**: the solutions of the TISE satisfy

$$
-\frac{\hbar^2}{2m}\frac{d^2\psi}{dx^2}+V(x)\psi=E\psi\ \Rightarrow\ \psi(x+a)=e^{iKa}\psi(x) .
$$

![Figure 10](/posts/quantum-mechanics-note-2/fig_10.png)

*Proof.* $D$: displacement operator, $Df(x)=f(x+a)$, $[D,H]=0$,

$$
\psi(x+a)=\lambda\psi(x),\qquad \lambda=e^{iKa} .
$$

Boundary condition $\psi(x+Na)=\psi(x)$

$$
\Rightarrow\ e^{iNKa}\psi(x)=\psi(x)\ \Rightarrow\ K=\frac{2\pi n}{Na}\quad(n=0,\pm1,\pm2,\dots)
$$

$\square$

$$
V(x)=\alpha\sum_{j=0}^{N-1}\delta(x-ja)\qquad\text{Comb Potential}
$$

For $0< x< a$, $k\equiv\sqrt{2mE}/\hbar$, the general solution is $\psi(x)=A\sin(kx)+B\cos(kx)$; for $-a< x<0$

$$
\psi(x)=e^{-iKa}\big[A\sin k(x+a)+B\cos k(x+a)\big] .
$$

At $x=0$, $\psi$ is continuous $\Rightarrow B=e^{-iKa}[A\sin ka+B\cos ka]$; at $x=0$, $\psi'$ has a jump

$$
\Rightarrow\ kA-e^{-iKa}k\big[A\cos(ka)-B\sin(ka)\big]=\frac{2m\alpha}{\hbar^2}B .
$$

$$
A\sin(ka)=\big[e^{iKa}-\cos(ka)\big]B ,
$$

$$
\cos(Ka)=\cos(ka)+\frac{m\alpha}{\hbar^2k}\sin(ka) ,\qquad\text{let } z\equiv ka,\ \beta\equiv\frac{m\alpha a}{\hbar^2} ,
$$

> **[Band Condition for the Dirac Comb]**
> 
> $$\cos(Ka)=\cos(z)+\beta\frac{\sin(z)}{z}\equiv f(z),\qquad z\sim ka\sim\frac{\sqrt{2mE}}{\hbar}a,\qquad K=\frac{2\pi n}{aN} .$$
>
> When $f(z)$ goes beyond $+1$ or $-1$, $\cos(Ka)$ has no solution; this is called a **gap**. The part with solutions is called a **band**. A band can hold $N$ solutions.
>

![Figure 11](/posts/quantum-mechanics-note-2/fig_11.png)

If a band is completely filled with electrons, a relatively large energy is needed for the next electron to cross the gap $\Rightarrow$ insulator; if it is not filled $\Rightarrow$ a relatively small energy suffices $\Rightarrow$ conductor.

Doping an insulator with some atoms of a different $q$ (number of valence electrons) $\Rightarrow$ lets the "extra" $e^-$ go into a higher energy gap (the potential $V(x)=\alpha\sum\delta(x-ja)$ has a different $\alpha$), $\Rightarrow$ creates holes in the previous one $\Downarrow$ allows a weak current to flow: semiconductor.

free $e^-$ model $\Rightarrow$ perfect conductor.

**Problem 5.20** delta function well: $V(x)=\sum_j-\alpha\,\delta(x-ja)$.

![Figure 12](/posts/quantum-mechanics-note-2/fig_12.png)

Now, for $0< x< a$,

$$
-\frac{\hbar^2}{2m}\frac{d^2}{dx^2}\psi=E\psi,\qquad k\equiv\frac{\sqrt{-2mE}}{\hbar},\qquad \psi''=k^2\psi ,
$$

$\psi(x)=Ae^{kx}+Be^{-kx}$. $\psi$ is continuous at $x=0$:

$$
\psi(0^+)=A+B=\psi(0^-)=e^{-iKa}\psi(a^-)=e^{-iKa}\big(Ae^{ka}+Be^{-ka}\big) ;
$$

$\psi'$ jumps at $x=0$:

$$
\psi'(0^+)-\psi'(0^-)=-\frac{2m\alpha}{\hbar^2}\psi(0)
$$

$$
\Rightarrow\ k(A-B)-e^{-iKa}k\big(Ae^{ka}-Be^{-ka}\big)=-\frac{2m\alpha}{\hbar^2}(A+B) .
$$

From the continuity condition

$$
\Rightarrow\ A\big(1-e^{(k-iK)a}\big)+B\big(1-e^{(-k-iK)a}\big)=0
$$

$$
\Rightarrow\ A=\frac{1-e^{-ka}e^{-iKa}}{e^{ka}e^{-iKa}-1}B=\frac{e^{iKa}-e^{-ka}}{e^{ka}-e^{iKa}}B .
$$

Substituting into the jump condition:

$$
\Big[e^{-iKa}\Big(e^{ka}\frac{e^{iKa}-e^{-ka}}{e^{ka}-e^{iKa}}-e^{-ka}\Big)-\Big(\frac{e^{iKa}-e^{-ka}}{e^{ka}-e^{iKa}}-1\Big)\Big]kB=\frac{2m\alpha}{\hbar^2}\Big(\frac{e^{iKa}-e^{-ka}}{e^{ka}-e^{iKa}}+1\Big)B
$$

$$
\begin{aligned} \Rightarrow\ 1&=\frac{2m\alpha}{k\hbar^2}\, \frac{\dfrac{e^{iKa}-e^{-ka}}{e^{ka}-e^{iKa}}+1}{\dfrac{e^{ka}-e^{-iKa}}{e^{ka}-e^{iKa}}-e^{-iKa}e^{-ka}-\dfrac{2e^{iKa}-e^{-ka}-e^{ka}}{e^{ka}-e^{iKa}}}\\ &=\frac{2m\alpha}{k\hbar^2}\,\frac{e^{ka}-e^{-ka}}{e^{ka}-e^{-iKa}-(e^{-iKa}-e^{-ka})-2e^{iKa}+e^{-ka}+e^{ka}}\\ &=\frac{m\alpha}{k\hbar^2}\,\frac{\sinh(ka)}{\cosh(ka)-\cos(Ka)} \end{aligned}
$$

$$
\Rightarrow\ \cosh(ka)-\cos(Ka)=\frac{m\alpha}{k\hbar^2}\sinh(ka) ;\qquad ka\equiv z,\quad \beta\equiv\frac{m\alpha a}{\hbar^2} ,
$$

> **[Band Condition for the Delta Function Well]**
> 
> $$\cos(Ka)=\cosh(z)-\beta\frac{\sinh(z)}{z} .$$
>

## M.Q.M.　5.4　Variational Method

**Variational method**: without knowing the ground state $|0\rangle$, determine the (approximate) ground-state energy $E_0$. Take a trial ket $|\tilde 0\rangle$,

$$
\bar H\equiv\frac{\langle \tilde 0|H|\tilde 0\rangle}{\langle \tilde 0|\tilde 0\rangle} .
$$

> **[Variational principle]**
>
> Thm. $\bar H\geq E_0$, with "$=$" $\Leftrightarrow$ $|\tilde 0\rangle=|0\rangle$.

*Proof.* $|\tilde 0\rangle=\sum_k|k\rangle\langle k|\tilde 0\rangle$, $H|k\rangle=E_k|k\rangle$

$$
\begin{aligned} &\Rightarrow\ H|\tilde 0\rangle=\sum_kE_k|k\rangle\langle k|\tilde 0\rangle\\ &\Rightarrow\ \langle \tilde 0|H|\tilde 0\rangle=\sum_kE_k\langle \tilde 0|k\rangle\langle k|\tilde 0\rangle\geq\sum_kE_0\langle \tilde 0|k\rangle\langle k|\tilde 0\rangle\\ &\Rightarrow\ \bar H\geq E_0,\qquad \text{“}=\text{”}\Leftrightarrow|\tilde 0\rangle=|0\rangle . \end{aligned}
$$

$\square$

Another way to state it, the variational form: if $|\tilde 0\rangle=|0\rangle$, then $\bar H$ is at its minimum, so under the variation $|\tilde 0\rangle\to|\tilde 0\rangle+\delta|\tilde 0\rangle$ we have $\delta\bar H=0$.

Let $|\tilde 0\rangle=|\tilde 0(\lambda_1,\lambda_2,\dots)\rangle$, $\lambda_i$: parameters. Set $\dfrac{\partial\bar H}{\partial\lambda_i}=0$ and substitute the resulting $\lambda_i$ back into $\bar H$ to approximate the ground-state energy $E_0$.

**Example 15** H-atom.　 If we guess $\langle x|0\rangle\propto e^{-r/a}$ and treat $a$ as a parameter, let $|\tilde 0(a)\rangle=e^{-r/a}$,

$$
\frac{\partial\bar H}{\partial a}=0\ \Rightarrow\ \bar H_{\min}=-\frac{e^2}{2a_0}\qquad(a_0:\ \text{Bohr radius}) .
$$

**Example 16** 1D infinite square well.　 $V(x)=\left\{\begin{aligned}&0, && |x|< a\\ &\infty, && |x|>a\end{aligned}\right.$. From the boundary conditions we guess $\psi(x)=A(a^2-x^2)$; then $\bar H=\dfrac{10}{\pi^2}E_0\simeq1.0132E_0$, very close. We can also take $\langle x|\tilde 0\rangle=|a|^\lambda-|x|^\lambda$ with $\lambda$ as a parameter:

$$
\bar H=\frac{(\lambda+1)(2\lambda+1)}{(2\lambda-1)}\frac{\hbar^2}{4ma^2}\ \Rightarrow\ \lambda_0=\frac{1+\sqrt6}{2},\qquad \bar H_{\min}=\Big(\frac{5+2\sqrt6}{\pi^2}\Big)E_0\simeq1.00298E_0 .
$$

To know how close we actually are to $|0\rangle$, we have the inequality

$$
\bar H_{\min}=\sum_{k=0}^\infty|\langle k|\tilde 0\rangle|^2E_k\geq|\langle 0|\tilde 0\rangle|^2E_0+E_1\big(1-|\langle 0|\tilde 0\rangle|^2\big) .
$$

$\langle 0|\tilde 0\rangle$ expresses the size of the component of $|\tilde 0\rangle$ (the trial ket) along $|0\rangle$ (i.e. how far it is from the true $|0\rangle$). Write $\langle 0|\tilde 0\rangle=\cos\theta$; the smaller $\theta$, the closer to $|0\rangle$.

### Time-Dependent Potentials and the Interaction Picture

Assumption so far: $V(\vec r,t)=V(\vec r)$, so the TDSE $H\Psi=i\hbar\dfrac{\partial\Psi}{\partial t}$ separates and becomes the TISE $H\psi=E\psi$, $\Psi=\psi e^{-iEt/\hbar}$.

The factor $e^{-iEt/\hbar}$ has modulus squared 1, so $|\Psi|^2=|\psi|^2$ is independent of $t$ $\Rightarrow$ $|\Psi|^2$, $E$, … are all independent of $t$.

Now we care about quantum jumps, so we introduce a time-dependent potential. There are almost no exact solutions, but we can use perturbation theory when the time-dependent portion is a small perturbation.

Split $H$ into $H=H_0+V(t)$, with $H_0$ time independent $\Rightarrow$ for $H_0|n\rangle=E_n|n\rangle$ we can solve for its eigenvalues and eigenkets (known).

In general, $V(t)\neq0$ makes the particle transition between the various states $|i\rangle$.

Let the initial state be $|\alpha\rangle=\sum_nc_n(0)|n\rangle$. We wish to find $c_n(t)$ for $t>0$, $H=H^0+V(t)$, s.t.

$$
{}|\alpha,t_0=0;t\rangle=\sum_nc_n(t)\,e^{-iE_nt/\hbar}|n\rangle .
$$

We separated the time dependence of the coefficient of $|n\rangle$, and $e^{-iE_nt/\hbar}$ is always present. In this way, $c_n(t)$ solely depends on $V(t)$, and $c_n(t)\equiv c_n(0)$ if $V(t)=0$.

#### The Interaction Picture

The system's state ket coincides with $|\alpha\rangle$ at $t=t_0$; later, we denote the state ket in the Schrödinger picture by $|\alpha,t_0;t\rangle_S$ ($S$ indicates that we deal with the state ket of the Schrödinger picture).

$$
{}|\alpha,t_0;t\rangle_I=e^{iH_0t/\hbar}|\alpha,t_0;t\rangle_S ,
$$

$|\ \rangle_I$ $\Rightarrow$ interaction picture. At $t=0$, $|\ \rangle_I$ obviously coincides with $|\ \rangle_S$.

For operators (representing observables) we define observables in the interaction picture as

$$
A_I\equiv e^{iH_0t/\hbar}A_S\,e^{-iH_0t/\hbar} .
$$

In particular

$$
V_I=e^{iH_0t/\hbar}\,V\,e^{-iH_0t/\hbar} .
$$

## Chapter 9　The WKB Approximation

A particle of energy $E$ passing through a potential $V(x)$:

$$
\begin{aligned} E>V:&\quad \psi(x)=Ae^{\pm ikx},\quad k\equiv\sqrt{2m(E-V)}/\hbar;\\ E< V:&\quad \psi(x)=Ae^{\pm\kappa x},\quad \kappa\equiv\sqrt{2m(V-E)}/\hbar;\\ \text{turning point}:&\quad E\approx V . \end{aligned}
$$

### 9.1　The "Classical" Region

TISE

$$
-\frac{\hbar^2}{2m}\frac{d^2\psi}{dx^2}+V(x)\psi=E\psi\ \Rightarrow\ \frac{d^2\psi}{dx^2}=-\frac{p^2}{\hbar^2}\psi,\qquad p(x)\equiv\sqrt{2m(E-V(x))} .
$$

Let the solution be $\psi(x)=A(x)e^{i\phi(x)}$, $A,\phi\in\mathbb R$; then

$$
\frac{d\psi}{dx}=(A'+iA\phi')e^{i\phi},\qquad \frac{d^2\psi}{dx^2}=\big[A''+2iA'\phi'+iA\phi''-A(\phi')^2\big]e^{i\phi} .
$$

Substituting into the equation gives

$$
A''+2iA'\phi'+iA\phi''-A(\phi')^2=-\frac{p^2}{\hbar^2}A ,
$$

Since $A,\phi\in\mathbb R$, the real and imaginary parts each give an equation:

$$
\left\{ \begin{aligned} &A''-A(\phi')^2+\frac{p^2}{\hbar^2}A=0\\ &2A'\phi'+A\phi''=0 \end{aligned} \right. \qquad\text{or}\qquad \left\{ \begin{aligned} &A''=A\Big[(\phi')^2-\frac{p^2}{\hbar^2}\Big]\\ &(A^2\phi')'=0 \end{aligned} \right.
$$

$$
\Rightarrow\ A^2\phi'=C^2\quad\text{or}\quad A=\frac{C}{\sqrt{\phi'}} .
$$

Solve the first equation approximately. Approximation: $A$ varies slowly $\Rightarrow$ $A''$ negligible,

$$
\begin{aligned} &\phi'^2=\frac{p^2}{\hbar^2}\ \to\ \frac{d\phi}{dx}=\pm\frac p\hbar\\ \Rightarrow\ &\phi(x)=\pm\frac1\hbar\int p(x)\,dx\\ \Rightarrow\ &\psi(x)\cong\frac{C}{\sqrt{p(x)}}e^{\pm\frac i\hbar\int p(x)dx}\\ \Rightarrow\ &|\psi(x)|^2\propto\frac{|C|^2}{p(x)}\qquad\text{consistent with the classical result} . \end{aligned}
$$

**Example 17** Example 1. Potential well with two vertical walls　

![Figure 13](/posts/quantum-mechanics-note-2/fig_13.png)

Then

$$
\psi(x)\cong\frac1{\sqrt{p(x)}}\big[C_+e^{i\phi(x)}+C_-e^{-i\phi(x)}\big]\quad\text{or}\quad \psi(x)\cong\frac1{\sqrt{p(x)}}\big[C_1\sin\phi+C_2\cos\phi\big],
$$

$$
\phi(x)=\frac1\hbar\int_0^xp(x')\,dx' .
$$

Since $\psi(0)=0$, we get $\psi(x)=C\dfrac1{\sqrt{p(x)}}\sin(\phi(x))$; and since $\psi(a)=0$, we get $\phi(a)=n\pi$.

> **[WKB quantization condition (vertical walls on both sides)]**
> 
> $$\int_0^ap(x)\,dx=n\pi\hbar .$$
>

Applying $\int_0^ap(x)dx=n\pi\hbar$, $p(x)\equiv\sqrt{2m(E-V)}$ to the 1D infinite potential well

$$
\Rightarrow\ a\sqrt{2mE}=n\pi\hbar\ \Rightarrow\ E_n=\frac{n^2\pi^2\hbar^2}{2ma^2} .
$$

**Problem 9.1** WKB:

![Figure 14](/posts/quantum-mechanics-note-2/fig_14.png)

$$
\begin{aligned} \int_0^ap(x)\,dx=n\pi\hbar&=\frac a2\sqrt{2mE}+\frac a2\sqrt{2m(E-V_0)}\\ \frac{2n\pi\hbar}{\sqrt{2m}\,a}&=\sqrt E+\sqrt{E-V_0}\\ \Rightarrow\ 2E-V_0+2\sqrt E\sqrt{E-V_0}&=\frac{2n^2\pi^2\hbar^2}{ma^2}\\ 4E(E-V_0)&=\Big(V_0+\frac{2n^2\pi^2\hbar^2}{ma^2}\Big)^2+4E^2-4E\Big(V_0+\frac{2n^2\pi^2\hbar^2}{ma^2}\Big)\\ \Rightarrow\ E\cdot\frac{8n^2\pi^2\hbar^2}{ma^2}&=\Big(V_0+\frac{2n^2\pi^2\hbar^2}{ma^2}\Big)^2\\ \Rightarrow\ E_n&=\frac{\Big(V_0+\frac{2n^2\pi^2\hbar^2}{ma^2}\Big)^2}{\frac{8n^2\pi^2\hbar^2}{ma^2}}=E_n^0+\frac{V_0}{2}+\frac{V_0^2}{16E_n^0} . \end{aligned}
$$

First-order perturbation theory $\to E_n\cong E_n^0+\frac{V_0}{2}$; for large $n$, $E_n\sim E_n^0+\frac{V_0}{2}$.

**Problem 9.2** Another derivation of the WKB method, expanding in powers of $\hbar$. Let $\psi(x)=e^{if(x)/\hbar}$, $f\in\mathbb C$, and substitute into the Schrödinger Eq.:

$$
i\hbar f''-(f')^2+p^2=0 .
$$

Write $f$ as a power series in $\hbar$

$$
f(x)=f_0(x)+\hbar f_1(x)+\hbar^2f_2(x)+\cdots ,
$$

then $f'=f_0'+\hbar f_1'+\hbar^2f_2'+\cdots$, $f''=f_0''+\hbar f_1''+\hbar^2f_2''+\cdots$. Substituting into the equation

$$
i\hbar(f_0''+\hbar f_1''+\hbar^2f_2'')-(f_0'+\hbar f_1'+\hbar^2f_2')^2+p^2=0 .
$$

Comparing coefficients gives

$$
(f_0')^2=p^2,\qquad if_0''=2f_0'f_1',\qquad if_1''=2f_0'f_2'+(f_1')^2,\qquad\text{etc.}
$$

$$
f_0'=\pm p=\pm\sqrt{2m(E-V(x))}\ \Rightarrow\ f_0=\pm\int p(x)\,dx ,
$$

$$
f_1'=\frac{if_0''}{2f_0'}=i\,\frac{\sqrt{2m}\,\frac{-V'}{2\sqrt{E-V(x)}}}{2\sqrt{2m}\sqrt{E-V}}=-i\frac{V'}{4(E-V)}=\frac i4\frac{d}{dx}\ln(E-V) .
$$

$$
\begin{aligned} \Rightarrow\ &f_1'=i\frac{d\ln p}{2}\ \Rightarrow\ f_1=\frac i2\ln p+\text{const}\\ \Rightarrow\ &\psi=\exp\Big(\frac{if}{\hbar}\Big)\cong\exp\Big(\frac{i(f_0+f_1\hbar)}{\hbar}\Big) =\exp\Big(-\frac12\ln p+\text{const}\Big)\exp\Big(\pm\frac{i\int p}{\hbar}\Big)\\ &\phantom{\psi}=\frac{C}{\sqrt p}\exp\Big(\pm\frac i\hbar\int p\Big)\qquad\text{consistent} . \end{aligned}
$$

### 2　Tunneling

Earlier we assumed $E>V$ $\Rightarrow$ $p(x)\in\mathbb R$. Now we can write down the result in the $E< V$ region (the non-classical region):

$$
\psi(x)=\frac{C}{\sqrt{|p(x)|}}e^{\pm\frac1\hbar\int|p(x)|dx} .
$$

As in the figure on the right:

![Figure 15](/posts/quantum-mechanics-note-2/fig_15.png)

$$
\begin{aligned} &\text{left}\ (x<0):\quad \psi=Ae^{ikx}+Be^{-ikx},\qquad k\equiv\sqrt{2mE}/\hbar;\\ &\text{right}\ (x>a):\quad \psi=Fe^{ikx} . \end{aligned}
$$

Transmission probability $T=\dfrac{|F|^2}{|A|^2}$. In the tunneling region

$$
\psi(x)\cong\frac{C}{\sqrt{|p(x)|}}e^{\frac1\hbar\int_0^x|p|dx'}+\frac{D}{\sqrt{|p(x)|}}e^{-\frac1\hbar\int_0^x|p|dx'} .
$$

The first term grows exponentially; if the barrier is very high or wide, the tunneling probability is small and $C\to0$. Then the total decrease:

$$
\frac{|F|}{|A|}\sim e^{-\frac1\hbar\int_0^a|p(x')|dx'} ,
$$

> **[WKB tunneling probability]**
> 
> $$T=\Big(\frac{|F|}{|A|}\Big)^2\cong e^{-2\gamma},\qquad \gamma\equiv\frac1\hbar\int_0^a|p(x)|\,dx .$$
>

**Example 18** Example 9.2 Gamow's theory of $\alpha$ decay.　 The $\alpha$ decay of uranium nuclei. The $\alpha$ particle: 2 protons and 2 neutrons ($2e$). Once it is far enough away to escape the nuclear force, it is repelled by the remaining charge ($Ze$, the remaining charge of the nucleus). But before that it must pass through a known potential barrier; the nucleus is treated as a finite square well (representing the attractive nuclear force).

![Figure 16](/posts/quantum-mechanics-note-2/fig_16.png)

*Labels: 库仑势 = Coulomb potential, 有限深势阱 = finite square well.*

Let $E$ be the energy of the emitted $\alpha$ particle; then the outer turning point is

$$
\frac1{4\pi\varepsilon_0}\frac{(Ze)(2e)}{r_2}=E .
$$

In this problem

$$
\begin{aligned} \gamma&=\frac1\hbar\int_{r_1}^{r_2}\sqrt{2m\Big(\frac1{4\pi\varepsilon_0}\frac{2Ze^2}{r}-E\Big)}\,dr =\frac{\sqrt{2mE}}{\hbar}\int_{r_1}^{r_2}\sqrt{\frac{r_2}{r}-1}\,dr , \end{aligned}
$$

Let $r=r_2\sin^2u$:

$$
\begin{aligned} \int_{r_1}^{r_2}\sqrt{\frac{r_2}{r}-1}\,dr&=\int_{\sin^{-1}\sqrt{r_1/r_2}}^{\pi/2}\cot u\cdot2r_2\sin u\cos u\,du =2r_2\int_{\sin^{-1}\sqrt{r_1/r_2}}^{\pi/2}\cos^2u\,du\\ &=r_2\arctan\sqrt{\frac{r_2}{r_1}-1}-r_1\sqrt{\frac{r_2}{r_1}-1}\\ &\overset{\text{or}}{=}r_2\Big(\frac\pi2-\arcsin\sqrt{\frac{r_1}{r_2}}\Big)-\sqrt{r_1(r_2-r_1)} . \end{aligned}
$$

Or, if $r_1\ll r_2$, it simplifies to

$$
\gamma\cong\frac{\sqrt{2mE}}{\hbar}\Big[\frac\pi2r_2-2\sqrt{r_1r_2}\Big]=K_1\frac{Z}{\sqrt E}-K_2\sqrt{Zr_1} ,
$$

$$
K_1\equiv\Big(\frac{e^2}{4\pi\varepsilon_0}\Big)\frac{\pi\sqrt{2m}}{\hbar}=1.980\ \text{MeV}^{1/2},\qquad K_2\equiv\Big(\frac{e^2}{4\pi\varepsilon_0}\Big)^{1/2}\frac{4\sqrt m}{\hbar}=1.485\ \text{fm}^{-1/2} .
$$

Treat the situation inside the finite well with the WKB approximation: the particle oscillates between the walls, and the time between collisions with the "wall" is $T=\dfrac{2r_1}{v}$. At each collision it escapes with probability $e^{-2\gamma}$, so

$$
\tau=\frac{2r_1}{v}e^{2\gamma}\qquad\text{(lifetime)} .
$$

We do not know $v$, but it hardly matters: from one radioactive nucleus to another, the exponential factor varies over a fantastic range (25 orders of magnitude), so by comparison the result is insensitive to $v$.

Applied to a finite potential step:

$$
\begin{aligned} T&=e^{-2\gamma},\qquad \gamma=\frac1\hbar\int_0^{2a}\sqrt{2m(V_0-E)}\,dx=\frac{2a}{\hbar}\sqrt{2m(V_0-E)},\\ T&\approx e^{-4a\sqrt{2m(V_0-E)}/\hbar} . \end{aligned}
$$

Exact solution

$$
T=\frac{1}{1+\frac{V_0^2}{4E(V_0-E)}\sinh^2\gamma} .
$$

For $\gamma\gg1$,

$$
T_{\text{WKB}}=e^{-2\gamma},\qquad T_{\text{exact}}\approx\frac{1}{1+\frac{V_0^2}{16E(V_0-E)}e^{2\gamma}}\approx\Big\{\frac{16E(V_0-E)}{V_0^2}\Big\}e^{-2\gamma} ,
$$

The dominant $E$ dependence sits in $e^{-2\gamma}$.

**Problem 9.4** Lifetimes of U$^{238}$ & Po$^{212}$. Nuclear density is roughly constant $\Rightarrow$ $r_1^3$ is proportional to $A$; roughly $r_1\cong(1.07\,\text{fm})A^{1/3}$. Energy of the emitted $\alpha$ particle

$$
E=\underbrace{m_pc^2}_{\text{parent}}-\underbrace{m_dc^2}_{\text{daughter}}-m_\alpha c^2 .
$$

Using the approximation $E=\frac12m_\alpha v^2$, we get $\tau=\Big(\dfrac{2r_1}{v}\Big)e^{2\gamma}$, which gives

$$
\tau(\text{U}^{238})=2.4\times10^{14}\ \text{yrs},\qquad \tau(\text{Po}^{212})=3.2\times10^{-4}\ \text{s} ;
$$

Experiment: $\tau(\text{U}^{238})=6\times10^9$ yrs, $\tau(\text{Po}^{212})=0.5\ \mu$s.

### 3　The Connection Formulas

We have handled the case where the boundary is a vertical wall, and the approximation is also decent when the boundary is not abrupt. But near a turning point the WKB approximation breaks down. First, the bound state problem:

![Figure 17](/posts/quantum-mechanics-note-2/fig_17.png)

Near a turning point, $p(x)\to0$ and $\dfrac1{\sqrt p}\to\infty$. We "patch" near $x=0$ with a first-order linear potential

$$
V(x)\cong E+V'(0)x .
$$

TISE for the linear potential

$$
-\frac{\hbar^2}{2m}\psi''+\big[E+V'(0)x\big]\psi=E\psi ,
$$

or

$$
\frac{d^2\psi_p}{dx^2}=\alpha^3x\psi_p,\qquad \alpha\equiv\Big[\frac{2m}{\hbar^2}V'(0)\Big]^{1/3} .
$$

With $z\equiv\alpha x$, $\dfrac{d^2\psi_p}{dz^2}=z\psi_p$: the **Airy equation**, whose solutions are the **Airy functions**:

$$
\text{Ai}(z)=\frac1\pi\int_0^\infty\cos\Big(\frac{s^3}{3}+sz\Big)ds,\qquad \text{Bi}(z)=\frac1\pi\int_0^\infty\Big[e^{-\frac{s^3}{3}+sz}+\sin\Big(\frac{s^3}{3}+sz\Big)\Big]ds .
$$

Asymptotic forms:

$$
z\to+\infty:\ \left\{ \begin{aligned} \text{Ai}(z)&\sim\frac{1}{2\sqrt\pi z^{1/4}}e^{-\frac23z^{3/2}}\\ \text{Bi}(z)&\sim\frac{1}{\sqrt\pi z^{1/4}}e^{\frac23z^{3/2}} \end{aligned}\right. \qquad z\to-\infty:\ \left\{ \begin{aligned} \text{Ai}(z)&\sim\frac{1}{\sqrt\pi(-z)^{1/4}}\sin\Big[\frac23(-z)^{3/2}+\frac\pi4\Big]\\ \text{Bi}(z)&\sim\frac{1}{\sqrt\pi(-z)^{1/4}}\cos\Big[\frac23(-z)^{3/2}+\frac\pi4\Big] \end{aligned}\right.
$$

Patching region: $\psi_p(x)=a\,\text{Ai}(\alpha x)+b\,\text{Bi}(\alpha x)$, where $\psi_p$ is the wave function near the turning point $x=0$. The intermediate region must be: (i) narrow enough that the linear $V(x)$ approximation holds; (ii) wide enough that the WKB factor $1/\sqrt{|p|}$ has not blown up.

![Figure 18](/posts/quantum-mechanics-note-2/fig_18.png)

Overlap region:

$$
p(x)\cong\sqrt{2m\big(E-E-V'(0)x\big)}=\hbar\alpha^{3/2}\sqrt{-x} .
$$

(1) Find the WKB approximation in Overlap Region 2. In Overlap Region 2

$$
\int_0^x|p(x')|dx'\cong\hbar\alpha^{3/2}\int_0^x\sqrt{x'}\,dx'=\frac23\hbar(\alpha x)^{3/2} ,
$$

so the WKB function is

$$
\psi(x)\cong\frac{D}{\sqrt\hbar\,\alpha^{3/4}x^{1/4}}e^{-\frac23(\alpha x)^{3/2}}\qquad\text{which has terms resembling the large-}z\text{ Airy-function asymptotic series} .
$$

(2) At the same time, use the $z\to+\infty$ asymptotic forms to get the patching-region $\psi_p$ in Overlap Region 2:

$$
\psi_p\cong a\,\text{Ai}(\alpha x)+b\,\text{Bi}(\alpha x)=\frac{a}{2\sqrt\pi(\alpha x)^{1/4}}e^{-\frac23(\alpha x)^{3/2}}+\frac{b}{\sqrt\pi(\alpha x)^{1/4}}e^{\frac23(\alpha x)^{3/2}} .
$$

Comparing the two approximate functions, we get

$$
a=\sqrt{\frac{4\pi}{\alpha\hbar}}\,D,\qquad b=0 .
$$

Similarly, connect the $x<0$ part:

$$
\int_x^0p(x')\,dx'\cong\frac23\hbar(-\alpha x)^{3/2} ,
$$

from which the WKB approximate solution is

$$
\psi(x)\cong\frac{1}{\sqrt\hbar\,\alpha^{3/4}(-x)^{1/4}}\Big[Be^{i\frac23(-\alpha x)^{3/2}}+Ce^{-i\frac23(-\alpha x)^{3/2}}\Big] .
$$

Likewise, write the Airy function in Overlap Region 1, $x<0$ ($z\to-\infty$):

$$
\begin{aligned} \psi_p(x)&\cong\frac{a}{\sqrt\pi(-\alpha x)^{1/4}}\sin\Big[\frac23(-\alpha x)^{3/2}+\frac\pi4\Big]\\ &=\frac{a}{\sqrt\pi(-\alpha x)^{1/4}}\frac1{2i}\Big[e^{i\frac\pi4}e^{i\frac23(-\alpha x)^{3/2}}-e^{-i\frac\pi4}e^{-i\frac23(-\alpha x)^{3/2}}\Big] , \end{aligned}
$$

Comparing, we get $B=-ie^{i\pi/4}D$, $C=ie^{-i\pi/4}D$.

The above are the so-called **connection formulas**: joining the WKB solutions at either side of the turning point. Let $x_2$ be the turning point; we can now write everything in one form:

> **[Connection formulas (right-hand turning point $x_2$)]**
> 
> $$\psi(x)\cong\left\{ \begin{aligned} &\frac{2D}{\sqrt{p(x)}}\sin\Big[\frac1\hbar\int_x^{x_2}p(x')\,dx'+\frac\pi4\Big], && x< x_2\\ &\frac{D}{\sqrt{|p(x)|}}\exp\Big[-\frac1\hbar\int_{x_2}^x|p(x')|\,dx'\Big], && x>x_2 \end{aligned} \right.$$
>

**Example 19** Example 9.3 Potential well with one vertical wall.　 From the $\psi(x)$ above:

![Figure 19](/posts/quantum-mechanics-note-2/fig_19.png)

From $\psi(0)=0$ we get

$$
\psi(0)\propto\sin\Big[\frac1\hbar\int_0^{x_2}p(x')\,dx'+\frac\pi4\Big]=0 ,
$$

hence

$$
\int_0^{x_2}p(x)\,dx=\Big(n-\frac14\Big)\pi\hbar .
$$

**Example 20** Half-harmonic oscillator

$$
V(x)=\left\{\begin{aligned}&\tfrac12m\omega^2x^2, && x>0\\ &\infty, && \text{elsewhere}\end{aligned}\right.
$$

Then $p(x)=m\omega\sqrt{x_2^2-x^2}$, $x_2\equiv\dfrac1\omega\sqrt{\dfrac{2E}{m}}$,

$$
\int_0^{x_2}p(x)\,dx=m\omega\int_0^{x_2}\sqrt{x_2^2-x^2}\,dx=\frac\pi4m\omega x_2^2=\frac{\pi E}{2\omega}\ \Rightarrow\ E_n=\Big(2n-\frac12\Big)\hbar\omega ,
$$

i.e. only the odd-parity states of the 1D harmonic oscillator.

**Example 21** Example 9.4 No vertical walls.　 Then there are in general two turning points:

![Figure 20](/posts/quantum-mechanics-note-2/fig_20.png)

Near $x_2$ we have the connection formula above; similarly we can write the wave function near $x_1$:

$$
\psi(x)\cong\left\{ \begin{aligned} &\frac{D'}{\sqrt{|p(x)|}}\exp\Big[-\frac1\hbar\int_x^{x_1}|p(x')|\,dx'\Big], && x< x_1\\ &\frac{2D'}{\sqrt{p(x)}}\sin\Big[\frac1\hbar\int_{x_1}^xp(x')\,dx'+\frac\pi4\Big], && x>x_1 \end{aligned} \right.
$$

Consider the wave function inside the "well":

$$
\begin{aligned} \psi(x)&\cong\frac{2D}{\sqrt{p(x)}}\sin\theta_2(x), && \theta_2(x)\equiv\frac1\hbar\int_x^{x_2}p(x')\,dx'+\frac\pi4,\\ \psi(x)&\cong\frac{2D'}{\sqrt{p(x)}}\sin\theta_1(x), && \theta_1(x)=\frac1\hbar\int_{x_1}^xp(x')\,dx'+\frac\pi4 . \end{aligned}
$$

For the two to be compatible we need $\theta_2=-\theta_1+n\pi$, i.e.

$$
\int_{x_1}^{x_2}p(x)\,dx=\Big(n-\frac12\Big)\pi\hbar .
$$

This quantization condition approximately gives the energy levels in a "bowl-shaped" well.

> **[Summary: WKB quantization conditions]**
> 

![Figure 21](/posts/quantum-mechanics-note-2/fig_21.png)

---

## Part.3 Scattering Theory

Reading books for fun right before my electrodynamics exam, I have to admit I really haven't been studying properly. I'm in such a bad state, gotta pull myself together soon😣

## Zeng, *Quantum Mechanics I*, Chap. 13　Scattering Theory

### 13.1　General Description of Scattering States

Bound-state theory $\to$ discrete energies $\to$ focus on the discrete energy eigenvalues, eigenstates and transitions between states; experiment $\to$ observing spectral lines.

Scattering-state theory $\to$ continuous energies $\to$ focus on angular distributions & how particle properties change during scattering; experiment $\to$ usually observes the asymptotic behavior of the wave function as $r\to\infty$.

#### 13.1.1 Classical Description

$$
\text{scattering cross section}\quad \sigma=\frac1{j_i}\Big(\frac{dn}{d\Omega}\Big),\qquad \text{total cross section}\quad \sigma_t=\int\sigma\,d\Omega .
$$

![Figure 22](/posts/quantum-mechanics-note-2/fig_22.png)

Working out the relation between $b$ and $\theta$ for the trajectory, we have

$$
\sigma=\Big|\frac{b\,db}{\sin\theta\,d\theta}\Big| .
$$

Using $b=r\sin\theta$, we have

$$
\sigma(\theta)=r\Big|\frac{d(r\sin\theta)}{d\theta}\Big|=r^2\Big|\cos\theta+\sin\theta\frac{d\ln r}{d\theta}\Big| ,
$$

where the trajectory's $r\sim\theta$ relation is used.

**Example 22** Coulomb field.　 $V=\dfrac\kappa r$, $\sigma(\theta)=\dfrac{\kappa^2}{16E^2}\dfrac{1}{\sin^4\frac\theta2}$, $\sigma_t=\infty$: a long-range force.

**Example 23** Short-range potential.　 $\sigma_t=\pi a^2$, where $a$ is the range of the force.

**Example 24** Absorption coefficient　

![Figure 23](/posts/quantum-mechanics-note-2/fig_23.png)

With $n_0$ scattering centers per unit volume, over a distance $dx$,

$$
dj=-j\sigma_tn_0\,dx ,\qquad \text{hence}\quad j(x)=j(0)\exp(-\sigma_tn_0x)=j(0)\exp(-\lambda x) ,
$$

$\lambda=n_0\sigma_t$ is the **absorption coefficient**.

#### 13.1.2 Quantum Description

$\psi$ consists of an incident wave and a scattered wave, and we focus on its asymptotic form as $r\to\infty$:

$$
\psi\xrightarrow{r\to\infty}\underbrace{\exp(ikz)}_{\text{incident wave}}+f(\theta)\underbrace{\frac{\exp(ikr)}{r}}_{\text{outgoing spherical wave}} ,
$$

$f(\theta)$: the **scattering amplitude** (dimension L). Current density: $\vec j=\dfrac{i\hbar}{2m}(\psi\nabla\psi^*-\psi^*\nabla\psi)$.

Incident current density $j_i=\hbar k/\mu$; scattered current density

$$
j_s=\frac{i\hbar}{2\mu}\Big\{f(\theta)\frac{\exp(ikr)}{r}\frac{\partial}{\partial r}\Big(f^*(\theta)\frac{\exp(-ikr)}{r}\Big)+\text{c.c.}\Big\}=\frac{\hbar k}{\mu}|f(\theta)|^2/r^2\qquad\text{(c.c.: complex conjugate)}.
$$

Then, for direction $\theta$ and solid-angle element $d\Omega$, the number of particles emitted per unit time is

$$
dn=j_sr^2d\Omega=\frac{\hbar k}{\mu}|f(\theta)|^2d\Omega ,
$$

> **[Differential cross section and scattering amplitude]**
> 
> $$\sigma(\theta)=\frac1{j_i}\frac{dn}{d\Omega}=|f(\theta)|^2 .$$
>

This is the relation between the differential cross section $\sigma(\theta)$ and the scattering amplitude $f(\theta)$. The derivation uses the QM current density. $f(\theta)$ is obtained by solving the Schrödinger equation and letting $r\to\infty$:

$$
\Big[-\frac{\hbar^2}{2\mu}\nabla^2+\underbrace{V(r)}_{\text{scattering potential}}\Big]\psi=E\psi .
$$

One can show: far away ($r\to\infty$), interference effects are negligible except near $\theta\sim0^\circ$.

*Proof.*

$$
\vec j=\frac{\hbar}{2i\mu}(\psi^*\nabla\psi-\psi\nabla\psi^*),\qquad \nabla=\vec e_r\frac{\partial}{\partial r}+\vec e_\theta\frac1r\frac{\partial}{\partial\theta}+\vec e_\varphi\frac{1}{r\sin\theta}\frac{\partial}{\partial\varphi} ,
$$

Substitute $\psi\sim\exp(ikz)+\dfrac{f(\theta)}{r}\exp(ikr)$. $\psi$ does not depend on $\varphi$, so $j_\varphi=0$. And

$$
\begin{aligned} j_r&=\frac{\hbar}{2i\mu}\Big\{\Big[\exp(-ikz)+f(\theta)^*\frac1r\exp(-ikr)\Big]\times\frac{\partial}{\partial r}\Big[\exp(ikz)+f(\theta)\frac1r\exp(ikr)\Big]-\text{c.c.}\Big\},\\ j_\theta&=\frac{\hbar}{2i\mu}\Big\{\Big[\exp(-ikz)+f(\theta)^*\frac1r\exp(-ikr)\Big]\times\frac1r\frac{\partial}{\partial\theta}\Big[\exp(ikz)+f(\theta)\frac1r\exp(ikr)\Big]-\text{c.c.}\Big\}, \end{aligned}
$$

$z=r\cos\theta$. Careful calculation gives:

$$
\begin{aligned} j_r&=\frac{\hbar k}{\mu}\Big(\cos\theta+\frac1{r^2}|f|^2\Big)+\frac{\hbar}{2\mu}\Big\{f(\theta)\big[kr(1+\cos\theta)+i\big]\frac1{r^2}\exp[ik(r-z)]+\text{c.c.}\Big\},\\ j_\theta&=-\frac{\hbar k}{\mu}\sin\theta+\frac{\hbar}{2i\mu}\Big\{(f'-ikr\sin\theta)\frac1{r^2}\exp[ik(r-z)]-\text{c.c.}\Big\}+\frac{\hbar}{2i\mu}(f'f^*-ff^{*\prime})/r^3 . \end{aligned}
$$

$r\to\infty$: the $\dfrac1{r^3}$ terms can be dropped; in $[kr(1+\cos\theta)+i]$ the $i$ can be dropped; in $(f'-ikr\sin\theta)$, when $\theta$ is not too small, $f'$ can be dropped. Hence

$$
\begin{aligned} j_r&=\frac{\hbar k}{\mu}\Big(\cos\theta+\frac{|f|^2}{r^2}+\frac{1+\cos\theta}{2r}\big\{f\exp[ik(r-z)]+f^*\exp[-ik(r-z)]\big\}\Big),\\ j_\theta&=\frac{\hbar k}{\mu}\Big(-\sin\theta-\frac{\sin\theta}{2r}\big\{f\exp[ik(r-z)]+f^*\exp[-ik(r-z)]\big\}\Big). \end{aligned}
$$

Here $\cos\theta$ and $-\sin\theta$ are independent of $r$ and represent the incident current density along $\hat r$ and $\hat\theta$; $|f|^2/r^2$ is the scattered particle current density, just the modulus squared $\big|\frac fr\exp(ikr)\big|^2$; the rest are interference terms.

The interference terms contain the rapidly varying angular factor $\exp[ik(r-z)]=\exp[ikr(1-\cos\theta)]$. When $r$ is large, a tiny change in $\theta$ changes $kr(1-\cos\theta)$ a lot (except near $\theta\approx0^\circ$), so these terms cancel out within the solid angle $\Delta\Omega$ of any real measurement. Therefore, except near $\theta\approx0^\circ$, the interference between incident and scattered waves is negligible. $\square$

### 13.2　The Born Approximation

#### 13.2.1 Green's Function and the Lippmann–Schwinger Equation

Scattering field $V(\vec r)$ $\to$ Schrödinger equation

$$
\Big[-\frac{\hbar^2}{2\mu}\nabla^2+V(r)\Big]\psi=E\psi\ \to\ (\nabla^2+k^2)\psi=\frac{2\mu}{\hbar^2}V(\vec r)\psi(\vec r),\qquad E=\frac{\hbar^2k^2}{2\mu} .
$$

$\psi(\vec r)$ satisfies the boundary condition

$$
\psi(\vec r)\xrightarrow{r\to\infty}\exp(i\vec k\cdot\vec r)+f(\theta,\varphi)\frac{\exp(ikr)}{r},\qquad \vec k\ \text{is the incident wave} .
$$

Let

$$
(\nabla^2+k^2)G(\vec r,\vec r')=\delta(\vec r-\vec r') ,
$$

$$
\begin{aligned} &\int_\Omega\big[\psi(\vec r)(\nabla^2+k^2)G(\vec r,\vec r')-G(\vec r,\vec r')(\nabla^2+k^2)\psi(\vec r)\big]d^3\vec r\\ ={}&\psi(\vec r')-\int\frac{2\mu}{\hbar^2}V(\vec r)G(\vec r,\vec r')\psi(\vec r)\,d^3\vec r\\ ={}&\oint_\Sigma\big(\psi(\vec r)\nabla G(\vec r,\vec r')-G(\vec r,\vec r')\nabla\psi(\vec r)\big)\cdot d\vec\Sigma=0 , \end{aligned}
$$

hence

$$
\psi(\vec r)=\frac{2\mu}{\hbar^2}\int d^3r'\,G(\vec r,\vec r')V(\vec r')\psi(\vec r') .
$$

The solution is not unique: adding to $\psi$ a homogeneous solution of $(\nabla^2+k^2)\psi^{(0)}=0$ also works. This ambiguity is fixed by the incident-wave and outgoing-wave boundary conditions. For a finite range: $\psi_i(\vec r)\xrightarrow{r\to\infty}\exp(i\vec k\cdot\vec r)$ (incident-wave boundary condition) is exactly a homogeneous solution. Let

$$
\psi(\vec r)=\psi_i(\vec r)+\psi_{sc}(\vec r)=\exp(i\vec k\cdot\vec r)+\frac{2\mu}{\hbar^2}\int d^3r'\,G(\vec r,\vec r')V(\vec r')\psi(\vec r') ,
$$

Outgoing-wave boundary condition

$$
\psi_{sc}(\vec r)=\frac{2\mu}{\hbar^2}\int d^3r'\,G(\vec r,\vec r')V(\vec r')\psi(\vec r')\xrightarrow{r\to\infty}f(\theta,\varphi)\frac{\exp(ikr)}{r} .
$$

**Solving for the Green's function**: by spatial translation invariance, $G(\vec r,\vec r')=G(\vec r-\vec r')$. Fourier transform

$$
G(\vec r-\vec r')=\int d^3q\,\exp[i\vec q\cdot(\vec r-\vec r')]\,\tilde G(\vec q) ,
$$

From

$$
\delta(\vec r-\vec r')=\frac1{(2\pi)^3}\int d^3q\,\exp[i\vec q\cdot(\vec r-\vec r')],\qquad \nabla^2\exp[i\vec q\cdot(\vec r-\vec r')]=-q^2\exp[i\vec q\cdot(\vec r-\vec r')] ,
$$

substitute into $(\nabla^2+k^2)G(\vec r,\vec r')=\delta(\vec r-\vec r')$:

$$
\int d^3q\,(-q^2+k^2)\exp[i\vec q\cdot(\vec r-\vec r')]\tilde G(\vec q)=\frac1{(2\pi)^3}\int d^3q\,\exp[i\vec q\cdot(\vec r-\vec r')] ,
$$

$$
(-q^2+k^2)\tilde G(\vec q)=\frac1{(2\pi)^3}\ \Rightarrow\ \tilde G(\vec q)=-\frac1{(2\pi)^3}\frac1{q^2-k^2} .
$$

Therefore

$$
G(\vec r-\vec r')=-\frac1{(2\pi)^3}\int d^3q\,\frac1{q^2-k^2}\exp[i\vec q\cdot(\vec r-\vec r')] ,
$$

$$
\begin{aligned} G(\vec R)&=-\frac1{(2\pi)^3}\int d^3q\,\frac{\exp[i\vec q\cdot\vec R]}{q^2-k^2}\\ &\overset{\text{spherical coords}}{=}-\frac1{(2\pi)^3}\int_0^\infty q^2dq\int_0^\pi\sin\theta\,d\theta\int_0^{2\pi}d\varphi\,\frac{\exp(iqR\cos\theta)}{q^2-k^2}\\ &=\frac1{(2\pi)^2}\int_0^\infty\frac{q^2}{q^2-k^2}dq\int_0^\pi\exp(iqR\cos\theta)\,d(\cos\theta)\\ &=-\frac1{(2\pi)^2iR}\int_0^\infty\frac{q}{q^2-k^2}dq\,\big[\exp(iqR)-\exp(-iqR)\big]\\ &=-\frac1{(2\pi)^2iR}\int_{-\infty}^{+\infty}\frac{q\exp(iqR)}{q^2-k^2}dq , \end{aligned}
$$

Evaluating the integral with the residue theorem:

$$
G(\vec R)=-\frac1{4\pi R}\exp(ikR),\qquad\text{i.e.}\quad G(\vec r-\vec r')=-\frac{\exp(ik|\vec r-\vec r'|)}{4\pi|\vec r-\vec r'|} .
$$

> **[Lippmann–Schwinger equation]**
> 
> $$\psi(\vec r)=\exp(i\vec k\cdot\vec r)-\frac{\mu}{2\pi\hbar^2}\int d^3r'\,\frac{\exp(ik|\vec r-\vec r'|)}{|\vec r-\vec r'|}V(\vec r')\psi(\vec r')$$
>
> This is an integral equation.
>

#### 13.2.2 The Born Approximation

Treating the potential as a perturbation, the integral equation can be solved by iteration, with $\psi^{(0)}(\vec r)=\exp(i\vec k\cdot\vec r)$ as the zeroth-order solution:

$$
\psi(\vec r)=\exp(i\vec k\cdot\vec r)-\frac{\mu}{2\pi\hbar^2}\int d^3r'\times\frac{\exp(ik|\vec r-\vec r'|)}{|\vec r-\vec r'|}V(\vec r')\exp(i\vec k\cdot\vec r') ,
$$

Comparing with the outgoing-wave boundary condition at $r\to\infty$ gives the scattering amplitude $f$.

We have assumed $V(\vec r)$ is a short-range potential, so the integration domain is finite. As $r\to\infty$

$$
{}|\vec r-\vec r'|=(r^2-2\vec r\cdot\vec r'+r'^2)^{1/2}\approx r(1-\vec r\cdot\vec r'/r^2) .
$$

The $|\vec r-\vec r'|$ in the denominator varies slowly and can be replaced by $r$; but not the one in the numerator:

$$
\exp(ik|\vec r-\vec r'|)\approx\exp\Big(ikr\Big(1-\frac{\vec r\cdot\vec r'}{r^2}\Big)\Big)\approx\exp(ikr-i\vec k_f\cdot\vec r') ,
$$

$\vec k_f=k\dfrac{\vec r}{r}$, where $\hbar\vec k_f$ is the momentum of the outgoing particle; for elastic scattering $|\vec k_f|=k$. We get

$$
\psi_{sc}(\vec r)\xrightarrow{r\to\infty}-\frac{\mu\exp(ikr)}{2\pi\hbar^2r}\int d^3r'\exp[-i(\vec k_f-\vec k)\cdot\vec r']V(\vec r') ,
$$

With the scattered-wave boundary condition $\psi_{sc}(\vec r)\xrightarrow{r\to\infty}f(\theta,\varphi)\dfrac{\exp(ikr)}{r}$, we have

> **[First Born approximation]**
> 
> $$f(\theta,\varphi)=f(\vec k,\vec k_f)=-\frac{\mu}{2\pi\hbar^2}\int d^3r'\exp(i\vec q\cdot\vec r')V(\vec r') ,$$
>

$\vec q=\vec k-\vec k_f$ is the momentum transfer, and the integral is the Fourier transform of $V(\vec r)$.

![Figure 24](/posts/quantum-mechanics-note-2/fig_24.png)

*Labels: 弹性散射 = elastic scattering, 散射角 = scattering angle, 则 = then, 与 = and, 越大，转移动量 = the larger ..., the momentum transfer, 愈大 = ... is larger.*

If $V$ is a central potential, $f$ does not depend on $\varphi$:

$$
f(\theta)=-\frac{2\mu}{\hbar^2q}\int_0^\infty r'V(r')\sin(qr')\,dr',\qquad q=2k\sin\frac\theta2
$$

($\theta$: related to the scattering angle; $k$: related to the incident (outgoing) energy).

Differential cross section

$$
\sigma(\theta)=|f(\theta)|^2=\frac{4\mu^2}{\hbar^4q^2}\Big|\int_0^\infty r'V(r')\sin(qr')\,dr'\Big|^2,\qquad q^2=4k^2\sin^2\frac\theta2 .
$$

Note: the larger $q$, the smaller $\sigma$, so for high-energy particles (large $k$), $\sigma(\theta)$ is concentrated at small angles.

**Validity of the Born approximation**: since we used perturbation theory, $\psi_{sc}$ must be genuinely small compared with the zeroth-order solution $\psi^{(0)}=\exp(i\vec k\cdot\vec r)$, i.e. $|\psi_{sc}(\vec r)|\ll|\psi^{(0)}|=1$. The effect of $V$ should be strongest at the center of the potential, so the condition above is equivalent to

$$
{}|\psi_{sc}(0)|\ll1,\qquad |\psi_{sc}(0)|=\frac{\mu}{2\pi\hbar^2}\Big|\int d^3r'\frac{\exp(ikr')}{r'}V(r')\exp(i\vec k\cdot\vec r')\Big| ,
$$

> **[Validity condition of the Born approximation]**
> 
> $$\frac{2\mu}{\hbar^2k}\Big|\int_0^\infty dr'\exp(ikr')V(r')\sin kr'\Big|\ll1 .$$
>

For low incident energy: $\sin kr'\approx kr'$, $\exp(ikr')\approx1$, so the Born condition becomes

$$
\frac{2\mu}{\hbar^2}\Big|\int_0^\infty r'V(r')\,dr'\Big|\ll1 ;
$$

For a finite-range $V(r)$, this becomes $\frac{\mu}{\hbar^2}|V_0|r_0^2\ll1$.

For high incident energy, the integrand oscillates rapidly with $r'$:

$$
\exp(ikr')\sin kr'=\underbrace{\cos kr'\sin kr'}_{\text{oscillates fast, contributes }0}+\underbrace{i\sin^2kr'}_{\text{in the region }kr'\lesssim\pi\text{ contributes to the integral}} ,
$$

whose value is about $\int_0^{\pi/k}\sin^2kr'\,dr'=\dfrac1{2k}$. The Born condition then becomes

$$
\frac{2\mu}{\hbar^2k}\frac{|V_0|}{2k}\ll1\quad\text{or}\quad \frac{\mu|V_0|}{\hbar^2}r_0^2\ll k^2r_0^2 ,
$$

Since $k^2r_0^2\gg1$, it holds in the high-energy regime. So the Born approximation holds in both the low-energy and high-energy regimes.

#### 13.2.3 Born Approximation for Coulomb Scattering

The Coulomb potential is long-ranged; we may regard the Coulomb potential as the Yukawa potential

$$
V(r)=\frac{\kappa\exp(-\alpha r)}{r}
$$

in its long-range limit ($\alpha^{-1}\to\infty$). For the Yukawa potential the Born condition is

$$
\frac{2\mu}{\hbar^2}\Big|\int_0^\infty rV(r)\,dr\Big|=\frac{2\mu\kappa}{\hbar^2\alpha}\ll1 ,
$$

which holds when $\alpha$ is large enough (never mind for now that $\alpha\to0$ for Coulomb). The Born approximation gives

$$
\begin{aligned} f(\theta)&=-\frac{2\mu}{\hbar^2q}\int_0^\infty r'V(r')\sin(qr')\,dr'=-\frac{2\mu}{\hbar^2q}\int_0^\infty r'\frac{\kappa e^{-\alpha r'}}{r'}\sin(qr')\,dr'=-\frac{2\mu\kappa}{\hbar^2}\frac1{\alpha^2+q^2},\\ \sigma(\theta)&=|f(\theta)|^2=\frac{4\mu^2\kappa^2}{\hbar^4}\frac1{(\alpha^2+q^2)^2}\xrightarrow{\alpha\to0}\frac{4\mu^2\kappa^2}{\hbar^4q^4},\qquad q=2k\sin\frac\theta2 , \end{aligned}
$$

which yields the Rutherford formula of classical mechanics

> **[Rutherford formula]**
> 
> $$\sigma(\theta)=\frac{4\mu^2\kappa^2}{16\hbar^4k^4\sin^4\frac\theta2}=\frac{\kappa^2}{16E^2\sin^4\frac\theta2} .$$
>

Features of Rutherford scattering: (1) concentrated near small angles; (2) $\sigma\propto\dfrac1{E^2}$.

Born-approximation amplitude (setting $\alpha=0$):

$$
f_B(\theta)=-\frac{2\mu\kappa}{\hbar^2q^2}=-\frac{\mu q_1q_2}{2\hbar^2k^2\sin^2\frac\theta2} .
$$

Coulomb scattering can be solved exactly:

$$
f_c(\theta)=f_B(\theta)\,e^{-i\gamma\ln(\sin^2\frac\theta2)+2i\delta_0} ,
$$

which differs from the Born approximation only by a phase factor. The reason it agrees with the classical result: $\sigma(\theta)\sim E$ contains no explicit $\hbar$ (which is special to Coulomb).

#### Electron Scattering off Atoms & Form Factors

The electron feels both the nucleus $+$ the atomic electrons. To avoid the complexity of the many-body problem, describe the electrons by a charge distribution:

$$
V(r)=-\frac{Ze^2}{r}+e^2\int\frac{\rho(\vec r')\,d^3r'}{|\vec r-\vec r'|} .
$$

Treating it with the Born approximation

$$
f(\theta)=-\frac{\mu e^2}{2\pi\hbar^2}\int\exp(i\vec q\cdot\vec r)\Big[-\frac Zr+\int\frac{\rho(\vec r')}{|\vec r-\vec r'|}d^3r'\Big]d^3r ,
$$

From

$$
\int\frac{\exp(i\vec q\cdot\vec r)}{|\vec r-\vec r'|}d^3r=\frac{4\pi}{q^2}\exp(i\vec q\cdot\vec r'),\qquad \int\frac{\exp(i\vec q\cdot\vec r)}{r}d^3r=\frac{4\pi}{q^2} ,
$$

we get

> **[Electron–atom scattering and the form factor]**
> 
> $$f(\theta)=\frac{2\mu e^2}{\hbar^2q^2}\big[Z-F(\theta)\big],\qquad F(\theta)\equiv\int\exp(i\vec q\cdot\vec r')\rho(\vec r')\,d^3r' .$$
>

$F(\theta)$ is the Fourier transform of $\rho(r)$, called the **form factor** corresponding to $\rho(r)$; it reflects the screening by the atomic electrons. Hence

$$
\sigma(\theta)=|f(\theta)|^2=\frac{\mu^2e^4}{4\hbar^4k^4}\frac{|Z-F(\theta)|^2}{\sin^4\frac\theta2} .
$$

**Example 25** Exponential distribution.　 $\rho=\rho_0\exp(-r/a)$, $\int_0^\infty\rho(r)\,4\pi r^2dr=Z$; then

$$
F(\theta)=\rho_0\int\exp(i\vec q\cdot\vec r'-r'/a)\,d^3r'=\frac{Z}{(1+a^2q^2)^2}=\frac{Z}{\big(1+4a^2k^2\sin^2\frac\theta2\big)^2} .
$$

At $\theta=0$, $F(\theta)=Z$: complete screening; for $\theta>0$, $F(\theta)< Z$: partial screening. At small angles $\theta\ll\dfrac1{ak}$, $a^2q^2\ll1$:

$$
F(\theta)\approx Z(1-2a^2q^2),\qquad Z-F(\theta)\approx2Za^2q^2,\qquad f(\theta)\approx\frac{4Z\mu e^2a^2}{\hbar^2} .
$$

### 13.3　Identical Particles

#### 13.3.1 Distinguishable Spinless Particles

$\alpha$ on $^{16}$O, in the center-of-mass frame, detected with $D_1$ and $D_2$; find the cross section for detecting a particle in $D_1$.

![Figure 25](/posts/quantum-mechanics-note-2/fig_25.png)

*Labels: 的散射振幅为 = 's scattering amplitude is, 与左图相比， = compared with the left figure, 与 = and, 正好交换 = are exactly swapped.*

Left figure: $D_1$: the scattering amplitude of $\alpha$ is $f(\theta)$, with cross section $|f(\theta)|^2$; $D_2$: the scattering amplitude of O is $f(\pi-\theta)$.

Right figure: compared with the left figure, $\alpha$ and O are exactly swapped; the scattering amplitude of O in direction $\theta$ is the same as that of the $\alpha$ particle in direction $(\pi-\theta)$, namely $f(\pi-\theta)$; $D_1$: the cross section of O is $|f(\pi-\theta)|^2$.

So the cross section for detecting, in direction $\theta$, a particle ($\alpha$ or O) is

$$
\sigma(\theta)=|f(\theta)|^2+|f(\pi-\theta)|^2 .
$$

Interpretation 1: the amplitudes do not interfere. Interpretation 2: whether the $\alpha$ particle scatters to $\theta$ or to $\pi-\theta$, $D_1$ captures one nucleus; $f(\theta)$ is just the scattering amplitude of the $\alpha$ particle.

#### 13.3.2 Collisions of Identical Spinless Particles

(Spin 0, so actually bosons.) $\alpha$ on $\alpha$: when one is detected in $D_1$ (and one in $D_2$), there is no way to tell which of the 2 $\alpha$ particles it is $\Downarrow$ both cases contribute to the scattering amplitude, which is

$$
f^s(\theta)=f(\theta)+f(\pi-\theta)
$$

(each term corresponds to one case). The outgoing wave function is then symmetric under exchange; $f^s$ is what you get by treating $\alpha$–$\alpha$ collisions as collisions of indistinguishable particles.

$$
\sigma(\theta)=|f(\theta)+f(\pi-\theta)|^2=|f(\theta)|^2+|f(\pi-\theta)|^2+2\,\mathrm{Re}\big[f^*(\theta)f(\pi-\theta)\big] .
$$

In the center-of-mass frame, because of exchange symmetry, the incident wave is $\psi_i=\exp(ikz)+\exp(-ikz)$. Schrödinger equation

$$
H\psi(\vec r)=\Big[-\frac{\hbar^2}{2\mu}\nabla^2+V(\vec r)\Big]\psi(\vec r)=E\psi(\vec r) ,
$$

$$
\psi(\vec r)\to\psi_i+\psi_{sc},\qquad \psi_{sc}\xrightarrow{r\to\infty}\big[f(\theta)+f(\pi-\theta)\big]\frac{\exp(ikr)}{r} .
$$

#### 13.3.3 Collisions of Identical Spin-1/2 Particles

$e^-$ on $e^-$: identical fermions, so $\psi$ is antisymmetric under exchange. Total spin:

$$
\begin{aligned} S=0\ \text{singlet}:&\quad \text{spin part alone antisymmetric }\to\text{ spatial wave function symmetric},\quad f^s=f(\theta)+f(\pi-\theta);\\ S=1\ \text{triplet}:&\quad \text{spin part alone symmetric }\to\text{ spatial wave function antisymmetric},\quad f^a=f(\theta)-f(\pi-\theta). \end{aligned}
$$

Scattering of unpolarized electrons: $\frac14$ are in the singlet, $\frac34$ in the triplet,

$$
\begin{aligned} \sigma(\theta)&=\frac14\sigma_s(\theta)+\frac34\sigma_a(\theta)=\frac14|f(\theta)+f(\pi-\theta)|^2+\frac34|f(\theta)-f(\pi-\theta)|^2\\ &=|f(\theta)|^2+|f(\pi-\theta)|^2-\frac12\big[f^*(\theta)f(\pi-\theta)+f(\theta)f^*(\pi-\theta)\big] . \end{aligned}
$$

Scattering of polarized electrons off polarized target electrons:

![Figure 26](/posts/quantum-mechanics-note-2/fig_26.png)

Incident electron (1); target electron (2); $D_1$; $D_2$; $\sigma(\theta)$.

$\uparrow$; $\uparrow$; $\uparrow$; $\uparrow$; $|f(\theta)-f(\pi-\theta)|^2$.

$\downarrow$; $\downarrow$; $\downarrow$; $\downarrow$; $|f(\theta)-f(\pi-\theta)|^2$.

$\uparrow$; $\downarrow$; $\uparrow$; $\downarrow$; $|f(\theta)|^2$: it must be 1 that reached $D_1$, scattering angle $\theta$.

$\downarrow$; $\uparrow$; $|f(\pi-\theta)|^2$.

$\downarrow$; $\uparrow$; $\uparrow$; $\downarrow$; $|f(\pi-\theta)|^2$: it must be 1 that reached $D_2$, scattering angle $\pi-\theta$.

$\downarrow$; $\uparrow$; $|f(\theta)|^2$.

First two rows: here even observing the spin cannot settle it, so exchange symmetry must be taken into account. Last four rows: here the spin states after scattering are observed; if the "trajectory" can be determined, exchange symmetry need not be considered.

Using this result to compute the scattering of unpolarized electrons gives the same answer (the probabilities of $(\uparrow\uparrow)(\uparrow\downarrow)(\downarrow\downarrow)(\downarrow\uparrow)$ above are all $1/4$):

$$
\begin{aligned} \sigma(\theta)=\frac14\Big\{&|f(\theta)-f(\pi-\theta)|^2+|f(\theta)-f(\pi-\theta)|^2\\ &+\underbrace{|f(\theta)|^2+|f(\pi-\theta)|^2}+|f(\pi-\theta)|^2+|f(\theta)|^2\Big\} , \end{aligned}
$$

Whether $\uparrow$ scatters to $\theta$ or to $\pi-\theta$, the detector at angle $\theta$, $D_1$, always receives one particle.

**Low-energy np (neutron–proton) scattering, s-wave only.** np interaction: $V=V_0(r)+V_\sigma(r)\,\vec s_n\cdot\vec s_p$. n is in the state $|\uparrow\rangle$, p in the state $|\downarrow\rangle$:

$$
\psi_i=\begin{pmatrix}1\\0\end{pmatrix}_n\begin{pmatrix}0\\1\end{pmatrix}_p\exp(ikz) .
$$

The initial state is only an eigenstate of $S_z=S_z^{(n)}+S_z^{(p)}$, not of $S^2$. Expanding in the common eigenstates of $(S^2,S_z)$, $\psi_i=\frac1{\sqrt2}(\chi_{00}+\chi_{10})\exp(ikz)$,

$$
\begin{aligned} \chi_{00}&=\frac1{\sqrt2}\Big[\begin{pmatrix}1\\0\end{pmatrix}_n\begin{pmatrix}0\\1\end{pmatrix}_p-\begin{pmatrix}0\\1\end{pmatrix}_n\begin{pmatrix}1\\0\end{pmatrix}_p\Big], && S=0,\ S_z=0;\\ \chi_{10}&=\frac1{\sqrt2}\Big[\begin{pmatrix}1\\0\end{pmatrix}_n\begin{pmatrix}0\\1\end{pmatrix}_p+\begin{pmatrix}0\\1\end{pmatrix}_n\begin{pmatrix}1\\0\end{pmatrix}_p\Big], && S=1,\ S_z=0 \end{aligned}
$$

(common eigenstates). $S^2$ is conserved, so the $S=0$ and $S=1$ partial waves scatter separately:

$$
\chi_{00}\exp(ikz)\to f_1\chi_{00}\frac{\exp(ikr)}{r},\qquad \chi_{10}\exp(ikz)\to f_3\chi_{10}\frac{\exp(ikr)}{r} ,
$$

$f_1$ and $f_3$ are the s-wave scattering amplitudes of the spin singlet & spin triplet, respectively. The scattered wave should be

$$
\psi_{sc}\xrightarrow{r\to\infty}\frac1{\sqrt2}(f_1\chi_{00}+f_3\chi_{10})\frac{\exp(ikr)}{r} ,
$$

so $\sigma=\frac12\big(|f_1|^2+|f_3|^2\big)$.

### 13.4　Partial-Wave Method

#### 13.4.1 Analysis of Conserved Quantities

For spinless particles scattering off a central potential, $l$ is conserved. $\psi_i=\exp(ikz)$ is an eigenstate of $l_z$ but not of $l^2$; it is a superposition of $l^2$ eigenstates:

$$
\begin{aligned} \exp(ikz)=\exp(ikr\cos\theta)&=\sum_{l=0}^\infty(2l+1)i^l\,j_l(kr)P_l(\cos\theta)\\ &=\sum_{l=0}^\infty\sqrt{4\pi(2l+1)}\,i^l\,j_l(kr)Y_l^0(\theta)\\ &\xrightarrow{r\to\infty}\sum_{l=0}^\infty\sqrt{4\pi(2l+1)}\,i^l\frac{1}{2ikr}\Big\{e^{i(kr-\frac{l\pi}{2})}-e^{-i(kr-\frac{l\pi}{2})}\Big\}Y_l^0(\theta) . \end{aligned}
$$

The momentum eigenstate is expanded in common eigenstates of energy and angular momentum $(H,l^2,l_z)$. Since $e^{ikz}$ is already an eigenstate of $H$ and $l_z$, the expansion only needs a sum over the eigenstates of $l^2$.

#### 13.4.2 Partial-Wave Scattering Amplitudes and Phase Shifts

Under a central potential $V(r)$, the wave function can be written as

$$
\psi=\sum_{l=0}^\infty R_l(kr)Y_l^0(\theta) ,\qquad V(r)=0\ \text{implies}\ R_l(kr)\propto j_l(kr) .
$$

Substituting into the Schrödinger equation $\Big[-\dfrac{\hbar^2}{2\mu}\nabla^2+V(r)\Big]\psi=E\psi$, the radial equation is

$$
\Big[\frac1{r^2}\frac{d}{dr}r^2\frac{d}{dr}+k^2-\frac{l(l+1)}{r^2}-U(r)\Big]R_l=0,\qquad U(r)=\frac{2\mu V(r)}{\hbar^2} .
$$

The partial waves with different $l$ are now separated as $\sum_{l=0}^\infty R_l(kr)Y_l^0(\theta)$, each satisfying its own radial equation and boundary conditions.

$$
\psi\ \text{boundary condition}:\quad e^{ikz}\xrightarrow{\text{sc}}e^{ikz}+\psi_{sc},\qquad \psi_{sc}\xrightarrow{r\to\infty}f(\theta)\frac{e^{ikr}}{r}
$$

$\Downarrow$ Q: how do we turn this into boundary conditions for the partial-wave method?

$$
f(\theta)=\sum_lf_l(\theta)\quad(f_l(\theta)\ \text{from the } l \text{-wave scattering}),
$$

$$
\sqrt{4\pi(2l+1)}\,i^lj_l(kr)Y_l^0(\theta)\xrightarrow{\text{sc}}\underbrace{f_l(\theta)\frac{e^{ikr}}{r}}_{\text{the } l \text{-wave of the scattered wave}} ,
$$

After scattering, the $l$-wave of the incident wave must produce an outgoing wave.

> **[Asymptotic behavior of spherical Bessel functions]**
> 
> $$j_l(kr)\to\frac1{kr}\sin\Big(kr-\frac{l\pi}{2}\Big),\qquad n_l(kr)\to-\frac1{kr}\cos\Big(kr-\frac{l\pi}{2}\Big),$$
> 
> $$h_l=j_l+in_l\to\frac1{ikr}\exp\Big(i\Big(kr-\frac{l\pi}{2}\Big)\Big) .$$
>

Radial function under a central potential

$$
\begin{aligned} R_l(kr)&\to\sqrt{4\pi(2l+1)}\,i^l\Big[\underbrace{j_l(kr)}_{\text{incident wave}}+\underbrace{\frac{a_l}{2}h_l(kr)}_{\text{scattered outgoing wave}}\Big]\\ &\xrightarrow{r\to\infty}\sqrt{4\pi(2l+1)}\,i^l\,\frac{(1+a_l)\exp[i(kr-\frac{l\pi}{2})]-\exp[-i(kr-\frac{l\pi}{2})]}{2ikr} , \end{aligned}
$$

$a_l$ is to be determined and encodes the effect of the potential. For elastic scattering the amplitude of each partial wave is unchanged and only its phase changes, i.e. $|1+a_l|=1$, so

![Figure 27](/posts/quantum-mechanics-note-2/fig_27.png)

> **[Phase shift]**
> 
> $$1+a_l=e^{2i\delta_l},\quad \delta_l\in\mathbb R;\qquad a_l=e^{2i\delta_l}-1=2i\exp(i\delta_l)\sin\delta_l ,$$
>
> $\delta_l$ is called the **phase shift** of the $l$-wave. Hence
> 
> $$R_l(kr)\to\sqrt{4\pi(2l+1)}\,i^l\exp(i\delta_l)\frac1{kr}\sin\Big(kr-\frac{l\pi}{2}+\delta_l\Big) .$$
>

The scattered wave of the $l$-wave is

$$
\begin{aligned} &\sqrt{4\pi(2l+1)}\,i^l\frac{a_l}{2}h_l(kr)Y_l^0(\theta)\\ \xrightarrow{r\to\infty}{}&\sqrt{4\pi(2l+1)}\,i^l\frac{a_l}{2ikr}\exp\Big[i\Big(kr-\frac{l\pi}{2}\Big)\Big]Y_l^0(\theta)\\ ={}&\sqrt{4\pi(2l+1)}\,\frac{\exp(i\delta_l)}{kr}\sin\delta_l\exp(ikr)Y_l^0(\theta)\\ ={}&\frac{2l+1}{k}\exp(i\delta_l)\sin\delta_l\,P_l(\cos\theta)\frac{\exp(ikr)}{r} , \end{aligned}
$$

Comparing with $f_l(\theta)\dfrac{e^{ikr}}{r}$:

$$
f_l(\theta)=\frac{2l+1}{k}\exp(i\delta_l)\sin\delta_l\,P_l(\cos\theta) .
$$

Hence the scattering amplitude

> **[Partial-wave method: scattering amplitude and cross section]**
> 
> $$\begin{aligned} f(\theta)&=\sum_{l=0}^\infty f_l(\theta)=\frac1k\sum_{l=0}^\infty(2l+1)\exp(i\delta_l)\sin\delta_l\,P_l(\cos\theta)\\ &=\frac1{2ik}\sum_{l=0}^\infty(2l+1)\big[\exp(2i\delta_l)-1\big]P_l(\cos\theta),\\ \sigma(\theta)&=|f(\theta)|^2=\frac1{k^2}\Big|\sum_{l=0}^\infty(2l+1)\exp(i\delta_l)\sin\delta_l\,P_l(\cos\theta)\Big|^2\\ &=\frac{4\pi}{k^2}\Big|\sum_{l=0}^\infty\sqrt{2l+1}\exp(i\delta_l)\sin\delta_l\,Y_l^0(\theta)\Big|^2 . \end{aligned}$$
>
> Using the orthonormality of the spherical harmonics, the total cross section is
> 
> $$\sigma_t=\int|f(\theta)|^2d\Omega=\frac{4\pi}{k^2}\sum_{l=0}^\infty(2l+1)\sin^2\delta_l .$$
>

So computing the cross section reduces to finding the phase shift $\delta_l$ of each partial wave, which is determined by the exact solution of the Eq. at finite $r$.

## References

1.  曾谨言. *量子力学教程*. 北京：科学出版社. 

2.  David J. Griffiths and Darrell F. Schroeter. *Introduction to Quantum Mechanics*, 3rd ed. Cambridge University Press, 2018. 

3.  J. J. Sakurai and Jim Napolitano. *Modern Quantum Mechanics*, 2nd ed. Addison-Wesley, 2011. 

4.  曾谨言. *量子力学（卷 I）*. 北京：科学出版社.
