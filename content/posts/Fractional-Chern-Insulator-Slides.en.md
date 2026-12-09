---
title: "😍Fractional Chern Insulator"
date: 2022-11-26T16:18:23+08:00
draft: false
math: true
tags: ["Fractional Chern Insulator", "Quantum Geometry", "Topology", "Reading Notes"]
categories: ["Physics Notes"]
---

This post aims to get readers up to speed quickly on research into Fractional Chern Insulators, and to integrate and organize my previous notes on the fractional quantum Hall effect, quantum geometry and ideal topological flat bands; it also leads into more recent work on ideal topological flat bands, Vortexability, Kähler Geometry and beyond.

<!--more-->

For the earlier material, see:

[Fractional Quantum Hall Effect (FQHE), GMP Algebra and Fractional Chern Insulators (FCI)](https://zhuanlan.zhihu.com/p/574597173)

[Quantum Geometry](https://zhuanlan.zhihu.com/p/580756343)

[Fractional Chern Insulators in Topological Flat Bands | Band Geometry & GMP Algebra](https://zhuanlan.zhihu.com/p/580954377)

[Why Are Landau Levels Ideal Topological Flat Bands?](https://zhuanlan.zhihu.com/p/581596244)

**Handwritten original (PDF):** [fci_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/fci/fci_handwritten.pdf)

**LaTeX typeset version (PDF):** [fci_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/fci/fci_latex.pdf)

> Originally published on Zhihu (in Chinese): <https://zhuanlan.zhihu.com/p/586913698>

---

**Fractional Chern Insulator & Quantum Geometry**  
OkongOyangO, Tsinghua University

## 1　FQHE & GMP Algebra

> **[GMP algebra (density operators projected onto the LLL)]**
> 
> $$\big[\bar{\hat n}_{\vec k},\bar{\hat n}_{\vec q}\big] =\Big(e^{\frac{k^*q\ell^2}{2}}-e^{\frac{kq^*\ell^2}{2}}\Big)\,\bar{\hat n}_{\vec k+\vec q}$$
>

From the **He-4 superfluid** (He-4 SF) to the **fractional quantum Hall liquid** (FQH liquid):

![Figure 1](/posts/fractional-chern-insulator-slides/fig_1.png)

**Ansatz excitation wave function (Ansatz excitation w.f.)**:

$$
\text{He-4 SF:}\quad |\psi_{\vec q}\rangle=\hat n_{\vec q}\,|\psi_0\rangle , \qquad\qquad \text{FQH liquid:}\quad |\psi_{\vec q}\rangle=\bar{\hat n}_{\vec q}\,|\psi_0\rangle ,
$$

where $\bar{\hat n}_{\vec q}$ is the density operator $\hat n_{\vec q}$ projected onto the lowest Landau level (L.L.L.); its commutator gives the GMP algebra in the box above.

## 1.1　Projecting $\hat n_{\vec q}$ onto the L.L.L.

Question: $\hat n_{\vec q}$ projected to L.L.L. $\overset{?}{\Longleftrightarrow}$ the substitution $z_i^*\to 2\ell^2\dfrac{\partial}{\partial z_i}$.

**L.L.L. states**:

$$
\psi(z)=f(z)\,e^{-\frac{|z|^2}{4\ell^2}},\qquad |\psi_f\rangle\equiv|f\rangle .
$$

**Inner product**:

$$
\langle g|f\rangle=\int g^*(z^*)\,f(z)\,e^{-\frac{|z|^2}{2\ell^2}}\,dx\,dy .
$$

**Matrix elements**:

$$
\begin{aligned} \langle g|z^*|f\rangle&=\int g^*(z^*)\,z^*f(z)\,e^{-\frac{|z|^2}{2\ell^2}}\,dx\,dy\\ &=\int g^*(z^*)\Big[-2\ell^2\frac{\partial}{\partial z}e^{-\frac{|z|^2}{2\ell^2}}\Big]f(z)\,dx\,dy\\ &=\int g^*(z^*)\Big[2\ell^2\frac{\partial}{\partial z}f(z)\Big]e^{-\frac{|z|^2}{2\ell^2}}\,dx\,dy =\Big\langle g\Big|2\ell^2\frac{\partial}{\partial z}f\Big\rangle . \end{aligned}
$$

That is, within the L.L.L., $z_i^*\to 2\ell^2\,\partial/\partial z_i$.

## 1.2　The Ordering Problem

**Order problem?** $zz^*=z^*z$?

$$
\langle g|zz^*|f\rangle=\int g^*(z^*)\,zz^*f(z)\,e^{-\frac{|z|^2}{2\ell^2}}\,dx\,dy =\int g^*(z^*)\Big[2\ell^2\frac{\partial}{\partial z}\,z f(z)\Big]e^{-\frac{|z|^2}{2\ell^2}}\,dx\,dy .
$$

So the projection rules are:

1.  **Normal ordering**: $zz^*\cdots z^*z=z^*\cdots z^*z\cdots z$ (move all $z^*$ to the left);

2.  **Substitution**: $z_i^*\to 2\ell^2\dfrac{\partial}{\partial z_i}$.

Hence (the overline denotes projection)

$$
\begin{aligned} \bar{\hat n}_{\vec q}&=\sum_{j=1}^N\overline{e^{-i\vec q\cdot\hat{\vec r}_j}} =\sum_{j=1}^N\overline{e^{-iqz_j^*/2}\,e^{-iq^*z_j/2}} =\sum_{j=1}^N e^{-iq\ell^2\frac{\partial}{\partial z_j}}\,e^{-iq^*z_j/2},\\ \bar{\hat n}_{\vec q}&=e^{-q^2\ell^2/2}\sum_{j=1}^N e^{-iq^*z_j/2}\,e^{-iq\ell^2\frac{\partial}{\partial z_j}} . \end{aligned}
$$

## 1.3　Derivation of the GMP Algebra

> **[BCH formula]**
>
> If $[X,[X,Y]]=[Y,[X,Y]]=0$, then
> 
> $$e^Xe^Y=e^{X+Y+\frac12[X,Y]} .$$
>

Use the BCH formula to swap the two middle exponentials:

$$
\begin{aligned} \big[\bar{\hat n}_{\vec k},\bar{\hat n}_{\vec q}\big] &=\sum_{i=1}^N\sum_{j=1}^N e^{-ik\ell^2\frac{\partial}{\partial z_i}}\,\underline{e^{-ik^*z_i/2}\,e^{-iq\ell^2\frac{\partial}{\partial z_j}}}\,e^{-iq^*z_j/2}-(k\leftrightarrow q)\\ &=\sum_{i=1}^N e^{-ik\ell^2\frac{\partial}{\partial z_i}}\,\underline{e^{-ik^*z_i/2}\,e^{-iq\ell^2\frac{\partial}{\partial z_i}}}\,e^{-iq^*z_i/2}-(k\leftrightarrow q)\\ &=\sum_{i=1}^N e^{-ik\ell^2\frac{\partial}{\partial z_i}}\,\underline{e^{-iq\ell^2\frac{\partial}{\partial z_i}}\,e^{-ik^*z_i/2}\,e^{-\frac{k^*q\ell^2}{2}\left[z_i,\frac{\partial}{\partial z_i}\right]}}\,e^{-iq^*z_i/2}-(k\leftrightarrow q)\\ &=\Big(e^{\frac{k^*q\ell^2}{2}}-e^{\frac{kq^*\ell^2}{2}}\Big)\,\bar{\hat n}_{\vec k+\vec q} . \end{aligned}
$$

In the second line, the terms with $i\neq j$ commute with each other and cancel in the commutator.

Written in terms of real vectors, this is equivalent to the form in the literature ($q=q_x+iq_y$, $k^*q=\mathbf k\cdot\mathbf q+i\,\mathbf k\wedge\mathbf q$):

$$
\big[\bar n_{\mathbf q_1},\bar n_{\mathbf q_2}\big]=2i\exp\Big(\frac{\mathbf q_1\cdot\mathbf q_2\,\ell_B^2}{2}\Big)\sin\Big(\frac{\mathbf q_1\wedge\mathbf q_2\,\ell_B^2}{2}\Big)\bar n_{\mathbf q_1+\mathbf q_2}, \qquad \mathbf q_1\wedge\mathbf q_2\equiv\hat{\mathbf z}\cdot(\mathbf q_1\times\mathbf q_2)
$$

$$
\Longleftrightarrow\qquad \mathcal P n_{\mathbf q}\mathcal P\equiv e^{-q^2\ell_B^2/4}\,\bar\rho_{\mathbf q},\qquad \big[\bar\rho_{\mathbf q_1},\bar\rho_{\mathbf q_2}\big]=2i\sin\Big(\frac{\mathbf q_1\wedge\mathbf q_2\,\ell_B^2}{2}\Big)\bar\rho_{\mathbf q_1+\mathbf q_2} .
$$

## 1.4　Excitation Energy and the Stability of the FQHE

**Exc. energy of $|\psi_{\vec q}\rangle=\bar{\hat n}_{\vec q}|\psi_0\rangle$?** $\Longleftrightarrow$ **Stability of FQHE**

$$
E_{\vec q}=\frac{\langle\psi_{\vec q}|\hat H|\psi_{\vec q}\rangle}{\langle\psi_{\vec q}|\psi_{\vec q}\rangle} =\frac{\big\langle\psi_0\big|\bar{\hat n}_{\vec q}^\dagger\hat H\bar{\hat n}_{\vec q}\big|\psi_0\big\rangle}{\big\langle\psi_0\big|\bar{\hat n}_{\vec q}^\dagger\bar{\hat n}_{\vec q}\big|\psi_0\big\rangle} .
$$

Write the numerator as

$$
\big\langle\psi_0\big|\bar{\hat n}_{\vec q}^\dagger\hat H\bar{\hat n}_{\vec q}\big|\psi_0\big\rangle =E_0\big\langle\psi_0\big|\bar{\hat n}_{\vec q}^\dagger\bar{\hat n}_{\vec q}\big|\psi_0\big\rangle +\frac12\Big\langle\psi_0\Big|\Big[\bar{\hat n}_{\vec q}^\dagger,\big[\hat H,\bar{\hat n}_{\vec q}\big]\Big]\Big|\psi_0\Big\rangle ,
$$

and define the **projected oscillator strength** and the **projected static structure factor**

$$
\bar f(q)\equiv\frac1{2N}\Big\langle\psi_0\Big|\Big[\bar{\hat n}_{\vec q}^\dagger,\big[\hat H,\bar{\hat n}_{\vec q}\big]\Big]\Big|\psi_0\Big\rangle, \qquad \bar S(q)\equiv\frac1N\big\langle\psi_0\big|\bar{\hat n}_{\vec q}^\dagger\bar{\hat n}_{\vec q}\big|\psi_0\big\rangle ,
$$

which gives

> **[Excitation energy]**
> 
> $$E_{\vec q}=E_0+\frac{\bar f(\vec q)}{\bar S(\vec q)} .$$
>

**GMP enters!** Since $\mathcal P_{LLL}|\psi_0\rangle=|\psi_0\rangle$ and $\mathcal P_{LLL}^2=\mathcal P_{LLL}$, in $\bar f$ the $\hat H$ can be replaced by the projected $\bar{\hat H}$:

$$
\bar f(q)\equiv\frac1{2N}\Big\langle\psi_0\Big|\Big[\bar{\hat n}_{\vec q}^\dagger,\big[\bar{\hat H},\bar{\hat n}_{\vec q}\big]\Big]\Big|\psi_0\Big\rangle ,
$$

and $\big[\bar{\hat H},\bar{\hat n}_{\vec q}\big]$ can be computed with the GMP algebra alone. Here the interaction Hamiltonian and its projection are

$$
H=\frac1{2\mathcal A}\sum_{\vec q}v_q\big(\hat n_{\vec q}^\dagger\hat n_{\vec q}-N\big) \ \Longrightarrow\ \bar H=\frac1{2\mathcal A}\sum_{\vec q}v_q\Big(\overline{\hat n_{\vec q}^\dagger\hat n_{\vec q}}-N\Big) =\frac1{2\mathcal A}\sum_{\vec q}v_q\Big(\bar{\hat n}_{\vec q}^\dagger\bar{\hat n}_{\vec q}-Ne^{-q^2\ell^2/2}\Big).
$$

**Projected structure factor.** The ordinary structure factor is

$$
S(q)\equiv\frac1N\big\langle\psi_0\big|\hat n_{\vec q}^\dagger\hat n_{\vec q}\big|\psi_0\big\rangle =\frac1N\big\langle\psi_0\big|\mathcal P_{LLL}\hat n_{\vec q}^\dagger\hat n_{\vec q}\mathcal P_{LLL}\big|\psi_0\big\rangle =\frac1N\Big\langle\psi_0\Big|\overline{\hat n_{\vec q}^\dagger\hat n_{\vec q}}\Big|\psi_0\Big\rangle .
$$

while

$$
\begin{aligned} \bar{\hat n}_{\vec q}\bar{\hat n}_{-\vec q} &=\sum_j e^{-iq\ell^2\frac{\partial}{\partial z_j}}e^{-i\frac{q^*z_j}{2}}\sum_k e^{+iq\ell^2\frac{\partial}{\partial z_k}}e^{+i\frac{q^*z_k}{2}}\\ &=\sum_{j,k}e^{-iq\ell^2\left[\frac{\partial}{\partial z_j}-\frac{\partial}{\partial z_k}\right]} e^{-iq^*\left[\frac{z_j-z_k}{2}\right]}e^{-\frac{q^2\ell^2}{2}\left[\frac{\partial}{\partial z_k},z_j\right]} =\overline{\hat n_{\vec q}\hat n_{-\vec q}}+N\Big[e^{-\frac{q^2\ell^2}{2}}-1\Big] . \end{aligned}
$$

The two terms give $S(q)$ and $S_1(q)$ respectively:

> **[Projected structure factor]**
> 
> $$\bar S(q)=S(q)-S_1(q),\qquad S_1(\vec q)=1-e^{-q^2\ell^2/2} .$$
>

## 2　GMP Algebra in Lattice System

Continuum case (L.L.L.):

$$
\big[\bar\rho_{\mathbf q_1},\bar\rho_{\mathbf q_2}\big]=2i\sin\Big(\frac{\mathbf q_1\wedge\mathbf q_2\,\ell_B^2}{2}\Big)\bar\rho_{\mathbf q_1+\mathbf q_2}\qquad(\text{projection }\mathcal P_{LLL}).
$$

$\Downarrow$ On a lattice, project onto the $\alpha$-th band:

$$
\mathcal P_\alpha=\sum_{\mathbf k}|\mathbf k,\alpha\rangle\langle\mathbf k,\alpha| .
$$

Expand in $q$:

$$
\begin{aligned} \rho_q&=e^{-iq\cdot r}=1+(-iq\cdot r)+\frac1{2!}(-iq\cdot r)^2+\dots\\ \bar\rho_q&=\mathcal P_\alpha\rho_q\mathcal P_\alpha=\mathcal P_\alpha-i\mathcal P_\alpha(q\cdot r)\mathcal P_\alpha-\frac1{2!}\mathcal P_\alpha(q\cdot r)^2\mathcal P_\alpha+\dots \end{aligned}
$$

$\mathcal O(q^2)$:

$$
[\bar\rho_{q_1},\bar\rho_{q_2}]=\big[-i\mathcal P_\alpha(q_1\cdot r)\mathcal P_\alpha,\,-i\mathcal P_\alpha(q_2\cdot r)\mathcal P_\alpha\big]+\mathcal O(q^3).
$$

$\mathcal O(q^3)$:

$$
\begin{aligned} \mathcal O(q^3)&=\Big[-i\mathcal P_\alpha(q_1\cdot r)\mathcal P_\alpha,\,-\frac1{2!}\mathcal P_\alpha(q_2\cdot r)^2\mathcal P_\alpha\Big] +\Big[-\frac1{2!}\mathcal P_\alpha(q_1\cdot r)^2\mathcal P_\alpha,\,-i\mathcal P_\alpha(q_2\cdot r)\mathcal P_\alpha\Big]\\ &=\frac i2\big(q_{1a}q_{2b}q_{2c}-q_{2a}q_{1b}q_{1c}\big)\big[\mathcal P_\alpha r_a\mathcal P_\alpha,\ \mathcal P_\alpha r_br_c\mathcal P_\alpha\big]\\ &=\frac i2\big(q_{1a}q_{2b}q_{2c}-q_{2a}q_{1b}q_{1c}\big)\big[\,\cdots\,\big] \end{aligned}
$$

**Conclusion**:

- $\mathcal O(q^2)\ \longrightarrow$ (G1) The Berry curvature is $\boldsymbol k$-independent.

- $\mathcal O(q^3)\ \longrightarrow$ (G2) The Fubini–Study metric is $\boldsymbol k$-independent.

That is: the $\mathcal O(q^2)$ order requires the **Berry curvature** to be flat, and the $\mathcal O(q^3)$ order requires the **Fubini–Study metric** to be flat.

## 2.1　Inequalities for the Quantum Geometric Tensor

> **[Trace and determinant inequalities]**
> 
> $$\operatorname{tr}g^\alpha(k)\ \ge\ 2\sqrt{\det g^\alpha}\ \ge\ |\mathcal B^\alpha(k)|$$
>

First we prove the second inequality:

$$
\det g^\alpha(k)\ge\frac{|\mathcal B^\alpha(k)|^2}{4} \iff \det Q^\alpha(k)=\det g^\alpha(k)-\frac{|\mathcal B^\alpha(k)|^2}{4}\ge0 ,
$$

where the **quantum geometric tensor** is

$$
Q^\alpha_{ij}(k)=\big\langle\partial_iu^\alpha_k\big|1-\mathcal P^\alpha_k\big|\partial_ju^\alpha_k\big\rangle .
$$

Let

$$
{}|\alpha\rangle\equiv\big(1-\mathcal P^\alpha_k\big)|\partial_1u^\alpha_k\rangle,\qquad |\beta\rangle\equiv\big(1-\mathcal P^\alpha_k\big)|\partial_2u^\alpha_k\rangle ,
$$

then

$$
\det Q^\alpha=Q^\alpha_{11}Q^\alpha_{22}-Q^\alpha_{12}Q^\alpha_{21}=\langle\alpha|\alpha\rangle\langle\beta|\beta\rangle-|\langle\alpha|\beta\rangle|^2 ,
$$

and therefore

$$
\det Q^\alpha=\langle\alpha|\alpha\rangle\langle\beta|\beta\rangle-|\langle\alpha|\beta\rangle|^2\ge0 .
$$

Next we prove the first inequality. Write $g^\alpha$ as

$$
g^\alpha=\sqrt{\det g^\alpha}\begin{pmatrix}\tilde g_{11}&\tilde g_{12}\\ \tilde g_{21}&\tilde g_{22}\end{pmatrix}, \qquad \det\tilde g=\tilde g_{11}\tilde g_{22}-\tilde g_{12}\tilde g_{21}=1 ,
$$

then

$$
\begin{aligned} \operatorname{tr}g^\alpha&=\sqrt{\det g^\alpha}\,(\tilde g_{11}+\tilde g_{22})\\ &\ge2\sqrt{\det g^\alpha}\sqrt{\tilde g_{11}\tilde g_{22}}\\ &=2\sqrt{\det g^\alpha}\sqrt{1+\tilde g_{12}\tilde g_{21}}\\ &=2\sqrt{\det g^\alpha}\sqrt{1+\tilde g_{12}^2}\\ &\ge2\sqrt{\det g^\alpha}\ \ge\ |\mathcal B^\alpha| . \end{aligned}
$$

Condition for equality:

$$
\operatorname{tr}g^\alpha=2\sqrt{\det g^\alpha}\iff g^\alpha\propto\mathbb I_{2\times2} .
$$

## 2.2　Roy's Four Conditions

> **[Band-geometry conditions for FCIs (Roy)]**
>
> - The Berry curvature is $\boldsymbol k$-independent.
>
> - The Fubini–Study metric is $\boldsymbol k$-independent.
>
> - The determinant inequality $\int d^2\boldsymbol k\sqrt{\det g_{\mathrm{FS}}}\ge\pi|C|$ is saturated (determinant condition).
>
> - The trace inequality $\int d^2\boldsymbol k\,\operatorname{tr}g_{\mathrm{FS}}(\boldsymbol k)\ge2\pi|C|$ is saturated (trace condition).

![Figure 2](/posts/fractional-chern-insulator-slides/fig_2.png)

That is: (G1) comes from $\mathcal O(q^2)$ and (G2) from $\mathcal O(q^3)$; (G3) corresponds to the generalized GMP algebra on a lattice (left), and (G4) to the standard GMP algebra (right).

**Prerequisite!** (G1)(G2) are prerequisites for (G3)(G4).

## 3　Traditional FCI Indicators

- $\mathcal O(q^2)$ requires flat Berry curvature;

- $\mathcal O(q^3)$ requires flat Fubini–Study metric;

- When $\det g^\alpha=\dfrac{|\mathcal B_\alpha|^2}{4}$, we have generalized GMP algebra in lattice system

$$
[\bar\rho_{q_1},\bar\rho_{q_2}]=2i\sin\Big(\frac{q_1\wedge q_2\,\bar{\mathcal B}_\alpha}{2}\Big)e^{q_{1l}g^\alpha_{lm}q_{2m}}\bar\rho_{q_1+q_2};
$$

- When $\operatorname{tr}g^\alpha=|\mathcal B_\alpha|$, we have standard GMP algebra in lattice system

$$
[\bar\rho_{q_1},\bar\rho_{q_2}]=2i\sin\Big(\frac{q_1\wedge q_2\,\bar{\mathcal B}_\alpha}{2}\Big)e^{q_1\cdot q_2\ell_B^2/2}\bar\rho_{q_1+q_2}.
$$

$\Longrightarrow$ This yields the traditional **FCI indicators**:

> **[Traditional FCI indicators]**
>
> - Berry curvature flatness: $\sqrt{\langle\Delta\mathcal B_\alpha(k)^2\rangle}\equiv\sqrt{\langle\mathcal B_\alpha(k)^2\rangle-\langle\mathcal B_\alpha(k)\rangle^2}$
>
> - Fubini–Study metric flatness: $\sqrt{\langle\Delta g^\alpha_{ab}(k)^2\rangle}\equiv\sqrt{\langle g^\alpha_{ab}(k)^2\rangle-\langle g^\alpha_{ab}(k)\rangle^2}$
>
> - Determinant condition: $\mathcal D\equiv\int_{BZ}d^2k\,D(k)$,  $D(k)\equiv\sqrt{\det g^\alpha(k)}-\dfrac{|\mathcal B_\alpha(k)|}{2}$
>
> - Trace condition: $\mathcal T\equiv\int_{BZ}d^2k\,T(k)$,  $T(k)\equiv\operatorname{tr}g^\alpha(k)-|\mathcal B_\alpha(k)|$
>
> **+**
>
> - Band flatness: $\sqrt{\langle\Delta E(k)^2\rangle}\equiv\sqrt{\langle E(k)^2\rangle-\langle E(k)\rangle^2}$

## 4　Landau Level Band Geometry

**Traditional Bloch Thm.**

$$
H\psi_k(r)=E_k\psi_k(r),\qquad \mathcal T(R)\psi_k(r)=\psi_k(r+R)=e^{ik\cdot R}\psi_k(r).
$$

**PBC** (periodic boundary conditions):

$$
u_k(r)=e^{-ik\cdot r}\psi_k(r),\qquad u_k(r)=u_k(r+R).
$$

**Magnetic Bloch Thm.** In a magnetic field $[H,\mathcal T(R)]\neq0$, so we use the **magnetic translation** operator instead

$$
\mathcal M(\mathbf R)\equiv e^{-i\xi_{\mathbf R}(\mathbf r)}\mathcal T(\mathbf R),\qquad \nabla\xi_{\mathbf R}(\mathbf r)=\mathbf A(\mathbf r+\mathbf R)-\mathbf A(\mathbf r),
$$

$$
H\psi_k(r)=E_k\psi_k(r),\qquad \mathcal M(\mathbf R)\psi_{m,\mathbf k}(\mathbf r)=e^{i\mathbf k\cdot\mathbf R}\psi_{m,\mathbf k}(\mathbf r).
$$

**Twisted BC** (twisted boundary conditions):

$$
u_k(r)=e^{-ik\cdot r}\psi_k(r),\qquad u_{m,\mathbf k}(\mathbf r+\mathbf R)=e^{i\xi_{\mathbf R}(\mathbf r)}u_{m,\mathbf k}(\mathbf r).
$$

**Commutativity of translation operators.** Without a magnetic field, $[\mathcal T(R_1),\mathcal T(R_2)]=0$:

$$
\mathcal T(R_1)\mathcal T(R_2)\psi_k(r)=\mathcal T(R_1)e^{ik\cdot R_2}\psi_k(r)=e^{ik\cdot(R_1+R_2)}\psi_k(r)=\mathcal T(R_2)\mathcal T(R_1)\psi_k(r).
$$

In a magnetic field ($[H,\mathcal T(R)]\neq0$, use $\mathcal M(\mathbf R)$), magnetic translations in general do not commute:

$$
\hat{\mathcal M}(\boldsymbol R_1)\hat{\mathcal M}(\boldsymbol R_2)=\hat{\mathcal M}(\boldsymbol R_2)\hat{\mathcal M}(\boldsymbol R_1)\,\zeta, \qquad \zeta:=e^{i2\pi\phi},\quad \phi:=\frac{BA}{h/e}.
$$

**We choose**: $|B|a_xa_y=2\pi$, $\mathcal M(\mathbf R)\psi_{m,\mathbf k}(\mathbf r)=e^{i\mathbf k\cdot\mathbf R}\psi_{m,\mathbf k}(\mathbf r)$.

**Magnetic translation**: $[H,\mathcal T(R)]\neq0\ \Rightarrow\ \mathcal M(\mathbf R)\equiv e^{-i\xi_{\mathbf R}(\mathbf r)}\mathcal T(\mathbf R)$, $\nabla\xi_{\mathbf R}(\mathbf r)=\mathbf A(\mathbf r+\mathbf R)-\mathbf A(\mathbf r)$. From

$$
\left. \begin{aligned} &\mathcal M(\mathbf R)\psi_{m,\mathbf k}(\mathbf r)=e^{-i\xi_{\mathbf R}(\mathbf r)}\mathcal T(\mathbf R)\psi_{m,\mathbf k}(\mathbf r)=e^{-i\xi_{\mathbf R}(\mathbf r)}\psi_{m,\mathbf k}(\mathbf r+\mathbf R)\\ &\mathcal M(\mathbf R)\psi_{m,\mathbf k}(\mathbf r)=e^{i\mathbf k\cdot\mathbf R}\psi_{m,\mathbf k}(\mathbf r)\\ &u_k(r)=e^{-ik\cdot r}\psi_k(r) \end{aligned} \ \right\} \ \Longrightarrow
$$

$$
u_{m,\mathbf k}(\mathbf r+\mathbf R)=e^{i\xi_{\mathbf R}(\mathbf r)}u_{m,\mathbf k}(\mathbf r) \quad\text{(Twisted BC)}.
$$

**Landau Level $\to$ Band.** In the Landau gauge

$$
\mathbf A(\mathbf r)=(0,\,Bx),\qquad \xi_{\mathbf a_x}(\mathbf r)=Ba_xy,\qquad \xi_{\mathbf a_y}(\mathbf r)=0,
$$

where both $\xi$ follow from

$$
\nabla\xi_{\mathbf R}(\mathbf r)=\mathbf A(\mathbf r+\mathbf R)-\mathbf A(\mathbf r)
$$

as derived above.

**Twisted BC.**

$$
u_{m,\mathbf k}(x+a_x,y)=e^{iBa_xy}\,u_{m,\mathbf k}(x,y),\qquad u_{m,\mathbf k}(x,y+a_y)=u_{m,\mathbf k}(x,y).
$$

Landau-gauge eigenstates of the Landau level ($K_y\in\mathbb R$)

$$
\eta_{K_y}(x,y)=h_m\!\left(x-K_y/B\right)e^{iK_yy},\qquad a_x\to0,\quad a_y\to\infty,\quad |B|a_xa_y=2\pi
$$

do not individually satisfy the twisted BC above; their superposition

$$
\psi_{m,\mathbf k}=\int_{-\infty}^{\infty}dK_y\,C_m(K_y;\mathbf k)\,\eta_{K_y},\qquad C_m(K_y;\mathbf k)=\sum_{l=-\infty}^{\infty}e^{ik_xa_xl}\,\delta\!\left(K_y-\left(k_y+\frac{2\pi l}{a_y}\right)\right)
$$

does satisfy the twisted BC.

*Reference*: S. H. Simon and M. S. Rudner, *Contrasting lattice geometry dependent versus independent quantities: Ramifications for Berry curvature, energy gaps, and dynamics*.

## 4.1　Flat Geometry Maybe Too Strict!

Bloch states $|\psi_n(\mathbf k)\rangle=e^{i\mathbf k\cdot\hat{\mathbf r}}|u_n(\mathbf k)\rangle$. Move the position of the $\alpha$-th orbital within the unit cell from $\mathbf x^{(1)}_\alpha$ to $\mathbf x^{(2)}_\alpha$:

$$
\delta\mathbf x_\alpha\equiv\mathbf x^{(2)}_\alpha-\mathbf x^{(1)}_\alpha \quad\Longrightarrow\quad u^{(2)}_{n\alpha}(\mathbf k)=e^{-i\mathbf k\cdot\delta\mathbf x_\alpha}\,u^{(1)}_{n\alpha}(\mathbf k).
$$

$\delta\mathbf x_\alpha$ is the **unit cell embedding d.o.f.**

> **[Definition]**
> 
> $$\boldsymbol{\mathcal A}_n(\mathbf k)=i\langle u_n(\mathbf k)|\nabla_{\mathbf k}|u_n(\mathbf k)\rangle,\qquad \boldsymbol\Omega_n(\mathbf k)=\nabla_{\mathbf k}\times\boldsymbol{\mathcal A}_n(\mathbf k).$$
>

Substituting the transformation above gives

$$
\begin{aligned} \boldsymbol{\mathcal A}^{(2)}_n(\mathbf k)&=\boldsymbol{\mathcal A}^{(1)}_n(\mathbf k)+\overline{\delta\mathbf x_n}(\mathbf k),\\ \boldsymbol\Omega^{(2)}_n(\mathbf k)&=\boldsymbol\Omega^{(1)}_n(\mathbf k)+\nabla_{\mathbf k}\times\overline{\delta\mathbf x_n}(\mathbf k), \end{aligned} \qquad \overline{\delta\mathbf x_n}(\mathbf k)\equiv\sum_\alpha\delta\mathbf x_\alpha\,|u_{n\alpha}(\mathbf k)|^2 .
$$

## 4.2　Difference with Gauge Transformation

- **Unit cell embedding transformation**: $|\psi_n(\mathbf k)\rangle=e^{i\mathbf k\cdot\hat{\mathbf r}}|u_n(\mathbf k)\rangle$, $\delta\mathbf x_\alpha\equiv\mathbf x^{(2)}_\alpha-\mathbf x^{(1)}_\alpha$ $\Rightarrow$ $u^{(2)}_{n\alpha}(\mathbf k)=e^{-i\mathbf k\cdot\delta\mathbf x_\alpha}u^{(1)}_{n\alpha}(\mathbf k)$.

- **Gauge transformation** (invariant Berry curvature):

$$
{}|u_k\rangle\to|u'_k\rangle\equiv e^{i\phi(k)}|u_k\rangle,\qquad \phi(k)=\phi(k+G)\ \bmod 2\pi .
$$

Generally, $\delta\mathbf x_\alpha\notin\{\mathbf R_i\}\Rightarrow\delta\mathbf x_\alpha\cdot\mathbf k\neq0\ \bmod 2\pi$: the phase of the embedding transformation $e^{-i\mathbf k\cdot\delta\mathbf x_\alpha}$ is in general not the phase of a gauge transformation $e^{i\phi(k)}$.

![Figure 3](/posts/fractional-chern-insulator-slides/fig_3.png)

That is, when the unit cell embedding is changed, the tight-binding parameters $\{t_{ij}\},\{U_{ij}\}$ are unchanged, the spectrum $\{E_n\}$ is unchanged, and the many-body gap and the stability of the FCI are unchanged too; but the $\boldsymbol{\mathcal A}^{(2)}_n,\ \boldsymbol\Omega^{(2)}_n$ above have changed, so the flat-band geometry conditions depend on the choice of the unit cell embedding d.o.f.: (G1) the Berry curvature is independent of $\mathbf k$; (G2) the Fubini–Study metric is independent of $\mathbf k$; (G3) the determinant condition is saturated; (G4) the trace condition is saturated.

**Flat geometry maybe too strict!**

*References*: J. Wang, J. Cano, A. J. Millis, Z. Liu and B. Yang, *Exact Landau Level Description of Geometry and Interaction in a Flatband*; J. Wang, S. Klevtsov and Z. Liu, *Origin of Model Fractional Chern Insulators in All Topological Ideal Flatbands: Explicit Color-entangled Wavefunction and Exact Density Algebra*.

- (G1) Berry curvature independent of $\mathbf k$, (G2) Fubini–Study metric independent of $\mathbf k$: Unimportant (?)

- (G3) determinant condition, (G4) trace condition: **Important (?)**

## 5　Relaxation: Band Geometry Can Be $\mathbf k$-Dependent

> **[Trace condition $\Longleftrightarrow$ $k$-holomorphicity]**
>
> - **Trace condition**: $\operatorname{tr}g_{FS}-|\mathcal B|=0$, $g^{FS}_{\mu\nu}(\mathbf k)=\frac12\delta_{\mu\nu}|\mathcal B(\mathbf k)|$;
>
> - **$k$-holomorphicity** (holomorphic in $k$): $u_{\mathbf k}=u_k=u_{k_x+ik_y}\ \Leftrightarrow\ \bar\partial_ku_{\mathbf k}=0$.

The two are equivalent. $\Downarrow$ Generalization?

## 6　Generalization: Topological Ideal Flatband

*Reference*: J. Wang, J. Cano, A. J. Millis, Z. Liu and B. Yang, *Exact Landau Level Description of Geometry and Interaction in a Flatband*.

Generalize the isotropic trace condition to a general constant matrix $\omega_{\mu\nu}$ (**topological ideal flatband**):

$$
g^{FS}_{\mu\nu}(\mathbf k)=\frac12\delta_{\mu\nu}|\mathcal B(\mathbf k)| \quad\Longrightarrow\quad g^{FS}_{\mu\nu}(\mathbf k)=\frac12\omega_{\mu\nu}|\mathcal B(\mathbf k)|,
$$

$$
\mathcal Q^{ab}_{\mathbf k}\,\omega_b=0\quad\text{for}\quad\forall\mathbf k,\qquad \omega^{ab}=\omega^a\omega^{b*}+\omega^{a*}\omega^b,\qquad i\epsilon^{ab}=\omega^{a*}\omega^b-\omega^a\omega^{b*}.
$$

**Isotropic case:**

$$
\omega_\mu=\frac1{\sqrt2}(1,i),\qquad \omega_{\mu\nu}=\omega^*_\mu\omega_\nu+\omega^*_\nu\omega_\mu,\qquad \omega_{\mu\nu}=\begin{pmatrix}1&0\\0&1\end{pmatrix}.
$$

Take the complex coordinate $k\equiv\omega^a\mathbf k_a$; then (up to a normalization)

$$
u^{\rm Bloch}_{\mathbf k}(\mathbf r)=N_{\mathbf k}\,u^{\rm holo}_k(\mathbf r),\qquad \bar\partial_ku^{\rm holo}_k=0 .
$$

> **[Kähler geometry]**
> 
> $$\text{Trace}'\text{ condition: }\ \operatorname{tr}g'_{\rm FS}-|\mathcal F'|=0 \quad\Longleftrightarrow\quad \text{}k\text{-holomorphic: }\ \bar\partial_k|u'_k\rangle=0 .$$
>

*Reference*: J. Wang, S. Klevtsov and Z. Liu, *Origin of Model Fractional Chern Insulators in All Topological Ideal Flatbands: Explicit Color-entangled Wavefunction and Exact Density Algebra*.

## 6.1　B.C. $\sim$ Normalization

$$
u^{\rm Bloch}_{\mathbf k}(\mathbf r)=N_{\mathbf k}\,u^{\rm holo}_k(\mathbf r),\qquad \bar\partial_ku^{\rm holo}_k=0,\qquad k\equiv\omega^a\mathbf k_a .
$$

Take the Berry connection $\bar A_{\mathbf k}\equiv\omega_a\boldsymbol A^a_{\mathbf k}$; then

$$
\begin{aligned} \bar A_k&\equiv-i\langle u^{\rm Bloch}_{\mathbf k}|\bar\partial_ku^{\rm Bloch}_{\mathbf k}\rangle\\ &=-i\int d^2\mathbf r\;N_{\mathbf k}u^{{\rm holo}*}_k(\mathbf r)\,\bar\partial_k\!\left[N_{\mathbf k}u^{\rm holo}_k(\mathbf r)\right]\\ &=-i\left(N_{\mathbf k}^{-1}\bar\partial_kN_{\mathbf k}\right)\int d^2\mathbf r\;N_{\mathbf k}^2\,u^{{\rm holo}*}_k(\mathbf r)\,u^{\rm holo}_k(\mathbf r)\\ &=-i\,\bar\partial_k\log N_{\mathbf k}. \end{aligned}
$$

Berry curvature

$$
\Omega_{\mathbf k}=-i\left(\partial_k\bar A_{\mathbf k}-\bar\partial_kA_{\mathbf k}\right) \quad\Longrightarrow\quad \boxed{\ \Omega_{\mathbf k}=-2\,\partial_k\bar\partial_k\ln N_{\mathbf k}\ }
$$

Separate out the Gaussian part of $N_{\mathbf k}$:

> **[Berry curvature = constant + fluctuation]**
> 
> $$N_{\mathbf k}=e^{-\frac{\mathcal C}{4}|\mathbf k|^2}\,\tilde N_{\mathbf k},\qquad \Omega_{\mathbf k}=\mathcal C+\tilde\Omega_{\mathbf k},\qquad \tilde\Omega_{\mathbf k}=-2\,\partial_k\bar\partial_k\ln\tilde N_{\mathbf k}.$$
>

## 6.2　Flattening B.C. by Redefining Normalization

![Figure 4](/posts/fractional-chern-insulator-slides/fig_4.png)

What footnote \[64\] of the paper means is: this is equivalent to redefining the $L^2$ norm of the wave function so that it varies with $\mathbf k$, $\langle\cdot|\cdot\rangle'_{L^2}=\tilde N_{\mathbf k}^2\langle\cdot|\cdot\rangle_{L^2}$; normalized with respect to the modified $L^2$ norm, the wave functions $u_{\mathbf k}(\mathbf r)$ belong to a new Hilbert space $\tilde{\mathcal H}$.

![Figure 5](/posts/fractional-chern-insulator-slides/fig_5.png)

**Vortexability**, the trace condition and $k$-holomorphicity are all equivalent to one another.

**Isotropic case: Trace condition $\Longleftrightarrow$ Vortexability.** Define

$$
{}|u_{\mathbf ka}\rangle:=e^{-i\mathbf k\cdot\mathbf r}|\psi_{\mathbf ka}\rangle,\qquad \mathcal Q:=1-\mathcal P=1-\sum_{\mathbf ka}|\psi_{\mathbf ka}\rangle\langle\psi_{\mathbf ka}| .
$$

From

$$
-i\nabla_{\mathbf k}|\psi^a_{\mathbf k}\rangle=\hat{\mathbf r}\,|\psi^a_{\mathbf k}\rangle+e^{i\mathbf k\mathbf r}\left(-i\nabla_{\mathbf k}\right)|u^a_{\mathbf k}\rangle
$$

and acting with $\mathcal Q$, we get

$$
\mathcal Q\mathbf r\,|\psi^a_{\mathbf k}\rangle=\mathcal Q\,ie^{i\mathbf k\cdot\mathbf r}\nabla_{\mathbf k}|u^a_{\mathbf k}\rangle .
$$

Since $\langle\psi_{\mathbf k'}|e^{i\mathbf k\cdot\mathbf r}\nabla_{\mathbf k}|u_{\mathbf k}\rangle$ vanishes for $\mathbf k\neq\mathbf k'$,

$$
\mathcal Q\,e^{i\mathbf k\cdot\mathbf r}\nabla_{\mathbf k}|u_{\mathbf k}\rangle=e^{i\mathbf k\cdot\mathbf r}Q(\mathbf k)\nabla_{\mathbf k}|u_{\mathbf k}\rangle .
$$

Taking the complex coordinate $z$, we then have

$$
\mathcal Qz\,|\psi_{\mathbf ka}\rangle=0\quad\Longleftrightarrow\quad Q(\mathbf k)\,\bar\partial_k|u_{\mathbf ka}\rangle=0,
$$

> **[Deviation from the trace condition = deviation from vortexability]**
> 
> $$\int d^2\mathbf k\,\big(\operatorname{tr}g_{\rm FS}(\mathbf k)-\mathcal F(\mathbf k)\big)=\sum_a\int d^2\mathbf k\,\big\|Q(\mathbf k)\,\bar\partial_ku^a_{\mathbf k}\big\|^2 .$$
>

*Reference*: P. J. Ledwith, A. Vishwanath and D. E. Parker, *Vortexability: A Unifying Criterion for Ideal Fractional Chern Insulators*.

![Figure 6](/posts/fractional-chern-insulator-slides/fig_6.png)

Vortex attachment:

$$
{}|\Psi^{(2s)}\rangle=\prod_{i< j}(z_i-z_j)^{2s}\,|\Psi_{\nu=1}\rangle .
$$

**Generalization:**

$$
z(\mathbf r)=x^{(z)}+iy^{(z)}=x'+iy' .
$$

$$
{}|u_{\mathbf ka}\rangle:=e^{-i\mathbf k\cdot\mathbf r}|\psi_{\mathbf ka}\rangle \quad\Longrightarrow\quad |u^{(z)}_{\mathbf ka}\rangle=e^{-i\mathbf k\cdot\mathbf r^{(z)}}|\psi_{\mathbf ka}\rangle .
$$

This is precisely the unit cell embedding d.o.f.: $\mathbf r'(\mathbf r+\mathbf a)=\mathbf r'(\mathbf r)+\mathbf a$. Correspondingly ($\Updownarrow$),

> **[Generalized trace condition]**
> 
> $$T=\left[\min_{\mathbf r'(\mathbf r)}\int\operatorname{tr}g'_{\rm FS}\,d^2\mathbf k\right]-2\pi C\ \ge\ 0 .$$
>

## 7　B.C. Flattening Procedure

*Reference*: D. Varjas, A. Abouelkomsan, K. Yang and E. J. Bergholtz, *Topological lattice models with constant Berry curvature*.

![Figure 7](/posts/fractional-chern-insulator-slides/fig_7.png)

Iterate cyclically in the direction of the arrows.

## 8　Flattening Other Parameters

*Reference*: same as above (Varjas, Abouelkomsan, Yang and Bergholtz).

> **[Ideal topological flatband]**
> 
> $$2g_{\mu\nu}(\mathbf k)=\omega_{\mu\nu}\,|\mathcal F(\mathbf k)|,$$
>
> $\omega$ is a constant, unit determinant positive definite matrix.
>

$\Downarrow$ **Quantify**: the standard deviation of

$$
\omega(\mathbf k)_{\mu\nu}=2g(\mathbf k)_{\mu\nu}/|\mathcal F(\mathbf k)|
$$

over the BZ. $\Rightarrow$ **Flattening Iteration…**

## References

1. S. A. Parameswaran, R. Roy, S. L. Sondhi. *Fractional Chern insulators and the $W_\infty$ algebra* (2012).

2. R. Roy. *Band geometry of fractional topological insulators* (2014).

3. S. H. Simon, M. S. Rudner. *Contrasting lattice geometry dependent versus independent quantities: Ramifications for Berry curvature, energy gaps, and dynamics*.

4. J. Wang, J. Cano, A. J. Millis, Z. Liu, B. Yang. *Exact Landau Level Description of Geometry and Interaction in a Flatband*.

5. J. Wang, S. Klevtsov, Z. Liu. *Origin of Model Fractional Chern Insulators in All Topological Ideal Flatbands: Explicit Color-entangled Wavefunction and Exact Density Algebra*.

6. P. J. Ledwith, A. Vishwanath, D. E. Parker. *Vortexability: A Unifying Criterion for Ideal Fractional Chern Insulators*.

7. D. Varjas, A. Abouelkomsan, K. Yang, E. J. Bergholtz. *Topological lattice models with constant Berry curvature*.
