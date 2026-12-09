---
title: "🥶Cold Atom Physics Note (1) | Single-Atom Spectra & the Two-Body Problem"
date: 2021-12-02T12:25:35+08:00
draft: false
math: true
tags: ["Cold Atoms", "AMO Physics", "Condensed Matter", "Handwritten Notes"]
categories: ["Physics Notes"]
---

It's been a long time since I last posted handwritten notes. This time they are my handwritten notes from Prof. Hui Zhai's course.

<!--more-->

The air conditioning and the seats at the IAS are way too comfortable, so my notes often black out in places. Please bear with me😅

This set of notes covers the basics of cold atom physics, including a lightning-speed review of single-atom spectra from atomic and molecular physics, and how to handle the general two-body problem～

I'll try to review it later and tidy it up into something more concise～💪

**Handwritten original (PDF):** [coldatom_01_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/coldatom_01/coldatom_01_handwritten.pdf)

**LaTeX typeset version (PDF):** [coldatom_01_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/coldatom_01/coldatom_01_latex.pdf)

> Originally published on Zhihu (in Chinese): <https://zhuanlan.zhihu.com/p/440330055>

---

2021-09-13

## Course Overview

Cold atoms $\to$ quantum many-body $\to$ **How to use QM?** Prerequisites: quantum / statistical mechanics, second quantization.

1.  Atomic Physics Basics

2.  Bosonic System (BEC)

3.  Fermionic System (BCS)

4.  Lattice Model

Main thread: Symmetry / Universality.

Course logistics: in week 16, an in-class quiz with 20 multiple-choice questions (A/B/C); homework by chapter (each chapter), handed in together with the exam (midterm or final). Exam $+$ homework $\xrightarrow{\text{weighted}}$ grade.

## 1 A Single Atom (A single particle)

Electrons $e^-$ move around the nucleus. We focus on the energy scales of the various interactions: **separation of energy scales**.

$$
\text{(1) Coulomb interaction}\ \xrightarrow{\ >10^{3}\ }\ \text{(2) SOC}\ \xrightarrow{\ >10^{3}\ }\ \text{(3) Hyperfine interaction}
$$

SOC stands for spin–orbit coupling; the energy scales of neighbouring items differ by more than $10^3$. Large separation! So we can discuss them one by one.

## 1.1 Coulomb Interaction

Includes two parts, nucleus–$e^-$ and $e^-$–$e^-$ (energy scale: eV, $\sim10^{14}$ Hz).

**(a) Nucleus–$e^-$ interaction.** **Central force field**:

$$
H_0=-\frac{\hbar^2\nabla^2}{2m^*}-\frac{Ze^2}{r}.
$$

Symmetry of Hamiltonian / wavefunction: under a symmetry operation $\hat T$

$$
H\xrightarrow{\ \hat T\ }H,\qquad \psi\xrightarrow{\ \hat T\ }e^{i\alpha}\psi .
$$

The symmetry of an eigenstate $\le$ the symmetry of the Hamiltonian.

- $|100\rangle$ ($|n\,l\,m\rangle$): spherical wavefunction, same symmetry as the Hamiltonian, no degeneracy.

- $|21m\rangle$, $m=+1,0,-1$: dumbbell-shaped wavefunction, different symmetry from the Hamiltonian, degenerate.

$E=E(n,l)$ actually depends only on $n$ $\Longrightarrow$ $1/r$ potential $\to$ $SO(4)$ symmetry.

![Figure 1](/posts/cold-atom-note-1/fig_1.png)

*Labels: 无屏蔽：同 = no screening: same, 简并 = degenerate.*

**(b) $e^-$–$e^-$ interaction.**

\(1\) **Screening** (Coulomb screening): the inner electrons $-(Z-1)e$ screen the nuclear charge $+Ze$. A distant electron ($r>r_\infty$) feels $-k/r$; a nearby one feels $-Ze/r$.

![Figure 2](/posts/cold-atom-note-1/fig_2.png)

Considering screening: $E_p>E_s$, so the s / p orbitals are no longer degenerate. The $e^-$–$e^-$ interaction lifts the degeneracy between different $l$.

![Figure 3](/posts/cold-atom-note-1/fig_3.png)

\(2\) Two electrons:

- 1 orbital, 2 $e^-$: the spins must be opposite, singlet, $S_{\rm tot}=0$.

- 2 orbitals, 2 $e^-$: can be a triplet state, $|\uparrow\uparrow\rangle$, $|\uparrow\downarrow\rangle+|\downarrow\uparrow\rangle$, $|\downarrow\downarrow\rangle$; then the spatial component is antisymmetric:

$$
\big[\psi_1(r_1)\psi_2(r_2)-\psi_1(r_2)\psi_2(r_1)\big]\xrightarrow{\ r_1\to r_2\ }0,
$$

The spatial part goes to 0 when the two electrons approach each other, so the Coulomb repulsion energy is smaller.

![Figure 4](/posts/cold-atom-note-1/fig_4.png)

> **[Hund's rule]**
>
> 2 orbitals, 2 electrons: $E_{\rm triplet}$ is lower (parallel spins, antisymmetric in space).

## 1.2 Spin–Orbit Coupling (SOC)

The $\vec S\cdot\vec L$ term in the Hamiltonian, $\sim10^{-3}$ eV, $\sim10^{11}$ Hz.

2 $e^-$ system: $\alpha_1\vec s_1\cdot\vec l_1+\alpha_2\vec s_2\cdot\vec l_2$.

The Coulomb interaction gives the splitting between $S=0$ and $S=1$ ($\sim1$ eV, with $S=1$ below). Within the Coulomb interaction, Hund's rule has already locked $S_{\rm tot}$, denoted by $\vec S_{\rm tot}$ ($\vec S$). Let $\vec S=\vec s_1+\vec s_2$, $\vec L=\vec l_1+\vec l_2$:

$$
\alpha_1\vec s_1\cdot\vec l_1+\alpha_2\vec s_2\cdot\vec l_2=\eta\,\vec S\cdot\vec L+(\cdots),
$$

where $\eta\,\vec S\cdot\vec L$ doesn't compete with Hund's rule, while the remainder $(\cdots)$ competes with Hund's rule.

$$
\vec J=\vec j_1+\vec j_2=\vec S+\vec L\quad\text{conserved}.
$$

## 1.3 Hyperfine Interaction

$\sim10^{-6}$ eV, $\sim10^{8}$–$10^{9}$ Hz. The nuclear spin $\vec I$ ($\vec S_{\rm nucleus}$) breaks the conservation of A.M. (the electronic angular momentum $\vec J$ is no longer conserved).

$$
\vec S\cdot\vec L=\tfrac12\big(\vec J^2-\vec S^2-\vec L^2\big)=\tfrac12\big[J(J+1)-S(S+1)-L(L+1)\big],
$$

$$
\alpha_1\vec S\cdot\vec I+\alpha_2\vec L\cdot\vec I=\alpha\,\vec J\cdot\vec I+\cdots,\qquad\text{the remainder competes with SOC.}
$$

## 2 Alkali and Alkaline-Earth Metals

**Alkali metals** (H, Li, Na, K, Rb, Cs).

- Ground state: $2s^1$, $S=\tfrac12$, $L=0$, ${}^2S_{1/2}$.

- 1st excited state: $2p^1$, $S=\tfrac12$, $L=1$. SOC splits it into ${}^2P_{1/2}$ and ${}^2P_{3/2}$ ($\sim10^{-3}$ eV), corresponding to the $D_1$, $D_2$ lines.

![Figure 5](/posts/cold-atom-note-1/fig_5.png)

**Alkaline-earth metals**: $ns^2$, $S=0$, $L=0$ ($\uparrow\downarrow$), spherical wave function, ground state ${}^1S_0$. 1st excited state: one electron excited from $s$ to $p$ ($S=0$ or $1$, $L=1$).

![Figure 6](/posts/cold-atom-note-1/fig_6.png)

*Labels: 自旋不同 = different spin.*

${}^1P_1\to{}^1S_0$ is a direct dipole coupling, short lifetime; ${}^3P_J\to{}^1S_0$ has a spin change, dipole forbidden, and can only decay by mixing with ${}^1P_1$ via SOC (same $J$); ${}^3P_0$ can only mix via hyperfine, $\tau\to\infty$.

> **[Clock state]**
>
> ${}^3P_0$ decays slowly and is used to build optical clocks, $\Delta\sim10^{-19}$ s.

## 3 Atom–Light Interaction

Alkali metals: the $L=1$, $S=\tfrac12$ level is split by SOC (fine structure) into ${}^2P_{3/2}$ ($J=\tfrac32$) and ${}^2P_{1/2}$ ($J=\tfrac12$), which still have degeneracy & hyperfine splitting; the ground state has $S=\tfrac12$, $L=0$.

Hilbert space $\to\ |g\rangle,\ |e_1\rangle,|e_2\rangle,\dots$, with projection operators

$$
P_g=|g\rangle\langle g|,\qquad P_e=\mathbb 1-|g\rangle\langle g| .
$$

$$
H_{\rm At}=E_{\rm ex}P_e+\alpha_f\,\vec S\cdot\vec L\qquad\text{($\alpha_f\vec S\cdot\vec L$ gives the $J=\tfrac12,\tfrac32$ splitting)}.
$$

An electron in an electromagnetic field: $\frac1{2m}(\vec p-\vec A)^2$. Atomic size $\ll$ wavelength of the EM wave, so $\vec A$ depends only on $t$:

$$
H=\frac1{2m}\big(\vec p+e\vec A(t)\big)^2 .
$$

Perform the unitary transformation

$$
U=e^{-ie\vec A(t)\cdot\vec r/\hbar},\qquad \nabla U=\Big(-\frac{ie\vec A(t)}{\hbar}\Big)U ,
$$

then

$$
\begin{aligned}
U^\dagger HU&=\frac1{2m}\big[U^\dagger(\vec p+e\vec A(t))U\big]^2=\frac1{2m}\big[U^\dagger\vec pU+e\vec A\big]^2\\
&=\frac1{2m}\Big[\vec p-i\hbar\cdot\Big(-\frac{i}{\hbar}e\vec A(t)\Big)+e\vec A\Big]^2=\frac1{2m}\vec p^{\,2}.
\end{aligned}
$$

The Schrödinger equation transforms accordingly:

$$
\begin{aligned}
&i\hbar\partial_t\psi=H\psi,\qquad U^\dagger(i\hbar\partial_t\psi)=U^\dagger HU(U^\dagger\psi)\\
\Rightarrow\ &i\hbar\partial_t(U^\dagger\psi)-i\hbar(\partial_tU^\dagger)\psi=(U^\dagger HU)(U^\dagger\psi).
\end{aligned}
$$

where $U^\dagger=e^{ie\vec A(t)\cdot\vec r/\hbar}$, $\vec E(t)=-\partial_t\vec A(t)$:

$$
\partial_tU^\dagger=\partial_t\big(\vec A(t)\cdot\vec r\big)\frac{ie}{\hbar}U^\dagger=-\vec E(t)\cdot\vec r\,\frac{ie}{\hbar}U^\dagger .
$$

Thus

$$
\frac{\vec p^{\,2}}{2m}(U^\dagger\psi)=i\hbar\partial_t(U^\dagger\psi)-e\vec E(t)\cdot\vec r\,(U^\dagger\psi),
$$

$$
\Big[\frac{\vec p^{\,2}}{2m}+e\vec E(t)\cdot\vec r\Big](U^\dagger\psi)=i\hbar\partial_t(U^\dagger\psi).
$$

Write $e\vec r=\vec d$. By parity:

$$
\langle g|\vec d|g\rangle=0\ \text{(s wave)},\quad \langle e|\vec d|e\rangle=0\ \text{(p wave, centrosymmetric)},\quad
\langle g|\vec d|e\rangle\neq0,\quad \langle e|\vec d|g\rangle\neq0 .
$$

$$
\hat H_d=\vec E\cdot\vec d=\sum_{j=x,y,z}d_jE_j^0\cos(\phi_j-\omega t).
$$

## 3.1 Rotating Wave Approximation

**Rotating wave approximation (RWA).** Take

$$
\begin{aligned}
\hat U(t)=e^{-i\omega tP_e}&=1+(-i\omega t)P_e+\tfrac12(-i\omega t)^2P_e^2+\cdots\\
&\overset{P_e^n=P_e}{=\!=\!=}P_g+P_e\big(1+(-i\omega t)+\tfrac12(-i\omega t)^2+\cdots\big)=P_g+P_ee^{-i\omega t}.
\end{aligned}
$$

$$
U^\dagger H_dU=\big(P_g+P_ee^{i\omega t}\big)\Big[\sum_{j=x,y,z}\hat d_jE_j^0\,\frac{e^{i(\phi_j-\omega t)}+e^{-i(\phi_j-\omega t)}}{2}\Big]\big(P_g+P_ee^{-i\omega t}\big).
$$

Using $\langle g| d|g\rangle=0$, $\langle e| d|e\rangle=0$:

$$
\begin{aligned}
U^\dagger H_dU&=P_g\Big(\sum_jd_jE_j^0\,\frac{e^{i(\phi_j-2\omega t)}+e^{-i\phi_j}}{2}\Big)P_e
+P_e\Big(\sum_jd_jE_j^0\,\frac{e^{i\phi_j}+e^{-i(\phi_j-2\omega t)}}{2}\Big)P_g .
\end{aligned}
$$

The terms containing $2\omega t$ oscillate rapidly and average to 0 over time. In the rotating wave approximation

$$
P_g\Big(\sum_jd_jE_j^0\frac{e^{-i\phi_j}}{2}\Big)P_e+P_e\Big(\sum_jd_jE_j^0\frac{e^{i\phi_j}}{2}\Big)P_g .
$$

Define $\mathcal E_j=E_j^0e^{i\phi_j}$; then

$$
\hat H_d\approx\frac12\sum_{j=x,y,z}\big(\mathcal E_j^*P_gd_jP_e+\mathcal E_jP_ed_jP_g\big).
$$

After the unitary transformation, the time dependence has been moved into $U$.

**Detuning.** $\Delta=E_{\rm ex}-\hbar\omega$. From the quantum-optics point of view, the second-order process has two paths:

![Figure 7](/posts/cold-atom-note-1/fig_7.png)

*Labels: 比较小） = relatively small).*

In perturbation theory, $\dfrac{\langle 0|\hat V|n\rangle\langle n|\hat V|0\rangle}{E_n-E_0}$: the intermediate state itself does not conserve energy, but such processes can still happen in a quantum system. Rotating wave approx. $\to$ physically removes the processes that do not conserve energy.

## 3.2 Effective Hamiltonian

$$
H_d=\vec E\cdot\vec d=\sum_{j=x,y,z}d_jE_j^0\cos(\phi_j-\omega t)\approx\frac12\sum_{j=x,y,z}\big(\mathcal E_j^*P_gd_jP_e+\mathcal E_jP_ed_jP_g\big).
$$

Second-order perturbation (2nd perturbation):

$$
H_{\rm eff}=-P_g\hat H_dP_e\hat H_{\rm At}^{-1}P_e\hat H_dP_g=-\frac14\sum_{i,j}\mathcal E_i^*\big[d_i\hat H_{\rm At}^{-1}d_j\big]\mathcal E_j,
\qquad D_{ij}\equiv d_i\hat H_{\rm At}^{-1}d_j .
$$

$\mathcal E_i^*,\mathcal E_j$: properties of the light (polarization); $D_{ij}$: properties of the atom.

$\Delta=E_{\rm ex}-\hbar\omega$. In QFT the excited state has a finite lifetime $\to E_{\rm ex}\in\mathbb C$.

## Review: Atom–light interaction

$$
\hat H=\underbrace{\hat H_A}_{\text{atom}}+\underbrace{\hat H_d}_{\text{dipole}},\qquad \hat{\vec d}=-e\hat{\vec r},
$$

$$
\left\{\begin{aligned}
\hat H_A&=E_{\rm ex}\hat P_e+\alpha_f\vec S\cdot\vec L\\
\hat H_d&=\sum_{j=x,y,z}\hat d_j\cdot E_j^0\cos(\omega t-\phi_j)
\end{aligned}\right.
\qquad\text{($E_j^0$ amplitude, $\omega$ freq., $\phi_j$ phase)}
$$

After the rotating wave approximation (RWA):

$$
\left\{\begin{aligned}
\hat H_A&=\Delta P_e+\alpha_f\hat{\vec S}\cdot\hat{\vec L},\qquad \Delta=E_{\rm ex}-\hbar\omega\ \text{(detuning)}\\
\hat H_d&=\frac12\sum_{j=x,y,z}\big(\mathcal E_j^*P_gd_jP_e+\text{h.c.}\big),\qquad \mathcal E_j=E_j^0e^{i\phi_j}
\end{aligned}\right.
$$

**Example 1** Polarization: linear polarized light $\vec{\mathcal E}=\hat e_x$; $\vec{\mathcal E}=\frac1{\sqrt2}E_0(\hat e_x+\hat e_y)$; $\vec{\mathcal E}=\frac1{\sqrt2}E_0(\hat e_x+i\hat e_y)$ (circular polarization).

![Figure 8](/posts/cold-atom-note-1/fig_8.png)

**From quantum optics view.** $|g\rangle|N\rangle\to|e\rangle|N-1\rangle\to|g\rangle|N\rangle$ (energy denominator $E_{\rm ex}-\hbar\omega$) and $|g\rangle|N\rangle\to|e\rangle|N+1\rangle\to|g\rangle|N\rangle$ (energy denominator $E_{\rm ex}+\hbar\omega$); the latter is neglected when $E_{\rm ex}\sim\hbar\omega$.

> **[Second-order perturbation $\to$ effective Hamiltonian]**
> 
> $$\hat H_{\rm eff}=-P_g\hat H_dP_e\hat H_A^{-1}P_e\hat H_dP_g=-\frac14\sum_{i,j=x,y,z}\mathcal E_i^*D_{ij}\mathcal E_j ,$$
>
> The $P_g=|g\rangle\langle g|$ at both ends are projections.
>

**Simplified cases.**

1.  $\alpha_f=0$ (no SOC): $D_{ij}\propto\delta_{ij}$, so $\hat H_{\rm eff}=-\frac14\mathcal E_i^*D_{ij}\mathcal E_j=u_s|E|^2$, a scalar potential.

2.  $\alpha_f\neq0$: deal with $P_e\hat H_A^{-1}P_e$,

$$
P_e\hat H_A^{-1}P_e=\frac{P_e^2}{\Delta P_e+\alpha_f\vec S\cdot\vec L}\ \xrightarrow{\ \alpha_f/\Delta\ll1\ }\ \frac1\Delta P_e-\frac{\alpha_f}{\Delta^2}\vec S\cdot\vec L ,
$$

then ($P_e=1-P_g$)

$$
D_{ij}=\underbrace{P_gd_i\frac1\Delta d_jP_g}_{\text{scalar potential}}-\frac{\alpha_f}{\Delta^2}P_gd_i(\hat{\vec S}\cdot\hat{\vec L})d_jP_g .
$$

In the second term

$$
\begin{aligned}
      P_gd_i(\hat{\vec S}\cdot\hat{\vec L})d_jP_g&=\underbrace{P_g(\hat{\vec S}\cdot\hat{\vec L})d_id_jP_g}_{=0}-P_g\big[\hat{\vec S}\cdot\hat{\vec L},d_i\big]d_jP_g
      \qquad(\hat{\vec S}\cdot\hat{\vec L}=\textstyle\sum_{l=x,y,z}S_lL_l)\\
      &=-\sum_{l=x,y,z}S_l\,P_g[L_l,d_i]d_jP_g,\qquad [L_l,d_i]=i\hbar\,\varepsilon_{lim}d_m .
      \end{aligned}
$$

> **[Scalar and vector potentials ($\alpha_f\neq0$, $\alpha_f/\Delta\ll1$)]**
> 
> $$H_{\rm eff}=\underbrace{u_s|E|^2}_{\text{scalar potential}}+\underbrace{iu_v\big(\vec{\mathcal E}^*\times\vec{\mathcal E}\big)}_{\text{vector potential}}\cdot\vec S .$$
>
> The scalar potential depends only on the amplitude; the vector potential depends on the polarization state, and linear polarized $\Rightarrow0$. Effective magnetic field $\vec B_{\rm eff}=iu_v(\vec{\mathcal E}^*\times\vec{\mathcal E})$.
>

This can be used to simulate a strong $\vec B$ field. Non-zero spin particle in twisting Zeeman field $\Longleftrightarrow$ AB effect.

## 4 Two-Body Interaction (Chap. 2 Two-body interaction)

We no longer deal with the internal structure of atoms, and consider the interaction between atoms (treated as point particles).

- Between electrons: Coulomb (charged);

- between atoms: van der Waals (neutral).

![Figure 9](/posts/cold-atom-note-1/fig_9.png)

*Labels: 排斥部分 = repulsive part, 吸引势很大 = strongly attractive potential, 吸引部分 = attractive part, 有限力程 = finite range.*

Features:

1.  **Short range**: there is a finite interaction range $r_0$.

2.  **Dilute**: the (mean) interparticle distance $d\gg r_0$.

3.  **Low energy / ultracold**: atomic kinetic energy $\frac{\hbar^2k^2}{2m}$. The energy scale set by the range

$$
\frac{\hbar^2}{mr_0^2}\gg\frac{\hbar^2k^2}{2m}\iff kr_0\ll1\quad\text{(de Broglie wavelength }\gg\text{ range)}.
$$

Almost non-interacting!?

## 4.1 Schrödinger Equation for Scattering States

Reduced mass (effective mass) $\bar m=m/2$:

$$
\Big[-\frac{\hbar^2}{2\bar m}\nabla^2+V(r)\Big]\psi=E\psi .
$$

**Partial wave method** ($m=0$):

$$
\psi(\vec r)=\sum_{l=0}^{\infty}\frac{\chi_{kl}(r)}{kr}P_l(\cos\theta),\qquad\text{}\chi_{kl}\text{: radial wave function}.
$$

$k$ labels the energy, $E=\dfrac{\hbar^2k^2}{2\bar m}>0$, scattering state. $\chi_{kl}$ satisfies the radial Schrödinger equation

$$
\chi_{kl}''(r)-\frac{l(l+1)}{r^2}\chi_{kl}+\frac{2\bar m}{\hbar^2}\big(E-V(r)\big)\chi_{kl}=0 .
$$

$l=0$ (s wave) and $r>r_0$ ($V=0$) $\Rightarrow$ $\dfrac{d^2\chi_{k0}}{dr^2}+k^2\chi_{k0}=0$. Take the solution

$$
\chi_{k0}=\sin(kr+\delta_k)\qquad\text{(valid in most of the region)},
$$

$\delta_k$ is the **scattering phase shift**; it depends on the specific form of the scattering potential and on the short-range information, and is fixed by the boundary condition. All the information about the short-range interaction is kept in $\delta_k$.

Boundary condition at $r=r_0$:

$$
\frac{\chi'}{\chi}\Big|_{r=r_0}\Rightarrow\frac{k\cos(kr+\delta_k)}{\sin(kr+\delta_k)}\Big|_{r=r_0}\ \cong\ \frac{k}{\tan\delta_k}
=\frac{\chi'(r< r_0)}{\chi(r< r_0)}\Big|_{r\to r_0^-},
$$

where "$\cong$" follows from the low-energy assumption $kr_0\ll1$.

But the short-range $V(r)$ is complicated. Approximate $\bar V\gg\frac{\hbar^2k^2}{2m}$: for the s wave with $|\bar V|\gg|E|$, both the $\frac{l(l+1)}{r^2}$ term and the $E$ term in the radial equation can be dropped. So $\chi(r< r_0)$ is almost independent of $E$, and thus

$$
\frac{\chi'(r< r_0)}{\chi(r< r_0)}\Big|_{r=r_0}=\text{Const}\equiv-\frac1{a_s}.
$$

> **[Scattering length $a_s$]**
>
> The key parameter characterizing scattering. A manifestation of universality: a few parameters $\to$ a large class of phenomena, without caring about the details of the short-range potential.
> 
> $$a_s\ \text{the same}\ \to\ \delta_k\ \text{the same}\ \to\ \text{same low-energy physics (universality)}.$$
>

## Review: Scattering length

2021-09-29

Hypothesis: (1) short range ($\exists\,r_0$); (2) dilute ($\bar d\gg r_0$); (3) low energy / ultracold ($kr_0\ll1$, $T=\frac{\hbar^2k^2}{2m}$).

Partial wave method, $l=0$, $r>r_0$:

$$
\psi_s=\frac{\sin(kr+\delta_k)}{kr},\qquad\text{}\delta_k\text{ contains all the information about the short-range potential}.
$$

$\delta_k$ is fixed by the boundary condition:

$$
\underbrace{\frac{\chi'}{\chi}\Big|_{r\to r_0^+}}_{=k\cot\delta_k\ (kr_0\ll1)}=\underbrace{\frac{\chi'}{\chi}\Big|_{r\to r_0^-}}_{=-1/a_s\ (|E|\ll V)} .
$$

> **[Scattering length]**
> 
> $$k\cot\delta_k=-\frac1{a_s}$$
>
> **This gives a universal description of low-energy physics.**
>

Atoms spend most of their time at $d\gg r_0$, where only $\delta_k$ matters:

$$
\tan\delta_k=-ka_s\ \begin{cases}\approx\delta_k, & k\ll1/a_s\\ \to\pm\infty\ \Rightarrow\ \delta_k=\pm\frac\pi2, & k\gg1/a_s\end{cases}
$$

![Figure 10](/posts/cold-atom-note-1/fig_10.png)

**Geometric meaning of $a_s$.**

$$
\chi(r)=\sin(kr+\delta_k)\overset{kr\ll1}{=}\sin\delta_k+(\cos\delta_k)kr+\cdots\ \propto\ 1+\frac{k}{\tan\delta_k}r=1-\frac{r}{a_s}.
$$

$r=a_s$ $\Rightarrow$ node (of the wave function): $a_s$ is the zero of the linearly extrapolated outer wave function.

**Example 1** Toy model: square well. A square well of depth $V$ and width $r_0$, with $\psi(r=0)=0$. Inside the well $|E|\ll V$ (in units with $2\bar m/\hbar^2=1$):

$$
\frac{d^2\chi}{dr^2}+V\chi=0,\qquad \chi=\sin(\sqrt V\,r).
$$

![Figure 11](/posts/cold-atom-note-1/fig_11.png)

*Labels: 浅阱 = shallow well, 平台： = plateau:, 在 = at.*

As $V$ grows, $a_s$ decreases from $0$ to $-\infty$ ((2)), then decreases again from $+\infty$ ((3)), passes through $0$ ((4)) ... and repeats periodically:

![Figure 12](/posts/cold-atom-note-1/fig_12.png)

A given $a_s$ can correspond to different $V$ $\to$ universality of low-energy scattering.

## 4.2 Bound States

Scattering states have $E>0$; **bound states** have $E<0$. s-wave Schrödinger equation

$$
\frac{d^2\chi}{dr^2}+\frac{2\bar m}{\hbar^2}\big(E-V(r)\big)\chi=0 .
$$

$E=-|E|<0$, $r>r_0$:

$$
\frac{d^2\chi}{dr^2}=\frac{2\bar m|E|}{\hbar^2}\chi\ \longrightarrow\ \chi\propto e^{\kappa r}\ \text{or}\ \chi\propto e^{-\kappa r}\quad\text{(only the non-divergent term }e^{-\kappa r}\text{ is allowed)}.
$$

Boundary (low energy on both sides):

$$
\frac{\chi'}{\chi}\Big|_{r\to r_0^+}=-\sqrt{\frac{2\bar m|E|}{\hbar^2}}=\frac{\chi'}{\chi}\Big|_{r\to r_0^-}=-\frac1{a_s},\qquad \bar m=\frac m2\ \text{(reduced mass)}.
$$

> **[Bound-state energy]**
>
> No solution for $a_s<0$; a bound state exists only for $a_s>0$:
> 
> $$E=-\frac{\hbar^2}{2\bar ma_s^2}=-\frac{\hbar^2}{ma_s^2}.$$
>
> Given $a_s$ $\to$ the bound-state energy can take only one value.
>

![Figure 13](/posts/cold-atom-note-1/fig_13.png)

*Labels: 虚线） = dashed line), 分支：有 = branch: has, 离开低能态 = leaves the low-energy regime.*

![Figure 14](/posts/cold-atom-note-1/fig_14.png)

> **[Scattering resonance]**
>
> $a_s\to\pm\infty$: emergence of zero-energy bound state.

**Summary.** The scattering length can take continuous values; $a_s$ has a definite relation to the bound state.

## 4.3 Scattering Amplitude and Cross Section

$a_s\sim$ scattering intensity? Two-body scattering strength $\to$ **scattering amplitude** $f$.

![Figure 15](/posts/cold-atom-note-1/fig_15.png)

Expand the plane wave in partial waves:

$$
\psi=\frac1{2ikr}\Big[\sum_{l=0}^{\infty}(2l+1)\,i^lP_l(\cos\theta)\big(e^{i(kr-\frac{\pi l}2)}-e^{-i(kr-\frac{\pi l}2)}\big)\Big]+f(\theta)\frac{e^{ikr}}{r}.
$$

Take the s-wave component:

$$
\psi_s=\frac{e^{ikr}(1+2ikf_s)-e^{-ikr}}{2ikr}.
$$

Comparing with the earlier s-wave solution

$$
\psi_s\propto\frac{\sin(kr+\delta_k)}{kr}=e^{-i\delta_k}\,\frac{e^{ikr}e^{i2\delta_k}-e^{-ikr}}{2ikr},
$$

we get

$$
1+2ikf_s=e^{i2\delta_k}.
$$

Thus

$$
\begin{aligned}
f_s&=\frac{e^{i2\delta_k}-1}{2ik}=\frac{\cos(2\delta_k)+i\sin(2\delta_k)-1}{2ik}=\frac{\sin\delta_k(-\sin\delta_k+i\cos\delta_k)}{ik}\\
&=-\frac{1}{ik\big(1+\frac{i}{\tan\delta_k}\big)}=-\frac{1}{ik+\frac1{a_s}}=-\frac{a_s}{1+ika_s}.
\end{aligned}
$$

> **[Scattering cross section]**
> 
> $$\sigma=4\pi|f|^2=\begin{cases}4\pi|a_s|^2\propto|a_s|^2, & ka_s\ll1\\[2pt] \dfrac{4\pi}{k^2}, & ka_s\gg1\ \text{(resonance)}\end{cases}$$
>

![Figure 16](/posts/cold-atom-note-1/fig_16.png)

## 4.4 Why $-1/a_s$?

$a_s>0\Rightarrow$ repulsive?  $\checkmark$

**Example 2** Hard-sphere model: $V(r)=\infty$ ($r< r_0$), $V=0$ ($r>r_0$). For $r>r_0$ the solution is still $\chi(r)=\sin(kr+\delta_k)$, with boundary condition $\chi(r_0)=0$, so

$$
\chi(r)=\sin\big(k(r-r_0)\big),\qquad \delta_k=-kr_0\ (\ll1)\quad\text{(gas: }r_0\ll2\pi/k\text{)}.
$$

So in the linear regime $\tan\delta_k\approx\delta_k=-ka_s$ $\Rightarrow$ for the hard-sphere model $a_s=r_0>0$, corresponding to repulsion.

**Another view.** Only $\delta_k$ matters, even though the $V(r)$ behave so differently:

![Figure 17](/posts/cold-atom-note-1/fig_17.png)

*Labels: 刚球 = hard sphere, 方势阱 = square well.*

**$a_s>0$, bound state?**

- $a_s>0\overset{\ ka_s\ll1\ }{\Longrightarrow}$ repulsive; for the hard sphere $|E|=\big|-\frac{\hbar^2}{ma_s^2}\big|\gg\frac{\hbar^2k^2}{2m}$ ($ka_s\ll1$), so the bound state is not in the low-energy regime.

- $E_{\rm bound}\to0$: resonance, corresponding to a shrinking linear regime.

> **[Brief summary]**
>
> For $ka_s\ll1$, $a_s>0\to$ repulsive; near resonance, $a_s\to\pm\infty\to$ BCS–BEC crossover.

## 4.5 Universality Revisited

Scattering length $a_s$ $\to$ (only) universality in low-E physics: we only need a few parameters like $a_s$.

$$
\text{Low-}E:\ \begin{cases}E>0 & \text{scattering state (only phase shift }\delta_k\text{ matters)}\\ E<0 & \text{bound state }E_b=-\dfrac{\hbar^2}{ma_s^2}\ (a_s>0)\end{cases}
$$

![Figure 18](/posts/cold-atom-note-1/fig_18.png)

Near the resonance: deviation from low-E.

**Relation between $a_s$ and $f_s$** ($f_s$: scattering amplitude):

$$
f_s=-\frac{1}{\frac1{a_s}+ik}\ \xrightarrow{\ ka_s\ll1\ }\ -a_s,\qquad \sigma\propto a_s^2 .
$$

**Relation between $a_s$ and a repulsive potential** ($ka_s\ll1$). Hard core model: within radius $R$, $V=\infty$, $\delta_k=-Rk$. The discussion above applies to the linear region of the $a_s(V_0)$ curve far from resonance; near scattering resonance, the discussion above fails.

## 4.6 Zero-Range Models

Normal short-range potential: the information inside $r_0$ is fully contained in $\delta_k$. We would rather simplify the model and discuss a potential with locality, i.e. $r_0\to0$.

$$
\Big[-\frac{\hbar^2\nabla^2}{2\bar m}+V(r)\Big]\psi=E\psi .
$$

> **[Pseudo-potential]**
>
> Replace the real potential by a pseudo-potential with the same $\delta_k$ (at low energy) that also has locality. (In solid-state physics one requires the same band structure $E(k)$.)

$$
\psi=\frac{\sin(kr+\delta_k)}{r}=\frac{\chi(r)}{r},\qquad \chi(r)\xrightarrow{\ r\to0\ }1-\frac{r}{a_s},
$$

$r=a_s$ is a node of the radial wave function. Thus $\psi\xrightarrow{\ r\to0\ }\frac1r-\frac1{a_s}$.

If $V(r)\propto\delta(r)$: $\psi(r\to0)V(r\to0)\to\infty\times\infty$, **that's a problem!**

Use instead $V(r)\propto\delta(r)\hat O$, with $\hat O$ an operator that removes the $1/r$. Take $\hat O=\partial_rr$ (**Fermi pseudo-potential**):

$$
\hat O\Big(\frac1r-\frac1{a_s}\Big)=\partial_r\Big(r\cdot\Big(\frac1r-\frac1{a_s}\Big)\Big)=-\frac1{a_s}.
$$

$$
V(r)\psi(r)=\big[\delta(r)\partial_rr\big]\Big(\frac1r-\frac1{a_s}+\cdots\Big),\qquad
-\frac{\hbar^2\nabla^2}{2\bar m}\Big(\frac1r-\frac1{a_s}+\cdots\Big)=\frac{2\pi\hbar^2}{\bar m}\delta(r).
$$

$1/r$ acts like a "point charge": $\nabla^2\frac1r=-4\pi\delta(\vec r)$. We want that, after $\big[-\frac{\hbar^2\nabla^2}{2\bar m}+V(r)\big]$ acts on $\psi$, the $\delta(r)$ terms cancel, then

> **[Fermi pseudo-potential]**
> 
> $$V(r)=\frac{2\pi\hbar^2a_s}{\bar m}\,\delta(r)\,\partial_rr .$$
>

Complicated!

## 4.7 Second Quantization and the $T$ Matrix

First set $V(r)=g\,\delta(r)$ and treat it in second quantization. e.g. spin-$\tfrac12$ fermions:

$$
\hat{\mathcal H}=\underbrace{\int d^3r\,\hat\psi_\sigma^\dagger(\vec r)\Big(-\frac{\hbar^2\nabla^2}{2m}\Big)\hat\psi_\sigma(\vec r)}_{\text{kinetic term: single-body operator}}
+\int d^3r_1d^3r_2\,\hat\psi_\uparrow^\dagger(\vec r_1)\hat\psi_\downarrow^\dagger(\vec r_2)V(\vec r_1,\vec r_2)\hat\psi_\downarrow(\vec r_2)\hat\psi_\uparrow(\vec r_1),
$$

$\hat\psi_\sigma^{(\dagger)}(\vec r)$: field operator, annihilates (creates) at $\vec r$ a fermion with spin $\sigma$.

If $V(r)=g\delta(r)$ $\to$ $V(\vec r_1,\vec r_2)=V(\vec r_1-\vec r_2)=g\,\delta(\vec r_1-\vec r_2)$, then

$$
\hat{\mathcal H}=\int d^3r\,\hat\psi_\sigma^\dagger(\vec r)\Big(-\frac{\hbar^2\nabla^2}{2m}\Big)\hat\psi_\sigma(\vec r)+g\int d^3r\,\hat\psi_\uparrow^\dagger(\vec r)\hat\psi_\downarrow^\dagger(\vec r)\hat\psi_\downarrow(\vec r)\hat\psi_\uparrow(\vec r).
$$

Go to $k$-space (essentially a change of basis between $r$-space and $k$-space): $\hat\psi_\sigma(\vec r)=\int d^3k\,e^{i\vec k\cdot\vec r}\hat\psi_\sigma(\vec k)$. Since the system has translation symmetry $\to$ the total momentum is conserved in scattering.

$$
\hat{\mathcal H}=\sum_{\vec k}\frac{\hbar^2k^2}{2m}\hat\psi_\sigma^\dagger(\vec k)\hat\psi_\sigma(\vec k)
+\frac gV\sum_{\vec K,\vec k_1,\vec k_2}\hat\psi_\uparrow^\dagger\big(\tfrac{\vec K}2+\vec k_1\big)\hat\psi_\downarrow^\dagger\big(\tfrac{\vec K}2-\vec k_1\big)\hat\psi_\downarrow\big(\tfrac{\vec K}2-\vec k_2\big)\hat\psi_\uparrow\big(\tfrac{\vec K}2+\vec k_2\big).
$$

Two-body problem: go to the center-of-mass frame $\vec K=0$ (let $\vec k_1=\vec k_2$). **Ladder diagram**:

![Figure 19](/posts/cold-atom-note-1/fig_19.png)

$$
T_2(E)=g+\underbrace{\frac1V\sum_{\vec p}\frac{\langle\ |\,V\,|p\rangle\langle p|\,V\,|\ \rangle}{E-\frac{\hbar^2p^2}{2\bar m}}}_{\text{second-order perturbation}}+\cdots
=g+\frac1V\sum_{\vec p}g\frac{1}{E-\frac{\hbar^2p^2}{2\bar m}}g+\cdots
=\frac{1}{\dfrac1g-\dfrac1V\displaystyle\sum_{\vec p}\frac{1}{E-\frac{\hbar^2p^2}{2\bar m}}}.
$$

**Something goes wrong.**

$$
\frac1V\sum_{\vec p}\frac{1}{E-\frac{\hbar^2p^2}{2\bar m}}=\frac{4\pi}{(2\pi)^3}\int_0^{+\infty}p^2dp\,\frac{1}{E-\frac{\hbar^2p^2}{2\bar m}}\ \xrightarrow{\ p\to\infty\ }\ \propto\int dp .
$$

- Divergence at high energy: **ultraviolet divergence** (divergence at the upper limit), showing that something goes wrong at short range (high energy);

- there is also an **infrared divergence** (divergence at the lower limit), showing that something goes wrong at long range (low energy).

Reason: $\delta(\vec r)$ is uniform in $k$ space, so $V(k)$ is independent of $k$ (even if $p$ is large!).

![Figure 20](/posts/cold-atom-note-1/fig_20.png)

## References

1.  翟荟. 冷原子物理（课程）. 清华大学高等研究院, 2021 年秋季学期.

2.  Hui Zhai. *Ultracold Atomic Physics*. Cambridge University Press, 2021.
