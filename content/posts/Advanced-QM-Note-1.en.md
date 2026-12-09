---
title: "😢Advanced Quantum Mechanics Note (1) | Relativistic Quantum Mechanics"
date: 2021-12-30T10:24:30+08:00
draft: false
math: true
tags: ["Quantum Mechanics", "Advanced Quantum Mechanics", "Handwritten Notes"]
categories: ["Physics Notes"]
---

Done with the cold-atom exam, time to start reviewing (well, previewing) Advanced QM～

<!--more-->

Step one: learn the K-G equation and the Dirac equation first～

This note mainly covers:

+ Introduction of the Klein-Gordon equation and its problems

+ Introduction of the Dirac equation, its symmetries and its intrinsic degrees of freedom

+ Covariance of the Dirac equation and the Lorentz transformation of the Dirac Spinor

+ Non-relativistic limit of the Dirac equation, the central-field problem and the derivation of the fine structure

It's almost 2022, so let me wish everyone a happy 2023 in advance～

**Handwritten original (PDF):** [aqm_01_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/aqm_01/aqm_01_handwritten.pdf)

**LaTeX typeset version (PDF):** [aqm_01_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/aqm_01/aqm_01_latex.pdf)

> Originally published on Zhihu (in Chinese): <https://zhuanlan.zhihu.com/p/451532972>

---

## 1　Relativistic QM

**Natural units**: $\hbar=c=1$.

## Relativistic Equation of Motion: Klein–Gordon Eqn.

$$
E=\frac{\vec{p}^{\,2}}{2m}\ \Longrightarrow\ E^2=\vec{p}^{\,2}+m^2 .
$$

Quantization: $\hat E=i\partial_t$, $\hat{\vec{p}}=-i\nabla$. This gives

$$
-\partial_t^2\varphi(x)=(-\nabla^2+m^2)\varphi(x).
$$

Covariant form

$$
(\partial_\mu\partial^\mu+m^2)\varphi(x)=0,\qquad (\Box^2+m^2)\varphi=0\quad\text{(K-G Eqn.)}
$$

Here

$$
\partial_\mu\equiv\frac{\partial}{\partial x^\mu}=(\partial_t,-\nabla),\qquad \partial^\mu\equiv\frac{\partial}{\partial x_\mu}=(\partial_t,\nabla),
$$

$$
g_{\mu\nu}=g^{\mu\nu}=\mathrm{diag}(1,-1,-1,-1),\qquad \partial^\mu\partial_\mu=\partial_t^2-\nabla^2 .
$$

## The Non-Positive-Definite Probability Difficulty of the K-G Equation

$$
\begin{cases} \varphi^*(\partial_\mu\partial^\mu+m^2)\varphi=0\\ \big[(\partial_\mu\partial^\mu+m^2)\varphi^*\big]\varphi=0 \end{cases}
$$

$\Rightarrow$ subtract

$$
\varphi^*(\partial_\mu\partial^\mu\varphi)-(\partial_\mu\partial^\mu\varphi^*)\varphi =\partial_\mu\big[\varphi^*\partial^\mu\varphi-\varphi\,\partial^\mu\varphi^*\big]=0 .
$$

$$
\begin{cases} \partial_\mu j^\mu=0, & j^\mu=\dfrac{i}{2m}(\varphi^*\partial^\mu\varphi-\varphi\,\partial^\mu\varphi^*)\\[6pt] \partial^\mu j_\mu=0, & j_\mu=\dfrac{i}{2m}(\varphi^*\partial_\mu\varphi-\varphi\,\partial_\mu\varphi^*) \end{cases} \ \Longleftrightarrow\ \partial_tj_0+\partial_ij_i=\partial_tj_0+\nabla\cdot\vec{j}=0 .
$$

$$
\rho=j_0=\frac{i}{2m}(\varphi^*\partial_t\varphi-\varphi\,\partial_t\varphi^*),\qquad \vec{j}=-\frac{i}{2m}(\varphi^*\nabla\varphi-\varphi\nabla\varphi^*).
$$

In the non-relativistic case $\rho=\varphi^*\varphi$, positive definite.

The K-G Eqn. is second order; $\varphi$ and $\partial_t\varphi$ are independent initial conditions, so one can have $\rho(0)<0$ (not positive definite).

## The Negative-Energy Difficulty of the K-G Eqn.

$$
(\partial_\mu\partial^\mu+m^2)\varphi(x)=0
$$

Free-space plane-wave solution $\varphi(x)=e^{-ip^\mu x_\mu}=e^{-i(Et-\vec{p}\cdot\vec{x})}$, where $E^2=\vec{p}^{\,2}+m^2$, so negative energy $E=\pm\sqrt{\vec{p}^{\,2}+m^2}$ is possible.

## 2　Dirac Eqn.

We want a first-order equation, so that there is no negative-probability problem:

$$
E=\vec{\alpha}\cdot\vec{p}+\beta m .
$$

To satisfy $E^2=\vec{p}^{\,2}+m^2$, $\beta$ and $\vec{\alpha}$ must be matrices. Quantization:

$$
(i\partial_t+i\vec{\alpha}\cdot\nabla-\beta m)\psi=0 .
$$

$\alpha,\beta$ are matrices $\Rightarrow$ $\psi$ is also a column matrix, the **spinor wave function**. Multiply from the left by $\beta$:

$$
(i\beta\partial_t+i\beta\vec{\alpha}\cdot\nabla-\beta^2m)\psi=0 .
$$

**$\gamma$ matrices** (gamma matrices): $\gamma_\mu=(\gamma_0,\vec{\gamma})=(\beta,\beta\vec{\alpha})$, and set $\gamma_0^2=1$; this turns into the Dirac equation

> **[Dirac equation]**
> 
> $$(i\gamma_\mu\partial^\mu-m)\psi=0$$
>

## $\gamma$ Matrix Property ①: $\{\gamma_\mu,\gamma_\nu\}=2g_{\mu\nu}\,(\otimes I)$

Guarantees the K-G Eqn., or the relativistic dispersion relation.

Act with $(i\gamma_\mu\partial^\mu+m)$ on the Dirac Eqn.:

$$
(i\gamma_\mu\partial^\mu+m)(i\gamma_\nu\partial^\nu-m)\psi=0 \ \Rightarrow\ (\gamma_\mu\gamma_\nu\partial^\mu\partial^\nu+m^2)\psi=0
$$

(the $\gamma$ matrices do not depend on the spacetime coordinates)

$$
\Big(\frac12\{\gamma_\mu,\gamma_\nu\}\partial^\mu\partial^\nu+m^2\Big)\psi=0 .
$$

Compare with the K-G equation $(\partial_\mu\partial^\mu+m^2)\psi=0$ $\Rightarrow$ $\{\gamma_\mu,\gamma_\nu\}=2g_{\mu\nu}$.

$\psi$ is always a spinor wave function with 4 components, which shows that every component of $\psi$ satisfies the K-G equation, and there are also components with negative probability and negative energy: **the Dirac equation still has the negative-energy difficulty**.

Then $\{\gamma_0,\gamma_0\}=2\gamma_0^2=2g_{00}=2$, which satisfies the premise $\gamma_0^2=1$.

## $\gamma$ Matrix Property ②: $\gamma_\mu^\dagger=\gamma_0\gamma_\mu\gamma_0$

Guarantees Hermiticity of $\hat H$.

To ensure that $\hat H$ is a Hermitian operator (recall the dispersion relation $E=\vec{\alpha}\cdot\vec{p}+\beta m$):

$$
\hat H=\vec{\alpha}\cdot\vec{p}+\beta m=\gamma_0\vec{\gamma}\cdot\vec{p}+\gamma_0m, \qquad \text{}\gamma_0\vec{\gamma}=\gamma_0\beta\vec{\alpha}=\vec{\alpha},\ \ \gamma_0=\beta\text{}
$$

Then

$$
\hat H^\dagger=\vec{\gamma}^\dagger\gamma_0^\dagger\cdot\vec{p}+\gamma_0^\dagger m=\hat H
$$

(each component is a matrix; the components of $\vec{p}$ are treated as scalars), giving

$$
\gamma_0^\dagger=\gamma_0,\qquad \vec{\gamma}^\dagger\gamma_0^\dagger=\gamma_0\vec{\gamma}\ \Longleftrightarrow\ \gamma_0\vec{\gamma}^\dagger\gamma_0=\vec{\gamma},
$$

or written as $\gamma_0\gamma_\mu\gamma_0=\gamma_\mu^\dagger$.

> **[Summary]**
>
> $\gamma_\mu=(\gamma_0,\vec{\gamma})$, whose components are matrices in the intrinsic (Dirac) space, satisfying
> 
> $$\{\gamma_\mu,\gamma_\nu\}=2g_{\mu\nu},\qquad \gamma_\mu^\dagger=\gamma_0\gamma_\mu\gamma_0 .$$
>

$\Downarrow$

$$
\gamma_0^2=1,\qquad \gamma_1^2=\gamma_2^2=\gamma_3^2=-1,\qquad \gamma^\mu\gamma_\mu=\gamma_0^2-\vec{\gamma}^{\,2}=4 .
$$

Trick: use the commutation relations to obtain $\gamma^\mu\gamma_\mu$.

$$
\begin{aligned} \gamma^\mu\gamma^\nu\gamma_\mu&=(2g^{\mu\nu}-\gamma^\nu\gamma^\mu)\gamma_\mu=-2\gamma^\nu,\\ \gamma^\mu\gamma^\nu\gamma^\rho\gamma_\mu&=(2g^{\mu\nu}-\gamma^\nu\gamma^\mu)\gamma^\rho\gamma_\mu =2\gamma^\rho\gamma^\nu-\gamma^\nu(2g^{\mu\rho}-\gamma^\rho\gamma^\mu)\gamma_\mu\\ &=2\gamma^\rho\gamma^\nu-2\gamma^\nu\gamma^\rho+4\gamma^\nu\gamma^\rho=2\{\gamma^\rho,\gamma^\nu\}=4g^{\rho\nu},\\ \gamma^\mu\gamma^\nu\gamma^\rho\gamma^\sigma\gamma_\mu&=-2\gamma^\sigma\gamma^\rho\gamma^\nu,\qquad\cdots \end{aligned}
$$

## Explicit Form of the $\gamma$ Matrices in Some Representations

The above discussed the algebraic properties of the $\gamma$ matrices; now the $\gamma$-matrices can be written in the **chiral representation** as follows (order 4 corresponds to $4\times4$; lower orders can be matched with Pauli matrices):

$$
\gamma_0=\begin{pmatrix}0&-I\\-I&0\end{pmatrix},\qquad \vec{\gamma}=\begin{pmatrix}0&\vec{\sigma}\\-\vec{\sigma}&0\end{pmatrix},\qquad \gamma_0\vec{\gamma}=\begin{pmatrix}\vec{\sigma}&0\\0&-\vec{\sigma}\end{pmatrix}.
$$

Here $\psi$ corresponds to a 4-dimensional spinor.

## 3　Positive-Definite Probability of the Dirac Eqn.

$\overleftarrow{\partial}{}^\mu$ denotes acting to the left.

$$
(i\gamma_\mu\partial^\mu-m)\psi=0\quad\xrightarrow{\ \text{h.c.}\ }\quad \psi^\dagger(-i\gamma_0\gamma_\mu\gamma_0\overleftarrow{\partial}{}^\mu-m)=0
$$

or $(\partial^\mu\psi^\dagger)(-i\gamma_0\gamma_\mu\gamma_0)-\psi^\dagger m=0$.

Let $\bar\psi=\psi^\dagger\gamma_0$, so that

$$
\bar\psi(i\gamma_\mu\overleftarrow{\partial}{}^\mu\gamma^0+m\gamma^0)=0
$$

The exchange here (of $\overleftarrow{\partial}{}^\mu$ and $\gamma^0$) is natural: the matrix acts on the Dirac space, while $\overleftarrow{\partial}{}^\mu$ acts on each spinor component. Multiply from the right by $\gamma^0$ $\Rightarrow$ $\bar\psi(i\gamma_\mu\overleftarrow{\partial}{}^\mu+m)=0$, similar to the conjugate of $(i\gamma_\mu\partial^\mu-m)\psi=0$. Thus

$$
\begin{cases} \bar\psi(i\gamma_\mu\overleftarrow{\partial}{}^\mu+m)\psi=0\\ \bar\psi(i\gamma_\mu\partial^\mu-m)\psi=0 \end{cases} \ \Rightarrow\ (\partial^\mu\bar\psi)\gamma_\mu\psi+\bar\psi\gamma_\mu(\partial^\mu\psi)=0 \ \Rightarrow\ \partial^\mu(\bar\psi\gamma_\mu\psi)=0 .
$$

This is the conservation of the probability current derived from the Dirac Eqn. Hence

> **[Dirac probability current]**
> 
> $$j_\mu=\bar\psi\gamma_\mu\psi\ \Rightarrow\ \partial^\mu j_\mu=0=\partial_t\rho+\nabla\cdot\vec{j},$$
> 
> $$\rho=j_0=\bar\psi\gamma_0\psi=\psi^\dagger\gamma_0\gamma_0\psi=\psi^\dagger\psi\ge0\ \ \text{(positive definite!)},\qquad \vec{j}=\bar\psi\vec{\gamma}\psi .$$
>

## 4　Spin Structure of the Dirac Eqn.

$$
\hat H=\vec{\alpha}\cdot\vec{p}+\beta m=\gamma_0\vec{\gamma}\cdot\vec{p}+\gamma_0m .
$$

**Orbital angular momentum** $\hat{\vec{L}}=\hat{\vec{x}}\times\hat{\vec{p}}$:

$$
[\hat{\vec{L}},\hat H]=[\hat{\vec{x}}\times\hat{\vec{p}},\ \gamma_0\vec{\gamma}\cdot\vec{p}+\gamma_0m]=\gamma_0\gamma_j[\hat{\vec{L}},p_j],
$$

(The $\gamma_0m$ term commutes with $\hat{\vec{L}}$, so it is dropped.)

$$
[L_i,p_j]=[\varepsilon_{ilm}x_lp_m,\ p_j]=\varepsilon_{ilm}[x_l,p_j]p_m=i\varepsilon_{ijm}p_m .
$$

Hence $[\vec{L},H]=i\gamma_0\vec{\gamma}\times\vec{p}$: the orbital A.M. is not conserved.

Using the Chiral Representation, $\vec{\Sigma}=\begin{pmatrix}\vec{\sigma}&\\&\vec{\sigma}\end{pmatrix}=\vec{\sigma}\otimes I$, so $[\vec{\Sigma},H]=-2i\gamma_0\vec{\gamma}\times\vec{p}$, hence

> **[Conservation of total angular momentum]**
> 
> $$\Big[\vec{L}+\frac{\vec{\Sigma}}{2},\ \hat H\Big]=0,\qquad \vec{s}=\frac{\vec{\Sigma}}{2}\ \text{is the spin A.M.}$$
>

$\Rightarrow$ The intrinsic space of the Dirac equation is precisely spin space. The Dirac equation automatically contains the spin structure.

## 5　Massless fermion: 2-component theorem

$$
m=0\ \Rightarrow\ \gamma^\mu\partial_\mu\psi=0\ \Rightarrow\ \gamma_0\gamma^\mu\partial_\mu\psi=0\ \Rightarrow\ \partial_t\psi+\vec{\alpha}\cdot\nabla\psi=0 .
$$

Only 3 $\alpha_i$ matrices appear. In the chiral representation $\gamma_0\vec{\gamma}=\begin{pmatrix}\vec{\sigma}&0\\0&-\vec{\sigma}\end{pmatrix}$; for $m=0$ the upper 2 components separate from the lower 2 (?)

Look at the **algebraic structure** of $\alpha$:

$$
\begin{aligned} &\{\gamma^i,\gamma^j\}=2g^{ij}=-2\delta^{ij} \ \Rightarrow\ \gamma^0\gamma^i\gamma^j\gamma^0+\gamma^0\gamma^j\gamma^i\gamma^0=-2\delta^{ij}\\ &\xrightarrow{\ \{\gamma^i,\gamma^0\}=0\ }\ (\gamma^0\gamma^i)(\gamma^0\gamma^j)+(\gamma^0\gamma^j)(\gamma^0\gamma^i)=2\delta^{ij} \ \Rightarrow\ \alpha^i\alpha^j+\alpha^j\alpha^i=2\delta^{ij}. \end{aligned}
$$

Same as $\vec{\sigma}$. So one can describe it with just a 2-component representation $\Rightarrow$ 2-component wave function:

$$
\text{}(\partial_t+\vec{\sigma}\cdot\nabla)\psi=0,\qquad \hat H=\gamma_0\vec{\gamma}\cdot\vec{p}\text{}
$$

Conserved quantities:

1.  $[\vec{p},\hat H]=0$, momentum conservation;

2.  **Helicity operator** $\dfrac{\vec{\sigma}\cdot\vec{p}}{|\vec{p}|}$, the projection of the spin onto the momentum direction:

$$
\Big[\frac{\vec{\sigma}\cdot\vec{p}}{|\vec{p}|},\hat H\Big]=0,\qquad \Big(\frac{\vec{\sigma}\cdot\vec{p}}{|\vec{p}|}\Big)^2=1\ \Rightarrow\ \text{eigenvalues}\ \pm1\ \Rightarrow\ \text{right-/left-handed fermions}.
$$

It corresponds only to the 2 components of the Chiral Repre. $\Rightarrow$ $\frac12\vec{\sigma}$ is precisely the spin.

3.  $[\hat P,\hat H]\neq0$, parity is not conserved.

## 6　Covariance of the Dirac Equation

2 spaces: spacetime & intrinsic space (it seems the Lorentz transformation does not involve the intrinsic space)

- $\partial_\mu$ is a Lorentz vector in spacetime;

- $\psi(x)$ is a spinor in the intrinsic space and a function of spacetime;

- $\gamma$ are matrices in the intrinsic space, independent of spacetime. Do they change?

Lorentz transformation: $x_\mu\to x_\mu'=\Lambda_\mu{}^\nu x_\nu$, $\gamma$ unchanged. **How must $\partial_\mu$ and $\psi(x)$ transform so that the Dirac Eqn. is covariant?**

1.

$$
\displaystyle\partial_\mu=\frac{\partial}{\partial x^\mu},\qquad
\partial_\nu'=\frac{\partial}{\partial x'^\nu}=\frac{\partial x^\mu}{\partial x'^\nu}\frac{\partial}{\partial x^\mu}=(\Lambda^{-1})^\mu{}_\nu\,\partial_\mu
$$

. This follows from the Lorentz transformation alone, since it also involves only the spacetime components.

2.  Let $\psi(x)\to\psi'(x')=S\psi(x)$. $S(\Lambda)$ is the transformation of the intrinsic space associated with the spacetime Lorentz transformation $\Lambda$.

After the above transformation the Dirac equation becomes

$$
\big(i\gamma^\mu(\Lambda^{-1})^\nu{}_\mu\partial_\nu-m\big)\big(S(\Lambda)\psi\big)=0 \ \xrightarrow{\ S^{-1}\ }\ \big(iS^{-1}\gamma^\mu S(\Lambda^{-1})^\nu{}_\mu\partial_\nu-m\big)\psi=0,
$$

($S$ commutes with both $\Lambda$ and $\partial_\nu$). Comparing with the Dirac Eqn. $(i\gamma^\nu\partial_\nu-m)\psi=0$, covariance requires $S^{-1}\gamma^\mu S(\Lambda^{-1})^\nu{}_\mu=\gamma^\nu$,

> **[Constraint on the transformation $S$]**
> 
> $$S\gamma^\nu S^{-1}=\gamma^\mu(\Lambda^{-1})^\nu{}_\mu$$
>

## Continuous Lorentz Transformations $\to$ the Generators of $S(\Lambda)$

**Infinitesimal Lorentz transformation**:

$$
x'^\mu=\Lambda^\mu{}_\nu x^\nu,\qquad \Lambda^\mu{}_\nu=\delta^\mu{}_\nu+\omega^\mu{}_\nu,
$$

$$
\Lambda^T\Lambda=1\ \Rightarrow\ \Lambda_\mu{}^\nu\Lambda^\mu{}_\sigma=\delta^\nu{}_\sigma\ \Rightarrow\ \omega^\mu{}_\nu=-\omega_\nu{}^\mu ,
$$

$\omega$ is a totally antisymmetric matrix, $(\Lambda^{-1})^\mu{}_\nu=\delta^\mu{}_\nu-\omega^\mu{}_\nu$. (6 independent components: 3 for spatial rotations, 3 for boosts.)

Corresponding to this $\Lambda$, the $S(\Lambda)$ transformation is

$$
S=I-\frac i4\sigma_{\mu\nu}\omega^{\mu\nu},\qquad S^{-1}=I+\frac i4\sigma_{\mu\nu}\omega^{\mu\nu}.
$$

$\sigma_{\mu\nu}$ is a Lorentz tensor, each component of which is a $4\times4$ matrix in the Dirac space. $S\gamma^\nu S^{-1}=\gamma^\mu(\Lambda^{-1})^\nu{}_\mu$ determines the explicit form of $\sigma_{\mu\nu}$.

## 7　Explicit Form of the Lorentz Tensor $\sigma_{\mu\nu}$

$$
S\gamma^\nu S^{-1}=\gamma^\mu(\Lambda^{-1})^\nu{}_\mu,\qquad S=I-\frac i4\sigma_{\mu\nu}\omega^{\mu\nu},\quad S^{-1}=I+\frac i4\sigma_{\mu\nu}\omega^{\mu\nu},\quad (\Lambda^{-1})^\mu{}_\nu=\delta^\mu{}_\nu-\omega^\mu{}_\nu
$$

$$
\Rightarrow\ \Big(I-\frac i4\sigma_{\mu\nu}\omega^{\mu\nu}\Big)\gamma^\rho\Big(I+\frac i4\sigma_{\mu\nu}\omega^{\mu\nu}\Big)=\gamma^\nu(\delta^\rho{}_\nu-\omega^\rho{}_\nu)
$$

Keep only the first-order $\omega$ terms:

$$
\gamma^\rho+\frac i4(\gamma^\rho\sigma_{\mu\nu}-\sigma_{\mu\nu}\gamma^\rho)\omega^{\mu\nu}=\gamma^\rho-\omega^{\rho\nu}\gamma_\nu
$$

$$
\begin{aligned} \Rightarrow\ \frac i4[\gamma^\rho,\sigma_{\mu\nu}]\omega^{\mu\nu}&=-\omega^{\rho\nu}\gamma_\nu =-\frac12(\gamma_\nu\omega^{\rho\nu}+\gamma_\mu\omega^{\rho\mu})\\ &=-\frac12(\gamma_\nu\delta^\rho{}_\mu\omega^{\mu\nu}+\gamma_\mu\delta^\rho{}_\nu\omega^{\nu\mu}) =-\frac12(\gamma_\nu\delta^\rho{}_\mu-\gamma_\mu\delta^\rho{}_\nu)\,\omega^{\mu\nu}. \end{aligned}
$$

The components of $\omega^{\rho\nu}$ are scalars and those of $\gamma^\nu$ are matrices, so they commute; the last step uses the antisymmetry of $\omega^{\mu\nu}$.

Since $\omega^{\mu\nu}$ is arbitrary, the above holds for all $\omega^{\mu\nu}$, so

> **[Constraint on $\sigma_{\mu\nu}$]**
> 
> $$[\gamma^\rho,\sigma_{\mu\nu}]=2i(\gamma_\nu\delta^\rho{}_\mu-\gamma_\mu\delta^\rho{}_\nu)$$
>

This is the constraint on $\sigma_{\mu\nu}$ in the Dirac space. (There still seems to be some freedom left?)

$\sigma_{\mu\nu}$ can be taken as $\sigma_{\mu\nu}=\dfrac i2[\gamma_\mu,\gamma_\nu]$, so $\sigma_{\mu\nu}=-\sigma_{\nu\mu}$ is a totally antisymmetric matrix.

## 8　Rotations & Angular Momentum

Dirac spinor after an infinitesimal Lorentz transformation:

$$
\psi'(x')=\psi'(\Lambda x)=\psi'(x+\omega x)=(1+\omega^{\nu\mu}x_\mu\partial_\nu)\psi'(x)=(1-\omega^{\mu\nu}x_\mu\partial_\nu)\psi'(x)
$$

$\Rightarrow\ (1+\omega^{\mu\nu}x_\mu\partial_\nu)\psi'(x')=\psi'(x)$. **By the definition of the $S$ transformation, $\psi(x)\to\psi'(x')=S\psi(x)$**:

$$
\begin{aligned} \psi'(x)&=(1+\omega^{\mu\nu}x_\mu\partial_\nu)\psi'(x') =(1+\omega^{\mu\nu}x_\mu\partial_\nu)\Big(I-\frac i4\sigma_{\mu\nu}\omega^{\mu\nu}\Big)\psi(x)\\ &=\Big(I-\frac i4\sigma_{\mu\nu}\omega^{\mu\nu}+\omega^{\mu\nu}x_\mu\partial_\nu\Big)\psi(x) \qquad\text{(the components of }\omega^{\mu\nu}\text{ are scalars)}\\ &=\Big(I-\frac i2\Big(\underbrace{\tfrac12\sigma_{\mu\nu}}_{\text{spin-like}}+\underbrace{i(x_\mu\partial_\nu-x_\nu\partial_\mu)}_{\text{like orbital angular momentum}}\Big)\omega^{\mu\nu}\Big)\psi(x). \end{aligned}
$$

**The “generator” corresponding to the infinitesimal Lorentz transformation $\longrightarrow$ “total angular momentum”.**

If $\Lambda$ is a rotation, then the angular momentum generates a transformation $\psi(x)\to\psi'(x)$:

$$
\psi'(x)=e^{-\frac i2J_{\mu\nu}\omega^{\mu\nu}}\psi(x)=\Big(I-\frac i2J_{\mu\nu}\omega^{\mu\nu}\Big)\psi(x)\quad\text{(an infinitesimal rotation)},
$$

Comparing, we get

> **[Generators of the Lorentz transformation]**
> 
> $$J_{\mu\nu}=\frac12\sigma_{\mu\nu}+i(x_\mu\partial_\nu-x_\nu\partial_\mu)$$
>

Take $\sigma_{\mu\nu}=\frac i2[\gamma_\mu,\gamma_\nu]$ and consider the chiral representation of $\gamma$, $\gamma_0=\begin{pmatrix}0&-I\\-I&0\end{pmatrix}$, $\vec{\gamma}=\begin{pmatrix}0&\vec{\sigma}\\-\vec{\sigma}&0\end{pmatrix}$:

$$
\vec{J}=(J_{23},J_{31},J_{12})=\frac12\begin{pmatrix}\vec{\sigma}&\\&\vec{\sigma}\end{pmatrix}+\vec{r}\times(-i\nabla) =\underbrace{\frac{\vec{\Sigma}}{2}}_{\text{from rotation in the intrinsic space}}+\underbrace{\vec{L}}_{\text{from rotation in spacetime}} .
$$

Spin is a relativistic effect; the Dirac equation automatically contains spin.

## 9　Space Inversion

The $P$ transformation is also a kind of Lorentz transformation.

$$
x'=\Lambda x,\qquad \Lambda=\mathrm{diag}(1,-1,-1,-1)=\Lambda^{-1}\quad\text{(space inversion only)}.
$$

Take $S=\gamma_0$, then $\gamma_0\gamma_0=1\Rightarrow S=S^{-1}$; $\gamma_0\vec{\gamma}+\vec{\gamma}\gamma_0=0\Rightarrow S\gamma^\nu S^{-1}=\gamma^\mu(\Lambda^{-1})^\nu{}_\mu$. So the Dirac Eqn. is invariant under space inversion.

## 10　Time Reversal

$\Lambda=\mathrm{diag}(-1,1,1,1)$. Take $S=\gamma_1\gamma_2\gamma_3$, then

$$
SS=\gamma_1\gamma_2\gamma_3\gamma_1\gamma_2\gamma_3=-\gamma_1\gamma_2\gamma_1\gamma_3\gamma_2\gamma_3=-\gamma_1\gamma_1\gamma_2\gamma_2\gamma_3\gamma_3=I,
$$

so $S=S^{-1}$,

$$
S\gamma^\mu S^{-1}=S\gamma^\mu S=S\gamma^\mu\gamma_1\gamma_2\gamma_3=\delta^\mu{}_\nu S\gamma^\nu\gamma_1\gamma_2\gamma_3 =\Lambda^\mu{}_\nu S\gamma_1\gamma_2\gamma_3\gamma^\nu=\Lambda^\mu{}_\nu SS\gamma^\nu=(\Lambda^{-1})^\mu{}_\nu\gamma^\nu .
$$

The Dirac equation is invariant under time reversal.

## 11　Lorentz Structure of Observables

Expectation value of an observable $\hat F$ (coordinate space $+$ intrinsic space):

$$
\langle\hat F\rangle=\int d^4x\,\bar\psi(x)\hat F\psi(x),\qquad \text{}\bar\psi=\psi^\dagger\gamma_0\text{}
$$

Because of $\psi^\dagger(\dots)\psi$, an inner product is also taken in the intrinsic space.

$$
\psi=\begin{pmatrix}\psi_1\\\psi_2\\\psi_3\\\psi_4\end{pmatrix},\qquad \bar\psi=\psi^\dagger\gamma_0=(\psi_1^*\ \ \psi_2^*\ \ \psi_3^*\ \ \psi_4^*)\,\gamma_0 .
$$

Here $\bar\psi$ looks more like the “conjugate” of $\psi$. Equation of motion:

$$
(i\gamma_\mu\partial^\mu-m)\psi=0,\qquad \psi^\dagger(i\gamma_0\gamma_\mu\gamma_0\overleftarrow{\partial}{}^\mu+m)=0,\qquad \bar\psi(i\gamma_\mu\overleftarrow{\partial}{}^\mu+m)=0 .
$$

Focus on the structure of $\hat F$ in the Dirac intrinsic space: $\hat F$ should be built from $4\times4=16$ independent matrices, constructed from the $\gamma$-matrices:

> **[16 independent $4\times4$ matrices $\in\Gamma$]**
> 
> $$\Gamma=I,\ \gamma_\mu,\ \sigma_{\mu\nu},\ \gamma_5,\ \gamma_5\gamma_\mu;\qquad \gamma_5\equiv i\gamma_0\gamma_1\gamma_2\gamma_3,\quad \{\gamma_5,\gamma_\mu\}=0,\quad \gamma_5^2=1 .$$
>

Choose 4 of $\gamma_0,\dots,\gamma_5$ as $\gamma_\mu$. So the average of an observable in the intrinsic space, $\bar\psi(x)\hat F\psi(x)$, is a linear combination of $\bar\psi(x)\Gamma\psi(x)$.

## 12　Lorentz Transformation Properties of Intrinsic-Space Averages

$$
\psi'(x')=S\psi(x),\qquad \psi'^\dagger(x')=\psi^\dagger(x)S^\dagger .
$$

To get the average after the Lorentz transformation, we need $\psi'(x')$ & $\bar\psi'(x')$.

$$
S=I-\frac i4\sigma_{\mu\nu}\omega^{\mu\nu},\quad \sigma_{\mu\nu}=\frac i2[\gamma_\mu,\gamma_\nu],\quad S^\dagger=I+\frac i4\sigma^\dagger_{\mu\nu}\omega^{\mu\nu},
$$

$$
\gamma_\mu^\dagger=\gamma_0\gamma_\mu\gamma_0\ \to\ \sigma_{\mu\nu}^\dagger=\gamma_0\sigma_{\mu\nu}\gamma_0\ \Rightarrow\ \text{}\gamma_0S^\dagger\gamma_0=S^{-1}\text{}.
$$

Hence

$$
\bar\psi'(x')=\psi'^\dagger(x')\gamma_0=\psi^\dagger(x)S^\dagger\gamma_0=\psi^\dagger(x)\gamma_0\gamma_0S^\dagger\gamma_0 =\bar\psi(x)\Big(I+\frac i4\sigma_{\mu\nu}\omega^{\mu\nu}\Big)=\bar\psi(x)S^{-1}.
$$

The $\gamma$ matrices are invariant under Lorentz transformations:

$$
\begin{aligned} \bar\psi(x)I\psi(x)&\to\bar\psi'(x')I\psi'(x')=\bar\psi(x)S^{-1}IS\psi(x)\\ \bar\psi(x)\gamma^\mu\psi(x)&\to\bar\psi'(x')\gamma^\mu\psi'(x')=\bar\psi(x)S^{-1}\gamma^\mu S\psi(x)\\ \bar\psi(x)\sigma^{\mu\nu}\psi(x)&\to\bar\psi'(x')\sigma^{\mu\nu}\psi'(x')=\bar\psi(x)S^{-1}\sigma^{\mu\nu}S\psi(x)\\ \bar\psi(x)\gamma^5\psi(x)&\to\bar\psi'(x')\gamma^5\psi'(x')=\bar\psi(x)S^{-1}\gamma^5S\psi(x)\\ \bar\psi(x)\gamma^5\gamma^\mu\psi(x)&\to\bar\psi'(x')\gamma^5\gamma^\mu\psi'(x')=\bar\psi(x)S^{-1}\gamma^5\gamma^\mu S\psi(x) \end{aligned}
$$

Using the condition on the $S$ matrix, $S\gamma^\nu S^{-1}=\gamma^\mu(\Lambda^{-1})^\nu{}_\mu$, we have

$$
\begin{gathered} S^{-1}IS=I,\quad S^{-1}\gamma_\mu S=\Lambda_\mu{}^\nu\gamma_\nu,\quad S^{-1}\sigma_{\mu\nu}S=\Lambda_\mu{}^\sigma\Lambda_\nu{}^\rho\sigma_{\sigma\rho},\\ S^{-1}\gamma_5S=\gamma_5,\quad S^{-1}\gamma_5\gamma_\mu S=\Lambda_\mu{}^\nu\gamma_5\gamma_\nu . \end{gathered}
$$

where $\Lambda_\mu{}^\nu\gamma_\nu=\Lambda_\mu{}^\nu S^{-1}\gamma^\rho(\Lambda^{-1})_{\nu\rho}S=S^{-1}\gamma_\mu S$ (the components of $\Lambda$ are scalars). Hence

> **[Lorentz structure of bilinears]**
> 
> $$\begin{aligned} \bar\psi(x)I\psi(x)&\to\bar\psi'(x')I\psi'(x')=\big(\bar\psi(x)I\psi(x)\big) &&\text{scalar}\\ \bar\psi(x)\gamma^\mu\psi(x)&\to\bar\psi'(x')\gamma^\mu\psi'(x')=\Lambda^\mu{}_\nu\big(\bar\psi(x)\gamma^\nu\psi(x)\big) &&\text{vector}\\ \bar\psi(x)\sigma^{\mu\nu}\psi(x)&\to\bar\psi'(x')\sigma^{\mu\nu}\psi'(x')=\Lambda^\mu{}_\rho\Lambda^\nu{}_\sigma\big(\bar\psi(x)\sigma^{\rho\sigma}\psi(x)\big) &&\text{tensor}\\ \bar\psi(x)\gamma^5\psi(x)&\to\bar\psi'(x')\gamma^5\psi'(x')=\big(\bar\psi(x)\gamma^5\psi(x)\big) &&\text{(pseudo)scalar}\\ \bar\psi(x)\gamma^5\gamma^\mu\psi(x)&\to\bar\psi'(x')\gamma^5\gamma^\mu\psi'(x')=\Lambda^\mu{}_\nu\big(\bar\psi(x)\gamma^5\gamma^\nu\psi(x)\big) &&\text{(pseudo)vector} \end{aligned}$$
>

## 13　Electromagnetic Field Problem

Introduce the electromagnetic interaction into the free Dirac Eqn.

## Local Gauge Invariance

$$
A_\mu=(A_0,\vec{A}),\qquad \vec{E}=-\nabla A_0-\frac{\partial\vec{A}}{\partial t},\qquad \vec{B}=\nabla\times\vec{A} .
$$

Principle for introducing the interaction: keep local gauge invariance; **the interaction is introduced via minimal electromagnetic coupling**:

$$
\text{partial derivative}\ \partial_\mu\ \longrightarrow\ \text{covariant derivative}\ D_\mu=\partial_\mu+ieA_\mu
$$

(analogous to the relation between mechanical & canonical momentum)

$$
\text{Dirac Eqn.}\quad (i\gamma^\mu D_\mu-m)\psi=0\ \Longleftrightarrow\ (i\gamma^\mu\partial_\mu-\underbrace{e\gamma^\mu A_\mu}_{\text{interaction of the fermion field with the EM field}}-m)\psi=0
$$

where the “$-$” sign comes from $i\times i=-1$; the fermion field is the matter field and the electromagnetic field is the gauge field.

## Minimum Coupling

Under the local $U(1)$ transformation

$$
\psi(x)\to e^{ie\alpha(x)}\psi(x),\qquad A_\mu(x)\to A_\mu(x)-\partial_\mu\alpha(x)\quad\text{(generalization of the non-relativistic gauge transformation)},
$$

Then ① the Dirac equation is invariant; ② the $\vec{E}$ and $\vec{B}$ field strengths are invariant.

## 14　Non-Relativistic Limit & Electron Spin

For the electron, the charge is $(-e)$:

$$
(i\gamma^\mu\partial_\mu+e\gamma^\mu A_\mu-m)\psi=0\qquad\text{(}+e=-(-e)\text{)}
$$

Multiply from the left by $\gamma_0$:

$$
\big(i\partial_t-\gamma_0\vec{\gamma}\cdot(\vec{p}+e\vec{A})+eA_0-m\gamma_0\big)\psi(x)=0 .
$$

For a stationary wave function $\psi(x)=\psi(\vec{x})e^{-iEt}$ (definite energy), substituting gives the stationary equation:

$$
\big(\gamma_0\vec{\gamma}\cdot(\vec{p}+e\vec{A})-eA_0+m\gamma_0\big)\psi(\vec{x})=E\psi(\vec{x}).
$$

Passing to the non-relativistic case: $E=\sqrt{m^2+\vec{p}^{\,2}}=E'+m$. Write $\psi$ in 2-component form $\psi(\vec{x})=\begin{pmatrix}\varphi(\vec{x})\\\chi(\vec{x})\end{pmatrix}$.

**Now switch the matrix representation of $\gamma^\mu$ to the Pauli–Dirac representation**: $\gamma_0=\begin{pmatrix}I&\\&-I\end{pmatrix}$, $\vec{\gamma}=\begin{pmatrix}0&\vec{\sigma}\\-\vec{\sigma}&0\end{pmatrix}$. Then the 2-component stationary equations are

$$
\left[\begin{pmatrix}I&\\&-I\end{pmatrix}\begin{pmatrix}0&\vec{\sigma}\\-\vec{\sigma}&0\end{pmatrix}\cdot(\vec{p}+e\vec{A})-eA_0+m\begin{pmatrix}I&\\&-I\end{pmatrix}\right]\begin{pmatrix}\varphi\\\chi\end{pmatrix} =E\begin{pmatrix}\varphi\\\chi\end{pmatrix}=(E'+m)\begin{pmatrix}\varphi\\\chi\end{pmatrix}
$$

$$
\Rightarrow\ \begin{cases} \vec{\sigma}\cdot(\vec{p}+e\vec{A})\chi-eA_0\varphi=E'\varphi & ①\\ \vec{\sigma}\cdot(\vec{p}+e\vec{A})\varphi-eA_0\chi-2m\chi=E'\chi & ② \end{cases} \qquad ②\Rightarrow\ \chi=\frac{\vec{\sigma}\cdot(\vec{p}+e\vec{A})\varphi}{2m+E'+eA_0}.
$$

Non-relativistic limit $2m\gg|E'+eA_0|$, keeping terms up to order $1/m$:

$$
\chi=\frac{\vec{\sigma}\cdot(\vec{p}+e\vec{A})}{2m}\varphi .
$$

So $\varphi$ is the large component and $\chi$ the small component; substituting back into ① gives

$$
\Big[\frac1{2m}\big(\vec{\sigma}\cdot(\vec{p}+e\vec{A})\big)\big(\vec{\sigma}\cdot(\vec{p}+e\vec{A})\big)-eA_0\Big]\varphi=E'\varphi .
$$

Properties of the Pauli matrices: $[\sigma_j,\sigma_k]=2i\varepsilon_{jkl}\sigma_l$, $\{\sigma_j,\sigma_k\}=2\delta_{jk}I$,

$$
\sigma_j\sigma_k=\frac12\big([\sigma_j,\sigma_k]+\{\sigma_j,\sigma_k\}\big)=\delta_{jk}I+i\varepsilon_{jkl}\sigma_l,
$$

$$
a_j\sigma_jb_k\sigma_k=a_jb_k(\sigma_j\sigma_k)=a_jb_k(\delta_{jk}I+i\varepsilon_{jkl}\sigma_l)=a_jb_jI+i\varepsilon_{jkl}a_jb_k\sigma_l .
$$

$$
\big(\vec{\sigma}\cdot(\vec{p}+e\vec{A})\big)\big(\vec{\sigma}\cdot(\vec{p}+e\vec{A})\big)=(\vec{p}+e\vec{A})^2\,I+i\big[(\vec{p}+e\vec{A})\times(\vec{p}+e\vec{A})\big]\cdot\vec{\sigma }.
$$

$\varepsilon_{jkl}a_ja_k=\frac12\varepsilon_{jkl}[a_j,a_k]$, $[p_i+eA_i,\,p_j+eA_j]=e(p_iA_j-p_jA_i)=-ie(\partial_iA_j-\partial_jA_i)=-ie\,\varepsilon_{ijk}(\nabla\times\vec{A})_k=-ie\,\varepsilon_{ijk}B_k$.

$$
\begin{aligned} \big(\vec{\sigma}\cdot(\vec{p}+e\vec{A})\big)\big(\vec{\sigma}\cdot(\vec{p}+e\vec{A})\big)&=(\vec{p}+e\vec{A})^2+\frac12\,e\,\varepsilon_{jkl}\varepsilon_{jkm}B_m\sigma_l \qquad\text{(}\delta_{kk}\delta_{lm}-\delta_{km}\delta_{lk}=2\delta_{lm}\text{)}\\ &=(\vec{p}+e\vec{A})^2+e\,\vec{\sigma}\cdot\vec{B} . \end{aligned}
$$

This becomes

> **[Pauli equation]**
> 
> $$\Big[\frac1{2m}\big(\vec{p}-(-e)\vec{A}\big)^2-\Big(\frac{-e}{2m}\vec{\sigma}\Big)\cdot\vec{B}-eA_0\Big]\varphi=E'\varphi$$
>

We obtain $g_s=2$.

## 15　Central-Field Problem: Origin of the SOC & Darwin Terms

$$
\text{free particle}\ \ \hat H=\gamma_0\vec{\gamma}\cdot\vec{p}+m\gamma_0,\qquad \text{with interaction}\ \ \hat H=\gamma_0\vec{\gamma}\cdot\vec{p}+m\gamma_0+V(\vec{r}).
$$

For a stationary wave function $\psi(x)=\psi(\vec{x})e^{-iEt}$, we have

$$
\big(\gamma_0\vec{\gamma}\cdot\vec{p}+m\gamma_0+V(\vec{r})\big)\psi(\vec{x})=E\psi(\vec{x}).
$$

Non-relativistic limit $E=E'+m$, $\psi(\vec{x})=\begin{pmatrix}\varphi(\vec{x})\\\chi(\vec{x})\end{pmatrix}$; Pauli–Dirac representation $\gamma_0=\begin{pmatrix}I&\\&-I\end{pmatrix}$, $\vec{\gamma}=\begin{pmatrix}&\vec{\sigma}\\-\vec{\sigma}&\end{pmatrix}$. **2-component form of the stationary equation**:

$$
\begin{cases}\vec{\sigma}\cdot\vec{p}\,\chi=(E'-V)\varphi\\ \vec{\sigma}\cdot\vec{p}\,\varphi=(2m+E'-V)\chi\end{cases}
$$

Non-relativistic limit **$2m\gg|E'-V|$**:

$$
\chi=\frac{\vec{\sigma}\cdot\vec{p}}{2m}\varphi,\qquad \frac1{2m}(\vec{\sigma}\cdot\vec{p})^2\varphi=\frac{\vec{p}^{\,2}}{2m}\varphi=(E'-V)\varphi .
$$

Stationary equation at order $\frac1m$: $\big(\frac{\vec{p}^{\,2}}{2m}+V\big)\varphi=E'\varphi$.

$\Rightarrow$ stationary equation at order $\frac1{m^2}$:

$$
\chi=\frac{\vec{\sigma}\cdot\vec{p}}{2m+E'-V}\varphi=\frac1{2m}\Big(1-\frac{E'-V}{2m}\Big)(\vec{\sigma}\cdot\vec{p})\varphi,
$$

Hence

$$
\frac1{2m}(\vec{\sigma}\cdot\vec{p})\Big(1-\frac{E'-V}{2m}\Big)(\vec{\sigma}\cdot\vec{p})\varphi=(E'-V)\varphi .
$$

Since $[\hat{\vec{p}},V(\vec{r})]=-i\nabla V(\vec{r})$, compute **$(\vec{\sigma}\cdot\vec{p})\big(\vec{\sigma}\cdot(1-\frac{E'-V}{2m})\vec{p}\big)$**. Properties of the Pauli matrices:

$$
a_j\sigma_jb_k\sigma_k=a_jb_k(\sigma_j\sigma_k)=a_jb_k(\delta_{jk}I+i\varepsilon_{jkl}\sigma_l)=a_jb_jI+i\varepsilon_{jkl}a_jb_k\sigma_l
$$

**($a_jb_k$ cannot be commuted, because $a$ and $b$ are different.)** Using $[V,p_j]=i(\nabla V)_j$:

$$
\begin{aligned} &p_j\sigma_j\Big[\Big(1-\frac{E'-V}{2m}\Big)p_k\Big]\sigma_k =p_j\Big(1-\frac{E'-V}{2m}\Big)p_j+i\varepsilon_{jkl}\,p_j\Big(1-\frac{E'-V}{2m}\Big)p_k\sigma_l\\ &=p_jp_j\Big(1-\frac{E'}{2m}\Big)+\frac{p_jVp_j}{2m}+i\varepsilon_{jkl}\,p_j\Big(1-\frac{E'-V}{2m}\Big)p_k\sigma_l\\ &=\vec{p}^{\,2}\Big(1-\frac{E'-V}{2m}\Big)+\frac i{2m}p_j(\partial_jV)+\frac i{2m}\varepsilon_{jkl}\,p_jVp_k\sigma_l\\ &=\vec{p}^{\,2}\Big(1-\frac{E'-V}{2m}\Big)+\frac1{2m}\big(\nabla^2V+i(\nabla V)\cdot\vec{p}\big)-\frac1{2m}\varepsilon_{jkl}\,p_j(\partial_kV)\sigma_l\\ &=\vec{p}^{\,2}\Big(1-\frac{E'-V}{2m}\Big)+\frac1{2m}\big(\nabla^2V+i(\nabla V)\cdot\vec{p}\big)-\frac1{2m}\vec{\sigma}\cdot\big(\vec{p}\times(\nabla V)\big). \end{aligned}
$$

Central potential $\nabla V=\frac{\vec{r}}{r}\frac{dV}{dr}$:

$$
\begin{aligned} &=\vec{p}^{\,2}\Big(1-\frac{E'-V}{2m}\Big)+\frac1{2m}\Big(\nabla^2V+\frac{dV}{dr}\frac{\partial}{\partial r}\Big)-\frac1{2m}\frac1r\frac{dV}{dr}\,\vec{\sigma}\cdot(\vec{p}\times\vec{r})\\ &=\vec{p}^{\,2}\Big(1-\frac{E'-V}{2m}\Big)+\frac1{2m}\Big(\nabla^2V+\frac{dV}{dr}\frac{\partial}{\partial r}\Big)+\frac1{2m}\frac1r\frac{dV}{dr}\,\vec{\sigma}\cdot\vec{L} . \end{aligned}
$$

For a central potential $V(r)$:

$$
\Big[\frac{\vec{p}^{\,2}}{2m}+V-\underbrace{\frac{\vec{p}^{\,2}}{4m^2}(E'-V)}_{\text{substitute }\frac{\vec{p}^{\,2}}{2m}\varphi=(E'-V)\varphi}+\frac1{4m^2}\frac1r\frac{dV}{dr}\vec{\sigma}\cdot\vec{L}+\frac1{4m^2}\Big(\nabla^2V+\frac{dV}{dr}\frac{\partial}{\partial r}\Big)\Big]\varphi=E'\varphi
$$

(substituting the order-$\frac1m$ approximate stationary equation) we get

> **[Order-$1/m^2$ stationary equation (unnormalized large component)]**
> 
> $$\Big[\frac{\vec{p}^{\,2}}{2m}+V-\underbrace{\frac{\vec{p}^{\,4}}{8m^3}}_{\text{relativistic kinetic-energy correction}}+\underbrace{\frac1{4m^2}\frac1r\frac{dV}{dr}\vec{\sigma}\cdot\vec{L}}_{\text{spin-orbit coupling SOC}}+\underbrace{\frac1{4m^2}\Big(\nabla^2V+\frac{dV}{dr}\frac{\partial}{\partial r}\Big)}_{\text{Darwin term}}\Big]\varphi=E'\varphi$$
>

**Automatically contained in the Dirac equation.**

## Problem: Reducing $\psi$ to the Large Component $\varphi$ Changes the Normalization of the Wave Function

$$
\begin{aligned} 1=\langle\psi|\psi\rangle&=\langle\varphi|\varphi\rangle+\langle\chi|\chi\rangle \simeq\langle\varphi|\varphi\rangle+\langle\varphi|\frac{\vec{\sigma}\cdot\vec{p}}{2m}\frac{\vec{\sigma}\cdot\vec{p}}{2m}|\varphi\rangle\\ &=\Big(1+\frac{p^2}{4m^2}\Big)\langle\varphi|\varphi\rangle\simeq\langle\varphi|\Big(1+\frac{p^2}{8m^2}\Big)\Big(1+\frac{p^2}{8m^2}\Big)|\varphi\rangle . \end{aligned}
$$

So only $(1+\frac{p^2}{8m^2})|\varphi\rangle$ is normalized. Let $\psi=(1+\frac{p^2}{8m^2})\varphi$, $\varphi=(1-\frac{p^2}{8m^2})\psi$. Substituting gives

$$
\Big[\frac{p^2}{2m}+V-\frac{p^4}{8m^3}+\frac1{4m^2}\frac1r\frac{dV}{dr}\vec{\sigma}\cdot\vec{L}+\frac1{4m^2}\Big(\nabla^2V+\frac{dV}{dr}\frac{\partial}{\partial r}\Big)\Big]\Big(1-\frac{p^2}{8m^2}\Big)\psi=E'\Big(1-\frac{p^2}{8m^2}\Big)\psi
$$

$\Downarrow$

$$
\Big[\frac{p^2}{2m}+V-\Big(\frac18+\frac1{16}\Big)\frac{p^4}{m^3}+\frac{(E'-V)p^2}{8m^2}+\frac1{4m^2}\frac1r\frac{dV}{dr}\vec{\sigma}\cdot\vec{L} +\frac1{4m^2}\Big(\nabla^2V+\frac{dV}{dr}\frac{\partial}{\partial r}\Big)\Big]\psi=E'\psi
$$

Using

$$
\text{}[V,p^2]=[V,\vec{p}]\cdot\vec{p}+\vec{p}\cdot[V,\vec{p}]=i\big[(\nabla V)\cdot\vec{p}+\vec{p}\cdot(\nabla V)\big]=\nabla^2V+2i(\nabla V)\cdot\vec{p}=\nabla^2V+2\frac{dV}{dr}\frac{\partial}{\partial r}\text{}
$$

Take $\frac{p^2}{m^2}(E'-V)\psi\approx\frac{p^4}{2m^3}\psi$:

$$
\Big[\frac{p^2}{2m}+V-\Big(\frac18+\frac1{16}\Big)\frac{p^4}{m^3}+\frac{p^4}{16m^3}-\frac1{4m^2}\frac{dV}{dr}\frac{\partial}{\partial r}+\frac1{4m^2}\frac1r\frac{dV}{dr}\vec{\sigma}\cdot\vec{L} +\frac1{4m^2}\Big(\nabla^2V+\frac{dV}{dr}\frac{\partial}{\partial r}\Big)\Big]\psi=E'\psi
$$

> **[Fine Structure]**
> 
> $$\Big(\frac{p^2}{2m}+V-\underbrace{\frac{p^4}{8m^3}}_{\text{relativistic kinetic-energy correction}}+\underbrace{\frac1{4m^2}\frac1r\frac{dV}{dr}\vec{\sigma}\cdot\vec{L}}_{\text{SOC: acts on }l\neq0\text{}}+\underbrace{\frac1{8m^2}\nabla^2V}_{\text{Darwin term: acts on }l=0\text{}}\Big)\psi=E'\psi$$
>

The last three terms make up the Fine Structure; the Darwin term matters for the Coulomb potential.

**SOC**: $\vec{s}=\frac{\vec{\sigma}}2$, so it can be written as

$$
\hat H_{\text{SOC}}=\frac1{2m^2}\frac1r\frac{dV}{dr}\,\vec{s}\cdot\vec{L}=\xi(r)\,\vec{s}\cdot\vec{L} .
$$

## 16　Plane-Wave Solutions of the Free Dirac Equation

$$
(i\gamma^\mu\partial_\mu-m)\psi(x)=0
$$

We proved earlier that every component of the $\psi(x)$ spinor satisfies the K-G equation, **so there are positive- and negative-energy plane-wave solutions**. Let

$$
\psi_+(x)=u(p)e^{-ip^\mu x_\mu}\ \text{(positive energy)},\qquad \psi_-(x)=v(p)e^{ip^\mu x_\mu}\ \text{(negative energy)},
$$

$$
p^\mu=(p_0,\vec{p}),\ p_0=\sqrt{\vec{p}^{\,2}+m^2}.
$$

The spin structure is contained in $u(p)$ and $v(p)$. Plane wave $\to$ Dirac Eqn.:

$$
(\gamma^\mu p_\mu-m)u(p)=0,\qquad (\gamma^\mu p_\mu+m)v(p)=0 .
$$

Particle rest frame $p=(m,\vec{0})$:

$$
\Rightarrow\ (\gamma_0-1)u(m,\vec{0})=0,\qquad (\gamma_0+1)v(m,\vec{0})=0 .
$$

In the Pauli–Dirac representation $\gamma_0=\begin{pmatrix}I&\\&-I\end{pmatrix}$, $\vec{\gamma}=\begin{pmatrix}0&\vec{\sigma}\\-\vec{\sigma}&0\end{pmatrix}$, so $u(m,\vec{0})$ and $v(m,\vec{0})$ each have 2 independent solutions:

$$
u_\uparrow(m,\vec{0})=\begin{pmatrix}1\\0\\0\\0\end{pmatrix},\quad u_\downarrow(m,\vec{0})=\begin{pmatrix}0\\1\\0\\0\end{pmatrix},\qquad v_\uparrow(m,\vec{0})=\begin{pmatrix}0\\0\\1\\0\end{pmatrix},\quad v_\downarrow(m,\vec{0})=\begin{pmatrix}0\\0\\0\\1\end{pmatrix}.
$$

Going to the moving frame, Lorentz transformation:

$$
u_\alpha(p)=U\,u_\alpha(m,\vec{0}),\qquad v_\alpha(p)=V\,v_\alpha(m,\vec{0}),\qquad \alpha=\uparrow,\downarrow .
$$

Substitute into the equations satisfied by $u(p)$ and $v(p)$:

$$
(\gamma^\mu p_\mu-m)U\,u_\alpha(m,\vec{0})=0,\qquad (\gamma^\mu p_\mu+m)V\,v_\alpha(m,\vec{0})=0 .
$$

Since

$$
(\gamma^\mu p_\mu-m)(\gamma^\mu p_\mu+m)=(\gamma^\mu p_\mu+m)(\gamma^\mu p_\mu-m)=p^2-m^2=0\qquad\text{(}p^2=p_0^2-\vec{p}^{\,2}\text{)}
$$

$\Rightarrow$ $U=A(\gamma^\mu p_\mu+m)$, $V=B(\gamma^\mu p_\mu-m)$, with $A$ and $B$ constants. So in a non-rest frame

$$
u_\alpha(p)=A(\gamma^\mu p_\mu+m)\,u_\alpha(m,\vec{0}),\qquad v_\alpha(p)=B(\gamma^\mu p_\mu-m)\,v_\alpha(m,\vec{0}).
$$

The orthonormality condition requires

$$
\bar u_\alpha(p)u_\beta(p)=\delta_{\alpha\beta},\qquad \bar v_\alpha(p)v_\beta(p)=-\delta_{\alpha\beta},\qquad \bar u_\alpha(p)v_\beta(p)=0,\qquad \bar v_\alpha(p)u_\beta(p)=0 .
$$

$$
\begin{aligned} \bar u_\alpha(p)&=u_\alpha^\dagger(p)\gamma_0=A\,u_\alpha^\dagger(m,\vec{0})(\gamma_\mu^\dagger p^\mu+m)\gamma_0=A\,\bar u_\alpha(m,\vec{0})(\gamma^\mu p_\mu+m),\\ \bar v_\alpha(p)&=B\,\bar v_\alpha(m,\vec{0})(\gamma^\mu p_\mu-m). \end{aligned}
$$

Hence

> **[Normalization constants]**
> 
> $$A=-B=\frac1{\sqrt{2m(m+E)}}$$
>

This gives the plane-wave solutions (positive energy, negative energy) of the free Dirac Eqn.
