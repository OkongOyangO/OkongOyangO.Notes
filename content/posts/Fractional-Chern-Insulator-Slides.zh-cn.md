---
title: "😍分数陈绝缘体(Fractional Chern Insulator)"
date: 2022-11-26T16:18:23+08:00
draft: false
math: true
tags: ["Fractional Chern Insulator", "Quantum Geometry", "Topology", "Reading Notes"]
categories: ["Physics Notes"]
---

本文旨在带读者快速上手分数陈绝缘体(Fractional Chern Insulator)的研究，并对前几次关于分数量子霍尔效应、量子几何、理想拓扑平带note的整合与梳理；同时也引出近年对理想拓扑平带、Vortexability、Kahler Geometry等更进一步的研究。

<!--more-->

之前的内容可以参考：

[分数量子霍尔效应(FQHE)、GMP代数与分数陈绝缘体(FCI)](https://zhuanlan.zhihu.com/p/574597173)

[量子几何(Quantum Geometry)](https://zhuanlan.zhihu.com/p/580756343)

[拓扑平带中的分数陈绝缘体｜Band Geometry & GMP Algebra](https://zhuanlan.zhihu.com/p/580954377)

[为什么朗道能级是理想拓扑平带？](https://zhuanlan.zhihu.com/p/581596244)

**手写原稿 PDF：**[fci_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/fci/fci_handwritten.pdf)

**LaTeX 排版 PDF：**[fci_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/fci/fci_latex.pdf)

> 原文发表于知乎：<https://zhuanlan.zhihu.com/p/586913698>

---

**Fractional Chern Insulator & Quantum Geometry**  
O空O扬O, Tsinghua University

## 1　FQHE & GMP Algebra

> **【GMP 代数（LLL 投影后的密度算符）】**
> 
> $$\big[\bar{\hat n}_{\vec k},\bar{\hat n}_{\vec q}\big] =\Big(e^{\frac{k^*q\ell^2}{2}}-e^{\frac{kq^*\ell^2}{2}}\Big)\,\bar{\hat n}_{\vec k+\vec q}$$
>

从 **He-4 超流**（He-4 SF） 到 **分数量子霍尔液体**（FQH liquid）：

![图 1](/posts/fractional-chern-insulator-slides/fig_1.png)

**激发态波函数 Ansatz（Ansatz excitation w.f.）**：

$$
\text{He-4 SF:}\quad |\psi_{\vec q}\rangle=\hat n_{\vec q}\,|\psi_0\rangle , \qquad\qquad \text{FQH liquid:}\quad |\psi_{\vec q}\rangle=\bar{\hat n}_{\vec q}\,|\psi_0\rangle ,
$$

其中 $\bar{\hat n}_{\vec q}$ 是投影到最低 Landau 能级（L.L.L.）的密度算符 $\hat n_{\vec q}$； 由它的对易子（commutator）得到上框中的 GMP 代数。

## 1.1　$\hat n_{\vec q}$ 投影到 L.L.L.

问题：$\hat n_{\vec q}$ projected to L.L.L. $\overset{?}{\Longleftrightarrow}$ 替换 $z_i^*\to 2\ell^2\dfrac{\partial}{\partial z_i}$。

**L.L.L. 态**：

$$
\psi(z)=f(z)\,e^{-\frac{|z|^2}{4\ell^2}},\qquad |\psi_f\rangle\equiv|f\rangle .
$$

**内积**：

$$
\langle g|f\rangle=\int g^*(z^*)\,f(z)\,e^{-\frac{|z|^2}{2\ell^2}}\,dx\,dy .
$$

**矩阵元**：

$$
\begin{aligned} \langle g|z^*|f\rangle&=\int g^*(z^*)\,z^*f(z)\,e^{-\frac{|z|^2}{2\ell^2}}\,dx\,dy\\ &=\int g^*(z^*)\Big[-2\ell^2\frac{\partial}{\partial z}e^{-\frac{|z|^2}{2\ell^2}}\Big]f(z)\,dx\,dy\\ &=\int g^*(z^*)\Big[2\ell^2\frac{\partial}{\partial z}f(z)\Big]e^{-\frac{|z|^2}{2\ell^2}}\,dx\,dy =\Big\langle g\Big|2\ell^2\frac{\partial}{\partial z}f\Big\rangle . \end{aligned}
$$

即在 L.L.L. 内 $z_i^*\to 2\ell^2\,\partial/\partial z_i$。

## 1.2　顺序问题

**Order problem?**$zz^*=z^*z$ ？

$$
\langle g|zz^*|f\rangle=\int g^*(z^*)\,zz^*f(z)\,e^{-\frac{|z|^2}{2\ell^2}}\,dx\,dy =\int g^*(z^*)\Big[2\ell^2\frac{\partial}{\partial z}\,z f(z)\Big]e^{-\frac{|z|^2}{2\ell^2}}\,dx\,dy .
$$

所以投影的规则是：

1.  **Normal ordering**：$zz^*\cdots z^*z=z^*\cdots z^*z\cdots z$（所有 $z^*$ 移到左边）；

2.  **Substitution**：$z_i^*\to 2\ell^2\dfrac{\partial}{\partial z_i}$。

于是（上划线表示投影）

$$
\begin{aligned} \bar{\hat n}_{\vec q}&=\sum_{j=1}^N\overline{e^{-i\vec q\cdot\hat{\vec r}_j}} =\sum_{j=1}^N\overline{e^{-iqz_j^*/2}\,e^{-iq^*z_j/2}} =\sum_{j=1}^N e^{-iq\ell^2\frac{\partial}{\partial z_j}}\,e^{-iq^*z_j/2},\\ \bar{\hat n}_{\vec q}&=e^{-q^2\ell^2/2}\sum_{j=1}^N e^{-iq^*z_j/2}\,e^{-iq\ell^2\frac{\partial}{\partial z_j}} . \end{aligned}
$$

## 1.3　GMP 代数的推导

> **【BCH 公式】**
>
> 若 $[X,[X,Y]]=[Y,[X,Y]]=0$，则
> 
> $$e^Xe^Y=e^{X+Y+\frac12[X,Y]} .$$
>

用 BCH 公式交换中间两个指数：

$$
\begin{aligned} \big[\bar{\hat n}_{\vec k},\bar{\hat n}_{\vec q}\big] &=\sum_{i=1}^N\sum_{j=1}^N e^{-ik\ell^2\frac{\partial}{\partial z_i}}\,\underline{e^{-ik^*z_i/2}\,e^{-iq\ell^2\frac{\partial}{\partial z_j}}}\,e^{-iq^*z_j/2}-(k\leftrightarrow q)\\ &=\sum_{i=1}^N e^{-ik\ell^2\frac{\partial}{\partial z_i}}\,\underline{e^{-ik^*z_i/2}\,e^{-iq\ell^2\frac{\partial}{\partial z_i}}}\,e^{-iq^*z_i/2}-(k\leftrightarrow q)\\ &=\sum_{i=1}^N e^{-ik\ell^2\frac{\partial}{\partial z_i}}\,\underline{e^{-iq\ell^2\frac{\partial}{\partial z_i}}\,e^{-ik^*z_i/2}\,e^{-\frac{k^*q\ell^2}{2}\left[z_i,\frac{\partial}{\partial z_i}\right]}}\,e^{-iq^*z_i/2}-(k\leftrightarrow q)\\ &=\Big(e^{\frac{k^*q\ell^2}{2}}-e^{\frac{kq^*\ell^2}{2}}\Big)\,\bar{\hat n}_{\vec k+\vec q} . \end{aligned}
$$

第二行中 $i\neq j$ 的项相互对易、在对易子中抵消。

用实矢量写出，与文献中的形式等价（$q=q_x+iq_y$，$k^*q=\mathbf k\cdot\mathbf q+i\,\mathbf k\wedge\mathbf q$）：

$$
\big[\bar n_{\mathbf q_1},\bar n_{\mathbf q_2}\big]=2i\exp\Big(\frac{\mathbf q_1\cdot\mathbf q_2\,\ell_B^2}{2}\Big)\sin\Big(\frac{\mathbf q_1\wedge\mathbf q_2\,\ell_B^2}{2}\Big)\bar n_{\mathbf q_1+\mathbf q_2}, \qquad \mathbf q_1\wedge\mathbf q_2\equiv\hat{\mathbf z}\cdot(\mathbf q_1\times\mathbf q_2)
$$

$$
\Longleftrightarrow\qquad \mathcal P n_{\mathbf q}\mathcal P\equiv e^{-q^2\ell_B^2/4}\,\bar\rho_{\mathbf q},\qquad \big[\bar\rho_{\mathbf q_1},\bar\rho_{\mathbf q_2}\big]=2i\sin\Big(\frac{\mathbf q_1\wedge\mathbf q_2\,\ell_B^2}{2}\Big)\bar\rho_{\mathbf q_1+\mathbf q_2} .
$$

## 1.4　激发能与 FQHE 的稳定性

**Exc. energy of $|\psi_{\vec q}\rangle=\bar{\hat n}_{\vec q}|\psi_0\rangle$ ？**$\Longleftrightarrow$**Stability of FQHE**

$$
E_{\vec q}=\frac{\langle\psi_{\vec q}|\hat H|\psi_{\vec q}\rangle}{\langle\psi_{\vec q}|\psi_{\vec q}\rangle} =\frac{\big\langle\psi_0\big|\bar{\hat n}_{\vec q}^\dagger\hat H\bar{\hat n}_{\vec q}\big|\psi_0\big\rangle}{\big\langle\psi_0\big|\bar{\hat n}_{\vec q}^\dagger\bar{\hat n}_{\vec q}\big|\psi_0\big\rangle} .
$$

分子写成

$$
\big\langle\psi_0\big|\bar{\hat n}_{\vec q}^\dagger\hat H\bar{\hat n}_{\vec q}\big|\psi_0\big\rangle =E_0\big\langle\psi_0\big|\bar{\hat n}_{\vec q}^\dagger\bar{\hat n}_{\vec q}\big|\psi_0\big\rangle +\frac12\Big\langle\psi_0\Big|\Big[\bar{\hat n}_{\vec q}^\dagger,\big[\hat H,\bar{\hat n}_{\vec q}\big]\Big]\Big|\psi_0\Big\rangle ,
$$

定义**投影振子强度**（projected oscillator strength） 与**投影结构因子**（projected static structure factor）

$$
\bar f(q)\equiv\frac1{2N}\Big\langle\psi_0\Big|\Big[\bar{\hat n}_{\vec q}^\dagger,\big[\hat H,\bar{\hat n}_{\vec q}\big]\Big]\Big|\psi_0\Big\rangle, \qquad \bar S(q)\equiv\frac1N\big\langle\psi_0\big|\bar{\hat n}_{\vec q}^\dagger\bar{\hat n}_{\vec q}\big|\psi_0\big\rangle ,
$$

得到

> **【激发能】**
> 
> $$E_{\vec q}=E_0+\frac{\bar f(\vec q)}{\bar S(\vec q)} .$$
>

<strong>GMP enters!</strong>因为 $\mathcal P_{LLL}|\psi_0\rangle=|\psi_0\rangle$，$\mathcal P_{LLL}^2=\mathcal P_{LLL}$，$\bar f$ 中的 $\hat H$ 可换成投影后的 $\bar{\hat H}$：

$$
\bar f(q)\equiv\frac1{2N}\Big\langle\psi_0\Big|\Big[\bar{\hat n}_{\vec q}^\dagger,\big[\bar{\hat H},\bar{\hat n}_{\vec q}\big]\Big]\Big|\psi_0\Big\rangle ,
$$

而 $\big[\bar{\hat H},\bar{\hat n}_{\vec q}\big]$ 只需 GMP 代数即可计算。 其中相互作用哈密顿量及其投影为

$$
H=\frac1{2\mathcal A}\sum_{\vec q}v_q\big(\hat n_{\vec q}^\dagger\hat n_{\vec q}-N\big) \ \Longrightarrow\ \bar H=\frac1{2\mathcal A}\sum_{\vec q}v_q\Big(\overline{\hat n_{\vec q}^\dagger\hat n_{\vec q}}-N\Big) =\frac1{2\mathcal A}\sum_{\vec q}v_q\Big(\bar{\hat n}_{\vec q}^\dagger\bar{\hat n}_{\vec q}-Ne^{-q^2\ell^2/2}\Big).
$$

<strong>投影结构因子.</strong>普通结构因子

$$
S(q)\equiv\frac1N\big\langle\psi_0\big|\hat n_{\vec q}^\dagger\hat n_{\vec q}\big|\psi_0\big\rangle =\frac1N\big\langle\psi_0\big|\mathcal P_{LLL}\hat n_{\vec q}^\dagger\hat n_{\vec q}\mathcal P_{LLL}\big|\psi_0\big\rangle =\frac1N\Big\langle\psi_0\Big|\overline{\hat n_{\vec q}^\dagger\hat n_{\vec q}}\Big|\psi_0\Big\rangle .
$$

而

$$
\begin{aligned} \bar{\hat n}_{\vec q}\bar{\hat n}_{-\vec q} &=\sum_j e^{-iq\ell^2\frac{\partial}{\partial z_j}}e^{-i\frac{q^*z_j}{2}}\sum_k e^{+iq\ell^2\frac{\partial}{\partial z_k}}e^{+i\frac{q^*z_k}{2}}\\ &=\sum_{j,k}e^{-iq\ell^2\left[\frac{\partial}{\partial z_j}-\frac{\partial}{\partial z_k}\right]} e^{-iq^*\left[\frac{z_j-z_k}{2}\right]}e^{-\frac{q^2\ell^2}{2}\left[\frac{\partial}{\partial z_k},z_j\right]} =\overline{\hat n_{\vec q}\hat n_{-\vec q}}+N\Big[e^{-\frac{q^2\ell^2}{2}}-1\Big] . \end{aligned}
$$

两项分别给出 $S(q)$ 与 $S_1(q)$：

> **【投影结构因子】**
> 
> $$\bar S(q)=S(q)-S_1(q),\qquad S_1(\vec q)=1-e^{-q^2\ell^2/2} .$$
>

## 2　GMP Algebra in Lattice System

连续情形（L.L.L.）：

$$
\big[\bar\rho_{\mathbf q_1},\bar\rho_{\mathbf q_2}\big]=2i\sin\Big(\frac{\mathbf q_1\wedge\mathbf q_2\,\ell_B^2}{2}\Big)\bar\rho_{\mathbf q_1+\mathbf q_2}\qquad(\text{投影 }\mathcal P_{LLL}).
$$

$\Downarrow$ 晶格中投影到第 $\alpha$ 条能带：

$$
\mathcal P_\alpha=\sum_{\mathbf k}|\mathbf k,\alpha\rangle\langle\mathbf k,\alpha| .
$$

对 $q$ 展开：

$$
\begin{aligned} \rho_q&=e^{-iq\cdot r}=1+(-iq\cdot r)+\frac1{2!}(-iq\cdot r)^2+\dots\\ \bar\rho_q&=\mathcal P_\alpha\rho_q\mathcal P_\alpha=\mathcal P_\alpha-i\mathcal P_\alpha(q\cdot r)\mathcal P_\alpha-\frac1{2!}\mathcal P_\alpha(q\cdot r)^2\mathcal P_\alpha+\dots \end{aligned}
$$

$\mathcal O(q^2)$：

$$
[\bar\rho_{q_1},\bar\rho_{q_2}]=\big[-i\mathcal P_\alpha(q_1\cdot r)\mathcal P_\alpha,\,-i\mathcal P_\alpha(q_2\cdot r)\mathcal P_\alpha\big]+\mathcal O(q^3).
$$

$\mathcal O(q^3)$：

$$
\begin{aligned} \mathcal O(q^3)&=\Big[-i\mathcal P_\alpha(q_1\cdot r)\mathcal P_\alpha,\,-\frac1{2!}\mathcal P_\alpha(q_2\cdot r)^2\mathcal P_\alpha\Big] +\Big[-\frac1{2!}\mathcal P_\alpha(q_1\cdot r)^2\mathcal P_\alpha,\,-i\mathcal P_\alpha(q_2\cdot r)\mathcal P_\alpha\Big]\\ &=\frac i2\big(q_{1a}q_{2b}q_{2c}-q_{2a}q_{1b}q_{1c}\big)\big[\mathcal P_\alpha r_a\mathcal P_\alpha,\ \mathcal P_\alpha r_br_c\mathcal P_\alpha\big]\\ &=\frac i2\big(q_{1a}q_{2b}q_{2c}-q_{2a}q_{1b}q_{1c}\big)\big[\,\cdots\,\big] \end{aligned}
$$

**结论**：

- $\mathcal O(q^2)\ \longrightarrow$ (G1) The Berry curvature is $\boldsymbol k$-independent.

- $\mathcal O(q^3)\ \longrightarrow$ (G2) The Fubini–Study metric is $\boldsymbol k$-independent.

即：$\mathcal O(q^2)$ 阶要求 **Berry 曲率**（Berry curvature） 平坦，$\mathcal O(q^3)$ 阶要求 **Fubini–Study 度规**（Fubini–Study metric） 平坦。

## 2.1　量子几何张量的不等式

> **【迹与行列式不等式】**
> 
> $$\operatorname{tr}g^\alpha(k)\ \ge\ 2\sqrt{\det g^\alpha}\ \ge\ |\mathcal B^\alpha(k)|$$
>

先证第二个不等号：

$$
\det g^\alpha(k)\ge\frac{|\mathcal B^\alpha(k)|^2}{4} \iff \det Q^\alpha(k)=\det g^\alpha(k)-\frac{|\mathcal B^\alpha(k)|^2}{4}\ge0 ,
$$

其中**量子几何张量**（quantum geometric tensor）

$$
Q^\alpha_{ij}(k)=\big\langle\partial_iu^\alpha_k\big|1-\mathcal P^\alpha_k\big|\partial_ju^\alpha_k\big\rangle .
$$

令

$$
{}|\alpha\rangle\equiv\big(1-\mathcal P^\alpha_k\big)|\partial_1u^\alpha_k\rangle,\qquad |\beta\rangle\equiv\big(1-\mathcal P^\alpha_k\big)|\partial_2u^\alpha_k\rangle ,
$$

则

$$
\det Q^\alpha=Q^\alpha_{11}Q^\alpha_{22}-Q^\alpha_{12}Q^\alpha_{21}=\langle\alpha|\alpha\rangle\langle\beta|\beta\rangle-|\langle\alpha|\beta\rangle|^2 ,
$$

于是

$$
\det Q^\alpha=\langle\alpha|\alpha\rangle\langle\beta|\beta\rangle-|\langle\alpha|\beta\rangle|^2\ge0 .
$$

再证第一个不等号。把 $g^\alpha$ 写成

$$
g^\alpha=\sqrt{\det g^\alpha}\begin{pmatrix}\tilde g_{11}&\tilde g_{12}\\ \tilde g_{21}&\tilde g_{22}\end{pmatrix}, \qquad \det\tilde g=\tilde g_{11}\tilde g_{22}-\tilde g_{12}\tilde g_{21}=1 ,
$$

则

$$
\begin{aligned} \operatorname{tr}g^\alpha&=\sqrt{\det g^\alpha}\,(\tilde g_{11}+\tilde g_{22})\\ &\ge2\sqrt{\det g^\alpha}\sqrt{\tilde g_{11}\tilde g_{22}}\\ &=2\sqrt{\det g^\alpha}\sqrt{1+\tilde g_{12}\tilde g_{21}}\\ &=2\sqrt{\det g^\alpha}\sqrt{1+\tilde g_{12}^2}\\ &\ge2\sqrt{\det g^\alpha}\ \ge\ |\mathcal B^\alpha| . \end{aligned}
$$

取等条件：

$$
\operatorname{tr}g^\alpha=2\sqrt{\det g^\alpha}\iff g^\alpha\propto\mathbb I_{2\times2} .
$$

## 2.2　Roy 的四个条件

> **【FCI 的带几何条件（Roy）】**
>
> - The Berry curvature is $\boldsymbol k$-independent.
>
> - The Fubini–Study metric is $\boldsymbol k$-independent.
>
> - The determinant inequality $\int d^2\boldsymbol k\sqrt{\det g_{\mathrm{FS}}}\ge\pi|C|$ is saturated (determinant condition).
>
> - The trace inequality $\int d^2\boldsymbol k\,\operatorname{tr}g_{\mathrm{FS}}(\boldsymbol k)\ge2\pi|C|$ is saturated (trace condition).

![图 2](/posts/fractional-chern-insulator-slides/fig_2.png)

即：(G1) 来自 $\mathcal O(q^2)$，(G2) 来自 $\mathcal O(q^3)$；(G3) 对应晶格中的推广的 GMP 代数（左），(G4) 对应标准 GMP 代数（右）。

**Prerequisite!**(G1)(G2) 是 (G3)(G4) 的前提。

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

$\Longrightarrow$ 由此得到传统的 **FCI 判据**（FCI indicators）：

> **【Traditional FCI indicators】**
>
> - Berry curvature flatness: $\sqrt{\langle\Delta\mathcal B_\alpha(k)^2\rangle}\equiv\sqrt{\langle\mathcal B_\alpha(k)^2\rangle-\langle\mathcal B_\alpha(k)\rangle^2}$
>
> - Fubini–Study metric flatness: $\sqrt{\langle\Delta g^\alpha_{ab}(k)^2\rangle}\equiv\sqrt{\langle g^\alpha_{ab}(k)^2\rangle-\langle g^\alpha_{ab}(k)\rangle^2}$
>
> - Determinant condition: $\mathcal D\equiv\int_{BZ}d^2k\,D(k)$,  $D(k)\equiv\sqrt{\det g^\alpha(k)}-\dfrac{|\mathcal B_\alpha(k)|}{2}$
>
> - Trace condition: $\mathcal T\equiv\int_{BZ}d^2k\,T(k)$,  $T(k)\equiv\operatorname{tr}g^\alpha(k)-|\mathcal B_\alpha(k)|$
>
> **+**
>
> - Band flatness: $\sqrt{\langle\Delta E(k)^2\rangle}\equiv\sqrt{\langle E(k)^2\rangle-\langle E(k)\rangle^2}$

## 4　Landau Level Band Geometry

**Traditional Bloch Thm.**

$$
H\psi_k(r)=E_k\psi_k(r),\qquad \mathcal T(R)\psi_k(r)=\psi_k(r+R)=e^{ik\cdot R}\psi_k(r).
$$

**PBC**（周期性边界条件）：

$$
u_k(r)=e^{-ik\cdot r}\psi_k(r),\qquad u_k(r)=u_k(r+R).
$$

<strong>Magnetic Bloch Thm.</strong>有磁场时 $[H,\mathcal T(R)]\neq0$，改用**磁平移算符**（magnetic translation）

$$
\mathcal M(\mathbf R)\equiv e^{-i\xi_{\mathbf R}(\mathbf r)}\mathcal T(\mathbf R),\qquad \nabla\xi_{\mathbf R}(\mathbf r)=\mathbf A(\mathbf r+\mathbf R)-\mathbf A(\mathbf r),
$$

$$
H\psi_k(r)=E_k\psi_k(r),\qquad \mathcal M(\mathbf R)\psi_{m,\mathbf k}(\mathbf r)=e^{i\mathbf k\cdot\mathbf R}\psi_{m,\mathbf k}(\mathbf r).
$$

**Twisted BC**（扭曲边界条件）：

$$
u_k(r)=e^{-ik\cdot r}\psi_k(r),\qquad u_{m,\mathbf k}(\mathbf r+\mathbf R)=e^{i\xi_{\mathbf R}(\mathbf r)}u_{m,\mathbf k}(\mathbf r).
$$

<strong>平移算符的对易性.</strong>无磁场时 $[\mathcal T(R_1),\mathcal T(R_2)]=0$：

$$
\mathcal T(R_1)\mathcal T(R_2)\psi_k(r)=\mathcal T(R_1)e^{ik\cdot R_2}\psi_k(r)=e^{ik\cdot(R_1+R_2)}\psi_k(r)=\mathcal T(R_2)\mathcal T(R_1)\psi_k(r).
$$

有磁场时（$[H,\mathcal T(R)]\neq0$，用 $\mathcal M(\mathbf R)$），磁平移一般不对易：

$$
\hat{\mathcal M}(\boldsymbol R_1)\hat{\mathcal M}(\boldsymbol R_2)=\hat{\mathcal M}(\boldsymbol R_2)\hat{\mathcal M}(\boldsymbol R_1)\,\zeta, \qquad \zeta:=e^{i2\pi\phi},\quad \phi:=\frac{BA}{h/e}.
$$

**We choose**：$|B|a_xa_y=2\pi$，$\mathcal M(\mathbf R)\psi_{m,\mathbf k}(\mathbf r)=e^{i\mathbf k\cdot\mathbf R}\psi_{m,\mathbf k}(\mathbf r)$。

**Magnetic translation**：$[H,\mathcal T(R)]\neq0\ \Rightarrow\ \mathcal M(\mathbf R)\equiv e^{-i\xi_{\mathbf R}(\mathbf r)}\mathcal T(\mathbf R)$，$\nabla\xi_{\mathbf R}(\mathbf r)=\mathbf A(\mathbf r+\mathbf R)-\mathbf A(\mathbf r)$。由

$$
\left. \begin{aligned} &\mathcal M(\mathbf R)\psi_{m,\mathbf k}(\mathbf r)=e^{-i\xi_{\mathbf R}(\mathbf r)}\mathcal T(\mathbf R)\psi_{m,\mathbf k}(\mathbf r)=e^{-i\xi_{\mathbf R}(\mathbf r)}\psi_{m,\mathbf k}(\mathbf r+\mathbf R)\\ &\mathcal M(\mathbf R)\psi_{m,\mathbf k}(\mathbf r)=e^{i\mathbf k\cdot\mathbf R}\psi_{m,\mathbf k}(\mathbf r)\\ &u_k(r)=e^{-ik\cdot r}\psi_k(r) \end{aligned} \ \right\} \ \Longrightarrow
$$

$$
u_{m,\mathbf k}(\mathbf r+\mathbf R)=e^{i\xi_{\mathbf R}(\mathbf r)}u_{m,\mathbf k}(\mathbf r) \quad\text{（Twisted BC）}.
$$

<strong>Landau Level $\to$ Band.</strong>Landau 规范下

$$
\mathbf A(\mathbf r)=(0,\,Bx),\qquad \xi_{\mathbf a_x}(\mathbf r)=Ba_xy,\qquad \xi_{\mathbf a_y}(\mathbf r)=0,
$$

两个 $\xi$ 都由

$$
\nabla\xi_{\mathbf R}(\mathbf r)=\mathbf A(\mathbf r+\mathbf R)-\mathbf A(\mathbf r)
$$

得到。

**Twisted BC.**

$$
u_{m,\mathbf k}(x+a_x,y)=e^{iBa_xy}\,u_{m,\mathbf k}(x,y),\qquad u_{m,\mathbf k}(x,y+a_y)=u_{m,\mathbf k}(x,y).
$$

Landau 能级的 Landau 规范本征态（$K_y\in\mathbb R$）

$$
\eta_{K_y}(x,y)=h_m\!\left(x-K_y/B\right)e^{iK_yy},\qquad a_x\to0,\quad a_y\to\infty,\quad |B|a_xa_y=2\pi
$$

单个并不满足上面的 twisted BC；它们的叠加

$$
\psi_{m,\mathbf k}=\int_{-\infty}^{\infty}dK_y\,C_m(K_y;\mathbf k)\,\eta_{K_y},\qquad C_m(K_y;\mathbf k)=\sum_{l=-\infty}^{\infty}e^{ik_xa_xl}\,\delta\!\left(K_y-\left(k_y+\frac{2\pi l}{a_y}\right)\right)
$$

满足 twisted BC。

*参考*：S. H. Simon and M. S. Rudner, *Contrasting lattice geometry dependent versus independent quantities: Ramifications for Berry curvature, energy gaps, and dynamics*.

## 4.1　Flat Geometry Maybe Too Strict!

Bloch 态 $|\psi_n(\mathbf k)\rangle=e^{i\mathbf k\cdot\hat{\mathbf r}}|u_n(\mathbf k)\rangle$。把第 $\alpha$ 个轨道在单胞内的位置从 $\mathbf x^{(1)}_\alpha$ 移到 $\mathbf x^{(2)}_\alpha$：

$$
\delta\mathbf x_\alpha\equiv\mathbf x^{(2)}_\alpha-\mathbf x^{(1)}_\alpha \quad\Longrightarrow\quad u^{(2)}_{n\alpha}(\mathbf k)=e^{-i\mathbf k\cdot\delta\mathbf x_\alpha}\,u^{(1)}_{n\alpha}(\mathbf k).
$$

$\delta\mathbf x_\alpha$ 即**单胞嵌入自由度**（unit cell embedding d.o.f.）。

> **【Definition】**
> 
> $$\boldsymbol{\mathcal A}_n(\mathbf k)=i\langle u_n(\mathbf k)|\nabla_{\mathbf k}|u_n(\mathbf k)\rangle,\qquad \boldsymbol\Omega_n(\mathbf k)=\nabla_{\mathbf k}\times\boldsymbol{\mathcal A}_n(\mathbf k).$$
>

代入上面的变换得

$$
\begin{aligned} \boldsymbol{\mathcal A}^{(2)}_n(\mathbf k)&=\boldsymbol{\mathcal A}^{(1)}_n(\mathbf k)+\overline{\delta\mathbf x_n}(\mathbf k),\\ \boldsymbol\Omega^{(2)}_n(\mathbf k)&=\boldsymbol\Omega^{(1)}_n(\mathbf k)+\nabla_{\mathbf k}\times\overline{\delta\mathbf x_n}(\mathbf k), \end{aligned} \qquad \overline{\delta\mathbf x_n}(\mathbf k)\equiv\sum_\alpha\delta\mathbf x_\alpha\,|u_{n\alpha}(\mathbf k)|^2 .
$$

## 4.2　Difference with Gauge Transformation

- **Unit cell embedding transformation**： $|\psi_n(\mathbf k)\rangle=e^{i\mathbf k\cdot\hat{\mathbf r}}|u_n(\mathbf k)\rangle$， $\delta\mathbf x_\alpha\equiv\mathbf x^{(2)}_\alpha-\mathbf x^{(1)}_\alpha$ $\Rightarrow$ $u^{(2)}_{n\alpha}(\mathbf k)=e^{-i\mathbf k\cdot\delta\mathbf x_\alpha}u^{(1)}_{n\alpha}(\mathbf k)$。

- **Gauge transformation**（invariant Berry curvature）：

$$
{}|u_k\rangle\to|u'_k\rangle\equiv e^{i\phi(k)}|u_k\rangle,\qquad \phi(k)=\phi(k+G)\ \bmod 2\pi .
$$

Generally，$\delta\mathbf x_\alpha\notin\{\mathbf R_i\}\Rightarrow\delta\mathbf x_\alpha\cdot\mathbf k\neq0\ \bmod 2\pi$： 嵌入变换的相位 $e^{-i\mathbf k\cdot\delta\mathbf x_\alpha}$ 一般不是规范变换的相位 $e^{i\phi(k)}$。

![图 3](/posts/fractional-chern-insulator-slides/fig_3.png)

即改变单胞嵌入时，紧束缚参数 $\{t_{ij}\},\{U_{ij}\}$ 不变，能谱 $\{E_n\}$ 不变，多体能隙与 FCI 的稳定性也不变； 但上面的 $\boldsymbol{\mathcal A}^{(2)}_n,\ \boldsymbol\Omega^{(2)}_n$ 已经改变，所以平带几何条件依赖于 unit cell embedding d.o.f. 的选取： （G1）Berry 曲率与 $\mathbf k$ 无关；（G2）Fubini–Study 度规与 $\mathbf k$ 无关；（G3）determinant condition 饱和；（G4）trace condition 饱和。

**Flat geometry maybe too strict!**

*参考*：J. Wang, J. Cano, A. J. Millis, Z. Liu and B. Yang, *Exact Landau Level Description of Geometry and Interaction in a Flatband*； J. Wang, S. Klevtsov and Z. Liu, *Origin of Model Fractional Chern Insulators in All Topological Ideal Flatbands: Explicit Color-entangled Wavefunction and Exact Density Algebra*.

- (G1) Berry 曲率与 $\mathbf k$ 无关、(G2) Fubini–Study 度规与 $\mathbf k$ 无关：Unimportant (?)

- (G3) determinant condition、(G4) trace condition：**Important (?)**

## 5　Relaxation: Band Geometry Can Be $\mathbf k$-Dependent

> **【Trace condition $\Longleftrightarrow$ $k$-holomorphicity】**
>
> - **迹条件**（trace condition）： $\operatorname{tr}g_{FS}-|\mathcal B|=0$，$g^{FS}_{\mu\nu}(\mathbf k)=\frac12\delta_{\mu\nu}|\mathcal B(\mathbf k)|$；
>
> - **$k$-全纯性**（$k$-holomorphicity）： $u_{\mathbf k}=u_k=u_{k_x+ik_y}\ \Leftrightarrow\ \bar\partial_ku_{\mathbf k}=0$。

两者等价。$\Downarrow$ Generalization?

## 6　Generalization: Topological Ideal Flatband

*参考*：J. Wang, J. Cano, A. J. Millis, Z. Liu and B. Yang, *Exact Landau Level Description of Geometry and Interaction in a Flatband*.

把各向同性的迹条件推广为一般的常矩阵 $\omega_{\mu\nu}$（**拓扑理想平带**（topological ideal flatband））：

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

取复坐标 $k\equiv\omega^a\mathbf k_a$，则（up to a normalization）

$$
u^{\rm Bloch}_{\mathbf k}(\mathbf r)=N_{\mathbf k}\,u^{\rm holo}_k(\mathbf r),\qquad \bar\partial_ku^{\rm holo}_k=0 .
$$

> **【Kähler geometry】**
> 
> $$\text{Trace}'\text{ condition: }\ \operatorname{tr}g'_{\rm FS}-|\mathcal F'|=0 \quad\Longleftrightarrow\quad \text{}k\text{-holomorphic: }\ \bar\partial_k|u'_k\rangle=0 .$$
>

*参考*：J. Wang, S. Klevtsov and Z. Liu, *Origin of Model Fractional Chern Insulators in All Topological Ideal Flatbands: Explicit Color-entangled Wavefunction and Exact Density Algebra*.

## 6.1　B.C. $\sim$ Normalization

$$
u^{\rm Bloch}_{\mathbf k}(\mathbf r)=N_{\mathbf k}\,u^{\rm holo}_k(\mathbf r),\qquad \bar\partial_ku^{\rm holo}_k=0,\qquad k\equiv\omega^a\mathbf k_a .
$$

Berry 联络取 $\bar A_{\mathbf k}\equiv\omega_a\boldsymbol A^a_{\mathbf k}$，则

$$
\begin{aligned} \bar A_k&\equiv-i\langle u^{\rm Bloch}_{\mathbf k}|\bar\partial_ku^{\rm Bloch}_{\mathbf k}\rangle\\ &=-i\int d^2\mathbf r\;N_{\mathbf k}u^{{\rm holo}*}_k(\mathbf r)\,\bar\partial_k\!\left[N_{\mathbf k}u^{\rm holo}_k(\mathbf r)\right]\\ &=-i\left(N_{\mathbf k}^{-1}\bar\partial_kN_{\mathbf k}\right)\int d^2\mathbf r\;N_{\mathbf k}^2\,u^{{\rm holo}*}_k(\mathbf r)\,u^{\rm holo}_k(\mathbf r)\\ &=-i\,\bar\partial_k\log N_{\mathbf k}. \end{aligned}
$$

Berry 曲率

$$
\Omega_{\mathbf k}=-i\left(\partial_k\bar A_{\mathbf k}-\bar\partial_kA_{\mathbf k}\right) \quad\Longrightarrow\quad \boxed{\ \Omega_{\mathbf k}=-2\,\partial_k\bar\partial_k\ln N_{\mathbf k}\ }
$$

把 $N_{\mathbf k}$ 中的 Gauss 部分分出来：

> **【Berry 曲率 = 常数 + 涨落】**
> 
> $$N_{\mathbf k}=e^{-\frac{\mathcal C}{4}|\mathbf k|^2}\,\tilde N_{\mathbf k},\qquad \Omega_{\mathbf k}=\mathcal C+\tilde\Omega_{\mathbf k},\qquad \tilde\Omega_{\mathbf k}=-2\,\partial_k\bar\partial_k\ln\tilde N_{\mathbf k}.$$
>

## 6.2　Flattening B.C. by Redefining Normalization

![图 4](/posts/fractional-chern-insulator-slides/fig_4.png)

论文脚注 \[64\] 的意思是：这等价于把波函数 $L^2$ 范数的定义改成随 $\mathbf k$ 变化， $\langle\cdot|\cdot\rangle'_{L^2}=\tilde N_{\mathbf k}^2\langle\cdot|\cdot\rangle_{L^2}$； 按修改后的 $L^2$ 范数归一的波函数 $u_{\mathbf k}(\mathbf r)$ 属于新的 Hilbert 空间 $\tilde{\mathcal H}$。

![图 5](/posts/fractional-chern-insulator-slides/fig_5.png)

**涡旋性**（vortexability）与迹条件、$k$-全纯性三者相互等价。

<strong>Isotropic case：Trace condition $\Longleftrightarrow$ Vortexability.</strong>定义

$$
{}|u_{\mathbf ka}\rangle:=e^{-i\mathbf k\cdot\mathbf r}|\psi_{\mathbf ka}\rangle,\qquad \mathcal Q:=1-\mathcal P=1-\sum_{\mathbf ka}|\psi_{\mathbf ka}\rangle\langle\psi_{\mathbf ka}| .
$$

由

$$
-i\nabla_{\mathbf k}|\psi^a_{\mathbf k}\rangle=\hat{\mathbf r}\,|\psi^a_{\mathbf k}\rangle+e^{i\mathbf k\mathbf r}\left(-i\nabla_{\mathbf k}\right)|u^a_{\mathbf k}\rangle
$$

并用 $\mathcal Q$ 作用，得

$$
\mathcal Q\mathbf r\,|\psi^a_{\mathbf k}\rangle=\mathcal Q\,ie^{i\mathbf k\cdot\mathbf r}\nabla_{\mathbf k}|u^a_{\mathbf k}\rangle .
$$

因为 $\langle\psi_{\mathbf k'}|e^{i\mathbf k\cdot\mathbf r}\nabla_{\mathbf k}|u_{\mathbf k}\rangle$ vanishes for $\mathbf k\neq\mathbf k'$，

$$
\mathcal Q\,e^{i\mathbf k\cdot\mathbf r}\nabla_{\mathbf k}|u_{\mathbf k}\rangle=e^{i\mathbf k\cdot\mathbf r}Q(\mathbf k)\nabla_{\mathbf k}|u_{\mathbf k}\rangle .
$$

取复坐标 $z$，于是

$$
\mathcal Qz\,|\psi_{\mathbf ka}\rangle=0\quad\Longleftrightarrow\quad Q(\mathbf k)\,\bar\partial_k|u_{\mathbf ka}\rangle=0,
$$

> **【迹条件的偏离 = 涡旋性的偏离】**
> 
> $$\int d^2\mathbf k\,\big(\operatorname{tr}g_{\rm FS}(\mathbf k)-\mathcal F(\mathbf k)\big)=\sum_a\int d^2\mathbf k\,\big\|Q(\mathbf k)\,\bar\partial_ku^a_{\mathbf k}\big\|^2 .$$
>

*参考*：P. J. Ledwith, A. Vishwanath and D. E. Parker, *Vortexability: A Unifying Criterion for Ideal Fractional Chern Insulators*.

![图 6](/posts/fractional-chern-insulator-slides/fig_6.png)

Vortex attachment：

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

这正是 unit cell embedding d.o.f.： $\mathbf r'(\mathbf r+\mathbf a)=\mathbf r'(\mathbf r)+\mathbf a$。与之对应（$\Updownarrow$），

> **【推广的迹条件】**
> 
> $$T=\left[\min_{\mathbf r'(\mathbf r)}\int\operatorname{tr}g'_{\rm FS}\,d^2\mathbf k\right]-2\pi C\ \ge\ 0 .$$
>

## 7　B.C. Flattening Procedure

*参考*：D. Varjas, A. Abouelkomsan, K. Yang and E. J. Bergholtz, *Topological lattice models with constant Berry curvature*.

![图 7](/posts/fractional-chern-insulator-slides/fig_7.png)

按箭头方向循环迭代（Iterate）。

## 8　Flattening Other Parameters

*参考*：同上（Varjas, Abouelkomsan, Yang and Bergholtz）。

> **【Ideal topological flatband】**
> 
> $$2g_{\mu\nu}(\mathbf k)=\omega_{\mu\nu}\,|\mathcal F(\mathbf k)|,$$
>
> $\omega$ is a constant, unit determinant positive definite matrix.
>

$\Downarrow$ **Quantify**：the standard deviation of

$$
\omega(\mathbf k)_{\mu\nu}=2g(\mathbf k)_{\mu\nu}/|\mathcal F(\mathbf k)|
$$

over the BZ. $\Rightarrow$ **Flattening Interation…**

## 参考文献

1. S. A. Parameswaran, R. Roy, S. L. Sondhi. *Fractional Chern insulators and the $W_\infty$ algebra* (2012).

2. R. Roy. *Band geometry of fractional topological insulators* (2014).

3. S. H. Simon, M. S. Rudner. *Contrasting lattice geometry dependent versus independent quantities: Ramifications for Berry curvature, energy gaps, and dynamics*.

4. J. Wang, J. Cano, A. J. Millis, Z. Liu, B. Yang. *Exact Landau Level Description of Geometry and Interaction in a Flatband*.

5. J. Wang, S. Klevtsov, Z. Liu. *Origin of Model Fractional Chern Insulators in All Topological Ideal Flatbands: Explicit Color-entangled Wavefunction and Exact Density Algebra*.

6. P. J. Ledwith, A. Vishwanath, D. E. Parker. *Vortexability: A Unifying Criterion for Ideal Fractional Chern Insulators*.

7. D. Varjas, A. Abouelkomsan, K. Yang, E. J. Bergholtz. *Topological lattice models with constant Berry curvature*.
