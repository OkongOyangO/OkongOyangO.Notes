---
title: "🤭Cold Atom Physics Note (5) | Bose-Hubbard Model"
date: 2021-12-14T15:07:02+08:00
draft: false
math: true
tags: ["Cold Atoms", "AMO Physics", "Condensed Matter", "Handwritten Notes"]
categories: ["Physics Notes"]
---

Still (barely) keeping up the updates of my notes from Hui Zhai's Cold Atom Physics course. This update is part five of the notes: the Bose-Hubbard Model, from the family of Hubbard models.

<!--more-->

In the Hubbard Model, depending on the on-site repulsion U, the hopping intensity J & the chemical potential $\mu$, one gets a rich variety of exotic quantum phases unlike classical phases, such as the Mott Insulator (MI) state, the Superfluidity (SF) state, Antiferromagnetic spin order (AFM), etc.

This chapter mainly covers: the Hamiltonian of the Bose-Hubbard Model (BHM), the Mott Insulator (MI) and Superfluidity (SF) states in the two limits, the phase diagram of the BHM, and the critical properties of the system near the Quantum Critical Point (QCP).

With finals approaching I no longer dare to doze off in class, so there are fewer and fewer gaps in my notes. Keep it up!

The first four parts are here～

Friends interested in discussing, or **any experts willing to take me under their wing**, please don't hesitate to enlighten me!!!

[Cold Atom Physics Note (1) | Single-Atom Spectra & the Two-Body Problem]({{< relref "/posts/Cold-Atom-Note-1.md" >}})

[Cold Atom Physics Note (2) | Interacting Boson Systems]({{< relref "/posts/Cold-Atom-Note-2.md" >}})

[Cold Atom Physics Note (3) | Interacting Fermion Systems]({{< relref "/posts/Cold-Atom-Note-3.md" >}})

[Cold Atom Physics Note (4) | Optical Lattices and Topological Insulators]({{< relref "/posts/Cold-Atom-Note-4.md" >}})

**Handwritten original (PDF):** [coldatom_05_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/coldatom_05/coldatom_05_handwritten.pdf)

**LaTeX typeset version (PDF):** [coldatom_05_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/coldatom_05/coldatom_05_latex.pdf)

> Originally published on Zhihu (in Chinese): <https://zhuanlan.zhihu.com/p/445129992>

---

## 1　Hubbard Model (Chap. 8)

The **Hubbard model** comes in two kinds, Bose and Fermi. So far we have not considered interaction (QP):

$$
\text{Bose:}\ H=-J\sum_{\langle i,j\rangle}\hat b_i^\dagger\hat b_j,\qquad \text{Fermi:}\ H=-J\sum_{\langle i,j\rangle}\hat c_i^\dagger\hat c_j
$$

(Take localized Wannier functions to shun long-range hopping.) Meanwhile the interaction satisfies $U\ll E_g$, so it does not significantly excite particles into other bands (a single band model can be considered).

> **[Bose / Fermi Hubbard model]**
> 
> $$\text{Bose:}\ H=-J\sum_{\langle i,j\rangle}\hat b_i^\dagger\hat b_j+\frac U2\sum_i\hat n_i(\hat n_i-1)-\mu\sum_i\hat n_i$$
> 
> $$\text{Fermi:}\ H=-J\sum_{\langle i,j\rangle,\sigma}\hat c_{i\sigma}^\dagger\hat c_{j\sigma}+U\sum_i n_{i\uparrow}n_{i\downarrow}-\mu\sum_{i\sigma}n_{i\sigma}$$
>
> The interaction terms are all onsite.
>

**BHM: 3 energy scales $\Rightarrow$ 2 parameters.** $U>0$:

![Figure 1](/posts/cold-atom-note-5/fig_1.png)

The ground state differs in the two limits:

1.  No interaction ($U\to0$): BEC in quasi-momentum $=0$,

$$
\hat b_{k=0}^\dagger=\frac1{\sqrt{N_s}}\sum_i\hat b_i^\dagger\,\big(e^{ikR_i}=1\big),\qquad (\hat b_{k=0}^\dagger)^N|0\rangle\ \text{: BEC}.
$$

The low-energy dispersion is quadratic.

2.  Some interaction ($U>0$): at low energy the dispersion becomes linear, $\Delta\approx\dfrac{\hbar^2}{m\xi^2}$, where $\xi$ is the **healing length**, and the crossover is at $k\sim1/\xi$.

3.  $J=0$, interaction dominated:

$$
H=\sum_i\Big(\frac U2n_i(n_i-1)-\mu n_i\Big)=\frac U2\sum_i\Big(n_i^2-2\Big(\frac\mu U+\frac12\Big)n_i\Big)
         =\sum_i\frac U2\Big(n_i-\Big(\frac\mu U+\frac12\Big)\Big)^2+\text{const}.
$$

$n_i$ takes the integer closest to $\frac\mu U+\frac12$: $n_i=[\mu/U]+1$.

![Figure 2](/posts/cold-atom-note-5/fig_2.png)

*Labels: 二次型 = quadratic, 线性 = linear.*

## 2　Bose-Hubbard Model (2021-12-06)

$$
\hat H=-J\sum_{\langle i,j\rangle}\hat b_i^\dagger\hat b_j+\frac U2\sum_in_i(n_i-1)-\mu\sum_in_i\qquad\text{(the }\mu\text{ term controls the particle number)}.
$$

Three quantities $J,U,\mu$ $\to$ 2 parameters.

## 2.1　The 1st Limit ($U\to0$)

Single-particle ground state: zero momentum. All particles occupy this state:

$$
\frac1{\sqrt{N!}}\Big(\frac1{\sqrt{N_s}}\sum_i\hat b_i^\dagger\Big)^N|0\rangle .
$$

**Example 1** 3-site, 2 boson

$$
\frac1{\sqrt{2!}}\Big(\frac{\hat b_1^\dagger+\hat b_2^\dagger+\hat b_3^\dagger}{\sqrt3}\Big)^2|0\rangle,
$$

All kinds of occupations $\hat b_i^\dagger\hat b_j^\dagger$ appear:

![Figure 3](/posts/cold-atom-note-5/fig_3.png)

Look at the occupation numbers on different sites:

$$
P[n_i]\ \xrightarrow{N\to\infty}\ \text{Poisson distribution}\ \ e^{-\bar n}\frac{\bar n^{n_i}}{n_i!}.
$$

1.  $\langle\delta n_i^2\rangle\sim\bar n$: **particle number fluctuation**. (Review: **phase coherence**; phase and particle number are conjugate.)

2.  **Off-diagonal long-range order (ODLRO)**: $\langle\hat b_i^\dagger\hat b_j\rangle\to$ there exists such an eigenvalue $C$, and it does not tend to 0 as $N\to\infty$.

3.  Spectrum (gapless):

$$
H=\sum_k-2J(\cos k_x+\cdots)\,\hat b_k^\dagger\hat b_k ,
$$

Expanded around 0 it is still quadratic; this is the single-particle state.

With some interaction, a region of linear dispersion appears; away from the low-energy states, it goes back to quadratic (see (2) in the figure above).

- $\xi$: healing length; $\xi$ is related to both the interaction and the BEC. Without them there is no linear dispersion and no superfluidity.

- One can define $\xi$ & $\Delta$: characteristic length & energy (here there is some $U$, with $U\to0$).

## 2.2　The 2nd Limit ($J\to0$)

All sites now decouple, so drop the site index: $H=\frac U2n(n-1)-\mu n$. It is quadratic; complete the square:

$$
H=\frac U2\Big[n-\Big(\frac\mu U+\frac12\Big)\Big]^2+\text{const}.
$$

Minimizing $H$: $n=[\mu/U]+1$ (taking into account that $n$ must physically be an integer). Then

$$
{}|\psi\rangle=\prod_i(\hat b_i^\dagger)^{n_i}|0\rangle .
$$

For these 2 wave functions, when $J\to0$:

1.  no particle \# fluctuation, no phase coherence between different sites;

2.  no ODLRO, i.e. $\langle\hat b_i^\dagger\hat b_j\rangle\to0$: because every site has a determined particle \#, so $\hat b_i|\cdot\rangle$ and $\hat b_j|\cdot\rangle$ are orthogonal.

The discussion above is for $J=0$. If $J\ne0$, $|\psi\rangle=\prod_i(\hat b_i^\dagger)^{n_i}|0\rangle+(\cdots)$, and then

![Figure 4](/posts/cold-atom-note-5/fig_4.png)

*Labels: 展宽 = broadening, 对应特征长度 = corresponds to a characteristic length.*

## 2.3　Excitation Spectrum

Similarly, let's discuss the excitation spectrum: particle excitation / hole excitation (adding / removing a particle; Review: Fermi BCS).

**Particle excitation** ($n_0\to n_0+1$):

$$
\Delta E=\Big[\frac U2(n_0+1)n_0-\mu(n_0+1)\Big]-\big(n_0+1\to n_0\big)=Un_0-\mu=U\Big(n_0-\frac\mu U\Big)>0,
$$

since $n_0=[\mu/U]+1$.

**Hole excitation** (likewise):

$$
\Delta E=\mu+U-Un_0=U\Big[\frac\mu U+1-n_0\Big]>0
$$

(the $n_0$ state is indeed the ground state).

![Figure 5](/posts/cold-atom-note-5/fig_5.png)

*Labels: 实线： = solid line:, 虚线： = dashed line:, 主导 = dominated.*

Integer points: since $H=\frac U2\big[n-(\frac\mu U+\frac12)\big]^2$, near points where $\frac\mu U+\frac12$ is a half-integer, $n=\frac\mu U+1$ and $n=\frac\mu U$ are degenerate (the gap closes).

## 3　Quantum Phase Transitions

**Quantum phase transition** (Review: Haldane model).

1.  **Temperature.** Ground state ($T=0$), driven by other parameters; compare with a thermal phase transition ($T$-driven, finite $T$).

2.  **Phase.** Discussed in the thermodynamic limit $N\to\infty$, $V\to\infty$ ($n$ fixed); only then does a singularity appear. Defined by some "universal quantity", e.g. an order parameter, e.g. a topological invariant.

3.  **Quantum critical point (QCP).**

**Q: By the third law of thermodynamics, $T=0$ K cannot be reached, so why define things at $T=0$ K?** A: Because a QCP exists only at $T=0$ K.

![Figure 6](/posts/cold-atom-note-5/fig_6.png)

*Labels: 填满能带导致 = due to filled bands, 相互作用导致 = due to interactions.*

We find that both the superfluid and the Mott insulator sides have a length scale $\xi_\pm$ and an energy scale $\Delta_\pm$:

![Figure 7](/posts/cold-atom-note-5/fig_7.png)

Approaching the QCP, we find that the energy scale $\to0$ and the length scale $\to\infty$ (although $\Delta_\pm$ and $\xi_\pm$ have different physical meanings).

> **[Critical exponents]**
>
> More importantly, near $g_c$ we have
> 
> $$\Delta_\pm\sim|g-g_c|^{z\nu},\qquad \xi_\pm^{-1}\sim|g-g_c|^{\nu},$$
>
> $\nu$ and $z$ are the **critical exponents**. Usually $z=2$ or $z=1$. Specifically, the coefficients in front of $\Delta_\pm$, $\alpha_\pm$, may differ, but the index $\nu$ is the same.
>

For $z=2$, $\Delta\sim1/\xi^2$: non-relativistic; $z=1$: the relativistic case.

**Q: Why do critical exponents not care about details, i.e. why is there universality?** As $g\to g_c$, $\xi\to\infty$; the characteristic length now sets the "smallest" observable range, so microscopic details (e.g. the lattice shape) no longer matter.

The existence of the QCP enforces a divergent characteristic length. At finite temperature the low-energy physics can be universal, and this feature is captured by only a few parameters.

![Figure 8](/posts/cold-atom-note-5/fig_8.png)

*Labels: 控制 = controlled by.*

Quantum critical regime: universality appears in the low energy physics; there is no theory determined by an energy scale like $\Delta_\pm$, but an entirely new low-E theory, e.g. with no energy scale, e.g. invariant under scale transformations...

**Review.** Scattering phase shift $\delta_l$: few-body low-E physics universality; QCP: many-body low-E physics universality.

## 4　The Two Phases of the Bose-Hubbard Model (2021-12-08)

![Figure 9](/posts/cold-atom-note-5/fig_9.png)

## 4.1　$J\to0$: Mott Insulator

$n_0$: the number of bosons on each site in the GS.

![Figure 10](/posts/cold-atom-note-5/fig_10.png)

*Labels: 虚线： = dashed line:, 实线： = solid line:.*

$$
\text{particle:}\ \Delta E=Un_0-\mu\ge0,\qquad \text{hole:}\ \Delta E=\mu+U-Un_0\ge0 .
$$

These are the results for $J=0$. If $J\to0$ (small but nonzero), the new particle can hop. Hopping lowers the energy; this can be attributed to the off-diagonal terms it generates and understood with degenerate perturbation theory:

$$
\begin{pmatrix}0&1\\1&0\end{pmatrix}\ \to\ \begin{pmatrix}1&\\&-1\end{pmatrix}.
$$

The particle excitation then becomes (with nonzero $J$):

$$
\Delta E=Un_0-\mu-J(n_0+1).
$$

The $n_0+1$ comes from $\hat b^\dagger|n\rangle=\sqrt{n+1}\,|n+1\rangle$, $\hat b|n\rangle=\sqrt n\,|n-1\rangle$ (**boson enhancement factor**). One hop:

$$
\hat b_{i+1}^\dagger\hat b_i\,|\dots,\underbrace{n_0+1}_{(i)},\underbrace{n_0}_{(i+1)},\dots\rangle\ \to\ \text{yield}\ \sqrt{n_0+1}\times\sqrt{n_0+1}.
$$

Likewise, for the hole excitation:

$$
\Delta E=\mu+U-Un_0-Jn_0 .
$$

As soon as either the particle or the hole excitation energy reaches 0, the charge gap $\to0$.

## 4.2　Phase Diagram

![Figure 11](/posts/cold-atom-note-5/fig_11.png)

*Labels: 尖端： = tip:, 纵轴整数点： = integer points on the vertical axis:, 本身 = itself.*

The higher up, the larger $n_0$, and the smaller the value of $J$ needed to drive the gap $\to0$. The horizontal axis is $J/U$, the reverse of the earlier $U/J$.

## 4.3　Mean-Field Theory

The above was perturbation theory around the MI state; one can also start from the SF state and use MF theory. **Mean field theory**:

$$
\begin{aligned}
-J\hat b_i^\dagger\hat b_j&=-J\langle\hat b_i^\dagger\rangle\hat b_j-J\hat b_i^\dagger\langle\hat b_j\rangle+\big(\underbrace{-J\hat b_i^\dagger\hat b_j+J\langle\hat b_i^\dagger\rangle\hat b_j+J\hat b_i^\dagger\langle\hat b_j\rangle}_{\text{set }\langle\hat b_i^\dagger\hat b_j\rangle\approx\langle\hat b_i^\dagger\rangle\langle\hat b_j\rangle}\big)\\
&\approx-J\langle\hat b_i^\dagger\rangle\hat b_j-J\hat b_i^\dagger\langle\hat b_j\rangle+J\langle\hat b_i^\dagger\rangle\langle\hat b_j\rangle .
\end{aligned}
$$

Introduce the order parameter $\phi=zJ\langle\hat b_i\rangle$ ($z$ is the coordination number); then

> **[Mean-field Hamiltonian]**
> 
> $$H_{\text{MF}}=\sum_i\Big\{-\phi\,\hat b_i^\dagger-\phi^*\hat b_i+\frac U2n_i(n_i-1)-\mu n_i+\frac{|\phi|^2}{zJ}\Big\}.$$
>

$\hat b_i^\dagger\hat b_j$: hopping in real space $\to$ site \# uncertain $\to$ real-space particle \# fluctuation $\to$ phase coherence between different sites.

$\phi=zJ\langle\psi|\hat b_i|\psi\rangle$ reflects the particle \# fluctuation. If $|\psi\rangle=|\dots0\dots1\dots\rangle$ (site $i$, site $j$), then necessarily $\phi=0$, unless there are different possibilities:

$$
\begin{aligned}|\psi\rangle=\ &|\dots0\dots1\dots\rangle\\ +\ &|\dots1\dots1\dots\rangle\\ +\ &|\dots0\dots0\dots\rangle,\end{aligned}
$$

which by itself contains fluctuations between states of different particle number.

**Why MF?** Compare with BCS:

$$
\frac gV\sum_{k,k'}c_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger c_{-k'\downarrow}c_{k'\uparrow}=\frac gV\Big(\sum_kc_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger\Big)\Big(\sum_{k'}c_{-k'\downarrow}c_{k'\uparrow}\Big),
$$

Here the order parameter $\Delta=\langle\psi|\sum_kc_{-k\downarrow}c_{k\uparrow}|\psi\rangle$ reflects the particle \# fluctuation of Cooper pairs in momentum space.

> **[Summary: Particle \# Fluctuation Matters!]**
>
> Because it affects the phase coherence between different sites: $\hat b_i^\dagger\hat b_j$ hopping in real space $\to$ site \# uncertain $\to$ real-space particle \# fluctuation $\to$ phase coherence between different sites.
>
> SF; BCS.
>
> Order parameter; $\phi=zJ\langle\psi|\hat b_i|\psi\rangle$; $\Delta=\langle\psi|\sum_kc_{-k\downarrow}c_{k\uparrow}|\psi\rangle$.
>
> Meaning; particle \# fluctuation in real space; Cooper pair \# fluctuation in momentum space.

As in the MF treatment of BCS, $\Delta$ is obtained from a self-consistent equation (because of the $\langle\cdots\rangle$) $\to$ lead to the gap equation. Similarly, $\phi$ also obeys a self-consistent equation.

## 5　Mean-Field Solution and the Transition Point

$$
H_{\text{MF}}=\sum_i\Big\{-\phi\,\hat b_i^\dagger-\phi^*\hat b_i+\frac U2n_i(n_i-1)-\mu n_i+\frac{|\phi|^2}{zJ}\Big\}
$$

It is not quadratic, so we cannot directly mimic BCS $\to$ diagonalize; it can only be solved numerically $\to$ iteration $\to$ $\phi_i\cong\phi_{i+1}$.

- $\phi=0$: back to the Mott insulator, $H_{\text{MF}}=\sum_i\frac U2n_i(n_i-1)-\mu n_i$;

- $\phi\ne0$: there is particle \# fluctuation.

An SF is first of all a BEC $\to$ macroscopic occupation at $k=0$ (the ground state):

$$
\frac{N_0}N=\frac1N\langle\hat b_{k=0}^\dagger\hat b_{k=0}\rangle,\qquad \hat b_{k=0}^\dagger=\frac1{\sqrt{N_s}}\sum_i\hat b_i^\dagger\quad(N_s\text{: site \#}),
$$

$$
\frac{N_0}N=\frac1{NN_s}\sum_{ij}\langle\hat b_i^\dagger\hat b_j\rangle=\frac{|\phi|^2}n .
$$

![Figure 12](/posts/cold-atom-note-5/fig_12.png)

*Labels: 减少）： = decreases):, 减少 = decreases.*

## 5.1　Finding the Transition Point

Numerically $\to$ find the point where the iteration gives $\phi\to0$. Assume a 2nd order phase transition:

![Figure 13](/posts/cold-atom-note-5/fig_13.png)

2nd order: the order parameter provides a natural small parameter $\to$ perturbation theory.

For small $\phi$, the energy (taking the Mott insulator at $\phi=0$, i.e. $|n_0\rangle$, as the zeroth order and treating $-\phi\hat b_i^\dagger-\phi^*\hat b_i$ as the perturbation) is:

$$
\mathcal E(\phi)=\mathcal E_0-\frac{\langle n_0|\hat b|n_0+1\rangle\langle n_0+1|\hat b^\dagger|n_0\rangle}{E(n_0+1)-E(n_0)}|\phi|^2-\frac{\langle n_0|\hat b^\dagger|n_0-1\rangle\langle n_0-1|\hat b|n_0\rangle}{E(n_0-1)-E(n_0)}|\phi|^2+\frac{|\phi|^2}{zJ}+O(|\phi|^4).
$$

> **[Landau expansion]**
>
> Hence
> 
> $$\mathcal E(\phi)=\mathcal E_0-\Big(\frac{n_0+1}{n_0U-\mu}+\frac{n_0}{\mu+U-Un_0}-\frac1{zJ}\Big)|\phi|^2+b|\phi|^4\equiv\mathcal E_0+a|\phi|^2+b|\phi|^4\qquad(b>0).$$
>

![Figure 14](/posts/cold-atom-note-5/fig_14.png)

**Landau's theory of 2nd order phase transitions.** Transition point:

$$
a=0\iff\frac{n_0+1}{n_0U-\mu}+\frac{n_0}{\mu+U-Un_0}-\frac1{zJ}=0 .
$$

**So the orderless $\to$ ordering transition is determined by the susceptibility of the orderless (MI) state.**

## 5.2　Effective Action and Emergent Lorentz Symmetry

It seems that $\mathcal E(\phi)$ simply sits at $\mathcal E_{\min}$, but near the phase transition point $\phi$ actually fluctuates. So promote $\phi=\text{const}\to\phi=\phi(\vec x,t)$ (a field), and the energy $\mathcal E(\phi)\to$ the action $S[\phi^*,\phi]$:

$$
S[\phi^*,\phi]=\int_0^\beta d\tau\int d^3\mathbf r\,\big[u\,\phi^*\partial_\tau\phi+v|\partial_\tau\phi|^2+w|\nabla\phi|^2-a|\phi|^2+b|\phi|^4+\dots\big].
$$

Requiring the effective action to respect the gauge symmetry ($\phi\to\phi e^{i\theta(\tau)}$, together with $\mu\to\mu+i\partial_\tau\theta$) gives

$$
\frac{\partial a}{\partial\mu}-u=0,\qquad u=\frac{n_0+1}{(n_0U-\mu)^2}-\frac{n_0}{(\mu-U(n_0-1))^2}.
$$

Near the particle-hole symmetric point ($n_0U-\mu=\mu-U(n_0-1)$), $u=0$ and the second-order time-derivative term dominates:

$$
S[\phi^*,\phi]=\int_0^\beta d\tau\int d^3\mathbf r\,\big[v|\partial_\tau\phi|^2+w|\nabla\phi|^2-a|\phi|^2+b|\phi|^4+\dots\big];
$$

Rescale $\tau\to\tau/\sqrt v$, $\mathbf r\to\mathbf r/\sqrt w$:

$$
S[\phi^*,\phi]=\int_0^\beta d\tau\int d^3\mathbf r\,\big[|\partial_\tau\phi|^2+|\nabla\phi|^2-a|\phi|^2+b|\phi|^4+\dots\big],
$$

which has Lorentz symmetry ($z=1$), a higher symmetry than the original non-relativistic Hamiltonian: **emergent Lorentz symmetry**.

**Review: symmetry of state & Hamiltonian.**

- Usually the GS has the same symmetry as $\hat H$; an ES usually has lower symmetry than $\hat H$.

- In many-body systems, the GS can have lower symmetry than $\hat H$: **spontaneous symmetry breaking**;

- But in special cases, the GS has higher symmetry than $\hat H$ $\to$ **emergent symmetry** (when discussing low-E physics in the thermodynamic limit).

In a non-relativistic Bose system (hydrodynamical method) $\to$ there is only the phonon mode (Goldstone mode). Relativistic Bose system: besides the Goldstone mode there is also a **Higgs mode**, which is gapped; that is why large accelerators are used to search for the Higgs particle.

Higgs mechanism $\to$ explains the origin of gauge particle mass; in CMP: massless photon $\to$ massive photon in SC.

![Figure 15](/posts/cold-atom-note-5/fig_15.png)

## References

1.  翟荟. 冷原子物理（课程）. 清华大学高等研究院, 2021 年秋季学期.

2.  Hui Zhai. *Ultracold Atomic Physics*. Cambridge University Press, 2021.
