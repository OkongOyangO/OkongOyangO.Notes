---
title: "🤓A Thing or Two About Green's Functions"
date: 2021-10-12T17:07:59+08:00
draft: false
math: true
tags: ["Green's Function", "Many-Body Physics", "Renormalization", "Condensed Matter", "Handwritten Notes"]
categories: ["Physics Notes"]
---

## Green Function = Propagator

+ The physical meaning of the Green's function is simply the propagator!

A quantum state $|\psi(t)\rangle$ can itself be written as a linear superposition over a complete orthonormal basis, e.g. the energy eigenbasis $\{|E_n\rangle\}_{n}$, or the position basis (representation) $\{|r\rangle\}$.

<!--more-->

The time-dependent Green's function describes the probability amplitude that, from time $t$ to time $t'$, the basis state $|r\rangle$ propagates into the basis state $|r'\rangle$. So we can write the time-dependent Green's function as:

$$
G(r',t';r,t) = \langle r',t'|r,t\rangle = \langle r'|e^{-iH(t'-t)}|r\rangle
$$

because, obviously,

$$
\langle r'|\psi(t')\rangle = \psi(r',t') = \langle r'|e^{-iH(t'-t)}|\psi(t)\rangle = \int d^3r\,\langle r'|e^{-iH(t'-t)}|r\rangle\langle r|\psi(t)\rangle
$$

This is just inserting a $\hat{\mathbf{1}}$ into the bra(c)ket.

+ We can also expand in energy eigenstates～

Just insert $\hat{\mathbf{1}} = \sum_n |n\rangle\langle n|$ and we get:

$$
G(r,t;r',t') = \langle r|e^{-iH(t-t')}|r'\rangle = \sum_n\langle r|e^{-iH(t-t')}|n\rangle\langle n|r'\rangle = \sum_n e^{-iE_n(t-t')}\langle r|n\rangle\langle n|r'\rangle
$$

## Frequency Domain: Let's Have Some Fun with Fourier Transforms～

+ Fourier Transformation

Notice that the GF (Green Function) depends only on $t-t'$, so let's Fourier it～

$$
G(r,r';E) = \frac{1}{2\pi}\int G(r,r';t-t')\,e^{iE(t-t')}\,d(t-t')
$$

Expanding in the energy eigenbasis:

$$
G(r,r';E) = \sum_n \langle r|n\rangle\langle n|r'\rangle\,\delta(E-E_n)
$$

+ Retarded? Advanced?

Time to flip open the good old *Mathematical Methods for Physicists* (a.k.a. household math, physicist edition):

$$
\begin{aligned}
2\pi\delta(E-E_n) &= \int_{-\infty}^{+\infty} dt\, e^{i(E-E_n)t} = \lim_{\eta\to 0^+}\int_{-\infty}^{+\infty} dt\, e^{i(E-E_n)t}e^{-\eta|t|} \\
&= \lim_{\eta\to 0^+}\int_{0}^{+\infty} dt\, e^{i(E-E_n+i\eta)t} + \lim_{\eta\to 0^+}\int_{-\infty}^{0} dt\, e^{i(E-E_n-i\eta)t} \\
&= \lim_{\eta\to 0^+}\int_{-\infty}^{+\infty} dt\,\theta(t)\, e^{i(E-E_n+i\eta)t} + \lim_{\eta\to 0^+}\int_{-\infty}^{+\infty} dt\,\theta(-t)\, e^{i(E-E_n-i\eta)t} \\
&= \lim_{\eta\to 0^+}\frac{i}{E-E_n+i\eta} - \lim_{\eta\to 0^+}\frac{i}{E-E_n-i\eta}
\end{aligned}
$$

We can see that it splits into two parts, one for $t>0$ and one for $t<0$, corresponding to the direction in which the GF, as a propagator, travels along the time axis. So we classify them:

+ $\frac{i}{E-E_n+i\eta}$ propagates forward along the $t$ axis, obeying the causality of **cause first, effect later, and I'm your karma**, so let's call it the Retarded GF～

+ $\frac{i}{E-E_n-i\eta}$, well, let's just call it the Advanced GF～

In second quantization it can also be written as:

$$
G(r,t;r',t') = \langle \mathcal{T}[\hat{\psi}(r,t)\hat{\psi}^\dagger(r',t')]\rangle = \theta(t-t')\langle\hat{\psi}(r,t)\hat{\psi}^\dagger(r',t')\rangle + \theta(t'-t)\langle\hat{\psi}^\dagger(r',t')\hat{\psi}(r,t)\rangle
$$

Anyway, $\mathcal{T}$ puts whichever of $t$, $t'$ is larger on the left, so that it acts on the state last.

---

## Handwritten Notes

I chewed through a review on GFs, which also covers some renormalization methods for solving lattice models. Sharing my notes here～

The paper is *Pedagogical introduction to equilibrium Green's functions* by Odashima M M, Prado B G, Vernek E. The "A Thing or Two" part above is also distilled from it. Your support & corrections are very welcome :)

**Handwritten original (PDF):** [greens_function_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/greens_function/greens_function_handwritten.pdf)

**LaTeX typeset version (PDF):** [greens_function_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/greens_function/greens_function_latex.pdf)

> Originally published on Zhihu (in Chinese): <https://zhuanlan.zhihu.com/p/420673005>

---

## 1 Quantum GF

TDSE:

$$
i\hbar\frac{\partial}{\partial t}\Psi(\vec r,t)=H\Psi(\vec r,t)
$$

$$
\Downarrow
$$

$$
\Big[i\hbar\frac{\partial}{\partial t}+\frac{\hbar^2}{2m}\nabla^2\Big]\Psi=V\Psi
$$

Treat the RHS as an inhomogeneous term; but the RHS depends on $\Psi$, so a recursive solution is needed $\;\to\;$ **Lippmann–Schwinger equation** (Lippmann–Schwinger Eqn.).

Free solution: $H_0|\phi\rangle=E|\phi\rangle$; perturbed solution: $(H_0+V)|\psi\rangle=E|\psi\rangle$,

$$
{}|\psi\rangle=|\phi\rangle+\frac{1}{E-H_0}V|\psi\rangle,\qquad \frac{1}{E-H_0}:\ \text{inverse of }(E-H_0)\text{, GF}.
$$

To avoid the singularity problem:

$$
{}|\psi^\pm\rangle=|\phi\rangle+\frac{1}{E-H_0\pm i\varepsilon}V|\psi^\pm\rangle.
$$

We can insert a complete set of free-particle states $|\phi_\beta\rangle$:

$$
{}|\psi^\pm\rangle=|\phi\rangle+\int d\beta\,\frac{|\phi_\beta\rangle}{E-E_\beta\pm i\varepsilon}\langle \phi_\beta|V|\psi^\pm\rangle,
$$

>
> $$|\psi_\alpha^\pm\rangle=|\phi_\alpha\rangle+\int d\beta\,\frac{T^\pm_{\beta\alpha}|\phi_\beta\rangle}{E_\alpha-E_\beta\pm i\varepsilon},\qquad T^\pm_{\beta\alpha}\equiv\langle \phi_\beta|V|\psi_\alpha^\pm\rangle.$$
>

Here, similarly, we introduce the inverse of $(i\hbar\partial_t-\hat H_0)$:

$$
\Big(i\hbar\frac{\partial}{\partial t}+\frac{\hbar^2}{2m}\nabla^2\Big)G(\vec r,t;\vec r',t')=\delta^{(3)}(\vec r-\vec r')\,\delta(t-t'),
$$

then

$$
\Psi(\vec r,t)=\int G(\vec r,t;\vec r',t')\,V(\vec r',t')\Psi(\vec r',t')\,d^3r'.
$$

The GF is also known as the **propagator**.

#### Basic theory of GF

$$
Df(x)=g(x),\qquad DG(x,x')=\delta(x-x')\ \Rightarrow\ f(x)=\int G(x,x')g(x')\,dx'.
$$

#### More insight into the GF's propagating property:

Time-evolution operator: $U(t,t')=e^{-\frac i\hbar H(t-t')}$,

$$
\begin{aligned} |\Psi(t)\rangle&=U(t,t')|\Psi(t')\rangle,\\ \Psi(\vec r,t)=\langle\vec r|\Psi(t)\rangle&=\langle \vec r|e^{-\frac i\hbar H(t-t')}|\Psi(t')\rangle\\ \text{(insert identity)}\quad&=\int\langle \vec r|e^{-\frac i\hbar H(t-t')}|\vec r'\rangle\langle\vec r'|\Psi(t')\rangle\,d\vec r' \equiv\int G(\vec r,t;\vec r',t')\,\Psi(\vec r',t')\,d^3r', \end{aligned}
$$

$$
G(\vec r,t;\vec r',t')=\langle \vec r|e^{-\frac i\hbar H(t-t')}|\vec r'\rangle=\langle\vec r,t|\vec r',t'\rangle,\qquad |\vec r,t\rangle\equiv e^{\frac i\hbar Ht}|\vec r\rangle.
$$

Using a complete set (eigenstates of $H$), we again insert a completeness relation $\sum_n|n\rangle\langle n|=1$:

$$
G(\vec r,t;\vec r',t')=\sum_n\langle \vec r|e^{-\frac i\hbar H(t-t')}|n\rangle\langle n|\vec r'\rangle =\sum_n\langle\vec r|n\rangle\langle n|\vec r'\rangle\,e^{-\frac i\hbar E_n(t-t')} =\sum_n\varphi_n(\vec r)\varphi_n^*(\vec r')\,e^{-\frac i\hbar E_n(t-t')}.
$$

FT $\to$ frequency domain, using $\dfrac1{2\pi}\displaystyle\int e^{ip(x-a)}dp=\delta(x-a)$:

$$
\begin{aligned} G(\vec r,\vec r';E)&=\frac1{2\pi\hbar}\int G(\vec r,\vec r';t-t')\,e^{i\frac E\hbar(t-t')}\,d(t-t')\\ &=\frac1{2\pi\hbar}\int\sum_n\varphi_n(\vec r)\varphi_n^*(\vec r')\,e^{\frac i\hbar(E-E_n)(t-t')}\,d(t-t')\\ &=\sum_n\varphi_n(\vec r)\varphi_n^*(\vec r')\,\delta(E-E_n). \end{aligned}
$$

To guarantee causality we need $t'< t$, so $e^{i\frac E\hbar(t-t')}\to e^{i\frac E\hbar\theta(t-t')(t-t')}$.

$$
\begin{aligned} G(r,t;r',t')&=G(r,r',t-t')=\sum_n\varphi_n(\vec r)\varphi_n^*(\vec r')\,e^{-iE_n(t-t')},\\ G(r,r';E)&=\int_{-\infty}^{+\infty}dt\,G(r,r',t)\,e^{iEt} =\sum_n\varphi_n(\vec r)\varphi_n^*(\vec r')\underbrace{\int_{-\infty}^{+\infty}dt\,e^{i(E-E_n)t}}_{2\pi\delta(E-E_n)}. \end{aligned}
$$

$$
\begin{aligned} &\lim_{\eta\to0^+}\int_{-\infty}^{+\infty}dt\,e^{i(E-E_n)t}e^{-\eta|t|} =\lim_{\eta\to0^+}\Big(\int_{-\infty}^0\cdots+\int_0^{+\infty}\cdots\Big)\\ &=\frac1{i(E-E_n)-\eta}(0-1)+\frac1{i(E-E_n)+\eta}(1-0)\\ &=\lim_{\eta\to0^+}\Big(\underbrace{\frac{i}{E-E_n+i\eta}}_{\text{Retarded}}-\underbrace{\frac{i}{E-E_n-i\eta}}_{\text{Advanced}}\Big), \end{aligned}
$$

thus

$$
\int_0^\infty dt\,e^{i(E-E_n)t}=\lim_{\eta\to0^+}\frac{i}{E-E_n+i\eta}=\frac{i}{E-E_n}.
$$

Feynman introduced GFs as propagators into QFT and invented Feynman diagrams for the perturbation expansion.

## 2 Second Quantization

**Feynman propagator**:

$$
G(\vec r,t;\vec r',t')=\big\langle T[\psi(\vec r,t)\psi^\dagger(\vec r',t')]\big\rangle =\theta(t-t')\langle \psi(\vec r,t)\psi^\dagger(\vec r',t')\rangle-\theta(t'-t)\langle \psi^\dagger(\vec r',t')\psi(\vec r,t)\rangle.
$$

#### Electron GF

"Causal" GF (particle & antiparticle):

$$
G^c_{ij}(t,t')=-i\big\langle T[c_i(t)c_j^\dagger(t')]\big\rangle,
$$

$c_j^\dagger$ creates an $e^-$ at the $j$-th site.

$$
T[c_i(t)c_j^\dagger(t')]=\theta(t-t')\,c_i(t)c_j^\dagger(t')-\theta(t'-t)\,c_j^\dagger(t')c_i(t).
$$

The time-ordering operator guarantees causal ordering (later times to the left).

2 more GFs:

>
> $$\begin{aligned} \text{retarded GF}\quad G^r_{ij}(t,t')&=-i\theta(t-t')\big\langle\{c_i(t),c_j^\dagger(t')\}\big\rangle,\\ \text{advanced GF}\quad G^a_{ij}(t,t')&=+i\theta(t'-t)\big\langle\{c_i(t),c_j^\dagger(t')\}\big\rangle. \end{aligned}$$
>

$G^r_{ij}$ is non-zero only for $t>t'$ ($G^a_{ij}$ for $t'>t$) $\hookrightarrow$ used to calculate the response after a perturbation.

And we have $G^a_{ij}(t,t')=[G^r_{ij}(t,t')]^\dagger$.

The GFs carry info about the system's excitations, **since the time evolution is governed by the Hamiltonian.**

## 3 Spectral Representation

GF in the time domain $\to$ GF in the energy domain; at equilibrium / $\partial\mathcal H/\partial t=0$ $\to$ $G$ depends only on $t-t'$, i.e. $G(t,t')=G(t-t')$.

E.g. the free-particle Hamiltonian (non-interacting system): $\mathcal H=\sum_m\varepsilon_mc_m^\dagger c_m$.

Heisenberg picture:

$$
\begin{cases}c_n(t)=e^{-i\varepsilon_nt}c_n\\ c_n^\dagger(t)=e^{i\varepsilon_nt}c_n^\dagger\end{cases}
$$

Then, according to the second-quantized version of the GF,

$$
\begin{aligned} G^r_{ij}(t,t')&=-i\theta(t-t')\big\langle\{c_i(t),c_j^\dagger(t')\}\big\rangle &&\text{retarded }t>t'\\ G^a_{ij}(t,t')&=\phantom{-}i\theta(t'-t)\big\langle\{c_i(t),c_j^\dagger(t')\}\big\rangle &&\text{advanced }t< t' \end{aligned}
$$

then

$$
\begin{aligned} G^r_{nn'}(t-t')&=-i\theta(t-t')\,e^{-i\varepsilon_n(t-t')}\,\delta_{nn'},\\ G^a_{nn'}(t-t')&=\phantom{-}i\theta(t'-t)\,e^{i\varepsilon_n(t'-t)}\,\delta_{nn'}\qquad\text{(diagonal for non-interacting)}. \end{aligned}
$$

Spectral representation:

$$
\theta(t)=-\frac1{2\pi i}\int_{-\infty}^{\infty}d\omega\,\frac{e^{-i\omega t}}{\omega+i\eta}
$$

$$
\begin{aligned} G^r_{nn}(t-t')&=\frac1{2\pi}\int_{-\infty}^{+\infty}d\omega\,\frac{e^{-i(\omega+\varepsilon_n)(t-t')}}{\omega+i\eta} =\frac1{2\pi}\int_{-\infty}^{+\infty}\frac{e^{-i\omega(t-t')}}{\omega-\varepsilon_n+i\eta}\,d\omega\\ &\equiv\frac1{2\pi}\int_{-\infty}^{+\infty}G^r_{nn}(\omega)\,e^{-i\omega(t-t')}\,d\omega \end{aligned}
$$

>
> $$G^r_{nn}(\omega)=\frac1{\omega-\varepsilon_n+i\eta}\ \ (\text{analytic in the upper half-plane}),\qquad G^a_{nn}(\omega)=\frac1{\omega-\varepsilon_n-i\eta}\ \ (\text{analytic in the lower half-plane}).$$
>

$$
G^{r/a}_{nn'}(\omega)=\langle n|\sum_m\frac{|m\rangle\langle m|}{\omega-\varepsilon_m\pm i\eta}|n'\rangle.
$$

Site basis:

$$
G^{r/a}_{ij}(\omega)=\sum_n\frac{\langle i|n\rangle\langle n|j\rangle}{\omega-\varepsilon_n\pm i\eta}.
$$

1.  Non-interacting system: pole $\leftrightarrow$ eigenenergy;

2.  the imaginary part of the diagonal retarded/advanced GF (site basis $\{|i\rangle\}$) $\Downarrow$ the local density of states of the system:

$$
\rho_i(\omega)=\mp\frac1\pi\,\mathrm{Im}\{G^{r/a}_{ii}(\omega)\}.
$$

Density matrix: diagonal $\to$ population; off-diagonal $\to$ covariance.

**Proof** (explained from the definition): the **local density of states** of a discrete spectrum is

$$
\rho_i(\omega)=\sum_n|\langle n|i\rangle|^2\,\delta(\omega-\varepsilon_n),
$$

$\rho_i(\omega)$: how many states of energy $\omega$ can be observed on site $i$; $|\langle n|i\rangle|^2$: the probability (expected number) that, in the eigenstate $|n\rangle$, the particle is found on site $i$; $\delta(\omega-\varepsilon_n)$: the levels are discrete, so something is seen only when $\omega=$ some level $\varepsilon_n$.

*Proof.* $\mathrm{RHS}=\mp\frac1\pi\mathrm{Im}\{G^{r/a}_{ii}(\omega)\}$; take the retarded one as an example:

$$
\begin{aligned} \mathrm{Im}\,G^r_{ii}(\omega)&=\big(G^r_{ii}(\omega)-G^{r\dagger}_{ii}(\omega)\big)/(2i) =\sum_n|\langle n|i\rangle|^2\Big(\frac1{\omega-\varepsilon_n+i\eta}-\frac1{\omega-\varepsilon_n-i\eta}\Big)\Big/2i\\ &=\sum_n|\langle n|i\rangle|^2\,(-2\pi i)\,\delta(\omega-\varepsilon_n)/2i\qquad(\leftarrow\text{Cauchy})\\ &=-\pi\sum_n|\langle n|i\rangle|^2\,\delta(\omega-\varepsilon_n), \end{aligned}
$$

hence LHS $=$ RHS. $\square$

① poles $\leftrightarrow$ eigenenergies. What about interacting systems?

#### Retarded GF:

$$
\begin{aligned} G^r_{ij}(t,t')&=-i\theta(t-t')\big\langle\{c_i(t),c_j^\dagger(t')\}\big\rangle\\ &=-i\theta(t-t')\big\langle\{e^{iH(t-t')}c_i(t')e^{-iH(t-t')},c_j^\dagger(t')\}\big\rangle\quad(\leftarrow\text{Heisenberg Picture})\\ &=-i\theta(t-t')\big\langle\big[e^{iH(t-t')}c_i(t')e^{-iH(t-t')}c_j^\dagger(t')+c_j^\dagger(t')e^{iH(t-t')}c_i(t')e^{-iH(t-t')}\big]\big\rangle, \end{aligned}
$$

$$
\begin{aligned} G^r_{ij}(t,t')&=-i\theta(t-t')\sum_m\big\langle\big[e^{iH(t-t')}c_i(t')e^{-iH(t-t')}|m\rangle\langle m| c_j^\dagger(t')\\ &\hspace{6em}+c_j^\dagger(t')e^{iH(t-t')}|m\rangle\langle m| c_i(t')e^{-iH(t-t')}\big]\big\rangle\\ &=-i\theta(t-t')\sum_m\big\langle\big[e^{-i\varepsilon_m(t-t')}e^{iH(t-t')}c_i(t')|m\rangle\langle m| c_j^\dagger(t')\\ &\hspace{6em}+e^{i\varepsilon_m(t-t')}c_j^\dagger(t')|m\rangle\langle m| c_i(t')e^{-iH(t-t')}\big]\big\rangle. \end{aligned}
$$

**Quantum statistical average**:

$$
\langle A\rangle=Z^{-1}\operatorname{Tr}[e^{-\beta H}A]=Z^{-1}\sum_n\langle n| e^{-\beta H}A|n\rangle=Z^{-1}\sum_ne^{-\beta\varepsilon_n}\langle n|A|n\rangle
$$

$$
\begin{aligned} \Rightarrow G^r_{ij}(t,t')&=-i\frac1Z\theta(t-t')\sum_{nm}e^{-\beta\varepsilon_n}\Big[e^{-i\varepsilon_m(t-t')}\langle n| e^{iH(t-t')}c_i(t')|m\rangle\langle m| c_j^\dagger(t')|n\rangle\\ &\hspace{9em}+e^{i\varepsilon_m(t-t')}\langle n| c_j^\dagger(t')|m\rangle\langle m| c_i(t')e^{-iH(t-t')}|n\rangle\Big]\\ &=-i\frac1Z\theta(t-t')\sum_{nm}e^{-\beta\varepsilon_n}\Big[e^{i(\varepsilon_n-\varepsilon_m)(t-t')}\langle n| c_i(t')|m\rangle\langle m| c_j^\dagger(t')|n\rangle\\ &\hspace{9em}+e^{i(\varepsilon_m-\varepsilon_n)(t-t')}\langle n| c_j^\dagger(t')|m\rangle\langle m| c_i(t')|n\rangle\Big]. \end{aligned}
$$

Diagonal (set $i=j$):

$$
\begin{aligned} G^r_{ii}(t,t')&=-i\frac1Z\theta(t-t')\sum_{nm}e^{-\beta\varepsilon_n}\Big[e^{i(\varepsilon_n-\varepsilon_m)(t-t')}\langle n| c_i(t')|m\rangle\langle m| c_i^\dagger(t')|n\rangle\\ &\hspace{9em}+e^{i(\varepsilon_m-\varepsilon_n)(t-t')}\langle n| c_i^\dagger(t')|m\rangle\langle m| c_i(t')|n\rangle\Big]\\ &\overset{\text{index change}}{=}-i\frac1Z\theta(t-t')\sum_{nm}|\langle n| c_i(t')|m\rangle|^2\,e^{-i(\varepsilon_m-\varepsilon_n)(t-t')}\big(e^{-\beta\varepsilon_n}+e^{-\beta\varepsilon_m}\big). \end{aligned}
$$

Using $\theta(t)=-\frac1{2\pi i}\int\frac{e^{-i\omega t}}{\omega+i\eta}d\omega$ we get:

> **[General interacting GF]**
> 
> $$\text{Spectral form}\qquad G^r_{ii}(\omega)=\frac1Z\sum_{nm}\frac{|\langle n| c_i(0)|m\rangle|^2}{\omega-(\varepsilon_m-\varepsilon_n)+i\eta}\big(e^{-\beta\varepsilon_n}+e^{-\beta\varepsilon_m}\big)$$
> 
> $$\text{Local DOS}\qquad \rho_i(\omega)=\frac1Z\sum_{nm}|\langle n| c_i(0)|m\rangle|^2\big(e^{-\beta\varepsilon_n}+e^{-\beta\varepsilon_m}\big)\,\delta[\omega-(\varepsilon_m-\varepsilon_n)]$$
>

$$
\int\rho_i(\omega)\,d\omega=\frac1Z\sum_{nm}|\langle n| c_i(0)|m\rangle|^2\big(e^{-\beta\varepsilon_n}+e^{-\beta\varepsilon_m}\big).
$$

Generalized:

1.  poles $\leftrightarrow$ $\varepsilon_m-\varepsilon_n$ (energy-level differences);

2.  the local DOS depends on $T$.

Though generalized, we only discuss non-interacting terms.

**$*$ Cauchy Relation**

$$
\frac1{\omega-\varepsilon\pm i\eta}=\mathrm{P.V.}\Big(\frac1{\omega-\varepsilon}\Big)\mp i\pi\delta(\omega-\varepsilon),
$$

thus

$$
\frac1{\omega-\varepsilon+i\eta}-\frac1{\omega-\varepsilon-i\eta}=-2\pi i\,\delta(\omega-\varepsilon).
$$

## 4 EOM Technique

$$
\begin{aligned} i\partial_tG^r_{ij}(t,t')&=i(-i)\partial_t\theta(t-t')\big\langle\{c_i(t),c_j^\dagger(t')\}\big\rangle -i\theta(t-t')\big\langle\{i\dot c_i(t),c_j^\dagger(t')\}\big\rangle\\ &=\delta(t-t')\delta_{ij}-i\theta(t-t')\big\langle\{[c_i,H](t),c_j^\dagger(t')\}\big\rangle\\ &\qquad\text{(Hamiltonian determines its dynamics)}. \end{aligned}
$$

Simplified notation of the retarded GF (spectral form):

$$
G^r_{ij}(\omega)=\langle\!\langle c_i;c_j^\dagger\rangle\!\rangle,\qquad \delta(t)=\frac1{2\pi}\int e^{i\omega t}(-1)\,d\omega .
$$

In the spectral representation, $\partial_t\to i\omega$, $\delta(t)\to-1$, thus

$$
i(i\omega)G^r_{ij}(\omega)=-\delta_{ij}-\langle\!\langle [c_i,H];c_j^\dagger\rangle\!\rangle,
$$

>
> $$\omega G^r_{ij}(\omega)=\delta_{ij}+\langle\!\langle [c_i,H];c_j^\dagger\rangle\!\rangle\qquad(\text{{coupling with other propagators}})$$
>

## A. non-interacting linear chain

Localized energy level (single orbital) $\sim$ s orbitals…

$$
\mathcal H=\sum_l\varepsilon_lc_l^\dagger c_l+\sum_l\big(t_{l+1,l}\,c_l^\dagger c_{l+1}+t_{l,l+1}\,c_{l+1}^\dagger c_l\big) =h_{\rm pot}+h_{\rm kin},
$$

$h_{\rm pot}$: local potential, $h_{\rm kin}$: kinetic; Hermitian iff $t_{l+1,l}^*=t_{l,l+1}$. Then

$$
\begin{aligned} [c_i,h_{\rm pot}]&=\sum_l\varepsilon_l[c_i,c_l^\dagger c_l]=\varepsilon_ic_i,\\ [c_i,h_{\rm kin}]&=\sum_l\big\{t_{l+1,l}[c_i,c_l^\dagger c_{l+1}]+t_{l,l+1}[c_i,c_{l+1}^\dagger c_l]\big\} =\big(t_{i+1,i}\,c_{i+1}+t_{i-1,i}\,c_{i-1}\big)=\sum_{j=\pm1}t_{i+j,i}\,c_{i+j}. \end{aligned}
$$

Then the EOM becomes

$$
\omega G^r_{ij}(\omega)=\delta_{ij}+\langle\!\langle [c_i,H];c_j^\dagger\rangle\!\rangle=\delta_{ij}+\varepsilon_iG^r_{ij}+\sum_{k=\pm1}t_{i+k,i}\,G^r_{i+k,j}(\omega)
$$

$$
\to\quad(\omega-\varepsilon_i+i\eta)\,G^r_{ij}(\omega)=\delta_{ij}+\sum_{k=\pm1}t_{i+k,i}\,G^r_{i+k,j}(\omega).
$$

This is only the simplest example: n.n. coupling and a non-interacting Hamiltonian, where the kinetic and potential energies are only single-body operators. For interacting systems $\to$ it is hard to get analytical/numerical solutions.

## B. 2-site chain: H$_2$

**only considering the s orbital**

$$
H=\varepsilon_0(n_1+n_2)+t\,c_2^\dagger c_1+t^*c_1^\dagger c_2,\qquad n_i=c_i^\dagger c_i,
$$

$$
H=\begin{pmatrix}\varepsilon_0&\\&\varepsilon_0\end{pmatrix}+\begin{pmatrix}&t^*\\t&\end{pmatrix} \quad\text{then}\quad\varepsilon=\varepsilon_0\mp|t|.
$$

![Figure 1](/posts/greens-function-notes/fig_1.png)

*Labels: 反成键 = antibonding, 成键 = bonding, 分子轨道 = molecular orbitals.*

#### local GF

$$
G^r_{ij}(t,t')=-i\theta(t-t')\big\langle\{c_i(t),c_j^\dagger(t')\}\big\rangle
$$

EOM of the GF:

$$
\omega G^r_{ij}(\omega)=\delta_{ij}+\langle\!\langle [c_i,H];c_j^\dagger\rangle\!\rangle
$$

$$
\Big\downarrow\ \text{Approx.\ single particle / n.n.\ coupling}
$$

$$
(\omega-\varepsilon_i+i\eta)\,G^r_{ij}(\omega)=\delta_{ij}+\sum_{k=\pm1}t_{i+k,i}\,G^r_{i+k,j}(\omega).
$$

In the 2-site case:

$$
\begin{aligned} (\omega-\varepsilon_0+i\eta)\,G^r_{11}(\omega)&=1+t\,G^r_{21}(\omega),\\ (\omega-\varepsilon_0+i\eta)\,G^r_{21}(\omega)&=t^*G^r_{11}(\omega). \end{aligned}
$$

**(If we treat the n.n. coupling as a perturbation, this is the unperturbed part)**

Let's introduce the **undressed local GF** for isolated sites:

>
> $$g^r(\omega)=\frac1{\omega-\varepsilon_0+i\eta}=g^r_1(\omega)=g^r_2(\omega)$$
>

Setting $t=0$: coupling strength $\to0$, i.e. the isolated-site model,

$$
g^r=\begin{pmatrix}g^r_1&\\&g^r_2\end{pmatrix},\qquad G^r=\begin{pmatrix}G^r_{11}&G^r_{12}\\G^r_{21}&G^r_{22}\end{pmatrix}.
$$

$(1\leftrightarrow2)$ symmetry $\to$ $G^r_{11}=G^r_{22}$, $g^r_1=g^r_2=g^r$.

EOM $\to$ coupled equations:

$$
\begin{cases}(\omega-\varepsilon_0+i\eta)\,G^r_{11}(\omega)=1+t\,G^r_{21}(\omega)\\ (\omega-\varepsilon_0+i\eta)\,G^r_{21}(\omega)=t^*G^r_{11}(\omega)\end{cases}
$$

Here we adopt the condition:

$$
g^r(\omega)=G^r_{11}(\omega)\big|_{t\to0}=\frac1{\omega-\varepsilon_0+i\eta}
$$

Rewriting $\to$

$$
\begin{cases}G^r_{11}(\omega)=g^r(\omega)+g^r(\omega)\,t\,G^r_{21}(\omega)\\ G^r_{21}(\omega)=g^r(\omega)\,t^*G^r_{11}(\omega)\end{cases}
$$

then

>
> $$G^r=g^r+g^rVG^r,\qquad V=\begin{pmatrix}&t^*\\t&\end{pmatrix}\ \ (\text{it's the perturbation term})$$
> 
> $$G^r=(1-g^rV)^{-1}g^r\qquad(\text{exact solution})$$
>

Thus we can derive $G^r$ from $g^r$ & $V$ (the coupling term).

In the 2-site case, solve for $G^r_{11}$ $\to$ then get the LDOS. Just substitute ② into ①:

$$
\begin{cases}G^r_{11}(\omega)=g^r(\omega)+g^r(\omega)\,t\,G^r_{21}(\omega)\quad(1)\\ G^r_{21}(\omega)=g^r(\omega)\,t^*G^r_{11}(\omega)\quad(2)\end{cases}
$$

$$
G^r_{11}(\omega)=g^r(\omega)+g^r(\omega)\,t\,g^r(\omega)\,t^*G^r_{11}(\omega)
$$

$$
\begin{aligned} \to\ G^r_{11}(\omega)&=\frac{g^r(\omega)}{1-|t|^2\big(g^r(\omega)\big)^2} =\frac{1/(\omega-\varepsilon_0+i\eta)}{1-|t|^2\dfrac{g^r(\omega)}{\omega-\varepsilon_0+i\eta}}\quad(\text{keep one }g^r\text{})\\ &=\frac1{\omega-\varepsilon_0-|t|^2g^r(\omega)+i\eta},\qquad g^r(\omega)=\mathrm{Re}+i\,\mathrm{Im}. \end{aligned}
$$

$$
t=0:\quad G^r_{11}(\omega)=g^r(\omega)=\frac1{\omega-\varepsilon_0+i\eta}
$$

$$
\xrightarrow[\ t\ ]{\ \text{turn on coupling}\ }\ \frac1{\omega-\big[\varepsilon_0+|t|^2\,\mathrm{Re}\,g^r(\omega)\big]+i\big(\eta-|t|^2\,\mathrm{Im}\,g^r(\omega)\big)}
$$

Annotations: $\varepsilon_0$: the resonance is at $\varepsilon_0$; $+i\eta$: broadens the $\delta$ function; real part of the denominator: change of the resonance energy; imaginary part of the denominator: broadening of the peak.

For the 2-site example, $g^r(\omega)=\dfrac1{\omega-\varepsilon_0+i\eta}$, whose imaginary part $\to$ $\delta$-function like, so this checks out.

$$
G_{11}(\omega)=\frac{1/2}{\omega-(\varepsilon_0-|t|)+i\eta}+\frac{1/2}{\omega-(\varepsilon_0+|t|)+i\eta}.
$$

As mentioned before: the poles of the GF $\to$ eigenenergies; the imaginary part of the GF $\to$ LDOS.

$\omega=\varepsilon_0+|t|$; $\omega=\varepsilon_0-|t|$.

Probability $\tfrac12$ of being on site 1; probability $\tfrac12$ of being on site 1.

**LDOS is $\tfrac12$ (integrated)**; **LDOS is $\tfrac12$ (integrated)**.

## 5 Dyson Eqn.

>
> $$G(\omega)=g(\omega)+g(\omega)\,\Sigma(\omega)\,G(\omega)$$
>

**(Review) $\underset{\text{dressed}}{G^r}=\underset{\text{undressed}}{g^r}+g^rVG^r$** (within the perturbative approach).

A key term: the self-energy $\sim$ self-consistent interaction. With interactions things get more complicated; in the 2-site problem there is no interaction yet.

## 6 Semi-infinite linear chain

![Figure 2](/posts/greens-function-notes/fig_2.png)

Semi-infinite $\to$ cannot be diagonalized $\to$ recursive approach $\to$ good for TB models.

#### Decimation Technique

Renormalization $\to$ effective site 2; the inversion symmetry of the H$_2$ model is not used.

![Figure 3](/posts/greens-function-notes/fig_3.png)

Then $G^r=g^r+g^rVG^r$:

$$
\begin{aligned} \begin{pmatrix}G^r_{11}\\G^r_{21}\end{pmatrix}&=\begin{pmatrix}g^r_1\\0\end{pmatrix}+\begin{pmatrix}g^r_1&\\&g^r_2\end{pmatrix}\begin{pmatrix}&t^*\\t&\end{pmatrix}\begin{pmatrix}G^r_{11}\\G^r_{21}\end{pmatrix} =\begin{pmatrix}g^r_1\\0\end{pmatrix}+\begin{pmatrix}&g^r_1t^*\\g^r_2t&\end{pmatrix}\begin{pmatrix}G^r_{11}\\G^r_{21}\end{pmatrix}\\ \Rightarrow\begin{pmatrix}G^r_{11}\\G^r_{21}\end{pmatrix}&=\begin{pmatrix}g^r_1+g^r_1t^*G^r_{21}\\ g^r_2\,t\,G^r_{11}\end{pmatrix} \end{aligned}
$$

![Figure 4](/posts/greens-function-notes/fig_4.png)

Here let $g^r_2=\tilde G_2$; the equations become

$$
\begin{cases}G_{11}=g_1+g_1\,t\,G_{21}\\ G_{21}=\tilde G_2\,t^*G_{11}\end{cases}
$$

But when $t\to0$, **$\tilde G_2$ is the GF of the effective site $\tilde2$ isolated from site 1**, so $\tilde G_2=G_{11}$, and therefore

$$
g_1|t|^2G_{11}^2-G_{11}+g_1=0.
$$

$$
\begin{pmatrix}G^r_{11}&G^r_{12}&G^r_{13}&\cdots\\G^r_{21}&G^r_{22}&G^r_{23}&\cdots\\G^r_{31}&G^r_{32}&G^r_{33}&\cdots\\\vdots&&&\ddots\end{pmatrix}
$$

$t\to0$ (between 1 and $\tilde2$): site 1 is isolated, $G^r_{1i}=0$ ($i\ne1$); the remaining $G^r_{\tilde2\tilde2}$ then becomes the end point of a semi-infinite chain $\to$ $\tilde G^r_2\to G^r_{11}$ (undressed).

$\to$ Solution:

$$
G_{11}=\frac1{2g_1|t|^2}\Big(1\pm\sqrt{1-4|t|^2g_1^2}\Big).
$$

Substituting $g_1=\dfrac1{\omega-\varepsilon_0+i\eta}$ gives

$$
G_{11}=\frac{\omega-\varepsilon_0+i\eta}{2|t|^2}\Big[1\pm\sqrt{1-\frac{4|t|^2}{(\omega-\varepsilon_0+i\eta)^2}}\Big].
$$

It should vanish as $|\omega|\to\infty$, so we take the "$-$" sign:

>
> $$G_{11}=\frac{\omega-\varepsilon_0+i\eta}{2|t|^2}\Big[1-\sqrt{1-\frac{4|t|^2}{(\omega-\varepsilon_0+i\eta)^2}}\Big]$$
>

$G_{11}$ is actually the **surface GF**.

$\mathrm{Im}\,G$ and $\mathrm{Re}\,G$ are related by the **Hilbert transform**:

$$
g(y)=\frac1\pi\,\mathrm{P.V.}\int_{-\infty}^{+\infty}\frac{f(x)\,dx}{x-y}.
$$

This gives the edge DOS:

$$
\rho_1(\omega)=-\frac1\pi\,\mathrm{Im}\,G_{11}(\omega)=\frac1{\pi|t|}\sqrt{1-\Big(\frac{\omega-\varepsilon_0}{2|t|}\Big)^2}\ \theta\big(2|t|-|\omega-\varepsilon_0|\big).
$$

Hence

![Figure 5](/posts/greens-function-notes/fig_5.png)

band-width $4|t|$.

## 7 Infinite linear chain

Similarly, the infinite chain can be viewed as

![Figure 6](/posts/greens-function-notes/fig_6.png)

Then it is still the general 2-site EOM (spectral domain)

$$
\begin{pmatrix}G^r_{11}\\G^r_{21}\end{pmatrix}=\begin{pmatrix}g^r_1+g^r_1t^*G^r_{21}\\ g^r_2\,t\,G^r_{11}\end{pmatrix}
$$

$g^r_1,g^r_2$ are the results with $t$, $t^*$ turned off, i.e.

![Figure 7](/posts/greens-function-notes/fig_7.png)

Hence $g^r_1=g^r_2=G^r_{11}(\text{semi-infinite})\equiv\tilde G_1$, giving

$$
G_{11}=\frac{\tilde G_1}{1-\tilde G_1^2|t|^2}.
$$

It can also be split as

![Figure 8](/posts/greens-function-notes/fig_8.png)

Using the general 3-site EOM:

$$
G_0=\frac{g_0}{1-2|t|^2g_0\tilde G_1},\qquad g_0\ \text{i.e.}\ g_1\ \text{alone, isolated}\ \to\frac1{\omega-\varepsilon_0+i\eta}.
$$

**The two agree; the result is unique.**

Hence

$$
G_0=\frac{-i}{2|t|}\,\frac1{\sqrt{1-\Big(\dfrac{\omega-\varepsilon_0+i\eta}{2|t|}\Big)^2}}
$$

Take the imaginary part $\to$ LDOS:

![Figure 9](/posts/greens-function-notes/fig_9.png)

Spikes $\to$ low-dimensional periodic system: **van Hove singularity**.

## 8 3-site model & surface-bulk recursive GF method

![Figure 10](/posts/greens-function-notes/fig_10.png)

Now omit "$r$" for simplicity (retarded).

$$
g_i\,(\text{undressed})=\frac1{\omega-\varepsilon_0+i\eta}.
$$

**Site 1**:

$$
G_{11}=g_1+g_1\,t\,G_{21},
$$

$G_{ij}$: "from $i$ to $j$":

$$
G_{21}=g_2\,t^*G_{11}+g_2\,t\,G_{31},\qquad G_{31}=g_3\,t^*G_{21}.
$$

![Figure 11](/posts/greens-function-notes/fig_11.png)

We get

$$
G_{11}=\cfrac{g_1}{1-\cfrac{g_1t\,g_2t^*}{1-g_2t\,g_3t^*}}.
$$

**Site 2**:

$$
G_{22}=g_2+g_2\,t^*\underbrace{G_{12}}_{g_1tG_{22}}+g_2\,t\underbrace{G_{32}}_{g_3t^*G_{22}} \qquad(\text{{$2\to2$,\ $2\to2$}})
$$

Similar to an infinite sum:

![Figure 12](/posts/greens-function-notes/fig_12.png)

But $G_{12}$ and $G_{32}$ are already GFs, i.e. they already include all the $1\to2$ and $3\to2$ processes. Solving gives

$$
G_{22}=\frac{g_2}{1-g_2t^*g_1t-g_2t\,g_3t^*}.
$$

**That is, classify by where the first hop goes: $2\to2$, $2\to1$, $2\to3$ form a complete set; there is no need to also consider a second hop, otherwise we would double count.**

**Site 3**:

$$
G_{33}=g_3+g_3\,t^*G_{23}.
$$

We can relabel the indices and reuse the site-1 result: $1\to3$, $3\to1$, $t\to t^*$:

$$
G_{33}=\cfrac{g_3}{1-\cfrac{g_3t^*g_2t}{1-g_2t^*g_1t}}
$$

**From this we can see that it resembles an infinite-series summation.**

## 9 Recursive GF

## A. surface GF decimation

![Figure 13](/posts/greens-function-notes/fig_13.png)

$$
\begin{cases}G_{11}=g_1+g_1\,t\,G_{21}\\ G_{21}=g_2\,t\,G_{31}+g_2\,t^*G_{11}\end{cases}
$$

$$
(1-g_1t\,g_2t^*)\,G_{11}=g_1+g_1t\,g_2t\,G_{31}\qquad(\text{eliminated the non-diagonal }G_{21}\text{})
$$

![Figure 14](/posts/greens-function-notes/fig_14.png)

$$
\begin{aligned} G_{21}&=g_2\,t\,G_{31}+g_2\,t^*G_{11},\\ G_{31}&=g_3\,t\,G_{41}+g_3\,t^*G_{21},\\ &\ \,\cdots \end{aligned}
$$

Generally:

$$
\begin{aligned} G_{n-1,1}&=g_{n-1}\,t\,G_{n,1}+g_{n-1}\,t^*G_{n-2,1},\\ G_{n1}&=g_n\,t\,G_{n+1,1}+g_n\,t^*G_{n-1,1},\\ G_{n+1,1}&=g_{n+1}\,t\,G_{n+2,1}+g_{n+1}\,t^*G_{n,1}. \end{aligned}
$$

Recursive expression:

>
> $$G_{n1}=\frac{g_nt\,g_{n+1}t\,G_{n+2,1}+g_nt^*g_{n-1}t^*G_{n-2,1}}{1-g_nt\,g_{n+1}t^*-g_nt^*g_{n-1}t}$$
>

**This gives a recursion for the non-diagonal terms $G_{n1}$**; boundary condition:

$$
G_{11}=\frac{g_1+g_1t\,g_2t\,G_{31}}{1-g_1t\,g_2t^*}.
$$

Rewriting with new variables:

$$
\alpha_1=t\,g\,t,\qquad \beta_1=t^*g\,t^*,\qquad \tilde\varepsilon_1=\varepsilon+t\,g\,t^*,\qquad \varepsilon_1=\tilde\varepsilon_1+t^*g\,t.
$$

Recursion relation:

$$
(\omega-\varepsilon_1+i\eta)\,G_{n1}=\alpha_1G_{n+2,1}+\beta_1G_{n-2,1},\qquad \alpha_1=\beta_1^*.
$$

**Compare with the original relation:**

$$
\begin{aligned} G_{n1}&=g\,t^*G_{n-1,1}+g\,t\,G_{n+1,1}\\ \to\ (\omega-\varepsilon_0+i\eta)\,G_{n1}&=t^*G_{n-1,1}+t\,G_{n+1,1}. \end{aligned}
$$

Let $\alpha_0=\beta_0^*=t$, then

$$
(\omega-\varepsilon_0+i\eta)\,G_{n1}=\beta_0G_{n-1,1}+\alpha_0G_{n+1,1}.
$$

We find that the scale has shrunk by a factor of $\tfrac12$.

Parameters of the relation: $\varepsilon_i$, $\alpha_i$, $\beta_i$, $g_i$ (**undressed**). Iteration relations:

>
> $$\begin{aligned} \alpha_x&=\alpha_{x-1}\,g_{x-1}\,\alpha_{x-1},\\ \beta_x&=\beta_{x-1}\,g_{x-1}\,\beta_{x-1},\\ \varepsilon_x^S&=\varepsilon_{x-1}+\alpha_{x-1}\,g_{x-1}\,\beta_{x-1},\\ \varepsilon_x&=\varepsilon_x^S+\beta_{x-1}\,g_{x-1}\,\alpha_{x-1}. \end{aligned}$$
>

Keep applying this scale transformation $\to$ renormalization.

## References

1. M. M. Odashima, B. G. Prado, E. Vernek. Pedagogical introduction to equilibrium Green's functions: condensed matter examples with numerical implementations. *Rev. Bras. Ensino Fís.* **39**, e1303 (2017).
