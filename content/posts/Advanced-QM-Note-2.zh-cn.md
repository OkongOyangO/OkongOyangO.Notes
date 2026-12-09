---
title: "😞高等量子力学Note(2)｜二次量子化"
date: 2021-12-31T10:47:18+08:00
draft: false
math: true
tags: ["Quantum Mechanics", "Advanced Quantum Mechanics", "Handwritten Notes"]
categories: ["Physics Notes"]
---

继续复（预）习高量～

<!--more-->

第二步，再学一遍二次量子

本次笔记内容主要包括：

+ 产生湮灭算符的表象变换

+ 单体、二体力学量在自身表象和任意表象下的二次量子化形式

+ 连续谱的产生湮灭算符及其表象变换，以坐标-动量表象变换为例

+ 二次量子化力学量期望值的具体计算，以0温自由费米气的密度、单体关联函数、二体关联函数为例

+ 费米气体的Hartree平均场方法，如何将二体问题变为准粒子的单体问题

加油，不要挂科～

不会有人2022伊始就寄吧😅

**手写原稿 PDF：**[aqm_02_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/aqm_02/aqm_02_handwritten.pdf)

**LaTeX 排版 PDF：**[aqm_02_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/aqm_02/aqm_02_latex.pdf)

> 原文发表于知乎：<https://zhuanlan.zhihu.com/p/451967907>

---

## 1　二次量子化

## Fock 空间

$\hat A|a_i\rangle=a_i|a_i\rangle$。用单粒子态与占据数描述体系状态：

$$
{}|n_1\dots n_i\dots\rangle=|a_1;n_1\rangle\cdots|a_i;n_i\rangle\cdots\qquad\text{$\to$ 构成 {Fock 空间}（Fock space）}
$$

## 表象变换

$$
\begin{array}{ccc} \hat A|a_i\rangle=a_i|a_i\rangle & \qquad & \hat B|b_i\rangle=b_i|b_i\rangle\\ \downarrow & & \downarrow\\ \text{Fock space }|n_1\dots n_i\dots\rangle & & \text{Fock space }|m_1\dots m_i\dots\rangle\\ \text{产生湮灭算符 } a_i^\dagger,\ a_i & & b_i^\dagger,\ b_i \end{array}
$$

**单粒子态表象变换**：

$$
{}|b_i\rangle=\sum_j|a_j\rangle\langle a_j|b_i\rangle=\sum_j|a_j\rangle(S^\dagger)_{ji},\qquad |a_i\rangle=\sum_j|b_j\rangle(S)_{ji},\qquad \text{}S^\dagger_{ji}=\langle a_j|b_i\rangle,\ \ S_{ji}=\langle b_j|a_i\rangle\text{}
$$

$$
(S^\dagger S)_{ij}=(SS^\dagger)_{ij}=\delta_{ij}.
$$

$$
\begin{aligned} \hat a_i|a_j\rangle&=\delta_{ij}|0\rangle=\sum_kS^\dagger_{ik}S_{kj}|0\rangle=\sum_{kl}S^\dagger_{ik}S_{lj}\,\delta_{kl}|0\rangle =\sum_{kl}(S^\dagger)_{ik}S_{lj}\,b_k|b_l\rangle\\ &=\sum_kS^\dagger_{ik}\hat b_k\Big(\sum_lS_{lj}|b_l\rangle\Big)=\sum_kS^\dagger_{ik}\hat b_k|a_j\rangle. \end{aligned}
$$

从而

> **【产生湮灭算符的表象变换】**
> 
> $$a_i=\sum_kS^\dagger_{ik}b_k=\sum_k\langle a_i|b_k\rangle\,b_k,\qquad a_i^\dagger=\sum_kb_k^\dagger S_{ki}=\sum_kb_k^\dagger\langle b_k|a_i\rangle .$$
>

**可把 $a_i$ 视为 bra，$a_i^\dagger$ 视为 ket。**

## 对易关系

$$
a_i^\dagger a_j^\dagger|\ \rangle=\pm a_j^\dagger a_i^\dagger|\ \rangle\ \ (i\neq j)\ \Rightarrow\ (a_i^\dagger a_j^\dagger\mp a_j^\dagger a_i^\dagger)|\ \rangle=0 \ \Rightarrow\ \begin{cases}a_i^\dagger a_j^\dagger\mp a_j^\dagger a_i^\dagger=0\\ a_ia_j\mp a_ja_i=0\end{cases}
$$

同理 $a_ia_j^\dagger\mp a_j^\dagger a_i=0$（$i\neq j$）。表象变换：

$$
\begin{aligned} a_ia_j^\dagger\mp a_j^\dagger a_i&=\sum_{k,l}\langle a_i|b_k\rangle\langle b_l|a_j\rangle(b_kb_l^\dagger\mp b_l^\dagger b_k) =\sum_k\langle a_i|b_k\rangle\langle b_k|a_j\rangle(b_kb_k^\dagger\mp b_k^\dagger b_k). \end{aligned}
$$

仅当 $b_kb_k^\dagger\mp b_k^\dagger b_k=\hat A$（与 $k$ 无关）时，有 $a_ia_j^\dagger\mp a_j^\dagger a_i=0$（$i\neq j$），从而 $a_ia_j^\dagger\mp a_j^\dagger a_i=\hat A\delta_{ij}$。又 $(a_ia_i^\dagger\mp a_i^\dagger a_i)|0\rangle=\hat A|0\rangle=|0\rangle$，$\hat A=1$，从而

> **【（反）对易关系】**
> 
> $$a_ia_j^\dagger\mp a_j^\dagger a_i=\delta_{ij},\qquad a_ia_j\mp a_ja_i=0,\qquad a_i^\dagger a_j^\dagger\mp a_j^\dagger a_i^\dagger=0 .$$
>

## 占据数态

$$
\begin{aligned} |n_1,\dots,n_i,\dots\rangle&=|a_1;n_1\rangle\cdots|a_i;n_i\rangle =\frac1{\sqrt{n_1!}}(a_1^\dagger)^{n_1}|a_1;0\rangle\cdots|a_i;n_i\rangle\\ &=\frac1{\sqrt{n_1!\cdots n_i!\cdots}}(a_1^\dagger)^{n_1}\cdots(a_i^\dagger)^{n_i}\cdots|0\rangle . \end{aligned}
$$

$$
\begin{aligned} a_i|n_1,\dots,n_i,\dots\rangle&=a_i\frac1{\sqrt{n_1!\cdots n_i!\cdots}}(a_1^\dagger)^{n_1}\cdots(a_i^\dagger)^{n_i}\cdots|0\rangle\\ &=\frac1{\sqrt{n_1!\cdots n_i!\cdots}}(a_1^\dagger)^{n_1}\cdots\big[a_i,(a_i^\dagger)^{n_i}\big]\cdots|0\rangle,\\ \big[a_i,(a_i^\dagger)^{n_i}\big]&=[a_i,a_i^\dagger](a_i^\dagger)^{n_i-1}+a_i^\dagger[a_i,a_i^\dagger](a_i^\dagger)^{n_i-2}+\cdots=n_i(a_i^\dagger)^{n_i-1}. \end{aligned}
$$

> **【Boson】**
> 
> $$a_i|n_1,\dots,n_i,\dots\rangle=\sqrt{n_i}\,|n_1,\dots,n_i-1,\dots\rangle,$$
> 
> $$a_i^\dagger|n_1,\dots,n_i,\dots\rangle=\sqrt{n_i+1}\,|n_1,\dots,n_i+1,\dots\rangle$$
>

$$
a_i|n_1,\dots,n_i,\dots\rangle=(-1)^{\sum_{j=1}^{i-1}n_j}\sqrt{n_i}\,|n_1,\dots,n_i-1,\dots\rangle,
$$

$$
a_i^\dagger|n_1,\dots,n_i,\dots\rangle=(-1)^{\sum_{j=1}^{i-1}n_j}\sqrt{n_i+1}\,|n_1,\dots,n_i+1,\dots\rangle
$$

**粒子数算符**（number operator）：$\hat n_i=a_i^\dagger a_i$。

总粒子数算符与表象无关：

$$
\hat N=\sum_i\hat n_i=\sum_ia_i^\dagger a_i=\sum_i\sum_{kl}\langle b_k|a_i\rangle b_k^\dagger b_l\langle a_i|b_l\rangle =\sum_{kl}\langle b_k|b_l\rangle b_k^\dagger b_l=\sum_kb_k^\dagger b_k=\sum_k\hat m_k=\hat M .
$$

## 2　二次量子化的力学量表示

$$
\text{相互作用}\ \begin{cases}\text{① 平均场近似} & \text{{（近似单体）}}\\ \text{② 2-body 关联}\\ \text{③ 三体相互作用}\end{cases}
$$

## 可加单体力学量

$\hat A=\sum_ia_i\hat n_i$。表象变换：

$$
\hat A=\sum_ia_i\,a_i^\dagger a_i=\sum_{kl}\sum_ia_i\langle b_k|a_i\rangle b_k^\dagger b_l\langle a_i|b_l\rangle=\sum_{kl}\langle b_k|\hat A|b_l\rangle\,b_k^\dagger b_l .
$$

## 可加二体力学量

二粒子关联算符 $\hat V|a_i\rangle|a_j\rangle=V_{ij}|a_i\rangle|a_j\rangle$，**给出 2 个态之间的相互作用**。 e.g. 坐标表象：$\hat V|\vec{x}\rangle|\vec{x}'\rangle=V(|\vec{x}-\vec{x}'|)|\vec{x}\rangle|\vec{x}'\rangle$。

$\hat V$ 相当于将 Fock 态中所有的相互作用加以考虑：

$$
\hat V=\frac12\sum_{i\neq j}V_{ij}\hat n_i\hat n_j+\frac12\sum_iV_{ii}\hat n_i(\hat n_i-1)=\frac12\sum_{ij}V_{ij}(\hat n_i\hat n_j-\hat n_i\delta_{ij})
$$

**（有多少对相互作用，从粒子数算符出发来表示。）**

$i\neq j$ 时：$\hat n_i\hat n_j-\hat n_i\delta_{ij}=\hat n_i\hat n_j=a_i^\dagger a_j^\dagger a_ja_i$。

$i=j$ 时：

$$
\hat n_i(\hat n_i-1)=a_i^\dagger a_i(a_i^\dagger a_i-1)=a_i^\dagger[a_i,a_i^\dagger]a_i+a_i^\dagger a_i^\dagger a_ia_i-a_i^\dagger a_i=a_i^\dagger a_i^\dagger a_ia_i .
$$

故

$$
\hat V=\frac12\sum_{ij}V_{ij}\,a_i^\dagger a_j^\dagger a_ja_i .
$$

表象变换：

> **【二体算符（任意表象）】**
> 
> $$\hat V=\frac12\sum_{ij}V_{ij}\,a_i^\dagger a_j^\dagger a_ja_i =\frac12\sum_{klmn}\langle b_k|\langle b_l|\hat V|b_m\rangle|b_n\rangle\,b_k^\dagger b_l^\dagger b_mb_n$$
>

此为任意表象下的一般表述。

## 3　单粒子连续谱

e.g. 用坐标 & 自旋 $\sigma$ 作为 index：

$$
\hat A=\sum_{jk}\langle b_j|\hat A|b_k\rangle\hat b_j^\dagger\hat b_k=\int d^3\vec{r}'\!\int d^3\vec{r}''\sum_{\sigma'\sigma''}\langle\vec{r}',\sigma'|\hat A|\vec{r}'',\sigma''\rangle\,\hat\psi^\dagger_{\sigma'}(\vec{r}')\hat\psi_{\sigma''}(\vec{r}''),
$$

$$
\hat V=\frac12\int d^3\vec{r}_1\,d^3\vec{r}_2\,d^3\vec{r}_3\,d^3\vec{r}_4\sum_{\sigma_1\sigma_2\sigma_3\sigma_4} \langle\vec{r}_1,\sigma_1|\langle\vec{r}_2,\sigma_2|\hat V|\vec{r}_3,\sigma_3\rangle|\vec{r}_4,\sigma_4\rangle\, \hat\psi^\dagger_{\sigma_1}(\vec{r}_1)\hat\psi^\dagger_{\sigma_2}(\vec{r}_2)\hat\psi_{\sigma_3}(\vec{r}_3)\hat\psi_{\sigma_4}(\vec{r}_4).
$$

## 4　二次量子化的量子动力学问题

Heisenberg Picture：$\langle\hat A\rangle(t)=\langle\psi(0)|U^\dagger\hat AU|\psi(0)\rangle$，

$$
\begin{cases} i\hbar\dfrac{dU}{dt}=HU\\[4pt] i\hbar\dfrac{dU^\dagger}{dt}=-U^\dagger H\end{cases} \qquad i\hbar\frac{d\hat A}{dt}=i\hbar\frac{dU^\dagger}{dt}\hat A_SU+i\hbar U^\dagger\hat A_S\frac{dU}{dt}=-U^\dagger H\hat A_SU+U^\dagger\hat A_SHU=[A,H].
$$

> **【Heisenberg Eqn.】**
> 
> $$i\hbar\frac{d\hat a_i}{dt}=[\hat a_i,\hat{\mathcal H}]$$
>

假设 $a_i$ 为任意表象：

$$
\hat{\mathcal H}=\hat{\mathcal H}_0+\hat V=\sum_{kl}\langle a_k|H_0|a_l\rangle a_k^\dagger a_l+\frac12\sum_{klmn}\langle a_k|\langle a_l|\hat V|a_m\rangle|a_n\rangle\,a_k^\dagger a_l^\dagger a_ma_n .
$$

求 $[\hat a_i,\hat{\mathcal H}]$：**$[\hat a_i,\hat a_k^\dagger a_l]=\delta_{ik}a_l$， $[a_i,a_k^\dagger a_l^\dagger a_ma_n]=\delta_{ik}a_l^\dagger a_ma_n+a_k^\dagger\delta_{il}a_ma_n$**。从而

$$
\begin{aligned} i\hbar\frac{d\hat a_i}{dt}=[a_i,\hat H] &=\sum_{kl}\delta_{ik}\langle a_k|H_0|a_l\rangle a_l+\frac12\sum_{klmn}\langle a_k|\langle a_l|\hat V|a_m\rangle|a_n\rangle\big(\delta_{ik}a_l^\dagger a_ma_n+a_k^\dagger\delta_{il}a_ma_n\big)\\ &=\sum_l\langle a_i|H_0|a_l\rangle\hat a_l+\sum_{lmn}\langle a_i|\langle a_l|\hat V|a_m\rangle|a_n\rangle\,a_l^\dagger a_ma_n . \end{aligned}
$$

表象合适，s.t. $V|a_m\rangle|a_n\rangle=V_{mn}|a_m\rangle|a_n\rangle$：

$$
i\hbar\frac{d\hat a_i}{dt}=\sum_l\langle a_i|H_0|a_l\rangle\hat a_l+\sum_lV_{il}\,a_l^\dagger a_la_i\qquad\text{（仿佛 }\partial/\partial a_i^\dagger\text{）}
$$

换为连续谱，并令 $\hat V|\vec{r},\sigma\rangle|\vec{r}',\sigma'\rangle=V(\vec{r},\vec{r}')\delta_{\sigma\sigma'}|\vec{r},\sigma\rangle|\vec{r}',\sigma'\rangle$：

> **【场算符的运动方程】**
> 
> $$i\hbar\frac{\partial}{\partial t}\hat\psi_\sigma(\vec{r},t)=\hat H_0(\vec{r},-i\hbar\nabla)\hat\psi_\sigma(\vec{r},t) +\int d^3\vec{r}'\sum_{\sigma'}V(\vec{r},\vec{r}')\,\hat\psi^\dagger_{\sigma'}(\vec{r}',t)\hat\psi_{\sigma'}(\vec{r}',t)\hat\psi_\sigma(\vec{r},t)$$
>

<strong>类似 Schrödinger Eqn.，但场被算符化了。</strong>其中 $\langle\vec{r},\sigma|\hat H_0|\vec{r}',\sigma'\rangle=H_0(\vec{r},-i\hbar\nabla)\delta(\vec{r}-\vec{r}')\delta_{\sigma\sigma'}$。

## 5　力学量平均值

## 动能

$$
\begin{aligned} \hat T&=\sum_{\sigma\sigma'}\int d^3\vec{r}\,d^3\vec{r}'\,\underbrace{\langle\vec{r},\sigma|\frac{\vec{p}^{\,2}}{2m}|\vec{r}',\sigma'\rangle}_{=-\frac{\hbar^2\nabla_r^2}{2m}\delta(\vec{r}-\vec{r}')\delta_{\sigma\sigma'}}\hat\psi^\dagger_\sigma(\vec{r})\hat\psi_{\sigma'}(\vec{r}')\\ &=-\frac{\hbar^2}{2m}\sum_\sigma\int d^3\vec{r}\,\big(\nabla_r^2\hat\psi^\dagger_\sigma(\vec{r})\big)\hat\psi_\sigma(\vec{r}) =\frac{\hbar^2}{2m}\sum_\sigma\int d^3\vec{r}\,\big(\nabla\hat\psi^\dagger_\sigma(\vec{r})\big)\cdot\big(\nabla\hat\psi_\sigma(\vec{r})\big)\quad\text{（分部）} \end{aligned}
$$

## 粒子数密度

$$
\hat\rho(\vec{r})=\sum_\sigma\hat\psi^\dagger_\sigma(\vec{r})\hat\psi_\sigma(\vec{r})
$$

连续谱的表象变换：$\vec{r}$ 表象到 $\vec{p}$ 表象。**对于 Fermi Sea，我们是在动量表象下描述的。**

$$
\hat a_i=\sum_k\langle a_i|b_k\rangle\hat b_k\ \Downarrow\quad \hat\psi_\sigma(\vec{r})=\int d^3\vec{p}\,\langle\vec{r}|\vec{p}\rangle\hat\psi_\sigma(\vec{p})=\int\frac{d^3\vec{p}}{(2\pi\hbar)^{3/2}}e^{\frac i\hbar\vec{p}\cdot\vec{r}}\hat\psi_\sigma(\vec{p}),
$$

$$
\text{}\langle\vec{r}|\vec{p}\rangle=\dfrac{e^{i\vec{p}\cdot\vec{r}/\hbar}}{(2\pi\hbar)^{3/2}}\text{（平面波）}
$$

同理 $\hat\psi^\dagger_\sigma(\vec{r})=\displaystyle\int\frac{d^3\vec{p}}{(2\pi\hbar)^{3/2}}e^{-\frac i\hbar\vec{p}\cdot\vec{r}}\hat\psi^\dagger_\sigma(\vec{p})$。从而

$$
\hat\rho(\vec{r})=\sum_\sigma\hat\psi^\dagger_\sigma(\vec{r})\hat\psi_\sigma(\vec{r})=\sum_\sigma\int\frac{d^3\vec{p}'\,d^3\vec{p}''}{(2\pi\hbar)^3}e^{-\frac i\hbar(\vec{p}'-\vec{p}'')\cdot\vec{r}}\,\hat\psi^\dagger_\sigma(\vec{p}')\hat\psi_\sigma(\vec{p}''),
$$

$$
\langle FS|\hat\psi^\dagger_\sigma(\vec{p}')\hat\psi_\sigma(\vec{p}'')|FS\rangle=n_\sigma(\vec{p}')\delta(\vec{p}'-\vec{p}'')=\Theta(p_f-p')\delta(\vec{p}'-\vec{p}'').
$$

从而

$$
\langle\hat\rho(\vec{r})\rangle=\sum_\sigma\int\frac{d^3\vec{p}'\,d^3\vec{p}''}{(2\pi\hbar)^3}e^{-\frac i\hbar(\vec{p}'-\vec{p}'')\cdot\vec{r}}\Theta(p_f-p')\delta(\vec{p}'-\vec{p}'') =\sum_\sigma\int_0^{p_f}\frac{4\pi p^2dp}{(2\pi\hbar)^3}=\frac{p_f^3}{3\pi^2\hbar^3}=\frac{k_F^3}{3\pi^2}=n(\vec{r}).
$$

则 $\langle\hat\rho(\vec{r})\rangle$ 在坐标

## 单粒子关联函数

**$\rho_{mn}=\langle a_m^\dagger a_n\rangle$**， $\hat\rho(\vec{r},\vec{r}')=\sum_\sigma\hat\psi^\dagger_\sigma(\vec{r})\hat\psi_\sigma(\vec{r}')$，从而密度为 $\rho(\vec{r},\vec{r}')$ 的对角元。

$$
\begin{aligned} \langle\hat\rho(\vec{r},\vec{r}')\rangle&=\langle FS|\sum_\sigma\hat\psi^\dagger_\sigma(\vec{r})\hat\psi_\sigma(\vec{r}')|FS\rangle =\sum_\sigma\int\frac{d^3\vec{p}\,d^3\vec{p}'}{(2\pi\hbar)^3}e^{-\frac i\hbar(\vec{p}\cdot\vec{r}-\vec{p}'\cdot\vec{r}')} \underbrace{\langle FS|\hat\psi^\dagger_\sigma(\vec{p})\hat\psi_\sigma(\vec{p}')|FS\rangle}_{=\langle n_\sigma(\vec{p})\rangle\delta(\vec{p}-\vec{p}')}\\ &=\sum_\sigma\int_{p< p_f}\frac{d^3\vec{p}}{(2\pi\hbar)^3}e^{-\frac i\hbar\vec{p}\cdot(\vec{r}-\vec{r}')} =\frac1{2\pi^2\hbar^3}\int_0^\pi\sin\theta\,d\theta\int_0^{p_f}p^2dp\,e^{-\frac i\hbar p|\vec{r}-\vec{r}'|\cos\theta}\\ &=\frac1{2\pi^2\hbar^3}\int_0^{p_f}\frac{\hbar}{ip|\vec{r}-\vec{r}'|}\big(e^{\frac i\hbar p|\vec{r}-\vec{r}'|}-\text{h.c.}\big)\,p^2dp =\frac1{\pi^2\hbar^2}\int_0^{p_f}\frac1{|\vec{r}-\vec{r}'|}\sin\Big(\frac{p|\vec{r}-\vec{r}'|}{\hbar}\Big)\,p\,dp\\ &=\frac1{\pi^2|\vec{r}-\vec{r}'|^3}\int_0^{k_F|\vec{r}-\vec{r}'|}x\sin x\,dx . \end{aligned}
$$

$$
\int x\sin x\,dx=\mathrm{Im}\!\int xe^{ix}dx=\mathrm{Im}\Big(\frac1ixe^{ix}-\int\frac1ie^{ix}dx\Big)=\mathrm{Im}(-ixe^{ix}+e^{ix})=\sin x-x\cos x .
$$

从而

$$
\langle\hat\rho(\vec{r},\vec{r}')\rangle=\frac1{\pi^2|\vec{r}-\vec{r}'|^3}\int_0^{k_F|\vec{r}-\vec{r}'|}x\sin x\,dx =\frac1{\pi^2|\vec{r}-\vec{r}'|^3}\Big[\sin(k_F|\vec{r}-\vec{r}'|)-k_F|\vec{r}-\vec{r}'|\cos(k_F|\vec{r}-\vec{r}'|)\Big].
$$

由 $\bar\rho(\vec{r})=\dfrac{k_F^3}{3\pi^2}$，

> **【自由电子气（3D）的单粒子关联函数】**
> 
> $$\bar\rho(\vec{r},\vec{r}')=3\bar\rho(\vec{r})\,\frac{\sin(k_F|\vec{r}-\vec{r}'|)-k_F|\vec{r}-\vec{r}'|\cos(k_F|\vec{r}-\vec{r}'|)}{(k_F|\vec{r}-\vec{r}'|)^3}$$
>

when $|\vec{r}-\vec{r}'|\to0$：

$$
\bar\rho(\vec{r},\vec{r}'\to\vec{r})=3\bar\rho(\vec{r})\lim_{x\to0}\frac{\sin x-x\cos x}{x^3}=\bar\rho(\vec{r}) \qquad\text{（分子 }\approx x-\frac16x^3-x(1-\frac12x^2)\text{）}
$$

## 二粒子关联函数

$\langle\psi^\dagger_\sigma(\vec{r})\psi^\dagger_{\sigma'}(\vec{r}')\psi_{\sigma'}(\vec{r}')\psi_\sigma(\vec{r})\rangle$。基态：

$$
\begin{aligned} &\langle FS|\psi^\dagger_\sigma(\vec{r})\psi^\dagger_{\sigma'}(\vec{r}')\psi_{\sigma'}(\vec{r}')\psi_\sigma(\vec{r})|FS\rangle\\ &=\int\frac{d^3\vec{p}\,d^3\vec{p}'\,d^3\vec{q}\,d^3\vec{q}'}{(2\pi\hbar)^6}e^{-\frac i\hbar(\vec{p}-\vec{p}')\cdot\vec{r}}e^{-\frac i\hbar(\vec{q}-\vec{q}')\cdot\vec{r}'} \times\langle FS|\psi^\dagger_\sigma(\vec{p})\psi^\dagger_{\sigma'}(\vec{q})\psi_{\sigma'}(\vec{q}')\psi_\sigma(\vec{p}')|FS\rangle . \end{aligned}
$$

分类考虑：

① $\sigma\neq\sigma'$：$\vec{p}'=\vec{p}$，$\vec{q}'=\vec{q}$。从而 $\langle\dots\rangle=\langle FS|\psi^\dagger_\sigma(\vec{p})\psi^\dagger_{\sigma'}(\vec{q})\psi_{\sigma'}(\vec{q})\psi_\sigma(\vec{p})|FS\rangle\,\delta(\vec{p}-\vec{p}')\delta(\vec{q}-\vec{q}')$，

$$
\begin{aligned} \overline{\rho^{(2)}_{\sigma\sigma'}}(\vec{r},\vec{r}')&=\int\frac{d^3\vec{p}\,d^3\vec{q}}{(2\pi\hbar)^6}\langle FS|\psi^\dagger_\sigma(\vec{p})\psi^\dagger_{\sigma'}(\vec{q})\psi_{\sigma'}(\vec{q})\psi_\sigma(\vec{p})|FS\rangle\\ &=\int\frac{d^3\vec{p}\,d^3\vec{q}}{(2\pi\hbar)^6}\langle FS|\psi^\dagger_\sigma(\vec{p})\psi_\sigma(\vec{p})\underbrace{\psi^\dagger_{\sigma'}(\vec{q})\psi_{\sigma'}(\vec{q})}_{{n_\sigma(\vec{p})\,n_{\sigma'}(\vec{q})}}|FS\rangle =\Big(\frac{\bar\rho(\vec{r})}2\Big)^2\quad\text{（常数）}. \end{aligned}
$$

② $\sigma=\sigma'$：可以有 $\vec{p}'=\vec{p},\ \vec{q}'=\vec{q}$ 或 $\vec{p}'=\vec{q},\ \vec{q}'=\vec{p}$，但不可有 $\vec{p}'=\vec{p}=\vec{q}'=\vec{q}$（2 个湮灭算符 $\to0$）。从而

$$
\begin{aligned} \overline{\rho^{(2)}_{\sigma\sigma}}(\vec{r},\vec{r}')&=\int\frac{d^3\vec{p}\,d^3\vec{q}}{(2\pi\hbar)^6}\langle FS|\psi^\dagger_\sigma(\vec{p})\psi^\dagger_\sigma(\vec{q})\psi_\sigma(\vec{q})\psi_\sigma(\vec{p})|FS\rangle \qquad\text{（}\vec{p}=\vec{p}',\ \vec{q}=\vec{q}'\text{）}\\ &\quad+\int\frac{d^3\vec{p}\,d^3\vec{q}}{(2\pi\hbar)^6}\langle FS|\psi^\dagger_\sigma(\vec{p})\psi^\dagger_\sigma(\vec{q})\psi_\sigma(\vec{p})\psi_\sigma(\vec{q})|FS\rangle\,e^{-\frac i\hbar(\vec{p}-\vec{q})\cdot(\vec{r}-\vec{r}')} \qquad\text{（}\vec{p}=\vec{q}',\ \vec{q}=\vec{p}'\text{）}\\ &=\int\frac{d^3\vec{p}\,d^3\vec{q}}{(2\pi\hbar)^6}\langle FS|\psi^\dagger_\sigma(\vec{p})\psi^\dagger_\sigma(\vec{q})\psi_\sigma(\vec{q})\psi_\sigma(\vec{p})|FS\rangle\times\big(1-e^{-\frac i\hbar(\vec{p}-\vec{q})\cdot(\vec{r}-\vec{r}')}\big)\\ &=\Big(\frac{\bar\rho(\vec{r})}2\Big)^2-\Big(\int\frac{d^3\vec{p}}{(2\pi\hbar)^3}e^{-\frac i\hbar\vec{p}\cdot(\vec{r}-\vec{r}')}n_\sigma(\vec{p})\Big)\Big(\int\frac{d^3\vec{p}}{(2\pi\hbar)^3}e^{\frac i\hbar\vec{p}\cdot(\vec{r}-\vec{r}')}n_\sigma(\vec{p})\Big)\\ &=\Big(\frac{\bar\rho(\vec{r})}2\Big)^2-\Big(\frac{\rho(\vec{r},\vec{r}')}2\Big)^2 . \end{aligned}
$$

Bose 更不同，无 Pauli 不相容。

## 6　Fermi 体系的 Hartree 平均场方法

全同费米子体系：

$$
\hat{\mathcal H}=\sum_{ij}T_{ij}\hat a_i^\dagger\hat a_j+\frac12\sum_{ijmn}V_{ijmn}\,a_i^\dagger a_j^\dagger a_ma_n,\qquad T_{ij}=\langle a_i|\hat T|a_j\rangle,\quad V_{ijmn}=\langle a_i|\langle a_j|\hat V|a_m\rangle|a_n\rangle.
$$

平均场：

$$
\begin{aligned} a_i^\dagger a_j^\dagger a_ma_n&=a_i^\dagger\big({\{a_j^\dagger,a_m\}-a_ma_j^\dagger}\big)a_n=\delta_{jm}a_i^\dagger a_n-a_i^\dagger a_ma_j^\dagger a_n =-a_i^\dagger\big(\{a_j^\dagger,a_n\}-a_na_j^\dagger\big)a_m\\ &=\frac12\Big[(a_i^\dagger a_n)(a_j^\dagger a_m)-(a_i^\dagger a_m)(a_j^\dagger a_n)+\underbrace{\delta_{mj}(a_i^\dagger a_n)-\delta_{nj}(a_i^\dagger a_m)}_{\text{单体部分}}\Big] \end{aligned}
$$

<strong>（写成这样更对称？）</strong>分解为可能的单粒子关联的乘积：

$$
\hat a_i^\dagger\hat a_j=\underbrace{\langle\hat a_i^\dagger\hat a_j\rangle}_{\text{平均}}+\underbrace{\delta(a_i^\dagger a_j)}_{\text{涨落}}.
$$

从而

$$
\begin{aligned} a_i^\dagger a_j^\dagger a_ma_n=\frac12\Big\{&\langle a_i^\dagger a_n\rangle\langle a_j^\dagger a_m\rangle-\langle a_i^\dagger a_m\rangle\langle a_j^\dagger a_n\rangle +\langle a_i^\dagger a_n\rangle\delta(a_j^\dagger a_m)+\delta(a_i^\dagger a_n)\langle a_j^\dagger a_m\rangle\\ &-\langle a_i^\dagger a_m\rangle\delta(a_j^\dagger a_n)-\delta(a_i^\dagger a_m)\langle a_j^\dagger a_n\rangle\Big\} \end{aligned}
$$

（略去完全涨落部分**以及提出的单体部分）**。代回 $\delta(a_i^\dagger a_j)=a_i^\dagger a_j-\langle a_i^\dagger a_j\rangle$，从而

$$
\begin{aligned} a_i^\dagger a_j^\dagger a_ma_n\ \to\ \frac12\Big\{&-\langle a_i^\dagger a_n\rangle\langle a_j^\dagger a_m\rangle+\langle a_i^\dagger a_m\rangle\langle a_j^\dagger a_n\rangle +\langle a_i^\dagger a_n\rangle a_j^\dagger a_m+a_i^\dagger a_n\langle a_j^\dagger a_m\rangle\\ &-\langle a_i^\dagger a_m\rangle a_j^\dagger a_n-a_i^\dagger a_m\langle a_j^\dagger a_n\rangle\Big\}. \end{aligned}
$$

将二体关联近似为单体关联问题。可将平均场 Hamiltonian 写成

$$
\begin{aligned} \hat{\mathcal H}_{\rm MF}=\sum_{ij}T_{ij}a_i^\dagger a_j+\frac12\sum_{ijmn}V_{ijmn}\Big\{&-\langle a_i^\dagger a_n\rangle\langle a_j^\dagger a_m\rangle+\langle a_i^\dagger a_m\rangle\langle a_j^\dagger a_n\rangle\\ &+\langle a_i^\dagger a_n\rangle a_j^\dagger a_m+a_i^\dagger a_n\langle a_j^\dagger a_m\rangle-\langle a_i^\dagger a_m\rangle a_j^\dagger a_n-a_i^\dagger a_m\langle a_j^\dagger a_n\rangle\Big\}. \end{aligned}
$$

经典–量子混合部分（后四项），重排求和指标：

$$
\begin{aligned} &\sum_{ijmn}V_{ijmn}\Big\{\langle a_i^\dagger a_n\rangle a_j^\dagger a_m+a_i^\dagger a_n\langle a_j^\dagger a_m\rangle-\langle a_i^\dagger a_m\rangle a_j^\dagger a_n-a_i^\dagger a_m\langle a_j^\dagger a_n\rangle\Big\}\\ &=\sum_{ijmn}\langle a_m^\dagger a_n\rangle a_i^\dagger a_j\,(V_{mijn}+V_{imnj}-V_{minj}-V_{imjn}). \end{aligned}
$$

$$
V_{ijmn}=\langle a_i|\langle a_j|V|a_m\rangle|a_n\rangle=\langle0|a_ia_j\hat Va_m^\dagger a_n^\dagger|0\rangle,
$$

$$
V_{mijn}=\langle0|a_ma_i\hat Va_j^\dagger a_n^\dagger|0\rangle=-V_{minj}=V_{imnj}=-V_{imjn}\quad\text{（交换 }a_j^\dagger a_n^\dagger\text{ 反号）}.
$$

从而混合部分 $=4\sum_{ijmn}a_i^\dagger\langle a_m^\dagger a_n\rangle a_jV_{imnj}$，

> **【平均场 Hamiltonian】**
> 
> $$\hat{\mathcal H}_{\rm MF}=\underbrace{\sum_{ijmn}V_{ijmn}\langle a_i^\dagger a_m\rangle\langle a_j^\dagger a_n\rangle}_{\text{纯经典部分（指标整理）：仅为 global energy shift}} +\underbrace{\sum_{ij}\Big(T_{ij}+2\sum_{mn}V_{mijn}\langle a_m^\dagger a_n\rangle\Big)a_i^\dagger a_j}_{\text{对角化为 }\sum_i\varepsilon_i\hat b_i^\dagger\hat b_i}$$
>

**新的表象下** $\hat{\mathcal H}=\sum_i\varepsilon_i\hat b_i^\dagger\hat b_i$，这要通过对角化 $\big(T_{ij}+2\sum_{mn}V_{mijn}\langle a_m^\dagger a_n\rangle\big)$ 实现。

基态应为此准粒子表象下的 FS：$|\underbrace{1,\dots,1}_{b_1\cdots b_i},0,\dots\rangle$，

$$
\langle FS|b_m^\dagger b_n|FS\rangle=\langle FS|\hat n_m|FS\rangle\delta_{mn}=\Theta(p_f-p)\delta_{mn},
$$

$$
\hat{\mathcal H}=\sum_{ij}V_{ijij}+\sum_i\varepsilon_ib_i^\dagger b_i .
$$

$|FS\rangle$ 为基态，从而 $\hat{\mathcal H}|FS\rangle=E_0|FS\rangle$，

$$
E_0=\sum_{ij}V_{ijij}+\sum_{i\,(p< p_f)}\varepsilon_i .
$$

## 7　拓展：低维电子气

## 2D 电子气

$\hat\rho(\vec{r})=\sum_\sigma\hat\psi^\dagger_\sigma(\vec{r})\hat\psi_\sigma(\vec{r})$。表象变换：

$$
\psi_\sigma(\vec{r})=\int\frac{d^2\vec{p}}{(2\pi\hbar)}e^{\frac i\hbar\vec{p}\cdot\vec{r}}\psi_\sigma(\vec{p}),\qquad \psi^\dagger_\sigma(\vec{r})=\int\frac{d^2\vec{p}}{(2\pi\hbar)}e^{-\frac i\hbar\vec{p}\cdot\vec{r}}\psi^\dagger_\sigma(\vec{p}).
$$

$$
\begin{aligned} \bar\rho(\vec{r})=\Big\langle\sum_\sigma\hat\psi^\dagger_\sigma(\vec{r})\hat\psi_\sigma(\vec{r})\Big\rangle &=\sum_\sigma\int\frac{d^2\vec{p}\,d^2\vec{q}}{(2\pi\hbar)^2}e^{-\frac i\hbar(\vec{p}-\vec{q})\cdot\vec{r}}\underbrace{\langle FS|\psi^\dagger_\sigma(\vec{p})\psi_\sigma(\vec{q})|FS\rangle}_{=n_\sigma(\vec{p})\delta(\vec{p}-\vec{q})}\\ &=\sum_\sigma\int\frac{d^2\vec{p}}{(2\pi\hbar)^2}\Theta(p_f-p)\\ &=2\times\frac1{(2\pi\hbar)^2}\int_0^{p_f}2\pi p\,dp=\frac{2\pi p_f^2}{(2\pi\hbar)^2}=\frac{k_F^2}{2\pi}. \end{aligned}
$$

单体关联函数 $\hat\rho(\vec{r},\vec{r}')=\sum_\sigma\hat\psi^\dagger_\sigma(\vec{r})\hat\psi_\sigma(\vec{r}')$：

$$
\begin{aligned} \bar\rho(\vec{r},\vec{r}')&=\Big\langle\sum_\sigma\hat\psi^\dagger_\sigma(\vec{r})\hat\psi_\sigma(\vec{r}')\Big\rangle =\sum_\sigma\int\frac{d^2\vec{p}\,d^2\vec{q}}{(2\pi\hbar)^2}e^{-\frac i\hbar\vec{p}\cdot\vec{r}}e^{\frac i\hbar\vec{q}\cdot\vec{r}'}\underbrace{\langle FS|\psi^\dagger_\sigma(\vec{p})\psi_\sigma(\vec{q})|FS\rangle}_{=n_\sigma(\vec{p})\delta(\vec{p}-\vec{q})}\\ &=\sum_\sigma\int\frac{d^2\vec{p}}{(2\pi\hbar)^2}\Theta(p_f-p)e^{-\frac i\hbar\vec{p}\cdot(\vec{r}-\vec{r}')} =2\times\frac1{(2\pi\hbar)^2}\int_0^{2\pi}d\theta\int_0^{p_f}p\,dp\,e^{-\frac i\hbar p|\vec{r}-\vec{r}'|\cos\theta}\\ &=2\times\frac1{(2\pi\hbar)^2}\times2\pi\int_0^{p_f}J_0\Big(\frac{p|\vec{r}-\vec{r}'|}{\hbar}\Big)p\,dp =\frac1\pi\frac1{|\vec{r}-\vec{r}'|^2}\int_0^{k_F|\vec{r}-\vec{r}'|}J_0(x)\,x\,dx\\ &=\frac1\pi\frac1{|\vec{r}-\vec{r}'|^2}k_F|\vec{r}-\vec{r}'|\,J_1(k_F|\vec{r}-\vec{r}'|) =2\bar\rho(\vec{r})\,\frac{k_F|\vec{r}-\vec{r}'|\,J_1(k_F|\vec{r}-\vec{r}'|)}{(k_F|\vec{r}-\vec{r}'|)^2}. \end{aligned}
$$

$|\vec{r}-\vec{r}'|\to0$ 时最后的分式 $\to\frac12$，从而 $\rho(\vec{r},\vec{r}'\to\vec{r})=\bar\rho(\vec{r})$。

## 1D 电子气

$$
\bar\rho(r)=\sum_\sigma\int\frac{dp}{2\pi\hbar}\Theta(p_f-p)=\frac{2p_f}{\pi\hbar}=\frac{2k_F}{\pi},
$$

$$
\begin{aligned} \bar\rho(r,r')&=\sum_\sigma\int\frac{dp}{2\pi\hbar}\Theta(p_f-p)e^{-\frac i\hbar p\cdot(r-r')} =\frac1{\pi\hbar}\int_{-p_f}^{p_f}e^{-\frac i\hbar p(x-x')}dp\\ &=-\frac1{\pi i(x-x')}\big(e^{-ik_F(x-x')}-e^{ik_F(x-x')}\big)\\ &=\frac2{\pi(x-x')}\sin k_F(x-x'), \end{aligned}
$$

即 $\bar\rho(r,r')=\bar\rho(x)\dfrac{\sin k_F|x-x'|}{k_F|x-x'|}$，$|x-x'|\to0$ 时 $\to\rho(x)$。

## 8　一些 Bose 对易关系的习题

①

$$
[\hat n_i,a_j^\dagger]=[a_i^\dagger a_i,a_j^\dagger]=a_i^\dagger[a_i,a_j^\dagger]=\delta_{ij}a_i^\dagger,\qquad [\hat n_i,a_j]=-\delta_{ij}a_i,
$$

$$
[\hat n_i,(a_j^\dagger)^k]=a_i^\dagger[a_i,(a_j^\dagger)^k]=a_i^\dagger\cdot k(a_j^\dagger)^{k-1}\delta_{ij}=k(a_j^\dagger)^k\delta_{ij},\qquad [\hat n_i,(a_j)^k]=-\big([\hat n_i,(a_j^\dagger)^k]\big)^\dagger=-k\,a_j^k\delta_{ij}.
$$

② **Schwinger 角动量表示**（Schwinger scheme of A.M.）：2 种 Boson mode

$$
a=\begin{pmatrix}a_1\\a_2\end{pmatrix},\qquad a^\dagger=(a_1^\dagger\ \ a_2^\dagger),\qquad \vec{J}=\frac12a^\dagger\vec{\sigma }a\ \ \text{将构成角动量}.
$$

$$
\begin{aligned} J_x&=\frac12(a_1^\dagger\ a_2^\dagger)\begin{pmatrix}&1\\1&\end{pmatrix}\begin{pmatrix}a_1\\a_2\end{pmatrix}=\frac12(a_1^\dagger a_2+a_2^\dagger a_1),\\ J_y&=\frac12(a_1^\dagger\ a_2^\dagger)\begin{pmatrix}&-i\\i&\end{pmatrix}\begin{pmatrix}a_1\\a_2\end{pmatrix}=\frac1{2i}(a_1^\dagger a_2-a_2^\dagger a_1),\\ J_z&=\frac12(a_1^\dagger\ a_2^\dagger)\begin{pmatrix}1&\\&-1\end{pmatrix}\begin{pmatrix}a_1\\a_2\end{pmatrix}=\frac12(a_1^\dagger a_1-a_2^\dagger a_2). \end{aligned}
$$

$$
J_+=J_x+iJ_y=a_1^\dagger a_2\quad\text{（$n_1\nearrow{+1}$，$n_2\searrow{-1}$，$J_z\nearrow{+1}$）},\qquad J_-=J_x-iJ_y=a_2^\dagger a_1\quad\text{（相反）}.
$$

$J=\frac12(n_1+n_2)$，$J_z=\frac12(n_1-n_2)$。

角动量代数性质：

$$
\begin{aligned} [J_z,J_+]&=\frac12[\hat n_1-\hat n_2,a_1^\dagger a_2]=\frac12\big([n_1,a_1^\dagger]a_2-a_1^\dagger[n_2,a_2]\big)=\frac12(a_1^\dagger a_2+a_1^\dagger a_2)=a_1^\dagger a_2=J_+,\\ [J_-,J_z]&=J_-,\\ [J_z,J_x]&=\frac12\big([J_z,J_+]+[J_z,J_-]\big)=\frac12(J_+-J_-)=iJ_y,\qquad [J_z,J_y]=J_x/i,\\ [J_x,J_y]&=iJ_z,\qquad [J_+,J_-]=-i[J_x,J_y]+i[J_y,J_x]=2J_z . \end{aligned}
$$

从而

$$
\begin{aligned} J^2&=\frac12(J_+J_-+J_-J_+)+J_z^2=J_+J_-+J_z^2-J_z\\ &=a_1^\dagger a_2a_2^\dagger a_1+\Big(\frac12(a_1^\dagger a_1-a_2^\dagger a_2)\Big)^2-\frac12(a_1^\dagger a_1-a_2^\dagger a_2) =\hat n_1(1+\hat n_2)+\frac14(\hat n_1-\hat n_2)^2-\frac12(\hat n_1-\hat n_2)\\ &=n_1+n_1n_2+\frac14n_1^2+\frac14n_2^2-\frac12n_1n_2-\frac12(n_1-n_2)\\ &=\frac12(n_1+n_2)+\Big(\frac12(n_1+n_2)\Big)^2=\Big(\frac12(n_1+n_2)\Big)\Big(\frac12(n_1+n_2)+1\Big). \end{aligned}
$$

> **【Schwinger 表示】**
> 
> $$j=\frac12(n_1+n_2),\qquad j_z=\frac12(n_1-n_2),\qquad \vec{J}=\frac12(a_1^\dagger\ a_2^\dagger)\,\vec{\sigma}\begin{pmatrix}a_1\\a_2\end{pmatrix},\qquad J_+=a_1^\dagger a_2,\quad J_-=a_2^\dagger a_1 .$$
>

可定义 $j$ 的升降算符：$K_+=a_1^\dagger a_2^\dagger$，$K_-=a_1a_2$。

从而可进一步计算 $J_\pm$、$K_\pm$ 的矩阵元：

$$
\begin{aligned} J_+|j\,m\rangle&=a_1^\dagger a_2\,\Big|\,n_1\,n_2;\ j=\tfrac{n_1+n_2}2,\ m=\tfrac{n_1-n_2}2\Big\rangle\\ &=\sqrt{(n_1+1)n_2}\,|j\,m+1\rangle=\sqrt{(j+m+1)(j-m)}\,|j\,m+1\rangle,\\ J_-|j\,m\rangle&=\sqrt{(j-m+1)(j+m)}\,|j\,m-1\rangle,\\ K_+|j\,m\rangle&=\sqrt{(j+m+1)(j-m+1)}\,|j+1\,m\rangle,\\ K_-|j\,m\rangle&=\sqrt{(j+m)(j-m)}\,|j-1\,m\rangle. \end{aligned}
$$

## 9　Fermi 算符的对易关系

$\hat n^2=\hat n$：

$$
\hat n^2=c^\dagger cc^\dagger c=c^\dagger\big(\{c,c^\dagger\}-c^\dagger c\big)c=c^\dagger c=\hat n\ \Rightarrow\ \hat n(\hat n-1)=0
$$

$\{\hat n,\hat c\}=\{c^\dagger c,c\}=\{c^\dagger,c\}c=c$，

$$
\begin{aligned} &\{\hat n,\hat c^\dagger\}=c^\dagger\{c,c^\dagger\}=c^\dagger,\\ &[n,c^\dagger]=c^\dagger cc^\dagger-c^\dagger c^\dagger c=c^\dagger(1-c^\dagger c)-c^\dagger c^\dagger c=c^\dagger,\qquad [n,c]=-c. \end{aligned}
$$
