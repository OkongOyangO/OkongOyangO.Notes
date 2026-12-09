---
title: "😲量子多体note(1)｜线性响应与格林函数"
date: 2022-03-08T13:36:18+08:00
draft: false
math: true
tags: ["Many-Body Physics", "Green's Function", "Condensed Matter", "Handwritten Notes"]
categories: ["Physics Notes"]
---

咕了很久，最近尝试进行一些久违的打物理基础——复（预）习线性响应理论和格林函数。主要参考（摘抄）Wolfgang多体物理的第三章～

<!--more-->

线性响应理论告诉我们，多体系统近平衡态的线性响应可以仅由平衡态的性质来求出，其中最重要的是反映“外场-观测物理量”之间关系的响应函数。诸如磁化率、电导率、介电函数，其本质都是线性响应理论中的响应函数。

线性响应理论中最重要的公式之一便是Kubo formula，它告诉我们响应函数最重要的成分便是（retarded）格林函数，这说明了格林函数在线性响应理论中重要的地位，也可以说磁化率、电导率、介电函数等量的本质也是格林函数。

以上这些响应函数（or 格林函数）在具有时间 or 空间平移对称性的系统中，往往可以用Fourier Transformation换成Spectral or k-space Representation，FT往往能将微分、积分化为代数的乘积，简化形式。

我们最关注的一点，便是响应函数（or 格林函数）在Spectral Representation下的一些poles or singularities，这些点可以理解为特定频率外场与系统发生了共振（Resonance），所以响应函数（or 格林函数）便有了更加重要的意义——反映系统的元激发性质！例如，磁化率与spin wave元激发的对应关系，或是介电函数与plasmons元激发的对应关系。

既然格林函数和元激发紧密联系，那么格林函数又具有了实验观测的意义。Wolfgang在书中列举了single/two particle的一些spectroscopies，并引入了intensity和spectral density等量来描述观测强度等性质。这些量，特别是推广的Spectral density和之后引入的retarded，advanced，causal 三大格林函数也有密切联系。

下面上笔记～

**手写原稿 PDF：**[manybody_01_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/manybody_01/manybody_01_handwritten.pdf)

**LaTeX 排版 PDF：**[manybody_01_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/manybody_01/manybody_01_latex.pdf)

> 原文发表于知乎：<https://zhuanlan.zhihu.com/p/477550302>

---

## Chap. 3　GFs

**可测量量**（observables） 包括：

1.  eigenvalues of observables；

2.  expectation values of observables：$\langle\hat A(t)\rangle$，$\langle\hat B(t)\rangle$；

3.  correlation functions between observables：$\langle\hat A(t)\cdot\hat B(t)\rangle$。

## 1　Linear Response Theory

electrical conductivity、magnetic susceptibility、dielectric function $\Rightarrow$ **retarded GFs**。

$$
H=H_0+V_t,\qquad V_t=\underbrace{\hat B}_{\text{observable}}\ \underbrace{F_t}_{\text{field}},
$$

**$\hat A$：观测的物理量。**

未施加 field 之前 $\langle\hat A\rangle_0=\mathrm{Tr}(\rho_0\hat A)$，$\rho_0$ 为 equilibrium 的**密度矩阵**（density matrix）：

$$
\rho_0=\frac{e^{-\beta\mathcal H_0}}{\mathrm{Tr}\big[e^{-\beta\mathcal H_0}\big]},\qquad \mathcal H_0=H_0-\mu\hat N .
$$

switch on $F_t$ 场之后，$\rho_0\to\rho_t$，从而 $\langle\hat A\rangle_t=\mathrm{Tr}(\rho_t\hat A)$。 在 Schrödinger Picture 下

$$
i\hbar\dot\rho_t=[\mathcal H_0,\rho_t]_-+[V_t,\rho_t]_- .
$$

认为 $F_t$ 场在某一时刻开启，则

$$
\lim_{t\to-\infty}\rho_t=\rho_0 .
$$

现在换到 Interaction Picture（Dirac）下

$$
\rho_t^{D}(t)=e^{\frac{i}{\hbar}\mathcal H_0t}\rho_t\,e^{-\frac{i}{\hbar}\mathcal H_0t},
$$

则 EOM（Dirac Picture）变为

$$
\dot\rho_t^{D}(t)=\frac{i}{\hbar}\big[\rho_t^{D},V_t^{D}\big]_-,\qquad
{V_t^{D}=e^{\frac{i}{\hbar}\mathcal H_0t}V_t\,e^{-\frac{i}{\hbar}\mathcal H_0t}},
$$

边界条件为

$$
\lim_{t\to-\infty}\rho_t^{D}(t)=\rho_0 .
$$

从而积分得

$$
\rho_t^{D}(t)=\rho_0-\frac{i}{\hbar}\int_{-\infty}^{t}dt'\,\big[V_{t'}^{D}(t'),\rho_{t'}^{D}(t')\big]_- .
$$

**此为积分方程，可迭代求解**（下面两式在原稿中为教材公式截图，这里照录公式）：

$$
\rho_t^{D}(t)=\rho_0+\sum_{n=1}^{\infty}\rho_t^{D(n)}(t),
$$

$$
\rho_t^{D(n)}(t)=\Big(-\frac{i}{\hbar}\Big)^{n}\int_{-\infty}^{t}dt_1\int_{-\infty}^{t_1}dt_2\cdots\int_{-\infty}^{t_{n-1}}dt_n\,
\Big[V_{t_1}^{D}(t_1),\Big[V_{t_2}^{D}(t_2),\big[\dots,[V_{t_n}^{D}(t_n),\rho_0]_-\dots\big]_-\Big]_-\Big]_- .
$$

若 perturbation 很小，可仅取到线性项：

$$
\rho_t\approx\rho_0-\frac{i}{\hbar}\int_{-\infty}^{t}dt'\,e^{-\frac{i}{\hbar}\mathcal H_0t}\big[V_{t'}^{D}(t'),\rho_0\big]_-\,e^{\frac{i}{\hbar}\mathcal H_0t}
$$

（此时又换回 Schrödinger Picture）。

此时便可计算 expectation value：

$$
\begin{aligned}
\langle\hat A\rangle_t
&=\langle\hat A\rangle_0-\frac{i}{\hbar}\int_{-\infty}^{t}dt'\,\mathrm{Tr}\Big\{e^{-\frac{i}{\hbar}\mathcal H_0t}\big[V_{t'}^{D}(t'),\rho_0\big]_-e^{\frac{i}{\hbar}\mathcal H_0t}\hat A\Big\}\\
&=\langle\hat A\rangle_0-\frac{i}{\hbar}\int_{-\infty}^{t}dt'\,\mathrm{Tr}\Big\{e^{-\frac{i}{\hbar}\mathcal H_0t}\big[e^{\frac{i}{\hbar}\mathcal H_0t'}V_{t'}\,e^{-\frac{i}{\hbar}\mathcal H_0t'},\rho_0\big]_-e^{\frac{i}{\hbar}\mathcal H_0t}\hat A\Big\}\\
&=\langle\hat A\rangle_0-\frac{i}{\hbar}\int_{-\infty}^{t}dt'\,\mathrm{Tr}\Big\{e^{-\frac{i}{\hbar}\mathcal H_0t}\big[e^{\frac{i}{\hbar}\mathcal H_0t'}\hat BF_{t'}\,e^{-\frac{i}{\hbar}\mathcal H_0t'},\rho_0\big]_-e^{\frac{i}{\hbar}\mathcal H_0t}\hat A\Big\}\\
&=\langle\hat A\rangle_0-\frac{i}{\hbar}\int_{-\infty}^{t}dt'\,\mathrm{Tr}\Big\{e^{-\frac{i}{\hbar}\mathcal H_0t}\big[e^{\frac{i}{\hbar}\mathcal H_0t'}\hat BF_{t'}\,e^{-\frac{i}{\hbar}\mathcal H_0t'}\rho_0-\rho_0\,e^{\frac{i}{\hbar}\mathcal H_0t'}\hat BF_{t'}\,e^{-\frac{i}{\hbar}\mathcal H_0t'}\big]e^{\frac{i}{\hbar}\mathcal H_0t}\hat A\Big\}\\
&=\langle\hat A\rangle_0-\frac{i}{\hbar}\int_{-\infty}^{t}dt'\,F_{t'}\Big[\mathrm{Tr}\big(e^{\frac{i}{\hbar}\mathcal H_0t'}\hat Be^{-\frac{i}{\hbar}\mathcal H_0t'}\rho_0\,e^{\frac{i}{\hbar}\mathcal H_0t}\hat Ae^{-\frac{i}{\hbar}\mathcal H_0t}\big)\\
&\qquad\qquad-\mathrm{Tr}\big(\rho_0\,e^{\frac{i}{\hbar}\mathcal H_0t'}\hat Be^{-\frac{i}{\hbar}\mathcal H_0t'}e^{\frac{i}{\hbar}\mathcal H_0t}\hat Ae^{-\frac{i}{\hbar}\mathcal H_0t}\big)\Big]\\
&=\langle\hat A\rangle_0-\frac{i}{\hbar}\int_{-\infty}^{t}dt'\,F_{t'}\,\mathrm{Tr}\big[\rho_0(\hat A^{D}\hat B^{D}-\hat B^{D}\hat A^{D})\big].
\end{aligned}
$$

从而我们得到，与 equilibrium 的 expectation value 相比：

$$
\Delta A_t=\langle\hat A\rangle_t-\langle\hat A\rangle_0=-\frac{i}{\hbar}\int_{-\infty}^{t}dt'\,F_{t'}\big\langle[\hat A^{D}(t),\hat B^{D}(t')]_-\big\rangle_0 .
$$

$\langle\dots\rangle_0$ 代表用平衡态的 $\rho_0$ 求期望；$\hat O^{D}$ 说明是 Dirac Picture 下的算符，有 $\hat O^{D}\equiv e^{\frac{i}{\hbar}\mathcal H_0t}\hat O\,e^{-\frac{i}{\hbar}\mathcal H_0t}$（与没有外场的 Heisenberg Picture 相同）。 **线性响应可从系统的平衡态信息推出。**

> **【double-time retarded GF】**
> 
> $$G^{\mathrm{ret}}_{AB}(t,t')=\langle\!\langle A(t);B(t')\rangle\!\rangle=-i\,\theta(t-t')\big\langle[A(t),B(t')]_-\big\rangle_0 .$$
>

有 2 个 time variable $\to$ $t'$ 对 $t$ 的影响 $\to$ 进一步展开还会有 4-time 等 GF。 这里的 $t$ 代表 Heisenberg Picture，不再标出 $D$。 **retarded GF 描述了系统的 reaction to external field。**

此时 observable $A$ 的响应可以改写为

$$
\begin{aligned}
\Delta A_t&=-\frac{i}{\hbar}\int_{-\infty}^{t}dt'\,F_{t'}\big\langle[A(t),B(t')]_-\big\rangle_0\\
&=\frac{1}{\hbar}\int_{-\infty}^{+\infty}dt'\,F_{t'}\Big(-i\theta(t-t')\big\langle[A(t),B(t')]_-\big\rangle_0\Big)\\
&=\frac{1}{\hbar}\int_{-\infty}^{+\infty}dt'\,F_{t'}\,G^{\mathrm{ret}}_{AB}(t,t').
\end{aligned}
$$

可将 $F_t$ 用 FT 展开

$$
F_t=\frac{1}{2\pi\hbar}\int_{-\infty}^{+\infty}dE\,\exp\Big[-\frac{i}{\hbar}(E+i0^+)t\Big]F(E).
$$

若 $G^{\mathrm{ret}}_{AB}(t,t')=G^{\mathrm{ret}}_{AB}(t-t')$，则也可写成 FT 分量

$$
G^{\mathrm{ret}}_{AB}(\Delta t)=\frac{1}{2\pi\hbar}\int_{-\infty}^{+\infty}dE\,\exp\Big[-\frac{i}{\hbar}(E+i0^+)\Delta t\Big]G^{\mathrm{ret}}_{AB}(E).
$$

于是

$$
\begin{aligned}
\Delta A_t&=\frac{1}{\hbar}\int_{-\infty}^{+\infty}dt'\,F_{t'}\,G^{\mathrm{ret}}_{AB}(t,t')\\
&=\frac{1}{\hbar}\int_{-\infty}^{+\infty}dt'\Big(\frac{1}{2\pi\hbar}\int_{-\infty}^{+\infty}dE\,\exp\Big[-\frac{i}{\hbar}(E+i0^+)t'\Big]F(E)\Big)\\
&\qquad\times\Big(\frac{1}{2\pi\hbar}\int_{-\infty}^{+\infty}dE'\,\exp\Big[-\frac{i}{\hbar}(E'+i0^+)(t-t')\Big]G^{\mathrm{ret}}_{AB}(E')\Big)\\
&=\frac{1}{2\pi\hbar^2}\int_{-\infty}^{+\infty}dE\int_{-\infty}^{+\infty}dE'\,
\underbrace{\Big(\frac{1}{2\pi\hbar}\int_{-\infty}^{+\infty}dt'\,\exp\Big[-\frac{i}{\hbar}(E-E')t'\Big]\Big)}_{\delta(E-E')}
e^{-\frac{i}{\hbar}(E+i0^+)t}F(E)\,G^{\mathrm{ret}}_{AB}(E').
\end{aligned}
$$

> **【Kubo formula】**
> 
> $$\Delta A_t=\frac{1}{2\pi\hbar^2}\int_{-\infty}^{+\infty}dE\,F(E)\,G^{\mathrm{ret}}_{AB}(E+i0^+)\exp\Big(-\frac{i}{\hbar}(E+i0^+)t\Big)$$
>
> **（不同频率的线性响应互不干扰）**
>

可用 **Kubo formula**（Kubo 公式） 推导 electrical conductivity、magnetic susceptibility、dielectric function——**retarded GF 的应用**。

## 2　Magnetic Susceptibility（磁化率，线性）

**外场：$\vec B$ field，假设 spatially homogeneous**（在 general discussion 中为 $F_t$）：

$$
\vec B_t=\frac{1}{2\pi\hbar}\int_{-\infty}^{+\infty}dE\,\exp\Big(-\frac{i}{\hbar}(E+i0^+)t\Big)\vec B(E).
$$

**观测量：$\vec m$，$\vec M$**

$$
\vec m=\sum_i\vec m_i=\frac{g_J\mu_B}{\hbar}\sum_i\vec S_i\quad\text{（总磁矩）},\qquad
\vec M=\frac1V\langle\vec m\rangle=\frac{g_J\mu_B}{\hbar V}\sum_i\langle\vec S_i\rangle\quad\text{（磁化强度）}.
$$

**引入的 perturbation**（此时 $\hat A$ 与 $\hat B$ 相同）

$$
V_t=-\vec m\cdot\vec B_t=-\frac{1}{2\pi\hbar}\sum_{\alpha}^{(x,y,z)}\int_{-\infty}^{+\infty}dE\,\exp\Big[-\frac{i}{\hbar}(E+i0^+)t\Big]m^\alpha B^\alpha(E).
$$

于是

$$
M_t^\beta-M_0^\beta=-\frac{1}{V\hbar}\sum_\alpha\int_{-\infty}^{+\infty}dt'\,B^\alpha_{t'}\,\langle\!\langle m^\beta(t);m^\alpha(t')\rangle\!\rangle,
\qquad m^\beta\to\sum_iS_i^\beta,\quad m^\alpha\to\sum_jS_j^\alpha .
$$

**$M_0^\beta$：除了铁磁体低温的自发磁化，一般 equilibrium $\vec M=0$。**

> **【magnetic-susceptibility tensor】**
>
> 可定义（**retarded GF of individual spins**）
> 
> $$\chi_{ij}^{\beta\alpha}(t,t')=-\frac{\mu_0}{V\hbar}\frac{g_J^2\mu_B^2}{\hbar^2}\langle\!\langle S_i^\beta(t);S_j^\alpha(t')\rangle\!\rangle .$$
>

利用 tensor 可改写线性响应：

$$
\Delta M_t^\beta=\frac{1}{\mu_0}\sum_{i,j}\sum_\alpha\int_{-\infty}^{+\infty}dt'\,\chi_{ij}^{\beta\alpha}(t,t')B^\alpha_{t'} .
$$

若有 time-translational symmetry，则可写到 energy representation：

$$
\Delta M_t^\beta=\frac{1}{2\pi\hbar\mu_0}\sum_{i,j}\sum_\alpha\int_{-\infty}^{+\infty}dE\,\exp\Big[-\frac{i}{\hbar}(E+i0^+)t\Big]\chi_{ij}^{\beta\alpha}(E)B^\alpha(E).
$$

**关注 2 种 susceptibility：① longitudinal；② transverse。**

## ① Longitudinal susceptibility & para–ferro transition

$$
\chi_{ij}^{zz}(E)=-\frac{\mu_0}{V\hbar}\frac{g_J^2\mu_B^2}{\hbar^2}\langle\!\langle S_i^z;S_j^z\rangle\!\rangle_E
$$

（已换为 Energy 表示的 retarded GF）。$\chi^{zz}_{ij}$：$z$ 方向磁化对 $z$ 方向磁场的响应。

**对于有平移对称性的系统，还可在空间上作 FT：**

$$
\chi_{\vec q}^{zz}(E)=\frac1N\sum_{i,j}\chi_{ij}^{zz}(E)\,e^{i\vec q\cdot(\vec R_i-\vec R_j)} .
$$

当无限小外场引起有限扰动时，有 spontaneous magnetic order：

$$
\Big\{\lim_{(\vec q,E)\to(0,0)}\chi_{\vec q}^{zz}(E)\Big\}^{-1}=0\ \longrightarrow\ \text{para}\Leftrightarrow\text{ferro transition}
$$

（**$E\to0$ 代表 time-independent 场**）。

## ② Transverse susceptibility

$$
\chi_{ij}^{+-}(E)=-\frac{\mu_0}{V\hbar}\frac{g_J^2\mu_B^2}{\hbar^2}\langle\!\langle S_i^+;S_j^-\rangle\!\rangle_E .
$$

极点 $\Rightarrow$ spin-wave energy（magnons）**，自旋波**：

$$
\big\{\chi_{\vec q}^{+-}(E)\big\}^{-1}=0\iff E=\hbar\omega(\vec q).
$$

**GF 反映 spin-wave 的色散关系。**

## 3　Electrical Conductivity（电导率）

外场变为电场，仍 spatially homogeneous：

$$
\vec F_t=\frac{1}{2\pi\hbar}\int_{-\infty}^{+\infty}dE\,\exp\Big(-\frac{i}{\hbar}(E+i0^+)t\Big)\vec F(E).
$$

但与电场（$\vec F_t$）耦合的 operator 变为电偶极矩 $\vec P$：

$$
\vec P=\int d^3r\,\vec r\,\rho(\vec r).
$$

Perturbation：

$$
V_t=-\vec P\cdot\vec F_t=-\frac{1}{2\pi\hbar}\sum_\alpha^{(x,y,z)}\int_{-\infty}^{+\infty}dE\,\exp\Big[-\frac{i}{\hbar}(E+i0^+)t\Big]P^\alpha F^\alpha(E).
$$

关心的物理量为电流密度

$$
\vec j=\frac1V\sum_{i=1}^{N}q_i\dot{\vec r}_i=\frac1V\dot{\vec P},\qquad \text{平衡态}\ \langle\vec j\rangle_0=0 .
$$

从而由 Kubo formula

$$
\langle j^\beta\rangle_t=-\frac1\hbar\sum_\alpha\int_{-\infty}^{+\infty}dt'\,F^\alpha_{t'}\,\langle\!\langle j^\beta(t);P^\alpha(t')\rangle\!\rangle .
$$

用 Energy Representation：

$$
\langle j^\beta\rangle_t=\frac{1}{2\pi\hbar}\sum_\alpha\int_{-\infty}^{+\infty}dE\,\exp\Big[-\frac{i}{\hbar}(E+i0^+)t\Big]\sigma^{\beta\alpha}(E)F^\alpha(E).
$$

电导率张量定义为

$$
\sigma^{\beta\alpha}(E)\equiv-\frac1\hbar\langle\!\langle j^\beta;P^\alpha\rangle\!\rangle_E
=-\frac1\hbar\int_{-\infty}^{+\infty}dt\,\langle\!\langle j^\beta(0);P^\alpha(-t)\rangle\!\rangle\,e^{\frac{i}{\hbar}(E+i0^+)t},
$$

retarded GF 的能量表示（对 $t-t'$ 作 FT；**由于 temporal homogeneity**）。

其中 $\langle\!\langle \hat A(t);\hat B(t')\rangle\!\rangle=-i\theta(t-t')\langle[\hat A(t),\hat B(t')]_-\rangle_0$（retarded：$B$ 对 $A$ 的作用）。从而

$$
\sigma^{\beta\alpha}(E)=\frac{i}{\hbar}\int_0^{+\infty}dt\,\big\langle[j^\beta,P^\alpha(-t)]_-\big\rangle\exp\Big[\frac{i}{\hbar}(E+i0^+)t\Big]
$$

（**$j^\beta$ 取 $t=0$，故与 Schrödinger Picture 一致**）。分部积分：

$$
\begin{aligned}
\sigma^{\beta\alpha}(E)
&=\frac{\langle[j^\beta,P^\alpha(-t)]_-\rangle}{E+i0^+}\exp\Big[\frac{i}{\hbar}(E+i0^+)t\Big]\bigg|_0^{\infty\ (\to0)}\\
&\qquad-\int_0^\infty dt\,\frac{\exp\big[\frac{i}{\hbar}(E+i0^+)t\big]}{E+i0^+}\frac{d}{dt}\big\langle[j^\beta,P^\alpha(-t)]_-\big\rangle\\
&=-\frac{\langle[j^\beta,P^\alpha]_-\rangle}{E+i0^+}+\int_0^\infty dt\,\big\langle[j^\beta,\dot P^\alpha(-t)]_-\big\rangle\frac{e^{\frac{i}{\hbar}(E+i0^+)t}}{E+i0^+}
\qquad\Big(\vec j=\frac1V\dot{\vec P}\Big)\\
&=-\frac{\langle[j^\beta,P^\alpha]_-\rangle}{E+i0^+}+iV\frac{\langle\!\langle j^\beta;j^\alpha\rangle\!\rangle_E}{E+i0^+}
\end{aligned}
$$

（**$\langle\!\langle \cdot;\cdot\rangle\!\rangle$ 的定义里有 $i$**）。又

$$
[j^\beta,P^\alpha]_-=\frac1V\sum_{i,j}q_iq_j\big[\dot{\hat r}_i^\beta,\hat r_j^\alpha\big]_-=\frac1V\sum_{i,j}q_iq_j\frac{\hbar}{i}\frac{\delta_{ij}\delta_{\alpha\beta}}{m_i}
\qquad\Big(\text{把 $\dot{\hat r}_i^\beta$ 看成 $p_i^\beta/m_i$}\Big).
$$

identical charge carriers：$q_i=q$，$m_i=m$，则简化为

> **【电导率】**
> 
> $$\sigma^{\beta\alpha}(E)=\underbrace{i\hbar\frac{(N/V)q^2}{m(E+i0^+)}\delta_{\alpha\beta}}_{\text{non-interacting part}} +\underbrace{iV\frac{\langle\!\langle j^\beta;j^\alpha\rangle\!\rangle_E}{E+i0^+}}_{\text{particle interaction}}$$
>

non-interacting part $\to$ Drude Theory；**particle interaction $\to$ 与 current-current GF 有关**。

## 4　Dielectric Function（介电函数）

在介质外加 $\rho_{\mathrm{ext}}$ $\to$ 产生 perturbation charges（screen effect）$\to$ 由 $\varepsilon(\vec q,E)$（dielectric function）描述。

**先进行经典分析.** 外场：$\rho_{\mathrm{ext}}$

$$
\rho_{\mathrm{ext}}(\vec r,t)=\frac{1}{2\pi\hbar V}\int_{-\infty}^{+\infty}dE\sum_{\vec q}\rho_{\mathrm{ext}}(\vec q,E)\,e^{i\vec q\cdot\vec r}\exp\Big[-\frac{i}{\hbar}(E+i0^+)t\Big].
$$

介质内部电荷分布：

$$
-e\rho(\vec r)=-\frac eV\sum_{\vec q}\rho_{\vec q}\,e^{i\vec q\cdot\vec r}.
$$

微扰：

$$
V_t=\frac{-e}{4\pi\varepsilon_0}\iint d^3r\,d^3r'\,\frac{\rho(\vec r)\rho_{\mathrm{ext}}(\vec r',t)}{|\vec r-\vec r'|}.
$$

利用 Jellium Model 中用到的公式 $\displaystyle\int d^3r\,\frac{e^{-i\vec q\cdot\vec r}}{r}e^{-\alpha r}=\frac{4\pi}{q^2+\alpha^2}$，则有

$$
\iint d^3r\,d^3r'\,\frac{\exp[i(\vec q\cdot\vec r+\vec q'\cdot\vec r')]}{|\vec r-\vec r'|}=\delta_{\vec q,-\vec q'}\frac{4\pi V}{q^2}.
$$

**定义** $\displaystyle\bar v(\vec q)=\frac{v_0(\vec q)}{-e}=\frac1V\frac{-e}{\varepsilon_0q^2}$，**将 $\rho$、$\rho_{\mathrm{ext}}$ 的 FT 形式写出来**，可以改写

$$
V_t=\frac{1}{2\pi\hbar}\int_{-\infty}^{+\infty}dE\,e^{-\frac{i}{\hbar}(E+i0^+)t}\sum_{\vec q}\bar v(\vec q)\,\rho_{-\vec q}\,\rho_{\mathrm{ext}}(\vec q,E).
$$

类似 jellium model 的假设，ion 基本静止，仅 electrons 会作出反应：

$$
\rho_{\mathrm{tot}}(\vec r,t)=\rho_{\mathrm{ext}}(\vec r,t)+\rho_{\mathrm{ind}}(\vec r,t).
$$

$k$-space 的 Maxwell Eqn.（$\vec F$：电场）：

$$
i\vec q\cdot\vec D(\vec q,E)=\rho_{\mathrm{ext}}(\vec q,E),\qquad
i\vec q\cdot\vec F(\vec q,E)=\frac{1}{\varepsilon_0}\big(\rho_{\mathrm{ext}}(\vec q,E)+\rho_{\mathrm{ind}}(\vec q,E)\big),
$$

$$
\vec D(\vec q,E)=\varepsilon_0\varepsilon(\vec q,E)\vec F(\vec q,E)\ \Rightarrow\
\rho_{\mathrm{ind}}(\vec q,E)=\Big[\frac{1}{\varepsilon(\vec q,E)}-1\Big]\rho_{\mathrm{ext}}(\vec q,E).
$$

**下面用 QM 分析.** 此时应将 $\rho=\frac1V\sum_{\vec q}\rho_{\vec q}e^{i\vec q\cdot\vec r}$ 中的 $\rho_{\vec q}$ 算符化：

$$
\rho_{\vec q}=\sum_{\vec k\sigma}a^\dagger_{\vec k\sigma}a_{\vec k+\vec q\,\sigma},\qquad \rho_{-\vec q}=\rho_{\vec q}^\dagger .
$$

可以将 perturbation 改写为

$$
V_t=\sum_{\vec q}\underbrace{\rho_{\vec q}^\dagger}_{\text{耦合物理量}}\ \underbrace{\tilde F_t(\vec q)}_{\text{外场}},\qquad
\tilde F_t(\vec q)=\frac{\bar v(\vec q)}{2\pi\hbar}\int_{-\infty}^{+\infty}dE\,\exp\Big[-\frac{i}{\hbar}(E+i0^+)t\Big]\rho_{\mathrm{ext}}(\vec q,E).
$$

观测物理量为 $\hat\rho_{\vec q}=\hat A$，则 induced density 为

$$
\langle\rho_{\mathrm{ind}}(\vec q,t)\rangle=-e\big(\langle\rho_{\vec q}\rangle_t-\langle\rho_{\vec q}\rangle_0\big)\quad\text{（即 }\Delta\rho\text{）}.
$$

利用 Kubo formula：

$$
\Delta\langle\rho_{\vec q}\rangle_t=\frac1\hbar\sum_{\vec q'}\int_{-\infty}^{+\infty}dt'\,\tilde F_{t'}(\vec q')\,\langle\!\langle \rho_{\vec q}(t);\rho_{\vec q'}^\dagger(t')\rangle\!\rangle.
$$

translational symmetry $\Rightarrow$ $\langle\!\langle \rho_{\vec q}(t);\rho^\dagger_{\vec q'}(t')\rangle\!\rangle$ 仅在 $\vec q=\vec q'$ 时非零：

$$
\langle\rho_{\mathrm{ind}}(\vec q,t)\rangle=\frac{-e}{\hbar}\int_{-\infty}^{+\infty}dt'\,\tilde F_{t'}(\vec q)\,\langle\!\langle \rho_{\vec q}(t);\rho_{\vec q}^\dagger(t')\rangle\!\rangle
\ \xrightarrow{\ \text{FT}\ }\
\langle\rho_{\mathrm{ind}}(\vec q,E)\rangle=\frac{-e\bar v(\vec q)}{\hbar}\rho_{\mathrm{ext}}(\vec q,E)\langle\!\langle \rho_{\vec q};\rho_{\vec q}^\dagger\rangle\!\rangle_E .
$$

> **【介电函数】**
> 
> $$\frac{1}{\varepsilon(\vec q,E)}=1+\frac1\hbar v_0(\vec q)\langle\!\langle \rho_{\vec q};\rho_{\vec q}^\dagger\rangle\!\rangle_E$$
>

两个极限：

- $\varepsilon\gg1$ 时，$\langle\rho_{\mathrm{ind}}\rangle\simeq-\rho_{\mathrm{ext}}$，此时屏蔽效应强；

- $\varepsilon\to0$ 时，这对应 $\langle\!\langle \rho_{\vec q};\rho_{\vec q}^\dagger\rangle\!\rangle_E$ 的极点，相当于共振频率 $\to$ **plasmons**（等离激元）。 类似 $\chi$ 的极点对应 magnon、spin wave 的元激发。

## 5　Spectroscopies, Spectral Density

GF 与元激发的联系 $\Rightarrow$ GF 有观测效应。

1.  PES & IPE：**single-particle spectroscopy**（Photoemission & Inverse photoemission）；

2.  AES & APS：**2-particle spectroscopy**。

**① PES（photoemission）.** transition operator $Z_{-1}=a_\alpha$（减少一个电子）。

![图 1](/posts/many-body-note-1/fig_1.png)

**② IPE（inverse photoemission）.** transition operator $Z_{+1}=a_\alpha^\dagger$。

![图 2](/posts/many-body-note-1/fig_2.png)

**③ AES（Auger electron spectroscopy）.** $Z_{-2}=a_\alpha a_\beta$。

![图 3](/posts/many-body-note-1/fig_3.png)

**④ APS（Appearance-Potential Spectroscopy）.** $Z_{+2}=a_\beta^\dagger a_\alpha^\dagger$。

![图 4](/posts/many-body-note-1/fig_4.png)

**下面来计算各过程发生的 intensity.** 巨正则系综下，用 $\mathcal H=\hat H-\mu\hat N$（**之后的 $e^{-\beta\mathcal H}$ 将考虑所有粒子数的子空间**）。 $\hat H$ 与 $\hat N$ 对易：$|E_n(N)\rangle$ 为共同本征态，

$$
\hat H|E_n(N)\rangle=E_n(N)|E_n(N)\rangle,\qquad \hat N|E_n(N)\rangle=N|E_n(N)\rangle,
$$

$$
\Rightarrow\ {\mathcal H|E_n(N)\rangle=(E_n(N)-\mu N)|E_n(N)\rangle}\ \to\ E_n|E_n\rangle
$$

（simplified notation；$E_n$ 已包含特定 $N$ 与 $E_n(N)$）。

- 处于 $|E_n\rangle$ 态的概率 $\frac1\Xi e^{-\beta E_n}$，$\Xi=\mathrm{Tr}\big(e^{-\beta\mathcal H}\big)$；

- 从 $|E_n\rangle$ 态跃迁到 $|E_m\rangle$ 态的概率为 $|\langle E_m|Z_r|E_n\rangle|^2$，$r=\pm1$（PES，IPE），$r=\pm2$（AES，APS）。

综上，excitation energy 在 $E\sim E+dE$（$E_m-E_n$：跃迁后能量 $-$ 跃迁前能量）范围内的总概率（**intensity**）：

$$
I_r(E)=\frac1\Xi\sum_{m,n}e^{-\beta E_n}|\langle E_m|Z_r|E_n\rangle|^2\,\delta\big(E-(E_m-E_n)\big).
$$

可逆过程的 transition matrix $Z_r=Z_{-r}^\dagger$，则 complementary spectroscopies 的 intensity 有以下关系：

$$
\begin{aligned}
I_r(E)&=\frac1\Xi\sum_{m,n}e^{-\beta E_n}|\langle E_m|Z_r|E_n\rangle|^2\,\delta\big(E-(E_m-E_n)\big)\\
&=\frac1\Xi\sum_{m,n}e^{\beta E}e^{-\beta E_m}|\langle E_m|Z_r|E_n\rangle|^2\,\delta\big(E-(E_m-E_n)\big)\\
&=\frac1\Xi\sum_{n,m}e^{\beta E}e^{-\beta E_n}|\langle E_n|Z_r|E_m\rangle|^2\,\delta\big(E-(E_n-E_m)\big)\qquad\text{（换求和指标）}\\
&=\frac{e^{\beta E}}{\Xi}\sum_{n,m}e^{-\beta E_n}|\langle E_m|Z_{-r}|E_n\rangle|^2\,\delta\big((-E)-(E_m-E_n)\big).
\end{aligned}
$$

比较 $I_{-r}(E)=\frac1\Xi\sum_{m,n}e^{-\beta E_n}|\langle E_m|Z_{-r}|E_n\rangle|^2\delta\big(E-(E_m-E_n)\big)$，有 symmetry relation：

> **【symmetry relation 与 spectral density】**
> 
> $$I_r(E)=e^{\beta E}I_{-r}(-E),$$
> 
> $$\frac1\hbar S_r^{(\pm)}(E)=I_{-r}(E)\mp I_r(-E)=(e^{\beta E}\mp1)\,I_r(-E),$$
> 
> $$\Rightarrow\quad \hbar I_r(E)=\frac{1}{e^{-\beta E}\mp1}S_r^{(\pm)}(-E),\qquad \hbar I_{-r}(E)=\frac{e^{\beta E}}{e^{\beta E}\mp1}S_r^{(\pm)}(E).$$
>

**Spectral density 与 spectroscopy 直接关联**——某种可观测效应。

作 FT 变回去，**得到 double-time 版本的 intensity**（展开，积掉 $\delta$ 函数）：

$$
\begin{aligned}
&\frac{1}{2\pi\hbar}\int_{-\infty}^{+\infty}dE\,e^{-\frac{i}{\hbar}E(t-t')}I_{-r}(E)\\
&=\frac{1}{2\pi\hbar\,\Xi}\sum_{m,n}e^{-\beta E_n}e^{-\frac{i}{\hbar}(E_m-E_n)(t-t')}\langle E_m|Z_{-r}|E_n\rangle\langle E_n|Z_{-r}^\dagger|E_m\rangle\\
&=\frac{1}{2\pi\hbar}\frac1\Xi\sum_{m,n}e^{-\beta E_n}\langle E_m|e^{\frac{i}{\hbar}\mathcal Ht'}Z_{-r}e^{-\frac{i}{\hbar}\mathcal Ht'}|E_n\rangle\langle E_n|e^{\frac{i}{\hbar}\mathcal Ht}Z_re^{-\frac{i}{\hbar}\mathcal Ht}|E_m\rangle\\
&=\frac{1}{2\pi\hbar}\frac1\Xi\sum_{m,n}e^{-\beta E_n}\langle E_n|Z_r(t)|E_m\rangle\langle E_m|Z_{-r}(t')|E_n\rangle\\
&=\frac{1}{2\pi\hbar}\frac1\Xi\sum_{n}e^{-\beta E_n}\langle E_n|Z_r(t)Z_r^\dagger(t')|E_n\rangle\\
&=\frac{1}{2\pi\hbar}\langle Z_r(t)Z_r^\dagger(t')\rangle .
\end{aligned}
$$

类似地有

$$
\frac{1}{2\pi\hbar}\int_{-\infty}^{+\infty}dE\,e^{-\frac{i}{\hbar}E(t-t')}I_r(-E)=\frac{1}{2\pi\hbar}\langle Z_r^\dagger(t')Z_r(t)\rangle .
$$

可以写出 double-time spectral density

$$
S_r^{(\varepsilon)}(t,t')=\frac{1}{2\pi\hbar}\int_{-\infty}^{+\infty}dE\,e^{-\frac{i}{\hbar}E(t-t')}S_r^{(\varepsilon)}(E)
=\frac{1}{2\pi}\big\langle[Z_r(t),Z_r^\dagger(t')]_{-\varepsilon}\big\rangle,
$$

**$Z_r$、$Z_r^\dagger$ 是 spectroscopy 对应的 transition operator**，which means the spectral density is of central importance for the intensities of the spectroscopy.

同样可以 generalize 到任意的 $\hat A$、$\hat B$ operator：

$$
{S_{AB}^{(\varepsilon)}(t,t')=\frac{1}{2\pi}\big\langle[\hat A(t),\hat B(t')]_{-\varepsilon}\big\rangle},
$$

这与 retarded GF 密切关联。

## 6　Double-Time GFs

> **【三种 double-time GF】**
> 
> $$\begin{aligned} \text{retarded:}\quad G^{\mathrm{ret}}_{AB}(t,t')&\equiv\langle\!\langle A(t);B(t')\rangle\!\rangle^{\mathrm{ret}}=-i\theta(t-t')\big\langle[A(t),B(t')]_{-\varepsilon}\big\rangle,\\ \text{advanced:}\quad G^{\mathrm{adv}}_{AB}(t,t')&\equiv\langle\!\langle A(t);B(t')\rangle\!\rangle^{\mathrm{adv}}=+i\theta(t'-t)\big\langle[A(t),B(t')]_{-\varepsilon}\big\rangle,\\ \text{causal:}\quad G^{c}_{AB}(t,t')&\equiv\langle\!\langle A(t);B(t')\rangle\!\rangle^{c}=-i\big\langle T_\varepsilon\big(A(t)B(t')\big)\big\rangle . \end{aligned}$$
>

$T_\varepsilon$ 为 **Wick 时序算符**（Wick’s time-ordering operator）：

$$
T_\varepsilon\big(A(t)B(t')\big)=\theta(t-t')A(t)B(t')+\varepsilon\,\theta(t'-t)B(t')A(t),
$$

$\varepsilon$ 取决于 Bosonic / Fermionic operator。

**除了 3 个 GF，spectral density 也很重要：**

$$
S_{AB}(t,t')=\frac{1}{2\pi}\big\langle[A(t),B(t')]_{-\varepsilon}\big\rangle
$$

**（$\varepsilon$ 不标出，因为与 $A$、$B$ 的性质（Fermionic / Bosonic）有关）**。

可证：$\dfrac{\partial\mathcal H}{\partial t}=0\Rightarrow G_{AB}$、$S_{AB}$ 仅取决于 $(t-t')$——**temporal homogeneity**：

$$
\langle A(t)B(t')\rangle=\langle A(t-t')B(0)\rangle .
$$

## 7　GF 的具体计算：EOM of GF

> **【EOM of GF】**
> 
> $$i\hbar\frac{\partial}{\partial t}G^{\alpha}_{AB}(t-t')=\hbar\,\delta(t-t')\big\langle[A,B]_{-\varepsilon}\big\rangle+\langle\!\langle [A,\mathcal H]_-(t);B(t')\rangle\!\rangle^{\alpha},\qquad \alpha=\mathrm{ret},\mathrm{adv},c .$$
>

边界条件：

$$
G^{\mathrm{ret}}_{AB}(t,t')=0\quad(t< t'),\qquad
G^{\mathrm{adv}}_{AB}(t,t')=0\quad(t>t'),
$$

$$
G^{c}_{AB}(t,t')=\begin{cases}-i\langle A(t-t')B(0)\rangle, & t>t'\\ -i\varepsilon\langle B(0)A(t-t')\rangle, & t< t'\end{cases}
$$

但 EOM’s RHS 出现了更高阶的 GF $\Rightarrow$ Hierarchy（Chain of EOM）：

$$
\begin{gathered}
i\hbar\frac{\partial}{\partial t}\langle\!\langle [A,\mathcal H]_-(t);B(t')\rangle\!\rangle^{\alpha}=\hbar\,\delta(t-t')\big\langle\big[[A,\mathcal H]_-,B\big]_{-\varepsilon}\big\rangle\\
+\langle\!\langle \big[[A,\mathcal H]_-,\mathcal H\big]_-(t);B(t')\rangle\!\rangle^{\alpha}+\cdots
\end{gathered}
$$

**GF 在有 temporal homogeneity 时也可用 Energy representation**（作 FT 可将微分方程化为代数方程）：

$$
\delta(E-E')=\frac{1}{2\pi\hbar}\int_{-\infty}^{+\infty}d(t-t')\exp\Big(-\frac{i}{\hbar}(E-E')(t-t')\Big),
$$

$$
\delta(t-t')=\frac{1}{2\pi\hbar}\int_{-\infty}^{+\infty}dE\,\exp\Big(\frac{i}{\hbar}E(t-t')\Big).
$$

**则可以将 EOM of GF 改写为代数方程：**

> **【EOM（能量表示）】**
> 
> $$E\,\langle\!\langle A;B\rangle\!\rangle^{\alpha}_E=\hbar\big\langle[A,B]_{-\varepsilon}\big\rangle+\langle\!\langle [A,\mathcal H]_-;B\rangle\!\rangle^{\alpha}_E$$
>

方程变简单了，但还有 Boundary Condition $\to$ **化为 complex-$E$ plane 上的解析行为**。

## 8　Spectral Representation

此处用 Grand Canonical Hamiltonian 及其对应 eigenvectors：$\mathcal H|E_n\rangle=E_n|E_n\rangle$。

先考查 correlation function $\langle A(t)B(t')\rangle$、$\langle B(t')A(t)\rangle$ 的性质：

$$
\begin{aligned}
\Xi\langle A(t)B(t')\rangle&=\mathrm{Tr}\big\{e^{-\beta\mathcal H}A(t)B(t')\big\}=\sum_n\langle E_n|e^{-\beta\mathcal H}A(t)B(t')|E_n\rangle\\
&=\sum_{n,m}\langle E_n|A(t)|E_m\rangle\langle E_m|B(t')|E_n\rangle e^{-\beta E_n}\\
&=\sum_{n,m}\langle E_n|A|E_m\rangle\langle E_m|B|E_n\rangle e^{-\beta E_n}e^{\frac{i}{\hbar}(E_n-E_m)(t-t')}\\
&=\sum_{n,m}\langle E_n|B|E_m\rangle\langle E_m|A|E_n\rangle e^{-\beta E_n}e^{-\beta(E_m-E_n)}\\
&\qquad\times e^{-\frac{i}{\hbar}(E_n-E_m)(t-t')}\qquad\text{（更换 }m\leftrightarrow n\text{）}.
\end{aligned}
$$

类似地，

$$
\Xi\langle B(t')A(t)\rangle=\sum_{n,m}\langle E_n|B|E_m\rangle\langle E_m|A|E_n\rangle e^{-\beta E_n}\cdot\exp\Big[-\frac{i}{\hbar}(E_n-E_m)(t-t')\Big].
$$

$\hat A$、$\hat B$ 定义的 **Spectral Density**

$$
S^{(\varepsilon)}_{AB}(t,t')=\frac{1}{2\pi}\big\langle[A(t),B(t')]_{-\varepsilon}\big\rangle
$$

也可换到 Spectral Representation：

> **【spectral density 的谱表示】**
> 
> $$S^{(\varepsilon)}_{AB}(E)=\frac\hbar\Xi\sum_{n,m}\langle E_n|B|E_m\rangle\langle E_m|A|E_n\rangle e^{-\beta E_n}\big(e^{\beta E}-\varepsilon\big)\,\delta\big[E-(E_n-E_m)\big]$$
>

**$E_n-E_m$：possible excitation energy of the system。**

## 9　用 Spectral Density 表述 GFs

step function：

$$
\theta(t-t')=\frac{i}{2\pi}\int_{-\infty}^{+\infty}dx\,\frac{e^{-ix(t-t')}}{x+i0^+}.
$$

review：

$$
\begin{aligned}
G^{\mathrm{ret}}_{AB}(t,t')&=-i\theta(t-t')\big\langle[A(t),B(t')]_{-\varepsilon}\big\rangle=-i\theta(t-t')\,(2\pi S_{AB}),\\
G^{\mathrm{adv}}_{AB}(t,t')&=+i\theta(t'-t)\big\langle[A(t),B(t')]_{-\varepsilon}\big\rangle=+i\theta(t'-t)\,(2\pi S_{AB}),\\
G^{c}_{AB}(t,t')&=-i\big\langle T_\varepsilon A(t)B(t')\big\rangle,\\
S_{AB}(t,t')&=\frac{1}{2\pi}\big\langle[A(t),B(t')]_{-\varepsilon}\big\rangle .
\end{aligned}
$$

从而

$$
\begin{aligned}
G^{\mathrm{ret}}_{AB}(E)&=\int_{-\infty}^{+\infty}d(t-t')\,G^{\mathrm{ret}}_{AB}(t-t')\,e^{\frac{i}{\hbar}E(t-t')}\\
&=\int_{-\infty}^{+\infty}d(t-t')\,e^{\frac{i}{\hbar}E(t-t')}\big(-i\theta(t-t')\big)\cdot2\pi\,S_{AB}(t-t')\\
&=\int_{-\infty}^{+\infty}d(t-t')\,e^{\frac{i}{\hbar}E(t-t')}\big(-i\theta(t-t')\big)\cdot2\pi\cdot\frac{1}{2\pi\hbar}\int_{-\infty}^{+\infty}dE'\,S_{AB}(E')\,e^{-\frac{i}{\hbar}E'(t-t')}\\
&=\int_{-\infty}^{+\infty}dE'\int_{-\infty}^{+\infty}dx\,\frac{S_{AB}(E')}{x+i0^+}\cdot\frac{1}{2\pi\hbar}\int_{-\infty}^{+\infty}d(t-t')\,e^{-\frac{i}{\hbar}(\hbar x-E+E')(t-t')}\\
&=\int_{-\infty}^{+\infty}dE'\int_{-\infty}^{+\infty}dx\,\frac{S_{AB}(E')}{x+i0^+}\,\frac1\hbar\,\delta\Big(x-\frac1\hbar(E-E')\Big)
=\int_{-\infty}^{+\infty}dE'\,\frac{S_{AB}(E')}{E-E'+i0^+}.
\end{aligned}
$$

> **【Spectral representation of retarded / advanced GF】**
> 
> $$G^{\mathrm{ret}}_{AB}(E)=\int_{-\infty}^{+\infty}dE'\,\frac{S_{AB}(E')}{E-E'+i0^+},\qquad G^{\mathrm{adv}}_{AB}(E)=\int_{-\infty}^{+\infty}dE'\,\frac{S_{AB}(E')}{E-E'-i0^+}$$
>

$\pm i0^+$：不同的解析行为。 $G^{\mathrm{ret}}_{AB}$ 可解析延拓到 upper half-plane，得到 $G^{\mathrm{adv}}_{AB}$； 而 $G^{c}_{AB}$ 既无法延拓到 upper，也无法延拓到 lower plane。 上面两式给出 Spectral Repre. 中 $G_{AB}$ 与 $S_{AB}$ 的关系。

进一步由之前的 Spectral Repre. of $S_{AB}$

$$
{S_{AB}(E)=\frac\hbar\Xi\sum_{n,m}\langle E_n|B|E_m\rangle\langle E_m|A|E_n\rangle e^{-\beta E_n}\cdot\big(e^{\beta E}-\varepsilon\big)\,\delta\big[E-(E_n-E_m)\big]},
$$

代入后有

$$
G^{\mathrm{ret/adv}}_{AB}(E)=\frac\hbar\Xi\sum_{n,m}\langle E_n|B|E_m\rangle\langle E_m|A|E_n\rangle e^{-\beta E_n}\frac{e^{\beta(E_n-E_m)}-\varepsilon}{E-(E_n-E_m)\pm i0^+}.
$$

**说明在所有 $E_n-E_m$（$\forall\,n,m$）处有极点，反映系统的激发行为。**

ret/adv 有时可写为一个函数：

$$
G_{AB}(E)=\int_{-\infty}^{+\infty}dE'\,\frac{S_{AB}(E')}{E-E'}=\begin{cases}G^{\mathrm{ret}}_{AB}(E), & \mathrm{Im}\,E>0\\ G^{\mathrm{adv}}_{AB}(E), & \mathrm{Im}\,E<0\end{cases}
$$

**此时 singularities lie on real axis。**

$\Rightarrow$ **Q：用 GFs 表述 $S_{AB}$？** 利用

$$
\frac{1}{x-x_0\pm i0^+}=\mathcal P\frac{1}{x-x_0}\mp i\pi\delta(x-x_0),
$$

从而

> **【由 GF 求 spectral density】**
> 
> $$S_{AB}(E)=\frac{i}{2\pi}\big[G_{AB}(E+i0^+)-G_{AB}(E-i0^+)\big],\qquad G_{AB}(E)\equiv\int_{-\infty}^{+\infty}\frac{S_{AB}(E')}{E-E'}\,dE' .$$
>

**What about Spectral Repre. of $G^{c}_{AB}$?**

$$
G^{c}_{AB}(E)=\frac\hbar\Xi\sum_{n,m}\langle E_n|B|E_m\rangle\langle E_m|A|E_n\rangle e^{-\beta E_n}\cdot\bigg[\frac{e^{\beta(E_n-E_m)}}{E-(E_n-E_m)+i0^+}-\frac{\varepsilon}{E-(E_n-E_m)-i0^+}\bigg].
$$

$G^{c}_{AB}(E)$ 在 $E$ 的上下半复平面均有极点。 **ret/adv $\to$ 在计算时更易处理；causal $\to$ Diagram Technique 适用。**

## 10　Spectral Theorem

- 上一节：$G_{AB}$ or $S_{AB}$ 给出丰富的**系统激发态信息（极点）**；

- 本节：$G_{AB}$ 可给出全部 macroscopic thermodynamics 信息。

从 correlation function 出发，考虑其与 Spectral Density 的关系。由

$$
{\Xi\langle B(t')A(t)\rangle=\sum_{n,m}\langle E_n|B|E_m\rangle\langle E_m|A|E_n\rangle e^{-\beta E_n}e^{-\frac{i}{\hbar}(E_n-E_m)(t-t')}},
$$

$$
{S^{(\varepsilon)}_{AB}(E)=\frac\hbar\Xi\sum_{n,m}\langle E_n|B|E_m\rangle\langle E_m|A|E_n\rangle e^{-\beta E_n}\big(e^{\beta E}-\varepsilon\big)\delta\big(E-(E_n-E_m)\big)},
$$

> **【Spectral Theorem】**
> 
> $$\langle B(t')A(t)\rangle=\frac1\hbar\int_{-\infty}^{+\infty}dE\,\frac{S^{(-)}_{AB}(E)}{e^{\beta E}+1}\exp\Big(-\frac{i}{\hbar}E(t-t')\Big)$$
>
> $S^{(-)}_{AB}$ 为 anticommutator spectral density。（$t=t'$ 时变为期望值 $\langle BA\rangle_t$。）
>

但 commutator spectral density 不同：

$$
\langle B(t')A(t)\rangle=\frac1\hbar\int_{-\infty}^{+\infty}dE\,\frac{S^{(\varepsilon)}_{AB}(E)}{e^{\beta E}-\varepsilon}e^{-\frac{i}{\hbar}E(t-t')}+\frac12(1+\varepsilon)D,\qquad {D:\ \text{constant}}.
$$

取 $\tilde A=A-\langle A\rangle$，$\tilde B=B-\langle B\rangle$，则

$$
S^{(+)}_{AB}(t-t')=S^{(+)}_{\tilde A\tilde B}(t-t'),\qquad \langle\tilde B(t')\tilde A(t)\rangle=\langle B(t')A(t)\rangle-\langle B\rangle\langle A\rangle .
$$

- 但去掉 Average 后，关联函数差一个常数；

- 而 $\displaystyle\frac1\hbar\int_{-\infty}^{+\infty}dE\,\frac{S^{(\varepsilon)}_{AB}(E)}{e^{\beta E}-\varepsilon}e^{-\frac{i}{\hbar}E(t-t')}$ **说明去掉 Average 也不变**。

$\Rightarrow$ 这导致 constant $D$ 的引入。

## 参考文献

1. Wolfgang Nolting. *Fundamentals of Many-body Physics: Principles and Methods*. Berlin: Springer, 2009. Ch. 3 (Green's functions).
