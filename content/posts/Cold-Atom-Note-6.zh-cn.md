---
title: "🫣冷原子物理Note(6)｜Fermi-Hubbard Model, Thermalization & Entanglement"
date: 2021-12-15T21:32:50+08:00
draft: false
math: true
tags: ["Cold Atoms", "AMO Physics", "Condensed Matter", "Handwritten Notes"]
categories: ["Physics Notes"]
---

寄，继续续续续更新**Zhai Hui**的**冷原子物理**课程笔记。本次更新为笔记的第六部分：Hubbard模型中的Fermi-Hubbard Model，以及一些关于热化和纠缠的讨论。

<!--more-->

Fermi-Hubbard Model (FHB)的on-site repulsion U, hopping intensity J与Bose-Hubbard Model (BHM)类似，不过得考虑费米子的spin，以及Pauli Principle，这会导致on-site repulsion的形式的不同，并且我们需要考虑不同spin在外场（e.g. external magnetic field）作用下不同spin的chemical potential $\mu$ 的不同，这也会给出丰富的exotic quantum phase，例如Mott Insulator (MI)态、Pairing (SF)态、Antiferromagnetic spin order (AFM)等

本章内容主要包括：FHM哈密顿量、Particle-Hole Transformation如何将repulsive & attractive U的phase diagram相联系、Bipartite Lattice对 PH Transformation的完善，FHM的部分phase diagram及其剩余部分的challenge、thermalization中的ETH、phenomena beyond ETH (e.g. Exact integrable system & Many-Body Localization)以及Entanglement Entropy在上述系统中体现的Volume/Area Law。

下周期末，正在整理**不断片**的笔记，如果考完没挂就上传（

前五part内容放在这里～

有兴趣交流的朋友或者**有兴趣ddw的dl**请不吝赐教！！！

[冷原子物理Note(1)｜单原子光谱 & 二体问题]({{< relref "/posts/Cold-Atom-Note-1.md" >}})

[冷原子物理Note(2)｜相互作用玻色子体系]({{< relref "/posts/Cold-Atom-Note-2.md" >}})

[冷原子物理Note(3)｜相互作用费米子体系]({{< relref "/posts/Cold-Atom-Note-3.md" >}})

[冷原子物理Note(4)｜光晶格与拓扑绝缘体]({{< relref "/posts/Cold-Atom-Note-4.md" >}})

[冷原子物理Note(5)｜Bose-Hubbard Model]({{< relref "/posts/Cold-Atom-Note-5.md" >}})

**手写原稿 PDF：**[coldatom_06_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/coldatom_06/coldatom_06_handwritten.pdf)

**LaTeX 排版 PDF：**[coldatom_06_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/coldatom_06/coldatom_06_latex.pdf)

> 原文发表于知乎：<https://zhuanlan.zhihu.com/p/445130194>

---

## 1　Fermi-Hubbard 模型（2021-12-13）

$$
H=-J\sum_{\langle i,j\rangle,\sigma}\hat c_{i\sigma}^\dagger\hat c_{j\sigma}+U\sum_i\hat n_{i\uparrow}\hat n_{i\downarrow},\qquad U>0\ \text{repulsive},\quad U<0\ \text{attractive}.
$$

Fermion 要考虑自旋。

**正则系综（粒子数守恒）.** $N_\sigma=\sum_in_{i\sigma}$ 守恒，$\sigma=\uparrow$ or $\downarrow$。重新组合：

$$
N\equiv N_\uparrow+N_\downarrow,\qquad m\equiv N_\uparrow-N_\downarrow\qquad\text{（}N_s\text{：site \#）}.
$$

$N=N_s$：**半满**（half filling）；$N-N_s=\delta$：对 half-filling 的偏离，即“**掺杂**（doping）”；$m$：spin polarization。

**巨正则系综.** 粒子数 $\to$ 化学势：$\uparrow$、$\downarrow$ 有独立化学势 $\mu_\uparrow$、$\mu_\downarrow$，组合为

$$
\mu=\frac{\mu_\uparrow+\mu_\downarrow}2\ \text{（overall chemical potential）},\qquad h=\frac{\mu_\uparrow-\mu_\downarrow}2\ \text{（Zeeman field，作用于自旋）}.
$$

此时

$$
H=-J\sum_{\langle i,j\rangle,\sigma}\hat c_{i\sigma}^\dagger\hat c_{j\sigma}+U\sum_i\hat n_{i\uparrow}\hat n_{i\downarrow}-\mu\sum_i(\hat n_{i\uparrow}+\hat n_{i\downarrow})-h\sum_i(\hat n_{i\uparrow}-\hat n_{i\downarrow}).
$$

## 1.1　对称性分析

改写 onsite repulsion 项（Fermion \# operator：$\hat n_i=\hat n_i^2$）：

$$
n_{i\uparrow}n_{i\downarrow}=\frac12\big[\underbrace{(n_{i\uparrow}+n_{i\downarrow})}_{n_i}{}^2-(n_{i\uparrow}+n_{i\downarrow})\big].
$$

Identity：

$$
\frac12\hat n_i^2=\hat n_i-\frac23\hat{\vec S}_i^2,\qquad \hat{\vec S}_i=\frac12\hat c_{i\alpha}^\dagger\vec\sigma_{\alpha\beta}\hat c_{i\beta}\ \ \text{（}\vec\sigma\text{：Pauli matrix）},
$$

$$
\begin{aligned}
\hat S_x&=\tfrac12\begin{pmatrix}\hat c_{i\uparrow}^\dagger&\hat c_{i\downarrow}^\dagger\end{pmatrix}\begin{pmatrix}0&1\\1&0\end{pmatrix}\begin{pmatrix}\hat c_{i\uparrow}\\ \hat c_{i\downarrow}\end{pmatrix},&
\hat S_y&=\tfrac12\begin{pmatrix}\hat c_{i\uparrow}^\dagger&\hat c_{i\downarrow}^\dagger\end{pmatrix}\begin{pmatrix}0&-i\\i&0\end{pmatrix}\begin{pmatrix}\hat c_{i\uparrow}\\ \hat c_{i\downarrow}\end{pmatrix},\\
\hat S_z&=\tfrac12\begin{pmatrix}\hat c_{i\uparrow}^\dagger&\hat c_{i\downarrow}^\dagger\end{pmatrix}\begin{pmatrix}1&0\\0&-1\end{pmatrix}\begin{pmatrix}\hat c_{i\uparrow}\\ \hat c_{i\downarrow}\end{pmatrix},&
\hat n&=\begin{pmatrix}\hat c_{i\uparrow}^\dagger&\hat c_{i\downarrow}^\dagger\end{pmatrix}\begin{pmatrix}1&0\\0&1\end{pmatrix}\begin{pmatrix}\hat c_{i\uparrow}\\ \hat c_{i\downarrow}\end{pmatrix}.
\end{aligned}
$$

$\vec S^2$ 项 $\to$ 在 spin rotation 下不变（$SU(2)$ 作用于 $(c_\uparrow,c_\downarrow)^T$）。$n_i$ 在 rotation 下也不变，因为 $\hat n=(\hat c_{i\uparrow}^\dagger\ \hat c_{i\downarrow}^\dagger)\,u^\dagger\,\mathbb I\,u\,(\hat c_{i\uparrow}\ \hat c_{i\downarrow})^T$ 不变。

**Local $SU(2)$ symmetry.** 若对每个 $i$ 作不同的 $SU(2)_i$ 旋转（$i\ne j$ 时不同）$\Rightarrow$ 此时有 hopping term，从而无 local spin rotation symmetry；但有 global spin rotation symmetry：对所有 $i$ 作同一个 $U$。

- Chemical potential term $\to$ local rotation symmetry；

- Zeeman term $\propto(n_{i\uparrow}-n_{i\downarrow})$ $\to$ 仅在绕 $z$ 轴转动下不变。

> **【Summary】**
> 
> $$\begin{cases}h=0\ \to\ SU(2)\ \text{global spin-rotation symmetry}\\ h\ne0\ \to\ U(1)\ \text{global spin-rotation symmetry（along }z\text{-axis）}\end{cases}$$
> 
> $$\overset{\text{equivalent}}{\Longleftrightarrow}\quad \text{canonical ensemble (?)}\ \begin{cases}m=0\\ m\ne0\end{cases}$$
>

## 1.2　粒子–空穴对称性

Another substitution：

$$
n_{i\uparrow}n_{i\downarrow}=\underbrace{\Big(n_{i\uparrow}-\frac12\Big)\Big(n_{i\downarrow}-\frac12\Big)}_{\text{便于 PHS 讨论}}-\frac14+\underbrace{\frac12(n_{i\uparrow}+n_{i\downarrow})}_{\text{可吸收到 }\mu},
$$

$$
H=-J\sum_{\langle i,j\rangle,\sigma}\hat c_{i\sigma}^\dagger\hat c_{j\sigma}+U\sum_i\Big(\hat n_{i\uparrow}-\frac12\Big)\Big(\hat n_{i\downarrow}-\frac12\Big)-\mu\sum_i(\hat n_{i\uparrow}+\hat n_{i\downarrow})-h\sum_i(\hat n_{i\uparrow}-\hat n_{i\downarrow}).
$$

之前讨论 Hamiltonian 的 symmetry：$U^\dagger HU=H$（不变）；现在讨论连接 2 个 $\hat H$ 的 symmetry：$U^\dagger HU=H'$（改变）。

$$
H\psi=E\psi\ \Rightarrow\ U^\dagger HU(U^\dagger\psi)=E(U^\dagger\psi)\ \Rightarrow\ H'\psi'=E\psi' .
$$

已知 $H$ 性质 $\to$ 基本已知 $H'$ 性质：用一个系统 $H$ 信息 $\xrightarrow{\text{infer}}$ 另一系统 $H'$ 信息。

<strong></strong>粒子–空穴变换<strong>（particle-hole symmetry, PHS）.</strong> 仅对 spin $\downarrow$ 对换：

$$
\begin{cases}\hat c_{i\uparrow}\to\hat c_{i\uparrow}\\ \hat c_{i\uparrow}^\dagger\to\hat c_{i\uparrow}^\dagger\end{cases}\qquad \begin{cases}\hat c_{i\downarrow}\to\hat c_{i\downarrow}^\dagger\\ \hat c_{i\downarrow}^\dagger\to\hat c_{i\downarrow}\end{cases}
$$

Thus

1.  $n_{i\downarrow}=\hat c_{i\downarrow}^\dagger\hat c_{i\downarrow}\Rightarrow\hat c_{i\downarrow}\hat c_{i\downarrow}^\dagger=1-\hat c_{i\downarrow}^\dagger\hat c_{i\downarrow}$，即 $n_{i\downarrow}-\frac12\Rightarrow\frac12-n_{i\downarrow}$。此时 $U>0\Rightarrow U<0$，$|U|$ 不变。

2.  $n_{i\uparrow}+n_{i\downarrow}\Rightarrow n_{i\uparrow}-n_{i\downarrow}+1$，$n_{i\uparrow}-n_{i\downarrow}\Rightarrow n_{i\uparrow}+n_{i\downarrow}-1$：

$$
\sum_i(n_{i\uparrow}+n_{i\downarrow}-1)\Rightarrow\sum_i(n_{i\uparrow}-n_{i\downarrow}),\qquad \sum_i(n_{i\uparrow}-n_{i\downarrow})\Rightarrow\sum_i(n_{i\uparrow}+n_{i\downarrow}-1).
$$

doping $\longleftrightarrow$ spin polarization。此时 $\mu$ 与 $h$ 作用对调，对应 canonical ensemble 中 $\delta$ 与 $m$ 对调。

![图 1](/posts/cold-atom-note-6/fig_1.png)

1.  But what about hopping term?

$$
\sum_{\langle i,j\rangle}\hat c_{i\downarrow}^\dagger\hat c_{j\downarrow}\ \Rightarrow\ \sum_{\langle i,j\rangle}\hat c_{i\downarrow}\hat c_{j\downarrow}^\dagger=-\sum_{\langle i,j\rangle}\hat c_{j\downarrow}^\dagger\hat c_{i\downarrow},
$$

相当于 $J$ 反号。

<strong></strong>二分格子<strong>（bipartite lattice）.</strong>

![图 2](/posts/cold-atom-note-6/fig_2.png)

三角晶格不是 bipartite lattice。若考虑 lattice 为 bipartite，则 adjacent 均在另一套子格。

**Modified PH transformation.** $A$ 子格相同，$B_\downarrow$ 子格加 $(-1)$：此时 fermion anticommutation 的 $(-1)$ factor 相消，不影响此前的讨论。此时 $A$、$B$ sublattice 由 $(i_x,i_y)\to i_x+i_y$ 的 parity 决定（$(0,0)$、$(1,1)$ 为 $B$；$(1,0)$、$(0,1)$ 为 $A$）。

$$
\begin{cases}\hat c_{i\downarrow}\to(-1)^{i_x+i_y}\hat c_{i\downarrow}^\dagger\\ \hat c_{i\downarrow}^\dagger\to(-1)^{i_x+i_y}\hat c_{i\downarrow}\end{cases}\ \ (\uparrow\text{ 不变}),\qquad -1=e^{i\pi}\ \Rightarrow\ \hat c_{i\downarrow}\to e^{\pm i\vec Q\cdot\vec R_i}\hat c_{i\downarrow}^\dagger,\quad \vec Q\equiv(\pi,\pi).
$$

**Fourier transform —— momentum space.** $\hat c_{\vec k\downarrow}\Longrightarrow\hat c^\dagger_{-\vec k+\vec Q,\downarrow}$：

$$
\hat c_{\vec k\downarrow}=\sum_ie^{i\vec k\cdot\vec R_i}\hat c_{i\downarrow}\ \Rightarrow\ \sum_ie^{i\vec k\cdot\vec R_i}e^{-i\vec Q\cdot\vec R_i}\hat c_{i\downarrow}^\dagger=\sum_ie^{-i(-\vec k+\vec Q)\cdot\vec R_i}\hat c_{i\downarrow}^\dagger=\hat c^\dagger_{-\vec k+\vec Q,\downarrow}.
$$

This leads to a flip of spectrum：

$$
-2J(\cos k_x+\cos k_y)\,\hat c_{\vec k\downarrow}^\dagger\hat c_{\vec k\downarrow}\ \Rightarrow\ -2J\big[\cos(k_x+\pi)+\cos(k_y+\pi)\big]\,\hat c_{\vec k+\vec Q\downarrow}\hat c_{\vec k+\vec Q\downarrow}^\dagger.
$$

Bipartite lattice $\Rightarrow$ $\hat c_{\vec k\downarrow}\Rightarrow\hat c^\dagger_{-\vec k+\vec Q,\downarrow}$，$\epsilon(\vec k)=-\epsilon(-\vec k+\vec Q)$。

![图 3](/posts/cold-atom-note-6/fig_3.png)

$N_\uparrow=N_\downarrow$，$U<0$，$h=0$：BCS（$U<0$ 一侧沿 $\mu$ 轴、$\delta$ 轴）：

$$
\Delta=\sum_k\langle\hat c_{-k\downarrow}\hat c_{k\uparrow}\rangle\ne0\ \ (\propto e^{i\theta}),\qquad \Delta^*=\sum_k\langle\hat c_{k\uparrow}^\dagger\hat c_{-k\downarrow}^\dagger\rangle\ne0\ \ (\propto e^{-i\theta}).
$$

作 PH transform，对应的 $U>0$ 中的“BCS”为 AF 区域（沿 $h$ 轴、$m$ 轴，见上图）。变换后的 order parameter $\Rightarrow$ 变为 **spin order**：

$$
e^{i\theta}\sum_k\langle\hat c_{k+Q\downarrow}^\dagger\hat c_{k\uparrow}\rangle,\qquad e^{-i\theta}\sum_k\langle\hat c_{k\uparrow}^\dagger\hat c_{k+Q\downarrow}\rangle .
$$

$e^{i\theta}$ 对应 spin rotation $\to$ 绕 $z$ 轴的旋转不变性。

![图 4](/posts/cold-atom-note-6/fig_4.png)

没要求 $N_\uparrow=N_\downarrow$：

- 对于 BCS：doping $\delta$ 可变，但 $N_\uparrow=N_\downarrow$，即 $m=0$；

- $\Downarrow$ 对于 AF：$\delta=0$ 即可，无 $N_\uparrow=N_\downarrow$ 限制。

## 2　AF 不稳定性与 Fermi 面嵌套

$U<0$：BCS instability $\Rightarrow$ $U>0$：AF instability？

- BCS：有 FS，$\vec k_F$ 与 $-\vec k_F$ 处的激发 $\Delta E\to0$；

- AF：momentum transfer $k\to k+Q$，要求对所有 $k$，$k$ 与 $k+Q$ 均在 FS 上。

无穷小 $U$ $\to$ 发生 instability $\to$ 不与 kinetic energy 对抗，本质因为 FS 上激发 gapless。

动能 $-2J(\cos k_x+\cos k_y)$；无相互作用 FS：$-2J(\cos k_x+\cos k_y)=0$ $\to$ $k_x=\pm k_y\pm\pi$（FS）。

![图 5](/posts/cold-atom-note-6/fig_5.png)

> **【Fermi 面嵌套】**
>
> **Fermi 面嵌套**（Fermi surface nesting）：$\exists\,Q$ s.t. $\forall\,k\in\text{FS}$，$k+Q\in\text{FS}$。 FS nesting $\Rightarrow$ $\vec k\to\vec k+\vec Q$ 搬运，energy cost $\to0$，从而有 FS instability。

此时为 $h=0$，即 $\uparrow$、$\downarrow$ FS 一样；更一般的 $h\ne0$，要考虑 FS of $\uparrow$ & $\downarrow$。

Nearest hopping $\Rightarrow$ dispersion $\epsilon(k)=-2J(\cos k_x+\cos k_y)$，可观察出 $\epsilon(k)=-\epsilon(-k+Q)$；actually 这由 PHS 决定。 **同时激发 $k$ & $-k+Q$ 处的 mode $\Rightarrow$ gapless (?)**

一般而言，if $\epsilon(k)=-\epsilon(-k+Q)$，$\forall k$，then under particle-hole transformation as

$$
\underbrace{\sum_k\epsilon(\vec k)\,\hat c_{k}^\dagger\hat c_{k}}_{\text{若已知此信息}}\ \longrightarrow\ \underbrace{\sum_k\epsilon(-k+Q)\,\hat c_{-k+Q}^\dagger\hat c_{-k+Q}}_{\text{可以推出这些信息}},
$$

$$
\text{repulsive }U_0>0\text{ FHM}\ \leftrightarrow\ \text{attractive }-U_0<0\text{ FHM}.
$$

**Sec. 6.1.** Attractive interaction $\Rightarrow$ fermion pairing $\Rightarrow$ Cooper instability。Pairing order：

$$
\Delta=\sum_k\langle\hat c_{-k\downarrow}\hat c_{k\uparrow}\rangle\ne0\quad\text{or}\quad\Delta^*=\sum_k\langle\hat c_{k\uparrow}^\dagger\hat c_{-k\downarrow}^\dagger\rangle\ne0 .
$$

![图 6](/posts/cold-atom-note-6/fig_6.png)

**PH transformation 后的 order parameter.**

$$
\Delta\to\sum_k\langle\hat c_{k+Q\downarrow}^\dagger\hat c_{k\uparrow}\rangle,\qquad \Delta^*\to\sum_k\langle\hat c_{k\uparrow}^\dagger\hat c_{k+Q\downarrow}\rangle,
$$

即 in-plane spin order $S^-$、$S^+$ with momentum $Q$。Spin order with nonzero momentum $\to$ **自旋密度波**（spin density wave, SDW）。$Q=(\pi,\pi)$ $\Rightarrow$ $A$、$B$ sublattice 对应 SDW 相反 $\to$ **antiferromagnetic spin order**。

> **【弱耦合不稳定性】**
>
> 任意小 attractive $U<0$ $\Rightarrow$ pairing order；$\Downarrow$ 任意小 repulsive $U>0$ $\to$ AFM order。

**FS nesting.** 考察一个 particle-hole excitation $\hat c_{k\sigma}^\dagger\hat c_{k+Q\sigma'}$：FS nesting 使其 cause zero-energy，

$$
\begin{cases}\sigma\ne\sigma'\ \to\ \text{spin wave order}\\ \sigma=\sigma'\ \to\ \text{density wave order}\end{cases}
$$

进而仅需 infinitesimal interaction 即可造成 instability。

![图 7](/posts/cold-atom-note-6/fig_7.png)

转变温度 $T_c$ 趋势：

1.  Weak interaction regime：$T_c$ 随 $|U|$ 增大而上升。可理解：interaction $|U|$ 与热激发 $k_BT$ 的竞争。

2.  Strong interaction regime：$T_c$ 随 $|U|$ 增大而减小。此时 hopping term 为微扰。

**例 1** 2-site half filling with repulsive $U>0$

$$
\underbrace{|\uparrow,\uparrow\rangle;\ |\downarrow,\downarrow\rangle;\ |\uparrow,\downarrow\rangle;\ |\downarrow,\uparrow\rangle}_{J=0\text{ 时 4-fold degenerate}};\quad \underbrace{|\uparrow\downarrow,0\rangle,\ |0,\uparrow\downarrow\rangle}_{\text{比前面大 }U>0\text{，为激发态}}
$$

- Charge transfer gapped：$|\uparrow,\downarrow\rangle\Rightarrow|0,\uparrow\downarrow\rangle$，能量 $+U$：Mott insulator state。

- Weak hopping：$|\uparrow,\downarrow\rangle$、$|\downarrow,\uparrow\rangle$ 经 2 阶微扰 $\propto-J^2/U$，能量更低（**超交换**（superexchange）），对应 AFM，故 AFM favored。

$$
\Delta E=\sum\frac{|\langle n'|\Delta H|n\rangle|^2}{E_n-E_{n'}} .
$$

## 2.1　Many-site situation

考虑 superexchange 2nd order perturbation：

$$
H_{\text{eff}}=-\frac{J^2}U\sum_{\langle i,j\rangle,ss'}\big(\hat c_{is}^\dagger\hat c_{js}\hat c_{js'}^\dagger\hat c_{is'}+\text{h.c.}\big).
$$

由

$$
\sum_{ss'}\hat c_{is}^\dagger\hat c_{js'}^\dagger\hat c_{is'}\hat c_{js}=-2\vec S_i\cdot\vec S_j-\frac12n_in_j ,
$$

从而

$$
H_{\text{eff}}=J_{\text{ex}}\sum_{\langle i,j\rangle}\vec S_i\cdot\vec S_j,\qquad J_{\text{ex}}=\frac{4J^2}U>0\quad\text{（因子 4：total possible paths）}.
$$

![图 8](/posts/cold-atom-note-6/fig_8.png)

$J_{\text{ex}}>0\Rightarrow$ AFM favored。$\Delta E\sim J_{\text{ex}}=\dfrac{4J^2}U\approx k_BT_c$，从而 $T_c$ 随 $U$ 增大减小。

**(3) Intermediate $T$ regime.** Mott insulator：$T\lesssim U$；AFM：$U\gg J$。The system is already an insulator but spin order has not been found。

**Attractive interaction.** 有相似的 superexchange；有相似的 intermediate regime：pairing / charge gap has been formed yet orders have not been formed。

![图 9](/posts/cold-atom-note-6/fig_9.png)

## 3　$SO(4)$ 对称性

Total spin operator：

$$
\hat{\vec S}=\frac12\sum_i\begin{pmatrix}\hat c_{i\uparrow}^\dagger&\hat c_{i\downarrow}^\dagger\end{pmatrix}\vec\sigma\begin{pmatrix}\hat c_{i\uparrow}\\ \hat c_{i\downarrow}\end{pmatrix}.
$$

作 PH transformation：

$$
\begin{aligned}
\hat S^x\to\hat L^x&=\frac12\sum_i(-1)^{i_x+i_y}\big(\hat c_{i\uparrow}^\dagger\hat c_{i\downarrow}^\dagger+\hat c_{i\downarrow}\hat c_{i\uparrow}\big),\\
\hat S^y\to\hat L^y&=\frac i2\sum_i(-1)^{i_x+i_y}\big(\hat c_{i\uparrow}^\dagger\hat c_{i\downarrow}^\dagger-\hat c_{i\downarrow}\hat c_{i\uparrow}\big),\\
\hat S^z\to\hat L^z&=\frac12\Big(\sum_i(\hat c_{i\uparrow}^\dagger\hat c_{i\uparrow}+\hat c_{i\downarrow}^\dagger\hat c_{i\downarrow})-N_s\Big).
\end{aligned}
$$

- FHM with $\mu=0$：$[H,\vec L]=0$，$\vec L$ 角动量守恒 $\to$ $SU(2)$ rotation symmetry；

- 之前已证 FHM with $h=0$ 有 $[H,\vec S]=0$，$\vec S$ total spin 守恒 $\to$ $SU(2)$ symmetry。

> **【Combined：$\mu=h=0$】**
>
> $SU(2)\times SU(2)$ symmetry。$S_z+L_z=N_\uparrow-N_s/2$；for given $N_s$，$S_z+L_z=n/2$，$n\in\mathbb Z$：并非所有 representation 都允许
> 
> $$\Rightarrow\ SU(2)\times SU(2)/\mathbb Z_2\sim SO(4)\ \to\ \text{enlarged symmetry at }\mu=h=0 .$$
>

Repulsive FHM，$\mu=0$，$h\ne0$ $\to$ $U(1)$ degenerate space（绕 $z$ 轴旋转不变）。 2D：finite $T$ **KT 相变**（Kosterlitz–Thouless transition） $\to$ in-plane AFM，driven by the proliferation of topological defects of the $U(1)$ order parameter known as vortex。

当 $\mu=h=0$ 时，$U(1)$ manifold $\Rightarrow S^2$：

![图 10](/posts/cold-atom-note-6/fig_10.png)

$S^2$ doesn’t support topological defect in 2D $\Rightarrow$ no finite $T$ KT-transition。

对于 attractive FHM，作 PH transformation 即可：AFM order $\to$ pairing order，类似 transition $T\to0$。

**目前仅讨论了：**

1.  repulsive FHM with $\mu=0$（$\delta=0$，exactly half filled）；

2.  attractive FHM with $h=0$（$m=0$，exactly balanced polarization）；

以及在不同 $U$–$T$ 下的 phase（见上面的 AF / BCS 对应图与相图）。

**Challenging issues.**

- Repulsive FHM away from half-filling（$\delta\ne0$）（$\mu\ne0$）：(1) $n\gtrsim1$ or $n\lesssim1$；(2) $n\ll1$。其中 $n=\dfrac{N_\uparrow+N_\downarrow}{N_s}$。

- $\Downarrow$ PH transformation：attractive FHM away from half-filling（$m\ne0$）（$h\ne0$）：(1) small spin imbalance；(2) nearly full spin polarization。

$\to$ d-wave high-$T_c$ SC；ferromagnetism。

## 4　Thermalization & Entanglement

Closed many-body quantum system $\to$ thermal equilibrium：info（$T$，$\mu$，etc.）$\to$ erased when equilibrium is reached； 但 unitary evolution $\to$ can’t erase info $\to$ **paradox**。 $\Rightarrow$ We should focus on local, not global observables。

- Classical thermalization：**遍历假设**（ergodicity hypothesis）（长时演化后，各微观态等可能）；

- Quantum thermalization：**本征态热化假设**（eigenstate thermalization hypothesis, ETH）。

> **【ETH】**
> 
> $$\langle\alpha|\hat O|\alpha\rangle=\langle\rho_{\text{mc}}(E_\alpha)\hat O\rangle .$$
>

For initial state with negligible $(\delta E)^2=\langle\Psi_0|H^2|\Psi_0\rangle-(\langle\Psi_0|H|\Psi_0\rangle)^2$，i.e. for all states $|\alpha\rangle$（$|\Psi_0\rangle=\sum_\alpha a_\alpha|\alpha\rangle$），$E_\alpha\approx E=\langle\Psi_0|H|\Psi_0\rangle$。When $\langle\alpha|\hat O|\alpha\rangle=\langle\rho_{\text{mc}}(E_\alpha)\hat O\rangle$，it leads to

$$
\langle\hat O\rangle_\infty=\langle\rho_{\text{mc}}(E)\hat O\rangle\sum_\alpha|a_\alpha|^2=\langle\rho_{\text{mc}}(E)\hat O\rangle ,
$$

then one can’t tell whether the entire system is in a pure state or thermal equilibrium state。

**Stronger ETH.** $\forall\,|\alpha\rangle$，a many-body pure state of entire system，$\rho_A^\alpha=\operatorname{Tr}_B|\alpha\rangle\langle\alpha|$；$\exists\,\rho_{\text{eq}}(T)$，a thermal equilibrium density matrix of entire system，s.t.

$$
\rho_A^{\text{eq}}=\operatorname{Tr}_B\rho_{\text{eq}}(T)\quad\&\quad\rho_A^\alpha=\rho_A^{\text{eq}} .
$$

$T$ 与 $|\alpha\rangle$ 的关系：$E_\alpha=\langle\rho_{\text{eq}}(T)\hat H\rangle$。对任一个 entire system 多体纯态 $|\alpha\rangle$，$B$ 可视为 heat bath，looks like thermal。

<strong></strong>纠缠熵<strong>（entanglement entropy）.</strong> 上述 stronger version of ETH $\Rightarrow$ volume law of the entanglement entropy。 Thermal entropy：广延量 $\Rightarrow$ proportional to volume（由 $\rho_A^{\text{eq}}$ 求出：$\rho_A^{\text{eq}}=\operatorname{Tr}_B\rho_{\text{eq}}(T)$，$\rho_{\text{eq}}(T)=\frac1Ze^{-\hat H/k_BT}$）。 由于（strong ETH $\Leftrightarrow\rho_A^{\text{eq}}=\rho_A^\alpha$），then entanglement entropy of $|\alpha\rangle\propto$ volume。ETH 的推论：一个多体纯态的纠缠熵 $\propto V$。 ETH 已在许多 model 数值计算中得到一定验证。

## 4.1　ETH violation cases

1.  Exactly integrable（unstable when deviated from specific interaction or potential）；

2.  **多体局域化**（many-body localization, MBL）（stable against small perturbation）。

![图 11](/posts/cold-atom-note-6/fig_11.png)

**Characteristics of ETH breakdown.**

1.  Observable–energy relation。ETH states：$\langle\hat O\rangle_\alpha=\langle\alpha|\hat O|\alpha\rangle=\langle\rho_{\text{mc}}(E_\alpha)\hat O\rangle$。若 $\langle\hat O\rangle(E)$ 关系不连续，则有 breakdown。

2.  Initial local information。ETH：info of initial state $\xrightarrow{\text{thermalize}}$ scramble into the entire system，从而 local observable 观测不到。若 info maintained after sufficiently long time $\to$ MBL（breakdown of ETH）。

3.  Entanglement entropy。ETH：volume law（因为 $\rho_A^\alpha=\rho_A^{\text{eq}}$，而 $\rho_A^{\text{eq}}$ 为热态，$S\propto V$）；MBL：area law（$S\propto$ Area（interface））。

## 4.2　MBL model

**(1) Fermion model**：disordered potential with adjacent interaction，

$$
\hat H=\underbrace{-J\sum_i(\hat c_{i}^\dagger\hat c_{i+1}+\text{h.c.})}_{\text{adjacent hopping}}+\underbrace{V\sum_i\hat n_i\hat n_{i+1}}_{\text{adjacent interaction}}+\underbrace{\sum_i\epsilon_i\hat n_i}_{\text{random potential}},\qquad \epsilon_i\in[-W,W].
$$

**(2) Spin model**：random Zeeman field Heisenberg model，

$$
H=J_\perp\sum_i(\sigma_i^x\sigma_{i+1}^x+\sigma_i^y\sigma_{i+1}^y)+J_z\sum_i\sigma_i^z\sigma_{i+1}^z+\sum_ih_i\sigma_i^z,\qquad h_i\in\Big[-\frac W2,\frac W2\Big],
$$

$J_\perp$、$J_z$ 为 coupling strength。

\(1\) $\Leftrightarrow$ (2)：**Jordan–Wigner 变换**（Jordan–Wigner transformation）：

$$
\begin{cases}\sigma_i^+=\frac12(\sigma_i^x+i\sigma_i^y)=e^{-i\pi\sum_{j=1}^{i-1}c_j^\dagger c_j}\,c_i^\dagger\\[2pt] \sigma_i^-=\frac12(\sigma_i^x-i\sigma_i^y)=e^{i\pi\sum_{j=1}^{i-1}c_j^\dagger c_j}\,c_i\\[2pt] \sigma_i^z=2c_i^\dagger c_i-1\end{cases}
$$

Fermion 前的符号因子 ensure the Fermi statistics。从而 2 个 model shares identical phase diagram：

![图 12](/posts/cold-atom-note-6/fig_12.png)

## 参考文献

1.  翟荟. 冷原子物理（课程）. 清华大学高等研究院, 2021 年秋季学期.

2.  Hui Zhai. *Ultracold Atomic Physics*. Cambridge University Press, 2021.
