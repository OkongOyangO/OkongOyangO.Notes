---
title: "🤗Cold Atom Physics Note (4) | Optical Lattices and Topological Insulators"
date: 2021-12-07T11:38:39+08:00
draft: false
math: true
tags: ["Cold Atoms", "AMO Physics", "Condensed Matter", "Handwritten Notes"]
categories: ["Physics Notes"]
---

Continuing-uing-uing-uing with my notes from Prof. Hui Zhai's **Cold Atom Physics** course. This update is part four of the notes: optical lattices and topological insulators.

<!--more-->

Optical lattices are an important part of cold-atom experiments. Concretely, they rely on electromagnetic fields with a spatially periodic distribution to simulate lattice potentials like those in real solids, and thereby realize and test, to some extent, a number of models from condensed matter theory.

This chapter mainly covers: a quick review of band theory, a review of the nearly-free-electron and tight-binding approximations, a detailed analysis of the band structure, symmetries and band topology of the honeycomb lattice, and the theoretical basis for realizing optical lattices in experiments.

The IAS lectures were pretty soporific, but coffee got me through, and the notes are more or less complete (?). I didn't doze off for too long either (?)

The first three parts are here～

Friends interested in discussing, or **any experts willing to take me under their wing**, please don't hesitate to enlighten me!!!

With finals approaching it is hard to type up well formatted notes, so please bear with me, dear readers and experts～ **I will update when I have time, I will, I will (TAT)**

[Cold Atom Physics Note (1) | Single-Atom Spectra & the Two-Body Problem]({{< relref "/posts/Cold-Atom-Note-1.md" >}})

[Cold Atom Physics Note (2) | Interacting Boson Systems]({{< relref "/posts/Cold-Atom-Note-2.md" >}})

[Cold Atom Physics Note (3) | Interacting Fermion Systems]({{< relref "/posts/Cold-Atom-Note-3.md" >}})

**Handwritten original (PDF):** [coldatom_04_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/coldatom_04/coldatom_04_handwritten.pdf)

**LaTeX typeset version (PDF):** [coldatom_04_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/coldatom_04/coldatom_04_latex.pdf)

> Originally published on Zhihu (in Chinese): <https://zhuanlan.zhihu.com/p/442180621>

---

## 1　Level Repulsion and Energy Bands

**Level repulsion.**

$$
\begin{pmatrix}\varepsilon&\Delta\\ \Delta&-\varepsilon\end{pmatrix}\ \longrightarrow\ \begin{pmatrix}+\sqrt{\varepsilon^2+\Delta^2}&\\ &-\sqrt{\varepsilon^2+\Delta^2}\end{pmatrix}
$$

**Density of states (DoS).** Free particle: there are states at all energies; lattice: a **band gap** appears, with no states inside the gap.

![Figure 1](/posts/cold-atom-note-4/fig_1.png)

*Labels: 所有能量均有态 = states at all energies, 能隙中没有态 = no states in the gap.*

**Classification of insulators.**

$$
\text{Insulator}\begin{cases}
\text{Band Insulator: band gap}\ \begin{cases}\text{topological}\\ \text{topological trivial}\end{cases}\ \text{(according to the topology of the filled bands)}\\[12pt]
\text{Mott Insulator: interaction between particles}\ \to\ \text{topological? (open research)}
\end{cases}
$$

Being an insulator has nothing to do with statistics; we only care about charge excitations.

## 2　Wannier Functions

The Bloch wave function $|\psi^{(0)}\rangle$ is extended. We need a localized set for a better approximation, one that is better suited to expressing interactions.

$$
\psi^m_k(x)=\frac1{\sqrt L}\sum_n u^m_n(k)\,e^{i(k+2nk_0)x} .
$$

Fixing the band index $m$, define the **Wannier function**

$$
w_m(x-x_i)=\frac1{\sqrt L}\sum_{k\in\text{1BZ}}e^{-ikx_i}\,\psi^m_k(x) .
$$

It is just a Fourier transform of the Bloch wave functions, so the functions are still orthogonal: they form a complete orthonormal set of translated functions.

![Figure 2](/posts/cold-atom-note-4/fig_2.png)

The symmetry of Wannier functions is similar to that of atomic orbitals.

Take the **maximally localized** Wannier functions, so that $J^m_{ij}$ decays exponentially:

$$
J^m_{ij}=-\int dx\,w_m(x-x_i)\Big(-\frac{\hbar^2\nabla^2}{2m}+V(x)\Big)w_m(x-x_j) .
$$

$$
\hat H=-J\sum\hat c_i^\dagger\hat c_j\ \longrightarrow\ H=\sum_k(-2J\cos k)\,\hat c_k^\dagger\hat c_k\qquad\Rightarrow\qquad\text{band width }4J .
$$

## 3　Honeycomb Lattice (2021-11-24)

![Figure 3](/posts/cold-atom-note-4/fig_3.png)

**Honeycomb lattice**: choose the Wannier functions to be maximally localized $\to$ **tight binding limit**,

$$
\hat H=-J\sum_{\langle i,j\rangle}\hat c_i^\dagger\hat c_j\qquad\text{(nearest-neighbor hopping only)}.
$$

A unit cell contains 2 atoms (2 sites), which gives a discrete translation symmetry:

$$
\vec a_1=(0,\sqrt3)\,a,\qquad \vec a_2=\Big(\tfrac32,-\tfrac{\sqrt3}2\Big)a,
$$

$$
\vec a_3=\Big(-\tfrac32,-\tfrac{\sqrt3}2\Big)a .
$$

For a square lattice, 1 unit cell has only 1 site.

The **reciprocal lattice vectors** satisfy $\vec b_i\cdot\vec a_j=2\pi\delta_{ij}$, $i,j\in\{1,2\}$:

$$
\vec b_1=\frac{2\pi}a\Big(\frac13,\frac1{\sqrt3}\Big),\qquad \vec b_2=\frac{2\pi}a\Big(\frac23,0\Big).
$$

Here $\vec b_1,\vec b_2$ play the same role as $2k_0$ (in 1D). Construct the 2D 1BZ from $\vec b_1,\vec b_2$.

![Figure 4](/posts/cold-atom-note-4/fig_4.png)

$$
K=\frac{2\pi}a\Big(0,\frac2{3\sqrt3}\Big),\qquad K'=\frac{2\pi}a\Big(0,-\frac2{3\sqrt3}\Big).
$$

The three $K$ points are equivalent, and so are the three $K'$ points.

## 4　Tight-Binding Model

Formally $\hat H=-J\sum_{\langle i,j\rangle}\hat c_i^\dagger\hat c_j$, and each $A$ is connected to 3 $B$'s. Now do a Fourier transform. But a single site does not have discrete translation symmetry; to introduce the quantum number of the quasi-momentum $k$, we must introduce the $A$ and $B$ **sublattices**. Thus

$$
\hat H=\sum_k\begin{pmatrix}\hat c_{Ak}^\dagger&\hat c_{Bk}^\dagger\end{pmatrix}\mathcal H(k)\begin{pmatrix}\hat c_{Ak}\\ \hat c_{Bk}\end{pmatrix},\qquad
\mathcal H(\vec k)=-J\begin{pmatrix}0&1+e^{i\vec k\cdot\vec a_3}+e^{-i\vec k\cdot\vec a_2}\\ 1+e^{-i\vec k\cdot\vec a_3}+e^{i\vec k\cdot\vec a_2}&0\end{pmatrix}.
$$

The three terms in the upper-right entry correspond to the three nearest neighbors of $A$, all of type $B$: the $B$ in the same cell; shifting by $-\vec a_3$, the $B$ in that cell; shifting by $\vec a_2$, the $B$ in that cell. The lower-left entry is the h.c.

![Figure 5](/posts/cold-atom-note-4/fig_5.png)

*Labels: 同一 = same, 的 = of, 平移 = translated by.*

Expand in Pauli matrices:

$$
\mathcal H(\vec k)=B_0(\vec k)\,\mathbb I+\vec B(\vec k)\cdot\vec\sigma.
$$

This is like a magnetic field acting on a spin: view it as a (pseudo) spin with 2 eigenstates. The corresponding eigenenergies are

$$
\varepsilon(\vec k)=B_0(\vec k)\pm|\vec B(\vec k)|\quad\Rightarrow\quad\text{2 bands},\qquad \hat B(\vec k)=\frac{\vec B(\vec k)}{|\vec B(\vec k)|}.
$$

Take the real and imaginary parts of the upper-right element ($\mathcal H_{12}=B_x-iB_y$):

$$
B_x(\vec k)=-J\big[1+\cos(\vec k\cdot\vec a_3)+\cos(\vec k\cdot\vec a_2)\big],\qquad B_y(\vec k)=J\big[\sin(\vec k\cdot\vec a_3)-\sin(\vec k\cdot\vec a_2)\big].
$$

Explicitly:

$$
\begin{aligned}
B_x(\vec k)&=-J\Big[1+\cos\Big(\tfrac32k_x+\tfrac{\sqrt3}2k_y\Big)+\cos\Big(\tfrac32k_x-\tfrac{\sqrt3}2k_y\Big)\Big],\\
B_y(\vec k)&=J\Big[\sin\Big(-\tfrac32k_x-\tfrac{\sqrt3}2k_y\Big)-\sin\Big(\tfrac32k_x-\tfrac{\sqrt3}2k_y\Big)\Big].
\end{aligned}
$$

At the $\vec K$ point, $B_x(\vec K)=0$ and $B_y(\vec K)=0$; likewise for $\vec K'$. Hence the bands are gapless at $\vec K$ and $\vec K'$.

Near the **Dirac points** $\to$ linear dispersion. If the FS sits here, the system is neither an insulator nor an ordinary metal. Adding a BCS interaction then does not produce SC either: BCS requires a finite density of states at the FS, whereas here the DoS at the FS is 0.

![Figure 6](/posts/cold-atom-note-4/fig_6.png)

**Question.** Since the conditions happen to be satisfied, we get a **Dirac semi-metal**? Stability?

## 5　Perturbations and Topology

Perturb the system:

$$
\mathcal H(\vec k)=-J\begin{pmatrix}\Lambda&1+\lambda_1e^{i\vec k\cdot\vec a_3}+\lambda_2e^{-i\vec k\cdot\vec a_2}+\cdots\\ 1+\lambda_1^*e^{-i\vec k\cdot\vec a_3}+\lambda_2^*e^{i\vec k\cdot\vec a_2}+\cdots&\Lambda\end{pmatrix},
$$

where $\Lambda$: next-nearest neighbor; $\lambda$: hopping intensity; $\cdots$: next-next-nearest neighbor. $\Rightarrow$ A more general Bloch Hamiltonian

$$
\mathcal H(\vec k)=B_0(\vec k)\,\mathbb I+\vec B(\vec k)\cdot\vec\sigma,\qquad \varepsilon(\vec k)=B_0(\vec k)\pm|\vec B(\vec k)| .
$$

To find Dirac points, solve $|\vec B(\vec k)|=0$. If $B_z=0$,

$$
\begin{cases}B_x(k_x,k_y)=0\\ B_y(k_x,k_y)=0\end{cases}\qquad\text{2 eqns, 2 variables}\ \Rightarrow\ \text{in general a solution always exists.}
$$

But adding $B_z$ $\Rightarrow$ insulator.

What if we have $B_z$ and still want a semimetal? $\Rightarrow$ introduce $k_z$ $\Rightarrow$ **Weyl semi-metal**: 3 eqns, 3 variables (but 2 sites per unit cell must be kept).

**Topological distinction (2D, $B_z=0$).** A general $\mathcal H(k)$ only moves the $K$ and $K'$ Dirac points around; only when $K=K'$ does the system become an insulator $\cong$ **vortex–antivortex annihilation**.

**Why can we regard Dirac points as vortices?** $B_z=0\ \to$ the pseudospin lies only on the equator of the sphere.

![Figure 7](/posts/cold-atom-note-4/fig_7.png)

*Labels: 只在赤道上 = only on the equator, 移动时穿过 = passes through when moving, 点 = point.*

(Vortex: in real space; here it is the analogue in momentum space.)

$$
{}|\vec B(\vec k)|=0\ \begin{cases}\text{Energy: gapless point}\\ \text{Topology: continuity broken}\ \to\ \text{change topological \#}\end{cases}
$$

Then $\hat B(\vec k)=\vec B(\vec k)/|\vec B(\vec k)|$ is ill-defined. $K$ and $K'$ have opposite winding \#. Only when $K=K'$ annihilate $\Rightarrow$ can the system be an insulator.

With $B_z$ $\Rightarrow$ $\pi_1(S^2)\cong$ trivial. Weyl semimetal: $\pi_2(S^2)=\mathbb Z$ (Chern \#), a map $S^2\to S^2$.

## 6　The Origin of $B_z=0$: Symmetry Protection of Dirac Points

**(1) Inversion symmetry (IS).** $A\leftrightarrow B$, $\vec k\to-\vec k$, the Hamiltonian is invariant:

$$
\begin{pmatrix}c_A\\ c_B\end{pmatrix}\to\begin{pmatrix}c_B\\ c_A\end{pmatrix}=\sigma_x\begin{pmatrix}c_A\\ c_B\end{pmatrix}\quad\Rightarrow\quad \sigma_x\,\mathcal H(-\vec k)\,\sigma_x=\mathcal H(\vec k).
$$

$$
\mathcal H(\vec k)=\vec B(\vec k)\cdot\vec\sigma=B_x(\vec k)\sigma_x+B_y(\vec k)\sigma_y+B_z(\vec k)\sigma_z,\qquad
\sigma_x(\sigma_x,\sigma_y,\sigma_z)\sigma_x=(\sigma_x,-\sigma_y,-\sigma_z),
$$

$$
B_x(-\vec k)=B_x(\vec k)\ \text{(even)},\qquad B_y(-\vec k)=-B_y(\vec k)\ \text{(odd)},\qquad \boxed{B_z(-\vec k)=-B_z(\vec k)}\ \text{(odd)}.
$$

**(2) Time-reversal symmetry (TRS).** $\vec k\to-\vec k$, $i\to-i$ ($\vec S\to-\vec S$):

$$
\mathcal T\mathcal H(-\vec k)\mathcal T^{-1}=\mathcal H(\vec k),\qquad \mathcal T\sigma_x\mathcal T^{-1}=\sigma_x,\quad \mathcal T\sigma_y\mathcal T^{-1}=-\sigma_y\ \text{(contains }i\text{)},\quad \mathcal T\sigma_z\mathcal T^{-1}=\sigma_z .
$$

Hence

$$
B_x(-\vec k)=B_x(\vec k),\qquad B_y(-\vec k)=-B_y(\vec k),\qquad \boxed{B_z(-\vec k)=B_z(\vec k)} .
$$

The conclusions for $B_x$ and $B_y$ agree with IS; the conclusion for $B_z$ is the opposite.

> **[Symmetry protection of Dirac points]**
> 
> $$\text{TRS}+\text{IS}\ \Rightarrow\ B_z=0 .$$
>
> In other words, destroying the Dirac points $\Leftrightarrow$ breaking either symmetry. A Weyl semimetal does not need symmetry protection (Weyl point).
>

## 7　A Shortcut Criterion for the Haldane Model

For the **Haldane model**, besides computing the Chern number, there is a shortcut:

$$
B_z(K)\,B_z(K')\ \begin{cases}=0 & \text{critical}\\ >0 & \text{trivial}\\ <0 & \text{possibly topological}\end{cases}
$$

Critical: $B_z(K)=0$ or $B_z(K')=0$.

![Figure 8](/posts/cold-atom-note-4/fig_8.png)

## 8　Topology Recap (2021-11-29, Review on Topology)

**Homotopy group.** Preimage $\to M$, classified by continuous deformations $\to$ Gp:

$$
S^1\to M\ \Rightarrow\ \text{Gp}\cong\pi_1(M),\qquad S^2\to M\ \Rightarrow\ \text{Gp}\cong\pi_2(M).
$$

e.g. $\pi_1(S^1)\cong\mathbb Z$, $\pi_1(S^2)\cong I$ (trivial), $\pi_2(S^2)\cong\mathbb Z$.

**Topological excitation (many-body systems, real space).** The configuration of the order parameter in real space is also a map: Real Space $\to$ Order parameter. e.g. BEC, spin.

Classification: **(1) Topological defect**: boundary $\to$ Order Parameter. For a region of interest $\Omega$, consider the map from its boundary $\partial\Omega$ to the order parameter.

- e.g. 1: 2D, $\partial\Omega$ is 1D. 1D boundary $\to$ order parameter, use $\pi_1$: $\pi_1(S^1)\cong\mathbb Z$ (the order-parameter space is $S^1$, e.g. the equatorial plane), corresponding to a vortex.

![Figure 9](/posts/cold-atom-note-4/fig_9.png)

*Labels: 不连续（不能连续形变） = discontinuous (cannot be continuously deformed).*

- e.g. 2: 3D $\to$ 2D boundary, look at $\pi_2(S^2)\cong\mathbb Z$ (the order-parameter space is $S^2$, e.g. the Bloch sphere) $\to$ defines a "monopole".

**Singularity**: where the map is not well-defined. The counterpart is **non-singular**: use the region $\Omega$ itself as the preimage, which must have no boundary (since we want to use homotopy groups, and $S^1$, $S^2$ have no boundary): **compactified** $\Omega\to$ order parameter. e.g. $\mathbb R^2\to$ pinch the point at $\infty$ into a single point $\to$ compactified $\mathbb R^2$ ("stereographic projection"), so that $\pi_2(M)$ can be defined. $\pi_2(S^2)\to$ **skyrmion**.

## 9　Topological Band Structure

Momentum space (1BZ) $\to$ Bloch w.f.: examine the structure of the w.f. beyond the $U(1)$ phase, in analogy with topological excitations defined by real space $\to$ order parameter.

**Topological Defect**: $\partial\Omega\to$ Bloch w.f.; **Topological Insulator**: 1BZ $\to$ Bloch w.f. (the 1BZ is automatically compactified).

2D: $\pi_1(S^1)=\mathbb Z$ (TRS+IS $\Rightarrow B_z=0$, $\vec B$ on the equator); the winding \# arises because there is a singularity, hence $\mathbb Z$; this singularity $\Rightarrow$ degeneracy (when $|\vec B|=0$): Dirac semimetal; $\pi_2(S^2)=\mathbb Z$ (ignoring the difference between $T^2$ and $S^2$): Chern insulator.

3D: Weyl semimetal: $\pi_2(S^2)=\mathbb Z$.

## 10　Honeycomb Lattice $\to$ Insulator: Breaking Symmetries

Now let's study insulators: honeycomb lattice $\to$ insulator requires **breaking symmetries**.

![Figure 10](/posts/cold-atom-note-4/fig_10.png)

$\vec a_1=(0,\sqrt3)a$, $\vec a_2=(\tfrac32,-\tfrac{\sqrt3}2)a$, $\vec a_3=(-\tfrac32,-\tfrac{\sqrt3}2)a$.

$$
H=-J\sum_{\langle i,j\rangle}\hat c_i^\dagger\hat c_j\ \to
$$

$$
H=\sum_k\begin{pmatrix}c_{Ak}^\dagger&c_{Bk}^\dagger\end{pmatrix}\begin{pmatrix}0&1+e^{i\vec k\cdot\vec a_3}+e^{-i\vec k\cdot\vec a_2}\\ 1+e^{-i\vec k\cdot\vec a_3}+e^{i\vec k\cdot\vec a_2}&0\end{pmatrix}\begin{pmatrix}c_{Ak}\\ c_{Bk}\end{pmatrix},
$$

$$
\hat{\mathcal H}(\vec k)=\epsilon(\vec k)\,\mathbb I+\vec B(\vec k)\cdot\vec\sigma.
$$

**Breaking symmetries.**

**(1) Breaking IS.** Give $A$ and $B$ different $\epsilon$, which amounts to adding $B_z=m$ (constant $\sigma_z$):

$$
\begin{pmatrix}m&1+e^{i\vec k\cdot\vec a_3}+e^{-i\vec k\cdot\vec a_2}\\ 1+e^{-i\vec k\cdot\vec a_3}+e^{i\vec k\cdot\vec a_2}&-m\end{pmatrix}.
$$

Can this realize a TI? No: that requires covering the whole 1BZ.

**(2) Breaking TRS (Haldane, 1988).** Consider next-nearest-neighbor hopping and add a phase to the hopping, without breaking IS.

![Figure 11](/posts/cold-atom-note-4/fig_11.png)

*Labels: 实线： = solid lines:, 子格次近邻， = sublattice next-nearest neighbors, 虚线： = dashed lines:.*

The next-nearest-neighbor hopping then gives

$$
\Delta\hat{\mathcal H}(\vec k)=\begin{pmatrix}2J_2\sum_\alpha\cos(\vec k\cdot\vec a_\alpha+\phi_A)&0\\ 0&2J_2\sum_\alpha\cos(\vec k\cdot\vec a_\alpha+\phi_B)\end{pmatrix}.
$$

## 11　How to Realize the Haldane Model Experimentally (2021-12-01)

N.N. hopping $\Rightarrow$ stable Dirac points (protected by IS and TRS).

1.  Break IS, keep TRS (different energies on $A$ and $B$);

2.  Break TRS (Haldane): introduce next-nearest-neighbor hopping (keeping IS).

![Figure 12](/posts/cold-atom-note-4/fig_12.png)

How do we realize the Haldane model experimentally? **Dynamic lattice** $\Rightarrow$ n.n.n. hopping.

**Example 1** 1D lattice

$$
\mathcal H=\frac{p_x^2}{2m}+V\cos^2\!\big(k(x+f(t))\big).
$$

Go to the co-moving frame: $t'=t$, $x'=x+f(t)$, $\dfrac{\partial}{\partial x}=\dfrac{\partial}{\partial x'}$, so $\dfrac{p_x^2}{2m}\to\dfrac{p_{x'}^2}{2m}$ and $V\cos^2(k(x+f))\to V\cos^2(kx')$. Since the transformation is time dependent, it also affects the TDSE: $i\hbar\partial_t\psi=H\psi$, while

$$
i\hbar\frac{\partial}{\partial t}=i\hbar\frac{\partial}{\partial t'}+\underbrace{i\hbar\frac{\partial}{\partial x'}}_{-p_x}\underbrace{\frac{\partial x'}{\partial t}}_{f'(t)} .
$$

Hence

$$
i\hbar\frac{\partial}{\partial t'}\psi(x',t')=\big[H+p_xf'(t)\big]\psi(x',t')=H'\psi(x',t'),
$$

$$
H'=\frac1{2m}\big(\underbrace{-i\hbar\partial_{x'}+mf'(t)}_{p_x-A_x}\big)^2+V\cos^2(kx') .
$$

So a lattice moving as $f(t)$ is equivalent to motion in an electromagnetic field, with the effective electric field

$$
E_x=-\frac{\partial A_x}{\partial t}=mf''(t).
$$

- If $f(t)=vt$ (uniform motion), then $E=0$, and there is no observable physical effect;

- If $f(t)=\frac12at^2$ (uniform acceleration), then $E=ma$.

If $f(t)=b\sin\omega t$, the lattice vibrates (the optical lattice is produced by a vibrating mirror):

![Figure 13](/posts/cold-atom-note-4/fig_13.png)

*Labels: 光晶格 = optical lattice, 振动反射镜 = vibrating mirror.*

$$
A_x=-mb\omega\cos\omega t,\qquad E_x=mf''(t)=-mb\omega^2\sin\omega t .
$$

**Example 2** Vibrating honeycomb lattice

$$
\hat H=\frac{\vec p^{\,2}}{2m}+V\big(x+b\sin\omega t,\ y+b\sin(\omega t+\phi)\big)\ \xrightarrow{\text{to the co-moving frame}}\ \frac{(\vec p-\vec A(t))^2}{2m}+V(x,y).
$$

This is equivalent to adding an electric field, and $\phi$ then plays the role of the light polarization:

$$
A_x=-m\omega b\cos\omega t,\quad A_y=-m\omega b\cos(\omega t+\phi);
$$

$$
\phi=0\ \text{linearly polarized},\quad \phi=\pi/2\ \text{circularly polarized}.
$$

**Tight binding approximation.** $H=-J\sum_{\langle i,j\rangle}\hat c_i^\dagger\hat c_j$: take the lowest band & the most localized Wannier function. The effect of the electromagnetic field in the TB approx. (**Peierls substitution**):

$$
H=\frac{(\vec p-\vec A(t))^2}{2m}+V(x,y)\ \Longrightarrow\ H_{\text{TB}}=-J\sum_{\langle i,j\rangle}e^{i\vec A(t)\cdot\vec r_{ij}}\,\hat c_i^\dagger\hat c_j .
$$

The electric field must be weak enough not to cause interband transitions.

## 12　General Treatment of Floquet Problems

$H(t)=H(t+T)$: discrete time translation symmetry.

$$
i\hbar\frac{\partial}{\partial t}\psi=H(t)\psi\ \Rightarrow\ |\psi(t)\rangle=U(t)|\psi(0)\rangle,\qquad U(t)=\hat T\exp\Big(-\frac i\hbar\int_0^tdt'\,H(t')\Big)\ \text{(time-ordering operator)}.
$$

Find a time-independent Hamiltonian $\cong$ **Floquet Hamiltonian**:

$$
\hat U(T)=\hat T\exp\Big(-\frac i\hbar\int_0^Tdt'\,H(t')\Big)\equiv e^{-iH_{\text{eff}}T/\hbar} .
$$

We observe only at times $nT$; in order not to lose much info, we require $\omega\gg$ the typical energy. For energy bands, $\omega\gg J$ (hopping integral).

For a more general $H(t)$, expand in $n\omega$: $H(t)=\sum_nH_ne^{in\omega t}$, so that

$$
H_{\text{eff}}=H_0+\sum_n\frac{[H_n,H_{-n}]}{n\hbar\omega}+\cdots ,
$$

The second term is the 2nd order perturbation, and "$\cdots$" stands for higher-order perturbative processes.

**RWA.** $\dfrac{H_nH_{-n}}{n\hbar\omega}$: absorb $n$ photons and then emit them; $\dfrac{H_{-n}H_n}{-n\hbar\omega}$: the reverse.

## 13　Realizing the Next-Nearest-Neighbor Hopping of the Haldane Model with Floquet Driving

$H_{\text{eff}}$ can then realize the n.n.n. hopping of the Haldane model. Other constraints? TRS $\times$, IS $\checkmark$ $\to$ driving scheme: **circular polarized**, which opens the Dirac points.

![Figure 14](/posts/cold-atom-note-4/fig_14.png)

> **[Conditions for realization]**
> 
> $$\underbrace{J}_{\text{band width}}\ \ll\ \omega\ \ll\ \underbrace{E_g}_{\text{gap}}$$
>
> Hard in ordinary materials, but optical lattices are controllable. In graphene there may be other excitations such as phonons.
>

HW: 7.1, 7.2, 7.5, 7.6.

## References

1.  翟荟. 冷原子物理（课程）. 清华大学高等研究院, 2021 年秋季学期.

2.  Hui Zhai. *Ultracold Atomic Physics*. Cambridge University Press, 2021.
