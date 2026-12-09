---
title: "🥵Finite-Temperature QFT Note (1) | Statistical Mechanics Review & a First Look at Imaginary-Time Path Integrals"
date: 2022-01-17T22:30:26+08:00
draft: false
math: true
tags: ["Finite-Temperature Field Theory", "Quantum Field Theory", "Path Integral", "Handwritten Notes"]
categories: ["Physics Notes"]
---

Next semester I switched to Prof. Lianyi He's FTFT (Finite Temperature Field Theory). Having learned some statistical physics and a tiny bit of QFT, I'm fairly interested in it; the big shots also told me the credits are pretty easy to get, so I decided to use next semester to take it easy while pushing myself to learn some QFT.

<!--more-->

Prof. Lianyi He's FTFT course actually has lecture videos on Bilibili, so I hit "follow" right away, like a new anime season!

[Finite Temperature Field Theory L01 - Bilibili](https://www.bilibili.com/video/BV12b4y1t7Sg)

This note just gets the FTFT course started, covering:

+ A crash course in thermodynamics and statistical physics

+ Computing the partition function with the imaginary-time path integral (a first look), using the harmonic oscillator as an example

I recently finished my finals and pulled all-nighters to clear my deadlines, then played for a week and met up with old classmates; I really feel it's time to settle down and study.

But since getting home I've been slacking off nonstop, eating a lot and doing very little. I already had a pile of things to do over the winter break, and now it looks like a bunch of my resolutions are about to fall flat. Sigh, let's keep going～

**Handwritten original (PDF):** [ftqft_01_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/ftqft_01/ftqft_01_handwritten.pdf)

**LaTeX typeset version (PDF):** [ftqft_01_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/ftqft_01/ftqft_01_latex.pdf)

> Originally published on Zhihu (in Chinese): <https://zhuanlan.zhihu.com/p/458676312>

---

**FTFT (Finite Temperature Field Theory)**

## 0. Introduction

## 0.1　2 Tasks of Fundamental Physics

1.  law of matter motion at the microscopic level: **the key is to find the corresponding action**

2.  different phases of many-body physics: **More is different**

## 0.2　FTFT

What?; FTFT $=$ QFT $+$ Statistical Physics.

Why?; States of matter in the early universe.

Relativistic matter in compact stars.

Interaction in many-body systems (CMP) (perturbative and non-perturbative methods in QFT).

## 0.3　Main Contents of This Course

1.  Statistical mechanics

2.  Path Integral Representation of Grand Partition Function

3.  Interacting field theories at finite $T$: Perturbation Theory

4.  Non-perturbative: Resummation, 1PI, 2PI (CJT) formalism; Spontaneous Symmetry Breaking & Restoration; Functional Renormalization Group

5.  Selected Topics: Hot QCD matter; QCD Phase Transition; electroweak phase transition; superfluidity & superconductivity

## Chapter 1　Thermodynamics & Statistical Mechanics

Closed system: $E$ and $N$ are conserved.

**Comments.** In relativistic QFT, **particle-number conservation is modified**, e.g. by vacuum fluctuations and photons. Then exact particle \# conservation fails, but the net particle \# is conserved, or equivalently the net charge $Q=N^+-N^-$ is conserved:

$$
(E,\ N)\ \text{conserved}\ \xrightarrow{\ \text{Relativistic QFT}\ }\ (E,\ \text{conserved charges of the field symmetries }\{N_i\})\ \text{conserved}.
$$

**$N$ comes from the global phase $U(1)$ symmetry;** electric charge: from the electromagnetic $U(1)$ symmetry.

## First Law of Thermodynamics

$$
dE=T\,dS-p\,dV+\sum_{i=1}^{M}\mu_i\,dN_i \qquad\text{each conserved charge $N_i$ has a corresponding $\mu_i$}
$$

$E$ is a thermodynamic function, so $dE$ should be an exact differential. $\Rightarrow$ $E=E(S,V,\{N_i\})$ is a **characteristic function** (EoS: thermodynamically complete equation of state),

$$
T=\frac{\partial E}{\partial S}\Big|_{V,\{N_i\}},\qquad
p=-\frac{\partial E}{\partial V}\Big|_{S,\{N_i\}},\qquad
\mu_j=\frac{\partial E}{\partial N_j}\Big|_{S,V,\{N_i\}_{i\neq j}} .
$$

**Entropy.**

$$
dS=\frac1T\,dE+\frac pT\,dV-\sum_{i=1}^{M}\frac{\mu_i}{T}\,dN_i,\qquad \text{corresponding EoS } S=S(E,V,\{N_i\}).
$$

$E,V,S,N_i$ are extensive quantities; when $V$ changes, these quantities change too:

$$
E(\alpha S,\alpha V,\alpha\{N_i\})=\alpha E(S,V,\{N_i\}).
$$

Let $\alpha=1+\varepsilon$, $|\varepsilon|\ll1$; then

$$
E(\alpha S,\alpha V,\alpha\{N_i\})=E(S,V,\{N_i\})
+\varepsilon\Big(\frac{\partial E}{\partial S}\Big|_{V,\{N_i\}}S+\frac{\partial E}{\partial V}\Big|_{S,\{N_i\}}V
+\sum_i\frac{\partial E}{\partial N_i}\Big|_{S,V,\{N_j\}_{j\neq i}}N_i\Big)+O(\varepsilon^2).
$$

From $dE=T\,dS-p\,dV+\sum_i\mu_i\,dN_i$,

$$
E(\alpha S,\alpha V,\alpha\{N_i\})=E(S,V,\{N_i\})+\varepsilon\Big(TS-pV+\sum_i\mu_iN_i\Big)+O(\varepsilon^2)
=\text{RHS}=(1+\varepsilon)E(S,V,\{N_i\}).
$$

> **[Fundamental relation of thermodynamics]**
> 
> $$E(S,V,\{N_i\})=TS-pV+\sum_i\mu_iN_i$$
>
> **This follows from $S,V,\{N_i\}$ being extensive quantities.**
>

Taking the total differential:

$$
dE=T\,dS-p\,dV+\sum_i\mu_i\,dN_i+\Big(S\,dT-V\,dp+\sum_iN_i\,d\mu_i\Big),
$$

while the first law gives $dE=T\,dS-p\,dV+\sum_i\mu_i\,dN_i$. This yields the Gibbs–Duhem relation:

> **[Gibbs–Duhem relation]**
> 
> $$S\,dT-V\,dp+\sum_iN_i\,d\mu_i=0$$
>
> This relation connects the intensive quantities ($T$, $p$, $\mu_i$, **all intensive**) with each other.
>

## 1.2　Microcanonical Ensemble

Isolated system: $E,V,\{N_i\}$ are all fixed.

$W(E,V,\{N_i\})$: the **microcanonical state sum** (microcanonical state sum or partition function), **the total number of microstates**; **the partition function (all states $e^{-\beta(E-\mu)}$ are equally probable).**

**Microcanonical density of states** (**the number of states in $(E,E+dE)$**):

$$
\Delta(E,V,\{N_i\})=\frac{dW(E,V,\{N_i\})}{dE}\equiv{\sum_R}'\,\delta(E-E_R),
$$

The prime on ${\sum_R}'$ means that $\{N_i\}$ is fixed when summing over the corresponding microstates.

> **[Boltzmann formula]**
> 
> $$S(E,V,\{N_i\})=\ln W(E,V,\{N_i\})\qquad\text{(natural units)}$$
>
> **The link to thermodynamics.**
>

Hard to compute $\longrightarrow$ Canonical Ensemble.

## 1.3　Canonical Ensemble

$T,V,\{N_i\}$ fixed, closed system. Now $E$ fluctuates; only $\langle E\rangle$ is fixed.

Now $E(S,V,\{N_i\})$ and $S(E,V,\{N_i\})$ are no longer thermodynamically complete EoS; we need to use $T,V,\{N_i\}$ as the independent variables (Legendre transformation).

**Free Energy.**

$$
F\equiv E-\frac{\partial E}{\partial S}\Big|_{V,\{N_i\}}S\equiv E-TS ,
$$

hence **(the modified first law for the canonical ensemble)**

$$
dF=-S\,dT-p\,dV+\sum_i\mu_i\,dN_i,\qquad\text{variables: }T,V,\{N_i\}\text{}.
$$

So $F(T,V,\{N_i\})$ is a thermodynamically complete EoS: once $F(T,V,\{N_i\})$ is known, all thermodynamic properties of the system are known!

**Q: Using the partition function $Z$, how do we get $F(T,V,\{N_i\})$?**

Laplace-transform the micro DOS with respect to $E$:

$$
\begin{aligned}
Z(T,V,\{N_i\})&=\int_0^\infty dE\,e^{-E/T}\,\Delta(E,V,\{N_i\})\\
&=\int_0^\infty dE\,e^{-E/T}\,{\sum_R}'\,\delta(E-E_R)\\
&={\sum_R}'\,e^{-E_R/T}.
\end{aligned}
$$

Then

$$
Z(T,V,\{N_i\})\ \underset{\text{Laplace}}{\overset{\text{inverse}}{\rightleftharpoons}}\ \Delta(E,V,\{N_i\}) .
$$

Inverse Laplace transformation:

$$
\Delta(E,V,\{N_i\})=\frac{1}{2\pi i}\int_{-i\infty+\delta}^{i\infty+\delta}d\Big(\frac1T\Big)\,e^{E/T}\,Z(T,V,\{N_i\}),
$$

**where we take $\delta>\mathrm{Re}(1/T^*)$, with $T^*$ the singularity.**

> **[Canonical partition function and free energy]**
>
> Given $Z(T,V,\{N_i\})$, we have $F(T,V,\{N_i\})=-T\ln Z(T,V,\{N_i\})$ .

This is easier to compute than $W$ or $\Delta$, so canonical is preferred over micro.

## 1.4　Grand Canonical Ensemble

Open system: $T,V,\{\mu_i\}$ fixed.

The thermodynamically complete EoS is now the grand potential:

$$
\Omega=F-\sum_iN_i\frac{\partial F}{\partial N_i}=F-\sum_i\mu_iN_i .
$$

Hence $\Omega=F-\sum_i\mu_iN_i=E-TS-\sum_i\mu_iN_i$, and since **$S,V,\{N_i\}$ are extensive, $E(S,V,\{N_i\})=TS-pV+\sum_i\mu_iN_i$**, so

$$
\Omega=-pV,\qquad d\Omega=-S\,dT-p\,dV-\sum_jN_j\,d\mu_j ,
$$

so $\Omega(T,V,\{\mu_i\})$ is an EoS.

Using $\Omega=-pV$ we get $\dfrac{\partial\Omega}{\partial V}\Big|_{T,\{\mu_i\}}=-p=\dfrac{\Omega}{V}$, so $\Omega$ is simply linear in $V$.

The **grand partition function** $\mathcal Z(T,V,\{\mu_i\})$ comes from Laplace-transforming $Z(T,V,\{N_i\})$ with respect to each $N_i$ (discrete version):

$$
\begin{aligned}
\mathcal Z(T,V,\{\mu_i\})&=\sum_{N_1}e^{\mu_1N_1/T}\cdots\sum_{N_M}e^{\mu_MN_M/T}\,Z(T,V,\{N_i\})\\
&=\sum_{N_1\cdots N_M}{\sum_R}'\,e^{-(E_R-\sum_{i=1}^M\mu_iN_i)/T},
\end{aligned}
$$

The exponent is $\beta(E-\mu N)$, **i.e. $\beta E+\alpha N$**.

Similarly, $Z(T,V,\{N_i\})$ can be recovered by an inverse Laplace transform:

$$
Z(T,V,N)=\frac{1}{2\pi i}\int_{-i\infty+\delta}^{i\infty+\delta}d\frac{\mu}{T}\,e^{-\mu N/T}\,\mathcal Z(T,V,\mu),
$$

where similarly one should take $\delta>\mathrm{Re}\big(\frac{\mu}{T}^*\big)$.

Computing the EoS (the grand potential) from $\mathcal Z$:

> **[Grand partition function and grand potential]**
> 
> $$\Omega(T,V,\{\mu_i\})=-T\ln\mathcal Z(T,V,\{\mu_i\})$$
>
> The same relation as $F\sim Z$ in the canonical ensemble. From $\Omega=-pV$,
> 
> $$p=-\frac{\Omega}{V}=\frac{T}{V}\ln\mathcal Z(T,V,\{\mu_i\}) .$$
>

We use the canonical & grand ensembles (**which remove the constraints on $E$, $\{N_i\}$**) ... because their partition functions are easier to compute.

## 1.5　Ideal Bose/Fermi Gas

A single particle has $\psi_r$, $\varepsilon_r$ (single-particle states & eigenvalues); $R=\{n_0,\dots,n_r,\dots\}$ are the **occupation numbers**, and **a microstate of the many-body system is completely determined by $\{n_i\}$**:

$$
E_R=\sum_{r=0}^{\infty}n_r\varepsilon_r,\qquad N_R=\sum_{r=0}^{\infty}q\,n_r,\qquad q:\ \text{quantum number}
$$

**(spin / flavor / color lead to degeneracies)**. From

$$
\mathcal Z(T,V,\{\mu_i\})=\sum_{N_1\cdots N_M}\sum_R e^{-(E_R-\sum_i\mu_iN_i)/T},
$$

Here the conserved charge is the total particle number $N$: **all $N$ $\times$ all microstates**, which is the convenience of the grand ensemble:

$$
\begin{aligned}
\mathcal Z_0^{\mathrm{BE/FD}}&=\sum_R e^{-(E_R-\mu N_R)/T}
=\sum_{n_0=0}^{\infty/1}\cdots\sum_{n_1=0}^{\infty/1}\cdots\exp\Big(-\sum_{r=0}^{\infty}\frac{(\varepsilon_r-\mu)n_r}{T}\Big)\\
&=\prod_{r=0}^{\infty}\Big(\sum_{n_r=0}^{\infty/1}\big[e^{-(\varepsilon_r-\mu)/T}\big]^{n_r}\Big).
\end{aligned}
$$

Relativistic bosons have $\mu\le m$ (BEC occurs at $\mu=m$), so $e^{-(\varepsilon_r-\mu)/T}<1$,

$$
\mathcal Z_0^{\mathrm{BE}}=\prod_{r=0}^{\infty}\big(1-e^{-(\varepsilon_r-\mu)/T}\big)^{-1},\qquad
\ln\mathcal Z_0^{\mathrm{BE}}=-\sum_{r=0}^{\infty}\ln\big(1-e^{-(\varepsilon_r-\mu)/T}\big).
$$

For fermions:

$$
\mathcal Z_0^{\mathrm{FD}}=\prod_{r=0}^{\infty}\big(1+e^{-(\varepsilon_r-\mu)/T}\big),\qquad
\ln\mathcal Z_0^{\mathrm{FD}}=\sum_{r=0}^{\infty}\ln\big(1+e^{-(\varepsilon_r-\mu)/T}\big).
$$

> **[Mean occupation number]**
> 
> $$\begin{aligned} \langle n_r^{\mathrm{BE/FD}}\rangle&=\frac{1}{\mathcal Z_0^{\mathrm{BE/FD}}}\sum_R n_r\,e^{-\sum_s n_s(\varepsilon_s-\mu)/T} =\frac{\partial}{\partial\big(-\frac{\varepsilon_r-\mu}{T}\big)}\ln\mathcal Z_0\\ &=\frac{\partial}{\partial\big(-\frac{\varepsilon_r-\mu}{T}\big)}\Big[\mp\sum_{r=0}^{\infty}\ln\big(1\mp e^{-(\varepsilon_r-\mu)/T}\big)\Big] =\frac{1}{e^{(\varepsilon_r-\mu)/T}\mp1}. \end{aligned}$$
>

MB limit: $e^{-(\varepsilon_r-\mu)/T}\ll1$,

$$
\ln\mathcal Z_0^{\mathrm{MB}}=\sum_{r=0}^{\infty}e^{-(\varepsilon_r-\mu)/T},\qquad \langle n_r\rangle=e^{-(\varepsilon_r-\mu)/T}.
$$

**Sums & integrals over quantum states.** $\sum_{r=0}^{\infty}$: sum over all quantum states.

**Example 1** free space

$$
\sum_{r=0}^{\infty}=\sum_{n_x=1}^{\infty}\sum_{n_y=1}^{\infty}\sum_{n_z=1}^{\infty}\equiv\sum_{\vec k}
=\frac{1}{\Delta k_x\Delta k_y\Delta k_z}\sum_{\vec k}\Delta k_x\Delta k_y\Delta k_z
=\frac{V}{\pi^3}\int_0^\infty d^3\vec k=\frac{V}{(2\pi)^3}\int d^3\vec k .
$$

Hence ($\theta=1$: FD; $\theta=-1$: BE)

$$
\begin{aligned}
p&=\frac TV\ln\mathcal Z=\frac TV\sum_{r=0}^{\infty}\ln\big(1+e^{-(\varepsilon_r-\mu)/T}\big)
=\frac{T}{\theta}\int\frac{d^3\vec k}{(2\pi)^3}\ln\big(1+\theta e^{-(\varepsilon_k-\mu)/T}\big)\\
&=\frac{T}{\theta}\frac{1}{2\pi^2}\int_0^\infty k^2dk\,\ln\big(1+\theta e^{-(\varepsilon_k-\mu)/T}\big)\\
&=\frac{T}{\theta}\frac{1}{2\pi^2}\Big\{\frac{k^3}{3}\ln\big[1+\theta e^{-(\varepsilon_k-\mu)/T}\big]\Big|_0^\infty
-\int_0^\infty\frac{k^3}{3}\Big(-\frac1T\Big)\frac{d\varepsilon_k}{dk}\,
\frac{\theta e^{-(\varepsilon_k-\mu)/T}}{1+\theta e^{-(\varepsilon_k-\mu)/T}}\Big\}\\
&=\frac{1}{6\pi^2}\int_0^\infty dk\,\frac{k^4}{\varepsilon_k}\langle n_k\rangle
\equiv\frac13\int\frac{d^3k}{(2\pi)^3}\frac{k^2}{\varepsilon_k}\langle n_k\rangle .
\end{aligned}
$$

Taking $\varepsilon_k=\dfrac{k^2}{2m}$,

$$
\Rightarrow\quad p=\frac23\int\frac{d^3k}{(2\pi)^3}\,\varepsilon_k\langle n_k\rangle .
$$

The anti-particle part is not included here; it will be discussed later.

## 1.6　Conventions & Notations

$$
g_{\mu\nu}=g^{\mu\nu}=\mathrm{diag}(1,-1,-1,-1),\qquad
x^\mu\equiv(x^0,x^1,x^2,x^3)=(t,x,y,z)=(t,\vec x),
$$

$$
x_\mu=g_{\mu\nu}x^\nu=(t,-\vec x),\qquad x^\mu x_\mu=t^2-\vec x^{\,2},
$$

$$
\partial_\mu\equiv\frac{\partial}{\partial x^\mu}=\Big(\frac{\partial}{\partial x^0},\frac{\partial}{\partial x^i}\Big)=(\partial_t,\vec\nabla),\qquad
A^\mu=(A^0,\vec A).
$$

## Chap. 2　Imaginary-Time Path Integral

The previous chapter described how to compute thermodynamic quantities from the grand canonical partition function; this chapter describes how to compute the partition function with the imaginary-time path integral.

## 2.1　Core Formula in Quantum Statistics

The grand partition function

$$
\mathcal Z=\sum_R e^{-(E_R-\sum_{i=1}^M\mu_iN_i)/T}\qquad(\text{}R\text{: all possible microstates}),
$$

$$
\mathcal Z=\sum_R\langle R|e^{-(\hat H-\sum_i\mu_i\hat N_i)/T}|R\rangle .
$$

> **[Core formula]**
> 
> $$\mathcal Z=\mathrm{Tr}\big[e^{-\beta(\hat H-\sum_i\mu_i\hat N_i)}\big],\qquad \hat\rho=e^{-\beta(\hat H-\sum_i\mu_i\hat N_i)}\ \text{({density matrix})},$$
> 
> $$\text{observable}\quad\langle\hat O\rangle=\frac{1}{\mathcal Z}\mathrm{Tr}\big[\hat O\hat\rho\big].$$
>

Hence $\mathcal Z$ does not depend on the specific representation, as long as the basis $|R\rangle$ is complete.

## 2.2　SHO Thermodynamics

The SHO can be regarded as a $(0+1)$-dimensional QFT.

$$
\text{SHO:}\quad\hat H=\frac{\hat P^2}{2m}+\frac12m\omega^2\hat X^2,\qquad E_n=\Big(n+\frac12\Big)\hbar\omega,
$$

$$
{}|n\rangle=\frac{1}{\sqrt{n!}}(a^\dagger)^n|0\rangle,\qquad
a^\dagger\equiv\frac{1}{\sqrt2}\Big(\sqrt{\frac{m\omega}{\hbar}}\,\hat X-i\sqrt{\frac{1}{m\hbar\omega}}\,\hat P\Big).
$$

Then, in the energy basis:

$$
\mathcal Z=\mathrm{Tr}\big(e^{-\beta\hat H}\big)=\sum_{n=0}^{\infty}\langle n|e^{-\beta\hat H}|n\rangle=\frac{1}{2\sinh(\frac12\beta\hbar\omega)},
$$

$$
E=\frac{1}{\mathcal Z}\mathrm{Tr}\big(\hat He^{-\beta\hat H}\big)=-\frac{\partial}{\partial\beta}\ln\mathcal Z=\frac12\hbar\omega+\frac{1}{e^{\beta\hbar\omega}-1}\hbar\omega .
$$

## Computing $\mathcal Z$ with the Path Integral

Switch to the $x$-basis:

$$
\mathcal Z=\int dx\,\langle x|e^{-\beta\hat H}|x\rangle,
$$

Compare its form with the propagation amplitude $A(t,x;t',x')=\langle x'|e^{-i\hat H(t'-t)/\hbar}|x\rangle$.

**Insert $N$ copies of $|p\rangle\langle p|$ and $|x\rangle\langle x|$**:

$$
\begin{aligned}
\mathcal Z&=\int dx\,\langle x|e^{-\Delta\tau\hat H/\hbar}\cdots e^{-\Delta\tau\hat H/\hbar}|x\rangle\\
&=\int dx\prod_{i=1}^{N}dx_i\,dp_i\;
\underbrace{\langle x_{N+1}|p_N\rangle\langle p_N|e^{-\Delta\tau\hat H/\hbar}|x_N\rangle}_{\text{basic unit}}
\langle x_N|p_{N-1}\rangle\langle p_{N-1}|e^{-\Delta\tau\hat H/\hbar}|x_{N-1}\rangle\\
&\qquad\cdots\langle x_2|p_1\rangle\langle p_1|e^{-\Delta\tau\hat H/\hbar}|x_1\rangle\langle x_1|x_0\rangle,
\qquad x_0=x_{N+1}=x .
\end{aligned}
$$

Now compute the basic unit (**on the right-hand side of the first line, $H(x_k,p_k)$ has become a number**):

$$
\begin{aligned}
\langle x_{k+1}|p_k\rangle\langle p_k|e^{-\frac{\Delta\tau}{\hbar}\hat H(\hat x,\hat p)}|x_k\rangle
&=\frac{1}{\sqrt{2\pi\hbar}}e^{ip_kx_{k+1}/\hbar}\,\langle p_k|e^{-\frac{\Delta\tau}{\hbar}H(x_k,p_k)+O(\Delta\tau^2)}|x_k\rangle\\
&=\frac{1}{2\pi\hbar}\exp\Big\{-\frac{\Delta\tau}{\hbar}\Big[\frac{p_k^2}{2m}-ip_k\frac{x_{k+1}-x_k}{\Delta\tau}+V(x_k)+O(\Delta\tau)\Big]\Big\}.
\end{aligned}
$$

$$
\mathcal Z=\lim_{N\to\infty}\int\prod_{i=1}^{N}\Big(\frac{dx_i\,dp_i}{2\pi\hbar}\Big)
\exp\Big\{-\frac1\hbar\sum_{k=1}^{N}\Delta\tau\Big[\frac{p_k^2}{2m}-ip_k\frac{x_{k+1}-x_k}{\Delta\tau}+V(x_k)\Big]\Big\}\Big|_{x_{N+1}=x_1}.
$$

Do the Gaussian integral over $p_k$:

$$
\int\frac{dp_k}{2\pi\hbar}\exp\Big\{-\frac{\Delta\tau}{\hbar}\Big[\frac{p_k^2}{2m}-ip_k\frac{x_{k+1}-x_k}{\Delta\tau}\Big]\Big\}
=\Big(\frac{m}{2\pi\hbar\Delta\tau}\Big)^{1/2}e^{-\frac{m(x_{k+1}-x_k)^2}{2\hbar\Delta\tau}} .
$$

Hence

$$
\begin{aligned}
\mathcal Z&=\lim_{N\to\infty}\prod_{i=1}^{N}\int\frac{dx_i}{\sqrt{2\pi\hbar\Delta\tau/m}}\,
e^{-\frac1\hbar\sum_{k=1}^{N}\Delta\tau\big[\frac m2\big(\frac{x_{k+1}-x_k}{\Delta\tau}\big)^2+V(x_k)\big]}\Big|_{x_{N+1}=x_1}\\
&=C\int_{x(\beta\hbar)=x(0)}\mathcal D[x(\tau)]\;e^{-\frac1\hbar\int_0^{\beta\hbar}d\tau\big[\frac m2\big(\frac{dx}{d\tau}\big)^2+V(x)\big]},
\end{aligned}
$$

$$
C=\Big(\frac{m}{2\pi\hbar\Delta\tau}\Big)^{N/2}=\exp\Big[\frac N2\ln\Big(\frac{mN}{2\pi\hbar\cdot\beta\hbar}\Big)\Big]\qquad\text{(using }\Delta\tau=\beta\hbar/N\text{)}.
$$

The factor $C$ diverges as $N\to\infty$, but it contains no dynamical information and is independent of $V(x)$; when we later take derivatives of $\ln\mathcal Z$, $C$ drops out.

Compared with the path integral in QM:

$$
\text{ordinary path integral}\quad U\propto\int\mathcal D[x(t)]\,e^{\frac i\hbar\int dt\,\mathcal L_M},\qquad
\mathcal L_M=\frac m2\Big(\frac{dx}{dt}\Big)^2-V(x)\ \text{is the Lagrangian}.
$$

> **[How to obtain the imaginary-time path integral]**
>
> 1.  Wick rotation: $\tau\equiv it$;
>
> 2.  $\mathcal L_E=-\mathcal L_M(\tau\equiv it)=\dfrac m2\Big(\dfrac{dx}{d\tau}\Big)^2+V(x)$ (E: Euclidean, M: Minkowski);
>
> 3.  take the $\tau$ integration domain to be $[0,\beta\hbar]$;
>
> 4.  impose PBC on $x(\tau)$, i.e. $x(\beta\hbar)=x(0)$, and sum over all imaginary-time paths $x(\tau)$.
>
> **This can be generalized to QFT.**

## $x(\tau)$ with PBC

Any imaginary-time path with PBC can be written as a Fourier sum:

$$
x(\tau)=\frac1\beta\sum_{n=-\infty}^{+\infty}x_n\,e^{i\omega_n\tau}\qquad(\text{}x_n\text{: Matsubara mode}),
$$

> **[Matsubara frequency]**
> 
> $$x(\beta\hbar)=x(0)\ \Rightarrow\ e^{i\omega_n\beta\hbar}=1,\qquad \omega_n=\frac{2\pi n}{\beta\hbar},\quad n\in\mathbb Z .$$
>

$x(\tau)\in\mathbb R\Rightarrow x(\tau)^*=x(\tau)\Rightarrow x_n=x_{-n}^*$. Let $x_n=a_n+ib_n$; then $x_n=x_{-n}^*$ means $a_n=a_{-n}$, $b_n=-b_{-n}$,

$$
x(\tau)=\frac1\beta\Big\{a_0+\sum_{n=1}^{\infty}\big[(a_n+ib_n)e^{i\omega_n\tau}+(a_n-ib_n)e^{-i\omega_n\tau}\big]\Big\},
\qquad\text{}a_0\text{: Matsubara zero mode}.
$$

The general inner product takes the form (using orthogonality)

$$
\frac1\hbar\int_0^{\beta\hbar}x(\tau)y(\tau)\,d\tau=\frac1\beta\sum_{n=-\infty}^{+\infty}x_ny_{-n}=\frac1\beta\sum_nx_ny_n^* .
$$

## SHO Partition Function from the Imaginary-Time Path Integral

The exponent of the imaginary-time path integral:

$$
\mathcal Z=C\int_{\{\text{all }x(\tau):\,x(\beta\hbar)=x(0)\}}\mathcal D[x(\tau)]\;e^{-\frac1\hbar\int_0^{\beta\hbar}d\tau\big[\frac m2\big(\frac{dx}{d\tau}\big)^2+V(x)\big]},
$$

$$
\begin{aligned}
-\frac1\hbar\int_0^{\beta\hbar}d\tau\Big[\frac m2\Big(\frac{dx}{d\tau}\Big)^2+V(x)\Big]
&=-\frac1\hbar\int_0^{\beta\hbar}d\tau\,\frac m2\Big[\frac{dx(\tau)}{d\tau}\frac{dx(\tau)}{d\tau}+\omega^2x(\tau)x(\tau)\Big]
\qquad\text{{(viewed as inner products)}}\\
&=-\frac{m}{2\beta}\sum_{n=-\infty}^{+\infty}\big[i\omega_n\,i\omega_{-n}+\omega^2\big]x_nx_{-n}
\qquad\text{(expanding in }e^{i\omega_n\tau}\text{)}\\
&=-\frac{m}{2\beta}\sum_{n=-\infty}^{+\infty}(\omega_n^2+\omega^2)(a_n^2+b_n^2)\\
&=-\frac{m}{2\beta}\omega^2a_0^2-\frac m\beta\sum_{n=1}^{\infty}(\omega_n^2+\omega^2)(a_n^2+b_n^2).
\end{aligned}
$$

**Change of integration variables.**

$$
\mathcal D x(\tau)=\Big|\det\Big[\frac{\delta x(\tau)}{\delta x_n}\Big]\Big|\,da_0\prod_{n=1}^{\infty}da_n\,db_n ,
$$

This turns the sum over different $x(\tau)$ into integrals over the different modes. Let $C'\equiv C\,\big|\det\big[\frac{\delta x(\tau)}{\delta x_n}\big]\big|$; this is independent of the form of $V(x)$, because $x(\tau)\sim x_n$ comes from the PBC. Hence

$$
\mathcal Z=C'\int_{-\infty}^{+\infty}da_0\int_{-\infty}^{+\infty}\Big(\prod_{n=1}^{\infty}da_n\,db_n\Big)\,
e^{-\frac{m}{2\beta}\omega^2a_0^2-\frac m\beta\sum_{n=1}^{\infty}(\omega_n^2+\omega^2)(a_n^2+b_n^2)} .
$$

Each integral is a Gaussian integral, giving

$$
\mathcal Z=C'\sqrt{\frac{2\pi\beta}{m\omega^2}}\;\prod_{n=1}^{\infty}\frac{\pi\beta}{m(\omega_n^2+\omega^2)},\qquad \omega_n=\frac{2\pi n}{\beta\hbar}.
$$

## Determining the Normalization Constant $C'$

$C'$ is independent of $V(x)$, so we may as well take $\omega=0$, where the system reduces to a free particle. But taking $\omega\to0$ directly leads to an **infrared divergence**: **the infrared term comes from $\int da_0$, i.e. the Matsubara zero mode**. Regulate the integration over the zero mode in some way:

$$
\frac{1}{\beta\hbar}\int_0^{\beta\hbar}d\tau\,x(\tau)=\frac{a_0}{\beta},
$$

which shows that $a_0/\beta$ is the average of $x(\tau)$ over $\tau$.

**Now, we can regulate the system by "putting it in a periodic box", i.e. by restricting the (average) value of $x(\tau)$ to some (large but finite) interval $\Delta x$** (when integrating over $a_0$ (the average value), integrate only within the range $\Delta x$) $\Rightarrow$ **find $C'$ via matching** (match on every small segment $\Delta x$).

**Effective theory computation:**

$$
\lim_{\omega\to0}\mathcal Z_{\text{regulated}}=C'\int_{\Delta x}da_0\int_{-\infty}^{+\infty}\Big(\prod_{n=1}^{\infty}da_n\,db_n\Big)e^{-\frac m\beta\sum_{n=1}^{\infty}\omega_n^2(a_n^2+b_n^2)}
=C'\beta\Delta x\prod_{n=1}^{\infty}\frac{\pi\beta}{m\omega_n^2}.
$$

**Full theory computation** (a genuine free particle):

$$
\begin{aligned}
\lim_{\omega\to0}\mathcal Z_{\text{regulated}}&=\int_{\Delta x}dx\,\langle x|e^{-\beta\hat P^2/2m}|x\rangle
=\int_{\Delta x}dx\int_{-\infty}^{+\infty}dp\,e^{-\beta p^2/2m}\langle x|p\rangle\langle p|x\rangle\\
&=\int_{\Delta x}dx\sqrt{\frac{2\pi m}{\beta}}\Big(\frac{1}{\sqrt{2\pi\hbar}}e^{ipx/\hbar}\Big)\Big(\frac{1}{\sqrt{2\pi\hbar}}e^{-ipx/\hbar}\Big)
=\frac{\Delta x}{2\pi\hbar}\sqrt{\frac{2\pi m}{\beta}} .
\end{aligned}
$$

Setting the two equal gives

$$
C'=\frac{1}{2\pi\hbar\beta}\sqrt{\frac{2\pi m}{\beta}}\prod_{n=1}^{\infty}\frac{m\omega_n^2}{\pi\beta}\qquad\text{(ultraviolet)}.
$$

With $C'$ determined, we can write down the full partition function:

> **[SHO partition function (imaginary-time path integral)]**
> 
> $$\mathcal Z=\frac{1}{\beta\hbar\omega}\prod_{n=1}^{\infty}\frac{\omega_n^2}{\omega_n^2+\omega^2} =\frac{1}{\beta\hbar\omega}\,\frac{1}{\prod_{n=1}^{\infty}\Big[1+\frac{(\beta\hbar\omega/2\pi)^2}{n^2}\Big]} .$$
>
> Using $\prod_{n=1}^{\infty}\big(1+\frac{x^2}{n^2}\big)=\frac{\sinh\pi x}{\pi x}$ gives the same result as in the energy basis.
>

In general a single-body $\mathcal Z$ is a finite function of $m$ and $T$, but in QFT we will run into UV divergences.

## 2.3　Neutral Scalar Field

Canonical quantization:

$$
\phi(\vec x,t)=\sum_{\vec k}a_{\vec k}e^{-i(E_kt-\vec k\cdot\vec x)}+a_{\vec k}^*e^{i(E_kt-\vec k\cdot\vec x)},\qquad
E_k=\sqrt{\vec k^2+m^2}\ \text{(relativistic dispersion relation)},
$$

$$
\hat\phi(\vec x,t)=\sum_{\vec k}\hat a_{\vec k}e^{-i(E_kt-\vec k\cdot\vec x)}+\hat a_{\vec k}^\dagger e^{i(E_kt-\vec k\cdot\vec x)}\quad(\text{}\hat a_{\vec k}\text{ obey bosonic commutation relations}),
\qquad \hat H=\sum_{\vec k}E_k\Big(\frac12+\hat a_{\vec k}^\dagger\hat a_{\vec k}\Big).
$$

The partition function can be obtained as for the SHO:

$$
\mathcal Z_0=\prod_{\vec k}\sum_{n_k=0}^{\infty}\langle n_k|e^{-\beta\hat H}|n_k\rangle=\prod_{\vec k}\frac{e^{-\beta E_k/2}}{1-e^{-\beta E_k}},
\qquad
\ln\mathcal Z_0=-\sum_{\vec k}\Big[\frac{\beta E_k}{2}+\ln\big(1-e^{-\beta E_k}\big)\Big].
$$

Field operator in the Schrödinger picture: $\hat\phi(\vec x,t=0)\equiv\hat\phi(\vec x,0)$,

$$
\hat\phi(\vec x,0)|\phi_0\rangle=\phi_0(\vec x)\,|\phi_0(\vec x)\rangle ,
$$

$\phi_0(\vec x)$ is the eigenvalue (**the wave function at $t=0$**) and $|\phi_0\rangle$ the eigenstate.

$$
\int\prod_{\vec x}d\phi_0(\vec x)\,|\phi_0(\vec x)\rangle\langle\phi_0(\vec x)|=\hat 1
$$

The wave function at each point labeled by $\vec x$ takes continuous values, and there is a complete basis at every $\vec x$.

Orthogonality relation:

$$
\langle\phi_a|\phi_b\rangle=\prod_{\vec x}\delta\big(\phi_a(\vec x)-\phi_b(\vec x)\big)\equiv\delta[\phi_a-\phi_b]
$$

It is nonzero only if, at every $\vec x$, $\phi_a$ and $\phi_b$ take the same value.

The $\{|\phi_0\rangle\}$ basis is analogous to the $x$-representation; the corresponding $p$-representation:

$$
\pi(\vec x,t)=\frac{\partial\mathcal L}{\partial[\partial_t\phi(\vec x,t)]},
$$

which corresponds to the operator $\hat\pi(\vec x,0)$ in the Schrödinger picture (time-independent):

$$
\hat\pi(\vec x,0)|\pi_0\rangle\equiv\pi_0(\vec x)|\pi_0\rangle,\qquad
\int\prod_{\vec x}\frac{d\pi_0(\vec x)}{2\pi}|\pi_0\rangle\langle\pi_0|=\hat 1,\qquad
\langle\pi_a|\pi_b\rangle=\prod_{\vec x}2\pi\,\delta\big(\pi_a(\vec x)-\pi_b(\vec x)\big).
$$

Analogous to $\langle x|p\rangle$, we now have

$$
\langle\phi_a|\pi_b\rangle=\exp\Big[i\int d\vec x\,\pi_b(\vec x)\phi_a(\vec x)\Big].
$$

**Here $\hat x\to\hat\phi$, $\hat p\to\hat\pi$, $\vec x\Rightarrow$ index.**

To compute $\mathcal Z=\mathrm{Tr}\,e^{-\beta(\hat H-\mu\hat N)}$ we first need $\hat H$, and for that we first need $\hat\pi$:

$$
\text{Lagrangian density }\ \mathcal L=\mathcal L(\phi,\partial_\mu\phi)\ \longrightarrow\ \hat H\equiv\int d\vec x\,\hat{\mathcal H}(\hat\phi,\hat\pi,\nabla\hat\phi).
$$

Then taking the trace of $e^{-\beta(\hat H-\mu\hat N)}$ over a complete basis gives the partition function:

$$
\mathcal Z\equiv\mathrm{Tr}\,e^{-\beta\hat H}=\int\prod_{\vec x\in V}d\phi_0(\vec x)\,\langle\phi_0|e^{-\beta\hat H}|\phi_0\rangle ,
$$

which looks very similar in form to the transition amplitude $\langle\phi_f|e^{-i\hat H(t_f-t_i)}|\phi_i\rangle$.

## References

1.  何联毅（Lianyi He）. Finite Temperature Field Theory（课程录像）. 清华大学; bilibili BV12b4y1t7Sg.
