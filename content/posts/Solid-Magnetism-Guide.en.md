---
title: "😜A Household Guide to Solid-State Magnetism, Physicist Edition (not really)"
date: 2021-10-15T08:39:10+08:00
draft: false
math: true
tags: ["Magnetism", "Solid State Physics", "Condensed Matter", "Handwritten Notes"]
categories: ["Physics Notes"]
---

No moles in here, so let's get some handwritten notes on magnetism in solids.

<!--more-->

Lately I've been in a writing-on-paper mood, which has made my iPad screen time drop fast.

Anyway, I compiled (read: copied) some very classic principles of magnetism in solids from standard solid-state physics textbooks, which fills a gap I had in this area. Next I'd like to take a look at superconductivity (

**Handwritten original (PDF):** [magnetism_guide_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/magnetism_guide/magnetism_guide_handwritten.pdf)

**LaTeX typeset version (PDF):** [magnetism_guide_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/magnetism_guide/magnetism_guide_latex.pdf)

> Originally published on Zhihu (in Chinese): <https://zhuanlan.zhihu.com/p/421672565>

---

## Overview

**Classical: Langevin.** Permanent dipole $\to$ paramagnetism. But this contradicts Classical Mechanics, and classical thermal equilibrium shows no magnetic moment.

**QM: intrinsic magnetic moments are allowed.** Electron spin $\vec S$, electron orbit $\vec L$ $\to$ paramagnetism; a moment $\vec m$ induced by the applied field $\to$ diamagnetism.

- $M$: **magnetization**, $M=\dfrac{\sum m}{V}$;

- $\chi$: **magnetic susceptibility** per unit volume, $\chi=\dfrac{\mu_0M}{B}$.

1.  **Diamagnetism**: filled electron shells $\to$ $S_{\rm tot}=0$, $L_{\rm tot}=0$, only an induced moment, $\chi=\mu_0M/B<0$.

2.  **Paramagnetism**: neglecting interactions between atoms, the atomic moments move independently in the external field. Curie law (Curie Thm) $\chi=\dfrac{\mu_0M}{B}=\dfrac{C}{T}$.

3.  **Ferromagnetism**: interacting moments $\to$ parallel alignment.

    - $T< T_c$: at $B=0$ there is $M\neq0$, spontaneous magnetization;

    - $T>T_c$: paramagnetic, $\chi=\dfrac{C}{T-T_c}$, the **Curie–Weiss law**.

4.  **Antiferromagnetism**: interacting moments $\to$ antiparallel alignment; $T_N$: Néel temperature.

    - $T< T_N$: $B=0\to M=0$, but the sublattice moments are $\neq0$ (being antiparallel, the total moment is 0);

    - $T>T_N$: paramagnetic, Néel law $\chi=\dfrac{C}{T+T_N}$.

5.  **Ferrimagnetism**: unequal neighboring moments aligned antiparallel; $T_c$: Curie temperature.

    - $T< T_c$: $B=0$, $M\neq0$;

    - $T>T_c$: ferromagnetic and antiferromagnetic features at the same time.

6.  Complex magnetism.

3, 4, 5, 6 $\to$ interactions are taken into account, and $|g\rangle$ is always an ordered arrangement.

## 1　Atomic Magnetism & Response to External Fields

- Orbital moment $\vec\mu_l=g_l\Big(-\dfrac{e}{2m_e}\Big)\vec l$, spin moment $\vec\mu_s=g_s\Big(-\dfrac{e}{2m_e}\Big)\vec s$; $-\dfrac{e}{2m_e}$: **gyromagnetic ratio**.

- $g_l=1$, $g_s=2$: **Landé g-factor**.

In a many-electron atom, the $e^-$–$e^-$ interaction $\to$ couples them into $\vec L=\sum_i\vec l_i$ (total orbital angular momentum) and $\vec S=\sum_i\vec s_i$ (total spin angular momentum). $\vec L$ & $\vec S$ couple: $\vec J=\vec L+\vec S$ (total angular momentum); this is called **$L$–$S$ coupling** ($L$–$S$ coupling) (assuming the $e^-$–$e^-$ interaction $\gg$ SOC). Otherwise, one first couples into the total angular momentum of each electron, $\vec j_i=\vec l_i+\vec s_i$, and then into the total angular momentum: **$j$–$j$ coupling** ($j$–$j$ coupling).

Eigenstates of $L$–$S$ coupling, $|J,M_J,L,S\rangle$:

$$
\begin{aligned} \vec\mu_J&=\Big(-\frac{e}{2m}\Big)\vec L+2\Big(-\frac{e}{2m}\Big)\vec S=\Big(-\frac{e}{2m}\Big)\vec J+\Big(-\frac{e}{2m}\Big)\vec S =g_J\Big(-\frac{e}{2m}\Big)\vec J, \end{aligned}
$$

> **[Landé factor]**
> 
> $$g_J=\frac{\vec\mu_J\cdot\vec J}{\big(-\frac{e}{2m}\big)\vec J^{\,2}}=\frac{\vec J^{\,2}+\vec S\cdot\vec J}{\vec J^{\,2}} =1+\frac{\vec J^{\,2}+\vec S^{\,2}-\vec L^{\,2}}{2\vec J^{\,2}} =1+\frac{J(J+1)+S(S+1)-L(L+1)}{2J(J+1)},$$
>
> where $\vec S\cdot\vec J=\tfrac12(\vec J^{\,2}+\vec S^{\,2}-\vec L^{\,2})$, $\vec J^{\,2}=J(J+1)\hbar^2$, $\vec L^{\,2}=L(L+1)\hbar^2$, $\vec S^{\,2}=S(S+1)\hbar^2$.
>

- $\vec S_{\rm tot}=\sum_i\vec s_i$: $S=0\Rightarrow J=L$, $g_J=1$, the atomic moment comes entirely from the orbit;

- $L=0\Rightarrow J=S$, $g_J=2$, the atomic moment comes entirely from the spin.

The magnitude of a general atomic moment:

$$
{}|\vec\mu_J|=g_J\Big(\frac{e\hbar}{2m}\Big)\sqrt{J(J+1)}=\sqrt{J(J+1)}\,g_J\mu_B=P\mu_B,
$$

$P=\sqrt{J(J+1)}\,g_J$: **effective number of Bohr magnetons**; $\mu_B=\dfrac{e\hbar}{2m}$: **Bohr magneton**.

Energy scales: Coulomb $\gg$ SOC (fine structure) $\gg$ Hyperfine.

## Hund’s Rule

**Ground State Hund’s Rule for $S,L,J$.**

For a closed-shell atom (ion), every orientation of $\vec l_i,\vec s_i$ is occupied, so $\vec L=\vec S=\vec J=0$: no magnetic moment, trivial!

For an unfilled shell, without violating Pauli’s Law, we have:

> **[Hund's rules]**
>
> 1.  The total spin quantum number $S=\sum_i m_{s_i}$ is maximal;
>
> 2.  Without violating 1⃝, the total orbital quantum number $L=\sum_i m_{l_i}$ is maximal;
>
> 3.  Less than half filled: $J=|L-S|$; more than half filled: $J=|L+S|$.

Meaning of 1⃝: the electron spins all point the same way, $\uparrow\uparrow\uparrow\cdots\uparrow$, so the spatial wave function $\psi$ is antisymmetric, $\psi_1(r_1)\psi_2(r_2)-\psi_1(r_2)\psi_2(r_1)$, and the energy is lower.

## Theoretical Explanation

1⃝ Include the Coulomb interaction between electrons: $H=\sum_iH_i+\sum_{i\neq j}H_{ij}$, $H_{ij}=\dfrac12\dfrac{e^2}{4\pi\varepsilon_0r_{ij}}$.

![Figure 1](/posts/solid-magnetism-guide/fig_1.png)

*Labels: 电子数 = number of electrons, 重 = -fold.*

Because of the $e^-$–$e^-$ interaction, the individual $\vec s_i,\vec l_i$ are no longer conserved and the degeneracy is lifted; now $\vec S=\sum_i\vec s_i$ and $\vec L=\sum_i\vec l_i$ are conserved, $\to$ $(2L+1)(2S+1)$-fold degeneracy.

For example, $2p^2$ $\boxed{\uparrow\,|\,\uparrow\,|\ \ }$ $\to$ antisymmetric wave function $\psi_1(r_1)\psi_2(r_2)-\psi_1(r_2)\psi_2(r_1)$, lower energy (from the contribution of $H_{ij}$). So maximal $S,L$ $\to$ lowest energy.

Next consider SOC: $\alpha\vec L\cdot\vec S+\cdots$, which competes and couples with the Coulomb interaction. Now $\vec J=\vec L+\vec S$ is conserved, $J,m_J$ are good quantum numbers, and $J$ can take the values $|L+S|,|L+S-1|,\dots,|L-S|$:

$$
(2L+1)(2S+1)\ \text{-fold degenerate}\ \longrightarrow\ (2J+1)\ \text{-fold degenerate}.
$$

Hund’s 3rd Rule tells us: $<$ half filled, $|L-S|$ has the lowest energy; $>$ half filled, $|L+S|$ has the lowest energy.

## Response of an Atom to an External Magnetic Field

(Ignoring spin for now) consider the orbital moment and the induced moment. In an external magnetic field,

$$
H=\sum_i\frac1{2m}\big[\vec p_i+e\vec A(\vec r_i)\big]^2 .
$$

For $\vec B=(0,0,B_z)$, take $\vec A=\tfrac12(-B_zy,\ B_zx,\ 0)$:

$$
\begin{aligned} H&=\sum_i\Big[-\frac{\hbar^2}{2m}\nabla_i^2+\frac em\frac\hbar i\vec A(\vec r_i)\cdot\nabla_i+\frac{e^2}{2m}\vec A^2\Big]+V\\ &=\sum_i\Big\{-\frac{\hbar^2}{2m}\nabla_i^2+\frac{eB_z}{2m}\Big[\frac\hbar i(x_i\partial_{y_i}-y_i\partial_{x_i})\Big]+\frac{e^2B_z^2}{8m}(x_i^2+y_i^2)\Big\}+V\\ &=H_0+\frac{eB_z}{2m}L_z+\frac{e^2B_z^2}{8m}\sum_i(x_i^2+y_i^2), \end{aligned}
$$

$L_z$: the $z$ component of the total orbital angular momentum (A.M.). The ground state can be written as $|L,M_L\rangle$.

The first-order perturbation depends on the magnitude of $B_z$:

$$
\Delta E=\frac{eB_z}{2m}\langle L,M_L|L_z|L,M_L\rangle+\frac{e^2B_z^2}{8m}\langle L,M_L|\sum_i(x_i^2+y_i^2)|L,M_L\rangle,
$$

For a given $|g\rangle$ both matrix elements are Const.

From thermodynamics, $\mu_z=-\dfrac{\partial(\Delta E)}{\partial B_z}$. (Review: thermodynamics of magnetic media, $\mathrm dU=T\mathrm dS+\mu_0\mathcal H\mathrm d\mathcal M$, $\mathrm d(U-TS-\mu_0\mathcal H\mathcal M)=-S\mathrm dT-\mathcal M\mathrm dB$; the left-hand side is just $\mathrm d(\Delta E)$.) So we can split $\Delta E$ into $\Delta E_1$ and $\Delta E_2$:

$$
\begin{aligned} \Delta E_1&\equiv\frac{eB_z}{2m}\langle L,M_L|L_z|L,M_L\rangle=\frac{eB_z}{2m}M_L\hbar=\mu_BM_LB_z,\\ \mu_z^{(1)}&=-\frac{\partial\Delta E_1}{\partial B_z}=-\mu_BM_L, \end{aligned}
$$

so $\mu_z^{(1)}$ is independent of $B_z$: it is the intrinsic orbital moment.

With the field on, the different orientations $M_L$ split in energy and the degeneracy is lifted. The moment points opposite to the angular momentum, so from $\Delta E_1=M_L\mu_BB_z$: as the angular-momentum orientation $M_L\to-L$, $\Delta E_1$ gets smaller, corresponding to $\mu_z^{(1)}\to L\mu_B$ parallel to $\vec B$, and $\sum\mu_z^{(1)}/V$ tends to be $\parallel\vec B$: paramagnetism.

$$
\Delta E_2=\frac{e^2B_z^2}{8m}\langle L,M_L|\sum_i(x_i^2+y_i^2)|L,M_L\rangle>0\qquad\text{(induced moment; none if }B_z=0\text{!)}
$$

and hence

$$
\mu_z^{(2)}=-\frac{\partial\Delta E_2}{\partial B_z}=-\frac{e^2\langle L,M_L|\sum_i(x_i^2+y_i^2)|L,M_L\rangle}{4m}B_z,\qquad \frac{e^2\langle \cdots\rangle}{4m}>0 ,
$$

$\mu_z^{(2)}\parallel-B_z$: diamagnetism.

## 2　Diamagnetism

Closed electronic structure, $L=0$, $S=0$, only the induced moment contributes $\Rightarrow$ diamagnetism. E.g. noble gases and ions with a similar electronic structure.

$$
\mu_j=-\frac{e^2}{4m}\langle L,M_L|\sum_i(x_i^2+y_i^2)|L,M_L\rangle B\qquad\text{(induced moment)}
$$

$j$: the species of atom or ion making up the crystal; $i$: within atom $j$, the $i$-th electron.

For a spherically symmetric filled shell, $\sum_ix_i^2=\sum_iy_i^2=\sum_iz_i^2=\tfrac13\sum_ir_i^2$, hence

$$
\mu_j=-\frac{e^2}{6m}\sum_i\langle r_i^2\rangle B=-\frac{e^2}{6m}Z_j\langle r_i^2\rangle B,
$$

$Z_j$: total number of electrons of atom $j$; $\langle r_i^2\rangle$: mean squared radius. Hence

> **[Diamagnetic susceptibility]**
> 
> $$\chi_j=\frac{\mu_0\mu_j}{B}=-\frac{\mu_0e^2}{6m}Z_j\langle r_i^2\rangle.$$
>
> The diamagnetic susceptibility grows with the number of electrons and is essentially independent of temperature.
>

Total susceptibility $\chi=\sum_jn_j\chi_j$ ($n_j$: number density of atoms $j$ per unit volume); molar susceptibility $\chi_M=N_A\sum_j\chi_j$.

The theory above agrees well for noble gases such as He, Ne, Ar, and for alkali halides, e.g. $\mathrm{Na}^+$, $\mathrm{Cl}^-$, whose electrons also form closed shells. $|\chi_M(\text{crystal})|<|\chi_M(\text{solution})|$: smaller distances, smaller $\langle r_i^2\rangle$.

## 3　Paramagnetism

Unfilled inner shells $\to$ permanent moments from spin; anions/water keep them apart $\to$ the interaction is negligible and they move independently in the external field (no interaction term in the Hamiltonian), which shows up as paramagnetism.

## Curie Law (Curie Thm)

In general (spin $+$ orbital moment): $\vec\mu_J=g_J\Big(\dfrac{-e}{2m}\Big)\vec J$, $|\vec\mu_J|=P\mu_B=\big[g_J\sqrt{J(J+1)}\big]\mu_B$.

External field $\to$ **Zeeman splitting**, with levels

$$
U=-\vec\mu\cdot\vec B=g_J\mu_Bm_JB,\qquad m_J=-J,-J+1,\dots,J
$$

($m_J$: magnetic quantum number of the component along $\vec B$). At temperature $T$, MB distribution $\to$ statistical average of the component along $\vec B$:

$$
\bar\mu=\frac{\sum_{m_J}(-g_Jm_J\mu_B)\,e^{-\beta U(m_J)}}{\sum_{m_J}e^{-\beta U(m_J)}} .
$$

Let $x=Jg_J\mu_BB/k_BT$; then

$$
\bar\mu=Jg_J\mu_B\frac{\sum_{m_J}\big(-\frac{m_J}{J}\big)e^{-\frac{m_J}{J}x}}{\sum_{m_J}e^{-\frac{m_J}{J}x}} =Jg_J\mu_B\frac{\partial}{\partial x}\Big(\ln\sum_{-J}^{J}e^{-\frac{m_J}{J}x}\Big),
$$

The sum inside the logarithm is the **partition function** $Z$:

$$
Z\equiv\sum_{m_J=-J}^{J}e^{-\frac{m_J}{J}x}=\sinh\Big(\frac{2J+1}{2J}x\Big)\Big/\sinh\Big(\frac1{2J}x\Big).
$$

So we can define

> **[Brillouin function]**
> 
> $$B_J(x)\equiv\frac{\partial}{\partial x}\ln\Big[\sinh\Big(\frac{2J+1}{2J}x\Big)\Big/\sinh\Big(\frac1{2J}x\Big)\Big] =\frac{2J+1}{2J}\coth\Big(\frac{2J+1}{2J}x\Big)-\frac1{2J}\coth\Big(\frac1{2J}x\Big),$$
> 
> $$\bar\mu=Jg_J\mu_B\frac{\partial}{\partial x}\ln Z=Jg_J\mu_BB_J(x),\qquad x=\frac{Jg_J\mu_BB}{k_BT}.$$
>
> Molar magnetization $\mu_M=N_AJg_J\mu_BB_J(x)$.
>

$Jg_J\mu_B$: the maximally aligned moment; the numerator of $x$, $Jg_J\mu_BB$: the energy of the maximally aligned moment in the external field; the denominator $k_BT$: the "thermal" kinetic energy.

## When it fails…

Assumptions of paramagnetism:

1.  No external field $\to$ $(2J+1)$-fold degenerate ground state (excited states ignored);

2.  The paramagnetic atoms are dilute and non-interacting (**crystal field!**);

3.  External field $\to$ degeneracy lifted $\to$ statistical average.

**Crystal-field splitting, quenching of the orbital angular momentum:** **Jahn–Teller effect.** Experimentally $P=2\sqrt{S(S+1)}$: the orbital contribution to the moment disappears $\to$ the phenomenon of **orbital quenching**. Reason: the anisotropic crystal field was neglected.

E.g. for a $p$ orbital, the $m=\pm1,0$ states have wave functions

$$
\psi_{n,1,\pm1}=R_{n,1}\sqrt{\frac3{8\pi}}\frac1r(x\pm iy),\qquad \psi_{n,1,0}=R_{n,1}\sqrt{\frac3{4\pi}}\frac1r z .
$$

$\to$ 3 linearly independent $|g\rangle$: $p_x=R_{n1}\sqrt{\frac3{4\pi}}\frac1r x=f(r)x$, ...

Potential distribution in free space $\to$ $\nabla^2\varphi=0$, to lowest order $\varphi=Ax^2+By^2-(A+B)z^2$. The perturbation is $\hat{\mathcal H}=e\varphi$, hence

$$
\langle p_x|e\varphi|p_y\rangle=\langle p_x|e\varphi|p_z\rangle=\langle p_y|e\varphi|p_z\rangle=0 ,
$$

so $|p_x\rangle,\dots$ are "good" quantum states (for degenerate perturbation theory). Energy corrections

$$
\begin{aligned} \Delta E_x&=-\langle p_x|e\varphi|p_x\rangle=A(I_1-I_2),\qquad I_1=\int|f(r)|^2x^4\,\mathrm dx\mathrm dy\mathrm dz,\\ \Delta E_y&=B(I_1-I_2),\qquad\qquad\qquad\qquad\ \ I_2=\int|f(r)|^2x^2y^2\,\mathrm dx\mathrm dy\mathrm dz,\\ \Delta E_z&=-(A+B)(I_1-I_2). \end{aligned}
$$

This is the effect of the anisotropic crystal field on the energy. **This effect $\gg$ the splitting caused by the magnetic field!!** That is why the paramagnetic theory fails. If $e\varphi=Ar^2$ were isotropic, it would not create any difference between $|p_x\rangle,|p_y\rangle,|p_z\rangle$, and the paramagnetic theory would apply.

Splitting $\to$ a very low level: if $\Delta E>$ the energy needed to distort the crystal, then a spontaneous distortion occurs (Jahn–Teller Eff.).

## van Vleck para-magnetism

The trivalent La series deviates badly! Excited states were not taken into account!

Assume the ground state has no moment (e.g. Alkali-Earth, $ns^2$). $|0\rangle$ is the ground state, $|s\rangle$ an excited state, $\Delta=E_s-E_0$, and $\langle s|\mu_z|0\rangle\neq0$. Weak-field Perturbation $\to$

$$
{}|0'\rangle=|0\rangle+\frac B\Delta\langle s|\mu_z|0\rangle|s\rangle,\qquad |s'\rangle=|s\rangle+\frac B\Delta\langle 0|\mu_z|s\rangle|0\rangle .
$$

The moments After-Perturbation are then

$$
\langle 0'|\mu_z|0'\rangle\approx 2B|\langle s|\mu_z|0\rangle|^2/\Delta,\qquad \langle s'|\mu_z|s'\rangle\approx-2B|\langle s|\mu_z|0\rangle|^2/\Delta,
$$

dropping the second-order $(\mu B/\Delta)^2$ terms; the two moments point in opposite directions.

Population difference: $\Delta N=N\dfrac{1-e^{-\Delta/kT}}{1+e^{-\Delta/kT}}$.

1.  For $kT\gg\Delta$, $\Delta N\approx\dfrac{N\Delta}{2kT}$. The resulting magnetization is

$$
M=\frac{2B|\langle s|\mu_z|0\rangle|^2}{\Delta}\times\Delta N=\frac{2B|\langle s|\mu_z|0\rangle|^2}{\Delta}\cdot\frac{N\Delta}{2kT},\qquad \chi=\mu_0N|\langle s|\mu_z|0\rangle|^2/k_BT,
$$

so at high enough temperature it is still the Curie law, $\chi\propto\dfrac1T$.

2.  For $kT\ll\Delta$, $\Delta N\approx N$, and $M$ comes entirely from the ground state:

$$
M=\frac{2NB|\langle s|\mu_z|0\rangle|^2}{\Delta},\qquad \chi=\frac{2N\mu_0|\langle s|\mu_z|0\rangle|^2}{\Delta}\propto\text{Const}.
$$

> **[van Vleck paramagnetism]**
>
> When the ground state has no moment, the excited states still contribute some susceptibility. Define the excitation-energy temperature scale $kT_0=\Delta$:
> 
> $$T\gg T_0\ \to\ \text{contributes Curie paramagnetism};\qquad T\ll T_0\ \to\ \text{contributes }\chi_0\ (\text{Constant!}).$$
>

When $\Delta$ is fairly small, this effect becomes significant.

## 4　Charge Carriers (Non-Inner-Shell Electrons)

## 1⃝ Free Electrons: Pauli-Paramagnetism

Inner-shell electrons $\to$ essentially filled $\to$ give diamagnetism. The outer electrons of a metal $\to$ degenerate (considering non-ferromagnetic metals). Conclusion: independent of temperature. The earlier MB distribution no longer holds and is replaced by the FD distribution. Estimate directly with the free-electron-gas distribution, so that $E\to$ kinetic energy, dropped completely $\checkmark$.

![Figure 2](/posts/solid-magnetism-guide/fig_2.png)

*Labels: 内层的格位， = inner lattice sites, 全填满，无净磁矩贡献 = completely filled, no net moment contribution, 仅 = only, 面附近的 = near the surface, 有贡献 = contribute.*

$$
M\approx\underbrace{N_A}_{1\,\rm mol}\ \underbrace{\frac{\mu_BB}{k_BT}}_{\Delta E/E_{\text{thermal}}}\times\underbrace{(\text{fraction})}_{\text{fraction involved }T/T_F}\times\underbrace{\mu_B}_{\text{moment}},\qquad \chi\approx\frac{\mu_0N_A\mu_B^2}{k_BT_F},
$$

($\mu_BB/k_BT$: thermally excited fraction.) The estimate is independent of temperature.

**At $T=0$, let's compute $\chi$.**

![Figure 3](/posts/solid-magnetism-guide/fig_3.png)

*Labels: 的 = of, 加外场 = apply external field, 重新平衡 = re-equilibrate.*

With the field on, the $\uparrow$ band (the side whose moment is opposite to the field) rises by $\mu_BB$ and the $\downarrow$ band drops by $\mu_BB$; electrons flow from the higher side to the lower side and re-equilibrate to a common $E_F$.

At $B=0$, $N_\uparrow(E)=N_\downarrow(E)=\tfrac12N(E)$, with $N(E)$ the total density of states at zero field. With the field on,

$$
N_\uparrow(E)=\tfrac12N(E+\mu_BB),\qquad N_\downarrow(E)=\tfrac12N(E-\mu_BB),\qquad N(E)=\frac V{2\pi^2}\Big(\frac{2m}{\hbar^2}\Big)^{3/2}\sqrt E .
$$

$$
\begin{aligned} n_\uparrow-n_\downarrow&=\int_{-\mu_BB}^{E_F^0}N_\uparrow(E)f_0(E)\,\mathrm dE-\int_{\mu_BB}^{E_F^0}N_\downarrow(E)f_0(E)\,\mathrm dE\\ &=\frac12\cdot\frac V{2\pi^2}\Big(\frac{2m}{\hbar^2}\Big)^{3/2}\frac23\,E^{3/2}\Big|_{E_F^0-\mu_BB}^{E_F^0+\mu_BB} \approx\mu_BB\,N(E_F^0), \end{aligned}
$$

i.e. the density of states near $E_F^0$ $\times\Delta E$ ($\mu_BB$ is very small compared with $E_F^0$).

> **[Pauli paramagnetism]**
> 
> $$\chi_{T=0}=\frac32\,\frac{N_A\mu_0\mu_B^2}{kT_F}.$$
>
> The earlier estimate was basically right! (taking Landau diamagnetism into account)
>

## 2⃝ Free Electrons: Landau-Antimagnetism

In the discussion so far, $\vec B$ does not change the electron motion; but $\vec B$ produces **Landau levels**

$$
E(n,k_z)=\Big(n+\frac12\Big)\hbar\omega_c+\frac{\hbar^2}{2m}k_z^2 .
$$

Moving in a $k_z=$ Const orbit, $E_\perp=(n+\tfrac12)\hbar\omega_c=2(n+\tfrac12)\mu_BB$. A cyclotron electron moving along the orbit has an induced moment:

$$
\mu_n=-\frac{\partial E_\perp}{\partial B}=-2\Big(n+\frac12\Big)\mu_B .
$$

Total diamagnetism $\to$ $\sum_{\text{all orbits}}E_\perp\Rightarrow F$ (free energy), total diamagnetic moment $M=-\dfrac1V\Big(\dfrac{\partial F}{\partial B}\Big)_{T,V}$.

Degenerate free electron gas:

$$
F=-k_BT\sum_{n,k_z}D_{n,k_z}\ln\Big[1+e^{-\frac{E(n,k_z)-E_F}{k_BT}}\Big],
$$

$D_{n,k_z}$: degeneracy of the quantum numbers $n,k_z$ (cube of side $L$): $D_{n,k_z}=\dfrac{e}{\pi\hbar}BL^2=\dfrac{L^2}{\pi\hbar}\omega_cm$. $k_z$ is quasi-continuous $\to$ the sum becomes an integral:

$$
F=-\frac{L^3}{\pi^2}\frac m{\hbar^2}\mu_BB\,k_BT\sum_n\int_{-\infty}^{+\infty}\ln\Big[1+e^{-\frac{E(n,k_z)-E_F^0}{k_BT}}\Big]\mathrm dk_z .
$$

High-temperature approximation $\mu_BB\ll kT$:

$$
M=-\frac1V\Big(\frac{\partial F}{\partial B}\Big)_{T,V}=-\frac13N(E_F^0)\mu_B^2B,\qquad \chi_{\rm Landau}=-\frac13N(E_F^0)\mu_B^2=-\frac12\,\frac{N_A\mu_0\mu_B^2}{kT_F},
$$

whose magnitude is $-1/3$ of the Pauli Paramagnetism. $1\,$K $\sim$ $1\,B$, so we can have $T_B\ll T\ll T_F$.

> **[Total susceptibility of degenerate free electrons]**
> 
> $$\chi=\underbrace{\chi_{\rm Pauli}}_{\text{spin part}}+\underbrace{\chi_{\rm Landau}}_{\text{orbital part}}=\frac{N_A\mu_0\mu_B^2}{kT_F}\qquad(kT\gg\mu_BB),$$
>
> valid at room temperature. **It actually agrees with the estimate!**
>

## Paramagnetism & Diamagnetism of Non-Degenerate Carriers

FD distribution $\to$ MB distribution. Borrow Section 3 directly, with $J=\tfrac12$, $g_J=2$:

$$
M=N_AJg_J\mu_BB_J(x)=N_A\mu_BB_{1/2}(x)=N_A\mu_B\tanh\Big(\frac{\mu_BB}{k_BT}\Big).
$$

At high temperature $\mu_BB\ll k_BT$ ($T\gg1\,$K), $\tanh\big(\frac{\mu_BB}{k_BT}\big)\approx\frac{\mu_BB}{k_BT}$, so the paramagnetic susceptibility becomes

$$
\chi=\frac{N_A\mu_0\mu_B^2}{kT}\qquad\text{(Curie Thm, simplified version of Sec.~3)}.
$$

Recall Sec. 3: $B_J(x)=\frac{2J+1}{2J}\coth\big(\frac{2J+1}{2J}x\big)-\frac1{2J}\coth\big(\frac1{2J}x\big)$, $\bar\mu=Jg_J\mu_B\frac{\partial}{\partial x}\ln Z=Jg_J\mu_BB_J(x)$, $x=\frac{Jg_J\mu_BB}{k_BT}$, molar magnetization $\mu_M=N_AJg_J\mu_BB_J(x)$; for small $x$ this is the Curie Thm.

The diamagnetism of non-degenerate carriers can also be obtained from the free energy. Under Boltzmann statistics $F=-kTN_AV\ln Z$. (Review: degenerate free electron gas, $F=-k_BT\sum_{n,k_z}D_{n,k_z}\ln\big[1+e^{-\frac{E(n,k_z)-E_F}{k_BT}}\big]$; for $E(n,k_z)\gg E_F$ this is just MB statistics.)

$$
Z=\sum_{n,k_z}D_{n,k_z}\exp\Big(-\frac{E(n,k_z)}{k_BT}\Big).
$$

Again treat it as quasi-continuous and integrate:

$$
\begin{aligned} Z&=\frac{L^3}{\pi^2}\frac m{\hbar^2}\mu_BB\sum_{n=0}^\infty\int_{-\infty}^{+\infty}\exp\Big[-\frac{(n+\frac12)\hbar\omega_c+\frac{\hbar^2k_z^2}{2m}}{kT}\Big]\mathrm dk_z =A\mu_BB\sum_{n=0}^\infty\exp\Big(-\Big(n+\frac12\Big)\frac{2\mu_BB}{kT}\Big)\\ &=\frac A2\mu_BB\frac1{\sinh\big(\frac{\mu_BB}{kT}\big)}. \end{aligned}
$$

How much phase space does $\mathrm dk_z$ occupy? Hence

$$
M=-\frac1V\Big(\frac{\partial F}{\partial B}\Big)_{T,V}=k_BTN_A\frac{\partial}{\partial B}(\ln Z)=-N_A\mu_B\Big[\coth\Big(\frac{\mu_BB}{kT}\Big)-\frac{kT}{\mu_BB}\Big].
$$

**Langevin function** $L(x)=B_{J\to\infty}(x)=\coth x-\dfrac1x$; for $x\ll1$, $L(x)\approx\tfrac13x$. So in the high-temperature limit

$$
M\approx-\frac13N_A\mu_B\frac{\mu_BB}{kT}.
$$

Again $\chi_{\text{para}}=-3\chi_{\text{dia}}$. (This holds for both the FD and MB distributions when $\mu_BB\ll kT$, $T\gg1\,$K!)

## 5　Ferromagnetism (Characterizing the Interaction?)

Experimentally: spontaneous magnetization for $T< T_c$; for $T>T_c$, $\chi=\dfrac{C}{T-\theta}$, and the paramagnetic Curie temperature $\theta$ is usually slightly larger than the ferromagnetic Curie temperature $T_c$.

## Weiss Molecular Field Theory

The field felt by one magnetic moment:

$$
\vec B=\vec B_{\rm ext}+\underbrace{\vec B_{\rm molecule}}_{\text{from other molecules}}=\vec B_{\rm ext}+\gamma\vec M ,
$$

Mean-field approximation: the molecular field is proportional to the surrounding magnetization. Hence $U=-\vec\mu\cdot\vec B\neq-\vec\mu\cdot\vec B_{\rm ext}$.

Magnetization equations $\to$ a **transcendental equation**:

$$
\left\{\begin{aligned} M(T)&=N_AJg_J\mu_BB_J(x),\\ M(T)&=\frac{k_BT}{\gamma Jg_J\mu_B}x-\frac{B_{\rm ext}}{\gamma}. \end{aligned}\right.
$$

![Figure 4](/posts/solid-magnetism-guide/fig_4.png)

*Labels: 铁磁居里温度 = ferromagnetic Curie temperature, 自发磁化 = spontaneous magnetization, 斜率 = slope.*

For larger $T$, paramagnetism:

$$
\chi=\frac{N_A\mu_0\mu_J^2/3k}{T-T_c},
$$

valid at high temperature, where the intersection is close to the origin and the linear approximation can be used. But it cannot distinguish $T_c$ & $\theta$.

Classical electromagnetism cannot explain $\gamma$! The field of a neighboring moment is $\sim\dfrac{\mu_B}{a^3}\sim10^3\,$Gs; the experimental molecular-field coefficient

$$
\gamma=\frac{3k_BT_c}{N_AJ(J+1)(g_J\mu_B)^2}
$$

corresponds to a field of $\sim10^3\,$T. The classical electromagnetic interaction is far too weak!

## Heisenberg Exchange Field

Heisenberg exchange field $\leftarrow$ exchange interaction of identical particles; the Heisenberg Model, or **localized-electron model**. Express the interaction energy with $\vec S_i\cdot\vec S_j$:

$$
U=-2J_e\vec S_i\cdot\vec S_j=\begin{cases}-J_e\hbar^2, & \uparrow\uparrow\\ \ \ J_e\hbar^2, & \uparrow\downarrow\end{cases}
$$

If $\uparrow\uparrow$ is stable, $J_e>0$: ferromagnetic ground state; if $\uparrow\downarrow$ is stable, this is the **bonding state**, with $J_e<0$.

For magnetic ions on 2 lattice sites, there are several sources of moments. The exchange energy should be

$$
U=-2J_e\sum_{i,j}\vec S_{1i}\cdot\vec S_{2j}=-2J_e\Big(\sum_i\vec S_{1i}\Big)\cdot\Big(\sum_j\vec S_{2j}\Big),
$$

The first step assumes the same exchange integral for all electrons (far enough apart); the second step assumes Hund coupling.

Ferromagnet $\to$ nearest neighbors:

$$
U_{\rm ex}=-2J_e\vec S_0\cdot\sum_{i=1}^z\vec S_i=-\Big(\frac{2J_e\hbar^2}{g_s^2\mu_B^2}\sum_{i=1}^z\vec\mu_i\Big)\cdot\vec\mu_0 ,
$$

$z$: coordination number (electron moments only). The bracket is the internal field $=\gamma\vec M$. Hence

$$
\gamma\vec M=\frac{2J_e\hbar^2}{g_s^2\mu_B^2}\sum_{i=1}^z\vec\mu_i=\frac{2J_e\hbar^2}{g_s^2\mu_B^2}z\bar{\vec\mu},\qquad \gamma\vec M=\gamma N_A\bar{\vec\mu}\ (\text{molar moment})
$$

$$
\Rightarrow\quad \gamma=\frac{2zJ_e\hbar^2}{N_A(g_s\mu_B)^2}.
$$

Comparing with the phenomenological $+$ experimental $\gamma=\dfrac{3k_BT_c}{N_AJ(J+1)(g_J\mu_B)^2}$, and taking $J=S$:

> **[Heisenberg exchange and the Curie temperature]**
> 
> $$k_BT_c=\frac23z\,[S(S+1)]\,J_e\hbar^2$$
>
> is reasonable! $T_c\sim1000\,$K, $k_BT_c\sim0.086\,$eV, $J_e\hbar^2\sim0.1\,$eV.
>

The essence of the exchange interaction: Pauli Principle $\to$ different spins $\to$ different spatial wave functions $\to$ different Coulomb interaction. What is the fundamental reason for $J_e>0$ vs. $J_e<0$?

## Hysteresis ($T< T_c$)

![Figure 5](/posts/solid-magnetism-guide/fig_5.png)

*Labels: 加反向场达到 = apply a reverse field reaching, 后 = after, 有跳变 = jumps, 无初始磁化 = no initial magnetization.*

There are two stable solutions $E'$ and $E$; suppose $E$ is higher in energy than $E'$.

But Weiss's theory of the coercive field is wrong: at low temperature $B_c/\gamma=M(0)$, $B_c=\gamma M(0)$, which is $10^4\sim10^5$ times larger than the actual coercive field.

## Why it fails?

Two reasons: magnetic anisotropy and magnetic domains.

**Magnetic anisotropy** $\leftarrow$ the exchange energy is anisotropic: there are easy axes of magnetization.

![Figure 6](/posts/solid-magnetism-guide/fig_6.png)

Weiss theory assumes a very weak barrier between the states, so nothing changes before the critical point; but Weiss theory is isotropic and has no barrier.

Reversal: easy $\to$ hard $\to$ easy axis, so there is a barrier ($\ll$ molecular field), and hence a reasonable coercivity. (This process is reversible!)

**Magnetic domains.** Each region is magnetized along its own easy axis.

![Figure 7](/posts/solid-magnetism-guide/fig_7.png)

*Labels: 过渡区 = transition region, 畴壁：磁化方向逐渐变化， = domain wall: the magnetization direction changes gradually, 降低畴壁能量 = lowers the domain-wall energy, 厚度 = thickness.*

The fundamental reason: the magnetostatic energy of the spontaneous magnetization,

$$
w_m=\frac{B^2}{2\mu_0},\qquad W=\frac1{2\mu_0}\int B^2\,\mathrm dV\ \longrightarrow\ \text{2 opposite domains, }W\text{ is halved}.
$$

Domain size $\to$ set by the balance between the Bloch wall energy, the elastic strain energy and the magnetostatic energy. Under an applied field the domains merge (irreversibly). In large samples, domain-wall motion $\to$ further lowers the coercive field.

So far we have explained how domains and magnetic anisotropy correct Weiss theory, and thereby the hysteresis effect; and how Heisenberg corrects the strength of the molecular field.

## 6　Ferromagnetic Spin Waves

Problems remain: 1⃝ $\theta>T_c$ cannot be explained within Weiss mean-field theory; 2⃝ the low-temperature magnetization.

## The Problem of Low-Temperature Magnetization

E.g. $N$ Spin-$\tfrac12$:

$$
M(T)=N_AJg_J\mu_BB_J(x)=N_A\mu_B\tanh x,\qquad x=\frac{Jg_J\mu_B}{k_BT}B\ \overset{B_{\rm ext}=0}{=\!=}\ \frac{Jg_J\mu_B\gamma M(T)}{k_BT}.
$$

Hence, under the low-temperature condition $x\gg1$,

$$
\frac{M(T)}{M(0)}=\frac{e^x-e^{-x}}{e^x+e^{-x}}\approx1-2e^{-2x},\qquad \frac{\Delta M}{M(0)}\approx2e^{-2x}\propto e^{-\frac bT},
$$

$M(T)$ approaches $\to M(0)$ exponentially. Experiment gives the **Bloch $T^{3/2}$ law** (Bloch $T^{3/2}$ law): $\dfrac{\Delta M}{M(0)}=AT^{3/2}$. The reason is that mean-field theory has only single-particle excitations and no low-energy many-body excitations.

![Figure 8](/posts/solid-magnetism-guide/fig_8.png)

*Labels: 饱和磁化 = saturation magnetization, 这附近的行为 = behavior near here.*

## Critical Exponents of Mean-Field Theory

Critical behavior at the critical point $T_c$, again for the $N$-Spin $\tfrac12$ System.

![Figure 9](/posts/solid-magnetism-guide/fig_9.png)

*Labels: 这附近的行为 = behavior near here.*

Near $T_c$, $\tanh x\approx x-\dfrac{x^3}3$, hence

$$
\left\{\begin{aligned} M(T)&=M(0)\tanh x\approx M(0)\Big(x-\frac{x^3}3\Big),\qquad M(0)=N\mu_B\ (\text{saturation}),\\ x&=\frac{\mu_B}{k_BT}B\ \overset{B_{\rm ext}=0}{=\!=}\ \frac{M(T)}{M(0)}\frac{T_c}{T}. \end{aligned}\right.
$$

Combining them gives the magnetization without external field:

$$
\frac{M(T)}{M(0)}=\Big[\frac{M(T)}{M(0)}\frac{T_c}T\Big]-\frac13\Big[\frac{M(T)}{M(0)}\frac{T_c}T\Big]^3,\qquad \Big[\frac{M(T)}{M(0)}\Big]^2\approx3\Big(\frac T{T_c}\Big)^3\Big(\frac{T_c}T-1\Big),
$$

> **[Mean-field critical exponents]**
>
> $M(T)\propto(T_c-T)^{1/2}$, $\beta=\tfrac12$; but experimentally $\beta_{\text{ferro}}\approx0.33$.
>
> From high temperature $\to T_c$: $\chi=\dfrac{C}{T-T_c}\propto\dfrac1{(T-T_c)^\alpha}$, Weiss mean field gives $\alpha=1$, experiment $\alpha=1.33$; and for $T\gg T_c$ it is $\chi=\dfrac{C}{T-\theta}$, $\theta\neq T_c$.

**The fundamental reason: fluctuations are neglected!**

## Low-Energy Collective Excitations: Ferromagnetic Spin Waves

The system can fluctuate into low-energy excited states.

![Figure 10](/posts/solid-magnetism-guide/fig_10.png)

*Labels: 分布 = distribution.*

**1D Heisenberg Model.** The Heisenberg exchange energy from before (n.n.):

$$
H_{\rm ex}=-2J\sum_{l=1}^N\vec S_l\cdot\vec S_{l+1}=-J\sum_l\vec S_l\cdot(\vec S_{l-1}+\vec S_{l+1}).
$$

Treat $\vec S_l$ as classical vectors, $\vec S_l\cdot\vec S_{l+1}=S^2\hbar^2$ (all aligned the same way); the total energy is $U_0=-2NJS^2\hbar^2$ ($2N$ pairs).

- Ground state: $\uparrow\uparrow\uparrow\uparrow\cdots\uparrow\uparrow$;

- First excited state: $\uparrow\uparrow\uparrow\downarrow\cdots\uparrow\uparrow$? $\Delta E=8JS^2\hbar^2$ (2 pairs change, $2S^2\hbar^2\times2$).

- What about (treating it classically)  ? Each nearest-neighbor pair only adds a little, and in the end it is much lower than $8JS^2\hbar^2$.

## Dispersion of Spin Wave

$$
\frac{\mathrm d\vec S_l}{\mathrm dt}=\frac i\hbar J\sum_{l'}\big[\vec S_l,\ \vec S_{l'}\cdot(\vec S_{l'-1}+\vec S_{l'+1})\big],
$$

Different indices commute, and identical components commute. Using the commutation relations and writing it in components:

$$
\begin{aligned} \frac{\mathrm dS_l^x}{\mathrm dt}&=\frac i\hbar J\sum_{l'}\Big\{\big[S_l^x,\ S_{l'}^y(S_{l'-1}^y+S_{l'+1}^y)\big]+\big[S_l^x,\ S_{l'}^z(S_{l'-1}^z+S_{l'+1}^z)\big]\Big\}\\ &=2J\big[S_l^y(S_{l-1}^z+S_{l+1}^z)-S_l^z(S_{l-1}^y+S_{l+1}^y)\big], \end{aligned}
$$

and cyclic permutations of $(x,y,z)$.

Nonlinear $\longrightarrow$ consider low temperature (linearize): $S^x,S^y\ll S^z$, approximate $S^z\approx\hbar S$.

$$
\left\{\begin{aligned} \frac{\mathrm dS_l^x}{\mathrm dt}&=2J\hbar S\,(2S_l^y-S_{l-1}^y-S_{l+1}^y),\\ \frac{\mathrm dS_l^y}{\mathrm dt}&=-2J\hbar S\,(2S_l^x-S_{l-1}^x-S_{l+1}^x),\\ \frac{\mathrm dS_l^z}{\mathrm dt}&=0 . \end{aligned}\right.
$$

Take the spin-wave solution $S_l^z=S$, $S_l^x=u\,e^{i(qla-\omega t)}$, $S_l^y=v\,e^{i(qla-\omega t)}$ and substitute into the equations:

$$
-i\omega u=2J\hbar S(2-e^{-iqa}-e^{iqa})v=4J\hbar S(1-\cos qa)v,\qquad -i\omega v=-4J\hbar S(1-\cos qa)u .
$$

Nonzero solution $\to$ $\begin{vmatrix} i\omega & 4J\hbar S(1-\cos qa)\\ -4J\hbar S(1-\cos qa) & i\omega\end{vmatrix}=0$.

> **[Dispersion Equ.]**
> 
> $$\omega(q)=4J\hbar S(1-\cos qa).$$
>

The $\omega(q)$ wave $\to$ equivalent to a **magnon**, with spin-wave quantum $\hbar\omega(q)$. We find that only at $q=\pi/a$ is $\hbar\omega(q)=8J\hbar^2S$, the same as $\uparrow\uparrow\downarrow\uparrow\uparrow\cdots$; so for $q\in1$BZ, a generic $q$ has lower energy. $q$ takes discrete values (finite/periodic boundary). Using BE statistics: $\langle n(q)\rangle=\dfrac1{e^{\hbar\omega(q)/kT}-1}$.

![Figure 11](/posts/solid-magnetism-guide/fig_11.png)

**Spectral density**:

$$
\rho(\omega)=\frac1{(2\pi)^3}\int\frac{\mathrm dS_\omega}{|\nabla_q\omega(\vec q)|}=\frac1{4\pi^2}\Big(\frac1{2J\hbar Sa^2}\Big)^{3/2}\omega^{1/2}.
$$

Hence $\bar E=\int_0^\infty\hbar\omega\,\rho(\omega)\langle n(\omega)\rangle\mathrm d\omega=AT^{5/2}$, and the specific heat $C_V=\dfrac{\partial\bar E}{\partial T}\propto T^{3/2}$.

Now consider the magnetization:

$$
\sum_q\langle n(\vec q)\rangle=\frac1{4\pi^2}\Big(\frac1{2J\hbar Sa^2}\Big)^{3/2}\int_0^\infty\frac{\omega^{1/2}}{e^{\hbar\omega/kT}-1}\mathrm d\omega =\frac1{4\pi^2}\Big(\frac{kT}{2J\hbar^2Sa^2}\Big)^{3/2}\int_0^\infty\frac{\sqrt x\,\mathrm dx}{e^x-1}\propto T^{3/2},
$$

$$
\frac{\Delta M}{M(0)}=\frac{\sum_q\langle n(q)\rangle}{NS}\propto T^{3/2},
$$

which satisfies the Bloch $3/2$ law.

## 7　Localized Moments $\to$ Itinerant Moments

Heisenberg localized moments $\to$ explain the molecular field (and its strength); $\to$ (spin waves, low-energy excitations) explain the critical phenomena.

When it fails? The saturation moment should be $Jg_J\mu_B$, i.e. $2S\mu_B$ for a ferromagnet, but experiment disagrees!

Localized electrons $\longrightarrow$ **itinerant band electrons** (3d electrons roam just like the 4s valence electrons): the origin of ferromagnetism.

**Exchange splitting: the $\uparrow$ and $\downarrow$ subbands split**, similar to the free electron gas.

![Figure 12](/posts/solid-magnetism-guide/fig_12.png)

Net moment $\propto$ the DOS near the Fermi surface:

$$
M=N(E_F^0)\mu_B^2(B+\gamma M)
$$

(the earlier paramagnetism did not include the molecular field; MF approximation for the interaction). Solving,

$$
M=\frac{\mu_B^2N(E_F^0)}{1-\gamma\mu_B^2N(E_F^0)}B,\qquad \chi=\frac{\mu_0M}{B}=\frac{\chi_P^0}{1-\gamma\mu_B^2N(E_F^0)},
$$

$\chi_P^0$: the Pauli paramagnetism of the free electron gas.

$\gamma$ is related to the Coulomb interaction between electrons, $U=2\gamma\mu_B^2$:

> **[Stoner criterion]**
> 
> $$\chi=S\chi_P^0,\qquad S=\frac1{1-\frac12UN(E_F^0)}\quad\text{(Stoner factor)}.$$
>
> When $1-\frac12UN(E_F^0)=0$ (Stoner criterion), paramagnetism no longer holds $\to$ ferromagnetic state.
>

So far we have only used the molecular field to correct Pauli paramagnetism (Pauli paramagnetism because the electrons are itinerant).

![Figure 13](/posts/solid-magnetism-guide/fig_13.png)

*Labels: 带：宽带 = band: wide band, 和 = and, 较小 = relatively small, 顺磁相稳定 = paramagnetic phase stable, 带：窄带 = band: narrow band, 较大 = relatively large, 铁磁性稳定 = ferromagnetism stable.*

Ferromagnetic Model of localized moments: at $T=0$, $\uparrow\uparrow\uparrow\cdots\uparrow$ all aligned the same way. The delocalized d and s orbitals overlap and the spontaneous magnetization decreases (s band: small $N(E_F)$ and $U$ $\to$ paramagnetism is more stable); the moment can be computed with a band Model.

## 8　Spin Transport

Compared with charge transport, spin transport $\sim$ nm (the spin is unchanged over this range).

## 1⃝ Electron Tunneling Conductance

![Figure 14](/posts/solid-magnetism-guide/fig_14.png)

*Labels: 金属隧道结 = metal tunnel junction, 相当于势垒 = acts as a potential barrier.*

Tunneling probability

$$
T(E)=\frac{16E(\phi-E)}{\phi^2}\exp\Big(-\frac{2d}\hbar\sqrt{2m(\phi-E)}\Big).
$$

Apply a bias: the Fermi energies shift relative to each other. Total current

![Figure 15](/posts/solid-magnetism-guide/fig_15.png)

$$
\begin{aligned} I(V)&=(-e)\int N_1(E)f(E)N_2(E-eV)[1-f(E-eV)]T(E)\,\mathrm dE\\ &\quad-(-e)\int N_2(E-eV)f(E-eV)N_1(E)[1-f(E)]T(E)\,\mathrm dE\\ &=(-e)\int N_1(E)N_2(E-eV)\,[f(E)-f(E-eV)]\,T(E)\,\mathrm dE , \end{aligned}
$$

$N(E)$: DOS, $f(E)$: FD distribution. At low bias $eV\ll E_F$, $f(E)-f(E-eV)\approx\Big(\dfrac{\partial f}{\partial E}\Big)eV$, $-\dfrac{\partial f}{\partial E}\approx\delta(E-E_F)$. Hence

$$
I(V)=T(E_F)N_1(E_F)N_2(E_F)e^2V ,
$$

At low bias it obeys Ohm's law, and the tunneling current is spin-independent.

## 2⃝ Spin Polarization (Not $50\%\uparrow$, $50\%\downarrow$)

So far we considered normal metals. If we take ferromagnetic metals instead, the electron bands split.

![Figure 16](/posts/solid-magnetism-guide/fig_16.png)

*Labels: 带 = band.*

> **[Spin polarization]**
> 
> $$P=\frac{N_\uparrow(E_F)-N_\downarrow(E_F)}{N_\uparrow(E_F)+N_\downarrow(E_F)}.$$
>

Different $E_F$ gives different $P$, as in the figure. So the electrons have a certain polarization: $P(\mathrm{Fe})=40\%$, $P(\mathrm{Co})=34\%$, $P(\mathrm{Ni})=11\%$.

Because the 3d and 4s bands overlap, the s electrons can be polarized, and the s electrons can mediate an exchange interaction between the d electrons. Magnetic tunnel junctions.

## 3⃝ Spin-Dependent Tunneling Conductance

When the insulating layer thickness $d\ll$ the spin diffusion length, tunneling must also take the Pauli principle into account.

![Figure 17](/posts/solid-magnetism-guide/fig_17.png)

*Labels: 这样，之前电流的计算还应考虑： = so the earlier current calculation must also take into account:, 不同自旋分开算 = count different spins separately, 两侧金属磁化状态 = magnetization states of the metals on both sides.*

Low bias $eV\ll E_F$:

$$
\begin{aligned} I_P&=T(E_F)\big[N_{1\uparrow}(E_F)N_{2\uparrow}(E_F)+N_{1\downarrow}(E_F)N_{2\downarrow}(E_F)\big]e^2V,\\ I_A&=T(E_F)\big[N_{1\uparrow}(E_F)N_{2\downarrow}(E_F)+N_{1\downarrow}(E_F)N_{2\uparrow}(E_F)\big]e^2V . \end{aligned}
$$

Corresponding resistances:

$$
\begin{aligned} &\text{parallel magnetization}\quad &R_P&=\frac V{I_P}=\Big\{T(E_F)\big[N_{1\uparrow}N_{2\uparrow}+N_{1\downarrow}N_{2\downarrow}\big]e^2\Big\}^{-1},\\ &\text{antiparallel magnetization}\quad &R_A&=\frac V{I_A}=\Big\{T(E_F)\big[N_{1\uparrow}N_{2\downarrow}+N_{1\downarrow}N_{2\uparrow}\big]e^2\Big\}^{-1} \end{aligned}
$$

(all $N$ evaluated at $E_F$). We have $R_P< R_A$: for antiparallel magnetization, majority occupied states $\to$ minority empty states.

> **[Tunnel magnetoresistance (TMR)]**
> 
> $$\mathrm{TMR}=\frac{R_A-R_P}{R_P}=\frac{2P_1P_2}{1-P_1P_2},$$
>
> the relative change of the resistance compared with before the DOS deviation.
>

## 4⃝ Spin Valve

Place magnetic materials with different coercivities (high, low) on the two sides of a magnetic tunnel junction:

1.  Strong field $\to$ parallel magnetization, $R_P$; $\downarrow$ the resistance increases

2.  Weak reverse field $\to$ the low-$H_c$ material reverses its magnetization, $R_A$; $\downarrow$ the resistance decreases

3.  Strong reverse field $\to$ parallel magnetization, $R_P$.

Magnetically sensitive devices, e.g. read heads for magnetic recording.
