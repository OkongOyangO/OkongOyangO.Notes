---
title: "😧Non-Hermitian Physics Note (1) | An Introduction to Non-Hermitian Physics"
date: 2021-12-07T17:54:05+08:00
draft: false
math: true
tags: ["Non-Hermitian Physics", "Exceptional Points", "Handwritten Notes"]
categories: ["Physics Notes"]
---

Lately I've been following the direction related to my own seminar and have started chewing through loads of papers (read: fishing three days, drying the nets for two～

<!--more-->

Half a year ago, on my advisor's recommendation, I started on Ueda's 200-page review. Since it opens with mathematical theorems, I promptly lost interest for five months. Only after picking it up again recently did I realize that non-Hermitian physics is a really fun and novel (?) field.

What got me going was last year's baseball tournament (scratch that), ahem, what got me going was a review by my advisor and a senior labmate. It explains things very clearly, at least not as forbidding as the mathematical theorems at the front of the review (really I'm just too weak), and after reading it I promptly plagiarized it into one of my Zhihu answers:

[Could you explain how the generalized Brillouin zone is introduced?](https://www.zhihu.com/question/475328059/answer/2256469459)

After that I wanted to learn about NHQM (Non-Hermitian Quantum Mechanics) and Quantum Open Systems in general. Ueda's review is very clear, but I'm too weak, so it still felt forbidding.

So on the all-powerful Bilibili I found a video of **prehistoric non-Hermitian physics taming humans** XP:

[An Introduction to Non-Hermitian Physics, Supeng Kou | bilibili](https://www.bilibili.com/video/BV1tv411n7tM)

Below are the **notes a prehistoric human tried to take**, please accept them with a smile (

**Handwritten original (PDF):** [nonhermitian_01_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/nonhermitian_01/nonhermitian_01_handwritten.pdf)

**LaTeX typeset version (PDF):** [nonhermitian_01_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/nonhermitian_01/nonhermitian_01_latex.pdf)

> Originally published on Zhihu (in Chinese): <https://zhuanlan.zhihu.com/p/442374945>

---

## 1　From Quantum Open System To Non-Hermitian System

- e.g. particle decay $\leftrightarrow$ imaginary part of the energy level;

- e.g. spontaneous transition $\Rightarrow$ coupling of the atom to the vacuum electromagnetic field;

- Many-body non-hermiticity: imaginary part of the energy $\Leftrightarrow$ level broadening,

$$
G^R(\omega)=\big(\omega-H(k,\omega)\big)^{-1},\qquad H(k,\omega)=H_0(k)+\underbrace{\Sigma(k,\omega)}_{\text{Self-Energy}} ;
$$

- e.g. decoherence.

**Master Equation.**

$$
\begin{aligned} \dot\rho&=-\frac i\hbar[H,\rho]-\frac12\gamma\sum_i\big(L_i^\dagger L_i\rho+\rho L_i^\dagger L_i-2L_i\rho L_i^\dagger\big)\\ &=-i\big[H_{\rm eff}\rho-\rho H_{\rm eff}^\dagger\big]+\underbrace{\gamma\sum_iL_i\rho L_i^\dagger}_{\text{Jump Term}} , \end{aligned}
$$

The Jump Term causes decoherence and has to be projected out.

> **[effective NH Hamiltonian]**
> 
> $$H_{\rm eff}=H-\frac i2\gamma\sum_iL_i^\dagger L_i ,$$
>
> $\mathrm{Re}(E)$: Effective Energy; $\mathrm{Im}(E)$: Decay Rate of each Eigenstate.
>

**NH Quantum System $\neq$ Quantum Open System.** It requires:

- the subsystem is separable, not entangled;

- we do not care about the microscopic information of the Env;

- independence of the subsystem;

- controllability of the system;

- a special Coupling.

Weak measurement $+$ state selection: a special, controlled open system $\to$ study the model directly.

$$
\text{NH Quantum System}\ \overset{\text{reduction}}{\Longrightarrow}\ \text{NH Matrix}.
$$

> **[Summary]**
>
> For special open systems, studying the system $\Leftrightarrow$ studying the effective NH $\hat H_{\rm eff}$.

## Hermitian Coupling and NH Coupling

![Figure 1](/posts/non-hermitian-physics-note-1/fig_1.png)

$$
(\sigma_x)^\beta=S\sigma_xS^{-1}=\cosh\beta\,\sigma_x+i\sinh\beta\,\sigma_y=\begin{pmatrix}0&e^\beta\\ e^{-\beta}&0\end{pmatrix}.
$$

## Injection–Output Type Non-Hermiticity

![Figure 2](/posts/non-hermitian-physics-note-1/fig_2.png)

$H=[a+ib]$; the imaginary part represents $\begin{cases}\text{gain}&(b>0)\\ \text{loss}&(b<0)\end{cases}$.

## Toy Model for PT Symmetry

$P$: Parity, $T$: Time.

$$
H=\begin{bmatrix}a+ib&0\\0&a-ib\end{bmatrix}
$$

![Figure 3](/posts/non-hermitian-physics-note-1/fig_3.png)

*Labels: 交换 = exchange.*

We find that the system is invariant. We can also add a Hermitian Coupling:

![Figure 4](/posts/non-hermitian-physics-note-1/fig_4.png)

There is still PT-Symmetry, $H=\begin{bmatrix}a+ib&g\\ g&a-ib\end{bmatrix}$.

When $g$ is large, $A$ and $B$ convert into each other quickly and thus equilibrate fast, so dissipationless Eigenstates, or a real eigenspectrum, can appear; whereas for $g\to0$, $A$ and $B$ are nearly independent, and $ib$ makes $A\nearrow$, $B\searrow$ $\to$ complex eigenspectrum.

**PT-phase transition.**

$$
\det(E\mathbb 1-H)=0\ \Rightarrow\ \begin{vmatrix}E-a-ib&-g\\-g&E-a+ib\end{vmatrix}=(E-a)^2+b^2-g^2=0,\qquad E=a\pm\sqrt{g^2-b^2}.
$$

Hence the eigenspectrum is real for $g^2>b^2$ and complex for $g^2< b^2$.

**PT-Symmetry Generalized.**

$$
[PT,H]=0\ \ \text{PT-sym},\qquad \{PT,H\}=0\ \ \text{Anti-PT-sym};\qquad \text{when }(PT)^2=\begin{cases}+1&\text{real eigenvalues}\\-1&\text{complex eigenvalues}\end{cases}
$$

**Spectrum.** e.g. $H=\begin{pmatrix}i\Gamma&g\\g&-i\Gamma\end{pmatrix}$, $E_\pm=\pm\sqrt{g^2-\Gamma^2}$; $\Gamma=g$: **spontaneous PT symmetry breaking**.

## PT Symmetry Phase

e.g. $H=s\begin{pmatrix}i\sin\alpha&1\\1&-i\sin\alpha\end{pmatrix}$, $E_\pm=\pm s\cos\alpha$,

$$
{}|E_+(\alpha)\rangle=\frac{e^{i\alpha/2}}{\sqrt{\cos\alpha}}\begin{pmatrix}1\\ e^{-i\alpha}\end{pmatrix},\qquad |E_-(\alpha)\rangle=\frac{ie^{-i\alpha/2}}{\sqrt{\cos\alpha}}\begin{pmatrix}1\\ -e^{i\alpha}\end{pmatrix}.
$$

How do we fix the coefficients?

**Non-orthogonality of wave function:** $\langle E_+(\alpha)|E_-(\alpha)\rangle\neq0$. (This works for any $2\times2$.) Hermitian $2\times2$: $H=\varepsilon\mathbb 1+\vec B\cdot\vec\sigma$; it is more intuitive when drawn on the Bloch sphere:

![Figure 5](/posts/non-hermitian-physics-note-1/fig_5.png)

At the level-degeneracy point $\alpha\to\pm\pi/2$: the **exceptional point** (EP), $E_+=E_-$, and $|E_+(\alpha)\rangle=|E_-(\alpha)\rangle$, i.e. the wave functions coincide as well.

A Hamiltonian with an EP:

$$
H\ \xrightarrow[\text{rotation on the Bloch sphere}]{\text{Unitary rotation}}\ M(\kappa)=\begin{pmatrix}0&\kappa\\0&0\end{pmatrix}\quad\text{(Jordan block)}.
$$

Generalize $\to$ **Jordan normal form**, the general form of an arbitrary non-Hermitian matrix:

$$
M=V\big(\textstyle\bigoplus\text{Jordan Block}\big)V^{-1}\qquad\text{(similarity transformation)}.
$$

**Topological property of EPs.**

$$
i^{-1}\oint_{2C}\mathrm dk\,\boldsymbol l_\pm^\dagger\frac{\mathrm d}{\mathrm dk}\boldsymbol r_\pm=\frac\pi2\oint_{2C}\frac{\mathrm dk}{2\pi i}\frac1k=\pi .
$$

## How to Fix the Normalization Coefficients of the Wave Functions

$$
\rho=\eta^{1/2},\qquad \eta=\frac1{\cos\alpha}\begin{pmatrix}1&-i\sin\alpha\\ i\sin\alpha&1\end{pmatrix},\qquad H=s\begin{pmatrix}i\sin\alpha&1\\1&-i\sin\alpha\end{pmatrix}\ \ (\text{non-Hermitian}),
$$

$$
h=\rho H\rho^{-1}=s\cos\alpha\begin{pmatrix}0&1\\1&0\end{pmatrix}\ \ (\text{Hermitian}),
$$

$\rho$ is a non-unitary transformation; the two have exactly the same spectrum.

## NH Similarity Transformation (the Spectrum Is Invariant under Similarity Transformations)

> **[Theorem 1]**
>
> Under non-Hermitian similarity transformation, the energy levels $E_n(\beta)$ of $H^{\beta_{\rm NH}}$ are all real and same to those of the Hermitian model $E_n(\beta=0)$ of $H^0$, i.e. $E_n(\beta)=E_n(\beta=0)$.

Example: $S=\begin{pmatrix}1&0\\0&e^{-\beta}\end{pmatrix}$,

$$
\begin{aligned} (\sigma^a)^{\beta_{\rm NH}}&=S(\beta_{\rm NH})\sigma^aS(\beta_{\rm NH})^{-1}=\cosh(\beta_{\rm NH})\sigma^a+i\sinh(\beta_{\rm NH})\sigma^b,\qquad a=x,y,z,\\ (\sigma^b)^{\beta_{\rm NH}}&=S(\beta_{\rm NH})\sigma^bS(\beta_{\rm NH})^{-1}=\cosh(\beta_{\rm NH})\sigma^b-i\sinh(\beta_{\rm NH})\sigma^a,\\ (\sigma^c)^{\beta_{\rm NH}}&=S(\beta_{\rm NH})\sigma^cS(\beta_{\rm NH})^{-1}=\sigma^c ; \end{aligned}
$$

For instance,

$$
\begin{gathered} \sigma_x\to(\sigma_x)^\beta=S\sigma_xS^{-1}=\cosh\beta\,\sigma_x+i\sinh\beta\,\sigma_y=\begin{pmatrix}0&e^\beta\\ e^{-\beta}&0\end{pmatrix},\\ \sigma_y\to(\sigma_y)^\beta=\cosh\beta\,\sigma_y-i\sinh\beta\,\sigma_x=\begin{pmatrix}0&-ie^\beta\\ ie^{-\beta}&0\end{pmatrix}. \end{gathered}
$$

In general $H^{\beta_{\rm NH}}=S(\beta_{\rm NH})H^0S(\beta_{\rm NH})^{-1}$, $S(\beta)=\begin{pmatrix}1&0\\0&e^{-\beta}\end{pmatrix}$.

## Quasi-Hermitian (the Spectrum Is Real)

It can always be turned into a Hermitian one by a similarity transformation:

$$
\begin{gathered} \hat H_{\rm NH}=\hat S\hat H_0\hat S^{-1},\qquad \hat H_{\rm NH}^\dagger=\hat S^{-1}\hat H_0\hat S,\\ \hat S=e^{\beta_{\rm NH}\hat H'},\qquad \hat H_0=\hat H_0^\dagger,\ \ \hat H'=\hat H'^\dagger\ \text{(both Hermitian)}. \end{gathered}
$$

$\beta_{\rm NH}$ is a real parameter expressing the degree of non-Hermiticity of the system; this constructs an NH Hamiltonian with $\hat H_{\rm NH}\neq\hat H_{\rm NH}^\dagger$.

Since $\hat H_{\rm NH}$ and $\hat H_0$, one Hermitian and one NH, differ only by a **similarity transformation**, by the Theorem above their (real) spectra are the same!!!

e.g. (solving the earlier toy model by a Similarity Transformation)

$$
\hat H_{\rm NH}=h_x\sigma_x+ih_z\sigma_z=h_x\begin{pmatrix}&1\\1&\end{pmatrix}+ih_z\begin{pmatrix}1&\\&-1\end{pmatrix}=\begin{pmatrix}i\Gamma&g\\g&-i\Gamma\end{pmatrix}\quad\text{(the earlier toy Model)},
$$

$$
\hat H_0=\sqrt{h_x^2-h_z^2}\,\sigma_x,\qquad \hat S=e^{\beta_{\rm NH}\hat H'},\qquad \beta_{\rm NH}=\frac12\ln\frac{h_x+h_z}{h_x-h_z}.
$$

## Basis of a Quasi-Hermitian System

Review: in the Quasi-Hermitian case, $\hat H_{\rm NH}$ differs from the Hermitian Hamiltonian $H_0$ by a similarity transformation, and the Similarity Transformation can be "generated" by a Hermitian $\hat H'$ and a real parameter $\beta_{\rm NH}$ (which reflects the degree of non-Hermiticity):

$$
H_{\rm NH}=SH_0S^{-1},\qquad S=e^{\beta_{\rm NH}H'} .
$$

$$
\hat H_{\rm NH}|\Psi^R\rangle=E|\Psi^R\rangle,\qquad \hat H_{\rm NH}^\dagger|\Psi^L\rangle=E^*|\Psi^L\rangle.
$$

Since the spectra are the same, we have $\hat H_0|\Psi_0\rangle=E|\Psi_0\rangle$, and from $|\Psi_0\rangle$ we can construct $|\Psi^L\rangle$ and $|\Psi^R\rangle$:

$$
\langle \Psi^L|=\langle \Psi_0|S^{-1}=\langle \Psi_0|e^{-\beta_{\rm NH}H'},\qquad |\Psi^R\rangle=S|\Psi_0\rangle=e^{\beta_{\rm NH}H'}|\Psi_0\rangle
$$

(Is this reasonable?) $\Downarrow\quad\langle \Psi_n^L|\Psi_m^R\rangle=\delta_{nm}$, which is orthogonal.

## Basis of a General Non-Hermitian Model: the Biorthogonal Basis

> **[Biorthogonal basis]**
> 
> $$\left\{\begin{aligned} |\tilde\Psi_n^R\rangle&=\frac{|\Psi_n^R\rangle}{\sqrt{\langle \Psi_n^L|\Psi_n^R\rangle}}\\ |\tilde\Psi_n^L\rangle&=\frac{|\Psi_n^L\rangle}{\sqrt{\langle \Psi_n^R|\Psi_n^L\rangle}} \end{aligned}\right. \quad\Rightarrow\quad \left\{\begin{aligned} H&=\sum E_n|\tilde\Psi_n^R\rangle\langle \tilde\Psi_n^L|\\ H^\dagger&=\sum E_n^*|\tilde\Psi_n^L\rangle\langle \tilde\Psi_n^R| \end{aligned}\right.$$
> 
> $$\sum_n|\tilde\Psi_n^L\rangle\langle \tilde\Psi_n^R|=1,\qquad \langle \Psi_m^L|\Psi_n^R\rangle=\delta_{nm}.$$
>

## Pseudo-Hermitian (Spontaneous PT Symmetry Breaking)

> **[Theorem 2.1]**
>
> Let $H$ be a linear operator acting in a Hilbert space $\mathcal{H}$. Suppose that the spectrum of $H$ is discrete, that its eigenvalues have finite algebraic multiplicity, and that (2.7) holds. Then the following conditions are equivalent:
>
> 1.  the eigenvalues of $H$ are either real or come in complex-conjugate pairs and the geometric multiplicity and the Jordan dimension of the complex-conjugate pairs coincide;
>
> 2.  $H$ is pseudo-Hermitian.

> **[Summary]**
>
> 1⃝ Imaginary part of the energy levels ($+ib$ gain; $-ib$ loss); 2⃝ non-normalization of the wave-function basis; 3⃝ non-orthogonality of the wave functions.

Next, let's look at concrete NH systems in Classical/Quantum Systems.

## 2　Classical NH System

Q: How do we construct a "Hamiltonian" s.t. $i\dfrac{\mathrm d}{\mathrm dt}|\psi\rangle=H_{\rm eff}|\psi\rangle$?

e.g. coupled oscillators; e.g. a damped oscillator:

$$
\ddot x=-Dx+\Gamma\dot x\ \Rightarrow\ \frac{\mathrm d}{\mathrm dt}\begin{pmatrix}x\\\dot x\end{pmatrix}=\begin{pmatrix}0&1\\-D&\Gamma\end{pmatrix}\begin{pmatrix}x\\\dot x\end{pmatrix} \ \overset{u=[\sqrt Dx,\ i\dot x]}{\Longrightarrow}\ i\frac{\mathrm d}{\mathrm dt}u=\begin{pmatrix}0&\sqrt D\\\sqrt D&i\Gamma\end{pmatrix}u ,
$$

This is already NH, but we can make it look more like the Schrödinger Eqn., which makes $H$ even more NH: the Passive PT Model.

## Damped Coupled Multi-Oscillator Systems (Simulating CMP Crystals)

$$
\ddot{\mathbf x}_k=-D(\mathbf k)\mathbf x_k+\Gamma(\mathbf k)\dot{\mathbf x}_k\ \Longrightarrow\ H(\mathbf k)=\begin{bmatrix}0&Q(\mathbf k)\\Q(\mathbf k)&i\Gamma(\mathbf k)\end{bmatrix},
$$

$$
\begin{aligned} D(\mathbf k)&=\frac{3\kappa}m\Big(1-\frac\eta2\Big)\sigma_0\otimes\sigma_0+\frac\kappa m\sigma^x\otimes[\gamma_3+\gamma_1\cos(\mathbf k\cdot\mathbf a_1)+\gamma_2\cos(\mathbf k\cdot\mathbf a_2)]\\ &\quad+\frac\kappa m\sigma^y\otimes[\gamma_1\sin(\mathbf k\cdot\mathbf a_1)+\gamma_2\sin(\mathbf k\cdot\mathbf a_2)],\\ \Gamma(\mathbf k)&=\Big(i\Omega_0\sigma^y-\frac{b_A+b_B}2\sigma_0-\frac{b_A-b_B}2\sigma^z\Big)\otimes\sigma_0 . \end{aligned}
$$

## Non-Hermiticity: Joule heating

Likewise, how do we construct a "Hamiltonian"?

**Kirchhoff's law**:

$$
I_a=\frac{V_a}{Z_a}+\sum_{b\neq a}\frac{V_a-V_b}{Z_{ab}}=\sum_{b=1}^NJ_{ab}V_b ,
$$

$J_{ab}$: the circuit Laplacian $\Rightarrow$ "Hamiltonian".

e.g. a simple parallel RLC circuit, with effective NH Hamiltonian:

![Figure 6](/posts/non-hermitian-physics-note-1/fig_6.png)

$J=i\omega J_C+J_R+(i\omega)^{-1}J_L$

$$
\begin{aligned} &i\omega\vec I(\omega)=i\omega\overleftrightarrow J\vec V(\omega)\ \xrightarrow{\ \text{eigen-solution }I=0\ }\ \Big(J_C\frac{\mathrm d^2}{\mathrm dt^2}-J_R\frac{\mathrm d}{\mathrm dt}+J_L\Big)V=0\\ &\xrightarrow{\ \tilde V\equiv\sqrt{J_C}V\ }\ \frac{\mathrm d}{\mathrm dt}\begin{pmatrix}\tilde V\\\dot{\tilde V}\end{pmatrix}=\begin{pmatrix}0&\mathbb 1\\-J_C^{-1/2}J_LJ_C^{-1/2}&J_C^{-1/2}J_RJ_C^{-1/2}\end{pmatrix}\begin{pmatrix}\tilde V\\\dot{\tilde V}\end{pmatrix}\\ &\xrightarrow{\ \psi=(V,\ \sqrt{L/C}\,I)^{\rm T}\ }\ i\partial_t\psi_k=H(k)\psi_k\qquad\text{(Passive PT Model)}. \end{aligned}
$$

Q: What is the meaning of PT symmetry breaking?

There are also Optics / Photonics / Hydrodynamics / Biological Physics.

Classical NH System $\Rightarrow$ can simulate complicated topological structures in Quantum Systems.

## 3　Quantum NH System

$$
\text{Controlled open system}\ \longrightarrow\ \text{reduction}\ \longrightarrow\ \text{NH Problem}.
$$

Outline:

1.  Density-matrix Projection & Lindblad master eqn.;

2.  Quantum NH Sys $=$ a special, controlled open quantum system;

3.  PT-symmetric 2-level NH Quantum System (an example).

## Lindblad master Eqn

**Liouville–von Neumann eqn. in interaction picture.**

$$
\frac{\mathrm d}{\mathrm dt}\rho(t)=-i[H(t),\rho(t)]\equiv\mathcal L(t)\rho(t)\qquad\text{(Schr\"odinger Picture)}.
$$

$H(t)=H_0+H_I(t)$, $U_I(t,t_0)=U_0^\dagger(t,t_0)U(t,t_0)$ (evolution containing only $H_I$), $i\dfrac{\partial}{\partial t}U_I(t,t_0)=H_I(t)U_I(t,t_0)$;

$$
\rho_I(t)\equiv U_I(t,t_0)\rho(t_0)U_I^\dagger(t,t_0)
$$

is defined as the Density Matrix Operator in the Interaction Picture. The corresponding Liouville–von Neumann eqn. in the Interaction Picture:

$$
\frac{\mathrm d}{\mathrm dt}\rho_I(t)=-i[H_I(t),\rho_I(t)],\qquad\text{integral form}\quad \rho_I(t)=\rho_I(t_0)-i\int_{t_0}^t\mathrm ds\,[H_I(s),\rho_I(s)].
$$

**System $\otimes$ Bath.**

$$
H(t)=H_S\otimes I_B+I_S\otimes H_B+\underbrace{\hat H_I(t)}_{\text{Coupling}\Rightarrow\text{interaction}} .
$$

Since $\langle A_S\rangle=\operatorname{Tr}_S(A_S\rho_S)$, $\rho_S$ is obtained by the Partial Trace over the Bath Space, and its Dynamical Equation is obtained similarly:

$$
\frac{\mathrm d}{\mathrm dt}\rho_S(t)=-i\operatorname{Tr}_B[H(t),\rho(t)].
$$

## Quantum Markov Process (a Simple Class of Processes)

Define the reduction as a **Dynamical Map**:

$$
\rho_S(0)\mapsto\rho_S(t)=V(t)\{\rho_S(0)\}\equiv\operatorname{Tr}_B\big\{U(t,0)[\rho_S(0)\otimes\rho_B]U^\dagger(t,0)\big\},
$$

where

$$
V(t)\{\rho_S\}=\sum_{\alpha,\beta}W_{\alpha\beta}(t)\rho_SW_{\alpha\beta}^\dagger(t),\qquad W_{\alpha\beta}(t)=\sqrt{\lambda_\beta}\langle \varphi_\alpha|U(t,0)|\varphi_\beta\rangle,\qquad \sum_{\alpha\beta}W_{\alpha\beta}^\dagger(t)W_{\alpha\beta}(t)=I_S .
$$

($\rho_B$ carries no $t$? Is $\rho_B$ unchanged?)

![Figure 7](/posts/non-hermitian-physics-note-1/fig_7.png)

*Labels: 将此过程称为 = this process is called.*

**Quantum dynamical semigroups:** $V(t_1)V(t_2)=V(t_1+t_2)$, $t_1,t_2\ge0$. Memorylessness $\to$ Quantum Markov Process.

## Physical Approximations behind the Lindblad master eqn.

1⃝ Born; 2⃝ RWA; 3⃝ Markov (locality in the time dimension). These let us ignore the effect of changes in the NH System's process on $H_{\rm eff}$.

- **Born approximation**: i.e. the weak-coupling approximation. Only under this approximation can the subsystem be physically independent and separable from the environment, and thus form an open system. This approximation also guarantees that physical changes of the subsystem do not affect the environment. By analogy with the Feynman-diagram picture, we only need to consider "one-loop" corrections;

- **Rotating-wave approximation**: can be viewed as equivalent to a coarse-graining approximation, i.e. the "fast" exchange processes involving the environment are averaged into a slowly varying envelope. By analogy with the Feynman-diagram picture, we only consider "vacuum-diagram" corrections. Hence the effective non-Hermitian term is time-independent;

- **Markov approximation**: locality in the time dimension, i.e. "time" becomes a parameter, and the reduced density matrix has a semigroup structure. Under this approximation, we can ignore the effect of changes in the non-Hermitian subsystem's process on the effective non-Hermitian model Hamiltonian itself.

(The environment affects the open system through "vacuum quantum fluctuations" in the perturbative sense.)

## Eigenvalue Problem of the Liouvillian Superoperator

(The eigenvalue problem of $\mathcal L$ can also be studied.)

1.  $\mathcal L[\rho_i]=\lambda_i\rho_i$, $\mathrm{Re}(\lambda_i)\le0$ $\Rightarrow$ dissipative system;

2.  NESS (Non-equilibrium Steady State): $\mathcal L[\rho_0]=0$, $\lambda_0=0$, does not evolve in time.

![Figure 8](/posts/non-hermitian-physics-note-1/fig_8.png)

*Labels: 刘维 = Liouville.*

$$
\text{Liouvillian gap}\quad g:=-\max_{\lambda_i\neq0}\big(\mathrm{Re}\{\lambda_i\}\big),\qquad \text{relaxation time}\quad \tau=1/g .
$$

**Example 1** Dephasing　 $H=0$, $L=\sqrt\gamma\,\sigma^z$ (equivalent to a measurement process):

$$
\mathcal L[\rho]=\frac{\mathrm d\rho}{\mathrm dt}=\gamma(\sigma^z\rho\sigma^z-\rho)\ \xrightarrow{\text{eigen-operators}}\ \mathcal L(I_2)=\mathcal L(\sigma^z)=0,\quad \mathcal L(\sigma^x)=-2\gamma\sigma^x,\quad \mathcal L(\sigma^y)=-2\gamma\sigma^y .
$$

Four eigenvalues: two equal to $0$ (2 NESS) and two equal to $-2\gamma$, corresponding to Liouvillian gap $=2\gamma$.

**Example 2** Spontaneous Emission　 $H=\sigma^z$, $L=\sqrt\gamma\,\sigma^-$, $\sigma^\pm=\dfrac{\sigma^x\pm i\sigma^y}2$ (2-level sys, downward transition):

$$
\mathcal L[\rho]=\frac{\mathrm d\rho}{\mathrm dt}=-i[\sigma^z,\rho]+\gamma\Big(\sigma^-\rho\sigma^+-\frac12\{\sigma^+\sigma^-,\rho\}\Big).
$$

Eigen operators:

$$
\mathcal L\Big[\begin{pmatrix}0&0\\0&1\end{pmatrix}\Big]=0\ \ (\text{Single NESS}),\qquad \mathcal L\Big[\begin{pmatrix}1&\\&-1\end{pmatrix}\Big]=-\gamma\begin{pmatrix}1&\\&-1\end{pmatrix},\qquad \mathcal L[\sigma^\pm]=\Big[-\frac\gamma2\mp2i\Big]\sigma^\pm ,
$$

Liouvillian gap $=\gamma/2$.

All of the above discussion of the Liouvillian Equation / Super Operator concerns a General Quantum Open System, not an NH System. Next we discuss the transition Quantum Open System $\to$ NH System.

## Controlled Open Quantum System $\to$ Non-Hermitian Quantum System

![Figure 9](/posts/non-hermitian-physics-note-1/fig_9.png)

*Labels: 受控量子开系统 = controlled open quantum system, 投影的刘维演化问题 = projected Liouvillian evolution problem, 非厄米量子系统 = non-Hermitian quantum system, 纯态演化问题 = pure-state evolution problem, 通过（弱）测量 = via (weak) measurement, 进行后选择 = perform post-selection, 对环境的测量 = measurement of the environment.*

By controlling the heat bath in this way, we preserve the originality and independence of the state problem of the open system. Under the premise that the particle number does not change, the change in the weights of the post-selected states is ultimately represented effectively as the non-Hermitian term of the model.

## Quantum Measurement

**(Strong) measurement as projection.**

$$
{}|\psi\rangle=\sum_ic_i|a_i\rangle\ \xrightarrow[\text{viewed as a projection, collapsing to the }|a_i\rangle\text{ state}]{\text{measure }\hat A}\ |a_i\rangle=\frac{\hat P_i|\psi\rangle}{\sqrt{p_i}},\qquad \text{probability}\ p_i=|\langle a_i|\psi\rangle|^2=|c_i|^2 ,
$$

$$
{}|\psi\rangle\ \xrightarrow{\text{project first}}\ \hat P_i|\psi\rangle\ \xrightarrow{\text{then normalize}}\ \frac{\hat P_i|\psi\rangle}{\sqrt{p_i}} .
$$

For an eigenvalue with Degenerate States, the measurement probability is $p_i=\langle \psi|\hat P_i|\psi\rangle$, regarded as $|a_i\rangle=\dfrac{\hat P_i|\psi\rangle}{\sqrt{p_i}}$. For a mixed state, the measurement probability is $p_i=\operatorname{Tr}(\hat P_i\rho)$,

$$
\rho\ \to\ \frac{\hat P_i\rho\hat P_i}{p_i}\qquad\text{(density matrix after the measurement; the weights of the states are modified)}.
$$

## The positive operator valued measurement

(Non-eigenvalues can be measured.)

A set of positive operators $\hat E_n$ which sum to the identity: $\sum_n\hat E_n=\hat 1$. Personally I think $\hat E_n=|a_n\rangle\langle a_n|$ is a strong-measurement process; here, after $\hat E_n$ acts, the post-measurement state is not determined. The probability of outcome $n$ is $p_n=\langle \psi|\hat E_n|\psi\rangle$, or for a mixed state $p_n=\operatorname{Tr}\{\hat E_n\rho\}$. Unlike a projective measurement, knowing the operators $\hat E_n$ is not sufficient to determine the state of the system after measurement. One must further know a set of operators $\hat A_{nk}$ such that $\hat E_n=\sum_k\hat A_{nk}^\dagger\hat A_{nk}$. After measurement outcome $n$ the state is

$$
\rho\to\rho'=(1/p_n)\sum_k\hat A_{nk}\rho\hat A_{nk}^\dagger .
$$

This measurement will not preserve the purity of states (the purity of the system is not guaranteed), in general, unless there is only a single $\hat A_{nk}$ for each $\hat E_n$ (that is, $\hat E_n=\hat A_n^\dagger\hat A_n$), in which case $|\psi'\rangle=\hat A_n|\psi\rangle/\sqrt{p_n}$ (no different from a strong measurement).

**Example 3** Two-level pure state　 $|\psi\rangle=\alpha|0\rangle+\beta|1\rangle$, $|\alpha|^2+|\beta|^2=1$. Choose the projection operators:

$$
\begin{aligned} \hat E_0&=\Big(\frac{1+\epsilon}2\Big)|0\rangle\langle 0|+\Big(\frac{1-\epsilon}2\Big)|1\rangle\langle 1|=\hat A_0^2 &&\text{shifted slightly toward the }|0\rangle\text{ state},\\ \hat E_1&=\Big(\frac{1-\epsilon}2\Big)|0\rangle\langle 0|+\Big(\frac{1+\epsilon}2\Big)|1\rangle\langle 1|=\hat A_1^2 &&\text{shifted slightly toward the }|1\rangle\text{ state},\\ \hat A_0&=\sqrt{\frac{1+\epsilon}2}|0\rangle\langle 0|+\sqrt{\frac{1-\epsilon}2}|1\rangle\langle 1|,\qquad \hat A_1=\sqrt{\frac{1-\epsilon}2}|0\rangle\langle 0|+\sqrt{\frac{1+\epsilon}2}|1\rangle\langle 1| . \end{aligned}
$$

State projection $|\psi_j\rangle=\hat A_j|\psi\rangle/\sqrt{p_j}$:

$$
\begin{aligned} |\psi_0\rangle&=\frac1{\sqrt{1+\epsilon(|\alpha|^2-|\beta|^2)}}\big(\alpha\sqrt{1+\epsilon}|0\rangle+\beta\sqrt{1-\epsilon}|1\rangle\big)\approx\alpha(1+\epsilon|\beta|^2)|0\rangle+\beta(1-\epsilon|\alpha|^2)|1\rangle,\\ |\psi_1\rangle&=\frac1{\sqrt{1-\epsilon(|\alpha|^2-|\beta|^2)}}\big(\alpha\sqrt{1-\epsilon}|0\rangle+\beta\sqrt{1+\epsilon}|1\rangle\big)\approx\alpha(1-\epsilon|\beta|^2)|0\rangle+\beta(1+\epsilon|\alpha|^2)|1\rangle . \end{aligned}
$$

(Weak) measurement: for this type of weak measurement, the outcome is almost random, but it does contain a small amount of information about the state. By performing repeated weak measurements and examining the statistics of the results…, the state will tend to drift toward state 0 or state 1, with total probabilities $|\alpha|^2$ and $|\beta|^2$.

## 4　Starting from Weak Measurement: Deriving the Lindblad master eqn. Once More

## Quantum Trajectory Theory

What about the kind of discrete time evolution we’ve been assuming? Suppose that a system and environment in an initial product state undergo some unitary transformation $\hat U$:

$$
{}|\Psi\rangle=|\psi\rangle\otimes|E\rangle\ \to\ |\Psi'\rangle=\hat U(|\psi\rangle\otimes|E\rangle).
$$

How does the state of the system alone change? We can write any operator on $\mathcal H_S\otimes\mathcal H_E$ as a sum of product operators $\hat U=\sum_j\hat A_j\otimes\hat B_j$.

Original reduced density operator:

$$
\rho_{\rm sys}=\operatorname{Tr}_{\rm env}\{|\Psi\rangle\langle \Psi|\}=\sum_{j,j',k}|\psi_j\rangle\langle \psi_{j'}|\langle e_k|E_j\rangle\langle E_{j'}|e_k\rangle=\sum_{j,j'}|\psi_j\rangle\langle \psi_{j'}|\langle E_{j'}|E_j\rangle,
$$

where the $\{|e_k\rangle\}$ are some complete set of orthonormal basis vectors on the environment Hilbert space $\mathcal H_E$.

The state of the system after the unitary transformation is (the reduced density matrix after unitary evolution, i.e. the transformed reduced density operator)

$$
\begin{aligned} \rho_S'&=\operatorname{Tr}_{\rm env}\{\hat U|\Psi\rangle\langle \Psi|\hat U^\dagger\} =\sum_{j,j'}\operatorname{Tr}_{\rm env}\big\{(\hat A_j|\psi\rangle\langle \psi|\hat A_{j'}^\dagger)\otimes(\hat B_j|E\rangle\langle E|\hat B_{j'}^\dagger)\big\}\\ &=\sum_{j,j'}\hat A_j|\psi\rangle\langle \psi|\hat A_{j'}^\dagger\langle E|\hat B_{j'}^\dagger\hat B_j|E\rangle . \end{aligned}
$$

The self-adjoint matrix $M_{jj'}\equiv\langle E|\hat B_{j'}^\dagger\hat B_j|E\rangle$ (this quantity is time-independent: rotating-wave approximation) has a set of orthonormal eigenvectors $\vec\mu_k=\{\mu_{kj}\}$ with real eigenvalues $\lambda_k$ such that

$$
\sum_{j'}M_{jj'}\mu_{kj'}=\lambda_k\mu_{kj}\ \Rightarrow\ M_{jj'}=\sum_k\lambda_k\mu_{kj}\mu_{kj'}^* .
$$

We define new operators $\hat O_k\equiv\sqrt{\lambda_k}\sum_j\mu_{kj}\hat A_j$. Time-dependent reduced density operator:

$$
\rho_S'=\operatorname{Tr}_{\rm env}\{\hat U|\Psi\rangle\langle \Psi|\hat U^\dagger\}=\sum_k\hat O_k|\psi\rangle\langle \psi|\hat O_k^\dagger .
$$

**Weak-coupling assumption: Born approximation.** $\hat U=\exp\big\{-i\epsilon\sum_j\hat A_j\otimes\hat B_j\big\}$,

$$
\begin{aligned} \rho_S'&=\operatorname{Tr}_{\rm env}\{\hat U|\Psi\rangle\langle \Psi|\hat U^\dagger\} \approx|\psi\rangle\langle \psi|-i\epsilon\sum_j[\hat A_j,|\psi\rangle\langle \psi|]\langle E|\hat B_j|E\rangle\\ &\quad+\frac{\epsilon^2}2\sum_{jj'}\langle E|\hat B_{j'}\hat B_j|E\rangle\times\big(2\hat A_j|\psi\rangle\langle \psi|\hat A_{j'}-\hat A_{j'}\hat A_j|\psi\rangle\langle \psi|-|\psi\rangle\langle \psi|\hat A_{j'}\hat A_j\big), \end{aligned}
$$

where (weak-coupling assumption: Born approximation) $\sum_j\hat A_j\langle E|\hat B_j|E\rangle=0$. Let $\hat L_k=\sqrt{\dfrac{\epsilon^2\lambda_k}{\delta t}}\sum_j\mu_{kj}\hat A_j$,

**Time-semigroup assumption: Markov approximation.**

$$
\frac{\rho'-\rho}{\delta t}=\sum_k\Big[\hat L_k\rho\hat L_k^\dagger-(1/2)\hat L_k^\dagger\hat L_k\rho-(1/2)\rho\hat L_k^\dagger\hat L_k\Big]
$$

$\Downarrow$

> **[Lindblad master equation]**
> 
> $$\frac{\mathrm d\rho}{\mathrm dt}=-\frac i\hbar[\hat H_S,\rho]+\sum_k\Big[\hat L_k\rho\hat L_k^\dagger-(1/2)\hat L_k^\dagger\hat L_k\rho-(1/2)\rho\hat L_k^\dagger\hat L_k\Big].$$
>

## Derivation of the Effective NH Hamiltonian

Quantum master equation (Von Neumann equation $+$ coupling to the environment):

$$
\begin{aligned} \dot\rho&=-\frac i\hbar[H,\rho]-\frac12\gamma\sum_i\big(L_i^\dagger L_i\rho+\rho L_i^\dagger L_i-2L_i\rho L_i^\dagger\big)\\ &=\underbrace{-i(H_{\rm eff}\rho-\rho H_{\rm eff}^\dagger)}_{\text{NH term}}+\underbrace{\gamma\sum_iL_i\rho L_i^\dagger}_{\text{Jump term}} . \end{aligned}
$$

The Jump term causes decoherence and has to be projected out (concretely, the way to remove the Jump term):

- detect the transitions by measuring the quantum state of the environment, and exclude all states that have undergone a transition from the original system;

- the way different states are excluded is determined by the $L_i$ operators;

- the differences between the $L_i$ determine the different non-Hermitian models.

Effective non-Hermitian (NH) Hamiltonian $H_{\rm eff}=H-\frac i2\gamma\sum_iL_i^\dagger L_i$; Eigenvalue of $H_{\rm eff}$: complex, $\mathrm{Re}\,E\to$ Effective energy, $\mathrm{Im}\,E\to$ Decay rate of each eigenstate.

Schematic:

![Figure 10](/posts/non-hermitian-physics-note-1/fig_10.png)

The environment's corrections to the Quantum States bring changes in the norm of the wave function & decoherence. After projecting out the effect of decoherence, the different effective projection effects of the different norm changes of the states are described by the non-Hermitian term: change of norm $\to$ change of relative weight $\to$ represented by an NH Hamiltonian.

## Further Discussion: the Coupling between Bath & System Is Very Special

$|\Psi\rangle=|\psi\rangle_S\otimes|0\rangle_E$.

- e.g. Dephasing: $H=0$, $L=\sqrt\gamma\,\sigma^z$, $\mathcal L[\rho]=\dfrac{\mathrm d\rho}{\mathrm dt}=\gamma(\sigma^z\rho\sigma^z-\rho)$. There is no non-Hermitian term $-\frac i2\gamma\sum_iL_i^\dagger L_i$ (here it is proportional to the identity matrix): this non-Hermitian effect is not described by an NH Model.

- e.g. Spontaneous emission: $H=\sigma^z$, $L=\sqrt\gamma\,\sigma^-$ (going from an $|e\rangle$ to $|g\rangle$), $\mathcal L[\rho]=-i[\sigma^z,\rho]+\gamma\big(\sigma^-\rho\sigma^+-\frac12\{\sigma^+\sigma^-,\rho\}\big)$: there is a corresponding non-Hermitian term.

Only for specific Couplings can we write $H_{\rm eff}=H-\frac i2\gamma\sum_iL_i^\dagger L_i$ and thus describe the non-Hermiticity by a non-Hermitian effective Hamiltonian…

## Other Ways to Describe NH Models

**1⃝ (Ueda Review 4.1) (Feshbach Projection).** For a large system with $H|\Psi\rangle=E|\Psi\rangle$, project onto a subspace:

$$
\begin{gathered} H_{\rm eff}(E)P|\Psi\rangle=EP|\Psi\rangle,\\ H_{\rm eff}(E)=\underbrace{H_{PP}}_{\text{effective model of the subspace}}+H_{PQ}\frac1{E-\underbrace{H_{QQ}}_{\text{effective model of the remaining space}}}\underbrace{H_{QP}}_{\text{interaction between subspace and remaining space}}\equiv H_{PP}+\Delta(E)-\frac i2\Gamma(E), \end{gathered}
$$

$H_{QQ}=\sum_\alpha\int\mathrm d\lambda\,\lambda\,|\phi_{\lambda\alpha}\rangle_Q{}_Q\langle \phi_{\lambda\alpha}|$. Here

$$
\Delta(E)=\mathcal P\int\mathrm d\lambda\,\frac{A^\dagger(\lambda)A(\lambda)}{E-\lambda},\qquad \Gamma(E)=2\pi A^\dagger(E)A(E),\qquad [A(\lambda)]_{\alpha i}={}_Q\langle \phi_{\lambda\alpha}|H_{QP}|\phi_i\rangle_P ,
$$

the first-order correction from the remaining space perturbing the subspace.

**2⃝ First-order Monte Carlo wavefunction method.**

## Finite Lifetime of Quasiparticles in Many-Body Equilibrium States $\leftrightarrow$ Non-Hermiticity

What is the relation between them? Imaginary part of the energy level $\leftrightarrow$ level broadening (no NH?). Green Function $\to$ averaged input dissipation, genuinely NH.

PRL 124 96401 (2020): in the Hubbard Model, take a single $k$ as the subsystem and study it with both the master equation and the GF approach (for weak interaction $U$ the two are equivalent; strong $U$ $\to$ Mott phase). The issue here: Strong Correlation $\to$ non-Markov, and the earlier derivation of the Lindblad master eqn. breaks down.

## Summary of Quantum Open System & NH System

![Figure 11](/posts/non-hermitian-physics-note-1/fig_11.png)

*Labels: 弱测量 = weak measurement, 近似 = approximation, 微扰 = perturbation, 弱耦合 = weak coupling, 量子信息 = quantum information, 量子测量 = quantum measurement, 随机量子力学 = stochastic quantum mechanics, 非平衡 = non-equilibrium, 态的演化 = evolution of states, 多体关 = many-body corre-, 联系统 = -lated systems.*

**Two different kinds of NH phenomena.**

![Figure 12](/posts/non-hermitian-physics-note-1/fig_12.png)

*Labels: 能级展宽 = level broadening, 粒子量子态模的变化 = change in the norm of the particle's quantum state, 非厄米 = non-Hermitian, 进一步研究 = further study, 单粒子能谱 = single-particle spectrum, 发展手法 = develop methods, 合理近似从而摆脱 = reasonable approximations to get rid of, 过于复杂的开放系统研究 = overly complicated studies of open systems.*

Q: Can an NH Hamiltonian only describe single-particle states?

## Non-Hermitian Systems of Many-Body Systems

Particle-number control, so that we do not get close to other states at the level of 2nd Quantization.

## Summary: Subsystem to be a non-Hermitian System

Conditions for a subsystem to become a non-Hermitian system:

- separability of the subsystem (the subsystem and the environment are not entangled, i.e. they form a product state);

- information projection: we do not care about the microscopic information of the environment;

- independence of the subsystem (the subsystem can be defined independently, forms the object of study, and can be measured independently);

- controllability of the system (selection by weak measurement keeps the subsystem returning to its initial state);

- a special form of coupling between the subsystem and the heat bath.

External control of the environment: weak measurement $+$ state selection ((post-)selection) $\to$ keeps the subsystem (effectively) returning to its initial state.

> **[Non-Hermitian model]**
>
> Open system $+$ controllability $+$ a special form of subsystem–bath coupling $=$ non-Hermitian model.

## Physical Realizations of Non-Hermitian Models

**1⃝ Superconducting transmon circuits.** Post-selection on a three-level superconducting transmon circuit with tunable Rabi drive, dissipation and detuning, in order to perform quantum state tomography of a single dissipative qubit near its exceptional point: Sub-manifold evolution given by non-Hermitian Hamiltonian:

$$
H_{\rm eff}=J(|f\rangle\langle e|+|e\rangle\langle f|)-i(\gamma_e/2)|e\rangle\langle e| ;
$$

$$
\text{Master equation:}\quad \dot\rho=-i[H_c,\rho]+L\rho L^\dagger-\frac12\{L^\dagger L,\rho\},\qquad H_c=J(|e\rangle\langle f|+|f\rangle\langle e|),\qquad L=\sqrt\gamma|g\rangle\langle e| .
$$

$$
H_{\rm eff}=\begin{pmatrix}-i\gamma/2&J\\J&0\end{pmatrix}=\underbrace{\begin{pmatrix}-i\gamma/4&J\\J&i\gamma/4\end{pmatrix}}_{\text{PT symmetric}}\underbrace{-\,i\frac\gamma4\mathbb 1}_{\text{Overall Loss}} ,
$$

EP occurs at $J=\gamma/4$: Passive PT Model. A real physical phenomenon that is not hard to realize.

**2⃝ Ion traps.** (The excited state decays.)

$$
H_{\rm eff}=\frac\Omega2\sigma_x-i\gamma|1\rangle\langle 1|=\underbrace{H_{PT}}_{\text{PT Symmetric}}\underbrace{-\,i\frac\gamma2\mathbb 1}_{\text{Overall Loss}},
$$

PT breaking also occurs here, and an EP appears.

**3⃝ Cold atoms; 4⃝ spins of NV centers in diamond**; etc.

In short, NH Systems do have physical realizations…

## 5　Other Questions at the Non-Hermitian Frontier

For non-Hermitian physical systems, people have all sorts of questions, such as:

- How do we describe many-body bosonic/fermionic systems once non-Hermiticity is taken into account? Are there new physical properties? Do non-Hermitian interactions bring new physical effects? Do the concepts of spontaneous symmetry breaking and long-range order need to be modified?

- Is non-Hermitian topological superconductivity different from the Hermitian case? Do the properties of Majorana fermions change?

- Is topological order still stable under non-Hermitian perturbations? Do topological field theories have nontrivial non-Hermitian extensions (like non-unitary conformal field theories)? Are there new non-Hermitian tensor categories?

- How do we describe transport in a non-Hermitian many-body system? How does the quantum transport of non-Hermitian topological insulators differ from the Hermitian results? Is the Hall conductance still quantized?

- ……

## Non-Hermiticity in Condensed Matter Physics

![Figure 13](/posts/non-hermitian-physics-note-1/fig_13.png)

*Labels: 新奇 = novel, 物理态 = physical states, 约束 = constraint, 拓扑 = topology, 关联 = correlation, 非厄米 = non-Hermitian, 的一大研究动机 = a major research motivation of, 强关联 = strong correlation, 非厄米拓扑物理 = non-Hermitian topological physics, 非厄米多体物理 = non-Hermitian many-body physics, 量子序 = quantum order, 一定程度上摆脱 = to some extent get rid of, 从而变成非厄米矩阵问题 = thereby turning into a non-Hermitian matrix problem.*

## Classification of Non-Hermitian Physical Models

1.  Non-Hermitian models obtained from Hermitian models by similarity transformations (quasi-Hermitian problems);

2.  PT-symmetric non-Hermitian models with Gain and Loss added (pseudo-Hermitian problems);

3.  genuinely non-Hermitian models with one-body/many-body Loss added (dissipative problems);

4.  other non-Hermitian models obtained by making physical parameters complex (non-Hermitian interaction problems), e.g. complex-valued interactions.

**Where non-Hermitian problems differ strongly from traditional Hermitian ones:** 1⃝ non-perturbative; 2⃝ non-correspondence between states and spectrum; 3⃝ anomalous physical phenomena.

**Classic non-Hermitian Models:**

1.  Interacting Hatano–Nelson Model;

2.  Bose–Hubbard Model with loss;

3.  Fermi–Hubbard Model with loss;

4.  Non-Hermitian Ising Model;

5.  Non-Hermitian topological SC;

6.  Non-Hermitian topological order;

7.  Non-Hermitian TI transport.

**Example 1** Interacting Hatano–Nelson Model　

1.  Origin of the model: tilted flux lines $\Leftrightarrow$ NH Bose–Hubbard (1996);

2.  dropping the $U$ interaction term, asymmetric hopping: NHSE (the non-Hermitian skin effect under OBC), a non-topological structure; wave-packet evolution of the 1D Hatano–Nelson model in an external field;

3.  realization of the Hatano–Nelson model in cold-atom systems;

4.  GS of the Interacting Hatano–Nelson Model & the ionization problem of the Mott Insulator, PRB 58 16051: exact solution.

The Interacting Hatano–Nelson Model has frustration properties: a real-space Fermi Surface appears (PRB 102 081115(R)).

PRL 123 170401 (2019), note: without removing the projection term there is still NHSE; positive and negative imaginary parts can cancel each other, while the NH character still shows up.

**Example 2** Fermi–Hubbard Model with Loss　 BCS Hamiltonian $+$ Complex-valued interaction:

$$
H_{\rm eff}=\sum_{k\sigma}\epsilon_kc_{k\sigma}^\dagger c_{k\sigma}-U\sum_ic_{i\uparrow}^\dagger c_{i\downarrow}^\dagger c_{i\downarrow}c_{i\uparrow}.
$$

Physical reality: 2-body loss of Cooper pairs; 2 Fermions may combine into a new particle with some probability, hence the loss:

$$
U=U_1+i\gamma/2,\qquad L_i=c_{i\downarrow}c_{i\uparrow}\quad\text{(annihilates 2 Fermions simultaneously)}.
$$

Ueda PRL 123 123601:

$$
\begin{gathered} \text{Partition function}\quad Z=\sum_ne^{-\beta E_n}=\sum_n{}_L\langle E_n|e^{-\beta H_{\rm eff}}|E_n\rangle_R ,\\ {}_L\langle E_n|E_m\rangle_R=\delta_{nm}\ \ \text{(normalization)},\qquad \sum_n|E_n\rangle_R{}_L\langle E_n|=1\ \ \text{(completeness)}, \end{gathered}
$$

(Questionable; uses the biorthogonal basis.) Path-integral and Hubbard–Stratonovich transformation:

$$
S_{\rm eff}(\bar\Delta,\Delta)=-\sum_{\omega_n,\mathbf k}\log(\omega_n^2+\epsilon_{\mathbf k}^2+\bar\Delta\Delta)+\frac{\beta N}U\bar\Delta\Delta .
$$

Saddle point condition $\partial S_{\rm eff}/\partial\bar\Delta=\partial S_{\rm eff}/\partial\Delta=0$:

> **[NH gap equation]**
> 
> $$\frac NU=\sum_{\mathbf k}\frac1{2\sqrt{\epsilon_{\mathbf k}^2+\bar\Delta\Delta}}\tanh\frac{\beta\sqrt{\epsilon_{\mathbf k}^2+\bar\Delta\Delta}}2 ,$$
>
> $U$ and $\bar\Delta\Delta$ are both Complex: Different from the Hermitian case.
>

Breakdown & Restoration: Exotic Phase Transition, Exceptional Point.

## 6　Open Problems in Non-Hermitian Systems

- Effective non-Hermitian problems in condensed matter physics?

- Physical realization and control of non-Hermitian many-body models?

- Entanglement and quantum phase transitions in non-Hermitian systems?

- The correct transport problem for non-Hermitian topological insulators?

- Does point topology acquire new meaning in non-Hermitian topological orders with long-range entanglement?

- Strongly correlated systems with non-Markovian processes in open systems?

- Non-Hermitian problems in non-equilibrium states: are there new physical results? (So far everything has focused on the ground state.)

- ……

The basic concepts of Hermitian Systems need to be Checked.

**Example 1** Kitaev Model with Loss　 PRL 126 077201, quantum spin liquid.

- Anomalous non-Abelian statistics for non-Hermitian Majorana zero modes ($\checkmark$);

- Integrable Systems and non-Hermitian Yang–Baxter equation (?);

- Non-Hermitian Moore–Read state in FQHE (?);

- Non-Hermitian topological superconductors ($\checkmark$);

- Non-Abelian anyons in non-Hermitian Kitaev model (?);

- SU(2) level-2 non-Hermitian topological field theories (?);

- Non-unitary modular tensor category (?);

- Topological quantum computations with Pi/8 gate ($\checkmark$);

- SU(2) non-unitary knot theories and non-unitary braiding group (?);

- Non unitary conformal field theory (?).

## References

1. Y. Ashida, Z. Gong, M. Ueda. Non-Hermitian physics. *Adv. Phys.* **69**, 249 (2020).
2. 寇谡鹏. 非厄米物理学简介（报告录像）. bilibili BV1tv411n7tM.
3. Y. Ashida, M. Ueda. Full-counting many-particle dynamics: nonlocal and chiral propagation of correlations. *Phys. Rev. Lett.* **120**, 185301 (2018).
