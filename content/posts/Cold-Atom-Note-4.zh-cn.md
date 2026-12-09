---
title: "🤗冷原子物理Note(4)｜光晶格与拓扑绝缘体"
date: 2021-12-07T11:38:39+08:00
draft: false
math: true
tags: ["Cold Atoms", "AMO Physics", "Condensed Matter", "Handwritten Notes"]
categories: ["Physics Notes"]
---

继续续续续翟荟老师的**冷原子物理**笔记。本次更新为笔记的第四部分：光晶格与拓扑绝缘体。

<!--more-->

光晶格是冷原子物理实验重要的一部分，具体而言是依靠空间周期分布的电磁场。实现类似真实固体中的晶格势场的模拟，并一定程度上实现并验证凝聚态理论中的一些模型。

本章内容主要包括：能带论的快速回顾，近自由电子近似和紧束缚近似的回顾，Honeycomb Lattice能带结构、对称性以及能带拓扑性质的具体分析，以及光晶格实验实现的理论基础。

虽然高研院很催眠，但还是靠着咖啡撑过去了，笔记还算完整（？），也没有睡太久吧（？）

前三part内容放在这里～

有兴趣交流的朋友或者**有兴趣ddw的dl**请不吝赐教！！！

临近期末很难码一些well formatted note，请各位读者dl们见谅～**有时间的话会更的，会更的（TAT）**

[冷原子物理Note(1)｜单原子光谱 & 二体问题]({{< relref "/posts/Cold-Atom-Note-1.md" >}})

[冷原子物理Note(2)｜相互作用玻色子体系]({{< relref "/posts/Cold-Atom-Note-2.md" >}})

[冷原子物理Note(3)｜相互作用费米子体系]({{< relref "/posts/Cold-Atom-Note-3.md" >}})

**手写原稿 PDF：**[coldatom_04_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/coldatom_04/coldatom_04_handwritten.pdf)

**LaTeX 排版 PDF：**[coldatom_04_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/coldatom_04/coldatom_04_latex.pdf)

> 原文发表于知乎：<https://zhuanlan.zhihu.com/p/442180621>

---

## 1　能级排斥与能带

<strong></strong>能级排斥<strong>（level repulsion）.</strong>

$$
\begin{pmatrix}\varepsilon&\Delta\\ \Delta&-\varepsilon\end{pmatrix}\ \longrightarrow\ \begin{pmatrix}+\sqrt{\varepsilon^2+\Delta^2}&\\ &-\sqrt{\varepsilon^2+\Delta^2}\end{pmatrix}
$$

**态密度（DoS）.** 自由粒子（free particle）：所有能量均有态；晶格（lattice）：出现**能隙**（band gap），能隙中没有态。

![图 1](/posts/cold-atom-note-4/fig_1.png)

**绝缘体的分类.**

$$
\text{Insulator}\begin{cases}
\text{Band Insulator：band gap}\ \begin{cases}\text{topological}\\ \text{topological trivial}\end{cases}\ \text{（根据满带的拓扑性质）}\\[12pt]
\text{Mott Insulator：interaction between particles}\ \to\ \text{topological?（open research）}
\end{cases}
$$

绝缘体与统计无关，仅关心 charge excitation。

## 2　Wannier 函数

Bloch 波函数 $|\psi^{(0)}\rangle$ 是扩展的（extended）。We need a localized set for better approximation——更适合表达相互作用。

$$
\psi^m_k(x)=\frac1{\sqrt L}\sum_n u^m_n(k)\,e^{i(k+2nk_0)x} .
$$

固定能带指标 $m$，定义 **Wannier 函数**（Wannier function）

$$
w_m(x-x_i)=\frac1{\sqrt L}\sum_{k\in\text{1BZ}}e^{-ikx_i}\,\psi^m_k(x) .
$$

它仅是 Bloch 波函数的 Fourier 变换，故仍正交，是一组平移的正交完备基。

![图 2](/posts/cold-atom-note-4/fig_2.png)

Wannier 函数的对称性与原子轨道相近。

取**最大局域化**（maximally localized）的 Wannier 函数，从而 $J^m_{ij}$ 指数衰减（exponentially decay）：

$$
J^m_{ij}=-\int dx\,w_m(x-x_i)\Big(-\frac{\hbar^2\nabla^2}{2m}+V(x)\Big)w_m(x-x_j) .
$$

$$
\hat H=-J\sum\hat c_i^\dagger\hat c_j\ \longrightarrow\ H=\sum_k(-2J\cos k)\,\hat c_k^\dagger\hat c_k\qquad\Rightarrow\qquad\text{band width }4J .
$$

## 3　蜂窝晶格（2021-11-24）

![图 3](/posts/cold-atom-note-4/fig_3.png)

**蜂窝晶格**（honeycomb lattice）：选择 Wannier 函数使其 maximally localized $\to$ **紧束缚极限**（tight binding limit），

$$
\hat H=-J\sum_{\langle i,j\rangle}\hat c_i^\dagger\hat c_j\qquad\text{（仅考虑最近邻跃迁）}.
$$

一个 unit cell 含 2 个原子（2 sites），从而有 discrete translation symmetry：

$$
\vec a_1=(0,\sqrt3)\,a,\qquad \vec a_2=\Big(\tfrac32,-\tfrac{\sqrt3}2\Big)a,
$$

$$
\vec a_3=\Big(-\tfrac32,-\tfrac{\sqrt3}2\Big)a .
$$

对 square lattice，1 unit cell 只有 1 site。

**倒格矢**（reciprocal lattice vector） 满足 $\vec b_i\cdot\vec a_j=2\pi\delta_{ij}$，$i,j\in\{1,2\}$：

$$
\vec b_1=\frac{2\pi}a\Big(\frac13,\frac1{\sqrt3}\Big),\qquad \vec b_2=\frac{2\pi}a\Big(\frac23,0\Big).
$$

此处 $\vec b_1,\vec b_2$ 与（1 维时的）$2k_0$ 作用相同。从 $\vec b_1,\vec b_2$ 构造 2D 1BZ。

![图 4](/posts/cold-atom-note-4/fig_4.png)

$$
K=\frac{2\pi}a\Big(0,\frac2{3\sqrt3}\Big),\qquad K'=\frac{2\pi}a\Big(0,-\frac2{3\sqrt3}\Big).
$$

三个 $K$ 等效，三个 $K'$ 等效。

## 4　紧束缚模型

形式上 $\hat H=-J\sum_{\langle i,j\rangle}\hat c_i^\dagger\hat c_j$，每个 $A$ 与 3 个 $B$ 相连。现在作 Fourier 变换。但现在单个 site 不具有 discrete translation symmetry；要引入准动量 $k$ 的量子数，必须引入 $A$、$B$ **子格**（sublattice）。从而

$$
\hat H=\sum_k\begin{pmatrix}\hat c_{Ak}^\dagger&\hat c_{Bk}^\dagger\end{pmatrix}\mathcal H(k)\begin{pmatrix}\hat c_{Ak}\\ \hat c_{Bk}\end{pmatrix},\qquad
\mathcal H(\vec k)=-J\begin{pmatrix}0&1+e^{i\vec k\cdot\vec a_3}+e^{-i\vec k\cdot\vec a_2}\\ 1+e^{-i\vec k\cdot\vec a_3}+e^{i\vec k\cdot\vec a_2}&0\end{pmatrix}.
$$

右上角三项分别对应 $A$ 的三个 $B$ 近邻：同一 cell 中的 $B$、平移 $-\vec a_3$ 的 cell 中的 $B$、平移 $\vec a_2$ 的 cell 中的 $B$；左下角为 h.c.

![图 5](/posts/cold-atom-note-4/fig_5.png)

用 Pauli 矩阵展开：

$$
\mathcal H(\vec k)=B_0(\vec k)\,\mathbb I+\vec B(\vec k)\cdot\vec\sigma.
$$

相当于磁场加在自旋上，看成自旋（pseudo spin），有 2 个本征态。对应本征能量

$$
\varepsilon(\vec k)=B_0(\vec k)\pm|\vec B(\vec k)|\quad\Rightarrow\quad\text{2 bands},\qquad \hat B(\vec k)=\frac{\vec B(\vec k)}{|\vec B(\vec k)|}.
$$

取右上角元素的实部、虚部（$\mathcal H_{12}=B_x-iB_y$）：

$$
B_x(\vec k)=-J\big[1+\cos(\vec k\cdot\vec a_3)+\cos(\vec k\cdot\vec a_2)\big],\qquad B_y(\vec k)=J\big[\sin(\vec k\cdot\vec a_3)-\sin(\vec k\cdot\vec a_2)\big].
$$

可以具体计算：

$$
\begin{aligned}
B_x(\vec k)&=-J\Big[1+\cos\Big(\tfrac32k_x+\tfrac{\sqrt3}2k_y\Big)+\cos\Big(\tfrac32k_x-\tfrac{\sqrt3}2k_y\Big)\Big],\\
B_y(\vec k)&=J\Big[\sin\Big(-\tfrac32k_x-\tfrac{\sqrt3}2k_y\Big)-\sin\Big(\tfrac32k_x-\tfrac{\sqrt3}2k_y\Big)\Big].
\end{aligned}
$$

对于 $\vec K$ 点，$B_x(\vec K)=0$，$B_y(\vec K)=0$；对 $\vec K'$ 同理。从而能带在 $\vec K$、$\vec K'$ 无 gap。

在 **Dirac 点**（Dirac point） 附近 $\to$ 线性色散。 若 FS 在此，既非 insulator，也非一般金属。此时加 BCS 相互作用也不会 SC：因为 BCS 要求 FS 有有限态，而此处 FS 处 DoS 为 0。

![图 6](/posts/cold-atom-note-4/fig_6.png)

**问题.** 因为条件恰好满足，所以有 **Dirac 半金属**（Dirac semi-metal）？Stability?

## 5　微扰与拓扑

Perturb the system：

$$
\mathcal H(\vec k)=-J\begin{pmatrix}\Lambda&1+\lambda_1e^{i\vec k\cdot\vec a_3}+\lambda_2e^{-i\vec k\cdot\vec a_2}+\cdots\\ 1+\lambda_1^*e^{-i\vec k\cdot\vec a_3}+\lambda_2^*e^{i\vec k\cdot\vec a_2}+\cdots&\Lambda\end{pmatrix},
$$

其中 $\Lambda$：次近邻；$\lambda$：hopping intensity；$\cdots$：次次近邻。 $\Rightarrow$ A more general Bloch Hamiltonian

$$
\mathcal H(\vec k)=B_0(\vec k)\,\mathbb I+\vec B(\vec k)\cdot\vec\sigma,\qquad \varepsilon(\vec k)=B_0(\vec k)\pm|\vec B(\vec k)| .
$$

找 Dirac 点：解 $|\vec B(\vec k)|=0$。若 $B_z=0$，

$$
\begin{cases}B_x(k_x,k_y)=0\\ B_y(k_x,k_y)=0\end{cases}\qquad\text{2 eqns, 2 variables}\ \Rightarrow\ \text{一般总有解。}
$$

但加入 $B_z$ $\Rightarrow$ insulator。

有 $B_z$，还要保持 semimetal？$\Rightarrow$ 引入 $k_z$ $\Rightarrow$ **Weyl 半金属**（Weyl semi-metal）：3 eqns, 3 variables（但要保证 2 sites per unit cell）。

**Topological 区别（2D，$B_z=0$）.** General $\mathcal H(k)$ 仅导致 $K$、$K'$ Dirac 点移动；但当 $K=K'$ 时，才会变为绝缘体 $\cong$ **涡旋–反涡旋湮灭**（vortex–antivortex annihilation）。

**Why can we regard Dirac points as vortex?** $B_z=0\ \to$ 赝自旋仅在球面的赤道上分布。

![图 7](/posts/cold-atom-note-4/fig_7.png)

（Vortex：在实空间；这里是动量空间的类比。）

$$
{}|\vec B(\vec k)|=0\ \begin{cases}\text{能量：gapless point}\\ \text{Topology：连续性破坏}\ \to\ \text{change topological \#}\end{cases}
$$

此时 $\hat B(\vec k)=\vec B(\vec k)/|\vec B(\vec k)|$ 不良定。 $K$、$K'$ 的 winding \# 相反。$K=K'$ annihilate $\Rightarrow$ 此时才可以是 insulator。

有 $B_z$ $\Rightarrow$ $\pi_1(S^2)\cong$ trivial。Weyl 半金属：$\pi_2(S^2)=\mathbb Z$（Chern \#），$S^2\to S^2$ 映射。

## 6　$B_z=0$ 的来源：Dirac 点的对称性保护

<strong>(1) </strong>空间反演对称<strong>（inversion symmetry, IS）.</strong> $A\leftrightarrow B$，$\vec k\to-\vec k$，Hamiltonian 不变：

$$
\begin{pmatrix}c_A\\ c_B\end{pmatrix}\to\begin{pmatrix}c_B\\ c_A\end{pmatrix}=\sigma_x\begin{pmatrix}c_A\\ c_B\end{pmatrix}\quad\Rightarrow\quad \sigma_x\,\mathcal H(-\vec k)\,\sigma_x=\mathcal H(\vec k).
$$

$$
\mathcal H(\vec k)=\vec B(\vec k)\cdot\vec\sigma=B_x(\vec k)\sigma_x+B_y(\vec k)\sigma_y+B_z(\vec k)\sigma_z,\qquad
\sigma_x(\sigma_x,\sigma_y,\sigma_z)\sigma_x=(\sigma_x,-\sigma_y,-\sigma_z),
$$

$$
B_x(-\vec k)=B_x(\vec k)\ \text{（偶）},\qquad B_y(-\vec k)=-B_y(\vec k)\ \text{（奇）},\qquad \boxed{B_z(-\vec k)=-B_z(\vec k)}\ \text{（奇）}.
$$

<strong>(2) </strong>时间反演对称<strong>（time-reversal symmetry, TRS）.</strong> $\vec k\to-\vec k$，$i\to-i$（$\vec S\to-\vec S$）：

$$
\mathcal T\mathcal H(-\vec k)\mathcal T^{-1}=\mathcal H(\vec k),\qquad \mathcal T\sigma_x\mathcal T^{-1}=\sigma_x,\quad \mathcal T\sigma_y\mathcal T^{-1}=-\sigma_y\ \text{（有 }i\text{）},\quad \mathcal T\sigma_z\mathcal T^{-1}=\sigma_z .
$$

从而

$$
B_x(-\vec k)=B_x(\vec k),\qquad B_y(-\vec k)=-B_y(\vec k),\qquad \boxed{B_z(-\vec k)=B_z(\vec k)} .
$$

$B_x$、$B_y$ 的结论与 IS 一致；$B_z$ 的结论相反。

> **【Dirac 点的对称性保护】**
> 
> $$\text{TRS}+\text{IS}\ \Rightarrow\ B_z=0 .$$
>
> 换言之，破坏 Dirac 点 $\Leftrightarrow$ 破坏任一对称性。Weyl 半金属不需要 symmetry protection（Weyl point）。
>

## 7　Haldane 模型的简便判据

对于 **Haldane 模型**（Haldane model），除了求 Chern number，还有简便算法：

$$
B_z(K)\,B_z(K')\ \begin{cases}=0 & \text{临界}\\ >0 & \text{trivial}\\ <0 & \text{有可能 topological}\end{cases}
$$

临界：$B_z(K)=0$ 或 $B_z(K')=0$。

![图 8](/posts/cold-atom-note-4/fig_8.png)

## 8　拓扑回顾（2021-11-29，Review on Topology）

<strong></strong>同伦群<strong>（homotopy group）.</strong> 原像 $\to M$，按连续变换分类 $\to$ Gp：

$$
S^1\to M\ \Rightarrow\ \text{Gp}\cong\pi_1(M),\qquad S^2\to M\ \Rightarrow\ \text{Gp}\cong\pi_2(M).
$$

e.g. $\pi_1(S^1)\cong\mathbb Z$，$\pi_1(S^2)\cong I$（平凡），$\pi_2(S^2)\cong\mathbb Z$。

<strong></strong>拓扑激发<strong>（topological excitation）（多体体系，real space）.</strong> Order parameter 在实空间的构形，也是一个 map：Real Space $\to$ Order parameter。e.g. BEC，spin。

分类：<strong>(1) </strong>拓扑缺陷<strong>（topological defect）</strong>：边界 $\to$ Order Parameter。关心区域 $\Omega$，边界 $\partial\Omega$ 到 order parameter 的映射。

- e.g. 1：2D，$\partial\Omega$ 为 1D。1D boundary $\to$ order parameter，使用 $\pi_1$：$\pi_1(S^1)\cong\mathbb Z$（order parameter 空间为 $S^1$，e.g. 赤道面），对应 vortex。

![图 9](/posts/cold-atom-note-4/fig_9.png)

- e.g. 2：3D $\to$ 2D boundary，看 $\pi_2(S^2)\cong\mathbb Z$（order parameter 空间为 $S^2$，e.g. Bloch 球）$\to$ 定义一个“monopole”。

**Singularity**：where the map’s not well-defined。对应的有 **non-singular**：从而用区域 $\Omega$ 本身作为原像，要求无边界（因为想用 homotopy group，而 $S^1$、$S^2$ 无边界）：**compactified** $\Omega\to$ order parameter。 e.g. $\mathbb R^2\to$ 将 $\infty$ 点捏成一点 $\to$ compactified $\mathbb R^2$（“球极映射”），从而可定义 $\pi_2(M)$。$\pi_2(S^2)\to$ **斯格明子**（skyrmion）。

## 9　拓扑能带结构

Momentum space（1BZ）$\to$ Bloch w.f.：考查 $U(1)$ phase 以外的 w.f. 结构，与 real space $\to$ order parameter 定义的 topological excitation 类比。

**Topological Defect**：$\partial\Omega\to$ Bloch w.f.；**Topological Insulator**：1BZ $\to$ Bloch w.f.（1BZ 自动 compactified）。

2D；$\pi_1(S^1)=\mathbb Z$（TRS+IS $\Rightarrow B_z=0$，$\vec B$ 在赤道上）；winding \# 因为有 singularity，从而有 $\mathbb Z$；此 singularity $\Rightarrow$ degeneracy（when $|\vec B|=0$）：Dirac semimetal；$\pi_2(S^2)=\mathbb Z$（忽略 $T^2$ 与 $S^2$ 的区别）：Chern insulator。

3D；Weyl semimetal：$\pi_2(S^2)=\mathbb Z$。

## 10　蜂窝晶格 $\to$ 绝缘体：破坏对称性

现在来研究 insulator：honeycomb lattice $\to$ insulator，需要**破坏对称性**。

![图 10](/posts/cold-atom-note-4/fig_10.png)

$\vec a_1=(0,\sqrt3)a$，$\vec a_2=(\tfrac32,-\tfrac{\sqrt3}2)a$，$\vec a_3=(-\tfrac32,-\tfrac{\sqrt3}2)a$。

$$
H=-J\sum_{\langle i,j\rangle}\hat c_i^\dagger\hat c_j\ \to
$$

$$
H=\sum_k\begin{pmatrix}c_{Ak}^\dagger&c_{Bk}^\dagger\end{pmatrix}\begin{pmatrix}0&1+e^{i\vec k\cdot\vec a_3}+e^{-i\vec k\cdot\vec a_2}\\ 1+e^{-i\vec k\cdot\vec a_3}+e^{i\vec k\cdot\vec a_2}&0\end{pmatrix}\begin{pmatrix}c_{Ak}\\ c_{Bk}\end{pmatrix},
$$

$$
\hat{\mathcal H}(\vec k)=\epsilon(\vec k)\,\mathbb I+\vec B(\vec k)\cdot\vec\sigma.
$$

**破坏对称性.**

**(1) 破坏 IS.** 令 $A$、$B$ 的 $\epsilon$ 不一样，相当于加入 $B_z=m$（constant $\sigma_z$）：

$$
\begin{pmatrix}m&1+e^{i\vec k\cdot\vec a_3}+e^{-i\vec k\cdot\vec a_2}\\ 1+e^{-i\vec k\cdot\vec a_3}+e^{i\vec k\cdot\vec a_2}&-m\end{pmatrix}.
$$

能否实现 TI？不能，要求走遍 1BZ。

**(2) 破坏 TRS（Haldane, 1988）.** 考虑次近邻跃迁，在 hopping 中加入 phase，但不破坏 IS。

![图 11](/posts/cold-atom-note-4/fig_11.png)

从而次近邻跃迁给出

$$
\Delta\hat{\mathcal H}(\vec k)=\begin{pmatrix}2J_2\sum_\alpha\cos(\vec k\cdot\vec a_\alpha+\phi_A)&0\\ 0&2J_2\sum_\alpha\cos(\vec k\cdot\vec a_\alpha+\phi_B)\end{pmatrix}.
$$

## 11　如何在实验上实现 Haldane 模型（2021-12-01）

N.N. hopping $\Rightarrow$ 稳定的 Dirac 点（被 IS、TRS 保护）。

1.  破坏 IS，保持 TRS（$A$、$B$ 能量不同）；

2.  破坏 TRS（Haldane）：引入次近邻跃迁（保持 IS）。

![图 12](/posts/cold-atom-note-4/fig_12.png)

如何在实验上实现 Haldane 模型？**Dynamic lattice** $\Rightarrow$ n.n.n. hopping。

**例 1** 1D lattice

$$
\mathcal H=\frac{p_x^2}{2m}+V\cos^2\!\big(k(x+f(t))\big).
$$

换到随动坐标系：$t'=t$，$x'=x+f(t)$，$\dfrac{\partial}{\partial x}=\dfrac{\partial}{\partial x'}$，于是 $\dfrac{p_x^2}{2m}\to\dfrac{p_{x'}^2}{2m}$，$V\cos^2(k(x+f))\to V\cos^2(kx')$。 由于变换含时，还将影响 TDSE：$i\hbar\partial_t\psi=H\psi$，而

$$
i\hbar\frac{\partial}{\partial t}=i\hbar\frac{\partial}{\partial t'}+\underbrace{i\hbar\frac{\partial}{\partial x'}}_{-p_x}\underbrace{\frac{\partial x'}{\partial t}}_{f'(t)} .
$$

从而

$$
i\hbar\frac{\partial}{\partial t'}\psi(x',t')=\big[H+p_xf'(t)\big]\psi(x',t')=H'\psi(x',t'),
$$

$$
H'=\frac1{2m}\big(\underbrace{-i\hbar\partial_{x'}+mf'(t)}_{p_x-A_x}\big)^2+V\cos^2(kx') .
$$

从而运动 $f(t)$ 的晶格，等价于在一个电磁场中的运动，此时等效电场

$$
E_x=-\frac{\partial A_x}{\partial t}=mf''(t).
$$

- 若 $f(t)=vt$（匀速运动），从而 $E=0$，没有可观测的物理效应；

- 若 $f(t)=\frac12at^2$（匀加速），从而 $E=ma$。

若 $f(t)=b\sin\omega t$，则晶格在振动（光晶格由振动的反射镜产生）：

![图 13](/posts/cold-atom-note-4/fig_13.png)

$$
A_x=-mb\omega\cos\omega t,\qquad E_x=mf''(t)=-mb\omega^2\sin\omega t .
$$

**例 2** Vibrating honeycomb lattice

$$
\hat H=\frac{\vec p^{\,2}}{2m}+V\big(x+b\sin\omega t,\ y+b\sin(\omega t+\phi)\big)\ \xrightarrow{\text{换到随动坐标系}}\ \frac{(\vec p-\vec A(t))^2}{2m}+V(x,y).
$$

等效于加入电场，此时 $\phi$ 的意义是光的偏振：

$$
A_x=-m\omega b\cos\omega t,\quad A_y=-m\omega b\cos(\omega t+\phi);
$$

$$
\phi=0\ \text{linearly polarized},\quad \phi=\pi/2\ \text{circularly polarized}.
$$

**Tight binding approximation.** $H=-J\sum_{\langle i,j\rangle}\hat c_i^\dagger\hat c_j$：取最低能带 & most localized Wannier function。 电磁场在 TB approx. 中的作用（**Peierls 替换**（Peierls substitution））：

$$
H=\frac{(\vec p-\vec A(t))^2}{2m}+V(x,y)\ \Longrightarrow\ H_{\text{TB}}=-J\sum_{\langle i,j\rangle}e^{i\vec A(t)\cdot\vec r_{ij}}\,\hat c_i^\dagger\hat c_j .
$$

要求电场很弱，不造成 band 间跃迁。

## 12　Floquet 问题的一般处理办法

$H(t)=H(t+T)$：discrete time translation symmetry。

$$
i\hbar\frac{\partial}{\partial t}\psi=H(t)\psi\ \Rightarrow\ |\psi(t)\rangle=U(t)|\psi(0)\rangle,\qquad U(t)=\hat T\exp\Big(-\frac i\hbar\int_0^tdt'\,H(t')\Big)\ \text{（编时算符）}.
$$

找一个 time-independent Hamiltonian $\cong$ **Floquet 哈密顿量**（Floquet Hamiltonian）：

$$
\hat U(T)=\hat T\exp\Big(-\frac i\hbar\int_0^Tdt'\,H(t')\Big)\equiv e^{-iH_{\text{eff}}T/\hbar} .
$$

仅在 $nT$ 时刻观测；为了不 lose much info，要求 $\omega\gg$ typical energy。 对于能带，$\omega\gg J$（hopping integral）。

更一般的 $H(t)$，按照 $n\omega$ 进行展开：$H(t)=\sum_nH_ne^{in\omega t}$，从而

$$
H_{\text{eff}}=H_0+\sum_n\frac{[H_n,H_{-n}]}{n\hbar\omega}+\cdots ,
$$

第二项为二阶微扰（2nd order perturbation），“$\cdots$”为更高阶的微扰过程。

**RWA.** $\dfrac{H_nH_{-n}}{n\hbar\omega}$：吸收 $n$ 个 photon 再放出；$\dfrac{H_{-n}H_n}{-n\hbar\omega}$：相反。

## 13　用 Floquet 实现 Haldane 模型的次近邻跃迁

此时 $H_{\text{eff}}$ 可以实现 Haldane 模型的 n.n.n. hopping。 其他限制？TRS $\times$，IS $\checkmark$ $\to$ 驱动方式：**circular polarized**，打开 Dirac 点。

![图 14](/posts/cold-atom-note-4/fig_14.png)

> **【实现条件】**
> 
> $$\underbrace{J}_{\text{band width}}\ \ll\ \omega\ \ll\ \underbrace{E_g}_{\text{gap}}$$
>
> 一般材料难，但光晶格可控。对 graphene，可能有 phonon 等其他激发。
>

HW：7.1，7.2，7.5，7.6。

## 参考文献

1.  翟荟. 冷原子物理（课程）. 清华大学高等研究院, 2021 年秋季学期.

2.  Hui Zhai. *Ultracold Atomic Physics*. Cambridge University Press, 2021.
