---
title: "😄Cold Atom Physics Note (2) | Interacting Boson Systems"
date: 2021-12-03T14:35:30+08:00
draft: false
math: true
tags: ["Cold Atoms", "AMO Physics", "Condensed Matter", "Handwritten Notes"]
categories: ["Physics Notes"]
---

Continuing my notes from Prof. Hui Zhai's **Cold Atom Physics** course at the Institute for Advanced Study, Tsinghua University. This installment is the second part of the notes: interacting boson systems.

<!--more-->

This is the first time the course starts a serious study of many-body systems. This chapter mainly covers: Bose-Einstein condensation in nearly independent / interacting boson systems, the description of the many-body density matrix and wave function in a BEC, the Hydrodynamic Theory of low-energy excitations, the Perturbative Approach to the Bogoliubov-de Gennes Hamiltonian for weak interactions (Bogoliubov Theory), and Phase Coherence.

All in all, besides being thoroughly blown away by the lectures, I can't help but sigh that the IAS classrooms are way too sleep-inducing😵‍💫 (not really)

The previous part is linked here～ Friends who want to discuss, or **experts kind enough to point out my mistakes**, please don't hesitate to share your insights!!!

[Cold Atom Physics Note (1) | Single-Atom Spectra & the Two-Body Problem]({{< relref "/posts/Cold-Atom-Note-1.md" >}})

**Handwritten original (PDF):** [coldatom_02_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/coldatom_02/coldatom_02_handwritten.pdf)

**LaTeX typeset version (PDF):** [coldatom_02_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/coldatom_02/coldatom_02_latex.pdf)

> Originally published on Zhihu (in Chinese): <https://zhuanlan.zhihu.com/p/440803750>

---

## 1　Renormalization (Continuing the Divergence Problem from Note 1)

Fourier transforming the real $V(r)$ gives $V(k)$: for $pr\ll1$ it is approximately constant, for $pr\gg1$ it decays.

![Figure 1](/posts/cold-atom-note-2/fig_1.png)

A cut-off energy scale, which doesn't exist in the $\delta$-potential.

**Paradox.** We want to neglect the potential details for $r< r_0$, yet we still need details such as the cut-off energy scale inside $V(r< r_0)$.

**Solution.** Separate out the divergent part:

$$
T_2(E)=\frac{1}{\frac1g-\frac1V\sum_p\frac{1}{E-\frac{\hbar^2p^2}{2\bar m}}}
\longrightarrow
\frac{1}{\Big(\frac1g+\frac1V\sum_p\frac{1}{\frac{\hbar^2p^2}{2\bar m}}\Big)-\frac1V\Big(\sum_p\frac{1}{E-\frac{\hbar^2p^2}{2\bar m}}+\sum_p\frac{1}{\frac{\hbar^2p^2}{2\bar m}}\Big)} .
$$

The second bracket converges:

$$
\frac1V\Big(\sum_p\frac{1}{E-\frac{\hbar^2p^2}{2\bar m}}+\sum_p\frac{1}{\frac{\hbar^2p^2}{2\bar m}}\Big)=\frac{4\pi}{(2\pi)^3}\int_0^\infty p^2dp\Big(\frac{1}{E-\frac{\hbar^2p^2}{2\bar m}}+\frac{1}{\frac{\hbar^2p^2}{2\bar m}}\Big)=-\frac{ikm}{4\pi\hbar^2}.
$$

$$
\Rightarrow\ T_2(E)=\frac{1}{\Big(\frac1g+\frac1V\sum_p\frac{1}{\frac{\hbar^2p^2}{2\bar m}}\Big)+\frac{ikm}{4\pi\hbar^2}}
=\frac{1}{\frac{m}{4\pi\hbar^2}\frac1{a_s}+ik\frac{m}{4\pi\hbar^2}}.
$$

Scattering amplitude $f=-\frac{m}{4\pi\hbar^2}T_2$.

> **[Renormalization]**
>
> then we need
> 
> $$\frac{m}{4\pi\hbar^2a_s}=\frac1g+\frac1V\sum_p\frac{1}{\frac{\hbar^2p^2}{m}} .$$
>
> We give up regarding $g$ as a physical parameter, and take $a_s$ as the physical parameter instead.
>

![Figure 2](/posts/cold-atom-note-2/fig_2.png)

## 2　BEC

2021-10-06

**BE distribution.** The occupation number of state $k$:

$$
n_k=\frac{1}{e^{(\varepsilon_k-\mu)/k_BT}-1}.
$$

**Thermodynamic limit.** $N\to\infty$, $V\to\infty$, $n=N/V$ fixed, $\dfrac{n_k}{N}\to0$: compared with the total particle number, the occupation of each $k$ state always goes $\to0$.

**Chemical potential** $\mu$ is fixed by the total particle number $N$.

![Figure 3](/posts/cold-atom-note-2/fig_3.png)

At $\mu=0$, $n_k=\dfrac{1}{e^{\varepsilon_k/k_BT}-1}$; the denominator can go to 0, so that $n_k\to\infty$, violating the condition $n_k/N\to0$; hence the denominator must be $>0$. We are interested in $T_c$.

**Find $T_c$ such that $\mu(T_c)=0$.** Conservation of total particle number:

$$
\begin{aligned}
N&=\sum_k\frac{1}{e^{\varepsilon_k/k_BT_c}-1}=\frac{4\pi V}{(2\pi)^3}\int\frac{k^2dk}{e^{\hbar^2k^2/2mk_BT_c}-1},\\
\frac1{d^3}\sim n&=\frac{4\pi}{(2\pi)^3}\Big(\frac{\sqrt{2mk_BT_c}}{\hbar}\Big)^3\underbrace{\int\frac{k'^2dk'}{e^{k'^2}-1}}_{C\ \text{ (not divergent in 3d)}} .
\end{aligned}
$$

This gives $T_c\propto n^{2/3}$ (free bosonic gas): $n\nearrow\ T_c\nearrow$.

> **[BEC transition]**
>
> $\mu(T_c)=0$, i.e. when $\lambda_T\sim d$, i.e. when the Bose gas is strongly degenerate.

At this point $N=\int_0^\infty n_kd^3k$ is no longer quasi-continuous near $\vec k=0$!

For $T< T_c$, $\mu(T)$ cannot be $>0$ either, otherwise $n_{k=0}<0$! Hence for $T< T_c$, $\mu(T)=0$:

$$
N=N_0+\sum_k\frac{1}{e^{\varepsilon_k/k_BT}-1},\qquad
\underbrace{\frac NV}_{\text{finite}}=\underbrace{\frac{N_0}{V}}_{\text{finite (in the thermodynamic limit)}}+\frac1{(2\pi)^3}\int_{\vec k\neq0}\frac{d^3k}{e^{\varepsilon_k/k_BT}-1}.
$$

Macro-occupation (macroscopic occupation): taken as the definition of BEC.

## 2.1　Definition of Modes and Occupation Numbers

**Single-particle density matrix**:

$$
\begin{aligned}
\rho(\vec r,\vec r')&=N\sum_sp_s\int d^3r_2\cdots d^3r_N\,\Psi_s^*(\vec r,\vec r_2,\dots)\Psi_s(\vec r',\vec r_2,\dots)\\
&=\langle\hat\Psi^\dagger(\vec r)\hat\Psi(\vec r')\rangle\qquad\text{(2nd quantization)}.
\end{aligned}
$$

Eigenvalue decomposition (diagonalization):

$$
\rho(\vec r,\vec r')=\sum_iN_i\,\phi_i^*(\vec r)\phi_i(\vec r'),\qquad N_i\ \text{occupation number},\ \phi_i\ \text{mode},
$$

This is independent of whether the system is interacting or non-interacting, and thus gives a good definition of mode & occupation number.

> **[Definition of BEC (thermodynamic limit $N\to\infty$)]**
>
> - If for all $i$, $\lim_{N\to\infty}N_i/N=0$: normal mode;
>
> - If for exactly one $i$, $\lim_{N\to\infty}N_i/N\neq0$: **simple BEC**;
>
> - If for more than one $i$, $\lim_{N\to\infty}N_i/N\neq0$: **fragmented BEC**.

Experiment: laser cooling / evaporative cooling; time-of-flight method $\Rightarrow$ momentum distribution.

**Approx.** Remove the contribution of the non-macroscopically occupied states from $\hat\rho$: $\rho(\vec r,\vec r')\simeq N_0\phi_0^*(\vec r)\phi_0(\vec r')$.

**Inverse question.** Given the macroscopic occupation, find the state $\Psi(\vec r_1,\dots,\vec r_N)$.

1.  Simplest: direct product state (pure state)

$$
\Psi(\vec r_1,\dots,\vec r_N)=\prod_{i=1}^N\phi_0(\vec r_i),
$$

then we can reproduce $\rho(\vec r,\vec r')\simeq N\phi_0^*(\vec r)\phi_0(\vec r')\approx N_0\phi_0^*(\vec r)\phi_0(\vec r')$.

2.  **Coherent state**: $|\alpha\rangle=e^{\alpha a^\dagger}|0\rangle$, $a|\alpha\rangle=\alpha|\alpha\rangle$. Equivalent to a displacement of the ground state (for the SHO, still a Gaussian wave packet).

We want $\hat\Psi(\vec r)|\alpha\rangle=\sqrt N\phi_0(\vec r)|\alpha\rangle$, then $\langle\hat\Psi^\dagger(\vec r)\hat\Psi(\vec r')\rangle=N\phi_0^*(\vec r)\phi_0(\vec r')$, reproduced. Thus

$$
{}|\alpha\rangle=e^{\int d^3r\sqrt N\phi_0(\vec r)\hat\Psi^\dagger(\vec r)}|0\rangle,
$$

so that every point is in a coherent state (in 2nd quantization $\vec r$ is an index).

Both have off-diagonal long-range order (ODLRO).

## Recap

2021-10-11

Single-particle density matrix $\rho(\vec r,\vec r')=\sum_iN_i\phi_i^*(\vec r)\phi_i(\vec r')$; macroscopic occupation $\to$ define BEC: $\lim_{N\to\infty}\frac{N_0}{N}\neq0$, $\rho(\vec r,\vec r')\approx N_0\phi_0^*(\vec r)\phi_0(\vec r')$. Working backwards to the many-body wave function:

$$
\begin{cases}
\text{(1) direct product state:} & \Psi(\vec r_1,\dots,\vec r_N)=\prod_{i=1}^N\phi_0(\vec r_i)\\
\text{(2) coherent state:} & |\ \rangle=e^{\int d^3r\sqrt N\phi_0(\vec r)\hat\Psi^\dagger(\vec r)}|0\rangle
\end{cases}
\ \longrightarrow\ \text{both give}\ \rho(\vec r,\vec r')\approx N_0\phi_0^*(\vec r)\phi_0(\vec r').
$$

## 3　Energy of an Interacting Bose Gas

$$
\hat H=\underbrace{\sum_{i=1}^N\Big(-\frac{\hbar^2\nabla_i^2}{2m}+V(\vec r_i)\Big)}_{\text{single-body}}+\underbrace{\sum_{i< j}\frac{4\pi\hbar^2a_s}{m}\,\delta(\vec r_{ij})\frac{\partial}{\partial r_{ij}}r_{ij}}_{\text{two-body interaction}},
$$

External potential $V(\vec r)$: traps the atoms. $\psi(r_{ij}\to0)\sim\frac1{r_{ij}}+C$.

$$
\mathcal E=\int\psi^*H\psi\,d^3r_1d^3r_2\cdots d^3r_N .
$$

Take (1), the direct product state:

$$
\begin{aligned}
\mathcal E&=N\int d^3r\,\phi_0^*(\vec r)\Big[-\frac{\hbar^2\nabla^2}{2m}+V(\vec r)\Big]\phi_0(\vec r)\\
&\quad+\frac{N(N-1)}2\frac{4\pi\hbar^2a_s}{m}\int d^3r_1d^3r_2\,\phi_0^*(\vec r_1)\phi_0^*(\vec r_2)\,\delta(\vec r_{12})\underbrace{\frac{\partial}{\partial r_{12}}r_{12}}_{\text{has no effect}}\phi_0(\vec r_1)\phi_0(\vec r_2),
\end{aligned}
$$

because $\phi_0(\vec r_1)\phi_0(\vec r_2)$ has no $1/r_{12}$ divergence. Since $\rho(\vec r,\vec r')\approx N_0\phi_0^*(\vec r)\phi_0(\vec r')$ has already removed the high-energy states (long wavelengths only), we need not worry about short-range separations. Hence

> **[Gross–Pitaevskii energy functional]**
> 
> $$\frac{\mathcal E}{N}=\int d^3r\,\phi_0^*(\vec r)H_0\phi_0(\vec r)+\frac N2\,U\int d^3r\,|\phi_0(\vec r)|^4,\qquad U=\frac{4\pi\hbar^2a_s}{m}.$$
>

Consider $a_s>0$ but small: $U\to$ repulsive interaction.

## 4　Hydrodynamic Description (Hydrodynamics)

2021-10-13

$$
\begin{aligned}
m\frac{\partial\vec v_s}{\partial t}&=-\nabla\Big[-\frac{\hbar^2}{2m}\frac{1}{\sqrt n}\nabla^2\sqrt n+\frac12mv_s^2+V(\vec r)+Un_0\Big]&&\text{(Newton eqn.)}\\
\frac{\partial n}{\partial t}+\nabla\cdot(n\vec v_s)&=0&&\text{(continuity eqn.)}
\end{aligned}
$$

Interacting BEC: $\mu=Un_0$; free-particle BEC: $\mu=0$.

**Uniform system** $V(\vec r)=0$: dispersion relation in the low-energy scale. The density fluctuation obeys a wave equation

$$
\frac{\partial^2\delta n}{\partial t^2}-\frac{Un_0}{m}\nabla^2\delta n=0,\qquad c^2=\frac{Un_0}{m},
$$

the dispersion obeys phonon modes ($\omega\propto|k|$).

![Figure 4](/posts/cold-atom-note-2/fig_4.png)

Interacting BEC, $\mu=Un_0$; Free-particle BEC, $\mu=0$.

linear dispersion relation, $\omega\propto|k|$; quadratic dispersion relation, $\omega\propto k^2$.

$\downarrow$; $\downarrow$.

**superfluidity** (critical speed); no superfluidity.

**Landau criterion.** An impurity particle transfers momentum to the fluid, creating an excitation:

$$
\begin{cases} m\vec v_i=\vec q+m\vec v_f\\ \frac12mv_i^2=\frac12mv_f^2+c|\vec q| \end{cases}
$$

$$
\begin{aligned}
&\Rightarrow\ \tfrac12m(\vec v_i+\vec v_f)\cdot(\vec v_i-\vec v_f)=c|\vec q|
\ \Rightarrow\ \tfrac12(\vec v_i+\vec v_f)\cdot\vec q=c|\vec q|\\
&\Rightarrow\ \Big(\vec v_i-\frac{\vec q}{2m}\Big)\cdot\vec q=c|\vec q|
\ \Rightarrow\ \vec v_i\cdot\vec q-c|\vec q|=\frac{q^2}{2m}>0 .
\end{aligned}
$$

When $|\vec v_i|< c$, LHS $<0$, so for $|\vec v_i|< c$ the above cannot hold, and there is no scattering.

> **[Landau criterion of superfluidity]**
> 
> $$v_c=\min_q\frac{\varepsilon(q)}{q};\qquad \varepsilon(q)\propto q^2\ \to\ v_c=0 .$$
>

One can also see it from a diagram (diagrammatic):

![Figure 5](/posts/cold-atom-note-2/fig_5.png)

*Labels: 任意 = arbitrary, 有交点 = intersecting, 临界） = critical).*

easy to adapt to $\varepsilon(k)\propto|k|$ & $\varepsilon(k)\propto k^2$.

## 4.1　Ground State in an External Potential

Now consider an external potential! Cylindrical trap:

$$
V(\vec r)=\begin{cases}\frac12m\omega^2r^2 & \text{isotropic}\\[2pt] \frac12m\omega_z^2z^2+\frac12m\omega_\perp^2(x^2+y^2) & \text{anisotropic}\end{cases}
$$

Ground state: $v_s=0$, then

1.  continuity eqn.: $\partial n/\partial t=0$, distribution independent of time;

2.  Newton eqn.: ignoring the quantum pressure (**Thomas–Fermi approximation**, local-density approx.):

$$
\nabla\big[V(\vec r)+Un(\vec r)\big]=0\ \Rightarrow\ V(\vec r)+Un(\vec r)=\mu\ \Rightarrow\ n(\vec r)=\begin{cases}\dfrac{\mu-V(\vec r)}{U}, & r< R\\[4pt] 0, & r>R\end{cases}
$$

where $\mu=\frac12m\omega^2R^2$.

**Estimating the quantum pressure.**

$$
\int d^3r\,\frac{\mu-V(\vec r)}{U}=\int_0^R4\pi r^2dr\,\frac{\frac12m\omega^2(R^2-r^2)}{U}=N\propto R^5,\qquad R\sim N^{1/5}.
$$

Interacting energy: $UnN\sim U\frac{N}{R^3}N\sim N^{7/5}$.

Potential energy: $V_{\rm tot}\sim\frac12m\omega^2R^2\cdot N\sim N^{7/5}$.

Kinetic energy: $K\sim\frac{\hbar^2}{m}(\nabla\theta)^2N\sim\frac1{R^2}N\sim N^{3/5}$.

Quantum pressure: $\big(\frac1{\sqrt n}\nabla^2\sqrt n\big)N\sim\frac1{R^2}N\sim N^{3/5}$.

**$N\to\infty$: quantum pressure diminishes.**

**Anisotropic.** $\omega_z\ll\omega_\perp$, $R_\rho\ll R_z$ (cigar-shaped). After TOF the aspect ratio inverts: the narrower the condensate in a direction $\to$ acceleration $a\nearrow$ $\to$ $v_s|_{t\to\infty}\nearrow$.

![Figure 6](/posts/cold-atom-note-2/fig_6.png)

## 4.2　Finite Temperature: Two Fluids

Superfluid at finite temperature $\to$ **two-fluid hydrodynamics**. E.g. at ordinary temperatures air also has a speed of sound $\to$ this misses one mode at $T< T_c$.

![Figure 7](/posts/cold-atom-note-2/fig_7.png)

*Labels: 非 = non-.*

## 5　Bogoliubov Theory

**Bogoliubov theory** (perturbation theory; spinless boson; uniform system, $k$ is a good quantum number):

$$
\hat H=\sum_k(\varepsilon_k-\mu)\hat a_k^\dagger\hat a_k+\frac U{2V}\sum_{\substack{k_1k_2k_3k_4\\k_1+k_2=k_3+k_4}}\hat a_{k_1}^\dagger\hat a_{k_2}^\dagger\hat a_{k_3}\hat a_{k_4},\qquad \varepsilon_k=\frac{\hbar^2k^2}{2m},
$$

The second term is scattering. Treat the interaction as a perturbation.

**0-th order.** Everything is in the $k=0$ state, $N=N_0$. $\hat a_{k=0}|\ \rangle=\sqrt{N_0}|\ \rangle$ (coherent state), $|\ \rangle=e^{\sqrt{N_0}\hat a_{k=0}^\dagger}|0\rangle$,

$$
\langle\hat a_{k=0}^\dagger\hat a_{k=0}\rangle=N,\qquad \langle\hat a_{k=0}\rangle=\sqrt N,\qquad \langle\hat a_{k=0}^\dagger\rangle=\sqrt N .
$$

0-th energy density (replace all $\hat a_0^\dagger,\hat a_0$ by $\sqrt N$):

$$
\frac{\mathcal E}{V}=-\mu n+\frac U2n^2\ \Rightarrow\ \mu=Un .
$$

**First order.** In the interaction term take two operators at $k=0$ and the other two at $(k,-k)$, giving 4 terms in total (symmetry factor 4):

$$
\hat H=\sum_{k\neq0}(\varepsilon_k-\mu+2Un)\hat a_k^\dagger\hat a_k+\frac{Un}2\sum_{k\neq0}\big(\hat a_k^\dagger\hat a_{-k}^\dagger+\hat a_{-k}\hat a_k\big).
$$

![Figure 8](/posts/cold-atom-note-2/fig_8.png)

*Labels: 散射与 = scattering and, 交换粒子 = exchanged particles.*

Bogoliubov Hamiltonian: a quadratic form $\to$ can be diagonalized. Regard $k=0$ as the BEC; $\hat H_{\rm Bog}$ describes the particles not at $k=0$.

**Bogoliubov (non-interacting + perturbative interaction).** At zeroth order $\langle\hat a_{k=0}\rangle=\langle\hat a_{k=0}^\dagger\rangle=\sqrt N$, everything gathers at $k=0$; then $\frac{\mathcal E}V=-\mu n+\frac U2n^2\Rightarrow\mu=Un$ ($\partial\mathcal E/\partial n=0$).

At first order, consider a pair of nonzero momenta:

$$
\begin{aligned}
\hat H_{\rm Bog}&=\sum_{k\neq0}(\varepsilon_k+Un)\hat a_k^\dagger\hat a_k+\frac{Un}2\sum_{k\neq0}\big(\hat a_k^\dagger\hat a_{-k}^\dagger+\hat a_k\hat a_{-k}\big)\\
&=\frac12\sum_{k\neq0}\begin{pmatrix}\hat a_k^\dagger & \hat a_{-k}\end{pmatrix}\begin{pmatrix}\varepsilon_k+Un & Un\\ Un & \varepsilon_k+Un\end{pmatrix}\begin{pmatrix}\hat a_k\\ \hat a_{-k}^\dagger\end{pmatrix}+\text{const}.
\end{aligned}
$$

A quadratic form, so it can be diagonalized! Let (**Bogoliubov transformation**)

$$
\begin{cases}\hat a_k=u_k\hat\alpha_k-v_k\hat\alpha_{-k}^\dagger\\ \hat a_{-k}^\dagger=-v_k\hat\alpha_k+u_k\hat\alpha_{-k}^\dagger\end{cases}
$$

Hence (low-energy excitation):

> **[Bogoliubov diagonalization]**
> 
> $$\hat H_{\rm Bog}=\sum_k\Big\{E_k\hat\alpha_k^\dagger\hat\alpha_k+\frac12\big[E_k-(\varepsilon_k+Un)\big]\Big\},\qquad E_k\equiv\sqrt{\varepsilon_k(\varepsilon_k+2Un)},$$
> 
> $$u_k^2=\frac12\Big(\frac{\varepsilon_k+Un}{E_k}+1\Big),\qquad v_k^2=\frac12\Big(\frac{\varepsilon_k+Un}{E_k}-1\Big).$$
>
> $E_k$: excitation energy of a QP with momentum $k$. Compare $H=\hbar\omega(a^\dagger a+\frac12)$.
>

**What is a particle?** An eigenmode of the field / something with a definite dispersion relation. For interacting bosons, because of the interaction

$$
H=\sum_k(\varepsilon_k-\mu)\hat a_k^\dagger\hat a_k+\frac U{2V}\sum_{\substack{k_1\cdots k_4\\k_1+k_2=k_3+k_4}}\hat a_{k_1}^\dagger\hat a_{k_2}^\dagger\hat a_{k_3}\hat a_{k_4},
$$

there is no definite dispersion relation for $\hat a_k^\dagger,\hat a_k$. At the first-order approximation, however, after diagonalization $\hat H_{\rm Bog}=\sum_k\{E_k\hat\alpha_k^\dagger\hat\alpha_k+\frac12[E_k-(\varepsilon_k+Un)]\}$: the **quasiparticle** (QP) defined by $\hat\alpha_k^\dagger,\hat\alpha_k$ has a well-defined dispersion relation, and is therefore a particle in the physical sense.

**Dispersion relation.**

1.  For $Un\gg\varepsilon_k$ (low energy): $E_k=\hbar\sqrt{\frac{Un}m}|k|=\hbar c|k|$, where $c$ is the speed of sound discussed last time (hydrodynamic). Low energy $\to$ linear $\to$ superfluidity.

2.  For $\varepsilon_k\gg Un$ (high energy): $E_k=\varepsilon_k\sqrt{1+\frac{2Un}{\varepsilon_k}}=\varepsilon_k+Un$.

![Figure 9](/posts/cold-atom-note-2/fig_9.png)

**Look at the transformation coefficients.**

$$
\begin{array}{c|cc}
 & u_k^2 & v_k^2\\\hline
k\to0 & \sim1/k & \sim1/k\\
k\to\infty & 1 & 0
\end{array}
$$

Let $\dfrac{\hbar^2}{2m\xi^2}=Un=\mu=mc^2$ and compare $k$ with $1/\xi$. $\xi$: the **healing length**, the scale on which kinetic energy & interaction are comparable.

## 5.1　Ground State and Quantum Depletion

In general $E_k>0$, so the **ground state $=$ QP vacuum**: $\hat\alpha_k|G\rangle=0$, $\hat\alpha_k^\dagger\hat\alpha_k|G\rangle=0$. But $|G\rangle$ is not necessarily the vacuum of the original bosons, and $\langle G|\hat a_k^\dagger\hat a_k|G\rangle$ need not be 0.

Check: $|G\rangle$ is not necessarily the vacuum state of $\hat a_k^\dagger,\hat a_k$:

$$
\sum_{k\neq0}\langle G|\hat a_k^\dagger\hat a_k|G\rangle=\sum_{k\neq0}\langle G|(u_k\hat\alpha_k^\dagger-v_k\hat\alpha_{-k})(u_k\hat\alpha_k-v_k\hat\alpha_{-k}^\dagger)|G\rangle=\sum_{k\neq0}v_k^2 .
$$

**Quantum depletion**: with the perturbation (interaction) turned on, particles move into states with $k\neq0$.

Since Bogoliubov theory is perturbative $\Rightarrow$ we require self-consistency:

$$
N_{\rm QD}=\sum_{k\neq0}\langle G|\hat a_k^\dagger\hat a_k|G\rangle=\sum_kv_k^2\ll N .
$$

- $k\to0$: in 3D, $\int_0\frac1kd^3k=\int_0\frac1kk^2dk$ converges; in 1D, $\int_0\frac1kdk$ is an infrared divergence (the low-energy physics is problematic). **Hence there is no BEC in 1D.**

- $k\to\infty$: expanding $E_k$, $v_k^2\to1/k^4$, and $\int^\infty\frac1{k^4}d^3k$ converges.

In 3D there is no infrared or ultraviolet divergence $\to$ self-consistent.

$$
\frac{N_{\rm QD}}V\sim\frac1{\xi^3}\ll n\sim\frac1{d^3},\qquad \xi\gg d:
$$

the healing length is much larger than the mean spacing $d$. Interaction $\nearrow$, $\xi\searrow$; that is, the interaction is required to be fairly weak.

## 5.2　Ground-State Energy

$$
\begin{aligned}
E_G&=\sum_k\frac12\big(E_k-(\varepsilon_k+Un)\big)=\frac12\sum_k\frac{E_k^2-(\varepsilon_k+Un)^2}{E_k+(\varepsilon_k+Un)}\\
&=\frac12\sum_k\frac{-(Un)^2}{E_k+\varepsilon_k+Un}\ \xrightarrow{\ k\to\infty\ }\ \sim\frac1{k^2}.
\end{aligned}
$$

$\int^\infty\frac1{k^2}d^3k$ diverges at high energy $\to$ similar to the divergence of the QED vacuum zero-point energy; it will be removed by renormalization.

QPs are the eigen-excitations of the system with a well-defined dispersion relation, **but this holds only for the Bogoliubov Hamiltonian (first-order approximation)**. Going one order further, the Bogoliubov eigenmodes (QPs) also interact with each other $\to$ life time $\tau$ of QP:

$$
\text{if}\ \ \frac{\hbar}{\tau_k}\ (\sim\Delta E_k)\ll E_k\ \to\ \text{QP well-defined}.
$$

## Summary of Bogoliubov Theory

2021-10-20

$$
\hat H=\sum_k(\varepsilon_k-\mu)\hat a_k^\dagger\hat a_k+\frac U{2V}\sum_{k_1+k_2=k_3+k_4}\hat a_{k_1}^\dagger\hat a_{k_2}^\dagger\hat a_{k_3}\hat a_{k_4},
$$

$$
\langle\hat a_{k=0}\rangle=\langle\hat a_{k=0}^\dagger\rangle=\sqrt{N_0}\ \ \text{(0-th: condense at zero momentum)},
$$

$$
\begin{aligned}
\hat H_{\rm Bog}&=\sum_{k\neq0}(\varepsilon_k+Un)\hat a_k^\dagger\hat a_k+\frac{Un}2\sum_{k\neq0}\big(\hat a_k^\dagger\hat a_{-k}^\dagger+\hat a_k\hat a_{-k}\big)\\
&\xrightarrow{\text{Bogoliubov transformation}}
\sum_k\Big(\underbrace{E_k\hat\alpha_k^\dagger\hat\alpha_k}_{\text{dispersion}}+\underbrace{\tfrac12[E_k-(\varepsilon_k+Un)]}_{\text{vacuum energy}}\Big).
\end{aligned}
$$

1.  Dispersion relation: for $k\ll1/\xi$ the interaction dominates (linear), for $k\gg1/\xi$ the kinetic energy dominates (quadratic), $\frac{\hbar^2}{2m\xi^2}=Un$ (see the figure above).

2.  Ground state: quantum depletion $N_{\rm qd}=\sum_{k\neq0}a_k^\dagger a_k\ll N$ $\leftarrow$ self-consistence condition (1) (e.g. $d=1$ does not satisfy it).

3.  Zero-point energy $\sum_k\frac12\big(E_k-(\varepsilon_k+Un)\big)$ $\to$ ultraviolet divergence, coming from the zero-range interaction; after renormalization $\to$ finite.

At 1st order, $\hat\alpha_k^\dagger,\hat\alpha_k$ are well-defined QPs, no decay, $\tau\to\infty$. But in 2nd order (take 3 of $\{k_1,k_2,k_3,k_4\}$ nonzero) $\to$ interaction between QPs $\Rightarrow$

> **[self-consistence condition (2)]**
>
> broadening of $E_k$: $\Delta E_k=\dfrac{\hbar}{\Gamma_k}\ll E_k$. Estimate $\Gamma_k$ with the 2nd order approximation.

**2nd order Hamiltonian:**

$$
\frac{U\sqrt{N_0}}{V}\sum_{k_1,k_2,k_3}\big(\hat a_{k_1}^\dagger\hat a_{k_2}^\dagger\hat a_{k_3}+\hat a_{k_1}^\dagger\hat a_{k_2}\hat a_{k_3}\big)\ \xrightarrow{\text{Bogoliubov transformation}}\ \text{4 types:}
$$

![Figure 10](/posts/cold-atom-note-2/fig_10.png)

**Analogy with atomic levels.** $|e\rangle\to|g\rangle+\gamma$ (corresponds to (i)); $|g\rangle+\gamma\to|e\rangle$ (corresponds to (ii)).

![Figure 11](/posts/cold-atom-note-2/fig_11.png)

- **on-shell process**: energy–momentum conservation can be satisfied, i.e. (i)(ii).

- **off-shell process**: (iii)(iv). One can join (iii) $+$ (iv) into a bubble diagram: a 2nd-order perturbation of the vacuum $\to$ corrects the ground state, corresponding to the Lamb shift; vacuum polarization.

![Figure 12](/posts/cold-atom-note-2/fig_12.png)

On-shell processes affect $\tau$: (i) **Beliaev damping** ($T=0$); (ii) **Landau damping** ($T\neq0$).

**(1) Beliaev damping.** Vertex $M_{q,k-q,k}\,\hat\alpha_{k-q}^\dagger\hat\alpha_q^\dagger\hat\alpha_k$. In $|\rm vac\rangle$ it suffices to prepare an initial state with $k$, hence $T=0$. Fermi golden rule:

$$
\frac1\tau=\frac{2\pi}\hbar\sum_q|M_{kq}|^2\delta(E_k-E_q-E_{k-q})\propto k^5 .
$$

The exponent is $>1$ (constrained by energy conservation).

**(2) Landau damping.** $f_k$: boson population; vertex $K_{kq}\,\hat\alpha_{k+q}^\dagger\hat\alpha_k\hat\alpha_q$:

$$
\frac{df_k}{dt}=-\frac{2\pi}\hbar\sum|K_{kq}|^2\underbrace{f_kf_q(1+f_{k+q})}_{\text{boson enhancement factor}}\delta(E_{k+q}-E_k-E_q),
$$

coming from $a^\dagger|N\rangle=\sqrt{N+1}|N+1\rangle$, $a|N\rangle=\sqrt N|N-1\rangle$. There is also the process $k+q\to k,\ q$:

$$
\frac{df_k}{dt}=\frac{2\pi}\hbar\sum|K_{kq}|^2(1+f_k)(1+f_q)f_{k+q}\,\delta(E_{k+q}-E_k-E_q).
$$

> **[Detailed balance condition]**
> 
> $$f_kf_q(1+f_{k+q})=(1+f_k)(1+f_q)f_{k+q},\qquad f_k=f_k^0\ \text{(Bose distribution)}.$$
>
> $T\neq0$: all states are thermally occupied.
>

Consider the case where $f_k$ deviates from the Bose distribution (away from thermal equilibrium), $f_k=f_k^0+\delta f_k$:

$$
\Rightarrow\ \frac{d\,\delta f_k}{dt}=-\frac{2\pi\,\delta f_k}{\hbar}\sum|K_{kq}|^2\big(f_q^0-f_{k+q}^0\big)\delta(E_{k+q}-E_k-E_q).
$$

For $T\ll T^*$ ($kT^*=Un_0$), $\dfrac1\tau\sim\Big(\dfrac{T}{T^*}\Big)^4ck$.

**Summary.** BEC of interacting bosons: hydrodynamics; Bogoliubov.

## 6　Phase Coherence

So far we have mainly discussed the effect of interaction on energy.

**"Toy model": double well.** The barrier is high, so tunneling is weak compared with the level spacing; only one level per well is considered.

![Figure 13](/posts/cold-atom-note-2/fig_13.png)

Parity $\to$ $\psi_g=\frac1{\sqrt2}(\psi_1+\psi_2)$, $\psi_e=\frac1{\sqrt2}(\psi_1-\psi_2)$.

**Feynman:** $|G\rangle$ has no node s.t. $\psi(x)=0$ $\to$ $|G\rangle$ has no degeneracy $\to$ $|G\rangle$ has the same symmetry group as $H$. $\Rightarrow\ \psi_g\propto\psi_1+\psi_2$, $\psi_e\propto\psi_1-\psi_2$.

![Figure 14](/posts/cold-atom-note-2/fig_14.png)

$+$ interaction:

$$
\hat\psi(\vec r)=\psi_1(\vec r)\hat a_1+\psi_2(\vec r)\hat a_2 .
$$

Tunneling: $H=-J(\hat a_1^\dagger\hat a_2+\hat a_2^\dagger\hat a_1)$. Intra-well interaction $\propto\hat a_1^\dagger\hat a_1^\dagger\hat a_1\hat a_1=\hat a_1^\dagger\hat a_1\hat a_1^\dagger\hat a_1-\hat a_1^\dagger\delta_{11}\hat a_1=\hat n(\hat n-1)$:

$$
\frac U2\big[\hat n_1(\hat n_1-1)+\hat n_2(\hat n_2-1)\big],\qquad \hat n_1(\hat n_1-1)+\hat n_2(\hat n_2-1)=\tfrac12(n_1+n_2)^2+\tfrac12(n_1-n_2)^2-(n_1+n_2).
$$

> **[Double-well Bose–Hubbard model]**
> 
> $$\hat H=-J\big(\hat a_1^\dagger\hat a_2+\hat a_2^\dagger\hat a_1\big)+\frac U2\big[\hat n_1(\hat n_1-1)+\hat n_2(\hat n_2-1)\big]$$
>

**(1) Mean-field approx.** (assume a single BEC, i.e. all particles are in the same state; a coherent superposition of general form):

$$
{}|\Psi\rangle_{\rm MF}=\frac1{\sqrt{N!}}\Big(\cos\tfrac\alpha2\,e^{-i\theta/2}\hat a_1^\dagger+\sin\tfrac\alpha2\,e^{i\theta/2}\hat a_2^\dagger\Big)^N|0\rangle .
$$

$$
\langle\hat n_1\rangle=N\cos^2\tfrac\alpha2,\quad \langle\hat n_2\rangle=N\sin^2\tfrac\alpha2,\quad \langle\hat n_1-\hat n_2\rangle=N\cos\alpha,
$$

$$
\langle\hat a_1^\dagger\hat a_2\rangle=N\sin\tfrac\alpha2\cos\tfrac\alpha2\,e^{i\theta},\quad \langle\hat a_2^\dagger\hat a_1\rangle=\cdots
$$

> **[Mean-field energy]**
> 
> $${}_{\rm MF}\langle\Psi|\hat H|\Psi\rangle_{\rm MF}=-JN\sin\alpha\cos\theta+\frac{UN^2}4\cos^2\alpha .$$
>

$U>0$: $\theta=0$, $\alpha=\pi/2$ preferred! $\Delta N=0$. When $\theta\neq0$:

$$
\frac{d\Delta N}{dt}=-\frac{2J}\hbar\langle\hat I\rangle=-\frac{E_J}\hbar\sin\theta,\qquad \hat I:\ \text{current operator},\quad \langle\hat I\rangle=\big\langle i(\hat a_1^\dagger\hat a_2-\hat a_2^\dagger\hat a_1)\big\rangle=N\sin\alpha\sin\theta,
$$

$$
\frac{d\theta}{dt}=\frac{E_c}\hbar\langle\Delta\hat N\rangle\ \Rightarrow\ \frac{d^2\theta}{dt^2}=-\frac{E_cE_J}{\hbar^2}\sin\theta\ \to\ \text{single pendulum}.
$$

Two modes:

![Figure 15](/posts/cold-atom-note-2/fig_15.png)

*Labels: 振荡 = oscillation, 自俘获 = self-trapping.*

**(2) General form.**

$$
{}|\Psi\rangle=\sum_{l=-N/2}^{N/2}\Psi_l\,\Big|\frac N2+l,\frac N2-l\Big\rangle=\sum_{l=-N/2}^{N/2}\Psi_l\frac{(\hat a_1^\dagger)^{\frac N2+l}(\hat a_2^\dagger)^{\frac N2-l}}{\sqrt{(\frac N2+l)!\,(\frac N2-l)!}}|0\rangle .
$$

![Figure 16](/posts/cold-atom-note-2/fig_16.png)

$U=0$: $|\rm GS\rangle$ is $\alpha=\frac\pi2$, $\theta=0$:

$$
\begin{aligned}
&|\Psi\rangle=\frac1{\sqrt{N!}}\Big(\frac{\hat a_1^\dagger+\hat a_2^\dagger}{\sqrt2}\Big)^N|0\rangle
\ \longrightarrow\ \frac1{(\frac N2)!}(\hat a_1^\dagger)^{\frac N2}(\hat a_2^\dagger)^{\frac N2}|0\rangle\\
&\qquad\propto\ \frac1{2\pi}\int_0^{2\pi}d\theta\,\frac1{\sqrt{N!}}\Big(\frac{e^{-i\theta/2}\hat a_1^\dagger+e^{i\theta/2}\hat a_2^\dagger}{\sqrt2}\Big)^N|0\rangle .
\end{aligned}
$$

**Single measure / ensemble measure $\langle\cdots\rangle$.** After the double well is released (TOF) the clouds overlap, and we measure the interference:

![Figure 17](/posts/cold-atom-note-2/fig_17.png)

*Labels: 测 = measure.*

$$
\begin{aligned}
\langle n(\vec r)\rangle&=\langle\hat\psi^\dagger(\vec r)\hat\psi(\vec r)\rangle=\Big\langle\big(\hat a_1^\dagger\psi_1^*(\vec r)+\hat a_2^\dagger\psi_2^*(\vec r)\big)\big(\hat a_1\psi_1(\vec r)+\hat a_2\psi_2(\vec r)\big)\Big\rangle\\
&=\langle\hat a_1^\dagger\hat a_1\rangle|\psi_1(\vec r)|^2+\langle\hat a_2^\dagger\hat a_2\rangle|\psi_2(\vec r)|^2
+\underbrace{\langle\hat a_1^\dagger\hat a_2\rangle\psi_1^*(\vec r)\psi_2(\vec r)+\langle\hat a_2^\dagger\hat a_1\rangle\psi_1(\vec r)\psi_2^*(\vec r)}_{\text{ensures nonlocality (indistinguishability)}} .
\end{aligned}
$$

## References

1.  翟荟. 冷原子物理（课程）. 清华大学高等研究院, 2021 年秋季学期.

2.  Hui Zhai. *Ultracold Atomic Physics*. Cambridge University Press, 2021.
