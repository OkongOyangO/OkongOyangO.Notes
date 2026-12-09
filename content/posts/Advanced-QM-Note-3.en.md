---
title: "😟Advanced Quantum Mechanics Note (3) | Scattering, Angular Momentum, Bell Inequalities, Perturbation Theory and Path Integrals"
date: 2022-01-03T11:48:58+08:00
draft: false
math: true
tags: ["Quantum Mechanics", "Advanced Quantum Mechanics", "Handwritten Notes"]
categories: ["Physics Notes"]
---

## Part.1 Scattering and Angular Momentum

It's so over! Still reviewing (well, previewing) Advanced QM～

<!--more-->

Step three: derive the scattering and angular-momentum formulas all over again

This set of notes mainly covers:

+ The Born series and the Green's-function method for scattering

+ The partial-wave method for scattering by a central potential

+ Rotations of states, the basic commutation relations of angular momentum, and angular-momentum coupling

Professor, please don't fail me TAT

Professor, please don't fail me TAT

Professor, please don't fail me TAT

Professor, please don't fail me TAT

Professor, please don't fail me TAT

**Handwritten original (PDF):** [aqm_03_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/aqm_03/aqm_03_handwritten.pdf)

**LaTeX typeset version (PDF):** [aqm_03_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/aqm_03/aqm_03_latex.pdf)

> Originally published on Zhihu (in Chinese): <https://zhuanlan.zhihu.com/p/452765118>

---

## 1　Scattering: Stationary Perturbation Theory for the Continuous Spectrum

## Differential Scattering Cross Section

$$
\psi_i(\vec{r})=Ae^{i\vec{k}\cdot\vec{r}}=Ae^{ikz},\qquad \psi(\vec{r})=\psi_i(\vec{r})+\psi_o(\vec{r})\ \xrightarrow{\ r\to\infty\ }\ A\Big(e^{i\vec{k}\cdot\vec{r}}+f(\Omega)\frac{e^{ikr}}r\Big).
$$

**Probability current density**:

$$
\vec{j}=\frac{i\hbar}{2m}(\psi\nabla\psi^*-\psi^*\nabla\psi)
$$

From $i\hbar\partial_t\psi=(-\frac{\hbar^2\nabla^2}{2m}+V)\psi$ and $i\hbar\partial_t\psi^*=-(-\frac{\hbar^2\nabla^2}{2m}+V)\psi^*$:

$$
\partial_t(\psi^*\psi)=i\frac{\hbar}{2m}(\psi^*\nabla^2\psi-\psi\nabla^2\psi^*)=-i\frac{\hbar}{2m}\nabla\cdot(\psi\nabla\psi^*-\psi^*\nabla\psi)=-\nabla\cdot\vec{j}
$$

$$
\begin{aligned} j_i&=\frac{i\hbar}{2m}(\psi_i\partial_z\psi_i^*-\psi_i^*\partial_z\psi_i)=|A|^2\frac{\hbar k}m=v|A|^2,\\ j_r&=\frac{i\hbar}{2m}(\psi_o\partial_r\psi_o^*-\psi_o^*\partial_r\psi_o)=\frac{\hbar k}m|A|^2\frac{|f(\Omega)|^2}{r^2}. \end{aligned}
$$

$dN(\Omega)$: the number of particles scattered per unit time into the solid angle $d\Omega$,

$$
dN(\Omega)=\sigma(\Omega)\,j_z\,d\Omega=j_rr^2d\Omega,
$$

Hence

> **[Differential scattering cross section]**
> 
> $$\sigma(\Omega)=|f(\Omega)|^2,\qquad f(\Omega)\ \text{: scattering amplitude}$$
>

**$\sigma(\Omega)$: ultimate goal!**

Solving for $\sigma(\Omega)$ (exactly): from $V(\vec{r})$ obtain $\psi(\vec{r})$ $\Rightarrow$ the asymptotic solution $\psi(r\to\infty)=A\big(e^{ikz}+\frac{f(\Omega)}re^{ikr}\big)$, and hence $\sigma(\Omega)=|f|^2$.

## 2　Solving the Schrödinger Eqn. with the Born Series (GF Method)

$$
(\nabla^2+k^2)\psi(\vec{r})=U(\vec{r})\psi(\vec{r}),\qquad \text{}U(\vec{r})=\dfrac{2m}{\hbar^2}V(\vec{r}),\quad E=\dfrac{\hbar^2k^2}{2m}\text{}
$$

$$
(\nabla_r^2+k^2)G_0(\vec{r},\vec{r}')=\delta(\vec{r}-\vec{r}')\qquad\text{(a point source at }\vec{r}'\text{)}
$$

Hence

$$
\begin{aligned} (\nabla^2+k^2)\psi(\vec{r})&=U(\vec{r})\psi(\vec{r})=\int U(\vec{r}')\psi(\vec{r}')\delta(\vec{r}-\vec{r}')\,d^3\vec{r}' =\int(\nabla_r^2+k^2)G_0(\vec{r},\vec{r}')U(\vec{r}')\psi(\vec{r}')\,d^3\vec{r}' . \end{aligned}
$$

Particular solution of the inhomogeneous equation: $\psi(\vec{r})=\int d^3\vec{r}'\,G_0(\vec{r},\vec{r}')U(\vec{r}')\psi(\vec{r}')$; general solution of the homogeneous equation: $\psi(\vec{r})=Ae^{ikz}$.

> **[Integral equation]**
> 
> $$\psi(\vec{r})=Ae^{ikz}+\int d^3\vec{r}'\,G_0(\vec{r},\vec{r}')U(\vec{r}')\psi(\vec{r}'),\qquad |\psi^+\rangle=|\psi\rangle+\frac{\hbar^2}{2m}\frac1{E-H_0+i\varepsilon}U|\psi^+\rangle$$
>

## Solving for $G_0(\vec{r},\vec{r}')$ (Fourier Decomposition)

**We can only solve for the GF of a free particle, which has spatial translation symmetry.**

$$
G_0(\vec{r}-\vec{r}')=\int_{-\infty}^{+\infty}\frac{d^3\vec{k}'}{(2\pi)^3}g_0(\vec{k}')e^{i\vec{k}'\cdot(\vec{r}-\vec{r}')},\qquad \delta^{(3)}(\vec{r}-\vec{r}')=\int_{-\infty}^{+\infty}\frac{d^3\vec{k}'}{(2\pi)^3}e^{i\vec{k}'\cdot(\vec{r}-\vec{r}')}.
$$

Hence

$$
(\nabla_r^2+k^2)G_0(\vec{r}-\vec{r}')=\int\frac{d^3\vec{k}'}{(2\pi)^3}g_0(k')(k^2-k'^2)e^{i\vec{k}'\cdot(\vec{r}-\vec{r}')}=\delta^{(3)}(\vec{r}-\vec{r}') \ \Rightarrow\ g_0(k')=\frac1{k^2-k'^2} .
$$

Hence

$$
\begin{aligned} G_0(\vec{r}-\vec{r}')&=\int\frac{d^3\vec{k}'}{(2\pi)^3}\frac{e^{i\vec{k}'\cdot(\vec{r}-\vec{r}')}}{k^2-k'^2}\\ &=\frac1{(2\pi)^3}\cdot2\pi\int_0^\pi d\theta\sin\theta\int_0^\infty\frac{k'^2dk'}{k^2-k'^2}e^{ik'|\vec{r}-\vec{r}'|\cos\theta}\\ &=\frac1{4\pi^2}\int_0^\infty\frac{i}{k'|\vec{r}-\vec{r}'|}\big(e^{-ik'|\vec{r}-\vec{r}'|}-e^{ik'|\vec{r}-\vec{r}'|}\big)\frac{k'^2dk'}{k^2-k'^2}\\ &=\frac{i}{4\pi^2|\vec{r}-\vec{r}'|}\int_0^\infty\frac{k'dk'}{k^2-k'^2}\big(e^{-ik'|\vec{r}-\vec{r}'|}-e^{ik'|\vec{r}-\vec{r}'|}\big)\\ &=-\frac{i}{4\pi^2|\vec{r}-\vec{r}'|}\int_{-\infty}^{+\infty}\frac{k'dk'}{k^2-k'^2}e^{ik'|\vec{r}-\vec{r}'|}\\ &=-\frac{i}{8\pi^2|\vec{r}-\vec{r}'|}\int_{-\infty}^{+\infty}\Big(\frac1{k-k'}-\frac1{k+k'}\Big)e^{ik'|\vec{r}-\vec{r}'|}dk' . \end{aligned}
$$

$k\to k+i\epsilon$:

$$
G_0^+(\vec{r}-\vec{r}')=\frac{i}{8\pi^2|\vec{r}-\vec{r}'|}\int_{-\infty}^{+\infty}dk'\frac{e^{ik'|\vec{r}-\vec{r}'|}}{k'-(k+i\epsilon)} \ \overset{2\pi i\,\mathrm{Res}}{=}\ -\frac1{4\pi|\vec{r}-\vec{r}'|}e^{ik|\vec{r}-\vec{r}'|}
$$

(retarded Green function)

![Figure 1](/posts/advanced-qm-note-3/fig_1.png)

*Labels: 推迟 = retarded.*

**$e^{ik|\vec{r}-\vec{r}'|}$ also corresponds to an outgoing spherical wave.** With $k\to k+i\epsilon$, it decays as $|\vec{r}-\vec{r}'|$ grows.

**Taking the lower contour gives**

$$
G_0^-(\vec{r}-\vec{r}')=-\frac1{4\pi}\frac{e^{-ik|\vec{r}-\vec{r}'|}}{|\vec{r}-\vec{r}'|}\qquad\text{(advanced Green function)},
$$

**which corresponds to an incoming spherical wave.**

We only need the outgoing part, then

$$
\psi(\vec{r})=Ae^{i\vec{k}\cdot\vec{r}}-\frac1{4\pi}\int d^3\vec{r}'\,U(\vec{r}')\psi(\vec{r}')\frac{e^{ik|\vec{r}-\vec{r}'|}}{|\vec{r}-\vec{r}'|}.
$$

Asymptotic solution at $r\to\infty$: $|\vec{r}-\vec{r}'|=\sqrt{(\vec{r}-\vec{r}')^2}\simeq r-\frac{\vec{r}}r\cdot\vec{r}'$, hence

$$
\psi(\vec{r})=Ae^{i\vec{k}\cdot\vec{r}}-\frac1{4\pi}\frac{e^{ikr}}r\int d^3\vec{r}'\,U(\vec{r}')\psi(\vec{r}')e^{-i\vec{k}'\cdot\vec{r}'},\qquad \text{}A=\frac1{(2\pi)^{3/2}}\text{}
$$

$\vec{k}'=k\frac{\vec{r}}r$ is the scattered wave vector, along the direction of $\vec{r}$, with $k'=k$. Hence

> **[Scattering amplitude]**
> 
> $$f(\Omega)=-\frac{(2\pi)^{3/2}}{4\pi}\int d^3\vec{r}'\,e^{-i\vec{k}'\cdot\vec{r}'}U(\vec{r}')\psi(\vec{r}')$$
>

## 3　Born Approximation

$$
\psi(\vec{r})=\frac1{(2\pi)^{3/2}}e^{i\vec{k}\cdot\vec{r}}-\frac1{4\pi}\int d^3\vec{r}'\,U(\vec{r}')\psi(\vec{r}')\frac{e^{ik|\vec{r}-\vec{r}'|}}{|\vec{r}-\vec{r}'|},\qquad f(\Omega)=-\frac{(2\pi)^{3/2}}{4\pi}\int d^3\vec{r}'\,e^{-i\vec{k}'\cdot\vec{r}'}U(\vec{r}')\psi(\vec{r}').
$$

For a weak potential $\hat V<\hat H_0=\hat T$, $V$ can be treated as a perturbation and **solved iteratively**.

Zeroth order: $\psi^{(0)}(\vec{r})=\dfrac1{(2\pi)^{3/2}}e^{i\vec{k}\cdot\vec{r}}$,

$$
f^{(1)}(\Omega)=-\frac{(2\pi)^{3/2}}{4\pi}\int d^3\vec{r}'\,U(\vec{r}')\psi^{(0)}(\vec{r}')e^{-i\vec{k}'\cdot\vec{r}'}=-\frac1{4\pi}\int d^3\vec{r}'\,U(\vec{r}')e^{i(\vec{k}-\vec{k}')\cdot\vec{r}'} .
$$

![Figure 2](/posts/advanced-qm-note-3/fig_2.png)

$|\vec{k}-\vec{k}'|=2k\sin\frac\theta2$. For low-energy scattering, $2k\sin\frac\theta2\in[-2k,+2k]$; if $|\vec{k}-\vec{k}'|r_0\ll1$ (**$r_0$: range of the force**), the phase factor is almost 1. Hence

> **[Born approximation for low-energy scattering]**
> 
> $$f^{(1)}(\Omega)=-\frac1{4\pi}\int d^3\vec{r}'\,U(\vec{r}')\qquad\text{(universality of low-energy scattering)}$$
>

$$
\langle\vec{k}'|U|\psi\rangle=\int d^3\vec{r}'d^3\vec{r}''\langle\vec{k}'|\vec{r}'\rangle\langle\vec{r}'|\hat U|\vec{r}''\rangle\langle\vec{r}''|\psi\rangle =\int d^3\vec{r}'\frac{e^{-i\vec{k}'\cdot\vec{r}'}}{(2\pi)^{3/2}}U(\vec{r}')\psi(\vec{r}'),
$$

Hence the scattering amplitude

$$
f(\Omega)=-\frac{(2\pi)^{3/2}}{4\pi}\int d^3\vec{r}'\,e^{-i\vec{k}'\cdot\vec{r}'}U(\vec{r}')\psi(\vec{r}')=-\frac{(2\pi)^3}{4\pi}\langle\vec{k}'|\hat U|\psi\rangle,
$$

$$
\mathrm{Im}f(\theta=0)=-\frac{(2\pi)^3}{4\pi}\mathrm{Im}\langle\vec{k}|\hat U|\psi\rangle .
$$

Lippmann–Schwinger Eqn.

$$
{}|\psi^\pm\rangle=|\vec{k}\rangle+\frac1{E-H^{(0)}\pm i\eta}\hat V|\psi^\pm\rangle \ \Rightarrow\ \langle\vec{k}|=\langle\psi^+|-\langle\psi^+|\hat V\frac1{E-H^{(0)}-i\eta}
$$

$$
\Rightarrow\ \langle\vec{k}|\hat U|\psi^+\rangle=\langle\psi^+|U|\psi^+\rangle-\frac{2m}{\hbar^2}\langle\psi^+|\hat V\frac1{E-H^{(0)}-i\eta}\hat V|\psi^+\rangle .
$$

Hence

$$
\mathrm{Im}f(\theta=0)=-\frac{(2\pi)^3}{4\pi}\mathrm{Im}\langle\psi^+|\hat U|\psi^+\rangle+\frac{4\pi^2m}{\hbar^2}\mathrm{Im}\langle\psi^+|\hat V\frac1{E-H^{(0)}-i\eta}\hat V|\psi^+\rangle .
$$

Using

$$
\frac1{E-H^{(0)}-i\eta}=\underbrace{\mathrm{Pr.}\frac1{E-H^{(0)}}}_{\text{real part}}+\underbrace{i\pi\delta(E-\hat H^{(0)})}_{\text{imaginary part}} =\frac{E-H^{(0)}}{(E-H^{(0)})^2+\eta^2}+\frac{i\eta}{(E-H^{(0)})^2+\eta^2},
$$

$$
\frac{i\eta}{(E-H^{(0)})^2+\eta^2}\to i\pi\delta(E-\hat H^{(0)}).
$$

**Proof**:

$$
\lim_{\epsilon\to0^+}\frac{i\epsilon}{\alpha^2+\epsilon^2}=\frac12\Big(\frac1{\alpha-i\epsilon}-\frac1{\alpha+i\epsilon}\Big),
$$

$$
\int_{\alpha=-\infty}^{\alpha=+\infty}\frac12\Big(\frac1{\alpha-i\epsilon}-\frac1{\alpha+i\epsilon}\Big)d\alpha=\pi i\,\mathrm{Res}\Big(\frac1{\alpha-i\epsilon}\Big)\Big|_{\alpha=i\epsilon}=\pi i,
$$

Hence $\lim_{\epsilon\to0^+}\dfrac{\epsilon}{\alpha^2+\epsilon^2}=\pi\delta(\alpha)$.

$\langle\psi^+|\hat U|\psi^+\rangle$ ($\hat U$ Hermitian) and $\langle\psi^+|\hat V\,\mathrm{Pr.}\frac1{E-\hat H_0}\hat V|\psi^+\rangle$ (Hermitian) have $\mathrm{Im}=0$, hence

$$
\begin{aligned} \mathrm{Im}f(\theta=0)&=\frac{4\pi^2m}{\hbar^2}\langle\psi^+|\hat V\pi\delta(E-\hat H_0)\hat V|\psi^+\rangle\\ &=\frac{4\pi^3m}{\hbar^2}\int d^3\vec{k}'\,\langle\psi^+|\hat V|\vec{k}'\rangle\langle\vec{k}'|\delta(E-\hat H_0)|\vec{k}'\rangle\langle\vec{k}'|\hat V|\psi^+\rangle\\ &=\frac{4\pi^3m}{\hbar^2}\int d^3\vec{k}'\,|\langle\psi^+|\hat V|\vec{k}'\rangle|^2\,\delta\Big(E-\frac{\hbar^2k'^2}{2m}\Big)\qquad\text{(}k'=k\text{)} . \end{aligned}
$$

$\sigma(\Omega)=\big(\frac{(2\pi)^3}{4\pi}\big)^2|\langle\psi^+|\hat U|\vec{k}'\rangle|^2$, hence

> **[Optical Theorem]**
> 
> $$\mathrm{Im}f(\theta=0)=-\frac{(2\pi)^3}{4\pi}\mathrm{Im}\langle\vec{k}|U|\psi^+\rangle=\frac k{4\pi}\sigma_{\rm tot}$$
>

## 4　Partial-Wave Method

## Partial-Wave Expansion of the Asymptotic Solution

> **[Partial-wave expansion of a plane wave]**
> 
> $$e^{ikz}=e^{ikr\cos\theta}=\sum_l(2l+1)i^lj_l(kr)P_l(\cos\theta)$$
>

**Asymptotic form of the spherical Bessel functions**: $j_l(kr)\xrightarrow{r\to\infty}\dfrac1{kr}\sin\big(kr-\frac{l\pi}2\big)$.

$$
\lim_{r\to\infty}\psi(\vec{r})=A\Big(e^{ikz}+f(\theta)\frac{e^{ikr}}r\Big)=A\sum_l(2l+1)\frac{i^l}{kr}\sin\Big(kr-\frac{l\pi}2\Big)P_l(\cos\theta)+Af(\theta)\frac{e^{ikr}}r .
$$

On the other hand, the Schrödinger equation can be solved in spherical coordinates:

$$
\psi(r,\theta)=\sum_lB_lR_l(r)P_l(\cos\theta),\qquad \chi=rR_l(r),
$$

$$
\text{radial equation}\quad \frac{d^2}{dr^2}\chi+\Big(k^2-\frac{2mV(r)}{\hbar^2}-\frac{l(l+1)}{r^2}\Big)\chi=0 .
$$

As $r\to\infty$, $V(r)\to0$, so it becomes

$$
\frac{d^2\chi}{dr^2}+k^2\chi=0,\qquad R_l(r)=\frac{C_l}{kr}\sin\Big(kr-\frac{l\pi}2+\delta_l\Big)\quad\text{($C_l$, $\delta_l$ depend on the interior solution)}.
$$

Hence the asymptotic solution is (we can always write $C_l$ in this form)

$$
\lim_{r\to\infty}\psi(r,\theta)=A\sum_lA_l\frac{(2l+1)i^l}{kr}\sin\Big(kr-\frac{l\pi}2+\delta_l\Big)P_l(\cos\theta).
$$

Comparing with the asymptotic solution ($\sin x=\frac{e^{ix}-e^{-ix}}{2i}$):

$$
A\sum_l(2l+1)\frac{i^l}{kr}\sin\Big(kr-\frac{l\pi}2\Big)P_l(\cos\theta)+Af(\theta)\frac{e^{ikr}}r =A\sum_lA_l(2l+1)\frac{i^l}{kr}\sin\Big(kr-\frac l2\pi+\delta_l\Big)P_l(\cos\theta).
$$

Multiplying both sides by $2kir/A$:

$$
\begin{aligned} &\sum_l(2l+1)i^l\big[e^{i(kr-\frac{l\pi}2)}-e^{-i(kr-\frac{l\pi}2)}\big]P_l(\cos\theta)+2kif(\theta)e^{ikr}\\ &\qquad-\sum_l(2l+1)i^lA_l\big[e^{i(kr-\frac{l\pi}2+\delta_l)}-e^{-i(kr-\frac{l\pi}2+\delta_l)}\big]P_l(\cos\theta)=0,\\ &\sum_l(2l+1)i^l\big[e^{i(kr-\frac{l\pi}2)}(1-A_le^{i\delta_l})-e^{-i(kr-\frac{l\pi}2)}(1-A_le^{-i\delta_l})\big]P_l(\cos\theta)+2ikf(\theta)e^{ikr}=0,\\ &e^{ikr}\Big[2ikf(\theta)+\sum_l(2l+1)i^le^{-i\frac{l\pi}2}(1-A_le^{i\delta_l})P_l(\cos\theta)\Big]\\ &\qquad-e^{-ikr}\Big[\sum_l(2l+1)i^le^{i\frac{l\pi}2}(1-A_le^{-i\delta_l})P_l(\cos\theta)\Big]=0 . \end{aligned}
$$

The two parts are independent, so both coefficients vanish. Hence $A_l=e^{i\delta_l}$ (since we do not need an incoming part), and so

$$
2ikf(\theta)+\sum_l(2l+1)\underbrace{i^le^{-i\frac{l\pi}2}}_{(e^{i\pi/2})^l(e^{-i\pi/2})^l=1}(1-e^{2i\delta_l})P_l(\cos\theta)=0 .
$$

> **[Partial-wave scattering amplitude]**
> 
> $$f(\theta)=\frac1k\sum_l(2l+1)\frac{e^{2i\delta_l}-1}{2i}P_l(\cos\theta)=\frac1k\sum_l(2l+1)e^{i\delta_l}\sin\delta_l\,P_l(\cos\theta)$$
>

**Example 1** (square well) $V(\vec{r})=\begin{cases}V_0,& r< a\\0,& r>a\end{cases}$, low-energy scattering (the more basic premise is that the Born approximation applies, **weak-potential assumption**):

$$
f^{(1)}(\Omega)=-\frac{mV_0}{2\pi\hbar^2}\int_{r< a}d^3\vec{r}=-\frac{mV_0}{2\pi\hbar^2}\frac43\pi a^3,
$$

$$
\sigma(\Omega)=|f^{(1)}(\Omega)|^2=\Big(\frac{2mV_0a^3}{3\hbar^2}\Big)^2,\qquad \sigma_{\rm tot}=\int\sigma(\Omega)d\Omega=4\pi\Big(\frac{2mV_0a^3}{3\hbar^2}\Big)^2 .
$$

General, non-low-energy case: $|\vec{k}-\vec{k}'|r_0\simeq1$, $kr_0\simeq1$, so the phase factor cannot be dropped:

$$
\begin{aligned} f^{(1)}(\Omega)&=-\frac1{4\pi}\int d^3\vec{r}'\,U(\vec{r}')e^{i(\vec{k}-\vec{k}')\cdot\vec{r}'}\qquad\text{(taking $\vec{k}'-\vec{k}$ as the $z$ axis)}\\ &\overset{\text{central potential}}{=}-\frac12\int_0^\infty r'^2dr'\int_0^\pi\sin\theta'd\theta'\,U(r')e^{-i|\vec{k}-\vec{k}'|r'\cos\theta'}\\ &=-\frac1{|\vec{k}-\vec{k}'|}\int_0^\infty r'dr'\,U(r')\sin(|\vec{k}-\vec{k}'|r'). \end{aligned}
$$

Square well$\Rightarrow$

$$
-\frac1{|\vec{k}-\vec{k}'|}\int_0^ar'dr'\frac{2mV_0}{\hbar^2}\sin(|\vec{k}-\vec{k}'|r') =-\frac1{|\vec{k}-\vec{k}'|^3}\frac{2mV_0}{\hbar^2}\big[\sin(|\vec{k}-\vec{k}'|a)-|\vec{k}-\vec{k}'|a\cos(|\vec{k}-\vec{k}'|a)\big].
$$

## Discussion of the Conditions on the Scattering Potential

$(V_0< T=\frac{\hbar^2k^2}{2m}$, weak potential$)$ and $($low energy $ka\ll1)$ **can coexist**:

$$
{}|V_0|\lesssim\frac{\hbar^2k^2}{2m}\ll\frac{\hbar^2}{2ma^2}.
$$

**For a short-range potential, $|V_0|\ll\frac{\hbar^2}{2mr_0^2}$.** That is why we like to discuss short-range potentials: $\frac{\hbar^2k^2}{2m}$ can take values between $\simeq|V_0|$ (**low energy**) and $\simeq\frac{\hbar^2}{2mr_0^2}$ (**high energy**).

## 5　Higher-Order Born Series (Iterative Method)

> **[Integral equation]**
> 
> $$\psi(\vec{r})=Ae^{i\vec{k}\cdot\vec{r}}+\int d^3\vec{r}'\,\psi(\vec{r}')U(\vec{r}')G_0(\vec{r}-\vec{r}')$$
>

Substituting $\psi^{(0)}(\vec{r})=Ae^{i\vec{k}\cdot\vec{r}}$ into the right-hand side gives ($\to$ correspondingly)

$$
\begin{aligned} \psi^{(1)}(\vec{r})&=\psi^{(0)}(\vec{r})+\int d^3\vec{r}'\,\psi^{(0)}(\vec{r}')U(\vec{r}')G_0(\vec{r}-\vec{r}'),\\ f^{(1)}(\Omega)&=-\frac{(2\pi)^{3/2}}{4\pi}\int d^3\vec{r}'\,\psi^{(0)}(\vec{r}')U(\vec{r}')e^{-i\vec{k}'\cdot\vec{r}'} =-\frac1{4\pi}\int d^3\vec{r}'\,U(\vec{r}')e^{i(\vec{k}-\vec{k}')\cdot\vec{r}'}. \end{aligned}
$$

Substituting $\psi^{(1)}(\vec{r})$ into the right-hand side gives

$$
\begin{aligned} \psi^{(2)}(\vec{r})&=\psi^{(0)}(\vec{r})+\int d^3\vec{r}'\,\psi^{(1)}(\vec{r}')U(\vec{r}')G_0(\vec{r}-\vec{r}')\\ &=\psi^{(1)}(\vec{r})+\int d^3\vec{r}'d^3\vec{r}''\,\psi^{(0)}(\vec{r}')U(\vec{r}')G_0(\vec{r}''-\vec{r}')U(\vec{r}'')G_0(\vec{r}-\vec{r}''),\\ f^{(2)}(\Omega)&=-\frac{(2\pi)^{3/2}}{4\pi}\int d^3\vec{r}'\,\psi^{(1)}(\vec{r}')U(\vec{r}')e^{-i\vec{k}'\cdot\vec{r}'},\qquad\cdots \end{aligned}
$$

![Figure 3](/posts/advanced-qm-note-3/fig_3.png)

Each dot represents an $\vec{r}_i$ together with the $U(\vec{r}_i)$ at that point; each line represents one propagation $G(\vec{r}_i-\vec{r}_{i-1})$.

## 6　Born Approximation Without Choosing a Representation (Lippmann–Schwinger formula)

$$
\hat H|\psi\rangle=(\hat H^{(0)}+\hat V)|\psi\rangle=E|\psi\rangle,\qquad \text{formally written as}\quad (E-\hat H^{(0)})|\psi\rangle=V|\psi \rangle.
$$

Boundary condition $\lim_{V\to0}|\psi\rangle=|\vec{k}\rangle$:

> **[Lippmann–Schwinger Eqn.]**
> 
> $$|\psi\rangle=|\vec{k}\rangle+\frac1{E-\hat H^{(0)}}\hat V|\psi\rangle\ \Rightarrow\ |\psi^\pm\rangle=|\vec{k}\rangle+\frac1{E-\hat H^{(0)}\pm i\eta}\hat V|\psi^\pm\rangle$$
>

## In the Position Representation, the Lippmann–Schwinger Equation Is the Integral Equation

$$
\langle\vec{r}|\psi^\pm\rangle=\langle\vec{r}|\vec{k}\rangle+\int d\vec{r}'d\vec{r}''\,\langle\vec{r}|\frac1{E-\hat H^{(0)}\pm i\eta}|\vec{r}'\rangle\langle\vec{r}'|V|\vec{r}''\rangle\langle\vec{r}''|\psi^\pm\rangle,
$$

$$
\langle\vec{r}'|V|\vec{r}''\rangle=V(\vec{r}')\delta(\vec{r}'-\vec{r}''),
$$

$$
\begin{aligned} \langle\vec{r}|\frac1{E-\hat H^{(0)}\pm i\eta}|\vec{r}'\rangle &=\int d^3\vec{p}\,d^3\vec{p}'\,\langle\vec{r}|\vec{p}\rangle\langle\vec{p}|\frac1{E-\hat H^{(0)}\pm i\eta}|\vec{p}'\rangle\langle\vec{p}'|\vec{r}'\rangle\\ &=\int\frac{d^3\vec{p}\,d^3\vec{p}'}{(2\pi\hbar)^3}e^{i\frac{\vec{p}}\hbar\cdot\vec{r}}\delta(\vec{p}-\vec{p}')\frac1{E-\frac{p^2}{2m}\pm i\eta}e^{-i\frac{\vec{p}'}\hbar\cdot\vec{r}'}\\ &=\int\frac{d^3\vec{p}'}{(2\pi\hbar)^3}\underbrace{\frac{e^{i\frac{\vec{p}'}\hbar\cdot(\vec{r}-\vec{r}')}}{E-\frac{p'^2}{2m}\pm i\eta}}_{\text{these are the retarded \& advanced Green functions}}\\ &=\frac{2m}{\hbar^2}\int\frac{d^3\vec{k}'}{(2\pi)^3}\frac{e^{i\vec{k}'\cdot(\vec{r}-\vec{r}')}}{k^2-k'^2\pm i\eta}=\frac{2m}{\hbar^2}G_0^\pm(\vec{r}-\vec{r}'). \end{aligned}
$$

Poles at $k'^2=k^2\pm i2\epsilon k$, $k'=\pm(k\pm i\epsilon)$; then choose the contour. Hence

$$
\langle\vec{r}|\psi^\pm\rangle=\langle\vec{r}|\vec{k}\rangle+\int d\vec{r}'\,\frac{2m}{\hbar^2}G_0^\pm(\vec{r}-\vec{r}')V(\vec{r}')\langle\vec{r}'|\psi^\pm\rangle \qquad\text{(}\frac{2m}{\hbar^2}V(\vec{r}')=U(\vec{r}')\text{)},
$$

$$
{\psi^\pm(\vec{r})=\psi^{(0)}(\vec{r})+\int d\vec{r}'\,G_0^\pm(\vec{r}-\vec{r}')U(\vec{r}')\psi^\pm(\vec{r}')} .
$$

## 7　Full Green Operator & Dyson Eqn.

So far we have computed the free Green operator $G_0^\pm=[E-\hat H^{(0)}\pm i\eta]^{-1}$; now consider the **full Green operator** $G^\pm=[E-H\pm i\eta]^{-1}$. The relation between the two:

$$
(E-\hat H\pm i\eta)G^\pm=1\ \Rightarrow\ (E-H_0\pm i\eta)G^\pm-VG^\pm=1\ \Rightarrow\ (G_0^\pm)^{-1}G^\pm-VG^\pm=1,
$$

> **[Dyson equation]**
> 
> $$G^\pm=G_0^\pm+G_0^\pm VG^\pm\quad\Rightarrow\quad G^\pm=G_0^\pm+G_0^\pm VG_0^\pm+G_0^\pm VG_0^\pm VG_0^\pm+\cdots$$
>

**It seems to be of little use in scattering, but it gives an iterative way to obtain the full Green operator of a system when an interaction potential is introduced as a perturbation.** This is important in QM, Quantum Statistics and QFT.

## Optical Theorem

**Quick computation of the total scattering cross section**: $\mathrm{Im}f(\theta=0)=\dfrac k{4\pi}\sigma_{\rm tot}$.

## Scattering Amplitude of Each Partial Wave

$$
f_l(\theta)=\frac1k(2l+1)P_l(\cos\theta)e^{i\delta_l}\sin\delta_l,\qquad f(\theta)=\sum_lf_l(\theta),
$$

$$
\sigma(\theta)=|f(\theta)|^2=\Big|\sum_lf_l(\theta)\Big|^2=\sum_l\sum_{l'}f_l^*(\theta)f_{l'}(\theta),
$$

$$
\begin{aligned} \sigma_{\rm tot}&=\int_0^\pi|f(\theta)|^2\,2\pi\sin\theta\,d\theta\\ &=\sum_{ll'}\int_0^\pi\frac1{k^2}(2l+1)(2l'+1)e^{-i\delta_{l'}}e^{i\delta_l}\sin\delta_{l'}\sin\delta_l\,P_l(\cos\theta)P_{l'}(\cos\theta)\,2\pi\sin\theta\,d\theta . \end{aligned}
$$

By the orthonormality of the Legendre polynomials

$$
\int_0^\pi P_l(\cos\theta)P_{l'}(\cos\theta)\sin\theta\,d\theta=\frac{2\delta_{ll'}}{2l+1},
$$

Hence

> **[Partial-wave total cross section]**
> 
> $$\sigma_{\rm tot}=\sum_l\frac{4\pi}{k^2}(2l+1)\sin^2\delta_l$$
>

$\delta_l$ is the phase difference of the same partial wave before and after scattering. Because angular momentum is conserved, the partial wave is the same before and after scattering.

**The partial-wave method is well suited to low-energy scattering.**

## s-wave Scattering Length

s-wave asymptotic solution $\dfrac{d^2(rR_0)}{dr^2}=0$ (i.e. once outside the range of the force), hence $R_0(r\to\infty)=\dfrac{b_0}r\Big(1-\dfrac r{a_0}\Big)$.

$$
\frac{b_0}r\Big(1-\frac r{a_0}\Big)=\frac{C_0}{kr}\sin(kr+\delta_0)\ \overset{kr\to0}{=}\ \frac{C_0}{kr}\sin\delta_0(1+kr\cot\delta_0)\qquad\text{(low energy)},
$$

Hence

$$
b_0=\frac{C_0}k\sin\delta_0,\qquad -\frac1{a_0}=k\cot\delta_0,
$$

$$
f_0(\theta)=\frac1ke^{i\delta_0}\sin\delta_0\,P_0(\cos\theta)=\frac1ke^{i\delta_0}\sin\delta_0=-\frac{a_0}{1+ika_0}\to-a_0 .
$$

> **[s-wave scattering length]**
> 
> $$\sigma(\theta)=a_0^2,\qquad \sigma_{\rm tot}=4\pi a_0^2,\qquad -\frac1{a_0}=\frac{\chi'}{\chi}\Big|_{r=r_0}$$
>

**Example 1** (Toy model) $V(r)=\begin{cases}-V_0,& r< a\\0,& r>a\end{cases}$; then the Schrödinger Eqn. has 2 pieces:

$$
\begin{cases}\dfrac{d^2}{dr^2}(rR_0)+(k^2+k_0^2)(rR_0)=0, & r< a\\[2mm] \dfrac{d^2}{dr^2}(rR_0)+k^2(rR_0)=0, & r>a\end{cases}
$$

Hence

$$
rR_0=\begin{cases}A_<\sin\big(\sqrt{k^2+k_0^2}\,r\big), & r< a\quad\approx\ \dfrac{d_0}{k_0r}\sin(k_0r)\\[2mm] A_>\sin(kr+\delta_0), & r>a\quad\approx\ \dfrac{b_0}r\Big(1-\dfrac r{a_0}\Big)\end{cases}
$$

$$
\frac{\chi'(a^-)}{\chi(a^-)}=\frac{\chi'(a^+)}{\chi(a^+)}\ \Rightarrow\ \sqrt{k^2+k_0^2}\cot\big(\sqrt{k^2+k_0^2}\,a\big)=k\cot(ka+\delta_0),
$$

This gives the $\delta_0\sim k$ relation. Low-energy scattering $k\ll k_0$:

$$
k_0\cot(k_0a)=k\cot(ka+\delta_0).
$$

At $r=a$, match $R_0$ and its derivative:

$$
\frac{d_0}{k_0a}\sin(k_0a)=\frac{b_0}a\Big(1-\frac a{a_0}\Big),\qquad k_0d_0\frac{(k_0a)\cos(k_0a)-\sin(k_0a)}{(k_0a)^2}=-\frac{b_0}{a^2},
$$

$$
\frac{k_0a\cos(k_0a)-\sin(k_0a)}{(k_0a)^2}k_0=-\frac{b_0}{a^2},\qquad \frac{\sin(k_0a)}{k_0a}\frac1{k_0}=\frac{b_0}a\Big(1-\frac a{a_0}\Big)
$$

$$
\frac{\sin(k_0a)}{k_0a\cos(k_0a)-\sin(k_0a)}=-\Big(1-\frac a{a_0}\Big),\qquad 1-\frac a{a_0}=\frac1{1-k_0a\cot(k_0a)},
$$

> **[Scattering length of a square well]**
> 
> $$a_0=-a\,\frac{\tan k_0a-k_0a}{k_0a},\qquad \sigma_{\rm tot}=4\pi a_0^2$$
>

- $k_0a\gg1$: the well is deep and wide, $a_0=a$, hard-sphere scattering;

- $k_0a\ll1$: the well is shallow and narrow, $\tan(k_0a)=k_0a+\frac13(k_0a)^3$.

## 8　Scattering of Identical Particles

$$
\psi(\vec{r})\xrightarrow{\ r\to\infty\ }A\Big(e^{ikz}+f(\theta,\varphi)\frac{e^{ikr}}r\Big)\qquad\text{(non-identical particles)},\qquad \text{corresponding to}\ \sigma(\theta,\varphi)=|f(\theta,\varphi)|^2 .
$$

**Exchange symmetry of identical particles**: $\vec{r}\to-\vec{r}\ \Rightarrow\ r\to r,\ \theta\to\pi-\theta,\ \varphi\to\pi+\varphi$. $+$: Boson, $-$: Fermion. Hence

$$
\psi_\pm(\vec{r})\xrightarrow{\ r\to\infty\ }A\big(e^{ikz}\pm e^{-ikz}\big)+A\big(f(\theta,\varphi)\pm f(\pi-\theta,\pi+\varphi)\big)\frac{e^{ikr}}r,
$$

> **[Cross section for identical particles]**
> 
> $$\sigma_\pm(\theta,\varphi)=|f(\theta,\varphi)\pm f(\pi-\theta,\pi+\varphi)|^2$$
>

## 9　Angular Momentum

## Quantum Rotations and Their Generators

$$
{}|\beta\rangle=\hat R_n(\varphi)|\alpha\rangle,\qquad \hat R_n(\varphi)=e^{-\frac i\hbar\hat{\vec{J}}\cdot\hat e_n\varphi} .
$$

Classical rotations:

$$
R_x(\varphi)=\begin{pmatrix}1&&\\&\cos\varphi&-\sin\varphi\\&\sin\varphi&\cos\varphi\end{pmatrix}\ {\longrightarrow\ R_x(\epsilon)=\begin{pmatrix}1&&\\&1-\frac{\epsilon^2}2&-\epsilon\\&\epsilon&1-\frac{\epsilon^2}2\end{pmatrix},\ \cdots}
$$

$$
R_y(\varphi)=\begin{pmatrix}\cos\varphi&&\sin\varphi\\&1&\\-\sin\varphi&&\cos\varphi\end{pmatrix},\qquad R_z(\varphi)=\begin{pmatrix}\cos\varphi&-\sin\varphi&\\\sin\varphi&\cos\varphi&\\&&1\end{pmatrix}
$$

$$
\begin{aligned} [R_x(\epsilon),R_y(\epsilon)]&=\begin{pmatrix}1&&\\&1-\frac{\epsilon^2}2&-\epsilon\\&\epsilon&1-\frac{\epsilon^2}2\end{pmatrix}\begin{pmatrix}1-\frac{\epsilon^2}2&&\epsilon\\&1&\\-\epsilon&&1-\frac{\epsilon^2}2\end{pmatrix}\\ &\quad-\begin{pmatrix}1-\frac{\epsilon^2}2&&\epsilon\\&1&\\-\epsilon&&1-\frac{\epsilon^2}2\end{pmatrix}\begin{pmatrix}1&&\\&1-\frac{\epsilon^2}2&-\epsilon\\&\epsilon&1-\frac{\epsilon^2}2\end{pmatrix}\\ &=\begin{pmatrix}1-\frac{\epsilon^2}2&0&\epsilon\\\epsilon^2&1-\frac{\epsilon^2}2&-\epsilon\\-\epsilon&\epsilon&1-\epsilon^2\end{pmatrix} -\begin{pmatrix}1-\frac{\epsilon^2}2&\epsilon^2&\epsilon\\0&1-\frac{\epsilon^2}2&-\epsilon\\-\epsilon&\epsilon&1-\epsilon^2\end{pmatrix}\\ &=\begin{pmatrix}0&-\epsilon^2&0\\\epsilon^2&0&0\\0&0&0\end{pmatrix}=R_z(\epsilon^2)-I . \end{aligned}
$$

We want to reproduce the same result for quantum rotations:

$$
\Big[e^{-\frac i\hbar J_x\epsilon},e^{-\frac i\hbar J_y\epsilon}\Big]=e^{-\frac i\hbar J_z\epsilon^2}-1,
$$

$$
\Big[\Big(1-\frac i\hbar J_x\epsilon-\frac{J_x^2\epsilon^2}{2\hbar^2}\Big),\Big(1-\frac i\hbar J_y\epsilon-\frac{J_y^2\epsilon^2}{2\hbar^2}\Big)\Big]=-\frac i\hbar J_z\epsilon^2 .
$$

Keeping the $\epsilon^2$ order: $[-iJ_x,-iJ_y]=-iJ_z$, i.e.

> **[Defining relation of angular momentum]**
> 
> $$[J_x,J_y]=i\hbar J_z,\qquad [J_i,J_j]=\epsilon_{ijk}\,i\hbar J_k$$
>

$$
\vec{J}\times\vec{J}=\epsilon_{ijk}J_iJ_j\hat e_k=\frac12\epsilon_{ijk}[J_i,J_j]\hat e_k=\frac{i\hbar}2\epsilon_{ijk}\epsilon_{ijl}J_l\hat e_k=i\hbar J_l\hat e_l=i\hbar\vec{J} .
$$

## Rotation of States

$$
{}|\alpha\rangle\longrightarrow|\beta\rangle=e^{-\frac i\hbar\vec{J}\cdot\hat e_n\varphi}|\alpha \rangle.
$$

Taking rotation about the $z$ axis as an example, $|\beta\rangle=e^{-\frac i\hbar J_z\varphi}|\alpha\rangle$:

$$
\begin{aligned} \langle J_x\rangle_\alpha\to\langle J_x\rangle_\beta&=\langle\alpha|e^{\frac i\hbar J_z\varphi}J_xe^{-\frac i\hbar J_z\varphi}|\alpha\rangle =\langle\alpha|J_x\cos\varphi-J_y\sin\varphi|\alpha\rangle=\langle J_x\rangle_\alpha\cos\varphi-\langle J_y\rangle_\alpha\sin\varphi . \end{aligned}
$$

$$
[J_z,J_\pm]=[J_z,J_x\pm iJ_y]=iJ_y\mp i\cdot iJ_x=iJ_y\pm J_x=\pm J_\pm,
$$

$$
J_zJ_\pm=J_\pm(J_z\pm1),\qquad f(J_z)J_\pm=J_\pm f(J_z\pm1),\qquad e^{iJ_z\varphi}J_\pm e^{-iJ_z\varphi}=J_\pm e^{\pm i\varphi},
$$

$$
\frac12(J_++J_-)\ \to\ \frac12\big(J_+e^{i\varphi}+J_-e^{-i\varphi}\big)=\mathrm{Re}\big(J_+e^{+i\varphi}\big)=J_x\cos\varphi-J_y\sin\varphi .
$$

$$
[\vec{J}^2,J_j]=J_i[J_i,J_j]+[J_i,J_j]J_i=J_i\epsilon_{ijk}iJ_k+i\epsilon_{ijk}J_kJ_i=i\epsilon_{ijk}(J_iJ_k+J_kJ_i)=0 .
$$

> **[Ladder operators]**
> 
> $$J_+|j,m\rangle=\sqrt{(j+m+1)(j-m)}\,|j,m+1\rangle,\qquad J_-|j,m\rangle=\sqrt{(j-m+1)(j+m)}\,|j,m-1\rangle$$
>

$$
J_+=a_1^\dagger a_2,\qquad \sqrt{(n_1+1)n_2}=\sqrt{(j+m+1)(j-m)},
$$

$$
\begin{aligned} J_x|j,m\rangle&=\frac{J_++J_-}2|j,m\rangle\\ &=\frac12\Big[\sqrt{(j+m+1)(j-m)}|j,m+1\rangle+\sqrt{(j-m+1)(j+m)}|j,m-1\rangle\Big],\\ J_y|j,m\rangle&=\frac{J_+-J_-}{2i}|j,m\rangle\\ &=\frac1{2i}\Big[\sqrt{(j+m+1)(j-m)}|j,m+1\rangle-\sqrt{(j-m+1)(j+m)}|j,m-1\rangle\Big]. \end{aligned}
$$

## Rotation Matrices

$$
\hat R_n(\varphi)=e^{-\frac i\hbar\hat{\vec{J}}\cdot\hat e_n\varphi} .
$$

Since $[J^2,\vec{J}]=0$, we have $[J^2,\hat R_n(\varphi)]=0$, **so $J^2$ and $R_n(\varphi)$ have common eigenstates.** $[J_z,R_n(\varphi)]\neq0$, so in the common $(\vec{J}^2,J_z)$ representation, in the basis $|j\,m\rangle$, $\hat R_n(\varphi)$ has **off-diagonal elements** (block-diagonal in $j$):

$$
R^{jj'}_{mm'}=\langle j\,m|\hat R_n(\varphi)|j',m'\rangle=\delta_{jj'}R^{jj}_{mm'} .
$$

$$
R_n(\varphi)=R(\alpha,\beta,\gamma)=R_z(\alpha)R_y(\beta)R_z(\gamma)=e^{-\frac i\hbar J_z\alpha}e^{-\frac i\hbar J_y\beta}e^{-\frac i\hbar J_z\gamma},
$$

Hence

$$
R^{jj}_{mm'}=\langle j,m|e^{-\frac i\hbar J_z\alpha}e^{-\frac i\hbar J_y\beta}e^{-\frac i\hbar J_z\gamma}|j,m'\rangle=e^{-i(m\alpha+m'\gamma)}\langle j,m|e^{-\frac i\hbar\hat J_y(\beta)}|j,m'\rangle .
$$

## Spin-1/2 Rotation Matrices

$$
e^{-\frac i\hbar\hat S_i\beta}=e^{-i\hat\sigma_i\frac\beta2}=\cos\frac\beta2-i\sigma_i\sin\frac\beta2 .
$$

Any spin state can be obtained by rotating $|S_z,+\rangle$:

$$
\begin{aligned} \chi&=\hat R_z(\alpha)\hat R_y(\beta)\chi_+=\Big(\cos\frac\alpha2-i\hat\sigma_z\sin\frac\alpha2\Big)\Big(\cos\frac\beta2-i\hat\sigma_y\sin\frac\beta2\Big)\chi_+\\ &=\begin{pmatrix}e^{-i\alpha/2}&\\&e^{i\alpha/2}\end{pmatrix}\begin{pmatrix}\cos\frac\beta2&-\sin\frac\beta2\\\sin\frac\beta2&\cos\frac\beta2\end{pmatrix}\begin{pmatrix}1\\0\end{pmatrix} =\begin{pmatrix}e^{-i\frac\alpha2}\cos\frac\beta2\\e^{i\frac\alpha2}\sin\frac\beta2\end{pmatrix}. \end{aligned}
$$

## Orbital Angular Momentum $\vec{L}=\vec{r}\times\vec{p}$

In spherical coordinates:

$$
\hat L^2=-\hbar^2\Big(\frac1{\sin\theta}\frac\partial{\partial\theta}\Big(\sin\theta\frac\partial{\partial\theta}\Big)+\frac1{\sin^2\theta}\frac{\partial^2}{\partial\varphi^2}\Big),\qquad \hat L_z=-i\hbar\frac\partial{\partial\varphi} .
$$

Common eigenstates of $(\vec{L}^2,L_z)$: $Y_{lm}(\theta,\varphi)$.

Ladder operators in the position representation:

$$
L_\pm=L_x\pm iL_y=i\hbar e^{\pm i\varphi}\Big(\mp i\frac\partial{\partial\theta}+\cot\theta\frac\partial{\partial\varphi}\Big),
$$

$$
L_+Y_{ll}(\theta,\varphi)=0\ \Rightarrow\ \Big(-i\frac1{\cot\theta}\frac\partial{\partial\theta}+\frac\partial{\partial\varphi}\Big)Y_{ll}(\theta,\varphi)=0\ \Rightarrow\ Y_{ll}(\theta,\varphi)=c_le^{il\varphi}\sin^l\theta .
$$

$$
{}|\theta,\varphi\rangle=R_z(\varphi)R_y(\theta)|0,\varphi\rangle,\qquad Y_{lm}(\theta,\varphi)=\langle\theta,\varphi|l,m\rangle,\qquad Y_{lm}(0,\varphi)=\sqrt{\frac{2l+1}{4\pi}}\,\delta_{m0} .
$$

## Angular-Momentum Coupling

$\vec{J}=\vec{J}_1+\vec{J}_2$; then $\vec{J}\times\vec{J}=i\vec{J}$, so it is still an angular-momentum operator, with eigenstates $|j\,m\rangle$.

Change of representation between the uncoupled & coupled representations: $|j_1m_1j_2m_2\rangle$ and $|j_1j_2jm\rangle$,

$$
[J^2,J_1^2]=0,\quad [J^2,J_2^2]=0,\quad [J^2,J_z]=0,\quad [J_1^2,J_z]=0,\quad [J_1^2,J_2^2]=0,\quad [J_2^2,J_z]=0 .
$$

> **[Clebsch–Gordan coefficients]**
> 
> $$|j_1j_2jm\rangle=\sum_{m_1m_2}|j_1m_1j_2m_2\rangle\langle j_1m_1j_2m_2|j_1j_2jm\rangle$$
>

$$
\begin{aligned} J_z|j_1j_2jm\rangle&=\sum_{m_1m_2}\langle j_1m_1j_2m_2|j_1j_2jm\rangle(J_{1z}+J_{2z})|j_1m_1j_2m_2\rangle\\ &=\sum_{m_1m_2}\langle j_1m_1j_2m_2|j_1j_2jm\rangle(m_1+m_2)|j_1m_1j_2m_2\rangle\\ &=m\sum_{m_1m_2}\langle j_1m_1j_2m_2|j_1j_2jm\rangle|j_1m_1j_2m_2\rangle, \end{aligned}
$$

Hence

$$
\sum_{m_1m_2}\underbrace{(m-m_1-m_2)}_{=0}\ \text{or}\ \underbrace{\langle j_1m_1j_2m_2|j_1j_2jm\rangle}_{=0}|j_1m_1j_2m_2\rangle=0 .
$$

For a nonzero CG coefficient $\Rightarrow$ $m=m_1+m_2$.

Range of $j$: $j=j_{\min},\dots,j_{\max}$, $j_{\max}=(m_1+m_2)_{\max}=j_1+j_2$. The dimension is unchanged: $D=(2j_1+1)(2j_2+1)$ (uncoupled representation),

$$
D=\sum_{j=j_{\min}}^{j_{\max}}(2j+1)=\frac{(2j_{\max}+2j_{\min}+2)(j_{\max}-j_{\min}+1)}2=j_{\max}^2-j_{\min}^2+2j_{\max}+1,
$$

hence $j_{\min}^2=(j_1-j_2)^2$.

## A Special Case of CG Coefficients: $l$-$\frac12$ Coupling

$$
{}|l,\tfrac 12,j,m\rangle=A|l,m-\tfrac 12,\tfrac 12,\tfrac 12\rangle+B|l,m+\tfrac 12,\tfrac 12,-\tfrac 12\rangle,
$$

$$
\begin{aligned} J^2|j\,m\rangle&=(L^2+S^2+2\vec{L}\cdot\vec{S})\times\Big(A|l,m-\tfrac 12,\tfrac 12,\tfrac 12\rangle+B|l,m+\tfrac 12,\tfrac 12,-\tfrac 12\rangle\Big)\\ &=j(j+1)\Big(A|l,m-\tfrac 12,\tfrac 12,\tfrac 12\rangle+B|l,m+\tfrac 12,\tfrac 12,-\tfrac 12\rangle\Big), \end{aligned}
$$

$$
\begin{aligned} (L^2+S^2+2\vec{L}\cdot\vec{S})&=\Big[l(l+1)+\frac34\Big]I+\vec{L}\cdot\vec{\sigma}\\ &=\begin{pmatrix}L^2+S^2+L_z&L_x-iL_y\\L_x+iL_y&L^2+S^2-L_z\end{pmatrix}\begin{pmatrix}A|l\ m-\frac 12\rangle\\B|l\ m+\frac 12\rangle\end{pmatrix}\\ &=j(j+1)\begin{pmatrix}A|l\ m-\frac 12\rangle\\B|l\ m+\frac 12\rangle\end{pmatrix}, \end{aligned}
$$

Hence

$$
\begin{cases} \big[l(l+1)+\frac34+(m-\frac12)-j(j+1)\big]A+\sqrt{\big(l-(m+\frac12)+1\big)\big(l+(m+\frac12)\big)}\,B=0,\\[1mm] \sqrt{\big(l+(m-\frac12)+1\big)\big(l-(m-\frac12)\big)}\,A+\big[l(l+1)+\frac34-(m+\frac12)-j(j+1)\big]B=0, \end{cases}
$$

$$
A=-\frac{\sqrt{\big(l-(m+\frac12)+1\big)\big(l+(m+\frac12)\big)}}{l(l+1)+\frac34+(m-\frac12)-j(j+1)}\,B .
$$

For $l=\frac12$, $|1\ 0\rangle=A|+\,-\rangle+B|-\,+\rangle$:

$$
A=-\frac{\sqrt{(\frac12-\frac12+1)(\frac12+\frac12)}}{\frac34+\frac34+(-\frac12)-2}B=-\frac{\sqrt1}{-1}B=B,\qquad |1\ 0\rangle=\frac1{\sqrt2}\big(|+\,-\rangle+|-\,+\rangle\big).
$$

For $l=1$, $|\frac 12\ \frac 12\rangle=A|0,\frac 12\rangle+B|1,-\frac 12\rangle$:

$$
A=-\frac{\sqrt{(1-1+1)(1+1)}}{2+\frac34+0-\frac34}B=-\frac{\sqrt2}2B,\qquad |\tfrac 12\ \tfrac 12\rangle=-\sqrt{\tfrac13}|0,\tfrac 12\rangle+\sqrt{\tfrac23}|1,-\tfrac 12\rangle .
$$

---

## Part.2 Bell Inequalities, Perturbation Theory and Path Integrals

The Advanced QM exam is over. I had derived everything in the lecture notes and finished 40 minutes early, but I still had brain farts on some questions, e.g. the quasiparticle distribution after the Hartree mean-field approximation (I took the quasiparticle number to be 0, kind of silly, which meant the Fermi-sea energy was missing from both my ground-state and excited-state energies; what an idiot I am, hope I don't get docked the full 12 points, TAT)

Once these review notes are tidied up, I'm off to review atomic and molecular physics

This set of notes mainly covers:

- Bell inequalities, the density matrix
- Perturbation theory: time-independent and time-dependent perturbations
- Path integrals: propagators and the Feynman Path Integral Formalism

Finally, Professor, please give me some partial credit for the working; at least I computed the commutators (sob)

The more I think about it, the dumber I feel...

## 10　Can Quantum Correlations Be Explained by Angular-Momentum Conservation and Locality Alone?

$$
\text{EPR state}\quad |j_1=\tfrac 12,j_2=\tfrac 12,j=0,m=0\rangle=\frac1{\sqrt2}\big(|+\,-\rangle-|-\,+\rangle\big)\qquad\text{{(QM description)}}
$$

Classical description: the total angular momentum is 0.

**(1) Starting from angular-momentum conservation & locality**: **the $S_z$ & $S_x$ states can be determined simultaneously.**

Particle A; particle B; probability.

(1); $|S_z+\rangle|S_x+\rangle$; $\xrightarrow{\text{angular momentum conservation}}$; $|S_z-\rangle|S_x-\rangle$; $1/4$; $N_1$.

(2); $|S_z+\rangle|S_x-\rangle$; $|S_z-\rangle|S_x+\rangle$; $1/4$; $N_2$.

(3); $|S_z-\rangle|S_x+\rangle$; $|S_z+\rangle|S_x-\rangle$; $1/4$; $N_3$.

(4); $|S_z-\rangle|S_x-\rangle$; $|S_z+\rangle|S_x+\rangle$; $1/4$; $N_4$.

$P\big(S_{A(i)}(\pm),S_{B(j)}(\pm)\big)$ (measurement):

$$
P(S_{Az}+,S_{Bx}-)=\tfrac14,\qquad P(S_{Az}+,S_{Bz}+)=0,\qquad P(S_{Az}+,S_{Bz}-)=\tfrac12 .
$$

**(2) Starting from quantum correlations**:

$$
P(S_{Az}+,S_{Bx}-)=\frac14={\frac12|\langle x-|z-\rangle|^2},\qquad |\langle x-|z-\rangle|^2=\frac12,
$$

$(A_z+)$ (probability $\frac12$) $\xrightarrow{\text{quantum collapse}}B|z-\rangle$, **$|x-\rangle=\frac1{\sqrt2}(|\uparrow\rangle-|\downarrow\rangle)$**;

$$
P(S_{Az}+,S_{Bz}+)=0,\qquad \tfrac12\to B|z-\rangle,\qquad |\langle z-|z+\rangle|^2=0 .
$$

------------------------------------------------------------------------

; ; P.

1; $+$; $+$; $+$; $\xrightarrow{\text{angular momentum conservation}}$; $-$; $-$; $-$; $N_1$.

2; $+$; $+$; $-$; $-$; $-$; $+$; $N_2$.

3; $+$; $-$; $+$; $-$; $+$; $-$; $N_3$.

4; $-$; $+$; $+$; $+$; $-$; $-$; $N_4$.

5; $-$; $-$; $+$; $+$; $+$; $-$; $N_5$.

6; $-$; $+$; $-$; $+$; $-$; $+$; $N_6$.

7; $+$; $-$; $-$; $-$; $+$; $+$; $N_7$.

8; $-$; $-$; $-$; $+$; $+$; $+$; $N_8$.

$$
\sum_iN_i=1,\qquad P\big(A_{(i)}(\pm),B_{(j)}(\pm)\big)=\ ?
$$

![Figure 4](/posts/advanced-qm-note-3/fig_4.png)

$$
\begin{aligned} P\big(A_{(a)}(+),B_{(b)}(+)\big)&=P\big(A_{(a)}(+),A_{(b)}(-)\big)=N_7+N_3,\\ P\big(A_{(a)}(+),B_{(c)}(+)\big)&=P\big(A_{(a)}(+),A_{(c)}(-)\big)=N_7+N_2,\\ P\big(A_{(c)}(+),B_{(b)}(+)\big)&=P\big(A_{(c)}(+),A_{(b)}(-)\big)=N_5+N_3 . \end{aligned}
$$

> **[Bell inequality]**
> 
> $$P\big(A_{(c)}(+),B_{(b)}(+)\big)+P\big(A_{(a)}(+),B_{(c)}(+)\big)\ \geq\ P\big(A_{(a)}(+),B_{(b)}(+)\big)$$
>

**Quantum mechanics**:

$$
\begin{aligned} P\big(A_{(a)}(+),B_{(b)}(+)\big)&={\frac12|\langle a-|b+\rangle|^2=\frac12\Big(\cos\frac{\pi-\theta_{ab}}2\Big)^2}\qquad\text{($A_{(a)}(+)$ with probability $\frac12$, $\to B_{(a)}(-)$)},\\ P\big(A_{(a)}(+),B_{(c)}(+)\big)&={\frac12\Big(\cos\frac{\pi-\theta_{ac}}2\Big)^2},\qquad P\big(A_{(c)}(+),B_{(b)}(+)\big)={\frac12\Big(\cos\frac{\pi-\theta_{cb}}2\Big)^2}. \end{aligned}
$$

**If they are compatible**:

$$
\sin^2\frac{\theta_{cb}}2+\sin^2\frac{\theta_{ac}}2\geq\sin^2\frac{\theta_{ab}}2,
$$

**The directions $a,b,c$ are arbitrary.**

## 11　Ensembles & the Density Matrix

$$
\rho=\sum_\alpha w_\alpha|\alpha\rangle\langle\alpha|,
$$

Average value:

$$
[A]=\sum_\alpha w_\alpha\langle\alpha|\hat A|\alpha\rangle=\sum_\alpha\langle\alpha|\Big(\sum_\beta w_\beta|\beta\rangle\langle\beta|\Big)\hat A|\alpha\rangle=\mathrm{Tr}(\hat\rho\hat A).
$$

The statistical properties do not change in time, and $w_\alpha$ is independent of time $t$: $\rho_S(t)=\sum_\alpha w_\alpha|\alpha,t\rangle\langle\alpha,t|$.

**Going from a non-equilibrium state to equilibrium, $P(|\alpha\rangle)$ changes, because the system is relaxing toward equilibrium.** If the relaxation time is very short, equilibrium is reached quickly, after which $w_\alpha(t)$ no longer changes. Only the dynamics of the states $|\alpha\rangle$ is left.

**Schrödinger Picture**:

$$
\begin{cases} i\hbar\dfrac\partial{\partial t}|\alpha,t\rangle=\hat H|\alpha,t\rangle\\[2mm] -i\hbar\dfrac\partial{\partial t}\langle\alpha,t|=\langle\alpha,t|\hat H\end{cases}
$$

$$
\begin{aligned} i\hbar\frac{\partial\rho}{\partial t}&=\sum_\alpha w_\alpha\Big[\Big(i\hbar\frac\partial{\partial t}|\alpha,t\rangle\Big)\langle\alpha,t|+|\alpha,t\rangle\Big(i\hbar\frac\partial{\partial t}\langle\alpha,t|\Big)\Big] =\sum_\alpha w_\alpha\big(\hat H|\alpha,t\rangle\langle\alpha,t|-|\alpha,t\rangle\langle\alpha,t|\hat H\big)\\ &=H\hat\rho-\hat\rho H=[H,\hat\rho] . \end{aligned}
$$

(This resembles the evolution of an operator in the Heisenberg Picture, but with the opposite sign; **since we are in the Schrödinger Picture here, it is the evolution of an operator built from the $|\ \rangle\langle\ |$ of evolving states**)

Here $|\alpha\rangle$ need not be an eigenstate of $\hat H$, so the interaction inside $\hat H$ can change the probabilities of being in $|n\rangle$, $|m\rangle$ $\Downarrow$ **but this stays within $H$: it is the result of the evolution of $|\alpha\rangle$ itself and does not change the probability of being in the state $|\alpha\rangle$, $w_\alpha$, which is fixed by the statistical properties!**

## 12　Change of Representation

$$
{}|m\rangle=\sum_i|i\rangle\langle i|m\rangle=\sum_i|i\rangle S_{im} .
$$

States:

$$
{}|\psi\rangle=\sum_m\langle m|\psi\rangle|m\rangle,\qquad \psi_M=S^\dagger\psi_I,\qquad \langle m|\psi\rangle=\sum_i\langle m|i\rangle\langle i|\psi\rangle=\sum_iS_{im}^*\langle i|\psi\rangle=\sum_i(S^\dagger)_{mi}\langle i|\psi\rangle .
$$

Observables:

$$
\hat F=\sum_{mn}|m\rangle F_{mn}\langle n|=\sum_{ij}|i\rangle\langle i|\hat F|j\rangle\langle j|,\qquad F_{mn}=\langle m|\hat F|n\rangle,
$$

$$
F_{ij}=\langle i|\hat F|j\rangle=\sum_{mn}\langle i|m\rangle F_{mn}\langle n|j\rangle=\sum_{mn}S_{im}F_{mn}(S^\dagger)_{nj},\qquad F_M=S^\dagger F_IS .
$$

$$
SS^\dagger=I:\qquad \langle i|j\rangle=\sum_m\langle i|m\rangle\langle m|j\rangle=\sum_mS_{im}(S^\dagger)_{mj}=(SS^\dagger)_{ij}=\delta_{ij} .
$$

## Momentum Operator in the Position Representation

$$
\underbrace{\langle x_1|[\hat x,\hat p]|x_2\rangle}_{(x_1-x_2)\langle x_1|\hat p|x_2\rangle}=\underbrace{i\hbar\langle x_1|x_2\rangle}_{i\hbar\delta(x_1-x_2)} \quad{\Rightarrow}\quad \langle x_1|\hat p|x_2\rangle=-i\hbar\partial_1\delta(x_1-x_2) .
$$

## 13　Uncertainty Relation

$$
\big(\langle\alpha|+\langle\beta|\lambda^*\big)\big(|\alpha\rangle+\lambda|\beta\rangle\big)\geq0 .
$$

Substituting $\lambda=-\dfrac{\langle\beta|\alpha\rangle}{\langle\beta|\beta\rangle}$ gives $\langle\alpha|\alpha\rangle-\dfrac{|\langle\beta|\alpha\rangle|^2}{\langle\beta|\beta\rangle}\geq0$, hence $\langle\alpha|\alpha\rangle\langle\beta|\beta\rangle\geq|\langle\beta|\alpha\rangle|^2$.

Let $|\alpha\rangle=\Delta\hat A|\psi\rangle$, $|\beta\rangle=\Delta\hat B|\psi\rangle$:

$$
\langle\Delta\hat A^2\rangle\langle\Delta\hat B^2\rangle\geq|\langle\Delta\hat A\Delta\hat B\rangle|^2,\qquad \Delta\hat A\Delta\hat B=\frac12[\Delta\hat A,\Delta\hat B]+\frac12\{\Delta\hat A,\Delta\hat B\},
$$

$$
\langle\Delta\hat A\Delta\hat B\rangle=\underbrace{\frac12\langle[\Delta\hat A,\Delta\hat B]\rangle}_{\text{imaginary}}+\underbrace{\frac12\langle\{\Delta\hat A,\Delta\hat B\}\rangle}_{\text{real}},\qquad [\Delta A,\Delta B]^\dagger=-[\Delta A,\Delta B] .
$$

Hence

$$
{}|\langle\Delta\hat A\Delta\hat B\rangle|^2=\frac14|\langle[\Delta\hat A,\Delta\hat B]\rangle|^2+\frac14|\langle\{\Delta\hat A,\Delta\hat B\}\rangle|^2,\qquad [\Delta A,\Delta B]=[A,B],
$$

> **[Uncertainty relation]**
> 
> $$\langle\Delta A^2\rangle\langle\Delta B^2\rangle\geq\frac14|\langle[\hat A,\hat B]\rangle|^2$$
>

Minimum-uncertainty states:

- Equality holds in the Schwarz inequality: $\langle\Delta\hat A^2\rangle\langle\Delta\hat B^2\rangle=|\langle\Delta\hat A\Delta\hat B\rangle|^2$;

- $\langle\{\Delta\hat A,\Delta\hat B\}\rangle=0$.

$$
(1) \to\ \Delta\hat B|\psi\rangle=c\,\Delta\hat A|\psi \rangle
$$

$$
(2) \to\ \langle\psi|\Delta\hat A\Delta\hat B|\psi\rangle+\langle\psi|\Delta\hat B\Delta\hat A|\psi\rangle=(c+c^*)\langle\Delta A^2\rangle=0,\quad c=ia,
$$

Hence $(B-\langle B\rangle)|\psi\rangle=ia(\hat A-\langle A\rangle)|\psi\rangle$.

**Position & momentum**:

$$
\Big(-i\hbar\frac d{dx}-\langle\hat p\rangle\Big)\langle x|\psi\rangle=ia(x-\langle x\rangle)\langle x|\psi\rangle \ \Rightarrow\ \langle x|\psi\rangle=Ae^{-a\frac{(x-\langle x\rangle)^2}{2\hbar}}e^{i\frac{\langle p\rangle x}\hbar} .
$$

## $\Delta t\cdot\Delta E\geq\hbar/2$

$\Delta E\equiv\sqrt{\langle(\Delta\hat H)^2\rangle}$, $\langle\hat F\rangle=\langle t|\hat F|t\rangle$, $i\hbar\frac\partial{\partial t}|t\rangle=H|t\rangle$:

$$
\frac{d\langle\hat F\rangle}{dt}=\Big(\frac\partial{\partial t}\langle t|\Big)\hat F|t\rangle+\langle t|\frac{\partial\hat F}{\partial t}|t\rangle+\langle t|\hat F\Big(\frac\partial{\partial t}|t\rangle\Big) =\frac1{i\hbar}\langle[\hat F,\hat H]\rangle+\Big\langle\frac{\partial\hat F}{\partial t}\Big\rangle,
$$

$$
\langle(\Delta\hat F)^2\rangle\langle(\Delta\hat H)^2\rangle\geq\frac14|\langle[\hat F,\hat H]\rangle|^2=\frac{\hbar^2}4\Big|\frac{d\langle\hat F\rangle}{dt}\Big|^2,
$$

$$
\Delta F\cdot\Delta E\geq\frac\hbar2\frac{\Delta F}{\Delta t},\qquad \text{hence}\ \Delta t=\frac{\Delta F}{\big|\frac{d\langle\hat F\rangle}{dt}\big|} .
$$

## 14　The Three Pictures

$$
i\hbar\frac d{dt}U=HU,\qquad U=e^{-\frac i\hbar Ht} .
$$

**(1) Schrödinger**:

$$
{}|\psi(t)\rangle_S=U(t)|\psi(0)\rangle_S,\qquad \hat A_S(t)=\hat A(0),
$$

$$
\langle\psi|\hat A|\psi\rangle={}_S\langle\psi(t)|\hat A_S|\psi(t)\rangle_S=\langle\psi(0)|U^\dagger(t)\hat A(0)U(t)|\psi(0)\rangle .
$$

**(2) Heisenberg**:

$$
{}|\psi(t)\rangle_H=|\psi(0)\rangle_H,\qquad A_H=U^\dagger\hat A_H(0)U,\qquad i\hbar\frac{dA_H}{dt}={-U^\dagger HAU+U^\dagger AHU=[A,H]},
$$

$$
i\hbar\frac{d\rho_S}{dt}=H\rho_S-\rho_SH=[H,\rho_S] .
$$

**(3) Interaction Picture**:

$$
H=H_0+H_I,\qquad U=U_0U_I,\qquad |\psi(t)\rangle_I=U_I(t)|\psi(0)\rangle_I,\qquad A_I(t)=U_0^\dagger(t)A_I(0)U_0(t),
$$

then

$$
i\hbar\frac\partial{\partial t}|\psi(t)\rangle_I=H_I|\psi(t)\rangle_I,\qquad \frac d{dt}\hat A_I(t)=\frac1{i\hbar}[\hat A_I,\hat H_0] .
$$

Perturbative expansion in the interaction picture:

$$
\int_{t_0}^tdt\,i\hbar\frac\partial{\partial t}U_I(t)=\int_{t_0}^tH_IU_I,\qquad U_I(t,t_0)=1+\frac{-i}\hbar\int_{t_0}^tdt'\,\hat H_I(t')\hat U_I(t',t_0) .
$$

$$
\begin{aligned} 0\ \text{th order}\quad U_I^{(0)}(t,t_0)&=1,\\ 1\ \text{st order}\quad U_I^{(1)}(t,t_0)&=1+\frac{-i}\hbar\int_{t_0}^tdt'\,\hat H_I(t'),\\ 2\ \text{nd order}\quad U_I^{(2)}(t,t_0)&=1+\frac{-i}\hbar\int_{t_0}^tdt_1\,\hat H_I(t_1)\Big(1+\frac{-i}\hbar\int_{t_0}^{t_1}dt_2\,\hat H_I(t_2)\Big)\\ &=1+\frac{-i}\hbar\int_{t_0}^tdt_1\,\hat H_I(t_1)+\frac1{2!}\Big(\frac{-i}\hbar\Big)^2\int_{t_0}^t\!\!\int_{t_0}^tdt_1dt_2\,\mathcal T\big(\hat H_I(t_1)\hat H_I(t_2)\big). \end{aligned}
$$

Time-evolution operator for states in the Interaction Picture:

> **[Time-evolution operator in the interaction picture (Dyson series)]**
> 
> $$\hat U(t,t_0)=\sum_{n=0}^\infty\frac1{n!}\Big(\frac{-i}\hbar\Big)^n\int_{t_0}^tdt_1\cdots dt_n\,\mathcal T\big(\hat H_I(t_1)\cdots\hat H_I(t_n)\big)\equiv\mathcal T e^{-\frac i\hbar\int_{t_0}^tdt_1\hat H_I(t_1)}$$
>

## 15　Time-Independent Perturbation Theory

$$
(\hat H^{(0)}+\hat H')\big(|n\rangle^{(0)}+|n\rangle^{(1)}+|n\rangle^{(2)}+\cdots\big)=\big(E_n^{(0)}+E_n^{(1)}+E_n^{(2)}+\cdots\big)\big(|n\rangle^{(0)}+|n\rangle^{(1)}+|n\rangle^{(2)}+\cdots\big).
$$

**0th order**: $\hat H^{(0)}|n\rangle^{(0)}=E_n^{(0)}|n\rangle^{(0)}$.

**1st order**:

$$
\hat H'|n\rangle^{(0)}+\hat H^{(0)}|n\rangle^{(1)}=E_n^{(0)}|n\rangle^{(1)}+E_n^{(1)}|n\rangle^{(0)} .
$$

$$
\begin{aligned} \langle n|^{(0)}:&\quad {}^{(0)}\langle n|\hat H'|n\rangle^{(0)}=E_n^{(1)},\\ \langle m|^{(0)}:&\quad \langle m|\hat H'|n\rangle+E_m^{(0)}\langle m|n^{(1)}\rangle=E_n^{(0)}\langle m|n^{(1)}\rangle, \end{aligned}
$$

Hence

$$
\langle m|n^{(1)}\rangle=\frac{\langle m|H'|n\rangle}{E_n^{(0)}-E_m^{(0)}},\qquad |n^{(1)}\rangle=\sum_{m\neq n}\frac{|m\rangle\langle m|H'|n\rangle}{E_n^{(0)}-E_m^{(0)}} .
$$

**2nd order**:

$$
\hat H'|n\rangle^{(1)}+H^{(0)}|n\rangle^{(2)}=E_n^{(0)}|n\rangle^{(2)}+E_n^{(1)}|n\rangle^{(1)}+E_n^{(2)}|n\rangle^{(0)} .
$$

$\langle n|^{(0)}$: $\langle n^{(0)}|\hat H'|n\rangle^{(1)}=E_n^{(2)}$,

> **[Second-order energy correction]**
> 
> $$E_n^{(2)}=\sum_{m\neq n}\frac{|\langle n|H'|m\rangle|^2}{E_n^{(0)}-E_m^{(0)}}$$
>

$\langle m|^{(0)}$:

$$
\langle m|H'|n\rangle^{(1)}+E_m^{(0)}\langle m|n^{(2)}\rangle=E_n^{(0)}\langle m|n^{(2)}\rangle+E_n^{(1)}\langle m|n\rangle^{(1)},
$$

Hence

$$
\begin{aligned} \langle m|n^{(2)}\rangle&=\frac{E_n^{(1)}\langle m|n^{(1)}\rangle-\langle m|H'|n\rangle^{(1)}}{E_m^{(0)}-E_n^{(0)}} =\frac{E_n^{(1)}\dfrac{\langle m|H'|n\rangle}{E_n-E_m}-\sum_{m'\neq n}\dfrac{\langle m|H'|m'\rangle\langle m'|H'|n\rangle}{E_n-E_{m'}}}{E_m-E_n}\\ &=-\frac{\langle m|H'|n\rangle\langle n|H'|n\rangle}{(E_m-E_n)^2}+\cdots \end{aligned}
$$

## Degenerate Perturbation Theory (2nd-Order Energy Correction, Including the 1st-Order State Correction)

$$
{}|\psi(\lambda)\rangle=|\psi^{(0)}\rangle+\lambda|\psi^{(1)}\rangle=\sum_\alpha c_\alpha|\alpha\rangle+\sum_md_m|m\rangle,
$$

$$
\hat H'|n\rangle^{(0)}+\hat H^{(0)}|n\rangle^{(1)}=E_n^{(0)}|n\rangle^{(1)}+E_n^{(1)}|n\rangle^{(0)},
$$

$$
\sum_\alpha c_\alpha\langle\alpha'|H'|\alpha\rangle=E_n^{(1)}c_{\alpha'},\qquad \sum_\alpha\big[\langle\alpha'|H'|\alpha\rangle-E_n^{(1)}\delta_{\alpha\alpha'}\big]c_\alpha=0,
$$

$$
{\mathrm{Det}\big|\langle\alpha'|H'|\alpha\rangle-E_n^{(1)}\delta_{\alpha\alpha'}\big|=0} .
$$

$$
\langle m|\hat H'\sum_\alpha c_\alpha|\alpha\rangle+E_m^{(0)}d_m=E_n^{(0)}d_m,\qquad d_m=\frac{\langle m|\hat H'\sum_\alpha c_\alpha|\alpha\rangle}{E_n^{(0)}-E_m^{(0)}} .
$$

$$
\hat H'|n\rangle^{(1)}+H^{(0)}|n\rangle^{(2)}=E_n^{(0)}|n\rangle^{(2)}+E_n^{(1)}|n\rangle^{(1)}+E_n^{(2)}|n\rangle^{(0)} .
$$

Acting with $\langle\alpha'|$:

$$
{\sum_{m\neq\alpha}\frac{\sum_\alpha c_\alpha\langle\alpha'|H'|m\rangle\langle m|H'|\alpha\rangle}{E_\alpha^{(0)}-E_m^{(0)}}}=c_{\alpha'}E_n^{(2)}
$$

## 16　Time-Dependent Perturbation Theory

General discussion: $|\psi(t)\rangle=\sum_ma_m(t)|m\rangle e^{-\frac{i\varepsilon_m}\hbar t}$,

$$
i\hbar\frac\partial{\partial t}|\psi(t)\rangle=(H+H')|\psi(t)\rangle,
$$

$$
i\hbar\sum_m\frac{da_m}{dt}|m\rangle e^{-\frac{i\varepsilon_mt}\hbar}=\sum_ma_m(t)e^{-\frac{i\varepsilon_mt}\hbar}H'(t)|m\rangle,
$$

$$
i\hbar\frac{da_m}{dt}=\sum_na_n(t)e^{i\frac{(\varepsilon_m-\varepsilon_n)t}\hbar}\langle m|H'(t)|n\rangle=\sum_na_n(t)H'_{mn}e^{i\omega_{mn}t} .
$$

Integral equation:

$$
a_m(t)=a_m(0)+\frac1{i\hbar}\int_0^t\sum_na_n(t')H'_{mn}(t')e^{\frac{i(\varepsilon_m-\varepsilon_n)t'}\hbar}dt' .
$$

Iterative perturbative solution: $a_m^{(0)}(t)=\delta_{mk}$ (the initial state is the state $k$).

$$
\text{1st order}\quad a_m^{(1)}(t)=\delta_{mk}+\frac1{i\hbar}\int_0^tH'_{mk}(t')e^{\frac{i(\varepsilon_m-\varepsilon_k)t'}\hbar}dt' .
$$

2nd order:

$$
\begin{aligned} a_m^{(2)}(t)&=\delta_{mk}+\frac1{i\hbar}\int_0^t\sum_{m'}\Big(\delta_{m'k}+\frac1{i\hbar}\int_0^{t''}H'_{m'k}(t')e^{\frac{i(\varepsilon_{m'}-\varepsilon_k)t'}\hbar}dt'\Big) \times H'_{mm'}(t'')e^{\frac{i(\varepsilon_m-\varepsilon_{m'})t''}\hbar}dt''\\ &=a_m^{(1)}(t)+\frac1{(i\hbar)^2}\sum_{m'}\int_0^tdt''\int_0^{t''}dt'\,H'_{mm'}(t'')H'_{m'k}(t')e^{i\omega_{mm'}t''}e^{i\omega_{m'k}t'} . \end{aligned}
$$

## Different Types of Time-Dependent Perturbation

**(1) Impulse perturbation**: at $t=0$ the system is in $|nlm\rangle=|1\,0\,0\rangle$, $\hat H'(t)=e\mathcal E_0\hat z\,\delta(t-0^+)$.

$$
\begin{aligned} a^{(1)}_{nlm}(t)&{}=\frac1{i\hbar}\int_0^tH'_{nlm,100}(t')e^{i\omega_{nlm,100}t'}dt'\\ &{}=\frac{e\mathcal E_0z_{nlm,100}}{i\hbar}\int_0^te^{i\omega_{nlm,100}t'}\delta(t'-0^+)dt'=\frac{e\mathcal E_0z_{nlm,100}}{i\hbar} . \end{aligned}
$$

Computing the matrix elements:

$$
\begin{aligned} \langle nlm|\hat z|1\,0\,0\rangle&=\int d^3\vec{r}\int d^3\vec{r}'\,\langle nlm|\vec{r}\rangle\langle\vec{r}|\hat z|\vec{r}'\rangle\langle\vec{r}'|100\rangle =\int d^3\vec{r}\,R_{nl}^*(r)Y_{lm}^*(\Omega)\,r\cos\theta\,R_{10}(r)Y_{00}(\Omega). \end{aligned}
$$

$Y_{00}(\Omega)\cos\theta\sim Y_{10}(\Omega)$, hence $\langle100|\hat z|100\rangle=0$. Hence

$$
\sum_{nlm\neq100}|a^{(1)}_{nlm}(t)|^2=\sum_{nlm}|a^{(1)}_{nlm}(t)|^2=\sum_{nlm}\Big(\frac{e\mathcal E_0}\hbar\Big)^2|\langle nlm|\hat z|100\rangle|^2=\Big(\frac{e\mathcal E_0}\hbar\Big)^2\langle100|\hat z^2|100\rangle .
$$

$$
\begin{aligned} R_{1,0}&=\Big(\frac Z{a_0}\Big)^{3/2}2e^{-\rho}, & R_{2,0}&=\Big(\frac Z{2a_0}\Big)^{3/2}2(1-\rho)e^{-\rho},\\ R_{2,1}&=\Big(\frac Z{2a_0}\Big)^{3/2}\frac2{\sqrt3}\rho e^{-\rho}, & R_{3,0}&=\Big(\frac Z{3a_0}\Big)^{3/2}2\Big(1-2\rho+\frac23\rho^2\Big)e^{-\rho},\\ R_{3,1}&=\Big(\frac Z{3a_0}\Big)^{3/2}\frac{4\sqrt2}3\rho\Big(1-\frac12\rho\Big)e^{-\rho}, & R_{3,2}&=\Big(\frac Z{3a_0}\Big)^{3/2}\frac{2\sqrt2}{3\sqrt5}\rho^2e^{-\rho}, \end{aligned}
$$

Normalization: $\int_0^\infty R_{n,l}^2r^2dr=1$.

Computing $\langle100|r^2|100\rangle$:

$$
\langle100|r^2|100\rangle=a_0^2\int_0^\infty(2e^{-\rho})^2\rho^4d\rho
$$

$$
=\frac18a_0^2\int_0^\infty e^{-2\rho}(2\rho)^4d(2\rho)=\frac18a_0^2\cdot4!=3a_0^2,\qquad \langle100|z^2|100\rangle=a_0^2 .
$$

## Adiabatic Perturbation

$H'(t)=\hat Fe^{t/\tau}$, $t<0$.

$$
a_m^{(1)}(t)=a_m(t_0)+\frac1{i\hbar}\int_{t_0}^tH'_{mn}(t')e^{i\omega_{mn}t'}dt',
$$

$$
a_m^{(1)}(0)=\frac1{i\hbar}\int_{-\infty}^0F_{mn}e^{i(\omega_{mn}-\frac i\tau)t'}dt'=\frac{F_{mn}}{i\hbar(\frac1\tau+i\omega_{mn})},
$$

$$
\tau\to\infty:\qquad a_m^{(1)}(0)=\frac{F_{mn}}{\varepsilon_n-\varepsilon_m}\qquad\text{(adiabatic transition into the perturbed state)} .
$$

## Constant Perturbation

$$
a_m^{(1)}(t)=\frac{F_{mn}}{i\hbar}\int_0^te^{i\omega_{mn}t'}dt'=-\frac{F_{mn}(e^{i\omega_{mn}t}-1)}{\hbar\omega_{mn}},\qquad |a_m^{(1)}(t)|^2=\frac{|F_{mn}|^2}{\hbar^2}\frac{\sin^2(\frac{\omega_{mn}t}2)}{(\frac{\omega_{mn}}2)^2},
$$

$$
t\to\infty:\qquad |a_m^{(1)}(t)|^2=\frac{|F_{mn}|^2}{\hbar^2}2\pi t\,\delta(\omega_{mn})=2\pi\frac{|F_{mn}|^2}\hbar\delta(\varepsilon_m-\varepsilon_n)t,
$$

$\delta(\alpha x)=\frac1\alpha\delta(x)$, $\alpha\delta(\alpha x)=\delta(x)$. **Transition probability**:

$$
\frac d{dt}|a_m^{(1)}(t)|^2=2\pi\frac{|F_{mn}|^2}\hbar\delta(\varepsilon_m-\varepsilon_n) .
$$

A constant perturbation can only cause **transitions between states of the same energy**.

For a continuous spectrum, from the initial state $|n\rangle$ into a continuum, with density of states $\rho(\varepsilon_m)$, of final states $|m\rangle$:

> **[Fermi Golden Rule]**
> 
> $$R=2\pi\frac{|F_{mn}|^2}\hbar\rho(\varepsilon_n)$$
>

A periodic perturbation can cause transitions between different energies. $\displaystyle\lim_{t\to\infty}\frac{\sin^2xt}{tx^2}=\pi\delta(x)$.

$$
\hat H'(t)=\hat F\cos\omega t,
$$

$$
\begin{aligned} a_m^{(1)}&{}=\frac1{i\hbar}\int_0^tF_{mn}\cos(\omega t')e^{i\omega_{mn}t'}dt'=\frac{F_{mn}}{2i\hbar}\int_0^t\big[e^{i(\omega+\omega_{mn})t'}+e^{i(\omega_{mn}-\omega)t'}\big]dt'\\ &=\frac{F_{mn}}{2i\hbar}\Big[\frac{e^{i(\omega+\omega_{mn})t}-1}{i(\omega+\omega_{mn})}+\frac{e^{i(\omega_{mn}-\omega)t}-1}{i(\omega_{mn}-\omega)}\Big] \approx-\frac{F_{mn}}{2\hbar}\frac{e^{i(\omega_{mn}\mp\omega)t}-1}{\omega_{mn}\mp\omega}, \end{aligned}
$$

$$
{}|a_m^{(1)}|^2=\frac{|F_{mn}|^2}{\hbar^2}\frac{\sin^2\big((\omega_{mn}\mp\omega)\frac t2\big)}{(\omega_{mn}\mp\omega)^2}\ \overset{t\to\infty}{\approx}\ \pi\frac{|F_{mn}|^2}{2\hbar}t\,\delta(\varepsilon_m-\varepsilon_n\mp\hbar\omega),
$$

Hence

$$
R=\frac{\pi|F_{mn}|^2}{2\hbar}\delta(\varepsilon_m-\varepsilon_n\mp\hbar\omega) .
$$

## 17　Coherent States: Minimum-Uncertainty States

$$
\hat a|\alpha\rangle=\alpha|\alpha\rangle,\qquad \langle\alpha|\hat a^\dagger=\langle\alpha|\alpha^*,\qquad |\alpha\rangle=\sum_n|n\rangle\langle n|\alpha\rangle,
$$

$$
{}|n\rangle=\frac1{\sqrt{n!}}(a^\dagger)^n|0\rangle,\qquad \langle n|\alpha\rangle=\frac1{\sqrt{n!}}\langle0|\hat a^n|\alpha\rangle=\frac{\alpha^n}{\sqrt{n!}}\langle0|\alpha\rangle,
$$

$$
1=\sum|\langle n|\alpha\rangle|^2=|\langle0|\alpha\rangle|^2e^{|\alpha|^2}\ \Rightarrow\ \langle0|\alpha\rangle=e^{-|\alpha|^2/2},
$$

> **[Coherent state]**
> 
> $$|\alpha\rangle=e^{-\frac{|\alpha|^2}2}\sum_n\frac{\alpha^n}{\sqrt{n!}}|n\rangle$$
>

## $|\alpha\rangle$ Is Normalized but Not Orthogonal

$$
\langle\alpha|\beta\rangle=e^{-\frac{|\alpha|^2+|\beta|^2}2}\sum_{n,m}\frac{(\alpha^*)^n\beta^m}{\sqrt{n!m!}}\langle n|m\rangle =e^{-\frac{|\alpha|^2+|\beta|^2}2}\sum_n\frac{(\alpha^*\beta)^n}{n!}=e^{\alpha^*\beta-\frac{|\alpha|^2+|\beta|^2}2} .
$$

## Completeness of $|\alpha\rangle$

$\alpha=|\alpha|e^{i\varphi}$:

$$
\begin{aligned} \int d^2\alpha|\alpha\rangle\langle\alpha|&=\int|\alpha|d|\alpha|\,d\varphi\,e^{-|\alpha|^2}\sum_{n,m}\frac{\alpha^n(\alpha^*)^m}{\sqrt{n!m!}}|n\rangle\langle m|\\ &=\int|\alpha|d|\alpha|\,d\varphi\,e^{-|\alpha|^2}\sum_{n,m}\frac{|\alpha|^{n+m}e^{i(n-m)\varphi}}{\sqrt{n!m!}}|n\rangle\langle m|\\ &=2\pi\int|\alpha|d|\alpha|\,e^{-|\alpha|^2}\sum_n\frac{|\alpha|^{2n}}{n!}|n\rangle\langle n|\\ &=\sum_n|n\rangle\langle n|\frac1{n!}2\pi\int rdr\,e^{-r^2}r^{2n}=\sum_n|n\rangle\langle n|\frac1{n!}2\pi\frac{n!}2=\pi I . \end{aligned}
$$

## 18　Feynman Path-Integral Quantization

$$
{}|\psi(t)\rangle=U(t,t_0)|\psi(t_0)\rangle,
$$

$$
\Rightarrow\ \langle x|\psi(t)\rangle=\int\langle x|U(t,t_0)|x_0\rangle\langle x_0|\psi(t_0)\rangle dx_0=\int dx_0\,K(x,t;x_0,t_0)\psi(x_0,t_0),
$$

$$
i\hbar\frac\partial{\partial t}\hat U(t,t_0)=\hat H\hat U(t,t_0),\qquad i\hbar\frac\partial{\partial t}K(\vec{x},t;\vec{x}_0,t_0)=\langle\vec{x}|\hat HU(t,t_0)|\vec{x}_0\rangle=\hat H(\vec{x},-i\hbar\nabla)K(\vec{x},t;\vec{x}_0,t_0) .
$$

**Free-particle propagator**, $\hat H=\dfrac{\hat p^2}{2m}$:

$$
\begin{aligned} K(x,t;x_0,t_0)&=\langle x|e^{-\frac i\hbar H(t-t_0)}|x_0\rangle=\int\langle x|p\rangle e^{-\frac i\hbar\frac{p^2}{2m}(t-t_0)}\langle p|x_0\rangle dp\\ &=\frac1{2\pi\hbar}\int e^{-\frac i{2m\hbar}p^2(t-t_0)}e^{ip(x-x_0)/\hbar}dp\\ &=\frac1{2\pi\hbar}\int_{-\infty}^{+\infty}e^{-\frac i\hbar\big[\frac{p^2}{2m}(t-t_0)-p(x-x_0)\big]}dp\\ &=\frac1{2\pi\hbar}\int_{-\infty}^{+\infty}e^{-\frac i{2m\hbar}(t-t_0)\big[p^2-p\frac{2m(x-x_0)}{t-t_0}\big]}dp\\ &=\frac1{2\pi\hbar}\sqrt{\frac{2m\hbar}{i(t-t_0)}}\sqrt\pi\,e^{\frac i{2m\hbar}(t-t_0)\big(\frac{m(x-x_0)}{t-t_0}\big)^2}\\ &=\sqrt{\frac m{2i\pi\hbar(t-t_0)}}\,e^{\frac{im(x-x_0)^2}{2\hbar(t-t_0)}} . \end{aligned}
$$

**Harmonic-oscillator propagator**:

$$
\langle x|e^{-\frac i\hbar\hat H(t-t_0)}|x_0\rangle=\sum_n\langle x|n\rangle e^{-i(n+\frac12)\omega_c(t-t_0)}\langle n|x_0\rangle .
$$

**Orthonormality of the propagator**: $\langle x|x_0\rangle=\delta(x-x_0)$.

**Closed propagator and thermodynamics**:

$$
\begin{aligned} \int d^3\vec{x}\,K(\vec{x},t;\vec{x},0)&=\int d^3\vec{x}\,\langle\vec{x}|e^{-\frac i\hbar\hat Ht}|\vec{x}\rangle\\ &=\sum_E\int d^3\vec{x}\,\langle\vec{x}|E\rangle\langle E|e^{-\frac i\hbar\hat Ht}|\vec{x}\rangle =\sum_E\int d^3\vec{x}\,\langle E|\vec{x}\rangle\langle\vec{x}|E\rangle e^{-\frac{iEt}\hbar}\\ &=\sum_Ee^{-\frac{iEt}\hbar}\ \xrightarrow{\ \frac{it}\hbar\to\frac1T\ }\ \sum_Ee^{-\frac ET}=Z . \end{aligned}
$$

$$
K(\vec{x}_3,t_3;\vec{x}_1,t_1)=\int d^3\vec{x}_2\,K(\vec{x}_3,t_3;\vec{x}_2,t_2)K(\vec{x}_2,t_2;\vec{x}_1,t_1)=\int\prod_{i=1}^Nd\vec{x}_i\,K(\vec{x}_{i+1},t_{i+1};\vec{x}_i,t_i) .
$$

## Feynman Path Integral Quantization

path $[x]$:

$$
P[x]=Ce^{\frac i\hbar S[x]},\qquad S[x]=\int_{t_A}^{t_B}\mathcal L(x)dt,
$$

> **[Path integral]**
> 
> $$K(x_B,t_B;x_A,t_A)=C\int_{x_A}^{x_B}[dx]\,e^{\frac i\hbar S[x(t)]}$$
>

The constant $C$ is fixed by normalization: **$K(x,t_0;x_0,t_0)=\delta(x-x_0)$**.

When $\mathcal L$ is quadratic in $x$, it is exactly integrable:

$$
\mathcal L(x)=a\dot x^2+bx\dot x+cx^2+d\dot x+ex+f .
$$

$x(t)=\bar x(t)+y(t)$ **($\bar x$: classical, $y$: quantum)**,

$$
\mathcal L(x)=\underbrace{\mathcal L_c(\bar x)}_{\text{classical}}+\underbrace{\mathcal L_m(\bar x,y)}_{\text{mixed}}+\underbrace{\mathcal L_q(y)}_{\text{quantum}},\qquad S[x]=\int_{t_A}^{t_B}\mathcal L(x)dt=S_c[\bar x]+S_m[\bar x,y]+S_q[y],
$$

$$
S_c[\bar x]=\int_{t_A}^{t_B}\mathcal L_c(\bar x)dt\quad{\text{(constant)}},
$$

$$
\begin{aligned} S_m[\bar x]&{}=\int_{t_A}^{t_B}\mathcal L_m(\bar x,y)dt=\int_{t_A}^{t_B}\big(2a\dot{\bar x}\dot y+b\bar x\dot y+b\dot{\bar x}y+2c\bar xy+d\dot y+ey\big)dt\\ &{}=\int_{t_A}^{t_B}\big[\dot y(2a\dot{\bar x}+b\bar x+d)+y(b\dot{\bar x}+2c\bar x+e)\big]dt\\ &=-\int_{t_A}^{t_B}y{\Big[\underbrace{\frac{d(2a\dot{\bar x}+b\bar x+d)}{dt}-(b\dot{\bar x}+2c\bar x+e)}_{=\frac d{dt}\frac{\partial\mathcal L_c}{\partial\dot{\bar x}}-\frac{\partial\mathcal L_c}{\partial\bar x}}\Big]}dt=0, \end{aligned}
$$

$$
S_q[y]=\int_{t_A}^{t_B}(a\dot y^2+by\dot y+cy^2)dt .
$$

Hence

$$
\begin{aligned} K(x_B,t_B;x_A,t_A)&=C\int_{x_A}^{x_B}[dx]\,e^{\frac i\hbar S[x]} =Ce^{\frac i\hbar S_c[\bar x]}\int_{0\ (y_A=0)}^{0\ (y_B=0)}[dy]\,e^{\frac i\hbar\int_{t_A}^{t_B}(a\dot y^2+by\dot y+cy^2)dt}\\ &=F(t_A,t_B)\,e^{\frac i\hbar S_c[\bar x]} . \end{aligned}
$$

$F(t_A,t_B)$: the quantum part, a function of the 2 time endpoints only; $e^{\frac i\hbar S_c[\bar x]}$: the classical part, where the action of the classical path enters the phase.

**The above discussion holds for Gaussian (quadratic) Lagrangians.**

## Path Integral Formalism: $\mathcal L(x)=\frac m2\dot x^2$

Classical path:

$$
\bar x(t)=\frac{x_A-x_B}{t_A-t_B}(t-t_B)+x_B,
$$

$$
\mathcal L_c=\frac m2\dot{\bar x}^2=\frac m2\Big(\frac{x_A-x_B}{t_A-t_B}\Big)^2 .
$$

Action and propagator:

$$
S[\bar x]=\frac{m(x_A-x_B)^2}{2(t_B-t_A)},\qquad e^{\frac i\hbar S_c[\bar x]}=e^{\frac{im(x_A-x_B)^2}{2\hbar(t_B-t_A)}},\qquad K(x_B,t_B;x_A,t_A)=F(t_A,t_B)\,e^{\frac{im(x_A-x_B)^2}{2\hbar(t_B-t_A)}} .
$$

## Determining $F(t_A,t_B)$

((0) Compute the quantum part from the definition and normalize it)

**(1) If there is time-translation invariance**: $F(t_A,t_B)=F(t_A-t_B)$, **and it can be fixed directly by the normalization condition**:

$$
{\delta(x_A-x_B)=\lim_{\Delta t\to0}F(\Delta t)e^{\frac{im(x_A-x_B)^2}{2\hbar\Delta t}}=F(\Delta t)\Big(\frac{2i\pi\hbar\Delta t}m\Big)^{1/2}\delta(x_A-x_B)},
$$

**Hence $F(\Delta t)=\Big(\dfrac m{2i\pi\hbar\Delta t}\Big)^{1/2}$.**

**(2) Using the composition property of the propagator**: since $F(t_A,t_B)$ has a special functional form that depends only on $t_A,t_B$.

$$
\begin{aligned} K(x_C,t_C;x_A,t_A)&=\int dx_B\,K(x_C,t_C;x_B,t_B)K(x_B,t_B;x_A,t_A)\\ &=F(t_C,t_B)F(t_B,t_A)\int dx_B\,e^{\frac{im(x_B-x_C)^2}{2\hbar(t_C-t_B)}}e^{\frac{im(x_B-x_A)^2}{2\hbar(t_B-t_A)}} . \end{aligned}
$$

The result is independent of $x_C$, $x_A$, so we may set them to 0:

$$
F(t_C,t_A)=F(t_C,t_B)F(t_B,t_A)\int dx\,e^{\frac{im}{2\hbar}\frac{(t_C-t_A)x^2}{(t_C-t_B)(t_B-t_A)}}
$$

$$
=F(t_C,t_B)F(t_B,t_A)\Big(\frac{2i\pi\hbar(t_C-t_B)(t_B-t_A)}{m(t_C-t_A)}\Big)^{1/2},
$$

From the functional form we get

> **[Prefactor of the free-particle propagator]**
> 
> $$F(t_C,t_A)=\Big(\frac m{2i\pi\hbar(t_C-t_A)}\Big)^{1/2}$$
>

## Harmonic-Oscillator Propagator from the Path Integral Formalism

$$
\mathcal L=\frac{m\dot x^2}2-\frac12m\omega^2x^2 .
$$

Classical path $\bar x(t)=C_1\cos(\omega t)+C_2\sin(\omega t)$:

$$
x_A=C_1\cos\omega t_A+C_2\sin\omega t_A,\qquad x_B=C_1\cos\omega t_B+C_2\sin\omega t_B,
$$

Solving gives

$$
C_1=\frac{x_A\sin\omega t_B-x_B\sin\omega t_A}{\sin\omega(t_B-t_A)},\qquad C_2=\frac{x_B\cos\omega t_A-x_A\cos\omega t_B}{\sin\omega(t_B-t_A)},
$$

and

$$
\begin{aligned} C_1^2-C_2^2&=\frac{-x_A^2\cos2\omega t_B-x_B^2\cos2\omega t_A+2x_Ax_B\cos\omega(t_A+t_B)}{\sin^2\omega(t_B-t_A)},\\ 2C_1C_2&=\frac{-x_A^2\sin2\omega t_B-x_B^2\sin2\omega t_A+2x_Ax_B\sin\omega(t_A+t_B)}{\sin^2\omega(t_B-t_A)} . \end{aligned}
$$

Classical Lagrangian:

$$
\begin{aligned} \mathcal L_c&{}=\frac m2\dot{\bar x}^2-\frac m2\omega^2\bar x^2=\frac m2\omega^2\big[(C_1\sin\omega t-C_2\cos\omega t)^2-(C_1\cos\omega t+C_2\sin\omega t)^2\big]\\ &{}=\frac{m\omega^2}2\big[-(C_1^2-C_2^2)\cos2\omega t-2C_1C_2\sin2\omega t\big], \end{aligned}
$$

Action:

$$
S_c[\bar x]=\frac{m\omega^2}2\Big\{-(C_1^2-C_2^2)\frac{\sin2\omega t_B-\sin2\omega t_A}{2\omega}+2C_1C_2\frac{\cos2\omega t_B-\cos2\omega t_A}{2\omega}\Big\}
$$

------------------------------------------------------------------------

$$
\psi(\vec{r})=R(r)Y_{LM}(\theta,\varphi),\qquad \theta\to\pi-\theta,\quad \varphi\to\pi+\varphi,
$$

After the exchange:

$$
\psi(-\vec{r})=R(r)Y_{LM}(\pi-\theta,\pi+\varphi)=(-1)^L\psi(\vec{r})=\psi(\vec{r})\ \Rightarrow\ L=0,2,4,\cdots
$$

**Spherical harmonics**:

$$
Y_{lm}=\sqrt{\frac{(l-|m|)!\,(2l+1)}{(l+|m|)!\,4\pi}}\,P_l^m(\cos\theta)e^{im\varphi} .
$$

$\vec{J}=\vec{J}_1+\vec{J}_2$; $j_1=j_2=j$, $J=2j,\dots,0$. $L$-$S$ $jj$ Coupling.

$$
P_{ij}=S_{ij}^2-1=\frac32+2\vec{s}_i\cdot\vec{s}_j-1=\ \cdots,\qquad P_{ij}=\begin{pmatrix}&I\\I&\end{pmatrix},\qquad \vec{\sigma}_1\cdot\vec{\sigma}_2=\frac12\{\sigma_j,\sigma_j\}=\ \cdots
$$

## 19　Plane-Wave Solutions of the Free Dirac Equation

$$
(i\gamma^\mu\partial_\mu-m)\psi(x)=0,
$$

Each component satisfies the K-G equation:

$$
\begin{cases}\psi_+(x)=u(p)e^{-ip^\mu x_\mu}\\ \psi_-(x)=v(p)e^{ip^\mu x_\mu}\end{cases}
$$

$$
(i\gamma^\mu\partial_\mu-m)u(p)e^{-ip^\nu x_\nu}=0,\qquad (i\gamma^\mu(-ip_\mu)-m)u(p)=0,
$$

> **[Dirac equation in momentum space]**
> 
> $$(\gamma^\mu p_\mu-m)u(p)=0,\qquad (\gamma^\mu p_\mu+m)v(p)=0$$
>

Rest frame: $(\gamma_0-1)u(p)=0$, $(\gamma_0+1)v(p)=0$.

$$
\text{Dirac representation}\quad \gamma_0=\begin{pmatrix}I&\\&-I\end{pmatrix},\quad \vec{\gamma}=\begin{pmatrix}0&\vec{\sigma}\\-\vec{\sigma}&0\end{pmatrix},
$$

$$
\text{chiral representation}\quad \gamma_0=\begin{pmatrix}&-I\\-I&\end{pmatrix},\quad \vec{\gamma}=\begin{pmatrix}&\vec{\sigma}\\-\vec{\sigma}&\end{pmatrix} .
$$

In the Dirac representation,

$$
(\gamma_0-1)u=\begin{pmatrix}0&\\&-2I\end{pmatrix}\begin{pmatrix}u_1\\u_2\\u_3\\u_4\end{pmatrix}=0\ \Rightarrow\ u_\uparrow(m,\vec{0})=\begin{pmatrix}1\\0\\0\\0\end{pmatrix},\quad u_\downarrow(m,\vec{0})=\begin{pmatrix}0\\1\\0\\0\end{pmatrix} .
$$

Lorentz transformation: $\psi'(x')=S\psi(x)$,

$$
(i\gamma^\mu\partial_\mu-m)\psi(x)=0,
$$

$$
(\Lambda^{-1})^\rho{}_\mu x'^\mu=(\Lambda^{-1})^\rho{}_\mu\Lambda^\mu{}_\nu x^\nu,\qquad \times S^{-1}:\quad S^{-1}\big(i\gamma^\mu(\Lambda^{-1})^\nu{}_\mu\partial_\nu-m\big)S\psi(x)=0
$$
