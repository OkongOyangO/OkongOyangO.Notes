---
title: "😜物理 学 家 用固体磁性指南（bushi"
date: 2021-10-15T08:39:10+08:00
draft: false
math: true
tags: ["Magnetism", "Solid State Physics", "Condensed Matter", "Handwritten Notes"]
categories: ["Physics Notes"]
---

无内鬼，整点固体磁性的手写笔记。

<!--more-->

最近属于想用纸写笔记的状态，导致ipad屏幕使用时间迅速降低。

总之从一般固体物理书中整理（抄）了一些非常经典的固体磁性的原理，算是填补了之前这个部分的空白。之后想看看超导（

**手写原稿 PDF：**[magnetism_guide_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/magnetism_guide/magnetism_guide_handwritten.pdf)

**LaTeX 排版 PDF：**[magnetism_guide_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/magnetism_guide/magnetism_guide_latex.pdf)

> 原文发表于知乎：<https://zhuanlan.zhihu.com/p/421672565>

---

## 概述

**Classical：Langevin.** 永久 dipole $\to$ 顺磁性。但这与 Classical Mechanics 矛盾，且经典热平衡不显示磁矩。

**QM：固有磁矩成立.** 电子自旋 $\vec S$、电子轨道 $\vec L$ $\to$ 顺磁；外加磁场感生磁矩 $\vec m$ $\to$ 抗磁。

- $M$：**磁化强度**（magnetization），$M=\dfrac{\sum m}{V}$；

- $\chi$：单位体积**磁化率**（magnetic susceptibility），$\chi=\dfrac{\mu_0M}{B}$。

1.  **抗磁性**（diamagnetism）：电子壳层填满 $\to$ $S_{\rm tot}=0$，$L_{\rm tot}=0$，只有 induced moment， $\chi=\mu_0M/B<0$。

2.  **顺磁性**（paramagnetism）：忽略原子间作用，原子磁矩在外场中独立运动。Curie 定律（Curie Thm）$\chi=\dfrac{\mu_0M}{B}=\dfrac{C}{T}$。

3.  **铁磁性**（ferromagnetism）：磁矩相互作用 $\to$ 平行排布。

    - $T< T_c$：$B=0$ 时存在 $M\neq0$，自发磁化；

    - $T>T_c$：顺磁性，$\chi=\dfrac{C}{T-T_c}$，**居里–外斯定律**（Curie–Weiss law）。

4.  **反铁磁性**（antiferromagnetism）：磁矩相互作用 $\to$ 反平行排布，$T_N$：奈耳温度。

    - $T< T_N$：$B=0\to M=0$，但子磁矩 $\neq0$（由于反平行，整体磁矩为 0）；

    - $T>T_N$：顺磁性，奈耳定律 $\chi=\dfrac{C}{T+T_N}$。

5.  **亚铁磁性**（ferrimagnetism）：不相等近邻磁矩反平行排列，$T_c$：居里温度。

    - $T< T_c$：$B=0$，$M\neq0$；

    - $T>T_c$：同时有铁磁/反铁磁性。

6.  复杂磁性。

3、4、5、6 $\to$ 考虑了相互作用，$|g\rangle$ 均为有序排布。

## 1　原子磁性 & 外场响应

- 轨道磁矩 $\vec\mu_l=g_l\Big(-\dfrac{e}{2m_e}\Big)\vec l$，自旋磁矩 $\vec\mu_s=g_s\Big(-\dfrac{e}{2m_e}\Big)\vec s$；$-\dfrac{e}{2m_e}$：**旋磁比**（gyromagnetic ratio）。

- $g_l=1$，$g_s=2$：**Landé 因子**（Landé g-factor）。

多电子原子，$e^-$–$e^-$ interaction $\to$ 耦合为 $\vec L=\sum_i\vec l_i$（总轨道角动量），$\vec S=\sum_i\vec s_i$（总自旋角动量）。 $\vec L$ & $\vec S$ 耦合：$\vec J=\vec L+\vec S$（总角动量），称为 **$L$–$S$ 耦合**（$L$–$S$ coupling）（假定 $e^-$–$e^-$ 作用 $\gg$ SOC）。 否则，先耦合为（各个电子的）总角动量 $\vec j_i=\vec l_i+\vec s_i$，之后再耦合为总角动量：**$j$–$j$ 耦合**（$j$–$j$ coupling）。

$L$–$S$ coupling 本征态 $|J,M_J,L,S\rangle$：

$$
\begin{aligned} \vec\mu_J&=\Big(-\frac{e}{2m}\Big)\vec L+2\Big(-\frac{e}{2m}\Big)\vec S=\Big(-\frac{e}{2m}\Big)\vec J+\Big(-\frac{e}{2m}\Big)\vec S =g_J\Big(-\frac{e}{2m}\Big)\vec J, \end{aligned}
$$

> **【Landé factor】**
> 
> $$g_J=\frac{\vec\mu_J\cdot\vec J}{\big(-\frac{e}{2m}\big)\vec J^{\,2}}=\frac{\vec J^{\,2}+\vec S\cdot\vec J}{\vec J^{\,2}} =1+\frac{\vec J^{\,2}+\vec S^{\,2}-\vec L^{\,2}}{2\vec J^{\,2}} =1+\frac{J(J+1)+S(S+1)-L(L+1)}{2J(J+1)},$$
>
> 其中 $\vec S\cdot\vec J=\tfrac12(\vec J^{\,2}+\vec S^{\,2}-\vec L^{\,2})$，$\vec J^{\,2}=J(J+1)\hbar^2$，$\vec L^{\,2}=L(L+1)\hbar^2$，$\vec S^{\,2}=S(S+1)\hbar^2$。
>

- $\vec S_{\rm tot}=\sum_i\vec s_i$：$S=0\Rightarrow J=L$，$g_J=1$，原子磁矩完全由轨道贡献；

- $L=0\Rightarrow J=S$，$g_J=2$，原子磁矩完全由自旋贡献。

一般的原子磁矩大小：

$$
{}|\vec\mu_J|=g_J\Big(\frac{e\hbar}{2m}\Big)\sqrt{J(J+1)}=\sqrt{J(J+1)}\,g_J\mu_B=P\mu_B,
$$

$P=\sqrt{J(J+1)}\,g_J$：**有效 Bohr 磁子数**（effective number of Bohr magnetons）；$\mu_B=\dfrac{e\hbar}{2m}$：**Bohr 磁子**（Bohr magneton）。

能量尺度：Coulomb $\gg$ SOC（fine structure）$\gg$ Hyperfine。

## Hund’s Rule

**Ground State Hund’s Rule for $S,L,J$.**

满壳层原子（离子），各取向 $\vec l_i,\vec s_i$ 均被占据，从而 $\vec L=\vec S=\vec J=0$，无磁矩，trivial！

不满壳层时，在不违背 Pauli’s Law 前提下，有：

> **【Hund 定则】**
>
> 1.  自旋量子数之和 $S=\sum_i m_{s_i}$ 取最大值；
>
> 2.  在不违反 1⃝ 前提下，轨道量子数之和 $L=\sum_i m_{l_i}$ 取最大值；
>
> 3.  填充不达半满：$J=|L-S|$；填充过半满：$J=|L+S|$。

1⃝ 的含义：电子自旋均同向 $\uparrow\uparrow\uparrow\cdots\uparrow$，从而空间波函数 $\psi$ 反对称， $\psi_1(r_1)\psi_2(r_2)-\psi_1(r_2)\psi_2(r_1)$，能量更低。

## 理论解释

1⃝ 计入电子间 Coulomb 作用：$H=\sum_iH_i+\sum_{i\neq j}H_{ij}$，$H_{ij}=\dfrac12\dfrac{e^2}{4\pi\varepsilon_0r_{ij}}$。

![图 1](/posts/solid-magnetism-guide/fig_1.png)

由于 $e^-$–$e^-$ 作用，各自的 $\vec s_i,\vec l_i$ 不再守恒，简并消除；此时 $\vec S=\sum_i\vec s_i$、$\vec L=\sum_i\vec l_i$ 守恒， $\to$ $(2L+1)(2S+1)$ 重简并。

例如 $2p^2$ $\boxed{\uparrow\,|\,\uparrow\,|\ \ }$ $\to$ 波函数反称 $\psi_1(r_1)\psi_2(r_2)-\psi_1(r_2)\psi_2(r_1)$，（$H_{ij}$ 的贡献）能量更低。 所以 $S,L$ 取最大值 $\to$ 能量最低。

之后考虑 SOC：$\alpha\vec L\cdot\vec S+\cdots$，与 Coulomb 作用 compete、耦合。 此时 $\vec J=\vec L+\vec S$ 为守恒量，$J,m_J$ 为好量子数，$J$ 可取值 $|L+S|,|L+S-1|,\dots,|L-S|$：

$$
(2L+1)(2S+1)\ \text{重简并}\ \longrightarrow\ (2J+1)\ \text{重简并}.
$$

由 Hund’s 3rd Rule 说明：$<$ 半满时 $|L-S|$ 能量最低，$>$ 半满时 $|L+S|$ 能量最低。

## 原子的外磁场响应

（先略去自旋）考虑轨道磁矩、感生磁矩。外磁场中

$$
H=\sum_i\frac1{2m}\big[\vec p_i+e\vec A(\vec r_i)\big]^2 .
$$

对于 $\vec B=(0,0,B_z)$，取 $\vec A=\tfrac12(-B_zy,\ B_zx,\ 0)$：

$$
\begin{aligned} H&=\sum_i\Big[-\frac{\hbar^2}{2m}\nabla_i^2+\frac em\frac\hbar i\vec A(\vec r_i)\cdot\nabla_i+\frac{e^2}{2m}\vec A^2\Big]+V\\ &=\sum_i\Big\{-\frac{\hbar^2}{2m}\nabla_i^2+\frac{eB_z}{2m}\Big[\frac\hbar i(x_i\partial_{y_i}-y_i\partial_{x_i})\Big]+\frac{e^2B_z^2}{8m}(x_i^2+y_i^2)\Big\}+V\\ &=H_0+\frac{eB_z}{2m}L_z+\frac{e^2B_z^2}{8m}\sum_i(x_i^2+y_i^2), \end{aligned}
$$

$L_z$：总轨道角动量（A.M.）的 $z$ 分量。基态可表述为 $|L,M_L\rangle$。

一阶微扰与 $B_z$ 大小有关：

$$
\Delta E=\frac{eB_z}{2m}\langle L,M_L|L_z|L,M_L\rangle+\frac{e^2B_z^2}{8m}\langle L,M_L|\sum_i(x_i^2+y_i^2)|L,M_L\rangle,
$$

两个矩阵元对于一定的 $|g\rangle$ 是 Const。

由热力学，$\mu_z=-\dfrac{\partial(\Delta E)}{\partial B_z}$。（Review：热力学–磁介质 $\mathrm dU=T\mathrm dS+\mu_0\mathcal H\mathrm d\mathcal M$，$\mathrm d(U-TS-\mu_0\mathcal H\mathcal M)=-S\mathrm dT-\mathcal M\mathrm dB$，左边即 $\mathrm d(\Delta E)$。） 从而可将 $\Delta E$ 分为 $\Delta E_1$、$\Delta E_2$：

$$
\begin{aligned} \Delta E_1&\equiv\frac{eB_z}{2m}\langle L,M_L|L_z|L,M_L\rangle=\frac{eB_z}{2m}M_L\hbar=\mu_BM_LB_z,\\ \mu_z^{(1)}&=-\frac{\partial\Delta E_1}{\partial B_z}=-\mu_BM_L, \end{aligned}
$$

则 $\mu_z^{(1)}$ 与 $B_z$ 无关，是轨道固有磁矩。

加磁场后，不同取向 $M_L$ 对应能量分裂，简并解除。磁矩方向与角动量方向相反，则由 $\Delta E_1=M_L\mu_BB_z$， 角动量取向 $M_L\to-L$，$\Delta E_1$ 越小，对应 $\mu_z^{(1)}\to L\mu_B$ 与 $\vec B$ 同向，$\sum\mu_z^{(1)}/V$ 趋于 $\parallel\vec B$：顺磁现象。

$$
\Delta E_2=\frac{e^2B_z^2}{8m}\langle L,M_L|\sum_i(x_i^2+y_i^2)|L,M_L\rangle>0\qquad\text{（感生磁矩；}B_z=0\text{ 则无！）}
$$

从而

$$
\mu_z^{(2)}=-\frac{\partial\Delta E_2}{\partial B_z}=-\frac{e^2\langle L,M_L|\sum_i(x_i^2+y_i^2)|L,M_L\rangle}{4m}B_z,\qquad \frac{e^2\langle \cdots\rangle}{4m}>0 ,
$$

$\mu_z^{(2)}\parallel-B_z$：抗磁性。

## 2　抗磁性

饱和电子结构，$L=0$，$S=0$，仅有感生磁矩的贡献 $\Rightarrow$ 抗磁性。e.g. 惰性气体、类似电子结构离子。

$$
\mu_j=-\frac{e^2}{4m}\langle L,M_L|\sum_i(x_i^2+y_i^2)|L,M_L\rangle B\qquad\text{（感生磁矩）}
$$

$j$：构成晶体的原子 or 离子种类；$i$：第 $j$ 原子第 $i$ 电子。

对于球对称满电子壳层，有 $\sum_ix_i^2=\sum_iy_i^2=\sum_iz_i^2=\tfrac13\sum_ir_i^2$，从而

$$
\mu_j=-\frac{e^2}{6m}\sum_i\langle r_i^2\rangle B=-\frac{e^2}{6m}Z_j\langle r_i^2\rangle B,
$$

$Z_j$：$j$ 原子的电子总数；$\langle r_i^2\rangle$：平均半径平方。从而

> **【抗磁磁化率】**
> 
> $$\chi_j=\frac{\mu_0\mu_j}{B}=-\frac{\mu_0e^2}{6m}Z_j\langle r_i^2\rangle.$$
>
> 抗磁化率随电子数增大而变大，随温度基本不变。
>

总磁化率 $\chi=\sum_jn_j\chi_j$（$n_j$：单位体积 $j$ 原子数密度）；摩尔磁化率 $\chi_M=N_A\sum_j\chi_j$。

上述理论对 He、Ne、Ar 等惰性气体符合良好；对碱金属卤化物符合良好，e.g. $\mathrm{Na}^+$、$\mathrm{Cl}^-$，电子也为满壳。 $|\chi_M(\text{晶体})|<|\chi_M(\text{溶液})|$：距离小，$\langle r_i^2\rangle$ 小。

## 3　顺磁性

内壳层未满 $\to$ 自旋产生的永久磁矩；负离子/水将其隔开 $\to$ 相互作用可略，在外场中独立运动（Hamiltonian 中无相互作用项），体现顺磁性。

## Curie 定律（Curie Thm）

一般（自旋 $+$ 轨道磁矩）：$\vec\mu_J=g_J\Big(\dfrac{-e}{2m}\Big)\vec J$，$|\vec\mu_J|=P\mu_B=\big[g_J\sqrt{J(J+1)}\big]\mu_B$。

外场 $\to$ **Zeeman 分裂**（Zeeman splitting），能级

$$
U=-\vec\mu\cdot\vec B=g_J\mu_Bm_JB,\qquad m_J=-J,-J+1,\dots,J
$$

（$m_J$：$\vec B$ 方向分量的磁量子数）。温度 $T$，MB 分布 $\to$ $\vec B$ 方向分量的统计平均

$$
\bar\mu=\frac{\sum_{m_J}(-g_Jm_J\mu_B)\,e^{-\beta U(m_J)}}{\sum_{m_J}e^{-\beta U(m_J)}} .
$$

令 $x=Jg_J\mu_BB/k_BT$，则

$$
\bar\mu=Jg_J\mu_B\frac{\sum_{m_J}\big(-\frac{m_J}{J}\big)e^{-\frac{m_J}{J}x}}{\sum_{m_J}e^{-\frac{m_J}{J}x}} =Jg_J\mu_B\frac{\partial}{\partial x}\Big(\ln\sum_{-J}^{J}e^{-\frac{m_J}{J}x}\Big),
$$

对数里的求和即**配分函数**（partition function） $Z$：

$$
Z\equiv\sum_{m_J=-J}^{J}e^{-\frac{m_J}{J}x}=\sinh\Big(\frac{2J+1}{2J}x\Big)\Big/\sinh\Big(\frac1{2J}x\Big).
$$

从而可定义

> **【Brillouin 函数】**
> 
> $$B_J(x)\equiv\frac{\partial}{\partial x}\ln\Big[\sinh\Big(\frac{2J+1}{2J}x\Big)\Big/\sinh\Big(\frac1{2J}x\Big)\Big] =\frac{2J+1}{2J}\coth\Big(\frac{2J+1}{2J}x\Big)-\frac1{2J}\coth\Big(\frac1{2J}x\Big),$$
> 
> $$\bar\mu=Jg_J\mu_B\frac{\partial}{\partial x}\ln Z=Jg_J\mu_BB_J(x),\qquad x=\frac{Jg_J\mu_BB}{k_BT}.$$
>
> 摩尔磁化强度 $\mu_M=N_AJg_J\mu_BB_J(x)$。
>

$Jg_J\mu_B$：最大取向磁矩；$x$ 的分子 $Jg_J\mu_BB$：最大取向磁矩在外场的能量，分母 $k_BT$：“热”动能。

## When it fails…

顺磁性假设：

1.  无外场 $\to$ $(2J+1)$ 重简并基态（不考虑激发态）；

2.  顺磁原子稀释，无相互作用（**晶场！**）；

3.  有外场 $\to$ 简并解除 $\to$ 统计平均。

<strong>晶场劈裂，轨道角动量猝灭：</strong>Jahn–Teller 效应<strong>（Jahn–Teller effect）.</strong> 实验上 $P=2\sqrt{S(S+1)}$，轨道磁矩的贡献消失 $\to$ **轨道猝灭**（orbital quenching）现象。原因：忽略各向异性的晶场作用。

e.g. $p$ 轨道的 $m=\pm1,0$ 态，wave function

$$
\psi_{n,1,\pm1}=R_{n,1}\sqrt{\frac3{8\pi}}\frac1r(x\pm iy),\qquad \psi_{n,1,0}=R_{n,1}\sqrt{\frac3{4\pi}}\frac1r z .
$$

$\to$ 线性独立的 3 个 $|g\rangle$：$p_x=R_{n1}\sqrt{\frac3{4\pi}}\frac1r x=f(r)x$，……

自由空间电势分布 $\to$ $\nabla^2\varphi=0$，最低阶 $\varphi=Ax^2+By^2-(A+B)z^2$。微扰为 $\hat{\mathcal H}=e\varphi$，从而

$$
\langle p_x|e\varphi|p_y\rangle=\langle p_x|e\varphi|p_z\rangle=\langle p_y|e\varphi|p_z\rangle=0 ,
$$

则 $|p_x\rangle,\dots$ 为“好”量子态（对于简并微扰）。能量修正

$$
\begin{aligned} \Delta E_x&=-\langle p_x|e\varphi|p_x\rangle=A(I_1-I_2),\qquad I_1=\int|f(r)|^2x^4\,\mathrm dx\mathrm dy\mathrm dz,\\ \Delta E_y&=B(I_1-I_2),\qquad\qquad\qquad\qquad\ \ I_2=\int|f(r)|^2x^2y^2\,\mathrm dx\mathrm dy\mathrm dz,\\ \Delta E_z&=-(A+B)(I_1-I_2). \end{aligned}
$$

这便是各向异性晶场对能量的影响。 **这种影响 $\gg$ 磁场导致的劈裂能！！** 顺磁理论失效原因。 若 $e\varphi=Ar^2$ 各向同性，则不会令 $|p_x\rangle,|p_y\rangle,|p_z\rangle$ 之间有差距，从而顺磁理论适用。

劈裂 $\to$ 极低能级：若 $\Delta E>$ 晶体畸变所需能量，then 会有自发畸变（Jahn–Teller Eff.）。

## van Vleck para-magnetism

3 阶 La 系严重偏离！激发态未考虑！

假定基态无磁矩（e.g. Alkali-Earth，$ns^2$）。$|0\rangle$ 基态，$|s\rangle$ 激发态，$\Delta=E_s-E_0$，且 $\langle s|\mu_z|0\rangle\neq0$。弱场 Perturbation $\to$

$$
{}|0'\rangle=|0\rangle+\frac B\Delta\langle s|\mu_z|0\rangle|s\rangle,\qquad |s'\rangle=|s\rangle+\frac B\Delta\langle 0|\mu_z|s\rangle|0\rangle .
$$

此时，After-Perturbation 磁矩

$$
\langle 0'|\mu_z|0'\rangle\approx 2B|\langle s|\mu_z|0\rangle|^2/\Delta,\qquad \langle s'|\mu_z|s'\rangle\approx-2B|\langle s|\mu_z|0\rangle|^2/\Delta,
$$

略去二阶 $(\mu B/\Delta)^2$ 项；二者磁矩方向相反。

布居数之差：$\Delta N=N\dfrac{1-e^{-\Delta/kT}}{1+e^{-\Delta/kT}}$。

1.  $kT\gg\Delta$ 时，$\Delta N\approx\dfrac{N\Delta}{2kT}$。合成磁化强度

$$
M=\frac{2B|\langle s|\mu_z|0\rangle|^2}{\Delta}\times\Delta N=\frac{2B|\langle s|\mu_z|0\rangle|^2}{\Delta}\cdot\frac{N\Delta}{2kT},\qquad \chi=\mu_0N|\langle s|\mu_z|0\rangle|^2/k_BT,
$$

则温度足够高时，仍为居里定律 $\chi\propto\dfrac1T$。

2.  $kT\ll\Delta$ 时，$\Delta N\approx N$，$M$ 全由基态提供：

$$
M=\frac{2NB|\langle s|\mu_z|0\rangle|^2}{\Delta},\qquad \chi=\frac{2N\mu_0|\langle s|\mu_z|0\rangle|^2}{\Delta}\propto\text{Const}.
$$

> **【van Vleck 顺磁性】**
>
> 对于基态无磁矩，激发态有一定磁化率贡献。定义激发能温标 $kT_0=\Delta$：
> 
> $$T\gg T_0\ \to\ \text{贡献居里顺磁性};\qquad T\ll T_0\ \to\ \text{贡献 }\chi_0\ (\text{Constant!}).$$
>

当 $\Delta$ 比较小时，此效应将变得显著。

## 4　载流子（非内层电子）

## 1⃝ 自由电子：Pauli-Paramagnetism

内层电子 $\to$ 基本满 $\to$ 提供抗磁性。金属的外层电子 $\to$ 简并（考虑非铁磁金属）。结论：与温度无关。 之前 MB 分布不再成立，改为 FD 分布。直接用自由电子气分布估计，这样 $E\to$ 动能，完全略去 $\checkmark$。

![图 2](/posts/solid-magnetism-guide/fig_2.png)

$$
M\approx\underbrace{N_A}_{1\,\rm mol}\ \underbrace{\frac{\mu_BB}{k_BT}}_{\Delta E/E_{\text{热}}}\times\underbrace{(\text{比例})}_{\text{有占比比例 }T/T_F}\times\underbrace{\mu_B}_{\text{磁矩}},\qquad \chi\approx\frac{\mu_0N_A\mu_B^2}{k_BT_F},
$$

（$\mu_BB/k_BT$：热激发比例。）估计出与温度无关。

**来求 $T=0$ 时的 $\chi$.**

![图 3](/posts/solid-magnetism-guide/fig_3.png)

加外场后 $\uparrow$ 带（磁矩与场反向的一侧）升高 $\mu_BB$、$\downarrow$ 带降低 $\mu_BB$，电子从高的一侧流向低的一侧，重新平衡到同一 $E_F$。

$B=0$ 时 $N_\uparrow(E)=N_\downarrow(E)=\tfrac12N(E)$，$N(E)$：零场时总态密度。加场后

$$
N_\uparrow(E)=\tfrac12N(E+\mu_BB),\qquad N_\downarrow(E)=\tfrac12N(E-\mu_BB),\qquad N(E)=\frac V{2\pi^2}\Big(\frac{2m}{\hbar^2}\Big)^{3/2}\sqrt E .
$$

$$
\begin{aligned} n_\uparrow-n_\downarrow&=\int_{-\mu_BB}^{E_F^0}N_\uparrow(E)f_0(E)\,\mathrm dE-\int_{\mu_BB}^{E_F^0}N_\downarrow(E)f_0(E)\,\mathrm dE\\ &=\frac12\cdot\frac V{2\pi^2}\Big(\frac{2m}{\hbar^2}\Big)^{3/2}\frac23\,E^{3/2}\Big|_{E_F^0-\mu_BB}^{E_F^0+\mu_BB} \approx\mu_BB\,N(E_F^0), \end{aligned}
$$

即 $E_F^0$ 附近能态密度 $\times\Delta E$（$\mu_BB$ 较 $E_F^0$ 很小）。

> **【Pauli 顺磁性】**
> 
> $$\chi_{T=0}=\frac32\,\frac{N_A\mu_0\mu_B^2}{kT_F}.$$
>
> 之前估计基本正确！（考虑 Landau 抗磁性）
>

## 2⃝ 自由电子：Landau-Antimagnetism

之前讨论中，$\vec B$ 不改变电子运动；但 $\vec B$ 会产生 **Landau 能级**（Landau levels）

$$
E(n,k_z)=\Big(n+\frac12\Big)\hbar\omega_c+\frac{\hbar^2}{2m}k_z^2 .
$$

在 $k_z=$ Const 轨道中运动，$E_\perp=(n+\tfrac12)\hbar\omega_c=2(n+\tfrac12)\mu_BB$。沿轨道运动的回旋电子有感生磁矩：

$$
\mu_n=-\frac{\partial E_\perp}{\partial B}=-2\Big(n+\frac12\Big)\mu_B .
$$

总的抗磁性 $\to$ $\sum_{\text{所有轨道}}E_\perp\Rightarrow F$（自由能），总抗磁磁矩 $M=-\dfrac1V\Big(\dfrac{\partial F}{\partial B}\Big)_{T,V}$。

简并自由电子气：

$$
F=-k_BT\sum_{n,k_z}D_{n,k_z}\ln\Big[1+e^{-\frac{E(n,k_z)-E_F}{k_BT}}\Big],
$$

$D_{n,k_z}$：$n,k_z$ 量子数的简并度（边长 $L$ 立方体）：$D_{n,k_z}=\dfrac{e}{\pi\hbar}BL^2=\dfrac{L^2}{\pi\hbar}\omega_cm$。$k_z$ 准连续 $\to$ 求和化为积分：

$$
F=-\frac{L^3}{\pi^2}\frac m{\hbar^2}\mu_BB\,k_BT\sum_n\int_{-\infty}^{+\infty}\ln\Big[1+e^{-\frac{E(n,k_z)-E_F^0}{k_BT}}\Big]\mathrm dk_z .
$$

高温近似 $\mu_BB\ll kT$：

$$
M=-\frac1V\Big(\frac{\partial F}{\partial B}\Big)_{T,V}=-\frac13N(E_F^0)\mu_B^2B,\qquad \chi_{\rm Landau}=-\frac13N(E_F^0)\mu_B^2=-\frac12\,\frac{N_A\mu_0\mu_B^2}{kT_F},
$$

大小为 Pauli Paramagnetism 的 $-1/3$。$1\,$K $\sim$ $1\,B$，可有 $T_B\ll T\ll T_F$。

> **【简并自由电子的总磁化率】**
> 
> $$\chi=\underbrace{\chi_{\rm Pauli}}_{\text{自旋部分}}+\underbrace{\chi_{\rm Landau}}_{\text{轨道部分}}=\frac{N_A\mu_0\mu_B^2}{kT_F}\qquad(kT\gg\mu_BB),$$
>
> 对于常温成立。**竟与估计一致！**
>

## 非简并载流子的顺磁 & 抗磁

FD 分布 $\to$ MB 分布。直接借 Section 3，取 $J=\tfrac12$，$g_J=2$：

$$
M=N_AJg_J\mu_BB_J(x)=N_A\mu_BB_{1/2}(x)=N_A\mu_B\tanh\Big(\frac{\mu_BB}{k_BT}\Big).
$$

高温 $\mu_BB\ll k_BT$（$T\gg1\,$K），$\tanh\big(\frac{\mu_BB}{k_BT}\big)\approx\frac{\mu_BB}{k_BT}$，从而顺磁磁化率变为

$$
\chi=\frac{N_A\mu_0\mu_B^2}{kT}\qquad\text{（Curie Thm，Sec.~3 的简化版）}.
$$

回顾 Sec. 3：$B_J(x)=\frac{2J+1}{2J}\coth\big(\frac{2J+1}{2J}x\big)-\frac1{2J}\coth\big(\frac1{2J}x\big)$，$\bar\mu=Jg_J\mu_B\frac{\partial}{\partial x}\ln Z=Jg_J\mu_BB_J(x)$，$x=\frac{Jg_J\mu_BB}{k_BT}$，摩尔磁化强度 $\mu_M=N_AJg_J\mu_BB_J(x)$，$x$ 很小时即 Curie Thm。

非简并载流子的抗磁性也可由自由能求得。Boltzmann 统计下 $F=-kTN_AV\ln Z$。（Review：简并自由电子气 $F=-k_BT\sum_{n,k_z}D_{n,k_z}\ln\big[1+e^{-\frac{E(n,k_z)-E_F}{k_BT}}\big]$；$E(n,k_z)\gg E_F$ 时便是 MB 统计。）

$$
Z=\sum_{n,k_z}D_{n,k_z}\exp\Big(-\frac{E(n,k_z)}{k_BT}\Big).
$$

同样化为准连续、积分：

$$
\begin{aligned} Z&=\frac{L^3}{\pi^2}\frac m{\hbar^2}\mu_BB\sum_{n=0}^\infty\int_{-\infty}^{+\infty}\exp\Big[-\frac{(n+\frac12)\hbar\omega_c+\frac{\hbar^2k_z^2}{2m}}{kT}\Big]\mathrm dk_z =A\mu_BB\sum_{n=0}^\infty\exp\Big(-\Big(n+\frac12\Big)\frac{2\mu_BB}{kT}\Big)\\ &=\frac A2\mu_BB\frac1{\sinh\big(\frac{\mu_BB}{kT}\big)}. \end{aligned}
$$

$\mathrm dk_z$ 占据多少相空间？ 从而

$$
M=-\frac1V\Big(\frac{\partial F}{\partial B}\Big)_{T,V}=k_BTN_A\frac{\partial}{\partial B}(\ln Z)=-N_A\mu_B\Big[\coth\Big(\frac{\mu_BB}{kT}\Big)-\frac{kT}{\mu_BB}\Big].
$$

**Langevin 函数**（Langevin function） $L(x)=B_{J\to\infty}(x)=\coth x-\dfrac1x$；$x\ll1$ 时 $L(x)\approx\tfrac13x$。则高温极限下

$$
M\approx-\frac13N_A\mu_B\frac{\mu_BB}{kT}.
$$

又是 $\chi_{\text{顺}}=-3\chi_{\text{抗}}$。（这在 $\mu_BB\ll kT$、$T\gg1\,$K 时对 FD/MB 分布均成立！）

## 5　铁磁（表征相互作用？）

实验上：$T< T_c$ 自发磁化；$T>T_c$，$\chi=\dfrac{C}{T-\theta}$，且顺磁居里温度 $\theta$ 一般略大于铁磁居里温度 $T_c$。

## 外斯分子场理论

一个磁矩感受到的场

$$
\vec B=\vec B_{\rm ext}+\underbrace{\vec B_{\rm molecule}}_{\text{其他分子提供}}=\vec B_{\rm ext}+\gamma\vec M ,
$$

平均场近似：分子场正比于周围的磁化强度。从而 $U=-\vec\mu\cdot\vec B\neq-\vec\mu\cdot\vec B_{\rm ext}$。

磁化方程 $\to$ **超越方程**（transcendental equation）：

$$
\left\{\begin{aligned} M(T)&=N_AJg_J\mu_BB_J(x),\\ M(T)&=\frac{k_BT}{\gamma Jg_J\mu_B}x-\frac{B_{\rm ext}}{\gamma}. \end{aligned}\right.
$$

![图 4](/posts/solid-magnetism-guide/fig_4.png)

$T$ 较大时，顺磁性：

$$
\chi=\frac{N_A\mu_0\mu_J^2/3k}{T-T_c},
$$

成立于高温，这样交点离原点近，可以用线性近似。但无法区分 $T_c$ & $\theta$。

经典电磁理论无法解释 $\gamma$！近邻磁矩的磁场 $\sim\dfrac{\mu_B}{a^3}\sim10^3\,$Gs；实验分子场系数

$$
\gamma=\frac{3k_BT_c}{N_AJ(J+1)(g_J\mu_B)^2}
$$

对应磁场 $\sim10^3\,$T。经典电磁作用太弱！

## Heisenberg 交换场

Heisenberg 交换场 $\leftarrow$ 全同粒子交换作用；Heisenberg Model，or **局域电子模型**（localized-electron model）。用 $\vec S_i\cdot\vec S_j$ 表示相互作用能：

$$
U=-2J_e\vec S_i\cdot\vec S_j=\begin{cases}-J_e\hbar^2, & \uparrow\uparrow\\ \ \ J_e\hbar^2, & \uparrow\downarrow\end{cases}
$$

若 $\uparrow\uparrow$ 稳定，$J_e>0$，铁磁基态；若 $\uparrow\downarrow$ 稳定，此为**成键态**（bonding state），有 $J_e<0$。

对于 2 格点上的磁性离子，其中有多种磁矩来源。交换能应为

$$
U=-2J_e\sum_{i,j}\vec S_{1i}\cdot\vec S_{2j}=-2J_e\Big(\sum_i\vec S_{1i}\Big)\cdot\Big(\sum_j\vec S_{2j}\Big),
$$

第一步假定所有电子交换积分相同（相距足够远）；第二步假定 Hund 耦合。

铁磁体 $\to$ 最近邻：

$$
U_{\rm ex}=-2J_e\vec S_0\cdot\sum_{i=1}^z\vec S_i=-\Big(\frac{2J_e\hbar^2}{g_s^2\mu_B^2}\sum_{i=1}^z\vec\mu_i\Big)\cdot\vec\mu_0 ,
$$

$z$：配位数（只有电子磁矩）。括号内即内场 $=\gamma\vec M$。从而

$$
\gamma\vec M=\frac{2J_e\hbar^2}{g_s^2\mu_B^2}\sum_{i=1}^z\vec\mu_i=\frac{2J_e\hbar^2}{g_s^2\mu_B^2}z\bar{\vec\mu},\qquad \gamma\vec M=\gamma N_A\bar{\vec\mu}\ (\text{mol 磁矩})
$$

$$
\Rightarrow\quad \gamma=\frac{2zJ_e\hbar^2}{N_A(g_s\mu_B)^2}.
$$

与唯象 $+$ 实验给出的 $\gamma=\dfrac{3k_BT_c}{N_AJ(J+1)(g_J\mu_B)^2}$ 对比，取 $J=S$：

> **【Heisenberg 交换与居里温度】**
> 
> $$k_BT_c=\frac23z\,[S(S+1)]\,J_e\hbar^2$$
>
> 是合理的！$T_c\sim1000\,$K，$k_BT_c\sim0.086\,$eV，$J_e\hbar^2\sim0.1\,$eV。
>

交换作用实质：Pauli Principle $\to$ 自旋不同 $\to$ 空间波函数不同 $\to$ Coulomb 相互作用不同。$J_e>0$、$J_e<0$ 的根本原因？

## 磁滞现象（$T< T_c$）

![图 5](/posts/solid-magnetism-guide/fig_5.png)

有 $E'$、$E$ 两个稳定解；假设 $E$ 能量高于 $E'$。

但是外斯的矫顽场理论是错的：低温下 $B_c/\gamma=M(0)$，$B_c=\gamma M(0)$，比矫顽场大 $10^4\sim10^5$。

## Why it fails？

两个原因：磁各向异性、磁畴。

**磁各向异性** $\leftarrow$ 交换能有各向异性：存在一些易磁化方向。

![图 6](/posts/solid-magnetism-guide/fig_6.png)

外斯理论假定状态之间有极弱势垒，在临界点之前不会改变；但外斯理论各向同性，无势垒。

反转：易磁化 $\to$ 难磁化 $\to$ 易磁化，从而有势垒（$\ll$ 分子场），从而有合理的矫顽力。（此过程可逆！）

**磁畴.** 每个区域沿各自的易磁化方向。

![图 7](/posts/solid-magnetism-guide/fig_7.png)

根本原因：自发磁化的静磁能

$$
w_m=\frac{B^2}{2\mu_0},\qquad W=\frac1{2\mu_0}\int B^2\,\mathrm dV\ \longrightarrow\ \text{2 个反向畴，}W\text{ 减小一半}.
$$

磁畴大小 $\to$ 取决于 Bloch 壁能、弹性应力能、静磁能之间的均衡。外加磁场后磁畴合并（不可逆）。 大块样品，磁畴边界移动 $\to$ 进一步降低矫顽场。

之前解释了磁畴、磁各向异性对外斯理论的修正，从而解释磁滞效应；Heisenberg 对分子场强度的修正。

## 6　铁磁自旋波

还有问题：1⃝ $\theta>T_c$ 在外斯平均场中无法解释；2⃝ 低温磁化。

## 低温磁化的问题

e.g. $N$ 个 Spin $\tfrac12$：

$$
M(T)=N_AJg_J\mu_BB_J(x)=N_A\mu_B\tanh x,\qquad x=\frac{Jg_J\mu_B}{k_BT}B\ \overset{B_{\rm ext}=0}{=\!=}\ \frac{Jg_J\mu_B\gamma M(T)}{k_BT}.
$$

从而 $x\gg1$ 的低温条件下

$$
\frac{M(T)}{M(0)}=\frac{e^x-e^{-x}}{e^x+e^{-x}}\approx1-2e^{-2x},\qquad \frac{\Delta M}{M(0)}\approx2e^{-2x}\propto e^{-\frac bT},
$$

$M(T)$ 指数式 $\to M(0)$。实验为 **Bloch $T^{3/2}$ 律**（Bloch $T^{3/2}$ law）：$\dfrac{\Delta M}{M(0)}=AT^{3/2}$。 因为平均场内仅有单粒子激发，无多体低能激发。

![图 8](/posts/solid-magnetism-guide/fig_8.png)

## 平均场理论的临界指数

临界点 $T_c$ 的临界行为，仍为 $N$-Spin $\tfrac12$ System。

![图 9](/posts/solid-magnetism-guide/fig_9.png)

$T_c$ 附近 $\tanh x\approx x-\dfrac{x^3}3$，从而

$$
\left\{\begin{aligned} M(T)&=M(0)\tanh x\approx M(0)\Big(x-\frac{x^3}3\Big),\qquad M(0)=N\mu_B\ (\text{饱和}),\\ x&=\frac{\mu_B}{k_BT}B\ \overset{B_{\rm ext}=0}{=\!=}\ \frac{M(T)}{M(0)}\frac{T_c}{T}. \end{aligned}\right.
$$

联立得无外场的磁化：

$$
\frac{M(T)}{M(0)}=\Big[\frac{M(T)}{M(0)}\frac{T_c}T\Big]-\frac13\Big[\frac{M(T)}{M(0)}\frac{T_c}T\Big]^3,\qquad \Big[\frac{M(T)}{M(0)}\Big]^2\approx3\Big(\frac T{T_c}\Big)^3\Big(\frac{T_c}T-1\Big),
$$

> **【平均场临界指数】**
>
> $M(T)\propto(T_c-T)^{1/2}$，$\beta=\tfrac12$；但实验上 $\beta_{\text{铁磁}}\approx0.33$。
>
> 高温 $\to T_c$：$\chi=\dfrac{C}{T-T_c}\propto\dfrac1{(T-T_c)^\alpha}$，外斯平均场 $\alpha=1$，实验 $\alpha=1.33$；且 $T\gg T_c$ 为 $\chi=\dfrac{C}{T-\theta}$，$\theta\neq T_c$。

**根本原因：忽略涨落！**

## 低能集体激发：铁磁自旋波

可能涨落到低能激发态。

![图 10](/posts/solid-magnetism-guide/fig_10.png)

**1D Heisenberg Model.** 之前的 Heisenberg 交换能（n.n.）：

$$
H_{\rm ex}=-2J\sum_{l=1}^N\vec S_l\cdot\vec S_{l+1}=-J\sum_l\vec S_l\cdot(\vec S_{l-1}+\vec S_{l+1}).
$$

将 $\vec S_l$ 作为经典矢量处理，$\vec S_l\cdot\vec S_{l+1}=S^2\hbar^2$（全部同向排列），其总能 $U_0=-2NJS^2\hbar^2$（$2N$ 对）。

- 基态：$\uparrow\uparrow\uparrow\uparrow\cdots\uparrow\uparrow$；

- 第一激发态：$\uparrow\uparrow\uparrow\downarrow\cdots\uparrow\uparrow$？$\Delta E=8JS^2\hbar^2$（2 对变化，$2S^2\hbar^2\times2$）。

- What about（作且 Classicalize）  ？ 每对近邻作用只加一点，最后比 $8JS^2\hbar^2$ 低得多。

## Dispersion of Spin Wave

$$
\frac{\mathrm d\vec S_l}{\mathrm dt}=\frac i\hbar J\sum_{l'}\big[\vec S_l,\ \vec S_{l'}\cdot(\vec S_{l'-1}+\vec S_{l'+1})\big],
$$

下标不同对易，相同分量对易。由对易关系，写成分量：

$$
\begin{aligned} \frac{\mathrm dS_l^x}{\mathrm dt}&=\frac i\hbar J\sum_{l'}\Big\{\big[S_l^x,\ S_{l'}^y(S_{l'-1}^y+S_{l'+1}^y)\big]+\big[S_l^x,\ S_{l'}^z(S_{l'-1}^z+S_{l'+1}^z)\big]\Big\}\\ &=2J\big[S_l^y(S_{l-1}^z+S_{l+1}^z)-S_l^z(S_{l-1}^y+S_{l+1}^y)\big], \end{aligned}
$$

$(x,y,z)$ 轮换。

非线性 $\longrightarrow$ 考虑低温（线性化）：$S^x,S^y\ll S^z$，$S^z\approx\hbar S$ 近似。

$$
\left\{\begin{aligned} \frac{\mathrm dS_l^x}{\mathrm dt}&=2J\hbar S\,(2S_l^y-S_{l-1}^y-S_{l+1}^y),\\ \frac{\mathrm dS_l^y}{\mathrm dt}&=-2J\hbar S\,(2S_l^x-S_{l-1}^x-S_{l+1}^x),\\ \frac{\mathrm dS_l^z}{\mathrm dt}&=0 . \end{aligned}\right.
$$

取自旋波解 $S_l^z=S$，$S_l^x=u\,e^{i(qla-\omega t)}$，$S_l^y=v\,e^{i(qla-\omega t)}$，代入方程：

$$
-i\omega u=2J\hbar S(2-e^{-iqa}-e^{iqa})v=4J\hbar S(1-\cos qa)v,\qquad -i\omega v=-4J\hbar S(1-\cos qa)u .
$$

非零解 $\to$ $\begin{vmatrix} i\omega & 4J\hbar S(1-\cos qa)\\ -4J\hbar S(1-\cos qa) & i\omega\end{vmatrix}=0$。

> **【Dispersion Equ.】**
> 
> $$\omega(q)=4J\hbar S(1-\cos qa).$$
>

$\omega(q)$ 波 $\to$ 等效为**磁振子**（magnon），有自旋波量子 $\hbar\omega(q)$。发现仅当 $q=\pi/a$ 有 $\hbar\omega(q)=8J\hbar^2S$，与 $\uparrow\uparrow\downarrow\uparrow\uparrow\cdots$ 相同； 则 $q\in1$BZ 中一般 $q$ 能量更低。$q$ 取分立值（有限/周期边界）。用 BE 统计：$\langle n(q)\rangle=\dfrac1{e^{\hbar\omega(q)/kT}-1}$。

![图 11](/posts/solid-magnetism-guide/fig_11.png)

**谱密度**（spectral density）：

$$
\rho(\omega)=\frac1{(2\pi)^3}\int\frac{\mathrm dS_\omega}{|\nabla_q\omega(\vec q)|}=\frac1{4\pi^2}\Big(\frac1{2J\hbar Sa^2}\Big)^{3/2}\omega^{1/2}.
$$

从而 $\bar E=\int_0^\infty\hbar\omega\,\rho(\omega)\langle n(\omega)\rangle\mathrm d\omega=AT^{5/2}$，比热 $C_V=\dfrac{\partial\bar E}{\partial T}\propto T^{3/2}$。

考虑磁化率：

$$
\sum_q\langle n(\vec q)\rangle=\frac1{4\pi^2}\Big(\frac1{2J\hbar Sa^2}\Big)^{3/2}\int_0^\infty\frac{\omega^{1/2}}{e^{\hbar\omega/kT}-1}\mathrm d\omega =\frac1{4\pi^2}\Big(\frac{kT}{2J\hbar^2Sa^2}\Big)^{3/2}\int_0^\infty\frac{\sqrt x\,\mathrm dx}{e^x-1}\propto T^{3/2},
$$

$$
\frac{\Delta M}{M(0)}=\frac{\sum_q\langle n(q)\rangle}{NS}\propto T^{3/2},
$$

从而满足 Bloch $3/2$ 率。

## 7　局域磁矩 $\to$ 巡游磁矩

Heisenberg 局域磁矩 $\to$ 解释分子场（及强度）；$\to$（自旋波，低能激发）解释临界现象。

When it fails？饱和磁矩 $Jg_J\mu_B$，铁磁 $2S\mu_B$，但实验不符！

局域电子 $\longrightarrow$ **非局域的能带电子**（itinerant band electrons）（3d 电子如同 4s 价电子一样巡游）：铁磁磁性来源。

**交换劈裂：$\uparrow$、$\downarrow$ 子带分裂**，类似自由电子气。

![图 12](/posts/solid-magnetism-guide/fig_12.png)

净磁矩 $\propto$ Fermi 面附近的 DOS：

$$
M=N(E_F^0)\mu_B^2(B+\gamma M)
$$

（之前顺磁未引入分子场；相互作用 MF 近似）。解得

$$
M=\frac{\mu_B^2N(E_F^0)}{1-\gamma\mu_B^2N(E_F^0)}B,\qquad \chi=\frac{\mu_0M}{B}=\frac{\chi_P^0}{1-\gamma\mu_B^2N(E_F^0)},
$$

$\chi_P^0$：自由电子气的 Pauli 顺磁性。

$\gamma$ 与电子间 Coulomb 作用有关，$U=2\gamma\mu_B^2$：

> **【Stoner 判据】**
> 
> $$\chi=S\chi_P^0,\qquad S=\frac1{1-\frac12UN(E_F^0)}\quad\text{（Stoner factor）}.$$
>
> 当 $1-\frac12UN(E_F^0)=0$ 时（Stoner 判据），顺磁不再成立 $\to$ 铁磁态。
>

到此为止，只是应用分子场修正 Pauli 顺磁性（用 Pauli 顺磁性是因为是巡游电子）。

![图 13](/posts/solid-magnetism-guide/fig_13.png)

局域磁矩的铁磁 Model：$T=0$ 时，$\uparrow\uparrow\uparrow\cdots\uparrow$ 均同向排列。 退局域化的 d、s 轨道交叠，自发磁化强度减小（s 带 $N(E_F)$、$U$ 小 $\to$ 顺磁更稳定），可用能带 Model 求磁矩。

## 8　自旋输运

相比电荷输运，自旋输运 $\sim$ nm（此范围自旋不变）。

## 1⃝ 电子隧穿电导

![图 14](/posts/solid-magnetism-guide/fig_14.png)

隧穿概率

$$
T(E)=\frac{16E(\phi-E)}{\phi^2}\exp\Big(-\frac{2d}\hbar\sqrt{2m(\phi-E)}\Big).
$$

加上偏压：费米能有相对位移。总电流

![图 15](/posts/solid-magnetism-guide/fig_15.png)

$$
\begin{aligned} I(V)&=(-e)\int N_1(E)f(E)N_2(E-eV)[1-f(E-eV)]T(E)\,\mathrm dE\\ &\quad-(-e)\int N_2(E-eV)f(E-eV)N_1(E)[1-f(E)]T(E)\,\mathrm dE\\ &=(-e)\int N_1(E)N_2(E-eV)\,[f(E)-f(E-eV)]\,T(E)\,\mathrm dE , \end{aligned}
$$

$N(E)$：DOS，$f(E)$：FD 分布。低压下 $eV\ll E_F$，有 $f(E)-f(E-eV)\approx\Big(\dfrac{\partial f}{\partial E}\Big)eV$，$-\dfrac{\partial f}{\partial E}\approx\delta(E-E_F)$。从而

$$
I(V)=T(E_F)N_1(E_F)N_2(E_F)e^2V ,
$$

低压遵从 Ohm 定律，隧穿电流与自旋无关。

## 2⃝ 自旋极化（并非 $50\%\uparrow$、$50\%\downarrow$）

之前考虑正常金属。若设为铁磁金属，电子能带劈裂。

![图 16](/posts/solid-magnetism-guide/fig_16.png)

> **【自旋极化率】**
> 
> $$P=\frac{N_\uparrow(E_F)-N_\downarrow(E_F)}{N_\uparrow(E_F)+N_\downarrow(E_F)}.$$
>

$E_F$ 不同，$P$ 不同，如图。则电子有一定极化率：$P(\mathrm{Fe})=40\%$，$P(\mathrm{Co})=34\%$，$P(\mathrm{Ni})=11\%$。

由于 3d、4s 交叠，可能有 s 电子极化，并以 s 电子作媒介产生 d 电子的交换作用。磁性隧道结。

## 3⃝ 自旋相关隧穿电导

绝缘层厚度 $d\ll$ 自旋扩散长度时，隧穿还要考虑 Pauli 原理。

![图 17](/posts/solid-magnetism-guide/fig_17.png)

低偏压 $eV\ll E_F$：

$$
\begin{aligned} I_P&=T(E_F)\big[N_{1\uparrow}(E_F)N_{2\uparrow}(E_F)+N_{1\downarrow}(E_F)N_{2\downarrow}(E_F)\big]e^2V,\\ I_A&=T(E_F)\big[N_{1\uparrow}(E_F)N_{2\downarrow}(E_F)+N_{1\downarrow}(E_F)N_{2\uparrow}(E_F)\big]e^2V . \end{aligned}
$$

对应电阻：

$$
\begin{aligned} &\text{平行磁化}\quad &R_P&=\frac V{I_P}=\Big\{T(E_F)\big[N_{1\uparrow}N_{2\uparrow}+N_{1\downarrow}N_{2\downarrow}\big]e^2\Big\}^{-1},\\ &\text{反平行磁化}\quad &R_A&=\frac V{I_A}=\Big\{T(E_F)\big[N_{1\uparrow}N_{2\downarrow}+N_{1\downarrow}N_{2\uparrow}\big]e^2\Big\}^{-1} \end{aligned}
$$

（各 $N$ 均取在 $E_F$）。有 $R_P< R_A$：反平行磁化时，多数占据 $\to$ 少数空态。

> **【隧道磁电阻（TMR）】**
> 
> $$\mathrm{TMR}=\frac{R_A-R_P}{R_P}=\frac{2P_1P_2}{1-P_1P_2},$$
>
> 相比 DOS 偏离前，电阻变化率。
>

## 4⃝ 自旋阀

在磁性隧道结两侧放不同矫顽力（高、低）的磁性材料：

1.  强场 $\to$ 平行磁化，$R_P$；$\downarrow$ 电阻变大

2.  弱反向场 $\to$ 低 $H_c$ 材料反向磁化，$R_A$；$\downarrow$ 电阻变小

3.  强反向场 $\to$ 平行磁化，$R_P$。

磁敏感器件，e.g. 磁记录读出头。
