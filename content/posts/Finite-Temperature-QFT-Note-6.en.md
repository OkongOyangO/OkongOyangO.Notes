---
title: "😱Finite-Temperature QFT Note (6) | Perturbation Theory, Finite-Temperature Feynman Diagrams, Finite-Temperature QED, Finite-Temperature QCD, Renormalization"
date: 2022-05-07T18:59:29+08:00
draft: false
math: true
tags: ["Finite-Temperature Field Theory", "Quantum Field Theory", "Path Integral", "Handwritten Notes"]
categories: ["Physics Notes"]
---

Still crash-coursing through finite-temperature field theory...

<!--more-->

This note covers finite-temperature perturbation theory for scalars, Dirac spinors and gauge fields. As in zero-temperature quantum field theory, we can draw Feynman diagrams to organize the perturbative expansion, which lets us study quantum electrodynamics and quantum chromodynamics at finite temperature (hot QED & hot QCD).

Using $\phi^4$ theory, this note introduces the concept of renormalization and makes the following point: as long as the zero-temperature quantum field theory has been properly renormalized, the temperature-dependent ultraviolet divergences (UV divergences) encountered at finite temperature are all removed. This resolves part of the divergence problems of finite-temperature quantum field theory and gives the lowest-order perturbative approximations in $\phi^4$ theory and in hot QED/QCD.

The remaining infrared divergence (IR divergence) problems are resolved by resummation of loop diagrams, which will be discussed in detail in the later chapter on Hard Thermal Loops.

**Handwritten original (PDF):** [ftqft_06_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/ftqft_06/ftqft_06_handwritten.pdf)

**LaTeX typeset version (PDF):** [ftqft_06_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/ftqft_06/ftqft_06_latex.pdf)

> Originally published on Zhihu (in Chinese): <https://zhuanlan.zhihu.com/p/510866401>

---

## 1　Perturbation Theory

$$
\begin{aligned}
Z&=\mathcal N\int\mathcal D\phi\,e^{S[\phi]}=\mathcal N\int\mathcal D\phi\,e^{S_0[\phi]}e^{S_I[\phi]}=\mathcal N\int\mathcal D\phi\,e^{S_0[\phi]}\sum_{n=0}^\infty\frac1{n!}(S_I[\phi])^n\\
&=\sum_{n=0}^\infty\frac1{n!}\mathcal N\int\mathcal D\phi\,(S_I[\phi])^ne^{S_0[\phi]}
=Z_0\sum_{n=0}^\infty\frac1{n!}\frac{\mathcal N\int\mathcal D\phi\,(S_I[\phi])^ne^{S_0[\phi]}}{\mathcal N\int\mathcal D\phi\,e^{S_0[\phi]}}\\
&=Z_0\sum_{n=0}^\infty\frac1{n!}\big\langle S_I[\phi]^n\big\rangle_0\equiv Z_0Z_I .
\end{aligned}
$$

**(1) $Z_I-1$ is the sum of all **vacuum diagrams**.**

$$
\begin{gathered}
Z_0[J]=\mathcal N\int\mathcal D\phi\,\exp\Big\{S_0[\phi]+\int_XJ(X)\phi(X)\Big\},\\
\phi(X)\exp\Big\{S_0[\phi]+\int_YJ(Y)\phi(Y)\Big\}=\frac{\delta}{\delta J(X)}\exp\Big\{S_0[\phi]+\int_YJ(Y)\phi(Y)\Big\}.
\end{gathered}
$$

Hence

$$
\begin{aligned}
\Rightarrow\ \big\langle(S_I[\phi])^n\big\rangle_{0,J}&=\frac{\mathcal N}{Z_0[J]}\int\mathcal D\phi\,(S_I[\phi])^n\exp\Big\{S_0[\phi]+\int_YJ(Y)\phi(Y)\Big\}\\
&=\frac{\mathcal N}{Z_0[J]}\int\mathcal D\phi\,\Big(S_I\Big[\frac{\delta}{\delta J(X)}\Big]\Big)^n\exp\Big\{S_0[\phi]+\int_YJ(Y)\phi(Y)\Big\}\\
&=\frac1{Z_0[J]}\Big(S_I\Big[\frac{\delta}{\delta J(X)}\Big]\Big)^nZ_0[J],
\end{aligned}
$$

$$
Z_I[J]=\sum_{n=0}^\infty\frac1{n!}\frac1{Z_0[J]}\Big(S_I\Big[\frac{\delta}{\delta J(X)}\Big]\Big)^nZ_0[J],\qquad
Z_I[J]-1=\sum_{n=1}^\infty\frac1{n!}\frac1{Z_0[J]}\Big(S_I\Big[\frac{\delta}{\delta J(X)}\Big]\Big)^nZ_0[J],
$$

$$
Z_0[J]=Z_0[0]\exp\Big\{\frac12\int_X\int_YJ(X)D(X-Y)J(Y)\Big\}.
$$

**(2) $\ln Z_I$ is the sum of all **connected diagrams**.**

$$
\langle A_1A_2\cdots A_n\rangle_c=\langle\tilde A_1\tilde A_2\cdots\tilde A_n\rangle,\qquad \tilde A=A-\langle A\rangle;
$$

$$
\ln Z_I=\langle S_I\rangle_{0,c}+\frac12\langle S_I^2\rangle_{0,c}+\cdots=\sum_{n=1}^\infty\frac1{n!}\big\langle(S_I[\phi])^n\big\rangle_{0,c}.
$$

## 2　Perturbations

1.  $\phi^4$ theory:

$$
\mathcal L_0=\frac12\big(\partial_\mu\phi\,\partial^\mu\phi-m^2\phi^2\big),\qquad \mathcal L_I=-\lambda\phi^4 .
$$

2.  Yukawa theory:

$$
\mathcal L_0=\bar\psi(i\partial\!\!\!/-M)\psi+\frac12\big(\partial_\mu\phi\,\partial^\mu\phi-m^2\phi^2\big),\qquad \mathcal L_I=g\bar\psi\phi\psi=g\phi\bar\psi\psi .
$$

3.  QED (covariant gauge):

$$
\mathcal L_0=\bar\psi(i\partial\!\!\!/-M)\psi-\frac12(\partial_\mu A_\nu-\partial_\nu A_\mu)\partial^\mu A^\nu-\frac1{2\xi}(\partial_\mu A^\mu)^2+(\partial^\mu\bar C)(\partial_\mu C),\qquad
         \mathcal L_I=-e\bar\psi\gamma^\mu A_\mu\psi .
$$

4.  QCD (covariant gauge):

$$
\begin{aligned}
      \mathcal L_0&=\sum_{f=1}^{N_f}\sum_{i=1}^{N_c}\bar\psi_i^f(i\partial\!\!\!/-M_f)\psi_i^f-\frac12\sum_{a=1}^{N_c^2-1}(\partial_\mu A_\nu^a-\partial_\nu A_\mu^a)\partial^\mu A_a^\nu
      -\frac1{2\xi}(\partial^\mu A_\mu^a)^2+\underbrace{(\partial^\mu\bar C_a)(\partial_\mu C_a)}_{\text{ghost field}},\\
      \mathcal L_I&=g\sum_{f=1}^{N_f}\sum_{i,j=1}^{N_c}\sum_{a=1}^{N_c^2-1}\bar\psi_i^f\gamma^\mu A_\mu^aT^a_{ij}\psi_j^f+gf^{abc}(\partial_\mu\bar C_a)A_b^\mu C_c\\
      &\quad-g\sum_{a,b,c=1}^{N_c^2-1}f^{abc}A_a^\mu A_b^\nu\partial_\mu A_\nu^c-\frac{g^2}4\sum_{a,b,c,d,e=1}^{N_c^2-1}f^{abe}f^{cde}A_a^\mu A_b^\nu A_\mu^cA_\nu^d .
      \end{aligned}
$$

Ghost field $\Rightarrow$ computing the Faddeev–Popov determinant.

## 3　$\phi^4$ theory

$$
\ln Z_I=-\lambda\int_X\langle\phi^4(X)\rangle_{0,c}+O(\lambda^2),\qquad
\int_X\langle\phi^4(X)\rangle_0\equiv\int_X\Big\{\frac{\int\mathcal D\phi\,\phi^4(X)e^{S_0[\phi]}}{\int\mathcal D\phi\,e^{S_0[\phi]}}\Big\}.
$$

Using $\phi(X)=\sqrt{\frac\beta V}\sum_Ke^{-iK\cdot X}\phi_K$:

$$
\int_X\langle\phi^4(X)\rangle_0=\Big(\frac\beta V\Big)^2\sum_{K_1\cdots K_4}\frac{\int\mathcal D\phi_K\,\phi_{K_1}\phi_{K_2}\phi_{K_3}\phi_{K_4}e^{S_0[\phi]}}{\int\mathcal D\phi_K\,e^{S_0[\phi]}}\int_Xe^{-i(K_1+K_2+K_3+K_4)\cdot X},
$$

$$
\mathcal D\phi_K\equiv d\phi_0\prod_{K>0}d\mathrm{Re}\,\phi_K\,d\mathrm{Im}\,\phi_K,\qquad
S_0[\phi]=-\frac12\sum_K\frac{D_0^{-1}(K)}{T^2}\phi_K\phi_{-K},
$$

$$
D_0^{-1}(K)=m^2-K^2=\omega_n^2+E_k^2 .
$$

This is nonzero only when $K_1,K_2,K_3,K_4$ pair up: (1) $K_1=-K_2$, $K_3=-K_4$; (2) $K_1=-K_3$, $K_2=-K_4$; (3) $K_1=-K_4$, $K_2=-K_3$. Hence

$$
\begin{aligned}
\int_X\langle\phi^4(X)\rangle_0&=\Big(\frac\beta V\Big)^2\sum_{K_1,K_2,K_3,K_4}\frac VT\frac1{\int\mathcal D\phi_K\,e^{S_0[\phi]}}\int\mathcal D\phi_K\,e^{S_0[\phi]}\phi_{K_1}\phi_{K_2}\phi_{K_3}\phi_{K_4}\\
&\qquad\times\Big[\delta^{(4)}_{K_1,-K_2}\delta^{(4)}_{K_3,-K_4}+\delta^{(4)}_{K_1,-K_3}\delta^{(4)}_{K_2,-K_4}+\delta^{(4)}_{K_1,-K_4}\delta^{(4)}_{K_2,-K_3}\Big]\\
&=\frac3{T^2V^2}\frac VT\sum_{K_1,K_2}\frac{\int\mathcal D\phi_K\,e^{S_0[\phi]}\phi_{K_1}\phi_{-K_1}\phi_{K_2}\phi_{-K_2}}{\int\mathcal D\phi_K\,e^{S_0[\phi]}} .
\end{aligned}
$$

where

$$
\exp(S_0[\phi])=\exp\Big[-\frac12\frac{D_0^{-1}(0)}{T^2}\phi_0^2\Big]\prod_{K>0}\exp\Big\{-\frac{D_0^{-1}(K)}{T^2}\big[(\mathrm{Re}\,\phi_K)^2+(\mathrm{Im}\,\phi_K)^2\big]\Big\}.
$$

For $K_1=0$:

$$
\frac{\int d\phi_0\,\phi_0^2\,e^{-\frac12\frac{D_0^{-1}(0)}{T^2}\phi_0^2}}{\int d\phi_0\,e^{-\frac12\frac{D_0^{-1}(0)}{T^2}\phi_0^2}}=T^2D_0(0);
$$

For $K_1\neq0$:

$$
\frac{\int d\mathrm{Re}\,\phi_{K_1}d\mathrm{Im}\,\phi_{K_1}\big[(\mathrm{Re}\,\phi_{K_1})^2+(\mathrm{Im}\,\phi_{K_1})^2\big]\exp\{\cdots\}}{\int d\mathrm{Re}\,\phi_{K_1}d\mathrm{Im}\,\phi_{K_1}\exp\{\cdots\}}
=\frac{\int_0^\infty dr\,r^3\exp\big[-\frac{D_0^{-1}(K_1)}{T^2}r^2\big]}{\int_0^\infty dr\,r\exp\big[-\frac{D_0^{-1}(K_1)}{T^2}r^2\big]}=T^2D_0(K_1).
$$

Hence

$$
\int_X\langle\phi^4(X)\rangle_0=3\frac VT\Big[\frac TV\sum_{K_1}D_0(K_1)\Big]\Big[\frac TV\sum_{K_2}D_0(K_2)\Big]=3\frac VT\Big[\frac TV\sum_KD_0(K)\Big]^2,
$$

$$
\ln Z_I=-\lambda\int_X\langle\phi^4(X)\rangle_{0,c}=-3\lambda\frac VT\mathcal T^2+O(\lambda^2).
$$

![Figure 1](/posts/finite-temperature-qft-note-6/fig_1.png)

The square of the tadpole diagram: the **double bubble diagram**.

## 3.1　Matsubara sum

$$
T\sum_{n=-\infty}^{+\infty}D_0(-i\omega_n,\vec k)=T\sum_{n=-\infty}^{+\infty}\frac1{\omega_n^2+E_k^2}=\frac1E\Big(\frac12+\frac1{e^{\beta E}-1}\Big),
$$

$$
\mathcal T=\int\frac{d^3k}{(2\pi)^3}\frac1{E_k}\Big(\underbrace{\frac12}_{\text{divergent vacuum term}}+\underbrace{\frac1{e^{\beta E_k}-1}}_{\text{convergent thermal contribution}}\Big).
$$

The divergent vacuum term is the same as the mass renormalization at one-loop level. For a massless boson:

$$
\mathcal T_T=\int\frac{d^3k}{(2\pi)^3}\frac1{E_k}\frac1{e^{\beta E_k}-1}=\frac1{2\pi^2}\int_0^\infty dk\,k^2\frac1k\frac1{e^{k/T}-1}
=\frac{T^2}{2\pi^2}\int_0^\infty dx\,\frac{x}{e^x-1}=\frac{T^2}{12}.
$$

> **[First-order pressure of $\phi^4$ theory]**
> 
> $$p_I=\frac TV\ln Z_I=-3\lambda\mathcal T^2+O(\lambda^2)=-\frac{\lambda}{48}T^4+O(\lambda^2).$$
>

## 4　Feynman rules

$$
Z_0[J]=Z_0[0]\exp\Big\{\frac12\int_X\int_YJ(X)D(X-Y)J(Y)\Big\},\qquad
Z_I[J]=\sum_{n=0}^\infty\frac1{n!}\frac1{Z_0[J]}\Big(S_I\Big[\frac{\delta}{\delta J(X)}\Big]\Big)^nZ_0[J],
$$

$$
\frac{Z[J]}{Z_0}=\exp\Big\{S_I\Big[\frac{\delta}{\delta J}\Big]\Big\}\exp\Big\{\frac12\int_X\int_YJ(X)D_0(X-Y)J(Y)\Big\}.
$$

> **[Finite-temperature Feynman rules ($\phi^4$)]**
>
> 1.  $n$-th order: $n$ vertices;
>
> 2.  combinatorial factor $1/n!$;
>
> 3.  each vertex: $-\lambda$, $\dfrac VT\delta^{(4)}_{K_f,K_i}=(2\pi)^3\delta^{(3)}(\vec k_f-\vec k_i)\dfrac1T\delta_{n_fn_i}$;
>
> 4.  internal line $=$ thermal propagator $D_0(K)=\dfrac1{m^2-K^2}=\dfrac1{E_k^2-k_0^2}=\dfrac1{\omega_n^2+E_k^2}$;
>
> 5.  internal momenta are summed (integrated) over: $\dfrac TV\sum_K\equiv T\sum_n\int\dfrac{d^3k}{(2\pi)^3}$.

From this we can compute the second-order perturbation of $\phi^4$ theory: two vertices $\times\ \times\ \to$

![Figure 2](/posts/finite-temperature-qft-note-6/fig_2.png)

$$
\begin{aligned}
24\ \text{(basketball, internal lines }K_1,\dots,K_4\text{)}&=24\frac1{2!}(-\lambda)^2\Big(\frac TV\Big)^4\sum_{K_1}\sum_{K_2}\sum_{K_3}\sum_{K_4}\Big[\frac VT\delta^{(4)}_{K_1+K_2+K_3+K_4,0}\Big]^2\\
&\qquad\times D_0(K_1)D_0(K_2)D_0(K_3)D_0(K_4),\\
72\ \text{(bubble chain)}&=72\frac1{2!}(-\lambda)^2\Big(\frac TV\Big)^4\sum_{K_1}\sum_{K_2}\sum_{K_3}\sum_{K_4}\Big[\frac VT\delta^{(4)}_{K_1+K_2+K_3,K_1}\Big]\\
&\qquad\times\Big[\frac VT\delta^{(4)}_{K_2+K_3+K_4,K_4}\Big]\\
&\qquad\times D_0(K_1)D_0(K_2)D_0(K_3)D_0(K_4),
\end{aligned}
$$

> **[Second order of $\phi^4$ theory]**
> 
> $$\begin{aligned} \ln Z_I^{(2)}&=36\lambda^2\frac VT\Big[\frac TV\sum_KD_0(K)\Big]^2\frac TV\sum_QD_0(Q)D_0(-Q)\\ &\quad+12\lambda^2\frac VT\Big(\frac TV\Big)^3\sum_{K,P,Q}\big[D_0(K)D_0(Q)D_0(P)D_0(-K-Q-P)\big]. \end{aligned}$$
>

No $(\delta^{(4)}_{K,Q})^2$ anomaly appears, because here it is a Kronecker delta, whose value is 1.

## 5　Feynman rules for Yukawa theory

![Figure 3](/posts/finite-temperature-qft-note-6/fig_3.png)

*Labels: 为 = are.*

**For a closed fermion loop, a factor of $(-1)$ must be included.**

The lowest order is second order:

![Figure 4](/posts/finite-temperature-qft-note-6/fig_4.png)

The corresponding contribution is:

$$
\begin{aligned}
\ln Z_I^{(2)}&=\big(\text{dumbbell}\big)-\big(\text{loop with chord}\big)\\
&=\frac1{2!}g^2\frac VT\Big\{\frac TV\sum_K\sum_\alpha[S_0(K)]_{\alpha\alpha}\Big\}^2D_0(0)\\
&\quad-\frac1{2!}g^2\frac VT\Big(\frac TV\Big)^2\sum_{K,P}\sum_{\alpha,\beta}[S_0(K)]_{\alpha\beta}[S_0(P)]_{\beta\alpha}D_0(P-K).
\end{aligned}
$$

Using the trace, this can be written as

> **[Second order of Yukawa theory]**
> 
> $$\ln Z_I^{(2)}=\frac1{2!}g^2\frac VT\Big\{\frac TV\sum_K\operatorname{Tr}[S_0(K)]\Big\}^2D_0(0)-\frac1{2!}g^2\frac VT\Big(\frac TV\Big)^2\sum_{K,P}\operatorname{Tr}[S_0(K)S_0(P)]D_0(P-K).$$
>

## 6　Spectral density & mixed representation of the propagator

Purpose: to simplify the computation of loop diagrams.

**Cauchy integral formula**: $\displaystyle\Delta(z)=\frac1{2\pi i}\oint_Cdz'\,\frac{\Delta(z')}{z'-z}$.

If $\Delta(z)$ has singularities only on the real axis, we can use the contour shown in the figure on the right, so that

$$
\begin{aligned}
\Delta(z)&=\frac1{2\pi i}\int_{-\infty+i\eta}^{+\infty+i\eta}dz'\frac{\Delta(z')}{z'-z}-\frac1{2\pi i}\int_{-\infty-i\eta}^{+\infty-i\eta}dz'\frac{\Delta(z')}{z'-z}\\
&=\frac1{2\pi i}\int_{-\infty}^{+\infty}d\omega\frac{\Delta(\omega+i\eta)}{\omega-z+i\eta}-\frac1{2\pi i}\int_{-\infty}^{+\infty}d\omega\frac{\Delta(\omega-i\eta)}{\omega-z-i\eta}.
\end{aligned}
$$

The large arcs contribute 0, because $\lim_{|z|\to\infty}\Delta(z)=0$.

![Figure 5](/posts/finite-temperature-qft-note-6/fig_5.png)

**If for $\omega\in\mathbb R$ we have $\Delta(\omega)\in\mathbb R$,** then (expanding around $\omega\in\mathbb R$, the values $\Delta(\omega\pm i\eta)$ should be complex conjugates of each other)

$$
\Delta(\omega+i\eta)-\Delta(\omega-i\eta)=\Delta(\omega+i\eta)-\Delta^*(\omega+i\eta)=2i\,\mathrm{Im}\,\Delta(\omega+i\eta).
$$

Let $\rho(\omega)=2\,\mathrm{Im}\,\Delta(\omega+i\eta)$; this gives the **spectral representation**:

> **[Spectral representation]**
> 
> $$\Delta(z)=\frac1{2\pi}\int_{-\infty}^{+\infty}d\omega\,\frac{\rho(\omega)}{\omega-z},\qquad \rho(\omega)=2\,\mathrm{Im}\,\Delta(\omega+i\eta).$$
>

Take $z=\nu+i\delta$, with $\delta>\eta$ also $0^+$:

$$
\begin{aligned}
\Delta(\nu+i\delta)&=\frac1{2\pi}\int_{-\infty}^{+\infty}d\omega\frac{\rho(\omega)}{\omega-\nu-i\delta}
=\frac1{2\pi}P\!\int_{-\infty}^{+\infty}d\omega\frac{\rho(\omega)}{\omega-\nu}+\frac i2\int_{-\infty}^{+\infty}d\omega\,\rho(\omega)\delta(\omega-\nu)\\
&=\frac1{2\pi}P\!\int_{-\infty}^{+\infty}d\omega\frac{\rho(\omega)}{\omega-\nu}+\frac i2\rho(\nu).
\end{aligned}
$$

Here we used $\frac1{x-i\eta}=P\frac1x+i\pi\delta(x)$, **which separates the real & imaginary parts.** Hence $\mathrm{Im}\,\Delta(\nu+i\delta)=\frac12\rho(\nu)$, which brings us back to the definition of the spectral density. This formula can be used to compute the spectral representation.

## 6.1　Spectral representation of the free thermal propagator

$$
D_0(K)=D_0(k_0=-i\omega_n,\vec k)=\frac1{E_k^2-k_0^2}.
$$

Now extend the range of $k_0$ from $\{-i\omega_n\}$ to $\mathbb C$, keeping the expression above. **Check that the conditions above are satisfied**: (1) the poles are only at $\pm E_k\in\mathbb R$; (2) it is analytic for $|\mathrm{Im}\,z|>0$; (3) $\lim_{|k_0|\to\infty}D_0(K)=0$. Therefore

$$
D_0(k_0=-i\omega_n,\vec k)=\frac1{2\pi}\int_{-\infty}^{+\infty}d\omega\,\frac{\rho_0(\omega,\vec k)}{\omega+i\omega_n},\qquad n\neq0;
$$

The case $n=0$ can be reached by a suitable analytic continuation.

Here

$$
\begin{aligned}
\rho_0(\omega,\vec k)&=2\,\mathrm{Im}\,D_0(\omega+i\eta,\vec k)=2\,\mathrm{Im}\Big[\frac1{E_k^2-(\omega+i\eta)^2}\Big]\\
&=\frac2{2E_k}\mathrm{Im}\Big[\frac1{E_k-\omega-i\eta}+\frac1{E_k+\omega+i\eta}\Big]\\
&=\frac1{E_k}\mathrm{Im}\Big[P\frac1{E_k-\omega}+i\pi\delta(E_k-\omega)+P\frac1{E_k+\omega}-i\pi\delta(E_k+\omega)\Big]\\
&=\frac\pi{E_k}\big[\underbrace{\delta(E_k-\omega)}_{\text{particle}}-\underbrace{\delta(E_k+\omega)}_{\text{antiparticle}}\big].
\end{aligned}
$$

This shows the information about the elementary-excitation spectrum.

**Odd-function property**: $\rho_0(-\omega,\vec k)=-\rho_0(\omega,\vec k)$.

If $\rho_0$ is broadened, the width is inversely proportional to the lifetime.

![Figure 6](/posts/finite-temperature-qft-note-6/fig_6.png)

## 7　Mixed representation of the propagator

Fourier transform the imaginary-time part:

$$
\begin{cases}
D_0(k_0=-i\omega_n,\vec k)\equiv\displaystyle\int_0^\beta d\tau\,e^{-i\omega_n\tau}\bar D_0(\tau,\vec k),\\[3mm]
\bar D_0(\tau,\vec k)\equiv T\displaystyle\sum_ne^{i\omega_n\tau}D_0(k_0=-i\omega_n,\vec k).
\end{cases}
$$

Using the spectral representation:

$$
\bar D_0(\tau,\vec k)=T\sum_ne^{i\omega_n\tau}D_0(k_0=-i\omega_n,\vec k)=T\sum_ne^{i\omega_n\tau}\int_{-\infty}^{+\infty}\frac{d\omega}{2\pi}\frac{\rho_0(\omega,\vec k)}{\omega+i\omega_n},
$$

$$
\bar D_0(\tau,\vec k)=\int_{-\infty}^{+\infty}\frac{d\omega}{2\pi}\rho_0(\omega,\vec k)\,\underbrace{T\sum_n\frac{e^{i\omega_n\tau}}{\omega+i\omega_n}}_{\text{new Matsubara sum}}.
$$

**But there is an exponential factor, so the contour must be chosen with care.** Let $f(k_0)=\dfrac{e^{-k_0\tau}}{\omega-k_0}$:

$$
\begin{aligned}
T\sum_nf(-i\omega_n)&=\frac1{2\pi i}\int_{\|}dk_0\,f(k_0)\,\frac12\coth\Big(\frac{\beta k_0}2\Big)\\
&=\frac1{2\pi i}\int_{\uparrow}dk_0\,f(k_0)\underbrace{\Big(\frac12+\frac1{e^{\beta k_0}-1}\Big)}_{\frac12\coth(\frac{\beta k_0}2)}
-\frac1{2\pi i}\int_{\uparrow}dk_0\,f(-k_0)\underbrace{\Big(\frac12+\frac1{e^{-\beta k_0}-1}\Big)}_{\frac12\coth(-\frac{\beta k_0}2)}\\
&=\frac1{2\pi i}\int_{\uparrow}dk_0\,\big[f(k_0)+f(-k_0)\big]\Big(\frac12+\frac1{e^{\beta k_0}-1}\Big)\\
&=\frac1{2\pi i}\int_{\uparrow}dk_0\,\frac12\big[f(k_0)+f(-k_0)\big]
+\frac1{2\pi i}\int_{\uparrow}dk_0\,\big[\underbrace{f(k_0)}_{\frac{e^{-k_0\tau}}{\omega-k_0}}+\underbrace{f(-k_0)}_{\frac{e^{k_0\tau}}{\omega+k_0}}\big]\frac1{e^{\beta k_0}-1}\\
&=\frac1{2\pi i}\Big(\int_{\uparrow}dk_0\,\frac12f(k_0)-\int_{\downarrow}d(-k_0)\,\frac12f(-k_0)\Big)
+\frac1{2\pi i}\oint_{\supset}dk_0\,\big[f(k_0)+f(-k_0)\big]\frac1{e^{\beta k_0}-1}\\
&=\frac1{2\pi i}\oint_{\supset}dk_0\,f(k_0)+\frac1{2\pi i}\oint_{\supset}dk_0\,\big[f(k_0)+f(-k_0)\big]\frac1{e^{\beta k_0}-1}.
\end{aligned}
$$

($\oint_\supset$: clockwise contour closed to the right.)

$$
\begin{aligned}
\omega>0\text{:}\quad\text{LHS}&=-\operatorname{Res}f\Big|_{k_0=\omega}-\operatorname{Res}\big[f(k_0)+f(-k_0)\big]\frac1{e^{\beta k_0}-1}\Big|_{k_0=\omega}\\
&=e^{-\omega\tau}+e^{-\omega\tau}\frac1{e^{\beta\omega}-1};\\
\omega<0\text{:}\quad\text{LHS}&=-\operatorname{Res}\big[f(k_0)+f(-k_0)\big]\frac1{e^{\beta k_0}-1}\Big|_{k_0=-\omega}\\
&=-e^{-\omega\tau}\frac1{e^{-\beta\omega}-1}=-e^{-\omega\tau}\Big(\frac{e^{-\beta\omega}}{e^{-\beta\omega}-1}-1\Big)\\
&=-e^{-\omega\tau}\Big(\frac1{1-e^{\beta\omega}}-1\Big)=e^{-\omega\tau}\Big(1+\frac1{e^{\beta\omega}-1}\Big).
\end{aligned}
$$

The results are the same. Hence

> **[Mixed representation]**
> 
> $$\begin{aligned} \bar D_0(\tau,\vec k)&=\int_{-\infty}^{+\infty}\frac{d\omega}{2\pi}\rho_0(\omega,\vec k)\,T\sum_n\frac{e^{i\omega_n\tau}}{\omega+i\omega_n}\\ &=\int_{-\infty}^{+\infty}\frac{d\omega}{2\pi}\rho_0(\omega,\vec k)\,e^{-\omega\tau}\big[1+n_B(\omega)\big],\qquad n_B=\frac1{e^{\beta\omega}-1}. \end{aligned}$$
>

For the free scalar propagator, $\rho_0(\omega,\vec k)=\frac\pi{E_k}\big[\delta(E_k-\omega)-\delta(E_k+\omega)\big]$:

$$
\begin{aligned}
\bar D_0(\tau,\vec k)&=\int_{-\infty}^{+\infty}\frac{d\omega}{2\pi}\rho_0(\omega,\vec k)e^{-\omega\tau}\big[1+n_B(\omega)\big]\\
&=\int_{-\infty}^{+\infty}\frac{d\omega}{2\pi}\frac\pi{E_k}\big[\delta(E_k-\omega)-\delta(E_k+\omega)\big]e^{-\omega\tau}\big[1+n_B(\omega)\big]\\
&=\frac1{2E_k}\Big\{e^{-E_k\tau}\big[1+n_B(E_k)\big]-e^{E_k\tau}\big[1+n_B(-E_k)\big]\Big\},
\end{aligned}
$$

using $n_B(E)+n_B(-E)=-1$. The spectral representation simplifies the computation.

## 7.1　Computing with the mixed representation

**Example 1** Tadpole diagram

$$
\begin{aligned}
\mathcal T&\equiv\frac TV\sum_KD_0(K)\\
&=\int\frac{d^3k}{(2\pi)^3}T\sum_nD_0(K)=\int\frac{d^3k}{(2\pi)^3}T\sum_nD_0(K)e^{-i\omega_n(\tau=0)}=\int\frac{d^3k}{(2\pi)^3}\bar D_0(\tau=0,\vec k)\\
&=\int\frac{d^3k}{(2\pi)^3}\frac1{2E_k}\big[1+2n_B(E_k)\big]=\int\frac{d^3k}{(2\pi)^3}\frac1{E_k}\Big(\frac12+\frac1{e^{\beta E_k}-1}\Big).
\end{aligned}
$$

Mainly used to simplify computations in QED.

**Example 2** Dirac field propagator

$$
S_0(K)=(M-K\!\!\!/-\mu\gamma^0)^{-1}=\frac{M+K\!\!\!/+\mu\gamma^0}{M^2+\vec k^2-(k_0+\mu)^2}=\frac{M+K_\mu\gamma^\mu+\mu\gamma^0}{E_k^2-(k_0+\mu)^2}.
$$

Introduce the **projection operators for $\pm$ energy states**:

$$
\Lambda_k^\pm\equiv\frac{E_k\pm\gamma^0(\vec\gamma\cdot\vec k+M)}{2E_k},\qquad
\Lambda_k^++\Lambda_k^-=1,\quad(\Lambda_k^\pm)^2=\Lambda_k^\pm,\quad\Lambda_k^\pm\Lambda_k^\mp=0,
$$

Furthermore, $(\Lambda_k^++\Lambda_k^-)\gamma^0=\gamma^0$ and $(\Lambda_k^+-\Lambda_k^-)\gamma^0=\dfrac{M-\vec\gamma\cdot\vec k}{E_k}$. The Dirac propagator can then be decomposed:

$$
\begin{aligned}
S_0(K)&=\frac{(k_0+\mu)\gamma^0-\vec\gamma\cdot\vec k+M}{E_k^2-(k_0+\mu)^2}
=\frac{(k_0+\mu)(\Lambda_k^++\Lambda_k^-)\gamma^0+E_k(\Lambda_k^+-\Lambda_k^-)\gamma^0}{(E_k+k_0+\mu)(E_k-k_0-\mu)}\\
&=\frac{(k_0+\mu+E_k)\Lambda_k^++(k_0+\mu-E_k)\Lambda_k^-}{(E_k+k_0+\mu)(E_k-k_0-\mu)}\gamma^0
=-\sum_{\eta=\pm}\frac1{k_0+\mu-\eta E_k}\Lambda_k^\eta\gamma^0 .
\end{aligned}
$$

> **[Positive/negative-energy decomposition of the Dirac propagator]**
> 
> $$S_0(K)=\sum_{\eta=\pm}S_0^\eta(K)\,\Lambda_k^\eta\gamma^0,\qquad S_0^\eta(K)=-\frac1{k_0+\mu-\eta E_k}\quad\text{(propagators of positive/negative energy)}.$$
>

$S_0^\eta$ is a scalar, and the internal degrees of freedom sit in $\Lambda_k^\eta\gamma^0$ $\to$ we can use the spectral theorem derived earlier for the scalar field:

$$
S_0^\eta(K)=\int_{-\infty}^{+\infty}\frac{d\omega}{2\pi}\frac{\rho_0^\eta(\omega,\vec k)}{\omega-k_0},
$$

$$
\rho_0^\eta(\omega,\vec k)=2\,\mathrm{Im}\,S_0^\eta(\omega+i\delta,\vec k)=2\,\mathrm{Im}\Big(-\frac1{\omega+i\delta+\mu-\eta E_k}\Big)=2\pi\delta(\omega+\mu-\eta E_k).
$$

Similarly, we can write down the mixed representation of the thermal propagator $S_0^\eta(K)$:

$$
\bar S_0^\eta(\tau,\vec k)=T\sum_ne^{i\omega_n\tau}S_0^\eta(K),\qquad S_0^\eta(K)=\int_0^\beta d\tau\,e^{-i\omega_n\tau}\bar S_0^\eta(\tau,\vec k).
$$

Using the spectral representation:

$$
\bar S_0^\eta(\tau,\vec k)=\int_{-\infty}^{+\infty}\frac{d\omega}{2\pi}\rho_0^\eta(\omega,\vec k)\,\underbrace{T\sum_ne^{i\omega_n\tau}\frac1{\omega+i\omega_n}}_{\text{not yet computed: fermionic Matsubara sum}} .
$$

## 7.2　Fermionic mixed representation

Let $f(k_0)=\dfrac{e^{-k_0\tau}}{\omega-k_0}$, $\frac12\tanh\frac{\beta k_0}2=\Big(\frac12-\frac1{e^{\beta k_0}+1}\Big)$:

$$
\begin{aligned}
T\sum_nf(-i\omega_n)&=\frac1{2\pi i}\int_{\|}dk_0\,f(k_0)\,\frac12\tanh\Big(\frac{\beta k_0}2\Big)\\
&=\frac1{2\pi i}\int_{\uparrow}dk_0\,f(k_0)\underbrace{\Big(\frac12-\frac1{e^{\beta k_0}+1}\Big)}_{\frac12\tanh(\frac{\beta k_0}2)}
-\frac1{2\pi i}\int_{\uparrow}dk_0\,f(-k_0)\underbrace{\Big(\frac12-\frac1{e^{-\beta k_0}+1}\Big)}_{\frac12\tanh(-\frac{\beta k_0}2)}\\
&=\frac1{2\pi i}\int_{\uparrow}dk_0\,\big[f(k_0)+f(-k_0)\big]\underbrace{\Big(\frac12-\frac1{e^{\beta k_0}+1}\Big)}_{\frac12\tanh(\frac{\beta k_0}2)}\\
&=\frac1{2\pi i}\int_{\uparrow}dk_0\,\frac12\big[f(k_0)+f(-k_0)\big]
-\frac1{2\pi i}\int_{\uparrow}dk_0\,\big[\underbrace{f(k_0)}_{\frac{e^{-k_0\tau}}{\omega-k_0}}+\underbrace{f(-k_0)}_{\frac{e^{k_0\tau}}{\omega+k_0}}\big]\frac1{e^{\beta k_0}+1}\\
&=\frac1{2\pi i}\Big(\int_{\uparrow}dk_0\,\frac12f(k_0)-\int_{\downarrow}d(-k_0)\,\frac12f(-k_0)\Big)
+\frac1{2\pi i}\oint_{\supset}dk_0\,\big[f(k_0)+f(-k_0)\big]\frac1{e^{\beta k_0}+1}\\
&=\frac1{2\pi i}\oint_{\supset}dk_0\,f(k_0)-\frac1{2\pi i}\oint_{\supset}dk_0\,\big[f(k_0)+f(-k_0)\big]\frac1{e^{\beta k_0}+1}.
\end{aligned}
$$

$$
\begin{aligned}
\omega>0\text{:}\quad\text{LHS}&=-\operatorname{Res}f\Big|_{k_0=\omega}+\operatorname{Res}\big[f(k_0)+f(-k_0)\big]\frac1{e^{\beta k_0}+1}\Big|_{k_0=\omega}\\
&=e^{-\omega\tau}-e^{-\omega\tau}\frac1{e^{\beta\omega}+1}=e^{-\omega\tau}\Big(1-\frac1{e^{\beta\omega}+1}\Big);\\
\omega<0\text{:}\quad\text{LHS}&=+\operatorname{Res}\big[f(k_0)+f(-k_0)\big]\frac1{e^{\beta k_0}+1}\Big|_{k_0=-\omega}\\
&=e^{-\omega\tau}\frac1{e^{-\beta\omega}+1}=-e^{-\omega\tau}\Big(\frac{e^{-\beta\omega}}{e^{-\beta\omega}+1}-1\Big)\\
&=-e^{-\omega\tau}\Big(\frac1{1+e^{\beta\omega}}-1\Big)=e^{-\omega\tau}\Big(1-\frac1{e^{\beta\omega}+1}\Big).
\end{aligned}
$$

The results are the same.

> **[In summary]**
> 
> $$T\sum_nf(k_0=-i\omega_n)=e^{-\omega\tau}\Big(1+\frac{\zeta}{e^{\beta\omega}-\zeta}\Big)=e^{-\omega\tau}\big(1+\zeta\,n_\zeta(\omega)\big),\qquad \zeta=\begin{cases}+1&\text{boson}\\-1&\text{fermion}\end{cases}$$
>

Then, using the earlier result $\rho_0^\eta(\omega,\vec k)=2\pi\delta(\omega+\mu-\eta E_k)$ and substituting, we get

$$
\begin{aligned}
\bar S_0^\eta(\tau,\vec k)&=\int_{-\infty}^{+\infty}\frac{d\omega}{2\pi}2\pi\delta(\omega+\mu-\eta E_k)\,e^{-\omega\tau}\big[1-n_F(\omega)\big]
=e^{-(\eta E_k-\mu)\tau}\big[1-n_F(\eta E_k-\mu)\big]\\
&=\begin{cases}e^{-(E_k-\mu)\tau}\big[1-n_F(E_k-\mu)\big]&\text{positive energy}\\[2pt] e^{(E_k+\mu)\tau}\,n_F(E_k+\mu)&\text{negative energy}\end{cases}
\end{aligned}
$$

$n_F(\omega)+n_F(-\omega)=1$.

>
> $$\Rightarrow\quad\bar S_0(\tau,\vec k)=\sum_{\eta=\pm}\bar S_0^\eta(\tau,\vec k)\Lambda_k^\eta\gamma^0 =e^{-(E_k-\mu)\tau}\big[1-n_F(E_k-\mu)\big]\Lambda_k^+\gamma^0+e^{(E_k+\mu)\tau}n_F(E_k+\mu)\Lambda_k^-\gamma^0 .$$
>

**The mixed representation is useful in QED and QCD computations.**

## 8　QED

$$
Z=\int\mathcal D\bar\psi\,\mathcal D\psi\,\mathcal DA^\mu\,\mathcal D\bar c\,\mathcal Dc\,\exp\Big(\int_X\mathcal L_{\rm eff}\Big),\qquad \mathcal L_{\rm eff}=\mathcal L_0+\mathcal L_I,
$$

$$
\begin{aligned}
\mathcal L_0&=\bar\psi(i\partial\!\!\!/-M+\underline{\mu\gamma^0})\psi-\frac12(\partial_\mu A_\nu-\partial_\nu A_\mu)\partial^\mu A^\nu\underline{{}-\frac1{2\xi}(\partial_\mu A^\mu)^2}
+\underline{(\partial^\mu\bar c)(\partial_\mu c)},\\
\mathcal L_I&=-e\bar\psi\gamma^\mu A_\mu\psi .
\end{aligned}
$$

**The ghost field does not interact with the other fields; it is introduced only to remove the degrees of freedom brought in by gauge invariance (but in QCD it cannot be dropped).**

#### Feynman Rules:

![Figure 7](/posts/finite-temperature-qft-note-6/fig_7.png)

$\;=-e\gamma^\mu_{\alpha\beta}$

![Figure 8](/posts/finite-temperature-qft-note-6/fig_8.png)

$\;=\Delta_0^{\mu\nu}(K)=\dfrac1{K^2}\Big[g^{\mu\nu}-(1-\xi)\dfrac{K^\mu K^\nu}{K^2}\Big]$

$\frac1{K^2}$: there is no $K=0$ $\to$ one of the diagrams does not exist.

From now on we use the **Feynman gauge**, $\xi=1$. **The theory should be independent of $\xi$; if $\xi$ terms appear during the expansion, they are cancelled by the sum of other contributions.**

$$
\Delta_0^{\mu\nu}(K)=\frac1{K^2}g^{\mu\nu}.
$$

**We can pull out the scalar part: $\Delta_0(K)=-\dfrac1{K^2}=\dfrac1{\omega_n^2+k^2}$,** $\Delta_0^{\mu\nu}=-g^{\mu\nu}\Delta_0$.

#### Lowest-order Feynman Diagrams (second order)

$\dfrac12$

![Figure 9](/posts/finite-temperature-qft-note-6/fig_9.png)

*Labels: 对应 = corresponds to, 项，不存在 = term, does not exist.*

$-\;\dfrac12$

![Figure 10](/posts/finite-temperature-qft-note-6/fig_10.png)

Hence

$$
\ln Z_I^{(2)}=\frac12\times\big(\text{second diagram above}\big).
$$

#### Result without using the Feynman rules

$$
\begin{aligned}
\ln Z_I^{(2)}&=\frac{e^2}2\int_X\int_Y\big\langle\bar\psi\gamma_\mu A^\mu\psi(X)\,\bar\psi\gamma_\mu A^\mu\psi(Y)\big\rangle_0\\
&=\frac{e^2}2\int_X\int_Y\frac{\int\mathcal D\bar\psi\,\mathcal D\psi\,\mathcal DA\,\big[\bar\psi\gamma_\mu A^\mu\psi(X)\,\bar\psi\gamma_\mu A^\mu\psi(Y)\big]e^{S_0}}{\int\mathcal D\bar\psi\,\mathcal D\psi\,\mathcal DA\,e^{S_0}} .
\end{aligned}
$$

Fourier transform:

$$
\psi(X)=\frac1{\sqrt V}\sum_Ke^{-iK\cdot X}\psi_K,\qquad \bar\psi(X)=\frac1{\sqrt V}\sum_Ke^{iK\cdot X}\bar\psi_K,\qquad
A^\mu(X)=\sqrt{\frac\beta V}\sum_Ke^{-iK\cdot X}A^\mu_K .
$$

which gives

$$
\ln Z_I^{(2)}=\frac{e^2}2\frac1{VT^3}\sum_{K_1\cdots K_6}\underbrace{\delta_{K_1,K_2+K_3}}_{X}\,\underbrace{\delta_{K_4,K_5+K_6}}_{Y}\,
\frac{\int\mathcal D\phi_K\,\big[\bar\psi_{K_1}\gamma_\mu A^\mu_{K_2}\psi_{K_3}\,\bar\psi_{K_4}\gamma_\nu A^\nu_{K_5}\psi_{K_6}\big]e^{S_0}}{\int\mathcal D\phi_K\,e^{S_0}},
$$

$$
\begin{aligned}
\mathcal D\phi_K&=\prod_Kd\bar\psi_K\,d\psi_K\prod_\mu\prod_{K>0}d\,\mathrm{Re}A_K^\mu\,d\,\mathrm{Im}A_K^\mu,\\
S_0&=-\sum_K\bar\psi_K\frac{S_0^{-1}(K)}{T}\psi_K-\frac12\sum_KA_K^\mu\frac{\Delta^{-1}_{0,\mu\nu}(K)}{T^2}A^\nu_{-K}.
\end{aligned}
$$

For

![Figure 11](/posts/finite-temperature-qft-note-6/fig_11.png)

, since $\Delta^{-1}_{0,\mu\nu}(K=0)=0$, and $K_2=-K_5=0$, $K_1=K_3$, $K_4=K_6$, the first diagram gives no contribution.

For

![Figure 12](/posts/finite-temperature-qft-note-6/fig_12.png)

we have

$$
\ln Z_I^{(2)}=-\frac12e^2\frac VT\Big(\frac TV\Big)^2\sum_{K,P}\sum_{\alpha,\beta,\gamma,\delta}\big[S_0(K)\big]_{\gamma\alpha}\gamma^\nu_{\alpha\beta}\big[S_0(P)\big]_{\beta\delta}\gamma^\mu_{\delta\gamma}\,\Delta_{0,\mu\nu}(P-K).
$$

Summing over the Dirac indices $\Rightarrow$ Trace:

$$
\ln Z_I^{(2)}=-\frac12e^2\frac VT\Big(\frac TV\Big)^2\sum_{K,P}\operatorname{Tr}\big[S_0(K)\gamma^\nu S_0(P)\gamma^\mu\big]\Delta_{0,\mu\nu}(P-K).
$$

The thermal part (Matsubara sum) can be computed with the mixed representation. We also need the photon-propagator part:

$$
\bar\Delta_0(\tau,\vec k)=\frac1{2k}\Big\{e^{-k\tau}\big[1+n_B(k)\big]+e^{k\tau}n_B(k)\Big\}.
$$

Hence

$$
\ln Z_I^{(2)}=\frac{e^2}2\frac VT\Big(\frac TV\Big)^2\sum_{K,P}\sum_{\eta_1,\eta_2}\operatorname{Tr}\big[\Lambda_k^{\eta_1}\gamma^0\gamma^\mu\Lambda_p^{\eta_2}\gamma^0\gamma_\mu\big]
\times S_0^{\eta_1}(K)S_0^{\eta_2}(P)\Delta_0(P-K),
$$

$$
\begin{aligned}
\tau_{\eta_1\eta_2}(\vec k,\vec p)&\equiv\operatorname{Tr}\big[\Lambda_k^{\eta_1}\gamma^0\gamma^\mu\Lambda_p^{\eta_2}\gamma^0\gamma_\mu\big]\\
&=\frac1{4E_kE_p}\operatorname{Tr}\Big\{\big[E_k+\eta_1\gamma^0(\vec\gamma\cdot\vec k+M)\big]\gamma^0\gamma^\mu\big[E_p+\eta_2\gamma^0(\vec\gamma\cdot\vec p+M)\big]\gamma^0\gamma_\mu\Big\}\\
&=\frac1{4E_kE_p}\Big\{E_kE_p\operatorname{Tr}(\gamma^0\gamma^\mu\gamma^0\gamma_\mu)
+\eta_2E_k\operatorname{Tr}\big(\gamma^0\gamma^\mu\gamma^0(\vec\gamma\cdot\vec p+M)\gamma^0\gamma_\mu\big)\\
&\qquad+\eta_1E_p\operatorname{Tr}\big(\gamma^0(\vec\gamma\cdot\vec k+\underbrace{M}_{\text{(a)}})\gamma^0\gamma^\mu\gamma^0\gamma_\mu\big)\\
&\qquad+\eta_1\eta_2\operatorname{Tr}\big(\gamma^0(\vec\gamma\cdot\vec k+\underbrace{M}_{\text{(a)}})\gamma^0\gamma^\mu\gamma^0(\vec\gamma\cdot\vec p+M)\gamma^0\gamma_\mu\big)\Big\}
\end{aligned}
$$

(a): the Trace of an odd number of $\gamma$'s $=0$. **$\gamma^0\vec\gamma=-\vec\gamma\gamma^0$.**

$$
\begin{aligned}
\phantom{\tau_{\eta_1\eta_2}(\vec k,\vec p)}&=\frac1{4E_kE_p}\Big\{E_kE_p\operatorname{Tr}(\gamma^0\gamma^\mu\gamma^0\gamma_\mu)
-\eta_2E_k\operatorname{Tr}(\gamma^0\gamma^\mu\vec\gamma\cdot\vec p\gamma_\mu)-\eta_1E_p\operatorname{Tr}(\vec\gamma\cdot\vec k\gamma^\mu\gamma^0\gamma_\mu)\\
&\qquad+\eta_1\eta_2\operatorname{Tr}\big((M-\vec\gamma\cdot\vec k)\gamma^\mu(M-\vec\gamma\cdot\vec p)\gamma_\mu\big)\Big\}
\end{aligned}
$$

Anticommutation: $\gamma^\mu\gamma^0\gamma_\mu=\gamma^\mu(2g_{0\mu}I_4-\gamma_\mu\gamma^0)=2\gamma^0-4\gamma^0=-2\gamma^0$; $\operatorname{Tr}(\gamma^0\gamma^i)=0$.

$$
=\frac1{4E_kE_p}\Big\{-8E_kE_p+\eta_1\eta_2\big[16M^2+\operatorname{Tr}(\vec\gamma\cdot\vec k\gamma^\mu\vec\gamma\cdot\vec p\gamma_\mu)\big]\Big\}
$$

$$
\operatorname{Tr}(\gamma^i\gamma^\mu\gamma^j\gamma_\mu)=g_{\mu\nu}\operatorname{Tr}(\gamma^i\gamma^\mu\gamma^j\gamma^\nu)
=g_{\mu\nu}\big(g^{i\mu}g^{j\nu}-g^{ij}g^{\mu\nu}+g^{i\nu}g^{j\mu}\big)
=4(g^{ij}-4g^{ij}+g^{ij})=-8g^{ij}=8\delta_{ij}
$$

Hence

>
> $$\tau_{\eta_1\eta_2}(\vec k,\vec p)=-2\Big(1-\eta_1\eta_2\frac{2M^2+\vec k\cdot\vec p}{E_kE_p}\Big).$$
>

So we can rewrite this as

$$
\begin{aligned}
\ln Z_I^{(2)}&=\frac{e^2}2\frac VT\Big(\frac TV\Big)^2\sum_{K,P}\sum_{\eta_1,\eta_2}\tau_{\eta_1\eta_2}(\vec k,\vec p)\,S_0^{\eta_1}(K)S_0^{\eta_2}(P)\Delta_0(P-K)\\
&=\frac{e^2}2\frac VT\,T^2\sum_{n,m}\int\frac{d^3k\,d^3p}{(2\pi)^6}\sum_{\eta_1,\eta_2}\tau_{\eta_1\eta_2}(\vec k,\vec p)
\int_0^\beta d\tau_1d\tau_2d\tau_3\,e^{-i\omega_n\tau_1}e^{-i\omega_m\tau_2}e^{-i(\omega_m-\omega_n)\tau_3}\\
&\qquad\times\bar S_0^{\eta_1}(\tau_1,\vec k)\,\bar S_0^{\eta_2}(\tau_2,\vec p)\,\bar\Delta_0(\tau_3,\vec p-\vec k).
\end{aligned}
$$

Using $\displaystyle\sum_ne^{i\omega_n\tau}=\sum_{n=-\infty}^{+\infty}e^{i(2n+1)\pi T\tau}=\frac1T\sum_{m=-\infty}^{+\infty}\delta\Big(\tau-\frac mT\Big)e^{im\pi}=\frac1T\sum_{m=-\infty}^{+\infty}(-1)^m\delta\Big(\tau-\frac mT\Big)$, we get

$$
T^2\sum_{n,m}e^{-i\omega_n\tau_1}e^{-i\omega_m\tau_2}e^{-i(\omega_m-\omega_n)\tau_3}
=\sum_r(-1)^r\delta\Big(\tau_1-\tau_3-\frac rT\Big)\sum_s(-1)^s\delta\Big(\tau_2+\tau_3-\frac sT\Big).
$$

**Since $\tau_i\in(0,\frac1T)$, we have $\tau_1-\tau_3\in(-\frac1T,\frac1T)$, $\tau_2+\tau_3\in(0,\frac2T)$ $\Rightarrow$ $r=0$, $s=1$.**

$$
T^2\sum_{n,m}e^{-i\omega_n\tau_1}e^{-i\omega_m\tau_2}e^{-i(\omega_m-\omega_n)\tau_3}=-\delta(\tau_1-\tau_3)\,\delta\Big(\tau_2+\tau_3-\frac1T\Big).
$$

Hence

$$
\begin{aligned}
\ln Z_I^{(2)}&=-\frac{e^2}2\frac VT\int\frac{d^3k}{(2\pi)^3}\frac{d^3p}{(2\pi)^3}\sum_{\eta_1\eta_2}\tau_{\eta_1\eta_2}(k,p)\\
&\qquad\times\int_0^\beta d\tau_1d\tau_2d\tau_3\,\delta(\tau_1-\tau_3)\,\delta\Big(\tau_2+\tau_3-\frac1T\Big)\bar S_0^{\eta_1}(\tau_1,k)\bar S_0^{\eta_2}(\tau_2,p)\bar\Delta_0(\tau_3,p-k)\\
&=-\frac{e^2}2\frac VT\int\frac{d^3k}{(2\pi)^3}\frac{d^3p}{(2\pi)^3}\sum_{\eta_1\eta_2}\tau_{\eta_1\eta_2}(k,p)\int_0^\beta d\tau\,\bar S_0^{\eta_1}(\tau,k)\,\bar S_0^{\eta_2}\Big(\frac1T-\tau,p\Big)\bar\Delta_0(\tau,p-k).
\end{aligned}
$$

#### Computing $\displaystyle\int_0^\beta d\tau\,\bar S_0^{\eta_1}(\tau,k)\,\bar S_0^{\eta_2}\Big(\frac1T-\tau,p\Big)\bar\Delta_0(\tau,p-k)$

Using

$$
\bar S_0^\eta(\tau,k)=e^{-(\eta E_k-\mu)\tau}\big[1-n_F(\eta E_k-\mu)\big],\qquad
\bar\Delta_0(\tau,k)=\frac1{2k}\Big\{e^{-k\tau}\big[1+n_B(k)\big]+e^{k\tau}n_B(k)\Big\},
$$

we get

$$
\begin{aligned}
&\int_0^\beta d\tau\,\bar S_0^{\eta_1}(\tau,k)\,\bar S_0^{\eta_2}\Big(\frac1T-\tau,p\Big)\bar\Delta_0(\tau,p-k)\\
&=\int_0^\beta d\tau\,e^{-(\eta_1E_k-\mu)\tau}\big[1-n_F(\eta_1E_k-\mu)\big]\,e^{-(\eta_2E_p-\mu)\tau}\big[1-n_F(\eta_2E_p-\mu)\big]\\
&\qquad\times\frac1{2|p-k|}\Big\{e^{-|p-k|\tau}\big[1+n_B(|p-k|)\big]+e^{|p-k|\tau}n_B(|p-k|)\Big\}.
\end{aligned}
$$

**$e^{-q\tau}\big(1+n_B(q)\big)+e^{q\tau}n_B(q)=\sum_{\eta_3=\pm1}\eta_3e^{-\eta_3q\tau}\big[1+n_B(\eta_3q)\big]$, $q\equiv|p-k|$; then, from $e^{-\beta E}\big(1-n_F(E)\big)=n_F(E)$:**

$$
\begin{aligned}
\ln Z_I^{(2)}&=-\frac{e^2}2\frac VT\int\frac{d^3k}{(2\pi)^3}\frac{d^3p}{(2\pi)^3}\frac1{2q}\sum_{\eta_1\eta_2\eta_3}\tau_{\eta_1\eta_2}(k,p)\\
&\qquad\times\big(1-n_F(\eta_1E_k-\mu)\big)n_F(\eta_2E_p-\mu)\times\eta_3\big[1+n_B(\eta_3q)\big]\times\int_0^\beta d\tau\,e^{-(\eta_1E_k-\eta_2E_p+\eta_3q)\tau}\\
&=-\frac{e^2}2\frac VT\int\frac{d^3k}{(2\pi)^3}\frac{d^3p}{(2\pi)^3}\frac1{2q}\sum_{\eta_1\eta_2\eta_3}\frac{\tau_{\eta_1\eta_2}(k,p)}{\eta_1E_k-\eta_2E_p+\eta_3q}\\
&\qquad\times\Big\{\big(1-n_F(\eta_1E_k-\mu)\big)n_F(\eta_2E_p-\mu)\,\eta_3\big[1+n_B(\eta_3q)\big]\Big\}\\
&\qquad\times\big(1-e^{-(\eta_1E_k-\mu)/T}e^{(\eta_2E_p-\mu)/T}e^{-\eta_3q/T}\big)\\
&=-\frac{e^2}2\frac VT\int\frac{d^3k}{(2\pi)^3}\frac{d^3p}{(2\pi)^3}\frac1{2q}\sum_{\eta_1\eta_2\eta_3}\frac{\tau_{\eta_1\eta_2}(k,p)}{\eta_1E_k-\eta_2E_p+\eta_3q}\\
&\qquad\times\Big\{\big(1-n_F(\eta_1E_k-\mu)\big)n_F(\eta_2E_p-\mu)\,\eta_3\big[1+n_B(\eta_3q)\big]\\
&\qquad\quad-n_F(\eta_1E_k-\mu)\big(1-n_F(\eta_2E_p-\mu)\big)\,\eta_3\,n_B(\eta_3q)\Big\}.
\end{aligned}
$$

Introduce the shorthand $n_1^\pm\equiv n_F(E_k\mp\mu)$, $n_2^\pm\equiv n_F(E_p\mp\mu)$, $n_3\equiv n_B(q)$. For each $(\eta_1\eta_2\eta_3)$, the corresponding $\{\cdots\}$ is:

$$
\begin{aligned}
(+++)&:\ (1-n_1^+)n_2^+(1+n_3)-n_1^+(1-n_2^+)n_3=n_2^+-n_1^+n_2^+-n_1^+n_3+n_2^+n_3\\
(++-)&:\ (1-n_1^+)n_2^+n_3-n_1^+(1-n_2^+)(1+n_3)=-n_1^++n_1^+n_2^+-n_1^+n_3+n_2^+n_3\\
(+-+)&:\ (1-n_1^+)(1-n_2^-)(1+n_3)-n_1^+n_2^-n_3=1-n_1^+-n_2^-+n_3+n_1^+n_2^--n_1^+n_3-n_2^-n_3\\
(+--)&:\ (1-n_1^+)(1-n_2^-)n_3-n_1^+n_2^-(1+n_3)=n_3-n_1^+n_2^--n_1^+n_3-n_2^-n_3\\
(-++)&:\ n_1^-n_2^+(1+n_3)-(1-n_1^-)(1-n_2^+)n_3=-n_3+n_1^-n_2^++n_1^-n_3+n_2^+n_3\\
(-+-)&:\ n_1^-n_2^+n_3-(1-n_1^-)(1-n_2^+)(1+n_3)=-1+n_1^-+n_2^+-n_3-n_1^-n_2^++n_1^-n_3+n_2^+n_3\\
(--+)&:\ n_1^-(1-n_2^-)(1+n_3)-(1-n_1^-)n_2^-n_3=n_1^--n_1^-n_2^-+n_1^-n_3-n_2^-n_3\\
(---)&:\ n_1^-(1-n_2^-)n_3-(1-n_1^-)n_2^-(1+n_3)=-n_2^-+n_1^-n_2^-+n_1^-n_3-n_2^-n_3
\end{aligned}
$$

**These terms describe scattering processes:**

1.  For fermions, incoming particles/antiparticles $\to n_{1,2}^\pm$: they start from already occupied states;  
    outgoing $\to$ Pauli blocking factor $1-n_{1,2}^\pm$: they cannot go into already occupied states.

2.  For bosons, incoming $\to n_3$;  
    outgoing $\to$ **Bose–Einstein enhancement factor** $1+n_3$.

3.  First term: forward reaction; second term: backward reaction.

$(+++)$;.

![Figure 13](/posts/finite-temperature-qft-note-6/fig_13.png)

;

![Figure 14](/posts/finite-temperature-qft-note-6/fig_14.png)

.

\[4pt\] $(++-)$;.

![Figure 15](/posts/finite-temperature-qft-note-6/fig_15.png)

;

![Figure 16](/posts/finite-temperature-qft-note-6/fig_16.png)

.

\[4pt\] $(+-+)$;.

![Figure 17](/posts/finite-temperature-qft-note-6/fig_17.png)

;

![Figure 18](/posts/finite-temperature-qft-note-6/fig_18.png)

.

\[4pt\] $(+--)$;.

![Figure 19](/posts/finite-temperature-qft-note-6/fig_19.png)

;

![Figure 20](/posts/finite-temperature-qft-note-6/fig_20.png)

.

\[4pt\] $(-++)$;.

![Figure 21](/posts/finite-temperature-qft-note-6/fig_21.png)

;

![Figure 22](/posts/finite-temperature-qft-note-6/fig_22.png)

.

\[4pt\] $(-+-)$;.

![Figure 23](/posts/finite-temperature-qft-note-6/fig_23.png)

;

![Figure 24](/posts/finite-temperature-qft-note-6/fig_24.png)

.

\[4pt\] $(--+)$;.

![Figure 25](/posts/finite-temperature-qft-note-6/fig_25.png)

;

![Figure 26](/posts/finite-temperature-qft-note-6/fig_26.png)

.

\[4pt\] $(---)$;.

![Figure 27](/posts/finite-temperature-qft-note-6/fig_27.png)

;

![Figure 28](/posts/finite-temperature-qft-note-6/fig_28.png)

.

\[4pt\].

Among these there are

$$
\begin{cases}\text{(a) terms quadratic in the occupation numbers}\\ \text{(b) terms linear in the occupation numbers}\\ \text{(c) constant terms independent of the occupation numbers}\end{cases}
$$

(c): energy shift of the vacuum;

(b): canceled by the fermion & photon vacuum self-energy renormalizations.  
Take $\phi^4$-theory as an example:

$$
\ln Z_I^{(1)}=-3\lambda\frac VT\,\mathcal T^2=-3\lambda\frac VT\Big[\frac TV\sum_KD_0(K)\Big]^2,\qquad
\mathcal T=\int\frac{d^3k}{(2\pi)^3}\frac1{2E_k}\big[\underline{1}+2n_B(E_k)\big].
$$

**In the earlier computation we simply dropped the vacuum term (the underlined $1$ in the formula above).** But

$$
\begin{aligned}
\ln Z_I^{(1)}&=-3\lambda\frac VT\int\frac{d^3k}{(2\pi)^3}\frac{d^3p}{(2\pi)^3}\,\frac{1+2n_B(E_k)+2n_B(E_p)}{4E_kE_p}\\
&\quad-3\lambda\frac VT\int\frac{d^3k}{(2\pi)^3}\frac{d^3p}{(2\pi)^3}\,\frac{n_B(E_k)n_B(E_p)}{E_kE_p}.
\end{aligned}
$$

First term (the circled part): although integrating out one $\int\frac{d^3k}{(2\pi)^3}$ gives something finite, the remaining $\int\frac{d^3p}{(2\pi)^3}$ still leads to a divergence.

This will be explained later by renormalization; for now we simply throw away the (b) linear terms.

We consider only the contribution of the part quadratic in the occupation numbers. Define

$$
\bar\tau_+\equiv\tau_{++}=\tau_{--},\qquad\bar\tau_-\equiv\tau_{+-}=\tau_{-+}.
$$

Hence

$$
\begin{aligned}
\ln Z_I^{(2)}&=-\frac{e^2}2\frac VT\int\frac{d^3k}{(2\pi)^3}\frac{d^3p}{(2\pi)^3}\frac1{2q}\sum_{\eta_1\eta_2\eta_3}\frac{\tau_{\eta_1\eta_2}(k,p)}{\eta_1E_k-\eta_2E_p+\eta_3q}\\
&\qquad\times\Big\{\big(1-n_F(\eta_1E_k-\mu)\big)n_F(\eta_2E_p-\mu)\,\eta_3\big[1+n_B(\eta_3q)\big]\\
&\qquad\quad-n_F(\eta_1E_k-\mu)\big(1-n_F(\eta_2E_p-\mu)\big)\,\eta_3\,n_B(\eta_3q)\Big\}\\
&=-\frac{e^2}2\frac VT\int\frac{d^3k}{(2\pi)^3}\frac{d^3p}{(2\pi)^3}\frac1{2q}\big[\bar\tau_+(k,p)\mathcal A(k,p)+\bar\tau_-(k,p)\mathcal B(k,p)\big],
\end{aligned}
$$

$$
\begin{aligned}
\mathcal A(\mathbf k,\mathbf p)&=\frac{-n_1^+n_2^+-n_1^+n_3+n_2^+n_3}{E_k-E_p+q}+\frac{n_1^+n_2^+-n_1^+n_3+n_2^+n_3}{E_k-E_p-q}\\
&\quad+\frac{-n_1^-n_2^-+n_1^-n_3-n_2^-n_3}{-E_k+E_p+q}+\frac{n_1^-n_2^-+n_1^-n_3-n_2^-n_3}{-E_k+E_p-q},\\
\mathcal B(\mathbf k,\mathbf p)&=\frac{n_1^+n_2^--n_1^+n_3-n_2^-n_3}{E_k+E_p+q}+\frac{-n_1^+n_2^--n_1^+n_3-n_2^-n_3}{E_k+E_p-q}\\
&\quad+\frac{n_1^-n_2^++n_1^-n_3+n_2^+n_3}{-E_k-E_p+q}+\frac{-n_1^-n_2^++n_1^-n_3+n_2^+n_3}{-E_k-E_p-q}.
\end{aligned}
$$

This can be simplified further:

$$
n_1\equiv n_1^++n_1^-=n_F(E_k-\mu)+n_F(E_k+\mu),\qquad n_2=n_2^++n_2^-=n_F(E_p-\mu)+n_F(E_p+\mu).
$$

Hence

>
> $$\mathcal A(\mathbf k,\mathbf p)=2\,\frac{q(n_1^+n_2^++n_1^-n_2^-)-(E_k-E_p)(n_1-n_2)n_3}{(E_k-E_p)^2-q^2}$$
>
> and
> 
> $$\mathcal B(\mathbf k,\mathbf p)=2\,\frac{-q(n_1^+n_2^-+n_1^-n_2^+)-(E_k+E_p)(n_1+n_2)n_3}{(E_k+E_p)^2-q^2}.$$
>

Further, let

$$
\bar\tau_\pm(k,p)=-2\Big(1\mp\frac{2M^2+\vec k\cdot\vec p}{E_kE_p}\Big)=\pm\frac{(E_k\mp E_p)^2-(\vec p-\vec k)^2+2M^2}{E_kE_p},
$$

which simplifies further to

>
> $$\begin{aligned} \ln Z_I^{(2)}&=-\frac{e^2}2\frac VT\int\frac{d^3\mathbf k\,d^3\mathbf p}{(2\pi)^6}\frac1{E_kE_p} \times\bigg\{\mathcal W_-\Big[n_1^+n_2^++n_1^-n_2^--(E_k-E_p)(n_1-n_2)\frac{n_3}q\Big]\\ &\qquad+\mathcal W_+\Big[n_1^+n_2^-+n_1^-n_2^++(E_k+E_p)(n_1+n_2)\frac{n_3}q\Big]\bigg\}, \qquad\mathcal W_\pm=1+\frac{2M^2}{(E_k\pm E_p)^2-q^2}. \end{aligned}$$
>

Using the symmetry of the integral $\int\frac{d^3k}{(2\pi)^3}\int\frac{d^3p}{(2\pi)^3}$ under $k\leftrightarrow p$:

$$
\begin{aligned}
\{\cdots\}&=\mathcal W_-(n_1^+n_2^++n_1^-n_2^-)+\mathcal W_+(n_1^+n_2^-+n_1^-n_2^+)
-2n_1\frac{n_3}q\big[\mathcal W_-(E_k-E_p)-\mathcal W_+(E_k+E_p)\big],\\
[\cdots]&=-2E_p+2M^2\Big[\frac{E_k-E_p}{(E_k-E_p)^2-q^2}+\frac{E_k+E_p}{(E_k+E_p)^2-q^2}\Big]
=-2E_p\Big[1+\underbrace{\frac{M^2\,\vec k\cdot\vec q}{(\vec k\cdot\vec q)^2-q^2E_k^2}}_{(*)}\Big].
\end{aligned}
$$

$(*)$ For this term: change $d^3p\Rightarrow d^3q=d^3(p-k)$; since $\vec k\cdot\vec q$ is an odd function of $\vec q$, the integral vanishes. Hence

$$
\begin{aligned}
\ln Z_I^{(2)}&=-\frac{e^2}2\frac VT\int\frac{d^3k}{(2\pi)^3}\frac{d^3p}{(2\pi)^3}\frac1{E_kE_p}
\times\big[\mathcal W_-(n_1^+n_2^++n_1^-n_2^-)+\mathcal W_+(n_1^+n_2^-+n_1^-n_2^+)\big]\\
&\quad-2e^2\frac VT\underbrace{\int\frac{d^3k}{(2\pi)^3}\frac{n_1}{E_k}}_{(**)}\ \underbrace{\int\frac{d^3q}{(2\pi)^3}\frac{n_3}q}_{=\,T^2/12},
\end{aligned}
$$

$(**)$ $\downarrow M\ll k$: $\displaystyle\int\frac{d^3k}{(2\pi)^3}\frac{n_F(k-\mu)+n_F(k+\mu)}k=\frac{T^2}{12}+\frac{\mu^2}{4\pi^2}$.

For $M\to0$

$$
\mathcal W_-(n_1^+n_2^++n_1^-n_2^-)+\mathcal W_+(n_1^+n_2^-+n_1^-n_2^+)\longrightarrow n_1^+n_2^++n_1^-n_2^-+n_1^+n_2^-+n_1^-n_2^+=n_1n_2,
$$

hence

$$
\int\frac{d^3k}{(2\pi)^3}\int\frac{d^3p}{(2\pi)^3}\frac{n_1n_2}{kp}=\Big(\int\frac{d^3k}{(2\pi)^3}\frac{n_1}k\Big)^2=\Big(\frac{T^2}{12}+\frac{\mu^2}{4\pi^2}\Big)^2.
$$

>
> $$\begin{aligned} \Rightarrow\ \ln Z_I^{(2)}&=-\frac{e^2}2\frac VT\Big(\frac{T^2}{12}+\frac{\mu^2}{4\pi^2}\Big)^2-2e^2\frac VT\Big(\frac{T^2}{12}+\frac{\mu^2}{4\pi^2}\Big)\frac{T^2}{12}\\ &=-\frac{e^2}{288}\frac VT\Big(5T^4+\frac{18}{\pi^2}T^2\mu^2+\frac9{\pi^4}\mu^4\Big)\qquad(M\ll k). \end{aligned}$$
>

## 9　QCD

A new quantum number: color. **Color gauge group: $SU(3)$**

We analyze the case $SU(N_c)$:

$$
\text{Generators:}\ [T^a,T^b]=i\underbrace{f^{abc}}_{\text{group structure constant}}T^c,\qquad a,b,c=1,2,\cdots,N_c^2-1,
$$

$$
\mathcal L_{\rm QCD}=\sum_{f=1}^{N_f}\sum_{i=1}^{N_c}\bar\psi_i^f(iD\!\!\!/-M_f)\psi_i^f-\frac14F^{a\mu\nu}F^a_{\mu\nu}.
$$

$\psi_i^f$: quark field in the $SU(N_c)$ representation, color index $i\in\{1,2,\cdots,N_c\}$;

$F^a_{\mu\nu}$: Gauge Field $A^\mu_a$ $\to$ color in the adjoint representation, $a\in\{1,2,\cdots,N_c^2-1\}$.

$$
F^a_{\mu\nu}=\partial_\mu A^a_\nu-\partial_\nu A^a_\mu+gf_{abc}A^b_\mu A^c_\nu,\qquad D_\mu=\partial_\mu-igA^a_\mu T_a .
$$

Infinitesimal local gauge transformation $\alpha^a(X)$:

$$
\begin{aligned}
A^a_\mu&\longrightarrow A^a_\mu+gf^{abc}A^b_\mu\alpha^c+\partial_\mu\alpha^a,\\
F^a_{\mu\nu}&\longrightarrow F^a_{\mu\nu}+gf^{abc}F^b_{\mu\nu}\alpha^c,\qquad\text{but }F^a_{\mu\nu}F^{a\mu\nu}\text{ is invariant}.
\end{aligned}
$$

For the quark–gluon interaction term to be invariant, we need

$$
\psi\longrightarrow\exp(igT^a\alpha^a)\psi .
$$

## 9.1　Quantization of QCD

Similar to QED.

$$
Z=\int\mathcal D\bar\psi\,\mathcal D\psi\,\mathcal DA\,\delta\big[G[A^a_\mu]\big]\det\Big(\frac{\delta G[A^a_\mu]}{\delta\alpha^c}\Big)\exp\Big[\int_X\big(\mathcal L_{\rm QCD}+\bar\psi\mu\gamma^0\psi\big)\Big].
$$

Covariant gauge: $G[A^a_\mu]=\partial^\mu A^a_\mu-f^a(X)=0$. **After an infinitesimal gauge transformation**

$$
\begin{aligned}
A^a_\mu&\longrightarrow A^a_\mu+gf^{abc}A^b_\mu\alpha^c+\partial_\mu\alpha^a,\\
G[A^a_\mu]&\longrightarrow\partial^\mu\big(A^a_\mu+gf^{abc}A^b_\mu\alpha^c+\partial_\mu\alpha^a\big)-f^a,\\
\Rightarrow\ \frac{\delta G[A^a_\mu]}{\delta\alpha^c}&=\big(\Box\,\delta^{ac}+gf^{abc}\partial^\mu(A^b_\mu\cdots)\big)\delta^{(4)}(X-Y)\equiv M^{ac}_{XY}.
\end{aligned}
$$

(The $\Box\delta^{ac}$ comes from $\partial^\mu\partial_\mu\alpha^a$.)

As in QED, introduce an auxiliary factor $\exp\big(-\frac1{2\xi}\int_Xf_a^2\big)$ that does not affect the thermodynamics, and do the Path Integral over $f^a$:

$$
\begin{aligned}
Z&=\int\mathcal D\bar\psi\,\mathcal D\psi\,\mathcal DA\,\underbrace{\det M^{ac}_{XY}}_{\text{introduces the ghost field}}\exp\Big\{\int_X\mathcal L+\bar\psi\mu\gamma^0\psi-\frac1{2\xi}(\partial^\mu A_\mu)^2\Big\}\\
&=\int\mathcal D\bar\psi\,\mathcal D\psi\,\mathcal DA\,\mathcal D\bar C\,\mathcal DC\,\exp\Big\{\int_X\mathcal L_{\rm eff}\Big\},
\end{aligned}
$$

>
> $$\mathcal L_{\rm eff}=\mathcal L_{\rm QCD}+\bar\psi\mu\gamma^0\psi-\frac1{2\xi}(\partial^\mu A_\mu)^2+(\partial^\mu\bar C_a)(\partial_\mu C_a) +\underline{gf^{abc}(\partial_\mu\bar C_a)A^\mu_bC_c}.$$
>

Underlined term: the ghost field couples to the gluon, so the contribution of the ghost field must be taken into account in perturbative calculations.

## 9.2　Feynman Rules for Hot QCD

\(i\) quark–gluon vertex

![Figure 29](/posts/finite-temperature-qft-note-6/fig_29.png)

\(ii\) ghost–gluon vertex

![Figure 30](/posts/finite-temperature-qft-note-6/fig_30.png)

\(iii\) 3-gluon vertex

![Figure 31](/posts/finite-temperature-qft-note-6/fig_31.png)

\(iv\)

![Figure 32](/posts/finite-temperature-qft-note-6/fig_32.png)

Energy-momentum is conserved at every vertex.

\(v\) propagator

$$
\big[S_0(K)\big]^{fg}_{\alpha\beta,ij}=\underbrace{\big[S_0(K)\big]_{\alpha\beta}}_{\text{same form as for the electron}}\delta_{ij}\delta_{fg},\qquad
\big[\Delta_0^{\mu\nu}(K)\big]_{ab}=\underbrace{\Delta_0^{\mu\nu}(K)}_{\text{same form as for the photon}}\delta_{ab},\quad\Delta_0^{\mu\nu}=-g^{\mu\nu}\Delta_0(K).
$$

Ghost field propagator:

![Figure 33](/posts/finite-temperature-qft-note-6/fig_33.png)

It propagates adjoint color.

\(vi\) Each ghost loop $\Rightarrow$ factor $(-1)$, because the ghost field is a fermionic field.

#### Lowest order

![Figure 34](/posts/finite-temperature-qft-note-6/fig_34.png)

## 10　Renormalization

Finite temperature does not introduce new UV divergences; the UV divergences should already have been renormalized in the vacuum at $T=\mu=0$.  
**In the previous chapters we simply assumed that the mass & coupling had already been renormalized, and directly discarded the UV divergent terms.**

In $\phi^4$ theory the $O(\lambda)$ term, and in QED the $O(e^2)$ term, contain 2 kinds of UV divergence: (1) $T$-independent; (2) $T$-dependent.

Claim: if the renormalization procedure is done properly in the vacuum, UV divergent $T$-dep. terms should vanish.

Take $\phi^4$-theory as an example, the $O(\lambda)$ term:

$$
\begin{aligned}
\ln Z_I^{(1)}&=-3\lambda\frac VT\int\frac{d^3k}{(2\pi)^3}\int\frac{d^3p}{(2\pi)^3}\frac{\big[1+2n_B(E_k)\big]\big[1+2n_B(E_p)\big]}{4E_kE_p}\\
&=-3\lambda\frac VT\int\frac{d^3k}{(2\pi)^3}\int\frac{d^3p}{(2\pi)^3}\frac{\overbrace{1}^{\text{}T\text{-indep UV divergence}}+\overbrace{2n_B(E_k)+2n_B(E_p)}^{\text{}T\text{-dep UV divergence}}}{4E_kE_p}\\
&\quad-3\lambda\frac VT\int\frac{d^3k}{(2\pi)^3}\int\frac{d^3p}{(2\pi)^3}\frac{n_B(E_k)n_B(E_p)}{E_kE_p}.
\end{aligned}
$$

Let's show that in a renormalizable theory, divergences disappear order by order if we re-express the free energy density $f(T)$ in terms of renormalized parameters (physical parameters). This procedure is identical to that at $T=0$.

$$
\Omega(T,V)\big|_{\mu=0}=F(T,V)=-T\ln Z,\qquad f(T)=\lim_{V\to\infty}\frac1VF(T,V).
$$

Hence

$$
f(T)=\underbrace{J(m,T)}_{\text{free-field result}}+3\lambda\underbrace{\big[I(m,T)\big]^2}_{O(\lambda)\text{ term}}+O(\lambda^2),
$$

**$m$ is the mass,** the only parameter (apart from $T$) that describes the properties of this system.

$$
\begin{aligned}
J(m,T)&\equiv\int\frac{d^3k}{(2\pi)^3}\Big[\frac{E_k}2+T\ln\big(1-e^{-\beta E_k}\big)\Big]
=T\sum_n\int\frac{d^3k}{(2\pi)^3}\Big[\frac12\ln(\omega_n^2+E_k^2)-\text{const}\Big],\\
I(m,T)&\equiv\frac1m\frac d{dm}J(m,T)=\int\frac{d^3k}{(2\pi)^3}\frac1{2E_k}\big[1+2n_B(E_k)\big]
=T\sum_n\int\frac{d^3k}{(2\pi)^3}\frac1{\omega_n^2+E_k^2}.
\end{aligned}
$$

$J$, $I$ can be split into $T$-indep. & $T$-dep. parts:

$$
\begin{aligned}
J(m,T)&=J_0(m)+J_T(m,T), & I(m,T)&=I_0(m)+I_T(m,T),\\
J_0(m)&=\int\frac{d^3k}{(2\pi)^3}\frac{E_k}2\quad\text{divergent}, & I_0(m)&=\frac1m\frac d{dm}J_0(m)=\int\frac{d^3k}{(2\pi)^3}\frac1{2E_k}\quad\text{divergent},\\
J_T(m,T)&=T\int\frac{d^3k}{(2\pi)^3}\ln\big(1-e^{-\beta E_k}\big), & I_T(m,T)&=\frac1m\frac d{dm}J_T(m,T)=\int\frac{d^3k}{(2\pi)^3}\frac{n_B(E_k)}{E_k}.
\end{aligned}
$$

$k\to\infty$: $e^{-\beta E_k}\to e^{-\beta k}$, $\ln(1-e^{-\beta E_k})\to-e^{-\beta k}$, $J_T\to\int^\infty k^2dk\,e^{-\beta k}$ converges; $I_T\to\int^\infty\frac1k\cdot\frac1{e^{\beta k}}\cdot k^2dk$ converges.

## 10.1　Regularization

Vacuum parts: $J_0$, $I_0$ are UV divergent.

Here we use the **dimensional regularization scheme**. Let the dimension be $d$:

$$
J_0(m)=\int\frac{d^dk}{(2\pi)^d}\frac{E_k}2,\qquad I_0(m)=\int\frac{d^dk}{(2\pi)^d}\frac1{2E_k}.
$$

Let $d=3-2\epsilon$ and define a generic Integral

$$
\Phi(m,d,A)\equiv\int\frac{d^dk}{(2\pi)^d}\frac1{(|\vec k|^2+m^2)^A}.
$$

By spherical symmetry, after integrating out the angular part we get

$$
d^dk=\frac{\pi^{d/2}}{\Gamma(d/2)}(k^2)^{\frac{d-2}2}d(k^2),
$$

$$
\begin{aligned}
\Phi(m,d,A)&=\frac{\pi^{d/2}}{\Gamma(\frac d2)}\frac1{(2\pi)^d}\int_0^\infty d(k^2)\,(k^2)^{\frac{d-2}2}(k^2+m^2)^{-A}\\
\big(k^2=m^2t\big)\quad&=\frac{m^{d-2A}}{\Gamma(d/2)(4\pi)^{d/2}}\int_0^\infty dt\,t^{\frac d2-1}(1+t)^{-A}\\
\big(t=\tfrac1s-1\big)\quad&=\frac{m^{d-2A}}{\Gamma(\frac d2)(4\pi)^{d/2}}\int_0^1ds\,s^{A-\frac d2-1}(1-s)^{\frac d2-1}
=\frac{m^{d-2A}}{\Gamma(\frac d2)(4\pi)^{d/2}}\underbrace{B\Big(A-\frac d2,\frac d2\Big)}_{\text{Beta function}}.
\end{aligned}
$$

From $B(p,q)=\dfrac{\Gamma(p)\Gamma(q)}{\Gamma(p+q)}$ we get

>
> $$\Phi(m,d,A)=\frac1{(4\pi)^{d/2}}\frac{\Gamma(A-\frac d2)}{\Gamma(A)}\frac1{(m^2)^{A-\frac d2}}.$$
>

Using $\Phi(m,d,A)$ we have

$$
\begin{aligned}
J_0(m)&=\int\frac{d^dk}{(2\pi)^d}\frac{E_k}2=\frac12\int\frac{d^dk}{(2\pi)^d}(m^2+k^2)^{1/2}
=\frac12\Phi\Big(m,d=3-2\epsilon,A=-\frac12\Big)\\
&=\frac12\frac1{(4\pi)^{d/2}}\frac{\Gamma(-2+\epsilon)}{\Gamma(-\frac12)}\frac1{(m^2)^{A-\frac d2}}.
\end{aligned}
$$

**Using $\Gamma(s+1)=s\Gamma(s)$:**

$$
\begin{aligned}
\Gamma(-2+\epsilon)&=\frac1{(-2+\epsilon)(-1+\epsilon)\epsilon}\Gamma(1+\epsilon)=\frac1{2\epsilon}\Big(1+\frac\epsilon2\Big)(1+\epsilon)(1-\gamma_E\epsilon)+O(\epsilon),\\
\Gamma\Big(-\frac12\Big)&=\frac1{-\frac12}\Gamma\Big(\frac12\Big)=-2\sqrt\pi,\\
\frac1{(4\pi)^{d/2}}&=(4\pi)^{-\frac32+\epsilon}=\frac{2\sqrt\pi}{(4\pi)^2}\big[1+\epsilon\ln(4\pi)\big]+O(\epsilon^2),\\
\frac1{(m^2)^{A-\frac d2}}&=(m^2)^{2-\epsilon}=m^4\underbrace{\mu^{-2\epsilon}}_{(*)}\Big(\frac{\mu^2}{m^2}\Big)^\epsilon=m^4\mu^{-2\epsilon}\Big(1+\epsilon\ln\frac{\mu^2}{m^2}\Big)+O(\epsilon^2).
\end{aligned}
$$

**$(*)$ Here we introduce the renormalization scale parameter $\mu$.**

$$
\begin{aligned}
\text{In summary}\quad J_0(m)&=\frac12\frac1{(4\pi)^{d/2}}\frac{\Gamma(-2+\epsilon)}{\Gamma(-\frac12)}\frac1{(m^2)^{A-\frac d2}}\\
&=\frac12\Big\{\frac{2\sqrt\pi}{(4\pi)^2}\big[1+\epsilon\ln(4\pi)\big]+O(\epsilon^2)\Big\}
\frac{\frac1{2\epsilon}(1+\frac\epsilon2)(1+\epsilon)(1-\gamma_E\epsilon)+O(\epsilon)}{-2\sqrt\pi}\\
&\qquad\times\Big\{m^4\mu^{-2\epsilon}\Big(1+\epsilon\ln\frac{\mu^2}{m^2}\Big)+O(\epsilon^2)\Big\}\\
&=-\frac{m^4\mu^{-2\epsilon}}{64\pi^2}\Big[\frac1\epsilon+\ln\frac{\mu^2}{m^2}+\ln(4\pi)-\gamma_E+\frac32+O(\epsilon)\Big].
\end{aligned}
$$

Introduce the $\overline{\rm MS}$ scheme to simplify further: $\ln\bar\mu^2\equiv\ln\mu^2+\ln(4\pi)-\gamma_E$

>
> $$\begin{aligned} \Rightarrow\ J_0(m)&=-\frac{m^4\mu^{-2\epsilon}}{64\pi^2}\Big[\frac1\epsilon+\ln\frac{\bar\mu^2}{m^2}+\frac32+O(\epsilon)\Big],\\ I_0(m)&=\frac1m\frac d{dm}J_0(m)=-\frac{m^2\mu^{-2\epsilon}}{16\pi^2}\Big[\frac1\epsilon+\ln\frac{\bar\mu^2}{m^2}+1+O(\epsilon)\Big]. \end{aligned}$$
>

Since $\displaystyle\int_{-\infty}^{+\infty}\frac{dk_4}{2\pi}\frac1{k_4^2+E_k^2}=\frac1{2E_k}$ $\Leftarrow$ $\big(\Phi(m,1,1)=\frac1{2m}\big)$, $I_0(m)$ can also be written as

$$
I_0(m)=\int\frac{d^{d+1}k_E}{(2\pi)^{d+1}}\frac1{k_E^2+m^2}=\int\frac{d^dk}{(2\pi)^d}\frac1{2E_k},\qquad\text{}d+1\text{: spacetime dimension}.
$$

Consider the $T=0$ limit:

$$
I(m,T)=T\sum_n\int\frac{d^dk}{(2\pi)^d}\frac1{\omega_n^2+k^2+m^2},\qquad T\sum_nf(\omega_n)\xrightarrow{T\to0}\int_{-\infty}^{+\infty}\frac{dk_4}{2\pi}f(k_4).
$$

**This shows that $I(m,T\to0)=I_0(m)=\displaystyle\int\frac{dk_E}{2\pi}\int\frac{d^dk}{(2\pi)^d}\frac1{k_E^2+E_k^2}$** ($k_E^2+E_k^2=k_E^2+\vec k^2+m^2$), i.e. the expression for $I_0(m)$ above.

## 10.2　Generic Discussion for RG

Q: Physical parameters? Are $m,\lambda$ measurable?

Now denote $m^2,\lambda$ as $m_B^2,\lambda_B$, the bare parameters (unrenormalized parameters) **$\to$ only in theory**;  
correspondingly, introduce the renormalized parameters $m_R^2,\lambda_R$ **$\to$ related to physical quantities**.

When $\lambda_R\ll1$, we should have $m_R\to m_B$, $\lambda_R\to\lambda_B$, **so the relation between $m_B,\lambda_B$ and $m_R,\lambda_R$ can be expressed as a Taylor Series:**

$$
\begin{cases}
m_B^2=m_R^2+\lambda_Rg^{(1)}(m_R^2)+O(\lambda_R^2),\\
\lambda_B=\lambda_R+\lambda_R^2h^{(1)}(m_R^2)+O(\lambda_R^3).
\end{cases}
$$

Note: $m_R,\lambda_R$ are defined at $T=0$.

**$g^{(1)},h^{(1)}$ should diverge when the regularization is removed ($\epsilon\to0$) (e.g. a $\propto1/\epsilon$ pole appears),**  
but for nonzero $\epsilon$, $g^{(1)},h^{(1)}$ are always finite, so the Taylor expansion can be regarded as valid.

Summary: **we have used the physical (renormalized) parameters $m_R,\lambda_R$ to express the original, "imaginary" (purely theoretical) parameters $m_B,\lambda_B$.**

Now replace the bare parameters in the earlier computation by the renormalized parameters:

$$
\begin{aligned}
f(T)&=J\big(m(m_R,\lambda_R),T\big)+3\lambda(m_R,\lambda_R)\big[I\big(m(m_R,\lambda_R),T\big)\big]^2+O\big(\lambda^2(m_R,\lambda_R)\big)\\
&=\phi^{(0)}(m_R^2,T)+\lambda_R\underbrace{\Big[\phi^{(1)}(m_R^2,T)+\frac{\partial\phi^{(0)}(m_R^2,T)}{\partial m_R^2}g^{(1)}(m_R^2)\Big]}_{\text{To order }O(\lambda_R)\text{, only the mass needs to be renormalized}}+O(\lambda_R^2),
\end{aligned}
$$

**where $\phi^{(0)},\phi^{(1)}$ come from the perturbative calculation with the bare parameters:**

$$
f(T)=\phi^{(0)}(m_B^2,T)+\lambda_B\phi^{(1)}(m_B^2,T)+O(\lambda_B^2).
$$

**Summary:** after some general discussion, we have proposed that there is a definite relation (in particular, a perturbative expansion) between the bare parameters & the RG parameters. **$\to$ Q: what exactly is the relation?**

## 10.3　Renormalization scheme: pole mass scheme

To determine the truly physical parameter $m_{\rm phy}^2$ (to order $O(\lambda_R)$), we should compute the full propagator $D(K)$.

> Def: the pole of the full propagator $D(K)$ at $\vec k=0$ $\Rightarrow m_{\rm phy}^2$.

**Define the **self-energy** $\Pi(K)$**: $D^{-1}(K)=D_0^{-1}(K)+\Pi(K)$. The full propagator can also be obtained by a perturbative expansion:

![Figure 35](/posts/finite-temperature-qft-note-6/fig_35.png)

Hence, to $O(\lambda)$,

![Figure 36](/posts/finite-temperature-qft-note-6/fig_36.png)

*Labels: 在 = at, 考虑） = considered).*

$$
D_0^{-1}(K)=m_B^2-K^2=m_B^2+\vec k^2-k_0^2 .
$$

**Free theory with $\Pi=0$: at $\vec k=0$, $D^{-1}=D_0^{-1}=m_B^2-k_0^2$, with the pole at $m_B^2$.**

In this case

$$
\begin{aligned}
D^{-1}(k_0,\vec k=0)&=D_0^{-1}(k_0,\vec k=0)+\Pi(k_0,\vec k=0)+O(\lambda_B^2)
=m_B^2-k_0^2-12\lambda_BI_0(m_B)+O(\lambda_B^2),
\end{aligned}
$$

hence

>
> $$m_{\rm phy}^2=m_B^2-12\lambda_BI_0(m_B)+O(\lambda_B^2)=m_R^2 \quad\xrightarrow{\ \text{invert}\ }\quad m_B^2=m_R^2-12\lambda_RI_0(m_R)+O(\lambda_R^2).$$
>

**All of this presupposes that perturbation theory holds.**  
Comparing with the earlier generic discussion:

$$
m_B^2=m_R^2-\lambda_Rg^{(1)}(m_R^2)+O(\lambda_R^2)\quad\Downarrow\quad g^{(1)}(m_R^2)=-12I_0(m_R).
$$

**For dimensional regularization with $d=3-2\epsilon$**

$$
I_0(m_R)=-\frac{m_R^2\mu^{-2\epsilon}}{16\pi^2}\Big[\frac1\epsilon+\ln\frac{\bar\mu^2}{m_R^2}+1+O(\epsilon)\Big],
$$

Comparing with the earlier generic discussion, **when the regularization is removed there is indeed a pole divergence of the form $1/\epsilon$**

$\downarrow$ We may expect these divergences to cancel out in $f(T)$ after RG.

**Summary:** the pole mass scheme fixes the concrete RG relation: $m_B=m_B(m_R,\lambda_R)$.

## 10.4　Review the form of $f(T)$

$$
f(T)=J(m_B,T)+3\lambda_B\big[I(m_B,T)\big]^2+O(\lambda_B^2).
$$

Now, using $m_B^2=m_R^2-12\lambda_RI_0(m_R)+O(\lambda_R^2)$ obtained from the pole mass scheme,

$$
I(m,T)=\frac1m\frac d{dm}J(m,T)=2\frac d{dm^2}J(m,T).
$$

**Taylor Expansion around the RG parameters:**

$$
\begin{aligned}
J(m_B,T)&=J(m_R,T)+(m_B^2-m_R^2)\frac{\partial J(m_R,T)}{\partial m_R^2}+O(\lambda_R^2)\\
&=J(m_R,T)+\big(-12\lambda_RI_0(m_R)\big)\Big(\frac12I(m,T)\Big)+O(\lambda_R^2)\\
&=J(m_R,T)-6\lambda_R\underbrace{I_0(m_R)}_{T\text{-indep part}}I(m_R,T),\\
\lambda_B\big[I(m_B,T)\big]^2&=\lambda_R\big[I(m_R,T)\big]^2+O(\lambda_R^2).
\end{aligned}
$$

Hence we have

$$
\begin{aligned}
f(T)&=J(m_R,T)-6\lambda_RI_0(m_R)I(m_R,T)+3\lambda_R\big[I(m_R,T)\big]^2+O(\lambda_R^2)\\
&=J(m_R,T)+3\lambda_R\big[I^2(m_R,T)-2I_0(m_R)I(m_R,T)\big]+O(\lambda_R^2).
\end{aligned}
$$

**Now the $O(\lambda_R)$ term expressed in terms of the RG parameters can be shown to be finite. This completes the task of RG: after switching to the physical parameters, the infinities vanish automatically.**

#### Proof of finiteness to $O(\lambda_R)$:

$$
J(m,T)=J_0(m)+J_T(m),\qquad I(m,T)=I_0(m)+I_T(m),
$$

$$
\begin{aligned}
I^2(m_R,T)-2I_0(m_R)I(m_R,T)&=\big[I_0(m_R)+I_T(m_R)\big]^2-2I_0(m_R)\big[I_0(m_R)+I_T(m_R)\big]\\
&=-I_0^2(m_R)+I_T^2(m_R).
\end{aligned}
$$

Hence

>
> $$\begin{aligned} f(T)&=J(m_R,T)+3\lambda_R\big[I^2(m_R,T)-2I_0(m_R)I(m_R,T)\big]+O(\lambda_R^2)\\ &=\underbrace{\big[J_0(m_R)-3\lambda_RI_0^2(m_R)\big]}_{T\text{-indep}}+\underbrace{\big[J_T(m_R)+3\lambda_RI_T^2(m_R)\big]}_{T\text{-dep; RG}\ \Rightarrow\ \text{convergent}}+O(\lambda_R^2). \end{aligned}$$
>

Compare with $f(T)$ expressed in terms of the bare parameters:

$$
\begin{aligned}
f(T)&=J(m_B,T)+3\lambda_B\big[I(m_B,T)\big]^2+O(\lambda_B^2)\\
&=\big[J_0(m_B)+J_T(m_B)\big]+3\lambda_B\big[I_0(m_B)+I_T(m_B)\big]^2+O(\lambda_B^2)\\
&=\big(J_0(m_B)+3\lambda_BI_0^2(m_B)\big)+\Big[J_T(m_B)+\underbrace{6\lambda_BI_0(m_B)I_T(m_B)}_{\text{no RG}\ \Rightarrow\ \text{diverge!}}+3\lambda_BI_T^2(m_B)\Big]+O(\lambda_B^2).
\end{aligned}
$$

$J_0(m)=\int\frac{d^3k}{(2\pi)^3}\frac{E_k}2\to$ divergent; $J_T(m,T)=T\int\frac{d^3k}{(2\pi)^3}\ln(1-e^{-\beta E_k})\to$ convergent;  
$I_0(m)=\frac1m\frac d{dm}J_0(m)=\int\frac{d^3k}{(2\pi)^3}\frac1{2E_k}\to$ divergent; $I_T(m,T)=\frac1m\frac d{dm}J_T(m,T)=\int\frac{d^3k}{(2\pi)^3}\frac{n_B(E_k)}{E_k}\to$ convergent.

> **[Summary]**
>
> RG $\Rightarrow$ $T$-dependent divergence cancelled out! **(mass renormalization in vacuum at one loop level)**

Diagrammatically expressed as

![Figure 37](/posts/finite-temperature-qft-note-6/fig_37.png)

**The cross represents the counter term $\delta m^2$.**

The $T$-indep part still diverges, but it has nothing to do with thermodynamics; it only matters for gravity.

## References

1.  何联毅（Lianyi He）. Finite Temperature Field Theory（课程录像）. 清华大学; bilibili BV12b4y1t7Sg.
