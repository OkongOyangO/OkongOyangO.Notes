---
title: "🤐Solid State Physics Note (3) | Band Theory, Electron Theory of Metals, and Basics of Semiconductor Electron Theory"
date: 2021-05-16T12:29:44+08:00
draft: false
math: true
tags: ["Solid State Physics", "Condensed Matter", "Band Theory", "Handwritten Notes"]
categories: ["Physics Notes"]
---

## Part.1 Bloch Theorem, Nearly-Free-Electron Approximation, Tight-Binding Approximation, Pseudopotential Method, Orthogonalized-Plane-Wave Method

Exam's coming. Exam's coming. Exam's coming. Exam's coming. Exam's coming. Exam's coming. Exam's coming. Exam's coming. Exam's coming.

<!--more-->

Haven't reviewed. Haven't reviewed. Haven't reviewed. Haven't reviewed. Haven't reviewed. Haven't reviewed. Haven't reviewed. Haven't reviewed. Haven't reviewed. Haven't reviewed. Haven't reviewed. Haven't reviewed.

**Handwritten original (PDF):** [solidstate_03_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/solidstate_03/solidstate_03_handwritten.pdf)

**LaTeX typeset version (PDF):** [solidstate_03_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/solidstate_03/solidstate_03_latex.pdf)

> Originally published on Zhihu (in Chinese): <https://zhuanlan.zhihu.com/p/372697426>

---

## Chap. 4　Band Theory

![Figure 1](/posts/solid-state-physics-note-3/fig_1.png)

*Labels: 金属电导问题 = the problem of metallic conduction, 博士论文题目） = PhD thesis topic), 建议 = suggested, 能带论 = band theory.*

**Before**: the **free electron gas model** of Drude and Lorentz, which describes collisions with a phenomenological relaxation time $\tau$.

- Success: it explains the empirical **Wiedemann–Franz law**

$$
\frac{\kappa}{\sigma T}\approx\frac32\,\frac{k_B^2}{e^2},
$$

This shows that electrical and thermal conduction in metals are caused by the same carriers.

- Difficulty ①: it cannot explain why the mean free path is so large even though $n$ is very large (inside the ion cores).

- Difficulty ②: it cannot explain why free electrons contribute so little to the heat capacity. If the electronic degrees of freedom are counted too, $N$ atoms and $n$ electrons should contribute an extra "translational" heat capacity of $\frac32nk_B$, but they don't! It is still $3Nk_B$ (Dulong–Petit law).

**Bringing in QM** $\longrightarrow$ the FD distribution replaces the MB distribution, which shows:

1.  Specific-heat problem: the electron gas in a metal is highly degenerate, with strong statistical correlations; the specific heat of a degenerate Fermi electron gas is $\ll$ the classical value $\frac32nk_B$.

2.  Conduction problem: a conductivity formula similar to the classical one, but only electrons near the Fermi surface take part.

**Solid**: a complex system made of a huge number of ion cores and electrons. Band theory is an approximate theory:

1.  **Adiabatic approximation**. While the electrons move, the ion cores stay fixed at their lattice sites; even if the volume changes, the characteristic time of the volume change is $\gg$ the characteristic time of electronic motion.

2.  **Single-electron approximation**. A mean field describes the complicated interactions between electrons $\to$ an averaged, fixed Hamiltonian $\to$ stationary states, and the electrons occupy these stationary states according to the FD distribution. The stationary states are chosen self-consistently in the Hartree–Fock approximation, so that the distribution of all electrons is mutually consistent. Many-electron problem $\to$ single-electron problem.

3.  **Periodic potential** (for a finite crystal, the Born–Karman condition is also needed).

> **[Band theory: solving for the single-electron stationary states in a periodic potential]**
>
> Basic equations:
> 
> $$\begin{cases} \Big(-\dfrac{\hbar^2}{2m}\nabla^2+V(\vec r)\Big)\psi(\vec r)=E\psi(\vec r),\\[6pt] V(\vec r+\vec R_l)=V(\vec r),\qquad \vec R_l=\sum_i l_i\vec a_i . \end{cases}$$
>

This is still a problem of wave propagation in a periodic field, but $\psi(\vec r)$ is a scalar field, whereas lattice vibrations involve vector equations.

## 4.1　Bloch Theorem and Bloch Waves

### 4.1.1　Translation Operators and Labeling Single-Electron States in a Periodic Field

In QM, states are generally labeled by a set of quantum numbers (of **compatible observables**).

- Free electron: $[\hat H,\hat{\vec p}]=0$, so $\vec k$ can be used to describe the momentum eigenstate $\Psi_{\vec k}=\frac{1}{\sqrt V}e^{i\vec k\cdot\vec r}$;

- Electron in a periodic field: $[\hat H,\hat{\vec p}]\neq0$, so it cannot be described by $\vec k$; the momentum is not definite.

① **Translation operators** $\hat T(\vec a_1),\ \hat T(\vec a_2),\ \hat T(\vec a_3)$. Their action:

$$
\hat T(\vec a_i)\,\varphi(\vec r)=\varphi(\vec r+\vec a_i),\qquad \hat T^{N_i}(\vec a_i)\,\varphi(\vec r)=\varphi(\vec r+N_i\vec a_i),\qquad [\hat T(\vec a_i),\hat T(\vec a_j)]=0 .
$$

On the other hand $[\hat H,\hat T(\vec a_i)]=0$, so the eigenvalues / eigenstates of $\hat T(\vec a_i)$ can be used to describe the electron states: $\hat H$, $\hat T(\vec a_1)$, $\hat T(\vec a_2)$, $\hat T(\vec a_3)$ have common eigenfunctions, and the quantum numbers of their eigenvalues can be used to label the single-electron states in the periodic field.

② **Translation operators and their eigenvalues**. Common eigenfunctions:

$$
\begin{cases}\hat H\varphi=E_n\varphi, & E_n\ \text{energy eigenvalue},\ n\ \text{principal quantum number},\\ \hat T(\vec a_i)\varphi=\lambda(\vec a_i)\varphi, & \lambda(\vec a_i)\ \text{is the}\ \hat T(\vec a_i)\ \text{eigenvalue}.\end{cases}
$$

$$
\hat T(\vec a_i)\hat H\varphi=E_n\hat T(\vec a_i)\varphi=\hat H\hat T(\vec a_i)\varphi,
$$

hence $\varphi$ and $\hat T(\vec a_i)\varphi$ are both eigenstates with energy $E_n$.

By the lattice periodicity $V(\vec r+\vec a_i)=V(\vec r)$, the electron has the same probability at $\vec r$ and at $\vec r+\vec a_i$, so

$$
{}|\varphi|^2=|\hat T(\vec a_i)\varphi|^2=|\lambda(\vec a_i)\varphi|^2\ \Longrightarrow\ |\lambda(\vec a_i)|=1 .
$$

Also, from $\hat T(\vec a_i)\hat T(\vec a_j)=\hat T(\vec a_i+\vec a_j)$ we have $\lambda(\vec a_i+\vec a_j)=\lambda(\vec a_i)\lambda(\vec a_j)$. Combining the two, we can set

$$
\lambda(\vec a_i)=e^{i\vec k\cdot\vec a_i},
$$

Then $\vec k$ is the quantum number belonging to the eigenvalue of the translation operator (generator $\hat{\vec k}$). But since $\vec k$ is not a quantum number of the momentum operator, it is only a **quasi-momentum**, or **crystal momentum**.

**Finite crystal, Born–Karman condition**:

$$
\varphi(\vec r+N_i\vec a_i)=\hat T^{N_i}(\vec a_i)\varphi(\vec r)=\lambda^{N_i}(\vec a_i)\varphi(\vec r)=\varphi(\vec r) \ \Longrightarrow\ \lambda^{N_i}=e^{iN_i\vec k\cdot\vec a_i}=1 .
$$

So the quantum number takes discrete values $N_i\vec k\cdot\vec a_i=2\pi h_i$,

$$
\vec k=\frac{h_1}{N_1}\vec b_1+\frac{h_2}{N_2}\vec b_2+\frac{h_3}{N_3}\vec b_3,\qquad \vec b_i\ \text{are the reciprocal lattice vectors},
$$

and thus $\vec k$ depends on the lattice structure.

### 4.1.2　Bloch Theorem and Bloch Waves

The single-electron wavefunction in a periodic field can be written as $\psi^n_{\vec k}(\vec r)$, with $n$, $\vec k$ the quantum numbers. Translating by any direct lattice vector $\vec R_l=l_1\vec a_1+l_2\vec a_2+l_3\vec a_3$ gives

> **[Bloch theorem]**
> 
> $$\psi^n_{\vec k}(\vec r+\vec R_l)=\hat T(\vec R_l)\psi^n_{\vec k}(\vec r)=\prod_{i=1}^{3}\hat T^{l_i}(\vec a_i)\,\psi^n_{\vec k}(\vec r)=e^{i\vec k\cdot\vec R_l}\,\psi^n_{\vec k}(\vec r).$$
>
> Translation by $\vec R_l$ $\iff$ an extra phase factor $e^{i\vec k\cdot\vec R_l}$.
>

**Corollary.** Bloch theorem $\to$ the single-electron wavefunction in a periodic field must be an **amplitude-modulated plane wave**

$$
\psi^n_{\vec k}(\vec r)=e^{i\vec k\cdot\vec r}\,u^n_{\vec k}(\vec r),\qquad \text{with the modulation factor constrained by}\ u^n_{\vec k}(\vec r)=u^n_{\vec k}(\vec r+\vec R_l).
$$

One can check that it satisfies the Bloch theorem $\psi^n_{\vec k}(\vec r+\vec R_l)\overset{?}{=}e^{i\vec k\cdot\vec R_l}\psi^n_{\vec k}(\vec r)$:

$$
\psi^n_{\vec k}(\vec r+\vec R_l)=e^{i\vec k\cdot\vec r}e^{i\vec k\cdot\vec R_l}u^n_{\vec k}(\vec r+\vec R_l)=e^{i\vec k\cdot\vec R_l}\big(e^{i\vec k\cdot\vec r}u^n_{\vec k}(\vec r)\big).
$$

- Free electron: $\psi_{\vec k}=e^{i\vec k\cdot\vec r}$, $\vec k$ is the true momentum; a plane wave;

- Electron in a periodic field: $\psi^n_{\vec k}=e^{i\vec k\cdot\vec r}u^n_{\vec k}(\vec r)$, $\vec k$ is the quasi-momentum; a plane wave modulated by a function with the periodicity of the direct lattice, called a **Bloch wave**. It propagates through the crystal without attenuation and is no longer scattered by the potential.

### 4.1.3　Spectral Features of Bloch Waves

① For a **fixed $\vec k$**, there are infinitely many discrete energy eigenvalues $E_n(\vec k)$ with eigenfunctions $\psi^n_{\vec k}(\vec r)$, $n=1,2,3,\dots$

$$
\Big[-\frac{\hbar^2}{2m}\nabla^2+V(\vec r)\Big]e^{i\vec k\cdot\vec r}u_{\vec k}(\vec r)=E(\vec k)\,e^{i\vec k\cdot\vec r}u_{\vec k}(\vec r).
$$

Acting with $e^{-i\vec k\cdot\vec r}$:

$$
\hat H_{\vec k}u_{\vec k}(\vec r)=E(\vec k)u_{\vec k}(\vec r),\qquad \hat H_{\vec k}\equiv e^{-i\vec k\cdot\vec r}\hat H e^{i\vec k\cdot\vec r}=\hat H+\frac{\hbar^2}{2m}k^2-\frac{i\hbar^2}{m}\vec k\cdot\nabla ,
$$

which amounts to a gauge transformation of $\hat H$. Then $u_{\vec k}(\vec r)$ under $\hat H_{\vec k}$ and $\psi_{\vec k}(\vec r)$ under $\hat H$ have the same eigenvalue, $E(\vec k)$. Since $u_{\vec k}(\vec r)=u_{\vec k}(\vec r+\vec R_l)$, the equation $\hat H_{\vec k}u_{\vec k}=E_{\vec k}u_{\vec k}$ can be solved within a single primitive cell of the direct lattice; it is a Hermitian eigenvalue problem on a finite region, so it has infinitely many discrete eigenvalues $E_n(\vec k)$ and eigenfunctions $u^n_{\vec k}(\vec r)$, and correspondingly infinitely many $\psi^n_{\vec k}(\vec r)$ ($n=1,2,3,\dots$).

② For a **fixed $n$**, $E_n(\vec k)$ is a periodic function of $\vec k$:

$$
E_n(\vec k)=E_n(\vec k+\vec K_n),\qquad \psi^n_{\vec k}(\vec r)=\psi^n_{\vec k+\vec K_n}(\vec r),\qquad \vec K_n=\sum_i h_i\vec b_i .
$$

$$
\psi^n_{\vec k+\vec K_n}(\vec r)=e^{i(\vec k+\vec K_n)\cdot\vec r}u^n_{\vec k+\vec K_n}(\vec r)=e^{i\vec k\cdot\vec r}\big[e^{i\vec K_n\cdot\vec r}u^n_{\vec k+\vec K_n}(\vec r)\big]=e^{i\vec k\cdot\vec r}\,\bar u^n_{\vec k+\vec K_n}(\vec r),
$$

$\bar u^n_{\vec k+\vec K_n}(\vec r)\equiv e^{i\vec K_n\cdot\vec r}u^n_{\vec k+\vec K_n}(\vec r)$ is still a periodic function of the direct lattice (because $\vec K_n\cdot\vec R_l=2\pi n$). Substituting $\psi^n_{\vec k+\vec K_n}(\vec r)$ into the energy eigenvalue equation:

$$
\hat H\psi^n_{\vec k+\vec K_n}(\vec r)=\hat H e^{i\vec k\cdot\vec r}\bar u^n_{\vec k+\vec K_n}(\vec r)=E_n(\vec k+\vec K_n)\,e^{i\vec k\cdot\vec r}\bar u^n_{\vec k+\vec K_n}(\vec r).
$$

Acting with $e^{-i\vec k\cdot\vec r}$ as in ①, we get $\hat H_{\vec k}\bar u^n_{\vec k+\vec K_n}(\vec r)=E_n(\vec k+\vec K_n)\bar u^n_{\vec k+\vec K_n}(\vec r)$, which is exactly the same equation as $\hat H_{\vec k}u^n_{\vec k}(\vec r)=E_n(\vec k)u^n_{\vec k}(\vec r)$. Therefore

$$
\psi^n_{\vec k}(\vec r)=\psi^n_{\vec k+\vec K_n}(\vec r),\qquad E_n(\vec k)=E_n(\vec k+\vec K_n).
$$

So $\vec k$ can be restricted to a primitive cell of the reciprocal lattice, $\vec k\in1\mathrm{BZ}$; such a $\vec k$ is called a **reduced wave vector**.

③ **Band structure of the spectrum**. For a fixed $n$, $E_n(\vec k)$ is a periodic function of $\vec k$, so it must have upper and lower bounds $E_n^{\max}$, $E_n^{\min}$. At the same time the crystal is finite, so $\vec k$ is quasi-continuously distributed, forming a quasi-continuous **energy band**.

![Figure 2](/posts/solid-state-physics-note-3/fig_2.png)

④ **Symmetry of the spectrum**. Neglecting the spin–orbit interaction, within the 1BZ the crystal's spectrum has the same symmetry as the crystal lattice:

$$
\hat Q E(\vec k)=E(\vec k),\qquad \hat Q\ \text{is a symmetry point-group operation},\quad E(\vec k)\ \text{is the spectrum}.
$$

Intuitively: after the operation $\hat Q$ the crystal is restored exactly. With time-reversal symmetry, $E(\vec k)=E(-\vec k)$: take the complex conjugate of $\hat H_{\vec k}u^n_{\vec k}(\vec r)=E_n(\vec k)u^n_{\vec k}(\vec r)$, with $\vec k\to-\vec k$,

$$
\hat H_{\vec k}\,u^n_{-\vec k}(\vec r)=E_n(-\vec k)\,u^n_{-\vec k}(\vec r)\qquad(\text{}\hat H\text{ unchanged!}),
$$

and comparing, the equations are the same.

⑤ **Constant-energy surfaces are perpendicular to the BZ boundary**. A **constant-energy surface** is defined as the surface formed by the $\vec k$ values with equal energy in $\vec k$-space. The BZ boundary is the perpendicular bisector plane of $\vec K_n$, hence there is **mirror symmetry**.

The normals of the constant-energy surface through $a$, $b$ are $\vec e_{na}\parallel\nabla_{\vec k}E(\vec k)|_a$, $\vec e_{nb}\parallel\nabla_{\vec k}E(\vec k)|_b$. Let $\perp$ denote the component perpendicular to $m$, and $\parallel$ the parallel component.

![Figure 3](/posts/solid-state-physics-note-3/fig_3.png)

*Labels: 中垂面） = perpendicular bisector plane).*

From $E(\vec k)=E(\vec k+\vec K_n)$ we get $\nabla E|_{\vec k}=\nabla E|_{\vec k+\vec K_n}$, so

$$
\begin{cases}\nabla_{\vec k}E(\vec k)_\perp|_a=\nabla_{\vec k}E(\vec k)_\perp|_b\\ \nabla_{\vec k}E(\vec k)_\parallel|_a=\nabla_{\vec k}E(\vec k)_\parallel|_b\end{cases}
$$

But since $a$, $b$ are symmetric about $m$, we must have

$$
\begin{cases}\nabla_{\vec k}E(\vec k)_\perp|_a=-\nabla_{\vec k}E(\vec k)_\perp|_b\\ \nabla_{\vec k}E(\vec k)_\parallel|_a=\nabla_{\vec k}E(\vec k)_\parallel|_b\end{cases}
$$

For both to hold, $\nabla_{\vec k}E(\vec k)_\perp|_a=\nabla_{\vec k}E(\vec k)_\perp|_b=0$.

> **[Constant-energy surface $\perp$ BZ boundary]**
>
> The component of the constant-energy-surface normal perpendicular to the BZ boundary is 0, i.e. constant-energy surfaces meet the BZ boundary at right angles.

![Figure 4](/posts/solid-state-physics-note-3/fig_4.png)

*Labels: 边界 = boundary.*

**Bloch Thm** $\longrightarrow$ (all) the features of wave propagation in periodic structures:

- Phonon spectrum: a finite number of branches, **lattice waves**. $3nN$ lattice waves with different amplitudes, then superposed: $u_{lj\sigma}(\vec q,s)=A_{j\sigma}(\vec q,s)e^{i\vec q\cdot\vec R_l}$; with the correspondence $\vec q\to\vec k$, $s\to n$, this is similar to a Bloch wave; $A_{j\sigma}$ is meaningful only on the atoms, discrete $(j,\sigma)\to$ continuous $\vec r$.

- Electron spectrum: infinitely many branches, **Bloch waves**.

> **[Summary: Bloch theorem and spectral features]**
>
> $[\hat H,\hat T(\vec a_i)]=0$ $\Rightarrow$ common eigenstates $\psi^n_{\vec k}(\vec r)$, $\lambda(\vec a_i)=e^{i\vec k\cdot\vec a_i}$. Solution: $\psi^n_{\vec k}(\vec r)=e^{i\vec k\cdot\vec r}u^n_{\vec k}(\vec r)$ (amplitude-modulated plane wave; $u^n_{\vec k}$ is a function with period $\vec a_i$). Spectral features:
>
> 1.  Each $\vec k$ corresponds to infinitely many discrete energy eigenvalues $E_n(\vec k)$ and eigenfunctions $\psi^n_{\vec k}(\vec r)$;
>
> 2.  $E_n(\vec k)=E_n(\vec k+\vec K_n)$, $\psi^n_{\vec k}(\vec r)=\psi^n_{\vec k+\vec K_n}(\vec r)$;
>
> 3.  The spectrum forms bands, each branch with $E_n^{\max}$, $E_n^{\min}$;
>
> 4.  Symmetry of the spectrum;
>
> 5.  Constant-energy surfaces $\perp$ BZ boundary.

## 4.2　Plane-Wave Method

\[How to solve for the spectrum exactly\]

By the Bloch Thm, $\psi_{\vec k}(\vec r)=u_{\vec k}(\vec r)e^{i\vec k\cdot\vec r}$, $\vec k\in1\mathrm{BZ}$: the single-electron wave is an amplitude-modulated plane wave. So far we have left $u_{\vec k}(\vec r)$ as a periodic function and have not used up this property. Fourier expand it (since $u_{\vec k}(\vec r)$ is periodic, with Fourier components at the $\vec K_n$):

$$
u_{\vec k}(\vec r)=u_{\vec k}(\vec r+\vec R_l)=\frac{1}{\sqrt{N\Omega}}\sum_{\vec K_n}a_{\vec k}(\vec K_n)e^{i\vec K_n\cdot\vec r},\qquad a_{\vec k}(\vec K_n)=\frac{1}{\sqrt{N\Omega}}\int u_{\vec k}(\vec r)e^{-i\vec K_n\cdot\vec r}d\vec r .
$$

The wavefunction can be written as

$$
\psi_{\vec k}(\vec r)=\frac{1}{\sqrt{N\Omega}}\sum_{\vec K_n}a_{\vec k}(\vec K_n)e^{i(\vec k+\vec K_n)\cdot\vec r}.
$$

Hence

$$
\begin{aligned} a_{\vec k}(\vec K_n)&=\frac{1}{\sqrt{N\Omega}}\int u_{\vec k}(\vec r)e^{-i\vec K_n\cdot\vec r}d\vec r =\frac{1}{\sqrt{N\Omega}}\int\psi_{\vec k}(\vec r)e^{-i(\vec k+\vec K_n)\cdot\vec r}d\vec r\\ &=\frac{1}{\sqrt{N\Omega}}\int\psi_{\vec k+\vec K_n}(\vec r)e^{-i(\vec k+\vec K_n)\cdot\vec r}d\vec r =a(\vec k+\vec K_n), \end{aligned}
$$

(the third step uses $\psi_{\vec k}=\psi_{\vec k+\vec K_n}$), which shows that $a_{\vec k}(\vec K_n)$ itself is **a function of the argument $(\vec k+\vec K_n)$**, depending on the sum of $\vec k$ and $\vec K_n$ ($\vec k\in1\mathrm{BZ}$), so $a$ is a function on the reciprocal $\vec k$-space.

![Figure 5](/posts/solid-state-physics-note-3/fig_5.png)

In Dirac notation, $\psi_{\vec k}(\vec r)$ is written as

$$
\psi_{\vec k}(\vec r)=\frac{1}{\sqrt{N\Omega}}\sum_{\vec K_n}a(\vec k+\vec K_n)e^{i(\vec k+\vec K_n)\cdot\vec r},\qquad |\psi_{\vec k}\rangle=\sum_{\vec K_n}a(\vec k+\vec K_n)|\vec k+\vec K_n\rangle ,
$$

$|\vec k+\vec K_n\rangle$: the plane wave with momentum $\vec k+\vec K_n$, $\frac{1}{\sqrt{N\Omega}}e^{i(\vec k+\vec K_n)\cdot\vec r}$. So the single-electron wavefunction $|\psi_{\vec k}\rangle$ in a periodic field is a weighted superposition of a series of plane waves.

![Figure 6](/posts/solid-state-physics-note-3/fig_6.png)

To find the undetermined coefficients (earlier we only used the periodicity of the potential to get that $|\psi_{\vec k}\rangle$ is an amplitude-modulated plane wave, a very general property; we never plugged in the specific potential), substitute into $\hat H|\psi_{\vec k}\rangle=E|\psi_{\vec k}\rangle$, $\hat H=\hat T+\hat V$, giving

$$
\sum_{\vec K_n}a(\vec k+\vec K_n)(\hat T+\hat V-E)|\vec k+\vec K_n\rangle=0 .
$$

Here $\hat T=-\frac{\hbar^2}{2m}\nabla^2$; $\hat V=V(\vec r)$ is also periodic, so expand it too, to make the most of this property:

$$
V(\vec r)=\sum_{\vec K_n}\tilde V(\vec K_n)e^{i\vec K_n\cdot\vec r}=\bar V+\sum_{\vec K_n\neq0}\tilde V(\vec K_n)e^{i\vec K_n\cdot\vec r}=\bar V+\Delta V\qquad(\text{usually set }\bar V=0\text{}),
$$

$\tilde V(\vec K_n)$ is the Fourier transform: $\tilde V(\vec K_n)=\dfrac{1}{N\Omega}\displaystyle\int V(\vec r)e^{-i\vec K_n\cdot\vec r}d\vec r$.

From $\langle\vec k+\vec K_{n'}|\vec k+\vec K_n\rangle=\delta_{\vec K_{n'},\vec K_n}$ and $\hat T|\vec k+\vec K_n\rangle=\dfrac{\hbar^2}{2m}(\vec k+\vec K_n)^2|\vec k+\vec K_n\rangle$, we get

$$
\Big\langle\vec k+\vec K_{n'}\Big|\sum_{\vec K_n}a(\vec k+\vec K_n)(\hat T+\hat V-E)\Big|\vec k+\vec K_n\Big\rangle=0 \tag*{$(*)$}
$$

$$
=\sum_{\vec K_{n'}}\Big\{\Big[\frac{\hbar^2}{2m}(\vec k+\vec K_n)^2-E(\vec k)\Big]\delta_{\vec K_n,\vec K_{n'}}+\langle\vec k+\vec K_n|\hat V|\vec k+\vec K_{n'}\rangle\Big\}a(\vec k+\vec K_{n'})=0 .
$$

The matrix elements:

$$
\begin{aligned} \langle\vec k+\vec K_n|\hat V|\vec k+\vec K_{n'}\rangle&=\frac{1}{N\Omega}\int e^{-i(\vec k+\vec K_n)\cdot\vec r}V(\vec r)e^{i(\vec k+\vec K_{n'})\cdot\vec r}d\vec r\\ &=\frac{1}{N\Omega}\int V(\vec r)e^{-i(\vec K_n-\vec K_{n'})\cdot\vec r}d\vec r=\tilde V(\vec K_n-\vec K_{n'}),\qquad \vec K_n\neq\vec K_{n'} . \end{aligned}
$$

The equation is

$$
\Big[\frac{\hbar^2}{2m}(\vec k+\vec K_n)^2-E(\vec k)\Big]a(\vec k+\vec K_n)+\sum_{\vec K_{n'}\neq\vec K_n}\tilde V(\vec K_n-\vec K_{n'})\,a(\vec k+\vec K_{n'})=0 .
$$

![Figure 7](/posts/solid-state-physics-note-3/fig_7.png)

*Labels: 第 … 行：对 … 求和 = "row …: sum over …" (第 = ordinal prefix, 行：对 = row: over, 求和 = sum).*

For the equations to have a nonzero solution for $a$, the determinant of the coefficients must vanish, which gives the equation for $E(\vec k)$ (the bands):

> **[Secular equation of the plane-wave method]**
> 
> $$\det\Big|\Big[\frac{\hbar^2}{2m}(\vec k+\vec K_n)^2-E(\vec k)\Big]\delta_{\vec K_{n'},\vec K_n}+\tilde V(\vec K_n-\vec K_{n'})\Big|=0,\qquad (\vec K_n,\vec K_{n'})\ \text{element}.$$
>

$\vec K_n$ and $\vec K_{n'}$ must run over all reciprocal lattice vectors, so this is an $\infty\times\infty$ determinant: diagonal elements $\frac{\hbar^2}{2m}(\vec k+\vec K_n)^2-E(\vec k)$; off-diagonal elements $\tilde V(\vec K_n-\vec K_{n'})=\langle\vec k+\vec K_n|\hat V|\vec k+\vec K_{n'}\rangle$ (because when $\vec K_n=\vec K_{n'}$, $\bar V=0$).

**Actual computation**: keep only a finite determinant, e.g. $|\vec k+\vec K_1\rangle,|\vec k+\vec K_2\rangle,\dots,|\vec k+\vec K_{100}\rangle$, a superposition of 100 plane waves, giving a 100×100 determinant and an algebraic equation of degree 100 in $E(\vec k)$, which in principle yields 100 energy eigenvalues $E_n(\vec k)$, $n=1,2,\dots,100$. With $\vec k$ restricted to the 1BZ, one can let the wave vector vary along certain symmetry axes of the 1BZ and obtain the spectrum $E(\vec k)$ along those axes.

**Example 1** 3D simple cubic lattice　 The 1BZ is a cube of volume $(\frac{2\pi}{a})^3$. The center of the 1BZ is $\Gamma$, the face center is $X$, and $\Delta$ is the line $\Gamma$–$X$. One can solve for how $E(\vec k)$ varies in $\vec k$-space along $\Delta$.

![Figure 8](/posts/solid-state-physics-note-3/fig_8.png)

**Note**: $\tilde V(\vec K_n)$ reflects the weight of the oscillation with period $\frac{2\pi}{|\vec K_n|}$. The smaller $\vec K_n$, the closer to a long wave (better at correcting local features, so its weight should be larger?). Taking infinitely many $\vec K_n$ gives infinitely many spectral branches.

![Figure 9](/posts/solid-state-physics-note-3/fig_9.png)

## 4.3　Nearly-Free-Electron Approximation

The plane-wave method of 4.2,

$$
\det\big|\big(T_{\vec k+\vec K_n}-E(\vec k)\big)\delta_{n,n'}+\tilde V(\vec K_n-\vec K_{n'})\big|=0
$$

is a method for solving the spectrum exactly. But it involves solving an $n$-th order determinant and converges rather poorly, so in practice approximate methods are often used: in $\bar V+\Delta V$, treat $\Delta V$ as a perturbation, which gives the **nearly-free-electron approximation**.

### 4.3.1　Zeroth-Order Approximation

$\Delta V=0$ ($\bar V=0$), so the electrons are completely free:

$$
\begin{cases}\psi_{\vec k}(\vec r)=\dfrac{1}{\sqrt{N\Omega}}\displaystyle\sum_{\vec K_n}a(\vec k+\vec K_n)e^{i(\vec k+\vec K_n)\cdot\vec r}\\ E(\vec k)\end{cases} \ \longrightarrow\ \begin{cases}\psi^0_{\vec k}(\vec r)=\dfrac{1}{\sqrt{N\Omega}}e^{i\vec k\cdot\vec r}\quad(\text{only the}\ \vec K_n=0\ \text{part})\\[4pt] E^0(\vec k)=\dfrac{\hbar^2}{2m}k^2\end{cases}
$$

Infinite lattice: the wave vector $\vec k$ takes continuous values; finite lattice (a regular hexahedron with edges $N_i\vec a_i$): with the Born–Karman boundary condition, $\psi^0_{\vec k}(\vec r)=\psi^0_{\vec k}(\vec r+N_i\vec a_i)$, so

$$
N_i\vec k\cdot\vec a_i=2\pi h_i,\quad h_i\ \text{integers},\qquad \vec k=\sum_i\frac{h_i}{N_i}\vec b_i .
$$

$\vec k$ can only take discrete values, quasi-continuously distributed in $\vec k$-space with density $\frac{N\Omega}{(2\pi)^3}$. The wavefunctions are orthonormal:

$$
\int\psi^{0*}_{\vec k'}(\vec r)\psi^0_{\vec k}(\vec r)\,d\vec r=\delta_{\vec k',\vec k},\qquad \sum_{\vec k}\psi^{0*}_{\vec k}(\vec r')\psi^0_{\vec k}(\vec r)=\delta(\vec r-\vec r').
$$

### 4.3.2　Non-Degenerate Perturbation

$$
\psi_{\vec k}(\vec r)=\frac{1}{\sqrt{N\Omega}}a(\vec k)e^{i\vec k\cdot\vec r}+\frac{1}{\sqrt{N\Omega}}\sum_{\vec K_n\neq0}a(\vec k+\vec K_n)e^{i(\vec k+\vec K_n)\cdot\vec r}.
$$

Assume $\Delta V$ is small, so $a(\vec k)\approx1$, while all $a(\vec k+\vec K_n)$ are small and all $\tilde V(\vec K_n-\vec K_{n'})$ are small. In the equations that determine the coefficients $a(\vec k+\vec K_n)$, keep only first-order small quantities and use $E^0(\vec k)$ in place of $E(\vec k)$ (this is allowed because $\Delta E(\vec k)$ is second-order small):

$$
\Big[\frac{\hbar^2}{2m}(\vec k+\vec K_n)^2-E(\vec k)\Big]a(\vec k+\vec K_n)+\sum_{\vec K_{n'}\neq\vec K_n}\tilde V(\vec K_n-\vec K_{n'})\,a(\vec k+\vec K_{n'})=0 ,
$$

In the sum, only the $\vec K_{n'}=0$ term is not second-order small, so

$$
\Big(\frac{\hbar^2}{2m}(\vec k+\vec K_n)^2-\frac{\hbar^2}{2m}k^2\Big)a(\vec k+\vec K_n)+\tilde V(\vec K_n)=0, \qquad a(\vec k+\vec K_n)=\frac{\tilde V(\vec K_n)}{\frac{\hbar^2}{2m}\big[k^2-(\vec k+\vec K_n)^2\big]} .
$$

which gives the first-order wavefunction

$$
\psi_{\vec k}(\vec r)=\frac{1}{\sqrt{N\Omega}}e^{i\vec k\cdot\vec r}+\frac{1}{\sqrt{N\Omega}}\sum_{\vec K_n\neq0}\frac{\tilde V(\vec K_n)}{\frac{\hbar^2}{2m}\big[k^2-(\vec k+\vec K_n)^2\big]}e^{i(\vec k+\vec K_n)\cdot\vec r} =\frac{1}{\sqrt{N\Omega}}e^{i\vec k\cdot\vec r}u_{\vec k}(\vec r),
$$

$$
u_{\vec k}(\vec r)=1+\sum_{\vec K_n\neq0}\frac{\tilde V(\vec K_n)}{\frac{\hbar^2}{2m}\big[k^2-(\vec k+\vec K_n)^2\big]}e^{i\vec K_n\cdot\vec r}\qquad(\text{modulation amplitude to first order}),
$$

satisfying $u_{\vec k}(\vec r)=u_{\vec k}(\vec r+\vec R_l)$.

In the exact equation $\big[\frac{\hbar^2}{2m}(\vec k+\vec K_n)^2-E(\vec k)\big]a(\vec k+\vec K_n)+\sum_{\vec K_{n'}\neq\vec K_n}\tilde V(\vec K_n-\vec K_{n'})a(\vec k+\vec K_{n'})=0$ (valid for every $\vec K_n$), take $\vec K_n=0$ and substitute the first-order $a(\vec k+\vec K_{n'})$ ($\Delta E=E(\vec k)-E^0(\vec k)$):

$$
-\Delta E\cdot a(\vec k)+\sum_{\vec K_{n'}\neq0}\tilde V(-\vec K_{n'})\frac{\tilde V(\vec K_{n'})}{\frac{\hbar^2}{2m}\big[k^2-(\vec k+\vec K_{n'})^2\big]}=0 ,
$$

Hence

> **[Nearly free electrons: second-order energy correction]**
> 
> $$E(\vec k)=\frac{\hbar^2}{2m}k^2+\sum_{\vec K_n\neq0}\frac{|\tilde V(\vec K_n)|^2}{\frac{\hbar^2}{2m}\big[k^2-(\vec k+\vec K_n)^2\big]} .$$
>

With the periodic perturbation included, the electron wavefunction (wave vector $\vec k$) $=$ zeroth-order plane wave $+$ scattered waves.

Weight of the scattered waves $\longrightarrow$ determined by the energy difference from the zeroth-order state and by $\tilde V(\vec K_n)$:

$$
a(\vec k+\vec K_n)=\frac{\tilde V(\vec K_n)}{\frac{\hbar^2}{2m}\big[k^2-(\vec k+\vec K_n)^2\big]},
$$

The second-order correction to $E(\vec k)$ is not included, since we only consider the first-order correction. Further,

$$
\tilde V(\vec K_n)=\langle\vec k+\vec K_n|V|\vec k\rangle=\frac{1}{N\Omega}\int V(\vec r)e^{-i\vec K_n\cdot\vec r}d\vec r ,
$$

i.e. the **scattering matrix element** between $|\vec k\rangle$ and $|\vec k+\vec K_n\rangle$ (with $V$ as the scattering potential). Since the scattering potential is periodic, $\langle\vec k'|V|\vec k\rangle=\langle\vec k'|V|\vec k\rangle\,\delta_{\vec k'-\vec k,\vec K_n}$, there is a strict **selection rule**.

On the other hand, the wavefunction and spectrum above apply only when $\frac{\hbar^2}{2m}\big|k^2-(\vec k+\vec K_n)^2\big|\gg|\tilde V(\vec K_n)|$; otherwise $a(\vec k+\vec K_n)\sim1$ and they fail.

### 4.3.3　Degenerate Perturbation

At the level of $E^0(\vec k)=\frac{k^2}{2m}$, if $k^2-(\vec k+\vec K_n)^2=0$, then $|\vec k\rangle$ and $|\vec k+\vec K_n\rangle$ are **degenerate in energy**, so a small perturbation causes very strong coupling between the two states. Then among the scattered waves only $|\vec k+\vec K_n\rangle$ is significant, and the rest can be neglected:

$$
{}|\psi_{\vec k}\rangle=a(\vec k)|\vec k\rangle+a(\vec k+\vec K_n)|\vec k+\vec K_n\rangle .
$$

So, of the plane-wave equations that determine the coefficients,

$$
\Big[\frac{\hbar^2}{2m}(\vec k+\vec K_n)^2-E(\vec k)\Big]a(\vec k+\vec K_n)+\sum_{\vec K_{n'}\neq\vec K_n}\tilde V(\vec K_n-\vec K_{n'})a(\vec k+\vec K_{n'})=0
$$

only 2 equations are kept (the remaining ones, which do not contain $|\vec k\rangle$ or $|\vec k+\vec K_n\rangle$, are trivially satisfied as 0 = 0):

$$
\begin{cases} \Big[\dfrac{\hbar^2}{2m}k^2-E(\vec k)\Big]a(\vec k)+\tilde V(-\vec K_n)a(\vec k+\vec K_n)=0 & (\vec K_n\to0,\ \vec K_{n'}=\vec K_n)\\[8pt] \Big[\dfrac{\hbar^2}{2m}(\vec k+\vec K_n)^2-E(\vec k)\Big]a(\vec k+\vec K_n)+\tilde V(\vec K_n)a(\vec k)=0 & (\vec K_{n'}=0) \end{cases}
$$

The determinant that fixes the energy eigenvalues correspondingly becomes a 2×2 determinant:

$$
\begin{vmatrix}\frac{\hbar^2}{2m}k^2-E(\vec k) & \tilde V(-\vec K_n)\\ \tilde V(\vec K_n) & \frac{\hbar^2}{2m}(\vec k+\vec K_n)^2-E(\vec k)\end{vmatrix}=0 .
$$

The energy eigenvalues are

$$
E_\pm(\vec k)=\frac12\Big\{\frac{\hbar^2}{2m}\big[k^2+(\vec k+\vec K_n)^2\big]\pm\sqrt{\frac{\hbar^4}{4m^2}\big[k^2-(\vec k+\vec K_n)^2\big]^2+4|\tilde V(\vec K_n)|^2}\Big\}.
$$

Using $E^0(\vec k)=\frac{\hbar^2k^2}{2m}=E^0(\vec k+\vec K_n)=\frac{\hbar^2(\vec k+\vec K_n)^2}{2m}$ and $\tilde V^*(\vec K_n)=\tilde V(-\vec K_n)$:

> **[Level splitting at the degenerate point]**
> 
> $$E_\pm(\vec k)=\frac{\hbar^2k^2}{2m}\pm|\tilde V(\vec K_n)| .$$
>

So the degeneracy is lifted (there was actually no degeneracy to begin with; the zeroth-order treatment is what produced the degeneracy).

### 4.3.4　BZ, Energy Gaps, Energy Bands, Forbidden Bands

The zeroth-order degeneracy $k^2=(\vec k+\vec K_n)^2$ of 4.3.3 makes the perturbation calculation diverge:

$$
k^2=(\vec k+\vec K_n)^2\ \iff\ \vec K_n\cdot\Big(\vec k+\frac12\vec K_n\Big)=0 .
$$

The $\vec k$ satisfying this condition form the **perpendicular bisector plane** of $\vec K_n$, i.e. the zeroth-order degeneracy occurs on the BZ boundary.

- 1BZ, 2BZ, …… enclose one another without overlapping, each with volume $\Omega^*$;

- The 1BZ is the W–S cell of the reciprocal lattice.

![Figure 10](/posts/solid-state-physics-note-3/fig_10.png)

**Example 2** 1D lattice　

![Figure 11](/posts/solid-state-physics-note-3/fig_11.png)

**Example 3** 2D square lattice　(in units of $\pi/a$)

![Figure 12](/posts/solid-state-physics-note-3/fig_12.png)

**Example 4** 1BZ of 3D crystal systems　 Direct lattice $\to$ 1BZ shape: sc $\to$ sc, fcc $\to$ bcc, bcc $\to$ fcc.

In the nearly-free-electron approximation, the electron energy jumps when $\vec k$ lies on the BZ boundary, forming an **energy gap** of width $E_g=2|\tilde V(\vec K_n)|$ (this is the result of considering all $\vec k$, and $\vec k$ cannot be continuously distributed anyway) $\longrightarrow$ **within each BZ the energies of the $\vec k$ states are quasi-continuously distributed, forming an energy band**. The number of allowed states in each band:

$$
\underbrace{2}_{\text{electron spin}}\times\frac{N\Omega}{(2\pi)^3}\times\Omega^*=2N .
$$

Between bands there are no eigensolutions of the Schrödinger Eq.: **forbidden band** $\to$ energy gap.

**Example 5** 1D nearly-free-electron spectrum　 There is only 1 direction, so bands and band gaps correspond one to one.

![Figure 13](/posts/solid-state-physics-note-3/fig_13.png)

**Example 6** 2D, 3D　 Bands along different directions of $\vec k$ may overlap, so bands and band gaps need not correspond one to one.

![Figure 14](/posts/solid-state-physics-note-3/fig_14.png)

*Labels: 顶 = top, 底 = bottom.*

At the boundary point $M$, the top of the first band along the $k_M$ direction is $E^1_{\text{top}}(k_M)=\frac{\hbar^2k_M^2}{2m}-|V_1|$; along the $k_x$ direction, the top of the first band and the bottom of the second band are

$$
E^1_{\text{top}}(k_x)=\frac{\hbar^2k_x^2}{2m}-|V_1|,\qquad E^2_{\text{bottom}}(k_x)=\frac{\hbar^2k_x^2}{2m}+|V_1| .
$$

If $E^1_{\text{top}}(k_M)>E^2_{\text{bottom}}(k_x)$, the bands overlap, i.e. $\frac{\hbar^2}{2m}(k_M^2-k_x^2)>2|V_1|$.

### 4.3.5　Origin of the Energy Gap

Now we discuss why energy gaps arise. Nearly-free-electron approximation $\longrightarrow$ gaps arise at the BZ boundary: when $\vec k$ lies on the BZ boundary, there is a $\vec k'=\vec k+\vec K_n$, differing from it by a reciprocal lattice vector, with equal energy, i.e.

$$
\begin{cases}\vec k'-\vec k=\vec K_n\\ k'^2=k^2\end{cases}\qquad\text{(Bragg reflection condition)},\qquad E(\vec k)=E(\vec k+\vec K_n).
$$

For a fixed $n$, $E_n(\vec k)$ is a periodic function of $\vec k$: $E_n(\vec k)=E_n(\vec k+\vec K_n)$, $\psi^n_{\vec k}(\vec r)=\psi^n_{\vec k+\vec K_n}(\vec r)$, $\vec K_n=\sum_ih_i\vec b_i$. Meanwhile $E(\vec k)\approx\frac{\hbar^2k^2}{2m}$ assigns different $n$ in different BZ regions.

For simplicity, consider the 1D case: $k=-\frac{\pi}{a}$, $k'=\frac{\pi}{a}$, so the wavefunction is a linear combination of $e^{-i\frac{\pi}{a}x}$ and $e^{i\frac{\pi}{a}x}$

$$
\psi=a\psi^0_k+b\psi^0_{k'} .
$$

The coefficients $a,b$ come from the equations of the degenerate-perturbation part (since the energies are equal, the coupling is strong and these are the dominant modes):

$$
\begin{cases}(E^0_k-E)a+V_{-1}b=0\\ V_1a+(E^0_{k'}-E)b=0\end{cases} \qquad\text{vanishing determinant}\ \longrightarrow\ E_\pm=E^0_k\pm|V_1| .
$$

Substituting back into the equations gives

$$
\begin{aligned} E_+:&\quad -|V_1|a+V_{-1}b=0\ \to\ \Big(\frac ab\Big)_+=\frac{V_{-1}}{|V_1|},\qquad E_+\ \text{state:}\ a_+\psi^0_k+b_+\psi^0_{k'};\\ E_-:&\quad |V_1|a+V_{-1}b=0\ \to\ \Big(\frac ab\Big)_-=-\frac{V_{-1}}{|V_1|},\qquad E_-\ \text{state:}\ a_-\psi^0_k+b_-\psi^0_{k'} . \end{aligned}
$$

Assume $V_1$ is real and $V_1<0$ (potential energy between opposite charges); then $(\frac ab)_\pm=\mp1$. For these values of $k$, the wavefunctions are standing waves formed by superposing the traveling waves $e^{i\frac{\pi}{a}x}$ and $e^{-i\frac{\pi}{a}x}$:

$$
\psi_+=a\big[e^{-i\pi x/a}-e^{i\pi x/a}\big]=\sqrt{\tfrac2L}\,i\sin\frac{\pi x}{a},\qquad \psi_-=\sqrt{\tfrac2L}\cos\frac{\pi x}{a},\qquad L\ \text{is the chain length}.
$$

As $k\to$ the BZ boundary, these two **standing-wave modes** form, corresponding to

$$
\rho_+=|\psi_+|^2=\frac2L\sin^2\frac{\pi x}{a},\qquad \rho_-=\frac2L\cos^2\frac{\pi x}{a}.
$$

$\psi_+$ tends to pile electrons up in the gaps between ion cores (high potential energy); $\psi_-$ tends to pile electrons up around the ion cores (low potential energy). This is the origin of the $2|V_1|$ gap.

If the potential of the linear chain is taken as $V(x)=2V_1\cos\frac{2\pi x}{a}=V_1\big(e^{\frac{2\pi ix}{a}}+e^{-\frac{2\pi ix}{a}}\big)$, its Fourier coefficient is just $V_1$ (the other Fourier components of $V(x)$ are orthogonal and need not be considered),

$$
\Delta E=\int_0^LV(x)(\rho_+-\rho_-)\,dx=-2V_1=2|V_1| .
$$

> **[Origin of the energy gap]**
>
> Bragg reflection of electron waves in the crystal (forming standing waves) is exactly what produces the energy gap.

But when the electron wave vector lies on the BZ boundary, is there necessarily a gap? It also depends on whether the periodic-potential component $V_1$ vanishes: if $\Delta E=2|V_1|=0$, there is no gap.

In general, the periodic potential is $V(\vec r)=\sum_l\sum_iU(\vec r-\vec R_l-\vec r_i)$, $\vec R_l$: lattice sites, $\vec r_i$: the $i$-th atom. Fourier transform: let $\vec\xi=\vec r-\vec R_l-\vec r_i$, then

$$
\begin{aligned} \tilde V(\vec K_n)&=\frac{1}{N\Omega}\sum_l\sum_ie^{-i\vec K_n\cdot\vec R_l}e^{-i\vec K_n\cdot\vec r_i}\int U(\vec\xi)e^{-i\vec K_n\cdot\vec\xi}d\vec\xi\\ &=\sum_ie^{-i\vec K_n\cdot\vec r_i}\,\frac{1}{\Omega}\int U(\vec\xi)e^{-i\vec K_n\cdot\vec\xi}d\vec\xi=F(\vec K_n), \end{aligned}
$$

i.e. the **geometric structure factor** of the crystal.

- In Chap. 1: scattering potential $V\propto$ electron density $\rho$;

- In Chap. 4: the scattering potential is the interaction between $e^-$ and the ion cores.

When $F(\vec K_n)=0$, there is no gap even on the BZ boundary where the Bragg reflection condition holds.

### 4.3.6　Reduced Wave Vector $\bar{\vec k}$ and Free-Electron Wave Vector $\vec k$

The nearly-free-electron approximation takes free electrons as the zeroth-order approximation and uses the free-electron wave vector $\vec k$ to label single-electron states in the periodic potential $\to$ $\hbar\vec k$ is an eigenvalue of $\hat{\vec p}$, and $\vec k$ is a quantum number. The wavefunction is still an amplitude-modulated plane wave $\begin{cases}\psi_{\vec k}(\vec r)=e^{i\vec k\cdot\vec r}u_{\vec k}(\vec r)\\ u_{\vec k}(\vec r+\vec R_l)=u_{\vec k}(\vec r)\end{cases}$; the wavefunctions and spectrum are not periodic functions in reciprocal space, and states belonging to different bands lie in different BZs.

![Figure 15](/posts/solid-state-physics-note-3/fig_15.png)

*Labels: 不同能带 = different bands.*

Since the periodic potential is only a perturbation, $E(\vec k)$ should deviate only slightly from $\frac{\hbar^2k^2}{2m}$.

Strictly speaking, though, single-electron states in a periodic potential should be labeled by the reduced wave vector $\bar{\vec k}$, and $\bar{\vec k}$ is restricted to the 1BZ. Any $\vec k$ outside the 1BZ can be written as $\vec k=\bar{\vec k}+\vec K_n$, and the wavefunction can formally be written as

$$
\psi_{\vec k}(\vec r)=e^{i\bar{\vec k}\cdot\vec r}\big[e^{i\vec K_n\cdot\vec r}u_{\bar{\vec k}+\vec K_n}(\vec r)\big]=e^{i\bar{\vec k}\cdot\vec r}\,\overline{u_{\bar{\vec k}}}(\vec r).
$$

We have already shown that $\overline{u_{\bar{\vec k}}}(\vec r)=e^{i\vec K_n\cdot\vec r}u_{\bar{\vec k}+\vec K_n}(\vec r)$ is still a periodic function of the direct lattice. But in the nearly-free-electron approximation, $\vec k$ and $\bar{\vec k}$ are not the same. By the Bloch theorem: when the nearly-free-electron spectrum outside the 1BZ is translated by $\vec K_n$ into the 1BZ, a new quantum number $n$ (the band index) is introduced to distinguish which BZ it came from. Now the original wavefunction can be written as

$$
\psi_{\vec k}(\vec r)=\psi_{\bar{\vec k}+\vec K_n}(\vec r)=e^{i\bar{\vec k}\cdot\vec r}u^n_{\bar{\vec k}}(\vec r)=\psi^n_{\bar{\vec k}}(\vec r),\qquad u^n_{\bar{\vec k}}(\vec r)=e^{i\vec K_n\cdot\vec r}u_{\bar{\vec k}+\vec K_n}.
$$

### 4.3.7　Zone Schemes for Energy Bands

**1D case** $\longrightarrow$

![Figure 16](/posts/solid-state-physics-note-3/fig_16.png)

*Labels: 扩展能区图式 = extended zone scheme, 简约能区图式 = reduced zone scheme, 周期的能区图式 = periodic zone scheme.*

**2D and 3D cases** $\longrightarrow$ draw the constant-energy surfaces / lines.

**Summary.** So far we have discussed the laws of motion of a single electron in a periodic potential. The derivation here applies equally to the **dynamical theory of X-ray diffraction**: in a periodic structure the wave is again a Bloch wave $\sum C_{\vec K_n}|\vec k+\vec K_n\rangle$. When the Bragg condition holds, $\vec k$ is on the BZ boundary ($|\vec k|=|\vec k+\vec K_n|$) and the coupling must be taken into account, forming a mixture of 2 waves. From the Maxwell Eq. one gets a quadratic equation for the photon energy $\to$ velocity dispersion of X-rays.

![Figure 17](/posts/solid-state-physics-note-3/fig_17.png)

*Labels: 劈裂 = splitting, 空间 = space.*

## 4.4　Tight-Binding Approximation

In contrast to the weak binding of free electrons, assume each electron is almost bound around its ion core and the electrons are nearly isolated $\longrightarrow$ expand the exact solution in these isolated-electron eigenstates.

### 4.4.1　Wannier Function

$\psi^n_{\vec k}(\vec r)=\psi^n_{\vec k+\vec K_n}(\vec r)$ can be expanded over direct lattice vectors:

$$
\psi^n_{\vec k}(\vec r)=\frac{1}{\sqrt N}\sum_{\vec R_l}a_n(\vec R_l,\vec r)\,e^{i\vec k\cdot\vec R_l},
$$

The coefficients $a_n(\vec R_l,\vec r)$ (the coefficients of $\vec R_l$) are called **Wannier functions**:

$$
a_n(\vec R_l,\vec r)=\frac{1}{\sqrt N}\sum_{\vec k}e^{-i\vec k\cdot\vec R_l}\psi^n_{\vec k}(\vec r)\quad(\vec k\in1\mathrm{BZ}) =\frac{1}{\sqrt N}\sum_{\vec k}e^{i\vec k\cdot(\vec r-\vec R_l)}u^n_{\vec k}(\vec r-\vec R_l),
$$

(using $\psi^n_{\vec k}(\vec r)=e^{i\vec k\cdot\vec r}u^n_{\vec k}(\vec r)=e^{i\vec k\cdot\vec r}u^n_{\vec k}(\vec r-\vec R_l)$). From this we see that $a_n(\vec R_l,\vec r)$ depends only on the argument $\vec r-\vec R_l$, and we write it as $a_n(\vec r-\vec R_l)$.

① **Orthogonality of Wannier functions**

$$
\begin{aligned} \int a_n^*(\vec r-\vec R_l)a_{n'}(\vec r-\vec R_{l'})\,d\vec r &=\frac1N\sum_{\vec k}\sum_{\vec k'}e^{i(\vec k\cdot\vec R_l-\vec k'\cdot\vec R_{l'})}\int\psi^{n*}_{\vec k}(\vec r)\psi^{n'}_{\vec k'}(\vec r)\,d\vec r\\ &=\frac1N\sum_{\vec k}\sum_{\vec k'}e^{i(\vec k\cdot\vec R_l-\vec k'\cdot\vec R_{l'})}\delta_{n,n'}\delta_{\vec k,\vec k'}\\ &=\frac1N\sum_{\vec k}e^{i\vec k\cdot(\vec R_l-\vec R_{l'})}\delta_{n,n'}=\delta_{\vec R_l,\vec R_{l'}}\delta_{n,n'} . \end{aligned}
$$

② **Completeness of Wannier functions**

$$
\begin{aligned} \sum_n\sum_{\vec R_l}a_n^*(\vec r-\vec R_l)a_n(\vec r\,{}'-\vec R_l) &=\frac1N\sum_{\vec k}\sum_{\vec k'}\sum_{\vec R_l}e^{i(\vec k-\vec k')\cdot\vec R_l}\sum_n\psi^{n*}_{\vec k}(\vec r)\psi^n_{\vec k'}(\vec r\,{}')\\ &=\sum_{\vec k}\sum_{\vec k'}\delta_{\vec k,\vec k'}\sum_n\psi^{n*}_{\vec k}(\vec r)\psi^n_{\vec k'}(\vec r\,{}')\\ &=\sum_{\vec k}\sum_n\psi^{n*}_{\vec k}(\vec r)\psi^n_{\vec k}(\vec r\,{}')=\delta(\vec r-\vec r\,{}') . \end{aligned}
$$

Using the orthogonality and completeness of the Wannier functions:

> **[Bloch waves and Wannier functions]**
>
> Wannier functions can be written as superpositions of Bloch waves, and Bloch waves as superpositions of Wannier functions, in one-to-one correspondence:
> 
> $$a_n(\vec r-\vec R_l)=\frac{1}{\sqrt N}\sum_{\vec k}e^{-i\vec k\cdot\vec R_l}\psi^n_{\vec k}(\vec r),\qquad \psi^n_{\vec k}(\vec r)=\frac{1}{\sqrt N}\sum_{\vec R_l}a_n(\vec r-\vec R_l)e^{i\vec k\cdot\vec R_l}.$$
>

### 4.4.2　Tight-Binding Approximation

We have rigorously shown that Bloch waves can be expanded in Wannier functions. Q: how should the Wannier basis be chosen?

When the ions in the crystal bind the $e^-$ strongly, $a_n(\vec r-\vec R_l)\to\varphi_n(\vec r-\vec R_l)$ (isolated-electron wavefunction), satisfying

$$
\Big[-\frac{\hbar^2}{2m}\nabla^2+U(\vec r-\vec R_l)\Big]\varphi_n(\vec r-\vec R_l)=E_n\varphi_n(\vec r-\vec R_l)\qquad(U:\ \text{isolated-atom potential}),
$$

$n$ $\to$ essentially labels different orbitals. The expansion is then

$$
\psi^n_{\vec k}(\vec r)=\frac{1}{\sqrt N}\sum_{\vec R_l}e^{i\vec k\cdot\vec R_l}\varphi_n(\vec r-\vec R_l)
$$

(as if there is a localized single-electron wave at each $\vec R_l$, with a certain phase variation),

$$
\psi^n_{\vec k}(\vec r)=\frac{1}{\sqrt N}e^{i\vec k\cdot\vec r}\Big[\sum_{\vec R_l}e^{-i\vec k\cdot(\vec r-\vec R_l)}\varphi_n(\vec r-\vec R_l)\Big]=\frac{1}{\sqrt N}e^{i\vec k\cdot\vec r}u^n_{\vec k}(\vec r).
$$

This requires the isolated-atom wavefunctions to be orthogonal $\to$ they overlap very little, so this treatment is acceptable. Substitute into the equation

$$
\sum_{\vec R_{l'}}\Big[-\frac{\hbar^2}{2m}\nabla^2+V(\vec r)-E(\vec k)\Big]\frac{1}{\sqrt N}e^{i\vec k\cdot\vec R_{l'}}\varphi_n(\vec r-\vec R_{l'})=0,\qquad V(\vec r)=\text{periodic potential}\ \sum_{\vec R_l}U(\vec r-\vec R_l),
$$

giving

$$
\sum_{\vec R_{l'}}\frac{1}{\sqrt N}e^{i\vec k\cdot\vec R_{l'}}\big[(E_n-E(\vec k))+V(\vec r)-U(\vec r-\vec R_{l'})\big]\varphi_n(\vec r-\vec R_{l'})=0,
$$

where we used $\big[-\frac{\hbar^2}{2m}\nabla^2+U(\vec r-\vec R_{l'})\big]\varphi_n(\vec r-\vec R_{l'})=E_n\varphi_n(\vec r-\vec R_{l'})$. Then multiply on the left by $\varphi_n^*(\vec r-\vec R_l)$ and integrate:

$$
\begin{aligned} &\int\varphi_n^*(\vec r-\vec R_l)\sum_{\vec R_{l'}}\frac{1}{\sqrt N}e^{i\vec k\cdot\vec R_{l'}}\big[(E_n-E(\vec k))+V(\vec r)-U(\vec r-\vec R_{l'})\big]\varphi_n(\vec r-\vec R_{l'})\,d^3r\\ &=\frac{1}{\sqrt N}e^{i\vec k\cdot\vec R_l}\big[E_n-E(\vec k)\big]+\sum_{\vec R_{l'}}\frac{1}{\sqrt N}e^{i\vec k\cdot\vec R_{l'}}\int\varphi_n^*(\vec r-\vec R_l)\big[V(\vec r)-U(\vec r-\vec R_{l'})\big]\varphi_n(\vec r-\vec R_{l'})\,d\vec r=0 . \end{aligned}
$$

Let $\vec\xi=\vec r-\vec R_{l'}$:

$$
\int\varphi_n^*\big(\vec\xi-(\vec R_l-\vec R_{l'})\big)\big(V(\vec\xi)-U(\vec\xi)\big)\varphi_n(\vec\xi)\,d\vec\xi=-J(\vec R_l-\vec R_{l'})=-J(\vec R_s),
$$

This integral is a function only of the site difference $\vec R_s=\vec R_l-\vec R_{l'}$.

![Figure 18](/posts/solid-state-physics-note-3/fig_18.png)

Hence

$$
E(\vec k)=E_n-\sum_{\vec R_s}J(\vec R_s)e^{-i\vec k\cdot\vec R_s}.
$$

In the tight-binding approximation, the isolated-atom wavefunctions on different sites overlap little, so the sum involves only nearest-neighbor terms. For $\vec R_s=0$,

$$
J(0)=-\int\big[V(\vec\xi)-U(\vec\xi)\big]|\varphi_n(\vec\xi)|^2d\vec\xi ,
$$

$J(0)$ is called the crystal-field splitting; it is generally positive and small (because $|\varphi(\vec\xi)|^2$ is large only close to the center, where $V(\vec\xi)-U(\vec\xi)\sim0$). For $\vec R_s\neq0$, $J(\vec R_s)$ is the **overlap integral**. Hence

> **[Energy band in the tight-binding approximation]**
> 
> $$E(\vec k)=E_n-J(0)-\sum_{\text{n.n.}}J(\vec R_s)e^{-i\vec k\cdot\vec R_s}.$$
>

$\vec k$ is restricted to the 1BZ and takes $N$ quasi-continuous values, forming a band of $N$ levels; relative to $E_n$, the band center is shifted by $-J(0)$.

When the $N$ atoms are far apart and completely isolated, the single-electron states of the whole system are $N$-fold degenerate; when they come closer, neighboring atomic wavefunctions overlap, the degeneracy is lifted and the levels broaden into a band: the $N$ degenerate **localized states** of the isolated atoms become $N$ **extended states** labeled by different $\vec k$; the electrons delocalize and the kinetic energy $-\frac{\hbar^2}{2m}\nabla^2$ is lowered.

![Figure 19](/posts/solid-state-physics-note-3/fig_19.png)

**Example 7** sc crystal　 Take an sc crystal as an example, and the band formed from the atomic s-state electrons:

$$
E_s(\vec k)=E_s-J_0-J_1\big(e^{ik_xa}+e^{-ik_xa}+\cdots\big)=E_s-J_0-2J_1(\cos k_xa+\cos k_ya+\cos k_za).
$$

The minimum is at $\vec k=0$, $E_{s,\min}=E_s-J_0-6J_1$; at $\vec k=(\pm\frac{\pi}{a},\pm\frac{\pi}{a},\pm\frac{\pi}{a})$, $E_{s,\max}=E_s-J_0+6J_1$. The bandwidth is $\Delta E=12J_1$.

So the bandwidth is set by the overlap integral: the larger the overlap integral, the wider the band, and hence it depends on the interatomic distance. In the tight-binding approximation, bands **evolve from atomic levels**, so they are usually labeled by atomic-level quantum numbers: 3s, 3p, 3d.

When there is degeneracy, e.g. the 3-fold degenerate p states or the 5-fold degenerate d states, a linear combination of the orbitals must be included:

$$
\psi^n_{\vec k}(\vec r)=\frac{1}{\sqrt N}\sum_{\vec R_l}a_n(\vec r-\vec R_l)e^{i\vec k\cdot\vec R_l}\ \longrightarrow\ \psi_{\vec k}(\vec r)=\sum_nC_n(\vec k)\frac{1}{\sqrt N}\sum_{\vec R_l}e^{i\vec k\cdot\vec R_l}\varphi_n(\vec r-\vec R_l),
$$

and substituted into the equation to fix the coefficients.

## 4.5　Orthogonalized-Plane-Wave Method

The exact plane-wave method converges poorly $\longleftarrow$ the wavefunction oscillates violently near the ion-core centers, so a huge number of plane waves must be superposed.

1940, Herring. Energy bands of solids:

- Inner-shell (core) electron bands, **narrow bands**: can be described by tight-binding wavefunctions

$$
{}|\psi_c\rangle=\frac{1}{\sqrt N}\sum_{\vec R_l}e^{i\vec k\cdot\vec R_l}|\varphi_c^{\mathrm{at}}(\vec r-\vec R_l)\rangle,\qquad
$$

$$
\hat H|\psi_c\rangle=E_c|\psi_c\rangle\ (\text{lattice Hamiltonian}),\qquad \langle\psi_c|\psi_{c'}\rangle=\delta_{cc'}\ (\text{core-electron bands});
$$

- Outer-shell electron bands, **wide bands**: the **valence band** is the highest band completely filled with electrons; the **conduction band** is the lowest empty or half-filled band.

![Figure 20](/posts/solid-state-physics-note-3/fig_20.png)

*Labels: 导带 = conduction band, 价带 = valence band.*

The physical properties of a solid are determined mainly by the conduction- or valence-band electrons: their wavefunctions oscillate rapidly inside the ion cores and are smooth outside. It is best to use a linear combination of the shell-band wavefunctions $|\psi_c\rangle$ and plane waves $|\vec k+\vec K_n\rangle$:

$$
{}|\psi_{\vec k}\rangle=\sum_{\vec K_n}a(\vec k+\vec K_n)|\vec k+\vec K_n\rangle+\sum_c^M\beta_c|\psi_c\rangle\qquad(\text{sum over }M\text{ core-electron states}).
$$

$\beta_c$ is fixed by the orthogonality condition $\langle\psi_c|\psi_{\vec k}\rangle=0$, so $\beta_c=-\sum_{\vec K_n}a(\vec k+\vec K_n)\langle\psi_c|\vec k+\vec K_n\rangle$,

$$
{}|\psi_{\vec k}\rangle=\sum_{\vec K_n}a(\vec k+\vec K_n)\Big[|\vec k+\vec K_n\rangle-\sum_c|\psi_c\rangle\langle\psi_c|\vec k+\vec K_n\rangle\Big]=\sum_{\vec K_n}a(\vec k+\vec K_n)|\mathrm{OPW}_{\vec k+\vec K_n}\rangle .
$$

> **[Orthogonalized plane wave (OPW)]**
> 
> $$|\mathrm{OPW}_{\vec k}\rangle=|\vec k\rangle-\sum_c|\psi_c\rangle\langle\psi_c|\vec k\rangle,$$
>
> The part of the plane wave $|\vec k\rangle$ that has an overlap with the core wavefunctions is removed, so $\langle\psi_c|\mathrm{OPW}_{\vec k}\rangle=0$ (because the overlapping part has been taken out).
>

![Figure 21](/posts/solid-state-physics-note-3/fig_21.png)

So the Bloch wavefunctions of the conduction- or valence-band electrons can be expanded in $|\mathrm{OPW}_{\vec k}\rangle$. Since $|\mathrm{OPW}_{\vec k}\rangle$ captures the behavior of the wavefunction both inside and outside the ion core, a few of them are already accurate enough.

Now we expand the Bloch wavefunction in $|\mathrm{OPW}_{\vec k}\rangle$:

$$
{}|\psi_{\vec k}\rangle=\sum_{\vec K_n}a(\vec k+\vec K_n)|\mathrm{OPW}_{\vec k+\vec K_n}\rangle
$$

(by comparison, the plane-wave method uses $|\psi_{\vec k}\rangle=\sum_{\vec K_n}c(\vec k+\vec K_n)|\vec k+\vec K_n\rangle$). $|\psi_{\vec k}\rangle$ satisfies the Schrödinger equation $(T+V-E(\vec k))|\psi_{\vec k}\rangle=0$; substituting the expansion:

$$
\begin{aligned} &\sum_{\vec K_n}a(\vec k+\vec K_n)\big[(T+V-E(\vec k))|\mathrm{OPW}_{\vec k+\vec K_n}\rangle\big]\\ &=\sum_{\vec K_n}a(\vec k+\vec K_n)\Big[(T+V-E(\vec k))|\vec k+\vec K_n\rangle-(T+V-E(\vec k))\sum_c|\psi_c\rangle\langle\psi_c|\vec k+\vec K_n\rangle\Big]=0 . \end{aligned}
$$

Since $(T+V)|\psi_c\rangle=E_c|\psi_c\rangle$ and $T|\vec k+\vec K_n\rangle=\frac{\hbar^2}{2m}(\vec k+\vec K_n)^2|\vec k+\vec K_n\rangle$, we get

$$
\sum_{\vec K_n}a(\vec k+\vec K_n)\Big\{\Big[\frac{\hbar^2(\vec k+\vec K_n)^2}{2m}-E(\vec k)\Big]|\vec k+\vec K_n\rangle+V|\vec k+\vec K_n\rangle +\sum_c\big[E(\vec k)-E_c\big]|\psi_c\rangle\langle\psi_c|\vec k+\vec K_n\rangle\Big\}=0 .
$$

Acting with $\langle\vec k+\vec K_{n'}|$ gives

$$
\sum_{\vec K_n}a(\vec k+\vec K_n)\Big\{\Big[\frac{\hbar^2(\vec k+\vec K_n)^2}{2m}-E(\vec k)\Big]\delta_{\vec K_n,\vec K_{n'}}+\langle\vec k+\vec K_{n'}|U|\vec k+\vec K_n\rangle\Big\}=0,
$$

where we set $U=V+\sum_c(E(\vec k)-E_c)|\psi_c\rangle\langle\psi_c|$. A nonzero solution exists $\to$

$$
\det\Big\{\Big[\frac{\hbar^2(\vec k+\vec K_n)^2}{2m}-E(\vec k)\Big]\delta_{\vec K_n,\vec K_{n'}}+\langle\vec k+\vec K_{n'}|U|\vec k+\vec K_n\rangle\Big\}=0
$$

(in the plane-wave method this term is $\langle\,|V|\,\rangle$). In principle $(\vec K_n,\vec K_{n'})$ is $\infty\times\infty$, but $|\mathrm{OPW}_{\vec k}\rangle$ is well-behaved enough that a few terms already give sufficient accuracy.

**Example 8** Metallic Li　 Electron configuration $1s^22s^1$. The core electrons form only one band; build the conduction-band Bloch wave with orthogonalized plane waves:

$$
{}|\psi_{\vec k}\rangle=a(\vec k)\big[|\vec k\rangle-|\psi_c\rangle\langle\psi_c|\vec k\rangle\big],\qquad \begin{cases} |\vec k\rangle=\dfrac{1}{\sqrt{N\Omega}}e^{i\vec k\cdot\vec r},\\[6pt] |\psi_c\rangle=\dfrac{1}{\sqrt N}\displaystyle\sum_{\vec R_l}e^{i\vec k\cdot\vec R_l}\varphi^{\mathrm{at}}_{1s}(\vec r-\vec R_l),\\[6pt] \varphi^{\mathrm{at}}_{1s}(r)=\dfrac{1}{\sqrt\pi}\Big(\dfrac{3}{a_B}\Big)^{3/2}e^{-3r/a_B}. \end{cases}
$$

From this one easily gets a reasonable conduction-band spectrum for Li, $E(\vec k)=\dfrac{\langle\psi_{\vec k}|\hat H|\psi_{\vec k}\rangle}{\langle\psi_{\vec k}|\psi_{\vec k}\rangle}$.

Orthogonalization $\to$ violent oscillation at the ion cores $\to$ **equivalent to a strong repulsion that cancels the attractive potential $V$**, so $\langle\cdots|U|\cdots\rangle$ is much smaller than $\langle\cdots|V|\cdots\rangle$ and the method converges better.

## 4.6　Pseudopotential Method

Already seen in 4.5 $\longrightarrow$ the orthogonalized $|\mathrm{OPW}_{\vec k}\rangle$ oscillates violently near the ion cores and cancels most of $V$ $\longrightarrow$ effective potential $U$.

1959, J. C. Phillips and L. Kleinman, the **pseudopotential method**. Rewrite the orthogonalized wavefunction:

$$
{}|\psi_{\vec k}\rangle=\sum_{\vec K_n}a(\vec k+\vec K_n)\Big[|\vec k+\vec K_n\rangle-\sum_c|\psi_c\rangle\langle\psi_c|\vec k+\vec K_n\rangle\Big]=|\chi_{\vec k}\rangle-\sum_c|\psi_c\rangle\langle\psi_c|\chi_{\vec k}\rangle,
$$

$$
{}|\chi_{\vec k}\rangle=\sum_{\vec K_n}a(\vec k+\vec K_n)|\vec k+\vec K_n\rangle .
$$

$|\chi_{\vec k}\rangle$ is a superposition of plane waves, with $a(\vec k+\vec K_n)$ determined by the orthogonalized-plane-wave method.

Now let's see what equation $|\chi_{\vec k}\rangle$ satisfies. The Bloch waves in the crystal satisfy the Schrödinger Eq. $\hat H|\psi_{\vec k}\rangle=E_{\vec k}|\psi_{\vec k}\rangle$, $\hat H=T+V$. Hence

$$
\hat H|\chi_{\vec k}\rangle-\sum_c\langle\psi_c|\chi_{\vec k}\rangle\underbrace{\hat H|\psi_c\rangle}_{=E_c|\psi_c\rangle}=E_{\vec k}|\chi_{\vec k}\rangle-E_{\vec k}\sum_c\langle\psi_c|\chi_{\vec k}\rangle|\psi_c\rangle ,
$$

$$
\hat H|\chi_{\vec k}\rangle+\sum_c(E_{\vec k}-E_c)|\psi_c\rangle\langle\psi_c|\chi_{\vec k}\rangle=E_{\vec k}|\chi_{\vec k}\rangle .
$$

> **[Pseudopotential]**
>
> Written as $(T+U)|\chi_{\vec k}\rangle=E_{\vec k}|\chi_{\vec k}\rangle$, where
> 
> $$U=V+\sum_c(E_{\vec k}-E_c)|\psi_c\rangle\langle\psi_c|$$
>
> is called the **pseudopotential**, and $|\chi_{\vec k}\rangle$ is the wavefunction of the electron under the pseudopotential (the **pseudo-wavefunction**).
>

Compare

$$
(T+U)|\chi_{\vec k}\rangle=E_{\vec k}|\chi_{\vec k}\rangle,\qquad (T+V)|\psi_{\vec k}\rangle=E_{\vec k}|\psi_{\vec k}\rangle\qquad(V\to U,\ |\psi_{\vec k}\rangle\to|\chi_{\vec k}\rangle),
$$

but the eigenvalues are both $E_{\vec k}$. Moreover, what we care about more are the energy eigenvalues $\to$ the corresponding band structure (here we want $E_{\vec k}$ for the valence- and conduction-band electrons), and (for band theory) not particularly the wavefunctions. So using $(T+U)$ as the Hamiltonian to find the eigenvalues $\to$ gives the band structure just as $T+V$ does.

**Note**: since $U$ amounts to $V$ with most of it canceled, $U$ is fairly smooth $\to$ **applying the nearly-free-electron approximation to $U$ is appropriate** (the requirement of the nearly-free-electron approximation that $U$ be small is then satisfied).

$\bigstar$ Another angle: taking a weak periodic potential also gives good agreement (you can choose your own weak periodic potential, and the results don't deviate much).

The choice of pseudopotential is not unique. In general: **keep it as simple as possible inside the ion core and leave adjustable parameters**, then use matching conditions so that $|\psi_{\vec k}\rangle$ and $|\chi_{\vec k}\rangle$ agree outside the ion core.

Heine: ion-core region $\to$ square well,

$$
U=\begin{cases}-A_l, & r\le a_M,\\[2pt] -\dfrac{Ze^2}{r}, & r>a_M.\end{cases}
$$

![Figure 22](/posts/solid-state-physics-note-3/fig_22.png)

## 4.7　Density of States

Energy levels in a solid are quasi-continuously distributed and can be fully described by a **density of states**: uniform in $\vec k$-space, while with $E$ as the independent variable one uses the **density of states** (DOS) in energy. For a given band

$$
N_n(E)=\frac{2V}{(2\pi)^3}\int_{\Omega^*}d^3k\,\delta\big[E-E_n(\vec k)\big]\qquad(\text{factor 2 from spin; }\Omega^*\text{: reciprocal-lattice primitive cell}).
$$

Using constant-energy surfaces:

$$
\delta(E-E_n(\vec k))\,d^3k=dS_E\,dq_\perp\,\delta(E-E_n)=dS_E\frac{dE\,\delta(E-E_n)}{|\nabla_{\vec k}E_n(\vec k)|}\ \longrightarrow\ \frac{dS_E}{|\nabla_{\vec k}E_n(\vec k)|}.
$$

![Figure 23](/posts/solid-state-physics-note-3/fig_23.png)

Hence

$$
N_n(E)=\begin{cases} \dfrac{2V}{(2\pi)^3}\displaystyle\iint\frac{dS_E}{|\nabla_{\vec k}E_n(\vec k)|}, & 3\mathrm D,\\[10pt] \dfrac{2S}{(2\pi)^2}\displaystyle\int\frac{dl_E}{|\nabla_{\vec k}E_n(\vec k)|}, & 2\mathrm D,\\[10pt] \dfrac{2L}{2\pi}\,\dfrac{2}{|dE_n/dk|_E}, & 1\mathrm D. \end{cases} \qquad\text{total DOS}\quad N(E)=\sum_nN_n(E).
$$

### 4.7.1　Density of States of Free Electrons

$E(\vec k)=\frac{\hbar^2k^2}{2m}$, $|\nabla_{\vec k}E(\vec k)|=\frac{\hbar^2k}{m}=\frac{\hbar}{m}\sqrt{2mE}$, so

$$
N(E)=\frac{2V}{(2\pi)^3}\int\frac{dS}{|\nabla_{\vec k}E(\vec k)|}=\frac{V}{2\pi^2}\Big(\frac{2m}{\hbar^2}\Big)^{3/2}\sqrt E , \qquad N(E)\propto\begin{cases}\sqrt E, & 3\mathrm D\\ 1, & 2\mathrm D\\ 1/\sqrt E, & 1\mathrm D\end{cases}
$$

The DOS of low-lying excitations contributes most to the low-temperature partition function: low-lying excited states have a high probability of being thermally excited $\hookrightarrow$ large $N(E\to0)$ means large fluctuations and little order. **The DOS of low-lying excitations determines the degree of order & phase transitions of a system**. For a free electron gas:

- 1D: $N(E\to0)\to\infty$, large fluctuations, no long-range order;

- 2D: $N(E\to0)\to\text{Const}$, quasi-long-range order (K–T transition);

- 3D: $N(E\to0)\to0$.

In real problems, $\{\mathrm{C{=}H}\}$ polyacetylene is regarded as a **quasi-one-dimensional** chain molecule. Quasi-1D systems: weak coupling between the wavefunctions of neighboring chains; phenomena: Peierls instability, Kohn anomaly. Semiconductor inversion layers, heterostructures, and monolayers of electrons adsorbed on liquid-He surfaces are regarded as **two-dimensional electron gas** systems; phenomena: quantum Hall effect, K–T transition, fractional statistics.

### 4.7.2　Density of States of Band Electrons

This depends on the approximation used to compute the bands.

**Example 9** s-electron band of a 3D tight-binding cubic crystal　 In tight binding, the band index $n$ follows the same classification as the levels of the isolated atom.

$$
E_s(\vec k)=E_s-J_0-2J_1(\cos k_xa+\cos k_ya+\cos k_za)\qquad(\text{}J_1\text{ isotropic: s electrons}).
$$

Expanding near the minimum $E_{s,\min}=E_s-J_0-6J_1$:

$$
\begin{aligned}E_s(\vec k\to0)&=E_s-J_0-6J_1+a^2J_1(k_x^2+k_y^2+k_z^2)=E_s-J_0-6J_1+a^2J_1k^2\\&=E_{s,\min}+\frac{\hbar^2}{2m^*_-}k^2,\qquad m^*_-=\frac{\hbar^2}{2a^2J_1}\ (\text{effective mass at the band bottom}).\end{aligned}
$$

The density of states near this point:

$$
N(E)=\frac{2V}{(2\pi)^3}\int\frac{dS_E}{|\nabla_{\vec k}E(\vec k)|}=\frac{V}{2\pi^2}\Big(\frac{2m^*_-}{\hbar^2}\Big)^{3/2}(E-E_{\min})^{1/2}.
$$

Expanding near the maximum $E_{s,\max}=E_s-J_0+6J_1$:

$$
E_s\Big(\vec k\to\big(\pm\tfrac{\pi}{a},\pm\tfrac{\pi}{a},\pm\tfrac{\pi}{a}\big)\Big)=E_{\max}-a^2J_1(\delta k_x^2+\cdots)=E_{\max}+\frac{\hbar^2}{2m^*_+}\delta k^2,
$$

$$
m^*_+=-\frac{\hbar^2}{2a^2J_1}\ (\text{effective mass at the band top}),
$$

$$
N(E)=\frac{V}{2\pi^2}\Big(\frac{2|m^*_+|}{\hbar^2}\Big)^{3/2}(E_{\max}-E)^{1/2}.
$$

Near the extrema, the spectrum and the DOS agree with those of a free electron gas.

In general

$$
N(E)=\frac{V}{(2\pi)^3aJ_1}\int\frac{dS_E}{\sqrt{\sin^2k_xa+\sin^2k_ya+\sin^2k_za}} .
$$

At every point where $|\nabla_{\vec k}E(\vec k)|=0$, a singularity appears: a **van Hove singularity**. $\vec k=(\frac{\pi}{a},0,0)$ and $\vec k=(\frac{\pi}{a},\frac{\pi}{a},0)$: 2 kinds of saddle points. At a van Hove singularity, the first derivative of $N(E)$ is discontinuous.

![Figure 24](/posts/solid-state-physics-note-3/fig_24.png)

---

## Part.2　Free Electron Gas, Semiclassical Motion of Bloch Electrons, Limitations of Band Theory

Finally worked out today after a long break, and I've totally regressed😣

But at least I worked out and got a long-overdue dose of dopamine😄

I just took the electrodynamics exam and bombed it, because right before the exam I was skimming general relativity. But GR is really fun: even though I can never remember all that tensor juggling, running into fancy things I'd heard of before, like the "Schwarzschild solution" and "the precession of Mercury", is still sooo exciting.

Lately I also want to learn QFT and such, but my abilities are limited; I feel I have to catch up on group theory and Quantum Mechanics (2) before I can go on TAT

Finals are coming and I still have to take the TOEFL. Let's gooo!

(P.S. I haven't studied solid state in ages QAQ)

## Chap. 5　Electron Theory of Metals

First, on to Chap. 5, the electron theory of metals.

## 5.1　Free Electron Fermi Gas

### 5.1.1　Fermi–Dirac Distribution

Physical properties of metals $\longrightarrow$ conduction-band electrons. In the single-electron approximation (the other electrons become a mean-field potential), the conduction electrons can be regarded as a **system of approximately independent particles**. There is a series of eigenstates for the electrons (determined by band theory), and macroscopically the electrons are distributed over these eigenstates according to the Fermi–Dirac distribution (in equilibrium):

$$
f(E)=\frac{1}{e^{(E-E_F)/k_BT}+1} .
$$

This gives the probability that a quantum state of energy $E$ is occupied by an electron (just 1, because of the Pauli principle). Normalization:

$$
\sum_{\text{all quantum states}}f(E)=N\ (\text{total number of electrons}),
$$

Turning the sum over states (sum over levels) into an integral over $E$, by band theory

$$
\int_0^\infty f(E)N(E)\,dE=N .
$$

The normalization condition determines the **Fermi energy** $E_F$ (i.e. the chemical potential $\mu(T)$).

### 5.1.2　Ground-State ($T=0$ K) Distribution Function $f_0(E)$ & Fermi Energy $E_F^0$ of the Free Electron Gas

$$
T=0:\qquad f_0(E)=\begin{cases}1, & E\le E_F^0\\ 0, & E>E_F^0\end{cases}=H(E_F^0-E).
$$

States with $E\le E_F^0$ are all filled, states with $E>E_F^0$ are all empty, and $E_F^0$ is the highest energy of the valence electrons. We have $-\frac{\partial f_0}{\partial E}=-H'(E_F^0-E)=\delta(E_F^0-E)$.

For the free electron gas $E(\vec k)=\frac{\hbar^2k^2}{2m}$, $N(E)=\frac{V}{2\pi^2}\big(\frac{2m}{\hbar^2}\big)^{3/2}\sqrt E$, so

$$
N=\int_0^\infty f_0(E)N(E)\,dE=\frac{V}{2\pi^2}\Big(\frac{2m}{\hbar^2}\Big)^{3/2}\int_0^{E_F^0}\sqrt E\,dE ,
$$

> **[Fermi energy of the free electron gas at 0 K]**
> 
> $$E_F^0=\frac{\hbar^2}{2m}\Big(\frac{3\pi^2N}{V}\Big)^{2/3}=\frac{\hbar^2}{2m}(3\pi^2n)^{2/3},$$
>
> The 0 K Fermi energy depends only on the number density $n$.
>

Ground-state energy $U_0=\int_0^\infty EN(E)f_0(E)\,dE$; mean electron energy $\bar\varepsilon_0=\frac{U_0}{N}=\frac35E_F^0$. Zero-temperature pressure:

$$
p_0=-\Big(\frac{\partial F_0}{\partial V}\Big)_T=-\Big(\frac{\partial(U-TS)}{\partial V}\Big)_{T=0\,\mathrm K}=-\Big(\frac{\partial U_0}{\partial V}\Big)=\frac23\frac{U_0}{V}=\frac25nE_F^0 .
$$

For a typical metal, $n\sim10^{23}/\mathrm{cm}^3$, $m\sim10^{-27}$ g, $E_F^0\sim1.6$ eV, $\bar v_0\sim10^8$ cm/s, $p_0\sim10^{10}$ Pa: **the pressure is huge**.

### 5.1.3　Excited-State ($T\neq0$ K) Fermi Energy $E_F$

The ground-state Fermi energy $E_F^0$ is very high, $T_F=E_F^0/k_B\sim50000$ K; typically $T/T_F\sim10^{-2}$, so the state differs very little from the ground state.

$$
f(E)=\frac{1}{e^{(E-E_F)/k_BT}+1}=\begin{cases}1, & E-E_F\ll-k_BT\quad(e^{(E-E_F)/k_BT}\to0)\\ 1/2, & E=E_F\\ 0, & E-E_F\gg k_BT\quad(e^{(E-E_F)/k_BT}\to\infty)\end{cases}
$$

and

$$
-\frac{\partial f(E)}{\partial E}=\frac{1}{k_BT}\,\frac{1}{\big(e^{(E-E_F)/k_BT}+1\big)\big(e^{-(E-E_F)/k_BT}+1\big)}\approx\delta(E-E_F).
$$

So the normalization condition $\int_0^\infty f(E)N(E)\,dE=N$ can be approximated: let $Q(E)=\int_0^EN(E')\,dE'$, $Q'(E)=N(E)$; then

$$
N=\int_0^\infty f(E)N(E)\,dE=\int_0^\infty f(E)\,d\big(Q(E)\big)=f(E)Q(E)\Big|_0^\infty-\int_0^\infty Q(E)f'(E)\,dE .
$$

Since $f(\infty)=Q(0)=0$, $N=\int_0^\infty Q(E)\big(-f'(E)\big)dE$. $-f'(E)\approx\delta(E_F-E)$ is large only near $E_F$, so we can expand $Q(E)$ around $E_F$

$$
Q(E)\approx Q(E_F)+Q'(E_F)(E-E_F)+\tfrac12Q''(E_F)(E-E_F)^2+\cdots
$$

Hence

$$
\begin{aligned} N&\approx Q(E_F)\int_{-\infty}^{+\infty}\Big(-\frac{\partial f}{\partial E}\Big)dE \\&\quad+Q'(E_F)\underbrace{\int_{-\infty}^{+\infty}(E-E_F)\frac{1}{k_BT}\frac{1}{\big(e^{(E-E_F)/k_BT}+1\big)\big(e^{-(E-E_F)/k_BT}+1\big)}dE}_{\text{odd function}\ =0}\\ &\quad+\frac12Q''(E_F)\int_{-\infty}^{+\infty}(E-E_F)^2\frac{1}{k_BT}\frac{1}{\big(e^{(E-E_F)/k_BT}+1\big)\big(e^{-(E-E_F)/k_BT}+1\big)}dE\\ &=Q(E_F)+\frac12N'(E_F)(k_BT)^2\underbrace{\int_{-\infty}^{+\infty}\frac{\xi^2d\xi}{(e^\xi+1)(e^{-\xi}+1)}}_{=\pi^2/3}\\ &=Q(E_F)+\frac{\pi^2}{6}N'(E_F)(k_BT)^2 , \end{aligned}
$$

where the first term $=\big(f(0)-f(\infty)\big)Q(E_F)=Q(E_F)$. Since $E_F$ is very close to $E_F^0$, expand to order $(k_BT)^2$:

$$
N\approx\underbrace{Q(E_F^0)}_{=N}+(E_F-E_F^0)Q'(E_F^0)+\frac{\pi^2}{6}Q''(E_F^0)(k_BT)^2 ,
$$

Hence

> **[Fermi energy at finite temperature]**
> 
> $$E_F=E_F^0-\frac{\pi^2}{6}\frac{Q''(E_F^0)}{Q'(E_F^0)}(k_BT)^2=E_F^0-\frac{\pi^2}{6}\frac{N'(E_F^0)}{N(E_F^0)}(k_BT)^2 .$$
>

Since $N(E)\propto\sqrt E$ (3D),

$$
E_F=E_F^0\Big[1-\frac{\pi^2}{12}\Big(\frac{k_BT}{E_F^0}\Big)^2\Big].
$$

The free electron Fermi gas is **strongly degenerate**, very different from the MB distribution. The condition is

$$
E_F(T)\approx E_F^0\gg k_BT\qquad\text{or}\qquad n\gg n_{\text{crit}}=\frac{1}{3\pi^2}\Big(\frac{2mk_B}{\hbar^2}\Big)^{3/2}T^{3/2}.
$$

### 5.1.4　Heat Capacity of the Free Electron Gas

$U(T)=\int_0^\infty EN(E)f(E)\,dE$; compute it with a similar approximation: let $R(E)\equiv\int_0^EE'N(E')\,dE'$, $R'(E)=EN(E)$, giving

$$
U(T)=\int_0^\infty f(E)\,d\big(R(E)\big)=f(E)R(E)\Big|_0^\infty+\int_0^\infty R(E)\big(-f'(E)\big)dE .
$$

$f(\infty)=0$, $R(0)=0$, so $U(T)=\int_0^\infty R(E)\big(-f'(E)\big)dE$. Similarly,

$$
U(T)=R(E_F^0)+(E_F-E_F^0)R'(E_F^0)+\frac{\pi^2}{6}R''(E_F^0)(k_BT)^2 ,
$$

$$
E_F^0-E_F\approx\frac{\pi^2}{12E_F^0}(k_BT)^2,\qquad R'(E_F^0)=E_F^0N(E_F^0),\qquad R''(E_F^0)=N(E_F^0)+E_F^0N'(E_F^0).
$$

From $N(E)\propto\sqrt E$ we get

$$
U(T)=U_0+\underbrace{\frac{\pi^2}{6}N(E_F^0)(k_BT)^2}_{\text{thermal excitation energy}} .
$$

**Qualitative analysis**: at temperature $T$, only electrons near $E_F^0$, within a range of $k_BT$, are thermally excited: number of excitations $\sim N(E_F^0)k_BT$, excitation energy $\sim k_BT$ (adding the factor $\frac{\pi^2}{6}$ gives $U(T)$).

![Figure 25](/posts/solid-state-physics-note-3/fig_25.png)

*Labels: 热激发 = thermal excitation.*

Specific heat:

$$
C_V=\Big(\frac{\partial U}{\partial T}\Big)_V=\frac{\pi^2}{3}N(E_F^0)k_B^2T,\qquad N(E_F^0)=\frac{V}{2\pi^2}\Big(\frac{2m}{\hbar^2}\Big)^{3/2}\sqrt{E_F^0}=\frac{3N}{2E_F^0},
$$

> **[Specific heat of the free electron gas]**
> 
> $$C_V=\frac{\pi^2}{2}Nk_B\frac{T}{T_F}.$$
>

This also explains why there is no electronic translational part $\frac32nk_B$ in the specific heat of solids: at room temperature $T/T_F^0\sim1\%$, and only electrons at the Fermi surface are thermally excited, so $C_V^{\text{electron}}$ contributes very little to $C_V^{\text{total}}$.

$$
C_V^{\text{total}}=C_V^{\text{lattice}}+C_V^{\text{electron}}\xrightarrow{\ T\to0\ }\gamma T+bT^3,\qquad \gamma=\frac{\pi^2}{2}\frac{Nk_B}{T_F},\quad b=\frac{12}{5}\pi^4\frac{Nk_B}{\Theta_D^3},
$$

where as $T\to0$, $C_V^{\text{lattice}}\propto T^3$ and $C_V^{\text{electron}}\propto T$. $\gamma T=bT^3$: the characteristic temperature separating the regimes where $C_V^{\text{lattice}}$ or $C_V^{\text{electron}}$ dominates at very low temperature:

$$
T^c=\sqrt{\frac{5}{24\pi^2}\frac{\Theta_D^3}{T_F}},\qquad\text{e.g.}\ T^c_{\mathrm{Cu}}=4.6\,\mathrm K .
$$

$\frac{C_V}{T}=\gamma+bT^2$, so with slope $b$ and intercept $\gamma$, a straight-line fit gives $\gamma$ and $b$.

Many metals agree well with the free-electron-gas model; transition metals agree poorly $\to$ the free electron gas model is too crude.

Element; $\gamma_{\exp}$/(mJ mol$^{-1}$ K$^{-2}$); $\gamma_{\exp}/\gamma_{\text{free}}$; Element; $\gamma_{\exp}$/(mJ mol$^{-1}$ K$^{-2}$); $\gamma_{\exp}/\gamma_{\text{free}}$.

Li; 1.6; 2.2; Bi; 0.08; 0.045.

Na; 1.4; 1.3; Sb; 0.11; 0.067.

K; 2.1; 1.3; Ti; 3.4; 6.1.

Cu; 0.70; 1.4; V; 9.3; 16.

Ag; 0.65; 1.0; Cr; 1.4; 1.8.

Au; 0.73; 1.1; Mn ($\gamma$ phase); 9.2; 15.

Mg; 1.3; 1.3; Fe; 5.0; 8.0.

Al; 1.4; 1.5; Co; 4.7; 7.1.

Pb; 3.0; 2.0; Ni; 7.0; 11.

.

Experimental electronic specific-heat coefficients $\gamma_{\exp}$ of some metallic elements, compared with the free-electron-gas values $\gamma_{\text{free}}$ (for the transition metals, $\gamma_{\text{free}}$ is computed with $Z$ taken as 1 for Cr and $Z=2$ for all others).

The periodic potential must be taken into account to get the exact (rather than free-electron-gas) density of states $N(E_F^0)$: $N(E_F^0)$ differs from metal to metal; but in the free electron gas, $N(E_F^0)=\frac{V}{2\pi^2}\big(\frac{2m}{\hbar^2}\big)^{3/2}\sqrt{\frac{\hbar^2}{2m}\big(\frac{3\pi^2N}{V}\big)^{2/3}}$ is completely fixed.

Transition metals: partially filled s and d bands $\to$ narrow bands of inner-shell electrons; the 5 d bands overlap, giving a large DOS; moreover the d and s bands overlap strongly, and $E_F^0$ lies within the d bands. So transition metals have a very large $N(E_F)$ and a large electronic heat capacity.

Since the 1970s, high-$\gamma$ alloys have been found with very large $N(E_F)$ and **large electron effective mass $m^*$**, hence called **heavy fermions**.

![Figure 26](/posts/solid-state-physics-note-3/fig_26.png)

## 5.2　Fermi Surface of Metals

The surface in $\vec k$-space on which $E(\vec k)=E_F$; at $T=0$ K, $E_F$ is the boundary between occupied and unoccupied electron states.

Back to Chapter 4.

## 4.8　Dynamical Properties of Bloch Electrons

So far we have discussed the eigenstates and eigenenergies of a single electron in a periodic potential (solving the stationary Schrödinger equation in a periodic potential). This is very useful:

- we can then use statistical physics to discuss the equilibrium distribution of electrons (over energy);

- we can also discuss quantum transitions due to external fields (thermal excitation, optical absorption).

When discussing the behavior of electrons in external fields, the **external potential $U$** must also be taken into account. The electron states and energies then change with $t$, and we must solve the **TDSE** including the external potential:

$$
-\frac{\hbar}{i}\frac{\partial\psi}{\partial t}=(\hat H+U)\psi\quad(U\ \text{is the external field}),
$$

$$
\hat H=T+V=-\frac{\hbar^2}{2m}\nabla^2+V(\vec r),\quad V(\vec r)=V(\vec r+\vec R_l)\ (\text{periodic crystal potential}).
$$

Ways to handle this problem:

- expand $\psi$ in the eigenfunctions: the **Bloch representation**;

- or use the Bloch functions to define a complete set of localized Wannier functions: the **Wannier representation**.

In some cases, however, the electron can be treated as a **classical particle**.

### 4.8.1　Semiclassical Approximation for Electrons

① **Wave packets and electron position**. In a crystal $\longrightarrow$ electron eigenstate $\vec k$ with eigenenergy $E(\vec k)$ (Bloch eigenstate): the wave vector is completely definite and the position completely indefinite. In reality: a **wave packet** formed from $(\vec k-\Delta\vec k,\vec k+\Delta\vec k)$.

$$
\text{Bloch eigenstate}\quad\psi^n_{\vec k}(\vec r,t)=e^{i[\vec k\cdot\vec r-E_n(\vec k)t/\hbar]}u^n_{\vec k}(\vec r) \ \xrightarrow{\ \text{wave packet}\ }
$$

$$
\psi^n_{\vec k}(\vec r,t)=\frac{1}{\Delta k}\int_{k_0-\frac{\Delta k}{2}}^{k_0+\frac{\Delta k}{2}}u^n_{\vec k}(\vec r)\exp\Big[i\Big(\vec k\cdot\vec r-\frac{E_n(\vec k)}{\hbar}t\Big)\Big]dk
$$

($\vec k$ is quasi-continuous, so we can integrate). $u^n_{\vec k}(\vec r)$ varies slowly with $\vec k$; let $\delta\vec k=\vec k-\vec k_0$:

$$
\psi^n_{\vec k}(\vec r,t)=\frac{u^n_{\vec k_0}(\vec r)}{\Delta k}\exp\Big(i\Big(\vec k_0\cdot\vec r-\frac{E_n(\vec k_0)}{\hbar}t\Big)\Big) \int_{-\frac{\Delta k}{2}}^{\frac{\Delta k}{2}}\exp\Big\{i\Big[\delta\vec k\cdot\Big(\vec r-\frac{\nabla_{\vec k}E_n(\vec k)|_{\vec k_0}}{\hbar}t\Big)\Big]\Big\}d(\delta\vec k).
$$

Written as a triple integral:

$$
\psi^n_{\vec k}(\vec r,t)\approx\psi^n_{\vec k_0}(\vec r,t)\prod_{i=1}^3\frac{\sin\big(\frac{\Delta k_i}{2}\xi_i\big)}{\frac{\Delta k_i}{2}\xi_i}=\psi^n_{\vec k_0}(\vec r,t)\,\underbrace{A(\vec r,t)}_{\text{wave packet}}, \qquad \xi_i=x_i-\frac1\hbar\Big(\frac{\partial E_n(\vec k)}{\partial k_i}\Big)_{\vec k_0}t ,
$$

$$
{}|\psi^n_{\vec k}(\vec r,t)|^2=|\psi^n_{\vec k_0}(\vec r,t)|^2\,|A(\vec r,t)|^2 .
$$

![Figure 27](/posts/solid-state-physics-note-3/fig_27.png)

> **[Center and velocity of the wave packet]**
>
> Center position $\bar{\vec r}=\frac1\hbar\nabla_{\vec k}E_n(\vec k)\big|_{\vec k_0}t$, velocity $\bar{\vec v}=\nabla_{\vec k}E_n(\vec k)\big|_{\vec k_0}/\hbar=\frac1m\langle\vec k|\hat{\vec p}|\vec k\rangle$.

Uncertainty in $k$: $|\Delta k|$; uncertainty in $r$: $\frac{2\pi}{|\Delta k|}$.

### 4.8.2　Motion of a Wave Packet in an External Field; Quasi-Momentum of Bloch Electrons

Ehrenfest Thm: $\dfrac{d\langle A\rangle}{dt}=\dfrac{i}{\hbar}\langle[H,A]\rangle$.

**1D**: $T(a)\psi_k(x)=e^{ika}\psi_k(x)$. This is usually a result for a single band (fixed $n$, i.e. $\psi^n_k(\vec r)$ is an eigenfunction), but it still holds for a combination of several bands with the same $k$, as long as $\vec k$ is the same wave vector in the reduced zone.

**Uniform external force**: $H=H_0-Fx$, where $H_0$ is the single-electron Hamiltonian in the periodic potential without external force, with $[H_0,T]=0$ ($T$ is the translation operator).

$$
[\hat H,T(a)]=\hat HT(a)-T(a)\hat H=\hat HT(a)-(\hat H-Fa)T(a)=Fa\,\hat T(a),
$$

Hence

$$
\frac{d\langle T\rangle}{dt}=\frac{i}{\hbar}\langle[\hat H,\hat T(a)]\rangle=\frac{iFa}{\hbar}\langle T\rangle , \qquad \langle T\rangle^*\frac{d\langle T\rangle}{dt}=\frac{iFa}{\hbar}|\langle T\rangle|^2,\quad \langle T\rangle\frac{d\langle T\rangle^*}{dt}=-\frac{iFa}{\hbar}|\langle T\rangle|^2,
$$

so $\dfrac{d|\langle T\rangle|^2}{dt}=0$. This is the equation of a circle in the complex plane (whose real and imaginary axes represent the real and imaginary parts of the eigenvalue of $\hat T$). If initially $\psi_k$ is a Bloch wave satisfying periodic boundary conditions, $|\langle T\rangle|^2=e^{ika}\cdot e^{-ika}=1$; after the force acts, $|\langle T\rangle|^2=\text{Const}=1$, so $\langle T\rangle$ **moves along the unit circle** in the complex plane. Write

$$
\langle T\rangle=e^{ik(t)a}\quad\&\quad\frac{d\langle T\rangle}{dt}=\frac{i}{\hbar}(Fa)\langle T\rangle\quad\Longrightarrow\quad ia\frac{dk(t)}{dt}=\frac{iFa}{\hbar},
$$

> **[Equation of motion for the quasi-momentum]**
> 
> $$\hbar\frac{dk(t)}{dt}=\hbar\dot k(t)=F\qquad(\text{rate of change of momentum}=\text{external force}),\qquad\text{similarly in 3D}\ \hbar\dot{\vec k}(t)=\vec F .$$
>

This is **similar** to the classical case, but $\vec k$ is the **crystal momentum**: the electron's momentum does not change this way, because the lattice also acts on it. Viewed as a whole, the mechanical momentum of the entire electron–lattice system changes at the rate $\vec F$.

### 4.8.3　Acceleration & Effective Mass

The above gives the momentum formulation of Bloch-electron dynamics. In the semiclassical approximation one can still use the position formulation; for the group velocity,

$$
\frac{d\vec v}{dt}=\frac1\hbar\frac{d}{dt}\nabla_{\vec k}E(\vec k)=\frac1\hbar\Big(\frac{d\vec k}{dt}\cdot\nabla_{\vec k}\Big)\nabla_{\vec k}E(\vec k)=\Big(\vec F\cdot\frac{1}{\hbar^2}\nabla_{\vec k}\Big)\nabla_{\vec k}E(\vec k),
$$

This gives the relation between the mean acceleration & the external force. Comparing with Newton's equation: the **effective mass** $\{m^{-1}\}=\frac{1}{\hbar^2}\nabla_{\vec k}\nabla_{\vec k}E(\vec k)$. The effective mass defined this way is a second-rank tensor and can be written in components:

> **[Effective-mass tensor]**
> 
> $$\Big(\frac{1}{m^*}\Big)_{\alpha\beta}=\frac{1}{\hbar^2}\frac{\partial^2E(\vec k)}{\partial k_\alpha\partial k_\beta},\qquad \frac{dv_\alpha}{dt}=\Big(\frac{1}{m^*}\Big)_{\alpha\beta}F_\beta .$$
>

Since the order of differentiation can be exchanged $\to$ $(\frac{1}{m^*})_{\alpha\beta}=(\frac{1}{m^*})_{\beta\alpha}$ $\to$ it can be diagonalized. In principal-axis coordinates

$$
\frac{1}{m^*_{\alpha\alpha}}=\frac{1}{\hbar^2}\frac{\partial^2E(\vec k)}{\partial k_\alpha^2},\qquad m^*_{\alpha\alpha}\frac{dv_\alpha}{dt}=F_\alpha .
$$

**Example 10** Tight-binding s-electron band of an sc crystal　 $E_s(\vec k)=E_s-J_0-2J_1(\cos k_xa+\cos k_ya+\cos k_za)$; it is easy to see that $k_x,k_y,k_z$ are already the principal axes, so

$$
m^*_{\alpha\alpha}=\frac{\hbar^2}{2a^2J_1}(\cos k_\alpha a)^{-1}.
$$

1.  Band bottom $\vec k=(0,0,0)$: $m^*_{\alpha\alpha}=\frac{\hbar^2}{2a^2J_1}$, a positive scalar;

2.  Band top $\vec k=(\pm\frac{\pi}{a},\pm\frac{\pi}{a},\pm\frac{\pi}{a})$: $m^*_{\alpha\alpha}=-\frac{\hbar^2}{2a^2J_1}$, a negative scalar;

3.  Saddle point $\vec k=(\pm\frac{\pi}{a},0,0)$: $m^*_{xx}=-\frac{\hbar^2}{2a^2J_1}$, $m^*_{yy}=m^*_{zz}=\frac{\hbar^2}{2a^2J_1}$.

**Note**: so the response of electrons to external fields depends on the band structure. Wide band: $E(\vec k)$ varies strongly with $\vec k$ $\to$ small $m^*$; narrow band: the opposite. From the tight-binding viewpoint: outer-shell electron wavefunctions overlap a lot, $J_1$ is large, the band is wide and the effective mass $m^*$ is small; inner-shell electrons have larger $m^*$ and are **more strongly localized**.

### 4.8.4　Physical Meaning of the Semiclassical Approximation

The external field appears as a **force** in the equations for the change of $\vec r$ (wave-packet position) and $\vec k$ (wave vector). This requires the external field to vary slowly in space and time compared with the wave-packet scale (the field is nearly constant over one wave packet; over one period ……), which the periodic potential of the internal field cannot satisfy, or rather the Bloch electron already accounts for the periodic potential $\longrightarrow$ a **partially classical treatment**: the external field is treated classically, the periodic ionic potential quantum mechanically.

## 4.9　Semiclassical Motion of Bloch Electrons in a Constant Electric Field

Semiclassical equation of motion $\hbar\dfrac{d\vec k}{dt}=-e\vec E$, $\vec k(t)=\vec k(0)-\dfrac{e\vec E}{\hbar}t$: the wave vector of every electron moves opposite to $\vec E$ at the same rate.

1.  Free electrons, no internal potential, no bands: $E(\vec k)=\frac{\hbar^2k^2}{2m}$, so $\vec v(\vec k)=\frac{\hbar\vec k}{m}$, $\vec v(t)=\frac{\hbar}{m}\vec k(0)-\frac{e\vec E}{m}t$, and the electron is accelerated indefinitely.

2.  Bloch electrons: $\vec v(\vec k(t))=\vec v\big[\vec k(0)-\frac{e\vec E}{\hbar}t\big]$, $\vec v(\vec k)=\frac1\hbar\nabla_{\vec k}E(\vec k)$, with a complicated band structure.

Since $\vec v(\vec k)$ and $E(\vec k)$ are both periodic functions in $\vec k$-space, if $\vec E\parallel\vec K_n$, then $\vec v(\vec k(t))$ **oscillates in time**.

Take the 1D case as an example: at $t=0$, $k=0$ and $m^*>0$, so as $k$ grows, $v(k)$ grows; after passing point $A$, $m^*<0$, and $k$ keeps growing but $v(k)$ decreases. After crossing the 1BZ, $C$ and $C'$ are equivalent, and the electron moves cyclically in $k$-space. **This behavior is caused by the periodic field**, specifically through the band $E(\vec k)$.

![Figure 28](/posts/solid-state-physics-note-3/fig_28.png)

The periodic motion of $\vec v$ leads to an **alternating current**: **Bloch oscillation**,

$$
T_B=\frac{2\pi/d}{eE/\hbar}\quad(2\pi/d:\ \text{zone-boundary spacing along the field}),\qquad 1\mathrm D:\ \omega_B=eEd/\hbar .
$$

### 4.9.2　Collisions, Relaxation Time, Formula for the Conductivity of Metals

Starting from the semiclassical dynamical equations of electrons leads to conclusions that contradict experiment, because semiclassical dynamics gives ballistic equations without any collision mechanism. Free electrons completely ignore scattering by the ion cores; for Bloch electrons the ionic potential is strictly periodic, the resulting Bloch wavefunctions are stationary solutions, and an electron in the state $\psi^n(\vec k)$ has a never-decaying velocity $\frac1\hbar\nabla_{\vec k}E(\vec k)$.

Real crystals always have collisions, which can be described phenomenologically by a **relaxation time** $\tau$ (the mean time between collisions). Bloch oscillations can then only be observed when $\tau\gg T_B$, which requires pure crystals & low temperature. Effective drag:

$$
\hbar\Big(\frac{d}{dt}+\frac1\tau\Big)\delta k=F .
$$

For the free electron gas, $\vec v(\vec k)=\frac{\hbar\vec k}{m}$, and the above becomes $m\big(\frac{d}{dt}+\frac1\tau\big)v_d=F$; in steady state $\frac{d}{dt}\vec v_d=0$, so

$$
\vec v_d=-\frac{e\tau\vec E}{m},\qquad \vec J=n(-e)\vec v_d=\frac{ne^2\tau}{m}\vec E=\sigma\vec E,\qquad \sigma=\frac{ne^2\tau}{m}.
$$

This is a **phenomenological theory valid only for the free electron gas**! For Bloch electrons, since $v=\frac1\hbar\nabla_{\vec k}E(\vec k)$ and there is a band structure, $m^*$, $\tau$ etc. of different particles depend on $\vec k$, and the energy distribution of the electrons must be taken into account.

### 4.9.3　Electrons in a Filled Band Do Not Conduct (a Conclusion of the Semiclassical Equations of Motion)

Band symmetry of solids, $E_n(\vec k)=E_n(-\vec k)$, $\vec v(\vec k)=\frac1\hbar\nabla_{\vec k}E_n(\vec k)$ $\to$ $\vec v(-\vec k)=-\vec v(\vec k)$. The contribution of one band to the current is $\vec I=\sum_{\text{occupied}\,\vec k}-e\vec v(\vec k)$. For a filled band, whenever the state $\vec k$ is occupied, so is $-\vec k$: $-e\vec v(\vec k)+(-e)\vec v(-\vec k)=0$, so there is no contribution.

Now add a constant electric field: $\dot{\vec k}=-\frac1\hbar e\vec E$. All states move with $\dot{\vec k}=-\frac1\hbar e\vec E$, and for a uniformly filled band the uniform symmetry persists $\to$ $I_{\text{tot}}=0$.

### 4.9.4　Nearly Filled Bands & Holes

(For a band with only a few electrons, simply treat the electrons as the carriers.)

① **Holes**. Filled band $\xrightarrow{\text{not completely filled}}$ nearly filled band, e.g. the $\vec k_e$ state is missing:

$$
\vec I=\sum_{\text{filled}\,\vec k}(-e)\vec v(\vec k)=\sum_{\text{all}\,\vec k}(-e)\vec v(\vec k)-(-e)\vec v(\vec k_e)=e\,\vec v(\vec k_e),
$$

which is equivalent to a carrier of charge $+e$ moving with $\vec v(\vec k_e)=\frac1\hbar\nabla_{\vec k}E|_{\vec k_e}$ $\to$ a **hole**. A nearly filled band missing a few electrons $\longrightarrow$ described by just a few holes, simple!

② **Properties of holes**

1.  The $\vec k_e$ electron is missing. Define the total wave vector of the remaining electrons $\sum_{\vec k\neq\vec k_e}\vec k\equiv\vec k_h=-\vec k_e$, and regard this system as one hole: **the hole's wave vector is $-\vec k_e$**.

2.  The hole's energy is $E_h(\vec k_h)=-E_e(\vec k_e)$, with the zero of energy defined as the filled-band state. As in the figure on the right, the origin is put at the band top.

3.  $\vec v_h(\vec k_h)\overset{?}{=}\vec v_e(\vec k_e)$: $\nabla_{\vec k_h}E_h(\vec k_h)=(-\nabla_{\vec k_e})(-E(\vec k_e))$, **hole velocity $=$ velocity of the missing electron**.

4.  $m_h^*=-m_e^*$: $m^*\propto1/\frac{d^2E}{dk^2}$, and the two $E(\vec k)$ have opposite signs; near the top of the valence band $m_e^*<0$, so $m_h^*>0$.

5.  Quasi-classical equation of motion of a hole in external electromagnetic fields:

$$
\hbar\frac{d\vec k_h}{dt}=e\big(\vec E+\vec v_h\times\vec B\big)\qquad(\text{equation of motion of a positive charge}).
$$

![Figure 29](/posts/solid-state-physics-note-3/fig_29.png)

*Labels: 单电子能带） = single-electron band).*

### 4.9.5　Band Characteristics of Conductors, Insulators, and Semiconductors

From the discussion above:

- Conductors: have partially filled bands;

- Insulators: all bands are either completely filled or completely empty;

- Semiconductors: at 0 K all bands are completely filled / empty, with a very narrow forbidden band; at finite temperature a few electrons from the filled band are excited into the empty band, forming a valence band with a few holes and a conduction band with a few electrons.

For a crystal of $N$ primitive cells, each band can hold $2N$ electrons. Hence

- an **odd number** of valence electrons per primitive cell $\to$ conductor (an integer number of bands cannot be filled: $2N\times\mathbb Z$);

- an **even number** of valence electrons: if bands overlap, a conductor; with a small band gap ($\sim1$ eV), a semiconductor; with a large band gap, an insulator.

e.g.

- Monovalent alkali metals: 1 valence electron $\longrightarrow$ good conductors;

- Divalent alkaline-earth metals: 2 valence electrons, but the s and p bands overlap $\longrightarrow$ metallic behavior;

- Si, Ge: f.c.c. structure, electron configuration $ns^2np^2$, 8 valence electrons, the bands do not overlap, band gap $\sim1$ eV: semiconductors; diamond $\sim5$ eV: insulator.

Band theory successfully explains metals, semiconductors, and insulators, but there are also cases it cannot explain.

## 4.10　Semiclassical Motion of Bloch Electrons in a Constant Magnetic Field

### 4.10.1　Dynamics in a Constant Magnetic Field

Semiclassical dynamics:

$$
\begin{cases}\hbar\dot{\vec k}=-e\vec v(\vec k)\times\vec B,\\[2pt] \vec v(\vec k)=\dot{\vec r}=\dfrac1\hbar\nabla_{\vec k}E(\vec k).\end{cases}
$$

Hence the component of $\vec k$ along $\vec B$ is conserved; at the same time $\vec v\parallel\nabla_{\vec k}E(\vec k)$, so $\dot{\vec k}\perp\nabla_{\vec k}E(\vec k)$, and the electron moves only on the constant-energy surface $\longrightarrow$ it moves along the intersection of the plane perpendicular to $\vec B$ & the constant-energy surface. $\vec v(\vec k)$ points from low energy to high energy (assume $\vec H\parallel k_z$).

In $\vec r$ space the electron orbit spirals around the magnetic field:

$$
\hat B\times\hbar\dot{\vec k}=-eB\big[\dot{\vec r}-\hat B(\hat B\cdot\dot{\vec r})\big]=-eB\,\dot{\vec r}_\perp,\qquad \dot{\vec r}_\perp=\dot{\vec r}-\hat B(\hat B\cdot\dot{\vec r})\ \ (\dot{\vec r}\ \text{projected onto the plane perpendicular to}\ \hat B\ \text{}).
$$

Integrating:

$$
\vec r_\perp(t)-\vec r_\perp(0)=-\frac{\hbar}{eB}\hat B\times\big[\vec k(t)-\vec k(0)\big]=-\frac{\hbar}{eB}\hat B\times\big(\vec k_\perp(t)-\vec k_\perp(0)\big).
$$

$\vec k(t)-\vec k(0)$ lies in the plane perpendicular to $\hat B$, and $\hat B\times\Delta\vec k$ gives a curve similar to the trajectory of $\vec k(t)$ but rotated about $\hat B$ by $-\pi/2$:

> **[Orbits in $r$ space and $k$ space]**
>
> The projection of the $r$-space electron orbit onto the plane perpendicular to $\hat B$ is **similar** to the $k$ orbit (scale $\frac{\hbar}{eB}$, rotated by $-\pi/2$).

For free electrons the constant-energy surfaces are spheres $\to$ the $k$-space orbits are circles cut out by planes, i.e. closed orbits; but the constant-energy surfaces of Bloch electrons are generally not spherical $\to$ the orbits are not necessarily circles, nor necessarily closed.

The time to go from $\vec k_1$ to $\vec k_2$ along an orbit is

$$
t_2-t_1=\int_{k_1}^{k_2}\frac{dk}{|\dot{\vec k}|},\qquad |\dot{\vec k}|=\frac{eB}{\hbar^2}\big|\nabla_{\vec k}E(\vec k)_\perp\big|\ (\text{component perpendicular to}\ \vec B\ \text{}),
$$

hence

$$
t_2-t_1=\frac{\hbar^2}{eB}\int_{k_1}^{k_2}\frac{dk}{|\nabla_{\vec k}E(\vec k)_\perp|}\qquad(\text{corresponding to the}\ \nabla_{\vec k}E(\vec k)\ \text{perpendicular component}).
$$

From

$$
\delta E=\nabla_{\vec k}E(\vec k)\cdot\delta\vec k=\big|\nabla_{\vec k}E(\vec k)_\perp\big|\,\delta k_\perp
$$

($\delta\vec k$: a step $\delta\vec k$ along some direction; $\perp$: within the plane perpendicular to $\vec B$), $\delta k_\perp$ is the **normal distance** between the constant-energy lines that the neighboring constant-energy surfaces $E$ and $E+\delta E$ cut out perpendicular to $\vec B$; thus, with $|\nabla_{\vec k}E_\perp|$,

$$
t_2-t_1=\frac{\hbar^2}{eB}\frac{1}{\delta E}\int_{k_1}^{k_2}\underbrace{\delta k_\perp dk}_{\text{area element}},\qquad \int_{k_1}^{k_2}\delta k_\perp dk=\delta A_{21}=A_{21}(E+\delta E)-A_{21}(E),
$$

where $A_{21}(E)$ is the area, in the plane perpendicular to $\hat B$, swept by the constant-energy line from $\vec k_1$ to $\vec k_2$.

![Figure 30](/posts/solid-state-physics-note-3/fig_30.png)

Hence

$$
t_2-t_1=\frac{\hbar^2}{eB}\frac{\partial A_{21}}{\partial E},\qquad A_{21}=\frac12\int_{k_1}^{k_2}\hat B\cdot(\vec k\times d\vec k)=\frac12\int_{k_1}^{k_2}d\vec k\cdot(\hat B\times\vec k).
$$

For a closed orbit we can find the period (the constant-energy lines at $E$ and $E+\delta E$ are taken at fixed $k_z$):

> **[Cyclotron period and cyclotron frequency]**
> 
> $$T(E,k_z)=\frac{\hbar^2}{eB}\frac{\partial A(E,k_z)}{\partial E},\qquad \omega_c(E,k_z)=\frac{2\pi eB}{\hbar^2}\Big(\frac{\partial A(E,k_z)}{\partial E}\Big)^{-1}.$$
>

In particular, for the free electron gas the constant-energy surfaces are spheres, so

$$
A(E,k_z)=\pi(k_E^2-k_z^2)=\pi\Big(\frac{2mE}{\hbar^2}-k_z^2\Big),\qquad \frac{\partial A}{\partial E}=\frac{2\pi m}{\hbar^2},\qquad \omega_c=\frac{eB}{m}\ \text{is a constant}.
$$

![Figure 31](/posts/solid-state-physics-note-3/fig_31.png)

For general Bloch electrons, one can define the **cyclotron effective mass** (not the effective mass itself; it also depends on the properties of the orbit):

$$
m_c^*(E,k_z)=\frac{\hbar^2}{2\pi}\frac{\partial A(E,k_z)}{\partial E},\qquad \omega_c(E,k_z)=\frac{eB}{m_c^*(E,k_z)} .
$$

However, when $E(\mathbf k)=\dfrac{\hbar^2k^2}{2m^*}$ near an extremum, the constant-energy surfaces are <u>spheres</u>, and just as for free electrons, $m_c^*(E,k_z)=m^*$.

If $E(\mathbf k)=\dfrac{\hbar^2}{2}\Big(\dfrac{k_x^2}{m_x^*}+\dfrac{k_y^2}{m_y^*}+\dfrac{k_z^2}{m_z^*}\Big)$, and the external field is $\mathbf B=(\alpha\hat x+\beta\hat y+\gamma\hat z)B$, then

$$
A(E,\hat{\mathbf B})=\frac{2\pi}{\hbar^2}\,\frac{E}{\Big(\dfrac{\alpha^2}{m_y^*m_z^*}+\dfrac{\beta^2}{m_z^*m_x^*}+\dfrac{\gamma^2}{m_x^*m_y^*}\Big)^{1/2}},\qquad \frac{1}{m_c^*}=\Big(\frac{m_x^*\alpha^2+m_y^*\beta^2+m_z^*\gamma^2}{m_x^*m_y^*m_z^*}\Big)^{1/2}.
$$

For an ellipsoidal constant-energy surface, the electron cyclotron frequency depends on the orientation of the field.

**Stationary-phase principle.** For a constant-energy surface of general shape, different cross sections correspond to different values of $\omega_c$, and the total effect is a mixture of the contributions of all cross sections. But in non-extremal regions the phase differences cancel each other, and only the extremal regions add up coherently and hence dominate. What experiments observe in these superpositions is mainly the contribution of the extremal orbits.

![Figure 32](/posts/solid-state-physics-note-3/fig_32.png)

*Labels: 极大截面 = maximal cross section, 极小截面 = minimal cross section.*

### 4.10.2　Orbit Quantization

Applying a magnetic field destroys the basic quantization picture of the electron states.

**Free electron gas.** $E(\mathbf k)=\dfrac{\hbar^2}{2m}k^2=\dfrac{\hbar^2}{2m}(k_x^2+k_y^2+k_z^2)$, and the states are labeled by $k_x,k_y,k_z$. If confined to an $L^3$ cube, $k_i=\dfrac{2\pi h_i}{L}$ take discrete values, $h_i\in\mathbb Z$. So the density of $\mathbf k$ in $k$ space is $2L^3/(2\pi)^3$.

Along $k_z$ apply $\mathbf B$; then $k_x,k_y$ are no longer good quantum numbers (the form of the quantization of $k_x,k_y$ changes); there is a new conserved quantity: the angular momentum about $z$.

$$
\underbrace{E(k_z,n)=\frac{\hbar^2}{2m}k_z^2+\Big(n+\frac12\Big)\hbar\omega_c}_{\text{Landau levels}},\qquad \omega_c=\frac{eB}{m}\ \text{(cyclotron frequency of the free electron gas)}.
$$

This divides $k$ space into **Landau tubes** of constant cross section: in the $k_x$–$k_y$ plane, the kinetic energy $\dfrac{\hbar^2}{2m}(k_x^2+k_y^2)$ is quantized in units of $\hbar\omega_c$.

The area difference between adjacent Landau rings is $\pi\Delta(k_x^2+k_y^2)=\dfrac{2\pi eB}{\hbar}$, so the area of an electron's cyclotron orbit in $k$ space is quantized in units of $\dfrac{2\pi eB}{\hbar}$. The eigenstates that were originally distributed with density $2L^3/(2\pi)^3$ gather onto the nearest Landau ring (total energy unchanged).

Roughly, the states <u>between two Landau rings</u> become degenerate onto one Landau ring, with degeneracy

$$
D=\frac{2L^2}{(2\pi)^2}\cdot\Delta A=\frac{eBL^2}{\pi\hbar}.
$$

**Bloch electrons.** For Bloch electrons, however, things get complicated. But periodic motion always obeys the **Bohr–Sommerfeld quantization condition**

$$
\oint_{\mathbf p}\mathbf p\cdot d\mathbf r=(n+\gamma)\,2\pi\hbar,
$$

where $\gamma$ is a phase-correction factor less than 1; for free electrons $\gamma=\tfrac12$.

Electron momentum in a magnetic field: $\left\{\begin{aligned}&\text{mechanical momentum}\quad \hbar\mathbf k\\ &\text{field momentum}\quad -e\mathbf A\end{aligned}\right.$, so $\oint\mathbf p\cdot d\mathbf r=\oint\hbar\mathbf k\cdot d\mathbf r-\oint e\mathbf A\cdot d\mathbf r$.

Since $\hbar\dot{\mathbf k}=-e\,\dot{\mathbf r}\times\mathbf B$, integrating gives $\hbar\mathbf k=-e\,\mathbf r\times\mathbf B+\mathbf C$, so

$$
\oint\hbar\mathbf k\cdot d\mathbf r=-e\oint\Big(\mathbf r\times\mathbf B-\frac{\mathbf C}{e}\Big)\cdot d\mathbf r=e\,\mathbf B\cdot\oint\mathbf r\times d\mathbf r=2e\Phi ,
$$

where $\Phi$ is the magnetic flux enclosed by the orbit in real space. By Stokes' theorem

$$
-e\oint\mathbf A\cdot d\mathbf r=-e\int\nabla\times\mathbf A\cdot d\boldsymbol\sigma=-e\int\mathbf B\cdot d\boldsymbol\sigma=-e\Phi .
$$

Hence

$$
\oint\mathbf p\cdot d\mathbf r=e\Phi=(n+\gamma)\,2\pi\hbar .
$$

So the magnetic flux (enclosed by the real-space orbit) is quantized:

$$
\Phi_n=(n+\gamma)\frac{2\pi\hbar}{e},
$$

i.e. the projection of the real-space orbit onto $\hat{\mathbf B}$ is quantized:

$$
A(n,r_\perp)=\frac{2\pi\hbar}{eB}(n+\gamma).
$$

Since $\mathbf r_\perp(t)-\mathbf r_\perp(0)=-\dfrac{\hbar}{eB}\hat{\mathbf B}\times[\mathbf k(t)-\mathbf k(0)]$, the $\mathbf r$ orbit and the $\mathbf k$ orbit are similar (area goes as length squared):

$$
A(n,k_z)=\Big(\frac{eB}{\hbar}\Big)^2A(n,r_\perp)=\frac{2\pi eB}{\hbar}(n+\gamma).
$$

The $k$-space orbit area is quantized in units of $\dfrac{2\pi eB}{\hbar}$, consistent with the free-electron result.

As a good approximation, take

$$
\frac{\partial A(n,k_z)}{\partial E}=\frac{A(n+1,k_z)-A(n,k_z)}{E_{n+1}(k_z)-E_n(k_z)}, \qquad\text{hence}\quad E_{n+1}(k_z)-E_n(k_z)=\hbar\omega_c .
$$

## 4.11　Motion of Bloch Electrons in Perpendicular Constant Electric and Magnetic Fields

### 4.11.1　Hall Effect and Magnetoresistance

Explanation from the drift-velocity theory of the free electron gas:

$$
m\Big(\frac{d}{dt}+\frac1\tau\Big)\mathbf v=-e(\mathbf E+\mathbf v\times\mathbf B).
$$

In the steady state $\mathbf v=-\dfrac{e\tau}{m}(\mathbf E+\mathbf v\times\mathbf B)$. Taking $\mathbf B$ along $z$ as an example, we get

$$
\left\{\begin{aligned} v_x&=-\frac{e\tau}{m}E_x-\omega_c\tau\,v_y\\ v_y&=-\frac{e\tau}{m}E_y+\omega_c\tau\,v_x\\ v_z&=0 \end{aligned}\right.\qquad \omega_c=\frac{eB}{m}\ \text{is the cyclotron frequency}.
$$

With $\mathbf J=-ne\mathbf v$, we get, in the $x$–$y$ plane, the relation between the current density $\mathbf J$ and the electric field $\mathbf E$:

$$
\begin{pmatrix}J_x\\J_y\end{pmatrix}=\frac{\sigma_0}{1+(\omega_c\tau)^2}\begin{pmatrix}1&-\omega_c\tau\\ \omega_c\tau&1\end{pmatrix}\begin{pmatrix}E_x\\E_y\end{pmatrix}, \qquad \sigma_0\equiv\frac{ne^2\tau}{m}\ \text{is the zero-field conductivity}.
$$

So the conductivity $\sigma$ or the resistivity $\rho$ is a <u>tensor</u>, and $\rho$ is the inverse tensor of $\sigma$:

$$
\begin{pmatrix}E_x\\E_y\end{pmatrix}=\hat\rho\begin{pmatrix}J_x\\J_y\end{pmatrix}=\begin{pmatrix}\dfrac1{\sigma_0}&\dfrac{\omega_c\tau}{\sigma_0}\\[2mm] -\dfrac{\omega_c\tau}{\sigma_0}&\dfrac1{\sigma_0}\end{pmatrix}\begin{pmatrix}J_x\\J_y\end{pmatrix}.
$$

For a rod-shaped conductor $J_y=0$, so

$$
E_y=-\frac{\omega_c\tau}{\sigma_0}J_x=-\frac{B}{ne}J_x .
$$

An electric field transverse to the current appears: the **Hall field** $E_H$.

![Figure 33](/posts/solid-state-physics-note-3/fig_33.png)

Hall angle $\theta_H$: $\tan\theta_H=\dfrac{E_H}{E_\parallel}=\dfrac{E_y}{E_x}\Big|_{J_y=0}=-\omega_c\tau=-\dfrac{eB}{m}\tau$.

> **[Hall coefficient]**
> 
> $$R_H=\frac{E_y}{BJ_x}=-\frac{1}{ne},\qquad\text{i.e.}\quad E_\perp=R_H\cdot B\cdot J_\parallel\quad(B\text{: magnetic field; }J_\parallel\text{: parallel current}).$$
>

**Magnetoresistance**: the change of resistivity caused by an applied magnetic field. In the free-electron-gas model $J_y=0\ \to\ E_x=\dfrac1{\sigma_0}J_x=\rho_0J_x$, i.e. no change. Yet experiments always observe such a change, because the electron-gas drift theory ignores the band structure and assumes all particles share the same $m,\tau$, etc., so that for every particle the Lorentz force cancels the Hall-field force: the **shortcoming of the single-electron model**.

### 4.11.2　Two-Band Model: Hall Effect and Magnetoresistance

In reality, the electrons are not free electrons, and the constant-energy surfaces are not spheres. The velocity $v(\mathbf k)$, the effective mass and the relaxation time depend on the band structure $E(\mathbf k)$, so the total <u>average Hall field</u> cannot balance the Lorentz forces on the different electrons in $\mathbf B$.

In more complicated metals or semiconductors, the transport properties are often determined by several (many) <u>partially filled bands</u>, which correspond to several kinds of carriers.

![Figure 34](/posts/solid-state-physics-note-3/fig_34.png)

**Hall effect & magnetoresistance in the two-band model.** Assumption: the bands are isotropic $\to$ each kind of carrier has a <u>single effective mass</u>. The corresponding equations of motion (quasi-classical):

$$
m_1\Big(\frac{d}{dt}+\frac1{\tau_1}\Big)\mathbf v_1=-e(\mathbf E+\mathbf v_1\times\mathbf B),\qquad m_2\Big(\frac{d}{dt}+\frac1{\tau_2}\Big)\mathbf v_2=-e(\mathbf E+\mathbf v_2\times\mathbf B),
$$

where $\tau_1,\tau_2$ are the average relaxation times. Let $\mathbf B$ point along the $z$ axis and $\mathbf E$ lie in the $x$–$y$ plane; then we can directly reuse the <u>results of the single-band model</u>:

$$
\begin{pmatrix}J_{1x}\\J_{1y}\end{pmatrix}=\frac{\sigma_1}{1+(\omega_1\tau_1)^2}\begin{pmatrix}1&-\omega_1\tau_1\\ \omega_1\tau_1&1\end{pmatrix}\begin{pmatrix}E_x\\E_y\end{pmatrix},\qquad \begin{pmatrix}J_{2x}\\J_{2y}\end{pmatrix}=\frac{\sigma_2}{1+(\omega_2\tau_2)^2}\begin{pmatrix}1&-\omega_2\tau_2\\ \omega_2\tau_2&1\end{pmatrix}\begin{pmatrix}E_x\\E_y\end{pmatrix},
$$

where $\omega_i=\dfrac{eB}{m_i}$, $\sigma_i=\dfrac{n_ie^2\tau_i}{m_i}$, $i=1,2$. The total current is $\mathbf J=\mathbf J_1+\mathbf J_2$:

$$
\begin{pmatrix}J_x\\J_y\end{pmatrix}= \begin{pmatrix} \dfrac{\sigma_1}{1+(\omega_1\tau_1)^2}+\dfrac{\sigma_2}{1+(\omega_2\tau_2)^2} & -\Big(\dfrac{\sigma_1\omega_1\tau_1}{1+(\omega_1\tau_1)^2}+\dfrac{\sigma_2\omega_2\tau_2}{1+(\omega_2\tau_2)^2}\Big)\\[3mm] \dfrac{\sigma_1\omega_1\tau_1}{1+(\omega_1\tau_1)^2}+\dfrac{\sigma_2\omega_2\tau_2}{1+(\omega_2\tau_2)^2} & \dfrac{\sigma_1}{1+(\omega_1\tau_1)^2}+\dfrac{\sigma_2}{1+(\omega_2\tau_2)^2} \end{pmatrix} \begin{pmatrix}E_x\\E_y\end{pmatrix}.
$$

This is the exact expression.

**1. Low field**, $\omega_1\tau_1\ll1$, $\omega_2\tau_2\ll1$ ($\omega\tau=\frac{e\tau}{m}B\propto B$; low field means $B$ is small enough). Set $J_y=0$ (current flows only along $x$); then

$$
\left\{\begin{aligned} J_x&=(\sigma_1+\sigma_2)E_x-(\sigma_1\omega_1\tau_1+\sigma_2\omega_2\tau_2)E_y\\ J_y&=(\sigma_1\omega_1\tau_1+\sigma_2\omega_2\tau_2)E_x+(\sigma_1+\sigma_2)E_y=0 \end{aligned}\right.
$$

From $J_y=0$ we get $E_x=-\dfrac{\sigma_1+\sigma_2}{\sigma_1\omega_1\tau_1+\sigma_2\omega_2\tau_2}E_y$; substituting into the $J_x$ equation:

$$
J_x=-\Big[\frac{(\sigma_1+\sigma_2)^2}{\sigma_1\omega_1\tau_1+\sigma_2\omega_2\tau_2}+(\sigma_1\omega_1\tau_1+\sigma_2\omega_2\tau_2)\Big]E_y ,
$$

or

$$
\underbrace{E_y=E_H}_{\text{Hall field}}=-\frac{1}{\dfrac{(\sigma_1+\sigma_2)^2}{\sigma_1\omega_1\tau_1+\sigma_2\omega_2\tau_2}+(\sigma_1\omega_1\tau_1+\sigma_2\omega_2\tau_2)}\,J_x \approx-\frac{\sigma_1\omega_1\tau_1+\sigma_2\omega_2\tau_2}{(\sigma_1+\sigma_2)^2}J_x .
$$

By the definition of the Hall coefficient,

$$
R_H=\frac{E_y}{BJ_x}=-\frac{\sigma_1\omega_1\tau_1+\sigma_2\omega_2\tau_2}{B(\sigma_1+\sigma_2)^2}=\frac{\sigma_1^2R_1+\sigma_2^2R_2}{(\sigma_1+\sigma_2)^2},
$$

where $R_i=-\dfrac{1}{n_ie}$ is the Hall coefficient when only the $i$-th kind of carrier is present, and $n_i$ is the carrier concentration.

**2. High-field approximation**, $\omega_1\tau_1\gg1$, $\omega_2\tau_2\gg1$. Then

$$
\begin{aligned} J_x&=\Big[\frac{\sigma_1}{(\omega_1\tau_1)^2}+\frac{\sigma_2}{(\omega_2\tau_2)^2}\Big]E_x-\Big[\frac{\sigma_1}{\omega_1\tau_1}+\frac{\sigma_2}{\omega_2\tau_2}\Big]E_y,\\ J_y&=\Big[\frac{\sigma_1}{\omega_1\tau_1}+\frac{\sigma_2}{\omega_2\tau_2}\Big]E_x+\Big[\frac{\sigma_1}{(\omega_1\tau_1)^2}+\frac{\sigma_2}{(\omega_2\tau_2)^2}\Big]E_y=0 . \end{aligned}
$$

Similarly,

$$
R_H=-\frac{1}{B\Big(\dfrac{\sigma_1}{\omega_1\tau_1}+\dfrac{\sigma_2}{\omega_2\tau_2}\Big)}=-\frac{1}{(n_1+n_2)e}=-\frac{1}{n_{\text{eff}}\,e},
$$

where $n_{\text{eff}}=n_1+n_2$ is the total carrier density. At high field the individual character of the carriers no longer shows up.

**Magnetoresistance**: the change of resistivity caused by the external field (we showed that with a single carrier type there is no change). Substituting $J_y=0$ and solving gives

$$
\begin{aligned} \rho=\frac{E_x}{J_x} &=\frac{\dfrac{\sigma_1}{1+(\omega_1\tau_1)^2}+\dfrac{\sigma_2}{1+(\omega_2\tau_2)^2}} {\Big[\dfrac{\sigma_1}{1+(\omega_1\tau_1)^2}+\dfrac{\sigma_2}{1+(\omega_2\tau_2)^2}\Big]^2+\Big[\dfrac{\sigma_1\omega_1\tau_1}{1+(\omega_1\tau_1)^2}+\dfrac{\sigma_2\omega_2\tau_2}{1+(\omega_2\tau_2)^2}\Big]^2}\\ &\overset{\text{writing out }B\text{ explicitly}}{=}\frac{\dfrac{\sigma_1}{1+\mu_1^2B^2}+\dfrac{\sigma_2}{1+\mu_2^2B^2}} {\Big[\dfrac{\sigma_1}{1+\mu_1^2B^2}+\dfrac{\sigma_2}{1+\mu_2^2B^2}\Big]^2+\Big[\dfrac{\sigma_1\mu_1B}{1+\mu_1^2B^2}+\dfrac{\sigma_2\mu_2B}{1+\mu_2^2B^2}\Big]^2}, \end{aligned}
$$

where $\mu_i=\dfrac{e\tau_i}{m_i}$ is the carrier <u>mobility</u>. The resistivity without magnetic field is $\rho_0=\dfrac{1}{\sigma_1+\sigma_2}$, so

$$
\frac{\Delta\rho}{\rho_0}=\frac{\rho-\rho_0}{\rho_0}=\frac{\sigma_1\sigma_2(\mu_1-\mu_2)^2B^2}{(\sigma_1+\sigma_2)^2+(\mu_1\sigma_1+\mu_2\sigma_2)^2B^2}.
$$

Note:

1.  $\Delta\rho$ is always **positive**; only for $\mu_1=\mu_2$ do we have $\Delta\rho=0$;

2.  Low field: $\dfrac{\Delta\rho}{\rho_0}\approx\dfrac{\sigma_1\sigma_2(\mu_1-\mu_2)^2}{(\sigma_1+\sigma_2)^2}B^2$**$\propto B^2$**;

3.  High field: $\dfrac{\Delta\rho}{\rho_0}\approx\dfrac{\sigma_1\sigma_2(\mu_1-\mu_2)^2}{(\mu_1\sigma_1+\mu_2\sigma_2)^2}\ \to$ **saturation**.

![Figure 35](/posts/solid-state-physics-note-3/fig_35.png)

Shortcoming: in reality the carriers have some distribution and things are more complicated, but the features above survive.

**Open orbits & magnetoresistance.** All of the discussion above rests on closed orbits: in the external magnetic field the carriers move along closed orbits in $\mathbf k$ space. But the band structure may make them follow <u>open orbits</u> in $\mathbf k$ space.

For the high-field case ($\mathbf B$ much larger than $\mathbf E$, so that there is almost only $\mathbf B$ and the motion can be treated as under $\mathbf B$ alone), the equation is

$$
\begin{pmatrix}J_x\\J_y\end{pmatrix}=\begin{pmatrix}\sigma_{xx}&\dfrac{1}{R_HB}\\[2mm] -\dfrac{1}{R_HB}&\sigma_{yy}\end{pmatrix}\begin{pmatrix}E_x\\E_y\end{pmatrix},
$$

$$
\sigma_{xx}=\sigma_{yy}=\underbrace{\frac{\sigma_1}{(\omega_1\tau_1)^2}+\frac{\sigma_2}{(\omega_2\tau_2)^2}}_{\text{high-field case}}=\Big(\frac{n_1m_1}{\tau_1}+\frac{n_2m_2}{\tau_2}\Big)\Big/B^2=A/B^2,\qquad \underbrace{R_H=-\frac{1}{n_{\text{eff}}e}}_{\text{high-field case}},
$$

$$
\rho=\frac{E_x}{J_x}=\frac{1}{\sigma_{xx}+1/(R_H^2B^2\sigma_{yy})}\qquad\text{(high-field approximation of the magnetoresistance)}.
$$

If all orbits are closed, $\sigma_{xx}=\sigma_{yy}\to0$, $\rho\approx AR_H^2$, and the magnetoresistance $\to$ saturates.

But for <u>open orbits</u>, the carriers do not perform periodic motion along the $\mathbf E$ direction due to the magnetic field (confinement to closed orbits), and the magnetic field no longer effectively prevents the carriers from gaining energy from the electric field.

If an open orbit in $\mathbf k$ extends along $k_x$, then the orbit in $\mathbf r$ is rotated, within the plane perpendicular to $\mathbf B$ ($k_z$), by $\pi/2$:

![Figure 36](/posts/solid-state-physics-note-3/fig_36.png)

*Labels: 闭轨道 = closed orbit, 空间轨道 = space orbit, 开轨道 = open orbit.*

Black arrows: direction of motion in $k$ space; blue arrows: direction of motion in $r$ space ($\perp$ constant-energy lines).

So in the high-field approximation with very large $\mathbf B$, the carriers have, in $\mathbf r$ space, a <u>net</u> velocity along $y$ and contribute a nonzero $J_y$: $\sigma_{yy}$ does not go to 0 but tends to a constant, $\sigma_{yy}\to S$. Hence

$$
\rho=\frac{1}{\dfrac{A}{B^2}+\dfrac{1}{R_H^2B^2S}}\ \longrightarrow\ \frac{B^2}{A+\dfrac{1}{R_H^2S}}\propto B^2,
$$

which grows without bound as $B^2$.

Note:

1.  The magnetoresistance effect is always tied to the <u>band structure</u> and governed by the Hall effect. At low field, however, the difference between open and closed orbits does not matter: $\omega\tau\ll1$, so a carrier (whether on an open or a closed orbit) only travels a short stretch of its orbit, and $\rho$ is always an average of the local curvature and carrier velocity over the whole constant-energy surface.

2.  One can use the saturation for closed orbits and the unbounded growth for open orbits: take different directions of $\mathbf B$ and increase $B$, and thereby obtain the <u>shape of the constant-energy surface</u>.

## 4.12　Limitations of Band Theory

Basic assumptions $\left\{\begin{aligned}&\text{strictly periodic potential}\\&\text{single-electron approximation}\end{aligned}\right.$

Successes:

1.  Explains metals and non-metals via filled and partially filled bands;

2.  The gap width depends on the interatomic spacing: pressure $\to$ smaller spacing $\to$ broader bands $\to$ the gap closes $\to$ a filled-band non-metal turns into a metal, the Wilson transition.

Limitation: explaining the conductivity of transition-metal compounds. E.g. MnO: each unit cell has 5 3d electrons, which do not fill the 3d band; the oxygen 2p band is completely filled.

$$
\text{band theory}\ \Rightarrow\ \text{metal},\qquad \text{reality}\ \Rightarrow\ \text{insulator}.
$$

This is not because the d band is too narrow, but because the d electrons are <u>too strongly localized</u>. On the other hand, TiO, VO, ReO$_3$ and the like are good conductors.

### 4.12.1　Correlation Effects Between Electrons

The single-electron approximation neglects $\left\{\begin{aligned}&\text{electron--phonon interaction}\\&\text{electron--electron correlation}\end{aligned}\right.$. In narrow bands the electrons are <u>strongly correlated</u>.

To describe electron correlations in narrow bands, one usually works in the Wannier representation, which suits a localized description, i.e. the **Hubbard model**:

$$
H=-\underbrace{\sum_{\langle ll'\rangle\sigma}J(R_{ll'})\,|l\sigma\rangle\langle l'\sigma|}_{\text{hopping energy of electrons between neighboring sites}} +\underbrace{U\sum_l|l\uparrow\rangle|l\downarrow\rangle\langle l\downarrow|\langle l\uparrow|}_{\text{screened on-site short-range electron--electron Coulomb repulsion}}
$$

**(These can also be viewed as creation and annihilation operators.)**

- First term: delocalization of the electrons lowers the kinetic energy, so $E\downarrow$;

- Second term: $U$ is present only when two electrons occupy the same orbital with opposite spins, so $E\uparrow$.

The interplay of the two decides whether the electrons are **localized** or **itinerant**.

![Figure 37](/posts/solid-state-physics-note-3/fig_37.png)

*Labels: 窄能带，能隙大 = narrow bands, large gaps, 趋于呆在某一能带 = tend to stay in one band, 从 = from the, 角度，能带窄因为 = viewpoint, the bands are narrow because, 几乎限制 = almost confined, 在离子实周围，趋于 = around the ion cores, tending to be, 局域 = localized, 宽能带 = wide bands, 可能上下跃迁 = may hop up and down between bands, 从近自由电子角度， = from the nearly-free-electron viewpoint, 很小，束缚小， = is small, weak binding, 电子更趋于 = electrons tend more to be, 巡游 = itinerant.*

![Figure 38](/posts/solid-state-physics-note-3/fig_38.png)

*Labels: 密度 = density, 局域 = localized, 巡游 = itinerant.*

Solving this $H$ for its eigenvalues and eigenstates $\to$ a more rigorous correction to band theory. But it is complicated! Only the 1D model has an exact solution. Qualitatively one can see: electron delocalization $\to$ localized / itinerant electrons $\leftarrow$ electron localization.

**Semi-quantitative analysis.**

① First consider term 1, the <u>delocalizing effect</u>. For $U=0$, the eigenstates of the system are Bloch waves

$$
{}|l\sigma\rangle=\frac{1}{\sqrt N}\sum_k e^{-i\mathbf k\cdot\mathbf R_l}|\mathbf k\sigma\rangle,\qquad \langle l\sigma|=\frac{1}{\sqrt N}\sum_k e^{i\mathbf k\cdot\mathbf R_l}\langle\mathbf k\sigma| ,
$$

where $|l\sigma\rangle$ is the basis of the Wannier representation (the electron is localized on a specific site $l$); **it can also be viewed as the coefficients of $|\mathbf k\sigma\rangle$ expanded in $e^{-i\mathbf k\cdot\mathbf R_l}$ over the various $\mathbf R_l$.** The Hamiltonian is then

$$
\begin{aligned}&H_{U=0}=\sum_{k\sigma}E(\mathbf k)\,|\mathbf k\sigma\rangle\langle\mathbf k\sigma|,\\& E(\mathbf k)=-\sum_sJ(\mathbf R_s)\,e^{-i\mathbf k\cdot\mathbf R_s} \ \Longleftrightarrow\ \text{in the TB approximation}\ E(\mathbf k)=E_s-\sum_sJ(\mathbf R_s)\,e^{-i\mathbf k\cdot\mathbf R_s},\end{aligned}
$$

and the two differ by the isolated-atom level $E_s$, which is a constant.

Take the <u>simplest</u> model considered in TB: only <u>nearest-neighbor</u> hopping and <u>isotropic</u> waves; the bandwidth is $W=2zJ_1$, where $z$ is the coordination number. $J_1$ is proportional to the bandwidth.

② Next consider term 2, the <u>localizing effect</u>. Set $J_1=0$ (i.e. lattice constant $\to\infty$). Let $N_1,N_2$ be the numbers of lattice sites singly / doubly occupied by electrons, with total electron number $N=N_1+2N_2$. The system energy is $E=UN_2$, $U>0$. Ground state: $N_1=N$, $N_2=0$, strictly localized.

③ Now consider terms 1 and 2 together, $J_1\neq0$, $U\neq0$. The wave functions on neighboring sites overlap, and the spectrum forms 2 sub-bands centered at $0$ and $U$.

![Figure 39](/posts/solid-state-physics-note-3/fig_39.png)

*Labels: 上 = upper, 带 = band, 下 = lower.*

The bandwidths depend on $W/U$ ($\propto J_1/U$).

![Figure 40](/posts/solid-state-physics-note-3/fig_40.png)

*Labels: 半满 = half-filled.*

When $E(\mathbf k)$ is half-filled: if $\dfrac WU<\dfrac{2}{\sqrt3}$, the lower Hubbard band is completely filled and the upper Hubbard band completely empty $\to$ insulating; if $\dfrac WU>\dfrac{2}{\sqrt3}$, the bands overlap $\to$ metallic.

> **[Mott transition]**
>
> $\Big(\dfrac WU\Big)_c=\dfrac{2}{\sqrt3}$ is the metal–insulator transition point (M–I). This transition depends on e–e correlations and is called the **Mott transition**.

Taking the e–e correlations in narrow bands into account explains the conductivity of transition-metal oxides.

### 4.12.2　Localization in Disordered Systems

A similar effect appeared for the lattice waves in Chap. 3 (disorder $\to$ localization). E.g. doping a semiconductor $\to$ localization of electron states.

1958, Anderson: <u>disorder causes electron localization</u>; he first studied the motion of electrons in a random potential. A sufficiently strong random potential $\to$ localization of the waves. He gave a simple disorder model:

$$
H=\sum_i\varepsilon_i|i\rangle\langle i|+\sum_{i\neq j}t_{ij}\,|i\rangle\langle j|,\qquad t_{ij}\ \text{: }i,j\ \text{site overlap integral}.
$$

Assume the distances between neighboring sites are roughly equal $\to$ let $t_{ij}=\begin{cases}t,&\langle i,j\rangle\ \text{nearest neighbors}\\0\end{cases}$, which gives the system's **short-range order**. Assume the electron energies $\varepsilon_i$ are randomly distributed with equal probability within $\pm\dfrac\Delta2$; this destroys the <u>translational symmetry</u> & <u>long-range order</u>.

TB wave function $|\psi\rangle=\sum_ia_i|i\rangle$, where $|i\rangle$ is the atomic wave function on site $i$. From $H|\psi\rangle=E|\psi\rangle$ we get the equation for $a_i$:

$$
Ea_i=\varepsilon_ia_i+t\sum_{\alpha=1}^{z}a_{i+\alpha}.
$$

In the extreme case $\Delta=0$ there is no disorder, and the bandwidth is $W=2zt$; $\dfrac\Delta W=0$, perfect order.

In the other extreme, $\Delta\neq0$ is finite while $t=0$, i.e. zero coupling, so $W=0$. Then every site has a <u>completely localized</u> atomic-orbital wave function, and $\varepsilon_i$ is still randomly distributed: $\dfrac\Delta W\to\infty$, complete disorder.

Clearly one can use $\delta=\dfrac{\Delta}{W}\in[0,\infty)$ ($\Delta$: energy spread; $W$: bandwidth). One can imagine that the M–I transition (the extended–localized transition) corresponds to a critical $\delta_c$. Anderson: a Green's-function method based on perturbation theory.

Mott: further proposed the **mobility edge**.

$N(E)$: electronic density of states, i.e. how many states lie within $dE$.

![Figure 41](/posts/solid-state-physics-note-3/fig_41.png)

*Labels: 扩展态 = extended states, 局域态 = localized states, 价带迁移率边 = valence-band mobility edge, 导带迁移率边 = conduction-band mobility edge.*

> **[Summary]**
>
> M–I transition $\left\{\begin{aligned}&\text{Mott transition: e--e correlation, many-body effect}\\&\text{Anderson transition: changing the degree of disorder}\end{aligned}\right.$

---

## Part.3　Foundations of the Electron Theory of Metals and Semiconductors

Started pulling all-nighters on my paper, no time left to study physics, so sad😣

But since I don't want to write the paper either, I keep slacking off, progressing inefficiently😣

And there's a quiz coming up, but I really don't feel like reviewing; this is my pride (read: slacking off)😤

## 5.2　The Fermi Surface of Metals

The surface in $\mathbf k$ space with energy $E_F$; at $T=0$ it is exactly the boundary between occupied and unoccupied states.

As seen in Chap. 4, the dynamics of Bloch electrons depends strongly on the shape of the constant-energy surfaces. Since the conduction electrons in a metal are <u>highly degenerate</u>, under an external field only the occupation of the states near the Fermi surface changes.

Insulators, non-degenerate semiconductors: the chemical potential $\mu$ lies right in the band gap. Strictly speaking, there are no allowed electron states inside the gap, so the concept of a Fermi surface loses its meaning; when treating insulators or non-degenerate semiconductors, one usually uses the constant-energy surfaces near the conduction-band bottom or the valence-band top.

### 5.2.1　Constructing the Fermi Surface of Metals: the Harrison Construction

Pseudopotential method $\to$ if the nearly-free-electron approximation is good, then the electrons $\simeq$ free electrons.

W. A. Harrison: a method to go from free electrons $\to$ the Bloch-electron Fermi surface without theoretical calculation.

1.  The electron–lattice interaction opens gaps at the BZ boundaries and forms the band structure;

2.  The periodic lattice potential makes the constant-energy surfaces $\perp$ the BZ boundaries;

3.  The total volume enclosed by the Fermi surface depends only on the electron concentration, not on the details of the periodic potential.

![Figure 42](/posts/solid-state-physics-note-3/fig_42.png)

*Labels: 正方点阵 = square lattice, 费米面半径 = Fermi-surface radius, 简约能区图示 = reduced zone scheme.*

![Figure 43](/posts/solid-state-physics-note-3/fig_43.png)

Periodic zone scheme (each panel shows $3\times3$ copies of the 1BZ)

$k_F=(3\pi^2n)^{1/3}$ is the Fermi-surface radius.

Harrison gave a more direct procedure for drawing the free-electron Fermi surface: draw a sphere of radius $k_F$ centered at every reciprocal lattice point. Inside $\ge1$ spheres: occupied states of the 1BZ; inside $\ge2$ spheres: occupied states of the 2BZ; ...

Compared with free electrons, the real Fermi surface is distorted: the Fermi surface is $\perp$ to the boundaries, and sharp corners are rounded off.

The <u>shape</u> of the Fermi surface shows up in the reduced zone scheme, but its <u>connectivity</u> shows up in the periodic zone scheme.

### 5.2.2　Fermi Surfaces of Real Metals

① **Alkali metals.** bcc structure, only 1 valence electron per unit cell; with lattice constant $a$, $n=2/a^3$, so $k_F=(3\pi^2n)^{1/3}=0.620\,\dfrac{2\pi}{a}$. The 1BZ of bcc is a rhombic dodecahedron with inscribed-sphere radius $0.707\,\dfrac{2\pi}{a}$. So the Fermi surface lies entirely inside the 1BZ, with only slight deformation in reality.

② **Alkaline-earth metals.** fcc structure, 2 valence electrons per unit cell (larger $n$); the Fermi sphere extends beyond the 1BZ into the 2BZ.

③ **Trivalent metals.** Al, fcc structure; the Fermi sphere extends beyond the 1BZ and becomes fragmented in the 3rd and 4th BZ.

④ **Noble metals.**

Cu: fcc structure, each primitive cell contains only one 4s electron, $k_F=0.782\,\Big(\dfrac{2\pi}{a}\Big)$; the 1BZ is a 14-faced polyhedron with inscribed-sphere radius $\dfrac{\sqrt3}{2}\Big(\dfrac{2\pi}{a}\Big)$.

In fact the distortion is severe, forming a multiply connected Fermi surface: necks are pulled out into cylindrical bulges along \[111\].

![Figure 44](/posts/solid-state-physics-note-3/fig_44.png)

**Covalent bonds.** Atom $a$: $\chi_a(\mathbf r)=\sum_nA_{an}\Phi_{an}(\mathbf r)$; 2 atoms: $\psi(\mathbf r)=C_a\chi_a(\mathbf r-\mathbf R_a)+C_b\chi_b(\mathbf r-\mathbf R_b)$.

p orbitals:

$$
\Phi_{px}(\mathbf r)=\frac xr f_p(r),\quad \Phi_{py}(\mathbf r)=\frac yr f_p(r),\quad \Phi_{pz}(\mathbf r)=\frac zr f_p(r),
$$

$$
\chi(\mathbf r)=\alpha\Phi_{px}(\mathbf r)+\beta\Phi_{py}(\mathbf r)+\gamma\Phi_{pz}(\mathbf r)=\frac{\mathbf n\cdot\mathbf r}{r}f_p(r).
$$

![Figure 45](/posts/solid-state-physics-note-3/fig_45.png)

Strong bond:

![Figure 46](/posts/solid-state-physics-note-3/fig_46.png)

One also has to consider linear superpositions of the s orbital & p orbital: $f_s(r)+\Phi_{ps}(r)\ \to$

![Figure 47](/posts/solid-state-physics-note-3/fig_47.png)

$\sigma$ bond: $\chi(\mathbf r)=A_sf_s(r)+A_p\dfrac{\mathbf n\cdot\mathbf r}{r}f_p(r)$, e.g.

$$
\chi_1(\mathbf r)=A_sf_s(r)+\frac{A_p}{\sqrt3}(x+y+z)\frac{f_p(r)}{r},
$$

$\chi_2(\mathbf r),\chi_3(\mathbf r),\chi_4(\mathbf r)$: the signs in front of $(x,y,z)$ are $(-,-,+)$, $(+,-,-)$, $(-,+,-)$ respectively.

## 5.3　Experimental Determination of the Fermi Surface

### 5.3.1　Cyclotron Resonance

§4.10: in a $\mathbf B$ field the trajectory in $\mathbf k$ space is the intersection of the Fermi surface & the plane perpendicular to $\mathbf B$, and the cyclotron frequency of a closed orbit is $\omega_c=\dfrac{eB}{m_c^*}$.

Cyclotron-resonance method: $\mathbf B$ field $+$ <u>microwave field</u> $\to$ observe the frequency through resonance. Keep the microwave frequency $f$ fixed and vary $B$ until resonance: the electrons rapidly absorb energy from the field and jump from one Landau level to a higher one.

Requirements:

1.  The sample must be pure; otherwise impurities prevent the electrons from completing a full period;

2.  Low temperature, large $B$: to see a clear absorption peak we need $\omega_c\tau\gg1$, so that the electrons complete several periods. At room temperature an ordinary metal has $\tau\sim10^{-14}$ s, so one would need $B\gg10^2$ T; even at $T\sim4$ K one needs $B\sim10$ T!

A difficulty remains: the **skin effect** $\to$ the penetration depth is small, and the field cannot couple to the electrons (screening by the surrounding electron gas). **Way out**: M. Y. Azbel and E. A. Kaner, magnetic field parallel to the surface.

![Figure 48](/posts/solid-state-physics-note-3/fig_48.png)

*Labels: 表面 = surface, 微波） = microwave).*

Even if an electron is far from the surface, if its trajectory passes through the range $(0,\delta)$ exactly in phase with the electric field, it absorbs energy from the microwave field: 1 period of the electric field $\to$ in phase; 2 periods $\to$ in phase; ...; $n$ periods of the electric field, i.e. $nT_{rf}=T_c$. This corresponds to a series of frequencies, and the peaks contain the resonance frequency $\omega_c$. With $\omega_{rf}$ the microwave frequency, we get

> **[Azbel–Kaner resonance]**
> 
> $$\omega_{rf}=n\omega_c=n\frac{eB}{m^*},\qquad \frac1B=n\frac{e}{m^*\omega_{rf}} .$$
>

![Figure 49](/posts/solid-state-physics-note-3/fig_49.png)

*Labels: 表面电阻 = surface resistance.*

§4.10 also mentioned that **only extremal orbits are stable** (phases cancel, only near extrema do they add up) $\to$ the observed resonances come almost entirely from extremal contributions.

E.g. Cu: for $[100]$ there is only 1 resonance, because there is only one extremal orbit; for $[111]$ there are 2 extremal orbits; for $[110]$ there is the "dog's bone" orbit. Varying the direction of $\mathbf B$ roughly yields information about the Fermi surface.

### 5.3.2　The de Haas–van Alphen Effect

The **de Haas–van Alphen effect**. Cyclotron resonance $\to$ only gives rough information about the Fermi surface; de Haas–van Alphen $\to$ the areas of extremal orbits: the magnetic susceptibility of a metal <u>oscillates as the applied field varies</u>; origin: quantization of the electron orbits in the external magnetic field.

<u>2D free electrons</u>: $N$ electrons, a square sample of side $L$. Apply a magnetic field: the electron orbits in $\mathbf k$ space are <u>quantized</u> and become degenerate on a series of Landau rings:

$$
\begin{aligned} &\text{Landau ring energy}\ E_n=\Big(n+\frac12\Big)\hbar\omega_c,\quad \omega_c=\frac{eB}{m^*};\\ &\text{degeneracy}\ D=\frac{e}{\pi\hbar}BL^2;\qquad \text{ring area}\ A_n=\frac{2\pi eB}{\hbar}\Big(n+\frac12\Big). \end{aligned}
$$

As $B$ increases one sees a series of <u>special field values</u> with singular behavior: if at field $B_n$ the zero-field Fermi energy lies exactly between Landau levels $n$ and $n+1$, and the Landau levels $n$ and below are all completely filled with no partially filled level, then

$$
D_nn=N,\qquad D_n=\frac{e}{\pi\hbar}B_nL^2 ,
$$

i.e. the $n$ levels, each $D$-fold degenerate, are exactly completely filled. The total energy of the electron system is then exactly the same as at zero field. Each Landau ring has area $A_n=\dfrac{2\pi eB}{\hbar}\Big(n+\dfrac12\Big)$, and the area between rings is $\Delta A=\dfrac{2\pi eB}{\hbar}$,

$$
2\cdot\Delta A\cdot\Big(\frac{L}{2\pi}\Big)^2=D ,
$$

which is approximate, because the start is $\tfrac12$; but $N$ is large, so it works well; think of all the states between rings as becoming degenerate onto one ring (circle).

![Figure 50](/posts/solid-state-physics-note-3/fig_50.png)

*Labels: 环 = ring.*

As $B$ increases, the Landau rings expand outward, the number of Landau levels below $E_F$ keeps decreasing, and the degeneracy increases.

At field $B_{n-\frac12}$, the $n$-th Landau level is exactly equal to $E_F$: the $n$-th Landau ring coincides with the $E_F$ constant-energy surface, so

$$
D_{n-\frac12}\Big(n-\frac12\Big)=N,\qquad D_{n-\frac12}=\frac{e}{\pi\hbar}B_{n-\frac12}L^2 .
$$

At this point the total energy of the electron system reaches a maximum, because compared with the zero-field case the electrons near $E_F$ have higher energy.

Further, when the field increases to $B_{n-1}$, $E_F$ lies between levels $n$ and $n-1$, and the total energy of the electron system is again the same as at zero field, reaching a minimum: $D_{n-1}(n-1)=N$, $D_{n-1}=\dfrac{e}{\pi\hbar}B_{n-1}L^2$, ...

In summary, as $B$ increases the Landau rings successively cross the Fermi surface and the total energy oscillates, with a period set by the increment between adjacent orbits: both of these 2 orbits have $\mathbf k$-space area equal to the Fermi-surface area, so

$$
A_n=\frac{2\pi eB_n}{\hbar}\Big(n+\frac12\Big)=S_F,\qquad A_{n-1}=\frac{2\pi eB_{n-1}}{\hbar}\Big(n-\frac12\Big)=S_F,
$$

hence $S_F\Big(\dfrac1{B_n}-\dfrac1{B_{n-1}}\Big)=\dfrac{2\pi e}{\hbar}$.

> **[dHvA oscillation period]**
>
> The oscillation is periodic with equal spacing in $1/B$: $U\sim\dfrac1B$ oscillates periodically,
> 
> $$\Delta\Big(\frac1B\Big)=\frac{2\pi e}{\hbar S_F}.$$
>
> At absolute zero, the magnetization $M=-\dfrac{\partial F}{\partial B}=-\dfrac{\partial U}{\partial B}$ oscillates as a function of $\dfrac1B$; the susceptibility $\chi=\mu_0M/B$ also oscillates with the field.
>

In 3D, this oscillation is determined by the extremal orbits on the Fermi surface. de Haas–van Alphen effect $\to$ find the period of $\chi\sim\dfrac1B$, $T_{1/B}=\dfrac{2\pi e}{\hbar S_F}$, and obtain the Fermi-surface area $S_F$ (in general, that of the extremal orbits).

Experimental conditions:

1.  $\omega_c\tau\gg1$: collisions do not destroy the definiteness & quantization of the orbits;

2.  $\hbar\omega_c\gg k_BT$: low temperature, so that thermal excitation does not smear out the Fermi surface as the Landau rings detach from it.

The methods above only measure closed-orbit information; open orbits can be measured with high-field magnetoresistance.

## 5.4　Transport Phenomena

Phenomenological relations:

$$
\underbrace{\mathbf J_u=-\kappa\nabla T,\qquad \mathbf J_n=-D\nabla n,\qquad \mathbf J_e=-\sigma\nabla\varphi}_{\text{(}\mathbf J_e\text{: electrical conduction)}}\ \longrightarrow\ \text{diffusion processes, necessarily accompanied by frequent collisions}.
$$

### 5.4.1　Non-Equilibrium Distribution Function

Take electrical conduction as an example; §4.11 explained it with the drift-velocity model. A more rigorous conductivity formula is

$$
\mathbf J_e=-\frac{2e}{(2\pi)^3}\int\underbrace{\mathbf v(\mathbf k)}_{\text{group velocity}}\underbrace{f(\mathbf k)}_{\text{}k\text{-space distribution}}d^3k .
$$

① If $f(\mathbf k)$ were unaffected by the $\mathbf E$ field and remained the equilibrium distribution (a very unreasonable assumption): assume $\mathbf E$ does not affect the distribution in $\mathbf k$ space,

$$
f_0(E(\mathbf k),T)=\frac{1}{e^{[E(\mathbf k)-\mu]/k_BT}+1},
$$

then $f_0(\mathbf k)=f_0(-\mathbf k)$. From $\mathbf v(\mathbf k)=\dfrac1\hbar\nabla_{\mathbf k}E(\mathbf k)$, $\mathbf v(\mathbf k)=-\mathbf v(-\mathbf k)$, so in equilibrium $\mathbf J_e=0$.

② In reality, in an $\mathbf E$ field the electrons drift in $\mathbf k$ space, $\dot{\mathbf k}=-\dfrac{e\mathbf E}{\hbar}$, so the non-equilibrium distribution function satisfies $f(\mathbf k,T)\neq f(-\mathbf k,T)$. If the external field does not change the band structure, $\mathbf v(\mathbf k)=-\mathbf v(-\mathbf k)$, and now $\mathbf J_e\neq0$ (a very qualitative explanation of where $\mathbf J_e\neq0$ comes from: the $\mathbf E$ field breaks the symmetry of the distribution).

Strictly periodic potential $\to$ $\dot{\mathbf k}=-e\mathbf E/\hbar$ $\to$ only leads to Bloch oscillations, no resistance.

**Origin of resistance**: non-periodic factors in the crystal

1.  random scattering of electrons by phonons from lattice vibrations, $\sim$ temperature $T$;

2.  random scattering of electrons by lattice defects and impurities.

The conduction process:

- **Acceleration by the external field** $\to$ a purely dynamical process, <u>no irreversible element</u>: if the field is removed, the distribution function does not relax to equilibrium by itself;

- **Random scattering** $\to$ irreversible: energy dissipation, the system relaxes toward equilibrium.

In summary, drift $+$ collisions $\to$ drive the system to a steady state $\to$ a non-equilibrium steady-state distribution function.

### 5.4.2　Boltzmann Eq.

Describes how [drift and collisions] act on $f(\mathbf k)$: we want the distribution function $f(\mathbf k)$ $\leftarrow$ drift, collisions. Premise: near-equilibrium processes, local-equilibrium approximation $\tau\ll\Delta t\ll T$.

$$
\frac{\partial f}{\partial t}=\Big(\frac{\partial f}{\partial t}\Big)_{\text{drift}}+\Big(\frac{\partial f}{\partial t}\Big)_{\text{coll}} .
$$

① **Drift.** Treat $f(\mathbf k,\mathbf r,t)$ as a fluid density in phase space, with $\dfrac{d\mathbf k}{dt}$, $\dfrac{d\mathbf r}{dt}$ the drift-velocity components along the $\mathbf k$, $\mathbf r$ coordinates. By the continuity equation of the fluid,

$$
\begin{aligned} \Big(\frac{\partial f}{\partial t}\Big)_{\text{drift}} &=-\nabla_{\mathbf k}\cdot\Big[\underbrace{f\frac{d\mathbf k}{dt}}_{k\text{ flux}}\Big]-\nabla_{\mathbf r}\cdot\Big[\underbrace{f\frac{d\mathbf r}{dt}}_{r\text{ flux}}\Big]\\ &=-\frac{d\mathbf k}{dt}\cdot\nabla_{\mathbf k}f-\frac{d\mathbf r}{dt}\cdot\nabla_{\mathbf r}f-f\,\nabla_{\mathbf k}\cdot\frac{d\mathbf k}{dt}-f\,\nabla_{\mathbf r}\cdot\frac{d\mathbf r}{dt}. \end{aligned}
$$

Since $\nabla_{\mathbf k}\cdot\Big(\dfrac{d\mathbf k}{dt}\Big)=\dfrac{d}{dt}(\nabla_{\mathbf k}\cdot\mathbf k)\equiv0$, $\nabla_{\mathbf r}\cdot\Big(\dfrac{d\mathbf r}{dt}\Big)=\dfrac{d}{dt}(\nabla_{\mathbf r}\cdot\mathbf r)\equiv0$ ($\nabla$ and $\dfrac{d}{dt}$ are independent of each other),

$$
\Big(\frac{\partial f}{\partial t}\Big)_{d}=-\frac{d\mathbf k}{dt}\cdot\nabla_{\mathbf k}f-\frac{d\mathbf r}{dt}\cdot\nabla_{\mathbf r}f ,
$$

which describes the purely dynamical behavior between two collisions, with no irreversible element.

② **Collisions.** Collisions correspond to irreversible processes that force the system toward equilibrium. Phonon or impurity scattering $\to$ can make a particle jump from state $\mathbf k$ to state $\mathbf k'$. Let $\theta(\mathbf k,\mathbf k')$, $\theta(\mathbf k',\mathbf k)$ be the scattering probabilities per unit time for $\mathbf k\to\mathbf k'$, $\mathbf k'\to\mathbf k$, and assume the spin is unchanged.

1.  Per unit time, scattering out of $\mathbf k$ into all $\mathbf k'$ states with the same spin, the **net probability loss**:

$$
a=\frac{1}{(2\pi)^3}\int\underbrace{f(\mathbf k,\mathbf r,t)}_{\text{electron in state }\mathbf k\text{}}\big[1-\underbrace{f(\mathbf k',\mathbf r,t)}_{\text{electron in state }\mathbf k'\text{}}\big]\theta(\mathbf k,\mathbf k')\,d\mathbf k' ,
$$

not $\dfrac{2}{(2\pi)^3}$: only transitions between states of the same spin are considered.

2.  Per unit time, from $\mathbf k'\to\mathbf k$, the net gain probability:

$$
b=\frac{1}{(2\pi)^3}\int f(\mathbf k',\mathbf r,t)\big[1-f(\mathbf k,\mathbf r,t)\big]\theta(\mathbf k',\mathbf k)\,d\mathbf k' .
$$

Then $\Big(\dfrac{\partial f}{\partial t}\Big)_{\text{collision}}=b-a$. Combining ① drift and ② collision:

> **[Boltzmann equation]**
> 
> $$\frac{\partial f}{\partial t}=-\frac{d\mathbf k}{dt}\cdot\nabla_{\mathbf k}f-\frac{d\mathbf r}{dt}\cdot\nabla_{\mathbf r}f+b-a ,$$
>
> i.e. the Boltzmann Eq. describing how the distribution function changes with time. For a steady-state problem, $\dfrac{\partial f}{\partial t}=0\ \to\ \dfrac{d\mathbf k}{dt}\cdot\nabla_{\mathbf k}f+\dfrac{d\mathbf r}{dt}\cdot\nabla_{\mathbf r}f=b-a$.
>

And $\dfrac{d\mathbf k}{dt}=\dfrac{\mathbf F}{\hbar}$ (the flow-velocity field in $k$ space), $\dfrac{d\mathbf r}{dt}=\mathbf v$,

$$
\nabla_{\mathbf k}f=\nabla_{\mathbf k}E(\mathbf k)\frac{\partial f}{\partial E},\qquad \nabla_{\mathbf r}f=\underbrace{\nabla_{\mathbf r}T}_{\text{temperature gradient}}\frac{\partial f}{\partial T}+\underbrace{\nabla_{\mathbf r}\mu}_{\text{chemical-potential gradient}}\frac{\partial f}{\partial\mu}.
$$

For a pure conduction problem $\to$ $\nabla_{\mathbf r}T=0$, $\nabla_{\mathbf r}\mu=0$, $\mathbf F=-e\mathbf E$, and the steady-state equation is

$$
-\frac{e\mathbf E}{\hbar}\cdot\nabla_{\mathbf k}f(\mathbf k)=b-a .
$$

## 5.5　Electrical Conductivity of Metals

The Boltzmann Eq. is a complicated integro-differential equation $\to$ phenomenological approximation:

$$
\Big(\frac{\partial f}{\partial t}\Big)_c=b-a=-\frac{f-f_0}{\tau(\mathbf k)} .
$$

We use $\tau(\mathbf k)$ to describe the effect of collisions on the distribution function: different $\mathbf k$ recover at different rates; spatially the system is still symmetric, so it is not a function of $\mathbf r$. Solution: $f(t)-f_0=[f(0)-f_0]\exp[-t/\tau(\mathbf k)]$.

Cu crystal: $T\sim10^2$ K, $\tau\sim10^{-13}$ s; $T\sim4$ K, $\tau\sim10^{-9}$ s.

### 5.5.2　Conductivity Formula

The steady-state Boltzmann equation in the relaxation-time approximation:

$$
\frac{e}{\hbar}\mathbf E\cdot\nabla_{\mathbf k}f(\mathbf k)=\frac{f-f_0}{\tau(\mathbf k)} .
$$

The distribution function obviously depends on the electric field $\mathbf E$. When $|e\mathbf E a|$ is small compared with $E_F$ ($a$ is the lattice constant), one can expand in powers of $\mathbf E$ and write $f$ as a power series, $f=f_0+f_1+f_2+\cdots$. <u>Approximate once more</u>: keep only the linear term, $f=f_0+f_1$, so

$$
f_1=\frac{e\tau(\mathbf k)}{\hbar}\mathbf E\cdot\nabla_{\mathbf k}f_0=\frac{e\tau(\mathbf k)}{\hbar}\mathbf E\cdot\nabla_{\mathbf k}E(\mathbf k)\Big(\frac{\partial f_0}{\partial E}\Big) =-e\tau(\mathbf k)\,\mathbf E\cdot\mathbf v(\mathbf k)\Big(-\frac{\partial f_0}{\partial E}\Big).
$$

Hence

$$
\begin{aligned} \mathbf J_e&=-\frac{2e}{(2\pi)^3}\int\mathbf v(\mathbf k)f(\mathbf k)\,d^3k =-\frac{2e}{(2\pi)^3}\Big[\underbrace{\int\mathbf v(\mathbf k)f_0(\mathbf k)\,d^3k}_{=0}+\int\mathbf v(\mathbf k)f_1(\mathbf k)\,d^3k\Big]\\ &=\frac{2e^2}{(2\pi)^3}\int\tau(\mathbf k)\,\mathbf v(\mathbf k)\,[\mathbf v(\mathbf k)\cdot\mathbf E]\Big(-\frac{\partial f_0}{\partial E}\Big)d\mathbf k . \end{aligned}
$$

Using $d\mathbf k=dS\,dk_\perp=\dfrac{dS}{|\nabla_{\mathbf k}E(\mathbf k)|}dE=\dfrac{dS\,dE}{\hbar|\mathbf v(\mathbf k)|}$, the $d\mathbf k$ integral can be turned into an integral over constant-energy surfaces:

$$
\mathbf J_e=\frac{2e^2}{(2\pi)^3}\int\tau(\mathbf k)\,\mathbf v(\mathbf k)\,[\mathbf v(\mathbf k)\cdot\mathbf E]\Big(-\frac{\partial f_0}{\partial E}\Big)\frac{dS}{\hbar|\mathbf v(\mathbf k)|}dE .
$$

Since $-\dfrac{\partial f_0}{\partial E}\approx\delta(E-\mu)\approx\delta(E-E_F)$, the integral above can be restricted to the Fermi surface $S_F$, i.e.

$$
\mathbf J_e=\Big[\frac{2e^2}{(2\pi)^3}\frac1\hbar\int\tau(\mathbf k_F)\frac{\mathbf v(\mathbf k_F)\mathbf v(\mathbf k_F)}{|\mathbf v(\mathbf k_F)|}dS_F\Big]\cdot\mathbf E .
$$

Hence the conductivity:

> **[Conductivity formula]**
> 
> $$\sigma=\frac{1}{4\pi^3}\frac{e^2}{\hbar}\int\tau(\mathbf k_F)\frac{\mathbf v(\mathbf k_F)\mathbf v(\mathbf k_F)}{|\mathbf v(\mathbf k_F)|}dS_F,\qquad \sigma_{\alpha\beta}=\frac{1}{4\pi^3}\frac{e^2}{\hbar}\int\tau(\mathbf k_F)\frac{v_\alpha(\mathbf k_F)v_\beta(\mathbf k_F)}{|\mathbf v(\mathbf k_F)|}dS_F,$$
>
> $\mathbf v(\mathbf k)=\frac1\hbar\nabla_{\mathbf k}E(\mathbf k)$. The conductivity depends on the Fermi surface (and on the spectrum / band shape).
>

**Isotropic case.** The Fermi surface is a sphere, so there is a single effective mass $m^*$, and $\tau(\mathbf k)$ does not depend on the direction of $\mathbf k$. Then all factors except $v_\alpha v_\beta$ are fully symmetric, so $\sigma_{\alpha\beta}=0$ ($\alpha\neq\beta$), $\sigma_{\alpha\beta}\neq0$ ($\alpha=\beta$); and by spherical symmetry $\sigma_{\alpha\alpha}\equiv\sigma_0$ is a scalar:

$$
\sigma_0=\frac13(\sigma_{11}+\sigma_{22}+\sigma_{33})=\frac{1}{4\pi^3}\frac{e^2}{\hbar}\frac13\int\tau(k_F)v_F\,dS_F=\frac{1}{4\pi^3}\frac{e^2}{\hbar}\frac13\tau(k_F)v_F\,4\pi k_F^2 .
$$

With $\underbrace{v_F=\dfrac{\hbar k_F}{m^*},\ k_F=(3\pi^2n)^{1/3}}_{\text{free electron gas}}$, this becomes the result of the previous chapter, $\sigma_0=\dfrac{ne^2\tau(k_F)}{m^*}$, just with the effective mass in its place.

## 5.6　Relation Between the Relaxation Time $\tau(\mathbf k)$ and the Collision Probability $\theta(\mathbf k,\mathbf k')$

$\tau$: phenomenological; $\theta$: rigorous. The relation? In general very complicated, but for isotropic elastic scattering there is a definite relation.

In equilibrium, collisions do not change the equilibrium distribution function: the gain and loss by collisions (for state $\mathbf k$) are equal,

$$
\theta(\mathbf k',\mathbf k)f_0(\mathbf k')[1-f_0(\mathbf k)]=\theta(\mathbf k,\mathbf k')f_0(\mathbf k)[1-f_0(\mathbf k')], \qquad\text{hence}\quad \theta(\mathbf k',\mathbf k)\,e^{\frac{E(\mathbf k)-E(\mathbf k')}{k_BT}}=\theta(\mathbf k,\mathbf k').
$$

For elastic scattering $E(\mathbf k)=E(\mathbf k')$, we have $\theta(\mathbf k',\mathbf k)=\theta(\mathbf k,\mathbf k')$: **the ensemble detailed-balance principle for elastic scattering**, which in QM shows up as the <u>squared transition matrix elements being equal</u>.

Further assume the lattice is isotropic; then $\theta(\mathbf k',\mathbf k)$ does not depend on the directions of $\mathbf k'$, $\mathbf k$, only on the angle between $\mathbf k'$ and $\mathbf k$, $\eta$, so $\theta(\mathbf k',\mathbf k)=\theta(k,k',\eta)\,\delta_{k,k'}$,

$$
\Big(\frac{\partial f}{\partial t}\Big)_{\text{coll}}=b-a=\frac{1}{(2\pi)^3}\int\theta(k',k,\eta)\,[f(\mathbf k')-f(\mathbf k)]\,\delta_{k,k'}\,d\mathbf k' .
$$

In the weak-field approximation $f(\mathbf k)=f_0+f_1(\mathbf k)$,

$$
\Big(\frac{\partial f}{\partial t}\Big)_{\text{coll}}=\frac{1}{(2\pi)^3}\int\theta(k,k',\eta)\,[f_1(\mathbf k')-f_1(\mathbf k)]\,\delta_{k,k'}\,d\mathbf k' .
$$

From the defining equation of the relaxation-time approximation, at weak field $\Big(\dfrac{\partial f}{\partial t}\Big)_{\text{coll}}=-\dfrac{f_1(\mathbf k)}{\tau(\mathbf k)}$; comparing gives

$$
\frac{1}{\tau(\mathbf k)}=\frac{1}{(2\pi)^3}\int\theta(k,k',\eta)\Big[1-\frac{f_1(\mathbf k')}{f_1(\mathbf k)}\Big]\delta_{k,k'}\,d\mathbf k' .
$$

Then, using the solution of the Boltzmann equation in the weak-field approximation,

$$
f_1=-e\tau(\mathbf k)\,\mathbf E\cdot\mathbf v(\mathbf k)\Big(-\frac{\partial f_0}{\partial E}\Big)=\frac{e\tau(\mathbf k)\hbar}{m^*}\,\mathbf k\cdot\mathbf E\Big(\frac{\partial f_0}{\partial E}\Big)\qquad\text{(using }\mathbf v(\mathbf k)=\hbar\mathbf k/m^*\text{)},
$$

and substituting into the $\tau\sim\theta$ relation:

$$
\frac{1}{\tau(\mathbf k)}=\frac{1}{(2\pi)^3}\int\theta(k,k',\eta)\Big(1-\frac{\mathbf k'\cdot\mathbf E}{\mathbf k\cdot\mathbf E}\Big)\delta_{k',k}\,d\mathbf k' .
$$

Take $\mathbf E$ to point, in $\mathbf k$ space, along $\mathbf k_E$, let the angle between $\mathbf k$ and $\mathbf k'$ be $\eta$, and the angles of $\mathbf k$, $\mathbf k'$ with $\mathbf E$ be $\alpha$, $\beta$; then $\mathbf k'\cdot\mathbf E=k'E\cos\beta$, $\mathbf k\cdot\mathbf E=kE\cos\alpha$.

Spherical law of cosines: $\cos\beta=\cos\alpha\cos\eta+\sin\alpha\sin\eta\cos\varphi$.

Take $\mathbf k$ as the $z$ axis and the projection of $\mathbf k_E$ onto the $xy$ plane as the $x$ axis (spherical coordinates). The integrand is <u>spherically symmetric</u>, $d\mathbf k'=k'^2\sin\eta\,d\eta\,d\varphi\,dk'$.

![Figure 51](/posts/solid-state-physics-note-3/fig_51.png)

The relaxation time can then be rewritten as

$$
\frac{1}{\tau(\mathbf k)}=\frac{1}{(2\pi)^3}\int\theta(k,k,\eta)\big(1-\cos\eta-\underbrace{\tan\alpha\sin\eta\cos\varphi}_{\text{integrates to 0 over }\varphi\text{}}\big)k^2\sin\eta\,d\eta\,d\varphi ,
$$

$$
\Longrightarrow\quad\frac{1}{\tau(\mathbf k)}=\frac{2\pi}{(2\pi)^3}\int\theta(k,k,\eta)(1-\cos\eta)\,k_F^2\sin\eta\,d\eta .
$$

> **[Relaxation time and scattering probability]**
>
> The relaxation time is <u>inversely proportional</u> to a <u>weighted integral</u> of the scattering probabilities of all scattering processes, with weight factor $(1-\cos\eta)$, where $\eta$ is the scattering angle.

The weight factor comes from $\Big(1-\dfrac{\mathbf k'\cdot\mathbf E}{\mathbf k\cdot\mathbf E}\Big)$ (the fraction of momentum along the field that the scattered electron loses); when $\mathbf k$ and $\mathbf k_E$ are parallel, $\Big(1-\dfrac{\mathbf k'\cdot\mathbf E}{\mathbf k\cdot\mathbf E}\Big)=1-\cos\eta$. So large-angle scattering ($\eta\to\pi$) contributes strongly to $\tau(\mathbf k)$. The calculation above also yields the $(1-\cos\eta)$ factor, while $\alpha$ ... drops out in the integral.

## 5.7　Electron–Phonon Interaction & Resistivity of Metals

5.5 $\to$ a phenomenological relaxation time, correcting the metallic conductivity from free electrons to band electrons:

$$
\sigma=\frac{ne^2\tau(k_F)}{m^*}\ \text{(i.e. using the effective mass)},\qquad \text{resistivity}\ \rho=\frac{m^*}{ne^2}\frac{1}{\tau(k_F)} ,
$$

but $\tau(k_F)$ is a phenomenological parameter.

5.6 $\to$ $\dfrac{1}{\tau(\mathbf k)}=\dfrac{2\pi}{(2\pi)^3}\int\theta(k,k,\eta)(1-\cos\eta)k_F^2\sin\eta\,d\eta$: explains $\tau(\mathbf k)$ further from the microscopic mechanism, using the isotropy assumption $\theta(\mathbf k',\mathbf k)=\theta(k',k,\eta)$ to make the integral easier to compute, **but $\theta$ still remains**: **how do we further solve for $\theta(\mathbf k',\mathbf k)$**?

Origins of resistance $\left\{\begin{aligned}&\text{phonon scattering}\ \to\ \text{temperature dependent}\\&\text{impurity scattering}\ \to\ \text{temperature-independent residual resistance}\end{aligned}\right.$ (extrapolating the room-temperature resistivity of Cu)

### 5.7.1　Time-Dependent Perturbing Potential

At $T=0$ the strictly periodic potential of the crystal can be written as $V(\mathbf r)=\sum_lU(\mathbf r-\mathbf R_l)$, $\mathbf R_l=\sum_il_i\mathbf a_i$, where $U(\mathbf r-\mathbf R_l)$ is the local ionic potential at $\mathbf R_l$. At $T\neq0$, <u>lattice vibrations</u> cause deviations from the periodic potential:

$$
\hat H'=\sum_l\big[U(\mathbf r-\mathbf R_l-\mathbf u_l)-U(\mathbf r-\mathbf R_l)\big]\approx-\sum_l\mathbf u_l\cdot\nabla U\big|_{\mathbf r-\mathbf R_l}.
$$

For simplicity, consider only a <u>simple lattice</u> (1 atom per unit cell), with only acoustic phonons, written in real form:

$$
\mathbf u_l=A_q\hat{\mathbf e}\cos[\mathbf q\cdot\mathbf R_l-\omega(q)t]=\frac12A_q\hat{\mathbf e}\big[e^{i(\mathbf q\cdot\mathbf R_l-\omega(q)t)}+e^{-i(\mathbf q\cdot\mathbf R_l-\omega(q)t)}\big],
$$

where $A_q$ is the amplitude and $\hat{\mathbf e}$ the amplitude direction: $\hat{\mathbf e}\perp\mathbf q$ transverse wave, $\hat{\mathbf e}\parallel\mathbf q$ longitudinal wave. Substituting this $\mathbf u_l$ into the expression for $H'$ gives the perturbing potential

$$
\hat H'=-\frac12A_qe^{-i\omega(q)t}\sum_le^{i\mathbf q\cdot\mathbf R_l}\,\hat{\mathbf e}\cdot\nabla U(\mathbf r-\mathbf R_l) -\frac12A_qe^{i\omega(q)t}\sum_le^{-i\mathbf q\cdot\mathbf R_l}\,\hat{\mathbf e}\cdot\nabla U(\mathbf r-\mathbf R_l).
$$

### 5.7.2　Scattering Probability $\theta(\mathbf k',\mathbf k)$

By perturbation theory, the time-dependent perturbation $H'$ $\to$ transitions between eigenstates; the probability for a transition from state $\mathbf k$ to state $\mathbf k'$ is (result given directly)

$$
\begin{aligned} \theta(\mathbf k,\mathbf k')=\frac{2\pi^2}{\hbar}\Big\{&\Big|\Big\langle\mathbf k'\Big|-\frac A2\sum_le^{i\mathbf q\cdot\mathbf R_l}\hat{\mathbf e}\cdot\nabla U(\mathbf r-\mathbf R_l)\Big|\mathbf k\Big\rangle\Big|^2\delta[E(\mathbf k')-E(\mathbf k)-\hbar\omega(q)]\\ +&\Big|\Big\langle\mathbf k'\Big|-\frac A2\sum_le^{-i\mathbf q\cdot\mathbf R_l}\hat{\mathbf e}\cdot\nabla U(\mathbf r-\mathbf R_l)\Big|\mathbf k\Big\rangle\Big|^2\delta[E(\mathbf k')-E(\mathbf k)+\hbar\omega(q)]\Big\}. \end{aligned}
$$

① **Energy conservation** ($\mathbf k\to\mathbf k'$). Transition condition: $E(\mathbf k')=E(\mathbf k)\pm\hbar\omega(q)$, $+$: phonon absorption; $-$: phonon emission. By Debye theory the maximum phonon energy is $k_B\Theta_D\approx0.03$ eV, and scattering happens mainly near the Fermi surface (since the states with $E< E_F$ are all occupied), while $E_F\sim5$ eV $\gg k_B\Theta_D$, so the scattering can be treated as elastic.

② **Momentum conservation.** Computing the absorption & emission matrix elements $\to$ yields the <u>momentum-conservation condition</u> (very much like the phonon–phonon interaction, but derived from the quantum point of view):

$$
\frac{A_q}{2}\Big\langle\mathbf k'\Big|\sum_le^{\pm i\mathbf q\cdot\mathbf R_l}\hat{\mathbf e}\cdot\nabla U(\mathbf r-\mathbf R_l)\Big|\mathbf k\Big\rangle,\qquad |\mathbf k\rangle=e^{i\mathbf k\cdot\mathbf r}u_{\mathbf k}(\mathbf r)\ \text{is a Bloch wave}.
$$

So the matrix element is

$$
\begin{aligned} &\frac{A_q}{2}\sum_le^{\pm i\mathbf q\cdot\mathbf R_l}\int e^{-i(\mathbf k'-\mathbf k)\cdot\mathbf r}u_{\mathbf k'}^*(\mathbf r)u_{\mathbf k}(\mathbf r)\,\hat{\mathbf e}\cdot\nabla U(\mathbf r-\mathbf R_l)\,d\mathbf r\\ ={}&\frac{A_q}{2}\Big(\underbrace{\sum_le^{-i(\mathbf k'-\mathbf k\mp\mathbf q)\cdot\mathbf R_l}}\Big)\Big(\hat{\mathbf e}\cdot\int e^{-i(\mathbf k'-\mathbf k)\cdot\boldsymbol\xi}u_{\mathbf k'}^*(\boldsymbol\xi)u_{\mathbf k}(\boldsymbol\xi)\,\nabla U(\boldsymbol\xi)\,d\boldsymbol\xi\Big) =\frac{A_q}{2}\hat{\mathbf e}\cdot\mathbf I_{\mathbf k'\mathbf k}\,\delta_{\mathbf k'-\mathbf k\mp\mathbf q,\mathbf K_n}, \end{aligned}
$$

$$
\mathbf I_{\mathbf k'\mathbf k}=N\int e^{-i(\mathbf k'-\mathbf k)\cdot\boldsymbol\xi}u_{\mathbf k'}^*(\boldsymbol\xi)u_{\mathbf k}(\boldsymbol\xi)\,\nabla U(\boldsymbol\xi)\,d\boldsymbol\xi,\qquad \text{using}\ \frac1N\sum_le^{-i(\mathbf k'-\mathbf k\mp\mathbf q)\cdot\mathbf R_l}=\delta_{\mathbf k'-\mathbf k\mp\mathbf q,\mathbf K_n}.
$$

Hence the quasi-momentum conservation condition $\mathbf k'=\mathbf k\pm\mathbf q+\mathbf K_n$ ($+$: phonon absorption; $-$: phonon emission). $\mathbf I_{\mathbf k'\mathbf k}$ is proportional to $\nabla U$: in metals $U$ is smooth, $\nabla U$ is relatively small, scattering is relatively weak, and the conductivity is relatively large.

③ **Normal (N) processes & umklapp (U) processes.**

1. **N processes**: $\mathbf K_n=0$, so $\mathbf k'=\mathbf k\pm\mathbf q$, with $\mathbf k',\mathbf k,\mathbf q$ all in the 1BZ. These correspond to small-angle scattering,

$$
q=|\mathbf k_F'-\mathbf k_F|=2k_F\sin\frac\eta2 .
$$

![Figure 52](/posts/solid-state-physics-note-3/fig_52.png)

*Labels: 几乎仅在 = almost only, 面附近 = near the surface.*

One electron per atom, the same $n$: for <u>simple monovalent metals</u>, the free-electron model gives $k_F=(3\pi^2n)^{1/3}$, while the Debye model gives the maximum phonon wave vector $q_D=(6\pi^2n)^{1/3}$, so $\dfrac{k_F}{q_D}\approx\Big(\dfrac12\Big)^{1/3}$. For N processes, $q\le q_D$ $\to$ $\eta\le2\arcsin2^{-2/3}$: the restricted range of scattering angles (a very rough estimate).

2. **U processes**: $\mathbf K_n\neq0$, $\mathbf k'=\mathbf k\pm\mathbf q+\mathbf K_n$; now $\mathbf k'-\mathbf k$ lies outside the 1BZ, corresponding to large-angle scattering. And when the Fermi surface is close to the BZ boundary, even a very small $\mathbf q$ can cause such scattering.

![Figure 53](/posts/solid-state-physics-note-3/fig_53.png)

The minimum distance $q_{\min}$ between two Fermi spheres at the zone boundary corresponds to the minimum phonon wave vector $q_{\min}$ for a U process, with energy $\hbar\omega_{\min}$; so for temperatures $T<\hbar\omega_{\min}/k_B$, thermal excitation cannot supply phonons of that energy, and U processes are frozen out.

In summary, the scattering probability with participation of a phonon $\mathbf q$ can be written as

$$
\theta(\mathbf k',\mathbf k,\mathbf q)_\pm=\frac{\pi^2}{2\hbar}|A_q|^2\,|\hat{\mathbf e}\cdot\mathbf I_{\mathbf k\mathbf k'}|^2\,\delta[E(\mathbf k')-E(\mathbf k)\mp\hbar\omega(q)]\,\delta_{\mathbf k'-\mathbf k\mp\mathbf q,\mathbf K_n},
$$

$+$: phonon absorption; $-$: phonon emission.

### 5.7.3　Temperature Dependence of the Resistivity

The final result of the discussion above:

$$
\theta(\mathbf k',\mathbf k,\mathbf q)_\pm=\frac{\pi^2}{2\hbar}\underbrace{|A_q|^2\,|\hat{\mathbf e}\cdot\mathbf I_{\mathbf k\mathbf k'}|^2}_{\text{still room for discussion}}\,\delta[E(\mathbf k')-E(\mathbf k)\mp\hbar\omega(q)]\,\delta_{\mathbf k'-\mathbf k\mp\mathbf q,\mathbf K_n}.
$$

The following discussion is restricted to isotropic, approximately elastic scattering and N processes, which corresponds to fairly low temperatures.

Simple lattice $\to$ 1 atom per unit cell; in 3D $\Rightarrow$ $3N$ acoustic phonons (2 transverse, 1 longitudinal). Since the vibrational modes are orthogonal, the effect of each mode can be computed separately.

**For any single vibrational mode**: the amplitude $|A_q|^2$ depends on temperature, and can be estimated from the average energy of a normal mode:

$$
T=\sum_l\frac12m\dot u_l^2=\sum_l\frac m2A_q^2\omega^2(q)\sin^2[\mathbf q\cdot\mathbf R_l-\omega(q)t],\qquad \langle T\rangle=\frac N4m|A_q|^2\omega^2(q)=\frac12\langle n(q)\rangle\hbar\omega(q),
$$

hence

$$
{}|A_q|^2=\frac{2\hbar\langle n(q)\rangle}{Nm\omega(q)},\qquad \langle n(q)\rangle=\frac{1}{e^{\hbar\omega(q)/k_BT}-1}\ \text{(average occupation number)}.
$$

(Using another extremely simplified model) the Debye model: ignore the difference between the longitudinal and transverse sound velocities $\big(\frac{d\omega}{dq}\big)$, $\omega(q)=\bar cq$. Then

$$
\theta(\mathbf k,\mathbf k',\mathbf q)=\frac{\pi^2}{Nm\bar c^2}\Big|\hat{\mathbf e}\cdot\frac{\mathbf I_{\mathbf k\mathbf k'}}{|\mathbf q|}\Big|^2\langle n(q)\rangle\,\omega(q)\,\delta_{\mathbf k_F'-\mathbf k_F,\pm\mathbf q}\,\delta[E(\mathbf k')-E(\mathbf k)] .
$$

**Now take all lattice-wave vibrational modes into account** (2 transverse and 1 longitudinal; integrate over $\mathbf q$ space, with all phonon modes uniformly distributed):

$$
\theta(\mathbf k,\mathbf k')=\frac{3}{(2\pi)^3}\frac{\pi^2}{Nm\bar c^2}\int\Big|\hat{\mathbf e}\cdot\frac{\mathbf I_{\mathbf k\mathbf k'}}{|\mathbf q|}\Big|^2\langle n(q)\rangle\,\omega(q)\,\delta_{\mathbf k_F'-\mathbf k_F,\pm\mathbf q}\,\delta[E(\mathbf k')-E(\mathbf k)]\,d^3q .
$$

Then, from $\dfrac{1}{\tau(\mathbf k)}=\dfrac{1}{(2\pi)^2}\int\theta(k,k,\eta)(1-\cos\eta)k_F^2\sin\eta\,d\eta$, we get

$$
\begin{aligned} \frac{1}{\tau(\mathbf k)}&=\frac{1}{(2\pi)^2}\frac{3}{(2\pi)^3}\frac{\pi^2}{Nm\bar c^2}\int d\mathbf k'\int d\mathbf q\,\Big|\hat{\mathbf e}\cdot\frac{\mathbf I_{\mathbf k\mathbf k'}}{|\mathbf q|}\Big|^2\langle n(q)\rangle\,\omega(q)(1-\cos\eta)\,\delta_{\mathbf k_F'-\mathbf k_F,\pm\mathbf q}\,\delta[E(\mathbf k')-E(\mathbf k)]\\ &\overset{\text{turning the $k'$ integral into an $E'$ integral}}{=}\frac{1}{(2\pi)^2}\frac{3}{(2\pi)^3}\frac{\pi^2}{Nm\bar c^2} \iiint\Big|\hat{\mathbf e}\cdot\frac{\mathbf I_{\mathbf k\mathbf k'}}{|\mathbf q|}\Big|^2\langle n(q)\rangle\,\omega(q)(1-\cos\eta)\,\delta_{\mathbf k_F'-\mathbf k_F,\pm\mathbf q}\,\delta[E'-E]\\ &\hspace{14em}\times\underbrace{2\pi\sin\eta\,k'^2\Big(\frac{dE'}{dk'}\Big)^{-1}d\eta\,dE'}\,dq\\ &=\frac{3}{(2\pi)^4}\frac{\pi^2}{Nm\bar c^2}k_F^2\Big(\frac{dE'}{dk'}\Big)^{-1}_{k_F}\int\Big|\hat{\mathbf e}\cdot\frac{\mathbf I_{\mathbf k\mathbf k'}}{|\mathbf k_F'-\mathbf k_F|}\Big|^2\langle n(\mathbf k_F'-\mathbf k_F)\rangle\,\omega(\mathbf k_F'-\mathbf k_F)(1-\cos\eta)\sin\eta\,d\eta . \end{aligned}
$$

Now consider the high- and low-temperature limits: $\mathbf I_{\mathbf k\mathbf k'}\sim\nabla U$, $|\mathbf k_F'-\mathbf k_F|\approx\dfrac1a$ ($a$ is the unit-cell size), so $\dfrac{\mathbf I_{\mathbf k\mathbf k'}}{|\mathbf k_F'-\mathbf k_F|}\approx a\nabla U$, roughly of order eV and **roughly taken to be** independent of the scattering angle.

① **High-temperature limit.** $\langle n(\mathbf k_F'-\mathbf k_F)\rangle=\dfrac{1}{e^{\hbar\omega(\mathbf k_F'-\mathbf k_F)/k_BT}-1}\approx\dfrac{k_BT}{\hbar\omega(\mathbf k_F'-\mathbf k_F)}$; substituting gives

$$
\frac{1}{\tau(k_F)}=\frac{3}{(2\pi)^4}\frac{\pi^2}{Nm\bar c^2}k_F^2\Big(\frac{dE}{dk}\Big)^{-1}_{k_F}\frac{k_BT}{\hbar}\underbrace{\int\Big|\hat{\mathbf e}\cdot\frac{\mathbf I_{\mathbf k\mathbf k'}}{|\mathbf k_F'-\mathbf k_F|}\Big|^2(1-\cos\eta)\sin\eta\,d\eta}_{\text{integral over the possible scattering angles}} ,
$$

so $\dfrac{1}{\tau(k_F)}\propto T$, and from $\rho=\dfrac{m^*}{ne^2}\dfrac{1}{\tau(k_F)}$ we get

> **[High-temperature limit (no U processes)]**
>
> The resistivity $\rho\propto T$.

② **Low-temperature limit.**

$T\ll\Theta_D$: only small phonons can take part in scattering $\to$ the scattering angle $\eta$ is small:

$$
1-\cos\eta\approx\frac12\eta^2,\quad \sin\eta\approx\eta,\quad \omega=\bar c|\mathbf k_F'-\mathbf k_F|\approx\bar ck_F\eta .
$$

![Figure 54](/posts/solid-state-physics-note-3/fig_54.png)

*Labels: 小角散射 = small-angle scattering.*

Hence

$$
\frac{1}{\tau(k_F)}=\frac{3}{(2\pi)^4}\frac{\pi^2}{Nm\bar c^2}\frac{1}{2(\bar ck_F)^4}k_F^2\Big(\frac{dE}{dk}\Big)^{-1}_{k_F}\int_0^{\omega_D}\Big|\hat{\mathbf e}\cdot\frac{\mathbf I_{\mathbf k\mathbf k'}}{|\mathbf k_F'-\mathbf k_F|}\Big|^2\frac{\omega^4}{e^{\hbar\omega/k_BT}-1}d\omega ,
$$

where $\omega_D$ is the Debye frequency, $\omega_D=\bar cq_D$ $\to$ sets the upper limits of the phonon $q$ and $\omega$. Letting $\xi=\hbar\omega/k_BT$,

$$
\frac{1}{\tau(k_F)}=\frac{3}{(2\pi)^4}\frac{\pi^2}{Nm\bar c^2}\frac{1}{2(\bar ck_F)^4}k_F^2\Big(\frac{dE}{dk}\Big)^{-1}_{k_F}\Big(\frac{k_BT}{\hbar}\Big)^5\int_0^\infty\Big|\hat{\mathbf e}\cdot\frac{\mathbf I_{\mathbf k\mathbf k'}}{|\mathbf k_F'-\mathbf k_F|}\Big|^2\frac{\xi^4}{e^\xi-1}d\xi .
$$

> **[Bloch $T^5$ law]**
>
> At low temperature, $\rho\propto T^5$.

Simplifying the factor $(dE/dk)^{-1}_{k_F}$ under isotropy: for a spherical Fermi surface, the density of states per unit volume is

$$
N(E)=\frac{2}{(2\pi)^3}\int\frac{dS_E}{|\nabla_{\mathbf k}E(\mathbf k)|}=\frac{1}{4\pi^3}\frac{4\pi k_F^2\,dk}{dE}=\frac{k_F^2}{\pi^2}\Big(\frac{dE}{dk}\Big)^{-1}_{k_F}=\frac{m^*k_F}{\pi^2\hbar^2}.
$$

So $\dfrac1\tau\propto$ the effective mass $m^*$ at the Fermi surface: it depends not only on $T$ but also on the <u>effective mass</u>. By band theory, the d bands of transition metals are very narrow $\to$ large $m^*$, large $N(E)$, which explains why transition metals have <u>high resistivity</u>. (?) Review: 4.12, limitations of band theory: transition-metal oxides should be conductors, yet they are insulators.

## 5.8　Plasmons & Quasi-Electrons

The electron theory of metals is built on independent electrons, treating the e–e interaction as a <u>mean field</u>. Below we discuss why the independent-electron assumption still holds for metals.

### 5.8.1　Plasmons

The interaction between $e^-$–$e^-$ $\to$ Coulomb $\to$ **long-range** interaction, i.e. an electron does not interact only with its neighbors. On macroscopic scales, the long-range nature of the force shows up through the <u>electric field caused by deviations from charge neutrality</u> **in local regions** of the crystal (present throughout the whole crystal), so the long-range interaction $\to$ can be treated approximately with <u>macroscopic methods</u>.

Free-electron-gas model: the discrete positive ions $\to$ a uniform, immobile positive-charge background (charge neutrality keeps the electrons from flying apart explosively under Coulomb repulsion) $\to$ the jellium model of the free electron gas in metals: a <u>plasma</u>, in which at least one of the 2 kinds of charge can move. Positive charge density $=$ average electron charge density $\rho_0=-ne$; the electrons are mobile $\to$ their density is written $\rho(\mathbf r,t)$. The electric field $\mathbf E$ from local deviations from neutrality satisfies $\nabla\cdot\mathbf E=(\rho-\rho_0)/\varepsilon_0$.

In the electric field the electrons accelerate, $m\dfrac{d\mathbf v}{dt}=-e\mathbf E$, where we ignore the collision effects of Ohm's law. To solve for the charge distribution we have charge conservation

$$
\frac{\partial\rho}{\partial t}+\nabla\cdot(\rho\mathbf v)=0 .
$$

If $\rho-\rho_0\ll\rho_0$, then $\dfrac{\partial\rho}{\partial t}+\rho_0\nabla\cdot\underbrace{\mathbf v}_{v\text{ field}}=0$; applying $\dfrac{\partial}{\partial t}$ again $\to$

$$
\frac{\partial^2\rho}{\partial t^2}=-\rho_0\nabla\cdot\underbrace{\frac{d\mathbf v}{dt}}_{a\text{ field}}=+\frac{\rho_0e}{m}\nabla\cdot\mathbf E=-\frac{ne^2}{m\varepsilon_0}(\rho-\rho_0).
$$

($\dfrac{D\mathbf v}{Dt}=\dfrac{\partial\mathbf v}{\partial t}+\mathbf v\cdot\nabla\mathbf v$, $m\dfrac{\partial\mathbf v}{\partial t}\approx-e\mathbf E$?)

> **[Plasma oscillation]**
> 
> $$\frac{\partial^2(\rho-\rho_0)}{\partial t^2}+\omega_p^2(\rho-\rho_0)=0,\qquad \omega_p^2=\frac{ne^2}{m\varepsilon_0}.$$
>
> This shows that any perturbation of the uniform charge density oscillates at $\omega_p$.
>

Because the Coulomb potential is long-ranged, the e–e correlations show up in this collective motion.

The above is only the long-wavelength limit ($q\to0$); a more detailed theory gives $\omega_q=\omega_p+\dfrac{3q^2v_F^2}{10\omega_p}$, where $v_F$ is the electron Fermi velocity.

The collective plasma oscillation in metals originates from the long-range part of the Coulomb force between electrons. Since the Coulomb field is longitudinal, this is a longitudinal plasma oscillation, i.e. a <u>charge-density wave</u>. The quantum of the plasma oscillation is $\hbar\omega_p$: the **plasmon**.

Order-of-magnitude estimate: $n\sim10^{29}\,\mathrm m^{-3}$, $\omega_p\sim10^{16}\,\mathrm s^{-1}$, $\hbar\omega_p\sim10^{-18}\,\mathrm J\sim10$ eV, higher than the Fermi energy of metals. So plasma oscillations in metals are <u>not normally excited at ordinary temperatures</u>; but when a high-energy electron beam passes through a thin metal film, it can excite <u>plasma oscillations</u>: measuring the <u>energy-loss spectrum</u> of the beam gives an oscillating curve with period $\hbar\omega_p$ (from exciting <u>plasmons</u>, $\Delta E=(n+\frac12)\hbar\omega_p$).

And the collision relaxation time is $\sim10^{-12}$ s, so $\omega_p\tau\gg1$, and neglecting collisions is a good approximation: a plasmon goes through a considerable number of oscillations between 2 collisions.

### 5.8.2　Individual Excitations of the Electron Gas

<u>Plasmons</u> are <u>collective excitations</u> of the metallic electron gas, quite different from the single electrons of the electron theory of metals. (Phonons can be one too: collective vibrations of the positive charges.) Besides these, there are also <u>individual excitations</u> of electrons.

![Figure 55](/posts/solid-state-physics-note-3/fig_55.png)

Ground state of the electron gas: state $\mathbf k$ $\to$ empty state $\mathbf k+\mathbf q$, producing an electron in state $\mathbf k+\mathbf q$ & a hole at $\mathbf k$. The energy of such an individual electron–hole pair excitation is:

$$
\hbar\omega_{kq}=\frac{\hbar^2(\mathbf k+\mathbf q)^2}{2m}-\frac{\hbar^2\mathbf k^2}{2m}=\frac{\hbar^2}{2m}(q^2+2\mathbf k\cdot\mathbf q).
$$

Pauli principle: $k\le k_F$, $|\mathbf k+\mathbf q|>k_F$,

$$
\hbar\omega_{kq}^{\max}=\frac{\hbar^2}{2m}(q^2+2k_Fq),\qquad \hbar\omega_{kq}^{\min}=\begin{cases}\dfrac{\hbar^2}{2m}(q^2-2k_Fq),&q>2k_F\\[2mm] 0,&q\le2k_F\end{cases}.
$$

![Figure 56](/posts/solid-state-physics-note-3/fig_56.png)

![Figure 57](/posts/solid-state-physics-note-3/fig_57.png)

$q_c$ is the dividing point between collective & individual excitations:

1.  For $q< q_c$, $\omega_p(q)>\omega_{kq}^{\max}$, so the collective excitation can neither be excited by individual pairs nor decay into individual excitations: (electron) collective excitation $\not\rightleftarrows$ individual excitation, and the collective excitation is stable;

2.  For $q>q_c$, the collective plasma excitation is <u>unstable</u>.

So plasmons exist only in the long-wavelength region $0< q< q_c$; for $q>q_c$ plasmons are <u>unstable</u>, and <u>only individual excitations exist</u>. This seems to be where the validity of the single-electron assumption comes from.

### 5.8.3　Electrostatic Screening, Quasi-Electrons

Plasmons $\to$ come from the <u>long-range part</u> of the Coulomb interaction; the effective interaction between metal electrons $\to$ the <u>short-range part</u> of the Coulomb potential.

Owing to the Coulomb repulsion between electrons $\to$ an electron pushes away the surrounding electrons, exposing the positive jellium and forming a positive <u>screening cloud</u>: such an electron moving together with positive charge $\to$ a **quasi-electron**; as a result the potential energy between electrons is no longer the long-range Coulomb potential, but a screened potential.

Q: what is the explicit form of the screened potential? Take a <u>point charge $q\delta(\mathbf r)$ in the sea of conduction electrons</u>, with potential $\varphi(\mathbf r)$: a slowly varying screened potential. Assume that, compared with $\lambda_e$, $\varphi(\mathbf r)$ varies slowly, so the electrostatic potential felt by an electron is approximately constant over a large range: the **Thomas–Fermi approximation**.

The charge $q\delta(\mathbf r)$ produces a more slowly varying potential $\varphi(\mathbf r)$, which changes the surrounding charge distribution. In this approximation the <u>electron density</u> can be written as

$$
n(\mathbf r)=\int f\big(\underbrace{E-e\varphi(\mathbf r)}_{\text{energy}}\big)N(E)\,dE ,
$$

where $f(E)$ is the Fermi distribution function (the average occupation number of a state, $\in(0,1)$) and $N(E)$ is the density of states. $e\varphi(\mathbf r)$ is small $\to$

$$
n(\mathbf r)\approx\int\Big[f(E)-e\varphi(\mathbf r)\frac{\partial f}{\partial E}\Big]N(E)\,dE =n+e\varphi(\mathbf r)\int\underbrace{\Big(-\frac{\partial f}{\partial E}\Big)}_{\approx\delta(E-E_F)}N(E)\,dE =\underbrace{n}_{\text{average electron density}}+e\varphi(\mathbf r)N(E_F),
$$

where $n$ cancels the positive background charge, and $e\varphi N(E_F)$ is the extra distribution on top of the average one. The total charge density at $\mathbf r$ is

$$
\rho(\mathbf r)=\underbrace{q\delta(\mathbf r)}_{\text{point charge}}-e^2N(E_F)\varphi(\mathbf r).
$$

Screened potential: $\nabla^2\varphi(\mathbf r)=-\dfrac{1}{\varepsilon_0}\big[q\delta(\mathbf r)-e^2N(E_F)\varphi(\mathbf r)\big]$. Fourier transform $\varphi(\mathbf r)$, $\delta(\mathbf r)$ $\to$ $\varphi(\mathbf r)=\dfrac{1}{(2\pi)^3}\displaystyle\int d\mathbf k\,\varphi(\mathbf k)e^{i\mathbf k\cdot\mathbf r}$, $\delta(\mathbf r)=\dfrac{1}{(2\pi)^3}\displaystyle\int d\mathbf k\,e^{i\mathbf k\cdot\mathbf r}$, and solve:

$$
\varphi(\mathbf k)=\frac{q}{\varepsilon_0(k^2+k_s^2)},\qquad k_s^2=\frac{e^2}{\varepsilon_0}N(E_F)=\frac{e^2mk_F}{\varepsilon_0\pi^2\hbar^2}.
$$

This gives the potential of a charge immersed in the free electron gas:

$$
\begin{aligned} \varphi(\mathbf r)&=\frac{1}{(2\pi)^3}\int d\mathbf k\,\varphi(\mathbf k)e^{i\mathbf k\cdot\mathbf r}=\frac{q}{(2\pi)^3\varepsilon_0}\int d^3k\,\frac{1}{k^2+k_s^2}e^{i\mathbf k\cdot\mathbf r}\\ &=\frac{q}{(2\pi)^3\varepsilon_0}\int_0^\infty dk\,\frac{2\pi k^2}{k^2+k_s^2}\int_{-1}^{1}e^{ikr\cos\theta}d(\cos\theta)\\ &=\frac{q}{2\pi^2\varepsilon_0r}\int_0^\infty dk\,\frac{k\sin(kr)}{k^2+k_s^2}=\frac{q}{4\pi\varepsilon_0r}\underbrace{e^{-k_sr}}_{\text{screening factor}} . \end{aligned}
$$

> **[Yukawa potential]**
> 
> $$\varphi(\mathbf r)=\frac{q}{4\pi\varepsilon_0r}e^{-k_sr},\qquad \lambda=1/k_s\ \text{is the screening length}\sim\text{range of the force}.$$
>
> The extra screening factor turns the Coulomb interaction into a short-range one.
>

For typical metals $n\sim10^{29}\,\mathrm m^{-3}$, $\lambda=\dfrac1{k_s}=\sqrt{\dfrac{\varepsilon_0\pi^2\hbar^2}{e^2m}}\,(3\pi^2n)^{-1/6}\sim1$ Å, so <u>quasi-electrons</u> can be treated approximately as independent particles.

$\lambda\propto n^{-1/6}$: the larger $n$, the stronger the screening and the weaker the correlations between electrons; $E_{\text{Coulomb}}>E_F$, the electrons are in extended states $\to$ single electrons $\to$ individual excitations.

1930s, Wigner: when $n$ is very small, the electrons are strongly correlated $\to$ the electron states localize, forming a regular lattice on the uniform positive background: the <u>Wigner lattice</u>. Found experimentally in 1979.

Screening applied to the positive ions $\to$ the potential of the lattice ions acting on the electrons can be treated as short-range.

> **[In summary]**
>
> When $n$ is large, screening is strong $\left\{\begin{aligned}&\text{electrons}\to\text{extended states}\\&\text{weak electron--electron and electron--lattice correlations}\to\text{prevent bound states from forming}\end{aligned}\right.$; when $n$ drops to some critical value $n_c$, bound states form (TB $\to$ large gap): the Mott transition, metal $\to$ insulator.

### 5.8.4　Transverse Oscillations in a Plasma

So far we discussed longitudinal oscillations; one can also discuss the <u>transverse case</u>, e.g. <u>electromagnetic waves passing through a metal</u>: $\nabla\cdot\mathbf E=0$, so $\rho=\rho_0$, and the transverse plasma oscillations excited by transverse perturbations are <u>not density waves</u>. In this case $\nabla\cdot\mathbf E=(\rho-\rho_0)/\varepsilon_0$ and $\dfrac{\partial\rho}{\partial t}+\rho_0\nabla\cdot\mathbf v=0$ play no role.

Acceleration equation $m\dfrac{d\mathbf v}{dt}=-e\mathbf E$; Maxwell: $-\nabla\times\nabla\times\mathbf E=\dfrac{1}{c^2}\dfrac{\partial^2\mathbf E}{\partial t^2}+\mu_0\dfrac{\partial\mathbf J}{\partial t}$. With $\mathbf J=-ne\mathbf v$,

$$
-\nabla\times\nabla\times\mathbf E=\frac{1}{c^2}\frac{\partial^2\mathbf E}{\partial t^2}+\mu_0\frac{ne^2}{m}\mathbf E=\frac{1}{c^2}\Big(\frac{\partial^2\mathbf E}{\partial t^2}+\omega_p^2\mathbf E\Big).
$$

Note: for longitudinal oscillations $\nabla\times\mathbf E=0$, so $\dfrac{1}{c^2}\Big(\dfrac{\partial^2\mathbf E}{\partial t^2}+\omega_p^2\mathbf E\Big)=0$; for transverse oscillations $\nabla\cdot\mathbf E=0$ $\Rightarrow$ $\nabla^2\mathbf E=\dfrac{1}{c^2}\Big(\dfrac{\partial^2\mathbf E}{\partial t^2}+\omega_p^2\mathbf E\Big)$.

This equation has wave-like solutions $e^{i(\mathbf k\cdot\mathbf r-\omega t)}$ with $k^2=\dfrac{\omega^2-\omega_p^2}{c^2}$, giving the dielectric function

$$
\varepsilon(\omega)=\frac{c^2k^2}{\omega^2}=1-\frac{\omega_p^2}{\omega^2}
$$

(unlike polaritons, here $\mathbf E$ acts on a continuously deformable plasma medium). For $\omega<\omega_p$, $\varepsilon(\omega)<0$, $k$ is imaginary, the electromagnetic wave cannot propagate and is totally reflected; for $\omega>\omega_p$, $k\in\mathbb R$, and the metal is transparent to such waves. Typically $\omega_p\sim10^{16}\,\mathrm s^{-1}$, so metals <u>reflect visible light</u> (metallic luster) but are transparent in the ultraviolet. Similarly to metals, the <u>ionosphere</u> has a small $\omega_p$ and reflects radio waves.

## Chap. 6　Electron Theory of Semiconductors

## 6.1　Basic Features & Classification of Semiconductors

Temperature coefficient of resistance TCR $\Big(\dfrac{dR}{dT}\Big)$: metals $>0$; semiconductors $<0$.

Elemental semiconductors: diamond structure; compound semiconductors: ZnS structure.

![Figure 58](/posts/solid-state-physics-note-3/fig_58.png)

*Labels: 导带 = conduction band, 价带 = valence band, 导带边 = conduction-band edge, 价带边 = valence-band edge.*

$E_g=E_--E_+$: band gap $\sim1$ eV.

**$T=0$**: valence band full, conduction band empty: then it is an insulator $\big(\frac{dR}{dT}<0\big)$, i.e. a pure semiconductor.

**$T$ finite**: thermal excitation, impurities, lattice defects, deviations from stoichiometry $\to$ excitation from the valence band to the conduction band $\to$ conduction.

2 kinds of carriers: electrons and holes.

### 6.1.1　Intrinsic Semiconductors: Pure

Intrinsic excitation: valence band $\to$ conduction band, carrier concentration $n=p\sim\dfrac{k_BT}{E_g}$ ($n$: electrons, $p$: holes; positively correlated).

<u>Bonding picture</u>: valence band $=$ bound electrons in covalent bonds $\xrightarrow{\text{thermal excitation}}$ conduction band $=$ conduction electrons.

### 6.1.2　Extrinsic Semiconductors

<u>Doping</u> and <u>changes of composition</u> (compounds) $\to$ markedly change the electrical properties.

① **Donor and acceptor impurities.** Impurities $\to$ break the periodicity $\to$ <u>create localized states in the band gap</u>.

![Figure 59](/posts/solid-state-physics-note-3/fig_59.png)

*Labels: 导带 = conduction band, 价带 = valence band, 激发更容易 = easier to excite.*

Providing, near the conduction-band edge, a localized level $E_D$ **carrying an electron** (possibly an extra electron): donor impurity; providing, near the valence-band top, a localized level $E_A$ **carrying a hole** (one electron short, i.e. an extra hole): acceptor impurity.

Donor ionization energy $E_i^D=E_--E_D$, acceptor ionization energy $E_i^A=E_A-E_+$, $\ll E_g$: easier to excite. With donor impurities $\to$ n-type semiconductor: conduction-electron concentration $n>$ valence-hole concentration $p$; with acceptor impurities $\to$ p-type semiconductor: $n< p$.

② **Donor & acceptor impurity states.** Dope a group-IV elemental semiconductor with a small amount of a group-V element: there is an <u>extra electron</u>; let us find its energy level and ionization energy. It is like As$^+$ plus $e^-$: a hydrogen-like atom.

$$
\text{donor ionization energy}\quad E_i^D=\frac{e^4m^*}{2(4\pi\varepsilon_0\varepsilon\hbar)^2}=\frac{m^*}{m\varepsilon^2}E_H ,
$$

where $m^*$ is the effective mass and $\varepsilon$ the relative dielectric function $\to$ both reflect the influence of the surrounding ions. For Si: $m^*\sim0.2m$, $\varepsilon\sim11.8$, $E_i^D\sim19.5$ meV, $E_g\sim1.17$ eV.

The donor Bohr radius is $a_D=\dfrac{4\pi\varepsilon_0\varepsilon\hbar^2}{m^*e^2}=\dfrac{\varepsilon m}{m^*}a_B$, $a_D\sim30$ Å, which is quite large, so at high impurity concentration the <u>wave functions overlap</u>: the impurity levels broaden into a band.

For acceptor impurities, a semi-quantitative analysis with electrons replaced by holes gives the same result. Impurities such as Au can form deep levels in the gap, far from the band edges.

### 6.1.3　Band Gaps of Semiconductors

Intrinsic optical absorption: transitions of electrons from the valence band to the conduction band caused by illumination (photoresistors).

$$
\text{energy and momentum conservation}\quad\left\{\begin{aligned}&E_c(\mathbf k^{\prime})-E_v(\mathbf k)=\hbar\omega_{\text{photon}}\\&\hbar\mathbf k^{\prime}-\hbar\mathbf k=\hbar\mathbf k_{\text{photon}}\ (+\hbar\mathbf K_n)\end{aligned}\right.
$$

But $k_{\text{photon}}$ is very small, so there are almost no U processes. The minimum photon energy for intrinsic absorption is $\hbar\omega_{\text{photon}}^{\min}=E_g$, with threshold wavelength $\lambda_0=2\pi\hbar c/E_g$: the intrinsic absorption edge. Typically $\lambda_{\text{photon}}\sim10^{-4}$ cm, $k_{\text{photon}}\sim10^4\,\mathrm{cm}^{-1}\ll k_{\text{electron}}\sim\dfrac{2\pi}{a}\sim10^8\,\mathrm{cm}^{-1}$, so almost $\mathbf k=\mathbf k'$: just direct, or vertical, transitions between different bands. Momentum conservation makes $\mathbf k'=\mathbf k$ hold almost exactly, but not all semiconductors have direct transitions at the band edge.

![Figure 60](/posts/solid-state-physics-note-3/fig_60.png)

*Labels: 等 = etc., 直接能隙半导体 = direct-gap semiconductor, 间接能隙半导体 = indirect-gap semiconductor.*

Indirect gap: a phonon is created or annihilated in the process, so

$$
\hbar\mathbf k'-\hbar\mathbf k=\underbrace{\pm\hbar\mathbf q}_{\text{dominant}}+\hbar\mathbf k_{\text{photon}},\qquad E_g=E_--E_+=\underbrace{\hbar\omega_{\text{photon}}}_{\text{dominant}}\pm\hbar\omega_{\text{phonon}},\qquad \hbar\omega_{\text{phonon}}\sim0.01\,\text{eV}\ll E_g .
$$

Band-edge transitions involving phonons $\to$ <u>indirect, non-vertical transitions</u>, with much smaller transition probability.

Intrinsic optical absorption is the best way to measure the <u>band gap of a semiconductor</u>:

![Figure 61](/posts/solid-state-physics-note-3/fig_61.png)

*Labels: 光 = photon, 吸收 = absorption, 直接能隙半导体 = direct-gap semiconductor, 声 = phonon, 间接能隙半导体 = indirect-gap semiconductor.*

Direct gap: $E_g=\hbar\omega_g$ (better at $T=0$ K, but the direct transition corresponds to the minimum intrinsic-absorption frequency, i.e. $\omega_g$). Indirect gap: $E_{\text{vert}}$ corresponds to the direct-transition threshold. In general, i: indirect gap; d: direct gap.

### 6.1.4　Excitons

In the discussion above, excitation lifts a valence electron into the conduction band, creating an electron and a hole, but their interaction has not yet been considered. The Coulomb potential $V(r)=-\dfrac{e^2}{4\pi\varepsilon_0\varepsilon r}$ may form bound states. (Simplification) If the constant-energy surfaces of electron and hole are spherical and non-degenerate $\to$ the system can be treated as a hydrogen-like atom. Taking the valence-band top as the energy origin:

$$
\text{energy levels}\quad E_n=E_g-\frac{\mu e^4}{2(4\pi\varepsilon_0\varepsilon\hbar)^2n^2}\quad(n\ \text{is the level index}),
$$

$$
\text{Bohr radius}\quad a=\frac{4\pi\varepsilon_0\varepsilon\hbar^2}{\mu e^2},\qquad \mu=\frac{m_+^*m_-^*}{m_+^*+m_-^*}\ \text{(reduced mass)}.
$$

![Figure 62](/posts/solid-state-physics-note-3/fig_62.png)

*Labels: 类氢原子能级 = hydrogen-like levels, 激子能量） = exciton energy).*

$n=1$ gives the **maximum energy difference** between the <u>conduction-band bottom</u> & the <u>exciton bound state</u>. Order-of-magnitude estimate: for Si, $a_{\text{Bohr}}\gg a_{\text{Lattice}}$, $\Delta E\sim$ meV: such an exciton can be pictured as an electron and hole moving over many lattice sites while bound to each other. Weakly bound, it easily absorbs photon energy and turns into a free electron & hole: the **Wannier–Mott exciton**.

![Figure 63](/posts/solid-state-physics-note-3/fig_63.png)

*Labels: 激子 = exciton, 种去向（ = possible fates (, 类似一种中间态 = a kind of intermediate state, 吸收光子，变为自由电子 = absorbs a photon and becomes a free electron, 空穴 = hole, 复合发光 = recombines and emits light, 给出激子的 = gives the exciton's, 寿命 = lifetime, 一般为 = typically, 量级 = order of magnitude, 不被激发也会衰变） = decays even if not excited).*

Q: can the exciton lifetime be changed? High exciton density $\to$ a condensed exciton phase: the **electron–hole droplet**, with lower energy and greater stability. Excitons in the droplet $\to$ form conducting electrons & holes; light emission $\to$ spectrum.

Molecular crystals, ionic crystals $\to$ can host excitons localized on a single atom or molecule $\to$ tightly bound excitons: the **Frenkel exciton**. Since the exciton is localized near a molecule or atom, it is almost an <u>atomic excited state</u>; but through the coupling between neighboring atoms, the exciton can hop from one atom to another and propagate through the crystal as a wave.

In metals, the hole left after a valence electron is excited is short-lived, but excitation with X-rays can prolong it and form excitons $\to$ anomalous features in X-ray absorption.

## 6.2　Band Structure & Effective Mass at Semiconductor Band Edges

### 6.2.1　The $\mathbf k\cdot\mathbf p$ Method of Band Calculation

We want the bands near high-symmetry points. Bloch wave $\psi_{\mathbf k}^n(\mathbf r)=e^{i\mathbf k\cdot\mathbf r}u_{\mathbf k}^n(\mathbf r)$; the periodic factor satisfies

$$
\Big(\frac{p^2}{2m}+\frac{\hbar\mathbf k\cdot\mathbf p}{m}+\frac{\hbar^2k^2}{2m}+V\Big)u_{\mathbf k}^n(\mathbf r)=E_n(\mathbf k)\,u_{\mathbf k}^n(\mathbf r).
$$

Take the band-edge wave vector $\mathbf k_0$, e.g. the $\Gamma$ point $\mathbf k_0=(0,0,0)$:

$$
\Big(\frac{p^2}{2m}+V\Big)u_0^n(\mathbf r)=E_n(0)\,u_0^n(\mathbf r)\qquad(\text{for }H_0\text{}),
$$

If this is solved completely, the extra terms in the general equation can be treated as a perturbation; <u>the solutions $u_0^n(\mathbf r)$ form a complete orthonormal set</u>. The perturbation $\propto k$, so this suits the spectrum at small $k$. In principle, as long as the problem at $\mathbf k_0$ is solved completely, $\mathbf k_0+\Delta\mathbf k$ can also be handled perturbatively.

① **Effective mass near a non-degenerate extremum.** If $\mathbf k_0=0$ is an **extremum** (first-order energy term vanishes) and non-degenerate, then

$$
\begin{aligned} u_{\mathbf k}^n(\mathbf r)&=u_0^n(\mathbf r)+\frac\hbar m\sum_{n'\neq n}\frac{\langle u_0^n|\mathbf k\cdot\mathbf p|u_0^{n'}\rangle}{E_n(0)-E_{n'}(0)}u_0^{n'}(\mathbf r),\\ E_n(\mathbf k)&=E_n(0)+\frac{\hbar^2k^2}{2m}+\frac{\hbar^2}{m^2}\sum_{n'\neq n}\frac{\langle u_0^n|\mathbf k\cdot\mathbf p|u_0^{n'}\rangle\langle u_0^{n'}|\mathbf k\cdot\mathbf p|u_0^n\rangle}{E_n(0)-E_{n'}(0)}\\ &=E_n(0)+\frac{\hbar^2k^2}{2m}+\frac{\hbar^2}{m^2}\sum_{n'\neq n}\sum_{\alpha,\beta}\frac{\langle u_0^n|p_\alpha|u_0^{n'}\rangle\langle u_0^{n'}|p_\beta|u_0^n\rangle}{E_n(0)-E_{n'}(0)}k_\alpha k_\beta,\qquad \alpha,\beta=x,y,z. \end{aligned}
$$

Choosing the principal axes appropriately (diagonalizing), we have

$$
E_n(\mathbf k)=E_n(0)+\frac{\hbar^2k^2}{2m}+\frac{\hbar^2}{m^2}\sum_{n'\neq n}\sum_\alpha\frac{|\langle u_0^n|p_\alpha|u_0^{n'}\rangle|^2}{E_n(0)-E_{n'}(0)}k_\alpha^2 .
$$

Only the second-order $\mathbf k\cdot\mathbf p$ correction to the energy is involved here. In general, near a band extremum

$$
E_n(\mathbf k)=E_n(0)+\frac12\Big[\frac{\partial^2E_n(\mathbf k)}{\partial k_x^2}\Big]_0k_x^2+\cdots=E_n(0)+\frac{\hbar^2}{2}\sum_\alpha\frac{k_\alpha^2}{m_\alpha^*}\quad\text{(definition of the effective mass)},
$$

so $m_\alpha^{*-1}=\dfrac{1}{\hbar^2}\Big[\dfrac{\partial^2E_n(\mathbf k)}{\partial k_\alpha^2}\Big]_0$. Comparing with perturbation theory:

> **[$\mathbf k\cdot\mathbf p$ effective mass]**
> 
> $$\frac{1}{m_\alpha^*}=\frac1m+\underbrace{\frac{2}{m^2}\sum_{n'\neq n}\frac{|\langle u_0^n|p_\alpha|u_0^{n'}\rangle|^2}{E_n(0)-E_{n'}(0)}}_{\mathbf k\cdot\mathbf p\ \text{coupling term}} .$$
>
> This shows that the $\mathbf k\cdot\mathbf p$ coupling between electron states of <u>different bands</u> changes the effective mass of electrons in a crystal: it is a result of the coupling **between different bands**!
>

Coupling term $\dfrac{|\langle u_0^n|\mathbf k\cdot\mathbf p|u_0^{n'}\rangle|^2}{E_n(0)-E_{n'}(0)}$: the numerator is a matrix element (coupling only if it is nonzero), and the denominator is an energy difference (the larger $\Delta E$, the smaller the contribution $\to$ one can keep just a few nearby bands).

In summary, one can start from a simple <u>two-band model</u> (conduction band c and valence band v):

$$
\frac{1}{m_\alpha^*}=\frac1m+\frac{2}{m^2}\frac{1}{E_g}|\langle u_0^c|p_\alpha|u_0^v\rangle|^2 .
$$

Small gap $E_g$ $\to$ small effective mass.

![Figure 64](/posts/solid-state-physics-note-3/fig_64.png)

For crystals with cubic symmetry, $\dfrac{1}{m_\alpha^*}$ is generally a scalar: isotropic.

For semiconductors such as Si and Ge, the conduction-band edge is not at the $\Gamma$ point at the BZ center, so $\mathbf k_0\neq0$, but by symmetry it always lies on certain symmetry axes. The $\mathbf k\cdot\mathbf p$ approximation gives a similar result

$$
\frac{1}{m_\alpha^*}=\frac1m+\frac{2}{m^2}\sum_{n'\neq n}\frac{|\langle u_{\mathbf k_0}^n|p_\alpha|u_{\mathbf k_0}^{n'}\rangle|^2}{E_n(\mathbf k_0)-E_{n'}(\mathbf k_0)},
$$

generally anisotropic $\to$ $m_l^*$ along the symmetry axis, $m_t^*$ perpendicular to it.

② **Band structure & effective mass near a degenerate extremum.**
