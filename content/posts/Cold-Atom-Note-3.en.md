---
title: "😁Cold Atom Physics Note (3) | Interacting Fermion Systems"
date: 2021-12-06T09:46:52+08:00
draft: false
math: true
tags: ["Cold Atoms", "AMO Physics", "Condensed Matter", "Handwritten Notes"]
categories: ["Physics Notes"]
---

Continuing my notes from Prof. Hui Zhai's **Cold Atom Physics** course. This installment is the third part of the notes: interacting fermion systems.

<!--more-->

Fermion systems differ from boson systems because the wave function is antisymmetric under exchange. Based on whether the momentum distribution of an interacting Fermi system is discontinuous, whether the low-energy excitations are gapped, and whether the ground state is an Ordered State with a corresponding order parameter, Fermi systems can be divided into three classes:

1. Fermi Liquid

2. BCS state

3. Non-Fermi liquid (note: **not being a Fermi liquid does not necessarily make it a non-Fermi liquid**)

This chapter mainly covers: Fermi Liquid, BCS, and the BCS-BEC Crossing. And once again I can't help but sigh that [IAS classroom] + [first class of the afternoon] is just **way too sleep-inducing**; classmates who took the course will notice my notes simply skip a whole Chapter, because I slept straight through it (not really)

The previous two parts are linked here～ Friends who want to discuss, or **experts kind enough to point out my mistakes**, please don't hesitate to share your insights!!!

[Cold Atom Physics Note (1) | Single-Atom Spectra & the Two-Body Problem]({{< relref "/posts/Cold-Atom-Note-1.md" >}})

[Cold Atom Physics Note (2) | Interacting Boson Systems]({{< relref "/posts/Cold-Atom-Note-2.md" >}})

**Handwritten original (PDF):** [coldatom_03_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/coldatom_03/coldatom_03_handwritten.pdf)

**LaTeX typeset version (PDF):** [coldatom_03_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/coldatom_03/coldatom_03_latex.pdf)

> Originally published on Zhihu (in Chinese): <https://zhuanlan.zhihu.com/p/441667308>

---

## 1　Fermi Liquid

2021-11-08

**Free fermions.**

$$
{}|\mathrm{FS}\rangle=\prod_{k< k_F}\hat c_k^\dagger|0\rangle
$$

![Figure 1](/posts/cold-atom-note-3/fig_1.png)

$$
\hat H=\sum_k(\varepsilon_k-\mu)\hat c_k^\dagger\hat c_k,\qquad \varepsilon_F=\mu=\frac{\hbar^2k_F^2}{2m}.
$$

**Excitations:**

1.  $k< k_F$, $\hat c_k|\mathrm{FS}\rangle$: hole, $n_k:1\to0$, $E=-(\varepsilon_k-\mu)=|\varepsilon_k-\mu|$;

2.  $k>k_F$, $\hat c_k^\dagger|\mathrm{FS}\rangle$: particle, $n_k:0\to1$, $E=|\varepsilon_k-\mu|$.

![Figure 2](/posts/cold-atom-note-3/fig_2.png)

Two features, both occurring at the same $k_F$:

1.  discontinuity of the momentum distribution (GS);

2.  gapless fermionic excitation;

These are the hallmarks of the "**Fermi surface**". After interactions are introduced, we still use this definition of the Fermi surface.

**With interactions:**

- (1)(2) preserved $\to$ **Fermi liquid**;

- ordered state (order parameter, e.g. BCS);

- neither FL nor ordered $\to$ **Non-Fermi liquid**.

![Figure 3](/posts/cold-atom-note-3/fig_3.png)

## Transport in FL

Two free fermion systems, $\nabla\mu\neq0$:

![Figure 4](/posts/cold-atom-note-3/fig_4.png)

*Labels: 能量范围 = energy range.*

$$
I=\int dE\,\big(f(E,\mu_L)-f(E,\mu_R)\big)\,v(E)\,g(E)\,T(E),
$$

where $v(E)$: velocity; $g(E)$: DOS; $T(E)$: transmission (the probability of entering the tunnel without being bounced back, $T\le1$).

> **[Landauer–Büttiker formula]**
> 
> $$I=\int dE\,\big(f(E,\mu_L)-f(E,\mu_R)\big)\,v(E)\,g(E)\,T(E)$$
>

$$
v=\frac1\hbar\frac{\partial E}{\partial k},\qquad g=\frac{1}{2\pi\,\partial E/\partial k}\quad\text{(1D)}.
$$

(PBC: $k$ is discretized with equal spacing.)

![Figure 5](/posts/cold-atom-note-3/fig_5.png)

1D: $v\,g=\dfrac1h$. $T=1$ (no back scattering), and

$$
f_L-f_R=\begin{cases}1, & E\in\Delta\mu\\ 0, & \text{otherwise}\end{cases}
\quad\Rightarrow\quad I=\frac{\Delta\mu}{h}.
$$

> **[Quantized conductance]**
> 
> $$G=\frac{I}{\Delta\mu}=\frac1h .$$
>

## Fermi Liquid Theory

Important parameters:

1.  **effective mass**: $\varepsilon_k\sim\dfrac{k^2}{2m^*}$;

2.  **QP residue** $Z$ (generally $Z<1$).

![Figure 6](/posts/cold-atom-note-3/fig_6.png)

In general, with interactions $\to$ $m^*>m$ (dressing).

## Fermi polaron

2-component: $\uparrow$ forms $|\mathrm{FS}\rangle$, $\downarrow$ has only one particle.

$$
\hat H=\sum_{k\sigma}(\varepsilon_k-\mu_\sigma)\hat c_{k\sigma}^\dagger\hat c_{k\sigma}
+\frac gV\sum_{k,k',q}\hat c_{k+q\uparrow}^\dagger\hat c_{k'-q\downarrow}^\dagger\hat c_{k'\downarrow}\hat c_{k\uparrow},
$$



$$
\mu_\uparrow=\frac{\hbar^2k_F^2}{2m}\ \ (|\uparrow\rangle\text{ has a Fermi sea}),\qquad \mu_\downarrow=0\ \ (\text{single particle only}).
$$

**Trial wave function** (particle–hole excitation, $\psi$ are coefficients to be determined):

$$
{}|\psi\rangle=\psi_0\,\hat c_{p\downarrow}^\dagger|\mathrm{FS}\rangle+\sum_{k>k_F,\,q< k_F}\psi_{kq}\,\hat c_{p-k+q\downarrow}^\dagger\hat c_{k\uparrow}^\dagger\hat c_{q\uparrow}|\mathrm{FS}\rangle.
$$

**Variation:**

$$
\begin{aligned}
\varepsilon_p\psi_0+\frac gV\sum_q\chi_q&=\mathcal E\psi_0,\\
E_{kq}\psi_{kq}+\frac gV\chi_q&=\mathcal E\psi_{kq},
\end{aligned}
$$

$$
E_{kq}=\varepsilon_{k\uparrow}+\varepsilon_{p+q-k\downarrow}-\varepsilon_{q\uparrow},\qquad \chi_q=\sum_k\psi_{kq}+\psi_0 .
$$

In the above, the momentum of the $\downarrow$ particle is $p+q-k$. Hence

$$
\chi_q=\frac{\psi_0}{1-\frac gV\sum_k\frac{1}{\mathcal E-E_{kq}}}
\quad\Rightarrow\quad
\mathcal E-\varepsilon_p-\frac gV\sum_q\frac{1}{1-\frac gV\sum_k\frac{1}{\mathcal E-E_{kq}}}=0 .
$$

The total momentum is still $p$, so $\mathcal E\to\mathcal E_p$ (with interaction), $\varepsilon_p$ (without). Into the Fermi sea ($\uparrow$) add one ($\downarrow$):

> **[Self energy]**
> 
> $$\mathcal E_p-\varepsilon_p-\Sigma(\mathcal E_p,p)=0 .$$
>

$\Sigma$ can be made exact with a diff. approach, but this eqn still holds; the Fermi-liquid properties are related to $\Sigma$.

1.  **Eff. mass:** $\dfrac{\partial\mathcal E_p}{\partial p^2}=\dfrac{1}{2m^*}$,

$$
\frac{1}{2m^*}-\frac1{2m}-\frac1{2m}\frac{\partial\Sigma}{\partial(p^2/2m)}-\frac{\partial\Sigma}{\partial\mathcal E}\frac{1}{2m^*}=0
      \ \Rightarrow\ \frac{m^*}{m}=\frac{1-\frac{\partial\Sigma}{\partial\mathcal E}}{1+\frac{\partial\Sigma}{\partial(p^2/2m)}} .
$$

2.  **QP residue:** $Z^{-1}=1-\dfrac{\partial\Sigma}{\partial\mathcal E}$

## 2　Fate of interacting fermions

1.  **FL**: similar to the free Fermi gas, the FS is preserved $\{$elementary excitations fermionic, gapless; discontinuous momentum distribution$\}$; from the self energy $\Sigma$ one can get $\to m^*,\ 1/Z$.

2.  **Ordered state** (topic): the key is to find the order parameter.

3.  **non-Fermi liquid**.

BCS theory $\to$ explains conventional SC. The **Cooper problem** (2-body) is one of the important few-body problems; another (3-body): Laughlin, $3e^-$ in a $B$ field.

## 2.1　Stability of FS

(If it's a GS) all excitation energies on the FS are $>0$. Compare excitations on $|0\rangle$ and on $|\mathrm{FS}\rangle$ (spin-$\frac12$, $N_\uparrow=N_\downarrow$): the Cooper problem.

1.  Excitation on $|0\rangle$, $\mu=0$. (Compare the polaron: a bunch of $\uparrow$ form an FS, and one $\downarrow$ is added.)

2.  $|\mathrm{FS}\rangle=\prod_{k< k_F}c_{k\uparrow}^\dagger c_{k\downarrow}^\dagger|0\rangle$.

$$
\hat H=\sum_{k\sigma}\varepsilon_k\hat c_{k\sigma}^\dagger\hat c_{k\sigma}+\frac gV\sum_{kk'}\hat c_{k\uparrow}^\dagger\hat c_{-k\downarrow}^\dagger\hat c_{-k'\downarrow}\hat c_{k'\uparrow}\qquad\text{(center-of-mass frame)}.
$$

**(1)** $|\Psi\rangle=\sum_k\psi_k\hat c_{k\uparrow}^\dagger\hat c_{-k\downarrow}^\dagger|0\rangle$, $\hat H|\Psi\rangle=E|\Psi\rangle$ $\Leftrightarrow$

$$
2\varepsilon_k\psi_k+\frac gV\underbrace{\sum_{k'}\psi_{k'}}_{x}=E\psi_k
\quad\Rightarrow\quad \frac1g=\frac1V\sum_k\frac{1}{E-2\varepsilon_k}.
$$

The right-hand side has an **ultraviolet divergence**. $\Rightarrow$ **renormalization condition** (we care about the vicinity of the resonance):

$$
\frac1g=\frac{m}{4\pi\hbar^2a_s}-\frac1V\sum_k\frac{1}{2\varepsilon_k}.
$$

In the above, $\sum_k$ is preceded by an added $\frac1V$.

**Review** (attractive potential):

![Figure 7](/posts/cold-atom-note-3/fig_7.png)

Hence

$$
\frac{m}{4\pi\hbar^2a_s}=\frac1V\sum_k\Big[\frac{1}{E-2\varepsilon_k}+\frac{1}{2\varepsilon_k}\Big]=f(E)\qquad\text{(no longer divergent)}.
$$

The second term in the square brackets takes "$+$".

![Figure 8](/posts/cold-atom-note-3/fig_8.png)

*Labels: 无解，无 = no solution, no.*

This agrees with the earlier 2-body problem.

**(2) Excitation on the FS.**

$$
\hat H=\sum_{k\sigma}(\varepsilon_k-\mu)\hat c_{k\sigma}^\dagger\hat c_{k\sigma}+\frac gV\sum_{kk'}\hat c_{k\uparrow}^\dagger\hat c_{-k\downarrow}^\dagger\hat c_{-k'\downarrow}\hat c_{k'\uparrow}.
$$

Now the wave function is constrained:

$$
{}|\Psi\rangle=\sum_{|k|>k_F}\psi_k\,c_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger|\mathrm{FS}\rangle.
$$

Solution:

$$
\frac{m}{4\pi\hbar^2a_s}=\frac1V\Big[\sum_{|k|>k_F}\frac{1}{E-2(\varepsilon_k-\mu)}+\sum_k\frac{1}{2\varepsilon_k}\Big]=f_{\rm FS}(E).
$$

The second sum likewise takes "$+$".

![Figure 9](/posts/cold-atom-note-3/fig_9.png)

Now for $a_s$ of either sign there are solutions, and the solutions for $E$ are all negative, i.e. unstable. $a_s\to0^+$: the binding itself is very strong, no longer affected by the FS, close to a perturbation on $|0\rangle$.

**Summary.**

1.  $|\mathrm{FS}\rangle$ is unstable whether $a_s>0$ or $<0$; $|0\rangle$ is also unstable; the essence is pairing.

2.  $a_s\to0^+$: excitation on $|\mathrm{FS}\rangle$ $\to$ that on $|0\rangle$; the binding is so strong that the effect of the FS disappears.

$\to$ reconstruct the GS considering pairing. \* In metals $e^-$–$e^-$ repel, which cannot be described by $a_s$.

## 2.2　Mean field theory (for general ordered states)

$$
U\hat A^\dagger\hat A=\langle U\hat A^\dagger\rangle\hat A+\hat A^\dagger\langle U\hat A\rangle+\big(U\hat A^\dagger\hat A-\langle U\hat A^\dagger\rangle\hat A-\hat A^\dagger\langle U\hat A\rangle\big)
\approx\langle U\hat A^\dagger\rangle\hat A+\hat A^\dagger\langle U\hat A\rangle-\frac{\langle U\hat A^\dagger\rangle\langle U\hat A\rangle}{U},
$$

Neglect the fluctuation $U(\hat A^\dagger-\langle\hat A^\dagger\rangle)(\hat A-\langle\hat A\rangle)$. $\langle U\hat A^\dagger\rangle$ and $\langle U\hat A\rangle$ are conjugate to each other $\to$ order parameter. Different decouplings $\to$ different order parameters; different MF $\to$ different wave functions.

$$
\hat H=\sum(\varepsilon_k-\mu)\hat c^\dagger\hat c+\frac gV
\underbrace{\Big(\sum_k\hat c_{k\uparrow}^\dagger\hat c_{-k\downarrow}^\dagger\Big)}_{\hat A^\dagger}
\underbrace{\Big(\sum_{k'}\hat c_{-k'\downarrow}\hat c_{k'\uparrow}\Big)}_{\hat A}
\ \to\ \text{MF Hamiltonian}.
$$

> **[BCS order parameter]**
> 
> $$\Delta=\frac gV\sum_k\langle\hat c_{-k\downarrow}\hat c_{k\uparrow}\rangle$$
>

The $\sum_k$ in the above has been filled in.

$$
\begin{aligned}
\hat H_{\rm BCS}&=\sum_k(\varepsilon_k-\mu)\hat c_{k\sigma}^\dagger\hat c_{k\sigma}+\Delta^*\sum_k\hat c_{-k\downarrow}\hat c_{k\uparrow}+\Delta\sum_k\hat c_{k\uparrow}^\dagger\hat c_{-k\downarrow}^\dagger-\frac{|\Delta|^2V}{g}\\
&=\sum_k\begin{pmatrix}\hat c_{k\uparrow}^\dagger & \hat c_{-k\downarrow}\end{pmatrix}
\begin{pmatrix}\varepsilon_k-\mu & \Delta\\ \Delta^* & -(\varepsilon_k-\mu)\end{pmatrix}
\begin{pmatrix}\hat c_{k\uparrow}\\ \hat c_{-k\downarrow}^\dagger\end{pmatrix}
+\sum_k(\varepsilon_k-\mu)-\frac{|\Delta|^2V}{g}\qquad\text{(BdG)}.
\end{aligned}
$$

The lower-right matrix element is $-(\varepsilon_k-\mu)$. Bosons cannot be diagonalized with a unitary matrix, because the boson commutation relations would no longer hold; but fermions can.

> **[BCS quasiparticle spectrum]**
> 
> $$\hat H_{\rm BCS}=\sum_kE_k\big(\hat\alpha_k^\dagger\hat\alpha_k-\hat\beta_k^\dagger\hat\beta_k\big)+\text{Const},\qquad E_k=\sqrt{(\varepsilon_k-\mu)^2+\Delta^2}\quad\text{(QP)}.$$
>

## 2.3　Bogoliubov transformation

$$
\begin{pmatrix}\alpha_k\\ \beta_k^\dagger\end{pmatrix}=\begin{pmatrix}u_k & -v_k\\ v_k & u_k\end{pmatrix}\begin{pmatrix}c_{k\uparrow}\\ c_{-k\downarrow}^\dagger\end{pmatrix},\qquad |u|^2+|v|^2=1,
$$

$$
\begin{aligned}
\alpha_k&=u\,c_{k\uparrow}-v\,c_{-k\downarrow}^\dagger, & \beta_k^\dagger&=v\,c_{k\uparrow}+u\,c_{-k\downarrow}^\dagger,\\
\alpha_k^\dagger&=u^*c_{k\uparrow}^\dagger-v^*c_{-k\downarrow}, & \beta_k&=v^*c_{k\uparrow}^\dagger+u^*c_{-k\downarrow}.
\end{aligned}
$$

In $\beta_k$ the coefficient of the second term is $u^*$.

When all excitations are $E>0$ ($E_k>0$), the GS is the QP vacuum:

$$
\alpha_k|\Psi_{\rm BCS}\rangle=0=\beta_k|\Psi_{\rm BCS}\rangle
\quad\Rightarrow\quad
{}|\Psi_{\rm BCS}\rangle=\prod_k\big(u_k+v_kc_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger\big)|0\rangle
$$

(Easy to verify; a superposition of empty states + pairs.) So far, FS not mentioned.

$$
\begin{aligned}
\alpha_{k_0}^\dagger|\Psi\rangle&=c_{k_0\uparrow}^\dagger\prod_{k\neq k_0}\big(u_k+v_kc_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger\big)|0\rangle, & &\text{energy }\mathcal E_{k_0},\\
\beta_{k_0}^\dagger|\Psi\rangle&=c_{-k_0\downarrow}^\dagger\prod_{k\neq k_0}\big(u_k+v_kc_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger\big)|0\rangle, & &\text{energy }\mathcal E_{k_0},\\
\alpha_{k_0}^\dagger\beta_{k_0}^\dagger|\Psi\rangle&=\big(-v_{k_0}+u_{k_0}c_{k_0\uparrow}^\dagger c_{-k_0\downarrow}^\dagger\big)\prod_{k\neq k_0}\big(u_k+v_kc_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger\big)|0\rangle, & &\text{energy }2\mathcal E_{k_0}.
\end{aligned}
$$

Gist of the excerpt: at $k_F$ the excitation energy is $\Delta$; for $\Delta\to0$, $k< k_F$ corresponds to hole excitations and $k>k_F$ to particle excitations, recovering the filled Fermi sea; for finite $\Delta$ there is a minimum gap $\Delta$ and $n_k$ is smooth, so it is not an FL but an ordered phase. (Side note: below $E_F$.)

**Ordered state:** Gap $\Delta$; continuous momentum distribution. Similar to an FL (crosses over to an FL when $\Delta\ll|\varepsilon_k-\mu|$).

![Figure 10](/posts/cold-atom-note-3/fig_10.png)

*Labels: 虚线） = dashed line), 实线） = solid line).*

Far from the Fermi surface it is close to an FL; near $k_F$ it deviates strongly from an FL.

## 2.4　2-body interaction toy model

Square well (depth $V$):

![Figure 11](/posts/cold-atom-note-3/fig_11.png)

Cooper instability $\to$ reconstruct a stable ground state. $a_s$ $\leftrightarrow$ pair wave-packet width; the corresponding energy scale $\dfrac{\hbar^2}{ma_s^2}\sim\dfrac{\hbar^2k_F^2}{2m}$:

$$
k_Fa_s\gg1\ \Leftrightarrow\ E_F\gg E_{\rm binding};\qquad k_Fa_s\ll1\ \Leftrightarrow\ E_F\ll E_{\rm binding}.
$$

Discuss the physics across the resonance:

![Figure 12](/posts/cold-atom-note-3/fig_12.png)

## 2.5　BCS theory (recap)

Order parameter $\Delta=\frac gV\sum_k\langle\hat c_{-k\downarrow}\hat c_{k\uparrow}\rangle$.

$$
\begin{aligned}
\hat H_{\rm BCS}&=\sum(\varepsilon_k-\mu)\hat c^\dagger\hat c+\Delta\sum c_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger+\Delta^*\sum c_{-k\downarrow}c_{k\uparrow}-\frac{|\Delta|^2V}{g}\\
&\xrightarrow{\text{diagonalize by a unitary transformation}}\ \sum E_k\big(\alpha^\dagger\alpha-\beta^\dagger\beta\big)+\cdots,\qquad E_k=\sqrt{(\varepsilon_k-\mu)^2+\Delta^2},
\end{aligned}
$$

$$
\alpha_k=u\,c_{k\uparrow}-v\,c_{-k\downarrow}^\dagger,\qquad \beta_k^\dagger=v\,c_{k\uparrow}+u\,c_{-k\downarrow}^\dagger .
$$

The left-hand side of the second equation is $\beta_k^\dagger$. QP GS: $\alpha|\mathrm{BCS}\rangle=\beta|\mathrm{BCS}\rangle=0$ $\Rightarrow$ $|\mathrm{BCS}\rangle=\prod\big(u+v\hat c^\dagger\hat c^\dagger\big)|0\rangle$.

**Core of BCS** (degenerate perturbation):

$$
\begin{pmatrix}0&1\\1&0\end{pmatrix}\Rightarrow\begin{pmatrix}1&\\&-1\end{pmatrix},\qquad
\begin{pmatrix}0&\Delta\\ \Delta&0\end{pmatrix}\Rightarrow\begin{pmatrix}\Delta&\\&-\Delta\end{pmatrix}.
$$

![Figure 13](/posts/cold-atom-note-3/fig_13.png)

The 4 states near the Fermi surface are degenerate; the coupling produces new eigenstates, with $-\Delta$ corresponding to the lower-energy ground state.

![Figure 14](/posts/cold-atom-note-3/fig_14.png)

$$
u_k^2,\ v_k^2=\frac12\Big(1\pm\frac{\varepsilon_k-\mu}{\sqrt{(\varepsilon_k-\mu)^2+\Delta^2}}\Big).
$$

The left side is $u_k^2,v_k^2$.

For small $\Delta$:

![Figure 15](/posts/cold-atom-note-3/fig_15.png)

**BCS Theory does not involve real-space attraction; it is Pairing in momentum space.**

## 3　BEC–BCS crossover

![Figure 16](/posts/cold-atom-note-3/fig_16.png)

$$
\begin{aligned}
{}|\mathrm{BCS}\rangle&=\prod_k\big(u_k+v_kc_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger\big)|0\rangle
\propto\prod_k\Big(1+\frac{v_k}{u_k}c_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger\Big)|0\rangle
=\prod_ke^{\frac{v_k}{u_k}c_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger}|0\rangle\\
&=e^{\sum_k\frac{v_k}{u_k}c_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger}|0\rangle=e^{\hat b^\dagger}|0\rangle,
\qquad \hat b^\dagger=\sum_k\frac{v_k}{u_k}c_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger=\sum_kg_kc_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger .
\end{aligned}
$$

(Terms beyond $(\cdots)^2$ in the expansion cancel because these are Fermions.) Check whether $\hat b^\dagger$ is a bosonic operator. $\psi(\vec r)=\int g_ke^{-i\vec k\cdot\vec r}d\vec k$ gives the wave function of the Cooper pair; the wave function is determined by the form of $g_k$.

## 3.1　Fermi superfluid (with a critical velocity)

2021-11-17

To characterize the behavior near the resonance, define the parameter $\dfrac{1}{k_Fa_s}$.

![Figure 17](/posts/cold-atom-note-3/fig_17.png)

BCS: $k$-space pairing (on the FS, doubly occupied & doubly empty states couple to each other); BEC: real space pairing.

Can the BCS wave function reproduce the BEC wave function? $|\mathrm{BCS}\rangle=e^{\hat b^\dagger}|0\rangle$; the key is whether $\hat b$ is a boson operator.

$$
g_k=\frac{v_k}{u_k},\qquad u_k^2,\ v_k^2=\frac12\Big(1\pm\frac{\xi}{\sqrt{\xi^2+\Delta^2}}\Big),\qquad
\text{pair wave function }\psi(\vec r)=\int g(\vec k)e^{i\vec k\cdot\vec r}d^3k .
$$

**Gap equation** (self-consistent eqn.):

$$
\Delta=\frac gV\sum_k\langle\hat c_{-k\downarrow}\hat c_{k\uparrow}\rangle
$$

The operator ordering agrees with the definition above. $\to$ renormalization:

> **[Gap equation & number equation]**
> 
> $$\begin{gathered} -\frac{m}{4\pi\hbar^2a_s}=\frac1V\sum_k\Big[\frac{1}{2\sqrt{(\varepsilon_k-\mu)^2+\Delta^2}}-\frac{1}{2\varepsilon_k}\Big],\\ N_\sigma=\sum_kn_{k\sigma},\quad N_\uparrow=N_\downarrow=N;\qquad \frac{k_F^3}{6\pi^2}=n=\frac{1}{2V}\sum_k\Big(1-\frac{\varepsilon_k-\mu}{\sqrt{(\varepsilon_k-\mu)^2+\Delta^2}}\Big). \end{gathered}$$
>

The denominator of the first term of the gap equation is $2E_k$.

**Nondimensionalization**: $k\to k/k_F$, $\mu\to\mu/E_F$, $\Delta\to\Delta/E_F$ (see the equations for details).

- Gap eqn: $-\dfrac{m}{4\pi\hbar^2a_s}\to-\dfrac{1}{4\pi(k_Fa_s)}$;

- Num eqn: $\dfrac{k_F^3}{6\pi^2}\to\dfrac1{6\pi^2}$, $\sum\to\int dk$.

Solution of the eqns after nondimensionalization:

![Figure 18](/posts/cold-atom-note-3/fig_18.png)

**Qualitative explanation:**

![Figure 19](/posts/cold-atom-note-3/fig_19.png)

*Labels: 小 = small, 变大 = becomes larger.*

Near $k$ consider the spherical shell $dk$: the particle number increases, $\mu\searrow$ (BCS $\to$ $\frac1{k_Fa_s}\nearrow$).

![Figure 20](/posts/cold-atom-note-3/fig_20.png)

It is no longer an FL, $E_k=\sqrt{(\varepsilon_k-\mu)^2+\Delta^2}$.

## 3.2　Asymptotic Behavior of $\mu/E_F\sim\frac1{k_Fa_s}$

**BCS limit** $\mu\gg\Delta$: num eqn $\Rightarrow$ $\mu\cong E_F$; this means that if we put in one particle, it goes to the FS, so the total energy $+E_F$.

**BEC limit** $(-\mu)\gg\Delta$: gap equation

$$
-\frac{m}{4\pi\hbar^2a_s}\approx\frac1V\sum_k\Big[\frac{1}{2(\varepsilon_k-\mu)}-\frac1{2\varepsilon_k}\Big]
\ \Rightarrow\ \frac{\mu}{E_F}\approx-\frac{1}{(k_Fa_s)^2},\qquad
\mu=-\frac{1}{k_F^2a_s^2}\frac{\hbar^2k_F^2}{2m}=-\frac{\hbar^2}{2ma_s^2}.
$$

Pair wave function: $\psi(\vec r)=\int g(\vec k)e^{i\vec k\cdot\vec r}d^3k$,

$$
g(k)=\frac{v_k}{u_k}=\frac{\Delta}{E_k+(\varepsilon_k-\mu)}\approx\frac{\Delta}{-2\mu+2\varepsilon_k}\approx\frac{\Delta}{-2\mu}\big(1-k^2a_s^2\big).
$$

![Figure 21](/posts/cold-atom-note-3/fig_21.png)

Hence the size of the wave function in real space is $\sim a_s$.

**Agreement between the many-body and the 2-body problem:**

1.  $\mu$ can recover binding energy $-\dfrac{\hbar^2}{2ma_s^2}$;

2.  pair w.f. $\to$ bound state w.f..

**Result of expanding to 1st order in $\Delta$:**

$$
\frac{\mu}{E_F}\cong-\frac{1}{(k_Fa_s)^2}+\frac{2k_Fa_s}{3\pi},\qquad
\mu=-\frac{1}{(k_Fa_s)^2}\frac{\hbar^2k_F^2}{2m}+4\pi a_s\frac{\hbar^2}{2m}\frac{k_F^3}{6\pi^2}.
$$

In the second term it is $k_F^3$.

$$
2\mu=-\frac{\hbar^2}{ma_s^2}+\boxed{\frac{4\pi\hbar^2}{(2m)}(2a_s)\,n},\qquad n_\uparrow=n_\downarrow=n,\qquad a_m=2a_s .
$$

$2\mu$: 2 are excited at once, forming a pair; boxed term: the excitation energy is proportional to $a_s$.

$$
\mu=\frac{4\pi\hbar^2a_s}{m}\,n\qquad\text{compare the BEC of interacting bosons.}
$$

Further considering the 4-body problem gives $a_m=0.6a_s$, but $a_m\sim a_s$ is captured.

**Explanation:** Pair w.f. size $a_s$; at distances $\sim a_s$, Pauli repulsion starts to act; $a_{\rm molecule}\sim a_s$. The above is BCS ground state $\to$ BEC.

Interacting boson $\to$ speed of sound $c=\sqrt{\dfrac{Un}{m}}$ (now excited modes); now $\to$ BEC molecule.

In the earlier BEC discussion we set the center-of-mass momentum of the Cooper Pair to 0.

![Figure 22](/posts/cold-atom-note-3/fig_22.png)

*Labels: 拆开 = break apart, 能量大 = high energy.*

BCS also has a phonon mode, but at $\varepsilon_{\rm phonon}\sim\Delta$ coupling occurs, so its lifetime is short.

## 4　Superfluidity & Critical Velocity

**Landau criteria**

![Figure 23](/posts/cold-atom-note-3/fig_23.png)

*Labels: 分子间作用 = intermolecular interaction.*

- BCS side: Fermionic Mode;

- BEC side: bosonic pair motion: $\frac1{k_Fa_s}\nearrow$, $a_s\searrow$, pair w.f. size $\searrow$, interaction $\searrow$, $U\searrow$, $c=\sqrt{\frac{Un}{m}}\searrow$.

**What about intermediate region?**

Intermediate region:

1.  non-perturbative;

2.  bosonic / fermionic modes matter at the same time, equally important (hard to handle).

HW 6.1, 6.3

## 5　Optical Lattice

Scalar Potential; Vector Potential.

![Figure 24](/posts/cold-atom-note-3/fig_24.png)

*Labels: 周期性外势 = periodic external potential, 与固体晶格无区别 = no different from a crystal lattice in solids.*

**From the symmetry point of view:**

Conserved quantities.

no potential; continuous translational symmetry; momentum $k$.

arbitrary potential; no translational symmetry.

Lattice potential $V(\vec r+\vec R)=V(\vec r)$; **discrete translational symmetry** (Lattice); quasi-momentum (crystal momentum).

$$
H=-\frac{\hbar^2\nabla^2}{2m}+V_x\cos^2(k_0x)+V_y\cos^2(k_0y)+V_z\cos^2(k_0z)\qquad\text{(cubic lattice)}.
$$

A honeycomb lattice can also be realized.

## 5.1　1D Lattice

The discrete translational symmetry couples different $k$.

$$
V(x)=V(x+R)\ \Rightarrow\ V(x)=V_x\cos^2(k_0x)=\frac{V_x}4\big[e^{-2ik_0x}+e^{2ik_0x}+2\big].
$$

The exponent in the square brackets is $\pm2ik_0x$. Hence $Ve^{ikx}\to e^{i(k\pm2k_0)x}$: $|k\rangle$ couples to $|k\pm 2nk_0\rangle$. The states with $\pm[(2n-1)k_0,(2n+1)k_0]$ can be folded into the same 1BZ $[-k_0,k_0]$, so the coupled states have the same $k$ but different energies.

For a sub block of the Hamiltonian at one $k$:

$$
\begin{pmatrix}
\ddots & \ddots & & \\
\frac{V_0}4 & \frac{\hbar^2(k+n2k_0)^2}{2m} & \frac{V_0}4 & \\
 & \ddots & \ddots & \ddots
\end{pmatrix}
\ \to\ \text{diagonalize, label by }k,m\text{; } n(k)\text{: the }m\text{-th eigenstate}.
$$

Diagonal elements: free-electron energies; off-diagonal elements: couplings.

> **[Bloch wave function]**
> 
> $$\psi_k^m(x)=\frac{1}{\sqrt L}\sum_nu_n^m(k)\,e^{i(k+n2k_0)x}\qquad\text{(new eigenstate)}.$$
>

Corrections are large at the BZ boundary: degenerate perturbation.

## References

1.  翟荟. 冷原子物理（课程）. 清华大学高等研究院, 2021 年秋季学期.

2.  Hui Zhai. *Ultracold Atomic Physics*. Cambridge University Press, 2021.
