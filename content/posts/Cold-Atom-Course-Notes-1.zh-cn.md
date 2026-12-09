---
title: "😇“冷原子物理”课程笔记（上）"
date: 2021-12-20T20:02:04+08:00
draft: false
math: true
tags: ["Cold Atoms", "AMO Physics", "Condensed Matter", "Handwritten Notes"]
categories: ["Physics Notes"]
---

## 引言

由于马上要进行一个期末的考（寄），所以光速整理复习笔记，由于发现课上的笔记过于断片，决定整理的well-arranged一些～（不像亚愚老师的“实验凝聚态选题”，已经无法退课跑路QAQ）

<!--more-->

[“实验凝聚态选讲”课程笔记]({{< relref "/posts/Experimental-CMP-Course-Notes.md" >}})

于是，**梅开二度**。再放一个THU物理系知名课程，翟荟老师开的“冷原子物理”的笔记，本次笔记主要包括该课程上半学期的内容。
“冷原子物理”这门课是清华高研院翟荟老师给有志于从事冷原子物理方面（或是凝聚态方面）的同学开设的一门优质课程！上半学期的内容主要包括：

+ 单原子光谱：精细结构和超精细结构、原子对恒定电磁场和电磁波的响应。

+ 二体问题：短程作用势、散射长度以及Universality of Low-Energy Physics、Zero-Range Potential的处理办法——Fermi Pseudo-Potential & Renormalization。

+ 相互作用的玻色子体系：近独立/相互作用玻色子体系的玻色-爱因斯坦凝聚、BEC下多体密度矩阵和波函数的描述、低能激发的Hydrodynamic Theory、弱相互作用下Bogoliubov-de Gennes Hamiltonian的Perturbative Approach（Bogoliubov Theory）、以及Phase Coherence。

+ Bose-condensate中的拓扑效应：Homotopy Group的基本知识、Vortex激发、KT相变、Topological Phase Transition & Topological Defect-Driven Phase Transition。

放几个对应之前课堂笔记的链接：

[冷原子物理Note(1)｜单原子光谱 & 二体问题]({{< relref "/posts/Cold-Atom-Note-1.md" >}})

[冷原子物理Note(2)｜相互作用玻色子体系]({{< relref "/posts/Cold-Atom-Note-2.md" >}})

**声明：以下为本人cramming的速成笔记，不可能cover老师上课的各方面细节，也不敢称抓住了其中的essence，只能称是我对自己在这门课上学到知识的主观总结，请不要把笔记内容和翟荟老师的真实教学质量相关联（**

祝大家期末快乐(bushi) & 圣诞快乐～

**手写原稿 PDF：**[coldatom_course_1_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/coldatom_course_1/coldatom_course_1_handwritten.pdf)

**LaTeX 排版 PDF：**[coldatom_course_1_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/coldatom_course_1/coldatom_course_1_latex.pdf)

> 原文发表于知乎：<https://zhuanlan.zhihu.com/p/447752679>

---

## Chap. 1　Single Atom

## 1.1　原子能级的层次

$$
\begin{array}{lll}
\begin{array}{l}{Coulomb}\\ (\sim\mathrm{eV},\ \sim10^{14}\,\mathrm{Hz})\end{array} &
\begin{cases}
\text{nuclei--}e^-: & E=E(n,l)=E(n)\quad(\sim\mathrm{eV})\\[2pt]
e^-\text{--}e^-: & \begin{cases}\text{Screening}: & E_d>E_p>E_s\\
\text{Hund's rule}: & \begin{cases}\text{双电子}: & E_{\text{singlet}}>E_{\text{triplet}}\\
\text{多电子}: & \text{(1) } S_{\text{tot}}\ \text{maximized}\ (\sim\mathrm{eV});\\
 & \text{(2) } L_{\text{tot}}\ \text{maximized};\\
 & \text{(3) } \le\text{half}: J=L+S,\\ & \phantom{\text{(3) }}>\text{half}: J=|L-S|\end{cases}\end{cases}
\end{cases}
\end{array}
$$

1/r 势具有 $SO(4)$ 对称性（symmetry of $1/r$），故 $E(n,l)=E(n)$。

**SOC**（$\sim10^{-3}\,\mathrm{eV}$，$\sim10^{11}\,\mathrm{Hz}$）：

$$
H_{so}=\sum_i\alpha_f^i\,\vec S_i\cdot\vec L_i=\underbrace{\alpha_f\,\vec S_{\text{tot}}\cdot\vec L_{\text{tot}}}_{LS\ \text{coupling}}+(\cdots)
$$

$LS$ coupling 中 $S$、$L$ 是 good quantum number；后面的 $(\cdots)$ 与 Hund’s rule 对抗，$L$、$S$ 非好量子数。

**HF**（$\sim10^{-6}\,\mathrm{eV}$，$\sim10^{6}$–$10^{9}\,\mathrm{Hz}$）：

$$
H_{hf}=\alpha_{hf}\,\vec J\cdot\vec I+\cdots
$$

$J$、$I$ still good quantum number。

能级标记 ${}^{2S+1}L_J$：$2S+1$ 由 Hund’s rule 决定，$J$ 由 SOC 决定； $\vec L\cdot\vec S=\tfrac12\big[J(J+1)-L(L+1)-S(S+1)\big]$。

## 1.2　碱金属

![图 1](/posts/cold-atom-course-notes-1/fig_1.png)

## 1.3　碱土金属

![图 2](/posts/cold-atom-course-notes-1/fig_2.png)

- ${}^1S_0$：2 电子占据 $s$ 轨道，$S=0$，$L=0$。

- HF transition 要求 fermionic isotope；若为 bosonic，$\tau\sim\mathrm{yr}$，not decayed。

## 1.4　Magnetic Atom

- $J$ 很大（由于有很多 unpaired $d/f$ $e^-$）。

- 易为 polarize，magnetic dipole interaction 强。

- $L\neq0$：在磁场中有 anisotropic 电子云 $\Rightarrow$ anisotropic Van der Waals 力。

## 1.5　Magnetic Structure

$$
\hat H_s=B\,(\mu_Bg_sS_z+\mu_Ng_II_z)+\alpha_{hf}\,\vec J\cdot\vec I,\qquad F_z\ \text{为好量子数}.
$$

1.  弱场 $B\mu_Bg_s\ll\alpha_{hf}$：$F$ 为好量子数，$B\mu_Bg_FF_z$ 视为微扰；

2.  强场 $B\mu_Bg_s\gg\alpha_{hf}$：$S_z$（$I_z$）为好量子数，$\alpha_{hf}$ 及 $J_z$ 视为微扰。

## 1.6　Magnetic Trap

## 1.7　Emergent Synthetic Gauge Field

考虑磁场的空间分布：

$$
i\hbar\frac{\partial\psi}{\partial t}=\Big(-\frac{\hbar^2}{2m}\nabla^2+\hat H_s(\vec r)\Big)\psi,\qquad
\hat H_s(\vec r)=\mu_Bg_s\vec B(\vec r)\cdot\vec S+\mu_Ng_I\vec B(\vec r)\cdot\vec I+\alpha_{hf}\vec J\cdot\vec I .
$$

$\vec B(\vec r)$ 带来 spatial dependence。 取 unitary $\mathcal U(\vec r)$ diagonalize $H_s(\vec r)$：$\Lambda(\vec r)=\mathcal U^\dagger(\vec r)\hat H_s(\vec r)\mathcal U(\vec r)$ （local gauge transformation），then $\Lambda(\vec r)$ only depends on $|\vec B(\vec r)|$。

令 $\tilde\psi=\mathcal U^\dagger(\vec r)\psi$，则

$$
i\hbar\frac{\partial}{\partial t}(\mathcal U^\dagger\psi)
= i\hbar\frac{\partial\mathcal U^\dagger}{\partial t}\,\mathcal U(\mathcal U^\dagger\psi)
+\mathcal U^\dagger\Big(-\frac{\hbar^2}{2m}\nabla^2+\hat H_s(\vec r)\Big)\mathcal U(\mathcal U^\dagger\psi),
$$

因为 $\vec B(\vec r)$ 与 $t$ 无关，可认为 $\mathcal U$ 与 $t$ 无关，第一项为零。定义

$$
\vec A(\vec r)=i\hbar\,\mathcal U^\dagger(\vec r)\nabla\mathcal U(\vec r)
\quad\Longleftarrow\quad \mathcal U(\vec r)=e^{-\frac{i}{\hbar}\vec A\cdot\vec r}\ \ \text{（类 Vector Potential）},
$$

> **【合成规范势】**
> 
> $$\mathcal U^\dagger(-i\hbar\nabla)\mathcal U=-i\hbar\nabla-i\hbar\,\mathcal U^\dagger(\nabla\mathcal U)=\vec p-\vec A,$$
> 
> $$\Longrightarrow\quad i\hbar\frac{\partial}{\partial t}\tilde\psi=\Big[\frac{1}{2m}(-i\hbar\nabla-\vec A)^2+\Lambda(\vec r)\Big]\tilde\psi .$$
>

$\vec A(\vec r)$ is real，as $\mathcal U^\dagger\mathcal U=\mathbb 1\Rightarrow\mathcal U^\dagger\nabla\mathcal U+(\nabla\mathcal U^\dagger)\mathcal U=0$。 $\vec A(\vec r)$ $\to$ **合成规范场**（synthetic gauge field）。

$\vec A(\vec r)$ 的每个分量 $A_x,A_y,A_z$ 均为矩阵（spin basis）：

$$
\vec A(\vec r)\ \begin{cases}\text{Abelian}: & \text{不同分量对易}\\ \text{non-Abelian}: & \text{不同分量不对易}\end{cases}
$$

off-diagonal terms $\Rightarrow$ transition btw. spins。若 $A$ 为 matrix 且 off-diagonal term $\ll\Delta E$ in $\Lambda(\vec r)$， 则 such transition is negligible $\Rightarrow$ 绝热变化过程，保持在特定 spin eigenstate（quantum \# 不变）。 这等价于 $|\vec B(\vec r)|$ 足够大 & spatial variation 足够小。再忽略 off-diagonal term $\Rightarrow$ Abelian：

$$
\vec B_{\text{syn}}=\nabla\times A_{ii}(\vec r),\qquad A_{ii}(\vec r):\ \text{diagonal term},
$$

仅取 spin base / index $i$ of $A_x,A_y,A_z$，then $A_{ii}(\vec r)$ is indeed a vector field；$\vec B_{\text{syn}}$ 即 Berry Curvature。

> **【等价性】**
>
> neutral atom with spin in spatially varying field $\vec B(\vec r)$ $\quad\Longleftrightarrow\quad$ spinless charged particle in synthetic magnetic field $\vec B_{\text{syn}}$（Berry Curvature），$\vec B(\vec r)\neq\vec B_{\text{syn}}$。

$\vec B(\vec r)$’s spatial dependence $\to$ Unitary transformation。这种等价性体现在 Berry Phase 层面： spin 在空间中绝热运动的 Berry Phase $\Longleftrightarrow$ 电荷在 $\vec B_{\text{syn}}$ 中的 AB phase。

![图 3](/posts/cold-atom-course-notes-1/fig_3.png)

之后还有 light induced magnetic field（Zeeman field）。

## 1.8　Light Shift

单电子碱金属：

$$
\hat H=\hat H_{at}+\hat H_d,\qquad \hat H_{at}=E_{ex}P_e+\alpha_f\,\vec S\cdot\vec L .
$$

Projection Operator：$P_g=|g\rangle\langle g|$，$P_e=1-P_g$。

Time-dependent EM field $\vec A(\vec r)$：

$$
\hat H=\sum_{i=1}^{Z}\frac{1}{2m^*}\big(\hat p_i+e\vec A(\vec r_i)\big)^2+\cdots
$$

wavelength $\lambda\gg a_0$，从而可仅考虑 time dependence。

**gauge transformation.**

$$
\mathcal U^\dagger H\mathcal U\to H,\qquad \mathcal U^\dagger\psi\to\psi,\qquad \mathcal U^\dagger=e^{\sum_i ie\vec A\cdot\vec r_i/\hbar},
$$

从而 $\vec p_i+e\vec A(\vec r)\longrightarrow\vec p_i$。但这会加一项 $i\hbar(\partial_t\mathcal U^\dagger)\mathcal U$（之前无 time-dependence 故无）：

$$
i\hbar(\partial_t\mathcal U^\dagger)\mathcal U=-e\vec r_i\cdot\frac{\partial\vec A}{\partial t}=e\vec r_i\cdot\vec E,\qquad \vec E=-\frac{\partial\vec A}{\partial t}.
$$

$\vec A(\vec r)$ 中的 $\vec E$ & 直接的电势能在 Gauge Transform 下等效。 从而从 $\hat H$ 中分离出 $\hat H_{at}+\hat H_d$：

$$
H_d=\vec E\cdot\vec d=\sum_{j=x,y,z}d_jE_j^0\cos(\phi_j-\omega t).
$$

## 1.9　RWA

再来一个 Unitary Transformation（无 spatial dependence）：

$$
\hat{\mathcal U}(t)=e^{-i\omega tP_e}=(1-P_e)+P_ee^{-i\omega t}=P_g+P_ee^{-i\omega t}\qquad\text{（利用 }P\text{ 的投影性质）}.
$$

从而（另一项 $i\hbar(\partial_t\mathcal U^\dagger)\mathcal U$ 加入 $H_{at}$ 中）

$$
\begin{aligned}
\hat H_d&=\mathcal U^\dagger(t)\hat H_d\,\mathcal U(t)
=(P_g+P_ee^{i\omega t})\Big(\sum_{j=x,y,z}d_jE_j^0\,\frac{e^{i(\phi_j-\omega t)}+e^{-i(\phi_j-\omega t)}}{2}\Big)(P_g+P_ee^{-i\omega t})\\
&=P_g\Big(\sum_jd_jE_j^0\,\frac{e^{i(\phi_j-2\omega t)}+e^{-i\phi_j}}{2}\Big)P_e
 +P_e\Big(\sum_jd_jE_j^0\,\frac{e^{i\phi_j}+e^{-i(\phi_j-2\omega t)}}{2}\Big)P_g\\
&=\frac12\sum_j\big(\mathcal E_j^*P_gd_jP_e+\mathcal E_jP_ed_jP_g\big),\qquad \mathcal E_j=E_j^0e^{i\phi_j}.
\end{aligned}
$$

RWA：略去 $2\omega$ 频率项；利用 $\langle g| d|g\rangle=0$，$\langle e| d|e\rangle=0$（波函数的对称性）。$\mathcal E_j$ 反映 Polarization。

RWA 与二阶微扰 $\dfrac{\langle 0|\hat V|n\rangle\langle n|\hat V|0\rangle}{E_n-E_0}$ 中保留 Energy Conserving 项等价。

$$
\hat H_{at}=\Delta_eP_e+\alpha_f\,\vec S\cdot\vec L,\qquad \Delta_e=E_{ex}-\hbar\omega .
$$

![图 4](/posts/cold-atom-course-notes-1/fig_4.png)

## 1.10　二阶微扰等效 Hamiltonian

$$
H=H_{at}+H_d\ (\text{after }\mathcal U(t))
=\underbrace{\Delta_eP_e}_{\text{旋转系能级差}}+\underbrace{\alpha_f\,\vec S\cdot\vec L}_{\text{SOC fine structure}}
+\frac12\sum_j\big(\mathcal E_j^*P_gd_jP_e+\mathcal E_jP_ed_jP_g\big).
$$

旋转系能级差：仅考虑主量子数差。 将 $H_d$ 视为微扰的等效 Hamiltonian：

$$
\Delta E=\sum_e\frac{\langle g|H_d|e\rangle\langle e|H_d|g\rangle}{E_g^{at}-E_e^{at}}
\quad\Longrightarrow\quad
\hat H_{\rm eff}=-P_g\hat H_dP_e\,H_{at}^{-1}P_e\hat H_dP_g ,
$$

换到 Rotating Frame 后的能级差 $\Delta_e+(\text{SOC})$。

$$
\begin{aligned}
\hat H_{\rm eff}&=-P_g\Big(\tfrac12\sum_j(\mathcal E_j^*P_gd_jP_e+\mathcal E_jP_ed_jP_g)\Big)P_eH_{at}^{-1}P_e\,\tfrac12\sum_j\big(\mathcal E_j^*P_gd_jP_e+\mathcal E_jP_ed_jP_g\big)P_g\\
&=-\frac14\sum_{i,j}\mathcal E_i^*\hat D_{ij}\mathcal E_j,\qquad
\hat D_{ij}=P_gd_iP_eH_{at}^{-1}P_ed_jP_g .
\end{aligned}
$$

## 1.11　Scalar Light Shift

$\alpha_f=0$：$\hat H_{at}=\Delta_eP_e$，$H_{at}^{-1}=\Delta_e^{-1}P_e$ $\Rightarrow D_{ij}=\Delta_e^{-1}P_gd_id_jP_g$。$|g\rangle$ 为 $L=0$ $\Rightarrow$ 仅有对角项：

$$
\hat D_{ij}=-4u_s\delta_{ij},\qquad u_s=-\frac{e^2}{12\Delta_e}\langle g| r^2|g\rangle,\qquad \hat H_{\rm eff}=u_s|\mathcal E|^2 .
$$

仅与 $|E_0|^2$ 有关：Scalar light shift。

## 1.12　Vector Light Shift

$\alpha_f\neq0$，考虑 $\alpha_f\ll\Delta_e$ 即 $\vec S\cdot\vec L$ 为微扰的情形：

$$
\hat H_{at}=\Delta_eP_e+\alpha_f\,\vec S\cdot\vec L=\Delta_e\Big(P_e+\frac{\alpha_f}{\Delta_e}\vec S\cdot\vec L\Big),\qquad
\hat H_{at}^{-1}\approx\Big(\frac{1}{\Delta_e}-\frac{\alpha_f}{\Delta_e^2}\hat S\cdot\hat L\Big)P_e .
$$

$$
\begin{aligned}
D_{ij}&=P_gd_i\frac{1}{\Delta_e}d_jP_g-\frac{\alpha_f}{\Delta_e^2}P_gd_i(\hat S\cdot\hat L)d_jP_g\\
&\quad\text{其中}\ P_gd_i(\hat S\cdot\hat L)d_jP_g=\underbrace{P_g(\hat S\cdot\hat L)}_{=0\ (|g\rangle:\,L=0)}d_id_jP_g-P_g\big[(\hat S\cdot\hat L),d_i\big]d_jP_g
=-i\hbar\,\varepsilon_{lim}S_lP_gd_md_jP_g ,
\end{aligned}
$$

利用 $[\hat L_l,\hat d_i]=i\hbar\,\varepsilon_{lim}\hat d_m$。从而

$$
D_{ij}=-4u_s\delta_{ij}+i\frac{\hbar\alpha_f}{\Delta_e}\varepsilon_{ijl}S_l(-4u_s)
\simeq-4u_s\Big(\delta_{ij}+i\frac{\hbar\alpha_f}{\Delta_e}\varepsilon_{ijl}S_l\Big),
$$

> **【Light shift】**
> 
> $$\hat H_{\rm eff}=\underbrace{u_s|\mathcal E|^2}_{\text{Scalar Potential}}+\underbrace{iu_v(\vec{\mathcal E}^*\times\vec{\mathcal E})\cdot\vec S}_{\text{Vector Potential}}, \qquad \vec B_{\rm eff}=iu_v(\vec{\mathcal E}^*\times\vec{\mathcal E}):\ \text{Light-induced Zeeman field}.$$
>

线偏光无 vector 项。e.g. 圆偏光 $\vec{\mathcal E}=\frac{E_0}{\sqrt2}(\vec e_x+i\vec e_y)$，$\vec{\mathcal E}^*\times\vec{\mathcal E}=iE_0^2\vec e_z$：圆偏光破坏 TRS。

$$
\begin{array}{ccc}
\text{real }\vec B\text{ field} & \text{Light-induced Zeeman Field} & \text{synthetic gauge field } \vec B_{\rm syn}=\nabla\times\vec A_{ii}\\[2pt]
\text{作用于 spin degree of atoms} & & \text{作用于 spatial motion of atoms}
\end{array}
$$

Light-induced Zeeman field 可模拟远大于 real $\vec B$ field 的磁场；前两者（real $\vec B$ / Light-induced Zeeman）都可以由 spatial dependence 生成 Gauge Field（“Synthetic $B$ field”）。

## Chap. 2　Two Body Interaction

$$
\begin{array}{ll}
\text{原子内部结构} & \text{原子间相互作用}\\
\text{Coulomb（长程）} & \text{Van der Waals}
\end{array}
$$

Approximations：

1.  Short ranged：有限力程 $r_0$；

2.  Dilute：平均距离 $d\gg r_0$，大部分时间 free moving；

3.  Low Energy：Ultra cold，动能 $\frac{\hbar^2k^2}{2m}\ll$ 力程对应能量尺度 $\frac{\hbar^2}{mr_0^2}$ $\Longleftrightarrow$ $kr_0\ll1$。

## 2.1　Phase Shift：Review of Scattering Theory

$$
\Big[-\frac{\hbar^2}{2\bar m}\nabla^2+V(r)\Big]\Psi=E\Psi,\qquad E=\frac{\hbar^2k^2}{2\bar m},\qquad V(r)=0\ \ \text{if } r>r_0 ,
$$

$\bar m$：换到质心系（约化质量）。 球对称 Potential：$\Psi(\vec r)=\sum_{l=0}^{+\infty}\frac{\chi_{kl}(r)}{kr}P_l(\cos\theta)$，径向 Schrödinger Eqn：

$$
\frac{\mathrm d^2}{\mathrm dr^2}\chi_{kl}-\underbrace{\frac{l(l+1)}{r^2}}_{\text{角向的离心势}}\chi_{kl}+\frac{2\bar m}{\hbar^2}\big(E-V(r)\big)\chi_{kl}=0 .
$$

一般 $s$ 波 dominate，$l=0$。方程 $\to$ 谐振动 $\to$

$$
\chi_{kl}=A\sin(kr+\delta_k),\quad r>r_0,\qquad \delta_k:\ \text{{相移}（Phase Shift），包含所有 interaction effect 信息}.
$$

边条件：

$$
\frac{\chi'(r>r_0)}{\chi(r>r_0)}\Big|_{r=r_0}=\frac{k\cos(kr_0+\delta_k)}{\sin(kr_0+\delta_k)}\simeq\frac{k}{\tan\delta_k}=\frac{\chi'(r< r_0)}{\chi(r< r_0)}\Big|_{r=r_0}\equiv-\frac{1}{a_s},
$$

“$\simeq$”：Low-energy $kr_0\ll1$ 而 $\delta_k$ 有限。发现 $1/a_s$ 是 $L^{-1}$ 量纲。

> **【$s$-wave scattering length】**
>
> $a_s$：**$s$ 波散射长度**（$s$-wave scattering length），$\dfrac{k}{\tan\delta_k}\simeq-\dfrac{1}{a_s}$。

## 2.2　Scattering Length

$V(r< r_0)$ 复杂，作 $|V(r< r_0)|\gg\big|\frac{\hbar^2k^2}{2m}\big|$ 近似（也来自 Low-Energy Approx.），从而

$$
\frac{\mathrm d^2}{\mathrm dr^2}\chi_{k0}+\frac{2\bar m}{\hbar^2}\big(E-\underbrace{V(r)}_{\text{dominate}}\big)\chi_{k0}=0 \qquad\text{（与 }E(k)\text{ 无关）}.
$$

> **【低能下 $a_s$ 与 $k$ 无关】**
>
> 从而 $\chi(r< r_0)$ 几乎与 $E$ 无关 $\longrightarrow$ 解出一个 $\chi_{k0}(r< r_0)=\chi(r< r_0)$ $\longrightarrow$ 确定 $\dfrac{\chi'(r< r_0)}{\chi(r< r_0)}\Big|_{r=r_0}=-\dfrac{1}{a_s}$ 为一个与 $E$ 或 $k$ 无关的常数（低能条件下与 $k$ 无关！！）。

或将 $\frac{k}{\tan\delta_k}$ 按照 $E$ or $k^2$ 展开：

$$
\frac{k}{\tan\delta_k}\simeq-\frac{1}{a_s}+\frac12r_{\rm eff}k^2\qquad\text{（一般 $r_{\rm eff}$ 可略 $\to\tan\delta_k\propto k$）}.
$$

$a_s\to0$ 时有

$$
\frac{\tan\delta_k}{k}\simeq-a_s-\frac12r_{\rm eff}a_s^2k^2 \qquad\text{（$r_{\rm eff}a_s^2$ 有限时 $\tan\delta_k\propto k^3$）}.
$$

## 2.3　Low-energy 的 Universality

$a_s$ 相同，$\delta_k(k)$ 关系相同，Low-energy Physics 相同；且 Short-Range interaction 与 $E$ 无关（？）。

- 少数 Parameter（$a_s$，$\delta_k$，etc.）$\Rightarrow$ 一大类现象；

- 无需关注 $V(r< r_0)$ 短程势细节，即使 $V_1$、$V_2$ 细节差别很大。

## 2.4　$\delta_k\sim k$ Relation

（假设已知 $a_s$，e.g. 对某个 toy model）

$$
\tan\delta_k=-ka_s\ \begin{cases}
k\ll\frac{1}{a_s}: & \delta_k=-ka_s\\[2pt]
k\gg\frac{1}{a_s}: & \tan\delta_k=\pm\infty,\quad \delta_k=\pm\frac{\pi}{2}
\end{cases}
$$

![图 5](/posts/cold-atom-course-notes-1/fig_5.png)

## 2.5　Geometric Memory of $a_s$

$$
\chi(r>r_0)=\sin(kr+\delta_k)\ \xrightarrow{\ kr\ll1\ }\ \sin\delta_k+(\cos\delta_k)\,kr+\cdots
\ \propto\ 1+\frac{k}{\tan\delta_k}r=1-\frac{r}{a_s}.
$$

$a_s$ 代表了 $r\gtrsim r_0$ 处（$kr\ll1$）径向波函数斜率倒数；or 发现在 $a_s$ 处有一个 node，$\chi(r>r_0)=0$。 **$a_s$ 的“几何含义”$\sim$ 第一个（伪）结点。**

## 2.6　Toy model — finite range attractive square well

**1⃝ 散射态.** 具体 model $\to$ specific form of $V(r< r_0)$ $\to$ determined $a_s$。

![图 6](/posts/cold-atom-course-notes-1/fig_6.png)

$$
\chi(r< r_0)=\sin\Big(\sqrt{\frac{2V_0\bar m}{\hbar^2}}\,r\Big)
$$

已利用 Low-Energy $V_0\gg|E|$；利用 $\chi(r=0)=0$ 的边条件。从而

$$
-\frac{1}{a_s}=\frac{k}{\tan\delta_k}=\frac{\chi'(r< r_0)}{\chi(r< r_0)}\Big|_{r\to r_0^-}
=\frac{\sqrt{2V_0\bar m/\hbar^2}}{\tan\big(\sqrt{2V_0\bar m/\hbar^2}\,r_0\big)} ,
$$

$V_0$ 为该 model 的参数。

![图 7](/posts/cold-atom-course-notes-1/fig_7.png)

<strong>Universality of Low-Energy Phys in toy model：</strong>已知 $a_s$，即确定了 Low-Energy Phys 中的 $\delta_k\sim k$ 关系；而一个 $a_s$ 可对应多个可以让 toy model 很不同的 $V_0$ 参数（上图水平虚线与各分支的交点）。取这些 $V_0$，$a_s$ 相同，从而 Low-Energy Phys 相同。

用第一个 node 来认知 $a_s\sim V_0$ 变化：$r_0$ 不变，$V_0$ 变大，则 $\chi(r< r_0)$ 中 $\sin\big(\sqrt{2\bar mV_0/\hbar^2}\,r_0\big)$ 相位变大，$\chi'(r< r_0)$ 中 $\sqrt{\frac{2\bar mV_0}{\hbar^2}}\cos\big(\sqrt{\frac{2\bar mV_0}{\hbar^2}}\,r_0\big)$。 从而 $a_s$ 作为 $r_0$ 处切线延长线与 $r$ 轴交点有向距离的意义很明显，从而 $a_s\sim V_0$ 有周期变化。

**2⃝ Low-Energy Bound State**（$E<0$，$k\to$ imaginary）. 此时 $r>r_0$ exponentially decay：

$$
\chi(r>r_0)=Ae^{-\kappa r},\qquad \kappa=\big(2\bar m|E|/\hbar^2\big)^{1/2}.
$$

从 $r>r_0$ 出发可以不用解 $r< r_0$ 的解，仅用 $a_s$ 判断 Low-Energy Bound State：

$$
\frac{\chi'(r>r_0)}{\chi(r>r_0)}\Big|_{r\to r_0^+}=-\kappa=-\sqrt{\frac{2\bar m|E|}{\hbar^2}}=-\frac{1}{a_s},\qquad \bar m=\frac m2\ \ \text{(reduced mass)},
$$

> **【Low-energy bound state】**
> 
> $$E=-\frac{\hbar^2}{2\bar ma_s^2}=-\frac{\hbar^2}{ma_s^2},$$
>
> 仅在 $a_s>0$ 时有解（严格说为有 Low-Energy Bound State 解）。
>

还应注意上述讨论在 Low-Energy Range，故 $E_b\to-\infty$ 时脱离低能范围。 Bound State 在 $\sqrt{\frac{2\bar mV_0}{\hbar^2}}\,r_0=\frac{\pi}{2}$ 处 emerge，且要求 $a_s\gg r_0$ （$a_s\gg r_0$ 时 Low-energy $E_b$ 成立）。 $a_s\to\infty$ 处引出 Scattering Resonance。

## 2.7　Scattering Resonance

> **【Scattering Resonance】**
>
> 三件事同时发生：
>
> 1.  $a_s=-\infty\to a_s=+\infty$；
>
> 2.  $\delta_k$ jumps by $\pi$（若视 $a_s\to\pm\infty$ 时 $\delta_k$ 基本与 $k$ 无关，$\delta_k\to\pm\frac{\pi}{2}$）；
>
> 3.  $E_b=0$ bound state emerges。

![图 8](/posts/cold-atom-course-notes-1/fig_8.png)

## 2.8　Physical Meaning of $a_s$

**1⃝ $|a_s|\sim$ Scattering intensity.**

Review of Scattering Theory（此处讨论 $r>r_0$，$r\to\infty$ 处的渐近解）：

$$
\Psi=e^{ikz}+f(\theta)\frac{e^{ikr}}{r},\qquad f(\theta):\ \text{scattering amplitude}.
$$

展开：

$$
\Psi=\frac{1}{2ikr}\sum_{l=0}^{+\infty}(2l+1)P_l(\cos\theta)\Big(e^{i(kr-\frac{l\pi}{2})}-e^{-i(kr-\frac{l\pi}{2})}\Big)+f(\theta)\frac{e^{ikr}}{r}
$$

（也可分波展开 $f_s,f_p,\dots$），与之前按 $l$ 展开等价：$\Psi=\sum_{l=0}^{+\infty}\frac{\chi_{kl}(r)}{kr}P_l(\cos\theta)$。

关注 $s$-wave：

- 分波法：$\Psi_s=\dfrac{1}{2ikr}\big(e^{ikr}-e^{-ikr}\big)+f_s(\theta)\dfrac{e^{ikr}}{r}=\dfrac{1}{2ikr}\Big[(1+2ikf_s)e^{ikr}-e^{-ikr}\Big]$；

- $l$ 展开的解：$\chi_k^{(s)}=A\sin(kr+\delta_k)$（$\delta_k$：Short-Range Info）$\Rightarrow$ $\Psi=\dfrac{A}{2ikr}\big(e^{i(kr+2\delta_k)}-e^{-ikr}\big)$，可以差相位。

对比得

> **【$s$ 波散射振幅】**
> 
> $$f_s(\theta)=\frac{e^{2i\delta_k}-1}{2ik}=-\frac{1}{ik-k/\tan\delta_k}=-\frac{1}{ik+1/a_s}\qquad\text{（与 }\theta\text{ 无关）},$$
> 
> $$\sigma_{\rm tot}=8\pi|f_s|^2\quad\text{identical boson}\qquad(4\pi\ \text{for 可区分}).$$
>

1.  $|ka_s|\ll1$（or $|a_s|\ll\frac1k$，很小的 $a_s$）：$f_s(\theta)\simeq-a_s$，$\sigma=8\pi a_s^2$，此时 $\sigma_{\rm tot}$ 与 $a_s$ 正相关。 对应 $\sqrt{\frac{2\bar mV_0}{\hbar^2}}\,r_0$ 远离 $\pm\frac{\pi}{2}+n\pi$ 这些区域。

![图 9](/posts/cold-atom-course-notes-1/fig_9.png)

2.  $|ka_s|\gg1$：$f_s(\theta)\simeq-\frac{1}{ik}$，$\sigma=\frac{8\pi}{k^2}$，此时 $a_s\to\infty$，在 Resonance 区域。

![图 10](/posts/cold-atom-course-notes-1/fig_10.png)

结论：$a_s$ 仅在远离 Resonance region 代表散射强度。

**3⃝ $a_s\sim$ attractive & repulsive.** $a_s>0\Longleftrightarrow$ repulsive？

考虑刚球势，由边条件 $\chi_k(r=r_0)=0$ 必须有 $\delta_k=-kr_0$。

![图 11](/posts/cold-atom-course-notes-1/fig_11.png)

由 Low-Energy Approx.：$kr_0\ll1$，从而 $\frac{\tan\delta_k}{k}\approx\frac{\delta_k}{k}=-r_0=-a_s$。 此时 $a_s=r_0>0$，确实对应 repulsive $\Rightarrow$ 可对应 toy model，反映 Universality of Low-E Phys。

此时 repulsive & $a_s>0$ 有 bound state 是否矛盾？ 有 Low-E bound state 发生在 Scattering Resonance 附近，where $a_s\to\infty$，$E_b=-\frac{\hbar^2}{2\bar ma_s^2}\to0$ 令能； 但此处 $kr_0=ka_s\ll1$，从而 $a_s$ 很小，$|E_b|$ is deep enough to break the low-E approx. **或者说不在 Low-E 考虑范围内，还是 $\exists$ deep $E_b$。**

$$
a_s>0\Longleftrightarrow\text{Repulsive}\quad\begin{cases}\text{(1) } ka_s\ll1\ +\ \text{Low-E scattering state}\\ \text{(2) } E_b\ \text{deep enough}\end{cases}
\qquad\text{（远离 Resonance）}
$$

> **【总结：$a_s$ 的物理意义】**
> 
> $$\begin{gathered} \text{远离 Resonance（Linear Region）}\begin{cases}\text{(1) } \sigma\propto|a_s|^2\\ \text{(2) } a_s>0\ \text{Repulsive}\end{cases}\\[4pt] \text{Resonance Region}\begin{cases}\text{(1) } \sigma\propto1/k^2\\ \text{(2) } a_s\to\infty\end{cases} \end{gathered}$$
>
> 前者对应 BEC & Lattice Model（weak interaction？），后者对应 BCS–BEC Crossover。
>

远离 Resonance Region，亦即 linear region：$a_s\to0$ 时，$ka_s\ll1$ 区间大，从而 $\delta_k=-r_0k=-ka_s\approx\tan\delta_k$（刚球）。

![图 12](/posts/cold-atom-course-notes-1/fig_12.png)

## 2.9　$1/r^\alpha$ potential 与有限力程的兼容性

$1/r^\alpha$ 在 $r\to\infty$ 处的解也有 $\frac{\sin kr}{kr}$、$\frac{\cos kr}{kr}$ 形式，有 $\tan\delta_k\propto k^{\min\{2l+1,\ \alpha-2\}}$； 而 finite range potential $\tan\delta_k\propto k^{2l+1}$。为令 leading order term 等价：$2l_{\rm leading}+1\le\alpha-2$。 e.g. $s$-wave，$l_{\rm leading}=0\Rightarrow\alpha\ge3$（Van der Waals $\alpha=6$，合理）。

## 2.10　Zero-Range Model

动机：

- 2-body $\Rightarrow$ Many body，希望仅用 $s$-wave scattering length $a_s$ 来描述 Model 所有信息（Universality among Low-E Phys）；

- 仅在 $\vec r$ 相同时有 interaction $\Rightarrow r_0\to0$；

- “Effective”要求 reproduce 1⃝ Phase shift $\delta_k$、2⃝ Bound state $E_b$，与 $a_s$ 相容。

## 2.11　Pseudopotential

**Shortcoming of delta potential $V(\vec r)\propto\delta(\vec r)$：** $r\to0$ 处的 Schrödinger 方程。$r>0$ 正常为 $\chi(r)=\sin(kr+\delta_k)$，

$$
\begin{aligned}
\psi(r)=\frac{\chi(r)}{r}=\frac{\sin(kr+\delta_k)}{r}\ &\xrightarrow{\ r\to0\ }\ \frac{\sin\delta_k}{r}+\frac{\cos\delta_k\cdot kr}{r}
=k\cos\delta_k\Big(\frac{\tan\delta_k}{kr}+1\Big)\\
&=k\cos\delta_k\Big(1-\frac{a_s}{r}\Big)=-k\cos\delta_k\,a_s\Big(\frac1r-\frac1{a_s}\Big),
\end{aligned}
$$

$$
\chi(r)\xrightarrow{\ r\to0\ }-ka_s\cos\delta_k\Big(1-\frac{r}{a_s}\Big).
$$

Schrödinger Eqn.：

$$
\Big[-\frac{\hbar^2}{2m}\nabla^2+\Big(V(r)-\frac{\hbar^2k^2}{2m}\Big)\Big]\psi(r)=0 ,
$$

$r\to0$ 时 $V(r)\psi(r)$ 为 $\infty\times\infty$。

设写为 $V(r)\propto\delta(r)\hat O$，$\hat O$ 将 $1/r$ 去掉：$\hat O=\partial_rr$，从而 $\hat O\big(\frac1r-\frac1{a_s}\big)=-\frac{1}{a_s}$。

## 2.12　Fermi Pseudo Potential

> **【Fermi Pseudo Potential】**
> 
> $$\hat O(r)=\frac{2\pi\hbar^2a_s}{\bar m}\,\partial_r\cdot r,\qquad V(r)=\delta(r)\,\hat O(r).$$
>

Schrödinger Eqn：$\big[-\frac{\hbar^2}{2\bar m}\nabla^2+V(r)\big]\psi=E\psi$。由 $\psi(r)=\frac1r-\frac1{a_s}+o(kr)$，$V(r)\psi(r)=-\frac{2\pi\hbar^2}{\bar m}\delta(r)$，从而

$$
\Rightarrow\quad -\frac{\hbar^2}{2\bar m}\nabla^2\psi=\frac{2\pi\hbar^2}{\bar m}\delta(r).
$$

缺点：复杂！Non-hermitian！无法 Second Quantize。

## 2.13　Renormalizable Contact Potential

重整化途径修复 $\delta(r)$ Potential 的 short-range divergence。

e.g. spin-$\frac12$ fermions：

$$
\hat{\mathcal H}=\underbrace{\int\mathrm d^3r\sum_\sigma\Psi_\sigma^\dagger(\vec r)\Big(-\frac{\hbar^2}{2m}\nabla^2\Big)\Psi_\sigma(\vec r)}_{\text{单体作用}}
+\underbrace{\int\mathrm d^3r_1\int\mathrm d^3r_2\sum_{\sigma,\sigma'}\Psi_\sigma^\dagger(\vec r_1)\Psi_{\sigma'}^\dagger(\vec r_2)V_{\sigma\sigma'}(\vec r_1,\vec r_2)\Psi_{\sigma'}(\vec r_2)\Psi_\sigma(\vec r_1)}_{\text{二体作用}} .
$$

现在令 $V(\vec r)=g\delta(\vec r)$，有且仅有 $\uparrow\downarrow$ 有作用：

$$
\mathcal H=\int\mathrm d^3r\sum_\sigma\Psi_\sigma^\dagger(\vec r)\Big(-\frac{\hbar^2}{2m}\nabla^2\Big)\Psi_\sigma(\vec r)
+g\int\mathrm d^3r\,\Psi_\uparrow^\dagger(\vec r)\Psi_\downarrow^\dagger(\vec r)\Psi_\downarrow(\vec r)\Psi_\uparrow(\vec r),
$$

spatial form 可表示 $\delta(\vec r)$ 势的 spatial dependence。 换为 momentum space（要求系统平移对称，从而有 momentum conservation）：

$$
\psi_\sigma(\vec r)=\frac{1}{\sqrt V}\int\mathrm d^3k\,e^{i\vec k\cdot\vec r}\psi_\sigma(\vec k)=\frac{1}{\sqrt V}\sum_{\vec k}e^{i\vec k\cdot\vec r}\psi_\sigma(\vec k),
$$

从而

$$
\hat{\mathcal H}=\sum_\sigma\sum_{\vec k}\frac{\hbar^2k^2}{2m}\psi_\sigma^\dagger(\vec k)\psi_\sigma(\vec k)
+\underbrace{\frac{g}{V}\sum_{\vec k}\sum_{\vec k_1,\vec k_2}\Psi^\dagger_{\frac{\vec k}{2}+\vec k_1,\uparrow}\Psi^\dagger_{\frac{\vec k}{2}-\vec k_1,\downarrow}\Psi_{\frac{\vec k}{2}-\vec k_2,\downarrow}\Psi_{\frac{\vec k}{2}+\vec k_2,\uparrow}}_{\text{scattering process}},
\qquad \vec k:\ \text{c.o.m.\ momentum}.
$$

积一个 $\int\mathrm d^3r\to\delta(\vec k_1-\vec k_2)$，抵掉一个 $\int\mathrm d^3k$；有 4 个 $\psi$，出 4 个 $1/\sqrt V$，$\int\mathrm d^3r$ 抵消一个 $V$，出一个动量守恒。

## 2.14　2-body scattering T-matrix

Why T-matrix：有 $f=\dfrac{m}{4\pi\hbar^2}T_2$（**check 散射振幅**）。$k_1=k_2$（Energy conservation），on-shell scattering。

![图 13](/posts/cold-atom-course-notes-1/fig_13.png)

$\vdots$类似等比数列 $\Rightarrow$

$$
T_2=g+\frac1V\sum_pg\,\frac{1}{E-\frac{\hbar^2p^2}{2\bar m}}\,g+\cdots
$$

Schwinger–Dyson equation $\Rightarrow$

$$
T_2=g+\frac1V\sum_pg\,\frac{1}{E-\frac{\hbar^2p^2}{2\bar m}}\,T_2,\qquad
\text{从而}\quad T_2(E)=\frac{g}{1-\frac gV\sum_p\frac{1}{E-\frac{\hbar^2p^2}{2\bar m}+i0^+}} .
$$

## 2.15　ultraviolet divergence

$$
\frac1V\sum_p\frac{1}{E-\frac{\hbar^2p^2}{2\bar m}}\ \propto\ \int_0^{+\infty}p^2\mathrm dp\,\frac{1}{E-\frac{\hbar^2p^2}{2\bar m}}
$$

在 $p\to\infty$ 处积分发散，高能处发散，因为 (zero) short-range / high-E 出问题：ultraviolet Divergence。 **还存在 Infrared Divergence，对应 low-energy / large-scale Phys 出问题（BEC 中遇到）。**

因为 $\delta(r)$ 在 $k$-空间分布均匀，即使 $k$ 很大也有等权重的 interaction。 实际上，$V(k)$ 应在高能处趋于 0。

![图 14](/posts/cold-atom-course-notes-1/fig_14.png)

Dilemma：1⃝ 需要 neglect $r< r_0$ 细节；2⃝ 需要 $V(r< r_0)$ 短程势中 $k$-space 的 **cut off** 细节。

## 2.16　Renormalization

$$
\begin{aligned}
T_2(E)&=\frac{1}{\frac1g-\frac1V\sum_p\frac{1}{E-\frac{\hbar^2p^2}{2\bar m}}}
=\frac{1}{\Big(\frac1g+\frac1V\sum_p\frac{1}{\frac{\hbar^2p^2}{2\bar m}}\Big)-\frac1V\Big(\sum_p\frac{1}{E-\frac{\hbar^2p^2}{2\bar m}}+\sum_p\frac{1}{\frac{\hbar^2p^2}{2\bar m}}\Big)} ,
\end{aligned}
$$

第二个括号在高能处抵消。具体而言

$$
\sum_p\frac{1}{E-\frac{\hbar^2p^2}{2\bar m}}+\sum_p\frac{1}{\frac{\hbar^2p^2}{2\bar m}}=-\frac{ikm}{4\pi\hbar^2}V,\qquad m=2\bar m,
$$

从而

$$
T_2(E)=\frac{1}{\frac1g+\frac1V\sum_p\frac{1}{\hbar^2p^2/m}+\frac{ikm}{4\pi\hbar^2}} .
$$

另一方面，we need to reproduce $f=\dfrac{1}{\frac{1}{a_s}+ik}$，$f=\dfrac{m}{4\pi\hbar^2}T_2$，即 $T_2=\dfrac{1}{\frac{m}{4\pi\hbar^2}\big(\frac1{a_s}+ik\big)}$。

从而得到 renormalization identity（将 $g$ 和 Model 唯一有效参数，scattering length $a_s$ 联系起来）：

> **【Renormalization identity】**
> 
> $$\frac{m}{4\pi\hbar^2a_s}=\frac1g+\frac1V\sum_p\frac{1}{\hbar^2p^2/m} .$$
>

故可以先取 $V=g\delta(r)$ 为等效 zero-range potential，之后遇到形如 $\sum_p\frac{1}{p^2}$ 的发散（Ultraviolet divergence）， 或要改为 $a_s$ 描述时，利用上述 Renormalization Relation 即可。

$$
\left.\begin{array}{c}
\text{Localize some theory}\\ \downarrow\\ \text{ultraviolet divergence}\\ \downarrow\\ \text{Using Renormalization Relation between $g$ \& parameter $a_s$}\\ \downarrow\\ \text{absorb the divergence into } g
\end{array}\right\}\ \text{Renormalization Theory}
$$

若 many-body 可用上述方法 $\to$ renormalizable，e.g. spin-$\frac12$ fermions； 若用不了，则有 extra-high energy scale emerged in few/many-body system，e.g. 3-body boson problem。

## 3　Interacting Bosons & BEC

## 3.1　Definition of interacting BEC

one-body density matrix：

$$
\rho(\vec r,\vec r')=N\int\mathrm d^3r_2\cdots\mathrm d^3r_N\sum_sp_s\,\Psi_s^*(\vec r,\vec r_2,\dots,\vec r_N)\Psi_s(\vec r',\vec r_2,\dots,\vec r_N)
=\langle \hat\Psi^\dagger(\vec r)\hat\Psi(\vec r')\rangle ,
$$

前者为多体波函数表示，后者为 2nd quantized form。diagonalization：

$$
\rho(\vec r,\vec r')=\sum_iN_i\,\psi_i^*(\vec r)\psi_i(\vec r') ,
$$

在 $\{\psi_i\}$ 基底下，$\rho$ 仅有对角项，各 mode 间无 correlation；$N_i$ 为 $\psi_i$ mode 的占据数。

> **【BEC 的定义】**
> 
> $$\lim_{N\to\infty}\frac{N_i}{N}\ \longrightarrow\ \begin{cases} \text{均为 }0: & \text{normal}\\ \text{有 1 个非零}: & \text{simple BEC}\\ \text{}>1\text{ 个非零}: & \text{fragmented BEC} \end{cases}$$
>

BEC 对应 Off-Diagonal Long Range Order，从 correlation 中看出；可进一步用 many-body $\hat\rho$ 定义不同 order 的 simple BEC。

## 3.2　Simple BEC wavefunction reconstruction

$$
\rho(\vec r,\vec r')\simeq N_0\,\psi^*(\vec r)\psi(\vec r')\simeq N\psi^*(\vec r)\psi(\vec r')
$$

仅研究低能、长波激发，故近似合理。

1.  pure product state：$\Psi(\vec r_1,\dots,\vec r_N)=\prod_{i=1}^N\psi(\vec r_i)$ $\Rightarrow$ Hydrodynamics Method；

2.  coherent state：$|\Psi\rangle=e^{\int\mathrm d^3r\sqrt{N_0}\,\psi(\vec r)\hat\Psi^\dagger(\vec r)}|0\rangle$ $\Rightarrow$ Bogoliubov Method。

**$\Rightarrow$ 最终求出相同的低能激发。**

## 3.3　Hydrodynamic Theory

用 pure product state $\Psi(\vec r_1,\dots,\vec r_N)=\prod_{i=1}^N\psi(\vec r_i)$（均在同一个 mode $\psi$）。用 Pseudo-potential：

$$
\hat{\mathcal H}=\sum_{i=1}^N\Big(\frac{\hat p_i^2}{2m}+V(\vec r_i)\Big)+\sum_{i< j}\frac{4\pi\hbar^2a_s}{m}\delta(\vec r_{ij})\frac{\partial}{\partial r_{ij}}r_{ij}
$$

仅考虑长波，故 $\frac{\partial}{\partial r_{ij}}r_{ij}$ vanish（即 $\Psi$ 在空间上 vary 不如 $r_{ij}$ 快，作用后基本不变）。

$$
\begin{aligned}
\mathcal E&=\frac{\langle \Psi|\hat{\mathcal H}|\Psi\rangle}{\langle \Psi|\Psi\rangle}=N\int\mathrm d^3r\,\psi^*(\vec r)\Big(-\frac{\hbar^2\nabla^2}{2m}+V(\vec r)\Big)\psi(\vec r)\\
&\quad+\frac{N(N-1)}{2}\,\frac{4\pi\hbar^2a_s}{m}\int\mathrm d^3r_1\mathrm d^3r_2\,\psi^*(\vec r_1)\psi^*(\vec r_2)\delta(\vec r_{12})\psi(\vec r_2)\psi(\vec r_1),
\end{aligned}
$$

于是

$$
\frac{\mathcal E}{N}=\int\mathrm d^3r\Big[\psi^*(\vec r)\Big(-\frac{\hbar^2\nabla^2}{2m}+V(\vec r)\Big)\psi(\vec r)+\frac{N-1}{2}\frac{4\pi\hbar^2a_s}{m}|\psi(\vec r)|^4\Big].
$$

**对 $\psi^*(\vec r)$ 变分求极值：**

$$
\frac{\delta}{\delta\psi^*(\vec r)}\Big(\frac{\mathcal E}{N}\Big)=\Big(-\frac{\hbar^2\nabla^2}{2m}+V(\vec r)\Big)\psi(\vec r)+NU|\psi|^2\psi .
$$

再加入总粒子数不变 $\delta\mathcal E-\mu\delta N=0$，redefine $\sqrt N\psi$ as $\psi$，有

> **【Time-Independent GP Equation（含 $\mu$）】**
> 
> $$\Big[-\frac{\hbar^2}{2m}\nabla^2+V(\vec r)\Big]\psi+U|\psi|^2\psi=\mu\psi$$
>

$U|\psi|^2\psi$：多出描述 macro-occupation 的 interaction。 **$\mu$ 来自粒子数守恒。对于 $n=n_0$、$V_s=0$ 的 Ground state，$Un_0\psi=\mu\psi$，从而 $\mu=Un_0$。**

对应的 Time-dependent GP Eqn.：

$$
\Big(-\frac{\hbar^2\nabla^2}{2m}+V(\vec r)\Big)\psi+U|\psi|^2\psi=i\hbar\frac{\partial\psi}{\partial t} .
$$

TIGPE $\Rightarrow$ 确定基态分布；TDGPE $\Rightarrow$ 计算低能激发。

## 3.4　Time-dependent GP Eqn $\to$ Hydrodynamic Eqn

令 $\psi=\sqrt n\,e^{i\theta}$ 代入方程。**平面波 $e^{i\vec k\cdot\vec r}$，$\theta=\vec k\cdot\vec r$，则类比得 $\nabla\theta=\vec k\Rightarrow$ 定义 $\vec v_s\equiv\frac{\hbar\nabla\theta}{m}$。**

实部：

$$
\hbar\frac{\partial\theta}{\partial t}=-\Big[-\frac{\hbar^2}{2m}\frac{1}{\sqrt n}\nabla^2\sqrt n+\frac12mv_s^2+V(\vec r)+Un\Big]
$$

> **【Hydrodynamic equations】**
> 
> $$m\frac{\partial\vec v_s}{\partial t}=-\nabla\Big(\underbrace{-\frac{\hbar^2}{2m}\frac{1}{\sqrt n}\nabla^2\sqrt n}_{\text{Quantum Pressure}}+\underbrace{\tfrac12mv_s^2}_{\text{Kinetic}}+\underbrace{V(\vec r)}_{\text{Trap}}+\underbrace{Un}_{\text{Interacting}}\Big)\quad\text{（牛顿方程）},$$
> 
> $$\frac{\partial n}{\partial t}+\nabla\cdot(n\vec v_s)=0\quad\text{（虚部，连续性方程）}.$$
>

总结：BEC 自带“流体”属性。（Strong interaction 也可有类似的 hydrodynamical behavior。）

## 3.5　$V(\vec r)=0$

对于 $V(\vec r)=0$ 有 $\mu=Un_0$，$n_0=|\psi|^2$。 基态 $\Rightarrow$ uniform $n=n_0$，$\vec v_s=0$；低能激发 $\Rightarrow$ $n=n_0+\delta n$。此时的 Hydrodynamical Eqn.：

$$
\begin{cases}
m\dfrac{\partial\vec v_s}{\partial t}=-\nabla\Big(-\dfrac{\hbar^2}{2m}\dfrac{1}{\sqrt n}\nabla^2\sqrt n+\dfrac12mv_s^2+V(\vec r)+Un\Big)\\[8pt]
\dfrac{\partial n}{\partial t}+\nabla\cdot(n\vec v_s)=0
\end{cases}
$$

$\nabla^2\sqrt n$ 与 $v_s^2$ 为二阶小量，$V(\vec r)=0$。

$$
\Rightarrow\ \begin{cases} m\dfrac{\partial\vec v_s}{\partial t}=-U\nabla\delta n\\[6pt] \dfrac{\partial\delta n}{\partial t}=-\nabla\cdot(n_0\vec v_s)\end{cases}
\ \overset{\text{结合}}{\Longrightarrow}\ \frac{\partial^2\delta n}{\partial t^2}-\frac{Un_0}{m}\nabla^2\delta n=0\quad\text{（波动方程）}.
$$

故 $V(\vec r)=0$ 时，Interacting BEC 低能激发形如波动（因为要求有 $U$）。 而一般 normal phase（e.g. 气体）中的 heat、Brownian motion 按照扩散方程传播：

$$
\frac{\partial W}{\partial t}-D\nabla^2W=0 .
$$

在 2-fluid model 中会看到 heat transfer 从 diffusive transfer $\to$ wave-like transfer 的转变（superfluid transition）。 **注意到现在未考虑 normal–BEC transition，而单讨论 BEC。**

## 3.6　phonon mode

> **【phonon mode】**
> 
> $$\frac{\partial^2\delta n}{\partial t^2}-\frac{Un_0}{m}\nabla^2\delta n=0\ \Rightarrow\ \text{phonon mode，线性色散：}\quad \omega(\vec k)=\sqrt{Un_0/m}\,|\vec k|$$
>
> （Goldstone mode）。
>

## 3.7　Superfluidity & Critical Velocity

moving impurity in BEC：

$$
\begin{cases} m_0\vec v_i=m_0\vec v_f+\vec q & \text{（动量守恒）}\\[2pt] \dfrac{m_0v_i^2}{2}=\dfrac{m_0v_f^2}{2}+c|\vec q| & \text{（能量守恒）}\end{cases}
$$

$\vec v_f=\vec v_i-\vec q/m_0\Rightarrow\vec v_i\cdot\vec q-c|\vec q|=\frac{q^2}{2m_0}$，则 $|\vec v_i|< c$ 时无解。 从而 impurity 的 movement 不会激发 BEC，从而不受到 friction。 $c=\sqrt{Un_0/m}$ 同时也是 superfluid critical velocity。

> **【Landau criterion for SF critical velocity】**
>
> 对更一般的 Dispersion $\longrightarrow$ critical velocity $v_c=\min\Big(\dfrac{\varepsilon(\vec q)}{|\vec q|}\Big)$。

## 3.8　Thomas–Fermi Distribution

$$
\begin{cases}
m\dfrac{\partial\vec v_s}{\partial t}=-\nabla\Big(-\dfrac{\hbar^2}{2m}\dfrac{1}{\sqrt n}\nabla^2\sqrt n+\dfrac12mv_s^2+V(\vec r)+Un\Big)\\[8pt]
\dfrac{\partial n}{\partial t}+\nabla\cdot(n\vec v_s)=0
\end{cases}
$$

忽略 Quantum pressure term，此时基态应有 $\vec v_s=0$，从而

$$
n_0(\vec r)=\frac{\mu-V(\vec r)}{U}\qquad\text{（}\mu\text{ 来自总粒子数守恒）}.
$$

$\mu< V(\vec r)$：$n_0(\vec r)=0$；$\mu=V(R)$ 给出 BEC 边界。 对于 harmonic trap，$n_0(\vec r)$ 形状为倒置 parabola $\to$ **Thomas–Fermi 分布**（Thomas–Fermi Distribution）。 若 $V(\vec r)=\frac12m\omega^2r^2$，则 $\mu=\frac12m\omega^2R^2$。

## 3.9　Quantum Pressure & Kinetic term 是否可略？

总粒子数 $N=\int\mathrm d^3r\,n_0(\vec r)=\int4\pi r^2\mathrm dr\,\frac{\frac12m\omega^2(R^2-r^2)}{U}\propto R^5\ \Rightarrow\ R\propto N^{1/5}$。

$$
m\frac{\partial\vec v_s}{\partial t}=-\nabla\Big(\underbrace{-\frac{\hbar^2}{2m}\frac{1}{\sqrt n}\nabla^2\sqrt n}_{\text{Quantum Pressure}}+\underbrace{\tfrac12mv_s^2}_{\text{Kinetic}}+\underbrace{V(\vec r)}_{\text{Trap}}+\underbrace{Un}_{\text{Interacting}}\Big)
$$

$$
\begin{array}{lll}
\text{Interaction}: & UnN\sim U\dfrac{N}{R^3}N\sim N^{7/5} & \\[4pt]
\text{Potential}: & V_{\rm tot}\sim\frac12m\omega^2R^2\cdot N\sim N^{7/5} & \Big\}\ \text{主导并 compete}\\[4pt]
\text{Kinetic}: & K\sim\dfrac{\hbar^2}{m}(\nabla\theta)^2N\sim\dfrac{1}{R^2}N\sim N^{3/5} & \\[4pt]
\text{Quantum Pressure}: & \Big(\dfrac{1}{\sqrt n}\nabla^2\sqrt n\Big)N\sim\dfrac{1}{R^2}N\sim N^{3/5} &
\end{array}
$$

在热力学极限下，$N\to\infty$，Kinetic Energy & Quantum Pressure 可略。

对于 non-interacting BEC（$U=0$，上述讨论 fail）：kinetic energy v.s. harmonic trap $\Rightarrow$ Gaussian density distribution。

而 interacting BEC，GS kinetic 可略，变为 interaction v.s. trap $\Rightarrow$ inverted parabola。

![图 15](/posts/cold-atom-course-notes-1/fig_15.png)

## 3.10　Harmonic Trap 低能激发

类似地加一些 density fluctuation：

$$
n(\vec r,t)=n_0(\vec r)+\delta n=\frac{\mu-V(\vec r)}{U}+\delta n(\vec r,t).
$$

此时流体方程给出

$$
\frac{\partial^2\delta n}{\partial t^2}=\nabla\Big[\Big(\frac{\mu-V(\vec r)}{m}\Big)\nabla\delta n\Big]
=\nabla\Big(\frac{\mu-V(\vec r)}{m}\Big)\cdot\nabla\delta n+\frac{Un_0(\vec r)}{m}\nabla^2\delta n .
$$

$n_0(\vec r)$ 在空间中变化率 $\sim1/R$；$\nabla\delta n\sim k\delta n$，波动传播。

1.  $k\gg1/R$：变为 $\frac{\partial^2}{\partial t^2}\delta n-c^2(\vec r)\nabla^2\delta n=0$，$c(\vec r)=\sqrt{Un_0(\vec r)/m}$，有 local sound velocity。

2.  $k\sim1/R$ 时，第一项变得重要，出现 collective mode。 e.g. $V(\vec r)=\frac12m\omega_0^2r^2$，$\delta n=P_l^{2n_r}(r/R)\,r^lY_{lm}(\theta,\phi)$。

$$
\omega(n_r,l)=\omega_0\sqrt{2n_r^2+2n_rl+3n_r+l}\qquad\text{vs.}\qquad \omega(n_r,l)=\omega_0(2n_r+l)\ \ \text{（non-interacting）},
$$

$$
\begin{cases} n_r=0: & \text{surface mode：dipole, quadrupole, breathing}\\ n_r\neq0: & \text{compressional mode}\end{cases}
$$

## 3.11　Anisotropic Expansion & inverted aspect ratio after TOF

trap potential turned off $\Rightarrow$ 加速度 $\propto\nabla(Un_0)$。对于各向异性 trap potential

$$
V(\vec r)=\frac12m\omega_z^2z^2+\frac12m\omega_\perp^2(x^2+y^2),\qquad \omega_z\ll\omega_\perp,
$$

从而 $R_z=\sqrt{\frac{2\mu}{m\omega_z^2}}\gg R_\perp=\sqrt{\frac{2\mu}{m\omega_\perp^2}}$，从而 $\partial_zn_0\ll\partial_{x,y}n_0\Rightarrow$ after TOF，$v_z\ll v_{x,y}$。

![图 16](/posts/cold-atom-course-notes-1/fig_16.png)

## 3.12　2-fluid hydrodynamics

（室温下也有声速，因为忽略了 $T< T_c$ 时的一种 mode。）

$$
\text{2-fluid}\ \to\ \text{SF component}\ \&\ \text{normal component};
$$

$$
\text{SF}:\ \begin{cases}\text{1st}\\ \text{2nd}\end{cases}\text{sound wave}\ \longleftarrow\ \text{hybridized heat \& density}.
$$

$\downarrow$ 升温 Normal phase：一种变为纯 density wave（声波），另一种变为 heat wave（wave $\to$ diffusive transition）。 （室温下热按 diffusive 性质传播。）

## 3.13　Bogoliubov Theory

（Spinless boson，uniform system）

$$
\hat H=\sum_k(\epsilon_k-\mu)\hat a_k^\dagger\hat a_k+\underbrace{\frac{g}{2V}\sum_{\substack{k_1k_2k_3k_4\\k_1+k_2=k_3+k_4}}\hat a_{k_1}^\dagger\hat a_{k_2}^\dagger\hat a_{k_3}\hat a_{k_4}}_{\text{（微扰）}},\qquad \epsilon_k=\frac{\hbar^2k^2}{2m}.
$$

non-interacting limit GS $\to$ all in zero-momentum state。用 coherent state 作为 $|G_0\rangle\propto e^{\sqrt{N_0}\,a_{k=0}^\dagger}|0\rangle$，$N_0\simeq N$：

$$
\langle G_0|\hat a_{k=0}|G_0\rangle=\langle G_0|\hat a^\dagger_{k=0}|G_0\rangle=\sqrt{N_0},\qquad \langle G_0|\hat a_{k=0}^\dagger\hat a_{k=0}|G_0\rangle=N .
$$

0-th order：

$$
\frac{\mathcal E}{V}=\underbrace{-\mu n_0+\frac U2n_0^2}_{\text{mean field energy density}}\qquad\text{（将所有 $\hat a_k^\dagger$、$\hat a_k$ 换为 $\sqrt{N_0}$ 即可）}.
$$

对于基态 $\frac{\mathcal E}{V}$ 取 min $\Rightarrow\mu=Un_0$。

下一阶，考虑非零动量：

$$
\hat H=\sum_k(\epsilon_k-\mu)a_k^\dagger a_k+\frac{U}{2V}\sum_{k_1+k_2=k_3+k_4}a_{k_1}^\dagger a_{k_2}^\dagger a_{k_3}a_{k_4}
$$

四个算符中取一组为 $k$、一组为 $0$（两组动量分别为 $\pm k$）。从而

$$
\hat H_{\rm Bog}=\sum_{k\neq0}(\epsilon_k-\mu+2Un)a_k^\dagger a_k+\underbrace{\frac{Un}{2}\sum_{k\neq0}\big(a_k^\dagger a_{-k}^\dagger+a_{-k}a_k\big)}_{\text{粒子数不守恒过程}}
$$

此处去掉 $k=0$ 的部分。可对角化 $\Rightarrow$

$$
\begin{aligned}
\hat H_{\rm Bog}&=\sum_{k\neq0}(\epsilon_k+Un)a_k^\dagger a_k+\frac{Un}{2}\sum_{k\neq0}\big(a_k^\dagger a_{-k}^\dagger+a_{-k}a_k\big)\\
&=\frac12\sum_{k\neq0}\begin{pmatrix}a_k^\dagger & a_{-k}\end{pmatrix}\begin{pmatrix}\epsilon_k+Un & Un\\ Un & \epsilon_{-k}+Un\end{pmatrix}\begin{pmatrix}a_k\\ a_{-k}^\dagger\end{pmatrix}.
\end{aligned}
$$

（Proof）

$$
\begin{aligned}
&\frac12\sum_{k\neq0}\begin{pmatrix}a_k^\dagger & a_{-k}\end{pmatrix}\begin{pmatrix}(\epsilon_k+Un)a_k+Un\,a_{-k}^\dagger\\ Un\,a_k+(\epsilon_k+Un)a_{-k}^\dagger\end{pmatrix}\\
&=\frac12\Big[\sum_{k\neq0}(\epsilon_k+Un)\big(a_k^\dagger a_k+a_{-k}a_{-k}^\dagger\big)+\sum_{k\neq0}Un\big(a_k^\dagger a_{-k}^\dagger+a_{-k}a_k\big)\Big]\\
&\xrightarrow{\ \text{去掉一个 }\sum_{k\neq0}(\epsilon_k+Un)\ }\ \sum_{k\neq0}(\epsilon_k+Un)a_k^\dagger a_k+\frac{Un}{2}\sum_{k\neq0}\big(a_k^\dagger a_{-k}^\dagger+a_{-k}a_k\big).
\end{aligned}
$$

令

$$
\begin{cases} a_k=u_k\alpha_k-v_k\alpha_{-k}^\dagger\\ a_{-k}^\dagger=-v_k\alpha_k+u_k\alpha_{-k}^\dagger\end{cases}\qquad
u_k^2=\frac12\Big(\frac{\epsilon_k+Un}{\mathcal E_k}+1\Big),\quad v_k^2=\frac12\Big(\frac{\epsilon_k+Un}{\mathcal E_k}-1\Big),
$$

> **【Bogoliubov 变换】**
> 
> $$\begin{pmatrix}a_k\\ a_{-k}^\dagger\end{pmatrix}=\begin{pmatrix}u_k & -v_k\\ -v_k & u_k\end{pmatrix}\begin{pmatrix}\alpha_k\\ \alpha_{-k}^\dagger\end{pmatrix}$$
>

从而

$$
\begin{aligned}
H&=\frac12\sum_{k\neq0}\begin{pmatrix}\alpha_k^\dagger & \alpha_{-k}\end{pmatrix}\begin{pmatrix}u_k & -v_k\\ -v_k & u_k\end{pmatrix}^{\!\dagger}
\begin{pmatrix}\epsilon_k+Un & Un\\ Un & \epsilon_k+Un\end{pmatrix}\begin{pmatrix}u_k & -v_k\\ -v_k & u_k\end{pmatrix}\begin{pmatrix}\alpha_k\\ \alpha_{-k}^\dagger\end{pmatrix}\\
&=\frac12\sum_{k\neq0}\begin{pmatrix}\alpha_k^\dagger & \alpha_{-k}\end{pmatrix}\begin{pmatrix}u_k & -v_k\\ -v_k & u_k\end{pmatrix}
\begin{pmatrix}(\epsilon_k+Un)u_k-Unv_k & -(\epsilon_k+Un)v_k+Unu_k\\ -(\epsilon_k+Un)v_k+Unu_k & (\epsilon_k+Un)u_k-Unv_k\end{pmatrix}\begin{pmatrix}\alpha_k\\ \alpha_{-k}^\dagger\end{pmatrix}\\
&=\frac12\sum_{k\neq0}\begin{pmatrix}\alpha_k^\dagger & \alpha_{-k}\end{pmatrix}
\begin{pmatrix}\cdots & Un(u_k^2+v_k^2)-2(\epsilon_k+Un)u_kv_k\\ \cdots & (\epsilon_k+Un)(u_k^2+v_k^2)-2Unu_kv_k\end{pmatrix}\begin{pmatrix}\alpha_k\\ \alpha_{-k}^\dagger\end{pmatrix}.
\end{aligned}
$$

Diagonalization：$Un(u_k^2+v_k^2)-2(\epsilon_k+Un)u_kv_k=0$，$u_k^2-v_k^2=1$，

> **【Bogoliubov 色散】**
> 
> $$u_k^2=\frac12\Big(\frac{\epsilon_k+Un}{\mathcal E_k}+1\Big),\quad v_k^2=\frac12\Big(\frac{\epsilon_k+Un}{\mathcal E_k}-1\Big),\quad \mathcal E_k=\sqrt{\epsilon_k(\epsilon_k+2Un)},$$
> 
> $$H=\sum_{k\neq0}\mathcal E_k\alpha_k^\dagger\alpha_k+\underbrace{\frac12\sum_{k\neq0}\big(\mathcal E_k-(\epsilon_k+Un)\big)}_{\text{零点能}} .$$
>

此时 $\alpha_k$ 才有良定的色散关系 $\mathcal E_k=\sqrt{\epsilon_k(\epsilon_k+2Un)}$（Quasi-Particle）。 **准粒子基态** $\alpha_k|G\rangle=0$，从而

$$
{}|G\rangle=e^{\sqrt{N_0}\,a_{k=0}^\dagger}\,e^{-\sum_{k\neq0}\frac{v_k}{u_k}a_k^\dagger a_{-k}^\dagger}|0\rangle .
$$

### The Healing Length

$$
\text{Dispersion}:\ \mathcal E_k=\sqrt{\epsilon_k(\epsilon_k+2Un)}\ \sim\ \begin{cases}\sqrt{2Un\epsilon_k}=\hbar\sqrt{\frac{Un}{m}}\,|k|, & \epsilon_k\ll Un\\[4pt] \epsilon_k\propto|k|^2, & \epsilon_k\gg Un\end{cases}
$$

> **【Healing length 与声速】**
>
> 存在一个中间过渡态：$\dfrac{\hbar^2}{2m\xi^2}=Un_0\ \Rightarrow\ \xi$：**愈合长度**（healing length）。 linear dispersion 声速 $c=\sqrt{Un/m}$，这与 Hydrodynamics 结果一样。

$$
\begin{array}{c|cc}
 & u_k^2=\frac12\big(\frac{\epsilon_k+Un}{\mathcal E_k}+1\big) & v_k^2=\frac12\big(\frac{\epsilon_k+Un}{\mathcal E_k}-1\big)\\\hline
k\to0 & \sim c/|k| & \sim c/|k|\ \ (\Rightarrow\text{二者差为 1})\\
k\to\infty & 1 & 0
\end{array}
$$

### 零点能修正 — Lee–Huang–Yang correction

$$
E_0=\frac12\sum_{k\neq0}(\mathcal E_k-\epsilon_k-gn_0)=\frac12\sum_k\frac{-(gn_0)^2}{\mathcal E_k+\epsilon_k+gn_0}
$$

利用 $\big(\mathcal E_k-(\epsilon_k+gn_0)\big)\big(\mathcal E_k+(\epsilon_k+gn_0)\big)=\mathcal E_k^2-(\epsilon_k+gn_0)^2=-(gn_0)^2$。 加入 0-momentum 能量：

$$
\frac{\mathcal E}{V}=\frac{gn^2}{2}+\frac{1}{2V}\sum_{k\neq0}\frac{-(gn)^2}{\mathcal E_k+\epsilon_k+gn}
\ \xrightarrow{\ k\to\infty\ }\ \propto\sum_{k\neq0}\frac{m}{\hbar^2k^2}\quad\text{（在 }k\to\infty\text{ 处发散）}.
$$

renormalization $\Rightarrow g=U+\frac{U^2}{V}\sum_k\frac{1}{2\epsilon_k}$，从而

> **【Lee–Huang–Yang】**
> 
> $$\frac{\mathcal E_{\rm LHY}}{V}=\frac{Un^2}{2}+\frac{(Un)^2}{2V}\sum_k\Big(\frac{1}{2\epsilon_k}-\frac{1}{\mathcal E_k+\epsilon_k+Un}\Big)=\frac{Un^2}{2}\Big(1+\frac{128}{15\sqrt\pi}\sqrt{na_s^3}\Big).$$
>

**Summary：用 Renormalization 修正 diverged vacuum energy，将 $g$ 变为 $U$ & $a_s$。** 在 GS 非简并时修正定量，简并则定性。

### Quantum Depletion

Quantum Depletion：占据在 finite momentum 的粒子数。 由于 Bogoliubov 为 Perturbative theory，故应有 $N_{dp}\ll N$。$|G\rangle$ 非 Boson’s vacuum state，而为 QP’s vacuum state。

$$
N_{dp}=\langle G|\sum_{k\neq0}a_k^\dagger a_k|G\rangle=\sum_kv_k^2,\qquad
{}|G\rangle=e^{\sqrt{N_0}\,a_{k=0}^\dagger}e^{-\sum_{k\neq0}\frac{v_k}{u_k}a_k^\dagger a_{-k}^\dagger}|0\rangle .
$$

从而

$$
n_{dp}=\frac1V\sum_{k\neq0}v_k^2=\frac{1}{3\pi^2}\Big(\frac{mc}{\hbar}\Big)^3\propto\frac{1}{\xi^3}.
$$

> **【Bogoliubov 自洽的一个前提】**
>
> 微扰成立条件之一：$\dfrac{n_{dp}}{n}\propto\dfrac{d^3}{\xi^3}\ll1$，即 $d\ll\xi$（$d$ 为平均间距），$na_s^3\ll1$ 时成立。

进一步考虑 $\sum_{k\neq0}v_k^2$ 的发散问题。已讨论：

$$
\begin{cases}
k\to0: & v_k^2\to1/k,\quad \begin{cases}\text{3D}: & \int_0\frac1k\,\mathrm d^3k\ \text{Converge}\\ \text{1D}: & \int_0\frac1k\,\mathrm dk\ \text{Diverge}\ \ \text{（infrared divergence，1D 不存在 BEC）}\end{cases}\\[10pt]
k\to\infty: & v_k^2\to1/k^4,\quad \text{则 }\le\text{3D 均 Converge}
\end{cases}
$$

3D 时无红外 & 紫外发散 $\Rightarrow$ self-consistent Quantum depletion。

### The Beliaev–Landau Damping

考虑高阶微扰。现在考虑 3 个非零动量：

$$
V_{\rm int}=\frac{g\sqrt{N_0}}{V}\sum_{k_1k_2k_3}\big(a_{k_1}^\dagger a_{k_2}^\dagger a_{k_3}+a_{k_1}^\dagger a_{k_2}a_{k_3}\big)
$$

$\downarrow$ Bogoliubov 变换：

$$
\text{(i) }\alpha_{k_1}^\dagger\alpha_{k_2}^\dagger\alpha_{k_3}\quad
\text{(ii) }\alpha_{k_1}^\dagger\alpha_{k_2}\alpha_{k_3}\quad
\text{(iii) }\alpha_{k_1}^\dagger\alpha_{k_2}^\dagger\alpha_{k_3}^\dagger\quad
\text{(iv) }\alpha_{k_1}\alpha_{k_2}\alpha_{k_3}
$$

- \(i\) **Beliaev damping**、(ii) **Landau damping**：damping rate & lifetime of QP，$\sim$ 自发辐射（H atom）；

- (iii)(iv)：Energy not conserved，off-shell 2nd perturbation，**vacuum polarization**，$\sim$ Lamb shift（H atom），对 vacuum state 的修正。

QP $\sim$ 能级（H atom）。

**1⃝ $\alpha_{k_1}^\dagger\alpha_{k_2}^\dagger\alpha_{k_3}$：Beliaev Damping 在 $T=0$ 主导.** 同时存在 2 个 QP 的 Probability 小，从而 Landau Damping $T=0$ 时 negligible。 矩阵元：$M_{q,k-q,k}\,\alpha_{k-q}^\dagger\alpha_q^\dagger\alpha_k$。Fermi Golden Rule：

$$
\frac1\tau=\frac{2\pi}{\hbar}\sum_q|M_{kq}|^2\delta(\mathcal E_k-\mathcal E_q-\mathcal E_{k-q})\propto k^5 .
$$

$k$ 小时 $\frac\hbar\tau\ll\mathcal E_k$，从而 QP well-defined。

**2⃝ $\alpha_{k_1}^\dagger\alpha_{k_2}\alpha_{k_3}$：Landau Damping（+h.c.）.** 考虑 $K_{k+q,q,k}\,\alpha_{k+q}^\dagger\alpha_k\alpha_q$，从而

$$
\frac{\mathrm df_k}{\mathrm dt}=-\frac{2\pi}{\hbar}\sum_q|K_{k+q,q,k}|^2f_kf_q(1+f_{k+q})\,\delta(\mathcal E_{k+q}-\mathcal E_k-\mathcal E_q)
$$

$(1+f_{k+q})$ due to Boson enhancement factor，来自 $a^\dagger|N\rangle=\sqrt{N+1}|N+1\rangle$，$a|N\rangle=\sqrt N|N-1\rangle$。考虑其 h.c.：

$$
\frac{\mathrm df_k}{\mathrm dt}=\frac{2\pi}{\hbar}\sum_q|K_{k+q,q,k}|^2(1+f_k)(1+f_q)f_{k+q}\,\delta(\mathcal E_{k+q}-\mathcal E_k-\mathcal E_q),
$$

从而

$$
\Big(\frac{\mathrm df_k}{\mathrm dt}\Big)_{\rm tot}=\frac{2\pi}{\hbar}\sum_q|K_q|^2\delta(\mathcal E_{k+q}-\mathcal E_k-\mathcal E_q)\times\underbrace{\big[(1+f_k)(1+f_q)f_{k+q}-f_kf_q(1+f_{k+q})\big]}_{=0\ \text{：Detailed Balance Condition}} .
$$

来考虑略微偏离平衡态的分布：

$$
\frac{\mathrm d\,\delta f_k}{\mathrm dt}=\frac{2\pi\,\delta f_k}{\hbar}\sum_q|K_q|^2(f^0_{k+q}-f^0_q)\,\delta(\mathcal E_{k+q}-\mathcal E_k-\mathcal E_q),
$$

从而

$$
\frac{1}{\tau_k}=-\frac{2\pi}{\hbar}\sum_q|K_q|^2(f^0_{k+q}-f^0_q)\,\delta(\mathcal E_{k+q}-\mathcal E_k-\mathcal E_q)\ \propto\ \Big(\frac{T}{T^*}\Big)^4ck,\qquad k_BT^*=Un_0 .
$$

$T\to0$ 时要分开考虑。对于低温条件，damping is still suppressed by $(T/T^*)^4$。

> **【Summary：QP damping】**
>
> $T$ 有限：$\dfrac{1}{\tau_k}\propto\Big(\dfrac{T}{T^*}\Big)^4ck$；$T=0$：$\dfrac{1}{\tau_k}\propto k^5$。

；non-interacting BEC；Weakly Interacting BEC。

$\mu$；$\mu=0$；$\mu=Un_0$（同时也是 MF level）。

Low-E Dispersion；$\propto|k|^2$；$\propto|k|$。

SF；$\times$；$\checkmark$。

$n_0(\vec r)$ in harmonic trap；Gaussian；Inverted Parabola。

Expansion dynamics；Ballistic；Hydrodynamics。

Low-E mode in trap；Equal Spacing；Unequal Spacing。

QP；original boson；Bogoliubov QP。

Quantum Depletion at $T=0$（基态）；0；$\sim1/\xi^3$（3D）。

QP Lifetime；infinite（无 interaction）；finite。

。

### 随 interaction $U$ 增大

$$
\begin{array}{lll}
\mu=Un_0\ \nearrow & c=v_c=\sqrt{\frac{Un_0}{m}}\ \nearrow & \mathcal E_{\rm LHY}/V\propto\frac{Un^2}{2}\sqrt{na_s^3}\ \nearrow\\[6pt]
Un_0=\frac{\hbar^2}{2m\xi^2}:\ \xi\ \searrow & 1/\xi\ \nearrow\ \Rightarrow\ k\text{-space collective excitation regime}\ \nearrow & \\[6pt]
\frac{n_{dp}}{n}\propto\frac{d^3}{\xi^3}\ \nearrow & \tau_{QP}\ \searrow &
\end{array}
$$

（微扰不稳定？） 其中 healing length 一行。

## 3.14　Phase Coherence & Fragmentation

interaction effect on phase coherence

### Double-well Model

![图 17](/posts/cold-atom-course-notes-1/fig_17.png)

仅考虑 2 个阱中仅有 1 个单粒子局域态的情形。

### Single-body Ground State

$$
\text{全同性}\ \begin{cases}\psi_g(\vec r)=\frac{1}{\sqrt2}\big(\psi_1(\vec r)+\psi_2(\vec r)\big)\\[2pt] \psi_e(\vec r)=\frac{1}{\sqrt2}\big(\psi_1(\vec r)-\psi_2(\vec r)\big)\end{cases}
$$

Feynman Statement：GS is nodeless $\Rightarrow$ spatial symmetric one。

### Many-body Ground State

$$
\hat\Psi(\vec r)=\psi_1(\vec r)\hat a_1+\psi_2(\vec r)\hat a_2\qquad\text{（field operator）},
$$

$$
H=-J\big(a_1^\dagger a_2+a_2^\dagger a_1\big)+\frac U2\big(n_1(n_1-1)+n_2(n_2-1)\big)\qquad(J>0).
$$

#### 1⃝ MF Approx

假设全 condensate 在一个态：

$$
{}|\Psi_{\rm MF}\rangle=\frac{1}{\sqrt{N!}}\Big(\cos\frac\alpha2e^{-i\theta/2}a_1^\dagger+\sin\frac\alpha2e^{i\theta/2}a_2^\dagger\Big)^N|0\rangle .
$$

求能量，此时

$$
\langle a_1^\dagger a_1\rangle=N\cos^2\frac\alpha2,\qquad \langle a_2^\dagger a_2\rangle=N\sin^2\frac\alpha2,\qquad \langle a_1^\dagger a_2\rangle=N\sin\frac\alpha2\cos\frac\alpha2e^{i\theta},
$$

$$
\mathcal E_{\rm MF}=\langle \Psi_{\rm MF}|H|\Psi_{\rm MF}\rangle=-JN\sin\alpha\cos\theta+\frac{UN^2}{4}\cos^2\alpha .
$$

$(\alpha,\theta)$ 为参数，由于 $J>0\Rightarrow\cos\theta$ favors 1：

> **【MF energy】**
> 
> $$\mathcal E_{\rm MF}=-JN\sin\alpha+\frac{UN^2}{4}\cos^2\alpha$$
>

1.  $U>0$：$\alpha=\pi/2$ favored，此时 $|\Psi_{\rm MF}\rangle=\frac{1}{\sqrt{N!}}\Big(\frac{a_1^\dagger+a_2^\dagger}{\sqrt2}\Big)^N|0\rangle$。 与 Single particle GS 比较，此时全部凝聚于**单体基态**。

2.  $U<0$：attractive interaction，

$$
\begin{aligned}
      \mathcal E_{\rm MF}&=-JN\sin\alpha+\frac{UN^2}{4}(1-\sin^2\alpha)\\
      &=-\frac{UN^2}{4}\Big[\sin^2\alpha+\frac{4J}{UN}\sin\alpha+\Big(\frac{2J}{UN}\Big)^2\Big]+\frac{UN^2}{4}\Big(1+\Big(\frac{2J}{UN}\Big)^2\Big)\\
      &=\frac{|U|N^2}{4}\Big(\sin\alpha-\frac{2J}{|U|N}\Big)^2+\frac{UN^2}{4}\Big(1+\Big(\frac{2J}{UN}\Big)^2\Big).
      \end{aligned}
$$

1.  $2J>|U|N$：$U$ 足够小，still $\alpha=\pi/2$ favored；

    2.  $2J<|U|N$：$\exists\,\alpha_0\ \&\ \pi-\alpha_0$，出现 2 个 MF 基态。

    $U\to-\infty$ 时变为 $a_1^{\dagger N}|0\rangle\ \&\ a_2^{\dagger N}|0\rangle$：break the parity symmetry。

#### 2⃝ General Solution in Fock base

$$
{}|\Psi\rangle=\sum_l\Psi_l\Big|\frac N2+l,\frac N2-l\Big\rangle=\sum_l\Psi_l\frac{a_1^{\dagger N_1}a_2^{\dagger N_2}}{\sqrt{N_1!}\sqrt{N_2!}}|0\rangle,\qquad N_1=\frac N2+l,\quad N_2=\frac N2-l .
$$

此时参数数为 $N\Rightarrow$ 线性增长，可 numerical 计算。MF 仅有 2 个 parameter。

### Josephson Effects

> **【基态：$U>0$ repulsive MF solution】**
> 
> $$\alpha=\frac\pi2,\qquad \theta=0,\qquad \langle \Delta\hat N\rangle=\langle \hat N_1-\hat N_2\rangle=0$$
>

现考虑离开 balanced Ground state 的 dynamics。

#### 1⃝ $\langle \Delta\hat N\rangle$

$$
\frac{\mathrm d\langle \Delta\hat N\rangle}{\mathrm dt}=-\frac{2J}{\hbar}\langle \hat I\rangle\qquad\text{（Schrödinger Eqn）},\qquad \hat I=-i\big(a_1^\dagger a_2-a_2^\dagger a_1\big)\ \ \text{“Current”}.
$$

![图 18](/posts/cold-atom-course-notes-1/fig_18.png)

$$
\begin{aligned}
\langle \hat I\rangle&=-i\big(\langle a_1^\dagger a_2\rangle-\langle a_2^\dagger a_1\rangle\big)
=-i\Big(N\sin\frac\alpha2\cos\frac\alpha2e^{i\theta}-N\sin\frac\alpha2\cos\frac\alpha2e^{-i\theta}\Big)
=N\sin\alpha\sin\theta,\\
\frac{\mathrm d\langle \Delta\hat N\rangle}{\mathrm dt}&=-\frac{2J}{\hbar}N\sin\alpha\sin\theta\equiv-\frac{E_J}{\hbar}\sin\theta .
\end{aligned}
$$

#### 2⃝ $\theta$

Weak tunneling regime，nearly isolated：

$$
\text{Well 1}:\ e^{i\theta_1(t)}=e^{-i\frac{N_1(N_1-1)}{2\hbar}Ut},\qquad \text{Well 2}:\ e^{i\theta_2(t)}=e^{-i\frac{N_2(N_2-1)}{2\hbar}Ut},
$$

then

$$
\theta=\Big(\frac{N_1(N_1-1)}{2}-\frac{N_2(N_2-1)}{2}\Big)Ut/\hbar\approx\frac U2t(N_1+N_2)(N_1-N_2)=\frac U2N\Delta N\,t/\hbar,
$$

$$
\frac{\mathrm d\theta}{\mathrm dt}=\frac{UN}{2\hbar}\Delta N\equiv\frac{E_c}{\hbar}\langle \Delta\hat N\rangle.
$$

> **【1⃝+2⃝】**
> 
> $$\frac{\mathrm d^2\theta}{\mathrm dt^2}=-\frac{E_cE_J}{\hbar^2}\sin\theta\qquad\leftarrow\ \text{形如单摆}$$
>

从而 $\theta$ & $\Delta N$ 形成 coupling。

### Coupling between $\theta$ & $\Delta N$，two modes

1.  $\Delta N$、$\theta$ 很小时 $\frac{\mathrm d^2\theta}{\mathrm dt^2}\simeq-\frac{E_cE_J}{\hbar^2}\theta$：Josephson oscillation。 $\Delta N$ & $\theta$ oscillates around 0。即使 $\langle \Delta N\rangle_{t=0}=0$，只要 $\theta\neq0$，就有 oscillation $\Rightarrow$ finite current。

2.  $\langle \Delta N\rangle_{t=0}\gg E_J/E_c$：从而 $\theta\sim t\,\frac{E_c\langle \Delta N\rangle_0}{\hbar}$（Self trapping），而 $\langle \Delta N\rangle$ 在 $\langle \Delta N\rangle_{t=0}$ 附近 oscillate。

### General Form & Exact Solution for $U=0$

使用 General Form in Fock state。$U=0$ 时，模型严格可解（可约化为 non-interacting QP）：

$$
\begin{aligned}
H&=-J\big(a_1^\dagger a_2+a_2^\dagger a_1\big)=-\begin{pmatrix}a_1^\dagger & a_2^\dagger\end{pmatrix}\begin{pmatrix}0&J\\J&0\end{pmatrix}\begin{pmatrix}a_1\\a_2\end{pmatrix}\\
&=-\begin{pmatrix}a_1^\dagger & a_2^\dagger\end{pmatrix}\frac{1}{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}\frac{1}{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}\begin{pmatrix}0&J\\J&0\end{pmatrix}\frac{1}{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}\frac{1}{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}\begin{pmatrix}a_1\\a_2\end{pmatrix}\\
&=-\begin{pmatrix}\frac{a_1^\dagger+a_2^\dagger}{\sqrt2} & \frac{a_1^\dagger-a_2^\dagger}{\sqrt2}\end{pmatrix}\begin{pmatrix}J&0\\0&-J\end{pmatrix}\begin{pmatrix}\frac{a_1+a_2}{\sqrt2}\\ \frac{a_1-a_2}{\sqrt2}\end{pmatrix}
=\begin{pmatrix}\frac{a_1^\dagger+a_2^\dagger}{\sqrt2} & \frac{a_1^\dagger-a_2^\dagger}{\sqrt2}\end{pmatrix}\begin{pmatrix}-J&0\\0&J\end{pmatrix}\begin{pmatrix}\frac{a_1+a_2}{\sqrt2}\\ \frac{a_1-a_2}{\sqrt2}\end{pmatrix}.
\end{aligned}
$$

此时基态为全 condensate 在 $E_{\rm sing}=-J$ 的态上，即

$$
{}|\Psi\rangle=\frac{1}{\sqrt{N!}}\Big(\frac{a_1^\dagger+a_2^\dagger}{\sqrt2}\Big)^N|0\rangle .
$$

加入 $U$ 后不能精确对角化，但 $U/J>0$ 时上述态为 Mean Field State（忽略涨落）。

对比 $|\Psi\rangle=\frac{1}{\sqrt{N!}}\Big(\frac{a_1^\dagger+a_2^\dagger}{\sqrt2}\Big)^N|0\rangle$ 与 General Form $|\Psi\rangle=\sum_l\Psi_l\frac{a_1^{\dagger N_1}a_2^{\dagger N_2}}{\sqrt{N_1!}\sqrt{N_2!}}|0\rangle$，将 $U=0$ 的严格解展开即可。

二项式定理得

$$
\Psi_l=\sqrt{\frac{N!}{2^N\big(\frac N2+l\big)!\big(\frac N2-l\big)!}}\ \underset{\text{Stirling 公式}}{\simeq}\ \frac{e^{-l^2/N}}{(\pi N/2)^{1/4}}\qquad \sigma_{\Delta N}^2\propto N\ \ \text{（Gaussian Distribution）}.
$$

central limit theorem：$\langle (\Delta\hat N)^2\rangle\sim N$。

### $U\to+\infty$

Schrödinger Eqn.：

$$
E\Psi_l=-J_{l+1}\Psi_{l+1}-J_l\Psi_{l-1}+Ul^2\Psi_l,\qquad J_l=J\sqrt{(N/2+l)(N/2-l+1)} .
$$

考虑 $U>0$ & $U\to+\infty$ 的极限，此时 localize at $l=0$。$l\ll N$ 时有 $J_l\approx\frac{JN}{2}$：

$$
E\Psi_l=-\frac{JN}{2}\Psi_{l+1}-\frac{JN}{2}\Psi_{l-1}+Ul^2\Psi_l
=-\frac{JN}{2}\Big[\underbrace{(\Psi_{l+1}-\Psi_l)-(\Psi_l-\Psi_{l-1})}_{\partial^2/\partial l^2}\Big]+\underbrace{(Ul^2-JN)}_{\propto l^2}\Psi_l
$$

discrete version of harmonic trap。从而 ground state $\Psi_l\sim l$ 分布为 Gaussian：

$$
\Psi_l=\frac{1}{(\pi\sigma_{\Delta N}^2/2)^{1/4}}e^{-l^2/\sigma_{\Delta N}^2},\qquad \sigma_{\Delta N}^2\propto\sqrt{\frac{JN}{U}} .
$$

这与 $\sigma_{\Delta N}^2\propto N$（$U=0$）形成对比。 $U\to+\infty$ 时，$\Psi_l$ 集中在 $\Psi_0$，变为 Fock state：**这是 interaction 导致，且 $U\to+\infty$ 时 particle \# fluctuation strongly suppressed。**

$$
{}|\Psi\rangle_{U\to+\infty}=\frac{(a_1^\dagger)^{N/2}(a_2^\dagger)^{N/2}}{(N/2)!}|0\rangle\qquad\text{eigenstate of }\Delta\hat N .
$$

### Fragmentation

从 Interacting BEC Definition 出发，由 single particle density matrix：

#### 1⃝ $U=0$

$$
\rho=\big(\langle a_i^\dagger a_j\rangle\big)=\frac N2\begin{pmatrix}1&1\\1&1\end{pmatrix}\ \xrightarrow[\text{变为 single particle mode}]{\text{Diagonalization}}\ N\begin{pmatrix}1&0\\0&0\end{pmatrix},
$$

利用 MF 结论（因为 $U>0$ $|\Psi_{\rm MF}\rangle$ 即 $|\Psi\rangle_{U=0}$）：

$$
\langle a_1^\dagger a_1\rangle=N\cos^2\frac\alpha2=\frac N2,\qquad \langle a_2^\dagger a_2\rangle=N\sin^2\frac\alpha2=\frac N2,\qquad \langle a_1^\dagger a_2\rangle=N\sin\frac\alpha2\cos\frac\alpha2e^{i\theta}=\frac N2 .
$$

#### 2⃝ $U>0$ General Solution

$$
{}|\Psi\rangle=\sum_l\Psi_l\frac{(a_1^\dagger)^{\frac N2+l}(a_2^\dagger)^{\frac N2-l}}{\sqrt{(\frac N2+l)!(\frac N2-l)!}}|0\rangle,\qquad \Psi_l\approx\frac{1}{(\pi\sigma_{\Delta N}^2/2)^{1/4}}e^{-l^2/\sigma_{\Delta N}^2},\quad \sigma_{\Delta N}^2\propto\sqrt{\frac{JN}{U}} .
$$

此时 $\langle a_1^\dagger a_1\rangle=\langle N_1\rangle=\frac N2=\langle N_2\rangle$，

$$
\langle a_1^\dagger a_2\rangle=\sum_l\sqrt{\underbrace{\Big(\frac N2-l\Big)}_{\text{来自 }a_2}\underbrace{\Big(\frac N2+l+1\Big)}_{\text{来自 }a_1^\dagger}}\,\Psi_{l+1}\Psi_l\approx\Big(\frac N2\Big)e^{-\frac{1}{2\sigma_{\Delta N}^2}} .
$$

从而 single-particle density matrix

$$
\rho=\frac N2\begin{pmatrix}1 & e^{-\frac{1}{2\sigma_{\Delta N}^2}}\\ e^{-\frac{1}{2\sigma_{\Delta N}^2}} & 1\end{pmatrix},\qquad
\rho_{\rm diag}=\frac N2\begin{pmatrix}1+e^{-1/2\sigma_{\Delta N}^2} & 0\\ 0 & 1-e^{-1/2\sigma_{\Delta N}^2}\end{pmatrix}\quad\text{出现 fragmentation}.
$$

$U\to+\infty$ 时，equally fragmented（这要求 $U$ 足够大）。

进一步用 2-particle density matrix 来 define BEC：

$$
{}|\Psi\rangle_{U\to+\infty}=\frac{1}{(N/2)!}\big(\underbrace{\hat a_1^\dagger\hat a_2^\dagger}_{\text{boson pair operator}}\big)^{N/2}|0\rangle
$$

**从而为更高阶 density matrix 定义的 simple BEC。**

### Relation between phase & particle number

QFT 中 $\hat\theta$ 与 $\hat N$ 为共轭算符，此处用 MF Method（考察 $U>0$ 情形），在基态 $\alpha=\frac\pi2$、$\theta=0$ 附近展开：

$$
\mathcal E=\frac{JN}{2}\underbrace{\theta^2}_{\Delta\theta}+\frac{UN}{4}\underbrace{(\Delta\alpha)^2}_{\sim\Delta N/N}
$$

**形如 $\hat x$、$\hat p$ in a harmonic trap，有不确定性关系。**

$$
\sigma_\theta^2\propto\sqrt{UN/J}\qquad\text{当 }\sqrt{UN/J}\gg2\pi\text{ 时 phase fluctuation 大，近似于 $\theta$ 在 $[0,2\pi]$ 均匀分布}.
$$

此时 $U$ 较大，$\sigma_{\Delta N}^2\propto\sqrt{\frac{JN}{U}}$，particle num fluctuation suppressed。

$$
\int_{-\pi}^{\pi}\mathrm d\theta\,\frac{1}{\sqrt{2^NN!}}\big(a_1^\dagger e^{i\theta/2}+a_2^\dagger e^{-i\theta/2}\big)^N|0\rangle\ \propto\ \frac{a_1^{\dagger N/2}a_2^{\dagger N/2}}{(N/2)!}|0\rangle
$$

看出一些 Uncertainty Relation：phase fluctuation 导致过渡到 Fock state。

$$
\text{Uncertainty}:\quad \sigma_{\Delta\theta}^2\sigma_{\Delta N}^2\sim N .
$$

### Anderson：2 个 BEC 系统的全同性会导致出现相干吗？

Ans：在 ensemble average 下不会。初态 isolated，$\sigma_{\Delta N}$ 小从而 $\sigma_{\Delta\theta}$ 大，phase coherence suppressed（or no well defined phase）。

### Ensemble Average

让 2 个 isolated（$U\to+\infty$，$J\to0$）的 BEC 干涉。 $\Psi_1(\vec r)$、$\Psi_2(\vec r)$：wave-function evolve from Left & Right，

$$
\hat\Psi(\vec r)=\Psi_1(\vec r)a_1+\Psi_2(\vec r)a_2\qquad\text{（field operator）}.
$$

density（Ensemble Average）：

$$
n(\vec r)=\langle \hat\Psi^\dagger(\vec r)\hat\Psi(\vec r)\rangle=\Big\langle\big(\Psi_1^*(\vec r)a_1^\dagger+\Psi_2^*(\vec r)a_2^\dagger\big)\big(\Psi_1(\vec r)a_1+\Psi_2(\vec r)a_2\big)\Big\rangle
$$

<strong>由于 Fock state $\langle a_1^\dagger a_2\rangle=\langle a_2^\dagger a_1\rangle=0$，</strong>从而

$$
n(\vec r)=\langle a_1^\dagger a_1\rangle|\Psi_1(\vec r)|^2+\langle a_2^\dagger a_2\rangle|\Psi_2(\vec r)|^2:\qquad\text{no interference!}
$$

### Quantum Measurement

但每次 Measurement 有 interference（要多次 Measure average）。

1.  identical particle $\Rightarrow$ when one atom detected，we can’t distinguish where it comes from。测量后的态（可能有随机的 relative phase $\phi_1$）：

$$
{}|\Phi_1\rangle=\frac{\hat a_1e^{-i\phi_1/2}+\hat a_2e^{i\phi_1/2}}{\sqrt2}\Big|\frac N2,\frac N2\Big\rangle
$$

$$
=\frac{\sqrt N}{2}\Big(e^{-i\phi_1/2}\Big|\frac N2-1,\frac N2\Big\rangle+e^{i\phi_1/2}\Big|\frac N2,\frac N2-1\Big\rangle\Big).
$$

**开始为 Fock state，$\sigma_\phi$ 大，可认为 $\phi_1$ 在 $[0,2\pi]$ 随机分布，测量后 $\phi$ 被确定。**

2.  detect 2nd particle：

$$
\begin{aligned}
{}      |\Phi_2\rangle&=\frac{a_1e^{-i\phi_2/2}+a_2e^{i\phi_2/2}}{\sqrt2}|\Phi_1\rangle\\
      &\propto\sqrt{\frac N2-1}\Big(e^{-i(\phi_1+\phi_2)/2}\Big|\frac N2-2,\frac N2\Big\rangle+e^{i(\phi_1+\phi_2)/2}\Big|\frac N2,\frac N2-2\Big\rangle\Big)\\
      &\quad+2\cos\frac{\phi_1-\phi_2}{2}\sqrt{\frac N2}\Big|\frac N2-1,\frac N2-1\Big\rangle,
      \end{aligned}
$$

$$
\langle \Phi_2|\Phi_2\rangle=N-2+2N\cos^2\frac{\phi_1-\phi_2}{2}:\qquad \phi_1=\phi_2\text{ 附近可能性最大}.
$$

3.  More detection $\cdots$ 趋于 $\phi_1,\phi_2,\dots,\phi_N\to$ 相同。

从而 $N\to\infty$ 时

$$
\Big|\frac N2,\frac N2\Big\rangle\ \to\ \Big(\frac{a_1^\dagger e^{i\phi/2}+a_2^\dagger e^{-i\phi/2}}{\sqrt2}\Big)^N|0\rangle
$$

趋于一个任意 $\phi$ 的 simple BEC，有良好的 phase coherence。 但由于 $\phi$ is randomly picked，故多次测量 average out。

### The Hanbury-Brown–Twiss Effect

density-density correlation reveals interference。field operator

$$
\hat\Psi(\vec r)=\Psi_1(\vec r)\hat a_1+\Psi_2(\vec r)\hat a_2,\qquad \hat\Psi^\dagger(\vec r)=\Psi_1^*(\vec r)\hat a_1^\dagger+\Psi_2^*(\vec r)\hat a_2^\dagger,
$$

$$
n(\vec r)=\langle \hat\Psi^\dagger(\vec r)\hat\Psi(\vec r)\rangle\ \overset{\langle a_1^\dagger a_2\rangle=0}{=\!=\!=}\ \big[\Psi_1^*(\vec r)\Psi_1(\vec r)\langle a_1^\dagger a_1\rangle+(1\to2)\big],
$$

$$
\begin{aligned}
&\langle \hat\Psi^\dagger(\vec r)\hat\Psi(\vec r)\hat\Psi^\dagger(\vec r')\hat\Psi(\vec r')\rangle\\
&=\Big\langle\big(\Psi_1^*(\vec r)\hat a_1^\dagger+\Psi_2^*(\vec r)\hat a_2^\dagger\big)\big(\Psi_1(\vec r)\hat a_1+\Psi_2(\vec r)\hat a_2\big)
\times\big(\Psi_1^*(\vec r')\hat a_1^\dagger+\Psi_2^*(\vec r')\hat a_2^\dagger\big)\big(\Psi_1(\vec r')\hat a_1+\Psi_2(\vec r')\hat a_2\big)\Big\rangle\\
&=n(\vec r)n(\vec r')+\underbrace{\Big(\langle \hat a_1^\dagger\hat a_1\rangle\langle \hat a_2^\dagger\hat a_2\rangle\Psi_1^*(\vec r)\Psi_2^*(\vec r')\Psi_2(\vec r)\Psi_1(\vec r')+\text{h.c.}\Big)}_{\text{干涉项}}
\end{aligned}
$$

利用 $\langle a_1^\dagger a_2\rangle=\langle a_2^\dagger a_1\rangle=0$。

。

；Single measurement；Ensemble measurement。

$\langle n(\mathbf r)\rangle$；Yes；No。

$\langle n(\mathbf r)n(\mathbf r')\rangle$；Yes；Yes。

。

### Symmetry Breaking

$$
\text{Symmetry Group of wave function}\ \subsetneq\ \text{Symmetry Group of Hamiltonian}\ \Rightarrow\ \text{{degeneracy}}
$$

单体可严格证明 GS 无 degeneracy，而多体中十分 common。

### Landau’s theory of phase transition

different phase $\Leftrightarrow$ different symmetric group。

### Schrödinger Cat State & Spontaneous Symmetry Breaking

#### $U<0$ MF

存在 2 个 GS：$\alpha_0=\arcsin\big(\frac{2J}{|U|N}\big)$ & $\pi-\alpha_0$；$U\to-\infty$ 对应 $a_1^{\dagger N}|0\rangle$、$a_2^{\dagger N}|0\rangle$。 此时的 wave function $a_i^{\dagger N}|0\rangle$ 显然发生 symmetry breaking（因为 Hamiltonian 有 $\mathbb Z_2$ symmetry 但 w.f. 没有）。 But real Hamiltonian don’t have degeneracy $\Rightarrow$ paradox。

#### $U<0$ General Form Solution

仍是解 Schrödinger Eqn

$$
E\Psi_l=-J_{l+1}\Psi_{l+1}-J_l\Psi_{l-1}+Ul^2\Psi_l,
$$

解形如 $\Psi_l\propto e^{-(l-l_0/2)^2/2\sigma^2}+e^{-(l+l_0/2)^2/2\sigma^2}$：**double peak**。

![图 19](/posts/cold-atom-course-notes-1/fig_19.png)

$U\to-\infty$ 时，基态为 $\Psi_+=\frac{1}{\sqrt2}\big(|N,0\rangle+|0,N\rangle\big)$（NOON state），对应 1-body density matrix

$$
\rho=\frac N2\begin{pmatrix}1&0\\0&1\end{pmatrix}\qquad\text{fragmented}.
$$

但若考虑 2-body density matrix，发现与 $U>0$ 的 pair condensate 不同，无法表示为 pair condensate。 **Macroscopically distinct state $\to$ Schrödinger Cat state。**

### Instability of Cat state

$$
{}|\Psi_-\rangle=\frac{1}{\sqrt2}\big(|N,0\rangle-|0,N\rangle\big)\ \text{与}\ |\Psi_+\rangle\ \text{能量相近}.
$$

$$
\text{简并微扰}\quad \begin{Bmatrix}|0,N\rangle\\ |N,0\rangle\end{Bmatrix}\ \overset{\text{coupling}}{\Longrightarrow}\ \begin{Bmatrix}|\Psi_-\rangle\\ |\Psi_+\rangle\end{Bmatrix},\qquad E_-\gtrsim E_+,\qquad \Delta E_\pm\propto e^{-N}.
$$

### Generalized Cat State

macroscopically distinct states’ superposition（macroscopically different d.o.f）。 physical system $\to$ locality $\to$ each term 仅改变 microscopical \# of d.o.f。 从而 coupling of macro distinct states very small，从而有 $\Delta E$ 很小的 $|G\rangle$ & $|E\rangle$——**但有 $E$ fluctuation 则不稳定**。

### Another view：Stability of Symmetry Breaking states

![图 20](/posts/cold-atom-course-notes-1/fig_20.png)

symmetry breaking 是 many-body system with large d.o.f 的独特效应！

## Chap. 4　Vortex

## 4.1　Homotopy Group

$n$-th homotopy $\pi_n(\mathcal M)=\{f\mid f:S^n\to\mathcal M\}/\text{连续变换}$：

1.  $\pi_1(S^1)=\mathbb Z$：**绕数**（winding number）；

2.  $\pi_1(S^2)$ trivial；

3.  $\pi_2(S^2)=\mathbb Z$：**陈数**（Chern number）；

4.  $\pi_2(S^3)$ trivial；

5.  $\pi_3(S^3)=\mathbb Z$，$\pi_3(SU(3))=\mathbb Z$；

6.  $\pi_3(S^2)=\mathbb Z$：Hopf number。

## 4.2　Vortex — Another kind of excitation in BEC

phonon excitation $\to$ change phase/density locally；vortex $\to$ change BEC property Globally。 topology 与 dimensionality 关系大，故为体现 topology，考察 2D condensate。

vortex w.f. in polar coordinate：

$$
\psi(\vec r)=\sqrt{n_0}\,\underbrace{e^{i\kappa\varphi}}_{\text{phase part}}\,\underbrace{f(r/\xi)}_{\text{density part}},\qquad \xi:\ \text{healing length},\quad U=\frac{\hbar^2}{2m\xi^2}.
$$

phase $\theta=\kappa\varphi\Rightarrow\vec v=\frac{\hbar\nabla\theta}{m}=\frac{\hbar\kappa}{mr}\hat z\times\hat r$，有的 vortex 行为； $\kappa\in\mathbb Z$ 保证 w.f. 单值性。

## 4.3　$v\sim\frac1r$ velocity field

1.  $\nabla\times\vec v=\frac{2\pi\hbar\kappa}{m}\delta^{(2)}(\vec r)\hat z$（singularity at the center in its curl）： (i) $\kappa=0\Rightarrow$ phonon，no divergence；(ii) $\kappa\neq0\Rightarrow$ vortex（topological excitation）。

2.  logarithmical dependence of vortex energy $\mathcal E$、entropy $S$ on system size。size 由 $f(r/\xi)$ 性质决定。

## 4.4　Vortex Core

$$
\mathcal E=\langle \Psi |H|\Psi\rangle=\int\mathrm d^2r\Big\{\frac{\hbar^2n_0}{2m}\Big[-\frac fr\frac{\partial}{\partial r}\Big(r\frac{\partial f}{\partial r}\Big)+\frac{\kappa^2f^2}{r^2}\Big]+\frac U2n_0^2f^4-\underbrace{\mu n_0f^2}_{\text{引入化学势}}\Big\}
$$

$\delta\mathcal E=0$，$\tilde r=r/\xi$

$$
\Rightarrow\quad -\frac{1}{\tilde r}\frac{\partial}{\partial\tilde r}\Big(\tilde r\frac{\partial f}{\partial\tilde r}\Big)+\frac{\kappa^2f}{\tilde r^2}+f^3=f .
$$

$$
\begin{cases} f\to1, & r/\xi\gg1\\ f\to0, & r/\xi\to0\end{cases}\qquad\text{从而 }\xi\text{ 大致描述一个 vortex core 区域}.
$$

Another view：$v(r)\sim\frac{\hbar\kappa}{mr}\sim\frac{\hbar}{mr}$，$c=v_c=\frac{\hbar}{m\xi}$，则 $r/\xi<1$，$v>v_c$ depleted，$f\to0$；反之 $f\to1$。

## 4.5　Topological Defect

Map：phase of boundary $S^1\cong[0,2\pi)\longrightarrow$ boundary $\cong S^1$，对应 $\pi_1(S^1)=\mathbb Z$，可用 winding number 进行拓扑分类。 由于 vortex core 处 $f\to0$，no well-defined phase $\Rightarrow$ singularity $\Rightarrow$ **topological defect**。

## 4.6　KT-transition（Berezinskii–Kosterlitz–Thouless Transition）

考虑 $\kappa=1$（single vortex）并将 $f(r/\xi)$ 简化为 $\theta(r-\xi)$，再考虑有边界的 disk 区域，半径为 $R$：

$$
\begin{array}{lll}
\text{energy} & E=\dfrac{\pi\hbar^2n_0}{m}\ln\Big(\dfrac R\xi\Big) & \propto\log R/\xi\\[8pt]
\text{entropy} & S=k_B\ln\Omega=k_B\ln\dfrac{R^2}{\xi^2} & \propto\log R/\xi
\end{array}
$$

$\Omega$ 可看作 Disk 中 $(\pi\xi^2)$ 大的 Vortex Core 可放的位置数，仅有系数上差别。

> **【Free energy】**
> 
> $$F=E-TS=k_BT\Big(n_0\frac{\pi\hbar^2}{mk_BT}-2\Big)\ln\frac R\xi=\frac12k_BT\big(n_0\lambda_T^2-4\big)\ln\frac R\xi,\qquad \lambda_T=\sqrt{2\pi\hbar^2/mk_BT}.$$
>

![图 21](/posts/cold-atom-course-notes-1/fig_21.png)

；<span style="color: annot">低温</span> $n_0\lambda_T^2>4$；<span style="color: alert">高温</span> $n_0\lambda_T^2<4$。

thermal fluctuation；小；大。

vortex–anti-vortex confinement；强；弱 **(proliferation of vortices)**。

Quasi-long range order of phase coherence；$\checkmark$；$\times$。

SF；$\checkmark$；$\times$。

。

$\longrightarrow$ topological phase transition（actually topological defect-driven phase transition）。

## 4.7　Topological Phase Transition

1.  **Topological Defect-Driven Phase Transition**，e.g. KT transition。两相的 topological property 相同，

![图 22](/posts/cold-atom-course-notes-1/fig_22.png)

phase transition 由 correlation 性质来确定。

2.  **Topological Phase Transition**，e.g. QHE、QAHE $\cdots$ 两相 topological \# 不同，因为 topological property 不同，并以此区分 2 phases。

## 4.8　KT 相变条件

1.  topological condition。e.g. 2D 的选取是因为 $\pi_1(S^1)$（**phase**，2D Boundary）nontrivial；若为 3D，$\pi_1(S^2)$ trivial。 e.g. XY Model spin $\in U(1)$（有 KT 相变）；isotropic Heisenberg Model spin $\in S^2$（无 KT 相变）。

2.  energy condition：$\mathcal E$ 与 $S\sim$ size 关系相同。 e.g. $\pi_2(S^2)=\mathbb Z\Rightarrow$ **monopole**，$\mathcal E,S\sim$ size 关系不同 $\to$ KT 相变。

## 参考文献

1.  翟荟. 冷原子物理（课程）. 清华大学高等研究院, 2021 年秋季学期.

2.  Hui Zhai. *Ultracold Atomic Physics*. Cambridge University Press, 2021.
