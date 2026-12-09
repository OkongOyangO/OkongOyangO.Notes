---
title: "🥲电动力学note｜Helmholtz定理、电磁现象普遍规律、狭义相对论、电磁波的传播、电磁波的辐射、静场和稳恒场的一般解法、李-维势、电磁质量与电磁阻尼、电磁波的散射、色散与吸收"
date: 2021-06-02T10:23:00+08:00
draft: false
math: true
tags: ["Electrodynamics", "Special Relativity", "Handwritten Notes"]
categories: ["Physics Notes"]
---

## Part.1 Helmholtz定理、电磁现象普遍规律

又要小测，完全没准备

<!--more-->

完蛋了完蛋了完蛋了完蛋了完蛋了完蛋了完蛋了完蛋了完蛋了完蛋了完蛋了完蛋了完蛋了完蛋了完蛋了完蛋了完蛋了完蛋了完蛋了完蛋了完蛋了完蛋了完蛋了完蛋了完蛋了完蛋了完蛋了

**手写原稿 PDF：**[electrodyn_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/electrodyn/electrodyn_handwritten.pdf)

**LaTeX 排版 PDF：**[electrodyn_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/electrodyn/electrodyn_latex.pdf)

> 原文发表于知乎：<https://zhuanlan.zhihu.com/p/377216315>

---

**教学大纲**

- 序：数学准备

- 电磁现象的普遍规律

- 静电场与稳恒电流的电磁场

- 电磁波的传播

- 电磁波的辐射

- 狭义相对论

- 带电粒子与电磁场相互作用

## 0.6　Helmholtz 定理

> **【Helmholtz 定理】**
>
> 在一区域中的矢量场由其**散度**和**旋度**及其在区域上的**边界条件**完全决定。

定义

$$
U(\vec r)\equiv\int d^3r'\,\frac{\nabla'\cdot\vec F(\vec r')}{4\pi|\vec r-\vec r'|},\qquad \vec W(\vec r)\equiv\int d^3r'\,\frac{\nabla'\times\vec F(\vec r')}{4\pi|\vec r-\vec r'|} .
$$

![图 56](/posts/electrodynamics-note/fig_56.png)

$\nabla'\cdot\vec F(\vec r')$ 这部分与 $\vec r$ 无关。

![图 57](/posts/electrodynamics-note/fig_57.png)

其中最后一项

![图 58](/posts/electrodynamics-note/fig_58.png)

将 Laplace 作用对象从 $\vec F(\vec r')$ 变为 $\dfrac{1}{|\vec r-\vec r'|}$：

$$
=-\int d^3r'\Big\{\nabla'\cdot\frac{\nabla'\vec F(\vec r')}{4\pi|\vec r-\vec r'|}-\nabla'\cdot\Big[\Big(\nabla'\frac{1}{4\pi|\vec r-\vec r'|}\Big)\vec F(\vec r')\Big]\Big\}+\vec F(\vec r) .
$$

从而发现（散度依赖项、旋度依赖项、边界条件依赖项）

![图 59](/posts/electrodynamics-note/fig_59.png)

**讨论**：对无界空间，若 $\vec F(\vec r)$ 衰减很快 $\to0$，则边界项为 0。从而

$$
\vec F(\vec r)=-\nabla U(\vec r)+\nabla\times\vec W(\vec r)
$$

左边 3 自由度；$-\nabla U$ 为**纵场**（longitudinal field），1 自由度；$\nabla\times\vec W$ 为**横场**（transverse field）， 由于规范对称性仅有 2 自由度。

**纵场、横场正交！**

$$
\int d^3r\,(-1)(\nabla U)\cdot(\nabla\times\vec W)=-\int d^3r\,\nabla\cdot[U\,\nabla\times\vec W]=0
$$

**Fourier 变换**

$$
U(\vec r)=\int d^3k\,U_{\vec k}\,e^{i\vec k\cdot\vec r},\qquad \vec W(\vec r)=\int d^3k\,\vec W_{\vec k}\,e^{i\vec k\cdot\vec r}
$$

$$
\Rightarrow\quad \nabla U(\vec r)=i\int d^3k\,\vec k\,U_{\vec k}\,e^{i\vec k\cdot\vec r},\qquad \nabla\times\vec W(\vec r)=i\int d^3k\,\vec k\times\vec W_{\vec k}\,e^{i\vec k\cdot\vec r}
$$

$\vec k\times\vec W_{\vec k}$ 没有沿着波矢方向的分量，故仅有 2 个独立分量。

一般地，

![图 60](/posts/electrodynamics-note/fig_60.png)

即场由散度、旋度、边界条件确定。

**从 Helmholtz 定理看 Maxwell 方程组（静态电、磁场）**

对无界空间

$$
\vec F(\vec r)=\frac{1}{4\pi}\int d^3r'\,\frac{\nabla'\cdot\vec F(\vec r')}{|\vec r-\vec r'|^3}(\vec r-\vec r') +\frac{1}{4\pi}\int d^3r'\,\frac{[\nabla'\times\vec F(\vec r')]\times(\vec r-\vec r')}{|\vec r-\vec r'|^3} .
$$

- 用于 $\nabla\times\vec E=0$ 的静电场（$\nabla\cdot\vec E=\rho/\varepsilon_0$）： $\displaystyle \vec E(\vec r)=\frac1{4\pi}\int d^3r'\,\frac{\rho(\vec r')/\varepsilon_0}{|\vec r-\vec r'|^3}(\vec r-\vec r')$；

- 用于 $\nabla\cdot\vec B=0$ 的磁场： $\displaystyle \vec B(\vec r)=\frac1{4\pi}\int d^3r'\,\frac{\mu_0\vec j(\vec r')\times(\vec r-\vec r')}{|\vec r-\vec r'|^3}$。

## Chap. 1　电磁现象的普遍规律

### 1.1　电磁相互作用的源

静态分布：点电荷 $\rho(\vec r)=q\,\delta(\vec r-\vec r_0)$。

动态：体电流密度 $\vec j=\rho\vec v$，多种电荷时 $\vec j=\sum_i\rho_i\vec v_i$； 面电流密度 $\vec i=\sigma\vec v$，多种电荷时 $\vec i=\sum_i\sigma_i\vec v_i$。

### 1.2.1　电磁相互作用的场

**场：传递相互作用的载体。**

![图 61](/posts/electrodynamics-note/fig_61.png)

如此引入的场无受力、运动的概念，只有源和场作用体的概念。 可证上述 $\vec F_{11}=0$。

**Lorentz 力**：

$$
\vec F=\int d\tau\,\big[\rho(\vec r)\vec E(\vec r)+\vec j(\vec r)\times\vec B(\vec r)\big]=\int d\tau\,\rho(\vec r)\vec E(\vec r)+\int J\,d\vec l\times\vec B(\vec r)
$$

这里的 $\vec E$、$\vec B$ 包括受力体产生的场 $\vec E_s$、$\vec B_s$ & 外部场 $\vec E_e$、$\vec B_e$。

发现存在 $\vec E$ 和 $\vec B$ 的某种相加：

$$
\vec E=k_1\int d\tau''\,\frac{\rho_2(\vec r'')}{R^3}\vec R,\qquad \vec B=k_2\int d\tau''\,\frac{\vec j_2(\vec r'')}{R^3}\times\vec R,\qquad \vec R=\vec r'-\vec r'' .
$$

$\vec E$ 为**极矢量**（polar vector），$\vec B$ 为**轴矢量**（axial vector）；$\vec j\times\vec B$ 又为极矢量。

**Faraday Thm**：

$$
\varepsilon=-\frac{d\Phi}{dt},\qquad \varepsilon=\oint_S d\vec l\cdot\vec E,\qquad \Phi=\int_S d\vec S\cdot\vec B .
$$

原在低频条件成立，后发现对高频亦成立。

### 1.2.2　真空中的实验定律

**电荷守恒定律**：

$$
\oint_\tau d\vec S\cdot\vec j=-\frac{d}{dt}\int_\tau d\tau\,\rho
$$

**叠加原理**：$\vec f=\sum_i\vec f_i$。

**Coulomb Thm**：$q_2$ 对 $q_1$ 的作用力

$$
\vec f_{21}=k_1\frac{q_1q_2}{R^3}\vec R
$$

$\xrightarrow{\ \text{叠加原理}\ }$ 有限体积带电体相互作用。

**毕奥-萨伐尔 Thm**：

$$
\begin{aligned} d\vec F_{21}&=k_2J_1\,d\vec l_1\times\Big(\frac{J_2\,d\vec l_2\times\vec R}{R^3}\Big) =\frac{k_2J_1J_2}{R^3}\big[(\vec R\cdot d\vec l_1)\,d\vec l_2-(d\vec l_1\cdot d\vec l_2)\vec R\big] \end{aligned}
$$

而

$$
d\vec F_{12}=\frac{k_2J_1J_2}{R^3}\big[-(\vec R\cdot d\vec l_2)\,d\vec l_1+(d\vec l_1\cdot d\vec l_2)\vec R\big]
$$

$d\vec F_{21}\neq-d\vec F_{12}$，$\vec F_1+\vec F_2\neq0$ $\longrightarrow$ **动量不守恒**。

## 1.3　真空中电磁相互作用场方程

### 1.3.1　Maxwell 方程组积分形式

**电荷守恒**：

$$
\oint_\tau d\vec S\cdot\vec j=-\int_\tau d\tau\,\frac{\partial\rho}{\partial t}
$$

**Coulomb**：

$$
\vec E=k_1\int d\tau'\,\frac{\rho(\vec r')}{R^3}\vec R=-k_1\int d\tau'\,\rho(\vec r')\nabla\frac1R =-\nabla_{\vec r}\Big[k_1\int d\tau'\,\rho(\vec r')\frac{1}{R(\vec r)}\Big]
$$

令 $\displaystyle\phi=k_1\int d\tau'\,\rho(\vec r')\frac1R$，则 $\vec E=-\nabla\phi$。

考查环量：

$$
\oint_S d\vec l\cdot\vec E=\int_S d\vec S\cdot\nabla\times\vec E=-\int d\vec S\cdot[\nabla\times(\nabla\phi)]=0
$$

通量：

![图 62](/posts/electrodynamics-note/fig_62.png)

这里用了 $4\pi k_1=1/\varepsilon_0$。

**毕萨 Thm**：

![图 63](/posts/electrodynamics-note/fig_63.png)

$$
\vec A(\vec r)\equiv k_2\int J\,\frac{d\vec l'}{R}\ (+\nabla\chi)=k_2\int d\tau'\,\frac{\vec j(\vec r')}{R}+\nabla\chi ,
$$

则 $\vec B(\vec r)=\nabla\times\vec A(\vec r)$。

考查通量：

$$
\oint_\tau d\vec S\cdot\vec B=\int_\tau d\tau\,\nabla\cdot(\nabla\times\vec A)=0
$$

环量：

![图 64](/posts/electrodynamics-note/fig_64.png)

其中（$R=|\vec r-\vec r'|$）

![图 65](/posts/electrodynamics-note/fig_65.png)

无穷远处 $\vec j$ 为 0；静态 $\partial\rho/\partial t=0\to\nabla\cdot\vec j=0$。

从而

![图 66](/posts/electrodynamics-note/fig_66.png)

$J$ 为电流强度。

**Faraday**：

$$
\oint d\vec l\cdot\vec E=-\int_S d\vec S\cdot\frac{\partial\vec B}{\partial t}
$$

Coulomb 的推广（静态）

### 1.3.2　Maxwell 方程组微分形式

**电荷守恒**：

![图 67](/posts/electrodynamics-note/fig_67.png)

![图 68](/posts/electrodynamics-note/fig_68.png)

$$
\vec F=\int_\tau d\tau\,\big[\rho(\vec r)\vec E(\vec r)+\vec j\times\vec B(\vec r)\big]\ \to\ \int_\tau d\tau\,(\vec f-\rho\vec E-\vec j\times\vec B)
$$

**Lorentz Force**：$\vec f=\rho\vec E+\vec j\times\vec B$ 独立！上面四式与电荷守恒：不独立 $\to$ 进一步讨论。

$$
\frac{\partial\rho}{\partial t}+\nabla\cdot\vec j=0,\qquad \nabla\cdot\vec E=\frac{1}{\varepsilon_0}\rho,\qquad \nabla\times\vec B=\mu_0\vec j
$$

$$
\Downarrow
$$

![图 69](/posts/electrodynamics-note/fig_69.png)

发现与电荷守恒矛盾。

因为 $\nabla\times\vec B=\mu_0\vec j$ 仅对**稳恒电流**成立，故写

$$
\nabla\times\vec B=\mu_0\vec j+\mu_0\varepsilon_0\frac{\partial\vec E}{\partial t}\qquad(\text{{位移电流}（displacement current）项})
$$

从而 $\dfrac{\partial\rho}{\partial t}+\nabla\cdot\vec j=0$：Maxwell 4 条方程已包含电荷守恒。从而

> **【真空中的 Maxwell 方程组】**
> 
> $$\begin{cases} \nabla\cdot\vec E=\rho/\varepsilon_0\\[2pt] \nabla\times\vec E=-\dfrac{\partial\vec B}{\partial t} \end{cases}\xrightarrow{\ \text{Helmholtz}\ }\vec E\ \text{场},\qquad \begin{cases} \nabla\cdot\vec B=0\\[2pt] \nabla\times\vec B=\mu_0\vec j+\mu_0\varepsilon_0\dfrac{\partial\vec E}{\partial t} \end{cases}\xrightarrow{\ \text{Helmholtz}\ }\vec B\ \text{场}$$
>

**Q：Maxwell 方程是否超定？** 6 变量 8 方程。

![图 70](/posts/electrodynamics-note/fig_70.png)

核心为旋度仅有 2 个独立分量。

从 Helmholtz 纵、横场分解来看（纵场 $\nabla\times=0$，横场 $\nabla\cdot=0$）：

$$
\vec E=\vec E_L+\vec E_T,\qquad \vec B=\vec B_L+\vec B_T
$$

![图 71](/posts/electrodynamics-note/fig_71.png)

$\vec B_L$ 满足 $\nabla\cdot\vec B_L=0$、$\nabla\times\vec B_L=0$：纵场平庸。

**若加入磁单极 $\rho_m$**，方程更对称：

![图 72](/posts/electrodynamics-note/fig_72.png)

**电磁对偶**（electric–magnetic duality）：

![图 73](/posts/electrodynamics-note/fig_73.png)

下方程形式不变。

![图 74](/posts/electrodynamics-note/fig_74.png)

**更一般的电磁对偶**：

![图 75](/posts/electrodynamics-note/fig_75.png)

方程在乘因子 $e^{i\theta}$ 下不变；$\theta=-\dfrac{\pi}{2}$ 即上面的电磁对偶。

![图 1](/posts/electrodynamics-note/fig_1.png)

## 1.4　介质中电磁相互作用的场方程

### 1.4.1　物质的电磁性质

宏观物质由原子构成，原子中电磁作用主导 $\ \Downarrow\;$ 讨论大部分原子的共性电磁行为 $\longrightarrow$ 宏观效应。

**电荷角度**：

![图 2](/posts/electrodynamics-note/fig_2.png)

共性：出现宏观偶极矩。

> **【极化强度】**
> 
> $$\vec P=\lim_{\Delta\tau\to0}\frac{\sum\vec p}{\Delta\tau}=n_p\vec p,\qquad \vec P=\vec P(\vec E,\vec B)\quad\text{物质的电磁性质方程}$$
>

**电流角度**：形成宏观磁矩。

> **【磁化强度】**
> 
> $$\vec M=\lim_{\Delta\tau\to0}\frac{\sum\vec m}{\Delta\tau}=n_m\vec m,\qquad \vec M=\vec M(\vec E,\vec B)\quad\text{物质的电磁性质方程}$$
>

### 1.4.2　极化电荷 & 磁化电荷

**极化电荷 & 磁化电流（非导体）**：将这些多出的荷 $\rho'$、流 $\vec j'$ 引入 Maxwell 方程组； $\rho_f$ & $\vec j_c$ 为自由电荷 & 传导电流。

**Q**：由 $\vec P$ 产生的 $\rho'$ 是多少？由 $\vec P$、$\vec M$ 产生的 $\vec j'$ 是多少？

电偶极子 $\displaystyle\phi=\frac{1}{4\pi\varepsilon_0}\frac{\vec r\cdot\vec p}{r^3}+\phi_0$， 磁偶极子 $\displaystyle\vec A=\frac{\mu_0}{4\pi}\frac{\vec m\times\vec r}{r^3}+\vec A_0$。

一般（$\vec R=\vec r-\vec r'$）：

$$
\phi(\vec r)=\int d\tau'\,\frac{k_1\rho'(\vec r')}{R}+\int dS'\,\frac{k_1\sigma'(\vec r')}{R}
$$

偶极矩描述：

$$
\phi(\vec r)=\int\frac{k_1\vec R\cdot\vec P(\vec r')\,d\tau'}{R^3}+\phi_0
$$

两者等价 $\longrightarrow$

![图 76](/posts/electrodynamics-note/fig_76.png)

对比得

$$
\rho'(\vec r)=-\nabla\cdot\vec P(\vec r),\qquad \sigma'(\vec r)=\hat n\cdot\vec P(\vec r) .
$$

**磁化电流**：$\vec j'=\vec j_1+\vec j_2$，$\vec j_1$ 与 $\vec P\sim t$ 有关：

$$
\frac{\partial\rho'}{\partial t}+\nabla\cdot\vec j_1=0\ \longrightarrow\ \vec j_1=\frac{\partial\vec P}{\partial t}
$$

一般

$$
\vec A(\vec r)=\int d\tau'\,\frac{k_2\vec j_2(\vec r')}{R}+\int dS'\,\frac{k_2\,\vec i'(\vec r')}{R}
$$

偶极

![图 77](/posts/electrodynamics-note/fig_77.png)

则

$$
\vec j_2(\vec r)=\nabla\times\vec M(\vec r),\qquad \vec i'(\vec r)=\vec M(\vec r)\times\hat n .
$$

### 1.4.3　物质中的电磁场方程

加上介质的 $\rho'$、$\vec j'$ 的贡献：

![图 78](/posts/electrodynamics-note/fig_78.png)

$$
\rho'=-\nabla\cdot\vec P,\qquad \vec j'=\nabla\times\vec M+\frac{\partial\vec P}{\partial t}
$$

令

$$
\vec D=\varepsilon_0\vec E+\vec P,\qquad \vec H=\frac{1}{\mu_0}\vec B-\vec M ,
$$

则

> **【介质中的 Maxwell 方程组】**
> 
> $$\nabla\cdot\vec D=\rho_f,\qquad \nabla\times\vec E=-\frac{\partial\vec B}{\partial t},\qquad \nabla\times\vec H=\vec j_c+\frac{\partial\vec D}{\partial t},\qquad \nabla\cdot\vec B=0$$
>

12 分量，方程不够。

**电介质**：实验给出

$$
\vec P=\chi_e\varepsilon_0\vec E,\qquad \vec D=\varepsilon_0(1+\chi_e)\vec E=\varepsilon_0\varepsilon_r\vec E=\varepsilon\vec E .
$$

线性 / 非线性。

**导体**：

$$
J=\frac{\Delta\varphi}{R},\qquad R=\lambda\frac{l}{S},\qquad \vec j=\frac{J}{S}=\gamma\vec E
$$

$\vec E$ 为导致电流的电场；也有磁驱动电流。

**磁介质**：

$$
\vec M=\chi_m\vec H,\qquad \vec B=\mu_0(1+\chi_m)\vec H=\mu_0\mu_r\vec H=\mu\vec H .
$$

也有电驱动磁化、磁驱动极化。

**折射率**：$n(\omega)=\sqrt{\varepsilon(\omega)\mu(\omega)}$。

## 1.5　电磁场的边值关系

积分方程在边界的特殊形式。

![图 3](/posts/electrodynamics-note/fig_3.png)

![图 79](/posts/electrodynamics-note/fig_79.png)

## 1.6　电磁相互作用能量动量转化与守恒

### 1.6.1　场和电荷系统能量转化与守恒定律一般形式

- 场的能量密度 $w(\vec r,t)$；

- 动量密度 $\vec g(\vec r,t)$；

- 能流密度 $\vec S(\vec r,t)$；

- 动量流密度 $\overleftrightarrow{\mathcal T}(\vec r,t)$，二阶张量：$d\vec S\cdot\overleftrightarrow{\mathcal T}=\vec g$

**能量转化 & 守恒定律**：

$$
-\oint_V d\vec\sigma\cdot\vec S=\int_V dV\,\vec f\cdot\vec v+\frac{d}{dt}\int_V dV\,w
$$

$\vec f$ 为 Lorentz 力，$\vec f\cdot\vec v$ 为电磁力做功。

$$
-\nabla\cdot\vec S=\vec f\cdot\vec v+\frac{\partial w}{\partial t}
$$

左：对内能流；右第一项：转化为机械能；右第二项：转化为电磁能。

**动量**：

$$
-\oint_V d\vec\sigma\cdot\overleftrightarrow{\mathcal T}=\int_V dV\,\vec f+\frac{d}{dt}\int_V dV\,\vec g,\qquad -\nabla\cdot\overleftrightarrow{\mathcal T}=\vec f+\frac{\partial\vec g}{\partial t}
$$

### 1.6.2　从 Maxwell 方程推导能量守恒

$$
\vec f\cdot\vec v=(\rho_f\vec E+\rho_f\vec v\times\vec B)\cdot\vec v=\rho_f\vec v\cdot\vec E=\vec j_c\cdot\vec E
$$

将其化为散度项，有 $\nabla\cdot(\cdots)+\dfrac{\partial}{\partial t}(\cdots)=0$，进而可得 $\vec S$、$w$ 表达式。

![图 80](/posts/electrodynamics-note/fig_80.png)

则

$$
\vec S=\vec E\times\vec H,\qquad \frac{\partial w}{\partial t}=\vec E\cdot\frac{\partial\vec D}{\partial t}+\vec H\cdot\frac{\partial\vec B}{\partial t} .
$$

对线性介质

$$
\frac{\partial w}{\partial t}=\varepsilon\vec E\cdot\frac{\partial\vec E}{\partial t}+\frac1\mu\vec B\cdot\frac{\partial\vec B}{\partial t}=\frac{\partial}{\partial t}\Big(\frac12(\vec E\cdot\vec D+\vec H\cdot\vec B)\Big) ,
$$

此时

> **【能量密度与能流密度】**
> 
> $$w=\frac12(\vec E\cdot\vec D+\vec H\cdot\vec B)\quad(\text{场有能量}),\qquad \vec S=\vec E\times\vec H$$
>

真空中的 & 介质中的：

![图 81](/posts/electrodynamics-note/fig_81.png)

**若考虑束缚电荷受力**：

![图 82](/posts/electrodynamics-note/fig_82.png)

分别推导可得

$$
\vec f\cdot\vec v=-\nabla\cdot\vec S-\frac{\partial w}{\partial t},\qquad \vec f_{\text{束}}\cdot\vec v=\nabla\cdot\vec S_{\text{束}}+\frac{\partial w_{\text{束}}}{\partial t}
$$

对束缚电荷做功 = 净介质储存能。从而

$$
\vec f_{\text{全}}\cdot\vec v=-\nabla\cdot\vec S_0-\frac{\partial w_0}{\partial t} .
$$

### 1.6.3　从 Maxwell 方程推导动量守恒

全用 $\vec E$、$\vec B$、$\vec D$、$\vec H$ 表示：

![图 83](/posts/electrodynamics-note/fig_83.png)

凑项：$(\nabla\cdot\vec B)=0$，$\vec E\times\dfrac{\partial\vec B}{\partial t}+\vec E\times(\nabla\times\vec E)=0$。

![图 84](/posts/electrodynamics-note/fig_84.png)

对比 $\vec f=-\nabla\cdot\overleftrightarrow{\mathcal T}-\dfrac{\partial\vec g}{\partial t}$，得

> **【动量流密度与动量密度】**
> 
> $$\overleftrightarrow{\mathcal T}=-\varepsilon_0\vec E\vec E+\frac12\varepsilon_0E^2\overleftrightarrow{I}-\frac{\vec B\vec B}{\mu_0}+\frac1{2\mu_0}B^2\overleftrightarrow{I},\qquad \vec g=\varepsilon_0\vec E\times\vec B$$
>

两带电体之间动量一般不守恒（要考虑场的动量）。

### 1.6.3　电磁能量守恒

**导线中的电流**：

![图 4](/posts/electrodynamics-note/fig_4.png)

$$
\vec E=E_t\hat n_z+E_n\hat n_r,\qquad \varepsilon_0E_n=\sigma
$$

$E_n\hat n_r$ 来自导体表面净电荷；$E_t$ 为导体内 $z$ 方向电场。

$$
\vec H=\frac{J}{2\pi a}\hat n_\phi
$$

$$
\vec S=\vec E\times\vec H=\frac{J}{2\pi a}(-E_t\hat n_r+E_n\hat n_z)=\frac{J}{2\pi a}\Big(-E_t\hat n_r+\frac{\sigma}{\varepsilon_0}\hat n_z\Big)
$$

![图 5](/posts/electrodynamics-note/fig_5.png)

沿 $z$ 方向能流无法进出导体；沿 $r$ 方向进入导体的由 $\dfrac{JE_t}{2\pi a}$ 确定，即欧姆热。

对电池：从侧面向外有能流。

**故认为能量是由电子动能传输是错误的。**

### 1.6.4　张量力　辐射压力

选取体积为 $V$ 的区域：

$$
-\oint_V d\vec\sigma\cdot\overleftrightarrow{\mathcal T}=\int_V dV\,\vec f+\frac{d}{dt}\int_V dV\,\vec g,\qquad \int_V dV\,\vec f=\frac{d\vec P_m}{dt}\ (\text{机械动量}),\quad \int_V dV\,\vec g=\vec P_e\ (\text{电磁动量})
$$

则

$$
\frac{d}{dt}\big[\vec P_m+\vec P_e\big]=-\oint_V d\vec\sigma\cdot\overleftrightarrow{\mathcal T}
$$

（表面受力的求和）

$-\overleftrightarrow{\mathcal T}$ 代表 $V$ 单位表面受外部的力：

$$
\vec f_{\text{表面}}=-\hat n\cdot\overleftrightarrow{\mathcal T}=\varepsilon_0\Big(\hat n\cdot\vec E\vec E-\frac12E^2\hat n\Big)+\frac1{\mu_0}\Big(\hat n\cdot\vec B\vec B-\frac12B^2\hat n\Big)
$$

在 $\vec E$、$\hat n$ 共同平面内看：

![图 6](/posts/electrodynamics-note/fig_6.png)

![图 85](/posts/electrodynamics-note/fig_85.png)

$$
\vec f_E=\frac12\varepsilon_0E^2(\hat n\cos2\theta_E+\vec e_E\sin2\theta_E),\qquad \vec f_B=\frac1{2\mu_0}B^2(\hat n\cos2\theta_B+\vec e_B\sin2\theta_B)
$$

**Faraday**：电力线、磁力线的橡皮筋张力方向。

考查“流管”：

![图 7](/posts/electrodynamics-note/fig_7.png)

电磁场出现在物质表面，若 $\theta$ 不定：

$$
\overline{\cos2\theta}=\frac{\int d\Omega\,\cos2\theta}{\int d\Omega}=-\frac13,\qquad \overline{\sin2\theta}=0
$$

从而

$$
\overline{\vec f}=-\frac{\hat n}{3}\Big(\frac12\varepsilon_0E^2+\frac1{2\mu_0}B^2\Big)=-\frac{\hat n}{3}\,w\qquad\text{压力}
$$

Sun：辐射压与引力平衡。

### 1.6.5　角动量守恒　磁单极　电荷量子化

$$
\vec L_{\text{场}}=\int dV\,\vec r\times\vec g=\mu_0\varepsilon_0\int dV\,\vec r\times(\vec E\times\vec H)
$$

令 $\vec r$、$\vec r'$ 处有电荷、磁荷，$\hat n\equiv\dfrac{\vec r}{r}$，$\hat n'\equiv\dfrac{\vec r'}{r'}$。

对磁荷 $\displaystyle\vec H=\frac{g}{4\pi\mu_0}\frac{\vec r}{r^3}=\frac{g}{4\pi\mu_0}\frac{\hat n}{r^2}$； 对电荷 $\displaystyle\vec E=\frac{e}{4\pi\varepsilon_0}\frac{\hat n'}{r'^2}$。

体系角动量

![图 86](/posts/electrodynamics-note/fig_86.png)

其中边界 $\to\infty$ 时第一项 $\sim\int d\Omega\,\hat n=0$；第二项 $\sim\int dV\,\dfrac{e}{\varepsilon_0}\delta(\vec r-\vec R)\hat n$，$\vec R=\vec r'-\vec r$。（量子化？）

$$
\vec F=e\vec v\times\vec B=e\Big(\frac{d\vec R}{dt}\Big)\times\mu_0\vec H=\frac{eg}{4\pi}\frac{(d\vec R/dt)\times\vec R}{R^3}
$$

![图 87](/posts/electrodynamics-note/fig_87.png)

从而 $\Delta(\vec L_{\text{机械}}+\vec L_{\text{场}})=0$：**角动量守恒**。

---

## Part.2　狭义相对论

期末考开始力，现在学还来得及吗？

## Chap. 5　狭义相对论

### 5.1　基础

**5.1.1　原因**

SR 出于电动力学，需电磁波传播知识。

**5.1.2　相对性原理**

不同惯性系物理规律相同：速度相对，加速度绝对。

伽利略、Newton：力学定律在所有惯性系成立。

Q：Maxwell Eq. 在何系成立？原有相对性原理对 Maxwell Eq. 不成立，假想“以太”。

**5.1.3　实验基础**

- 测量以太速率：麦克尔孙-莫雷实验 $\to$ 无以太；

- 双星实验：否认光速与光源有关。

### 5.2　相对论基本原理　Lorentz 变换

**5.2.1　基本原理**

> **【狭义相对论基本原理】**
>
> **相对性原理**：所有惯性系均等价。
>
> **光速不变原理**：真空中电磁波传播速度为 $c$。

光速不变原理 $\Downarrow$ 用来定义时间 $t$；单向光速无法检验；无超光速物质存在。

**5.2.2　伽利略变换**

假设：

1.  时空均匀 $\longrightarrow$ $\begin{cases}x'=\alpha x+\beta t\\ t'=\gamma x+\delta t\end{cases}$

2.  运动的相对性：

    - 从 $S$ 看 $S'$ 有速度 $V$：$dx'=0$，$\dfrac{dx}{dt}=-\dfrac{\beta}{\alpha}=V$；

    - 从 $S'$ 看 $S$ 有速度 $-V$：$dx=0$，$\dfrac{dx'}{dt'}=\dfrac{\beta}{\delta}=-V$；

    从而 $x'=\alpha(x-Vt)$，$t'=\gamma x+\alpha t$。

3.  时间绝对：$t=t'$ $\to$ $\delta=1$，$x'=x-Vt$，$t'=t$。

**5.2.3　Lorentz 变换**

时空均匀 & 运动相对性假设不变：

$$
x'=\alpha(x-Vt),\qquad t'=\gamma x+\alpha t .
$$

将绝对时间改为：$t=t'=0$，原点发出球面电磁波，

$$
\begin{cases} x^2+y^2+z^2-c^2t^2=0\\ x'^2+y'^2+z'^2-c^2t'^2=0\end{cases}\quad\text{（所有光波到达事件满足）} \qquad\text{代入}\quad \begin{cases}x'=\alpha(x-Vt)\\ t'=\gamma x+\alpha t\end{cases}
$$

得

$$
\begin{cases} x^2+y^2+z^2-c^2t^2=0\\ \alpha^2(x-Vt)^2+y^2+z^2-c^2(\gamma x+\alpha t)^2=0\end{cases}
$$

从而

$$
(\alpha^2-1-c^2\gamma^2)x^2-2\alpha^2Vxt-(\alpha^2-1)c^2t^2-2c^2\alpha\gamma xt+\alpha^2V^2t^2=0
$$

从而

![图 88](/posts/electrodynamics-note/fig_88.png)

从而得到

> **【Lorentz 变换】**
> 
> $$x'=\frac{x-Vt}{\sqrt{1-V^2/c^2}},\qquad t'=\frac{t-\frac{V}{c^2}x}{\sqrt{1-V^2/c^2}}$$
>

推广：

![图 89](/posts/electrodynamics-note/fig_89.png)

进一步

$$
\begin{cases} \vec r'=\vec r-\vec Vt+\Big(\dfrac{1}{\sqrt{1-V^2/c^2}}-1\Big)(\vec r-\vec Vt)\cdot\dfrac{\vec V\vec V}{VV}\\[12pt] t'=\dfrac{t-\frac{\vec r\cdot\vec V}{c^2}}{\sqrt{1-V^2/c^2}} \end{cases}
$$

**考查速度变换**：$\vec u=\dfrac{d\vec r}{dt}$，

![图 90](/posts/electrodynamics-note/fig_90.png)

进而

> **【相对论速度合成关系】**
> 
> $$\vec u'=\frac{1}{1-\frac{\vec V\cdot\vec u}{c^2}}\Big(\sqrt{1-\frac{V^2}{c^2}}\,(\vec u-\vec V)+\Big(1-\sqrt{1-\frac{V^2}{c^2}}\Big)(\vec u-\vec V)\cdot\frac{\vec V\vec V}{VV}\Big)$$
>

### 5.3　相对论时空理论

**同时性　运动时钟 & 尺子**

同时的相对性：

$$
\Delta t'=\frac{\Delta t-\frac{V}{c^2}\Delta x}{\sqrt{1-V^2/c^2}}
$$

- $\Delta x'\to0$：$\Delta t=\dfrac{\Delta t'}{\sqrt{1-V^2/c^2}}$，动钟变慢；

- $\Delta t\to0$：$\Delta x'=\dfrac{\Delta x}{\sqrt{1-V^2/c^2}}$，动尺变短。仅涉及运动学。

**关于时间的评注**

- Newton：绝对时间，自身均匀地流逝；

- Lorentz：“纯形式表达”的新的局域时间；

- Poincaré：将局域时间解释为相对以太的运动系中静钟读数；

- Einstein：无绝对时间，局域时间就是惯性系的物理时间。

**间隔不变性**（寻找与参考系无关的绝对标准）：

> **【间隔】**
> 
> $$\Delta s^2\equiv c^2(t_1-t_2)^2-(x_1-x_2)^2-(y_1-y_2)^2-(z_1-z_2)^2\qquad\text{Lorentz 变换下不变}$$
>

对无穷小间隔（$\vec v=d\vec r/dt$）

$$
ds^2=c^2dt^2-d\vec r\cdot d\vec r=c^2dt^2\Big(1-\frac{v^2}{c^2}\Big)=c^2d\tau^2=-dl_0^2 .
$$

- 对 $ds^2>0$：$d\tau\equiv\frac1c\sqrt{ds^2}$ 是钟的固有时，由间隔引出的具有时间量纲的不变量；

- 对 $ds^2<0$：$dl_0\equiv\sqrt{-ds^2}$ 是尺的固有长度，由间隔引出的具有长度量纲的不变量。

**2 事件关系分类**：$\Delta s^2>0$ 类时；$\Delta s^2<0$ 类空；$\Delta s^2=0$ 类光。

**类时间隔**

- 信号速度 $v=\sqrt{\dfrac{\Delta x^2}{\Delta t^2}+\dfrac{\Delta y^2}{\Delta t^2}+\dfrac{\Delta z^2}{\Delta t^2}}$，$0<\Delta s^2=(c^2-v^2)\Delta t^2$，故 $v< c$。 则两事件可用光信号建立联系，因为建立联系所需信号速度 $< c$。

- 时间次序：

$$
\Delta t'=\frac{\Delta t-\frac{V}{c^2}\Delta x}{\sqrt{1-\frac{V^2}{c^2}}}=\frac{\Delta t}{\sqrt{1-\frac{V^2}{c^2}}}\Big[1-\frac{Vv}{c^2}\Big]
$$

由于 $v< c$，故 $\Delta t'$ 与 $\Delta t$ 同号：事件次序不变。

- 空间次序：$\Delta y=\Delta z=0$，

$$
\Delta x'=\frac{\Delta x-V\Delta t}{\sqrt{1-V^2/c^2}}=\Delta x\,\frac{1-\frac{V}{v}}{\sqrt{1-\frac{V^2}{c^2}}}
$$

空间次序不确定，且存在一个系使两事件同地发生。

**类空间隔**

- 信号速度 $v>c$；

- 时间次序：$\Delta t'$ 与 $\Delta t$ 符号不定，且存在一个系同时发生；

- 空间次序：$\Delta x'$ 与 $\Delta x$ 同号。

**类光间隔**

- 信号速度 $v=c$；

- 时间次序：$\Delta t'$ 与 $\Delta t$ 同号，$V\to c$ 时 $\Delta t'\to0$；

- 空间次序：$\Delta x'$ 与 $\Delta x$ 同号，$V\to c$ 时 $\Delta x'\to0$。

经典力学取 $c\to\infty$，此时只有类时事件。

以 $(x,y,z,t)$ 为坐标，$\Delta s^2$ 不变 $\longrightarrow$ **Minkowski 空间**（Minkowski space）。

![图 8](/posts/electrodynamics-note/fig_8.png)

### 5.4　相对论理论的协变性

**四维时空坐标变换**

一般 Lorentz 变换有 6 个独立自由度：三个相对运动，三个坐标轴相对转动。

$$
x'_\mu=a_{\mu\nu}x_\nu
$$

由于间隔不变

$$
x'_\mu x'_\mu=a_{\mu\nu}x_\nu a_{\mu\lambda}x_\lambda=a_{\mu\nu}a_{\mu\lambda}x_\nu x_\lambda=x_\nu x_\nu ,
$$

则 $a_{\mu\nu}a_{\mu\lambda}=\delta_{\nu\lambda}$，给出 10 个约束方程；$16-10=6$ $\to$ $a_{\mu\nu}$ 自由度。

还可推出反变换：

$$
x_\mu=\delta_{\mu\nu}x_\nu=a_{\lambda\mu}a_{\lambda\nu}x_\nu=a_{\lambda\mu}x'_\lambda .
$$

$$
X'=AX,\quad X=A^{\mathrm T}X';\qquad A^{\mathrm T}A=I,\quad AA^{\mathrm T}=I\ \longrightarrow\ \det I=1=(\det A)^2
$$

$\Downarrow\quad\det A=1$：纯转动；$\det A=-1$：空间反射 or 时间反演。

**时空平直性：为什么 Lorentz 变换线性**

任取以相对速度 $\vec V$ 运动的惯性系 $S$、$S'$，$\vec V$ 取为 $x$ 方向，令 $t=t'=0$ 时两系重合：

$$
x'=f_x(x,t),\qquad y'=y,\qquad z'=z,\qquad t'=f_t(x,t) .
$$

考虑 $S$ 中沿 $x$、$t$ 的平移 $x\to x+x_0$，$t\to t+t_0$。 若时空均匀，$S'$ 系中也应看到相应平移 $x'\to x'+x_0'$，$t'\to t'+t_0'$，则

$$
f_x(x,t)+x_0'=f_x(x+x_0,t+t_0),\qquad f_t(x,t)+t_0'=f_t(x+x_0,t+t_0) .
$$

$\to$ 令 $x=0$，$t=0$：

$$
f_x(0,0)+x_0'=f_x(x_0,t_0),\qquad f_t(0,0)+t_0'=f_t(x_0,t_0) .
$$

（两式相减）消去 $x_0'$、$t_0'$：

$$
\begin{aligned} f_x(x,t)-f_x(0,0)+f_x(x_0,t_0)&=f_x(x+x_0,t+t_0)\\ f_t(x,t)-f_t(0,0)+f_t(x_0,t_0)&=f_t(x+x_0,t+t_0) \end{aligned}
$$

令 $g_x(x,t)\equiv f_x(x,t)-f_x(0,0)$，$g_t(x,t)\equiv f_t(x,t)-f_t(0,0)$，则

$$
\begin{aligned} g_x(x+x_0,t+t_0)&=f_x(x+x_0,t+t_0)-f_x(0,0)=g_x(x,t)+g_x(x_0,t_0)\\ g_t(x+x_0,t+t_0)&=f_t(x+x_0,t+t_0)-f_t(0,0)=g_t(x,t)+g_t(x_0,t_0) \end{aligned}
$$

则证明线性。$f_x(0,0)$、$f_t(0,0)$ 由 $t=t'=0$ 时坐标系重合的条件去除。

- 线性 $x_\mu'=a_{\mu\nu}x_\nu$：**Lorentz 群**；

- 更一般的变换 $x_\mu'=a_{\mu\nu}x_\nu+b_\mu$：**Poincaré 群**。

实验上仅要求惯性定律成立：**惯性运动群**

$$
x_\mu'=\frac{a_{\mu\nu}x_\nu+b_\mu}{c_\lambda x_\lambda+d},\qquad \left|\begin{array}{c|c} a_{\mu\nu} & b_\mu\\ \hline c_\lambda & d\end{array}\right|\neq0 ,
$$

此时时空不再均匀。

**相对性原理的数学表达**

3+1 维张量方程：

- 0 阶张量：标量，变换后不变量，$\varphi'=\varphi$；

- 1 阶：$A_\mu'=a_{\mu\nu}A_\nu$，坐标变换的推广；

- 2 阶：$B_{\mu\nu}'=a_{\mu\mu'}a_{\nu\nu'}B_{\mu'\nu'}$；

- $\vdots$

- $n$ 阶：$T'_{\mu_1\cdots\mu_n}=a_{\mu_1\mu_1'}\cdots a_{\mu_n\mu_n'}T_{\mu_1'\cdots\mu_n'}$。

张量等式在各惯性系中均相同：新坐标系中方程式形式上与旧坐标系形式一样 $\longrightarrow$ 相对性原理。

利用张量，可写出满足相对性原理的物理规律方程 $\longrightarrow$ 物理规律的协变表达。

Q：运算法则、张量系、物理规律如何用张量表达？

**张量运算**

- $n$ 阶 $\pm$ $n$ 阶仍为 $n$ 阶；

- $m$ 阶 $\times$ $n$ 阶 $=$ $(m+n)$ 阶：张量积；

- 缩并：$m$ 阶 $\to$ $m-2$ 阶。

**张量例子**

- $c$、$\tau$、电荷、静质量 $\longrightarrow$ Lorentz 标量；

- 四维体积元 $d^4x'=|\det A|\,d^4x=d^4x$；

- 4-速度 $u_\mu=\dfrac{dx_\mu}{d\tau}$：$dx_\mu$ 为四矢量，$d\tau$ 不变量；

- **协变微商** $\partial/\partial x_\mu$：一阶张量， $\dfrac{\partial}{\partial x_\mu'}=\dfrac{\partial x_\nu}{\partial x_\mu'}\dfrac{\partial}{\partial x_\nu}=a_{\mu\nu}\dfrac{\partial}{\partial x_\nu}$；

- **d’Alembert 算符**（d’Alembertian） $\Box\equiv\partial_\mu\partial_\mu=\nabla^2-\dfrac{1}{c^2}\dfrac{\partial^2}{\partial t^2}$，为 0 阶张量。

### 相对论力学

最小作用量原理：

$$
S=\int_a^b dt\,L(q,\dot q)
$$

实际路径

$$
0=\delta S\ \longrightarrow\ -\frac{\partial L}{\partial q}+\frac{d}{dt}\frac{\partial L}{\partial\dot q}=0
$$

$$
p=\frac{\partial L}{\partial\dot q},\qquad H=p\dot q-L
$$

$$
\frac{dp}{dt}=\frac{\partial L}{\partial q},\qquad \frac{dH}{dt}=\frac{dp}{dt}\dot q+p\frac{d\dot q}{dt}-\frac{\partial L}{\partial q}\frac{dq}{dt}-\frac{\partial L}{\partial\dot q}\frac{d\dot q}{dt}
$$

**点粒子力学：自由质点**

$$
S=-m_0c\int_a^b ds,\qquad ds=c\sqrt{1-v^2/c^2}\,dt\ \longrightarrow\ S=-m_0c^2\int_a^b dt\,\sqrt{1-v^2/c^2}
$$

$$
L=-m_0c^2\sqrt{1-v^2/c^2}\ \xrightarrow{\ c\to\infty\ }\ -m_0c^2+\frac12m_0v^2
$$

$$
p_i=\frac{\partial L}{\partial v_i}=\frac{m_0v_i}{\sqrt{1-v^2/c^2}},\qquad \vec p=\frac{m_0\vec v}{\sqrt{1-v^2/c^2}}=m_0\vec u=m\vec v,\qquad m=\frac{m_0}{\sqrt{1-v^2/c^2}}
$$

$$
H=\vec p\cdot\vec v-L=\frac{m_0v^2}{\sqrt{1-v^2/c^2}}+m_0c^2\sqrt{1-v^2/c^2}=\frac{m_0c^2}{\sqrt{1-v^2/c^2}}=mc^2
$$

对 free particle：$\dfrac{dp_i}{dt}=0$，$\dfrac{d\vec p}{dt}=0$，$\dfrac{dH}{dt}=0$。

> **【4-速度与 4-动量】**
> 
> $$u^\mu=\frac{dx^\mu}{d\tau}=\frac{1}{\sqrt{1-v^2/c^2}}\frac{dx^\mu}{dt}=\frac{(\vec v,ic)}{\sqrt{1-v^2/c^2}},\qquad \vec p=m_0\vec u=m\vec v,\qquad p^\mu\equiv m_0u^\mu=\Big(\vec p,\frac{iH}{c}\Big)$$
>

**带电点粒子及电荷分布在外电磁场中**：$\big(\vec A,\frac ic\phi\big)$ 为 4-矢量。

在 free particle 上加电荷与 EM 场的作用项：

$$
S=-m_0c\int_a^b ds+e\int_a^b dx_\mu A_\mu
$$

这样有规范不变性：$A_\mu\to A_\mu'=A_\mu+\partial_\mu\chi$（规范），这样相当于 $L\to L'+\dfrac{d\Phi}{dt}$。

$$
S=\int_a^b\big(-m_0c\,ds+e\vec A\cdot d\vec r-e\phi\,dt\big)
$$

其中 $e\vec v\cdot\vec A-e\phi$：Lagrangian 对带电粒子的附加项。对应的 Lagrangian

$$
L=-m_0c^2\sqrt{1-v^2/c^2}+e\vec v\cdot\vec A-e\phi ,
$$

$$
\vec p=\vec p_m+e\vec A\quad(\text{正则动量}=\text{机械动量}+e\vec A),\qquad H=\frac{m_0c^2}{\sqrt{1-v^2/c^2}}+e\phi .
$$

利用

$$
\nabla(\vec a\cdot\vec b)=\vec a\cdot\nabla\vec b+\vec b\cdot\nabla\vec a+\vec b\times(\nabla\times\vec a)+\vec a\times(\nabla\times\vec b),
$$

$$
\sum_{i=1}^3\frac{\partial L}{\partial x_i}\vec e_i=\nabla L=e\nabla(\vec A\cdot\vec v)-e\nabla\phi=e\vec v\cdot\nabla\vec A+e\vec v\times(\nabla\times\vec A)-e\nabla\phi .
$$

由 $-\dfrac{\partial L}{\partial x_i}+\dfrac{d}{dt}\dfrac{\partial L}{\partial v_i}=0$，

$$
\frac{d}{dt}\Big(\frac{m_0\vec v}{\sqrt{1-v^2/c^2}}\Big)=\frac{d\vec p_{\text{正则}}}{dt}-e\frac{d\vec A}{dt}=\nabla L-e\frac{d\vec A}{dt} .
$$

由上面求出的 $\nabla L$：

![图 91](/posts/electrodynamics-note/fig_91.png)

由 $\vec E=-\nabla\phi-\dfrac{\partial\vec A}{\partial t}$，$\vec B=\nabla\times\vec A$。

由于 $\big(\vec A,\frac ic\phi\big)$ 为 4-矢量，则可得 $\vec E$、$\vec B$ 的变换公式：

> **【$\vec E$、$\vec B$ 的变换公式】**
> 
> $$\begin{aligned} E_x'&=E_x, & E_y'&=\frac{E_y-vB_z}{\sqrt{1-v^2/c^2}}, & E_z'&=\frac{E_z+vB_y}{\sqrt{1-v^2/c^2}},\\ B_x'&=B_x, & B_y'&=\frac{B_y+\frac{v}{c^2}E_z}{\sqrt{1-v^2/c^2}}, & B_z'&=\frac{B_z-\frac{v}{c^2}E_y}{\sqrt{1-v^2/c^2}} . \end{aligned}$$
>

**点电荷及其流动** $\longrightarrow$ 推广至连续电荷分布及其流动的特例：

$$
\rho(\vec r,\vec r')=e\,\delta(\vec r-\vec r'),\qquad \vec j(\vec r,\vec r')=\rho(\vec r,\vec r')\,\vec v
$$

$$
e\,\delta(\vec r-\vec r')\,d\tau\,dx_\mu=\rho\,d\tau\,dx_\mu=\rho\frac{dx_\mu}{dt}dt\,d\tau=j_\mu\,dt\,d\tau
$$

$$
j_\mu\equiv\rho\frac{dx_\mu}{dt}=(\vec j,ic\rho)\qquad\overset{\text{对比}}{\Longleftrightarrow}\qquad x_\mu=(\vec r,ict)
$$

$$
\frac{\partial\rho}{\partial t}+\nabla\cdot\vec j=0\iff\partial_\mu j_\mu=0\qquad\Big(\frac{\partial j_4}{\partial x_4}+\frac{\partial j_i}{\partial x_i}=0\Big)
$$

$\partial_\mu j_\mu$ 为标量，在 Lorentz 变换下不变。

### 相对论力学的协变表达

$$
P_\mu=p_\mu+eA_\mu\quad(\text{正则}=\text{机械}+eA_\mu),\qquad p_\mu\equiv m_0u_\mu,\qquad u_\mu=\Big(\frac{\vec v}{\sqrt{1-v^2/c^2}},\frac{ic}{\sqrt{1-v^2/c^2}}\Big)
$$

构造张量：

> **【电磁场张量】**
> 
> $$F_{\mu\nu}\equiv\partial_\mu A_\nu-\partial_\nu A_\mu= \begin{pmatrix} 0 & B_3 & -B_2 & -\frac ic E_1\\ -B_3 & 0 & B_1 & -\frac ic E_2\\ B_2 & -B_1 & 0 & -\frac ic E_3\\ \frac ic E_1 & \frac ic E_2 & \frac ic E_3 & 0 \end{pmatrix}$$
>

$\longrightarrow$ Lorentz 变换：

$$
F_{\mu\nu}'=a_{\mu\lambda}a_{\nu\lambda'}F_{\lambda\lambda'},\qquad F'=AFA^{\mathrm T}=a_{\mu\lambda}F_{\lambda\lambda'}(a^{\mathrm T})_{\lambda'\nu} .
$$

即 2 阶张量变换。

**$F_{\mu\nu}$ 与场 $\vec E$、$\vec B$ 的关系**：

$$
\begin{cases}F_{ij}=\varepsilon_{ijk}B_k\\ F_{4i}=-F_{i4}=\frac ic E_i\end{cases}\iff \begin{cases}B_i=\frac12\varepsilon_{ijk}F_{jk}\\ E_i=-ic\,F_{4i}\end{cases}
$$

**4 维力**：

$$
f_\mu\equiv F_{\mu\nu}j_\nu=\Big(\rho\vec E+\vec j\times\vec B,\ \frac ic\,\vec j\cdot\vec E\Big)
$$

![图 92](/posts/electrodynamics-note/fig_92.png)

$\vec j\cdot\vec E\,(=\sigma E^2)$ = 功率。

$$
f_\mu\equiv F_{\mu\nu}j_\nu=\Big(\rho\vec E+\vec j\times\vec B,\ \frac ic\,\vec j\cdot\vec E\Big)
$$

**对点电荷**：

![图 93](/posts/electrodynamics-note/fig_93.png)

从而 $j_\mu$ 为 4-矢量。

$$
\underbrace{\frac{dp_\mu}{d\tau}=K_\mu}_{\text{Newton 方程}}\ \Longrightarrow\ K_\mu=\Big(\vec K,\frac ic\vec K\cdot\vec v\Big)=eF_{\mu\nu}u_\nu\qquad(K_\mu:\ \text{4-力})
$$

4-Lorentz 力密度（能量-动量变化率）：

$$
f_\mu=\int d\tau\,\delta^{(4)}(\vec x-\vec x')\,K_\mu =\Big(\frac{e}{\sqrt{1-v^2/c^2}}(\vec E+\vec v\times\vec B),\ \frac{\frac{ie}{c}\vec E\cdot\vec v}{\sqrt{1-v^2/c^2}}\Big)
$$

用 4-力矢量 $K_\mu$ 与点电荷过渡。

或

$$
\vec F=\vec K\sqrt{1-\frac{v^2}{c^2}},\qquad \vec F=\frac{d\vec p}{dt},\qquad \vec F\cdot\vec v=\frac{dH}{dt} \quad\Longrightarrow\quad \vec F'=\frac{d\vec p'}{dt'},\qquad \vec F'\cdot\vec v'=\frac{dH'}{dt'} .
$$

**从作用量出发，协变推导**：

$$
S=-m_0c\int_a^b\sqrt{-dx_\mu dx_\mu}+e\int_a^b dx_\mu A_\mu
$$

![图 94](/posts/electrodynamics-note/fig_94.png)

$\delta x_\mu$ 独立 $\longrightarrow$ $-m_0\dfrac{du_\mu}{d\tau}+eu_\nu F_{\mu\nu}=0$，即

> **【协变运动方程】**
> 
> $$\frac{dp_\mu}{d\tau}=eF_{\mu\nu}u_\nu$$
>

### 相对论电动力学

为描述电磁场运动，应在作用量中加一项纯反映电磁场的项，满足规范不变原理。 只可能是这样的项：

![图 95](/posts/electrodynamics-note/fig_95.png)

后者破坏空间反演，且为 4 散度的全微分项。

**给定电荷、电流，考查外电磁场**：

$$
S=\int dt\,d\tau\Big[-\frac1{4\mu_0}F_{\mu\nu}F_{\mu\nu}+j_\mu A_\mu\Big]\qquad(j_\mu:\ \text{电流 \& 电荷})
$$

![图 96](/posts/electrodynamics-note/fig_96.png)

全微分 $\to$ 令边界为 0。与 $\delta S=0$ 等价：

$$
\partial_\mu F_{\mu\nu}=-\mu_0j_\nu ;
$$

由 $F_{\mu\nu}=\partial_\mu A_\nu-\partial_\nu A_\mu$ 自动得出：

$$
\partial_\mu F_{\nu\lambda}+\partial_\nu F_{\lambda\mu}+\partial_\lambda F_{\mu\nu}=0 .
$$

![图 97](/posts/electrodynamics-note/fig_97.png)

由 $\delta S=0$ 推出的 $\partial_\mu F_{\mu\nu}=-\mu_0j_\nu$ 与 $\nabla\times\vec B=\mu_0\vec j+\mu_0\varepsilon_0\dfrac{\partial\vec E}{\partial t}$、$\nabla\cdot\vec E=\rho/\varepsilon_0$ 等价。

![图 98](/posts/electrodynamics-note/fig_98.png)

则令

$$
S=\int dt\,d\tau\Big[\Big(-\frac1{4\mu_0}\Big)F_{\mu\nu}F_{\mu\nu}+j_\mu A_\mu\Big]
$$

取极值 $\delta S=0$，就有 Maxwell 方程组。

**矢量势 & Maxwell 方程组**

Maxwell 方程的来源？实验定律？Lagrangian？

$$
\delta S=0\ \Longrightarrow\ \partial_\mu F_{\mu\nu}=-\mu_0j_\nu,\qquad \partial_\mu F_{\nu\lambda}+\partial_\nu F_{\lambda\mu}+\partial_\lambda F_{\mu\nu}=0
$$

- **定义了矢量势 $A_\mu$** $\Longrightarrow$ 可定义场强 $F_{\mu\nu}\equiv\partial_\mu A_\nu-\partial_\nu A_\mu$  
  $\Longrightarrow$ 场强的结构使 $\partial_\mu F_{\nu\lambda}+\partial_\nu F_{\lambda\mu}+\partial_\lambda F_{\mu\nu}=0$ 自然成立， 还使 $\partial_\mu\partial_\nu F_{\mu\nu}=0$ 自然成立；

- （由于电荷守恒 $\iff\partial_\mu j_\mu=0$）$\Longrightarrow$ 可定义 $j_\nu=-\dfrac{1}{\mu_0}\partial_\mu F_{\mu\nu}$。

**极化强度 & 磁化强度**

$\vec E$、$\vec B$ 换系公式

![图 99](/posts/electrodynamics-note/fig_99.png)

即 $F_{\mu\nu}'=a_{\mu\mu'}a_{\nu\nu'}F_{\mu'\nu'}$。

介质中的 Maxwell 方程：

![图 100](/posts/electrodynamics-note/fig_100.png)

要保证 $\vec E$、$\vec B$、$\vec P$、$\vec M$ 换系后上式仍成立，有对应关系：令 $\vec E\Rightarrow\dfrac{\vec P}{\varepsilon_0}$，$\vec B\Rightarrow-\mu_0\vec M$， 则 $\Big(\dfrac{\vec P}{\varepsilon_0},-\mu_0\vec M\Big)$ 应满足 $(\vec E,\vec B)$ 的变换。从而来引入

$$
M_{\mu\nu}\equiv\begin{pmatrix} 0 & -M_3 & M_2 & -icP_1\\ M_3 & 0 & -M_1 & -icP_2\\ -M_2 & M_1 & 0 & -icP_3\\ icP_1 & icP_2 & icP_3 & 0 \end{pmatrix}
$$

从而 Maxwell 方程组为

> **【介质中 Maxwell 方程组的协变形式】**
> 
> $$\partial_\mu\big[F_{\mu\nu}+\mu_0M_{\mu\nu}\big]=-\mu_0j_\nu\quad(j_\nu:\ \text{自由电荷}),\qquad \partial_\mu F_{\nu\lambda}+\partial_\nu F_{\lambda\mu}+\partial_\lambda F_{\mu\nu}=0$$
>

### 能动量守恒（协变形式）

真空 Maxwell：

$$
\partial_\mu F_{\mu\nu}=-\mu_0j_\nu,\qquad \partial_\mu F_{\nu\lambda}+\partial_\nu F_{\lambda\mu}+\partial_\lambda F_{\mu\nu}=0 ;\qquad f_\mu\equiv F_{\mu\nu}j_\nu\quad(\text{4-Lorentz Force})
$$

![图 101](/posts/electrodynamics-note/fig_101.png)

用 $F_{\mu\nu}$ 反对称性质：

![图 102](/posts/electrodynamics-note/fig_102.png)

第二个等号利用了 $\partial_{(\mu}F_{\nu\lambda)}=0$。即

> **【能量-动量张量】**
> 
> $$f_\mu=-\partial_\nu T_{\mu\nu},\qquad T_{\mu\nu}\equiv\frac1{\mu_0}\Big(F_{\mu\nu'}F_{\nu\nu'}-\frac14\delta_{\mu\nu}F_{\mu'\nu'}F_{\mu'\nu'}\Big)=T_{\nu\mu}\quad(\text{对称张量})$$
>

其中 $F_{\mu'\nu'}F_{\mu'\nu'}=2\Big(B^2-\dfrac{E^2}{c^2}\Big)$，$F_{ij}=\varepsilon_{ijk}B_k$，$F_{4i}=-F_{i4}=\dfrac ic E_i$。从而

![图 103](/posts/electrodynamics-note/fig_103.png)

**Summary**：$T_{ij}=\mathcal T_{ij}$，$T_{i4}=T_{4i}=icg_i=\dfrac ic S_i$，$T_{44}=-W$。

$T_{\mu\nu}$ 为**无迹张量**：$T_{\mu\mu}=0$。

![图 104](/posts/electrodynamics-note/fig_104.png)

$$
\vec f\cdot\vec v=\rho\vec v\cdot\vec E=\vec j\cdot\vec E
$$

$$
T_{\mu\nu}=\left(\begin{array}{c|c}\overleftrightarrow{\mathcal T} & \frac ic\vec S=ic\vec g\\ \hline \frac ic\vec S=ic\vec g & -W\end{array}\right)\qquad\text{能量-动量张量}
$$

- 静态，三维各向同性 $\longrightarrow$ $T=\begin{pmatrix}p&&&\\&p&&\\&&p&\\&&&-\rho\end{pmatrix}$；

- 四维各向同性 $\longrightarrow$ $T=-E_{\text{真空}}\begin{pmatrix}1&&&\\&1&&\\&&1&\\&&&1\end{pmatrix}$。

相对论物质：$T_{\mu\nu}$ 无迹 $\to$ $p=\frac13\rho$；非相对论物质：$p=0$。

各向同性：$\vec S=c^2\vec g=0$，$\overleftrightarrow{\mathcal T}=p\overleftrightarrow I=-E_{\text{真空}}\overleftrightarrow I$，$W=\rho=E_{\text{真空}}$，$p=-E_{\text{真空}}$。

表面压力：

$$
\vec f_{\text{surface}}=-\hat n\cdot\overleftrightarrow{\mathcal T}=-\hat n\,p=\hat n\,E_{\text{真空}}
$$

真空能使宇宙膨胀。

### 能动量 Lorentz 变换

4-电磁能动量

$$
P_\mu(t)=\int_{\text{全空间}}d\vec r\,T_{4\mu}(\vec r,t)
$$

相当于 $T$ 的一列 $\longrightarrow$ 为 4-矢量？

![图 105](/posts/electrodynamics-note/fig_105.png)

即

$$
a_{4\lambda}a_{\mu\nu}\int_{\text{全空间}}d\vec r'\,T_{\lambda\nu}(\vec r,t)\overset{?}{=}a_{\mu\nu}\int_{\text{全空间}}d\vec r\,T_{4\nu}(\vec r,t) .
$$

若相等，则 $T$ 定义的能动量与 4 维能动量一致。

对在 $S$ 系中静止的一团相对距离维持固定的电荷系统的 4-能动量：$T_{4i}=T_{i4}=0$（无动量流）。从而

$$
P_\mu=\delta_{\mu4}\int d\vec r\,T_{44}(\vec r)\equiv im_0c\,\delta_{\mu4}\qquad(S\ \text{系})
$$

$S$ 系中，电荷系统静止。$P_\mu=(\vec p,iE/c)$：在静止系无磁场 $\to$ 无电磁动量，且不含 $t$。

自然由定义得出，仅考虑 $T_{44}$ & $T_{ij}$：

$$
P_\mu'(t')=a_{4\lambda}a_{\mu\nu}\int d\vec r'\,T_{\lambda\nu}(\vec r) =a_{44}a_{\mu4}\int d\vec r'\,T_{44}(\vec r')+a_{4i}a_{\mu j}\int d\vec r'\,T_{ij}(\vec r')\qquad(S'\ \text{系})
$$

$S'$ 系以 $v$ 相对 $S$ 运动，$\gamma=\dfrac{1}{\sqrt{1-v^2/c^2}}=a_{44}$；$\vec r=\vec r(\vec r',t')$：

![图 106](/posts/electrodynamics-note/fig_106.png)

第一项相当于 $a_{\mu\nu}P_\nu$，而此处原先 $P_\nu=im_0c\,\delta_{4\nu}$：此部分满足 4-动量的 Lorentz 变换；第二项：一般电荷系统不可能使这项为 0。

但这样的系统仅靠**电磁力**无法维持。 考虑此系统的外力 $\longrightarrow$ Poincaré 应力 $T^{\text{poincaré}}_{\mu\nu}$。 考虑到能动量的计算中

$$
\partial_\mu\big(T_{\mu\nu}+T^{\text{poincaré}}_{\mu\nu}\big)=0
$$

对体系每个时空点合力为 0。

> **【Laue Thm】**
> 
> $$\partial_\mu\tilde T_{\mu\nu}=0,\qquad \tilde T_{\mu\nu}\equiv T_{\mu\nu}+T^{\text{poincaré}}_{\mu\nu}$$
>

在 $S$ 系中 $T_{\mu\nu}$ 不显含时间，维持其稳定的 $T^{\text{poincaré}}_{\mu\nu}$ 也不显含时间 $\longrightarrow$ $\tilde T_{\mu\nu}$ 不显含时间 $\Rightarrow$ $\partial_4\tilde T_{\mu\nu}=0$ $\Rightarrow$ $\partial_k\tilde T_{k\nu}=0$。从而

![图 107](/posts/electrodynamics-note/fig_107.png)

（第二项由 $\partial_k\tilde T_{kj}=0$ 为 0；假设边界处为 0：$T_{kj}$ 衰减足够快。）从而

$$
P_\mu'(t')=a_{\mu4}\,im_0c+\frac1\gamma a_{4i}a_{\mu j}\underbrace{\int d\vec r\,\tilde T_{ij}(\vec r)}_{\to0} \quad\Longrightarrow\quad P_\mu'(t')=a_{\mu4}\,im_0c\quad\text{满足 4-矢量变换}
$$

$$
E=\frac{m_0c^2}{\sqrt{1-v^2/c^2}},\qquad \vec p=\frac{m_0\vec v}{\sqrt{1-v^2/c^2}},\qquad im_0c=\int_{\text{全空间}}d\vec r\,\tilde T_{44}(\vec r) .
$$

另类总能动量定义（Landau）：

$$
P_\mu(t)=\int dS_\nu\,T_{\nu\mu}(\vec r,t)
$$

### 磁单极 – 规范不变性 – Witten Effect

**Dirac 磁单极**

![图 9](/posts/electrodynamics-note/fig_9.png)

![图 108](/posts/electrodynamics-note/fig_108.png)

**若尾部曲率不同**：

![图 10](/posts/electrodynamics-note/fig_10.png)

则

$$
\vec A_{L'}(\vec r)-\vec A_L(\vec r)=\frac{g}{4\pi}\oint_{C=L'-L}d\vec l'\times\nabla'\frac{1}{|\vec r-\vec r'|}
$$

若认为弦上正负磁极严格相消，应与 path $L$ 无关。

![图 109](/posts/electrodynamics-note/fig_109.png)

$\Omega(\vec r)$ 为 $C$ 对 $\vec r$ 点的立体角。

从而

$$
\vec A_{L'}(\vec r)-\vec A_L(\vec r)=-\nabla\frac{g\,\Omega(\vec r)}{4\pi}\qquad\Big(\chi=-\frac{g\,\Omega}{4\pi}\ \text{的规范变换}\Big)
$$

$L$ 为 Dirac 弦，能否不要 Dirac 弦？

若无 Dirac 弦 $\to$ 无奇异性 $\to$ 可使用 Helmholtz Thm：

![图 110](/posts/electrodynamics-note/fig_110.png)

![图 111](/posts/electrodynamics-note/fig_111.png)

这里用了 $d\tau'\,\nabla'=dx\,dy\,dz\Big(\dfrac{\partial}{\partial x}\vec e_x+\cdots\Big)=dy\,dz\,\vec e_x+\cdots=d\vec S'$。

则决定 $\vec B$ 的横场 $\vec A_T=0$：**不可不保留 Dirac 弦**。

**电荷量子化**

$$
\Big(i\hbar\frac{\partial}{\partial t}+e\phi\Big)^2\Psi=\big[(-i\hbar\nabla+e\vec A)^2c^2+m_0^2c^4\big]\Psi
$$

作换 Dirac 弦变换：

$$
\vec A'(\vec r,t)\equiv\vec A(\vec r,t)-\nabla\frac{g\,\Omega(\vec r)}{4\pi},\qquad \phi'(\vec r,t)\equiv\phi(\vec r,t) .
$$

换 Dirac 弦变换即 Gauge Transformation，对应**波函数变化**：

$$
\Psi'(\vec r,t)\equiv e^{\frac{ieg}{4\pi\hbar}\Omega(\vec r)}\,\Psi(\vec r,t)
$$

![图 11](/posts/electrodynamics-note/fig_11.png)

要求：若 $\Psi(\vec r,t)$ 不突变、单值，则 $\Psi'(\vec r,t)$ 也应有单值、不突变。 $\vec r$ 跨越 $S$ 面 $\longrightarrow$ $\Delta\Omega=4\pi$，则

$$
e^{\frac{ieg}{4\pi\hbar}\Delta\Omega}=1\ \longrightarrow\ \frac{eg}{\hbar}=2\pi n,\qquad n\in\mathbb Z ,
$$

得到**电荷量子化条件**。

**Witten Effect**：$\theta\neq0$ 介质中，磁单极导致分数电荷。

## Chap. 3　电磁波的传播

### 3.1　理想绝缘介质中波动方程及平面电磁波解

电磁场随时间迅速变化的情形。

**波动方程**

$\vec B=\mu\vec H$，$\vec D=\varepsilon\vec E$；理想绝缘介质 $\gamma=0$：自由电荷、传导电流为零。改写 Maxwell Eq.：

![图 112](/posts/electrodynamics-note/fig_112.png)

$\xrightarrow{\ \times\mu\ }$

$$
\nabla\times\vec B-(\nabla\ln\mu)\times\vec B=\mu\varepsilon\frac{\partial\vec E}{\partial t},\qquad \nabla\cdot\vec E=-(\nabla\ln\varepsilon)\cdot\vec E .
$$

则

$$
\nabla^2\vec E=-\nabla\big[\nabla\cdot\vec E+(\nabla\ln\varepsilon)\cdot\vec E\big]+\nabla^2\vec E=-\nabla\times(\nabla\times\vec E)-\nabla\big[(\nabla\ln\varepsilon)\cdot\vec E\big] .
$$

\# 其中

![图 113](/posts/electrodynamics-note/fig_113.png)

则

![图 114](/posts/electrodynamics-note/fig_114.png)

则

> **【非均匀介质中 $\vec E$ 的波动方程】**
> 
> $$\nabla^2\vec E-\frac{1}{v^2}\frac{\partial^2\vec E}{\partial t^2}=(\nabla\ln\mu)\cdot\nabla\vec E-(\nabla\vec E)\cdot(\nabla\ln\mu)-\nabla\big[(\nabla\ln\varepsilon)\cdot\vec E\big],\qquad v^2=\frac{1}{\mu\varepsilon}$$
>

再来推导 $\nabla^2\vec B$：

![图 115](/posts/electrodynamics-note/fig_115.png)

综上

> **【非均匀介质中 $\vec B$ 的波动方程】**
> 
> $$\Big(\nabla^2-\frac{1}{v^2}\frac{\partial^2}{\partial t^2}\Big)\vec B=-\nabla\ln(\mu\varepsilon)\times\big[\nabla\times\vec B-(\nabla\ln\mu)\times\vec B\big]-\nabla\times\big[(\nabla\ln\mu)\times\vec B\big]$$
>

---

## Part.3　电磁现象基本规律、狭义相对论中的一些计算

在GR考试前cram了三天决定crawl，躺平了但完全躺不平：（

但是几天只忙一件事情有种忙里偷闲的舒适感～

这部分是小测前复习的时候写的，有点乱，请见谅：（

## 20210323　场论 & 张量分析

**点乘**

1.  $(\vec f\cdot\overleftrightarrow T)_j=(f_i\vec e_i\cdot T_{kl}\vec e_k\vec e_l)_j=(f_iT_{il}\vec e_l)_j=f_iT_{ij}$， $(\overleftrightarrow T\cdot\vec f)_j=T_{jk}f_k$。一般 $\vec f\cdot\overleftrightarrow T\neq\overleftrightarrow T\cdot\vec f$。 若 $\overleftrightarrow T$ 对称 $T_{jk}=T_{kj}$，则 $f_iT_{ij}=T_{ji}f_i$，$\vec f\cdot\overleftrightarrow T=\overleftrightarrow T\cdot\vec f$。

2.  $\vec f\cdot(\vec g\vec h)=f_ig_ih_k\vec e_k=(\vec f\cdot\vec g)\vec h$，$(\vec g\vec h)\cdot\vec f=\vec g(\vec h\cdot\vec f)$。

3.  $\overleftrightarrow S:\overleftrightarrow T=S_{ij}T_{ji}=T_{ji}S_{ij}=\overleftrightarrow T:\overleftrightarrow S$。

**叉乘**：$\varepsilon_{ijk}\equiv\vec e_i\cdot(\vec e_j\times\vec e_k)$，$(\vec e_j\times\vec e_k)_i=\varepsilon_{ijk}$，$\vec e_j\times\vec e_k=\varepsilon_{ijk}\vec e_i$。

![图 116](/posts/electrodynamics-note/fig_116.png)

一般 $\vec f\times\overleftrightarrow T\neq\overleftrightarrow T\times\vec f$。

$$
\vec f\times\overleftrightarrow I=\overleftrightarrow I\times\vec f=\varepsilon_{mnj}\delta_{im}f_n=\varepsilon_{inj}f_n=\begin{pmatrix}0&-f_3&f_2\\ f_3&0&-f_1\\ -f_2&f_1&0\end{pmatrix}
$$

**微分算符** $\nabla=\vec e_i\dfrac{\partial}{\partial x_i}$：

![图 117](/posts/electrodynamics-note/fig_117.png)

![图 118](/posts/electrodynamics-note/fig_118.png)

> **【常用结果】**
> 
> $$\nabla|\vec r|=\vec e_r,\qquad \nabla f(r)=\frac{\partial f}{\partial r}\vec e_r,\qquad \nabla\vec r=\overleftrightarrow I,\qquad \nabla\cdot\vec r=3$$
>

![图 119](/posts/electrodynamics-note/fig_119.png)

![图 120](/posts/electrodynamics-note/fig_120.png)

![图 121](/posts/electrodynamics-note/fig_121.png)

![图 122](/posts/electrodynamics-note/fig_122.png)

![图 123](/posts/electrodynamics-note/fig_123.png)

**积分定理**

![图 124](/posts/electrodynamics-note/fig_124.png)

从而

$$
\oint d\vec\sigma=\iiint_V dV\,\nabla,\qquad \oint d\vec l=\iint_S d\vec\sigma\times\nabla .
$$

**第 1 Green 公式**

$$
\oint_S\psi\nabla\varphi\cdot d\vec\sigma=\iiint_V(\psi\nabla^2\varphi+\nabla\psi\cdot\nabla\varphi)\,dV,\qquad \oint d\vec\sigma\cdot\psi\nabla\varphi=\iiint_V dV\,\nabla\cdot(\psi\nabla\varphi)
$$

**第 2 Green 公式**

$$
\oint_S(\psi\nabla\varphi-\varphi\nabla\psi)\cdot d\vec\sigma=\iiint dV\,\nabla\cdot(\psi\nabla\varphi-\varphi\nabla\psi)=\iiint dV\,(\psi\nabla^2\varphi-\varphi\nabla^2\psi)
$$

**第 3 Green 公式**

$$
\oint_S\varphi\nabla\varphi\cdot d\vec\sigma=\iiint dV\,\nabla\cdot(\varphi\nabla\varphi)=\iiint\big((\nabla\varphi)^2+\varphi\nabla^2\varphi\big)\,dV
$$

**$\delta$ 函数**：

$$
\delta(\vec r-\vec r_0)=-\frac{1}{4\pi}\nabla^2\frac{1}{|\vec r-\vec r_0|}
$$

![图 125](/posts/electrodynamics-note/fig_125.png)

**Maxwell Eq.**

![图 126](/posts/electrodynamics-note/fig_126.png)

**Helmholtz Thm**

$$
U(\vec r)\equiv\int d^3r'\,\frac{\nabla'\cdot\vec F(\vec r')}{4\pi|\vec r-\vec r'|}\ (\text{相当于标势}),\qquad \vec W(\vec r)\equiv\int d^3r'\,\frac{\nabla'\times\vec F(\vec r')}{4\pi|\vec r-\vec r'|}\ (\text{相当于矢势})
$$

利用 $\nabla(fg)-f\nabla g=g\nabla f$：

![图 127](/posts/electrodynamics-note/fig_127.png)

![图 128](/posts/electrodynamics-note/fig_128.png)

其中用了 $\nabla\times(\nabla\times\vec A)=\nabla(\nabla\cdot\vec A)-\nabla^2\vec A$。记 $\varphi=\dfrac{1}{4\pi|\vec r-\vec r'|}$，

$$
\varphi\nabla^2\vec F=\nabla\cdot(\varphi\nabla\vec F)-\nabla\varphi\cdot\nabla\vec F=\nabla\cdot(\varphi\nabla\vec F)-\nabla\cdot\big((\nabla\varphi)\vec F\big)+\nabla^2\varphi\,\vec F ,
$$

![图 129](/posts/electrodynamics-note/fig_129.png)

从而

![图 130](/posts/electrodynamics-note/fig_130.png)

![图 131](/posts/electrodynamics-note/fig_131.png)

**电磁现象普遍规律**

![图 132](/posts/electrodynamics-note/fig_132.png)

以及：

$$
d\vec B=\frac{\mu_0}{4\pi}\frac{\vec j\,d\tau\times\vec R}{R^3}
$$

1:30，半开卷；书、讲义、作业；3 题 $\times$ 3 小问； 数学准备 $\times$；Chap 1；狭相，协变后面部分。

## Chap. 1

2 对 1 作用力：

![图 133](/posts/electrodynamics-note/fig_133.png)

Lorentz 力：

$$
\vec F=\int d\tau\,\big[\rho(\vec r)\vec E(\vec r)+\vec j(\vec r)\times\vec B(\vec r)\big]
$$

**实验定律**

- 电荷守恒：$\displaystyle\oint d\vec S\cdot\vec j=-\frac{d}{dt}\int_\tau d\tau\,\rho$；

- 叠加原理：$\vec f=\sum\vec f_i$；

- Coulomb Thm：$\vec f_{21}=k_1\dfrac{q_1q_2}{R^3}\vec R$；

- 毕萨 Thm：

$$
d\vec F_{21}=k_2J_1\,d\vec l_1\times\Big(\frac{J_2\,d\vec l_2\times\vec R}{R^3}\Big)=\frac{k_2J_1J_2}{R^3}\big[(d\vec l_1\cdot\vec R)\,d\vec l_2-(d\vec l_1\cdot d\vec l_2)\vec R\big]
$$

（$\vec A\times(\vec B\times\vec C)=(\vec A\cdot\vec C)\vec B-(\vec A\cdot\vec B)\vec C$）

$$
d\vec F_{12}=\frac{k_2J_2J_1}{R^3}\big[(d\vec l_2\cdot(-\vec R))\,d\vec l_1-(d\vec l_1\cdot d\vec l_2)(-\vec R)\big]=\frac{k_2J_2J_1}{R^3}\big[-(d\vec l_2\cdot\vec R)\,d\vec l_1+(d\vec l_1\cdot d\vec l_2)\vec R\big]
$$

$\Downarrow$ 推 Maxwell 方程组

$$
\vec E=k_1\int d\tau'\,\frac{\rho(\vec r')}{R^3}\vec R=-k_1\int d\tau'\,\rho(\vec r')\nabla\frac1R=-\nabla_{\vec r}\Big(k_1\int d\tau'\,\rho(\vec r')\frac1R\Big),\qquad \phi=k_1\int d\tau'\,\rho(\vec r')\frac1R
$$

![图 134](/posts/electrodynamics-note/fig_134.png)

$$
\vec B=\int\frac{k_2J(\vec r')\,d\vec l'\times\vec R}{R^3}=-\int k_2J(\vec r')\,d\vec l'\times\nabla\frac1R=\int\nabla\frac1R\times k_2J(\vec r')\,d\vec l'=\nabla\times\int\frac{k_2J(\vec r')\,d\vec l'}{R}
$$

![图 12](/posts/electrodynamics-note/fig_12.png)

![图 135](/posts/electrodynamics-note/fig_135.png)

![图 136](/posts/electrodynamics-note/fig_136.png)

$$
\nabla^2\frac1R=-4\pi\delta(\vec R)\quad\Longrightarrow\quad\oint d\vec l\cdot\vec B=\int_S d\vec S\cdot k_2\cdot4\pi\,\vec j(\vec r)
$$

![图 137](/posts/electrodynamics-note/fig_137.png)

![图 138](/posts/electrodynamics-note/fig_138.png)

$$
\oint\vec B\cdot d\vec l=4\pi k_2\int d\vec S\cdot\vec j(\vec r)
$$

Faraday：$\displaystyle\oint d\vec l\cdot\vec E=-\int_S d\vec S\cdot\frac{\partial\vec B}{\partial t}$ $\to$ 推广。

**Maxwell 方程组**

$$
\nabla\cdot\vec E=\rho/\varepsilon_0,\qquad \nabla\cdot\vec B=0,\qquad \nabla\times\vec E=-\frac{\partial\vec B}{\partial t},\qquad \nabla\times\vec B=\mu_0\vec j
$$

Lorentz 力 $\displaystyle\vec F=\int_\tau d\tau\,\big[\rho(\vec r)\vec E(\vec r)+\vec j(\vec r)\times\vec B(\vec r)\big]$。

$$
\frac{\partial\rho}{\partial t}+\nabla\cdot\vec j=0,\qquad \rho/\varepsilon_0=\nabla\cdot\vec E,\qquad \nabla\times\vec B=\mu_0\vec j
$$

$$
\varepsilon_0\nabla\cdot\frac{\partial\vec E}{\partial t}+\frac1{\mu_0}\nabla\cdot(\nabla\times\vec B)=\varepsilon_0\frac{\partial}{\partial t}\nabla\cdot\vec E=0\qquad\text{矛盾}
$$

$$
\nabla\times\vec B=\mu_0\vec j+\mu_0\varepsilon_0\frac{\partial\vec E}{\partial t}
$$

从而成立：

$$
\nabla\cdot\vec D=\rho_f,\qquad \nabla\cdot\vec B=0,\qquad \nabla\times\vec E=-\frac{\partial\vec B}{\partial t},\qquad \nabla\times\vec H=\vec j+\frac{\partial\vec D}{\partial t}
$$

**纵、横场分解**：$-\nabla U$ 纵，$\nabla\times\vec A$ 横。

![图 139](/posts/electrodynamics-note/fig_139.png)

$$
\vec B_L\equiv0,\qquad \vec B_T\equiv\nabla\times\vec A
$$

磁场纵场平庸。

**加上磁单极 $\rho_m$**：

![图 140](/posts/electrodynamics-note/fig_140.png)

$$
\nabla\times(\vec E+i\vec H)=i(\vec j_e+i\vec j_m)+i\frac{\partial}{\partial t}(\vec D+i\vec B),\qquad \nabla\cdot(\vec D+i\vec B)=(\rho_e+i\rho_m)
$$

$\vec P=\vec P(\vec E,\vec B)$，$\vec M=\vec M(\vec E,\vec B)$。

**偶极子**：

$$
\phi(\vec r)=\frac{\vec p\cdot\vec r}{4\pi\varepsilon_0r^3}+\phi_0,\qquad \vec A(\vec r)=\frac{\mu_0}{4\pi}\frac{\vec m\times\vec r}{r^3}+\vec A_0
$$

一般

$$
\phi(\vec r)=\int d\tau'\,\frac{k_1\rho'(\vec r')}{R}+\int dS'\,\frac{k_1\sigma'(\vec r')}{R}
$$

![图 141](/posts/electrodynamics-note/fig_141.png)

（与上面“一般”式对比）

$$
\sigma'(\vec r)=\vec P\cdot\hat n,\qquad \rho'(\vec r)=-\nabla\cdot\vec P
$$

![图 142](/posts/electrodynamics-note/fig_142.png)

$$
\vec A'=\int d\tau'\,\frac{k_2\,\vec j(\vec r)}{R}=\int d\tau'\,\frac{k_2\,\vec j'(\vec r)}{R}+\int dS'\,\frac{k_2\,\vec i'(\vec r)}{R}
$$

$$
\vec A'=k_2\int d\tau'\,\frac{\vec M\times\vec R}{R^3}=-k_2\int d\tau'\Big(\nabla'\times\Big(\frac{\vec M}{R}\Big)-\frac1R\nabla'\times\vec M\Big)
$$

$\dfrac{\vec R}{R^3}=-\nabla\dfrac1R$：$\vec M\times\Big(-\nabla\dfrac1R\Big)=-\nabla'\dfrac1R\times\vec M$，对应 $(\nabla\varphi)\times\vec M$，故

$$
\nabla\times\vec M=\vec j'(\vec r),\qquad -\hat n\times\vec M=\vec i' .
$$

**Summary**

$$
\nabla\times\vec M=\vec j',\qquad \vec M\times\hat n=\vec i',\qquad \nabla\cdot\vec P=-\rho',\qquad \hat n\cdot\vec P=\sigma'
$$

**电介质 Maxwell Eq.**

$$
\nabla\cdot\vec D=\rho_e,\qquad \nabla\cdot\vec B=0,\qquad \nabla\times\vec E=-\frac{\partial\vec B}{\partial t},\qquad \nabla\times\vec H=\vec j_e+\frac{\partial\vec D}{\partial t}
$$

### 电磁场能、动、角动量

$$
\rho=\rho_++\rho_-,\qquad \vec j=\rho_+\vec v_++\rho_-\vec v_-
$$

$$
\vec f=\rho(\vec E+\vec v\times\vec B)=\rho\vec E+\vec j\times\vec B,\qquad \text{功率}\ p=\vec f\cdot\vec v=\rho\vec v\cdot\vec E=\vec j\cdot\vec E
$$

从 Maxwell 方程推导：

![图 143](/posts/electrodynamics-note/fig_143.png)

![图 144](/posts/electrodynamics-note/fig_144.png)

其中 $\varepsilon_{ijk}(\partial_iB_j)E_k=\partial_i(\varepsilon_{ijk}B_jE_k)-\partial_iE_k\,\varepsilon_{ijk}B_j$。

$$
\nabla\cdot\Big(\underbrace{\frac1{\mu_0}\vec E\times\vec B}_{\text{能流密度}}\Big)+\frac{\partial}{\partial t}\big(\underbrace{w_e}_{\text{能量密度}}\big)=-\vec j\cdot\vec E
$$

介质内：$\vec j=\nabla\times\vec H-\dfrac{\partial\vec D}{\partial t}$，

![图 145](/posts/electrodynamics-note/fig_145.png)

![图 146](/posts/electrodynamics-note/fig_146.png)

线性、无损介质时最后一个括号为 0。

$$
w=\frac12(\vec E\cdot\vec D+\vec B\cdot\vec H)=\frac12\varepsilon_0E^2+\frac1{2\mu_0}B^2+w_{\text{束}},\qquad w_{\text{束}}=\frac12(\vec E\cdot\vec P-\vec M\cdot\vec B);\qquad \vec S_{\text{束}}=-\vec E\times\vec M
$$

![图 13](/posts/electrodynamics-note/fig_13.png)

$$
\vec j\cdot\vec E+\nabla\cdot\vec S=-\frac{\partial w}{\partial t},\qquad -\frac{d}{dt}\iiint dV\,w=\iiint_V\vec j\cdot\vec E\,dV+\oint\vec S\cdot d\vec\sigma
$$

**与机械能的关联**

$V$ 包括所有带电体（不包括，则 $\dfrac{dW_m}{dt}$ 还有 $\oint\vec S_m\cdot d\vec\sigma$ 贡献）：

$$
\frac{dW_m}{dt}=\iiint\vec j\cdot\vec E\,dV=\iiint\vec f\cdot\vec v\,dV
$$

机械能变化 $\leftarrow$ 电磁力做功；尚无电磁能。从而

$$
\frac{dW_m}{dt}+\frac{d}{dt}\iiint_V w\,dV=-\oint\vec S\cdot d\vec\sigma\qquad(\text{电磁能流出；}S\text{ 上有电磁场})
$$

### 电磁场动量、动量流密度

$$
\vec f=\rho\vec E+\vec j\times\vec B=\big(\nabla\cdot(\varepsilon_0\vec E)\big)\vec E+\frac1{\mu_0}\Big(\nabla\times\vec B-\varepsilon_0\mu_0\frac{\partial\vec E}{\partial t}\Big)\times\vec B
$$

![图 147](/posts/electrodynamics-note/fig_147.png)

其中 $(\nabla\vec B)\cdot\vec B=\vec e_i(\partial_iB_j)B_j=\vec e_i\partial_i(B_jB_j)-\vec e_i(\partial_iB_j)B_j$，即 $\frac12\nabla B^2=\nabla\cdot\big(\frac12B^2\overleftrightarrow I\big)$。

$$
(\nabla\times\vec E)\times\vec E=\nabla\cdot\Big(\vec E\vec E-\frac12E^2\overleftrightarrow I\Big)-\vec E(\nabla\cdot\vec E)
$$

结合 Maxwell 方程组：$(\nabla\times\vec B)\times\vec B=\nabla\cdot\Big(\vec B\vec B-\dfrac12B^2\overleftrightarrow I\Big)$。

$$
\vec f=\rho\vec E+\vec j\times\vec B=\big(\nabla\cdot(\varepsilon_0\vec E)\big)\vec E+\frac1{\mu_0}\Big(\nabla\times\vec B-\varepsilon_0\mu_0\frac{\partial\vec E}{\partial t}\Big)\times\vec B
$$

化为 $\vec f=-\nabla\cdot(\ \ )+\dfrac{\partial}{\partial t}(\ \ )$：电磁动量流、电磁动量密度。

![图 148](/posts/electrodynamics-note/fig_148.png)

从而

![图 149](/posts/electrodynamics-note/fig_149.png)

电磁一方对机械一方：

![图 150](/posts/electrodynamics-note/fig_150.png)

![图 151](/posts/electrodynamics-note/fig_151.png)

$$
\vec S'=\vec S+\nabla\times\vec A,\qquad \overleftrightarrow{\mathcal T}'=\overleftrightarrow{\mathcal T}+\nabla\times\overleftrightarrow{\mathcal J}
$$

**角动量**

![图 152](/posts/electrodynamics-note/fig_152.png)

![图 153](/posts/electrodynamics-note/fig_153.png)

![图 154](/posts/electrodynamics-note/fig_154.png)

记 $\overleftrightarrow R=-\overleftrightarrow{\mathcal T}\times\vec r$，$\vec l=\vec r\times\vec g$：

![图 155](/posts/electrodynamics-note/fig_155.png)

$$
\frac{d}{dt}\Big(\vec L_m+\iiint_V d\tau\,\vec l\Big)+\oint d\vec S\cdot\overleftrightarrow R=0
$$

**无介质系统**（or 有介质系统，此时将束缚电荷、位移电流计入）：

> **【能量、动量、角动量守恒】**
> 
> $$\begin{aligned} p&=\vec j\cdot\vec E=-\frac{\partial}{\partial t}\underbrace{\Big(\frac12\varepsilon_0E^2+\frac1{2\mu_0}B^2\Big)}_{w}-\nabla\cdot\underbrace{\Big(\vec E\times\frac{\vec B}{\mu_0}\Big)}_{\vec S}\\ \vec f&=-\frac{\partial}{\partial t}\underbrace{(\varepsilon_0\vec E\times\vec B)}_{\vec g}-\nabla\cdot\underbrace{\Big(w\overleftrightarrow I-\varepsilon_0\vec E\vec E-\frac1{\mu_0}\vec B\vec B\Big)}_{\overleftrightarrow{\mathcal T}}\\ \vec r\times\vec f&=-\frac{\partial}{\partial t}\underbrace{(\vec r\times\vec g)}_{\vec l}-\nabla\cdot\underbrace{(-\overleftrightarrow{\mathcal T}\times\vec r)}_{\overleftrightarrow R} \end{aligned}$$
>

**趣味计算**

**有介质**（线性无损介质 $D_i=\varepsilon_{ij}E_j$，$B_i=\mu_{ij}H_j$）：

$$
p=\vec j\cdot\vec E=\Big(\nabla\times\vec H-\frac{\partial\vec D}{\partial t}\Big)\cdot\vec E
$$

![图 156](/posts/electrodynamics-note/fig_156.png)

线性 $\to$

$$
\frac{\partial\vec B}{\partial t}\cdot\vec H=\partial_t(\mu_{ij}H_j)H_i=\partial_t(\mu_{ji}H_j)H_i=\partial_t(H_i)\mu_{ij}H_j=\frac{\partial\vec H}{\partial t}\cdot\vec B ,
$$

从而

$$
p_0=-\nabla\cdot\underbrace{(\vec E\times\vec H)}_{\vec S_0}-\frac{\partial}{\partial t}\underbrace{\frac12(\vec D\cdot\vec E+\vec B\cdot\vec H)}_{w_0} .
$$

**动量修正**

$$
\vec f_0=\rho_0\vec E+\vec j_0\times\vec B=(\nabla\cdot\vec D)\vec E+\Big(\nabla\times\vec H-\frac{\partial\vec D}{\partial t}\Big)\times\vec B
$$

![图 157](/posts/electrodynamics-note/fig_157.png)

$$
(\nabla\times\vec E)\times\vec D=\nabla\cdot(\vec D\vec E)-\vec E(\nabla\cdot\vec D)-\nabla(\vec E\cdot\vec D)+\vec E\cdot\nabla\vec D,
$$

$$
\nabla\times\vec E=-\frac{\partial\vec B}{\partial t},\quad -\nabla(\vec E\cdot\vec D)+\vec E\cdot\nabla\vec D=-(\nabla\vec E)\cdot\vec D
$$

then

![图 158](/posts/electrodynamics-note/fig_158.png)

**线性各向同性　界面　能动量守恒**

能量守恒：

![图 14](/posts/electrodynamics-note/fig_14.png)

$$
\hat n\cdot(\vec S_{02}-\vec S_{01})
$$

**界面动量守恒**

从

$$
\vec f_0=\rho_0\vec E+\vec j_0\times\vec B=-\frac{\partial(\vec D\times\vec B)}{\partial t}+\nabla\cdot(\vec D\vec E+\vec B\vec H)-(\nabla\vec E)\cdot\vec D-(\nabla\vec H)\cdot\vec B ,
$$

![图 159](/posts/electrodynamics-note/fig_159.png)

![图 160](/posts/electrodynamics-note/fig_160.png)

从而

$$
\vec f_0-\frac12E^2\nabla\varepsilon+\frac12B^2\nabla\frac1\mu=-\frac{\partial\vec g_0}{\partial t}-\nabla\cdot\overleftrightarrow{\mathcal T}_0
$$

![图 15](/posts/electrodynamics-note/fig_15.png)

$$
-\hat n\cdot\big(\overleftrightarrow{\mathcal T}_{02}-\overleftrightarrow{\mathcal T}_{01}\big)=\frac{d\vec F}{d\sigma},\qquad \oint(-\nabla\cdot\overleftrightarrow{\mathcal T}_0)\cdot d\vec S=
$$

$$
-\oint d\vec\sigma\cdot\overleftrightarrow{\mathcal T}=\int dV\,\vec f+\frac{d}{dt}\int_V dV\,\vec g
$$

$-\overleftrightarrow{\mathcal T}$ 为张量力。$-d\vec S\cdot\overleftrightarrow{\mathcal T}$：动量增加率；**表面力** $-d\vec S\cdot\overleftrightarrow{\mathcal T}$。

![图 16](/posts/electrodynamics-note/fig_16.png)

### SR：一般 Lorentz 变换

![图 161](/posts/electrodynamics-note/fig_161.png)

> **【一般 Lorentz 变换】**
> 
> $$\vec r'=\vec r-\frac{\vec v\cdot\vec r}{v^2}\vec v+\gamma\Big(\frac{\vec v\cdot\vec r}{v^2}\vec v-\vec vt\Big)=\vec r+(\gamma-1)\frac{\vec v\cdot\vec r}{v^2}\vec v-\gamma\vec vt,\qquad t'=\gamma\Big(t-\frac{\vec v\cdot\vec r}{c^2}\Big)$$
>

**协变形式**：$x_\mu'=a_{\mu\nu}x_\nu$，

![图 162](/posts/electrodynamics-note/fig_162.png)

$$
a_{\mu\nu}=a_{\nu\mu}^*,\qquad AA^{\mathrm T}=1,\qquad A=A^\dagger
$$

![图 163](/posts/electrodynamics-note/fig_163.png)

**时空平直性：为何 Lorentz 变换线性**

$x'=f_x(x,t)$，$t'=f_t(x,t)$。$S$ 沿 $x$、$t$ 平移 $x\to x+x_0$，$t\to t+t_0$； 时空均匀 $\to$ $S'$ 中也有相应平移 $x'\to x'+x_0'$，$t'\to t'+t_0'$：

$$
f_x(x,t)+x_0'=f_x(x+x_0,t+t_0),\qquad f_t(x,t)+t_0'=f_t(x+x_0,t+t_0) .
$$

$x=0$，$t=0$：

$$
\begin{cases}f_x(0,0)+x_0'=f_x(x_0,t_0)\\ f_t(0,0)+t_0'=f_t(x_0,t_0)\end{cases}
$$

$$
f_x(x+x_0,t+t_0)-f_x(x_0,t_0)=f_x(x,t)-f_x(0,0),\qquad f_t(x+x_0,t+t_0)-f_t(x_0,t_0)=f_t(x,t)-f_t(0,0)
$$

$g_x(x,t)\equiv f_x(x,t)-f_x(0,0)$：对齐的变换，

$$
g_x(x+x_0,t+t_0)=g_x(x,t)+g_x(x_0,t_0)\qquad\text{线性},\qquad x_\mu'=a_{\mu\nu}x_\nu .
$$

**相对性原理的数学表述**：$A_\mu'=a_{\mu\nu}A_\nu$，$B_{\mu\nu}'=a_{\mu\mu'}a_{\nu\nu'}B_{\mu'\nu'}$。

物理规律的协变表述：用张量写方程。

### 相对论力学

$$
S=-m_0c\int_a^b ds\ (\text{间隔}),\qquad ds=c\sqrt{1-v^2/c^2}\,dt,\qquad L=-m_0c^2\sqrt{1-\frac{v^2}{c^2}}
$$

$$
p_i=\frac{\partial L}{\partial v_i}=\frac{m_0v_i}{\sqrt{1-\frac{v^2}{c^2}}}=m_0u_i=m\vec v,\qquad H=\vec p\cdot\vec v-L=mv^2-\big(-m(c^2-v^2)\big)=mc^2
$$

**4 速度**：

$$
u^\mu=\frac{dx^\mu}{d\tau}=\frac{1}{\sqrt{1-v^2/c^2}}\frac{dx^\mu}{dt}=\frac{(\vec v,ic)}{\sqrt{1-v^2/c^2}}
$$

$\big(\vec A,\frac ic\phi\big)=A_\mu$，点粒子作用量：

$$
S=-m_0c\int_A^B ds+e\int_A^B dx_\mu A_\mu,\qquad L=-m_0c^2\sqrt{1-\frac{v^2}{c^2}}+e\vec v\cdot\vec A-e\phi,\qquad \vec p=\frac{\partial L}{\partial\vec v}=\vec p_{\text{机械}}+e\vec A
$$

$$
L=-m_0c^2\sqrt{1-v^2/c^2}+e\vec v\cdot\vec A-e\phi,\qquad S=\int_{\tau_1}^{\tau_2}\gamma L\,d\tau,\qquad \gamma L=-m_0c^2\ \cdots
$$

$\dfrac{d}{dt}(\nabla_uL)=\nabla L$：对应 Lorentz 力方程。

![图 164](/posts/electrodynamics-note/fig_164.png)

$$
H=\vec P\cdot\vec u-L=(\vec p+e\vec A)\cdot\vec u+m_0c^2\sqrt{1-u^2/c^2}-e\vec u\cdot\vec A+e\phi=mc^2+e\phi
$$

$$
P_\mu=p_\mu+eA_\mu=\begin{pmatrix}\vec p\\ imc\end{pmatrix}+\begin{pmatrix}e\vec A\\ ie\frac{\phi}{c}\end{pmatrix}=\begin{pmatrix}\vec P\\ i\frac Hc\end{pmatrix}
$$

$$
\frac{\partial(ic\rho)}{ic\,\partial t}+\nabla\cdot\vec j=0,\qquad J_\mu=(\vec j,ic\rho),\qquad \partial_\mu J_\mu=0
$$

**Lorentz 条件**：$\nabla\cdot\vec A+\dfrac{1}{c^2}\dfrac{\partial\varphi}{\partial t}=0$，即 $\partial_\mu A_\mu=0$。

**d’Alembert Eq.**

> **【d’Alembert 方程】**
> 
> $$\nabla^2\vec A-\frac1{c^2}\frac{\partial^2\vec A}{\partial t^2}=-\mu_0\vec j,\qquad \nabla^2\varphi-\frac1{c^2}\frac{\partial^2\varphi}{\partial t^2}=-\frac{\rho}{\varepsilon_0},$$
> 
> $$\Big(\nabla^2-\frac1{c^2}\frac{\partial^2}{\partial t^2}\Big)\Big(\vec A,\frac ic\varphi\Big)=-\mu_0(\vec j,ic\rho),\qquad \Box A_\mu=-\mu_0J_\mu$$
>

**电磁场张量**

![图 165](/posts/electrodynamics-note/fig_165.png)

![图 166](/posts/electrodynamics-note/fig_166.png)

**4-D 力密度**

对点电荷：

![图 167](/posts/electrodynamics-note/fig_167.png)

$$
\frac{dp_\mu}{d\tau}=K_\mu\ \Rightarrow\ K_\mu=\Big(\vec K,\frac ic\vec K\cdot\vec v\Big)=eF_{\mu\nu}U_\nu,\qquad f_\mu=\int d\tau\,\delta^{(4)}(x-x')K_\mu,\qquad f_\mu=F_{\mu\nu}J_\nu
$$

电量 $e=\iiint\rho\,dV$：

$$
dV'=dV_0,\quad \rho'=\rho_0;\qquad dV=\frac{dV_0}{\gamma},\quad \rho=\gamma\rho_0 .
$$

$$
\partial_iE_i=\rho/\varepsilon_0,\qquad \partial_\mu F_{4\mu}=\frac ic\frac{\rho}{\varepsilon_0}=\frac{J_4}{c^2\varepsilon_0}=\mu_0J_4\quad(J_4=ic\rho),\qquad \partial_\mu F_{\nu\mu}=\mu_0J_\nu
$$

![图 168](/posts/electrodynamics-note/fig_168.png)

$$
(\vec A,0)\longrightarrow(\vec A',0)
$$

$\nabla\cdot\vec E=\rho/\varepsilon_0$，

$$
F_{\mu\nu}'=a_{\mu\mu'}a_{\nu\nu'}F_{\mu'\nu'},\qquad J_\mu'=a_{\mu\mu'}J_{\mu'},\qquad \partial_\mu'=a_{\mu\mu'}\partial_{\mu'}
$$

$$
\frac ci\partial_\mu F_{4\mu}=\frac{J_4}{ic\varepsilon_0}\ \longrightarrow\ \partial_\mu'F_{4\mu}',\qquad \partial_\mu F_{4\mu}=\frac{1}{c^2\varepsilon_0}J_4=\mu_0J_4\ \longrightarrow\ \partial_\mu'F_{4\mu}'=\mu_0J_4'
$$

$$
\partial_\mu'=a_{\mu\nu}\partial_\nu,\qquad F_{4\mu}'=a_{4\rho}a_{\mu\lambda}F_{\rho\lambda},\qquad J_4'=a_{4\rho}J_\rho
$$

从而

$$
\underbrace{a_{\mu\nu}a_{\mu\lambda}}_{\delta_{\nu\lambda}}a_{4\rho}\,\partial_\nu F_{\rho\lambda}=\mu_0a_{4\rho}J_\rho\ \Longrightarrow\ a_{4\rho}\,\partial_\nu F_{\rho\nu}=a_{4\rho}\,\mu_0J_\rho .
$$

### 点粒子力学

**自由粒子**：

$$
S=\int_a^bL\,dt=\int_a^b\gamma L\,d\tau,\qquad \gamma L\equiv-m_0c^2,\qquad L=-m_0c^2/\gamma
$$

**电荷**：

$$
S=\int_a^bL\,dt+e\int_a^bA_\mu dx_\mu\quad\Big(A_4dx_4=\frac{i\phi}{c}\,d(ict)\Big),\qquad L=-m_0c^2\sqrt{1-v^2/c^2}+e\vec v\cdot\vec A-e\phi
$$

$$
\vec P=\frac{\partial L}{\partial\vec v}=\vec p+e\vec A,\qquad \boxed{P_\mu\equiv\Big(\vec P,\frac{iH}{c}\Big)}
$$

$$
H=\vec P\cdot\vec v-L=\frac{m_0v^2}{\sqrt{1-v^2/c^2}}+e\vec v\cdot\vec A+\frac{m_0(c^2-v^2)}{\sqrt{1-v^2/c^2}}-e\vec v\cdot\vec A+e\phi=\frac{m_0c^2}{\sqrt{1-v^2/c^2}}+e\phi
$$

![图 169](/posts/electrodynamics-note/fig_169.png)

其中

$$
\vec v\times(\nabla\times\vec A)=v_l(-\varepsilon_{ijk}\varepsilon_{klm})(\partial_iA_j)\vec e_m
$$

$$
=(\delta_{im}\delta_{jl}-\delta_{il}\delta_{jm})(\partial_iA_j)v_l\vec e_m=\nabla(\vec v\cdot\vec A)-\vec v\cdot\nabla\vec A,\qquad \nabla(\vec v\cdot\vec A)=\vec e_i(\partial_iA_j)v_j .
$$

$$
\frac{dp_\mu}{d\tau}=(\vec K,K_4),\qquad \vec K=\frac{d\vec p}{d\tau}=\frac{d\vec p}{dt}\frac{dt}{d\tau}=\gamma\vec F
$$

$$
K_4=\frac{dp_4}{d\tau}=\frac ic\frac{d}{d\tau}\sqrt{p^2c^2+m_0^2c^4}=\frac{ic}{2W}\frac{d}{d\tau}(\vec p\cdot\vec p)=\frac{ic}{W}\vec K\cdot\vec p=\frac ic\vec K\cdot\vec v
$$

$$
K_\mu=\gamma\Big(\vec F,\frac ic\vec F\cdot\vec v\Big),\qquad \vec F=e(\vec E+\vec v\times\vec B),
$$

$$
K_\mu=\gamma\Big(e(\vec E+\vec v\times\vec B),\ \frac ic e\vec v\cdot\vec E\Big)=eF_{\mu\nu}U_\nu\ \ \Updownarrow\ \ f_\mu=F_{\mu\nu}J_\nu
$$

**点粒子**：$\rho(\vec x)=e\,\delta(\vec x-\vec x')$，$\dfrac{d\vec x'}{dt}=\vec v$，$\vec j(\vec x)=\rho(\vec x)\vec v(\vec x)$，$J_\nu=$

$$
f_\mu=F_{\mu\nu}J_\nu=\Big(\rho\vec E+\vec j\times\vec B,\ \frac ic\vec j\cdot\vec E\Big)
$$

![图 170](/posts/electrodynamics-note/fig_170.png)

![图 171](/posts/electrodynamics-note/fig_171.png)

$$
\Big(\vec F,\frac ic\vec F\cdot\vec v\Big)=\frac{K_\mu}{\gamma}
$$

### 电磁场张量

$$
F_{\mu\nu}=\partial_\mu A_\nu-\partial_\nu A_\mu,\qquad F_{ij}=\partial_iA_j-\partial_jA_i,
$$

$$
F_{i4}=\partial_iA_4-\partial_4A_i=\partial_i\frac{i\phi}{c}-\frac{1}{ic}\frac{\partial}{\partial t}A_i=-\frac ic\Big(-\partial_i\phi-\frac{\partial}{\partial t}A_i\Big)=-\frac icE_i
$$

$$
B_k=\varepsilon_{ijk}\partial_iA_j,\qquad \varepsilon_{ijk}B_k=\varepsilon_{ijk}\varepsilon_{kmn}\partial_mA_n=\partial_iA_j-\partial_jA_i
$$

**Maxwell 方程组**

$$
\nabla\cdot\vec E=\rho/\varepsilon_0,\qquad \nabla\times\vec B-\varepsilon_0\mu_0\frac{\partial\vec E}{\partial t}=\mu_0\vec j\qquad\Longrightarrow\qquad \partial_\nu F_{\mu\nu}=\mu_0J_\mu
$$

$$
\nabla\cdot\vec B=0,\qquad \nabla\times\vec E+\frac{\partial\vec B}{\partial t}=0
$$

$$
\varepsilon_{ijk}B_k=F_{ij}:\qquad \partial_1F_{23}+\partial_2F_{31}+\partial_3F_{12}=\partial_1B_1+\partial_2B_2+\partial_3B_3=0
$$

> **【Maxwell 方程组（协变形式）】**
> 
> $$\partial_\nu F_{\mu\nu}=\mu_0J_\mu,\qquad \partial_\lambda F_{\mu\nu}+\partial_\mu F_{\nu\lambda}+\partial_\nu F_{\lambda\mu}=0$$
>

![图 172](/posts/electrodynamics-note/fig_172.png)

**点电荷及其流动为特例**

$$
\rho(\vec r,\vec r')=e\,\delta(\vec r-\vec r'),\qquad \vec j(\vec r,\vec r')=\rho(\vec r,\vec r')\vec v
$$

$$
e\,dx_\mu=e\,\delta(\vec r-\vec r')\,d\tau\,dx_\mu=\rho\,d\tau\,dx_\mu=\rho\frac{dx_\mu}{dt}dt\,d\tau=j_\mu\,dt\,d\tau,\qquad J_\mu\equiv\rho\frac{dx_\mu}{dt}=(\vec j,ic\rho)
$$

$$
\int_a^bdx_\mu\,eA_\mu=\int j_\mu\,dt\,d\tau\,A_\mu=\int dt\,d\tau\,(\vec A\cdot\vec j-\phi\rho),\qquad 0=\int j_\mu\,dt\,d\tau\,\partial_\mu\chi=-\int dt\,d\tau\,(\partial_\mu j_\mu)\chi
$$

为保证 $A_\mu\to A_\mu+\partial_\mu\chi$ 不变

### 从作用量出发直接导出 Lorentz 力

$$
S=-m_0c\int ds+e\int dx_\mu A_\mu=-m_0c\int\sqrt{-dx_\mu dx_\mu}+e\int dx_\mu A_\mu
$$

![图 173](/posts/electrodynamics-note/fig_173.png)

>
> $$m_0\,dU_\mu=e\,dx_\nu F_{\mu\nu},\qquad \frac{dp_\mu}{d\tau}=eF_{\mu\nu}U_\nu$$
>

$$
\nabla\cdot\vec E=\rho/\varepsilon_0,\qquad \nabla\times\vec B-\varepsilon_0\mu_0\frac{\partial\vec E}{\partial t}=\mu_0\vec j
$$

![图 174](/posts/electrodynamics-note/fig_174.png)

$$
\vec E\leftrightarrow c^2\vec D,\qquad \vec B\leftrightarrow\vec H,\qquad \mu_0\rho\leftrightarrow\rho_0,\qquad \mu_0\vec j\leftrightarrow\vec j_0
$$

$$
G_{\mu\nu}=\begin{pmatrix}0&H_3&-H_2&-icD_1\\ -H_3&0&H_1&-icD_2\\ H_2&-H_1&0&-icD_3\\ icD_1&icD_2&icD_3&0\end{pmatrix},\qquad G_{ij}=\varepsilon_{ijk}H_k,\quad G_{4i}=icD_i,
$$

$$
\partial_\mu G_{\mu\nu}=J_{0\mu},\quad J_{0\mu}=(\vec j_0,ic\rho_0)
$$

**Maxwell 方程**

>
> $$\begin{aligned} &\nabla\cdot\vec D=\rho_0,\quad \nabla\times\vec H-\frac{\partial\vec D}{\partial t}=\vec j_0 &&\Longleftrightarrow\quad \partial_\mu G_{\mu\nu}=J_{0\nu}\\ {}&\nabla\times\vec E+\frac{\partial\vec B}{\partial t}=0,\quad \nabla\cdot\vec B=0 &&\Longleftrightarrow\quad \partial_{(\lambda}F_{\mu\nu)}=0 \end{aligned}$$
>

$$
f_\mu=F_{\mu\nu}J_\nu=\Big(\underbrace{\rho\vec E+\vec j\times\vec B}_{\vec f},\ \underbrace{\frac{i\vec j\cdot\vec E}{c}}_{i\dot W/c}\Big)
$$

![图 175](/posts/electrodynamics-note/fig_175.png)

结合：

![图 176](/posts/electrodynamics-note/fig_176.png)

$$
(f_1\ \ f_2\ \ f_3\ \ f_4)=\Big(\partial_1\ \ \partial_2\ \ \partial_3\ \ \frac{\partial}{ic\,\partial t}\Big)\big(\quad\big)
$$

$$
\Big(\vec f,\frac ic\vec j\cdot\vec E\Big)=\Big(\nabla,-\frac{i\partial}{c\,\partial t}\Big) \begin{pmatrix}-\overleftrightarrow{\mathcal T}&-\frac ic\vec S\\ -ic\vec g&w\end{pmatrix}
$$

$$
f_\mu=\partial_\nu T_{\mu\nu}\qquad\Big(\overleftrightarrow F\cdot\overleftrightarrow F-\frac14(\overleftrightarrow F:\overleftrightarrow F)\overleftrightarrow I\Big)
$$

> **【能量动量张量】**
> 
> $$T_{\mu\nu}=\frac1{\mu_0}\Big(F_{\mu\alpha}F_{\alpha\nu}+\frac14F_{\alpha\sigma}F_{\alpha\sigma}\delta_{\mu\nu}\Big)$$
> 
> $$\overleftrightarrow{\mathcal T}=w\overleftrightarrow I-\varepsilon_0\vec E\vec E-\frac1{\mu_0}\vec B\vec B,\qquad \mathcal T_{ij}=\Big(\frac12\varepsilon_0E^2+\frac1{2\mu_0}B^2\Big)\delta_{ij}-\varepsilon_0E_iE_j-\frac1{\mu_0}B_iB_j$$
> 
> $$\vec S=\frac1{\mu_0}\vec E\times\vec B,\qquad \vec g=\varepsilon_0\vec E\times\vec B,\qquad w=\frac12\varepsilon_0E^2+\frac1{2\mu_0}B^2$$
>

$$
S=\int dt\,d\tau\Big[-\frac1{4\mu_0}F_{\mu\nu}F_{\mu\nu}+j_\mu A_\mu\Big]
$$

![图 177](/posts/electrodynamics-note/fig_177.png)

**给定 $J_\mu$**

$$
S=\int dt\,d\tau\Big[-\frac1{4\mu_0}F_{\mu\nu}F_{\mu\nu}+J_\mu A_\mu\Big],\qquad \delta S\ \Leftrightarrow\ \partial_\mu F_{\mu\nu}=-\mu_0J_\nu
$$

$$
\partial_iF_{ij}+\partial_4F_{4j},\qquad \varepsilon_{ijk}B_k,\qquad -\nabla\times\vec B=-\mu_0\vec j
$$

**场强换系**

$$
F_{\mu\nu}'=a_{\mu\mu'}a_{\nu\nu'}F_{\mu'\nu'},\qquad \vec E_\parallel'=\vec E_\parallel,\qquad \vec B_\parallel'=
$$

![图 178](/posts/electrodynamics-note/fig_178.png)

$$
\partial_\nu G_{\mu\nu}=J_{0\mu},\qquad \partial_\nu F_{\mu\nu}=\mu_0J_\mu,\qquad J_\mu-J_{0\mu}=J_\mu'=\partial_\nu\Big(\frac1{\mu_0}F_{\mu\nu}-G_{\mu\nu}\Big)
$$

$$
F_{ij}=\varepsilon_{ijk}B_k,\quad F_{4i}=\frac icE_i;\qquad G_{ij}=\varepsilon_{ijk}H_k,\quad G_{4i}=
$$

### 能动量守恒　协变形式

![图 179](/posts/electrodynamics-note/fig_179.png)

![图 180](/posts/electrodynamics-note/fig_180.png)

**$T_{\mu\nu}$ 与 $F_{\mu\nu}$ 关系**

$$
\partial_\mu F_{\mu\nu}=-\mu_0J_\nu,\qquad \partial_\mu F_{\nu\lambda}+\partial_\nu F_{\lambda\mu}+\partial_\lambda F_{\mu\nu}=0,\qquad f_\mu\equiv F_{\mu\nu}J_\nu
$$

![图 181](/posts/electrodynamics-note/fig_181.png)

从而

>
> $$f_\mu=\partial_{\mu'}T_{\mu'\mu},\qquad T_{\mu'\mu}=-\frac1{\mu_0}\Big(F_{\nu\mu'}F_{\nu\mu}-\frac14F_{\nu\mu''}F_{\nu\mu''}\delta_{\mu\mu'}\Big)$$
>

$$
T_{ij}=-\frac1{\mu_0}\Big(F_{\nu i}F_{\nu j}-\frac14F_{\alpha\sigma}F_{\alpha\sigma}\delta_{ij}\Big)
$$

![图 182](/posts/electrodynamics-note/fig_182.png)

$$
F_{ij}=\varepsilon_{ijk}B_k,\qquad F_{ij}=\varepsilon_{ijl}B_l,\qquad \varepsilon_{jli}\varepsilon_{ijk},\qquad \delta_{jj}\delta_{lk},\qquad (\delta_{ji}\delta_{ml}-\delta_{jl}\delta_{mi})B_lB_m
$$

![图 183](/posts/electrodynamics-note/fig_183.png)

$$
-\Big(w\overleftrightarrow I-\Big(\varepsilon_0\vec E\vec E+\frac1{\mu_0}\vec B\vec B\Big)\Big)=-\overleftrightarrow{\mathcal T}
$$

从而 $\vec f$

![图 184](/posts/electrodynamics-note/fig_184.png)

![图 185](/posts/electrodynamics-note/fig_185.png)

![图 186](/posts/electrodynamics-note/fig_186.png)

$$
(-\overleftrightarrow{\mathcal T}\times\vec r)_{ij}=(\vec r\times\overleftrightarrow{\mathcal T})_{ij}
$$

![图 187](/posts/electrodynamics-note/fig_187.png)

$$
i\neq m;\qquad i=m:\ -2\mathcal T_{im}=\mathcal T_{ll}-\mathcal T_{mi}
$$

$$
\nabla\cdot\overleftrightarrow R=\vec r\times\nabla\cdot\overleftrightarrow{\mathcal T}
$$

---

## Part.4　电磁波的传播

还有一周时间准备考试，上周的广相炸的很惨，感觉整个期末都不会好了。。。

anyway，来看电动笔记～

**对真空**：$\mu=\mu_0$，$\varepsilon=\varepsilon_0$，

$$
\Big(\nabla^2-\frac1{c^2}\frac{\partial^2}{\partial t^2}\Big)\vec E=0,\qquad \Big(\nabla^2-\frac1{c^2}\frac{\partial^2}{\partial t^2}\Big)\vec B=0
$$

**量子角度**：

![图 188](/posts/electrodynamics-note/fig_188.png)

重新来写真空电磁波波动方程：

$$
(-\vec p\cdot\vec p+E^2/c^2)\vec B=0,\qquad (-\vec p\cdot\vec p+E^2/c^2)\vec E=0
$$

相对论：$E^2/c^2-\vec p\cdot\vec p=m^2c^2\ \Rightarrow\ m_{\text{光子}}=0$。

**均匀介质**：来证这种形式解满足

$$
\left\{\begin{aligned}\vec E(\vec r,t)&=\vec E\Big(t-\frac{\hat n\cdot\vec r}{v}\Big)\\ \vec B(\vec r,t)&=\vec B\Big(t-\frac{\hat n\cdot\vec r}{v}\Big)\end{aligned}\right.\qquad |\hat n|=1
$$

看出是沿 $\hat n$ 传播的电磁波解。

![图 189](/posts/electrodynamics-note/fig_189.png)

**Discussion**

① 对给定时刻，等值面为与 $\hat n$ 垂直的平面：$\vec r_\perp\cdot\hat n=0$，$\hat n\cdot\vec r=\hat n\cdot(\vec r+\vec r_\perp)$。等值面以速度 $v$ 沿 $\hat n$ 运动。

② 两个时刻 $t_1< t_2$，等值面由 $\vec r_1$ 移到 $\vec r_2$：

$$
t_1-\frac{\hat n\cdot\vec r_1}{v}=t_2-\frac{\hat n\cdot\vec r_2}{v}\ \to\ v=\hat n\cdot\Big(\frac{\vec r_2-\vec r_1}{t_2-t_1}\Big)
$$

对于上述解：

$$
\nabla\times\vec E=\nabla\Big(t-\frac{\vec r\cdot\hat n}{v}\Big)\times\frac{\partial\vec E}{\partial t}=-\frac{\hat n}{v}\times\frac{\partial\vec E}{\partial t}=-\frac{\partial\vec B}{\partial t}
$$

### 定态波动方程 & 平面波解

（均匀）**导体**：$\vec j=\gamma\vec E$；$\gamma=0$：理想绝缘介质。

$$
\frac{\partial\rho}{\partial t}=-\nabla\cdot\vec j=-\nabla\cdot(\gamma\vec E)=-\frac\gamma\varepsilon\nabla\cdot\vec D=-\frac\gamma\varepsilon\rho,\qquad \text{则}\ \rho(t)=\rho(0)\,e^{-\frac\gamma\varepsilon t}
$$

导体中，电荷密度衰减很快 $\to$ 电荷仅分布于表面。2 种情况：

$$
\left\{\begin{aligned}{}&\gamma\sim0\ (\text{绝缘体}):\ \rho(0)=0,\ \text{不放电荷}\\ {}&\gamma\gg\varepsilon\omega:\ \text{衰减快}\end{aligned}\right.
$$

**定态电磁波** $\to$ 响应与频率有关：

![图 17](/posts/electrodynamics-note/fig_17.png)

![图 190](/posts/electrodynamics-note/fig_190.png)

![图 191](/posts/electrodynamics-note/fig_191.png)

令 $k^2\equiv\omega^2\mu\varepsilon+i\omega\mu\gamma$，则有

> **【Helmholtz 方程】**
> 
> $$\left\{\begin{aligned}{}&(\nabla^2+k^2)\vec E=0\\ {}&\nabla\cdot\vec E=0\\ {}&\vec B=-\frac i\omega\nabla\times\vec E\end{aligned}\right. \qquad\qquad \left\{\begin{aligned}{}&(\nabla^2+k^2)\vec B=0\\ {}&\nabla\cdot\vec B=0\\ {}&\vec E=\frac{1}{\mu(\gamma-i\omega\varepsilon)}\nabla\times\vec B\end{aligned}\right.$$
>

也可将 $\vec E$、$\vec B$ 地位交换，两者并不独立。导体电导率 $\gamma$ 可吸收到 $\varepsilon$ 的虚部：$\varepsilon\to\varepsilon+i\dfrac\gamma\omega$。

**猜解**：

![图 192](/posts/electrodynamics-note/fig_192.png)

$$
\vec k\cdot\vec k\equiv k^2=\omega^2\mu\varepsilon+i\omega\mu\gamma
$$

$\vec k=\vec k_R+i\vec k_I$：$\vec k$ 现在可以为复数，振幅也可为复数。

$$
t-\frac{\vec k}{\omega}\cdot\vec r=t-\frac{\hat n\cdot\vec r}{v},\qquad \text{令 }\hat n=\frac{\vec k}{k},\ v=\omega/k\ \text{即可}
$$

$\vec E_0$、$\vec B_0$：复振幅，$E_{0n}=\|E_{0n}\|e^{i\delta_{En}}$，$B_{0n}=\|B_{0n}\|e^{i\delta_{Bn}}$（$n=1,2,3$ 三分量）。从而

![图 193](/posts/electrodynamics-note/fig_193.png)

**Note**：

- 给定时刻 $t$，等相面与 $\vec k_R$ 垂直：$\vec k_R\cdot\vec r=\vec k_R\cdot(\vec r+\vec r_\perp)\ \to\ \vec r_\perp\cdot\vec k_R=0$。

- 等相面以 $v_\varphi=\omega/k_R$ 沿 $\vec k_R$ 方向运动：$v_\varphi=\dfrac{\vec r_2-\vec r_1}{t_2-t_1}\cdot\dfrac{\vec k_R}{k_R}$。

相位相同 $\to$ $-\omega t_1+\vec k_R\cdot\vec r_1=-\omega t_2+\vec k_R\cdot\vec r_2$，则

$$
1=\frac{\vec k_R}{\omega}\cdot\frac{\vec r_2-\vec r_1}{t_2-t_1}=\frac{k_R}{\omega}\frac{\vec k_R}{k_R}\cdot\frac{\vec r_2-\vec r_1}{t_2-t_1}=\frac{k_R}{\omega}v_\varphi .
$$

$\vec k_I=0$：等相面即**等值面**；分量振幅为 $\|E_{0n}\|e^{-\vec k_I\cdot\vec r}$，相位因子 $e^{i(\vec k_R\cdot\vec r-\omega t+\delta_{En})}$。$\vec E$ 完全相同。

$\vec k_I\neq0$：**等值区域**

$$
\left\{\begin{aligned}\vec k_R\cdot\vec r&=\text{Const}\\ \vec k_I\cdot\vec r&=\text{Const}\end{aligned}\right.\ \to\ \text{一般为一条线}
$$

沿 $\vec k_I$ 方向 $\|E_{0n}\|e^{-\vec k_I\cdot\vec r}$，振幅衰减最快。

**波矢**：$\vec k_R$ 位相传播方向；$\vec k_I$ 衰减最大方向。

由于

$$
k^2=\omega^2\mu\varepsilon+i\omega\mu\gamma=\vec k\cdot\vec k=\underbrace{(k_R^2-k_I^2)}_{=\ \omega^2\mu\varepsilon}+\underbrace{2i\vec k_R\cdot\vec k_I}_{=\ i\omega\mu\gamma} ,
$$

则总有 $\vec k_R\cdot\vec k_I>0$，沿相位传播方向振幅必定衰减。

对绝缘介质 $\gamma=0$，$k_I=0$：无吸收，能量不损耗。

**穿透深度** $\delta$：

$$
\delta=\frac{k_R}{\vec k_I\cdot\vec k_R}=\frac{2k_R}{\omega\mu\gamma}
$$

$k_I$ 与 $\omega$ 有关 $\to$ 反映物质对某种频率电磁波的吸收。

**振幅**：复振幅 $\vec E_0$、$\vec B_0$ 有

$$
\vec k\cdot\vec E_0=0,\qquad \vec B_0=\frac{\vec k}{\omega}\times\vec E_0
$$

$k_I=0$：$\vec k$、$\vec E_0$、$\vec B_0$ 成右手关系，$B_0=\dfrac k\omega E_0$，**$\vec B$、$\vec E$ 同位相**。

$k_I\neq0$：右手关系不成立，$\vec B$、$\vec E$ 不同位相。

$$
\vec k=\vec k_R+i\vec k_I,\qquad \vec E_0=\vec E_{0R}+i\vec E_{0I},\qquad \vec B_0=\vec B_{0R}+i\vec B_{0I}
$$

这样再写出 $\vec k\cdot\vec E_0=0$，$\vec B_0=\dfrac{\vec k}{\omega}\times\vec E_0$，则关系复杂。

### 偏振

暂且只考虑电磁波 $\vec k$ 为实的情况。$\vec k$ 为实，令 $\vec k=k\vec e_z$。由于 $\vec B_0=\frac1\omega\vec k\times\vec E_0$，则分析 $\vec E_0$ 即可。则 $\vec E_0$ 在 $x$、$y$ 平面：

$$
\vec E_0=\|E_{0x}\|e^{i(kz-\omega t+\delta_{Ex})}\vec e_x+\|E_{0y}\|e^{i(kz-\omega t+\delta_{Ey})}\vec e_y
$$

分析实部：

$$
\left\{\begin{aligned}\mathrm{Re}(E_{0x})&=\|E_{0x}\|\cos(kz-\omega t+\delta_{Ex})\\ \mathrm{Re}(E_{0y})&=\|E_{0y}\|\cos(kz-\omega t+\delta_{Ey})\end{aligned}\right.
$$

![图 18](/posts/electrodynamics-note/fig_18.png)

> **【偏振】**
> 
> $$\left\{\begin{aligned} &\delta_{Ex}-\delta_{Ey}=0\ \text{or}\ \pi && \text{线偏振}\\ {}&\|E_{0x}\|=\|E_{0y}\|,\quad \delta_{Ex}-\delta_{Ey}=\begin{cases}\pi/2&\text{左旋}\\ 3\pi/2&\text{右旋}\\ \text{不固定}&\text{自然光}\end{cases}\\ {}&\text{otherwise} && \text{椭圆} \end{aligned}\right.$$
>

### 能量密度、能流密度

$$
w_e=\frac12\varepsilon\vec E_R\cdot\vec E_R,\qquad w_m=\frac1{2\mu}\vec B_R\cdot\vec B_R,\qquad \vec S=\frac1\mu\vec E_R\times\vec B_R
$$

实际电磁场默认为实部。

**具体计算**：

![图 194](/posts/electrodynamics-note/fig_194.png)

![图 195](/posts/electrodynamics-note/fig_195.png)

我们更关心**时间平均效应**：

$$
\overline{\cos^2(\vec k_R\cdot\vec r-\omega t+\delta_{Ei})}=\overline{\cos^2(\vec k_R\cdot\vec r-\omega t+\delta_{Bi})}=\frac12
$$

$$
\overline{\cos(\vec k_R\cdot\vec r-\omega t+\delta_{En})\cos(\vec k_R\cdot\vec r-\omega t+\delta_{Bm})}=\frac12\cos(\delta_{En}-\delta_{Bm})
$$

从而

$$
\overline{\vec E_R\cdot\vec E_R}=\frac12\sum_{n=1}^3\|E_{0n}\|^2e^{-2\vec k_I\cdot\vec r}=\frac12\mathrm{Re}(\vec E\cdot\vec E^*),
$$

$$
\overline{\vec B_R\cdot\vec B_R}=\frac12\mathrm{Re}(\vec B\cdot\vec B^*),\qquad \overline{\vec E_R\times\vec B_R}=\frac12\mathrm{Re}(\vec E\times\vec B^*)
$$

![图 196](/posts/electrodynamics-note/fig_196.png)

对绝缘体 $\vec k=\vec k^*$，$\vec k\cdot\vec E=0$，则 $\overline{w_e}=\overline{w_m}$；对导体 $\overline{w_e}\neq\overline{w_m}$。

![图 197](/posts/electrodynamics-note/fig_197.png)

## 3.3　电磁波在界面上的反射 & 折射

**边界条件**

入射波：$\vec A_1=\vec A_{10}e^{i(\vec k_1\cdot\vec r-\omega t)}$；折射波：2，$\omega_2$；反射波：3，$\omega_3$。$\vec A\subset(\vec E,\vec H)$。

$$
k_{2R}^2-k_{2I}^2=\mu_2\varepsilon_2\omega_2^2,\qquad \vec k_{2R}\cdot\vec k_{2I}=\frac12\omega_2\mu_2\gamma_2
$$

![图 19](/posts/electrodynamics-note/fig_19.png)

已知：$\underbrace{\vec k_1,\omega,\vec A_{10}}_{\text{入射波}}$，$\underbrace{\mu_1,\varepsilon_1,\gamma_1,\mu_2,\varepsilon_2,\gamma_2}_{\text{2 种介质}}$； 需求：$\underbrace{\vec k_2,\vec k_3,\omega_2,\omega_3,\vec A_{20},\vec A_{30}}_{\text{反射、折射波}}$。

边条件：

$$
\hat n\times(\vec E_2-\vec E_1)=0,\qquad \hat n\times(\vec H_2-\vec H_1)=\vec i_c,\qquad \hat n\cdot(\vec D_2-\vec D_1)=\sigma_f,\qquad \hat n\cdot(\vec B_2-\vec B_1)=0
$$

令 $\vec i_c=0$，$\sigma_f=0$，则 $\hat n\times(\vec A_1+\vec A_3)=\hat n\times\vec A_2$：

$$
\hat n\times\big[\vec A_{10}e^{i(k_{1x}x+k_{1y}y-\omega t)}+\vec A_{30}e^{i(k_{3x}x+k_{3y}y-\omega_3t)}\big]=\hat n\times\vec A_{20}e^{i(k_{2x}x+k_{2y}y-\omega_2t)}\qquad\forall(x,y,t)
$$

![图 198](/posts/electrodynamics-note/fig_198.png)

前三式：相位；$k_{2x}$、$k_{2y}$：也不可以沿 $x$、$y$ 平面衰减，无 $z$ 方向。

**反射波**：$\omega_3=\omega$，$k_3=k_1$（无虚部），$k_{3x}=k_{1x}$，$\theta_1=\theta_3$。

![图 20](/posts/electrodynamics-note/fig_20.png)

**透射波**：$\omega_2=\omega$，

$$
\left\{\begin{aligned}k_{2Rx}&=\sqrt{\mu_1\varepsilon_1}\,\omega\sin\theta,\quad k_{2Ix}=0\\ k_{2Ry}&=k_{2Iy}=0\end{aligned}\right.\qquad\text{缺 }z\text{ 方向信息。}
$$

（类似 $k_3=k_1$）我们有

$$
\left\{\begin{aligned}{}&k_{2R}^2-k_{2I}^2=\mu_2\varepsilon_2\omega_2^2\\ {}&\vec k_{2R}\cdot\vec k_{2I}=\frac12\omega_2\mu_2\gamma_2\end{aligned}\right.\qquad\text{用于协助 $z$ 方向 $\vec k$ 的确定}
$$

![图 199](/posts/electrodynamics-note/fig_199.png)

$\to$ 由此便可解 $k_{2Rz},k_{2Iz}\in\mathbb R$：

![图 200](/posts/electrodynamics-note/fig_200.png)

### 绝缘介质中的透射波

若介质 2 不导电，$\gamma_2=0$，则 $n\equiv\sqrt{\mu_r\varepsilon_r}=c\sqrt{\mu\varepsilon}$（折射率），

$$
k_2=\sqrt{\mu_2\varepsilon_2}\,\omega=\frac{n_2}{c}\omega,\qquad \frac{k_2}{k_1}=\frac{n_2}{n_1}
$$

![图 201](/posts/electrodynamics-note/fig_201.png)

① $\mu_2\varepsilon_2\geq\mu_1\varepsilon_1\Rightarrow n_2\geq n_1$，光疏 $\to$ 光密：

$$
k_{2Rz}=\omega\sqrt{\mu_2\varepsilon_2-\mu_1\varepsilon_1\sin^2\theta_1},\qquad k_{2Iz}=0\qquad\text{无衰减}
$$

有**折射定律** $n_2\sin\theta_2=n_1\sin\theta_1$。

② $\mu_2\varepsilon_2<\mu_1\varepsilon_1\Rightarrow n_2< n_1$，光密 $\to$ 光疏：

$$
k_{2Rz}=\omega\sqrt{\mu_2\varepsilon_2-\mu_1\varepsilon_1\sin^2\theta_1},\qquad k_{2Iz}=0\qquad\text{无衰减}
$$

而 $\sin\theta_1>\sqrt{\dfrac{\mu_2\varepsilon_2}{\mu_1\varepsilon_1}}=\dfrac{n_2}{n_1}$ 时，

![图 202](/posts/electrodynamics-note/fig_202.png)

从而透射波

![图 203](/posts/electrodynamics-note/fig_203.png)

> **【全反射时的透射波】**
> 
> $$\vec A_2=\vec A_{20}\,e^{-\omega\sqrt{\mu_1\varepsilon_1\sin^2\theta_1-\mu_2\varepsilon_2}\,z}\,e^{i(\sqrt{\mu_1\varepsilon_1}\,\omega\sin\theta_1x-\omega t)}$$
>

### 导电介质中的透射波

$\gamma\neq0$，透射波 $\vec A_2=\vec A_{20}e^{-k_{2Iz}z}e^{i(k_{2Rx}x+k_{2Rz}z-\omega t)}$。

$$
k_{2Rx}=\sqrt{\mu_1\varepsilon_1}\,\omega\sin\theta_1,\qquad k_{2Ix}=0,\qquad k_{2Ry}=k_{2Iy}=0
$$

这是之前一般讨论的结论：

>
> $$\begin{aligned} k_{2Rz}&=\frac1{\sqrt2}\sqrt{(\mu_2\varepsilon_2-\mu_1\varepsilon_1\sin^2\theta_1)\omega^2+\sqrt{(\mu_2\varepsilon_2-\mu_1\varepsilon_1\sin^2\theta_1)^2\omega^4+\mu_2^2\gamma_2^2\omega^2}}\\ k_{2Iz}&=\frac{\omega\mu_2\gamma_2}{\sqrt2\sqrt{(\mu_2\varepsilon_2-\mu_1\varepsilon_1\sin^2\theta_1)\omega^2+\sqrt{(\mu_2\varepsilon_2-\mu_1\varepsilon_1\sin^2\theta_1)^2\omega^4+\mu_2^2\gamma_2^2\omega^2}}} \end{aligned}$$
>

等相面沿上述求出的 $\vec k_{2R}=k_{2Rx}\vec e_x+k_{2Rz}\vec e_z$ 方向传播；频率 $\omega$，速率

$$
v=\frac{\omega}{k_{2R}}=\frac{\omega}{\sqrt{k_{2Rx}^2+k_{2Rz}^2}} .
$$

由于 $\vec k_{2I}=k_{2Iz}\vec e_z$，故振幅仅在 $z$ 方向有衰减。

### 反射透射波的振幅

分两种情形：

![图 21](/posts/electrodynamics-note/fig_21.png)

![图 204](/posts/electrodynamics-note/fig_204.png)

$\vec B$ 并不独立于 $\vec E$：

$$
\vec B_{30}=\frac{\vec k_3}{\omega}\times\vec E_{30},\qquad \vec B_{20}=\frac{\vec k_2}{\omega}\times\vec E_{20}
$$

**电场在平面内**

$$
\vec E_{10}=E_{10}(\vec e_x\cos\theta_1-\vec e_z\sin\theta_1),\qquad \vec B_{10}=\frac{\vec k_1}{\omega}\times\vec E_{10}=\frac{k_1}{\omega}E_{10}\vec e_y
$$

由边条件 $\vec E_{10t}+\vec E_{30t}=\vec E_{20t}$，$\vec H_{10t}+\vec H_{30t}=\vec H_{20t}$，则

![图 205](/posts/electrodynamics-note/fig_205.png)

第一行：$x$-$y$ 平面 $\vec E$；第二行：$x$-$y$ 平面 $\vec H$。

①：

![图 206](/posts/electrodynamics-note/fig_206.png)

而 $E_{30y}=E_{20y}$ $\to$ $E_{30y}=E_{20y}=0$ $\to$ $B_{30x}=B_{20x}=0$。

令：

![图 207](/posts/electrodynamics-note/fig_207.png)

折射波 $\vec e_{2\parallel}$ 也可能是复数。看成入射平面内与光线传播方向垂直方向的单位矢量。“$\parallel$”表示在入射平面内。

![图 22](/posts/electrodynamics-note/fig_22.png)

则（$E_{20y}=0$）

![图 208](/posts/electrodynamics-note/fig_208.png)

②：

$$
\to\ \frac{\mu_1}{\mu_2}\frac{k_2^2}{k_1k_{2z}}E_{20x}+\frac1{\cos\theta_1}E_{30x}=E_{10},\qquad E_{20x}-E_{30x}=E_{10}\cos\theta_1
$$

![图 209](/posts/electrodynamics-note/fig_209.png)

从而

>
> $$\vec E_{20\parallel}=\frac{2\cos\theta_1}{\frac{k_{2z}}{k_2}+\frac{k_2\mu_1}{k_1\mu_2}\cos\theta_1}E_{10\parallel}\vec e_{2\parallel},\qquad \vec E_{30\parallel}=\frac{-\frac{k_{2z}}{k_2}+\frac{k_2\mu_1}{k_1\mu_2}\cos\theta_1}{\frac{k_{2z}}{k_2}+\frac{k_2\mu_1}{k_1\mu_2}\cos\theta_1}E_{10}\vec e_{3\parallel}$$
>

当 $\gamma_2=0$，$\mu_1=\mu_2$ 时：

$$
E_{20\parallel}=\frac{2\sin\theta_2\cos\theta_1}{\sin\theta_2\cos\theta_2+\sin\theta_1\cos\theta_1}E_{10\parallel},
$$

$$
E_{30\parallel}=\frac{\tan(\theta_1-\theta_2)}{\tan(\theta_1+\theta_2)}E_{10\parallel}=\frac{-\sin\theta_2\cos\theta_2+\sin\theta_1\cos\theta_1}{\sin\theta_2\cos\theta_2+\sin\theta_1\cos\theta_1}E_{10\parallel}
$$

对于 $E_{30\parallel}=\dfrac{\tan(\theta_1-\theta_2)}{\tan(\theta_1+\theta_2)}E_{10\parallel}$：

![图 210](/posts/electrodynamics-note/fig_210.png)

后两种反号情形：半波损失。

对于

$$
E_{20\parallel}=\frac{2\cos\theta_1\sin\theta_2}{\sin(\theta_1+\theta_2)\cos(\theta_1-\theta_2)}E_{10\parallel}=\begin{cases}\dfrac{2n_1}{n_1+n_2}&\theta_1\to0\\ 0&\theta_1\to\dfrac\pi2\end{cases}\qquad\text{无半波损失}
$$

对于 $\vec E_{10}=E_{10}\vec e_2$，$\vec B_{10}=\dfrac{\vec k_1}{\omega}\times\vec E_{10}=-\dfrac{k_1}{\omega}E_{10}\vec e_{1\parallel}$，有

>
> $$E_{20\perp}=\frac{2}{1+\frac{\mu_1k_{2z}}{\mu_2k_1\cos\theta_1}}E_{10\perp},\qquad E_{30\perp}=\frac{1-\frac{\mu_1k_{2z}}{\mu_2k_1\cos\theta_1}}{1+\frac{\mu_1k_{2z}}{\mu_2k_1\cos\theta_1}}E_{10\perp}$$
>

$\gamma_2=0$，$\mu_1=\mu_2$。反射波：

![图 211](/posts/electrodynamics-note/fig_211.png)

透射波：

![图 212](/posts/electrodynamics-note/fig_212.png)

$\vec E_{30}$ 反射波，$\theta_1=0$：右旋 $\Leftrightarrow$ 左旋。$\vec E_{20}$ 透射波，$\theta_1=0$：旋光性不变。

### 反射透射波的能流

$$
\overline{\vec S}=\frac1{2\mu\omega}\mathrm{Re}\big[\vec k(\vec E\cdot\vec E^*)-\vec E(\vec k\cdot\vec E^*)\big]
$$

$\hookrightarrow$ 对入射波（$\vec k_1=\vec k_1^*$，$\vec k_1\cdot\vec E_{10}=0$）：

![图 213](/posts/electrodynamics-note/fig_213.png)

$$
\overline{\vec S_{1\parallel}}=\frac{\vec k_1}{2\mu\omega}E_{10\parallel}E_{10\parallel}^*,\qquad \overline{\vec S_{1\perp}}=\frac{\vec k_1}{2\mu\omega}E_{10\perp}E_{10\perp}^*
$$

反射波：$\overline{\vec S_3}=\overline{\vec S_{3\parallel}}+\overline{\vec S_{3\perp}}=\dfrac{\vec k_3}{2\mu_1\omega}(\cdots)$

透射波：

![图 214](/posts/electrodynamics-note/fig_214.png)

$\vec E_{2\parallel}$、$\vec E_{2\perp}$ 无下标 0，因为可能涉及振幅的衰减。

取 $z=0$ 上一个小面元 $\Delta\vec S=\Delta S\vec e_3$（仅考虑界面）：

![图 215](/posts/electrodynamics-note/fig_215.png)

>
> $$R_\perp+D_\perp=1\qquad\text{能量守恒}$$
>

为凑出能量守恒（箭头指向上面“有点留在 $\parallel$ 处”的项）。类似的，

![图 216](/posts/electrodynamics-note/fig_216.png)

## 3.4　谐振腔

良导体构成一定边界 $\to$ 其中电磁波。

$$
(\nabla^2+k^2)\vec E=0,\qquad \nabla\cdot\vec E=0,\qquad \vec B=-\frac i\omega\nabla\times\vec E,\qquad k^2=\omega^2\mu\varepsilon
$$

边界 $\gamma\gg1$，电磁波只能进入导体很浅，则

$$
\left\{\begin{aligned}\hat n\times\vec E&=0\\ \hat n\times\vec H&=\vec i_c\\ \hat n\cdot\vec D&=\sigma_f\\ \hat n\cdot\vec B&=0\end{aligned}\right.
$$

**导体表面**：$\vec E$ 垂直于表面，$\vec B$ 与表面相切。

**矩形谐振腔**：$u\in\{E_x,E_y,E_z\}$ 指代任一分量。

$$
\nabla^2u+k^2u=0,\qquad \text{分离变量法}\ u=XYZ
$$

$$
X''+k_x^2X=0,\quad Y''+k_y^2Y=0,\quad Z''+k_z^2Z=0,\qquad k^2=k_x^2+k_y^2+k_z^2,
$$

$$
\text{本征解}\ u=\prod_{i=1}^3(C_i\cos k_ix_i+D_i\sin k_ix_i)
$$

边条件

$$
\left\{\begin{aligned}E_x\big|_{y=0}&=0\\ E_x\big|_{z=0}&=0\end{aligned}\right.\ \to\ E_x=(A_1\cos k_xx+A_1'\sin k_xx)\sin k_yy\sin k_zz
$$

类似的 $\to$

$$
E_y=\sin k_xx\,(A_2\cos k_yy+A_2'\sin k_yy)\sin k_zz,\qquad E_z=\sin k_xx\sin k_yy\,(A_3\cos k_zz+A_3'\sin k_zz)
$$

由 $\nabla\cdot\vec E=0$ 得 $A_1'=A_2'=A_3'=0$，$k_xA_1+k_yA_2+k_zA_3=0$。$\to$ 再由 $x=L_1$，$y=L_2$，$z=L_3$ 的边条件得

![图 217](/posts/electrodynamics-note/fig_217.png)

$(m,n,p)$ 给定一种腔内的本征振荡。对应频率：

> **【谐振腔本征频率】**
> 
> $$\omega_{mnp}=\frac{\pi}{\sqrt{\mu\varepsilon}}\sqrt{\Big(\frac m{L_1}\Big)^2+\Big(\frac n{L_2}\Big)^2+\Big(\frac p{L_3}\Big)^2},$$
> 
> $$\lambda_{mnp}=\frac{2\pi}{\omega_{mnp}\sqrt{\mu\varepsilon}}=\frac{2}{\sqrt{\Big(\frac m{L_1}\Big)^2+\Big(\frac n{L_2}\Big)^2+\Big(\frac p{L_3}\Big)^2}}$$
>

腔内最低频非 0 电磁波：$(110)$、$(101)$、$(011)$。波长与腔长同数量级。\[有 2 个 0 则 $E_x,E_y,E_z$ 均为 0\]

## 3.5　电磁波的定向传播

（$z$ 方向无限长，不妨令 $z$ 方向为简谐）

平面波：

![图 218](/posts/electrodynamics-note/fig_218.png)

$$
\nabla=\nabla_{xy}+\frac{\partial}{\partial z}\vec e_z,
$$

$$
\vec E=[\vec E_z(x,y)+\vec E_t(x,y)]e^{ik_zz},\quad \vec B=[\vec B_z(x,y)+\vec B_t(x,y)]e^{ik_zz}\quad(\text{分为 $z$、$x$-$y$ 方向})
$$

![图 219](/posts/electrodynamics-note/fig_219.png)

$$
\text{管壁电流}\quad \vec i_c=\hat n\times\vec H=\frac1\mu\hat n\times\vec B=\frac1\mu\hat n\times(\vec B_t+\vec B_z)e^{i(k_zz-\omega t)},
$$

$$
\text{管壁电荷}\quad \sigma_f=\hat n\cdot\vec D=\varepsilon\hat n\cdot\vec E=\varepsilon\hat n\cdot\vec E_te^{i(k_zz-\omega t)}
$$

将 $z$ 分量单独提出，讨论

$$
\left\{\begin{aligned}&E_z=B_z=0&&\text{TEM 波}\\ &E_z=0,\ B_z\neq0&&\text{TE 波}\\ &B_z=0,\ E_z\neq0&&\text{TM 波}\end{aligned}\right.\qquad\text{（将 3 种叠加即可）}
$$

**TEM 波**：令 $B_z=E_z=0$，则方程变为

![图 220](/posts/electrodynamics-note/fig_220.png)

$$
\vec E_t=-\nabla_{xy}\phi_t,\qquad \nabla_{xy}^2\phi_t=0,\qquad \phi_t\big|_{\text{边界}}=\text{Const}
$$

- 若中空：$\phi_t=\text{Const}$ 恒为解 $\to$ $\vec E_t=\vec B_t=0$。

- 若不中空：若内外电势相同，$\phi_t=\text{Const}$ 恒为解；电势不同 $\to$ 2D 静电问题。

$z$ 一定，$\vec E$：2 维势场，$\phi_t$ 在边界等势。

![图 221](/posts/electrodynamics-note/fig_221.png)

从而有 $\vec i_c=\dfrac{k_z}{\mu\varepsilon\omega}\sigma_f\vec e_z$。

### TE 波

$E_z=0$。方程为

![图 222](/posts/electrodynamics-note/fig_222.png)

$$
\left\{\begin{aligned}\nabla_{xy}\cdot\vec E_t+ik_zE_z&=0\\ \nabla_{xy}\cdot\vec B_t+ik_zB_z&=0\end{aligned}\right.
$$

得

![图 223](/posts/electrodynamics-note/fig_223.png)

![图 224](/posts/electrodynamics-note/fig_224.png)

则

![图 225](/posts/electrodynamics-note/fig_225.png)

从而

$$
\vec B_t=\frac{i}{\mu\varepsilon\omega}\frac{1}{\frac{\omega}{k_z}-\frac{k_z}{\mu\varepsilon\omega}}\nabla_{xy}B_z=\frac{ik_z}{\mu\varepsilon\omega^2-k_z^2}\nabla_{xy}B_z
$$

![图 226](/posts/electrodynamics-note/fig_226.png)

$$
\nabla_{xy}\cdot\vec B_t=-ik_zB_z\ \to\ \frac{ik_z}{\mu\varepsilon\omega^2-k_z^2}\nabla_{xy}^2B_z=-ik_zB_z\ \to\ \underbrace{(\nabla_{xy}^2+\mu\varepsilon\omega^2-k_z^2)B_z=0}_{B_z\text{ 方程}}
$$

改为 $B_z$ 边条件：

$$
\hat n\times\vec E_t\big|_{\text{边界}}=\frac{-i\omega}{\mu\varepsilon\omega^2-k_z^2}\hat n\cdot\nabla_{xy}B_z\big|_{\text{边界}}=0\ \to\ \boxed{\frac{\partial B_z}{\partial n}\Big|_{\text{边界}}=0}
$$

$$
k_z=\sqrt{\mu\varepsilon\omega^2-k_x^2-k_y^2}\geq0\ \Rightarrow\ \text{截止频率}\ \omega_c=\sqrt{\frac{k_x^2+k_y^2}{\mu\varepsilon}}
$$

![图 227](/posts/electrodynamics-note/fig_227.png)

**e.g. 矩形波导**

因为**中空**，故无 TEM 波。

TE 波：$(\nabla_{xy}^2+\mu\varepsilon\omega^2-k_z^2)B_z=0$，边条件 $\dfrac{\partial B_z}{\partial n}\Big|_{\text{边界}}=0$ $\to$

$$
\frac{\partial B_z}{\partial x}\Big|_{x=0}=\frac{\partial B_z}{\partial x}\Big|_{x=a}=0,\qquad \frac{\partial B_z}{\partial y}\Big|_{y=0}=\frac{\partial B_z}{\partial y}\Big|_{y=b}=0
$$

$$
B_z=A\cos k_xx\cos k_yy,\qquad k_xa=m\pi,\quad k_yb=n\pi,\qquad m,n=0,1,2,\cdots
$$

$$
\Big(\frac{m\pi}{a}\Big)^2+\Big(\frac{n\pi}{b}\Big)^2=\omega^2\mu\varepsilon-k_z^2
$$

> **【截止频率】**
> 
> $$\omega_c=\frac{1}{\sqrt{\mu\varepsilon}}\sqrt{\Big(\frac{m\pi}{a}\Big)^2+\Big(\frac{n\pi}{b}\Big)^2},\qquad \omega\geq\omega_c,\qquad \lambda\leq\lambda_c=\frac{2\pi}{\sqrt{\mu\varepsilon}\,\omega_c}$$
>

对 $(m,n)$ 模式的 TM 波。

同轴电缆中出现**静态场**：TEM；波导管中出现**驻波场**：TE、TM。

### 电磁波的几何光学极限

波动光学的几何光学近似：

![图 228](/posts/electrodynamics-note/fig_228.png)

假设有

$$
\vec E(\vec r,t)=\vec C(\vec r)e^{i\Phi(\vec r)-i\omega t},\qquad \vec B(\vec r,t)=\vec C'(\vec r)e^{i\Phi(\vec r)-i\omega t}
$$

形式的解（定态电磁波解，对 $t$ 的依赖体现为 $e^{-i\omega t}$）。由于 $\nabla\times\vec E=-\dfrac{\partial\vec B}{\partial t}$，

$$
\vec B(\vec r,t)=\frac1\omega\big[-i\nabla\times\vec C+(\nabla\Phi)\times\vec C\big]e^{i\Phi(\vec r)-i\omega t},\qquad \nabla\cdot\vec C=-(\nabla\ln\varepsilon)\cdot\vec C,\quad (\nabla\Phi)\cdot\vec C=0
$$

**波动方程的几何光学近似**

对非均匀介质，电磁波传播能否有轨迹？讨论 $\varepsilon=\varepsilon(\vec r)$、$\mu$ 为常数的情形：

![图 229](/posts/electrodynamics-note/fig_229.png)

$$
\nabla\times\vec E=-\frac{\partial\vec B}{\partial t},\qquad \nabla\cdot\vec E=-(\nabla\ln\varepsilon)\cdot\vec E,\qquad v^2=\frac1{\mu\varepsilon}=\frac{c^2}{n^2(\vec r)}
$$

一般定态波

$$
\vec E(\vec r,t)=\vec C(\vec r)e^{i\Phi(\vec r)-i\omega t},\qquad \vec B(\vec r,t)=\vec C'(\vec r)e^{i\Phi(\vec r)-i\omega t}\qquad(\text{为何取位相一样})
$$

$\vec C$、$\vec C'$、$\Phi$ 均为实函数，$\omega\vec C'=(\nabla\Phi)\times\vec C$（?）。

![图 230](/posts/electrodynamics-note/fig_230.png)

$$
\Downarrow\qquad \text{Re}:\ \nabla\cdot\vec C=-(\nabla\ln\varepsilon)\cdot\vec C,\qquad \text{Im}:\ (\nabla\Phi)\cdot\vec C=0
$$

$$
\nabla^2\vec E-\frac1{v^2}\frac{\partial^2}{\partial t^2}\vec E=-\nabla\big[(\nabla\ln\varepsilon)\cdot\vec E\big]\ \downarrow
$$

![图 231](/posts/electrodynamics-note/fig_231.png)

从而

![图 232](/posts/electrodynamics-note/fig_232.png)

再由 $\vec C\cdot\nabla\Phi=0$：

$$
\nabla\cdot(C^2\nabla\Phi)=\nabla\Phi\cdot\nabla C^2+C^2\nabla^2\Phi=0
$$

现在得

$$
\left\{\begin{aligned}{}&\nabla^2\vec C-\vec C(\nabla\Phi)\cdot\nabla\Phi+\vec C\frac{\omega^2n^2}{c^2}=\nabla(\nabla\cdot\vec C)\\ {}&\nabla\cdot(C^2\nabla\Phi)=0\end{aligned}\right.
$$

$$
\overline{\vec S}=\frac1{2\mu}\mathrm{Re}(\vec E\times\vec B^*)=\frac1{2\mu\omega}\mathrm{Re}\big\{\vec C\times\big[i\nabla\times\vec C+(\nabla\Phi)\times\vec C\big]\big\}=\frac{C^2\nabla\Phi}{2\mu\omega}
$$

从而 $\nabla\cdot\overline{\vec S}=0$，因为 $\nabla\cdot(C^2\nabla\Phi)=0$。

现在得

$$
\left\{\begin{aligned}{}&\nabla^2\vec C-\vec C(\nabla\Phi)\cdot\nabla\Phi+\vec C\frac{\omega^2n^2}{c^2}=\nabla(\nabla\cdot\vec C)\\ {}&\nabla\cdot(C^2\nabla\Phi)=0\end{aligned}\right.
$$

**几何光学近似**：$\vec C$ 随空间变化很慢 $\Rightarrow$

![图 233](/posts/electrodynamics-note/fig_233.png)

电磁波的轨迹定义为由等相面 $\Phi=$ 常数的法线定义的轨迹，用 $s$ 依赖的 $\vec r(s)$ 描述。

$\nabla\Phi\propto$ 等相面法线，$\dfrac{d\vec r}{ds}\propto$ 等相面法线，$s$ 为轨迹长度参量，$\Big|\dfrac{d\vec r}{ds}\Big|=1$。令 $\nabla\Phi=a\dfrac{d\vec r}{ds}$：

$$
a^2=\frac{\omega^2n^2}{c^2}+\frac{\vec C\cdot(\nabla^2\vec C-\nabla\nabla\cdot\vec C)}{C^2}\quad(\text{此式严格给出})\ \Rightarrow\ a=\frac{\omega n}{c}\ \text{近似},\qquad \nabla\Phi=\frac{\omega n}{c}\frac{d\vec r}{ds}
$$

$\vec C\perp\nabla\Phi$ 的条件 $\to$ 得 $\vec C\perp\dfrac{d\vec r}{ds}$。

$$
\vec C'=\frac1\omega\nabla\Phi\times\vec C=\frac nc\frac{d\vec r}{ds}\times\vec C\ \Rightarrow\ \text{得横波条件：$\vec E$、$\vec B$、$\frac{d\vec r}{ds}$ 成右手关系}
$$

对平面波：$\Phi=\vec k\cdot\vec r$，$k^2=\dfrac{\omega^2n^2}{c^2}\ \Rightarrow\ \dfrac{d\vec r}{ds}=\dfrac{\vec k}{k}$。

在光线 $s$ 处：

![图 234](/posts/electrodynamics-note/fig_234.png)

> **【光线方程】**
> 
> $$\frac{d}{ds}\Big(a\frac{d\vec r}{ds}\Big)=\nabla a,\qquad a\simeq\frac{\omega n}{c}$$
>

对均匀介质 $\dfrac{d\vec r}{ds}=\text{Const}$：均匀介质中电磁波走直线。

$$
\Phi(s)=\Phi(\vec r(s))\ \Rightarrow\ \frac{d\Phi}{ds}=\frac{d\vec r}{ds}\cdot\nabla\Phi=a\frac{d\vec r}{ds}\cdot\frac{d\vec r}{ds}=a
$$

由 $\dfrac{d\Phi}{ds}=a$，则 $\Phi(s_2)-\Phi(s_1)=\displaystyle\int_{s_1}^{s_2}ds\,a(\vec r(s))$。 **光程泛函**：

$$
\Phi(\vec r_1,\vec r_2)\equiv\int_{s_1}^{s_2}ds\,a(\vec r(s))=\int_{\vec r_1}^{\vec r_2}\sqrt{d\vec r^2}\,a(\vec r)
$$

**费马原理**：实际电磁波的传播轨迹使光程泛函取极值。

![图 235](/posts/electrodynamics-note/fig_235.png)

从而 $\delta\Phi=0$ 的泛函极值条件 $\Rightarrow$ $\dfrac{d}{ds}\Big(a\dfrac{d\vec r}{ds}\Big)=\nabla a$，$a\simeq\dfrac{\omega n}{c}$。

**Summary**：几何光学如何作为电磁波传播的 0 级近似？

从非均匀介质（仅 $\varepsilon=\varepsilon(\vec r)$，$\mu=\text{Const}$）中的波动方程出发

![图 236](/posts/electrodynamics-note/fig_236.png)

代入**调幅波动解**

$$
\vec E=\vec C(\vec r)e^{i\Phi(\vec r)-i\omega t},\qquad \vec B=\vec C'(\vec r)e^{i\Phi(\vec r)-i\omega t}
$$

代入方程 $\left\{\begin{aligned}\nabla\times\vec E&=-\frac{\partial\vec B}{\partial t}\\ \nabla\cdot\vec E&=-(\nabla\ln\varepsilon)\cdot\vec E\end{aligned}\right.$，得

$$
\vec C'=\frac1\omega\big(-i\nabla\times\vec C+(\nabla\Phi)\times\vec C\big),\qquad \text{(1)}\ \nabla\cdot\vec C=-(\nabla\ln\varepsilon)\cdot\vec C,\qquad \text{(2)}\ (\nabla\Phi)\cdot\vec C=0
$$

代入 $\nabla^2\vec E-\dfrac1{v^2}\dfrac{\partial^2}{\partial t^2}\vec E=-\nabla\big[(\nabla\ln\varepsilon)\cdot\vec E\big]$，从而

![图 237](/posts/electrodynamics-note/fig_237.png)

**几何光学近似**即令 $\vec C$ 随空间变化很缓慢（约去 $\nabla\vec C$、$\nabla\cdot\vec C$ 之类项），则有

![图 238](/posts/electrodynamics-note/fig_238.png)

考虑 $\nabla\Phi\perp\Phi$ 等相面：

$$
\nabla\Phi=a\frac{d\vec r}{ds},\quad ds=\sqrt{d\vec r^2},\qquad \text{则}\ a^2=\frac{\omega^2n^2}{c^2}+\frac{\vec C\cdot(\nabla^2\vec C-\nabla\nabla\cdot\vec C)}{C^2}\ \xrightarrow{\text{近似为}}\ a=\frac{\omega n}{c}
$$

则 $\vec r(s)$ 为**光线轨迹**：在每个 $\vec r(s)$ 处，切矢量与等相面垂直。

想像 $\vec r(s)$ 为经典力学中某一确定的轨迹，可用泛函极值确定？

进一步推出

$$
\frac{d}{ds}\Big(a\frac{d\vec r}{ds}\Big)=\nabla a
$$

**定义光程泛函**：

$$
\Phi(\vec r_1,\vec r_2)=\Phi(s_2)-\Phi(s_1)=\Phi(\vec r_2)-\Phi(\vec r_1)=\int_{s_1}^{s_2}ds\,a(\vec r(s))=\int_{\vec r_1}^{\vec r_2}\sqrt{d\vec r^2}\,a(\vec r)
$$

则

$$
\delta\Phi=0\ \Leftrightarrow\ \frac{d}{ds}\Big(a\frac{d\vec r}{ds}\Big)=\nabla a
$$

## Chap.4　电磁波的辐射

### 4.1　电磁场的矢势 & 标势

![图 239](/posts/electrodynamics-note/fig_239.png)

![图 240](/posts/electrodynamics-note/fig_240.png)

从而

![图 241](/posts/electrodynamics-note/fig_241.png)

选一定条件将规范自由度加以限制：

> **【规范】**
> 
> $$\text{库仑规范}\quad \nabla\cdot\vec A=0;\qquad \text{Lorentz 规范}\quad \nabla\cdot\vec A+\frac1{c^2}\frac{\partial\phi}{\partial t}=0$$
>

$\bigstar$ 引入 $(\vec A,\phi)$ 已经使 $\left\{\begin{aligned}\nabla\cdot\vec B&=0\\ \nabla\times\vec E&=-\frac{\partial\vec B}{\partial t}\end{aligned}\right.$ 完全成立。

其余两条 Maxwell 方程：

![图 242](/posts/electrodynamics-note/fig_242.png)

这两条也满足规范不变性。

**对 Coulomb 规范** $\nabla\cdot\vec A=0$，加条件化简：

![图 243](/posts/electrodynamics-note/fig_243.png)

则

$$
\nabla^2\vec A-\frac1{c^2}\frac{\partial^2\vec A}{\partial t^2}=-\mu_0\vec j+\frac1{c^2}\frac{\partial}{\partial t}\nabla\phi=-\mu_0\vec j^{\,*},\qquad \nabla^2\phi=-\frac{\rho}{\varepsilon_0}
$$

这样标量式与静磁情形一致。

**对 Lorentz 规范** $\nabla\cdot\vec A+\dfrac1{c^2}\dfrac{\partial\phi}{\partial t}=0$：

![图 244](/posts/electrodynamics-note/fig_244.png)

则

> **【Lorentz 规范下的 d’Alembert 方程】**
> 
> $$\nabla^2\vec A-\frac1{c^2}\frac{\partial^2\vec A}{\partial t^2}=-\mu_0\vec j,\qquad \nabla^2\phi-\frac1{c^2}\frac{\partial^2}{\partial t^2}\phi=-\frac{\rho}{\varepsilon_0}$$
>

$c\to\infty$ 时回到静电磁情形；在 SR 中发现满足协变性。

---

## Part.5　电磁波的辐射

期末前心态崩了，某课小测忘记了第二周才想起来，明明当时看到通知前一天晚上还记得很清楚，怎么第二天直接忘记～

anyway，这次是电磁波辐射的相关笔记，主要涉及Lorentz gauge下推迟势的求解，以及当势能变成推迟势后场的中（1/r）项辐射项的出现，以及静电学和电磁辐射中的多极展开。

P.S.翘课一时爽，期末火葬场：（

## 4.2　推迟势

### 4.2.1　非齐次（有源）波动方程的球面波解

**Lorentz 规范**

$$
\nabla^2\varphi(\vec r,t)-\frac{1}{c^2}\frac{\partial^2}{\partial t^2}\varphi(\vec r,t)=-\frac{\rho(\vec r,t)}{\varepsilon_0}
$$

$\downarrow$ **Green 函数法**：在 $\vec r=\vec r\,{}'$ 处有电荷，

$$
\nabla_r^2U(\vec r,\vec r\,{}',t)-\frac{1}{c^2}\frac{\partial^2}{\partial t^2}U(\vec r,\vec r\,{}',t)=-\frac{1}{\varepsilon_0}\delta(\vec r-\vec r\,{}')\rho(\vec r\,{}',t)
$$

$$
\varphi(\vec r,t)=\int d\tau'\,U(\vec r,\vec r\,{}',t)\qquad\text{叠加原理的结果}
$$

$$
U(\vec r,\vec r\,{}',t)=U(R,\vec r\,{}',t),\qquad \vec R=\vec r-\vec r\,{}'=x_i\vec e_i
$$

此处用了对 $\vec r\,{}'$ 点的球对称性质。

从而

![图 245](/posts/electrodynamics-note/fig_245.png)

为了排 $\nabla^2$ 的 $R$ 相关散度项：

$$
\nabla_r^2U(R,\vec r\,{}',t)=\frac1R\frac{\partial^2(RU)}{\partial R^2}
$$

$$
\to\quad \frac1R\frac{\partial^2(RU)}{\partial R^2}-\frac{1}{c^2}\frac{\partial^2U}{\partial t^2}=-\frac{1}{\varepsilon_0}\delta(\vec R)\rho(\vec r\,{}',t)\qquad\text{Green 函数的方程}
$$

在 $R\neq0$ 区域，有

$$
\frac{\partial^2(UR)}{\partial R^2}-\frac{1}{c^2}\frac{\partial^2(UR)}{\partial t^2}=0 ,
$$

则有解

$$
RU(R,\vec r\,{}',t)=f\Big(t-\frac Rc,\vec r\,{}'\Big)+g\Big(t+\frac Rc,\vec r\,{}'\Big).
$$

![图 246](/posts/electrodynamics-note/fig_246.png)

现在考虑与 $R=0$ 点的解的连接（对推迟解感兴趣）。我们将 $\frac1Rf(t-\frac Rc,\vec r\,{}')$ 直接代入方程，考查与 $\delta(\vec R)$ 项的对应：

![图 247](/posts/electrodynamics-note/fig_247.png)

最后一步由 $R\neq0$ 处波动方程 $\big(\frac{\partial^2}{\partial R^2}-\frac{1}{c^2}\frac{\partial^2}{\partial t^2}\big)f=0$。

![图 248](/posts/electrodynamics-note/fig_248.png)

从而

$$
U_1(R,\vec r\,{}';t)=\frac{\rho(\vec r\,{}',t-\frac Rc)}{4\pi\varepsilon_0R}\ \ \text{（推迟势）},\qquad U_2(R,\vec r\,{}';t)=\frac{\rho(\vec r\,{}',t+\frac Rc)}{4\pi\varepsilon_0R}\ \ \text{（超前势）}.
$$

对于给定时刻 $t$，等值面为以 $\vec r\,{}'$ 为球心的球面 $R=|\vec r-\vec r\,{}'|=\text{Const}$，

$$
\to\quad \frac{\rho(\vec r\,{}',t-\frac Rc)}{4\pi\varepsilon_0R}\quad\text{等值}
$$

等值面以速率 $c$ 运动，值的大小按 $\frac1R$ 变化。

- 推迟势：$t-\frac Rc=\text{Const}$。随时间流逝，$t$ 变大，从而 $R$ 以 $c$ 速率变大，对应的值以 $\frac1R$ 衰减。

- 超前势：$t+\frac Rc=\text{Const}$，……

### 4.2.2　Lorentz 规范

$$
\varphi(\vec r,t)=\int d\tau'\,\frac{\rho(\vec r\,{}',t-\frac Rc)}{4\pi\varepsilon_0R}
$$

这是在 $\big(\nabla^2-\frac{1}{c^2}\frac{\partial^2}{\partial t^2}\big)\varphi=-\frac{\rho}{\varepsilon_0}$ 条件下解出的。

Review：Lorentz 规范下有 $\big(\nabla^2-\frac{1}{c^2}\frac{\partial^2}{\partial t^2}\big)\vec A=-\mu_0\vec j$，从而直接有

$$
\vec A(\vec r,t)=\int d\tau'\,\frac{\mu_0\vec j(\vec r\,{}',t-\frac Rc)}{4\pi R}\qquad\text{从分量角度看这肯定对！}
$$

重新导出 Lorentz 规范：（$t^*=t-\frac Rc$）

![图 249](/posts/electrodynamics-note/fig_249.png)

其中 $\nabla t^*+\nabla't^*=0$，并用了 $\nabla\cdot\vec j+\frac{\partial}{\partial t}\rho=0$。 最后一步用了

$$
\varphi(\vec r,t)=\int d\tau'\,U(\vec r\,{}',t^*)=\int d\tau'\,\frac{\rho(\vec r\,{}',t^*)}{4\pi\varepsilon_0R}.
$$

**再来看 Lorentz 规范**

$$
\text{Lorentz 规范：}\quad \begin{aligned} \varphi(\vec r,t)&=\int d\tau'\,\frac{\rho(\vec r\,{}',t-\frac Rc)}{4\pi\varepsilon_0R}\\ \vec A(\vec r,t)&=\int d\tau'\,\frac{\mu_0\vec j(\vec r\,{}',t-\frac Rc)}{4\pi R} \end{aligned}
$$

![图 250](/posts/electrodynamics-note/fig_250.png)

### 4.2.3　光子质量对平方反比律的修正

**若光子有非零质量：**

$$
\Big(\nabla^2-\frac{1}{c^2}\frac{\partial^2}{\partial t^2}-\frac{m_{\text{光子}}^2c^2}{\hbar^2}\Big)\tilde\varphi(\vec r,t)=-\frac{\rho(\vec r,t)}{\varepsilon_0}
$$

（$\frac{m_{\text{光子}}^2c^2}{\hbar^2}$ 项：如何推得？）

$$
\Big(\nabla^2-\frac{1}{c^2}\frac{\partial^2}{\partial t^2}-\frac{m_{\text{光子}}^2c^2}{\hbar^2}\Big)\tilde U(\vec r,\vec r\,{}',t)=-\frac{1}{\varepsilon_0}\delta(\vec R)\rho(\vec r\,{}',t)
$$

同样用 Green 函数方法讨论：

$$
\tilde\varphi(\vec r,t)=\int d\tau'\,\tilde U(\vec r,\vec r\,{}',t),\qquad \tilde U(\vec r,\vec r\,{}',t)=\tilde U(R,\vec r\,{}',t)\quad\text{（仍有对 }\vec r\,{}'\text{ 的球对称性）}
$$

- $m_{\text{光子}}\to0$：有 $\tilde U(R,\vec r\,{}',t)\to U(R,\vec r\,{}',t)=\dfrac{\rho(\vec r\,{}',t\mp\frac Rc)}{4\pi\varepsilon_0R}$。

- $m_{\text{光子}}\neq0$：令 $\tilde U(R,\vec r\,{}',t)=h(R)\dfrac{\rho(\vec r\,{}',t\mp\frac Rc)}{4\pi\varepsilon_0R}$ 为试探解。

来求 $h(R)$，代入方程：

![图 251](/posts/electrodynamics-note/fig_251.png)

$h(0)=1$，从而

$$
\Big\{\frac{\partial^2}{\partial R^2}-\frac{m_{\text{光子}}^2c^2}{\hbar^2}+2\Big[\frac{\partial}{\partial R}\ln\rho\Big(\vec r\,{}',t\mp\frac Rc\Big)\Big]\frac{\partial}{\partial R}\Big\}h(R)=0 .
$$

只有电荷密度不随时间变化才自洽：$h(R)=e^{\pm\frac{c}{\hbar}m_{\text{光子}}R}$；考虑无穷远的边条件，仅有 $h(R)=e^{-\frac c\hbar m_{\text{光子}}R}$ 满足。

从而

$$
\tilde U(\vec r,\vec r\,{}',t)=\frac{\rho(\vec r\,{}')}{4\pi\varepsilon_0R}e^{-\frac c\hbar m_{\text{光子}}R}.
$$

**平方反比律的修正：**

![图 252](/posts/electrodynamics-note/fig_252.png)

远程作用 $\longrightarrow$ 近距作用。历史上，$|\varepsilon|$ 的上限不断下降。

## 4.3　有效光子质量

真空场方程（一般方程）：

![图 253](/posts/electrodynamics-note/fig_253.png)

有规范不变性：$\vec A'=\vec A+\nabla\chi$，$\varphi'=\varphi-\dfrac{\partial\chi}{\partial t}$。

在导电介质中有（介质可能给光子加以质量）：

![图 254](/posts/electrodynamics-note/fig_254.png)

其中 $-\frac{m_{\text{光子}}^2c^2}{\hbar^2}$ 为加入的等效质量；$\nabla^2-\frac{1}{c^2}\frac{\partial^2}{\partial t^2}\to-\frac{p^2}{\hbar^2}+\frac{E^2}{c^2\hbar^2}$。（事实上对应超导体）

将介质方程 & 真空方程对比得

$$
\vec j=-\frac{m^2c^2}{\mu_0\hbar^2}\vec A,\qquad \rho=-\frac{m^2\varepsilon_0c^2}{\hbar^2}\varphi .
$$

介质提供的有效的 $(\rho,\vec j)$，即电磁性能方程。

此时**规范对称性破缺**，且

$$
0=\nabla\cdot\vec j+\frac{\partial\rho}{\partial t}=-\frac{m^2c^2}{\mu_0\hbar^2}\underbrace{\Big[\nabla\cdot\vec A+\mu_0\varepsilon_0\frac{\partial\varphi}{\partial t}\Big]}_{\text{Lorentz 规范}}
$$

不是规范不变的：作 $\vec A'=\vec A+\nabla\chi$，$\varphi'=\varphi-\frac{\partial\chi}{\partial t}$，显然 $\vec j,\rho$ 也变化，从而场 $\vec E,\vec B$ 不可能不变。 ［必须有 Lorentz 规范，否则不守恒］

先在 Lorentz 规范下讨论：介质方程的第 2 项均为 0，变为

![图 255](/posts/electrodynamics-note/fig_255.png)

电磁性能方程

$$
\left\{ \begin{aligned} \vec j&=-\frac{m^2c^2}{\mu_0\hbar^2}\vec A\\ \rho&=-\frac{m^2\varepsilon_0c^2}{\hbar^2}\varphi \end{aligned} \right.
$$

两边作旋度，令 $\vec j=\gamma\vec E$：

$$
-\gamma\frac{\partial\vec B}{\partial t}=\gamma\nabla\times\vec E=\nabla\times\vec j=-\frac{m^2c^2}{\mu_0\hbar^2}\nabla\times\vec A=-\frac{m^2c^2}{\mu_0\hbar^2}\vec B
$$

得 **London 第二方程**

$$
\nabla\times\vec j=-\frac{m^2c^2}{\mu_0\hbar^2}\vec B ,
$$

则

$$
B(t)=B(0)\,e^{\frac{m^2c^2}{\gamma\mu_0\hbar^2}t}.
$$

仅当 $\gamma\to\infty$（**理想导体**），$\vec B$ 才不会无限变大。

再由电荷守恒

$$
\frac{\partial\rho}{\partial t}=-\nabla\cdot\vec j=-\nabla\cdot(\gamma\vec E)=-\frac{\gamma}{\varepsilon_0}\rho ,
$$

得 $\rho(t)=\rho(0)e^{-\frac{\gamma}{\varepsilon_0}t}$。若 $\gamma\neq0$，则电荷很快衰减。 则几乎有 $\rho=0$，从而 $\nabla\cdot\vec j=0$，且 $\varphi=0$（电磁性能），且

$$
\vec E=-\Big(\nabla\varphi+\frac{\partial\vec A}{\partial t}\Big)=\frac{\mu_0\hbar^2}{m^2c^2}\frac{\partial\vec j}{\partial t}\qquad\text{London 第一方程}
$$

再由

$$
\vec j=\gamma\vec E=\frac{\gamma\mu_0\hbar^2}{m^2c^2}\frac{\partial\vec j}{\partial t}\quad\Rightarrow\quad \vec j(t)=\vec j(0)\,e^{\frac{m^2c^2}{\gamma\mu_0\hbar^2}t} ,
$$

除非 $\gamma\to\infty$，否则 $\vec j$ 指数增加。

$$
\xrightarrow{\ \text{有限电流密度}\ }\ \left\{ \begin{aligned} &(1)\ \gamma=\infty: && \vec j(t)=\vec j(0)\quad\text{恒定电流}\\ &(2)\ \vec j(0)=0: && \vec j(t)=0\quad\text{（不讨论这种情形）} \end{aligned} \right.
$$

从而 $\vec E=0$，$\dfrac{\partial\vec j}{\partial t}=0$。

由于 $\dfrac{\partial\vec j}{\partial t}=0$，$\vec j=-\dfrac{m^2c^2}{\mu_0\hbar^2}\vec A$，则有

$$
\Big(\nabla^2-\frac{1}{c^2}\frac{\partial^2}{\partial t^2}-\frac{m^2c^2}{\hbar^2}\Big)\vec A=0\ \xrightarrow{\ \text{化简}\ }\ \Big(\nabla^2-\frac{m^2c^2}{\hbar^2}\Big)\vec j=0
$$

（$\nabla\cdot\vec j=0$，$\frac{\partial\vec j}{\partial t}=0$，$\vec j=-\frac{m^2c^2}{\mu_0\hbar^2}\vec A$，$\vec E=0$）

利用：

$$
\underbrace{\mu_0\vec j=\nabla\times\vec B}_{\text{Maxwell}},\qquad \underbrace{\vec B=-\frac{\mu_0\hbar^2}{m^2c^2}\nabla\times\vec j}_{\text{London 2nd Eq.}},\qquad \underbrace{\nabla\cdot\vec B=0}_{\text{Maxwell}}
$$

则

![图 256](/posts/electrodynamics-note/fig_256.png)

其中 $\vec e_k\varepsilon_{ijk}\varepsilon_{jlm}\partial_i\partial_lB_m=\vec e_k(\delta_{kl}\delta_{im}-\delta_{km}\delta_{il})\partial_i\partial_lB_m=\vec e_k(\partial_i\partial_kB_i-\partial_i\partial_iB_m\vec e_m)=\nabla(\nabla\cdot\vec B)-\nabla^2\vec B$。

从而

$$
\Big(\nabla^2-\frac{m^2c^2}{\hbar^2}\Big)\vec B=0 .
$$

$\vec B=\vec B_0e^{i\vec k\cdot\vec r}$，代入波动部（将 $\vec r=0$ 选在界面边界），代入方程 $\to$ $\vec k\cdot\vec k+\dfrac{m^2c^2}{\hbar^2}=0$，$\vec k\cdot\vec B_0=0$。

$$
\vec k=ik_I\vec e_k\ \Rightarrow\ k_I=\frac{mc}{\hbar}>0,\qquad\text{则}\ \vec B=\vec B_0e^{-k_Ir_k}.
$$

![图 23](/posts/electrodynamics-note/fig_23.png)

在介质界面，$\vec e_k$ 与外法线 $\vec e_n$ 夹角 $<\frac\pi2$ 或 $>\frac\pi2$：

$$
\left\{ \begin{aligned} &(\vec e_k,\vec e_n)<\pi/2: && e^{-k_Ir_k}\ \text{增强因子（介质内 }-k_Ir_k>0\text{）}\\ &(\vec e_k,\vec e_n)>\pi/2: && \text{衰减因子} \end{aligned} \right.
$$

由于介质内部无电场 & 电荷，$\vec B$、$\vec j$ 随穿透距离而指数衰减，即 SC，迈纳斯效应：

$$
\vec B=\vec B_0e^{-k_I(\vec r\cdot\vec e_k)},\qquad k_I=\frac{mc}{\hbar},\qquad (\vec e_k,\vec e_n)>\pi/2 .
$$

![图 24](/posts/electrodynamics-note/fig_24.png)

因为有 $\vec j\neq0$ 区域，则 $\vec j(0)=0$ 不存在，只能有 $\gamma=\infty$。

$$
\lambda_L=\frac{1}{k_I}=\frac{\hbar}{mc}\qquad\text{穿透深度}
$$

完全抗磁性：

$$
\vec B_{\text{in}}=\mu_0(\vec H_{\text{in}}+\vec M_{\text{in}})=\mu_0(1+\chi_m)\vec H_{\text{in}},\qquad \chi_m=-1 .
$$

$$
\frac{1+\chi_e}{\chi_e}\vec P=\varepsilon_0(1+\chi_e)\vec E_{\text{in}}=\vec D_{\text{in}}=\varepsilon_0\vec E_{\text{in}}+\vec P=\vec P \ \to\ \chi_e=\infty,\quad \varepsilon=\varepsilon_0(1+\chi_e)=\infty\quad\text{导体}
$$

**若导体上电荷、电流完全由光子有效质量决定**，将得到：介质内

$$
\vec E_{\text{in}}=0,\quad \rho=0\ \ \big(\rho(t)=\rho(0)e^{-\frac{\gamma}{\varepsilon_0}t}\big);\qquad \vec B_{\text{in}},\ \vec j_{\text{in}}\ \text{指数衰减};\qquad \chi_e,\ \varepsilon\to\infty,\quad \mu\to0 .
$$

即若假设

$$
\left\{ \begin{aligned} \vec j&=-\frac{m^2c^2}{\mu_0\hbar^2}\vec A\\ \rho&=-\frac{m^2\varepsilon_0c^2}{\hbar^2}\varphi \end{aligned} \right.
$$

则将导致 $\gamma=\infty$、$(\mu=0)$ 的**超导**。没有 $\mu=0$ 则为理想导体。

反过来，若超导，是否一定有 $\vec j=-\frac{m^2c^2}{\mu_0\hbar^2}\vec A$，$\rho=-\frac{m^2\varepsilon_0c^2}{\hbar^2}\varphi$？

超导 $\to$ 必有 London 2nd Eq.

$$
\nabla\times\vec j=-\frac{m^2c^2}{\mu_0\hbar^2}\vec B=-\frac{m^2c^2}{\mu_0\hbar^2}\nabla\times\vec A ,
$$

则一定有

$$
\vec j=-\frac{m^2c^2}{\mu_0\hbar^2}(\vec A+\nabla\chi)\qquad\text{可通过规范对称性将 }\chi\text{ 去掉}
$$

而 $\rho=-\dfrac{m^2\varepsilon_0c^2}{\hbar^2}\Big(\varphi-\dfrac{\partial\chi}{\partial t}\Big)$ 可由协变性得到。

这样等于推广的 London 1st Eq.：

$$
\frac{\partial\vec j}{\partial t}+c^2\nabla\rho=-\frac{m^2c^2}{\mu_0\hbar^2}\Big(\nabla\varphi+\frac{\partial\vec A}{\partial t}\Big)=\frac{m^2c^2}{\mu_0\hbar^2}\vec E .
$$

- SC $\Rightarrow$ 内部无磁场（$\checkmark$）；内部无磁场 $\Rightarrow$ SC（$\times$）。反例：$\mu$ 大物质，磁屏蔽。

- 内部无磁场的导体 $\Rightarrow$ SC（$\checkmark$）。

- 内部无电场 $\Leftrightarrow$ SC（两个方向均 $\checkmark$）。

**Lorentz 规范**

$$
\Big(\nabla^2-\frac{1}{c^2}\frac{\partial^2}{\partial t^2}\Big)\vec B=-\mu_0\nabla\times\vec j=-\mu_0\gamma\nabla\times\vec E=\mu_0\gamma\frac{\partial\vec B}{\partial t}
$$

![图 257](/posts/electrodynamics-note/fig_257.png)

沿相位传播方向衰减：$i\cdot(i\vec k_I)(\hat k_Rr)<0$。

$$
\left\{ \begin{aligned} &\omega>0: && \text{指数衰减}\\ &\omega=0: && \begin{cases}\gamma\omega=0 & \text{介质上不衰减}\\ \gamma\omega>0 & \text{介质上指数衰减}\end{cases} \end{aligned} \right. \qquad \omega=0\ \text{(SC)},\ \gamma\to\infty
$$

**超越 Lorentz 规范**（是否能通过规范对称性加以描述？）

![图 258](/posts/electrodynamics-note/fig_258.png)

假设此项不为 0，从而不一定为 Lorentz 规范。**若为 0，则为 0 质量粒子；不为 0，则有源贡献。**

**电势的多极展开**

![图 259](/posts/electrodynamics-note/fig_259.png)

$$
\varphi_0=\frac{1}{4\pi\varepsilon_0r}\int d\tau'\rho(\vec r\,{}')\quad\text{点电荷}
$$

![图 260](/posts/electrodynamics-note/fig_260.png)

$$
q_{i_1\cdots i_n}=\int d\tau'\,x'_{i_1}\cdots x'_{i_n}\rho(\vec r\,{}')
$$

或

$$
\varphi_n=\frac{1}{\varepsilon_0}\sum_{m=-n}^{n}\frac{1}{2n+1}\frac{1}{r^{n+1}}Y_{nm}(\theta,\phi)\int d\tau'\,\rho(\vec r\,{}')r'^{\,n}Y^*_{nm}(\theta',\phi').
$$

对应 $\vec E=\vec E_0+\vec E_1+\cdots$，$\vec E_n=-\nabla\varphi_n$，$\varphi_{n+1}/\varphi_n\sim r'/r$。

**电偶极子**

![图 261](/posts/electrodynamics-note/fig_261.png)

$$
\vec p=\sum_{i_1=1}^{3}q_{i_1}\vec e_{i_1}=\int d\tau'\,\vec r\,{}'\rho(\vec r\,{}')
$$

$$
\vec E_1=\frac{1}{4\pi\varepsilon_0}\vec p\cdot\nabla\nabla\frac1r=\frac{1}{4\pi\varepsilon_0}\Big[-\frac{\vec p}{r^3}+\frac{3\vec r(\vec p\cdot\vec r)}{r^5}\Big]-\frac{\vec p}{3\varepsilon_0}\delta(\vec r)
$$

**电四极子**

![图 262](/posts/electrodynamics-note/fig_262.png)

其中

$$
Q_{ij}=\int d\tau'\,(3x'_ix'_j-r'^2\delta_{ij})\rho(\vec r\,{}')\quad\text{电四极矩},\qquad \sum_iQ_{ii}=0 ,
$$

$$
\overleftrightarrow{Q}=\int d\tau'\,(3\vec r\,{}'\vec r\,{}'-r'^2\overleftrightarrow{I})\rho(\vec r\,{}').
$$

对应的**电四极矩电场**：

![图 263](/posts/electrodynamics-note/fig_263.png)

**电四极矩**

![图 25](/posts/electrodynamics-note/fig_25.png)

![图 264](/posts/electrodynamics-note/fig_264.png)

则

![图 265](/posts/electrodynamics-note/fig_265.png)

**电多极子的能量**

![图 266](/posts/electrodynamics-note/fig_266.png)

$$
\vec E(\vec r)=\vec E(0)+\sum_{n=1}^{\infty}\frac{1}{n!}\sum_{i_1\cdots i_n}^{3}x_{i_1}\cdots x_{i_n}\Big[\frac{\partial}{\partial x_{i_1}}\cdots\frac{\partial}{\partial x_{i_n}}\vec E(\vec r)\Big]_{r=0}
$$

能量

![图 267](/posts/electrodynamics-note/fig_267.png)

其中

![图 268](/posts/electrodynamics-note/fig_268.png)

仅与 $\vec E$ 在 $r$ 附近行为有关。

分别列出：

![图 269](/posts/electrodynamics-note/fig_269.png)

此处利用 $\nabla\cdot\vec E=0$，则 $\sum_{i,j=1}^3\delta_{ij}q_{kk}\frac{\partial E_i}{\partial x_j}=q_{kk}\nabla\cdot\vec E=0$；以及 $Q_{ij}=3q_{ij}-\delta_{ij}q_{kk}$。

**受力**

![图 270](/posts/electrodynamics-note/fig_270.png)

其中 $\vec F_0=Q\vec E(0)$，$\vec F_n=\dfrac{1}{n!}\sum_{i_1\cdots i_n}^{3}q_{i_1\cdots i_n}\big(\partial_{x_{i_1}}\cdots\partial_{x_{i_n}}\vec E\big)_0$。

![图 271](/posts/electrodynamics-note/fig_271.png)

用到 $\nabla^2\vec E=-\nabla[\nabla^2\varphi]_{r=0}=0$。

规范变换 $\vec A'=\vec A+\nabla\chi$，$\varphi'=\varphi-\dfrac{\partial\chi}{\partial t}$ $\Rightarrow$ $\tilde\varphi\to\tilde\varphi'=\tilde\varphi-\chi$：

![图 272](/posts/electrodynamics-note/fig_272.png)

于是

$$
\mu_0\vec j=\frac{m^2c^2}{\hbar^2}\big[\vec A+\nabla\tilde\varphi\big],\qquad \frac{\rho}{\varepsilon_0}=\frac{m^2c^2}{\hbar^2}\Big[\varphi-\frac{\partial\tilde\varphi}{\partial t}\Big]
$$

**这是规范不变的**，即作规范变换

$$
\left\{ \begin{aligned} \vec A'&=\vec A+\nabla\chi\\ \varphi'&=\varphi-\partial\chi/\partial t\\ \tilde\varphi'&=\tilde\varphi-\chi \end{aligned} \right. \qquad\text{成立。}
$$

前面的：$\chi=\tilde\varphi$，作 $\tilde\varphi'=\tilde\varphi-\tilde\varphi=0$，得 $\mu_0\vec j=\frac{m^2c^2}{\hbar^2}\vec A$，$\rho/\varepsilon_0=\frac{m^2c^2}{\hbar^2}\varphi$。这些是直接类比得出的，但这是推广后规范不变的表达式。

之前我们有：Lorentz 规范 $\Rightarrow$ 电荷守恒。其实是因为直接猜测的 $\mu_0\vec j=\frac{m^2c^2}{\hbar^2}\vec A$，$\rho/\varepsilon_0=\frac{m^2c^2}{\hbar^2}\varphi$ 是 $\chi=-\tilde\varphi$ 的规范的特殊结果。即先有推广后的结果，再取 $\chi=-\tilde\varphi$。

推广后（……）有更一般形式

$$
\mu_0\vec j=\frac{m^2c^2}{\hbar^2}\big[\vec A+\nabla\tilde\varphi\big],\qquad \frac{\rho}{\varepsilon_0}=\frac{m^2c^2}{\hbar^2}\Big[\varphi-\frac{\partial\tilde\varphi}{\partial t}\Big]
$$

且

![图 273](/posts/electrodynamics-note/fig_273.png)

推广后还是有电荷守恒成立的，只要

$$
\tilde\varphi=\frac{-1}{\big[\nabla^2-\frac{1}{c^2}\frac{\partial^2}{\partial t^2}\big]}\Big[\nabla\cdot\vec A+\frac{1}{c^2}\frac{\partial\varphi}{\partial t}\Big].
$$

从而所谓“Lorentz 规范 $\Leftrightarrow$ 电荷守恒”仅是：

$$
\text{任意规范}\Leftarrow\tilde\varphi\ \Rightarrow \begin{cases} \tilde\varphi=0\Leftrightarrow\text{Lorentz 规范}\\ \nabla\cdot\vec j+\dfrac{\partial\rho}{\partial t}=0 \end{cases}
$$

**有效光子质量的起源**：之前的讨论，$m$ 仅是**唯象的参数**。$\downarrow$ 推广方式之一：

$$
\mu_0\vec j=\frac{m^2c^2}{\hbar^2}\big(\vec A+\nabla\tilde\varphi\big),\qquad \frac{\rho}{\varepsilon_0}=\frac{m^2c^2}{\hbar^2}\Big(\varphi-\frac{\partial\tilde\varphi}{\partial t}\Big)
$$

令 $\dfrac{mc}{\hbar}=\bar\Phi$（$\bar\Phi$ 现在取为常数项，本应是一个动力学场）：

$$
\mu_0\vec j=\bar\Phi^2\big(\vec A+\nabla\tilde\varphi\big),\qquad \frac{\rho}{\varepsilon_0}=\bar\Phi^2\Big(\varphi-\frac{\partial\tilde\varphi}{\partial t}\Big)
$$

进一步推广：

**推广的电磁性质方程**

![图 274](/posts/electrodynamics-note/fig_274.png)

其中 $\Phi\equiv\bar\Phi e^{i\tilde\varphi}$**（$\bar\Phi$：模，$\tilde\varphi$：幅角）**。

$$
-\Big(\nabla\cdot\vec A+\frac{1}{c^2}\frac{\partial\varphi}{\partial t}\Big)=\Big(\nabla^2-\frac{1}{c^2}\frac{\partial^2}{\partial t^2}\Big)\tilde\varphi\qquad\text{（}\tilde\varphi\text{ 的定义）}
$$

$$
\Rightarrow\ -\Big[\nabla\cdot\big(\vec A+\nabla\tilde\varphi\big)+\frac{1}{c^2}\frac{\partial}{\partial t}\Big(\varphi-\frac{\partial\tilde\varphi}{\partial t}\Big)\Big]
$$

![图 275](/posts/electrodynamics-note/fig_275.png)

![图 276](/posts/electrodynamics-note/fig_276.png)

从中可读出 $\bar\Phi$ 场的质量平方为 $4\phi_0^2V''(\phi_0^2)$，$\phi_0=\frac{mc}{\hbar}$。上两式分别为 Im、Re 部分，写在一起：

![图 277](/posts/electrodynamics-note/fig_277.png)

**静态、零电势**：$\vec A\to\dfrac{e^*}{c\hbar}\vec A$，$\Phi=\sqrt{\dfrac{\mu_0e^*\hbar}{m^*}}\Psi$，

$$
V'(|\Phi|^2)=-\frac{2m^*}{\hbar^2}\Big[\alpha+\frac{\beta m^*}{\mu_0e^*\hbar}|\Phi|^2\Big]
$$

$$
\Big(\nabla-\frac{e^*}{c\hbar}i\vec A\Big)\cdot\Big(\nabla-\frac{e^*}{c\hbar}i\vec A\Big)\Psi-\frac{2m^*}{\hbar^2}\big[\alpha+\beta|\Psi|^2\big]\Psi=0\qquad\text{Ginzburg--Landau}
$$

$\Psi$ 为**序参量**。$\downarrow$ 涡旋解。

**多极展开**

**一般讨论**

- 一团荷的分布 $=$ 球对称 $+$ 偶极分布 $+$ 四极分布 $+\cdots$

- 电荷 $=$（多极）$+$ 远处的电等效应

- 电流 $=$（偶极磁矩 $+\cdots$）$+$ 远处的磁等效应

$$
g(x')=g(0)+\sum_{n=1}^{\infty}\frac{1}{n!}\frac{\partial^ng(x')}{\partial x'^n}\Big|_{x'=0}x'^n\qquad\text{推广至 3 元函数}
$$

![图 278](/posts/electrodynamics-note/fig_278.png)

![图 279](/posts/electrodynamics-note/fig_279.png)

**受力矩**

![图 280](/posts/electrodynamics-note/fig_280.png)

对应的

![图 281](/posts/electrodynamics-note/fig_281.png)

**矢势的多极展开 & 磁多极矩**

![图 282](/posts/electrodynamics-note/fig_282.png)

$$
\vec A_n(\vec r)=\frac{\mu_0}{4\pi}\sum_{i_1\cdots i_n}^{3}\frac{(-1)^n}{n!}\Big[\partial_{x_{i_1}}\cdots\partial_{x_{i_n}}\frac1r\Big]\vec J_{i_1\cdots i_n}
$$

仅将 $\frac{1}{4\pi\varepsilon_0}\to\frac{\mu_0}{4\pi}$，$\rho\to\vec j$。

$$
\vec B=\vec B_0+\cdots,\qquad \vec B_n=\nabla\times\vec A_n
$$

**磁荷**

$$
\vec A_0(\vec r)=\frac{\mu_0}{4\pi}\frac{\vec J}{r},\qquad \vec J=\int d\tau'\,\vec j(\vec r\,{}')=\int d\tau'\,\nabla'\cdot\big[\vec j(\vec r\,{}')\vec r\,{}'\big]=\oint_\infty d\vec S'\cdot\big[\vec j(\vec r\,{}')\vec r\,{}'\big]=0
$$

从而 $\vec A_0(\vec r)=0$，$\vec B_0(\vec r)=0$。体系线度效应略去 $\to$ 点磁荷为 0。

**磁偶极子**

![图 283](/posts/electrodynamics-note/fig_283.png)

![图 284](/posts/electrodynamics-note/fig_284.png)

利用了

$$
\int d\tau'\,(x'_ij_k+x'_kj_i)=\sum_{l=1}^{3}\int d\tau'\,\frac{\partial}{\partial x'_l}(j_lx'_ix'_k)=\oint_\infty d\vec S'\cdot(\vec j\,x'_ix'_k)=0
$$

![图 285](/posts/electrodynamics-note/fig_285.png)

$$
\vec m=\frac12\int d\tau'\,\vec r\,{}'\times\vec j
$$

$$
\vec m=\frac12\sum_i\vec r_i\times q_i\vec v_i'=\frac12\sum_i\frac{q_i}{M_i}\vec L_i\ \overset{\text{荷质比相同}}{=}\ \frac{q}{2M}\vec L
$$

体系简为一个**磁偶极矩** $\vec m$：一个由电流 $J$ 均匀分布在面 $S$ 上，$S\to0$，$J\to\infty$，而 $JS$ 有限的电流圈。

对此体系，最低阶为**磁偶极子贡献**：

![图 286](/posts/electrodynamics-note/fig_286.png)

**辐射电磁场**

随时间变化的：

![图 287](/posts/electrodynamics-note/fig_287.png)

$$
\oint_\infty d\vec\sigma\cdot\vec S=\oint_\infty d\vec\sigma\cdot(\vec E\times\vec H)\overset{?}{=}0
$$

> **【推迟效应与 $1/R$ 项】**
>
> 若无推迟效应，则 $t^*=t$，$\nabla t^*=0$，从而场强 $\sim$ 仅 $\nabla\frac1R\sim\frac{1}{R^2}$（场强在 $\infty$ 处按 $\frac{1}{R^2}$ 衰减）；  
> 若有推迟效应，则可有 $\frac{\nabla t^*}{R}\sim\frac{\nabla R}{R}\sim\frac1R$，则会出现按 $\frac1R$ 衰减项（认为这些是……）。

$$
\vec n=\frac{\vec R}{R}=\frac{\vec r}{r}+O\Big(\frac1r\Big),\qquad \frac{\partial t^*}{\partial t}=1,\qquad \nabla t^*=-\nabla\frac Rc=-\frac{\vec n}{c}
$$

![图 288](/posts/electrodynamics-note/fig_288.png)

![图 289](/posts/electrodynamics-note/fig_289.png)

为何不作用 $\frac1R$？A：现在仅考虑 $\frac1r$ 衰减项。

![图 290](/posts/electrodynamics-note/fig_290.png)

于是

> **【辐射场】**
> 
> $$\vec n\times\vec E_{\text{辐}}=c\vec B_{\text{辐}},\qquad c\vec B_{\text{辐}}\times\vec n=\vec E_{\text{辐}}$$
>
> $\vec E_{\text{辐}}$、$\vec B_{\text{辐}}$ 为 $\frac1r$ 部分。
>

![图 291](/posts/electrodynamics-note/fig_291.png)

**辐射功率**

![图 292](/posts/electrodynamics-note/fig_292.png)

$$
R=|\vec r-\vec r\,{}'|=(r^2+r'^2-2\vec r\cdot\vec r\,{}')^{1/2}=r\Big(1-\vec n\cdot\frac{\vec r\,{}'}{r}+\cdots\Big)=r-\vec n\cdot\vec r\,{}'+\cdots
$$

![图 293](/posts/electrodynamics-note/fig_293.png)

其中 $\big(\frac{\vec n\cdot\vec r\,{}'}{c}\big)^k=\sum_{i_1\cdots i_k}^{3}\big(\frac{n_{i_1}x'_{i_1}}{c}\big)\cdots\big(\frac{n_{i_k}x'_{i_k}}{c}\big)$。

$$
\vec J_{i_1\cdots i_k}(t)=\int d\tau'\,\vec j(\vec r\,{}',t)\,x'_{i_1}\cdots x'_{i_k}
$$

![图 26](/posts/electrodynamics-note/fig_26.png)

综上，**辐射部分的矢势**

$$
\vec A(\vec r,t)\big|_{\text{辐}}=\frac{\mu_0}{4\pi r}\sum_{k=0}^{\infty}\frac{1}{k!}\frac{1}{c^k}\,\underbrace{\vec n\vec n\cdots\vec n}_{k}\ \vdots\ \overset{(k)}{\overleftrightarrow{J}}\Big(t-\frac rc\Big)
$$

（$\overset{(k)}{\overleftrightarrow J}$：$k$ 阶张量 $\vec J_{i_1\cdots i_k}$ 对 $t$ 的 $k$ 阶导数。）

从而

![图 294](/posts/electrodynamics-note/fig_294.png)

对应各个多极展开的部分：

$$
\vec B_k=\frac{\mu_0}{4\pi r}\frac{1}{k!}\sum_{i_1\cdots i_k=1}^{3}\frac{n_{i_1}\cdots n_{i_k}}{c^{k+1}}\frac{\partial^{k+1}}{\partial t^{k+1}}\vec J_{i_1\cdots i_k}\Big(t-\frac rc\Big)\times\vec n
$$

$\vec B_{k+1}$ 比 $\vec B_k$ 多 $\frac1cx'\frac{\partial}{\partial t}\sim\frac{(\text{空间尺度 }l')\,\omega}{c}\sim\frac{l'}{\lambda}$，从而展开要求**空间尺度 $l'\ll\lambda$**。

现在来考查各项组成。

![图 295](/posts/electrodynamics-note/fig_295.png)

第一项为全微分，边界为 0；第二项用 $\nabla\cdot\vec j=-\frac{\partial\rho}{\partial t}$。其中 $\vec p=q_i\vec e_i$，$q_i=\int d\tau'\,x'_i\rho(\vec r\,{}',t)$。

**再来求 $\vec B_1$ 部分**

![图 296](/posts/electrodynamics-note/fig_296.png)

（用了 $\nabla\cdot\vec j+\frac{\partial}{\partial t}\rho=0$。）

![图 297](/posts/electrodynamics-note/fig_297.png)

$\left.\frac{\partial}{\partial t^*}\rho(\vec r\,{}',t^*)\right|_{t^*=t'-\frac rc}=\left.\frac{\partial}{\partial t}\rho\big(\vec r\,{}',t-\frac rc\big)\right|_{t=t'}$；$\int d\tau'$ 后是 $r,t$ 函数。

**电偶极辐射**（短天线）

![图 27](/posts/electrodynamics-note/fig_27.png)

$$
J=\frac{dQ_A}{dt}=J_0\cos\omega t,\qquad Q_A=\frac{J_0}{\omega}\sin\omega t,
$$

$$
l\to0,\ \frac{J_0}{\omega}\to\infty,\ l\frac{J_0}{\omega}\ \text{固定},\qquad \vec p=Q_A\vec l=\frac{J_0}{\omega}\vec l\sin\omega t
$$

**偶极辐射**

$$
\vec B(\vec r,t)=\frac{\mu_0}{4\pi cr}\ddot{\vec p}\Big(t-\frac rc\Big)\times\vec n
$$

$$
\vec S(\vec r,t)=\frac{c}{\mu_0}B^2\vec n=\frac{\mu_0l^2}{(4\pi)^2cr^2}\dot J^2\Big(t-\frac rc\Big)\sin^2\theta\,\vec n,\qquad \frac{dI}{d\Omega}=\frac{\mu_0l^2}{(4\pi)^2c}\dot J^2\Big(t-\frac rc\Big)\sin^2\theta=Sr^2
$$

![图 298](/posts/electrodynamics-note/fig_298.png)

$$
\bar I=\frac{\mu_0l^2\omega^2J_0^2}{12\pi c}=\frac{\mu_0l^2\omega^2}{6\pi cR}\Big(\frac12J_0^2R\Big)=\frac{R_{\text{辐}}}{R}P_{\text{热}}
$$

**电四极辐射**

![图 28](/posts/electrodynamics-note/fig_28.png)

![图 299](/posts/electrodynamics-note/fig_299.png)

![图 300](/posts/electrodynamics-note/fig_300.png)

$$
\vec S(\vec r,t)=\frac{c}{\mu_0}B^2\vec n=\frac{\mu_0l^4q_0^2\omega^6}{c^3r^2(4\pi)^2}\sin^2\omega\Big(t-\frac rc\Big)\sin^2\theta\cos^2\theta\,\vec n
$$

$$
\frac{dI}{d\Omega}=Sr^2=\frac{\mu_0l^4q_0^2\omega^6}{(4\pi)^2c^3}\sin^2\theta\cos^2\theta\sin^2\omega\Big(t-\frac rc\Big)
$$

进行**立体角积分**：

![图 301](/posts/electrodynamics-note/fig_301.png)

$$
\bar I=\frac{\mu_0l^4q_0^2\omega^6}{60c^3\pi}=\frac{\mu_0l^4J_0^2\omega^4}{60c^3\pi}=\frac{R_{\text{辐}}}{R}\Big(\frac12J_0^2R\Big),\qquad R_{\text{辐}}=\frac{\mu_0l^4\omega^4}{30\pi c^3}
$$

**磁偶极辐射**

半径为 $a$ 的电流圈，$I=I_0\cos\omega t$，$\vec m=I\pi a^2\vec e_z$。

![图 302](/posts/electrodynamics-note/fig_302.png)

于是

$$
\vec B(\vec r,t)=\frac{\mu_0}{4\pi c^2r}(\ddot{\vec m}\times\vec n)\times\vec n=-\frac{\omega^2\mu_0\pi a^2}{4\pi c^2r}I_0\cos\omega t^*\,(\vec e_z\times\vec n)\times\vec n
$$

![图 303](/posts/electrodynamics-note/fig_303.png)

从而

![图 304](/posts/electrodynamics-note/fig_304.png)

**电磁波的衍射**　**惠更斯原理**

$u\subset E_x,E_y,E_z,B_x,B_y,B_z$；$\vec R=\vec r\,{}'-\vec r$，$\vec r\subset\tau$。

分量满足波动方程

$$
\nabla^2u(\vec r,t)-\frac{1}{c^2}\frac{\partial^2}{\partial t^2}u(\vec r,t)=0
$$

来说明：只要满足波动方程，就有**空间中一点与波阵面上波的关系**，或与曲面中一点的波幅的关联。

![图 29](/posts/electrodynamics-note/fig_29.png)

![图 305](/posts/electrodynamics-note/fig_305.png)

$$
\nabla't^*=-\frac1c\nabla'R=-\frac{\vec R}{cR}
$$

![图 306](/posts/electrodynamics-note/fig_306.png)

（利用波动方程）

综上

$$
\frac1R\nabla'^2u\Big(\vec r\,{}',t-\frac Rc\Big)=-\frac2c\nabla'\cdot\Big\{\frac{\vec R}{R^2}\frac{\partial}{\partial t^*}u(\vec r\,{}',t^*)\Big\}.
$$

从而

![图 307](/posts/electrodynamics-note/fig_307.png)

**考虑平面波射向有小孔的无穷大平面**

**基尔霍夫假设**：除孔内外，$u$、$\nabla u$ 在 $S$ 面上处处为 0；孔内 $u$、$\nabla u$ 为无屏障时入射波的值。则

$$
u(\vec r,t)=\begin{cases}0 & \text{孔外}\\ Ae^{i(\omega t-\frac{\omega z}{c})} & \text{孔内}\end{cases}
$$

$$
u(\vec r,t)=\frac{1}{4\pi}\oint d\vec S'\cdot\Big\{\frac1R\nabla'u(\vec r\,{}',t^*)\big|_{t^*}+\frac{\vec R}{R^3}u(\vec r\,{}',t^*)+\frac{\vec R}{cR^2}\frac{\partial}{\partial t^*}u(\vec r\,{}',t^*)\Big\}\Big|_{t^*=t-\frac Rc}
$$

$$
\nabla'u(\vec r\,{}',t^*)\big|_{t^*}=-\frac{i\omega}{c}\vec e_zu(\vec r\,{}',t^*),\qquad \frac{\partial}{\partial t^*}u(\vec r\,{}',t^*)=i\omega u(\vec r\,{}',t^*)
$$

![图 308](/posts/electrodynamics-note/fig_308.png)

- 场点离屏较远，$\frac{i\omega}{cR}(1+\cos\theta)$ 贡献大 $\to$ 夫琅和费衍射；

- 较近，$\frac{\cos\theta}{R^2}$ 贡献大 $\to$ 菲涅耳衍射。

**例：圆孔衍射**

对半径为 $a$ 的圆形小孔，$\vec\rho=\rho\cos\phi\,\vec e_\parallel+\rho\sin\phi\,\vec e_\perp$，

$$
-\vec R=\vec r-\vec\rho,\qquad \vec r\cdot\vec e_z=r\cos\theta_3,\qquad \vec r\cdot\vec e_\parallel=r\sin\theta_3 .
$$

![图 30](/posts/electrodynamics-note/fig_30.png)

$$
R=(r^2+\rho^2-2\vec r\cdot\vec\rho)^{1/2}=\big[r^2+\rho^2-2r\rho\cos\phi\sin\theta_3\big]^{1/2}
$$

$$
\cos\theta=\frac{-\vec R\cdot\vec e_z}{R}=\frac{r\cos\theta_3}{R}=\frac{r\cos\theta_3}{[r^2+\rho^2-2r\rho\cos\phi\sin\theta_3]^{1/2}}
$$

$$
R=r\Big[1+\frac{\rho^2}{r^2}-\frac{2\rho}{r}\cos\phi\sin\theta_3\Big]^{1/2}\ \overset{\rho\ll r}{=}\ r-\rho\cos\phi\sin\theta_3+\cdots
$$

$$
\cos\theta=\cos\theta_3\Big[1+\frac\rho r\cos\phi\sin\theta_3+\cdots\Big]
$$

于是

![图 309](/posts/electrodynamics-note/fig_309.png)

$$
J_0(z)=\frac{1}{2\pi}\int_0^{2\pi}d\phi\,e^{iz\cos\phi},\qquad \frac{d}{dz}\big(zJ_1(z)\big)=zJ_0(z)
$$

从而

![图 310](/posts/electrodynamics-note/fig_310.png)

## Chap.2　静电场和稳恒电流的电磁场

**静电势及其微分方程**

$$
\nabla\cdot\vec D=\rho_f,\qquad \nabla\cdot\vec B=0,\qquad \nabla\times\vec E=-\frac{\partial\vec B}{\partial t},\qquad \nabla\times\vec H=\vec j_c+\frac{\partial\vec D}{\partial t}
$$

静态电磁场满足 $\dfrac{\partial\vec E}{\partial t}=0$，$\dfrac{\partial\vec B}{\partial t}=0$（$\frac{\partial\vec B}{\partial t}$、$\frac{\partial\vec D}{\partial t}$ 项消除），从而

$$
\left\{\begin{aligned}\nabla\cdot\vec D&=\rho_f\\ \nabla\times\vec E&=0\end{aligned}\right. \qquad \left\{\begin{aligned}\nabla\cdot\vec B&=0\\ \nabla\times\vec H&=\vec j_c\end{aligned}\right.
$$

静电场 & 静磁场互不关联，可以分别进行讨论，可单独处理。

**静电场**

$$
\left\{\begin{aligned}\nabla\cdot\vec D&=\rho_f\\ \nabla\times\vec E&=0\end{aligned}\right. \qquad\text{再加上电磁性能方程}\quad \left\{\begin{aligned}\vec D&=\varepsilon\vec E\\ \vec j&=\rho\vec E\end{aligned}\right.
$$

边条件

$$
\left\{\begin{aligned}\vec n\cdot(\vec D_2-\vec D_1)&=\sigma_f\\ \vec n\times(\vec E_2-\vec E_1)&=0\end{aligned}\right.\qquad \vec n:\ 1\to2
$$

$$
\oint d\vec l\cdot\vec E=\int d\vec S\cdot(\nabla\times\vec E)=0,\qquad\text{则}\ \int_1^2d\vec l\cdot\vec E\ \text{与路径无关}.
$$

**电势函数**

$$
\varphi_2-\varphi_1=-\int_1^2d\vec l\cdot\vec E\quad\Longleftrightarrow\quad\vec E=-\nabla\varphi
$$

无旋场 $=$ 标量场梯度。

令 $\varphi|_\infty=0$，则 $\varphi_1=\int_1^\infty d\vec l\cdot\vec E=\int_1^\infty d\vec l\cdot\vec F_{\text{单位电荷}}$。

$\varphi(\vec r)$：单位正电荷从 $\vec r$ 移到 $\infty$ 所作功；$\vec E=-\nabla\varphi$。

**电势形式**（平方反比律导致的局域方程）：

![图 311](/posts/electrodynamics-note/fig_311.png)

![图 31](/posts/electrodynamics-note/fig_31.png)

一般无偶极层，**电势连续**。

**非极值定理**

> 均匀介质中无电荷分布区域内的任何一点的静电势都不可能取极大 or 极小值。

若不成立，存在一点 $\varphi$，从而有电荷，矛盾。

![图 32](/posts/electrodynamics-note/fig_32.png)

---

## Part.6　静场和稳恒场的一般解法

更着更着结果👴马上就要电动考试了，哈哈，躺平了，哈哈😄

anyway，这回是静场和稳恒场的一般解法，包括怎么用数理方法严格求解Laplace方程、以及如何利用好这种解去解决尽可能多的问题，还包括一些诸如电像法、Green函数方法等。

期末加油TAT

对均匀线性介质，电势分布满足 $\nabla^2\varphi=-\rho_f/\varepsilon=-\rho_f/\varepsilon_0\varepsilon_r$。对比真空 $\nabla^2\varphi=-\rho/\varepsilon_0$，从而

$$
\rho=\rho_f+\rho',\qquad \rho'=\Big(\frac{1}{\varepsilon_r}-1\Big)\rho_f .
$$

极化使自由电荷处的**总电量**变为原来的 $\dfrac{1}{\varepsilon_r}$。

若是无穷大均匀线性介质，电势分布满足

$$
\nabla^2\varphi=-\frac{\rho_f}{\varepsilon}=-\frac{\rho_f}{\varepsilon_0\varepsilon_r},\qquad \varphi|_{r\to\infty}\to\frac1r ;
$$

对比真空

$$
\nabla^2\varphi_f=-\frac{\rho_f}{\varepsilon_0},\qquad \varphi_f|_{r\to\infty}\to\frac1r ,
$$

则 $\varphi=\dfrac{\varphi_f}{\varepsilon_r}$，$\vec E=\dfrac{\vec E_f}{\varepsilon_r}$ 为解。

## 保角变换

$w=f(z)$ 对 $\forall z$ 满足：(1) 伸缩不变（与弦选择无关）；(2) 旋转角不变（仅与点有关）。

**导数的几何含义**：过 $z_0$ 的曲线 $C$ $\xrightarrow{\ f\ }$ 过 $w_0=f(z_0)$ 的曲线 $\Gamma$。

1.  $|f'(z_0)|$ 为伸缩系数（过 $w_0$ 弦长与过 $z_0$ 弦长之比）；

2.  $\arg f'(z_0)$ 为转角。

> **【保角变换】**
>
> **充要条件**：$f(z)$ 在 $D$ 内解析，且 $f'(z)$ 在 $D$ 内处处不为零。
>
> **性质**：
>
> 1.  $D$ 内小圆周在差一高阶无穷小程度内是圆周；
>
> 2.  $D$ 内两曲线夹角变换后不变；
>
> 3.  $D$ 内任一区域的像是区域；
>
> 4.  $D$ 内任一点 $f(z)$ 不能达极大值，也不能达极小值；
>
> 5.  $D$ 内任一点 $f(z)$ 单叶。

**2D Laplace 方程**

$$
\nabla^2\varphi=\frac{\partial^2\varphi}{\partial x^2}+\frac{\partial^2\varphi}{\partial y^2}=-\frac{\rho}{\varepsilon_0}
$$

$z=x+iy$，$w=f(z)=\xi+i\eta$ 为所用的变换。

$$
\text{解析}\ \Leftrightarrow\ \frac{\partial\xi}{\partial x}=\frac{\partial\eta}{\partial y},\qquad \frac{\partial\xi}{\partial y}=-\frac{\partial\eta}{\partial x}
$$

![图 312](/posts/electrodynamics-note/fig_312.png)

则

![图 313](/posts/electrodynamics-note/fig_313.png)

![图 314](/posts/electrodynamics-note/fig_314.png)

用

![图 315](/posts/electrodynamics-note/fig_315.png)

从而

$$
\frac{\partial^2\varphi}{\partial\xi^2}+\frac{\partial^2\varphi}{\partial\eta^2}=-\frac{\rho}{|f'(z)|^2\varepsilon_0}=-\frac{\rho}{|f'(f^{-1}(w))|^2\varepsilon_0}\qquad\text{新的 Laplace Eq.}
$$

**例：导体楔**

$$
w=\xi+i\eta=(x+iy)^{\pi/\beta}=r^{\frac\pi\beta}e^{i\frac\pi\beta\theta}
$$

![图 33](/posts/electrodynamics-note/fig_33.png)

$$
\begin{aligned} \varphi&=V_0-E_0\eta=V_0-E_0\,\mathrm{Im}(x+iy)^{\frac\pi\beta}=V_0-E_0r^{\frac\pi\beta}\sin\Big(\frac\pi\beta\theta\Big),\qquad \vec E=E_0\vec e_\eta \end{aligned}
$$

**例：偏心导体筒**

$$
w=\xi+i\eta=\frac{az+b}{cz+d}
$$

![图 34](/posts/electrodynamics-note/fig_34.png)

**Laplace 方程**

1.  无自由电荷：$\nabla^2\varphi=0$（边界带来的 $\varphi\neq0$）；

2.  有自由电荷：对电势贡献为 $\dfrac{1}{4\pi\varepsilon}\displaystyle\int\frac{\rho\,d\tau'}{R}$（边界电荷及区域外电荷的电势贡献为 $\varphi'$）。

则

$$
\varphi=\frac{1}{4\pi\varepsilon}\int d\tau'\,\frac{\rho}{R}+\varphi' ,
$$

$$
\nabla^2\varphi'=\nabla^2\Big[\varphi-\frac{1}{4\pi\varepsilon}\int d\tau'\,\frac{\rho}{R}\Big]=-\frac{\rho_f}{\varepsilon}-\frac{1}{4\pi\varepsilon}\int d\tau'\,\rho\,\nabla^2\frac1R=0 .
$$

则有电荷时看成**无电荷** $+\dfrac{1}{4\pi\varepsilon}\displaystyle\int d\tau'\,\frac{\rho}{R}$ 即可，都要求**齐次 Laplace 方程**。

## 球坐标

**例：**

![图 35](/posts/electrodynamics-note/fig_35.png)

![图 316](/posts/electrodynamics-note/fig_316.png)

利用关于 $z$ 轴轴对称、与 $\phi$ 无关的球坐标 Laplace 解

$$
\varphi(r,\theta)=\sum_n\Big(a_nr^n+\frac{b_n}{r^{n+1}}\Big)P_n(\cos\theta) .
$$

用边条件化简解形式：

![图 317](/posts/electrodynamics-note/fig_317.png)

连接条件 $\to$ 化为对各级 $P_n(\cos\theta)$ 系数等式：

$$
\begin{aligned} &A_0=\frac{B_0}{a}+B', && A_1a=\frac{B_1}{a^2}+B''a,\\ &\varepsilon_rA_1=-2\frac{B_1}{a^3}+B'', && -\frac{B_0}{a^2}=0, \end{aligned}
$$

$$
\left.\begin{aligned} A_na^n&=\frac{B_n}{a^{n+1}}\\ \varepsilon_rnA_na^{n-1}&=-(n+1)\frac{B_n}{a^{n+2}} \end{aligned}\right\}\ n>1, \qquad B''=-E_0,\quad B'=C .
$$

得

$$
A_0=C;\qquad A_1=\frac{-3E_0}{\varepsilon_r+2};\qquad B_1=\frac{\varepsilon_r-1}{\varepsilon_r+2}E_0a^3;\qquad A_n=B_n=0 .
$$

从而

$$
\varphi_1=C-\frac{3\vec E_0\cdot\vec r}{\varepsilon_r+2},\qquad \varphi_2=C+\frac{\varepsilon_r-1}{\varepsilon_r+2}a^3\frac{\vec E_0\cdot\vec r}{r^3}-\vec E_0\cdot\vec r .
$$

## 柱坐标例 1

![图 36](/posts/electrodynamics-note/fig_36.png)

$$
\varphi=\underbrace{\varphi_0}_{\text{线电荷}}+\underbrace{\varphi_1}_{\text{无电荷的 Laplace 解}}
$$

$$
\begin{aligned} \varphi_0&=-2k_1\eta\ln|\vec r-\vec r_0|+C=2k_1\eta\sum_{n=1}^{\infty}\frac1n\Big(\frac{r_<}{r_>}\Big)^n\cos n\theta-2k_1\eta\ln r_>+C \end{aligned}
$$

$$
\nabla^2\varphi_1=0\ \to\ \varphi_1(r,\theta)=A_0\ln r+B_0+\sum_{n=1}^{\infty}B_nr^{-n}\cos(n\theta+\alpha_n)
$$

由于 $\varphi(r,\theta)=\varphi(r,-\theta)$ 对称性 $\to\alpha_n=0$。

$$
\varphi(a,\theta)=\text{常数},\qquad -a\int_0^{2\pi}d\theta\,\frac{\partial\varphi}{\partial r}\Big|_{r=a}=\frac{\eta'}{\varepsilon}\quad\text{（高斯定理，感应线电荷密度）}
$$

$$
C+2k_1\eta\sum_{n=1}^{\infty}\frac1n\Big(\frac{a}{r_0}\Big)^n\cos n\theta-2k_1\eta\ln r_0+A_0\ln a+B_0+\sum_{n=1}^{\infty}B_na^{-n}\cos n\theta=\text{常数}
$$

$$
\int_0^{2\pi}d\theta\Big[2k_1\eta\sum_{n=1}^{\infty}\Big(\frac{a}{r_0}\Big)^{n-1}\frac{1}{r_0}\cos n\theta+\frac{A_0}{a}-\sum_{n=1}^{\infty}nB_na^{-n-1}\cos n\theta\Big]=-\frac{\eta'}{a\varepsilon_0}
$$

$$
\hookrightarrow\ 2k_1\eta\Big(\frac{a}{r_0}\Big)^n\frac1n+B_na^{-n}=0;\qquad B_n=-2k_1\eta\Big(\frac{a}{r_0}\Big)^n\frac{a^n}{n},\qquad 2\pi\frac{A_0}{a}=-\frac{\eta'}{a\varepsilon_0}
$$

解得

![图 318](/posts/electrodynamics-note/fig_318.png)

## 球坐标例 2　带电环电势

![图 37](/posts/electrodynamics-note/fig_37.png)

**特殊的：$z$ 轴上**。到 $z$ 轴上场点距离 $R=|z\vec e_z-\vec c\,|$，用生成函数

$$
\frac1R=\sum_{n=0}^{\infty}\frac{r_<^n}{r_>^{n+1}}P_n(\cos\gamma),
$$

$\gamma$：环对 $z$ 轴的张角；$r_<=\min(z,c)$，$r_>=\max(z,c)$。

$$
\varphi(z,0)=\oint_{\text{环}}dl\,\frac{k_1\frac{q}{2\pi a}}{R}=\frac{k_1q}{R}=k_1q\sum_{n=0}^{\infty}\frac{r_<^n}{r_>^{n+1}}P_n(\cos\gamma)
$$

一般非圆环处：$\nabla^2\varphi=0$；$\varphi|_{r=0}$ 有限，$\varphi|_{r\to\infty}$ 自然边条件。结合边条件：

$$
\varphi(r,\theta)=\begin{cases}\displaystyle\sum_{n=0}^{\infty}\frac{B_n}{r^{n+1}}P_n(\cos\theta) & r>c\\[2ex] \displaystyle\sum_{n=0}^{\infty}A_nr^nP_n(\cos\theta) & r< c\end{cases}
$$

可利用 $z$ 轴上电势来定系数：$P_n(1)=1$，

$$
B_n=k_1qc^nP_n(\cos\gamma),\qquad A_n=k_1q\frac{1}{c^{n+1}}P_n(\cos\gamma).
$$

从而

$$
\varphi(r,\theta)=k_1q\sum_{n=0}^{\infty}\frac{r_<^n}{r_>^{n+1}}P_n(\cos\gamma)P_n(\cos\theta).
$$

一般区域的电势还可用积分计算：

$$
\varphi(r,\theta)=\oint_{\text{环}}dl\,\frac{k_1(\frac{q}{2\pi a})}{R},
$$

从而

$$
\varphi(r,\theta)=\frac{k_1qa}{2\pi a}\int_\phi^{\phi+2\pi}d\phi_0\,\frac{1}{\sqrt{r^2+a^2-2ra\sin\theta\cos(\phi_0-\phi)}} .
$$

令 $\phi_0-\phi=2\alpha+\pi$，$\cos(\phi_0-\phi)=-\cos(2\alpha)=2\sin^2\alpha-1$，$d\phi_0=2d\alpha$，从而

![图 319](/posts/electrodynamics-note/fig_319.png)

## 柱坐标例 2

**接地导体楔**，$0\le\theta\le\beta$：

$$
\varphi(r,\theta)=A_0\ln r+B_0\theta+C_0+\sum_\nu(A_\nu r^\nu+B_\nu r^{-\nu})\cos(\nu\theta+\alpha_\nu)
$$

$$
\varphi(r,0)=\varphi(r,\beta)=0\ \Rightarrow\ \cos\alpha_\nu=\cos(\nu\beta+\alpha_\nu)=0
$$

$\varphi(0,\theta)=0\ \Rightarrow\ B_\nu=0$，$A_0=B_0=C_0=0$，从而

$$
\varphi(r,\theta)=\sum_{n=1}^{\infty}a_nr^{\frac{n\pi}{\beta}}\sin\Big(\frac{n\pi}{\beta}\theta\Big)
$$

$a_n$ 由远离 $r=0$ 的边界条件定。

若 $a_1\neq0$ $\Rightarrow$ $\varphi(r,\theta)\xrightarrow{r\to0}a_1r^{\frac\pi\beta}\sin\big(\frac\pi\beta\theta\big)$（一般最低阶为 $a_1$ 项），

![图 320](/posts/electrodynamics-note/fig_320.png)

$$
\sigma(r)\ \overset{r\to0}{=\!=}\ \pm\varepsilon_0E_\theta(r,0\text{ 或 }\beta)=\frac{\pi\varepsilon_0a_1}{\beta}r^{\frac\pi\beta-1}
$$

从而在楔的顶角附近，面电荷密度按 $r^\alpha$ 幂次变化：

![图 38](/posts/electrodynamics-note/fig_38.png)

故 $\beta>\pi$ 形成尖角时，尖角处面电荷发散，越尖越大。

## 球坐标例 3

**接地导体楔（3D）**，锥形，$0\le\theta\le\beta$。

通解

$$
\varphi(r,\theta)=\sum_\nu\Big(a_\nu r^\nu+\frac{b_\nu}{r^{\nu+1}}\Big)P_\nu(\cos\theta)
$$

边条件：$\varphi(r,\beta)=0\ \Rightarrow\ P_\nu(\cos\beta)=0$；$\varphi(0,\theta)$ 有限 $\Rightarrow b_\nu=0$。从而

$$
\varphi(r,\theta)=\sum_{n=1}^{\infty}a_nr^{\nu_n}P_{\nu_n}(\cos\theta)\ \overset{\text{若 }a_1\neq0}{\Longrightarrow}\ \varphi(r,\theta)\overset{r\to0}{=}a_1r^{\nu_1}P_{\nu_1}(\cos\theta)
$$

$r\to0$ 处电场

![图 321](/posts/electrodynamics-note/fig_321.png)

$r\to0$ 处面电荷

$$
\sigma(r)=-\varepsilon_0E_\theta=-a_1\varepsilon_0r^{\nu_1-1}\sin\beta\,P'_{\nu_1}(\cos\beta)
$$

$$
\nu_1=\begin{cases}>1 & 0\le\beta<\frac\pi2\\ 1 & \beta=\frac\pi2\\ <1 & \pi>\beta>\frac\pi2\end{cases}
$$

## 静电问题的唯一性定理

静电问题，用 $\varphi$ 完全描述。

![图 39](/posts/electrodynamics-note/fig_39.png)

区域 $\tau$ 由外边界 $S_0$、内边界 $S_1,S_2,\cdots$ 围成；$\tau$ 内介电常数**分区连续**，$\tau$ 内 $\rho_f$ 的分布已知，且下列条件之一成立：

1.  $\varphi|_{S_i}$ 已知（1 类边条件）；

2.  $\dfrac{\partial\varphi}{\partial n}\Big|_{S_i}=-E_n|_{S_i}$ 已知（2 类边条件）；

3.  部分知道 $\varphi|_{S_i}$，部分知道 $\dfrac{\partial\varphi}{\partial n}\Big|_{S_i}$。

若 $S_0$ 在无穷远，则采用无穷远自然边条件 $\varphi|_{r\to\infty}\to\frac1r$ 或 $E|_{r\to\infty}\to\frac{1}{r^2}$。

> **【唯一性定理】**
>
> 则静电场微分方程及其边条件决定的 $\tau$ 中的**电场唯一**。

![图 40](/posts/electrodynamics-note/fig_40.png)

![图 322](/posts/electrodynamics-note/fig_322.png)

即 $\varphi_1'$、$\varphi_1''$ 满足相同方程。条件

![图 323](/posts/electrodynamics-note/fig_323.png)

要证明 $(\varphi_1'\,|\,\varphi_2')$ 和 $(\varphi_1''\,|\,\varphi_2'')$ 的电场相同。

方程相减得

![图 324](/posts/electrodynamics-note/fig_324.png)

![图 325](/posts/electrodynamics-note/fig_325.png)

$$
\int_{\tau_1}d\tau\,\varepsilon_1|\vec E_1'-\vec E_1''|^2+\int_{\tau_2}d\tau\,\varepsilon_2|\vec E_2'-\vec E_2''|^2\overset{?}{=}0\quad\Longleftrightarrow\quad\vec E_1'=\vec E_1'',\ \ \vec E_2'=\vec E_2''
$$

![图 326](/posts/electrodynamics-note/fig_326.png)

## 有导体存在时的唯一性定理（有很大的简化）

**导体等势**：$\varphi_1-\varphi_2=\int_1^2d\vec l\cdot\vec E$；内部不带电，**电荷分布在表面**。

导体外表面：$E_t=0$，$\vec E_n=\dfrac{\sigma_f}{\varepsilon}\vec n$；$\vec n\times(\vec E_2-\vec E_1)=0$，$\vec n\cdot(\varepsilon_2\vec E_2-\varepsilon_1\vec E_1)=\sigma_f$。

> **【有导体时的唯一性定理】**
>
> 若内边界 $S_1,S_2,\cdots$ 有些是导体边界，则若 $\tau$ 分区连续、$\varepsilon_i>0$，$\tau$ 内 $\rho_f$、$\sigma_f$ 已知，对导体边界满足 (1)(2) 之一： (1) 导体电势已知；(2) 导体上总电荷已知，  
> 则解唯一。

**数学证明**：外边界 $S_0$，内边界 $S_1$ 为导体。

![图 41](/posts/electrodynamics-note/fig_41.png)

同样假设有 2 个解 $\varphi'$、$\varphi''$：

![图 327](/posts/electrodynamics-note/fig_327.png)

$S_0$ 边条件与之前一致。则

$$
\nabla\cdot\big[\varepsilon\nabla(\varphi'-\varphi'')\big]=0,\qquad \oint_{S_1}dS\,\varepsilon\frac{\partial}{\partial n}(\varphi'-\varphi'')=0\quad\text{或}\quad(\varphi'-\varphi'')|_{S_1}=0
$$

![图 328](/posts/electrodynamics-note/fig_328.png)

<strong>例：</strong>静电屏蔽。

<strong>例：</strong>孤立导体产生电势分布正比于其总电量。

$$
\nabla\cdot(\varepsilon\nabla\varphi)=0,\qquad \oint_\tau d\vec S\cdot\varepsilon\nabla\varphi=Q
$$

$Q\to\lambda Q$：

$$
\nabla\cdot(\varepsilon\nabla\lambda\varphi)=0,\qquad \oint_\tau d\vec S\cdot\varepsilon\nabla\lambda\varphi=\lambda Q
$$

再由唯一性 Thm，$\lambda\varphi$ 为 $\lambda Q$ 条件的唯一解。

<strong>例：</strong>对于导体组成的体系，第 $i$ 个导体上总电荷为 $q_i$，导体外可以有介质，但无自由电荷。可证空间任意一点 $\vec r$ 处电势与 $q_i$ 的关系是**线性齐次的**：

$$
\varphi(\vec r,q_1,\cdots,q_n)=\sum_{i=1}^{n}p_i(\vec r)q_i\qquad\text{（$p_i(\vec r)$ 与 $q_i$ 无关）}
$$

设第 $i$ 个导体上电势为 $\varphi_i$，则 $\varphi_i=\sum_{j=1}^{n}p_{ij}q_j$；反解得 $q_i=\sum_{j=1}^{n}c_{ij}\varphi_j$。

- $p_{ij}$：**电势系数**——导体 $j$ 带单位电量，其余不带电，导体 $i$ 的电势；

- $c_{ij}$：**电容系数**。

令 $c_j(\vec r)=\sum_ip_i(\vec r)c_{ij}$，则

$$
\varphi(\vec r)=\sum_ip_i(\vec r)q_i=\sum_{ij}p_i(\vec r)c_{ij}\varphi_j=\sum_jc_j(\vec r)\varphi_j .
$$

真空中有两组电荷分布组成的体系：$\rho=\rho_1+\rho_2$，

$$
W=W_1+W_2+W_{\text{相互}} .
$$

将 $W=\dfrac{1}{8\pi\varepsilon_0}\displaystyle\int d\tau\,d\tau'\,\frac{\rho_f(\vec r)\rho_f(\vec r\,{}')}{R}$ 拆为上述 3 部分：

![图 329](/posts/electrodynamics-note/fig_329.png)

$$
W_{\text{相互}}=\int d\tau\,\rho\varphi\quad\text{（点电荷在外场能量：}q\varphi\text{）}
$$

$$
\text{如}\ W_{\text{相互}}=\int d\tau\,\rho_1\varphi_2,\quad \varphi_2=\frac{1}{4\pi\varepsilon_0}\int d\tau'\,\frac{\rho_2(\vec r\,{}')}{R}
$$

静电位能是电场能的**唯象表述**（唯象的外场）。

这是普遍的，即 $W_{\text{tot}}\overset{\text{一般}}{\neq}W_1+W_2$。

- Newton 0st Thm：$m_{\text{tot}}=m_1+m_2$。用 $E=mc^2$，则 Newton 0th Thm 有错误，且 $W_{\text{相互}}\overset{\text{一般}}{<}0$。

- 越微观，$W_{\text{相互}}$ 越重要。

## Thomson Thm

> **【Thomson 定理】**
>
> 电荷在不接地的导体上静态分布恒使静电能取极小值。

若有另一种分布使静电能取极小：目前分布 $\to$ 新分布导致导体上的电荷变化（对绝缘体，电荷无法变）。

**电能变化**

![图 330](/posts/electrodynamics-note/fig_330.png)

![图 42](/posts/electrodynamics-note/fig_42.png)

![图 331](/posts/electrodynamics-note/fig_331.png)

（电荷总量不变；导体外无电荷 or 电荷分布不变。）

从而

$$
\Delta W=\frac12\int d\tau\,\varepsilon\Delta\vec E\cdot\Delta\vec E\geq0 .
$$

反之，若对给定的电势分布 $\varphi(\vec r)$，若某电荷分布 $\rho$ s.t. 静电能极小，相当于**约束变分问题**：

![图 332](/posts/electrodynamics-note/fig_332.png)

引入 Lagrangian 乘子 $\varphi_i$（$\leftarrow$ 物理意义是导体电势）：

$$
\sum_{\text{导体}i}\int_{\text{导体}i}d\tau\,\varphi\delta\rho=0
$$

## 恒定电流的电场

$$
\nabla\cdot\vec D=\rho_f,\qquad \nabla\times\vec E=0,\qquad \vec D=\varepsilon\vec E,\qquad \vec j_c=\gamma\vec E
$$

对稳恒电流有 $\dfrac{\partial\vec j_c}{\partial t}=0$（不随时间变化的传导电流分布）。

**稳态系统**：外界输入能量 $\longrightarrow$ 电场能 $\longrightarrow$ 电子动能 $\longrightarrow$ 晶格热能。

**焦耳定律，热功率**：

$$
W=\frac{Q\,\Delta\varphi}{\Delta t\,\Delta\tau}=\frac{j_c\,\Delta t\,\Delta S\cdot\delta l\,E}{\Delta t\,\Delta S\,\delta l}=\vec j_c\cdot\vec E=\frac{j_c^2}{\gamma}
$$

（$Q=j_c\Delta t\Delta S$，$\Delta\varphi=\delta l\,E$）

![图 43](/posts/electrodynamics-note/fig_43.png)

引入**非静电力**及相应等效电场 $\vec E'=\vec F_{\text{非}}/q$**（非静电力也可对电荷做功）**。

**修改的 Ohm Thm**：$\vec j_c=\gamma(\vec E+\vec E')$。

**电动势**

![图 333](/posts/electrodynamics-note/fig_333.png)

**场方程组**：$\vec j$、$\vec E'$ 不随时间变化 $\Rightarrow$ $\vec E$ 不随时间变化。

$$
\nabla\cdot\vec D=\rho_f,\qquad \nabla\times\vec E=0,\qquad \frac{\partial\rho_f}{\partial t}+\nabla\cdot\vec j_c=0,\qquad \vec j_c=\gamma(\vec E+\vec E')
$$

$$
\frac{\partial\rho_f}{\partial t}=0\ \to\ \nabla\cdot\vec j_c=0\ \to\ \nabla\cdot(\gamma\vec E)=-\nabla\cdot(\gamma\vec E');\qquad \nabla\times\vec E=0,\qquad \nabla\cdot(\varepsilon\vec E)=\rho_f
$$

$\gamma$ 对应 $\varepsilon$，$-\nabla\cdot(\gamma\vec E')$ 对应 $\rho_f$。

**电极 $A$、$B$ 置于导电媒质 $\gamma_1$、$\gamma_2$ 中**

![图 44](/posts/electrodynamics-note/fig_44.png)

$$
\begin{aligned} &\nabla\times\vec E_1=0, && \nabla\times\vec E_2=0, && \gamma_1E_{1n}=\gamma_2E_{2n}\ \ \text{（电流连续）}\\ &\nabla\cdot(\gamma_1\vec E_1)=0, && \nabla\cdot(\gamma_2\vec E_2)=0, && E_{1t}=E_{2t} \end{aligned}
$$

非电极处 $\vec E'=0$，$\gamma_1$、$\gamma_2$ 起 $\varepsilon$ 的作用，$\vec E=-\nabla\varphi$：

$$
\nabla^2\varphi_1=0,\qquad \nabla^2\varphi_2=0,\qquad \gamma_1\frac{\partial\varphi_1}{\partial n}=\gamma_2\frac{\partial\varphi_2}{\partial n},\qquad \varphi_1|_{\text{边界}}=\varphi_2|_{\text{边界}}
$$

加上电极 $A$、$B$ 性质及无穷远自然边条件，电极为理想导体 $\gamma=\infty$：

$$
\vec j_c=\gamma\vec E\ (\vec E'=0)\ \to\ \vec E=0,\qquad\text{电极为{等势体}}.
$$

$$
\text{边条件}\ \left\{\begin{aligned}\varphi_A-\varphi_B&=V\\ Q_A&=-Q_B\end{aligned}\right.\qquad \varphi_B=0,\quad\varphi_A=V
$$

加上无穷远自然边条件 $\varphi|_\infty\to\frac1r$，方程组**解唯一**。

$$
\rho_f=\nabla\cdot\vec D=\nabla\cdot(\varepsilon\vec E),\qquad \sigma_f=D_{2n}-D_{1n},\qquad \sigma=\varepsilon_0(E_{2n}-E_{1n})
$$

若媒质均匀，$\gamma$、$\varepsilon$ 为常数，则 $\rho_f=0$。

## 2.6　Green 函数

**一般情况**

给定 $V$ 内电荷分布 $\rho$ 以及

$$
\left\{\begin{array}{l}V\text{ 边界 }S\text{ 上的 }\varphi_S\\[0.5ex] \text{边界电场法向分量 }\dfrac{\partial\varphi}{\partial n}\Big|_S\\[1ex] \text{或无穷远自然边条件}\end{array}\right.\quad\text{边条件之一}
$$

求 $V$ 内各点电势：

![图 334](/posts/electrodynamics-note/fig_334.png)

$$
\xrightarrow[\text{化为点源边值问题}]{\text{Green 函数}} \left\{\begin{array}{l}\nabla'^2G(\vec r\,{}',\vec r)=-\dfrac{1}{\varepsilon_0}\delta(\vec r\,{}'-\vec r)\quad\text{（点电荷电势）}\\[1ex] G\text{ 对应边条件}\end{array}\right.
$$

点电荷电势可用镜像法等方法求解。

![图 335](/posts/electrodynamics-note/fig_335.png)

（第三步用到 $\nabla'\cdot\big((\nabla'\varphi)G\big)=(\nabla'\varphi)\cdot\nabla'G+\nabla'^2\varphi\,G$。）

**一类边值**：$\varphi|_{\vec r\in S}$ 已知，取 $G$ 对应边条件为 $G(\vec r\,{}',\vec r)|_{\vec r\,{}'\in S}=0$，

![图 336](/posts/electrodynamics-note/fig_336.png)

![图 337](/posts/electrodynamics-note/fig_337.png)

**二类边值**：$\dfrac{\partial\varphi}{\partial n}\Big|_S$ 已知，取

$$
\frac{\partial G(\vec r\,{}',\vec r)}{\partial n}\Big|_{\vec r\in S}=c,\qquad 1=-\varepsilon_0cS_V\quad\text{（}S_V\text{：表面积）}
$$

（不可以取 0，这为点源的电量；这样取才自洽。）此时

![图 338](/posts/electrodynamics-note/fig_338.png)

**第一、二类混合边条件**：$S=S_1+S_2$，$\varphi|_{S_1}$、$\dfrac{\partial\varphi}{\partial n}\Big|_{S_2}$ 已知，相应

$$
G(\vec r\,{}',\vec r)|_{\vec r\,{}'\in S_1}=0,\qquad \frac{\partial G(\vec r\,{}',\vec r)}{\partial n'}\Big|_{\vec r\,{}'\in S_2}=c .
$$

**无界空间**（$V$ 无穷大）：$\varphi|_\infty$ 满足无穷远自然边条件，$G(\vec r\,{}',\vec r)|_\infty$ 满足无穷远自然边条件，

$$
\varphi(\vec r)=\int_Vd\tau'\,\rho(\vec r\,{}')G(\vec r\,{}',\vec r).
$$

这里特别讨论下**二类边值问题**：

$$
1=\int_Vd\tau'\,\delta(\vec r\,{}'-\vec r)=-\varepsilon_0\int_Vd\tau'\,\nabla'\cdot\big(\nabla'G(\vec r\,{}',\vec r)\big)=-\varepsilon_0\int_VdS'\,\frac{\partial}{\partial n'}G(\vec r\,{}',\vec r)
$$

$$
\frac{\partial G(\vec r\,{}',\vec r)}{\partial n'}\Big|_{\vec r\,{}'\in S}=c\quad\text{（取为常数最简单，不过也要自洽）},\qquad 1=-\varepsilon_0cS_V
$$

**格林函数：例**

**无界空间的 Green 函数**

$$
G(\vec r,\vec r\,{}')=\frac{1}{4\pi\varepsilon_0}\frac{1}{|\vec r-\vec r\,{}'|},\qquad\text{从而}\quad \varphi(\vec r)=\frac{1}{4\pi\varepsilon_0}\int d\tau'\,\frac{\rho(\vec r\,{}')}{|\vec r-\vec r\,{}'|}
$$

**上半空间（$z>0$）第一类边值问题格林函数**（已知 $\varphi(x,y,z=0)$）

![图 45](/posts/electrodynamics-note/fig_45.png)

$$
G(\vec r,\vec r\,{}')=\frac{1}{4\pi\varepsilon_0}\Big(\frac{1}{|\vec r-\vec r\,{}'|}-\frac{1}{|\vec r-x'\vec e_x-y'\vec e_y+z'\vec e_z|}\Big)
$$

回忆一类边值问题解

$$
\varphi(\vec r)=\int_Vd\tau'\,\rho(\vec r\,{}')G(\vec r\,{}',\vec r)+\varepsilon_0\oint_SdS'\,\varphi(\vec r\,{}')\frac{\partial G(\vec r\,{}',\vec r)}{\partial n}
$$

<strong>（$\varphi(\vec r\,{}')$ 实际与已知的边界电势分布有关。）</strong>从而

![图 339](/posts/electrodynamics-note/fig_339.png)

**球外空间 $r>r_0$ 的一类边值问题**

首先对 $G$：$G|_{r=r_0}=0$，$G|_\infty$ 自然。这便是接地导体球的电像法。

$$
G(\vec r,\vec r\,{}')=\frac{1}{4\pi\varepsilon_0}\bigg(\frac{1}{|\vec r-\vec r\,{}'|}-\frac{\frac{r_0}{r'}}{\big|\vec r-\frac{r_0^2}{r'^2}\vec r\,{}'\big|}\bigg)
$$

从而一类边值问题的解为

![图 340](/posts/electrodynamics-note/fig_340.png)

## 2.7　静电场能量

![图 341](/posts/electrodynamics-note/fig_341.png)

对静电场：$\varphi|_{r\to\infty}\sim\frac1r$，$D|_{r\to\infty}\sim\frac{1}{r^2}$ $\Rightarrow$ $\oint_\infty d\vec S\cdot\varphi\vec D\to0$。从而

$$
W=\frac12\int d\tau\,\vec E\cdot\vec D=\frac12\int_\infty d\tau\,\rho_f\varphi=\frac{1}{8\pi}\int d\tau\,d\tau'\,\frac{\rho_f(\vec r\,{}')\rho_f(\vec r)}{\varepsilon R} .
$$

对真空中的电荷分布 $\rho(\vec r)=\rho_f(\vec r)$：

> **【真空电磁能】**
> 
> $$W=\frac{1}{8\pi\varepsilon_0}\int d\tau\,d\tau'\,\frac{\rho_f(\vec r)\rho_f(\vec r\,{}')}{R}$$
>

## 稳恒电流磁场

**矢势及其方程**

![图 342](/posts/electrodynamics-note/fig_342.png)

无散矢量场 $\vec B$ $\Rightarrow$ $\vec A(\vec r)\equiv\displaystyle\int_0^1d\lambda\,\vec B(\lambda\vec r)\times(\lambda\vec r)$，

![图 343](/posts/electrodynamics-note/fig_343.png)

$\vec A$ 不唯一，可差一个规范变换 $\vec A'=\vec A+\nabla\chi$。**Coulomb 规范**：$\nabla\cdot\vec A=0$。

$$
\vec B=\nabla\times\vec A\ \Rightarrow\ \nabla\cdot(\nabla\times\vec A)=\nabla\cdot\vec B=0\quad\text{（意味着无磁单极）}
$$

$$
\vec A\big|_{\text{Coulomb}}=\int d\tau'\,\frac{\mu_0\vec j}{4\pi R}\quad\text{（静电场、静磁场）}
$$

**均匀介质中**

$$
\nabla^2\vec A-\nabla(\nabla\cdot\vec A)=-\nabla\times(\nabla\times\vec A)=-\nabla\times\vec B=-\mu\nabla\times\vec H=-\mu\vec j_c
$$

Coulomb Gauge：$\nabla^2\vec A=-\mu\vec j_c$（Laplace）。

**稳恒电流磁场能量**

![图 344](/posts/electrodynamics-note/fig_344.png)

从而

$$
W=\frac12\int_\infty d\tau\,\vec A\cdot\vec j_c=\frac{\mu_0}{8\pi}\int_\infty d\tau\,d\tau'\,\frac{\vec j_c(\vec r)\cdot\vec j(\vec r\,{}')}{R} .
$$

偏振、**有效光子质量**、**多极展开**　（与讨论密切相关）

对真空中电流

$$
W=\frac{\mu_0}{8\pi}\int_\infty d\tau\,d\tau'\,\frac{\vec j_c(\vec r)\cdot\vec j_c(\vec r\,{}')}{R} .
$$

类似地将真空电流分布拆为 2 部分：$\vec j=\vec j_1+\vec j_2$，$W=W_1+W_2+W_3$，

$$
W_i=\frac12\frac{\mu_0}{4\pi}\int_\infty\frac{d\tau\,d\tau'\,\vec j_i(\vec r)\cdot\vec j_i(\vec r\,{}')}{R},\qquad W_3=\frac{\mu_0}{4\pi}\int_\infty\frac{d\tau\,d\tau'\,\vec j_1\cdot\vec j_2}{R}
$$

形式地将 $\vec j_1$ 视为外场 $\to$ $W=\int d\tau\,\vec j\cdot\vec A_{\text{外场}}$。

**磁场问题的一般解法**：无传导电流、**无剩磁**，与电场类比即可：

$$
\vec H\leftrightarrow\vec E,\qquad \vec B\leftrightarrow\vec D,\qquad \mu\leftrightarrow\varepsilon\qquad\text{（Laplace，分离变量法）}
$$

对应的可构造磁标势 $\varphi_m$：$-\nabla\varphi_m=\vec H$。

**无传导电流而有剩磁**

$$
\text{介质内}\ \left\{\begin{aligned}\nabla\times\vec H_1&=0\\ \nabla\cdot\vec B_1&=0\end{aligned}\right.\qquad \text{介质外}\ \left\{\begin{aligned}\nabla\times\vec H_2&=0\\ \nabla\cdot\vec B_2&=0\end{aligned}\right.
$$

$$
\text{边界上}\ \left\{\begin{aligned}H_{1t}&=H_{2t}\\ B_{1n}&=B_{2n}\end{aligned}\right.\qquad \text{电磁性质方程}\ \left\{\begin{aligned}\vec B_2&=\mu_0\vec H_2\\ \vec B_1&=\mu_1\vec H_1+\mu_0\vec M_0\end{aligned}\right.
$$

因为无传导电流，仍有 $\nabla^2\varphi_m=0$。上述方程改写为用 $\vec H$ 表示：

![图 345](/posts/electrodynamics-note/fig_345.png)

对比

![图 346](/posts/electrodynamics-note/fig_346.png)

则剩磁视为“自由电荷”即可：

$$
\rho_f=-\nabla\cdot(\mu_0\vec M_0),\qquad \sigma_f=\mu_0M_{0n} .
$$

**永久磁铁 $\mu=\mu_0$**：对应 $\varepsilon=\varepsilon_0$ 无介质，从而无极化电荷，电场完全由 $\rho_f$、$\sigma_f$ 产生：

$$
\vec E=\int d\tau'\,\frac{\rho_f\vec R}{4\pi\varepsilon_0R^3}+\int dS'\,\frac{\sigma_f\vec R}{4\pi\varepsilon_0R^3}
$$

对应

$$
\vec H=-\int d\tau'\,\frac{\nabla'\cdot(\mu_0\vec M_0)\vec R}{4\pi\mu_0R^3}+\int dS\,\frac{\mu_0M_{0n}\vec R}{4\pi\mu_0R^3} .
$$

若为**非永久磁铁**，将有极化电荷（磁荷）贡献于 $\vec H$，但它仅有自由电荷贡献。

**有传导电流**

![图 347](/posts/electrodynamics-note/fig_347.png)

设法变为无传导电流问题：

$$
\vec B_0=\int d\tau'\,\frac{\mu_0\vec j_c\times\vec R}{4\pi R^3}+\int dS'\,\frac{\mu_0\vec i_c\times\vec R}{4\pi R^3}
$$

$$
\nabla\cdot\vec B_0=0,\qquad \nabla\times\vec B_0=\mu_0\vec j,\qquad \vec n\times(\vec B_{02}-\vec B_{01})=\mu_0\vec i_c,\qquad \vec n\cdot(\vec B_{02}-\vec B_{01})=0
$$

---

## Part.7　李-维势、电磁质量与电磁阻尼、电磁波的散射、色散与吸收

明天晚上，THU电动之夜～芜湖～电不动了😅

四大的笔记也差不多告一段落了，今后也要继续努（摸）力（鱼）

令

$$
\vec H=\frac{1}{\mu_0}\vec B_0+\vec H',\qquad \vec B=\mu\vec H=\frac{\mu}{\mu_0}\vec B_0+\mu\vec H' .
$$

则 $\vec H'$ 满足的方程为

![图 348](/posts/electrodynamics-note/fig_348.png)

则

$$
\vec H'\sim\vec E,\qquad \mu\sim\varepsilon,\qquad -(\nabla\mu)\cdot\frac{\vec B_0}{\mu_0}\sim\rho_f,\qquad \frac{\mu_1-\mu_2}{\mu_0}\vec n\cdot\vec B_0\sim\sigma_f .
$$

## 磁镜像法

![图 46](/posts/electrodynamics-note/fig_46.png)

![图 349](/posts/electrodynamics-note/fig_349.png)

磁化电流一部分附在 $\vec j_c$ 上，使其变为 $\mu_r\vec j_c$；另一部分在介质交界面上 $\vec i\,{}'$。

- $\mu_r\vec j_c$ 产生磁感应强度 $\vec B_0$；

- $\vec i\,{}'$ 在 1、2 介质中产生磁感应强度分别为 $\vec B_{10}$、$\vec B_{20}$。

从而 $\vec B_1=\vec B_0+\vec B_{10}$，$\vec B_2=\vec B_0+\vec B_{20}$。

$\vec i\,{}'$ 的效果用非求解区 $\vec j\,{}'$、$\vec j\,{}''$ 来代表：$\vec i\,{}'$ 将产生对称的场，则 $\vec j\,{}'$ 与 $\vec j_c$ 同位置，$\vec j\,{}''$ 位于介质 2 中 $\vec j_c$ 的镜像位置。

![图 350](/posts/electrodynamics-note/fig_350.png)

（$\mu_{1r}$ 已将周围的磁化电荷考虑。）

**用边条件来确定镜像电流**：$\vec R_1=(-x_0,y,z)$，$\vec R_2=(x_0,y,z)$，$R_1\equiv R_2\equiv R$。

![图 351](/posts/electrodynamics-note/fig_351.png)

$B_{1n}=B_{2n}$（$n$ 方向）：

$$
(\vec j_t''+\mu_{1r}\vec j_{ct})\times(y\vec e_2+z\vec e_3)=(\vec j_t''+\mu_{1r}\vec j_{ct})\times(y\vec e_2+z\vec e_3)
$$

$\vec H_{1t}=\vec H_{2t}$（$t$ 方向）：

![图 352](/posts/electrodynamics-note/fig_352.png)

$H_t$ 连续式 $\to$

![图 353](/posts/electrodynamics-note/fig_353.png)

得

$$
J'=J''=\frac{\mu_2-\mu_1}{\mu_2+\mu_1}\mu_{1r}J_c\qquad\text{（模的比例关系）}
$$

## Chap.6　带电粒子的相互作用

**运动带电粒子的电磁场**

**运动点电荷**

$$
\rho(\vec r,t)=q\delta(\vec r-\vec r_0(t)),\qquad \vec j(\vec r,t)=\rho(\vec r,t)\vec v(\vec r,t)=q\vec v_0(t)\delta(\vec r-\vec r_0(t))
$$

**推迟势**

![图 354](/posts/electrodynamics-note/fig_354.png)

$\delta$ 函数仅在 $\vec r\,{}'-\vec r_0(t-\frac{|\vec r-\vec r\,{}'|}{c})=0$ 处不为 0。假设此方程解为 $\vec r^{\,*}$：

![图 355](/posts/electrodynamics-note/fig_355.png)

![图 47](/posts/electrodynamics-note/fig_47.png)

![图 356](/posts/electrodynamics-note/fig_356.png)

$$
\int d^3x'\,\delta\Big(\vec r\,{}'-\vec r_0\big(t-\tfrac{|\vec r-\vec r\,{}'|}{c}\big)\Big)=\int d^3x^{*\prime}\,\frac{1}{J(\vec r,\vec r\,{}')}\delta(\vec r^{\,*\prime})=\frac{1}{J(\vec r,\vec r^{\,*})}
$$

换元 $\vec r^{\,*\prime}=\vec r\,{}'-\vec r_0(t-\frac{|\vec r-\vec r\,{}'|}{c})$（将 $t$、$\vec r$ 视为参数）， $d^3x^{*\prime}=\Big\|\dfrac{\partial x^{*\prime}}{\partial x'}\Big\|d^3x'=J_t(\vec r,\vec r\,{}')\,d^3r'$。分量：

![图 357](/posts/electrodynamics-note/fig_357.png)

从而

> **【Liénard–Wiechert 势（李纳-维谢尔势）】**
> 
> $$\varphi(\vec r,t)=\underbrace{\frac{q}{4\pi\varepsilon_0|\vec r-\vec r^{\,*}|}}_{t^*\text{ 瞬间作用}}\cdot\underbrace{\frac{1}{1-\frac{(\vec r-\vec r^{\,*})\cdot\vec v^{\,*}}{|\vec r-\vec r^{\,*}|c}}}_{\text{因子}},\qquad \vec A(\vec r,t)=\frac{\mu_0q\vec v^{\,*}}{4\pi|\vec r-\vec r^{\,*}|}\cdot\frac{1}{1-\frac{(\vec r-\vec r^{\,*})\cdot\vec v^{\,*}}{|\vec r-\vec r^{\,*}|c}}$$
>

**运动带电粒子电磁场**

从 L-W 势进一步得 $\vec E$、$\vec B$ 场：

![图 358](/posts/electrodynamics-note/fig_358.png)

$\vec r^{\,*}$ 满足方程 $\vec r^{\,*}-\vec r_0\big(t-\frac{|\vec r-\vec r^{\,*}|}{c}\big)=0$。

**求导的辅助公式**：$\vec R^*=\vec r-\vec r^{\,*}$，$\vec r^{\,*}=\vec r_0(t^*)$。

![图 359](/posts/electrodynamics-note/fig_359.png)

![图 360](/posts/electrodynamics-note/fig_360.png)

$$
R^*=c(t-t^*)\ \to\ \frac{\partial R^*}{\partial t}=c-c\frac{\partial t^*}{\partial t},\qquad \nabla R^*=-c\nabla t^*
$$

![图 361](/posts/electrodynamics-note/fig_361.png)

$\nabla t^*$ 的求解：

![图 362](/posts/electrodynamics-note/fig_362.png)

![图 363](/posts/electrodynamics-note/fig_363.png)

从而

![图 364](/posts/electrodynamics-note/fig_364.png)

![图 365](/posts/electrodynamics-note/fig_365.png)

**$\big(\partial_iv_j^*\big)R_j=\Big(\dfrac{\partial v_j^*}{\partial x_i}\Big)R_j=\dfrac{\partial t^*}{\partial x_i}\dfrac{\partial v_j^*}{\partial t^*}R_j$**

![图 366](/posts/electrodynamics-note/fig_366.png)

![图 367](/posts/electrodynamics-note/fig_367.png)

$\varepsilon_0\mu_0=\frac{1}{c^2}$，$\mu_0=\frac{1}{c^2\varepsilon_0}$：

![图 368](/posts/electrodynamics-note/fig_368.png)

$$
\frac{R^*}{S^*}=\frac{1}{1-\frac{\vec R^*\cdot\vec v^{\,*}}{R^*c}}=1+\frac{R^*}{S^*}\frac{\vec R^*\cdot\vec v^{\,*}}{R^*c}
$$

![图 369](/posts/electrodynamics-note/fig_369.png)

![图 370](/posts/electrodynamics-note/fig_370.png)

$$
(\vec R^*\cdot\vec a^{\,*})\vec R^*+\frac{R^*}{c}\vec a^{\,*}(\vec R^*\cdot\vec v^{\,*}),\qquad -S^*\frac{R^*}{c^2}\vec a^{\,*}=-\frac{R^{*2}}{c^2}\Big(1-\frac{\vec R^*\cdot\vec v^{\,*}}{R^*c}\Big)\vec a^{\,*}
$$

综上可得

> **【运动点电荷的场】**
> 
> $$\vec E(\vec r,t)=\underbrace{\frac{q}{4\pi\varepsilon_0S^{*3}}\Big(\vec R^*-\frac{R^*\vec v^{\,*}}{c}\Big)\Big(1-\frac{v^{*2}}{c^2}\Big)}_{\vec E_{\text{非辐}}} +\underbrace{\frac{q}{4\pi\varepsilon_0c^2S^{*3}}\Big[\vec R^*\times\Big[\Big(\vec R^*-\frac{R^*\vec v^{\,*}}{c}\Big)\times\vec a^{\,*}\Big]\Big]}_{\vec E_{\text{辐}}}$$
> 
> $$\vec B(\vec r,t)=\frac{\vec R^*}{cR^*}\times\vec E(\vec r,t),\qquad \vec R^*=\vec r-\vec r^{\,*},\quad \vec a^{\,*}\equiv\frac{d^2\vec r_0(t)}{dt^2}\Big|_{t=t^*},\quad S^*=R^*\Big(1-\frac{\vec R^*\cdot\vec v^{\,*}}{R^*c}\Big)$$
>

（$\vec a^{\,*}$：发信号时的加速度。）

- 点电荷的电磁场以球面波的形式，以光速向外传播；

- 球面波的球面上各位置的电磁场不同；

- 从电磁波角度理解点电荷产生的静电场。

![图 371](/posts/electrodynamics-note/fig_371.png)

$$
\vec B=\vec B_{\text{非辐}}+\vec B_{\text{辐}},\qquad \vec B_{\text{非辐}}=\frac{\vec R^*}{cR^*}\times\vec E_{\text{非辐}},\qquad \vec B_{\text{辐}}=\frac{\vec R^*}{cR^*}\times\vec E_{\text{辐}}
$$

令

$$
\vec R=\vec R^*-\frac{R^*\vec v^{\,*}}{c},
$$

即那点之后保持匀速直线运动的<strong>“伪相对位置”</strong>。

![图 48](/posts/electrodynamics-note/fig_48.png)

![图 372](/posts/electrodynamics-note/fig_372.png)

![图 373](/posts/electrodynamics-note/fig_373.png)

（目的是得到与 $R^*$ 无关的 $S^{*2}$ 表达式。）

从而

$$
\vec E_{\text{非辐}}=\frac{q\vec R}{4\pi\varepsilon_0S^3}\Big(1-\frac{v^{*2}}{c^2}\Big),\qquad \vec B_{\text{非辐}}=\frac{\vec v^{\,*}}{c^2}\times\vec E_{\text{非辐}}
$$

其中伪相对位矢 $\vec R=\vec R^*-R^*\frac{\vec v^{\,*}}{c}$，$S^2=\big(1-\frac{v^{*2}}{c^2}\big)R^2+\frac{(\vec R\cdot\vec v^{\,*})^2}{c^2}$。

**匀速运动时**，$\vec r_0(t)=\vec Vt$ $\Rightarrow$ $\vec v^{\,*}\equiv\vec V$，$\vec r^{\,*}=\vec Vt^*$，$c(t-t^*)=R^*=|\vec r-\vec r^{\,*}|$，仅有非辐射场。

$$
\vec R=\vec R^*-R^*\frac{\vec v^{\,*}}{c}=\vec r-\vec r^{\,*}-\vec v^{\,*}(t-t^*)=\vec r-\vec Vt^*-\vec V(t-t^*)=\vec r-\vec Vt
$$

![图 374](/posts/electrodynamics-note/fig_374.png)

当 $v^*\ll c$ 时，$\vec E_{\text{非辐}}$ 各方向数值相同；$v^*\to c$，$E_{\text{非辐}\parallel}\to0$，$E_{\text{非辐}\perp}\to\infty$。

![图 49](/posts/electrodynamics-note/fig_49.png)

**再来看辐射部分**

$$
\vec E_{\text{辐}}=\frac{q}{4\pi\varepsilon_0c^2S^{*3}}\Big[\vec R^*\times\Big[\Big(\vec R^*-\frac{R^*\vec v^{\,*}}{c}\Big)\times\vec a^{\,*}\Big]\Big],\qquad \vec B_{\text{辐}}=\frac{\vec R^*}{cR^*}\times\vec E_{\text{辐}}
$$

性质：$\vec E_{\text{辐}}\perp\vec R^*$，$\vec n^*=\frac{\vec R^*}{R^*}$，$\vec n^*\cdot\vec E_{\text{辐}}=0$，**横波**。

**$\bigstar$** 匀速运动粒子一定不会产生辐射？——$v^*< c$ 时（除了 $\vec a^{\,*}$ 项，还有分母中 $S^*$ 项）。

对匀速运动粒子，$\vec n^*\cdot\frac{\vec v^{\,*}}{c}=1$ 时有 $S^*=0$，$\frac00$ $\to$ **Cerenkov Radiation**。

**辐射能流密度**

![图 375](/posts/electrodynamics-note/fig_375.png)

$$
I^*\equiv\int_{S^*}d\Omega^*\,\frac{dI^*}{d\Omega^*}=\int_{S^*}d\vec\sigma^*\cdot\Big(\vec S\frac{dt}{dt^*}\Big)=\int_{S^*}d\Omega^*\,R^{*2}\vec n^*\cdot\Big(\vec S\frac{dt}{dt^*}\Big)
$$

![图 376](/posts/electrodynamics-note/fig_376.png)

由 $\dfrac{\partial t^*}{\partial t}=\dfrac{1}{1-\frac{\vec R^*}{R^*}\cdot\frac{\vec v^{\,*}}{c}}$ $\to$ $\dfrac{dt}{dt^*}=1-\vec n^*\cdot\dfrac{\vec v^{\,*}}{c}$。从而

$$
\frac{dI^*}{d\Omega^*}=\frac{q^2}{16\pi^2\varepsilon_0c^3}\frac{\big|\vec n^*\times\big[(\vec n^*-\frac{\vec v^{\,*}}{c})\times\vec a^{\,*}\big]\big|^2}{\big(1-\frac{\vec v^{\,*}\cdot\vec n^*}{c}\big)^5}
$$

![图 377](/posts/electrodynamics-note/fig_377.png)

![图 378](/posts/electrodynamics-note/fig_378.png)

![图 50](/posts/electrodynamics-note/fig_50.png)

![图 379](/posts/electrodynamics-note/fig_379.png)

**(1) $\vec a^{\,*}\parallel\vec v^{\,*}$ 时**，令 $\langle\vec v^{\,*},\vec n^*\rangle=\theta^*$：

![图 380](/posts/electrodynamics-note/fig_380.png)

从而

$$
\frac{dI^*}{d\Omega^*}=\frac{q^2a^{*2}\sin^2\theta^*}{16\pi^2\varepsilon_0c^3\big(1-\frac{v^*}{c}\cos\theta^*\big)^5},\qquad I^*=\frac{q^2}{6\pi\varepsilon_0c^3}\frac{a^{*2}}{\big(1-\frac{v^{*2}}{c^2}\big)^3}
$$

总功率比非相对论情形多了因子 $\big(1-\frac{v^{*2}}{c^2}\big)^{-3}$。辐射最强方向 $\theta_0^*$，越高速越接近 $\theta_0^*=0$。

![图 51](/posts/electrodynamics-note/fig_51.png)

**(2) $\vec a^{\,*}\perp\vec v^{\,*}$ 时**，$\vec v^{\,*}$ 为 $z$ 轴，$\vec a^{\,*}$ 为 $x$ 轴。从而

$$
\Big|\vec n^*\times\Big[\Big(\vec n^*-\frac{\vec v^{\,*}}{c}\Big)\times\vec a^{\,*}\Big]\Big|^2=a^{*2}\Big[\Big(1-\frac{v^*}{c}\cos\theta^*\Big)^2-\Big(1-\frac{v^{*2}}{c^2}\Big)\sin^2\theta^*\cos^2\phi^*\Big]
$$

![图 381](/posts/electrodynamics-note/fig_381.png)

对 $xz$ 平面，$\phi^*=0$：

$$
\frac{dI^*}{d\Omega^*}=\frac{q^2a^{*2}}{16\pi^2\varepsilon_0c^3}\frac{\big(\frac{v^*}{c}-\cos\theta^*\big)^2}{\big(1-\frac{v^*}{c}\cos\theta^*\big)^5}
$$

![图 52](/posts/electrodynamics-note/fig_52.png)

$I^*$ 比非相对论情形多因子 $\big(1-\frac{v^{*2}}{c^2}\big)^{-2}$，但比 $\vec a^{\,*}\parallel\vec v^{\,*}$ 情形多 $\big(1-\frac{v^{*2}}{c^2}\big)$。辐射分布非轴对称：$\phi^*=0,\pi$ 最弱，$\phi^*=\frac\pi2$ 最强。高速运动时 $\theta^*=0$ 辐射最强。

**辐射频谱分析**

$$
\vec E_{\text{辐}}(\vec r,t)=\int_{-\infty}^{+\infty}d\omega\,\vec E_\omega(\vec r)e^{-i\omega t},\qquad \vec E_\omega(\vec r)=\frac{1}{2\pi}\int_{-\infty}^{+\infty}dt\,\vec E_{\text{辐}}(\vec r,t)e^{i\omega t}
$$

**对运动的点电荷**

![图 382](/posts/electrodynamics-note/fig_382.png)

![图 383](/posts/electrodynamics-note/fig_383.png)

（对 $t$ 积分，而使与 $t$ 无关。）

**轫致辐射**：带电粒子入射到物质靶上，在碰撞过程中减速产生辐射（有 $\vec a^{\,*}$）。

$$
\Big(\frac{dW}{d\Omega}\Big)^*=\int_{-\infty}^{+\infty}dt^*\Big(\frac{dI^*}{d\Omega^*}\Big)\qquad\text{（单位立体角辐射的总能量）}
$$

（$\frac{dI^*}{d\Omega^*}=R^{*2}\vec n^*\cdot\big(\vec S\frac{dt}{dt^*}\big)$，$\vec S=\varepsilon_0cE_{\text{辐}}^2\vec n^*$。）

![图 384](/posts/electrodynamics-note/fig_384.png)

利用 $\frac{1}{2\pi}\int_{-\infty}^{+\infty}dt\,e^{i\omega t}=\delta(\omega)$：

![图 385](/posts/electrodynamics-note/fig_385.png)

> **【单位立体角辐射的总能量的频谱】**
> 
> $$\Big(\frac{dW_\omega^*}{d\Omega}\Big)=4\pi\varepsilon_0cR^{*2}\vec E_\omega(\vec r)\cdot\vec E_\omega^*(\vec r)$$
>

![图 386](/posts/electrodynamics-note/fig_386.png)

（$\Theta$ 为 $\vec n^*$ 与 $\Delta\vec v^{\,*}$ 夹角。）

$$
W_\omega^*=\int d\Omega\Big(\frac{dW_\omega^*}{d\Omega}\Big)=\int d\Omega\,4\pi\varepsilon_0cR^{*2}\vec E_\omega(\vec r)\cdot\vec E_\omega^*(\vec r)
$$

![图 387](/posts/electrodynamics-note/fig_387.png)

![图 53](/posts/electrodynamics-note/fig_53.png)

## 切伦柯夫（Cerenkov）辐射

**无穷大均匀介质 $(\mu,\varepsilon)$ 中的辐射场**

![图 388](/posts/electrodynamics-note/fig_388.png)

![图 389](/posts/electrodynamics-note/fig_389.png)

则

![图 390](/posts/electrodynamics-note/fig_390.png)

$$
\vec A_\omega(\vec r)=\frac{e\mu}{8\pi^2r}e^{i\frac{\omega rn}{c}}\int_{-\infty}^{+\infty}dt\,\vec v_0(t)e^{i\omega(t-\frac nc\vec n\cdot\vec r_0(t))}
$$

**匀速运动**：$\vec v_0(t)=\vec v_0$，$\vec r_0(t)=\vec r_0+\vec v_0t$，$\frac nc=\frac1v$。

![图 391](/posts/electrodynamics-note/fig_391.png)

- 对真空：$v=c$，$v_0< c$，$\frac{\vec n\cdot\vec v_0}{v}=\vec n\cdot\frac{\vec v_0}{c}<1$，从而 $\delta\big[\omega(1-\frac{\vec n\cdot\vec v_0}{v})\big]$ 恒为零；

- 对介质：$v< c$，$v_0< c$，可能有 $\frac{\vec n\cdot\vec v_0}{v}=1$，$\cos\theta=\frac{v}{v_0}$。

此时辐射场为 **Cerenkov 辐射**：带电粒子速度超过介质中光速；介质内产生诱导电流，激发次波与原来粒子电磁场相互干涉。

![图 392](/posts/electrodynamics-note/fig_392.png)

从而

![图 393](/posts/electrodynamics-note/fig_393.png)

（仅当 $1-\frac{\vec n\cdot\vec v_0}{v}=0$ 才非零；$\vec n\cdot\vec v_0=v_0\cos\theta$。）

![图 394](/posts/electrodynamics-note/fig_394.png)

![图 395](/posts/electrodynamics-note/fig_395.png)

$v=v(\omega)$：$W_\omega$ 只在 $v(\omega)< v_0$ 所给出频段中有**非 0 贡献**。

$\cos\theta=\frac{v(\omega)}{v_0}$：不同频段电磁波辐射角亦不相同。用滤波器选一定频段，则可以得 $\theta$ 值 $\to$ 粒子速度。

Cerenkov Radiation 常用于粒子计数器。

## 带电粒子电磁场对粒子本身的反作用

有一外非电磁力作用于电子，使其在 $dt$ 时间内移动距离为 $d\vec l$：

$$
\vec F_{\text{非电磁}}+\underbrace{\vec F_{\text{电磁}}}_{\text{自己产生电磁场对自己的作用}}=m\vec a
$$

从能量转化与守恒定律来考虑：

$$
\vec F_{\text{非电磁}}+\vec F_{\text{电磁}}=m\vec a,\qquad -\oint d\vec\sigma\cdot\vec S=\int_VdV\,f_{\text{电磁}}+\frac{d}{dt}\int_VdV\,w
$$

$$
(\vec F_{\text{非电磁}}-m\vec a)\cdot d\vec l=-\vec F_{\text{电磁}}\cdot d\vec l=-\int dV\,\vec f_{\text{电磁}}\cdot d\vec l=\underbrace{dW_{\text{自}}+\oint d\vec\sigma\cdot\vec S\,dt}_{\text{统称为 }dW_{\text{电磁}}}
$$

（运动时此项可能非 0。）

$$
W_{\text{自}}=\int_\infty dV\,\frac12\Big(\varepsilon_0E^2+\frac{1}{\mu_0}B^2\Big),\qquad dW_{\text{辐}}=\oint_\infty d\vec\sigma\cdot\vec S=\int_{t_1}^{t_2}dt\,I
$$

$dW_{\text{电磁}}\equiv dW_{\text{自}}+dW_{\text{辐}}$ 是**带电粒子运动产生电磁场造成能量变化**，讨论包含受自己场的作用力。

- 不带电粒子：$dW_{\text{电磁}}=0\ \to\ (\vec F_{\text{非电磁}}-m\vec a)\cdot d\vec l=0\ \to\ \vec F_{\text{非电磁}}=m\vec a$；

- 带电粒子：$dW_{\text{电磁}}\neq0\ \to\ (\vec F_{\text{非电磁}}-m\vec a)\cdot d\vec l=dW_{\text{电磁}}=dW_{\text{自}}+dW_{\text{辐}}$。

**Model**：均匀分布在 $r_0$ 球中的电荷，总电量 $-e$。

$$
E=\begin{cases}-\dfrac{er}{4\pi\varepsilon_0r_0^3} & r\le r_0\\[2ex] -\dfrac{e}{4\pi\varepsilon_0r^2} & r>r_0\end{cases}
$$

![图 396](/posts/electrodynamics-note/fig_396.png)

$$
W_{\text{自}}=W_e+W_m
$$

其中

![图 397](/posts/electrodynamics-note/fig_397.png)

$$
W_{\text{自}}=W_e\Big(1+\frac{2v^2}{3c^2}\Big),\qquad dW_{\text{自}}=\frac{4}{3c^2}W_e\vec v\cdot\vec a\,dt
$$

![图 398](/posts/electrodynamics-note/fig_398.png)

讨论 $\vec v\cdot\vec a|_{t_1}=\vec v\cdot\vec a|_{t_2}$ 的情形：

$$
W_{\text{辐}}=-\frac{\mu_0e^2}{6\pi c}\int_{t_1}^{t_2}dt\,\vec v\cdot\dot{\vec a},\qquad dW_{\text{辐}}=-\frac{\mu_0e^2}{6\pi c}\vec v\cdot\dot{\vec a}\,dt
$$

从而代入 $(\vec F_{\text{非电磁}}-m\vec a)\cdot d\vec l=dW_{\text{电磁}}=dW_{\text{自}}+dW_{\text{辐}}$，有

$$
(\vec F_{\text{非电磁}}-m\vec a)\cdot d\vec l=\frac{4}{3c^2}W_e\vec v\cdot\vec a\,dt-\frac{\mu_0e^2}{6\pi c}\vec v\cdot\dot{\vec a}\,dt
$$

> **【电磁质量与辐射阻尼力】**
> 
> $$\vec F_{\text{非电磁}}+\vec F_s=\Big(m+\frac{4}{3c^2}W_e\Big)\vec a,\qquad \vec F_s=\frac{\mu_0e^2}{6\pi c}\dot{\vec a}$$
>

带电粒子的电磁场对粒子本身的反作用：**电磁质量**、**辐射阻尼力**。

$$
\vec F+\vec F_s=\Big(m+\underbrace{\frac{4}{3c^2}W_e}_{\text{来自电磁相互作用的磁场能对质量的贡献}}\Big)\vec a,\qquad \vec F_s=\frac{\mu_0e^2}{6\pi c}\dot{\vec a}
$$

电子的电磁质量，由无法与电子分开的电磁场形成。

**有效质量**（effective mass）：$m_e\equiv m+\dfrac{4W_e}{3c^2}$。

实验观测 $m_e\sim\dfrac{W_e}{c^2}=\dfrac{3\mu_0}{20\pi}\dfrac{e^2}{r_0}$ $\to$ $r_0\sim10^{-15}\,\mathrm m\ll r_{\text{核子}}$。

电子在运动中因辐射电磁场而受反冲力 $\vec F_s$：

$$
\frac{\mu_0e^2}{6\pi c}\dot{\vec a}=m\vec a\ \Rightarrow\ \vec r(t)=\vec r(0)+\vec v(0)t+\frac{\mu_0e^2}{6\pi cm_e}\vec a(0)e^{\frac{6\pi cm_e}{\mu_0e^2}t}\qquad\text{（无限加速运动）}
$$

## 谱线的自然宽度

**半经典原子发光 Model**：电子均匀分布在原子内，原子核处于电子云中心位置；当原子受外界作用激发后，原子核偏离中心 $\vec r_0(t)$，受**弹性回复力**

$$
\vec f=-e\vec E=-\frac{e\rho\vec r_0(t)}{3\varepsilon_0}=-m_e\omega_0^2\vec r_0(t),\qquad \omega_0^2=\frac{e\rho}{3\varepsilon_0m_e}=\frac{e^2}{4\pi\varepsilon_0m_er_0^3} .
$$

电子作加速运动，从而辐射发光。而实验上看到的发光不是单频率，而是有一定**频率分布**的。

因为有阻尼：

$$
-m_e\omega_0^2\vec r_0(t)+\frac{\mu_0e^2}{6\pi c}\dddot{\vec r}_0(t)=m_e\ddot{\vec r}_0(t)
$$

试探解 $\vec r_0(t)=\vec r_0(0)e^{-i\omega t}$，从而

![图 399](/posts/electrodynamics-note/fig_399.png)

从而

$$
\vec r_0(t)=\vec r_0(0)e^{-\frac\Gamma2t}e^{-i\omega_0t},\qquad \vec a(t)=\vec a(0)e^{-\frac\Gamma2t}e^{-i\omega_0t},\qquad \vec a(0)=-\omega_0^2\vec r_0(0) .
$$

**辐射场**

$$
\vec B(\vec r,t)=\frac{e\mu_0}{4\pi cr}\vec a(t^*)\times\vec n
$$

![图 400](/posts/electrodynamics-note/fig_400.png)

$$
\vec E(\vec r,0)\equiv\frac{e\mu_0}{4\pi r}\big[\vec a(0)\cdot\vec n\,\vec n-\vec a(0)\big]e^{i\frac{\omega r}{c}}=\frac{e\mu_0\omega^2}{4\pi r}\big[-\vec r_0(0)\cdot\vec n\,\vec n+\vec r_0(0)\big]e^{i\frac{\omega r}{c}}
$$

外界激发：

$$
\vec E(\vec r,t)=\begin{cases}0 & t<0\\ \vec E(\vec r,0)e^{-i\omega t} & t\ge0\end{cases}\ =\underbrace{\int_{-\infty}^{+\infty}d\omega'\,\vec E_{\omega'}e^{-i\omega't}}_{\text{谱分解}}
$$

![图 401](/posts/electrodynamics-note/fig_401.png)

$$
\vec E_{\omega'}=\frac{1}{2\pi}\vec E(\vec r,0)\int_0^\infty dt\,e^{i(\omega'-\omega)t}=\frac{i\vec E(\vec r,0)}{2\pi(\omega'-\omega)}\qquad\text{（因为 }t\ge0\text{ 开始才有电场）}
$$

一个原子发出的流过单位截面的光能量

![图 402](/posts/electrodynamics-note/fig_402.png)

**光强**＝单位时间单位截面上流过的光能量：

$$
=\underbrace{n_0}_{\text{单位时间发光原子数}}\int_{-\infty}^{+\infty}dt\,\bar S\ \equiv\ \underbrace{\int_{-\infty}^{+\infty}d\omega'\,I_{\omega'}}_{\text{谱分解}}\qquad\text{（对照）}
$$

$$
I_{\omega'}\equiv\pi n_0c\varepsilon_0\vec E_{\omega'}\cdot\vec E_{\omega'}^*
$$

利用 $t>0$ 时刻才有的辐射场的谱分解 $\vec E_{\omega'}=\dfrac{i\vec E(\vec r,0)}{2\pi(\omega'-\omega)}$（$\omega$ 满足 $\omega^2=\omega_0^2-\frac{i\mu_0e^2}{6\pi cm_e}\omega^3$）：

![图 403](/posts/electrodynamics-note/fig_403.png)

![图 54](/posts/electrodynamics-note/fig_54.png)

$$
\Delta\lambda=\Big|\Delta\Big(\frac{2\pi c}{\omega'}\Big)\Big|=\frac{2\pi c}{\omega_0^2}\Delta\omega'=\frac{2\pi c}{\omega_0^2}\Gamma=\frac{\mu_0e^2}{3m_e}\qquad\text{展宽与 }\omega_0\text{ 无关！}
$$

## 电磁波的散射、吸收与介质的色散

**自由电子对电磁波的散射**：一定频率电磁波使电子以相同频率作**受迫振动**，进而向外辐射电磁波。

令 $v\ll c$，从而电子运动线度 $vT\ll cT=\lambda$（电磁波空间周期），可近似将外场看成与 $\vec r$ 无关，在电子运动范围内为均匀场；且电子受磁力 $evB\sim ev\frac Ec$ 相对电力也可忽略。

$$
m\ddot{\vec r}_0(t)=\underbrace{\frac{\mu_0e^2}{6\pi c}\dddot{\vec r}_0(t)}_{\text{辐射阻尼}}+\underbrace{e\vec E_0e^{-i\omega t}}_{\text{外场}}
$$

试探解：$\vec r_0(t)=\vec r_0(0)e^{-i\omega t}$ $\to$

$$
-m\omega^2\vec r_0(0)=\frac{\mu_0e^2i\omega^3}{6\pi c}\vec r_0(0)+e\vec E_0
$$

从而

![图 404](/posts/electrodynamics-note/fig_404.png)

$$
\vec a(t)=\vec a(0)e^{-i\omega t},\qquad \vec a(0)=-\omega^2\vec r_0(0)=\frac{e\vec E_0}{m}
$$

辐射场：

$$
\vec E_{\text{散}}(\vec r,t)=\vec E_{\text{散}}(\vec r,0)e^{-i\omega t},\qquad \vec E_{\text{散}}(\vec r,0)=e^{i\frac{\omega r}{c}}\frac{e\mu_0\omega^2}{4\pi r}\big[\vec r_0(0)-\vec r_0(0)\cdot\vec n\,\vec n\big]
$$

![图 405](/posts/electrodynamics-note/fig_405.png)

$$
\vec n\cdot\vec E_0=E_0\cos\alpha,\qquad I_0=\frac{E_0^2}{2\mu_0c},\qquad r_e=\frac{\mu_0e^2}{4\pi m_e}
$$

对线偏入射波，设其沿 $z$ 方向入射：

$$
\text{入射波}\quad \vec S_0(\vec r,t)=\frac{\varepsilon_0c}{2}\big[E_0e^{-i\omega t}\big]\big[E_0e^{-i\omega t}\big]^*\vec e_z=I_0\vec e_z;\qquad \text{散射波}\quad \frac{dI}{d\Omega}=I_0r_e^2\sin^2\alpha
$$

$$
\underbrace{I}_{\text{单位时间散射能量}}=\oint d\vec\sigma\cdot\bar{\vec S}=\int d\Omega\,r^2\bar{\vec S}\cdot\vec n=2\pi I_0r_e^2\int_0^\pi d\alpha\,\sin^3\alpha=\frac83\pi r_e^2I_0=\sigma\underbrace{I_0}_{\text{单位时间单位面积入射能量}}
$$

$\sigma=\frac83\pi r_e^2$ 为 **Thomson 散射截面**（Thomson cross section）。

若入射波振幅随机分布，可取平均。

![图 55](/posts/electrodynamics-note/fig_55.png)

单位向量：$n_{Ex}=\cos\phi$，$n_{Ez}=0$；$n_{rx}=\sin\theta$，$n_{ry}=0$（因为是对 $\phi$ 平均，总可使 $\vec r$ 在 $xOz$ 平面内）。

$$
\sin^2\alpha=1-\cos^2\alpha=1-(\vec n_E\cdot\vec n_r)^2=1-\cos^2\phi\sin^2\theta,\qquad \overline{\sin^2\alpha}=1-\frac12\sin^2\theta=\frac12(1+\cos^2\theta)
$$

$$
\overline{\frac{dI}{d\Omega}}=\overline{I_0r_e^2\sin^2\alpha}=\frac12I_0r_e^2(1+\cos^2\theta)
$$

> **【Thomson 微分散射截面】**
> 
> $$\overline{\frac{d\sigma}{d\Omega}}=\frac{d(\bar I/I_0)}{d\Omega}=\frac12r_e^2(1+\cos^2\theta)$$
>

之前讨论了自由电子的散射情况，现在来看**束缚电子**的情形。

运动方程：

$$
m\ddot{\vec r}_0=\underbrace{-m\tilde\gamma\dot{\vec r}_0}_{\text{线性阻尼}}\ \underbrace{-\,\omega_0^2m\vec r_0}_{\text{线性回复力}}+\underbrace{e\vec E_0e^{-i\omega t}}_{\text{驱动力}}
$$

解：$\vec r_0(t)=\vec r_0(0)e^{-i\omega t}$（稳态解），从而

$$
\vec r_0(0)=\frac{e\vec E_0}{(\omega_0^2-\omega^2)m-\underbrace{im\omega\tilde\gamma}_{\text{相移}}}=\frac{e\vec E_0}{m\sqrt{(\omega_0^2-\omega^2)^2+\omega^2\tilde\gamma^2}}e^{i\delta}=\vec r_0e^{i\delta}
$$

$$
\vec a(t)=\vec a(0)e^{-i\omega t},\quad \vec a(0)=-\omega^2\vec r_0(0);\qquad \vec r_0=\frac{e\vec E_0}{m\sqrt{(\omega_0^2-\omega^2)^2+\omega^2\tilde\gamma^2}},\quad \tan\delta=\frac{\omega\tilde\gamma}{\omega_0^2-\omega^2}
$$

（类似自由电子解出运动模式。）再求其辐射场：

$$
\vec E_{\text{散}}(\vec r,t)=\vec E_{\text{散}}(\vec r,0)e^{-i\omega t},\qquad \vec E_{\text{散}}(\vec r,0)=\frac{e\mu_0\omega^2}{4\pi r}e^{i\frac{\omega r}{c}}\big[\vec r_0(0)-\vec r_0(0)\cdot\vec n\,\vec n\big]
$$

![图 406](/posts/electrodynamics-note/fig_406.png)

$$
I_0=\frac{E_0^2}{2\mu_0c},\qquad r_e=\frac{\mu_0e^2}{4\pi m},\qquad \overline{\frac{d\sigma}{d\Omega}}=\frac12r_e^2(1+\cos^2\theta)\frac{\omega^4}{(\omega_0^2-\omega^2)^2+\omega^2\tilde\gamma^2}
$$

$$
\bar I=\sigma I_0,\qquad \sigma=\frac83\pi r_e^2\frac{\omega^4}{(\omega^2-\omega_0^2)^2+\omega^2\tilde\gamma^2}
$$

比起自由电子，多了因子 $\dfrac{\omega^4}{(\omega_0^2-\omega^2)^2+\omega^2\tilde\gamma^2}$。

**特殊情况**

- $\omega\ll\omega_0$ 时：$\overline{\dfrac{d\sigma}{d\Omega}}=\dfrac12r_e^2(1+\cos^2\theta)\Big(\dfrac{\omega}{\omega_0}\Big)^4$，$\sigma=\dfrac83\pi r_e^2\Big(\dfrac{\omega}{\omega_0}\Big)^4$，$\bar I=\sigma I_0$。

  **瑞利散射**（Rayleigh scattering）$\to$ $\omega$ 越大，散射强度更大，从而可见光中蓝光明显 $\to$ 天空呈现蓝色。

- $\omega\gg\omega_0$ 时：$\overline{\dfrac{d\sigma}{d\Omega}}=\dfrac12r_e^2(1+\cos^2\theta)$，$\sigma=\dfrac83\pi r_e^2$，变为自由粒子散射。

- $\omega=\omega_0$ 时：$\overline{\dfrac{d\sigma}{d\Omega}}=\dfrac12r_e^2(1+\cos^2\theta)\Big(\dfrac{\omega_0}{\tilde\gamma}\Big)^2$，$\sigma=\dfrac83\pi r_e^2\Big(\dfrac{\omega_0}{\tilde\gamma}\Big)^2$，**共振**。

入射波能量被**强烈的吸收再释放**。设入射波单位频率间隔入射到单位面积的能量 $I_0(\omega)$（入射波按频率展开），从而将各 $\omega$ 频率散射能叠加：

$$
W=\frac83\pi r_e^2\int_{-\infty}^{+\infty}d\omega\,\frac{\omega^4}{(\omega_0^2-\omega^2)^2+\omega^2\tilde\gamma^2}I_0(\omega)
$$

由于在 $\omega_0$ 附近 $\dfrac{\omega^4}{(\omega_0^2-\omega^2)^2+\omega^2\tilde\gamma^2}$ 尖锐，

$$
\text{上式}\approx\frac{\omega^4}{(\omega_0+\omega)^2(\omega_0-\omega)^2+\omega^2\tilde\gamma^2}=\frac{\omega_0^4}{4\omega_0^2(\omega_0-\omega)^2+\omega^2\tilde\gamma^2}
$$

在 $I_0(\omega)$ 主要分布在 $\omega_0$ 附近时

![图 407](/posts/electrodynamics-note/fig_407.png)

由于能量守恒，这也是电子单位时间从入射波吸收的能量。

## 介质色散

介质中有数密度为 $N$ 的**束缚电子**。

$$
\vec E=\vec E_0e^{-i\omega t},\qquad \vec P=\chi_e\varepsilon_0\vec E=Ne\vec r_0(t)=Ne\frac{e\vec E_0e^{-i\omega t}}{(\omega_0^2-\omega^2)m-im\omega\tilde\gamma}
$$

对比得

$$
\chi_e=\frac{Ne^2}{m\varepsilon_0(\omega_0^2-\omega^2-i\omega\tilde\gamma)},\qquad \varepsilon=\varepsilon_0(1+\chi_e)=\varepsilon_0+\frac{Ne^2}{m(\omega_0^2-\omega^2-i\omega\tilde\gamma)}
$$

![图 408](/posts/electrodynamics-note/fig_408.png)

**Review：电磁波在介质中的传播**

$$
k^2=k_R^2-k_I^2+2i\vec k_R\cdot\vec k_I=\omega^2\mu\varepsilon+i\omega\mu\gamma
$$

令 $\mu$、$\gamma$、$\omega$ 为实。（$\varepsilon$ 并非因导电而有虚部，而是因散射有损失。）则

$$
k_R^2-k_I^2=\omega^2\mu\varepsilon_0\varepsilon_r',\qquad 2\vec k_R\cdot\vec k_I=\omega^2\mu\varepsilon_0\varepsilon_r''+\omega\mu\gamma=\omega\mu(\gamma+\omega\varepsilon_0\varepsilon_r'')\equiv\omega\mu\gamma'
$$

$\varepsilon_r$ 的虚部的作用：将电磁波吸收纳入 $\gamma$，使 $\gamma\to\gamma'$。

若 $\gamma'=0$，则 $\varepsilon$ 实部（$\to$ 折射率 $n$）与 $\omega$ 的关系体现**介质的色散性质**。

$$
\varepsilon=\varepsilon_0(1+\chi_e)=\varepsilon_0+\frac{Ne^2}{m[\omega_0^2-\omega^2-i\omega\tilde\gamma]}
$$

变分，略去虚部：

$$
\delta\varepsilon=\frac{Ne^2\,\delta\omega^2}{m[\omega_0^2-\omega^2-i\omega\tilde\gamma]^2}=(\varepsilon-\varepsilon_0)\frac{\delta\omega^2}{\omega_0^2-\omega^2-i\omega\tilde\gamma}
$$

$\omega\ll\omega_0$（对可见光基本成立）$\Rightarrow$ $\delta\varepsilon\approx(\varepsilon-\varepsilon_0)\dfrac{\delta\omega^2}{\omega_0^2}=(\varepsilon-\varepsilon_0)\delta\dfrac{\omega^2}{\omega_0^2}$。

折射光线 $\sqrt\varepsilon\sin\theta=\text{Const}$：

$$
\frac{\delta\varepsilon}{2\sqrt\varepsilon}\sin\theta+\sqrt\varepsilon\cos\theta\,\delta\theta=0
$$

![图 409](/posts/electrodynamics-note/fig_409.png)

折射角随 $\omega$ 的变化（近似关系）。

**进一步讨论**

$$
\varepsilon_r=1+\frac{Ne^2}{\varepsilon_0m(\omega_0^2-\omega^2-i\omega\tilde\gamma)}\equiv\varepsilon_r'+i\varepsilon_r''
$$

![图 410](/posts/electrodynamics-note/fig_410.png)

$\tilde\gamma$：粘滞系数；$\gamma$：电导率；$\gamma'=\gamma+\omega^2\varepsilon_0\varepsilon_r''$。

$$
\text{低频极限}\quad \omega=0:\ \omega_0\begin{cases}\neq0 & \text{绝缘体}\quad\varepsilon_r''=0\\ =0 & \text{导体}\quad\varepsilon_r''\neq0\end{cases}
$$

$\omega\neq0$ 时一般都具有导电性。

**高频极限** $\omega\gg\omega_0$：$\varepsilon_r=1-\dfrac{Ne^2}{\varepsilon_0m\omega^2}$，存在**等离子体频率**（plasma frequency） $\omega_p\equiv\sqrt{\dfrac{Ne^2}{\varepsilon_0m}}$。$\omega<\omega_p$ 时 $\varepsilon_r<0$，$\sqrt{\varepsilon_r}$ 为纯虚数，电磁波同相位而迅速衰减。

## 电磁感应透明

若介质有某种特殊**隐自由度**：

$$
\begin{aligned} m\ddot{\vec r}&=-m\gamma\dot{\vec r}-\omega_0^2m\vec r+\Omega^2m\vec\xi+e\vec E_0e^{-i\omega t}\qquad(\Omega=0\text{：普通色散})\\ m\ddot{\vec\xi}&=-\omega_0^2m\vec\xi+\Omega^2m\vec r \end{aligned}
$$

$$
\vec E(t)=\vec E_0e^{-i\omega t},\qquad \vec r(t)=\vec r(0)e^{-i\omega t},\qquad \vec\xi(t)=\vec\xi(0)e^{-i\omega t}
$$

$\vec r(t)$ 与 $\vec\xi(t)$ 相互耦合，参数为 $\Omega$。

代入试探解 $\vec r(t)=\vec r(0)e^{-i\omega t}$，$\vec\xi(t)=\vec\xi(0)e^{-i\omega t}$，从而

$$
\vec r(0)=\frac{(\omega_0^2-\omega^2)\frac em\vec E_0}{(\omega_0^2-\omega^2)(\omega_0^2-\omega^2-i\omega\tilde\gamma)-\Omega^4},\qquad \vec\xi(0)=\frac{\Omega^2}{\omega_0^2-\omega^2}\vec r(0)
$$

$$
\vec r(t)=\frac{(\omega_0^2-\omega^2)\frac em}{(\omega_0^2-\omega^2)(\omega_0^2-\omega^2-i\omega\tilde\gamma)-\Omega^4}\vec E(t),\qquad \vec P(t)\equiv Ne\vec r(t)=\varepsilon_0\chi_e\vec E(t)
$$

$$
\chi_e=\frac{\frac{Ne^2}{\varepsilon_0m}(\omega_0^2-\omega^2)}{(\omega_0^2-\omega^2)(\omega_0^2-\omega^2-i\omega\tilde\gamma)\underbrace{-\,\Omega^4}_{\text{与 }\xi\text{ 的耦合仅使共振不发散}}}
$$

$\omega\to\omega_0$ 时 $\chi_e\to0$，此时 $\chi_e\to0$：**电磁感应透明**。

## 因果性与色散关系

一般研究线性电介质极化率 $\chi_e$ 与电磁波频率 $\omega$ 关系。一般的 $\vec P$、$\vec E$ 关系表为

$$
\vec P(\vec r,t)=\int_0^\infty dt'\,\underbrace{f(t')}_{\text{时间影响因子}}\vec E(\vec r,t-t')\qquad\text{（因果律最一般形式）}
$$

**因果性**：$t$ 时刻后的 $\vec E$ 对 $\vec P$ 无影响。

分解为各频率更易分析：

$$
\vec E(\vec r,t)=\frac{1}{2\pi}\int_{-\infty}^{+\infty}d\omega\,e^{-i\omega t}\vec E(\omega,\vec r),\qquad \vec P(\vec r,t)=\frac{1}{2\pi}\int_{-\infty}^{+\infty}d\omega\,e^{-i\omega t}\vec P(\omega,\vec r)
$$

而对单色波有 $\vec P(\omega,\vec r)=\varepsilon_0\chi_e(\omega)\vec E(\omega,\vec r)$：

![图 411](/posts/electrodynamics-note/fig_411.png)

从而有

$$
\chi_e(\omega)=\int_0^\infty dt\,e^{i\omega t}f(t)=\chi_e^*(-\omega) .
$$

被积函数**在 $\omega$ 上半平面衰减**，越早的 $\vec E$ 对 $\vec P$ 影响越小，$\lim_{t\to\infty}f(t)=0$。

> $\chi_e(\omega)$ 在 $\omega$ 上半平面存在、解析，且 $\lim_{t\to\infty}f(t)=0$（$-\infty$ 影响极小）。

**Cauchy Thm**

$$
\chi_e(\omega)=\frac{1}{2\pi i}\oint_{\text{上半平面周道}}d\omega'\,\frac{\chi_e(\omega')}{\omega'-\omega}=\frac{1}{2\pi i}\int_{-\infty}^{+\infty}d\omega'\,\frac{\chi_e(\omega')}{\omega'-\omega-i0^+}
$$

$$
\frac{1}{\omega'-\omega-i0^+}=\underbrace{P\frac{1}{\omega'-\omega}}_{\text{主值}}+i\pi\delta(\omega'-\omega)
$$

$$
\chi_e(\omega)=\frac{1}{2\pi i}\int_{-\infty}^{+\infty}d\omega'\,\chi_e(\omega')P\frac{1}{\omega'-\omega}+\frac12\int_{-\infty}^{+\infty}\chi_e(\omega')\delta(\omega'-\omega)
$$

$\Rightarrow$

> **【色散关系】**
> 
> $$\chi_e(\omega)=\frac{1}{\pi i}\int_{-\infty}^{+\infty}d\omega'\,P\frac{\chi_e(\omega')}{\omega'-\omega}$$
>

这是极化率满足的积分等式，由于系数有 $\frac12$；则此（由因果律推出的）等式将 $\chi_e(\omega)$ 的实部、虚部相联系。

**特例**

$$
\chi_e=\frac{Ne^2}{m\varepsilon_0[\omega_0^2-\omega^2-i\omega\tilde\gamma]}=\frac{Ne^2[\omega_0^2-\omega^2+i\omega\tilde\gamma]}{m\varepsilon_0[(\omega_0^2-\omega^2)^2+\omega^2\tilde\gamma^2]}
$$

![图 412](/posts/electrodynamics-note/fig_412.png)

（利用 $\int_{-\infty}^{+\infty}d\omega'\,P\frac{1}{\omega'-\omega}=0$。）

## 参考文献

1.  郭硕鸿. *电动力学*. 北京：高等教育出版社. 

2.  L. D. Landau and E. M. Lifshitz. *The Classical Theory of Fields*. Oxford: Pergamon Press.
