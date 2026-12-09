---
title: "😀量子力学note(1)｜量子力学基本原理、力学量的算符表示"
date: 2020-02-22T21:14:47+08:00
draft: false
math: true
tags: ["Quantum Mechanics", "Handwritten Notes"]
categories: ["Physics Notes"]
---

## Part 1. 量子力学基本原理、一维势场问题

🤯通过积累了一定的不扎实数理基础，似乎对量子力学有了一定的了解，之前学得一直磕磕碰碰，没有理解本质，（现在也没有完全理解☹️）这里贴下自己的学习笔记，作为记录😐

<!--more-->

**手写原稿 PDF：**[qm_01_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/qm_01/qm_01_handwritten.pdf)

**LaTeX 排版 PDF：**[qm_01_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/qm_01/qm_01_latex.pdf)

> 原文发表于知乎：<https://zhuanlan.zhihu.com/p/108514448>

---

### 1.2.3　索末菲（Sommerfeld）量子化条件

将量子化条件推广到一般周期运动：

$$
\oint p\,dq=nh\qquad(n=1,2,\cdots),
$$

积分沿一个周期。$q$ 为广义坐标，$p$ 为共轭的广义动量。

**波粒二象性**

保留的经典概念；不保留。

粒子；确定的质量、电荷、自旋；没有确定轨道。

波动；有干涉、衍射现象；振幅没有绝对意义。

## 2.1　波函数

**波函数**（wave function）：**几率振幅**（probability amplitude）。

1.  观察意义上，与数学几率相同；

2.  几率非原始对象，由几率振幅模平方给出；

3.  数学：对几率运算；量子：对几率振幅运算。

**几率密度**（probability density）：$\rho(\vec r,t)=|\Psi(\vec r,t)|^2$。

波函数能决定粒子其它各种物理量。

**归一化：**

$$
\int_{\text{全}}|\psi(\vec r)|^2d^3r=1 .
$$

1.  即使归一，乘以 $e^{i\theta}$ 体系相同：相位不定性。

2.  if $\displaystyle\int_{\text{全}}|\psi(\vec r,t)|^2d^3r=\infty$，then 无法归一。$|\psi|^2$ 描述相对几率，如平面波。

$N$ 粒子体系，归一化条件

$$
\int_{\text{全}}|\psi(\vec r_1,\dots,\vec r_N)|^2d^3r_1\cdots d^3r_N=1 .
$$

$d\tau$ 表示一般系统空间体积元：

$$
\text{一维：}d\tau=dx;\qquad \text{三维：}d\tau=dx\,dy\,dz;\qquad N\text{ 个三维：}d\tau=dx_1dy_1dz_1\cdots dx_Ndy_Ndz_N .
$$

### 2.1.4　态叠加原理

$$
\psi=\sum_{i=1}^{n}c_i\psi_i\quad\Rightarrow\quad n\text{ 对应自由度}.
$$

满足叠加原理 $\Rightarrow$ 线性空间，Hilbert 空间。

### 2.1.5　动量分布几率

一个自由粒子，动量 $\vec p$，能量 $E\,(=p^2/2m)$：

$$
\psi_{\vec p}(\vec r,t)=e^{-i(Et-\vec p\cdot\vec r)/\hbar} .
$$

**叠加原理：**$\Psi(\vec r,t)$ 可写成

$$
\Psi(\vec r,t)=\int_{\infty}\Phi(\vec p,t)\sqrt{\frac{1}{(2\pi\hbar)^3}}\,e^{i\vec p\cdot\vec r/\hbar}\,d^3p,
$$

$$
\Phi(\vec p,t)=\int_{\infty}\Psi(\vec r,t)\sqrt{\frac{1}{(2\pi\hbar)^3}}\,e^{-i\vec p\cdot\vec r/\hbar}\,d^3r .
$$

其中 $\Phi(\vec p,t)$ 为动量几率振幅；两式即 Fourier Transform： $x$-Space $\leftrightarrow$ $k$-Space；$x$-Space $\leftrightarrow$ $p$-Space，$k=\dfrac{2\pi}{\lambda}=\dfrac{2\pi}{h/p}=\dfrac{p}{\hbar}$。

**一维情形**

$$
\psi(x,t)=\frac{1}{\sqrt{2\pi\hbar}}\int_{\infty}\Phi(p,t)\,e^{ipx/\hbar}\,dp,\qquad
   \Phi(p,t)=\frac{1}{\sqrt{2\pi\hbar}}\int_{\infty}\psi(x,t)\,e^{-ipx/\hbar}\,dx,
$$

$$
\int_{\infty}\Phi^*(p,t)\Phi(p,t)\,dp=\int_{\infty}\psi^*(x,t)\psi(x,t)\,dx=1 .
$$

上式即 Parseval 关系。

波函数的统计诠释还应包括：$|\Phi(\vec p,t)|^2$ 代表粒子的**动量几率密度**（momentum probability density）。

![图 1](/posts/quantum-mechanics-note-1/fig_1.png)

### 2.1.6　不确定性关系

**不确定性关系**（uncertainty relation）：

$$
\Delta x\cdot\Delta p\geqslant\hbar/2 .
$$

### 2.1.7　力学量的平均值和力学量的算符表示

对已归一、与时间无关的波函数 $\psi(\vec r)$：

$$
\bar x=\int_{\infty}|\psi(\vec r)|^2x\,d^3r,\qquad \bar{\vec r}=\int_{\infty}\vec r\,|\psi(\vec r)|^2d^3r=\int_{\infty}\psi^*(\vec r)\,\vec r\,\psi(\vec r)\,d^3r .
$$

势能 $V(\vec r)$ 的平均值：

$$
\bar V=\int_{\infty}\psi^*(\vec r)V(\vec r)\psi(\vec r)\,d^3r .
$$

求动量平均值：

$$
\bar{\vec p}\neq\int_{\infty}|\psi(\vec r)|^2\,\vec p(\vec r)\,d^3r\qquad\text{（不存在 }\vec p(\vec r)\text{ 这么一个对应关系）}.
$$

可利用 $\phi(\vec p)$：$\displaystyle\bar{\vec p}=\int_{\infty}\phi^*(\vec p)\,\vec p\,\phi(\vec p)\,d^3p$。为了利用 $\psi(\vec r)$，注意到

$$
\phi(\vec p)=\int_{\infty}\psi(\vec r)\frac{1}{(2\pi\hbar)^{3/2}}e^{-i\vec p\cdot\vec r/\hbar}\,d^3r ,
$$

then

$$
\begin{aligned}
\bar{\vec p}&=\int_{\infty}\phi^*(\vec p)\,\vec p\,\phi(\vec p)\,d^3p
=\int_{\infty}\Big[\int_{\infty}\psi(\vec r)\frac{1}{(2\pi\hbar)^{3/2}}e^{-i\vec p\cdot\vec r/\hbar}d^3r\Big]^*\vec p\,\phi(\vec p)\,d^3p\\
&=\int_{\infty}\int_{\infty}\psi^*(\vec r)\frac{1}{(2\pi\hbar)^{3/2}}e^{i\vec p\cdot\vec r/\hbar}d^3r\;\vec p\,\phi(\vec p)\,d^3p\\
&=\int_{\infty}\psi^*(\vec r)\Big(\int_{\infty}\frac{1}{(2\pi\hbar)^{3/2}}\phi(\vec p)\,\big(e^{i\vec p\cdot\vec r/\hbar}\,\vec p\big)\,d^3p\Big)d^3r\\
&=\int_{\infty}\psi^*(\vec r)\Big(\int_{\infty}\frac{1}{(2\pi\hbar)^{3/2}}\phi(\vec p)\,(-i\hbar\nabla)e^{i\vec p\cdot\vec r/\hbar}\,d^3p\Big)d^3r\\
&=\int_{\infty}\psi^*(\vec r)\,(-i\hbar\nabla)\Big(\int_{\infty}\frac{1}{(2\pi\hbar)^{3/2}}\phi(\vec p)\,e^{i\vec p\cdot\vec r/\hbar}\,d^3p\Big)d^3r\\
&=\int_{\infty}d^3r\,\psi^*(\vec r)(-i\hbar\nabla)\psi(\vec r) .
\end{aligned}
$$

第三行对 $\vec p$ 的积分中，$\vec r$ 仅为参数；$e^{i\vec p\cdot\vec r/\hbar}\vec p=(-i\hbar\nabla)e^{i\vec p\cdot\vec r/\hbar}$，对 $\vec r$ 求梯度可与 $\int(\text{对 }\vec p)$ 对换。 倒数第二行括号内即 $\psi(\vec r)$。

此时便可不借助 $\phi(\vec p)$，用 $\psi(\vec r)$（坐标的波函数）即可直接计算。then

> **【动量算符】**
> 
> $$\hat{\vec p}=-i\hbar\nabla,\qquad \bar{\vec p}=\int\psi^*(\vec r)\,\hat{\vec p}\,\psi(\vec r)\,d^3r .$$
>

动量平均值与 $\psi(\vec r)$ 梯度相关。de Broglie 关系 $\Rightarrow$ 动量与波长的倒数成比例；then $\psi(\vec r)$ 梯度越大，波长越短 $\Rightarrow$ $\vec p$ 越大。

**推广：**$T=\dfrac{\vec p^{\,2}}{2m}$，then 动能算符

$$
\hat T=\frac{\hat{\vec p}^{\,2}}{2m}=-\frac{\hbar^2}{2m}\nabla^2,\qquad \bar T=\int_{\infty}\psi^*(\vec r)\,\hat T\,\psi(\vec r)\,d^3r .
$$

角动量算符：$\vec l=\vec r\times\vec p$，

$$
\hat{\vec l}=\vec r\times\hat{\vec p}=-i\hbar\,\vec r\times\nabla=-i\hbar\begin{vmatrix}\vec i&x&\dfrac{\partial}{\partial x}\\[4pt] \vec j&y&\dfrac{\partial}{\partial y}\\[4pt] \vec k&z&\dfrac{\partial}{\partial z}\end{vmatrix},
\qquad \bar{\vec l}=\int_{\infty}\psi^*(\vec r)\,\hat{\vec l}\,\psi(\vec r)\,d^3r .
$$

then 任意力学量算符 $\hat A$ 和归一的波函数 $\psi(\vec r)$：

> **【力学量的平均值】**
> 
> $$\bar A=\int\psi^*(\vec r)\,\hat A\,\psi(\vec r)\,d^3r=(\psi,\hat A\psi) .$$
>

### 2.1.8　波函数应满足的要求

$\Psi(\vec r,t)$ 应满足：处处单值、有限、连续。来自 Schrödinger Equation。

1. **单值性**：波函数对动力学变量而言是单值的。动力学变量指在 Schrödinger 方程中对其微分的变量，例如 $\vec r$。
2. 只从波函数统计诠释出发，不排除在三维空间中某些孤立点处发散（尖峰状）。但通常导致这种发散的 Schrödinger 方程势能十分奇异，通常不予考虑。
3. **连续性**：Schrödinger 为二阶微分方程，要求 $\Psi(\vec r,t)$ 与一阶导连续。实际 $\Rightarrow$ 一阶导可能跃变。

## 2.2　Schrödinger 方程

### 2.2.1　Schrödinger 方程的引入

\(1\) 性质：

- 满足线性关系 $\longrightarrow$ 叠加原理；

- 应与粒子内在属性相关（电荷、质量、自旋），而不应出现状态参数（能量、动量、角动量）——因为给出的是粒子各种可能的状态。

**de Broglie 关系：**$E,\vec p$ 粒子 $\Rightarrow$ $\Psi(\vec r,t)$ 为平面单色波，

$$
\Psi(\vec r,t)\sim e^{i(\vec k\cdot\vec r-\omega t)}=e^{i(\vec p\cdot\vec r-Et)/\hbar} .
$$

then

$$
i\hbar\frac{\partial\Psi}{\partial t}=E\Psi\quad\text{（对 }t\text{ 偏微分）},\qquad -i\hbar\nabla\Psi=\vec p\,\Psi\quad\text{（对 }\vec r\text{ 偏微分）}.
$$

但这不是基本方程：出现状态参量 $E$、$\vec p$。

then 利用 $E=\dfrac{\vec p^{\,2}}{2m}$，then

$$
i\hbar\frac{\partial\Psi}{\partial t}=(-i\hbar\nabla)^2\frac{1}{2m}\Psi=-\frac{\hbar^2}{2m}\nabla^2\Psi .
$$

可看作在经典关系中的代换

$$
E\to i\hbar\frac{\partial}{\partial t},\qquad \vec p\to-i\hbar\nabla,\qquad E=\frac{\vec p^{\,2}}{2m}\ \text{作用于 }\Psi .
$$

且 $\Psi(\vec r,t)$ 可线性叠加，then 平面波线性叠加

$$
\Psi(\vec r,t)=\sqrt{\frac{1}{(2\pi\hbar)^3}}\int_{\infty}\varphi(\vec p)\,e^{-i(Et-\vec p\cdot\vec r)/\hbar}\,d^3p
$$

也满足。

由此推广至在外势场 $V(\vec r)$ 中的运动：

$$
E\to i\hbar\frac{\partial}{\partial t},\qquad \vec p\to-i\hbar\nabla,\qquad E=\frac{\vec p^{\,2}}{2m}+V(\vec r)\ \text{作用于 }\Psi .
$$

then

> **【外势场中单粒子的 Schrödinger 方程（1926）】**
> 
> $$i\hbar\frac{\partial\Psi}{\partial t}=\Big[-\frac{\hbar^2}{2m}\nabla^2+V(\vec r)\Big]\Psi$$
>

Schrödinger 方程是量子力学的基本定律：本质为假定或公理，其正确性靠实验检验。

### 2.2.2　几率守恒定律

几率密度 $\rho(\vec r,t)=\Psi^*(\vec r,t)\Psi(\vec r,t)$，

$$
\frac{\partial\rho}{\partial t}=\Psi^*\frac{\partial\Psi}{\partial t}+\frac{\partial\Psi^*}{\partial t}\Psi .
$$

由 Schrödinger 方程

$$
i\hbar\frac{\partial\Psi}{\partial t}=-\frac{\hbar^2}{2m}\nabla^2\Psi+V\Psi\quad\Rightarrow\quad\frac{\partial\Psi}{\partial t}=\frac{i\hbar}{2m}\nabla^2\Psi+\frac{1}{i\hbar}V\Psi,
$$

共轭（$V=V^*$）$\Rightarrow$

$$
\frac{\partial\Psi^*}{\partial t}=-\frac{i\hbar}{2m}\nabla^2\Psi^*-\frac{1}{i\hbar}V\Psi^* .
$$

代入 $\dfrac{\partial\rho}{\partial t}=\Psi^*\dfrac{\partial\Psi}{\partial t}+\dfrac{\partial\Psi^*}{\partial t}\Psi$：

$$
\begin{aligned}
\frac{\partial\rho}{\partial t}&=\frac{i\hbar}{2m}\Psi^*\nabla^2\Psi+\frac{1}{i\hbar}\Psi^*V\Psi-\frac{i\hbar}{2m}\Psi\nabla^2\Psi^*-\frac{1}{i\hbar}\Psi V\Psi^*\\
&=\frac{i\hbar}{2m}\big(\Psi^*\nabla^2\Psi-\Psi\nabla^2\Psi^*\big)
=\frac{i\hbar}{2m}\nabla\cdot\big(\Psi^*\nabla\Psi-\Psi\nabla\Psi^*\big),
\end{aligned}
$$

$$
\begin{aligned}
\nabla\cdot(\Psi^*\nabla\Psi-\Psi\nabla\Psi^*)&=(\nabla\Psi^*)\cdot(\nabla\Psi)+\Psi^*(\nabla\cdot\nabla\Psi)-(\nabla\Psi)\cdot(\nabla\Psi^*)-\Psi(\nabla\cdot\nabla\Psi^*)\\
&=\Psi^*\nabla^2\Psi-\Psi\nabla^2\Psi^* .
\end{aligned}
$$

记

> **【几率守恒】**
> 
> $$\vec J=-\frac{i\hbar}{2m}\big(\Psi^*\nabla\Psi-\Psi\nabla\Psi^*\big),\qquad \frac{\partial\rho}{\partial t}+\nabla\cdot\vec J=0 .$$
>

then $\vec J$ 为**概率流密度**（probability current density）：

$$
\int_V\frac{\partial\rho}{\partial t}d^3r=-\int_V(\nabla\cdot\vec J)\,d^3r=-\oint_S\vec J\cdot d\vec S .
$$

if $\varphi$ 为数量场，$\vec F$ 为矢量场，then $\nabla\cdot(\varphi\vec F)=\varphi\nabla\cdot\vec F+\vec F\cdot\nabla\varphi$。

*证明.* $\varphi\vec F=(\varphi F_x,\varphi F_y,\varphi F_z)$，

$$
\begin{aligned}
\nabla\cdot(\varphi\vec F)&=\frac{\partial}{\partial x}(\varphi F_x)+\frac{\partial}{\partial y}(\varphi F_y)+\frac{\partial}{\partial z}(\varphi F_z)
=\varphi\Big(\frac{\partial F_x}{\partial x}+\frac{\partial F_y}{\partial y}+\frac{\partial F_z}{\partial z}\Big)
+\frac{\partial\varphi}{\partial x}F_x+\frac{\partial\varphi}{\partial y}F_y+\frac{\partial\varphi}{\partial z}F_z\\
&=\varphi\nabla\cdot\vec F+\vec F\cdot\nabla\varphi .
\end{aligned}
$$

$\square$

**场论初步**

$$
\nabla\times(\varphi\vec F)=\varphi\nabla\times\vec F+\nabla\varphi\times\vec F,\qquad
   \nabla\cdot(\vec F_1\times\vec F_2)=(\nabla\times\vec F_1)\cdot\vec F_2-(\nabla\times\vec F_2)\cdot\vec F_1 .
$$

*证明.*

$$
\begin{aligned}
\nabla\times(\varphi\vec F)&=\begin{vmatrix}\vec i&\partial_x&\varphi F_x\\ \vec j&\partial_y&\varphi F_y\\ \vec k&\partial_z&\varphi F_z\end{vmatrix}\\
&=\Big(\frac{\partial}{\partial y}(\varphi F_z)-\frac{\partial}{\partial z}(\varphi F_y),\ \frac{\partial}{\partial z}(\varphi F_x)-\frac{\partial}{\partial x}(\varphi F_z),\ \frac{\partial}{\partial x}(\varphi F_y)-\frac{\partial}{\partial y}(\varphi F_x)\Big),
\end{aligned}
$$

$$
\frac{\partial}{\partial y}(\varphi F_z)-\frac{\partial}{\partial z}(\varphi F_y)=\Big(\frac{\partial\varphi}{\partial y}F_z-\frac{\partial\varphi}{\partial z}F_y\Big)+\varphi\Big(\frac{\partial F_z}{\partial y}-\frac{\partial F_y}{\partial z}\Big)
=(\nabla\varphi\times\vec F)_x+\varphi(\nabla\times\vec F)_x ,
$$

易得 $\nabla\times(\varphi\vec F)=\nabla\varphi\times\vec F+\varphi(\nabla\times\vec F)$。 $\square$

上面旋度只写出了 $x$ 分量，其余分量同理。

Schrödinger 方程保证全空间几率守恒 $\Rightarrow$ 粒子数守恒。

以 de Broglie 波为例，$\Psi=Ae^{-i(Et-\vec p\cdot\vec r)/\hbar}$：

$$
\vec J=-\frac{i\hbar}{2m}\big(\Psi^*\nabla\Psi-\Psi\nabla\Psi^*\big)
=-\frac{i\hbar}{2m}\Big(|A|^2\frac{i\vec p}{\hbar}+|A|^2\frac{i\vec p}{\hbar}\Big)
=|A|^2\frac{\vec p}{m}=|\Psi|^2\frac{\vec p}{m}=\rho\vec v,
$$

与经典流密度完全类似。$\hat{\vec p}=-i\hbar\nabla$，then

$$
\vec J=\frac{1}{2m}\big(\psi^*\hat{\vec p}\psi-\psi\hat{\vec p}\psi^*\big) .
$$

### 2.2.3　初值问题

Schrödinger 方程对 $t$ 为一阶微分方程。以自由粒子为例：

$$
\Psi(\vec r,t)=\sqrt{\frac{1}{(2\pi\hbar)^3}}\int_{\infty}\varphi(\vec p)\,e^{-i(Et-\vec p\cdot\vec r)/\hbar}\,d^3p .
$$

初值：

$$
\Psi(\vec r,0)=\sqrt{\frac{1}{(2\pi\hbar)^3}}\int_{\infty}\varphi(\vec p)\,e^{i\vec p\cdot\vec r/\hbar}\,d^3p ,
$$

逆变换：

$$
\varphi(\vec p)=\sqrt{\frac{1}{(2\pi\hbar)^3}}\int_{\infty}\Psi(\vec r,0)\,e^{-i\vec p\cdot\vec r/\hbar}\,d^3r .
$$

then $\varphi(\vec p)$ 由初态 $\Psi(\vec r,0)$ 完全确定（因为自由粒子，$\varphi(\vec p)$ 不随时间变化）：

$$
\begin{aligned}
\Psi(\vec r,t)&=\sqrt{\frac{1}{(2\pi\hbar)^3}}\int_{\infty}\varphi(\vec p)\,e^{-i(Et-\vec p\cdot\vec r)/\hbar}\,d^3p\\
&=\frac{1}{(2\pi\hbar)^3}\iint_{\infty}\Psi(\vec r\,{}',0)\,e^{-i[Et-\vec p\cdot(\vec r-\vec r\,{}')]/\hbar}\,d^3r'\,d^3p .
\end{aligned}
$$

对 $d^3r'\,d^3p$ 积分，结果为 … 的函数。

推广至初始时刻为 $t'$，then $0\to t'$，$t\to t-t'$：

$$
\Psi(\vec r,t)=\frac{1}{(2\pi\hbar)^3}\iint_{\infty}\Psi(\vec r\,{}',t')\,e^{-i[E(t-t')-\vec p\cdot(\vec r-\vec r\,{}')]/\hbar}\,d^3r'\,d^3p ,
$$

可以写成 $\Psi(\vec r,t)=\int d^3r'\,G(\vec r,t;\vec r\,{}',t')\Psi(\vec r\,{}',t')$，其中

$$
G(\vec r,t;\vec r\,{}',t')=\frac{1}{(2\pi\hbar)^3}\int_{\infty}e^{-i[E(t-t')-\vec p\cdot(\vec r-\vec r\,{}')]/\hbar}\,d^3p
=\Big(-i\frac{m}{2\pi\hbar(t-t')}\Big)^{3/2}\exp\Big[i\frac{m}{2\hbar}\frac{(\vec r-\vec r\,{}')^2}{t-t'}\Big] .
$$

其中的积分：

$$
\begin{aligned}
&\int_{\infty}e^{-i\big[\frac{\vec p^{\,2}}{2m}(t-t')-\vec p\cdot(\vec r-\vec r\,{}')\big]/\hbar}\,d^3p\\
&=\int_{\infty}e^{-\frac{i}{2m\hbar}(t-t')\Big(\vec p^{\,2}-2\vec p\cdot\frac{m(\vec r-\vec r\,{}')}{t-t'}+m^2\frac{(\vec r-\vec r\,{}')^2}{(t-t')^2}\Big)}\,
  e^{\frac{i}{2}\frac{m}{\hbar}\frac{(\vec r-\vec r\,{}')^2}{t-t'}}\,d^3p\\
&=\Big[\int_{\infty}e^{-\Big[\big(i\frac{t-t'}{2m\hbar}\big)^{1/2}\big(\vec p-m\frac{\vec r-\vec r\,{}'}{t-t'}\big)\Big]^2}d^3p\,\Big(i\frac{t-t'}{2m\hbar}\Big)^{3/2}\Big]
  \frac{e^{\frac{im}{2\hbar}\frac{(\vec r-\vec r\,{}')^2}{t-t'}}}{\big(i\frac{t-t'}{2m\hbar}\big)^{3/2}}\\
&=\pi^{3/2}\frac{e^{\frac{im}{2\hbar}\frac{(\vec r-\vec r\,{}')^2}{t-t'}}}{\big(i\frac{t-t'}{2m\hbar}\big)^{3/2}}
=\frac{1}{\big(i\frac{t-t'}{2\pi m\hbar}\big)^{3/2}}\exp\Big[i\frac{m}{2\hbar}\frac{(\vec r-\vec r\,{}')^2}{t-t'}\Big] .
\end{aligned}
$$

then

$$
\begin{aligned}
G(\vec r,t;\vec r\,{}',t')&=\frac{1}{(2\pi\hbar)^3}\cdot\frac{1}{\big(i\frac{t-t'}{2\pi m\hbar}\big)^{3/2}}\exp\Big[i\frac{m}{2\hbar}\frac{(\vec r-\vec r\,{}')^2}{t-t'}\Big]
=\Big(\frac{m}{i\,2\pi\hbar(t-t')}\Big)^{3/2}\exp\Big[i\frac{m}{2\hbar}\frac{(\vec r-\vec r\,{}')^2}{t-t'}\Big]\\
&=\Big(-i\frac{m}{2\pi\hbar(t-t')}\Big)^{3/2}\exp\Big[i\frac{m}{2\hbar}\frac{(\vec r-\vec r\,{}')^2}{t-t'}\Big] .
\end{aligned}
$$

最终结果与上面一致。

<strong>物理意义：</strong>对于初始时刻 $t'$，粒子处于 $\vec r_0\,{}'$ 点的粒子，$\Psi(\vec r\,{}',t')=\delta(\vec r\,{}'-\vec r_0\,{}')$，

$$
\begin{aligned}
\Psi(\vec r,t)&=\int d^3r'\,G(\vec r,t;\vec r\,{}',t')\,\Psi(\vec r\,{}',t')
=\int d^3r'\,G(\vec r,t;\vec r\,{}',t')\,\delta(\vec r\,{}'-\vec r_0\,{}')
=G(\vec r,t;\vec r_0\,{}',t') .
\end{aligned}
$$

then 对此粒子，$G(\vec r,t;\vec r_0\,{}',t')$ 即在 $\vec r$ 处、$t$ 时刻找到该粒子的概率波幅：粒子从 $(\vec r_0\,{}',t')$ 传播到了 $(\vec r,t)$。

那么对于初始分布为 $\Psi(\vec r\,{}',t')$ 的粒子，在 $\vec r$ 处、$t$ 时刻找到该粒子的概率波幅，即把空间中各处传到 $\vec r,t$ 的波叠加：

> **【传播子】**
> 
> $$\Psi(\vec r,t)=\int_{\infty}d^3r'\,G(\vec r,t;\vec r\,{}',t')\,\Psi(\vec r\,{}',t')$$
>
> （波动的惠更斯原理；数学上，称传播子为 Green 函数）量子场论中 Important！
>

上式中积分只对初始时刻 $t'$ 的分布进行。

事实上，单一的 $G$ 为自由粒子（质点）（确定位置的平面物质波）的波动方程，满足自由粒子 Schrödinger 方程。

### 2.2.4　定态 Schrödinger 方程，能量本征方程

if $V(\vec r)$ 与 $t$ 无关，Schrödinger 方程可用分离变量法求特解，即令 $\Psi(\vec r,t)=f(t)\psi(\vec r)$。then

$$
i\hbar\frac{\partial}{\partial t}\Psi=\Big(-\frac{\hbar^2}{2m}\nabla^2+V(\vec r)\Big)\Psi ,
$$

then

$$
i\hbar\frac{df}{dt}\psi(\vec r)=-\frac{\hbar^2}{2m}f(t)\nabla^2\psi(\vec r)+V(\vec r)f(t)\psi(\vec r),
$$

then

$$
i\hbar\frac{df/dt}{f(t)}\psi(\vec r)=-\frac{\hbar^2}{2m}\nabla^2\psi(\vec r)+V(\vec r)\psi(\vec r) .
$$

RHS 与 $t$ 无关，then

$$
i\hbar\frac{df/dt}{f(t)}=\text{常数}=E
$$

$\Rightarrow$ 把这个常数与能量 $E$ 用一个字母，有其含义。即

$$
E\psi=\Big(-\frac{\hbar^2}{2m}\nabla^2+V\Big)\psi,\qquad \frac{df}{f}=-i\frac{E}{\hbar}dt\ \Rightarrow\ f\sim e^{-iEt/\hbar}
$$

（回忆：$\psi(\vec r,t)$ 乘以 $e^{i\delta}$ 表示相同概率分布）。改写

$$
E\psi_E=\Big(-\frac{\hbar^2}{2m}\nabla^2+V\Big)\psi_E,\qquad \psi_E\text{ 表示 }\psi_E\text{ 从属于 }E,
$$

then

$$
\Psi(\vec r,t)=e^{-iEt/\hbar}\psi_E(\vec r)\qquad\text{（定态波函数）}.
$$

观察：$E\psi_E=\Big(-\dfrac{\hbar^2}{2m}\nabla^2+V\Big)\psi_E$ 中这个算符，经典意义上为 $\dfrac{\hat{\vec p}^{\,2}}{2m}+\hat V$。引入 Hamilton 算符

$$
\hat H=\frac{\hat{\vec p}^{\,2}}{2m}+\hat V=\hat T+\hat V ,
$$

then $\hat H$（算符）$\psi_E=E$（常数）$\psi_E$ （类比特征值、向量）。

> **【能量本征方程】**
> 
> $$\hat H\psi_E=E\psi_E$$
>
> 为 $\hat H$ 的**本征方程**（eigen-equation）；$E$ 为**本征值**（eigenvalue）；$\psi_E$ 为本征值 $E$ 的**本征函数**（eigenfunction）。 $\hat H\psi_E=E\psi_E$ 称为**能量本征方程**。
>

定态时，即 $\Psi(\vec r,t)=e^{-iEt/\hbar}\psi_E(\vec r)$，物理性质不随时间改变。

不含时的 Schrödinger 方程，即**能量本征方程**。

### 2.2.5　非定态，Schrödinger 方程的一般解

（要求 $V(\vec r)$ 与时间无关）定态波函数 $\Psi(\vec r,t)=\psi_E(\vec r)e^{-iEt/\hbar}$ 为特解。

线性 $\Rightarrow$ $\Psi(\vec r,t)=\sum_Ec_E\psi_E(\vec r)e^{-iEt/\hbar}$ 也为 Schrödinger 方程的解。此解

$$
\Psi(\vec r,t)=\sum_Ec_E\psi_E(\vec r)e^{-iEt/\hbar}
$$

为**非定态**（nonstationary state）。$c_E$ 从 $\Psi(\vec r,t)=\sum_Ec_E\psi_E(\vec r)e^{-iEt/\hbar}$ 看，是 $\psi_E(\vec r)$ 的加权因子。

**考虑 $c_E$ 物理含义**

$$
\bar E=\int_{\infty}\Psi^*\hat H\Psi\,d^3r,\qquad \Psi(\vec r,t)=\sum_Ec_E\psi_E(\vec r)e^{-iEt/\hbar} .
$$

$E$ 不同，$\psi_E$ 正交（$\hat H$ 可能有某种对称矩阵性质）。then

$$
\begin{aligned}
\bar E&=\sum_{E,E'}c_{E'}^*c_E\int d^3r\,\psi_{E'}^*(\vec r,t)\,\hat H\,\psi_E(\vec r,t)
=\sum_{E,E'}c_{E'}^*c_E\int d^3r\,\psi_{E'}^*(\vec r,t)\,E\,\psi_E(\vec r,t)\\
&=\sum_{E,E'}c_{E'}^*c_E\,E\,\delta_{EE'}=\sum_E|c_E|^2E .
\end{aligned}
$$

故 $|c_E|^2$ 为测得粒子能量为 $E$ 的概率，此几率不随时间改变！

then 先求定态解 $\Rightarrow$ 线性组合 $\Rightarrow$ 非定态解。

### 2.2.6　一般系统的 Schrödinger 方程

经典力学的正则形式（哈密顿形式）中，一个系统的物理特征，完全由其 Hamilton 量描述，这个系统的动力学过程也完全由它决定。

量子力学中也类似：Hamilton 算符 $\hat H$。系统含时的 Schrödinger 方程 $\Rightarrow$

$$
i\hbar\frac{\partial\Psi}{\partial t}=\hat H\Psi .
$$

if $\hat H$ 不显含时间，then 有分离变量的定态解 $\Psi=e^{-iEt/\hbar}\psi$，$\hat H\psi=E\psi$。

**多粒子体系**

$$
\hat H=\sum_{i=1}^N(\hat T_i+U_i)+V=\sum_{i=1}^N\Big[-\frac{\hbar^2}{2m_i}\nabla_i^2+U_i(\vec r_i)\Big]+V(\vec r_1,\cdots,\vec r_N),
$$

$\hat T_i$：动能；$U_i$：势能；$V$：相互作用能；$\nabla_i^2$：第 $i$ 个粒子坐标的 Laplace 算符。

### 2.2.7　量子力学的表象

量子状态描述 $\Rightarrow$ 波函数 $\Psi(\vec r,t)$ $\overset{\text{F-T}}{\underset{\text{Inv. F-T}}{\rightleftharpoons}}$ $\Phi(\vec p,t)$：

$$
\Phi(\vec p,t)=\int_{\infty}\Psi(\vec r,t)\,\frac{1}{(2\pi\hbar)^{3/2}}e^{-i\vec p\cdot\vec r/\hbar}\,d^3r,\qquad
   \text{}\frac{1}{(2\pi\hbar)^{3/2}}e^{-i\vec p\cdot\vec r/\hbar}\text{：动量本征函数}.
$$

$\Psi(\vec r,t)$ 与 $\Phi(\vec p,t)$ 有同等资格描述粒子状态：

- $\Psi(\vec r,t)$ 描述 $\Rightarrow$ 量子力学的“**坐标表象**（coordinate representation）”；

- $\Phi(\vec p,t)$ 描述 $\Rightarrow$ 量子力学的“**动量表象**（momentum representation）”。

非定态 $\Psi(\vec r,t)=\sum_Ec_E\psi_E(\vec r)e^{-iEt/\hbar}$，若 $\{\psi_E\}$ 都解出，then 表征任务由 $\{c_E\}$ 完成，这称为“**能量表象**（energy representation）”， $c_E$ 则为“能量表象”下的波函数。$\{c_E\}$ 也称为态矢量。

### 2.2.8　量子态的叠加，测量与波函数的坍缩

波的叠加 $\Rightarrow$ 量子态的叠加。

$\psi(\vec r)$ 描述的量子态 $=$ 确定动量 $\vec p$ 的平面波的叠加。对于用 $\psi(\vec r)$ 波包描述的粒子，测量其动量可能有各种结果 $\vec p_1,\vec p_2,\dots$。 如何理解？理解为**量子态的叠加**。

对于测量力学量 $A$：$\psi_i$ 为 $A$ 的本征态，$a_i$ 为 $A$ 的本征值，$a_i$ 为测量结果。

$$
\psi=c_1\psi_1+c_2\psi_2:\quad \text{可测得 }a_1,a_2;\ c_1,c_2\text{ 代表权重}.
$$

再理解定态 & 非定态：if $\psi=\psi_E$（本征函数），then 测量结果为唯一的 $E$，故为定态；$\psi=\sum_Ec_E\psi_E$ 的非定态反之。

且测量结果为 $E$ 时，波函数应为相应能量本征态 $\psi_E$。按照 von Neumann（冯·诺依曼）的看法，量子力学把此称为**量子态坍缩**（collapse of quantum state）。

不测量时，粒子状态按 Schrödinger 方程所示规律随时间演化；但对于测量，由于测量装置（宏观物体）的介入，与被测物体发生非常复杂的相互作用。

## Chapter 3　一维势场中的粒子

### 3.1　一维运动问题的一般分析

一维定态 Schrödinger 方程：

$$
\frac{d^2\psi}{dx^2}+\frac{2m}{\hbar^2}\big(E-V(x)\big)\psi=0 .
$$

$E>V$：**经典允许区**（classically allowed region）；$E< V$：**经典禁戒区**（classically forbidden region）。

$$
\frac{1}{\psi}\frac{d^2\psi}{dx^2}=-\frac{2m}{\hbar^2}\big(E-V(x)\big) .
$$

- $E>V$，经典允许：then $\psi$ 与 $\psi''$ 反号（曲线弯向 $x$ 轴）；

- $E< V$，经典禁戒：$\psi$ 与 $\psi''$ 同号（曲线背离 $x$ 轴）。

![图 2](/posts/quantum-mechanics-note-1/fig_2.png)

> **【Wronski 定理（朗斯基定理）】**
>
> if $V(x)$ 在 $x\in(-\infty,\infty)$ 没有奇点，$\psi_1$、$\psi_2$ 同属能量 $E$ 的本征函数，then
> 
> $$\Delta\equiv\begin{vmatrix}\psi_1&\psi_2\\ \psi_1'&\psi_2'\end{vmatrix}=\psi_1\psi_2'-\psi_1'\psi_2=\text{常数},\qquad \psi'=\frac{d\psi}{dx}.$$
>

同一本征值下不同的本征态 $\to$ 线性相关 or 无关。

*证明.*

$$
\psi_1''+\frac{2m}{\hbar^2}(E-V)\psi_1=0,\qquad \psi_2''+\frac{2m}{\hbar^2}(E-V)\psi_2=0,
$$

then

$$
\frac{\psi_1''}{\psi_2''}=\frac{\psi_1}{\psi_2},\qquad \psi_2''\psi_1-\psi_2\psi_1''=0,\qquad (\psi_1\psi_2'-\psi_1'\psi_2)'=0 .
$$

$\square$

其中 $\Delta\equiv\begin{vmatrix}\psi_1&\psi_2\\ \psi_1'&\psi_2'\end{vmatrix}$ 称为 **Wronskian 行列式**（Wronskian）：$\Delta=0$ 时 $\psi_1$ 与 $\psi_2$ 线性相关；$\Delta\neq0$ 时 $\psi_1$ 与 $\psi_2$ 线性无关。

**束缚态和非束缚态**

**Def**：if $\psi(x)\xrightarrow{|x|\to\infty}0$，then 粒子在无穷远处出现概率为 $0$，then 为**束缚态**（bound state）；否则为**非束缚态**（unbound state），或称**散射态**（scattering state）。

**判据**：if $V(x)$ 在 $x\to\pm\infty$ 有确定极限（可为 $\mathbb R\cup\{\pm\infty\}$），then

- if $E< V(+\infty)$ & $E< V(-\infty)$，then 束缚态；

- if $E>V(+\infty)$ or $E>V(-\infty)$，then 非束缚态。

**一维束缚态的一般性质**

\(1\) **共轭定理**：if $\psi(x)$ 为定态 Schrödinger 方程的解，then $\psi^*(x)$ 也为该方程解（且能量相同）。 此处假定 $V(x)$ 为实函数，$V^*(x)=V(x)$，对 $\big(-\frac{\hbar^2}{2m}\nabla^2+V\big)\psi=E\psi$ 取共轭即可。

\(2\) **反射定理**：if $V(x)=V(-x)$，$\psi(x)$ 为此方程解，then $\psi(-x)$ 也为此方程解：

$$
-\frac{\hbar^2}{2m}\frac{d^2\psi(-x)}{dx^2}+V(x)\psi(-x)=\Big(-\frac{\hbar^2}{2m}\frac{d^2}{dx^2}+V(x)\Big)\psi(-x)=E\psi(-x) .
$$

**简并与简并度**

定义：if 对给定能量 $E$，只有一个线性独立的波函数存在，then 该能级是**非简并**（non-degenerate）的，否则称为**简并**（degenerate）的。 其线性独立波函数个数称为其**简并度**（degeneracy）；非简并则为 1。

**宇称**

定义：if $\psi(-x)=\psi(x)$ 或 $-\psi(x)$，then $\psi(x)$ 有正或负的**宇称**（parity）。多维空间推广为 $\psi(-\vec r)=\pm\psi(\vec r)$。

**一维束缚态的定理**

> **【不简并定理】**
>
> **一维束缚态**必为非简并态。（“一维”“束缚态”缺一不可。）

*证明.* if $\psi_1(x)$、$\psi_2(x)$ 为束缚态，且同一能量，

$$
\Delta\equiv\begin{vmatrix}\psi_1&\psi_2\\ \psi_1'&\psi_2'\end{vmatrix}=\text{Const}=c .
$$

令 $x\to\infty$，$\psi(x)\to0$，then $\Delta(x\to\infty)=c=0$，then $\psi_1$、$\psi_2$ 线性相关。 $\square$

波函数为复函数，可写成

$$
\psi(x)=\rho(x)e^{i\theta(x)},\qquad \rho(x)\text{：模函数},\quad \theta(x)\text{：相位函数}.
$$

> **【Thm】**
>
> 一维束缚态的 $\theta(x)$ 必为常数。

由共轭定理 & 不简并定理：

$$
\psi(x)=A\psi^*(x),\qquad e^{i\theta(x)}=Ae^{-i\theta(x)},\qquad \text{then }e^{i2\theta(x)}=A=\text{常数}.
$$

**推论**：一维束缚态波函数可以取为实函数，$\theta=$ 常数可取为 $0$。

**Note**：非束缚态（散射态）的波函数由边界条件确定，通常不会导致实的波函数。

> **【宇称定理】**
>
> if $V(x)=V(-x)$，then 一维束缚态波函数必有确定的宇称，即 $\psi(-x)=\pm\psi(x)$。

**束缚态**

![图 3](/posts/quantum-mechanics-note-1/fig_3.png)

在数学上，有严格理论（Sturm–Liouville 理论）证明离散本征值的存在。

## 3.2　方势阱

### 3.2.1　一维无限深势阱

$$
V(x)=\begin{cases}0, & -a< x< a\\ +\infty, & |x|>a\end{cases}
$$

势阱外 $V=+\infty$，必有 $\psi(x)\equiv0$（$|x|>a$）。势阱内

$$
\frac{d^2\psi}{dx^2}+\frac{2mE}{\hbar^2}\psi(x)=0,\qquad \text{then}\quad \frac{d^2\psi}{dx^2}+k^2\psi(x)=0,\quad k=\frac{\sqrt{2mE}}{\hbar},
$$

$$
\psi(x)=A\cos kx+B\sin kx\qquad(-a< x< a),
$$

$x=\pm a$ 处需衔接两侧。在势能函数有 $|+\infty|$ 跃变处，只需保证 $\psi(x)$ 连续，而不必使 $\psi'(x)$ 连续（阶跃有限则 $\psi$、$\psi'$ 均连续）。then

$$
\psi(\pm a)=A\cos ka\pm B\sin ka=0 .
$$

1.  $B=0$，$\cos ka=0$，$A\neq0$：

$$
k=\frac{(n+\frac12)\pi}{a}=\frac{\sqrt{2mE}}{\hbar},\quad\text{then}\quad E=\frac{\hbar^2\pi^2}{2ma^2}\Big(n+\frac12\Big)^2,
$$

$$
\text{then}\quad \psi(x)=A\cos\Big(n+\frac12\Big)\frac{\pi}{a}x\quad\text{（偶宇称态）};
$$

2.  $A=0$，$\sin ka=0$，$B\neq0$：

$$
k=\frac{n\pi}{a},\quad E=\frac{\hbar^2\pi^2}{2ma^2}n^2,\quad\text{then}\quad \psi(x)=B\sin\frac{n\pi x}{a}\quad\text{（奇宇称态）}.
$$

合并写：

$$
k_n=\frac{n\pi}{2a},\qquad E_n=\frac{\hbar^2\pi^2}{8ma^2}n^2,\qquad \text{then}\quad \psi_n(x)=A_n'\sin\frac{n\pi}{2a}(x+a),
$$

$A_n'$ 为归一化常数。归一化条件

$$
\begin{aligned}
\int_{-a}^{a}|\psi_n(x)|^2dx&=A_n'^2\int_{-a}^{a}\sin^2\frac{n\pi}{2a}(x+a)\,dx=\frac12A_n'^2\int_{-a}^{a}\Big[1-\cos\frac{n\pi}{a}(x+a)\Big]dx\\
&=\frac12A_n'^2\Big[2a-\frac{a}{n\pi}\int_0^{2n\pi}\cos\Big(\frac{n\pi}{a}x'\Big)\,d\Big(\frac{n\pi}{a}x'\Big)\Big]=A_n'^2a=1,
\end{aligned}
$$

$$
A_n'=\frac{1}{\sqrt a},\qquad\text{then}\quad \psi_n(x)=\frac{1}{\sqrt a}\sin\frac{n\pi}{2a}(x+a) .
$$

**讨论：**

1.  量子化条件 $k=n\pi/2a$，$\hbar k=\sqrt{2mE}=p$ 为粒子动量，

$$
2Lp=nh,\qquad L\text{ 为势场宽度}.
$$

在相空间 $(x,p)$ 中表示：各量子态在相空间中占有 $h$ 这么大的体积（在统计物理中有重要作用）。

![图 4](/posts/quantum-mechanics-note-1/fig_4.png)

2.  能量量子化：$E_n\propto n^2$，基本能量 $E_1=\dfrac{\hbar^2\pi^2}{2mL^2}$，称为“**零点能**（zero-point energy）”。非零零点能来自不确定性关系：不存在静止 & 不动的粒子。

3.  波函数为驻波。

4.  态的宇称是偶奇相间，基态为偶宇称。

5.  波函数节点数为 $n-1$。

也可以把势阱区间取在 $0\sim L$，但失去了宇称特征：$V(x)\neq V(-x)$。

### 3.2.2　对称有限深方势阱

$$
V(x)=\begin{cases}0, & |x|< a\\ V_0, & |x|>a\end{cases}
$$

![图 5](/posts/quantum-mechanics-note-1/fig_5.png)

对于束缚态 $0< E< V_0$：

$$
\frac{d^2\psi}{dx^2}+\frac{2m(E-V)}{\hbar^2}\psi=0 ,
$$

then 方程为

$$
\text{(1)}\ |x|< a:\quad \frac{d^2\psi}{dx^2}+k^2\psi=0,\quad k=\frac{\sqrt{2mE}}{\hbar};
$$

$$
\text{(2)}\ |x|>a:\quad \frac{d^2\psi}{dx^2}-\beta^2\psi=0,\quad \beta=\frac{\sqrt{2m(V_0-E)}}{\hbar} .
$$

(2) 的一般解为 $\psi(x)=Ce^{\beta x}+De^{-\beta x}$：

- 对 $x<-a$，$x\to-\infty$，$e^{-\beta x}\to+\infty$，舍去：$D=0$；

- 对 $x>a$，$x\to+\infty$，$e^{\beta x}\to+\infty$，舍去：$C'=0$。

then

$$
\psi(x)=\begin{cases}Ce^{\beta x}, & x<-a\\ A\cos kx+B\sin kx, & |x|< a\\ De^{-\beta x}, & x>a\end{cases}
$$

此时阶跃有限 $\Rightarrow$ $\pm a$ 处 $\psi$、$\psi'$ 连续。利用宇称定理，所有态都有一定宇称。

**(1) 偶宇称解**：$\psi(-x)=\psi(x)$，then $B=0$，$C=D$。$x=a$ 处 $\psi$、$\psi'$ 连续，或让 $(\ln\psi(x))'=\dfrac{\psi'(x)}{\psi(x)}$ 连续：

$$
(\ln A\cos kx)'\Big|_{x=a^-}=\big(\ln(Ce^{-\beta x})\big)'\Big|_{x=a^+},
$$

then $-k\tan ka=-\beta$，即

$$
k\tan ka=\beta,\qquad k=\frac{\sqrt{2mE}}{\hbar},\quad \beta=\frac{\sqrt{2m(V_0-E)}}{\hbar} .
$$

这是一个含 $E$ 的超越方程，可从中解出 $E$。

**(2) 奇宇称解**：$A=0$，$C=-D$，得 $k\cot ka=-\beta$。

**图解法**：令 $\xi=ka$，$\eta=\beta a$（$\xi,\eta$ 无量纲），then $\xi,\eta$ 满足

$$
\eta=\xi\tan\xi\ \ \text{（偶宇称）}\quad\text{或}\quad \eta=-\xi\cot\xi\ \ \text{（奇宇称）},\qquad \eta^2+\xi^2=k^2a^2+\beta^2a^2=\frac{2mV_0a^2}{\hbar^2} .
$$

找出 $\{\eta=\xi\tan\xi,\ \eta=-\xi\cot\xi\}$ 与 $\{\eta^2+\xi^2=2mV_0a^2/\hbar^2\}$ 的交点 $\xi_1,\xi_2,\xi_3$，then

$$
E_n=\frac{\hbar^2}{2m}k_n^2=\frac{\hbar^2}{2ma^2}\xi_n^2 .
$$

![图 6](/posts/quantum-mechanics-note-1/fig_6.png)

**讨论：**

1.  能级宇称偶奇相间，最低能级为偶宇称。

2.  $0<\xi_1<\frac{\pi}{2}<\xi_2<\pi<\cdots$，故每个能级都比无限深势阱相应能级低一些。$V_0\to\infty$：交点 $\to$ 渐近线，$\xi_n\to\frac{n\pi}{2}$，趋近无限深势阱。

3.  无论 $V_0$ 多小、$a$ 多小，至少存在一个束缚态。（可推广至……只适用于一维运动）

4.  给定势阱中，能级个数 $\geqslant\sqrt{8mV_0a^2/\hbar^2\pi^2}$，而最接近于该值。

5.  基态波函数无节点；能级 $+1$，节点 $+1$。

---

## Part 2. delta势、量子隧穿

😳开始了家里蹲大学的生活，该肥宅还是肥宅，在罪恶感的支配下强行继续量子力学的学习。学了一些，忘了大半，这次还包含了一些复习和繁杂的计算🤢。同时呢，还继续学习一维情况下薛定谔方程的求解，某些特殊势函数分布下的量子行为。级数求解Hermite方程的方法也很重要，数理基础不扎实的我竟然还能看懂。。🤪这里再次贴下自己的学习笔记，作为记录😐同时也欢迎各位dl前来指点（zhuang bi）🤨

同时欢迎看官们点赞👍激励一下这个痛恨学习的华清退学生😣

## 3.3　$\delta$ 函数势阱

### 3.3.1　一般性质

$\delta$ 函数可视为含参数的连续函数的极限情形：

$$
\lim_{\alpha\to\infty}\frac{\alpha}{\sqrt\pi}e^{-\alpha^2x^2}=\delta(x) .
$$

类似的极限还有

$$
\lim_{k\to+\infty}\frac{\sin kx}{\pi x}=\delta(x),\qquad \lim_{k\to+\infty}\frac{\sin^2kx}{\pi kx^2}=\delta(x) .
$$

$$
\delta(x)=\frac{d\varepsilon(x)}{dx},\qquad \varepsilon(x)\text{ 为单位阶跃函数}:\ \varepsilon(x)=\begin{cases}0, & x<0\\ 1, & x>0\end{cases}
$$

$$
\delta\big(f(x)\big)=\sum_i\frac{\delta(x-x_i)}{|f'(x_i)|},
$$

其中 $\{x_i\}$ 为 $f(x)=0$ 的各个单实根，$f'(x)$ 是一阶导数。

$$
\int_{\infty}f(x)\delta'(x-a)\,dx=-f'(a),\qquad \int_{\infty}f(x)\delta^{(n)}(x-a)\,dx=(-1)^nf^{(n)}(a),
$$

$$
\int_{-\infty}^{+\infty}e^{ikx}dx=\lim_{M\to+\infty}\int_{-M}^{M}e^{ikx}dx=2\lim_{M\to\infty}\frac{\sin kM}{k}=2\pi\delta(k) .
$$

最后一式用到了上面 $\sin kx/\pi x$ 的极限。

### 3.3.2　一维 $\delta$ 函数势阱的束缚态

$$
V(x)=-\gamma\delta(x),\qquad \gamma\text{：势阱强度}.
$$

$E$ 取值为 $E<0$。

![图 7](/posts/quantum-mechanics-note-1/fig_7.png)

由于 $x=0$ 处 $V$ 有无限大阶跃，故 $\psi'(0)$ 不连续。定态 Schrödinger 方程：

$$
\frac{d^2\psi}{dx^2}+\frac{2m}{\hbar^2}\big(E+\gamma\delta(x)\big)\psi=0 .
$$

(1) **边界条件**：在 $-\varepsilon< x<\varepsilon$（$\varepsilon\to0^+$）积分，

$$
\begin{aligned}
&\lim_{\varepsilon\to0^+}\int_{-\varepsilon}^{\varepsilon}\Big(\frac{d^2\psi}{dx^2}+\frac{2m}{\hbar^2}\big(E+\gamma\delta(x)\big)\psi\Big)dx\\
&=\psi'(0^+)-\psi'(0^-)+\int_{-\varepsilon}^{\varepsilon}\frac{2m\gamma}{\hbar^2}\psi\,\delta(x)\,dx
=\psi'(0^+)-\psi'(0^-)+\frac{2m\gamma}{\hbar^2}\psi(0)=0 ,
\end{aligned}
$$

（$E\psi$ 一项的积分 $\to0$。）即

> **【$\delta$ 势阱处的跃变条件】**
> 
> $$\psi'(0^+)-\psi'(0^-)=-\frac{2m\gamma}{\hbar^2}\psi(0)$$
>

\(2\) **$x\neq0$ 区域**：

$$
\frac{d^2\psi}{dx^2}-\beta^2\psi=0,\qquad \beta=\frac{\sqrt{2m|E|}}{\hbar} .
$$

对于偶宇称态

$$
\psi(x)=\begin{cases}Ce^{\beta x}, & x<0\\ Ce^{-\beta x}, & x>0\end{cases}
$$

![图 8](/posts/quantum-mechanics-note-1/fig_8.png)

代入边界条件 $\psi'(0^+)-\psi'(0^-)=-\dfrac{2m\gamma}{\hbar^2}\psi(0)$：

$$
-2C\beta=-\frac{2m\gamma}{\hbar^2}C\quad\Rightarrow\quad\beta=\frac{m\gamma}{\hbar^2} .
$$

所以能量本征值为

$$
E=-\frac{\hbar^2\beta^2}{2m}=-\frac{m\gamma^2}{2\hbar^2} .
$$

波函数的归一化：

$$
\int_{-\infty}^{+\infty}|\psi|^2dx=2\int_0^{+\infty}|C|^2e^{-2\beta x}dx=\frac{|C|^2}{\beta}=1,\qquad\text{then}\quad C=\sqrt\beta .
$$

引入 $\delta$ 势的特征长度（代表 $\delta$ 势影响范围）

$$
L=\frac{1}{\beta}=\frac{\hbar^2}{m\gamma},
$$

![图 9](/posts/quantum-mechanics-note-1/fig_9.png)

$$
V(x)=-\frac{\hbar^2}{mL}\delta(x) .
$$

Schrödinger 方程成为

$$
\frac{d^2\psi}{dx^2}+\Big[\frac{2mE}{\hbar^2}+\frac{2}{L}\delta(x)\Big]\psi=0,
$$

波函数为 $\psi(x)=\dfrac{1}{\sqrt L}e^{-|x|/L}$，能量本征值 $E=-\dfrac{\hbar^2}{2mL^2}$。

不难证明：奇宇称态不可能满足 $x=0$ 处 $\psi'(x)$ 阶跃条件，故仅存在一个偶宇称的束缚态。

### 3.3.3　$\delta$ 势阱与方势阱的关系

$\delta$ 势阱可视为方势阱极限：

$$
V(x)=\begin{cases}-V_0\ (V_0>0), & |x|<\varepsilon\\ 0, & |x|>\varepsilon\end{cases}
$$

![图 10](/posts/quantum-mechanics-note-1/fig_10.png)

$\varepsilon\to0$，$V_0\to+\infty$，$2\varepsilon V_0\to\gamma$。then

$$
\psi'(0^+)-\psi'(0^-)=-\frac{2m}{\hbar^2}(2\varepsilon V_0)\psi(0)=-\frac{2m\gamma}{\hbar^2}\psi(0),
$$

正是 $\delta$ 势阱要求的波函数条件。$\delta$ 势阱是短程作用的一种理想化近似。

### 3.3.4　方势垒的反射与透射

$$
V(x)=\begin{cases}V_0, & 0< x< a\\ 0, & \text{otherwise}\end{cases}
$$

![图 11](/posts/quantum-mechanics-note-1/fig_11.png)

先考虑 $E< V_0$。

\(1\) **势垒外**（经典允许区）$x<0$ or $x>a$：能量本征方程

$$
\frac{d^2}{dx^2}\psi+\frac{2mE}{\hbar^2}\psi=0 ,
$$

两个线性无关解可取为 $\psi(x)\sim e^{\pm ikx}$，$k=\dfrac{\sqrt{2mE}}{\hbar}$，能级为二重简并。

根据入射边条件定解：if 粒子左入射，$x<0$ 中有入射波也有反射波，$x>a$ 中仅有透射波：

$$
\psi(x)=\begin{cases}e^{ikx}+Re^{-ikx}, & x<0\\ Se^{ikx}, & x>a\end{cases}
$$

此处$R$、$S$ 待定。

此处任意地将入射波波幅取为 $1$。由 $\vec J=-\dfrac{i\hbar}{2m}(\Psi^*\nabla\Psi-\Psi\nabla\Psi^*)$：

$$
\text{入射流密度}\quad j_i=\frac{\hbar}{i2m}\Big(e^{-ikx}\frac{\partial}{\partial x}e^{ikx}-e^{ikx}\frac{\partial}{\partial x}e^{-ikx}\Big)=\frac{\hbar k}{m}=v,
$$

$$
\text{反射流密度}\quad j_r=|R|^2v,\qquad \text{透射流密度}\quad j_t=|S|^2v,
$$

$$
\text{反射系数}=j_r/j_i=|R|^2,\qquad \text{透射系数}=j_t/j_i=|S|^2 .
$$

\(2\) **势垒内部**（经典禁区）$0< x< a$：

$$
\frac{d^2}{dx^2}\psi-(V_0-E)\frac{2m}{\hbar^2}\psi=0,\qquad \beta=\frac{\sqrt{2m(V_0-E)}}{\hbar},
$$

通解可取为 $\psi(x)=Ae^{\beta x}+Be^{-\beta x}$（$0< x< a$）。由 $\psi$、$\psi'$ 连续性：

$$
x=0\ \Rightarrow\ 1+R=A+B,\qquad ik(1-R)=\beta(A-B),
$$

then

$$
A=\frac12\Big[\Big(1+\frac{ik}{\beta}\Big)+R\Big(1-\frac{ik}{\beta}\Big)\Big],\qquad B=\frac12\Big[\Big(1-\frac{ik}{\beta}\Big)+R\Big(1+\frac{ik}{\beta}\Big)\Big];
$$

$$
x=a\ \Rightarrow\ Ae^{\beta a}+Be^{-\beta a}=Se^{ika},\qquad \beta Ae^{\beta a}-\beta Be^{-\beta a}=ikSe^{ika},
$$

then

$$
A=\frac S2\Big(1+\frac{ik}{\beta}\Big)e^{ika-\beta a},\qquad B=\frac S2\Big(1-\frac{ik}{\beta}\Big)e^{ika+\beta a} .
$$

then

$$
\begin{aligned}
A&=\frac12\Big[\Big(1+\frac{ik}{\beta}\Big)+R\Big(1-\frac{ik}{\beta}\Big)\Big]=\frac S2\Big(1+\frac{ik}{\beta}\Big)e^{ika-\beta a},\\
B&=\frac12\Big[\Big(1-\frac{ik}{\beta}\Big)+R\Big(1+\frac{ik}{\beta}\Big)\Big]=\frac S2\Big(1-\frac{ik}{\beta}\Big)e^{ika+\beta a} .
\end{aligned}
$$

消去 $R$ 得

$$
R=\big(Se^{ika+\beta a}-1\big)\frac{1-ik/\beta}{1+ik/\beta}=\big(Se^{ika-\beta a}-1\big)\frac{1+ik/\beta}{1-ik/\beta}
\quad\Rightarrow\quad \frac{Se^{ika-\beta a}-1}{Se^{ika+\beta a}-1}=\Big(\frac{1-ik/\beta}{1+ik/\beta}\Big)^2,
$$

得

$$
Se^{ika}=\frac{-2ik/\beta}{\big[1-(k/\beta)^2\big]\operatorname{sh}\beta a-2i(k/\beta)\operatorname{ch}\beta a} .
$$

then

$$
\begin{aligned}
T=|S|^2&=\frac{4k^2\beta^2}{(k^2-\beta^2)^2\operatorname{sh}^2\beta a+4k^2\beta^2\operatorname{ch}^2\beta a}
=\frac{4k^2\beta^2}{(k^2+\beta^2)^2\operatorname{sh}^2\beta a+4k^2\beta^2}\\
&=\Big[1+\frac{(k^2+\beta^2)^2}{4k^2\beta^2}\operatorname{sh}^2\beta a\Big]^{-1}
=\Bigg[1+\frac{\operatorname{sh}^2\beta a}{\frac{4E}{V_0}\big(1-\frac{E}{V_0}\big)}\Bigg]^{-1} .
\end{aligned}
$$

可得反射系数

$$
{}|R|^2=\frac{(k^2+\beta^2)^2\operatorname{sh}^2\beta a}{(k^2+\beta^2)^2\operatorname{sh}^2\beta a+4k^2\beta^2},
$$

有

$$
{}|R|^2+|S|^2=1 .
$$

其中 $|R|^2$ 表示被反弹的概率，$|S|^2$ 表示透过势垒概率。

> **【隧道效应】**
>
> $E< V_0$ 时 $|S|^2>0$，称为**隧道效应**（tunnel effect）：粒子波动性表现。

$\beta a\gg1$ 时 $\operatorname{sh}\beta a\approx\frac12e^{\beta a}\gg1$，

$$
\begin{aligned}
T=|S|^2&=\Bigg[1+\frac{\operatorname{sh}^2\beta a}{\frac{4E}{V_0}\big(1-\frac{E}{V_0}\big)}\Bigg]^{-1}
\approx\Bigg(\frac{e^{2\beta a}}{\frac{16E(V_0-E)}{V_0^2}}\Bigg)^{-1}=\frac{16E(V_0-E)}{V_0^2}\exp(-2\beta a)\\
&=\frac{16E(V_0-E)}{V_0^2}\exp\Big[-\frac{2a}{\hbar}\sqrt{2m(V_0-E)}\Big] .
\end{aligned}
$$

$T$ 灵敏地依赖于 $m$、$a$、$(V_0-E)$。宏观条件下 $T$ 十分微小，不易观测势垒穿透现象。解释了 $\alpha$ 衰变。

$E>V_0$ 时，$\beta\to ik'$，$k'=\dfrac{\sqrt{2m(E-V_0)}}{\hbar}$，then $\operatorname{sh}\beta a\to i\sin k'a$，$\operatorname{ch}\beta a\to\cos k'a$，

$$
T=\frac{4k^2\beta^2}{(k^2+\beta^2)^2\operatorname{sh}^2\beta a+4k^2\beta^2}=\frac{4k^2k'^2}{(k^2-k'^2)^2\sin^2k'a+4k^2k'^2}
=\Big[1+\frac14\Big(\frac{k}{k'}-\frac{k'}{k}\Big)^2\sin^2k'a\Big]^{-1} .
$$

### 3.3.5　方势阱的反射、透射与共振

对于方势阱，上述理论依然适用，但应把 $V_0\to-V_0$，即 $k'$ 应换为

$$
k'=\sqrt{2m(E+V_0)}/\hbar>k=\sqrt{2mE}/\hbar .
$$

再推一遍：

![图 12](/posts/quantum-mechanics-note-1/fig_12.png)

\(1\) $x<0$，$x>a$：定态 Schrödinger 方程

$$
\frac{d^2}{dx^2}\psi+\frac{2mE}{\hbar^2}\psi=0,\qquad k=\frac{\sqrt{2mE}}{\hbar},
$$

得本征态波函数为 $\psi\sim e^{\pm ikx}$，能级为二重简并。左侧入射：入射波为 $e^{ikx}$，反射波 $Re^{-ikx}$，透射波 $Se^{ikx}$，

$$
\psi(x)=\begin{cases}e^{ikx}+Re^{-ikx}, & x<0\\ Se^{ikx}, & x>a\end{cases}
$$

(2) $x\in(0,a)$：

$$
\frac{d^2}{dx^2}\psi-\frac{2m(V_0-E)}{\hbar^2}\psi=0,\qquad \beta=\frac{\sqrt{2m(V_0-E)}}{\hbar} .
$$

$$
\psi=Ce^{\beta x}+De^{-\beta x}\qquad(0< x< a).
$$

$\psi$、$\psi'$ 连续：

$$
x=0:\quad 1+R=C+D,\quad \frac{ik}{\beta}(1-R)=C-D\quad\Rightarrow
$$

$$
C=\frac12\Big[\Big(1+i\frac k\beta\Big)+R\Big(1-i\frac k\beta\Big)\Big],\quad D=\frac12\Big[\Big(1-i\frac k\beta\Big)+R\Big(1+i\frac k\beta\Big)\Big];
$$

$$
x=a:\quad Se^{ika}=Ce^{\beta a}+De^{-\beta a},\quad \frac{ik}{\beta}Se^{ika}=Ce^{\beta a}-De^{-\beta a}\quad\Rightarrow
$$

$$
C=\frac S2\Big(1+i\frac k\beta\Big)e^{ika-\beta a},\quad D=\frac S2\Big(1-i\frac k\beta\Big)e^{ika+\beta a} .
$$

$$
\Big(1+i\frac k\beta\Big)+R\Big(1-i\frac k\beta\Big)=S\Big(1+i\frac k\beta\Big)e^{ika-\beta a},\qquad
   \Big(1-i\frac k\beta\Big)+R\Big(1+i\frac k\beta\Big)=S\Big(1-i\frac k\beta\Big)e^{ika+\beta a},
$$

$$
\frac{1+i\frac k\beta}{1-i\frac k\beta}\big(Se^{ika-\beta a}-1\big)=\frac{1-i\frac k\beta}{1+i\frac k\beta}\big(Se^{ika+\beta a}-1\big),
$$

$$
\begin{gathered}
\frac{Se^{ika}e^{-\beta a}-1}{Se^{ika}e^{\beta a}-1}=\Big(\frac{1-ik/\beta}{1+ik/\beta}\Big)^2,\qquad
Se^{ika}e^{-\beta a}-1=\Big(\frac{1-ik/\beta}{1+ik/\beta}\Big)^2\big(Se^{ika}e^{\beta a}-1\big),\\
Se^{ika}e^{-\beta a}\Big(1+i\frac k\beta\Big)^2-\Big(1+i\frac k\beta\Big)^2=Se^{ika}e^{\beta a}\Big(1-i\frac k\beta\Big)^2-\Big(1-i\frac k\beta\Big)^2,\\
Se^{ika}\Big[e^{\beta a}\Big(1-i\frac k\beta\Big)^2-e^{-\beta a}\Big(1+i\frac k\beta\Big)^2\Big]=\Big(1-i\frac k\beta\Big)^2-\Big(1+i\frac k\beta\Big)^2,\\
Se^{ika}\Big[\Big(1-\frac{k^2}{\beta^2}\Big)\big(e^{\beta a}-e^{-\beta a}\big)-2i\frac k\beta\big(e^{\beta a}+e^{-\beta a}\big)\Big]=-4i\frac k\beta,\\
Se^{ika}\Big[2\Big(1-\frac{k^2}{\beta^2}\Big)\operatorname{sh}\beta a-4i\frac k\beta\operatorname{ch}\beta a\Big]=-4i\frac k\beta,
\end{gathered}
$$

$$
Se^{ika}=\frac{-2i\frac k\beta}{\big(1-\frac{k^2}{\beta^2}\big)\operatorname{sh}\beta a-2i\frac k\beta\operatorname{ch}\beta a} .
$$

这与上一页的结果一致。

**透射系数**

$$
\begin{aligned}
T=|S|^2&=\frac{-2i\frac k\beta}{\big(1-\frac{k^2}{\beta^2}\big)\operatorname{sh}\beta a-2i\frac k\beta\operatorname{ch}\beta a}\cdot
\frac{2i\frac k\beta}{\big(1-\frac{k^2}{\beta^2}\big)\operatorname{sh}\beta a+2i\frac k\beta\operatorname{ch}\beta a}\\
&=\frac{4k^2/\beta^2}{\big(1-\frac{k^2}{\beta^2}\big)^2\operatorname{sh}^2\beta a+4\frac{k^2}{\beta^2}\operatorname{ch}^2\beta a}\\
&=\frac{4k^2\beta^2}{(k^2-\beta^2)^2\operatorname{sh}^2\beta a+4k^2\beta^2\operatorname{ch}^2\beta a}
\\
&=\frac{4k^2\beta^2}{(k^2-\beta^2)^2\operatorname{sh}^2\beta a+4k^2\beta^2(\operatorname{sh}^2\beta a+1)}
=\frac{4k^2\beta^2}{(k^2+\beta^2)^2\operatorname{sh}^2\beta a+4k^2\beta^2}\\
&=\frac{1}{1+\frac{(k^2+\beta^2)^2}{4k^2\beta^2}\operatorname{sh}^2\beta a}\qquad\Big(k=\frac{\sqrt{2mE}}{\hbar},\ \beta=\frac{\sqrt{2m(V_0-E)}}{\hbar}\Big)\\
&=\Bigg(1+\frac{(2mV_0/\hbar^2)^2}{4\frac{2mE}{\hbar^2}\frac{2m(V_0-E)}{\hbar^2}}\operatorname{sh}^2\beta a\Bigg)^{-1}
=\Bigg[1+\frac{\operatorname{sh}^2\beta a}{4\frac{E}{V_0}\big(1-\frac{E}{V_0}\big)}\Bigg]^{-1} .
\end{aligned}
$$

最后一行的结果与上一页相同。

反射系数：

$$
R=\frac{1-i\frac k\beta}{1+i\frac k\beta}\big(Se^{ika+\beta a}-1\big),
$$

$$
\begin{aligned}
{}|R|^2&=\big(Se^{ika}e^{\beta a}-1\big)\big(S^*e^{-ika}e^{\beta a}-1\big)
=|S|^2e^{2\beta a}-e^{\beta a}\big(Se^{ika}+S^*e^{-ika}\big)+1\\
&=\frac{4k^2\beta^2e^{2\beta a}}{(k^2+\beta^2)^2\operatorname{sh}^2\beta a+4k^2\beta^2}\\
&\quad-e^{\beta a}\Big[\frac{2ik\beta}{(\beta^2-k^2)\operatorname{sh}\beta a+2ik\beta\operatorname{ch}\beta a}+\frac{-2ik\beta}{(\beta^2-k^2)\operatorname{sh}\beta a-2ik\beta\operatorname{ch}\beta a}\Big]+1\\
&=\frac{4k^2\beta^2e^{2\beta a}}{(k^2+\beta^2)^2\operatorname{sh}^2\beta a+4k^2\beta^2}
-e^{\beta a}\frac{1}{(k^2+\beta^2)^2\operatorname{sh}^2\beta a+4k^2\beta^2}\\
&\qquad\cdot\Big(2ik\beta\big((\beta^2-k^2)\operatorname{sh}\beta a-2ik\beta\operatorname{ch}\beta a\big)-2ik\beta\big((\beta^2-k^2)\operatorname{sh}\beta a+2ik\beta\operatorname{ch}\beta a\big)\Big)+1\\
&=\frac{4k^2\beta^2e^{2\beta a}}{(k^2+\beta^2)^2\operatorname{sh}^2\beta a+4k^2\beta^2}-e^{\beta a}\frac{8k^2\beta^2\operatorname{ch}\beta a}{(k^2+\beta^2)^2\operatorname{sh}^2\beta a+4k^2\beta^2}+1\\
&=\frac{4k^2\beta^2e^{2\beta a}-4k^2\beta^2e^{\beta a}(e^{\beta a}+e^{-\beta a})+4k^2\beta^2+(k^2+\beta^2)^2\operatorname{sh}^2\beta a}{(k^2+\beta^2)^2\operatorname{sh}^2\beta a+4k^2\beta^2}\\
&=\frac{(k^2+\beta^2)^2\operatorname{sh}^2\beta a}{(k^2+\beta^2)^2\operatorname{sh}^2\beta a+4k^2\beta^2} .
\end{aligned}
$$

故 $|S|^2+|R|^2=1$。

当 $E>V_0$ 时，$k'=\dfrac{\sqrt{2m(E-V_0)}}{\hbar}$，$\beta\to ik'$，$\operatorname{sh}(ik'a)=i\sin k'a$，$\operatorname{ch}(ik'a)=\cos k'a$，then

$$
T=\frac{4k^2\beta^2}{(k^2+\beta^2)^2\operatorname{sh}^2\beta a+4k^2\beta^2}=\frac{4k^2k'^2}{(k^2-k'^2)^2\sin^2k'a+4k^2k'^2}
=\Big[1+\frac14\Big(\frac{k}{k'}-\frac{k'}{k}\Big)^2\sin^2k'a\Big]^{-1} .
$$

对于方势阱，应将 $V_0\to-V_0$（$V_0>0$），即

$$
k'=\frac{\sqrt{2m(E+V_0)}}{\hbar}\geqslant k=\frac{\sqrt{2mE}}{\hbar} .
$$

![图 13](/posts/quantum-mechanics-note-1/fig_13.png)

此时

$$
T=\Big[1+\frac14\Big(\frac{k}{k'}-\frac{k'}{k}\Big)^2\sin^2k'a\Big]^{-1}
=\Bigg[1+\frac{\sin^2k'a}{4\frac{k^2k'^2}{(k^2-k'^2)^2}}\Bigg]^{-1}
=\Bigg[1+\frac{\sin^2k'a}{4\frac{E}{V_0}\big(1+\frac{E}{V_0}\big)}\Bigg]^{-1} .
$$

when $V_0=0$，$T=1$；$V_0\neq0$，仍有一部分反射，这与经典不同。

![图 14](/posts/quantum-mechanics-note-1/fig_14.png)

当 $E\ll V_0$，$T$ 值很小；仅当入射粒子能量合适，$\sin k'a=0$，此时 $T=1$。

> **【共振透射】**
>
> 此现象称为**共振透射**（resonant transmission）：
> 
> $$k'a=n\pi\quad(n=1,2,\cdots),\qquad\text{或写成}\quad 2a=n\lambda' .$$
>

入射粒子进入势阱后，在两壁发生反射与透射。if 能量合适，$n\lambda'=2a$（阱内波长合适），则经过阱壁各次反射，透射出去的波相位都相同，因而彼此相干叠加。 而当 $k'a=(n+\frac12)\pi$ 时，反射最强。

共振时能量：

$$
\frac{\sqrt{2m(E_n+V_0)}}{\hbar}a=n\pi,\qquad E_n=-V_0+\frac{n^2\pi^2\hbar^2}{2ma^2},
$$

$-V_0$ 为常数；$\frac{n^2\pi^2\hbar^2}{2ma^2}$ 为无限深方势阱能级公式。

![图 15](/posts/quantum-mechanics-note-1/fig_15.png)

## 3.4　一维谐振子

由 Schrödinger 能量本征方程求出谐振子能量本征值和本征函数。

$$
V(x)=\frac12Kx^2,\qquad K\text{：刻画简谐作用力强度};\qquad \omega=\sqrt{K/m}\text{ 为经典谐振子的自然频率}.
$$

能量本征方程（$\big(-\frac{\hbar^2}{2m}\nabla^2+V\big)\psi=\hat H\psi=E\psi$）：

$$
\Big[-\frac{\hbar^2}{2m}\frac{d^2}{dx^2}+\frac12m\omega^2x^2\Big]\psi=E\psi .
$$

理想谐振子势为无限深势阱，只存在束缚态。

引入无量纲参量

$$
\xi=\alpha x,\qquad \alpha=\sqrt{m\omega/\hbar},\qquad \lambda=\frac{E}{\frac12\hbar\omega},
$$

有

$$
\frac{2}{\hbar\omega}E\psi+\frac{d^2\psi}{d\big(\sqrt{\frac{m\omega}{\hbar}}x\big)^2}-\Big(\sqrt{\frac{m\omega}{\hbar}}x\Big)^2\psi=0
\quad\Rightarrow\quad (\lambda-\xi^2)\psi+\frac{d^2\psi}{d\xi^2}=0 .
$$

$\xi$ 有限为微分方程的常点，$\xi=\pm\infty$ 则为方程的非正则奇点。

先讨论 $\xi\to\pm\infty$ 的渐近行为：$\xi\to\pm\infty$ 有

$$
\frac{d^2\psi}{d\xi^2}-\xi^2\psi=0,\qquad\text{then}\quad \psi\sim e^{\pm\xi^2/2} .
$$

而 $\psi\sim e^{\xi^2/2}$ 不满足**束缚态边条件**，弃之。不妨设 $\dfrac{d^2\psi}{d\xi^2}+(\lambda-\xi^2)\psi=0$ 解为

$$
\psi=u(\xi)e^{-\xi^2/2},
$$

then

$$
\frac{d\psi}{d\xi}=\Big(\frac{du}{d\xi}-\xi u(\xi)\Big)e^{-\xi^2/2},\qquad
   \frac{d^2\psi}{d\xi^2}=\Big[\frac{d^2u}{d\xi^2}-u(\xi)-\xi\frac{du}{d\xi}-\xi\Big(\frac{du}{d\xi}-\xi u(\xi)\Big)\Big]e^{-\xi^2/2},
$$

then

> **【Hermite 方程】**
> 
> $$\frac{d^2u}{d\xi^2}-2\xi\frac{du}{d\xi}+(\lambda-1)u=0$$
>

$\xi=0$ 为方程的常点，可在 $\xi=0$ 邻域（$|\xi|<\infty$）用幂级数展开求解。

**\* Hermite 多项式**

Hermite 方程 $u''-2zu'+(\lambda-1)u=0$。级数解法：$|z|<\infty$ 时令 $u(z)=\sum_{k=0}^{\infty}c_kz^k$，then

$$
\begin{aligned}
&\sum_{k=0}^{\infty}k(k-1)c_kz^{k-2}-2\sum_{k=0}^{\infty}kc_kz^k+(\lambda-1)\sum_{k=0}^{\infty}c_kz^k=0\\
\Rightarrow\ &\sum_{k=0}^{\infty}(k+2)(k+1)c_{k+2}z^k-\sum_{k=0}^{\infty}2kc_kz^k+\sum_{k=0}^{\infty}(\lambda-1)c_kz^k\\
=\ &\sum_{k=0}^{\infty}\big[(k+2)(k+1)c_{k+2}-2kc_k+(\lambda-1)c_k\big]z^k=0,
\end{aligned}
$$

then

$$
c_{k+2}=\frac{2k-(\lambda-1)}{(k+2)(k+1)}c_k,\qquad k=0,1,2,\cdots
$$

因此，偶次项系数可用 $c_0$ 表示，奇次项系数可用 $c_1$ 表示。

将 $c_0$、$c_1$ 作为两个任意常数，得到两个线性无关的解

$$
\begin{cases}u_1(z)=c_0+c_2z^2+c_4z^4+\cdots\\ u_2(z)=c_1z+c_3z^3+c_5z^5+\cdots\end{cases}
$$

$z$ 有限时，都收敛（$\because c_k\sim\frac{1}{k!}$）（收敛半径 $R=+\infty$）。

考虑 $z\to\infty$ 的渐近行为：$k\to\infty$，$\dfrac{c_{k+2}}{c_k}\sim\dfrac2k$。

- $k=2m$ 时 $\dfrac{c_{2m+2}}{c_{2m}}\sim\dfrac1m$；$e^{z^2}$ 在 $z=0$ 处 Taylor 展开为 $e^{z^2}=\sum_{m=0}^{\infty}\dfrac{z^{2m}}{m!}$ （比较：相邻项比例相同）。故 $|z|\to\infty$，$u_1(z)\propto e^{z^2}$。

- 同理 $k=2m+1$ 时 $\dfrac{c_{2m+3}}{c_{2m+1}}\sim\dfrac1m$，$ze^{z^2}=\sum_{m=0}^{\infty}\dfrac{z^{2m+1}}{m!}$，故 $|z|\to\infty$，$u_2(z)\propto ze^{z^2}$。

解为 $\psi=u(\xi)e^{-\xi^2/2}$，发现 $u_1$、$u_2$ 代入均在 $\xi=\pm\infty$ 处发散。则要求 $u_1$、$u_2$ 两个无穷级数解**至少有一个中断为多项式**（这样取其中一个解能满足收敛）。

要中断，又有 $c_{k+2}=\dfrac{2k-(\lambda-1)}{(k+1)(k+2)}c_k$，令 $2n=\lambda-1$，则级数会中断：

$$
\begin{cases}n\text{ 偶}\ \to\ u_1\text{ 中断（}u_2\text{ 仍为无穷级数）}\\ n\text{ 奇}\ \to\ u_2\text{ 中断（}u_1\text{ 仍为无穷级数）}\end{cases}
$$

只要 $2n=\lambda-1$，$n=0,1,2,\cdots$，一定有多项式解，中断于 $n$。

一般规定多项式最高次项系数 $c_n=2^n$：

$$
c_n=2^n=\frac{2(n-2)-2n}{n(n-1)}c_{n-2}=-\frac{4\cdot1}{n(n-1)}c_{n-2},
$$

$$
c_{n-2}=\frac{2(n-4)-2n}{(n-2)(n-3)}c_{n-4}=-\frac{4\cdot2}{(n-2)(n-3)}c_{n-4},\qquad\cdots
$$

于是

$$
c_n=2^n,\quad c_{n-2}=-n(n-1)\frac{2^{n-2}}{1!},\quad c_{n-4}=(-1)^2n(n-1)(n-2)(n-3)\frac{2^{n-4}}{2!},\quad\cdots,
$$

$$
c_{n-2k}=(-1)^k\frac{n!}{(n-2k)!\,k!}2^{n-2k},\qquad 0\leqslant k\leqslant\Big[\frac n2\Big] .
$$

> **【Hermite 多项式】**
> 
> $$H_n(z)=\sum_{k=0}^{[n/2]}(-1)^k\frac{n!}{(n-2k)!\,k!}(2z)^{n-2k}$$
> 
> $$=(2z)^n-n(n-1)(2z)^{n-2}+\cdots+(-1)^{[n/2]}\frac{n!}{[\frac n2]!}(2z)^{n-2[n/2]}$$
>
> （末项分母中略去的 $(n-2[\frac n2])!$ 此处为 $0!$ 或 $1!$。）
>

此即最高次项系数为 $n$ 的 Hermite 多项式。

**性质：**$H_n(-z)=(-1)^nH_n(z)$，

$$
\begin{aligned}
H_0(z)&=1, & H_1(z)&=2z, & H_2(z)&=4z^2-2,\\
H_3(z)&=8z^3-12z, & H_4(z)&=16z^4-48z^2+12, & H_5(z)&=32z^5-160z^3+120z,\quad\cdots
\end{aligned}
$$

其中 $H_5$ 由上面的 $c_{n-2k}$ 公式直接验证。

可以证明 Hermite 多项式的**生成函数**（generating function）（类似概率母函数）为

> **【生成函数】**
> 
> $$e^{-s^2+2zs}=\sum_{n=0}^{\infty}\frac{H_n(z)}{n!}s^n,\qquad \frac{\partial^n}{\partial s^n}\Big|_{s=0}e^{-s^2+2xs}=H_n(x) .$$
>

$$
\begin{gathered}
e^{-s^2+2xs}\Big|_{s=0}=1=H_0(x),\qquad
\frac{\partial}{\partial s}\Big|_{s=0}e^{-s^2+2xs}=(-2s+2x)e^{-s^2+2xs}\Big|_{s=0}=2x=H_1(x),\\
\frac{\partial^2}{\partial s^2}\Big|_{s=0}e^{-s^2+2xs}=\big[(-2s+2x)^2+(-2)\big]e^{-s^2+2xs}\Big|_{s=0}=4x^2-2=H_2(x),\qquad\cdots
\end{gathered}
$$

由此可证明 Hermite 多项式的**正交归一性**：

$$
\int_{-\infty}^{+\infty}H_m(x)H_n(x)\,e^{-x^2}dx=\sqrt\pi\,2^n\,n!\,\delta_{mn} .
$$

**递推关系：**

$$
H_{n+1}(x)-2xH_n(x)+2nH_{n-1}(x)=0,\qquad H_n'(x)=2nH_{n-1}(x) .
$$

\* 对于 $\dfrac{d^2}{d\xi^2}\psi+(\lambda-\xi^2)\psi=0$，$\psi=u(\xi)e^{-\xi^2/2}$，$u(\xi)$ 满足 Hermite 方程

$$
\frac{d^2}{d\xi^2}u-2\xi\frac{d}{d\xi}u+(\lambda-1)u=0 .
$$

综上，有（束缚态）解条件为 $\lambda-1=2n$，$n=0,1,2,\cdots$

$$
\lambda=2n+1=\frac{E}{\frac12\hbar\omega},
$$

故对谐振子能量有一定限制：

> **【谐振子的能量本征值】**
> 
> $$E_n=\Big(n+\frac12\Big)\hbar\omega,\qquad n=0,1,2,\cdots$$
>

利用正交性公式

$$
\int_{-\infty}^{+\infty}H_m(\xi)H_n(\xi)e^{-\xi^2}d\xi=\sqrt\pi\,2^n\,n!\,\delta_{mn},
$$

可证明**正交归一**的谐振子能量本征函数（实）为

$$
\psi_n(x)=A_nu(\xi)e^{-\xi^2/2}=A_ne^{-\frac{\alpha^2x^2}{2}}H_n(\alpha x) .
$$

归一化：

$$
\int_{-\infty}^{+\infty}\psi_n^2(x)\,dx=A_n^2\frac1\alpha\int_{-\infty}^{+\infty}H_n^2(\xi)e^{-\xi^2}d\xi=\frac{A_n^2}{\alpha}\sqrt\pi\cdot2^n\cdot n!=1,
$$

then

$$
A_n=\sqrt{\frac{\alpha}{\sqrt\pi\cdot2^n\cdot n!}},\qquad \int_{-\infty}^{+\infty}\psi_m(x)\psi_n(x)\,dx=\delta_{mn} .
$$

有：

$$
\begin{aligned}
\psi_0(x)&=\frac{\sqrt\alpha}{\pi^{1/4}}e^{-\frac{\alpha^2x^2}{2}},\\
\psi_1(x)&=\sqrt{\frac{\alpha}{2\sqrt\pi}}\cdot2\alpha x\cdot e^{-\frac{\alpha^2x^2}{2}}=\frac{\sqrt{2\alpha}}{\pi^{1/4}}\alpha x\,e^{-\frac{\alpha^2x^2}{2}},\\
\psi_2(x)&=\sqrt{\frac{\alpha}{8\sqrt\pi}}\cdot(4\alpha^2x^2-2)e^{-\frac{\alpha^2x^2}{2}}=\frac{1}{\pi^{1/4}}\sqrt{\frac\alpha2}(2\alpha^2x^2-1)e^{-\frac{\alpha^2x^2}{2}},\\
\psi_3(x)&=\sqrt{\frac{\alpha}{48\sqrt\pi}}(8\alpha^3x^3-12\alpha x)e^{-\frac{\alpha^2x^2}{2}}=\frac{1}{\pi^{1/4}}\sqrt{\frac\alpha3}\,\alpha x(2\alpha^2x^2-3)e^{-\frac{\alpha^2x^2}{2}},\\
\psi_4(x)&=\sqrt{\frac{\alpha}{384\sqrt\pi}}(16\alpha^4x^4-48\alpha^2x^2+12)e^{-\frac{\alpha^2x^2}{2}}=\frac{1}{\pi^{1/4}}\sqrt{\frac{\alpha}{24}}(4\alpha^4x^4-12\alpha^2x^2+3)e^{-\frac{\alpha^2x^2}{2}},\\
&\ \ \cdots
\end{aligned}
$$

**基态能量** $E_0=\dfrac{\hbar\omega}{2}$：**零点能**。处于基态的谐振子在空间中的概率分布为

$$
{}|\psi_0(x)|^2=\frac{\alpha}{\sqrt\pi}e^{-\alpha^2x^2},\qquad \alpha=\sqrt{\frac{m\omega}{\hbar}} .
$$

这是一个 Gauss 型分布，在原点（$x=0$）处找到粒子的概率最大。

在 $x=\dfrac1\alpha=\sqrt{\dfrac{\hbar}{m\omega}}$ 处，$V(x)\big|_{x=1/\alpha}=E_0$，则 $1/\alpha$ 为谐振子的**特征长度**。

在经典禁区的概率

$$
\frac{\int_1^{\infty}e^{-\xi^2}d\xi}{\int_0^{\infty}e^{-\xi^2}d\xi}\approx16\%,
$$

这是一种量子效应。

![图 16](/posts/quantum-mechanics-note-1/fig_16.png)

## 习题 2

**1. 矩形势阱**

$$
V(x,y,z)=\begin{cases}0, & 0< x< a,\ 0< y< b,\ 0< z< c\\ \infty, & \text{otherwise}\end{cases}
$$

$V=\infty$：$\psi=0$。$V=0$：

$$
-\frac{\hbar^2}{2m}\nabla^2\psi=E\psi,\qquad \nabla^2\psi=-\frac{2mE}{\hbar^2}\psi=-k^2\psi,
$$

$\psi\sim e^{\pm i\vec k\cdot\vec r}$，故

$$
\psi=A\cos(\vec k\cdot\vec r)+B\sin(\vec k\cdot\vec r),\qquad \psi=B\sin(\vec k\cdot\vec r),\quad(x,y,z)\in\partial D .
$$

$$
\begin{cases}k_x=\dfrac{m\pi}{a}\\[4pt] k_y=\dfrac{n\pi}{b}\\[4pt] k_z=\dfrac{i\pi}{c}\end{cases}\quad m,n,i=1,2,\cdots;\qquad k_x^2+k_y^2+k_z^2=k^2=\frac{2mE}{\hbar^2} .
$$

$a=b=c$：

$$
k_x=\frac{m\pi}{a},\quad k_y=\frac{n\pi}{a},\quad k_z=\frac{i\pi}{a},\qquad \sum k_i^2=\frac{\pi^2}{a^2}(m^2+n^2+i^2)=\frac{2mE}{\hbar^2} .
$$

简并度：

$$
E_{n_1n_2n_3}=\frac{\pi^2\hbar^2}{2ma^2}(n_1^2+n_2^2+n_3^2) .
$$

**2.2**

$$
E_n=\frac{n^2\pi^2\hbar^2}{2ma^2},\qquad k_n=\frac{\sqrt{2mE_n}}{\hbar}=\frac{n\pi}{a},
$$

$$
\psi_n=A\sin\frac{n\pi}{a}x,\qquad \int_0^a\psi_n^2dx=\frac{A^2a}{n\pi}\int_0^{n\pi}\sin^2\theta\,d\theta=\frac{A^2a}{2},\qquad A=\sqrt{\frac2a},
$$

$$
\begin{aligned}
\bar x&=\int_0^a\psi_n^2x\,dx=\int_0^ax\frac2a\sin^2\frac{n\pi}{a}x\,dx=\frac2a\Big(\int_0^a\frac12x\,dx-\int_0^a\frac12x\cos\frac{2n\pi}{a}x\,dx\Big)\\
&=\frac a2-\Big(x\frac{a}{2n\pi}\sin\frac{2n\pi}{a}x\Big|_0^a-\int_0^a\frac{a}{2n\pi}\sin\frac{2n\pi}{a}x\,dx\Big)=\frac a2 .
\end{aligned}
$$

$$
\begin{aligned}
\overline{(x-\bar x)^2}&=\int_0^a\Big(x-\frac a2\Big)^2\frac2a\sin^2\frac{n\pi x}{a}\,dx
\\
&=\int_0^ax^2\frac2a\sin^2\frac{n\pi x}{a}dx-\int_0^a\frac2a\cdot ax\cdot\sin^2\frac{n\pi x}{a}dx+\frac{a^2}{4}\int_0^a\psi^2(x)\,dx\\
&=\frac2a\int_0^a\Big(\frac12-\frac12\cos\frac{2n\pi}{a}x\Big)x^2dx-\frac{a^2}{2}+\frac{a^2}{4}
\end{aligned}
$$

$$
\begin{aligned}
&=\frac1a\Big(\int_0^ax^2dx-\int_0^ax^2\cos\frac{2n\pi}{a}x\,dx\Big)-\frac{a^2}{4}
=\frac1a\Big(\frac13a^3-\int_0^ax^2\,d\Big(\frac{a}{2n\pi}\sin\frac{2n\pi x}{a}\Big)\Big)-\frac{a^2}{4}\\
&=\frac1a\Big[\frac13a^3-\Big(x^2\frac{a}{2n\pi}\sin\frac{2n\pi x}{a}\Big|_0^a+\int_0^a2x\frac{a}{2n\pi}\,d\Big(\frac{a}{2n\pi}\cos\frac{2n\pi x}{a}\Big)\Big)\Big]-\frac{a^2}{4}\\
&=\frac1a\Big[\frac13a^3-2x\Big(\frac{a}{2n\pi}\Big)^2\cos\frac{2n\pi x}{a}\Big|_0^a+\int_0^a2\Big(\frac{a}{2n\pi}\Big)^2\cos\frac{2n\pi x}{a}\,dx\Big]-\frac{a^2}{4}\\
&=\frac1{12}a^2-\frac1a\cdot2a\cdot\Big(\frac{a}{2n\pi}\Big)^2
=\frac{a^2}{12}-\frac{a^2}{2n^2\pi^2}=\frac{a^2}{12}\Big(1-\frac{6}{n^2\pi^2}\Big) .
\end{aligned}
$$

## 3.6　$\delta$ 势垒的穿透

$$
V(x)=\gamma\delta(x)\qquad(\gamma>0)
$$

![图 17](/posts/quantum-mechanics-note-1/fig_17.png)

$$
\frac{d^2\psi}{dx^2}+\frac{2m}{\hbar^2}\big(E-\gamma\delta(x)\big)\psi=0 .
$$

得到 $\psi'$ 在 $x=0$ 的跃变条件（两侧从 $0^-$ 到 $0^+$ 积分）：

$$
\lim_{\varepsilon\to0^+}\int_{-\varepsilon}^{+\varepsilon}\Big(\frac{d^2\psi}{dx^2}+\frac{2m}{\hbar^2}\big(E-\gamma\delta(x)\big)\psi\Big)dx=0\quad\Rightarrow\quad
   \psi'(0^+)-\psi'(0^-)=\frac{2m\gamma\psi(0)}{\hbar^2} .
$$

上式即 $\delta$ 势垒处的跃变条件。

$x\neq0$ 时，左侧入射：

$$
\psi(x)=\begin{cases}e^{ikx}+Re^{-ikx}, & x<0\\ Se^{ikx}, & x>0\end{cases}
$$

$$
x=0:\quad 1+R=S\ \ \text{（}\Leftarrow\psi\text{ 连续）},\qquad \psi'(0^+)-\psi'(0^-)=\frac{2m\gamma\psi(0)}{\hbar^2}\ \ \text{（}\Leftarrow\psi'\text{ 有已知跃变）},
$$

$$
ikS-ik(1-R)=\frac{2m\gamma S}{\hbar^2}\quad\Rightarrow\quad S=\frac{\hbar^2k}{\hbar^2k+im\gamma},\qquad R=-\frac{im\gamma}{\hbar^2k+im\gamma},
$$

$$
{}|S|^2=\frac{1}{1+\frac{m^2\gamma^2}{\hbar^4k^2}}=\frac{1}{1+(m\gamma^2/2\hbar^2E)},\qquad
{}   |R|^2=\frac{1}{1+\frac{\hbar^4k^2}{m^2\gamma^2}}=\frac{m\gamma^2/2\hbar^2E}{1+(m\gamma^2/2\hbar^2E)} .
$$

上述势中 $\gamma$ 都以 $\gamma^2$ 出现，则从 $|S|^2$、$|R|^2$ 无从区分势垒与势阱。

- 势垒：只存在散射态；

- 势阱：存在散射态和偶宇称态的束缚态。

$\delta$ 势垒特征长度 $L=\dfrac{\hbar^2}{m\gamma}$，$\bar\lambda=\lambda/2\pi=1/k$ $\Rightarrow$

$$
{}|S|^2=\frac{1}{1+(\bar\lambda/L)^2},\qquad |R|^2=\frac{(\bar\lambda/L)^2}{1+(\bar\lambda/L)^2} .
$$

入射粒子能量很高 $\Rightarrow$ $\bar\lambda\ll L$ $\Rightarrow$ $|S|^2\approx1$：高能粒子几乎完全穿过 $\delta$ 势垒。

## 3.7　周期性势场的能带结构

### 3.7.1　有限平移不变性，弗洛盖–布洛赫定理

周期性势场 $U(x+a)=U(x)$（$a$：（最小正）周期），

$$
\hat H=\frac{1}{2m}\hat p^2+U(x),
$$

在有限平移量下 $x\to x+a$ 保持不变。

> **【Floquet 定理】**
>
> 周期性势场中波函数 $\psi(x)$ 满足
> 
> $$\psi(x+a)=e^{iKa}\psi(x)\qquad\text{（准周期函数；}e^{iKa}\text{：位相因子）}$$
>

$K$ 为常数，以 $\frac{2\pi}{a}$ 为周期（$K$ 变化 $\frac{2\pi}{a}$ 无影响）。$K\in\big(-\frac\pi a,\frac\pi a\big)$ 称为**第一布里渊区**（first Brillouin zone）。

$|\psi(x+a)|^2=|\psi(x)|^2$ $\Rightarrow$ 概率密度也存在周期性 $\Rightarrow$ $\psi(x)$ 可能相差相因子。

> **【Bloch 定理】**
>
> 周期性势场中波函数可以写为
> 
> $$\psi(x)=e^{iKx}\Phi_K(x),\qquad \Phi_K(x+a)=\Phi_K(x),$$
>
> $\Phi_K(x)$ 为严格周期函数。这称为 **Bloch 波**（Bloch wave），$K$ 称为 Bloch 数。
>

$\Phi_K(x)e^{iKx}$（$\Phi_K$：周期性振幅；$e^{iKx}$：平面波）可视为平面波幅度调制的结果。

Bloch 波数无绝对意义：$K$ 与 $K+\frac{2n\pi}{a}$ 意义相同（与 de Broglie 波很不同）。

### 3.7.2　Kronig–Penney Model：能带的形成

周期性方势阱–垒，$0< E< U_0$：

![图 18](/posts/quantum-mechanics-note-1/fig_18.png)

$$
k=\frac{\sqrt{2mE}}{\hbar},\qquad \alpha=\frac{\sqrt{2m(U_0-E)}}{\hbar};
$$

$$
\text{阱中：}\ \psi''+k^2\psi=0;\qquad \text{垒里：}\ \psi''-\alpha^2\psi=0 .
$$

then

$$
\psi(x)=\begin{cases}Ae^{ikx}+Be^{-ikx}, & 0< x< b\\ Ce^{\alpha x}+De^{-\alpha x}, & b< x< a\end{cases}
$$

由 Floquet Thm，在 $a< x<2a$ 时

$$
\psi(x)=e^{iKa}\psi(x-a)=\begin{cases}e^{iKa}\big(Ae^{ik(x-a)}+Be^{-ik(x-a)}\big), & a< x< b+a\\ e^{iKa}\big(Ce^{\alpha(x-a)}+De^{-\alpha(x-a)}\big), & b+a< x<2a\end{cases}
$$

then $x=a$ 处和 $x=b$ 处 $\psi$、$\psi'$ 连续：

$$
\Rightarrow\quad\begin{cases}
Ae^{ikb}+Be^{-ikb}=Ce^{\alpha b}+De^{-\alpha b}\\
ik\big(Ae^{ikb}-Be^{-ikb}\big)=\alpha\big(Ce^{\alpha b}-De^{-\alpha b}\big)\\
e^{iKa}(A+B)=Ce^{\alpha a}+De^{-\alpha a}\\
ike^{iKa}(A-B)=\alpha\big(Ce^{\alpha a}-De^{-\alpha a}\big)
\end{cases}
$$

发现是线性齐次方程组，有非零解，then

$$
\begin{vmatrix}
e^{ikb} & e^{-ikb} & -e^{\alpha b} & -e^{-\alpha b}\\
ike^{ikb} & -ike^{-ikb} & -\alpha e^{\alpha b} & \alpha e^{-\alpha b}\\
e^{iKa} & e^{iKa} & -e^{\alpha a} & -e^{-\alpha a}\\
ike^{iKa} & -ike^{iKa} & -\alpha e^{\alpha a} & \alpha e^{-\alpha a}
\end{vmatrix}=0 ,
$$

得

> **【Kronig–Penney 条件】**
> 
> $$\cos Ka=\cos kb\,\operatorname{ch}\alpha c-\frac{k^2-\alpha^2}{2k\alpha}\sin kb\,\operatorname{sh}\alpha c\qquad(c=a-b)$$
>

由 $|\cos Ka|\leqslant1$，then

$$
-1\leqslant\cos kb\,\operatorname{ch}\alpha c-\frac{k^2-\alpha^2}{2k\alpha}\sin kb\,\operatorname{sh}\alpha c\leqslant1 .
$$

$k,\alpha$ 由 $E$ 决定，$a,b,c$ 为已知参数，可解出 $E$ 的允许范围。

考虑极限，令势垒趋近 $\delta$ 势垒，称为 **Dirac 梳子**（Dirac comb）：

![图 19](/posts/quantum-mechanics-note-1/fig_19.png)

即 $b\to a^-$（$c\to0^+$），$U_0\to\infty$，$cU_0\to A$（有限值，$\delta$ 势强度）。引入无量纲量

$$
\Lambda\equiv\frac{mAa}{\hbar^2},\qquad \xi\equiv ka=\frac{\sqrt{2mEa^2}}{\hbar}>0,
$$

then $-1\leqslant f(\xi)\leqslant1$，

$$
\begin{aligned}
f(\xi)&=\cos kb\,\operatorname{ch}\alpha c-\frac{k^2-\alpha^2}{2k\alpha}\sin kb\,\operatorname{sh}\alpha c\\
&\xrightarrow[\ U_0\to\infty\ ]{c\to0,\ b\to a}\ \cos ka-\frac{\frac{2m}{\hbar^2}(2E-U_0)}{2\cdot\frac{2m}{\hbar^2}\sqrt{E(U_0-E)}}\sin ka\,\operatorname{sh}\frac{\sqrt{2m(U_0-E)}}{\hbar}c
\qquad\Big(\alpha=\frac{\sqrt{2m(U_0-E)}}{\hbar}\Big)\\
&=\cos\xi+\frac{(\alpha^2-k^2)c}{2k}\sin\xi=\cos\xi+\frac{\frac{2mc(U_0-2E)a}{\hbar^2}}{2(ka)}\sin\xi
=\cos\xi+\frac{\Lambda}{\xi}\sin\xi .
\end{aligned}
$$

（$\frac{2mc(U_0-2E)a}{\hbar^2}\big/2\to\Lambda$，$ka\to\xi$。）

> **【Dirac 梳子的允许能量】**
> 
> $$-1\leqslant f(\xi)=\cos\xi+\frac{\Lambda}{\xi}\sin\xi\leqslant1,\qquad E=\frac{\hbar^2\xi^2}{2ma^2}$$
>

then $E$ 的允许值间断出现。

![图 20](/posts/quantum-mechanics-note-1/fig_20.png)

![图 21](/posts/quantum-mechanics-note-1/fig_21.png)

在 $E$ 的允带内

$$
\cos Ka=f(ka)=\cos ka+\frac{\Lambda}{ka}\sin ka\qquad\Big(ka=\frac{\sqrt{2mEa^2}}{\hbar}\Big),
$$

可求出 $K$。$E=f(K)$ 称为**色散关系**（dispersion relation）。

- if 延展到整个实轴，then 能带内的能量是连续变化的；

- if 仅延展 $N$ 个周期，then 能带内能级准连续，一条能带能级总数为 $N$。

$\Rightarrow$ 固体物理中作用很大。

---

## Part 3. 力学量的算符表示、角动量算符

快要学🤮了，快要学秃了🤯，救救孩子～

马上就要交论文了，在不开工就要被退学了🥶（为🐦🐦找借口🤨）

同时欢迎看官们点赞👍激励一下这个即将退学的的华清退学生😣

## Chapter 4　力学量用算符表示

### 4.1　算符及其运算

**算符**（operator）：作用于**波函数**，使其变成另一个函数的计算。

基本的力学量算符：$\hat{\vec r}=\vec r$，$\hat x=x$，$\hat y=y$，$\hat z=z$。动量算符 $\hat{\vec p}=-i\hbar\nabla$：

$$
\hat p_x=-i\hbar\frac{\partial}{\partial x},\qquad \hat p_y=-i\hbar\frac{\partial}{\partial y},\qquad \hat p_z=-i\hbar\frac{\partial}{\partial z} .
$$

if 经典力学量 $F=f(\vec r,\vec p)$，then 其对应算符为

$$
\hat F=f(\hat{\vec r},\hat{\vec p})=f(\vec r,-i\hbar\nabla) .
$$

**Note**：

- 这里定义的算符，是在“坐标表象”中的算符。

- 量子力学中也有没有经典定义的物理量，如宇称、自旋，需分析引进其算符。

**(a) 线性算符**

$$
\hat A(c_1\psi_1+c_2\psi_2)=c_1(\hat A\psi_1)+c_2(\hat A\psi_2),
$$

如 $\hat{\vec r}$、$\hat{\vec p}$。刻画可观测量的算符都是线性算符（与态叠加原理相关）。例外：时间反演算符、取复共轭算符。

e.g. 单位算符 $I\psi=\psi$。

e.g. 算符相等 $\hat A=\hat B\Leftrightarrow\forall\psi,\ \hat A\psi=\hat B\psi$。

**(b) 算符求和** $\Rightarrow$ 交换律、结合律（类似矩阵）。

**(c) 算符之积** $\Rightarrow$ 结合、分配律。

**(d) 逆算符** $\Rightarrow$ $\hat O\hat O^{-1}=\hat O^{-1}\hat O=I$。

**(e) 算符函数** $\Rightarrow$ 多项式 or 收敛幂级数。

**(f) 厄米共轭** $\hat A^\dagger$。定义

$$
\int\psi^*(\hat F\phi)\,d\tau=\int(\hat F^\dagger\psi)^*\phi\,d\tau\qquad(\forall\psi,\phi),
$$

$$
(\hat F\hat G)^\dagger=\hat G^\dagger\hat F^\dagger,\qquad \hat A^\dagger=\tilde{\hat A}^*\quad(\sim\text{ 代表转置}).
$$

if $\hat F^\dagger=\hat F$，then $\hat F$ 为自厄米共轭算符，简称**厄米算符**（Hermitian operator）。

**量子力学的基本对易式**

$$
\begin{aligned}
x\hat p_x\psi&=-i\hbar x\frac{\partial}{\partial x}\psi &&\text{（$\hat p_x$ 先作用于 $\psi$，$x$ 再作用）}\\
\text{但}\quad \hat p_xx\psi&=-i\hbar\frac{\partial}{\partial x}(x\psi)=-i\hbar\psi-i\hbar x\frac{\partial}{\partial x}\psi &&\text{（$x$ 先作用于 $\psi$，$\hat p_x$ 再作用）}
\end{aligned}
$$

then $(x\hat p_x-\hat p_xx)\psi=i\hbar\psi$。由于此处 $\psi$ 可以任取，则对算符有

$$
x\hat p_x-\hat p_xx=i\hbar .
$$

还可证明 $y\hat p_y-\hat p_yy=i\hbar$，$z\hat p_z-\hat p_zz=i\hbar$。

> **【Summary：基本对易关系】**
> 
> $$x_\alpha\hat p_\beta-\hat p_\beta x_\alpha=i\hbar\delta_{\alpha\beta}$$
>
> 此即量子力学中最基本的对易关系。
>

定义**对易式**（commutator） $[\hat A,\hat B]=\hat A\hat B-\hat B\hat A$，上式可改写为 $[x_\alpha,\hat p_\beta]=i\hbar\delta_{\alpha\beta}$。

$$
\begin{aligned}
&[\hat A,\hat B]=-[\hat B,\hat A]\qquad\text{（叉乘）},\qquad [\hat A,\hat B+\hat C]=[\hat A,\hat B]+[\hat A,\hat C],\\
&[\hat A,\hat B\hat C]=\hat B[\hat A,\hat C]+[\hat A,\hat B]\hat C,\qquad [\hat A\hat B,\hat C]=\hat A[\hat B,\hat C]+[\hat A,\hat C]\hat B,\\
&[\hat A,[\hat B,\hat C]]+[\hat B,[\hat C,\hat A]]+[\hat C,[\hat A,\hat B]]=0\qquad\text{（Jacobi 恒等式）},\\
&[\hat p_x^2,\psi(x)]=\hat p_x[\hat p_x,\psi(x)] .
\end{aligned}
$$

**角动量对易式**

算符定义 $\hat{\vec l}=\vec r\times\hat{\vec p}$：

$$
\begin{aligned}
\hat l_x&=y\hat p_z-z\hat p_y=-i\hbar\Big(y\frac{\partial}{\partial z}-z\frac{\partial}{\partial y}\Big),\\
\hat l_y&=z\hat p_x-x\hat p_z=-i\hbar\Big(z\frac{\partial}{\partial x}-x\frac{\partial}{\partial z}\Big),\\
\hat l_z&=x\hat p_y-y\hat p_x=-i\hbar\Big(x\frac{\partial}{\partial y}-y\frac{\partial}{\partial x}\Big),
\end{aligned}
$$

then

$$
\begin{aligned}
[\hat l_x,x]&=0, & [\hat l_x,y]&=i\hbar z, & [\hat l_x,z]&=-i\hbar y,\\
[\hat l_y,x]&=-i\hbar z, & [\hat l_y,y]&=0, & [\hat l_y,z]&=i\hbar x,\\
[\hat l_z,x]&=i\hbar y, & [\hat l_z,y]&=-i\hbar x, & [\hat l_z,z]&=0 .
\end{aligned}
$$

可概括成

$$
[\hat l_\alpha,x_\beta]=\varepsilon_{\alpha\beta\gamma}\,i\hbar x_\gamma\qquad\text{（$\gamma$ 视为与 $\alpha$、$\beta$ 都不同）}.
$$

类似可证明

$$
[\hat l_\alpha,\hat p_\beta]=\varepsilon_{\alpha\beta\gamma}\,i\hbar\hat p_\gamma,\qquad [\hat l_\alpha,\hat l_\beta]=\varepsilon_{\alpha\beta\gamma}\,i\hbar\hat l_\gamma,
$$

$$
\begin{aligned}
[\hat l_x,\hat l_x]&=0, & [\hat l_y,\hat l_y]&=0, & [\hat l_z,\hat l_z]&=0,\\
[\hat l_x,\hat l_y]&=i\hbar\hat l_z, & [\hat l_y,\hat l_z]&=i\hbar\hat l_x, & [\hat l_z,\hat l_x]&=i\hbar\hat l_y .
\end{aligned}
$$

三个不为 $0$ 的式子常写成

> **【角动量对易关系】**
> 
> $$\hat{\vec l}\times\hat{\vec l}=i\hbar\hat{\vec l}$$
>

$$
\hat{\vec l}\times\hat{\vec l}=\begin{vmatrix}\vec i&\hat l_x&\hat l_x\\ \vec j&\hat l_y&\hat l_y\\ \vec k&\hat l_z&\hat l_z\end{vmatrix}
=\vec i\,[\hat l_y,\hat l_z]+\vec j\,[\hat l_z,\hat l_x]+\vec k\,[\hat l_x,\hat l_y]=i\hbar\hat{\vec l} .
$$

定义 $\hat{\vec l}^{\,2}=\hat l_x^2+\hat l_y^2+\hat l_z^2$，then

$$
[\hat{\vec l}^{\,2},\hat l_\alpha]=0,\qquad\alpha=x,y,z .
$$

$$
\begin{aligned}
[\hat{\vec l}^{\,2},\hat l_x]&=[\hat l_x^2,\hat l_x]+[\hat l_y^2,\hat l_x]+[\hat l_z^2,\hat l_x]\\
&=\hat l_x[\hat l_x,\hat l_x]+[\hat l_x,\hat l_x]\hat l_x+\hat l_y[\hat l_y,\hat l_x]+[\hat l_y,\hat l_x]\hat l_y+\hat l_z[\hat l_z,\hat l_x]+[\hat l_z,\hat l_x]\hat l_z\\
&=i\hbar\big(-\hat l_y\hat l_z-\hat l_z\hat l_y+\hat l_z\hat l_y+\hat l_y\hat l_z\big)=0 .\qquad\#
\end{aligned}
$$

**球坐标系中**，利用坐标变换关系

$$
\begin{cases}x=r\sin\theta\cos\varphi\\ y=r\sin\theta\sin\varphi\\ z=r\cos\theta\end{cases}\qquad
   \begin{cases}r=\sqrt{x^2+y^2+z^2}\\ \theta=\arctan\dfrac{\sqrt{x^2+y^2}}{z}\\ \varphi=\arctan\Big(\dfrac yx\Big)\end{cases}
$$

![图 22](/posts/quantum-mechanics-note-1/fig_22.png)

then

$$
\begin{aligned}
\hat l_x&=-i\hbar\Big(y\frac{\partial}{\partial z}-z\frac{\partial}{\partial y}\Big)
=-i\hbar\Big(y\Big(\frac{\partial\theta}{\partial z}\frac{\partial}{\partial\theta}+\frac{\partial r}{\partial z}\frac{\partial}{\partial r}\Big)-z\Big(\frac{\partial\theta}{\partial y}\frac{\partial}{\partial\theta}+\frac{\partial r}{\partial y}\frac{\partial}{\partial r}+\frac{\partial\varphi}{\partial y}\frac{\partial}{\partial\varphi}\Big)\Big)\\
&=-i\hbar\Big[y\Big(\underbrace{\frac{1}{1+\frac{x^2+y^2}{z^2}}\cdot\Big(-\frac{\sqrt{x^2+y^2}}{z^2}\Big)}_{-\sin\theta/r}\frac{\partial}{\partial\theta}+\underbrace{\frac{z}{\sqrt{x^2+y^2+z^2}}}_{\cos\theta}\frac{\partial}{\partial r}\Big)\\
&\qquad-z\Big(\frac{1}{1+\frac{x^2+y^2}{z^2}}\frac1z\frac{y}{\sqrt{x^2+y^2}}\frac{\partial}{\partial\theta}+\underbrace{\frac{y}{\sqrt{x^2+y^2+z^2}}}_{\sin\theta\sin\varphi}\frac{\partial}{\partial r}+\underbrace{\frac{1}{1+(\frac yx)^2}\frac1x}_{\frac{x}{x^2+y^2}}\frac{\partial}{\partial\varphi}\Big)\Big]\\
&=-i\hbar\Big[r\sin\theta\sin\varphi\Big(-\frac1r\sin\theta\frac{\partial}{\partial\theta}+\cos\theta\frac{\partial}{\partial r}\Big)\\
&\qquad-r\cos\theta\Big(\frac1r\sin\varphi\cos\theta\frac{\partial}{\partial\theta}+\sin\theta\sin\varphi\frac{\partial}{\partial r}+\frac1r\frac{\cos\varphi}{\sin\theta}\frac{\partial}{\partial\varphi}\Big)\Big]\\
&=i\hbar\Big(\sin\varphi\frac{\partial}{\partial\theta}+\cot\theta\cos\varphi\frac{\partial}{\partial\varphi}\Big),
\end{aligned}
$$

其中 $\frac{1}{1+\frac{x^2+y^2}{z^2}}\frac1z\frac{y}{\sqrt{x^2+y^2}}=\frac{zy}{z^2+x^2+y^2}\frac{1}{\sqrt{x^2+y^2}}=\frac{r\cos\theta\cdot r\sin\theta\sin\varphi}{r^2\,r\sin\theta}=\frac1r\sin\varphi\cos\theta$； $\frac{x}{x^2+y^2}=\frac{r\sin\theta\cos\varphi}{r^2\sin^2\theta}=\frac1r\frac{\cos\varphi}{\sin\theta}$。

同理

$$
\hat l_y=i\hbar\Big(-\cos\varphi\frac{\partial}{\partial\theta}+\cot\theta\sin\varphi\frac{\partial}{\partial\varphi}\Big),\qquad \hat l_z=-i\hbar\frac{\partial}{\partial\varphi} .
$$

可证明

$$
\begin{aligned}
[\hat{\vec l},r^2]&=r[\hat{\vec l},r]+[\hat{\vec l},r]r=r(\hat{\vec l}r-r\hat{\vec l})+(\hat{\vec l}r-r\hat{\vec l})r=\hat{\vec l}r^2-r^2\hat{\vec l}=0,
\end{aligned}
$$

$$
[\hat{\vec l},\hat{\vec p}^{\,2}]=0,\qquad [\hat{\vec l},\vec r\cdot\hat{\vec p}]=0,\qquad [\hat{\vec l},V(r)]=0 .
$$

**动能算符**

$$
\hat T=\frac{\hat{\vec p}^{\,2}}{2m}=-\frac{\hbar^2}{2m}\Big(\frac{\partial^2}{\partial x^2}+\frac{\partial^2}{\partial y^2}+\frac{\partial^2}{\partial z^2}\Big)=-\frac{\hbar^2}{2m}\ \cdots
$$

$$
\begin{aligned}
\frac{\partial}{\partial x}&=\frac{\partial r}{\partial x}\frac{\partial}{\partial r}+\frac{\partial\theta}{\partial x}\frac{\partial}{\partial\theta}+\frac{\partial\varphi}{\partial x}\frac{\partial}{\partial\varphi}
\\
&=\frac{x}{\sqrt{x^2+y^2+z^2}}\frac{\partial}{\partial r}+\frac{1}{1+\frac{x^2+y^2}{z^2}}\frac1z\frac{x}{\sqrt{x^2+y^2}}\frac{\partial}{\partial\theta}+\frac{1}{1+\frac{y^2}{x^2}}\Big(-\frac{y}{x^2}\Big)\frac{\partial}{\partial\varphi}\\
&=\sin\theta\cos\varphi\frac{\partial}{\partial r}+\frac{r\cos\theta\,r\sin\theta\cos\varphi}{r^2\cdot r\sin\theta}\frac{\partial}{\partial\theta}-\frac{r\sin\theta\sin\varphi}{r^2\sin^2\theta}\frac{\partial}{\partial\varphi}\\
&=\sin\theta\cos\varphi\frac{\partial}{\partial r}+\frac1r\cos\theta\cos\varphi\frac{\partial}{\partial\theta}-\frac1r\frac{\sin\varphi}{\sin\theta}\frac{\partial}{\partial\varphi},\\
\frac{\partial}{\partial y}&=\sin\theta\sin\varphi\frac{\partial}{\partial r}+\frac1r\cos\theta\sin\varphi\frac{\partial}{\partial\theta}+\frac1r\frac{\cos\varphi}{\sin\theta}\frac{\partial}{\partial\varphi},\\
\frac{\partial}{\partial z}&=\cos\theta\frac{\partial}{\partial r}+\frac{1}{1+\frac{x^2+y^2}{z^2}}\Big(-\frac{\sqrt{x^2+y^2}}{z^2}\Big)\frac{\partial}{\partial\theta}=\cos\theta\frac{\partial}{\partial r}-\frac1r\sin\theta\frac{\partial}{\partial\theta} .
\end{aligned}
$$

$$
\nabla^2=\frac{\partial^2}{\partial x^2}+\frac{\partial^2}{\partial y^2}+\frac{\partial^2}{\partial z^2},
$$

$$
\begin{aligned}
\frac{\partial^2}{\partial x^2}
&=\Big(\sin\theta\cos\varphi\,\partial_r+\frac1r\cos\theta\cos\varphi\,\partial_\theta-\frac1r\frac{\sin\varphi}{\sin\theta}\partial_\varphi\Big)\\
&\qquad\cdot\Big(\sin\theta\cos\varphi\,\partial_r+\frac1r\cos\theta\cos\varphi\,\partial_\theta-\frac1r\frac{\sin\varphi}{\sin\theta}\partial_\varphi\Big)\\
&=\sin^2\theta\cos^2\varphi\,\partial_{rr}+\sin\theta\cos\varphi\,\partial_r\Big(\frac1r\cos\theta\cos\varphi\,\partial_\theta\Big)\\
&\quad+\sin\theta\cos\varphi\,\partial_r\Big(-\frac1r\frac{\sin\varphi}{\sin\theta}\partial_\varphi\Big)\\
&\quad+\frac1r\cos\theta\cos\varphi\,\partial_\theta(\sin\theta\cos\varphi\,\partial_r)+\frac1r\cos\theta\cos\varphi\,\partial_\theta\Big(\frac1r\cos\theta\cos\varphi\,\partial_\theta\Big)\\
&\quad+\frac1r\cos\theta\cos\varphi\,\partial_\theta\Big(-\frac1r\frac{\sin\varphi}{\sin\theta}\partial_\varphi\Big)\\
&\quad-\frac1r\frac{\sin\varphi}{\sin\theta}\partial_\varphi(\sin\theta\cos\varphi\,\partial_r)-\frac1r\frac{\sin\varphi}{\sin\theta}\partial_\varphi\Big(\frac1r\cos\theta\cos\varphi\,\partial_\theta\Big)\\
&\quad+\frac1r\frac{\sin\varphi}{\sin\theta}\partial_\varphi\Big(\frac1r\frac{\sin\varphi}{\sin\theta}\partial_\varphi\Big)\\
&=\sin^2\theta\cos^2\varphi\,\partial_{rr}+\Big(-\sin\theta\cos^2\varphi\cos\theta\frac1{r^2}\partial_\theta+\frac1r\sin\theta\cos^2\varphi\cos\theta\,\partial_{r\theta}\Big)\\
&\quad+\sin\varphi\cos\varphi\frac1{r^2}\partial_{r\varphi}+\Big(\frac1r\cos^2\theta\cos^2\varphi\,\partial_r+\frac1r\cos\theta\cos^2\varphi\sin\theta\,\partial_{r\theta}\Big)\\
&\quad+\Big(\frac1{r^2}\cos\theta\cos^2\varphi\sin\theta\,\partial_\theta+\frac1{r^2}\cos^2\theta\cos^2\varphi\,\partial_{\theta\theta}\Big)\\
&\quad+\Big(\frac1r\cos\theta\cos\varphi\,\frac1r\frac{\sin\varphi\cos\theta}{\sin^2\theta}\partial_\varphi-\frac1{r^2}\frac{\cos\theta\cos\varphi\sin\varphi}{\sin\theta}\partial_{\theta\varphi}\Big)\\
&\quad+\Big(\frac1r\sin^2\varphi\,\partial_\varphi\partial_r-\frac1r\sin\varphi\cos\varphi\,\partial_{\varphi r}\Big)\\
&\quad+\Big(\frac1{r^2}\frac{\sin^2\varphi}{\sin\theta}\cos\theta\,\partial_\theta-\frac1{r^2}\frac{\sin\varphi\cos\theta\cos\varphi}{\sin\theta}\partial_{\varphi\theta}\Big)+\Big(\cdots\Big)
\end{aligned}
$$

**正交曲线坐标系中的梯度、散度、旋度**

$p=(x_1,x_2,x_3)$。if $p=f(u_1,u_2,u_3)$ 为参数空间区域 $D$ 到 $\mathbb R^3$ 的一个映射，$x_i=x_i(u_1,u_2,u_3)$，且

- $f\in C^1(D)$，$f$ 为单射；

- $\dfrac{\partial f}{\partial u_1}$、$\dfrac{\partial f}{\partial u_2}$、$\dfrac{\partial f}{\partial u_3}$ 互相正交；

- $\det Jf>0$，

then 通过 $f$ 建立了 $D$ 与 $f(D)$ 间一对一、连续可微的可逆映射。$f(D)\subset\mathbb R^3$ 也为一个区域，其中任一点 $p$ 与 $(u_1,u_2,u_3)\in D$ 可建立一一对应。那么称 $(u_1,u_2,u_3)$ 为点 $p$ 的**曲线坐标**（curvilinear coordinates）。

$p=(x,y,z)$：

$$
(r,\theta,\varphi)\xrightarrow{\ f\ }(x,y,z),\qquad \begin{cases}x=r\sin\theta\cos\varphi\\ y=r\sin\theta\sin\varphi\\ z=r\cos\theta\end{cases}
$$

$$
\begin{gathered}
\frac{\partial f}{\partial r}=(\sin\theta\cos\varphi,\ \sin\theta\sin\varphi,\ \cos\theta),\qquad
   \frac{\partial f}{\partial\theta}=(r\cos\theta\cos\varphi,\ r\cos\theta\sin\varphi,\ -r\sin\theta),\\
   \frac{\partial f}{\partial\varphi}=(-r\sin\theta\sin\varphi,\ r\sin\theta\cos\varphi,\ 0) .
\end{gathered}
$$

$$
\|h_i\|=\Big\|\frac{\partial f}{\partial u_i}\Big\|,\qquad\text{then}\quad \frac{\partial f}{\partial u_i}=h_ie_i .
$$

![图 23](/posts/quantum-mechanics-note-1/fig_23.png)

$e_1,e_2,e_3$ 为正交的单位向量，它们组成随着点变化的规范的正交右手系。

**「梯度」**$\Phi$ 为定义在 $f(D)$ 上的一个数量函数。直角坐标系 $\mathbb R^3$ 中，$\Phi$ 的梯度 $\nabla\Phi$ 为向量

$$
\nabla\Phi=\Big(\frac{\partial\Phi}{\partial x_1},\frac{\partial\Phi}{\partial x_2},\frac{\partial\Phi}{\partial x_3}\Big) .
$$

Q：若采用正交坐标 $(u_1,u_2,u_3)$，如何表示？设 $\nabla\Phi=\sum_{i=1}^3\lambda_ie_i$，$p=f(u_1,u_2,u_3)$，

$$
dp=\sum_{i=1}^3\frac{\partial f}{\partial u_i}du_i=\sum_{i=1}^3h_i\,du_i\,e_i,
$$

then

$$
\nabla\Phi\cdot dp=\sum_{i=1}^3\lambda_ih_i\,du_i\qquad\text{$\Leftarrow$ 方向 $p$ 的方向导数};
$$

另一方面

$$
\nabla\Phi\cdot dp=\sum_{i=1}^3\frac{\partial\Phi}{\partial x_i}dx_i=d\Phi=\sum_{i=1}^3\frac{\partial\Phi}{\partial u_i}du_i\qquad\text{}\Leftarrow\text{ 全微分},
$$

then $\lambda_ih_i=\dfrac{\partial\Phi}{\partial u_i}$，$\lambda_i=\dfrac{1}{h_i}\dfrac{\partial\Phi}{\partial u_i}$，故

> **【正交曲线坐标中的梯度】**
> 
> $$\nabla\Phi=\sum_{i=1}^3\frac{1}{h_i}\frac{\partial\Phi}{\partial u_i}e_i$$
>

**引理：**

$$
\nabla u_i=\frac{e_i}{h_i},\qquad \nabla\times\frac{e_i}{h_i}=0,\qquad
   \nabla\cdot\frac{e_1}{h_2h_3}=\nabla\cdot\frac{e_2}{h_1h_3}=\nabla\cdot\frac{e_3}{h_1h_2}=0 ,
$$

$$
\nabla\cdot\frac{e_1}{h_2h_3}=\nabla\cdot\Big(\frac{e_2}{h_2}\times\frac{e_3}{h_3}\Big)=(\nabla\times a)\cdot b-(\nabla\times b)\cdot a=0 .
$$

**「散度」**$\vec F=F_1e_1+F_2e_2+F_3e_3$ 向量函数：

$$
(u_1,u_2,u_3)\xrightarrow{\ f\ }(x,y,z)\xrightarrow{\ F\ }(F_x,F_y,F_z),\qquad (u_1,u_2,u_3)\longrightarrow(F_1,F_2,F_3)\quad\text{（}f^{-1}\cdot F\cdot f\text{）}.
$$

$$
F_1e_1=F_1h_2h_3\frac{e_1}{h_2h_3}\qquad\text{（}\nabla\cdot(\varphi A)=\nabla\varphi\cdot A+\varphi\nabla\cdot A\text{）},
$$

$$
\begin{aligned}
\nabla\cdot(F_1e_1)&=\nabla\cdot\Big((F_1h_2h_3)\frac{e_1}{h_2h_3}\Big)=\nabla(F_1h_2h_3)\cdot\frac{e_1}{h_2h_3}+F_1h_2h_3\underbrace{\nabla\cdot\Big(\frac{e_1}{h_2h_3}\Big)}_{0}\\
&=\nabla(F_1h_2h_3)\cdot\frac{e_1}{h_2h_3}\\
&=\Big(\frac1{h_1}\frac{\partial}{\partial u_1}(F_1h_2h_3)e_1+\frac1{h_2}\frac{\partial}{\partial u_2}(F_1h_2h_3)e_2+\frac1{h_3}\frac{\partial}{\partial u_3}(F_1h_2h_3)e_3\Big)\cdot\frac{e_1}{h_2h_3}\\
&=\frac{1}{h_1h_2h_3}\frac{\partial(F_1h_2h_3)}{\partial u_1},
\end{aligned}
$$

（用到 $\nabla\Phi=\sum\frac1{h_i}\frac{\partial\Phi}{\partial u_i}e_i$。）then

> **【正交曲线坐标中的散度】**
> 
> $$\nabla\cdot\vec F=\frac{1}{h_1h_2h_3}\Big(\frac{\partial(F_1h_2h_3)}{\partial u_1}+\frac{\partial(h_1F_2h_3)}{\partial u_2}+\frac{\partial(h_1h_2F_3)}{\partial u_3}\Big)$$
>

**「旋度」**$\vec F=F_1e_1+F_2e_2+F_3e_3$，

$$
\nabla\times\vec F=\nabla\times(F_1e_1+F_2e_2+F_3e_3)=\nabla\times(F_1e_1)+\nabla\times(F_2e_2)+\nabla\times(F_3e_3)\qquad\text{（}\nabla\times\frac{e_i}{h_i}=0\text{）},
$$

$$
\begin{aligned}
\nabla\times(F_1e_1)&=\nabla\times\Big(F_1h_1\frac{e_1}{h_1}\Big)=\nabla(F_1h_1)\times\frac{e_1}{h_1}+F_1h_1\Big(\nabla\times\frac{e_1}{h_1}\Big)\\
&=\nabla(F_1h_1)\times\frac{e_1}{h_1}\qquad\text{（}\nabla\times(\varphi A)=\nabla\varphi\times A+\varphi\nabla\times A\text{）}\\
&=\Big(\frac1{h_1}\frac{\partial(F_1h_1)}{\partial u_1}e_1+\frac1{h_2}\frac{\partial(F_1h_1)}{\partial u_2}e_2+\frac1{h_3}\frac{\partial(F_1h_1)}{\partial u_3}e_3\Big)\times\frac{e_1}{h_1}\\
&=\frac{1}{h_1h_2h_3}\Big(\frac{\partial(F_1h_1)}{\partial u_3}(h_2e_2)-\frac{\partial(F_1h_1)}{\partial u_2}(h_3e_3)\Big) .
\end{aligned}
$$

then

> **【正交曲线坐标中的旋度】**
> 
> $$\nabla\times\vec F=\frac{1}{h_1h_2h_3}\begin{vmatrix}h_1e_1&h_2e_2&h_3e_3\\ \dfrac{\partial}{\partial u_1}&\dfrac{\partial}{\partial u_2}&\dfrac{\partial}{\partial u_3}\\ F_1h_1&F_2h_2&F_3h_3\end{vmatrix}$$
>

**「Laplace」**

$$
\begin{aligned}
\nabla^2\Phi&=\nabla\cdot(\nabla\Phi)=\nabla\cdot\Big(\frac1{h_1}\frac{\partial\Phi}{\partial u_1}e_1+\frac1{h_2}\frac{\partial\Phi}{\partial u_2}e_2+\frac1{h_3}\frac{\partial\Phi}{\partial u_3}e_3\Big)\\
&=\frac{1}{h_1h_2h_3}\Bigg(\frac{\partial\big(\frac1{h_1}\frac{\partial\Phi}{\partial u_1}h_2h_3\big)}{\partial u_1}+\frac{\partial\big(h_1\frac1{h_2}\frac{\partial\Phi}{\partial u_2}h_3\big)}{\partial u_2}+\frac{\partial\big(h_1h_2\frac1{h_3}\frac{\partial\Phi}{\partial u_3}\big)}{\partial u_3}\Bigg)
\end{aligned}
$$

> **【正交曲线坐标中的 Laplace 算子】**
> 
> $$\nabla^2\Phi=\frac{1}{h_1h_2h_3}\sum_{i=1}^3\frac{\partial}{\partial u_i}\Big(\frac{h_1h_2h_3}{h_i^2}\frac{\partial\Phi}{\partial u_i}\Big)$$
>

**例 1** 极坐标系下的 Laplace 算子　 $x=r\cos\theta$，$y=r\sin\theta$，

$$
\frac{\partial p}{\partial r}=(\cos\theta,\sin\theta),\qquad \frac{\partial p}{\partial\theta}=r(-\sin\theta,\cos\theta),\qquad \text{有}\ \frac{\partial p}{\partial r}\cdot\frac{\partial p}{\partial\theta}=0,
$$

因此极坐标为**正交曲线坐标**，$h_1=\big\|\frac{\partial p}{\partial r}\big\|=1$，$h_2=\big\|\frac{\partial p}{\partial\theta}\big\|=r$，

$$
\Delta\Phi=\frac{1}{h_1h_2}\Big(\frac{\partial}{\partial r}\Big(\frac{h_2}{h_1}\frac{\partial\Phi}{\partial r}\Big)+\frac{\partial}{\partial\theta}\Big(\frac{h_1}{h_2}\frac{\partial\Phi}{\partial\theta}\Big)\Big)
=\frac1r\Big(\frac{\partial}{\partial r}\Big(r\frac{\partial\Phi}{\partial r}\Big)+\frac{\partial}{\partial\theta}\Big(\frac1r\frac{\partial\Phi}{\partial\theta}\Big)\Big)
=\frac1r\frac{\partial}{\partial r}\Big(r\frac{\partial\Phi}{\partial r}\Big)+\frac1{r^2}\frac{\partial^2\Phi}{\partial\theta^2} .
$$

**例 2** 柱坐标系　 $h_1=1$，$h_2=r$，$h_3=1$：

$$
\nabla\Phi=\frac{\partial\Phi}{\partial r}e_1+\frac1r\frac{\partial\Phi}{\partial\theta}e_2+\frac{\partial\Phi}{\partial z}e_3,\qquad
   \Delta\Phi=\frac1r\frac{\partial}{\partial r}\Big(r\frac{\partial\Phi}{\partial r}\Big)+\frac1{r^2}\frac{\partial^2\Phi}{\partial\theta^2}+\frac{\partial^2\Phi}{\partial z^2} .
$$

**例 3** 球坐标系　 $f:\begin{cases}x=r\sin\theta\cos\varphi\\ y=r\sin\theta\sin\varphi\\ z=r\cos\theta\end{cases}$

$$
\begin{aligned}
h_1&=\Big\|\frac{\partial f}{\partial r}\Big\|=\|(\sin\theta\cos\varphi,\sin\theta\sin\varphi,\cos\theta)\|=1,\\
h_2&=\Big\|\frac{\partial f}{\partial\theta}\Big\|=\|(r\cos\theta\cos\varphi,r\cos\theta\sin\varphi,-r\sin\theta)\|=r,\\
h_3&=\Big\|\frac{\partial f}{\partial\varphi}\Big\|=\|(-r\sin\theta\sin\varphi,r\sin\theta\cos\varphi,0)\|=r\sin\theta,
\end{aligned}
$$

$$
\begin{aligned}
\Delta\Phi&=\frac{1}{h_1h_2h_3}\Big(\frac{\partial}{\partial r}\Big(\frac{h_2h_3}{h_1}\frac{\partial\Phi}{\partial r}\Big)+\frac{\partial}{\partial\theta}\Big(\frac{h_1h_3}{h_2}\frac{\partial\Phi}{\partial\theta}\Big)+\frac{\partial}{\partial\varphi}\Big(\frac{h_1h_2}{h_3}\frac{\partial\Phi}{\partial\varphi}\Big)\Big)\\
&=\frac{1}{r^2\sin\theta}\Big(\sin\theta\frac{\partial}{\partial r}\Big(r^2\frac{\partial\Phi}{\partial r}\Big)+\frac{\partial}{\partial\theta}\Big(\sin\theta\frac{\partial\Phi}{\partial\theta}\Big)+\frac{1}{\sin\theta}\frac{\partial^2\Phi}{\partial\varphi^2}\Big)\\
&=\frac1{r^2}\Big(\frac{\partial}{\partial r}\Big(r^2\frac{\partial\Phi}{\partial r}\Big)+\frac1{\sin\theta}\frac{\partial}{\partial\theta}\Big(\sin\theta\frac{\partial\Phi}{\partial\theta}\Big)+\frac1{\sin^2\theta}\frac{\partial^2\Phi}{\partial\varphi^2}\Big) .
\end{aligned}
$$

于是

$$
\hat T=\frac{\hat{\vec p}^{\,2}}{2m}=-\frac{\hbar^2}{2m}\Big(\frac1{r^2}\frac{\partial}{\partial r}r^2\frac{\partial}{\partial r}+\frac{1}{r^2\sin\theta}\frac{\partial}{\partial\theta}\sin\theta\frac{\partial}{\partial\theta}+\frac{1}{r^2\sin^2\theta}\frac{\partial^2}{\partial\varphi^2}\Big) .
$$

（页边：$\hat l_x=i\hbar\big(\sin\varphi\frac{\partial}{\partial\theta}+\cot\theta\cos\varphi\frac{\partial}{\partial\varphi}\big)$，$\hat l_y=i\hbar\big(-\cos\varphi\frac{\partial}{\partial\theta}+\cot\theta\sin\varphi\frac{\partial}{\partial\varphi}\big)$，$\hat l_z=-i\hbar\frac{\partial}{\partial\varphi}$。）

$$
\begin{aligned}
\hat{\vec l}^{\,2}&=\hat l_x^2+\hat l_y^2+\hat l_z^2\\
&=-\hbar^2\Big(\sin\varphi\frac{\partial}{\partial\theta}+\cot\theta\cos\varphi\frac{\partial}{\partial\varphi}\Big)\Big(\sin\varphi\frac{\partial}{\partial\theta}+\cot\theta\cos\varphi\frac{\partial}{\partial\varphi}\Big)\\
&\quad-\hbar^2\Big(-\cos\varphi\frac{\partial}{\partial\theta}+\cot\theta\sin\varphi\frac{\partial}{\partial\varphi}\Big)\Big(-\cos\varphi\frac{\partial}{\partial\theta}+\cot\theta\sin\varphi\frac{\partial}{\partial\varphi}\Big)-\hbar^2\frac{\partial^2}{\partial\varphi^2}\\
&=-\hbar^2\Big(\sin^2\varphi\frac{\partial^2}{\partial\theta^2}+\Big(-\frac{\sin\varphi}{\sin^2\theta}\cos\varphi\frac{\partial}{\partial\varphi}+\sin\varphi\cot\theta\cos\varphi\frac{\partial^2}{\partial\theta\partial\varphi}\Big)\\
&\qquad+\Big(\cot\theta\cos^2\varphi\frac{\partial}{\partial\theta}+\cot\theta\sin\varphi\cos\varphi\frac{\partial^2}{\partial\theta\partial\varphi}\Big)+\Big(-\cot^2\theta\cos\varphi\sin\varphi\frac{\partial}{\partial\varphi}+\cot^2\theta\cos^2\varphi\frac{\partial^2}{\partial\varphi^2}\Big)\Big)\\
&\quad-\hbar^2\Big(\cos^2\varphi\frac{\partial^2}{\partial\theta^2}+\Big(\frac{\sin\varphi}{\sin^2\theta}\cos\varphi\frac{\partial}{\partial\varphi}-\cot\theta\sin\varphi\cos\varphi\frac{\partial^2}{\partial\theta\partial\varphi}\Big)\\
&\qquad+\Big(\cot\theta\sin^2\varphi\frac{\partial}{\partial\theta}-\cot\theta\sin\varphi\cos\varphi\frac{\partial^2}{\partial\theta\partial\varphi}\Big)+\Big(\cot^2\theta\cos\varphi\sin\varphi\frac{\partial}{\partial\varphi}+\cot^2\theta\sin^2\varphi\frac{\partial^2}{\partial\varphi^2}\Big)\Big)\\
&\quad-\hbar^2\frac{\partial^2}{\partial\varphi^2}\\
&=-\hbar^2\Big(\frac{\partial^2}{\partial\theta^2}+\cot\theta\frac{\partial}{\partial\theta}+\frac{\partial^2}{\partial\varphi^2}+\cot^2\theta\frac{\partial^2}{\partial\varphi^2}\Big)\\
&=-\hbar^2\Big(\frac{1}{\sin\theta}\frac{\partial}{\partial\theta}\sin\theta\frac{\partial}{\partial\theta}+\frac{1}{\sin^2\theta}\frac{\partial^2}{\partial\varphi^2}\Big) .
\end{aligned}
$$

其中合并后即上式。于是

$$
\begin{aligned}
\hat T&=-\frac{\hbar^2}{2m}\Big(\frac1{r^2}\frac{\partial}{\partial r}r^2\frac{\partial}{\partial r}+\frac{1}{r^2\sin\theta}\frac{\partial}{\partial\theta}\sin\theta\frac{\partial}{\partial\theta}+\frac{1}{r^2\sin^2\theta}\frac{\partial^2}{\partial\varphi^2}\Big)
=-\frac{\hbar^2}{2m}\frac1{r^2}\frac{\partial}{\partial r}r^2\frac{\partial}{\partial r}+\frac{\hat{\vec l}^{\,2}}{2mr^2}\\
&=-\frac{\hbar^2}{2m}\frac1{r^2}\Big(2r\frac{\partial}{\partial r}+r^2\frac{\partial^2}{\partial r^2}\Big)+\frac{\hat{\vec l}^{\,2}}{2mr^2} .
\end{aligned}
$$

$$
\hat p_r\psi=-i\hbar\Big(\frac{\partial}{\partial r}+\frac1r\Big)\psi,
$$

$$
\begin{aligned}
\hat p_r^2\psi&=-\hbar^2\Big(\frac{\partial}{\partial r}+\frac1r\Big)\Big(\frac{\partial}{\partial r}+\frac1r\Big)\psi
=-\hbar^2\Big(\frac{\partial^2\psi}{\partial r^2}+\frac{\partial}{\partial r}\Big(\frac1r\psi\Big)+\frac1r\frac{\partial}{\partial r}\psi+\frac1{r^2}\psi\Big)\\
&=-\hbar^2\Big(\frac{\partial^2\psi}{\partial r^2}-\frac1{r^2}\psi+\frac1r\frac{\partial\psi}{\partial r}+\frac1r\frac{\partial}{\partial r}\psi+\frac1{r^2}\psi\Big)
=-\hbar^2\Big(\frac{\partial^2}{\partial r^2}+\frac2r\frac{\partial}{\partial r}\Big)\psi,
\end{aligned}
$$

then

$$
\hat p_r^2=-\hbar^2\Big(\frac{\partial^2}{\partial r^2}+\frac2r\frac{\partial}{\partial r}\Big)=-\hbar^2\Big(\frac1{r^2}\frac{\partial}{\partial r}r^2\frac{\partial}{\partial r}\Big) .
$$

> **【动能算符（球坐标）】**
> 
> $$\hat T=\frac{\hat p_r^2}{2m}+\frac{\hat{\vec l}^{\,2}}{2mr^2},\qquad \hat p_r=-i\hbar\Big(\frac{\partial}{\partial r}+\frac1r\Big)$$
>

**算符的函数**

$$
F(x)=\sum_{n=0}^{\infty}\frac{F^{(n)}(0)}{n!}x^n,\qquad\text{可定义}\quad F(\hat A)=\sum_{n=0}^{\infty}\frac{F^{(n)}(0)}{n!}\hat A^n .
$$

e.g. $F(x)=e^{ax}=\sum_{n=0}^{\infty}\frac{a^n}{n!}x^n$，then $F\big(\frac{d}{dx}\big)=e^{a\frac{d}{dx}}=\sum_{n=0}^{\infty}\frac{a^n}{n!}\frac{d^n}{dx^n}$，then

$$
e^{a\frac{d}{dx}}\psi(x)=\sum_{n=0}^{\infty}\frac{a^n}{n!}\frac{d^n}{dx^n}\psi(x)=\sum_{n=0}^{\infty}\frac{\psi^{(n)}(x)}{n!}a^n=\psi(x+a) .
$$

体系沿 $x$ 方向平移 $a$ 的……算符

**多元算符的函数**可类似定义。令

$$
F^{(n,m)}(x,y)=\frac{\partial^n}{\partial x^n}\frac{\partial^m}{\partial y^m}F(x,y),
$$

由于 $F(x,y)=\sum_{n=0}^{\infty}\sum_{m=0}^{\infty}\dfrac{F^{(n,m)}(0,0)}{n!\,m!}x^ny^m$，可如此定义

$$
F(\hat A,\hat B)=\sum_{n=0}^{\infty}\sum_{m=0}^{\infty}\frac{F^{(n,m)}(0,0)}{n!\,m!}\hat A^n\hat B^m .
$$

定义一个量子体系中任意两个波函数（态）$\psi$ 和 $\varphi$ 的“**标积**（scalar product）”：

$$
(\psi,\varphi)=\int d\tau\,\psi^*\varphi,\qquad d\tau\text{ 是坐标空间体积元}.
$$

可证明

$$
\begin{cases}(\psi,\psi)\geqslant0\\ (\psi,\varphi)^*=(\varphi,\psi)\\ (\psi,c_1\varphi_1+c_2\varphi_2)=c_1(\psi,\varphi_1)+c_2(\psi,\varphi_2)\\ (c_1\psi_1+c_2\psi_2,\varphi)=c_1^*(\psi_1,\varphi)+c_2^*(\psi_2,\varphi)\end{cases}
$$

**转置算符**：$\hat A$ 的转置定义为 $\tilde A$，

$$
\text{定义}\quad \int d\tau\,\psi^*\hat A\varphi=\int d\tau\,\varphi\tilde A\psi^*,\qquad\text{即}\quad (\psi,\hat A\varphi)=(\varphi^*,\tilde A\psi^*),
$$

$\psi,\varphi$ 为任取的两个波函数。

e.g. $\widetilde{\dfrac{\partial}{\partial x}}=-\dfrac{\partial}{\partial x}$。

*证明.*

$$
\begin{aligned}
\Big(\psi,\frac{\partial}{\partial x}\varphi\Big)&=\int_{-\infty}^{+\infty}dx\,\psi^*\frac{\partial}{\partial x}\varphi
=\psi^*\varphi\Big|_{-\infty}^{+\infty}-\int_{-\infty}^{+\infty}dx\,\varphi\frac{\partial}{\partial x}\psi^*\\
&=-\int_{-\infty}^{+\infty}dx\,(\varphi^*)^*\frac{\partial}{\partial x}\psi^*\qquad\text{（利用 $|x|\to\infty$ 时 $\psi\to0$）}\\
&=\Big(\varphi^*,-\frac{\partial}{\partial x}\psi^*\Big),
\end{aligned}
$$

then $\displaystyle\int_{-\infty}^{+\infty}dx\,\psi^*\Big(\widetilde{\frac{\partial}{\partial x}}+\frac{\partial}{\partial x}\Big)\varphi=0$。由于 $\varphi,\psi$ 任取，故 $\widetilde{\dfrac{\partial}{\partial x}}+\dfrac{\partial}{\partial x}=0$。 $\square$

由此可证明，在坐标表象下 $\tilde p_x=-\hat p_x$。可证明 $\widetilde{(\hat A\hat B)}=\tilde B\tilde A$。

**复共轭算符与厄米共轭算符**

**Def**（$\hat A^*$）：$\hat A^*\psi=(\hat A\psi^*)^*$。坐标表象中，把 $\hat A$ 的表达式中所有量换成其复共轭。e.g.

$$
\hat p^*=(-i\hbar\nabla)^*=i\hbar\nabla=-\hat p
$$

（与表象有关，动量表象中 $p^*=p$）。

**Def**（厄米共轭）：

$$
(\psi,\hat A^\dagger\varphi)=(\hat A\psi,\varphi)\qquad\text{（}(\psi,\hat A\varphi)=(\varphi^*,\tilde A\psi^*)\text{）},
$$

$$
(\psi,\hat A^\dagger\varphi)=(\hat A\psi,\varphi)=(\varphi,\hat A\psi)^*=(\varphi^*,\hat A^*\psi^*)=(\psi,\tilde A^*\varphi),
$$

故 $\hat A^\dagger=\tilde A^*$，$(\hat A\hat B\hat C\cdots)^\dagger=\cdots\hat C^\dagger\hat B^\dagger\hat A^\dagger$。

**厄米算符**（自共轭算符）：$(\psi,\hat A\varphi)=(\hat A\psi,\varphi)$，$\hat A^\dagger=\hat A$。

可证明 $\vec r(x,y,z)$、$\vec p(p_x,p_y,p_z)$、$\vec l(l_x,l_y,l_z)$、$V(x)$（实）都为厄米算符。Only when $[\hat A,\hat B]=0$，$\hat A$、$\hat B$ 厄米算符之积才为厄米算符。

> **【Thm】**
>
> 体系任何状态下（任取波函数 $\psi$），其厄米算符的平均值必为实数。

*证明.* $\bar A=(\psi,\hat A\psi)=(\psi,\hat A^\dagger\psi)=(\hat A\psi,\psi)=\bar A^*$。 $\square$

> **【Thm (Inv)】**
>
> 在任何状态下平均值为实的算符必为厄米算符。

$\forall\psi$，$\bar A=\bar A^*$，$(\psi,\hat A\psi)=(\hat A\psi,\psi)$。令 $\psi=\psi_1+c\psi_2$：

$$
\begin{aligned}
&\big(\psi_1+c\psi_2,\hat A(\psi_1+c\psi_2)\big)=\big(\hat A(\psi_1+c\psi_2),\psi_1+c\psi_2\big)\\
\Leftrightarrow\ &(\psi_1,\hat A\psi_1)+c^*(\psi_2,\hat A\psi_1)+c(\psi_1,\hat A\psi_2)+|c|^2(\psi_2,\hat A\psi_2)\\
&=(\hat A\psi_1,\psi_1)+c^*(\hat A\psi_2,\psi_1)+c(\hat A\psi_1,\psi_2)+|c|^2(\hat A\psi_2,\psi_2) .
\end{aligned}
$$

若 $\bar A$ 在任何情况下都为实，then

$$
(\psi_1,\hat A\psi_1)=(\psi_1,\hat A\psi_1)^*=(\hat A\psi_1,\psi_1),\qquad (\psi_2,\hat A\psi_2)=(\hat A\psi_2,\psi_2),
$$

then

$$
c^*(\psi_1,\hat A\psi_2)+c(\psi_1,\hat A\psi_2)=c^*(\hat A\psi_2,\psi_1)+c(\hat A\psi_1,\psi_2),
$$

即

$$
c\big[(\psi_1,\hat A\psi_2)-(\hat A\psi_1,\psi_2)\big]=c^*\big[(\hat A\psi_2,\psi_1)-(\psi_2,\hat A\psi_1)\big].
$$

令 $c=1$，$c=i$，有两个方程

$$
\Rightarrow\ (\psi_1,\hat A\psi_2)=(\hat A\psi_1,\psi_2),\qquad (\hat A\psi_2,\psi_1)=(\psi_2,\hat A\psi_1)\ \Rightarrow\ \hat A=\hat A^\dagger .
$$

实验上的可观测量，要求任何状态下平均值都为实数，因此相应的算符必须是厄米算符。

**Cor**：$\overline{A^2}=(\psi,\hat A^2\psi)=(\hat A\psi,\hat A\psi)\ge0$。

### 厄米算符的本征值与本征函数

涨落：

$$
\overline{\Delta A^2}=\overline{(\hat A-\bar A)^2}=\int\psi^*(\hat A-\bar A)^2\psi\,d\tau .
$$

因为 $\hat A$ 为厄米算符，$\bar A$ 必为实数，因而 $\Delta\hat A=\hat A-\bar A$ 仍为厄米算符，then

$$
\overline{\Delta A^2}=\int\big|(\hat A-\bar A)\psi\big|^2d\tau\ge0 .
$$

If 体系处于一种特殊状态，$\overline{\Delta A^2}=0$，即测量 $A$ 仅有一个可能的结果。If 此特殊态函数为 $\psi$，then

$$
\int\big|(\hat A-\bar A)\psi\big|^2d\tau=0\ \Rightarrow\ (\hat A-\bar A)\psi=0
$$

或 $\hat A\psi=\text{常数}\times\psi$，即

>
> $$\hat A\psi_n=A_n\psi_n\qquad(A_n:\ \text{本征值},\ \psi_n:\ \text{本征态}).$$
>

$\psi_n$ 还需满足一些物理上的要求。$\bar A=(\psi_n,\hat A\psi_n)=A_n(\psi_n,\psi_n)=A_n$（$\psi_n$ 已归一化）。

> **【Thm 1】**
>
> 厄米算符的本征值必为实数。

> **【Thm 2（正交性定理）】**
>
> 厄米算符的属于不同本征值的本征函数彼此正交。

*证明.* 设 $\hat A\psi_m=A_m\psi_m$，$\hat A\psi_n=A_n\psi_n$，$A_m\ne A_n$。取复共轭，$\hat A^*\psi_m^*=A_m^*\psi_m^*=A_m\psi_m^*$，故

$$
(\hat A\psi_m,\psi_n)=A_m(\psi_m,\psi_n),
$$

而左边 $=(\psi_m,\hat A\psi_n)=A_n(\psi_m,\psi_n)$。所以 $(A_m-A_n)(\psi_m,\psi_n)=0$，因 $A_m\ne A_n$，故 $(\psi_m,\psi_n)=0$。 $\square$

**例：角动量 $z$ 分量**

$\hat l_z=-i\hbar\,\partial/\partial\varphi$，本征方程

$$
-i\hbar\frac{\partial}{\partial\varphi}\psi=l_z'\psi\ \Rightarrow\ \frac{\partial\ln\psi}{\partial\varphi}=\frac{i\,l_z'}{\hbar},\qquad \ln\psi=\frac{i\,l_z'}{\hbar}\varphi+C',\qquad \psi=C\,e^{i l_z'\varphi/\hbar},
$$

$C$ 为归一化常数。

边界条件：当 $\varphi\to\varphi+2\pi$ 时，体系回到原来的位置，$\psi(\varphi+2\pi)=\psi(\varphi)$，

$$
\Rightarrow\ e^{i l_z'2\pi/\hbar}=1,\qquad\text{即}\quad l_z'=m\hbar,\quad m=0,\pm1,\pm2,\cdots
$$

即 $l_z'$ 的本征值是量子化的（由边界条件确定）。相应的本征态 $\psi=C\,e^{im\varphi}$。归一化：

$$
\int_0^{2\pi}|\psi|^2d\varphi=|C|^2\,2\pi=1,\qquad C=\frac{1}{\sqrt{2\pi}},
$$

即

$$
\psi_m(\varphi)=\frac{1}{\sqrt{2\pi}}e^{im\varphi},\qquad m=0,\pm1,\pm2,\cdots
$$

易证明正交归一性 $(\psi_m,\psi_n)=\delta_{mn}$。

**例：平面转子：能量本征值与本征态**

考虑绕 $z$ 轴旋转的平面转子，Hamilton 量为

$$
\hat H=\frac{\hat l_z^2}{2I}=-\frac{\hbar^2}{2I}\frac{\partial^2}{\partial\varphi^2}\qquad\text{（Hamilton 算符是特殊的 Hermite 算符）}
$$

能量本征方程

$$
-\frac{\hbar^2}{2I}\frac{\partial^2}{\partial\varphi^2}\psi=E\psi\ \Rightarrow\ \frac{\partial^2\psi}{\partial\varphi^2}=-\frac{2IE}{\hbar^2}\psi .
$$

不难验证 $\psi=C\,e^{\pm i\sqrt{2IE/\hbar^2}\,\varphi}$，

$$
\psi(\varphi+2\pi)=\psi(\varphi)\ \Rightarrow\ \sqrt{\frac{2IE}{\hbar^2}}=\frac{l_z'}{\hbar}=m,\quad m=0,\pm1,\cdots,\qquad E_m=\frac{m^2\hbar^2}{2I},
$$

与上例相同。

$E_m$ 只依赖于 $m^2$，对应于一个能量本征值 $E_m$，有两个本征态，即 $\psi_m=\frac{1}{\sqrt{2\pi}}e^{\pm i|m|\varphi}$ $\Rightarrow$ 能级是二重简并的。

$\hat H\psi=E\psi$ 的解也可以为 $\sin m\varphi$、$\cos m\varphi$。能量本征值问题中有能级简并。如 $E_m$ 有 $\psi\sim e^{im\varphi},e^{-im\varphi}$，则 $\frac12e^{im\varphi}+\frac12e^{-im\varphi}=\cos m\varphi$ 为同一个本征值下的线性叠加，满足 $\hat H\psi=E_m\psi$。

但 $\sin m\varphi$、$\cos m\varphi$ 不是 $\hat l_z$ 的本征态！$\Rightarrow$ 可以用**其他物理量**对能量本征态进行**分类**！

**例：动量 $\hat p_x=-i\hbar\,\partial/\partial x$**

本征方程 $\hat p_x\psi=p_x'\psi$：

$$
\Rightarrow\ -i\hbar\frac{\partial}{\partial x}\psi=p_x'\psi\ \Rightarrow\ \psi=C\,e^{ip_x'x/\hbar}.
$$

若粒子位置不受限，$p_x'$ 可取一切实数值

$$
\Big(\hat p_x^\dagger=\widetilde{(\hat p_x^*)}=\widetilde{\Big(i\hbar\frac{\partial}{\partial x}\Big)}=-i\hbar\frac{\partial}{\partial x}=\hat p_x,\ \text{Hermite 算符}\Big).
$$

$\psi=C\,e^{ip_x'x/\hbar}$ 为平面波，不能归一化。但习惯上取

$$
\psi_{p_x'}(x)=\frac{1}{\sqrt{2\pi\hbar}}e^{ip_x'x/\hbar},\qquad\text{s.t.}\quad \int_{-\infty}^{+\infty}\psi_{p_x'}^*\,\psi_{p_x''}\,dx=\delta(p_x'-p_x'') .
$$

**例：一维自由粒子：能量本征态**

$$
\hat H\psi=E\psi\ \Rightarrow\ -\frac{\hbar^2}{2m}\frac{\partial^2}{\partial x^2}\psi=E\psi\ \Rightarrow\ \psi_E(x)\sim e^{\pm ikx},\qquad k=\sqrt{2mE}/\hbar,
$$

$$
E=\frac{\hbar^2k^2}{2m}=\frac{2\pi^2p_x'^2}{m},
$$

出现了二重简并态。

### 简并与同时本征函数

力学量（e.g. 能量）本征值问题中常出现**本征态简并**（与体系的对称性有关）：

$$
\hat A\psi_{n\alpha}=A_n\psi_{n\alpha},\qquad \alpha=1,2,\cdots,f_n .
$$

$A_n$ 本征值有 $f_n$ 个本征态，$f_n$ 重简并。可证明，可适当线性叠加使其彼此正交。令

$$
\phi_{n\beta}=\sum_{\alpha=1}^{f_n}a_{\beta\alpha}\psi_{n\alpha}\qquad\text{（}a_{\beta\alpha}\text{：系数）},
$$

选取 $a_{\beta\alpha}$ s.t. $(\phi_{n\beta},\phi_{n\beta'})=\delta_{\beta\beta'}$。这提出了 $\frac12f_n(f_n-1)+f_n=\frac12f_n(f_n+1)$ 个条件，而 $a_{\beta\alpha}$ 有 $f_n^2$ 个，故总可找到正交归一的简并态。线性代数中，常用 Gram–Schmidt 正交化。

常见问题中，可以用 $\hat A$ 以外的力学量 $\hat B$ 对本征值进行分类，如 $\hat H$ 和 $\hat p_x$、$\hat l_z$。此时正交性问题**自动解决**（因为对 $\hat A$ 相同本征值、但对 $\hat B$ 本征值不同，而对 $\hat B$ 本征值不同的 $\psi$ 正交）。

这就涉及多个力学量的**共同本征态**（simultaneous eigenstate）。e.g. $\hat H$ 与 $\hat l_z$，$\hat H$ 与 $\hat p_x$，有同时确定的态函数 $\psi$。

### 4.3 同时本征函数

在 $\hat A$ 的一个本征态 $\psi_A$ 下，$A$ 的测量值**无涨落**。

Q：那么在 $\psi_A$ 下测 $\hat B$ 会如何？会无涨落吗？

A：不一定，如 $x$、$p_x$ 有不确定性关系。

**分析**：if 有不同力学量 $A$、$B$。Consider

$$
I(\xi)=\int\big|\xi\hat A\psi+i\hat B\psi\big|^2d\tau\ge0,\qquad \psi:\ \forall\ \text{量子态},\quad \xi:\ \forall\ \text{实参数}.
$$

$\hat A$、$\hat B$ 均为厄米算符（平均值必为实数），

$$
\begin{aligned}
I(\xi)&=(\xi\hat A\psi+i\hat B\psi,\ \xi\hat A\psi+i\hat B\psi)\\
&=\xi^2(\hat A\psi,\hat A\psi)+i\xi(\hat A\psi,\hat B\psi)-i\xi(\hat B\psi,\hat A\psi)+(\hat B\psi,\hat B\psi)\\
&=\xi^2(\psi,\hat A^2\psi)+i\xi\big(\psi,[\hat A,\hat B]\psi\big)+(\psi,\hat B^2\psi)\qquad(\hat A,\hat B\ \text{Hermite}).
\end{aligned}
$$

引入 $\hat C=[\hat A,\hat B]/i$。因为

$$
\hat C^\dagger=\Big(\frac{\hat A\hat B-\hat B\hat A}{i}\Big)^\dagger=\frac{\hat B^\dagger\hat A^\dagger-\hat A^\dagger\hat B^\dagger}{-i}=\frac{\hat B\hat A-\hat A\hat B}{-i}=\frac{\hat A\hat B-\hat B\hat A}{i}=\hat C \qquad(\hat A,\hat B\ \text{Hermite}),
$$

故 $\hat C$ 为 Hermite 算符，then $\bar C$ 为实数。

$$
\begin{aligned}
I(\xi)&=\xi^2\,\overline{A^2}-\xi\,\bar C+\overline{B^2}\\
&=\overline{A^2}\Big(\xi-\frac{\bar C}{2\overline{A^2}}\Big)^2+\Big(\overline{B^2}-\frac{\bar C^2}{4\overline{A^2}}\Big)\ge0 .
\end{aligned}
$$

因为 $\xi$ 任取，令

$$
I(\xi)_{\min}=I\Big(\xi=\frac{\bar C}{2\overline{A^2}}\Big)=\overline{B^2}-\frac{\bar C^2}{4\overline{A^2}}\ge0
$$

（$\hat C$ Hermite，$\bar C$ real，故此 $\xi$ 为实数），即 $\overline{A^2}\cdot\overline{B^2}\ge\frac14\bar C^2$，表示为

$$
\sqrt{\overline{A^2}\cdot\overline{B^2}}\ge\frac12|\bar C|=\frac12\big|\overline{[\hat A,\hat B]}\big|\qquad\text{（}|\cdot|\text{：模）}.
$$

上式对任何 Hermite 算符 $\hat A$、$\hat B$ 均成立。令

$$
\hat A\to\Delta\hat A=\hat A-\bar A,\qquad \hat B\to\Delta\hat B=\hat B-\bar B,
$$

then

$$
\sqrt{\overline{(\Delta A)^2}\cdot\overline{(\Delta B)^2}}\ge\frac12\big|\overline{[\hat A,\hat B]}\big| ,
$$

常简记为

> **【不确定性关系】**
> 
> $$\Delta A\cdot\Delta B\ge\frac12\big|\overline{[\hat A,\hat B]}\big|$$
>

即**不确定性关系**（uncertainty relation）。

$\hat A=x$，$\hat B=\hat p_x$，$[x,p_x]=i\hbar$，then

$$
\Delta x\cdot\Delta p_x\ge\frac12\big|[x,p_x]\big|=\frac{\hbar}{2}=\frac{h}{4\pi}.
$$

故 if $A$、$B$ 不对易，then $\Delta A$、$\Delta B$ 不能同时为零，即 $A$ 与 $B$ 不能同时测定（$\overline{[\hat A,\hat B]}=0$ 的特殊态可能为例外）。

If $[\hat A,\hat B]=0$，then $\exists\,\psi$ s.t. $\Delta A=0$ & $\Delta B=0$ 同时满足，即可找到它们的**共同本征态**。

**例：动量 $\hat{\vec p}(\hat p_x,\hat p_y,\hat p_z)$ 的共同本征态**

$[\hat p_\alpha,\hat p_\beta]=0$，故 $(\hat p_x,\hat p_y,\hat p_z)$ 可以有共同本征态，即平面波

$$
\psi_{\vec p}(\vec r)=\psi_{p_x}(x)\psi_{p_y}(y)\psi_{p_z}(z)=\frac{1}{(2\pi\hbar)^{3/2}}e^{i(p_xx+p_yy+p_zz)/\hbar}=\frac{1}{(2\pi\hbar)^{3/2}}e^{i\vec p\cdot\vec r/\hbar},
$$

相应于本征值 $\vec p(p_x,p_y,p_z)$。

**例：$\vec r(x,y,z)$ 的共同本征态**

因为 $[x_\alpha,x_\beta]=0$，

$$
x\psi=x_0\psi,\qquad (x-x_0)\psi=0\quad\&\quad\int|\psi|^2dx=1\ \Rightarrow\ \psi=\delta(x-x_0).
$$

Then

$$
\psi_{x_0y_0z_0}(\vec r)=\delta(\vec r-\vec r_0)=\delta(x-x_0)\,\delta(y-y_0)\,\delta(z-z_0).
$$

**不确定性原理**：

$$
\Delta A\,\Delta B\ge\frac12\big|\langle \psi|[A,B]|\psi\rangle\big|,
$$

其中

$$
\Delta X=\sqrt{\langle \psi|X^2|\psi\rangle-\langle \psi|X|\psi\rangle^2}=\sqrt{\overline{X^2}-\bar X^2}
$$

为 $X$ 的不确定度（方均根偏差）。

**4.3.2 $(\hat l^2,\hat l_z)$ 的共同本征态，球谐函数**

角动量的三个分量不对易，一般无共同本征态。但由于 $[\hat l^2,\hat l_\alpha]=0$（$\alpha=x,y,z$），故可找出 $\hat l^2$ 与 $\hat l_\alpha$ 的共同本征态。

球坐标：

$$
\hat l^2=-\hbar^2\Big[\frac{1}{\sin\theta}\frac{\partial}{\partial\theta}\sin\theta\frac{\partial}{\partial\theta}+\frac{1}{\sin^2\theta}\frac{\partial^2}{\partial\varphi^2}\Big]=-\frac{\hbar^2}{\sin\theta}\frac{\partial}{\partial\theta}\sin\theta\frac{\partial}{\partial\theta}+\frac{1}{\sin^2\theta}\hat l_z^2 .
$$

由于 $[\hat l^2,\hat l_z]=0$，故 $\hat l^2$ 的本征函数可取 $\hat l_z$ 的本征函数

$$
\psi_m(\varphi)=\frac{1}{\sqrt{2\pi}}e^{im\varphi},\qquad m=0,\pm1,\cdots
$$

此时 $\hat l^2$ 的本征函数已分离变量，即令 $Y(\theta,\varphi)=\Theta(\theta)\psi_m(\varphi)$，代入本征方程

$$
\hat l^2\,Y(\theta,\varphi)=\lambda\hbar^2\,Y(\theta,\varphi),
$$

$\lambda\hbar^2$ 为 $\hat l^2$ 的本征值。Then

$$
\begin{aligned}
&-\frac{\hbar^2}{\sin\theta}\frac{d}{d\theta}\Big(\sin\theta\frac{d}{d\theta}\Theta(\theta)\psi_m(\varphi)\Big)+\frac{1}{\sin^2\theta}\hat l_z^2\,\Theta(\theta)\psi_m(\varphi)=\lambda\hbar^2\,\Theta(\theta)\psi_m(\varphi)\\
\Rightarrow\ &-\frac{\hbar^2}{\sin\theta}\frac{d}{d\theta}\Big(\sin\theta\frac{d}{d\theta}\Theta\Big)\psi_m(\varphi)+\frac{m^2\hbar^2\psi_m(\varphi)}{\sin^2\theta}\Theta(\theta)=\lambda\hbar^2\,\Theta(\theta)\psi_m(\varphi)\\
\Rightarrow\ &\frac{1}{\sin\theta}\frac{d}{d\theta}\Big(\frac{\sin^2\theta}{\sin\theta}\frac{d}{d\theta}\Theta\Big)+\Big(\lambda-\frac{m^2}{\sin^2\theta}\Big)\Theta=0,\qquad 0\le\theta\le\pi .
\end{aligned}
$$

令 $\xi=\cos\theta$（$|\xi|\le1$），then

$$
\frac{d}{d\xi}\Big((1-\xi^2)\frac{d\Theta}{d\xi}\Big)+\Big(\lambda-\frac{m^2}{1-\xi^2}\Big)\Theta=0,
$$

即

$$
(1-\xi^2)\frac{d^2\Theta}{d\xi^2}-2\xi\frac{d\Theta}{d\xi}+\Big(\lambda-\frac{m^2}{1-\xi^2}\Big)\Theta=0 .
$$

此为**连带 Legendre 方程**（associated Legendre equation）（勒让德）。

可证明 when $\lambda=l(l+1)$，$l=0,1,2,\cdots$，方程有多项式解（另一解为无穷级数）。

When $m=0$，上述方程变为 Legendre 方程。采用级数解法求解 Legendre 方程

$$
(1-x^2)y''-2xy'+\lambda y=0 .
$$

令 $y=\sum_{k=0}^\infty c_kx^k$，then

$$
\begin{aligned}
&(1-x^2)\sum_{k=0}^\infty k(k-1)c_kx^{k-2}-2x\sum_{k=0}^\infty kc_kx^{k-1}+\lambda\sum_{k=0}^\infty c_kx^k=0\\
\Rightarrow\ &\sum_{k=0}^\infty(k+1)(k+2)c_{k+2}x^k-\sum_{k=0}^\infty k(k-1)c_kx^k-\sum_{k=0}^\infty2kc_kx^k+\sum_{k=0}^\infty\lambda c_kx^k=0\\
\Rightarrow\ &\sum_{k=0}^\infty\big[(k+1)(k+2)c_{k+2}-\big(k(k-1)+2k-\lambda\big)c_k\big]x^k=0\\
\Rightarrow\ &(k+1)(k+2)c_{k+2}=\big[k(k+1)-\lambda\big]c_k\\
\Rightarrow\ &c_{k+2}=\frac{k(k+1)-\lambda}{(k+1)(k+2)}c_k ,
\end{aligned}
$$

$c_0\to c_2\to c_4\to\cdots$，$c_1\to c_3\to\cdots$，得两个线性独立解

$$
\begin{cases} y_1(x)=c_0+c_2x^2+c_4x^4+\cdots\\ y_2(x)=c_1x+c_3x^3+c_5x^5+\cdots \end{cases}
$$

讨论其在正则奇点（$x=\pm1$）邻域的行为：

$$
k\to\infty:\quad \frac{c_{k+2}}{c_k}\sim\frac{k}{k+2}\sim1-\frac2k .
$$

对于 $k=2m$，$\dfrac{c_{k+2}}{c_k}\sim1-\dfrac1m$，这与

$$
\ln(1-x^2)=\sum_{m=1}^\infty-\frac1m x^{2m}\qquad\Big(\ln(1-x)\sim\sum_{m=1}^\infty-\frac1mx^m\Big)
$$

的 Taylor 展开相邻系数比相同。Then $|x|\to1$，$y_1(x)\to C\ln(1-x^2)\to\infty$。同理 $y_2(x)\to\infty$。这种解**不满足有界条件**，then 要求级数中断 $\Rightarrow$ 有限多项式。

When $\lambda=l(l+1)$，$l=0,1,2,\cdots$ 时，$c_{l+2},c_{l+4},\cdots$ 都为 0，$y_1$、$y_2$ 有一个中断为 $l$ 次多项式：$l$ 奇 $\Rightarrow$ $y_2$ 断；$l$ 偶 $\Rightarrow$ $y_1$ 断。

通常令最高次项 $x^l$ 的系数为

$$
c_l=\frac{(2l)!}{2^l\,(l!)^2},
$$

then

> **【Legendre 多项式】**
> 
> $$P_l(x)=\sum_{k=0}^{[l/2]}\frac{(-1)^k(2l-2k)!}{2^l\,k!\,(l-k)!\,(l-2k)!}\,x^{l-2k}$$
>

Obviously $P_l(-x)=(-1)^lP_l(x)$：$l$ 奇 $\Rightarrow$ $P_l$ 奇函数；$l$ 偶 $\Rightarrow$ $P_l$ 偶函数。

$$
P_0(x)=1,\qquad P_1(x)=x,\qquad P_2(x)=\frac12(3x^2-1),\qquad P_3(x)=\frac52x^3-\frac32x .
$$

$$
P_l(x)=\frac{1}{2^l\,l!}\frac{d^l}{dx^l}(x^2-1)^l\qquad\text{(Rodrigues)}
$$

生成函数

$$
\big[1-2xt+t^2\big]^{-1/2}=\sum_{l=0}^\infty P_l(x)\,t^l .
$$

有 $P_l(x)$ 的正交性公式

$$
\int_{-1}^{+1}P_l(x)P_{l'}(x)\,dx=\frac{2}{2l+1}\delta_{ll'} .
$$

**$P_l$ 的递推关系**

$$
\begin{aligned}
&(l+1)P_{l+1}-(2l+1)xP_l+lP_{l-1}=0,\\
&xP_l'-P_{l-1}'=lP_l,\\
&P_{l+1}'=xP_l'+(l+1)P_l,\\
&P_{l+1}'-P_{l-1}'=(2l+1)P_l,\\
&(x^2-1)P_l'=xlP_l-lP_{l-1},\\
&(2l+1)(x^2-1)P_l'=l(l+1)(P_{l+1}-P_{l-1}).
\end{aligned}
$$

**连带 Legendre 多项式**

$$
(1-x^2)y''-2xy'+\Big(\lambda-\frac{m^2}{1-x^2}\Big)y=0 .
$$

$x=+1$ 邻域行为：令 $z=1-x$，

$$
z(2-z)\frac{d^2y}{dz^2}+2(1-z)\frac{dy}{dz}+\Big(\lambda-\frac{m^2}{z(2-z)}\Big)y=0
$$

$$
\Rightarrow\ \frac{d^2y}{dz^2}+\frac{2(1-z)}{z(2-z)}\frac{dy}{dz}+\Big[\frac{\lambda}{z(2-z)}-\frac{m^2}{z^2(2-z)^2}\Big]y=0 .
$$

$z\approx0$ 时，上式变为

$$
\frac{d^2y}{dz^2}+\frac1z\frac{dy}{dz}-\frac{m^2}{4z^2}y=0 .
$$

令 $y=z^s$，得 $s(s-1)+s-\frac{m^2}{4}=0$，得 $s=\pm\frac{|m|}{2}$。但 when $z\approx0$，$y\propto z^{-|m|/2}\to\infty$；then $z\approx0$ 时

$$
y\propto z^{|m|/2}=(1-x)^{|m|/2} .
$$

同理 $x=-1$ 时 $y\propto(1+x)^{|m|/2}$。可令方程解表示为

$$
y=(1+x)^{|m|/2}(1-x)^{|m|/2}v(x)=(1-x^2)^{|m|/2}v(x),
$$

代入，并记 $a=|m|/2$，

$$
\begin{aligned}
\Rightarrow\ &(1-x^2)\frac{d^2}{dx^2}\big((1-x^2)^{a}v(x)\big)-2x\frac{d}{dx}\big((1-x^2)^{a}v(x)\big)+\Big(\lambda-\frac{m^2}{1-x^2}\Big)(1-x^2)^{a}v(x)=0\\
\Rightarrow\ &(1-x^2)\frac{d}{dx}\Big(\frac{|m|}{2}(1-x^2)^{a-1}(-2x)v(x)+(1-x^2)^{a}v'(x)\Big)\\
&-2x\Big(\frac{|m|}{2}(1-x^2)^{a-1}(-2x)v(x)+(1-x^2)^{a}v'(x)\Big)+\Big(\lambda-\frac{m^2}{1-x^2}\Big)(1-x^2)^{a}v(x)=0\\
\Rightarrow\ &(1-x^2)\Big[\frac{|m|}{2}\frac{|m|-2}{2}(1-x^2)^{a-2}(-2x)^2v(x)+\frac{|m|}{2}(1-x^2)^{a-1}(-2)v(x)\\
&\quad+\frac{|m|}{2}(1-x^2)^{a-1}(-2x)v'(x)+\frac{|m|}{2}(1-x^2)^{a-1}(-2x)v'(x)+(1-x^2)^{a}v''(x)\Big]\\
&-2x\Big(\frac{|m|}{2}(1-x^2)^{a-1}(-2x)v(x)+(1-x^2)^{a}v'(x)\Big)+\Big(\lambda-\frac{m^2}{1-x^2}\Big)(1-x^2)^{a}v(x)=0 .
\end{aligned}
$$

按 $v$、$v'$、$v''$ 整理：

$$
\begin{aligned}
&\Big[\big(m^2{-2|m|}\big)(1-x^2)^{a-1}x^2-|m|(1-x^2)^{a}{+2|m|}\,x^2(1-x^2)^{a-1}+\lambda(1-x^2)^{a}-m^2(1-x^2)^{a-1}\Big]v(x)\\
&+\Big(-2|m|(1-x^2)^{a}x-2x(1-x^2)^{a}\Big)v'(x)+(1-x^2)^{a+1}v''(x)=0
\end{aligned}
$$

因而

$$
\begin{aligned}
\Rightarrow\ &\big(\lambda-|m|-m^2\big)(1-x^2)^{a}v-2(|m|+1)\,x\,(1-x^2)^{a}v'+(1-x^2)(1-x^2)^{a}v''=0\\
\Rightarrow\ &(1-x^2)v''-2(|m|+1)xv'+\big[\lambda-|m|(|m|+1)\big]v=0 . \qquad(1)
\end{aligned}
$$

对 $x$ 微商，得

$$
(1-x^2)v'''-2(|m|+2)xv''+\big[\lambda-(|m|+1)(|m|+2)\big]v'=0 . \qquad(2)
$$

比较 (1)(2) 发现：仅把 $|m|\to(|m|+1)$，$v\to v'$。$m=0$ 时 (1) 即为 Legendre 方程，then (1) 可由 Legendre 方程求导 $|m|$ 次得到，then

$$
v(x)=\frac{d^{|m|}}{dx^{|m|}}P_l(x),
$$

then

>
> $$P_l^{|m|}(x)=(1-x^2)^{|m|/2}\frac{d^{|m|}}{dx^{|m|}}P_l(x) .$$
>

由 Rodrigues 公式 $P_l(x)=\frac{1}{2^l\,l!}\frac{d^l}{dx^l}(x^2-1)^l$，对于 $m\ge0$，

$$
\Rightarrow\ P_l^{|m|}=\frac{1}{2^l\,l!}(1-x^2)^{|m|/2}\frac{d^{m+l}}{dx^{m+l}}(x^2-1)^l .
$$

可证明

$$
P_l^{-m}(x)=(-1)^m\frac{(l-m)!}{(l+m)!}P_l^m(x) .
$$

正交性

$$
\int_{-1}^{+1}P_l^m(x)P_{l'}^m(x)\,dx=\frac{(l+m)!}{(l-m)!}\frac{2}{2l+1}\delta_{ll'} .
$$

**球谐函数**

> **【球谐函数】**
> 
> $$Y_{lm}(\theta,\varphi)=(-1)^m\sqrt{\frac{2l+1}{4\pi}\frac{(l-m)!}{(l+m)!}}\,P_l^m(\cos\theta)\,e^{im\varphi},\qquad l=0,1,2,\cdots,\quad m=l,l-1,\cdots,-l$$
>

称为**球谐函数**（spherical harmonic function），此为 $(\hat l^2,\hat l_z)$ 的共同本征函数。

## 参考文献

1.  曾谨言. *量子力学教程*. 北京: 科学出版社.
