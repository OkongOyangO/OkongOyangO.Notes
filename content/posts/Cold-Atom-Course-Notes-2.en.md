---
title: "🥳\"Cold Atom Physics\" Course Notes (Part 2)"
date: 2021-12-23T22:55:04+08:00
draft: false
math: true
tags: ["Cold Atoms", "AMO Physics", "Condensed Matter", "Handwritten Notes"]
categories: ["Physics Notes"]
---

## Introduction

Continuing with my notes on a well-known course of the THU Physics Department, Prof. Hui Zhai's "Cold Atom Physics". This installment mainly covers the second half of the semester.
For the first half of the semester, see:

<!--more-->

["Cold Atom Physics" Course Notes (Part 1)]({{< relref "/posts/Cold-Atom-Course-Notes-1.md" >}})

This update mainly covers

+ Fermi liquid theory: the defining criteria and key parameters of an interacting Fermi liquid, the quantized conductance of a 1D FL, and the corrections of the self-energy to the effective mass and the quasi-particle residue.

+ Fermi superfluids: BCS mean-field theory and the BCS-BEC crossover.

+ Optical lattices and topological insulators: a review of band theory, Dirac points & Weyl points, topological insulators, and the realization of the Haldane model with periodically driven optical lattices.

Here are links to the corresponding earlier lecture notes:

[Cold Atom Physics Note (3) | Interacting Fermion Systems]({{< relref "/posts/Cold-Atom-Note-3.md" >}})

[Cold Atom Physics Note (4) | Optical Lattices and Topological Insulators]({{< relref "/posts/Cold-Atom-Note-4.md" >}})

I didn't have time to turn the remaining Chapter 8 on the Hubbard model into a well-arranged note, but I listened fairly carefully in class, so it should (?) not be too patchy and is reasonably clear. The links are here:

[Cold Atom Physics Note (5) | Bose-Hubbard Model]({{< relref "/posts/Cold-Atom-Note-5.md" >}})

[Cold Atom Physics Note (6) | Fermi-Hubbard Model, Thermalization & Entanglement]({{< relref "/posts/Cold-Atom-Note-6.md" >}})

**Handwritten original (PDF):** [coldatom_course_2_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/coldatom_course_2/coldatom_course_2_handwritten.pdf)

**LaTeX typeset version (PDF):** [coldatom_course_2_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/coldatom_course_2/coldatom_course_2_latex.pdf)

> Originally published on Zhihu (in Chinese): <https://zhuanlan.zhihu.com/p/449174690>

---

## Chap. 5　Fermi Liquid

## 1.1　Non-interacting Fermi Gas

$$
H=\sum_k(\epsilon_k-\mu)\hat c_k^\dagger\hat c_k,\qquad |FS\rangle=\prod_{k< k_F}c_k^\dagger|0\rangle\ \ \text{ (ground state)},\qquad \mu=\epsilon_{k_F}.
$$

Excited states:

1.  hole excitation: $c_k|FS\rangle$, $k< k_F$, $n_k:1\to0$, $E=-(\epsilon_k-\mu)=|\epsilon_k-\mu|$;

2.  particle excitation: $c_k^\dagger|FS\rangle$, $n_k:0\to1$, $E=\epsilon_k-\mu=|\epsilon_k-\mu|$.

![Figure 1](/posts/cold-atom-course-notes-2/fig_1.png)

*Labels: 动量分布 = momentum distribution, 基态 = ground state, 仍用此条件 = this condition is still used, 来定义 = to define.*

1⃝2⃝ are the generalized FL features. $Z$: the **quasi-particle residue**.

## 1.2　Quantized Conductance (Transport of FL)

![Figure 2](/posts/cold-atom-course-notes-2/fig_2.png)

*Labels: 考虑 = consider.*

Landauer–Büttiker formalism:

$$
I=\sum_{\underbrace{n}_{\text{tunneling channel index}}}\int\mathrm dE\,\underbrace{v(E)}_{\text{group velocity}}\,\underbrace{g(E)}_{\text{DOS}}\,\underbrace{\mathcal T_n(E)}_{\substack{\text{transmission}\\ \text{usually tuned to }\mathcal T=1}}\,\underbrace{\big[f(E,\mu_L)-f(E,\mu_R)\big]}_{\text{equilibrium occupation}},
$$

$$
v(E)=\frac1\hbar\frac{\partial E}{\partial k},\qquad g(E)=\frac{1}{2\pi\big(\frac{\partial E}{\partial k}\big)}\ \text{(1D)},\qquad f(E,\mu)=\begin{cases}1 & E<\mu\\ 0 & E>\mu\end{cases}
$$

Hence $v(E)g(E)=\frac1h$. With only 1 channel,

$$
I=\int_{\mu_R}^{\mu_L}\mathrm dE\,\frac1h=\frac{\Delta\mu}{h}\qquad\text{($\mu$ can be the electrochemical potential, so that $\Delta\mu=\Delta V$)}.
$$

> **[Conductance of one channel]**
> 
> $$G=\frac{I}{\Delta\mu}=\frac1h\qquad\text{(current per unit chemical-potential difference)}$$
>

## 1.3　Important Parameters of FL

1⃝ effective mass $\varepsilon_k=\frac{\hbar^2k^2}{2m^*}$; 2⃝ QP residue $Z$.

From these one obtains a series of properties related to the low-energy excitations of the FL:

$$
D(E_F)=\frac{Vk_Fm^*}{2\pi^2\hbar^2},\qquad C_V=\frac{Vk_B^2k_FTm^*}{3\hbar^2}.
$$

## 1.4　Categorization of Fermi Gas

1.  FL;

2.  ordered states (break certain symmetry): e.g. BCS pairing order; e.g. charge-density wave; e.g. spin-density wave;

3.  non-Fermi liquid: **everything other than 1⃝2⃝ falls here; no well-defined QP**.

## 1.5　Fermi Polaron

Introduce a single spin down into a spin-up polarized Fermi gas. The Hamiltonian is that of generic interacting fermions:

$$
\hat H=\sum_{k\sigma}\epsilon_{k\sigma}c_{k\sigma}^\dagger c_{k\sigma}+\frac gV\sum_{kk'q}c_{k+q\uparrow}^\dagger c_{-k+q\downarrow}^\dagger c_{-k'+q\downarrow}c_{k'+q\uparrow},
$$

$$
\text{renormalization condition}\quad \frac1g+\frac1V\sum_k\frac{1}{2\epsilon_k}=\frac{m}{4\pi\hbar^2a_s}.
$$

Here spin $\uparrow$ is in the thermodynamic limit, while spin $\downarrow$ is a single atom:

$$
\epsilon_{k\uparrow}=\epsilon_k-\mu,\qquad \epsilon_{k\downarrow}=\epsilon_k,\qquad \mu=\frac{\hbar^2k_F^2}{2m}.
$$

## 1.6　Trial Wave Function

Suppose the total momentum is $p$:

$$
{}|\Psi\rangle_p=\psi_0c_{p\downarrow}^\dagger|FS\rangle+\sum_{\substack{|k|>k_F\\ |q|< k_F}}\psi_{k,q}\,c_{p+q-k\downarrow}^\dagger\underbrace{c_{k\uparrow}^\dagger c_{q\uparrow}}_{\text{particle-hole pair excitation}}|FS\rangle,
$$

$|k|>k_F$: outside the FS; $|q|< k_F$: inside the FS. Normalization: $|\psi_0|^2+\sum_{kq}|\psi_{kq}|^2=1$. **Here we only consider exciting a single particle-hole pair, which is a reasonable approximation.**

The energy is

$$
\begin{aligned}
\mathcal E_p=\langle \Psi |H|\Psi\rangle_p&=\epsilon_p|\psi_0|^2+\sum_{kq}|\psi_{kq}|^2\underbrace{(\epsilon_{k,\uparrow}+\epsilon_{p+q-k,\downarrow}-\epsilon_{q,\uparrow})}_{E_{kq}(p)}\\
&\quad+\frac gV\Big(\sum_q|\psi_0|^2+\sum_{kk'q}\psi_{k'q}\psi_{kq}^*+\sum_{kq}(\psi_0^*\psi_{kq}+\psi_0\psi_{kq}^*)\Big).
\end{aligned}
$$

Minimization (variational method) $\Rightarrow$

$$
\begin{cases}
E_{kq}\psi_{kq}+\dfrac gV\chi_q=\mathcal E_p\psi_{kq} & \text{\textcircled{\scriptsize 1} (w.r.t. $\psi_{kq}^*$)}\\[8pt]
\epsilon_p\psi_0+\dfrac gV\sum_q\chi_q=\mathcal E_p\psi_0 & \text{\textcircled{\scriptsize 2} (w.r.t. $\psi_0^*$)}
\end{cases}
\qquad
\begin{cases}
E_{kq}(p)=\epsilon_{k\uparrow}+\epsilon_{p+q-k\downarrow}-\epsilon_{q\uparrow} & \text{\textcircled{\scriptsize 3}}\\[2pt]
\chi_q=\sum_k\psi_{kq}+\psi_0 & \text{\textcircled{\scriptsize 4}}
\end{cases}
$$

**Here $\mathcal E_p$ is the Lagrange multiplier for $\delta\big(|\psi_0|^2+\sum_{kq}|\psi_{kq}|^2\big)=0$.**

1⃝ $\Rightarrow\psi_{kq}=\frac gV\frac{\chi_q}{\mathcal E-E_{kq}(p)}$; substituting into 4⃝ $\Rightarrow$

$$
\chi_q=\psi_0+\chi_q\frac gV\sum_{k>k_F}\frac{1}{\mathcal E_p-E_{kq}(p)},
$$

$$
\Rightarrow\ \begin{cases}
\chi_q=\dfrac{\psi_0}{1-\frac gV\sum_{|k|>k_F}\frac{1}{\mathcal E_p-E_{kq}(p)}}\\[14pt]
\mathcal E_p=\epsilon_p+\dfrac gV\sum_{|q|< k_F}\dfrac{1}{1-\frac gV\sum_{|k|>k_F}\frac{1}{\mathcal E_p-E_{kq}(p)}}
\end{cases}
\quad\text{(substituting into \textcircled{\scriptsize 2} and eliminating $\psi_0$)}
$$

renormalization $\Rightarrow$ **a self-consistent equation**:

$$
\mathcal E_p=\epsilon_p+\frac1V\sum_{|q|< k_F}\frac{1}{\frac{m}{4\pi\hbar^2a_s}-\frac1V\sum_k\frac{1}{2\epsilon_k}-\frac1V\sum_{|k|>k_F}\frac{1}{\mathcal E_p-E_{kq}(p)}} .
$$

## 1.7　Self Energy

> **[Polaron self energy]**
> 
> $$\Sigma(\vec p,\omega)=\frac1V\sum_{|q|< k_F}\frac{1}{\frac{m}{4\pi\hbar^2a_s}-\frac1V\sum_k\frac{1}{2\epsilon_k}-\frac1V\sum_{|k|>k_F}\frac{1}{\omega-E_{kq}(p)}}$$
>

Replace $\mathcal E_p$ by $\omega$; the sum in the renormalization term does not use $|k|>k_F$. Then $\omega-\epsilon_p-\Sigma(\vec p,\omega)=0$ gives the excitation spectrum of the polaron, which contains all the interaction information of the FL.

## 1.8　Modified $m^*$

From $\frac{\partial\omega}{\partial p^2}=\frac{1}{2m^*}$ and $\omega-\epsilon_p-\Sigma(\vec p,\omega)=0$:

$$
\Rightarrow\ \frac{\partial\omega}{\partial p^2}-\frac{1}{2m}-\frac{\partial\Sigma}{\partial p^2}-\frac{\partial\Sigma}{\partial\omega}\frac{\partial\omega}{\partial p^2}=0
\ \Rightarrow\ \frac{\partial\omega}{\partial p^2}=\frac{\frac{1}{2m}+\big(\frac{\partial\Sigma}{\partial p^2}\big)_\omega}{1-\frac{\partial\Sigma}{\partial\omega}}=\frac{1}{2m^*},
$$

$$
\text{hence}\quad \frac{m^*}{m}=\frac{1-\frac{\partial\Sigma}{\partial\omega}}{1+\frac{\partial\Sigma}{\partial(p^2/2m)}} .
$$

## 1.9　Modified $Z$

Back to the trial wave function

$$
{}|\Psi\rangle_p=\underbrace{\psi_0c_{p\downarrow}^\dagger|FS\rangle}_{\text{does not change the FS (since the FS is made of }\uparrow\text{)}}+\sum_{\substack{k>k_F\\ q< k_F}}\psi_{kq}\,c_{p+q-k\downarrow}^\dagger\underbrace{c_{k\uparrow}^\dagger c_{q\uparrow}}_{\substack{\text{particle-hole pair}\\ \text{changes the }\uparrow\text{ FS}}}|FS\rangle,
$$

hence $Z=1-\sum_{kq}|\psi_{kq}|^2=|\psi_0|^2$ (by the normalization condition).

$$
\text{Define}\quad \Pi_q=\frac{1}{\frac{m}{4\pi\hbar^2a_s}-\frac1V\sum_k\frac{1}{2\epsilon_k}-\frac1V\sum_{|k|>k_F}\frac{1}{\omega-E_{kq}(p)}},
$$

so that the self-energy is

$$
\Sigma(p,\omega)=\frac1V\sum_{|q|< k_F}\Pi_q(p,\omega).
$$

From

$$
\psi_{kq}=\frac gV\frac{\chi_q}{\mathcal E-E_{kq}(p)},\quad \chi_q=\frac{\psi_0}{1-\frac gV\sum_{|k|>k_F}\frac{1}{\mathcal E-E_{kq}(p)}}\quad\Rightarrow\quad \psi_{kq}=\frac1V\frac{\Pi_q}{\omega-E_{kq}(p)}\psi_0 ,
$$

we get

$$
\frac{1}{|\psi_0|^2}=\frac1Z=\Big(1+\frac{1}{V^2}\sum_{\substack{k>k_F\\ q< k_F}}\frac{\Pi_q^2}{(\omega-E_{kq}(p))^2}\Big),
$$

$$
\frac{\partial\Pi_q^{-1}}{\partial\omega}=-\frac{1}{\Pi_q^2}\frac{\partial\Pi_q}{\partial\omega}=\frac1V\sum_{|k|>k_F}\frac{1}{(\omega-E_{kq}(p))^2},
$$

while

$$
\frac{1}{V^2}\sum_{\substack{k>k_F\\ q< k_F}}\frac{\Pi_q^2}{(\omega-E_{kq}(p))^2}=-\frac1V\sum_{q< k_F}\frac{\partial\Pi_q}{\partial\omega}=-\frac{\partial\Sigma(p,\omega)}{\partial\omega},
$$

hence $\frac1Z=\big(1-\frac{\partial}{\partial\omega}\Sigma(p,\omega)\big)$.

> **[Summary]**
> 
> $$\frac{m^*}{m}=\frac{1-\frac{\partial\Sigma}{\partial\omega}}{1+\frac{\partial\Sigma}{\partial(p^2/2m)}},\qquad \frac1Z=1-\frac{\partial}{\partial\omega}\Sigma(p,\omega)$$
>

## Chap. 6　Fermi Superfluid

Interacting fermions:

$$
\hat H=\sum_{k\sigma}(\epsilon_k-\mu)c_{k\sigma}^\dagger c_{k\sigma}+\frac gV\sum_{kk'q}c_{k+\frac q2\uparrow}^\dagger c_{-k+\frac q2\downarrow}^\dagger c_{-k'+\frac q2\downarrow}c_{k'+\frac q2\uparrow}
$$

## 2.1　Stability of FS

Consider pair excitations on top of $|0\rangle$ and of $|FS\rangle$.

#### 1⃝ Vacuum background ($\mu=0$): Cooper Problem

$$
{}|\Psi\rangle=\sum_k\psi_kc_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger|0\rangle,\qquad H|\Psi\rangle=E|\Psi\rangle\ \Rightarrow\ 2\epsilon_k\psi_k+\frac gV\sum_{k'}\psi_{k'}=E\psi_k
$$

$\Rightarrow$ self-consistent eqn.

$$
\frac1g=\frac1V\sum_k\frac{1}{E-2\epsilon_k},
$$

renormalization condition for $g$:

$$
\frac{m}{4\pi\hbar^2a_s}=\frac1V\sum_k\Big(\frac{1}{E-2\epsilon_k}+\frac{1}{2\epsilon_k}\Big)=f(E).
$$

**For $a_s>0$ one can solve for $E_b$: there is a bound state; but for $a_s<0$ there is no solution. Hence the vacuum is unstable for positive $a_s$.**

#### 2⃝ FS background

Just replace $\epsilon_k$ by $\epsilon_k-\mu$, with $\mu=E_F$:

$$
\frac{m}{4\pi\hbar^2a_s}=\frac1V\sum_k\Big(\frac{1}{E-2(\epsilon_k-\mu)}+\underbrace{\frac{1}{2\epsilon_k}}_{\text{from renormalization}}\Big)=g(E).
$$

**Completely unstable: whatever the value of $a_s$, there is always a more stable pair excitation** $\Rightarrow$ reconstruction of the GS.

## 2.2　BCS MF Hamiltonian

$$
gA^\dagger A=\langle gA^\dagger\rangle A+A^\dagger\langle gA\rangle+\underbrace{\big(gA^\dagger A-\langle gA^\dagger\rangle A-A^\dagger\langle gA\rangle\big)}_{=\,g(A^\dagger-\langle A^\dagger\rangle)(A-\langle A\rangle)-g\langle A^\dagger\rangle\langle A\rangle},
$$

Neglecting the fluctuation $g(A^\dagger-\langle A^\dagger\rangle)(\hat A-\langle \hat A\rangle)$, we get

$$
gA^\dagger A=\langle gA^\dagger\rangle A+A^\dagger\langle gA\rangle-\frac{\langle gA^\dagger\rangle\langle gA\rangle}{g}.
$$

**Consider zero c.o.m. momentum: $q=0$.**

$$
\begin{aligned}
\hat{\mathcal H}&=\sum_{k\sigma}(\epsilon_k-\mu)c_{k\sigma}^\dagger c_{k\sigma}+\frac gV\sum_{kk'q}c_{k+\frac q2\uparrow}^\dagger c_{-k+\frac q2\downarrow}^\dagger c_{-k'+\frac q2\downarrow}c_{k'+\frac q2\uparrow}\\
&=\sum_{k\sigma}(\epsilon_k-\mu)c_{k\sigma}^\dagger c_{k\sigma}+\frac gV\sum_{kk'}c_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger c_{-k'\downarrow}c_{k'\uparrow}\\
&=\sum_{k\sigma}(\epsilon_k-\mu)c_{k\sigma}^\dagger c_{k\sigma}+\frac gV\Big(\underbrace{\sum_kc_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger}_{A^\dagger}\Big)\Big(\underbrace{\sum_{k'}c_{-k'\downarrow}c_{k'\uparrow}}_{A}\Big).
\end{aligned}
$$

**Take $\Delta=-\frac gV\sum_k\langle c_{-k\downarrow}c_{k\uparrow}\rangle=\langle gA^\dagger\rangle$; $\Delta$ has a free phase factor, which we choose so that it is a positive real number.** Then

$$
\begin{aligned}
\hat H_{\rm BCS}&=\sum_{k\sigma}(\epsilon_k-\mu)c_{k\sigma}^\dagger c_{k\sigma}\ \underbrace{-\ \Delta\sum_kc_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger-\Delta\sum_kc_{-k\downarrow}c_{k\uparrow}-\frac{\Delta^2V}{g}}_{\text{MF Approx}}\\
&=\sum_k\Big[\begin{pmatrix}c_{k\uparrow}^\dagger & c_{-k\downarrow}\end{pmatrix}\begin{pmatrix}\epsilon_k-\mu & -\Delta\\ -\Delta & -(\epsilon_k-\mu)\end{pmatrix}\begin{pmatrix}c_{k\uparrow}\\ c_{-k\downarrow}^\dagger\end{pmatrix}+(\epsilon_k-\mu)\Big]-\frac{\Delta^2V}{g}\\
&=\sum_k\big[\mathcal E_k(\alpha_k^\dagger\alpha_k-\beta_k\beta_k^\dagger)+(\epsilon_k-\mu)\big]-\frac{\Delta^2V}{g}\\
&=\sum_k\big[\mathcal E_k(\alpha_k^\dagger\alpha_k+\beta_k^\dagger\beta_k)-(\mathcal E_k-\epsilon_k+\mu)\big]-\frac{\Delta^2V}{g}.
\end{aligned}
$$

> **[New spectrum and new quasi-particles (a unitary transformation here)]**
> 
> $$\mathcal E_k=\sqrt{(\epsilon_k-\mu)^2+\Delta^2},\qquad \begin{cases}\alpha_k=u_kc_{k\uparrow}-v_kc_{-k\downarrow}^\dagger\\ \beta_k^\dagger=v_kc_{k\uparrow}+u_kc_{-k\downarrow}^\dagger\end{cases}$$
> 
> $$u_k^2=\frac12\Big(1+\frac{\epsilon_k-\mu}{\mathcal E_k}\Big),\quad v_k^2=\frac12\Big(1-\frac{\epsilon_k-\mu}{\mathcal E_k}\Big)$$
>

$\alpha_k$ and $\beta_k$ still satisfy the fermionic anticommutation relations.

## 2.3　Diagonalization

#### 1⃝ New GS

$\alpha_k|BCS\rangle=0$, $\beta_k|BCS\rangle=0$, hence

$$
{}|BCS\rangle=\prod_k\big(\underbrace{u_k}_{\text{empty}}+\underbrace{v_kc_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger}_{\text{pairing}}\big)|0\rangle\qquad\text{{(superposition)}}.
$$

$$
\begin{aligned}
\alpha_k|BCS\rangle&=(u_kc_{k\uparrow}-v_kc_{-k\downarrow})\prod_k(u_k+v_kc_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger)|0\rangle
=(u_kc_{k\uparrow}-v_kc_{-k\downarrow})v_kc_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger|0\rangle\\
&=u_kv_k\underbrace{c_{k\uparrow}c_{k\uparrow}^\dagger}_{(1-c_{k\uparrow}^\dagger c_{k\uparrow})}c_{-k\downarrow}^\dagger|0\rangle-v_k^2c_{-k\downarrow}c_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger|0\rangle
=u_kv_kc_{-k\downarrow}^\dagger|0\rangle+v_k^2c_{k\uparrow}^\dagger|0\rangle .
\end{aligned}
$$

Momentum distribution: $n_{k\sigma}=|v_k|^2$.

#### 2⃝ Zero-point energy, gap function

$$
E_{\rm BCS}=\sum_k\big[(\epsilon_k-\mu)-\mathcal E_k\big]-\frac{\Delta^2V}{g},
$$

$$
\langle BCS|H_{\rm BCS}|BCS\rangle=E_{\rm BCS}\ \Rightarrow\ \Delta=-\frac gV\sum_kv_ku_k=-\frac gV\sum_k\frac{\Delta}{2\mathcal E_k}\;\Big(=-\frac gV\sum_k\frac{\Delta}{2\sqrt{(\epsilon_k-\mu)^2+\Delta^2}}\Big).
$$

This is solved self-consistently, but there is a divergence problem. Renormalization:

$$
\frac{m}{4\pi\hbar^2a_s}=\frac1g+\frac1V\sum_k\frac{1}{2\epsilon_k},
$$

$$
-\frac gV\sum_k\frac{1}{2\mathcal E_k}
=\frac{\overbrace{\frac1V\sum_k\Big(\frac{1}{2\mathcal E_k}-\frac{1}{2\epsilon_k}\Big)+\frac{m}{4\pi\hbar^2a_s}}^{=0}+\frac1V\sum_k\frac{1}{2\epsilon_k}-\frac{m}{4\pi\hbar^2a_s}}{\frac1V\sum_k\frac{1}{2\epsilon_k}-\frac{m}{4\pi\hbar^2a_s}}=1,
$$

hence

> **[Gap equation (used to determine $\Delta$)]**
> 
> $$-\frac{m}{4\pi\hbar^2a_s}=\frac1V\sum_k\Big(\frac{1}{2\mathcal E_k}-\frac{1}{2\epsilon_k}\Big)\quad\Big(\text{or }\frac{\partial E_{\rm BCS}}{\partial\Delta}=0\Big)$$
> 
> $$\Longrightarrow\ -\frac{m}{4\pi\hbar^2a_s}=\frac1V\sum_k\Big(\frac{1}{2\sqrt{(\epsilon_k-\mu)^2+\Delta^2}}-\frac{1}{2\epsilon_k}\Big)$$
>

#### 3⃝ Excitation spectrum

$$
\left.\begin{array}{l}\alpha_{k_0}^\dagger|BCS\rangle\\ \beta_{k_0}^\dagger|BCS\rangle\end{array}\right\}\Rightarrow\Delta E=\mathcal E_{k_0},\qquad \alpha_{k_0}^\dagger\beta_{k_0}^\dagger|BCS\rangle\Rightarrow\Delta E=2\mathcal E_{k_0}.
$$

When $\Delta\to0$,

$$
\begin{cases}
u_k^2=\frac12\Big(1+\frac{\epsilon_k-\mu}{\sqrt{(\epsilon_k-\mu)^2+\Delta^2}}\Big)\to\frac12\Big(1+\frac{\epsilon_k-\mu}{|\epsilon_k-\mu|}\Big)=\theta(\epsilon_k-\mu)\\[8pt]
v_k^2=\frac12\Big(1-\frac{\epsilon_k-\mu}{\sqrt{(\epsilon_k-\mu)^2+\Delta^2}}\Big)\to\frac12\Big(1-\frac{\epsilon_k-\mu}{|\epsilon_k-\mu|}\Big)=\theta(\mu-\epsilon_k)
\end{cases}
$$

$$
\begin{array}{lll}
\epsilon_k<\mu,\ k< k_F: & \alpha_k^\dagger=u_kc_{k\uparrow}^\dagger-v_kc_{-k\downarrow}\to c_{-k\downarrow}, & \text{hole excitation below the FS}\\
 & \beta_k^\dagger=v_kc_{k\uparrow}+u_kc_{-k\downarrow}^\dagger\to c_{k\uparrow}, & \\[4pt]
\epsilon_k>\mu,\ k>k_F: & \alpha_k^\dagger\to c_{k\uparrow}^\dagger,\quad \beta_k^\dagger\to c_{k\downarrow}^\dagger & \text{particle excitation above the FS}
\end{array}
$$

## 2.4　Physical Interpretation of BCS Pairing

![Figure 3](/posts/cold-atom-course-notes-2/fig_3.png)

Take $k\in FS$, so that $-k\in FS$. At $\Delta=0$ the four states in (a) are degenerate, because FL excitations at the FS are gapless (pairing in $k$-space). $\Rightarrow$ Introduce a coupling between the empty state & the pairing state (degenerate perturbation theory), **which produces a more stable ground state; the effect is most pronounced near the FS, but similar pairing also occurs away from the FS**.

## 2.5　BCS–BEC Crossover

The parameter is $-\frac{1}{k_Fa_s}$.

![Figure 4](/posts/cold-atom-course-notes-2/fig_4.png)

*Labels: 波包大小 = wave-packet size.*

positive $a_s\Rightarrow$ bound state: $E_b=-\frac{\hbar^2}{ma_s^2}\Rightarrow\mu=-\frac{\hbar^2}{2ma_s^2}$, a molecular boson of size $a_s$.

**BEC Limit**: $|a_s|\ll\frac{1}{k_F}$, $E_b\gg\frac{\hbar^2k_F^2}{2m}$ $\to$ loses its fermionic features, and BEC can occur.

negative $a_s\Rightarrow$ pairing in momentum space around the Fermi surface.

Rewrite the BCS w.f.

$$
{}|BCS\rangle\propto\prod_k\Big(1+\frac{v_k}{u_k}c_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger\Big)|0\rangle=\exp\Big\{\sum_k\frac{v_k}{u_k}c_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger\Big\}|0\rangle,\qquad \tilde g_k=\frac{v_k}{u_k}=\frac{\Delta}{\mathcal E_k+(\epsilon_k-\mu)} .
$$

Normalization factor $A=\sum_k|\tilde g_k|^2$, $g_k=\tilde g_k/\sqrt A$, so that $\sum_k|g_k|^2=1$. Define the creation operator of a paired fermion

$$
b^\dagger=\sum_kg_k\,c_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger .
$$

Cooper pair wave function:

$$
\psi(\vec r)=\frac{1}{\sqrt{(2\pi)^3}}\int\mathrm d^3k\,g_k\,e^{i\vec k\cdot\vec r}\qquad\text{(if $k\uparrow$ and $-k\downarrow$ are bound to each other in real space)}.
$$

To describe a BEC we need $[b,b^\dagger]\approx1$; actually

$$
[b,b^\dagger]=\sum_k|g_k|^2(1-n_{k\uparrow}-n_{-k\downarrow})
$$

So the condition for a bosonic operator to emerge is $n_{k\uparrow},n_{-k\downarrow}\to0$. **Then** $|\Psi\rangle\propto e^{\sqrt A\,b^\dagger}|0\rangle$ (the coherent state of a BEC). The above roughly describes the BCS–BEC crossover process and its conditions.

## 2.6　Chemical Potential & Gap Equation

These two results come from 2 self-consistent eqns.:

1.  gap equation: $-\dfrac{m}{4\pi\hbar^2a_s}=\dfrac1V\sum_k\Big(\dfrac{1}{2\mathcal E_k}-\dfrac{1}{2\epsilon_k}\Big)$;

2.  number equation: $N_\sigma=\sum_kn_{k\sigma}=\sum_k|v_k|^2$, $N_\uparrow=N_\downarrow=N$, hence

$$
\frac{k_F^3}{6\pi^2}=n=\frac{1}{2V}\sum_k\Big(1-\frac{\epsilon_k-\mu}{\mathcal E_k}\Big),\qquad E_F=\frac{\hbar^2k_F^2}{2m}.
$$

Side note (counting in the Fermi sphere): $N=\int\frac{\mathrm d\omega}{h^3}=$ $=\frac{4\pi}{(2\pi)^3}\frac{k_F^3}{3}=\frac{k_F^3}{6\pi^2}$.

## 2.7　Nondimensionalization for Numerical Solution

Let

$$
\begin{cases}\tilde k=k/k_F\\ \tilde\mu=\mu/E_F\\ \tilde\Delta=\Delta/E_F\end{cases}\qquad
\begin{array}{ll}
\text{gap}: & -\dfrac{m}{4\pi\hbar^2a_s}=\dfrac1V\sum_k\Big(\dfrac{1}{2\mathcal E_k}-\dfrac{1}{2\epsilon_k}\Big)\\[10pt]
 & \dfrac{1}{4\pi}\Big(-\dfrac{1}{k_Fa_s}\Big)=\displaystyle\int\frac{\mathrm d^3\tilde k}{(2\pi)^3}\Big(\frac{1}{\big((\tilde k^2-\tilde\mu)^2+\tilde\Delta^2\big)^{1/2}}-\frac{1}{\tilde k^2}\Big)\\[14pt]
\text{num}: & \dfrac{k_F^3}{6\pi^2}=\dfrac{1}{2V}\sum_k\Big(1-\dfrac{\epsilon_k-\mu}{\mathcal E_k}\Big)\\[10pt]
 & \dfrac{1}{6\pi^2}=\dfrac12\displaystyle\int\frac{\mathrm d^3\tilde k}{(2\pi)^3}\Big(1-\frac{\tilde k^2-\tilde\mu}{\big((\tilde k^2-\tilde\mu)^2+\tilde\Delta^2\big)^{1/2}}\Big)
\end{array}
$$

![Figure 5](/posts/cold-atom-course-notes-2/fig_5.png)

*Labels: 中间态 = intermediate state.*

## 2.8　BCS Limit

$\Delta\ll\mu$, $\mu\simeq E_F$, hence

> **[BCS limit]**
> 
> $$\Delta=\frac{8E_F}{e^2}\exp\Big(\frac{\pi}{2k_Fa_s}\Big)$$
>

Changes occur only within a range $\Delta$ around the FS.

## 2.9　BEC Limit

Here spin-$\uparrow$ & $\downarrow$ fermions form bound pairs. When $\mu<0$ and $|\mu|\gg\Delta$, we have $|\epsilon_k-\mu|\ge-\mu\gg\Delta$ (**as can be seen from the asymptote**).

#### 1⃝ Zeroth order of $\Delta$ recovers the 2-body bound state gap equation

$$
-\frac{m}{4\pi\hbar^2a_s}=\sum_k\Big(\frac{1}{2(\epsilon_k-\mu)}-\frac{1}{2\epsilon_k}\Big),\qquad \mathcal E_k\to\epsilon_k-\mu\ \Rightarrow\ \begin{cases}v_k^2\simeq0\\ n_{k\sigma}\simeq0\end{cases}
$$

So here we can have $[b,b^\dagger]=\sum|g_k|^2=1$: **it really is a boson**. Setting $2\mu=E_b$ gives $\frac{\mu}{E_F}=-\big(\frac{1}{k_Fa_s}\big)^2$.

$$
\tilde g_k=\frac{v_k}{u_k}=\frac{\Delta}{\mathcal E_k+(\epsilon_k-\mu)}\approx\frac{\Delta}{2(\epsilon_k-\mu)}\approx\frac{\Delta}{-2\mu}\big(1-k^2a_s^2\big)
$$

**The spread in $k$ space is $\frac{1}{a_s}$, hence the real-space size is $\sim a_s$.**

#### 2⃝ First-order correction in $\Delta$

**This reflects the interaction between molecules, hence BEC.** The number eqn. $\frac{k_F^3}{6\pi^2}=n=\frac{1}{2V}\sum_k\Big(1-\frac{\epsilon_k-\mu}{\sqrt{\Delta^2+(\epsilon_k-\mu)^2}}\Big)$ gives

$$
\frac{16}{3\pi}=\Big(\frac{\Delta}{E_F}\Big)^2\sqrt{\frac{E_F}{-\mu}},\qquad\text{substituting }\frac{\mu}{E_F}=-\frac{1}{(k_Fa_s)^2}\text{ gives}\quad \Delta=4E_F/\sqrt{3\pi k_Fa_s}.
$$

So the BEC limit indeed exists: $\frac{\Delta}{-\mu}\sim(k_Fa_s)^{3/2}\ll1$.

Gap eqn. at 1st order in $\Delta$:

$$
-\frac{\pi}{4k_Fa_s}=-\frac\pi4\sqrt{\frac{-\mu}{E_F}}-\frac{\sqrt{-\mu/E_F}\,\pi}{64}\Big(\frac{\Delta}{-\mu}\Big)^2 .
$$

1st correction of $\mu$:

$$
\frac{\mu}{E_F}=-\frac{1}{(k_Fa_s)^2}\Big(1-\frac18\Big(\frac{\Delta}{-\mu}\Big)^2\Big)=-\frac{1}{(k_Fa_s)^2}+\frac{2k_Fa_s}{3\pi}.
$$

Chemical potential of a molecule:

$$
\mu_m=2\mu=-\frac{\hbar^2}{ma_s^2}+\underbrace{\frac{4\pi\hbar^2\overbrace{(2a_s)}^{\text{intermolecular scattering length}}}{\underbrace{(2m)}_{\text{molecular mass}}}n_m}_{\text{interaction}}
$$

$\Downarrow$ The MF method of BEC gives $\Rightarrow\mu=Un_0$, $U=\frac{4\pi\hbar^2a_s}{m}$. This gives the scattering length of the two-body interaction between the bosonic pairs as $2a_s=a_m$; an exact 4-body treatment $\Rightarrow a_m=0.6a_s$; in any case $a_m\sim a_s$. It also shows that a hard-core-like bosonic pair has a real-space size of $a_s$.

> **[Summary (BEC limit)]**
>
> The spread of $\tilde g_k$ in $k$ space is $\sim1/a_s\Rightarrow$ real space size $a_s$;  
> zeroth order $\to\mu\approx\frac12E_b=-\frac{\hbar^2}{2ma_s^2}$;  
> 1st order $\to$ num eqn. $\to\Delta\propto\frac{1}{\sqrt{k_Fa_s}}$; gap eqn $\to\mu=\frac12E_b+Un_m\to a_m\sim a_s\to$ real space size $a_s$.

## 2.10　Excitation & Superfluidity

![Figure 6](/posts/cold-atom-course-notes-2/fig_6.png)

*Labels: 对应 = corresponds to.*

## 2.11　2 Types of Low-E Excitation

#### 1⃝ Fermionic

These are $\alpha_k^\dagger$ and $\beta_k^\dagger$, whose dispersion is determined by $\mathcal E_k$.

![Figure 7](/posts/cold-atom-course-notes-2/fig_7.png)

(iii) intermediate regime:

![Figure 8](/posts/cold-atom-course-notes-2/fig_8.png)

*Labels: 当 = when, 变大，粒子数有变多趋势， = grows (the particle number tends to increase), 从而 = hence, 最终 = eventually, 负数 = negative.*

#### 2⃝ Bosonic Mode

This is the phonon mode of the diatomic molecules. It is easy to understand in the BEC, since there are molecules in real space; in the BCS case the corresponding phonon mode comes from the c.o.M. momentum, but $H_{\rm BCS}$ is considered at $p_{\rm c.o.M}=0$, so one solves it with the random phase approximation (RPA). Conclusion: the sound velocity of the phonon mode is larger in BCS than in BEC.

Hence the fermionic mode dominates in BCS (lower in energy), while the bosonic mode dominates in BEC (the fermionic gap is large).

## 2.12　Intermediate Regime

Complicated!

1.  non-perturbative when $|a_s|$ is large;

2.  one has to deal with the bosonic & fermionic modes at the same time.

## Chap. 7　Non-interacting Band

## 3.1　Band Theory

### 1D Lattice

Discrete translational symmetry couples different $k$: $V(x)=V(x+R)\Rightarrow$ e.g.

$$
V(x)=V_0\cos^2(k_0x)=\frac{V_0}{4}\big[e^{-2ik_0x}+e^{2ik_0x}+2\big],
$$

so $Ve^{ikx}\to e^{i(k\pm2k_0)x}$: $|k\rangle$ couples to $|k\pm 2nk_0\rangle$. The states in $\pm[(2n-1)k_0,(2n+1)k_0]$ can be folded into the same 1BZ $[-k_0,k_0]$, so that coupled states have the same $k$ but different energies $\Rightarrow$ **labeled by the band index $m$**. The sub-block of the Hamiltonian for one $k$:

$$
\begin{pmatrix}
\ddots & \ddots & & \\
\ddots & \frac{\hbar^2(k+n2k_0)^2}{2m} & \frac{V_0}{4} & \\
 & \frac{V_0}{4} & \ddots & \ddots\\
 & & \ddots & \ddots
\end{pmatrix}
\ \longrightarrow\ \text{diagonalize, labeled by $k$, $m$: for $n(k)$, the $m$-th eigenstate}
$$

(Diagonal elements: free-electron energies; off-diagonal elements $\frac{V_0}{4}$: couplings.) Hence

$$
\psi_k^m(x)=\frac{1}{\sqrt L}\sum_nu_n^m(k)\,e^{i(k+n2k_0)x}\qquad\text{(new eigenstates: Bloch wave functions)}.
$$

The correction is large at the BZ boundary; degenerate perturbation theory $\Rightarrow$ band repulsion & band gap.

### Classification of Insulators

$$
\text{Insulator: has a charge gap}\ \begin{cases}
\text{Band Insulator}\ \begin{cases}\text{topological}\\ \text{topological trivial}\end{cases}\quad\text{{(determined by the topology of the filled bands)}}\\[10pt]
\text{Mott Insulator}\ \Rightarrow\ \text{interaction}
\end{cases}
$$

### Higher dimensional

1⃝ Indirect band gap; 2⃝ Van Hove singularity inside a band (local max/min, saddle point).

### Wannier Wave function

$$
w_m(x-x_i)=\frac{1}{\sqrt{N_s}}\sum_ke^{-ikx_i}\psi_k^m(x),\qquad x_i=(2i+1)\pi/2k_0\ \text{labels the site index}.
$$

Wannier wave functions can be used to construct the wave functions:

$$
\psi_k^m(x)=\frac{1}{\sqrt{N_s}}\sum_ie^{ikx_i}w_m(x-x_i).
$$

The Wannier w.f. form an orthonormal, complete single-particle basis:

$$
\int w_m^*(x-x_i)\,w_{m'}(x-x_j)\,\mathrm dx=\delta_{mm'}\delta_{ij}.
$$

### Maximally Localized Wannier w.f. (TB Model)

Since $\tilde\psi_k^m(x)=e^{i\theta_m(k)}\psi_k^m(x)$, $\theta_m(k_0)=\theta_m(-k_0)$ (there is a momentum-dependent phase d.o.f.), one can choose $\theta_m(k)$ s.t. $\tilde\psi_k^m(x)$ is maximally localized (the result requires $\theta_m(k)$ to be uniform in $k$-space).

### TB Model

Field operator $\hat\psi(\vec r)=\sum_{m,R_i}\hat b_{m,i}\,w_m(\vec r-\vec R_i)$. The general 2nd-quantized Hamiltonian is

$$
\hat H=\int\mathrm d^3r\,\hat\psi^\dagger(\vec r)\Big[-\frac{\hbar^2}{2m}\nabla^2+U(\vec r)\Big]\hat\psi(\vec r)+\frac12\int\mathrm d^3r_1\mathrm d^3r_2\,\hat\psi^\dagger(\vec r_1)\hat\psi^\dagger(\vec r_2)V(\vec r_1,\vec r_2)\hat\psi(\vec r_2)\hat\psi(\vec r_1).
$$

Hence the general lattice model gives

$$
\hat H=-\sum_{ijm}J_{ij}^m\,b_{m,i}^\dagger b_{m,j}+\frac12U_{iji'j'}^{mnm'n'}\sum_{\substack{mnm'n'\\ iji'j'}}b_{m,i}^\dagger b_{m',i'}^\dagger b_{n,j}b_{n',j'}-\mu\sum_{i,m}b_{m,i}^\dagger b_{m,i},
$$

where $J_{ij}^m$ accounts for inter-site hopping and $\mu$ for the onsite potential.

Simplifications: ignore the band index (single-band model); since $w_m$ is chosen maximally localized, one may keep only the n.n. $J$ and only the onsite interaction. This turns it into the Hubbard model:

> **[Hubbard model]**
> 
> $$H=-J\sum_{\langle ij\rangle,\sigma}c_{i\sigma}^\dagger c_{j\sigma}+U\sum_in_{i\uparrow}n_{i\downarrow}-\mu\sum_{i\sigma}n_{i\sigma}$$
>

Neglecting $U$ gives the TB band model. Further, one can introduce the Fourier transformation

$$
b_i=\frac{1}{\sqrt{N_s}}\sum_kb_ke^{ik\cdot r_i},\qquad k\in1\text{BZ}.
$$

For a cubic lattice, this gives

$$
-J\sum_{\langle ij\rangle}b_i^\dagger b_j=-2J\sum_k\big[\cos(\vec k\cdot\hat x)+\cos(\vec k\cdot\hat y)+\cos(\vec k\cdot\hat z)\big]b_k^\dagger b_k .
$$

## 3.2　Dirac Semimetal

### HoneyComb Lattice

A unit cell contains an A and a B site.

![Figure 9](/posts/cold-atom-course-notes-2/fig_9.png)

*Labels: 两个 = two, 在 = at, 处相接（示意） = touch at this point (schematic).*

$$
\vec a_1=(0,\sqrt3)a,\quad \vec a_2=\Big(\frac32,-\frac{\sqrt3}{2}\Big)a,\quad \Big(\vec a_3=\Big(-\frac32,-\frac{\sqrt3}{2}\Big)a\Big)
$$

$$
\longrightarrow\ \text{reciprocal lattice}\quad \vec b_1=\frac{2\pi}{a}\Big(\frac13,\frac{1}{\sqrt3}\Big),\quad \vec b_2=\frac{2\pi}{a}\Big(\frac23,0\Big).
$$

Take the 1BZ as shown in (b), with $\vec K=\frac{2\pi}{a}\big(0,\frac{2}{3\sqrt3}\big)$ and $\vec K'=\frac{2\pi}{a}\big(0,-\frac{2}{3\sqrt3}\big)$ (we will later find that $K$ and $K'$ are Dirac points).

$$
\hat H=-J_1\sum_{\langle ij\rangle}\big(c_{B,j}^\dagger c_{A,i}+\text{h.c.}\big)\ \Big\downarrow\ \text{written as a Bloch Hamiltonian}
$$

![Figure 10](/posts/cold-atom-course-notes-2/fig_10.png)

$$
\hat H=\sum_k\begin{pmatrix}c_A^\dagger(k) & c_B^\dagger(k)\end{pmatrix}\hat H(\vec k)\begin{pmatrix}c_A(k)\\ c_B(k)\end{pmatrix},\qquad
\hat H(\vec k)=-J_1\begin{pmatrix}0 & 1+e^{i\vec k\cdot\vec a_3}+e^{-i\vec k\cdot\vec a_2}\\ 1+e^{-i\vec k\cdot\vec a_3}+e^{i\vec k\cdot\vec a_2} & 0\end{pmatrix}.
$$

The lower-left element corresponds to $c_B^\dagger c_A$ (from A $\to$ B): 1⃝ $1$: the same unit cell; 2⃝ $e^{i\vec k\cdot\vec a_2}$: the next unit cell in the $\vec a_2$ direction; 3⃝ $e^{-i\vec k\cdot\vec a_3}$: the next unit cell in the $-\vec a_3$ direction. Note: $e^{i\vec k\cdot(\text{hopping direction})}$.

$\hat H(k)$ can then be written as $H(k)=\vec B(\vec k)\cdot\vec\sigma$ $\Rightarrow$ the corresponding eigenvalues are $\pm|\vec B(\vec k)|$. Here $B_z=0$,

$$
B_x=-J_1\big(1+\cos(\vec k\cdot\vec a_3)+\cos(\vec k\cdot\vec a_2)\big),\qquad B_y=J_1\big(\sin(\vec k\cdot\vec a_3)-\sin(\vec k\cdot\vec a_2)\big).
$$

We find $|\vec B(\vec K)|=|\vec B(\vec K')|=0\Rightarrow$ Dirac point $\Rightarrow$ Dirac semimetal.

### Stability of Dirac Point

Introduce perturbations: 1⃝ next-nearest neighbors (no phase); 2⃝ changes of the hopping strength; 3⃝ next-next-nearest neighbors.

$$
H(k)=\begin{pmatrix}\Lambda_1 & 1+\Lambda_2e^{i\vec k\cdot\vec a_2}+\Lambda_2e^{-i\vec k\cdot\vec a_2}+\Lambda_3\\ 1+\Lambda_2^*e^{-i\vec k\cdot\vec a_2}+\Lambda_2^*e^{i\vec k\cdot\vec a_2}+\Lambda_3^* & \Lambda_1\end{pmatrix}
$$

This only shifts the positions of the Dirac points; it does not make them disappear.

### Equation for Dirac/Weyl Points

If $B_z=0$, for a 2D system

$$
\begin{cases}B_x(k_x,k_y)=0\\ B_y(k_x,k_y)=0\end{cases}\Rightarrow\ \text{2 eqns, 2 variables: generically always solvable}
$$

(No solution corresponds to $K$ and $K'$ merging $\Rightarrow$ an ordinary insulator.) If $B_z\neq0$, for a 2D system $\Rightarrow$ 3 eqns, 2 variables: generically no solution; if $B_z\neq0$, for a 3D system there is always a solution $\Rightarrow$ Weyl point & Weyl semimetal.

### Topology in Dirac Semimetal

Consider the topological classification of a map: a loop around the $K$ point, $q=k-K\longrightarrow\hat B(k)=\frac{\vec B(k)}{|\vec B(k)|}$.

![Figure 11](/posts/cold-atom-course-notes-2/fig_11.png)

In general this is $S^1\to S^2$, and $\pi_1(S^2)$ is trivial; but $B_z=0$, so it is $\pi_1(S^1)=\mathbb Z$, which can be classified by the winding number. Loops around $K$ and $K'$ have opposite winding numbers.

### Why a Nonzero Winding Number (Topological Invariant)?

Because at the $K$ and $K'$ points $|\vec B(K)|=|\vec B(K')|=0$, so $\hat B(k)$ is not well-defined. This is similar to a vortex, where $n\to0$ at the core and hence the phase is not well-defined. Both are topological defects; when a map-not-well-defined point crosses the boundary of the $S^1$ (preimage) under consideration, there is a **discontinuous change of the topological number**.

In a Weyl semimetal one can enclose the Weyl point (or a region of the system) with an $S^2$: on the $S^2$, the $k$ points $\longrightarrow\hat B(k)=\vec B(k)/|\vec B(k)|\in S^2$. Here $B_z=0$ is not needed; $\pi_2(S^2)=\mathbb Z$ corresponds to the Chern number. **Its real-space counterpart is the monopole (magnetic monopole).**

### Symmetry Protection of $B_z(k)=0$

The n.n.-hopping honeycomb lattice has inversion symmetry (A$\leftrightarrow$B) and TRS.

#### 1⃝ IS (A$\leftrightarrow$B) ($k\to-k$ for the Bloch Hamiltonian)

The Bloch Hamiltonian then transforms as

$$
H(k)\to\underbrace{\sigma_x}_{\text{swaps A and B}}\hat H(-k)\sigma_x=\hat H(k)\qquad\text{{(the system is invariant under inversion)}},
$$

$$
\text{hence}\quad \begin{array}{ll} B_x(k)=B_x(-k) & \sigma_x\sigma_x\sigma_x=\sigma_x\\ B_y(k)=-B_y(-k) & \sigma_x\sigma_y\sigma_x=-\sigma_y\\ B_z(k)=-B_z(-k) & \sigma_x\sigma_z\sigma_x=-\sigma_z\end{array}
$$

#### 2⃝ TRS ($k\to-k$ in $H(k)$) plus complex conjugation

$$
\mathcal T\hat H(-k)\mathcal T^{-1}=\hat H(k),\qquad\text{hence}\quad \begin{array}{ll} B_x(k)=B_x(-k) & \mathcal T\sigma_x\mathcal T^{-1}=\sigma_x\\ B_y(k)=-B_y(-k) & \mathcal T\sigma_y\mathcal T^{-1}=-\sigma_y\\ B_z(k)=B_z(-k) & \mathcal T\sigma_z\mathcal T^{-1}=\sigma_z\end{array}
$$

> **[Symmetry protection]**
>
> Hence IS + TRS $\Rightarrow B_z=0$.

## 3.3　Topological Band Insulator

**The topological defects above concerned the topology of maps from an $S^{d-1}$ in the BZ (such as a boundary) to the wave-function space;** now we consider maps from the entire BZ $\to$ wave-function space.

### 1D: SSH

![Figure 12](/posts/cold-atom-course-notes-2/fig_12.png)

$$
\begin{align}
\hat H&=-J_1\Big(\sum_i\hat c_{A,i}^\dagger\hat c_{B,i}+\text{h.c.}\Big)-J_2\Big(\sum_i\hat c_{A,i+1}^\dagger\hat c_{B,i}+\text{h.c.}\Big). \qquad(7.45)
\end{align}
$$

This Hamiltonian can be written in the momentum space as

$$
\begin{align}
\hat H&=\sum_k\big(\hat c_A^\dagger(k),\hat c_B^\dagger(k)\big)H(k)\begin{pmatrix}\hat c_A(k)\\ \hat c_B(k)\end{pmatrix}, \qquad(7.46)
\end{align}
$$

where the matrix is given by

$$
\begin{align}
H(k)&=\begin{pmatrix}0 & J_1+J_2e^{-ika}\\ J_1+J_2e^{ika} & 0\end{pmatrix}. \qquad(7.47)
\end{align}
$$

Because of symmetry protection (IS + TRS), $B_z=0$, so $\text{BZ}\cong S^1\longrightarrow\hat B(k)\in S^1$ (the equator of the Bloch sphere), which has the nontrivial topological classification $\pi_1(S^1)=\mathbb Z$. **Note that here we start to regard the entire BZ as a manifold.** Specifically, we give a concrete form of the map

$$
w=\frac1\pi\int_{-\pi}^{\pi}\mathrm dk\,\hat B_x(k)\,\partial_k\hat B_y(k) ,
$$

This is the winding number; it changes only when the system undergoes a "discontinuous" topological phase transition. Concretely, at $J_1=J_2$ the gap closes, and there is one gapless point in the BZ $\Rightarrow$ corresponding to $|\vec B(k)|=0$, i.e. a **topological defect** (because $\hat B(k)$ is not well-defined). Since $B_z=0$ involves symmetry protection $\Rightarrow$ SPT (symmetry-protected topological phase).

### 2D: Haldane Model

(Haldane only breaks TRS)

- Introduce next-nearest-neighbor hopping with a phase $\hookrightarrow$ breaks TRS, respects IS;

- Introduce different potentials on the A and B sites $\hookrightarrow$ breaks IS, respects TRS.

> **[Haldane model]**
> 
> $$H=-J_1\sum_{\langle ij\rangle}\big(\hat c_{B,j}^\dagger\hat c_{A,i}+\text{h.c.}\big)+J_2\sum_{\langle \langle ij\rangle\rangle}\big(e^{-i\phi}\hat c_{A,j}^\dagger\hat c_{A,i}+e^{i\phi}\hat c_{B,j}^\dagger\hat c_{B,i}+\text{h.c.}\big) +M\sum_i\big(\hat c_{A,i}^\dagger\hat c_{A,i}-\hat c_{B,i}^\dagger\hat c_{B,i}\big)$$
>

#### How to Break TRS While Preserving IS

![Figure 13](/posts/cold-atom-course-notes-2/fig_13.png)

*Labels: 的 = of, 对应 = corresponds to.*

### Chern Insulator & Chern number

$$
\text{Now}\quad \left.\begin{array}{l}B_x=-J_1\big(1+\cos(\vec k\cdot\vec a_3)+\cos(\vec k\cdot\vec a_2)\big)\\ B_y=J_1\big(\sin(\vec k\cdot\vec a_3)-\sin(\vec k\cdot\vec a_2)\big)\end{array}\right\}\text{unchanged},\qquad B_z=M+2J_2\sin\phi\sum_\alpha\sin(\vec k\cdot\vec a_\alpha).
$$

Now $\text{BZ}\cong T^2\longrightarrow\hat B(k)=\frac{\vec B(k)}{|\vec B(k)|}\in S^2$, which corresponds to $\pi_2(S^2)=\mathbb Z$ (Chern number). Here $T^2$ can be treated as $S^2$; the homotopy group is the same.

> **[The same definition of the Chern number]**
> 
> $$\mathcal C=\frac{1}{2\pi}\int_{\rm BZ}\mathrm d^2k\,\Omega(k),\qquad \Omega(k)=\underbrace{\frac12\Big(\frac{\partial\hat B}{\partial k_x}\times\frac{\partial\hat B}{\partial k_y}\Big)\cdot\hat B}_{\text{Berry Curvature}}$$
>

In general a Chern number refers to a specific band. Here we have a 2-band model, so $\mathcal C$ is the Chern number of the band associated with the direction parallel to $\hat B$, and the antiparallel one has $-\mathcal C$.

### Nonzero Chern Number

This requires $\text{BZ}\to S^2$ to wrap $S^2$ once (or once in reverse). For the Haldane model, there's a shortcut: the map must reach both the North Pole & the South Pole (**the shortcut is that this is, surprisingly, a necessary and sufficient condition**):

$$
B_x=B_y=0\ \Rightarrow\ \text{{recall the honeycomb: only possible at $K$ \& $K'$}},
$$

so one of $K$ and $K'$ must map to N and the other to S, hence $B_z(K)B_z(K')<0$, hence

> **[Condition for the Haldane topological phase]**
> 
> $$-3\sqrt3\,|J_2\sin\phi|< M<3\sqrt3\,|J_2\sin\phi|$$
>

This gives the phase diagram distinguished by the Chern number (of the upper band):

![Figure 14](/posts/cold-atom-course-notes-2/fig_14.png)

*Labels: 仅 = only, 没有拓扑效应 = no topological effect, 也能得到 = can also be obtained, 在 = at, 线上 = on the line.*

Here the gap closing corresponding to the topological phase transition is also due to $|\vec B(k)|=0$.

### Summary & Real Space Counterpart

.

; Semimetal; Topological insulator.

Mapping; From a surface $S_{d-1}$ in BZ to BWF space; From entire BZ $T_d$ to BWF space.

Homotopy group; $\Pi_{d-1}(\mathcal M)$; $\Pi_d(\mathcal M)$.

Examples in 1D; —; $\Pi_1(S^1)$: SSH model (winding number).

Examples in 2D; $\Pi_1(S^1)$: Dirac semimetal (winding number); $\Pi_2(S^2)$: Haldane model (Chern number).

Examples in 3D; $\Pi_2(S^2)$: Weyl semimetal (Chern number); —.

.

Chap. 4 considered maps from real space $\Sigma\to$ phase:

$$
\partial\Sigma\ \text{topological defect}\begin{cases}\pi_1(S^1)\ \text{corresponds to vortices}\\ \pi_2(S^2)\ \text{corresponds to monopoles}\end{cases}\qquad \Sigma:\ \pi_2(S^2)\ \text{corresponds to skyrmions}
$$

Here $\Sigma=\mathbb R^2$ is not a closed surface; we pinch $\infty$ into a single point (compactify), which amounts to imposing a boundary condition.

## 3.4　Periodically Driven Lattice

(The goal is to realize the Haldane model in cold-atom systems)

### 1D Lattice + Motion $f(t)$ = Adding an EM Field

$$
H=\frac{p_x^2}{2m}+V\cos^2\big(k(x+f(t))\big)
$$

Introduce the co-moving frame $\begin{cases}t'\equiv t\\ x'\equiv x+f(t)\end{cases}$ (this is a time-dependent coordinate transformation, so going TDSE $\to$ TISE brings a correction):

$$
i\hbar\frac{\partial}{\partial t}=i\hbar\frac{\partial}{\partial t'}+i\hbar\frac{\partial}{\partial x'}\frac{\partial x'}{\partial t}=i\hbar\frac{\partial}{\partial t'}-p_x\cdot f'(t),
$$

hence

$$
i\hbar\frac{\partial}{\partial t'}\psi(x',t')=\big[H+p_xf'(t)\big]\psi(x',t')=H'\psi(x',t'),\qquad
H'=\frac{1}{2m}\big(\underbrace{-i\hbar\partial_{x'}+mf'(t)}_{\text{viewed as }p_x-A_x}\big)^2+V\cos^2(kx').
$$

So a lattice moving as $f(t)$ can be viewed as adding an electromagnetic field.

### Realizing Haldane Model — Vibrating Honeycomb

A vibrating honeycomb means introducing an EM field into the honeycomb lattice. But Haldane / HoneyComb are TB models.

**Peierls Substitution** — EM field in TB Model:

$$
H=\frac{(\vec p-\vec A(t))^2}{2m}+V(x,y)\ \longrightarrow\ H_{\rm TB}=-J\sum_{\langle ij\rangle}e^{i\vec A(t)\cdot\vec r_{ij}}c_i^\dagger c_j .
$$

But now $\phi$ is time-dependent, whereas we want it time-independent.

### Floquet Problem (with Discrete Time-Translation Symmetry)

$\hat H(t)=\hat H(t+T)$. The time-evolution operator is

$$
{}|\psi(t)\rangle=\hat U(t)|\psi(0)\rangle,\qquad \hat U(t)=\hat{\mathcal T}e^{-\frac i\hbar\int_0^t\mathrm dt'H(t')} .
$$

We want an equivalent time-independent Hamiltonian $\Rightarrow$ the Floquet Hamiltonian:

$$
\hat U(T)=\hat{\mathcal T}e^{-\frac i\hbar\int_0^T\mathrm dt'H(t')}=e^{-iH_{\rm eff}T/\hbar}\qquad\text{({$T$ is the period})}.
$$

Then $H_{\rm eff}$ can be used as the Hamiltonian (observing only at times $t=nT$). To avoid losing too much information, we require $\omega\gg$ typical energy (e.g. band width $W$). One can expand in $n\omega$ (period $T$):

$$
H(t)=\sum_nH_ne^{in\omega t},\qquad H_{\rm eff}=H_0+\sum_n\frac{[H_n,H_{-n}]}{n\hbar\omega}+\underbrace{\cdots}_{\text{higher-order perturbation}}
$$

2nd-order perturbation: $\frac{H_nH_{-n}}{n\hbar\omega}$ (absorb $n$ photons, then emit) and $\frac{H_{-n}H_n}{-n\hbar\omega}$ (emit $n$ photons, then absorb).

For the Haldane model, circularly polarized driving should be applied. Constraint:

$$
\text{Band Width}\sim J\ll\omega\ll E_g\sim\text{Band Gap}
$$

This is hard to achieve in ordinary materials, but controllable in optical lattices.

## References

1.  翟荟. 冷原子物理（课程）. 清华大学高等研究院, 2021 年秋季学期.

2.  Hui Zhai. *Ultracold Atomic Physics*. Cambridge University Press, 2021.
