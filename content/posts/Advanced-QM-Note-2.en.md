---
title: "😞Advanced Quantum Mechanics Note (2) | Second Quantization"
date: 2021-12-31T10:47:18+08:00
draft: false
math: true
tags: ["Quantum Mechanics", "Advanced Quantum Mechanics", "Handwritten Notes"]
categories: ["Physics Notes"]
---

Back to reviewing (well, previewing) Advanced QM～

<!--more-->

Step two: learn second quantization all over again

This set of notes mainly covers:

+ Representation transformations of creation and annihilation operators

+ Second-quantized forms of one-body and two-body observables, in their own eigenbasis and in an arbitrary representation

+ Creation and annihilation operators for a continuous spectrum and their representation transformations, with the position-momentum transformation as the example

+ Explicit computation of expectation values of second-quantized observables, using the density, the one-body correlation function and the two-body correlation function of the zero-temperature free Fermi gas as examples

+ The Hartree mean-field method for a Fermi gas: how to turn a two-body problem into a one-body problem of quasiparticles

Keep going, and don't fail the course～

Surely nobody is going to crash and burn right at the start of 2022😅

**Handwritten original (PDF):** [aqm_02_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/aqm_02/aqm_02_handwritten.pdf)

**LaTeX typeset version (PDF):** [aqm_02_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/aqm_02/aqm_02_latex.pdf)

> Originally published on Zhihu (in Chinese): <https://zhuanlan.zhihu.com/p/451967907>

---

## 1　Second Quantization

## Fock Space

$\hat A|a_i\rangle=a_i|a_i\rangle$. Describe the state of the system by single-particle states and occupation numbers:

$$
{}|n_1\dots n_i\dots\rangle=|a_1;n_1\rangle\cdots|a_i;n_i\rangle\cdots\qquad\text{$\to$ form the {Fock space}}
$$

## Representation Transformation

$$
\begin{array}{ccc} \hat A|a_i\rangle=a_i|a_i\rangle & \qquad & \hat B|b_i\rangle=b_i|b_i\rangle\\ \downarrow & & \downarrow\\ \text{Fock space }|n_1\dots n_i\dots\rangle & & \text{Fock space }|m_1\dots m_i\dots\rangle\\ \text{creation/annihilation operators } a_i^\dagger,\ a_i & & b_i^\dagger,\ b_i \end{array}
$$

**Representation transformation of single-particle states**:

$$
{}|b_i\rangle=\sum_j|a_j\rangle\langle a_j|b_i\rangle=\sum_j|a_j\rangle(S^\dagger)_{ji},\qquad |a_i\rangle=\sum_j|b_j\rangle(S)_{ji},\qquad \text{}S^\dagger_{ji}=\langle a_j|b_i\rangle,\ \ S_{ji}=\langle b_j|a_i\rangle\text{}
$$

$$
(S^\dagger S)_{ij}=(SS^\dagger)_{ij}=\delta_{ij}.
$$

$$
\begin{aligned} \hat a_i|a_j\rangle&=\delta_{ij}|0\rangle=\sum_kS^\dagger_{ik}S_{kj}|0\rangle=\sum_{kl}S^\dagger_{ik}S_{lj}\,\delta_{kl}|0\rangle =\sum_{kl}(S^\dagger)_{ik}S_{lj}\,b_k|b_l\rangle\\ &=\sum_kS^\dagger_{ik}\hat b_k\Big(\sum_lS_{lj}|b_l\rangle\Big)=\sum_kS^\dagger_{ik}\hat b_k|a_j\rangle. \end{aligned}
$$

Hence

> **[Representation transformation of creation and annihilation operators]**
> 
> $$a_i=\sum_kS^\dagger_{ik}b_k=\sum_k\langle a_i|b_k\rangle\,b_k,\qquad a_i^\dagger=\sum_kb_k^\dagger S_{ki}=\sum_kb_k^\dagger\langle b_k|a_i\rangle .$$
>

**One can regard $a_i$ as a bra and $a_i^\dagger$ as a ket.**

## Commutation Relations

$$
a_i^\dagger a_j^\dagger|\ \rangle=\pm a_j^\dagger a_i^\dagger|\ \rangle\ \ (i\neq j)\ \Rightarrow\ (a_i^\dagger a_j^\dagger\mp a_j^\dagger a_i^\dagger)|\ \rangle=0 \ \Rightarrow\ \begin{cases}a_i^\dagger a_j^\dagger\mp a_j^\dagger a_i^\dagger=0\\ a_ia_j\mp a_ja_i=0\end{cases}
$$

Similarly $a_ia_j^\dagger\mp a_j^\dagger a_i=0$ ($i\neq j$). Representation transformation:

$$
\begin{aligned} a_ia_j^\dagger\mp a_j^\dagger a_i&=\sum_{k,l}\langle a_i|b_k\rangle\langle b_l|a_j\rangle(b_kb_l^\dagger\mp b_l^\dagger b_k) =\sum_k\langle a_i|b_k\rangle\langle b_k|a_j\rangle(b_kb_k^\dagger\mp b_k^\dagger b_k). \end{aligned}
$$

Only if $b_kb_k^\dagger\mp b_k^\dagger b_k=\hat A$ (independent of $k$) do we have $a_ia_j^\dagger\mp a_j^\dagger a_i=0$ ($i\neq j$), hence $a_ia_j^\dagger\mp a_j^\dagger a_i=\hat A\delta_{ij}$. Moreover $(a_ia_i^\dagger\mp a_i^\dagger a_i)|0\rangle=\hat A|0\rangle=|0\rangle$, so $\hat A=1$, and therefore

> **[(Anti)commutation relations]**
> 
> $$a_ia_j^\dagger\mp a_j^\dagger a_i=\delta_{ij},\qquad a_ia_j\mp a_ja_i=0,\qquad a_i^\dagger a_j^\dagger\mp a_j^\dagger a_i^\dagger=0 .$$
>

## Occupation-Number States

$$
\begin{aligned} |n_1,\dots,n_i,\dots\rangle&=|a_1;n_1\rangle\cdots|a_i;n_i\rangle =\frac1{\sqrt{n_1!}}(a_1^\dagger)^{n_1}|a_1;0\rangle\cdots|a_i;n_i\rangle\\ &=\frac1{\sqrt{n_1!\cdots n_i!\cdots}}(a_1^\dagger)^{n_1}\cdots(a_i^\dagger)^{n_i}\cdots|0\rangle . \end{aligned}
$$

$$
\begin{aligned} a_i|n_1,\dots,n_i,\dots\rangle&=a_i\frac1{\sqrt{n_1!\cdots n_i!\cdots}}(a_1^\dagger)^{n_1}\cdots(a_i^\dagger)^{n_i}\cdots|0\rangle\\ &=\frac1{\sqrt{n_1!\cdots n_i!\cdots}}(a_1^\dagger)^{n_1}\cdots\big[a_i,(a_i^\dagger)^{n_i}\big]\cdots|0\rangle,\\ \big[a_i,(a_i^\dagger)^{n_i}\big]&=[a_i,a_i^\dagger](a_i^\dagger)^{n_i-1}+a_i^\dagger[a_i,a_i^\dagger](a_i^\dagger)^{n_i-2}+\cdots=n_i(a_i^\dagger)^{n_i-1}. \end{aligned}
$$

> **[Boson]**
> 
> $$a_i|n_1,\dots,n_i,\dots\rangle=\sqrt{n_i}\,|n_1,\dots,n_i-1,\dots\rangle,$$
> 
> $$a_i^\dagger|n_1,\dots,n_i,\dots\rangle=\sqrt{n_i+1}\,|n_1,\dots,n_i+1,\dots\rangle$$
>

$$
a_i|n_1,\dots,n_i,\dots\rangle=(-1)^{\sum_{j=1}^{i-1}n_j}\sqrt{n_i}\,|n_1,\dots,n_i-1,\dots\rangle,
$$

$$
a_i^\dagger|n_1,\dots,n_i,\dots\rangle=(-1)^{\sum_{j=1}^{i-1}n_j}\sqrt{n_i+1}\,|n_1,\dots,n_i+1,\dots\rangle
$$

**Number operator**: $\hat n_i=a_i^\dagger a_i$.

The total number operator is independent of the representation:

$$
\hat N=\sum_i\hat n_i=\sum_ia_i^\dagger a_i=\sum_i\sum_{kl}\langle b_k|a_i\rangle b_k^\dagger b_l\langle a_i|b_l\rangle =\sum_{kl}\langle b_k|b_l\rangle b_k^\dagger b_l=\sum_kb_k^\dagger b_k=\sum_k\hat m_k=\hat M .
$$

## 2　Observables in Second Quantization

$$
\text{Interactions}\ \begin{cases}\text{① mean-field approximation} & \text{{(approximately one-body)}}\\ \text{② 2-body correlations}\\ \text{③ three-body interactions}\end{cases}
$$

## Additive One-Body Observables

$\hat A=\sum_ia_i\hat n_i$. Representation transformation:

$$
\hat A=\sum_ia_i\,a_i^\dagger a_i=\sum_{kl}\sum_ia_i\langle b_k|a_i\rangle b_k^\dagger b_l\langle a_i|b_l\rangle=\sum_{kl}\langle b_k|\hat A|b_l\rangle\,b_k^\dagger b_l .
$$

## Additive Two-Body Observables

Two-particle correlation operator $\hat V|a_i\rangle|a_j\rangle=V_{ij}|a_i\rangle|a_j\rangle$, **which gives the interaction between 2 states**. E.g. in the position representation: $\hat V|\vec{x}\rangle|\vec{x}'\rangle=V(|\vec{x}-\vec{x}'|)|\vec{x}\rangle|\vec{x}'\rangle$.

$\hat V$ amounts to taking into account all the interactions in a Fock state:

$$
\hat V=\frac12\sum_{i\neq j}V_{ij}\hat n_i\hat n_j+\frac12\sum_iV_{ii}\hat n_i(\hat n_i-1)=\frac12\sum_{ij}V_{ij}(\hat n_i\hat n_j-\hat n_i\delta_{ij})
$$

**(Count how many interacting pairs there are, expressed in terms of number operators.)**

For $i\neq j$: $\hat n_i\hat n_j-\hat n_i\delta_{ij}=\hat n_i\hat n_j=a_i^\dagger a_j^\dagger a_ja_i$.

For $i=j$:

$$
\hat n_i(\hat n_i-1)=a_i^\dagger a_i(a_i^\dagger a_i-1)=a_i^\dagger[a_i,a_i^\dagger]a_i+a_i^\dagger a_i^\dagger a_ia_i-a_i^\dagger a_i=a_i^\dagger a_i^\dagger a_ia_i .
$$

Therefore

$$
\hat V=\frac12\sum_{ij}V_{ij}\,a_i^\dagger a_j^\dagger a_ja_i .
$$

Representation transformation:

> **[Two-body operator (arbitrary representation)]**
> 
> $$\hat V=\frac12\sum_{ij}V_{ij}\,a_i^\dagger a_j^\dagger a_ja_i =\frac12\sum_{klmn}\langle b_k|\langle b_l|\hat V|b_m\rangle|b_n\rangle\,b_k^\dagger b_l^\dagger b_mb_n$$
>

This is the general expression in an arbitrary representation.

## 3　Single-Particle Continuous Spectrum

E.g. using position & spin $\sigma$ as the index:

$$
\hat A=\sum_{jk}\langle b_j|\hat A|b_k\rangle\hat b_j^\dagger\hat b_k=\int d^3\vec{r}'\!\int d^3\vec{r}''\sum_{\sigma'\sigma''}\langle\vec{r}',\sigma'|\hat A|\vec{r}'',\sigma''\rangle\,\hat\psi^\dagger_{\sigma'}(\vec{r}')\hat\psi_{\sigma''}(\vec{r}''),
$$

$$
\hat V=\frac12\int d^3\vec{r}_1\,d^3\vec{r}_2\,d^3\vec{r}_3\,d^3\vec{r}_4\sum_{\sigma_1\sigma_2\sigma_3\sigma_4} \langle\vec{r}_1,\sigma_1|\langle\vec{r}_2,\sigma_2|\hat V|\vec{r}_3,\sigma_3\rangle|\vec{r}_4,\sigma_4\rangle\, \hat\psi^\dagger_{\sigma_1}(\vec{r}_1)\hat\psi^\dagger_{\sigma_2}(\vec{r}_2)\hat\psi_{\sigma_3}(\vec{r}_3)\hat\psi_{\sigma_4}(\vec{r}_4).
$$

## 4　Quantum Dynamics in Second Quantization

Heisenberg Picture: $\langle\hat A\rangle(t)=\langle\psi(0)|U^\dagger\hat AU|\psi(0)\rangle$,

$$
\begin{cases} i\hbar\dfrac{dU}{dt}=HU\\[4pt] i\hbar\dfrac{dU^\dagger}{dt}=-U^\dagger H\end{cases} \qquad i\hbar\frac{d\hat A}{dt}=i\hbar\frac{dU^\dagger}{dt}\hat A_SU+i\hbar U^\dagger\hat A_S\frac{dU}{dt}=-U^\dagger H\hat A_SU+U^\dagger\hat A_SHU=[A,H].
$$

> **[Heisenberg Eqn.]**
> 
> $$i\hbar\frac{d\hat a_i}{dt}=[\hat a_i,\hat{\mathcal H}]$$
>

Suppose $a_i$ is an arbitrary representation:

$$
\hat{\mathcal H}=\hat{\mathcal H}_0+\hat V=\sum_{kl}\langle a_k|H_0|a_l\rangle a_k^\dagger a_l+\frac12\sum_{klmn}\langle a_k|\langle a_l|\hat V|a_m\rangle|a_n\rangle\,a_k^\dagger a_l^\dagger a_ma_n .
$$

Compute $[\hat a_i,\hat{\mathcal H}]$: **$[\hat a_i,\hat a_k^\dagger a_l]=\delta_{ik}a_l$, $[a_i,a_k^\dagger a_l^\dagger a_ma_n]=\delta_{ik}a_l^\dagger a_ma_n+a_k^\dagger\delta_{il}a_ma_n$**. Hence

$$
\begin{aligned} i\hbar\frac{d\hat a_i}{dt}=[a_i,\hat H] &=\sum_{kl}\delta_{ik}\langle a_k|H_0|a_l\rangle a_l+\frac12\sum_{klmn}\langle a_k|\langle a_l|\hat V|a_m\rangle|a_n\rangle\big(\delta_{ik}a_l^\dagger a_ma_n+a_k^\dagger\delta_{il}a_ma_n\big)\\ &=\sum_l\langle a_i|H_0|a_l\rangle\hat a_l+\sum_{lmn}\langle a_i|\langle a_l|\hat V|a_m\rangle|a_n\rangle\,a_l^\dagger a_ma_n . \end{aligned}
$$

Choose a suitable representation s.t. $V|a_m\rangle|a_n\rangle=V_{mn}|a_m\rangle|a_n\rangle$:

$$
i\hbar\frac{d\hat a_i}{dt}=\sum_l\langle a_i|H_0|a_l\rangle\hat a_l+\sum_lV_{il}\,a_l^\dagger a_la_i\qquad\text{(as if }\partial/\partial a_i^\dagger\text{)}
$$

Switch to the continuous spectrum and let $\hat V|\vec{r},\sigma\rangle|\vec{r}',\sigma'\rangle=V(\vec{r},\vec{r}')\delta_{\sigma\sigma'}|\vec{r},\sigma\rangle|\vec{r}',\sigma'\rangle$:

> **[Equation of motion of the field operator]**
> 
> $$i\hbar\frac{\partial}{\partial t}\hat\psi_\sigma(\vec{r},t)=\hat H_0(\vec{r},-i\hbar\nabla)\hat\psi_\sigma(\vec{r},t) +\int d^3\vec{r}'\sum_{\sigma'}V(\vec{r},\vec{r}')\,\hat\psi^\dagger_{\sigma'}(\vec{r}',t)\hat\psi_{\sigma'}(\vec{r}',t)\hat\psi_\sigma(\vec{r},t)$$
>

**Similar to the Schrödinger Eqn., but the field has been promoted to an operator.** Here $\langle\vec{r},\sigma|\hat H_0|\vec{r}',\sigma'\rangle=H_0(\vec{r},-i\hbar\nabla)\delta(\vec{r}-\vec{r}')\delta_{\sigma\sigma'}$.

## 5　Expectation Values of Observables

## Kinetic Energy

$$
\begin{aligned} \hat T&=\sum_{\sigma\sigma'}\int d^3\vec{r}\,d^3\vec{r}'\,\underbrace{\langle\vec{r},\sigma|\frac{\vec{p}^{\,2}}{2m}|\vec{r}',\sigma'\rangle}_{=-\frac{\hbar^2\nabla_r^2}{2m}\delta(\vec{r}-\vec{r}')\delta_{\sigma\sigma'}}\hat\psi^\dagger_\sigma(\vec{r})\hat\psi_{\sigma'}(\vec{r}')\\ &=-\frac{\hbar^2}{2m}\sum_\sigma\int d^3\vec{r}\,\big(\nabla_r^2\hat\psi^\dagger_\sigma(\vec{r})\big)\hat\psi_\sigma(\vec{r}) =\frac{\hbar^2}{2m}\sum_\sigma\int d^3\vec{r}\,\big(\nabla\hat\psi^\dagger_\sigma(\vec{r})\big)\cdot\big(\nabla\hat\psi_\sigma(\vec{r})\big)\quad\text{(by parts)} \end{aligned}
$$

## Particle-Number Density

$$
\hat\rho(\vec{r})=\sum_\sigma\hat\psi^\dagger_\sigma(\vec{r})\hat\psi_\sigma(\vec{r})
$$

Representation transformation for a continuous spectrum: from the $\vec{r}$ representation to the $\vec{p}$ representation. **The Fermi Sea is described in the momentum representation.**

$$
\hat a_i=\sum_k\langle a_i|b_k\rangle\hat b_k\ \Downarrow\quad \hat\psi_\sigma(\vec{r})=\int d^3\vec{p}\,\langle\vec{r}|\vec{p}\rangle\hat\psi_\sigma(\vec{p})=\int\frac{d^3\vec{p}}{(2\pi\hbar)^{3/2}}e^{\frac i\hbar\vec{p}\cdot\vec{r}}\hat\psi_\sigma(\vec{p}),
$$

$$
\text{}\langle\vec{r}|\vec{p}\rangle=\dfrac{e^{i\vec{p}\cdot\vec{r}/\hbar}}{(2\pi\hbar)^{3/2}}\text{ (plane wave)}
$$

Similarly $\hat\psi^\dagger_\sigma(\vec{r})=\displaystyle\int\frac{d^3\vec{p}}{(2\pi\hbar)^{3/2}}e^{-\frac i\hbar\vec{p}\cdot\vec{r}}\hat\psi^\dagger_\sigma(\vec{p})$. Hence

$$
\hat\rho(\vec{r})=\sum_\sigma\hat\psi^\dagger_\sigma(\vec{r})\hat\psi_\sigma(\vec{r})=\sum_\sigma\int\frac{d^3\vec{p}'\,d^3\vec{p}''}{(2\pi\hbar)^3}e^{-\frac i\hbar(\vec{p}'-\vec{p}'')\cdot\vec{r}}\,\hat\psi^\dagger_\sigma(\vec{p}')\hat\psi_\sigma(\vec{p}''),
$$

$$
\langle FS|\hat\psi^\dagger_\sigma(\vec{p}')\hat\psi_\sigma(\vec{p}'')|FS\rangle=n_\sigma(\vec{p}')\delta(\vec{p}'-\vec{p}'')=\Theta(p_f-p')\delta(\vec{p}'-\vec{p}'').
$$

Hence

$$
\langle\hat\rho(\vec{r})\rangle=\sum_\sigma\int\frac{d^3\vec{p}'\,d^3\vec{p}''}{(2\pi\hbar)^3}e^{-\frac i\hbar(\vec{p}'-\vec{p}'')\cdot\vec{r}}\Theta(p_f-p')\delta(\vec{p}'-\vec{p}'') =\sum_\sigma\int_0^{p_f}\frac{4\pi p^2dp}{(2\pi\hbar)^3}=\frac{p_f^3}{3\pi^2\hbar^3}=\frac{k_F^3}{3\pi^2}=n(\vec{r}).
$$

Then $\langle\hat\rho(\vec{r})\rangle$ in position space

## One-Particle Correlation Function

**$\rho_{mn}=\langle a_m^\dagger a_n\rangle$**, $\hat\rho(\vec{r},\vec{r}')=\sum_\sigma\hat\psi^\dagger_\sigma(\vec{r})\hat\psi_\sigma(\vec{r}')$, so the density is the diagonal element of $\rho(\vec{r},\vec{r}')$.

$$
\begin{aligned} \langle\hat\rho(\vec{r},\vec{r}')\rangle&=\langle FS|\sum_\sigma\hat\psi^\dagger_\sigma(\vec{r})\hat\psi_\sigma(\vec{r}')|FS\rangle =\sum_\sigma\int\frac{d^3\vec{p}\,d^3\vec{p}'}{(2\pi\hbar)^3}e^{-\frac i\hbar(\vec{p}\cdot\vec{r}-\vec{p}'\cdot\vec{r}')} \underbrace{\langle FS|\hat\psi^\dagger_\sigma(\vec{p})\hat\psi_\sigma(\vec{p}')|FS\rangle}_{=\langle n_\sigma(\vec{p})\rangle\delta(\vec{p}-\vec{p}')}\\ &=\sum_\sigma\int_{p< p_f}\frac{d^3\vec{p}}{(2\pi\hbar)^3}e^{-\frac i\hbar\vec{p}\cdot(\vec{r}-\vec{r}')} =\frac1{2\pi^2\hbar^3}\int_0^\pi\sin\theta\,d\theta\int_0^{p_f}p^2dp\,e^{-\frac i\hbar p|\vec{r}-\vec{r}'|\cos\theta}\\ &=\frac1{2\pi^2\hbar^3}\int_0^{p_f}\frac{\hbar}{ip|\vec{r}-\vec{r}'|}\big(e^{\frac i\hbar p|\vec{r}-\vec{r}'|}-\text{h.c.}\big)\,p^2dp =\frac1{\pi^2\hbar^2}\int_0^{p_f}\frac1{|\vec{r}-\vec{r}'|}\sin\Big(\frac{p|\vec{r}-\vec{r}'|}{\hbar}\Big)\,p\,dp\\ &=\frac1{\pi^2|\vec{r}-\vec{r}'|^3}\int_0^{k_F|\vec{r}-\vec{r}'|}x\sin x\,dx . \end{aligned}
$$

$$
\int x\sin x\,dx=\mathrm{Im}\!\int xe^{ix}dx=\mathrm{Im}\Big(\frac1ixe^{ix}-\int\frac1ie^{ix}dx\Big)=\mathrm{Im}(-ixe^{ix}+e^{ix})=\sin x-x\cos x .
$$

Hence

$$
\langle\hat\rho(\vec{r},\vec{r}')\rangle=\frac1{\pi^2|\vec{r}-\vec{r}'|^3}\int_0^{k_F|\vec{r}-\vec{r}'|}x\sin x\,dx =\frac1{\pi^2|\vec{r}-\vec{r}'|^3}\Big[\sin(k_F|\vec{r}-\vec{r}'|)-k_F|\vec{r}-\vec{r}'|\cos(k_F|\vec{r}-\vec{r}'|)\Big].
$$

Using $\bar\rho(\vec{r})=\dfrac{k_F^3}{3\pi^2}$,

> **[One-particle correlation function of the free electron gas (3D)]**
> 
> $$\bar\rho(\vec{r},\vec{r}')=3\bar\rho(\vec{r})\,\frac{\sin(k_F|\vec{r}-\vec{r}'|)-k_F|\vec{r}-\vec{r}'|\cos(k_F|\vec{r}-\vec{r}'|)}{(k_F|\vec{r}-\vec{r}'|)^3}$$
>

when $|\vec{r}-\vec{r}'|\to0$:

$$
\bar\rho(\vec{r},\vec{r}'\to\vec{r})=3\bar\rho(\vec{r})\lim_{x\to0}\frac{\sin x-x\cos x}{x^3}=\bar\rho(\vec{r}) \qquad\text{(numerator }\approx x-\frac16x^3-x(1-\frac12x^2)\text{)}
$$

## Two-Particle Correlation Function

$\langle\psi^\dagger_\sigma(\vec{r})\psi^\dagger_{\sigma'}(\vec{r}')\psi_{\sigma'}(\vec{r}')\psi_\sigma(\vec{r})\rangle$. In the ground state:

$$
\begin{aligned} &\langle FS|\psi^\dagger_\sigma(\vec{r})\psi^\dagger_{\sigma'}(\vec{r}')\psi_{\sigma'}(\vec{r}')\psi_\sigma(\vec{r})|FS\rangle\\ &=\int\frac{d^3\vec{p}\,d^3\vec{p}'\,d^3\vec{q}\,d^3\vec{q}'}{(2\pi\hbar)^6}e^{-\frac i\hbar(\vec{p}-\vec{p}')\cdot\vec{r}}e^{-\frac i\hbar(\vec{q}-\vec{q}')\cdot\vec{r}'} \times\langle FS|\psi^\dagger_\sigma(\vec{p})\psi^\dagger_{\sigma'}(\vec{q})\psi_{\sigma'}(\vec{q}')\psi_\sigma(\vec{p}')|FS\rangle . \end{aligned}
$$

Consider the cases separately:

① $\sigma\neq\sigma'$: $\vec{p}'=\vec{p}$, $\vec{q}'=\vec{q}$. Hence $\langle\dots\rangle=\langle FS|\psi^\dagger_\sigma(\vec{p})\psi^\dagger_{\sigma'}(\vec{q})\psi_{\sigma'}(\vec{q})\psi_\sigma(\vec{p})|FS\rangle\,\delta(\vec{p}-\vec{p}')\delta(\vec{q}-\vec{q}')$,

$$
\begin{aligned} \overline{\rho^{(2)}_{\sigma\sigma'}}(\vec{r},\vec{r}')&=\int\frac{d^3\vec{p}\,d^3\vec{q}}{(2\pi\hbar)^6}\langle FS|\psi^\dagger_\sigma(\vec{p})\psi^\dagger_{\sigma'}(\vec{q})\psi_{\sigma'}(\vec{q})\psi_\sigma(\vec{p})|FS\rangle\\ &=\int\frac{d^3\vec{p}\,d^3\vec{q}}{(2\pi\hbar)^6}\langle FS|\psi^\dagger_\sigma(\vec{p})\psi_\sigma(\vec{p})\underbrace{\psi^\dagger_{\sigma'}(\vec{q})\psi_{\sigma'}(\vec{q})}_{{n_\sigma(\vec{p})\,n_{\sigma'}(\vec{q})}}|FS\rangle =\Big(\frac{\bar\rho(\vec{r})}2\Big)^2\quad\text{(constant)}. \end{aligned}
$$

② $\sigma=\sigma'$: we can have $\vec{p}'=\vec{p},\ \vec{q}'=\vec{q}$ or $\vec{p}'=\vec{q},\ \vec{q}'=\vec{p}$, but not $\vec{p}'=\vec{p}=\vec{q}'=\vec{q}$ (2 annihilation operators $\to0$). Hence

$$
\begin{aligned} \overline{\rho^{(2)}_{\sigma\sigma}}(\vec{r},\vec{r}')&=\int\frac{d^3\vec{p}\,d^3\vec{q}}{(2\pi\hbar)^6}\langle FS|\psi^\dagger_\sigma(\vec{p})\psi^\dagger_\sigma(\vec{q})\psi_\sigma(\vec{q})\psi_\sigma(\vec{p})|FS\rangle \qquad\text{(}\vec{p}=\vec{p}',\ \vec{q}=\vec{q}'\text{)}\\ &\quad+\int\frac{d^3\vec{p}\,d^3\vec{q}}{(2\pi\hbar)^6}\langle FS|\psi^\dagger_\sigma(\vec{p})\psi^\dagger_\sigma(\vec{q})\psi_\sigma(\vec{p})\psi_\sigma(\vec{q})|FS\rangle\,e^{-\frac i\hbar(\vec{p}-\vec{q})\cdot(\vec{r}-\vec{r}')} \qquad\text{(}\vec{p}=\vec{q}',\ \vec{q}=\vec{p}'\text{)}\\ &=\int\frac{d^3\vec{p}\,d^3\vec{q}}{(2\pi\hbar)^6}\langle FS|\psi^\dagger_\sigma(\vec{p})\psi^\dagger_\sigma(\vec{q})\psi_\sigma(\vec{q})\psi_\sigma(\vec{p})|FS\rangle\times\big(1-e^{-\frac i\hbar(\vec{p}-\vec{q})\cdot(\vec{r}-\vec{r}')}\big)\\ &=\Big(\frac{\bar\rho(\vec{r})}2\Big)^2-\Big(\int\frac{d^3\vec{p}}{(2\pi\hbar)^3}e^{-\frac i\hbar\vec{p}\cdot(\vec{r}-\vec{r}')}n_\sigma(\vec{p})\Big)\Big(\int\frac{d^3\vec{p}}{(2\pi\hbar)^3}e^{\frac i\hbar\vec{p}\cdot(\vec{r}-\vec{r}')}n_\sigma(\vec{p})\Big)\\ &=\Big(\frac{\bar\rho(\vec{r})}2\Big)^2-\Big(\frac{\rho(\vec{r},\vec{r}')}2\Big)^2 . \end{aligned}
$$

Bosons are different again: there is no Pauli exclusion.

## 6　Hartree Mean-Field Method for Fermi Systems

A system of identical fermions:

$$
\hat{\mathcal H}=\sum_{ij}T_{ij}\hat a_i^\dagger\hat a_j+\frac12\sum_{ijmn}V_{ijmn}\,a_i^\dagger a_j^\dagger a_ma_n,\qquad T_{ij}=\langle a_i|\hat T|a_j\rangle,\quad V_{ijmn}=\langle a_i|\langle a_j|\hat V|a_m\rangle|a_n\rangle.
$$

Mean field:

$$
\begin{aligned} a_i^\dagger a_j^\dagger a_ma_n&=a_i^\dagger\big({\{a_j^\dagger,a_m\}-a_ma_j^\dagger}\big)a_n=\delta_{jm}a_i^\dagger a_n-a_i^\dagger a_ma_j^\dagger a_n =-a_i^\dagger\big(\{a_j^\dagger,a_n\}-a_na_j^\dagger\big)a_m\\ &=\frac12\Big[(a_i^\dagger a_n)(a_j^\dagger a_m)-(a_i^\dagger a_m)(a_j^\dagger a_n)+\underbrace{\delta_{mj}(a_i^\dagger a_n)-\delta_{nj}(a_i^\dagger a_m)}_{\text{one-body part}}\Big] \end{aligned}
$$

**(Is it more symmetric written this way?)** Decompose into products of the possible one-particle correlations:

$$
\hat a_i^\dagger\hat a_j=\underbrace{\langle\hat a_i^\dagger\hat a_j\rangle}_{\text{average}}+\underbrace{\delta(a_i^\dagger a_j)}_{\text{fluctuation}}.
$$

Hence

$$
\begin{aligned} a_i^\dagger a_j^\dagger a_ma_n=\frac12\Big\{&\langle a_i^\dagger a_n\rangle\langle a_j^\dagger a_m\rangle-\langle a_i^\dagger a_m\rangle\langle a_j^\dagger a_n\rangle +\langle a_i^\dagger a_n\rangle\delta(a_j^\dagger a_m)+\delta(a_i^\dagger a_n)\langle a_j^\dagger a_m\rangle\\ &-\langle a_i^\dagger a_m\rangle\delta(a_j^\dagger a_n)-\delta(a_i^\dagger a_m)\langle a_j^\dagger a_n\rangle\Big\} \end{aligned}
$$

(dropping the pure-fluctuation part **and the one-body part split off above)**. Substituting back $\delta(a_i^\dagger a_j)=a_i^\dagger a_j-\langle a_i^\dagger a_j\rangle$, we get

$$
\begin{aligned} a_i^\dagger a_j^\dagger a_ma_n\ \to\ \frac12\Big\{&-\langle a_i^\dagger a_n\rangle\langle a_j^\dagger a_m\rangle+\langle a_i^\dagger a_m\rangle\langle a_j^\dagger a_n\rangle +\langle a_i^\dagger a_n\rangle a_j^\dagger a_m+a_i^\dagger a_n\langle a_j^\dagger a_m\rangle\\ &-\langle a_i^\dagger a_m\rangle a_j^\dagger a_n-a_i^\dagger a_m\langle a_j^\dagger a_n\rangle\Big\}. \end{aligned}
$$

This approximates the two-body correlation problem by a one-body correlation problem. The mean-field Hamiltonian can be written as

$$
\begin{aligned} \hat{\mathcal H}_{\rm MF}=\sum_{ij}T_{ij}a_i^\dagger a_j+\frac12\sum_{ijmn}V_{ijmn}\Big\{&-\langle a_i^\dagger a_n\rangle\langle a_j^\dagger a_m\rangle+\langle a_i^\dagger a_m\rangle\langle a_j^\dagger a_n\rangle\\ &+\langle a_i^\dagger a_n\rangle a_j^\dagger a_m+a_i^\dagger a_n\langle a_j^\dagger a_m\rangle-\langle a_i^\dagger a_m\rangle a_j^\dagger a_n-a_i^\dagger a_m\langle a_j^\dagger a_n\rangle\Big\}. \end{aligned}
$$

For the classical-quantum mixed part (the last four terms), relabel the summation indices:

$$
\begin{aligned} &\sum_{ijmn}V_{ijmn}\Big\{\langle a_i^\dagger a_n\rangle a_j^\dagger a_m+a_i^\dagger a_n\langle a_j^\dagger a_m\rangle-\langle a_i^\dagger a_m\rangle a_j^\dagger a_n-a_i^\dagger a_m\langle a_j^\dagger a_n\rangle\Big\}\\ &=\sum_{ijmn}\langle a_m^\dagger a_n\rangle a_i^\dagger a_j\,(V_{mijn}+V_{imnj}-V_{minj}-V_{imjn}). \end{aligned}
$$

$$
V_{ijmn}=\langle a_i|\langle a_j|V|a_m\rangle|a_n\rangle=\langle0|a_ia_j\hat Va_m^\dagger a_n^\dagger|0\rangle,
$$

$$
V_{mijn}=\langle0|a_ma_i\hat Va_j^\dagger a_n^\dagger|0\rangle=-V_{minj}=V_{imnj}=-V_{imjn}\quad\text{(exchanging }a_j^\dagger a_n^\dagger\text{ flips the sign)}.
$$

So the mixed part $=4\sum_{ijmn}a_i^\dagger\langle a_m^\dagger a_n\rangle a_jV_{imnj}$,

> **[Mean-field Hamiltonian]**
> 
> $$\hat{\mathcal H}_{\rm MF}=\underbrace{\sum_{ijmn}V_{ijmn}\langle a_i^\dagger a_m\rangle\langle a_j^\dagger a_n\rangle}_{\text{purely classical part (indices relabeled): just a global energy shift}} +\underbrace{\sum_{ij}\Big(T_{ij}+2\sum_{mn}V_{mijn}\langle a_m^\dagger a_n\rangle\Big)a_i^\dagger a_j}_{\text{diagonalized into }\sum_i\varepsilon_i\hat b_i^\dagger\hat b_i}$$
>

**In the new representation** $\hat{\mathcal H}=\sum_i\varepsilon_i\hat b_i^\dagger\hat b_i$, which is achieved by diagonalizing $\big(T_{ij}+2\sum_{mn}V_{mijn}\langle a_m^\dagger a_n\rangle\big)$.

The ground state should be the FS in this quasiparticle representation: $|\underbrace{1,\dots,1}_{b_1\cdots b_i},0,\dots\rangle$,

$$
\langle FS|b_m^\dagger b_n|FS\rangle=\langle FS|\hat n_m|FS\rangle\delta_{mn}=\Theta(p_f-p)\delta_{mn},
$$

$$
\hat{\mathcal H}=\sum_{ij}V_{ijij}+\sum_i\varepsilon_ib_i^\dagger b_i .
$$

$|FS\rangle$ is the ground state, so $\hat{\mathcal H}|FS\rangle=E_0|FS\rangle$,

$$
E_0=\sum_{ij}V_{ijij}+\sum_{i\,(p< p_f)}\varepsilon_i .
$$

## 7　Extension: Low-Dimensional Electron Gases

## 2D Electron Gas

$\hat\rho(\vec{r})=\sum_\sigma\hat\psi^\dagger_\sigma(\vec{r})\hat\psi_\sigma(\vec{r})$. Representation transformation:

$$
\psi_\sigma(\vec{r})=\int\frac{d^2\vec{p}}{(2\pi\hbar)}e^{\frac i\hbar\vec{p}\cdot\vec{r}}\psi_\sigma(\vec{p}),\qquad \psi^\dagger_\sigma(\vec{r})=\int\frac{d^2\vec{p}}{(2\pi\hbar)}e^{-\frac i\hbar\vec{p}\cdot\vec{r}}\psi^\dagger_\sigma(\vec{p}).
$$

$$
\begin{aligned} \bar\rho(\vec{r})=\Big\langle\sum_\sigma\hat\psi^\dagger_\sigma(\vec{r})\hat\psi_\sigma(\vec{r})\Big\rangle &=\sum_\sigma\int\frac{d^2\vec{p}\,d^2\vec{q}}{(2\pi\hbar)^2}e^{-\frac i\hbar(\vec{p}-\vec{q})\cdot\vec{r}}\underbrace{\langle FS|\psi^\dagger_\sigma(\vec{p})\psi_\sigma(\vec{q})|FS\rangle}_{=n_\sigma(\vec{p})\delta(\vec{p}-\vec{q})}\\ &=\sum_\sigma\int\frac{d^2\vec{p}}{(2\pi\hbar)^2}\Theta(p_f-p)\\ &=2\times\frac1{(2\pi\hbar)^2}\int_0^{p_f}2\pi p\,dp=\frac{2\pi p_f^2}{(2\pi\hbar)^2}=\frac{k_F^2}{2\pi}. \end{aligned}
$$

One-body correlation function $\hat\rho(\vec{r},\vec{r}')=\sum_\sigma\hat\psi^\dagger_\sigma(\vec{r})\hat\psi_\sigma(\vec{r}')$:

$$
\begin{aligned} \bar\rho(\vec{r},\vec{r}')&=\Big\langle\sum_\sigma\hat\psi^\dagger_\sigma(\vec{r})\hat\psi_\sigma(\vec{r}')\Big\rangle =\sum_\sigma\int\frac{d^2\vec{p}\,d^2\vec{q}}{(2\pi\hbar)^2}e^{-\frac i\hbar\vec{p}\cdot\vec{r}}e^{\frac i\hbar\vec{q}\cdot\vec{r}'}\underbrace{\langle FS|\psi^\dagger_\sigma(\vec{p})\psi_\sigma(\vec{q})|FS\rangle}_{=n_\sigma(\vec{p})\delta(\vec{p}-\vec{q})}\\ &=\sum_\sigma\int\frac{d^2\vec{p}}{(2\pi\hbar)^2}\Theta(p_f-p)e^{-\frac i\hbar\vec{p}\cdot(\vec{r}-\vec{r}')} =2\times\frac1{(2\pi\hbar)^2}\int_0^{2\pi}d\theta\int_0^{p_f}p\,dp\,e^{-\frac i\hbar p|\vec{r}-\vec{r}'|\cos\theta}\\ &=2\times\frac1{(2\pi\hbar)^2}\times2\pi\int_0^{p_f}J_0\Big(\frac{p|\vec{r}-\vec{r}'|}{\hbar}\Big)p\,dp =\frac1\pi\frac1{|\vec{r}-\vec{r}'|^2}\int_0^{k_F|\vec{r}-\vec{r}'|}J_0(x)\,x\,dx\\ &=\frac1\pi\frac1{|\vec{r}-\vec{r}'|^2}k_F|\vec{r}-\vec{r}'|\,J_1(k_F|\vec{r}-\vec{r}'|) =2\bar\rho(\vec{r})\,\frac{k_F|\vec{r}-\vec{r}'|\,J_1(k_F|\vec{r}-\vec{r}'|)}{(k_F|\vec{r}-\vec{r}'|)^2}. \end{aligned}
$$

As $|\vec{r}-\vec{r}'|\to0$ the last fraction $\to\frac12$, hence $\rho(\vec{r},\vec{r}'\to\vec{r})=\bar\rho(\vec{r})$.

## 1D Electron Gas

$$
\bar\rho(r)=\sum_\sigma\int\frac{dp}{2\pi\hbar}\Theta(p_f-p)=\frac{2p_f}{\pi\hbar}=\frac{2k_F}{\pi},
$$

$$
\begin{aligned} \bar\rho(r,r')&=\sum_\sigma\int\frac{dp}{2\pi\hbar}\Theta(p_f-p)e^{-\frac i\hbar p\cdot(r-r')} =\frac1{\pi\hbar}\int_{-p_f}^{p_f}e^{-\frac i\hbar p(x-x')}dp\\ &=-\frac1{\pi i(x-x')}\big(e^{-ik_F(x-x')}-e^{ik_F(x-x')}\big)\\ &=\frac2{\pi(x-x')}\sin k_F(x-x'), \end{aligned}
$$

i.e. $\bar\rho(r,r')=\bar\rho(x)\dfrac{\sin k_F|x-x'|}{k_F|x-x'|}$, and as $|x-x'|\to0$ it $\to\rho(x)$.

## 8　Some Exercises on Bose Commutation Relations

①

$$
[\hat n_i,a_j^\dagger]=[a_i^\dagger a_i,a_j^\dagger]=a_i^\dagger[a_i,a_j^\dagger]=\delta_{ij}a_i^\dagger,\qquad [\hat n_i,a_j]=-\delta_{ij}a_i,
$$

$$
[\hat n_i,(a_j^\dagger)^k]=a_i^\dagger[a_i,(a_j^\dagger)^k]=a_i^\dagger\cdot k(a_j^\dagger)^{k-1}\delta_{ij}=k(a_j^\dagger)^k\delta_{ij},\qquad [\hat n_i,(a_j)^k]=-\big([\hat n_i,(a_j^\dagger)^k]\big)^\dagger=-k\,a_j^k\delta_{ij}.
$$

② **Schwinger representation of angular momentum** (Schwinger scheme of A.M.): 2 Boson modes

$$
a=\begin{pmatrix}a_1\\a_2\end{pmatrix},\qquad a^\dagger=(a_1^\dagger\ \ a_2^\dagger),\qquad \vec{J}=\frac12a^\dagger\vec{\sigma }a\ \ \text{forms an angular momentum}.
$$

$$
\begin{aligned} J_x&=\frac12(a_1^\dagger\ a_2^\dagger)\begin{pmatrix}&1\\1&\end{pmatrix}\begin{pmatrix}a_1\\a_2\end{pmatrix}=\frac12(a_1^\dagger a_2+a_2^\dagger a_1),\\ J_y&=\frac12(a_1^\dagger\ a_2^\dagger)\begin{pmatrix}&-i\\i&\end{pmatrix}\begin{pmatrix}a_1\\a_2\end{pmatrix}=\frac1{2i}(a_1^\dagger a_2-a_2^\dagger a_1),\\ J_z&=\frac12(a_1^\dagger\ a_2^\dagger)\begin{pmatrix}1&\\&-1\end{pmatrix}\begin{pmatrix}a_1\\a_2\end{pmatrix}=\frac12(a_1^\dagger a_1-a_2^\dagger a_2). \end{aligned}
$$

$$
J_+=J_x+iJ_y=a_1^\dagger a_2\quad\text{($n_1\nearrow{+1}$, $n_2\searrow{-1}$, $J_z\nearrow{+1}$)},\qquad J_-=J_x-iJ_y=a_2^\dagger a_1\quad\text{(the opposite)}.
$$

$J=\frac12(n_1+n_2)$, $J_z=\frac12(n_1-n_2)$.

Angular-momentum algebra:

$$
\begin{aligned} [J_z,J_+]&=\frac12[\hat n_1-\hat n_2,a_1^\dagger a_2]=\frac12\big([n_1,a_1^\dagger]a_2-a_1^\dagger[n_2,a_2]\big)=\frac12(a_1^\dagger a_2+a_1^\dagger a_2)=a_1^\dagger a_2=J_+,\\ [J_-,J_z]&=J_-,\\ [J_z,J_x]&=\frac12\big([J_z,J_+]+[J_z,J_-]\big)=\frac12(J_+-J_-)=iJ_y,\qquad [J_z,J_y]=J_x/i,\\ [J_x,J_y]&=iJ_z,\qquad [J_+,J_-]=-i[J_x,J_y]+i[J_y,J_x]=2J_z . \end{aligned}
$$

Hence

$$
\begin{aligned} J^2&=\frac12(J_+J_-+J_-J_+)+J_z^2=J_+J_-+J_z^2-J_z\\ &=a_1^\dagger a_2a_2^\dagger a_1+\Big(\frac12(a_1^\dagger a_1-a_2^\dagger a_2)\Big)^2-\frac12(a_1^\dagger a_1-a_2^\dagger a_2) =\hat n_1(1+\hat n_2)+\frac14(\hat n_1-\hat n_2)^2-\frac12(\hat n_1-\hat n_2)\\ &=n_1+n_1n_2+\frac14n_1^2+\frac14n_2^2-\frac12n_1n_2-\frac12(n_1-n_2)\\ &=\frac12(n_1+n_2)+\Big(\frac12(n_1+n_2)\Big)^2=\Big(\frac12(n_1+n_2)\Big)\Big(\frac12(n_1+n_2)+1\Big). \end{aligned}
$$

> **[Schwinger representation]**
> 
> $$j=\frac12(n_1+n_2),\qquad j_z=\frac12(n_1-n_2),\qquad \vec{J}=\frac12(a_1^\dagger\ a_2^\dagger)\,\vec{\sigma}\begin{pmatrix}a_1\\a_2\end{pmatrix},\qquad J_+=a_1^\dagger a_2,\quad J_-=a_2^\dagger a_1 .$$
>

One can define raising and lowering operators for $j$: $K_+=a_1^\dagger a_2^\dagger$, $K_-=a_1a_2$.

One can then go on to compute the matrix elements of $J_\pm$ and $K_\pm$:

$$
\begin{aligned} J_+|j\,m\rangle&=a_1^\dagger a_2\,\Big|\,n_1\,n_2;\ j=\tfrac{n_1+n_2}2,\ m=\tfrac{n_1-n_2}2\Big\rangle\\ &=\sqrt{(n_1+1)n_2}\,|j\,m+1\rangle=\sqrt{(j+m+1)(j-m)}\,|j\,m+1\rangle,\\ J_-|j\,m\rangle&=\sqrt{(j-m+1)(j+m)}\,|j\,m-1\rangle,\\ K_+|j\,m\rangle&=\sqrt{(j+m+1)(j-m+1)}\,|j+1\,m\rangle,\\ K_-|j\,m\rangle&=\sqrt{(j+m)(j-m)}\,|j-1\,m\rangle. \end{aligned}
$$

## 9　Commutation Relations of Fermi Operators

$\hat n^2=\hat n$:

$$
\hat n^2=c^\dagger cc^\dagger c=c^\dagger\big(\{c,c^\dagger\}-c^\dagger c\big)c=c^\dagger c=\hat n\ \Rightarrow\ \hat n(\hat n-1)=0
$$

$\{\hat n,\hat c\}=\{c^\dagger c,c\}=\{c^\dagger,c\}c=c$,

$$
\begin{aligned} &\{\hat n,\hat c^\dagger\}=c^\dagger\{c,c^\dagger\}=c^\dagger,\\ &[n,c^\dagger]=c^\dagger cc^\dagger-c^\dagger c^\dagger c=c^\dagger(1-c^\dagger c)-c^\dagger c^\dagger c=c^\dagger,\qquad [n,c]=-c. \end{aligned}
$$
