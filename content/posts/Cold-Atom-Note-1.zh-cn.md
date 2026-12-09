---
title: "🥶冷原子物理Note(1)｜单原子光谱 & 二体问题"
date: 2021-12-02T12:25:35+08:00
draft: false
math: true
tags: ["Cold Atoms", "AMO Physics", "Condensed Matter", "Handwritten Notes"]
categories: ["Physics Notes"]
---

很久没有更新手写笔记了，这次是翟荟老师课上的手写笔记。

<!--more-->

由于高研院空调+座位太舒服，经常出现笔记断片的现象，请见谅😅

本次笔记主要是冷原子物理的基础部分，包括光速复习原子分子物理中的单原子光谱以及一般二体问题的处理方法～

之后复习一下争取整理的更简明一些～💪

**手写原稿 PDF：**[coldatom_01_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/coldatom_01/coldatom_01_handwritten.pdf)

**LaTeX 排版 PDF：**[coldatom_01_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/coldatom_01/coldatom_01_latex.pdf)

> 原文发表于知乎：<https://zhuanlan.zhihu.com/p/440330055>

---

2021-09-13

## 课程概览

冷原子 $\to$ 量子多体 $\to$ <strong>How to use QM?</strong>Prerequisite：量子 / 统计，二次量子化。

1.  Atomic Physics Basics（原子物理基础）

2.  Bosonic System（BEC）

3.  Fermionic System（BCS）

4.  Lattice Model（晶格模型）

主线：Symmetry / Universality。

课程安排：第 16 周，20 道选择题（A/B/C），随堂小测；作业按章（each chapter），与考试同时提交（中间 or 结束）。 考试 $+$ 作业 $\xrightarrow{\text{一定比例}}$ 成绩。

## 1　单个原子（A single particle）

电子 $e^-$ 绕原子核（nucleus）运动。关注各种相互作用的能量尺度：**能量尺度分离**（separation of energy scales）。

$$
\text{(1) Coulomb interaction}\ \xrightarrow{\ >10^{3}\ }\ \text{(2) SOC}\ \xrightarrow{\ >10^{3}\ }\ \text{(3) Hyperfine interaction}
$$

SOC 即 spin–orbit coupling；相邻两者的能量尺度相差 $10^3$ 以上。Large separation! 可以逐一讨论（discuss one by one）。

## 1.1　Coulomb 相互作用

包括 原子核–$e^-$ 与 $e^-$–$e^-$ 两部分（energy scale：eV，$\sim10^{14}$ Hz）。

**(a) 原子核–$e^-$ 相互作用.** **中心力场**（central force field）：

$$
H_0=-\frac{\hbar^2\nabla^2}{2m^*}-\frac{Ze^2}{r}.
$$

Symmetry of Hamiltonian / wavefunction：对称操作 $\hat T$ 下

$$
H\xrightarrow{\ \hat T\ }H,\qquad \psi\xrightarrow{\ \hat T\ }e^{i\alpha}\psi .
$$

本征态的对称性 $\le$ Hamiltonian 的对称性。

- $|100\rangle$（$|n\,l\,m\rangle$）：球形 wavefunction，与 Hamiltonian 对称性相同，无简并。

- $|21m\rangle$，$m=+1,0,-1$：哑铃形 wavefunction，与 Hamiltonian 对称性不同，有简并。

$E=E(n,l)$ 实际仅与 $n$ 有关 $\Longrightarrow$ $1/r$ potential $\to$ $SO(4)$ symmetry。

![图 1](/posts/cold-atom-note-1/fig_1.png)

**(b) $e^-$–$e^-$ 相互作用.**

\(1\) **屏蔽**（screening）（库仑屏蔽）：内层电子 $-(Z-1)e$ 屏蔽核电荷 $+Ze$。远处（$r>r_\infty$）的电子感受到 $-k/r$，近处感受到 $-Ze/r$。

![图 2](/posts/cold-atom-note-1/fig_2.png)

Considering screening：$E_p>E_s$，s / p 轨道不再简并。$e^-$–$e^-$ interaction 解除不同 $l$ 的简并。

![图 3](/posts/cold-atom-note-1/fig_3.png)

\(2\) 两个电子：

- 1 个轨道、2 个 $e^-$：只能自旋相反，singlet，$S_{\rm tot}=0$。

- 2 个轨道、2 个 $e^-$：可以是 triplet state，$|\uparrow\uparrow\rangle$，$|\uparrow\downarrow\rangle+|\downarrow\uparrow\rangle$，$|\downarrow\downarrow\rangle$；此时 spatial component antisymmetric：

$$
\big[\psi_1(r_1)\psi_2(r_2)-\psi_1(r_2)\psi_2(r_1)\big]\xrightarrow{\ r_1\to r_2\ }0,
$$

空间部分在两电子靠近时趋于 0，Coulomb 排斥能更小。

![图 4](/posts/cold-atom-note-1/fig_4.png)

> <strong>【</strong>洪特规则<strong>（Hund’s rule）】</strong>
>
> 2 个轨道、2 个电子：$E_{\rm triplet}$ 更小（自旋平行、空间反对称）。

## 1.2　自旋–轨道耦合（SOC）

Hamiltonian 中的 $\vec S\cdot\vec L$ 项，$\sim10^{-3}$ eV，$\sim10^{11}$ Hz。

2 $e^-$ system：$\alpha_1\vec s_1\cdot\vec l_1+\alpha_2\vec s_2\cdot\vec l_2$。

Coulomb interaction 给出 $S=0$ 与 $S=1$ 的劈裂（$\sim1$ eV，$S=1$ 在下）。库仑作用中洪特规则已将 $S_{\rm tot}$ 锁定，用 $\vec S_{\rm tot}$（$\vec S$）表示。 令 $\vec S=\vec s_1+\vec s_2$，$\vec L=\vec l_1+\vec l_2$：

$$
\alpha_1\vec s_1\cdot\vec l_1+\alpha_2\vec s_2\cdot\vec l_2=\eta\,\vec S\cdot\vec L+(\cdots),
$$

其中 $\eta\,\vec S\cdot\vec L$ doesn’t compete Hund’s rule，而余项 $(\cdots)$ compete Hund’s rule。

$$
\vec J=\vec j_1+\vec j_2=\vec S+\vec L\quad\text{守恒}.
$$

## 1.3　超精细相互作用（Hyperfine）

$\sim10^{-6}$ eV，$\sim10^{8}$–$10^{9}$ Hz。核自旋 $\vec I$（$\vec S_{\rm nucleus}$）breaks the conservation of A.M.（电子角动量 $\vec J$ 不再守恒）。

$$
\vec S\cdot\vec L=\tfrac12\big(\vec J^2-\vec S^2-\vec L^2\big)=\tfrac12\big[J(J+1)-S(S+1)-L(L+1)\big],
$$

$$
\alpha_1\vec S\cdot\vec I+\alpha_2\vec L\cdot\vec I=\alpha\,\vec J\cdot\vec I+\cdots,\qquad\text{余项 compete SOC.}
$$

## 2　碱金属与碱土金属

<strong></strong>碱金属<strong>（alkali metal）</strong>（H, Li, Na, K, Rb, Cs）。

- Ground state：$2s^1$，$S=\tfrac12$，$L=0$，${}^2S_{1/2}$。

- 1st excited state：$2p^1$，$S=\tfrac12$，$L=1$。SOC 劈裂为 ${}^2P_{1/2}$ 与 ${}^2P_{3/2}$（$\sim10^{-3}$ eV），对应 $D_1$、$D_2$ 线。

![图 5](/posts/cold-atom-note-1/fig_5.png)

<strong></strong>碱土金属<strong>（alkaline-earth metal）</strong>：$ns^2$，$S=0$，$L=0$（$\uparrow\downarrow$），球形波函数，基态为 ${}^1S_0$， 1st excited state：一个电子从 $s$ 激发到 $p$（$S=0$ 或 $1$，$L=1$）。

![图 6](/posts/cold-atom-note-1/fig_6.png)

${}^1P_1\to{}^1S_0$ 为直接偶极耦合，寿命短；${}^3P_J\to{}^1S_0$ 自旋不同，dipole forbidden，只能借 SOC 与 ${}^1P_1$ 混合（同 $J$）而衰变；${}^3P_0$ 只能借 hyperfine 混合，$\tau\to\infty$。

> **【Clock state】**
>
> ${}^3P_0$ 衰减慢，用于制备光钟，$\Delta\sim10^{-19}$ s。

## 3　原子与光的相互作用（Atom–light interaction）

碱金属：$L=1$、$S=\tfrac12$ 的能级由 SOC（fine structure）劈裂为 ${}^2P_{3/2}$（$J=\tfrac32$）与 ${}^2P_{1/2}$（$J=\tfrac12$），仍有简并 & hyperfine splitting； 基态 $S=\tfrac12$，$L=0$。

Hilbert space $\to\ |g\rangle,\ |e_1\rangle,|e_2\rangle,\dots$，投影算符

$$
P_g=|g\rangle\langle g|,\qquad P_e=\mathbb 1-|g\rangle\langle g| .
$$

$$
H_{\rm At}=E_{\rm ex}P_e+\alpha_f\,\vec S\cdot\vec L\qquad\text{（$\alpha_f\vec S\cdot\vec L$ 给出 $J=\tfrac12,\tfrac32$ 劈裂）}.
$$

电子在电磁场中：$\frac1{2m}(\vec p-\vec A)^2$。原子尺寸 $\ll$ 电磁波波长，$\vec A$ 只依赖于 $t$：

$$
H=\frac1{2m}\big(\vec p+e\vec A(t)\big)^2 .
$$

作幺正变换

$$
U=e^{-ie\vec A(t)\cdot\vec r/\hbar},\qquad \nabla U=\Big(-\frac{ie\vec A(t)}{\hbar}\Big)U ,
$$

则

$$
\begin{aligned}
U^\dagger HU&=\frac1{2m}\big[U^\dagger(\vec p+e\vec A(t))U\big]^2=\frac1{2m}\big[U^\dagger\vec pU+e\vec A\big]^2\\
&=\frac1{2m}\Big[\vec p-i\hbar\cdot\Big(-\frac{i}{\hbar}e\vec A(t)\Big)+e\vec A\Big]^2=\frac1{2m}\vec p^{\,2}.
\end{aligned}
$$

Schrödinger 方程随之变换：

$$
\begin{aligned}
&i\hbar\partial_t\psi=H\psi,\qquad U^\dagger(i\hbar\partial_t\psi)=U^\dagger HU(U^\dagger\psi)\\
\Rightarrow\ &i\hbar\partial_t(U^\dagger\psi)-i\hbar(\partial_tU^\dagger)\psi=(U^\dagger HU)(U^\dagger\psi).
\end{aligned}
$$

其中 $U^\dagger=e^{ie\vec A(t)\cdot\vec r/\hbar}$，$\vec E(t)=-\partial_t\vec A(t)$：

$$
\partial_tU^\dagger=\partial_t\big(\vec A(t)\cdot\vec r\big)\frac{ie}{\hbar}U^\dagger=-\vec E(t)\cdot\vec r\,\frac{ie}{\hbar}U^\dagger .
$$

于是

$$
\frac{\vec p^{\,2}}{2m}(U^\dagger\psi)=i\hbar\partial_t(U^\dagger\psi)-e\vec E(t)\cdot\vec r\,(U^\dagger\psi),
$$

$$
\Big[\frac{\vec p^{\,2}}{2m}+e\vec E(t)\cdot\vec r\Big](U^\dagger\psi)=i\hbar\partial_t(U^\dagger\psi).
$$

记 $e\vec r=\vec d$。由宇称：

$$
\langle g|\vec d|g\rangle=0\ \text{（s 波）},\quad \langle e|\vec d|e\rangle=0\ \text{（p 波中心对称）},\quad
\langle g|\vec d|e\rangle\neq0,\quad \langle e|\vec d|g\rangle\neq0 .
$$

$$
\hat H_d=\vec E\cdot\vec d=\sum_{j=x,y,z}d_jE_j^0\cos(\phi_j-\omega t).
$$

## 3.1　旋转波近似

<strong></strong>旋转波近似<strong>（rotating wave approximation, RWA）.</strong> 取

$$
\begin{aligned}
\hat U(t)=e^{-i\omega tP_e}&=1+(-i\omega t)P_e+\tfrac12(-i\omega t)^2P_e^2+\cdots\\
&\overset{P_e^n=P_e}{=\!=\!=}P_g+P_e\big(1+(-i\omega t)+\tfrac12(-i\omega t)^2+\cdots\big)=P_g+P_ee^{-i\omega t}.
\end{aligned}
$$

$$
U^\dagger H_dU=\big(P_g+P_ee^{i\omega t}\big)\Big[\sum_{j=x,y,z}\hat d_jE_j^0\,\frac{e^{i(\phi_j-\omega t)}+e^{-i(\phi_j-\omega t)}}{2}\Big]\big(P_g+P_ee^{-i\omega t}\big).
$$

利用 $\langle g| d|g\rangle=0$，$\langle e| d|e\rangle=0$：

$$
\begin{aligned}
U^\dagger H_dU&=P_g\Big(\sum_jd_jE_j^0\,\frac{e^{i(\phi_j-2\omega t)}+e^{-i\phi_j}}{2}\Big)P_e
+P_e\Big(\sum_jd_jE_j^0\,\frac{e^{i\phi_j}+e^{-i(\phi_j-2\omega t)}}{2}\Big)P_g .
\end{aligned}
$$

含 $2\omega t$ 的项是高频振荡，取时间平均后为 0。旋转波近似下

$$
P_g\Big(\sum_jd_jE_j^0\frac{e^{-i\phi_j}}{2}\Big)P_e+P_e\Big(\sum_jd_jE_j^0\frac{e^{i\phi_j}}{2}\Big)P_g .
$$

定义 $\mathcal E_j=E_j^0e^{i\phi_j}$，则

$$
\hat H_d\approx\frac12\sum_{j=x,y,z}\big(\mathcal E_j^*P_gd_jP_e+\mathcal E_jP_ed_jP_g\big).
$$

作幺正变换后，时间依赖被放到了 $U$ 中。

<strong></strong>失谐<strong>（detuning）.</strong> $\Delta=E_{\rm ex}-\hbar\omega$。从量子光学看，二阶过程有两条路径：

![图 7](/posts/cold-atom-note-1/fig_7.png)

在微扰中 $\dfrac{\langle 0|\hat V|n\rangle\langle n|\hat V|0\rangle}{E_n-E_0}$：中间态本身不满足能量守恒，但在 quantum 系统中仍可能发生。 Rotating wave approx. $\to$ 物理上将能量不守恒的过程去掉。

## 3.2　有效 Hamiltonian

$$
H_d=\vec E\cdot\vec d=\sum_{j=x,y,z}d_jE_j^0\cos(\phi_j-\omega t)\approx\frac12\sum_{j=x,y,z}\big(\mathcal E_j^*P_gd_jP_e+\mathcal E_jP_ed_jP_g\big).
$$

二阶微扰（2nd perturbation）：

$$
H_{\rm eff}=-P_g\hat H_dP_e\hat H_{\rm At}^{-1}P_e\hat H_dP_g=-\frac14\sum_{i,j}\mathcal E_i^*\big[d_i\hat H_{\rm At}^{-1}d_j\big]\mathcal E_j,
\qquad D_{ij}\equiv d_i\hat H_{\rm At}^{-1}d_j .
$$

$\mathcal E_i^*,\mathcal E_j$：光的性质（偏振）；$D_{ij}$：atom 性质。

$\Delta=E_{\rm ex}-\hbar\omega$。在 QFT 中，激发态有寿命 $\to E_{\rm ex}\in\mathbb C$。

## Review：Atom–light interaction

$$
\hat H=\underbrace{\hat H_A}_{\text{atom}}+\underbrace{\hat H_d}_{\text{dipole}},\qquad \hat{\vec d}=-e\hat{\vec r},
$$

$$
\left\{\begin{aligned}
\hat H_A&=E_{\rm ex}\hat P_e+\alpha_f\vec S\cdot\vec L\\
\hat H_d&=\sum_{j=x,y,z}\hat d_j\cdot E_j^0\cos(\omega t-\phi_j)
\end{aligned}\right.
\qquad\text{（$E_j^0$ amplitude，$\omega$ freq.，$\phi_j$ phase）}
$$

旋转波近似（RWA）后：

$$
\left\{\begin{aligned}
\hat H_A&=\Delta P_e+\alpha_f\hat{\vec S}\cdot\hat{\vec L},\qquad \Delta=E_{\rm ex}-\hbar\omega\ \text{（detuning）}\\
\hat H_d&=\frac12\sum_{j=x,y,z}\big(\mathcal E_j^*P_gd_jP_e+\text{h.c.}\big),\qquad \mathcal E_j=E_j^0e^{i\phi_j}
\end{aligned}\right.
$$

**例 1** 偏振　 linear polarized light $\vec{\mathcal E}=\hat e_x$；$\vec{\mathcal E}=\frac1{\sqrt2}E_0(\hat e_x+\hat e_y)$；$\vec{\mathcal E}=\frac1{\sqrt2}E_0(\hat e_x+i\hat e_y)$（圆偏振）。

![图 8](/posts/cold-atom-note-1/fig_8.png)

**From quantum optics view.** $|g\rangle|N\rangle\to|e\rangle|N-1\rangle\to|g\rangle|N\rangle$（能量分母 $E_{\rm ex}-\hbar\omega$）与 $|g\rangle|N\rangle\to|e\rangle|N+1\rangle\to|g\rangle|N\rangle$（能量分母 $E_{\rm ex}+\hbar\omega$）；后者 neglect when $E_{\rm ex}\sim\hbar\omega$。

> **【二阶微扰 $\to$ 有效 Hamiltonian】**
> 
> $$\hat H_{\rm eff}=-P_g\hat H_dP_e\hat H_A^{-1}P_e\hat H_dP_g=-\frac14\sum_{i,j=x,y,z}\mathcal E_i^*D_{ij}\mathcal E_j ,$$
>
> 两端的 $P_g=|g\rangle\langle g|$ 是投影（projection）。
>

**Simplified cases.**

1.  $\alpha_f=0$（no SOC）：$D_{ij}\propto\delta_{ij}$，则 $\hat H_{\rm eff}=-\frac14\mathcal E_i^*D_{ij}\mathcal E_j=u_s|E|^2$，scalar potential。

2.  $\alpha_f\neq0$：处理 $P_e\hat H_A^{-1}P_e$，

$$
P_e\hat H_A^{-1}P_e=\frac{P_e^2}{\Delta P_e+\alpha_f\vec S\cdot\vec L}\ \xrightarrow{\ \alpha_f/\Delta\ll1\ }\ \frac1\Delta P_e-\frac{\alpha_f}{\Delta^2}\vec S\cdot\vec L ,
$$

then（$P_e=1-P_g$）

$$
D_{ij}=\underbrace{P_gd_i\frac1\Delta d_jP_g}_{\text{scalar potential}}-\frac{\alpha_f}{\Delta^2}P_gd_i(\hat{\vec S}\cdot\hat{\vec L})d_jP_g .
$$

第二项中

$$
\begin{aligned}
      P_gd_i(\hat{\vec S}\cdot\hat{\vec L})d_jP_g&=\underbrace{P_g(\hat{\vec S}\cdot\hat{\vec L})d_id_jP_g}_{=0}-P_g\big[\hat{\vec S}\cdot\hat{\vec L},d_i\big]d_jP_g
      \qquad(\hat{\vec S}\cdot\hat{\vec L}=\textstyle\sum_{l=x,y,z}S_lL_l)\\
      &=-\sum_{l=x,y,z}S_l\,P_g[L_l,d_i]d_jP_g,\qquad [L_l,d_i]=i\hbar\,\varepsilon_{lim}d_m .
      \end{aligned}
$$

> **【标量势与矢量势（$\alpha_f\neq0$，$\alpha_f/\Delta\ll1$）】**
> 
> $$H_{\rm eff}=\underbrace{u_s|E|^2}_{\text{scalar potential}}+\underbrace{iu_v\big(\vec{\mathcal E}^*\times\vec{\mathcal E}\big)}_{\text{vector potential}}\cdot\vec S .$$
>
> 标量势仅与振幅有关；矢量势与偏振态有关，linear polarized $\Rightarrow0$。 等效磁场 $\vec B_{\rm eff}=iu_v(\vec{\mathcal E}^*\times\vec{\mathcal E})$。
>

可以用来 simulate strong $\vec B$ field。Non-zero spin particle in twisting Zeeman field $\Longleftrightarrow$ AB effect。

## 4　二体相互作用（Chap. 2 Two-body interaction）

不再涉及原子内部结构，考虑原子（视为点粒子）间的 interaction。

- 电子间：Coulomb（带电）；

- 原子间：van der Waals（中性）。

![图 9](/posts/cold-atom-note-1/fig_9.png)

特点（feature）：

1.  **短程**（short range）：存在有限力程 $r_0$。

2.  **稀薄**（dilute）：粒子间（平均）距离 $d\gg r_0$。

3.  **低能**（low energy / ultracold）：原子动能 $\frac{\hbar^2k^2}{2m}$。力程对应的 energy scale

$$
\frac{\hbar^2}{mr_0^2}\gg\frac{\hbar^2k^2}{2m}\iff kr_0\ll1\quad\text{（德布罗意波长 }\gg\text{ 力程）}.
$$

Almost non-interacting!?

## 4.1　散射态的 Schrödinger 方程

约化质量（有效质量）$\bar m=m/2$：

$$
\Big[-\frac{\hbar^2}{2\bar m}\nabla^2+V(r)\Big]\psi=E\psi .
$$

**分波法**（partial wave method）（$m=0$）：

$$
\psi(\vec r)=\sum_{l=0}^{\infty}\frac{\chi_{kl}(r)}{kr}P_l(\cos\theta),\qquad\text{}\chi_{kl}\text{：径向波函数}.
$$

$k$ 表示能量，$E=\dfrac{\hbar^2k^2}{2\bar m}>0$，scattering state。 $\chi_{kl}$ 满足径向 Schrödinger 方程

$$
\chi_{kl}''(r)-\frac{l(l+1)}{r^2}\chi_{kl}+\frac{2\bar m}{\hbar^2}\big(E-V(r)\big)\chi_{kl}=0 .
$$

$l=0$（s 波）且 $r>r_0$（$V=0$）$\Rightarrow$ $\dfrac{d^2\chi_{k0}}{dr^2}+k^2\chi_{k0}=0$。令解为

$$
\chi_{k0}=\sin(kr+\delta_k)\qquad\text{（适用于大部分区域）},
$$

$\delta_k$ 为**散射相移**（scattering phase shift），与 scattering potential 的具体形式、与短程信息有关，由 boundary condition 决定。 短程作用信息全部保留在 $\delta_k$ 上。

Boundary condition at $r=r_0$：

$$
\frac{\chi'}{\chi}\Big|_{r=r_0}\Rightarrow\frac{k\cos(kr+\delta_k)}{\sin(kr+\delta_k)}\Big|_{r=r_0}\ \cong\ \frac{k}{\tan\delta_k}
=\frac{\chi'(r< r_0)}{\chi(r< r_0)}\Big|_{r\to r_0^-},
$$

“$\cong$”由 low-energy 假设 $kr_0\ll1$。

但 short-range $V(r)$ 很复杂。近似 $\bar V\gg\frac{\hbar^2k^2}{2m}$：s 波且 $|\bar V|\gg|E|$，径向方程中的 $\frac{l(l+1)}{r^2}$ 项和 $E$ 项都可略去。 从而 $\chi(r< r_0)$ 几乎与 $E$ 无关，于是

$$
\frac{\chi'(r< r_0)}{\chi(r< r_0)}\Big|_{r=r_0}=\text{Const}\equiv-\frac1{a_s}.
$$

> <strong>【</strong>散射长度<strong>（scattering length） $a_s$】</strong>
>
> 刻画散射的重要参量。Universality 的体现：少数 parameter $\to$ 一大类现象，无需关注短程势的细节。
> 
> $$a_s\ \text{相同}\ \to\ \delta_k\ \text{相同}\ \to\ \text{低能物理一样（universality）}.$$
>

## Review：Scattering length

2021-09-29

Hypothesis：(1) short range（$\exists\,r_0$）；(2) dilute（$\bar d\gg r_0$）；(3) low energy / ultracold（$kr_0\ll1$，$T=\frac{\hbar^2k^2}{2m}$）。

分波法，$l=0$，$r>r_0$：

$$
\psi_s=\frac{\sin(kr+\delta_k)}{kr},\qquad\text{}\delta_k\text{ 包含短程势的所有信息}.
$$

$\delta_k$ 由边界条件确定：

$$
\underbrace{\frac{\chi'}{\chi}\Big|_{r\to r_0^+}}_{=k\cot\delta_k\ (kr_0\ll1)}=\underbrace{\frac{\chi'}{\chi}\Big|_{r\to r_0^-}}_{=-1/a_s\ (|E|\ll V)} .
$$

> **【散射长度】**
> 
> $$k\cot\delta_k=-\frac1{a_s}$$
>
> **给出低能物理的普遍描述。**
>

原子大部分时间 $d\gg r_0$，仅有 $\delta_k$ 重要：

$$
\tan\delta_k=-ka_s\ \begin{cases}\approx\delta_k, & k\ll1/a_s\\ \to\pm\infty\ \Rightarrow\ \delta_k=\pm\frac\pi2, & k\gg1/a_s\end{cases}
$$

![图 10](/posts/cold-atom-note-1/fig_10.png)

**Geometric meaning of $a_s$.**

$$
\chi(r)=\sin(kr+\delta_k)\overset{kr\ll1}{=}\sin\delta_k+(\cos\delta_k)kr+\cdots\ \propto\ 1+\frac{k}{\tan\delta_k}r=1-\frac{r}{a_s}.
$$

$r=a_s$ $\Rightarrow$ node（波函数结点）：$a_s$ 是外部波函数线性外推后的零点。

**例 1** Toy model：方势阱　 深 $V$、宽 $r_0$ 的方势阱，$\psi(r=0)=0$。阱内 $|E|\ll V$（取 $2\bar m/\hbar^2=1$ 的单位）：

$$
\frac{d^2\chi}{dr^2}+V\chi=0,\qquad \chi=\sin(\sqrt V\,r).
$$

![图 11](/posts/cold-atom-note-1/fig_11.png)

$V$ 变大，$a_s$ 从 $0$ 减小到 $-\infty$（(2)），再从 $+\infty$（(3)）减小，经过 $0$（(4)）……周期地重复：

![图 12](/posts/cold-atom-note-1/fig_12.png)

取一定 $a_s$，可对应不同 $V$ $\to$ universality of low-energy scattering。

## 4.2　束缚态

散射态 $E>0$；**束缚态**（bound state） $E<0$。s 波 Schrödinger 方程

$$
\frac{d^2\chi}{dr^2}+\frac{2\bar m}{\hbar^2}\big(E-V(r)\big)\chi=0 .
$$

$E=-|E|<0$，$r>r_0$：

$$
\frac{d^2\chi}{dr^2}=\frac{2\bar m|E|}{\hbar^2}\chi\ \longrightarrow\ \chi\propto e^{\kappa r}\ \text{或}\ \chi\propto e^{-\kappa r}\quad\text{（只能取不发散项 }e^{-\kappa r}\text{）}.
$$

Boundary（两边均为 low energy）：

$$
\frac{\chi'}{\chi}\Big|_{r\to r_0^+}=-\sqrt{\frac{2\bar m|E|}{\hbar^2}}=\frac{\chi'}{\chi}\Big|_{r\to r_0^-}=-\frac1{a_s},\qquad \bar m=\frac m2\ \text{（reduced mass）}.
$$

> **【束缚态能量】**
>
> $a_s<0$ 无解；只有 $a_s>0$ 有束缚态：
> 
> $$E=-\frac{\hbar^2}{2\bar ma_s^2}=-\frac{\hbar^2}{ma_s^2}.$$
>
> 给定 $a_s$ $\to$ 束缚态能量只能取一个值。
>

![图 13](/posts/cold-atom-note-1/fig_13.png)

![图 14](/posts/cold-atom-note-1/fig_14.png)

> <strong>【</strong>散射共振<strong>（scattering resonance）】</strong>
>
> $a_s\to\pm\infty$：emergence of zero-energy bound state。

**Summary.** 散射长度可连续取值；$a_s$ 与 bound state 有确定关系。

## 4.3　散射振幅与截面

$a_s\sim$ scattering intensity? 二体散射强度 $\to$ **散射振幅**（scattering amplitude） $f$。

![图 15](/posts/cold-atom-note-1/fig_15.png)

把平面波按分波展开：

$$
\psi=\frac1{2ikr}\Big[\sum_{l=0}^{\infty}(2l+1)\,i^lP_l(\cos\theta)\big(e^{i(kr-\frac{\pi l}2)}-e^{-i(kr-\frac{\pi l}2)}\big)\Big]+f(\theta)\frac{e^{ikr}}{r}.
$$

取 s 波分量：

$$
\psi_s=\frac{e^{ikr}(1+2ikf_s)-e^{-ikr}}{2ikr}.
$$

对比之前的 s 波解

$$
\psi_s\propto\frac{\sin(kr+\delta_k)}{kr}=e^{-i\delta_k}\,\frac{e^{ikr}e^{i2\delta_k}-e^{-ikr}}{2ikr},
$$

得

$$
1+2ikf_s=e^{i2\delta_k}.
$$

于是

$$
\begin{aligned}
f_s&=\frac{e^{i2\delta_k}-1}{2ik}=\frac{\cos(2\delta_k)+i\sin(2\delta_k)-1}{2ik}=\frac{\sin\delta_k(-\sin\delta_k+i\cos\delta_k)}{ik}\\
&=-\frac{1}{ik\big(1+\frac{i}{\tan\delta_k}\big)}=-\frac{1}{ik+\frac1{a_s}}=-\frac{a_s}{1+ika_s}.
\end{aligned}
$$

> **【散射截面】**
> 
> $$\sigma=4\pi|f|^2=\begin{cases}4\pi|a_s|^2\propto|a_s|^2, & ka_s\ll1\\[2pt] \dfrac{4\pi}{k^2}, & ka_s\gg1\ \text{（resonance）}\end{cases}$$
>

![图 16](/posts/cold-atom-note-1/fig_16.png)

## 4.4　为什么是 $-1/a_s$？

$a_s>0\Rightarrow$ repulsive?  $\checkmark$

**例 2** 刚球模型　 $V(r)=\infty$（$r< r_0$），$V=0$（$r>r_0$）。$r>r_0$ 解仍为 $\chi(r)=\sin(kr+\delta_k)$，边界条件 $\chi(r_0)=0$，从而

$$
\chi(r)=\sin\big(k(r-r_0)\big),\qquad \delta_k=-kr_0\ (\ll1)\quad\text{（气体 }r_0\ll2\pi/k\text{）}.
$$

从而在线性区 $\tan\delta_k\approx\delta_k=-ka_s$ $\Rightarrow$ 对刚球模型 $a_s=r_0>0$，对应排斥。

**Another view.** Only $\delta_k$ matters, even though $V(r)$ behave so differently：

![图 17](/posts/cold-atom-note-1/fig_17.png)

**$a_s>0$，bound state?**

- $a_s>0\overset{\ ka_s\ll1\ }{\Longrightarrow}$ repulsive；对刚球 $|E|=\big|-\frac{\hbar^2}{ma_s^2}\big|\gg\frac{\hbar^2k^2}{2m}$（$ka_s\ll1$），束缚态不在低能区。

- $E_{\rm bound}\to0$：resonance，对应线性区变小。

> **【小结】**
>
> 在 $ka_s\ll1$ 时，$a_s>0\to$ repulsive；在 resonance 附近，$a_s\to\pm\infty\to$ BCS–BEC crossover。

## 4.5　Universality 回顾

Scattering length $a_s$ $\to$ (only) universality in low-E physics：we only need a few parameters like $a_s$。

$$
\text{Low-}E:\ \begin{cases}E>0 & \text{scattering state（only phase shift }\delta_k\text{ matters）}\\ E<0 & \text{bound state }E_b=-\dfrac{\hbar^2}{ma_s^2}\ (a_s>0)\end{cases}
$$

![图 18](/posts/cold-atom-note-1/fig_18.png)

共振点附近：deviation from low-E。

**$a_s$ 与 $f_s$ 的关系**（$f_s$：scattering amplitude）：

$$
f_s=-\frac{1}{\frac1{a_s}+ik}\ \xrightarrow{\ ka_s\ll1\ }\ -a_s,\qquad \sigma\propto a_s^2 .
$$

**$a_s$ 与 repulsive potential 的关系**（$ka_s\ll1$）. Hard core model：半径 $R$ 内 $V=\infty$，$\delta_k=-Rk$。 $a_s(V_0)$ 曲线中远离共振的 linear region 适用上面的讨论；near scattering resonance，discussion above fails。

## 4.6　零程模型（Zero-range models）

Normal short-range potential：$r_0$ 内的信息完全包含在 $\delta_k$ 中。我们更希望简化模型，讨论具有 locality 的势能，即 $r_0\to0$。

$$
\Big[-\frac{\hbar^2\nabla^2}{2\bar m}+V(r)\Big]\psi=E\psi .
$$

> <strong>【</strong>赝势<strong>（pseudo-potential）】</strong>
>
> 用 pseudo-potential 代替 real potential，但 $\delta_k$ 相同（低能），同时具有 locality。 （固体物理中要求能带 $E(k)$ 相同。）

$$
\psi=\frac{\sin(kr+\delta_k)}{r}=\frac{\chi(r)}{r},\qquad \chi(r)\xrightarrow{\ r\to0\ }1-\frac{r}{a_s},
$$

$r=a_s$ 为径向波函数的一个节点（node）。于是 $\psi\xrightarrow{\ r\to0\ }\frac1r-\frac1{a_s}$。

若 $V(r)\propto\delta(r)$：$\psi(r\to0)V(r\to0)\to\infty\times\infty$，**有问题！**

改为 $V(r)\propto\delta(r)\hat O$，$\hat O$：operator，将 $1/r$ 去掉。取 $\hat O=\partial_rr$（**Fermi 赝势**（Fermi pseudo-potential））：

$$
\hat O\Big(\frac1r-\frac1{a_s}\Big)=\partial_r\Big(r\cdot\Big(\frac1r-\frac1{a_s}\Big)\Big)=-\frac1{a_s}.
$$

$$
V(r)\psi(r)=\big[\delta(r)\partial_rr\big]\Big(\frac1r-\frac1{a_s}+\cdots\Big),\qquad
-\frac{\hbar^2\nabla^2}{2\bar m}\Big(\frac1r-\frac1{a_s}+\cdots\Big)=\frac{2\pi\hbar^2}{\bar m}\delta(r).
$$

$1/r$ 相当于“点电荷”：$\nabla^2\frac1r=-4\pi\delta(\vec r)$。 希望 $\big[-\frac{\hbar^2\nabla^2}{2\bar m}+V(r)\big]$ 作用于 $\psi$ 后 $\delta(r)$ 相消，then

> **【Fermi 赝势】**
> 
> $$V(r)=\frac{2\pi\hbar^2a_s}{\bar m}\,\delta(r)\,\partial_rr .$$
>

复杂！

## 4.7　二次量子化与 $T$ 矩阵

先令 $V(r)=g\,\delta(r)$，用二次量子化处理。e.g. spin-$\tfrac12$ fermions：

$$
\hat{\mathcal H}=\underbrace{\int d^3r\,\hat\psi_\sigma^\dagger(\vec r)\Big(-\frac{\hbar^2\nabla^2}{2m}\Big)\hat\psi_\sigma(\vec r)}_{\text{动能项：single-body operator}}
+\int d^3r_1d^3r_2\,\hat\psi_\uparrow^\dagger(\vec r_1)\hat\psi_\downarrow^\dagger(\vec r_2)V(\vec r_1,\vec r_2)\hat\psi_\downarrow(\vec r_2)\hat\psi_\uparrow(\vec r_1),
$$

$\hat\psi_\sigma^{(\dagger)}(\vec r)$：field operator，在 $\vec r$ 处湮灭（产生）一个自旋为 $\sigma$ 的 fermion。

If $V(r)=g\delta(r)$ $\to$ $V(\vec r_1,\vec r_2)=V(\vec r_1-\vec r_2)=g\,\delta(\vec r_1-\vec r_2)$，then

$$
\hat{\mathcal H}=\int d^3r\,\hat\psi_\sigma^\dagger(\vec r)\Big(-\frac{\hbar^2\nabla^2}{2m}\Big)\hat\psi_\sigma(\vec r)+g\int d^3r\,\hat\psi_\uparrow^\dagger(\vec r)\hat\psi_\downarrow^\dagger(\vec r)\hat\psi_\downarrow(\vec r)\hat\psi_\uparrow(\vec r).
$$

转换到 $k$-space（本质是在 $r$-space 与 $k$-space 间换基）：$\hat\psi_\sigma(\vec r)=\int d^3k\,e^{i\vec k\cdot\vec r}\hat\psi_\sigma(\vec k)$。 由于系统有平移对称性 $\to$ 散射总动量守恒。

$$
\hat{\mathcal H}=\sum_{\vec k}\frac{\hbar^2k^2}{2m}\hat\psi_\sigma^\dagger(\vec k)\hat\psi_\sigma(\vec k)
+\frac gV\sum_{\vec K,\vec k_1,\vec k_2}\hat\psi_\uparrow^\dagger\big(\tfrac{\vec K}2+\vec k_1\big)\hat\psi_\downarrow^\dagger\big(\tfrac{\vec K}2-\vec k_1\big)\hat\psi_\downarrow\big(\tfrac{\vec K}2-\vec k_2\big)\hat\psi_\uparrow\big(\tfrac{\vec K}2+\vec k_2\big).
$$

二体问题：取质心系 $\vec K=0$（令 $\vec k_1=\vec k_2$）。**梯形图**（ladder diagram）：

![图 19](/posts/cold-atom-note-1/fig_19.png)

$$
T_2(E)=g+\underbrace{\frac1V\sum_{\vec p}\frac{\langle\ |\,V\,|p\rangle\langle p|\,V\,|\ \rangle}{E-\frac{\hbar^2p^2}{2\bar m}}}_{\text{二阶微扰}}+\cdots
=g+\frac1V\sum_{\vec p}g\frac{1}{E-\frac{\hbar^2p^2}{2\bar m}}g+\cdots
=\frac{1}{\dfrac1g-\dfrac1V\displaystyle\sum_{\vec p}\frac{1}{E-\frac{\hbar^2p^2}{2\bar m}}}.
$$

**会出问题.**

$$
\frac1V\sum_{\vec p}\frac{1}{E-\frac{\hbar^2p^2}{2\bar m}}=\frac{4\pi}{(2\pi)^3}\int_0^{+\infty}p^2dp\,\frac{1}{E-\frac{\hbar^2p^2}{2\bar m}}\ \xrightarrow{\ p\to\infty\ }\ \propto\int dp .
$$

- 在高能发散：**紫外发散**（ultraviolet divergence）（上限发散），说明 short-range（high energy）出问题；

- 还存在 **红外发散**（infrared divergence）（下限发散），说明 long-range（low energy）出问题。

原因：$\delta(\vec r)$ 在 $k$ 空间均匀，$V(k)$ independent of $k$（even if $p$ is large!）。

![图 20](/posts/cold-atom-note-1/fig_20.png)

## 参考文献

1.  翟荟. 冷原子物理（课程）. 清华大学高等研究院, 2021 年秋季学期.

2.  Hui Zhai. *Ultracold Atomic Physics*. Cambridge University Press, 2021.
