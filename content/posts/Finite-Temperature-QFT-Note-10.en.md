---
title: "🥱Finite-Temperature QFT Note (10) | Loop Expansion, Symmetry Breaking of Fermionic Fields, Functional Renormalization Group"
date: 2022-06-11T00:07:39+08:00
draft: false
math: true
tags: ["Finite-Temperature Field Theory", "Quantum Field Theory", "Path Integral", "Handwritten Notes"]
categories: ["Physics Notes"]
---

This note is the last part of the finite-temperature QFT series, mainly discussing the Loop Expansion, Spontaneous Symmetry Breaking of fermionic fields, and the functional renormalization group. For this semester's finite-temperature field theory course we can choose to give a reading report, and this humble slacker is rashly attempting to learn the Topology chapter of Altland; if I get the chance, I'll share my crash-course results on Zhihu (famous last words)

<!--more-->

**Handwritten original (PDF):** [ftqft_10_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/ftqft_10/ftqft_10_handwritten.pdf)

**LaTeX typeset version (PDF):** [ftqft_10_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/ftqft_10/ftqft_10_latex.pdf)

> Originally published on Zhihu (in Chinese): <https://zhuanlan.zhihu.com/p/527223163>

---

Or keep only $G^{(2)}$ and express $G^{(3)}$ in terms of $\Gamma^{(3)}$ and $G^{(2)}$ (the large dark circles are $\Gamma^{(3)}$, $\Gamma^{(4)}$; the small light circles are full propagators):

![Figure 1](/posts/finite-temperature-qft-note-10/fig_1.png)

We can switch to momentum space and Fourier transform (FT) each external leg:

$$
\Gamma^{(n)}(X_1,\dots,X_n)=\frac TV\sum_{K_1}\cdots\frac TV\sum_{K_n}e^{i(K_1\cdot X_1+\cdots+K_n\cdot X_n)}\,\tilde\Gamma^{(n)}(K_1,\dots,K_n)\times\frac VT\,\delta^{(4)}_{K_1+\cdots+K_n} .
$$

For a uniform field (only the zero mode), we have

$$
\Gamma[\varphi]=\frac VT\sum_{n=1}^\infty\frac{1}{n!}\tilde\Gamma^{(n)}(0,\dots,0)\,\varphi^n .
$$

Since $\Gamma^{(1)}(X)=-J(X)$, in the case without an external field $J=0$ the $n=1$ term can be dropped:

$$
\mathcal V_{\text{eff}}(\varphi)=-\sum_{n=2}^\infty\frac{1}{n!}\tilde\Gamma^{(n)}(0,\dots,0)\,\varphi^n .
$$

## Expanding the Effective Potential in Powers of $\hbar$

$$
W[J]\equiv\hbar\ln Z[J],\qquad Z[J]\equiv\int\!\mathcal D\phi\,\exp\Big\{\frac1\hbar\Big(S[\phi]+\int_XJ\phi\Big)\Big\},\qquad \phi\equiv\varphi+\sqrt\hbar\,\sigma .
$$

Hence

$$
\begin{aligned}
S[\phi]+\int_XJ\phi&=S[\varphi+\sqrt\hbar\sigma]+\int_XJ(\varphi+\sqrt\hbar\sigma)\\
&=S[\varphi]+\sqrt\hbar\int_X\frac{\delta S[\varphi]}{\delta\varphi(X)}\sigma(X)+\frac\hbar2\int_{X,Y}\sigma(Y)\frac{\delta^2S[\varphi]}{\delta\varphi(Y)\delta\varphi(X)}\sigma(X)\\
&\quad+S_I[\sigma;\varphi]+\int_XJ(X)\varphi(X)+\sqrt\hbar\int_XJ(X)\sigma(X).
\end{aligned}
$$

Organized as a series in $\hbar$:

$$
\begin{aligned}
S[\phi]+\int_XJ\phi={}&S[\varphi]+\int_XJ(X)\varphi(X)
+\hbar^{1/2}\int_X\Big\{\frac{\delta S[\varphi]}{\delta\varphi(X)}+J(X)\Big\}\sigma(X)\\
&+\frac\hbar2\int_{X,Y}\sigma(X)\frac{\delta^2S[\varphi]}{\delta\varphi(Y)\delta\varphi(X)}\sigma(Y)+S_I[\sigma;\varphi],
\end{aligned}
$$

The coupling to the external field contributes only the zeroth-order and linear terms; $S_I[\sigma;\varphi]$ contains the $O(\sigma^3)$ contributions:

$$
\begin{aligned}
S_I[\sigma;\varphi]={}&\frac{\hbar^{3/2}}{6}\int_{X,Y,Z}\frac{\delta^3S[\varphi]}{\delta\varphi(X)\delta\varphi(Y)\delta\varphi(Z)}\sigma(X)\sigma(Y)\sigma(Z)\\
&+\frac{\hbar^2}{24}\int_{X,Y,Z,W}\frac{\delta^4S[\varphi]}{\delta\varphi(X)\delta\varphi(Y)\delta\varphi(Z)\delta\varphi(W)}\sigma(X)\sigma(Y)\sigma(Z)\sigma(W)+O(\hbar^{5/2}).
\end{aligned}
$$

For $\varphi^4$ theory we have $O(\hbar^{5/2})=0$, and

$$
\begin{gathered}
\frac{\delta^3S[\varphi]}{\delta\varphi(X)\delta\varphi(Y)\delta\varphi(Z)}=-24\lambda\varphi(X)\,\delta^{(4)}(X-Y)\,\delta^{(4)}(X-Z),\\
\frac{\delta^4S[\varphi]}{\delta\varphi(X)\delta\varphi(Y)\delta\varphi(Z)\delta\varphi(W)}=-24\lambda\,\delta^{(4)}(X-Y)\,\delta^{(4)}(Y-Z)\,\delta^{(4)}(Z-W).
\end{gathered}
$$

So for $\varphi^4$ theory, $S_I[\sigma;\varphi]$ can be written as

$$
S_I^{(\varphi^4)}[\sigma;\varphi]=-\lambda\int_X\big[4\hbar^{3/2}\varphi(X)\sigma^3(X)+\hbar^2\sigma^4(X)\big],
$$

In terms of diagrams:

![Figure 2](/posts/finite-temperature-qft-note-10/fig_2.png)

$\Gamma[\varphi]$ (effective action) is obtained from $W[J]$ by a Legendre transform:

$$
\begin{aligned}
\Gamma[\varphi]&=W[J]-\int_XJ(X)\varphi(X)\\
&=S[\varphi]+\hbar\ln\Big[\int\!\mathcal D\sigma\,\exp\Big(\frac{S_1}\hbar+\frac{S_2}\hbar+\frac{S_I}\hbar\Big)\Big],
\end{aligned}
$$

The difference from the classical action $\to$ quantum correction $\Gamma_q$; $S_1,S_2,S_I$ are the linear, second-order and higher-order terms of the expansion above:

$$
S_1[\sigma;\varphi]=\hbar^{1/2}\int_X\Big\{\frac{\delta S[\varphi]}{\delta\varphi(X)}+J(X)\Big\}\sigma(X),\qquad
S_2[\sigma;\varphi]=\frac\hbar2\int_{X,Y}\sigma(X)\frac{\delta^2S[\varphi]}{\delta\varphi(X)\delta\varphi(Y)}\sigma(Y),
$$

$$
\Gamma_q[\varphi]\equiv\Gamma[\varphi]-S[\varphi]=\hbar\ln\Big[\int\!\mathcal D\sigma\,\exp\Big(\frac{S_1}\hbar+\frac{S_2}\hbar+\frac{S_I}\hbar\Big)\Big].
$$

From

$$
\frac{\delta S[\varphi]}{\delta\varphi(X)}+J(X)=\frac{\delta S[\varphi]}{\delta\varphi(X)}-\frac{\delta\Gamma[\varphi]}{\delta\varphi(X)}=-\frac{\delta\Gamma_q[\varphi]}{\delta\varphi(X)}\sim O(\hbar),
$$

we get

$$
S_1[\sigma;\varphi]=-\hbar^{1/2}\int_X\frac{\delta\Gamma_q[\varphi]}{\delta\varphi(X)}\sigma(X)\sim O(\hbar^{3/2}).
$$

Define

$$
J_q(X)\equiv-\frac{\delta\Gamma_q[\varphi]}{\delta\varphi(X)},\qquad D_t^{-1}(X,Y)\equiv-\frac{\delta^2S[\varphi]}{\delta\varphi(X)\delta\varphi(Y)} .
$$

Hence the quantum part of the effective action $\Gamma_q[\varphi]$ is

$$
\begin{aligned}
\Gamma_q[\varphi]&=\hbar\ln\Big\{\int\!\mathcal D\sigma\,\exp\Big[\underbrace{-\frac12\int_{X,Y}\sigma(X)D_t^{-1}(X,Y)\sigma(Y)}_{\text{tree-level propagator (treated as the free part)}}\\
&\qquad+\underbrace{\frac{S_I[\sigma;\varphi]}{\hbar}}_{\text{interaction}}
+\underbrace{\hbar^{-1/2}\int_XJ_q(X)\sigma(X)}_{\text{external field coupled to the quantum fluctuation }J_q}\Big]\Big\}\\
&=\hbar\ln Z[J_q],
\end{aligned}
$$

$$
\begin{gathered}
Z[J_q]=\exp\Big\{\frac1\hbar S_I\Big[\hbar^{1/2}\frac{\delta}{\delta J_q};\varphi\Big]\Big\}Z_{0,q},\\
Z_{0,q}=\int\!\mathcal D\sigma\,\exp\Big[-\frac12\int_{X,Y}\sigma(X)D_t^{-1}(X,Y)\sigma(Y)+\hbar^{-1/2}\int_XJ_q(X)\sigma(X)\Big].
\end{gathered}
$$

It can be computed by perturbative expansion:

1.  $\ln Z[J_q]$ excludes the unconnected vacuum bubbles;

2.  The propagator is $D_t$;

3.  $J_q=0$ is not the same as $J=0$; we should have

$$
J_q=\frac{\delta S[\varphi]}{\delta\varphi(X)}\bigg|_{\varphi=\bar\varphi},
$$

This removes the 1PR (one-particle reducible) diagrams (leaving the 1PI diagrams).

> **[Diagrammatic representation of $\Gamma_q$]**
>
> In summary, $\Gamma_q[\varphi]$ is the sum of all 1PI vacuum diagrams with internal lines given by the tree-level propagator $D_t(X,Y)$ and vertices defined by $S_I[\sigma;\varphi]$.
>
> $\Downarrow$ **Loop expansion**: Feynman diagrams can be classified by the number of loops, **each loop contributes a factor $\hbar$**.

## Loop Expansion

For $\varphi^4$ theory:

![Figure 3](/posts/finite-temperature-qft-note-10/fig_3.png)

*Labels: 给出 = gives, 因子 = factor.*

(iii) internal lines do not contribute a factor of $\hbar$:

$$
D_t(X,Y)=\frac{\int\!\mathcal D\sigma\,[\sigma(X)\sigma(Y)]\exp\big[-\frac12\int_{Z,W}\sigma(Z)D_t^{-1}(Z,W)\sigma(W)\big]}{\int\!\mathcal D\sigma\,\exp\big[-\frac12\int_{Z,W}\sigma(Z)D_t^{-1}(Z,W)\sigma(W)\big]} .
$$

Now consider the loop expansion of $\varphi^4$ theory:

\(1\) one-loop contribution, $O(\hbar)$: The free result:

$$
\Gamma^{(1)}[\varphi]=-\frac\hbar2\operatorname{Tr}\ln D_t^{-1}(X,Y)=-\frac VT\int\!\frac{d^3k}{(2\pi)^3}\Big[\frac{E_k}{2}+T\ln\big(1-e^{-E_k/T}\big)\Big],
$$

where $E_k=\sqrt{k^2+M^2(\varphi)}$, $M^2(\varphi)\equiv m^2+12\lambda\varphi^2$.

\(2\) two-loop contribution, $O(\hbar^2)$:

![Figure 4](/posts/finite-temperature-qft-note-10/fig_4.png)

\(3\) 3-loop contribution, $O(\hbar^3)$:

![Figure 5](/posts/finite-temperature-qft-note-10/fig_5.png)

## 6.3　Symmetry Restoration in the One-Loop Approximation

$T=0\to$ broken symmetry $\Rightarrow$ $T\to\infty$ symmetry restored. From the previous section: $\mathcal V_{\text{eff}}(\varphi)$ fully encodes the phase-transition information, but $\mathcal V_{\text{eff}}(\varphi)$ is hard to solve exactly $\Rightarrow$ we discuss the $T\neq0$ $\varphi^4$ theory in the one-loop approximation:

$$
\mathcal V_{\text{eff}}(\varphi)\simeq\mathcal V^{(0)}_{\text{eff}}(\varphi)+\mathcal V^{(1)}_{\text{eff}}(\varphi),
$$

$$
\mathcal V^{(0)}_{\text{eff}}(\varphi)=\frac{m^2}{2}\varphi^2+\lambda\varphi^4,\qquad
\mathcal V^{(1)}_{\text{eff}}(\varphi)=\int\!\frac{d^3k}{(2\pi)^3}\Big[\frac{E_k}{2}+T\ln\big(1-e^{-E_k/T}\big)\Big],
$$

$$
E_k=\sqrt{M^2(\varphi)+k^2},\qquad M^2(\varphi)=m^2+12\lambda\varphi^2.
$$

(2) $M^2$ becomes negative for $\varphi^2<\varphi_0^2/3$, $\varphi_0^2=-\dfrac{m^2}{4\lambda}$.

$\mathcal V_{\text{eff}}$ can be split into a $T$-indep & a $T$-dep part:

$$
\begin{gathered}
\mathcal V_{\text{eff}}(\varphi)=\mathcal V_0(\varphi)+\mathcal V_T(\varphi),\\
\mathcal V_0(\varphi)=\frac{m^2}{2}\varphi^2+\lambda\varphi^4+\underbrace{\int\!\frac{d^3k}{(2\pi)^3}\frac{E_k}{2}}_{\text{(1) UV divergent}},\qquad
\mathcal V_T(\varphi)=T\int\!\frac{d^3k}{(2\pi)^3}\ln\big(1-e^{-E_k/T}\big).
\end{gathered}
$$

#### (1) UV divergence.

One can prove the identity

$$
\int_{-\infty}^{+\infty}\frac{dk_0}{2\pi i}\ln\big(-k_0^2+E_k^2-i\epsilon\big)=E_k\quad(+\text{const}).
$$

*Proof.*

$$
\frac{d}{dE_k^2}\int_{-\infty}^{+\infty}\frac{dk_0}{2\pi i}\ln\big(-k_0^2+E_k^2-i\epsilon\big)=\int_{-\infty}^{+\infty}\frac{dk_0}{2\pi i}\frac{1}{-k_0^2+E_k^2-i\epsilon}
=\oint_{\curvearrowleft}\frac{dk_0}{2\pi i}\frac{1}{-k_0^2+E_k^2-i\epsilon}
$$

$$
=\operatorname{Res}\frac{1}{-k_0^2+E_k^2-i\epsilon}\bigg|_{k_0=-\sqrt{E_k^2-i\epsilon}}=\frac{1}{2\sqrt{E_k^2-i\epsilon}}\simeq\frac{1}{2E_k}.
$$

Close the contour in the upper half-plane; it encloses only one pole, $-\sqrt{E_k^2-i\epsilon}$:

![Figure 6](/posts/finite-temperature-qft-note-10/fig_6.png)

Integrating over $E_k^2$:

$$
\int_{-\infty}^{+\infty}\frac{dk_0}{2\pi i}\ln\big(-k_0^2+E_k^2-i\epsilon\big)=\int\frac{1}{2E_k}\,dE_k^2=E_k+\text{Const}\quad(\text{irrelevant constant}).
$$

$\square$

Hence the UV divergence:

$$
I(M)\equiv\int\!\frac{d^3k}{(2\pi)^3}\frac{E_k}{2}=-\frac i2\int\!\frac{d^4K}{(2\pi)^4}\ln\big(-K^2+M^2-i\epsilon\big),\qquad K^2=k_0^2-\vec k^2 .
$$

Perform a Wick rotation: $ik_4=k_0$,

$$
I(M)=\frac12\int\!\frac{d^4K_E}{(2\pi)^4}\ln\big(K_E^2+M^2\big).
$$

![Figure 7](/posts/finite-temperature-qft-note-10/fig_7.png)

We can use a 4D sphere integral:

$$
\begin{aligned}
I(M)&=\frac12\,\frac{2\pi^2}{(2\pi)^4}\int_0^\infty d|K_E|\,|K_E|^3\ln\big(|K_E|^2+M^2\big)
=\frac{1}{32\pi^2}\int_0^{\Lambda^2}dx\,x\ln(x+M^2)\\
&=\frac{1}{32\pi^2}\underbrace{\Big[M^2\Lambda^2-\frac{M^4}{2}\Big(\ln\frac{\Lambda^2}{M^2}+\frac12\Big)\Big]}_{\text{divergent part}}
+\underbrace{\frac{\Lambda^4}{64\pi^2}\Big[\ln\Lambda^2-\frac12\Big]+O\Big(\frac{1}{\Lambda^2}\Big)}_{\text{indep.\ of $\varphi$ or vanishes in $\Lambda\to\infty$ limit}}.
\end{aligned}
$$

$$
\ln\frac{\Lambda^2}{M^2}=\ln\frac{\mu^2}{M^2}+\ln\frac{\Lambda^2}{\mu^2},\qquad\mu\text{ is an arbitrary energy scale}.
$$

$\Downarrow$ divergent part:

$$
\begin{aligned}
\frac{1}{32\pi^2}\Big[M^2\Lambda^2-\frac{M^4}{2}\Big(\ln\frac{\Lambda^2}{M^2}+\frac12\Big)\Big]={}&
\underbrace{\frac{1}{64\pi^2}\Big[2m^2\Lambda^2-m^4\ln\frac{\Lambda^2}{\mu^2}\Big]}_{\text{independent of }\varphi\text{}}\\
&+\frac{3\lambda}{8\pi^2}\Big(\Lambda^2-m^2\ln\frac{\Lambda^2}{\mu^2}\Big)\varphi^2
-\Big(\frac{9\lambda^2}{4\pi^2}\ln\frac{\Lambda^2}{\mu^2}\Big)\varphi^4 ,
\end{aligned}
$$

Only the $\varphi^2$ and $\varphi^4$ terms diverge $\Rightarrow$ renormalizable.

$$
\delta\mathcal L=-\frac12\delta m\,\varphi^2-\delta\lambda\,\varphi^4
$$

Use renormalization to cancel the divergence $\Downarrow$ renormalized $T=0$ part:

> **[The renormalized $T=0$ part]**
> 
> $$\mathcal V_0(\varphi)=\Big(1-\frac{3\lambda}{8\pi^2}\Big)\frac{m^2}{2}\varphi^2+\Big(1-\frac{9\lambda}{8\pi^2}\Big)\lambda\varphi^4 +\frac{1}{64\pi^2}\big(m^2+12\lambda\varphi^2\big)^2\ln\Big(\frac{m^2+12\lambda\varphi^2}{\mu^2}\Big)$$
>

**Classical potential** $\to$ modified by quantum correction. There is still a $\mu$-dependence here, and the physical parameters $m^2,\lambda$ also acquire a $\mu$-dependence. If renormalization is exact, then $\mathcal V_0$ should be indep. of $\mu$.

The renormalization condition can be understood from the expansion of $\mathcal V_{\text{eff}}$:

$$
\mathcal V_{\text{eff}}(\varphi)=-\sum_{n=1}^\infty\frac{1}{(2n)!}\tilde\Gamma^{(2n)}(0,\dots,0)\,\varphi^{2n} .
$$

renormalizability $\Rightarrow$ only the coefficients of the $n=1,\,n=2$ terms diverge. **Hence we can impose the renormalized 2 & 4 point vertex function $\Gamma^{(2)},\Gamma^{(4)}$ = renormalized mass squared $m^2$, coupling $\lambda$:**

$$
\tilde\Gamma^{(2)}(0,0)=-m^2,\qquad\frac{1}{4!}\tilde\Gamma^{(4)}(0,0,0,0)=-\lambda\qquad(\text{physical parameter}),
$$

This is equivalent to

$$
\frac{d^2\mathcal V_0(\varphi)}{d\varphi^2}\bigg|_{\varphi=0}=m^2,\qquad\frac{1}{4!}\frac{d^4\mathcal V_0(\varphi)}{d\varphi^4}\bigg|_{\varphi=0}=\lambda .
$$

## SSB through Radiation Correction / Dynamical Symmetry Breaking

$m^2=0\Rightarrow$ symmetry breaking does not occur at the classical level:

$$
\mathcal V_0(\varphi)=\Big(1-\frac{9\lambda}{8\pi^2}\Big)\lambda\varphi^4+\frac{9\lambda^2\varphi^4}{4\pi^2}\ln\frac{12\lambda\varphi^2}{\mu^2}
=\lambda\varphi^4\Big(1-\frac{9\lambda}{8\pi^2}+\frac{9\lambda}{4\pi^2}\ln\frac{12\lambda\varphi^2}{\mu^2}\Big).
$$

Find the minimum:

$$
\frac{d\mathcal V_0(\varphi)}{d\varphi}=4\lambda\varphi^3\Big(1+\frac{9\lambda}{4\pi^2}\ln\frac{12\lambda\varphi^2}{\mu^2}\Big)=0
\;\Rightarrow\;\bar\varphi=0\quad\text{or}\quad\bar\varphi_*^2=\frac{\mu^2}{12\lambda}\exp\Big(-\frac{4\pi^2}{9\lambda}\Big).
$$

Taking the second derivative shows that $\bar\varphi_*$ is the global min.

> **[Coleman–Weinberg mechanism]**
>
> This is SSB caused by the (renormalized) quantum correction: the **Coleman–Weinberg mechanism**.

Other examples, in fermionic theories:

- BCS theory of SC;

- Nambu–Jona-Lasinio model of chiral symmetry breaking in QCD.

The corresponding order parameters are $\psi_\uparrow\psi_\downarrow$ and $\bar\psi\psi$, so SSB does not occur at the classical level.

The above discussed $\mathcal V_0(\varphi)$, i.e. the symmetry behavior & renormalization at $T=0$. Next we discuss the effect of finite temperature.

Finite-temperature case: the effective potential becomes **unphysical** for $M^2<0$, i.e. $0<\varphi^2<\varphi_0^2/3$, so near $\varphi=0$ the behavior of $\mathcal V_{\text{eff}}$ cannot be predicted. But for $\lambda\ll1$ this problem no longer matters, $\beta_c=1/T_c$ is small.

We can consider a high-temperature expansion. Rewrite $\mathcal V_T$ as

$$
\mathcal V_T(\varphi)=\frac{T^4}{2\pi^2}\int_0^\infty dx\,x^2\ln\big(1-e^{-\sqrt{x^2+\alpha^2}}\big),\qquad x=\frac{|\vec k|}{T},\quad\alpha=\frac MT .
$$

At high temperature $\alpha\ll1$, so

$$
\ln\big(1-e^{-\sqrt{x^2+\alpha^2}}\big)=\ln(1-e^{-x})+\frac{1}{e^x-1}\frac{\alpha^2}{2x}+\cdots
$$

So $\mathcal V_T$ can also be expanded at high temperature:

$$
\mathcal V_T(\varphi)=\frac{T^4}{2\pi^2}\int_0^\infty dx\,x^2\Big[\ln(1-e^{-x})+\frac{1}{e^x-1}\frac{\alpha^2}{2x}+\cdots\Big]
=-\frac{\pi^2}{90}T^4+\frac{T^2}{24}M^2+O(TM^3),
$$

For weak coupling the last few terms can be dropped; the temperature contribution: $\lambda T^2\varphi^2/2$. Hence

$$
\mathcal V_{\text{eff}}(\varphi)=\frac12\Big[\Big(1-\frac{3\lambda}{8\pi^2}\Big)m^2+\lambda T^2\Big]\varphi^2+\Big(1-\frac{9\lambda}{8\pi^2}\Big)\lambda\varphi^4
+\frac{1}{64\pi^2}\big(m^2+12\lambda\varphi^2\big)^2\ln\Big(\frac{m^2+12\lambda\varphi^2}{\mu^2}\Big).
$$

$\mathcal V_{\text{eff}}$ varies with $T$ as shown below; for $T>T_c$ the symmetry is restored:

![Figure 8](/posts/finite-temperature-qft-note-10/fig_8.png)

> **[Summary]**
>
> After expanding $\mathcal V_{\text{eff}}$, renormalize the coefficients of $\varphi^2,\varphi^4$, which removes the UV divergence of the $T=0$ part; for the $\mathcal V_T$ part, in the high-temperature expansion approximation with $\lambda\ll1$, we see the symmetry restoration of $\mathcal V_{\text{eff}}$ as $T$ increases.

For weak coupling, the $T=0$ quantum correction can be dropped:

$$
\mathcal V_{\text{eff}}(\varphi)\simeq\frac12\big(m^2+\lambda T^2\big)\varphi^2+\lambda\varphi^4,
$$

Hence

$$
T_c=\sqrt{-\frac{m^2}{\lambda}},\qquad\text{then}\quad\frac MT=\sqrt\lambda\,\sqrt{\frac{m^2+12\lambda\varphi^2}{-m^2}}\ll1 .
$$

## 6.4　Fermionic Theory

Besides the scalar field with $m^2<0$, Bogoliubov’s theory of weakly interacting Bose gas, met in the previous chapter, is an earlier model with SSB:

$$
\mathcal L_{\text{eff}}=\psi^*\Big(i\frac{\partial}{\partial t}+\frac{\nabla^2}{2m}+\mu\Big)\psi-\frac g2(\psi^*\psi)^2 .
$$

Here the classical potential $U(\psi^*,\psi)=-\mu\psi^*\psi+\dfrac g2(\psi^*\psi)^2$ has a global minimum at $|\psi|\neq0$ $\Rightarrow$ classical level SSB $\Rightarrow$ SSB of $U(1)$ symmetry & superfluidity.

Fermionic systems can also undergo SSB, but $\bar\psi$ and $\psi$ are Grassmann numbers $\Rightarrow$ SSB cannot occur at the classical level $\Rightarrow$ nonzero expectation value of composite field $\Rightarrow$ BCS is the first example of dynamical symmetry breaking.

**Example 1** BCS theory of SC

$$
\mathcal L=\sum_{\sigma=\uparrow\downarrow}\bar\psi_\sigma\Big(i\frac{\partial}{\partial t}+\frac{\nabla^2}{2m}\Big)\psi_\sigma-g\,\bar\psi_\uparrow\bar\psi_\downarrow\psi_\downarrow\psi_\uparrow .
$$

This Lagrangian has a $U(1)$ symmetry: $\psi_\sigma\to e^{i\alpha}\psi_\sigma$, $\bar\psi_\sigma\to\bar\psi_\sigma e^{-i\alpha}$. For $T< T_c$, SSB occurs: for neutral fermions $\Rightarrow$ fermionic SF; for charged fermions $\Rightarrow$ coupling to the gauge field gives SC and the Meissner effect.

Imaginary path-integral:

$$
Z=\int\!\mathcal D\bar\psi_\uparrow\mathcal D\psi_\uparrow\mathcal D\bar\psi_\downarrow\mathcal D\psi_\downarrow\exp\Big\{\frac1\hbar S[\bar\psi_\sigma,\psi_\sigma]\Big\}\qquad(g<0),
$$

$$
S[\bar\psi,\psi]=\int_0^\beta d\tau\int d^3x\Big[\sum_{\sigma=\uparrow,\downarrow}\bar\psi_\sigma\Big(-\frac{\partial}{\partial\tau}+\frac{\nabla^2}{2m}+\mu\Big)\psi_\sigma-g\,\bar\psi_\uparrow\bar\psi_\downarrow\psi_\downarrow\psi_\uparrow\Big].
$$

Because of the 4-fermion interaction term, it cannot be integrated directly. A Hubbard–Stratonovich transformation turns it into an integral over a bosonic field.

**Nambu–Gorkov spinor**:

$$
\bar\Psi(X)=\big(\bar\psi_\uparrow(X)\;\;\psi_\downarrow(X)\big),\qquad\Psi(X)=\begin{pmatrix}\psi_\uparrow(X)\\ \bar\psi_\downarrow(X)\end{pmatrix},
$$

$$
S[\bar\Psi,\Psi]=\int_X\Big\{\bar\Psi(X)\Big[-\tau_0\frac{\partial}{\partial\tau}+\tau_3\Big(\frac{\nabla^2}{2m}+\mu\Big)\Big]\Psi(X)-g\,\bar\Psi(X)\tau_+\Psi(X)\,\bar\Psi(X)\tau_-\Psi(X)\Big\},
$$

where $\tau_\pm=(\tau_1\pm i\tau_2)/2$.

## Hubbard–Stratonovich Transformation

Introduce a complex scalar field $\Phi,\Phi^*$ and the identity

$$
1=\int\!\mathcal D\Phi\,e^{-\frac14\Phi_mV^{-1}_{mn}\Phi_n} .
$$

Variable change: $\Phi_m\to\Phi_m+2i(V\hat\rho)_m$,

$$
\begin{aligned}
\exp\big(-\hat\rho_mV_{mn}\hat\rho_n\big)&=\int\!\mathcal D\Phi\,e^{-\frac14\Phi_mV^{-1}_{mn}\Phi_n}\,e^{-\hat\rho_mV_{mn}\hat\rho_n}
=\int\!\mathcal D\Phi\,e^{-\frac14(\Phi+2iV\hat\rho)V^{-1}(\Phi+2iV\hat\rho)-\hat\rho V\hat\rho}\\
&=\int\!\mathcal D\Phi\,\exp\Big[-\frac14\Phi_mV^{-1}_{mn}\Phi_n-i\Phi_m\hat\rho_m\Big].
\end{aligned}
$$

Here $\exp\big(-g\int_X\bar\psi_\uparrow\bar\psi_\downarrow\psi_\downarrow\psi_\uparrow\big)$ ($g<0$):

$$
\begin{aligned}
&=\int\!\mathcal D\Phi^*\mathcal D\Phi\,\exp\Big(\int_X\frac{|\Phi|^2}{g}\Big)\exp\Big(-g\int_X\bar\psi_\uparrow\bar\psi_\downarrow\psi_\downarrow\psi_\uparrow\Big)\\
&=\int\!\mathcal D\Phi^*\mathcal D\Phi\,\exp\Big[\int_X\frac1g\big(\Phi^*-ig\,\bar\psi_\uparrow\bar\psi_\downarrow\big)\big(\Phi+ig\,\psi_\downarrow\psi_\uparrow\big)\Big]\times\exp\Big(-g\int_X\bar\psi_\uparrow\bar\psi_\downarrow\psi_\downarrow\psi_\uparrow\Big)\\
&=\int\!\mathcal D\Phi^*\mathcal D\Phi\,\exp\Big[\int_X\frac{|\Phi|^2}{g}+i\big(\Phi^*\psi_\downarrow\psi_\uparrow-\bar\psi_\uparrow\bar\psi_\downarrow\Phi\big)\Big]\\
&\overset{\substack{\Phi\to i\Phi\\ \Phi^*\to-i\Phi^*}}{=}\int\!\mathcal D\Phi^*\mathcal D\Phi\,\exp\Big[\int_X\frac{|\Phi|^2}{g}+\big(\Phi^*\psi_\downarrow\psi_\uparrow+\bar\psi_\uparrow\bar\psi_\downarrow\Phi\big)\Big].
\end{aligned}
$$

Thus

$$
\begin{aligned}
Z&=\int\!\mathcal D\bar\Psi\mathcal D\Psi\int\!\mathcal D\Phi^*\mathcal D\Phi\,\exp\Big\{\int_X\frac{|\Phi|^2}{g}+\big(\Phi^*\psi_\downarrow\psi_\uparrow+\bar\psi_\uparrow\bar\psi_\downarrow\Phi\big)
+\bar\Psi\Big[-\tau_0\frac{\partial}{\partial\tau}+\tau_3\Big(\frac{\nabla^2}{2m}+\mu\Big)\Big]\Psi\Big\}\\
&=\int\!\mathcal D\bar\Psi\mathcal D\Psi\int\!\mathcal D\Phi^*\mathcal D\Phi\,\exp\Big\{\int_X\frac{|\Phi|^2}{g}+\bar\Psi G^{-1}\Psi\Big\},
\end{aligned}
$$

$$
G^{-1}(X)=-\tau_0\frac{\partial}{\partial\tau}+\tau_3\Big(\frac{\nabla^2}{2m}+\mu\Big)+\tau_+\Phi+\tau_-\Phi^* .
$$

where $\Phi^*\psi_\downarrow\psi_\uparrow=\bar\Psi\tau_-\Psi\,\Phi^*$, $\bar\psi_\uparrow\bar\psi_\downarrow\Phi=\bar\Psi\tau_+\Psi\,\Phi$; we find $\Phi\simeq\psi_\downarrow\psi_\uparrow$, $\Phi^*\simeq\bar\psi_\uparrow\bar\psi_\downarrow$.

Integrating out $\mathcal D(\bar\Psi,\Psi)$ $\Rightarrow$ only the bosonic field path integral remains:

$$
\begin{aligned}
Z&=\int\!\mathcal D\Phi^*\mathcal D\Phi\,\det[G^{-1}]\exp\Big\{\frac1\hbar\int_X\frac{|\Phi(X)|^2}{g}\Big\}\\
&=\int\!\mathcal D\Phi^*\mathcal D\Phi\,\exp\Big\{\frac1\hbar\underbrace{\Big(\int_X\frac{|\Phi(X)|^2}{g}+\hbar\operatorname{Tr}\ln[G^{-1}]\Big)}_{S_{\text{eff}}[\Phi^*,\Phi]}\Big\}\\
&=\int\!\mathcal D\Phi^*\mathcal D\Phi\,\exp\Big\{\frac1\hbar S_{\text{eff}}[\Phi^*,\Phi]\Big\}.
\end{aligned}
$$

Decompose the bosonic field into a classical part $\Delta$ and a quantum fluctuation $\phi$:

$$
\Phi(X)=\Delta+\sqrt\hbar\,\phi(X),\qquad\Phi^*=\Delta^*+\sqrt\hbar\,\phi^*(X).
$$

The effective action $\Gamma[\Delta^*,\Delta]$ is what remains after integrating out the quantum fluctuation:

$$
\exp\Big\{\frac1\hbar\Gamma[\Delta,\Delta^*]\Big\}=\int\!\mathcal D\phi^*\mathcal D\phi\,\exp\Big\{\frac1\hbar S_{\text{eff}}\big[\Phi(\Delta,\phi),\Phi^*(\Delta^*,\phi^*)\big]\Big\}.
$$

From

$$
\operatorname{Tr}\ln[G^{-1}]=\operatorname{Tr}\ln[\mathcal G_0^{-1}]+\operatorname{Tr}\ln\big(1+\sqrt\hbar\,\mathcal G_0\Sigma\big),
$$

$$
G^{-1}(X)=-\tau_0\frac{\partial}{\partial\tau}+\tau_3\Big(\frac{\nabla^2}{2m}+\mu\Big)+\tau_+\Phi+\tau_-\Phi^*,\qquad
\mathcal G_0^{-1}(X)=-\tau_0\frac{\partial}{\partial\tau}+\tau_3\Big(\frac{\nabla^2}{2m}+\mu\Big)+\tau_+\Delta+\tau_-\Delta^*,
$$

($\mathcal G_0^{-1}$: the part with the quantum fluctuation removed; $\Sigma$: the quantum-fluctuation part)

$$
\Sigma=\tau_+\phi(X)+\tau_-\phi^*(X).
$$

we can expand

$$
\operatorname{Tr}\ln\big(1+\sqrt\hbar\,\mathcal G_0\Sigma\big)=\sum_{n=1}^\infty\frac{(-1)^{n+1}}{n}\hbar^{n/2}\operatorname{Tr}(\mathcal G_0\Sigma)^n ,
$$

and thus perform a loop expansion.

In the one-loop approximation to the order $O(\hbar)$, $\mathcal V_{\text{eff}}(\Delta,\Delta^*)$ can be split into 3 parts:

\(i\) classical part of order $O(\hbar^0)$:

$$
\mathcal V^{(0)}_{\text{eff}}(\Delta,\Delta^*)=-\frac TV\int_X\frac{|\Delta|^2}{g}=-\frac{|\Delta|^2}{g}.
$$

Its minimum is at $|\Delta|=0$ $\Rightarrow$ $U(1)$ symmetry not broken at classical level **$\Rightarrow$ Dynamical SSB**.

\(ii\) mean-field part of order $O(\hbar^1)$:

$$
\mathcal V^{(1)}_{\text{eff,MF}}(\Delta,\Delta^*)=-\frac TV\hbar\operatorname{Tr}\ln[\mathcal G_0^{-1}].
$$

It can be solved in momentum space:

$$
\mathcal G_0^{-1}(K)=\begin{pmatrix}-ik_n-\xi_k&\Delta\\ \Delta^*&-ik_n+\xi_k\end{pmatrix},\qquad\xi_k=\varepsilon_k-\mu,\quad\varepsilon_k=\frac{k^2}{2m},
$$

$$
\det[-\beta\mathcal G_0^{-1}(K)]=\prod_{n,k}\frac{k_n^2+\xi_k^2+|\Delta|^2}{T^2},
$$

Hence

$$
\mathcal V^{(1)}_{\text{eff,MF}}(\Delta,\Delta^*)=-\frac TV\sum_{n,k}\ln\Big(\frac{k_n^2+\xi_k^2+|\Delta|^2}{T^2}\Big).
$$

Perform the Matsubara sum:

$$
\mathcal V^{(1)}_{\text{eff,MF}}(\Delta,\Delta^*)=-\int\!\frac{d^3k}{(2\pi)^3}\Big[E_k+2T\ln\big(1+e^{-E_k/T}\big)\Big].
$$

$E_k=\sqrt{\xi_k^2+|\Delta|^2}$ is the BCS excitation spectrum. One can also add a term:

$$
\mathcal V^{(1)}_{\text{eff,MF}}(\Delta,\Delta^*)=-\int\!\frac{d^3k}{(2\pi)^3}\Big[E_k-\xi_k+2T\ln\big(1+e^{-E_k/T}\big)\Big],
$$

so that it agrees in the non-interacting limit.

\(iii\) quantum fluctuations at tree level:

$$
\mathcal V^{(1)}_{\text{eff,GF}}(\Delta,\Delta^*)=\frac TV\frac\hbar2\operatorname{Tr}\ln[D_\phi^{-1}],
$$

This comes from the quadratic part of the effective action (the $n=2$ term):

$$
S_2=\frac\hbar2\sum_Q\big(\phi^*(Q)\;\;\phi(-Q)\big)\big[\beta D_\phi^{-1}(Q)\big]\begin{pmatrix}\phi(Q)\\ \phi^*(-Q)\end{pmatrix},\qquad
D_\phi^{-1}(Q)=\begin{pmatrix}M_{11}(Q)&M_{12}(Q)\\ M_{21}(Q)&M_{22}(Q)\end{pmatrix},
$$

$$
\begin{gathered}
M_{11}(Q)=M_{22}(-Q)=-\frac1g+\frac{1}{\beta V}\sum_K\big[\mathcal G^0_{11}(K+Q)\,\mathcal G^0_{22}(K)\big],\\
M_{12}(Q)=M_{21}(Q)=\frac{1}{\beta V}\sum_K\big[\mathcal G^0_{12}(K+Q)\,\mathcal G^0_{12}(K)\big],
\end{gathered}
$$

$$
\Rightarrow\quad\mathcal V^{(1)}_{\text{eff,GF}}(\Delta,\Delta^*)=\frac12\int\!\frac{d^3q}{(2\pi)^3}\,T\sum_l\ln\det\big(-\beta D_\phi^{-1}(q_l,\vec q)\big).
$$

In BCS theory (iii) is neglected, which is reasonable at weak coupling $g$. So BCS is also a kind of mean-field theory (for the composite field). Hence

$$
\mathcal V^{\text{BCS}}_{\text{eff}}=\mathcal V^{(0)}_{\text{eff}}+\mathcal V^{(1)}_{\text{eff,MF}}
=-\frac{|\Delta|^2}{g}-\int\!\frac{d^3k}{(2\pi)^3}\big[\underbrace{E_k}_{\text{UV divergent}}+2T\ln\big(1+e^{-E_k/T}\big)\big].
$$

Weak attraction: $\mu\simeq E_F$ of the non-interacting case; the attraction is effective only near the Fermi surface: $|\varepsilon_k-E_F|<\Lambda$ with $\Lambda\ll E_F$. In solids $\Lambda$ naturally corresponds to the **Debye frequency** $\omega_D$.

$$
\mathcal V_{\text{eff}}(|\Delta|)=-\frac{|\Delta|^2}{g}-\int_{-\Lambda}^{\Lambda}d\xi\,\underbrace{N(\xi+E_F)}_{\text{density of states per spin}}\Big[\sqrt{\xi^2+|\Delta|^2}+2T\ln\big(1+e^{-\sqrt{\xi^2+|\Delta|^2}/T}\big)\Big].
$$

Here we only care about the modes near the FS and ignore the high-energy modes.

Since $\Lambda\ll E_F$, we have $N(\xi+E_F)\simeq N(E_F)\equiv N_0$ (density of states at the Fermi surface):

$$
\mathcal V_{\text{eff}}(|\Delta|)=-\frac{|\Delta|^2}{g}-2N_0\int_0^\Lambda d\xi\Big[\sqrt{\xi^2+|\Delta|^2}+2T\ln\big(1+e^{-\sqrt{\xi^2+|\Delta|^2}/T}\big)\Big].
$$

The UV divergence in this case:

$$
\int_0^\Lambda d\xi\Big(\sqrt{\xi^2+|\Delta|^2}-\xi\Big)=\frac\Lambda2\Big(\sqrt{\Lambda^2+|\Delta|^2}-\Lambda\Big)+\frac{|\Delta|^2}{2}\ln\frac{\Lambda+\sqrt{\Lambda^2+|\Delta|^2}}{|\Delta|}.
$$

The effective potential depends only on $|\Delta|$, so we may set $\Delta\in\mathbb R$, $\Delta>0$. $\Delta\ll\Lambda$, so we can expand in $\Delta/\Lambda$:

$$
\int_0^\Lambda d\xi\Big(\sqrt{\xi^2+\Delta^2}-\xi\Big)=\frac{\Delta^2}{2}\Big(\ln\frac{2\Lambda}{\Delta}+\frac12\Big).
$$

The logarithmic divergence is removed by introducing an arbitrary energy scale:

$$
\ln\frac{2\Lambda}{\Delta}=\ln\frac\Lambda E+\ln\frac{2E}{\Delta}.
$$

$$
\begin{aligned}
\mathcal V_{\text{eff}}(\Delta)&=\mathcal V_0(\Delta)+\mathcal V_T(\Delta)
=-\frac{\Delta^2}{g}-2N_0\int_0^\Lambda d\xi\Big[\sqrt{\xi^2+\Delta^2}-\xi+2T\ln\big(1+e^{-\sqrt{\xi^2+\Delta^2}/T}\big)\Big],\\
\mathcal V_0(\Delta)&=\Big[-\frac1g-N_0\ln\frac\Lambda E\Big]\Delta^2+N_0\Delta^2\Big(\ln\frac{\Delta}{2E}-\frac12\Big),\\
\mathcal V_T(\Delta)&=-4N_0T\int_0^\infty d\xi\,\ln\big(1+e^{-\sqrt{\xi^2+\Delta^2}/T}\big)\qquad(\text{finite for }\Lambda\to\infty\text{}).
\end{aligned}
$$

The divergent part can be expressed via the renormalized coupling $g(E)$ (energy scale at $E$):

$$
-\frac{1}{g(\Lambda)}-N_0\ln\frac\Lambda E=-\frac{1}{g(E)},\qquad g(\Lambda)\text{ is the bare coupling}.
$$

This equation is the solution of an RG equation; physical results are indep. of the energy scale $E$.

$$
\mathcal V_0(\Delta)=-\frac{\Delta^2}{g(E)}+N_0\Delta^2\Big(\ln\frac{\Delta}{2E}-\frac12\Big).
$$

Extremum:

$$
\frac{d\mathcal V_0(\Delta)}{d\Delta}=-\frac{2\Delta}{g(E)}+2N_0\Delta\ln\frac{\Delta}{2E}=0\;\Rightarrow\;\Delta=0\quad\text{or}\quad\Delta=\Delta_0=2E\exp\Big(\frac{1}{g(E)N_0}\Big).
$$

**Requiring $\Delta$ to be independent of $E$ $\Rightarrow\dfrac{d\Delta_0}{dE}=0\Rightarrow$ gives the RG equation:**

$$
1-\frac{1}{N_0}\frac{E}{g^2(E)}\frac{dg(E)}{dE}=0\iff\frac{d}{d\ln E}\Big(\frac{1}{g(E)}\Big)=-N_0 ,
$$

> **[RG flow of the BCS coupling]**
> 
> $$g(E)=\frac{g(\Lambda)}{1+N_0g(\Lambda)\ln\frac\Lambda E}\iff-\frac{1}{g(\Lambda)}=-\frac{1}{g(E)}+N_0\ln\frac\Lambda E$$
>

So it indeed checks out (consistent with the renormalized coupling above). The denominator can vanish: at weak coupling $|g|N_0\ll1$, the running coupling $g(E)$ becomes divergent at $E=E_\times=\Lambda\exp\big[\frac{1}{g(\Lambda)N_0}\big]\ll\Lambda$ $\Rightarrow$ some kind of instability occurs; here $\Delta_0=2E_\times\ll\Lambda$.

With $\Lambda\to\omega_D$, this is the same as the standard formula for $T=0$. We can regard $\Delta_0$ as a physically meaningful quantity, so the $T=0$ part of the effective potential is

$$
\mathcal V_0(\Delta)=N_0\Delta^2\Big(\ln\frac{\Delta}{\Delta_0}-\frac12\Big)\qquad(\text{minimal at }\Delta=\Delta_0\text{}).
$$

Adding the $\mathcal V_T$ part:

$$
\frac{\mathcal V_{\text{eff}}(\Delta)}{N_0\Delta_0^2}=\Big(\frac{\Delta}{\Delta_0}\Big)^2\Big(\ln\frac\Delta{\Delta_0}-\frac12\Big)-4\frac{T}{\Delta_0}\int_0^\infty\frac{d\xi}{\Delta_0}\ln\big(1+e^{-\sqrt{\xi^2+\Delta^2}/T}\big).
$$

Define the dimensionless quantities $\delta=\Delta/\Delta_0$, $t=T/\Delta_0$, $v_{\text{eff}}=\mathcal V_{\text{eff}}/N_0\Delta_0^2$:

$$
v_{\text{eff}}(\delta)=\delta^2\Big(\ln\delta-\frac12\Big)-4t\int_0^\infty dx\,\ln\big(1+e^{-\sqrt{x^2+\delta^2}/t}\big).
$$

Plotting it, we find $t_c=T_c/\Delta_0\simeq0.57$:

![Figure 9](/posts/finite-temperature-qft-note-10/fig_9.png)

It can also be computed exactly: setting $\dfrac{\partial v_{\text{eff}}(\delta)}{\partial\delta}=0$ (extremum condition) gives the gap equation ($T\neq0$):

$$
\int_0^\infty dx\Big[\frac{1}{\sqrt{x^2+1}}-\frac{1}{\sqrt{x^2+\delta^2}}\Big(1-\frac{2}{e^{\sqrt{x^2+\delta^2}/t}+1}\Big)\Big]=0 .
$$

> **[BCS critical temperature]**
>
> Substituting $\delta=0$ gives the critical temperature
> 
> $$\frac{T_c}{\Delta_0}=\frac{e^{\gamma_E}}{\pi}\simeq0.57 .$$
>

By measuring $T_c$ one can obtain $\Delta_0$.

## Nambu–Jona-Lasinio Model of QCD

$$
\mathcal L_{\text{NJL}}=\bar\psi\big(i\gamma^\mu\partial_\mu-\hat m_q\big)\psi+G\big[(\bar\psi\psi)^2+(\bar\psi i\gamma_5\vec\tau\psi)^2\big],
$$

$$
\psi=\begin{pmatrix}u\\ d\end{pmatrix}\;(\text{{flavor}}),\qquad u=\begin{pmatrix}u_r\\ u_g\\ u_b\end{pmatrix},\;\;d=\begin{pmatrix}d_r\\ d_g\\ d_b\end{pmatrix}\;(\text{{color}}),
$$

$\hat m_q=\operatorname{diag}(m_u,m_d)$; we can set $m_u\simeq m_d=m_0$.

The Lagrangian has an $SU(3)_c$ symmetry in the color space. In the ideal case $m_0=0$ (chiral limit), there is a symmetry under the flavor group

$$
SU(2)_L\times SU(2)_R=SU(2)_V\times SU(2)_A:
$$

$$
\text{vector (isospin)}:\;\psi\to\exp\Big(i\vec\alpha\cdot\frac{\vec\tau}{2}\Big)\psi,\qquad
\text{axial (chiral)}:\;\psi\to\exp\Big(i\vec\alpha'\cdot\frac{\vec\tau}{2}\gamma_5\Big)\psi .
$$

The free part of the Lagrangian also has $U(1)$ symmetries:

$$
\text{vector (baryon number)}:\;\psi\to\exp(i\theta)\psi,\qquad\text{axial (axial baryon number)}:\;\psi\to\exp(i\theta'\gamma_5)\psi .
$$

But the interaction breaks the axial baryon number $U(1)$.

$SU(2)_V$ has isospin partners that are observed in experiment; but the “chiral partners” related to $SU(2)_A$ are not observed

$$
\Rightarrow\quad SU(2)_L\times SU(2)_R\xrightarrow{\text{SSB}}SU(2)_V,
$$

**Hence there should be 3 Goldstone bosons**. They are not found experimentally, but the quarks are only slightly massive; if the quark mass is treated as a perturbation, one can regard the flavor chiral symmetry in QCD as spontaneously broken (SSB).

SSB occurs in a composite field, here $\bar\psi\psi$.

Interaction: $\mathcal L_I=G\big[(\bar\psi\psi)^2+(\bar\psi i\gamma_5\vec\tau\psi)^2\big]$. $G>0\Rightarrow$ attraction between quark and antiquark $\Rightarrow$ by analogy with BCS, we expect SSB with $\langle\bar\psi\psi\rangle\neq0$ $\Rightarrow$ again by analogy with BCS, perform a Hubbard–Stratonovich transformation, introducing the scalar field $\sigma$ and $\vec\pi=(\pi_1,\pi_2,\pi_3)$:

$$
Z=\int\!\mathcal D\bar\psi\mathcal D\psi\mathcal D\sigma\mathcal D\vec\pi\,\exp\Big\{\frac1\hbar S[\bar\psi,\psi,\sigma,\vec\pi]\Big\},\qquad
S=-\int_X\frac{\sigma^2+\vec\pi^2}{4G}+\int_X\bar\psi G^{-1}\psi,
$$

$$
G^{-1}=-\gamma^0\partial_\tau+i\vec\gamma\cdot\vec\nabla-m_0-\big[\sigma(X)+i\gamma_5\vec\tau\cdot\vec\pi(X)\big].
$$

Integrate out the fermion fields:

$$
Z=\int\!\mathcal D\sigma\mathcal D\vec\pi\,\exp\Big\{\frac1\hbar S_{\text{eff}}[\sigma,\vec\pi]\Big\},\qquad
S_{\text{eff}}[\sigma,\vec\pi]=-\int_X\frac{\sigma^2+\vec\pi^2}{4G}+\hbar\operatorname{Tr}\ln[G^{-1}] .
$$

**Here $\sigma\sim\bar\psi\psi$.** We want $\sigma$ to acquire a nonzero expectation value $\Rightarrow\langle\bar\psi\psi\rangle\neq0$. Again similar to BCS, we split $\sigma$ into the zero mode $\varphi$ and the quantum fluctuation $\tilde\sigma,\tilde{\vec\pi}$:

$$
\sigma(X)=\varphi+\sqrt\hbar\,\tilde\sigma(X),\qquad\vec\pi=0+\sqrt\hbar\,\tilde{\vec\pi}(X).
$$

Integrating out the quantum fluctuation gives the effective action

$$
\exp\Big\{\frac1\hbar\Gamma[\varphi]\Big\}=\int\!\mathcal D\tilde\sigma\mathcal D\tilde{\vec\pi}\,\exp\Big\{\frac1\hbar S_{\text{eff}}[\sigma,\vec\pi]\Big\}.
$$

Using the identity

$$
\operatorname{Tr}\ln G^{-1}=\operatorname{Tr}\ln\mathcal G_0^{-1}+\operatorname{Tr}\ln\big(1-\sqrt\hbar\,\mathcal G_0\Sigma\big),\qquad
\begin{cases}\mathcal G_0^{-1}=-\gamma^0\partial_\tau+i\vec\gamma\cdot\vec\nabla-(m_0+\varphi),\\ \Sigma=\tilde\sigma(X)+i\gamma_5\vec\tau\cdot\tilde{\vec\pi}(X),\end{cases}
$$

Expanding in powers of $\hbar$:

$$
\operatorname{Tr}\ln\big(1-\sqrt\hbar\,\mathcal G_0\Sigma\big)=-\sum_{n=1}^\infty\frac{\hbar^{n/2}}{n}\operatorname{Tr}(\mathcal G_0\Sigma)^n .
$$

One-loop approximation to order $O(\hbar)$: $\mathcal V_{\text{eff}}(\varphi)$ contains three terms:

\(i\) classical part $O(\hbar^0)$:

$$
\mathcal V^{(0)}_{\text{eff}}(\varphi)=-\frac TV\Big[-\int_X\frac{\varphi^2}{4G}\Big]=\frac{\varphi^2}{4G}.
$$

$G>0$, so the classical-level minimum is at $\varphi=0$, and no SSB occurs at this level.

\(ii\) mean-field part $O(\hbar^1)$:

$$
\mathcal V^{(1)}_{\text{eff,MF}}(\varphi)=-\frac TV\hbar\operatorname{Tr}\ln\mathcal G_0^{-1}.
$$

In momentum space

$$
\det[-\beta\mathcal G_0^{-1}(K)]=\prod_{n,k}\Big(\frac{k_n^2+\vec k^2+M^2}{T^2}\Big)^{2N_cN_f},
$$

$$
\begin{aligned}
\mathcal V^{(1)}_{\text{eff,MF}}(\varphi)&=-2\hbar N_cN_f\frac TV\sum_{n,k}\ln\Big(\frac{k_n^2+\vec k^2+M^2}{T^2}\Big)\\
&\overset{\substack{\hbar=1\\ \text{Matsubara sum}}}{=}-2N_cN_f\int\!\frac{d^3k}{(2\pi)^3}\Big[E_k+2T\ln\big(1+e^{-E_k/T}\big)\Big],
\end{aligned}
$$

$$
E_k=\sqrt{k^2+M^2},\qquad M=m_0+\varphi .
$$

\(iii\) quantum fluctuation at tree level (Gaussian fluctuation):

$$
\mathcal V^{(1)}_{\text{eff,GF}}(\varphi)=\frac TV\frac\hbar2\operatorname{Tr}\ln[D_\sigma^{-1}]+\frac TV\frac{3\hbar}{2}\operatorname{Tr}\ln[D_\pi^{-1}],
$$

$D_\sigma$ and $D_\pi$ come from the specific form of $S$ and cannot be simplified. But in the mean-field approximation this term is usually neglected. Hence

$$
\mathcal V^{\text{MF}}_{\text{eff}}(\varphi)=\mathcal V^{(0)}_{\text{eff}}(\varphi)+\mathcal V^{(1)}_{\text{eff,MF}}(\varphi)
=\frac{\varphi^2}{4G}-2N_cN_f\int\!\frac{d^3k}{(2\pi)^3}\Big[E_k+2T\ln\big(1+e^{-E_k/T}\big)\Big].
$$

If $m_0=0$, then $M=m_0+\varphi=\varphi$ is generated entirely by SSB. Here $\int\frac{d^3k}{(2\pi)^3}E_k$ still has a UV divergence, but unlike the $\varphi^4$ theory, this one is not renormalizable, so a cut-off must be introduced as a model parameter.

Cut-off in 4D:

$$
\int\!\frac{d^3k}{(2\pi)^3}E_k=\int\!\frac{d^4K_E}{(2\pi)^4}\ln\big(K_E^2+M^2\big)\equiv I_{4D}(M),
$$

$$
I_{4D}(M)=\frac{1}{8\pi^2}\int_0^\Lambda d|K_E|\,|K_E|^3\ln\big(|K_E|^2+M^2\big).
$$

Let $m=M/\Lambda$:

$$
I_{4D}(M)=\frac{\Lambda^4}{32\pi^2}\Big[m^2-m^4\ln\Big(1+\frac{1}{m^2}\Big)+\ln(1+m^2)\Big],
$$

> **[NJL effective potential ($T=0$, 4D cut-off)]**
> 
> $$\frac{\mathcal V_0(\varphi)}{\mathcal V_\Lambda}\equiv v_0(m)=\Big(\frac2g-1\Big)m^2-\ln(1+m^2)-m^4\ln\frac{m^2}{1+m^2},$$
> 
> $$\mathcal V_\Lambda\equiv\frac{N_cN_f\Lambda^4}{16\pi^2},\quad g\equiv\frac{N_cN_f}{2\pi^2}G\Lambda^2\;(\text{interaction strength}).$$
>

Chiral limit: $M=\varphi$, $m=\varphi/\Lambda$.

Analyzing the symmetry breaking of $v_0(m)$: here SSB occurs only when $g$ reaches a critical value $g_c$ (whereas in BCS, SSB occurs for arbitrarily small $g$). From the figure, $g_c\simeq1$:

![Figure 10](/posts/finite-temperature-qft-note-10/fig_10.png)

$g_c$ can also be determined analytically:

$$
v_0(m)=2\Big(\frac1g-1\Big)m^2+\frac12m^4-m^4\ln m^2+O(m^6),
$$

$$
\frac{dv_0}{dm}=0\;\;\&\;\;m=0\;\Rightarrow\;g_c=1\quad\text{or}\quad G_c=\frac{2\pi^2}{N_cN_f\Lambda^2}.
$$

No Fermi surface is involved here, whereas BCS has a Fermi surface; this is the origin of the difference from BCS $g_c=0$.

The above are the results for the $T$-indep part, i.e. the zero-temperature results. Now consider the symmetry restoration at finite temperature (2nd-order phase transition):

$$
\frac{\mathcal V_{\text{eff}}(\varphi)}{\mathcal V_\Lambda}\equiv v(m)=v_0(m)+v_T(m),
$$

$$
\begin{aligned}
v_T(m)&=-32t\int_0^\infty dx\,x^2\ln\big(1+e^{-\sqrt{x^2+m^2}/t}\big),\qquad t\equiv T/\Lambda\\
&\overset{\text{expand near }m\to0\text{}}{=}v_T(0)+\Big(32\int_0^\infty dy\,\frac{y}{e^y+1}\Big)t^2m^2+O(m^4)
\overset{\text{near }T_c}{=}v_T(0)+\frac{8\pi^2}{3}t^2m^2+O(m^4),
\end{aligned}
$$

$$
\Rightarrow\quad v(m)=2\Big(\frac1g-1+\frac{4\pi^2}{3}t^2\Big)m^2+O(m^4,\,m^4\ln m^2),
$$

> **[NJL chiral transition temperature]**
>
> $$t_c=\frac{T_c}{\Lambda}=\sqrt{\frac{3}{4\pi^2}\Big(1-\frac1g\Big)}$$
>

Phase diagram:

![Figure 11](/posts/finite-temperature-qft-note-10/fig_11.png)

## 6.5　Functional Renormalization Group (FRG)

Non-perturbative; does not rely on a small coupling const.

FRG $\to$ integrates over the momentum scale gradually, starting from the UV; FRG flow equation $\to$ solve for the effective action. The equation has only a one-loop structure, yet the FRG flow sums up all diagrams of all orders.

Effective average 1PI action $\Gamma_k[\varphi]$ depends on a momentum scale $k$. The FRG flow equation is a differential equation in the momentum scale $k$ for $\Gamma_k[\varphi]$, and its solution satisfies:

1.  $k\to\Lambda$, where $\Lambda$ is a scale in the UV momentum range: $\Gamma_k[\varphi]$ converges to the classical microscopic action,

$$
\lim_{k\to\Lambda}\Gamma_k[\varphi]\equiv\Gamma_\Lambda[\varphi]=S[\varphi];
$$

2.  $k\to0$, the IR limit: $\Gamma_k[\varphi]$ converges to the full 1PI effective action, including all thermal & quantum fluctuations,

$$
\lim_{k\to0}\Gamma_k[\varphi]=\Gamma[\varphi].
$$

### FRG flow equation

Modified generating functional:

$$
Z_k[J]=\int\!\mathcal D\phi\,\exp\Big\{S[\phi]+\Delta S_k[\phi]+\int_XJ(X)\phi(X)\Big\}=\exp\Big\{\Delta S_k\Big[\frac{\delta}{\delta J}\Big]\Big\}\underbrace{Z[J]}_{\text{usual generating functional}}.
$$

Smooth IR regulator term:

$$
\Delta S_k[\phi]\equiv-\frac12\int_{X,Y}\phi(X)R_k(X,Y)\phi(Y)=-\frac12\sum_Q\phi_{-Q}\frac{R_k(q)}{T^2}\phi_Q .
$$

Requirements: for $q\gg k$, $R_k(q)\to0$, **meaning that the momentum modes with $q\gg k$ have already contributed to the FRG flow**; for $q\ll k$, $R_k(q)\sim k^2$, **meaning that the $q\ll k$ modes not yet included in the FRG flow are given an artificial mass**. e.g.:

![Figure 12](/posts/finite-temperature-qft-note-10/fig_12.png)

After introducing the $\Delta S_k$ term, as usual, introduce the generating functional for connected $n$-point functions:

$$
W_k[J]\equiv\ln Z_k[J],
$$

$$
\text{one-point function}:\quad\frac{\delta W_k[J]}{\delta J(X)}=\langle\phi\rangle_{J,k}\equiv\varphi(X),
$$

**Conversely, if the $\varphi(X)$ field is known, the $J(X)$ field can be inferred; then $J=J[\varphi]$.**

$$
\text{two-point function}:\quad G_k^{(2)}(X,Y)=\frac{\delta^2W_k[J]}{\delta J(X)\delta J(Y)}=\frac{\delta\varphi(X)}{\delta J(Y)}=\langle\phi(X)\phi(Y)\rangle_{J,k}-\varphi(X)\varphi(Y).
$$

Define $t\equiv\ln(k/\Lambda)$ (**reflects the choice of parameter**):

$$
k\frac{\partial}{\partial k}=\frac{\partial}{\partial\ln(k/\Lambda)}\equiv\frac{\partial}{\partial t}.
$$

Hence

$$
\begin{aligned}
\frac{\partial W_k[J]}{\partial t}&=\frac{1}{Z_k[J]}\int\!\mathcal D\phi\,\frac{\partial\Delta S_k[\phi]}{\partial t}\,e^{S[\phi]+\Delta S_k[\phi]+\int_XJ\phi}\\
&=\frac{1}{Z_k[J]}\int\!\mathcal D\phi\,\Big[-\frac12\int_{X,Y}\phi(X)\frac{\partial}{\partial t}R_k(X,Y)\phi(Y)\Big]\times e^{S[\phi]+\Delta S_k[\phi]+\int_XJ\phi}\\
&=-\frac12\int_{X,Y}\Big[\partial_tR_k(X,Y)\underbrace{\frac{1}{Z_k[J]}\int\!\mathcal D\phi\,\phi(X)\phi(Y)\,e^{S[\phi]+\Delta S_k[\phi]+\int_XJ\phi}}_{\text{{using the definition of the two-point function}: }\langle\phi(X)\phi(Y)\rangle_{J,k}}\Big]\\
&=-\frac12\int_{X,Y}\partial_tR_k(X,Y)\,\langle\phi(X)\phi(Y)\rangle_{J,k}
=-\frac12\int_{X,Y}\partial_tR_k(X,Y)\big[G_k^{(2)}(Y,X)+\varphi(X)\varphi(Y)\big]\\
&=-\frac12\operatorname{Tr}_X\big[(\partial_tR_k)G_k^{(2)}\big]+\partial_t\big(\Delta S_k[\varphi]\big).
\end{aligned}
$$

($\varphi$ is independent of the model parameter $k$; it serves as the argument of the functional.)

Define the **1PI effective (average) action**:

$$
\Gamma_k[\varphi]\equiv W_k[J]-\Delta S_k[\varphi]-\int_XJ(X)\varphi(X).
$$

Take the functional derivative with respect to $\varphi(X)$:

$$
\frac{\delta\Gamma_k[\varphi]}{\delta\varphi(X)}=\int_Y\frac{\delta W_k[J]}{\delta J(Y)}\frac{\delta J(Y)}{\delta\varphi(X)}+\int_YR_k(X,Y)\varphi(Y)-\int_Y\frac{\delta J(Y)}{\delta\varphi(X)}\varphi(Y)-J(X)
$$

$$
=\int_YR_k(X,Y)\varphi(Y)-J(X),
$$

(Using $\langle\phi\rangle_{J,k}=\varphi$, the first and third terms cancel.) Further apply $\dfrac{\delta}{\delta\varphi(Y)}$:

$$
\frac{\delta J(X)}{\delta\varphi(Y)}=R_k(X,Y)-\Gamma_k^{(2)}(X,Y),\qquad\text{2-point vertex function}\quad\Gamma_k^{(2)}(X,Y)\equiv\frac{\delta^2\Gamma_k[\varphi]}{\delta\varphi(X)\delta\varphi(Y)} .
$$

$\Downarrow$

$$
\delta^{(4)}(X-Y)=\int_Z\frac{\delta J(X)}{\delta\varphi(Z)}\frac{\delta\varphi(Z)}{\delta J(Y)}=\int_Z\big[R_k(X,Z)-\Gamma_k^{(2)}(X,Z)\big]G_k^{(2)}(Z,Y)\qquad(\text{mutual inverses}),
$$

Hence

$$
G_k^{(2)}=\big[R_k-\Gamma_k^{(2)}\big]^{-1} .
$$

For fixed $\varphi$ & thus fixed $J[\varphi]$, the average 1PI effective action satisfies the flow equation:

$$
\frac{\partial\Gamma_k[\varphi]}{\partial t}=\frac{\partial W_k[J]}{\partial t}-\frac{\partial\Delta S_k[\varphi]}{\partial t}
=-\frac12\operatorname{Tr}_X\big[(\partial_tR_k)G_k^{(2)}\big]
=-\frac12\operatorname{Tr}_X\Big[(\partial_tR_k)\big[R_k-\Gamma_k^{(2)}\big]^{-1}\Big].
$$

> **[Wetterich equation (exact)]**
> 
> $$\partial_t\Gamma_k[\varphi]=-\frac12\operatorname{Tr}\Big[(\partial_tR_k)\big[R_k-\Gamma_k^{(2)}\big]^{-1}\Big] \qquad\Longleftrightarrow\qquad \frac12\;\text{(one-loop diagram: }\times\ \partial_tR_k\text{ insertion, shaded vertex }G_k^{(2)}\text{)}$$
>

If $D_t^{-1}$ is used as an approximation of $\Gamma_k^{(2)}$ (i.e. $R_k-\Gamma_k^{(2)}\approx D_t^{-1}+R_k$):

$$
\partial_t\Gamma_k[\varphi]=-\frac12\operatorname{Tr}\Big[(\partial_tR_k)\big[D_t^{-1}+R_k\big]^{-1}\Big]=-\frac12\partial_t\operatorname{Tr}\ln\big(D_t^{-1}+R_k\big).
$$

Integrating over $t=-\infty\to t=0$:

$$
\int_{-\infty}^{0}\partial_t\Gamma_k[\varphi]\,dt=S[\varphi]-\Gamma[\varphi]
=-\frac12\operatorname{Tr}\ln\big(D_t^{-1}+R_\infty\big)+\frac12\operatorname{Tr}\ln\big(D_t^{-1}+R_0\big)
=\frac12\operatorname{Tr}\ln D_t^{-1}+\text{const}.
$$

Dropping the (infinite) const, we have

$$
\Gamma[\varphi]\simeq S[\varphi]-\frac12\operatorname{Tr}\ln D_t^{-1},
$$

The result is then the one-loop approximation.

## References

1.  何联毅（Lianyi He）. Finite Temperature Field Theory（课程录像）. 清华大学; bilibili BV12b4y1t7Sg.
