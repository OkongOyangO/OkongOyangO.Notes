---
title: "🥹Quantum Field Theory Note (1) | Quantization of Free Fields and Propagators"
date: 2022-04-08T16:28:07+08:00
draft: false
math: true
tags: ["Quantum Field Theory", "Feynman Diagrams", "Handwritten Notes"]
categories: ["Physics Notes"]
---

QFT is hard, so let me try to speedrun it (no promises

<!--more-->

This part kicks off the crash course. It quickly covers some advanced-QM foundations of quantum field theory and the canonical quantization of free fields, i.e. promoting classical fields to operators and introducing the fundamental commutation relations. It also sorts out how the quantized theory stays consistent with Lorentz invariance (in particular causality), as well as the definitions, physical meaning and contour integrals of the various propagators.

---

Here is a QFT textbook recommendation list by [@潮汐](https://www.zhihu.com/people/598755911f31fc1a5bc3b2a7993b9230)～

[QFT book recommendations and PDF resources](https://zhuanlan.zhihu.com/p/324029079)

**Handwritten original (PDF):** [qft_01_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/qft_01/qft_01_handwritten.pdf)

**LaTeX typeset version (PDF):** [qft_01_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/qft_01/qft_01_latex.pdf)

> Originally published on Zhihu (in Chinese): <https://zhuanlan.zhihu.com/p/495216345>

---

## 1　Units & Scales

There are only 3 dimensions: $L$, $M$, $T$.

$$
[c]=LT^{-1},\qquad [\hbar]=L^2MT^{-1},\qquad [G]=L^3M^{-1}T^{-2}.
$$

**Natural units**: $c=\hbar=1$ $\Rightarrow$ the only independent dimension left is $M$ (mass), or equivalently energy; everything can be expressed in eV etc.

$$
\lambda=\frac{\hbar}{mc}:\quad [\lambda]=M^{-1}\ \longrightarrow\ \text{dimension }-1;\qquad
   [X]=M^{d}\ \longrightarrow\ \text{dimension }d;
$$

$$
G=\frac{\hbar c}{M_p^2}:\quad [G]=[c][\hbar]M^{-2}\ \longrightarrow\ \text{dimension }-2 .
$$

For $[G]$, eliminating $L^3T^{-2}$ fixes it uniquely:

$$
[c]^{\nu_1}[\hbar]^{\nu_2}=L^3T^{-2}M^{d},\qquad \begin{cases}\nu_1+2\nu_2=3\\ -\nu_1-\nu_2=-2\end{cases}
$$

## 2　Classical Field Theory

$$
L(t)=\int d^3x\,\mathcal L(\phi_a,\partial_\mu\phi_a),\qquad S=\int_{t_1}^{t_2}dt\int d^3x\,\mathcal L=\int d^4x\,\mathcal L ,
$$

where $\mathcal L$ is the **Lagrangian density**.

**Equation of motion:**

$$
\begin{aligned}
\delta S&=\int d^4x\,\delta\mathcal L(\phi_a,\partial_\mu\phi_a)
=\int d^4x\Big[\frac{\partial\mathcal L}{\partial\phi_a}\delta\phi_a+\frac{\partial\mathcal L}{\partial(\partial_\mu\phi_a)}\delta(\partial_\mu\phi_a)\Big]\\
&=\int d^4x\Big[\frac{\partial\mathcal L}{\partial\phi_a}\delta\phi_a+\frac{\partial\mathcal L}{\partial(\partial_\mu\phi_a)}\partial_\mu(\delta\phi_a)\Big]
\qquad\text{(integration by parts)}\\
&=\int d^4x\Big[\frac{\partial\mathcal L}{\partial\phi_a}-\partial_\mu\Big(\frac{\partial\mathcal L}{\partial(\partial_\mu\phi_a)}\Big)\Big]\delta\phi_a=0 .
\end{aligned}
$$

> **[Euler–Lagrange equation]**
> 
> $$\frac{\partial\mathcal L}{\partial\phi_a}-\partial_\mu\frac{\partial\mathcal L}{\partial(\partial_\mu\phi_a)}=0$$
>
> Extremal path = classical path.
>

**Example 1** K-G Eqn.

$$
\mathcal L=\frac12(\partial_\mu\phi)(\partial^\mu\phi)-\frac12m^2\phi^2=\frac12\big(\dot\phi^2-(\nabla\phi)^2\big)-\frac12m^2\phi^2,
\qquad \frac12(\partial_\mu\phi)(\partial^\mu\phi)=\frac12(\partial_\mu\phi)\eta^{\mu\nu}(\partial_\nu\phi),
$$

$$
\frac{\partial\mathcal L}{\partial\phi}=-m^2\phi,\qquad \frac{\partial\mathcal L}{\partial(\partial_\mu\phi)}=\eta^{\mu\nu}(\partial_\nu\phi)=\partial^\mu\phi
\qquad\Rightarrow\qquad \text{EOM: }(\partial_\mu\partial^\mu+m^2)\phi=0 .
$$

**Example 2**

$$
\mathcal L=\frac{i}{2}(\psi^*\dot\psi-\dot\psi^*\psi)-\nabla\psi^*\cdot\nabla\psi-m\psi^*\psi,
$$

$$
\begin{gathered} \frac{\partial\mathcal L}{\partial\psi}=-\frac i2\dot\psi^*-m\psi^*,\quad \frac{\partial\mathcal L}{\partial\psi^*}=\frac i2\dot\psi-m\psi,\quad \\
\frac{\partial\mathcal L}{\partial\dot\psi}=\frac i2\psi^*,\quad \frac{\partial\mathcal L}{\partial\dot\psi^*}=-\frac i2\psi,\quad \\
\frac{\partial\mathcal L}{\partial(\partial_i\psi)}=-\partial_i\psi^*,\quad \frac{\partial\mathcal L}{\partial(\partial_i\psi^*)}=-\partial_i\psi . \end{gathered}
$$

$$
\begin{gathered} \text{EOM}\Rightarrow\ \Big(-\frac i2\dot\psi^*-m\psi^*\Big)-\partial_t\Big(\frac i2\psi^*\Big)-\partial_i(-\partial_i\psi^*)=-i\dot\psi^*-m\psi^*+\nabla^2\psi^*=0 \\
\ \Rightarrow\ -i\frac{\partial\psi^*}{\partial t}=(-\nabla^2+m)\psi^* , \end{gathered}
$$

$$
\text{Similarly}\qquad i\frac{\partial\psi}{\partial t}=(-\nabla^2+m)\psi .
$$

The two equations are complex conjugates of each other.

**Example 3**

$$
\mathcal L=-\frac12(\partial_\mu A_\nu)(\partial^\mu A^\nu)+\frac12(\partial_\mu A^\mu)^2
$$

Each $\nu$ index labels one field: 4 equations.

$$
\frac{\partial\mathcal L}{\partial(\partial_\mu A_\nu)}=-\partial^\mu A^\nu+(\partial_\rho A^\rho)\eta^{\mu\nu},
$$

$$
\partial_\mu\Big(\frac{\partial\mathcal L}{\partial(\partial_\mu A_\nu)}\Big)=-\partial^2A^\nu+\partial^\nu(\partial_\mu A^\mu)=-\partial_\mu(\partial^\mu A^\nu-\partial^\nu A^\mu)\equiv-\partial_\mu F^{\mu\nu},
$$

$$
\frac{\partial\mathcal L}{\partial A_\nu}=0\quad\Rightarrow\quad\text{EOM: }\ \partial_\mu F^{\mu\nu}=0 .
$$

One can also take $F_{\mu\nu}$ as the field $\Rightarrow$ $\mathcal L(F^{\mu\nu},\partial_\rho F^{\mu\nu})=-\frac14F_{\mu\nu}F^{\mu\nu}$,

$$
\frac{\partial\mathcal L}{\partial F_{\mu\nu}}=-\frac12F^{\mu\nu}=\partial_\rho\frac{\partial\mathcal L}{\partial(\partial_\rho F_{\mu\nu})}=0,
$$

but this does not reflect $F_{\mu\nu}=-F_{\nu\mu}$.

## Only local coupling

There is no term like $L=\int d^3x\,d^3y\,\phi(\vec x)\phi(\vec y)$; terms with $\delta(\vec x-\vec y)$, $\partial\delta(\vec x-\vec y)$, ... are allowed.

## 2.1　Lorentz Invariance

Lorentz group elements act on vectors or on fields (scalar, spinor, vector) in different representations, and hence with different transformation rules.

- Acting on a vector, the most familiar case: $x^\mu\to(x')^\mu=\Lambda^\mu{}_\nu x^\nu$ (after the transformation).

- Acting on a scalar field: $\phi(x)\to\phi'(x)=\phi(\Lambda^{-1}x)$ (active transformation); (passive: $\phi(x)\to\phi'(x)=\phi(\Lambda x)$).

- Acting on a vector field: $A^\mu(x)\to A'^\mu(x)=\Lambda^\mu{}_\nu A^\nu(\Lambda^{-1}x)$. The $\Lambda^\mu{}_\nu$ part is the ordinary vector transformation (a finite-dimensional group representation); the $(\Lambda^{-1}x)$ part is the same as for a scalar field, an active transformation.

- The action on spinors will be discussed later.

> **[Lorentz invariance]**
>
> If $\phi(x)$ solves the EOM, so does $\phi(\Lambda^{-1}x)$.

**Example 4** K-G Eqn. $\phi(x)\to\phi'(x)=\phi(\Lambda^{-1}x)$, then

$$
(\partial_\mu\phi)(x)\to(\partial_\mu\phi')(x)=\partial_\mu\big(\phi(\Lambda^{-1}x)\big)=(\Lambda^{-1})^\nu{}_\mu(\partial_\nu\phi)(y),\qquad y\equiv\Lambda^{-1}x,
$$

$$
\begin{aligned}
\mathcal L(x)=\frac12(\partial_\mu\phi)(\partial^\mu\phi)-\frac12m^2\phi^2\ \to\ \mathcal L'(x)&=\frac12(\partial_\mu\phi')(\partial^\mu\phi')-\frac12m^2\phi'^2\\
&=\frac12(\Lambda^{-1})^\rho{}_\mu(\partial_\rho\phi)(y)\,(\Lambda^{-1})^\sigma{}_\nu(\partial_\sigma\phi)(y)\,\eta^{\mu\nu}-\frac12m^2\phi^2(y)\\
&=\frac12(\partial_\rho\phi)(y)\,\eta^{\rho\sigma}(\partial_\sigma\phi)(y)-\frac12m^2\phi^2(y)=\mathcal L(\Lambda^{-1}x),
\end{aligned}
$$

where we used $\Lambda^\mu{}_\sigma\eta^{\sigma\tau}\Lambda^\nu{}_\tau=\eta^{\mu\nu}$. Thus

$$
S=\int d^4x\,\mathcal L(x)\ \longrightarrow\ S'=\int d^4x\,\mathcal L(\Lambda^{-1}x)=\det\Lambda\,S=S .
$$

Other Lorentz-invariant objects: $\eta_{\mu\nu}$, $\epsilon_{\mu\nu\sigma\tau}$ (totally antisymmetric tensor), $\gamma_\mu$ (gamma matrices).

![Figure 1](/posts/qft-note-1/fig_1.png)

  
Rotating a vector field changes not only the location of the region where the field lives, but also the orientation of the vectors themselves.

## 2.2　Noether Thm

> **[Noether's theorem]**
>
> continuous symmetry $\longrightarrow$ conserved current.

$\phi_a(x)\to\phi'_a(x)=\phi_a(x)+\delta\phi_a(x)$; if $\delta\mathcal L=\partial_\mu F^\mu$ (the Lagrangian may change by a divergence term, so that $\delta S=0$). Moreover,

$$
\begin{aligned}
\delta\mathcal L&=\frac{\partial\mathcal L}{\partial\phi_a}\delta\phi_a+\frac{\partial\mathcal L}{\partial(\partial_\mu\phi_a)}\partial_\mu(\delta\phi_a)\\
&=\Big[\frac{\partial\mathcal L}{\partial\phi_a}-\partial_\mu\Big(\frac{\partial\mathcal L}{\partial(\partial_\mu\phi_a)}\Big)\Big]\delta\phi_a+\partial_\mu\Big(\frac{\partial\mathcal L}{\partial(\partial_\mu\phi_a)}\delta\phi_a\Big)
\ \equiv\ \partial_\mu F^\mu\quad\text{(required by symmetry)}.
\end{aligned}
$$

If $\phi_a$ satisfies the EOM, then

> **[Conserved current]**
> 
> $$\partial_\mu\Big(\frac{\partial\mathcal L}{\partial(\partial_\mu\phi_a)}\delta\phi_a-F^\mu\Big)=0\quad\Rightarrow\quad\partial_\mu j^\mu=0,\qquad j^\mu=\frac{\partial\mathcal L}{\partial(\partial_\mu\phi_a)}\delta\phi_a-F^\mu .$$
>

Corresponding conserved charge: $\partial j^0/\partial t+\nabla\cdot\vec j=0$,

$$
Q=\int_{\mathbb R^3}d^3x\,j^0\ \Rightarrow\ \frac{dQ}{dt}=\int_{\mathbb R^3}d^3x\,\frac{\partial j^0}{\partial t}=-\int_{\mathbb R^3}d^3x\,\nabla\cdot\vec j=-\oint\vec j\cdot d\vec S=0 .
$$

This is global charge conservation, a corollary of local charge conservation.

$$
\partial_\mu j^\mu=0\quad\Rightarrow\quad\text{change}=\text{net inflow}.
$$

**Example 5** spacetime translation symmetry $\Rightarrow$ Energy-Momentum Tensor

$$
x^\nu\to x^\nu-\epsilon^\nu\ \ \text{(infinitesimal)},\qquad \phi_a(x)\to\phi_a(T^{-1}x)=\phi_a(x)+\epsilon^\nu\partial_\nu\phi_a(x)\ \ \text{(active representation)},
$$

$$
\mathcal L(x)\to\mathcal L(x)+\epsilon^\nu\partial_\nu\mathcal L(x)=\mathcal L(x)+\partial_\nu F^\nu,\qquad F^\nu=\epsilon^\nu\mathcal L(x).
$$

Hence

$$
j^\mu=\frac{\partial\mathcal L}{\partial(\partial_\mu\phi_a)}\delta\phi_a-F^\mu=\frac{\partial\mathcal L}{\partial(\partial_\mu\phi_a)}(\epsilon^\nu\partial_\nu\phi_a)-\epsilon^\mu\mathcal L(x).
$$

$\epsilon^\nu$ is arbitrary $\Rightarrow$

> **[Energy-momentum tensor]**
> 
> $$\begin{gathered} (j^\mu)_\nu=\frac{\partial\mathcal L}{\partial(\partial_\mu\phi_a)}(\partial_\nu\phi_a)-\delta^\mu{}_\nu\mathcal L\equiv T^\mu{}_\nu,\qquad \\ E=\int d^3x\,T^{00}\ \ \text{(total energy)},\quad P^i=\int d^3x\,T^{0i}\ \ \text{(total momentum)}. \end{gathered}$$
>

$T^{\mu\nu}$ is not necessarily symmetric, but one can always add a term s.t. it becomes symmetric:

$$
\Theta^{\mu\nu}=T^{\mu\nu}+\partial_\rho\Gamma^{\rho\mu\nu},\qquad \Gamma^{\rho\mu\nu}=-\Gamma^{\mu\rho\nu}\ \Rightarrow\ \partial_\mu\partial_\rho\Gamma^{\rho\mu\nu}=0,
$$

where $\Gamma$ is some function of the fields.

Trick: compare with General Relativity

$$
\Theta^{\mu\nu}=-\frac{2}{\sqrt{-g}}\frac{\partial(\sqrt{-g}\,\mathcal L)}{\partial g_{\mu\nu}}\bigg|_{g_{\mu\nu}=\eta_{\mu\nu}} .
$$

**Example 6** Lorentz Transformation & Angular Momentum. Infinitesimal Lorentz Transformation: $\Lambda^\mu{}_\nu=\delta^\mu{}_\nu+\omega^\mu{}_\nu$,

$$
\Lambda^\mu{}_\sigma\eta^{\sigma\tau}\Lambda^\nu{}_\tau=\eta^{\mu\nu}\ \Rightarrow\ (\delta^\mu{}_\sigma+\omega^\mu{}_\sigma)\eta^{\sigma\tau}(\delta^\nu{}_\tau+\omega^\nu{}_\tau)
=\eta^{\mu\nu}+(\omega^{\mu\nu}+\omega^{\nu\mu})+O(\omega^2)=\eta^{\mu\nu},
$$

$$
\Rightarrow\ \omega^{\mu\nu}+\omega^{\nu\mu}=0\quad\text{(antisymmetric: 3 rotations + 3 boosts)}.
$$

$$
\phi(x)\to\phi'(x)=\phi(\Lambda^{-1}x)=\phi(x^\mu-\omega^\mu{}_\nu x^\nu)=\phi(x)\underbrace{-\,\omega^\mu{}_\nu x^\nu\partial_\mu\phi(x)}_{\delta\phi(x)},
$$

$$
\delta\mathcal L=\mathcal L(\Lambda^{-1}x)-\mathcal L(x)=-\omega^\mu{}_\nu x^\nu\partial_\mu\mathcal L=-\partial_\mu(\omega^\mu{}_\nu x^\nu\mathcal L)=\partial_\mu F^\mu,
$$

where $\partial_\mu(\omega^\mu{}_\nu x^\nu\mathcal L)=(\partial_\mu\omega^\mu{}_\nu)x^\nu\mathcal L+\omega^\mu{}_\nu\delta^\nu{}_\mu\mathcal L+\omega^\mu{}_\nu x^\nu\partial_\mu\mathcal L$: in the first term $\omega$ is independent of $x_\mu$, so it vanishes; in the second term $\omega^\mu{}_\mu=0$ by antisymmetry.

$$
\begin{aligned}
\Rightarrow\ j^\mu&=\frac{\partial\mathcal L}{\partial(\partial_\mu\phi_a)}\delta\phi_a-F^\mu
=-\frac{\partial\mathcal L}{\partial(\partial_\mu\phi)}\omega^\rho{}_\nu x^\nu\partial_\rho\phi+\omega^\mu{}_\nu x^\nu\mathcal L\\
&=-\omega^\rho{}_\nu\Big[\frac{\partial\mathcal L}{\partial(\partial_\mu\phi)}\partial_\rho\phi-\delta^\mu{}_\rho\mathcal L\Big]x^\nu
=-\omega^\rho{}_\nu T^\mu{}_\rho x^\nu=-\omega_{\rho\nu}T^{\mu\rho}x^\nu\\
&=\frac12\big(-\omega_{\rho\nu}T^{\mu\rho}x^\nu-\omega_{\nu\rho}T^{\mu\nu}x^\rho\big)=\frac12\omega_{\rho\sigma}\big(x^\rho T^{\mu\sigma}-x^\sigma T^{\mu\rho}\big).
\end{aligned}
$$

Each pair of indices $\rho,\sigma$ gives a conserved current:

> **[Conserved currents of Lorentz transformations]**
> 
> $$(\mathcal J^\mu)^{\rho\sigma}=x^\rho T^{\mu\sigma}-x^\sigma T^{\mu\rho}\quad\text{(antisymmetric in }\rho\sigma\text{)},\qquad \partial_\mu(\mathcal J^\mu)^{\rho\sigma}=0 .$$
>

- $\rho,\sigma=1,2,3$ $\to$ angular momentum $\vec L$ $\to$ conserved charge: $\displaystyle Q^{ij}=\int d^3x\,\underbrace{(x^iT^{0j}-x^jT^{0i})}_{\vec x\times\vec p}$.

- boost $\to$ $\displaystyle Q^{0i}=\int d^3x\,(x^0T^{0i}-x^iT^{00})$,

$$
0=\frac{dQ^{0i}}{dt}=\int d^3x\,T^{0i}+t\int d^3x\,\frac{\partial T^{0i}}{\partial t}-\frac{d}{dt}\int d^3x\,x^iT^{00}
    =P^i+t\frac{dP^i}{dt}-\frac{d}{dt}\int d^3x\,x^iT^{00}.
$$

$P^i$ conserved $\Rightarrow$ $\dfrac{dP^i}{dt}=0$, $P^i=\text{const}$ $\Rightarrow$

$$
\underbrace{\frac{d}{dt}}_{\text{rate of change}}\underbrace{\int d^3x\,x^iT^{00}}_{\text{center-of-mass position}}=\underbrace{P^i=\text{const}}_{\text{total momentum}} .
$$

## Internal Symmetry of complex scalar field

$$
\mathcal L=\partial_\mu\psi^*\partial^\mu\psi-V(|\psi|^2),\qquad \psi\to e^{i\alpha}\psi,\quad \delta\psi=i\alpha\psi,\quad \delta\mathcal L=0,
$$

$$
\Rightarrow\ \text{conserved current: }\ j^\mu=i(\partial^\mu\psi^*)\psi-i\psi^*(\partial^\mu\psi).
$$

## Non-Abelian Internal Symmetry

$\to$ a global symmetry, to be distinguished from local gauge symmetry.

$$
\mathcal L=\frac12\sum_{a=1}^N\partial_\mu\phi_a\partial^\mu\phi_a-\frac12\sum_{a=1}^Nm^2\phi_a^2-g\Big(\sum_{a=1}^N\phi_a^2\Big)^2,
$$

is invariant under the action of the $SO(N)$ group, e.g. isospin.

## Trick of internal symmetry-induced conserved current

$\delta\psi=\alpha\psi$, where $\alpha$ is a constant independent of $x$. One can let $\delta\psi=\alpha(x)\psi$ $\Rightarrow$ (bring it into this form) $\delta\mathcal L=(\partial_\mu\alpha)h^\mu(\phi)$; then $j^\mu=h^\mu$.

## 3　Free Field Quantization

**Canonical quantization**:

$$
[q_a,q_b]=[p^a,p^b]=0,\qquad [q_a,p^b]=i\delta_a^b
$$

$\downarrow$ Generalize (Lorentz invariance not yet considered; Schrödinger Picture)

> **[Equal-time commutation relations]**
> 
> $$[\phi_a(\vec x),\phi_b(\vec y)]=[\pi^a(\vec x),\pi^b(\vec y)]=0,\qquad [\phi_a(\vec x),\pi^b(\vec y)]=i\delta^{(3)}(\vec x-\vec y)\,\delta_a^b .$$
>

$\vec x$ and $\vec y$ also act as indices.

K-G eqn.: $\partial_\mu\partial^\mu\phi+m^2\phi=0$; substituting $\displaystyle\phi=\int\frac{d^3p}{(2\pi)^3}e^{i\vec p\cdot\vec x}\phi(\vec p,t)$:

$$
\Big(\frac{\partial^2}{\partial t^2}+(\vec p^{\,2}+m^2)\Big)\phi(\vec p,t)=0,\qquad \omega_{\vec p}=+\sqrt{\vec p^{\,2}+m^2}.
$$

## 3.1　Free Scalar Field Quantization

(A free theory can be diagonalized by a Fourier transform)

> **[Mode expansion of the free scalar field (Schrödinger picture)]**
> 
> $$\phi(\vec x)=\int\frac{d^3p}{(2\pi)^3}\frac{1}{\sqrt{2\omega_{\vec p}}}\big[a_{\vec p}e^{i\vec p\cdot\vec x}+a_{\vec p}^\dagger e^{-i\vec p\cdot\vec x}\big],\qquad \pi(\vec x)=\int\frac{d^3p}{(2\pi)^3}(-i)\sqrt{\frac{\omega_{\vec p}}{2}}\big[a_{\vec p}e^{i\vec p\cdot\vec x}-a_{\vec p}^\dagger e^{-i\vec p\cdot\vec x}\big],$$
> 
> $$\phi,\pi\ \text{ commutation relations}\iff [a_{\vec p},a_{\vec q}]=[a_{\vec p}^\dagger,a_{\vec q}^\dagger]=0,\qquad [a_{\vec p},a_{\vec q}^\dagger]=(2\pi)^3\delta^{(3)}(\vec p-\vec q).$$
>

The two factors $\frac{1}{\sqrt{2\omega_{\vec p}}}$ and $\sqrt{\omega_{\vec p}/2}$ will later turn out to give the Lorentz-invariant measure.

**Hamiltonian.**

$$
\pi^a(x)=\frac{\partial\mathcal L}{\partial\dot\phi_a},\qquad \mathcal H=\pi^a(x)\dot\phi_a(x)-\mathcal L(x),\qquad H=\int d^3x\,\mathcal H .
$$

free scalar field: $\mathcal L=\frac12(\partial_\mu\phi)(\partial^\mu\phi)-\frac12m^2\phi^2$, $\pi=\dfrac{\partial\mathcal L}{\partial\dot\phi}=\dot\phi$, $\mathcal H=\frac12\big[\pi^2+(\nabla\phi)^2+m^2\phi^2\big]$.

$$
\begin{aligned}
H=\int d^3x\,\mathcal H&=\frac12\int d^3x\,\big[\pi^2+(\nabla\phi)^2+m^2\phi^2\big]\\
&=\frac12\int\frac{d^3x\,d^3p\,d^3q}{(2\pi)^6}\Big[-\frac{\sqrt{\omega_{\vec p}\omega_{\vec q}}}{2}(a_{\vec p}e^{i\vec p\cdot\vec x}-a_{\vec p}^\dagger e^{-i\vec p\cdot\vec x})(a_{\vec q}e^{i\vec q\cdot\vec x}-a_{\vec q}^\dagger e^{-i\vec q\cdot\vec x})\\
&\qquad+\frac{1}{2\sqrt{\omega_{\vec p}\omega_{\vec q}}}(i\vec p\,a_{\vec p}e^{i\vec p\cdot\vec x}-i\vec p\,a_{\vec p}^\dagger e^{-i\vec p\cdot\vec x})\cdot(i\vec q\,a_{\vec q}e^{i\vec q\cdot\vec x}-i\vec q\,a_{\vec q}^\dagger e^{-i\vec q\cdot\vec x})\\
&\qquad+\frac{m^2}{2\sqrt{\omega_{\vec p}\omega_{\vec q}}}(a_{\vec p}e^{i\vec p\cdot\vec x}+a_{\vec p}^\dagger e^{-i\vec p\cdot\vec x})(a_{\vec q}e^{i\vec q\cdot\vec x}+a_{\vec q}^\dagger e^{-i\vec q\cdot\vec x})\Big]
\end{aligned}
$$

Simplifying further:

$$
\begin{aligned}
H&=\frac14\int\frac{d^3p}{(2\pi)^3}\frac{1}{\omega_{\vec p}}\Big[\underbrace{(-\omega_{\vec p}^2+\vec p^{\,2}+m^2)}_{=0,\ \omega_{\vec p}^2=m^2+\vec p^{\,2}}(a_{\vec p}a_{-\vec p}+a_{\vec p}^\dagger a_{-\vec p}^\dagger)
+(\omega_{\vec p}^2+\vec p^{\,2}+m^2)(a_{\vec p}a_{\vec p}^\dagger+a_{\vec p}^\dagger a_{\vec p})\Big]\\
&=\frac12\int\frac{d^3p}{(2\pi)^3}\omega_{\vec p}\big[a_{\vec p}a_{\vec p}^\dagger+a_{\vec p}^\dagger a_{\vec p}\big]
=\int\frac{d^3p}{(2\pi)^3}\omega_{\vec p}\Big[a_{\vec p}^\dagger a_{\vec p}+\frac12(2\pi)^3\delta^{(3)}(0)\Big],
\end{aligned}
$$

$$
(2\pi)^3\delta^{(3)}(0)=\lim_{L\to\infty}\int_{-L/2}^{L/2}d^3x\,e^{i\vec x\cdot\vec p}\Big|_{\vec p=0}=\lim_{L\to\infty}\int_{-L/2}^{L/2}d^3x=V .
$$

energy density: $\displaystyle\mathcal E_0=\frac{E_0}{V}=\int\frac{d^3p}{(2\pi)^3}\frac12\omega_{\vec p}$. This still diverges; a high-energy cutoff should be introduced, because field theory ignores short-distance info.

**Normal ordering**: $:\phi_1(\vec x_1)\cdots\phi_n(\vec x_n):$ moves annihilation operators to the right and creation operators to the left.

## 3.2　The Casimir Effect

![Figure 2](/posts/qft-note-1/fig_2.png)

Energy per unit area:

$$
\frac{E(d)}{A}=\sum_{n=1}^\infty\int\frac{dp_y\,dp_z}{(2\pi)^2}\,\frac12\sqrt{\Big(\frac{n\pi}{d}\Big)^2+p_y^2+p_z^2}\quad\text{(divergent)},
$$

$$
E=E(d)+E(L-d).
$$

Introduce a cutoff:

$$
\frac{E(d)}{A}=\lim_{a\to0^+}\sum_{n=1}^\infty\int\frac{dp_y\,dp_z}{(2\pi)^2}\,\frac12\sqrt{\Big(\frac{n\pi}{d}\Big)^2+p_y^2+p_z^2}\ e^{-a\sqrt{(n\pi/d)^2+p_y^2+p_z^2}} .
$$

Let's look at the 1d case:

$$
\begin{aligned}
E_{1D}(d)&=\lim_{a\to0^+}\frac{\pi}{2d}\sum_{n=1}^\infty n\,e^{-an\pi/d}
=\lim_{a\to0^+}-\frac12\frac{\partial}{\partial a}\sum_{n=1}^\infty e^{-an\pi/d}
=\lim_{a\to0^+}-\frac12\frac{\partial}{\partial a}\frac{1}{1-e^{-a\pi/d}}\\
&=\lim_{a\to0^+}\Big[\frac{d}{2\pi a^2}-\frac{\pi}{24d}+O(a^2)\Big],
\end{aligned}
$$

$$
E_{1D}=E_{1D}(d)+E_{1D}(L-d)=\frac{L}{2\pi a^2}-\frac{\pi}{24}\Big(\frac1d+\frac{1}{L-d}\Big)+O(a^2).
$$

> **[Casimir force (1d)]**
> 
> $$F=-\frac{\partial}{\partial d}E_{1D}=-\frac{\pi}{24d^2}+\cdots$$
>

Differences in energy of vacuum fluctuations can be measured.

## 3.3　Particles

$$
H=\int\frac{d^3p}{(2\pi)^3}\omega_{\vec p}\Big[a_{\vec p}^\dagger a_{\vec p}+\frac12(2\pi)^3\delta^{(3)}(0)\Big]
$$

It is easy to get $[H,a_{\vec p}^\dagger]=\omega_{\vec p}a_{\vec p}^\dagger$, $[H,a_{\vec p}]=-\omega_{\vec p}a_{\vec p}$. Let $|\vec p\rangle=a_{\vec p}^\dagger|0\rangle$; then $H|\vec p\rangle=\omega_{\vec p}|\vec p\rangle$: momentum eigenstate of a single particle of mass $m$.

total momentum operator: $\displaystyle P^i=-\int d^3x\,\dot\phi\,\partial_i\phi$ (the conserved charge from the energy-momentum tensor),

$$
\hat{\vec P}=-\int d^3x\,\hat\pi\nabla\hat\phi=\int\frac{d^3p}{(2\pi)^3}\vec p\,a_{\vec p}^\dagger a_{\vec p},\qquad\text{hence}\quad \hat{\vec P}|\vec p\rangle=\vec p|\vec p\rangle.
$$

total angular momentum: $J^i=\epsilon^{ijk}\int d^3x\,(\mathcal J^0)^{jk}$, $J^i|\vec p=0\rangle=0$: no internal A.M.

## 3.4　Relativistic Normalization

(Lorentz invariance)

$$
\begin{gathered} \langle\vec p|\vec q\rangle=(2\pi)^3\delta^{(3)}(\vec p-\vec q)\quad\text{common, but not Lorentz invariant};\qquad \\
\langle\vec p|\vec q\rangle=\langle 0|a_{\vec p}a_{\vec q}^\dagger|0\rangle=[a_{\vec p},a_{\vec q}^\dagger]\quad\text{required by Bose commutation}. \end{gathered}
$$

Lorentz Transformation: $p^\mu\to(p')^\mu=\Lambda^\mu{}_\nu p^\nu$, $\vec p\to\vec p\,{}'$. Actually all we need is $|\vec p\rangle\propto a_{\vec p}^\dagger|0\rangle$ (to be redefined later).

Take a boost, say: $p_3'=\gamma(p_3+\beta E)$, $E'=\gamma(E+\beta p_3)$. Using $\delta(f(x)-f(x_0))=\frac{1}{|f'(x_0)|}\delta(x-x_0)$,

$$
\begin{aligned}
\delta^{(3)}(\vec p-\vec q)\ \longrightarrow\ \delta^{(3)}(\vec p\,{}'-\vec q\,{}')\cdot\frac{dp_3'}{dp_3}
&=\delta^{(3)}(\vec p\,{}'-\vec q\,{}')\cdot\gamma\Big(1+\beta\frac{dE}{dp_3}\Big)\\
&=\delta^{(3)}(\vec p\,{}'-\vec q\,{}')\cdot\frac{\gamma}{E}(E+\beta p_3)=\delta^{(3)}(\vec p\,{}'-\vec q\,{}')\frac{E'}{E},
\end{aligned}
$$

where $E=\sqrt{\vec p^{\,2}+m^2}$, $\dfrac{dE}{dp_3}=\dfrac{p_3}{E}$. So let us set

> **[Relativistic normalization]**
> 
> $$|\vec p\rangle=\sqrt{2E_{\vec p}}\,a_{\vec p}^\dagger|0\rangle,\qquad \langle\vec p|\vec q\rangle=2E_{\vec p}(2\pi)^3\delta^{(3)}(\vec p-\vec q).$$
>

Originally we had $\displaystyle(\mathbb 1)_{\text{1-particle}}=\int\frac{d^3p}{(2\pi)^3}|\vec p\rangle\langle \vec p|=\int\frac{d^3p}{(2\pi)^3}a_{\vec p}^\dagger|0\rangle\langle 0|a_{\vec p}$.

$$
U(\Lambda)|\vec p\rangle=|\Lambda\vec p\rangle=U(\Lambda)\sqrt{2E_{\vec p}}\,a_{\vec p}^\dagger|0\rangle=\sqrt{2E_{\Lambda\vec p}}\,a_{\Lambda\vec p}^\dagger|0\rangle,
$$

Acting on $a_{\vec p}^\dagger$: $\displaystyle U(\Lambda)a_{\vec p}^\dagger U^{-1}(\Lambda)=\sqrt{\frac{E_{\Lambda\vec p}}{E_{\vec p}}}\,a_{\Lambda\vec p}^\dagger$.

After the redefinition (now $|\vec p\rangle=\sqrt{2E_{\vec p}}a_{\vec p}^\dagger|0\rangle$) we have

$$
(\mathbb 1)_{\text{1-particle}}=\int\frac{d^3p}{(2\pi)^3}\frac{1}{2E_{\vec p}}|\vec p\rangle\langle \vec p|.
$$

In fact,

$$
\int\frac{d^3p}{(2\pi)^3}\frac{1}{2E_{\vec p}}=\int\frac{d^4p}{(2\pi)^4}(2\pi)\delta(p^2-m^2)\Big|_{p^0>0}
$$

is a Lorentz-invariant 3-fold integral.

## 3.5　Heisenberg Picture

$$
\phi_H(x)=\phi(\vec x,t)=e^{iHt}\phi_S(\vec x)e^{-iHt}.
$$

Using $Ha_{\vec p}=a_{\vec p}(H-E_{\vec p})$, $H^na_{\vec p}=a_{\vec p}(H-E_{\vec p})^n$:

$$
e^{iHt}a_{\vec p}e^{-iHt}=e^{-iE_{\vec p}t}a_{\vec p},\qquad e^{iHt}a_{\vec p}^\dagger e^{-iHt}=e^{+iE_{\vec p}t}a_{\vec p}^\dagger ,
$$

> **[Free scalar field in the Heisenberg picture]**
> 
> $$\phi(\vec x,t)=\int\frac{d^3p}{(2\pi)^3}\frac{1}{\sqrt{2E_{\vec p}}}\big(a_{\vec p}e^{-ip_\mu x^\mu}+a_{\vec p}^\dagger e^{ip_\mu x^\mu}\big)\Big|_{p^0=E_{\vec p}},\qquad \pi(\vec x,t)=\frac{\partial}{\partial t}\phi(\vec x,t).$$
>

## 3.6　Complex Scalar Field

$$
\mathcal L=\partial_\mu\psi^*\partial^\mu\psi-M^2\psi^*\psi\quad\Rightarrow\quad\text{EOM: }\ \partial_\mu\partial^\mu\psi+M^2\psi=0,\quad \partial_\mu\partial^\mu\psi^*+M^2\psi^*=0 .
$$

Conserved charge:

$$
Q=i\int d^3x\,(\dot\psi^*\psi-\psi^*\dot\psi)=i\int d^3x\,(\pi\psi-\psi^*\pi^*)\ \xrightarrow{\ \text{Quantization}\ }\ Q=\int\frac{d^3p}{(2\pi)^3}\big(c_{\vec p}^\dagger c_{\vec p}-b_{\vec p}^\dagger b_{\vec p}\big).
$$

The F.T. for the Schrödinger Eqn. now (there are 2 kinds of particles, particle & anti-particle):

> **[Mode expansion of the complex scalar field]**
> 
> $$\hat\psi(\vec x)=\int\frac{d^3p}{(2\pi)^3}\frac{1}{\sqrt{2E_{\vec p}}}\big(b_{\vec p}e^{+i\vec p\cdot\vec x}+c_{\vec p}^\dagger e^{-i\vec p\cdot\vec x}\big),\qquad \hat\psi^\dagger(\vec x)=\int\frac{d^3p}{(2\pi)^3}\frac{1}{\sqrt{2E_{\vec p}}}\big(b_{\vec p}^\dagger e^{-i\vec p\cdot\vec x}+c_{\vec p}e^{+i\vec p\cdot\vec x}\big),$$
> 
> $$\hat\pi(\vec x)=\int\frac{d^3p}{(2\pi)^3}\,i\sqrt{\frac{E_{\vec p}}{2}}\big(b_{\vec p}^\dagger e^{-i\vec p\cdot\vec x}-c_{\vec p}e^{+i\vec p\cdot\vec x}\big),\qquad \hat\pi^\dagger(\vec x)=\int\frac{d^3p}{(2\pi)^3}(-i)\sqrt{\frac{E_{\vec p}}{2}}\big(b_{\vec p}e^{+i\vec p\cdot\vec x}-c_{\vec p}^\dagger e^{-i\vec p\cdot\vec x}\big).$$
>

Hence

$$
[\psi(\vec x),\pi(\vec y)]=i\delta^{(3)}(\vec x-\vec y),\qquad [\psi(\vec x),\pi^\dagger(\vec y)]=0,\qquad [\psi(\vec x),\psi(\vec y)]=[\psi(\vec x),\psi^\dagger(\vec y)]=0 .
$$

$b$ and $c$ are the creation/annihilation operators of 2 different kinds of particles.

## 3.7　Causality

causal: $[O_1(x),O_2(y)]=0$ if $(x-y)^2<0$ (spacelike separation).

For the Klein-Gordon Field, let $\displaystyle\phi=\int\frac{d^3p}{(2\pi)^3}\frac{1}{\sqrt{2E_{\vec p}}}\big(a_{\vec p}e^{-ip_\mu x^\mu}+a_{\vec p}^\dagger e^{ip_\mu x^\mu}\big)\Big|_{p^0=E_{\vec p}}$,

$$
\begin{aligned}
\Delta(x-y)=[\phi(x),\phi(y)]
&=\int\frac{d^3p\,d^3q}{(2\pi)^6}\frac{1}{\sqrt{2E_{\vec p}}}\frac{1}{\sqrt{2E_{\vec q}}}\big[a_{\vec p}e^{-ip\cdot x}+a_{\vec p}^\dagger e^{+ip\cdot x},\ a_{\vec q}e^{-iq\cdot y}+a_{\vec q}^\dagger e^{+iq\cdot y}\big]\\
&=\int\frac{d^3p\,d^3q}{(2\pi)^6}\frac{1}{\sqrt{2E_{\vec p}}}\frac{1}{\sqrt{2E_{\vec q}}}\Big([a_{\vec p},a_{\vec q}^\dagger]e^{i(q\cdot y-p\cdot x)}+[a_{\vec p}^\dagger,a_{\vec q}]e^{i(p\cdot x-q\cdot y)}\Big)\\
&=\int\underbrace{\frac{d^3p}{(2\pi)^3}\frac{1}{2E_{\vec p}}}_{\text{Lorentz invariant measure}}\big(e^{-ip\cdot(x-y)}-e^{ip\cdot(x-y)}\big)\qquad\text{(Lorentz invariant)},
\end{aligned}
$$

where $[a_{\vec p},a_{\vec q}^\dagger]=(2\pi)^3\delta^{(3)}(\vec p-\vec q)$.

1.  $x-y=(t,0,0,0)$: $\displaystyle\Delta(x-y)=\int\frac{d^3p}{(2\pi)^3}\frac{1}{2E_{\vec p}}\big(e^{-iE_{\vec p}t}-e^{iE_{\vec p}t}\big)\sim e^{-imt}-e^{imt}$, doesn't vanish.

2.  $(x-y)^2=-|\vec x-\vec y|^2<0$ (taking $x^0=y^0$):

$$
\begin{gathered} \Delta(x-y)=\int\frac{d^3p}{(2\pi)^3}\frac{1}{2\sqrt{\vec p^{\,2}+m^2}}\big(e^{i\vec p\cdot(\vec x-\vec y)}-e^{-i\vec p\cdot(\vec x-\vec y)}\big) \\
      =\int\frac{d^3p}{(2\pi)^3}\frac{1}{2\sqrt{\vec p^{\,2}+m^2}}\big(e^{i\vec p\cdot(\vec x-\vec y)}-e^{i\vec p\cdot(\vec x-\vec y)}\big)=0 . \end{gathered}
$$

The second step substitutes $\vec p\to-\vec p$ in the second term.

By the Lorentz invariance of $\Delta(x-y)$, every $(x-y)^2<0$ gives $\Delta(x-y)=0$.

## 3.8　Propagator

(Heisenberg Picture) The amplitude for a particle to propagate from $y$ to $x$ is $\langle 0|\phi(x)\phi(y)|0\rangle$. For a free real scalar field, $\phi=\phi^\dagger$, which amounts to creation at $y$ and annihilation at $x$.

Define:

> **[$D(x-y)$]**
> 
> $$D(x-y)=\langle 0|\phi(x)\phi(y)|0\rangle=\int\frac{d^3p\,d^3p'}{(2\pi)^6}\frac{1}{\sqrt{4E_{\vec p}E_{\vec p\,{}'}}}\langle 0|a_{\vec p}a_{\vec p\,{}'}^\dagger|0\rangle e^{-ip\cdot x+ip'\cdot y} =\int\frac{d^3p}{(2\pi)^3}\frac{1}{2E_{\vec p}}e^{-ip\cdot(x-y)} .$$
>

$(x-y)^2<0$ $\Rightarrow$ $D(x-y)\sim e^{-m|\vec x-\vec y|}$: could it leak out?

$$
[\phi(x),\phi(y)]=D(x-y)-D(y-x)=0
$$

(If there is propagation $x\to y$, there is propagation $y\to x$ with the same amplitude that cancels it)

**Causality should be reflected by the commutator!** For a complex field, $[\psi(x),\psi^\dagger(y)]=0$ for $(x-y)^2<0$.

## Lightcone View

Lorentz transforms move points along the hyperboloid. When $(x-y)^2<0$, there is a Lorentz transform taking $x-y\to-(x-y)$, so the amplitudes cancel; but when $(x-y)^2>0$, they cannot cancel!

![Figure 3](/posts/qft-note-1/fig_3.png)

  

## 3.9　Feynman Propagator

$$
\Delta_F(x-y)=\langle 0|T\phi(x)\phi(y)|0\rangle=\begin{cases}\langle 0|\phi(x)\phi(y)|0\rangle, & x^0>y^0\\ \langle 0|\phi(y)\phi(x)|0\rangle, & x^0< y^0\end{cases}
=\begin{cases}D(x-y), & x^0>y^0\\ D(y-x), & x^0< y^0\end{cases}
$$

It gives the amplitude from earlier to later times. In F.T. form:

> **[Feynman propagator]**
> 
> $$\begin{gathered} \Delta_F(x-y)=\int\frac{d^4p}{(2\pi)^4}\frac{i}{p^2-m^2}e^{-ip\cdot(x-y)}\ \ \text{(contour as in the lower-left figure)} \\ =\int\frac{d^4p}{(2\pi)^4}\frac{i}{p^2-m^2+i\epsilon}e^{-ip\cdot(x-y)}\ \ \text{(poles as in the lower-right figure)}. \end{gathered}$$
>

![Figure 4](/posts/qft-note-1/fig_4.png)

## 3.10　Choice of Contour

$[\phi(x),\phi(y)]$ is a c-number. Let $x^0>y^0$.

$$
\begin{aligned}
[\phi(x),\phi(y)]=\langle 0|[\phi(x),\phi(y)]|0\rangle
&=\int\frac{d^3p}{(2\pi)^3}\frac{1}{2E_{\vec p}}\big(e^{-ip\cdot(x-y)}-e^{ip\cdot(x-y)}\big)\\
&=\int\frac{d^3p}{(2\pi)^3}\Big\{\frac{1}{2E_{\vec p}}e^{-ip\cdot(x-y)}\Big|_{p^0=E_{\vec p}}+\frac{1}{-2E_{\vec p}}e^{-ip\cdot(x-y)}\Big|_{p^0=-E_{\vec p}}\Big\}\\
&=\int\frac{d^3p}{(2\pi)^3}\int\frac{dp^0}{2\pi i}\frac{-1}{p^2-m^2}e^{-ip\cdot(x-y)}\quad\text{(residue theorem)}\\
&=\int\frac{d^4p}{(2\pi)^4}\frac{i}{p^2-m^2}e^{-ip\cdot(x-y)},
\end{aligned}
$$

Second line: rewrite as a delta function and expand; third line: residue theorem, for which the contour must be defined properly. The $p^0$ integral is

$$
-\sum_{z_0\in\text{poles}}\operatorname{Res}f(z_0)
=+\lim_{p^0\to E_{\vec p}}(p^0-E_{\vec p})\frac{e^{-ip\cdot(x-y)}}{(p^0-E_{\vec p})(p^0+E_{\vec p})}
+\lim_{p^0\to-E_{\vec p}}(p^0+E_{\vec p})\frac{e^{-ip\cdot(x-y)}}{(p^0-E_{\vec p})(p^0+E_{\vec p})} .
$$

Hence: for $x^0>y^0$ close the contour in the lower half plane (enclosing 2 poles); for $x^0< y^0$ close it in the upper half plane (no poles) $\Rightarrow 0$.

![Figure 5](/posts/qft-note-1/fig_5.png)

> **[Retarded propagator]**
> 
> $$D_R(x-y)\equiv\theta(x^0-y^0)\langle 0|[\phi(x),\phi(y)]|0\rangle=\theta(x^0-y^0)\big[D(x-y)-D(y-x)\big].$$
>

![Figure 6](/posts/qft-note-1/fig_6.png)

*Labels: 这样的围道对 = such a contour for, 给出 = gives, 对应 = corresponds to, 经过 = passes through, 区域，则 = region, then, 在 = at, 时 = when.*

![Figure 7](/posts/qft-note-1/fig_7.png)

*Labels: 对应 = corresponds to, 超前传播子 = advanced propagator, 所有积分均为 = all integrals are, 仅是围道选取不同 = only the choice of contour differs.*

![Figure 8](/posts/qft-note-1/fig_8.png)

*Labels: 围道选取重要 = the choice of contour matters.*

The upper half (large arc) automatically corresponds to $x^0< y^0$, and the integral $\to0$; the lower half is the reverse. So only the part on the Re $p^0$ axis remains.

## 3.11　Propagator in Momentum-Energy Space

$$
D_{R/A/F}(x-y)=\int\frac{d^4p}{(2\pi)^4}e^{-ip\cdot(x-y)}\tilde D_{R/A/F}(p),\qquad \tilde D_{R/A/F}(p)=\frac{i}{p^2-m^2}.
$$

But it still depends on the contour. Introduce the Feynman prescription s.t. all contours become the real axis:

![Figure 9](/posts/qft-note-1/fig_9.png)

$$
\begin{aligned}
\tilde D_R&=\frac{i}{(p^0-E_{\vec p}+i\epsilon)(p^0+E_{\vec p}+i\epsilon)},&& \text{denominator}=p_0^2-E_{\vec p}^2+2ip^0\epsilon\quad\text{depends on sign of }p^0\text{},\\
\tilde D_A&=\frac{i}{(p^0-E_{\vec p}-i\epsilon)(p^0+E_{\vec p}-i\epsilon)},&& \text{denominator}=p_0^2-E_{\vec p}^2-2ip^0\epsilon\quad\text{depends on sign of }p^0\text{},\\
\tilde D_F&=\frac{i}{(p^0-E_{\vec p}+i\epsilon)(p^0+E_{\vec p}-i\epsilon)},&& \text{denominator}=p_0^2-(E_{\vec p}-i\epsilon)^2\\
&&&\phantom{\text{denominator}}=p_0^2-E_{\vec p}^2+2i\epsilon E_{\vec p}+O(\epsilon^2)\quad\text{always positive}.
\end{aligned}
$$

## 3.12　Propagators as Green Function

> **[Propagators are Green's functions of the K-G operator]**
> 
> $$\begin{gathered} (\partial^2+m^2)D(x-y)=\int\frac{d^4p}{(2\pi)^4}\frac{i}{p^2-m^2}(\partial^2+m^2)e^{-ip\cdot(x-y)} \\ =-i\int\frac{d^4p}{(2\pi)^4}\frac{p^2-m^2}{p^2-m^2}e^{-ip\cdot(x-y)}=-i\delta^{(4)}(x-y). \end{gathered}$$
>

## 4　Dirac Spinor

By analogy with 3D rotations $\to$ generators: angular momentum $J^{ij}=-i(x^i\partial^j-x^j\partial^i)$.

4D Lorentz Transformation $\to$ generators: $J^{\mu\nu}=-i(x^\mu\partial^\nu-x^\nu\partial^\mu)$, with commutation relations:

> **[Lorentz algebra]**
> 
> $$[J^{\mu\nu},J^{\rho\sigma}]=i\big(g^{\nu\rho}J^{\mu\sigma}-g^{\mu\rho}J^{\nu\sigma}-g^{\nu\sigma}J^{\mu\rho}+g^{\mu\sigma}J^{\nu\rho}\big).$$
>

## One example for such a representation

$$
(\mathcal J^{\mu\nu})_{\alpha\beta}=i\big(\delta^\mu_\alpha\delta^\nu_\beta-\delta^\mu_\beta\delta^\nu_\alpha\big)\quad\text{(}4\times4\text{ matrix)}
$$

It satisfies the commutation relations above. Hence the infinitesimal L.T. of a 4-vector:

$$
V^\alpha\to\Big(\delta^\alpha{}_\beta-\frac i2\omega_{\mu\nu}(\mathcal J^{\mu\nu})^\alpha{}_\beta\Big)V^\beta .
$$

$$
\begin{gathered} \omega_{12}=-\omega_{21}=\theta:\ \ V\to\begin{pmatrix}1&&&\\&1&-\theta&\\&\theta&1&\\&&&1\end{pmatrix}V\ \ \text{(rotation about the $x^3$ axis by angle $\theta$)};\qquad \\
\omega_{01}=-\omega_{10}=\beta:\ \ V\to\begin{pmatrix}1&\beta&&\\ \beta&1&&\\&&1&\\&&&1\end{pmatrix}V\ \ \text{(boost along the $x^1$ axis with $\beta$)}. \end{gathered}
$$

## 4.1　How to derive general finite-d representation

The most basic requirement is a set of generators satisfying the following commutation relations:

$$
[J^{\mu\nu},J^{\rho\sigma}]=i\big(g^{\nu\rho}J^{\mu\sigma}-g^{\mu\rho}J^{\nu\sigma}-g^{\nu\sigma}J^{\mu\rho}+g^{\mu\sigma}J^{\nu\rho}\big),
$$

$$
J^{\mu\nu}=-i(x^\mu\partial^\nu-x^\nu\partial^\mu)\ \longrightarrow\ \text{some matrix}\quad\text{s.t.\ multiplication is preserved, forming a representation}
$$

(different dimensions correspond to different objects).

$$
(\mathcal J^{\mu\nu})_{\alpha\beta}=i(\delta^\mu_\alpha\delta^\nu_\beta-\delta^\mu_\beta\delta^\nu_\alpha):\ \text{4-dim matrix}\ \longrightarrow\ \text{object: 4-vector}\quad\text{(valid only for this object)}.
$$

There are many more objects the Lorentz group can act on, each corresponding to a group representation.

Answer: the **Dirac algebra**.

> **[Dirac algebra (Clifford algebra)]**
> 
> $$\{\gamma^\mu,\gamma^\nu\}\equiv\gamma^\mu\gamma^\nu+\gamma^\nu\gamma^\mu=2g^{\mu\nu}\times\mathbb 1_{n\times n}\qquad\text{(}\gamma\text{ can be c-numbers or matrices)},$$
>
> Then $S^{\mu\nu}=\dfrac i4[\gamma^\mu,\gamma^\nu]$ satisfies the commutation relations of the Lorentz algebra.
>

When $g^{\mu\nu}$ is the $4\times4$ Minkowski metric, $\gamma$ must be matrices of size at least 4.

**Chiral representation**:

$$
\gamma^0=\begin{pmatrix}0&\mathbb 1\\ \mathbb 1&0\end{pmatrix},\qquad \gamma^i=\begin{pmatrix}0&\sigma^i\\ -\sigma^i&0\end{pmatrix}.
$$

From these we can construct the corresponding generators:

$$
S^{0i}=\frac i4[\gamma^0,\gamma^i]=-\frac i2\begin{pmatrix}\sigma^i&0\\0&-\sigma^i\end{pmatrix},\qquad
S^{ij}=\frac12\epsilon^{ijk}\begin{pmatrix}\sigma^k&0\\0&\sigma^k\end{pmatrix}.
$$

$S^{0i}$ non-Hermitian $\Rightarrow$ the representation of boosts is non-unitary (the Lorentz group is noncompact).

## 4.2　Properties of $\gamma$ matrices ①

$$
[\gamma^\mu,S^{\rho\sigma}]=(\mathcal J^{\rho\sigma})^\mu{}_\nu\gamma^\nu
$$

($S^{\rho\sigma}$: spinor Lorentz repre. generator; $\mathcal J^{\rho\sigma}$: 4-vector Lorentz repre. generator)

$$
\Updownarrow\qquad \Big(1+\frac i2\omega_{\rho\sigma}S^{\rho\sigma}\Big)\gamma^\mu\Big(1-\frac i2\omega_{\rho\sigma}S^{\rho\sigma}\Big)=\Big(1-\frac i2\omega_{\rho\sigma}\mathcal J^{\rho\sigma}\Big)^\mu{}_\nu\gamma^\nu
$$

$\Downarrow$ finite transformation

> **[Lorentz covariance of $\gamma$ matrices]**
> 
> $$\Lambda_{\frac12}^{-1}\gamma^\mu\Lambda_{\frac12}=\Lambda^\mu{}_\nu\gamma^\nu,\qquad \Lambda_{\frac12}=\exp\Big(-\frac i2\omega_{\mu\nu}S^{\mu\nu}\Big).$$
>

$\gamma$ matrices are invariant under simultaneous rotation of their vector & spinor indices (as reflected in the $\mu,\nu$ indices).

## 4.3　Dirac Eqn.

> **[Dirac equation]**
> 
> $$(i\gamma^\mu\partial_\mu-m)\psi(x)=0$$
>

**Lorentz Invariance:** express everything in terms of $x$ and check whether the eqn. still holds.

$$
(i\gamma^\mu\partial_\mu-m)\psi(x)\xrightarrow{\ \text{LT}\ }\big[i\gamma^\mu\partial_\mu'-m\big]\psi'(x')\equiv\Big[i\gamma^\mu\underbrace{(\Lambda^{-1})^\nu{}_\mu\partial_\nu}_{\partial'_\mu\text{: change of derivative}}-m\Big]\underbrace{\Lambda_{\frac12}}_{\text{spinor change}}\psi\underbrace{(\Lambda^{-1}x)}_{\text{active repre.}}
$$

$\Lambda^\mu{}_\nu$ and $(\Lambda^{-1})^\nu{}_\mu$ are c-numbers; $\Lambda_{\frac12}$ is a matrix (acting on the internal spinor d.o.f.).

$$
\begin{aligned}
&=\Lambda_{\frac12}\Lambda_{\frac12}^{-1}\big[i\gamma^\mu(\Lambda^{-1})^\nu{}_\mu\partial_\nu-m\big]\Lambda_{\frac12}\psi(\Lambda^{-1}x)
=\Lambda_{\frac12}\big[i\Lambda_{\frac12}^{-1}\gamma^\mu\Lambda_{\frac12}(\Lambda^{-1})^\nu{}_\mu\partial_\nu-m\big]\psi(\Lambda^{-1}x)\\
&=\Lambda_{\frac12}\big[i\Lambda^\mu{}_\sigma\gamma^\sigma(\Lambda^{-1})^\nu{}_\mu\partial_\nu-m\big]\psi(\Lambda^{-1}x)
=\Lambda_{\frac12}\underbrace{\big[i\gamma^\nu\partial_\nu-m\big]\psi(\Lambda^{-1}x)}_{\text{vanishes everywhere}}=0 .
\end{aligned}
$$

The $\gamma$ matrices are invariant under L.T., universally (not to be confused with the properties of the $\gamma$ matrices!).

## 4.4　Lagrangian

Construct a Lorentz scalar, i.e. a Lorentz-invariant $\mathcal L$.

1.  $\psi^\dagger\psi\xrightarrow{\text{L.T.}}\psi^\dagger\Lambda_{\frac12}^\dagger\Lambda_{\frac12}\psi$, but $\Lambda_{\frac12}$ is non-unitary (boost): fail!

2.  $\bar\psi\equiv\psi^\dagger\gamma^0$, $\bar\psi\psi=\psi^\dagger\gamma^0\psi\xrightarrow{\text{L.T.}}\psi^\dagger\Lambda_{\frac12}^\dagger\gamma^0\Lambda_{\frac12}\psi\overset{?}{=}\bar\psi\psi$.

> **[Dirac Lagrangian]**
> 
> $$\mathcal L_{\text{Dirac}}=\bar\psi(i\gamma^\mu\partial_\mu-m)\psi\ \xrightarrow{\ \text{EOM}\ }\ \begin{cases}(i\gamma^\mu\partial_\mu-m)\psi=0\\ \bar\psi(i\gamma^\mu\overleftarrow{\partial}_\mu+m)=0\end{cases}$$
>

## 4.5　Properties of $\gamma$ matrices ②

$$
\gamma^0\gamma^\mu\gamma^0=(\gamma^\mu)^\dagger,\qquad (S^{\mu\nu})^\dagger=\gamma^0S^{\mu\nu}\gamma^0,
$$

$$
\Lambda_{\frac12}^\dagger\gamma^0\simeq\Big(1+\frac i2\omega_{\mu\nu}(S^{\mu\nu})^\dagger\Big)\gamma^0=\gamma^0\Big(1+\frac i2\omega_{\mu\nu}S^{\mu\nu}\Big)\simeq\gamma^0\Lambda_{\frac12}^{-1}.
$$

Hence

$$
\bar\psi\psi(x)=\psi^\dagger\gamma^0\psi(x)\xrightarrow{\text{L.T.}}\psi^\dagger\Lambda_{\frac12}^\dagger\gamma^0\Lambda_{\frac12}\psi(y)=\psi^\dagger\gamma^0\psi(y)=\bar\psi\psi(y),\qquad y=\Lambda^{-1}x .
$$

Further:

$$
\bar\psi\gamma^\mu\psi\to\bar\psi\Lambda_{\frac12}^{-1}\gamma^\mu\Lambda_{\frac12}\psi\overset{?}{=}\Lambda^\mu{}_\nu\bar\psi\gamma^\nu\psi(\Lambda^{-1}x),
$$

using $-[S^{\rho\sigma},\gamma^\mu]=i\big(g^{\rho\mu}\gamma^\sigma-g^{\sigma\mu}\gamma^\rho\big)$. Hence $\bar\psi\gamma^\mu\gamma^\nu\cdots\gamma^\rho\psi$ can be used to build Lorentz tensors.

## 4.6　Weyl Spinor

$S^{\mu\nu}$ is block-diagonal $\Rightarrow$ reducible:

$$
S^{0i}=\frac i4[\gamma^0,\gamma^i]=-\frac i2\begin{pmatrix}\sigma^i&\\&-\sigma^i\end{pmatrix},\qquad S^{ij}=\frac12\epsilon^{ijk}\begin{pmatrix}\sigma^k&\\&\sigma^k\end{pmatrix}.
$$

> **[Weyl spinor]**
> 
> $$\psi=\begin{pmatrix}\psi_L\\ \psi_R\end{pmatrix}:\qquad \psi_L\xrightarrow{\text{L.T.}}\Big(1-i\vec\theta\cdot\frac{\vec\sigma}{2}-\vec\beta\cdot\frac{\vec\sigma}{2}\Big)\psi_L,\qquad \psi_R\xrightarrow{\text{L.T.}}\Big(1-i\vec\theta\cdot\frac{\vec\sigma}{2}+\vec\beta\cdot\frac{\vec\sigma}{2}\Big)\psi_R\quad\text{(2-d repre.)}$$
>

For $m=0$ the Dirac Eqn. (ultra-relativistic limit) decouples:

$$
i(\partial_0-\vec\sigma\cdot\nabla)\psi_L=0,\qquad i(\partial_0+\vec\sigma\cdot\nabla)\psi_R=0 .
$$

Writing $\sigma^\mu\equiv(1,\vec\sigma)$, $\bar\sigma^\mu\equiv(1,-\vec\sigma)$, we get $i\bar\sigma\cdot\partial\psi_L=0$, $i\sigma\cdot\partial\psi_R=0$.

## 4.7　Plane-Wave Solutions of the Dirac Eqn.

(Quantization Prerequisite) Let $\psi(x)=u(p)e^{-ip\cdot x}$, $p^2=m^2$ (on-shell), $p^0>0$ (positive-energy solution); substituting into the Dirac Eqn. gives

$$
(\gamma^\mu p_\mu-m)u(p)=0 .
$$

Solve in the rest frame, then boost to a general frame:

$$
p_\mu=(m,\vec 0)\ \Rightarrow\ (\gamma^0-1)u(p_\mu)=0\ \Rightarrow\ \begin{pmatrix}-1&1\\1&-1\end{pmatrix}u(p_\mu)=0,\qquad u(m,\vec0)=\sqrt m\begin{pmatrix}\xi\\ \xi\end{pmatrix},
$$

$\xi$ is any 2-component spinor with $\xi^\dagger\xi=1$ (spin d.o.f.).

$x^3$-boost (infinitesimal): $\Lambda=\Big(1+\eta\begin{pmatrix}0&1\\1&0\end{pmatrix}\Big)$; (finite): $p^\mu=\begin{pmatrix}E\\p^3\end{pmatrix}=\Lambda\begin{pmatrix}m\\0\end{pmatrix}=\begin{pmatrix}m\cosh\eta\\ m\sinh\eta\end{pmatrix}$. This gives:

$$
\begin{aligned}
u(p)&=\exp\Big[-\frac12\eta\begin{pmatrix}\sigma^3&\\&-\sigma^3\end{pmatrix}\Big]\sqrt m\begin{pmatrix}\xi\\ \xi\end{pmatrix}
=\Big[\cosh\big(\tfrac12\eta\big)\begin{pmatrix}1&\\&1\end{pmatrix}-\sinh\big(\tfrac12\eta\big)\begin{pmatrix}\sigma^3&\\&-\sigma^3\end{pmatrix}\Big]\sqrt m\begin{pmatrix}\xi\\ \xi\end{pmatrix}\\
&=\begin{pmatrix}e^{\eta/2}\big(\frac{1-\sigma^3}{2}\big)+e^{-\eta/2}\big(\frac{1+\sigma^3}{2}\big)&\\&e^{\eta/2}\big(\frac{1+\sigma^3}{2}\big)+e^{-\eta/2}\big(\frac{1-\sigma^3}{2}\big)\end{pmatrix}\sqrt m\begin{pmatrix}\xi\\ \xi\end{pmatrix}\\
&=\begin{pmatrix}\big[\sqrt{E+p^3}\big(\frac{1-\sigma^3}{2}\big)+\sqrt{E-p^3}\big(\frac{1+\sigma^3}{2}\big)\big]\xi\\[2pt]
\big[\sqrt{E+p^3}\big(\frac{1+\sigma^3}{2}\big)+\sqrt{E-p^3}\big(\frac{1-\sigma^3}{2}\big)\big]\xi\end{pmatrix}
=\begin{pmatrix}\sqrt{p\cdot\sigma}\,\xi\\ \sqrt{p\cdot\bar\sigma}\,\xi\end{pmatrix}.
\end{aligned}
$$

Limiting case ($m\to0$): here the Weyl spinors decouple.

Large Boost:

$$
u(p)=\sqrt{2E}\begin{pmatrix}0\\0\\1\\0\end{pmatrix}\ \ \text{(spin-up along }x^3\text{)},\qquad u(p)=\sqrt{2E}\begin{pmatrix}0\\1\\0\\0\end{pmatrix}\ \ \text{(spin-down along }x^3\text{)},
$$

$\Downarrow$ eigenstates of **helicity**:

$$
h=\hat p\cdot\vec S=\frac12\hat p_i\begin{pmatrix}\sigma^i&\\&\sigma^i\end{pmatrix},\qquad h=\tfrac12:\ \text{Right-Handed},\quad h=-\tfrac12:\ \text{Left-Handed}.
$$

In the ultra-relativistic limit, $\psi_L$ and $\psi_R$ are particles of different chirality, belonging to different representations.

Similarly there are negative-energy solutions $\psi(x)=v(p)e^{ip\cdot x}$, $p^2=m^2$, $p^0>0$. The positive- and negative-energy solutions each have 2 linearly independent solutions, e.g. $\xi^1=\begin{pmatrix}0\\1\end{pmatrix}$, $\xi^2=\begin{pmatrix}1\\0\end{pmatrix}$, $\eta^1=\begin{pmatrix}0\\1\end{pmatrix}$, $\eta^2=\begin{pmatrix}1\\0\end{pmatrix}$.

> **[Plane-wave solutions and normalization]**
> 
> $$u^s(p)=\begin{pmatrix}\sqrt{p\cdot\sigma}\,\xi^s\\ \sqrt{p\cdot\bar\sigma}\,\xi^s\end{pmatrix},\qquad v^s(p)=\begin{pmatrix}\sqrt{p\cdot\sigma}\,\eta^s\\ -\sqrt{p\cdot\bar\sigma}\,\eta^s\end{pmatrix},\qquad s=1,2;$$
> 
> $$\bar u^r(p)u^s(p)=2m\delta^{rs},\quad u^{r\dagger}(p)u^s(p)=2E_{\vec p}\delta^{rs},\quad \bar v^r(p)v^s(p)=-2m\delta^{rs},\quad v^{r\dagger}(p)v^s(p)=+2E_{\vec p}\delta^{rs}.$$
>

This corresponds to the normalization we chose; $\bar u u$ is Lorentz invariant (a scalar).

$u$ and $v$ are mutually orthogonal: $\bar u^r(p)v^s(p)=\bar v^r(p)u^s(p)=0$. One $p$ corresponds to 4 orthogonal spinors. $u^\dagger v$ and $v^\dagger u$ are in general not orthogonal, but $u^{r\dagger}(\vec p)v^s(-\vec p)=v^{r\dagger}(-\vec p)u^s(\vec p)=0$.

## 4.8　Spin Sum

Sum over the $s$ index (spin index).

$$
\sum_{s=1,2}u^s(p)\bar u^s(p)=\sum_s\begin{pmatrix}\sqrt{p\cdot\sigma}\,\xi^s\\ \sqrt{p\cdot\bar\sigma}\,\xi^s\end{pmatrix}\begin{pmatrix}\xi^{s\dagger}\sqrt{p\cdot\bar\sigma} & \xi^{s\dagger}\sqrt{p\cdot\sigma}\end{pmatrix}.
$$

Using completeness $\sum_s\xi^s\xi^{s\dagger}=\mathbb 1$:

> **[Spin sums]**
> 
> $$\sum_su^s(p)\bar u^s(p)=\begin{pmatrix}\sqrt{p\cdot\sigma}\sqrt{p\cdot\bar\sigma}&\sqrt{p\cdot\sigma}\sqrt{p\cdot\sigma}\\ \sqrt{p\cdot\bar\sigma}\sqrt{p\cdot\bar\sigma}&\sqrt{p\cdot\bar\sigma}\sqrt{p\cdot\sigma}\end{pmatrix} =\begin{pmatrix}m&p\cdot\sigma\\ p\cdot\bar\sigma&m\end{pmatrix}=\gamma\cdot p+m,$$
> 
> $$\sum_sv^s(p)\bar v^s(p)=\gamma\cdot p-m .$$
>

Useful for later derivations!

## 4.9　Dirac Matrices & Dirac Field Bilinears

$\bar\psi\Gamma\psi$, where $\Gamma$ is a $4\times4$ matrix; $\Gamma$ can be decomposed into 16 matrices:

$\Gamma$; count; bilinear.

$1$; 1; $\bar\psi\psi$; scalar.

$\gamma^\mu$; 4; $\bar\psi\gamma^\mu\psi$; vector $\Rightarrow$ current.

$\gamma^{\mu\nu}=\frac12[\gamma^\mu,\gamma^\nu]\equiv\gamma^{[\mu}\gamma^{\nu]}\equiv-i\sigma^{\mu\nu}$; 6; $\bar\psi S^{\mu\nu}\psi$; tensor.

$\gamma^{\mu\nu\rho}=\gamma^{[\mu}\gamma^\nu\gamma^{\rho]}$; 4; $\bar\psi\gamma^5\gamma^\mu\psi$; pseudo vector $\Rightarrow$ axial current.

$\gamma^{\mu\nu\rho\sigma}=\gamma^{[\mu}\gamma^\nu\gamma^\rho\gamma^{\sigma]}$; 1; $\bar\psi\gamma^5\psi$; pseudo scalar.

.

$$
\gamma^5\equiv i\gamma^0\gamma^1\gamma^2\gamma^3=\underbrace{-\frac{i}{4!}\epsilon^{\mu\nu\rho\sigma}\gamma_\mu\gamma_\nu\gamma_\rho\gamma_\sigma}_{\text{antisymmetric}} .
$$

> **[Properties of $\gamma^5$]**
> 
> $$(\gamma^5)^\dagger=\gamma^5,\qquad (\gamma^5)^2=\mathbb 1,\qquad \{\gamma^5,\gamma^\mu\}=0,\qquad [\gamma^5,S^{\mu\nu}]=0 .$$
>
> In the Chiral Repre. $\gamma^5=\begin{pmatrix}-1&0\\0&1\end{pmatrix}$: left/right handed $\Rightarrow$ $-1$ ($+1$) eigenvalue.
>

$j^\mu=\bar\psi(x)\gamma^\mu\psi(x)$ is the electric current density, $j^{\mu5}(x)=\bar\psi\gamma^\mu\gamma^5\psi$ the axial current.

$$
\partial_\mu j^\mu=(\partial_\mu\bar\psi)\gamma^\mu\psi+\bar\psi\gamma^\mu\partial_\mu\psi=(im\bar\psi)\psi+\bar\psi(-im\psi)=0
$$

($\Leftarrow$ Dirac eqn. $(i\gamma^\mu\partial_\mu-m)\psi=0$, $\bar\psi(i\gamma^\mu\overleftarrow\partial_\mu+m)=0$). $j^\mu$ is the conserved current of a certain continuous symmetry of the Dirac Eqn.

$$
\partial_\mu j^{5\mu}=2im\bar\psi\gamma^5\psi\qquad\text{(conserved for }m=0\text{)}.
$$

$$
\psi(x)\to e^{i\alpha}\psi(x)\ \Rightarrow\ j^\mu\ \ \text{(Global }U(1)\text{)};\qquad \psi(x)\to e^{i\alpha\gamma^5}\psi(x)\ \Rightarrow\ j^{5\mu}\ \ \text{(Chiral transformation)}.
$$

$j^\mu$ and $j^{5\mu}$ can be combined into

$$
j^\mu_L=\bar\psi\gamma^\mu\Big(\frac{1-\gamma^5}{2}\Big)\psi,\qquad j^\mu_R=\bar\psi\gamma^\mu\Big(\frac{1+\gamma^5}{2}\Big)\psi,
$$

the left/right handed particle currents, respectively.

## 4.10　Quantization of Dirac Spinor

Classical Lagrangian: $\mathcal L=\bar\psi(x)(i\partial\!\!\!/-m)\psi(x)$, $\partial\!\!\!/=\gamma^\mu\partial_\mu$.

Hamilton Formalism:

$$
\pi=\frac{\partial\mathcal L}{\partial\dot\psi}=\frac{\partial}{\partial\dot\psi}\big[\bar\psi(i\gamma^0\dot\psi+i\gamma^i\partial_i\psi-m\psi)\big]=i\bar\psi\gamma^0=i\psi^\dagger,\qquad
\mathcal H=\pi\dot\psi-\mathcal L=\bar\psi(-i\gamma^i\partial_i+m)\psi .
$$

Hamiltonian:

$$
H=\int d^3x\,\mathcal H=\int d^3x\,\psi^\dagger\big[-i\gamma^0\vec\gamma\cdot\nabla+m\gamma^0\big]\psi,
$$

so the single-particle Hamiltonian is $h_D=-i\vec\alpha\cdot\nabla+m\beta$, $\vec\alpha=\gamma^0\vec\gamma$, $\beta=\gamma^0$.

By analogy with the free scalar field, the elementary excitations should be **the excitations of positive/negative-frequency plane waves**:

$$
\begin{aligned}
\text{Dirac Eqn.}\quad &(i\gamma^0\partial_0+i\vec\gamma\cdot\nabla-m)u^s(p)e^{-ip\cdot x}=0\\
\Rightarrow\quad &(-i\vec\alpha\cdot\nabla+m\beta)u^s(\vec p)e^{i\vec p\cdot\vec x}=h_Du^s(\vec p)e^{i\vec p\cdot\vec x}=E_{\vec p}u^s(\vec p)e^{i\vec p\cdot\vec x},\\
\text{similarly}\quad &h_Dv^s(-\vec p)e^{+i\vec p\cdot\vec x}=-E_{\vec p}v^s(-\vec p)e^{+i\vec p\cdot\vec x}.
\end{aligned}
$$

So $\psi$ can be expanded as (Schrödinger Picture)

$$
\psi(\vec x)=\int\frac{d^3p}{(2\pi)^3}\frac{1}{\sqrt{2E_{\vec p}}}e^{i\vec p\cdot\vec x}\sum_{s=1,2}\Big(\underbrace{a^s_{\vec p}u^s(\vec p)}_{\text{creates a }u^s(p)}+\underbrace{b^s_{-\vec p}v^s(-\vec p)}_{\text{creates a }v^s(-p)}\Big).
$$

## Commutation Relation: A First Attempt

Let

$$
[a^r_{\vec p},a^{s\dagger}_{\vec q}]=[b^r_{\vec p},b^{s\dagger}_{\vec q}]=(2\pi)^3\delta^{(3)}(\vec p-\vec q)\delta^{rs},
$$

One can show $[\psi(\vec x),\psi^\dagger(\vec y)]=\delta^{(3)}(\vec x-\vec y)\times\mathbb 1_{4\times4}$.

$$
H=\int d^3x\,\psi^\dagger\big[-i\gamma^0\vec\gamma\cdot\nabla+m\gamma^0\big]\psi=\int\frac{d^3p}{(2\pi)^3}\sum_s\big(E_{\vec p}a^{s\dagger}_{\vec p}a^s_{\vec p}\underbrace{-E_{\vec p}b^{s\dagger}_{\vec p}b^s_{\vec p}}\big).
$$

Now filling in more $b^{s\dagger}_{\vec p}$ particles actually lowers the energy; with $b^s_{\vec p}|0\rangle=0$, the state $|0\rangle$ no longer seems to be the ground state; and swapping $b\leftrightarrow b^\dagger$ would break the commutation relations.

Going further to the Heisenberg Picture: $e^{iHt}a^s_{\vec p}e^{-iHt}=a^s_{\vec p}e^{-iE_{\vec p}t}$, $e^{iHt}b^s_{\vec p}e^{-iHt}=b^s_{\vec p}e^{+iE_{\vec p}t}$; then

$$
\begin{gathered} \psi(x)=\int\frac{d^3p}{(2\pi)^3}\frac{1}{\sqrt{2E_{\vec p}}}\sum_s\big(a^s_{\vec p}u^s(p)e^{-ip\cdot x}+b^s_{\vec p}v^s(p)e^{ip\cdot x}\big),\qquad \\
\bar\psi(x)=\int\frac{d^3p}{(2\pi)^3}\frac{1}{\sqrt{2E_{\vec p}}}\sum_s\big(a^{s\dagger}_{\vec p}\bar u^s(p)e^{ip\cdot x}+b^{s\dagger}_{\vec p}\bar v^s(p)e^{-ip\cdot x}\big). \end{gathered}
$$

Let's examine causality (if $\forall(x-y)^2<0$, $[O(x),O(y)]=0$). Compute

$$
\begin{aligned}
[\psi_a(x),\bar\psi_b(y)]&=\int\frac{d^3p}{(2\pi)^3}\frac{1}{2E_{\vec p}}\sum_s\big(u^s_a(p)\bar u^s_b(p)e^{-ip\cdot(x-y)}+v^s_a(p)\bar v^s_b(p)e^{ip\cdot(x-y)}\big)\\
&=\int\frac{d^3p}{(2\pi)^3}\frac{1}{2E_{\vec p}}\big[(p\!\!\!/+m)_{ab}e^{-ip\cdot(x-y)}+(p\!\!\!/-m)_{ab}e^{ip\cdot(x-y)}\big]\\
&=(i\partial\!\!\!/_x+m)_{ab}\int\frac{d^3p}{(2\pi)^3}\frac{1}{2E_{\vec p}}\big[e^{-ip\cdot(x-y)}-e^{ip\cdot(x-y)}\big]\qquad\text{(w.r.t. }\vec x\text{)}\\
&=(i\partial\!\!\!/_x+m)_{ab}[\phi(x),\phi(y)].
\end{aligned}
$$

K-G theory has already shown $[\phi(x),\phi(y)]=0$, $\forall(x-y)^2<0$, so it seems to hold.

But something is suspicious: it is not the particle & antiparticle amplitudes that cancel each other, but positive/negative-energy propagation in the same direction.

$$
[\psi_a(x),\bar\psi_b(y)]=\langle 0|[\psi_a(x),\bar\psi_b(y)]|0\rangle\quad(\text{where }a|0\rangle=0,\ b|0\rangle=0)
=\langle 0|\psi_a(x)\bar\psi_b(y)|0\rangle-\langle 0|\bar\psi_b(y)\psi_a(x)|0\rangle,
$$

The second term does not contribute, because $\psi|0\rangle\sim a|0\rangle+b|0\rangle$; yet in K-G theory the 2 terms cancel each other.

Let's give up the commutation relation, as well as the vacuum definition $a|0\rangle=0$, $b|0\rangle=0$, and see whether a positive-energy particle can propagate in both directions.

$\downarrow$ We want $\langle 0|\psi(x)\bar\psi(y)|0\rangle$ to receive contributions only from $a^\dagger$, so that $b^\dagger|0\rangle=0$ (meaning the negative-energy states can be filled):

$$
\langle 0|\psi(x)\bar\psi(y)|0\rangle=\langle 0|\int\frac{d^3p}{(2\pi)^3}\frac{1}{\sqrt{2E_{\vec p}}}\sum_ra^r_{\vec p}u^r(p)e^{-ip\cdot x}\times\int\frac{d^3q}{(2\pi)^3}\frac{1}{\sqrt{2E_{\vec q}}}\sum_sa^{s\dagger}_{\vec q}\bar u^s(q)e^{iq\cdot y}|0\rangle .
$$

This involves $\langle 0|a^r_{\vec p}a^{s\dagger}_{\vec q}|0\rangle$. Although we don't know the commutation relation of $a^r_{\vec p}a^{s\dagger}_{\vec q}$, the translation symmetry of the vacuum $|0\rangle=e^{i\vec P\cdot\vec x}|0\rangle$ gives:

$$
\begin{aligned}
\langle 0|a^r_{\vec p}a^{s\dagger}_{\vec q}|0\rangle=\langle 0|a^r_{\vec p}a^{s\dagger}_{\vec q}e^{i\vec P\cdot\vec x}|0\rangle
&=e^{i(\vec p-\vec q)\cdot\vec x}\langle 0|e^{i\vec P\cdot\vec x}a^r_{\vec p}a^{s\dagger}_{\vec q}|0\rangle
=e^{i(\vec p-\vec q)\cdot\vec x}\langle 0|a^r_{\vec p}a^{s\dagger}_{\vec q}|0\rangle\qquad\forall\vec x.
\end{aligned}
$$

If $\langle 0|a^r_{\vec p}a^{s\dagger}_{\vec q}|0\rangle\neq0$, then $\vec p=\vec q$; by rotational invariance $\Rightarrow$ if $\neq0$, then $r=s$. Hence

$$
\langle 0|a^r_{\vec p}a^{s\dagger}_{\vec q}|0\rangle=(2\pi)^3\delta^{(3)}(\vec p-\vec q)\delta^{rs}\cdot A(\vec p),
$$

$$
\begin{aligned}
\langle 0|\psi(x)\bar\psi(y)|0\rangle&=\int\frac{d^3p}{(2\pi)^3}\frac{1}{2E_{\vec p}}\sum_su^s(p)\bar u^s(p)A(\vec p)e^{-ip\cdot(x-y)}
=\int\frac{d^3p}{(2\pi)^3}\frac{1}{2E_{\vec p}}(p\!\!\!/+m)A(\vec p)e^{-ip\cdot(x-y)}.
\end{aligned}
$$

properly invariant $\Rightarrow$ $A(\vec p)=A(p^2)=A(m^2)=A$. Similarly,

$$
\langle 0|\bar\psi_b(y)\psi_a(x)|0\rangle=-(i\partial\!\!\!/_x+m)_{ab}\int\frac{d^3p}{(2\pi)^3}\frac{1}{2E_{\vec p}}e^{ip\cdot(x-y)}\cdot B .
$$

To get $\langle 0|[\psi,\bar\psi]|0\rangle=0$ we need $A=-B$. But $\langle 0|aa^\dagger|0\rangle=A>0$, since the norm $>0$; likewise $B>0$?

$$
\Rightarrow\ \langle 0|[\psi,\bar\psi]|0\rangle\ \text{under}\ \begin{cases}a|0\rangle=0\\ b^\dagger|0\rangle=0\end{cases}\ \text{, cannot cancel}\quad\Rightarrow\quad\text{What about Anti-commutator?}
$$

So we should have

> **[Anticommutation relations of the Dirac field]**
> 
> $$\{\psi_a(\vec x),\psi_b^\dagger(\vec y)\}=\delta^{(3)}(\vec x-\vec y)\delta_{ab},\qquad \{\psi_a(\vec x),\psi_b(\vec y)\}=\{\psi_a^\dagger(\vec x),\psi_b^\dagger(\vec y)\}=0,$$
>
> together with $a|0\rangle=0$, $b^\dagger|0\rangle=0$ (let $\tilde b=b^\dagger$, $\tilde b^\dagger=b$). Correspondingly,
> 
> $$\{a^r_{\vec p},a^{s\dagger}_{\vec q}\}=\{b^r_{\vec p},b^{s\dagger}_{\vec q}\}=(2\pi)^3\delta^{(3)}(\vec p-\vec q)\delta^{rs}.$$
>

Hence

$$
H=\int\frac{d^3p}{(2\pi)^3}\sum_s\big(E_{\vec p}a^{s\dagger}_{\vec p}a^s_{\vec p}-E_{\vec p}b^{s\dagger}_{\vec p}b^s_{\vec p}\big)
=\int\frac{d^3p}{(2\pi)^3}\sum_s\big(E_{\vec p}a^{s\dagger}_{\vec p}a^s_{\vec p}\underbrace{-E_{\vec p}\tilde b^s_{\vec p}\tilde b^{s\dagger}_{\vec p}}_{=+E_{\vec p}\tilde b^{s\dagger}_{\vec p}\tilde b^s_{\vec p}+\text{(const)}}\big),
$$

(const) corresponds to the total energy of the filled negative-energy states. $a_{\vec p}^\dagger a_{\vec q}^\dagger|0\rangle=-a_{\vec q}^\dagger a_{\vec p}^\dagger|0\rangle$ $\Rightarrow$ Fermi-Dirac Statistics.

The corresponding quantized field (operator):

> **[Quantized Dirac field]**
> 
> $$\psi(x)=\int\frac{d^3p}{(2\pi)^3}\frac{1}{\sqrt{2E_{\vec p}}}\sum_s\big(a^s_{\vec p}u^s(p)e^{-ip\cdot x}+b^{s\dagger}_{\vec p}v^s(p)e^{ip\cdot x}\big),$$
> 
> $$\bar\psi(x)=\int\frac{d^3p}{(2\pi)^3}\frac{1}{\sqrt{2E_{\vec p}}}\sum_s\big(b^s_{\vec p}\bar v^s(p)e^{-ip\cdot x}+a^{s\dagger}_{\vec p}\bar u^s(p)e^{ip\cdot x}\big).$$
>

## 4.11　Intrinsic Angular Momentum

Noether Thm: perform an infinitesimal L.T.

$$
\psi(x)\to\psi'(x')=\Lambda_{\frac12}\psi(\Lambda^{-1}x),\qquad \text{then}\ \ \delta\psi=\psi'(x'(x))-\psi(x)=\Lambda_{\frac12}\psi(\Lambda^{-1}x)-\psi(x).
$$

Let $\Lambda$ be a rotation about the $x^3$ axis by angle $\theta$, $\omega_{12}=-\omega_{21}=\theta$:

$$
\begin{aligned}
\Lambda_{\frac12}&\approx1-\frac i2\omega_{\mu\nu}S^{\mu\nu}=1-\frac i2\theta\Sigma^3,\\
\delta\psi(x)&=\Big(1-\frac i2\theta\Sigma^3\Big)\psi(t,x+\theta y,y-\theta x,z)-\psi(x)=-\theta\Big(x\partial_y-y\partial_x+\frac i2\Sigma^3\Big)\psi(x)\equiv\theta\Delta\psi,\\
j^0&=\frac{\partial\mathcal L}{\partial(\partial_0\psi)}\Delta\psi=-i\bar\psi\gamma^0\Big(x\partial_y-y\partial_x+\frac i2\Sigma^3\Big)\psi
=\psi^\dagger\Big(\underbrace{\vec x\times(-i\nabla)}_{\text{OAM}}+\underbrace{\tfrac12\vec\Sigma}_{\text{Spin A.M.}}\Big)_3\psi .
\end{aligned}
$$

In particular:

$$
\begin{gathered}
\hat J_z\,a^{s\dagger}_0|0\rangle=\begin{cases}\ \ \frac12a^{s\dagger}_0|0\rangle, & \xi^s=\begin{pmatrix}1\\0\end{pmatrix}\ \ (+1\ \text{eigenvector for }\sigma^3)\\[4pt] -\frac12a^{s\dagger}_0|0\rangle, & \xi^s=\begin{pmatrix}0\\1\end{pmatrix}\ \ (-1\ \text{eigenvector for }\sigma^3)\end{cases}\\
\hat J_z\,b^{s\dagger}_0|0\rangle=\begin{cases}-\frac12b^{s\dagger}_0|0\rangle, & \xi^s=\begin{pmatrix}1\\0\end{pmatrix}\ \ (+1\ \text{eigenvector for }\sigma^3)\\[4pt] \ \ \frac12b^{s\dagger}_0|0\rangle, & \xi^s=\begin{pmatrix}0\\1\end{pmatrix}\ \ (-1\ \text{eigenvector for }\sigma^3)\end{cases}
\end{gathered}
$$

## 4.12　Charge

$\psi(x)\to e^{i\alpha}\psi(x)$ corresponds to the conserved current $j^\mu=\bar\psi\gamma^\mu\psi$, with conserved charge:

$$
Q=\int d^3x\,j^0=\int d^3x\,\bar\psi\gamma^0\psi=\int d^3x\,\psi^\dagger\psi=\int\frac{d^3p}{(2\pi)^3}\sum_s\big(\underbrace{a^{s\dagger}_{\vec p}a^s_{\vec p}}_{\text{charge }+1}-\underbrace{b^{s\dagger}_{\vec p}b^s_{\vec p}}_{\text{charge }-1}\big).
$$

## 4.13　Dirac Propagator

With the correct quantization, we can compute:

$$
\begin{aligned}
\langle 0|\psi(x)\bar\psi(y)|0\rangle&=\langle 0|\int\frac{d^3p}{(2\pi)^3}\frac{1}{\sqrt{2E_{\vec p}}}\sum_s\big(a^s_{\vec p}u^s(p)e^{-ip\cdot x}+b^{s\dagger}_{\vec p}v^s(p)e^{ip\cdot x}\big)\\
&\qquad\times\int\frac{d^3q}{(2\pi)^3}\frac{1}{\sqrt{2E_{\vec q}}}\sum_r\big(\bar u^r(q)a^{r\dagger}_{\vec q}e^{iq\cdot y}+\underbrace{\bar v^r(q)b^r_{\vec q}e^{-iq\cdot y}}_{\text{no contribution}}\big)|0\rangle\\
&=\langle 0|\int\frac{d^3p}{(2\pi)^3}\frac{1}{2E_{\vec p}}\sum_su^s(p)\bar u^s(p)e^{-ip\cdot(x-y)}|0\rangle
=(i\partial\!\!\!/_x+m)\int\frac{d^3p}{(2\pi)^3}\frac{1}{2E_{\vec p}}e^{-ip\cdot(x-y)} .
\end{aligned}
$$

Similarly

$$
\langle 0|\bar\psi(y)\psi(x)|0\rangle=-(i\partial\!\!\!/_x+m)\int\frac{d^3p}{(2\pi)^3}\frac{1}{2E_{\vec p}}e^{-ip\cdot(y-x)}\qquad\text{(only }bb^\dagger\text{ contributes)}.
$$

Different boundary conditions define different Green Functions. retarded GF:

$$
S_R^{ab}(x-y)\equiv\theta(x^0-y^0)\langle 0|\{\psi_a(x),\bar\psi_b(y)\}|0\rangle\quad\Rightarrow\quad S_R^{ab}(x-y)=(i\partial\!\!\!/_x+m)_{ab}D_R(x-y),
$$

$D_R(x-y)=\theta(x^0-y^0)\langle 0|[\phi(x),\phi(y)]|0\rangle$ is the retarded GF of the K-G field. And $S_R$ is the GF of the Dirac Eqn.:

$$
(i\partial\!\!\!/_x-m)S_R(x-y)=i\delta^{(4)}(x-y)\cdot\mathbb 1_{4\times4}.
$$

Fourier Transformed Version:

$$
\int\frac{d^4p}{(2\pi)^4}(p\!\!\!/-m)\tilde S_R(p)e^{-ip\cdot(x-y)}=i\delta^{(4)}(x-y),
$$

> **[Dirac propagator (momentum space)]**
> 
> $$\tilde S_R(p)=\frac{i}{p\!\!\!/-m}=\frac{i(p\!\!\!/+m)}{(p\!\!\!/-m)(p\!\!\!/+m)}=\underbrace{\frac{1}{p^2-m^2}}_{\text{K-G propagator in }p\text{-space}}i(p\!\!\!/+m).$$
>

All Dirac propagators can be written as $\tilde S(p)=i(p\!\!\!/+m)/(p^2-m^2)$; they differ in the choice of integration contour (Feynman: $i(p\!\!\!/+m)/(p^2-m^2+i\epsilon)$):

![Figure 10](/posts/qft-note-1/fig_10.png)

Time ordering here:

$$
\langle 0|T\psi(x)\bar\psi(y)|0\rangle\equiv\theta(x^0-y^0)\langle 0|\psi(x)\bar\psi(y)|0\rangle-\theta(y^0-x^0)\langle 0|\bar\psi(y)\psi(x)|0\rangle .
$$

## 4.14　Discrete Symmetry of Dirac Theory (C, P, T)

Previously we focused on continuous symmetries: $U(\Lambda)\psi(x)U(\Lambda)^{-1}=\Lambda_{\frac12}^{-1}\psi(\Lambda x)$, which preserve the Minkowski interval:

![Figure 11](/posts/qft-note-1/fig_11.png)

(proper: $L_+$; improper: $L_-$) Besides $P$ and $T$, we also care about $C$: charge conjugation.

## 4.15　Parity

Flips the momentum but not the spin (unitary operator):

$$
Pa^s_{\vec p}P=\eta_aa^s_{-\vec p},\qquad Pb^s_{\vec p}P=\eta_bb^s_{-\vec p},
$$

$\eta_a$ and $\eta_b$ are relative phases. $P^2a^s_{\vec p}P^2=\eta_a^2a^s_{\vec p}$ $\longrightarrow$ applying $P$ twice should leave observables unchanged; $\hat O$ is made of an even number of creation/annihilation operators $\Rightarrow$ $\eta_a^2=\eta_b^2=\pm1$.

As with $\Lambda_{\frac12}$, $P$ acting on spinors should also have a $4\times4$ matrix representation:

$$
P\psi(x)P=\int\frac{d^3p}{(2\pi)^3}\frac{1}{\sqrt{2E_{\vec p}}}\sum_s\big(\eta_aa^s_{-\vec p}u^s(p)e^{-ip\cdot x}+\eta_b^*b^{s\dagger}_{-\vec p}v^s(p)e^{ip\cdot x}\big).
$$

Change the integration variable: $\tilde p=(p^0,-\vec p)$, $p\cdot x=\tilde p\cdot(t,-\vec x)$, $\tilde p\cdot\sigma=p\cdot\bar\sigma$, $\tilde p\cdot\bar\sigma=p\cdot\sigma$; $u(p)=\gamma^0u(\tilde p)$, $v(p)=-\gamma^0v(\tilde p)$. Hence

$$
\begin{aligned}
P\psi(x)P&=\int\frac{d^3\tilde p}{(2\pi)^3}\frac{1}{\sqrt{2E_{\tilde p}}}\sum_s\big(\eta_aa^s_{\tilde p}\gamma^0u^s(\tilde p)e^{-i\tilde p\cdot(t,-\vec x)}-\eta_b^*b^{s\dagger}_{\tilde p}\gamma^0v^s(\tilde p)e^{i\tilde p\cdot(t,-\vec x)}\big)\\
&=\text{Matrix}\cdot\psi(t,-\vec x).
\end{aligned}
$$

Let $\eta_b^*=-\eta_a$; then a constant can be pulled out:

> **[Parity]**
> 
> $$P\psi(x)P=\eta_a\gamma^0\psi(t,-\vec x)$$
>
> This is the matrix representation of $P$ acting on $\psi$.
>

Now consider $P$ acting on Dirac Bilinears:

1.  $\bar\psi\psi$ (charge)

$$
P\bar\psi(t,\vec x)P=P\psi^\dagger(t,\vec x)P\gamma^0=(P\psi(t,\vec x)P)^\dagger\gamma^0=\eta_a^*\bar\psi(t,-\vec x),
$$

$$
\text{hence}\quad P\bar\psi\psi P(t,\vec x)=|\eta_a|^2\bar\psi(t,-\vec x)\gamma^0\gamma^0\psi(t,-\vec x)=+\bar\psi\psi(t,-\vec x).
$$

2.  $\bar\psi\gamma^\mu\psi$ (current)

$$
P\bar\psi\gamma^\mu\psi P=\bar\psi\gamma^0\gamma^\mu\gamma^0\psi(t,-\vec x)=\begin{cases}+\bar\psi\gamma^\mu\psi(t,-\vec x), & \mu=0\\ -\bar\psi\gamma^\mu\psi(t,-\vec x), & \mu=1,2,3\end{cases}
$$

minus sign on spatial component.

3.  pseudo-scalar/vector:

$$
Pi\bar\psi\gamma^5\psi P=i\bar\psi\gamma^0\gamma^5\gamma^0\psi(t,-\vec x)=-i\bar\psi\gamma^5\psi(t,-\vec x),
$$

$$
P\bar\psi\gamma^\mu\gamma^5\psi P=\bar\psi\gamma^0\gamma^\mu\gamma^5\gamma^0\psi(t,-\vec x)=\begin{cases}-\bar\psi\gamma^\mu\gamma^5\psi, & \mu=0\\ +\bar\psi\gamma^\mu\gamma^5\psi, & \mu=1,2,3.\end{cases}
$$

The parity transformation of Dirac Bilinears is independent of the phase of $\eta_a$, so take $\eta_a=-\eta_b=1$. This means $a$ (fermion) and $b$ (antifermion) differ by a minus sign under $P$:

$$
P\big(a^{s\dagger}_{\vec p}b^{s'\dagger}_{\vec q}|0\rangle\big)=-\big(a^{s\dagger}_{-\vec p}b^{s'\dagger}_{-\vec q}|0\rangle\big)\qquad\text{(fermion-antifermion bound state)},
$$

Hence $\psi(\vec x)=-\psi(-\vec x)$ (an odd function) has even parity. $L=0$ bound state $\to$ odd parity; $J=0$ acts like a pseudo-scalar, $J=1$ as a vector.

## 4.16　Time Reversal

Both momentum and spin are reversed.

1.  Acting on c-numbers: $Te^{+iHt}=e^{-iHt}T$ $\to$ $T$ is antiunitary $\to$ $Tc=c^*T$.

2.  Acting on spinors: a spinor is just a vector, so $TuT=u^*$, but it can be written in another form that is convenient later.

$$
\xi^{-s}=-i\sigma^2K\xi^s=\big(\xi(\downarrow),-\xi(\uparrow)\big),\qquad \sigma^2\equiv\sigma^y .
$$

After reversing spin and momentum (using $\sqrt{\tilde p\cdot\sigma}\,\sigma^2=\sigma^2\sqrt{p\cdot\sigma^*}$):

$$
u^{-s}(\tilde p)=\begin{pmatrix}\sqrt{\tilde p\cdot\sigma}(-i\sigma^2\xi^{s*})\\ \sqrt{\tilde p\cdot\bar\sigma}(-i\sigma^2\xi^{s*})\end{pmatrix}
      =\begin{pmatrix}-i\sigma^2\sqrt{p\cdot\sigma^*}\,\xi^{s*}\\ -i\sigma^2\sqrt{p\cdot\bar\sigma^*}\,\xi^{s*}\end{pmatrix}
      =-i\begin{pmatrix}\sigma^2&\\&\sigma^2\end{pmatrix}[u^s(p)]^*=-\gamma^1\gamma^3K\,u^s(p),
$$

Similarly $v^{-s}(\tilde p)=-\gamma^1\gamma^3[v^s(p)]^*$.

3.  Acting on operators:

$$
Ta^s_{\vec p}T=a^{-s}_{-\vec p},\qquad Tb^s_{\vec p}T=b^{-s}_{-\vec p},\qquad a^s_{\vec p}=(a^1_{\vec p},a^2_{\vec p}),\quad a^{-s}_{\vec p}=(a^2_{\vec p},-a^1_{\vec p})\quad\text{(same for }b\text{)}.
$$

**Reminder: c-numbers are also special operators; they commute with everything except $K$.**

Combining the above, acting on the Dirac Spinor Field:

$$
\begin{aligned}
T\psi(t,\vec x)T&=\int\frac{d^3p}{(2\pi)^3}\frac{1}{\sqrt{2E_{\vec p}}}\sum_sT\big(a^s_{\vec p}u^s(p)e^{-ip\cdot x}+b^{s\dagger}_{\vec p}v^s(p)e^{ip\cdot x}\big)T\\
&=\int\frac{d^3p}{(2\pi)^3}\frac{1}{\sqrt{2E_{\vec p}}}\sum_s\big(a^{-s}_{-\vec p}[u^s(p)]^*e^{ip\cdot x}+b^{-s\dagger}_{-\vec p}[v^s(p)]^*e^{-ip\cdot x}\big)\qquad(p\cdot x=\tilde p\cdot(t,-\vec x))\\
&=\gamma^1\gamma^3\int\frac{d^3\tilde p}{(2\pi)^3}\frac{1}{\sqrt{2E_{\tilde p}}}\sum_s\big(a^{-s}_{\tilde p}u^{-s}(\tilde p)e^{i\tilde p\cdot(t,-\vec x)}+b^{-s\dagger}_{\tilde p}v^{-s}(\tilde p)e^{-i\tilde p\cdot(t,-\vec x)}\big)\\
&=\gamma^1\gamma^3\underbrace{\int\frac{d^3q}{(2\pi)^3}\frac{1}{\sqrt{2E_{\vec q}}}\sum_r\big(a^r_{\vec q}u^r(q)e^{-iq\cdot(-t,\vec x)}+\cdots\big)}_{\psi(-t,\vec x)} .
\end{aligned}
$$

Hence

> **[Time reversal]**
> 
> $$T\psi(t,\vec x)T=\gamma^1\gamma^3\psi(-t,\vec x)$$
>

Similarly, find the Time Reversal counterparts of the Dirac Bilinears:

$$
T\bar\psi T=(T\psi T)^\dagger(\gamma^0)^*=\psi^\dagger(-t,\vec x)(\gamma^1\gamma^3)^\dagger\gamma^0=\bar\psi(-t,\vec x)[-\gamma^1\gamma^3],
$$

$$
\text{hence}\quad T\bar\psi\psi T=\bar\psi\psi(-t,\vec x)\ \ \text{(just like scalar field)},\qquad Ti\bar\psi\gamma^5\psi T=-i\bar\psi\gamma^5\psi(-t,\vec x),
$$

$$
T\bar\psi\gamma^\mu\psi T=\begin{cases}+\bar\psi\gamma^\mu\psi(-t,\vec x), & \mu=0\\ -\bar\psi\gamma^\mu\psi(-t,\vec x), & \mu=1,2,3\end{cases}\qquad\text{(just like TR of current)}.
$$

## 4.17　Charge Conjugation

Swap fermion and antifermion: $Ca^s_{\vec p}C=b^s_{\vec p}$, $Cb^s_{\vec p}C=a^s_{\vec p}$. To go further, we need the relation between the 2 plane waves $u^s(p)$ and $v^s(p)$:

$$
(v^s(p))^*=\begin{pmatrix}\sqrt{p\cdot\sigma}(-i\sigma^2\xi^{s*})\\ -\sqrt{p\cdot\bar\sigma}(-i\sigma^2\xi^{s*})\end{pmatrix}^*
=\begin{pmatrix}-i\sigma^2\sqrt{p\cdot\bar\sigma^*}\,\xi^{s*}\\ i\sigma^2\sqrt{p\cdot\sigma^*}\,\xi^{s*}\end{pmatrix}^*
=\begin{pmatrix}0&-i\sigma^2\\ i\sigma^2&0\end{pmatrix}\begin{pmatrix}\sqrt{p\cdot\sigma}\,\xi^s\\ \sqrt{p\cdot\bar\sigma}\,\xi^s\end{pmatrix},
$$

$$
\text{hence}\quad u^s(p)=-i\gamma^2(v^s(p))^*,\qquad v^s(p)=-i\gamma^2(u^s(p))^* .
$$

One can derive

$$
C\psi(x)C=\int\frac{d^3p}{(2\pi)^3}\frac{1}{\sqrt{2E_{\vec p}}}\sum_s\big(-i\gamma^2b^s_{\vec p}(v^s(p))^*e^{-ip\cdot x}-i\gamma^2a^{s\dagger}_{\vec p}(u^s(p))^*e^{ip\cdot x}\big),
$$

> **[Charge conjugation]**
> 
> $$\begin{gathered} C\psi(x)C=-i\gamma^2\psi^*(x)=-i\gamma^2(\psi^\dagger)^T=-i(\bar\psi\gamma^0\gamma^2)^T,\qquad \\ C\bar\psi(x)C=C\psi^\dagger(x)C\gamma^0=(-i\gamma^2\psi)^T\gamma^0=(-i\gamma^0\gamma^2\psi)^T . \end{gathered}$$
>

Thus

$$
C\bar\psi\psi C=+\bar\psi\psi,\qquad Ci\bar\psi\gamma^5\psi C=i\bar\psi\gamma^5\psi,\qquad C\bar\psi\gamma^\mu\psi C=-\bar\psi\gamma^\mu\psi,\qquad C\bar\psi\gamma^\mu\gamma^5\psi C=+\bar\psi\gamma^\mu\gamma^5\psi .
$$

## 4.18　Summary of C, P, T Symmetry

$$
(-1)^\mu=\begin{cases}1, & \mu=0\\ -1, & \mu=1,2,3\end{cases}
$$

> **[Dirac bilinears under C, P, T]**
>
> $\bar\psi\psi$; $i\bar\psi\gamma^5\psi$; $\bar\psi\gamma^\mu\psi$; $\bar\psi\gamma^\mu\gamma^5\psi$; $\bar\psi\sigma^{\mu\nu}\psi$; $\partial_\mu$.
>
> $P$; $+1$; $-1$; $(-1)^\mu$; $-(-1)^\mu$; $(-1)^\mu(-1)^\nu$; $(-1)^\mu$.
>
> $T$; $+1$; $-1$; $(-1)^\mu$; $(-1)^\mu$; $-(-1)^\mu(-1)^\nu$; $-(-1)^\mu$.
>
> $C$; $+1$; $+1$; $-1$; $+1$; $-1$; $+1$.
>
> $CPT$; $+1$; $+1$; $-1$; $-1$; $+1$; $-1$.
>
> In the $P$ row, $\partial_\mu$: spatial inversion; in the $T$ row, $\partial_\mu$: time reversal.

The free Dirac Lagrangian $\mathcal L=\bar\psi(i\gamma^\mu\partial_\mu-m)\psi$ is invariant under C, P and T separately.

Some systems break C, P or T symmetry individually, but CPT has not been found to be broken.

## References

1.  David Tong. *Lectures on Quantum Field Theory*. University of Cambridge, Part III Mathematical Tripos lecture notes, 2006.

2.  Michael E. Peskin and Daniel V. Schroeder. *An Introduction to Quantum Field Theory*. Addison-Wesley, 1995.
