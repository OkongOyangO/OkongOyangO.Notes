---
title: "🤭冷原子物理Note(5)｜Bose-Hubbard Model"
date: 2021-12-14T15:07:02+08:00
draft: false
math: true
tags: ["Cold Atoms", "AMO Physics", "Condensed Matter", "Handwritten Notes"]
categories: ["Physics Notes"]
---

寄续更新Zhai Hui的冷原子物理课程笔记。本次更新为笔记的第五部分：Hubbard模型中的Bose-Hubbard Model。

<!--more-->

Hubbard Model中根据其on-site repulsion U, hopping intensity J & chemical potential $\mu$ 的不同，会给出丰富的不同于经典相的exotic quantum phase，例如Mott Insulator (MI)态、Superfluidity (SF)态、Antiferromagnetic spin order (AFM)等

本章内容主要包括：Bose-Hubbard Model (BHM)的哈密顿量、两个极限下的Mott Insulator (MI)态和Superfluidity (SF)态、BHM的phase diagram，以及量子相变临界点(Quantum Critical Point，即QCP)附近系统的临界性质。

由于临近期末，上课也不敢睡了，笔记的断片也越来越少了，加油！

前四part内容放在这里～

有兴趣交流的朋友或者**有兴趣ddw的dl**请不吝赐教！！！

[冷原子物理Note(1)｜单原子光谱 & 二体问题]({{< relref "/posts/Cold-Atom-Note-1.md" >}})

[冷原子物理Note(2)｜相互作用玻色子体系]({{< relref "/posts/Cold-Atom-Note-2.md" >}})

[冷原子物理Note(3)｜相互作用费米子体系]({{< relref "/posts/Cold-Atom-Note-3.md" >}})

[冷原子物理Note(4)｜光晶格与拓扑绝缘体]({{< relref "/posts/Cold-Atom-Note-4.md" >}})

**手写原稿 PDF：**[coldatom_05_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/coldatom_05/coldatom_05_handwritten.pdf)

**LaTeX 排版 PDF：**[coldatom_05_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/coldatom_05/coldatom_05_latex.pdf)

> 原文发表于知乎：<https://zhuanlan.zhihu.com/p/445129992>

---

## 1　Hubbard 模型（Chap. 8）

**Hubbard 模型**（Hubbard model） 分 Bose 与 Fermi 两种。之前均未考虑 interaction（QP）：

$$
\text{Bose：}\ H=-J\sum_{\langle i,j\rangle}\hat b_i^\dagger\hat b_j,\qquad \text{Fermi：}\ H=-J\sum_{\langle i,j\rangle}\hat c_i^\dagger\hat c_j
$$

（取 localized Wannier function to shun long-range hopping。）同时相互作用 $U\ll E_g$，从而相互作用无显著激发到其他 band（可考虑 single band model）。

> **【Bose / Fermi Hubbard 模型】**
> 
> $$\text{Bose：}\ H=-J\sum_{\langle i,j\rangle}\hat b_i^\dagger\hat b_j+\frac U2\sum_i\hat n_i(\hat n_i-1)-\mu\sum_i\hat n_i$$
> 
> $$\text{Fermi：}\ H=-J\sum_{\langle i,j\rangle,\sigma}\hat c_{i\sigma}^\dagger\hat c_{j\sigma}+U\sum_i n_{i\uparrow}n_{i\downarrow}-\mu\sum_{i\sigma}n_{i\sigma}$$
>
> 相互作用项都是 onsite 的。
>

**BHM：3 个 energy scale $\Rightarrow$ 2 个 parameter.** $U>0$：

![图 1](/posts/cold-atom-note-5/fig_1.png)

两个极限下基态不同：

1.  无相互作用（$U\to0$）：BEC in quasi-momentum $=0$，

$$
\hat b_{k=0}^\dagger=\frac1{\sqrt{N_s}}\sum_i\hat b_i^\dagger\,\big(e^{ikR_i}=1\big),\qquad (\hat b_{k=0}^\dagger)^N|0\rangle\ \text{：BEC}.
$$

低能为 2 次型色散。

2.  有一定相互作用（$U>0$）：低能开始为线性色散，$\Delta\approx\dfrac{\hbar^2}{m\xi^2}$，$\xi$ 为 **愈合长度**（healing length），转折处 $k\sim1/\xi$。

3.  $J=0$，相互作用主导：

$$
H=\sum_i\Big(\frac U2n_i(n_i-1)-\mu n_i\Big)=\frac U2\sum_i\Big(n_i^2-2\Big(\frac\mu U+\frac12\Big)n_i\Big)
         =\sum_i\frac U2\Big(n_i-\Big(\frac\mu U+\frac12\Big)\Big)^2+\text{const}.
$$

$n_i$ 取靠近 $\frac\mu U+\frac12$ 的整数：$n_i=[\mu/U]+1$。

![图 2](/posts/cold-atom-note-5/fig_2.png)

## 2　Bose-Hubbard 模型（2021-12-06）

$$
\hat H=-J\sum_{\langle i,j\rangle}\hat b_i^\dagger\hat b_j+\frac U2\sum_in_i(n_i-1)-\mu\sum_in_i\qquad\text{（}\mu\text{ 项控制粒子数）}.
$$

三个量 $J,U,\mu$ $\to$ 2 个参数。

## 2.1　第 1 个极限（$U\to0$）

单粒子基态：动量为 0。所有粒子处于此态：

$$
\frac1{\sqrt{N!}}\Big(\frac1{\sqrt{N_s}}\sum_i\hat b_i^\dagger\Big)^N|0\rangle .
$$

**例 1** 3-site, 2 boson

$$
\frac1{\sqrt{2!}}\Big(\frac{\hat b_1^\dagger+\hat b_2^\dagger+\hat b_3^\dagger}{\sqrt3}\Big)^2|0\rangle,
$$

存在各种 occupation $\hat b_i^\dagger\hat b_j^\dagger$：

![图 3](/posts/cold-atom-note-5/fig_3.png)

考查不同 site 上占据数：

$$
P[n_i]\ \xrightarrow{N\to\infty}\ \text{Poisson distribution}\ \ e^{-\bar n}\frac{\bar n^{n_i}}{n_i!}.
$$

1.  $\langle\delta n_i^2\rangle\sim\bar n$：**粒子数涨落**（particle number fluctuation）。（Review：**phase coherence**；phase 与 particle number 共轭。）

2.  **非对角长程序**（off-diagonal long-range order, ODLRO）：$\langle\hat b_i^\dagger\hat b_j\rangle\to$ 存在此本征值 $C$，且 $N\to\infty$ 时不趋于 0。

3.  Spectrum（gapless）：

$$
H=\sum_k-2J(\cos k_x+\cdots)\,\hat b_k^\dagger\hat b_k ,
$$

在 0 附近展开仍为二次型，此为单粒子态。

有一定 interaction 时，出现线性色散区域；离开低能态，会回到二次型（见上图 (2)）。

- $\xi$：healing length；$\xi$ 与 interaction、BEC 均有关系。否则不存在线性色散，无超流。

- 可以 define $\xi$ & $\Delta$：特征长度 & 能量（此时有一定 $U$，$U\to0$）。

## 2.2　第 2 个极限（$J\to0$）

此时所有 site decouple，忽略 site index：$H=\frac U2n(n-1)-\mu n$。二次型，配成平方项：

$$
H=\frac U2\Big[n-\Big(\frac\mu U+\frac12\Big)\Big]^2+\text{const}.
$$

令 $H$ 最小：$n=[\mu/U]+1$（考虑到 $n$ 有整数的物理意义）。此时

$$
{}|\psi\rangle=\prod_i(\hat b_i^\dagger)^{n_i}|0\rangle .
$$

对此 2 个 wave function，$J\to0$ 时：

1.  no particle \# fluctuation，不同 site 没有 phase coherence；

2.  no ODLRO，即 $\langle\hat b_i^\dagger\hat b_j\rangle\to0$：因为 every site has determined particle \#，then $\hat b_i|\cdot\rangle$ 与 $\hat b_j|\cdot\rangle$ 正交。

以上讨论 $J=0$。若 $J\ne0$，$|\psi\rangle=\prod_i(\hat b_i^\dagger)^{n_i}|0\rangle+(\cdots)$，此时

![图 4](/posts/cold-atom-note-5/fig_4.png)

## 2.3　激发谱

类似地来讨论 excitation spectrum：particle excitation / hole excitation（加 / 减粒子；Review：Fermi BCS）。

**Particle excitation**（$n_0\to n_0+1$）：

$$
\Delta E=\Big[\frac U2(n_0+1)n_0-\mu(n_0+1)\Big]-\big(n_0+1\to n_0\big)=Un_0-\mu=U\Big(n_0-\frac\mu U\Big)>0,
$$

因为 $n_0=[\mu/U]+1$。

**Hole excitation**（同理）：

$$
\Delta E=\mu+U-Un_0=U\Big[\frac\mu U+1-n_0\Big]>0
$$

（$n_0$ 态确实是基态）。

![图 5](/posts/cold-atom-note-5/fig_5.png)

整数点：由于 $H=\frac U2\big[n-(\frac\mu U+\frac12)\big]^2$，在 $\frac\mu U+\frac12$ 为半整数附近，$n=\frac\mu U+1$ 与 $n=\frac\mu U$ 简并（gap 闭合）。

## 3　量子相变

**量子相变**（quantum phase transition）（Review：Haldane model）。

1.  **Temperature.** Ground state（$T=0$），other parameters driven；对比 thermal phase transition（$T$-driven，finite $T$）。

2.  **Phase.** 在热力学极限 $N\to\infty$，$V\to\infty$（$n$ fixed）下讨论，只有此时出现 singularity。Defined by some “universal quantity”，e.g. order parameter，e.g. topological invariant。

3.  <strong></strong>量子临界点<strong>（quantum critical point, QCP）.</strong>

**Q：热三律：$T=0$ K 不可达到，为何用 $T=0$ K 定义？** A：因为 $T=0$ K 才存在 QCP。

![图 6](/posts/cold-atom-note-5/fig_6.png)

发现 superfluid 与 Mott insulator 两侧都有 length scale $\xi_\pm$ 与 energy scale $\Delta_\pm$：

![图 7](/posts/cold-atom-note-5/fig_7.png)

靠近 QCP 时，发现 energy scale $\to0$，length scale $\to\infty$（虽然 $\Delta_\pm$、$\xi_\pm$ 物理意义不同）。

> **【临界指数】**
>
> 更重要的，在 $g_c$ 附近有
> 
> $$\Delta_\pm\sim|g-g_c|^{z\nu},\qquad \xi_\pm^{-1}\sim|g-g_c|^{\nu},$$
>
> $\nu$、$z$ 为 **临界指数**（critical exponent）。一般 $z=2$ 或 $z=1$。 Specifically，$\Delta_\pm$ 前对应系数 $\alpha_\pm$ 可不同，但 index $\nu$ 相同。
>

$z=2$ 时 $\Delta\sim1/\xi^2$：非相对论；$z=1$：相对论情形。

<strong>Q：为何 critical exponent 不关心细节，有 </strong>普适性<strong>（universality）？</strong> $g\to g_c$ 时 $\xi\to\infty$，此时特征长度代表可观测到的“最小”范围，此时微观细节不再重要（e.g. lattice 形状）。

QCP 的存在 enforce 特征长度发散。在有限温度下，可能有低能物理的普适性，且此 feature 仅由少数 parameter capture。

![图 8](/posts/cold-atom-note-5/fig_8.png)

Quantum critical regime：low energy physics 出现 universality；不存在类似 $\Delta_\pm$ 的 energy scale 来决定的 theory，有全新的 low-E theory，e.g. 无 energy scale，e.g. 标度变换下不变……

**Review.** Scattering phase shift $\delta_l$：few-body low-E physics universality；QCP：many-body low-E physics universality。

## 4　Bose-Hubbard 模型的两个相（2021-12-08）

![图 9](/posts/cold-atom-note-5/fig_9.png)

## 4.1　$J\to0$：Mott 绝缘体

$n_0$：GS 各格点放置 boson 数。

![图 10](/posts/cold-atom-note-5/fig_10.png)

$$
\text{particle：}\ \Delta E=Un_0-\mu\ge0,\qquad \text{hole：}\ \Delta E=\mu+U-Un_0\ge0 .
$$

以上为 $J=0$ 的结果。若 $J\to0$（小但非零），新粒子可以有 hopping。Hopping 使能量减小，可以归结于产生了 off-diagonal term，再用 degenerate perturbation theory 理解：

$$
\begin{pmatrix}0&1\\1&0\end{pmatrix}\ \to\ \begin{pmatrix}1&\\&-1\end{pmatrix}.
$$

此时 particle excitation（考虑非零 $J$）：

$$
\Delta E=Un_0-\mu-J(n_0+1).
$$

$n_0+1$ 来自 $\hat b^\dagger|n\rangle=\sqrt{n+1}\,|n+1\rangle$，$\hat b|n\rangle=\sqrt n\,|n-1\rangle$（**玻色增强因子**（boson enhancement factor））。一个 hopping：

$$
\hat b_{i+1}^\dagger\hat b_i\,|\dots,\underbrace{n_0+1}_{(i)},\underbrace{n_0}_{(i+1)},\dots\rangle\ \to\ \text{yield}\ \sqrt{n_0+1}\times\sqrt{n_0+1}.
$$

同理，hole excitation：

$$
\Delta E=\mu+U-Un_0-Jn_0 .
$$

只要 particle / hole excitation 任一变为 0，则 charge gap $\to0$。

## 4.2　相图

![图 11](/posts/cold-atom-note-5/fig_11.png)

越向上，$n_0$ 越大，$J$ 导致 gap $\to0$ 只需更小的值。横轴为 $J/U$，与前面的 $U/J$ 反过来了。

## 4.3　平均场理论

以上是在 MI 态上进行的微扰；也可以从 SF 态出发，利用 MF 理论。**平均场理论**（mean field theory）：

$$
\begin{aligned}
-J\hat b_i^\dagger\hat b_j&=-J\langle\hat b_i^\dagger\rangle\hat b_j-J\hat b_i^\dagger\langle\hat b_j\rangle+\big(\underbrace{-J\hat b_i^\dagger\hat b_j+J\langle\hat b_i^\dagger\rangle\hat b_j+J\hat b_i^\dagger\langle\hat b_j\rangle}_{\text{令 }\langle\hat b_i^\dagger\hat b_j\rangle\approx\langle\hat b_i^\dagger\rangle\langle\hat b_j\rangle}\big)\\
&\approx-J\langle\hat b_i^\dagger\rangle\hat b_j-J\hat b_i^\dagger\langle\hat b_j\rangle+J\langle\hat b_i^\dagger\rangle\langle\hat b_j\rangle .
\end{aligned}
$$

引入 order parameter $\phi=zJ\langle\hat b_i\rangle$（$z$ 为配位数），则

> **【平均场哈密顿量】**
> 
> $$H_{\text{MF}}=\sum_i\Big\{-\phi\,\hat b_i^\dagger-\phi^*\hat b_i+\frac U2n_i(n_i-1)-\mu n_i+\frac{|\phi|^2}{zJ}\Big\}.$$
>

$\hat b_i^\dagger\hat b_j$：hopping in real space $\to$ site \# 不确定 $\to$ 实空间 particle \# fluctuation $\to$ 不同格点的 phase coherence。

$\phi=zJ\langle\psi|\hat b_i|\psi\rangle$ 反映了 particle \# fluctuation。 若 $|\psi\rangle=|\dots0\dots1\dots\rangle$（site $i$、site $j$），则必有 $\phi=0$；除非有不同可能：

$$
\begin{aligned}|\psi\rangle=\ &|\dots0\dots1\dots\rangle\\ +\ &|\dots1\dots1\dots\rangle\\ +\ &|\dots0\dots0\dots\rangle,\end{aligned}
$$

本身有不同粒子数态的涨落。

**Why MF?** 对比 BCS：

$$
\frac gV\sum_{k,k'}c_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger c_{-k'\downarrow}c_{k'\uparrow}=\frac gV\Big(\sum_kc_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger\Big)\Big(\sum_{k'}c_{-k'\downarrow}c_{k'\uparrow}\Big),
$$

此处 order parameter $\Delta=\langle\psi|\sum_kc_{-k\downarrow}c_{k\uparrow}|\psi\rangle$，反映了 Cooper pair 在 momentum space 的 particle \# fluctuation。

> **【Summary：Particle \# Fluctuation Matters!】**
>
> 因为它影响不同 site 的 phase coherence：$\hat b_i^\dagger\hat b_j$ hopping in real space $\to$ site \# 不确定 $\to$ 实空间 particle \# fluctuation $\to$ 不同格点的 phase coherence。
>
> SF；BCS。
>
> Order parameter；$\phi=zJ\langle\psi|\hat b_i|\psi\rangle$；$\Delta=\langle\psi|\sum_kc_{-k\downarrow}c_{k\uparrow}|\psi\rangle$。
>
> Meaning；particle \# fluctuation in real space；Cooper pair \# fluctuation in momentum space。

类似 BCS 的 MF 方法，$\Delta$ 由自洽方程得到（因为有 $\langle\cdots\rangle$）$\to$ lead to gap equation。Similarly，$\phi$ 也有自洽方程。

## 5　平均场求解与相变点

$$
H_{\text{MF}}=\sum_i\Big\{-\phi\,\hat b_i^\dagger-\phi^*\hat b_i+\frac U2n_i(n_i-1)-\mu n_i+\frac{|\phi|^2}{zJ}\Big\}
$$

不是二次型，无法直接类似 BCS $\to$ diagonalize；仅能数值求解 $\to$ 迭代 $\to$ $\phi_i\cong\phi_{i+1}$。

- $\phi=0$：回到 Mott insulator，$H_{\text{MF}}=\sum_i\frac U2n_i(n_i-1)-\mu n_i$；

- $\phi\ne0$：有 particle \# fluctuation。

SF 首先是一个 BEC $\to$ $k=0$ 处（基态）有 macro occupation：

$$
\frac{N_0}N=\frac1N\langle\hat b_{k=0}^\dagger\hat b_{k=0}\rangle,\qquad \hat b_{k=0}^\dagger=\frac1{\sqrt{N_s}}\sum_i\hat b_i^\dagger\quad(N_s\text{：site \#}),
$$

$$
\frac{N_0}N=\frac1{NN_s}\sum_{ij}\langle\hat b_i^\dagger\hat b_j\rangle=\frac{|\phi|^2}n .
$$

![图 12](/posts/cold-atom-note-5/fig_12.png)

## 5.1　找相变点

数值 $\to$ 找迭代得到 $\phi\to0$ 的点。假设为 2nd order phase transition：

![图 13](/posts/cold-atom-note-5/fig_13.png)

2nd order：order parameter 存在天然的 small parameter $\to$ perturbation theory。

$\phi$ 很小时，能量（以 Mott insulator $\phi=0$ 的 $|n_0\rangle$ 为零级，把 $-\phi\hat b_i^\dagger-\phi^*\hat b_i$ 作为微扰） ：

$$
\mathcal E(\phi)=\mathcal E_0-\frac{\langle n_0|\hat b|n_0+1\rangle\langle n_0+1|\hat b^\dagger|n_0\rangle}{E(n_0+1)-E(n_0)}|\phi|^2-\frac{\langle n_0|\hat b^\dagger|n_0-1\rangle\langle n_0-1|\hat b|n_0\rangle}{E(n_0-1)-E(n_0)}|\phi|^2+\frac{|\phi|^2}{zJ}+O(|\phi|^4).
$$

> **【Landau 展开】**
>
> 从而
> 
> $$\mathcal E(\phi)=\mathcal E_0-\Big(\frac{n_0+1}{n_0U-\mu}+\frac{n_0}{\mu+U-Un_0}-\frac1{zJ}\Big)|\phi|^2+b|\phi|^4\equiv\mathcal E_0+a|\phi|^2+b|\phi|^4\qquad(b>0).$$
>

![图 14](/posts/cold-atom-note-5/fig_14.png)

**Landau 二级相变理论**（Landau’s 2nd order phase transition theory）。相变点：

$$
a=0\iff\frac{n_0+1}{n_0U-\mu}+\frac{n_0}{\mu+U-Un_0}-\frac1{zJ}=0 .
$$

**而 orderless $\to$ ordering 相变是由 orderless（MI 态）的 susceptibility 决定的。**

## 5.2　有效作用量与 emergent Lorentz symmetry

似乎 $\mathcal E(\phi)$ 直接取 $\mathcal E_{\min}$，但在 phase transition point 附近 $\phi$ 实际上有 fluctuation。此时将 $\phi=\text{const}\to\phi=\phi(\vec x,t)$（field），energy $\mathcal E(\phi)\to$ action $S[\phi^*,\phi]$：

$$
S[\phi^*,\phi]=\int_0^\beta d\tau\int d^3\mathbf r\,\big[u\,\phi^*\partial_\tau\phi+v|\partial_\tau\phi|^2+w|\nabla\phi|^2-a|\phi|^2+b|\phi|^4+\dots\big].
$$

要求有效作用量满足 gauge symmetry（$\phi\to\phi e^{i\theta(\tau)}$，同时 $\mu\to\mu+i\partial_\tau\theta$），导出

$$
\frac{\partial a}{\partial\mu}-u=0,\qquad u=\frac{n_0+1}{(n_0U-\mu)^2}-\frac{n_0}{(\mu-U(n_0-1))^2}.
$$

在 particle-hole symmetric point（$n_0U-\mu=\mu-U(n_0-1)$）附近 $u=0$，二阶时间导数项主导：

$$
S[\phi^*,\phi]=\int_0^\beta d\tau\int d^3\mathbf r\,\big[v|\partial_\tau\phi|^2+w|\nabla\phi|^2-a|\phi|^2+b|\phi|^4+\dots\big];
$$

再标度 $\tau\to\tau/\sqrt v$，$\mathbf r\to\mathbf r/\sqrt w$：

$$
S[\phi^*,\phi]=\int_0^\beta d\tau\int d^3\mathbf r\,\big[|\partial_\tau\phi|^2+|\nabla\phi|^2-a|\phi|^2+b|\phi|^4+\dots\big],
$$

具有 Lorentz symmetry（$z=1$），比原非相对论 Hamiltonian 的对称性更高：**emergent Lorentz symmetry**。

**Review：symmetry of state & Hamiltonian.**

- 一般 GS 与 $\hat H$ 对称性相同；一般 ES 比 $\hat H$ 对称性小。

- 多体系统中，GS 比 $\hat H$ 对称性低：**自发对称性破缺**（spontaneous symmetry breaking）；

- 但特殊情形下，GS 比 $\hat H$ 对称性高 $\to$ **演生对称性**（emergent symmetry）（讨论 low-E、热力学极限）。

在 non-relativistic Bose system 中（hydrodynamical method）$\to$ 仅有 phonon mode（Goldstone mode）。 Relativistic Bose system：除 Goldstone mode 外还有 **Higgs 模**（Higgs mode），存在 gap，故用大型加速器寻找 Higgs particle。

Higgs mechanism $\to$ 解释 gauge particle mass 起源；In CMP：photon massless $\to$ SC 中 massive photon。

![图 15](/posts/cold-atom-note-5/fig_15.png)

## 参考文献

1.  翟荟. 冷原子物理（课程）. 清华大学高等研究院, 2021 年秋季学期.

2.  Hui Zhai. *Ultracold Atomic Physics*. Cambridge University Press, 2021.
