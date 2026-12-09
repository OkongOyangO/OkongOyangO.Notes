---
title: "😃量子力学note(2)｜海森堡绘景、中心势场问题、WKB近似方法、散射理论"
date: 2020-05-08T20:58:30+08:00
draft: false
math: true
tags: ["Quantum Mechanics", "Handwritten Notes"]
categories: ["Physics Notes"]
---

## Part.1 海森堡绘景、中心势场问题

两个月没更新，中间经历了期中考，肝论文，拖延症不是个好东西，不过还是「量力」而行，坚持在啃量子力学☹️直接放图，记录一下。求共勉🤘

<!--more-->

**手写原稿 PDF：**[qm_02_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/qm_02/qm_02_handwritten.pdf)

**LaTeX 排版 PDF：**[qm_02_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/qm_02/qm_02_latex.pdf)

> 原文发表于知乎：<https://zhuanlan.zhihu.com/p/139096177>

---

**$P_l(x)$ 的正交性公式**

$$
\int_{-1}^{+1}P_l(x)P_{l'}(x)\,dx=\frac{2}{2l+1}\,\delta_{ll'}
$$

**$P_l$ 的递推关系**

$$
\begin{aligned} &(l+1)P_{l+1}-(2l+1)xP_l+lP_{l-1}=0\\ &xP_l'-P_{l-1}'=lP_l\\ &P_{l+1}'=xP_l'+(l+1)P_l\\ &P_{l+1}'-P_{l-1}'=(2l+1)P_l\\ &(x^2-1)P_l'=xlP_l-lP_{l-1}\\ &(2l+1)(x^2-1)P_l'=l(l+1)(P_{l+1}-P_{l-1}) \end{aligned}
$$

## 连带 Legendre 多项式

$$
(1-x^2)y''-2xy'+\Big(\lambda-\frac{m^2}{1-x^2}\Big)y=0
$$

$x=+1$ 邻域行为：令 $z=1-x$，

$$
z(2-z)\frac{d^2y}{dz^2}+2(1-z)\frac{dy}{dz}+\Big(\lambda-\frac{m^2}{z(2-z)}\Big)y=0
$$

$$
\Rightarrow\quad \frac{d^2y}{dz^2}+\frac{2(1-z)}{z(2-z)}\frac{dy}{dz}+\Big[\frac{\lambda}{z(2-z)}-\frac{m^2}{z^2(2-z)^2}\Big]y=0
$$

$z\approx0$ 时上式变为

$$
\frac{d^2y}{dz^2}+\frac1z\frac{dy}{dz}-\frac{m^2}{4z^2}y=0 .
$$

令 $y=z^s$，得 $s(s-1)+s-\dfrac{m^2}{4}=0$，得 $s=\pm\dfrac{|m|}{2}$。

但 when $z\approx0$，$y\propto z^{-|m|/2}\to\infty$；then $z\approx0$ 时 $y\propto z^{|m|/2}=(1-x)^{|m|/2}$。

同理 $x=-1$ 时 $y\propto(1+x)^{|m|/2}$。可令方程解表示为

$$
y=(1+x)^{\frac{|m|}{2}}(1-x)^{\frac{|m|}{2}}v(x)=(1-x^2)^{\frac{|m|}{2}}v(x)
$$

$$
\begin{aligned} \Rightarrow\ &(1-x^2)\frac{d^2}{dx^2}\Big((1-x^2)^{\frac{|m|}{2}}v(x)\Big)-2x\frac{d}{dx}\Big((1-x^2)^{\frac{|m|}{2}}v(x)\Big) +\Big(\lambda-\frac{m^2}{1-x^2}\Big)(1-x^2)^{\frac{|m|}{2}}v(x)=0\\ \Rightarrow\ &(1-x^2)\frac{d}{dx}\Big(\frac{|m|}{2}(1-x^2)^{\frac{|m|}{2}-1}(-2x)v(x)+(1-x^2)^{\frac{|m|}{2}}v'(x)\Big)\\ &-2x\Big(\frac{|m|}{2}(1-x^2)^{\frac{|m|}{2}-1}(-2x)v(x)+(1-x^2)^{\frac{|m|}{2}}v'(x)\Big) +\Big(\lambda-\frac{m^2}{1-x^2}\Big)(1-x^2)^{\frac{|m|}{2}}v(x)=0\\ \Rightarrow\ &(1-x^2)\Big[\frac{|m|}{2}\frac{|m|-2}{2}(1-x^2)^{\frac{|m|}{2}-2}(-2x)^2v(x)+\frac{|m|}{2}(1-x^2)^{\frac{|m|}{2}-1}(-2)v(x)\\ &\qquad+\frac{|m|}{2}(1-x^2)^{\frac{|m|}{2}-1}(-2x)v'(x)+\frac{|m|}{2}(1-x^2)^{\frac{|m|}{2}-1}(-2x)v'(x)+(1-x^2)^{\frac{|m|}{2}}v''(x)\Big]\\ &-2x\Big(\frac{|m|}{2}(1-x^2)^{\frac{|m|}{2}-1}(-2x)v(x)+(1-x^2)^{\frac{|m|}{2}}v'(x)\Big) +\Big(\lambda-\frac{m^2}{1-x^2}\Big)(1-x^2)^{\frac{|m|}{2}}v(x)=0 \end{aligned}
$$

整理得

$$
\begin{aligned} &\Big[(m^2-2|m|)(1-x^2)^{\frac{|m|}{2}-1}x^2-|m|(1-x^2)^{\frac{|m|}{2}}+2|m|x^2(1-x^2)^{\frac{|m|}{2}-1}\\ &\qquad +\lambda(1-x^2)^{\frac{|m|}{2}}-m^2(1-x^2)^{\frac{|m|}{2}-1}\Big]v(x)\\ &+\Big(-2|m|(1-x^2)^{\frac{|m|}{2}}x-2x(1-x^2)^{\frac{|m|}{2}}\Big)v'(x)+(1-x^2)^{\frac{|m|}{2}+1}v''(x) \end{aligned}
$$

$$
\begin{aligned} \Rightarrow\ &(\lambda-|m|-m^2)(1-x^2)^{\frac{|m|}{2}}v-2(|m|+1)x(1-x^2)^{\frac{|m|}{2}}v'+(1-x^2)(1-x^2)^{\frac{|m|}{2}}v''=0\\ \Rightarrow\ &(1-x^2)v''-2(|m|+1)xv'+\big[\lambda-|m|(|m|+1)\big]v=0 \qquad(1) \end{aligned}
$$

对 $x$ 微商：

$$
(1-x^2)v'''-2(|m|+2)xv''+\big[\lambda-(|m|+1)(|m|+2)\big]v'=0 \qquad(2)
$$

比较 (1)(2)发现：仅把 $|m|\to(|m|+1)$，$v\to v'$。

$m=0$ 时 (1) 即为 Legendre 方程，then (1) 可由 Legendre 方程求导 $|m|$ 次得到，then

$$
v(x)=\frac{d^{|m|}}{dx^{|m|}}P_l(x),\qquad\text{then}\quad P_l^{|m|}=(1-x^2)^{\frac{|m|}{2}}\frac{d^{|m|}}{dx^{|m|}}P_l(x).
$$

由 Rodrigues 公式

$$
P_l(x)=\frac{1}{2^l\,l!}\frac{d^l}{dx^l}(x^2-1)^l ,
$$

对于 $m\ge0$，

$$
\Rightarrow\quad P_l^{|m|}=\frac{1}{2^l\,l!}(1-x^2)^{\frac{|m|}{2}}\frac{d^{m+l}}{dx^{m+l}}(x^2-1)^l .
$$

可证明

$$
P_l^{-m}(x)=(-1)^m\frac{(l-m)!}{(l+m)!}P_l^m(x).
$$

> **【连带 Legendre 函数的正交性】**
> 
> $$\int_{-1}^{+1}P_l^m(x)P_{l'}^m(x)\,dx=\frac{(l+m)!}{(l-m)!}\,\frac{2}{2l+1}\,\delta_{ll'}$$
>

## 球谐函数

> **【球谐函数】**
> 
> $$Y_{lm}(\theta,\varphi)=(-1)^m\sqrt{\frac{2l+1}{4\pi}\frac{(l-m)!}{(l+m)!}}\,P_l^m(\cos\theta)\,e^{im\varphi},\qquad l=0,1,2,\cdots,\quad m=l,l-1,\cdots,-l$$
>
> 称为**球谐函数**（spherical harmonic function）。此为 $(\hat l^2,\hat l_z)$ 的共同本征函数。
>

$\hat l^2$ 与 $\hat l_z$ 本征值都是量子化的：$l$ 为**轨道角动量量子数**（orbital angular momentum quantum number），$m$ 为**磁量子数**（magnetic quantum number）。

给定 $l$，$\hat l^2$ 的本征函数并不确定，有 $(2l+1)$ 个简并态；$Y_{lm}$ 利用 $\hat l_z$ 的本征值区分这些简并态。

## 4.3.3　对易力学量完全集（CSCO）

（complete set of commuting observables）

多自由度体系 $\Rightarrow$ 简并度。

通过相互对易的一组物理量 $\hat A\,(\hat A_1,\hat A_2,\cdots)$，使给定一组量子数 $\alpha$ 后，能去除简并态，从而唯一确定体系可能状态。

$$
\forall\psi:\quad \psi=\sum_\alpha a_\alpha\psi_\alpha,\qquad a_\alpha=(\psi_\alpha,\psi),
$$

$|a_\alpha|^2$ 为 $\psi$ 态下测 $A$ 结果为 $A_\alpha$ 的概率。

完备力学量集所包含力学量数（一般）：经典力学自由度 $+$ 纯量子力学额外自由度（e.g. 宇称、自旋）。

选择不唯一。e.g. 一个三维空间中的无自旋粒子，可选 $\{\hat x,\hat y,\hat z\}$，也可选 $\{\hat p_x,\hat p_y,\hat p_z\}$。

**完备守恒量集** CSCCO（a complete set of commuting conserved observables）：一般包含体系的 Hamilton 量在内（when $\partial H/\partial t=0$）。

包括 $H$ 在内的守恒量完全集的共同本征态必然为定态（$\psi_\alpha$ 不含时），相应量子数称为**好量子数**（good quantum number）。这种展开下 $|a_\alpha|^2$ 不随时间改变。

> **【对易力学量完全集（CSCO）】**
>
> if $\exists$ 一组彼此独立 & 互相对易的厄米算符 $\hat A\,(\hat A_1,\hat A_2,\cdots)$，它们的共同本征态记为 $\psi_\alpha$，$\alpha$ 表示一组完备的量子数。 设 given 一组量子数 $\alpha$ 后，能确定体系的唯一可能状态（类似坐标），then 称 $(\hat A_1,\hat A_2,\cdots)$ 构成一组 **对易可观测量完全集**（complete set of commuting observables, CSCO），或对易力学量完全集，或简称力学量完全集。

由态叠加原理，体系任一状态 $\psi$ 可用 $\{\psi_\alpha\}$ 展开：

$$
\psi=\sum_\alpha a_\alpha\psi_\alpha .
$$

利用 $\psi_\alpha$ 正交归一性，$a_\alpha=(\psi_\alpha,\psi)$；$|a_\alpha|^2$ 为在 $\psi$ 态下测力学量 $A$ 得到 $A_\alpha$ 的概率 （此处假定量子数 $\alpha$，或力学量 $A_\alpha$，不连续变化）。坐标表象、动量表象下展开。

如体系的 Hamilton 量不显含时间 $t$，$\partial H/\partial t=0$，$H$ 为守恒量。若 CSCO 中又含有 $H$，then 完全集中各力学量均为守恒量 （所有 $\psi$ 都为 $H$ 的本征态，then $\psi$ 与 $t$ 无关，then $t$ 与 CSCO 中所有力学量无关）。

此时称 CSCO 为**对易守恒量完全集**（a complete set of commuting conserved observables, CSCCO）。 CSCCO 中包括 $H$ 在内的共同本征态，必然为定态；相应量子数 $\Rightarrow$ 好量子数。这种展开下 $|a_\alpha|^2$ 不随时间改变 （但 $a_\alpha$ 可变相位 $e^{i\varphi}$）。

**例 1** 一维谐振子　 $H$（Hamilton 量）本身构成 CSCO。能量本征函数 $\psi_n(x)$（即共同本征态）构成正交归一的完备函数组。 一维谐振子任何一个态均可用 $\{\psi_n\}_{n=0}^{\infty}$ 展开，即 $\psi(x)=\sum_n a_n\psi_n$。

**例 2** 一维运动粒子　 动量本征态（平面波）为 $\psi_p(x)\sim e^{ipx/\hbar}$。由 Fourier 展开 Thm，任何一个平方可积波函数均可用其展开：

$$
\psi(x)=\frac{1}{(2\pi\hbar)^{1/2}}\int_{-\infty}^{+\infty}\varphi(p)\,e^{ipx/\hbar}\,dp ,
$$

then 动量 $p$ 构成一维粒子的一个力学量完全集。

**例 3** 三维自由粒子　 $H=\hat{\vec p}^{\,2}/2m$，$[\hat{\vec p},H]=0$：

$$
[\hat{\vec p},H]=\hat{\vec p}\,\frac{\hat{\vec p}^{\,2}}{2m}-\frac{\hat{\vec p}^{\,2}}{2m}\,\hat{\vec p}=0 .
$$

动量 $\vec p$ 为守恒量，$\vec p$ 的三个分量 $(p_x,p_y,p_z)$ 构成一组 CSCO，并且为一组 CSCCO。 它们的共同本征函数（本征值为 $\vec p$，$-\infty< p_x,p_y,p_z<+\infty$（实））为 $\psi_{\vec p}(\vec r)\sim e^{i\vec p\cdot\vec r/\hbar}$。 任意波函数 $\psi(\vec r)$（平方可积）都可展开为

$$
\psi(\vec r)=\frac{1}{(2\pi\hbar)^{3/2}}\int\varphi(\vec p)\,e^{i\vec p\cdot\vec r/\hbar}\,d^3p .
$$

与一维自由粒子类似，坐标 $\vec r\,(x,y,z)$ 也构成一组 CSCO，但不是 CSCCO。

**例 4** 三维中心势场 $V(r)$ 中的粒子

$$
H=\frac{\vec p^{\,2}}{2m}+V(r)=-\frac{\hbar^2}{2m}\nabla^2+V(r).
$$

可证明 $[\vec l,H]=0$，角动量 $\vec l$ 守恒；$(H,\vec l^{\,2},l_z)$ 构成一组 CSCO，且为 CSCCO。 注意：$(p_x,p_y,p_z)$、$(x,y,z)$ 分别构成一组 CSCO，但均不是 CSCCO。

**说明：**

1.  CSCO 限于最小集合，即从 CSCO 中任抽一个可观测量后，就不再构成体系的 CSCO；

2.  CSCO 中可测量数目一般等于体系自由度数目（也可以大于）；

3.  一个给定体系往往可找到多个 CSCO、CSCCO；CSCCO 成员选取，涉及体系对称性。

体系量子态用一组彼此对易力学量完全集展开，涉及完备性问题。

> **【李政道】**
>
> if $\hat H$ 为体系的一个厄米算符，任一态 $\psi$，$(\psi,\hat H\psi)/(\psi,\psi)$ 有下界但无上界， then $\hat H$ 的本征态集合（可能有简并，即本征值相同）构成体系态空间中的完备集。

值得注意的两点：

1.  自然真实物理体系 Hamilton 算符 $\hat H$ 都应为厄米算符（保证能量本征值为实），且应有下界；then 体系任一量子态总可用包含 $\hat H$ 在内的一个 CSCCO 的共同本征态完全集来展开。

2.  $\hat H$ 有简并时，需含 $\hat H$ 的 CSCCO，根据其本征值来确定量子态。

> **【量子力学基本假设之一】**
>
> 量子体系的可观测量（力学量）可以用一个线性厄米算符来描述。

（基本假设正确性由实验来判定）

含义：

1.  Given $\psi$，$\bar A$（力学量平均值）$=\dfrac{(\psi,\hat A\psi)}{(\psi,\psi)}$；

2.  实验观测 $A$，可能取值 $A'$ 为 $\hat A$ 的某个本征值；由于 $A'$ 需为实数，then $\hat A$ 为 Hermite 算子；

3.  力学量间关系 $\to$ 用算符间关系表示：$[\hat A,\hat B]=0$，可同时具有确定的观测值；$[\hat A,\hat B]\neq0$，不可$\cdots$

对于 $H$ 不显含 $t$ 的体系（能量守恒）：if $[\hat A,H]=0$，then $A$ 为守恒量，否则不是。

## 4.4　连续谱本征函数的“归一化”

$$
\begin{array}{cc} \text{力学量} & \text{本征值}\\ \hline \vec r & \text{连续}\\ \vec p & \text{连续}\\ \vec l & \text{离散}\\ H & \text{连续 or 离散} \end{array}
$$

**连续谱的本征函数不能归一化！**

e.g. 动量本征方程

$$
\hat{\vec p}\,\psi_{\vec p}=\vec p\,\psi_{\vec p},\qquad \hat{\vec p}=-i\hbar\nabla ,
$$

then $\psi_{\vec p}\sim e^{i\vec p\cdot\vec r/\hbar}$，即 $\psi_{\vec p}(\vec r)=Ce^{i\vec p\cdot\vec r/\hbar}$， 是彼此对易 3 个算符 $\{\hat p_x,\hat p_y,\hat p_z\}$ 去简并后的同时本征函数。

3-D 自由粒子，自由度 3，then $\{\hat p_x,\hat p_y,\hat p_z\}$ 为 CSCO。本征值谱 $\Rightarrow$ 连续谱：

$$
\int_{\mathbb R^3}|\psi_{\vec p}(\vec r)|^2\,d^3r=|C|^2\int_{\mathbb R^3}d^3r=\infty ,
$$

$\psi_{\vec p}$ 不可能归一！

**$\delta$ 函数归一**

$$
\int_{-\infty}^{+\infty}f(x)\,\delta(x-x_0)\,dx=f(x_0).
$$

由于

$$
f(x_0)=\frac{1}{2\pi}\int_{-\infty}^{+\infty}dx\int_{-\infty}^{+\infty}dk\,f(x)\,e^{ik(x-x_0)} ,
$$

$$
f(x')\ \Rightarrow\ \frac{1}{\sqrt{2\pi}}\int_{-\infty}^{+\infty}dx'\,f(x')\,e^{-ikx'}\ \Rightarrow\ \frac{1}{2\pi}\int_{-\infty}^{+\infty}dk\,e^{ik(x-x')}\int_{-\infty}^{+\infty}f(x')\,dx' ,
$$

then

$$
\delta(x-x_0)=\frac{1}{2\pi}\int_{-\infty}^{+\infty}dk\,e^{ik(x-x_0)} .
$$

$$
\int_{\infty}\psi^*_{\vec p'}(\vec r)\,\psi_{\vec p}(\vec r)\,d^3r=\delta^3(\vec p-\vec p') ,
$$

又有

$$
\int_{\infty}e^{i(\vec p-\vec p')\cdot\vec r/\hbar}\,d^3r=(2\pi\hbar)^3\,\delta^3(\vec p-\vec p'),
$$

then 可取 $C=\dfrac{1}{(2\pi\hbar)^{3/2}}$（忽略了 $e^{i\delta}$ 的相位）。这样

$$
\begin{aligned} \text{1-D:}\quad &(\psi_{p'},\psi_{p''})=\frac{1}{2\pi\hbar}\int_{-\infty}^{+\infty}dx\,e^{i(p''-p')x/\hbar}=\delta(p''-p'),\\ \text{3-D:}\quad &(\psi_{\vec p'},\psi_{\vec p''})=\frac{1}{(2\pi\hbar)^3}\int_{\mathbb R^3}d^3x\,e^{i(\vec p''-\vec p')\cdot\vec r/\hbar}=\delta^3(\vec p''-\vec p'). \end{aligned}
$$

$$
\begin{aligned} \Psi(x,t)&=\int_\infty\Phi(p,t)\,\psi_p(x)\,dp=\int_\infty\Phi(p,t)\frac{1}{\sqrt{2\pi\hbar}}e^{ipx/\hbar}\,dp,\\ \Phi(p,t)&=\int_\infty\Psi(x,t)\,\psi_p^*(x)\,dx=\int_\infty\Psi(x,t)\frac{1}{\sqrt{2\pi\hbar}}e^{-ipx/\hbar}\,dx . \end{aligned}
$$

$\Phi(p,t)$、$\Psi(x,t)$：连续谱的展开系数；$|\Phi(p,t)|^2$ 给出动量概率密度。

**坐标本征态归一化：**$x$ 本征态 $\psi_{x'}(x)=\delta(x-x')$，then

$$
(\psi_{x'},\psi_{x''})=\int_{\mathbb R}\delta(x-x')\,\delta(x-x'')\,dx=\delta(x'-x'').
$$

若

$$
i\hbar\frac{\partial\Psi}{\partial t}=\Big(-\frac{\hbar^2}{2m}\frac{\partial^2}{\partial x^2}+V(x)\Big)\Psi ,
$$

then

> **【动量空间的 Schrödinger 方程】**
> 
> $$i\hbar\frac{\partial\Phi}{\partial t}=\Big(\frac{p^2}{2m}+V\big(i\hbar\tfrac{\partial}{\partial p}\big)\Big)\Phi$$
>
> $i\hbar\,\partial/\partial p$：动量空间中的坐标算符。
>

**箱归一化**

对于平面波的“归一化”，可先让粒子局限于有限空间 $[-\frac L2,\frac L2]$，再让 $L\to\infty$。 为保证 $\hat p_x=-i\hbar\frac{\partial}{\partial x}$ 为厄米算符，要求波函数满足**周期性边条件**。

由厄米算符定义 $(\varphi,\hat p\psi)=(\hat p\varphi,\psi)$，then

$$
\int_{-L/2}^{L/2}dx\,\varphi^*\frac{\hbar}{i}\frac{\partial}{\partial x}\psi=\int_{-L/2}^{L/2}dx\Big(\frac{\hbar}{i}\frac{\partial}{\partial x}\varphi\Big)^*\psi ,
$$

then

$$
\int_{-L/2}^{L/2}dx\,\frac{\partial}{\partial x}(\varphi^*\psi)=0,\qquad\text{then}\quad \varphi^*\psi\Big|_{-L/2}^{L/2}=0,
$$

即 $\varphi^*(\frac L2)\psi(\frac L2)=\varphi^*(-\frac L2)\psi(-\frac L2)$，$\forall\varphi,\psi$；then

$$
\frac{\varphi^*(L/2)}{\varphi^*(-L/2)}=\frac{\psi(-L/2)}{\psi(L/2)}=\text{Const},\qquad\forall\varphi,\psi .
$$

即任意波函数 $\psi$ 满足 $\dfrac{\psi(-L/2)}{\psi(L/2)}=e^{i\alpha}$。$\alpha$ 一旦取定，对一切波函数相同。

对于 $p=0$ 的动量本征态 $\psi_{p=0}=C$，then $\alpha=0$，then $\psi(L/2)=\psi(-L/2)$。

<strong>3.3.</strong>设 $F=\sum_{m,n}C_{mn}x^mp^n$：

$$
\begin{aligned} [p,F]&=pF-Fp\\ &=-i\hbar\frac{\partial}{\partial x}\sum_{m,n}C_{mn}x^mp^n+i\hbar\sum_{m,n}C_{mn}x^mp^n\frac{\partial}{\partial x}\\ &=-i\hbar\frac{\partial}{\partial x}(F)-i\hbar\sum_{m,n}C_{mn}x^mp^n\frac{\partial}{\partial x}+i\hbar\sum_{m,n}C_{mn}x^mp^n\frac{\partial}{\partial x}\\ &=-i\hbar\frac{\partial}{\partial x}(F), \end{aligned}
$$

$$
[x,F]=i\hbar\frac{\partial}{\partial p}\sum C_{mn}x^mp^n-i\hbar\sum C_{mn}x^mp^n\frac{\partial}{\partial p}=i\hbar\frac{\partial}{\partial p}(F).
$$

**3.4.反对易式**（anticommutator） $[A,B]_+\equiv AB+BA$：

$$
\begin{aligned} [AB,C]&=ABC-CAB=ABC+ACB-ACB-CAB=A[B,C]_+-[A,C]_+B,\\ [A,BC]&=ABC-BCA=ABC+BAC-BAC-BCA=[A,B]_+C-B[A,C]_+ . \end{aligned}
$$

**3.5.**$\vec A\cdot\vec B=\sum_\alpha A_\alpha B_\alpha$，$(\vec A\times\vec B)_\gamma=\sum_{\alpha\beta}\varepsilon_{\alpha\beta\gamma}A_\alpha B_\beta$。

$$
\begin{aligned} \vec A\cdot(\vec B\times\vec C)&=\sum_\gamma A_\gamma(\vec B\times\vec C)_\gamma=\sum_\gamma A_\gamma\sum_{\alpha\beta}\varepsilon_{\alpha\beta\gamma}B_\alpha C_\beta\\ &=\sum_{\alpha\beta\gamma}\varepsilon_{\alpha\beta\gamma}A_\gamma B_\alpha C_\beta=\sum_\beta C_\beta\sum_{\gamma\alpha}\varepsilon_{\gamma\alpha\beta}A_\gamma B_\alpha\\ &=\sum_\gamma C_\gamma\sum_{\alpha\beta}\varepsilon_{\alpha\beta\gamma}A_\alpha B_\beta=(\vec A\times\vec B)\cdot\vec C , \end{aligned}
$$

$$
\begin{aligned} [\vec A\times(\vec B\times\vec C)]_\alpha&=\sum_{\beta\gamma}\varepsilon_{\beta\gamma\alpha}A_\beta(\vec B\times\vec C)_\gamma =\sum_{\beta\gamma}\varepsilon_{\beta\gamma\alpha}A_\beta\sum_{\delta\varepsilon}\varepsilon_{\delta\varepsilon\gamma}B_\delta C_\varepsilon\\ &=\sum_{\beta\gamma\delta\varepsilon}\varepsilon_{\beta\gamma\alpha}\varepsilon_{\delta\varepsilon\gamma}A_\beta B_\delta C_\varepsilon =\sum_{\beta\gamma\delta\varepsilon}\varepsilon_{\alpha\beta\gamma}\varepsilon_{\delta\varepsilon\gamma}A_\beta B_\delta C_\varepsilon\\ &=\sum_{\substack{\alpha=\delta\\ \beta=\varepsilon}}A_\beta B_\delta C_\varepsilon-\sum_{\substack{\alpha=\varepsilon\\ \beta=\delta}}A_\beta B_\delta C_\varepsilon =\sum_\varepsilon A_\varepsilon(B_\alpha C_\varepsilon)-\sum_\delta A_\delta B_\delta C_\alpha\\ &=\vec A\cdot(B_\alpha\vec C)-(\vec A\cdot\vec B)\,C_\alpha . \end{aligned}
$$

动量本征态 $\psi_p(x)\sim e^{ipx/\hbar}$。周期条件下 $\psi_p(-\frac L2)=\psi_p(\frac L2)$，then

$$
e^{-i\frac{pL}{2\hbar}}=e^{i\frac{pL}{2\hbar}},\qquad\text{then}\quad \frac{pL}{\hbar}=2n\pi,\quad n=0,\pm1,\cdots,
$$

then

$$
p_n=\frac{2n\pi\hbar}{L}=\frac{nh}{L}\qquad\Big(\text{波长 }\lambda_n=\Big|\frac{h}{p_n}\Big|=\Big|\frac{L}{n}\Big|\Big)
$$

故只要 $L\neq\infty$，$p$ 的本征值不连续。

$$
\psi_{p_n}(x)=Ce^{ip_nx/\hbar},\qquad \int_{-L/2}^{L/2}|\psi_{p_n}(x)|^2\,dx=|C|^2L=1,\qquad C=\frac{1}{\sqrt L},
$$

then

$$
\psi_{p_n}(x)=\frac{1}{\sqrt L}e^{ip_nx/\hbar}=\frac{1}{\sqrt L}e^{i2\pi nx/L} .
$$

满足正交归一化条件：

$$
\int_{-L/2}^{L/2}dx\,\psi^*_{p_n}(x)\psi_{p_m}(x)=\int_{-L/2}^{L/2}\frac1L e^{i2\pi(m-n)x/L}\,dx =\frac{L}{2\pi(m-n)i}\cdot\frac1L\cdot e^{i2\pi(m-n)x/L}\Big|_{-L/2}^{L/2}=\delta_{mn}.
$$

利用正交归一完备的函数 $\psi_{p_n}(x)$，可得

> **【箱归一化下的完备性】**
> 
> $$\delta(x-x')=\sum_{n=-\infty}^{+\infty}\psi^*_{p_n}(x')\,\psi_{p_n}(x)=\frac1L\sum_{-\infty}^{+\infty}e^{i2n\pi\frac{x-x'}{L}}$$
>

令 $L\to\infty$，$\Delta p_n=p_{n+1}-p_n=h/L\to0$，动量趋于连续谱，then $h/L\to dp$：

$$
\sum_{n=-\infty}^{+\infty}\Delta p_n=\frac hL\sum_{n=-\infty}^{+\infty}\to\int_{-\infty}^{+\infty}dp,\qquad \text{故}\quad \sum_{n=-\infty}^{+\infty}\to\frac Lh\int_{-\infty}^{+\infty}dp ,
$$

then

$$
\delta(x-x')=\frac1L\Big(\sum_{-\infty}^{+\infty}\Big)e^{i2n\pi\frac{x-x'}{L}}=\frac1h\int_{-\infty}^{+\infty}dp\,e^{ip(x-x')/\hbar} .
$$

这与 $\delta$ 函数“归一”一致。

具体问题，避免平面波“归一化”问题：先用箱归一化波函数 $\psi_{p_n}(x)$ 代替 $\psi_p(x)$，再令 $L\to\infty$。

三维：

$$
\psi_{\vec p}=\frac{1}{L^{3/2}}e^{i\vec p\cdot\vec r/\hbar},\qquad\text{then}\quad \int_{(L^3)}\psi^*_{\vec p'}(\vec r)\,\psi_{\vec p''}(\vec r)\,d\tau=\delta_{p_x'p_x''}\,\delta_{p_y'p_y''}\,\delta_{p_z'p_z''} ,
$$

$$
\delta(\vec r-\vec r')=\delta(x-x')\,\delta(y-y')\,\delta(z-z')=\frac{1}{L^3}\sum_{n,m,l=-\infty}^{+\infty}e^{i2\pi[n(x-x')+l(y-y')+m(z-z')]/L} .
$$

$\Delta p_{x,y,z}=h/L$，$L\to\infty$，$\Delta p\to dp$：

$$
\frac{1}{L^3}\sum_{n,l,m=-\infty}^{+\infty}\ \to\ \frac{1}{h^3}\int_{-\infty}^{+\infty}dp_x\,dp_y\,dp_z
$$

说明：相空间一个体积元 $h^3$ 相当于有一个量子态。 then

$$
\delta(\vec r-\vec r')=\frac{1}{h^3}\int_{-\infty}^{+\infty}d^3p\,e^{i\vec p\cdot(\vec r-\vec r')/\hbar} .
$$

### 习题 3

**3.1**$F=F_++iF_-$。

**3.2**

$$
\hat{\vec l}=\vec r\times\hat{\vec p}=\vec r\times(-i\hbar\nabla)=-i\hbar\begin{vmatrix}\vec i & x & \partial_x\\ \vec j & y & \partial_y\\ \vec k & z & \partial_z\end{vmatrix} =-i\hbar\begin{pmatrix} y\partial_z-z\partial_y\\ z\partial_x-x\partial_z\\ x\partial_y-y\partial_x\end{pmatrix},
$$

$$
\hat{\vec l}^\dagger=i\hbar\begin{pmatrix} y(-\partial_z)-z(-\partial_y)\\ \vdots\end{pmatrix}=\hat{\vec l} .
$$

$$
\vec r\cdot\hat{\vec p}=-i\hbar\Big(x\frac{\partial}{\partial x}+y\frac{\partial}{\partial y}+z\frac{\partial}{\partial z}\Big),\qquad (\vec r\cdot\hat{\vec p})^\dagger=-i\hbar\Big(\frac{\partial}{\partial x}x+\frac{\partial}{\partial y}y+\frac{\partial}{\partial z}z\Big).
$$

但 $\frac12[\vec r\cdot\vec p+\vec p\cdot\vec r]=\vec r\cdot\vec p-\frac{3i\hbar}{2}$ 为厄米算符。

$$
\hat{\vec p}\times\hat{\vec l}=-\hbar^2\begin{vmatrix}\vec i & \partial_x & y\partial_z-z\partial_y\\ \vec j & \partial_y & z\partial_x-x\partial_z\\ \vec k & \partial_z & x\partial_y-y\partial_x\end{vmatrix} =-\hbar^2\begin{pmatrix} \partial_y(x\partial_y-y\partial_x)-\partial_z(z\partial_x-x\partial_z)\\ \partial_z(y\partial_z-z\partial_y)-\partial_x(x\partial_y-y\partial_x)\\ \partial_x(z\partial_x-x\partial_z)-\partial_y(y\partial_z-z\partial_y) \end{pmatrix}
$$

$$
=-\hbar^2\begin{pmatrix} x\partial_{yy}-\partial_x-y\partial_{xy}-\partial_x-z\partial_{xz}+x\partial_{zz}\\ y\partial_{zz}-\partial_y-z\partial_{yz}-\partial_y-x\partial_{yx}+y\partial_{xx}\\ z\partial_{xx}-\partial_z-x\partial_{zx}-\partial_z-y\partial_{zy}+z\partial_{yy} \end{pmatrix},
$$

$$
(\hat{\vec p}\times\hat{\vec l})^\dagger=-\hbar^2\begin{pmatrix} x\partial_{yy}+\partial_x-y\partial_{xy}+\partial_x-z\partial_{xz}+x\partial_{zz}\\ y\partial_{zz}+\partial_y-z\partial_{yz}+\partial_y-x\partial_{yx}+y\partial_{xx}\\ z\partial_{xx}+\partial_z-x\partial_{zx}+\partial_z-y\partial_{zy}+z\partial_{yy} \end{pmatrix}\neq(\hat{\vec p}\times\hat{\vec l}) .
$$

$\frac12[(\hat{\vec p}\times\hat{\vec l})-(\hat{\vec l}\times\hat{\vec p})]=\hat{\vec p}\times\hat{\vec l}-i\hbar\hat{\vec p}$ 为 Hermite。

## Chapter 4$^*$　力学量随时间的演化与对称性

### 4.1.1　守恒量

经典；每一时刻都有一个确定值。

量子；每一时刻只有确定的概率分布与平均值。

含时的 Schrödinger 方程 $i\hbar\dfrac{\partial}{\partial t}\psi=H\psi$。

$$
\begin{aligned} \bar A(t)&=(\psi(t),A\psi(t)),\\ \frac{d}{dt}\bar A(t)&=\Big(\frac{\partial\psi}{\partial t},A\psi\Big)+\Big(\psi,A\frac{\partial\psi}{\partial t}\Big)+\Big(\psi,\frac{\partial A}{\partial t}\psi\Big)\\ &=\Big(\frac{H\psi}{i\hbar},A\psi\Big)+\Big(\psi,A\frac{H\psi}{i\hbar}\Big)+\Big(\psi,\frac{\partial A}{\partial t}\psi\Big)\\ &=\frac{1}{-i\hbar}(\psi,(HA-AH)\psi)+\Big(\psi,\frac{\partial A}{\partial t}\psi\Big)\\ &=\frac{1}{i\hbar}(\psi,[A,H]\psi)+\Big(\psi,\frac{\partial A}{\partial t}\psi\Big) =\frac{1}{i\hbar}\overline{[A,H]}+\overline{\frac{\partial A}{\partial t}} . \end{aligned}
$$

若 $A$ 不显含 $t$，即 $\partial A/\partial t=0$，then

$$
\frac{d}{dt}\bar A=\frac{1}{i\hbar}\overline{[A,H]} .
$$

因此，若 $[A,H]=0$，then $\frac{d}{dt}\bar A=0$，即任何态 $\psi(t)$ 之下的平均值都不随时间改变。

下面进一步证明 $\forall\psi$，概率分布也不变。

$[A,H]=0\Rightarrow$ 可选择包括 $H$ 和 $A$ 在内的一组 CSCO，有共同本征态 $\psi_k$（$k$ 为一组完备量子数），即

$$
H\psi_k=E_k\psi_k,\qquad A\psi_k=A_k\psi_k
$$

（$\psi_k$ 均为定态）。$\forall\psi$，then

$$
\psi(t)=\sum_k a_k(t)\,\psi_k,\qquad a_k(t)=(\psi_k,\psi(t)),
$$

$$
\begin{aligned} \frac{d}{dt}|a_k(t)|^2&=\Big(\frac{da_k^*}{dt}\Big)a_k+a_k^*\frac{da_k}{dt} =\frac{d}{dt}(\psi_k,\psi(t))^*\,(\psi_k,\psi(t))+\text{复共轭项}\\ &=(\psi_k,\psi(t))\,\frac{d}{dt}(\psi(t),\psi_k)+\text{复共轭项} =(\psi_k,\psi(t))\Big(\frac{\partial}{\partial t}\psi(t),\psi_k\Big)+\text{复共轭项}\\ &=(\psi_k,\psi(t))\Big(-\frac{i}{\hbar}H\psi(t),\psi_k\Big)+\text{复共轭项}\\ &=-\frac{1}{i\hbar}(\psi(t),H\psi_k)(\psi_k,\psi(t))+(\cdots)\qquad\text{（厄米矩阵）}\\ &=-\frac{1}{i\hbar}(\psi(t),E_k\psi_k)(\psi_k,\psi(t))+(\cdots) =-\frac{E_k}{i\hbar}(\psi(t),\psi_k)(\psi_k,\psi(t))+(\cdots)\\ &=-\frac{E_k}{i\hbar}|(\psi_k,\psi(t))|^2+(\cdots) =-\frac{E_k}{i\hbar}|a_k|^2+\Big(-\frac{E_k}{i\hbar}|a_k|^2\Big)^*=0 , \end{aligned}
$$

then $|a_k(t)|^2=$ 常数。

> **【Summary】**
>
> 对于 Hamilton 量 $H$ 不含时的体系，若 $A$ 与 $H$ 对易，$[A,H]=0$，then $\forall\psi$，$\bar A$ 与 $|a_k(t)|^2$（即 $A$ 的测值分布）都不随时间改变。

**例 5**　 If $H$ 不显含 $t$，$[H,H]=0$，故 $H$ 为守恒量，即能量守恒（势场中粒子 $H=\frac{p^2}{2m}+V(\vec r)$）。

**例 6** 自由粒子　 $H=\dfrac{p^2}{2m}$，$[\vec p,H]=0$，故 $\vec p$ 为守恒量。又有 $[\vec l,H]=\vec r\times\vec p\,H-H\,\vec r\times\vec p=0$。

**例 7** 中心力场的粒子　 $H=\dfrac{p^2}{2m}+V(r)$，

$$
[\vec l,p^2]=0,\qquad [\vec l,V(r)]=0,
$$

then $[\vec l,H]=0$，故 $\vec l$ 也为守恒量。

$$
\hat l_x=i\hbar\Big(\sin\varphi\frac{\partial}{\partial\theta}+\cot\theta\cos\varphi\frac{\partial}{\partial\varphi}\Big),\quad \hat l_y=i\hbar\Big(-\cos\varphi\frac{\partial}{\partial\theta}+\cot\theta\sin\varphi\frac{\partial}{\partial\varphi}\Big),\quad \hat l_z=-i\hbar\frac{\partial}{\partial\varphi}
$$

**Note**

1.  守恒量 $\neq$ 本征态（$\neq$ 定态 $=$ 能量本征态）。初条件为本征态 $\to$ 之后均为本征态（其量子数称为**好量子数**（good quantum number））； 初条件为非本征态 $\to$ 之后均为非本征态，但 $\bar A$ 和 $|a_k(t)|^2$ 不变。

2.  各守恒量并非可同时取确定值。e.g. 中心力场中的粒子，$\vec l$ 三分量均为守恒量；但由于 $l_x,l_y,l_z$ 不对易， $[\hat l_\alpha,\hat l_\beta]=\varepsilon_{\alpha\beta\gamma}i\hbar\hat l_\gamma$，故一般无法同时取确定值。

力学量 $\backslash$ 量子态；定态（本征态）；非定态。

守恒量；不变；不变。

非守恒量；不变；需研究。

守恒量一行、定态一列：平均值、测值概率分布都不变；非守恒量 $\times$ 非定态：需研究平均值和概率分布随时间的变化。

### 4.1.2　能级简并与守恒量的关系

Q：(a) 能级是否简并？(b) 能级简并情况下如何标记各简并态？

> **【Thm】**
>
> if 体系有两个彼此不对易的守恒量 $F,G$（$[F,H]=0$，$[G,H]=0$），但 $[F,G]\neq0$，then 体系能级一般是简并的。

$[F,H]=0\Rightarrow F$ 与 $H$ 可以有共同本征函数 $\psi$：

$$
\hat H\psi=E\psi,\qquad \hat F\psi=F'\psi .
$$

$[G,H]=0\Rightarrow$

$$
\hat H\hat G\psi=\hat G\hat H\psi=\hat GE\psi=E\hat G\psi,\qquad\text{即}\quad \hat H(\hat G\psi)=E(\hat G\psi)
$$

（$\psi$ 与 $\hat G\psi$ 均为 $\hat H$ 的本征值为 $E$ 的本征态）。

then Q：$\hat G\psi$ 与 $\psi$ 是否为同一量子态？若是，则可能本征值为 $E$ 的能级不简并；若不是，则 $E$ 能级简并。

目前用了 $[F,H]=0$、$[G,H]=0$ 条件。由 $[F,G]\neq0$，用 $\hat F$ 来检验（因为 $\psi$ 为 $F$ 和 $H$ 的共同本征态）（检验 $\hat F(\hat G\psi)\overset{?}{=}F'(\hat G\psi)$）：

$$
\hat F(\hat G\psi)\neq\hat G\hat F\psi=\hat GF'\psi=F'(\hat G\psi),
$$

故 $\psi$ 与 $\hat G\psi$ 不是同一量子态，但 $\psi$ 与 $\hat G\psi$ 均为 $H$ 的本征值为 $E$ 的本征态，因此 $E$ 能级简并。

> **【Cor】**
>
> 若体系有一个守恒量 $F$（$[H,F]=0$），而体系的某个能级不简并（即对应于某能量本征值 $E$ 仅有一个本征态 $\psi_E$，$\hat H\psi_E=E\psi_E$），then $\psi_E$ 必为 $F$ 的本征态。

因为

$$
\hat H(\hat F\psi_E)=\hat F\hat H\psi_E=\hat FE\psi_E=E(\hat F\psi_E),
$$

then $\hat F\psi_E$ 也为 $\hat H$ 的本征值为 $E$ 的本征态。但由假设 $E$ 能级不简并，then $\hat F\psi_E$ 与 $\psi_E$ 线性相关，即 $\hat F\psi_E=F'\psi_E$。

**例 8**　 一维谐振子势 $V(x)=\frac12m\omega^2x^2$ 中，能级不简并，而空间反射 $\hat P$ 为守恒量，$\hat P\psi(x)=\psi(-x)$，有 $[P,H]=0$， 故能量本征态 $\psi_E$ 也为 $\hat P$ 的本征态（$\hat P\psi(x)=P'\psi(-x)$；$P'=1$ 偶宇称，$P'=-1$ 奇宇称），$\Rightarrow\psi_E$ 有确定宇称。 事实上 $P\psi_n(x)=\psi_n(-x)=(-1)^n\psi_n(x)$，宇称为 $(-1)^n$。

> **【Summary】**
>
> 以上定理 $\Rightarrow$ 体系的守恒量总与某种对称性相联系，而能级简并一般与体系的某种对称性相联系。

共同本征态的引入 $\Rightarrow$ 消除简并态的正交性问题。

e.g. 平面转子、一维自由粒子处理简并态问题 $\Rightarrow$ 正交化 $\Leftarrow$ Gram–Schmidt；$\uparrow$ 其他力学量，共同本征态。

更普遍的，when 能级简并，根据体系对称性分析 $\Rightarrow$ 找守恒量 $F$，then 有 $[F,H]=0$；再要求能量本征态 $\psi_E$ 同时也是包含 $H$ 在内的 CSCCO 的共同本征态 $\Rightarrow$ Final Goal：标记清楚各简并态。

### 位力（virial）定理

when 体系定态（无论是否守恒量，$\bar F$ 不变），关于平均值随时间变化，有 virial 定理。

$V(\vec r)$ 势场中，$\hat H=\dfrac{p^2}{2m}+V(\vec r)$，

$$
\begin{aligned} i\hbar\frac{d}{dt}\overline{(\vec r\cdot\vec p)}&=\overline{[\vec r\cdot\vec p,H]}=\frac{1}{2m}\overline{[\vec r\cdot\vec p,p^2]}+\overline{[\vec r\cdot\vec p,V(\vec r)]}\\ &=\frac{1}{2m}\big(2i\hbar\,\overline{p^2}\big)+\big(-i\hbar\,\overline{\vec r\cdot\nabla V}\big) =i\hbar\Big(\frac1m\overline{p^2}-\overline{\vec r\cdot\nabla V}\Big). \end{aligned}
$$

$$
\begin{aligned}\bar A&=(\psi(t),A\psi(t)),\\ \frac{d}{dt}\bar A(t)&=\Big(\frac{H\psi}{i\hbar},A\psi\Big)+\Big(\psi,A\frac{H\psi}{i\hbar}\Big)+\Big(\psi,\frac{\partial A}{\partial t}\psi\Big) =\frac{1}{i\hbar}(\psi,[A,H]\psi)+\overline{\frac{\partial A}{\partial t}}=\frac{1}{i\hbar}\overline{[A,H]}\end{aligned}
$$

（系数移出需取共轭；由 $A=\vec r\cdot\vec p$ 与 $t$ 无关，$\partial A/\partial t=0$。）

**补充 \#**

$$
\begin{aligned} [\vec r\cdot\vec p,p^2]\psi&=\big(\vec r\cdot(-i\hbar\nabla)\big)(-\hbar^2\nabla^2)\psi-(-\hbar^2\nabla^2)\big(\vec r\cdot(-i\hbar\nabla)\big)\psi\\ &=i\hbar^3\big[(\vec r\cdot\nabla)(\nabla^2)\psi-(\nabla^2)(\vec r\cdot\nabla)\psi\big], \end{aligned}
$$

$$
\vec r\cdot\nabla\psi=x\frac{\partial\psi}{\partial x}+y\frac{\partial\psi}{\partial y}+z\frac{\partial\psi}{\partial z},
$$

$$
\begin{aligned} \nabla^2\big((\vec r\cdot\nabla)\psi\big)&=\frac{\partial^2}{\partial x^2}\Big(x\frac{\partial\psi}{\partial x}+y\frac{\partial\psi}{\partial y}+z\frac{\partial\psi}{\partial z}\Big) +\frac{\partial^2}{\partial y^2}\Big(x\frac{\partial\psi}{\partial x}+y\frac{\partial\psi}{\partial y}+z\frac{\partial\psi}{\partial z}\Big)\\ &\quad+\frac{\partial^2}{\partial z^2}\Big(x\frac{\partial\psi}{\partial x}+y\frac{\partial\psi}{\partial y}+z\frac{\partial\psi}{\partial z}\Big), \end{aligned}
$$

$$
\begin{aligned} \frac{\partial^2}{\partial x^2}\Big(x\frac{\partial\psi}{\partial x}+y\frac{\partial\psi}{\partial y}+z\frac{\partial\psi}{\partial z}\Big) &=\frac{\partial}{\partial x}\Big(\frac{\partial}{\partial x}\Big(x\frac{\partial\psi}{\partial x}+y\frac{\partial\psi}{\partial y}+z\frac{\partial\psi}{\partial z}\Big)\Big)\\ &=\frac{\partial}{\partial x}\Big(\frac{\partial\psi}{\partial x}+x\frac{\partial^2\psi}{\partial x^2}+y\frac{\partial^2\psi}{\partial x\partial y}+z\frac{\partial^2\psi}{\partial x\partial z}\Big)\\ &=\underbrace{\frac{\partial^2}{\partial x^2}+\frac{\partial^2}{\partial x^2}}_{\text{left}}+x\frac{\partial^3}{\partial x^3}+y\frac{\partial^3}{\partial x^2\partial y}+z\frac{\partial^3}{\partial x^2\partial z}, \end{aligned}
$$

$$
(\vec r\cdot\nabla)(\nabla^2\psi)=\Big(x\frac{\partial}{\partial x}+y\frac{\partial}{\partial y}+z\frac{\partial}{\partial z}\Big)\Big(\frac{\partial^2}{\partial x^2}+\frac{\partial^2}{\partial y^2}+\frac{\partial^2}{\partial z^2}\Big)
$$

$$
=x\frac{\partial^3}{\partial x^3}+y\frac{\partial^3}{\partial y\partial x^2}+z\frac{\partial^3}{\partial z\partial x^2}+\cdots
$$

综上

$$
[\vec r\cdot\vec p,p^2]\psi=(-2\nabla^2\psi)\,i\hbar^3=-2i\hbar^3\nabla^2\psi=2i\hbar\,p^2\psi,\qquad\text{即}\quad [\vec r\cdot\vec p,p^2]=2i\hbar\,p^2 .
$$

$$
\begin{aligned} [\vec r\cdot\vec p,V(\vec r)]&=-i\hbar(\vec r\cdot\nabla)V(\vec r)+i\hbar V(\vec r)(\vec r\cdot\nabla)\\ &=-i\hbar\,\vec r\cdot(\nabla V+V\nabla)+i\hbar V(\vec r\cdot\nabla)=-i\hbar\,\vec r\cdot\nabla V\qquad\# \end{aligned}
$$

而对于定态，

$$
\frac{d}{dt}\overline{\vec r\cdot\vec p}=0=i\hbar\Big(\frac1m\overline{p^2}-\overline{\vec r\cdot\nabla V}\Big),
$$

> **【位力定理（定态）】**
> 
> $$\frac1m\overline{p^2}=\overline{\vec r\cdot\nabla V},\qquad\text{即}\quad 2\bar T=\overline{\vec r\cdot\nabla V}$$
>

Q：厄米化的 $\vec r\cdot\vec p$ $\Rightarrow$ $\frac12(\vec r\cdot\vec p+\vec p\cdot\vec r)$ $\,=\vec r\cdot\vec p-\frac{3i\hbar}{2}$。

$$
\begin{aligned} i\hbar\frac{d}{dt}\overline{\Big(\tfrac12(\vec r\cdot\vec p+\vec p\cdot\vec r)\Big)}&=\overline{\Big[\tfrac12(\vec r\cdot\vec p+\vec p\cdot\vec r),H\Big]} =\frac12\big([\vec r\cdot\vec p,H]+[\vec p\cdot\vec r,H]\big),\\ [\vec p\cdot\vec r,H]&=\frac{1}{2m}[\vec p\cdot\vec r,p^2]+[\vec p\cdot\vec r,V(\vec r)], \end{aligned}
$$

$$
\begin{aligned} [\vec p\cdot\vec r,p^2]&=(-i\hbar\nabla\cdot\vec r)(-\hbar^2\nabla^2)-(-\hbar^2\nabla^2)(-i\hbar\nabla\cdot\vec r)\\ &=\big(-i\hbar(\vec r\cdot\nabla+3)\big)(-\hbar^2\nabla^2)-(-\hbar^2\nabla^2)\big(-i\hbar(\vec r\cdot\nabla+3)\big)\\ &=[\vec r\cdot\vec p,p^2], \end{aligned}
$$

$$
[\vec p\cdot\vec r,V(\vec r)]=\big(-i\hbar(\vec r\cdot\nabla+3)\big)V-V\big(-i\hbar(\vec r\cdot\nabla+3)\big)=[\vec r\cdot\vec p,V(\vec r)]=-i\hbar\,\vec r\cdot\nabla V .
$$

于是

$$
i\hbar\frac{d}{dt}\overline{\Big(\tfrac12(\vec r\cdot\vec p+\vec p\cdot\vec r)\Big)}=\overline{\Big[\tfrac12(\vec r\cdot\vec p+\vec p\cdot\vec r),H\Big]}=\frac12\big([\vec r\cdot\vec p,H]+[\vec p\cdot\vec r,H]\big)=0
$$

无法证明位力定理。

**练习：**$V(\vec r)$ 为 $x,y,z$ 的 $n$ 次齐次函数，$V(c\vec r)=c^nV(\vec r)$。

1.  谐振子势 $V(r)=\frac12m\omega^2r^2$：$\vec r\cdot\nabla V=2V$，then $2\bar V=2\bar T$。

2.  Coulomb $V(r)=\dfrac{\alpha}{r}$：$\nabla V=-\dfrac{\alpha}{r^2}\vec e_r$，$\vec r\cdot\nabla V=-1V$，$-\bar V=2\bar T$。

3.  $\delta$ 势 $V(r)=\delta(r)$：$\vec r\cdot\nabla V=-V$，$-\bar V=2\bar T$。

![图 1](/posts/quantum-mechanics-note-2/fig_1.png)

### 4.2　波包的运动：Ehrenfest Thm

质量 $m$ 的粒子在势场 $V(\vec r)$ 中运动，用波包 $\psi(\vec r,t)$ 描述；$\psi(\vec r,t)$ 必为非定态。 因为处于定态的粒子在空间的概率密度 $|\psi(\vec r,t)|^2$ 是不随时间变化的（否则 $\bar{\vec r}$ 为定值）。

粒子的 Hamilton 量 $H=\dfrac{p^2}{2m}+V(\vec r)$。由于 $\partial\vec r/\partial t=0$，

$$
\frac{d}{dt}\bar{\vec r}=\frac{1}{i\hbar}\overline{[\vec r,H]}=\frac{\bar{\vec p}}{m},
$$

（$\partial\nabla/\partial t=0$）

$$
\frac{d}{dt}\bar{\vec p}=\frac{1}{i\hbar}\overline{[\vec p,H]}=-\overline{\nabla V}=\overline{\vec F(\vec r)} .
$$

\# 补充：

$$
\begin{aligned}&[\vec r,H]=\Big[\vec r,\frac{p^2}{2m}\Big]+\underbrace{[\vec r,V(\vec r)]}_{=0}=\frac{1}{2m}[\vec r,\hat p\hat p]=\frac{1}{2m}\big(p[r,p]+[r,p]p\big),\\ &[r,p]=-i\hbar(\vec r\nabla-\nabla\vec r)=i\hbar,\qquad\text{then }[\vec r,H]=\frac{i\hbar}{m}\vec p\ \ \#\end{aligned}
$$

\# 补充 2：

$$
[\vec p,H]=\Big[\vec p,\frac{p^2}{2m}\Big]+[\vec p,V(\vec r)]=0+(-i\hbar\nabla)V-V(-i\hbar\nabla)=-i\hbar\nabla V\ \ \#
$$

它们与经典粒子运动的正则方程相似：

$$
\frac{d\vec r}{dt}=\frac{\vec p}{m},\qquad \frac{d\vec p}{dt}=-\nabla V .
$$

由 $\frac{d}{dt}\bar{\vec r}=\frac{\bar{\vec p}}{m}$，$\frac{d}{dt}\bar{\vec p}=\overline{\vec F(\vec r)}$，then

> **【Ehrenfest Thm】**
> 
> $$m\frac{d^2\bar{\vec r}}{dt^2}=\overline{\vec F(\vec r)}$$
>

与经典 Newton 方程相似。但仅当 $\overline{F(\vec r)}$ 近似为 $F(\bar{\vec r})$ 时，波包中心运动规律才与经典粒子相同。

Q：什么时候可以这样近似？

A. 波包很窄，波包大小与粒子大小相当；$V(r)$ 空间变化很缓慢。波包还会扩散！$\to$ 与波包宽窄 & 粒子质量能量有关。

一维：在波包中心作 Taylor 展开，$\xi=x-x_c$，$\bar\xi=0$，$\bar x=x_c$：

$$
\frac{\partial V}{\partial x}=\frac{\partial V(x_c)}{\partial x_c}+\xi\frac{\partial^2V(x_c)}{\partial x_c^2}+\frac12\xi^2\frac{\partial^3V(x_c)}{\partial x_c^3}+\cdots
$$

$$
-\overline{F(x)}=\overline{\frac{\partial V}{\partial x}}=\frac{\partial V(x_c)}{\partial x_c}+\frac12\overline{\xi^2}\frac{\partial^3V(x_c)}{\partial x_c^3}+\cdots
$$

仅当 $\Big|\dfrac12\overline{\xi^2}\dfrac{\partial^3V(x_c)}{\partial x_c^3}\Big|\ll\Big|\dfrac{\partial V(x_c)}{\partial x_c}\Big|$ 时， $\overline{F(x)}=-\overline{(\partial V(x)/\partial x)}$ 才可近似代之为 $F(x_c)=-\partial V(x_c)/\partial x_c$，then 与 Newton 方程一致。

$\Rightarrow$ 要求 $\Big|\dfrac12\overline{\xi^2}\dfrac{\partial^3V(x_c)}{\partial x_c^3}\Big|\ll\Big|\dfrac{\partial V(x_c)}{\partial x_c}\Big|$ 条件在整个运动过程中成立 $\Rightarrow$ (1) 波包很窄，扩散不厉害；(2) $V$ 变化缓慢。

Specially, when $V(x)=a+bx+cx^2$，$\dfrac{\partial^3V}{\partial x^3}=0$ $\Rightarrow$ $\Big|\frac12\overline{\xi^2}\frac{\partial^3V(x_c)}{\partial x_c^3}\Big|\ll\Big|\frac{\partial V(x_c)}{\partial x_c}\Big|$ 自动满足！！故在此势场中粒子运动类似经典粒子。

**例 9** $\alpha$ 粒子对原子的散射

$$
\begin{aligned} &\alpha\text{ 粒子 } E_\alpha\sim5\,\text{MeV}\ \Rightarrow\ p_\alpha\sim\sqrt{2m_\alpha E_\alpha}\sim10^{-14}\,\text{g}\cdot\text{cm}\cdot\text{s}^{-1},\qquad \text{原子半径 } a\sim10^{-10}\,\text{m},\\ &\alpha\text{ 粒子穿越时间 }\ \delta t\sim\frac{a}{v_\alpha}=\frac{m_\alpha a}{p_\alpha},\qquad \text{波包扩散 }\ \delta x\sim\Delta v_\alpha\cdot\delta t=\frac{\Delta p}{m_\alpha}\cdot\frac{m_\alpha a}{p_\alpha}=a\Big(\frac{\Delta p}{p_\alpha}\Big). \end{aligned}
$$

若可以近似用轨道描述，then $\dfrac{\Delta p}{p_\alpha}\ll1$：

$$
\Delta p\sim\frac{\hbar}{\Delta x}\sim\frac{\hbar}{a}\sim10^{-19}\,\text{g}\cdot\text{cm}\cdot\text{s}^{-1},\qquad \frac{\Delta p}{p_\alpha}\sim10^{-5}\ll1 ,
$$

确实成立！$\alpha$ 粒子散射可近似用轨道描述。

但对于 $E_e\sim100\,\text{eV}$ 的电子，$p_e\sim\sqrt{2m_eE_e}\sim5.4\times10^{-19}\,\text{g}\cdot\text{cm}\cdot\text{s}^{-1}$，$p_e\sim\Delta p$，用轨道描述不再恰当。

### 4.3　Schrödinger 图像 & Heisenberg 图像

迄今：力学量变化 $\Longrightarrow$ $\psi$ 的变化（算符 $A$ 本身不变）。$\psi(t)$ 随时间演化遵守 Schrödinger Equation：

$$
i\hbar\frac{\partial}{\partial t}\psi(t)=H\psi(t),\qquad \frac{d}{dt}\bar A(t)=\frac{1}{i\hbar}\overline{[A,H]} .
$$

这是 **Schrödinger 图像**（Schrödinger picture）（表象）。其他表示方法：**Heisenberg 图像**（Heisenberg picture）。

由 $i\hbar\frac{\partial}{\partial t}\psi(t)=H\psi(t)$，$\psi(t)$ 的解形式上可表示为

$$
\psi(t)=U(t,0)\,\psi(0),
$$

故

$$
i\hbar\frac{\partial}{\partial t}U(t,0)\psi(0)=HU(t,0)\psi(0).
$$

又由 $\psi(0)$ 可任取，故

$$
i\hbar\frac{\partial}{\partial t}U(t,0)=HU(t,0) .
$$

由初条件，$U(t,0)=e^{-iHt/\hbar}$。$U(t,0)$ 可视为将 $\psi(0)$ 变为 $\psi(t)$ 的一个连续变换，有

$$
U(t,0)^\dagger U(t,0)=U(t,0)U(t,0)^\dagger=I ,
$$

即 $U(t,0)$ 为**幺正变换**（unitary transformation），从而保证 $(\psi(t),\psi(t))=(\psi(0),\psi(0))$。

$$
\begin{aligned} \bar A(t)&=(U(t,0)\psi(0),AU(t,0)\psi(0))=(\psi(0),U(t,0)^\dagger AU(t,0)\psi(0))=(\psi(0),A(t)\psi(0)),\\ A(t)&=U(t,0)^\dagger A\,U(t,0), \end{aligned}
$$

则 $\bar A(t)$ 的变化由算符的变化 $A(t)$ 来承担，不由态函数（态矢）变化承担；态矢保持 $\psi(0)$ 不变。此即 Heisenberg 图像。

**算符 $A(t)$ 随时间变化**

$$
\frac{d}{dt}A(t)=\Big(\frac{d}{dt}U(t,0)^\dagger\Big)AU(t,0)+U(t,0)^\dagger A\Big(\frac{d}{dt}U(t,0)\Big),
$$

$$
U(t,0)=e^{-iHt/\hbar},\qquad U^\dagger(t,0)=e^{iHt/\hbar},
$$

$$
\frac{d}{dt}\big(e^{-iHt/\hbar}\big)=\frac{1}{i\hbar}HU(t,0),\qquad \frac{d}{dt}\big(e^{iHt/\hbar}\big)=-\frac{1}{i\hbar}U(t,0)^\dagger H ,
$$

$$
\begin{aligned} \frac{d}{dt}A(t)&=\frac{1}{i\hbar}\big(-U(t,0)^\dagger HAU(t,0)+U(t,0)^\dagger AHU(t,0)\big)\\ &=\frac{1}{i\hbar}\big(-U^\dagger HUU^\dagger AU+U^\dagger AUU^\dagger HU\big)\qquad(\text{由于 }U^\dagger U=I)\\ &=\frac{1}{i\hbar}\big(-HA(t)+A(t)H\big)\qquad(U^\dagger HU=H)\\ &=\frac{1}{i\hbar}[A(t),H], \end{aligned}
$$

> **【Heisenberg 方程】**
> 
> $$\frac{d}{dt}A(t)=\frac{1}{i\hbar}[A(t),H]$$
>
> 称为 Heisenberg 方程，描述 $A(t)$ 随时间的变化。
>

> **【Summary】**
>
> <strong>Schrödinger 图像：</strong>态矢随时间变化，遵守 Schrödinger 方程 $i\hbar\frac{\partial}{\partial t}\psi(t)=H\psi(t)$；算符则不随时间变化。 故一组 CSCO 的共同本征态（作为一个表象的完整基）也不随时间变化，故任何一个力学量在此基矢间的矩阵元不变；态矢在这些基矢上的投影则会变。
>
> <strong>Heisenberg 图像：</strong>态矢本身不变。故一组 CSCO 的共同本征态（作为一个表象的完整基）**会随时间变化**，故任何一个力学量在此基矢间的矩阵元**会变化**。

用已知的用算符 $\hat A$ 表示的力学量推导 Heisenberg 图像中的 $A(t)$：$A(t)\sim\hat A,\,t$。

**例 10** 自由粒子　 $H=\dfrac{p^2}{2m}$，$[p,H]=0$，$p$ 为守恒量，then $p(t)=p(0)=p$。但

$$
\frac{d}{dt}r(t)=\frac{1}{i\hbar}[r(t),H]=\frac{1}{i\hbar}e^{iHt/\hbar}[r,p^2/2m]e^{-iHt/\hbar}=e^{iHt/\hbar}\frac pme^{-iHt/\hbar}=\frac pm ,
$$

故

$$
r(t)=r(0)+\frac pm\,t .
$$

**例 11** 一维谐振子　 $H=\dfrac{p^2}{2m}+\dfrac12m\omega^2x^2$，

$$
x(t)=e^{iHt/\hbar}xe^{-iHt/\hbar},\qquad p(t)=e^{iHt/\hbar}pe^{-iHt/\hbar},
$$

$$
\frac{d}{dt}x(t)=\frac{1}{i\hbar}e^{iHt/\hbar}[x,H]e^{-iHt/\hbar}=\frac{p(t)}{m},\qquad \frac{d}{dt}p(t)=\frac{1}{i\hbar}e^{iHt/\hbar}[p,H]e^{-iHt/\hbar}=-m\omega^2x(t),
$$

$$
\Rightarrow\ \frac{d^2}{dt^2}x(t)=\frac1m\frac{d}{dt}p(t)=-\omega^2x(t)\ \Rightarrow\ x(t)=c_1\cos\omega t+c_2\sin\omega t,
$$

$$
p(t)=m\frac{d}{dt}(x(t))=-m\omega c_1\sin\omega t+m\omega c_2\cos\omega t ,
$$

$x(0)=c_1=x$，$p(0)=m\omega c_2=p$，

$$
\Rightarrow\quad x(t)=x\cos\omega t+\frac{p}{m\omega}\sin\omega t,\qquad p(t)=p\cos\omega t-m\omega x\sin\omega t .
$$

### 4.4　守恒量与对称性的关系

$$
i\hbar\frac{\partial}{\partial t}\psi=H\psi
$$

线性变换 $Q$（$\exists Q^{-1}$，不依赖于时间）：$\psi\to\psi'=Q\psi$。

体系对 $Q$ 变换的不变性 $\Rightarrow$ 体现为 $\psi'$、$\psi$ 均满足相同的运动方程：

$$
\begin{aligned} &\Rightarrow\ i\hbar\frac{\partial}{\partial t}\psi'=H\psi'\ \Rightarrow\ i\hbar\frac{\partial}{\partial t}Q\psi=HQ\psi \ \Rightarrow\ Q^{-1}\Big(i\hbar\frac{\partial}{\partial t}Q\psi\Big)=Q^{-1}HQ\psi\\ &\Rightarrow\ i\hbar\frac{\partial}{\partial t}(Q^{-1}Q\psi)=i\hbar\frac{\partial}{\partial t}\psi=Q^{-1}HQ\psi\qquad\text{（}Q\text{ 线性，不含时）} \end{aligned}
$$

与 $i\hbar\frac{\partial}{\partial t}\psi=H\psi$ 对比 $\Rightarrow$ $H=Q^{-1}HQ$ $\Rightarrow$ $QH=HQ$ $\Rightarrow$ $[Q,H]=0$。

此为体系（Hamilton 量）在变换 $Q$ 下的不变性的数学表达。

满足 $[Q,H]=0$ 的变换 $Q$，称为体系的**对称性变换**（symmetry transformation）。

要求概率守恒 $(\psi',\psi')=(Q\psi,Q\psi)=(\psi,Q^\dagger Q\psi)=(\psi,\psi)$ $\Rightarrow$ $Q$ 为幺正算符，$QQ^\dagger=Q^\dagger Q=I$。

对于连续变换，令 $Q=I+i\varepsilon F$，$\varepsilon\to0^+$：

$$
Q^\dagger Q=(I-i\varepsilon F^\dagger)(I+i\varepsilon F)=I+i\varepsilon(F-F^\dagger)+O(\varepsilon^2)=I ,
$$

then $F^\dagger=F$。$F$ 为厄米算符，称为 $Q$ 的**无穷小算符**（infinitesimal generator）。

$$
[Q,H]=0\ \Rightarrow\ [I+i\varepsilon F,H]=i\varepsilon(FH-HF)=0\ \Rightarrow\ [F,H]=0 .
$$

> **【对称性与守恒量】**
>
> $F$ 就是体系的一个守恒量。

**平移不变性 & 动量守恒**

体系沿 $x$ 方向无穷小位移 $x\to x'=x+\delta x$；体系波函数变化 $\psi\to\psi'\equiv D\psi$，$\psi'(x)=\psi(x-\delta x)$。

![图 2](/posts/quantum-mechanics-note-2/fig_2.png)

then $\psi'(x')=\psi'(x+\delta x)=\psi(x)$。又由 $\psi'(x)=D\psi(x)$，

$$
\psi'(x')=D\psi(x')=D\psi(x+\delta x)=\psi(x)
$$

$$
\Rightarrow\ D\psi(x)=\psi(x-\delta x)\overset{\text{Taylor}}{=}\psi(x)-\delta x\frac{\partial\psi}{\partial x}+\cdots =\sum_{k=0}^{\infty}\frac{(-\delta x)^k}{k!}\Big(\frac{\partial}{\partial x}\Big)^k\psi(x)=\exp\Big[-\delta x\frac{\partial}{\partial x}\Big]\psi(x).
$$

那么向右平移 $\delta x$ 的算符为

$$
D_{\delta x}=D(\delta x)=\exp\Big[-\delta x\frac{\partial}{\partial x}\Big]=\exp[-i\delta x\,\hat p_x/\hbar]\qquad\Big(\hat p_x=-i\hbar\frac{\partial}{\partial x}\Big)
$$

三维空间无穷小位移 $\vec r\to\vec r'=\vec r+\delta\vec r$：

$$
D(\delta\vec r)=\exp[-i\delta\vec r\cdot\vec p/\hbar]=D_x(\delta x)D_y(\delta y)D_z(\delta z)=\prod_{\alpha=x,y,z}\exp[-i\delta\alpha\,\hat p_\alpha/\hbar],\qquad \vec p=-i\hbar\nabla .
$$

if 体系对于平移具有不变性，then $[D,H]=0$ $\Leftrightarrow[F,H]=0\Leftrightarrow F$ 守恒。应用到无穷小平移 $D=1-i\delta\vec r\cdot\vec p/\hbar$， 则 $Q=D=I+i\varepsilon F$（考虑极小的变换）：

$$
\varepsilon=|\delta\vec r|/\hbar,\qquad F=-\frac{\delta\vec r\cdot\vec p}{|\delta\vec r|}=-\vec e\cdot\vec p,\qquad [F,H]=0
$$

$\Rightarrow$ $\vec e$ 任取，任何方向 $p$ 分量守恒，故 $\vec p$ 守恒。

**空间旋转对称性 & 角动量守恒**

先考虑体系绕 $z$ 轴转过无穷小角度 $\delta\varphi$：

$$
\begin{aligned} &\varphi\to\varphi'=\varphi+\delta\varphi,\qquad \psi\to\psi'\equiv R\psi,\qquad \psi'(\varphi')=\psi'(\varphi+\delta\varphi)=\psi(\varphi)\\ \Rightarrow\ &R\psi(\varphi+\delta\varphi)=\psi(\varphi)\\ \Rightarrow\ &R\psi(\varphi)=\psi(\varphi-\delta\varphi)=\sum_{k=0}^{\infty}\frac{1}{k!}\Big(-\delta\varphi\frac{\partial}{\partial\varphi}\Big)^k\psi=\exp\Big[-\delta\varphi\frac{\partial}{\partial\varphi}\Big]\psi(\varphi)\\ \Rightarrow\ &R(\delta\varphi)=\exp\Big[-\delta\varphi\frac{\partial}{\partial\varphi}\Big]=\exp[-i\delta\varphi\,\hat l_z/\hbar],\qquad \hat l_z=-i\hbar\frac{\partial}{\partial\varphi} . \end{aligned}
$$

考虑三维空间中 $\hat n$ 方向的无穷小位矢：

$$
\vec r\to\vec r'=\vec r+\delta\vec r,\qquad \delta\vec r=\delta\vec\varphi\times\vec r=\delta\varphi\,\hat n\times\vec r ,
$$

$$
\begin{aligned} &\psi\to\psi'\equiv R\psi,\qquad \psi'(\vec r')=\psi(\vec r),\qquad R\psi(\vec r+\delta\vec r)=\psi(\vec r),\\ &R\psi(\vec r)=\psi(\vec r-\delta\vec r)=\psi(\vec r-\delta\varphi\,\vec n\times\vec r) =\psi(\vec r)-\delta\varphi(\vec n\times\vec r)\cdot\nabla\psi(\vec r)+\cdots\qquad\text{多元 Taylor}\\ &\phantom{R\psi(\vec r)}=\exp[-\delta\varphi(\vec n\times\vec r)\cdot\nabla]\,\psi(\vec r)\\ \Rightarrow\ &R(\delta\varphi)=R(\delta\varphi\,\vec n)=\exp[-\delta\varphi(\vec n\times\vec r)\cdot\nabla] =\exp[-i\delta\varphi(\vec n\times\vec r)\cdot\vec p/\hbar]\\ &\phantom{R(\delta\varphi)}=\exp[-i\delta\varphi\,\vec n\cdot(\vec r\times\vec p)/\hbar]=\exp[-i\delta\varphi\,\vec n\cdot\vec l/\hbar]. \end{aligned}
$$

$\delta\varphi\to0$：$R=1-i\delta\varphi\,\vec n\cdot\vec l/\hbar$，则 $[\vec l,H]=0$，角动量守恒。

$$
\psi^S_{n_1\cdots n_N}(q_1,\cdots,q_N)=\sqrt{\frac{\prod_i n_i!}{N!}}\sum_P P\big[\varphi_{k_1}(q_1)\cdots\varphi_{k_N}(q_N)\big]
$$

e.g. $N=3$ 体系：

1.  $\displaystyle\psi^S_{111}(q_1,q_2,q_3)=\frac{1}{\sqrt{3!}}\big[1+P_{23}P_{31}+P_{12}P_{23}+P_{23}+P_{31}+P_{12}\big]\big[\varphi_1(q_1)\varphi_2(q_2)\varphi_3(q_3)\big]$，这种对称态仅有一个。

2.  $\displaystyle\psi^S_{210}(q_1,q_2,q_3)=\frac{1}{\sqrt3}\big[\varphi_1(q_1)\varphi_1(q_2)\varphi_2(q_3)+\varphi_1(q_1)\varphi_1(q_3)\varphi_2(q_2)+\varphi_1(q_2)\varphi_1(q_3)\varphi_2(q_1)\big]$，这种对称态共有 6 个。

3.  $n_1=3$，$n_2=n_3=0$：$\psi^S_{300}(q_1,q_2,q_3)=\varphi_1(q_1)\varphi_1(q_2)\varphi_1(q_3)$。

### 4.5　全同粒子体系与波函数的交换对称性

**4.5.1　交换对称性**

同一类粒子：**全同粒子**（identical particles）。该概念与粒子态的量子化有本质联系。

同类粒子组成的多体系：任何可观测量，特别是 Hamilton 量，对于任何两个粒子交换是不变的——**交换对称性**（exchange symmetry）。

e.g. He 中的双电子：

$$
H=\frac{p_1^2}{2m}+\frac{p_2^2}{2m}-\frac{2e^2}{r_1}-\frac{2e^2}{r_2}+\frac{e^2}{|\vec r_1-\vec r_2|},
$$

$P_{12}HP_{12}^{-1}=H$，$P_{12}$ 为交换算符，即 $[P_{12},H]=0$。 全同粒子体系对粒子交换有一定对称性。

忽略相互作用，构造交换对称性波函数（有相互作用可以用它们展开）。

波函数 $\psi(q_1,\cdots,q_i,\cdots,q_j,\cdots,q_N)$，$q_i$：坐标。

$$
P_{ij}\psi(q_1,\cdots,q_i,\cdots,q_j,\cdots,q_N)\equiv\psi(q_1,\cdots,q_j,\cdots,q_i,\cdots,q_N),
$$

$P_{ij}\psi$ 与 $\psi$ 同一量子态，then $P_{ij}\psi=C\psi$，$P_{ij}^2\psi=C^2\psi=\psi$ $\Rightarrow$ $C=\pm1$，$P_{ij}$ 仅有 $\pm1$ 两个本征值。

then 全同粒子系必须有 $P_{ij}\psi=+\psi$ 或 $P_{ij}\psi=-\psi$，$\forall i\neq j$：

$$
P_{ij}\psi=\psi\quad\text{对称波函数},\qquad P_{ij}\psi=-\psi\quad\text{反对称波函数}.
$$

由于 $[P_{ij},H]=0$，$P_{ij}$ 均为守恒量；又有 $P_{ij}$ 地位相同 $\Rightarrow$ $P_{ij}$ 共同本征态存在：完全对称 / 完全反对称。

实验 $\Rightarrow$ 交换对称性与粒子自旋有关：

Bose 子；Fermi 子。

自旋；$0,1,2\ \hbar$；$\frac12,\frac32,\frac52\ \hbar$。

例；$\pi$ 介子 ($s=0$)，光子 ($s=1$)；电子、质子、中子。

对称；反对称。

“基本粒子”形成的复杂粒子：$\alpha$ 粒子。if 内部不变，全同可适用：

- 奇数个 Fermi 子 $\to$ Fermi 子，e.g. ${}^3_1\mathrm H_2$（氚），${}^3_2\mathrm{He}_1$；

- 偶数个 Fermi 子 / Bose 子 $\to$ Bose 子，e.g. ${}^2_1\mathrm H_1$（氘），${}^4_2\mathrm{He}_2$。

实例：全同双原子分子的转动光谱线强度强弱变化；全同粒子散射截面。

**4.5.2　2-identical particle system**

忽略相互作用，$H=h(q_1)+h(q_2)$，$h(q)$：单粒子 Hamilton 量，$[P_{12},H]=0$。

$h(q)$ 本征方程 $h(q)\varphi_k(q)=\varepsilon_k\varphi_k(q)$。if 一个 $\varphi_{k_1}$ 态、一个 $\varphi_{k_2}$ 态，then

$$
\varphi_{k_1}(q_1)\varphi_{k_2}(q_2)\quad\text{与}\quad\varphi_{k_1}(q_2)\varphi_{k_2}(q_1)
$$

对应能量（两粒子）均为 $\varepsilon_{k_1}+\varepsilon_{k_2}$：**交换简并**（exchange degeneracy）（$\neq$ 交换对称性）。

**Bose 子：交换对称**

1.  $k_1\neq k_2$：

$$
\psi^S_{k_1k_2}(q_1,q_2)=\frac{1}{\sqrt2}\big[\varphi_{k_1}(q_1)\varphi_{k_2}(q_2)+\varphi_{k_1}(q_2)\varphi_{k_2}(q_1)\big]=\frac{1}{\sqrt2}(1+P_{12})\varphi_{k_1}(q_1)\varphi_{k_2}(q_2),
$$

$\frac{1}{\sqrt2}$：归一化因子。

2.  $k_1=k_2=k$：$\psi^S_{kk}(q_1,q_2)=\varphi_k(q_1)\varphi_k(q_2)$。

**Fermi 子：反对称**

$$
\begin{aligned} \psi^A_{k_1k_2}(q_1,q_2)&=\frac{1}{\sqrt2}\big[\varphi_{k_1}(q_1)\varphi_{k_2}(q_2)-\varphi_{k_1}(q_2)\varphi_{k_2}(q_1)\big] =\frac{1}{\sqrt2}\begin{vmatrix}\varphi_{k_1}(q_1) & \varphi_{k_1}(q_2)\\ \varphi_{k_2}(q_1) & \varphi_{k_2}(q_2)\end{vmatrix}\\ &=\frac{1}{\sqrt2}(1-P_{12})\varphi_{k_1}(q_1)\varphi_{k_2}(q_2), \end{aligned}
$$

$k_1=k_2\Rightarrow\psi^A\equiv0$。

> **【Pauli 不相容原理】**
>
> 不允许有两个全同的 Fermi 子处于同一单粒子态。

**例 12**　 两个全同自由粒子，都处于动量本征态。

\(a\) 不涉及交换对称性：

$$
\psi_{k_\alpha k_\beta}(\vec r_1,\vec r_2)=\frac{1}{(2\pi)^3}e^{i(\vec k_\alpha\cdot\vec r_1+\vec k_\beta\cdot\vec r_2)},
$$

$\hbar\vec k_\alpha$、$\hbar\vec k_\beta$ 分别为粒子 1、2 动量。

$$
\vec r=\vec r_1-\vec r_2,\quad \vec R=\tfrac12(\vec r_1+\vec r_2),\quad \vec k=\tfrac12(\vec k_\alpha-\vec k_\beta),\quad \vec K=\vec k_\alpha+\vec k_\beta
$$

$$
\Rightarrow\ \vec r_1=\vec R+\tfrac12\vec r,\quad \vec r_2=\vec R-\tfrac12\vec r,\quad \vec k_\alpha=\tfrac12\vec K+\vec k,\quad \vec k_\beta=\tfrac12\vec K-\vec k \ \Rightarrow\ \psi_{k_\alpha k_\beta}(\vec r_1,\vec r_2)\sim e^{i\vec K\cdot\vec R+i\vec k\cdot\vec r} .
$$

粒子 1、2 交换，$\vec R$ 不变，相对运动部分波函数

$$
\phi_{\vec k}(\vec r)=\frac{1}{(2\pi)^{3/2}}e^{i\vec k\cdot\vec r},
$$

then 在 $(r,r+dr)$ 球壳中找到该粒子的概率为

$$
r^2dr\int|\phi_{\vec k}(\vec r)|^2d\Omega=\frac{4\pi r^2}{(2\pi)^3}dr=(4\pi r^2dr)P(r),\qquad P(r)=\frac{1}{(2\pi)^3}\ \ \text{概率密度}.
$$

\(b\) 交换反对称波函数：$1\leftrightarrow2$，$\vec r\to-\vec r$，反对称相对运动波函数

$$
\begin{aligned} \phi^A_{\vec k}(\vec r)&=\frac{1}{\sqrt2}(1-P_{12})\frac{1}{(2\pi)^{3/2}}e^{i\vec k\cdot\vec r} =\frac{1}{\sqrt2}\frac{1}{(2\pi)^{3/2}}e^{i\vec k\cdot\vec r}-\frac{1}{\sqrt2}\frac{1}{(2\pi)^{3/2}}e^{i\vec k\cdot(-\vec r)} =\frac{i\sqrt2}{(2\pi)^{3/2}}\sin(\vec k\cdot\vec r), \end{aligned}
$$

$$
\begin{aligned} 4\pi r^2P^A(r)\,dr&\equiv r^2dr\int|\phi^A_{\vec k}(\vec r)|^2d\Omega=\frac{2r^2dr}{(2\pi)^3}\int\sin^2(\vec k\cdot\vec r)\,d\Omega\\ &=\frac{2r^2dr}{(2\pi)^3}\int_0^{2\pi}d\varphi\int_0^\pi\sin^2(kr\cos\theta)\sin\theta\,d\theta =\frac{4\pi r^2dr}{(2\pi)^3}\Big[1-\frac{\sin(2kr)}{2kr}\Big], \end{aligned}
$$

$$
P^A(r)=\frac{1}{(2\pi)^3}\Big(1-\frac{\sin(2kr)}{2kr}\Big).
$$

(c) 交换对称波函数：

$$
P^S(r)=\frac{1}{(2\pi)^3}\Big(1+\frac{\sin(2kr)}{2kr}\Big).
$$

![图 3](/posts/quantum-mechanics-note-2/fig_3.png)

$\vec r\to0$ 时，交换反对称概率 $\to0$；$\vec r\to\infty$，三种情况无区别。

**4.5.3　$N$-Fermi System**

$$
\psi^A_{k_1k_2k_3}(q_1,q_2,q_3)=\frac{1}{\sqrt{3!}}\begin{vmatrix}\varphi_{k_1}(q_1)&\varphi_{k_1}(q_2)&\varphi_{k_1}(q_3)\\ \vdots&\vdots&\vdots\end{vmatrix} =\mathcal A\,\varphi_{k_1}(q_1)\varphi_{k_2}(q_2)\varphi_{k_3}(q_3),
$$

$$
\mathcal A=\frac{1}{\sqrt{3!}}\big[I+P_{23}P_{31}+P_{12}P_{23}-P_{23}-P_{31}-P_{12}\big].
$$

推广：

$$
\mathcal A=\frac{1}{\sqrt{N!}}\sum_P\delta_PP,\qquad \delta_P=\begin{cases}1, & \text{偶置换}\\ -1, & \text{奇置换}\end{cases}
$$

$P$：$N$ 个粒子的一个置换。

**4.5.4　$N$-Bose System**

不受 Pauli 原理限制。$n_i$ 个 Bose 子处于 $k_i$ 态（$i=1,2,\cdots,N$），$\sum_{i=1}^Nn_i=N$。波函数

$$
\sum_PP\big[\underbrace{\varphi_{k_1}(q_1)\cdots\varphi_{k_1}(q_{n_1})}_{n_1\text{ 个}}\cdot\underbrace{\varphi_{k_2}(q_{n_1+1})\cdots\varphi_{k_2}(q_{n_1+n_2})}_{n_2\text{ 个}}\cdots\big],
$$

$P$ 指对不同单粒子态的粒子置换，这样的置换共有 $\dfrac{N!}{n_1!\,n_2!\cdots n_N!}$ 个（将 $N$ 分到 $n_1,\cdots,n_N$ 组中）。

## 第 5 章　中心力场

### 5.1.1　角动量守恒与径向方程

$$
H=\frac{p^2}{2\mu}+V(r)=-\frac{\hbar^2}{2\mu}\nabla^2+V(r)
$$

*证明.* （$[\vec l,H]=0$）

$$
[\vec l,p_x^2+p_y^2+p_z^2]=[\hat l_x\vec i+\hat l_y\vec j+\hat l_z\vec k,\ p_x^2+p_y^2+p_z^2],
$$

$$
[\hat l_\alpha,\hat p_\beta]=\varepsilon_{\alpha\beta\gamma}i\hbar p_\gamma,\qquad \sum_\beta[\hat l_\alpha,\hat p_\beta^2]=\sum_\beta\big(p_\beta[\hat l_\alpha,\hat p_\beta]+[\hat l_\alpha,\hat p_\beta]p_\beta\big)=0,
$$

$$
[\vec l,p^2]=0 .
$$

又有 $[\vec l,H]=0$ $\Rightarrow$ $\vec l=\vec r\times\vec p$ 守恒量。$V(r)$ 球对称。 $\square$

$$
\begin{aligned} p^2=-\hbar^2\nabla^2&=-\frac{\hbar^2}{r^2}\frac{\partial}{\partial r}r^2\frac{\partial}{\partial r}+\frac{\vec l^{\,2}}{r^2} =-\hbar^2\Big[\frac{\partial^2}{\partial r^2}+\frac2r\frac{\partial}{\partial r}\Big]+\frac{\vec l^{\,2}}{r^2} =-\frac{\hbar^2}{r}\frac{\partial^2}{\partial r^2}r+\frac{\vec l^{\,2}}{r^2}. \end{aligned}
$$

**能量本征方程**

$$
\Big[\underbrace{-\frac{\hbar^2}{2\mu}\frac1r\frac{\partial^2}{\partial r^2}r}_{\text{径向动能}}+\underbrace{\frac{\vec l^{\,2}}{2\mu r^2}}_{\text{离心势能}}+V(r)\Big]\psi=E\psi
$$

$\vec l$ 各分量均为守恒量，但各分量不对易；由 4.1.2 Thm，体系能级一般简并。

$[\vec l^{\,2},l_\alpha]=0$，可取 CSCCO 为 $(H,\vec l^{\,2},l_z)$。能量本征方程解可取 $(\vec l^{\,2},l_z)$ 本征态（共同本征态）：

$$
\psi(r,\theta,\varphi)=R_l(r)\,Y_{lm}(\theta,\varphi),\qquad l=0,1,2,\cdots,\quad m=l,l-1,\cdots,-l .
$$

**\# Review：$(\vec l^{\,2},l_z)$ 的共同本征态**

$$
\begin{cases} \hat l_x=i\hbar\Big(\sin\varphi\dfrac{\partial}{\partial\theta}+\cot\theta\cos\varphi\dfrac{\partial}{\partial\varphi}\Big)\\[2mm] \hat l_y=i\hbar\Big(-\cos\varphi\dfrac{\partial}{\partial\theta}+\cot\theta\sin\varphi\dfrac{\partial}{\partial\varphi}\Big)\\[2mm] \hat l_z=-i\hbar\dfrac{\partial}{\partial\varphi} \end{cases}
$$

Derivation：

$$
\begin{cases} x=r\sin\theta\cos\varphi\\ y=r\sin\theta\sin\varphi\\ z=r\cos\theta\end{cases}\qquad \begin{cases} r=\sqrt{x^2+y^2+z^2}\\ \theta=\arctan\dfrac{\sqrt{x^2+y^2}}{z}\\ \varphi=\arctan\dfrac yx\end{cases}
$$

$$
\begin{aligned} \hat l_z&=-i\hbar\Big(x\frac{\partial}{\partial y}-y\frac{\partial}{\partial x}\Big)\\ &=-i\hbar\Big[r\sin\theta\cos\varphi\Big(\frac{\partial r}{\partial y}\frac{\partial}{\partial r}+\frac{\partial\theta}{\partial y}\frac{\partial}{\partial\theta}+\frac{\partial\varphi}{\partial y}\frac{\partial}{\partial\varphi}\Big) -r\sin\theta\sin\varphi\Big(\frac{\partial r}{\partial x}\frac{\partial}{\partial r}+\frac{\partial\theta}{\partial x}\frac{\partial}{\partial\theta}+\frac{\partial\varphi}{\partial x}\frac{\partial}{\partial\varphi}\Big)\Big]\\ &=-i\hbar\,r\sin\theta\Big[\cos\varphi\Big(\sin\theta\sin\varphi\frac{\partial}{\partial r}+\frac{r\cos\theta}{r^2}\frac{r\sin\theta\sin\varphi}{r\sin\theta}\frac{\partial}{\partial\theta}+\frac{r\sin\theta\cos\varphi}{r^2\sin^2\theta}\frac{\partial}{\partial\varphi}\Big)\\ &\qquad\qquad-\sin\varphi\Big(\sin\theta\cos\varphi\frac{\partial}{\partial r}+\frac{r\cos\theta}{r^2}\cos\varphi\frac{\partial}{\partial\theta}-\frac{r\sin\theta\sin\varphi}{r^2\sin^2\theta}\frac{\partial}{\partial\varphi}\Big)\Big]\\ &=-i\hbar\frac{\partial}{\partial\varphi} . \end{aligned}
$$

$$
\begin{aligned} \vec l^{\,2}&=\hat l_x\hat l_x+\hat l_y\hat l_y+\hat l_z\hat l_z\\ &=-\hbar^2\Big(\sin\varphi\frac{\partial}{\partial\theta}+\cot\theta\cos\varphi\frac{\partial}{\partial\varphi}\Big)\Big(\sin\varphi\frac{\partial}{\partial\theta}+\cot\theta\cos\varphi\frac{\partial}{\partial\varphi}\Big)\\ &\quad-\hbar^2\Big(-\cos\varphi\frac{\partial}{\partial\theta}+\cot\theta\sin\varphi\frac{\partial}{\partial\varphi}\Big)\Big(-\cos\varphi\frac{\partial}{\partial\theta}+\cot\theta\sin\varphi\frac{\partial}{\partial\varphi}\Big) -\hbar^2\frac{\partial^2}{\partial\varphi^2}\\ &=-\hbar^2\Big[\sin^2\varphi\frac{\partial^2}{\partial\theta^2}+2\sin\varphi\cot\theta\cos\varphi\frac{\partial^2}{\partial\theta\partial\varphi}-\frac{1}{\sin^2\theta}\sin\varphi\cos\varphi\frac{\partial}{\partial\varphi}\\ &\qquad\quad+\cot\theta\cos^2\varphi\frac{\partial}{\partial\theta}+\cot^2\theta\cos^2\varphi\frac{\partial^2}{\partial\varphi^2}-\cot^2\theta\cos\varphi\sin\varphi\frac{\partial}{\partial\varphi}\Big]\\ &\quad-\hbar^2\Big[\cos^2\varphi\frac{\partial^2}{\partial\theta^2}-2\cos\varphi\sin\varphi\cot\theta\frac{\partial^2}{\partial\theta\partial\varphi}+\frac{1}{\sin^2\theta}\sin\varphi\cos\varphi\frac{\partial}{\partial\varphi}\\ &\qquad\quad+\cot\theta\sin^2\varphi\frac{\partial}{\partial\theta}+\cot^2\theta\sin^2\varphi\frac{\partial^2}{\partial\varphi^2}+\cot^2\theta\cos\varphi\sin\varphi\frac{\partial}{\partial\varphi}\Big] -\hbar^2\frac{\partial^2}{\partial\varphi^2}\\ &=-\hbar^2\Big(\frac{\partial^2}{\partial\theta^2}+\cot\theta\frac{\partial}{\partial\theta}+\frac{1}{\sin^2\theta}\frac{\partial^2}{\partial\varphi^2}\Big)\qquad(\cot^2\theta+1)\\ &=-\hbar^2\Big[\frac{1}{\sin\theta}\frac{\partial}{\partial\theta}\sin\theta\frac{\partial}{\partial\theta}+\frac{1}{\sin^2\theta}\frac{\partial^2}{\partial\varphi^2}\Big] =-\frac{\hbar^2}{\sin\theta}\frac{\partial}{\partial\theta}\sin\theta\frac{\partial}{\partial\theta}+\frac{1}{\sin^2\theta}\hat l_z^2 . \end{aligned}
$$

取 $l_z$ 本征态

$$
\psi_m(\varphi)=\frac{1}{\sqrt{2\pi}}e^{im\varphi},\qquad m=0,\pm1,\pm2,\cdots,
$$

此时 $\vec l^{\,2}$ 本征函数已分离变量：$Y(\theta,\varphi)=\Theta(\theta)\,\psi_m(\varphi)$。

代入 $\vec l^{\,2}Y(\theta,\varphi)=\lambda\hbar^2Y(\theta,\varphi)$：

$$
\begin{aligned} \Rightarrow\ &-\frac{\hbar^2}{\sin\theta}\frac{d}{d\theta}\Big[\sin\theta\frac{d}{d\theta}\Theta(\theta)\Big]\frac{1}{\sqrt{2\pi}}e^{im\varphi}+\frac{\hbar^2}{\sqrt{2\pi}}m^2e^{im\varphi}\frac{1}{\sin^2\theta}\Theta(\theta) =\lambda\hbar^2\Theta(\theta)\frac{1}{\sqrt{2\pi}}e^{im\varphi}\\ \Rightarrow\ &\frac{1}{\sin\theta}\frac{d}{d\theta}\big(\sin\theta\,\Theta'(\theta)\big)+\Big(\lambda-\frac{m^2}{\sin^2\theta}\Big)\Theta(\theta)=0 . \end{aligned}
$$

令 $\xi=\cos\theta$：

$$
\frac{d}{d\xi}\Big[(1-\xi^2)\frac{d}{d\xi}\Theta\Big]+\Big(\lambda-\frac{m^2}{1-\xi^2}\Big)\Theta=0,
$$

$$
(1-\xi^2)\frac{d^2}{d\xi^2}\Theta-2\xi\frac{d}{d\xi}\Theta+\Big(\lambda-\frac{m^2}{1-\xi^2}\Big)\Theta=0 ,
$$

即**连带 Legendre 方程**（associated Legendre equation）。

**Legendre 多项式**

Legendre Equation

$$
(1-x^2)\frac{d^2y}{dx^2}-2x\frac{dy}{dx}+\lambda y=0,
$$

解为 $y=\sum_{k=0}^\infty c_kx^k$：

$$
(1-x^2)\sum_{k=2}^\infty c_kx^{k-2}\cdot k(k-1)-2\sum_{k=1}^\infty c_kx^k\,k+\lambda\sum c_kx^k=0,
$$

$$
(k+1)(k+2)c_{k+2}-k(k+1)c_k+\lambda c_k=0\ \Rightarrow\ c_{k+2}=\frac{k(k+1)-\lambda}{(k+1)(k+2)}c_k
$$

$\Rightarrow$ 两个线性独立解：$c_0\to c_2,c_4,\cdots$；$c_1\to c_3,c_5,\cdots$。

$$
y_1(x)=c_0+c_2x^2+c_4x^4+\cdots,\qquad y_2(x)=c_1x+c_3x^3+\cdots
$$

**$x=\pm1$ 行为**

$$
k\to\infty:\quad \frac{c_{k+2}}{c_k}\sim1-\frac2k,\qquad k=\text{偶数}=2m:\quad \frac{c_{k+2}}{c_k}\sim1-\frac1m,\quad \frac{c_{2m+2}}{c_{2m}}=\frac{m-1}{m}.
$$

这与

$$
\begin{aligned} \ln(1+x)+\ln(1-x)=\ln(1-x^2)&=-\sum_{n=1}^\infty\frac{(-1)^n}{n}x^n-\sum_{n=1}^\infty\frac{(-1)^n}{n}(-x)^n\\ &=-\sum_{n=1}^\infty\Big(\frac{1+(-1)^n}{n}\Big)x^n=-\sum_{m=1}^\infty\frac1mx^{2m},\\ \frac{c_{2m+2}}{c_{2m}}&=\frac{\frac{1}{m+1}}{\frac1m}\sim\frac{m-1}{m} \end{aligned}
$$

系数比相同。$|x|\to1$，$\ln(1-x^2)\to\infty$，故 $y_1$ 发散；同理 $y_2$ 发散 $\Rightarrow$ 多项式中断

$$
\Rightarrow\ \lambda=l(l+1),\qquad l=0,1,\cdots
$$

通常规定 $c_l=\dfrac{(2l)!}{2^l(l!)^2}$。

$$
\begin{aligned} c_{k+2}&=\frac{k(k+1)-\lambda}{(k+1)(k+2)}c_k,\qquad c_{k+2}=-\frac{l(l+1)-k(k+1)}{(k+1)(k+2)}c_k,\\ c_k&=-\frac{(k+1)(k+2)}{l(l+1)-k(k+1)}c_{k+2},\\ c_{l-2}&=-\frac{(l-1)l}{l(l+1)-(l-2)(l-1)}c_l=-\frac{l(l-1)}{4l-2}c_l,\\ c_{l-2k}&=-\frac{(l-2k+1)(l-2k+2)}{l(l+1)-(l-2k)(l-2k+1)}c_{l-2k+2}=-\frac{(l-2k+1)(l-2k+2)}{4kl-2k(2k-1)}c_{l-2k+2}\\ &=-\frac{(l-2k+1)(l-2k+2)}{2k(2l-2k+1)}c_{l-2k+2}\\ &=(-1)^k\frac{l(l-1)\cdots(l-2k+1)}{2^kk!\,(2l-1)(2l-3)\cdots(2l-2k+1)}c_l =(-1)^k\frac{\frac{l!}{(l-2k)!}}{2^kk!\,\frac{(2l-1)!!}{(2l-2k-1)!!}}\cdot\frac{(2l)!}{2^l(l!)^2}, \end{aligned}
$$

$$
(2l-1)!!=(2l)!/(2l)!!=\frac{(2l)!}{2^l\,l!},\qquad (2l-2k-1)!!=\frac{(2(l-k))!}{2^{l-k}(l-k)!},
$$

$$
c_{l-2k}=(-1)^k\frac{(2l-2k)!\,2^k\,(l!)^2}{2^kk!\,(l-k)!\,(l-2k)!\,(2l)!}\cdot\frac{(2l)!}{2^l(l!)^2}=(-1)^k\frac{(2l-2k)!}{2^l\,k!\,(l-k)!\,(l-2k)!} .
$$

> **【Legendre 多项式】**
> 
> $$P_l(x)=\sum_{k=0}^{[l/2]}c_{l-2k}\,x^{l-2k},\qquad c_{l-2k}=(-1)^k\frac{(2l-2k)!}{2^l\,k!\,(l-k)!\,(l-2k)!}$$
>
> 有 $P_l(-x)=(-1)^lP_l(x)$；$P_0(x)=1$，$P_1(x)=x$，$P_2(x)=\frac12(3x^2-1)$。
>

**连带 Legendre 多项式**

$$
\frac{d}{dx}\Big[(1-x^2)\frac{dy}{dx}\Big]+\Big(\lambda-\frac{m^2}{1-x^2}\Big)y=0
$$

$z=1-x$：

$$
-\frac{d}{dz}\Big[z(2-z)\Big(-\frac{dy}{dz}\Big)\Big]+\Big(\lambda-\frac{m^2}{z(2-z)}\Big)y=0
$$

$$
\Rightarrow\ \frac{d^2y}{dz^2}+\frac{2(1-z)}{z(2-z)}\frac{dy}{dz}+\Big[\frac{\lambda}{z(2-z)}-\frac{m^2}{z^2(2-z)^2}\Big]y=0 .
$$

$x\to+1$，$z\to0$：

$$
\frac{d^2y}{dz^2}+\frac1z\frac{dy}{dz}-\frac{m^2}{4z^2}y=0 .
$$

$y=z^s$ 代入：$s(s-1)+s-\frac{m^2}{4}=0$ $\Rightarrow$ $s=\pm\frac{|m|}{2}$。但 $s=-\frac{|m|}{2}$ 时 $y=z^{-|m|/2}$ 在 $z\to0$ 发散 $\Rightarrow$ $z\approx0$（$x\approx+1$）时 $y\propto(1-x)^{|m|/2}$。类似地讨论 $x\approx-1$ $\Rightarrow$ $y\propto(1+x)^{|m|/2}$。可令解为

$$
y(x)=(1+x)^{\frac{|m|}{2}}(1-x)^{\frac{|m|}{2}}v(x)=(1-x^2)^{\frac{|m|}{2}}v(x),
$$

代入 $\frac{d}{dx}\big[(1-x^2)\frac{dy}{dx}\big]+\big(\lambda-\frac{m^2}{1-x^2}\big)y=0$：

$$
\begin{aligned} \Rightarrow\ &\frac{d}{dx}\Big[(1-x^2)^{\frac{|m|}{2}}\cdot|m|\cdot(-x)v(x)+(1-x^2)^{\frac{|m|}{2}+1}v'(x)\Big]\\ &+\Big(\lambda-\frac{m^2}{1-x^2}\Big)(1-x^2)^{\frac{|m|}{2}}v(x)=0\\ \Rightarrow\ &(1-x^2)^{\frac{|m|}{2}+1}v''(x)+(|m|+2)(1-x^2)^{\frac{|m|}{2}}(-x)v'(x)\\ &-(1-x^2)^{\frac{|m|}{2}}|m|v(x)+(1-x^2)^{\frac{|m|}{2}-1}|m|^2(x^2)v(x)\\ &-x(1-x^2)^{\frac{|m|}{2}}|m|v'(x)+\lambda(1-x^2)^{\frac{|m|}{2}}v(x)-m^2(1-x^2)^{\frac{|m|}{2}-1}v(x)=0\\ \Rightarrow\ &(1-x^2)v''-2(|m|+1)xv'+\big(\lambda-|m|(|m|+1)\big)v=0\\ \Rightarrow\ &(1-x^2)v'''-2(|m|+2)xv''+\big(\lambda-(|m|+1)(|m|+2)\big)v'=0 \end{aligned}
$$

发现：$|m|\to|m|+1$，$v\to v'$。

考虑 $m=0$：$(1-x^2)v''-2xv'+\lambda v=0$，即 Legendre 方程。则 $m$ 处的解为 $v(x)=\dfrac{d^{|m|}}{dx^{|m|}}P_l(x)$，则连带 Legendre 解为

$$
P_l^{|m|}(x)=(1-x^2)^{|m|/2}\frac{d^{|m|}}{dx^{|m|}}P_l(x);\qquad m\ge0\text{ 时}\quad P_l^m(x)=(1-x^2)^{\frac m2}\frac{d^m}{dx^m}P_l(x).
$$

> **【Rodrigues 公式】**
> 
> $$P_l(x)=\frac{1}{2^l\cdot l!}\frac{d^l}{dx^l}(x^2-1)^l$$
>

*证明.*

$$
\begin{aligned} \frac{1}{2^l\cdot l!}\frac{d^l}{dx^l}(x^2-1)^l&=\frac{1}{2^l\cdot l!}\frac{d^l}{dx^l}\Big(\sum_{n=0}^{l}\frac{l!}{n!(l-n)!}(-1)^nx^{2(l-n)}\Big)\\ &=\frac{1}{2^l\cdot l!}\sum_{n=0}^{[l/2]}\frac{l!}{n!(l-n)!}(-1)^n\frac{(2l-2n)!}{(l-2n)!}x^{l-2n}\\ &=\sum_{n=0}^{[l/2]}(-1)^n\frac{(2l-2n)!}{2^l\cdot n!\,(l-n)!\,(l-2n)!}x^{l-2n}=P_l(x)\qquad\# \end{aligned}
$$

$\square$

利用 Rodrigues：

$$
P_l^m(x)=\frac{1}{2^l\cdot l!}(1-x^2)^{\frac m2}\frac{d^{l+m}}{dx^{l+m}}(x^2-1)^l .
$$

$m$ 取负值时（$|m|\le l$）上式也成立：

$$
\begin{aligned} P_l^m(x)&=(1-x^2)^{-\frac m2}\frac{d^{-m}}{dx^{-m}}P_l(x)=\frac{1}{2^l\cdot l!}(1-x^2)^{-\frac m2}\frac{d^{l-m}}{dx^{l-m}}(x^2-1)^l\\ &=\frac{1}{2^l\cdot l!}(1-x^2)^{\frac m2}\cdot(1-x^2)^{-m}\frac{d^{l-m}}{dx^{l-m}}(x^2-1)^l,\\ &(1-x^2)^{-m}\frac{d^{l-m}}{dx^{l-m}}(x^2-1)^l=\frac{d^{l+m}}{dx^{l+m}}(x^2-1)^l . \end{aligned}
$$

> **【$P_l^m$ 正交性】**
> 
> $$\int_{-1}^{+1}P_l^mP_{l'}^m\,dx=\frac{(l+m)!}{(l-m)!}\frac{2}{2l+1}\delta_{ll'}$$
>

**球谐函数**

$$
Y_{lm}(\theta,\varphi)=(-1)^m\sqrt{\frac{2l+1}{4\pi}\frac{(l-m)!}{(l+m)!}}\,P_l^m(\cos\theta)\,e^{im\varphi},
$$

$$
l=0,1,2,\cdots,\qquad m=l,l-1,\cdots,0,\cdots,1-l,-l
$$

为 $(\vec l^{\,2},l_z)$ 的共同本征函数：

$$
\vec l^{\,2}Y_{lm}=l(l+1)\hbar^2Y_{lm},\qquad l_zY_{lm}=m\hbar Y_{lm}\qquad\text{（$m$ 为 $l_z$ 量子数）}
$$

![图 4](/posts/quantum-mechanics-note-2/fig_4.png)

可证明 $Y^*_{lm}=(-1)^mY_{l,-m}$，

$$
\int_0^{2\pi}d\varphi\int_0^\pi\sin\theta\,d\theta\,Y^*_{lm}(\theta,\varphi)Y_{l'm'}(\theta,\varphi)=\delta_{ll'}\delta_{mm'}\qquad\text{（正交归一性）}.
$$

**空间反射** $\vec r\to-\vec r$：$(r,\theta,\varphi)\mapsto(r,\pi-\theta,\pi+\varphi)$。

$P_l^m(\cos\theta)$ 为 $\cos\theta$ 的 $(l-m)$ 次多项式，then

$$
P_l^m(\cos(\pi-\theta))=P_l^m(-\cos\theta)=(-1)^{l-m}P_l^m(\cos\theta) .
$$

因为

$$
P_l^m(x)=\frac{1}{2^l\cdot l!}(1-x^2)^{m/2}\frac{d^{l+m}}{dx^{l+m}}(x^2-1)^l,
$$

$$
P_l^m(-x)=\frac{1}{2^l\cdot l!}(1-x^2)^{m/2}\frac{d^{l+m}}{d(-x)^{l+m}}\big((-x)^2-1\big)^l\ \ (-1)^{l-m}=(-1)^{l-m}P_l^m(x).
$$

$$
e^{im(\pi+\varphi)}=(-1)^me^{im\varphi}\ \Rightarrow\ Y_{lm}(\pi-\theta,\pi+\varphi)=(-1)^lY_{lm}(\theta,\varphi) .
$$

**Simple Spherical Harmonic function**

$l\ m$；$Y_{lm}(\theta,\varphi)$；$r^lY_{lm}(\theta,\varphi)$。

$0\ 0$；$1/\sqrt{4\pi}$；$1/\sqrt{4\pi}$。

$1\ 0$；$\sqrt{3/4\pi}\,\cos\theta$；$\sqrt{3/4\pi}\,z$。

$1\ \pm1$；$\mp\sqrt{3/8\pi}\,\sin\theta\,e^{\pm i\varphi}$；$\mp\sqrt{3/8\pi}\,(x\pm iy)$。

$2\ 0$；$\sqrt{5/16\pi}\,(3\cos^2\theta-1)$；$\sqrt{5/16\pi}\,(2z^2-x^2-y^2)$。

$2\ \pm1$；$\mp\sqrt{15/8\pi}\,\cos\theta\sin\theta\,e^{\pm i\varphi}$；$\mp\sqrt{15/8\pi}\,(x\pm iy)z$。

$2\ \pm2$；$\frac12\sqrt{15/8\pi}\,\sin^2\theta\,e^{\pm2i\varphi}$；$\frac12\sqrt{15/8\pi}\,(x\pm iy)^2$。

**几个有用的展开式**

1.

$$
e^{ikz}=e^{ikr\cos\theta}=\sum_{l=0}^\infty(2l+1)i^l\,j_l(kr)\,P_l(\cos\theta)=\sum_{l=0}^\infty\sqrt{4\pi(2l+1)}\,i^l\,j_l(kr)\,Y_{l0}(\theta),
$$

$$
Y_{l0}(\theta)=\sqrt{\frac{2l+1}{4\pi}}P_l(\cos\theta).
$$

2.

$$
\frac{1}{|\vec r_1-\vec r_2|}=\begin{cases}\dfrac{1}{r_2}\displaystyle\sum_{l=0}^\infty\Big(\frac{r_1}{r_2}\Big)^l\cdot P_l(\cos\theta), & r_1< r_2\\[3mm] \dfrac{1}{r_1}\displaystyle\sum_{l=0}^\infty\Big(\frac{r_2}{r_1}\Big)^l\cdot P_l(\cos\theta), & r_2< r_1\end{cases}
$$

$\theta$ 为 $\vec r_1$、$\vec r_2$ 夹角。

3.

$$
P_l(\cos\theta)=\frac{4\pi}{2l+1}\sum_{m=-l}^{l}Y^*_{lm}(\theta_1,\varphi_1)\,Y_{lm}(\theta_2,\varphi_2),
$$

$\theta$ 为 $\vec r_1$ 指向 $(\theta_1,\varphi_1)$ 与 $\vec r_2$ 指向 $(\theta_2,\varphi_2)$ 的夹角。

![图 5](/posts/quantum-mechanics-note-2/fig_5.png)

if $\theta=0$，$\vec r_1\parallel\vec r_2$：$P_l(1)=1$，$\theta_1=\theta_2=\theta$，$\varphi_1=\varphi_2=\varphi$

> **【球谐函数相加 Thm】**
> 
> $$\sum_{m=-l}^{+l}Y^*_{lm}(\theta,\varphi)\,Y_{lm}(\theta,\varphi)=\frac{2l+1}{4\pi}$$
>

回到中心势场的能量本征方程

$$
\Big[-\frac{\hbar^2}{2\mu}\frac1r\frac{\partial^2}{\partial r^2}r+\frac{\vec l^{\,2}}{2\mu r^2}+V(r)\Big]\psi=E\psi ,
$$

$(H,\vec l^{\,2},l_z)$ 为一组 CSCCO，则上述解可以选 $(\vec l^{\,2},l_z)$ 的本征态：

$$
\psi(r,\theta,\varphi)=R_l(r)\,Y_{lm}(\theta,\varphi),\qquad l=0,1,2,\cdots,\quad m=-l,\cdots,l .
$$

代入得 $R_l(r)$ 条件（$\vec l^{\,2}\psi=l(l+1)\hbar^2\psi$）：

$$
\frac{\hbar^2}{2\mu}\frac1r\frac{d^2}{dr^2}\big(rR_l(r)\big)-\frac{l(l+1)\hbar^2}{2\mu r^2}R_l(r)+[E-V(r)]R_l(r)=0
$$

$$
\Rightarrow\ \frac{d^2}{dr^2}R_l(r)+\frac2r\frac{d}{dr}R_l(r)+\Big(\frac{2\mu}{\hbar^2}(E-V(r))-\frac{l(l+1)}{r^2}\Big)R_l(r)=0 .
$$

有时作如下替换 $\chi_l(r)=rR_l(r)$：

> **【径向方程】**
> 
> $$\chi_l''(r)+\Big(\frac{2\mu}{\hbar^2}[E-V(r)]-\frac{l(l+1)}{r^2}\Big)\chi_l(r)=0$$
>

then 不同中心力场能量本征波函数差别仅在径向波函数 $R_l(r)$ 或 $\chi_l(r)=rR_l(r)$。 $R_l(r)$ 中不出现与 $l_z$ 本征值有关的磁量子数 $m$，故 $E$ 与 $m$ 无关（中心对称性 $\Rightarrow$ 与 $z$ 指向无关） $\Rightarrow$ 中心力场粒子能级简并度为 $2l+1$。选用 $(H,\vec l^{\,2},l_z)$ 后，能级简并及其正交性自动解决。

$l=0$ 时，离心势能消失：

$$
\chi_l''(r)+\frac{2\mu}{\hbar^2}[E-V(r)]\chi_l(r)=0 ,
$$

类似 $V(x)$ 一维势场；但 $V(r)$ 定义域为 $r\ge0$，$V(x)$ 定义域为 $-\infty< x<+\infty$。

边条件：非束缚态 $\to$ $E$ 连续；束缚态 $\to$ $E$ 离散。

径向方程 $\to$ **径向量子数**（radial quantum number） $n_r$，$n_r=0,1,2,\cdots$，代表 $R_l(r)$ 的节点个数（不包括 $0,\infty$）。

原子光谱学：$l=0,1,2,3,4,5,6,\cdots$ 态为 $s,p,d,f,g,h,i,\cdots$。

### 5.1.2　径向波函数在 $r\to0$ 邻域的渐近行为

if $\lim_{r\to0}r^2V(r)=0$，$r\to0$：

$$
\frac{d^2}{dr^2}R_l(r)+\frac2r\frac{d}{dr}R_l(r)+\Big(\frac{2\mu}{\hbar^2}(E-V(r))-\frac{l(l+1)}{r^2}\Big)R_l(r)=0
$$

$$
\Rightarrow\ \frac{d^2}{dr^2}R_l(r)+\frac2r\frac{d}{dr}R_l(r)-\frac{l(l+1)}{r^2}R_l(r)=0 .
$$

$r=0$ 邻域 $R_l(r)\propto r^s$：

$$
\Rightarrow\ s(s-1)+2s-l(l+1)=0\ \Rightarrow\ s(s+1)=l(l+1)\ \Rightarrow\ s=l\ \text{or}\ -(l+1).
$$

由于要求 $\int|\psi|^2d^3r=$ 有限值，then $r=0$ 邻域 $R_l(r)\propto\dfrac{1}{r^s}$，$s<\frac32$。

$l\ge1$ 时 $R_l(r)\propto r^{-(l+1)}$ 要舍去。

$l=0$ 时 $R_0(r)\propto1/r$ 不违背此要求，但把 $r=0$ 包括，$\psi\propto R_0(r)Y_{00}\propto1/r$ 的解不是能量本征方程 $\big[-\frac{\hbar^2}{2m}\nabla^2+V(r)\big]\psi=E\psi$ 的解：

$$
\begin{aligned} \nabla^2\frac1r&=\frac{1}{r^2}\Big(\frac{\partial}{\partial r}\Big(r^2\frac{\partial}{\partial r}\Big(\frac1r\Big)\Big)\Big)=-4\pi\delta(\vec r),\\ &\int_0^{2\pi}d\varphi\int_0^\pi r^2\sin\theta\,d\theta\int_0^{+\infty}\frac{1}{r^2}\frac{\partial}{\partial r}\Big(r^2\frac{\partial}{\partial r}\Big(\frac1r\Big)\Big)dr\\ &=4\pi\int_0^{+\infty}d\Big(r^2\frac{\partial}{\partial r}\Big(\frac1r\Big)\Big)=4\pi\Big(r^2\frac{\partial}{\partial r}\Big(\frac1r\Big)\Big|_0^{+\infty}\Big)=-4\pi \end{aligned}
$$

$$
\Rightarrow\ -\frac{\hbar^2}{2m}\big(-4\pi\delta(\vec r)\big)=(E-V(r))\frac1r\qquad\text{不满足}
$$

$\Rightarrow$ 故 $r\to0$ 处仅有 $R_l(r)\propto r^l$ 的解

$$
\Rightarrow\ \lim_{r\to0}\chi_l(r)=0\qquad\text{（}r=0\text{ 的边条件）}
$$

### 5.1.3　两体问题化为单体问题

$m_1$、$m_2$ 粒子，相互作用 $V(|\vec r_1-\vec r_2|)=V(r)$，仅依赖于 $r=|\vec r_1-\vec r_2|$。能量本征方程：

$$
\Big[-\frac{\hbar^2}{2m_1}\nabla_1^2-\frac{\hbar^2}{2m_2}\nabla_2^2+V(|\vec r_1-\vec r_2|)\Big]\psi(\vec r_1,\vec r_2)=E_T\,\psi(\vec r_1,\vec r_2)\qquad(E_T\text{：总能量})
$$

$$
\vec R=\frac{m_1\vec r_1+m_2\vec r_2}{m_1+m_2},\qquad \vec r=\vec r_1-\vec r_2,\qquad \frac{1}{m_1}\nabla_1^2+\frac{1}{m_2}\nabla_2^2=\frac1M\nabla_R^2+\frac1\mu\nabla_r^2 ,
$$

$$
\vec R+\frac{m_2}{m_1+m_2}\vec r=\vec r_1,\qquad \vec R-\frac{m_1}{m_1+m_2}\vec r=\vec r_2,
$$

$$
\frac{d}{dR}=\frac{\partial}{\partial r_1}+\frac{\partial}{\partial r_2},\qquad \frac{d}{dr}=\frac{m_2}{m_1+m_2}\frac{\partial}{\partial r_1}-\frac{m_1}{m_1+m_2}\frac{\partial}{\partial r_2},
$$

$$
\begin{aligned} &\frac{1}{m_1+m_2}\Big(\frac{\partial}{\partial r_1}+\frac{\partial}{\partial r_2}\Big)\Big(\frac{\partial}{\partial r_1}+\frac{\partial}{\partial r_2}\Big)\\ &\quad+\frac{m_1+m_2}{m_1m_2}\Big(\frac{m_2}{m_1+m_2}\frac{\partial}{\partial r_1}-\frac{m_1}{m_1+m_2}\frac{\partial}{\partial r_2}\Big)\Big(\frac{m_2}{m_1+m_2}\frac{\partial}{\partial r_1}-\frac{m_1}{m_1+m_2}\frac{\partial}{\partial r_2}\Big)\\ &=\frac{1}{m_1+m_2}\Big(\frac{\partial^2}{\partial r_1^2}+\frac{\partial^2}{\partial r_2^2}+2\frac{\partial^2}{\partial r_1\partial r_2}\Big)\\ &\quad+\frac{m_2}{m_1(m_1+m_2)}\frac{\partial^2}{\partial r_1^2}+\frac{m_1}{m_2(m_1+m_2)}\frac{\partial^2}{\partial r_2^2}-2\frac{1}{m_1+m_2}\frac{\partial^2}{\partial r_1\partial r_2}\\ &=\frac{1}{m_1}\frac{\partial^2}{\partial r_1^2}+\frac{1}{m_2}\frac{\partial^2}{\partial r_2^2}, \end{aligned}
$$

then 变为

$$
\Big(-\frac{\hbar^2}{2M}\nabla_R^2-\frac{\hbar^2}{2\mu}\nabla^2+V(r)\Big)\Psi=E_T\Psi .
$$

分离变量 $\Psi=\phi(\vec R)\psi(\vec r)$：

$$
-\frac{\hbar^2}{2M}\psi(\vec r)\nabla_R^2\phi(\vec R)-\frac{\hbar^2}{2\mu}\phi(\vec R)\nabla^2\psi(\vec r)+V(r)\psi(\vec r)\phi(\vec R)=E_T\,\phi(\vec R)\psi(\vec r)
$$

$$
\Rightarrow\ -\frac{\hbar^2}{2M}\nabla_R^2\phi(\vec R)=E_C\,\phi(\vec R),\qquad \Big(-\frac{\hbar^2}{2\mu}\nabla^2+V(r)\Big)\psi(\vec r)=E\psi(\vec r),\qquad E=E_T-E_C .
$$

下面来考虑 $V(r)$ 实例。

### 5.2　无限深球方势阱

$$
V(r)=\begin{cases}0, & r< a\\ \infty, & r>a\end{cases}\qquad\text{只存在束缚态}
$$

Review：径向方程，$\chi_l(r)=rR_l(r)$，

$$
\chi_l''(r)+\Big[\frac{2\mu}{\hbar^2}(E-V(r))-\frac{l(l+1)}{r^2}\Big]\chi_l(r)=0 .
$$

$s$ 态（$l=0$）时：

$$
\chi_0''(r)+\frac{2\mu}{\hbar^2}(E-V(r))\chi_0(r)=0,\qquad \text{边界条件：}\ \chi_0(0)=0,\quad \chi_0(a)=0 .
$$

势阱内（$0\le r\le a$）：

$$
\chi_0''(r)+\frac{2\mu}{\hbar^2}E\chi_0(r)=0,\qquad\text{then}\quad k=\frac{\sqrt{2\mu E}}{\hbar} .
$$

由 $\chi_0(0)=0$ $\Rightarrow$ $\chi_0(r)\propto\sin(kr)$；由 $\chi_0(a)=0$ $\Rightarrow$ $ka=(n_r+1)\pi$，$n_r=0,1,2,\cdots$，then

$$
E_{n_r0}=\frac{\pi^2\hbar^2(n_r+1)^2}{2\mu a^2}\qquad(n_r\text{ 为径向量子数}),
$$

$$
\chi_{n_r0}(r)=\sqrt{\frac2a}\sin\frac{(n_r+1)\pi}{a}r\qquad\text{（已归一化）}
$$

$\Big[\int_0^a[\chi_{n_r0}(r)]^2dr\Big]$，$\Big[\iiint r^2\sin\theta\,|R_l(r)Y_{lm}(\theta,\varphi)|^2d\theta\,d\varphi\,dr\Big]$， $\Big[$有 $\iint|Y_{lm}(\theta,\varphi)|^2d\theta\,d\varphi\,\sin\theta=1\Big]$。

再考虑 $l\neq0$：

$$
R_l''(r)+\frac2rR_l'(r)+\Big[\frac{2\mu}{\hbar^2}(E-V(r))-\frac{l(l+1)}{r^2}\Big]R_l(r)=0 .
$$

此时

$$
R_l''(r)+\frac2rR_l'(r)+\Big(k^2-\frac{l(l+1)}{r^2}\Big)R_l(r)=0,\qquad k^2=\frac{2\mu E}{\hbar^2}\qquad(0\le r\le a),
$$

边界条件 $R_l(a)=0$。引入 $\rho=kr$：

$$
\frac{d^2}{d\rho^2}R_l+\frac2\rho\frac{d}{d\rho}R_l+\Big[1-\frac{l(l+1)}{\rho^2}\Big]R_l=0 ,
$$

此为球 Bessel 方程。

**\# Bessel 函数**

Bessel 方程

$$
\frac{d^2y}{dz^2}+\frac1z\frac{dy}{dz}+\Big(1-\frac{\nu^2}{z^2}\Big)y=0\qquad(\nu\in\mathbb C)
$$

此方程一个解为

$$
J_\nu(z)=\sum_{k=0}^\infty\frac{(-1)^k}{k!\,\Gamma(\nu+k+1)}\Big(\frac z2\Big)^{2k+\nu},\qquad|\arg z|<\pi .
$$

可证明，Wronski Determinant：

$$
\begin{vmatrix}J_\nu & J_{-\nu}\\ J_\nu' & J_{-\nu}'\end{vmatrix}=-\frac{2\sin\nu\pi}{\pi z}\qquad\text{（}'\text{：求导）}
$$

即在 $\nu\neq n$（整数）时，$\sin\nu\pi\neq0$，$\det\neq0$，即 $J_\nu$ 与 $J_{-\nu}$ 线性独立；but when $\nu=$ int.，$J_n$ 与 $J_{-n}$ 不独立。 As $J_{-n}(z)=(-1)^nJ_n(z)$，两者为一个解。

Bessel Equation 的解常取 $J_\nu$ 和

$$
N_\nu=\frac{\cos(\nu\pi)J_\nu(z)-J_{-\nu}(z)}{\sin(\nu\pi)} ,
$$

如此，$J_\nu$、$N_\nu$ 恒线性独立。$J_\nu$：**Bessel 函数**（Bessel function），$N_\nu$：**Neumann 函数**（Neumann function）。易证

$$
\begin{vmatrix}J_\nu & N_\nu\\ J_\nu' & N_\nu'\end{vmatrix}=\frac{2}{\pi z} .
$$

为适应不同边条件，常引入另一组独立解：

$$
H_\nu^{(1)}(z)=J_\nu+iN_\nu,\qquad H_\nu^{(2)}(z)=J_\nu-iN_\nu ,
$$

有

$$
\begin{vmatrix}H_\nu^{(1)} & H_\nu^{(2)}\\ H_\nu^{(1)\prime} & H_\nu^{(2)\prime}\end{vmatrix}=-\frac{4i}{\pi z},
$$

故独立。

$|z|\to\infty$：

$$
\begin{aligned} J_\nu(z)&\approx\sqrt{\frac{2}{\pi z}}\cos\Big[z-\Big(\nu+\frac12\Big)\frac\pi2\Big],\\ N_\nu(z)&\approx\sqrt{\frac{2}{\pi z}}\sin\Big[z-\Big(\nu+\frac12\Big)\frac\pi2\Big],\\ H_\nu^{(1)}(z)&\approx\sqrt{\frac{2}{\pi z}}\exp\Big\{i\Big[z-\Big(\nu+\frac12\Big)\frac\pi2\Big]\Big\},\\ H_\nu^{(2)}(z)&\approx\sqrt{\frac{2}{\pi z}}\exp\Big\{-i\Big[z-\Big(\nu+\frac12\Big)\frac\pi2\Big]\Big\}. \end{aligned}
$$

**整数阶 Bessel 函数**

$$
J_n(z)=\sum_{k=0}^\infty\frac{(-1)^k}{k!\,(n+k)!}\Big(\frac z2\Big)^{2k+n},\qquad n=0,1,2,\cdots
$$

$z=0$ 为 $J_n(z)$ 常点，但为 $N_n(z)$ 的奇点。$z\to0$ 时：

$$
\begin{aligned} &J_0(0)=1, && J_n(0)=0,\quad n\ge1,\\ &N_0(z)\approx\frac2\pi\ln\Big(\frac z2\Big), && N_n(z)\approx-\frac{(n-1)!}{\pi}\Big(\frac z2\Big)^{-n},\quad n\ge1,\\ &H_0^{(1)}(z)\approx i\frac2\pi\ln\Big(\frac z2\Big), && H_n^{(1)}(z)\approx-i\frac{(n-1)!}{\pi}\Big(\frac z2\Big)^{-n},\quad n\ge1,\\ &H_0^{(2)}(z)\approx-i\frac2\pi\ln\Big(\frac z2\Big), && H_n^{(2)}(z)\approx i\frac{(n-1)!}{\pi}\Big(\frac z2\Big)^{-n},\quad n\ge1. \end{aligned}
$$

**球 Bessel 函数**

球 Bessel 方程为：

$$
\frac{d^2y}{dx^2}+\frac2x\frac{dy}{dx}+\Big[1-\frac{l(l+1)}{x^2}\Big]y=0,\qquad l=0,1,2,\cdots
$$

令 $y=\dfrac{1}{\sqrt x}v(x)$，then

$$
\frac{d^2v}{dx^2}+\frac1x\frac{dv}{dx}+\Big[1-\frac{(l+1/2)^2}{x^2}\Big]v=0 ,
$$

此为半奇数阶 Bessel 方程。常取独立解

$$
j_l(x)=\sqrt{\frac{\pi}{2x}}J_{l+\frac12}(x),\qquad n_l(x)=(-1)^{l+1}\sqrt{\frac{\pi}{2x}}J_{-l-\frac12}(x)=(-1)^{l+1}j_{-l-1}(x),
$$

$j_l$：**球 Bessel 函数**（spherical Bessel function）；$n_l$：**球 Neumann 函数**（spherical Neumann function）。

或可取其线性叠加：**球 Hankel 函数**（spherical Hankel function）

$$
h_l(x)=j_l(x)+i\,n_l(x),\qquad h_l^*(x)=j_l(x)-i\,n_l(x).
$$

用初等函数表示：

$$
\begin{aligned} j_l(x)&=(-1)^lx^l\Big(\frac1x\frac{d}{dx}\Big)^l\frac{\sin x}{x},\qquad n_l(x)=(-1)^{l+1}x^l\Big(\frac1x\frac{d}{dx}\Big)^l\frac{\cos x}{x},\\ h_l(x)&=-i(-1)^lx^l\Big(\frac1x\frac{d}{dx}\Big)^l\frac{e^{ix}}{x}. \end{aligned}
$$

e.g.

$$
\begin{aligned} j_0(x)&=\frac{\sin x}{x}, & j_1(x)&=\frac{\sin x}{x^2}-\frac{\cos x}{x},\\ n_0(x)&=-\frac{\cos x}{x}, & n_1(x)&=-\frac{\cos x}{x^2}-\frac{\sin x}{x},\\ h_0(x)&=-\frac ix e^{ix}, & h_1(x)&=-\Big(\frac1x+\frac{i}{x^2}\Big)e^{ix}. \end{aligned}
$$

$$
x\to0:\quad j_l(x)\approx\frac{x^l}{(2l+1)!!},\quad n_l(x)\approx-\frac{(2l-1)!!}{x^{l+1}},\quad h_l(x)\approx-i\frac{(2l-1)!!}{x^{l+1}};
$$

$$
x\to\infty:\quad j_l(x)\approx\frac1x\sin\Big(x-\frac{l\pi}{2}\Big),\quad n_l(x)\approx-\frac1x\cos\Big(x-\frac{l\pi}{2}\Big),\quad h_l(x)\approx\frac{-i}{x}e^{i(x-\frac{l\pi}{2})}.
$$

**球方势阱**

$$
R_l''(r)+\frac2rR_l'(r)+\Big(k^2-\frac{l(l+1)}{r^2}\Big)R_l(r)=0 ,
$$

引入 $\rho=kr$，$k=\sqrt{2\mu E}/\hbar$：

$$
\Rightarrow\ \frac{d^2}{d\rho^2}R_l+\frac2\rho\frac{d}{d\rho}R_l+\Big[1-\frac{l(l+1)}{\rho^2}\Big]R_l=0
$$

$\Rightarrow$ 解为 $j_l(\rho)$、$n_l(\rho)$。$\rho\to0$ 时

$$
j_l(\rho)\to\rho^l/(2l+1)!!,\qquad n_l(\rho)\to-(2l-1)!!\,\rho^{-(l+1)},
$$

$l>0$ 时 $n_l(\rho)$ 不能接受，then 解 $R_l(r)\propto j_l(kr)$。边条件 $\Rightarrow$ $j_l(ka)=0$。

$a$ 为有限值时，$k$ 只能取一系列离散值。令 $j_l(\xi)=0$ 的根记为 $\xi_{n_rl}$，

> **【无限深球方势阱】**
>
> 本征能量
> 
> $$E_{n_rl}=\frac{\hbar^2}{2\mu a^2}\xi_{n_rl}^2 ,$$
>
> 与 $E_{n_rl}$ 对应的径向本征函数
> 
> $$R_{n_rl}=C_{n_rl}\,j_l(k_{n_rl}r),\qquad k_{n_rl}=\frac{\xi_{n_rl}}{a}\quad\Big(k=\frac{\sqrt{2\mu E}}{\hbar}>0\Big),$$
> 
> $$C_{n_rl}=\Big[-\frac{2}{a^3}\Big/\big(j_{l-1}(k_{n_rl}a)\,j_{l+1}(k_{n_rl}a)\big)\Big]^{1/2},$$
>
> 有 $\int_0^aR_{n_rl}(r)R_{n_r'l}(r)\,r^2dr=\delta_{n_rn_r'}$。
>

$a\to\infty$ 时 $\Rightarrow$ 自由粒子：$\rho\to\infty$ 时 $j_l(\rho)\to0$，边条件自动满足，故 $k$ 与 $E$ 可连续变化。“归一化”：

$$
R_{kl}=\sqrt{\frac2\pi}\,k\,j_l(kr),\qquad \int_0^\infty R_{kl}(r)R_{k'l}(r)\,r^2dr=\delta(k-k') .
$$

好想回学校啊😣😣😣

---

## Part.2 全同粒子、WKB近似方法

上学期用pad写的笔记比较少，随便整理一下～

寒假学习也太累了，想睡觉，想摸鱼。

## Chap. 5　Identical Particles 全同粒子

**双粒子系统**：$i\hbar\dfrac{\partial}{\partial t}\Psi=H\Psi$，

$$
H=-\frac{\hbar^2}{2m_1}\nabla_1^2-\frac{\hbar^2}{2m_2}\nabla_2^2+V(\vec r_1,\vec r_2,t) .
$$

Normalization：

$$
\int|\Psi(\vec r_1,\vec r_2,t)|^2\,d^3\vec r_1\,d^3\vec r_2=1 .
$$

分离变量（若 $V$ 与 $t$ 无关）：

$$
\Psi(\vec r_1,\vec r_2,t)=\psi(\vec r_1,\vec r_2)\,e^{-iEt/\hbar},\qquad H\psi=E\psi .
$$

**P5.1**$\vec r\equiv\vec r_1-\vec r_2$，$\vec R=\dfrac{m_1\vec r_1+m_2\vec r_2}{m_1+m_2}$，若 $V=V(\vec r)$。易证

$$
\left\{ \begin{aligned} \nabla_1&=\frac{\mu}{m_2}\nabla_R+\nabla_r,\\ \nabla_2&=\frac{\mu}{m_1}\nabla_R-\nabla_r, \end{aligned} \right. \qquad \mu\equiv\frac{m_1m_2}{m_1+m_2} .
$$

从而

$$
H\psi=-\frac{\hbar^2}{2(m_1+m_2)}\nabla_R^2\psi-\frac{\hbar^2}{2\mu}\nabla_r^2\psi+V(\vec r)\psi=E\psi .
$$

可进一步分离变量 $\psi(\vec R,\vec r)=\psi_R(\vec R)\,\psi_r(\vec r)$：

$$
\Rightarrow\quad \begin{aligned} &-\frac{\hbar^2}{2(m_1+m_2)}\nabla_R^2\psi_R=E_R\psi_R &&\text{自由粒子}\\ &-\frac{\hbar^2}{2\mu}\nabla_r^2\psi_r+V(\vec r)\psi_r=E_r\psi_r &&\text{势场中的粒子} \end{aligned}
$$

可以通过把 H atom 推导中的 $m_e$ 改为 $\mu$ 进行修正。

### 1.1　Bosons & Fermions

**玻色子**（boson）、**费米子**（fermion）。粒子 1 处于态 $\psi_a(\vec r_1)$，粒子 2 处于态 $\psi_b(\vec r_2)$，则两粒子系统态为

$$
\psi(\vec r_1,\vec r_2)=\psi_a(\vec r_1)\,\psi_b(\vec r_2) ,
$$

这要求我们能区分粒子 1、2。

Classical $\to$ 总可以；Quantum $\to$ 不一定！e.g. 电子都是全同的。

Q.M 中可构造波函数，有两种方式：

$$
\psi_\pm(\vec r_1,\vec r_2)=A\big(\psi_a(\vec r_1)\psi_b(\vec r_2)\pm\psi_b(\vec r_1)\psi_a(\vec r_2)\big) .
$$

Bosons 用“$+$”号（如光子、介子）；Fermions 用“$-$”号（如质子、电子）。

$$
\text{Spin } 0,1,2,\dots\ \to\ \text{玻色子};\qquad \text{Spin } \tfrac12,\tfrac32,\tfrac52,\dots\ \to\ \text{费米子} .
$$

相对论量子力学中可证，非相对论理论中作为公理。

两个全同费米子不能占据同一个态：

$$
\psi_-(\vec r_1,\vec r_2)=A\big[\psi_a(\vec r_1)\psi_a(\vec r_2)-\psi_a(\vec r_2)\psi_a(\vec r_1)\big]=0 .
$$

**Pauli 不相容原理**（Pauli exclusion principle）。

**置换算符**（exchange operator） $P$：$Pf(\vec r_1,\vec r_2)=f(\vec r_2,\vec r_1)$。有 $P^2=1$，特征值 $\pm1$。

对于全同粒子，Hamiltonian should treat them the same：$m_1=m_2$，$V(\vec r_1,\vec r_2)=V(\vec r_2,\vec r_1)$。then $[P,H]=0$ 对易，则可找到 a complete set of functions（共同本征态），故 $H$ 本征态（定态）也为 $P$ 本征态，对应特征值 $\pm1$：

$$
\text{}+1\text{ symmetric},\qquad \text{}-1\text{ antisymmetric};\qquad \psi(\vec r_1,\vec r_2)=\pm\psi(\vec r_2,\vec r_1) .
$$

这种态为定态，因为是 $P$ 同时也是 $H$ 的本征态。反过来说，**全同粒子体系的定态或者对称或者反对称**——**对称性要求**（symmetrization requirement）。且 $P_{ij}$ 地位相同，或者 Bose 统计，或者 Fermi 统计！

**例 13** e.g. 5.1无限深方势阱中的全同粒子　 对单粒子，定态

$$
\psi_n(x)=\sqrt{\frac2a}\sin\Big(\frac{n\pi}{a}x\Big),\qquad E_n=n^2K,\quad K\equiv\frac{\pi^2\hbar^2}{2ma^2} .
$$

对不同粒子（两个），$\psi_{n_1n_2}(x_1,x_2)=\psi_{n_1}(x_1)\psi_{n_2}(x_2)$，$E_{n_1n_2}=(n_1^2+n_2^2)K$：

$$
\begin{aligned} &\text{ground state} && \psi_{11}=\frac2a\sin\frac{\pi x_1}{a}\sin\frac{\pi x_2}{a}, && E_{11}=2K,\\ &\text{first excited state} && \psi_{12}=\frac2a\sin\frac{\pi x_1}{a}\sin\frac{2\pi x_2}{a}, && E_{12}=5K,\\ & && \psi_{21}=\frac2a\sin\frac{2\pi x_1}{a}\sin\frac{\pi x_2}{a}, && E_{21}=5K, \end{aligned}
$$

双重简并（doubly degenerate）…

若两粒子为全同玻色子，第一激发态非简并：

$$
\frac{\sqrt2}{a}\Big(\sin\frac{\pi x_1}{a}\sin\frac{2\pi x_2}{a}+\sin\frac{\pi x_2}{a}\sin\frac{2\pi x_1}{a}\Big) .
$$

若为全同费米子，$\psi_{11}$ 不存在，基态为

$$
\frac{\sqrt2}{a}\Big(\sin\frac{\pi x_1}{a}\sin\frac{2\pi x_2}{a}-\sin\frac{\pi x_2}{a}\sin\frac{2\pi x_1}{a}\Big) .
$$

**Problem 5.4** 2 个全同粒子波函数的归一化。

(a)$\psi_\pm(\vec r_1,\vec r_2)=A\big(\psi_a(\vec r_1)\psi_b(\vec r_2)\pm\psi_b(\vec r_1)\psi_a(\vec r_2)\big)$，

$$
\begin{aligned} \int\psi^*\psi&=|A|^2\int\big(\psi_a^*(\vec r_1)\psi_b^*(\vec r_2)\pm\psi_b^*(\vec r_1)\psi_a^*(\vec r_2)\big)\big(\psi_a(\vec r_1)\psi_b(\vec r_2)\pm\psi_b(\vec r_1)\psi_a(\vec r_2)\big)\\ &\overset{\psi_a,\psi_b\ \text{正交}}{=}2|A|^2 , \end{aligned} \qquad A=\frac1{\sqrt2} .
$$

(b)若 $\psi_a=\psi_b$，

$$
\psi^*\psi=A^2\,2\psi_a^*(\vec r_1)\psi_a^*(\vec r_2)\cdot2\psi_a(\vec r_1)\psi_a(\vec r_2)\ \Rightarrow\ \int\psi^*\psi=4A^2,\qquad A=\frac12 .
$$

### 5.1.2　Exchange Forces

一维情形二粒子体系，分别处于 $\psi_a$、$\psi_b$，$\psi_a$、$\psi_b$ 正交归一。

1.  distinguishable：$\psi(x_1,x_2)=\psi_a(x_1)\psi_b(x_2)$；

2.  identical bosons：$\psi_+(x_1,x_2)=\frac1{\sqrt2}\big[\psi_a(x_1)\psi_b(x_2)+\psi_b(x_1)\psi_a(x_2)\big]$；

3.  identical fermions：$\psi_-(x_1,x_2)=\frac1{\sqrt2}\big[\psi_a(x_1)\psi_b(x_2)-\psi_b(x_1)\psi_a(x_2)\big]$。

$$
\langle(x_1-x_2)^2\rangle=\langle x_1^2\rangle+\langle x_2^2\rangle-2\langle x_1x_2\rangle .
$$

(1)

$$
\begin{aligned} \langle x_1^2\rangle&=\langle x^2\rangle_a=\langle \psi_a|x^2|\psi_a\rangle,\qquad \langle x_2^2\rangle=\langle x^2\rangle_b,\\ \langle x_1x_2\rangle&=\langle \psi_a\psi_b|x_1x_2|\psi_a\psi_b\rangle=\langle x\rangle_a\langle x\rangle_b , \end{aligned}
$$

then $\langle(x_1-x_2)^2\rangle=\langle x^2\rangle_a+\langle x^2\rangle_b-2\langle x\rangle_a\langle x\rangle_b$。

(2)(3)

$$
\begin{aligned} \langle x_1^2\rangle&=\int\psi_\pm^*(x_1,x_2)\,x_1^2\,\psi_\pm(x_1,x_2)\,dx_1dx_2\\ &=\frac12\int\big[\psi_a^*(x_1)\psi_b^*(x_2)\pm\psi_b^*(x_1)\psi_a^*(x_2)\big]x_1^2\big[\psi_a(x_1)\psi_b(x_2)\pm\psi_b(x_1)\psi_a(x_2)\big]dx_1dx_2\\ &=\frac12\Big(\langle x^2\rangle_a\pm\langle \psi_b^{(2)}|\psi_a^{(2)}\rangle\langle \psi_a^{(1)}|x_1^2|\psi_b^{(1)}\rangle\\ &\qquad\ \pm\langle \psi_b^{(1)}|x_1^2|\psi_a^{(1)}\rangle\langle \psi_a^{(2)}|\psi_b^{(2)}\rangle+\langle x^2\rangle_b\Big)\\ &=\frac{\langle x^2\rangle_a+\langle x^2\rangle_b}{2} . \end{aligned}
$$

同理 $\langle x_2^2\rangle=\dfrac{\langle x^2\rangle_a+\langle x^2\rangle_b}{2}$，

$$
\begin{aligned} \langle x_1x_2\rangle=\frac12\Big(&\langle \psi_a|x_1|\psi_a\rangle\langle \psi_b|x_2|\psi_b\rangle\pm\langle \psi_a|x_1|\psi_b\rangle\langle \psi_b|x_2|\psi_a\rangle\\ &\pm\langle \psi_b|x_1|\psi_a\rangle\langle \psi_a|x_2|\psi_b\rangle+\langle \psi_b|x_1|\psi_b\rangle\langle \psi_a|x_2|\psi_a\rangle\Big) \end{aligned}
$$

$$
\begin{aligned} \Rightarrow\ \langle x_1x_2\rangle&=\langle x\rangle_a\langle x\rangle_b\pm\langle x\rangle_{ab}\langle x\rangle_{ba}\\ &=\langle x\rangle_a\langle x\rangle_b\pm|\langle x\rangle_{ab}|^2,\qquad \langle x\rangle_{ab}\equiv\int x\,\psi_a^*\psi_b . \end{aligned}
$$

故

$$
\langle(x_1-x_2)^2\rangle_\pm=\langle x^2\rangle_a+\langle x^2\rangle_b-2\langle x\rangle_a\langle x\rangle_b\mp2|\langle x\rangle_{ab}|^2 ,
$$

多了干涉项 $\mp2|\langle x\rangle_{ab}|^2$。

> **【交换“力”】**
> 
> $$\langle(\Delta x)^2\rangle_\pm=\langle(\Delta x)^2\rangle_d\mp2|\langle x\rangle_{ab}|^2\qquad(d:\ \text{distinguishable})$$
>
> Bosons 取“$-$”号，Fermions 取“$+$”号。相比可区分粒子，Bosons 的 $\langle(\Delta x)^2\rangle$ 更小，Fermions 的 $\langle(\Delta x)^2\rangle$ 更大。
>

若 $\psi_a$、$\psi_b$ not overlap，$\langle x\rangle_{ab}\to0$：

![图 6](/posts/quantum-mechanics-note-2/fig_6.png)

It’s okay to pretend that electrons with nonoverlapping wave function are distinguishable （否则要研究宇宙中所有电子！）。

when overlapping：exchange force

![图 7](/posts/quantum-mechanics-note-2/fig_7.png)

这可用于解释 H$_2$ 分子。若 $e^-$ 为 bosons，则两 $e^-$ 相接近（$\oplus\ (e^-e^-)\ \oplus$）$\to$ 电子进一步吸引质子 $\to$ covalent bond。

Q：但电子为 Fermions，会让 H$_2$ 分离？  
A：要考虑自旋（Spin）。

$e^-$ 完整的波函数应为

$$
\underbrace{\psi(\vec r)}_{\text{Spatial part}}\ \underbrace{\chi(\vec s)}_{\text{Spin part}} ,
$$

It is the whole works!

整个系统应满足**交换反对称**。

对于两电子自旋合成态，

$$
\underbrace{|0\,0\rangle}_{\text{自旋单态}}=\frac1{\sqrt2}(\uparrow\downarrow-\downarrow\uparrow)\quad\text{是反对称的}; \qquad \text{自旋三态}\left\{ \begin{aligned} |1\,1\rangle&=\uparrow\uparrow\\ |1\,0\rangle&=\tfrac1{\sqrt2}(\uparrow\downarrow+\downarrow\uparrow)\\ |1\,{-1}\rangle&=\downarrow\downarrow \end{aligned} \right.\quad\text{都是对称的} .
$$

故自旋单态为成键态，三态为反键态。共价键要求两个电子占据总自旋为零的自旋单态。

**Problem 5.6**(a) 可区分：$\psi_n(x)=\sqrt{\dfrac2a}\sin\Big(\dfrac{n\pi x}{a}\Big)$，

$$
\begin{aligned} \langle \psi_n|x^2|\psi_n\rangle&=\int_0^a\frac2a\sin^2\frac{n\pi x}{a}\cdot x^2dx=\langle x^2\rangle_n\\ &=\frac{a^2(4n^3\pi^3-6n\pi)}{12n^3\pi^3}=\frac{a^2}{3}-a^2\frac{1}{2n^2\pi^2}, \end{aligned}
$$

$$
\begin{aligned} \langle(x_1-x_2)^2\rangle&=\langle x^2\rangle_n+\langle x^2\rangle_l-2\langle x\rangle_n\langle x\rangle_l\\ &=\frac23a^2-\frac{a^2}{2\pi^2}\Big(\frac1{n^2}+\frac1{l^2}\Big)-2\,\frac a2\cdot\frac a2\\ &=\Big[\frac16-\frac1{2\pi^2}\Big(\frac1{n^2}+\frac1{l^2}\Big)\Big]a^2 . \end{aligned}
$$

(b) 全同 Bosons/Fermions：

$$
\langle(x_1-x_2)^2\rangle_\pm=\Big[\frac16-\frac1{2\pi^2}\Big(\frac1{n^2}+\frac1{l^2}\Big)\Big]a^2\mp2|\langle x\rangle_{nl}|^2 ,
$$

$$
\begin{aligned} \langle x\rangle_{nl}&=\langle \psi_n|x|\psi_l\rangle=\int_0^a\frac2a\sin\frac{n\pi x}{a}\sin\frac{l\pi x}{a}\cdot x\,dx\\ &=\frac{1}{(l^2-n^2)^2\pi^2}\,2a\big(-2ln+l\cos(l\pi)(2n\cos n\pi)\big)\\ &=\frac{4nla}{(l^2-n^2)^2\pi^2}(\cos l\pi\cos n\pi-1)\\ &=\frac{4nla}{(l^2-n^2)^2\pi^2}\big[(-1)^{l+n}-1\big] =\left\{ \begin{aligned} &\frac{-8nla}{(l^2-n^2)^2\pi^2}, && l,n\ \text{奇偶相反}\\ &0, && \text{奇偶一致} \end{aligned} \right. \end{aligned}
$$

$$
\Rightarrow\ \langle(x_1-x_2)^2\rangle_\pm=\Big[\frac16-\frac1{2\pi^2}\Big(\frac1{n^2}+\frac1{l^2}\Big)\pm\frac{64n^2l^2}{(l^2-n^2)^4\pi^4}\big((-1)^{l+n}-1\big)\Big]a^2 .
$$

**Problem 5.7** 3-particle-system，$\psi_a$、$\psi_b$、$\psi_c$ 且正交。

\(a\) 可区分：$\psi=\psi_a(x_1)\psi_b(x_2)\psi_c(x_3)$。

\(b\) Bosons：

$$
\begin{aligned} \psi=\frac1{\sqrt6}\big[&\psi_a(x_1)\psi_b(x_2)\psi_c(x_3)+\psi_a(x_1)\psi_b(x_3)\psi_c(x_2)+\psi_a(x_2)\psi_b(x_1)\psi_c(x_3)\\ &+\psi_a(x_2)\psi_b(x_3)\psi_c(x_1)+\psi_a(x_3)\psi_b(x_1)\psi_c(x_2)+\psi_a(x_3)\psi_b(x_2)\psi_c(x_1)\big] . \end{aligned}
$$

(c) Fermions：

$$
\psi=\frac1{\sqrt{3!}} \begin{vmatrix} \psi_a(x_1)&\psi_a(x_2)&\psi_a(x_3)\\ \psi_b(x_1)&\psi_b(x_2)&\psi_b(x_3)\\ \psi_c(x_1)&\psi_c(x_2)&\psi_c(x_3) \end{vmatrix} .
$$

**进一步推广：**

\(1\) N-Fermions-System：所有粒子不在同一态，设占据了 $k_1,k_2,\dots,k_N$ 态，then

$$
\begin{aligned} \psi&=\frac1{\sqrt{N!}}\det\big(\varphi_{k_i}(q_j)\big)=\mathcal A\,\varphi_{k_1}(q_1)\varphi_{k_2}(q_2)\varphi_{k_3}(q_3)\cdots\varphi_{k_N}(q_N),\\ \mathcal A&=\frac1{\sqrt{N!}}\sum_P\delta_PP . \end{aligned}
$$

$P$ 代表一个置换，共有 $N!$ 种，有一半为奇置换（两两换，奇数次），有一半为偶置换。

$$
\delta_P=\left\{\begin{aligned}&1, && \text{偶 }P\\ &-1, && \text{奇 }P\end{aligned}\right. \qquad\text{利用行列式换行/列变号的性质}
$$

\(2\) N-Bosons-System：Bosons 不受 Pauli 原理限制，可能有 $n_i$ 个粒子处于 $k_i$ 态上，$\sum_{i=1}^Nn_i=N$，$n_i$ 可为 0，可大于 1。对称多粒子波函数可以表示为

$$
\sum_PP\big[\varphi_{k_1}(q_1)\cdots\varphi_{k_1}(q_{n_1})\,\varphi_{k_2}(q_{n_1+1})\cdots\varphi_{k_2}(q_{n_1+n_2})\cdots\big] ,
$$

$P$ 仅对不同态粒子交换，否则不正交，共有 $N!/(n_1!\cdots n_N!)$ 个 $P$：

$$
\psi^S_{n_1\cdots n_N}(q_1,\dots,q_N)=\sqrt{\frac{\prod_in_i!}{N!}}\sum_PP\big[\varphi(q)\cdots\big] .
$$

### 5.2　Atoms

Hamiltonian：

$$
H=\sum_{j=1}^Z\Big\{\underbrace{-\frac{\hbar^2}{2m}\nabla_j^2}_{\text{电子动能}}\underbrace{-\Big(\frac1{4\pi\varepsilon_0}\Big)\frac{Ze^2}{r_j}}_{\text{与核的作用}}\Big\}+\underbrace{\frac12\Big(\frac1{4\pi\varepsilon_0}\Big)\sum_{j\neq k}^Z\frac{e^2}{|\vec r_j-\vec r_k|}}_{\text{电子间作用}} .
$$

TISE：$H\psi=E\psi$。但并非所有解都满足，因为 $e^-$ 为全同费米子（交换反对称），解应包含自旋 $\psi(\vec r)\chi(\vec s)$。

但只有 $Z=1$ 等简单情形可解。

**Problem 5.8**若找到一个解 $\psi(\vec r_1,\dots,\vec r_Z)$，则可构造

$$
\psi=\frac1{\sqrt{Z!}}\big(P_{11}\pm P_{12}+\cdots\big) ,
$$

$+$ 奇置换，$-$ 偶置换。

#### 2.1　Helium

$Z=2$，

$$
H=\underbrace{\Big\{-\frac{\hbar^2}{2m}\nabla_1^2-\frac{2e^2}{4\pi\varepsilon_0r_1}\Big\}+\Big\{-\frac{\hbar^2}{2m}\nabla_2^2-\frac{2e^2}{4\pi\varepsilon_0r_2}\Big\}}_{\text{两个 H 原子 Hamiltonian}}+\underbrace{\frac1{4\pi\varepsilon_0}\frac{e^2}{|\vec r_1-\vec r_2|}}_{\text{电子间排斥}} .
$$

若加以忽略，then

$$
\psi(\vec r_1,\vec r_2)=\psi_{nlm}(\vec r_1)\,\psi_{n'l'm'}(\vec r_2) ,
$$

一半的 Bohr Radius，四倍 Bohr Energy：

$$
E=4(E_n+E_{n'}),\qquad E_n\equiv-\frac{13.6\,\text{eV}}{n^2} ,
$$

$$
\psi_0(\vec r_1,\vec r_2)=\psi_{100}(\vec r_1)\psi_{100}(\vec r_2)=\frac{8}{\pi a^3}e^{-2(r_1+r_2)/a},\qquad E_0=2\cdot4\cdot(-13.6\,\text{eV})=-109\,\text{eV} .
$$

Requirement：antisymmetric！自旋相反。实际 $E_0^{\text{real}}=-78.975\,\text{eV}$。

激发态：$\psi_{nlm}\psi_{100}$。若两电子均在激发态，会使一电子恢复到基态，释放能量使另一电子逃逸。

可构造

$$
\begin{array}{ccc} \text{symmetric} & & \text{antisymmetric}\\ \downarrow & & \downarrow\\ \text{triplet spin configuration} & & \text{singlet spin configuration}\ \ \leftarrow\ \text{两电子体系已讨论}\\[4pt] |1\,1\rangle=\uparrow\uparrow & & |0\,0\rangle=\frac1{\sqrt2}(\uparrow\downarrow-\downarrow\uparrow)\\ |1\,0\rangle=\frac1{\sqrt2}(\uparrow\downarrow+\downarrow\uparrow) & & \text{满足反对称的自旋叠加态}\\ |1\,{-1}\rangle=\downarrow\downarrow & & \\[4pt] \text{orthohelium} & & \text{parahelium}\\ \text{基态/激发态} & & \text{基态} \end{array}
$$

symmetrical spatial state 让电子相互吸引，故 parahelium 的电子相互作用能更大。

**Problem 11**当两电子均处于基态，用估计的波函数

$$
\psi_0=\psi_{100}(\vec r_1)\psi_{100}(\vec r_2)=\frac{8}{\pi a^3}e^{-2(r_1+r_2)/a} ,
$$

$$
\begin{aligned} \Big\langle\frac1{|\vec r_1-\vec r_2|}\Big\rangle &=\int d^3\vec r_1\int d^3\vec r_2\,\frac{1}{\sqrt{r_1^2+r_2^2-2r_1r_2\cos\theta_2}}\Big(\frac{8}{\pi a^3}\Big)^2e^{-4r_1/a}e^{-4r_2/a}\\ &=\int d^3\vec r_1\int_0^\infty\!\!\int_0^\pi\!\!\int_0^{2\pi}\frac{r_2^2\sin\theta_2\,dr_2\,d\theta_2\,d\varphi_2}{\sqrt{r_1^2+r_2^2-2r_1r_2\cos\theta_2}}\Big(\frac{8}{\pi a^3}\Big)^2e^{-4r_1/a}e^{-4r_2/a}\\ &=2\pi\int d^3\vec r_1\int_0^\infty\frac{r_2}{r_1}\sqrt{r_1^2+r_2^2-2r_1r_2\cos\theta_2}\,\Big|_{\theta_2=0}^{\theta_2=\pi}\cdot\frac{64}{\pi^2a^6}e^{-4r_2/a}e^{-4r_1/a}\,dr_2\\ &=2\pi\int d^3\vec r_1\int_0^\infty\frac{r_2}{r_1}\frac{64}{\pi^2a^6}e^{-4r_2/a}e^{-4r_1/a}\big[(r_1+r_2)-|r_1-r_2|\big]dr_2\\ &=2\pi\int d^3\vec r_1\,\frac1{r_1}\frac{64}{\pi^2a^6}e^{-4r_1/a}\Big(\int_0^{r_1}r_2e^{-4r_2/a}\cdot2r_2\,dr_2+\int_{r_1}^\infty r_2e^{-4r_2/a}\cdot2r_1\,dr_2\Big)\\ &=2\pi\int d^3\vec r_1\,\frac1{r_1}\frac{64}{\pi^2a^6}e^{-4r_1/a}\,\frac1{16}a^2e^{-4r_1/a}\big(-2r_1+a(e^{4r_1/a}-1)\big)\\ &=4\pi^2\cdot2\cdot\frac{4}{\pi^2a^4}\int_0^\infty e^{-8r_1/a}\frac1{r_1}\big(-2r_1+a(e^{4r_1/a}-1)\big)\,r_1^2\,dr_1\\ &=2\cdot\frac{16}{a^4}\cdot\frac{5}{128}a^3=\frac{5}{4a} . \end{aligned}
$$

#### 2.2　The Periodic Table

首先忽略电子相互作用，每个电子占据原子轨道（用 H 原子的量子数 $(n,l,m)$ 表示，orbitals）。

若 $e^-$ 均为 distinguishable or bosons，则 $e^-$ 迅速占据 $(1,0,0)$——Dull Chemistry。

对 $n$ 的能级，有 $n^2$ 个 wave function：

$n=1$；$(1,0,0)$；1。

$n=2$；$(2,1,1)$, $(2,1,0)$, $(2,1,-1)$; $(2,0,0)$；4。

$n=3$；$(3,2,2)$, $(3,2,1)$, $(3,2,0)$, $(3,2,-1)$, $(3,2,-2)$;。

$(3,1,1)$, $(3,1,0)$, $(3,1,-1)$; $(3,0,0)$；9。

再考虑自旋：$n$ 能级可存在 $2n^2$ 电子。

He：$n=1$ shell filled。Li：2 个在 $n=1$，1 个在 $n=2$。

由于电子相互作用，$n=2$ 个态的能量不同 $\to$ electron repulsion favors lowest $l$ （轨道角动量最小）。Angular Momentum throws $e^-$ further：

![图 8](/posts/quantum-mechanics-note-2/fig_8.png)

the further out it goes, the more effectively the inner $e^-$ **screen** the nucleus——形成 $e^-$ 壳屏蔽核电场。

故 Li 的第 3 个电子先占据 $(2,0,0)$，依次到 Ne（$Z=10$）$n=2$ 被填满。

Na、Mg：$e^-$ 先占据 $(3,0,0)$；Al、Si、P、S、Cl、Ar：$e^-$ 再占据 $(3,1,\pm1/0)$。

理论上 Ar 之后应有 10 种元素的 $e^-$ 依次占据 $(3,2,x)$，但 screening effect 屏蔽效应更强，故 K（$Z=19$）、Ca（$Z=20$）先占据 $n=4$，$l=0$。之后 $e^-$ 再填 $n=3$，$l=2$；再填 $n=4$，$l=1$（$l=0$ 已被 K、Ca 填）；再填 $n=5$，$l=0$——再次出现反常的填充；$\downarrow$ $n=4$，$l=2$；$n=4$，$l=3$；$\downarrow\ \cdots$

archaic nomenclature for atomic states：

$l=0$；s；sharp。

$l=1$；p；principal。

$l=2$；d；diffuse。

$l=3$；f；fundamental。

$l=4,5,6,7,8,9,\dots$；g, h, i, k, l, m, …；$\downarrow$ Alphabetic（skip ‘j’）。

**例 14** $(1s)^2(2s)^2(2p)^2$ 说明　 $2e^-$ in $(1,0,0)$，$2e^-$ in $(2,0,0)$，$2e^-$ in $(2,1,x)$，$x\in\{1,0,-1\}$——Ground State of Carbon。

本例中有两个粒子 $l=1$，则总轨道角动量 $L=0$ or $1$ or $2$。同时 1s 的 2 个 $e^-$ locked together in $|0\,0\rangle$ singlet state，$S^{(1s)}_{\text{tot}}=0$——必须反对称（orbital wave function 已经一致）。对于 2s 的 2 个 $e^-$ 也是如此。但 2p 中的 2 个 $e^-$ 可在 singlet 态或 triplet 态，$S^{(2p)}_{\text{tot}}=1$ 或 $0$。综上 Spin Total $=1$ 或 $0$，total A.M. $J=3$ 或 $2$ 或 $1$ 或 $0$。

**洪德规则**（Hund’s Rules）：同一电子亚层上，$e^-$ 尽可能分占不同轨道，且自旋方向相同，使整个原子能量最低。

结果记为 ${}^{2S+1}L_J$。如对基态 C 原子，记为

$$
{}^{3}P_{0}:\qquad S=1,\quad L=1,\quad J=0 .
$$

**Problem 5.13**

(a)**Hund’s First Rule**：Highest total spin ($S$) $\to$ Lowest Energy。

对 He：$E_{S=1}< E_{S=0}$，$E_{\text{parahelium}}>E_{\text{orthohelium}}$。

(b)**Hund’s Second Rule**：For a given spin, the state with highest total orbital angular momentum ($L$), *consistent with overall antisymmetrization* $\to$ Lowest energy。

对 C：

$$
\begin{array}{cccc} & l=0 & l=0 & l=1\\ & (1s)^2 & (2s)^2 & (2p)^2\\ & \downarrow & \downarrow & \downarrow\\ & S=0 & S=0 & S=0,1 \end{array}
$$

Hund’s 1st Rule $\to S=1$ $\to$ Spin Symmetric；$L=2$ $\to$ Orbital A.M. Symmetric $\to\ \times$，故不能取 $L=2$。

(c)**Hund’s 3rd Rule**：if a subshell $(n,l)$ no more than half-filled，lowest energy $\to J=|L-S|$；more than half-filled，lowest energy $\to J=L+S$。

B（$Z=5$）：$(1s)^2(2s)^2(2p)^1$，$S=0,\,0,\,\tfrac12$；$l=0,\,0,\,1$。no more than half-filled $\to$ lowest Energy，$J=|L-S|=\tfrac12$，configuration ${}^2P_{1/2}$。

(d)Hund’s Rule $+$ (s Spin $+$ a Orbital, or s Orbital $+$ a Spin)（s: symmetric，a: antisymmetric）。

C（$Z=6$）：$(1s)^2(2s)^2(2p)^2$，

$$
S\to\left\{\begin{aligned}&1 && \text{sym}\\ &0 && \text{anti}\end{aligned}\right.\qquad\qquad L\to\left\{\begin{aligned}&2\\&1\\&0\end{aligned}\right.
$$

### 3.　Solids

还受周围原子核的影响。2 extreme primitive model：(1) $e^-$ gas theory of Sommerfeld；(2) Bloch theory。

#### 3.1　The Free $e^-$ Gas

矩体 $\to$ 近似为无限深方势阱：

$$
V(x,y,z)=\left\{\begin{aligned}&0, && 0< x< l_x,\ 0< y< l_y,\ 0< z< l_z\\ &\infty, && \text{otherwise}\end{aligned}\right.
$$

分离变量 $\psi=XYZ$，在 $V=0$ 范围内

$$
\Rightarrow\ -\frac{\hbar^2}{2m}\partial_{xx}X=E_xX\quad(Y,Z\ \text{同理}),\qquad k_{x,y,z}\equiv\frac{\sqrt{2mE_{x,y,z}}}{\hbar} ,
$$

$$
\Rightarrow\ X(x)=A_x\cos k_xx+B_x\sin k_xx,\ \dots
$$

边条件：边界为零，$k_xl_x=n_x\pi$，…，$n_x,n_y,n_z=1,2,\dots$

$$
\Rightarrow\ \psi_{n_xn_yn_z}=\sqrt{\frac{8}{l_xl_yl_z}}\sin\Big(\frac{n_x\pi x}{l_x}\Big)\sin\Big(\frac{n_y\pi y}{l_y}\Big)\sin\Big(\frac{n_z\pi z}{l_z}\Big) ,
$$

$$
E_{n_xn_yn_z}=\frac{\hbar^2\pi^2}{2m}\Big(\frac{n_x^2}{l_x^2}+\cdots\Big)=\frac{\hbar^2k^2}{2m},\qquad k^2\equiv k_x^2+k_y^2+k_z^2,\quad \vec k\equiv(k_x,k_y,k_z) .
$$

![图 9](/posts/quantum-mechanics-note-2/fig_9.png)

$N$ atoms $\gg1$，$q$ electrons。电子 Fermions 占据 $\frac18$ 球体（半径 $k_F$），每对电子占据 $\frac{\pi^3}{V}$：

$$
\Rightarrow\ \frac18\Big(\frac43\pi k_F^3\Big)=\frac{Nq}{2}\Big(\frac{\pi^3}{V}\Big) ,
$$

左右两边均为 $k$-空间体积；$Nq$：自由电子总数；$\pi^3/V$：$k$-空间中的单位体积；$1/2$：两个 spin $\uparrow\downarrow$。

$$
\Rightarrow\ k_F=(3\rho\pi^2)^{1/3},\qquad \rho=\frac{Nq}{V}\ \text{数密度};\qquad E_F=\frac{\hbar^2}{2m}(3\rho\pi^2)^{2/3}=\frac{\hbar^2k_F^2}{2m}\ \text{边界处的能量} .
$$

**费米面**（Fermi Surface）（边界面），**费米能**（Fermi Energy）（边界能量）。

A shell of thickness $dk$：

$$
dV=\frac18(4\pi k^2)\,dk=\frac12\pi k^2dk ,
$$

$dV$ 中有电子态数为

$$
\frac{2\big(\frac12\pi k^2dk\big)}{\pi^3/V}=\frac{V}{\pi^2}k^2dk ,
$$

$$
dE=\underbrace{\frac{\hbar^2k^2}{2m}}_{\text{单个能量}}\ \underbrace{\frac{V}{\pi^2}k^2dk}_{\text{态数}} ,
$$

积分即可得 total Energy：

$$
E_{\text{tot}}=\frac{\hbar^2V}{2\pi^2m}\int_0^{k_F}k^4dk=\frac{\hbar^2k_F^5V}{10\pi^2m}=\frac{\hbar^2(3\pi^2Nq)^{5/3}}{10\pi^2m}V^{-2/3}\qquad\text{（球壳内的能量）}
$$

类似于热力学内能 $\to$ 内能 $\sim$ 体积关系，$V=l_xl_yl_z=$ 固体体积。

$$
dE_{\text{tot}}=-\frac23\frac{\hbar^2(3\pi^2Nq)^{5/3}}{10\pi^2m}V^{-5/3}\,dV=-\frac23E_{\text{tot}}\frac{dV}{V} ,
$$

$dW=P\,dV$ 对外做功，$dE_{\text{tot}}+dW=0$

$$
\Rightarrow\ P=\frac23\frac{E_{\text{tot}}}{V}=\frac23\frac{\hbar^2k_F^5}{10\pi^2m}=\frac{(3\pi^2)^{2/3}\hbar^2}{5m}\rho^{5/3} .
$$

**Problem 5.15**$\dfrac{E_{\text{tot}}}{Nq}=\dfrac35E_F$。

**Problem 5.16**Fermi Temperature：$k_BT=E_F$。

**Problem 5.17**$B=-V\dfrac{dP}{dV}=\dfrac53P$。

#### 3.2　Band Structure

改进 free $e^-$ gas model $\Downarrow$ 引入对 $e^-$ 的力，空间中周期变化势场 $\Rightarrow$ 1-D Dirac Comb。周期性势场 $V(x+a)=V(x)$。

**Bloch 定理**（Bloch’s theorem）：TISE 的解满足

$$
-\frac{\hbar^2}{2m}\frac{d^2\psi}{dx^2}+V(x)\psi=E\psi\ \Rightarrow\ \psi(x+a)=e^{iKa}\psi(x) .
$$

![图 10](/posts/quantum-mechanics-note-2/fig_10.png)

*证明.* $D$：displacement operator，$Df(x)=f(x+a)$，$[D,H]=0$，

$$
\psi(x+a)=\lambda\psi(x),\qquad \lambda=e^{iKa} .
$$

边条件 $\psi(x+Na)=\psi(x)$

$$
\Rightarrow\ e^{iNKa}\psi(x)=\psi(x)\ \Rightarrow\ K=\frac{2\pi n}{Na}\quad(n=0,\pm1,\pm2,\dots)
$$

$\square$

$$
V(x)=\alpha\sum_{j=0}^{N-1}\delta(x-ja)\qquad\text{Comb Potential}
$$

在 $0< x< a$ 内，$k\equiv\sqrt{2mE}/\hbar$，通解 $\psi(x)=A\sin(kx)+B\cos(kx)$；$-a< x<0$ 时

$$
\psi(x)=e^{-iKa}\big[A\sin k(x+a)+B\cos k(x+a)\big] .
$$

$x=0$，$\psi$ 连续 $\Rightarrow B=e^{-iKa}[A\sin ka+B\cos ka]$；$x=0$，$\psi'$ 有跃变

$$
\Rightarrow\ kA-e^{-iKa}k\big[A\cos(ka)-B\sin(ka)\big]=\frac{2m\alpha}{\hbar^2}B .
$$

$$
A\sin(ka)=\big[e^{iKa}-\cos(ka)\big]B ,
$$

$$
\cos(Ka)=\cos(ka)+\frac{m\alpha}{\hbar^2k}\sin(ka) ,\qquad\text{令 } z\equiv ka,\ \beta\equiv\frac{m\alpha a}{\hbar^2} ,
$$

> **【Dirac comb 的能带条件】**
> 
> $$\cos(Ka)=\cos(z)+\beta\frac{\sin(z)}{z}\equiv f(z),\qquad z\sim ka\sim\frac{\sqrt{2mE}}{\hbar}a,\qquad K=\frac{2\pi n}{aN} .$$
>
> 当 $f(z)$ 超过 $+1$、$-1$，$\cos(Ka)$ 无解，称为 **gap**；有解部分称为 **band**。一个 band 里可以有 $N$ 个解。
>

![图 11](/posts/quantum-mechanics-note-2/fig_11.png)

若一个能带电子填满，需相对大的能量使下一个电子跨越能隙 $\Rightarrow$ 绝缘体；未填满 $\Rightarrow$ 相对小的能量 $\Rightarrow$ 导体。

在绝缘体中掺入一些不同 $q$（价电子数）的原子 $\Rightarrow$ 让 “extra” $e^-$ 进入更高能隙（$V(x)=\alpha\sum\delta(x-ja)$ 的 $\alpha$ 不一样），$\Rightarrow$ create holes in previous one $\Downarrow$ 令弱电流能通过——semiconductor。

free $e^-$ model $\Rightarrow$ 完全导体。

**Problem 5.20**delta function well：$V(x)=\sum_j-\alpha\,\delta(x-ja)$。

![图 12](/posts/quantum-mechanics-note-2/fig_12.png)

此时在 $0< x< a$，

$$
-\frac{\hbar^2}{2m}\frac{d^2}{dx^2}\psi=E\psi,\qquad k\equiv\frac{\sqrt{-2mE}}{\hbar},\qquad \psi''=k^2\psi ,
$$

$\psi(x)=Ae^{kx}+Be^{-kx}$。$\psi$ 在 $x=0$ 处连续：

$$
\psi(0^+)=A+B=\psi(0^-)=e^{-iKa}\psi(a^-)=e^{-iKa}\big(Ae^{ka}+Be^{-ka}\big) ;
$$

$\psi'$ 在 $x=0$ 处突变：

$$
\psi'(0^+)-\psi'(0^-)=-\frac{2m\alpha}{\hbar^2}\psi(0)
$$

$$
\Rightarrow\ k(A-B)-e^{-iKa}k\big(Ae^{ka}-Be^{-ka}\big)=-\frac{2m\alpha}{\hbar^2}(A+B) .
$$

由连续性条件

$$
\Rightarrow\ A\big(1-e^{(k-iK)a}\big)+B\big(1-e^{(-k-iK)a}\big)=0
$$

$$
\Rightarrow\ A=\frac{1-e^{-ka}e^{-iKa}}{e^{ka}e^{-iKa}-1}B=\frac{e^{iKa}-e^{-ka}}{e^{ka}-e^{iKa}}B .
$$

代入跃变条件：

$$
\Big[e^{-iKa}\Big(e^{ka}\frac{e^{iKa}-e^{-ka}}{e^{ka}-e^{iKa}}-e^{-ka}\Big)-\Big(\frac{e^{iKa}-e^{-ka}}{e^{ka}-e^{iKa}}-1\Big)\Big]kB=\frac{2m\alpha}{\hbar^2}\Big(\frac{e^{iKa}-e^{-ka}}{e^{ka}-e^{iKa}}+1\Big)B
$$

$$
\begin{aligned} \Rightarrow\ 1&=\frac{2m\alpha}{k\hbar^2}\, \frac{\dfrac{e^{iKa}-e^{-ka}}{e^{ka}-e^{iKa}}+1}{\dfrac{e^{ka}-e^{-iKa}}{e^{ka}-e^{iKa}}-e^{-iKa}e^{-ka}-\dfrac{2e^{iKa}-e^{-ka}-e^{ka}}{e^{ka}-e^{iKa}}}\\ &=\frac{2m\alpha}{k\hbar^2}\,\frac{e^{ka}-e^{-ka}}{e^{ka}-e^{-iKa}-(e^{-iKa}-e^{-ka})-2e^{iKa}+e^{-ka}+e^{ka}}\\ &=\frac{m\alpha}{k\hbar^2}\,\frac{\sinh(ka)}{\cosh(ka)-\cos(Ka)} \end{aligned}
$$

$$
\Rightarrow\ \cosh(ka)-\cos(Ka)=\frac{m\alpha}{k\hbar^2}\sinh(ka) ;\qquad ka\equiv z,\quad \beta\equiv\frac{m\alpha a}{\hbar^2} ,
$$

> **【Delta function well 的能带条件】**
> 
> $$\cos(Ka)=\cosh(z)-\beta\frac{\sinh(z)}{z} .$$
>

## M.Q.M.　5.4　Variational Method

**变分法**（variational method）：不知道基态 $|0\rangle$ 的情况下确定（近似）基态能 $E_0$。trial ket $|\tilde 0\rangle$，

$$
\bar H\equiv\frac{\langle \tilde 0|H|\tilde 0\rangle}{\langle \tilde 0|\tilde 0\rangle} .
$$

> **【变分原理】**
>
> Thm.$\bar H\geq E_0$，“$=$” $\Leftrightarrow$ $|\tilde 0\rangle=|0\rangle$。

*证明.* $|\tilde 0\rangle=\sum_k|k\rangle\langle k|\tilde 0\rangle$，$H|k\rangle=E_k|k\rangle$

$$
\begin{aligned} &\Rightarrow\ H|\tilde 0\rangle=\sum_kE_k|k\rangle\langle k|\tilde 0\rangle\\ &\Rightarrow\ \langle \tilde 0|H|\tilde 0\rangle=\sum_kE_k\langle \tilde 0|k\rangle\langle k|\tilde 0\rangle\geq\sum_kE_0\langle \tilde 0|k\rangle\langle k|\tilde 0\rangle\\ &\Rightarrow\ \bar H\geq E_0,\qquad \text{“}=\text{”}\Leftrightarrow|\tilde 0\rangle=|0\rangle . \end{aligned}
$$

$\square$

另一叙述方式——变分叙述：若 $|\tilde 0\rangle=|0\rangle$，则 $\bar H$ 取极小，则变分 $|\tilde 0\rangle\to|\tilde 0\rangle+\delta|\tilde 0\rangle$，有 $\delta\bar H=0$。

令 $|\tilde 0\rangle=|\tilde 0(\lambda_1,\lambda_2,\dots)\rangle$，$\lambda_i$：parameters。令 $\dfrac{\partial\bar H}{\partial\lambda_i}=0$，并将 $\lambda_i$ 代入 $\bar H$ 中来逼近基态能 $E_0$。

**例 15** H-atom　 若猜出 $\langle x|0\rangle\propto e^{-r/a}$，并将 $a$ 视为 parameter。令 $|\tilde 0(a)\rangle=e^{-r/a}$，

$$
\frac{\partial\bar H}{\partial a}=0\ \Rightarrow\ \bar H_{\min}=-\frac{e^2}{2a_0}\qquad(a_0:\ \text{Bohr radius}) .
$$

**例 16** 一维无限深势阱　 $V(x)=\left\{\begin{aligned}&0, && |x|< a\\ &\infty, && |x|>a\end{aligned}\right.$。由边条件猜 $\psi(x)=A(a^2-x^2)$，则 $\bar H=\dfrac{10}{\pi^2}E_0\simeq1.0132E_0$，十分接近。还可令 $\langle x|\tilde 0\rangle=|a|^\lambda-|x|^\lambda$，$\lambda$ 视为 parameter：

$$
\bar H=\frac{(\lambda+1)(2\lambda+1)}{(2\lambda-1)}\frac{\hbar^2}{4ma^2}\ \Rightarrow\ \lambda_0=\frac{1+\sqrt6}{2},\qquad \bar H_{\min}=\Big(\frac{5+2\sqrt6}{\pi^2}\Big)E_0\simeq1.00298E_0 .
$$

想知道与 $|0\rangle$ 具体有多接近，我们有不等式

$$
\bar H_{\min}=\sum_{k=0}^\infty|\langle k|\tilde 0\rangle|^2E_k\geq|\langle 0|\tilde 0\rangle|^2E_0+E_1\big(1-|\langle 0|\tilde 0\rangle|^2\big) .
$$

$\langle 0|\tilde 0\rangle$ 表述了 $|\tilde 0\rangle$（trial ket）在 $|0\rangle$ 的分量大小（具体与真实 $|0\rangle$ 差多远）。$\langle 0|\tilde 0\rangle=\cos\theta$，$\theta$ 越小，表示越接近 $|0\rangle$。

### 含时势与相互作用绘景

至今为止的假设：$V(\vec r,t)=V(\vec r)$，故 TDSE $H\Psi=i\hbar\dfrac{\partial\Psi}{\partial t}$ 可分离变量并变为 TISE $H\psi=E\psi$，$\Psi=\psi e^{-iEt/\hbar}$。

因子 $e^{-iEt/\hbar}$ 的模方为 1，故 $|\Psi|^2=|\psi|^2$ 与 $t$ 无关 $\Rightarrow$ $|\Psi|^2$、$E$、…等，均与 $t$ 无关。

现在关心 quantum jumps，引入 time-dependent potential。但几乎无严格解，但我们可用微扰论解 time-dependent portion 较小的微扰。

Split $H$ into $H=H_0+V(t)$，$H_0$ Time Independent $\Rightarrow$ $H_0|n\rangle=E_n|n\rangle$ 可解其 eigenvalue、eigenket（已知）。

一般，$V(t)\neq0$ 会使粒子在各 $|i\rangle$ 态之间跃迁（transition）。

设态初态 $|\alpha\rangle=\sum_nc_n(0)|n\rangle$。We wish to find $c_n(t)$ for $t>0$，$H=H^0+V(t)$，s.t.

$$
{}|\alpha,t_0=0;t\rangle=\sum_nc_n(t)\,e^{-iE_nt/\hbar}|n\rangle .
$$

We separated the time dependence of the coefficient of $|n\rangle$, and $e^{-iE_nt/\hbar}$ is always present. In this way, $c_n(t)$ solely depends on $V(t)$, and $c_n(t)\equiv c_n(0)$ if $V(t)=0$.

#### The Interaction Picture

The system’s state ket coincide with $|\alpha\rangle$ at $t=t_0$; later, we denote the state ket in the Schrödinger picture by $|\alpha,t_0;t\rangle_S$（$S$：说明 we deal with the state ket of the Schrödinger picture）。

$$
{}|\alpha,t_0;t\rangle_I=e^{iH_0t/\hbar}|\alpha,t_0;t\rangle_S ,
$$

$|\ \rangle_I$ $\Rightarrow$ Interaction picture。At $t=0$，$|\ \rangle_I$ 显然与 $|\ \rangle_S$ 重合。

For operators (representing observables) we define observables in the interaction picture as

$$
A_I\equiv e^{iH_0t/\hbar}A_S\,e^{-iH_0t/\hbar} .
$$

In particular

$$
V_I=e^{iH_0t/\hbar}\,V\,e^{-iH_0t/\hbar} .
$$

## Chapter 9　The WKB Approximation

能量为 $E$ 的粒子，通过势场 $V(x)$：

$$
\begin{aligned} E>V:&\quad \psi(x)=Ae^{\pm ikx},\quad k\equiv\sqrt{2m(E-V)}/\hbar;\\ E< V:&\quad \psi(x)=Ae^{\pm\kappa x},\quad \kappa\equiv\sqrt{2m(V-E)}/\hbar;\\ \text{turning point}:&\quad E\approx V . \end{aligned}
$$

### 9.1　The “Classical” Region

TISE

$$
-\frac{\hbar^2}{2m}\frac{d^2\psi}{dx^2}+V(x)\psi=E\psi\ \Rightarrow\ \frac{d^2\psi}{dx^2}=-\frac{p^2}{\hbar^2}\psi,\qquad p(x)\equiv\sqrt{2m(E-V(x))} .
$$

令解为 $\psi(x)=A(x)e^{i\phi(x)}$，$A,\phi\in\mathbb R$，则

$$
\frac{d\psi}{dx}=(A'+iA\phi')e^{i\phi},\qquad \frac{d^2\psi}{dx^2}=\big[A''+2iA'\phi'+iA\phi''-A(\phi')^2\big]e^{i\phi} .
$$

代入方程得

$$
A''+2iA'\phi'+iA\phi''-A(\phi')^2=-\frac{p^2}{\hbar^2}A ,
$$

由于 $A,\phi\in\mathbb R$，实部虚部各得一方程：

$$
\left\{ \begin{aligned} &A''-A(\phi')^2+\frac{p^2}{\hbar^2}A=0\\ &2A'\phi'+A\phi''=0 \end{aligned} \right. \qquad\text{或}\qquad \left\{ \begin{aligned} &A''=A\Big[(\phi')^2-\frac{p^2}{\hbar^2}\Big]\\ &(A^2\phi')'=0 \end{aligned} \right.
$$

$$
\Rightarrow\ A^2\phi'=C^2\quad\text{or}\quad A=\frac{C}{\sqrt{\phi'}} .
$$

第一个方程近似求解：Approximation：$A$ varies slowly $\Rightarrow$ $A''$ negligible，

$$
\begin{aligned} &\phi'^2=\frac{p^2}{\hbar^2}\ \to\ \frac{d\phi}{dx}=\pm\frac p\hbar\\ \Rightarrow\ &\phi(x)=\pm\frac1\hbar\int p(x)\,dx\\ \Rightarrow\ &\psi(x)\cong\frac{C}{\sqrt{p(x)}}e^{\pm\frac i\hbar\int p(x)dx}\\ \Rightarrow\ &|\psi(x)|^2\propto\frac{|C|^2}{p(x)}\qquad\text{与经典相符} . \end{aligned}
$$

**例 17** Example 1. Potential well with two vertical walls　

![图 13](/posts/quantum-mechanics-note-2/fig_13.png)

则

$$
\psi(x)\cong\frac1{\sqrt{p(x)}}\big[C_+e^{i\phi(x)}+C_-e^{-i\phi(x)}\big]\quad\text{或}\quad \psi(x)\cong\frac1{\sqrt{p(x)}}\big[C_1\sin\phi+C_2\cos\phi\big],
$$

$$
\phi(x)=\frac1\hbar\int_0^xp(x')\,dx' .
$$

则由于 $\psi(0)=0$，则 $\psi(x)=C\dfrac1{\sqrt{p(x)}}\sin(\phi(x))$；又由于 $\psi(a)=0$，则 $\phi(a)=n\pi$。

> **【WKB 量子化条件（两侧竖直墙）】**
> 
> $$\int_0^ap(x)\,dx=n\pi\hbar .$$
>

把 $\int_0^ap(x)dx=n\pi\hbar$，$p(x)\equiv\sqrt{2m(E-V)}$ 应用于 1D infinite potential well

$$
\Rightarrow\ a\sqrt{2mE}=n\pi\hbar\ \Rightarrow\ E_n=\frac{n^2\pi^2\hbar^2}{2ma^2} .
$$

**Problem 9.1**WKB：

![图 14](/posts/quantum-mechanics-note-2/fig_14.png)

$$
\begin{aligned} \int_0^ap(x)\,dx=n\pi\hbar&=\frac a2\sqrt{2mE}+\frac a2\sqrt{2m(E-V_0)}\\ \frac{2n\pi\hbar}{\sqrt{2m}\,a}&=\sqrt E+\sqrt{E-V_0}\\ \Rightarrow\ 2E-V_0+2\sqrt E\sqrt{E-V_0}&=\frac{2n^2\pi^2\hbar^2}{ma^2}\\ 4E(E-V_0)&=\Big(V_0+\frac{2n^2\pi^2\hbar^2}{ma^2}\Big)^2+4E^2-4E\Big(V_0+\frac{2n^2\pi^2\hbar^2}{ma^2}\Big)\\ \Rightarrow\ E\cdot\frac{8n^2\pi^2\hbar^2}{ma^2}&=\Big(V_0+\frac{2n^2\pi^2\hbar^2}{ma^2}\Big)^2\\ \Rightarrow\ E_n&=\frac{\Big(V_0+\frac{2n^2\pi^2\hbar^2}{ma^2}\Big)^2}{\frac{8n^2\pi^2\hbar^2}{ma^2}}=E_n^0+\frac{V_0}{2}+\frac{V_0^2}{16E_n^0} . \end{aligned}
$$

一阶微扰论 $\to E_n\cong E_n^0+\frac{V_0}{2}$；$n$ 很大时，$E_n\sim E_n^0+\frac{V_0}{2}$。

**Problem 9.2**另一种推导 WKB 方法，按 $\hbar$ 幂级数展开。令 $\psi(x)=e^{if(x)/\hbar}$，$f\in\mathbb C$，代入 Schrödinger Eq.：

$$
i\hbar f''-(f')^2+p^2=0 .
$$

将 $f$ 写成 $\hbar$ 的幂级数

$$
f(x)=f_0(x)+\hbar f_1(x)+\hbar^2f_2(x)+\cdots ,
$$

则 $f'=f_0'+\hbar f_1'+\hbar^2f_2'+\cdots$，$f''=f_0''+\hbar f_1''+\hbar^2f_2''+\cdots$。代入方程

$$
i\hbar(f_0''+\hbar f_1''+\hbar^2f_2'')-(f_0'+\hbar f_1'+\hbar^2f_2')^2+p^2=0 .
$$

比较系数得

$$
(f_0')^2=p^2,\qquad if_0''=2f_0'f_1',\qquad if_1''=2f_0'f_2'+(f_1')^2,\qquad\text{etc.}
$$

$$
f_0'=\pm p=\pm\sqrt{2m(E-V(x))}\ \Rightarrow\ f_0=\pm\int p(x)\,dx ,
$$

$$
f_1'=\frac{if_0''}{2f_0'}=i\,\frac{\sqrt{2m}\,\frac{-V'}{2\sqrt{E-V(x)}}}{2\sqrt{2m}\sqrt{E-V}}=-i\frac{V'}{4(E-V)}=\frac i4\frac{d}{dx}\ln(E-V) .
$$

$$
\begin{aligned} \Rightarrow\ &f_1'=i\frac{d\ln p}{2}\ \Rightarrow\ f_1=\frac i2\ln p+\text{const}\\ \Rightarrow\ &\psi=\exp\Big(\frac{if}{\hbar}\Big)\cong\exp\Big(\frac{i(f_0+f_1\hbar)}{\hbar}\Big) =\exp\Big(-\frac12\ln p+\text{const}\Big)\exp\Big(\pm\frac{i\int p}{\hbar}\Big)\\ &\phantom{\psi}=\frac{C}{\sqrt p}\exp\Big(\pm\frac i\hbar\int p\Big)\qquad\text{一致} . \end{aligned}
$$

### 2　Tunneling

之前假设 $E>V$ $\Rightarrow$ $p(x)\in\mathbb R$。现在可写下 $E< V$ 区域的结果（非经典区）：

$$
\psi(x)=\frac{C}{\sqrt{|p(x)|}}e^{\pm\frac1\hbar\int|p(x)|dx} .
$$

如右图：

![图 15](/posts/quantum-mechanics-note-2/fig_15.png)

$$
\begin{aligned} &\text{左侧}\ (x<0):\quad \psi=Ae^{ikx}+Be^{-ikx},\qquad k\equiv\sqrt{2mE}/\hbar;\\ &\text{右侧}\ (x>a):\quad \psi=Fe^{ikx} . \end{aligned}
$$

transmission probability $T=\dfrac{|F|^2}{|A|^2}$。在 tunneling region

$$
\psi(x)\cong\frac{C}{\sqrt{|p(x)|}}e^{\frac1\hbar\int_0^x|p|dx'}+\frac{D}{\sqrt{|p(x)|}}e^{-\frac1\hbar\int_0^x|p|dx'} .
$$

第一项指数增长，若 barrier 非常高或宽，则隧穿概率小，$C\to0$。then the total decrease：

$$
\frac{|F|}{|A|}\sim e^{-\frac1\hbar\int_0^a|p(x')|dx'} ,
$$

> **【WKB 隧穿概率】**
> 
> $$T=\Big(\frac{|F|}{|A|}\Big)^2\cong e^{-2\gamma},\qquad \gamma\equiv\frac1\hbar\int_0^a|p(x)|\,dx .$$
>

**例 18** Example 9.2Gamow’s theory of $\alpha$ decay　 铀核的 $\alpha$ 衰变。$\alpha$ 粒子：2 质子 2 中子（$2e$）。当距离够远能脱离核力时，被剩余电荷排斥（$Ze$，核剩余电量）。但之前还需经过一个已知的 potential barrier，视为有限深势阱（代表吸引的核力）。

![图 16](/posts/quantum-mechanics-note-2/fig_16.png)

$E$ 为放出的 $\alpha$ 粒子能量，则 outer turning point

$$
\frac1{4\pi\varepsilon_0}\frac{(Ze)(2e)}{r_2}=E .
$$

此问题中

$$
\begin{aligned} \gamma&=\frac1\hbar\int_{r_1}^{r_2}\sqrt{2m\Big(\frac1{4\pi\varepsilon_0}\frac{2Ze^2}{r}-E\Big)}\,dr =\frac{\sqrt{2mE}}{\hbar}\int_{r_1}^{r_2}\sqrt{\frac{r_2}{r}-1}\,dr , \end{aligned}
$$

令 $r=r_2\sin^2u$：

$$
\begin{aligned} \int_{r_1}^{r_2}\sqrt{\frac{r_2}{r}-1}\,dr&=\int_{\sin^{-1}\sqrt{r_1/r_2}}^{\pi/2}\cot u\cdot2r_2\sin u\cos u\,du =2r_2\int_{\sin^{-1}\sqrt{r_1/r_2}}^{\pi/2}\cos^2u\,du\\ &=r_2\arctan\sqrt{\frac{r_2}{r_1}-1}-r_1\sqrt{\frac{r_2}{r_1}-1}\\ &\overset{\text{或}}{=}r_2\Big(\frac\pi2-\arcsin\sqrt{\frac{r_1}{r_2}}\Big)-\sqrt{r_1(r_2-r_1)} . \end{aligned}
$$

或 $r_1\ll r_2$，则化简

$$
\gamma\cong\frac{\sqrt{2mE}}{\hbar}\Big[\frac\pi2r_2-2\sqrt{r_1r_2}\Big]=K_1\frac{Z}{\sqrt E}-K_2\sqrt{Zr_1} ,
$$

$$
K_1\equiv\Big(\frac{e^2}{4\pi\varepsilon_0}\Big)\frac{\pi\sqrt{2m}}{\hbar}=1.980\ \text{MeV}^{1/2},\qquad K_2\equiv\Big(\frac{e^2}{4\pi\varepsilon_0}\Big)^{1/2}\frac{4\sqrt m}{\hbar}=1.485\ \text{fm}^{-1/2} .
$$

用 WKB 近似处理有限深势阱内情况，粒子在墙壁间振荡，与 “wall” 撞击时间间隔 $T=\dfrac{2r_1}{v}$。每次撞击有 $e^{-2\gamma}$ 概率逃逸，则

$$
\tau=\frac{2r_1}{v}e^{2\gamma}\qquad\text{(lifetime)} .
$$

不过 $v$ 未知，but it hardly matters：从一个放射核到另一放射核时，指数因子 varies over a fantastic range（25 个数量级），相比之下对 $v$ 不敏感。

用在 finite potential step 上：

$$
\begin{aligned} T&=e^{-2\gamma},\qquad \gamma=\frac1\hbar\int_0^{2a}\sqrt{2m(V_0-E)}\,dx=\frac{2a}{\hbar}\sqrt{2m(V_0-E)},\\ T&\approx e^{-4a\sqrt{2m(V_0-E)}/\hbar} . \end{aligned}
$$

严格解

$$
T=\frac{1}{1+\frac{V_0^2}{4E(V_0-E)}\sinh^2\gamma} .
$$

$\gamma\gg1$ 时，

$$
T_{\text{WKB}}=e^{-2\gamma},\qquad T_{\text{exact}}\approx\frac{1}{1+\frac{V_0^2}{16E(V_0-E)}e^{2\gamma}}\approx\Big\{\frac{16E(V_0-E)}{V_0^2}\Big\}e^{-2\gamma} ,
$$

$E$ 主导项在 $e^{-2\gamma}$ 中。

**Problem 9.4**Lifetimes of U$^{238}$ & Po$^{212}$。核密度大致为常数 $\Rightarrow$ $r_1^3$ 正比于 $A$，大致有 $r_1\cong(1.07\,\text{fm})A^{1/3}$。放出 $\alpha$ 粒子能量

$$
E=\underbrace{m_pc^2}_{\text{parent}}-\underbrace{m_dc^2}_{\text{daughter}}-m_\alpha c^2 .
$$

取 $E=\frac12m_\alpha v^2$ 的近似，可得 $\tau=\Big(\dfrac{2r_1}{v}\Big)e^{2\gamma}$，得

$$
\tau(\text{U}^{238})=2.4\times10^{14}\ \text{yrs},\qquad \tau(\text{Po}^{212})=3.2\times10^{-4}\ \text{s} ;
$$

实验 $\tau(\text{U}^{238})=6\times10^9$ yrs，$\tau(\text{Po}^{212})=0.5\ \mu$s。

### 3　The Connection Formulas

我们处理了边界为 vertical wall 的情形，而边界不是突变的情形近似也不错。但在 turning point 附近，WKB 近似失效。先处理 bound state problem：

![图 17](/posts/quantum-mechanics-note-2/fig_17.png)

在 turning point 附近，$p(x)\to0$，$\dfrac1{\sqrt p}\to\infty$。在 $x=0$ 附近进行“修补”：一阶线性势

$$
V(x)\cong E+V'(0)x .
$$

线性势的 TISE

$$
-\frac{\hbar^2}{2m}\psi''+\big[E+V'(0)x\big]\psi=E\psi ,
$$

或

$$
\frac{d^2\psi_p}{dx^2}=\alpha^3x\psi_p,\qquad \alpha\equiv\Big[\frac{2m}{\hbar^2}V'(0)\Big]^{1/3} .
$$

$z\equiv\alpha x$，则 $\dfrac{d^2\psi_p}{dz^2}=z\psi_p$——**Airy 方程**（Airy Equation），解为 **Airy 函数**（Airy Function）：

$$
\text{Ai}(z)=\frac1\pi\int_0^\infty\cos\Big(\frac{s^3}{3}+sz\Big)ds,\qquad \text{Bi}(z)=\frac1\pi\int_0^\infty\Big[e^{-\frac{s^3}{3}+sz}+\sin\Big(\frac{s^3}{3}+sz\Big)\Big]ds .
$$

渐近式：

$$
z\to+\infty:\ \left\{ \begin{aligned} \text{Ai}(z)&\sim\frac{1}{2\sqrt\pi z^{1/4}}e^{-\frac23z^{3/2}}\\ \text{Bi}(z)&\sim\frac{1}{\sqrt\pi z^{1/4}}e^{\frac23z^{3/2}} \end{aligned}\right. \qquad z\to-\infty:\ \left\{ \begin{aligned} \text{Ai}(z)&\sim\frac{1}{\sqrt\pi(-z)^{1/4}}\sin\Big[\frac23(-z)^{3/2}+\frac\pi4\Big]\\ \text{Bi}(z)&\sim\frac{1}{\sqrt\pi(-z)^{1/4}}\cos\Big[\frac23(-z)^{3/2}+\frac\pi4\Big] \end{aligned}\right.
$$

patching region：$\psi_p(x)=a\,\text{Ai}(\alpha x)+b\,\text{Bi}(\alpha x)$，$\psi_p$ 为 $x=0$ turning point 附近的波函数。中间区域要求：(i) 够窄，线性 $V(x)$ 近似成立；(ii) 够宽，WKB 的 $1/\sqrt{|p|}$ 未发散。

![图 18](/posts/quantum-mechanics-note-2/fig_18.png)

overlap region：

$$
p(x)\cong\sqrt{2m\big(E-E-V'(0)x\big)}=\hbar\alpha^{3/2}\sqrt{-x} .
$$

(1)求 Overlap Region 2 的 WKB Approximation。Overlap Region 2 中

$$
\int_0^x|p(x')|dx'\cong\hbar\alpha^{3/2}\int_0^x\sqrt{x'}\,dx'=\frac23\hbar(\alpha x)^{3/2} ,
$$

由此 WKB function 为

$$
\psi(x)\cong\frac{D}{\sqrt\hbar\,\alpha^{3/4}x^{1/4}}e^{-\frac23(\alpha x)^{3/2}}\qquad\text{有一些与 large }z\text{ Airy-function 渐近级数相近的项} .
$$

(2)同时利用 $z\to+\infty$ 的渐近方程求 Overlap Region 2 的 patching region $\psi_p$：

$$
\psi_p\cong a\,\text{Ai}(\alpha x)+b\,\text{Bi}(\alpha x)=\frac{a}{2\sqrt\pi(\alpha x)^{1/4}}e^{-\frac23(\alpha x)^{3/2}}+\frac{b}{\sqrt\pi(\alpha x)^{1/4}}e^{\frac23(\alpha x)^{3/2}} .
$$

我们来对比两个 Approximation function，得

$$
a=\sqrt{\frac{4\pi}{\alpha\hbar}}\,D,\qquad b=0 .
$$

同理对 $x<0$ 部分连接：

$$
\int_x^0p(x')\,dx'\cong\frac23\hbar(-\alpha x)^{3/2} ,
$$

由此写出 WKB 近似解

$$
\psi(x)\cong\frac{1}{\sqrt\hbar\,\alpha^{3/4}(-x)^{1/4}}\Big[Be^{i\frac23(-\alpha x)^{3/2}}+Ce^{-i\frac23(-\alpha x)^{3/2}}\Big] .
$$

同理来写出 $x<0$ Overlap Region 1 的 Airy function（$z\to-\infty$）：

$$
\begin{aligned} \psi_p(x)&\cong\frac{a}{\sqrt\pi(-\alpha x)^{1/4}}\sin\Big[\frac23(-\alpha x)^{3/2}+\frac\pi4\Big]\\ &=\frac{a}{\sqrt\pi(-\alpha x)^{1/4}}\frac1{2i}\Big[e^{i\frac\pi4}e^{i\frac23(-\alpha x)^{3/2}}-e^{-i\frac\pi4}e^{-i\frac23(-\alpha x)^{3/2}}\Big] , \end{aligned}
$$

对比后得 $B=-ie^{i\pi/4}D$，$C=ie^{-i\pi/4}D$。

以上的是所谓的 **连接公式**（connection formula）：joining the WKB solutions at either side of the turning point。设 $x_2$ 为 turning point，现在可统一写成：

> **【连接公式（右侧 turning point $x_2$）】**
> 
> $$\psi(x)\cong\left\{ \begin{aligned} &\frac{2D}{\sqrt{p(x)}}\sin\Big[\frac1\hbar\int_x^{x_2}p(x')\,dx'+\frac\pi4\Big], && x< x_2\\ &\frac{D}{\sqrt{|p(x)|}}\exp\Big[-\frac1\hbar\int_{x_2}^x|p(x')|\,dx'\Big], && x>x_2 \end{aligned} \right.$$
>

**例 19** Example 9.3Potential well with one vertical wall　 由上式 $\psi(x)$：

![图 19](/posts/quantum-mechanics-note-2/fig_19.png)

由 $\psi(0)=0$ 得

$$
\psi(0)\propto\sin\Big[\frac1\hbar\int_0^{x_2}p(x')\,dx'+\frac\pi4\Big]=0 ,
$$

故

$$
\int_0^{x_2}p(x)\,dx=\Big(n-\frac14\Big)\pi\hbar .
$$

**例 20** Half-harmonic Oscillator

$$
V(x)=\left\{\begin{aligned}&\tfrac12m\omega^2x^2, && x>0\\ &\infty, && \text{elsewhere}\end{aligned}\right.
$$

则 $p(x)=m\omega\sqrt{x_2^2-x^2}$，$x_2\equiv\dfrac1\omega\sqrt{\dfrac{2E}{m}}$，

$$
\int_0^{x_2}p(x)\,dx=m\omega\int_0^{x_2}\sqrt{x_2^2-x^2}\,dx=\frac\pi4m\omega x_2^2=\frac{\pi E}{2\omega}\ \Rightarrow\ E_n=\Big(2n-\frac12\Big)\hbar\omega ,
$$

只有一维谐振子奇宇称态。

**例 21** Example 9.4No vertical walls　 则一般存在两个 turning point：

![图 20](/posts/quantum-mechanics-note-2/fig_20.png)

$x_2$ 附近即上面的连接公式；类似地可写出 $x_1$ 附近的波函数：

$$
\psi(x)\cong\left\{ \begin{aligned} &\frac{D'}{\sqrt{|p(x)|}}\exp\Big[-\frac1\hbar\int_x^{x_1}|p(x')|\,dx'\Big], && x< x_1\\ &\frac{2D'}{\sqrt{p(x)}}\sin\Big[\frac1\hbar\int_{x_1}^xp(x')\,dx'+\frac\pi4\Big], && x>x_1 \end{aligned} \right.
$$

来考虑“势阱”内的波函数：

$$
\begin{aligned} \psi(x)&\cong\frac{2D}{\sqrt{p(x)}}\sin\theta_2(x), && \theta_2(x)\equiv\frac1\hbar\int_x^{x_2}p(x')\,dx'+\frac\pi4,\\ \psi(x)&\cong\frac{2D'}{\sqrt{p(x)}}\sin\theta_1(x), && \theta_1(x)=\frac1\hbar\int_{x_1}^xp(x')\,dx'+\frac\pi4 . \end{aligned}
$$

为保证两者相容，则 $\theta_2=-\theta_1+n\pi$，即

$$
\int_{x_1}^{x_2}p(x)\,dx=\Big(n-\frac12\Big)\pi\hbar .
$$

这一量子化条件近似给出形如“碗状”势阱中的能级。

> **【Summary：WKB 量子化条件】**
> 

![图 21](/posts/quantum-mechanics-note-2/fig_21.png)

---

## Part.3 散射理论

电动考试前看闲书，发现自己确实没在好好学习，状态太坏了，快好起来😣

## 曾《量力 I》Chap. 13　散射理论

### 13.1　散射态的一般描述

束缚态理论 $\to$ 能量离散 $\to$ 关注离散的能量本征值、本征态以及态之间的跃迁；实验 $\to$ 谱线观测。

散射态理论 $\to$ 能量连续 $\to$ 关注角分布 & 散射过程中粒子性质变化；实验 $\to$ 一般观测 $r\to\infty$ 时波函数渐近行为。

#### 13.1.1　经典描述

$$
\text{散射截面}\quad \sigma=\frac1{j_i}\Big(\frac{dn}{d\Omega}\Big),\qquad \text{散射总截面}\quad \sigma_t=\int\sigma\,d\Omega .
$$

![图 22](/posts/quantum-mechanics-note-2/fig_22.png)

具体求轨道的 $b$ 与 $\theta$ 的关系，有

$$
\sigma=\Big|\frac{b\,db}{\sin\theta\,d\theta}\Big| .
$$

利用 $b=r\sin\theta$，有

$$
\sigma(\theta)=r\Big|\frac{d(r\sin\theta)}{d\theta}\Big|=r^2\Big|\cos\theta+\sin\theta\frac{d\ln r}{d\theta}\Big| ,
$$

此处用轨道的 $r\sim\theta$ 关系。

**例 22** Coulomb 场　 $V=\dfrac\kappa r$，$\sigma(\theta)=\dfrac{\kappa^2}{16E^2}\dfrac{1}{\sin^4\frac\theta2}$，$\sigma_t=\infty$，长程力。

**例 23** 短程作用势　 $\sigma_t=\pi a^2$，$a$ 为力程。

**例 24** 吸收系数　

![图 23](/posts/quantum-mechanics-note-2/fig_23.png)

单位体积中有 $n_0$ 个散射中心，经过 $dx$，

$$
dj=-j\sigma_tn_0\,dx ,\qquad \text{从而}\quad j(x)=j(0)\exp(-\sigma_tn_0x)=j(0)\exp(-\lambda x) ,
$$

$\lambda=n_0\sigma_t$ 为**吸收系数**（absorption coefficient）。

#### 13.1.2　量子描述

$\psi$ 由入射波与散射波组成，且关注 $r\to\infty$ 的渐近式：

$$
\psi\xrightarrow{r\to\infty}\underbrace{\exp(ikz)}_{\text{入射波}}+f(\theta)\underbrace{\frac{\exp(ikr)}{r}}_{\text{出射球波}} ,
$$

$f(\theta)$：**散射波幅**（scattering amplitude）（量纲为 L）。流密度：$\vec j=\dfrac{i\hbar}{2m}(\psi\nabla\psi^*-\psi^*\nabla\psi)$。

入射流密度 $j_i=\hbar k/\mu$；散射流密度

$$
j_s=\frac{i\hbar}{2\mu}\Big\{f(\theta)\frac{\exp(ikr)}{r}\frac{\partial}{\partial r}\Big(f^*(\theta)\frac{\exp(-ikr)}{r}\Big)+\text{c.c.}\Big\}=\frac{\hbar k}{\mu}|f(\theta)|^2/r^2\qquad\text{（c.c.：共轭项）}.
$$

则 $\theta$ 方向立体角元 $d\Omega$，单位时间出射粒子数为

$$
dn=j_sr^2d\Omega=\frac{\hbar k}{\mu}|f(\theta)|^2d\Omega ,
$$

> **【微分散射截面与散射波幅】**
> 
> $$\sigma(\theta)=\frac1{j_i}\frac{dn}{d\Omega}=|f(\theta)|^2 .$$
>

此为微分散射截面 $\sigma(\theta)$ 与散射波幅 $f(\theta)$ 的关系。推导利用了 QM 中的流密度。$f(\theta)$ 可由 Schrödinger 求解得到，并令 $r\to\infty$：

$$
\Big[-\frac{\hbar^2}{2\mu}\nabla^2+\underbrace{V(r)}_{\text{散射势}}\Big]\psi=E\psi .
$$

可证：远处（$r\to\infty$），除 $\theta\sim0^\circ$ 处，干涉效应可忽略。

*证明.*

$$
\vec j=\frac{\hbar}{2i\mu}(\psi^*\nabla\psi-\psi\nabla\psi^*),\qquad \nabla=\vec e_r\frac{\partial}{\partial r}+\vec e_\theta\frac1r\frac{\partial}{\partial\theta}+\vec e_\varphi\frac{1}{r\sin\theta}\frac{\partial}{\partial\varphi} ,
$$

将 $\psi\sim\exp(ikz)+\dfrac{f(\theta)}{r}\exp(ikr)$ 代入。$\psi$ 与 $\varphi$ 无关，$j_\varphi=0$。而

$$
\begin{aligned} j_r&=\frac{\hbar}{2i\mu}\Big\{\Big[\exp(-ikz)+f(\theta)^*\frac1r\exp(-ikr)\Big]\times\frac{\partial}{\partial r}\Big[\exp(ikz)+f(\theta)\frac1r\exp(ikr)\Big]-\text{c.c.}\Big\},\\ j_\theta&=\frac{\hbar}{2i\mu}\Big\{\Big[\exp(-ikz)+f(\theta)^*\frac1r\exp(-ikr)\Big]\times\frac1r\frac{\partial}{\partial\theta}\Big[\exp(ikz)+f(\theta)\frac1r\exp(ikr)\Big]-\text{c.c.}\Big\}, \end{aligned}
$$

$z=r\cos\theta$。仔细计算：

$$
\begin{aligned} j_r&=\frac{\hbar k}{\mu}\Big(\cos\theta+\frac1{r^2}|f|^2\Big)+\frac{\hbar}{2\mu}\Big\{f(\theta)\big[kr(1+\cos\theta)+i\big]\frac1{r^2}\exp[ik(r-z)]+\text{c.c.}\Big\},\\ j_\theta&=-\frac{\hbar k}{\mu}\sin\theta+\frac{\hbar}{2i\mu}\Big\{(f'-ikr\sin\theta)\frac1{r^2}\exp[ik(r-z)]-\text{c.c.}\Big\}+\frac{\hbar}{2i\mu}(f'f^*-ff^{*\prime})/r^3 . \end{aligned}
$$

$r\to\infty$：$\dfrac1{r^3}$ 项可略；$[kr(1+\cos\theta)+i]$ 可略去 $i$；$(f'-ikr\sin\theta)$ 在 $\theta$ 不太小的情况下，可略去 $f'$。从而

$$
\begin{aligned} j_r&=\frac{\hbar k}{\mu}\Big(\cos\theta+\frac{|f|^2}{r^2}+\frac{1+\cos\theta}{2r}\big\{f\exp[ik(r-z)]+f^*\exp[-ik(r-z)]\big\}\Big),\\ j_\theta&=\frac{\hbar k}{\mu}\Big(-\sin\theta-\frac{\sin\theta}{2r}\big\{f\exp[ik(r-z)]+f^*\exp[-ik(r-z)]\big\}\Big). \end{aligned}
$$

其中 $\cos\theta$、$-\sin\theta$ 与 $r$ 无关，代表入射流密度在 $\hat r$、$\hat\theta$ 的方向；$|f|^2/r^2$ 为散射粒子流密度，仅是 $\big|\frac fr\exp(ikr)\big|^2$ 的模方；其余为干涉项。

干涉项中有角向迅变因子 $\exp[ik(r-z)]=\exp[ikr(1-\cos\theta)]$，$r$ 很大时，$\theta$ 变化很小，$kr(1-\cos\theta)$ 便变化很多（除了 $\theta\approx0^\circ$ 附近），在实际观测立体角 $\Delta\Omega$ 范围内相互抵消。故除了 $\theta\approx0^\circ$ 附近，入射–散射波的干涉可忽略。 $\square$

### 13.2　Born 近似

#### 13.2.1　Green 函数、Lippmann–Schwinger 方程

$V(\vec r)$ 散射场 $\to$ Schrödinger 方程

$$
\Big[-\frac{\hbar^2}{2\mu}\nabla^2+V(r)\Big]\psi=E\psi\ \to\ (\nabla^2+k^2)\psi=\frac{2\mu}{\hbar^2}V(\vec r)\psi(\vec r),\qquad E=\frac{\hbar^2k^2}{2\mu} .
$$

$\psi(\vec r)$ 满足边条件

$$
\psi(\vec r)\xrightarrow{r\to\infty}\exp(i\vec k\cdot\vec r)+f(\theta,\varphi)\frac{\exp(ikr)}{r},\qquad \vec k\ \text{为入射波} .
$$

令

$$
(\nabla^2+k^2)G(\vec r,\vec r')=\delta(\vec r-\vec r') ,
$$

$$
\begin{aligned} &\int_\Omega\big[\psi(\vec r)(\nabla^2+k^2)G(\vec r,\vec r')-G(\vec r,\vec r')(\nabla^2+k^2)\psi(\vec r)\big]d^3\vec r\\ ={}&\psi(\vec r')-\int\frac{2\mu}{\hbar^2}V(\vec r)G(\vec r,\vec r')\psi(\vec r)\,d^3\vec r\\ ={}&\oint_\Sigma\big(\psi(\vec r)\nabla G(\vec r,\vec r')-G(\vec r,\vec r')\nabla\psi(\vec r)\big)\cdot d\vec\Sigma=0 , \end{aligned}
$$

从而

$$
\psi(\vec r)=\frac{2\mu}{\hbar^2}\int d^3r'\,G(\vec r,\vec r')V(\vec r')\psi(\vec r') .
$$

解不唯一，令 $\psi$ 加上一个 $(\nabla^2+k^2)\psi^{(0)}=0$ 的齐次解也可以。这种不确定性可由入射波、出射波边条件确定。对有限力程：$\psi_i(\vec r)\xrightarrow{r\to\infty}\exp(i\vec k\cdot\vec r)$（入射波边条件）恰好是齐次解。令

$$
\psi(\vec r)=\psi_i(\vec r)+\psi_{sc}(\vec r)=\exp(i\vec k\cdot\vec r)+\frac{2\mu}{\hbar^2}\int d^3r'\,G(\vec r,\vec r')V(\vec r')\psi(\vec r') ,
$$

出射波边条件

$$
\psi_{sc}(\vec r)=\frac{2\mu}{\hbar^2}\int d^3r'\,G(\vec r,\vec r')V(\vec r')\psi(\vec r')\xrightarrow{r\to\infty}f(\theta,\varphi)\frac{\exp(ikr)}{r} .
$$

**Green 函数的求解**：由空间平移不变性 $G(\vec r,\vec r')=G(\vec r-\vec r')$。Fourier 变换

$$
G(\vec r-\vec r')=\int d^3q\,\exp[i\vec q\cdot(\vec r-\vec r')]\,\tilde G(\vec q) ,
$$

由

$$
\delta(\vec r-\vec r')=\frac1{(2\pi)^3}\int d^3q\,\exp[i\vec q\cdot(\vec r-\vec r')],\qquad \nabla^2\exp[i\vec q\cdot(\vec r-\vec r')]=-q^2\exp[i\vec q\cdot(\vec r-\vec r')] ,
$$

代入 $(\nabla^2+k^2)G(\vec r,\vec r')=\delta(\vec r-\vec r')$：

$$
\int d^3q\,(-q^2+k^2)\exp[i\vec q\cdot(\vec r-\vec r')]\tilde G(\vec q)=\frac1{(2\pi)^3}\int d^3q\,\exp[i\vec q\cdot(\vec r-\vec r')] ,
$$

$$
(-q^2+k^2)\tilde G(\vec q)=\frac1{(2\pi)^3}\ \Rightarrow\ \tilde G(\vec q)=-\frac1{(2\pi)^3}\frac1{q^2-k^2} .
$$

因此

$$
G(\vec r-\vec r')=-\frac1{(2\pi)^3}\int d^3q\,\frac1{q^2-k^2}\exp[i\vec q\cdot(\vec r-\vec r')] ,
$$

$$
\begin{aligned} G(\vec R)&=-\frac1{(2\pi)^3}\int d^3q\,\frac{\exp[i\vec q\cdot\vec R]}{q^2-k^2}\\ &\overset{\text{球坐标}}{=}-\frac1{(2\pi)^3}\int_0^\infty q^2dq\int_0^\pi\sin\theta\,d\theta\int_0^{2\pi}d\varphi\,\frac{\exp(iqR\cos\theta)}{q^2-k^2}\\ &=\frac1{(2\pi)^2}\int_0^\infty\frac{q^2}{q^2-k^2}dq\int_0^\pi\exp(iqR\cos\theta)\,d(\cos\theta)\\ &=-\frac1{(2\pi)^2iR}\int_0^\infty\frac{q}{q^2-k^2}dq\,\big[\exp(iqR)-\exp(-iqR)\big]\\ &=-\frac1{(2\pi)^2iR}\int_{-\infty}^{+\infty}\frac{q\exp(iqR)}{q^2-k^2}dq , \end{aligned}
$$

留数定理求积分：

$$
G(\vec R)=-\frac1{4\pi R}\exp(ikR),\qquad\text{即}\quad G(\vec r-\vec r')=-\frac{\exp(ik|\vec r-\vec r'|)}{4\pi|\vec r-\vec r'|} .
$$

> **【Lippmann–Schwinger 方程】**
> 
> $$\psi(\vec r)=\exp(i\vec k\cdot\vec r)-\frac{\mu}{2\pi\hbar^2}\int d^3r'\,\frac{\exp(ik|\vec r-\vec r'|)}{|\vec r-\vec r'|}V(\vec r')\psi(\vec r')$$
>
> 此为积分方程。
>

#### 13.2.2　Born 近似

将势场视为微扰，则积分方程可用于迭代求解，以 $\psi^{(0)}(\vec r)=\exp(i\vec k\cdot\vec r)$ 为零级解：

$$
\psi(\vec r)=\exp(i\vec k\cdot\vec r)-\frac{\mu}{2\pi\hbar^2}\int d^3r'\times\frac{\exp(ik|\vec r-\vec r'|)}{|\vec r-\vec r'|}V(\vec r')\exp(i\vec k\cdot\vec r') ,
$$

与 $r\to\infty$ 出射波边条件比对，即得散射波幅 $f$。

已假设 $V(\vec r)$ 为短程势，则积分域有限。$r\to\infty$ 时

$$
{}|\vec r-\vec r'|=(r^2-2\vec r\cdot\vec r'+r'^2)^{1/2}\approx r(1-\vec r\cdot\vec r'/r^2) .
$$

分母的 $|\vec r-\vec r'|$ 缓变，可用 $r$ 代替；但分子不行：

$$
\exp(ik|\vec r-\vec r'|)\approx\exp\Big(ikr\Big(1-\frac{\vec r\cdot\vec r'}{r^2}\Big)\Big)\approx\exp(ikr-i\vec k_f\cdot\vec r') ,
$$

$\vec k_f=k\dfrac{\vec r}{r}$，$\hbar\vec k_f$ 为出射粒子动量，对于弹性散射 $|\vec k_f|=k$。可得

$$
\psi_{sc}(\vec r)\xrightarrow{r\to\infty}-\frac{\mu\exp(ikr)}{2\pi\hbar^2r}\int d^3r'\exp[-i(\vec k_f-\vec k)\cdot\vec r']V(\vec r') ,
$$

散射波边条件 $\psi_{sc}(\vec r)\xrightarrow{r\to\infty}f(\theta,\varphi)\dfrac{\exp(ikr)}{r}$，则

> **【一级 Born 近似】**
> 
> $$f(\theta,\varphi)=f(\vec k,\vec k_f)=-\frac{\mu}{2\pi\hbar^2}\int d^3r'\exp(i\vec q\cdot\vec r')V(\vec r') ,$$
>

$\vec q=\vec k-\vec k_f$ 为转移动量，积分为 $V(\vec r)$ 的 Fourier 变换。

![图 24](/posts/quantum-mechanics-note-2/fig_24.png)

若 $V$ 为中心力场，则 $f$ 与 $\varphi$ 无关：

$$
f(\theta)=-\frac{2\mu}{\hbar^2q}\int_0^\infty r'V(r')\sin(qr')\,dr',\qquad q=2k\sin\frac\theta2
$$

（$\theta$：与散射角有关；$k$：与入射（出射）能量有关）。

微分散射截面

$$
\sigma(\theta)=|f(\theta)|^2=\frac{4\mu^2}{\hbar^4q^2}\Big|\int_0^\infty r'V(r')\sin(qr')\,dr'\Big|^2,\qquad q^2=4k^2\sin^2\frac\theta2 .
$$

Note：$q$ 愈大，$\sigma$ 越小，故对高能（$k$ 很大）粒子，$\sigma(\theta)$ 集中在小角范围。

**Born 近似适用条件**：用了微扰，则要求 $\psi_{sc}$ 相对零阶解 $\psi^{(0)}=\exp(i\vec k\cdot\vec r)$ 确实很小，即 $|\psi_{sc}(\vec r)|\ll|\psi^{(0)}|=1$。而 $V$ 对其影响，应在势心最强，故上述条件等价于

$$
{}|\psi_{sc}(0)|\ll1,\qquad |\psi_{sc}(0)|=\frac{\mu}{2\pi\hbar^2}\Big|\int d^3r'\frac{\exp(ikr')}{r'}V(r')\exp(i\vec k\cdot\vec r')\Big| ,
$$

> **【Born 近似适用条件】**
> 
> $$\frac{2\mu}{\hbar^2k}\Big|\int_0^\infty dr'\exp(ikr')V(r')\sin kr'\Big|\ll1 .$$
>

入射粒子能量低时：$\sin kr'\approx kr'$，$\exp(ikr')\approx1$，则 Born 近似条件化为

$$
\frac{2\mu}{\hbar^2}\Big|\int_0^\infty r'V(r')\,dr'\Big|\ll1 ;
$$

$V(r)$ 力程有限时，上式化为 $\frac{\mu}{\hbar^2}|V_0|r_0^2\ll1$。

入射粒子能量高时，随 $r'$ 振荡快：

$$
\exp(ikr')\sin kr'=\underbrace{\cos kr'\sin kr'}_{\text{振荡快，贡献为 }0}+\underbrace{i\sin^2kr'}_{\text{在 }kr'\lesssim\pi\text{ 区域中对积分有贡献}} ,
$$

值约为 $\int_0^{\pi/k}\sin^2kr'\,dr'=\dfrac1{2k}$。则 Born 近似条件化为

$$
\frac{2\mu}{\hbar^2k}\frac{|V_0|}{2k}\ll1\quad\text{或}\quad \frac{\mu|V_0|}{\hbar^2}r_0^2\ll k^2r_0^2 ,
$$

因为 $k^2r_0^2\gg1$，故在高能区成立。可见 Born 近似在低能、高能区，均成立。

#### 13.2.3　Coulomb 散射的 Born 近似

Coulomb 势为长程力，不妨将 Coulomb 势看成 Yukawa 势

$$
V(r)=\frac{\kappa\exp(-\alpha r)}{r}
$$

的长程极限（$\alpha^{-1}\to\infty$）。对于 Yukawa 势，Born 近似条件为

$$
\frac{2\mu}{\hbar^2}\Big|\int_0^\infty rV(r)\,dr\Big|=\frac{2\mu\kappa}{\hbar^2\alpha}\ll1 ,
$$

$\alpha$ 足够大时上条件成立（暂且不管对 Coulomb $\alpha\to0$）。Born 近似有

$$
\begin{aligned} f(\theta)&=-\frac{2\mu}{\hbar^2q}\int_0^\infty r'V(r')\sin(qr')\,dr'=-\frac{2\mu}{\hbar^2q}\int_0^\infty r'\frac{\kappa e^{-\alpha r'}}{r'}\sin(qr')\,dr'=-\frac{2\mu\kappa}{\hbar^2}\frac1{\alpha^2+q^2},\\ \sigma(\theta)&=|f(\theta)|^2=\frac{4\mu^2\kappa^2}{\hbar^4}\frac1{(\alpha^2+q^2)^2}\xrightarrow{\alpha\to0}\frac{4\mu^2\kappa^2}{\hbar^4q^4},\qquad q=2k\sin\frac\theta2 , \end{aligned}
$$

则得到经典力学的 Rutherford 公式

> **【Rutherford 公式】**
> 
> $$\sigma(\theta)=\frac{4\mu^2\kappa^2}{16\hbar^4k^4\sin^4\frac\theta2}=\frac{\kappa^2}{16E^2\sin^4\frac\theta2} .$$
>

Rutherford 散射特点：(1) 集中在小角度附近；(2) $\sigma\propto\dfrac1{E^2}$。

Born 近似波幅（令 $\alpha=0$）：

$$
f_B(\theta)=-\frac{2\mu\kappa}{\hbar^2q^2}=-\frac{\mu q_1q_2}{2\hbar^2k^2\sin^2\frac\theta2} .
$$

Coulomb 散射可严格求解：

$$
f_c(\theta)=f_B(\theta)\,e^{-i\gamma\ln(\sin^2\frac\theta2)+2i\delta_0} ,
$$

与 Born 近似仅差一个相因子。与经典一致的原因：$\sigma(\theta)\sim E$，不显含 $\hbar$（仅在 Coulomb 中有）。

#### 电子对原子的散射 & 形状因子

电子受核 $+$ 核外电子作用。避免多体问题复杂性，用电荷分布来描述电子：

$$
V(r)=-\frac{Ze^2}{r}+e^2\int\frac{\rho(\vec r')\,d^3r'}{|\vec r-\vec r'|} .
$$

用 Born 近似处理

$$
f(\theta)=-\frac{\mu e^2}{2\pi\hbar^2}\int\exp(i\vec q\cdot\vec r)\Big[-\frac Zr+\int\frac{\rho(\vec r')}{|\vec r-\vec r'|}d^3r'\Big]d^3r ,
$$

由

$$
\int\frac{\exp(i\vec q\cdot\vec r)}{|\vec r-\vec r'|}d^3r=\frac{4\pi}{q^2}\exp(i\vec q\cdot\vec r'),\qquad \int\frac{\exp(i\vec q\cdot\vec r)}{r}d^3r=\frac{4\pi}{q^2} ,
$$

得

> **【电子–原子散射与形状因子】**
> 
> $$f(\theta)=\frac{2\mu e^2}{\hbar^2q^2}\big[Z-F(\theta)\big],\qquad F(\theta)\equiv\int\exp(i\vec q\cdot\vec r')\rho(\vec r')\,d^3r' .$$
>

$F(\theta)$ 为 $\rho(r)$ 的 Fourier 变换，称为与 $\rho(r)$ 相应的**形状因子**（form factor），反映核外电子屏蔽作用。从而

$$
\sigma(\theta)=|f(\theta)|^2=\frac{\mu^2e^4}{4\hbar^4k^4}\frac{|Z-F(\theta)|^2}{\sin^4\frac\theta2} .
$$

**例 25** 取指数分布　 $\rho=\rho_0\exp(-r/a)$，$\int_0^\infty\rho(r)\,4\pi r^2dr=Z$，则

$$
F(\theta)=\rho_0\int\exp(i\vec q\cdot\vec r'-r'/a)\,d^3r'=\frac{Z}{(1+a^2q^2)^2}=\frac{Z}{\big(1+4a^2k^2\sin^2\frac\theta2\big)^2} .
$$

$\theta=0$ 时 $F(\theta)=Z$，完全屏蔽；$\theta>0$，$F(\theta)< Z$，部分屏蔽。小角度 $\theta\ll\dfrac1{ak}$ 时，$a^2q^2\ll1$：

$$
F(\theta)\approx Z(1-2a^2q^2),\qquad Z-F(\theta)\approx2Za^2q^2,\qquad f(\theta)\approx\frac{4Z\mu e^2a^2}{\hbar^2} .
$$

### 13.3　全同粒子

#### 13.3.1　无自旋不同粒子

$\alpha$ 对 $^{16}$O，质心系中，用 $D_1$、$D_2$ 探测，求 $D_1$ 中探测到粒子的截面。

![图 25](/posts/quantum-mechanics-note-2/fig_25.png)

左图：$D_1$：$\alpha$ 的散射振幅为 $f(\theta)$，对应散射截面 $|f(\theta)|^2$；$D_2$：O 的散射振幅为 $f(\pi-\theta)$。

右图：与左图相比，$\alpha$ 与 O 正好交换，O 在 $\theta$ 方向的散射振幅与 $\alpha$ 粒子在 $(\pi-\theta)$ 方向的散射振幅 $f(\pi-\theta)$ 相同；$D_1$：O 的散射截面 $|f(\pi-\theta)|^2$。

则在 $\theta$ 方向测得粒子（$\alpha$ 或 O）的截面为

$$
\sigma(\theta)=|f(\theta)|^2+|f(\pi-\theta)|^2 .
$$

理解 1：振幅不会相干。理解 2：无论 $\alpha$ 粒子散射到 $\theta$ 还是 $\pi-\theta$，$D_1$ 均会俘获 1 个核；$f(\theta)$ 就是 $\alpha$ 粒子的散射振幅。

#### 13.3.2　无自旋全同粒子的碰撞

（自旋为 0，实际为 Boson）$\alpha$ 对 $\alpha$：当 $D_1$ 中探测到一个（$D_2$ 中也有一个），无法判明是 2 个 $\alpha$ 粒子中的哪一个 $\Downarrow$ 2 种情况对散射振幅均有贡献，振幅为

$$
f^s(\theta)=f(\theta)+f(\pi-\theta)
$$

（两项各对应一种情况），此时出射波函数对交换对称；$f^s$ 应是将 $\alpha$ 碰 $\alpha$ 看成不可分辨粒子的结果。

$$
\sigma(\theta)=|f(\theta)+f(\pi-\theta)|^2=|f(\theta)|^2+|f(\pi-\theta)|^2+2\,\mathrm{Re}\big[f^*(\theta)f(\pi-\theta)\big] .
$$

质心系中由于交换对称性，入射波为 $\psi_i=\exp(ikz)+\exp(-ikz)$。Schrödinger 方程

$$
H\psi(\vec r)=\Big[-\frac{\hbar^2}{2\mu}\nabla^2+V(\vec r)\Big]\psi(\vec r)=E\psi(\vec r) ,
$$

$$
\psi(\vec r)\to\psi_i+\psi_{sc},\qquad \psi_{sc}\xrightarrow{r\to\infty}\big[f(\theta)+f(\pi-\theta)\big]\frac{\exp(ikr)}{r} .
$$

#### 13.3.3　自旋 1/2 全同粒子碰撞

$e^-$ 对 $e^-$：Fermion 全同粒子态，$\psi$ 对于交换反对称。总自旋：

$$
\begin{aligned} S=0\ \text{单态}:&\quad \text{仅考虑自旋，反对称 }\to\text{ 空间波函数对称},\quad f^s=f(\theta)+f(\pi-\theta);\\ S=1\ \text{三重态}:&\quad \text{仅考虑自旋，对称 }\to\text{ 空间波函数反对称},\quad f^a=f(\theta)-f(\pi-\theta). \end{aligned}
$$

未极化电子的散射：$\frac14$ 处于单态，$\frac34$ 处于三重态，

$$
\begin{aligned} \sigma(\theta)&=\frac14\sigma_s(\theta)+\frac34\sigma_a(\theta)=\frac14|f(\theta)+f(\pi-\theta)|^2+\frac34|f(\theta)-f(\pi-\theta)|^2\\ &=|f(\theta)|^2+|f(\pi-\theta)|^2-\frac12\big[f^*(\theta)f(\pi-\theta)+f(\theta)f^*(\pi-\theta)\big] . \end{aligned}
$$

极化电子对极化靶电子的散射：

![图 26](/posts/quantum-mechanics-note-2/fig_26.png)

入射电子 (1)；靶电子 (2)；$D_1$；$D_2$；$\sigma(\theta)$。

$\uparrow$；$\uparrow$；$\uparrow$；$\uparrow$；$|f(\theta)-f(\pi-\theta)|^2$。

$\downarrow$；$\downarrow$；$\downarrow$；$\downarrow$；$|f(\theta)-f(\pi-\theta)|^2$。

$\uparrow$；$\downarrow$；$\uparrow$；$\downarrow$；$|f(\theta)|^2$一定是 1 到了 $D_1$，散射角为 $\theta$。

$\downarrow$；$\uparrow$；$|f(\pi-\theta)|^2$。

$\downarrow$；$\uparrow$；$\uparrow$；$\downarrow$；$|f(\pi-\theta)|^2$一定是 1 到了 $D_2$，散射角为 $\pi-\theta$。

$\downarrow$；$\uparrow$；$|f(\theta)|^2$。

前两行：此处即使观测自旋也无法确定，要考虑交换对称性。后四行：此处观测了粒子散射后的自旋态，若可确定“轨迹”，则不用考虑交换对称性。

再用此结论求未极化电子的散射，结果一致（上述 $(\uparrow\uparrow)(\uparrow\downarrow)(\downarrow\downarrow)(\downarrow\uparrow)$ 几率均为 $1/4$）：

$$
\begin{aligned} \sigma(\theta)=\frac14\Big\{&|f(\theta)-f(\pi-\theta)|^2+|f(\theta)-f(\pi-\theta)|^2\\ &+\underbrace{|f(\theta)|^2+|f(\pi-\theta)|^2}+|f(\pi-\theta)|^2+|f(\theta)|^2\Big\} , \end{aligned}
$$

无论 $\uparrow$ 散射到 $\theta$ 还是 $\pi-\theta$，$\theta$ 角处的 $D_1$ 都会得到一个粒子。

**低能 np（中子质子）散射，仅考虑 s 波**。np 相互作用：$V=V_0(r)+V_\sigma(r)\,\vec s_n\cdot\vec s_p$。 n 处于 $|\uparrow\rangle$ 态，p 处于 $|\downarrow\rangle$ 态：

$$
\psi_i=\begin{pmatrix}1\\0\end{pmatrix}_n\begin{pmatrix}0\\1\end{pmatrix}_p\exp(ikz) .
$$

初态仅是 $S_z=S_z^{(n)}+S_z^{(p)}$ 的本征态，而非 $S^2$ 的本征态。按 $(S^2,S_z)$ 的共同本征态展开 $\psi_i=\frac1{\sqrt2}(\chi_{00}+\chi_{10})\exp(ikz)$，

$$
\begin{aligned} \chi_{00}&=\frac1{\sqrt2}\Big[\begin{pmatrix}1\\0\end{pmatrix}_n\begin{pmatrix}0\\1\end{pmatrix}_p-\begin{pmatrix}0\\1\end{pmatrix}_n\begin{pmatrix}1\\0\end{pmatrix}_p\Big], && S=0,\ S_z=0;\\ \chi_{10}&=\frac1{\sqrt2}\Big[\begin{pmatrix}1\\0\end{pmatrix}_n\begin{pmatrix}0\\1\end{pmatrix}_p+\begin{pmatrix}0\\1\end{pmatrix}_n\begin{pmatrix}1\\0\end{pmatrix}_p\Big], && S=1,\ S_z=0 \end{aligned}
$$

（共同本征态）。$S^2$ 守恒，则 $S=0$ 与 $S=1$ 的分波分别散射：

$$
\chi_{00}\exp(ikz)\to f_1\chi_{00}\frac{\exp(ikr)}{r},\qquad \chi_{10}\exp(ikz)\to f_3\chi_{10}\frac{\exp(ikr)}{r} ,
$$

$f_1$、$f_3$ 分别为自旋单态 & 自旋三重态的 s 波散射波幅。散射波应为

$$
\psi_{sc}\xrightarrow{r\to\infty}\frac1{\sqrt2}(f_1\chi_{00}+f_3\chi_{10})\frac{\exp(ikr)}{r} ,
$$

则 $\sigma=\frac12\big(|f_1|^2+|f_3|^2\big)$。

### 13.4　分波法

#### 13.4.1　守恒量分析

无自旋粒子的中心力场散射，$l$ 守恒。$\psi_i=\exp(ikz)$ 是 $l_z$ 本征态，但不是 $l^2$ 本征态，是 $l^2$ 本征态的叠加：

$$
\begin{aligned} \exp(ikz)=\exp(ikr\cos\theta)&=\sum_{l=0}^\infty(2l+1)i^l\,j_l(kr)P_l(\cos\theta)\\ &=\sum_{l=0}^\infty\sqrt{4\pi(2l+1)}\,i^l\,j_l(kr)Y_l^0(\theta)\\ &\xrightarrow{r\to\infty}\sum_{l=0}^\infty\sqrt{4\pi(2l+1)}\,i^l\frac{1}{2ikr}\Big\{e^{i(kr-\frac{l\pi}{2})}-e^{-i(kr-\frac{l\pi}{2})}\Big\}Y_l^0(\theta) . \end{aligned}
$$

动量本征态按能量、角动量 $(H,l^2,l_z)$ 的共同本征态展开。由于 $e^{ikz}$ 已经是 $H$、$l_z$ 的本征态，故展开式中仅需对 $l^2$ 的本征态求和。

#### 13.4.2　分波的散射波幅和相移

在中心力场 $V(r)$ 作用下，波函数可表示为

$$
\psi=\sum_{l=0}^\infty R_l(kr)Y_l^0(\theta) ,\qquad V(r)=0\ \text{时}\ R_l(kr)\propto j_l(kr) .
$$

代入 Schrödinger 方程 $\Big[-\dfrac{\hbar^2}{2\mu}\nabla^2+V(r)\Big]\psi=E\psi$，径向方程

$$
\Big[\frac1{r^2}\frac{d}{dr}r^2\frac{d}{dr}+k^2-\frac{l(l+1)}{r^2}-U(r)\Big]R_l=0,\qquad U(r)=\frac{2\mu V(r)}{\hbar^2} .
$$

不同 $l$ 的分波已分离为 $\sum_{l=0}^\infty R_l(kr)Y_l^0(\theta)$，各自满足一定的径向方程和边条件。

$$
\psi\ \text{边条件}:\quad e^{ikz}\xrightarrow{\text{sc}}e^{ikz}+\psi_{sc},\qquad \psi_{sc}\xrightarrow{r\to\infty}f(\theta)\frac{e^{ikr}}{r}
$$

$\Downarrow$ Q：如何化为分波法的边条件？

$$
f(\theta)=\sum_lf_l(\theta)\quad(f_l(\theta)\ \text{来自 } l \text{ 分波散射}),
$$

$$
\sqrt{4\pi(2l+1)}\,i^lj_l(kr)Y_l^0(\theta)\xrightarrow{\text{sc}}\underbrace{f_l(\theta)\frac{e^{ikr}}{r}}_{\text{散射波的 } l \text{ 分波}} ,
$$

入射波 $l$ 分波散射后要产生外行波。

> **【球 Bessel 函数的渐近行为】**
> 
> $$j_l(kr)\to\frac1{kr}\sin\Big(kr-\frac{l\pi}{2}\Big),\qquad n_l(kr)\to-\frac1{kr}\cos\Big(kr-\frac{l\pi}{2}\Big),$$
> 
> $$h_l=j_l+in_l\to\frac1{ikr}\exp\Big(i\Big(kr-\frac{l\pi}{2}\Big)\Big) .$$
>

中心力场作用下径向函数

$$
\begin{aligned} R_l(kr)&\to\sqrt{4\pi(2l+1)}\,i^l\Big[\underbrace{j_l(kr)}_{\text{入射波}}+\underbrace{\frac{a_l}{2}h_l(kr)}_{\text{散射外行波}}\Big]\\ &\xrightarrow{r\to\infty}\sqrt{4\pi(2l+1)}\,i^l\,\frac{(1+a_l)\exp[i(kr-\frac{l\pi}{2})]-\exp[-i(kr-\frac{l\pi}{2})]}{2ikr} , \end{aligned}
$$

$a_l$ 待定，用于反映势场的影响。对于弹性散射，各分波幅度不变，仅有相位变化，即 $|1+a_l|=1$，则

![图 27](/posts/quantum-mechanics-note-2/fig_27.png)

> **【相移】**
> 
> $$1+a_l=e^{2i\delta_l},\quad \delta_l\in\mathbb R;\qquad a_l=e^{2i\delta_l}-1=2i\exp(i\delta_l)\sin\delta_l ,$$
>
> $\delta_l$ 称为 $l$ 分波的**相移**（phase shift）。从而
> 
> $$R_l(kr)\to\sqrt{4\pi(2l+1)}\,i^l\exp(i\delta_l)\frac1{kr}\sin\Big(kr-\frac{l\pi}{2}+\delta_l\Big) .$$
>

$l$ 分波的散射波为

$$
\begin{aligned} &\sqrt{4\pi(2l+1)}\,i^l\frac{a_l}{2}h_l(kr)Y_l^0(\theta)\\ \xrightarrow{r\to\infty}{}&\sqrt{4\pi(2l+1)}\,i^l\frac{a_l}{2ikr}\exp\Big[i\Big(kr-\frac{l\pi}{2}\Big)\Big]Y_l^0(\theta)\\ ={}&\sqrt{4\pi(2l+1)}\,\frac{\exp(i\delta_l)}{kr}\sin\delta_l\exp(ikr)Y_l^0(\theta)\\ ={}&\frac{2l+1}{k}\exp(i\delta_l)\sin\delta_l\,P_l(\cos\theta)\frac{\exp(ikr)}{r} , \end{aligned}
$$

与 $f_l(\theta)\dfrac{e^{ikr}}{r}$ 对比：

$$
f_l(\theta)=\frac{2l+1}{k}\exp(i\delta_l)\sin\delta_l\,P_l(\cos\theta) .
$$

由此散射波幅

> **【分波法：散射波幅与截面】**
> 
> $$\begin{aligned} f(\theta)&=\sum_{l=0}^\infty f_l(\theta)=\frac1k\sum_{l=0}^\infty(2l+1)\exp(i\delta_l)\sin\delta_l\,P_l(\cos\theta)\\ &=\frac1{2ik}\sum_{l=0}^\infty(2l+1)\big[\exp(2i\delta_l)-1\big]P_l(\cos\theta),\\ \sigma(\theta)&=|f(\theta)|^2=\frac1{k^2}\Big|\sum_{l=0}^\infty(2l+1)\exp(i\delta_l)\sin\delta_l\,P_l(\cos\theta)\Big|^2\\ &=\frac{4\pi}{k^2}\Big|\sum_{l=0}^\infty\sqrt{2l+1}\exp(i\delta_l)\sin\delta_l\,Y_l^0(\theta)\Big|^2 . \end{aligned}$$
>
> 利用球谐函数正交归一性可求总截面
> 
> $$\sigma_t=\int|f(\theta)|^2d\Omega=\frac{4\pi}{k^2}\sum_{l=0}^\infty(2l+1)\sin^2\delta_l .$$
>

从而计算截面归结为求各分波的相移 $\delta_l$，这由 $r$ 有限时 Eq. 的严格解决定。

## 参考文献

1.  曾谨言. *量子力学教程*. 北京：科学出版社. 

2.  David J. Griffiths and Darrell F. Schroeter. *Introduction to Quantum Mechanics*, 3rd ed. Cambridge University Press, 2018. 

3.  J. J. Sakurai and Jim Napolitano. *Modern Quantum Mechanics*, 2nd ed. Addison-Wesley, 2011. 

4.  曾谨言. *量子力学（卷 I）*. 北京：科学出版社.
