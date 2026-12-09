---
title: "🫣Cold Atom Physics Note (6) | Fermi-Hubbard Model, Thermalization & Entanglement"
date: 2021-12-15T21:32:50+08:00
draft: false
math: true
tags: ["Cold Atoms", "AMO Physics", "Condensed Matter", "Handwritten Notes"]
categories: ["Physics Notes"]
---

Doomed. Still continuing-uing-uing-uing my notes from Prof. **Hui Zhai**'s **Cold Atom Physics** course. This installment is the sixth part of the notes: the Fermi-Hubbard Model among the Hubbard models, plus some discussion of thermalization and entanglement.

<!--more-->

The on-site repulsion U and hopping intensity J of the Fermi-Hubbard Model (FHB) are similar to those of the Bose-Hubbard Model (BHM), except that we have to take into account the fermions' spin and the Pauli Principle, which changes the form of the on-site repulsion. We also need to consider that, under an external field (e.g. external magnetic field), different spins have different chemical potentials $\mu$. This gives rise to a rich variety of exotic quantum phases, such as the Mott Insulator (MI) state, the Pairing (SF) state, Antiferromagnetic spin order (AFM), etc.

This chapter mainly covers: the FHM Hamiltonian, how the Particle-Hole Transformation connects the phase diagrams of repulsive & attractive U, how a Bipartite Lattice completes the PH Transformation, part of the FHM phase diagram and the challenges in the remaining part, ETH in thermalization, phenomena beyond ETH (e.g. Exact integrable systems & Many-Body Localization), and the Volume/Area Law of the Entanglement Entropy in these systems.

Finals are next week, and I'm putting together a set of notes **with no blackout gaps**; I'll upload them if I survive the exam (fingers crossed

The previous five parts are linked here～

Friends who want to discuss, or **experts kind enough to point out my mistakes**, please don't hesitate to share your insights!!!

[Cold Atom Physics Note (1) | Single-Atom Spectra & the Two-Body Problem]({{< relref "/posts/Cold-Atom-Note-1.md" >}})

[Cold Atom Physics Note (2) | Interacting Boson Systems]({{< relref "/posts/Cold-Atom-Note-2.md" >}})

[Cold Atom Physics Note (3) | Interacting Fermion Systems]({{< relref "/posts/Cold-Atom-Note-3.md" >}})

[Cold Atom Physics Note (4) | Optical Lattices and Topological Insulators]({{< relref "/posts/Cold-Atom-Note-4.md" >}})

[Cold Atom Physics Note (5) | Bose-Hubbard Model]({{< relref "/posts/Cold-Atom-Note-5.md" >}})

**Handwritten original (PDF):** [coldatom_06_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/coldatom_06/coldatom_06_handwritten.pdf)

**LaTeX typeset version (PDF):** [coldatom_06_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/coldatom_06/coldatom_06_latex.pdf)

> Originally published on Zhihu (in Chinese): <https://zhuanlan.zhihu.com/p/445130194>

---

## 1　Fermi-Hubbard Model (2021-12-13)

$$
H=-J\sum_{\langle i,j\rangle,\sigma}\hat c_{i\sigma}^\dagger\hat c_{j\sigma}+U\sum_i\hat n_{i\uparrow}\hat n_{i\downarrow},\qquad U>0\ \text{repulsive},\quad U<0\ \text{attractive}.
$$

For fermions we must take spin into account.

**Canonical ensemble (particle number conserved).** $N_\sigma=\sum_in_{i\sigma}$ is conserved, $\sigma=\uparrow$ or $\downarrow$. Recombining:

$$
N\equiv N_\uparrow+N_\downarrow,\qquad m\equiv N_\uparrow-N_\downarrow\qquad\text{(}N_s\text{: site \#)}.
$$

$N=N_s$: **half filling**; $N-N_s=\delta$: the deviation from half filling, i.e. "**doping**"; $m$: spin polarization.

**Grand canonical ensemble.** Particle number $\to$ chemical potential: $\uparrow$ and $\downarrow$ have independent chemical potentials $\mu_\uparrow$ and $\mu_\downarrow$, combined into

$$
\mu=\frac{\mu_\uparrow+\mu_\downarrow}2\ \text{(overall chemical potential)},\qquad h=\frac{\mu_\uparrow-\mu_\downarrow}2\ \text{(Zeeman field, acting on spin)}.
$$

Then

$$
H=-J\sum_{\langle i,j\rangle,\sigma}\hat c_{i\sigma}^\dagger\hat c_{j\sigma}+U\sum_i\hat n_{i\uparrow}\hat n_{i\downarrow}-\mu\sum_i(\hat n_{i\uparrow}+\hat n_{i\downarrow})-h\sum_i(\hat n_{i\uparrow}-\hat n_{i\downarrow}).
$$

## 1.1　Symmetry Analysis

Rewrite the onsite repulsion term (Fermion \# operator: $\hat n_i=\hat n_i^2$):

$$
n_{i\uparrow}n_{i\downarrow}=\frac12\big[\underbrace{(n_{i\uparrow}+n_{i\downarrow})}_{n_i}{}^2-(n_{i\uparrow}+n_{i\downarrow})\big].
$$

Identity:

$$
\frac12\hat n_i^2=\hat n_i-\frac23\hat{\vec S}_i^2,\qquad \hat{\vec S}_i=\frac12\hat c_{i\alpha}^\dagger\vec\sigma_{\alpha\beta}\hat c_{i\beta}\ \ \text{(}\vec\sigma\text{: Pauli matrix)},
$$

$$
\begin{aligned}
\hat S_x&=\tfrac12\begin{pmatrix}\hat c_{i\uparrow}^\dagger&\hat c_{i\downarrow}^\dagger\end{pmatrix}\begin{pmatrix}0&1\\1&0\end{pmatrix}\begin{pmatrix}\hat c_{i\uparrow}\\ \hat c_{i\downarrow}\end{pmatrix},&
\hat S_y&=\tfrac12\begin{pmatrix}\hat c_{i\uparrow}^\dagger&\hat c_{i\downarrow}^\dagger\end{pmatrix}\begin{pmatrix}0&-i\\i&0\end{pmatrix}\begin{pmatrix}\hat c_{i\uparrow}\\ \hat c_{i\downarrow}\end{pmatrix},\\
\hat S_z&=\tfrac12\begin{pmatrix}\hat c_{i\uparrow}^\dagger&\hat c_{i\downarrow}^\dagger\end{pmatrix}\begin{pmatrix}1&0\\0&-1\end{pmatrix}\begin{pmatrix}\hat c_{i\uparrow}\\ \hat c_{i\downarrow}\end{pmatrix},&
\hat n&=\begin{pmatrix}\hat c_{i\uparrow}^\dagger&\hat c_{i\downarrow}^\dagger\end{pmatrix}\begin{pmatrix}1&0\\0&1\end{pmatrix}\begin{pmatrix}\hat c_{i\uparrow}\\ \hat c_{i\downarrow}\end{pmatrix}.
\end{aligned}
$$

The $\vec S^2$ term $\to$ invariant under spin rotation ($SU(2)$ acting on $(c_\uparrow,c_\downarrow)^T$). $n_i$ is also invariant under rotation, because $\hat n=(\hat c_{i\uparrow}^\dagger\ \hat c_{i\downarrow}^\dagger)\,u^\dagger\,\mathbb I\,u\,(\hat c_{i\uparrow}\ \hat c_{i\downarrow})^T$ is invariant.

**Local $SU(2)$ symmetry.** If for each $i$ we apply a different $SU(2)_i$ rotation (different for $i\ne j$) $\Rightarrow$ the hopping term is present, so there is no local spin rotation symmetry; but there is a global spin rotation symmetry: for all $i$ apply the same $U$.

- Chemical potential term $\to$ local rotation symmetry;

- Zeeman term $\propto(n_{i\uparrow}-n_{i\downarrow})$ $\to$ invariant only under rotations about the $z$ axis.

> **[Summary]**
> 
> $$\begin{cases}h=0\ \to\ SU(2)\ \text{global spin-rotation symmetry}\\ h\ne0\ \to\ U(1)\ \text{global spin-rotation symmetry (along }z\text{-axis)}\end{cases}$$
> 
> $$\overset{\text{equivalent}}{\Longleftrightarrow}\quad \text{canonical ensemble (?)}\ \begin{cases}m=0\\ m\ne0\end{cases}$$
>

## 1.2　Particle–Hole Symmetry

Another substitution:

$$
n_{i\uparrow}n_{i\downarrow}=\underbrace{\Big(n_{i\uparrow}-\frac12\Big)\Big(n_{i\downarrow}-\frac12\Big)}_{\text{convenient for PHS discussion}}-\frac14+\underbrace{\frac12(n_{i\uparrow}+n_{i\downarrow})}_{\text{can be absorbed into }\mu},
$$

$$
H=-J\sum_{\langle i,j\rangle,\sigma}\hat c_{i\sigma}^\dagger\hat c_{j\sigma}+U\sum_i\Big(\hat n_{i\uparrow}-\frac12\Big)\Big(\hat n_{i\downarrow}-\frac12\Big)-\mu\sum_i(\hat n_{i\uparrow}+\hat n_{i\downarrow})-h\sum_i(\hat n_{i\uparrow}-\hat n_{i\downarrow}).
$$

Previously we discussed symmetries of the Hamiltonian: $U^\dagger HU=H$ (invariant); now we discuss a symmetry connecting 2 $\hat H$: $U^\dagger HU=H'$ (changed).

$$
H\psi=E\psi\ \Rightarrow\ U^\dagger HU(U^\dagger\psi)=E(U^\dagger\psi)\ \Rightarrow\ H'\psi'=E\psi' .
$$

Knowing the properties of $H$ $\to$ we basically know the properties of $H'$: use the information of one system $H$ $\xrightarrow{\text{infer}}$ the information of another system $H'$.

**Particle–hole transformation (particle-hole symmetry, PHS).** Swap only for spin $\downarrow$:

$$
\begin{cases}\hat c_{i\uparrow}\to\hat c_{i\uparrow}\\ \hat c_{i\uparrow}^\dagger\to\hat c_{i\uparrow}^\dagger\end{cases}\qquad \begin{cases}\hat c_{i\downarrow}\to\hat c_{i\downarrow}^\dagger\\ \hat c_{i\downarrow}^\dagger\to\hat c_{i\downarrow}\end{cases}
$$

Thus

1.  $n_{i\downarrow}=\hat c_{i\downarrow}^\dagger\hat c_{i\downarrow}\Rightarrow\hat c_{i\downarrow}\hat c_{i\downarrow}^\dagger=1-\hat c_{i\downarrow}^\dagger\hat c_{i\downarrow}$, i.e. $n_{i\downarrow}-\frac12\Rightarrow\frac12-n_{i\downarrow}$. Then $U>0\Rightarrow U<0$, with $|U|$ unchanged.

2.  $n_{i\uparrow}+n_{i\downarrow}\Rightarrow n_{i\uparrow}-n_{i\downarrow}+1$, $n_{i\uparrow}-n_{i\downarrow}\Rightarrow n_{i\uparrow}+n_{i\downarrow}-1$:

$$
\sum_i(n_{i\uparrow}+n_{i\downarrow}-1)\Rightarrow\sum_i(n_{i\uparrow}-n_{i\downarrow}),\qquad \sum_i(n_{i\uparrow}-n_{i\downarrow})\Rightarrow\sum_i(n_{i\uparrow}+n_{i\downarrow}-1).
$$

doping $\longleftrightarrow$ spin polarization. Now the roles of $\mu$ and $h$ are swapped, corresponding to swapping $\delta$ and $m$ in the canonical ensemble.

![Figure 1](/posts/cold-atom-note-6/fig_1.png)

*Labels: 对应 = corresponds to.*

1.  But what about the hopping term?

$$
\sum_{\langle i,j\rangle}\hat c_{i\downarrow}^\dagger\hat c_{j\downarrow}\ \Rightarrow\ \sum_{\langle i,j\rangle}\hat c_{i\downarrow}\hat c_{j\downarrow}^\dagger=-\sum_{\langle i,j\rangle}\hat c_{j\downarrow}^\dagger\hat c_{i\downarrow},
$$

This amounts to flipping the sign of $J$.

**Bipartite lattice.**

![Figure 2](/posts/cold-atom-note-6/fig_2.png)

*Labels: 实心 = filled, 空心 = hollow.*

The triangular lattice is not a bipartite lattice. If the lattice is bipartite, all adjacent sites lie on the other sublattice.

**Modified PH transformation.** Unchanged on the $A$ sublattice; on the $B_\downarrow$ sublattice add $(-1)$: then the $(-1)$ factors from fermion anticommutation cancel, and the discussion above is unaffected. Here the $A$, $B$ sublattice is determined by the parity of $(i_x,i_y)\to i_x+i_y$ ($(0,0)$, $(1,1)$ are $B$; $(1,0)$, $(0,1)$ are $A$).

$$
\begin{cases}\hat c_{i\downarrow}\to(-1)^{i_x+i_y}\hat c_{i\downarrow}^\dagger\\ \hat c_{i\downarrow}^\dagger\to(-1)^{i_x+i_y}\hat c_{i\downarrow}\end{cases}\ \ (\uparrow\text{ unchanged}),\qquad -1=e^{i\pi}\ \Rightarrow\ \hat c_{i\downarrow}\to e^{\pm i\vec Q\cdot\vec R_i}\hat c_{i\downarrow}^\dagger,\quad \vec Q\equiv(\pi,\pi).
$$

**Fourier transform — momentum space.** $\hat c_{\vec k\downarrow}\Longrightarrow\hat c^\dagger_{-\vec k+\vec Q,\downarrow}$:

$$
\hat c_{\vec k\downarrow}=\sum_ie^{i\vec k\cdot\vec R_i}\hat c_{i\downarrow}\ \Rightarrow\ \sum_ie^{i\vec k\cdot\vec R_i}e^{-i\vec Q\cdot\vec R_i}\hat c_{i\downarrow}^\dagger=\sum_ie^{-i(-\vec k+\vec Q)\cdot\vec R_i}\hat c_{i\downarrow}^\dagger=\hat c^\dagger_{-\vec k+\vec Q,\downarrow}.
$$

This leads to a flip of the spectrum:

$$
-2J(\cos k_x+\cos k_y)\,\hat c_{\vec k\downarrow}^\dagger\hat c_{\vec k\downarrow}\ \Rightarrow\ -2J\big[\cos(k_x+\pi)+\cos(k_y+\pi)\big]\,\hat c_{\vec k+\vec Q\downarrow}\hat c_{\vec k+\vec Q\downarrow}^\dagger.
$$

Bipartite lattice $\Rightarrow$ $\hat c_{\vec k\downarrow}\Rightarrow\hat c^\dagger_{-\vec k+\vec Q,\downarrow}$, $\epsilon(\vec k)=-\epsilon(-\vec k+\vec Q)$.

![Figure 3](/posts/cold-atom-note-6/fig_3.png)

*Labels: 对应 = corresponds to.*

$N_\uparrow=N_\downarrow$, $U<0$, $h=0$: BCS (on the $U<0$ side, along the $\mu$ axis and the $\delta$ axis):

$$
\Delta=\sum_k\langle\hat c_{-k\downarrow}\hat c_{k\uparrow}\rangle\ne0\ \ (\propto e^{i\theta}),\qquad \Delta^*=\sum_k\langle\hat c_{k\uparrow}^\dagger\hat c_{-k\downarrow}^\dagger\rangle\ne0\ \ (\propto e^{-i\theta}).
$$

After a PH transform, the corresponding "BCS" in $U>0$ is the AF region (along the $h$ axis and the $m$ axis, see the figure above). The transformed order parameter $\Rightarrow$ becomes a **spin order**:

$$
e^{i\theta}\sum_k\langle\hat c_{k+Q\downarrow}^\dagger\hat c_{k\uparrow}\rangle,\qquad e^{-i\theta}\sum_k\langle\hat c_{k\uparrow}^\dagger\hat c_{k+Q\downarrow}\rangle .
$$

$e^{i\theta}$ corresponds to spin rotation $\to$ invariance under rotations about the $z$ axis.

![Figure 4](/posts/cold-atom-note-6/fig_4.png)

Without requiring $N_\uparrow=N_\downarrow$:

- for BCS: the doping $\delta$ can vary, but $N_\uparrow=N_\downarrow$, i.e. $m=0$;

- $\Downarrow$ for AF: $\delta=0$ suffices, with no $N_\uparrow=N_\downarrow$ constraint.

## 2　AF Instability and Fermi Surface Nesting

$U<0$: BCS instability $\Rightarrow$ $U>0$: AF instability?

- BCS: there is an FS, and excitations at $\vec k_F$ and $-\vec k_F$ have $\Delta E\to0$;

- AF: momentum transfer $k\to k+Q$, requiring that for all $k$, both $k$ and $k+Q$ lie on the FS.

Infinitesimal $U$ $\to$ an instability occurs $\to$ there is no competition with the kinetic energy, essentially because excitations on the FS are gapless.

Kinetic energy $-2J(\cos k_x+\cos k_y)$; non-interacting FS: $-2J(\cos k_x+\cos k_y)=0$ $\to$ $k_x=\pm k_y\pm\pi$ (FS).

![Figure 5](/posts/cold-atom-note-6/fig_5.png)

> **[Fermi surface nesting]**
>
> **Fermi surface nesting**: $\exists\,Q$ s.t. $\forall\,k\in\text{FS}$, $k+Q\in\text{FS}$. FS nesting $\Rightarrow$ transferring $\vec k\to\vec k+\vec Q$ costs energy $\to0$, hence an FS instability.

Here $h=0$, i.e. the $\uparrow$ and $\downarrow$ FSs are the same; for the more general $h\ne0$, one must consider the FS of $\uparrow$ & $\downarrow$.

Nearest hopping $\Rightarrow$ dispersion $\epsilon(k)=-2J(\cos k_x+\cos k_y)$, from which one can see $\epsilon(k)=-\epsilon(-k+Q)$; actually this is dictated by PHS. **Simultaneously exciting the modes at $k$ & $-k+Q$ $\Rightarrow$ gapless (?)**

In general, if $\epsilon(k)=-\epsilon(-k+Q)$, $\forall k$, then under particle-hole transformation as

$$
\underbrace{\sum_k\epsilon(\vec k)\,\hat c_{k}^\dagger\hat c_{k}}_{\text{if this information is known}}\ \longrightarrow\ \underbrace{\sum_k\epsilon(-k+Q)\,\hat c_{-k+Q}^\dagger\hat c_{-k+Q}}_{\text{this information can be inferred}},
$$

$$
\text{repulsive }U_0>0\text{ FHM}\ \leftrightarrow\ \text{attractive }-U_0<0\text{ FHM}.
$$

**Sec. 6.1.** Attractive interaction $\Rightarrow$ fermion pairing $\Rightarrow$ Cooper instability. Pairing order:

$$
\Delta=\sum_k\langle\hat c_{-k\downarrow}\hat c_{k\uparrow}\rangle\ne0\quad\text{or}\quad\Delta^*=\sum_k\langle\hat c_{k\uparrow}^\dagger\hat c_{-k\downarrow}^\dagger\rangle\ne0 .
$$

![Figure 6](/posts/cold-atom-note-6/fig_6.png)

**Order parameter after the PH transformation.**

$$
\Delta\to\sum_k\langle\hat c_{k+Q\downarrow}^\dagger\hat c_{k\uparrow}\rangle,\qquad \Delta^*\to\sum_k\langle\hat c_{k\uparrow}^\dagger\hat c_{k+Q\downarrow}\rangle,
$$

i.e. in-plane spin order $S^-$, $S^+$ with momentum $Q$. Spin order with nonzero momentum $\to$ **spin density wave** (SDW). $Q=(\pi,\pi)$ $\Rightarrow$ the $A$, $B$ sublattices correspond to opposite SDW $\to$ **antiferromagnetic spin order**.

> **[Weak-coupling instability]**
>
> Arbitrarily small attractive $U<0$ $\Rightarrow$ pairing order; $\Downarrow$ arbitrarily small repulsive $U>0$ $\to$ AFM order.

**FS nesting.** Consider a particle-hole excitation $\hat c_{k\sigma}^\dagger\hat c_{k+Q\sigma'}$: FS nesting makes it cost zero energy,

$$
\begin{cases}\sigma\ne\sigma'\ \to\ \text{spin wave order}\\ \sigma=\sigma'\ \to\ \text{density wave order}\end{cases}
$$

so only an infinitesimal interaction is needed to cause an instability.

![Figure 7](/posts/cold-atom-note-6/fig_7.png)

Trend of the transition temperature $T_c$:

1.  Weak interaction regime: $T_c$ rises as $|U|$ increases. This can be understood as the competition between the interaction $|U|$ and thermal excitation $k_BT$.

2.  Strong interaction regime: $T_c$ decreases as $|U|$ increases. Here the hopping term is the perturbation.

**Example 1** 2-site half filling with repulsive $U>0$

$$
\underbrace{|\uparrow,\uparrow\rangle;\ |\downarrow,\downarrow\rangle;\ |\uparrow,\downarrow\rangle;\ |\downarrow,\uparrow\rangle}_{J=0\text{: 4-fold degenerate}};\quad \underbrace{|\uparrow\downarrow,0\rangle,\ |0,\uparrow\downarrow\rangle}_{\text{larger than the above by }U>0\text{, excited states}}
$$

- Charge transfer gapped: $|\uparrow,\downarrow\rangle\Rightarrow|0,\uparrow\downarrow\rangle$, energy $+U$: Mott insulator state.

- Weak hopping: $|\uparrow,\downarrow\rangle$, $|\downarrow,\uparrow\rangle$ via 2nd-order perturbation $\propto-J^2/U$, lower in energy (**superexchange**), corresponding to AFM, so AFM is favored.

$$
\Delta E=\sum\frac{|\langle n'|\Delta H|n\rangle|^2}{E_n-E_{n'}} .
$$

## 2.1　Many-site situation

Consider the superexchange 2nd order perturbation:

$$
H_{\text{eff}}=-\frac{J^2}U\sum_{\langle i,j\rangle,ss'}\big(\hat c_{is}^\dagger\hat c_{js}\hat c_{js'}^\dagger\hat c_{is'}+\text{h.c.}\big).
$$

From

$$
\sum_{ss'}\hat c_{is}^\dagger\hat c_{js'}^\dagger\hat c_{is'}\hat c_{js}=-2\vec S_i\cdot\vec S_j-\frac12n_in_j ,
$$

hence

$$
H_{\text{eff}}=J_{\text{ex}}\sum_{\langle i,j\rangle}\vec S_i\cdot\vec S_j,\qquad J_{\text{ex}}=\frac{4J^2}U>0\quad\text{(factor 4: total possible paths)}.
$$

![Figure 8](/posts/cold-atom-note-6/fig_8.png)

$J_{\text{ex}}>0\Rightarrow$ AFM favored. $\Delta E\sim J_{\text{ex}}=\dfrac{4J^2}U\approx k_BT_c$, so $T_c$ decreases as $U$ increases.

**(3) Intermediate $T$ regime.** Mott insulator: $T\lesssim U$; AFM: $U\gg J$. The system is already an insulator, but spin order has not formed yet.

**Attractive interaction.** There is a similar superexchange, and a similar intermediate regime: a pairing / charge gap has formed, yet orders have not formed.

![Figure 9](/posts/cold-atom-note-6/fig_9.png)

## 3　$SO(4)$ Symmetry

Total spin operator:

$$
\hat{\vec S}=\frac12\sum_i\begin{pmatrix}\hat c_{i\uparrow}^\dagger&\hat c_{i\downarrow}^\dagger\end{pmatrix}\vec\sigma\begin{pmatrix}\hat c_{i\uparrow}\\ \hat c_{i\downarrow}\end{pmatrix}.
$$

Applying the PH transformation:

$$
\begin{aligned}
\hat S^x\to\hat L^x&=\frac12\sum_i(-1)^{i_x+i_y}\big(\hat c_{i\uparrow}^\dagger\hat c_{i\downarrow}^\dagger+\hat c_{i\downarrow}\hat c_{i\uparrow}\big),\\
\hat S^y\to\hat L^y&=\frac i2\sum_i(-1)^{i_x+i_y}\big(\hat c_{i\uparrow}^\dagger\hat c_{i\downarrow}^\dagger-\hat c_{i\downarrow}\hat c_{i\uparrow}\big),\\
\hat S^z\to\hat L^z&=\frac12\Big(\sum_i(\hat c_{i\uparrow}^\dagger\hat c_{i\uparrow}+\hat c_{i\downarrow}^\dagger\hat c_{i\downarrow})-N_s\Big).
\end{aligned}
$$

- FHM with $\mu=0$: $[H,\vec L]=0$, $\vec L$ angular momentum conserved $\to$ $SU(2)$ rotation symmetry;

- We showed earlier that the FHM with $h=0$ has $[H,\vec S]=0$, $\vec S$ total spin conserved $\to$ $SU(2)$ symmetry.

> **[Combined: $\mu=h=0$]**
>
> $SU(2)\times SU(2)$ symmetry. $S_z+L_z=N_\uparrow-N_s/2$; for given $N_s$, $S_z+L_z=n/2$, $n\in\mathbb Z$: not all representations are allowed
> 
> $$\Rightarrow\ SU(2)\times SU(2)/\mathbb Z_2\sim SO(4)\ \to\ \text{enlarged symmetry at }\mu=h=0 .$$
>

Repulsive FHM, $\mu=0$, $h\ne0$ $\to$ $U(1)$ degenerate space (invariant under rotations about the $z$ axis). 2D: finite $T$ **Kosterlitz–Thouless (KT) transition** $\to$ in-plane AFM, driven by the proliferation of topological defects of the $U(1)$ order parameter known as vortices.

When $\mu=h=0$, $U(1)$ manifold $\Rightarrow S^2$:

![Figure 10](/posts/cold-atom-note-6/fig_10.png)

$S^2$ doesn't support topological defects in 2D $\Rightarrow$ no finite-$T$ KT transition.

For the attractive FHM, simply apply the PH transformation: AFM order $\to$ pairing order, with a similar transition $T\to0$.

**So far we have only discussed:**

1.  the repulsive FHM with $\mu=0$ ($\delta=0$, exactly half filled);

2.  the attractive FHM with $h=0$ ($m=0$, exactly balanced polarization);

as well as the phases at different $U$–$T$ (see the AF / BCS correspondence figure and the phase diagram above).

**Challenging issues.**

- Repulsive FHM away from half-filling ($\delta\ne0$) ($\mu\ne0$): (1) $n\gtrsim1$ or $n\lesssim1$; (2) $n\ll1$. Here $n=\dfrac{N_\uparrow+N_\downarrow}{N_s}$.

- $\Downarrow$ PH transformation: attractive FHM away from half-filling ($m\ne0$) ($h\ne0$): (1) small spin imbalance; (2) nearly full spin polarization.

$\to$ d-wave high-$T_c$ SC; ferromagnetism.

## 4　Thermalization & Entanglement

Closed many-body quantum system $\to$ thermal equilibrium: info ($T$, $\mu$, etc.) $\to$ erased when equilibrium is reached; but unitary evolution $\to$ can't erase info $\to$ **paradox**. $\Rightarrow$ We should focus on local, not global observables.

- Classical thermalization: **ergodicity hypothesis** (after long-time evolution, all microstates are equally probable);

- Quantum thermalization: **eigenstate thermalization hypothesis** (ETH).

> **[ETH]**
> 
> $$\langle\alpha|\hat O|\alpha\rangle=\langle\rho_{\text{mc}}(E_\alpha)\hat O\rangle .$$
>

For an initial state with negligible $(\delta E)^2=\langle\Psi_0|H^2|\Psi_0\rangle-(\langle\Psi_0|H|\Psi_0\rangle)^2$, i.e. for all states $|\alpha\rangle$ ($|\Psi_0\rangle=\sum_\alpha a_\alpha|\alpha\rangle$), $E_\alpha\approx E=\langle\Psi_0|H|\Psi_0\rangle$. When $\langle\alpha|\hat O|\alpha\rangle=\langle\rho_{\text{mc}}(E_\alpha)\hat O\rangle$, it leads to

$$
\langle\hat O\rangle_\infty=\langle\rho_{\text{mc}}(E)\hat O\rangle\sum_\alpha|a_\alpha|^2=\langle\rho_{\text{mc}}(E)\hat O\rangle ,
$$

then one can't tell whether the entire system is in a pure state or a thermal equilibrium state.

**Stronger ETH.** $\forall\,|\alpha\rangle$, a many-body pure state of the entire system, $\rho_A^\alpha=\operatorname{Tr}_B|\alpha\rangle\langle\alpha|$; $\exists\,\rho_{\text{eq}}(T)$, a thermal equilibrium density matrix of the entire system, s.t.

$$
\rho_A^{\text{eq}}=\operatorname{Tr}_B\rho_{\text{eq}}(T)\quad\&\quad\rho_A^\alpha=\rho_A^{\text{eq}} .
$$

Relation between $T$ and $|\alpha\rangle$: $E_\alpha=\langle\rho_{\text{eq}}(T)\hat H\rangle$. For any many-body pure state $|\alpha\rangle$ of the entire system, $B$ can be regarded as a heat bath, so the subsystem looks thermal.

**Entanglement entropy.** The stronger version of ETH above $\Rightarrow$ volume law of the entanglement entropy. Thermal entropy: an extensive quantity $\Rightarrow$ proportional to volume (obtained from $\rho_A^{\text{eq}}$: $\rho_A^{\text{eq}}=\operatorname{Tr}_B\rho_{\text{eq}}(T)$, $\rho_{\text{eq}}(T)=\frac1Ze^{-\hat H/k_BT}$). Since (strong ETH $\Leftrightarrow\rho_A^{\text{eq}}=\rho_A^\alpha$), the entanglement entropy of $|\alpha\rangle\propto$ volume. A corollary of ETH: the entanglement entropy of a many-body pure state $\propto V$. ETH has been verified to some extent by numerical calculations on many models.

## 4.1　ETH violation cases

1.  Exactly integrable (unstable when deviating from the specific interaction or potential);

2.  **many-body localization** (MBL) (stable against small perturbations).

![Figure 11](/posts/cold-atom-note-6/fig_11.png)

**Characteristics of ETH breakdown.**

1.  Observable–energy relation. ETH states: $\langle\hat O\rangle_\alpha=\langle\alpha|\hat O|\alpha\rangle=\langle\rho_{\text{mc}}(E_\alpha)\hat O\rangle$. If the $\langle\hat O\rangle(E)$ relation is discontinuous, there is a breakdown.

2.  Initial local information. ETH: the info of the initial state $\xrightarrow{\text{thermalize}}$ scrambles into the entire system, so local observables cannot detect it. If the info is maintained after a sufficiently long time $\to$ MBL (breakdown of ETH).

3.  Entanglement entropy. ETH: volume law (because $\rho_A^\alpha=\rho_A^{\text{eq}}$, and $\rho_A^{\text{eq}}$ is a thermal state, $S\propto V$); MBL: area law ($S\propto$ Area (interface)).

## 4.2　MBL model

**(1) Fermion model**: disordered potential with adjacent interaction,

$$
\hat H=\underbrace{-J\sum_i(\hat c_{i}^\dagger\hat c_{i+1}+\text{h.c.})}_{\text{adjacent hopping}}+\underbrace{V\sum_i\hat n_i\hat n_{i+1}}_{\text{adjacent interaction}}+\underbrace{\sum_i\epsilon_i\hat n_i}_{\text{random potential}},\qquad \epsilon_i\in[-W,W].
$$

**(2) Spin model**: random Zeeman field Heisenberg model,

$$
H=J_\perp\sum_i(\sigma_i^x\sigma_{i+1}^x+\sigma_i^y\sigma_{i+1}^y)+J_z\sum_i\sigma_i^z\sigma_{i+1}^z+\sum_ih_i\sigma_i^z,\qquad h_i\in\Big[-\frac W2,\frac W2\Big],
$$

$J_\perp$ and $J_z$ are coupling strengths.

\(1\) $\Leftrightarrow$ (2): **Jordan–Wigner transformation**:

$$
\begin{cases}\sigma_i^+=\frac12(\sigma_i^x+i\sigma_i^y)=e^{-i\pi\sum_{j=1}^{i-1}c_j^\dagger c_j}\,c_i^\dagger\\[2pt] \sigma_i^-=\frac12(\sigma_i^x-i\sigma_i^y)=e^{i\pi\sum_{j=1}^{i-1}c_j^\dagger c_j}\,c_i\\[2pt] \sigma_i^z=2c_i^\dagger c_i-1\end{cases}
$$

The sign factor in front of the fermion operators ensures the Fermi statistics. Hence the 2 models share an identical phase diagram:

![Figure 12](/posts/cold-atom-note-6/fig_12.png)

## References

1.  翟荟. 冷原子物理（课程）. 清华大学高等研究院, 2021 年秋季学期.

2.  Hui Zhai. *Ultracold Atomic Physics*. Cambridge University Press, 2021.
