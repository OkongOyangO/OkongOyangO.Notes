---
title: "🥲Electrodynamics Note | Helmholtz Theorem, General Laws of Electromagnetic Phenomena, Special Relativity, Propagation of Electromagnetic Waves, Radiation of Electromagnetic Waves, General Solutions for Static and Steady Fields, Liénard–Wiechert Potentials, Electromagnetic Mass and Radiation Damping, Scattering of Electromagnetic Waves, Dispersion and Absorption"
date: 2021-06-02T10:23:00+08:00
draft: false
math: true
tags: ["Electrodynamics", "Special Relativity", "Handwritten Notes"]
categories: ["Physics Notes"]
---

## Part.1 Helmholtz Theorem and General Laws of Electromagnetic Phenomena

Another quiz is coming up and I'm completely unprepared

<!--more-->

I'm doomed I'm doomed I'm doomed I'm doomed I'm doomed I'm doomed I'm doomed I'm doomed I'm doomed I'm doomed I'm doomed I'm doomed I'm doomed I'm doomed I'm doomed I'm doomed I'm doomed I'm doomed I'm doomed I'm doomed I'm doomed I'm doomed I'm doomed I'm doomed I'm doomed I'm doomed I'm doomed

**Handwritten original (PDF):** [electrodyn_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/electrodyn/electrodyn_handwritten.pdf)

**LaTeX typeset version (PDF):** [electrodyn_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/electrodyn/electrodyn_latex.pdf)

> Originally published on Zhihu (in Chinese): <https://zhuanlan.zhihu.com/p/377216315>

---

**Syllabus**

- Preface: mathematical preparation

- General laws of electromagnetic phenomena

- Electromagnetic fields of static fields and steady currents

- Propagation of electromagnetic waves

- Radiation of electromagnetic waves

- Special relativity

- Interaction between charged particles and the electromagnetic field

## 0.6　Helmholtz Theorem

> **【Helmholtz Theorem】**
>
> A vector field in a region is completely determined by its **divergence** and **curl** together with its **boundary conditions** on the region.

Definition:

$$
U(\vec r)\equiv\int d^3r'\,\frac{\nabla'\cdot\vec F(\vec r')}{4\pi|\vec r-\vec r'|},\qquad \vec W(\vec r)\equiv\int d^3r'\,\frac{\nabla'\times\vec F(\vec r')}{4\pi|\vec r-\vec r'|} .
$$

![Figure 56](/posts/electrodynamics-note/fig_56.png)

The part $\nabla'\cdot\vec F(\vec r')$ is independent of $\vec r$.

![Figure 57](/posts/electrodynamics-note/fig_57.png)

The last term:

![Figure 58](/posts/electrodynamics-note/fig_58.png)

Move the Laplacian's target from $\vec F(\vec r')$ to $\dfrac{1}{|\vec r-\vec r'|}$:

$$
=-\int d^3r'\Big\{\nabla'\cdot\frac{\nabla'\vec F(\vec r')}{4\pi|\vec r-\vec r'|}-\nabla'\cdot\Big[\Big(\nabla'\frac{1}{4\pi|\vec r-\vec r'|}\Big)\vec F(\vec r')\Big]\Big\}+\vec F(\vec r) .
$$

Hence we find (a divergence-dependent term, a curl-dependent term, and a boundary-condition-dependent term):

![Figure 59](/posts/electrodynamics-note/fig_59.png)

**Discussion**: for unbounded space, if $\vec F(\vec r)$ decays fast enough, $\to0$, the boundary term vanishes. Hence

$$
\vec F(\vec r)=-\nabla U(\vec r)+\nabla\times\vec W(\vec r)
$$

The left side has 3 degrees of freedom; $-\nabla U$ is the **longitudinal field**, with 1 degree of freedom; $\nabla\times\vec W$ is the **transverse field**, with only 2 degrees of freedom due to gauge symmetry.

**The longitudinal and transverse fields are orthogonal!**

$$
\int d^3r\,(-1)(\nabla U)\cdot(\nabla\times\vec W)=-\int d^3r\,\nabla\cdot[U\,\nabla\times\vec W]=0
$$

**Fourier transform**

$$
U(\vec r)=\int d^3k\,U_{\vec k}\,e^{i\vec k\cdot\vec r},\qquad \vec W(\vec r)=\int d^3k\,\vec W_{\vec k}\,e^{i\vec k\cdot\vec r}
$$

$$
\Rightarrow\quad \nabla U(\vec r)=i\int d^3k\,\vec k\,U_{\vec k}\,e^{i\vec k\cdot\vec r},\qquad \nabla\times\vec W(\vec r)=i\int d^3k\,\vec k\times\vec W_{\vec k}\,e^{i\vec k\cdot\vec r}
$$

$\vec k\times\vec W_{\vec k}$ has no component along the wave vector, so it has only 2 independent components.

In general,

![Figure 60](/posts/electrodynamics-note/fig_60.png)

that is, the field is determined by its divergence, curl and boundary conditions.

**Maxwell's equations seen from the Helmholtz theorem (static electric and magnetic fields)**

For unbounded space

$$
\vec F(\vec r)=\frac{1}{4\pi}\int d^3r'\,\frac{\nabla'\cdot\vec F(\vec r')}{|\vec r-\vec r'|^3}(\vec r-\vec r') +\frac{1}{4\pi}\int d^3r'\,\frac{[\nabla'\times\vec F(\vec r')]\times(\vec r-\vec r')}{|\vec r-\vec r'|^3} .
$$

- Applied to the electrostatic field with $\nabla\times\vec E=0$ ($\nabla\cdot\vec E=\rho/\varepsilon_0$): $\displaystyle \vec E(\vec r)=\frac1{4\pi}\int d^3r'\,\frac{\rho(\vec r')/\varepsilon_0}{|\vec r-\vec r'|^3}(\vec r-\vec r')$;

- Applied to the magnetic field with $\nabla\cdot\vec B=0$: $\displaystyle \vec B(\vec r)=\frac1{4\pi}\int d^3r'\,\frac{\mu_0\vec j(\vec r')\times(\vec r-\vec r')}{|\vec r-\vec r'|^3}$.

## Chap. 1　General Laws of Electromagnetic Phenomena

### 1.1　Sources of the Electromagnetic Interaction

Static distribution: a point charge $\rho(\vec r)=q\,\delta(\vec r-\vec r_0)$.

Dynamic: volume current density $\vec j=\rho\vec v$, and for several kinds of charge $\vec j=\sum_i\rho_i\vec v_i$; surface current density $\vec i=\sigma\vec v$, and for several kinds of charge $\vec i=\sum_i\sigma_i\vec v_i$.

### 1.2.1　Fields of the Electromagnetic Interaction

**Field: the carrier that transmits the interaction.**

![Figure 61](/posts/electrodynamics-note/fig_61.png)

A field introduced this way carries no notion of force or motion, only the notions of a source and of a body acted on by the field. One can prove that $\vec F_{11}=0$ above.

**Lorentz force**:

$$
\vec F=\int d\tau\,\big[\rho(\vec r)\vec E(\vec r)+\vec j(\vec r)\times\vec B(\vec r)\big]=\int d\tau\,\rho(\vec r)\vec E(\vec r)+\int J\,d\vec l\times\vec B(\vec r)
$$

Here $\vec E$ and $\vec B$ include the fields $\vec E_s$, $\vec B_s$ produced by the body that feels the force, as well as the external fields $\vec E_e$, $\vec B_e$.

We find that $\vec E$ and $\vec B$ add up in some way:

$$
\vec E=k_1\int d\tau''\,\frac{\rho_2(\vec r'')}{R^3}\vec R,\qquad \vec B=k_2\int d\tau''\,\frac{\vec j_2(\vec r'')}{R^3}\times\vec R,\qquad \vec R=\vec r'-\vec r'' .
$$

$\vec E$ is a **polar vector**, $\vec B$ is an **axial vector**; and $\vec j\times\vec B$ is again a polar vector.

**Faraday's theorem**:

$$
\varepsilon=-\frac{d\Phi}{dt},\qquad \varepsilon=\oint_S d\vec l\cdot\vec E,\qquad \Phi=\int_S d\vec S\cdot\vec B .
$$

It was originally established under low-frequency conditions and later found to hold at high frequencies too.

### 1.2.2　Experimental Laws in Vacuum

**Law of charge conservation**:

$$
\oint_\tau d\vec S\cdot\vec j=-\frac{d}{dt}\int_\tau d\tau\,\rho
$$

**Superposition principle**: $\vec f=\sum_i\vec f_i$.

**Coulomb's theorem**: the force of $q_2$ on $q_1$

$$
\vec f_{21}=k_1\frac{q_1q_2}{R^3}\vec R
$$

$\xrightarrow{\ \text{superposition}\ }$ interaction between charged bodies of finite volume.

**Biot–Savart theorem**:

$$
\begin{aligned} d\vec F_{21}&=k_2J_1\,d\vec l_1\times\Big(\frac{J_2\,d\vec l_2\times\vec R}{R^3}\Big) =\frac{k_2J_1J_2}{R^3}\big[(\vec R\cdot d\vec l_1)\,d\vec l_2-(d\vec l_1\cdot d\vec l_2)\vec R\big] \end{aligned}
$$

whereas

$$
d\vec F_{12}=\frac{k_2J_1J_2}{R^3}\big[-(\vec R\cdot d\vec l_2)\,d\vec l_1+(d\vec l_1\cdot d\vec l_2)\vec R\big]
$$

$d\vec F_{21}\neq-d\vec F_{12}$, $\vec F_1+\vec F_2\neq0$ $\longrightarrow$ **momentum is not conserved**.

## 1.3　Field Equations of the Electromagnetic Interaction in Vacuum

### 1.3.1　Maxwell's Equations in Integral Form

**Charge conservation**:

$$
\oint_\tau d\vec S\cdot\vec j=-\int_\tau d\tau\,\frac{\partial\rho}{\partial t}
$$

**Coulomb**:

$$
\vec E=k_1\int d\tau'\,\frac{\rho(\vec r')}{R^3}\vec R=-k_1\int d\tau'\,\rho(\vec r')\nabla\frac1R =-\nabla_{\vec r}\Big[k_1\int d\tau'\,\rho(\vec r')\frac{1}{R(\vec r)}\Big]
$$

Let $\displaystyle\phi=k_1\int d\tau'\,\rho(\vec r')\frac1R$, then $\vec E=-\nabla\phi$.

Examine the circulation:

$$
\oint_S d\vec l\cdot\vec E=\int_S d\vec S\cdot\nabla\times\vec E=-\int d\vec S\cdot[\nabla\times(\nabla\phi)]=0
$$

The flux:

![Figure 62](/posts/electrodynamics-note/fig_62.png)

Here we used $4\pi k_1=1/\varepsilon_0$.

**Biot–Savart theorem**:

![Figure 63](/posts/electrodynamics-note/fig_63.png)

$$
\vec A(\vec r)\equiv k_2\int J\,\frac{d\vec l'}{R}\ (+\nabla\chi)=k_2\int d\tau'\,\frac{\vec j(\vec r')}{R}+\nabla\chi ,
$$

then $\vec B(\vec r)=\nabla\times\vec A(\vec r)$.

Examine the flux:

$$
\oint_\tau d\vec S\cdot\vec B=\int_\tau d\tau\,\nabla\cdot(\nabla\times\vec A)=0
$$

The circulation:

![Figure 64](/posts/electrodynamics-note/fig_64.png)

where ($R=|\vec r-\vec r'|$)

![Figure 65](/posts/electrodynamics-note/fig_65.png)

At infinity $\vec j$ vanishes; for the static case $\partial\rho/\partial t=0\to\nabla\cdot\vec j=0$.

Therefore

![Figure 66](/posts/electrodynamics-note/fig_66.png)

$J$ is the current intensity.

**Faraday**:

$$
\oint d\vec l\cdot\vec E=-\int_S d\vec S\cdot\frac{\partial\vec B}{\partial t}
$$

A generalization of Coulomb's law (static)

### 1.3.2　Maxwell's Equations in Differential Form

**Charge conservation**:

![Figure 67](/posts/electrodynamics-note/fig_67.png)

![Figure 68](/posts/electrodynamics-note/fig_68.png)

$$
\vec F=\int_\tau d\tau\,\big[\rho(\vec r)\vec E(\vec r)+\vec j\times\vec B(\vec r)\big]\ \to\ \int_\tau d\tau\,(\vec f-\rho\vec E-\vec j\times\vec B)
$$

**Lorentz force**: $\vec f=\rho\vec E+\vec j\times\vec B$ is independent! The four equations above and charge conservation are not independent $\to$ discussed further below.

$$
\frac{\partial\rho}{\partial t}+\nabla\cdot\vec j=0,\qquad \nabla\cdot\vec E=\frac{1}{\varepsilon_0}\rho,\qquad \nabla\times\vec B=\mu_0\vec j
$$

$$
\Downarrow
$$

![Figure 69](/posts/electrodynamics-note/fig_69.png)

This contradicts charge conservation.

Since $\nabla\times\vec B=\mu_0\vec j$ holds only for **steady currents**, we write

$$
\nabla\times\vec B=\mu_0\vec j+\mu_0\varepsilon_0\frac{\partial\vec E}{\partial t}\qquad(\text{displacement current term})
$$

so that $\dfrac{\partial\rho}{\partial t}+\nabla\cdot\vec j=0$: the 4 Maxwell equations already contain charge conservation. Hence

> **【Maxwell's Equations in Vacuum】**
> 
> $$\begin{cases} \nabla\cdot\vec E=\rho/\varepsilon_0\\[2pt] \nabla\times\vec E=-\dfrac{\partial\vec B}{\partial t} \end{cases}\xrightarrow{\ \text{Helmholtz}\ }\vec E\ \text{field},\qquad \begin{cases} \nabla\cdot\vec B=0\\[2pt] \nabla\times\vec B=\mu_0\vec j+\mu_0\varepsilon_0\dfrac{\partial\vec E}{\partial t} \end{cases}\xrightarrow{\ \text{Helmholtz}\ }\vec B\ \text{field}$$
>

**Q: Are Maxwell's equations overdetermined?** 6 unknowns, 8 equations.

![Figure 70](/posts/electrodynamics-note/fig_70.png)

The key point is that a curl has only 2 independent components.

From the Helmholtz longitudinal/transverse decomposition (longitudinal field: $\nabla\times=0$; transverse field: $\nabla\cdot=0$):

$$
\vec E=\vec E_L+\vec E_T,\qquad \vec B=\vec B_L+\vec B_T
$$

![Figure 71](/posts/electrodynamics-note/fig_71.png)

$\vec B_L$ satisfies $\nabla\cdot\vec B_L=0$ and $\nabla\times\vec B_L=0$: the longitudinal field is trivial.

**If a magnetic monopole density $\rho_m$ is added**, the equations become more symmetric:

![Figure 72](/posts/electrodynamics-note/fig_72.png)

**Electric–magnetic duality**:

![Figure 73](/posts/electrodynamics-note/fig_73.png)

The equations below keep their form.

![Figure 74](/posts/electrodynamics-note/fig_74.png)

**A more general electric–magnetic duality**:

![Figure 75](/posts/electrodynamics-note/fig_75.png)

The equations are invariant under multiplication by the factor $e^{i\theta}$; $\theta=-\dfrac{\pi}{2}$ is the electric–magnetic duality above.

![Figure 1](/posts/electrodynamics-note/fig_1.png)

*Labels: 积分方程：需积分域 = integral equations: require an integration domain, 微分方程：要求可微 = differential equations: require differentiability.*

## 1.4　Field Equations of the Electromagnetic Interaction in Media

### 1.4.1　Electromagnetic Properties of Matter

Macroscopic matter is made of atoms, and the electromagnetic interaction dominates inside atoms $\ \Downarrow\;$ discuss the common electromagnetic behavior of most atoms $\longrightarrow$ macroscopic effects.

**From the charge viewpoint**:

![Figure 2](/posts/electrodynamics-note/fig_2.png)

*Labels: 非极性 = nonpolar, 极性 = polar.*

Common feature: macroscopic dipole moments appear.

> **【Polarization】**
> 
> $$\vec P=\lim_{\Delta\tau\to0}\frac{\sum\vec p}{\Delta\tau}=n_p\vec p,\qquad \vec P=\vec P(\vec E,\vec B)\quad\text{constitutive equations of matter}$$
>

**From the current viewpoint**: macroscopic magnetic moments form.

> **【Magnetization】**
> 
> $$\vec M=\lim_{\Delta\tau\to0}\frac{\sum\vec m}{\Delta\tau}=n_m\vec m,\qquad \vec M=\vec M(\vec E,\vec B)\quad\text{constitutive equations of matter}$$
>

### 1.4.2　Polarization Charge & Magnetization Charge

**Polarization charge & magnetization current (non-conductors)**: introduce these extra charges $\rho'$ and currents $\vec j'$ into Maxwell's equations; $\rho_f$ & $\vec j_c$ are the free charge & the conduction current.

**Q**: given $\vec P$, what is the $\rho'$ it produces? Given $\vec P$ and $\vec M$, what is the $\vec j'$ they produce?

Electric dipole: $\displaystyle\phi=\frac{1}{4\pi\varepsilon_0}\frac{\vec r\cdot\vec p}{r^3}+\phi_0$; magnetic dipole: $\displaystyle\vec A=\frac{\mu_0}{4\pi}\frac{\vec m\times\vec r}{r^3}+\vec A_0$.

In general ($\vec R=\vec r-\vec r'$):

$$
\phi(\vec r)=\int d\tau'\,\frac{k_1\rho'(\vec r')}{R}+\int dS'\,\frac{k_1\sigma'(\vec r')}{R}
$$

Dipole-moment description:

$$
\phi(\vec r)=\int\frac{k_1\vec R\cdot\vec P(\vec r')\,d\tau'}{R^3}+\phi_0
$$

The two are equivalent $\longrightarrow$

![Figure 76](/posts/electrodynamics-note/fig_76.png)

Comparing gives

$$
\rho'(\vec r)=-\nabla\cdot\vec P(\vec r),\qquad \sigma'(\vec r)=\hat n\cdot\vec P(\vec r) .
$$

**Magnetization current**: $\vec j'=\vec j_1+\vec j_2$, where $\vec j_1$ is related to $\vec P\sim t$, the time dependence of the polarization:

$$
\frac{\partial\rho'}{\partial t}+\nabla\cdot\vec j_1=0\ \longrightarrow\ \vec j_1=\frac{\partial\vec P}{\partial t}
$$

In general

$$
\vec A(\vec r)=\int d\tau'\,\frac{k_2\vec j_2(\vec r')}{R}+\int dS'\,\frac{k_2\,\vec i'(\vec r')}{R}
$$

Dipole

![Figure 77](/posts/electrodynamics-note/fig_77.png)

then

$$
\vec j_2(\vec r)=\nabla\times\vec M(\vec r),\qquad \vec i'(\vec r)=\vec M(\vec r)\times\hat n .
$$

### 1.4.3　Electromagnetic Field Equations in Matter

Add the contributions $\rho'$ and $\vec j'$ of the medium:

![Figure 78](/posts/electrodynamics-note/fig_78.png)

$$
\rho'=-\nabla\cdot\vec P,\qquad \vec j'=\nabla\times\vec M+\frac{\partial\vec P}{\partial t}
$$

Let

$$
\vec D=\varepsilon_0\vec E+\vec P,\qquad \vec H=\frac{1}{\mu_0}\vec B-\vec M ,
$$

then

> **【Maxwell's Equations in Media】**
> 
> $$\nabla\cdot\vec D=\rho_f,\qquad \nabla\times\vec E=-\frac{\partial\vec B}{\partial t},\qquad \nabla\times\vec H=\vec j_c+\frac{\partial\vec D}{\partial t},\qquad \nabla\cdot\vec B=0$$
>

12 components, so the equations are not enough.

**Dielectrics**: experiment gives

$$
\vec P=\chi_e\varepsilon_0\vec E,\qquad \vec D=\varepsilon_0(1+\chi_e)\vec E=\varepsilon_0\varepsilon_r\vec E=\varepsilon\vec E .
$$

linear / nonlinear.

**Conductors**:

$$
J=\frac{\Delta\varphi}{R},\qquad R=\lambda\frac{l}{S},\qquad \vec j=\frac{J}{S}=\gamma\vec E
$$

$\vec E$ is the electric field that drives the current; there are also magnetically driven currents.

**Magnetic media**:

$$
\vec M=\chi_m\vec H,\qquad \vec B=\mu_0(1+\chi_m)\vec H=\mu_0\mu_r\vec H=\mu\vec H .
$$

There are also electrically driven magnetization and magnetically driven polarization.

**Refractive index**: $n(\omega)=\sqrt{\varepsilon(\omega)\mu(\omega)}$.

## 1.5　Boundary Conditions for the Electromagnetic Field

The special form of the integral equations at a boundary.

![Figure 3](/posts/electrodynamics-note/fig_3.png)

![Figure 79](/posts/electrodynamics-note/fig_79.png)

## 1.6　Energy and Momentum Conversion and Conservation in the Electromagnetic Interaction

### 1.6.1　General Form of the Energy Conversion and Conservation Law for a Field and Charge System

- Energy density of the field $w(\vec r,t)$;

- Momentum density $\vec g(\vec r,t)$;

- Energy flux density $\vec S(\vec r,t)$;

- Momentum flux density $\overleftrightarrow{\mathcal T}(\vec r,t)$, a second-rank tensor: $d\vec S\cdot\overleftrightarrow{\mathcal T}=\vec g$

**Energy conversion & conservation law**:

$$
-\oint_V d\vec\sigma\cdot\vec S=\int_V dV\,\vec f\cdot\vec v+\frac{d}{dt}\int_V dV\,w
$$

$\vec f$ is the Lorentz force, and $\vec f\cdot\vec v$ is the work done by the electromagnetic force.

$$
-\nabla\cdot\vec S=\vec f\cdot\vec v+\frac{\partial w}{\partial t}
$$

Left: energy flowing inward; first term on the right: conversion into mechanical energy; second term on the right: conversion into electromagnetic energy.

**Momentum**:

$$
-\oint_V d\vec\sigma\cdot\overleftrightarrow{\mathcal T}=\int_V dV\,\vec f+\frac{d}{dt}\int_V dV\,\vec g,\qquad -\nabla\cdot\overleftrightarrow{\mathcal T}=\vec f+\frac{\partial\vec g}{\partial t}
$$

### 1.6.2　Deriving Energy Conservation from Maxwell's Equations

$$
\vec f\cdot\vec v=(\rho_f\vec E+\rho_f\vec v\times\vec B)\cdot\vec v=\rho_f\vec v\cdot\vec E=\vec j_c\cdot\vec E
$$

Turn this into a divergence term, giving $\nabla\cdot(\cdots)+\dfrac{\partial}{\partial t}(\cdots)=0$, from which the expressions for $\vec S$ and $w$ follow.

![Figure 80](/posts/electrodynamics-note/fig_80.png)

then

$$
\vec S=\vec E\times\vec H,\qquad \frac{\partial w}{\partial t}=\vec E\cdot\frac{\partial\vec D}{\partial t}+\vec H\cdot\frac{\partial\vec B}{\partial t} .
$$

For a linear medium

$$
\frac{\partial w}{\partial t}=\varepsilon\vec E\cdot\frac{\partial\vec E}{\partial t}+\frac1\mu\vec B\cdot\frac{\partial\vec B}{\partial t}=\frac{\partial}{\partial t}\Big(\frac12(\vec E\cdot\vec D+\vec H\cdot\vec B)\Big) ,
$$

In this case

> **【Energy Density and Energy Flux Density】**
> 
> $$w=\frac12(\vec E\cdot\vec D+\vec H\cdot\vec B)\quad(\text{the field has energy}),\qquad \vec S=\vec E\times\vec H$$
>

In vacuum & in a medium:

![Figure 81](/posts/electrodynamics-note/fig_81.png)

**If the force on bound charges is taken into account**:

![Figure 82](/posts/electrodynamics-note/fig_82.png)

Deriving separately gives

$$
\vec f\cdot\vec v=-\nabla\cdot\vec S-\frac{\partial w}{\partial t},\qquad \vec f_{\text{bound}}\cdot\vec v=\nabla\cdot\vec S_{\text{bound}}+\frac{\partial w_{\text{bound}}}{\partial t}
$$

The work done on bound charges = the net energy stored in the medium. Hence

$$
\vec f_{\text{all}}\cdot\vec v=-\nabla\cdot\vec S_0-\frac{\partial w_0}{\partial t} .
$$

### 1.6.3　Deriving Momentum Conservation from Maxwell's Equations

Express everything with $\vec E$, $\vec B$, $\vec D$, $\vec H$:

![Figure 83](/posts/electrodynamics-note/fig_83.png)

Collect terms: $(\nabla\cdot\vec B)=0$, $\vec E\times\dfrac{\partial\vec B}{\partial t}+\vec E\times(\nabla\times\vec E)=0$.

![Figure 84](/posts/electrodynamics-note/fig_84.png)

Comparing with $\vec f=-\nabla\cdot\overleftrightarrow{\mathcal T}-\dfrac{\partial\vec g}{\partial t}$, we get

> **【Momentum Flux Density and Momentum Density】**
> 
> $$\overleftrightarrow{\mathcal T}=-\varepsilon_0\vec E\vec E+\frac12\varepsilon_0E^2\overleftrightarrow{I}-\frac{\vec B\vec B}{\mu_0}+\frac1{2\mu_0}B^2\overleftrightarrow{I},\qquad \vec g=\varepsilon_0\vec E\times\vec B$$
>

Momentum is in general not conserved between two charged bodies (the momentum of the field must be taken into account).

### 1.6.3　Conservation of Electromagnetic Energy

**Current in a wire**:

![Figure 4](/posts/electrodynamics-note/fig_4.png)

$$
\vec E=E_t\hat n_z+E_n\hat n_r,\qquad \varepsilon_0E_n=\sigma
$$

$E_n\hat n_r$ comes from the net charge on the conductor surface; $E_t$ is the electric field along the $z$ direction inside the conductor.

$$
\vec H=\frac{J}{2\pi a}\hat n_\phi
$$

$$
\vec S=\vec E\times\vec H=\frac{J}{2\pi a}(-E_t\hat n_r+E_n\hat n_z)=\frac{J}{2\pi a}\Big(-E_t\hat n_r+\frac{\sigma}{\varepsilon_0}\hat n_z\Big)
$$

![Figure 5](/posts/electrodynamics-note/fig_5.png)

Along the $z$ direction no energy flux enters or leaves the conductor; the flux entering the conductor along the $r$ direction is given by $\dfrac{JE_t}{2\pi a}$, i.e. Ohmic heating.

For a battery: there is an energy flux outward from its side.

**So the view that energy is transported by the kinetic energy of electrons is wrong.**

### 1.6.4　Tensor Force and Radiation Pressure

Take a region of volume $V$:

$$
-\oint_V d\vec\sigma\cdot\overleftrightarrow{\mathcal T}=\int_V dV\,\vec f+\frac{d}{dt}\int_V dV\,\vec g,\qquad \int_V dV\,\vec f=\frac{d\vec P_m}{dt}\ (\text{mechanical momentum}),\quad \int_V dV\,\vec g=\vec P_e\ (\text{electromagnetic momentum})
$$

then

$$
\frac{d}{dt}\big[\vec P_m+\vec P_e\big]=-\oint_V d\vec\sigma\cdot\overleftrightarrow{\mathcal T}
$$

(sum of the forces on the surface)

$-\overleftrightarrow{\mathcal T}$ represents the external force on a unit surface of $V$:

$$
\vec f_{\text{surface}}=-\hat n\cdot\overleftrightarrow{\mathcal T}=\varepsilon_0\Big(\hat n\cdot\vec E\vec E-\frac12E^2\hat n\Big)+\frac1{\mu_0}\Big(\hat n\cdot\vec B\vec B-\frac12B^2\hat n\Big)
$$

Viewed in the plane containing both $\vec E$ and $\hat n$:

![Figure 6](/posts/electrodynamics-note/fig_6.png)

![Figure 85](/posts/electrodynamics-note/fig_85.png)

$$
\vec f_E=\frac12\varepsilon_0E^2(\hat n\cos2\theta_E+\vec e_E\sin2\theta_E),\qquad \vec f_B=\frac1{2\mu_0}B^2(\hat n\cos2\theta_B+\vec e_B\sin2\theta_B)
$$

**Faraday**: the direction of tension in the rubber bands of the electric and magnetic field lines.

Consider a "flux tube":

![Figure 7](/posts/electrodynamics-note/fig_7.png)

*Labels: 侧面 = side surface.*

The electromagnetic field appears at the surface of matter; if $\theta$ is undetermined:

$$
\overline{\cos2\theta}=\frac{\int d\Omega\,\cos2\theta}{\int d\Omega}=-\frac13,\qquad \overline{\sin2\theta}=0
$$

hence

$$
\overline{\vec f}=-\frac{\hat n}{3}\Big(\frac12\varepsilon_0E^2+\frac1{2\mu_0}B^2\Big)=-\frac{\hat n}{3}\,w\qquad\text{pressure}
$$

Sun: radiation pressure balances gravity.

### 1.6.5　Conservation of Angular Momentum, Magnetic Monopoles, Charge Quantization

$$
\vec L_{\text{field}}=\int dV\,\vec r\times\vec g=\mu_0\varepsilon_0\int dV\,\vec r\times(\vec E\times\vec H)
$$

Let there be an electric charge at $\vec r$ and a magnetic charge at $\vec r'$, with $\hat n\equiv\dfrac{\vec r}{r}$ and $\hat n'\equiv\dfrac{\vec r'}{r'}$.

For the magnetic charge $\displaystyle\vec H=\frac{g}{4\pi\mu_0}\frac{\vec r}{r^3}=\frac{g}{4\pi\mu_0}\frac{\hat n}{r^2}$; for the electric charge $\displaystyle\vec E=\frac{e}{4\pi\varepsilon_0}\frac{\hat n'}{r'^2}$.

Angular momentum of the system

![Figure 86](/posts/electrodynamics-note/fig_86.png)

As the boundary $\to\infty$, the first term $\sim\int d\Omega\,\hat n=0$; the second term $\sim\int dV\,\dfrac{e}{\varepsilon_0}\delta(\vec r-\vec R)\hat n$, with $\vec R=\vec r'-\vec r$. (Quantization?)

$$
\vec F=e\vec v\times\vec B=e\Big(\frac{d\vec R}{dt}\Big)\times\mu_0\vec H=\frac{eg}{4\pi}\frac{(d\vec R/dt)\times\vec R}{R^3}
$$

![Figure 87](/posts/electrodynamics-note/fig_87.png)

Hence $\Delta(\vec L_{\text{mechanical}}+\vec L_{\text{field}})=0$: **angular momentum is conserved**.

---

## Part.2　Special Relativity

Finals are starting, is it still too late to learn this now?

## Chap. 5　Special Relativity

### 5.1　Basics

**5.1.1　Origin**

SR comes out of electrodynamics and requires knowledge of electromagnetic wave propagation.

**5.1.2　The Principle of Relativity**

The laws of physics are the same in different inertial frames: velocity is relative, acceleration is absolute.

Galileo, Newton: the laws of mechanics hold in all inertial frames.

Q: In which frame do Maxwell's equations hold? The existing principle of relativity fails for Maxwell's equations, so the "ether" was hypothesized.

**5.1.3　Experimental Basis**

- Measuring the speed relative to the ether: the Michelson–Morley experiment $\to$ no ether;

- Double-star experiments: deny that the speed of light depends on the source.

### 5.2　Basic Principles of Relativity and the Lorentz Transformation

**5.2.1　Basic Principles**

> **【Basic Principles of Special Relativity】**
>
> **Principle of relativity**: all inertial frames are equivalent.
>
> **Constancy of the speed of light**: electromagnetic waves propagate at speed $c$ in vacuum.

Constancy of the speed of light $\Downarrow$ is used to define the time $t$; the one-way speed of light cannot be tested; no matter travels faster than light.

**5.2.2　Galilean Transformation**

Assumptions:

1.  Space and time are homogeneous $\longrightarrow$ $\begin{cases}x'=\alpha x+\beta t\\ t'=\gamma x+\delta t\end{cases}$

2.  Relativity of motion:

    - Seen from $S$, $S'$ has velocity $V$: $dx'=0$, $\dfrac{dx}{dt}=-\dfrac{\beta}{\alpha}=V$;

    - Seen from $S'$, $S$ has velocity $-V$: $dx=0$, $\dfrac{dx'}{dt'}=\dfrac{\beta}{\delta}=-V$;

    hence $x'=\alpha(x-Vt)$, $t'=\gamma x+\alpha t$.

3.  Absolute time: $t=t'$ $\to$ $\delta=1$, $x'=x-Vt$, $t'=t$.

**5.2.3　Lorentz Transformation**

Keep the assumptions of homogeneous space-time and relativity of motion:

$$
x'=\alpha(x-Vt),\qquad t'=\gamma x+\alpha t .
$$

Replace absolute time by this: at $t=t'=0$ a spherical electromagnetic wave is emitted from the origin,

$$
\begin{cases} x^2+y^2+z^2-c^2t^2=0\\ x'^2+y'^2+z'^2-c^2t'^2=0\end{cases}\quad\text{(satisfied by all events reached by the light wave)} \qquad\text{substituting}\quad \begin{cases}x'=\alpha(x-Vt)\\ t'=\gamma x+\alpha t\end{cases}
$$

which gives

$$
\begin{cases} x^2+y^2+z^2-c^2t^2=0\\ \alpha^2(x-Vt)^2+y^2+z^2-c^2(\gamma x+\alpha t)^2=0\end{cases}
$$

Hence

$$
(\alpha^2-1-c^2\gamma^2)x^2-2\alpha^2Vxt-(\alpha^2-1)c^2t^2-2c^2\alpha\gamma xt+\alpha^2V^2t^2=0
$$

Hence

![Figure 88](/posts/electrodynamics-note/fig_88.png)

and we obtain

> **【Lorentz Transformation】**
> 
> $$x'=\frac{x-Vt}{\sqrt{1-V^2/c^2}},\qquad t'=\frac{t-\frac{V}{c^2}x}{\sqrt{1-V^2/c^2}}$$
>

Generalization:

![Figure 89](/posts/electrodynamics-note/fig_89.png)

Further

$$
\begin{cases} \vec r'=\vec r-\vec Vt+\Big(\dfrac{1}{\sqrt{1-V^2/c^2}}-1\Big)(\vec r-\vec Vt)\cdot\dfrac{\vec V\vec V}{VV}\\[12pt] t'=\dfrac{t-\frac{\vec r\cdot\vec V}{c^2}}{\sqrt{1-V^2/c^2}} \end{cases}
$$

**Examine the velocity transformation**: $\vec u=\dfrac{d\vec r}{dt}$,

![Figure 90](/posts/electrodynamics-note/fig_90.png)

and then

> **【Relativistic Velocity Addition】**
> 
> $$\vec u'=\frac{1}{1-\frac{\vec V\cdot\vec u}{c^2}}\Big(\sqrt{1-\frac{V^2}{c^2}}\,(\vec u-\vec V)+\Big(1-\sqrt{1-\frac{V^2}{c^2}}\Big)(\vec u-\vec V)\cdot\frac{\vec V\vec V}{VV}\Big)$$
>

### 5.3　Relativistic Theory of Space-Time

**Simultaneity, Moving Clocks & Rulers**

Relativity of simultaneity:

$$
\Delta t'=\frac{\Delta t-\frac{V}{c^2}\Delta x}{\sqrt{1-V^2/c^2}}
$$

- $\Delta x'\to0$: $\Delta t=\dfrac{\Delta t'}{\sqrt{1-V^2/c^2}}$, moving clocks run slow;

- $\Delta t\to0$: $\Delta x'=\dfrac{\Delta x}{\sqrt{1-V^2/c^2}}$, moving rulers are shortened. Only kinematics is involved.

**Remarks on time**

- Newton: absolute time, flowing uniformly by itself;

- Lorentz: a new local time of "purely formal" nature;

- Poincaré: interprets local time as the reading of a clock at rest in a frame moving relative to the ether;

- Einstein: there is no absolute time; local time is the physical time of an inertial frame.

**Invariance of the interval** (looking for an absolute standard independent of the reference frame):

> **【Interval】**
> 
> $$\Delta s^2\equiv c^2(t_1-t_2)^2-(x_1-x_2)^2-(y_1-y_2)^2-(z_1-z_2)^2\qquad\text{invariant under Lorentz transformation}$$
>

For an infinitesimal interval ($\vec v=d\vec r/dt$)

$$
ds^2=c^2dt^2-d\vec r\cdot d\vec r=c^2dt^2\Big(1-\frac{v^2}{c^2}\Big)=c^2d\tau^2=-dl_0^2 .
$$

- For $ds^2>0$: $d\tau\equiv\frac1c\sqrt{ds^2}$ is the proper time of a clock, an invariant with the dimension of time derived from the interval;

- For $ds^2<0$: $dl_0\equiv\sqrt{-ds^2}$ is the proper length of a ruler, an invariant with the dimension of length derived from the interval.

**Classification of the relation between 2 events**: $\Delta s^2>0$ timelike; $\Delta s^2<0$ spacelike; $\Delta s^2=0$ lightlike.

**Timelike interval**

- Signal speed $v=\sqrt{\dfrac{\Delta x^2}{\Delta t^2}+\dfrac{\Delta y^2}{\Delta t^2}+\dfrac{\Delta z^2}{\Delta t^2}}$, $0<\Delta s^2=(c^2-v^2)\Delta t^2$, so $v< c$. Then the two events can be connected by a light signal, because the signal speed needed to connect them is $< c$.

- Time order:

$$
\Delta t'=\frac{\Delta t-\frac{V}{c^2}\Delta x}{\sqrt{1-\frac{V^2}{c^2}}}=\frac{\Delta t}{\sqrt{1-\frac{V^2}{c^2}}}\Big[1-\frac{Vv}{c^2}\Big]
$$

Since $v< c$, $\Delta t'$ and $\Delta t$ have the same sign: the order of events is unchanged.

- Spatial order: $\Delta y=\Delta z=0$,

$$
\Delta x'=\frac{\Delta x-V\Delta t}{\sqrt{1-V^2/c^2}}=\Delta x\,\frac{1-\frac{V}{v}}{\sqrt{1-\frac{V^2}{c^2}}}
$$

The spatial order is not fixed, and there exists a frame in which the two events occur at the same place.

**Spacelike interval**

- Signal speed $v>c$;

- Time order: $\Delta t'$ and $\Delta t$ can have either sign, and there exists a frame in which the events are simultaneous;

- Spatial order: $\Delta x'$ and $\Delta x$ have the same sign.

**Lightlike interval**

- Signal speed $v=c$;

- Time order: $\Delta t'$ and $\Delta t$ have the same sign, and as $V\to c$, $\Delta t'\to0$;

- Spatial order: $\Delta x'$ and $\Delta x$ have the same sign, and as $V\to c$, $\Delta x'\to0$.

Classical mechanics takes $c\to\infty$, in which case there are only timelike events.

With $(x,y,z,t)$ as coordinates, $\Delta s^2$ is invariant $\longrightarrow$ **Minkowski space**.

![Figure 8](/posts/electrodynamics-note/fig_8.png)

*Labels: 类时 = timelike, 类光 = lightlike, 类空 = spacelike, 有因果性：类时 = causal: timelike, 无因果性：类空 = acausal: spacelike, 所有信号速度 = all signal speeds, 无超距作用 = no action at a distance.*

### 5.4　Covariance of Relativistic Theory

**Four-dimensional space-time coordinate transformation**

A general Lorentz transformation has 6 independent degrees of freedom: three for relative motion and three for relative rotation of the coordinate axes.

$$
x'_\mu=a_{\mu\nu}x_\nu
$$

Since the interval is invariant

$$
x'_\mu x'_\mu=a_{\mu\nu}x_\nu a_{\mu\lambda}x_\lambda=a_{\mu\nu}a_{\mu\lambda}x_\nu x_\lambda=x_\nu x_\nu ,
$$

then $a_{\mu\nu}a_{\mu\lambda}=\delta_{\nu\lambda}$, giving 10 constraint equations; $16-10=6$ $\to$ degrees of freedom of $a_{\mu\nu}$.

The inverse transformation can also be derived:

$$
x_\mu=\delta_{\mu\nu}x_\nu=a_{\lambda\mu}a_{\lambda\nu}x_\nu=a_{\lambda\mu}x'_\lambda .
$$

$$
X'=AX,\quad X=A^{\mathrm T}X';\qquad A^{\mathrm T}A=I,\quad AA^{\mathrm T}=I\ \longrightarrow\ \det I=1=(\det A)^2
$$

$\Downarrow\quad\det A=1$: pure rotation; $\det A=-1$: spatial reflection or time reversal.

**Flatness of space-time: why the Lorentz transformation is linear**

Take any inertial frames moving with relative velocity $\vec V$, namely $S$ and $S'$, with $\vec V$ along the $x$ direction, and let the two frames coincide at $t=t'=0$:

$$
x'=f_x(x,t),\qquad y'=y,\qquad z'=z,\qquad t'=f_t(x,t) .
$$

Consider a translation in $S$ along $x$ and $t$: $x\to x+x_0$, $t\to t+t_0$. If space-time is homogeneous, $S'$ should also see a corresponding translation $x'\to x'+x_0'$, $t'\to t'+t_0'$, then

$$
f_x(x,t)+x_0'=f_x(x+x_0,t+t_0),\qquad f_t(x,t)+t_0'=f_t(x+x_0,t+t_0) .
$$

$\to$ set $x=0$, $t=0$:

$$
f_x(0,0)+x_0'=f_x(x_0,t_0),\qquad f_t(0,0)+t_0'=f_t(x_0,t_0) .
$$

(subtracting the two equations) eliminating $x_0'$ and $t_0'$:

$$
\begin{aligned} f_x(x,t)-f_x(0,0)+f_x(x_0,t_0)&=f_x(x+x_0,t+t_0)\\ f_t(x,t)-f_t(0,0)+f_t(x_0,t_0)&=f_t(x+x_0,t+t_0) \end{aligned}
$$

Let $g_x(x,t)\equiv f_x(x,t)-f_x(0,0)$, $g_t(x,t)\equiv f_t(x,t)-f_t(0,0)$, then

$$
\begin{aligned} g_x(x+x_0,t+t_0)&=f_x(x+x_0,t+t_0)-f_x(0,0)=g_x(x,t)+g_x(x_0,t_0)\\ g_t(x+x_0,t+t_0)&=f_t(x+x_0,t+t_0)-f_t(0,0)=g_t(x,t)+g_t(x_0,t_0) \end{aligned}
$$

which proves linearity. $f_x(0,0)$ and $f_t(0,0)$ are removed by the condition that the coordinate systems coincide at $t=t'=0$.

- Linear $x_\mu'=a_{\mu\nu}x_\nu$: the **Lorentz group**;

- More general transformations $x_\mu'=a_{\mu\nu}x_\nu+b_\mu$: the **Poincaré group**.

Experimentally one only requires the law of inertia to hold: the **group of inertial motions**

$$
x_\mu'=\frac{a_{\mu\nu}x_\nu+b_\mu}{c_\lambda x_\lambda+d},\qquad \left|\begin{array}{c|c} a_{\mu\nu} & b_\mu\\ \hline c_\lambda & d\end{array}\right|\neq0 ,
$$

Then space-time is no longer homogeneous.

**Mathematical expression of the principle of relativity**

Tensor equations in 3+1 dimensions:

- Rank 0: scalar, invariant under transformation, $\varphi'=\varphi$;

- Rank 1: $A_\mu'=a_{\mu\nu}A_\nu$, a generalization of coordinate transformation;

- Rank 2: $B_{\mu\nu}'=a_{\mu\mu'}a_{\nu\nu'}B_{\mu'\nu'}$;

- $\vdots$

- Rank $n$: $T'_{\mu_1\cdots\mu_n}=a_{\mu_1\mu_1'}\cdots a_{\mu_n\mu_n'}T_{\mu_1'\cdots\mu_n'}$.

A tensor equation is the same in every inertial frame: the equation in the new coordinate system has the same form as in the old one $\longrightarrow$ the principle of relativity.

With tensors one can write the equations of physical laws that satisfy the principle of relativity $\longrightarrow$ covariant expression of physical laws.

Q: How are the algebraic rules, the tensor systems, and physical laws expressed with tensors?

**Tensor operations**

- Rank $n$ $\pm$ rank $n$ is still rank $n$;

- Rank $m$ $\times$ rank $n$ $=$ rank $(m+n)$: tensor product;

- Contraction: rank $m$ $\to$ rank $m-2$.

**Examples of tensors**

- $c$, $\tau$, charge, rest mass $\longrightarrow$ Lorentz scalars;

- Four-dimensional volume element $d^4x'=|\det A|\,d^4x=d^4x$;

- 4-velocity $u_\mu=\dfrac{dx_\mu}{d\tau}$: $dx_\mu$ is a four-vector, $d\tau$ is an invariant;

- **Covariant derivative** $\partial/\partial x_\mu$: a rank-1 tensor, $\dfrac{\partial}{\partial x_\mu'}=\dfrac{\partial x_\nu}{\partial x_\mu'}\dfrac{\partial}{\partial x_\nu}=a_{\mu\nu}\dfrac{\partial}{\partial x_\nu}$;

- **d’Alembertian** $\Box\equiv\partial_\mu\partial_\mu=\nabla^2-\dfrac{1}{c^2}\dfrac{\partial^2}{\partial t^2}$, a rank-0 tensor.

### Relativistic Mechanics

Principle of least action:

$$
S=\int_a^b dt\,L(q,\dot q)
$$

The actual path

$$
0=\delta S\ \longrightarrow\ -\frac{\partial L}{\partial q}+\frac{d}{dt}\frac{\partial L}{\partial\dot q}=0
$$

$$
p=\frac{\partial L}{\partial\dot q},\qquad H=p\dot q-L
$$

$$
\frac{dp}{dt}=\frac{\partial L}{\partial q},\qquad \frac{dH}{dt}=\frac{dp}{dt}\dot q+p\frac{d\dot q}{dt}-\frac{\partial L}{\partial q}\frac{dq}{dt}-\frac{\partial L}{\partial\dot q}\frac{d\dot q}{dt}
$$

**Point-particle mechanics: the free particle**

$$
S=-m_0c\int_a^b ds,\qquad ds=c\sqrt{1-v^2/c^2}\,dt\ \longrightarrow\ S=-m_0c^2\int_a^b dt\,\sqrt{1-v^2/c^2}
$$

$$
L=-m_0c^2\sqrt{1-v^2/c^2}\ \xrightarrow{\ c\to\infty\ }\ -m_0c^2+\frac12m_0v^2
$$

$$
p_i=\frac{\partial L}{\partial v_i}=\frac{m_0v_i}{\sqrt{1-v^2/c^2}},\qquad \vec p=\frac{m_0\vec v}{\sqrt{1-v^2/c^2}}=m_0\vec u=m\vec v,\qquad m=\frac{m_0}{\sqrt{1-v^2/c^2}}
$$

$$
H=\vec p\cdot\vec v-L=\frac{m_0v^2}{\sqrt{1-v^2/c^2}}+m_0c^2\sqrt{1-v^2/c^2}=\frac{m_0c^2}{\sqrt{1-v^2/c^2}}=mc^2
$$

For a free particle: $\dfrac{dp_i}{dt}=0$, $\dfrac{d\vec p}{dt}=0$, $\dfrac{dH}{dt}=0$.

> **【4-Velocity and 4-Momentum】**
> 
> $$u^\mu=\frac{dx^\mu}{d\tau}=\frac{1}{\sqrt{1-v^2/c^2}}\frac{dx^\mu}{dt}=\frac{(\vec v,ic)}{\sqrt{1-v^2/c^2}},\qquad \vec p=m_0\vec u=m\vec v,\qquad p^\mu\equiv m_0u^\mu=\Big(\vec p,\frac{iH}{c}\Big)$$
>

**A charged point particle and charge distributions in an external electromagnetic field**: $\big(\vec A,\frac ic\phi\big)$ is a 4-vector.

Add to the free particle a term for the interaction between charge and the EM field:

$$
S=-m_0c\int_a^b ds+e\int_a^b dx_\mu A_\mu
$$

This gives gauge invariance: $A_\mu\to A_\mu'=A_\mu+\partial_\mu\chi$ (gauge), which amounts to $L\to L'+\dfrac{d\Phi}{dt}$.

$$
S=\int_a^b\big(-m_0c\,ds+e\vec A\cdot d\vec r-e\phi\,dt\big)
$$

Here $e\vec v\cdot\vec A-e\phi$ is the additional term in the Lagrangian for a charged particle. The corresponding Lagrangian

$$
L=-m_0c^2\sqrt{1-v^2/c^2}+e\vec v\cdot\vec A-e\phi ,
$$

$$
\vec p=\vec p_m+e\vec A\quad(\text{canonical momentum}=\text{mechanical momentum}+e\vec A),\qquad H=\frac{m_0c^2}{\sqrt{1-v^2/c^2}}+e\phi .
$$

Using

$$
\nabla(\vec a\cdot\vec b)=\vec a\cdot\nabla\vec b+\vec b\cdot\nabla\vec a+\vec b\times(\nabla\times\vec a)+\vec a\times(\nabla\times\vec b),
$$

$$
\sum_{i=1}^3\frac{\partial L}{\partial x_i}\vec e_i=\nabla L=e\nabla(\vec A\cdot\vec v)-e\nabla\phi=e\vec v\cdot\nabla\vec A+e\vec v\times(\nabla\times\vec A)-e\nabla\phi .
$$

From $-\dfrac{\partial L}{\partial x_i}+\dfrac{d}{dt}\dfrac{\partial L}{\partial v_i}=0$,

$$
\frac{d}{dt}\Big(\frac{m_0\vec v}{\sqrt{1-v^2/c^2}}\Big)=\frac{d\vec p_{\text{canonical}}}{dt}-e\frac{d\vec A}{dt}=\nabla L-e\frac{d\vec A}{dt} .
$$

From the $\nabla L$ found above:

![Figure 91](/posts/electrodynamics-note/fig_91.png)

From $\vec E=-\nabla\phi-\dfrac{\partial\vec A}{\partial t}$, $\vec B=\nabla\times\vec A$.

Since $\big(\vec A,\frac ic\phi\big)$ is a 4-vector, the transformation formulas of $\vec E$ and $\vec B$ follow:

> **【Transformation Formulas of $\vec E$ and $\vec B$】**
> 
> $$\begin{aligned} E_x'&=E_x, & E_y'&=\frac{E_y-vB_z}{\sqrt{1-v^2/c^2}}, & E_z'&=\frac{E_z+vB_y}{\sqrt{1-v^2/c^2}},\\ B_x'&=B_x, & B_y'&=\frac{B_y+\frac{v}{c^2}E_z}{\sqrt{1-v^2/c^2}}, & B_z'&=\frac{B_z-\frac{v}{c^2}E_y}{\sqrt{1-v^2/c^2}} . \end{aligned}$$
>

**Point charges and their flow** $\longrightarrow$ generalized to the special case of a continuous charge distribution and its flow:

$$
\rho(\vec r,\vec r')=e\,\delta(\vec r-\vec r'),\qquad \vec j(\vec r,\vec r')=\rho(\vec r,\vec r')\,\vec v
$$

$$
e\,\delta(\vec r-\vec r')\,d\tau\,dx_\mu=\rho\,d\tau\,dx_\mu=\rho\frac{dx_\mu}{dt}dt\,d\tau=j_\mu\,dt\,d\tau
$$

$$
j_\mu\equiv\rho\frac{dx_\mu}{dt}=(\vec j,ic\rho)\qquad\overset{\text{compare}}{\Longleftrightarrow}\qquad x_\mu=(\vec r,ict)
$$

$$
\frac{\partial\rho}{\partial t}+\nabla\cdot\vec j=0\iff\partial_\mu j_\mu=0\qquad\Big(\frac{\partial j_4}{\partial x_4}+\frac{\partial j_i}{\partial x_i}=0\Big)
$$

$\partial_\mu j_\mu$ is a scalar, invariant under Lorentz transformations.

### Covariant Expression of Relativistic Mechanics

$$
P_\mu=p_\mu+eA_\mu\quad(\text{canonical}=\text{mechanical}+eA_\mu),\qquad p_\mu\equiv m_0u_\mu,\qquad u_\mu=\Big(\frac{\vec v}{\sqrt{1-v^2/c^2}},\frac{ic}{\sqrt{1-v^2/c^2}}\Big)
$$

Construct the tensor:

> **【Electromagnetic Field Tensor】**
> 
> $$F_{\mu\nu}\equiv\partial_\mu A_\nu-\partial_\nu A_\mu= \begin{pmatrix} 0 & B_3 & -B_2 & -\frac ic E_1\\ -B_3 & 0 & B_1 & -\frac ic E_2\\ B_2 & -B_1 & 0 & -\frac ic E_3\\ \frac ic E_1 & \frac ic E_2 & \frac ic E_3 & 0 \end{pmatrix}$$
>

$\longrightarrow$ Lorentz transformation:

$$
F_{\mu\nu}'=a_{\mu\lambda}a_{\nu\lambda'}F_{\lambda\lambda'},\qquad F'=AFA^{\mathrm T}=a_{\mu\lambda}F_{\lambda\lambda'}(a^{\mathrm T})_{\lambda'\nu} .
$$

that is, a rank-2 tensor transformation.

**Relation between $F_{\mu\nu}$ and the fields $\vec E$, $\vec B$**:

$$
\begin{cases}F_{ij}=\varepsilon_{ijk}B_k\\ F_{4i}=-F_{i4}=\frac ic E_i\end{cases}\iff \begin{cases}B_i=\frac12\varepsilon_{ijk}F_{jk}\\ E_i=-ic\,F_{4i}\end{cases}
$$

**4-dimensional force**:

$$
f_\mu\equiv F_{\mu\nu}j_\nu=\Big(\rho\vec E+\vec j\times\vec B,\ \frac ic\,\vec j\cdot\vec E\Big)
$$

![Figure 92](/posts/electrodynamics-note/fig_92.png)

$\vec j\cdot\vec E\,(=\sigma E^2)$ = power.

$$
f_\mu\equiv F_{\mu\nu}j_\nu=\Big(\rho\vec E+\vec j\times\vec B,\ \frac ic\,\vec j\cdot\vec E\Big)
$$

**For a point charge**:

![Figure 93](/posts/electrodynamics-note/fig_93.png)

Hence $j_\mu$ is a 4-vector.

$$
\underbrace{\frac{dp_\mu}{d\tau}=K_\mu}_{\text{Newton equation}}\ \Longrightarrow\ K_\mu=\Big(\vec K,\frac ic\vec K\cdot\vec v\Big)=eF_{\mu\nu}u_\nu\qquad(K_\mu:\ \text{4-force})
$$

4-Lorentz force density (rate of change of energy-momentum):

$$
f_\mu=\int d\tau\,\delta^{(4)}(\vec x-\vec x')\,K_\mu =\Big(\frac{e}{\sqrt{1-v^2/c^2}}(\vec E+\vec v\times\vec B),\ \frac{\frac{ie}{c}\vec E\cdot\vec v}{\sqrt{1-v^2/c^2}}\Big)
$$

Pass to the point charge via the 4-force vector $K_\mu$.

Or

$$
\vec F=\vec K\sqrt{1-\frac{v^2}{c^2}},\qquad \vec F=\frac{d\vec p}{dt},\qquad \vec F\cdot\vec v=\frac{dH}{dt} \quad\Longrightarrow\quad \vec F'=\frac{d\vec p'}{dt'},\qquad \vec F'\cdot\vec v'=\frac{dH'}{dt'} .
$$

**Starting from the action, covariant derivation**:

$$
S=-m_0c\int_a^b\sqrt{-dx_\mu dx_\mu}+e\int_a^b dx_\mu A_\mu
$$

![Figure 94](/posts/electrodynamics-note/fig_94.png)

$\delta x_\mu$ are independent $\longrightarrow$ $-m_0\dfrac{du_\mu}{d\tau}+eu_\nu F_{\mu\nu}=0$, that is

> **【Covariant Equation of Motion】**
> 
> $$\frac{dp_\mu}{d\tau}=eF_{\mu\nu}u_\nu$$
>

### Relativistic Electrodynamics

To describe the motion of the electromagnetic field, one should add to the action a term that purely reflects the electromagnetic field and satisfies the principle of gauge invariance. Only terms of this kind are possible:

![Figure 95](/posts/electrodynamics-note/fig_95.png)

The latter breaks spatial inversion and is a total 4-divergence.

**Given the charges and currents, examine the external electromagnetic field**:

$$
S=\int dt\,d\tau\Big[-\frac1{4\mu_0}F_{\mu\nu}F_{\mu\nu}+j_\mu A_\mu\Big]\qquad(j_\mu:\ \text{current \& charge})
$$

![Figure 96](/posts/electrodynamics-note/fig_96.png)

A total differential $\to$ set the boundary to 0. Equivalent to $\delta S=0$:

$$
\partial_\mu F_{\mu\nu}=-\mu_0j_\nu ;
$$

It follows automatically from $F_{\mu\nu}=\partial_\mu A_\nu-\partial_\nu A_\mu$ that:

$$
\partial_\mu F_{\nu\lambda}+\partial_\nu F_{\lambda\mu}+\partial_\lambda F_{\mu\nu}=0 .
$$

![Figure 97](/posts/electrodynamics-note/fig_97.png)

From $\delta S=0$ one derives $\partial_\mu F_{\mu\nu}=-\mu_0j_\nu$, which is equivalent to $\nabla\times\vec B=\mu_0\vec j+\mu_0\varepsilon_0\dfrac{\partial\vec E}{\partial t}$ and $\nabla\cdot\vec E=\rho/\varepsilon_0$.

![Figure 98](/posts/electrodynamics-note/fig_98.png)

Then let

$$
S=\int dt\,d\tau\Big[\Big(-\frac1{4\mu_0}\Big)F_{\mu\nu}F_{\mu\nu}+j_\mu A_\mu\Big]
$$

Taking the extremum $\delta S=0$ gives Maxwell's equations.

**Vector potential & Maxwell's equations**

Where do Maxwell's equations come from? Experimental laws? A Lagrangian?

$$
\delta S=0\ \Longrightarrow\ \partial_\mu F_{\mu\nu}=-\mu_0j_\nu,\qquad \partial_\mu F_{\nu\lambda}+\partial_\nu F_{\lambda\mu}+\partial_\lambda F_{\mu\nu}=0
$$

- **Define the vector potential $A_\mu$** $\Longrightarrow$ the field strength can be defined, $F_{\mu\nu}\equiv\partial_\mu A_\nu-\partial_\nu A_\mu$  
  $\Longrightarrow$ the structure of the field strength makes $\partial_\mu F_{\nu\lambda}+\partial_\nu F_{\lambda\mu}+\partial_\lambda F_{\mu\nu}=0$ hold automatically, and also $\partial_\mu\partial_\nu F_{\mu\nu}=0$;

- (since charge conservation $\iff\partial_\mu j_\mu=0$) $\Longrightarrow$ one can define $j_\nu=-\dfrac{1}{\mu_0}\partial_\mu F_{\mu\nu}$.

**Polarization & magnetization**

Transformation formulas of $\vec E$ and $\vec B$ between frames

![Figure 99](/posts/electrodynamics-note/fig_99.png)

that is, $F_{\mu\nu}'=a_{\mu\mu'}a_{\nu\nu'}F_{\mu'\nu'}$.

Maxwell's equations in a medium:

![Figure 100](/posts/electrodynamics-note/fig_100.png)

To ensure that the equation above still holds after $\vec E$, $\vec B$, $\vec P$, $\vec M$ are transformed between frames, there is a correspondence: let $\vec E\Rightarrow\dfrac{\vec P}{\varepsilon_0}$, $\vec B\Rightarrow-\mu_0\vec M$; then $\Big(\dfrac{\vec P}{\varepsilon_0},-\mu_0\vec M\Big)$ should transform like $(\vec E,\vec B)$. This motivates introducing

$$
M_{\mu\nu}\equiv\begin{pmatrix} 0 & -M_3 & M_2 & -icP_1\\ M_3 & 0 & -M_1 & -icP_2\\ -M_2 & M_1 & 0 & -icP_3\\ icP_1 & icP_2 & icP_3 & 0 \end{pmatrix}
$$

so that Maxwell's equations become

> **【Covariant Form of Maxwell's Equations in Media】**
> 
> $$\partial_\mu\big[F_{\mu\nu}+\mu_0M_{\mu\nu}\big]=-\mu_0j_\nu\quad(j_\nu:\ \text{free charge}),\qquad \partial_\mu F_{\nu\lambda}+\partial_\nu F_{\lambda\mu}+\partial_\lambda F_{\mu\nu}=0$$
>

### Conservation of Energy-Momentum (Covariant Form)

Maxwell's equations in vacuum:

$$
\partial_\mu F_{\mu\nu}=-\mu_0j_\nu,\qquad \partial_\mu F_{\nu\lambda}+\partial_\nu F_{\lambda\mu}+\partial_\lambda F_{\mu\nu}=0 ;\qquad f_\mu\equiv F_{\mu\nu}j_\nu\quad(\text{4-Lorentz Force})
$$

![Figure 101](/posts/electrodynamics-note/fig_101.png)

Use the antisymmetry of $F_{\mu\nu}$:

![Figure 102](/posts/electrodynamics-note/fig_102.png)

The second equality uses $\partial_{(\mu}F_{\nu\lambda)}=0$. That is

> **【Energy-Momentum Tensor】**
> 
> $$f_\mu=-\partial_\nu T_{\mu\nu},\qquad T_{\mu\nu}\equiv\frac1{\mu_0}\Big(F_{\mu\nu'}F_{\nu\nu'}-\frac14\delta_{\mu\nu}F_{\mu'\nu'}F_{\mu'\nu'}\Big)=T_{\nu\mu}\quad(\text{symmetric tensor})$$
>

where $F_{\mu'\nu'}F_{\mu'\nu'}=2\Big(B^2-\dfrac{E^2}{c^2}\Big)$, $F_{ij}=\varepsilon_{ijk}B_k$, $F_{4i}=-F_{i4}=\dfrac ic E_i$. Hence

![Figure 103](/posts/electrodynamics-note/fig_103.png)

**Summary**: $T_{ij}=\mathcal T_{ij}$, $T_{i4}=T_{4i}=icg_i=\dfrac ic S_i$, $T_{44}=-W$.

$T_{\mu\nu}$ is a **traceless tensor**: $T_{\mu\mu}=0$.

![Figure 104](/posts/electrodynamics-note/fig_104.png)

$$
\vec f\cdot\vec v=\rho\vec v\cdot\vec E=\vec j\cdot\vec E
$$

$$
T_{\mu\nu}=\left(\begin{array}{c|c}\overleftrightarrow{\mathcal T} & \frac ic\vec S=ic\vec g\\ \hline \frac ic\vec S=ic\vec g & -W\end{array}\right)\qquad\text{energy-momentum tensor}
$$

- Static, three-dimensionally isotropic $\longrightarrow$ $T=\begin{pmatrix}p&&&\\&p&&\\&&p&\\&&&-\rho\end{pmatrix}$;

- Four-dimensionally isotropic $\longrightarrow$ $T=-E_{\text{vacuum}}\begin{pmatrix}1&&&\\&1&&\\&&1&\\&&&1\end{pmatrix}$.

Relativistic matter: $T_{\mu\nu}$ traceless $\to$ $p=\frac13\rho$; non-relativistic matter: $p=0$.

Isotropic: $\vec S=c^2\vec g=0$, $\overleftrightarrow{\mathcal T}=p\overleftrightarrow I=-E_{\text{vacuum}}\overleftrightarrow I$, $W=\rho=E_{\text{vacuum}}$, $p=-E_{\text{vacuum}}$.

Surface pressure:

$$
\vec f_{\text{surface}}=-\hat n\cdot\overleftrightarrow{\mathcal T}=-\hat n\,p=\hat n\,E_{\text{vacuum}}
$$

Vacuum energy can make the universe expand.

### Lorentz Transformation of Energy-Momentum

4-electromagnetic energy-momentum

$$
P_\mu(t)=\int_{\text{all space}}d\vec r\,T_{4\mu}(\vec r,t)
$$

It is like one column of $T$ $\longrightarrow$ is it a 4-vector?

![Figure 105](/posts/electrodynamics-note/fig_105.png)

that is

$$
a_{4\lambda}a_{\mu\nu}\int_{\text{all space}}d\vec r'\,T_{\lambda\nu}(\vec r,t)\overset{?}{=}a_{\mu\nu}\int_{\text{all space}}d\vec r\,T_{4\nu}(\vec r,t) .
$$

If they are equal, the energy-momentum defined by $T$ agrees with the 4-dimensional energy-momentum.

For the 4-energy-momentum of a lump of charge system at rest in frame $S$, with fixed relative distances: $T_{4i}=T_{i4}=0$ (no momentum flow). Hence

$$
P_\mu=\delta_{\mu4}\int d\vec r\,T_{44}(\vec r)\equiv im_0c\,\delta_{\mu4}\qquad(S\ \text{frame})
$$

In frame $S$ the charge system is at rest. $P_\mu=(\vec p,iE/c)$: in the rest frame there is no magnetic field $\to$ no electromagnetic momentum, and no $t$ dependence.

Naturally from the definition, considering only $T_{44}$ & $T_{ij}$:

$$
P_\mu'(t')=a_{4\lambda}a_{\mu\nu}\int d\vec r'\,T_{\lambda\nu}(\vec r) =a_{44}a_{\mu4}\int d\vec r'\,T_{44}(\vec r')+a_{4i}a_{\mu j}\int d\vec r'\,T_{ij}(\vec r')\qquad(S'\ \text{frame})
$$

Frame $S'$ moves with $v$ relative to $S$, $\gamma=\dfrac{1}{\sqrt{1-v^2/c^2}}=a_{44}$; $\vec r=\vec r(\vec r',t')$:

![Figure 106](/posts/electrodynamics-note/fig_106.png)

The first term is like $a_{\mu\nu}P_\nu$, where here originally $P_\nu=im_0c\,\delta_{4\nu}$: this part satisfies the Lorentz transformation of the 4-momentum; the second term: a general charge system cannot make this term vanish.

But such a system cannot be maintained by **electromagnetic forces** alone. Consider the external force on this system $\longrightarrow$ the Poincaré stress $T^{\text{poincaré}}_{\mu\nu}$. Taking into account that in the calculation of energy-momentum

$$
\partial_\mu\big(T_{\mu\nu}+T^{\text{poincaré}}_{\mu\nu}\big)=0
$$

the net force at every space-time point of the system is 0.

> **【Laue Theorem】**
> 
> $$\partial_\mu\tilde T_{\mu\nu}=0,\qquad \tilde T_{\mu\nu}\equiv T_{\mu\nu}+T^{\text{poincaré}}_{\mu\nu}$$
>

In frame $S$, $T_{\mu\nu}$ has no explicit time dependence, and the $T^{\text{poincaré}}_{\mu\nu}$ that keeps it stable has none either $\longrightarrow$ $\tilde T_{\mu\nu}$ has no explicit time dependence $\Rightarrow$ $\partial_4\tilde T_{\mu\nu}=0$ $\Rightarrow$ $\partial_k\tilde T_{k\nu}=0$. Hence

![Figure 107](/posts/electrodynamics-note/fig_107.png)

(The second term vanishes because $\partial_k\tilde T_{kj}=0$; assume it is 0 at the boundary: $T_{kj}$ decays fast enough.) Hence

$$
P_\mu'(t')=a_{\mu4}\,im_0c+\frac1\gamma a_{4i}a_{\mu j}\underbrace{\int d\vec r\,\tilde T_{ij}(\vec r)}_{\to0} \quad\Longrightarrow\quad P_\mu'(t')=a_{\mu4}\,im_0c\quad\text{transforms as a 4-vector}
$$

$$
E=\frac{m_0c^2}{\sqrt{1-v^2/c^2}},\qquad \vec p=\frac{m_0\vec v}{\sqrt{1-v^2/c^2}},\qquad im_0c=\int_{\text{all space}}d\vec r\,\tilde T_{44}(\vec r) .
$$

An alternative definition of the total energy-momentum (Landau):

$$
P_\mu(t)=\int dS_\nu\,T_{\nu\mu}(\vec r,t)
$$

### Magnetic Monopoles – Gauge Invariance – Witten Effect

**Dirac magnetic monopole**

![Figure 9](/posts/electrodynamics-note/fig_9.png)

*Labels: 弦 = string, 螺线管 = solenoid.*

![Figure 108](/posts/electrodynamics-note/fig_108.png)

**If the curvature of the tail is different**:

![Figure 10](/posts/electrodynamics-note/fig_10.png)

then

$$
\vec A_{L'}(\vec r)-\vec A_L(\vec r)=\frac{g}{4\pi}\oint_{C=L'-L}d\vec l'\times\nabla'\frac{1}{|\vec r-\vec r'|}
$$

If one assumes that the positive and negative magnetic poles on the string cancel exactly, the result should be independent of the path $L$.

![Figure 109](/posts/electrodynamics-note/fig_109.png)

$\Omega(\vec r)$ is the solid angle subtended by $C$ at the point $\vec r$.

Hence

$$
\vec A_{L'}(\vec r)-\vec A_L(\vec r)=-\nabla\frac{g\,\Omega(\vec r)}{4\pi}\qquad\Big(\chi=-\frac{g\,\Omega}{4\pi}\ \text{ gauge transformation}\Big)
$$

$L$ is the Dirac string; can we do without the Dirac string?

If there is no Dirac string $\to$ no singularity $\to$ the Helmholtz theorem can be used:

![Figure 110](/posts/electrodynamics-note/fig_110.png)

![Figure 111](/posts/electrodynamics-note/fig_111.png)

Here we used $d\tau'\,\nabla'=dx\,dy\,dz\Big(\dfrac{\partial}{\partial x}\vec e_x+\cdots\Big)=dy\,dz\,\vec e_x+\cdots=d\vec S'$.

Then the transverse field that determines $\vec B$ vanishes, $\vec A_T=0$: **the Dirac string cannot be dispensed with**.

**Charge quantization**

$$
\Big(i\hbar\frac{\partial}{\partial t}+e\phi\Big)^2\Psi=\big[(-i\hbar\nabla+e\vec A)^2c^2+m_0^2c^4\big]\Psi
$$

Perform a change of the Dirac string:

$$
\vec A'(\vec r,t)\equiv\vec A(\vec r,t)-\nabla\frac{g\,\Omega(\vec r)}{4\pi},\qquad \phi'(\vec r,t)\equiv\phi(\vec r,t) .
$$

Changing the Dirac string is a gauge transformation, corresponding to a **change of the wave function**:

$$
\Psi'(\vec r,t)\equiv e^{\frac{ieg}{4\pi\hbar}\Omega(\vec r)}\,\Psi(\vec r,t)
$$

![Figure 11](/posts/electrodynamics-note/fig_11.png)

Requirement: if $\Psi(\vec r,t)$ is continuous and single-valued, then $\Psi'(\vec r,t)$ should also be single-valued and continuous. As $\vec r$ crosses the surface $S$ $\longrightarrow$ $\Delta\Omega=4\pi$, so

$$
e^{\frac{ieg}{4\pi\hbar}\Delta\Omega}=1\ \longrightarrow\ \frac{eg}{\hbar}=2\pi n,\qquad n\in\mathbb Z ,
$$

which gives the **charge quantization condition**.

**Witten effect**: in a medium with $\theta\neq0$, a magnetic monopole leads to fractional charge.

## Chap. 3　Propagation of Electromagnetic Waves

### 3.1　Wave Equations and Plane-Wave Solutions in an Ideal Insulating Medium

The case where the electromagnetic field changes rapidly with time.

**Wave equations**

$\vec B=\mu\vec H$, $\vec D=\varepsilon\vec E$; for an ideal insulating medium $\gamma=0$: the free charge and conduction current vanish. Rewrite Maxwell's equations:

![Figure 112](/posts/electrodynamics-note/fig_112.png)

$\xrightarrow{\ \times\mu\ }$

$$
\nabla\times\vec B-(\nabla\ln\mu)\times\vec B=\mu\varepsilon\frac{\partial\vec E}{\partial t},\qquad \nabla\cdot\vec E=-(\nabla\ln\varepsilon)\cdot\vec E .
$$

then

$$
\nabla^2\vec E=-\nabla\big[\nabla\cdot\vec E+(\nabla\ln\varepsilon)\cdot\vec E\big]+\nabla^2\vec E=-\nabla\times(\nabla\times\vec E)-\nabla\big[(\nabla\ln\varepsilon)\cdot\vec E\big] .
$$

\# where

![Figure 113](/posts/electrodynamics-note/fig_113.png)

then

![Figure 114](/posts/electrodynamics-note/fig_114.png)

then

> **【Wave Equation for $\vec E$ in an Inhomogeneous Medium】**
> 
> $$\nabla^2\vec E-\frac{1}{v^2}\frac{\partial^2\vec E}{\partial t^2}=(\nabla\ln\mu)\cdot\nabla\vec E-(\nabla\vec E)\cdot(\nabla\ln\mu)-\nabla\big[(\nabla\ln\varepsilon)\cdot\vec E\big],\qquad v^2=\frac{1}{\mu\varepsilon}$$
>

Next derive $\nabla^2\vec B$:

![Figure 115](/posts/electrodynamics-note/fig_115.png)

In summary

> **【Wave Equation for $\vec B$ in an Inhomogeneous Medium】**
> 
> $$\Big(\nabla^2-\frac{1}{v^2}\frac{\partial^2}{\partial t^2}\Big)\vec B=-\nabla\ln(\mu\varepsilon)\times\big[\nabla\times\vec B-(\nabla\ln\mu)\times\vec B\big]-\nabla\times\big[(\nabla\ln\mu)\times\vec B\big]$$
>

---

## Part.3　Basic Laws of Electromagnetic Phenomena, and Some Calculations in Special Relativity

I crammed for three days before the GR exam and then decided to crawl instead. I tried to lie flat but just couldn't really relax :(

Still, spending several days on only one thing has a cozy feeling of stealing some leisure from a busy schedule～

I wrote this part while reviewing for the quiz, so it's a bit messy, sorry :(

## 20210323　Field Theory & Tensor Analysis

**Dot product**

1.  $(\vec f\cdot\overleftrightarrow T)_j=(f_i\vec e_i\cdot T_{kl}\vec e_k\vec e_l)_j=(f_iT_{il}\vec e_l)_j=f_iT_{ij}$, $(\overleftrightarrow T\cdot\vec f)_j=T_{jk}f_k$. In general $\vec f\cdot\overleftrightarrow T\neq\overleftrightarrow T\cdot\vec f$. If $\overleftrightarrow T$ is symmetric, $T_{jk}=T_{kj}$, then $f_iT_{ij}=T_{ji}f_i$ and $\vec f\cdot\overleftrightarrow T=\overleftrightarrow T\cdot\vec f$.

2.  $\vec f\cdot(\vec g\vec h)=f_ig_ih_k\vec e_k=(\vec f\cdot\vec g)\vec h$, $(\vec g\vec h)\cdot\vec f=\vec g(\vec h\cdot\vec f)$.

3.  $\overleftrightarrow S:\overleftrightarrow T=S_{ij}T_{ji}=T_{ji}S_{ij}=\overleftrightarrow T:\overleftrightarrow S$.

**Cross product**: $\varepsilon_{ijk}\equiv\vec e_i\cdot(\vec e_j\times\vec e_k)$, $(\vec e_j\times\vec e_k)_i=\varepsilon_{ijk}$, $\vec e_j\times\vec e_k=\varepsilon_{ijk}\vec e_i$.

![Figure 116](/posts/electrodynamics-note/fig_116.png)

In general $\vec f\times\overleftrightarrow T\neq\overleftrightarrow T\times\vec f$.

$$
\vec f\times\overleftrightarrow I=\overleftrightarrow I\times\vec f=\varepsilon_{mnj}\delta_{im}f_n=\varepsilon_{inj}f_n=\begin{pmatrix}0&-f_3&f_2\\ f_3&0&-f_1\\ -f_2&f_1&0\end{pmatrix}
$$

**Differential operator** $\nabla=\vec e_i\dfrac{\partial}{\partial x_i}$:

![Figure 117](/posts/electrodynamics-note/fig_117.png)

![Figure 118](/posts/electrodynamics-note/fig_118.png)

> **【Commonly Used Results】**
> 
> $$\nabla|\vec r|=\vec e_r,\qquad \nabla f(r)=\frac{\partial f}{\partial r}\vec e_r,\qquad \nabla\vec r=\overleftrightarrow I,\qquad \nabla\cdot\vec r=3$$
>

![Figure 119](/posts/electrodynamics-note/fig_119.png)

![Figure 120](/posts/electrodynamics-note/fig_120.png)

![Figure 121](/posts/electrodynamics-note/fig_121.png)

![Figure 122](/posts/electrodynamics-note/fig_122.png)

![Figure 123](/posts/electrodynamics-note/fig_123.png)

**Integral theorems**

![Figure 124](/posts/electrodynamics-note/fig_124.png)

Hence

$$
\oint d\vec\sigma=\iiint_V dV\,\nabla,\qquad \oint d\vec l=\iint_S d\vec\sigma\times\nabla .
$$

**First Green's identity**

$$
\oint_S\psi\nabla\varphi\cdot d\vec\sigma=\iiint_V(\psi\nabla^2\varphi+\nabla\psi\cdot\nabla\varphi)\,dV,\qquad \oint d\vec\sigma\cdot\psi\nabla\varphi=\iiint_V dV\,\nabla\cdot(\psi\nabla\varphi)
$$

**Second Green's identity**

$$
\oint_S(\psi\nabla\varphi-\varphi\nabla\psi)\cdot d\vec\sigma=\iiint dV\,\nabla\cdot(\psi\nabla\varphi-\varphi\nabla\psi)=\iiint dV\,(\psi\nabla^2\varphi-\varphi\nabla^2\psi)
$$

**Third Green's identity**

$$
\oint_S\varphi\nabla\varphi\cdot d\vec\sigma=\iiint dV\,\nabla\cdot(\varphi\nabla\varphi)=\iiint\big((\nabla\varphi)^2+\varphi\nabla^2\varphi\big)\,dV
$$

**The $\delta$ function**:

$$
\delta(\vec r-\vec r_0)=-\frac{1}{4\pi}\nabla^2\frac{1}{|\vec r-\vec r_0|}
$$

![Figure 125](/posts/electrodynamics-note/fig_125.png)

**Maxwell's equations**

![Figure 126](/posts/electrodynamics-note/fig_126.png)

**Helmholtz theorem**

$$
U(\vec r)\equiv\int d^3r'\,\frac{\nabla'\cdot\vec F(\vec r')}{4\pi|\vec r-\vec r'|}\ (\text{like a scalar potential}),\qquad \vec W(\vec r)\equiv\int d^3r'\,\frac{\nabla'\times\vec F(\vec r')}{4\pi|\vec r-\vec r'|}\ (\text{like a vector potential})
$$

Using $\nabla(fg)-f\nabla g=g\nabla f$:

![Figure 127](/posts/electrodynamics-note/fig_127.png)

![Figure 128](/posts/electrodynamics-note/fig_128.png)

Here we used $\nabla\times(\nabla\times\vec A)=\nabla(\nabla\cdot\vec A)-\nabla^2\vec A$. Write $\varphi=\dfrac{1}{4\pi|\vec r-\vec r'|}$,

$$
\varphi\nabla^2\vec F=\nabla\cdot(\varphi\nabla\vec F)-\nabla\varphi\cdot\nabla\vec F=\nabla\cdot(\varphi\nabla\vec F)-\nabla\cdot\big((\nabla\varphi)\vec F\big)+\nabla^2\varphi\,\vec F ,
$$

![Figure 129](/posts/electrodynamics-note/fig_129.png)

Hence

![Figure 130](/posts/electrodynamics-note/fig_130.png)

![Figure 131](/posts/electrodynamics-note/fig_131.png)

**General laws of electromagnetic phenomena**

![Figure 132](/posts/electrodynamics-note/fig_132.png)

and:

$$
d\vec B=\frac{\mu_0}{4\pi}\frac{\vec j\,d\tau\times\vec R}{R^3}
$$

1:30, half open-book; books, lecture notes, homework allowed; 3 problems $\times$ 3 sub-questions; mathematical preparation $\times$; Chap 1; special relativity, the part on covariance.

## Chap. 1

Force of 2 on 1:

![Figure 133](/posts/electrodynamics-note/fig_133.png)

Lorentz force:

$$
\vec F=\int d\tau\,\big[\rho(\vec r)\vec E(\vec r)+\vec j(\vec r)\times\vec B(\vec r)\big]
$$

**Experimental laws**

- Charge conservation: $\displaystyle\oint d\vec S\cdot\vec j=-\frac{d}{dt}\int_\tau d\tau\,\rho$;

- Superposition principle: $\vec f=\sum\vec f_i$;

- Coulomb's theorem: $\vec f_{21}=k_1\dfrac{q_1q_2}{R^3}\vec R$;

- Biot–Savart theorem:

$$
d\vec F_{21}=k_2J_1\,d\vec l_1\times\Big(\frac{J_2\,d\vec l_2\times\vec R}{R^3}\Big)=\frac{k_2J_1J_2}{R^3}\big[(d\vec l_1\cdot\vec R)\,d\vec l_2-(d\vec l_1\cdot d\vec l_2)\vec R\big]
$$

($\vec A\times(\vec B\times\vec C)=(\vec A\cdot\vec C)\vec B-(\vec A\cdot\vec B)\vec C$)

$$
d\vec F_{12}=\frac{k_2J_2J_1}{R^3}\big[(d\vec l_2\cdot(-\vec R))\,d\vec l_1-(d\vec l_1\cdot d\vec l_2)(-\vec R)\big]=\frac{k_2J_2J_1}{R^3}\big[-(d\vec l_2\cdot\vec R)\,d\vec l_1+(d\vec l_1\cdot d\vec l_2)\vec R\big]
$$

$\Downarrow$ Deriving Maxwell's equations

$$
\vec E=k_1\int d\tau'\,\frac{\rho(\vec r')}{R^3}\vec R=-k_1\int d\tau'\,\rho(\vec r')\nabla\frac1R=-\nabla_{\vec r}\Big(k_1\int d\tau'\,\rho(\vec r')\frac1R\Big),\qquad \phi=k_1\int d\tau'\,\rho(\vec r')\frac1R
$$

![Figure 134](/posts/electrodynamics-note/fig_134.png)

$$
\vec B=\int\frac{k_2J(\vec r')\,d\vec l'\times\vec R}{R^3}=-\int k_2J(\vec r')\,d\vec l'\times\nabla\frac1R=\int\nabla\frac1R\times k_2J(\vec r')\,d\vec l'=\nabla\times\int\frac{k_2J(\vec r')\,d\vec l'}{R}
$$

![Figure 12](/posts/electrodynamics-note/fig_12.png)

![Figure 135](/posts/electrodynamics-note/fig_135.png)

![Figure 136](/posts/electrodynamics-note/fig_136.png)

$$
\nabla^2\frac1R=-4\pi\delta(\vec R)\quad\Longrightarrow\quad\oint d\vec l\cdot\vec B=\int_S d\vec S\cdot k_2\cdot4\pi\,\vec j(\vec r)
$$

![Figure 137](/posts/electrodynamics-note/fig_137.png)

![Figure 138](/posts/electrodynamics-note/fig_138.png)

$$
\oint\vec B\cdot d\vec l=4\pi k_2\int d\vec S\cdot\vec j(\vec r)
$$

Faraday: $\displaystyle\oint d\vec l\cdot\vec E=-\int_S d\vec S\cdot\frac{\partial\vec B}{\partial t}$ $\to$ generalization.

**Maxwell's equations**

$$
\nabla\cdot\vec E=\rho/\varepsilon_0,\qquad \nabla\cdot\vec B=0,\qquad \nabla\times\vec E=-\frac{\partial\vec B}{\partial t},\qquad \nabla\times\vec B=\mu_0\vec j
$$

Lorentz force $\displaystyle\vec F=\int_\tau d\tau\,\big[\rho(\vec r)\vec E(\vec r)+\vec j(\vec r)\times\vec B(\vec r)\big]$.

$$
\frac{\partial\rho}{\partial t}+\nabla\cdot\vec j=0,\qquad \rho/\varepsilon_0=\nabla\cdot\vec E,\qquad \nabla\times\vec B=\mu_0\vec j
$$

$$
\varepsilon_0\nabla\cdot\frac{\partial\vec E}{\partial t}+\frac1{\mu_0}\nabla\cdot(\nabla\times\vec B)=\varepsilon_0\frac{\partial}{\partial t}\nabla\cdot\vec E=0\qquad\text{contradiction}
$$

$$
\nabla\times\vec B=\mu_0\vec j+\mu_0\varepsilon_0\frac{\partial\vec E}{\partial t}
$$

Hence the following holds:

$$
\nabla\cdot\vec D=\rho_f,\qquad \nabla\cdot\vec B=0,\qquad \nabla\times\vec E=-\frac{\partial\vec B}{\partial t},\qquad \nabla\times\vec H=\vec j+\frac{\partial\vec D}{\partial t}
$$

**Longitudinal/transverse decomposition**: $-\nabla U$ is longitudinal, $\nabla\times\vec A$ is transverse.

![Figure 139](/posts/electrodynamics-note/fig_139.png)

$$
\vec B_L\equiv0,\qquad \vec B_T\equiv\nabla\times\vec A
$$

The longitudinal part of the magnetic field is trivial.

**Adding magnetic monopoles $\rho_m$**:

![Figure 140](/posts/electrodynamics-note/fig_140.png)

$$
\nabla\times(\vec E+i\vec H)=i(\vec j_e+i\vec j_m)+i\frac{\partial}{\partial t}(\vec D+i\vec B),\qquad \nabla\cdot(\vec D+i\vec B)=(\rho_e+i\rho_m)
$$

$\vec P=\vec P(\vec E,\vec B)$, $\vec M=\vec M(\vec E,\vec B)$.

**Dipoles**:

$$
\phi(\vec r)=\frac{\vec p\cdot\vec r}{4\pi\varepsilon_0r^3}+\phi_0,\qquad \vec A(\vec r)=\frac{\mu_0}{4\pi}\frac{\vec m\times\vec r}{r^3}+\vec A_0
$$

In general

$$
\phi(\vec r)=\int d\tau'\,\frac{k_1\rho'(\vec r')}{R}+\int dS'\,\frac{k_1\sigma'(\vec r')}{R}
$$

![Figure 141](/posts/electrodynamics-note/fig_141.png)

(compare with the "in general" formula above)

$$
\sigma'(\vec r)=\vec P\cdot\hat n,\qquad \rho'(\vec r)=-\nabla\cdot\vec P
$$

![Figure 142](/posts/electrodynamics-note/fig_142.png)

$$
\vec A'=\int d\tau'\,\frac{k_2\,\vec j(\vec r)}{R}=\int d\tau'\,\frac{k_2\,\vec j'(\vec r)}{R}+\int dS'\,\frac{k_2\,\vec i'(\vec r)}{R}
$$

$$
\vec A'=k_2\int d\tau'\,\frac{\vec M\times\vec R}{R^3}=-k_2\int d\tau'\Big(\nabla'\times\Big(\frac{\vec M}{R}\Big)-\frac1R\nabla'\times\vec M\Big)
$$

$\dfrac{\vec R}{R^3}=-\nabla\dfrac1R$: $\vec M\times\Big(-\nabla\dfrac1R\Big)=-\nabla'\dfrac1R\times\vec M$, which corresponds to $(\nabla\varphi)\times\vec M$, so

$$
\nabla\times\vec M=\vec j'(\vec r),\qquad -\hat n\times\vec M=\vec i' .
$$

**Summary**

$$
\nabla\times\vec M=\vec j',\qquad \vec M\times\hat n=\vec i',\qquad \nabla\cdot\vec P=-\rho',\qquad \hat n\cdot\vec P=\sigma'
$$

**Maxwell's equations in a dielectric**

$$
\nabla\cdot\vec D=\rho_e,\qquad \nabla\cdot\vec B=0,\qquad \nabla\times\vec E=-\frac{\partial\vec B}{\partial t},\qquad \nabla\times\vec H=\vec j_e+\frac{\partial\vec D}{\partial t}
$$

### Energy, Momentum and Angular Momentum of the Electromagnetic Field

$$
\rho=\rho_++\rho_-,\qquad \vec j=\rho_+\vec v_++\rho_-\vec v_-
$$

$$
\vec f=\rho(\vec E+\vec v\times\vec B)=\rho\vec E+\vec j\times\vec B,\qquad \text{power}\ p=\vec f\cdot\vec v=\rho\vec v\cdot\vec E=\vec j\cdot\vec E
$$

Derivation from Maxwell's equations:

![Figure 143](/posts/electrodynamics-note/fig_143.png)

![Figure 144](/posts/electrodynamics-note/fig_144.png)

where $\varepsilon_{ijk}(\partial_iB_j)E_k=\partial_i(\varepsilon_{ijk}B_jE_k)-\partial_iE_k\,\varepsilon_{ijk}B_j$.

$$
\nabla\cdot\Big(\underbrace{\frac1{\mu_0}\vec E\times\vec B}_{\text{energy flux density}}\Big)+\frac{\partial}{\partial t}\big(\underbrace{w_e}_{\text{energy density}}\big)=-\vec j\cdot\vec E
$$

Inside a medium: $\vec j=\nabla\times\vec H-\dfrac{\partial\vec D}{\partial t}$,

![Figure 145](/posts/electrodynamics-note/fig_145.png)

![Figure 146](/posts/electrodynamics-note/fig_146.png)

For a linear, lossless medium the last bracket is 0.

$$
w=\frac12(\vec E\cdot\vec D+\vec B\cdot\vec H)=\frac12\varepsilon_0E^2+\frac1{2\mu_0}B^2+w_{\text{bound}},\qquad w_{\text{bound}}=\frac12(\vec E\cdot\vec P-\vec M\cdot\vec B);\qquad \vec S_{\text{bound}}=-\vec E\times\vec M
$$

![Figure 13](/posts/electrodynamics-note/fig_13.png)

$$
\vec j\cdot\vec E+\nabla\cdot\vec S=-\frac{\partial w}{\partial t},\qquad -\frac{d}{dt}\iiint dV\,w=\iiint_V\vec j\cdot\vec E\,dV+\oint\vec S\cdot d\vec\sigma
$$

**Relation to mechanical energy**

$V$ includes all charged bodies (if not, then $\dfrac{dW_m}{dt}$ also gets a contribution from $\oint\vec S_m\cdot d\vec\sigma$):

$$
\frac{dW_m}{dt}=\iiint\vec j\cdot\vec E\,dV=\iiint\vec f\cdot\vec v\,dV
$$

The change of mechanical energy $\leftarrow$ work done by the electromagnetic force; there is no electromagnetic energy yet. Hence

$$
\frac{dW_m}{dt}+\frac{d}{dt}\iiint_V w\,dV=-\oint\vec S\cdot d\vec\sigma\qquad(\text{electromagnetic energy flows out; }S\text{ carries an electromagnetic field})
$$

### Momentum and Momentum Flux Density of the Electromagnetic Field

$$
\vec f=\rho\vec E+\vec j\times\vec B=\big(\nabla\cdot(\varepsilon_0\vec E)\big)\vec E+\frac1{\mu_0}\Big(\nabla\times\vec B-\varepsilon_0\mu_0\frac{\partial\vec E}{\partial t}\Big)\times\vec B
$$

![Figure 147](/posts/electrodynamics-note/fig_147.png)

where $(\nabla\vec B)\cdot\vec B=\vec e_i(\partial_iB_j)B_j=\vec e_i\partial_i(B_jB_j)-\vec e_i(\partial_iB_j)B_j$, i.e. $\frac12\nabla B^2=\nabla\cdot\big(\frac12B^2\overleftrightarrow I\big)$.

$$
(\nabla\times\vec E)\times\vec E=\nabla\cdot\Big(\vec E\vec E-\frac12E^2\overleftrightarrow I\Big)-\vec E(\nabla\cdot\vec E)
$$

Combined with Maxwell's equations: $(\nabla\times\vec B)\times\vec B=\nabla\cdot\Big(\vec B\vec B-\dfrac12B^2\overleftrightarrow I\Big)$.

$$
\vec f=\rho\vec E+\vec j\times\vec B=\big(\nabla\cdot(\varepsilon_0\vec E)\big)\vec E+\frac1{\mu_0}\Big(\nabla\times\vec B-\varepsilon_0\mu_0\frac{\partial\vec E}{\partial t}\Big)\times\vec B
$$

Rewrite as $\vec f=-\nabla\cdot(\ \ )+\dfrac{\partial}{\partial t}(\ \ )$: electromagnetic momentum flux and electromagnetic momentum density.

![Figure 148](/posts/electrodynamics-note/fig_148.png)

Hence

![Figure 149](/posts/electrodynamics-note/fig_149.png)

The electromagnetic side acting on the mechanical side:

![Figure 150](/posts/electrodynamics-note/fig_150.png)

![Figure 151](/posts/electrodynamics-note/fig_151.png)

$$
\vec S'=\vec S+\nabla\times\vec A,\qquad \overleftrightarrow{\mathcal T}'=\overleftrightarrow{\mathcal T}+\nabla\times\overleftrightarrow{\mathcal J}
$$

**Angular momentum**

![Figure 152](/posts/electrodynamics-note/fig_152.png)

![Figure 153](/posts/electrodynamics-note/fig_153.png)

![Figure 154](/posts/electrodynamics-note/fig_154.png)

Write $\overleftrightarrow R=-\overleftrightarrow{\mathcal T}\times\vec r$, $\vec l=\vec r\times\vec g$:

![Figure 155](/posts/electrodynamics-note/fig_155.png)

$$
\frac{d}{dt}\Big(\vec L_m+\iiint_V d\tau\,\vec l\Big)+\oint d\vec S\cdot\overleftrightarrow R=0
$$

**A system without a medium** (or one with a medium, in which case the bound charges and displacement current are included):

> **【Conservation of Energy, Momentum and Angular Momentum】**
> 
> $$\begin{aligned} p&=\vec j\cdot\vec E=-\frac{\partial}{\partial t}\underbrace{\Big(\frac12\varepsilon_0E^2+\frac1{2\mu_0}B^2\Big)}_{w}-\nabla\cdot\underbrace{\Big(\vec E\times\frac{\vec B}{\mu_0}\Big)}_{\vec S}\\ \vec f&=-\frac{\partial}{\partial t}\underbrace{(\varepsilon_0\vec E\times\vec B)}_{\vec g}-\nabla\cdot\underbrace{\Big(w\overleftrightarrow I-\varepsilon_0\vec E\vec E-\frac1{\mu_0}\vec B\vec B\Big)}_{\overleftrightarrow{\mathcal T}}\\ \vec r\times\vec f&=-\frac{\partial}{\partial t}\underbrace{(\vec r\times\vec g)}_{\vec l}-\nabla\cdot\underbrace{(-\overleftrightarrow{\mathcal T}\times\vec r)}_{\overleftrightarrow R} \end{aligned}$$
>

**A fun calculation**

**With a medium** (linear lossless medium $D_i=\varepsilon_{ij}E_j$, $B_i=\mu_{ij}H_j$):

$$
p=\vec j\cdot\vec E=\Big(\nabla\times\vec H-\frac{\partial\vec D}{\partial t}\Big)\cdot\vec E
$$

![Figure 156](/posts/electrodynamics-note/fig_156.png)

Linear $\to$

$$
\frac{\partial\vec B}{\partial t}\cdot\vec H=\partial_t(\mu_{ij}H_j)H_i=\partial_t(\mu_{ji}H_j)H_i=\partial_t(H_i)\mu_{ij}H_j=\frac{\partial\vec H}{\partial t}\cdot\vec B ,
$$

Hence

$$
p_0=-\nabla\cdot\underbrace{(\vec E\times\vec H)}_{\vec S_0}-\frac{\partial}{\partial t}\underbrace{\frac12(\vec D\cdot\vec E+\vec B\cdot\vec H)}_{w_0} .
$$

**Momentum correction**

$$
\vec f_0=\rho_0\vec E+\vec j_0\times\vec B=(\nabla\cdot\vec D)\vec E+\Big(\nabla\times\vec H-\frac{\partial\vec D}{\partial t}\Big)\times\vec B
$$

![Figure 157](/posts/electrodynamics-note/fig_157.png)

$$
(\nabla\times\vec E)\times\vec D=\nabla\cdot(\vec D\vec E)-\vec E(\nabla\cdot\vec D)-\nabla(\vec E\cdot\vec D)+\vec E\cdot\nabla\vec D,
$$

$$
\nabla\times\vec E=-\frac{\partial\vec B}{\partial t},\quad -\nabla(\vec E\cdot\vec D)+\vec E\cdot\nabla\vec D=-(\nabla\vec E)\cdot\vec D
$$

then

![Figure 158](/posts/electrodynamics-note/fig_158.png)

**Linear isotropic interface: conservation of energy and momentum**

Energy conservation:

![Figure 14](/posts/electrodynamics-note/fig_14.png)

$$
\hat n\cdot(\vec S_{02}-\vec S_{01})
$$

**Momentum conservation at the interface**

From

$$
\vec f_0=\rho_0\vec E+\vec j_0\times\vec B=-\frac{\partial(\vec D\times\vec B)}{\partial t}+\nabla\cdot(\vec D\vec E+\vec B\vec H)-(\nabla\vec E)\cdot\vec D-(\nabla\vec H)\cdot\vec B ,
$$

![Figure 159](/posts/electrodynamics-note/fig_159.png)

![Figure 160](/posts/electrodynamics-note/fig_160.png)

Hence

$$
\vec f_0-\frac12E^2\nabla\varepsilon+\frac12B^2\nabla\frac1\mu=-\frac{\partial\vec g_0}{\partial t}-\nabla\cdot\overleftrightarrow{\mathcal T}_0
$$

![Figure 15](/posts/electrodynamics-note/fig_15.png)

*Labels: 界面对自由电荷的力： = force of the interface on the free charge:, 对其积分 = integrate over it.*

$$
-\hat n\cdot\big(\overleftrightarrow{\mathcal T}_{02}-\overleftrightarrow{\mathcal T}_{01}\big)=\frac{d\vec F}{d\sigma},\qquad \oint(-\nabla\cdot\overleftrightarrow{\mathcal T}_0)\cdot d\vec S=
$$

$$
-\oint d\vec\sigma\cdot\overleftrightarrow{\mathcal T}=\int dV\,\vec f+\frac{d}{dt}\int_V dV\,\vec g
$$

$-\overleftrightarrow{\mathcal T}$ is the tensor force. $-d\vec S\cdot\overleftrightarrow{\mathcal T}$: rate of momentum increase; **surface force** $-d\vec S\cdot\overleftrightarrow{\mathcal T}$.

![Figure 16](/posts/electrodynamics-note/fig_16.png)

### SR: The General Lorentz Transformation

![Figure 161](/posts/electrodynamics-note/fig_161.png)

> **【General Lorentz Transformation】**
> 
> $$\vec r'=\vec r-\frac{\vec v\cdot\vec r}{v^2}\vec v+\gamma\Big(\frac{\vec v\cdot\vec r}{v^2}\vec v-\vec vt\Big)=\vec r+(\gamma-1)\frac{\vec v\cdot\vec r}{v^2}\vec v-\gamma\vec vt,\qquad t'=\gamma\Big(t-\frac{\vec v\cdot\vec r}{c^2}\Big)$$
>

**Covariant form**: $x_\mu'=a_{\mu\nu}x_\nu$,

![Figure 162](/posts/electrodynamics-note/fig_162.png)

$$
a_{\mu\nu}=a_{\nu\mu}^*,\qquad AA^{\mathrm T}=1,\qquad A=A^\dagger
$$

![Figure 163](/posts/electrodynamics-note/fig_163.png)

**Flatness of space-time: why the Lorentz transformation is linear**

$x'=f_x(x,t)$, $t'=f_t(x,t)$. Translate $S$ along $x$ and $t$: $x\to x+x_0$, $t\to t+t_0$; with homogeneous space-time $\to$ there is a corresponding translation in $S'$, $x'\to x'+x_0'$, $t'\to t'+t_0'$:

$$
f_x(x,t)+x_0'=f_x(x+x_0,t+t_0),\qquad f_t(x,t)+t_0'=f_t(x+x_0,t+t_0) .
$$

$x=0$, $t=0$:

$$
\begin{cases}f_x(0,0)+x_0'=f_x(x_0,t_0)\\ f_t(0,0)+t_0'=f_t(x_0,t_0)\end{cases}
$$

$$
f_x(x+x_0,t+t_0)-f_x(x_0,t_0)=f_x(x,t)-f_x(0,0),\qquad f_t(x+x_0,t+t_0)-f_t(x_0,t_0)=f_t(x,t)-f_t(0,0)
$$

$g_x(x,t)\equiv f_x(x,t)-f_x(0,0)$: the aligned transformation,

$$
g_x(x+x_0,t+t_0)=g_x(x,t)+g_x(x_0,t_0)\qquad\text{linear},\qquad x_\mu'=a_{\mu\nu}x_\nu .
$$

**Mathematical statement of the principle of relativity**: $A_\mu'=a_{\mu\nu}A_\nu$, $B_{\mu\nu}'=a_{\mu\mu'}a_{\nu\nu'}B_{\mu'\nu'}$.

Covariant formulation of physical laws: write the equations with tensors.

### Relativistic Mechanics

$$
S=-m_0c\int_a^b ds\ (\text{interval}),\qquad ds=c\sqrt{1-v^2/c^2}\,dt,\qquad L=-m_0c^2\sqrt{1-\frac{v^2}{c^2}}
$$

$$
p_i=\frac{\partial L}{\partial v_i}=\frac{m_0v_i}{\sqrt{1-\frac{v^2}{c^2}}}=m_0u_i=m\vec v,\qquad H=\vec p\cdot\vec v-L=mv^2-\big(-m(c^2-v^2)\big)=mc^2
$$

**4-velocity**:

$$
u^\mu=\frac{dx^\mu}{d\tau}=\frac{1}{\sqrt{1-v^2/c^2}}\frac{dx^\mu}{dt}=\frac{(\vec v,ic)}{\sqrt{1-v^2/c^2}}
$$

$\big(\vec A,\frac ic\phi\big)=A_\mu$, action of a point particle:

$$
S=-m_0c\int_A^B ds+e\int_A^B dx_\mu A_\mu,\qquad L=-m_0c^2\sqrt{1-\frac{v^2}{c^2}}+e\vec v\cdot\vec A-e\phi,\qquad \vec p=\frac{\partial L}{\partial\vec v}=\vec p_{\text{mechanical}}+e\vec A
$$

$$
L=-m_0c^2\sqrt{1-v^2/c^2}+e\vec v\cdot\vec A-e\phi,\qquad S=\int_{\tau_1}^{\tau_2}\gamma L\,d\tau,\qquad \gamma L=-m_0c^2\ \cdots
$$

$\dfrac{d}{dt}(\nabla_uL)=\nabla L$: corresponds to the Lorentz force equation.

![Figure 164](/posts/electrodynamics-note/fig_164.png)

$$
H=\vec P\cdot\vec u-L=(\vec p+e\vec A)\cdot\vec u+m_0c^2\sqrt{1-u^2/c^2}-e\vec u\cdot\vec A+e\phi=mc^2+e\phi
$$

$$
P_\mu=p_\mu+eA_\mu=\begin{pmatrix}\vec p\\ imc\end{pmatrix}+\begin{pmatrix}e\vec A\\ ie\frac{\phi}{c}\end{pmatrix}=\begin{pmatrix}\vec P\\ i\frac Hc\end{pmatrix}
$$

$$
\frac{\partial(ic\rho)}{ic\,\partial t}+\nabla\cdot\vec j=0,\qquad J_\mu=(\vec j,ic\rho),\qquad \partial_\mu J_\mu=0
$$

**Lorenz condition**: $\nabla\cdot\vec A+\dfrac{1}{c^2}\dfrac{\partial\varphi}{\partial t}=0$, i.e. $\partial_\mu A_\mu=0$.

**d’Alembert equation**

> **【d’Alembert Equation】**
> 
> $$\nabla^2\vec A-\frac1{c^2}\frac{\partial^2\vec A}{\partial t^2}=-\mu_0\vec j,\qquad \nabla^2\varphi-\frac1{c^2}\frac{\partial^2\varphi}{\partial t^2}=-\frac{\rho}{\varepsilon_0},$$
> 
> $$\Big(\nabla^2-\frac1{c^2}\frac{\partial^2}{\partial t^2}\Big)\Big(\vec A,\frac ic\varphi\Big)=-\mu_0(\vec j,ic\rho),\qquad \Box A_\mu=-\mu_0J_\mu$$
>

**Electromagnetic field tensor**

![Figure 165](/posts/electrodynamics-note/fig_165.png)

![Figure 166](/posts/electrodynamics-note/fig_166.png)

**4-D force density**

For a point charge:

![Figure 167](/posts/electrodynamics-note/fig_167.png)

$$
\frac{dp_\mu}{d\tau}=K_\mu\ \Rightarrow\ K_\mu=\Big(\vec K,\frac ic\vec K\cdot\vec v\Big)=eF_{\mu\nu}U_\nu,\qquad f_\mu=\int d\tau\,\delta^{(4)}(x-x')K_\mu,\qquad f_\mu=F_{\mu\nu}J_\nu
$$

Charge $e=\iiint\rho\,dV$:

$$
dV'=dV_0,\quad \rho'=\rho_0;\qquad dV=\frac{dV_0}{\gamma},\quad \rho=\gamma\rho_0 .
$$

$$
\partial_iE_i=\rho/\varepsilon_0,\qquad \partial_\mu F_{4\mu}=\frac ic\frac{\rho}{\varepsilon_0}=\frac{J_4}{c^2\varepsilon_0}=\mu_0J_4\quad(J_4=ic\rho),\qquad \partial_\mu F_{\nu\mu}=\mu_0J_\nu
$$

![Figure 168](/posts/electrodynamics-note/fig_168.png)

$$
(\vec A,0)\longrightarrow(\vec A',0)
$$

$\nabla\cdot\vec E=\rho/\varepsilon_0$,

$$
F_{\mu\nu}'=a_{\mu\mu'}a_{\nu\nu'}F_{\mu'\nu'},\qquad J_\mu'=a_{\mu\mu'}J_{\mu'},\qquad \partial_\mu'=a_{\mu\mu'}\partial_{\mu'}
$$

$$
\frac ci\partial_\mu F_{4\mu}=\frac{J_4}{ic\varepsilon_0}\ \longrightarrow\ \partial_\mu'F_{4\mu}',\qquad \partial_\mu F_{4\mu}=\frac{1}{c^2\varepsilon_0}J_4=\mu_0J_4\ \longrightarrow\ \partial_\mu'F_{4\mu}'=\mu_0J_4'
$$

$$
\partial_\mu'=a_{\mu\nu}\partial_\nu,\qquad F_{4\mu}'=a_{4\rho}a_{\mu\lambda}F_{\rho\lambda},\qquad J_4'=a_{4\rho}J_\rho
$$

Hence

$$
\underbrace{a_{\mu\nu}a_{\mu\lambda}}_{\delta_{\nu\lambda}}a_{4\rho}\,\partial_\nu F_{\rho\lambda}=\mu_0a_{4\rho}J_\rho\ \Longrightarrow\ a_{4\rho}\,\partial_\nu F_{\rho\nu}=a_{4\rho}\,\mu_0J_\rho .
$$

### Point-Particle Mechanics

**Free particle**:

$$
S=\int_a^bL\,dt=\int_a^b\gamma L\,d\tau,\qquad \gamma L\equiv-m_0c^2,\qquad L=-m_0c^2/\gamma
$$

**Charge**:

$$
S=\int_a^bL\,dt+e\int_a^bA_\mu dx_\mu\quad\Big(A_4dx_4=\frac{i\phi}{c}\,d(ict)\Big),\qquad L=-m_0c^2\sqrt{1-v^2/c^2}+e\vec v\cdot\vec A-e\phi
$$

$$
\vec P=\frac{\partial L}{\partial\vec v}=\vec p+e\vec A,\qquad \boxed{P_\mu\equiv\Big(\vec P,\frac{iH}{c}\Big)}
$$

$$
H=\vec P\cdot\vec v-L=\frac{m_0v^2}{\sqrt{1-v^2/c^2}}+e\vec v\cdot\vec A+\frac{m_0(c^2-v^2)}{\sqrt{1-v^2/c^2}}-e\vec v\cdot\vec A+e\phi=\frac{m_0c^2}{\sqrt{1-v^2/c^2}}+e\phi
$$

![Figure 169](/posts/electrodynamics-note/fig_169.png)

where

$$
\vec v\times(\nabla\times\vec A)=v_l(-\varepsilon_{ijk}\varepsilon_{klm})(\partial_iA_j)\vec e_m
$$

$$
=(\delta_{im}\delta_{jl}-\delta_{il}\delta_{jm})(\partial_iA_j)v_l\vec e_m=\nabla(\vec v\cdot\vec A)-\vec v\cdot\nabla\vec A,\qquad \nabla(\vec v\cdot\vec A)=\vec e_i(\partial_iA_j)v_j .
$$

$$
\frac{dp_\mu}{d\tau}=(\vec K,K_4),\qquad \vec K=\frac{d\vec p}{d\tau}=\frac{d\vec p}{dt}\frac{dt}{d\tau}=\gamma\vec F
$$

$$
K_4=\frac{dp_4}{d\tau}=\frac ic\frac{d}{d\tau}\sqrt{p^2c^2+m_0^2c^4}=\frac{ic}{2W}\frac{d}{d\tau}(\vec p\cdot\vec p)=\frac{ic}{W}\vec K\cdot\vec p=\frac ic\vec K\cdot\vec v
$$

$$
K_\mu=\gamma\Big(\vec F,\frac ic\vec F\cdot\vec v\Big),\qquad \vec F=e(\vec E+\vec v\times\vec B),
$$

$$
K_\mu=\gamma\Big(e(\vec E+\vec v\times\vec B),\ \frac ic e\vec v\cdot\vec E\Big)=eF_{\mu\nu}U_\nu\ \ \Updownarrow\ \ f_\mu=F_{\mu\nu}J_\nu
$$

**Point particle**: $\rho(\vec x)=e\,\delta(\vec x-\vec x')$, $\dfrac{d\vec x'}{dt}=\vec v$, $\vec j(\vec x)=\rho(\vec x)\vec v(\vec x)$, $J_\nu=$

$$
f_\mu=F_{\mu\nu}J_\nu=\Big(\rho\vec E+\vec j\times\vec B,\ \frac ic\vec j\cdot\vec E\Big)
$$

![Figure 170](/posts/electrodynamics-note/fig_170.png)

![Figure 171](/posts/electrodynamics-note/fig_171.png)

$$
\Big(\vec F,\frac ic\vec F\cdot\vec v\Big)=\frac{K_\mu}{\gamma}
$$

### Electromagnetic Field Tensor

$$
F_{\mu\nu}=\partial_\mu A_\nu-\partial_\nu A_\mu,\qquad F_{ij}=\partial_iA_j-\partial_jA_i,
$$

$$
F_{i4}=\partial_iA_4-\partial_4A_i=\partial_i\frac{i\phi}{c}-\frac{1}{ic}\frac{\partial}{\partial t}A_i=-\frac ic\Big(-\partial_i\phi-\frac{\partial}{\partial t}A_i\Big)=-\frac icE_i
$$

$$
B_k=\varepsilon_{ijk}\partial_iA_j,\qquad \varepsilon_{ijk}B_k=\varepsilon_{ijk}\varepsilon_{kmn}\partial_mA_n=\partial_iA_j-\partial_jA_i
$$

**Maxwell's equations**

$$
\nabla\cdot\vec E=\rho/\varepsilon_0,\qquad \nabla\times\vec B-\varepsilon_0\mu_0\frac{\partial\vec E}{\partial t}=\mu_0\vec j\qquad\Longrightarrow\qquad \partial_\nu F_{\mu\nu}=\mu_0J_\mu
$$

$$
\nabla\cdot\vec B=0,\qquad \nabla\times\vec E+\frac{\partial\vec B}{\partial t}=0
$$

$$
\varepsilon_{ijk}B_k=F_{ij}:\qquad \partial_1F_{23}+\partial_2F_{31}+\partial_3F_{12}=\partial_1B_1+\partial_2B_2+\partial_3B_3=0
$$

> **【Maxwell's Equations (Covariant Form)】**
> 
> $$\partial_\nu F_{\mu\nu}=\mu_0J_\mu,\qquad \partial_\lambda F_{\mu\nu}+\partial_\mu F_{\nu\lambda}+\partial_\nu F_{\lambda\mu}=0$$
>

![Figure 172](/posts/electrodynamics-note/fig_172.png)

**Point charges and their flow as a special case**

$$
\rho(\vec r,\vec r')=e\,\delta(\vec r-\vec r'),\qquad \vec j(\vec r,\vec r')=\rho(\vec r,\vec r')\vec v
$$

$$
e\,dx_\mu=e\,\delta(\vec r-\vec r')\,d\tau\,dx_\mu=\rho\,d\tau\,dx_\mu=\rho\frac{dx_\mu}{dt}dt\,d\tau=j_\mu\,dt\,d\tau,\qquad J_\mu\equiv\rho\frac{dx_\mu}{dt}=(\vec j,ic\rho)
$$

$$
\int_a^bdx_\mu\,eA_\mu=\int j_\mu\,dt\,d\tau\,A_\mu=\int dt\,d\tau\,(\vec A\cdot\vec j-\phi\rho),\qquad 0=\int j_\mu\,dt\,d\tau\,\partial_\mu\chi=-\int dt\,d\tau\,(\partial_\mu j_\mu)\chi
$$

To ensure invariance under $A_\mu\to A_\mu+\partial_\mu\chi$

### Deriving the Lorentz Force Directly from the Action

$$
S=-m_0c\int ds+e\int dx_\mu A_\mu=-m_0c\int\sqrt{-dx_\mu dx_\mu}+e\int dx_\mu A_\mu
$$

![Figure 173](/posts/electrodynamics-note/fig_173.png)

>
> $$m_0\,dU_\mu=e\,dx_\nu F_{\mu\nu},\qquad \frac{dp_\mu}{d\tau}=eF_{\mu\nu}U_\nu$$
>

$$
\nabla\cdot\vec E=\rho/\varepsilon_0,\qquad \nabla\times\vec B-\varepsilon_0\mu_0\frac{\partial\vec E}{\partial t}=\mu_0\vec j
$$

![Figure 174](/posts/electrodynamics-note/fig_174.png)

$$
\vec E\leftrightarrow c^2\vec D,\qquad \vec B\leftrightarrow\vec H,\qquad \mu_0\rho\leftrightarrow\rho_0,\qquad \mu_0\vec j\leftrightarrow\vec j_0
$$

$$
G_{\mu\nu}=\begin{pmatrix}0&H_3&-H_2&-icD_1\\ -H_3&0&H_1&-icD_2\\ H_2&-H_1&0&-icD_3\\ icD_1&icD_2&icD_3&0\end{pmatrix},\qquad G_{ij}=\varepsilon_{ijk}H_k,\quad G_{4i}=icD_i,
$$

$$
\partial_\mu G_{\mu\nu}=J_{0\mu},\quad J_{0\mu}=(\vec j_0,ic\rho_0)
$$

**Maxwell's equations**

>
> $$\begin{aligned} &\nabla\cdot\vec D=\rho_0,\quad \nabla\times\vec H-\frac{\partial\vec D}{\partial t}=\vec j_0 &&\Longleftrightarrow\quad \partial_\mu G_{\mu\nu}=J_{0\nu}\\ {}&\nabla\times\vec E+\frac{\partial\vec B}{\partial t}=0,\quad \nabla\cdot\vec B=0 &&\Longleftrightarrow\quad \partial_{(\lambda}F_{\mu\nu)}=0 \end{aligned}$$
>

$$
f_\mu=F_{\mu\nu}J_\nu=\Big(\underbrace{\rho\vec E+\vec j\times\vec B}_{\vec f},\ \underbrace{\frac{i\vec j\cdot\vec E}{c}}_{i\dot W/c}\Big)
$$

![Figure 175](/posts/electrodynamics-note/fig_175.png)

Combined with:

![Figure 176](/posts/electrodynamics-note/fig_176.png)

$$
(f_1\ \ f_2\ \ f_3\ \ f_4)=\Big(\partial_1\ \ \partial_2\ \ \partial_3\ \ \frac{\partial}{ic\,\partial t}\Big)\big(\quad\big)
$$

$$
\Big(\vec f,\frac ic\vec j\cdot\vec E\Big)=\Big(\nabla,-\frac{i\partial}{c\,\partial t}\Big) \begin{pmatrix}-\overleftrightarrow{\mathcal T}&-\frac ic\vec S\\ -ic\vec g&w\end{pmatrix}
$$

$$
f_\mu=\partial_\nu T_{\mu\nu}\qquad\Big(\overleftrightarrow F\cdot\overleftrightarrow F-\frac14(\overleftrightarrow F:\overleftrightarrow F)\overleftrightarrow I\Big)
$$

> **【Energy-Momentum Tensor】**
> 
> $$T_{\mu\nu}=\frac1{\mu_0}\Big(F_{\mu\alpha}F_{\alpha\nu}+\frac14F_{\alpha\sigma}F_{\alpha\sigma}\delta_{\mu\nu}\Big)$$
> 
> $$\overleftrightarrow{\mathcal T}=w\overleftrightarrow I-\varepsilon_0\vec E\vec E-\frac1{\mu_0}\vec B\vec B,\qquad \mathcal T_{ij}=\Big(\frac12\varepsilon_0E^2+\frac1{2\mu_0}B^2\Big)\delta_{ij}-\varepsilon_0E_iE_j-\frac1{\mu_0}B_iB_j$$
> 
> $$\vec S=\frac1{\mu_0}\vec E\times\vec B,\qquad \vec g=\varepsilon_0\vec E\times\vec B,\qquad w=\frac12\varepsilon_0E^2+\frac1{2\mu_0}B^2$$
>

$$
S=\int dt\,d\tau\Big[-\frac1{4\mu_0}F_{\mu\nu}F_{\mu\nu}+j_\mu A_\mu\Big]
$$

![Figure 177](/posts/electrodynamics-note/fig_177.png)

**Given $J_\mu$**

$$
S=\int dt\,d\tau\Big[-\frac1{4\mu_0}F_{\mu\nu}F_{\mu\nu}+J_\mu A_\mu\Big],\qquad \delta S\ \Leftrightarrow\ \partial_\mu F_{\mu\nu}=-\mu_0J_\nu
$$

$$
\partial_iF_{ij}+\partial_4F_{4j},\qquad \varepsilon_{ijk}B_k,\qquad -\nabla\times\vec B=-\mu_0\vec j
$$

**Transformation of field strengths between frames**

$$
F_{\mu\nu}'=a_{\mu\mu'}a_{\nu\nu'}F_{\mu'\nu'},\qquad \vec E_\parallel'=\vec E_\parallel,\qquad \vec B_\parallel'=
$$

![Figure 178](/posts/electrodynamics-note/fig_178.png)

$$
\partial_\nu G_{\mu\nu}=J_{0\mu},\qquad \partial_\nu F_{\mu\nu}=\mu_0J_\mu,\qquad J_\mu-J_{0\mu}=J_\mu'=\partial_\nu\Big(\frac1{\mu_0}F_{\mu\nu}-G_{\mu\nu}\Big)
$$

$$
F_{ij}=\varepsilon_{ijk}B_k,\quad F_{4i}=\frac icE_i;\qquad G_{ij}=\varepsilon_{ijk}H_k,\quad G_{4i}=
$$

### Conservation of Energy-Momentum: Covariant Form

![Figure 179](/posts/electrodynamics-note/fig_179.png)

![Figure 180](/posts/electrodynamics-note/fig_180.png)

**Relation between $T_{\mu\nu}$ and $F_{\mu\nu}$**

$$
\partial_\mu F_{\mu\nu}=-\mu_0J_\nu,\qquad \partial_\mu F_{\nu\lambda}+\partial_\nu F_{\lambda\mu}+\partial_\lambda F_{\mu\nu}=0,\qquad f_\mu\equiv F_{\mu\nu}J_\nu
$$

![Figure 181](/posts/electrodynamics-note/fig_181.png)

Hence

>
> $$f_\mu=\partial_{\mu'}T_{\mu'\mu},\qquad T_{\mu'\mu}=-\frac1{\mu_0}\Big(F_{\nu\mu'}F_{\nu\mu}-\frac14F_{\nu\mu''}F_{\nu\mu''}\delta_{\mu\mu'}\Big)$$
>

$$
T_{ij}=-\frac1{\mu_0}\Big(F_{\nu i}F_{\nu j}-\frac14F_{\alpha\sigma}F_{\alpha\sigma}\delta_{ij}\Big)
$$

![Figure 182](/posts/electrodynamics-note/fig_182.png)

$$
F_{ij}=\varepsilon_{ijk}B_k,\qquad F_{ij}=\varepsilon_{ijl}B_l,\qquad \varepsilon_{jli}\varepsilon_{ijk},\qquad \delta_{jj}\delta_{lk},\qquad (\delta_{ji}\delta_{ml}-\delta_{jl}\delta_{mi})B_lB_m
$$

![Figure 183](/posts/electrodynamics-note/fig_183.png)

$$
-\Big(w\overleftrightarrow I-\Big(\varepsilon_0\vec E\vec E+\frac1{\mu_0}\vec B\vec B\Big)\Big)=-\overleftrightarrow{\mathcal T}
$$

Hence $\vec f$

![Figure 184](/posts/electrodynamics-note/fig_184.png)

![Figure 185](/posts/electrodynamics-note/fig_185.png)

![Figure 186](/posts/electrodynamics-note/fig_186.png)

$$
(-\overleftrightarrow{\mathcal T}\times\vec r)_{ij}=(\vec r\times\overleftrightarrow{\mathcal T})_{ij}
$$

![Figure 187](/posts/electrodynamics-note/fig_187.png)

$$
i\neq m;\qquad i=m:\ -2\mathcal T_{im}=\mathcal T_{ll}-\mathcal T_{mi}
$$

$$
\nabla\cdot\overleftrightarrow R=\vec r\times\nabla\cdot\overleftrightarrow{\mathcal T}
$$

---
## Part.4　Propagation of Electromagnetic Waves

One more week to prepare for the exam. Last week's general relativity exam went terribly, and I feel like the whole finals period is doomed...

anyway, on to the electrodynamics notes～

**For vacuum**: $\mu=\mu_0$, $\varepsilon=\varepsilon_0$,

$$
\Big(\nabla^2-\frac1{c^2}\frac{\partial^2}{\partial t^2}\Big)\vec E=0,\qquad \Big(\nabla^2-\frac1{c^2}\frac{\partial^2}{\partial t^2}\Big)\vec B=0
$$

**Quantum viewpoint**:

![Figure 188](/posts/electrodynamics-note/fig_188.png)

Rewrite the vacuum electromagnetic wave equation:

$$
(-\vec p\cdot\vec p+E^2/c^2)\vec B=0,\qquad (-\vec p\cdot\vec p+E^2/c^2)\vec E=0
$$

Relativity: $E^2/c^2-\vec p\cdot\vec p=m^2c^2\ \Rightarrow\ m_{\text{photon}}=0$.

**Uniform medium**: let us show that solutions of this form satisfy

$$
\left\{\begin{aligned}\vec E(\vec r,t)&=\vec E\Big(t-\frac{\hat n\cdot\vec r}{v}\Big)\\ \vec B(\vec r,t)&=\vec B\Big(t-\frac{\hat n\cdot\vec r}{v}\Big)\end{aligned}\right.\qquad |\hat n|=1
$$

so this is an electromagnetic wave solution propagating along $\hat n$.

![Figure 189](/posts/electrodynamics-note/fig_189.png)

**Discussion**

① At a given time, the surface of constant value is a plane perpendicular to $\hat n$: $\vec r_\perp\cdot\hat n=0$, $\hat n\cdot\vec r=\hat n\cdot(\vec r+\vec r_\perp)$. This surface moves with speed $v$ along $\hat n$.

② At two times $t_1< t_2$, the surface moves from $\vec r_1$ to $\vec r_2$:

$$
t_1-\frac{\hat n\cdot\vec r_1}{v}=t_2-\frac{\hat n\cdot\vec r_2}{v}\ \to\ v=\hat n\cdot\Big(\frac{\vec r_2-\vec r_1}{t_2-t_1}\Big)
$$

For the solution above:

$$
\nabla\times\vec E=\nabla\Big(t-\frac{\vec r\cdot\hat n}{v}\Big)\times\frac{\partial\vec E}{\partial t}=-\frac{\hat n}{v}\times\frac{\partial\vec E}{\partial t}=-\frac{\partial\vec B}{\partial t}
$$

### Stationary Wave Equation & Plane-Wave Solutions

(Uniform) **conductor**: $\vec j=\gamma\vec E$; $\gamma=0$: ideal insulating medium.

$$
\frac{\partial\rho}{\partial t}=-\nabla\cdot\vec j=-\nabla\cdot(\gamma\vec E)=-\frac\gamma\varepsilon\nabla\cdot\vec D=-\frac\gamma\varepsilon\rho,\qquad \text{then}\ \rho(t)=\rho(0)\,e^{-\frac\gamma\varepsilon t}
$$

In a conductor the charge density decays very fast $\to$ so charge is distributed only on the surface. Two cases:

$$
\left\{\begin{aligned}{}&\gamma\sim0\ (\text{insulator}):\ \rho(0)=0,\ \text{no charge placed}\\ {}&\gamma\gg\varepsilon\omega:\ \text{fast decay}\end{aligned}\right.
$$

**Stationary electromagnetic waves** $\to$ the response depends on frequency:

![Figure 17](/posts/electrodynamics-note/fig_17.png)

*Labels: 要求 = require, 定态解 = stationary solution, 振幅 = amplitude, 代入物质 = substitute into the medium, 电磁方程 = electromagnetic equations.*

![Figure 190](/posts/electrodynamics-note/fig_190.png)

*Labels: 无自由电荷 = no free charge.*

![Figure 191](/posts/electrodynamics-note/fig_191.png)

Let $k^2\equiv\omega^2\mu\varepsilon+i\omega\mu\gamma$, then we have

> **【Helmholtz Equation】**
> 
> $$\left\{\begin{aligned}{}&(\nabla^2+k^2)\vec E=0\\ {}&\nabla\cdot\vec E=0\\ {}&\vec B=-\frac i\omega\nabla\times\vec E\end{aligned}\right. \qquad\qquad \left\{\begin{aligned}{}&(\nabla^2+k^2)\vec B=0\\ {}&\nabla\cdot\vec B=0\\ {}&\vec E=\frac{1}{\mu(\gamma-i\omega\varepsilon)}\nabla\times\vec B\end{aligned}\right.$$
>

The roles of $\vec E$ and $\vec B$ can also be exchanged; the two are not independent. The conductivity $\gamma$ can be absorbed into the imaginary part of $\varepsilon$: $\varepsilon\to\varepsilon+i\dfrac\gamma\omega$.

**Guess a solution**:

![Figure 192](/posts/electrodynamics-note/fig_192.png)

*Labels: 振幅 = amplitude, 平面波解 = plane-wave solution.*

$$
\vec k\cdot\vec k\equiv k^2=\omega^2\mu\varepsilon+i\omega\mu\gamma
$$

$\vec k=\vec k_R+i\vec k_I$: $\vec k$ can now be complex, and the amplitude can be complex as well.

$$
t-\frac{\vec k}{\omega}\cdot\vec r=t-\frac{\hat n\cdot\vec r}{v},\qquad \text{let }\hat n=\frac{\vec k}{k},\ v=\omega/k\ \text{suffices}
$$

$\vec E_0$, $\vec B_0$: complex amplitudes, $E_{0n}=\|E_{0n}\|e^{i\delta_{En}}$, $B_{0n}=\|B_{0n}\|e^{i\delta_{Bn}}$ ($n=1,2,3$ the three components). Hence

![Figure 193](/posts/electrodynamics-note/fig_193.png)

*Labels: 振幅 = amplitude, 相位因子 = phase factor.*

**Note**:

- At a given time $t$, the surface of constant phase is perpendicular to $\vec k_R$: $\vec k_R\cdot\vec r=\vec k_R\cdot(\vec r+\vec r_\perp)\ \to\ \vec r_\perp\cdot\vec k_R=0$.

- The surface of constant phase moves with speed $v_\varphi=\omega/k_R$ along the direction of $\vec k_R$: $v_\varphi=\dfrac{\vec r_2-\vec r_1}{t_2-t_1}\cdot\dfrac{\vec k_R}{k_R}$.

Same phase $\to$ $-\omega t_1+\vec k_R\cdot\vec r_1=-\omega t_2+\vec k_R\cdot\vec r_2$, so

$$
1=\frac{\vec k_R}{\omega}\cdot\frac{\vec r_2-\vec r_1}{t_2-t_1}=\frac{k_R}{\omega}\frac{\vec k_R}{k_R}\cdot\frac{\vec r_2-\vec r_1}{t_2-t_1}=\frac{k_R}{\omega}v_\varphi .
$$

$\vec k_I=0$: the surface of constant phase is the **surface of constant value**; the component amplitude is $\|E_{0n}\|e^{-\vec k_I\cdot\vec r}$, and the phase factor is $e^{i(\vec k_R\cdot\vec r-\omega t+\delta_{En})}$. $\vec E$ is exactly the same.

$\vec k_I\neq0$: **region of constant value**

$$
\left\{\begin{aligned}\vec k_R\cdot\vec r&=\text{Const}\\ \vec k_I\cdot\vec r&=\text{Const}\end{aligned}\right.\ \to\ \text{generally a line}
$$

Along the $\vec k_I$ direction $\|E_{0n}\|e^{-\vec k_I\cdot\vec r}$, the amplitude decays fastest.

**Wave vector**: $\vec k_R$ is the direction of phase propagation; $\vec k_I$ is the direction of maximal decay.

Since

$$
k^2=\omega^2\mu\varepsilon+i\omega\mu\gamma=\vec k\cdot\vec k=\underbrace{(k_R^2-k_I^2)}_{=\ \omega^2\mu\varepsilon}+\underbrace{2i\vec k_R\cdot\vec k_I}_{=\ i\omega\mu\gamma} ,
$$

we always have $\vec k_R\cdot\vec k_I>0$: the amplitude must decay along the direction of phase propagation.

For an insulating medium $\gamma=0$, $k_I=0$: no absorption, no energy loss.

**Penetration depth** $\delta$:

$$
\delta=\frac{k_R}{\vec k_I\cdot\vec k_R}=\frac{2k_R}{\omega\mu\gamma}
$$

$k_I$ depends on $\omega$ $\to$ which reflects the absorption of electromagnetic waves of a given frequency by matter.

**Amplitude**: the complex amplitudes $\vec E_0$, $\vec B_0$ satisfy

$$
\vec k\cdot\vec E_0=0,\qquad \vec B_0=\frac{\vec k}{\omega}\times\vec E_0
$$

$k_I=0$: $\vec k$, $\vec E_0$, $\vec B_0$ form a right-handed set, $B_0=\dfrac k\omega E_0$, **$\vec B$ and $\vec E$ are in phase**.

$k_I\neq0$: the right-handed relation fails, and $\vec B$ and $\vec E$ are out of phase.

$$
\vec k=\vec k_R+i\vec k_I,\qquad \vec E_0=\vec E_{0R}+i\vec E_{0I},\qquad \vec B_0=\vec B_{0R}+i\vec B_{0I}
$$

Writing out $\vec k\cdot\vec E_0=0$ and $\vec B_0=\dfrac{\vec k}{\omega}\times\vec E_0$ in this way, the relations become complicated.

### Polarization

For now consider only the case where the wave vector $\vec k$ is real. With $\vec k$ real, let $\vec k=k\vec e_z$. Since $\vec B_0=\frac1\omega\vec k\times\vec E_0$, it suffices to analyze $\vec E_0$. Then $\vec E_0$ lies in the $x$-$y$ plane:

$$
\vec E_0=\|E_{0x}\|e^{i(kz-\omega t+\delta_{Ex})}\vec e_x+\|E_{0y}\|e^{i(kz-\omega t+\delta_{Ey})}\vec e_y
$$

Analyze the real part:

$$
\left\{\begin{aligned}\mathrm{Re}(E_{0x})&=\|E_{0x}\|\cos(kz-\omega t+\delta_{Ex})\\ \mathrm{Re}(E_{0y})&=\|E_{0y}\|\cos(kz-\omega t+\delta_{Ey})\end{aligned}\right.
$$

![Figure 18](/posts/electrodynamics-note/fig_18.png)

> **【Polarization】**
> 
> $$\left\{\begin{aligned} &\delta_{Ex}-\delta_{Ey}=0\ \text{or}\ \pi && \text{linear polarization}\\ {}&\|E_{0x}\|=\|E_{0y}\|,\quad \delta_{Ex}-\delta_{Ey}=\begin{cases}\pi/2&\text{left-handed}\\ 3\pi/2&\text{right-handed}\\ \text{not fixed}&\text{natural light}\end{cases}\\ {}&\text{otherwise} && \text{elliptical} \end{aligned}\right.$$
>

### Energy Density and Energy Flux Density

$$
w_e=\frac12\varepsilon\vec E_R\cdot\vec E_R,\qquad w_m=\frac1{2\mu}\vec B_R\cdot\vec B_R,\qquad \vec S=\frac1\mu\vec E_R\times\vec B_R
$$

The actual electromagnetic field is taken to be the real part by default.

**Explicit calculation**:

![Figure 194](/posts/electrodynamics-note/fig_194.png)

![Figure 195](/posts/electrodynamics-note/fig_195.png)

We care more about the **time-averaged effect**:

$$
\overline{\cos^2(\vec k_R\cdot\vec r-\omega t+\delta_{Ei})}=\overline{\cos^2(\vec k_R\cdot\vec r-\omega t+\delta_{Bi})}=\frac12
$$

$$
\overline{\cos(\vec k_R\cdot\vec r-\omega t+\delta_{En})\cos(\vec k_R\cdot\vec r-\omega t+\delta_{Bm})}=\frac12\cos(\delta_{En}-\delta_{Bm})
$$

Hence

$$
\overline{\vec E_R\cdot\vec E_R}=\frac12\sum_{n=1}^3\|E_{0n}\|^2e^{-2\vec k_I\cdot\vec r}=\frac12\mathrm{Re}(\vec E\cdot\vec E^*),
$$

$$
\overline{\vec B_R\cdot\vec B_R}=\frac12\mathrm{Re}(\vec B\cdot\vec B^*),\qquad \overline{\vec E_R\times\vec B_R}=\frac12\mathrm{Re}(\vec E\times\vec B^*)
$$

![Figure 196](/posts/electrodynamics-note/fig_196.png)

For an insulator $\vec k=\vec k^*$, $\vec k\cdot\vec E=0$, so $\overline{w_e}=\overline{w_m}$; for a conductor $\overline{w_e}\neq\overline{w_m}$.

![Figure 197](/posts/electrodynamics-note/fig_197.png)

## 3.3　Reflection & Refraction of Electromagnetic Waves at an Interface

**Boundary conditions**

Incident wave: $\vec A_1=\vec A_{10}e^{i(\vec k_1\cdot\vec r-\omega t)}$; refracted wave: 2, $\omega_2$; reflected wave: 3, $\omega_3$. $\vec A\subset(\vec E,\vec H)$.

$$
k_{2R}^2-k_{2I}^2=\mu_2\varepsilon_2\omega_2^2,\qquad \vec k_{2R}\cdot\vec k_{2I}=\frac12\omega_2\mu_2\gamma_2
$$

![Figure 19](/posts/electrodynamics-note/fig_19.png)

*Labels: 令 = let, 方向为 = direction is, 界面 = interface, 入射 = incident, 反射 = reflected, 透射 = transmitted, 假设入射介质 = assume the incident medium, 为绝缘介质 = is an insulating medium.*

Known: $\underbrace{\vec k_1,\omega,\vec A_{10}}_{\text{incident wave}}$, $\underbrace{\mu_1,\varepsilon_1,\gamma_1,\mu_2,\varepsilon_2,\gamma_2}_{\text{2 media}}$; to find: $\underbrace{\vec k_2,\vec k_3,\omega_2,\omega_3,\vec A_{20},\vec A_{30}}_{\text{reflected and refracted waves}}$.

Boundary conditions:

$$
\hat n\times(\vec E_2-\vec E_1)=0,\qquad \hat n\times(\vec H_2-\vec H_1)=\vec i_c,\qquad \hat n\cdot(\vec D_2-\vec D_1)=\sigma_f,\qquad \hat n\cdot(\vec B_2-\vec B_1)=0
$$

Let $\vec i_c=0$, $\sigma_f=0$, then $\hat n\times(\vec A_1+\vec A_3)=\hat n\times\vec A_2$:

$$
\hat n\times\big[\vec A_{10}e^{i(k_{1x}x+k_{1y}y-\omega t)}+\vec A_{30}e^{i(k_{3x}x+k_{3y}y-\omega_3t)}\big]=\hat n\times\vec A_{20}e^{i(k_{2x}x+k_{2y}y-\omega_2t)}\qquad\forall(x,y,t)
$$

![Figure 198](/posts/electrodynamics-note/fig_198.png)

*Labels: 振幅 = amplitude.*

From the first three: the phases; $k_{2x}$, $k_{2y}$: no decay along the $x$-$y$ plane either, and no $z$ direction.

**Reflected wave**: $\omega_3=\omega$, $k_3=k_1$ (no imaginary part), $k_{3x}=k_{1x}$, $\theta_1=\theta_3$.

![Figure 20](/posts/electrodynamics-note/fig_20.png)

**Transmitted wave**: $\omega_2=\omega$,

$$
\left\{\begin{aligned}k_{2Rx}&=\sqrt{\mu_1\varepsilon_1}\,\omega\sin\theta,\quad k_{2Ix}=0\\ k_{2Ry}&=k_{2Iy}=0\end{aligned}\right.\qquad\text{missing the }z\text{ direction information.}
$$

(Similar to $k_3=k_1$) we have

$$
\left\{\begin{aligned}{}&k_{2R}^2-k_{2I}^2=\mu_2\varepsilon_2\omega_2^2\\ {}&\vec k_{2R}\cdot\vec k_{2I}=\frac12\omega_2\mu_2\gamma_2\end{aligned}\right.\qquad\text{used to help determine the $z$ component of $\vec k$}
$$

![Figure 199](/posts/electrodynamics-note/fig_199.png)

$\to$ From this we can solve for $k_{2Rz},k_{2Iz}\in\mathbb R$:

![Figure 200](/posts/electrodynamics-note/fig_200.png)

### Transmitted Wave in an Insulating Medium

If medium 2 is non-conducting, $\gamma_2=0$, then $n\equiv\sqrt{\mu_r\varepsilon_r}=c\sqrt{\mu\varepsilon}$ (the refractive index),

$$
k_2=\sqrt{\mu_2\varepsilon_2}\,\omega=\frac{n_2}{c}\omega,\qquad \frac{k_2}{k_1}=\frac{n_2}{n_1}
$$

![Figure 201](/posts/electrodynamics-note/fig_201.png)

*Labels: 暂时保留 = keep for now.*

① $\mu_2\varepsilon_2\geq\mu_1\varepsilon_1\Rightarrow n_2\geq n_1$, optically thinner $\to$ optically denser:

$$
k_{2Rz}=\omega\sqrt{\mu_2\varepsilon_2-\mu_1\varepsilon_1\sin^2\theta_1},\qquad k_{2Iz}=0\qquad\text{no decay}
$$

We get the **law of refraction** $n_2\sin\theta_2=n_1\sin\theta_1$.

② $\mu_2\varepsilon_2<\mu_1\varepsilon_1\Rightarrow n_2< n_1$, optically denser $\to$ optically thinner:

$$
k_{2Rz}=\omega\sqrt{\mu_2\varepsilon_2-\mu_1\varepsilon_1\sin^2\theta_1},\qquad k_{2Iz}=0\qquad\text{no decay}
$$

And when $\sin\theta_1>\sqrt{\dfrac{\mu_2\varepsilon_2}{\mu_1\varepsilon_1}}=\dfrac{n_2}{n_1}$,

![Figure 202](/posts/electrodynamics-note/fig_202.png)

so the transmitted wave is

![Figure 203](/posts/electrodynamics-note/fig_203.png)

*Labels: 方向衰减 = decay along the ... direction, 方向传播 = propagate along the ... direction.*

> **【Transmitted wave under total reflection】**
> 
> $$\vec A_2=\vec A_{20}\,e^{-\omega\sqrt{\mu_1\varepsilon_1\sin^2\theta_1-\mu_2\varepsilon_2}\,z}\,e^{i(\sqrt{\mu_1\varepsilon_1}\,\omega\sin\theta_1x-\omega t)}$$
>

### Transmitted Wave in a Conducting Medium

$\gamma\neq0$, the transmitted wave is $\vec A_2=\vec A_{20}e^{-k_{2Iz}z}e^{i(k_{2Rx}x+k_{2Rz}z-\omega t)}$.

$$
k_{2Rx}=\sqrt{\mu_1\varepsilon_1}\,\omega\sin\theta_1,\qquad k_{2Ix}=0,\qquad k_{2Ry}=k_{2Iy}=0
$$

This is the conclusion of the earlier general discussion:

>
> $$\begin{aligned} k_{2Rz}&=\frac1{\sqrt2}\sqrt{(\mu_2\varepsilon_2-\mu_1\varepsilon_1\sin^2\theta_1)\omega^2+\sqrt{(\mu_2\varepsilon_2-\mu_1\varepsilon_1\sin^2\theta_1)^2\omega^4+\mu_2^2\gamma_2^2\omega^2}}\\ k_{2Iz}&=\frac{\omega\mu_2\gamma_2}{\sqrt2\sqrt{(\mu_2\varepsilon_2-\mu_1\varepsilon_1\sin^2\theta_1)\omega^2+\sqrt{(\mu_2\varepsilon_2-\mu_1\varepsilon_1\sin^2\theta_1)^2\omega^4+\mu_2^2\gamma_2^2\omega^2}}} \end{aligned}$$
>

The surfaces of constant phase propagate along the direction of $\vec k_{2R}=k_{2Rx}\vec e_x+k_{2Rz}\vec e_z$ found above; the frequency is $\omega$, and the speed is

$$
v=\frac{\omega}{k_{2R}}=\frac{\omega}{\sqrt{k_{2Rx}^2+k_{2Rz}^2}} .
$$

Since $\vec k_{2I}=k_{2Iz}\vec e_z$, the amplitude decays only along the $z$ direction.

### Amplitudes of the Reflected and Transmitted Waves

Two cases:

![Figure 21](/posts/electrodynamics-note/fig_21.png)

*Labels: 垂直平面方向 = perpendicular to the plane, 平面内 = in the plane.*

![Figure 204](/posts/electrodynamics-note/fig_204.png)

*Labels: 给出振幅限制 = gives a constraint on the amplitudes.*

$\vec B$ is not independent of $\vec E$:

$$
\vec B_{30}=\frac{\vec k_3}{\omega}\times\vec E_{30},\qquad \vec B_{20}=\frac{\vec k_2}{\omega}\times\vec E_{20}
$$

**Electric field in the plane**

$$
\vec E_{10}=E_{10}(\vec e_x\cos\theta_1-\vec e_z\sin\theta_1),\qquad \vec B_{10}=\frac{\vec k_1}{\omega}\times\vec E_{10}=\frac{k_1}{\omega}E_{10}\vec e_y
$$

From the boundary conditions $\vec E_{10t}+\vec E_{30t}=\vec E_{20t}$, $\vec H_{10t}+\vec H_{30t}=\vec H_{20t}$, we get

![Figure 205](/posts/electrodynamics-note/fig_205.png)

First row: the $x$-$y$ plane $\vec E$; second row: the $x$-$y$ plane $\vec H$.

①:

![Figure 206](/posts/electrodynamics-note/fig_206.png)

And $E_{30y}=E_{20y}$ $\to$ $E_{30y}=E_{20y}=0$ $\to$ $B_{30x}=B_{20x}=0$.

Let:

![Figure 207](/posts/electrodynamics-note/fig_207.png)

The refracted wave $\vec e_{2\parallel}$ may also be complex. Regard it as the unit vector in the plane of incidence perpendicular to the ray direction. "$\parallel$" means in the plane of incidence.

![Figure 22](/posts/electrodynamics-note/fig_22.png)

Then ($E_{20y}=0$)

![Figure 208](/posts/electrodynamics-note/fig_208.png)

②:

$$
\to\ \frac{\mu_1}{\mu_2}\frac{k_2^2}{k_1k_{2z}}E_{20x}+\frac1{\cos\theta_1}E_{30x}=E_{10},\qquad E_{20x}-E_{30x}=E_{10}\cos\theta_1
$$

![Figure 209](/posts/electrodynamics-note/fig_209.png)

Hence

>
> $$\vec E_{20\parallel}=\frac{2\cos\theta_1}{\frac{k_{2z}}{k_2}+\frac{k_2\mu_1}{k_1\mu_2}\cos\theta_1}E_{10\parallel}\vec e_{2\parallel},\qquad \vec E_{30\parallel}=\frac{-\frac{k_{2z}}{k_2}+\frac{k_2\mu_1}{k_1\mu_2}\cos\theta_1}{\frac{k_{2z}}{k_2}+\frac{k_2\mu_1}{k_1\mu_2}\cos\theta_1}E_{10}\vec e_{3\parallel}$$
>

When $\gamma_2=0$, $\mu_1=\mu_2$:

$$
E_{20\parallel}=\frac{2\sin\theta_2\cos\theta_1}{\sin\theta_2\cos\theta_2+\sin\theta_1\cos\theta_1}E_{10\parallel},
$$

$$
E_{30\parallel}=\frac{\tan(\theta_1-\theta_2)}{\tan(\theta_1+\theta_2)}E_{10\parallel}=\frac{-\sin\theta_2\cos\theta_2+\sin\theta_1\cos\theta_1}{\sin\theta_2\cos\theta_2+\sin\theta_1\cos\theta_1}E_{10\parallel}
$$

For $E_{30\parallel}=\dfrac{\tan(\theta_1-\theta_2)}{\tan(\theta_1+\theta_2)}E_{10\parallel}$:

![Figure 210](/posts/electrodynamics-note/fig_210.png)

*Labels: 时 = when, 与 = and, 同号，无半波损失 = same sign, no half-wave loss, 反号 = opposite sign.*

In the last two cases, where the sign flips: half-wave loss.

For

$$
E_{20\parallel}=\frac{2\cos\theta_1\sin\theta_2}{\sin(\theta_1+\theta_2)\cos(\theta_1-\theta_2)}E_{10\parallel}=\begin{cases}\dfrac{2n_1}{n_1+n_2}&\theta_1\to0\\ 0&\theta_1\to\dfrac\pi2\end{cases}\qquad\text{no half-wave loss}
$$

For $\vec E_{10}=E_{10}\vec e_2$, $\vec B_{10}=\dfrac{\vec k_1}{\omega}\times\vec E_{10}=-\dfrac{k_1}{\omega}E_{10}\vec e_{1\parallel}$, we have

>
> $$E_{20\perp}=\frac{2}{1+\frac{\mu_1k_{2z}}{\mu_2k_1\cos\theta_1}}E_{10\perp},\qquad E_{30\perp}=\frac{1-\frac{\mu_1k_{2z}}{\mu_2k_1\cos\theta_1}}{1+\frac{\mu_1k_{2z}}{\mu_2k_1\cos\theta_1}}E_{10\perp}$$
>

$\gamma_2=0$, $\mu_1=\mu_2$. The reflected wave:

![Figure 211](/posts/electrodynamics-note/fig_211.png)

*Labels: 可能半波损失 = possible half-wave loss, 半波损失 = half-wave loss.*

The transmitted wave:

![Figure 212](/posts/electrodynamics-note/fig_212.png)

*Labels: 无半波损失 = no half-wave loss.*

$\vec E_{30}$ reflected wave, $\theta_1=0$: right-handed $\Leftrightarrow$ left-handed. $\vec E_{20}$ transmitted wave, $\theta_1=0$: the optical activity (handedness) is unchanged.

### Energy Flux of the Reflected and Transmitted Waves

$$
\overline{\vec S}=\frac1{2\mu\omega}\mathrm{Re}\big[\vec k(\vec E\cdot\vec E^*)-\vec E(\vec k\cdot\vec E^*)\big]
$$

$\hookrightarrow$ For the incident wave ($\vec k_1=\vec k_1^*$, $\vec k_1\cdot\vec E_{10}=0$):

![Figure 213](/posts/electrodynamics-note/fig_213.png)

$$
\overline{\vec S_{1\parallel}}=\frac{\vec k_1}{2\mu\omega}E_{10\parallel}E_{10\parallel}^*,\qquad \overline{\vec S_{1\perp}}=\frac{\vec k_1}{2\mu\omega}E_{10\perp}E_{10\perp}^*
$$

Reflected wave: $\overline{\vec S_3}=\overline{\vec S_{3\parallel}}+\overline{\vec S_{3\perp}}=\dfrac{\vec k_3}{2\mu_1\omega}(\cdots)$

Transmitted wave:

![Figure 214](/posts/electrodynamics-note/fig_214.png)

*Labels: 有点留在 = some left at, 处 = (at the point).*

$\vec E_{2\parallel}$, $\vec E_{2\perp}$ carry no subscript 0, because the amplitude may decay.

On $z=0$, take a small surface element $\Delta\vec S=\Delta S\vec e_3$ (considering only the interface):

![Figure 215](/posts/electrodynamics-note/fig_215.png)

*Labels: 方向透射率 = transmittance along the ... direction, 单位面积能量 = energy per unit area, 方向反射率 = reflectance along the ... direction.*

>
> $$R_\perp+D_\perp=1\qquad\text{energy conservation}$$
>

This is arranged to obtain energy conservation (the arrow points to the term "some left at $\parallel$" above). Similarly,

![Figure 216](/posts/electrodynamics-note/fig_216.png)

## 3.4　Resonant Cavities

A good conductor forms a boundary $\to$ within which electromagnetic waves live.

$$
(\nabla^2+k^2)\vec E=0,\qquad \nabla\cdot\vec E=0,\qquad \vec B=-\frac i\omega\nabla\times\vec E,\qquad k^2=\omega^2\mu\varepsilon
$$

At the boundary $\gamma\gg1$, the electromagnetic wave can only penetrate a very shallow depth into the conductor, so

$$
\left\{\begin{aligned}\hat n\times\vec E&=0\\ \hat n\times\vec H&=\vec i_c\\ \hat n\cdot\vec D&=\sigma_f\\ \hat n\cdot\vec B&=0\end{aligned}\right.
$$

**Conductor surface**: $\vec E$ is perpendicular to the surface, and $\vec B$ is tangent to the surface.

**Rectangular cavity**: $u\in\{E_x,E_y,E_z\}$ stands for any component.

$$
\nabla^2u+k^2u=0,\qquad \text{separation of variables}\ u=XYZ
$$

$$
X''+k_x^2X=0,\quad Y''+k_y^2Y=0,\quad Z''+k_z^2Z=0,\qquad k^2=k_x^2+k_y^2+k_z^2,
$$

$$
\text{eigensolution}\ u=\prod_{i=1}^3(C_i\cos k_ix_i+D_i\sin k_ix_i)
$$

Boundary conditions

$$
\left\{\begin{aligned}E_x\big|_{y=0}&=0\\ E_x\big|_{z=0}&=0\end{aligned}\right.\ \to\ E_x=(A_1\cos k_xx+A_1'\sin k_xx)\sin k_yy\sin k_zz
$$

Similarly $\to$

$$
E_y=\sin k_xx\,(A_2\cos k_yy+A_2'\sin k_yy)\sin k_zz,\qquad E_z=\sin k_xx\sin k_yy\,(A_3\cos k_zz+A_3'\sin k_zz)
$$

From $\nabla\cdot\vec E=0$ we get $A_1'=A_2'=A_3'=0$, $k_xA_1+k_yA_2+k_zA_3=0$. $\to$ Then from the boundary conditions of $x=L_1$, $y=L_2$, $z=L_3$ we get

![Figure 217](/posts/electrodynamics-note/fig_217.png)

$(m,n,p)$ gives one kind of eigenoscillation inside the cavity. The corresponding frequency:

> **【Eigenfrequencies of the resonant cavity】**
> 
> $$\omega_{mnp}=\frac{\pi}{\sqrt{\mu\varepsilon}}\sqrt{\Big(\frac m{L_1}\Big)^2+\Big(\frac n{L_2}\Big)^2+\Big(\frac p{L_3}\Big)^2},$$
> 
> $$\lambda_{mnp}=\frac{2\pi}{\omega_{mnp}\sqrt{\mu\varepsilon}}=\frac{2}{\sqrt{\Big(\frac m{L_1}\Big)^2+\Big(\frac n{L_2}\Big)^2+\Big(\frac p{L_3}\Big)^2}}$$
>

The lowest nonzero frequency of an electromagnetic wave in the cavity: $(110)$, $(101)$, $(011)$. The wavelength is of the same order as the cavity length. \[If there are two zeros, then $E_x,E_y,E_z$ are all zero\]

## 3.5　Directional Propagation of Electromagnetic Waves

(Infinitely long along the $z$ direction; we may take the $z$ direction to be harmonic)

Plane wave:

![Figure 218](/posts/electrodynamics-note/fig_218.png)

*Labels: 边界 = boundary.*

$$
\nabla=\nabla_{xy}+\frac{\partial}{\partial z}\vec e_z,
$$

$$
\vec E=[\vec E_z(x,y)+\vec E_t(x,y)]e^{ik_zz},\quad \vec B=[\vec B_z(x,y)+\vec B_t(x,y)]e^{ik_zz}\quad(\text{split into $z$ and $x$-$y$ directions})
$$

![Figure 219](/posts/electrodynamics-note/fig_219.png)

$$
\text{wall current}\quad \vec i_c=\hat n\times\vec H=\frac1\mu\hat n\times\vec B=\frac1\mu\hat n\times(\vec B_t+\vec B_z)e^{i(k_zz-\omega t)},
$$

$$
\text{wall charge}\quad \sigma_f=\hat n\cdot\vec D=\varepsilon\hat n\cdot\vec E=\varepsilon\hat n\cdot\vec E_te^{i(k_zz-\omega t)}
$$

Separate out the $z$ component and discuss

$$
\left\{\begin{aligned}&E_z=B_z=0&&\text{TEM wave}\\ &E_z=0,\ B_z\neq0&&\text{TE wave}\\ &B_z=0,\ E_z\neq0&&\text{TM wave}\end{aligned}\right.\qquad\text{(just superpose the 3 types)}
$$

**TEM wave**: let $B_z=E_z=0$, then the equations become

![Figure 220](/posts/electrodynamics-note/fig_220.png)

*Labels: 静电问题 = electrostatic problem, 边界 = boundary.*

$$
\vec E_t=-\nabla_{xy}\phi_t,\qquad \nabla_{xy}^2\phi_t=0,\qquad \phi_t\big|_{\text{boundary}}=\text{Const}
$$

- If hollow: $\phi_t=\text{Const}$ is always a solution $\to$ $\vec E_t=\vec B_t=0$.

- If not hollow: if the potentials inside and outside are equal, $\phi_t=\text{Const}$ is always a solution; if the potentials differ $\to$ a 2D electrostatic problem.

$z$ fixed, $\vec E$: a 2-dimensional potential field, $\phi_t$ is equipotential on the boundary.

![Figure 221](/posts/electrodynamics-note/fig_221.png)

Hence we have $\vec i_c=\dfrac{k_z}{\mu\varepsilon\omega}\sigma_f\vec e_z$.

### TE Waves

$E_z=0$. The equations are

![Figure 222](/posts/electrodynamics-note/fig_222.png)

$$
\left\{\begin{aligned}\nabla_{xy}\cdot\vec E_t+ik_zE_z&=0\\ \nabla_{xy}\cdot\vec B_t+ik_zB_z&=0\end{aligned}\right.
$$

which gives

![Figure 223](/posts/electrodynamics-note/fig_223.png)

![Figure 224](/posts/electrodynamics-note/fig_224.png)

*Labels: 边界 = boundary.*

Then

![Figure 225](/posts/electrodynamics-note/fig_225.png)

Hence

$$
\vec B_t=\frac{i}{\mu\varepsilon\omega}\frac{1}{\frac{\omega}{k_z}-\frac{k_z}{\mu\varepsilon\omega}}\nabla_{xy}B_z=\frac{ik_z}{\mu\varepsilon\omega^2-k_z^2}\nabla_{xy}B_z
$$

![Figure 226](/posts/electrodynamics-note/fig_226.png)

$$
\nabla_{xy}\cdot\vec B_t=-ik_zB_z\ \to\ \frac{ik_z}{\mu\varepsilon\omega^2-k_z^2}\nabla_{xy}^2B_z=-ik_zB_z\ \to\ \underbrace{(\nabla_{xy}^2+\mu\varepsilon\omega^2-k_z^2)B_z=0}_{B_z\text{ equation}}
$$

Change to the boundary condition $B_z$:

$$
\hat n\times\vec E_t\big|_{\text{boundary}}=\frac{-i\omega}{\mu\varepsilon\omega^2-k_z^2}\hat n\cdot\nabla_{xy}B_z\big|_{\text{boundary}}=0\ \to\ \boxed{\frac{\partial B_z}{\partial n}\Big|_{\text{boundary}}=0}
$$

$$
k_z=\sqrt{\mu\varepsilon\omega^2-k_x^2-k_y^2}\geq0\ \Rightarrow\ \text{cutoff frequency}\ \omega_c=\sqrt{\frac{k_x^2+k_y^2}{\mu\varepsilon}}
$$

![Figure 227](/posts/electrodynamics-note/fig_227.png)

**e.g. Rectangular waveguide**

Because it is **hollow**, there is no TEM wave.

TE wave: $(\nabla_{xy}^2+\mu\varepsilon\omega^2-k_z^2)B_z=0$, boundary condition $\dfrac{\partial B_z}{\partial n}\Big|_{\text{boundary}}=0$ $\to$

$$
\frac{\partial B_z}{\partial x}\Big|_{x=0}=\frac{\partial B_z}{\partial x}\Big|_{x=a}=0,\qquad \frac{\partial B_z}{\partial y}\Big|_{y=0}=\frac{\partial B_z}{\partial y}\Big|_{y=b}=0
$$

$$
B_z=A\cos k_xx\cos k_yy,\qquad k_xa=m\pi,\quad k_yb=n\pi,\qquad m,n=0,1,2,\cdots
$$

$$
\Big(\frac{m\pi}{a}\Big)^2+\Big(\frac{n\pi}{b}\Big)^2=\omega^2\mu\varepsilon-k_z^2
$$

> **【Cutoff frequency】**
> 
> $$\omega_c=\frac{1}{\sqrt{\mu\varepsilon}}\sqrt{\Big(\frac{m\pi}{a}\Big)^2+\Big(\frac{n\pi}{b}\Big)^2},\qquad \omega\geq\omega_c,\qquad \lambda\leq\lambda_c=\frac{2\pi}{\sqrt{\mu\varepsilon}\,\omega_c}$$
>

For the TM wave of the $(m,n)$ mode.

A **static field** appears in a coaxial cable: TEM; **standing-wave fields** appear in a waveguide: TE, TM.

### The Geometrical-Optics Limit of Electromagnetic Waves

The geometrical-optics approximation of wave optics:

![Figure 228](/posts/electrodynamics-note/fig_228.png)

*Labels: 的波动方程（假设 = wave equation of ... (assuming, 为常数） = ... is constant).*

Suppose there is a solution of the form

$$
\vec E(\vec r,t)=\vec C(\vec r)e^{i\Phi(\vec r)-i\omega t},\qquad \vec B(\vec r,t)=\vec C'(\vec r)e^{i\Phi(\vec r)-i\omega t}
$$

(a stationary electromagnetic wave solution, with the dependence on $t$ expressed as $e^{-i\omega t}$). Since $\nabla\times\vec E=-\dfrac{\partial\vec B}{\partial t}$,

$$
\vec B(\vec r,t)=\frac1\omega\big[-i\nabla\times\vec C+(\nabla\Phi)\times\vec C\big]e^{i\Phi(\vec r)-i\omega t},\qquad \nabla\cdot\vec C=-(\nabla\ln\varepsilon)\cdot\vec C,\quad (\nabla\Phi)\cdot\vec C=0
$$

**Geometrical-optics approximation of the wave equation**

In an inhomogeneous medium, can an electromagnetic wave have a trajectory? Discuss the case where $\varepsilon=\varepsilon(\vec r)$, $\mu$ are constants:

![Figure 229](/posts/electrodynamics-note/fig_229.png)

*Labels: 无贡献 = no contribution, 有贡献 = contributes.*

$$
\nabla\times\vec E=-\frac{\partial\vec B}{\partial t},\qquad \nabla\cdot\vec E=-(\nabla\ln\varepsilon)\cdot\vec E,\qquad v^2=\frac1{\mu\varepsilon}=\frac{c^2}{n^2(\vec r)}
$$

A general stationary wave

$$
\vec E(\vec r,t)=\vec C(\vec r)e^{i\Phi(\vec r)-i\omega t},\qquad \vec B(\vec r,t)=\vec C'(\vec r)e^{i\Phi(\vec r)-i\omega t}\qquad(\text{why take the same phase})
$$

$\vec C$, $\vec C'$, $\Phi$ are all real functions, $\omega\vec C'=(\nabla\Phi)\times\vec C$ (?).

![Figure 230](/posts/electrodynamics-note/fig_230.png)

$$
\Downarrow\qquad \text{Re}:\ \nabla\cdot\vec C=-(\nabla\ln\varepsilon)\cdot\vec C,\qquad \text{Im}:\ (\nabla\Phi)\cdot\vec C=0
$$

$$
\nabla^2\vec E-\frac1{v^2}\frac{\partial^2}{\partial t^2}\vec E=-\nabla\big[(\nabla\ln\varepsilon)\cdot\vec E\big]\ \downarrow
$$

![Figure 231](/posts/electrodynamics-note/fig_231.png)

Hence

![Figure 232](/posts/electrodynamics-note/fig_232.png)

Then from $\vec C\cdot\nabla\Phi=0$:

$$
\nabla\cdot(C^2\nabla\Phi)=\nabla\Phi\cdot\nabla C^2+C^2\nabla^2\Phi=0
$$

Now we obtain

$$
\left\{\begin{aligned}{}&\nabla^2\vec C-\vec C(\nabla\Phi)\cdot\nabla\Phi+\vec C\frac{\omega^2n^2}{c^2}=\nabla(\nabla\cdot\vec C)\\ {}&\nabla\cdot(C^2\nabla\Phi)=0\end{aligned}\right.
$$

$$
\overline{\vec S}=\frac1{2\mu}\mathrm{Re}(\vec E\times\vec B^*)=\frac1{2\mu\omega}\mathrm{Re}\big\{\vec C\times\big[i\nabla\times\vec C+(\nabla\Phi)\times\vec C\big]\big\}=\frac{C^2\nabla\Phi}{2\mu\omega}
$$

Hence $\nabla\cdot\overline{\vec S}=0$, because $\nabla\cdot(C^2\nabla\Phi)=0$.

Now we obtain

$$
\left\{\begin{aligned}{}&\nabla^2\vec C-\vec C(\nabla\Phi)\cdot\nabla\Phi+\vec C\frac{\omega^2n^2}{c^2}=\nabla(\nabla\cdot\vec C)\\ {}&\nabla\cdot(C^2\nabla\Phi)=0\end{aligned}\right.
$$

**Geometrical-optics approximation**: $\vec C$ varies very slowly in space $\Rightarrow$

![Figure 233](/posts/electrodynamics-note/fig_233.png)

The trajectory of an electromagnetic wave is defined as the trajectory given by the normals to the surfaces of constant phase $\Phi=$ = const, and is described by the $s$-dependent $\vec r(s)$.

$\nabla\Phi\propto$ is the normal of the constant-phase surface, $\dfrac{d\vec r}{ds}\propto$ is the normal of the constant-phase surface, $s$ is the length parameter along the trajectory, $\Big|\dfrac{d\vec r}{ds}\Big|=1$. Let $\nabla\Phi=a\dfrac{d\vec r}{ds}$:

$$
a^2=\frac{\omega^2n^2}{c^2}+\frac{\vec C\cdot(\nabla^2\vec C-\nabla\nabla\cdot\vec C)}{C^2}\quad(\text{this equation is exact})\ \Rightarrow\ a=\frac{\omega n}{c}\ \text{approx.},\qquad \nabla\Phi=\frac{\omega n}{c}\frac{d\vec r}{ds}
$$

For $\vec C\perp\nabla\Phi$, the condition $\to$ gives $\vec C\perp\dfrac{d\vec r}{ds}$.

$$
\vec C'=\frac1\omega\nabla\Phi\times\vec C=\frac nc\frac{d\vec r}{ds}\times\vec C\ \Rightarrow\ \text{gives the transversality condition: $\vec E$, $\vec B$, $\frac{d\vec r}{ds}$ form a right-handed set}
$$

For a plane wave: $\Phi=\vec k\cdot\vec r$, $k^2=\dfrac{\omega^2n^2}{c^2}\ \Rightarrow\ \dfrac{d\vec r}{ds}=\dfrac{\vec k}{k}$.

At a ray $s$:

![Figure 234](/posts/electrodynamics-note/fig_234.png)

> **【Ray equation】**
> 
> $$\frac{d}{ds}\Big(a\frac{d\vec r}{ds}\Big)=\nabla a,\qquad a\simeq\frac{\omega n}{c}$$
>

For a uniform medium $\dfrac{d\vec r}{ds}=\text{Const}$: electromagnetic waves travel in straight lines in a uniform medium.

$$
\Phi(s)=\Phi(\vec r(s))\ \Rightarrow\ \frac{d\Phi}{ds}=\frac{d\vec r}{ds}\cdot\nabla\Phi=a\frac{d\vec r}{ds}\cdot\frac{d\vec r}{ds}=a
$$

From $\dfrac{d\Phi}{ds}=a$, we get $\Phi(s_2)-\Phi(s_1)=\displaystyle\int_{s_1}^{s_2}ds\,a(\vec r(s))$. **Optical-path functional**:

$$
\Phi(\vec r_1,\vec r_2)\equiv\int_{s_1}^{s_2}ds\,a(\vec r(s))=\int_{\vec r_1}^{\vec r_2}\sqrt{d\vec r^2}\,a(\vec r)
$$

**Fermat's principle**: the actual propagation trajectory of the electromagnetic wave makes the optical-path functional extremal.

![Figure 235](/posts/electrodynamics-note/fig_235.png)

Hence the extremum condition of the functional for $\delta\Phi=0$ is $\Rightarrow$ $\dfrac{d}{ds}\Big(a\dfrac{d\vec r}{ds}\Big)=\nabla a$, $a\simeq\dfrac{\omega n}{c}$.

**Summary**: how does geometrical optics arise as the zeroth-order approximation to electromagnetic wave propagation?

Start from the wave equation in an inhomogeneous medium (only $\varepsilon=\varepsilon(\vec r)$, $\mu=\text{Const}$)

![Figure 236](/posts/electrodynamics-note/fig_236.png)

*Labels: 再加 = add further.*

Substitute the **amplitude-modulated wave solution**

$$
\vec E=\vec C(\vec r)e^{i\Phi(\vec r)-i\omega t},\qquad \vec B=\vec C'(\vec r)e^{i\Phi(\vec r)-i\omega t}
$$

Substituting into the equation $\left\{\begin{aligned}\nabla\times\vec E&=-\frac{\partial\vec B}{\partial t}\\ \nabla\cdot\vec E&=-(\nabla\ln\varepsilon)\cdot\vec E\end{aligned}\right.$, we get

$$
\vec C'=\frac1\omega\big(-i\nabla\times\vec C+(\nabla\Phi)\times\vec C\big),\qquad \text{(1)}\ \nabla\cdot\vec C=-(\nabla\ln\varepsilon)\cdot\vec C,\qquad \text{(2)}\ (\nabla\Phi)\cdot\vec C=0
$$

Substituting $\nabla^2\vec E-\dfrac1{v^2}\dfrac{\partial^2}{\partial t^2}\vec E=-\nabla\big[(\nabla\ln\varepsilon)\cdot\vec E\big]$, and hence

![Figure 237](/posts/electrodynamics-note/fig_237.png)

The **geometrical-optics approximation** is to let $\vec C$ vary very slowly in space (dropping terms such as $\nabla\vec C$, $\nabla\cdot\vec C$), and then we have

![Figure 238](/posts/electrodynamics-note/fig_238.png)

Consider the surfaces of constant phase $\nabla\Phi\perp\Phi$:

$$
\nabla\Phi=a\frac{d\vec r}{ds},\quad ds=\sqrt{d\vec r^2},\qquad \text{then}\ a^2=\frac{\omega^2n^2}{c^2}+\frac{\vec C\cdot(\nabla^2\vec C-\nabla\nabla\cdot\vec C)}{C^2}\ \xrightarrow{\text{approximates to}}\ a=\frac{\omega n}{c}
$$

Then $\vec r(s)$ is the **ray trajectory**: at each $\vec r(s)$, the tangent vector is perpendicular to the surface of constant phase.

Imagine $\vec r(s)$ as a definite trajectory in classical mechanics. Can it be determined by a functional extremum?
Going further, we derive

$$
\frac{d}{ds}\Big(a\frac{d\vec r}{ds}\Big)=\nabla a
$$

**Define the optical-path functional**:

$$
\Phi(\vec r_1,\vec r_2)=\Phi(s_2)-\Phi(s_1)=\Phi(\vec r_2)-\Phi(\vec r_1)=\int_{s_1}^{s_2}ds\,a(\vec r(s))=\int_{\vec r_1}^{\vec r_2}\sqrt{d\vec r^2}\,a(\vec r)
$$

Then

$$
\delta\Phi=0\ \Leftrightarrow\ \frac{d}{ds}\Big(a\frac{d\vec r}{ds}\Big)=\nabla a
$$

## Chap.4　Radiation of Electromagnetic Waves

### 4.1　Vector Potential & Scalar Potential of the Electromagnetic Field

![Figure 239](/posts/electrodynamics-note/fig_239.png)

![Figure 240](/posts/electrodynamics-note/fig_240.png)

Hence

![Figure 241](/posts/electrodynamics-note/fig_241.png)

*Labels: 不唯一，可有 = not unique, there can be.*

Impose a condition to restrict the gauge freedom:

> **【Gauge】**
> 
> $$\text{Coulomb gauge}\quad \nabla\cdot\vec A=0;\qquad \text{Lorentz gauge}\quad \nabla\cdot\vec A+\frac1{c^2}\frac{\partial\phi}{\partial t}=0$$
>

$\bigstar$: introducing $(\vec A,\phi)$ already makes $\left\{\begin{aligned}\nabla\cdot\vec B&=0\\ \nabla\times\vec E&=-\frac{\partial\vec B}{\partial t}\end{aligned}\right.$ hold exactly.

The other two Maxwell equations:

![Figure 242](/posts/electrodynamics-note/fig_242.png)

*Labels: 对直角分析而言 = for the Cartesian analysis.*

These two also satisfy gauge invariance.

**For the Coulomb gauge** $\nabla\cdot\vec A=0$, add a condition to simplify:

![Figure 243](/posts/electrodynamics-note/fig_243.png)

Then

$$
\nabla^2\vec A-\frac1{c^2}\frac{\partial^2\vec A}{\partial t^2}=-\mu_0\vec j+\frac1{c^2}\frac{\partial}{\partial t}\nabla\phi=-\mu_0\vec j^{\,*},\qquad \nabla^2\phi=-\frac{\rho}{\varepsilon_0}
$$

In this way the scalar equation is consistent with the magnetostatic case.

**For the Lorentz gauge** $\nabla\cdot\vec A+\dfrac1{c^2}\dfrac{\partial\phi}{\partial t}=0$:

![Figure 244](/posts/electrodynamics-note/fig_244.png)

Then

> **【d'Alembert equations in the Lorentz gauge】**
> 
> $$\nabla^2\vec A-\frac1{c^2}\frac{\partial^2\vec A}{\partial t^2}=-\mu_0\vec j,\qquad \nabla^2\phi-\frac1{c^2}\frac{\partial^2}{\partial t^2}\phi=-\frac{\rho}{\varepsilon_0}$$
>

At $c\to\infty$ we return to the electrostatic and magnetostatic case; in SR it turns out to satisfy covariance.

---

## Part.5　Radiation of Electromagnetic Waves

My mindset collapsed before finals: I forgot a quiz in one course until the second week was over. I clearly remembered it the night before after seeing the announcement, so how did I forget it the very next day～

anyway, this time the notes are about electromagnetic radiation. They mainly cover solving for the retarded potentials in the Lorentz gauge, the appearance of the radiation term (the 1/r term) in the fields once the potentials become retarded potentials, and the multipole expansions in electrostatics and in electromagnetic radiation.

P.S. Skipping class is fun for a moment, but finals are a crematorium :(

## 4.2　Retarded Potentials

### 4.2.1　Spherical-Wave Solutions of the Inhomogeneous (Sourced) Wave Equation

**Lorentz gauge**

$$
\nabla^2\varphi(\vec r,t)-\frac{1}{c^2}\frac{\partial^2}{\partial t^2}\varphi(\vec r,t)=-\frac{\rho(\vec r,t)}{\varepsilon_0}
$$

$\downarrow$ **Green's function method**: there is a charge at $\vec r=\vec r\,{}'$,

$$
\nabla_r^2U(\vec r,\vec r\,{}',t)-\frac{1}{c^2}\frac{\partial^2}{\partial t^2}U(\vec r,\vec r\,{}',t)=-\frac{1}{\varepsilon_0}\delta(\vec r-\vec r\,{}')\rho(\vec r\,{}',t)
$$

$$
\varphi(\vec r,t)=\int d\tau'\,U(\vec r,\vec r\,{}',t)\qquad\text{result of the superposition principle}
$$

$$
U(\vec r,\vec r\,{}',t)=U(R,\vec r\,{}',t),\qquad \vec R=\vec r-\vec r\,{}'=x_i\vec e_i
$$

Here we used the spherical symmetry about the point $\vec r\,{}'$.

Hence

![Figure 245](/posts/electrodynamics-note/fig_245.png)

To eliminate the divergence terms of $\nabla^2$ that are related to $R$:

$$
\nabla_r^2U(R,\vec r\,{}',t)=\frac1R\frac{\partial^2(RU)}{\partial R^2}
$$

$$
\to\quad \frac1R\frac{\partial^2(RU)}{\partial R^2}-\frac{1}{c^2}\frac{\partial^2U}{\partial t^2}=-\frac{1}{\varepsilon_0}\delta(\vec R)\rho(\vec r\,{}',t)\qquad\text{equation of the Green's function}
$$

In the region $R\neq0$, we have

$$
\frac{\partial^2(UR)}{\partial R^2}-\frac{1}{c^2}\frac{\partial^2(UR)}{\partial t^2}=0 ,
$$

Then we have the solution

$$
RU(R,\vec r\,{}',t)=f\Big(t-\frac Rc,\vec r\,{}'\Big)+g\Big(t+\frac Rc,\vec r\,{}'\Big).
$$

![Figure 246](/posts/electrodynamics-note/fig_246.png)

*Labels: 推迟解（对 = retarded solution (for, 处点源的推迟响应） = the retarded response to a point source at ...), 超前解 = advanced solution, 仅在 = only at, 有定义 = is defined.*

Now consider matching with the solution at the point $R=0$ (we are interested in the retarded solution). We substitute $\frac1Rf(t-\frac Rc,\vec r\,{}')$ directly into the equation and examine the correspondence with the term in $\delta(\vec R)$:

![Figure 247](/posts/electrodynamics-note/fig_247.png)

The last step follows from the wave equation at $R\neq0$, $\big(\frac{\partial^2}{\partial R^2}-\frac{1}{c^2}\frac{\partial^2}{\partial t^2}\big)f=0$.

![Figure 248](/posts/electrodynamics-note/fig_248.png)

Hence

$$
U_1(R,\vec r\,{}';t)=\frac{\rho(\vec r\,{}',t-\frac Rc)}{4\pi\varepsilon_0R}\ \ \text{(retarded potential)},\qquad U_2(R,\vec r\,{}';t)=\frac{\rho(\vec r\,{}',t+\frac Rc)}{4\pi\varepsilon_0R}\ \ \text{(advanced potential)}.
$$

At a given time $t$, the surfaces of constant value are spheres centered at $\vec r\,{}'$, $R=|\vec r-\vec r\,{}'|=\text{Const}$,

$$
\to\quad \frac{\rho(\vec r\,{}',t-\frac Rc)}{4\pi\varepsilon_0R}\quad\text{constant value}
$$

The surfaces of constant value move with speed $c$, and the magnitude of the value changes as $\frac1R$.

- Retarded potential: $t-\frac Rc=\text{Const}$. As time passes, $t$ grows, so $R$ grows with speed $c$, and the corresponding value decays as $\frac1R$.

- Advanced potential: $t+\frac Rc=\text{Const}$, ......

### 4.2.2　The Lorentz Gauge

$$
\varphi(\vec r,t)=\int d\tau'\,\frac{\rho(\vec r\,{}',t-\frac Rc)}{4\pi\varepsilon_0R}
$$

This was solved under the condition $\big(\nabla^2-\frac{1}{c^2}\frac{\partial^2}{\partial t^2}\big)\varphi=-\frac{\rho}{\varepsilon_0}$.

Review: under the Lorentz gauge we have $\big(\nabla^2-\frac{1}{c^2}\frac{\partial^2}{\partial t^2}\big)\vec A=-\mu_0\vec j$, hence directly

$$
\vec A(\vec r,t)=\int d\tau'\,\frac{\mu_0\vec j(\vec r\,{}',t-\frac Rc)}{4\pi R}\qquad\text{componentwise this is certainly right!}
$$

Re-derive the Lorentz gauge: ($t^*=t-\frac Rc$)

![Figure 249](/posts/electrodynamics-note/fig_249.png)

where $\nabla t^*+\nabla't^*=0$, and we used $\nabla\cdot\vec j+\frac{\partial}{\partial t}\rho=0$. The last step used

$$
\varphi(\vec r,t)=\int d\tau'\,U(\vec r\,{}',t^*)=\int d\tau'\,\frac{\rho(\vec r\,{}',t^*)}{4\pi\varepsilon_0R}.
$$

**Now look at the Lorentz gauge again**

$$
\text{Lorentz gauge:}\quad \begin{aligned} \varphi(\vec r,t)&=\int d\tau'\,\frac{\rho(\vec r\,{}',t-\frac Rc)}{4\pi\varepsilon_0R}\\ \vec A(\vec r,t)&=\int d\tau'\,\frac{\mu_0\vec j(\vec r\,{}',t-\frac Rc)}{4\pi R} \end{aligned}
$$

![Figure 250](/posts/electrodynamics-note/fig_250.png)

*Labels: 规范（ = gauge (, 势）： = potential):.*

### 4.2.3　Correction to the Inverse-Square Law from the Photon Mass

**If the photon has a nonzero mass:**

$$
\Big(\nabla^2-\frac{1}{c^2}\frac{\partial^2}{\partial t^2}-\frac{m_{\text{photon}}^2c^2}{\hbar^2}\Big)\tilde\varphi(\vec r,t)=-\frac{\rho(\vec r,t)}{\varepsilon_0}
$$

(The $\frac{m_{\text{photon}}^2c^2}{\hbar^2}$ term: how is it derived?)

$$
\Big(\nabla^2-\frac{1}{c^2}\frac{\partial^2}{\partial t^2}-\frac{m_{\text{photon}}^2c^2}{\hbar^2}\Big)\tilde U(\vec r,\vec r\,{}',t)=-\frac{1}{\varepsilon_0}\delta(\vec R)\rho(\vec r\,{}',t)
$$

Again discuss it with the Green's function method:

$$
\tilde\varphi(\vec r,t)=\int d\tau'\,\tilde U(\vec r,\vec r\,{}',t),\qquad \tilde U(\vec r,\vec r\,{}',t)=\tilde U(R,\vec r\,{}',t)\quad\text{(still spherically symmetric about }\vec r\,{}'\text{)}
$$

- $m_{\text{photon}}\to0$: we have $\tilde U(R,\vec r\,{}',t)\to U(R,\vec r\,{}',t)=\dfrac{\rho(\vec r\,{}',t\mp\frac Rc)}{4\pi\varepsilon_0R}$.

- $m_{\text{photon}}\neq0$: let $\tilde U(R,\vec r\,{}',t)=h(R)\dfrac{\rho(\vec r\,{}',t\mp\frac Rc)}{4\pi\varepsilon_0R}$ be the trial solution.

To find $h(R)$, substitute into the equation:

![Figure 251](/posts/electrodynamics-note/fig_251.png)

*Labels: 光子 = photon.*

$h(0)=1$, hence

$$
\Big\{\frac{\partial^2}{\partial R^2}-\frac{m_{\text{photon}}^2c^2}{\hbar^2}+2\Big[\frac{\partial}{\partial R}\ln\rho\Big(\vec r\,{}',t\mp\frac Rc\Big)\Big]\frac{\partial}{\partial R}\Big\}h(R)=0 .
$$

It is self-consistent only if the charge density does not change with time: $h(R)=e^{\pm\frac{c}{\hbar}m_{\text{photon}}R}$; considering the boundary condition at infinity, only $h(R)=e^{-\frac c\hbar m_{\text{photon}}R}$ satisfies it.

Hence

$$
\tilde U(\vec r,\vec r\,{}',t)=\frac{\rho(\vec r\,{}')}{4\pi\varepsilon_0R}e^{-\frac c\hbar m_{\text{photon}}R}.
$$

**Correction to the inverse-square law:**

![Figure 252](/posts/electrodynamics-note/fig_252.png)

*Labels: 光子 = photon, 则 = then, 测 = test, 来验证 = to verify.*

Long-range action $\longrightarrow$ short-range action. Historically, the upper bound on $|\varepsilon|$ has kept decreasing.

## 4.3　Effective Photon Mass

Vacuum field equations (general form):

![Figure 253](/posts/electrodynamics-note/fig_253.png)

*Labels: 有自由、极化 = has free ..., polarizations.*

There is gauge invariance: $\vec A'=\vec A+\nabla\chi$, $\varphi'=\varphi-\dfrac{\partial\chi}{\partial t}$.

In a conducting medium we have (the medium may give the photon a mass):

![Figure 254](/posts/electrodynamics-note/fig_254.png)

*Labels: 光子 = photon, 无自由电荷、电流 = no free charge or current.*

where $-\frac{m_{\text{photon}}^2c^2}{\hbar^2}$ is the added effective mass; $\nabla^2-\frac{1}{c^2}\frac{\partial^2}{\partial t^2}\to-\frac{p^2}{\hbar^2}+\frac{E^2}{c^2\hbar^2}$. (This in fact corresponds to a superconductor.)

Comparing the medium equations with the vacuum equations gives

$$
\vec j=-\frac{m^2c^2}{\mu_0\hbar^2}\vec A,\qquad \rho=-\frac{m^2\varepsilon_0c^2}{\hbar^2}\varphi .
$$

The effective $(\rho,\vec j)$ provided by the medium, i.e., the electromagnetic response equation.

At this point **gauge symmetry is broken**, and

$$
0=\nabla\cdot\vec j+\frac{\partial\rho}{\partial t}=-\frac{m^2c^2}{\mu_0\hbar^2}\underbrace{\Big[\nabla\cdot\vec A+\mu_0\varepsilon_0\frac{\partial\varphi}{\partial t}\Big]}_{\text{Lorentz gauge}}
$$

is not gauge invariant: under $\vec A'=\vec A+\nabla\chi$, $\varphi'=\varphi-\frac{\partial\chi}{\partial t}$, clearly $\vec j,\rho$ also changes, so the field $\vec E,\vec B$ cannot remain unchanged. [The Lorentz gauge is required, otherwise it is not conserved]

First discuss it in the Lorentz gauge: the second terms of the medium equations are all 0, and we get

![Figure 255](/posts/electrodynamics-note/fig_255.png)

*Labels: 又有 = also have, 规范 = gauge.*

The electromagnetic response equation

$$
\left\{ \begin{aligned} \vec j&=-\frac{m^2c^2}{\mu_0\hbar^2}\vec A\\ \rho&=-\frac{m^2\varepsilon_0c^2}{\hbar^2}\varphi \end{aligned} \right.
$$

Take the curl on both sides and let $\vec j=\gamma\vec E$:

$$
-\gamma\frac{\partial\vec B}{\partial t}=\gamma\nabla\times\vec E=\nabla\times\vec j=-\frac{m^2c^2}{\mu_0\hbar^2}\nabla\times\vec A=-\frac{m^2c^2}{\mu_0\hbar^2}\vec B
$$

which gives the **second London equation**

$$
\nabla\times\vec j=-\frac{m^2c^2}{\mu_0\hbar^2}\vec B ,
$$

Then

$$
B(t)=B(0)\,e^{\frac{m^2c^2}{\gamma\mu_0\hbar^2}t}.
$$
Only when $\gamma\to\infty$ (**ideal conductor**) does $\vec B$ not grow without bound.

Then from charge conservation

$$
\frac{\partial\rho}{\partial t}=-\nabla\cdot\vec j=-\nabla\cdot(\gamma\vec E)=-\frac{\gamma}{\varepsilon_0}\rho ,
$$

we get $\rho(t)=\rho(0)e^{-\frac{\gamma}{\varepsilon_0}t}$. If $\gamma\neq0$, the charge decays quickly. Then we almost have $\rho=0$, hence $\nabla\cdot\vec j=0$, and $\varphi=0$ (electromagnetic response), and

$$
\vec E=-\Big(\nabla\varphi+\frac{\partial\vec A}{\partial t}\Big)=\frac{\mu_0\hbar^2}{m^2c^2}\frac{\partial\vec j}{\partial t}\qquad\text{first London equation}
$$

Then from

$$
\vec j=\gamma\vec E=\frac{\gamma\mu_0\hbar^2}{m^2c^2}\frac{\partial\vec j}{\partial t}\quad\Rightarrow\quad \vec j(t)=\vec j(0)\,e^{\frac{m^2c^2}{\gamma\mu_0\hbar^2}t} ,
$$

unless $\gamma\to\infty$, $\vec j$ increases exponentially.

$$
\xrightarrow{\ \text{finite current density}\ }\ \left\{ \begin{aligned} &(1)\ \gamma=\infty: && \vec j(t)=\vec j(0)\quad\text{constant current}\\ &(2)\ \vec j(0)=0: && \vec j(t)=0\quad\text{(this case is not discussed)} \end{aligned} \right.
$$

Hence $\vec E=0$, $\dfrac{\partial\vec j}{\partial t}=0$.

Since $\dfrac{\partial\vec j}{\partial t}=0$, $\vec j=-\dfrac{m^2c^2}{\mu_0\hbar^2}\vec A$, we have

$$
\Big(\nabla^2-\frac{1}{c^2}\frac{\partial^2}{\partial t^2}-\frac{m^2c^2}{\hbar^2}\Big)\vec A=0\ \xrightarrow{\ \text{simplify}\ }\ \Big(\nabla^2-\frac{m^2c^2}{\hbar^2}\Big)\vec j=0
$$

($\nabla\cdot\vec j=0$, $\frac{\partial\vec j}{\partial t}=0$, $\vec j=-\frac{m^2c^2}{\mu_0\hbar^2}\vec A$, $\vec E=0$)

Using:

$$
\underbrace{\mu_0\vec j=\nabla\times\vec B}_{\text{Maxwell}},\qquad \underbrace{\vec B=-\frac{\mu_0\hbar^2}{m^2c^2}\nabla\times\vec j}_{\text{London 2nd Eq.}},\qquad \underbrace{\nabla\cdot\vec B=0}_{\text{Maxwell}}
$$

then

![Figure 256](/posts/electrodynamics-note/fig_256.png)

where $\vec e_k\varepsilon_{ijk}\varepsilon_{jlm}\partial_i\partial_lB_m=\vec e_k(\delta_{kl}\delta_{im}-\delta_{km}\delta_{il})\partial_i\partial_lB_m=\vec e_k(\partial_i\partial_kB_i-\partial_i\partial_iB_m\vec e_m)=\nabla(\nabla\cdot\vec B)-\nabla^2\vec B$.

Hence

$$
\Big(\nabla^2-\frac{m^2c^2}{\hbar^2}\Big)\vec B=0 .
$$

$\vec B=\vec B_0e^{i\vec k\cdot\vec r}$, substitute into the wave part (placing $\vec r=0$ at the interface boundary), substitute into the equation $\to$ $\vec k\cdot\vec k+\dfrac{m^2c^2}{\hbar^2}=0$, $\vec k\cdot\vec B_0=0$.

$$
\vec k=ik_I\vec e_k\ \Rightarrow\ k_I=\frac{mc}{\hbar}>0,\qquad\text{then}\ \vec B=\vec B_0e^{-k_Ir_k}.
$$

![Figure 23](/posts/electrodynamics-note/fig_23.png)

At the medium interface, the angle between $\vec e_k$ and the outward normal $\vec e_n$ is $<\frac\pi2$ or $>\frac\pi2$:

$$
\left\{ \begin{aligned} &(\vec e_k,\vec e_n)<\pi/2: && e^{-k_Ir_k}\ \text{enhancement factor (inside the medium, }-k_Ir_k>0\text{)}\\ &(\vec e_k,\vec e_n)>\pi/2: && \text{decay factor} \end{aligned} \right.
$$

Since there is no electric field or charge inside the medium, $\vec B$ and $\vec j$ decay exponentially with penetration distance; this is SC, the Meissner effect:

$$
\vec B=\vec B_0e^{-k_I(\vec r\cdot\vec e_k)},\qquad k_I=\frac{mc}{\hbar},\qquad (\vec e_k,\vec e_n)>\pi/2 .
$$

![Figure 24](/posts/electrodynamics-note/fig_24.png)

Because there is a region $\vec j\neq0$, $\vec j(0)=0$ does not exist, and only $\gamma=\infty$ is possible.

$$
\lambda_L=\frac{1}{k_I}=\frac{\hbar}{mc}\qquad\text{penetration depth}
$$

Perfect diamagnetism:

$$
\vec B_{\text{in}}=\mu_0(\vec H_{\text{in}}+\vec M_{\text{in}})=\mu_0(1+\chi_m)\vec H_{\text{in}},\qquad \chi_m=-1 .
$$

$$
\frac{1+\chi_e}{\chi_e}\vec P=\varepsilon_0(1+\chi_e)\vec E_{\text{in}}=\vec D_{\text{in}}=\varepsilon_0\vec E_{\text{in}}+\vec P=\vec P \ \to\ \chi_e=\infty,\quad \varepsilon=\varepsilon_0(1+\chi_e)=\infty\quad\text{conductor}
$$

**If the charges and currents on the conductor are entirely determined by the effective photon mass**, we get, inside the medium,

$$
\vec E_{\text{in}}=0,\quad \rho=0\ \ \big(\rho(t)=\rho(0)e^{-\frac{\gamma}{\varepsilon_0}t}\big);\qquad \vec B_{\text{in}},\ \vec j_{\text{in}}\ \text{exponential decay};\qquad \chi_e,\ \varepsilon\to\infty,\quad \mu\to0 .
$$

That is, if we assume

$$
\left\{ \begin{aligned} \vec j&=-\frac{m^2c^2}{\mu_0\hbar^2}\vec A\\ \rho&=-\frac{m^2\varepsilon_0c^2}{\hbar^2}\varphi \end{aligned} \right.
$$

this leads to **superconductivity** with $\gamma=\infty$, $(\mu=0)$. Without $\mu=0$ it is an ideal conductor.

Conversely, if it is superconducting, must we have $\vec j=-\frac{m^2c^2}{\mu_0\hbar^2}\vec A$, $\rho=-\frac{m^2\varepsilon_0c^2}{\hbar^2}\varphi$?

A superconductor $\to$ must satisfy the London 2nd Eq.

$$
\nabla\times\vec j=-\frac{m^2c^2}{\mu_0\hbar^2}\vec B=-\frac{m^2c^2}{\mu_0\hbar^2}\nabla\times\vec A ,
$$

then we must have

$$
\vec j=-\frac{m^2c^2}{\mu_0\hbar^2}(\vec A+\nabla\chi)\qquad\text{the gauge function }\chi\text{ can be removed via gauge symmetry}
$$

and $\rho=-\dfrac{m^2\varepsilon_0c^2}{\hbar^2}\Big(\varphi-\dfrac{\partial\chi}{\partial t}\Big)$ can be obtained from covariance.

This amounts to a generalized London 1st Eq.:

$$
\frac{\partial\vec j}{\partial t}+c^2\nabla\rho=-\frac{m^2c^2}{\mu_0\hbar^2}\Big(\nabla\varphi+\frac{\partial\vec A}{\partial t}\Big)=\frac{m^2c^2}{\mu_0\hbar^2}\vec E .
$$

- Inside an SC $\Rightarrow$ there is no magnetic field ($\checkmark$); no magnetic field inside $\Rightarrow$ SC ($\times$). Counterexample: $\mu$ bulk material, magnetic shielding.

- A conductor with no magnetic field inside $\Rightarrow$ SC ($\checkmark$).

- No electric field inside $\Leftrightarrow$ SC ($\checkmark$ in both directions).

**Lorentz gauge**

$$
\Big(\nabla^2-\frac{1}{c^2}\frac{\partial^2}{\partial t^2}\Big)\vec B=-\mu_0\nabla\times\vec j=-\mu_0\gamma\nabla\times\vec E=\mu_0\gamma\frac{\partial\vec B}{\partial t}
$$

![Figure 257](/posts/electrodynamics-note/fig_257.png)

Decay along the direction of phase propagation: $i\cdot(i\vec k_I)(\hat k_Rr)<0$.

$$
\left\{ \begin{aligned} &\omega>0: && \text{exponential decay}\\ &\omega=0: && \begin{cases}\gamma\omega=0 & \text{no decay in the medium}\\ \gamma\omega>0 & \text{exponential decay in the medium}\end{cases} \end{aligned} \right. \qquad \omega=0\ \text{(SC)},\ \gamma\to\infty
$$

**Beyond the Lorentz gauge** (can it be described by gauge symmetry?)

![Figure 258](/posts/electrodynamics-note/fig_258.png)

*Labels: 波动算符的逆 = inverse of the wave operator.*

Suppose this term is nonzero, so it is not necessarily the Lorentz gauge. **If it is 0, the particle is massless; if it is not 0, there is a source contribution.**

**Multipole expansion of the electric potential**

![Figure 259](/posts/electrodynamics-note/fig_259.png)

$$
\varphi_0=\frac{1}{4\pi\varepsilon_0r}\int d\tau'\rho(\vec r\,{}')\quad\text{point charge}
$$

![Figure 260](/posts/electrodynamics-note/fig_260.png)

*Labels: 多极矩 = multipole moments.*

$$
q_{i_1\cdots i_n}=\int d\tau'\,x'_{i_1}\cdots x'_{i_n}\rho(\vec r\,{}')
$$

or

$$
\varphi_n=\frac{1}{\varepsilon_0}\sum_{m=-n}^{n}\frac{1}{2n+1}\frac{1}{r^{n+1}}Y_{nm}(\theta,\phi)\int d\tau'\,\rho(\vec r\,{}')r'^{\,n}Y^*_{nm}(\theta',\phi').
$$

corresponding to $\vec E=\vec E_0+\vec E_1+\cdots$, $\vec E_n=-\nabla\varphi_n$, $\varphi_{n+1}/\varphi_n\sim r'/r$.

**Electric dipole**

![Figure 261](/posts/electrodynamics-note/fig_261.png)

$$
\vec p=\sum_{i_1=1}^{3}q_{i_1}\vec e_{i_1}=\int d\tau'\,\vec r\,{}'\rho(\vec r\,{}')
$$

$$
\vec E_1=\frac{1}{4\pi\varepsilon_0}\vec p\cdot\nabla\nabla\frac1r=\frac{1}{4\pi\varepsilon_0}\Big[-\frac{\vec p}{r^3}+\frac{3\vec r(\vec p\cdot\vec r)}{r^5}\Big]-\frac{\vec p}{3\varepsilon_0}\delta(\vec r)
$$

**Electric quadrupole**

![Figure 262](/posts/electrodynamics-note/fig_262.png)

where

$$
Q_{ij}=\int d\tau'\,(3x'_ix'_j-r'^2\delta_{ij})\rho(\vec r\,{}')\quad\text{electric quadrupole moment},\qquad \sum_iQ_{ii}=0 ,
$$

$$
\overleftrightarrow{Q}=\int d\tau'\,(3\vec r\,{}'\vec r\,{}'-r'^2\overleftrightarrow{I})\rho(\vec r\,{}').
$$

The corresponding **electric field of the quadrupole moment**:

![Figure 263](/posts/electrodynamics-note/fig_263.png)

**Electric quadrupole moment**

![Figure 25](/posts/electrodynamics-note/fig_25.png)

![Figure 264](/posts/electrodynamics-note/fig_264.png)

Then

![Figure 265](/posts/electrodynamics-note/fig_265.png)

**Energy of electric multipoles**

![Figure 266](/posts/electrodynamics-note/fig_266.png)

$$
\vec E(\vec r)=\vec E(0)+\sum_{n=1}^{\infty}\frac{1}{n!}\sum_{i_1\cdots i_n}^{3}x_{i_1}\cdots x_{i_n}\Big[\frac{\partial}{\partial x_{i_1}}\cdots\frac{\partial}{\partial x_{i_n}}\vec E(\vec r)\Big]_{r=0}
$$

Energy

![Figure 267](/posts/electrodynamics-note/fig_267.png)

*Labels: 多极矩的能量 = energy of multipole moments.*

where

![Figure 268](/posts/electrodynamics-note/fig_268.png)

depends only on the behavior of $\vec E$ near $r$.

List them separately:

![Figure 269](/posts/electrodynamics-note/fig_269.png)

*Labels: 点电荷 = point charge, 偶极矩 = dipole moment, 四极矩 = quadrupole moment.*

Here we use $\nabla\cdot\vec E=0$, then $\sum_{i,j=1}^3\delta_{ij}q_{kk}\frac{\partial E_i}{\partial x_j}=q_{kk}\nabla\cdot\vec E=0$; and $Q_{ij}=3q_{ij}-\delta_{ij}q_{kk}$.

**Force**

![Figure 270](/posts/electrodynamics-note/fig_270.png)

where $\vec F_0=Q\vec E(0)$, $\vec F_n=\dfrac{1}{n!}\sum_{i_1\cdots i_n}^{3}q_{i_1\cdots i_n}\big(\partial_{x_{i_1}}\cdots\partial_{x_{i_n}}\vec E\big)_0$.

![Figure 271](/posts/electrodynamics-note/fig_271.png)

*Labels: 电偶极 = electric dipole, 电四极 = electric quadrupole.*

Using $\nabla^2\vec E=-\nabla[\nabla^2\varphi]_{r=0}=0$.

Gauge transformation $\vec A'=\vec A+\nabla\chi$, $\varphi'=\varphi-\dfrac{\partial\chi}{\partial t}$ $\Rightarrow$ $\tilde\varphi\to\tilde\varphi'=\tilde\varphi-\chi$:

![Figure 272](/posts/electrodynamics-note/fig_272.png)

Therefore

$$
\mu_0\vec j=\frac{m^2c^2}{\hbar^2}\big[\vec A+\nabla\tilde\varphi\big],\qquad \frac{\rho}{\varepsilon_0}=\frac{m^2c^2}{\hbar^2}\Big[\varphi-\frac{\partial\tilde\varphi}{\partial t}\Big]
$$

**This is gauge invariant**, i.e., under the gauge transformation

$$
\left\{ \begin{aligned} \vec A'&=\vec A+\nabla\chi\\ \varphi'&=\varphi-\partial\chi/\partial t\\ \tilde\varphi'&=\tilde\varphi-\chi \end{aligned} \right. \qquad\text{holds.}
$$

The earlier one: $\chi=\tilde\varphi$; under $\tilde\varphi'=\tilde\varphi-\tilde\varphi=0$, we get $\mu_0\vec j=\frac{m^2c^2}{\hbar^2}\vec A$, $\rho/\varepsilon_0=\frac{m^2c^2}{\hbar^2}\varphi$. These were obtained by direct analogy, but this is the generalized gauge-invariant expression.

Before, we had: Lorentz gauge $\Rightarrow$ charge conservation. In fact this is because the directly guessed $\mu_0\vec j=\frac{m^2c^2}{\hbar^2}\vec A$, $\rho/\varepsilon_0=\frac{m^2c^2}{\hbar^2}\varphi$ are special results of the $\chi=-\tilde\varphi$ gauge. That is, the generalized result comes first, and then one takes $\chi=-\tilde\varphi$.

After generalization (......) there is a more general form

$$
\mu_0\vec j=\frac{m^2c^2}{\hbar^2}\big[\vec A+\nabla\tilde\varphi\big],\qquad \frac{\rho}{\varepsilon_0}=\frac{m^2c^2}{\hbar^2}\Big[\varphi-\frac{\partial\tilde\varphi}{\partial t}\Big]
$$

and

![Figure 273](/posts/electrodynamics-note/fig_273.png)

Charge conservation still holds after the generalization, as long as

$$
\tilde\varphi=\frac{-1}{\big[\nabla^2-\frac{1}{c^2}\frac{\partial^2}{\partial t^2}\big]}\Big[\nabla\cdot\vec A+\frac{1}{c^2}\frac{\partial\varphi}{\partial t}\Big].
$$

Hence the so-called "Lorentz gauge $\Leftrightarrow$ charge conservation" is merely:

$$
\text{arbitrary gauge}\Leftarrow\tilde\varphi\ \Rightarrow \begin{cases} \tilde\varphi=0\Leftrightarrow\text{Lorentz gauge}\\ \nabla\cdot\vec j+\dfrac{\partial\rho}{\partial t}=0 \end{cases}
$$

**Origin of the effective photon mass**: in the earlier discussion, $m$ is merely a **phenomenological parameter**. One way to generalize $\downarrow$:

$$
\mu_0\vec j=\frac{m^2c^2}{\hbar^2}\big(\vec A+\nabla\tilde\varphi\big),\qquad \frac{\rho}{\varepsilon_0}=\frac{m^2c^2}{\hbar^2}\Big(\varphi-\frac{\partial\tilde\varphi}{\partial t}\Big)
$$

Let $\dfrac{mc}{\hbar}=\bar\Phi$ ($\bar\Phi$ is now taken as a constant term; it should really be a dynamical field):

$$
\mu_0\vec j=\bar\Phi^2\big(\vec A+\nabla\tilde\varphi\big),\qquad \frac{\rho}{\varepsilon_0}=\bar\Phi^2\Big(\varphi-\frac{\partial\tilde\varphi}{\partial t}\Big)
$$

Further generalization:

**Generalized electromagnetic response equation**

![Figure 274](/posts/electrodynamics-note/fig_274.png)

where $\Phi\equiv\bar\Phi e^{i\tilde\varphi}$**($\bar\Phi$: modulus, $\tilde\varphi$: argument)**.

$$
-\Big(\nabla\cdot\vec A+\frac{1}{c^2}\frac{\partial\varphi}{\partial t}\Big)=\Big(\nabla^2-\frac{1}{c^2}\frac{\partial^2}{\partial t^2}\Big)\tilde\varphi\qquad\text{(}\tilde\varphi\text{ is defined here)}
$$

$$
\Rightarrow\ -\Big[\nabla\cdot\big(\vec A+\nabla\tilde\varphi\big)+\frac{1}{c^2}\frac{\partial}{\partial t}\Big(\varphi-\frac{\partial\tilde\varphi}{\partial t}\Big)\Big]
$$

![Figure 275](/posts/electrodynamics-note/fig_275.png)

*Labels: 作为常数放入） = put in as a constant).*

![Figure 276](/posts/electrodynamics-note/fig_276.png)

From these one can read off that the squared mass of the $\bar\Phi$ field is $4\phi_0^2V''(\phi_0^2)$, $\phi_0=\frac{mc}{\hbar}$. The two equations above are the Im and Re parts respectively; written together:

![Figure 277](/posts/electrodynamics-note/fig_277.png)

*Labels: 则 = then.*

**Static, zero potential**: $\vec A\to\dfrac{e^*}{c\hbar}\vec A$, $\Phi=\sqrt{\dfrac{\mu_0e^*\hbar}{m^*}}\Psi$,

$$
V'(|\Phi|^2)=-\frac{2m^*}{\hbar^2}\Big[\alpha+\frac{\beta m^*}{\mu_0e^*\hbar}|\Phi|^2\Big]
$$

$$
\Big(\nabla-\frac{e^*}{c\hbar}i\vec A\Big)\cdot\Big(\nabla-\frac{e^*}{c\hbar}i\vec A\Big)\Psi-\frac{2m^*}{\hbar^2}\big[\alpha+\beta|\Psi|^2\big]\Psi=0\qquad\text{Ginzburg--Landau}
$$

$\Psi$ is the **order parameter**. $\downarrow$ vortex solution.

**Multipole Expansion**

**General discussion**

- A charge distribution $=$ spherically symmetric $+$ dipole distribution $+$ quadrupole distribution $+\cdots$

- Charge $=$ (multipole) $+$ equivalent electric effect at far distance

- Current $=$ (dipole magnetic moment $+\cdots$) $+$ equivalent magnetic effect at far distance

$$
g(x')=g(0)+\sum_{n=1}^{\infty}\frac{1}{n!}\frac{\partial^ng(x')}{\partial x'^n}\Big|_{x'=0}x'^n\qquad\text{generalize to functions of 3 variables}
$$

![Figure 278](/posts/electrodynamics-note/fig_278.png)

![Figure 279](/posts/electrodynamics-note/fig_279.png)

*Labels: 换为对 = replace by, 的微商 = derivative of, 可先取 = can first take, 再微商 = then differentiate, 球谐函数 = spherical harmonics.*

**Torque**

![Figure 280](/posts/electrodynamics-note/fig_280.png)

The corresponding

![Figure 281](/posts/electrodynamics-note/fig_281.png)

**Multipole expansion of the vector potential & magnetic multipole moments**

![Figure 282](/posts/electrodynamics-note/fig_282.png)

$$
\vec A_n(\vec r)=\frac{\mu_0}{4\pi}\sum_{i_1\cdots i_n}^{3}\frac{(-1)^n}{n!}\Big[\partial_{x_{i_1}}\cdots\partial_{x_{i_n}}\frac1r\Big]\vec J_{i_1\cdots i_n}
$$

Just take $\frac{1}{4\pi\varepsilon_0}\to\frac{\mu_0}{4\pi}$, $\rho\to\vec j$.

$$
\vec B=\vec B_0+\cdots,\qquad \vec B_n=\nabla\times\vec A_n
$$

**Magnetic charge**

$$
\vec A_0(\vec r)=\frac{\mu_0}{4\pi}\frac{\vec J}{r},\qquad \vec J=\int d\tau'\,\vec j(\vec r\,{}')=\int d\tau'\,\nabla'\cdot\big[\vec j(\vec r\,{}')\vec r\,{}'\big]=\oint_\infty d\vec S'\cdot\big[\vec j(\vec r\,{}')\vec r\,{}'\big]=0
$$

Hence $\vec A_0(\vec r)=0$, $\vec B_0(\vec r)=0$. Neglecting the effect of the system size $\to$ the point magnetic charge is 0.

**Magnetic dipole**

![Figure 283](/posts/electrodynamics-note/fig_283.png)

![Figure 284](/posts/electrodynamics-note/fig_284.png)

Using

$$
\int d\tau'\,(x'_ij_k+x'_kj_i)=\sum_{l=1}^{3}\int d\tau'\,\frac{\partial}{\partial x'_l}(j_lx'_ix'_k)=\oint_\infty d\vec S'\cdot(\vec j\,x'_ix'_k)=0
$$

![Figure 285](/posts/electrodynamics-note/fig_285.png)

$$
\vec m=\frac12\int d\tau'\,\vec r\,{}'\times\vec j
$$

$$
\vec m=\frac12\sum_i\vec r_i\times q_i\vec v_i'=\frac12\sum_i\frac{q_i}{M_i}\vec L_i\ \overset{\text{same charge-to-mass ratio}}{=}\ \frac{q}{2M}\vec L
$$

The system reduces to a **magnetic dipole moment** $\vec m$: a current loop in which the current $J$ is uniformly distributed on the surface $S$, $S\to0$, $J\to\infty$, while $JS$ is finite.

For this system, the lowest order is the **magnetic dipole contribution**:

![Figure 286](/posts/electrodynamics-note/fig_286.png)

*Labels: 电流环） = current loop).*

**Radiated Electromagnetic Fields**

Time-varying:

![Figure 287](/posts/electrodynamics-note/fig_287.png)

*Labels: 推迟时间记号 = notation for the retarded time.*

$$
\oint_\infty d\vec\sigma\cdot\vec S=\oint_\infty d\vec\sigma\cdot(\vec E\times\vec H)\overset{?}{=}0
$$

> **【Retardation effect and the $1/R$ term】**
>
> Without the retardation effect, $t^*=t$, $\nabla t^*=0$, so the field strength $\sim$ is only $\nabla\frac1R\sim\frac{1}{R^2}$ (the field strength decays, at $\infty$, as $\frac{1}{R^2}$);  
> with the retardation effect, we can have $\frac{\nabla t^*}{R}\sim\frac{\nabla R}{R}\sim\frac1R$, and terms decaying as $\frac1R$ appear (these are regarded as ......).

$$
\vec n=\frac{\vec R}{R}=\frac{\vec r}{r}+O\Big(\frac1r\Big),\qquad \frac{\partial t^*}{\partial t}=1,\qquad \nabla t^*=-\nabla\frac Rc=-\frac{\vec n}{c}
$$

![Figure 288](/posts/electrodynamics-note/fig_288.png)

![Figure 289](/posts/electrodynamics-note/fig_289.png)

*Labels: 辐 = rad (radiation).*

Why not act on $\frac1R$? A: here we only consider the terms that decay as $\frac1r$.

![Figure 290](/posts/electrodynamics-note/fig_290.png)

*Labels: 辐 = rad (radiation), 规范） = gauge).*

Therefore

> **【Radiation field】**
> 
> $$\vec n\times\vec E_{\text{rad}}=c\vec B_{\text{rad}},\qquad c\vec B_{\text{rad}}\times\vec n=\vec E_{\text{rad}}$$
>
> $\vec E_{\text{rad}}$, $\vec B_{\text{rad}}$ are the $\frac1r$ parts.
>

![Figure 291](/posts/electrodynamics-note/fig_291.png)

**Radiated power**

![Figure 292](/posts/electrodynamics-note/fig_292.png)

*Labels: 球 = sphere.*

$$
R=|\vec r-\vec r\,{}'|=(r^2+r'^2-2\vec r\cdot\vec r\,{}')^{1/2}=r\Big(1-\vec n\cdot\frac{\vec r\,{}'}{r}+\cdots\Big)=r-\vec n\cdot\vec r\,{}'+\cdots
$$

![Figure 293](/posts/electrodynamics-note/fig_293.png)

*Labels: 辐 = rad (radiation), 仅想保留 = we only want to keep, 的项 = terms of.*

where $\big(\frac{\vec n\cdot\vec r\,{}'}{c}\big)^k=\sum_{i_1\cdots i_k}^{3}\big(\frac{n_{i_1}x'_{i_1}}{c}\big)\cdots\big(\frac{n_{i_k}x'_{i_k}}{c}\big)$.

$$
\vec J_{i_1\cdots i_k}(t)=\int d\tau'\,\vec j(\vec r\,{}',t)\,x'_{i_1}\cdots x'_{i_k}
$$

![Figure 26](/posts/electrodynamics-note/fig_26.png)

In summary, the **radiative part of the vector potential**

$$
\vec A(\vec r,t)\big|_{\text{rad}}=\frac{\mu_0}{4\pi r}\sum_{k=0}^{\infty}\frac{1}{k!}\frac{1}{c^k}\,\underbrace{\vec n\vec n\cdots\vec n}_{k}\ \vdots\ \overset{(k)}{\overleftrightarrow{J}}\Big(t-\frac rc\Big)
$$

($\overset{(k)}{\overleftrightarrow J}$: the rank-$k$ tensor $\vec J_{i_1\cdots i_k}$ differentiated with respect to $t$ to $k$-th order.)

Hence

![Figure 294](/posts/electrodynamics-note/fig_294.png)

*Labels: 辐 = rad (radiation).*

The parts corresponding to each multipole expansion:

$$
\vec B_k=\frac{\mu_0}{4\pi r}\frac{1}{k!}\sum_{i_1\cdots i_k=1}^{3}\frac{n_{i_1}\cdots n_{i_k}}{c^{k+1}}\frac{\partial^{k+1}}{\partial t^{k+1}}\vec J_{i_1\cdots i_k}\Big(t-\frac rc\Big)\times\vec n
$$

$\vec B_{k+1}$ exceeds $\vec B_k$ by an extra $\frac1cx'\frac{\partial}{\partial t}\sim\frac{(\text{spatial scale }l')\,\omega}{c}\sim\frac{l'}{\lambda}$, so the expansion requires a **spatial scale $l'\ll\lambda$**.

Now let us examine the individual terms.

![Figure 295](/posts/electrodynamics-note/fig_295.png)

The first term is a total derivative, and vanishes at the boundary; the second term uses $\nabla\cdot\vec j=-\frac{\partial\rho}{\partial t}$, where $\vec p=q_i\vec e_i$, $q_i=\int d\tau'\,x'_i\rho(\vec r\,{}',t)$.

**Now find the $\vec B_1$ part**

![Figure 296](/posts/electrodynamics-note/fig_296.png)

*Labels: 全微商项 = total-derivative term.*

(Used $\nabla\cdot\vec j+\frac{\partial}{\partial t}\rho=0$.)

![Figure 297](/posts/electrodynamics-note/fig_297.png)

$\left.\frac{\partial}{\partial t^*}\rho(\vec r\,{}',t^*)\right|_{t^*=t'-\frac rc}=\left.\frac{\partial}{\partial t}\rho\big(\vec r\,{}',t-\frac rc\big)\right|_{t=t'}$; after $\int d\tau'$ it is a $r,t$ function.

**Electric dipole radiation** (short antenna)

![Figure 27](/posts/electrodynamics-note/fig_27.png)

$$
J=\frac{dQ_A}{dt}=J_0\cos\omega t,\qquad Q_A=\frac{J_0}{\omega}\sin\omega t,
$$

$$
l\to0,\ \frac{J_0}{\omega}\to\infty,\ l\frac{J_0}{\omega}\ \text{fixed},\qquad \vec p=Q_A\vec l=\frac{J_0}{\omega}\vec l\sin\omega t
$$

**Dipole radiation**

$$
\vec B(\vec r,t)=\frac{\mu_0}{4\pi cr}\ddot{\vec p}\Big(t-\frac rc\Big)\times\vec n
$$

$$
\vec S(\vec r,t)=\frac{c}{\mu_0}B^2\vec n=\frac{\mu_0l^2}{(4\pi)^2cr^2}\dot J^2\Big(t-\frac rc\Big)\sin^2\theta\,\vec n,\qquad \frac{dI}{d\Omega}=\frac{\mu_0l^2}{(4\pi)^2c}\dot J^2\Big(t-\frac rc\Big)\sin^2\theta=Sr^2
$$

![Figure 298](/posts/electrodynamics-note/fig_298.png)

$$
\bar I=\frac{\mu_0l^2\omega^2J_0^2}{12\pi c}=\frac{\mu_0l^2\omega^2}{6\pi cR}\Big(\frac12J_0^2R\Big)=\frac{R_{\text{rad}}}{R}P_{\text{heat}}
$$

**Electric quadrupole radiation**

![Figure 28](/posts/electrodynamics-note/fig_28.png)

![Figure 299](/posts/electrodynamics-note/fig_299.png)

![Figure 300](/posts/electrodynamics-note/fig_300.png)

$$
\vec S(\vec r,t)=\frac{c}{\mu_0}B^2\vec n=\frac{\mu_0l^4q_0^2\omega^6}{c^3r^2(4\pi)^2}\sin^2\omega\Big(t-\frac rc\Big)\sin^2\theta\cos^2\theta\,\vec n
$$

$$
\frac{dI}{d\Omega}=Sr^2=\frac{\mu_0l^4q_0^2\omega^6}{(4\pi)^2c^3}\sin^2\theta\cos^2\theta\sin^2\omega\Big(t-\frac rc\Big)
$$

Perform the **solid-angle integral**:

![Figure 301](/posts/electrodynamics-note/fig_301.png)

$$
\bar I=\frac{\mu_0l^4q_0^2\omega^6}{60c^3\pi}=\frac{\mu_0l^4J_0^2\omega^4}{60c^3\pi}=\frac{R_{\text{rad}}}{R}\Big(\frac12J_0^2R\Big),\qquad R_{\text{rad}}=\frac{\mu_0l^4\omega^4}{30\pi c^3}
$$

**Magnetic dipole radiation**

A current loop of radius $a$, $I=I_0\cos\omega t$, $\vec m=I\pi a^2\vec e_z$.

![Figure 302](/posts/electrodynamics-note/fig_302.png)

Therefore

$$
\vec B(\vec r,t)=\frac{\mu_0}{4\pi c^2r}(\ddot{\vec m}\times\vec n)\times\vec n=-\frac{\omega^2\mu_0\pi a^2}{4\pi c^2r}I_0\cos\omega t^*\,(\vec e_z\times\vec n)\times\vec n
$$

![Figure 303](/posts/electrodynamics-note/fig_303.png)

Hence

![Figure 304](/posts/electrodynamics-note/fig_304.png)

*Labels: 辐 = rad (radiation).*

**Diffraction of Electromagnetic Waves**　**Huygens' Principle**

$u\subset E_x,E_y,E_z,B_x,B_y,B_z$; $\vec R=\vec r\,{}'-\vec r$, $\vec r\subset\tau$.

The components satisfy the wave equation

$$
\nabla^2u(\vec r,t)-\frac{1}{c^2}\frac{\partial^2}{\partial t^2}u(\vec r,t)=0
$$

To illustrate: as long as the wave equation is satisfied, there is a **relation between a point in space and the wave on the wavefront**, or a relation to the wave amplitude at a point on a curved surface.

![Figure 29](/posts/electrodynamics-note/fig_29.png)

*Labels: 空间曲面 = surface in space.*

![Figure 305](/posts/electrodynamics-note/fig_305.png)

*Labels: 分部 = integration by parts.*

$$
\nabla't^*=-\frac1c\nabla'R=-\frac{\vec R}{cR}
$$

![Figure 306](/posts/electrodynamics-note/fig_306.png)

(Using the wave equation)

In summary

$$
\frac1R\nabla'^2u\Big(\vec r\,{}',t-\frac Rc\Big)=-\frac2c\nabla'\cdot\Big\{\frac{\vec R}{R^2}\frac{\partial}{\partial t^*}u(\vec r\,{}',t^*)\Big\}.
$$

Hence

![Figure 307](/posts/electrodynamics-note/fig_307.png)

**Consider a plane wave incident on an infinite plane with a small hole**

**Kirchhoff's assumption**: except inside the hole, $u$ and $\nabla u$ vanish everywhere on the $S$ surface; inside the hole $u$ and $\nabla u$ take the values of the incident wave without a screen. Then

$$
u(\vec r,t)=\begin{cases}0 & \text{outside the hole}\\ Ae^{i(\omega t-\frac{\omega z}{c})} & \text{inside the hole}\end{cases}
$$

$$
u(\vec r,t)=\frac{1}{4\pi}\oint d\vec S'\cdot\Big\{\frac1R\nabla'u(\vec r\,{}',t^*)\big|_{t^*}+\frac{\vec R}{R^3}u(\vec r\,{}',t^*)+\frac{\vec R}{cR^2}\frac{\partial}{\partial t^*}u(\vec r\,{}',t^*)\Big\}\Big|_{t^*=t-\frac Rc}
$$

$$
\nabla'u(\vec r\,{}',t^*)\big|_{t^*}=-\frac{i\omega}{c}\vec e_zu(\vec r\,{}',t^*),\qquad \frac{\partial}{\partial t^*}u(\vec r\,{}',t^*)=i\omega u(\vec r\,{}',t^*)
$$

![Figure 308](/posts/electrodynamics-note/fig_308.png)

*Labels: 孔 = hole.*

- Field point far from the screen: the $\frac{i\omega}{cR}(1+\cos\theta)$ term dominates $\to$ Fraunhofer diffraction;

- Closer: the $\frac{\cos\theta}{R^2}$ term dominates $\to$ Fresnel diffraction.

**Example: diffraction by a circular hole**

For a small circular hole of radius $a$, $\vec\rho=\rho\cos\phi\,\vec e_\parallel+\rho\sin\phi\,\vec e_\perp$,

$$
-\vec R=\vec r-\vec\rho,\qquad \vec r\cdot\vec e_z=r\cos\theta_3,\qquad \vec r\cdot\vec e_\parallel=r\sin\theta_3 .
$$

![Figure 30](/posts/electrodynamics-note/fig_30.png)

$$
R=(r^2+\rho^2-2\vec r\cdot\vec\rho)^{1/2}=\big[r^2+\rho^2-2r\rho\cos\phi\sin\theta_3\big]^{1/2}
$$

$$
\cos\theta=\frac{-\vec R\cdot\vec e_z}{R}=\frac{r\cos\theta_3}{R}=\frac{r\cos\theta_3}{[r^2+\rho^2-2r\rho\cos\phi\sin\theta_3]^{1/2}}
$$

$$
R=r\Big[1+\frac{\rho^2}{r^2}-\frac{2\rho}{r}\cos\phi\sin\theta_3\Big]^{1/2}\ \overset{\rho\ll r}{=}\ r-\rho\cos\phi\sin\theta_3+\cdots
$$

$$
\cos\theta=\cos\theta_3\Big[1+\frac\rho r\cos\phi\sin\theta_3+\cdots\Big]
$$

Therefore

![Figure 309](/posts/electrodynamics-note/fig_309.png)

*Labels: 孔 = hole.*

$$
J_0(z)=\frac{1}{2\pi}\int_0^{2\pi}d\phi\,e^{iz\cos\phi},\qquad \frac{d}{dz}\big(zJ_1(z)\big)=zJ_0(z)
$$

Hence

![Figure 310](/posts/electrodynamics-note/fig_310.png)
## Chap.2　The Electromagnetic Field of Electrostatics and Steady Currents

**The electrostatic potential and its differential equation**

$$
\nabla\cdot\vec D=\rho_f,\qquad \nabla\cdot\vec B=0,\qquad \nabla\times\vec E=-\frac{\partial\vec B}{\partial t},\qquad \nabla\times\vec H=\vec j_c+\frac{\partial\vec D}{\partial t}
$$

A static electromagnetic field satisfies $\dfrac{\partial\vec E}{\partial t}=0$, $\dfrac{\partial\vec B}{\partial t}=0$ (the $\frac{\partial\vec B}{\partial t}$ and $\frac{\partial\vec D}{\partial t}$ terms drop out), so that

$$
\left\{\begin{aligned}\nabla\cdot\vec D&=\rho_f\\ \nabla\times\vec E&=0\end{aligned}\right. \qquad \left\{\begin{aligned}\nabla\cdot\vec B&=0\\ \nabla\times\vec H&=\vec j_c\end{aligned}\right.
$$

The electrostatic field and the magnetostatic field are decoupled, so they can be discussed and treated separately.

**Electrostatic field**

$$
\left\{\begin{aligned}\nabla\cdot\vec D&=\rho_f\\ \nabla\times\vec E&=0\end{aligned}\right. \qquad\text{plus the constitutive equations}\quad \left\{\begin{aligned}\vec D&=\varepsilon\vec E\\ \vec j&=\rho\vec E\end{aligned}\right.
$$

Boundary conditions

$$
\left\{\begin{aligned}\vec n\cdot(\vec D_2-\vec D_1)&=\sigma_f\\ \vec n\times(\vec E_2-\vec E_1)&=0\end{aligned}\right.\qquad \vec n:\ 1\to2
$$

$$
\oint d\vec l\cdot\vec E=\int d\vec S\cdot(\nabla\times\vec E)=0,\qquad\text{then}\ \int_1^2d\vec l\cdot\vec E\ \text{is path-independent}.
$$

**The potential function**

$$
\varphi_2-\varphi_1=-\int_1^2d\vec l\cdot\vec E\quad\Longleftrightarrow\quad\vec E=-\nabla\varphi
$$

An irrotational field $=$ the gradient of a scalar field.

Set $\varphi|_\infty=0$; then $\varphi_1=\int_1^\infty d\vec l\cdot\vec E=\int_1^\infty d\vec l\cdot\vec F_{\text{unit charge}}$.

$\varphi(\vec r)$: the work done in moving a unit positive charge from $\vec r$ to $\infty$; $\vec E=-\nabla\varphi$.

**The form of the potential** (a local equation resulting from the inverse-square law):

![Figure 311](/posts/electrodynamics-note/fig_311.png)

*Labels: 边界） = boundary), 电偶极层密度） = dipole-layer density).*

![Figure 31](/posts/electrodynamics-note/fig_31.png)

In general there is no dipole layer, so the **potential is continuous**.

**The no-extremum theorem**

> In a uniform medium, the electrostatic potential at any point of a charge-free region cannot attain a maximum or a minimum.

If this failed, there would be a point where $\varphi$, and hence a charge there, a contradiction.

![Figure 32](/posts/electrodynamics-note/fig_32.png)

---

## Part.6　General Methods for Static and Steady Fields

As I kept writing, it hit me that the electrodynamics exam is coming up soon. Haha, I've given up and am lying flat now, haha😄

Anyway, this time it's the general methods for static and steady fields: how to solve the Laplace equation rigorously with mathematical-physics methods, how to make the most of such solutions to solve as many problems as possible, and also some topics such as the method of images and the Green function method.

Good luck on the finals TAT

For a uniform linear medium, the potential satisfies $\nabla^2\varphi=-\rho_f/\varepsilon=-\rho_f/\varepsilon_0\varepsilon_r$. Compared with vacuum, $\nabla^2\varphi=-\rho/\varepsilon_0$, we get

$$
\rho=\rho_f+\rho',\qquad \rho'=\Big(\frac{1}{\varepsilon_r}-1\Big)\rho_f .
$$

Polarization reduces the **total charge** at the free charges to $\dfrac{1}{\varepsilon_r}$ of its original value.

For an infinite uniform linear medium, the potential satisfies

$$
\nabla^2\varphi=-\frac{\rho_f}{\varepsilon}=-\frac{\rho_f}{\varepsilon_0\varepsilon_r},\qquad \varphi|_{r\to\infty}\to\frac1r ;
$$

Compared with vacuum

$$
\nabla^2\varphi_f=-\frac{\rho_f}{\varepsilon_0},\qquad \varphi_f|_{r\to\infty}\to\frac1r ,
$$

we get $\varphi=\dfrac{\varphi_f}{\varepsilon_r}$, and $\vec E=\dfrac{\vec E_f}{\varepsilon_r}$ is the solution.

## Conformal Mapping

$w=f(z)$ satisfies, for all $\forall z$: (1) the stretching is invariant (independent of the choice of chord); (2) the rotation angle is invariant (depending only on the point).

**Geometric meaning of the derivative**: a curve $z_0$ through $C$ $\xrightarrow{\ f\ }$ a curve $w_0=f(z_0)$ through $\Gamma$.

1.  $|f'(z_0)|$ is the stretching coefficient (the ratio of the chord length through $w_0$ to that through $z_0$);

2.  $\arg f'(z_0)$ is the rotation angle.

> **【Conformal mapping】**
>
> **Necessary and sufficient condition**: $f(z)$ is analytic in $D$, and $f'(z)$ is nowhere zero in $D$.
>
> **Properties**:
>
> 1.  A small circle in $D$ remains a circle up to a higher-order infinitesimal;
>
> 2.  The angle between two curves in $D$ is unchanged by the mapping;
>
> 3.  The image of any region in $D$ is a region;
>
> 4.  At any point in $D$, $f(z)$ can attain neither a maximum nor a minimum;
>
> 5.  $D$ is univalent at any point in $f(z)$.

**The 2D Laplace equation**

$$
\nabla^2\varphi=\frac{\partial^2\varphi}{\partial x^2}+\frac{\partial^2\varphi}{\partial y^2}=-\frac{\rho}{\varepsilon_0}
$$

$z=x+iy$, $w=f(z)=\xi+i\eta$ is the transformation used.

$$
\text{analytic}\ \Leftrightarrow\ \frac{\partial\xi}{\partial x}=\frac{\partial\eta}{\partial y},\qquad \frac{\partial\xi}{\partial y}=-\frac{\partial\eta}{\partial x}
$$

![Figure 312](/posts/electrodynamics-note/fig_312.png)

Then

![Figure 313](/posts/electrodynamics-note/fig_313.png)

![Figure 314](/posts/electrodynamics-note/fig_314.png)

Using

![Figure 315](/posts/electrodynamics-note/fig_315.png)

we get

$$
\frac{\partial^2\varphi}{\partial\xi^2}+\frac{\partial^2\varphi}{\partial\eta^2}=-\frac{\rho}{|f'(z)|^2\varepsilon_0}=-\frac{\rho}{|f'(f^{-1}(w))|^2\varepsilon_0}\qquad\text{new Laplace Eq.}
$$

**Example: a conducting wedge**

$$
w=\xi+i\eta=(x+iy)^{\pi/\beta}=r^{\frac\pi\beta}e^{i\frac\pi\beta\theta}
$$

![Figure 33](/posts/electrodynamics-note/fig_33.png)

$$
\begin{aligned} \varphi&=V_0-E_0\eta=V_0-E_0\,\mathrm{Im}(x+iy)^{\frac\pi\beta}=V_0-E_0r^{\frac\pi\beta}\sin\Big(\frac\pi\beta\theta\Big),\qquad \vec E=E_0\vec e_\eta \end{aligned}
$$

**Example: an eccentric conducting cylinder**

$$
w=\xi+i\eta=\frac{az+b}{cz+d}
$$

![Figure 34](/posts/electrodynamics-note/fig_34.png)

**The Laplace equation**

1.  No free charge: $\nabla^2\varphi=0$ ($\varphi\neq0$ comes from the boundary);

2.  With free charge: the contribution to the potential is $\dfrac{1}{4\pi\varepsilon}\displaystyle\int\frac{\rho\,d\tau'}{R}$ (the potential contribution from the boundary charges and the charges outside the region is $\varphi'$).

Then

$$
\varphi=\frac{1}{4\pi\varepsilon}\int d\tau'\,\frac{\rho}{R}+\varphi' ,
$$

$$
\nabla^2\varphi'=\nabla^2\Big[\varphi-\frac{1}{4\pi\varepsilon}\int d\tau'\,\frac{\rho}{R}\Big]=-\frac{\rho_f}{\varepsilon}-\frac{1}{4\pi\varepsilon}\int d\tau'\,\rho\,\nabla^2\frac1R=0 .
$$

So when there are charges, it suffices to treat the problem as **charge-free** plus $+\dfrac{1}{4\pi\varepsilon}\displaystyle\int d\tau'\,\frac{\rho}{R}$; in every case one needs the **homogeneous Laplace equation**.

## Spherical Coordinates

**Example:**

![Figure 35](/posts/electrodynamics-note/fig_35.png)

![Figure 316](/posts/electrodynamics-note/fig_316.png)

*Labels: 有限 = finite.*

Use the spherical-coordinate Laplace solution that is axially symmetric about the $z$ axis and independent of $\phi$

$$
\varphi(r,\theta)=\sum_n\Big(a_nr^n+\frac{b_n}{r^{n+1}}\Big)P_n(\cos\theta) .
$$

Simplify the form of the solution with the boundary conditions:

![Figure 317](/posts/electrodynamics-note/fig_317.png)

*Labels: 有限 = finite, 即 = i.e.*

The matching conditions $\to$ reduce to equations between the coefficients of each $P_n(\cos\theta)$:

$$
\begin{aligned} &A_0=\frac{B_0}{a}+B', && A_1a=\frac{B_1}{a^2}+B''a,\\ &\varepsilon_rA_1=-2\frac{B_1}{a^3}+B'', && -\frac{B_0}{a^2}=0, \end{aligned}
$$

$$
\left.\begin{aligned} A_na^n&=\frac{B_n}{a^{n+1}}\\ \varepsilon_rnA_na^{n-1}&=-(n+1)\frac{B_n}{a^{n+2}} \end{aligned}\right\}\ n>1, \qquad B''=-E_0,\quad B'=C .
$$

We get

$$
A_0=C;\qquad A_1=\frac{-3E_0}{\varepsilon_r+2};\qquad B_1=\frac{\varepsilon_r-1}{\varepsilon_r+2}E_0a^3;\qquad A_n=B_n=0 .
$$

Hence

$$
\varphi_1=C-\frac{3\vec E_0\cdot\vec r}{\varepsilon_r+2},\qquad \varphi_2=C+\frac{\varepsilon_r-1}{\varepsilon_r+2}a^3\frac{\vec E_0\cdot\vec r}{r^3}-\vec E_0\cdot\vec r .
$$

## Cylindrical Coordinates, Example 1

![Figure 36](/posts/electrodynamics-note/fig_36.png)

$$
\varphi=\underbrace{\varphi_0}_{\text{line charge}}+\underbrace{\varphi_1}_{\text{charge-free Laplace solution}}
$$

$$
\begin{aligned} \varphi_0&=-2k_1\eta\ln|\vec r-\vec r_0|+C=2k_1\eta\sum_{n=1}^{\infty}\frac1n\Big(\frac{r_<}{r_>}\Big)^n\cos n\theta-2k_1\eta\ln r_>+C \end{aligned}
$$

$$
\nabla^2\varphi_1=0\ \to\ \varphi_1(r,\theta)=A_0\ln r+B_0+\sum_{n=1}^{\infty}B_nr^{-n}\cos(n\theta+\alpha_n)
$$

By the symmetry $\varphi(r,\theta)=\varphi(r,-\theta)$, $\to\alpha_n=0$.

$$
\varphi(a,\theta)=\text{const},\qquad -a\int_0^{2\pi}d\theta\,\frac{\partial\varphi}{\partial r}\Big|_{r=a}=\frac{\eta'}{\varepsilon}\quad\text{(Gauss's law, induced line charge density)}
$$

$$
C+2k_1\eta\sum_{n=1}^{\infty}\frac1n\Big(\frac{a}{r_0}\Big)^n\cos n\theta-2k_1\eta\ln r_0+A_0\ln a+B_0+\sum_{n=1}^{\infty}B_na^{-n}\cos n\theta=\text{const}
$$

$$
\int_0^{2\pi}d\theta\Big[2k_1\eta\sum_{n=1}^{\infty}\Big(\frac{a}{r_0}\Big)^{n-1}\frac{1}{r_0}\cos n\theta+\frac{A_0}{a}-\sum_{n=1}^{\infty}nB_na^{-n-1}\cos n\theta\Big]=-\frac{\eta'}{a\varepsilon_0}
$$

$$
\hookrightarrow\ 2k_1\eta\Big(\frac{a}{r_0}\Big)^n\frac1n+B_na^{-n}=0;\qquad B_n=-2k_1\eta\Big(\frac{a}{r_0}\Big)^n\frac{a^n}{n},\qquad 2\pi\frac{A_0}{a}=-\frac{\eta'}{a\varepsilon_0}
$$

Solving gives

![Figure 318](/posts/electrodynamics-note/fig_318.png)

*Labels: 电像 = image charge.*

## Spherical Coordinates, Example 2　Potential of a Charged Ring

![Figure 37](/posts/electrodynamics-note/fig_37.png)

**A special case: on the $z$ axis**. The distance to the field point on the $z$ axis is $R=|z\vec e_z-\vec c\,|$; use the generating function

$$
\frac1R=\sum_{n=0}^{\infty}\frac{r_<^n}{r_>^{n+1}}P_n(\cos\gamma),
$$

$\gamma$: the angle the ring subtends at the $z$ axis; $r_<=\min(z,c)$, $r_>=\max(z,c)$.

$$
\varphi(z,0)=\oint_{\text{ring}}dl\,\frac{k_1\frac{q}{2\pi a}}{R}=\frac{k_1q}{R}=k_1q\sum_{n=0}^{\infty}\frac{r_<^n}{r_>^{n+1}}P_n(\cos\gamma)
$$

Away from the ring in general: $\nabla^2\varphi=0$; $\varphi|_{r=0}$ is finite, and $\varphi|_{r\to\infty}$ is the natural boundary condition. Combining with the boundary conditions:

$$
\varphi(r,\theta)=\begin{cases}\displaystyle\sum_{n=0}^{\infty}\frac{B_n}{r^{n+1}}P_n(\cos\theta) & r>c\\[2ex] \displaystyle\sum_{n=0}^{\infty}A_nr^nP_n(\cos\theta) & r< c\end{cases}
$$

One can fix the coefficients with the potential on the $z$ axis: $P_n(1)=1$,

$$
B_n=k_1qc^nP_n(\cos\gamma),\qquad A_n=k_1q\frac{1}{c^{n+1}}P_n(\cos\gamma).
$$

Hence

$$
\varphi(r,\theta)=k_1q\sum_{n=0}^{\infty}\frac{r_<^n}{r_>^{n+1}}P_n(\cos\gamma)P_n(\cos\theta).
$$

The potential in a general region can also be computed by integration:

$$
\varphi(r,\theta)=\oint_{\text{ring}}dl\,\frac{k_1(\frac{q}{2\pi a})}{R},
$$

so that

$$
\varphi(r,\theta)=\frac{k_1qa}{2\pi a}\int_\phi^{\phi+2\pi}d\phi_0\,\frac{1}{\sqrt{r^2+a^2-2ra\sin\theta\cos(\phi_0-\phi)}} .
$$

Let $\phi_0-\phi=2\alpha+\pi$, $\cos(\phi_0-\phi)=-\cos(2\alpha)=2\sin^2\alpha-1$, $d\phi_0=2d\alpha$; then

![Figure 319](/posts/electrodynamics-note/fig_319.png)

*Labels: 第一类完全椭圆积分 = complete elliptic integral of the first kind.*

## Cylindrical Coordinates, Example 2

**Grounded conducting wedge**, $0\le\theta\le\beta$:

$$
\varphi(r,\theta)=A_0\ln r+B_0\theta+C_0+\sum_\nu(A_\nu r^\nu+B_\nu r^{-\nu})\cos(\nu\theta+\alpha_\nu)
$$

$$
\varphi(r,0)=\varphi(r,\beta)=0\ \Rightarrow\ \cos\alpha_\nu=\cos(\nu\beta+\alpha_\nu)=0
$$

$\varphi(0,\theta)=0\ \Rightarrow\ B_\nu=0$, $A_0=B_0=C_0=0$, so that

$$
\varphi(r,\theta)=\sum_{n=1}^{\infty}a_nr^{\frac{n\pi}{\beta}}\sin\Big(\frac{n\pi}{\beta}\theta\Big)
$$

$a_n$ is fixed by the boundary conditions far from $r=0$.

If $a_1\neq0$ $\Rightarrow$ $\varphi(r,\theta)\xrightarrow{r\to0}a_1r^{\frac\pi\beta}\sin\big(\frac\pi\beta\theta\big)$ (in general the lowest-order term is the $a_1$ term),

![Figure 320](/posts/electrodynamics-note/fig_320.png)

$$
\sigma(r)\ \overset{r\to0}{=\!=}\ \pm\varepsilon_0E_\theta(r,0\text{ or }\beta)=\frac{\pi\varepsilon_0a_1}{\beta}r^{\frac\pi\beta-1}
$$

so near the apex of the wedge, the surface charge density varies as the power $r^\alpha$:

![Figure 38](/posts/electrodynamics-note/fig_38.png)

Therefore when $\beta>\pi$ forms a sharp corner, the surface charge at the corner diverges, and the sharper the corner, the larger it is.

## Spherical Coordinates, Example 3

**Grounded conducting wedge (3D)**, a cone, $0\le\theta\le\beta$.

General solution

$$
\varphi(r,\theta)=\sum_\nu\Big(a_\nu r^\nu+\frac{b_\nu}{r^{\nu+1}}\Big)P_\nu(\cos\theta)
$$

Boundary conditions: $\varphi(r,\beta)=0\ \Rightarrow\ P_\nu(\cos\beta)=0$; $\varphi(0,\theta)$ is finite $\Rightarrow b_\nu=0$. Hence

$$
\varphi(r,\theta)=\sum_{n=1}^{\infty}a_nr^{\nu_n}P_{\nu_n}(\cos\theta)\ \overset{\text{if }a_1\neq0}{\Longrightarrow}\ \varphi(r,\theta)\overset{r\to0}{=}a_1r^{\nu_1}P_{\nu_1}(\cos\theta)
$$

The electric field at $r\to0$

![Figure 321](/posts/electrodynamics-note/fig_321.png)

The surface charge at $r\to0$

$$
\sigma(r)=-\varepsilon_0E_\theta=-a_1\varepsilon_0r^{\nu_1-1}\sin\beta\,P'_{\nu_1}(\cos\beta)
$$

$$
\nu_1=\begin{cases}>1 & 0\le\beta<\frac\pi2\\ 1 & \beta=\frac\pi2\\ <1 & \pi>\beta>\frac\pi2\end{cases}
$$

## The Uniqueness Theorem of Electrostatics

An electrostatic problem is completely described by $\varphi$.

![Figure 39](/posts/electrodynamics-note/fig_39.png)

The region $\tau$ is bounded by the outer boundary $S_0$ and the inner boundaries $S_1,S_2,\cdots$; the permittivity in $\tau$ is **piecewise continuous**, in $\tau$ the distribution of $\rho_f$ is known, and one of the following conditions holds:

1.  $\varphi|_{S_i}$ is known (boundary condition of the first kind);

2.  $\dfrac{\partial\varphi}{\partial n}\Big|_{S_i}=-E_n|_{S_i}$ is known (boundary condition of the second kind);

3.  $\varphi|_{S_i}$ is known on part of the boundary and $\dfrac{\partial\varphi}{\partial n}\Big|_{S_i}$ on the rest.

If $S_0$ is at infinity, then adopt the natural boundary condition at infinity, $\varphi|_{r\to\infty}\to\frac1r$ or $E|_{r\to\infty}\to\frac{1}{r^2}$.

> **【Uniqueness theorem】**
>
> Then the **electric field** in $\tau$ determined by the electrostatic differential equations and their boundary conditions is **unique**.

![Figure 40](/posts/electrodynamics-note/fig_40.png)

![Figure 322](/posts/electrodynamics-note/fig_322.png)

That is, $\varphi_1'$ and $\varphi_1''$ satisfy the same equation. Conditions

![Figure 323](/posts/electrodynamics-note/fig_323.png)

*Labels: 已知 = known.*

We want to prove that $(\varphi_1'\,|\,\varphi_2')$ and $(\varphi_1''\,|\,\varphi_2'')$ give the same electric field.

Subtracting the equations gives

![Figure 324](/posts/electrodynamics-note/fig_324.png)

![Figure 325](/posts/electrodynamics-note/fig_325.png)

*Labels: 或 = or.*

$$
\int_{\tau_1}d\tau\,\varepsilon_1|\vec E_1'-\vec E_1''|^2+\int_{\tau_2}d\tau\,\varepsilon_2|\vec E_2'-\vec E_2''|^2\overset{?}{=}0\quad\Longleftrightarrow\quad\vec E_1'=\vec E_1'',\ \ \vec E_2'=\vec E_2''
$$

![Figure 326](/posts/electrodynamics-note/fig_326.png)

*Labels: 边界上为 = on the boundary equals, 边界上相同 = identical on the boundary, 得证 = QED.*

## The Uniqueness Theorem in the Presence of Conductors (a Great Simplification)

**A conductor is an equipotential**: $\varphi_1-\varphi_2=\int_1^2d\vec l\cdot\vec E$; the interior carries no charge, and the **charge sits on the surface**.

Outer surface of the conductor: $E_t=0$, $\vec E_n=\dfrac{\sigma_f}{\varepsilon}\vec n$; $\vec n\times(\vec E_2-\vec E_1)=0$, $\vec n\cdot(\varepsilon_2\vec E_2-\varepsilon_1\vec E_1)=\sigma_f$.

> **【Uniqueness theorem with conductors】**
>
> Suppose some of the inner boundaries $S_1,S_2,\cdots$ are conductor boundaries. If $\tau$ is piecewise continuous, $\varepsilon_i>0$, and in $\tau$ $\rho_f$ and $\sigma_f$ are known, and each conductor boundary satisfies one of (1) and (2): (1) the conductor potential is known; (2) the total charge on the conductor is known,
> then the solution is unique.

**Mathematical proof**: the outer boundary is $S_0$, and the inner boundary $S_1$ is a conductor.

![Figure 41](/posts/electrodynamics-note/fig_41.png)

Again suppose there are two solutions $\varphi'$ and $\varphi''$:

![Figure 327](/posts/electrodynamics-note/fig_327.png)

*Labels: 或 = or, 常数 = const.*

The boundary condition on $S_0$ is the same as before. Then

$$
\nabla\cdot\big[\varepsilon\nabla(\varphi'-\varphi'')\big]=0,\qquad \oint_{S_1}dS\,\varepsilon\frac{\partial}{\partial n}(\varphi'-\varphi'')=0\quad\text{or}\quad(\varphi'-\varphi'')|_{S_1}=0
$$

![Figure 328](/posts/electrodynamics-note/fig_328.png)

**Example:** electrostatic shielding.

**Example:** the potential distribution produced by an isolated conductor is proportional to its total charge.

$$
\nabla\cdot(\varepsilon\nabla\varphi)=0,\qquad \oint_\tau d\vec S\cdot\varepsilon\nabla\varphi=Q
$$

$Q\to\lambda Q$:

$$
\nabla\cdot(\varepsilon\nabla\lambda\varphi)=0,\qquad \oint_\tau d\vec S\cdot\varepsilon\nabla\lambda\varphi=\lambda Q
$$

Then by the uniqueness Thm, $\lambda\varphi$ is the unique solution under the condition $\lambda Q$.

**Example:** for a system made of conductors, the total charge on the $i$-th conductor is $q_i$; there may be a medium outside the conductors, but no free charge. One can show that the potential at any point $\vec r$ of space depends **linearly and homogeneously** on $q_i$:

$$
\varphi(\vec r,q_1,\cdots,q_n)=\sum_{i=1}^{n}p_i(\vec r)q_i\qquad\text{($p_i(\vec r)$ is independent of $q_i$)}
$$

Let the potential on the $i$-th conductor be $\varphi_i$; then $\varphi_i=\sum_{j=1}^{n}p_{ij}q_j$; inverting gives $q_i=\sum_{j=1}^{n}c_{ij}\varphi_j$.

- $p_{ij}$: the **potential coefficients**: conductor $j$ carries unit charge and the others are uncharged, and one takes the potential of conductor $i$;

- $c_{ij}$: the **capacitance coefficients**.

Let $c_j(\vec r)=\sum_ip_i(\vec r)c_{ij}$; then

$$
\varphi(\vec r)=\sum_ip_i(\vec r)q_i=\sum_{ij}p_i(\vec r)c_{ij}\varphi_j=\sum_jc_j(\vec r)\varphi_j .
$$

For a system made of two charge distributions in vacuum, $\rho=\rho_1+\rho_2$,

$$
W=W_1+W_2+W_{\text{int}} .
$$

split $W=\dfrac{1}{8\pi\varepsilon_0}\displaystyle\int d\tau\,d\tau'\,\frac{\rho_f(\vec r)\rho_f(\vec r\,{}')}{R}$ into the three parts above:

![Figure 329](/posts/electrodynamics-note/fig_329.png)

$$
W_{\text{int}}=\int d\tau\,\rho\varphi\quad\text{(energy of a point charge in an external field: }q\varphi\text{)}
$$

$$
\text{e.g.}\ W_{\text{int}}=\int d\tau\,\rho_1\varphi_2,\quad \varphi_2=\frac{1}{4\pi\varepsilon_0}\int d\tau'\,\frac{\rho_2(\vec r\,{}')}{R}
$$

The electrostatic potential energy is a **phenomenological expression** of the field energy (a phenomenological external field).

This is general, that is, $W_{\text{tot}}\overset{\text{in general}}{\neq}W_1+W_2$.

- Newton's 0st Thm: $m_{\text{tot}}=m_1+m_2$. Using $E=mc^2$, Newton's 0th Thm is wrong, and $W_{\text{int}}\overset{\text{in general}}{<}0$.

- The more microscopic the scale, the more important $W_{\text{int}}$ becomes.

## Thomson Thm

> **【Thomson's theorem】**
>
> Charge distributed statically on ungrounded conductors always makes the electrostatic energy a minimum.

Suppose another distribution made the electrostatic energy minimal: the present distribution $\to$ the new distribution causes a change of the charge on the conductors (for an insulator, the charge cannot change).

**Change of the electric energy**

![Figure 330](/posts/electrodynamics-note/fig_330.png)

*Labels: 导体外 = outside the conductor.*

![Figure 42](/posts/electrodynamics-note/fig_42.png)

![Figure 331](/posts/electrodynamics-note/fig_331.png)

*Labels: 导体外 = outside the conductor, 导体内表面 = inner surface of the conductor, 导体外表面 = outer surface of the conductor, 导体内外 = inside and outside the conductor.*

(The total charge is unchanged; there is no charge outside the conductors, or the charge distribution there is unchanged.)

Hence

$$
\Delta W=\frac12\int d\tau\,\varepsilon\Delta\vec E\cdot\Delta\vec E\geq0 .
$$

Conversely, for a given potential distribution $\varphi(\vec r)$, if some charge distribution $\rho$ s.t. the electrostatic energy is minimal, this amounts to a **constrained variational problem**:

![Figure 332](/posts/electrodynamics-note/fig_332.png)

*Labels: 导体 = conductor, 导体带电不变 = conductor charge unchanged, 静电能极值 = electrostatic energy extremum, 导体外 = outside the conductor, 导体外电荷分布不变 = charge distribution outside the conductor unchanged.*

Introduce Lagrangian multipliers $\varphi_i$ ($\leftarrow$ has the physical meaning of the conductor potential):

$$
\sum_{\text{conductor }i}\int_{\text{conductor }i}d\tau\,\varphi\delta\rho=0
$$

## The Electric Field of Steady Currents

$$
\nabla\cdot\vec D=\rho_f,\qquad \nabla\times\vec E=0,\qquad \vec D=\varepsilon\vec E,\qquad \vec j_c=\gamma\vec E
$$

For steady currents, $\dfrac{\partial\vec j_c}{\partial t}=0$ (a conduction current distribution that does not change in time).

**Steady-state system**: energy input from outside $\longrightarrow$ field energy $\longrightarrow$ electron kinetic energy $\longrightarrow$ lattice thermal energy.

**Joule's law, heating power**:

$$
W=\frac{Q\,\Delta\varphi}{\Delta t\,\Delta\tau}=\frac{j_c\,\Delta t\,\Delta S\cdot\delta l\,E}{\Delta t\,\Delta S\,\delta l}=\vec j_c\cdot\vec E=\frac{j_c^2}{\gamma}
$$

($Q=j_c\Delta t\Delta S$, $\Delta\varphi=\delta l\,E$)

![Figure 43](/posts/electrodynamics-note/fig_43.png)

Introduce a **non-electrostatic force** and the corresponding equivalent electric field $\vec E'=\vec F_{\text{non-es}}/q$ **(a non-electrostatic force can also do work on charges)**.

**Modified Ohm's Thm**: $\vec j_c=\gamma(\vec E+\vec E')$.

**Electromotive force**

![Figure 333](/posts/electrodynamics-note/fig_333.png)

*Labels: 非 = non-.*

**Field equations**: $\vec j$ and $\vec E'$ do not change in time $\Rightarrow$ $\vec E$ does not change in time.

$$
\nabla\cdot\vec D=\rho_f,\qquad \nabla\times\vec E=0,\qquad \frac{\partial\rho_f}{\partial t}+\nabla\cdot\vec j_c=0,\qquad \vec j_c=\gamma(\vec E+\vec E')
$$

$$
\frac{\partial\rho_f}{\partial t}=0\ \to\ \nabla\cdot\vec j_c=0\ \to\ \nabla\cdot(\gamma\vec E)=-\nabla\cdot(\gamma\vec E');\qquad \nabla\times\vec E=0,\qquad \nabla\cdot(\varepsilon\vec E)=\rho_f
$$

$\gamma$ corresponds to $\varepsilon$, and $-\nabla\cdot(\gamma\vec E')$ corresponds to $\rho_f$.

**Electrodes $A$ and $B$ placed in conducting media $\gamma_1$ and $\gamma_2$**

![Figure 44](/posts/electrodynamics-note/fig_44.png)

$$
\begin{aligned} &\nabla\times\vec E_1=0, && \nabla\times\vec E_2=0, && \gamma_1E_{1n}=\gamma_2E_{2n}\ \ \text{(current continuity)}\\ &\nabla\cdot(\gamma_1\vec E_1)=0, && \nabla\cdot(\gamma_2\vec E_2)=0, && E_{1t}=E_{2t} \end{aligned}
$$

Away from the electrodes $\vec E'=0$, and $\gamma_1$, $\gamma_2$ play the role of $\varepsilon$, $\vec E=-\nabla\varphi$:

$$
\nabla^2\varphi_1=0,\qquad \nabla^2\varphi_2=0,\qquad \gamma_1\frac{\partial\varphi_1}{\partial n}=\gamma_2\frac{\partial\varphi_2}{\partial n},\qquad \varphi_1|_{\text{boundary}}=\varphi_2|_{\text{boundary}}
$$

Add the properties of the electrodes $A$ and $B$ and the natural boundary condition at infinity; the electrodes are ideal conductors $\gamma=\infty$:

$$
\vec j_c=\gamma\vec E\ (\vec E'=0)\ \to\ \vec E=0,\qquad\text{the electrodes are {equipotential}}.
$$

$$
\text{boundary conditions}\ \left\{\begin{aligned}\varphi_A-\varphi_B&=V\\ Q_A&=-Q_B\end{aligned}\right.\qquad \varphi_B=0,\quad\varphi_A=V
$$

Adding the natural boundary condition at infinity $\varphi|_\infty\to\frac1r$, the system of equations has a **unique solution**.

$$
\rho_f=\nabla\cdot\vec D=\nabla\cdot(\varepsilon\vec E),\qquad \sigma_f=D_{2n}-D_{1n},\qquad \sigma=\varepsilon_0(E_{2n}-E_{1n})
$$

If the medium is uniform, $\gamma$ and $\varepsilon$ are constants, and then $\rho_f=0$.

## 2.6　Green Function

**General case**

Given, in $V$, the charge distribution $\rho$ and

$$
\left\{\begin{array}{l}V\text{ boundary }S\text{: }\varphi_S\\[0.5ex] \text{normal field component at the boundary }\dfrac{\partial\varphi}{\partial n}\Big|_S\\[1ex] \text{or the natural boundary condition at infinity}\end{array}\right.\quad\text{one of these boundary conditions}
$$

find the potential at every point in $V$:

![Figure 334](/posts/electrodynamics-note/fig_334.png)

*Labels: 边条件 = boundary condition, 化为齐次方程 = reduce to a homogeneous equation, 解方程 = solve the equation, 满足边条件 = satisfying the boundary condition, 整体边值问题 = overall boundary-value problem.*

$$
\xrightarrow[\text{reduce to a point-source boundary-value problem}]{\text{Green function}} \left\{\begin{array}{l}\nabla'^2G(\vec r\,{}',\vec r)=-\dfrac{1}{\varepsilon_0}\delta(\vec r\,{}'-\vec r)\quad\text{(potential of a point charge)}\\[1ex] G\text{ with the corresponding boundary condition}\end{array}\right.
$$

The potential of a point charge can be found by the method of images and similar methods.

![Figure 335](/posts/electrodynamics-note/fig_335.png)

(The third step uses $\nabla'\cdot\big((\nabla'\varphi)G\big)=(\nabla'\varphi)\cdot\nabla'G+\nabla'^2\varphi\,G$.)

**Boundary-value problem of the first kind**: $\varphi|_{\vec r\in S}$ is known; take the boundary condition corresponding to $G$ as $G(\vec r\,{}',\vec r)|_{\vec r\,{}'\in S}=0$,

![Figure 336](/posts/electrodynamics-note/fig_336.png)

![Figure 337](/posts/electrodynamics-note/fig_337.png)

*Labels: 边界值已知 = boundary values known, 方程 = equation, 可得 = we obtain.*

**Boundary-value problem of the second kind**: $\dfrac{\partial\varphi}{\partial n}\Big|_S$ is known; take

$$
\frac{\partial G(\vec r\,{}',\vec r)}{\partial n}\Big|_{\vec r\in S}=c,\qquad 1=-\varepsilon_0cS_V\quad\text{(}S_V\text{: surface area)}
$$

(It cannot be taken to be 0, since this is the charge of the point source; only this choice is self-consistent.) Then

![Figure 338](/posts/electrodynamics-note/fig_338.png)

*Labels: 这一项虽有贡献，但积分后为常数 = this term contributes, but integrates to a constant.*

**Mixed boundary conditions of the first and second kinds**: $S=S_1+S_2$, with $\varphi|_{S_1}$ and $\dfrac{\partial\varphi}{\partial n}\Big|_{S_2}$ known; correspondingly

$$
G(\vec r\,{}',\vec r)|_{\vec r\,{}'\in S_1}=0,\qquad \frac{\partial G(\vec r\,{}',\vec r)}{\partial n'}\Big|_{\vec r\,{}'\in S_2}=c .
$$

**Unbounded space** ($V$ infinite): $\varphi|_\infty$ satisfies the natural boundary condition at infinity, and $G(\vec r\,{}',\vec r)|_\infty$ satisfies the natural boundary condition at infinity,

$$
\varphi(\vec r)=\int_Vd\tau'\,\rho(\vec r\,{}')G(\vec r\,{}',\vec r).
$$

Here we discuss the **boundary-value problem of the second kind** in particular:

$$
1=\int_Vd\tau'\,\delta(\vec r\,{}'-\vec r)=-\varepsilon_0\int_Vd\tau'\,\nabla'\cdot\big(\nabla'G(\vec r\,{}',\vec r)\big)=-\varepsilon_0\int_VdS'\,\frac{\partial}{\partial n'}G(\vec r\,{}',\vec r)
$$

$$
\frac{\partial G(\vec r\,{}',\vec r)}{\partial n'}\Big|_{\vec r\,{}'\in S}=c\quad\text{(a constant is the simplest choice, but it must also be self-consistent)},\qquad 1=-\varepsilon_0cS_V
$$

**Green functions: examples**

**Green function of unbounded space**

$$
G(\vec r,\vec r\,{}')=\frac{1}{4\pi\varepsilon_0}\frac{1}{|\vec r-\vec r\,{}'|},\qquad\text{hence}\quad \varphi(\vec r)=\frac{1}{4\pi\varepsilon_0}\int d\tau'\,\frac{\rho(\vec r\,{}')}{|\vec r-\vec r\,{}'|}
$$

**Green function for the first-kind boundary-value problem in the upper half-space ($z>0$)** (with $\varphi(x,y,z=0)$ known)

![Figure 45](/posts/electrodynamics-note/fig_45.png)

*Labels: 对 = for, 取为 = taken as.*

$$
G(\vec r,\vec r\,{}')=\frac{1}{4\pi\varepsilon_0}\Big(\frac{1}{|\vec r-\vec r\,{}'|}-\frac{1}{|\vec r-x'\vec e_x-y'\vec e_y+z'\vec e_z|}\Big)
$$

Recall the solution of the first-kind boundary-value problem

$$
\varphi(\vec r)=\int_Vd\tau'\,\rho(\vec r\,{}')G(\vec r\,{}',\vec r)+\varepsilon_0\oint_SdS'\,\varphi(\vec r\,{}')\frac{\partial G(\vec r\,{}',\vec r)}{\partial n}
$$

**($\varphi(\vec r\,{}')$ is actually determined by the known boundary potential distribution.)** Hence

![Figure 339](/posts/electrodynamics-note/fig_339.png)

**First-kind boundary-value problem in the space outside a sphere, $r>r_0$**

First for $G$: $G|_{r=r_0}=0$, and $G|_\infty$ is natural. This is exactly the method of images for a grounded conducting sphere.

$$
G(\vec r,\vec r\,{}')=\frac{1}{4\pi\varepsilon_0}\bigg(\frac{1}{|\vec r-\vec r\,{}'|}-\frac{\frac{r_0}{r'}}{\big|\vec r-\frac{r_0^2}{r'^2}\vec r\,{}'\big|}\bigg)
$$

Hence the solution of the first-kind boundary-value problem is

![Figure 340](/posts/electrodynamics-note/fig_340.png)

## 2.7　Electrostatic Field Energy

![Figure 341](/posts/electrodynamics-note/fig_341.png)

*Labels: 边界项 = boundary term.*

For the electrostatic field: $\varphi|_{r\to\infty}\sim\frac1r$, $D|_{r\to\infty}\sim\frac{1}{r^2}$ $\Rightarrow$ $\oint_\infty d\vec S\cdot\varphi\vec D\to0$. Hence

$$
W=\frac12\int d\tau\,\vec E\cdot\vec D=\frac12\int_\infty d\tau\,\rho_f\varphi=\frac{1}{8\pi}\int d\tau\,d\tau'\,\frac{\rho_f(\vec r\,{}')\rho_f(\vec r)}{\varepsilon R} .
$$

For a charge distribution in vacuum, $\rho(\vec r)=\rho_f(\vec r)$:

> **【Electromagnetic energy in vacuum】**
>
> $$W=\frac{1}{8\pi\varepsilon_0}\int d\tau\,d\tau'\,\frac{\rho_f(\vec r)\rho_f(\vec r\,{}')}{R}$$
>

## The Magnetic Field of Steady Currents

**The vector potential and its equation**

![Figure 342](/posts/electrodynamics-note/fig_342.png)

*Labels: 边条件 = boundary condition.*

For a divergence-free vector field $\vec B$ $\Rightarrow$ $\vec A(\vec r)\equiv\displaystyle\int_0^1d\lambda\,\vec B(\lambda\vec r)\times(\lambda\vec r)$,

![Figure 343](/posts/electrodynamics-note/fig_343.png)

$\vec A$ is not unique; it may differ by a gauge transformation $\vec A'=\vec A+\nabla\chi$. **Coulomb gauge**: $\nabla\cdot\vec A=0$.

$$
\vec B=\nabla\times\vec A\ \Rightarrow\ \nabla\cdot(\nabla\times\vec A)=\nabla\cdot\vec B=0\quad\text{(implying no magnetic monopoles)}
$$

$$
\vec A\big|_{\text{Coulomb}}=\int d\tau'\,\frac{\mu_0\vec j}{4\pi R}\quad\text{(electrostatic and magnetostatic fields)}
$$

**In a uniform medium**

$$
\nabla^2\vec A-\nabla(\nabla\cdot\vec A)=-\nabla\times(\nabla\times\vec A)=-\nabla\times\vec B=-\mu\nabla\times\vec H=-\mu\vec j_c
$$

Coulomb gauge: $\nabla^2\vec A=-\mu\vec j_c$ (Laplace).

**Magnetic field energy of steady currents**

![Figure 344](/posts/electrodynamics-note/fig_344.png)

*Labels: 边界项 = boundary term.*

Hence

$$
W=\frac12\int_\infty d\tau\,\vec A\cdot\vec j_c=\frac{\mu_0}{8\pi}\int_\infty d\tau\,d\tau'\,\frac{\vec j_c(\vec r)\cdot\vec j(\vec r\,{}')}{R} .
$$

Polarization, **effective photon mass**, **multipole expansion**　(closely related to the discussion)

For currents in vacuum

$$
W=\frac{\mu_0}{8\pi}\int_\infty d\tau\,d\tau'\,\frac{\vec j_c(\vec r)\cdot\vec j_c(\vec r\,{}')}{R} .
$$

Similarly, split the current distribution in vacuum into two parts: $\vec j=\vec j_1+\vec j_2$, $W=W_1+W_2+W_3$,

$$
W_i=\frac12\frac{\mu_0}{4\pi}\int_\infty\frac{d\tau\,d\tau'\,\vec j_i(\vec r)\cdot\vec j_i(\vec r\,{}')}{R},\qquad W_3=\frac{\mu_0}{4\pi}\int_\infty\frac{d\tau\,d\tau'\,\vec j_1\cdot\vec j_2}{R}
$$

Formally regard $\vec j_1$ as an external field $\to$ $W=\int d\tau\,\vec j\cdot\vec A_{\text{external}}$.

**General method for magnetic problems**: with no conduction current and **no remanent magnetization**, just make an analogy with the electric field:

$$
\vec H\leftrightarrow\vec E,\qquad \vec B\leftrightarrow\vec D,\qquad \mu\leftrightarrow\varepsilon\qquad\text{(Laplace, separation of variables)}
$$

Correspondingly one can construct the magnetic scalar potential $\varphi_m$: $-\nabla\varphi_m=\vec H$.

**No conduction current but with remanent magnetization**

$$
\text{inside the medium}\ \left\{\begin{aligned}\nabla\times\vec H_1&=0\\ \nabla\cdot\vec B_1&=0\end{aligned}\right.\qquad \text{outside the medium}\ \left\{\begin{aligned}\nabla\times\vec H_2&=0\\ \nabla\cdot\vec B_2&=0\end{aligned}\right.
$$

$$
\text{on the boundary}\ \left\{\begin{aligned}H_{1t}&=H_{2t}\\ B_{1n}&=B_{2n}\end{aligned}\right.\qquad \text{constitutive equations}\ \left\{\begin{aligned}\vec B_2&=\mu_0\vec H_2\\ \vec B_1&=\mu_1\vec H_1+\mu_0\vec M_0\end{aligned}\right.
$$

Since there is no conduction current, we still have $\nabla^2\varphi_m=0$. Rewrite the above equations in terms of $\vec H$:

![Figure 345](/posts/electrodynamics-note/fig_345.png)

Compare

![Figure 346](/posts/electrodynamics-note/fig_346.png)

Then the remanent magnetization can simply be regarded as a "free charge":

$$
\rho_f=-\nabla\cdot(\mu_0\vec M_0),\qquad \sigma_f=\mu_0M_{0n} .
$$

**A permanent magnet $\mu=\mu_0$**: this corresponds to $\varepsilon=\varepsilon_0$ with no medium, so there is no polarization charge, and the field is produced entirely by $\rho_f$ and $\sigma_f$:

$$
\vec E=\int d\tau'\,\frac{\rho_f\vec R}{4\pi\varepsilon_0R^3}+\int dS'\,\frac{\sigma_f\vec R}{4\pi\varepsilon_0R^3}
$$

Correspondingly

$$
\vec H=-\int d\tau'\,\frac{\nabla'\cdot(\mu_0\vec M_0)\vec R}{4\pi\mu_0R^3}+\int dS\,\frac{\mu_0M_{0n}\vec R}{4\pi\mu_0R^3} .
$$

For a **non-permanent magnet**, polarization charges (magnetic charges) would contribute to $\vec H$, but it receives contributions from free charges only.

**With conduction current**

![Figure 347](/posts/electrodynamics-note/fig_347.png)

Find a way to turn it into a problem without conduction current:

$$
\vec B_0=\int d\tau'\,\frac{\mu_0\vec j_c\times\vec R}{4\pi R^3}+\int dS'\,\frac{\mu_0\vec i_c\times\vec R}{4\pi R^3}
$$

$$
\nabla\cdot\vec B_0=0,\qquad \nabla\times\vec B_0=\mu_0\vec j,\qquad \vec n\times(\vec B_{02}-\vec B_{01})=\mu_0\vec i_c,\qquad \vec n\cdot(\vec B_{02}-\vec B_{01})=0
$$

---

## Part.7　The Liénard–Wiechert Potentials, Electromagnetic Mass and Radiation Damping, and Scattering, Dispersion and Absorption of Electromagnetic Waves

Tomorrow night is THU's electrodynamics night~ Woohoo~ I'm too fried to move 😅

My notes for the four big courses are more or less wrapped up as well, and from now on I'll keep working hard (slacking off) as usual.

Let

$$
\vec H=\frac{1}{\mu_0}\vec B_0+\vec H',\qquad \vec B=\mu\vec H=\frac{\mu}{\mu_0}\vec B_0+\mu\vec H' .
$$

Then the equations satisfied by $\vec H'$ are

![Figure 348](/posts/electrodynamics-note/fig_348.png)

Then

$$
\vec H'\sim\vec E,\qquad \mu\sim\varepsilon,\qquad -(\nabla\mu)\cdot\frac{\vec B_0}{\mu_0}\sim\rho_f,\qquad \frac{\mu_1-\mu_2}{\mu_0}\vec n\cdot\vec B_0\sim\sigma_f .
$$

## The Magnetic Image Method

![Figure 46](/posts/electrodynamics-note/fig_46.png)

![Figure 349](/posts/electrodynamics-note/fig_349.png)

Part of the magnetization current is attached to $\vec j_c$, turning it into $\mu_r\vec j_c$; the other part is $\vec i\,{}'$ on the interface between the media.

- $\mu_r\vec j_c$ produces the magnetic induction $\vec B_0$;

- $\vec i\,{}'$ produces the magnetic induction $\vec B_{10}$ and $\vec B_{20}$ in media 1 and 2, respectively.

Hence $\vec B_1=\vec B_0+\vec B_{10}$, $\vec B_2=\vec B_0+\vec B_{20}$.

The effect of $\vec i\,{}'$ is represented by $\vec j\,{}'$ and $\vec j\,{}''$ in the regions that are not being solved: $\vec i\,{}'$ will produce a symmetric field, so $\vec j\,{}'$ is at the same position as $\vec j_c$, and $\vec j\,{}''$ sits at the mirror-image position of $\vec j_c$ in medium 2.

![Figure 350](/posts/electrodynamics-note/fig_350.png)

($\mu_{1r}$ already takes the surrounding magnetization charges into account.)

**Determine the image current from the boundary conditions**: $\vec R_1=(-x_0,y,z)$, $\vec R_2=(x_0,y,z)$, $R_1\equiv R_2\equiv R$.

![Figure 351](/posts/electrodynamics-note/fig_351.png)

$B_{1n}=B_{2n}$ ($n$ direction):

$$
(\vec j_t''+\mu_{1r}\vec j_{ct})\times(y\vec e_2+z\vec e_3)=(\vec j_t''+\mu_{1r}\vec j_{ct})\times(y\vec e_2+z\vec e_3)
$$

$\vec H_{1t}=\vec H_{2t}$ ($t$ direction):

![Figure 352](/posts/electrodynamics-note/fig_352.png)

The continuity equation for $H_t$ $\to$

![Figure 353](/posts/electrodynamics-note/fig_353.png)

*Labels: 部分 = part.*

We get

$$
J'=J''=\frac{\mu_2-\mu_1}{\mu_2+\mu_1}\mu_{1r}J_c\qquad\text{(relation between magnitudes)}
$$

## Chap.6　Interaction of Charged Particles

**The electromagnetic field of a moving charged particle**

**A moving point charge**

$$
\rho(\vec r,t)=q\delta(\vec r-\vec r_0(t)),\qquad \vec j(\vec r,t)=\rho(\vec r,t)\vec v(\vec r,t)=q\vec v_0(t)\delta(\vec r-\vec r_0(t))
$$

**Retarded potentials**

![Figure 354](/posts/electrodynamics-note/fig_354.png)

The $\delta$ function is nonzero only where $\vec r\,{}'-\vec r_0(t-\frac{|\vec r-\vec r\,{}'|}{c})=0$. Suppose the solution of this equation is $\vec r^{\,*}$:

![Figure 355](/posts/electrodynamics-note/fig_355.png)

![Figure 47](/posts/electrodynamics-note/fig_47.png)

*Labels: 起作用的场源，时刻 = the effective source, at time, 考查点 = field point, 经 = after.*

![Figure 356](/posts/electrodynamics-note/fig_356.png)

$$
\int d^3x'\,\delta\Big(\vec r\,{}'-\vec r_0\big(t-\tfrac{|\vec r-\vec r\,{}'|}{c}\big)\Big)=\int d^3x^{*\prime}\,\frac{1}{J(\vec r,\vec r\,{}')}\delta(\vec r^{\,*\prime})=\frac{1}{J(\vec r,\vec r^{\,*})}
$$

Change variables to $\vec r^{\,*\prime}=\vec r\,{}'-\vec r_0(t-\frac{|\vec r-\vec r\,{}'|}{c})$ (regarding $t$ and $\vec r$ as parameters), $d^3x^{*\prime}=\Big\|\dfrac{\partial x^{*\prime}}{\partial x'}\Big\|d^3x'=J_t(\vec r,\vec r\,{}')\,d^3r'$. Components:

![Figure 357](/posts/electrodynamics-note/fig_357.png)

Hence

> **【Liénard–Wiechert potentials】**
>
> $$\varphi(\vec r,t)=\underbrace{\frac{q}{4\pi\varepsilon_0|\vec r-\vec r^{\,*}|}}_{t^*\text{ instantaneous action}}\cdot\underbrace{\frac{1}{1-\frac{(\vec r-\vec r^{\,*})\cdot\vec v^{\,*}}{|\vec r-\vec r^{\,*}|c}}}_{\text{factor}},\qquad \vec A(\vec r,t)=\frac{\mu_0q\vec v^{\,*}}{4\pi|\vec r-\vec r^{\,*}|}\cdot\frac{1}{1-\frac{(\vec r-\vec r^{\,*})\cdot\vec v^{\,*}}{|\vec r-\vec r^{\,*}|c}}$$
>

**The electromagnetic field of a moving charged particle**

From the L-W potentials we further obtain the $\vec E$ and $\vec B$ fields:

![Figure 358](/posts/electrodynamics-note/fig_358.png)

$\vec r^{\,*}$ satisfies the equation $\vec r^{\,*}-\vec r_0\big(t-\frac{|\vec r-\vec r^{\,*}|}{c}\big)=0$.

**Auxiliary formulas for the derivatives**: $\vec R^*=\vec r-\vec r^{\,*}$, $\vec r^{\,*}=\vec r_0(t^*)$.

![Figure 359](/posts/electrodynamics-note/fig_359.png)

![Figure 360](/posts/electrodynamics-note/fig_360.png)

$$
R^*=c(t-t^*)\ \to\ \frac{\partial R^*}{\partial t}=c-c\frac{\partial t^*}{\partial t},\qquad \nabla R^*=-c\nabla t^*
$$

![Figure 361](/posts/electrodynamics-note/fig_361.png)

*Labels: 种计算方法等价） = (the two calculation methods are equivalent).*

Solving for $\nabla t^*$:

![Figure 362](/posts/electrodynamics-note/fig_362.png)

*Labels: 从而 = hence.*

![Figure 363](/posts/electrodynamics-note/fig_363.png)

Hence

![Figure 364](/posts/electrodynamics-note/fig_364.png)

![Figure 365](/posts/electrodynamics-note/fig_365.png)

**$\big(\partial_iv_j^*\big)R_j=\Big(\dfrac{\partial v_j^*}{\partial x_i}\Big)R_j=\dfrac{\partial t^*}{\partial x_i}\dfrac{\partial v_j^*}{\partial t^*}R_j$**

![Figure 366](/posts/electrodynamics-note/fig_366.png)

![Figure 367](/posts/electrodynamics-note/fig_367.png)

$\varepsilon_0\mu_0=\frac{1}{c^2}$, $\mu_0=\frac{1}{c^2\varepsilon_0}$:

![Figure 368](/posts/electrodynamics-note/fig_368.png)

$$
\frac{R^*}{S^*}=\frac{1}{1-\frac{\vec R^*\cdot\vec v^{\,*}}{R^*c}}=1+\frac{R^*}{S^*}\frac{\vec R^*\cdot\vec v^{\,*}}{R^*c}
$$

![Figure 369](/posts/electrodynamics-note/fig_369.png)

![Figure 370](/posts/electrodynamics-note/fig_370.png)

$$
(\vec R^*\cdot\vec a^{\,*})\vec R^*+\frac{R^*}{c}\vec a^{\,*}(\vec R^*\cdot\vec v^{\,*}),\qquad -S^*\frac{R^*}{c^2}\vec a^{\,*}=-\frac{R^{*2}}{c^2}\Big(1-\frac{\vec R^*\cdot\vec v^{\,*}}{R^*c}\Big)\vec a^{\,*}
$$

Altogether we obtain

> **【The field of a moving point charge】**
>
> $$\vec E(\vec r,t)=\underbrace{\frac{q}{4\pi\varepsilon_0S^{*3}}\Big(\vec R^*-\frac{R^*\vec v^{\,*}}{c}\Big)\Big(1-\frac{v^{*2}}{c^2}\Big)}_{\vec E_{\text{non-rad}}} +\underbrace{\frac{q}{4\pi\varepsilon_0c^2S^{*3}}\Big[\vec R^*\times\Big[\Big(\vec R^*-\frac{R^*\vec v^{\,*}}{c}\Big)\times\vec a^{\,*}\Big]\Big]}_{\vec E_{\text{rad}}}$$
>
> $$\vec B(\vec r,t)=\frac{\vec R^*}{cR^*}\times\vec E(\vec r,t),\qquad \vec R^*=\vec r-\vec r^{\,*},\quad \vec a^{\,*}\equiv\frac{d^2\vec r_0(t)}{dt^2}\Big|_{t=t^*},\quad S^*=R^*\Big(1-\frac{\vec R^*\cdot\vec v^{\,*}}{R^*c}\Big)$$
>

($\vec a^{\,*}$: the acceleration at the moment the signal is emitted.)

- The electromagnetic field of a point charge propagates outward as a spherical wave at the speed of light;

- The fields at different positions on the sphere of the spherical wave differ;

- The electrostatic field of a point charge can be understood from the viewpoint of electromagnetic waves.

![Figure 371](/posts/electrodynamics-note/fig_371.png)

*Labels: 非辐 = non-radiative, 辐 = radiative.*

$$
\vec B=\vec B_{\text{non-rad}}+\vec B_{\text{rad}},\qquad \vec B_{\text{non-rad}}=\frac{\vec R^*}{cR^*}\times\vec E_{\text{non-rad}},\qquad \vec B_{\text{rad}}=\frac{\vec R^*}{cR^*}\times\vec E_{\text{rad}}
$$

Let

$$
\vec R=\vec R^*-\frac{R^*\vec v^{\,*}}{c},
$$

which is the **"pseudo relative position"** of the particle, had it kept moving uniformly in a straight line after that point.

![Figure 48](/posts/electrodynamics-note/fig_48.png)

![Figure 372](/posts/electrodynamics-note/fig_372.png)

![Figure 373](/posts/electrodynamics-note/fig_373.png)

*Labels: 定义 = define.*

(The aim is to get an expression, independent of $R^*$, for $S^{*2}$.)

Hence

$$
\vec E_{\text{non-rad}}=\frac{q\vec R}{4\pi\varepsilon_0S^3}\Big(1-\frac{v^{*2}}{c^2}\Big),\qquad \vec B_{\text{non-rad}}=\frac{\vec v^{\,*}}{c^2}\times\vec E_{\text{non-rad}}
$$

where the pseudo relative position vector is $\vec R=\vec R^*-R^*\frac{\vec v^{\,*}}{c}$, and $S^2=\big(1-\frac{v^{*2}}{c^2}\big)R^2+\frac{(\vec R\cdot\vec v^{\,*})^2}{c^2}$.

**For uniform motion**, $\vec r_0(t)=\vec Vt$ $\Rightarrow$ $\vec v^{\,*}\equiv\vec V$, $\vec r^{\,*}=\vec Vt^*$, $c(t-t^*)=R^*=|\vec r-\vec r^{\,*}|$, and there is only the non-radiative field.

$$
\vec R=\vec R^*-R^*\frac{\vec v^{\,*}}{c}=\vec r-\vec r^{\,*}-\vec v^{\,*}(t-t^*)=\vec r-\vec Vt^*-\vec V(t-t^*)=\vec r-\vec Vt
$$

![Figure 374](/posts/electrodynamics-note/fig_374.png)

*Labels: 对 = for, 非辐 = non-radiative.*

When $v^*\ll c$, $\vec E_{\text{non-rad}}$ has the same magnitude in all directions; for $v^*\to c$, $E_{\text{non-rad}\parallel}\to0$, $E_{\text{non-rad}\perp}\to\infty$.

![Figure 49](/posts/electrodynamics-note/fig_49.png)

*Labels: 增大 = increasing.*

**Now the radiative part**

$$
\vec E_{\text{rad}}=\frac{q}{4\pi\varepsilon_0c^2S^{*3}}\Big[\vec R^*\times\Big[\Big(\vec R^*-\frac{R^*\vec v^{\,*}}{c}\Big)\times\vec a^{\,*}\Big]\Big],\qquad \vec B_{\text{rad}}=\frac{\vec R^*}{cR^*}\times\vec E_{\text{rad}}
$$

Properties: $\vec E_{\text{rad}}\perp\vec R^*$, $\vec n^*=\frac{\vec R^*}{R^*}$, $\vec n^*\cdot\vec E_{\text{rad}}=0$, a **transverse wave**.

**$\bigstar$** Does a uniformly moving particle never radiate? For $v^*< c$ (besides the $\vec a^{\,*}$ term, there is also the $S^*$ term in the denominator).

For a uniformly moving particle, when $\vec n^*\cdot\frac{\vec v^{\,*}}{c}=1$ we have $S^*=0$, $\frac00$ $\to$ **Cerenkov radiation**.

**Radiated energy flux density**

![Figure 375](/posts/electrodynamics-note/fig_375.png)

*Labels: 辐 = radiative.*

$$
I^*\equiv\int_{S^*}d\Omega^*\,\frac{dI^*}{d\Omega^*}=\int_{S^*}d\vec\sigma^*\cdot\Big(\vec S\frac{dt}{dt^*}\Big)=\int_{S^*}d\Omega^*\,R^{*2}\vec n^*\cdot\Big(\vec S\frac{dt}{dt^*}\Big)
$$

![Figure 376](/posts/electrodynamics-note/fig_376.png)

From $\dfrac{\partial t^*}{\partial t}=\dfrac{1}{1-\frac{\vec R^*}{R^*}\cdot\frac{\vec v^{\,*}}{c}}$ $\to$ $\dfrac{dt}{dt^*}=1-\vec n^*\cdot\dfrac{\vec v^{\,*}}{c}$. Hence

$$
\frac{dI^*}{d\Omega^*}=\frac{q^2}{16\pi^2\varepsilon_0c^3}\frac{\big|\vec n^*\times\big[(\vec n^*-\frac{\vec v^{\,*}}{c})\times\vec a^{\,*}\big]\big|^2}{\big(1-\frac{\vec v^{\,*}\cdot\vec n^*}{c}\big)^5}
$$

![Figure 377](/posts/electrodynamics-note/fig_377.png)

![Figure 378](/posts/electrodynamics-note/fig_378.png)

*Labels: 以 = taking, 为 = as, 轴 = axis.*

![Figure 50](/posts/electrodynamics-note/fig_50.png)

![Figure 379](/posts/electrodynamics-note/fig_379.png)

**(1) For $\vec a^{\,*}\parallel\vec v^{\,*}$**, let $\langle\vec v^{\,*},\vec n^*\rangle=\theta^*$:

![Figure 380](/posts/electrodynamics-note/fig_380.png)

Hence

$$
\frac{dI^*}{d\Omega^*}=\frac{q^2a^{*2}\sin^2\theta^*}{16\pi^2\varepsilon_0c^3\big(1-\frac{v^*}{c}\cos\theta^*\big)^5},\qquad I^*=\frac{q^2}{6\pi\varepsilon_0c^3}\frac{a^{*2}}{\big(1-\frac{v^{*2}}{c^2}\big)^3}
$$

The total power has an extra factor $\big(1-\frac{v^{*2}}{c^2}\big)^{-3}$ compared with the non-relativistic case. The direction of strongest radiation is $\theta_0^*$, which approaches $\theta_0^*=0$ the faster the particle moves.

![Figure 51](/posts/electrodynamics-note/fig_51.png)

**(2) For $\vec a^{\,*}\perp\vec v^{\,*}$**, take $\vec v^{\,*}$ as the $z$ axis and $\vec a^{\,*}$ as the $x$ axis. Hence

$$
\Big|\vec n^*\times\Big[\Big(\vec n^*-\frac{\vec v^{\,*}}{c}\Big)\times\vec a^{\,*}\Big]\Big|^2=a^{*2}\Big[\Big(1-\frac{v^*}{c}\cos\theta^*\Big)^2-\Big(1-\frac{v^{*2}}{c^2}\Big)\sin^2\theta^*\cos^2\phi^*\Big]
$$

![Figure 381](/posts/electrodynamics-note/fig_381.png)

In the $xz$ plane, $\phi^*=0$:

$$
\frac{dI^*}{d\Omega^*}=\frac{q^2a^{*2}}{16\pi^2\varepsilon_0c^3}\frac{\big(\frac{v^*}{c}-\cos\theta^*\big)^2}{\big(1-\frac{v^*}{c}\cos\theta^*\big)^5}
$$

![Figure 52](/posts/electrodynamics-note/fig_52.png)

*Labels: 弱 = weak, 强 = strong.*

$I^*$ has an extra factor $\big(1-\frac{v^{*2}}{c^2}\big)^{-2}$ compared with the non-relativistic case, but compared with the $\vec a^{\,*}\parallel\vec v^{\,*}$ case it has an extra $\big(1-\frac{v^{*2}}{c^2}\big)$. The radiation distribution is not axially symmetric: it is weakest at $\phi^*=0,\pi$ and strongest at $\phi^*=\frac\pi2$. At high speed the radiation is strongest at $\theta^*=0$.

**Spectral analysis of the radiation**

$$
\vec E_{\text{rad}}(\vec r,t)=\int_{-\infty}^{+\infty}d\omega\,\vec E_\omega(\vec r)e^{-i\omega t},\qquad \vec E_\omega(\vec r)=\frac{1}{2\pi}\int_{-\infty}^{+\infty}dt\,\vec E_{\text{rad}}(\vec r,t)e^{i\omega t}
$$

**For a moving point charge**

![Figure 382](/posts/electrodynamics-note/fig_382.png)

![Figure 383](/posts/electrodynamics-note/fig_383.png)

*Labels: 振荡剧烈） = (oscillates rapidly), 与 = (independent) of, 无关 = independent.*

(Integrating over $t$ makes the result independent of $t$.)

**Bremsstrahlung**: a charged particle incident on a material target decelerates in collisions and radiates (there is $\vec a^{\,*}$).

$$
\Big(\frac{dW}{d\Omega}\Big)^*=\int_{-\infty}^{+\infty}dt^*\Big(\frac{dI^*}{d\Omega^*}\Big)\qquad\text{(total energy radiated per unit solid angle)}
$$

($\frac{dI^*}{d\Omega^*}=R^{*2}\vec n^*\cdot\big(\vec S\frac{dt}{dt^*}\big)$, $\vec S=\varepsilon_0cE_{\text{rad}}^2\vec n^*$.)

![Figure 384](/posts/electrodynamics-note/fig_384.png)

*Labels: 辐 = radiative, 写成 = written as, 也无妨） = also fine).*

Using $\frac{1}{2\pi}\int_{-\infty}^{+\infty}dt\,e^{i\omega t}=\delta(\omega)$:

![Figure 385](/posts/electrodynamics-note/fig_385.png)

> **【Spectrum of the total energy radiated per unit solid angle】**
>
> $$\Big(\frac{dW_\omega^*}{d\Omega}\Big)=4\pi\varepsilon_0cR^{*2}\vec E_\omega(\vec r)\cdot\vec E_\omega^*(\vec r)$$
>

![Figure 386](/posts/electrodynamics-note/fig_386.png)

*Labels: 与 = of, 无关 = independent.*

($\Theta$ is the angle between $\vec n^*$ and $\Delta\vec v^{\,*}$.)

$$
W_\omega^*=\int d\Omega\Big(\frac{dW_\omega^*}{d\Omega}\Big)=\int d\Omega\,4\pi\varepsilon_0cR^{*2}\vec E_\omega(\vec r)\cdot\vec E_\omega^*(\vec r)
$$

![Figure 387](/posts/electrodynamics-note/fig_387.png)

*Labels: 高频部分辐射能 = radiated energy of the high-frequency part, 与 = of, 无关 = independent, 低频部分辐射能 = radiated energy of the low-frequency part, 常数 = const.*

![Figure 53](/posts/electrodynamics-note/fig_53.png)

## Cerenkov Radiation

**The radiation field in an infinite uniform medium $(\mu,\varepsilon)$**

![Figure 388](/posts/electrodynamics-note/fig_388.png)

![Figure 389](/posts/electrodynamics-note/fig_389.png)

*Labels: 交换积分顺序 = exchange the order of integration.*

Then

![Figure 390](/posts/electrodynamics-note/fig_390.png)

*Labels: 取 = take.*

$$
\vec A_\omega(\vec r)=\frac{e\mu}{8\pi^2r}e^{i\frac{\omega rn}{c}}\int_{-\infty}^{+\infty}dt\,\vec v_0(t)e^{i\omega(t-\frac nc\vec n\cdot\vec r_0(t))}
$$

**Uniform motion**: $\vec v_0(t)=\vec v_0$, $\vec r_0(t)=\vec r_0+\vec v_0t$, $\frac nc=\frac1v$.

![Figure 391](/posts/electrodynamics-note/fig_391.png)

- In vacuum: $v=c$, $v_0< c$, $\frac{\vec n\cdot\vec v_0}{v}=\vec n\cdot\frac{\vec v_0}{c}<1$, so $\delta\big[\omega(1-\frac{\vec n\cdot\vec v_0}{v})\big]$ is identically zero;

- In a medium: $v< c$, $v_0< c$, and it is possible that $\frac{\vec n\cdot\vec v_0}{v}=1$, $\cos\theta=\frac{v}{v_0}$.

In this case the radiation field is **Cerenkov radiation**: the charged particle moves faster than light in the medium; induced currents arise in the medium and excite secondary waves, which interfere with the original electromagnetic field of the particle.

![Figure 392](/posts/electrodynamics-note/fig_392.png)

Hence

![Figure 393](/posts/electrodynamics-note/fig_393.png)

(It is nonzero only when $1-\frac{\vec n\cdot\vec v_0}{v}=0$; $\vec n\cdot\vec v_0=v_0\cos\theta$.)

![Figure 394](/posts/electrodynamics-note/fig_394.png)

![Figure 395](/posts/electrodynamics-note/fig_395.png)

$v=v(\omega)$: $W_\omega$ has a **nonzero contribution** only in the frequency band given by $v(\omega)< v_0$.

$\cos\theta=\frac{v(\omega)}{v_0}$: electromagnetic waves of different frequency bands are radiated at different angles. Using a filter to select a certain frequency band, one can obtain the value of $\theta$ $\to$ the particle velocity.

Cerenkov radiation is often used in particle counters.

## The Reaction of a Charged Particle's Electromagnetic Field on the Particle Itself

An external non-electromagnetic force acts on an electron and in a time $dt$ moves it a distance $d\vec l$:

$$
\vec F_{\text{non-EM}}+\underbrace{\vec F_{\text{EM}}}_{\text{action of the self-generated electromagnetic field on itself}}=m\vec a
$$

Consider it from the law of energy conversion and conservation:

$$
\vec F_{\text{non-EM}}+\vec F_{\text{EM}}=m\vec a,\qquad -\oint d\vec\sigma\cdot\vec S=\int_VdV\,f_{\text{EM}}+\frac{d}{dt}\int_VdV\,w
$$

$$
(\vec F_{\text{non-EM}}-m\vec a)\cdot d\vec l=-\vec F_{\text{EM}}\cdot d\vec l=-\int dV\,\vec f_{\text{EM}}\cdot d\vec l=\underbrace{dW_{\text{self}}+\oint d\vec\sigma\cdot\vec S\,dt}_{\text{collectively }dW_{\text{EM}}}
$$

(This term may be nonzero during motion.)

$$
W_{\text{self}}=\int_\infty dV\,\frac12\Big(\varepsilon_0E^2+\frac{1}{\mu_0}B^2\Big),\qquad dW_{\text{rad}}=\oint_\infty d\vec\sigma\cdot\vec S=\int_{t_1}^{t_2}dt\,I
$$

$dW_{\text{EM}}\equiv dW_{\text{self}}+dW_{\text{rad}}$ is the **energy change caused by the electromagnetic field produced by the motion of the charged particle**, and the discussion includes the force the particle feels from its own field.

- A neutral particle: $dW_{\text{EM}}=0\ \to\ (\vec F_{\text{non-EM}}-m\vec a)\cdot d\vec l=0\ \to\ \vec F_{\text{non-EM}}=m\vec a$;

- A charged particle: $dW_{\text{EM}}\neq0\ \to\ (\vec F_{\text{non-EM}}-m\vec a)\cdot d\vec l=dW_{\text{EM}}=dW_{\text{self}}+dW_{\text{rad}}$.

**Model**: a charge distributed uniformly in a sphere of radius $r_0$, with total charge $-e$.

$$
E=\begin{cases}-\dfrac{er}{4\pi\varepsilon_0r_0^3} & r\le r_0\\[2ex] -\dfrac{e}{4\pi\varepsilon_0r^2} & r>r_0\end{cases}
$$

![Figure 396](/posts/electrodynamics-note/fig_396.png)

$$
W_{\text{self}}=W_e+W_m
$$

where

![Figure 397](/posts/electrodynamics-note/fig_397.png)

$$
W_{\text{self}}=W_e\Big(1+\frac{2v^2}{3c^2}\Big),\qquad dW_{\text{self}}=\frac{4}{3c^2}W_e\vec v\cdot\vec a\,dt
$$

![Figure 398](/posts/electrodynamics-note/fig_398.png)

*Labels: 辐 = radiative.*

Consider the case $\vec v\cdot\vec a|_{t_1}=\vec v\cdot\vec a|_{t_2}$:

$$
W_{\text{rad}}=-\frac{\mu_0e^2}{6\pi c}\int_{t_1}^{t_2}dt\,\vec v\cdot\dot{\vec a},\qquad dW_{\text{rad}}=-\frac{\mu_0e^2}{6\pi c}\vec v\cdot\dot{\vec a}\,dt
$$

Substituting into $(\vec F_{\text{non-EM}}-m\vec a)\cdot d\vec l=dW_{\text{EM}}=dW_{\text{self}}+dW_{\text{rad}}$, we have

$$
(\vec F_{\text{non-EM}}-m\vec a)\cdot d\vec l=\frac{4}{3c^2}W_e\vec v\cdot\vec a\,dt-\frac{\mu_0e^2}{6\pi c}\vec v\cdot\dot{\vec a}\,dt
$$

> **【Electromagnetic mass and the radiation damping force】**
>
> $$\vec F_{\text{non-EM}}+\vec F_s=\Big(m+\frac{4}{3c^2}W_e\Big)\vec a,\qquad \vec F_s=\frac{\mu_0e^2}{6\pi c}\dot{\vec a}$$
>

The reaction of a charged particle's electromagnetic field on the particle itself: the **electromagnetic mass** and the **radiation damping force**.

$$
\vec F+\vec F_s=\Big(m+\underbrace{\frac{4}{3c^2}W_e}_{\text{contribution of the magnetic field energy of the electromagnetic interaction to the mass}}\Big)\vec a,\qquad \vec F_s=\frac{\mu_0e^2}{6\pi c}\dot{\vec a}
$$

The electromagnetic mass of the electron is formed by the electromagnetic field, which cannot be separated from the electron.

**Effective mass**: $m_e\equiv m+\dfrac{4W_e}{3c^2}$.

Experimental observation gives $m_e\sim\dfrac{W_e}{c^2}=\dfrac{3\mu_0}{20\pi}\dfrac{e^2}{r_0}$ $\to$ $r_0\sim10^{-15}\,\mathrm m\ll r_{\text{nucleon}}$.

In motion the electron feels a recoil force $\vec F_s$ because of the electromagnetic field it radiates:

$$
\frac{\mu_0e^2}{6\pi c}\dot{\vec a}=m\vec a\ \Rightarrow\ \vec r(t)=\vec r(0)+\vec v(0)t+\frac{\mu_0e^2}{6\pi cm_e}\vec a(0)e^{\frac{6\pi cm_e}{\mu_0e^2}t}\qquad\text{(unbounded self-acceleration)}
$$

## The Natural Width of Spectral Lines

**Semiclassical model of atomic luminescence**: the electrons are distributed uniformly in the atom, with the nucleus at the center of the electron cloud; when the atom is excited by an external influence, the nucleus is displaced from the center by $\vec r_0(t)$ and feels an **elastic restoring force**

$$
\vec f=-e\vec E=-\frac{e\rho\vec r_0(t)}{3\varepsilon_0}=-m_e\omega_0^2\vec r_0(t),\qquad \omega_0^2=\frac{e\rho}{3\varepsilon_0m_e}=\frac{e^2}{4\pi\varepsilon_0m_er_0^3} .
$$

The electron accelerates and therefore radiates light. But the light seen in experiments is not of a single frequency; it has a certain **frequency distribution**.

Because there is damping:

$$
-m_e\omega_0^2\vec r_0(t)+\frac{\mu_0e^2}{6\pi c}\dddot{\vec r}_0(t)=m_e\ddot{\vec r}_0(t)
$$

Try the solution $\vec r_0(t)=\vec r_0(0)e^{-i\omega t}$, so that

![Figure 399](/posts/electrodynamics-note/fig_399.png)

*Labels: 视为微小扰动 = treated as a small perturbation, 不考虑辐射反冲 = radiation recoil neglected, 辐射反冲 = radiation recoil.*

Hence

$$
\vec r_0(t)=\vec r_0(0)e^{-\frac\Gamma2t}e^{-i\omega_0t},\qquad \vec a(t)=\vec a(0)e^{-\frac\Gamma2t}e^{-i\omega_0t},\qquad \vec a(0)=-\omega_0^2\vec r_0(0) .
$$

**Radiation field**

$$
\vec B(\vec r,t)=\frac{e\mu_0}{4\pi cr}\vec a(t^*)\times\vec n
$$

![Figure 400](/posts/electrodynamics-note/fig_400.png)

$$
\vec E(\vec r,0)\equiv\frac{e\mu_0}{4\pi r}\big[\vec a(0)\cdot\vec n\,\vec n-\vec a(0)\big]e^{i\frac{\omega r}{c}}=\frac{e\mu_0\omega^2}{4\pi r}\big[-\vec r_0(0)\cdot\vec n\,\vec n+\vec r_0(0)\big]e^{i\frac{\omega r}{c}}
$$

External excitation:

$$
\vec E(\vec r,t)=\begin{cases}0 & t<0\\ \vec E(\vec r,0)e^{-i\omega t} & t\ge0\end{cases}\ =\underbrace{\int_{-\infty}^{+\infty}d\omega'\,\vec E_{\omega'}e^{-i\omega't}}_{\text{spectral decomposition}}
$$

![Figure 401](/posts/electrodynamics-note/fig_401.png)

$$
\vec E_{\omega'}=\frac{1}{2\pi}\vec E(\vec r,0)\int_0^\infty dt\,e^{i(\omega'-\omega)t}=\frac{i\vec E(\vec r,0)}{2\pi(\omega'-\omega)}\qquad\text{(the field exists only for }t\ge0\text{)}
$$

The light energy emitted by one atom that flows through a unit cross section

![Figure 402](/posts/electrodynamics-note/fig_402.png)

**Light intensity** = the light energy flowing through a unit cross section per unit time:

$$
=\underbrace{n_0}_{\text{number of emitting atoms per unit time}}\int_{-\infty}^{+\infty}dt\,\bar S\ \equiv\ \underbrace{\int_{-\infty}^{+\infty}d\omega'\,I_{\omega'}}_{\text{spectral decomposition}}\qquad\text{(for comparison)}
$$

$$
I_{\omega'}\equiv\pi n_0c\varepsilon_0\vec E_{\omega'}\cdot\vec E_{\omega'}^*
$$

Using the spectral decomposition of the radiation field, which exists only from time $t>0$ on, $\vec E_{\omega'}=\dfrac{i\vec E(\vec r,0)}{2\pi(\omega'-\omega)}$ ($\omega$ satisfies $\omega^2=\omega_0^2-\frac{i\mu_0e^2}{6\pi cm_e}\omega^3$):

![Figure 403](/posts/electrodynamics-note/fig_403.png)

![Figure 54](/posts/electrodynamics-note/fig_54.png)

$$
\Delta\lambda=\Big|\Delta\Big(\frac{2\pi c}{\omega'}\Big)\Big|=\frac{2\pi c}{\omega_0^2}\Delta\omega'=\frac{2\pi c}{\omega_0^2}\Gamma=\frac{\mu_0e^2}{3m_e}\qquad\text{broadening is independent of }\omega_0\text{!}
$$

## Scattering and Absorption of Electromagnetic Waves and Dispersion of Media

**Scattering of electromagnetic waves by a free electron**: an electromagnetic wave of a given frequency makes the electron undergo **forced oscillation** at the same frequency, which in turn radiates electromagnetic waves outward.

Let $v\ll c$; then the extent of the electron's motion satisfies $vT\ll cT=\lambda$ (the spatial period of the electromagnetic wave), so the external field can be approximated as independent of $\vec r$, i.e. uniform over the range of the electron's motion; and the magnetic force on the electron, $evB\sim ev\frac Ec$, is also negligible compared with the electric force.

$$
m\ddot{\vec r}_0(t)=\underbrace{\frac{\mu_0e^2}{6\pi c}\dddot{\vec r}_0(t)}_{\text{radiation damping}}+\underbrace{e\vec E_0e^{-i\omega t}}_{\text{external}}
$$

Trial solution: $\vec r_0(t)=\vec r_0(0)e^{-i\omega t}$ $\to$

$$
-m\omega^2\vec r_0(0)=\frac{\mu_0e^2i\omega^3}{6\pi c}\vec r_0(0)+e\vec E_0
$$

Hence

![Figure 404](/posts/electrodynamics-note/fig_404.png)

$$
\vec a(t)=\vec a(0)e^{-i\omega t},\qquad \vec a(0)=-\omega^2\vec r_0(0)=\frac{e\vec E_0}{m}
$$

Radiation field:

$$
\vec E_{\text{sc}}(\vec r,t)=\vec E_{\text{sc}}(\vec r,0)e^{-i\omega t},\qquad \vec E_{\text{sc}}(\vec r,0)=e^{i\frac{\omega r}{c}}\frac{e\mu_0\omega^2}{4\pi r}\big[\vec r_0(0)-\vec r_0(0)\cdot\vec n\,\vec n\big]
$$

![Figure 405](/posts/electrodynamics-note/fig_405.png)

$$
\vec n\cdot\vec E_0=E_0\cos\alpha,\qquad I_0=\frac{E_0^2}{2\mu_0c},\qquad r_e=\frac{\mu_0e^2}{4\pi m_e}
$$

For a linearly polarized incident wave, let it be incident along the $z$ direction:

$$
\text{incident wave}\quad \vec S_0(\vec r,t)=\frac{\varepsilon_0c}{2}\big[E_0e^{-i\omega t}\big]\big[E_0e^{-i\omega t}\big]^*\vec e_z=I_0\vec e_z;\qquad \text{scattered wave}\quad \frac{dI}{d\Omega}=I_0r_e^2\sin^2\alpha
$$

$$
\underbrace{I}_{\text{scattered energy per unit time}}=\oint d\vec\sigma\cdot\bar{\vec S}=\int d\Omega\,r^2\bar{\vec S}\cdot\vec n=2\pi I_0r_e^2\int_0^\pi d\alpha\,\sin^3\alpha=\frac83\pi r_e^2I_0=\sigma\underbrace{I_0}_{\text{incident energy per unit time per unit area}}
$$

$\sigma=\frac83\pi r_e^2$ is the **Thomson scattering cross section**.

If the amplitude of the incident wave is randomly distributed, one can take the average.

![Figure 55](/posts/electrodynamics-note/fig_55.png)

Unit vectors: $n_{Ex}=\cos\phi$, $n_{Ez}=0$; $n_{rx}=\sin\theta$, $n_{ry}=0$ (since we average over $\phi$, we can always put $\vec r$ in the $xOz$ plane).

$$
\sin^2\alpha=1-\cos^2\alpha=1-(\vec n_E\cdot\vec n_r)^2=1-\cos^2\phi\sin^2\theta,\qquad \overline{\sin^2\alpha}=1-\frac12\sin^2\theta=\frac12(1+\cos^2\theta)
$$

$$
\overline{\frac{dI}{d\Omega}}=\overline{I_0r_e^2\sin^2\alpha}=\frac12I_0r_e^2(1+\cos^2\theta)
$$

> **【Thomson differential scattering cross section】**
>
> $$\overline{\frac{d\sigma}{d\Omega}}=\frac{d(\bar I/I_0)}{d\Omega}=\frac12r_e^2(1+\cos^2\theta)$$
>

Above we discussed scattering by a free electron; now consider a **bound electron**.

Equation of motion:

$$
m\ddot{\vec r}_0=\underbrace{-m\tilde\gamma\dot{\vec r}_0}_{\text{linear damping}}\ \underbrace{-\,\omega_0^2m\vec r_0}_{\text{linear restoring force}}+\underbrace{e\vec E_0e^{-i\omega t}}_{\text{driving force}}
$$

Solution: $\vec r_0(t)=\vec r_0(0)e^{-i\omega t}$ (the steady-state solution), so that

$$
\vec r_0(0)=\frac{e\vec E_0}{(\omega_0^2-\omega^2)m-\underbrace{im\omega\tilde\gamma}_{\text{phase shift}}}=\frac{e\vec E_0}{m\sqrt{(\omega_0^2-\omega^2)^2+\omega^2\tilde\gamma^2}}e^{i\delta}=\vec r_0e^{i\delta}
$$

$$
\vec a(t)=\vec a(0)e^{-i\omega t},\quad \vec a(0)=-\omega^2\vec r_0(0);\qquad \vec r_0=\frac{e\vec E_0}{m\sqrt{(\omega_0^2-\omega^2)^2+\omega^2\tilde\gamma^2}},\quad \tan\delta=\frac{\omega\tilde\gamma}{\omega_0^2-\omega^2}
$$

(The mode of motion is found as for the free electron.) Then find its radiation field:

$$
\vec E_{\text{sc}}(\vec r,t)=\vec E_{\text{sc}}(\vec r,0)e^{-i\omega t},\qquad \vec E_{\text{sc}}(\vec r,0)=\frac{e\mu_0\omega^2}{4\pi r}e^{i\frac{\omega r}{c}}\big[\vec r_0(0)-\vec r_0(0)\cdot\vec n\,\vec n\big]
$$

![Figure 406](/posts/electrodynamics-note/fig_406.png)

$$
I_0=\frac{E_0^2}{2\mu_0c},\qquad r_e=\frac{\mu_0e^2}{4\pi m},\qquad \overline{\frac{d\sigma}{d\Omega}}=\frac12r_e^2(1+\cos^2\theta)\frac{\omega^4}{(\omega_0^2-\omega^2)^2+\omega^2\tilde\gamma^2}
$$

$$
\bar I=\sigma I_0,\qquad \sigma=\frac83\pi r_e^2\frac{\omega^4}{(\omega^2-\omega_0^2)^2+\omega^2\tilde\gamma^2}
$$

Compared with the free electron, there is an extra factor $\dfrac{\omega^4}{(\omega_0^2-\omega^2)^2+\omega^2\tilde\gamma^2}$.

**Special cases**

- For $\omega\ll\omega_0$: $\overline{\dfrac{d\sigma}{d\Omega}}=\dfrac12r_e^2(1+\cos^2\theta)\Big(\dfrac{\omega}{\omega_0}\Big)^4$, $\sigma=\dfrac83\pi r_e^2\Big(\dfrac{\omega}{\omega_0}\Big)^4$, $\bar I=\sigma I_0$.

  This is **Rayleigh scattering**: $\to$ the larger $\omega$ is, the stronger the scattering, so blue light stands out in visible light $\to$ the sky looks blue.

- For $\omega\gg\omega_0$: $\overline{\dfrac{d\sigma}{d\Omega}}=\dfrac12r_e^2(1+\cos^2\theta)$, $\sigma=\dfrac83\pi r_e^2$, which becomes scattering by a free particle.

- For $\omega=\omega_0$: $\overline{\dfrac{d\sigma}{d\Omega}}=\dfrac12r_e^2(1+\cos^2\theta)\Big(\dfrac{\omega_0}{\tilde\gamma}\Big)^2$, $\sigma=\dfrac83\pi r_e^2\Big(\dfrac{\omega_0}{\tilde\gamma}\Big)^2$, **resonance**.

The energy of the incident wave is **strongly absorbed and re-emitted**. Let $I_0(\omega)$ be the energy of the incident wave per unit frequency interval falling on a unit area (the incident wave expanded in frequency); then superpose the scattered energy over all frequencies $\omega$:

$$
W=\frac83\pi r_e^2\int_{-\infty}^{+\infty}d\omega\,\frac{\omega^4}{(\omega_0^2-\omega^2)^2+\omega^2\tilde\gamma^2}I_0(\omega)
$$

Since near $\omega_0$ the factor $\dfrac{\omega^4}{(\omega_0^2-\omega^2)^2+\omega^2\tilde\gamma^2}$ is sharply peaked,

$$
\text{the expression above}\approx\frac{\omega^4}{(\omega_0+\omega)^2(\omega_0-\omega)^2+\omega^2\tilde\gamma^2}=\frac{\omega_0^4}{4\omega_0^2(\omega_0-\omega)^2+\omega^2\tilde\gamma^2}
$$

When $I_0(\omega)$ is mainly distributed near $\omega_0$

![Figure 407](/posts/electrodynamics-note/fig_407.png)

By energy conservation, this is also the energy the electron absorbs from the incident wave per unit time.

## Dispersion of Media

The medium contains **bound electrons** with number density $N$.

$$
\vec E=\vec E_0e^{-i\omega t},\qquad \vec P=\chi_e\varepsilon_0\vec E=Ne\vec r_0(t)=Ne\frac{e\vec E_0e^{-i\omega t}}{(\omega_0^2-\omega^2)m-im\omega\tilde\gamma}
$$

Comparing, we get

$$
\chi_e=\frac{Ne^2}{m\varepsilon_0(\omega_0^2-\omega^2-i\omega\tilde\gamma)},\qquad \varepsilon=\varepsilon_0(1+\chi_e)=\varepsilon_0+\frac{Ne^2}{m(\omega_0^2-\omega^2-i\omega\tilde\gamma)}
$$

![Figure 408](/posts/electrodynamics-note/fig_408.png)

**Review: propagation of electromagnetic waves in a medium**

$$
k^2=k_R^2-k_I^2+2i\vec k_R\cdot\vec k_I=\omega^2\mu\varepsilon+i\omega\mu\gamma
$$

Let $\mu$, $\gamma$ and $\omega$ be real. ($\varepsilon$ does not acquire an imaginary part from conduction, but because of the loss due to scattering.) Then

$$
k_R^2-k_I^2=\omega^2\mu\varepsilon_0\varepsilon_r',\qquad 2\vec k_R\cdot\vec k_I=\omega^2\mu\varepsilon_0\varepsilon_r''+\omega\mu\gamma=\omega\mu(\gamma+\omega\varepsilon_0\varepsilon_r'')\equiv\omega\mu\gamma'
$$

The role of the imaginary part of $\varepsilon_r$: it folds the absorption of the electromagnetic wave into $\gamma$, so that $\gamma\to\gamma'$.

If $\gamma'=0$, then the relation between the real part of $\varepsilon$ ($\to$ the refractive index $n$) and $\omega$ reflects the **dispersion property of the medium**.

$$
\varepsilon=\varepsilon_0(1+\chi_e)=\varepsilon_0+\frac{Ne^2}{m[\omega_0^2-\omega^2-i\omega\tilde\gamma]}
$$

Take the variation and drop the imaginary part:

$$
\delta\varepsilon=\frac{Ne^2\,\delta\omega^2}{m[\omega_0^2-\omega^2-i\omega\tilde\gamma]^2}=(\varepsilon-\varepsilon_0)\frac{\delta\omega^2}{\omega_0^2-\omega^2-i\omega\tilde\gamma}
$$

For $\omega\ll\omega_0$ (basically valid for visible light) $\Rightarrow$ $\delta\varepsilon\approx(\varepsilon-\varepsilon_0)\dfrac{\delta\omega^2}{\omega_0^2}=(\varepsilon-\varepsilon_0)\delta\dfrac{\omega^2}{\omega_0^2}$.

For a refracted ray, $\sqrt\varepsilon\sin\theta=\text{Const}$:

$$
\frac{\delta\varepsilon}{2\sqrt\varepsilon}\sin\theta+\sqrt\varepsilon\cos\theta\,\delta\theta=0
$$

![Figure 409](/posts/electrodynamics-note/fig_409.png)

The variation of the refraction angle with $\omega$ (an approximate relation).

**Further discussion**

$$
\varepsilon_r=1+\frac{Ne^2}{\varepsilon_0m(\omega_0^2-\omega^2-i\omega\tilde\gamma)}\equiv\varepsilon_r'+i\varepsilon_r''
$$

![Figure 410](/posts/electrodynamics-note/fig_410.png)

$\tilde\gamma$: the viscosity coefficient; $\gamma$: the conductivity; $\gamma'=\gamma+\omega^2\varepsilon_0\varepsilon_r''$.

$$
\text{low-frequency limit}\quad \omega=0:\ \omega_0\begin{cases}\neq0 & \text{insulator}\quad\varepsilon_r''=0\\ =0 & \text{conductor}\quad\varepsilon_r''\neq0\end{cases}
$$

For $\omega\neq0$ the medium is generally conducting.

**High-frequency limit** $\omega\gg\omega_0$: $\varepsilon_r=1-\dfrac{Ne^2}{\varepsilon_0m\omega^2}$, and there is a **plasma frequency** $\omega_p\equiv\sqrt{\dfrac{Ne^2}{\varepsilon_0m}}$. For $\omega<\omega_p$, $\varepsilon_r<0$, $\sqrt{\varepsilon_r}$ is purely imaginary, and the electromagnetic wave decays rapidly with the phase unchanged.

## Electromagnetically Induced Transparency

Suppose the medium has some special **hidden degree of freedom**:

$$
\begin{aligned} m\ddot{\vec r}&=-m\gamma\dot{\vec r}-\omega_0^2m\vec r+\Omega^2m\vec\xi+e\vec E_0e^{-i\omega t}\qquad(\Omega=0\text{: ordinary dispersion})\\ m\ddot{\vec\xi}&=-\omega_0^2m\vec\xi+\Omega^2m\vec r \end{aligned}
$$

$$
\vec E(t)=\vec E_0e^{-i\omega t},\qquad \vec r(t)=\vec r(0)e^{-i\omega t},\qquad \vec\xi(t)=\vec\xi(0)e^{-i\omega t}
$$

$\vec r(t)$ and $\vec\xi(t)$ are coupled to each other, with the parameter $\Omega$.

Substituting the trial solutions $\vec r(t)=\vec r(0)e^{-i\omega t}$, $\vec\xi(t)=\vec\xi(0)e^{-i\omega t}$, we get

$$
\vec r(0)=\frac{(\omega_0^2-\omega^2)\frac em\vec E_0}{(\omega_0^2-\omega^2)(\omega_0^2-\omega^2-i\omega\tilde\gamma)-\Omega^4},\qquad \vec\xi(0)=\frac{\Omega^2}{\omega_0^2-\omega^2}\vec r(0)
$$

$$
\vec r(t)=\frac{(\omega_0^2-\omega^2)\frac em}{(\omega_0^2-\omega^2)(\omega_0^2-\omega^2-i\omega\tilde\gamma)-\Omega^4}\vec E(t),\qquad \vec P(t)\equiv Ne\vec r(t)=\varepsilon_0\chi_e\vec E(t)
$$

$$
\chi_e=\frac{\frac{Ne^2}{\varepsilon_0m}(\omega_0^2-\omega^2)}{(\omega_0^2-\omega^2)(\omega_0^2-\omega^2-i\omega\tilde\gamma)\underbrace{-\,\Omega^4}_{\text{coupling to }\xi\text{ only keeps the resonance finite}}}
$$

As $\omega\to\omega_0$, $\chi_e\to0$, and then $\chi_e\to0$: **electromagnetically induced transparency**.

## Causality and Dispersion Relations

One generally studies the relation between the polarizability $\chi_e$ of a linear dielectric and the electromagnetic wave frequency $\omega$. The general relation between $\vec P$ and $\vec E$ is

$$
\vec P(\vec r,t)=\int_0^\infty dt'\,\underbrace{f(t')}_{\text{time-response factor}}\vec E(\vec r,t-t')\qquad\text{(most general form of causality)}
$$

**Causality**: after time $t$, $\vec E$ has no effect on $\vec P$.

It is easier to analyze after decomposing into frequencies:

$$
\vec E(\vec r,t)=\frac{1}{2\pi}\int_{-\infty}^{+\infty}d\omega\,e^{-i\omega t}\vec E(\omega,\vec r),\qquad \vec P(\vec r,t)=\frac{1}{2\pi}\int_{-\infty}^{+\infty}d\omega\,e^{-i\omega t}\vec P(\omega,\vec r)
$$

and for a monochromatic wave we have $\vec P(\omega,\vec r)=\varepsilon_0\chi_e(\omega)\vec E(\omega,\vec r)$:

![Figure 411](/posts/electrodynamics-note/fig_411.png)

Hence we have

$$
\chi_e(\omega)=\int_0^\infty dt\,e^{i\omega t}f(t)=\chi_e^*(-\omega) .
$$

The integrand **decays in the upper half of the $\omega$ plane**; the earlier the $\vec E$, the smaller its influence on $\vec P$, $\lim_{t\to\infty}f(t)=0$.

> $\chi_e(\omega)$ exists and is analytic in the upper half of the $\omega$ plane, and $\lim_{t\to\infty}f(t)=0$ (the influence of $-\infty$ is extremely small).

**Cauchy Thm**

$$
\chi_e(\omega)=\frac{1}{2\pi i}\oint_{\text{upper half-plane contour}}d\omega'\,\frac{\chi_e(\omega')}{\omega'-\omega}=\frac{1}{2\pi i}\int_{-\infty}^{+\infty}d\omega'\,\frac{\chi_e(\omega')}{\omega'-\omega-i0^+}
$$

$$
\frac{1}{\omega'-\omega-i0^+}=\underbrace{P\frac{1}{\omega'-\omega}}_{\text{principal value}}+i\pi\delta(\omega'-\omega)
$$

$$
\chi_e(\omega)=\frac{1}{2\pi i}\int_{-\infty}^{+\infty}d\omega'\,\chi_e(\omega')P\frac{1}{\omega'-\omega}+\frac12\int_{-\infty}^{+\infty}\chi_e(\omega')\delta(\omega'-\omega)
$$

$\Rightarrow$

> **【Dispersion relation】**
>
> $$\chi_e(\omega)=\frac{1}{\pi i}\int_{-\infty}^{+\infty}d\omega'\,P\frac{\chi_e(\omega')}{\omega'-\omega}$$
>

This is an integral identity satisfied by the polarizability; because of the coefficient $\frac12$, this identity (derived from causality) relates the real and imaginary parts of $\chi_e(\omega)$.

**A special case**

$$
\chi_e=\frac{Ne^2}{m\varepsilon_0[\omega_0^2-\omega^2-i\omega\tilde\gamma]}=\frac{Ne^2[\omega_0^2-\omega^2+i\omega\tilde\gamma]}{m\varepsilon_0[(\omega_0^2-\omega^2)^2+\omega^2\tilde\gamma^2]}
$$

![Figure 412](/posts/electrodynamics-note/fig_412.png)

(Using $\int_{-\infty}^{+\infty}d\omega'\,P\frac{1}{\omega'-\omega}=0$.)

## References

1.  郭硕鸿. *电动力学*. 北京：高等教育出版社.

2.  L. D. Landau and E. M. Lifshitz. *The Classical Theory of Fields*. Oxford: Pergamon Press.
