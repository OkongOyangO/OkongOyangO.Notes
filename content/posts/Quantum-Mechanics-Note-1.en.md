---
title: "😀Quantum Mechanics Note (1) | Basic Principles of Quantum Mechanics, Operator Representation of Observables"
date: 2020-02-22T21:14:47+08:00
draft: false
math: true
tags: ["Quantum Mechanics", "Handwritten Notes"]
categories: ["Physics Notes"]
---

## Part 1. Basic Principles of Quantum Mechanics, One-Dimensional Potential Problems

🤯Having built up a somewhat shaky foundation in math and physics, I seem to have gained some understanding of quantum mechanics. I stumbled along all the way while learning it and never grasped the essence (and I still don't fully understand it ☹️). Here I'm posting my study notes, as a record😐

<!--more-->

**Handwritten original (PDF):** [qm_01_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/qm_01/qm_01_handwritten.pdf)

**LaTeX typeset version (PDF):** [qm_01_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/qm_01/qm_01_latex.pdf)

> Originally published on Zhihu (in Chinese): <https://zhuanlan.zhihu.com/p/108514448>

---

### 1.2.3　The Sommerfeld Quantization Condition

Generalize the quantization condition to general periodic motion:

$$
\oint p\,dq=nh\qquad(n=1,2,\cdots),
$$

where the integral runs over one period. $q$ is a generalized coordinate and $p$ the conjugate generalized momentum.

**Wave–particle duality**

Classical concepts that are kept; ones that are not kept.

Particle: definite mass, charge, spin; no definite trajectory.

Wave: shows interference and diffraction; the amplitude has no absolute meaning.

## 2.1　The Wave Function

**Wave function**: a **probability amplitude**.

1.  In the observational sense, it is the same as mathematical probability;

2.  probability is not the primitive object; it is given by the squared modulus of the probability amplitude;

3.  mathematics: one operates on probabilities; quantum: one operates on probability amplitudes.

**Probability density**: $\rho(\vec r,t)=|\Psi(\vec r,t)|^2$.

The wave function determines all the other physical quantities of the particle.

**Normalization:**

$$
\int_{\text{all}}|\psi(\vec r)|^2d^3r=1 .
$$

1.  Even after normalization, multiplying by $e^{i\theta}$ gives the same system: phase indeterminacy.

2.  if $\displaystyle\int_{\text{all}}|\psi(\vec r,t)|^2d^3r=\infty$, then it cannot be normalized. $|\psi|^2$ then describes relative probabilities, e.g. for a plane wave.

For an $N$-particle system, the normalization condition is

$$
\int_{\text{all}}|\psi(\vec r_1,\dots,\vec r_N)|^2d^3r_1\cdots d^3r_N=1 .
$$

$d\tau$ denotes the volume element of a general system's configuration space:

$$
\text{1D: }d\tau=dx;\qquad \text{3D: }d\tau=dx\,dy\,dz;\qquad N\text{ particles in 3D: }d\tau=dx_1dy_1dz_1\cdots dx_Ndy_Ndz_N .
$$

### 2.1.4　The Superposition Principle of States

$$
\psi=\sum_{i=1}^{n}c_i\psi_i\quad\Rightarrow\quad n\text{ corresponds to the degrees of freedom}.
$$

Obeys the superposition principle $\Rightarrow$ a linear space, the Hilbert space.

### 2.1.5　Momentum Probability Distribution

A free particle with momentum $\vec p$ and energy $E\,(=p^2/2m)$:

$$
\psi_{\vec p}(\vec r,t)=e^{-i(Et-\vec p\cdot\vec r)/\hbar} .
$$

**Superposition principle:** $\Psi(\vec r,t)$ can be written as

$$
\Psi(\vec r,t)=\int_{\infty}\Phi(\vec p,t)\sqrt{\frac{1}{(2\pi\hbar)^3}}\,e^{i\vec p\cdot\vec r/\hbar}\,d^3p,
$$

$$
\Phi(\vec p,t)=\int_{\infty}\Psi(\vec r,t)\sqrt{\frac{1}{(2\pi\hbar)^3}}\,e^{-i\vec p\cdot\vec r/\hbar}\,d^3r .
$$

Here $\Phi(\vec p,t)$ is the momentum probability amplitude; the two formulas are just a Fourier Transform: $x$-Space $\leftrightarrow$ $k$-Space; $x$-Space $\leftrightarrow$ $p$-Space, $k=\dfrac{2\pi}{\lambda}=\dfrac{2\pi}{h/p}=\dfrac{p}{\hbar}$.

**One-dimensional case**

$$
\psi(x,t)=\frac{1}{\sqrt{2\pi\hbar}}\int_{\infty}\Phi(p,t)\,e^{ipx/\hbar}\,dp,\qquad
   \Phi(p,t)=\frac{1}{\sqrt{2\pi\hbar}}\int_{\infty}\psi(x,t)\,e^{-ipx/\hbar}\,dx,
$$

$$
\int_{\infty}\Phi^*(p,t)\Phi(p,t)\,dp=\int_{\infty}\psi^*(x,t)\psi(x,t)\,dx=1 .
$$

This is the Parseval relation.

The statistical interpretation of the wave function should also include: $|\Phi(\vec p,t)|^2$ is the particle's **momentum probability density**.

![Figure 1](/posts/quantum-mechanics-note-1/fig_1.png)

*Labels: 衍射屏 = diffraction screen, 位置） = position), 衍射图样 = diffraction pattern, 反映动量密度分布） = reflects the momentum density distribution).*

### 2.1.6　The Uncertainty Relation

**Uncertainty relation**:

$$
\Delta x\cdot\Delta p\geqslant\hbar/2 .
$$

### 2.1.7　Mean Values of Observables and the Operator Representation of Observables

For a normalized, time-independent wave function $\psi(\vec r)$:

$$
\bar x=\int_{\infty}|\psi(\vec r)|^2x\,d^3r,\qquad \bar{\vec r}=\int_{\infty}\vec r\,|\psi(\vec r)|^2d^3r=\int_{\infty}\psi^*(\vec r)\,\vec r\,\psi(\vec r)\,d^3r .
$$

The mean value of the potential energy $V(\vec r)$:

$$
\bar V=\int_{\infty}\psi^*(\vec r)V(\vec r)\psi(\vec r)\,d^3r .
$$

To find the mean momentum:

$$
\bar{\vec p}\neq\int_{\infty}|\psi(\vec r)|^2\,\vec p(\vec r)\,d^3r\qquad\text{(there is no such correspondence }\vec p(\vec r)\text{)}.
$$

We can use $\phi(\vec p)$: $\displaystyle\bar{\vec p}=\int_{\infty}\phi^*(\vec p)\,\vec p\,\phi(\vec p)\,d^3p$. To use $\psi(\vec r)$ instead, note that

$$
\phi(\vec p)=\int_{\infty}\psi(\vec r)\frac{1}{(2\pi\hbar)^{3/2}}e^{-i\vec p\cdot\vec r/\hbar}\,d^3r ,
$$

then

$$
\begin{aligned}
\bar{\vec p}&=\int_{\infty}\phi^*(\vec p)\,\vec p\,\phi(\vec p)\,d^3p
=\int_{\infty}\Big[\int_{\infty}\psi(\vec r)\frac{1}{(2\pi\hbar)^{3/2}}e^{-i\vec p\cdot\vec r/\hbar}d^3r\Big]^*\vec p\,\phi(\vec p)\,d^3p\\
&=\int_{\infty}\int_{\infty}\psi^*(\vec r)\frac{1}{(2\pi\hbar)^{3/2}}e^{i\vec p\cdot\vec r/\hbar}d^3r\;\vec p\,\phi(\vec p)\,d^3p\\
&=\int_{\infty}\psi^*(\vec r)\Big(\int_{\infty}\frac{1}{(2\pi\hbar)^{3/2}}\phi(\vec p)\,\big(e^{i\vec p\cdot\vec r/\hbar}\,\vec p\big)\,d^3p\Big)d^3r\\
&=\int_{\infty}\psi^*(\vec r)\Big(\int_{\infty}\frac{1}{(2\pi\hbar)^{3/2}}\phi(\vec p)\,(-i\hbar\nabla)e^{i\vec p\cdot\vec r/\hbar}\,d^3p\Big)d^3r\\
&=\int_{\infty}\psi^*(\vec r)\,(-i\hbar\nabla)\Big(\int_{\infty}\frac{1}{(2\pi\hbar)^{3/2}}\phi(\vec p)\,e^{i\vec p\cdot\vec r/\hbar}\,d^3p\Big)d^3r\\
&=\int_{\infty}d^3r\,\psi^*(\vec r)(-i\hbar\nabla)\psi(\vec r) .
\end{aligned}
$$

In the integral over $\vec p$ on the third line, $\vec r$ is merely a parameter; $e^{i\vec p\cdot\vec r/\hbar}\vec p=(-i\hbar\nabla)e^{i\vec p\cdot\vec r/\hbar}$, and the gradient with respect to $\vec r$ can be interchanged with $\int(\text{over }\vec p)$. The bracket on the second-to-last line is just $\psi(\vec r)$.

Now we no longer need $\phi(\vec p)$: we can compute directly with $\psi(\vec r)$ (the wave function in coordinates). then

> **[Momentum operator]**
> 
> $$\hat{\vec p}=-i\hbar\nabla,\qquad \bar{\vec p}=\int\psi^*(\vec r)\,\hat{\vec p}\,\psi(\vec r)\,d^3r .$$
>

The mean momentum is related to the gradient of $\psi(\vec r)$. The de Broglie relation $\Rightarrow$ momentum is proportional to the inverse wavelength; then the larger the gradient of $\psi(\vec r)$, the shorter the wavelength $\Rightarrow$ the larger $\vec p$.

**Generalization:** $T=\dfrac{\vec p^{\,2}}{2m}$, then the kinetic-energy operator is

$$
\hat T=\frac{\hat{\vec p}^{\,2}}{2m}=-\frac{\hbar^2}{2m}\nabla^2,\qquad \bar T=\int_{\infty}\psi^*(\vec r)\,\hat T\,\psi(\vec r)\,d^3r .
$$

Angular-momentum operator: $\vec l=\vec r\times\vec p$,

$$
\hat{\vec l}=\vec r\times\hat{\vec p}=-i\hbar\,\vec r\times\nabla=-i\hbar\begin{vmatrix}\vec i&x&\dfrac{\partial}{\partial x}\\[4pt] \vec j&y&\dfrac{\partial}{\partial y}\\[4pt] \vec k&z&\dfrac{\partial}{\partial z}\end{vmatrix},
\qquad \bar{\vec l}=\int_{\infty}\psi^*(\vec r)\,\hat{\vec l}\,\psi(\vec r)\,d^3r .
$$

then for an arbitrary observable operator $\hat A$ and a normalized wave function $\psi(\vec r)$:

> **[Mean value of an observable]**
> 
> $$\bar A=\int\psi^*(\vec r)\,\hat A\,\psi(\vec r)\,d^3r=(\psi,\hat A\psi) .$$
>

### 2.1.8　Requirements on the Wave Function

$\Psi(\vec r,t)$ should be single-valued, finite and continuous everywhere. This comes from the Schrödinger Equation.

1. **Single-valuedness**: the wave function is single-valued with respect to the dynamical variables. Dynamical variables are those the Schrödinger equation differentiates with respect to, e.g. $\vec r$.
2. Starting only from the statistical interpretation of the wave function, divergence (spikes) at certain isolated points in 3D space is not excluded. But the Schrödinger-equation potentials that lead to such divergences are usually extremely singular and are normally not considered.
3. **Continuity**: the Schrödinger equation is a second-order differential equation, which requires $\Psi(\vec r,t)$ and its first derivative to be continuous. In practice $\Rightarrow$ the first derivative may jump.

## 2.2　The Schrödinger Equation

### 2.2.1　Introducing the Schrödinger Equation

\(1\) Properties:

- It must be linear $\longrightarrow$ the superposition principle;

- it should involve the intrinsic properties of the particle (charge, mass, spin), and should not contain state parameters (energy, momentum, angular momentum), because it must yield all possible states of the particle.

**de Broglie relation:** a particle with $E,\vec p$ $\Rightarrow$ $\Psi(\vec r,t)$ is a monochromatic plane wave,

$$
\Psi(\vec r,t)\sim e^{i(\vec k\cdot\vec r-\omega t)}=e^{i(\vec p\cdot\vec r-Et)/\hbar} .
$$

then

$$
i\hbar\frac{\partial\Psi}{\partial t}=E\Psi\quad\text{(partial derivative w.r.t. }t\text{)},\qquad -i\hbar\nabla\Psi=\vec p\,\Psi\quad\text{(partial derivative w.r.t. }\vec r\text{)}.
$$

But this is not the fundamental equation: the state parameters $E$ and $\vec p$ appear.

then using $E=\dfrac{\vec p^{\,2}}{2m}$, then

$$
i\hbar\frac{\partial\Psi}{\partial t}=(-i\hbar\nabla)^2\frac{1}{2m}\Psi=-\frac{\hbar^2}{2m}\nabla^2\Psi .
$$

This can be viewed as the substitution in the classical relation

$$
E\to i\hbar\frac{\partial}{\partial t},\qquad \vec p\to-i\hbar\nabla,\qquad E=\frac{\vec p^{\,2}}{2m}\ \text{acting on }\Psi .
$$

And since $\Psi(\vec r,t)$ can be linearly superposed, then the linear superposition of plane waves

$$
\Psi(\vec r,t)=\sqrt{\frac{1}{(2\pi\hbar)^3}}\int_{\infty}\varphi(\vec p)\,e^{-i(Et-\vec p\cdot\vec r)/\hbar}\,d^3p
$$

also satisfies it.

From this we generalize to motion in an external potential $V(\vec r)$:

$$
E\to i\hbar\frac{\partial}{\partial t},\qquad \vec p\to-i\hbar\nabla,\qquad E=\frac{\vec p^{\,2}}{2m}+V(\vec r)\ \text{acting on }\Psi .
$$

then

> **[Schrödinger equation for a single particle in an external potential (1926)]**
> 
> $$i\hbar\frac{\partial\Psi}{\partial t}=\Big[-\frac{\hbar^2}{2m}\nabla^2+V(\vec r)\Big]\Psi$$
>

The Schrödinger equation is the fundamental law of quantum mechanics: in essence it is a postulate or axiom, and its correctness rests on experimental tests.

### 2.2.2　Conservation of Probability

The probability density $\rho(\vec r,t)=\Psi^*(\vec r,t)\Psi(\vec r,t)$,

$$
\frac{\partial\rho}{\partial t}=\Psi^*\frac{\partial\Psi}{\partial t}+\frac{\partial\Psi^*}{\partial t}\Psi .
$$

From the Schrödinger equation

$$
i\hbar\frac{\partial\Psi}{\partial t}=-\frac{\hbar^2}{2m}\nabla^2\Psi+V\Psi\quad\Rightarrow\quad\frac{\partial\Psi}{\partial t}=\frac{i\hbar}{2m}\nabla^2\Psi+\frac{1}{i\hbar}V\Psi,
$$

taking the complex conjugate ($V=V^*$) $\Rightarrow$

$$
\frac{\partial\Psi^*}{\partial t}=-\frac{i\hbar}{2m}\nabla^2\Psi^*-\frac{1}{i\hbar}V\Psi^* .
$$

Substituting into $\dfrac{\partial\rho}{\partial t}=\Psi^*\dfrac{\partial\Psi}{\partial t}+\dfrac{\partial\Psi^*}{\partial t}\Psi$:

$$
\begin{aligned}
\frac{\partial\rho}{\partial t}&=\frac{i\hbar}{2m}\Psi^*\nabla^2\Psi+\frac{1}{i\hbar}\Psi^*V\Psi-\frac{i\hbar}{2m}\Psi\nabla^2\Psi^*-\frac{1}{i\hbar}\Psi V\Psi^*\\
&=\frac{i\hbar}{2m}\big(\Psi^*\nabla^2\Psi-\Psi\nabla^2\Psi^*\big)
=\frac{i\hbar}{2m}\nabla\cdot\big(\Psi^*\nabla\Psi-\Psi\nabla\Psi^*\big),
\end{aligned}
$$

$$
\begin{aligned}
\nabla\cdot(\Psi^*\nabla\Psi-\Psi\nabla\Psi^*)&=(\nabla\Psi^*)\cdot(\nabla\Psi)+\Psi^*(\nabla\cdot\nabla\Psi)-(\nabla\Psi)\cdot(\nabla\Psi^*)-\Psi(\nabla\cdot\nabla\Psi^*)\\
&=\Psi^*\nabla^2\Psi-\Psi\nabla^2\Psi^* .
\end{aligned}
$$

Define

> **[Conservation of probability]**
> 
> $$\vec J=-\frac{i\hbar}{2m}\big(\Psi^*\nabla\Psi-\Psi\nabla\Psi^*\big),\qquad \frac{\partial\rho}{\partial t}+\nabla\cdot\vec J=0 .$$
>

then $\vec J$ is the **probability current density**:

$$
\int_V\frac{\partial\rho}{\partial t}d^3r=-\int_V(\nabla\cdot\vec J)\,d^3r=-\oint_S\vec J\cdot d\vec S .
$$

if $\varphi$ is a scalar field and $\vec F$ a vector field, then $\nabla\cdot(\varphi\vec F)=\varphi\nabla\cdot\vec F+\vec F\cdot\nabla\varphi$.

*Proof.* $\varphi\vec F=(\varphi F_x,\varphi F_y,\varphi F_z)$,

$$
\begin{aligned}
\nabla\cdot(\varphi\vec F)&=\frac{\partial}{\partial x}(\varphi F_x)+\frac{\partial}{\partial y}(\varphi F_y)+\frac{\partial}{\partial z}(\varphi F_z)
=\varphi\Big(\frac{\partial F_x}{\partial x}+\frac{\partial F_y}{\partial y}+\frac{\partial F_z}{\partial z}\Big)
+\frac{\partial\varphi}{\partial x}F_x+\frac{\partial\varphi}{\partial y}F_y+\frac{\partial\varphi}{\partial z}F_z\\
&=\varphi\nabla\cdot\vec F+\vec F\cdot\nabla\varphi .
\end{aligned}
$$

$\square$

**Elementary field theory (vector calculus)**

$$
\nabla\times(\varphi\vec F)=\varphi\nabla\times\vec F+\nabla\varphi\times\vec F,\qquad
   \nabla\cdot(\vec F_1\times\vec F_2)=(\nabla\times\vec F_1)\cdot\vec F_2-(\nabla\times\vec F_2)\cdot\vec F_1 .
$$

*Proof.*

$$
\begin{aligned}
\nabla\times(\varphi\vec F)&=\begin{vmatrix}\vec i&\partial_x&\varphi F_x\\ \vec j&\partial_y&\varphi F_y\\ \vec k&\partial_z&\varphi F_z\end{vmatrix}\\
&=\Big(\frac{\partial}{\partial y}(\varphi F_z)-\frac{\partial}{\partial z}(\varphi F_y),\ \frac{\partial}{\partial z}(\varphi F_x)-\frac{\partial}{\partial x}(\varphi F_z),\ \frac{\partial}{\partial x}(\varphi F_y)-\frac{\partial}{\partial y}(\varphi F_x)\Big),
\end{aligned}
$$

$$
\frac{\partial}{\partial y}(\varphi F_z)-\frac{\partial}{\partial z}(\varphi F_y)=\Big(\frac{\partial\varphi}{\partial y}F_z-\frac{\partial\varphi}{\partial z}F_y\Big)+\varphi\Big(\frac{\partial F_z}{\partial y}-\frac{\partial F_y}{\partial z}\Big)
=(\nabla\varphi\times\vec F)_x+\varphi(\nabla\times\vec F)_x ,
$$

from which it follows easily that $\nabla\times(\varphi\vec F)=\nabla\varphi\times\vec F+\varphi(\nabla\times\vec F)$. $\square$

Only the $x$ component of the curl is written out above; the other components follow in the same way.

The Schrödinger equation guarantees conservation of probability over all space $\Rightarrow$ conservation of particle number.

Take the de Broglie wave as an example, $\Psi=Ae^{-i(Et-\vec p\cdot\vec r)/\hbar}$:

$$
\vec J=-\frac{i\hbar}{2m}\big(\Psi^*\nabla\Psi-\Psi\nabla\Psi^*\big)
=-\frac{i\hbar}{2m}\Big(|A|^2\frac{i\vec p}{\hbar}+|A|^2\frac{i\vec p}{\hbar}\Big)
=|A|^2\frac{\vec p}{m}=|\Psi|^2\frac{\vec p}{m}=\rho\vec v,
$$

completely analogous to the classical current density. With $\hat{\vec p}=-i\hbar\nabla$, then

$$
\vec J=\frac{1}{2m}\big(\psi^*\hat{\vec p}\psi-\psi\hat{\vec p}\psi^*\big) .
$$

### 2.2.3　The Initial-Value Problem

The Schrödinger equation is first order in $t$. Take a free particle as an example:

$$
\Psi(\vec r,t)=\sqrt{\frac{1}{(2\pi\hbar)^3}}\int_{\infty}\varphi(\vec p)\,e^{-i(Et-\vec p\cdot\vec r)/\hbar}\,d^3p .
$$

Initial value:

$$
\Psi(\vec r,0)=\sqrt{\frac{1}{(2\pi\hbar)^3}}\int_{\infty}\varphi(\vec p)\,e^{i\vec p\cdot\vec r/\hbar}\,d^3p ,
$$

inverse transform:

$$
\varphi(\vec p)=\sqrt{\frac{1}{(2\pi\hbar)^3}}\int_{\infty}\Psi(\vec r,0)\,e^{-i\vec p\cdot\vec r/\hbar}\,d^3r .
$$

then $\varphi(\vec p)$ is completely determined by the initial state $\Psi(\vec r,0)$ (since the particle is free, $\varphi(\vec p)$ does not change in time):

$$
\begin{aligned}
\Psi(\vec r,t)&=\sqrt{\frac{1}{(2\pi\hbar)^3}}\int_{\infty}\varphi(\vec p)\,e^{-i(Et-\vec p\cdot\vec r)/\hbar}\,d^3p\\
&=\frac{1}{(2\pi\hbar)^3}\iint_{\infty}\Psi(\vec r\,{}',0)\,e^{-i[Et-\vec p\cdot(\vec r-\vec r\,{}')]/\hbar}\,d^3r'\,d^3p .
\end{aligned}
$$

Integrating over $d^3r'\,d^3p$, the result is a function of ….

Generalizing to an initial time $t'$, then $0\to t'$, $t\to t-t'$:

$$
\Psi(\vec r,t)=\frac{1}{(2\pi\hbar)^3}\iint_{\infty}\Psi(\vec r\,{}',t')\,e^{-i[E(t-t')-\vec p\cdot(\vec r-\vec r\,{}')]/\hbar}\,d^3r'\,d^3p ,
$$

which can be written as $\Psi(\vec r,t)=\int d^3r'\,G(\vec r,t;\vec r\,{}',t')\Psi(\vec r\,{}',t')$, where

$$
G(\vec r,t;\vec r\,{}',t')=\frac{1}{(2\pi\hbar)^3}\int_{\infty}e^{-i[E(t-t')-\vec p\cdot(\vec r-\vec r\,{}')]/\hbar}\,d^3p
=\Big(-i\frac{m}{2\pi\hbar(t-t')}\Big)^{3/2}\exp\Big[i\frac{m}{2\hbar}\frac{(\vec r-\vec r\,{}')^2}{t-t'}\Big] .
$$

The integral involved:

$$
\begin{aligned}
&\int_{\infty}e^{-i\big[\frac{\vec p^{\,2}}{2m}(t-t')-\vec p\cdot(\vec r-\vec r\,{}')\big]/\hbar}\,d^3p\\
&=\int_{\infty}e^{-\frac{i}{2m\hbar}(t-t')\Big(\vec p^{\,2}-2\vec p\cdot\frac{m(\vec r-\vec r\,{}')}{t-t'}+m^2\frac{(\vec r-\vec r\,{}')^2}{(t-t')^2}\Big)}\,
  e^{\frac{i}{2}\frac{m}{\hbar}\frac{(\vec r-\vec r\,{}')^2}{t-t'}}\,d^3p\\
&=\Big[\int_{\infty}e^{-\Big[\big(i\frac{t-t'}{2m\hbar}\big)^{1/2}\big(\vec p-m\frac{\vec r-\vec r\,{}'}{t-t'}\big)\Big]^2}d^3p\,\Big(i\frac{t-t'}{2m\hbar}\Big)^{3/2}\Big]
  \frac{e^{\frac{im}{2\hbar}\frac{(\vec r-\vec r\,{}')^2}{t-t'}}}{\big(i\frac{t-t'}{2m\hbar}\big)^{3/2}}\\
&=\pi^{3/2}\frac{e^{\frac{im}{2\hbar}\frac{(\vec r-\vec r\,{}')^2}{t-t'}}}{\big(i\frac{t-t'}{2m\hbar}\big)^{3/2}}
=\frac{1}{\big(i\frac{t-t'}{2\pi m\hbar}\big)^{3/2}}\exp\Big[i\frac{m}{2\hbar}\frac{(\vec r-\vec r\,{}')^2}{t-t'}\Big] .
\end{aligned}
$$

then

$$
\begin{aligned}
G(\vec r,t;\vec r\,{}',t')&=\frac{1}{(2\pi\hbar)^3}\cdot\frac{1}{\big(i\frac{t-t'}{2\pi m\hbar}\big)^{3/2}}\exp\Big[i\frac{m}{2\hbar}\frac{(\vec r-\vec r\,{}')^2}{t-t'}\Big]
=\Big(\frac{m}{i\,2\pi\hbar(t-t')}\Big)^{3/2}\exp\Big[i\frac{m}{2\hbar}\frac{(\vec r-\vec r\,{}')^2}{t-t'}\Big]\\
&=\Big(-i\frac{m}{2\pi\hbar(t-t')}\Big)^{3/2}\exp\Big[i\frac{m}{2\hbar}\frac{(\vec r-\vec r\,{}')^2}{t-t'}\Big] .
\end{aligned}
$$

The final result agrees with the one above.

**Physical meaning:** for a particle that at the initial time $t'$ sits at the point $\vec r_0\,{}'$, $\Psi(\vec r\,{}',t')=\delta(\vec r\,{}'-\vec r_0\,{}')$,

$$
\begin{aligned}
\Psi(\vec r,t)&=\int d^3r'\,G(\vec r,t;\vec r\,{}',t')\,\Psi(\vec r\,{}',t')
=\int d^3r'\,G(\vec r,t;\vec r\,{}',t')\,\delta(\vec r\,{}'-\vec r_0\,{}')
=G(\vec r,t;\vec r_0\,{}',t') .
\end{aligned}
$$

then for this particle, $G(\vec r,t;\vec r_0\,{}',t')$ is the probability amplitude of finding it at $\vec r$ at time $t$: the particle has propagated from $(\vec r_0\,{}',t')$ to $(\vec r,t)$.

So for a particle whose initial distribution is $\Psi(\vec r\,{}',t')$, the probability amplitude of finding it at $\vec r$ at time $t$ is the superposition of the waves propagating to $\vec r,t$ from every point in space:

> **[Propagator]**
> 
> $$\Psi(\vec r,t)=\int_{\infty}d^3r'\,G(\vec r,t;\vec r\,{}',t')\,\Psi(\vec r\,{}',t')$$
>
> (Huygens' principle for waves; mathematically, the propagator is called the Green's function.) Important in quantum field theory!
>

In the formula above, the integral runs only over the distribution at the initial time $t'$.

In fact, a single $G$ is the wave function of a free particle (a point mass) (a plane matter wave from a definite position), and it satisfies the free-particle Schrödinger equation.

### 2.2.4　The Stationary Schrödinger Equation, the Energy Eigenvalue Equation

if $V(\vec r)$ does not depend on $t$, particular solutions of the Schrödinger equation can be found by separation of variables, i.e. set $\Psi(\vec r,t)=f(t)\psi(\vec r)$. then

$$
i\hbar\frac{\partial}{\partial t}\Psi=\Big(-\frac{\hbar^2}{2m}\nabla^2+V(\vec r)\Big)\Psi ,
$$

then

$$
i\hbar\frac{df}{dt}\psi(\vec r)=-\frac{\hbar^2}{2m}f(t)\nabla^2\psi(\vec r)+V(\vec r)f(t)\psi(\vec r),
$$

then

$$
i\hbar\frac{df/dt}{f(t)}\psi(\vec r)=-\frac{\hbar^2}{2m}\nabla^2\psi(\vec r)+V(\vec r)\psi(\vec r) .
$$

The RHS does not depend on $t$, then

$$
i\hbar\frac{df/dt}{f(t)}=\text{const}=E
$$

$\Rightarrow$ using the same letter for this constant and for the energy $E$ is meaningful. That is,

$$
E\psi=\Big(-\frac{\hbar^2}{2m}\nabla^2+V\Big)\psi,\qquad \frac{df}{f}=-i\frac{E}{\hbar}dt\ \Rightarrow\ f\sim e^{-iEt/\hbar}
$$

(recall: $\psi(\vec r,t)$ multiplied by $e^{i\delta}$ represents the same probability distribution). Rewrite as

$$
E\psi_E=\Big(-\frac{\hbar^2}{2m}\nabla^2+V\Big)\psi_E,\qquad \psi_E\text{ means }\psi_E\text{ belongs to }E,
$$

then

$$
\Psi(\vec r,t)=e^{-iEt/\hbar}\psi_E(\vec r)\qquad\text{(stationary-state wave function)}.
$$

Observe: the operator in $E\psi_E=\Big(-\dfrac{\hbar^2}{2m}\nabla^2+V\Big)\psi_E$ is, in the classical sense, $\dfrac{\hat{\vec p}^{\,2}}{2m}+\hat V$. Introduce the Hamilton operator

$$
\hat H=\frac{\hat{\vec p}^{\,2}}{2m}+\hat V=\hat T+\hat V ,
$$

then $\hat H$ (operator) $\psi_E=E$ (constant) $\psi_E$ (by analogy with eigenvalues and eigenvectors).

> **[Energy eigenvalue equation]**
> 
> $$\hat H\psi_E=E\psi_E$$
>
> is the **eigen-equation** of $\hat H$; $E$ is the **eigenvalue**; $\psi_E$ is the **eigenfunction** belonging to the eigenvalue $E$. $\hat H\psi_E=E\psi_E$ is called the **energy eigenvalue equation**.
>

In a stationary state, i.e. $\Psi(\vec r,t)=e^{-iEt/\hbar}\psi_E(\vec r)$, the physical properties do not change in time.

The time-independent Schrödinger equation is the **energy eigenvalue equation**.

### 2.2.5　Nonstationary States, the General Solution of the Schrödinger Equation

(Requires $V(\vec r)$ to be time-independent.) The stationary-state wave function $\Psi(\vec r,t)=\psi_E(\vec r)e^{-iEt/\hbar}$ is a particular solution.

Linearity $\Rightarrow$ $\Psi(\vec r,t)=\sum_Ec_E\psi_E(\vec r)e^{-iEt/\hbar}$ is also a solution of the Schrödinger equation. This solution

$$
\Psi(\vec r,t)=\sum_Ec_E\psi_E(\vec r)e^{-iEt/\hbar}
$$

is a **nonstationary state**. $c_E$, seen from $\Psi(\vec r,t)=\sum_Ec_E\psi_E(\vec r)e^{-iEt/\hbar}$, is the weight of $\psi_E(\vec r)$.

**The physical meaning of $c_E$**

$$
\bar E=\int_{\infty}\Psi^*\hat H\Psi\,d^3r,\qquad \Psi(\vec r,t)=\sum_Ec_E\psi_E(\vec r)e^{-iEt/\hbar} .
$$

For different $E$, the $\psi_E$ are orthogonal ($\hat H$ presumably has some symmetric-matrix-like property). then

$$
\begin{aligned}
\bar E&=\sum_{E,E'}c_{E'}^*c_E\int d^3r\,\psi_{E'}^*(\vec r,t)\,\hat H\,\psi_E(\vec r,t)
=\sum_{E,E'}c_{E'}^*c_E\int d^3r\,\psi_{E'}^*(\vec r,t)\,E\,\psi_E(\vec r,t)\\
&=\sum_{E,E'}c_{E'}^*c_E\,E\,\delta_{EE'}=\sum_E|c_E|^2E .
\end{aligned}
$$

Hence $|c_E|^2$ is the probability of measuring the particle's energy to be $E$, and this probability does not change in time!

then: first find the stationary solutions $\Rightarrow$ take linear combinations $\Rightarrow$ nonstationary solutions.

### 2.2.6　The Schrödinger Equation for a General System

In the canonical (Hamiltonian) form of classical mechanics, the physical character of a system is completely described by its Hamiltonian, which also completely determines its dynamics.

Quantum mechanics is similar: the Hamilton operator $\hat H$. The time-dependent Schrödinger equation of the system $\Rightarrow$

$$
i\hbar\frac{\partial\Psi}{\partial t}=\hat H\Psi .
$$

if $\hat H$ does not depend explicitly on time, then there are separable stationary solutions $\Psi=e^{-iEt/\hbar}\psi$, $\hat H\psi=E\psi$.

**Many-particle systems**

$$
\hat H=\sum_{i=1}^N(\hat T_i+U_i)+V=\sum_{i=1}^N\Big[-\frac{\hbar^2}{2m_i}\nabla_i^2+U_i(\vec r_i)\Big]+V(\vec r_1,\cdots,\vec r_N),
$$

$\hat T_i$: kinetic energy; $U_i$: potential energy; $V$: interaction energy; $\nabla_i^2$: the Laplace operator in the coordinates of the $i$-th particle.

### 2.2.7　Representations in Quantum Mechanics

Description of quantum states $\Rightarrow$ wave function $\Psi(\vec r,t)$ $\overset{\text{F-T}}{\underset{\text{Inv. F-T}}{\rightleftharpoons}}$ $\Phi(\vec p,t)$:

$$
\Phi(\vec p,t)=\int_{\infty}\Psi(\vec r,t)\,\frac{1}{(2\pi\hbar)^{3/2}}e^{-i\vec p\cdot\vec r/\hbar}\,d^3r,\qquad
   \text{}\frac{1}{(2\pi\hbar)^{3/2}}e^{-i\vec p\cdot\vec r/\hbar}\text{: momentum eigenfunction}.
$$

$\Psi(\vec r,t)$ and $\Phi(\vec p,t)$ are equally qualified to describe the state of the particle:

- describing by $\Psi(\vec r,t)$ $\Rightarrow$ the "**coordinate representation**" of quantum mechanics;

- describing by $\Phi(\vec p,t)$ $\Rightarrow$ the "**momentum representation**" of quantum mechanics.

For a nonstationary state $\Psi(\vec r,t)=\sum_Ec_E\psi_E(\vec r)e^{-iEt/\hbar}$, if all $\{\psi_E\}$ have been solved for, then the job of characterizing the state is done by $\{c_E\}$; this is called the "**energy representation**", and $c_E$ is the wave function in the "energy representation". $\{c_E\}$ is also called the state vector.

### 2.2.8　Superposition of Quantum States, Measurement and Wave-Function Collapse

Superposition of waves $\Rightarrow$ superposition of quantum states.

The quantum state described by $\psi(\vec r)$ $=$ a superposition of plane waves with definite momentum $\vec p$. For a particle described by the wave packet $\psi(\vec r)$, measuring its momentum can give various results $\vec p_1,\vec p_2,\dots$. How to understand this? As a **superposition of quantum states**.

For measuring an observable $A$: $\psi_i$ is an eigenstate of $A$, $a_i$ an eigenvalue of $A$, and $a_i$ the measurement result.

$$
\psi=c_1\psi_1+c_2\psi_2:\quad \text{can yield }a_1,a_2;\ c_1,c_2\text{ represent the weights}.
$$

Stationary & nonstationary states revisited: if $\psi=\psi_E$ (an eigenfunction), then the measurement result is the unique $E$, hence a stationary state; for the nonstationary state $\psi=\sum_Ec_E\psi_E$ it is the opposite.

And when the measurement result is $E$, the wave function should be the corresponding energy eigenstate $\psi_E$. Following von Neumann's view, quantum mechanics calls this the **collapse of quantum state**.

Without measurement, the state of the particle evolves in time according to the Schrödinger equation; but in a measurement, the measuring apparatus (a macroscopic object) intervenes and interacts with the measured object in a very complicated way.

## Chapter 3　Particles in One-Dimensional Potentials

### 3.1　General Analysis of One-Dimensional Motion

The one-dimensional stationary Schrödinger equation:

$$
\frac{d^2\psi}{dx^2}+\frac{2m}{\hbar^2}\big(E-V(x)\big)\psi=0 .
$$

$E>V$: **classically allowed region**; $E< V$: **classically forbidden region**.

$$
\frac{1}{\psi}\frac{d^2\psi}{dx^2}=-\frac{2m}{\hbar^2}\big(E-V(x)\big) .
$$

- $E>V$, classically allowed: then $\psi$ and $\psi''$ have opposite signs (the curve bends toward the $x$ axis);

- $E< V$, classically forbidden: $\psi$ and $\psi''$ have the same sign (the curve bends away from the $x$ axis).

![Figure 2](/posts/quantum-mechanics-note-1/fig_2.png)

*Labels: 与 = and, 反号 = opposite signs, 同号 = same sign.*

> **[Wronski theorem]**
>
> if $V(x)$ has no singularity on $x\in(-\infty,\infty)$ and $\psi_1$, $\psi_2$ are both eigenfunctions belonging to the energy $E$, then
> 
> $$\Delta\equiv\begin{vmatrix}\psi_1&\psi_2\\ \psi_1'&\psi_2'\end{vmatrix}=\psi_1\psi_2'-\psi_1'\psi_2=\text{const},\qquad \psi'=\frac{d\psi}{dx}.$$
>

Different eigenstates with the same eigenvalue $\to$ linearly dependent or independent.

*Proof.*

$$
\psi_1''+\frac{2m}{\hbar^2}(E-V)\psi_1=0,\qquad \psi_2''+\frac{2m}{\hbar^2}(E-V)\psi_2=0,
$$

then

$$
\frac{\psi_1''}{\psi_2''}=\frac{\psi_1}{\psi_2},\qquad \psi_2''\psi_1-\psi_2\psi_1''=0,\qquad (\psi_1\psi_2'-\psi_1'\psi_2)'=0 .
$$

$\square$

Here $\Delta\equiv\begin{vmatrix}\psi_1&\psi_2\\ \psi_1'&\psi_2'\end{vmatrix}$ is called the **Wronskian determinant** (Wronskian): when $\Delta=0$, $\psi_1$ and $\psi_2$ are linearly dependent; when $\Delta\neq0$, $\psi_1$ and $\psi_2$ are linearly independent.

**Bound and unbound states**

**Def**: if $\psi(x)\xrightarrow{|x|\to\infty}0$, then the probability of finding the particle at infinity is $0$, then it is a **bound state**; otherwise it is an **unbound state**, also called a **scattering state**.

**Criterion**: if $V(x)$ has definite limits as $x\to\pm\infty$ (possibly in $\mathbb R\cup\{\pm\infty\}$), then

- if $E< V(+\infty)$ & $E< V(-\infty)$, then bound state;

- if $E>V(+\infty)$ or $E>V(-\infty)$, then unbound state.

**General properties of one-dimensional bound states**

\(1\) **Conjugation theorem**: if $\psi(x)$ is a solution of the stationary Schrödinger equation, then $\psi^*(x)$ is also a solution of that equation (with the same energy). Here $V(x)$ is assumed real, $V^*(x)=V(x)$; just take the complex conjugate of $\big(-\frac{\hbar^2}{2m}\nabla^2+V\big)\psi=E\psi$.

\(2\) **Reflection theorem**: if $V(x)=V(-x)$ and $\psi(x)$ is a solution of the equation, then $\psi(-x)$ is also a solution:

$$
-\frac{\hbar^2}{2m}\frac{d^2\psi(-x)}{dx^2}+V(x)\psi(-x)=\Big(-\frac{\hbar^2}{2m}\frac{d^2}{dx^2}+V(x)\Big)\psi(-x)=E\psi(-x) .
$$

**Degeneracy and degree of degeneracy**

Definition: if for a given energy $E$ there is only one linearly independent wave function, then the level is **non-degenerate**; otherwise it is called **degenerate**. The number of its linearly independent wave functions is called its **degeneracy**; for a non-degenerate level it is 1.

**Parity**

Definition: if $\psi(-x)=\psi(x)$ or $-\psi(x)$, then $\psi(x)$ has positive or negative **parity**. In higher dimensions this generalizes to $\psi(-\vec r)=\pm\psi(\vec r)$.

**Theorems on one-dimensional bound states**

> **[Non-degeneracy theorem]**
>
> A **one-dimensional bound state** is necessarily non-degenerate. (Both "one-dimensional" and "bound state" are indispensable.)

*Proof.* if $\psi_1(x)$, $\psi_2(x)$ are bound states with the same energy,

$$
\Delta\equiv\begin{vmatrix}\psi_1&\psi_2\\ \psi_1'&\psi_2'\end{vmatrix}=\text{Const}=c .
$$

Let $x\to\infty$, $\psi(x)\to0$, then $\Delta(x\to\infty)=c=0$, then $\psi_1$, $\psi_2$ are linearly dependent. $\square$

The wave function is a complex function and can be written as

$$
\psi(x)=\rho(x)e^{i\theta(x)},\qquad \rho(x)\text{: modulus function},\quad \theta(x)\text{: phase function}.
$$

> **[Thm]**
>
> For a one-dimensional bound state, $\theta(x)$ must be a constant.

From the conjugation theorem & the non-degeneracy theorem:

$$
\psi(x)=A\psi^*(x),\qquad e^{i\theta(x)}=Ae^{-i\theta(x)},\qquad \text{then }e^{i2\theta(x)}=A=\text{const}.
$$

**Corollary**: the wave function of a one-dimensional bound state can be taken real; $\theta=$ const can be chosen as $0$.

**Note**: the wave function of an unbound (scattering) state is fixed by the boundary conditions and in general does not lead to a real wave function.

> **[Parity theorem]**
>
> if $V(x)=V(-x)$, then the wave function of a one-dimensional bound state must have definite parity, i.e. $\psi(-x)=\pm\psi(x)$.

**Bound states**

![Figure 3](/posts/quantum-mechanics-note-1/fig_3.png)

*Labels: 右侧由 = the right side is fixed by, 和 = and, 此点的边界条件决定 = the boundary conditions at this point, 只有特殊的 = only special, 能实现， = can achieve this, 且物理上允许 = and are physically allowed.*

Mathematically, there is a rigorous theory (Sturm–Liouville theory) that proves the existence of discrete eigenvalues.

## 3.2　Square Wells

### 3.2.1　The One-Dimensional Infinite Square Well

$$
V(x)=\begin{cases}0, & -a< x< a\\ +\infty, & |x|>a\end{cases}
$$

Outside the well $V=+\infty$, so necessarily $\psi(x)\equiv0$ ($|x|>a$). Inside the well

$$
\frac{d^2\psi}{dx^2}+\frac{2mE}{\hbar^2}\psi(x)=0,\qquad \text{then}\quad \frac{d^2\psi}{dx^2}+k^2\psi(x)=0,\quad k=\frac{\sqrt{2mE}}{\hbar},
$$

$$
\psi(x)=A\cos kx+B\sin kx\qquad(-a< x< a),
$$

At $x=\pm a$ the two sides must be matched. Where the potential jumps by $|+\infty|$, only $\psi(x)$ needs to be continuous, not necessarily $\psi'(x)$ (for a finite step, both $\psi$ and $\psi'$ are continuous). then

$$
\psi(\pm a)=A\cos ka\pm B\sin ka=0 .
$$

1.  $B=0$, $\cos ka=0$, $A\neq0$:

$$
k=\frac{(n+\frac12)\pi}{a}=\frac{\sqrt{2mE}}{\hbar},\quad\text{then}\quad E=\frac{\hbar^2\pi^2}{2ma^2}\Big(n+\frac12\Big)^2,
$$

$$
\text{then}\quad \psi(x)=A\cos\Big(n+\frac12\Big)\frac{\pi}{a}x\quad\text{(even-parity states)};
$$

2.  $A=0$, $\sin ka=0$, $B\neq0$:

$$
k=\frac{n\pi}{a},\quad E=\frac{\hbar^2\pi^2}{2ma^2}n^2,\quad\text{then}\quad \psi(x)=B\sin\frac{n\pi x}{a}\quad\text{(odd-parity states)}.
$$

Combined:

$$
k_n=\frac{n\pi}{2a},\qquad E_n=\frac{\hbar^2\pi^2}{8ma^2}n^2,\qquad \text{then}\quad \psi_n(x)=A_n'\sin\frac{n\pi}{2a}(x+a),
$$

$A_n'$ is the normalization constant. The normalization condition

$$
\begin{aligned}
\int_{-a}^{a}|\psi_n(x)|^2dx&=A_n'^2\int_{-a}^{a}\sin^2\frac{n\pi}{2a}(x+a)\,dx=\frac12A_n'^2\int_{-a}^{a}\Big[1-\cos\frac{n\pi}{a}(x+a)\Big]dx\\
&=\frac12A_n'^2\Big[2a-\frac{a}{n\pi}\int_0^{2n\pi}\cos\Big(\frac{n\pi}{a}x'\Big)\,d\Big(\frac{n\pi}{a}x'\Big)\Big]=A_n'^2a=1,
\end{aligned}
$$

$$
A_n'=\frac{1}{\sqrt a},\qquad\text{then}\quad \psi_n(x)=\frac{1}{\sqrt a}\sin\frac{n\pi}{2a}(x+a) .
$$

**Discussion:**

1.  Quantization condition $k=n\pi/2a$, where $\hbar k=\sqrt{2mE}=p$ is the particle's momentum,

$$
2Lp=nh,\qquad L\text{ is the width of the well}.
$$

In the phase space $(x,p)$: each quantum state occupies a volume of size $h$ in phase space (this plays an important role in statistical physics).

![Figure 4](/posts/quantum-mechanics-note-1/fig_4.png)

2.  Energy quantization: $E_n\propto n^2$; the lowest energy $E_1=\dfrac{\hbar^2\pi^2}{2mL^2}$ is called the "**zero-point energy**". The nonzero zero-point energy comes from the uncertainty relation: there is no particle that is at rest & motionless.

3.  The wave functions are standing waves.

4.  The parities of the states alternate even/odd; the ground state has even parity.

5.  The wave function has $n-1$ nodes.

One can also put the well on the interval $0\sim L$, but then the parity feature is lost: $V(x)\neq V(-x)$.

### 3.2.2　The Symmetric Finite Square Well

$$
V(x)=\begin{cases}0, & |x|< a\\ V_0, & |x|>a\end{cases}
$$

![Figure 5](/posts/quantum-mechanics-note-1/fig_5.png)

For bound states $0< E< V_0$:

$$
\frac{d^2\psi}{dx^2}+\frac{2m(E-V)}{\hbar^2}\psi=0 ,
$$

then the equations are

$$
\text{(1)}\ |x|< a:\quad \frac{d^2\psi}{dx^2}+k^2\psi=0,\quad k=\frac{\sqrt{2mE}}{\hbar};
$$

$$
\text{(2)}\ |x|>a:\quad \frac{d^2\psi}{dx^2}-\beta^2\psi=0,\quad \beta=\frac{\sqrt{2m(V_0-E)}}{\hbar} .
$$

The general solution of (2) is $\psi(x)=Ce^{\beta x}+De^{-\beta x}$:

- for $x<-a$, as $x\to-\infty$, $e^{-\beta x}\to+\infty$, discard it: $D=0$;

- for $x>a$, as $x\to+\infty$, $e^{\beta x}\to+\infty$, discard it: $C'=0$.

then

$$
\psi(x)=\begin{cases}Ce^{\beta x}, & x<-a\\ A\cos kx+B\sin kx, & |x|< a\\ De^{-\beta x}, & x>a\end{cases}
$$

Now the step is finite $\Rightarrow$ at $\pm a$, $\psi$ and $\psi'$ are continuous. By the parity theorem, every state has definite parity.

**(1) Even-parity solutions**: $\psi(-x)=\psi(x)$, then $B=0$, $C=D$. At $x=a$, $\psi$ and $\psi'$ are continuous, or equivalently $(\ln\psi(x))'=\dfrac{\psi'(x)}{\psi(x)}$ is continuous:

$$
(\ln A\cos kx)'\Big|_{x=a^-}=\big(\ln(Ce^{-\beta x})\big)'\Big|_{x=a^+},
$$

then $-k\tan ka=-\beta$, i.e.

$$
k\tan ka=\beta,\qquad k=\frac{\sqrt{2mE}}{\hbar},\quad \beta=\frac{\sqrt{2m(V_0-E)}}{\hbar} .
$$

This is a transcendental equation in $E$, from which $E$ can be solved.

**(2) Odd-parity solutions**: $A=0$, $C=-D$, giving $k\cot ka=-\beta$.

**Graphical method**: let $\xi=ka$, $\eta=\beta a$ ($\xi,\eta$ dimensionless), then $\xi,\eta$ satisfy

$$
\eta=\xi\tan\xi\ \ \text{(even parity)}\quad\text{or}\quad \eta=-\xi\cot\xi\ \ \text{(odd parity)},\qquad \eta^2+\xi^2=k^2a^2+\beta^2a^2=\frac{2mV_0a^2}{\hbar^2} .
$$

Find the intersections of $\{\eta=\xi\tan\xi,\ \eta=-\xi\cot\xi\}$ with $\{\eta^2+\xi^2=2mV_0a^2/\hbar^2\}$, namely $\xi_1,\xi_2,\xi_3$, then

$$
E_n=\frac{\hbar^2}{2m}k_n^2=\frac{\hbar^2}{2ma^2}\xi_n^2 .
$$

![Figure 6](/posts/quantum-mechanics-note-1/fig_6.png)

**Discussion:**

1.  The parities of the levels alternate even/odd; the lowest level has even parity.

2.  $0<\xi_1<\frac{\pi}{2}<\xi_2<\pi<\cdots$, so every level lies somewhat lower than the corresponding level of the infinite well. $V_0\to\infty$: intersections $\to$ asymptotes, $\xi_n\to\frac{n\pi}{2}$, approaching the infinite well.

3.  No matter how small $V_0$ and $a$ are, there is at least one bound state. (Can be generalized to …; applies only to one-dimensional motion.)

4.  In a given well, the number of levels is $\geqslant\sqrt{8mV_0a^2/\hbar^2\pi^2}$, and is the integer closest to that value.

5.  The ground-state wave function has no nodes; level $+1$, nodes $+1$.

---

## Part 2. The delta Potential, Quantum Tunneling

😳I've started life at "Stay-at-Home University"; the couch potato is still a couch potato, and, ruled by guilt, I'm forcing myself to keep studying quantum mechanics. I learned some and forgot most of it; this time there's also some review and a pile of tedious calculations🤢. Meanwhile I continue with solving the Schrödinger equation in one dimension and the quantum behavior for some special potentials. The series-solution method for the Hermite equation is also important, and even I, with my shaky math-physics background, could follow it..🤪 Here I'm posting my study notes again, as a record😐 Experts are also welcome to drop by and give pointers (a.k.a. show off)🤨

Also, dear readers, feel free to give a like👍 to encourage this study-hating "Hua-Qing University dropout"😣

## 3.3　$\delta$ Function Potential Well

### 3.3.1　General Properties

The $\delta$ function can be regarded as the limit of a continuous function with a parameter:

$$
\lim_{\alpha\to\infty}\frac{\alpha}{\sqrt\pi}e^{-\alpha^2x^2}=\delta(x) .
$$

Similar limits include

$$
\lim_{k\to+\infty}\frac{\sin kx}{\pi x}=\delta(x),\qquad \lim_{k\to+\infty}\frac{\sin^2kx}{\pi kx^2}=\delta(x) .
$$

$$
\delta(x)=\frac{d\varepsilon(x)}{dx},\qquad \varepsilon(x)\text{ is the unit step function}:\ \varepsilon(x)=\begin{cases}0, & x<0\\ 1, & x>0\end{cases}
$$

$$
\delta\big(f(x)\big)=\sum_i\frac{\delta(x-x_i)}{|f'(x_i)|},
$$

where $\{x_i\}$ are the simple real roots of $f(x)=0$ and $f'(x)$ is the first derivative.

$$
\int_{\infty}f(x)\delta'(x-a)\,dx=-f'(a),\qquad \int_{\infty}f(x)\delta^{(n)}(x-a)\,dx=(-1)^nf^{(n)}(a),
$$

$$
\int_{-\infty}^{+\infty}e^{ikx}dx=\lim_{M\to+\infty}\int_{-M}^{M}e^{ikx}dx=2\lim_{M\to\infty}\frac{\sin kM}{k}=2\pi\delta(k) .
$$

The last formula uses the limit of $\sin kx/\pi x$ above.

### 3.3.2　Bound State of the One-Dimensional $\delta$ Function Well

$$
V(x)=-\gamma\delta(x),\qquad \gamma\text{: well strength}.
$$

$E$ takes values $E<0$.

![Figure 7](/posts/quantum-mechanics-note-1/fig_7.png)

Since at $x=0$ the potential $V$ has an infinite jump, $\psi'(0)$ is discontinuous. The stationary Schrödinger equation:

$$
\frac{d^2\psi}{dx^2}+\frac{2m}{\hbar^2}\big(E+\gamma\delta(x)\big)\psi=0 .
$$

(1) **Boundary condition**: integrate over $-\varepsilon< x<\varepsilon$ ($\varepsilon\to0^+$),

$$
\begin{aligned}
&\lim_{\varepsilon\to0^+}\int_{-\varepsilon}^{\varepsilon}\Big(\frac{d^2\psi}{dx^2}+\frac{2m}{\hbar^2}\big(E+\gamma\delta(x)\big)\psi\Big)dx\\
&=\psi'(0^+)-\psi'(0^-)+\int_{-\varepsilon}^{\varepsilon}\frac{2m\gamma}{\hbar^2}\psi\,\delta(x)\,dx
=\psi'(0^+)-\psi'(0^-)+\frac{2m\gamma}{\hbar^2}\psi(0)=0 ,
\end{aligned}
$$

(the integral of the $E\psi$ term $\to0$). That is,

> **[Jump condition at the $\delta$ well]**
> 
> $$\psi'(0^+)-\psi'(0^-)=-\frac{2m\gamma}{\hbar^2}\psi(0)$$
>

\(2\) **Region $x\neq0$**:

$$
\frac{d^2\psi}{dx^2}-\beta^2\psi=0,\qquad \beta=\frac{\sqrt{2m|E|}}{\hbar} .
$$

For the even-parity state

$$
\psi(x)=\begin{cases}Ce^{\beta x}, & x<0\\ Ce^{-\beta x}, & x>0\end{cases}
$$

![Figure 8](/posts/quantum-mechanics-note-1/fig_8.png)

Substituting into the boundary condition $\psi'(0^+)-\psi'(0^-)=-\dfrac{2m\gamma}{\hbar^2}\psi(0)$:

$$
-2C\beta=-\frac{2m\gamma}{\hbar^2}C\quad\Rightarrow\quad\beta=\frac{m\gamma}{\hbar^2} .
$$

So the energy eigenvalue is

$$
E=-\frac{\hbar^2\beta^2}{2m}=-\frac{m\gamma^2}{2\hbar^2} .
$$

Normalization of the wave function:

$$
\int_{-\infty}^{+\infty}|\psi|^2dx=2\int_0^{+\infty}|C|^2e^{-2\beta x}dx=\frac{|C|^2}{\beta}=1,\qquad\text{then}\quad C=\sqrt\beta .
$$

Introduce the characteristic length of the $\delta$ potential (representing the range of influence of the $\delta$ potential)

$$
L=\frac{1}{\beta}=\frac{\hbar^2}{m\gamma},
$$

![Figure 9](/posts/quantum-mechanics-note-1/fig_9.png)

$$
V(x)=-\frac{\hbar^2}{mL}\delta(x) .
$$

The Schrödinger equation becomes

$$
\frac{d^2\psi}{dx^2}+\Big[\frac{2mE}{\hbar^2}+\frac{2}{L}\delta(x)\Big]\psi=0,
$$

the wave function is $\psi(x)=\dfrac{1}{\sqrt L}e^{-|x|/L}$, and the energy eigenvalue $E=-\dfrac{\hbar^2}{2mL^2}$.

It is easy to show that an odd-parity state cannot satisfy the jump condition at $x=0$ on $\psi'(x)$, so there is only one bound state, of even parity.

### 3.3.3　Relation Between the $\delta$ Well and the Square Well

The $\delta$ well can be regarded as a limit of the square well:

$$
V(x)=\begin{cases}-V_0\ (V_0>0), & |x|<\varepsilon\\ 0, & |x|>\varepsilon\end{cases}
$$

![Figure 10](/posts/quantum-mechanics-note-1/fig_10.png)

$\varepsilon\to0$, $V_0\to+\infty$, $2\varepsilon V_0\to\gamma$. then

$$
\psi'(0^+)-\psi'(0^-)=-\frac{2m}{\hbar^2}(2\varepsilon V_0)\psi(0)=-\frac{2m\gamma}{\hbar^2}\psi(0),
$$

which is exactly the condition the $\delta$ well imposes on the wave function. The $\delta$ well is an idealized approximation of a short-range interaction.

### 3.3.4　Reflection and Transmission at a Square Barrier

$$
V(x)=\begin{cases}V_0, & 0< x< a\\ 0, & \text{otherwise}\end{cases}
$$

![Figure 11](/posts/quantum-mechanics-note-1/fig_11.png)

First consider $E< V_0$.

\(1\) **Outside the barrier** (classically allowed region) $x<0$ or $x>a$: the energy eigenvalue equation

$$
\frac{d^2}{dx^2}\psi+\frac{2mE}{\hbar^2}\psi=0 ,
$$

two linearly independent solutions can be taken as $\psi(x)\sim e^{\pm ikx}$, $k=\dfrac{\sqrt{2mE}}{\hbar}$, and the level is doubly degenerate.

The solution is fixed by the incidence boundary condition: if the particle comes in from the left, there are incident and reflected waves in $x<0$, and only a transmitted wave in $x>a$:

$$
\psi(x)=\begin{cases}e^{ikx}+Re^{-ikx}, & x<0\\ Se^{ikx}, & x>a\end{cases}
$$

Here $R$ and $S$ are to be determined.

Here the incident amplitude is arbitrarily set to $1$. From $\vec J=-\dfrac{i\hbar}{2m}(\Psi^*\nabla\Psi-\Psi\nabla\Psi^*)$:

$$
\text{incident current density}\quad j_i=\frac{\hbar}{i2m}\Big(e^{-ikx}\frac{\partial}{\partial x}e^{ikx}-e^{ikx}\frac{\partial}{\partial x}e^{-ikx}\Big)=\frac{\hbar k}{m}=v,
$$

$$
\text{reflected current density}\quad j_r=|R|^2v,\qquad \text{transmitted current density}\quad j_t=|S|^2v,
$$

$$
\text{reflection coefficient}=j_r/j_i=|R|^2,\qquad \text{transmission coefficient}=j_t/j_i=|S|^2 .
$$

\(2\) **Inside the barrier** (classically forbidden region) $0< x< a$:

$$
\frac{d^2}{dx^2}\psi-(V_0-E)\frac{2m}{\hbar^2}\psi=0,\qquad \beta=\frac{\sqrt{2m(V_0-E)}}{\hbar},
$$

the general solution can be taken as $\psi(x)=Ae^{\beta x}+Be^{-\beta x}$ ($0< x< a$). From continuity of $\psi$ and $\psi'$:

$$
x=0\ \Rightarrow\ 1+R=A+B,\qquad ik(1-R)=\beta(A-B),
$$

then

$$
A=\frac12\Big[\Big(1+\frac{ik}{\beta}\Big)+R\Big(1-\frac{ik}{\beta}\Big)\Big],\qquad B=\frac12\Big[\Big(1-\frac{ik}{\beta}\Big)+R\Big(1+\frac{ik}{\beta}\Big)\Big];
$$

$$
x=a\ \Rightarrow\ Ae^{\beta a}+Be^{-\beta a}=Se^{ika},\qquad \beta Ae^{\beta a}-\beta Be^{-\beta a}=ikSe^{ika},
$$

then

$$
A=\frac S2\Big(1+\frac{ik}{\beta}\Big)e^{ika-\beta a},\qquad B=\frac S2\Big(1-\frac{ik}{\beta}\Big)e^{ika+\beta a} .
$$

then

$$
\begin{aligned}
A&=\frac12\Big[\Big(1+\frac{ik}{\beta}\Big)+R\Big(1-\frac{ik}{\beta}\Big)\Big]=\frac S2\Big(1+\frac{ik}{\beta}\Big)e^{ika-\beta a},\\
B&=\frac12\Big[\Big(1-\frac{ik}{\beta}\Big)+R\Big(1+\frac{ik}{\beta}\Big)\Big]=\frac S2\Big(1-\frac{ik}{\beta}\Big)e^{ika+\beta a} .
\end{aligned}
$$

Eliminating $R$:

$$
R=\big(Se^{ika+\beta a}-1\big)\frac{1-ik/\beta}{1+ik/\beta}=\big(Se^{ika-\beta a}-1\big)\frac{1+ik/\beta}{1-ik/\beta}
\quad\Rightarrow\quad \frac{Se^{ika-\beta a}-1}{Se^{ika+\beta a}-1}=\Big(\frac{1-ik/\beta}{1+ik/\beta}\Big)^2,
$$

which gives

$$
Se^{ika}=\frac{-2ik/\beta}{\big[1-(k/\beta)^2\big]\operatorname{sh}\beta a-2i(k/\beta)\operatorname{ch}\beta a} .
$$

then

$$
\begin{aligned}
T=|S|^2&=\frac{4k^2\beta^2}{(k^2-\beta^2)^2\operatorname{sh}^2\beta a+4k^2\beta^2\operatorname{ch}^2\beta a}
=\frac{4k^2\beta^2}{(k^2+\beta^2)^2\operatorname{sh}^2\beta a+4k^2\beta^2}\\
&=\Big[1+\frac{(k^2+\beta^2)^2}{4k^2\beta^2}\operatorname{sh}^2\beta a\Big]^{-1}
=\Bigg[1+\frac{\operatorname{sh}^2\beta a}{\frac{4E}{V_0}\big(1-\frac{E}{V_0}\big)}\Bigg]^{-1} .
\end{aligned}
$$

The reflection coefficient follows:

$$
{}|R|^2=\frac{(k^2+\beta^2)^2\operatorname{sh}^2\beta a}{(k^2+\beta^2)^2\operatorname{sh}^2\beta a+4k^2\beta^2},
$$

and

$$
{}|R|^2+|S|^2=1 .
$$

Here $|R|^2$ is the probability of being reflected and $|S|^2$ the probability of passing through the barrier.

> **[Tunnel effect]**
>
> For $E< V_0$, $|S|^2>0$; this is called the **tunnel effect**: a manifestation of the wave nature of particles.

When $\beta a\gg1$, $\operatorname{sh}\beta a\approx\frac12e^{\beta a}\gg1$,

$$
\begin{aligned}
T=|S|^2&=\Bigg[1+\frac{\operatorname{sh}^2\beta a}{\frac{4E}{V_0}\big(1-\frac{E}{V_0}\big)}\Bigg]^{-1}
\approx\Bigg(\frac{e^{2\beta a}}{\frac{16E(V_0-E)}{V_0^2}}\Bigg)^{-1}=\frac{16E(V_0-E)}{V_0^2}\exp(-2\beta a)\\
&=\frac{16E(V_0-E)}{V_0^2}\exp\Big[-\frac{2a}{\hbar}\sqrt{2m(V_0-E)}\Big] .
\end{aligned}
$$

$T$ depends sensitively on $m$, $a$ and $(V_0-E)$. Under macroscopic conditions $T$ is extremely small, so barrier penetration is hard to observe. This explains $\alpha$ decay.

For $E>V_0$, $\beta\to ik'$, $k'=\dfrac{\sqrt{2m(E-V_0)}}{\hbar}$, then $\operatorname{sh}\beta a\to i\sin k'a$, $\operatorname{ch}\beta a\to\cos k'a$,

$$
T=\frac{4k^2\beta^2}{(k^2+\beta^2)^2\operatorname{sh}^2\beta a+4k^2\beta^2}=\frac{4k^2k'^2}{(k^2-k'^2)^2\sin^2k'a+4k^2k'^2}
=\Big[1+\frac14\Big(\frac{k}{k'}-\frac{k'}{k}\Big)^2\sin^2k'a\Big]^{-1} .
$$

### 3.3.5　Reflection, Transmission and Resonance at a Square Well

For a square well the theory above still applies, but with $V_0\to-V_0$, i.e. $k'$ should be replaced by

$$
k'=\sqrt{2m(E+V_0)}/\hbar>k=\sqrt{2mE}/\hbar .
$$

Let's derive it once more:

![Figure 12](/posts/quantum-mechanics-note-1/fig_12.png)

\(1\) $x<0$, $x>a$: the stationary Schrödinger equation

$$
\frac{d^2}{dx^2}\psi+\frac{2mE}{\hbar^2}\psi=0,\qquad k=\frac{\sqrt{2mE}}{\hbar},
$$

gives eigenstate wave functions $\psi\sim e^{\pm ikx}$, and the level is doubly degenerate. Incidence from the left: incident wave $e^{ikx}$, reflected wave $Re^{-ikx}$, transmitted wave $Se^{ikx}$,

$$
\psi(x)=\begin{cases}e^{ikx}+Re^{-ikx}, & x<0\\ Se^{ikx}, & x>a\end{cases}
$$

(2) $x\in(0,a)$:

$$
\frac{d^2}{dx^2}\psi-\frac{2m(V_0-E)}{\hbar^2}\psi=0,\qquad \beta=\frac{\sqrt{2m(V_0-E)}}{\hbar} .
$$

$$
\psi=Ce^{\beta x}+De^{-\beta x}\qquad(0< x< a).
$$

$\psi$ and $\psi'$ continuous:

$$
x=0:\quad 1+R=C+D,\quad \frac{ik}{\beta}(1-R)=C-D\quad\Rightarrow
$$

$$
C=\frac12\Big[\Big(1+i\frac k\beta\Big)+R\Big(1-i\frac k\beta\Big)\Big],\quad D=\frac12\Big[\Big(1-i\frac k\beta\Big)+R\Big(1+i\frac k\beta\Big)\Big];
$$

$$
x=a:\quad Se^{ika}=Ce^{\beta a}+De^{-\beta a},\quad \frac{ik}{\beta}Se^{ika}=Ce^{\beta a}-De^{-\beta a}\quad\Rightarrow
$$

$$
C=\frac S2\Big(1+i\frac k\beta\Big)e^{ika-\beta a},\quad D=\frac S2\Big(1-i\frac k\beta\Big)e^{ika+\beta a} .
$$

$$
\Big(1+i\frac k\beta\Big)+R\Big(1-i\frac k\beta\Big)=S\Big(1+i\frac k\beta\Big)e^{ika-\beta a},\qquad
   \Big(1-i\frac k\beta\Big)+R\Big(1+i\frac k\beta\Big)=S\Big(1-i\frac k\beta\Big)e^{ika+\beta a},
$$

$$
\frac{1+i\frac k\beta}{1-i\frac k\beta}\big(Se^{ika-\beta a}-1\big)=\frac{1-i\frac k\beta}{1+i\frac k\beta}\big(Se^{ika+\beta a}-1\big),
$$

$$
\begin{gathered}
\frac{Se^{ika}e^{-\beta a}-1}{Se^{ika}e^{\beta a}-1}=\Big(\frac{1-ik/\beta}{1+ik/\beta}\Big)^2,\qquad
Se^{ika}e^{-\beta a}-1=\Big(\frac{1-ik/\beta}{1+ik/\beta}\Big)^2\big(Se^{ika}e^{\beta a}-1\big),\\
Se^{ika}e^{-\beta a}\Big(1+i\frac k\beta\Big)^2-\Big(1+i\frac k\beta\Big)^2=Se^{ika}e^{\beta a}\Big(1-i\frac k\beta\Big)^2-\Big(1-i\frac k\beta\Big)^2,\\
Se^{ika}\Big[e^{\beta a}\Big(1-i\frac k\beta\Big)^2-e^{-\beta a}\Big(1+i\frac k\beta\Big)^2\Big]=\Big(1-i\frac k\beta\Big)^2-\Big(1+i\frac k\beta\Big)^2,\\
Se^{ika}\Big[\Big(1-\frac{k^2}{\beta^2}\Big)\big(e^{\beta a}-e^{-\beta a}\big)-2i\frac k\beta\big(e^{\beta a}+e^{-\beta a}\big)\Big]=-4i\frac k\beta,\\
Se^{ika}\Big[2\Big(1-\frac{k^2}{\beta^2}\Big)\operatorname{sh}\beta a-4i\frac k\beta\operatorname{ch}\beta a\Big]=-4i\frac k\beta,
\end{gathered}
$$

$$
Se^{ika}=\frac{-2i\frac k\beta}{\big(1-\frac{k^2}{\beta^2}\big)\operatorname{sh}\beta a-2i\frac k\beta\operatorname{ch}\beta a} .
$$

This agrees with the result on the previous page.

**Transmission coefficient**

$$
\begin{aligned}
T=|S|^2&=\frac{-2i\frac k\beta}{\big(1-\frac{k^2}{\beta^2}\big)\operatorname{sh}\beta a-2i\frac k\beta\operatorname{ch}\beta a}\cdot
\frac{2i\frac k\beta}{\big(1-\frac{k^2}{\beta^2}\big)\operatorname{sh}\beta a+2i\frac k\beta\operatorname{ch}\beta a}\\
&=\frac{4k^2/\beta^2}{\big(1-\frac{k^2}{\beta^2}\big)^2\operatorname{sh}^2\beta a+4\frac{k^2}{\beta^2}\operatorname{ch}^2\beta a}\\
&=\frac{4k^2\beta^2}{(k^2-\beta^2)^2\operatorname{sh}^2\beta a+4k^2\beta^2\operatorname{ch}^2\beta a}
\\
&=\frac{4k^2\beta^2}{(k^2-\beta^2)^2\operatorname{sh}^2\beta a+4k^2\beta^2(\operatorname{sh}^2\beta a+1)}
=\frac{4k^2\beta^2}{(k^2+\beta^2)^2\operatorname{sh}^2\beta a+4k^2\beta^2}\\
&=\frac{1}{1+\frac{(k^2+\beta^2)^2}{4k^2\beta^2}\operatorname{sh}^2\beta a}\qquad\Big(k=\frac{\sqrt{2mE}}{\hbar},\ \beta=\frac{\sqrt{2m(V_0-E)}}{\hbar}\Big)\\
&=\Bigg(1+\frac{(2mV_0/\hbar^2)^2}{4\frac{2mE}{\hbar^2}\frac{2m(V_0-E)}{\hbar^2}}\operatorname{sh}^2\beta a\Bigg)^{-1}
=\Bigg[1+\frac{\operatorname{sh}^2\beta a}{4\frac{E}{V_0}\big(1-\frac{E}{V_0}\big)}\Bigg]^{-1} .
\end{aligned}
$$

The result on the last line is the same as on the previous page.

Reflection coefficient:

$$
R=\frac{1-i\frac k\beta}{1+i\frac k\beta}\big(Se^{ika+\beta a}-1\big),
$$

$$
\begin{aligned}
{}|R|^2&=\big(Se^{ika}e^{\beta a}-1\big)\big(S^*e^{-ika}e^{\beta a}-1\big)
=|S|^2e^{2\beta a}-e^{\beta a}\big(Se^{ika}+S^*e^{-ika}\big)+1\\
&=\frac{4k^2\beta^2e^{2\beta a}}{(k^2+\beta^2)^2\operatorname{sh}^2\beta a+4k^2\beta^2}\\
&\quad-e^{\beta a}\Big[\frac{2ik\beta}{(\beta^2-k^2)\operatorname{sh}\beta a+2ik\beta\operatorname{ch}\beta a}+\frac{-2ik\beta}{(\beta^2-k^2)\operatorname{sh}\beta a-2ik\beta\operatorname{ch}\beta a}\Big]+1\\
&=\frac{4k^2\beta^2e^{2\beta a}}{(k^2+\beta^2)^2\operatorname{sh}^2\beta a+4k^2\beta^2}
-e^{\beta a}\frac{1}{(k^2+\beta^2)^2\operatorname{sh}^2\beta a+4k^2\beta^2}\\
&\qquad\cdot\Big(2ik\beta\big((\beta^2-k^2)\operatorname{sh}\beta a-2ik\beta\operatorname{ch}\beta a\big)-2ik\beta\big((\beta^2-k^2)\operatorname{sh}\beta a+2ik\beta\operatorname{ch}\beta a\big)\Big)+1\\
&=\frac{4k^2\beta^2e^{2\beta a}}{(k^2+\beta^2)^2\operatorname{sh}^2\beta a+4k^2\beta^2}-e^{\beta a}\frac{8k^2\beta^2\operatorname{ch}\beta a}{(k^2+\beta^2)^2\operatorname{sh}^2\beta a+4k^2\beta^2}+1\\
&=\frac{4k^2\beta^2e^{2\beta a}-4k^2\beta^2e^{\beta a}(e^{\beta a}+e^{-\beta a})+4k^2\beta^2+(k^2+\beta^2)^2\operatorname{sh}^2\beta a}{(k^2+\beta^2)^2\operatorname{sh}^2\beta a+4k^2\beta^2}\\
&=\frac{(k^2+\beta^2)^2\operatorname{sh}^2\beta a}{(k^2+\beta^2)^2\operatorname{sh}^2\beta a+4k^2\beta^2} .
\end{aligned}
$$

Hence $|S|^2+|R|^2=1$.

When $E>V_0$, $k'=\dfrac{\sqrt{2m(E-V_0)}}{\hbar}$, $\beta\to ik'$, $\operatorname{sh}(ik'a)=i\sin k'a$, $\operatorname{ch}(ik'a)=\cos k'a$, then

$$
T=\frac{4k^2\beta^2}{(k^2+\beta^2)^2\operatorname{sh}^2\beta a+4k^2\beta^2}=\frac{4k^2k'^2}{(k^2-k'^2)^2\sin^2k'a+4k^2k'^2}
=\Big[1+\frac14\Big(\frac{k}{k'}-\frac{k'}{k}\Big)^2\sin^2k'a\Big]^{-1} .
$$

For a square well, replace $V_0\to-V_0$ ($V_0>0$), i.e.

$$
k'=\frac{\sqrt{2m(E+V_0)}}{\hbar}\geqslant k=\frac{\sqrt{2mE}}{\hbar} .
$$

![Figure 13](/posts/quantum-mechanics-note-1/fig_13.png)

Then

$$
T=\Big[1+\frac14\Big(\frac{k}{k'}-\frac{k'}{k}\Big)^2\sin^2k'a\Big]^{-1}
=\Bigg[1+\frac{\sin^2k'a}{4\frac{k^2k'^2}{(k^2-k'^2)^2}}\Bigg]^{-1}
=\Bigg[1+\frac{\sin^2k'a}{4\frac{E}{V_0}\big(1+\frac{E}{V_0}\big)}\Bigg]^{-1} .
$$

when $V_0=0$, $T=1$; for $V_0\neq0$ there is still some reflection, unlike the classical case.

![Figure 14](/posts/quantum-mechanics-note-1/fig_14.png)

When $E\ll V_0$, $T$ is very small; only when the incident particle has a suitable energy, $\sin k'a=0$, do we get $T=1$.

> **[Resonant transmission]**
>
> This phenomenon is called **resonant transmission**:
> 
> $$k'a=n\pi\quad(n=1,2,\cdots),\qquad\text{or equivalently}\quad 2a=n\lambda' .$$
>

After the incident particle enters the well, it is reflected and transmitted at both walls. if the energy is suitable, $n\lambda'=2a$ (the wavelength inside the well fits), then after each reflection at the walls the transmitted waves all have the same phase, so they superpose coherently. And when $k'a=(n+\frac12)\pi$, the reflection is strongest.

Energies at resonance:

$$
\frac{\sqrt{2m(E_n+V_0)}}{\hbar}a=n\pi,\qquad E_n=-V_0+\frac{n^2\pi^2\hbar^2}{2ma^2},
$$

$-V_0$ is a constant; $\frac{n^2\pi^2\hbar^2}{2ma^2}$ is the level formula of the infinite square well.

![Figure 15](/posts/quantum-mechanics-note-1/fig_15.png)

*Labels: 无限深方势阱 = infinite square well, 有限深方势阱 = finite square well, 非束缚态， = unbound states, 但出现共振透射 = but resonant transmission occurs, 量子数较小， = for small quantum numbers, 形成束缚态 = bound states form.*

## 3.4　The One-Dimensional Harmonic Oscillator

Find the energy eigenvalues and eigenfunctions of the harmonic oscillator from the Schrödinger energy eigenvalue equation.

$$
V(x)=\frac12Kx^2,\qquad K\text{: characterizes the strength of the harmonic force};\qquad \omega=\sqrt{K/m}\text{ is the natural frequency of the classical oscillator}.
$$

The energy eigenvalue equation ($\big(-\frac{\hbar^2}{2m}\nabla^2+V\big)\psi=\hat H\psi=E\psi$):

$$
\Big[-\frac{\hbar^2}{2m}\frac{d^2}{dx^2}+\frac12m\omega^2x^2\Big]\psi=E\psi .
$$

The ideal harmonic-oscillator potential is an infinitely deep well, so only bound states exist.

Introduce the dimensionless parameters

$$
\xi=\alpha x,\qquad \alpha=\sqrt{m\omega/\hbar},\qquad \lambda=\frac{E}{\frac12\hbar\omega},
$$

which give

$$
\frac{2}{\hbar\omega}E\psi+\frac{d^2\psi}{d\big(\sqrt{\frac{m\omega}{\hbar}}x\big)^2}-\Big(\sqrt{\frac{m\omega}{\hbar}}x\Big)^2\psi=0
\quad\Rightarrow\quad (\lambda-\xi^2)\psi+\frac{d^2\psi}{d\xi^2}=0 .
$$

Finite $\xi$ are ordinary points of the differential equation, while $\xi=\pm\infty$ are irregular singular points.

First discuss the asymptotic behavior as $\xi\to\pm\infty$: for $\xi\to\pm\infty$ we have

$$
\frac{d^2\psi}{d\xi^2}-\xi^2\psi=0,\qquad\text{then}\quad \psi\sim e^{\pm\xi^2/2} .
$$

But $\psi\sim e^{\xi^2/2}$ does not satisfy the **bound-state boundary condition**, so discard it. Let us take the solution of $\dfrac{d^2\psi}{d\xi^2}+(\lambda-\xi^2)\psi=0$ to be

$$
\psi=u(\xi)e^{-\xi^2/2},
$$

then

$$
\frac{d\psi}{d\xi}=\Big(\frac{du}{d\xi}-\xi u(\xi)\Big)e^{-\xi^2/2},\qquad
   \frac{d^2\psi}{d\xi^2}=\Big[\frac{d^2u}{d\xi^2}-u(\xi)-\xi\frac{du}{d\xi}-\xi\Big(\frac{du}{d\xi}-\xi u(\xi)\Big)\Big]e^{-\xi^2/2},
$$

then

> **[Hermite equation]**
> 
> $$\frac{d^2u}{d\xi^2}-2\xi\frac{du}{d\xi}+(\lambda-1)u=0$$
>

$\xi=0$ is an ordinary point of the equation, so it can be solved by a power-series expansion in the neighborhood of $\xi=0$ ($|\xi|<\infty$).

**\* Hermite polynomials**

The Hermite equation $u''-2zu'+(\lambda-1)u=0$. Series solution: for $|z|<\infty$ set $u(z)=\sum_{k=0}^{\infty}c_kz^k$, then

$$
\begin{aligned}
&\sum_{k=0}^{\infty}k(k-1)c_kz^{k-2}-2\sum_{k=0}^{\infty}kc_kz^k+(\lambda-1)\sum_{k=0}^{\infty}c_kz^k=0\\
\Rightarrow\ &\sum_{k=0}^{\infty}(k+2)(k+1)c_{k+2}z^k-\sum_{k=0}^{\infty}2kc_kz^k+\sum_{k=0}^{\infty}(\lambda-1)c_kz^k\\
=\ &\sum_{k=0}^{\infty}\big[(k+2)(k+1)c_{k+2}-2kc_k+(\lambda-1)c_k\big]z^k=0,
\end{aligned}
$$

then

$$
c_{k+2}=\frac{2k-(\lambda-1)}{(k+2)(k+1)}c_k,\qquad k=0,1,2,\cdots
$$

Hence the even-power coefficients can be expressed through $c_0$, and the odd-power coefficients through $c_1$.

Taking $c_0$ and $c_1$ as two arbitrary constants gives two linearly independent solutions

$$
\begin{cases}u_1(z)=c_0+c_2z^2+c_4z^4+\cdots\\ u_2(z)=c_1z+c_3z^3+c_5z^5+\cdots\end{cases}
$$

For finite $z$ both converge ($\because c_k\sim\frac{1}{k!}$) (radius of convergence $R=+\infty$).

Consider the asymptotic behavior as $z\to\infty$: $k\to\infty$, $\dfrac{c_{k+2}}{c_k}\sim\dfrac2k$.

- For $k=2m$, $\dfrac{c_{2m+2}}{c_{2m}}\sim\dfrac1m$; the Taylor expansion of $e^{z^2}$ at $z=0$ is $e^{z^2}=\sum_{m=0}^{\infty}\dfrac{z^{2m}}{m!}$ (compare: the ratio of adjacent terms is the same). So as $|z|\to\infty$, $u_1(z)\propto e^{z^2}$.

- Likewise, for $k=2m+1$, $\dfrac{c_{2m+3}}{c_{2m+1}}\sim\dfrac1m$, $ze^{z^2}=\sum_{m=0}^{\infty}\dfrac{z^{2m+1}}{m!}$, so as $|z|\to\infty$, $u_2(z)\propto ze^{z^2}$.

The solution is $\psi=u(\xi)e^{-\xi^2/2}$, and we find that substituting either $u_1$ or $u_2$ diverges at $\xi=\pm\infty$. So we require that **at least one of the two infinite-series solutions $u_1$, $u_2$ terminates as a polynomial** (so that taking that solution gives convergence).

For termination, given $c_{k+2}=\dfrac{2k-(\lambda-1)}{(k+1)(k+2)}c_k$, set $2n=\lambda-1$; then the series terminates:

$$
\begin{cases}n\text{ even}\ \to\ u_1\text{ terminates (}u_2\text{ is still an infinite series)}\\ n\text{ odd}\ \to\ u_2\text{ terminates (}u_1\text{ is still an infinite series)}\end{cases}
$$

As long as $2n=\lambda-1$, $n=0,1,2,\cdots$, there is always a polynomial solution, terminating at $n$.

By convention the leading coefficient of the polynomial is $c_n=2^n$:

$$
c_n=2^n=\frac{2(n-2)-2n}{n(n-1)}c_{n-2}=-\frac{4\cdot1}{n(n-1)}c_{n-2},
$$

$$
c_{n-2}=\frac{2(n-4)-2n}{(n-2)(n-3)}c_{n-4}=-\frac{4\cdot2}{(n-2)(n-3)}c_{n-4},\qquad\cdots
$$

Thus

$$
c_n=2^n,\quad c_{n-2}=-n(n-1)\frac{2^{n-2}}{1!},\quad c_{n-4}=(-1)^2n(n-1)(n-2)(n-3)\frac{2^{n-4}}{2!},\quad\cdots,
$$

$$
c_{n-2k}=(-1)^k\frac{n!}{(n-2k)!\,k!}2^{n-2k},\qquad 0\leqslant k\leqslant\Big[\frac n2\Big] .
$$

> **[Hermite polynomials]**
> 
> $$H_n(z)=\sum_{k=0}^{[n/2]}(-1)^k\frac{n!}{(n-2k)!\,k!}(2z)^{n-2k}$$
> 
> $$=(2z)^n-n(n-1)(2z)^{n-2}+\cdots+(-1)^{[n/2]}\frac{n!}{[\frac n2]!}(2z)^{n-2[n/2]}$$
>
> (The factor $(n-2[\frac n2])!$ omitted from the denominator of the last term is $0!$ or $1!$ here.)
>

This is the Hermite polynomial whose highest-order term is of degree $n$.

**Properties:** $H_n(-z)=(-1)^nH_n(z)$,

$$
\begin{aligned}
H_0(z)&=1, & H_1(z)&=2z, & H_2(z)&=4z^2-2,\\
H_3(z)&=8z^3-12z, & H_4(z)&=16z^4-48z^2+12, & H_5(z)&=32z^5-160z^3+120z,\quad\cdots
\end{aligned}
$$

where $H_5$ is checked directly with the $c_{n-2k}$ formula above.

One can show that the **generating function** of the Hermite polynomials (similar to a probability generating function) is

> **[Generating function]**
> 
> $$e^{-s^2+2zs}=\sum_{n=0}^{\infty}\frac{H_n(z)}{n!}s^n,\qquad \frac{\partial^n}{\partial s^n}\Big|_{s=0}e^{-s^2+2xs}=H_n(x) .$$
>

$$
\begin{gathered}
e^{-s^2+2xs}\Big|_{s=0}=1=H_0(x),\qquad
\frac{\partial}{\partial s}\Big|_{s=0}e^{-s^2+2xs}=(-2s+2x)e^{-s^2+2xs}\Big|_{s=0}=2x=H_1(x),\\
\frac{\partial^2}{\partial s^2}\Big|_{s=0}e^{-s^2+2xs}=\big[(-2s+2x)^2+(-2)\big]e^{-s^2+2xs}\Big|_{s=0}=4x^2-2=H_2(x),\qquad\cdots
\end{gathered}
$$

From this one can prove the **orthonormality** of the Hermite polynomials:

$$
\int_{-\infty}^{+\infty}H_m(x)H_n(x)\,e^{-x^2}dx=\sqrt\pi\,2^n\,n!\,\delta_{mn} .
$$

**Recurrence relations:**

$$
H_{n+1}(x)-2xH_n(x)+2nH_{n-1}(x)=0,\qquad H_n'(x)=2nH_{n-1}(x) .
$$

\* For $\dfrac{d^2}{d\xi^2}\psi+(\lambda-\xi^2)\psi=0$, $\psi=u(\xi)e^{-\xi^2/2}$, $u(\xi)$ satisfies the Hermite equation

$$
\frac{d^2}{d\xi^2}u-2\xi\frac{d}{d\xi}u+(\lambda-1)u=0 .
$$

In summary, the condition for a (bound-state) solution is $\lambda-1=2n$, $n=0,1,2,\cdots$

$$
\lambda=2n+1=\frac{E}{\frac12\hbar\omega},
$$

so the energy of the oscillator is restricted:

> **[Energy eigenvalues of the harmonic oscillator]**
> 
> $$E_n=\Big(n+\frac12\Big)\hbar\omega,\qquad n=0,1,2,\cdots$$
>

Using the orthogonality formula

$$
\int_{-\infty}^{+\infty}H_m(\xi)H_n(\xi)e^{-\xi^2}d\xi=\sqrt\pi\,2^n\,n!\,\delta_{mn},
$$

one can show that the **orthonormal** (real) energy eigenfunctions of the oscillator are

$$
\psi_n(x)=A_nu(\xi)e^{-\xi^2/2}=A_ne^{-\frac{\alpha^2x^2}{2}}H_n(\alpha x) .
$$

Normalization:

$$
\int_{-\infty}^{+\infty}\psi_n^2(x)\,dx=A_n^2\frac1\alpha\int_{-\infty}^{+\infty}H_n^2(\xi)e^{-\xi^2}d\xi=\frac{A_n^2}{\alpha}\sqrt\pi\cdot2^n\cdot n!=1,
$$

then

$$
A_n=\sqrt{\frac{\alpha}{\sqrt\pi\cdot2^n\cdot n!}},\qquad \int_{-\infty}^{+\infty}\psi_m(x)\psi_n(x)\,dx=\delta_{mn} .
$$

We have:

$$
\begin{aligned}
\psi_0(x)&=\frac{\sqrt\alpha}{\pi^{1/4}}e^{-\frac{\alpha^2x^2}{2}},\\
\psi_1(x)&=\sqrt{\frac{\alpha}{2\sqrt\pi}}\cdot2\alpha x\cdot e^{-\frac{\alpha^2x^2}{2}}=\frac{\sqrt{2\alpha}}{\pi^{1/4}}\alpha x\,e^{-\frac{\alpha^2x^2}{2}},\\
\psi_2(x)&=\sqrt{\frac{\alpha}{8\sqrt\pi}}\cdot(4\alpha^2x^2-2)e^{-\frac{\alpha^2x^2}{2}}=\frac{1}{\pi^{1/4}}\sqrt{\frac\alpha2}(2\alpha^2x^2-1)e^{-\frac{\alpha^2x^2}{2}},\\
\psi_3(x)&=\sqrt{\frac{\alpha}{48\sqrt\pi}}(8\alpha^3x^3-12\alpha x)e^{-\frac{\alpha^2x^2}{2}}=\frac{1}{\pi^{1/4}}\sqrt{\frac\alpha3}\,\alpha x(2\alpha^2x^2-3)e^{-\frac{\alpha^2x^2}{2}},\\
\psi_4(x)&=\sqrt{\frac{\alpha}{384\sqrt\pi}}(16\alpha^4x^4-48\alpha^2x^2+12)e^{-\frac{\alpha^2x^2}{2}}=\frac{1}{\pi^{1/4}}\sqrt{\frac{\alpha}{24}}(4\alpha^4x^4-12\alpha^2x^2+3)e^{-\frac{\alpha^2x^2}{2}},\\
&\ \ \cdots
\end{aligned}
$$

**Ground-state energy** $E_0=\dfrac{\hbar\omega}{2}$: the **zero-point energy**. The spatial probability distribution of the oscillator in its ground state is

$$
{}|\psi_0(x)|^2=\frac{\alpha}{\sqrt\pi}e^{-\alpha^2x^2},\qquad \alpha=\sqrt{\frac{m\omega}{\hbar}} .
$$

This is a Gaussian distribution; the probability of finding the particle is largest at the origin ($x=0$).

At $x=\dfrac1\alpha=\sqrt{\dfrac{\hbar}{m\omega}}$, $V(x)\big|_{x=1/\alpha}=E_0$, so $1/\alpha$ is the **characteristic length** of the oscillator.

The probability of being in the classically forbidden region is

$$
\frac{\int_1^{\infty}e^{-\xi^2}d\xi}{\int_0^{\infty}e^{-\xi^2}d\xi}\approx16\%,
$$

which is a quantum effect.

![Figure 16](/posts/quantum-mechanics-note-1/fig_16.png)

*Labels: 经典禁区 = classically forbidden region, 经典允许区 = classically allowed region.*

## Exercises 2

**1. Rectangular box potential**

$$
V(x,y,z)=\begin{cases}0, & 0< x< a,\ 0< y< b,\ 0< z< c\\ \infty, & \text{otherwise}\end{cases}
$$

$V=\infty$: $\psi=0$. $V=0$:

$$
-\frac{\hbar^2}{2m}\nabla^2\psi=E\psi,\qquad \nabla^2\psi=-\frac{2mE}{\hbar^2}\psi=-k^2\psi,
$$

$\psi\sim e^{\pm i\vec k\cdot\vec r}$, so

$$
\psi=A\cos(\vec k\cdot\vec r)+B\sin(\vec k\cdot\vec r),\qquad \psi=B\sin(\vec k\cdot\vec r),\quad(x,y,z)\in\partial D .
$$

$$
\begin{cases}k_x=\dfrac{m\pi}{a}\\[4pt] k_y=\dfrac{n\pi}{b}\\[4pt] k_z=\dfrac{i\pi}{c}\end{cases}\quad m,n,i=1,2,\cdots;\qquad k_x^2+k_y^2+k_z^2=k^2=\frac{2mE}{\hbar^2} .
$$

$a=b=c$:

$$
k_x=\frac{m\pi}{a},\quad k_y=\frac{n\pi}{a},\quad k_z=\frac{i\pi}{a},\qquad \sum k_i^2=\frac{\pi^2}{a^2}(m^2+n^2+i^2)=\frac{2mE}{\hbar^2} .
$$

Degeneracy:

$$
E_{n_1n_2n_3}=\frac{\pi^2\hbar^2}{2ma^2}(n_1^2+n_2^2+n_3^2) .
$$

**2.2**

$$
E_n=\frac{n^2\pi^2\hbar^2}{2ma^2},\qquad k_n=\frac{\sqrt{2mE_n}}{\hbar}=\frac{n\pi}{a},
$$

$$
\psi_n=A\sin\frac{n\pi}{a}x,\qquad \int_0^a\psi_n^2dx=\frac{A^2a}{n\pi}\int_0^{n\pi}\sin^2\theta\,d\theta=\frac{A^2a}{2},\qquad A=\sqrt{\frac2a},
$$

$$
\begin{aligned}
\bar x&=\int_0^a\psi_n^2x\,dx=\int_0^ax\frac2a\sin^2\frac{n\pi}{a}x\,dx=\frac2a\Big(\int_0^a\frac12x\,dx-\int_0^a\frac12x\cos\frac{2n\pi}{a}x\,dx\Big)\\
&=\frac a2-\Big(x\frac{a}{2n\pi}\sin\frac{2n\pi}{a}x\Big|_0^a-\int_0^a\frac{a}{2n\pi}\sin\frac{2n\pi}{a}x\,dx\Big)=\frac a2 .
\end{aligned}
$$

$$
\begin{aligned}
\overline{(x-\bar x)^2}&=\int_0^a\Big(x-\frac a2\Big)^2\frac2a\sin^2\frac{n\pi x}{a}\,dx
\\
&=\int_0^ax^2\frac2a\sin^2\frac{n\pi x}{a}dx-\int_0^a\frac2a\cdot ax\cdot\sin^2\frac{n\pi x}{a}dx+\frac{a^2}{4}\int_0^a\psi^2(x)\,dx\\
&=\frac2a\int_0^a\Big(\frac12-\frac12\cos\frac{2n\pi}{a}x\Big)x^2dx-\frac{a^2}{2}+\frac{a^2}{4}
\end{aligned}
$$

$$
\begin{aligned}
&=\frac1a\Big(\int_0^ax^2dx-\int_0^ax^2\cos\frac{2n\pi}{a}x\,dx\Big)-\frac{a^2}{4}
=\frac1a\Big(\frac13a^3-\int_0^ax^2\,d\Big(\frac{a}{2n\pi}\sin\frac{2n\pi x}{a}\Big)\Big)-\frac{a^2}{4}\\
&=\frac1a\Big[\frac13a^3-\Big(x^2\frac{a}{2n\pi}\sin\frac{2n\pi x}{a}\Big|_0^a+\int_0^a2x\frac{a}{2n\pi}\,d\Big(\frac{a}{2n\pi}\cos\frac{2n\pi x}{a}\Big)\Big)\Big]-\frac{a^2}{4}\\
&=\frac1a\Big[\frac13a^3-2x\Big(\frac{a}{2n\pi}\Big)^2\cos\frac{2n\pi x}{a}\Big|_0^a+\int_0^a2\Big(\frac{a}{2n\pi}\Big)^2\cos\frac{2n\pi x}{a}\,dx\Big]-\frac{a^2}{4}\\
&=\frac1{12}a^2-\frac1a\cdot2a\cdot\Big(\frac{a}{2n\pi}\Big)^2
=\frac{a^2}{12}-\frac{a^2}{2n^2\pi^2}=\frac{a^2}{12}\Big(1-\frac{6}{n^2\pi^2}\Big) .
\end{aligned}
$$

## 3.6　Transmission Through a $\delta$ Barrier

$$
V(x)=\gamma\delta(x)\qquad(\gamma>0)
$$

![Figure 17](/posts/quantum-mechanics-note-1/fig_17.png)

$$
\frac{d^2\psi}{dx^2}+\frac{2m}{\hbar^2}\big(E-\gamma\delta(x)\big)\psi=0 .
$$

This gives the jump condition for $\psi'$ at $x=0$ (integrate across from $0^-$ to $0^+$):

$$
\lim_{\varepsilon\to0^+}\int_{-\varepsilon}^{+\varepsilon}\Big(\frac{d^2\psi}{dx^2}+\frac{2m}{\hbar^2}\big(E-\gamma\delta(x)\big)\psi\Big)dx=0\quad\Rightarrow\quad
   \psi'(0^+)-\psi'(0^-)=\frac{2m\gamma\psi(0)}{\hbar^2} .
$$

The equation above is the jump condition at the $\delta$ barrier.

For $x\neq0$, with incidence from the left:

$$
\psi(x)=\begin{cases}e^{ikx}+Re^{-ikx}, & x<0\\ Se^{ikx}, & x>0\end{cases}
$$

$$
x=0:\quad 1+R=S\ \ \text{(}\Leftarrow\psi\text{ continuous)},\qquad \psi'(0^+)-\psi'(0^-)=\frac{2m\gamma\psi(0)}{\hbar^2}\ \ \text{(}\Leftarrow\psi'\text{ has a known jump)},
$$

$$
ikS-ik(1-R)=\frac{2m\gamma S}{\hbar^2}\quad\Rightarrow\quad S=\frac{\hbar^2k}{\hbar^2k+im\gamma},\qquad R=-\frac{im\gamma}{\hbar^2k+im\gamma},
$$

$$
{}|S|^2=\frac{1}{1+\frac{m^2\gamma^2}{\hbar^4k^2}}=\frac{1}{1+(m\gamma^2/2\hbar^2E)},\qquad
{}   |R|^2=\frac{1}{1+\frac{\hbar^4k^2}{m^2\gamma^2}}=\frac{m\gamma^2/2\hbar^2E}{1+(m\gamma^2/2\hbar^2E)} .
$$

In the results above $\gamma$ always appears as $\gamma^2$, so $|S|^2$ and $|R|^2$ cannot distinguish a barrier from a well.

- Barrier: only scattering states exist;

- Well: there are scattering states and an even-parity bound state.

Characteristic length of the $\delta$ barrier: $L=\dfrac{\hbar^2}{m\gamma}$, $\bar\lambda=\lambda/2\pi=1/k$ $\Rightarrow$

$$
{}|S|^2=\frac{1}{1+(\bar\lambda/L)^2},\qquad |R|^2=\frac{(\bar\lambda/L)^2}{1+(\bar\lambda/L)^2} .
$$

Very high incident energy $\Rightarrow$ $\bar\lambda\ll L$ $\Rightarrow$ $|S|^2\approx1$: high-energy particles pass through the $\delta$ barrier almost completely.

## 3.7　Band Structure in a Periodic Potential

### 3.7.1　Discrete Translation Invariance, the Floquet–Bloch Theorem

Periodic potential $U(x+a)=U(x)$ ($a$: the (smallest positive) period),

$$
\hat H=\frac{1}{2m}\hat p^2+U(x),
$$

is invariant under the finite translation $x\to x+a$.

> **[Floquet Theorem]**
>
> In a periodic potential the wave function $\psi(x)$ satisfies
> 
> $$\psi(x+a)=e^{iKa}\psi(x)\qquad\text{(quasi-periodic function; }e^{iKa}\text{: phase factor)}$$
>

$K$ is a constant, periodic with period $\frac{2\pi}{a}$ (shifting $K$ by $\frac{2\pi}{a}$ changes nothing). $K\in\big(-\frac\pi a,\frac\pi a\big)$ is called the **first Brillouin zone**.

$|\psi(x+a)|^2=|\psi(x)|^2$ $\Rightarrow$ the probability density is periodic too $\Rightarrow$ $\psi(x)$ may differ by a phase factor.

> **[Bloch Theorem]**
>
> In a periodic potential the wave function can be written as
> 
> $$\psi(x)=e^{iKx}\Phi_K(x),\qquad \Phi_K(x+a)=\Phi_K(x),$$
>
> $\Phi_K(x)$ is strictly periodic. This is called a **Bloch wave**, and $K$ is called the Bloch number.
>

$\Phi_K(x)e^{iKx}$ ($\Phi_K$: periodic amplitude; $e^{iKx}$: plane wave) can be viewed as a plane wave with a modulated amplitude.

The Bloch wave number has no absolute meaning: $K$ and $K+\frac{2n\pi}{a}$ mean the same thing (very different from a de Broglie wave).

### 3.7.2　Kronig–Penney Model: How Bands Form

Periodic square wells and barriers, $0< E< U_0$:

![Figure 18](/posts/quantum-mechanics-note-1/fig_18.png)

*Labels: 势垒 = barrier, 势阱 = well.*

$$
k=\frac{\sqrt{2mE}}{\hbar},\qquad \alpha=\frac{\sqrt{2m(U_0-E)}}{\hbar};
$$

$$
\text{In the well: }\ \psi''+k^2\psi=0;\qquad \text{in the barrier: }\ \psi''-\alpha^2\psi=0 .
$$

then

$$
\psi(x)=\begin{cases}Ae^{ikx}+Be^{-ikx}, & 0< x< b\\ Ce^{\alpha x}+De^{-\alpha x}, & b< x< a\end{cases}
$$

By the Floquet theorem, for $a< x<2a$

$$
\psi(x)=e^{iKa}\psi(x-a)=\begin{cases}e^{iKa}\big(Ae^{ik(x-a)}+Be^{-ik(x-a)}\big), & a< x< b+a\\ e^{iKa}\big(Ce^{\alpha(x-a)}+De^{-\alpha(x-a)}\big), & b+a< x<2a\end{cases}
$$

then at $x=a$ and at $x=b$, $\psi$ and $\psi'$ are continuous:

$$
\Rightarrow\quad\begin{cases}
Ae^{ikb}+Be^{-ikb}=Ce^{\alpha b}+De^{-\alpha b}\\
ik\big(Ae^{ikb}-Be^{-ikb}\big)=\alpha\big(Ce^{\alpha b}-De^{-\alpha b}\big)\\
e^{iKa}(A+B)=Ce^{\alpha a}+De^{-\alpha a}\\
ike^{iKa}(A-B)=\alpha\big(Ce^{\alpha a}-De^{-\alpha a}\big)
\end{cases}
$$

This is a homogeneous linear system with a nonzero solution, then

$$
\begin{vmatrix}
e^{ikb} & e^{-ikb} & -e^{\alpha b} & -e^{-\alpha b}\\
ike^{ikb} & -ike^{-ikb} & -\alpha e^{\alpha b} & \alpha e^{-\alpha b}\\
e^{iKa} & e^{iKa} & -e^{\alpha a} & -e^{-\alpha a}\\
ike^{iKa} & -ike^{iKa} & -\alpha e^{\alpha a} & \alpha e^{-\alpha a}
\end{vmatrix}=0 ,
$$

which gives

> **[Kronig–Penney Condition]**
> 
> $$\cos Ka=\cos kb\,\operatorname{ch}\alpha c-\frac{k^2-\alpha^2}{2k\alpha}\sin kb\,\operatorname{sh}\alpha c\qquad(c=a-b)$$
>

From $|\cos Ka|\leqslant1$, then

$$
-1\leqslant\cos kb\,\operatorname{ch}\alpha c-\frac{k^2-\alpha^2}{2k\alpha}\sin kb\,\operatorname{sh}\alpha c\leqslant1 .
$$

$k,\alpha$ are determined by $E$, and $a,b,c$ are known parameters, so the allowed range of $E$ can be solved for.

Consider the limit where the barriers approach $\delta$ barriers, called the **Dirac comb**:

![Figure 19](/posts/quantum-mechanics-note-1/fig_19.png)

That is, $b\to a^-$ ($c\to0^+$), $U_0\to\infty$, $cU_0\to A$ (finite, the $\delta$-potential strength). Introduce the dimensionless quantities

$$
\Lambda\equiv\frac{mAa}{\hbar^2},\qquad \xi\equiv ka=\frac{\sqrt{2mEa^2}}{\hbar}>0,
$$

then $-1\leqslant f(\xi)\leqslant1$,

$$
\begin{aligned}
f(\xi)&=\cos kb\,\operatorname{ch}\alpha c-\frac{k^2-\alpha^2}{2k\alpha}\sin kb\,\operatorname{sh}\alpha c\\
&\xrightarrow[\ U_0\to\infty\ ]{c\to0,\ b\to a}\ \cos ka-\frac{\frac{2m}{\hbar^2}(2E-U_0)}{2\cdot\frac{2m}{\hbar^2}\sqrt{E(U_0-E)}}\sin ka\,\operatorname{sh}\frac{\sqrt{2m(U_0-E)}}{\hbar}c
\qquad\Big(\alpha=\frac{\sqrt{2m(U_0-E)}}{\hbar}\Big)\\
&=\cos\xi+\frac{(\alpha^2-k^2)c}{2k}\sin\xi=\cos\xi+\frac{\frac{2mc(U_0-2E)a}{\hbar^2}}{2(ka)}\sin\xi
=\cos\xi+\frac{\Lambda}{\xi}\sin\xi .
\end{aligned}
$$

($\frac{2mc(U_0-2E)a}{\hbar^2}\big/2\to\Lambda$, $ka\to\xi$.)

> **[Allowed Energies of the Dirac Comb]**
> 
> $$-1\leqslant f(\xi)=\cos\xi+\frac{\Lambda}{\xi}\sin\xi\leqslant1,\qquad E=\frac{\hbar^2\xi^2}{2ma^2}$$
>

then the allowed values of $E$ appear in separate intervals.

![Figure 20](/posts/quantum-mechanics-note-1/fig_20.png)

*Labels: 右端点均为 = the right endpoints are all, 可行域 = feasible region, 对应允许的能量值 = corresponds to the allowed energy values.*

![Figure 21](/posts/quantum-mechanics-note-1/fig_21.png)

*Labels: 梳子能带结构 = band structure of the comb, 允带 = allowed band, 电子完全填满（满带） = completely filled with electrons (filled band), 电子不完全填满（导带） = partially filled with electrons (conduction band), 禁带 = forbidden band, 或 = or, 能隙 = energy gap.*

Within an allowed band of $E$

$$
\cos Ka=f(ka)=\cos ka+\frac{\Lambda}{ka}\sin ka\qquad\Big(ka=\frac{\sqrt{2mEa^2}}{\hbar}\Big),
$$

one can solve for $K$. $E=f(K)$ is called the **dispersion relation**.

- if the lattice extends over the whole real axis, then the energy varies continuously within a band;

- if it extends over only $N$ periods, then the levels within a band are quasi-continuous, and one band contains $N$ levels in total.

$\Rightarrow$ This plays a big role in solid-state physics.

---

## Part 3. Operator Representation of Observables, Angular Momentum Operators

Studied myself sick🤮, studied myself bald🤯, somebody save this kid～

My thesis is due any minute now, and if I don't get to work I'll be kicked out of school🥶 (just an excuse for being a slowpoke 🐦🐦 with these posts🤨)

Meanwhile, dear readers, feel free to hit like👍 to cheer up this soon-to-be dropout from "Huaqing" (Tsinghua, backwards)😣

## Chapter 4　Representing Observables by Operators

### 4.1　Operators and Their Algebra

**Operator**: an operation that acts on a **wave function** and turns it into another function.

Basic operators of observables: $\hat{\vec r}=\vec r$, $\hat x=x$, $\hat y=y$, $\hat z=z$. Momentum operator $\hat{\vec p}=-i\hbar\nabla$:

$$
\hat p_x=-i\hbar\frac{\partial}{\partial x},\qquad \hat p_y=-i\hbar\frac{\partial}{\partial y},\qquad \hat p_z=-i\hbar\frac{\partial}{\partial z} .
$$

if a classical observable is $F=f(\vec r,\vec p)$, then its corresponding operator is

$$
\hat F=f(\hat{\vec r},\hat{\vec p})=f(\vec r,-i\hbar\nabla) .
$$

**Note**:

- The operators defined here are operators in the "coordinate representation".

- Quantum mechanics also has physical quantities with no classical definition, such as parity and spin; their operators must be introduced by separate analysis.

**(a) Linear operators**

$$
\hat A(c_1\psi_1+c_2\psi_2)=c_1(\hat A\psi_1)+c_2(\hat A\psi_2),
$$

e.g. $\hat{\vec r}$, $\hat{\vec p}$. All operators describing observables are linear (related to the superposition principle of states). Exceptions: the time-reversal operator and the complex-conjugation operator.

e.g. the identity operator $I\psi=\psi$.

e.g. operator equality $\hat A=\hat B\Leftrightarrow\forall\psi,\ \hat A\psi=\hat B\psi$.

**(b) Sum of operators** $\Rightarrow$ commutative and associative laws (as for matrices).

**(c) Product of operators** $\Rightarrow$ associative and distributive laws.

**(d) Inverse operator** $\Rightarrow$ $\hat O\hat O^{-1}=\hat O^{-1}\hat O=I$.

**(e) Functions of operators** $\Rightarrow$ polynomials or convergent power series.

**(f) Hermitian conjugate** $\hat A^\dagger$. Definition:

$$
\int\psi^*(\hat F\phi)\,d\tau=\int(\hat F^\dagger\psi)^*\phi\,d\tau\qquad(\forall\psi,\phi),
$$

$$
(\hat F\hat G)^\dagger=\hat G^\dagger\hat F^\dagger,\qquad \hat A^\dagger=\tilde{\hat A}^*\quad(\sim\text{ denotes transpose}).
$$

if $\hat F^\dagger=\hat F$, then $\hat F$ is a self-adjoint (self-Hermitian-conjugate) operator, called a **Hermitian operator** for short.

**The fundamental commutator of quantum mechanics**

$$
\begin{aligned}
x\hat p_x\psi&=-i\hbar x\frac{\partial}{\partial x}\psi &&\text{($\hat p_x$ acts on $\psi$ first, then $x$)}\\
\text{but}\quad \hat p_xx\psi&=-i\hbar\frac{\partial}{\partial x}(x\psi)=-i\hbar\psi-i\hbar x\frac{\partial}{\partial x}\psi &&\text{($x$ acts on $\psi$ first, then $\hat p_x$)}
\end{aligned}
$$

then $(x\hat p_x-\hat p_xx)\psi=i\hbar\psi$. Since $\psi$ here is arbitrary, for the operators we have

$$
x\hat p_x-\hat p_xx=i\hbar .
$$

One can also show $y\hat p_y-\hat p_yy=i\hbar$, $z\hat p_z-\hat p_zz=i\hbar$.

> **[Summary: Fundamental Commutation Relations]**
> 
> $$x_\alpha\hat p_\beta-\hat p_\beta x_\alpha=i\hbar\delta_{\alpha\beta}$$
>
> This is the most fundamental commutation relation in quantum mechanics.
>

Define the **commutator** $[\hat A,\hat B]=\hat A\hat B-\hat B\hat A$; the relation above can then be rewritten as $[x_\alpha,\hat p_\beta]=i\hbar\delta_{\alpha\beta}$.

$$
\begin{aligned}
&[\hat A,\hat B]=-[\hat B,\hat A]\qquad\text{(like a cross product)},\qquad [\hat A,\hat B+\hat C]=[\hat A,\hat B]+[\hat A,\hat C],\\
&[\hat A,\hat B\hat C]=\hat B[\hat A,\hat C]+[\hat A,\hat B]\hat C,\qquad [\hat A\hat B,\hat C]=\hat A[\hat B,\hat C]+[\hat A,\hat C]\hat B,\\
&[\hat A,[\hat B,\hat C]]+[\hat B,[\hat C,\hat A]]+[\hat C,[\hat A,\hat B]]=0\qquad\text{(Jacobi identity)},\\
&[\hat p_x^2,\psi(x)]=\hat p_x[\hat p_x,\psi(x)] .
\end{aligned}
$$

**Angular momentum commutators**

The operator is defined as $\hat{\vec l}=\vec r\times\hat{\vec p}$:

$$
\begin{aligned}
\hat l_x&=y\hat p_z-z\hat p_y=-i\hbar\Big(y\frac{\partial}{\partial z}-z\frac{\partial}{\partial y}\Big),\\
\hat l_y&=z\hat p_x-x\hat p_z=-i\hbar\Big(z\frac{\partial}{\partial x}-x\frac{\partial}{\partial z}\Big),\\
\hat l_z&=x\hat p_y-y\hat p_x=-i\hbar\Big(x\frac{\partial}{\partial y}-y\frac{\partial}{\partial x}\Big),
\end{aligned}
$$

then

$$
\begin{aligned}
[\hat l_x,x]&=0, & [\hat l_x,y]&=i\hbar z, & [\hat l_x,z]&=-i\hbar y,\\
[\hat l_y,x]&=-i\hbar z, & [\hat l_y,y]&=0, & [\hat l_y,z]&=i\hbar x,\\
[\hat l_z,x]&=i\hbar y, & [\hat l_z,y]&=-i\hbar x, & [\hat l_z,z]&=0 .
\end{aligned}
$$

This can be summarized as

$$
[\hat l_\alpha,x_\beta]=\varepsilon_{\alpha\beta\gamma}\,i\hbar x_\gamma\qquad\text{($\gamma$ taken to differ from both $\alpha$ and $\beta$)}.
$$

Similarly one can show

$$
[\hat l_\alpha,\hat p_\beta]=\varepsilon_{\alpha\beta\gamma}\,i\hbar\hat p_\gamma,\qquad [\hat l_\alpha,\hat l_\beta]=\varepsilon_{\alpha\beta\gamma}\,i\hbar\hat l_\gamma,
$$

$$
\begin{aligned}
[\hat l_x,\hat l_x]&=0, & [\hat l_y,\hat l_y]&=0, & [\hat l_z,\hat l_z]&=0,\\
[\hat l_x,\hat l_y]&=i\hbar\hat l_z, & [\hat l_y,\hat l_z]&=i\hbar\hat l_x, & [\hat l_z,\hat l_x]&=i\hbar\hat l_y .
\end{aligned}
$$

The three relations that are not $0$ are often written as

> **[Angular Momentum Commutation Relations]**
> 
> $$\hat{\vec l}\times\hat{\vec l}=i\hbar\hat{\vec l}$$
>

$$
\hat{\vec l}\times\hat{\vec l}=\begin{vmatrix}\vec i&\hat l_x&\hat l_x\\ \vec j&\hat l_y&\hat l_y\\ \vec k&\hat l_z&\hat l_z\end{vmatrix}
=\vec i\,[\hat l_y,\hat l_z]+\vec j\,[\hat l_z,\hat l_x]+\vec k\,[\hat l_x,\hat l_y]=i\hbar\hat{\vec l} .
$$

Define $\hat{\vec l}^{\,2}=\hat l_x^2+\hat l_y^2+\hat l_z^2$, then

$$
[\hat{\vec l}^{\,2},\hat l_\alpha]=0,\qquad\alpha=x,y,z .
$$

$$
\begin{aligned}
[\hat{\vec l}^{\,2},\hat l_x]&=[\hat l_x^2,\hat l_x]+[\hat l_y^2,\hat l_x]+[\hat l_z^2,\hat l_x]\\
&=\hat l_x[\hat l_x,\hat l_x]+[\hat l_x,\hat l_x]\hat l_x+\hat l_y[\hat l_y,\hat l_x]+[\hat l_y,\hat l_x]\hat l_y+\hat l_z[\hat l_z,\hat l_x]+[\hat l_z,\hat l_x]\hat l_z\\
&=i\hbar\big(-\hat l_y\hat l_z-\hat l_z\hat l_y+\hat l_z\hat l_y+\hat l_y\hat l_z\big)=0 .\qquad\#
\end{aligned}
$$

**In spherical coordinates**, using the coordinate transformation

$$
\begin{cases}x=r\sin\theta\cos\varphi\\ y=r\sin\theta\sin\varphi\\ z=r\cos\theta\end{cases}\qquad
   \begin{cases}r=\sqrt{x^2+y^2+z^2}\\ \theta=\arctan\dfrac{\sqrt{x^2+y^2}}{z}\\ \varphi=\arctan\Big(\dfrac yx\Big)\end{cases}
$$

![Figure 22](/posts/quantum-mechanics-note-1/fig_22.png)

then

$$
\begin{aligned}
\hat l_x&=-i\hbar\Big(y\frac{\partial}{\partial z}-z\frac{\partial}{\partial y}\Big)
=-i\hbar\Big(y\Big(\frac{\partial\theta}{\partial z}\frac{\partial}{\partial\theta}+\frac{\partial r}{\partial z}\frac{\partial}{\partial r}\Big)-z\Big(\frac{\partial\theta}{\partial y}\frac{\partial}{\partial\theta}+\frac{\partial r}{\partial y}\frac{\partial}{\partial r}+\frac{\partial\varphi}{\partial y}\frac{\partial}{\partial\varphi}\Big)\Big)\\
&=-i\hbar\Big[y\Big(\underbrace{\frac{1}{1+\frac{x^2+y^2}{z^2}}\cdot\Big(-\frac{\sqrt{x^2+y^2}}{z^2}\Big)}_{-\sin\theta/r}\frac{\partial}{\partial\theta}+\underbrace{\frac{z}{\sqrt{x^2+y^2+z^2}}}_{\cos\theta}\frac{\partial}{\partial r}\Big)\\
&\qquad-z\Big(\frac{1}{1+\frac{x^2+y^2}{z^2}}\frac1z\frac{y}{\sqrt{x^2+y^2}}\frac{\partial}{\partial\theta}+\underbrace{\frac{y}{\sqrt{x^2+y^2+z^2}}}_{\sin\theta\sin\varphi}\frac{\partial}{\partial r}+\underbrace{\frac{1}{1+(\frac yx)^2}\frac1x}_{\frac{x}{x^2+y^2}}\frac{\partial}{\partial\varphi}\Big)\Big]\\
&=-i\hbar\Big[r\sin\theta\sin\varphi\Big(-\frac1r\sin\theta\frac{\partial}{\partial\theta}+\cos\theta\frac{\partial}{\partial r}\Big)\\
&\qquad-r\cos\theta\Big(\frac1r\sin\varphi\cos\theta\frac{\partial}{\partial\theta}+\sin\theta\sin\varphi\frac{\partial}{\partial r}+\frac1r\frac{\cos\varphi}{\sin\theta}\frac{\partial}{\partial\varphi}\Big)\Big]\\
&=i\hbar\Big(\sin\varphi\frac{\partial}{\partial\theta}+\cot\theta\cos\varphi\frac{\partial}{\partial\varphi}\Big),
\end{aligned}
$$

where $\frac{1}{1+\frac{x^2+y^2}{z^2}}\frac1z\frac{y}{\sqrt{x^2+y^2}}=\frac{zy}{z^2+x^2+y^2}\frac{1}{\sqrt{x^2+y^2}}=\frac{r\cos\theta\cdot r\sin\theta\sin\varphi}{r^2\,r\sin\theta}=\frac1r\sin\varphi\cos\theta$; $\frac{x}{x^2+y^2}=\frac{r\sin\theta\cos\varphi}{r^2\sin^2\theta}=\frac1r\frac{\cos\varphi}{\sin\theta}$.

Likewise

$$
\hat l_y=i\hbar\Big(-\cos\varphi\frac{\partial}{\partial\theta}+\cot\theta\sin\varphi\frac{\partial}{\partial\varphi}\Big),\qquad \hat l_z=-i\hbar\frac{\partial}{\partial\varphi} .
$$

One can show

$$
\begin{aligned}
[\hat{\vec l},r^2]&=r[\hat{\vec l},r]+[\hat{\vec l},r]r=r(\hat{\vec l}r-r\hat{\vec l})+(\hat{\vec l}r-r\hat{\vec l})r=\hat{\vec l}r^2-r^2\hat{\vec l}=0,
\end{aligned}
$$

$$
[\hat{\vec l},\hat{\vec p}^{\,2}]=0,\qquad [\hat{\vec l},\vec r\cdot\hat{\vec p}]=0,\qquad [\hat{\vec l},V(r)]=0 .
$$

**Kinetic energy operator**

$$
\hat T=\frac{\hat{\vec p}^{\,2}}{2m}=-\frac{\hbar^2}{2m}\Big(\frac{\partial^2}{\partial x^2}+\frac{\partial^2}{\partial y^2}+\frac{\partial^2}{\partial z^2}\Big)=-\frac{\hbar^2}{2m}\ \cdots
$$

$$
\begin{aligned}
\frac{\partial}{\partial x}&=\frac{\partial r}{\partial x}\frac{\partial}{\partial r}+\frac{\partial\theta}{\partial x}\frac{\partial}{\partial\theta}+\frac{\partial\varphi}{\partial x}\frac{\partial}{\partial\varphi}
\\
&=\frac{x}{\sqrt{x^2+y^2+z^2}}\frac{\partial}{\partial r}+\frac{1}{1+\frac{x^2+y^2}{z^2}}\frac1z\frac{x}{\sqrt{x^2+y^2}}\frac{\partial}{\partial\theta}+\frac{1}{1+\frac{y^2}{x^2}}\Big(-\frac{y}{x^2}\Big)\frac{\partial}{\partial\varphi}\\
&=\sin\theta\cos\varphi\frac{\partial}{\partial r}+\frac{r\cos\theta\,r\sin\theta\cos\varphi}{r^2\cdot r\sin\theta}\frac{\partial}{\partial\theta}-\frac{r\sin\theta\sin\varphi}{r^2\sin^2\theta}\frac{\partial}{\partial\varphi}\\
&=\sin\theta\cos\varphi\frac{\partial}{\partial r}+\frac1r\cos\theta\cos\varphi\frac{\partial}{\partial\theta}-\frac1r\frac{\sin\varphi}{\sin\theta}\frac{\partial}{\partial\varphi},\\
\frac{\partial}{\partial y}&=\sin\theta\sin\varphi\frac{\partial}{\partial r}+\frac1r\cos\theta\sin\varphi\frac{\partial}{\partial\theta}+\frac1r\frac{\cos\varphi}{\sin\theta}\frac{\partial}{\partial\varphi},\\
\frac{\partial}{\partial z}&=\cos\theta\frac{\partial}{\partial r}+\frac{1}{1+\frac{x^2+y^2}{z^2}}\Big(-\frac{\sqrt{x^2+y^2}}{z^2}\Big)\frac{\partial}{\partial\theta}=\cos\theta\frac{\partial}{\partial r}-\frac1r\sin\theta\frac{\partial}{\partial\theta} .
\end{aligned}
$$

$$
\nabla^2=\frac{\partial^2}{\partial x^2}+\frac{\partial^2}{\partial y^2}+\frac{\partial^2}{\partial z^2},
$$

$$
\begin{aligned}
\frac{\partial^2}{\partial x^2}
&=\Big(\sin\theta\cos\varphi\,\partial_r+\frac1r\cos\theta\cos\varphi\,\partial_\theta-\frac1r\frac{\sin\varphi}{\sin\theta}\partial_\varphi\Big)\\
&\qquad\cdot\Big(\sin\theta\cos\varphi\,\partial_r+\frac1r\cos\theta\cos\varphi\,\partial_\theta-\frac1r\frac{\sin\varphi}{\sin\theta}\partial_\varphi\Big)\\
&=\sin^2\theta\cos^2\varphi\,\partial_{rr}+\sin\theta\cos\varphi\,\partial_r\Big(\frac1r\cos\theta\cos\varphi\,\partial_\theta\Big)\\
&\quad+\sin\theta\cos\varphi\,\partial_r\Big(-\frac1r\frac{\sin\varphi}{\sin\theta}\partial_\varphi\Big)\\
&\quad+\frac1r\cos\theta\cos\varphi\,\partial_\theta(\sin\theta\cos\varphi\,\partial_r)+\frac1r\cos\theta\cos\varphi\,\partial_\theta\Big(\frac1r\cos\theta\cos\varphi\,\partial_\theta\Big)\\
&\quad+\frac1r\cos\theta\cos\varphi\,\partial_\theta\Big(-\frac1r\frac{\sin\varphi}{\sin\theta}\partial_\varphi\Big)\\
&\quad-\frac1r\frac{\sin\varphi}{\sin\theta}\partial_\varphi(\sin\theta\cos\varphi\,\partial_r)-\frac1r\frac{\sin\varphi}{\sin\theta}\partial_\varphi\Big(\frac1r\cos\theta\cos\varphi\,\partial_\theta\Big)\\
&\quad+\frac1r\frac{\sin\varphi}{\sin\theta}\partial_\varphi\Big(\frac1r\frac{\sin\varphi}{\sin\theta}\partial_\varphi\Big)\\
&=\sin^2\theta\cos^2\varphi\,\partial_{rr}+\Big(-\sin\theta\cos^2\varphi\cos\theta\frac1{r^2}\partial_\theta+\frac1r\sin\theta\cos^2\varphi\cos\theta\,\partial_{r\theta}\Big)\\
&\quad+\sin\varphi\cos\varphi\frac1{r^2}\partial_{r\varphi}+\Big(\frac1r\cos^2\theta\cos^2\varphi\,\partial_r+\frac1r\cos\theta\cos^2\varphi\sin\theta\,\partial_{r\theta}\Big)\\
&\quad+\Big(\frac1{r^2}\cos\theta\cos^2\varphi\sin\theta\,\partial_\theta+\frac1{r^2}\cos^2\theta\cos^2\varphi\,\partial_{\theta\theta}\Big)\\
&\quad+\Big(\frac1r\cos\theta\cos\varphi\,\frac1r\frac{\sin\varphi\cos\theta}{\sin^2\theta}\partial_\varphi-\frac1{r^2}\frac{\cos\theta\cos\varphi\sin\varphi}{\sin\theta}\partial_{\theta\varphi}\Big)\\
&\quad+\Big(\frac1r\sin^2\varphi\,\partial_\varphi\partial_r-\frac1r\sin\varphi\cos\varphi\,\partial_{\varphi r}\Big)\\
&\quad+\Big(\frac1{r^2}\frac{\sin^2\varphi}{\sin\theta}\cos\theta\,\partial_\theta-\frac1{r^2}\frac{\sin\varphi\cos\theta\cos\varphi}{\sin\theta}\partial_{\varphi\theta}\Big)+\Big(\cdots\Big)
\end{aligned}
$$

**Gradient, divergence and curl in orthogonal curvilinear coordinates**

$p=(x_1,x_2,x_3)$. if $p=f(u_1,u_2,u_3)$ is a map from a region $D$ of parameter space to $\mathbb R^3$, $x_i=x_i(u_1,u_2,u_3)$, and

- $f\in C^1(D)$, $f$ is injective;

- $\dfrac{\partial f}{\partial u_1}$, $\dfrac{\partial f}{\partial u_2}$, $\dfrac{\partial f}{\partial u_3}$ are mutually orthogonal;

- $\det Jf>0$,

then $f$ establishes a one-to-one, continuously differentiable, invertible map between $D$ and $f(D)$. $f(D)\subset\mathbb R^3$ is also a region, and each of its points $p$ is in one-to-one correspondence with some $(u_1,u_2,u_3)\in D$. We then call $(u_1,u_2,u_3)$ the **curvilinear coordinates** of the point $p$.

$p=(x,y,z)$:

$$
(r,\theta,\varphi)\xrightarrow{\ f\ }(x,y,z),\qquad \begin{cases}x=r\sin\theta\cos\varphi\\ y=r\sin\theta\sin\varphi\\ z=r\cos\theta\end{cases}
$$

$$
\begin{gathered}
\frac{\partial f}{\partial r}=(\sin\theta\cos\varphi,\ \sin\theta\sin\varphi,\ \cos\theta),\qquad
   \frac{\partial f}{\partial\theta}=(r\cos\theta\cos\varphi,\ r\cos\theta\sin\varphi,\ -r\sin\theta),\\
   \frac{\partial f}{\partial\varphi}=(-r\sin\theta\sin\varphi,\ r\sin\theta\cos\varphi,\ 0) .
\end{gathered}
$$

$$
\|h_i\|=\Big\|\frac{\partial f}{\partial u_i}\Big\|,\qquad\text{then}\quad \frac{\partial f}{\partial u_i}=h_ie_i .
$$

![Figure 23](/posts/quantum-mechanics-note-1/fig_23.png)

*Labels: 参数空间 = parameter space, 直角坐标系空间 = Cartesian coordinate space.*

$e_1,e_2,e_3$ are orthogonal unit vectors; they form a normalized orthogonal right-handed frame that varies from point to point.

**"Gradient"** $\Phi$ is a scalar function defined on $f(D)$. In Cartesian coordinates $\mathbb R^3$, the gradient of $\Phi$, $\nabla\Phi$, is the vector

$$
\nabla\Phi=\Big(\frac{\partial\Phi}{\partial x_1},\frac{\partial\Phi}{\partial x_2},\frac{\partial\Phi}{\partial x_3}\Big) .
$$

Q: How is it expressed in orthogonal coordinates $(u_1,u_2,u_3)$? Let $\nabla\Phi=\sum_{i=1}^3\lambda_ie_i$, $p=f(u_1,u_2,u_3)$,

$$
dp=\sum_{i=1}^3\frac{\partial f}{\partial u_i}du_i=\sum_{i=1}^3h_i\,du_i\,e_i,
$$

then

$$
\nabla\Phi\cdot dp=\sum_{i=1}^3\lambda_ih_i\,du_i\qquad\text{$\Leftarrow$ directional derivative along $p$};
$$

On the other hand

$$
\nabla\Phi\cdot dp=\sum_{i=1}^3\frac{\partial\Phi}{\partial x_i}dx_i=d\Phi=\sum_{i=1}^3\frac{\partial\Phi}{\partial u_i}du_i\qquad\text{}\Leftarrow\text{ total differential},
$$

then $\lambda_ih_i=\dfrac{\partial\Phi}{\partial u_i}$, $\lambda_i=\dfrac{1}{h_i}\dfrac{\partial\Phi}{\partial u_i}$, hence

> **[Gradient in Orthogonal Curvilinear Coordinates]**
> 
> $$\nabla\Phi=\sum_{i=1}^3\frac{1}{h_i}\frac{\partial\Phi}{\partial u_i}e_i$$
>

**Lemma:**

$$
\nabla u_i=\frac{e_i}{h_i},\qquad \nabla\times\frac{e_i}{h_i}=0,\qquad
   \nabla\cdot\frac{e_1}{h_2h_3}=\nabla\cdot\frac{e_2}{h_1h_3}=\nabla\cdot\frac{e_3}{h_1h_2}=0 ,
$$

$$
\nabla\cdot\frac{e_1}{h_2h_3}=\nabla\cdot\Big(\frac{e_2}{h_2}\times\frac{e_3}{h_3}\Big)=(\nabla\times a)\cdot b-(\nabla\times b)\cdot a=0 .
$$

**"Divergence"** $\vec F=F_1e_1+F_2e_2+F_3e_3$ is a vector function:

$$
(u_1,u_2,u_3)\xrightarrow{\ f\ }(x,y,z)\xrightarrow{\ F\ }(F_x,F_y,F_z),\qquad (u_1,u_2,u_3)\longrightarrow(F_1,F_2,F_3)\quad\text{(}f^{-1}\cdot F\cdot f\text{)}.
$$

$$
F_1e_1=F_1h_2h_3\frac{e_1}{h_2h_3}\qquad\text{(}\nabla\cdot(\varphi A)=\nabla\varphi\cdot A+\varphi\nabla\cdot A\text{)},
$$

$$
\begin{aligned}
\nabla\cdot(F_1e_1)&=\nabla\cdot\Big((F_1h_2h_3)\frac{e_1}{h_2h_3}\Big)=\nabla(F_1h_2h_3)\cdot\frac{e_1}{h_2h_3}+F_1h_2h_3\underbrace{\nabla\cdot\Big(\frac{e_1}{h_2h_3}\Big)}_{0}\\
&=\nabla(F_1h_2h_3)\cdot\frac{e_1}{h_2h_3}\\
&=\Big(\frac1{h_1}\frac{\partial}{\partial u_1}(F_1h_2h_3)e_1+\frac1{h_2}\frac{\partial}{\partial u_2}(F_1h_2h_3)e_2+\frac1{h_3}\frac{\partial}{\partial u_3}(F_1h_2h_3)e_3\Big)\cdot\frac{e_1}{h_2h_3}\\
&=\frac{1}{h_1h_2h_3}\frac{\partial(F_1h_2h_3)}{\partial u_1},
\end{aligned}
$$

(using $\nabla\Phi=\sum\frac1{h_i}\frac{\partial\Phi}{\partial u_i}e_i$.) then

> **[Divergence in Orthogonal Curvilinear Coordinates]**
> 
> $$\nabla\cdot\vec F=\frac{1}{h_1h_2h_3}\Big(\frac{\partial(F_1h_2h_3)}{\partial u_1}+\frac{\partial(h_1F_2h_3)}{\partial u_2}+\frac{\partial(h_1h_2F_3)}{\partial u_3}\Big)$$
>

**"Curl"** $\vec F=F_1e_1+F_2e_2+F_3e_3$,

$$
\nabla\times\vec F=\nabla\times(F_1e_1+F_2e_2+F_3e_3)=\nabla\times(F_1e_1)+\nabla\times(F_2e_2)+\nabla\times(F_3e_3)\qquad\text{(}\nabla\times\frac{e_i}{h_i}=0\text{)},
$$

$$
\begin{aligned}
\nabla\times(F_1e_1)&=\nabla\times\Big(F_1h_1\frac{e_1}{h_1}\Big)=\nabla(F_1h_1)\times\frac{e_1}{h_1}+F_1h_1\Big(\nabla\times\frac{e_1}{h_1}\Big)\\
&=\nabla(F_1h_1)\times\frac{e_1}{h_1}\qquad\text{(}\nabla\times(\varphi A)=\nabla\varphi\times A+\varphi\nabla\times A\text{)}\\
&=\Big(\frac1{h_1}\frac{\partial(F_1h_1)}{\partial u_1}e_1+\frac1{h_2}\frac{\partial(F_1h_1)}{\partial u_2}e_2+\frac1{h_3}\frac{\partial(F_1h_1)}{\partial u_3}e_3\Big)\times\frac{e_1}{h_1}\\
&=\frac{1}{h_1h_2h_3}\Big(\frac{\partial(F_1h_1)}{\partial u_3}(h_2e_2)-\frac{\partial(F_1h_1)}{\partial u_2}(h_3e_3)\Big) .
\end{aligned}
$$

then

> **[Curl in Orthogonal Curvilinear Coordinates]**
> 
> $$\nabla\times\vec F=\frac{1}{h_1h_2h_3}\begin{vmatrix}h_1e_1&h_2e_2&h_3e_3\\ \dfrac{\partial}{\partial u_1}&\dfrac{\partial}{\partial u_2}&\dfrac{\partial}{\partial u_3}\\ F_1h_1&F_2h_2&F_3h_3\end{vmatrix}$$
>

**"Laplace"**

$$
\begin{aligned}
\nabla^2\Phi&=\nabla\cdot(\nabla\Phi)=\nabla\cdot\Big(\frac1{h_1}\frac{\partial\Phi}{\partial u_1}e_1+\frac1{h_2}\frac{\partial\Phi}{\partial u_2}e_2+\frac1{h_3}\frac{\partial\Phi}{\partial u_3}e_3\Big)\\
&=\frac{1}{h_1h_2h_3}\Bigg(\frac{\partial\big(\frac1{h_1}\frac{\partial\Phi}{\partial u_1}h_2h_3\big)}{\partial u_1}+\frac{\partial\big(h_1\frac1{h_2}\frac{\partial\Phi}{\partial u_2}h_3\big)}{\partial u_2}+\frac{\partial\big(h_1h_2\frac1{h_3}\frac{\partial\Phi}{\partial u_3}\big)}{\partial u_3}\Bigg)
\end{aligned}
$$

> **[Laplace Operator in Orthogonal Curvilinear Coordinates]**
> 
> $$\nabla^2\Phi=\frac{1}{h_1h_2h_3}\sum_{i=1}^3\frac{\partial}{\partial u_i}\Big(\frac{h_1h_2h_3}{h_i^2}\frac{\partial\Phi}{\partial u_i}\Big)$$
>

**Example 1** The Laplace operator in polar coordinates　 $x=r\cos\theta$, $y=r\sin\theta$,

$$
\frac{\partial p}{\partial r}=(\cos\theta,\sin\theta),\qquad \frac{\partial p}{\partial\theta}=r(-\sin\theta,\cos\theta),\qquad \text{so}\ \frac{\partial p}{\partial r}\cdot\frac{\partial p}{\partial\theta}=0,
$$

so polar coordinates are **orthogonal curvilinear coordinates**, $h_1=\big\|\frac{\partial p}{\partial r}\big\|=1$, $h_2=\big\|\frac{\partial p}{\partial\theta}\big\|=r$,

$$
\Delta\Phi=\frac{1}{h_1h_2}\Big(\frac{\partial}{\partial r}\Big(\frac{h_2}{h_1}\frac{\partial\Phi}{\partial r}\Big)+\frac{\partial}{\partial\theta}\Big(\frac{h_1}{h_2}\frac{\partial\Phi}{\partial\theta}\Big)\Big)
=\frac1r\Big(\frac{\partial}{\partial r}\Big(r\frac{\partial\Phi}{\partial r}\Big)+\frac{\partial}{\partial\theta}\Big(\frac1r\frac{\partial\Phi}{\partial\theta}\Big)\Big)
=\frac1r\frac{\partial}{\partial r}\Big(r\frac{\partial\Phi}{\partial r}\Big)+\frac1{r^2}\frac{\partial^2\Phi}{\partial\theta^2} .
$$

**Example 2** Cylindrical coordinates　 $h_1=1$, $h_2=r$, $h_3=1$:

$$
\nabla\Phi=\frac{\partial\Phi}{\partial r}e_1+\frac1r\frac{\partial\Phi}{\partial\theta}e_2+\frac{\partial\Phi}{\partial z}e_3,\qquad
   \Delta\Phi=\frac1r\frac{\partial}{\partial r}\Big(r\frac{\partial\Phi}{\partial r}\Big)+\frac1{r^2}\frac{\partial^2\Phi}{\partial\theta^2}+\frac{\partial^2\Phi}{\partial z^2} .
$$

**Example 3** Spherical coordinates　 $f:\begin{cases}x=r\sin\theta\cos\varphi\\ y=r\sin\theta\sin\varphi\\ z=r\cos\theta\end{cases}$

$$
\begin{aligned}
h_1&=\Big\|\frac{\partial f}{\partial r}\Big\|=\|(\sin\theta\cos\varphi,\sin\theta\sin\varphi,\cos\theta)\|=1,\\
h_2&=\Big\|\frac{\partial f}{\partial\theta}\Big\|=\|(r\cos\theta\cos\varphi,r\cos\theta\sin\varphi,-r\sin\theta)\|=r,\\
h_3&=\Big\|\frac{\partial f}{\partial\varphi}\Big\|=\|(-r\sin\theta\sin\varphi,r\sin\theta\cos\varphi,0)\|=r\sin\theta,
\end{aligned}
$$

$$
\begin{aligned}
\Delta\Phi&=\frac{1}{h_1h_2h_3}\Big(\frac{\partial}{\partial r}\Big(\frac{h_2h_3}{h_1}\frac{\partial\Phi}{\partial r}\Big)+\frac{\partial}{\partial\theta}\Big(\frac{h_1h_3}{h_2}\frac{\partial\Phi}{\partial\theta}\Big)+\frac{\partial}{\partial\varphi}\Big(\frac{h_1h_2}{h_3}\frac{\partial\Phi}{\partial\varphi}\Big)\Big)\\
&=\frac{1}{r^2\sin\theta}\Big(\sin\theta\frac{\partial}{\partial r}\Big(r^2\frac{\partial\Phi}{\partial r}\Big)+\frac{\partial}{\partial\theta}\Big(\sin\theta\frac{\partial\Phi}{\partial\theta}\Big)+\frac{1}{\sin\theta}\frac{\partial^2\Phi}{\partial\varphi^2}\Big)\\
&=\frac1{r^2}\Big(\frac{\partial}{\partial r}\Big(r^2\frac{\partial\Phi}{\partial r}\Big)+\frac1{\sin\theta}\frac{\partial}{\partial\theta}\Big(\sin\theta\frac{\partial\Phi}{\partial\theta}\Big)+\frac1{\sin^2\theta}\frac{\partial^2\Phi}{\partial\varphi^2}\Big) .
\end{aligned}
$$

Therefore

$$
\hat T=\frac{\hat{\vec p}^{\,2}}{2m}=-\frac{\hbar^2}{2m}\Big(\frac1{r^2}\frac{\partial}{\partial r}r^2\frac{\partial}{\partial r}+\frac{1}{r^2\sin\theta}\frac{\partial}{\partial\theta}\sin\theta\frac{\partial}{\partial\theta}+\frac{1}{r^2\sin^2\theta}\frac{\partial^2}{\partial\varphi^2}\Big) .
$$

(Margin note: $\hat l_x=i\hbar\big(\sin\varphi\frac{\partial}{\partial\theta}+\cot\theta\cos\varphi\frac{\partial}{\partial\varphi}\big)$, $\hat l_y=i\hbar\big(-\cos\varphi\frac{\partial}{\partial\theta}+\cot\theta\sin\varphi\frac{\partial}{\partial\varphi}\big)$, $\hat l_z=-i\hbar\frac{\partial}{\partial\varphi}$.)

$$
\begin{aligned}
\hat{\vec l}^{\,2}&=\hat l_x^2+\hat l_y^2+\hat l_z^2\\
&=-\hbar^2\Big(\sin\varphi\frac{\partial}{\partial\theta}+\cot\theta\cos\varphi\frac{\partial}{\partial\varphi}\Big)\Big(\sin\varphi\frac{\partial}{\partial\theta}+\cot\theta\cos\varphi\frac{\partial}{\partial\varphi}\Big)\\
&\quad-\hbar^2\Big(-\cos\varphi\frac{\partial}{\partial\theta}+\cot\theta\sin\varphi\frac{\partial}{\partial\varphi}\Big)\Big(-\cos\varphi\frac{\partial}{\partial\theta}+\cot\theta\sin\varphi\frac{\partial}{\partial\varphi}\Big)-\hbar^2\frac{\partial^2}{\partial\varphi^2}\\
&=-\hbar^2\Big(\sin^2\varphi\frac{\partial^2}{\partial\theta^2}+\Big(-\frac{\sin\varphi}{\sin^2\theta}\cos\varphi\frac{\partial}{\partial\varphi}+\sin\varphi\cot\theta\cos\varphi\frac{\partial^2}{\partial\theta\partial\varphi}\Big)\\
&\qquad+\Big(\cot\theta\cos^2\varphi\frac{\partial}{\partial\theta}+\cot\theta\sin\varphi\cos\varphi\frac{\partial^2}{\partial\theta\partial\varphi}\Big)+\Big(-\cot^2\theta\cos\varphi\sin\varphi\frac{\partial}{\partial\varphi}+\cot^2\theta\cos^2\varphi\frac{\partial^2}{\partial\varphi^2}\Big)\Big)\\
&\quad-\hbar^2\Big(\cos^2\varphi\frac{\partial^2}{\partial\theta^2}+\Big(\frac{\sin\varphi}{\sin^2\theta}\cos\varphi\frac{\partial}{\partial\varphi}-\cot\theta\sin\varphi\cos\varphi\frac{\partial^2}{\partial\theta\partial\varphi}\Big)\\
&\qquad+\Big(\cot\theta\sin^2\varphi\frac{\partial}{\partial\theta}-\cot\theta\sin\varphi\cos\varphi\frac{\partial^2}{\partial\theta\partial\varphi}\Big)+\Big(\cot^2\theta\cos\varphi\sin\varphi\frac{\partial}{\partial\varphi}+\cot^2\theta\sin^2\varphi\frac{\partial^2}{\partial\varphi^2}\Big)\Big)\\
&\quad-\hbar^2\frac{\partial^2}{\partial\varphi^2}\\
&=-\hbar^2\Big(\frac{\partial^2}{\partial\theta^2}+\cot\theta\frac{\partial}{\partial\theta}+\frac{\partial^2}{\partial\varphi^2}+\cot^2\theta\frac{\partial^2}{\partial\varphi^2}\Big)\\
&=-\hbar^2\Big(\frac{1}{\sin\theta}\frac{\partial}{\partial\theta}\sin\theta\frac{\partial}{\partial\theta}+\frac{1}{\sin^2\theta}\frac{\partial^2}{\partial\varphi^2}\Big) .
\end{aligned}
$$

Combining the terms gives the expression above. Therefore

$$
\begin{aligned}
\hat T&=-\frac{\hbar^2}{2m}\Big(\frac1{r^2}\frac{\partial}{\partial r}r^2\frac{\partial}{\partial r}+\frac{1}{r^2\sin\theta}\frac{\partial}{\partial\theta}\sin\theta\frac{\partial}{\partial\theta}+\frac{1}{r^2\sin^2\theta}\frac{\partial^2}{\partial\varphi^2}\Big)
=-\frac{\hbar^2}{2m}\frac1{r^2}\frac{\partial}{\partial r}r^2\frac{\partial}{\partial r}+\frac{\hat{\vec l}^{\,2}}{2mr^2}\\
&=-\frac{\hbar^2}{2m}\frac1{r^2}\Big(2r\frac{\partial}{\partial r}+r^2\frac{\partial^2}{\partial r^2}\Big)+\frac{\hat{\vec l}^{\,2}}{2mr^2} .
\end{aligned}
$$

$$
\hat p_r\psi=-i\hbar\Big(\frac{\partial}{\partial r}+\frac1r\Big)\psi,
$$

$$
\begin{aligned}
\hat p_r^2\psi&=-\hbar^2\Big(\frac{\partial}{\partial r}+\frac1r\Big)\Big(\frac{\partial}{\partial r}+\frac1r\Big)\psi
=-\hbar^2\Big(\frac{\partial^2\psi}{\partial r^2}+\frac{\partial}{\partial r}\Big(\frac1r\psi\Big)+\frac1r\frac{\partial}{\partial r}\psi+\frac1{r^2}\psi\Big)\\
&=-\hbar^2\Big(\frac{\partial^2\psi}{\partial r^2}-\frac1{r^2}\psi+\frac1r\frac{\partial\psi}{\partial r}+\frac1r\frac{\partial}{\partial r}\psi+\frac1{r^2}\psi\Big)
=-\hbar^2\Big(\frac{\partial^2}{\partial r^2}+\frac2r\frac{\partial}{\partial r}\Big)\psi,
\end{aligned}
$$

then

$$
\hat p_r^2=-\hbar^2\Big(\frac{\partial^2}{\partial r^2}+\frac2r\frac{\partial}{\partial r}\Big)=-\hbar^2\Big(\frac1{r^2}\frac{\partial}{\partial r}r^2\frac{\partial}{\partial r}\Big) .
$$

> **[Kinetic Energy Operator (Spherical Coordinates)]**
> 
> $$\hat T=\frac{\hat p_r^2}{2m}+\frac{\hat{\vec l}^{\,2}}{2mr^2},\qquad \hat p_r=-i\hbar\Big(\frac{\partial}{\partial r}+\frac1r\Big)$$
>

**Functions of operators**

$$
F(x)=\sum_{n=0}^{\infty}\frac{F^{(n)}(0)}{n!}x^n,\qquad\text{one can define}\quad F(\hat A)=\sum_{n=0}^{\infty}\frac{F^{(n)}(0)}{n!}\hat A^n .
$$

e.g. $F(x)=e^{ax}=\sum_{n=0}^{\infty}\frac{a^n}{n!}x^n$, then $F\big(\frac{d}{dx}\big)=e^{a\frac{d}{dx}}=\sum_{n=0}^{\infty}\frac{a^n}{n!}\frac{d^n}{dx^n}$, then

$$
e^{a\frac{d}{dx}}\psi(x)=\sum_{n=0}^{\infty}\frac{a^n}{n!}\frac{d^n}{dx^n}\psi(x)=\sum_{n=0}^{\infty}\frac{\psi^{(n)}(x)}{n!}a^n=\psi(x+a) .
$$

the ... operator that translates the system along the $x$ direction by $a$

**Functions of several operators** can be defined similarly. Let

$$
F^{(n,m)}(x,y)=\frac{\partial^n}{\partial x^n}\frac{\partial^m}{\partial y^m}F(x,y),
$$

Since $F(x,y)=\sum_{n=0}^{\infty}\sum_{m=0}^{\infty}\dfrac{F^{(n,m)}(0,0)}{n!\,m!}x^ny^m$, we can define

$$
F(\hat A,\hat B)=\sum_{n=0}^{\infty}\sum_{m=0}^{\infty}\frac{F^{(n,m)}(0,0)}{n!\,m!}\hat A^n\hat B^m .
$$

Define the "**scalar product**" of any two wave functions (states) $\psi$ and $\varphi$ of a quantum system:

$$
(\psi,\varphi)=\int d\tau\,\psi^*\varphi,\qquad d\tau\text{ is the volume element in coordinate space}.
$$

One can show

$$
\begin{cases}(\psi,\psi)\geqslant0\\ (\psi,\varphi)^*=(\varphi,\psi)\\ (\psi,c_1\varphi_1+c_2\varphi_2)=c_1(\psi,\varphi_1)+c_2(\psi,\varphi_2)\\ (c_1\psi_1+c_2\psi_2,\varphi)=c_1^*(\psi_1,\varphi)+c_2^*(\psi_2,\varphi)\end{cases}
$$

**Transpose operator**: the transpose of $\hat A$ is defined as $\tilde A$,

$$
\text{Definition:}\quad \int d\tau\,\psi^*\hat A\varphi=\int d\tau\,\varphi\tilde A\psi^*,\qquad\text{i.e.}\quad (\psi,\hat A\varphi)=(\varphi^*,\tilde A\psi^*),
$$

where $\psi,\varphi$ are two arbitrary wave functions.

e.g. $\widetilde{\dfrac{\partial}{\partial x}}=-\dfrac{\partial}{\partial x}$.

*Proof.*

$$
\begin{aligned}
\Big(\psi,\frac{\partial}{\partial x}\varphi\Big)&=\int_{-\infty}^{+\infty}dx\,\psi^*\frac{\partial}{\partial x}\varphi
=\psi^*\varphi\Big|_{-\infty}^{+\infty}-\int_{-\infty}^{+\infty}dx\,\varphi\frac{\partial}{\partial x}\psi^*\\
&=-\int_{-\infty}^{+\infty}dx\,(\varphi^*)^*\frac{\partial}{\partial x}\psi^*\qquad\text{(using $\psi\to0$ as $|x|\to\infty$)}\\
&=\Big(\varphi^*,-\frac{\partial}{\partial x}\psi^*\Big),
\end{aligned}
$$

then $\displaystyle\int_{-\infty}^{+\infty}dx\,\psi^*\Big(\widetilde{\frac{\partial}{\partial x}}+\frac{\partial}{\partial x}\Big)\varphi=0$. Since $\varphi,\psi$ are arbitrary, $\widetilde{\dfrac{\partial}{\partial x}}+\dfrac{\partial}{\partial x}=0$. $\square$

From this one can show that in the coordinate representation $\tilde p_x=-\hat p_x$. One can also show $\widetilde{(\hat A\hat B)}=\tilde B\tilde A$.

**Complex-conjugate operator and Hermitian-conjugate operator**

**Def** ($\hat A^*$): $\hat A^*\psi=(\hat A\psi^*)^*$. In the coordinate representation, replace every quantity in the expression of $\hat A$ by its complex conjugate. e.g.

$$
\hat p^*=(-i\hbar\nabla)^*=i\hbar\nabla=-\hat p
$$

(this depends on the representation; in the momentum representation $p^*=p$).

**Def** (Hermitian conjugate):

$$
(\psi,\hat A^\dagger\varphi)=(\hat A\psi,\varphi)\qquad\text{(}(\psi,\hat A\varphi)=(\varphi^*,\tilde A\psi^*)\text{)},
$$

$$
(\psi,\hat A^\dagger\varphi)=(\hat A\psi,\varphi)=(\varphi,\hat A\psi)^*=(\varphi^*,\hat A^*\psi^*)=(\psi,\tilde A^*\varphi),
$$

hence $\hat A^\dagger=\tilde A^*$, $(\hat A\hat B\hat C\cdots)^\dagger=\cdots\hat C^\dagger\hat B^\dagger\hat A^\dagger$.

**Hermitian operator** (self-adjoint operator): $(\psi,\hat A\varphi)=(\hat A\psi,\varphi)$, $\hat A^\dagger=\hat A$.

One can show that $\vec r(x,y,z)$, $\vec p(p_x,p_y,p_z)$, $\vec l(l_x,l_y,l_z)$, $V(x)$ (real) are all Hermitian operators. Only when $[\hat A,\hat B]=0$ is the product of two Hermitian operators $\hat A$ and $\hat B$ itself Hermitian.

> **[Thm]**
>
> In any state of the system (for any wave function $\psi$), the mean value of a Hermitian operator is real.

*Proof.* $\bar A=(\psi,\hat A\psi)=(\psi,\hat A^\dagger\psi)=(\hat A\psi,\psi)=\bar A^*$. $\square$

> **[Thm (Inv)]**
>
> An operator whose mean value is real in every state must be Hermitian.

$\forall\psi$, $\bar A=\bar A^*$, $(\psi,\hat A\psi)=(\hat A\psi,\psi)$. Let $\psi=\psi_1+c\psi_2$:

$$
\begin{aligned}
&\big(\psi_1+c\psi_2,\hat A(\psi_1+c\psi_2)\big)=\big(\hat A(\psi_1+c\psi_2),\psi_1+c\psi_2\big)\\
\Leftrightarrow\ &(\psi_1,\hat A\psi_1)+c^*(\psi_2,\hat A\psi_1)+c(\psi_1,\hat A\psi_2)+|c|^2(\psi_2,\hat A\psi_2)\\
&=(\hat A\psi_1,\psi_1)+c^*(\hat A\psi_2,\psi_1)+c(\hat A\psi_1,\psi_2)+|c|^2(\hat A\psi_2,\psi_2) .
\end{aligned}
$$

If $\bar A$ is real in every case, then

$$
(\psi_1,\hat A\psi_1)=(\psi_1,\hat A\psi_1)^*=(\hat A\psi_1,\psi_1),\qquad (\psi_2,\hat A\psi_2)=(\hat A\psi_2,\psi_2),
$$

then

$$
c^*(\psi_1,\hat A\psi_2)+c(\psi_1,\hat A\psi_2)=c^*(\hat A\psi_2,\psi_1)+c(\hat A\psi_1,\psi_2),
$$

i.e.

$$
c\big[(\psi_1,\hat A\psi_2)-(\hat A\psi_1,\psi_2)\big]=c^*\big[(\hat A\psi_2,\psi_1)-(\psi_2,\hat A\psi_1)\big].
$$

Setting $c=1$ and $c=i$ gives two equations

$$
\Rightarrow\ (\psi_1,\hat A\psi_2)=(\hat A\psi_1,\psi_2),\qquad (\hat A\psi_2,\psi_1)=(\psi_2,\hat A\psi_1)\ \Rightarrow\ \hat A=\hat A^\dagger .
$$

Experimental observables require real mean values in every state, so the corresponding operators must be Hermitian.

**Cor**: $\overline{A^2}=(\psi,\hat A^2\psi)=(\hat A\psi,\hat A\psi)\ge0$.

### Eigenvalues and Eigenfunctions of Hermitian Operators

Fluctuation:

$$
\overline{\Delta A^2}=\overline{(\hat A-\bar A)^2}=\int\psi^*(\hat A-\bar A)^2\psi\,d\tau .
$$

Since $\hat A$ is Hermitian, $\bar A$ must be real, so $\Delta\hat A=\hat A-\bar A$ is still Hermitian, then

$$
\overline{\Delta A^2}=\int\big|(\hat A-\bar A)\psi\big|^2d\tau\ge0 .
$$

If the system is in a special state with $\overline{\Delta A^2}=0$, measuring $A$ has only one possible outcome. If this special state function is $\psi$, then

$$
\int\big|(\hat A-\bar A)\psi\big|^2d\tau=0\ \Rightarrow\ (\hat A-\bar A)\psi=0
$$

or $\hat A\psi=\text{constant}\times\psi$, i.e.

>
> $$\hat A\psi_n=A_n\psi_n\qquad(A_n:\ \text{eigenvalue},\ \psi_n:\ \text{eigenstate}).$$
>

$\psi_n$ must also satisfy some physical requirements. $\bar A=(\psi_n,\hat A\psi_n)=A_n(\psi_n,\psi_n)=A_n$ ($\psi_n$ normalized).

> **[Thm 1]**
>
> The eigenvalues of a Hermitian operator are real.

> **[Thm 2 (Orthogonality Theorem)]**
>
> Eigenfunctions of a Hermitian operator belonging to different eigenvalues are mutually orthogonal.

*Proof.* Let $\hat A\psi_m=A_m\psi_m$, $\hat A\psi_n=A_n\psi_n$, $A_m\ne A_n$. Taking the complex conjugate, $\hat A^*\psi_m^*=A_m^*\psi_m^*=A_m\psi_m^*$, so

$$
(\hat A\psi_m,\psi_n)=A_m(\psi_m,\psi_n),
$$

while the left-hand side $=(\psi_m,\hat A\psi_n)=A_n(\psi_m,\psi_n)$. Therefore $(A_m-A_n)(\psi_m,\psi_n)=0$, and since $A_m\ne A_n$, $(\psi_m,\psi_n)=0$. $\square$

**Example: the $z$ component of angular momentum**

$\hat l_z=-i\hbar\,\partial/\partial\varphi$, eigenvalue equation

$$
-i\hbar\frac{\partial}{\partial\varphi}\psi=l_z'\psi\ \Rightarrow\ \frac{\partial\ln\psi}{\partial\varphi}=\frac{i\,l_z'}{\hbar},\qquad \ln\psi=\frac{i\,l_z'}{\hbar}\varphi+C',\qquad \psi=C\,e^{i l_z'\varphi/\hbar},
$$

$C$ is a normalization constant.

Boundary condition: when $\varphi\to\varphi+2\pi$, the system returns to its original position, $\psi(\varphi+2\pi)=\psi(\varphi)$,

$$
\Rightarrow\ e^{i l_z'2\pi/\hbar}=1,\qquad\text{i.e.}\quad l_z'=m\hbar,\quad m=0,\pm1,\pm2,\cdots
$$

i.e. the eigenvalues of $l_z'$ are quantized (fixed by the boundary condition). The corresponding eigenstates are $\psi=C\,e^{im\varphi}$. Normalization:

$$
\int_0^{2\pi}|\psi|^2d\varphi=|C|^2\,2\pi=1,\qquad C=\frac{1}{\sqrt{2\pi}},
$$

i.e.

$$
\psi_m(\varphi)=\frac{1}{\sqrt{2\pi}}e^{im\varphi},\qquad m=0,\pm1,\pm2,\cdots
$$

Orthonormality $(\psi_m,\psi_n)=\delta_{mn}$ is easy to verify.

**Example: planar rotor: energy eigenvalues and eigenstates**

Consider a planar rotor rotating about the $z$ axis; its Hamiltonian is

$$
\hat H=\frac{\hat l_z^2}{2I}=-\frac{\hbar^2}{2I}\frac{\partial^2}{\partial\varphi^2}\qquad\text{(the Hamiltonian is a special Hermitian operator)}
$$

Energy eigenvalue equation

$$
-\frac{\hbar^2}{2I}\frac{\partial^2}{\partial\varphi^2}\psi=E\psi\ \Rightarrow\ \frac{\partial^2\psi}{\partial\varphi^2}=-\frac{2IE}{\hbar^2}\psi .
$$

It is easy to verify that $\psi=C\,e^{\pm i\sqrt{2IE/\hbar^2}\,\varphi}$,

$$
\psi(\varphi+2\pi)=\psi(\varphi)\ \Rightarrow\ \sqrt{\frac{2IE}{\hbar^2}}=\frac{l_z'}{\hbar}=m,\quad m=0,\pm1,\cdots,\qquad E_m=\frac{m^2\hbar^2}{2I},
$$

the same as in the previous example.

$E_m$ depends only on $m^2$: for one energy eigenvalue $E_m$ there are two eigenstates, namely $\psi_m=\frac{1}{\sqrt{2\pi}}e^{\pm i|m|\varphi}$ $\Rightarrow$ the levels are doubly degenerate.

The solutions of $\hat H\psi=E\psi$ can also be taken as $\sin m\varphi$, $\cos m\varphi$. Energy eigenvalue problems have level degeneracy. For example, $E_m$ has $\psi\sim e^{im\varphi},e^{-im\varphi}$, so $\frac12e^{im\varphi}+\frac12e^{-im\varphi}=\cos m\varphi$ is a linear superposition within the same eigenvalue and satisfies $\hat H\psi=E_m\psi$.

But $\sin m\varphi$, $\cos m\varphi$ are not eigenstates of $\hat l_z$! $\Rightarrow$ We can use **other observables** to **classify** the energy eigenstates!

**Example: momentum $\hat p_x=-i\hbar\,\partial/\partial x$**

Eigenvalue equation $\hat p_x\psi=p_x'\psi$:

$$
\Rightarrow\ -i\hbar\frac{\partial}{\partial x}\psi=p_x'\psi\ \Rightarrow\ \psi=C\,e^{ip_x'x/\hbar}.
$$

If the particle's position is unrestricted, $p_x'$ can take any real value

$$
\Big(\hat p_x^\dagger=\widetilde{(\hat p_x^*)}=\widetilde{\Big(i\hbar\frac{\partial}{\partial x}\Big)}=-i\hbar\frac{\partial}{\partial x}=\hat p_x,\ \text{Hermitian operator}\Big).
$$

$\psi=C\,e^{ip_x'x/\hbar}$ is a plane wave and cannot be normalized. But by convention one takes

$$
\psi_{p_x'}(x)=\frac{1}{\sqrt{2\pi\hbar}}e^{ip_x'x/\hbar},\qquad\text{s.t.}\quad \int_{-\infty}^{+\infty}\psi_{p_x'}^*\,\psi_{p_x''}\,dx=\delta(p_x'-p_x'') .
$$

**Example: 1D free particle: energy eigenstates**

$$
\hat H\psi=E\psi\ \Rightarrow\ -\frac{\hbar^2}{2m}\frac{\partial^2}{\partial x^2}\psi=E\psi\ \Rightarrow\ \psi_E(x)\sim e^{\pm ikx},\qquad k=\sqrt{2mE}/\hbar,
$$

$$
E=\frac{\hbar^2k^2}{2m}=\frac{2\pi^2p_x'^2}{m},
$$

so doubly degenerate states appear.

### Degeneracy and Simultaneous Eigenfunctions

Eigenvalue problems of observables (e.g. energy) often show **degenerate eigenstates** (related to the symmetry of the system):

$$
\hat A\psi_{n\alpha}=A_n\psi_{n\alpha},\qquad \alpha=1,2,\cdots,f_n .
$$

The eigenvalue $A_n$ has $f_n$ eigenstates: $f_n$-fold degeneracy. One can show that suitable linear combinations make them mutually orthogonal. Let

$$
\phi_{n\beta}=\sum_{\alpha=1}^{f_n}a_{\beta\alpha}\psi_{n\alpha}\qquad\text{(}a_{\beta\alpha}\text{: coefficients)},
$$

and choose $a_{\beta\alpha}$ s.t. $(\phi_{n\beta},\phi_{n\beta'})=\delta_{\beta\beta'}$. This imposes $\frac12f_n(f_n-1)+f_n=\frac12f_n(f_n+1)$ conditions, while the coefficients $a_{\beta\alpha}$ number $f_n^2$, so orthonormal degenerate states can always be found. In linear algebra one usually uses Gram–Schmidt orthogonalization.

In common problems, besides $\hat A$, another observable $\hat B$ can be used to classify the eigenvalues, e.g. $\hat H$ together with $\hat p_x$ or $\hat l_z$. The orthogonality problem is then **solved automatically** (the states share the same eigenvalue of $\hat A$ but have different eigenvalues of $\hat B$, and states with different eigenvalues of $\hat B$, $\psi$, are orthogonal).

This brings in **simultaneous eigenstates** of several observables. e.g. $\hat H$ and $\hat l_z$, $\hat H$ and $\hat p_x$ have state functions $\psi$ in which both are simultaneously definite.

### 4.3 Simultaneous Eigenfunctions

In an eigenstate of $\hat A$, $\psi_A$, the measured value of $A$ has **no fluctuation**.

Q: Then what happens if, in $\psi_A$, we measure $\hat B$? Is it also fluctuation-free?

A: Not necessarily; e.g. $x$ and $p_x$ obey an uncertainty relation.

**Analysis**: if there are different observables $A$, $B$. Consider

$$
I(\xi)=\int\big|\xi\hat A\psi+i\hat B\psi\big|^2d\tau\ge0,\qquad \psi:\ \forall\ \text{quantum state},\quad \xi:\ \forall\ \text{real parameter}.
$$

$\hat A$ and $\hat B$ are both Hermitian (their mean values must be real),

$$
\begin{aligned}
I(\xi)&=(\xi\hat A\psi+i\hat B\psi,\ \xi\hat A\psi+i\hat B\psi)\\
&=\xi^2(\hat A\psi,\hat A\psi)+i\xi(\hat A\psi,\hat B\psi)-i\xi(\hat B\psi,\hat A\psi)+(\hat B\psi,\hat B\psi)\\
&=\xi^2(\psi,\hat A^2\psi)+i\xi\big(\psi,[\hat A,\hat B]\psi\big)+(\psi,\hat B^2\psi)\qquad(\hat A,\hat B\ \text{Hermite}).
\end{aligned}
$$

Introduce $\hat C=[\hat A,\hat B]/i$. Because

$$
\hat C^\dagger=\Big(\frac{\hat A\hat B-\hat B\hat A}{i}\Big)^\dagger=\frac{\hat B^\dagger\hat A^\dagger-\hat A^\dagger\hat B^\dagger}{-i}=\frac{\hat B\hat A-\hat A\hat B}{-i}=\frac{\hat A\hat B-\hat B\hat A}{i}=\hat C \qquad(\hat A,\hat B\ \text{Hermite}),
$$

$\hat C$ is Hermitian, then $\bar C$ is real.

$$
\begin{aligned}
I(\xi)&=\xi^2\,\overline{A^2}-\xi\,\bar C+\overline{B^2}\\
&=\overline{A^2}\Big(\xi-\frac{\bar C}{2\overline{A^2}}\Big)^2+\Big(\overline{B^2}-\frac{\bar C^2}{4\overline{A^2}}\Big)\ge0 .
\end{aligned}
$$

Since $\xi$ is arbitrary, let

$$
I(\xi)_{\min}=I\Big(\xi=\frac{\bar C}{2\overline{A^2}}\Big)=\overline{B^2}-\frac{\bar C^2}{4\overline{A^2}}\ge0
$$

($\hat C$ Hermitian, $\bar C$ real, so this $\xi$ is real), i.e. $\overline{A^2}\cdot\overline{B^2}\ge\frac14\bar C^2$, written as

$$
\sqrt{\overline{A^2}\cdot\overline{B^2}}\ge\frac12|\bar C|=\frac12\big|\overline{[\hat A,\hat B]}\big|\qquad\text{(}|\cdot|\text{: modulus)}.
$$

This holds for any Hermitian operators $\hat A$, $\hat B$. Let

$$
\hat A\to\Delta\hat A=\hat A-\bar A,\qquad \hat B\to\Delta\hat B=\hat B-\bar B,
$$

then

$$
\sqrt{\overline{(\Delta A)^2}\cdot\overline{(\Delta B)^2}}\ge\frac12\big|\overline{[\hat A,\hat B]}\big| ,
$$

often abbreviated as

> **[Uncertainty Relation]**
> 
> $$\Delta A\cdot\Delta B\ge\frac12\big|\overline{[\hat A,\hat B]}\big|$$
>

i.e. the **uncertainty relation**.

$\hat A=x$, $\hat B=\hat p_x$, $[x,p_x]=i\hbar$, then

$$
\Delta x\cdot\Delta p_x\ge\frac12\big|[x,p_x]\big|=\frac{\hbar}{2}=\frac{h}{4\pi}.
$$

Hence if $A$, $B$ do not commute, then $\Delta A$, $\Delta B$ cannot both vanish, i.e. $A$ and $B$ cannot be measured simultaneously (special states with $\overline{[\hat A,\hat B]}=0$ may be exceptions).

If $[\hat A,\hat B]=0$, then $\exists\,\psi$ s.t. $\Delta A=0$ & $\Delta B=0$ hold simultaneously, i.e. their **simultaneous eigenstates** can be found.

**Example: common eigenstates of the momentum $\hat{\vec p}(\hat p_x,\hat p_y,\hat p_z)$**

$[\hat p_\alpha,\hat p_\beta]=0$, so $(\hat p_x,\hat p_y,\hat p_z)$ can have simultaneous eigenstates, namely plane waves

$$
\psi_{\vec p}(\vec r)=\psi_{p_x}(x)\psi_{p_y}(y)\psi_{p_z}(z)=\frac{1}{(2\pi\hbar)^{3/2}}e^{i(p_xx+p_yy+p_zz)/\hbar}=\frac{1}{(2\pi\hbar)^{3/2}}e^{i\vec p\cdot\vec r/\hbar},
$$

corresponding to the eigenvalue $\vec p(p_x,p_y,p_z)$.

**Example: common eigenstates of $\vec r(x,y,z)$**

Since $[x_\alpha,x_\beta]=0$,

$$
x\psi=x_0\psi,\qquad (x-x_0)\psi=0\quad\&\quad\int|\psi|^2dx=1\ \Rightarrow\ \psi=\delta(x-x_0).
$$

Then

$$
\psi_{x_0y_0z_0}(\vec r)=\delta(\vec r-\vec r_0)=\delta(x-x_0)\,\delta(y-y_0)\,\delta(z-z_0).
$$

**Uncertainty principle**:

$$
\Delta A\,\Delta B\ge\frac12\big|\langle \psi|[A,B]|\psi\rangle\big|,
$$

where

$$
\Delta X=\sqrt{\langle \psi|X^2|\psi\rangle-\langle \psi|X|\psi\rangle^2}=\sqrt{\overline{X^2}-\bar X^2}
$$

is the uncertainty (root-mean-square deviation) of $X$.

**4.3.2 Simultaneous eigenstates of $(\hat l^2,\hat l_z)$, spherical harmonics**

The three components of angular momentum do not commute and in general have no simultaneous eigenstates. But since $[\hat l^2,\hat l_\alpha]=0$ ($\alpha=x,y,z$), simultaneous eigenstates of $\hat l^2$ and $\hat l_\alpha$ can be found.

Spherical coordinates:

$$
\hat l^2=-\hbar^2\Big[\frac{1}{\sin\theta}\frac{\partial}{\partial\theta}\sin\theta\frac{\partial}{\partial\theta}+\frac{1}{\sin^2\theta}\frac{\partial^2}{\partial\varphi^2}\Big]=-\frac{\hbar^2}{\sin\theta}\frac{\partial}{\partial\theta}\sin\theta\frac{\partial}{\partial\theta}+\frac{1}{\sin^2\theta}\hat l_z^2 .
$$

Since $[\hat l^2,\hat l_z]=0$, the eigenfunctions of $\hat l^2$ can be chosen as eigenfunctions of $\hat l_z$

$$
\psi_m(\varphi)=\frac{1}{\sqrt{2\pi}}e^{im\varphi},\qquad m=0,\pm1,\cdots
$$

The eigenfunctions of $\hat l^2$ then separate variables: let $Y(\theta,\varphi)=\Theta(\theta)\psi_m(\varphi)$ and substitute into the eigenvalue equation

$$
\hat l^2\,Y(\theta,\varphi)=\lambda\hbar^2\,Y(\theta,\varphi),
$$

where $\lambda\hbar^2$ is the eigenvalue of $\hat l^2$. Then

$$
\begin{aligned}
&-\frac{\hbar^2}{\sin\theta}\frac{d}{d\theta}\Big(\sin\theta\frac{d}{d\theta}\Theta(\theta)\psi_m(\varphi)\Big)+\frac{1}{\sin^2\theta}\hat l_z^2\,\Theta(\theta)\psi_m(\varphi)=\lambda\hbar^2\,\Theta(\theta)\psi_m(\varphi)\\
\Rightarrow\ &-\frac{\hbar^2}{\sin\theta}\frac{d}{d\theta}\Big(\sin\theta\frac{d}{d\theta}\Theta\Big)\psi_m(\varphi)+\frac{m^2\hbar^2\psi_m(\varphi)}{\sin^2\theta}\Theta(\theta)=\lambda\hbar^2\,\Theta(\theta)\psi_m(\varphi)\\
\Rightarrow\ &\frac{1}{\sin\theta}\frac{d}{d\theta}\Big(\frac{\sin^2\theta}{\sin\theta}\frac{d}{d\theta}\Theta\Big)+\Big(\lambda-\frac{m^2}{\sin^2\theta}\Big)\Theta=0,\qquad 0\le\theta\le\pi .
\end{aligned}
$$

Let $\xi=\cos\theta$ ($|\xi|\le1$), then

$$
\frac{d}{d\xi}\Big((1-\xi^2)\frac{d\Theta}{d\xi}\Big)+\Big(\lambda-\frac{m^2}{1-\xi^2}\Big)\Theta=0,
$$

i.e.

$$
(1-\xi^2)\frac{d^2\Theta}{d\xi^2}-2\xi\frac{d\Theta}{d\xi}+\Big(\lambda-\frac{m^2}{1-\xi^2}\Big)\Theta=0 .
$$

This is the **associated Legendre equation**.

One can show that when $\lambda=l(l+1)$, $l=0,1,2,\cdots$, the equation has polynomial solutions (the other solution is an infinite series).

When $m=0$, the equation above becomes the Legendre equation. Solve the Legendre equation by the series method

$$
(1-x^2)y''-2xy'+\lambda y=0 .
$$

Let $y=\sum_{k=0}^\infty c_kx^k$, then

$$
\begin{aligned}
&(1-x^2)\sum_{k=0}^\infty k(k-1)c_kx^{k-2}-2x\sum_{k=0}^\infty kc_kx^{k-1}+\lambda\sum_{k=0}^\infty c_kx^k=0\\
\Rightarrow\ &\sum_{k=0}^\infty(k+1)(k+2)c_{k+2}x^k-\sum_{k=0}^\infty k(k-1)c_kx^k-\sum_{k=0}^\infty2kc_kx^k+\sum_{k=0}^\infty\lambda c_kx^k=0\\
\Rightarrow\ &\sum_{k=0}^\infty\big[(k+1)(k+2)c_{k+2}-\big(k(k-1)+2k-\lambda\big)c_k\big]x^k=0\\
\Rightarrow\ &(k+1)(k+2)c_{k+2}=\big[k(k+1)-\lambda\big]c_k\\
\Rightarrow\ &c_{k+2}=\frac{k(k+1)-\lambda}{(k+1)(k+2)}c_k ,
\end{aligned}
$$

$c_0\to c_2\to c_4\to\cdots$, $c_1\to c_3\to\cdots$, giving two linearly independent solutions

$$
\begin{cases} y_1(x)=c_0+c_2x^2+c_4x^4+\cdots\\ y_2(x)=c_1x+c_3x^3+c_5x^5+\cdots \end{cases}
$$

Consider their behavior near the regular singular points ($x=\pm1$):

$$
k\to\infty:\quad \frac{c_{k+2}}{c_k}\sim\frac{k}{k+2}\sim1-\frac2k .
$$

For $k=2m$, $\dfrac{c_{k+2}}{c_k}\sim1-\dfrac1m$, which is the same ratio of adjacent coefficients as in the Taylor expansion of

$$
\ln(1-x^2)=\sum_{m=1}^\infty-\frac1m x^{2m}\qquad\Big(\ln(1-x)\sim\sum_{m=1}^\infty-\frac1mx^m\Big)
$$

Then $|x|\to1$, $y_1(x)\to C\ln(1-x^2)\to\infty$. Likewise $y_2(x)\to\infty$. Such solutions **do not satisfy the boundedness condition**, then the series must terminate $\Rightarrow$ a finite polynomial.

When $\lambda=l(l+1)$, $l=0,1,2,\cdots$, the coefficients $c_{l+2},c_{l+4},\cdots$ all vanish, and one of $y_1$, $y_2$ terminates as a polynomial of degree $l$: $l$ odd $\Rightarrow$ $y_2$ terminates; $l$ even $\Rightarrow$ $y_1$ terminates.

Usually the coefficient of the highest-order term $x^l$ is set to

$$
c_l=\frac{(2l)!}{2^l\,(l!)^2},
$$

then

> **[Legendre Polynomials]**
> 
> $$P_l(x)=\sum_{k=0}^{[l/2]}\frac{(-1)^k(2l-2k)!}{2^l\,k!\,(l-k)!\,(l-2k)!}\,x^{l-2k}$$
>

Obviously $P_l(-x)=(-1)^lP_l(x)$: $l$ odd $\Rightarrow$ $P_l$ is an odd function; $l$ even $\Rightarrow$ $P_l$ is an even function.

$$
P_0(x)=1,\qquad P_1(x)=x,\qquad P_2(x)=\frac12(3x^2-1),\qquad P_3(x)=\frac52x^3-\frac32x .
$$

$$
P_l(x)=\frac{1}{2^l\,l!}\frac{d^l}{dx^l}(x^2-1)^l\qquad\text{(Rodrigues)}
$$

Generating function

$$
\big[1-2xt+t^2\big]^{-1/2}=\sum_{l=0}^\infty P_l(x)\,t^l .
$$

There is an orthogonality formula for $P_l(x)$

$$
\int_{-1}^{+1}P_l(x)P_{l'}(x)\,dx=\frac{2}{2l+1}\delta_{ll'} .
$$

**Recurrence relations of $P_l$**

$$
\begin{aligned}
&(l+1)P_{l+1}-(2l+1)xP_l+lP_{l-1}=0,\\
&xP_l'-P_{l-1}'=lP_l,\\
&P_{l+1}'=xP_l'+(l+1)P_l,\\
&P_{l+1}'-P_{l-1}'=(2l+1)P_l,\\
&(x^2-1)P_l'=xlP_l-lP_{l-1},\\
&(2l+1)(x^2-1)P_l'=l(l+1)(P_{l+1}-P_{l-1}).
\end{aligned}
$$

**Associated Legendre polynomials**

$$
(1-x^2)y''-2xy'+\Big(\lambda-\frac{m^2}{1-x^2}\Big)y=0 .
$$

Behavior near $x=+1$: let $z=1-x$,

$$
z(2-z)\frac{d^2y}{dz^2}+2(1-z)\frac{dy}{dz}+\Big(\lambda-\frac{m^2}{z(2-z)}\Big)y=0
$$

$$
\Rightarrow\ \frac{d^2y}{dz^2}+\frac{2(1-z)}{z(2-z)}\frac{dy}{dz}+\Big[\frac{\lambda}{z(2-z)}-\frac{m^2}{z^2(2-z)^2}\Big]y=0 .
$$

For $z\approx0$, the equation above becomes

$$
\frac{d^2y}{dz^2}+\frac1z\frac{dy}{dz}-\frac{m^2}{4z^2}y=0 .
$$

Let $y=z^s$, giving $s(s-1)+s-\frac{m^2}{4}=0$, so $s=\pm\frac{|m|}{2}$. But when $z\approx0$, $y\propto z^{-|m|/2}\to\infty$; then for $z\approx0$

$$
y\propto z^{|m|/2}=(1-x)^{|m|/2} .
$$

Likewise, at $x=-1$, $y\propto(1+x)^{|m|/2}$. We can write the solution as

$$
y=(1+x)^{|m|/2}(1-x)^{|m|/2}v(x)=(1-x^2)^{|m|/2}v(x),
$$

Substitute it, and write $a=|m|/2$,

$$
\begin{aligned}
\Rightarrow\ &(1-x^2)\frac{d^2}{dx^2}\big((1-x^2)^{a}v(x)\big)-2x\frac{d}{dx}\big((1-x^2)^{a}v(x)\big)+\Big(\lambda-\frac{m^2}{1-x^2}\Big)(1-x^2)^{a}v(x)=0\\
\Rightarrow\ &(1-x^2)\frac{d}{dx}\Big(\frac{|m|}{2}(1-x^2)^{a-1}(-2x)v(x)+(1-x^2)^{a}v'(x)\Big)\\
&-2x\Big(\frac{|m|}{2}(1-x^2)^{a-1}(-2x)v(x)+(1-x^2)^{a}v'(x)\Big)+\Big(\lambda-\frac{m^2}{1-x^2}\Big)(1-x^2)^{a}v(x)=0\\
\Rightarrow\ &(1-x^2)\Big[\frac{|m|}{2}\frac{|m|-2}{2}(1-x^2)^{a-2}(-2x)^2v(x)+\frac{|m|}{2}(1-x^2)^{a-1}(-2)v(x)\\
&\quad+\frac{|m|}{2}(1-x^2)^{a-1}(-2x)v'(x)+\frac{|m|}{2}(1-x^2)^{a-1}(-2x)v'(x)+(1-x^2)^{a}v''(x)\Big]\\
&-2x\Big(\frac{|m|}{2}(1-x^2)^{a-1}(-2x)v(x)+(1-x^2)^{a}v'(x)\Big)+\Big(\lambda-\frac{m^2}{1-x^2}\Big)(1-x^2)^{a}v(x)=0 .
\end{aligned}
$$

Collecting terms in $v$, $v'$, $v''$:

$$
\begin{aligned}
&\Big[\big(m^2{-2|m|}\big)(1-x^2)^{a-1}x^2-|m|(1-x^2)^{a}{+2|m|}\,x^2(1-x^2)^{a-1}+\lambda(1-x^2)^{a}-m^2(1-x^2)^{a-1}\Big]v(x)\\
&+\Big(-2|m|(1-x^2)^{a}x-2x(1-x^2)^{a}\Big)v'(x)+(1-x^2)^{a+1}v''(x)=0
\end{aligned}
$$

Hence

$$
\begin{aligned}
\Rightarrow\ &\big(\lambda-|m|-m^2\big)(1-x^2)^{a}v-2(|m|+1)\,x\,(1-x^2)^{a}v'+(1-x^2)(1-x^2)^{a}v''=0\\
\Rightarrow\ &(1-x^2)v''-2(|m|+1)xv'+\big[\lambda-|m|(|m|+1)\big]v=0 . \qquad(1)
\end{aligned}
$$

Differentiating with respect to $x$ gives

$$
(1-x^2)v'''-2(|m|+2)xv''+\big[\lambda-(|m|+1)(|m|+2)\big]v'=0 . \qquad(2)
$$

Comparing (1) and (2): the only change is $|m|\to(|m|+1)$, $v\to v'$. For $m=0$, (1) is exactly the Legendre equation, then (1) can be obtained by differentiating the Legendre equation $|m|$ times, then

$$
v(x)=\frac{d^{|m|}}{dx^{|m|}}P_l(x),
$$

then

>
> $$P_l^{|m|}(x)=(1-x^2)^{|m|/2}\frac{d^{|m|}}{dx^{|m|}}P_l(x) .$$
>

From the Rodrigues formula $P_l(x)=\frac{1}{2^l\,l!}\frac{d^l}{dx^l}(x^2-1)^l$, for $m\ge0$,

$$
\Rightarrow\ P_l^{|m|}=\frac{1}{2^l\,l!}(1-x^2)^{|m|/2}\frac{d^{m+l}}{dx^{m+l}}(x^2-1)^l .
$$

One can show

$$
P_l^{-m}(x)=(-1)^m\frac{(l-m)!}{(l+m)!}P_l^m(x) .
$$

Orthogonality

$$
\int_{-1}^{+1}P_l^m(x)P_{l'}^m(x)\,dx=\frac{(l+m)!}{(l-m)!}\frac{2}{2l+1}\delta_{ll'} .
$$

**Spherical harmonics**

> **[Spherical Harmonics]**
> 
> $$Y_{lm}(\theta,\varphi)=(-1)^m\sqrt{\frac{2l+1}{4\pi}\frac{(l-m)!}{(l+m)!}}\,P_l^m(\cos\theta)\,e^{im\varphi},\qquad l=0,1,2,\cdots,\quad m=l,l-1,\cdots,-l$$
>

are called **spherical harmonics** (spherical harmonic functions); they are the simultaneous eigenfunctions of $(\hat l^2,\hat l_z)$.

## References

1.  曾谨言. *量子力学教程*. 北京: 科学出版社.
