---
title: "🫢Solid State Physics Note (2) | Crystal Binding and Lattice Dynamics"
date: 2021-05-14T09:50:27+08:00
draft: false
math: true
tags: ["Solid State Physics", "Condensed Matter", "Band Theory", "Handwritten Notes"]
categories: ["Physics Notes"]
---

## Part.1 Crystal Binding

My health is gradually getting better, but the spring semester of my sophomore year is also drawing to a close. Right now I'm frantically previewing material to get ready for all the little quizzes before the finals. Previewing isn't that annoying in itself, but doing things you don't want to do at the wrong time always leaves you a bit short on motivation.

<!--more-->

Anyway, I hope I'll find time to learn what I really want to learn and do what I really want to do😊

(P.S. I can't study any more, and my stockpile of notes is almost used up)

**Handwritten original (PDF):** [solidstate_02_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/solidstate_02/solidstate_02_handwritten.pdf)

**LaTeX typeset version (PDF):** [solidstate_02_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/solidstate_02/solidstate_02_latex.pdf)

> Originally published on Zhihu (in Chinese): <https://zhuanlan.zhihu.com/p/372189985>

---

**Aggregation of atoms.** **Cohesive force** $\leftarrow$ the electrostatic interaction between nuclei & electrons in the Schrödinger Eq.

**Adiabatic approximation** $\to$ at any instant the nuclei sit at fixed positions (so we ignore the simultaneous motion of many particles, or a time-dependent Schrödinger Eq.; at every instant the electrons are in an eigenstate of this fixed-nuclei system).

**Calculation.**

- Step 1: for a system of fixed nuclei at separation $R$, find the eigenstates and energy levels $E(R)$.

- Step 2: by the adiabatic approximation, now let the nuclei move as well:

$$
E_{\text{tot}}=\frac{p_1^2}{2m_1}+\frac{p_2^2}{2m_2}+\frac{q_1q_2}{4\pi\varepsilon_0R}+E(R),
$$

$p_i,m_i$ are the momentum and mass of the nuclei.

The interatomic force is then

$$
F=\underbrace{-\frac{\partial}{\partial R}\Big(\frac{q_1q_2}{4\pi\varepsilon_0R}\Big)}_{\text{Coulomb force between nuclei}}\ \underbrace{-\ \frac{\partial E(R)}{\partial R}}_{\text{force from the rearrangement of valence electrons}} .
$$

In a crystal the valence electrons can roam through the whole crystal, which is more complicated, but the physics is the same.

## 2.1 Atomic Electronegativity

- **2.1.1 Atomic **ionization energy****: the energy needed for a ground-state atom to lose one valence electron.

- **2.1.2 Atomic **electron affinity****: the energy released when a ground-state atom gains one electron. Generally non-metals $>$ metals.

- **2.1.3 Atomic **electronegativity****: a quantity describing how strongly the atoms that make up a compound molecule attract electrons; it is related to the ionization energy, the electron affinity and the valence state. It also roughly describes how the outer valence electrons rearrange when atoms bind into a crystal.

## 2.2 Types of Crystal Binding

### 2.2.1 Metallic Bonding

Group IA elements have low electronegativity $\to$ weak ability to attract electrons $\to$ they tend to share electrons (in the group IB noble metals the d shell has complicated effects; in transition metals the d shell is not full, which is even more complicated).

Valence electrons tend to become shared $\to$ they wander through the whole crystal.  
Electron delocalization $\to$ lower kinetic energy $\to$ cohesive force.

![Figure 1](/posts/solid-state-physics-note-2/fig_1.png)

*Labels: 基态 = ground state, 孤立原子视为势阱 = isolated atom treated as a potential well.*

In the new ground state the electrons have lower energy and form bonding more easily $\to$ cohesive force. The $e^-$–$e^-$ and ion–ion repulsions are just as important.

### 2.2.2 Covalent Bonding

Elements with relatively strong electronegativity: groups IVA and VIIA.

**① Covalent bond.**

**Example 1** Binding of H atoms. Neglecting the spin interaction, combine the ground-state wave functions of the H atoms to build an approximate wave function of the H molecule. Approximate H$_2$ molecular wave functions (1, 2 are electrons; a, b are atoms):

$$
\begin{aligned} \Phi_{\mathrm I}&=c_1\big[\varphi_a(1)\varphi_b(2)+\varphi_a(2)\varphi_b(1)\big]\chi_A &&\text{(antisymmetric spin)},\\ \Phi_{\mathrm{II}}&=c_2\big[\varphi_a(1)\varphi_b(2)-\varphi_a(2)\varphi_b(1)\big]\chi_S . \end{aligned}
$$

From $E=\int\Phi^*\hat H\Phi\,d\tau$ we get the singlet and triplet energies

$$
\begin{cases} E_{\mathrm I}=K+J,\\ E_{\mathrm{II}}=K-J,\end{cases}\qquad K\ \text{is the Coulomb interaction},\quad J\ \text{is the exchange energy (cross term)}.
$$

For the hydrogen molecule $J<0$, so the singlet is more stable.

![Figure 2](/posts/solid-state-physics-note-2/fig_2.png)

In fact, the triplet is the antibonding state; the singlet has a minimum at $R_{ab}/a_B=1.518$ and is the bonding state.

![Figure 3](/posts/solid-state-physics-note-2/fig_3.png)

*Labels: 单态 = singlet, 三重态 = triplet.*

The singlet has lower energy $\to$ in the low-potential region between the two nuclei $|\Phi_{\mathrm I}|^2$ is large, so the 2 electrons with antiparallel spins are likely to be found there; there $|\nabla\Phi_{\mathrm I}|^2$ is small, so the electrons' kinetic energy is small.

Pauli principle $\to$ the spin orientation determines the spatial distribution of the electrons and thereby affects the Coulomb interaction: a purely QM effect.

Generalization $\to$ electron pairing is the hallmark of covalent bonding; we write H$_2$ as H:H.

- **Saturation** of covalent bonds $\to$ the number of bonds is set by the number of unfilled valence electrons in the atomic shell.

- **Directionality** of covalent bonds $\to$ the degree of overlap of the electron orbitals $\to$ the strength of the covalent bond: bonds form along the direction of maximal overlap.

**② sp$^3$ hybridization.** Diamond: the ground-state electron configuration of the C atom is $1s^22s^22p^2$. The $n=2$ valence shell has 4 electrons: the 2s subshell already holds $\uparrow\downarrow$ electrons and is saturated; 2p can hold 6 electrons and is 4 short, but 2p has only 2 electrons available for pairing. Yet in diamond each C is covalently bonded to 4 nearest-neighbor C atoms, so the covalent bonds in diamond are not based on the ground state of the C atom.

1931 Pauling, Slater $\to$ **sp$^3$ hybridization** (sp$^3$ hybrid orbitals): 2s & 2p are close in energy, so one 2s electron is excited into 2p, giving $2s^1\,2p^3$ (all $\uparrow$), with 4 unpaired electrons $\varphi_{2s},\varphi_{2p_x},\varphi_{2p_y},\varphi_{2p_z}$. These recombine into 4 normalized wave functions:

$$
\begin{aligned} \psi_1&=\tfrac12(\varphi_{2s}+\varphi_{2p_x}+\varphi_{2p_y}+\varphi_{2p_z}),\\ \psi_2&=\tfrac12(\varphi_{2s}+\varphi_{2p_x}-\varphi_{2p_y}-\varphi_{2p_z}),\\ \psi_3&=\tfrac12(\varphi_{2s}-\varphi_{2p_x}+\varphi_{2p_y}-\varphi_{2p_z}),\\ \psi_4&=\tfrac12(\varphi_{2s}-\varphi_{2p_x}-\varphi_{2p_y}+\varphi_{2p_z}), \end{aligned} \qquad \begin{array}{l} \text{pointing to the corners of a regular tetrahedron;}\\[2pt] \text{sp}^3\ \text{is an excited state: }+4\ \text{eV;}\\ \text{forming covalent bonds: }-7.6\ \text{eV.} \end{array}
$$

Covalent bonds are strong; the bonding electrons can hardly escape. E.g. group IV crystals such as Si and Ge all have sp$^3$ hybridization.

**③ Polar covalent bond.** Binding of atoms with different electronegativities, e.g. CH$_4$.

### 2.2.3 Ionic Binding

Elements with very different electronegativities, e.g. the group IA alkali metals and the group VIIA halogens. Binding through the Coulomb attraction between positive and negative ions $\to$ **ionic bond**.

The positive and negative ions have closed, stable shells $\to$ we may assume only Coulomb attraction; when the electron clouds come close $\to$ Pauli repulsion; the two together determine the ionic separation.

- No saturation: no paired bonding electrons are required;

- no directionality.

The metallic bond can be seen as a limiting case of the ionic bond: negative ion $\to e^-$; the $e^-$ is light $\to$ it cannot be confined to lattice sites $\to$ a metallic crystal is a packing of positive ions.

### 2.2.4 Van der Waals Binding

Intermolecular forces $\to$ weaker than interatomic forces: interactions between molecular dipole moments.

**Example 2** Two oscillating dipoles

![Figure 4](/posts/solid-state-physics-note-2/fig_4.png)

$$
\begin{aligned} H_0&=\frac{p_1^2}{2m}+\frac12\beta x_1^2+\frac{p_2^2}{2m}+\frac12\beta x_2^2,\\ H_1&=e^2\Big(\frac1R+\frac1{R-x_1+x_2}-\frac1{R+x_2}-\frac1{R-x_1}\Big)\simeq-\frac{2e^2x_1x_2}{R^3}. \end{aligned}
$$

Let $x_s=\frac1{\sqrt2}(x_1+x_2)$, $x_a=\frac1{\sqrt2}(x_1-x_2)$, then

$$
H=\Big[\frac{p_s^2}{2m}+\frac12\Big(\beta-\frac{2e^2}{R^3}\Big)x_s^2\Big]+\Big[\frac{p_a^2}{2m}+\frac12\Big(\beta+\frac{2e^2}{R^3}\Big)x_a^2\Big],
$$

then $\omega_{s,a}=\big[(\beta\mp\frac{2e^2}{R^3})/m\big]^{1/2}$: there are 2 independent SHOs, with zero-point energy $\frac12\hbar(\omega_s+\omega_a)$. The energy change is

$$
\Delta E=\frac12\hbar(\omega_s+\omega_a)-2\cdot\frac12\hbar\omega_0=-\hbar\omega_0\,\frac18\Big(\frac{2e^2}{\beta R^3}\Big)^2=-\frac{A}{R^6}.
$$

**Van der Waals bond** $\to$ the instantaneous electric dipole moments of neighboring molecules become correlated through the electrostatic field. This resembles a metal, so noble-gas atomic crystals are similar to metals and have the fcc structure (except $^3$He, $^4$He). But the van der Waals force is weak $\to$ the crystals form only at low temperature.

### 2.2.5 Hydrogen Bond

H forms a **hydrogen bond** with elements of high electronegativity and small radius (N, F, O).

**Example 3** H$_2$O. O: $2s^22p^4$, 4 sp$^3$ hybrid orbitals: 2 form covalent bonds with H, and since O is strongly electronegative it leaves the H nucleus exposed (positive charge); the other 2 are $\uparrow\downarrow$ electron pairs (negative charge).

![Figure 5](/posts/solid-state-physics-note-2/fig_5.png)

The $\ominus$ and $\oplus$ ends attract each other. Through hydrogen bonds H$_2$O forms liquid and solid water.

### 2.2.6 Mixed Bonding

The bonding in many molecules and crystals is a mixture of types.

**Example 4** Graphite. The s state combines with the $p_x$, $p_y$ states to form, in the $x$–$y$ plane, 3 equivalent, normalized sp$^2$ hybrids; $p_z$ is perpendicular to this plane.

![Figure 6](/posts/solid-state-physics-note-2/fig_6.png)

*Labels: 个 = (measure word), 轨道（互成 = orbitals (mutually at.*

![Figure 7](/posts/solid-state-physics-note-2/fig_7.png)

*Labels: 原子，每个 = atoms, each, 有 = has, 个 = (measure word), 键 = bonds, 垂直于纸面 = perpendicular to the page.*

Non-planar cases: e.g. C$_{60}$, carbon nanotubes.

## 2.3 Binding Energy

Section 2.2 only discussed the types of binding qualitatively; a rigorous treatment $\to$ solving the Schrödinger Eq. is complicated. The way out $\to$ a phenomenological approach combining experiment and theory.

### 2.3.1 Internal Energy Function & Binding Energy

Condensing into a crystal $\to$ the total energy decreases.

- **Binding energy** $\to$ the energy $W$ released when atoms bind into a crystal;

- internal energy of the crystal $\to$ kinetic $+$ potential energy of the crystal.

Set the total energy of the separated atoms to 0: $U=0-W=-W$.

The internal energy can be written as

$$
U=\underbrace{\text{attractive potential energy}}_{\text{long-range interaction}}+\underbrace{\text{repulsive potential energy}}_{\text{essentially the system's kinetic energy}}
$$

![Figure 8](/posts/solid-state-physics-note-2/fig_8.png)

*Labels: 吸引 = attraction, 排斥 = repulsion, 有极小值点 = has a minimum.*

Relation between the internal energy function $U$ and macroscopic observables (the equilibrium volume and the bulk modulus of the crystal):

- First law $dU=T\,dS-p\,dV$; at zero temperature $dU=-p\,dV$.

- The external pressure is usually very small, $p=0$, so $\left.\dfrac{dU}{dV}\right|_{V_0}=0$ (linking $U$ to the equilibrium volume $V_0$ (or $a_0$)).

- **Bulk modulus** of the crystal: $\kappa=-V\dfrac{dp}{dV}$, $\kappa=V\dfrac{d^2U}{dV^2}$.

### 2.3.2 Binding Energy of Ionic Crystals

**① Electrostatic attraction potential** (NaCl crystal). For one ion:

$$
E_p=\frac12\mathop{{\sum}'}_{n_1,n_2,n_3}\frac{(-1)^{n_1+n_2+n_3}e^2}{(n_1^2+n_2^2+n_3^2)^{1/2}\,r}\qquad\text{(excluding $(n_1,n_2,n_3)=(0,0,0)$; $r$ is the distance between positive and negative ions)}.
$$

For one Na$^+$Cl$^-$ pair:

$$
W_e=\frac{e^2}{r}\mathop{{\sum}'}_{n_1,n_2,n_3}\frac{(-1)^{n_1+n_2+n_3}}{(n_1^2+n_2^2+n_3^2)^{1/2}}=-\frac{\alpha e^2}{r},
$$

$\alpha$: E. Madelung const, the **Madelung constant**.

**② Overlap repulsion energy.** Overlapping electron clouds $\to$ electrons are excited to higher levels. Two-body short-range interaction $\to b/r^n$ ($b,n$ are const). For NaCl consider only the 6 nearest neighbors $\to$ $6b/r^n$ per ion pair.

**③ Binding energy.** For $N$ unit cells:

$$
U=N\Big[-\frac{\alpha e^2}{r}+\frac{6b}{r^n}\Big]=N\Big[-\frac Ar+\frac B{r^n}\Big].
$$

For NaCl the volume is $V=2Nr^3$, so

$$
\left.\frac{dU}{dV}\right|_{V_0}=\left.\frac{dU}{dr}\frac{dr}{dV}\right|_{r_0}=\frac1{6Nr_0^2}\left.\frac{dU}{dr}\right|_{r_0} =\frac N{6Nr_0^2}\Big[\frac A{r_0^2}-\frac{nB}{r_0^{n+1}}\Big]=0 \ \longrightarrow\ \frac BA=\frac1n\,r_0^{\,n-1}.
$$

> **[Bulk modulus and binding energy of ionic crystals]**
> 
> $$\kappa=V\left.\frac{d^2U}{dV^2}\right|_{V_0}=\frac{(n-1)\alpha e^2}{18r_0^4},\qquad W=-U(r_0)=\frac{N\alpha e^2}{r_0}\Big(1-\frac1n\Big).$$
>

So by measuring the equilibrium $\kappa$ and $r_0$ of the crystal and using $\alpha$, we obtain $b$ and $n$; typically $n\in(8,10)$. The repulsive energy is $1/n$ of the Coulomb electrostatic energy. With $n\gg1$, from $\kappa=(n-1)\dfrac{\alpha e^2}{18r_0^4}$ we see that $\kappa$ comes mainly from the repulsive force.

### 2.3.3 Binding Energy of Noble-Gas Crystals

Noble gases $\to$ bound by the van der Waals force; the repulsive potential is given empirically:

$$
u(R)=-\frac A{R^6}+\frac B{R^{12}},
$$

$A,B$ are parameters to be determined; usually one sets $A=4\varepsilon\sigma^6$, $B=4\varepsilon\sigma^{12}$, giving

> **[Lennard-Jones potential]**
> 
> $$u(R)=4\varepsilon\Big[\Big(\frac\sigma R\Big)^{12}-\Big(\frac\sigma R\Big)^6\Big]$$
>
> $\varepsilon\to$ strength, $\sigma\to$ range; minimum at $R/\sigma=2^{1/6}\approx1.12$.
>

$\triangle$ This is the result for the interaction of 2 atoms. In a crystal ($\frac12$: each interaction is counted twice; by symmetry it suffices to analyze $(0,j)$):

$$
U_{\text{tot}}=\frac12(4\varepsilon)\Big[\sum_{i,j}\Big(\frac{\sigma}{P_{ij}R}\Big)^{12}-\sum_{i,j}\Big(\frac{\sigma}{P_{ij}R}\Big)^6\Big] =2N\varepsilon\Big(\Big(\frac\sigma R\Big)^{12}\Big[\sum_j\frac1{P_{0j}^{12}}\Big]-\Big(\frac\sigma R\Big)^6\Big[\sum_j\frac1{P_{0j}^6}\Big]\Big),
$$

$P_{ij}R$ is the distance between atoms $i,j$; $\sum_j P_{ij}^{-n}$ depends only on the crystal system:

- f.c.c. structure: $\sum_jP_{0j}^{-12}=12.13188$, $\sum_jP_{0j}^{-6}=14.45392$;

- hexagonal close-packed structure: $\sum_jP_{0j}^{-12}=12.13229$, $\sum_jP_{0j}^{-6}=14.45489$.

Since the Lennard-Jones potential is short-ranged, the series converges very fast: keeping only the 12 nearest neighbors already gives 12, very close to the true value.

For $U_{\text{tot}}(r)$, at the minimum

$$
\left.\frac{dU}{dr}\right|_{r_0}=-2N\varepsilon\Big(12\times12.13\,\frac{\sigma^{12}}{r_0^{13}}-6\times14.45\,\frac{\sigma^6}{r_0^7}\Big)=0,
$$

which gives $r_0/\sigma=1.09$ $\to$ a universal constant for all f.c.c. crystals. The experimental values for different elements deviate somewhat; the heavier the element, the better the agreement:

$$
\begin{array}{c|cccc} & \text{Ne}&\text{Ar}&\text{Kr}&\text{Xe}\\\hline r_0/\sigma & 1.14 & 1.11 & 1.10 & 1.09\end{array}
$$

Thus, using $r_0/\sigma$ and $\sum_jP_{0j}^{-n}$, we get the binding energy at $T=0$, $p=0$

$$
W=-U(r_0)=2.15\,(4N\varepsilon),\qquad \kappa=V\left.\frac{d^2U}{dV^2}\right|_{r_0}=\frac{75\varepsilon}{\sigma^3}.
$$

$\sigma$ is measured experimentally, and $r_0/\sigma=1.09$ is then used to fix $r_0$.

**Note.** The van der Waals force is weak $\to$ the zero-point vibration must be considered $\to U\nearrow$, $W\searrow$: for Ne, Ar, Kr, Xe, $W$ is reduced by 28%, 10%, 6%, 4%. The larger the mass, the smaller $E_{\text{vibration}}$, and the closer to theory.

For He, $\Delta x\,\Delta p\sim\hbar$, $\Delta x\sim3$ Å, so $\dfrac{(\Delta p)^2}{2m_{\text{He}}}\approx2.8\times10^{-23}\ \text{J}\approx\frac32kT$, $T\sim2$ K: the zero-point vibrational energy of He $>$ its van der Waals binding energy, so solid He is extremely hard to reach.

---

## Part.2 Lattice Dynamics

## 2.1 Lattice Waves, Polaritons

Chap. 2 $\to$ forces & interatomic distances (zero temperature) (ground state). At finite temperature, however, the atoms make small vibrations around their equilibrium positions, i.e. the crystal is in an excited state. Ground state, excited states $\to$ determine the thermal properties.

19th century; equipartition of energy.

1907; Einstein (Planck); quantum theory.

1912; Debye; quantum-theory correction.

1913; Born, von Kármán.

### 3.1 Normal Modes & Lattice Waves

Study lattice vibrations in the harmonic approximation $\to$ **normal modes** $\to$ correspond to amplitude-modulated plane waves. Any vibrational state $=$ a superposition of normal modes.

**3.1.1 Theory of small vibrations: normal modes.** $N$ atoms, $3N$ degrees of freedom:

$$
\begin{aligned} H&=T+V(q_1,q_2,\dots,q_{3N})\\ &=\frac12\sum_{i=1}^{3N}\dot q_i^2+V(0)+\sum_i\Big(\frac{\partial V}{\partial q_i}\Big)_0q_i+\frac12\sum_i\sum_j\Big(\frac{\partial^2V}{\partial q_i\partial q_j}\Big)_0q_iq_j+\cdots\\ &\overset{\text{equilibrium point}}{=}\frac12\sum_i\dot q_i^2+\frac12\sum_{ij}\lambda_{ij}q_iq_j , \end{aligned}
$$

where we introduced the mass-weighted coordinates $q_i=\sqrt{m_i}\,u_i$. The canonical equations $\dot p_i=-\dfrac{\partial H}{\partial q_i}$, $\dot q_i=\dfrac{\partial H}{\partial p_i}$ $\Rightarrow$ $3N$ equations

$$
\ddot q_i+\sum_j\lambda_{ij}q_j=0,\qquad \lambda_{ij}=\Big(\frac{\partial^2V}{\partial q_i\partial q_j}\Big)_0\ \text{(force constant)}.
$$

Orthogonal transformation $+$ normal coordinates $\to$ simplify the problem: $H=\frac12\dot q^{\mathsf T}\dot q+\frac12q^{\mathsf T}\lambda q$. Diagonalize the symmetric $\lambda$ $\to A^{\mathsf T}\lambda A=\omega^2=\operatorname{diag}(\omega_j^2)$,

$$
q=AQ,\quad q^{\mathsf T}=Q^{\mathsf T}A^{\mathsf T}=Q^{\mathsf T}A^{-1};\qquad \dot q=A\dot Q,\quad \dot q^{\mathsf T}=\dot Q^{\mathsf T}A^{\mathsf T}=\dot Q^{\mathsf T}A^{-1},
$$

$$
\begin{aligned} H&=\frac12\dot Q^{\mathsf T}A^{-1}A\dot Q+\frac12Q^{\mathsf T}A^{-1}\lambda AQ=\frac12\dot Q^{\mathsf T}\dot Q+\frac12Q^{\mathsf T}\omega^2Q\\ &=\frac12\sum_j\big(\dot Q_j^2+\omega_j^2Q_j^2\big)=\frac12\sum_j\big(P_j^2+\omega_j^2Q_j^2\big) \end{aligned}
$$

$\to$ $3N$ canonical equations $\ddot Q_j+\omega_j^2Q_j=0$: $3N$ independent harmonic oscillators,

$$
Q_j=Ce^{-i\omega_jt},\qquad q_i=\operatorname{Re}\sum_ja_{ij}Q_je^{-i\omega_jt}.
$$

The classical theory above carries over directly to the quantum theory: $P_j=-i\hbar\dfrac{\partial}{\partial Q_j}$, $Q_j=Q_j$. Orthogonal transformation $\to$ the Schrödinger Eq. separates:

$$
\begin{gathered} \frac12\sum_j\Big(-\hbar^2\frac{\partial^2}{\partial Q_j^2}+\omega_j^2Q_j^2\Big)\psi(Q_1,\dots,Q_{3N})=E\,\psi(Q_1,\dots,Q_{3N})\\ \Downarrow\\ \frac12\Big(-\hbar^2\frac{\partial^2}{\partial Q_j^2}+\omega_j^2Q_j^2\Big)\varphi(Q_j)=\varepsilon_j\varphi(Q_j), \end{gathered}
$$

$\varepsilon_j=(n_j+\frac12)\hbar\omega_j$,

$$
E=\sum_j\varepsilon_j=\sum_j\Big(n_j+\frac12\Big)\hbar\omega_j,\qquad \psi=\prod_j\varphi_{n_j}(Q_j).
$$

### 3.2 Lattice Waves

$Q_j$ describes the eigenstate in which all atoms vibrate at $\omega_j$ $\to$ the amplitude is independent of $t$. The normal mode $\omega_j$ can be written as

$$
u_i(t)=\underbrace{u(\vec{r}_i)}_{\text{amplitude depending only on position}}\ \underbrace{e^{-i\omega_jt}}_{\text{unchanging vibration pattern}} .
$$

Consider a simple lattice: $\vec{r}_i=\vec{R}_l=l_1\vec{a}_1+l_2\vec{a}_2+l_3\vec{a}_3$. Lattice translation symmetry $\to$ requires all lattice sites to be completely equivalent $\to$ this restricts $u(\vec{r}_i)$.

Let $u(\vec{0})=A_{j\sigma}$ (the amplitude of atom $j$ in direction $\sigma$). Then the amplitudes of the atoms along the polarization direction $\sigma$, $u(\vec{R}_l)$, are all the same, but may differ by a phase factor $\lambda(\vec{r})$:

$$
u(\vec{a}_i)=\lambda(\vec{a}_i)u(0),\qquad u(l_i\vec{a}_i)=\lambda^{l_i}(\vec{a}_i)u(0),
$$

Then the amplitude at $\vec{R}_l$ is $u(\vec{R}_l)=\lambda^{l_1}(\vec{a}_1)\lambda^{l_2}(\vec{a}_2)\lambda^{l_3}(\vec{a}_3)u(0)$. From $|\lambda(\vec{a}_i)|=1$ and $\lambda(\vec{a}_i+\vec{a}_j)=\lambda(\vec{a}_i)\lambda(\vec{a}_j)$ $\to$ $\lambda(\vec{a}_i)=e^{i\vec{q}\cdot\vec{a}_i}$ ($i=1,2,3$). Hence the amplitude at $\vec{R}_l$ is

$$
u_\sigma(\vec{R}_l)=A_{j\sigma}e^{i\vec{q}\cdot(l_1\vec{a}_1+l_2\vec{a}_2+l_3\vec{a}_3)}=A_{j\sigma}e^{i\vec{q}\cdot\vec{R}_l}\quad\text{(spatial oscillation of the amplitude)}.
$$

This gives the wave-like solutions in a periodic lattice

$$
A_{j\sigma}e^{i(\vec{q}\cdot\vec{R}_l-\omega_jt)}=A_{\vec{q}\sigma}e^{i[\vec{q}\cdot\vec{R}_l-\omega(\vec{q})t]},\qquad j\to\vec{q}\ \text{(each mode $\omega_j$ has a corresponding $\vec{q}$)}.
$$

$\vec{q}$ is the wave vector in the usual sense. Because the lattice is discrete, the wave amplitude is defined only on the atoms at the lattice sites, hence the name **lattice wave**.

> **[Lattice waves]**
>
> A periodic structure with $3N$ degrees of freedom has $3N$ independent normal modes, equivalent to $3N$ lattice waves.

**3.2.1 Small vibrations of a 1D monatomic chain.**

![Figure 9](/posts/solid-state-physics-note-2/fig_9.png)

$$
m\frac{d^2u_l}{dt^2}=\sum_p\beta_p(u_{l+p}-u_l),\qquad \beta_p:\ \text{interaction with the }p\text{-th particle to the right}.
$$

$\triangle$ Considering only nearest-neighbor interactions:

$$
m\frac{d^2u_l}{dt^2}=\beta(u_{l+1}+u_{l-1}-2u_l)\qquad\text{(translation symmetry already used: }\beta_{+1}=\beta_{-1}=\beta\text{)}.
$$

Take the lattice wave $u_l=Ae^{i(qla-\omega t)}$ and substitute it into the equation of motion:

$$
-m\omega^2Ae^{i(qla-\omega t)}=\beta\big(e^{iqa}+e^{-iqa}-2\big)Ae^{i(qla-\omega t)},
$$

Hence

$$
\omega^2=\frac{2\beta}{m}\big(1-\cos(qa)\big)=\frac{4\beta}{m}\sin^2\Big(\frac12qa\Big) \ \Longrightarrow\ \boxed{\ \omega(q)=2\sqrt{\frac\beta m}\,\Big|\sin\Big(\frac12qa\Big)\Big|\ }
$$

The problem reduces to lattice-wave solutions satisfying a certain relation between $\omega$ and $q$.

**3.2.2 Properties of lattice waves.**

**① Dispersion relation.** $\omega=\omega(q)$ is the **dispersion relation**, determined by the dynamics of the system.

> **[Group velocity]**
> 
> $$v(q)=\frac{d\omega(q)}{dq}=\sqrt{\frac\beta m}\,a\cos\Big(\frac12qa\Big)$$
>
> The speed of energy transport in the medium; depends on the wave vector & frequency.
>

$\omega(q)$ is a periodic function in reciprocal space: $\omega(q)=\omega\big(q+\frac{2\pi}ah\big)=\omega(q+K_h)$, $h\in\mathbb Z$.

![Figure 10](/posts/solid-state-physics-note-2/fig_10.png)

- When $q=\frac{2h+1}a\pi$, $\omega=\omega_{\max}=2\sqrt{\beta/m}$: the maximal eigenfrequency of the system, set by its intrinsic properties $\beta$ and $m$;

- when $q=\frac{2h}a\pi$, $\omega=\omega_{\min}=0$.

In the long-wavelength or continuum limit, $q\to0$: $\omega(q)=\sqrt{\beta/m}\,aq=cq$, an elastic wave propagating in a continuous medium; $c$ is the speed of sound, independent of frequency: no dispersion.

**②** A definite $q$ together with $\omega(q)$ fixes one normal mode of the system ($N\to\infty$ gives infinitely many $\omega_j$). Then any 2 atoms separated by $pa$ vibrate with a definite phase difference: $u_{l+p}/u_l=e^{iqpa}$. This describes the configuration of the lattice wave, usually written as $a_{ql}=\frac1{\sqrt N}e^{iqla}$ ($l$ runs over all atoms).

**③** $q$ and $q+K_h$ represent the same vibrational mode, $q\in$ 1BZ, because $e^{i(q+K_h)la}=e^{iqla}$.

![Figure 11](/posts/solid-state-physics-note-2/fig_11.png)

So all independent vibrational modes can be restricted to one reciprocal-lattice cell.  
For symmetry one usually takes the 1BZ: $-\frac\pi a< q\le\frac\pi a$.

Lattice waves restrict $q$ $\to$ because the wave amplitude is defined only on discrete lattice sites; in a continuous medium the choice of $q$ is unrestricted.

![Figure 12](/posts/solid-state-physics-note-2/fig_12.png)

$q_{\max}=\pi/a$ in the 1BZ:

$$
u_l=Ae^{i(\frac\pi ala-\omega t)}=Ae^{il\pi}e^{-i\omega t}=A(-1)^le^{-i\omega t}.
$$

This is not a traveling wave but a standing wave $\to$ neighboring sites vibrate in opposite directions and the group velocity is 0: $v(q)=\dfrac{d\omega}{dq}=\sqrt{\beta/m}\,a\cos(\frac12qa)=0$.

![Figure 13](/posts/solid-state-physics-note-2/fig_13.png)

**Summary.** This example shows how waves propagate in a periodic structure: the spectrum has a band structure. A monatomic chain acts as a low-pass filter for elastic waves: the eigenfrequencies must be bounded.

**3.2.3 Born–Kármán boundary condition.** The discussion above made full use of the lattice's translation symmetry and required an infinitely long chain $\to$ infinitely many degrees of freedom, $E_{\text{tot}}$ diverges. A real crystal has finite $N$ $\to$ the **Born–von Kármán boundary condition**: a periodic boundary condition, joining the ends; it only ignores the difference between the few atoms at the two ends and the atoms inside.

$$
Ae^{i(qna-\omega t)}=Ae^{i(q(n+N)a-\omega t)}\ \Rightarrow\ e^{iqNa}=1,\quad qNa=2\pi h\in2\pi\mathbb Z,\ h\in\mathbb Z.
$$

So $q$ takes discrete values $q=\dfrac{2\pi h}{Na}$. But only the region $-\frac\pi a< q\le\frac\pi a$ is physically meaningful: $-\frac N2< h\le\frac N2$.

> **[Wave vectors in the 1BZ]**
>
> $q$ is uniformly distributed in the 1BZ with spacing $\Delta q=\dfrac{2\pi}{Na}$ and can only take the values $q=\dfrac{2\pi h}{Na}$, $h=-\dfrac N2+1,\,-\dfrac N2+2,\,\dots,\,\dfrac N2-1,\,\dfrac N2$: $N$ values in total.

Number of independent wave vectors $=N$; density of wave vectors $=\dfrac N{\Omega^*}=\dfrac{Na}{2\pi}=\dfrac1{\Delta q}$

**④** Under the Born–Kármán boundary condition, all independent modes form an orthogonal, complete set:

$$
\frac1N\sum_ne^{i(q-q')na}=\delta_{q,q'}\ \ \text{(orthogonality)},\qquad \frac1N\sum_qe^{iq(n-n')a}=\delta_{n,n'}\ \ \text{(completeness)}.
$$

**3.2.4 Normal coordinates.** Eigensolutions of the lattice vibration

$$
u_{nq}=A_qe^{i[qna-\omega(q)t]}\qquad\text{(lattice wave of the $n$-th atom with wave vector $q$; $\omega(q)$ is the frequency corresponding to $q$)}.
$$

Superposing different $q$ $\to$ the general motion of the atoms

$$
u_n=\sum_qu_{nq}=\sum_qA_qe^{i[qna-\omega(q)t]}=\frac1{\sqrt{NM}}\sum_qQ_q(t)e^{iqna},
$$

$$
Q_q(t)\equiv\sqrt{NM}\,A_qe^{-i\omega(q)t},\qquad\text{or written as}\quad \sqrt M\,u_n=\frac1{\sqrt N}\sum_qQ_q(t)e^{iqna}.
$$

**Note.**

1.  A general lattice vibration is a linear combination of all independent modes $\frac1{\sqrt N}e^{iqna}$.

2.  Definition of the normal coordinates $Q_j$: $q=AQ$, with $q_i=\sqrt Mu_i=\sum_ja_{ij}Q_j$, where $a_{ij}$ are the matrix elements of $A$ and $\sum_ja_{ij}a_{jk}=\delta_{ik}$.

Comparing $\to$ $Q_q(t)=\sqrt{NM}A_qe^{-i\omega(q)t}$, and the matrix elements of the coordinate transformation are

$$
\boxed{\ a_{nq}=\frac1{\sqrt N}e^{iqna}\ }\qquad\text{(just relabel the indices $n\to i$, $q\to j$)}.
$$

Indeed,

$$
\begin{aligned} q_i=\sum a_{ij}Q_j\quad&\leftrightarrow\quad q_n=\sum_qa_{nq}Q_q=\sum_q\frac1{\sqrt N}e^{iqna}\cdot\sqrt{NM}A_qe^{-i\omega(q)t},\\ \sum_ja_{ij}a_{jk}=\delta_{ik}\quad&\leftrightarrow\quad \sum_qa_{nq}a_{qm}=\sum_q\frac1{\sqrt N}e^{iqna}\cdot\underbrace{\frac1{\sqrt N}e^{-iqma}}_{\text{conjugate transpose}}=\delta_{m,n}. \end{aligned}
$$

Here, though, we have moved to $\mathbb C$: transpose $\leftrightarrow$ conjugate transpose ($\mathbb R\leftrightarrow\mathbb C$).

**Summary.** A general lattice vibration is a superposition of the particular lattice-wave solutions:

$$
u_n(t)=\sum_qA_qu_{nq}(t)=\sum_qA_qe^{-i\omega(q)t}e^{iqna}=\frac1{\sqrt{NM}}\sum_qQ_q(t)e^{iqna},
$$

$$
\underbrace{\sqrt M\,u_n}_{\text{general }q_n}=\sum_q\underbrace{Q_q(t)}_{\text{normal }Q_q}\ \underbrace{a_{nq}}_{\text{coefficient}} \quad\longleftrightarrow\quad q_i=\sum_ja_{ij}Q_j,\ \ \sum_ja_{ij}a_{jk}=\delta_{ik}.
$$

$Q_q(t)\equiv\sqrt{NM}\,A_q\,e^{-i\omega(q)t}$: $\sqrt{NM}A_qe^{-i\omega(q)t}$ is a combination of normal coordinates, and $A_q$ is the amplitude of normal mode $q$. $Q_q$ are the normal coordinates of the system $\to$ they diagonalize the Hamiltonian.

In the atomic displacement coordinates $\{u_n\}$:

$$
H=T+V=\frac12\sum_n\Big(M\dot u_n^2+\beta(u_{n+1}-u_n)^2\Big).
$$

Coordinate transformation $u_n=\frac1{\sqrt{NM}}\sum_qQ_qe^{iqna}$. **Since $u_n\in\mathbb R$, $u_n=u_n^*$, hence $Q_q^*=Q_{-q}$.** Write the Hamiltonian in terms of $\{Q_q\}$ (normal coordinates; $q$ takes $N$ discrete values):

$$
\begin{aligned} T&=\frac12M\sum_n\dot u_n^2=\frac1{2N}\sum_n\sum_q\sum_{q'}\dot Q_q\dot Q_{q'}e^{i(q+q')na} \overset{\text{orthogonality, completeness}}{=}\frac12\sum_q\sum_{q'}\dot Q_q\dot Q_{q'}\delta_{q,-q'}\\ &=\frac12\sum_q\dot Q_q\dot Q_{-q}=\frac12\sum_q\dot Q_q\dot Q_q^*,\\ U&=\frac12\beta\sum_n(u_{n+1}-u_n)^2 =\frac12\beta\sum_n\frac1{NM}\Big[\sum_qQ_qe^{iqna}(e^{iqa}-1)\Big]\times\Big[\sum_{q'}Q_{q'}e^{iq'na}(e^{iq'a}-1)\Big]\\ &=\frac\beta{2M}\sum_q\sum_{q'}Q_qQ_{q'}(e^{iqa}-1)(e^{iq'a}-1)\times\Big[\frac1N\sum_ne^{i(q+q')na}\Big]\\ &=\frac\beta{2M}\sum_q\sum_{q'}Q_qQ_{q'}(e^{iqa}-1)(e^{iq'a}-1)\,\delta_{q,-q'} =\frac\beta{2M}\sum_qQ_qQ_q^*\big(2-e^{-iqa}-e^{iqa}\big)\\ &=\frac\beta M\sum_q(1-\cos qa)\,Q_qQ_q^*=\frac12\sum_q\omega_q^2Q_qQ_q^*,\qquad \omega_q^2\equiv\frac{2\beta}M(1-\cos qa). \end{aligned}
$$

> **[Hamiltonian in normal coordinates]**
> 
> $$H=\frac12\sum_{q\in\text{1BZ}}\big(\dot Q_q\dot Q_q^*+\omega_q^2Q_qQ_q^*\big)\qquad\text{indeed diagonalized.}$$
>

### 3.3 Vibrations of a 1D Diatomic Chain

![Figure 14](/posts/solid-state-physics-note-2/fig_14.png)

**3.3.1 Equations of motion.**

$$
\begin{cases} M\dfrac{d^2u_n}{dt^2}=\beta(v_n+v_{n-1}-2u_n),\\[6pt] m\dfrac{d^2v_n}{dt^2}=\beta(u_n+u_{n+1}-2v_n). \end{cases}
$$

Take the lattice-wave solutions $u_n=Ae^{i(qna-\omega t)}$, $v_n=Be^{i(qna-\omega t)}$ and substitute them into the equations to find the relation $\omega(q)$:

$$
\begin{cases} -\omega^2MA=\beta B(1+e^{-iqa})-2\beta A,\\ -\omega^2mB=\beta A(1+e^{iqa})-2\beta B, \end{cases}
$$

$$
\to\ \begin{vmatrix}2\beta-M\omega^2 & -\beta(1+e^{-iqa})\\ -\beta(1+e^{iqa}) & 2\beta-m\omega^2\end{vmatrix} =Mm\omega^4-2\beta(M+m)\omega^2+4\beta^2\sin^2\frac12qa=0 .
$$

Solving gives

> **[Dispersion relation of the diatomic chain]**
> 
> $$\omega_\pm^2=\beta\,\frac{m+M}{mM}\Big\{1\pm\Big[1-\frac{4mM}{(m+M)^2}\sin^2\frac12qa\Big]^{1/2}\Big\}$$
>

Substituting $\omega_\pm$ back gives the amplitude ratio and complex phase of the $m$ and $M$ atoms:

$$
\alpha_\pm=\Big(\frac BA\Big)_\pm=-\frac{M\omega_\pm^2-2\beta}{\beta(1+e^{-iqa})}.
$$

**3.3.2 Acoustic & optical waves.** The dispersion relation $\omega_\pm$ has two branches (let $M>m$, $\mu=\frac{mM}{m+M}$):

![Figure 15](/posts/solid-state-physics-note-2/fig_15.png)

**For the $\omega_-$ branch** (the **acoustic branch**): $q=0$, $\omega_-=\omega^-_{\min}=0$; $q=\pm\frac\pi a$, $\omega_-=\omega^-_{\max}=\sqrt{2\beta/M}$. For small $q$ (long wavelength $\lambda$), $\left.\dfrac{d\omega}{dq}\right|_{q\to0}=\dfrac\omega q$:

$$
\begin{cases} \omega_-(q\to0)=\sqrt{\dfrac{\beta}{2(M+m)}}\,aq=cq, & \text{group velocity independent of frequency: a long-wavelength elastic wave;}\\[8pt] \alpha_-=\Big(\dfrac BA\Big)_-=-\dfrac{M\omega_-^2-2\beta}{2\beta}\approx1, & \text{$M$ and $m$ move together.} \end{cases}
$$

**For the $\omega_+$ branch** (the **optical branch**): at $q=0$, $\omega_+=\omega^+_{\max}=\sqrt{2\beta/\mu}$; at $q=\pm\frac\pi a$, $\omega_+=\omega^+_{\min}=\sqrt{2\beta/m}$. For $q\to0$:

$$
\omega_+(q\to0)\approx\sqrt{\frac{2\beta}\mu}\ \to\ \text{vibration frequency set by $\beta$ and $\mu$};
$$

$$
\alpha_+(q\to0)\approx-\frac Mm\ \to\ \text{$M$ and $m$ vibrate in opposite directions; the center of mass stays at rest}.
$$

For $q\to\pm\frac\pi a$:

$$
\begin{array}{lll} \omega_-\approx\sqrt{2\beta/M}, & \alpha_-\approx0, & M\ \text{moves},\ m\ \text{almost at rest};\\ \omega_+\approx\sqrt{2\beta/m}, & \alpha_+\approx\infty, & m\ \text{moves},\ M\ \text{almost at rest}. \end{array}
$$

Here the heavy and light atoms each form one of 2 standing-wave modes, with $v_g=0$.

When $m\to M$: at the 1BZ boundary $\omega_-=\omega_+$; the lattice parameter $a\to\frac a2$; the 1BZ doubles in size.

> **[Diatomic chain $=$ band-pass filter for lattice waves]**
>
> $\omega>\sqrt{2\beta/\mu}$ & $\omega\in\big(\sqrt{2\beta/M},\sqrt{2\beta/m}\big)$ cannot propagate.

**3.3.3 Born–Kármán boundary condition.** A finite diatomic chain of $N$ unit cells: $u_n=u_{n+N}$, $v_n=v_{n+N}$. Hence $q=\frac{2\pi h}{Na}$, $h\in\mathbb Z$, $h\in(-\frac N2,\frac N2]$. So $q$ takes $N$ uniformly distributed values in the 1BZ, and each $q$ corresponds to $\omega_+(q)$ and $\omega_-(q)$, giving $2N$ degrees of freedom.

### 3.4 3D Lattice Vibrations, Quanta of Lattice Waves: Phonons

1D diatomic chain $\longrightarrow$ 3D lattice with a basis.

**3.4.1 3D lattice vibrations.** **① Properties of 3D lattice waves.** $N$ unit cells, each containing $n$ atoms. Cell positions $\vec{R}_l=l_1\vec{a}_1+l_2\vec{a}_2+l_3\vec{a}_3$, labeled by $l$ for convenience ($l_i=1,2,\dots,N_i$). Lattice displacement vector $u_{lj\sigma}$: displacement, in the $l$-th cell, of the $j$-th atom ($m_j$) along direction $\sigma$ ($\sigma=1,2,3$). There are $3nN$ displacement components in total $\to$ $3nN$ degrees of freedom.

$$
T=\sum_{lj\sigma}\frac12m_j\dot u_{lj\sigma}^2,\qquad V\ \text{expanded to 2nd order: }\ V=\frac12\sum_{ll',jj',\sigma\sigma'}\Big(\frac{\partial^2V}{\partial u_{lj\sigma}\partial u_{l'j'\sigma'}}\Big)_0u_{lj\sigma}u_{l'j'\sigma'} .
$$

Equations of motion

$$
m_j\ddot u_{lj\sigma}=-\sum_{l'j'\sigma'}\lambda_{lj\sigma,l'j'\sigma'}u_{l'j'\sigma'},\qquad \text{force constants}\ \lambda_{lj\sigma,l'j'\sigma'}\equiv\Big[\frac{\partial^2V}{\partial u_{lj\sigma}\partial u_{l'j'\sigma'}}\Big]_0 .
$$

The force constants depend only on relative positions: $\lambda_{lj\sigma,l'j'\sigma'}=\lambda_{jj'\sigma\sigma'}(\vec{R}_l-\vec{R}_{l'})$, hence

$$
m_j\ddot u_{lj\sigma}=-\sum_{l'j'\sigma'}\lambda_{jj'\sigma\sigma'}(\vec{R}_l-\vec{R}_{l'})\,u_{l'j'\sigma'} .
$$

A system of $3nN$ coupled equations with translation symmetry: under translations of $l,l'$ the equations are exactly the same. So we can take lattice-wave solutions

$$
u_{lj\sigma}=A_{j\sigma\vec{q}}\,e^{i(\vec{q}\cdot\vec{R}_l-\omega t)}\qquad\text{(translation symmetry of the unit cells)}.
$$

For a fixed $\vec{q}$, the $j$-th atoms in all cells move along $\sigma$ with the same amplitude but with phase differences. **Analogous to giving the A and B atoms of the diatomic chain their own amplitudes; there is no translation symmetry inside a unit cell.**

Substituting the lattice-wave solution (**the solution after using translation symmetry**) into the original equations:

$$
m_j\omega^2A_{j\sigma\vec{q}}e^{i(\vec{q}\cdot\vec{R}_l-\omega t)}=\sum_{l'j'\sigma'}A_{j'\sigma'\vec{q}}\,\lambda_{jj'\sigma\sigma'}(\vec{R}_l-\vec{R}_{l'})\,e^{i(\vec{q}\cdot\vec{R}_{l'}-\omega t)},
$$

$$
m_j\omega^2A_{j\sigma\vec{q}}=\sum_{j'\sigma'}\underbrace{\Big[\sum_{l-l'}\lambda_{j\sigma j'\sigma'}(\vec{R}_l-\vec{R}_{l'})\,e^{-i\vec{q}\cdot(\vec{R}_l-\vec{R}_{l'})}\Big]}_{\text{depends on }\vec{q}\text{ only}}A_{j'\sigma'\vec{q}} =\sum_{j'\sigma'}\lambda_{j\sigma j'\sigma'}(\vec{q})\,A_{j'\sigma'\vec{q}}.
$$

Here

$$
\lambda_{j\sigma j'\sigma'}(\vec{q})\equiv\sum_{l-l'}\lambda_{j\sigma j'\sigma'}(\vec{R}_l)\,e^{-i\vec{q}\cdot\vec{R}_l}
$$

is the Fourier transform of $\lambda_{j\sigma j'\sigma'}(\vec{R}_l)$ (**we did something similar before**, but there only nearest-neighbor interactions were included (?)). These form a matrix of order $3n$, $\lambda(\vec{q})$: the **dynamical matrix**. This simplifies the equations:

$$
m_j\omega^2A_{j\sigma\vec{q}}=\sum_{j'\sigma'}\lambda_{j\sigma j'\sigma'}(\vec{q})\,A_{j'\sigma'\vec{q}}.
$$

For a nonzero solution we need

> **[Secular equation]**
> 
> $$\big|\lambda_{j\sigma j'\sigma'}(\vec{q})-\omega^2m_j\delta_{jj'}\delta_{\sigma\sigma'}\big|_{3n\times3n}=0$$
>
> which yields $3n$ dispersion relations $\omega_s(\vec{q})$, $s=1,\dots,3n$:
> 
> - 3 acoustic branches: the center-of-mass degrees of freedom of the unit cell;
>
> - $3n-3$ optical branches: the degrees of freedom of the relative motion of atoms within a cell; at high-symmetry points or lines of the 1BZ they split into $2n-2$ transverse and $n-1$ longitudinal branches.

**There is also the property that "independent waves live only in the 1BZ"**: look again at $\lambda_{j\sigma j'\sigma'}(\vec{q})=\sum_l\lambda_{j\sigma j'\sigma'}(\vec{R}_l)e^{-i\vec{q}\cdot\vec{R}_l}$. Since $\vec{K}_h\cdot\vec{R}_l=2\pi n$, we have $\lambda_{j\sigma j'\sigma'}(\vec{q}+\vec{K}_h)=\lambda_{j\sigma j'\sigma'}(\vec{q})$, hence $\omega_s(\vec{q})=\omega_s(\vec{q}+\vec{K}_h)$: the independent wave vectors are restricted to one reciprocal-lattice cell, i.e. the 1BZ.

**② Born–Kármán boundary condition: number of independent wave vectors & number of modes.** Assume the crystal is a regular parallelepiped with edges $N_i\vec{a}_i$: $N=N_1N_2N_3$, $V=N\Omega$. Substituting the boundary condition $u_{l,j\sigma}=u_{l+N_i,j\sigma}$ into our lattice-wave ansatz $u_{lj\sigma}=A_{j\sigma\vec{q}}e^{i(\vec{q}\cdot\vec{R}_l-\omega t)}$ gives $e^{i\vec{q}\cdot N_i\vec{a}_i}=1$, $\vec{q}\cdot N_i\vec{a}_i=2\pi h_i$, with $h_i$ an integer. So the allowed wave vectors are

$$
\vec{q}=\frac{h_1}{N_1}\vec{b}_1+\frac{h_2}{N_2}\vec{b}_2+\frac{h_3}{N_3}\vec{b}_3=\sum_i\frac{h_i}{N_i}\vec{b}_i\qquad(\vec{b}_i\ \text{are the reciprocal basis vectors}).
$$

$\vec{q}\in$ 1BZ, so $-\frac{N_i}2< h_i\le\frac{N_i}2$; hence $h_i$ takes $N_i$ discrete, uniformly distributed values.

> **[Number of modes]**
>
> Number of independent wave vectors $N_1N_2N_3=N$; each $\vec{q}$ corresponds to $3n$ values $\omega_s$, so there are $3nN$ vibrational modes: number of independent lattice-wave modes $=$ total number of degrees of freedom $=3nN$.

**3.4.2 Quanta of lattice waves: **phonons**.** An independent $\vec{q}$ together with $\omega_s(\vec{q})$ is equivalent to a harmonic oscillator described by one normal coordinate $Q_{\vec{q}}$, with energy eigenvalues

$$
\varepsilon_{\vec{q}s}=\Big(n_{\vec{q}s}+\frac12\Big)\hbar\omega_s(\vec{q}).
$$

These normal modes are mutually independent: the energy of the system is determined by the phonon occupation number of each mode. Boltzmann distribution

$$
P_{n_{\vec{q}s}}=\frac{e^{-\beta n_{\vec{q}s}\hbar\omega_s(\vec{q})}}{\sum_{n_{\vec{q}s}}e^{-\beta n_{\vec{q}s}\hbar\omega_s(\vec{q})}},
$$

hence

> **[Mean phonon number and thermal excitation energy]**
> 
> $$\bar n_{\vec{q}s}(T)=\frac1{e^{\beta\hbar\omega_s(\vec{q})}-1},\qquad \bar E_{\vec{q}s}(T)=\Big(\bar n_{\vec{q}s}+\frac12\Big)\hbar\omega_s(\vec{q});$$
> 
> $$\text{total mean phonon number}\ \bar n(T)=\sum_{\vec{q},s}\bar n_{\vec{q}s}(T),\qquad \text{mean thermal excitation energy}\ U^V(T)=\sum_{\vec{q},s}\Big[\bar n_{\vec{q}s}(T)+\frac12\Big]\hbar\omega_s(\vec{q}).$$
>

**② Crystal momentum of phonons.** Does a $\hbar\vec{q}$ phonon carry momentum $\hbar\vec{q}$ like a photon? Physical momentum is tied to the translation symmetry of the particles, but phonon coordinates involve only relative coordinates, so phonons carry no physical momentum.

**Example 5** 1D monatomic chain. $p=m\dfrac{d}{dt}\sum_lu_l(t)$ $\leftarrow$ total momentum. For a phonon of wave vector $q$,

$$
u_l=Ae^{i[qla-\omega(q)t]}=u(t)e^{iqla},\qquad p=m\frac{d}{dt}u(t)\sum_le^{iqla}=m\frac{d u(t)}{dt}N\delta_{q,0}.
$$

So the total momentum of the crystal comes from the $q=0$ mode, i.e. the uniform mode of center-of-mass motion; but $\omega(q)=0$ and there is no restoring force, so this mode is not a phonon mode in the strict sense. Considering the crystal alone, only this non-strict "phonon" with $q=0$, $\omega(q)=0$ contributes to the crystal's momentum.

But when we consider particle & crystal interactions, e.g. photon–crystal: X-ray scattering.

1.  Elastic scattering $\to$ energy is conserved: the photon interacts with the $\omega=0$, $\vec{q}=0$ mode, $\vec{k}'-\vec{k}=\vec{K}_h$, $E(\vec{k}')-E(\vec{k})=0$.

2.  Inelastic scattering $\to$ a phonon of wave vector $\vec{q}$ and frequency $\omega(\vec{q})$ is emitted or absorbed; in the Born approximation:

$$
\underbrace{\vec{k}'-\vec{k}}_{\text{physical momentum of the particle}}=\underbrace{\pm\vec{q}}_{\text{no physical momentum}}+\underbrace{\vec{K}_h}_{\substack{\omega=0,\ \vec{q}=0\ \text{mode}\\ \text{carries physical momentum}}}\quad\text{(conservation of the system's crystal momentum)},\qquad E(\vec{k}')-E(\vec{k})=\pm\hbar\omega_s(\vec{q}).
$$

**(It should be understood as: the physical momentum is carried by the $\vec{q}=0$ mode.)**

**Note.** Since $\vec{q}\neq0$ phonons carry no physical momentum, when a $\vec{q}\neq0$ phonon mode is emitted or absorbed, the $\vec{q}=0$ mode is also excited or absorbed, and must carry exactly the momentum $\hbar(\mp\vec{q}-\vec{K}_h)$. The appearance of $\vec{K}_h$ is due to the symmetry breaking by the lattice.

> **[Phonon]**
>
> Phonon: a phonon is a bosonic quasiparticle of the collective excitations of the lattice, with energy $\hbar\omega_s(\vec{q})$ and crystal momentum $\hbar\vec{q}$. Combinations of T (transverse) / L (longitudinal) with A (acoustic) / O (optical) label the different phonons.

### 3.5 Long-Wavelength Optical Waves in Ionic Crystals

The $\omega_+$ branch of the 1D diatomic chain in the case $q\to0$ $\xrightarrow{\text{generalize}}$ ionic crystals: positive and negative ions move in opposite directions $\to$ accompanied by polarization of the crystal, producing an internal field $\to$ affects the frequencies and optical properties.

**3.5.1 Internal field produced by long-wavelength optical lattice vibrations in ionic crystals.** The positive and negative ions move in opposite directions with relative displacement $\vec{u}_+-\vec{u}_-$; the polarization is

$$
\vec{P}=\frac1\Omega\,q^*(\vec{u}_+-\vec{u}_-)\qquad(\Omega\ \text{primitive-cell volume},\ q^*\ \text{valence charge}).
$$

$\vec{u}_+-\vec{u}_-$ varies $\to$ polarization $\vec{P}=\vec{P}_0e^{i(\vec{q}\cdot\vec{r}-\omega t)}$ (spatial & temporal) $\to$ the polarization produces a macroscopic internal field

$$
\vec{E}=\frac{\frac{\omega^2}{c^2}\vec{P}-\vec{q}(\vec{q}\cdot\vec{P})}{\varepsilon_0(q^2-\omega^2/c^2)}.
$$

Lattice vibrations have longitudinal & transverse modes:

① longitudinal vibration $\vec{P}\parallel\vec{q}$: $\vec{E}_L=-\dfrac{\vec{P}}{\varepsilon_0}$; ② transverse vibration $\vec{P}\perp\vec{q}$: $\vec{E}_T=\dfrac{\omega^2}{\varepsilon_0(c^2q^2-\omega^2)}\vec{P}$ **(electromagnetic wave)**.

\[10pt\] An irrotational field with no accompanying magnetic field $\to$ besides the short-range elastic force, the ions also feel a long-range Coulomb force opposite to their relative displacement $\to$ the total restoring force $\nearrow$ $\to$ the longitudinal mode frequency $\omega_L$ rises. A rotational field accompanied by a magnetic field $\to$ couples to external electromagnetic waves and changes their propagation. If the $\vec{k}$ and $\omega$ of the external electromagnetic field match the transverse optical mode, resonance occurs and the coupling is strongest.

Outside the resonance region:

- $\omega>cq$: $\vec{E}_T$ and $\vec{P}$ are opposite, so the restoring force of the transverse vibration increases; for $q\approx0$, $\vec{E}_T=-\vec{P}/\varepsilon_0$, the same form as the longitudinal field; $\omega_T$ increases.

- $\omega< cq$: $\vec{E}_T$ and $\vec{P}$ are parallel, reducing the restoring force, so $\omega_T$ decreases; for $\omega\ll cq$, $\vec{E}_T\to0$ and its reduction of the restoring force $\to0$, so the resonance frequency is set by the elastic restoring force alone: $\omega=\omega_{TO}$.

**3.5.2 Macroscopic equations of motion for long-wavelength optical waves.**

**① Equations of motion.** Assume each cell contains only $+q$ ($m_+$) and $-q$ ($m_-$), and treat the crystal as an isotropic continuous medium. In the long-wavelength approximation $\vec{u}_+-\vec{u}_-$ is almost the same everywhere in the crystal, so we can use

$$
\vec{W}=\Big(\frac\mu\Omega\Big)^{1/2}(\vec{u}_+-\vec{u}_-)=\rho^{1/2}(\vec{u}_+-\vec{u}_-)
$$

to describe the long-wavelength optical vibrations.

- Kinetic energy density $T=\frac12\dot{\vec{W}}^2$;

- potential energy density $V=V_{\text{elastic}}+V_{\text{pol}}=-\displaystyle\int_0^W\vec{F}\cdot d\vec{W}-\int_0^E\vec{P}\cdot d\vec{E}$, where $\vec{F}$ is the elastic restoring force; in the harmonic approximation $\vec{F}=b_{11}\vec{W}$, $b_{11}<0$.

$\vec{P}=\vec{P}_{\text{displ}}+\vec{P}_{\text{electron}}$ (displacement of the positive and negative ions; the internal field $\vec{E}$ displaces the electrons). In the linear approximation $\vec{P}=b_{12}\vec{W}+b_{22}\vec{E}$, so

$$
V=-\Big(\frac12b_{11}\vec{W}^2+b_{12}\vec{W}\cdot\vec{E}+\frac12b_{22}\vec{E}^2\Big),\qquad b_{ij}\ \text{: dynamical coefficients}.
$$

Lagrangian density:

$$
\mathcal L=T-V=\frac12\dot{\vec{W}}^2+\frac12b_{11}W^2+b_{12}\vec{W}\cdot\vec{E}+\frac12b_{22}E^2 .
$$

This fixes the momentum conjugate to $\vec{W}$, $\vec{p}=\partial\mathcal L/\partial\dot{\vec{W}}=\dot{\vec{W}}$,

$$
H=\frac12\dot{\vec{W}}^2-\Big(\frac12b_{11}W^2+b_{12}\vec{W}\cdot\vec{E}+\frac12b_{22}E^2\Big).
$$

Canonical equation $\ddot{\vec{W}}=b_{11}\vec{W}+b_{12}\vec{E}$.

> **[Huang Kun equations]**
> 
> $$\begin{cases}\ddot{\vec{W}}=b_{11}\vec{W}+b_{12}\vec{E},\\ \vec{P}=b_{21}\vec{W}+b_{22}\vec{E},\end{cases}\qquad b_{12}=b_{21}.$$
>
> A **phenomenological set of equations**; the $b_{ij}$ are determined by experiment.
>

**② Relation between the dielectric function and the dynamical coefficients $b_{11},b_{12},b_{22}$.**

1.  If $\vec{E}$ is a constant electrostatic field and $\vec{W}$ is just a static displacement, then $\ddot{\vec{W}}=0=b_{11}\vec{W}+b_{12}\vec{E}$ $\to$ $b_{11}\vec{W}=-b_{12}\vec{E}$. Substituting into $\vec{P}$:

$$
\vec{P}=\Big(b_{22}-\frac{b_{12}^2}{b_{11}}\Big)\vec{E};\qquad\text{electrostatic polarization: }\ \vec{P}=[\varepsilon(0)-1]\varepsilon_0\vec{E},
$$

so $[\varepsilon(0)-1]\varepsilon_0=b_{22}-\dfrac{b_{12}^2}{b_{11}}$, where $\varepsilon(0)$ is the static dielectric function.

2.  If $\vec{E}$ is a high-frequency field: $\vec{E}$ oscillates much faster than the lattice vibrations, $\vec{W}$ cannot follow, $\vec{W}=0$, hence $\vec{P}=b_{22}\vec{E}$. Then only electronic polarization exists in the crystal: $\vec{P}=[\varepsilon(\infty)-1]\varepsilon_0\vec{E}$, giving $[\varepsilon(\infty)-1]\varepsilon_0=b_{22}$, where $\varepsilon(\infty)$ is the high-frequency dielectric constant.

Hence $[\varepsilon(0)-\varepsilon(\infty)]\varepsilon_0=-\dfrac{b_{12}^2}{b_{11}}$. One can also show $-b_{11}=\omega_{TO}^2=\omega_0^2$, where $\omega_{TO}$ is the uncoupled optical mode frequency, denoted $\omega_0$. Then

> **[Dynamical coefficients]**
> 
> $$b_{11}=-\omega_0^2,\qquad b_{12}=b_{21}=\sqrt{\varepsilon_0[\varepsilon(0)-\varepsilon(\infty)]}\,\omega_0,\qquad b_{22}=[\varepsilon(\infty)-1]\varepsilon_0 .$$
>

$\varepsilon(0)$ and $\varepsilon(\infty)$ follow from the dielectric properties; $\omega_0$ can be measured from the infrared absorption spectrum of the lattice.

**3.5.3 Eigenfrequencies $\omega_{TO}$, $\omega_{LO}$ of long-wavelength optical waves in ionic crystals.** Each cell has 2 atoms or 2 ions $\to$ 3 optical branches (2 transverse, 1 longitudinal). For an isotropic crystal the 2 transverse vibrations are degenerate.

![Figure 16](/posts/solid-state-physics-note-2/fig_16.png)

*Labels: 时几乎不变 = almost unchanged when, 光学波 = optical waves.*

In the long-wavelength limit $\omega$ is almost independent of $q$, giving just two frequencies $\omega_{TO}$ (transverse) and $\omega_{LO}$ (longitudinal).

- For non-ionic crystals: in the long-wavelength case $\omega_{TO}=\omega_{LO}$;

- for ionic crystals: the longitudinal vibration produces a quasi-electrostatic field $\to$ increases the restoring force $\to$ $\omega_{LO}>\omega_{TO}$.

Ignoring the coupling to the transverse field, the eigen-vibrations of the system follow from solving the Huang Kun equations together with the electrostatic equations:

$$
\begin{cases} \ddot{\vec{W}}=b_{11}\vec{W}+b_{12}\vec{E},\\ \vec{P}=b_{21}\vec{W}+b_{22}\vec{E},\\ \nabla\cdot\vec{D}=\nabla\cdot(\varepsilon_0\vec{E}+\vec{P})=0,\\ \nabla\times\vec{E}\approx0 & \text{(no coupling here; drop the rotational field for now)}. \end{cases}
$$

Let $\vec{W}=\vec{W}_T+\vec{W}_L$: $\nabla\times\vec{W}_T\neq0$, $\nabla\cdot\vec{W}_T=0$; $\nabla\times\vec{W}_L=0$, $\nabla\cdot\vec{W}_L\neq0$.

1.  $\ddot{\vec{W}}=b_{11}\vec{W}+b_{12}\vec{E}\ \xrightarrow{\nabla\times}\ \dfrac{d^2}{dt^2}\nabla\times\vec{W}=b_{11}\nabla\times\vec{W}+b_{12}\nabla\times\vec{E}$. Since $\vec{W}=\vec{W}_T+\vec{W}_L$ & $\nabla\times\vec{W}_L=0$ (and $\nabla\times\vec{E}\approx0$), we get $\dfrac{d^2}{dt^2}\nabla\times\vec{W}_T=b_{11}\nabla\times\vec{W}_T$. This gives the eigenfrequency of the uncoupled transverse wave, $\omega_{TO}^2=\omega_0^2=-b_{11}$: it depends only on the elastic restoring force.

2.

$$
\begin{cases}\ddot{\vec{W}}=b_{11}\vec{W}+b_{12}\vec{E}\\ \vec{P}=b_{12}\vec{W}+b_{22}\vec{E}\end{cases}
\xrightarrow{\nabla\cdot}
\begin{cases}\nabla\cdot\ddot{\vec{W}}_L=\dfrac{d^2}{dt^2}(\nabla\cdot\vec{W}_L)=b_{11}\nabla\cdot\vec{W}_L+b_{12}\nabla\cdot\vec{E},\\ \nabla\cdot\vec{P}=b_{12}\nabla\cdot\vec{W}_L+b_{22}\nabla\cdot\vec{E}.\end{cases}
$$

Using $\nabla\cdot\vec{D}=\varepsilon_0\nabla\cdot\vec{E}+\nabla\cdot\vec{P}=0$ we get $\nabla\cdot\vec{E}=-\dfrac{b_{12}}{\varepsilon_0+b_{22}}\nabla\cdot\vec{W}_L$. Substituting back into $\nabla\cdot\ddot{\vec{W}}_L=b_{11}\nabla\cdot\vec{W}_L+b_{12}\nabla\cdot\vec{E}$ gives

$$
\frac{d^2}{dt^2}(\nabla\cdot\vec{W}_L)=\Big(b_{11}-\frac{b_{12}^2}{\varepsilon_0+b_{22}}\Big)\nabla\cdot\vec{W}_L,\qquad \omega_{LO}^2=-\Big(b_{11}-\frac{b_{12}^2}{\varepsilon_0+b_{22}}\Big)=\frac{\varepsilon(0)}{\varepsilon(\infty)}\,\omega_{TO}^2,
$$

where we used $[\varepsilon(0)-1]\varepsilon_0=b_{22}-\dfrac{b_{12}^2}{b_{11}}$, $[\varepsilon(\infty)-1]\varepsilon_0=b_{22}$.

> **[LST relation (Lyddane–Sachs–Teller)]**
> 
> $$\frac{\omega_{LO}}{\omega_{TO}}=\Big[\frac{\varepsilon(0)}{\varepsilon(\infty)}\Big]^{1/2}$$
>

Since $\varepsilon(0)$ is the response of all charged particles while $\varepsilon(\infty)$ is only the electronic response $\to$ in general $\varepsilon(0)>\varepsilon(\infty)$.

- Ionic crystals: the longitudinal frequency $\omega_{LO}$ of long-wavelength optical waves $>$ the uncoupled transverse frequency $\omega_{TO}$, because the longitudinal wave increases the restoring force.

- For non-ionic crystals, the lattice motion ($\vec{W}$) produces no displacement polarization ($\vec{P}$) (no contribution) $\to$ $\omega_{LO}=\omega_{TO}$.

**3.5.4 **Polaritons**.** Now we discuss the interaction between transverse optical modes & electromagnetic waves: resonance condition $\to$ phonon–photon coupling $\to$ the propagation of electromagnetic waves is modified.

![Figure 17](/posts/solid-state-physics-note-2/fig_17.png)

*Labels: 类声子 = phonon-like, 类光子 = photon-like, 未耦合 = uncoupled, 声子、 = phonon, 声子、光子 = phonon, photon, 频隙中虚波矢大小 = magnitude of the imaginary wave vector in the frequency gap, 极化激元 = polariton.*

- The region where $\omega_{TO}$ crosses the photon dispersion relation $\to$ the resonance region.

- The long-wavelength transverse optical mode frequency is $\omega_{TO}\approx10^{13}\ \text{s}^{-1}$, in the far infrared; at resonance the wave vector is $\approx\omega_{TO}/c\approx300\ \text{cm}^{-1}$, while the wave vector at the BZ boundary is $\approx10^7\ \text{cm}^{-1}$, so these coupling processes happen at the BZ center (small wave vectors).

- The quanta of the coupled phonon–photon field $\to$ polaritons.

When discussing the eigen-vibrations of long-wavelength optical waves without transverse-field coupling, we neglected the rotational electromagnetic field produced by the transverse polarization (i.e. set $\nabla\times\vec{E}\approx0$) and solved the electrostatic equations together with the Huang Kun equations. When discussing phonon & photon coupling, since both the external electromagnetic field and the electromagnetic field accompanying the transverse vibration are rotational, we can no longer take $\nabla\times\vec{E}\approx0$, and must use the Maxwell equations $+$ the Huang Kun equations.

For a non-magnetic insulating crystal: permeability $\mu_r\approx1$, current $\vec{j}=0$, free charge $\rho=0$. The equations are

$$
\begin{cases} \ddot{\vec{W}}=b_{11}\vec{W}+b_{12}\vec{E}, & \vec{P}=b_{21}\vec{W}+b_{22}\vec{E},\\[2pt] \nabla\times\vec{E}=-\mu_0\dfrac{\partial\vec{H}}{\partial t}, & \nabla\times\vec{H}=\dfrac{\partial}{\partial t}(\varepsilon_0\vec{E}+\vec{P}),\\[6pt] \nabla\cdot\vec{D}=\nabla\cdot(\varepsilon_0\vec{E}+\vec{P})=0, & \nabla\cdot\vec{H}=0. \end{cases}
$$

Take the wave solutions (wave vector $\vec{q}$) $\vec{W}=\vec{W}_0e^{i(\vec{q}\cdot\vec{r}-\omega t)}$, $\vec{P}=\vec{P}_0e^{i(\vec{q}\cdot\vec{r}-\omega t)}$, $\vec{E}=\vec{E}_0e^{i(\vec{q}\cdot\vec{r}-\omega t)}$, $\vec{H}=\vec{H}_0e^{i(\vec{q}\cdot\vec{r}-\omega t)}$, and substitute them back into the equations:

$$
\begin{cases} -\omega^2\vec{W}_0=b_{11}\vec{W}_0+b_{12}\vec{E}_0, & \vec{P}_0=b_{12}\vec{W}_0+b_{22}\vec{E}_0,\\ \vec{q}\times\vec{E}_0=\mu_0\omega\vec{H}_0, & \vec{q}\times\vec{H}_0=-\omega(\varepsilon_0\vec{E}_0+\vec{P}_0),\\ \vec{q}\cdot(\varepsilon_0\vec{E}_0+\vec{P}_0)=0, & \vec{q}\cdot\vec{H}_0=0. \end{cases}
$$

Eliminating $\vec{W}_0$ gives $\vec{P}_0=\Big(b_{22}-\dfrac{b_{12}^2}{b_{11}+\omega^2}\Big)\vec{E}_0$; from $\vec{q}\cdot(\varepsilon_0\vec{E}_0+\vec{P}_0)=0$ we get

$$
(\vec{q}\cdot\vec{E}_0)\Big(\varepsilon_0+b_{22}-\frac{b_{12}^2}{b_{11}+\omega^2}\Big)=0 .
$$

2 cases:

1.  Longitudinal wave $\vec{q}\cdot\vec{E}_0\neq0$: then $\varepsilon_0+b_{22}-\dfrac{b_{12}^2}{b_{11}+\omega^2}=0$, which gives

$$
\omega^2=\omega_{LO}^2=-\Big(b_{11}-\frac{b_{12}^2}{\varepsilon_0+b_{22}}\Big)=\Big[\frac{\varepsilon(0)}{\varepsilon(\infty)}\Big]\omega_{TO}^2\quad\text{(dispersion relation of the longitudinal lattice wave)},
$$

so longitudinal phonons do not couple to the electromagnetic field.

2.  Transverse wave $\vec{q}\cdot\vec{E}_0=0$: we cannot simply solve $(\vec{q}\cdot\vec{E}_0)\big(\varepsilon_0+b_{22}-\frac{b_{12}^2}{b_{11}+\omega^2}\big)=0$ for $\omega$. Note that $\vec{q}\perp\vec{E}_0\perp\vec{H}_0$. From $\vec{q}\times\vec{E}_0=\mu_0\omega\vec{H}_0$ we get $qE_0-\mu_0\omega H_0=0$; from $\vec{q}\times\vec{H}_0=-\omega(\varepsilon_0\vec{E}_0+\vec{P}_0)$ and $\vec{P}_0=\big(b_{22}-\frac{b_{12}^2}{b_{11}+\omega^2}\big)\vec{E}_0$ we get $\omega\big(\varepsilon_0+b_{22}-\frac{b_{12}^2}{b_{11}+\omega^2}\big)E_0-qH_0=0$.

These are homogeneous equations in $E_0$, $H_0$; the condition for a nonzero solution is $\Delta=0$, i.e.

$$
\frac{q^2}{\mu_0\omega^2}=\varepsilon_0+b_{22}-\frac{b_{12}^2}{b_{11}+\omega^2}.
$$

Then with $\mu_0\varepsilon_0=1/c^2$ $\to$ $\dfrac{q^2c^2}{\omega^2}=\varepsilon(\infty)\dfrac{\omega_{LO}^2-\omega^2}{\omega_{TO}^2-\omega^2}$, from which

$$
\varepsilon(\infty)\omega^4-[\varepsilon(\infty)\omega_{LO}^2+c^2q^2]\omega^2+c^2q^2\omega_{TO}^2=0 .
$$

This gives the dispersion relation of polaritons:

> **[Dispersion relation of polaritons (transverse lattice waves)]**
> 
> $$\omega_\pm^2(q)=\frac12\Big\{\omega_{LO}^2+\frac{c^2q^2}{\varepsilon(\infty)}\pm\Big[\omega_{LO}^4+\frac{c^4q^4}{\varepsilon^2(\infty)}+\frac{2c^2q^2}{\varepsilon(\infty)}\big(\omega_{LO}^2-2\omega_{TO}^2\big)\Big]^{1/2}\Big\}$$
>

1.  In the small-wave-vector region $q\to0$: the electric restoring force for both transverse and longitudinal vibrations is almost $-\vec{P}/\varepsilon_0$,

$$
\omega_+^2\approx\omega_{LO}^2\ \ \text{(phonon-like)},\qquad \omega_-^2\approx c^2q^2/\varepsilon(0)\ \ \text{(low-frequency photon dispersion, photon-like)}.
$$

2.  $qc\gg\omega_L\sqrt{\varepsilon(\infty)}$:

$$
\omega_+^2\approx c^2q^2/\varepsilon(\infty)\ \ \text{(photon-like)},\qquad \omega_-^2\approx\omega_{TO}^2\ \ \text{(phonon-like)}.
$$

Here the electric field produced by the transverse vibration $\vec{E}_T\to0$, and the vibration frequency is approximately the uncoupled one.

In the resonance region the coupling is strong; TO phonons & photons are then no longer independent elementary excitations $\to$ mixed photon–phonon modes.

![Figure 18](/posts/solid-state-physics-note-2/fig_18.png)

*Labels: 无耦合）各向同性 = uncoupled) isotropic, 非离子晶体 = non-ionic crystal, 支简并横模、 = degenerate transverse branches, 支纵模： = longitudinal branch, 二者在各向同性非离子晶体中进一步简并 = the two are further degenerate in an isotropic non-ionic crystal, 无耦合）离子晶体 = uncoupled) ionic crystal.*

![Figure 19](/posts/solid-state-physics-note-2/fig_19.png)

*Labels: 纵模不耦合 = the longitudinal mode does not couple, 新的横模的色散关系 = dispersion relation of the new transverse modes.*

**Summary.**

- A 3D crystal of $N$ cells with $n$ atoms per cell has $3Nn$ degrees of freedom $\to$ hence $3Nn$ independent vibrational modes.

- Born–Kármán periodic boundary condition $\to$ only $N$ uniformly distributed $\vec{q}$ in the 1BZ are allowed.

- The $\omega(\vec{q})$ solutions of the secular equation $\to$ $3n$ solutions: 3 acoustic branches (center-of-mass degrees of freedom of the cell, treating the cell entirely as one particle); $3n-3$ optical branches (degrees of freedom of the relative motion of atoms within the cell), which at high-symmetry points or lines of the BZ split into $2(n-1)$ transverse branches (vibration $\perp\vec{q}$) and $n-1$ longitudinal branches (vibration $\parallel\vec{q}$).

- This section discusses optical waves in the long-wavelength limit ($q\to0$): in an ionic crystal the atoms in a cell move in opposite directions ($\oplus\!\to\ \leftarrow\!\ominus$). Taking NaCl as an example, $n=2$, there are 3 optical branches. Huang Kun equations $\ddot{\vec{W}}=b_{11}\vec{W}+b_{12}\vec{E}$, $\vec{P}=b_{21}\vec{W}+b_{22}\vec{E}$ $\xrightarrow{\text{coefficient analysis}}$ $b_{11}=-\omega_{TO}^2=-\omega_0^2$, $b_{12}=b_{21}=[\varepsilon(0)-\varepsilon(\infty)]^{1/2}\varepsilon_0^{1/2}\omega_0$, $b_{22}=[\varepsilon(\infty)-1]\varepsilon_0$.

- LST relation: $\omega_{LO}/\omega_{TO}=[\varepsilon(0)/\varepsilon(\infty)]^{1/2}$.

**② Photon–phonon coupling produces a forbidden frequency band.**

![Figure 20](/posts/solid-state-physics-note-2/fig_20.png)

*Labels: 频率禁带 = forbidden frequency band, 新的横模的色散关系 = dispersion relation of the new transverse modes, 纵模不耦合 = the longitudinal mode does not couple.*

There are no polariton modes in the range $\omega_{TO}<\omega<\omega_{LO}$: electromagnetic waves at these frequencies cannot propagate in the crystal. **(How is this related to the lattice-wave frequencies?)**

$\bigstar$ Consider the dielectric function $\varepsilon(\omega)=c^2q^2/\omega^2$ **(how is this obtained?)**. Combining with $\dfrac{c^2q^2}{\omega^2}=\varepsilon(\infty)\dfrac{\omega_{LO}^2-\omega^2}{\omega_{TO}^2-\omega^2}$ gives

$$
\varepsilon(\omega)=\varepsilon(\infty)\frac{\omega_{LO}^2-\omega^2}{\omega_{TO}^2-\omega^2},\qquad \omega=\omega_{LO}\ \text{is a zero},\ \ \omega=\omega_{TO}\ \text{is a pole}.
$$

![Figure 21](/posts/solid-state-physics-note-2/fig_21.png)

Between $\omega_{TO}$ and $\big(\frac{\varepsilon(0)}{\varepsilon(\infty)}\big)^{1/2}\omega_{TO}$, $q$ is imaginary $\to$ evanescent waves, because $\varepsilon(\omega)=\dfrac{c^2q^2}{\omega^2}<0\ \to\ q^2<0$.

$$
\text{crystal reflectivity}\quad R(\omega)=\bigg|\frac{\sqrt{\varepsilon(\omega)}-1}{\sqrt{\varepsilon(\omega)}+1}\bigg|=1\qquad(\sqrt{\varepsilon(\omega)}\ \text{is imaginary}).
$$

Electromagnetic waves in the forbidden frequency band are totally reflected.

Experiment (Expr.): the reflectivity of NaCl does not reach 100%, because the crystal itself has losses; temperature $\nearrow$, losses $\nearrow$.

![Figure 22](/posts/solid-state-physics-note-2/fig_22.png)

*Labels: 波长 = wavelength.*

But for thin films thinner than the wavelength, $\omega\to\omega_{LO}$, $|q|$ is small, and transmission is possible.

---

## 2.2 Localized Modes, Phonon Density of States, Thermal Expansion, Lattice Thermal Conduction

Fully recovered～

Was shocked to discover that my Zhihu creator level is now high enough to start earning a little money～

Then discovered that either linking my account goes wrong, or I'm just not interested in the recommended questions～

Oh well～

### 3.6 Vibrations of Imperfect Lattices: Localized Modes

Previous sections $\to$ ideal, perfect lattices; this section $\to$ imperfections (lattice defects, surface effects) $\to$ complete disorder. The simplified model discussed in this section: a 1D atomic chain containing an impurity atom.

**3.6.1 1D perfect monatomic chain.** First let's recall the perfect chain. Review of the dispersion relation:

$$
u_l=Ae^{i[qla-\omega(q)t]},\quad q\in\text{1BZ};\qquad \omega(q)=\omega_m\Big|\sin\Big(\frac12qa\Big)\Big|,\quad \omega_m=2\sqrt{\beta/m}.
$$

1.  $\omega\le\omega_m$: the wave vector $q$ has real solutions, corresponding to lattice waves that propagate through the crystal without attenuation $\to$ **extended modes**.

2.  $\omega>\omega_m$: suppose the solution $q$ has $\operatorname{Re}(q)>0$; then $\sin(\frac12qa)=\omega/\omega_m>1$, so $q\in\mathbb C$ is complex and has a decaying part: $q=q_1+iq_2$,

$$
\sin\Big(\frac12qa\Big)=\sin\frac12(q_1+iq_2)a=\sin\Big(\frac12q_1a\Big)\cosh\Big(\frac12q_2a\Big)+i\cos\Big(\frac12q_1a\Big)\sinh\Big(\frac12q_2a\Big).
$$

$\omega/\omega_m\in\mathbb R$ while $q_2\neq0$, so $\cos(\frac12q_1a)=0$, giving $\frac12q_1a=(h\pm\frac12)\pi$, $q_1=(h\pm\frac12)\frac{2\pi}a=K_h\pm\frac\pi a$. Since $q_1\in$ 1BZ, $q_1=\frac\pi a$; and $q_2=\frac2a\operatorname{arccosh}\frac\omega{\omega_m}$.

![Figure 23](/posts/solid-state-physics-note-2/fig_23.png)

*Labels: 平面内的复波矢支 = complex-wave-vector branch in the plane.*

So the vibration is

$$
\begin{aligned} u_n=Ae^{i(qna-\omega t)}&=Ae^{i(\frac\pi a+i\frac2a\operatorname{arccosh}\frac\omega{\omega_m})na-i\omega t} =Ae^{in\pi}\underbrace{e^{-2n\operatorname{arccosh}\frac\omega{\omega_m}}}_{\text{decays with }n\text{}}\underbrace{e^{-i\omega t}}_{\text{oscillation}}\\ &=A(-1)^ne^{-\alpha n}e^{-i\omega t},\qquad \alpha\equiv2\operatorname{arccosh}\frac\omega{\omega_m}. \end{aligned}
$$

![Figure 24](/posts/solid-state-physics-note-2/fig_24.png)

We will see below that impurities give rise to localized modes.

**3.6.2 1D atomic chain with a single defect.**

![Figure 25](/posts/solid-state-physics-note-2/fig_25.png)

Let $\varepsilon=\dfrac{m-m'}{m}$: $\varepsilon\in(0,1)$ is a light impurity; $\varepsilon\in(-\infty,0)$ is a heavy impurity.

First write the Hamiltonian $H=T+V$:

$$
T=\frac12m\sum_l\dot u_l^2+\frac12(m'-m)\dot u_0^2,\qquad V=\frac12\beta\sum_l(u_{l+1}-u_l)^2\ \ \text{(potential energy in the harmonic approximation)}.
$$

Since the impurity atom breaks translation symmetry, $u_l$ cannot be written in lattice-wave form; but it can be Fourier-expanded in the vibrational modes of the perfect chain (**really just a change of generalized coordinates**):

$$
u_l=\frac1{\sqrt N}\sum_qQ_qe^{iqla}\qquad\text{(change $u_l$ to the normal-mode coordinates $Q_q$)}.
$$

So the kinetic energy is

$$
\begin{aligned} T&=\frac12m\sum_l\dot u_l^2+\frac12(m'-m)\dot u_0^2 =\frac12m\sum_l\sum_q\sum_{q'}\frac1N\dot Q_q\dot Q_{q'}e^{i(q+q')la}+\frac12\,\frac{m'-m}N\sum_q\sum_{q'}\dot Q_q\dot Q_{q'}\\ &=\frac12m\sum_q\dot Q_q\dot Q_{-q}+\underbrace{\frac12\,\frac{m'-m}N\Big(\sum_q\dot Q_q\Big)^2}_{\text{absent for the perfect chain}}, \end{aligned}
$$

using the orthogonality relation $\frac1N\sum_le^{i(q+q')la}=\delta_{q,-q'}$. The potential energy is

$$
V=\frac12m\sum_q\omega_0^2(q)\,Q_qQ_{-q},\qquad \omega_0^2(q)=\frac{2\beta}m\big(1-\cos(qa)\big)\ \text{are the eigenfrequencies of the perfect crystal}.
$$

$L=T-V$ (solve the equations of motion in the new coordinates):

$$
P_{-q}=\frac{\partial L}{\partial\dot Q_{-q}}=m\dot Q_q+\frac{m'-m}N\sum_{q'}\dot Q_{q'},\qquad \text{canonical equation}\ \dot P_{-q}=-\frac{\partial H}{\partial Q_{-q}}=-m\omega_0^2(q)Q_q,
$$

giving

$$
m\ddot Q_q+\frac{m'-m}N\sum_{q'}\ddot Q_{q'}=-m\omega_0^2(q)Q_q\qquad\text{($N$ equations of motion; homogeneous 2nd-order ODEs)}.
$$

Substitute $Q_q\sim e^{-i\omega t}$, where $\omega$ is the frequency (of the defective crystal) to be found: all solutions should have this form; then we solve for $N$ values of $\omega$, and each general $Q_q$ ($u_n$) is a linear superposition of oscillations at these $\omega$. Then

$$
Q_q=\frac\varepsilon N\,\frac{\omega^2}{\omega^2-\omega_0^2(q)}\sum_{q'}Q_{q'},\qquad \sum_qQ_q=\Big[\sum_q\frac\varepsilon N\,\frac{\omega^2}{\omega^2-\omega_0^2(q)}\Big]\sum_{q'}Q_{q'} .
$$

> **[Eigenfrequencies of an atomic chain with a single defect]**
> 
> $$F(\omega^2)=\frac{\varepsilon\omega^2}N\sum_q\frac1{\omega^2-\omega_0^2(q)}=1\qquad\text{(transcendental equation, solved graphically)}$$
>

![Figure 26](/posts/solid-state-physics-note-2/fig_26.png)

*Labels: 轻杂质 = light impurity, 重杂质 = heavy impurity, 移到禁带 = shifted into the forbidden band.*

1.  Light impurity: every eigenfrequency shifts upward; one vibrational mode moves into the forbidden band $\omega>\omega_m$ $\to$ a localized mode centered on the impurity atom ($\omega>\omega_m$, hence a decaying wave).

2.  Heavy impurity: every eigenfrequency shifts downward, and no localized mode splits off. This is because we are now discussing a monatomic chain with only the acoustic branch, whose lower bound is $\omega=0$ (each atom is its own center of mass). For a lattice with a basis, the lower edge of the optical band is nonzero, so a heavy impurity may produce a localized mode in the gap below the optical band: there is a lower bound and a gap, and a heavy impurity $\to$ shifts eigenfrequencies down.

![Figure 27](/posts/solid-state-physics-note-2/fig_27.png)

*Labels: 有下界，有禁带 = bounded below, with a band gap.*

**3.6.3 Localized modes.** Earlier we used a Fourier transform (switching to the normal coordinates of the perfect chain) to find the vibration frequencies of a 1D atomic chain with a defect: from $\omega_0^2(q)\to\omega^2(q)$, with $q$ taking $N$ discrete values. Light impurity $\to$ localized mode: now we discuss this localized mode starting from the equations of motion. The equations of motion for $u_l$:

$$
\begin{cases} m'\ddot u_0-\beta(u_1+u_{-1}-2u_0)=0, & l=0,\\ m\ddot u_l-\beta(u_{l+1}+u_{l-1}-2u_l)=0, & l\neq0. \end{cases}
$$

The impurity at $l=0$ $\to$ breaks translation symmetry: we cannot use the wave-like solution $e^{i(qna-\omega t)}$, but the time dependence of $u_l$ can still be taken as $u_l=U_le^{-i\omega t}$. Substituting into the equations:

$$
\begin{cases} U_1+U_{-1}+\Big[\dfrac{4\omega^2}{\omega_m^2}(1-\varepsilon)-2\Big]U_0=0, & n=0,\\[8pt] U_{n+1}+U_{n-1}+\Big[\dfrac{4\omega^2}{\omega_m^2}-2\Big]U_n=0, & n\neq0. \end{cases}
$$

By symmetry there may be symmetric solutions $U_n=U_{-n}$ and antisymmetric solutions $U_n=-U_{-n}$. For the antisymmetric solution $U_0=0$, $U_1+U_{-1}=0$, so the $n=0$ equation is useless; hence we consider the symmetric solution and set $U_n=A\lambda^{|n|}$.

Substituting into the second equation: $A\Big[\lambda^{|n+1|}+\lambda^{|n-1|}+\lambda^{|n|}\Big(\dfrac{4\omega^2}{\omega_m^2}-2\Big)\Big]=0$, hence

$$
\lambda^2+\Big(\frac{4\omega^2}{\omega_m^2}-2\Big)\lambda+1=0,\qquad \begin{cases}\lambda_+\lambda_-=1,\\ \lambda_++\lambda_-=2-\dfrac{4\omega^2}{\omega_m^2}.\end{cases}
$$

**① For $\omega<\omega_m$**, outside the forbidden band, $\Delta<0$: the solutions are complex-conjugate roots $\lambda=e^{\pm iqa}$, exactly the phase difference between neighboring atoms in a lattice wave; this corresponds to extended modes. Hence

$$
U_l=Ae^{iqa|l|}+Be^{-iqa|l|},\qquad u_l=U_le^{-i\omega t}\ \ \text{substituting into the equations gives}\ \ \omega^2=\omega_m^2\sin^2\Big(\frac12qa\Big).
$$

This shows the dispersion relation ($\omega<\omega_m$) is unchanged. Under the Born–Kármán boundary condition the uniformly distributed $q$ originally correspond to discrete frequencies $\omega_{0i}$; with a defect (light impurity) each $\omega_{0i}$ is raised.

![Figure 28](/posts/solid-state-physics-note-2/fig_28.png)

*Labels: 移到局域模 = shifted into the localized mode.*

Substituting into the equation for $U_0$, $U_1+U_{-1}+\big[\frac{4\omega^2}{\omega_m^2}(1-\varepsilon)-2\big]U_0=0$, gives

$$
\begin{gathered} (Ae^{iqa}+Be^{-iqa})+(Ae^{iqa}+Be^{-iqa})+\Big[\frac{4\omega^2}{\omega_m^2}(1-\varepsilon)-2\Big](A+B)=0\\ \to\ \frac{Ae^{iqa}+Be^{-iqa}}{A+B}+\Big(\frac{2\omega^2}{\omega_m^2}(1-\varepsilon)-1\Big)=0 . \end{gathered}
$$

Since $U_l$ is a real displacement, $A^*=B$: $A=\frac C2e^{-i\delta}$, $B=\frac C2e^{i\delta}$ $\Rightarrow$ $U_l=C\cos(qa|l|-\delta)$. Substituting gives

$$
\frac{\cos(qa-\delta)}{\cos\delta}=2\sin^2\frac{qa}2\,(\varepsilon-1)+1 .
$$

The vibrational modes with $\omega<\omega_m$ change only slightly compared with the perfect chain; they are all extended modes, with a small shift $\delta$. Solving for the phase shift:

> **[Phase shift of extended modes]**
> 
> $$\tan\delta=\varepsilon\tan\Big(\frac12qa\Big)$$
>
> The phase shift $\delta$ depends on $\varepsilon$ & the wave vector $q$: the more $m'$ differs from $m$ and the shorter the wavelength, the larger the phase shift $\delta$.
>

**② For $\omega>\omega_m$**, the equation for $\lambda$ has real roots, $U_l=A\lambda^{|l|}$:

$$
2\lambda+\frac{4\omega^2}{\omega_m^2}(1-\varepsilon)-2=0\ \ (l=0),\qquad \lambda^2+\Big(\frac{4\omega^2}{\omega_m^2}-2\Big)\lambda+1=0\ \ (l\neq0).
$$

Eliminating $\omega$: $(\lambda-1)\big[\lambda(1+\varepsilon)+(1-\varepsilon)\big]=0$, giving $\lambda=1$ (not a lattice vibration) and $\lambda=-\dfrac{1-\varepsilon}{1+\varepsilon}$.

Light impurity $0<\varepsilon<1$: $\lambda<0$, $|\lambda|<1$, so

> **[Localized mode]**
> 
> $$\omega^2=\frac{\omega_m^2}{1-\varepsilon^2},\qquad u_l=A(-1)^{|l|}\Big(\frac{1-\varepsilon}{1+\varepsilon}\Big)^{|l|}e^{-i\omega t}\quad\text{(neighboring atoms vibrate in opposite directions)},$$
>
> The solution can also be written as $u_l=A(-1)^le^{-\alpha|l|}e^{-i\omega t}$, $\alpha=\ln\dfrac{1+\varepsilon}{1-\varepsilon}$.
>

**Conclusion**: any breaking of a periodic structure can lead to localized states.

**Summary (monatomic chain with a defect).**

- Keep the normal coordinates of the perfect chain: $T=\frac12m\sum\dot Q_q\dot Q_{-q}+\frac12\frac{m'-m}N\big(\sum\dot Q_q\big)^2$, $V=\frac12m\sum_q\omega_0^2(q)Q_qQ_{-q}$.

- Equations of motion: $P_{-q}=\dfrac{\partial L}{\partial\dot Q_{-q}}=m\dot Q_q+\dfrac{m'-m}N\sum_{q'}\dot Q_{q'}$,  
  $\dot P_{-q}=-\dfrac{\partial H}{\partial Q_{-q}}=-m\omega_0^2(q)Q_q$ $\to$ $m\ddot Q_q+\frac{m'-m}N\sum_{q'}\ddot Q_{q'}=-m\omega_0^2(q)Q_q$.

- Substituting the wave solution (time dependence $e^{-i\omega t}$) gives $Q_q=\dfrac\varepsilon N\dfrac{\omega^2}{\omega^2-\omega_0^2(q)}\sum_{q'}Q_{q'}$; summing then gives $F(\omega^2)=\dfrac{\varepsilon\omega^2}N\sum_q\dfrac1{\omega^2-\omega_0^2(q)}$.

- Back to the equations of motion for the localized mode: $u_1+u_{-1}+\big(\frac{4\omega^2}{\omega_m^2}(1-\varepsilon)-2\big)u_0=0$;  
  $u_{l+1}+u_{l-1}+\big(\frac{4\omega^2}{\omega_m^2}-2\big)u_l=0$ ($l\neq0$). Symmetric solution (antisymmetric one omitted): let $u_l=U_le^{-i\omega t}$, $U_l=A\lambda^{|l|}$.

  1.  $\omega<\omega_m$: $\lambda=e^{\pm iqa}$, $U_l=Ae^{iqa|l|}+Be^{-iqa|l|}$, $A=\frac C2e^{-i\delta}$, $B=\frac C2e^{i\delta}$, $\tan\delta=\varepsilon\tan(\frac12qa)$;

  2.  $\omega>\omega_m$: $\lambda=-\frac{1-\varepsilon}{1+\varepsilon}$ ($\lambda=1$ discarded).

### 3.7 Lattice Heat Capacity

**3.7.1 **Phonon density of states**.** One normal mode corresponds to one phonon.

$$
U^V(T,V)=\sum_{\vec{q},s}\Big[n_{\vec{q}s}(T)+\frac12\Big]\hbar\omega_s(\vec{q}),\qquad n_{\vec{q}s}(T)=\big[e^{\hbar\omega_s(\vec{q})/k_BT}-1\big]^{-1}\ \text{is the mean phonon number}.
$$

$\to$ heat capacity

$$
C_V(T)=\left.\frac{\partial U^V(T,V)}{\partial T}\right|_V=\sum_{\vec{q},s}C[\omega_s(\vec{q})],\qquad C[\omega_s(\vec{q})]=k_B\frac{\big(\frac{\hbar\omega_s(\vec{q})}{k_BT}\big)^2e^{\hbar\omega_s(\vec{q})/k_BT}}{\big(e^{\hbar\omega_s(\vec{q})/k_BT}-1\big)^2},
$$

$C[\omega_s(\vec{q})]$ denotes the contribution of $\omega_s(\vec{q})$ to the heat capacity. Since $\vec{q}$ is quasi-continuously distributed in $\vec{q}$-space, the sum over independent $\vec{q}$ ($\vec{q}\in$ 1BZ) can be replaced by an integral:

$$
C_V(T)=\underbrace{\frac V{(2\pi)^3}}_{\text{density of wave vectors in }\vec{q}\text{-space}}\sum_s\int_{\Omega^*}d\vec{q}\ C[\omega_s(\vec{q})],
$$

$d^3q$ contains $\dfrac{d^3q}{(2\pi)^3/V}$ (allowed) wave vectors of the original quasi-continuous distribution. Since $C[\omega_s(\vec{q})]$ depends only on $\omega$, this can also be viewed as an integral over $\omega$, but then the distribution is no longer quasi-uniform, and a weight factor $\rho(\omega)$ is introduced:

$$
C_V(T)=\int_0^\infty\rho(\omega)\,C(\omega)\,d\omega,\qquad C(\omega)=k_B\frac{\big(\frac{\hbar\omega}{k_BT}\big)^2e^{\hbar\omega/k_BT}}{\big(e^{\hbar\omega/k_BT}-1\big)^2}\ \ \text{(already derived from the Boltzmann distribution)}.
$$

The total number of modes should equal the number of independent $\vec{q}$: $\int_0^\infty\rho(\omega)d\omega=3nN$. Since $\int_0^\infty\rho(\omega)d\omega=\frac V{(2\pi)^3}\sum_s\int_{\Omega^*}d\vec{q}$, applying $\delta(\omega-\omega_s(\vec{q}))$ on both sides, i.e. using the $\delta$ function $\to$

$$
\rho(\omega)=\frac V{(2\pi)^3}\sum_s\int_{\Omega^*}d\vec{q}\ \delta[\omega-\omega_s(\vec{q})]\qquad\text{(physical meaning: pick out $\omega$ from $\{\omega_s(\vec{q})\}_{\vec{q},s}$)},
$$

$\Omega^*=(2\pi)^3/\Omega$, $V=N\Omega$.

A more concrete picture:

![Figure 29](/posts/solid-state-physics-note-2/fig_29.png)

*Labels: 空间 = space.*

Number of modes in $\omega\sim\omega+d\omega$: volume element $d^3q=dS_\omega\,dq_\perp$, $d\omega=|\nabla_{\vec{q}}\omega_s(\vec{q})|\,dq_\perp$, so $dq_\perp=\dfrac{d\omega}{|\nabla_{\vec{q}}\omega_s(\vec{q})|}$.

$$
\sum_{\omega\ \text{surface}}d^3q\cdot\underbrace{\frac V{(2\pi)^3}}_{\text{uniform distribution}}=\frac V{(2\pi)^3}\sum_s\iint dS_\omega\,dq_\perp=\frac V{(2\pi)^3}\sum_s\iint\frac{dS_\omega}{|\nabla_{\vec{q}}\omega_s(\vec{q})|}\,d\omega .
$$

Hence

$$
\begin{aligned} \rho(\omega)&=\frac V{(2\pi)^3}\sum_s\iiint dS_\omega\,dq_\perp\,\delta(\omega-\omega(\vec{q})) =\frac V{(2\pi)^3}\sum_s\iiint\frac{dS_\omega}{|\nabla_{\vec{q}}\omega_s(\vec{q})|}\,\delta(\omega-\omega(\vec{q}))\,d\omega\\ &=\frac V{(2\pi)^3}\sum_s\iint\frac{dS_\omega}{|\nabla_{\vec{q}}\omega_s(\vec{q})|}. \end{aligned}
$$

This gives another expression for $\rho(\omega)$:

> **[Phonon density of states]**
> 
> $$\rho(\omega)=\frac V{(2\pi)^3}\sum_s\int_{\Omega^*}d\vec{q}\ \delta[\omega-\omega_s(\vec{q})] \ \xrightarrow{\text{change the integration}}\ \rho(\omega)=\frac V{(2\pi)^3}\sum_s\iint_{S_\omega}\frac{dS_\omega}{|\nabla_{\vec{q}}\omega_s(\vec{q})|}$$
>
> where $\sum_s\iint_{S_\omega}\frac{dS_\omega}{|\nabla_{\vec{q}}\omega_s|}$ in different dimensions reads:
> 
> $$\begin{cases} \text{3D: }\ \displaystyle\sum_s\iint\frac{dS_\omega}{|\nabla_{\vec{q}}\omega_s(\vec{q})|} & \text{(constant-frequency surface)},\\[10pt] \text{2D: }\ \displaystyle\sum_s\oint\frac{dl_m}{|\nabla_{\vec{q}}\omega_s(\vec{q})|} & \text{(constant-frequency line)},\\[10pt] \text{1D: }\ \displaystyle\sum_s\frac{2}{|d\omega_s(q)/dq|} & \text{(two points)}. \end{cases}$$
>

The phonon density of states reflects the main features of thermal excitation $\to$ it governs the physical processes in the lattice that involve lattice vibrations.

Critical points where the phonon group velocity $\vec{v}(\vec{q})=\nabla_{\vec{q}}\omega(\vec{q})=0$ give singularities of $\rho(\omega)$: **van Hove singularities**.

![Figure 30](/posts/solid-state-physics-note-2/fig_30.png)

In $\vec{q}$-space the critical points $\vec{q}_c$ are important. Expanding near $\vec{q}_c$ (in local principal-axis coordinates):

$$
\omega_s(\vec{q})=\omega_c+\alpha_1\xi_1^2+\alpha_2\xi_2^2+\alpha_3\xi_3^2 .
$$

4 kinds of critical points:

①; $\alpha_1,\alpha_2,\alpha_3<0$; $\vec{q}_c$ is a local maximum.

②; $\alpha_1,\alpha_2,\alpha_3>0$; $\vec{q}_c$ is a local minimum.

③; $\alpha_1,\alpha_2,\alpha_3$ one positive, two negative; $\vec{q}_c$ is a saddle point of the first kind.

④; $\alpha_1,\alpha_2,\alpha_3$ one negative, two positive; $\vec{q}_c$ is a saddle point of the second kind.

![Figure 31](/posts/solid-state-physics-note-2/fig_31.png)

*Labels: 极小 = minimum, 极大 = maximum, 对应的 = corresponding, 奇点 = singularity.*

**Summary.** Lattice heat capacity $\xrightarrow{\text{reduces to}}$ the phonon density of states $\rho(\omega)$: this requires solving the lattice-dynamics equations exactly, obtaining the dispersion relations $\omega_s(\vec{q})$ $\to$ $|\nabla_{\vec{q}}\omega_s(\vec{q})|$ $\to$ $\rho(\omega)=\frac V{(2\pi)^3}\sum_s\iint\frac{dS_\omega}{|\nabla_{\vec{q}}\omega_s(\vec{q})|}$; different models make different simplifications.

**3.7.2 Einstein model.** A single frequency $\omega_s(\vec{q})=\omega_E$, so $\rho_E(\omega)=3nN\,\delta(\omega-\omega_E)$, hence

$$
C_V^E(T)=\int_0^\infty C(\omega)\,3nN\,\delta(\omega-\omega_E)\,d\omega=3nNk_B\frac{(\hbar\omega_E/k_BT)^2e^{\hbar\omega_E/k_BT}}{\big(e^{\hbar\omega_E/k_BT}-1\big)^2}.
$$

Comparison with Expr.: characteristic temperature, the Einstein temperature $T_E=\hbar\omega_E/k_B$, chosen to give the best fit. But as $T\to0$, $C_V^E$ goes to 0 exponentially, whereas $C_V^{\text{Expr.}}\propto T^3$.

**3.7.3 Debye model.** Treat the crystal as a continuous medium and consider the long-wavelength acoustic waves in it: $\omega_s(\vec{q})=c_sq$, with $c_s=c_l,c_t$ the longitudinal and transverse sound speeds. A continuous medium has infinitely many degrees of freedom $\to$ an upper limit on $\omega$ ($q$) is needed: treat the 1BZ as a sphere,

$$
\frac{4\pi}3q_D^3=\Omega^*,\qquad q_D=\Big(\frac{6\pi^2N}V\Big)^{1/3}\qquad\text{(one may also treat the real-space unit cell as a sphere: }\tfrac{4\pi}3r_s^3=\Omega\text{)}.
$$

Average sound speed $\dfrac3{\bar c^3}=\dfrac1{c_l^3}+\dfrac2{c_t^3}$ (1 longitudinal, 2 transverse waves), so $\omega_D=\bar cq_D=\Big(\dfrac{6\pi^2N}V\Big)^{1/3}\bar c$. The phonon density of states is then

$$
\rho(\omega)=\frac V{(2\pi)^3}\sum_s\iint\frac{dS_\omega}{|\nabla_{\vec{q}}\omega_s(\vec{q})|}= \begin{cases}\dfrac{9N\omega^2}{\omega_D^3}, & 0\le\omega\le\omega_D,\\[6pt] 0, & \omega>\omega_D.\end{cases}
$$

![Figure 32](/posts/solid-state-physics-note-2/fig_32.png)

*Labels: 种模型 = models.*

The corresponding heat capacity is

$$
C_V^D=\int_0^\infty\rho_D(\omega)C(\omega)\,d\omega=\int_0^{\omega_D}\frac{9N\omega^2}{\omega_D^3}\cdot k_B\frac{\big(\frac{\hbar\omega}{k_BT}\big)^2e^{\hbar\omega/k_BT}}{\big(e^{\hbar\omega/k_BT}-1\big)^2}\,d\omega .
$$

Let $\xi=\dfrac{\hbar\omega}{k_BT}$ and define the **Debye temperature** $\theta_D\equiv\dfrac{\hbar\omega_D}{k_B}$:

> **[Debye heat capacity]**
> 
> $$C_V^D=9Nk_B\Big(\frac T{\theta_D}\Big)^3\int_0^{\theta_D/T}\frac{\xi^4e^\xi}{(e^\xi-1)^2}\,d\xi=3Nk_B\,f\Big(\frac{\theta_D}T\Big)$$
>

$\theta_D$ is a constant to be determined: ① from the elastic moduli of the solid get the sound speeds $c_s$: $\frac3{\bar c^3}=\frac2{c_t^3}+\frac1{c_l^3}$, $\theta_D=\frac\hbar{k_B}\bar c\big(\frac{6\pi^2N}V\big)^{1/3}$; ② fit over the whole temperature range.

- High-temperature region $T\gg\theta_D$: $C_V^D\approx3Nk_B$.

- Low-temperature region $T\ll\theta_D$: $f\big(\frac{\theta_D}T\big)\approx3\big(\frac T{\theta_D}\big)^3\displaystyle\int_0^\infty\frac{\xi^4e^\xi}{(e^\xi-1)^2}d\xi=\frac{4\pi^4}5\Big(\frac T{\theta_D}\Big)^3$, $C_V^D\approx\dfrac{12}5\pi^4Nk_B\Big(\dfrac T{\theta_D}\Big)^3$.

One way to understand this: $U^V(T)\approx$ number of excited modes $\times$ number of phonons excited per mode $\times$ phonon energy.

1.  $T\gg\theta_D$: all modes are excited, and the phonon number per mode is proportional to $T$: $\bar n=\dfrac1{e^{\hbar\omega/k_BT}-1}\xrightarrow[e^{\hbar\omega/k_BT}\sim1+\frac{\hbar\omega}{k_BT}]{T\to\infty}\dfrac{k_BT}{\hbar\omega}\propto T$, so $C_V$ is independent of $T$.

2.  $T\ll\theta_D$: only modes with $\hbar\omega< k_BT$ are excited, i.e. those within $\dfrac{4\pi q^3}3\le\dfrac{4\pi}3\Big(\dfrac1c\dfrac{k_BT}\hbar\Big)^3$ ($\omega(q)=c_sq$), so the number of excited modes $\propto T^3$.

But the Debye model uses the long-wavelength approximation and is not exact either; it also approximates the 1BZ by a sphere, $q\le q_D$.

More rigorously, take the 1D atomic chain as an example:

$$
\omega(q)=\omega_m\Big|\sin\frac{qa}2\Big|,\qquad \rho(\omega)=\frac{Na}{2\pi}\,\frac2{|\nabla_q\omega(q)|}=\frac{2N}{\pi\omega_m}\,\frac1{\sqrt{1-(\omega/\omega_m)^2}} .
$$

![Figure 33](/posts/solid-state-physics-note-2/fig_33.png)

We see that the Debye model agrees in the low-frequency region and deviates in the high-frequency region; but since all high-frequency modes are excited anyway, this difference is masked.

### 3.8 Lattice Equation of State & Thermal Expansion

With the phonon density of states we can obtain all macroscopic thermodynamic quantities.

**3.8.1 Free energy & the Grüneisen equation.**

① **Internal energy function**

$$
U(T,V)=\underbrace{U^0(V)}_{\text{ground-state energy}}+\underbrace{U^V(T,V)}_{\text{thermal vibration energy}} .
$$

- Ground-state energy: a function of volume only; treat the lattice as atoms at rest on the lattice sites, **like the binding energy**. The zero-point energy is independent of temperature and has been absorbed into the vibration-independent part of the internal energy.

- Thermal vibration energy (what the previous sections discussed):

$$
U^V(T,V)=\sum_{\vec{q},s}n_{\vec{q}s}(T)\hbar\omega_s(\vec{q})\xrightarrow{\text{using the phonon DOS}}U^V(T,V)=\int_0^\infty\frac{\hbar\omega}{e^{\hbar\omega/k_BT}-1}\rho(\omega)\,d\omega .
$$

**Summary**: internal energy $U\xrightarrow{\text{reduces to}}$ computing the phonon density of states $\rho(\omega)$.

② **Free energy** The free energy of the system

$$
F(T,V)=U-TS=F^0(V)+F^V(T,V),\qquad F^0(V)=U^0(V),\quad F^V(T,V)=U^V(T,V)-TS .
$$

Statistical mechanics $\to$ $F^V(T,V)=-k_BT\ln Z^V$, the vibrational free energy. Partition function

$$
Z^V_{\vec{q}s}=\sum_{n_{\vec{q}s}=0}^\infty e^{-n_{\vec{q}s}\hbar\omega_s(\vec{q})/k_BT}=\frac1{1-e^{-\hbar\omega_s(\vec{q})/k_BT}},\qquad Z^V=\prod_{(\vec{q},s)}Z^V_{\vec{q}s}=\prod_{\vec{q},s}\frac1{1-e^{-\hbar\omega_s(\vec{q})/k_BT}} .
$$

hence

$$
\begin{aligned} F^V(T,V)=-k_BT\ln Z^V&=k_BT\sum_{\vec{q},s}\ln\big[1-e^{-\hbar\omega_s(\vec{q})/k_BT}\big]\\ &=k_BT\int_0^\infty\rho(\omega)\,d\omega\ \ln\big(1-e^{-\hbar\omega/k_BT}\big)\qquad\text{(quasi-continuum: sum turned into an integral)}. \end{aligned}
$$

We can also get the entropy $S=-\big(\frac{\partial F}{\partial T}\big)_V$. **Summary**: free energy, entropy $\xrightarrow{\text{reduce to}}$ finding the phonon density of states $\rho(\omega)$.

③ **Grüneisen equation** In the free energy, $F^0(V)=U^0(V)$ is a function of $V$, and $\omega_s(\vec{q})$ also depends on $V$:

$$
\begin{aligned} p=-\Big(\frac{\partial F}{\partial V}\Big)_T &=-\frac{dU^0}{dV}-\sum_{\vec{q},s}\frac{\hbar e^{-\hbar\omega_s(\vec{q})/k_BT}}{1-e^{-\hbar\omega_s(\vec{q})/k_BT}}\,\frac{d\omega_s(\vec{q})}{dV}\\ &=-\frac{dU^0}{dV}-\sum_{\vec{q},s}\frac{\hbar\omega_s(\vec{q})}{e^{\hbar\omega_s(\vec{q})/k_BT}-1}\,\frac1V\,\frac{d\ln\omega_s(\vec{q})}{d\ln V}. \end{aligned}
$$

But how does $\omega_s(\vec{q})$ depend on $V$? Grüneisen (E. Grüneisen) assumed

$$
\gamma=-\frac{d\ln\omega_s(\vec{q})}{d\ln V}\ \ \text{is a constant}\qquad\text{(Grüneisen constant)}.
$$

Brief analysis: as the crystal volume $V$ grows, the interatomic interactions weaken, so $\omega_s(\vec{q})$ decreases as $V$ increases, $\gamma>0$. Hence

> **[Grüneisen equation]**
> 
> $$p=\underbrace{-\frac{dU^0(V)}{dV}}_{\text{internal pressure}}+\underbrace{\gamma\frac{U^V(T,V)}V}_{\text{thermal pressure}}=p_{\text{int}}+p_{\text{th}}$$
>
> Internal pressure: independent of $T$; it arises from the interatomic interactions in the crystal and depends on how the cohesive energy varies with volume. Thermal pressure: arises from the lattice vibrations and depends on $T,V$.
>

**Similar to the two parts of a van der Waals gas, except that this is a crystalline solid.**

Let's estimate the order of magnitude of the thermal pressure of a solid: classical equipartition $U^V(T)=3Nk_BT\sim3RT$, $p_{\text{th}}\approx\gamma\dfrac{3RT}{V_s}$; for an ideal gas $p=p_{\text{th}}=\dfrac{RT}{V_g}$. Hence $\dfrac{p_{\text{crystal}}}{p_{\text{gas}}}\approx3\gamma\dfrac{V_g}{V_s}$; typically $\gamma\simeq1\sim3$, $V_g/V_s\approx10^3$, so $p_{\text{crystal, th}}\approx10^3\,$atm. This shows that, when discussing the thermal properties of solids, the thermal pressure is large.

At finite temperature $p_{\text{th}}$ and $p_{\text{int}}$ oppose each other and so maintain equilibrium; hence the two are of the same order of magnitude. The external pressure $p$ is negligible, so in the thermodynamics of solids one ignores the difference between $H=U+pV$ and $U$, and between $G=U-TS+pV$ and $F=U-TS$.

**3.8.2 Thermal expansion and its Grüneisen relation.** Thermal expansion $\to$ at a given external pressure $p$, the variation $V\sim T$.

① **Thermal expansion (qualitative)** Since $p\ll p_{\text{int}},p_{\text{th}}$,

$$
p=-\frac{dU^0}{dV}+\gamma\frac{U^V(T,V)}V\approx0\quad\to\quad\frac{dU^0}{dV}=\gamma\frac{U^V}V .
$$

$U^0$ depends on $V$ roughly as:

![Figure 34](/posts/solid-state-physics-note-2/fig_34.png)

- At $T=0$ the thermal vibration energy $U^V(T,V)=0$, so $\frac{dU^0}{dV}=0$, corresponding to the equilibrium position $V_0$ in the figure.

- At $T\neq0$, if $\gamma=0$ then $\frac{dU^0}{dV}=0$: then $\frac{dU^0}{dV}=0$ is independent of $T$, and there is no thermal expansion; if $\gamma>0$ then $\frac{dU^0}{dV}>0$, so $V=V_0+\Delta V$: the volume expands.

② **Grüneisen relation for thermal expansion** The Grüneisen relation:

$$
p=-\frac{dU^0}{dV}+\gamma\frac{U^V(T,V)}V\quad\to\quad\Big(p+\frac{dU^0}{dV}\Big)V=\gamma U^V(T,V)\qquad\text{(this resembles a van der Waals gas)}.
$$

At constant volume, take partial derivatives: $\big(\frac{\partial p}{\partial T}\big)_VV=\gamma\big(\frac{\partial U^V}{\partial T}\big)_V=\gamma C_V$. From $\big(\frac{\partial p}{\partial T}\big)_V\big(\frac{\partial T}{\partial V}\big)_p\big(\frac{\partial V}{\partial p}\big)_T=-1$ we have

$$
\frac1V\gamma C_V=-\Big(\frac{\partial p}{\partial V}\Big)_T\Big(\frac{\partial V}{\partial T}\Big)_p=-V\Big(\frac{\partial p}{\partial V}\Big)_T\,\frac1V\Big(\frac{\partial V}{\partial T}\Big)_p=B\alpha ,
$$

$B=-V\big(\frac{\partial p}{\partial V}\big)_T$ is the bulk modulus of the crystal, and $\alpha=\frac1V\big(\frac{\partial V}{\partial T}\big)_p$ is the thermal expansion coefficient.

> **[Grüneisen relation for thermal expansion]**
> 
> $$\frac1V\gamma C_V=B\alpha$$
>
> This links $\gamma$ to $B$, $\alpha$, $C_V$: $B,\alpha,C_V$ are measurable and can be used to find $\gamma$.
>

**3.8.3 Thermal expansion and anharmonic effects.** Above we used the Grüneisen equation for a qualitative discussion and obtained $\frac{\gamma C_V}V=B\alpha$.

$$
\gamma=-\frac{d\ln\omega_s(\vec{q})}{d\ln V}\qquad\text{it characterizes how the lattice vibration frequency $\omega$ depends on the volume $V$}.
$$

$\bigstar$ Take the 1D monatomic chain as an example:

$$
\omega^2(q)=\frac{4\beta}m\sin^2\Big(\frac12qa\Big),\qquad\text{in 1D the volume is the chain length } L=Na .
$$

Under periodic boundary conditions $q=\dfrac{2\pi h}{Na}$ ($N$ equal divisions) $\to$ $aq=\dfrac{2\pi h}N$ is independent of $a$. Hence

$$
\gamma=-\frac{d\ln\omega(q)}{d\ln L}=-\frac12\,\frac{d\ln\beta}{d\ln(Na)}=-\frac a{2\beta}\,\frac{d\beta}{da}.
$$

The force constant $\beta$ $\to$ is the second derivative of the interaction potential (it was introduced as the second-order approximation around equilibrium):

$$
\beta=\Big(\frac{d^2V(r)}{dr^2}\Big)_a=\ddot V(a),\qquad \frac{d\beta}{da}=\frac{d\ddot V(a)}{da}=\dddot V(a),\qquad\text{hence}\ \ \gamma=-\frac a2\,\frac{\dddot V(a)}{\ddot V(a)} .
$$

![Figure 35](/posts/solid-state-physics-note-2/fig_35.png)

So $\dddot V(a)<0$, $\ddot V(a)>0$, $\gamma>0$, and thermal expansion occurs. If the interaction has $\dddot V(a)=0$, it is strictly harmonic, $\gamma=0$, and there is no thermal expansion.

> $\bigstar$ Conclusion: **thermal expansion is caused by anharmonic interactions.**

A further look: thermal expansion is caused by the anharmonic interaction between atoms. Consider the anharmonic term of a classical oscillator $\to$ its effect on the spacing at temperature $T$:

$$
V(a+\delta)\approx V(a)+f\delta^2-g\delta^3,\qquad f,g>0,\qquad f\equiv\frac1{2!}\Big(\frac{\partial^2V}{\partial r^2}\Big)_a,\quad g\equiv-\frac1{3!}\Big(\frac{\partial^3V}{\partial r^3}\Big)_a .
$$

Boltzmann distribution: the probability of being in $(\delta,\delta+d\delta)$ is $\propto e^{-V(a+\delta)/k_BT}$. We use this distribution to find the mean deviation $\bar\delta$:

$$
\bar\delta=\frac{\int_{-\infty}^{+\infty}\delta\,e^{-V(a+\delta)/k_BT}\,d\delta}{\int_{-\infty}^{+\infty}e^{-V(a+\delta)/k_BT}\,d\delta}.
$$

- If $g=0$, then $V=f\delta^2$ is even $\to$ $\bar\delta=0$, so there is no thermal expansion!

- If $g>0$, there is an anharmonic term:

$$
\bar\delta=\frac{\int_{-\infty}^{+\infty}\delta\,e^{-(f\delta^2-g\delta^3)/k_BT}\,d\delta}{\int_{-\infty}^{+\infty}e^{-(f\delta^2-g\delta^3)/k_BT}\,d\delta}.
$$

Assume the effect of $g$ is small:

$$
\begin{aligned} \text{numerator}&\approx\int_{-\infty}^{+\infty}\delta\,e^{-f\delta^2/k_BT}\Big(1+\frac{g\delta^3}{k_BT}\Big)d\delta =\int_{-\infty}^{+\infty}\frac{g\delta^4}{k_BT}e^{-f\delta^2/k_BT}\,d\delta=\frac34\pi^{1/2}\Big(\frac g{k_BT}\Big)\Big(\frac{k_BT}f\Big)^{5/2},\\ \text{denominator}&\approx\int_{-\infty}^{+\infty}e^{-f\delta^2/k_BT}\,d\delta=\Big(\frac{\pi k_BT}f\Big)^{1/2} \ \ \to\ \ \bar\delta=\frac34\,\frac g{f^2}\,k_BT>0 . \end{aligned}
$$

So $\bar\delta>0$ and it grows with $T$:

> **[Linear expansion coefficient of a classical anharmonic oscillator]**
> 
> $$\alpha=\frac1a\,\frac{d\bar\delta}{dT}=\frac34\,\frac{gk_B}{f^2a}$$
>
> If higher-order anharmonic terms of $V$ are included, $\alpha$ becomes $T$-dependent.
>

### Thermal Conductivity of the Lattice

For a long rod with temperature gradient $\frac{dT}{dx}$ and heat current $j_u=-K\frac{dT}{dx}$, we can define the thermal conductivity $K$. This says heat propagates by diffusion (since there is a gradient term); if it could propagate in straight lines, $j_u$ would depend only on the temperature difference between the two ends.

Kinetic theory of gases: $K=\frac13Cvl$, where $C$ is the heat capacity per unit volume, $v$ the mean particle speed, and $l$ the particle mean free path. $\to$ Debye introduced the thermal conductivity of dielectric solids as $K=\frac13Cvl$: $C$ is the phonon heat capacity, $v$ the phonon velocity, and $l$ the phonon mean free path.

Here is the elementary kinetic-theory derivation: with molecular concentration $n$, the particle flux along $x$ is $\frac12n\langle|v_x|\rangle$; at equilibrium there is an equal flux in the opposite direction.

![Figure 36](/posts/solid-state-physics-note-2/fig_36.png)

*Labels: 从 = from, 变为 = becomes.*

Treat the distribution as symmetric and consider only the $v_x>0$ part $\Leftrightarrow|v_x|$. If $c$ is the heat capacity of one particle, then a particle moving from a region at local temperature $T+\Delta T$ to one at $T$ releases energy $c\Delta T$; and $\Delta T=\frac{dT}{dx}l_x=\frac{dT}{dx}v_x\tau$, where $\tau$ is the mean time between collisions. Putting this together, the particle flux along $x$ gives a total energy flux

$$
j_u=-n\langle v_x^2\rangle c\tau\frac{dT}{dx}.
$$

If $v$ is constant, as for phonons, then $\langle v_x^2\rangle=\frac13v^2$:

> **[Thermal conductivity (elementary kinetic theory)]**
> 
> $$j_u=-\frac13Cvl\frac{dT}{dx},\qquad l\equiv v\tau,\quad C\equiv nc,\quad K=\frac13Cvl$$
>

**Thermal resistivity of the phonon gas.** The phonon mean free path $l$ is determined by geometric scattering and by phonon–phonon scattering. If all phonons were purely harmonic, there would be no mechanism for collisions between different phonons; with anharmonic interactions, different phonons do interact, which limits and affects the mean free path.

**Lattice thermal conductivity.** The anharmonic terms of the interaction potential $\to$ treated as perturbations $\to$ cause transitions (between phonon states).

**Example 6** 3-phonon interaction. $n_{\vec{q}_1s_1}\to n_{\vec{q}_1s_1}-1$, $n_{\vec{q}_2s_2}\to n_{\vec{q}_2s_2}+1$, $n_{\vec{q}_3s_3}\to n_{\vec{q}_3s_3}+1$; or two phonons merge into one.

![Figure 37](/posts/solid-state-physics-note-2/fig_37.png)

*Labels: 声子作用 = phonon interaction, 或 = or.*

**Example 7** 4-phonon interaction

![Figure 38](/posts/solid-state-physics-note-2/fig_38.png)

"Phonon collisions" ("scattering"), though not physical collisions or scattering: a phonon is just a collective vibrational mode of the lattice; also called the **phonon–phonon interaction**.

$$
\text{energy conservation: }\quad \sum_{\vec{q},s}\hbar\omega_s(\vec{q})\,n^i_{\vec{q}s}=\sum_{\vec{q},s}\hbar\omega_s(\vec{q})\,n^f_{\vec{q}s}\qquad\text{(}n_{\vec{q}s}\text{ is the phonon occupation number)}.
$$

Because of the translation symmetry of the crystal, crystal-momentum conservation should hold:

$$
\sum_{\vec{q},s}\vec{q}\,n^i_{\vec{q}s}=\sum_{\vec{q},s}\vec{q}\,n^f_{\vec{q}s}+\vec{G}_n\qquad\text{(where does momentum conservation come from?)}
$$

**\# Inelastic scattering by the lattice.**

- Elastic scattering: a particle interacts with the static lattice.

- Particle–phonon interactions (taking a single-phonon interaction as an example): energy conservation $\varepsilon'=\varepsilon\pm\hbar\omega_{\vec{q}s}$ should hold ($\varepsilon'$ outgoing, $\varepsilon$ incoming); crystal-momentum conservation $\vec{p}'=\vec{p}\pm\hbar\vec{q}+\hbar\vec{G}_n$ should also hold, and we derive it below.

**Elastic X-ray scattering, scattering amplitude.** ① Since X-rays interact with electrons, the scattering amplitude (from $\vec{r},\vec{r}+d\vec{r}$) is on the one hand proportional to the electron concentration $n(\vec{r})d\vec{r}$; ② on the other hand we must include the phase factor and superpose the scattering from every $\vec{r}$. Phase difference: $\vec{r}\cdot\vec{k}-\vec{r}\cdot\vec{k}'=\vec{r}\cdot(\vec{k}-\vec{k}')$.

![Figure 39](/posts/solid-state-physics-note-2/fig_39.png)

*Labels: 参考点） = reference point), 处散射 = scattering at.*

$$
A_{\text{tot}}=Ae^{-i\omega t}\int n(\vec{r})e^{-i(\vec{k}'-\vec{k})\cdot\vec{r}}\,d\vec{r} .
$$

Then ($\omega$ is the frequency of the incident wave)

$$
A_{\text{tot}}=Ae^{-i\omega t}\int\rho(\vec{r})e^{-i(\vec{k}'-\vec{k})\cdot\vec{r}}\,d\vec{r} .
$$

For simplicity consider only a simple lattice and assume the atoms are point scatterers: $\rho(\vec{r})\propto\sum_n\delta(\vec{r}-\vec{R}_n(t))$ ($\vec{R}_n(t)$ is the atomic position). We can write $\vec{R}_n(t)$ as $\vec{R}_n(t)=\vec{R}_n+\vec{u}_n(t)$ ($\vec{R}_n$ is the static lattice position, $\vec{u}_n(t)$ the vibrational displacement). Hence

$$
\begin{aligned} A_{\text{tot}}&\propto Ae^{-i\omega t}\int\sum_n\delta(\vec{r}-\vec{R}_n(t))e^{-i(\vec{k}'-\vec{k})\cdot\vec{r}}\,d\vec{r} =Ae^{-i\omega t}\sum_ne^{-i(\vec{k}'-\vec{k})\cdot\vec{R}_n(t)}\\ &=Ae^{-i\omega t}\sum_ne^{-i(\vec{k}'-\vec{k})\cdot(\vec{R}_n+\vec{u}_n(t))} =Ae^{-i\omega t}\sum_ne^{-i(\vec{k}'-\vec{k})\cdot\vec{R}_n}e^{-i(\vec{k}'-\vec{k})\cdot\vec{u}_n(t)}\\ &=\underbrace{Ae^{-i\omega t}\sum_ne^{-i(\vec{k}'-\vec{k})\cdot\vec{R}_n}}_{\text{(elastic scattering) scattering by the static lattice}}\Big(1\underbrace{-i(\vec{k}'-\vec{k})\cdot\vec{u}_n(t)+\cdots}_{\text{vibrational part (inelastic scattering)}}\Big)\qquad\text{(since }\vec{u}_n(t)\text{ is small)}. \end{aligned}
$$

$\vec{u}_n(t)$ is the vibration of the $n$-th lattice site (made up of the various lattice waves); the lattice wave with wave vector $\pm\vec{q}$ on the $s$-th branch (one component) is $\vec{u}_n(t)=\vec{u}_{0s}e^{\pm i(\vec{q}\cdot\vec{R}_n-\omega_s(\vec{q})t)}$. Hence the amplitude related to inelastic scattering is

$$
\begin{aligned} &Ae^{-i\omega t}\sum_ne^{-i(\vec{k}'-\vec{k})\cdot\vec{R}_n}\big(-i(\vec{k}'-\vec{k})\cdot\vec{u}_n(t)+\cdots\big)\\ \propto\ &\sum_ne^{-i(\vec{k}'-\vec{k})\cdot\vec{R}_n}(\vec{k}'-\vec{k})\cdot\vec{u}_{0s}e^{\pm i(\vec{q}\cdot\vec{R}_n-\omega_s(\vec{q})t)} \qquad\text{(only the $\vec{q},s$ part, i.e. scattering that involves only $\vec{q},s$)}\\ =\ &\sum_ne^{-i(\vec{k}'-\vec{k}\mp\vec{q})\cdot\vec{R}_n}\,(\vec{k}'-\vec{k})\cdot\vec{u}_{0s}\,e^{-i(\omega\pm\omega_s(\vec{q}))t}. \end{aligned}
$$

$(\vec{k}'-\vec{k})\cdot\vec{u}_{0s}e^{-i(\omega\pm\omega_s)t}$ is independent of $n$, because the factor contributed by $\vec{q},s$, $\vec{u}_{0s}e^{\pm i\vec{q}\cdot\vec{R}_n}$, has been absorbed into the former; this part of the wave has frequency $\omega\pm\omega_s(\vec{q})$. So the frequency $\omega'$ of the scattered wave differs from the incident one by a lattice-wave frequency: $\hbar\omega'=\hbar\omega\pm\hbar\omega_s(\vec{q})$.

Because of the lattice's translation symmetry, the part $\sum_ne^{-i(\vec{k}'-\vec{k}\mp\vec{q})\cdot\vec{R}_n}$ is nonzero only when $\vec{k}'-\vec{k}\mp\vec{q}=$ a reciprocal lattice vector $\vec{G}_n$ (lattice symmetry). Hence

> **[Conservation of crystal momentum]**
> 
> $$\hbar\vec{k}'=\hbar\vec{k}\pm\hbar\vec{q}+\hbar\vec{G}_n,\qquad \hbar\omega'=\hbar\omega\pm\hbar\omega_s(\vec{q})$$
>

This derives the crystal-momentum conservation equation.

**Example 8** Inelastic neutron scattering $\to$ measures the lattice's $\omega_s(\vec{q})$: the energy and momentum of the incident particles should be close to those of phonons $\to$ thermal neutrons are suitable. The scattering process:

$$
\vec{p}'=\vec{p}\pm\hbar\vec{q}+\hbar\vec{G}_n\ \ \text{(crystal-momentum conservation)},\qquad \frac{p'^2}{2M_n}=\frac{p^2}{2M_n}\pm\hbar\omega_s(\vec{q}).
$$

Since $\omega_s(\vec{q})=\omega_s(\vec{q}+\vec{G}_n)$, this becomes

$$
\frac{p'^2}{2M_n}=\frac{p^2}{2M_n}\pm\hbar\omega_s\Big(\frac{\pm(\vec{p}'-\vec{p})}\hbar\Big),\qquad \begin{cases}\text{“}+\text{”: phonon absorbed},\\ \text{“}-\text{”: phonon emitted}.\end{cases}
$$

Measuring the neutrons scattered in a given direction yields discrete values of $\vec{p}'$, with energies $\varepsilon'=p'^2/2M_n$; this gives normal modes of frequency $(\varepsilon'-\varepsilon)/\hbar$ with wave vectors $\pm(\vec{p}'-\vec{p})/\hbar$, and thus the phonon spectrum $\omega_s(\vec{q})$.

This measurement requires effectively distinguishing single-phonon from two-phonon processes, which can be done:

1.  For single-phonon processes, the inelastic scattering that absorbs/emits one phonon must satisfy $\vec{k}'=\vec{k}\pm\vec{q}+\vec{G}_n$, so $\vec{p}'$ is discrete and the direction of $\vec{p}'$ is discrete; hence the energy distribution of scattered neutrons shows discrete sharp peaks.

2.  For multi-phonon processes, even if the energy of one phonon is fixed, the other phonon's energy has many possibilities (only the direction of $\vec{p}'$ is fixed), so it gives a continuous spectrum.

![Figure 40](/posts/solid-state-physics-note-2/fig_40.png)

*Labels: 单声子 = single-phonon, 多声子 = multi-phonon, 综上，整体为 = overall, the total is.*

X-rays $\sim10^3\,$eV $\gg$ the energy resolution needed $\sim$ meV (the phonon energy scale); experiments usually use neutron scattering to measure $\omega_s(\vec{q})$.

**Inelastic scattering of visible light.** Visible light has $k\sim10^5\,\text{cm}^{-1}$, while the Brillouin zone scale is $\sim10^8\,\text{cm}^{-1}$. Inelastic crystal-momentum conservation:

$$
\vec{k}'=\vec{k}\pm\vec{q}+\vec{G}_n\qquad\text{($\vec{k}',\vec{k}$ are visible light, with scale $\ll$ 1BZ; $\vec{G}_n$ has the scale of $n$ BZs)}.
$$

So the equation can hold only if $\vec{G}_n=0$ and $\vec{q}$ is very small; inelastic scattering of visible light therefore gives information only on $\omega(\vec{q}\to0)$. $\pm\vec{q}$ on the acoustic branch $\to$ **Brillouin scattering**; $\pm\vec{q}$ on the optical branch $\to$ **Raman scattering**.

Besides the elastically scattered light, still at frequency $\omega$, there are also signals at $\omega\pm\omega_s(\vec{q})$: $\omega-\omega_s(\vec{q})$ is the Stokes line (one phonon emitted), and $\omega+\omega_s(\vec{q})$ is the anti-Stokes line (one phonon absorbed; a weaker signal).

![Figure 41](/posts/solid-state-physics-note-2/fig_41.png)

*Labels: 频率 = frequency, 弹性） = elastic), 强 = strong, 弱 = weak.*

$n_s$ obeys Bose statistics, $\langle n_s\rangle=\dfrac1{e^{\beta\hbar\omega_s}-1}$; the intensities for emitting and absorbing one phonon are respectively

> **[Stokes / anti-Stokes intensity ratio]**
> 
> $$I_s\propto\langle n_s\rangle+1,\qquad I_a\propto\langle n_s\rangle,\qquad \frac{I_s}{I_a}=\frac{\langle n_s\rangle+1}{\langle n_s\rangle}=e^{\hbar\omega_s/k_BT}\xrightarrow{T\to0}\text{very large}$$
>

**Back to the lattice thermal conductivity.** Now we can naturally write

$$
\text{crystal-momentum conservation: }\ \sum_{\vec{q},s}\vec{q}\,n^i_{\vec{q}s}=\sum_{\vec{q},s}\vec{q}\,n^f_{\vec{q}s}+\vec{G}_n,\qquad \text{energy conservation: }\ \sum_{\vec{q},s}\hbar\omega_s(\vec{q})n^i_{\vec{q}s}=\sum_{\vec{q},s}\hbar\omega_s(\vec{q})n^f_{\vec{q}s},
$$

which involve only the interactions among phonons, with no external energy input. So lattice heat conduction can formally be viewed as the diffusion of a phonon gas driven by a temperature gradient:

$$
\kappa=\frac13C_Vcl=\frac13C_Vc^2\tau\qquad\text{($l$ is the mean free path, $\tau$ the relaxation time)},
$$

**Here we directly used the ideal-gas result**; $C_V$ is the phonon heat capacity $C_V=k_B\frac{(\hbar\omega/k_BT)^2e^{\hbar\omega/k_BT}}{(e^{\hbar\omega/k_BT}-1)^2}$. In the Debye model $c$ is independent of $T$; and even in more accurate models the dependence of $K$ on $T$ is not significant.

1.  For $T\gg\theta_D$, $n_{\vec{q}s}=\dfrac1{e^{\hbar\omega_{\vec{q}s}/k_BT}-1}\approx\dfrac{k_BT}{\hbar\omega_{\vec{q}s}}$, so the total number of phonons is proportional to $T$: the more phonons there are, the higher the collision rate. Roughly $\kappa\propto\dfrac1T$.

2.  For $T\ll\theta_D$, $\omega(\vec{q})\ll\omega_D$, $q\ll q_D$ ($q_D$ is roughly the linear size of the 1BZ). In the crystal-momentum conservation law $\vec{G}_n=0$, so the crystal momentum before and after is strictly equal: the **normal process** (N-process). This is the main phonon collision process at very low temperatures.

![Figure 42](/posts/solid-state-physics-note-2/fig_42.png)

*Labels: 过程 = process.*

We call processes with $\vec{G}_n\neq0$ **U processes** (Umklapp processes). A U process requires $\vec{q}_1+\vec{q}_2$ to lie outside the 1BZ, so $\vec{q}_3=\vec{q}_1+\vec{q}_2-\vec{G}_n$ (after the collision) is almost opposite to $\vec{q}_1+\vec{q}_2$ (before the collision). This is very important for reducing the thermal conductivity. Since $\vec{G}_n\neq0$ in a U process, in a 3-phonon or 4-phonon process at least one phonon has $|\vec{q}_i|\approx|\vec{q}_D|$, with energy close to $\hbar\omega_D$.

Low-temperature condition $T\ll\theta_D$ $\to$

$$
n_s(\vec{q})=\frac1{e^{\hbar\omega_{\vec{q}s}/k_BT}-1}\approx\frac1{e^{\theta_D/T}-1}\overset{T\ll\theta_D}{\approx}e^{-\theta_D/T},
$$

The phonon number decreases exponentially as the temperature drops, so U processes hardly occur at $T\ll\theta_D$: the U processes are frozen out $\Rightarrow$ $n\downarrow$, $\tau\uparrow$. Along with the freezing of U processes, $\tau\propto e^{T_0/T}$ ($T_0\sim\theta_D$): the relaxation time grows exponentially as $T$ decreases.

\#Review: $\kappa=\frac13C_Vc^2\tau$. This means that as $T\to0$ ($T\ll\theta_D$), the thermal conductivity rises exponentially as $T$ decreases.

**Example 9** Al$_2$O$_3$ sapphire at $T<100\,$K: (as $T$ decreases) it first rises (50–100 K), then falls (0–50 K).

For a structurally perfect ideal crystal, the mean free path $l=c\tau$ grows up to the sample size; the thermal conductivity is then limited by the heat capacity and is proportional to $T^3$ at low temperature.

![Figure 43](/posts/solid-state-physics-note-2/fig_43.png)

The temperature dependence of the right part is set by the freezing of U processes; that of the left part by the heat capacity.

Similar to Bloch electrons in metals: structural defects of the crystal $\to$ phonon scattering $\to$ extra thermal resistance. In metals there is not only phonon–phonon scattering but also phonon–electron scattering (**still to be discussed!**).

> To stress again: this section only considered phonon–phonon scattering. The reason scattering exists: anharmonic terms $\to$ perturbation $\to$ transitions between states, formally viewed as collisions of phonon "particles". **The anharmonic terms are the intrinsic source of lattice thermal resistance**, which cannot be removed by making bigger and better crystals.

**Note.** This section treats phonons almost entirely as particles, i.e. having a definite position, localized in a certain region. But in essence a phonon $\vec{q}$ involves the motion of all particles, and a localized disturbance simply cannot be obtained from it by superposition. So the particle picture of phonons here should be understood as the wave-packet solution of the problem in the presence of a temperature gradient, with group velocity $\vec{v}=\nabla_{\vec{q}}\omega_s(\vec{q})$. When $\Delta\vec{q}\ll$ the BZ scale, the position uncertainty of the wave packet $\ll$ the phonon mean free path or the sample size, so the particle language is a good description.
