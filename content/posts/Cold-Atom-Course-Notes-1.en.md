---
title: "😇\"Cold Atom Physics\" Course Notes (Part 1)"
date: 2021-12-20T20:02:04+08:00
draft: false
math: true
tags: ["Cold Atoms", "AMO Physics", "Condensed Matter", "Handwritten Notes"]
categories: ["Physics Notes"]
---

## Introduction

Since a final exam (read: my doom) is coming up, I'm tidying up my review notes at light speed. The notes I took in class turned out to be way too fragmented, so I decided to make them a bit more well-arranged～ (Unlike Prof. Yayu Wang's "Selected Topics in Experimental Condensed Matter", which it's now too late to drop and run away from QAQ)

<!--more-->

["Selected Topics in Experimental Condensed Matter Physics" Course Notes]({{< relref "/posts/Experimental-CMP-Course-Notes.md" >}})

And so, **lightning strikes twice**. Here is another well-known course from the THU Physics Department: notes for "Cold Atom Physics", taught by Prof. Hui Zhai. These notes mainly cover the first half of the semester.
"Cold Atom Physics" is a high-quality course that Prof. Hui Zhai of the Institute for Advanced Study at Tsinghua offers to students who aspire to work on cold-atom physics (or condensed matter)! The first half of the semester mainly covers:

+ Single-atom spectra: fine and hyperfine structure, and the atom's response to static electromagnetic fields and to electromagnetic waves.

+ The two-body problem: short-range interaction potentials, the scattering length and the Universality of Low-Energy Physics, and how to handle a Zero-Range Potential: the Fermi Pseudo-Potential & Renormalization.

+ Interacting boson systems: Bose-Einstein condensation of nearly independent / interacting bosons, the description of BEC by many-body density matrices and wave functions, the Hydrodynamic Theory of low-energy excitations, the Perturbative Approach to the Bogoliubov-de Gennes Hamiltonian at weak interaction (Bogoliubov Theory), and Phase Coherence.

+ Topological effects in a Bose condensate: basics of Homotopy Groups, Vortex excitations, the KT transition, Topological Phase Transitions & Topological Defect-Driven Phase Transitions.

Here are links to my earlier lecture notes on the corresponding material:

[Cold Atom Physics Note (1) | Single-Atom Spectra & the Two-Body Problem]({{< relref "/posts/Cold-Atom-Note-1.md" >}})

[Cold Atom Physics Note (2) | Interacting Boson Systems]({{< relref "/posts/Cold-Atom-Note-2.md" >}})

**Disclaimer: what follows are my own crash-course cramming notes. They cannot possibly cover every detail of the lectures, and I wouldn't dare claim they capture the essence; they are only my subjective summary of what I learned in this course. Please do not associate the content of these notes with the actual teaching quality of Prof. Hui Zhai (**

Happy finals (not really) & Merry Christmas～

**Handwritten original (PDF):** [coldatom_course_1_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/coldatom_course_1/coldatom_course_1_handwritten.pdf)

**LaTeX typeset version (PDF):** [coldatom_course_1_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/coldatom_course_1/coldatom_course_1_latex.pdf)

> Originally published on Zhihu (in Chinese): <https://zhuanlan.zhihu.com/p/447752679>

---

## Chap. 1　Single Atom

## 1.1　Hierarchy of Atomic Energy Levels

$$
\begin{array}{lll}
\begin{array}{l}{Coulomb}\\ (\sim\mathrm{eV},\ \sim10^{14}\,\mathrm{Hz})\end{array} &
\begin{cases}
\text{nuclei--}e^-: & E=E(n,l)=E(n)\quad(\sim\mathrm{eV})\\[2pt]
e^-\text{--}e^-: & \begin{cases}\text{Screening}: & E_d>E_p>E_s\\
\text{Hund's rule}: & \begin{cases}\text{two electrons}: & E_{\text{singlet}}>E_{\text{triplet}}\\
\text{many electrons}: & \text{(1) } S_{\text{tot}}\ \text{maximized}\ (\sim\mathrm{eV});\\
 & \text{(2) } L_{\text{tot}}\ \text{maximized};\\
 & \text{(3) } \le\text{half}: J=L+S,\\ & \phantom{\text{(3) }}>\text{half}: J=|L-S|\end{cases}\end{cases}
\end{cases}
\end{array}
$$

The 1/r potential has $SO(4)$ symmetry (symmetry of $1/r$), hence $E(n,l)=E(n)$.

**SOC** ($\sim10^{-3}\,\mathrm{eV}$, $\sim10^{11}\,\mathrm{Hz}$):

$$
H_{so}=\sum_i\alpha_f^i\,\vec S_i\cdot\vec L_i=\underbrace{\alpha_f\,\vec S_{\text{tot}}\cdot\vec L_{\text{tot}}}_{LS\ \text{coupling}}+(\cdots)
$$

In $LS$ coupling, $S$ and $L$ are good quantum numbers; the remaining $(\cdots)$ competes with Hund's rule, and $L$, $S$ are no longer good quantum numbers.

**HF** ($\sim10^{-6}\,\mathrm{eV}$, $\sim10^{6}$–$10^{9}\,\mathrm{Hz}$):

$$
H_{hf}=\alpha_{hf}\,\vec J\cdot\vec I+\cdots
$$

$J$, $I$ are still good quantum numbers.

Level notation ${}^{2S+1}L_J$: $2S+1$ is fixed by Hund's rule, $J$ by SOC; $\vec L\cdot\vec S=\tfrac12\big[J(J+1)-L(L+1)-S(S+1)\big]$.

## 1.2　Alkali Metals

![Figure 1](/posts/cold-atom-course-notes-1/fig_1.png)

## 1.3　Alkaline-Earth Metals

![Figure 2](/posts/cold-atom-course-notes-1/fig_2.png)

- ${}^1S_0$: 2 electrons occupy the $s$ orbital, $S=0$, $L=0$.

- The HF transition requires a fermionic isotope; if bosonic, $\tau\sim\mathrm{yr}$, not decayed.

## 1.4　Magnetic Atom

- $J$ is large (because there are many unpaired $d/f$ $e^-$).

- Easily polarized; strong magnetic dipole interaction.

- $L\neq0$: anisotropic electron cloud in a magnetic field $\Rightarrow$ anisotropic Van der Waals force.

## 1.5　Magnetic Structure

$$
\hat H_s=B\,(\mu_Bg_sS_z+\mu_Ng_II_z)+\alpha_{hf}\,\vec J\cdot\vec I,\qquad F_z\ \text{is a good quantum number}.
$$

1.  Weak field $B\mu_Bg_s\ll\alpha_{hf}$: $F$ is a good quantum number, and $B\mu_Bg_FF_z$ is treated as a perturbation;

2.  Strong field $B\mu_Bg_s\gg\alpha_{hf}$: $S_z$ ($I_z$) is a good quantum number, and $\alpha_{hf}$ and $J_z$ are treated as perturbations.

## 1.6　Magnetic Trap

## 1.7　Emergent Synthetic Gauge Field

Consider the spatial distribution of the magnetic field:

$$
i\hbar\frac{\partial\psi}{\partial t}=\Big(-\frac{\hbar^2}{2m}\nabla^2+\hat H_s(\vec r)\Big)\psi,\qquad
\hat H_s(\vec r)=\mu_Bg_s\vec B(\vec r)\cdot\vec S+\mu_Ng_I\vec B(\vec r)\cdot\vec I+\alpha_{hf}\vec J\cdot\vec I .
$$

$\vec B(\vec r)$ brings in spatial dependence. Take a unitary $\mathcal U(\vec r)$ that diagonalizes $H_s(\vec r)$: $\Lambda(\vec r)=\mathcal U^\dagger(\vec r)\hat H_s(\vec r)\mathcal U(\vec r)$ (local gauge transformation); then $\Lambda(\vec r)$ only depends on $|\vec B(\vec r)|$.

Let $\tilde\psi=\mathcal U^\dagger(\vec r)\psi$; then

$$
i\hbar\frac{\partial}{\partial t}(\mathcal U^\dagger\psi)
= i\hbar\frac{\partial\mathcal U^\dagger}{\partial t}\,\mathcal U(\mathcal U^\dagger\psi)
+\mathcal U^\dagger\Big(-\frac{\hbar^2}{2m}\nabla^2+\hat H_s(\vec r)\Big)\mathcal U(\mathcal U^\dagger\psi),
$$

Since $\vec B(\vec r)$ does not depend on $t$, we can take $\mathcal U$ to be independent of $t$, so the first term vanishes. Define

$$
\vec A(\vec r)=i\hbar\,\mathcal U^\dagger(\vec r)\nabla\mathcal U(\vec r)
\quad\Longleftarrow\quad \mathcal U(\vec r)=e^{-\frac{i}{\hbar}\vec A\cdot\vec r}\ \ \text{(Vector-Potential-like)},
$$

> **[Synthetic gauge potential]**
> 
> $$\mathcal U^\dagger(-i\hbar\nabla)\mathcal U=-i\hbar\nabla-i\hbar\,\mathcal U^\dagger(\nabla\mathcal U)=\vec p-\vec A,$$
> 
> $$\Longrightarrow\quad i\hbar\frac{\partial}{\partial t}\tilde\psi=\Big[\frac{1}{2m}(-i\hbar\nabla-\vec A)^2+\Lambda(\vec r)\Big]\tilde\psi .$$
>

$\vec A(\vec r)$ is real, as $\mathcal U^\dagger\mathcal U=\mathbb 1\Rightarrow\mathcal U^\dagger\nabla\mathcal U+(\nabla\mathcal U^\dagger)\mathcal U=0$. $\vec A(\vec r)$ $\to$ **synthetic gauge field**.

The components of $\vec A(\vec r)$, $A_x,A_y,A_z$, are each a matrix (spin basis):

$$
\vec A(\vec r)\ \begin{cases}\text{Abelian}: & \text{different components commute}\\ \text{non-Abelian}: & \text{different components do not commute}\end{cases}
$$

Off-diagonal terms $\Rightarrow$ transitions btw. spins. If $A$ is a matrix and its off-diagonal terms are $\ll\Delta E$ in $\Lambda(\vec r)$, then such transitions are negligible $\Rightarrow$ an adiabatic process that stays in a given spin eigenstate (quantum \# unchanged). This is equivalent to $|\vec B(\vec r)|$ being large enough & the spatial variation being small enough. Further neglecting the off-diagonal terms $\Rightarrow$ Abelian:

$$
\vec B_{\text{syn}}=\nabla\times A_{ii}(\vec r),\qquad A_{ii}(\vec r):\ \text{diagonal term},
$$

Taking only spin base / index $i$ of $A_x,A_y,A_z$, $A_{ii}(\vec r)$ is indeed a vector field; $\vec B_{\text{syn}}$ is the Berry Curvature.

> **[Equivalence]**
>
> neutral atom with spin in spatially varying field $\vec B(\vec r)$ $\quad\Longleftrightarrow\quad$ spinless charged particle in synthetic magnetic field $\vec B_{\text{syn}}$ (Berry Curvature), $\vec B(\vec r)\neq\vec B_{\text{syn}}$.

$\vec B(\vec r)$'s spatial dependence $\to$ Unitary transformation. The equivalence shows up at the level of the Berry Phase: the Berry Phase of a spin moving adiabatically in space $\Longleftrightarrow$ the AB phase of a charge in $\vec B_{\text{syn}}$.

![Figure 3](/posts/cold-atom-course-notes-1/fig_3.png)

Later there is also the light-induced magnetic field (Zeeman field).

## 1.8　Light Shift

Single-electron alkali metal:

$$
\hat H=\hat H_{at}+\hat H_d,\qquad \hat H_{at}=E_{ex}P_e+\alpha_f\,\vec S\cdot\vec L .
$$

Projection Operator: $P_g=|g\rangle\langle g|$, $P_e=1-P_g$.

Time-dependent EM field $\vec A(\vec r)$:

$$
\hat H=\sum_{i=1}^{Z}\frac{1}{2m^*}\big(\hat p_i+e\vec A(\vec r_i)\big)^2+\cdots
$$

Wavelength $\lambda\gg a_0$, so we only need to consider the time dependence.

**gauge transformation.**

$$
\mathcal U^\dagger H\mathcal U\to H,\qquad \mathcal U^\dagger\psi\to\psi,\qquad \mathcal U^\dagger=e^{\sum_i ie\vec A\cdot\vec r_i/\hbar},
$$

so that $\vec p_i+e\vec A(\vec r)\longrightarrow\vec p_i$. But this adds a term $i\hbar(\partial_t\mathcal U^\dagger)\mathcal U$ (absent before, since there was no time dependence):

$$
i\hbar(\partial_t\mathcal U^\dagger)\mathcal U=-e\vec r_i\cdot\frac{\partial\vec A}{\partial t}=e\vec r_i\cdot\vec E,\qquad \vec E=-\frac{\partial\vec A}{\partial t}.
$$

In $\vec A(\vec r)$, the $\vec E$ & a direct electric potential energy are equivalent under the Gauge Transform. Thus from $\hat H$ we separate out $\hat H_{at}+\hat H_d$:

$$
H_d=\vec E\cdot\vec d=\sum_{j=x,y,z}d_jE_j^0\cos(\phi_j-\omega t).
$$

## 1.9　RWA

One more Unitary Transformation (no spatial dependence):

$$
\hat{\mathcal U}(t)=e^{-i\omega tP_e}=(1-P_e)+P_ee^{-i\omega t}=P_g+P_ee^{-i\omega t}\qquad\text{(using the projection property of }P\text{)}.
$$

Hence (the other term $i\hbar(\partial_t\mathcal U^\dagger)\mathcal U$ goes into $H_{at}$)

$$
\begin{aligned}
\hat H_d&=\mathcal U^\dagger(t)\hat H_d\,\mathcal U(t)
=(P_g+P_ee^{i\omega t})\Big(\sum_{j=x,y,z}d_jE_j^0\,\frac{e^{i(\phi_j-\omega t)}+e^{-i(\phi_j-\omega t)}}{2}\Big)(P_g+P_ee^{-i\omega t})\\
&=P_g\Big(\sum_jd_jE_j^0\,\frac{e^{i(\phi_j-2\omega t)}+e^{-i\phi_j}}{2}\Big)P_e
 +P_e\Big(\sum_jd_jE_j^0\,\frac{e^{i\phi_j}+e^{-i(\phi_j-2\omega t)}}{2}\Big)P_g\\
&=\frac12\sum_j\big(\mathcal E_j^*P_gd_jP_e+\mathcal E_jP_ed_jP_g\big),\qquad \mathcal E_j=E_j^0e^{i\phi_j}.
\end{aligned}
$$

RWA: drop the $2\omega$ frequency terms; use $\langle g| d|g\rangle=0$, $\langle e| d|e\rangle=0$ (symmetry of the wave functions). $\mathcal E_j$ reflects the Polarization.

The RWA is equivalent to keeping only the Energy Conserving terms in the second-order perturbation $\dfrac{\langle 0|\hat V|n\rangle\langle n|\hat V|0\rangle}{E_n-E_0}$.

$$
\hat H_{at}=\Delta_eP_e+\alpha_f\,\vec S\cdot\vec L,\qquad \Delta_e=E_{ex}-\hbar\omega .
$$

![Figure 4](/posts/cold-atom-course-notes-1/fig_4.png)

## 1.10　Second-Order Perturbative Effective Hamiltonian

$$
H=H_{at}+H_d\ (\text{after }\mathcal U(t))
=\underbrace{\Delta_eP_e}_{\text{level spacing in rotating frame}}+\underbrace{\alpha_f\,\vec S\cdot\vec L}_{\text{SOC fine structure}}
+\frac12\sum_j\big(\mathcal E_j^*P_gd_jP_e+\mathcal E_jP_ed_jP_g\big).
$$

Level spacing in the rotating frame: only the difference in principal quantum number is considered. The effective Hamiltonian treating $H_d$ as a perturbation:

$$
\Delta E=\sum_e\frac{\langle g|H_d|e\rangle\langle e|H_d|g\rangle}{E_g^{at}-E_e^{at}}
\quad\Longrightarrow\quad
\hat H_{\rm eff}=-P_g\hat H_dP_e\,H_{at}^{-1}P_e\hat H_dP_g ,
$$

where the level spacing after going to the Rotating Frame is $\Delta_e+(\text{SOC})$.

$$
\begin{aligned}
\hat H_{\rm eff}&=-P_g\Big(\tfrac12\sum_j(\mathcal E_j^*P_gd_jP_e+\mathcal E_jP_ed_jP_g)\Big)P_eH_{at}^{-1}P_e\,\tfrac12\sum_j\big(\mathcal E_j^*P_gd_jP_e+\mathcal E_jP_ed_jP_g\big)P_g\\
&=-\frac14\sum_{i,j}\mathcal E_i^*\hat D_{ij}\mathcal E_j,\qquad
\hat D_{ij}=P_gd_iP_eH_{at}^{-1}P_ed_jP_g .
\end{aligned}
$$

## 1.11　Scalar Light Shift

$\alpha_f=0$: $\hat H_{at}=\Delta_eP_e$, $H_{at}^{-1}=\Delta_e^{-1}P_e$ $\Rightarrow D_{ij}=\Delta_e^{-1}P_gd_id_jP_g$. $|g\rangle$ has $L=0$ $\Rightarrow$ only diagonal terms:

$$
\hat D_{ij}=-4u_s\delta_{ij},\qquad u_s=-\frac{e^2}{12\Delta_e}\langle g| r^2|g\rangle,\qquad \hat H_{\rm eff}=u_s|\mathcal E|^2 .
$$

Depends only on $|E_0|^2$: the Scalar light shift.

## 1.12　Vector Light Shift

$\alpha_f\neq0$; consider the case $\alpha_f\ll\Delta_e$, i.e. $\vec S\cdot\vec L$ is a perturbation:

$$
\hat H_{at}=\Delta_eP_e+\alpha_f\,\vec S\cdot\vec L=\Delta_e\Big(P_e+\frac{\alpha_f}{\Delta_e}\vec S\cdot\vec L\Big),\qquad
\hat H_{at}^{-1}\approx\Big(\frac{1}{\Delta_e}-\frac{\alpha_f}{\Delta_e^2}\hat S\cdot\hat L\Big)P_e .
$$

$$
\begin{aligned}
D_{ij}&=P_gd_i\frac{1}{\Delta_e}d_jP_g-\frac{\alpha_f}{\Delta_e^2}P_gd_i(\hat S\cdot\hat L)d_jP_g\\
&\quad\text{where}\ P_gd_i(\hat S\cdot\hat L)d_jP_g=\underbrace{P_g(\hat S\cdot\hat L)}_{=0\ (|g\rangle:\,L=0)}d_id_jP_g-P_g\big[(\hat S\cdot\hat L),d_i\big]d_jP_g
=-i\hbar\,\varepsilon_{lim}S_lP_gd_md_jP_g ,
\end{aligned}
$$

using $[\hat L_l,\hat d_i]=i\hbar\,\varepsilon_{lim}\hat d_m$. Hence

$$
D_{ij}=-4u_s\delta_{ij}+i\frac{\hbar\alpha_f}{\Delta_e}\varepsilon_{ijl}S_l(-4u_s)
\simeq-4u_s\Big(\delta_{ij}+i\frac{\hbar\alpha_f}{\Delta_e}\varepsilon_{ijl}S_l\Big),
$$

> **[Light shift]**
> 
> $$\hat H_{\rm eff}=\underbrace{u_s|\mathcal E|^2}_{\text{Scalar Potential}}+\underbrace{iu_v(\vec{\mathcal E}^*\times\vec{\mathcal E})\cdot\vec S}_{\text{Vector Potential}}, \qquad \vec B_{\rm eff}=iu_v(\vec{\mathcal E}^*\times\vec{\mathcal E}):\ \text{Light-induced Zeeman field}.$$
>

Linearly polarized light has no vector term. E.g. for circularly polarized light $\vec{\mathcal E}=\frac{E_0}{\sqrt2}(\vec e_x+i\vec e_y)$, $\vec{\mathcal E}^*\times\vec{\mathcal E}=iE_0^2\vec e_z$: circularly polarized light breaks TRS.

$$
\begin{array}{ccc}
\text{real }\vec B\text{ field} & \text{Light-induced Zeeman Field} & \text{synthetic gauge field } \vec B_{\rm syn}=\nabla\times\vec A_{ii}\\[2pt]
\text{acts on spin degree of atoms} & & \text{acts on spatial motion of atoms}
\end{array}
$$

A Light-induced Zeeman field can simulate magnetic fields much larger than a real $\vec B$ field; both of the first two (real $\vec B$ / Light-induced Zeeman) can generate a Gauge Field ("Synthetic $B$ field") through their spatial dependence.

## Chap. 2　Two Body Interaction

$$
\begin{array}{ll}
\text{Atomic internal structure} & \text{Interatomic interactions}\\
\text{Coulomb (long-range)} & \text{Van der Waals}
\end{array}
$$

Approximations:

1.  Short ranged: finite interaction range $r_0$;

2.  Dilute: mean distance $d\gg r_0$, free moving most of the time;

3.  Low Energy: Ultra cold, kinetic energy $\frac{\hbar^2k^2}{2m}\ll$ the energy scale set by the interaction range $\frac{\hbar^2}{mr_0^2}$ $\Longleftrightarrow$ $kr_0\ll1$.

## 2.1　Phase Shift: Review of Scattering Theory

$$
\Big[-\frac{\hbar^2}{2\bar m}\nabla^2+V(r)\Big]\Psi=E\Psi,\qquad E=\frac{\hbar^2k^2}{2\bar m},\qquad V(r)=0\ \ \text{if } r>r_0 ,
$$

$\bar m$: switching to the center-of-mass frame (reduced mass). Spherically symmetric Potential: $\Psi(\vec r)=\sum_{l=0}^{+\infty}\frac{\chi_{kl}(r)}{kr}P_l(\cos\theta)$, radial Schrödinger Eqn:

$$
\frac{\mathrm d^2}{\mathrm dr^2}\chi_{kl}-\underbrace{\frac{l(l+1)}{r^2}}_{\text{angular centrifugal potential}}\chi_{kl}+\frac{2\bar m}{\hbar^2}\big(E-V(r)\big)\chi_{kl}=0 .
$$

Usually the $s$ wave dominates, $l=0$. The equation $\to$ harmonic oscillation $\to$

$$
\chi_{kl}=A\sin(kr+\delta_k),\quad r>r_0,\qquad \delta_k:\ \text{{Phase Shift}, contains all the information on the interaction effect}.
$$

Boundary condition:

$$
\frac{\chi'(r>r_0)}{\chi(r>r_0)}\Big|_{r=r_0}=\frac{k\cos(kr_0+\delta_k)}{\sin(kr_0+\delta_k)}\simeq\frac{k}{\tan\delta_k}=\frac{\chi'(r< r_0)}{\chi(r< r_0)}\Big|_{r=r_0}\equiv-\frac{1}{a_s},
$$

"$\simeq$": Low-energy $kr_0\ll1$ while $\delta_k$ is finite. Note that $1/a_s$ has dimension $L^{-1}$.

> **[$s$-wave scattering length]**
>
> $a_s$: the **$s$-wave scattering length** (scattering length of the $s$ wave), $\dfrac{k}{\tan\delta_k}\simeq-\dfrac{1}{a_s}$.

## 2.2　Scattering Length

$V(r< r_0)$ is complicated; make the approximation $|V(r< r_0)|\gg\big|\frac{\hbar^2k^2}{2m}\big|$ (also from the Low-Energy Approx.), so that

$$
\frac{\mathrm d^2}{\mathrm dr^2}\chi_{k0}+\frac{2\bar m}{\hbar^2}\big(E-\underbrace{V(r)}_{\text{dominate}}\big)\chi_{k0}=0 \qquad\text{(independent of }E(k)\text{)}.
$$

> **[At low energy $a_s$ is independent of $k$]**
>
> Hence $\chi(r< r_0)$ is almost independent of $E$ $\longrightarrow$ we solve for a single $\chi_{k0}(r< r_0)=\chi(r< r_0)$ $\longrightarrow$ this fixes $\dfrac{\chi'(r< r_0)}{\chi(r< r_0)}\Big|_{r=r_0}=-\dfrac{1}{a_s}$ as a constant independent of $E$ or $k$ (independent of $k$ under the low-energy condition!!).

Or expand $\frac{k}{\tan\delta_k}$ in $E$ or $k^2$:

$$
\frac{k}{\tan\delta_k}\simeq-\frac{1}{a_s}+\frac12r_{\rm eff}k^2\qquad\text{(usually $r_{\rm eff}$ is negligible $\to\tan\delta_k\propto k$)}.
$$

As $a_s\to0$,

$$
\frac{\tan\delta_k}{k}\simeq-a_s-\frac12r_{\rm eff}a_s^2k^2 \qquad\text{(for finite $r_{\rm eff}a_s^2$, $\tan\delta_k\propto k^3$)}.
$$

## 2.3　Universality at Low Energy

Same $a_s$, same $\delta_k(k)$ relation, same Low-energy Physics; and the Short-Range interaction is independent of $E$ (?).

- A few Parameters ($a_s$, $\delta_k$, etc.) $\Rightarrow$ a whole class of phenomena;

- No need to care about the details of the short-range potential $V(r< r_0)$, even if $V_1$ and $V_2$ differ a lot in detail.

## 2.4　$\delta_k\sim k$ Relation

(Assume $a_s$ is known, e.g. for some toy model)

$$
\tan\delta_k=-ka_s\ \begin{cases}
k\ll\frac{1}{a_s}: & \delta_k=-ka_s\\[2pt]
k\gg\frac{1}{a_s}: & \tan\delta_k=\pm\infty,\quad \delta_k=\pm\frac{\pi}{2}
\end{cases}
$$

![Figure 5](/posts/cold-atom-course-notes-1/fig_5.png)

## 2.5　Geometric Memory of $a_s$

$$
\chi(r>r_0)=\sin(kr+\delta_k)\ \xrightarrow{\ kr\ll1\ }\ \sin\delta_k+(\cos\delta_k)\,kr+\cdots
\ \propto\ 1+\frac{k}{\tan\delta_k}r=1-\frac{r}{a_s}.
$$

$a_s$ is the inverse slope of the radial wave function at $r\gtrsim r_0$ ($kr\ll1$); or, equivalently, there is a node at $a_s$, $\chi(r>r_0)=0$. **The "geometric meaning" of $a_s$ $\sim$ the first (pseudo-)node.**

## 2.6　Toy model — finite range attractive square well

**1⃝ Scattering states.** A concrete model $\to$ specific form of $V(r< r_0)$ $\to$ determined $a_s$.

![Figure 6](/posts/cold-atom-course-notes-1/fig_6.png)

$$
\chi(r< r_0)=\sin\Big(\sqrt{\frac{2V_0\bar m}{\hbar^2}}\,r\Big)
$$

Here we used Low-Energy $V_0\gg|E|$ and the boundary condition $\chi(r=0)=0$. Hence

$$
-\frac{1}{a_s}=\frac{k}{\tan\delta_k}=\frac{\chi'(r< r_0)}{\chi(r< r_0)}\Big|_{r\to r_0^-}
=\frac{\sqrt{2V_0\bar m/\hbar^2}}{\tan\big(\sqrt{2V_0\bar m/\hbar^2}\,r_0\big)} ,
$$

where $V_0$ is the parameter of the model.

![Figure 7](/posts/cold-atom-course-notes-1/fig_7.png)

**Universality of Low-Energy Phys in the toy model:** knowing $a_s$ fixes the $\delta_k\sim k$ relation in Low-Energy Phys; and one $a_s$ can correspond to several values of $V_0$ that make the toy model very different (the intersections of the horizontal dashed line with the branches in the figure above). Taking any of these $V_0$, $a_s$ is the same, so the Low-Energy Phys is the same.

Use the first node to understand the $a_s\sim V_0$ variation: with $r_0$ fixed and $V_0$ increasing, in $\chi(r< r_0)$ the phase of $\sin\big(\sqrt{2\bar mV_0/\hbar^2}\,r_0\big)$ grows, and $\chi'(r< r_0)$ contains $\sqrt{\frac{2\bar mV_0}{\hbar^2}}\cos\big(\sqrt{\frac{2\bar mV_0}{\hbar^2}}\,r_0\big)$. So the meaning of $a_s$ as the signed distance to the point where the tangent line at $r_0$, extended, meets the $r$ axis is clear, and hence $a_s\sim V_0$ varies periodically.

**2⃝ Low-Energy Bound State** ($E<0$, $k\to$ imaginary). Now $r>r_0$ decays exponentially:

$$
\chi(r>r_0)=Ae^{-\kappa r},\qquad \kappa=\big(2\bar m|E|/\hbar^2\big)^{1/2}.
$$

Starting from $r>r_0$, we need not solve for $r< r_0$; $a_s$ alone decides the Low-Energy Bound State:

$$
\frac{\chi'(r>r_0)}{\chi(r>r_0)}\Big|_{r\to r_0^+}=-\kappa=-\sqrt{\frac{2\bar m|E|}{\hbar^2}}=-\frac{1}{a_s},\qquad \bar m=\frac m2\ \ \text{(reduced mass)},
$$

> **[Low-energy bound state]**
> 
> $$E=-\frac{\hbar^2}{2\bar ma_s^2}=-\frac{\hbar^2}{ma_s^2},$$
>
> A solution exists only for $a_s>0$ (strictly speaking, a Low-Energy Bound State solution).
>

Note also that the discussion above is within the Low-Energy Range, so as $E_b\to-\infty$ we leave the low-energy regime. The Bound State emerges at $\sqrt{\frac{2\bar mV_0}{\hbar^2}}\,r_0=\frac{\pi}{2}$ and requires $a_s\gg r_0$ (for $a_s\gg r_0$ the Low-energy $E_b$ holds). $a_s\to\infty$ leads to the Scattering Resonance.

## 2.7　Scattering Resonance

> **[Scattering Resonance]**
>
> Three things happen at once:
>
> 1.  $a_s=-\infty\to a_s=+\infty$;
>
> 2.  $\delta_k$ jumps by $\pi$ (if, as $a_s\to\pm\infty$, $\delta_k$ is taken to be essentially independent of $k$, then $\delta_k\to\pm\frac{\pi}{2}$);
>
> 3.  $E_b=0$ bound state emerges.

![Figure 8](/posts/cold-atom-course-notes-1/fig_8.png)

## 2.8　Physical Meaning of $a_s$

**1⃝ $|a_s|\sim$ Scattering intensity.**

Review of Scattering Theory (here we discuss $r>r_0$, the asymptotic solution at $r\to\infty$):

$$
\Psi=e^{ikz}+f(\theta)\frac{e^{ikr}}{r},\qquad f(\theta):\ \text{scattering amplitude}.
$$

Expanding:

$$
\Psi=\frac{1}{2ikr}\sum_{l=0}^{+\infty}(2l+1)P_l(\cos\theta)\Big(e^{i(kr-\frac{l\pi}{2})}-e^{-i(kr-\frac{l\pi}{2})}\Big)+f(\theta)\frac{e^{ikr}}{r}
$$

(one can also do a partial-wave expansion $f_s,f_p,\dots$), equivalent to the earlier expansion in $l$: $\Psi=\sum_{l=0}^{+\infty}\frac{\chi_{kl}(r)}{kr}P_l(\cos\theta)$.

Focus on the $s$-wave:

- Partial-wave method: $\Psi_s=\dfrac{1}{2ikr}\big(e^{ikr}-e^{-ikr}\big)+f_s(\theta)\dfrac{e^{ikr}}{r}=\dfrac{1}{2ikr}\Big[(1+2ikf_s)e^{ikr}-e^{-ikr}\Big]$;

- Solution of the $l$ expansion: $\chi_k^{(s)}=A\sin(kr+\delta_k)$ ($\delta_k$: Short-Range Info) $\Rightarrow$ $\Psi=\dfrac{A}{2ikr}\big(e^{i(kr+2\delta_k)}-e^{-ikr}\big)$, up to a phase.

Comparing the two gives

> **[$s$-wave scattering amplitude]**
> 
> $$f_s(\theta)=\frac{e^{2i\delta_k}-1}{2ik}=-\frac{1}{ik-k/\tan\delta_k}=-\frac{1}{ik+1/a_s}\qquad\text{(independent of }\theta\text{)},$$
> 
> $$\sigma_{\rm tot}=8\pi|f_s|^2\quad\text{identical boson}\qquad(4\pi\ \text{for distinguishable}).$$
>

1.  $|ka_s|\ll1$ (or $|a_s|\ll\frac1k$, a very small $a_s$): $f_s(\theta)\simeq-a_s$, $\sigma=8\pi a_s^2$; here $\sigma_{\rm tot}$ grows with $a_s$. This corresponds to $\sqrt{\frac{2\bar mV_0}{\hbar^2}}\,r_0$ being far from the regions $\pm\frac{\pi}{2}+n\pi$.

![Figure 9](/posts/cold-atom-course-notes-1/fig_9.png)

2.  $|ka_s|\gg1$: $f_s(\theta)\simeq-\frac{1}{ik}$, $\sigma=\frac{8\pi}{k^2}$; here $a_s\to\infty$, in the Resonance region.

![Figure 10](/posts/cold-atom-course-notes-1/fig_10.png)

Conclusion: $a_s$ represents the scattering strength only far from the Resonance region.

**3⃝ $a_s\sim$ attractive & repulsive.** $a_s>0\Longleftrightarrow$ repulsive?

Consider the hard-sphere potential: the boundary condition $\chi_k(r=r_0)=0$ forces $\delta_k=-kr_0$.

![Figure 11](/posts/cold-atom-course-notes-1/fig_11.png)

By the Low-Energy Approx.: $kr_0\ll1$, so $\frac{\tan\delta_k}{k}\approx\frac{\delta_k}{k}=-r_0=-a_s$. Here $a_s=r_0>0$, which indeed corresponds to repulsive $\Rightarrow$ it can be matched to a toy model, reflecting the Universality of Low-E Phys.

Is it then a contradiction that a repulsive potential with $a_s>0$ has a bound state? The Low-E bound state occurs near the Scattering Resonance, where $a_s\to\infty$, $E_b=-\frac{\hbar^2}{2\bar ma_s^2}\to0$ (zero energy); but here $kr_0=ka_s\ll1$, so $a_s$ is very small, and $|E_b|$ is deep enough to break the low-E approx. **In other words, it lies outside the Low-E regime under consideration; there still $\exists$ a deep $E_b$.**

$$
a_s>0\Longleftrightarrow\text{Repulsive}\quad\begin{cases}\text{(1) } ka_s\ll1\ +\ \text{Low-E scattering state}\\ \text{(2) } E_b\ \text{deep enough}\end{cases}
\qquad\text{(far from Resonance)}
$$

> **[Summary: physical meaning of $a_s$]**
> 
> $$\begin{gathered} \text{Far from Resonance (Linear Region)}\begin{cases}\text{(1) } \sigma\propto|a_s|^2\\ \text{(2) } a_s>0\ \text{Repulsive}\end{cases}\\[4pt] \text{Resonance Region}\begin{cases}\text{(1) } \sigma\propto1/k^2\\ \text{(2) } a_s\to\infty\end{cases} \end{gathered}$$
>
> The former corresponds to BEC & Lattice Models (weak interaction?), the latter to the BCS–BEC Crossover.
>

Far from the Resonance Region, i.e. in the linear region: as $a_s\to0$ the range where $ka_s\ll1$ is large, so $\delta_k=-r_0k=-ka_s\approx\tan\delta_k$ (hard sphere).

![Figure 12](/posts/cold-atom-course-notes-1/fig_12.png)

*Labels: 灰带 = gray band.*

## 2.9　Compatibility of a $1/r^\alpha$ potential with a finite interaction range

For $1/r^\alpha$, the solution at $r\to\infty$ also has the forms $\frac{\sin kr}{kr}$, $\frac{\cos kr}{kr}$, with $\tan\delta_k\propto k^{\min\{2l+1,\ \alpha-2\}}$; while a finite range potential gives $\tan\delta_k\propto k^{2l+1}$. For the leading order terms to agree: $2l_{\rm leading}+1\le\alpha-2$. E.g. $s$-wave, $l_{\rm leading}=0\Rightarrow\alpha\ge3$ (Van der Waals $\alpha=6$, reasonable).

## 2.10　Zero-Range Model

Motivation:

- 2-body $\Rightarrow$ Many body: we want to describe all the information of the Model with the $s$-wave scattering length $a_s$ alone (Universality among Low-E Phys);

- Interaction only when $\vec r$ coincide $\Rightarrow r_0\to0$;

- "Effective" requires reproducing 1⃝ the Phase shift $\delta_k$ and 2⃝ the Bound state $E_b$, consistent with $a_s$.

## 2.11　Pseudopotential

**Shortcoming of delta potential $V(\vec r)\propto\delta(\vec r)$:** the Schrödinger equation at $r\to0$. For $r>0$ we normally have $\chi(r)=\sin(kr+\delta_k)$,

$$
\begin{aligned}
\psi(r)=\frac{\chi(r)}{r}=\frac{\sin(kr+\delta_k)}{r}\ &\xrightarrow{\ r\to0\ }\ \frac{\sin\delta_k}{r}+\frac{\cos\delta_k\cdot kr}{r}
=k\cos\delta_k\Big(\frac{\tan\delta_k}{kr}+1\Big)\\
&=k\cos\delta_k\Big(1-\frac{a_s}{r}\Big)=-k\cos\delta_k\,a_s\Big(\frac1r-\frac1{a_s}\Big),
\end{aligned}
$$

$$
\chi(r)\xrightarrow{\ r\to0\ }-ka_s\cos\delta_k\Big(1-\frac{r}{a_s}\Big).
$$

Schrödinger Eqn.:

$$
\Big[-\frac{\hbar^2}{2m}\nabla^2+\Big(V(r)-\frac{\hbar^2k^2}{2m}\Big)\Big]\psi(r)=0 ,
$$

At $r\to0$, $V(r)\psi(r)$ is $\infty\times\infty$.

Suppose we write $V(r)\propto\delta(r)\hat O$, with $\hat O$ removing the $1/r$: $\hat O=\partial_rr$, so that $\hat O\big(\frac1r-\frac1{a_s}\big)=-\frac{1}{a_s}$.

## 2.12　Fermi Pseudo Potential

> **[Fermi Pseudo Potential]**
> 
> $$\hat O(r)=\frac{2\pi\hbar^2a_s}{\bar m}\,\partial_r\cdot r,\qquad V(r)=\delta(r)\,\hat O(r).$$
>

Schrödinger Eqn: $\big[-\frac{\hbar^2}{2\bar m}\nabla^2+V(r)\big]\psi=E\psi$. From $\psi(r)=\frac1r-\frac1{a_s}+o(kr)$, $V(r)\psi(r)=-\frac{2\pi\hbar^2}{\bar m}\delta(r)$, hence

$$
\Rightarrow\quad -\frac{\hbar^2}{2\bar m}\nabla^2\psi=\frac{2\pi\hbar^2}{\bar m}\delta(r).
$$

Drawbacks: complicated! Non-hermitian! Cannot be Second Quantized.

## 2.13　Renormalizable Contact Potential

Use renormalization to cure the short-range divergence of the $\delta(r)$ Potential.

E.g. spin-$\frac12$ fermions:

$$
\hat{\mathcal H}=\underbrace{\int\mathrm d^3r\sum_\sigma\Psi_\sigma^\dagger(\vec r)\Big(-\frac{\hbar^2}{2m}\nabla^2\Big)\Psi_\sigma(\vec r)}_{\text{one-body term}}
+\underbrace{\int\mathrm d^3r_1\int\mathrm d^3r_2\sum_{\sigma,\sigma'}\Psi_\sigma^\dagger(\vec r_1)\Psi_{\sigma'}^\dagger(\vec r_2)V_{\sigma\sigma'}(\vec r_1,\vec r_2)\Psi_{\sigma'}(\vec r_2)\Psi_\sigma(\vec r_1)}_{\text{two-body term}} .
$$

Now let $V(\vec r)=g\delta(\vec r)$; only $\uparrow\downarrow$ interact:

$$
\mathcal H=\int\mathrm d^3r\sum_\sigma\Psi_\sigma^\dagger(\vec r)\Big(-\frac{\hbar^2}{2m}\nabla^2\Big)\Psi_\sigma(\vec r)
+g\int\mathrm d^3r\,\Psi_\uparrow^\dagger(\vec r)\Psi_\downarrow^\dagger(\vec r)\Psi_\downarrow(\vec r)\Psi_\uparrow(\vec r),
$$

The spatial form can express the spatial dependence of the $\delta(\vec r)$ potential. Switch to momentum space (this requires translation symmetry of the system, hence momentum conservation):

$$
\psi_\sigma(\vec r)=\frac{1}{\sqrt V}\int\mathrm d^3k\,e^{i\vec k\cdot\vec r}\psi_\sigma(\vec k)=\frac{1}{\sqrt V}\sum_{\vec k}e^{i\vec k\cdot\vec r}\psi_\sigma(\vec k),
$$

so that

$$
\hat{\mathcal H}=\sum_\sigma\sum_{\vec k}\frac{\hbar^2k^2}{2m}\psi_\sigma^\dagger(\vec k)\psi_\sigma(\vec k)
+\underbrace{\frac{g}{V}\sum_{\vec k}\sum_{\vec k_1,\vec k_2}\Psi^\dagger_{\frac{\vec k}{2}+\vec k_1,\uparrow}\Psi^\dagger_{\frac{\vec k}{2}-\vec k_1,\downarrow}\Psi_{\frac{\vec k}{2}-\vec k_2,\downarrow}\Psi_{\frac{\vec k}{2}+\vec k_2,\uparrow}}_{\text{scattering process}},
\qquad \vec k:\ \text{c.o.m.\ momentum}.
$$

Integrating one $\int\mathrm d^3r\to\delta(\vec k_1-\vec k_2)$ cancels one $\int\mathrm d^3k$; the 4 $\psi$'s give 4 factors of $1/\sqrt V$, $\int\mathrm d^3r$ cancels one $V$, and out comes a momentum conservation.

## 2.14　2-body scattering T-matrix

Why the T-matrix: we have $f=\dfrac{m}{4\pi\hbar^2}T_2$ (**check against the scattering amplitude**). $k_1=k_2$ (Energy conservation): on-shell scattering.

![Figure 13](/posts/cold-atom-course-notes-1/fig_13.png)

*Labels: 一阶过程 = first-order process, 二阶过程 = second-order process.*

$\vdots$ like a geometric series $\Rightarrow$

$$
T_2=g+\frac1V\sum_pg\,\frac{1}{E-\frac{\hbar^2p^2}{2\bar m}}\,g+\cdots
$$

Schwinger–Dyson equation $\Rightarrow$

$$
T_2=g+\frac1V\sum_pg\,\frac{1}{E-\frac{\hbar^2p^2}{2\bar m}}\,T_2,\qquad
\text{hence}\quad T_2(E)=\frac{g}{1-\frac gV\sum_p\frac{1}{E-\frac{\hbar^2p^2}{2\bar m}+i0^+}} .
$$

## 2.15　ultraviolet divergence

$$
\frac1V\sum_p\frac{1}{E-\frac{\hbar^2p^2}{2\bar m}}\ \propto\ \int_0^{+\infty}p^2\mathrm dp\,\frac{1}{E-\frac{\hbar^2p^2}{2\bar m}}
$$

The integral diverges as $p\to\infty$, i.e. at high energy, because things go wrong at (zero) short range / high E: the ultraviolet Divergence. **There is also an Infrared Divergence, where low-energy / large-scale Phys goes wrong (encountered in BEC).**

Because $\delta(r)$ is uniformly distributed in $k$-space, even very large $k$ carries an interaction of equal weight. In reality, $V(k)$ should go to 0 at high energy.

![Figure 14](/posts/cold-atom-course-notes-1/fig_14.png)

Dilemma: 1⃝ we need to neglect the details of $r< r_0$; 2⃝ we need, for the short-range potential $V(r< r_0)$, the details of its $k$-space **cut off**.

## 2.16　Renormalization

$$
\begin{aligned}
T_2(E)&=\frac{1}{\frac1g-\frac1V\sum_p\frac{1}{E-\frac{\hbar^2p^2}{2\bar m}}}
=\frac{1}{\Big(\frac1g+\frac1V\sum_p\frac{1}{\frac{\hbar^2p^2}{2\bar m}}\Big)-\frac1V\Big(\sum_p\frac{1}{E-\frac{\hbar^2p^2}{2\bar m}}+\sum_p\frac{1}{\frac{\hbar^2p^2}{2\bar m}}\Big)} ,
\end{aligned}
$$

The second bracket cancels at high energy. Specifically,

$$
\sum_p\frac{1}{E-\frac{\hbar^2p^2}{2\bar m}}+\sum_p\frac{1}{\frac{\hbar^2p^2}{2\bar m}}=-\frac{ikm}{4\pi\hbar^2}V,\qquad m=2\bar m,
$$

so that

$$
T_2(E)=\frac{1}{\frac1g+\frac1V\sum_p\frac{1}{\hbar^2p^2/m}+\frac{ikm}{4\pi\hbar^2}} .
$$

On the other hand, we need to reproduce $f=\dfrac{1}{\frac{1}{a_s}+ik}$, $f=\dfrac{m}{4\pi\hbar^2}T_2$, i.e. $T_2=\dfrac{1}{\frac{m}{4\pi\hbar^2}\big(\frac1{a_s}+ik\big)}$.

This gives the renormalization identity (linking $g$ to the Model's only effective parameter, the scattering length $a_s$):

> **[Renormalization identity]**
> 
> $$\frac{m}{4\pi\hbar^2a_s}=\frac1g+\frac1V\sum_p\frac{1}{\hbar^2p^2/m} .$$
>

So we can first take $V=g\delta(r)$ as an effective zero-range potential; later, when we meet a divergence of the form $\sum_p\frac{1}{p^2}$ (Ultraviolet divergence), or when we want to switch to a description in terms of $a_s$, we just use the Renormalization Relation above.

$$
\left.\begin{array}{c}
\text{Localize some theory}\\ \downarrow\\ \text{ultraviolet divergence}\\ \downarrow\\ \text{Using Renormalization Relation between $g$ \& parameter $a_s$}\\ \downarrow\\ \text{absorb the divergence into } g
\end{array}\right\}\ \text{Renormalization Theory}
$$

If the many-body problem can be handled this way $\to$ renormalizable, e.g. spin-$\frac12$ fermions; if not, then an extra-high energy scale has emerged in the few/many-body system, e.g. the 3-body boson problem.

## 3　Interacting Bosons & BEC

## 3.1　Definition of interacting BEC

one-body density matrix:

$$
\rho(\vec r,\vec r')=N\int\mathrm d^3r_2\cdots\mathrm d^3r_N\sum_sp_s\,\Psi_s^*(\vec r,\vec r_2,\dots,\vec r_N)\Psi_s(\vec r',\vec r_2,\dots,\vec r_N)
=\langle \hat\Psi^\dagger(\vec r)\hat\Psi(\vec r')\rangle ,
$$

The former is the many-body wave-function representation, the latter the 2nd quantized form. Diagonalization:

$$
\rho(\vec r,\vec r')=\sum_iN_i\,\psi_i^*(\vec r)\psi_i(\vec r') ,
$$

In the $\{\psi_i\}$ basis, $\rho$ has only diagonal terms, with no correlation between modes; $N_i$ is the occupation number of mode $\psi_i$.

> **[Definition of BEC]**
> 
> $$\lim_{N\to\infty}\frac{N_i}{N}\ \longrightarrow\ \begin{cases} \text{all }0: & \text{normal}\\ \text{exactly 1 nonzero}: & \text{simple BEC}\\ \text{}>1\text{ nonzero}: & \text{fragmented BEC} \end{cases}$$
>

BEC corresponds to Off-Diagonal Long Range Order, visible in the correlations; one can further use the many-body $\hat\rho$ to define simple BEC of different orders.

## 3.2　Simple BEC wavefunction reconstruction

$$
\rho(\vec r,\vec r')\simeq N_0\,\psi^*(\vec r)\psi(\vec r')\simeq N\psi^*(\vec r)\psi(\vec r')
$$

We only study low-energy, long-wavelength excitations, so the approximation is reasonable.

1.  pure product state: $\Psi(\vec r_1,\dots,\vec r_N)=\prod_{i=1}^N\psi(\vec r_i)$ $\Rightarrow$ Hydrodynamics Method;

2.  coherent state: $|\Psi\rangle=e^{\int\mathrm d^3r\sqrt{N_0}\,\psi(\vec r)\hat\Psi^\dagger(\vec r)}|0\rangle$ $\Rightarrow$ Bogoliubov Method.

**$\Rightarrow$ Both end up with the same low-energy excitations.**

## 3.3　Hydrodynamic Theory

Use the pure product state $\Psi(\vec r_1,\dots,\vec r_N)=\prod_{i=1}^N\psi(\vec r_i)$ (all in the same mode $\psi$). With the Pseudo-potential:

$$
\hat{\mathcal H}=\sum_{i=1}^N\Big(\frac{\hat p_i^2}{2m}+V(\vec r_i)\Big)+\sum_{i< j}\frac{4\pi\hbar^2a_s}{m}\delta(\vec r_{ij})\frac{\partial}{\partial r_{ij}}r_{ij}
$$

Only long wavelengths are considered, so $\frac{\partial}{\partial r_{ij}}r_{ij}$ vanishes (i.e. $\Psi$ varies in space more slowly than $r_{ij}$, so it is essentially unchanged by the operator).

$$
\begin{aligned}
\mathcal E&=\frac{\langle \Psi|\hat{\mathcal H}|\Psi\rangle}{\langle \Psi|\Psi\rangle}=N\int\mathrm d^3r\,\psi^*(\vec r)\Big(-\frac{\hbar^2\nabla^2}{2m}+V(\vec r)\Big)\psi(\vec r)\\
&\quad+\frac{N(N-1)}{2}\,\frac{4\pi\hbar^2a_s}{m}\int\mathrm d^3r_1\mathrm d^3r_2\,\psi^*(\vec r_1)\psi^*(\vec r_2)\delta(\vec r_{12})\psi(\vec r_2)\psi(\vec r_1),
\end{aligned}
$$

Then

$$
\frac{\mathcal E}{N}=\int\mathrm d^3r\Big[\psi^*(\vec r)\Big(-\frac{\hbar^2\nabla^2}{2m}+V(\vec r)\Big)\psi(\vec r)+\frac{N-1}{2}\frac{4\pi\hbar^2a_s}{m}|\psi(\vec r)|^4\Big].
$$

**Extremize by varying with respect to $\psi^*(\vec r)$:**

$$
\frac{\delta}{\delta\psi^*(\vec r)}\Big(\frac{\mathcal E}{N}\Big)=\Big(-\frac{\hbar^2\nabla^2}{2m}+V(\vec r)\Big)\psi(\vec r)+NU|\psi|^2\psi .
$$

Adding the constraint of fixed total particle number, $\delta\mathcal E-\mu\delta N=0$, and redefining $\sqrt N\psi$ as $\psi$, we get

> **[Time-Independent GP Equation (with $\mu$)]**
> 
> $$\Big[-\frac{\hbar^2}{2m}\nabla^2+V(\vec r)\Big]\psi+U|\psi|^2\psi=\mu\psi$$
>

$U|\psi|^2\psi$: the extra interaction term describing macro-occupation. **$\mu$ comes from particle-number conservation. For the Ground state with $n=n_0$, $V_s=0$, $Un_0\psi=\mu\psi$, so $\mu=Un_0$.**

The corresponding Time-dependent GP Eqn.:

$$
\Big(-\frac{\hbar^2\nabla^2}{2m}+V(\vec r)\Big)\psi+U|\psi|^2\psi=i\hbar\frac{\partial\psi}{\partial t} .
$$

TIGPE $\Rightarrow$ determines the ground-state distribution; TDGPE $\Rightarrow$ computes the low-energy excitations.

## 3.4　Time-dependent GP Eqn $\to$ Hydrodynamic Eqn

Substitute $\psi=\sqrt n\,e^{i\theta}$ into the equation. **For a plane wave $e^{i\vec k\cdot\vec r}$, $\theta=\vec k\cdot\vec r$, so by analogy $\nabla\theta=\vec k\Rightarrow$ define $\vec v_s\equiv\frac{\hbar\nabla\theta}{m}$.**

Real part:

$$
\hbar\frac{\partial\theta}{\partial t}=-\Big[-\frac{\hbar^2}{2m}\frac{1}{\sqrt n}\nabla^2\sqrt n+\frac12mv_s^2+V(\vec r)+Un\Big]
$$

> **[Hydrodynamic equations]**
> 
> $$m\frac{\partial\vec v_s}{\partial t}=-\nabla\Big(\underbrace{-\frac{\hbar^2}{2m}\frac{1}{\sqrt n}\nabla^2\sqrt n}_{\text{Quantum Pressure}}+\underbrace{\tfrac12mv_s^2}_{\text{Kinetic}}+\underbrace{V(\vec r)}_{\text{Trap}}+\underbrace{Un}_{\text{Interacting}}\Big)\quad\text{(Newton's equation)},$$
> 
> $$\frac{\partial n}{\partial t}+\nabla\cdot(n\vec v_s)=0\quad\text{(imaginary part, continuity equation)}.$$
>

Summary: a BEC comes with built-in "fluid" properties. (Strong interaction can also give similar hydrodynamical behavior.)

## 3.5　$V(\vec r)=0$

For $V(\vec r)=0$ we have $\mu=Un_0$, $n_0=|\psi|^2$. Ground state $\Rightarrow$ uniform $n=n_0$, $\vec v_s=0$; low-energy excitation $\Rightarrow$ $n=n_0+\delta n$. The Hydrodynamical Eqn. then reads:

$$
\begin{cases}
m\dfrac{\partial\vec v_s}{\partial t}=-\nabla\Big(-\dfrac{\hbar^2}{2m}\dfrac{1}{\sqrt n}\nabla^2\sqrt n+\dfrac12mv_s^2+V(\vec r)+Un\Big)\\[8pt]
\dfrac{\partial n}{\partial t}+\nabla\cdot(n\vec v_s)=0
\end{cases}
$$

$\nabla^2\sqrt n$ and $v_s^2$ are second-order small quantities, and $V(\vec r)=0$.

$$
\Rightarrow\ \begin{cases} m\dfrac{\partial\vec v_s}{\partial t}=-U\nabla\delta n\\[6pt] \dfrac{\partial\delta n}{\partial t}=-\nabla\cdot(n_0\vec v_s)\end{cases}
\ \overset{\text{combine}}{\Longrightarrow}\ \frac{\partial^2\delta n}{\partial t^2}-\frac{Un_0}{m}\nabla^2\delta n=0\quad\text{(wave equation)}.
$$

So for $V(\vec r)=0$, the low-energy excitations of an Interacting BEC are wave-like (this requires $U$). Whereas in an ordinary normal phase (e.g. a gas), heat and Brownian motion propagate according to the diffusion equation:

$$
\frac{\partial W}{\partial t}-D\nabla^2W=0 .
$$

In the 2-fluid model we will see heat transfer change from diffusive transfer $\to$ wave-like transfer (superfluid transition). **Note that we are not yet considering the normal–BEC transition, only the BEC itself.**

## 3.6　phonon mode

> **[phonon mode]**
> 
> $$\frac{\partial^2\delta n}{\partial t^2}-\frac{Un_0}{m}\nabla^2\delta n=0\ \Rightarrow\ \text{phonon mode, linear dispersion:}\quad \omega(\vec k)=\sqrt{Un_0/m}\,|\vec k|$$
>
> (Goldstone mode).
>

## 3.7　Superfluidity & Critical Velocity

moving impurity in BEC:

$$
\begin{cases} m_0\vec v_i=m_0\vec v_f+\vec q & \text{(momentum conservation)}\\[2pt] \dfrac{m_0v_i^2}{2}=\dfrac{m_0v_f^2}{2}+c|\vec q| & \text{(energy conservation)}\end{cases}
$$

$\vec v_f=\vec v_i-\vec q/m_0\Rightarrow\vec v_i\cdot\vec q-c|\vec q|=\frac{q^2}{2m_0}$, which has no solution for $|\vec v_i|< c$. So the impurity's movement does not excite the BEC, and it feels no friction. $c=\sqrt{Un_0/m}$ is also the superfluid critical velocity.

> **[Landau criterion for SF critical velocity]**
>
> For a more general Dispersion $\longrightarrow$ critical velocity $v_c=\min\Big(\dfrac{\varepsilon(\vec q)}{|\vec q|}\Big)$.

## 3.8　Thomas–Fermi Distribution

$$
\begin{cases}
m\dfrac{\partial\vec v_s}{\partial t}=-\nabla\Big(-\dfrac{\hbar^2}{2m}\dfrac{1}{\sqrt n}\nabla^2\sqrt n+\dfrac12mv_s^2+V(\vec r)+Un\Big)\\[8pt]
\dfrac{\partial n}{\partial t}+\nabla\cdot(n\vec v_s)=0
\end{cases}
$$

Neglect the Quantum pressure term; the ground state should then have $\vec v_s=0$, so

$$
n_0(\vec r)=\frac{\mu-V(\vec r)}{U}\qquad\text{(}\mu\text{ from total particle-number conservation)}.
$$

$\mu< V(\vec r)$: $n_0(\vec r)=0$; $\mu=V(R)$ gives the BEC boundary. For a harmonic trap, $n_0(\vec r)$ has the shape of an inverted parabola $\to$ the **Thomas–Fermi Distribution**. If $V(\vec r)=\frac12m\omega^2r^2$, then $\mu=\frac12m\omega^2R^2$.

## 3.9　Can the Quantum Pressure & Kinetic terms be neglected?

Total particle number $N=\int\mathrm d^3r\,n_0(\vec r)=\int4\pi r^2\mathrm dr\,\frac{\frac12m\omega^2(R^2-r^2)}{U}\propto R^5\ \Rightarrow\ R\propto N^{1/5}$.

$$
m\frac{\partial\vec v_s}{\partial t}=-\nabla\Big(\underbrace{-\frac{\hbar^2}{2m}\frac{1}{\sqrt n}\nabla^2\sqrt n}_{\text{Quantum Pressure}}+\underbrace{\tfrac12mv_s^2}_{\text{Kinetic}}+\underbrace{V(\vec r)}_{\text{Trap}}+\underbrace{Un}_{\text{Interacting}}\Big)
$$

$$
\begin{array}{lll}
\text{Interaction}: & UnN\sim U\dfrac{N}{R^3}N\sim N^{7/5} & \\[4pt]
\text{Potential}: & V_{\rm tot}\sim\frac12m\omega^2R^2\cdot N\sim N^{7/5} & \Big\}\ \text{dominate and compete}\\[4pt]
\text{Kinetic}: & K\sim\dfrac{\hbar^2}{m}(\nabla\theta)^2N\sim\dfrac{1}{R^2}N\sim N^{3/5} & \\[4pt]
\text{Quantum Pressure}: & \Big(\dfrac{1}{\sqrt n}\nabla^2\sqrt n\Big)N\sim\dfrac{1}{R^2}N\sim N^{3/5} &
\end{array}
$$

In the thermodynamic limit, $N\to\infty$, the Kinetic Energy & Quantum Pressure can be neglected.

For a non-interacting BEC ($U=0$, the above discussion fails): kinetic energy v.s. harmonic trap $\Rightarrow$ Gaussian density distribution.

For an interacting BEC, the GS kinetic energy is negligible and it becomes interaction v.s. trap $\Rightarrow$ inverted parabola.

![Figure 15](/posts/cold-atom-course-notes-1/fig_15.png)

## 3.10　Low-Energy Excitations in a Harmonic Trap

Similarly, add some density fluctuation:

$$
n(\vec r,t)=n_0(\vec r)+\delta n=\frac{\mu-V(\vec r)}{U}+\delta n(\vec r,t).
$$

The fluid equations then give

$$
\frac{\partial^2\delta n}{\partial t^2}=\nabla\Big[\Big(\frac{\mu-V(\vec r)}{m}\Big)\nabla\delta n\Big]
=\nabla\Big(\frac{\mu-V(\vec r)}{m}\Big)\cdot\nabla\delta n+\frac{Un_0(\vec r)}{m}\nabla^2\delta n .
$$

$n_0(\vec r)$ varies in space at a rate $\sim1/R$; $\nabla\delta n\sim k\delta n$, wave propagation.

1.  $k\gg1/R$: it becomes $\frac{\partial^2}{\partial t^2}\delta n-c^2(\vec r)\nabla^2\delta n=0$, $c(\vec r)=\sqrt{Un_0(\vec r)/m}$, a local sound velocity.

2.  For $k\sim1/R$, the first term becomes important and collective modes appear. E.g. $V(\vec r)=\frac12m\omega_0^2r^2$, $\delta n=P_l^{2n_r}(r/R)\,r^lY_{lm}(\theta,\phi)$.

$$
\omega(n_r,l)=\omega_0\sqrt{2n_r^2+2n_rl+3n_r+l}\qquad\text{vs.}\qquad \omega(n_r,l)=\omega_0(2n_r+l)\ \ \text{(non-interacting)},
$$

$$
\begin{cases} n_r=0: & \text{surface mode: dipole, quadrupole, breathing}\\ n_r\neq0: & \text{compressional mode}\end{cases}
$$

## 3.11　Anisotropic Expansion & inverted aspect ratio after TOF

trap potential turned off $\Rightarrow$ acceleration $\propto\nabla(Un_0)$. For an anisotropic trap potential

$$
V(\vec r)=\frac12m\omega_z^2z^2+\frac12m\omega_\perp^2(x^2+y^2),\qquad \omega_z\ll\omega_\perp,
$$

we have $R_z=\sqrt{\frac{2\mu}{m\omega_z^2}}\gg R_\perp=\sqrt{\frac{2\mu}{m\omega_\perp^2}}$, hence $\partial_zn_0\ll\partial_{x,y}n_0\Rightarrow$ after TOF, $v_z\ll v_{x,y}$.

![Figure 16](/posts/cold-atom-course-notes-1/fig_16.png)

## 3.12　2-fluid hydrodynamics

(There is a sound velocity at room temperature too, because one mode present at $T< T_c$ has been neglected.)

$$
\text{2-fluid}\ \to\ \text{SF component}\ \&\ \text{normal component};
$$

$$
\text{SF}:\ \begin{cases}\text{1st}\\ \text{2nd}\end{cases}\text{sound wave}\ \longleftarrow\ \text{hybridized heat \& density}.
$$

$\downarrow$ Heating up into the Normal phase: one becomes a pure density wave (sound wave), the other becomes a heat wave (wave $\to$ diffusive transition). (At room temperature heat propagates diffusively.)

## 3.13　Bogoliubov Theory

(Spinless boson, uniform system)

$$
\hat H=\sum_k(\epsilon_k-\mu)\hat a_k^\dagger\hat a_k+\underbrace{\frac{g}{2V}\sum_{\substack{k_1k_2k_3k_4\\k_1+k_2=k_3+k_4}}\hat a_{k_1}^\dagger\hat a_{k_2}^\dagger\hat a_{k_3}\hat a_{k_4}}_{\text{(perturbation)}},\qquad \epsilon_k=\frac{\hbar^2k^2}{2m}.
$$

non-interacting limit GS $\to$ all in the zero-momentum state. Use a coherent state as $|G_0\rangle\propto e^{\sqrt{N_0}\,a_{k=0}^\dagger}|0\rangle$, $N_0\simeq N$:

$$
\langle G_0|\hat a_{k=0}|G_0\rangle=\langle G_0|\hat a^\dagger_{k=0}|G_0\rangle=\sqrt{N_0},\qquad \langle G_0|\hat a_{k=0}^\dagger\hat a_{k=0}|G_0\rangle=N .
$$

0-th order:

$$
\frac{\mathcal E}{V}=\underbrace{-\mu n_0+\frac U2n_0^2}_{\text{mean field energy density}}\qquad\text{(just replace all $\hat a_k^\dagger$, $\hat a_k$ by $\sqrt{N_0}$)}.
$$

Minimizing $\frac{\mathcal E}{V}$ for the ground state $\Rightarrow\mu=Un_0$.

Next order, consider nonzero momenta:

$$
\hat H=\sum_k(\epsilon_k-\mu)a_k^\dagger a_k+\frac{U}{2V}\sum_{k_1+k_2=k_3+k_4}a_{k_1}^\dagger a_{k_2}^\dagger a_{k_3}a_{k_4}
$$

Among the four operators, take one pair with $k$ and one pair with $0$ (the two momenta being $\pm k$). Hence

$$
\hat H_{\rm Bog}=\sum_{k\neq0}(\epsilon_k-\mu+2Un)a_k^\dagger a_k+\underbrace{\frac{Un}{2}\sum_{k\neq0}\big(a_k^\dagger a_{-k}^\dagger+a_{-k}a_k\big)}_{\text{particle-number non-conserving processes}}
$$

Here the $k=0$ part has been dropped. It can be diagonalized $\Rightarrow$

$$
\begin{aligned}
\hat H_{\rm Bog}&=\sum_{k\neq0}(\epsilon_k+Un)a_k^\dagger a_k+\frac{Un}{2}\sum_{k\neq0}\big(a_k^\dagger a_{-k}^\dagger+a_{-k}a_k\big)\\
&=\frac12\sum_{k\neq0}\begin{pmatrix}a_k^\dagger & a_{-k}\end{pmatrix}\begin{pmatrix}\epsilon_k+Un & Un\\ Un & \epsilon_{-k}+Un\end{pmatrix}\begin{pmatrix}a_k\\ a_{-k}^\dagger\end{pmatrix}.
\end{aligned}
$$

(Proof)

$$
\begin{aligned}
&\frac12\sum_{k\neq0}\begin{pmatrix}a_k^\dagger & a_{-k}\end{pmatrix}\begin{pmatrix}(\epsilon_k+Un)a_k+Un\,a_{-k}^\dagger\\ Un\,a_k+(\epsilon_k+Un)a_{-k}^\dagger\end{pmatrix}\\
&=\frac12\Big[\sum_{k\neq0}(\epsilon_k+Un)\big(a_k^\dagger a_k+a_{-k}a_{-k}^\dagger\big)+\sum_{k\neq0}Un\big(a_k^\dagger a_{-k}^\dagger+a_{-k}a_k\big)\Big]\\
&\xrightarrow{\ \text{dropping one }\sum_{k\neq0}(\epsilon_k+Un)\ }\ \sum_{k\neq0}(\epsilon_k+Un)a_k^\dagger a_k+\frac{Un}{2}\sum_{k\neq0}\big(a_k^\dagger a_{-k}^\dagger+a_{-k}a_k\big).
\end{aligned}
$$

Let

$$
\begin{cases} a_k=u_k\alpha_k-v_k\alpha_{-k}^\dagger\\ a_{-k}^\dagger=-v_k\alpha_k+u_k\alpha_{-k}^\dagger\end{cases}\qquad
u_k^2=\frac12\Big(\frac{\epsilon_k+Un}{\mathcal E_k}+1\Big),\quad v_k^2=\frac12\Big(\frac{\epsilon_k+Un}{\mathcal E_k}-1\Big),
$$

> **[Bogoliubov transformation]**
> 
> $$\begin{pmatrix}a_k\\ a_{-k}^\dagger\end{pmatrix}=\begin{pmatrix}u_k & -v_k\\ -v_k & u_k\end{pmatrix}\begin{pmatrix}\alpha_k\\ \alpha_{-k}^\dagger\end{pmatrix}$$
>

Hence

$$
\begin{aligned}
H&=\frac12\sum_{k\neq0}\begin{pmatrix}\alpha_k^\dagger & \alpha_{-k}\end{pmatrix}\begin{pmatrix}u_k & -v_k\\ -v_k & u_k\end{pmatrix}^{\!\dagger}
\begin{pmatrix}\epsilon_k+Un & Un\\ Un & \epsilon_k+Un\end{pmatrix}\begin{pmatrix}u_k & -v_k\\ -v_k & u_k\end{pmatrix}\begin{pmatrix}\alpha_k\\ \alpha_{-k}^\dagger\end{pmatrix}\\
&=\frac12\sum_{k\neq0}\begin{pmatrix}\alpha_k^\dagger & \alpha_{-k}\end{pmatrix}\begin{pmatrix}u_k & -v_k\\ -v_k & u_k\end{pmatrix}
\begin{pmatrix}(\epsilon_k+Un)u_k-Unv_k & -(\epsilon_k+Un)v_k+Unu_k\\ -(\epsilon_k+Un)v_k+Unu_k & (\epsilon_k+Un)u_k-Unv_k\end{pmatrix}\begin{pmatrix}\alpha_k\\ \alpha_{-k}^\dagger\end{pmatrix}\\
&=\frac12\sum_{k\neq0}\begin{pmatrix}\alpha_k^\dagger & \alpha_{-k}\end{pmatrix}
\begin{pmatrix}\cdots & Un(u_k^2+v_k^2)-2(\epsilon_k+Un)u_kv_k\\ \cdots & (\epsilon_k+Un)(u_k^2+v_k^2)-2Unu_kv_k\end{pmatrix}\begin{pmatrix}\alpha_k\\ \alpha_{-k}^\dagger\end{pmatrix}.
\end{aligned}
$$

Diagonalization: $Un(u_k^2+v_k^2)-2(\epsilon_k+Un)u_kv_k=0$, $u_k^2-v_k^2=1$,

> **[Bogoliubov dispersion]**
> 
> $$u_k^2=\frac12\Big(\frac{\epsilon_k+Un}{\mathcal E_k}+1\Big),\quad v_k^2=\frac12\Big(\frac{\epsilon_k+Un}{\mathcal E_k}-1\Big),\quad \mathcal E_k=\sqrt{\epsilon_k(\epsilon_k+2Un)},$$
> 
> $$H=\sum_{k\neq0}\mathcal E_k\alpha_k^\dagger\alpha_k+\underbrace{\frac12\sum_{k\neq0}\big(\mathcal E_k-(\epsilon_k+Un)\big)}_{\text{zero-point energy}} .$$
>

Only now does $\alpha_k$ have a well-defined dispersion relation $\mathcal E_k=\sqrt{\epsilon_k(\epsilon_k+2Un)}$ (Quasi-Particle). The **quasiparticle ground state** satisfies $\alpha_k|G\rangle=0$, so

$$
{}|G\rangle=e^{\sqrt{N_0}\,a_{k=0}^\dagger}\,e^{-\sum_{k\neq0}\frac{v_k}{u_k}a_k^\dagger a_{-k}^\dagger}|0\rangle .
$$

### The Healing Length

$$
\text{Dispersion}:\ \mathcal E_k=\sqrt{\epsilon_k(\epsilon_k+2Un)}\ \sim\ \begin{cases}\sqrt{2Un\epsilon_k}=\hbar\sqrt{\frac{Un}{m}}\,|k|, & \epsilon_k\ll Un\\[4pt] \epsilon_k\propto|k|^2, & \epsilon_k\gg Un\end{cases}
$$

> **[Healing length and sound velocity]**
>
> There is an intermediate crossover: $\dfrac{\hbar^2}{2m\xi^2}=Un_0\ \Rightarrow\ \xi$: the **healing length**. The sound velocity of the linear dispersion is $c=\sqrt{Un/m}$, the same as the Hydrodynamics result.

$$
\begin{array}{c|cc}
 & u_k^2=\frac12\big(\frac{\epsilon_k+Un}{\mathcal E_k}+1\big) & v_k^2=\frac12\big(\frac{\epsilon_k+Un}{\mathcal E_k}-1\big)\\\hline
k\to0 & \sim c/|k| & \sim c/|k|\ \ (\Rightarrow\text{they differ by 1})\\
k\to\infty & 1 & 0
\end{array}
$$

### Zero-Point Energy Correction — Lee–Huang–Yang correction

$$
E_0=\frac12\sum_{k\neq0}(\mathcal E_k-\epsilon_k-gn_0)=\frac12\sum_k\frac{-(gn_0)^2}{\mathcal E_k+\epsilon_k+gn_0}
$$

using $\big(\mathcal E_k-(\epsilon_k+gn_0)\big)\big(\mathcal E_k+(\epsilon_k+gn_0)\big)=\mathcal E_k^2-(\epsilon_k+gn_0)^2=-(gn_0)^2$. Adding the 0-momentum energy:

$$
\frac{\mathcal E}{V}=\frac{gn^2}{2}+\frac{1}{2V}\sum_{k\neq0}\frac{-(gn)^2}{\mathcal E_k+\epsilon_k+gn}
\ \xrightarrow{\ k\to\infty\ }\ \propto\sum_{k\neq0}\frac{m}{\hbar^2k^2}\quad\text{(diverges at }k\to\infty\text{)}.
$$

renormalization $\Rightarrow g=U+\frac{U^2}{V}\sum_k\frac{1}{2\epsilon_k}$, hence

> **[Lee–Huang–Yang]**
> 
> $$\frac{\mathcal E_{\rm LHY}}{V}=\frac{Un^2}{2}+\frac{(Un)^2}{2V}\sum_k\Big(\frac{1}{2\epsilon_k}-\frac{1}{\mathcal E_k+\epsilon_k+Un}\Big)=\frac{Un^2}{2}\Big(1+\frac{128}{15\sqrt\pi}\sqrt{na_s^3}\Big).$$
>

**Summary: use Renormalization to fix the diverged vacuum energy, turning $g$ into $U$ & $a_s$.** When the GS is non-degenerate the correction is quantitative; when degenerate, qualitative.

### Quantum Depletion

Quantum Depletion: the number of particles occupying finite momentum. Since Bogoliubov is a Perturbative theory, we should have $N_{dp}\ll N$. $|G\rangle$ is not the Boson's vacuum state, but the QP's vacuum state.

$$
N_{dp}=\langle G|\sum_{k\neq0}a_k^\dagger a_k|G\rangle=\sum_kv_k^2,\qquad
{}|G\rangle=e^{\sqrt{N_0}\,a_{k=0}^\dagger}e^{-\sum_{k\neq0}\frac{v_k}{u_k}a_k^\dagger a_{-k}^\dagger}|0\rangle .
$$

Hence

$$
n_{dp}=\frac1V\sum_{k\neq0}v_k^2=\frac{1}{3\pi^2}\Big(\frac{mc}{\hbar}\Big)^3\propto\frac{1}{\xi^3}.
$$

> **[A prerequisite for Bogoliubov self-consistency]**
>
> One of the conditions for perturbation theory to hold: $\dfrac{n_{dp}}{n}\propto\dfrac{d^3}{\xi^3}\ll1$, i.e. $d\ll\xi$ ($d$ the mean spacing), which holds for $na_s^3\ll1$.

Next consider the divergence problem of $\sum_{k\neq0}v_k^2$. Already discussed:

$$
\begin{cases}
k\to0: & v_k^2\to1/k,\quad \begin{cases}\text{3D}: & \int_0\frac1k\,\mathrm d^3k\ \text{Converge}\\ \text{1D}: & \int_0\frac1k\,\mathrm dk\ \text{Diverge}\ \ \text{(infrared divergence, no BEC in 1D)}\end{cases}\\[10pt]
k\to\infty: & v_k^2\to1/k^4,\quad \text{so for }\le\text{3D all Converge}
\end{cases}
$$

In 3D there is neither infrared nor ultraviolet divergence $\Rightarrow$ self-consistent Quantum depletion.

### The Beliaev–Landau Damping

Consider higher-order perturbation. Now take 3 nonzero momenta:

$$
V_{\rm int}=\frac{g\sqrt{N_0}}{V}\sum_{k_1k_2k_3}\big(a_{k_1}^\dagger a_{k_2}^\dagger a_{k_3}+a_{k_1}^\dagger a_{k_2}a_{k_3}\big)
$$

$\downarrow$ Bogoliubov transformation:

$$
\text{(i) }\alpha_{k_1}^\dagger\alpha_{k_2}^\dagger\alpha_{k_3}\quad
\text{(ii) }\alpha_{k_1}^\dagger\alpha_{k_2}\alpha_{k_3}\quad
\text{(iii) }\alpha_{k_1}^\dagger\alpha_{k_2}^\dagger\alpha_{k_3}^\dagger\quad
\text{(iv) }\alpha_{k_1}\alpha_{k_2}\alpha_{k_3}
$$

- \(i\) **Beliaev damping**, (ii) **Landau damping**: damping rate & lifetime of QP, $\sim$ spontaneous emission (H atom);

- (iii)(iv): Energy not conserved, off-shell 2nd perturbation, **vacuum polarization**, $\sim$ Lamb shift (H atom), a correction to the vacuum state.

QP $\sim$ energy level (H atom).

**1⃝ $\alpha_{k_1}^\dagger\alpha_{k_2}^\dagger\alpha_{k_3}$: Beliaev Damping dominates at $T=0$.** The Probability of having 2 QPs at the same time is small, so Landau Damping is negligible at $T=0$. Matrix element: $M_{q,k-q,k}\,\alpha_{k-q}^\dagger\alpha_q^\dagger\alpha_k$. Fermi Golden Rule:

$$
\frac1\tau=\frac{2\pi}{\hbar}\sum_q|M_{kq}|^2\delta(\mathcal E_k-\mathcal E_q-\mathcal E_{k-q})\propto k^5 .
$$

For small $k$, $\frac\hbar\tau\ll\mathcal E_k$, so the QP is well-defined.

**2⃝ $\alpha_{k_1}^\dagger\alpha_{k_2}\alpha_{k_3}$: Landau Damping (+h.c.).** Consider $K_{k+q,q,k}\,\alpha_{k+q}^\dagger\alpha_k\alpha_q$, so that

$$
\frac{\mathrm df_k}{\mathrm dt}=-\frac{2\pi}{\hbar}\sum_q|K_{k+q,q,k}|^2f_kf_q(1+f_{k+q})\,\delta(\mathcal E_{k+q}-\mathcal E_k-\mathcal E_q)
$$

$(1+f_{k+q})$ is due to the Boson enhancement factor, from $a^\dagger|N\rangle=\sqrt{N+1}|N+1\rangle$, $a|N\rangle=\sqrt N|N-1\rangle$. Consider its h.c.:

$$
\frac{\mathrm df_k}{\mathrm dt}=\frac{2\pi}{\hbar}\sum_q|K_{k+q,q,k}|^2(1+f_k)(1+f_q)f_{k+q}\,\delta(\mathcal E_{k+q}-\mathcal E_k-\mathcal E_q),
$$

so that

$$
\Big(\frac{\mathrm df_k}{\mathrm dt}\Big)_{\rm tot}=\frac{2\pi}{\hbar}\sum_q|K_q|^2\delta(\mathcal E_{k+q}-\mathcal E_k-\mathcal E_q)\times\underbrace{\big[(1+f_k)(1+f_q)f_{k+q}-f_kf_q(1+f_{k+q})\big]}_{=0\ \text{: Detailed Balance Condition}} .
$$

Now consider a distribution slightly away from equilibrium:

$$
\frac{\mathrm d\,\delta f_k}{\mathrm dt}=\frac{2\pi\,\delta f_k}{\hbar}\sum_q|K_q|^2(f^0_{k+q}-f^0_q)\,\delta(\mathcal E_{k+q}-\mathcal E_k-\mathcal E_q),
$$

so that

$$
\frac{1}{\tau_k}=-\frac{2\pi}{\hbar}\sum_q|K_q|^2(f^0_{k+q}-f^0_q)\,\delta(\mathcal E_{k+q}-\mathcal E_k-\mathcal E_q)\ \propto\ \Big(\frac{T}{T^*}\Big)^4ck,\qquad k_BT^*=Un_0 .
$$

$T\to0$ has to be treated separately. Under low-temperature conditions, damping is still suppressed by $(T/T^*)^4$.

> **[Summary: QP damping]**
>
> Finite $T$: $\dfrac{1}{\tau_k}\propto\Big(\dfrac{T}{T^*}\Big)^4ck$; $T=0$: $\dfrac{1}{\tau_k}\propto k^5$.

; non-interacting BEC; Weakly Interacting BEC.

$\mu$; $\mu=0$; $\mu=Un_0$ (also the MF level).

Low-E Dispersion; $\propto|k|^2$; $\propto|k|$.

SF; $\times$; $\checkmark$.

$n_0(\vec r)$ in harmonic trap; Gaussian; Inverted Parabola.

Expansion dynamics; Ballistic; Hydrodynamics.

Low-E mode in trap; Equal Spacing; Unequal Spacing.

QP; original boson; Bogoliubov QP.

Quantum Depletion at $T=0$ (ground state); 0; $\sim1/\xi^3$ (3D).

QP Lifetime; infinite (no interaction); finite.

.

### As the interaction $U$ increases

$$
\begin{array}{lll}
\mu=Un_0\ \nearrow & c=v_c=\sqrt{\frac{Un_0}{m}}\ \nearrow & \mathcal E_{\rm LHY}/V\propto\frac{Un^2}{2}\sqrt{na_s^3}\ \nearrow\\[6pt]
Un_0=\frac{\hbar^2}{2m\xi^2}:\ \xi\ \searrow & 1/\xi\ \nearrow\ \Rightarrow\ k\text{-space collective excitation regime}\ \nearrow & \\[6pt]
\frac{n_{dp}}{n}\propto\frac{d^3}{\xi^3}\ \nearrow & \tau_{QP}\ \searrow &
\end{array}
$$

(Perturbation unstable?) The healing length is in one of these rows.

## 3.14　Phase Coherence & Fragmentation

interaction effect on phase coherence

### Double-well Model

![Figure 17](/posts/cold-atom-course-notes-1/fig_17.png)

Consider only the case where each of the 2 wells has just 1 single-particle localized state.

### Single-body Ground State

$$
\text{identical particles}\ \begin{cases}\psi_g(\vec r)=\frac{1}{\sqrt2}\big(\psi_1(\vec r)+\psi_2(\vec r)\big)\\[2pt] \psi_e(\vec r)=\frac{1}{\sqrt2}\big(\psi_1(\vec r)-\psi_2(\vec r)\big)\end{cases}
$$

Feynman Statement: GS is nodeless $\Rightarrow$ the spatially symmetric one.

### Many-body Ground State

$$
\hat\Psi(\vec r)=\psi_1(\vec r)\hat a_1+\psi_2(\vec r)\hat a_2\qquad\text{(field operator)},
$$

$$
H=-J\big(a_1^\dagger a_2+a_2^\dagger a_1\big)+\frac U2\big(n_1(n_1-1)+n_2(n_2-1)\big)\qquad(J>0).
$$

#### 1⃝ MF Approx

Assume the whole condensate is in one state:

$$
{}|\Psi_{\rm MF}\rangle=\frac{1}{\sqrt{N!}}\Big(\cos\frac\alpha2e^{-i\theta/2}a_1^\dagger+\sin\frac\alpha2e^{i\theta/2}a_2^\dagger\Big)^N|0\rangle .
$$

Computing the energy, we have

$$
\langle a_1^\dagger a_1\rangle=N\cos^2\frac\alpha2,\qquad \langle a_2^\dagger a_2\rangle=N\sin^2\frac\alpha2,\qquad \langle a_1^\dagger a_2\rangle=N\sin\frac\alpha2\cos\frac\alpha2e^{i\theta},
$$

$$
\mathcal E_{\rm MF}=\langle \Psi_{\rm MF}|H|\Psi_{\rm MF}\rangle=-JN\sin\alpha\cos\theta+\frac{UN^2}{4}\cos^2\alpha .
$$

$(\alpha,\theta)$ are the parameters; since $J>0\Rightarrow\cos\theta$ favors 1:

> **[MF energy]**
> 
> $$\mathcal E_{\rm MF}=-JN\sin\alpha+\frac{UN^2}{4}\cos^2\alpha$$
>

1.  $U>0$: $\alpha=\pi/2$ favored, so $|\Psi_{\rm MF}\rangle=\frac{1}{\sqrt{N!}}\Big(\frac{a_1^\dagger+a_2^\dagger}{\sqrt2}\Big)^N|0\rangle$. Compared with the Single particle GS: everything condenses into the **single-particle ground state**.

2.  $U<0$: attractive interaction,

$$
\begin{aligned}
      \mathcal E_{\rm MF}&=-JN\sin\alpha+\frac{UN^2}{4}(1-\sin^2\alpha)\\
      &=-\frac{UN^2}{4}\Big[\sin^2\alpha+\frac{4J}{UN}\sin\alpha+\Big(\frac{2J}{UN}\Big)^2\Big]+\frac{UN^2}{4}\Big(1+\Big(\frac{2J}{UN}\Big)^2\Big)\\
      &=\frac{|U|N^2}{4}\Big(\sin\alpha-\frac{2J}{|U|N}\Big)^2+\frac{UN^2}{4}\Big(1+\Big(\frac{2J}{UN}\Big)^2\Big).
      \end{aligned}
$$

1.  $2J>|U|N$: $U$ is small enough, still $\alpha=\pi/2$ favored;

    2.  $2J<|U|N$: $\exists\,\alpha_0\ \&\ \pi-\alpha_0$, i.e. 2 MF ground states appear.

    As $U\to-\infty$ they become $a_1^{\dagger N}|0\rangle\ \&\ a_2^{\dagger N}|0\rangle$: break the parity symmetry.

#### 2⃝ General Solution in Fock base

$$
{}|\Psi\rangle=\sum_l\Psi_l\Big|\frac N2+l,\frac N2-l\Big\rangle=\sum_l\Psi_l\frac{a_1^{\dagger N_1}a_2^{\dagger N_2}}{\sqrt{N_1!}\sqrt{N_2!}}|0\rangle,\qquad N_1=\frac N2+l,\quad N_2=\frac N2-l .
$$

Here the number of parameters is $N\Rightarrow$ it grows linearly, so it can be computed numerically. MF has only 2 parameters.

### Josephson Effects

> **[Ground state: $U>0$ repulsive MF solution]**
> 
> $$\alpha=\frac\pi2,\qquad \theta=0,\qquad \langle \Delta\hat N\rangle=\langle \hat N_1-\hat N_2\rangle=0$$
>

Now consider the dynamics away from the balanced Ground state.

#### 1⃝ $\langle \Delta\hat N\rangle$

$$
\frac{\mathrm d\langle \Delta\hat N\rangle}{\mathrm dt}=-\frac{2J}{\hbar}\langle \hat I\rangle\qquad\text{(Schrödinger Eqn)},\qquad \hat I=-i\big(a_1^\dagger a_2-a_2^\dagger a_1\big)\ \ \text{"Current"}.
$$

![Figure 18](/posts/cold-atom-course-notes-1/fig_18.png)

$$
\begin{aligned}
\langle \hat I\rangle&=-i\big(\langle a_1^\dagger a_2\rangle-\langle a_2^\dagger a_1\rangle\big)
=-i\Big(N\sin\frac\alpha2\cos\frac\alpha2e^{i\theta}-N\sin\frac\alpha2\cos\frac\alpha2e^{-i\theta}\Big)
=N\sin\alpha\sin\theta,\\
\frac{\mathrm d\langle \Delta\hat N\rangle}{\mathrm dt}&=-\frac{2J}{\hbar}N\sin\alpha\sin\theta\equiv-\frac{E_J}{\hbar}\sin\theta .
\end{aligned}
$$

#### 2⃝ $\theta$

Weak tunneling regime, nearly isolated:

$$
\text{Well 1}:\ e^{i\theta_1(t)}=e^{-i\frac{N_1(N_1-1)}{2\hbar}Ut},\qquad \text{Well 2}:\ e^{i\theta_2(t)}=e^{-i\frac{N_2(N_2-1)}{2\hbar}Ut},
$$

then

$$
\theta=\Big(\frac{N_1(N_1-1)}{2}-\frac{N_2(N_2-1)}{2}\Big)Ut/\hbar\approx\frac U2t(N_1+N_2)(N_1-N_2)=\frac U2N\Delta N\,t/\hbar,
$$

$$
\frac{\mathrm d\theta}{\mathrm dt}=\frac{UN}{2\hbar}\Delta N\equiv\frac{E_c}{\hbar}\langle \Delta\hat N\rangle.
$$

> **[1⃝+2⃝]**
> 
> $$\frac{\mathrm d^2\theta}{\mathrm dt^2}=-\frac{E_cE_J}{\hbar^2}\sin\theta\qquad\leftarrow\ \text{like a simple pendulum}$$
>

So $\theta$ & $\Delta N$ become coupled.

### Coupling between $\theta$ & $\Delta N$, two modes

1.  For small $\Delta N$, $\theta$: $\frac{\mathrm d^2\theta}{\mathrm dt^2}\simeq-\frac{E_cE_J}{\hbar^2}\theta$: Josephson oscillation. $\Delta N$ & $\theta$ oscillate around 0. Even if $\langle \Delta N\rangle_{t=0}=0$, as long as $\theta\neq0$ there is oscillation $\Rightarrow$ finite current.

2.  $\langle \Delta N\rangle_{t=0}\gg E_J/E_c$: then $\theta\sim t\,\frac{E_c\langle \Delta N\rangle_0}{\hbar}$ (Self trapping), while $\langle \Delta N\rangle$ oscillates around $\langle \Delta N\rangle_{t=0}$.

### General Form & Exact Solution for $U=0$

Use the General Form in Fock states. At $U=0$ the model is exactly solvable (it reduces to non-interacting QPs):

$$
\begin{aligned}
H&=-J\big(a_1^\dagger a_2+a_2^\dagger a_1\big)=-\begin{pmatrix}a_1^\dagger & a_2^\dagger\end{pmatrix}\begin{pmatrix}0&J\\J&0\end{pmatrix}\begin{pmatrix}a_1\\a_2\end{pmatrix}\\
&=-\begin{pmatrix}a_1^\dagger & a_2^\dagger\end{pmatrix}\frac{1}{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}\frac{1}{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}\begin{pmatrix}0&J\\J&0\end{pmatrix}\frac{1}{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}\frac{1}{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}\begin{pmatrix}a_1\\a_2\end{pmatrix}\\
&=-\begin{pmatrix}\frac{a_1^\dagger+a_2^\dagger}{\sqrt2} & \frac{a_1^\dagger-a_2^\dagger}{\sqrt2}\end{pmatrix}\begin{pmatrix}J&0\\0&-J\end{pmatrix}\begin{pmatrix}\frac{a_1+a_2}{\sqrt2}\\ \frac{a_1-a_2}{\sqrt2}\end{pmatrix}
=\begin{pmatrix}\frac{a_1^\dagger+a_2^\dagger}{\sqrt2} & \frac{a_1^\dagger-a_2^\dagger}{\sqrt2}\end{pmatrix}\begin{pmatrix}-J&0\\0&J\end{pmatrix}\begin{pmatrix}\frac{a_1+a_2}{\sqrt2}\\ \frac{a_1-a_2}{\sqrt2}\end{pmatrix}.
\end{aligned}
$$

The ground state then has the whole condensate in the state with $E_{\rm sing}=-J$, i.e.

$$
{}|\Psi\rangle=\frac{1}{\sqrt{N!}}\Big(\frac{a_1^\dagger+a_2^\dagger}{\sqrt2}\Big)^N|0\rangle .
$$

With $U$ added it can no longer be diagonalized exactly, but for $U/J>0$ the state above is the Mean Field State (neglecting fluctuations).

Compare $|\Psi\rangle=\frac{1}{\sqrt{N!}}\Big(\frac{a_1^\dagger+a_2^\dagger}{\sqrt2}\Big)^N|0\rangle$ with the General Form $|\Psi\rangle=\sum_l\Psi_l\frac{a_1^{\dagger N_1}a_2^{\dagger N_2}}{\sqrt{N_1!}\sqrt{N_2!}}|0\rangle$: just expand the exact $U=0$ solution.

The binomial theorem gives

$$
\Psi_l=\sqrt{\frac{N!}{2^N\big(\frac N2+l\big)!\big(\frac N2-l\big)!}}\ \underset{\text{Stirling formula}}{\simeq}\ \frac{e^{-l^2/N}}{(\pi N/2)^{1/4}}\qquad \sigma_{\Delta N}^2\propto N\ \ \text{(Gaussian Distribution)}.
$$

central limit theorem: $\langle (\Delta\hat N)^2\rangle\sim N$.

### $U\to+\infty$

Schrödinger Eqn.:

$$
E\Psi_l=-J_{l+1}\Psi_{l+1}-J_l\Psi_{l-1}+Ul^2\Psi_l,\qquad J_l=J\sqrt{(N/2+l)(N/2-l+1)} .
$$

Consider the limit $U>0$ & $U\to+\infty$, where the state localizes at $l=0$. For $l\ll N$, $J_l\approx\frac{JN}{2}$:

$$
E\Psi_l=-\frac{JN}{2}\Psi_{l+1}-\frac{JN}{2}\Psi_{l-1}+Ul^2\Psi_l
=-\frac{JN}{2}\Big[\underbrace{(\Psi_{l+1}-\Psi_l)-(\Psi_l-\Psi_{l-1})}_{\partial^2/\partial l^2}\Big]+\underbrace{(Ul^2-JN)}_{\propto l^2}\Psi_l
$$

A discrete version of a harmonic trap. So the ground-state distribution $\Psi_l\sim l$ is Gaussian:

$$
\Psi_l=\frac{1}{(\pi\sigma_{\Delta N}^2/2)^{1/4}}e^{-l^2/\sigma_{\Delta N}^2},\qquad \sigma_{\Delta N}^2\propto\sqrt{\frac{JN}{U}} .
$$

This contrasts with $\sigma_{\Delta N}^2\propto N$ ($U=0$). As $U\to+\infty$, $\Psi_l$ concentrates on $\Psi_0$ and becomes a Fock state: **this is caused by the interaction, and as $U\to+\infty$ the particle \# fluctuation is strongly suppressed.**

$$
{}|\Psi\rangle_{U\to+\infty}=\frac{(a_1^\dagger)^{N/2}(a_2^\dagger)^{N/2}}{(N/2)!}|0\rangle\qquad\text{eigenstate of }\Delta\hat N .
$$

### Fragmentation

Starting from the Interacting BEC Definition, via the single particle density matrix:

#### 1⃝ $U=0$

$$
\rho=\big(\langle a_i^\dagger a_j\rangle\big)=\frac N2\begin{pmatrix}1&1\\1&1\end{pmatrix}\ \xrightarrow[\text{into single particle modes}]{\text{Diagonalization}}\ N\begin{pmatrix}1&0\\0&0\end{pmatrix},
$$

using the MF result (since for $U>0$, $|\Psi_{\rm MF}\rangle$ is just $|\Psi\rangle_{U=0}$):

$$
\langle a_1^\dagger a_1\rangle=N\cos^2\frac\alpha2=\frac N2,\qquad \langle a_2^\dagger a_2\rangle=N\sin^2\frac\alpha2=\frac N2,\qquad \langle a_1^\dagger a_2\rangle=N\sin\frac\alpha2\cos\frac\alpha2e^{i\theta}=\frac N2 .
$$

#### 2⃝ $U>0$ General Solution

$$
{}|\Psi\rangle=\sum_l\Psi_l\frac{(a_1^\dagger)^{\frac N2+l}(a_2^\dagger)^{\frac N2-l}}{\sqrt{(\frac N2+l)!(\frac N2-l)!}}|0\rangle,\qquad \Psi_l\approx\frac{1}{(\pi\sigma_{\Delta N}^2/2)^{1/4}}e^{-l^2/\sigma_{\Delta N}^2},\quad \sigma_{\Delta N}^2\propto\sqrt{\frac{JN}{U}} .
$$

Then $\langle a_1^\dagger a_1\rangle=\langle N_1\rangle=\frac N2=\langle N_2\rangle$,

$$
\langle a_1^\dagger a_2\rangle=\sum_l\sqrt{\underbrace{\Big(\frac N2-l\Big)}_{\text{from }a_2}\underbrace{\Big(\frac N2+l+1\Big)}_{\text{from }a_1^\dagger}}\,\Psi_{l+1}\Psi_l\approx\Big(\frac N2\Big)e^{-\frac{1}{2\sigma_{\Delta N}^2}} .
$$

Hence the single-particle density matrix

$$
\rho=\frac N2\begin{pmatrix}1 & e^{-\frac{1}{2\sigma_{\Delta N}^2}}\\ e^{-\frac{1}{2\sigma_{\Delta N}^2}} & 1\end{pmatrix},\qquad
\rho_{\rm diag}=\frac N2\begin{pmatrix}1+e^{-1/2\sigma_{\Delta N}^2} & 0\\ 0 & 1-e^{-1/2\sigma_{\Delta N}^2}\end{pmatrix}\quad\text{fragmentation appears}.
$$

As $U\to+\infty$: equally fragmented (this requires $U$ large enough).

Going further, use the 2-particle density matrix to define BEC:

$$
{}|\Psi\rangle_{U\to+\infty}=\frac{1}{(N/2)!}\big(\underbrace{\hat a_1^\dagger\hat a_2^\dagger}_{\text{boson pair operator}}\big)^{N/2}|0\rangle
$$

**So it is a simple BEC as defined by a higher-order density matrix.**

### Relation between phase & particle number

In QFT $\hat\theta$ and $\hat N$ are conjugate operators. Here we use the MF Method (looking at the $U>0$ case) and expand around the ground state $\alpha=\frac\pi2$, $\theta=0$:

$$
\mathcal E=\frac{JN}{2}\underbrace{\theta^2}_{\Delta\theta}+\frac{UN}{4}\underbrace{(\Delta\alpha)^2}_{\sim\Delta N/N}
$$

**Just like $\hat x$, $\hat p$ in a harmonic trap: there is an uncertainty relation.**

$$
\sigma_\theta^2\propto\sqrt{UN/J}\qquad\text{when }\sqrt{UN/J}\gg2\pi\text{ the phase fluctuation is large, approx. $\theta$ uniformly distributed on $[0,2\pi]$}.
$$

Here $U$ is fairly large, $\sigma_{\Delta N}^2\propto\sqrt{\frac{JN}{U}}$, and the particle num fluctuation is suppressed.

$$
\int_{-\pi}^{\pi}\mathrm d\theta\,\frac{1}{\sqrt{2^NN!}}\big(a_1^\dagger e^{i\theta/2}+a_2^\dagger e^{-i\theta/2}\big)^N|0\rangle\ \propto\ \frac{a_1^{\dagger N/2}a_2^{\dagger N/2}}{(N/2)!}|0\rangle
$$

This shows a kind of Uncertainty Relation: the phase fluctuation leads to the crossover to a Fock state.

$$
\text{Uncertainty}:\quad \sigma_{\Delta\theta}^2\sigma_{\Delta N}^2\sim N .
$$

### Anderson: does the indistinguishability of 2 BEC systems lead to coherence?

Ans: not under an ensemble average. The initial states are isolated, $\sigma_{\Delta N}$ is small and hence $\sigma_{\Delta\theta}$ is large, so phase coherence is suppressed (or there is no well defined phase).

### Ensemble Average

Let 2 isolated ($U\to+\infty$, $J\to0$) BECs interfere. $\Psi_1(\vec r)$, $\Psi_2(\vec r)$: wave-functions evolving from Left & Right,

$$
\hat\Psi(\vec r)=\Psi_1(\vec r)a_1+\Psi_2(\vec r)a_2\qquad\text{(field operator)}.
$$

density (Ensemble Average):

$$
n(\vec r)=\langle \hat\Psi^\dagger(\vec r)\hat\Psi(\vec r)\rangle=\Big\langle\big(\Psi_1^*(\vec r)a_1^\dagger+\Psi_2^*(\vec r)a_2^\dagger\big)\big(\Psi_1(\vec r)a_1+\Psi_2(\vec r)a_2\big)\Big\rangle
$$

**Since for a Fock state $\langle a_1^\dagger a_2\rangle=\langle a_2^\dagger a_1\rangle=0$,** we get

$$
n(\vec r)=\langle a_1^\dagger a_1\rangle|\Psi_1(\vec r)|^2+\langle a_2^\dagger a_2\rangle|\Psi_2(\vec r)|^2:\qquad\text{no interference!}
$$

### Quantum Measurement

But each single Measurement does show interference (one has to Measure many times and average).

1.  identical particle $\Rightarrow$ when one atom is detected, we can't distinguish where it comes from. The state after the measurement (possibly with a random relative phase $\phi_1$):

$$
{}|\Phi_1\rangle=\frac{\hat a_1e^{-i\phi_1/2}+\hat a_2e^{i\phi_1/2}}{\sqrt2}\Big|\frac N2,\frac N2\Big\rangle
$$

$$
=\frac{\sqrt N}{2}\Big(e^{-i\phi_1/2}\Big|\frac N2-1,\frac N2\Big\rangle+e^{i\phi_1/2}\Big|\frac N2,\frac N2-1\Big\rangle\Big).
$$

**Initially it is a Fock state with large $\sigma_\phi$, so $\phi_1$ can be taken as randomly distributed on $[0,2\pi]$; after the measurement $\phi$ is fixed.**

2.  detect 2nd particle:

$$
\begin{aligned}
{}      |\Phi_2\rangle&=\frac{a_1e^{-i\phi_2/2}+a_2e^{i\phi_2/2}}{\sqrt2}|\Phi_1\rangle\\
      &\propto\sqrt{\frac N2-1}\Big(e^{-i(\phi_1+\phi_2)/2}\Big|\frac N2-2,\frac N2\Big\rangle+e^{i(\phi_1+\phi_2)/2}\Big|\frac N2,\frac N2-2\Big\rangle\Big)\\
      &\quad+2\cos\frac{\phi_1-\phi_2}{2}\sqrt{\frac N2}\Big|\frac N2-1,\frac N2-1\Big\rangle,
      \end{aligned}
$$

$$
\langle \Phi_2|\Phi_2\rangle=N-2+2N\cos^2\frac{\phi_1-\phi_2}{2}:\qquad \phi_1=\phi_2\text{ and its vicinity is most likely}.
$$

3.  More detection $\cdots$ tends to make $\phi_1,\phi_2,\dots,\phi_N\to$ equal.

Hence as $N\to\infty$

$$
\Big|\frac N2,\frac N2\Big\rangle\ \to\ \Big(\frac{a_1^\dagger e^{i\phi/2}+a_2^\dagger e^{-i\phi/2}}{\sqrt2}\Big)^N|0\rangle
$$

it tends to a simple BEC with an arbitrary $\phi$, with good phase coherence. But since $\phi$ is randomly picked, it averages out over many measurements.

### The Hanbury-Brown–Twiss Effect

density-density correlation reveals interference. field operator

$$
\hat\Psi(\vec r)=\Psi_1(\vec r)\hat a_1+\Psi_2(\vec r)\hat a_2,\qquad \hat\Psi^\dagger(\vec r)=\Psi_1^*(\vec r)\hat a_1^\dagger+\Psi_2^*(\vec r)\hat a_2^\dagger,
$$

$$
n(\vec r)=\langle \hat\Psi^\dagger(\vec r)\hat\Psi(\vec r)\rangle\ \overset{\langle a_1^\dagger a_2\rangle=0}{=\!=\!=}\ \big[\Psi_1^*(\vec r)\Psi_1(\vec r)\langle a_1^\dagger a_1\rangle+(1\to2)\big],
$$

$$
\begin{aligned}
&\langle \hat\Psi^\dagger(\vec r)\hat\Psi(\vec r)\hat\Psi^\dagger(\vec r')\hat\Psi(\vec r')\rangle\\
&=\Big\langle\big(\Psi_1^*(\vec r)\hat a_1^\dagger+\Psi_2^*(\vec r)\hat a_2^\dagger\big)\big(\Psi_1(\vec r)\hat a_1+\Psi_2(\vec r)\hat a_2\big)
\times\big(\Psi_1^*(\vec r')\hat a_1^\dagger+\Psi_2^*(\vec r')\hat a_2^\dagger\big)\big(\Psi_1(\vec r')\hat a_1+\Psi_2(\vec r')\hat a_2\big)\Big\rangle\\
&=n(\vec r)n(\vec r')+\underbrace{\Big(\langle \hat a_1^\dagger\hat a_1\rangle\langle \hat a_2^\dagger\hat a_2\rangle\Psi_1^*(\vec r)\Psi_2^*(\vec r')\Psi_2(\vec r)\Psi_1(\vec r')+\text{h.c.}\Big)}_{\text{interference term}}
\end{aligned}
$$

using $\langle a_1^\dagger a_2\rangle=\langle a_2^\dagger a_1\rangle=0$.

.

; Single measurement; Ensemble measurement.

$\langle n(\mathbf r)\rangle$; Yes; No.

$\langle n(\mathbf r)n(\mathbf r')\rangle$; Yes; Yes.

.

### Symmetry Breaking

$$
\text{Symmetry Group of wave function}\ \subsetneq\ \text{Symmetry Group of Hamiltonian}\ \Rightarrow\ \text{{degeneracy}}
$$

For a single body one can rigorously prove that the GS has no degeneracy, whereas in many-body systems it is very common.

### Landau's theory of phase transition

different phase $\Leftrightarrow$ different symmetric group.

### Schrödinger Cat State & Spontaneous Symmetry Breaking

#### $U<0$ MF

There are 2 GSs: $\alpha_0=\arcsin\big(\frac{2J}{|U|N}\big)$ & $\pi-\alpha_0$; $U\to-\infty$ corresponds to $a_1^{\dagger N}|0\rangle$, $a_2^{\dagger N}|0\rangle$. The wave function $a_i^{\dagger N}|0\rangle$ here clearly exhibits symmetry breaking (the Hamiltonian has $\mathbb Z_2$ symmetry but the w.f. does not). But a real Hamiltonian doesn't have degeneracy $\Rightarrow$ paradox.

#### $U<0$ General Form Solution

Again we solve the Schrödinger Eqn

$$
E\Psi_l=-J_{l+1}\Psi_{l+1}-J_l\Psi_{l-1}+Ul^2\Psi_l,
$$

The solution looks like $\Psi_l\propto e^{-(l-l_0/2)^2/2\sigma^2}+e^{-(l+l_0/2)^2/2\sigma^2}$: a **double peak**.

![Figure 19](/posts/cold-atom-course-notes-1/fig_19.png)

As $U\to-\infty$, the ground state is $\Psi_+=\frac{1}{\sqrt2}\big(|N,0\rangle+|0,N\rangle\big)$ (NOON state), with 1-body density matrix

$$
\rho=\frac N2\begin{pmatrix}1&0\\0&1\end{pmatrix}\qquad\text{fragmented}.
$$

But looking at the 2-body density matrix, we find that, unlike the pair condensate for $U>0$, it cannot be written as a pair condensate. **Macroscopically distinct state $\to$ Schrödinger Cat state.**

### Instability of Cat state

$$
{}|\Psi_-\rangle=\frac{1}{\sqrt2}\big(|N,0\rangle-|0,N\rangle\big)\ \text{and}\ |\Psi_+\rangle\ \text{are close in energy}.
$$

$$
\text{degenerate perturbation}\quad \begin{Bmatrix}|0,N\rangle\\ |N,0\rangle\end{Bmatrix}\ \overset{\text{coupling}}{\Longrightarrow}\ \begin{Bmatrix}|\Psi_-\rangle\\ |\Psi_+\rangle\end{Bmatrix},\qquad E_-\gtrsim E_+,\qquad \Delta E_\pm\propto e^{-N}.
$$

### Generalized Cat State

A superposition of macroscopically distinct states (macroscopically different d.o.f). physical system $\to$ locality $\to$ each term changes only a microscopic \# of d.o.f. So the coupling of macro distinct states is very small, so there is a very small $\Delta E$ between $|G\rangle$ & $|E\rangle$; **but with $E$ fluctuations it is unstable**.

### Another view: Stability of Symmetry Breaking states

![Figure 20](/posts/cold-atom-course-notes-1/fig_20.png)

*Labels: 个不简并的基态 = non-degenerate ground states, 本征态为 = the eigenstates are, 应有 = there should be, 的 = of, 由于 = since, 很弱 = is very weak, 十分稳定 = very stable.*

symmetry breaking is a unique effect of many-body systems with large d.o.f!

## Chap. 4　Vortex

## 4.1　Homotopy Group

$n$-th homotopy $\pi_n(\mathcal M)=\{f\mid f:S^n\to\mathcal M\}/\text{continuous deformation}$:

1.  $\pi_1(S^1)=\mathbb Z$: the **winding number**;

2.  $\pi_1(S^2)$ trivial;

3.  $\pi_2(S^2)=\mathbb Z$: the **Chern number**;

4.  $\pi_2(S^3)$ trivial;

5.  $\pi_3(S^3)=\mathbb Z$, $\pi_3(SU(3))=\mathbb Z$;

6.  $\pi_3(S^2)=\mathbb Z$: Hopf number.

## 4.2　Vortex — Another kind of excitation in BEC

phonon excitation $\to$ change phase/density locally; vortex $\to$ change BEC property Globally. Topology depends strongly on dimensionality, so to bring out the topology we study a 2D condensate.

vortex w.f. in polar coordinate:

$$
\psi(\vec r)=\sqrt{n_0}\,\underbrace{e^{i\kappa\varphi}}_{\text{phase part}}\,\underbrace{f(r/\xi)}_{\text{density part}},\qquad \xi:\ \text{healing length},\quad U=\frac{\hbar^2}{2m\xi^2}.
$$

phase $\theta=\kappa\varphi\Rightarrow\vec v=\frac{\hbar\nabla\theta}{m}=\frac{\hbar\kappa}{mr}\hat z\times\hat r$, which has vortex behavior; $\kappa\in\mathbb Z$ guarantees that the w.f. is single-valued.

## 4.3　$v\sim\frac1r$ velocity field

1.  $\nabla\times\vec v=\frac{2\pi\hbar\kappa}{m}\delta^{(2)}(\vec r)\hat z$ (singularity at the center in its curl): (i) $\kappa=0\Rightarrow$ phonon, no divergence; (ii) $\kappa\neq0\Rightarrow$ vortex (topological excitation).

2.  logarithmical dependence of vortex energy $\mathcal E$ and entropy $S$ on system size. The size is set by the properties of $f(r/\xi)$.

## 4.4　Vortex Core

$$
\mathcal E=\langle \Psi |H|\Psi\rangle=\int\mathrm d^2r\Big\{\frac{\hbar^2n_0}{2m}\Big[-\frac fr\frac{\partial}{\partial r}\Big(r\frac{\partial f}{\partial r}\Big)+\frac{\kappa^2f^2}{r^2}\Big]+\frac U2n_0^2f^4-\underbrace{\mu n_0f^2}_{\text{introduce chemical potential}}\Big\}
$$

$\delta\mathcal E=0$, $\tilde r=r/\xi$

$$
\Rightarrow\quad -\frac{1}{\tilde r}\frac{\partial}{\partial\tilde r}\Big(\tilde r\frac{\partial f}{\partial\tilde r}\Big)+\frac{\kappa^2f}{\tilde r^2}+f^3=f .
$$

$$
\begin{cases} f\to1, & r/\xi\gg1\\ f\to0, & r/\xi\to0\end{cases}\qquad\text{so }\xi\text{ roughly describes a vortex core region}.
$$

Another view: $v(r)\sim\frac{\hbar\kappa}{mr}\sim\frac{\hbar}{mr}$, $c=v_c=\frac{\hbar}{m\xi}$; then for $r/\xi<1$, $v>v_c$, depleted, $f\to0$; otherwise $f\to1$.

## 4.5　Topological Defect

Map: phase of boundary $S^1\cong[0,2\pi)\longrightarrow$ boundary $\cong S^1$, corresponding to $\pi_1(S^1)=\mathbb Z$, so the winding number can be used for a topological classification. Since $f\to0$ at the vortex core, there is no well-defined phase $\Rightarrow$ singularity $\Rightarrow$ **topological defect**.

## 4.6　KT-transition (Berezinskii–Kosterlitz–Thouless Transition)

Consider $\kappa=1$ (single vortex), simplify $f(r/\xi)$ to $\theta(r-\xi)$, and take a bounded disk region of radius $R$:

$$
\begin{array}{lll}
\text{energy} & E=\dfrac{\pi\hbar^2n_0}{m}\ln\Big(\dfrac R\xi\Big) & \propto\log R/\xi\\[8pt]
\text{entropy} & S=k_B\ln\Omega=k_B\ln\dfrac{R^2}{\xi^2} & \propto\log R/\xi
\end{array}
$$

$\Omega$ can be viewed as the number of positions in the Disk where a Vortex Core of size $(\pi\xi^2)$ can be placed; this differs only by a coefficient.

> **[Free energy]**
> 
> $$F=E-TS=k_BT\Big(n_0\frac{\pi\hbar^2}{mk_BT}-2\Big)\ln\frac R\xi=\frac12k_BT\big(n_0\lambda_T^2-4\big)\ln\frac R\xi,\qquad \lambda_T=\sqrt{2\pi\hbar^2/mk_BT}.$$
>

![Figure 21](/posts/cold-atom-course-notes-1/fig_21.png)

*Labels: 低温 = low temperature, 高温 = high temperature.*

; <span style="color: annot">Low temperature</span> $n_0\lambda_T^2>4$; <span style="color: alert">High temperature</span> $n_0\lambda_T^2<4$.

thermal fluctuation; small; large.

vortex–anti-vortex confinement; strong; weak **(proliferation of vortices)**.

Quasi-long range order of phase coherence; $\checkmark$; $\times$.

SF; $\checkmark$; $\times$.

.

$\longrightarrow$ topological phase transition (actually topological defect-driven phase transition).

## 4.7　Topological Phase Transition

1.  **Topological Defect-Driven Phase Transition**, e.g. the KT transition. The topological properties of the two phases are the same,

![Figure 22](/posts/cold-atom-course-notes-1/fig_22.png)

*Labels: 均为 = are all.*

and the phase transition is determined by the properties of the correlations.

2.  **Topological Phase Transition**, e.g. QHE, QAHE $\cdots$ The two phases have different topological \#, because their topological properties differ, and this is what distinguishes the 2 phases.

## 4.8　Conditions for the KT Transition

1.  topological condition. E.g. 2D is chosen because $\pi_1(S^1)$ (**phase**, 2D Boundary) is nontrivial; in 3D, $\pi_1(S^2)$ is trivial. E.g. XY Model spin $\in U(1)$ (has a KT transition); isotropic Heisenberg Model spin $\in S^2$ (no KT transition).

2.  energy condition: $\mathcal E$ and $S\sim$ size follow the same relation. E.g. $\pi_2(S^2)=\mathbb Z\Rightarrow$ **monopole**, where the $\mathcal E,S\sim$ size relations differ $\to$ KT transition.

## References

1.  翟荟. 冷原子物理（课程）. 清华大学高等研究院, 2021 年秋季学期.

2.  Hui Zhai. *Ultracold Atomic Physics*. Cambridge University Press, 2021.
