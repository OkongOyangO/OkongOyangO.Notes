---
title: "🥵有限温度量子场论笔记(1)｜统计力学回顾&虚时路径积分初步"
date: 2022-01-17T22:30:26+08:00
draft: false
math: true
tags: ["Finite-Temperature Field Theory", "Quantum Field Theory", "Path Integral", "Handwritten Notes"]
categories: ["Physics Notes"]
---

下学期换了Lianyi He老师的FTFT（Finite Temperature Field Theory，即有限温度量子场论），因为学过一些统计和一点点的QFT，所以比较感兴趣，还听dl们说学分很好水，于是决定下学期用来养生，并且催促自己学学QFT。

<!--more-->

Lianyi He老师的FTFT课程竟然有B站课程，我直接一键追番！

[Finite Temperature Field Theory L01_哔哩哔哩_bilibili](https://www.bilibili.com/video/BV12b4y1t7Sg)

本次的笔记内容就是FTFT的课程开个头吧，包括：

+ 热力学与统计物理速成

+ 虚时路径积分计算系统配分函数（初步）——以谐振子为例

最近考完期末并肝完ddl，玩了一星期，见了老同学，感觉也确实要静下心来学会了。

但是回家一直在摸鱼，而且好吃懒做。本来寒假就有一堆事要做了，现在看来很可能要倒一堆flag，哎，加油吧～

**手写原稿 PDF：**[ftqft_01_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/ftqft_01/ftqft_01_handwritten.pdf)

**LaTeX 排版 PDF：**[ftqft_01_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/ftqft_01/ftqft_01_latex.pdf)

> 原文发表于知乎：<https://zhuanlan.zhihu.com/p/458676312>

---

**FTFT（Finite Temperature Field Theory）**

## 0. Introduction

## 0.1　2 tasks of fundamental physics

1.  law of matter motion at microscopic level **重点是找到对应的 Action**

2.  different phases of Many-Body Physics **More is different**

## 0.2　FTFT

What?；FTFT $=$ QFT $+$ Statistical Physics。

Why?；States of Matter in Early Universe。

Relativistic matter in compact stars。

Interaction in many-body systems (CMP)（微扰 非微扰方法 in QFT）。

## 0.3　Main Contents of this course

1.  统计力学

2.  Path Integral Representation of Grand Partition Function

3.  Interacting field theories at finite $T$：Perturbation Theory

4.  非微扰：Resummation，1PI、2PI（CJT）formalism；Spontaneous Symmetry Breaking & Restoration；Functional Renormalization Group

5.  Selected Topics：Hot QCD matter；QCD Phase Transition；electroweak phase transition；superfluidity & superconductivity

## Chapter 1　Thermodynamics & Statistical Mechanics

封闭系统：$E$、$N$ 守恒。

**Comments.** 在 relativistic QFT 中，**粒子数守恒有修正**，e.g. 真空涨落、光子。 此时 exact particle \# conservation fail，net particle \# 守恒，或者说净电荷 $Q=N^+-N^-$ 守恒：

$$
(E,\ N)\ \text{守恒}\ \xrightarrow{\ \text{Relativistic QFT}\ }\ (E,\ \text{场对称性对应的守恒荷 }\{N_i\})\ \text{守恒}.
$$

<strong>$N$ 来自 Global Phase $U(1)$ 对称性；</strong>电荷：电磁 $U(1)$ 对称性。

## 热一律

$$
dE=T\,dS-p\,dV+\sum_{i=1}^{M}\mu_i\,dN_i \qquad\text{每个守恒荷 $N_i$ 都有对应的 $\mu_i$}
$$

$E$ 为热力学函数，$dE$ 应为全微分。$\Rightarrow$ $E=E(S,V,\{N_i\})$ 为**特性函数**（EoS: thermodynamically complete equation of state），

$$
T=\frac{\partial E}{\partial S}\Big|_{V,\{N_i\}},\qquad
p=-\frac{\partial E}{\partial V}\Big|_{S,\{N_i\}},\qquad
\mu_j=\frac{\partial E}{\partial N_j}\Big|_{S,V,\{N_i\}_{i\neq j}} .
$$

**Entropy.**

$$
dS=\frac1T\,dE+\frac pT\,dV-\sum_{i=1}^{M}\frac{\mu_i}{T}\,dN_i,\qquad \text{对应 EoS } S=S(E,V,\{N_i\}).
$$

$E,V,S,N_i$ 为广延量，$V$ 变化，这些量也会变：

$$
E(\alpha S,\alpha V,\alpha\{N_i\})=\alpha E(S,V,\{N_i\}).
$$

令 $\alpha=1+\varepsilon$，$|\varepsilon|\ll1$，从而

$$
E(\alpha S,\alpha V,\alpha\{N_i\})=E(S,V,\{N_i\})
+\varepsilon\Big(\frac{\partial E}{\partial S}\Big|_{V,\{N_i\}}S+\frac{\partial E}{\partial V}\Big|_{S,\{N_i\}}V
+\sum_i\frac{\partial E}{\partial N_i}\Big|_{S,V,\{N_j\}_{j\neq i}}N_i\Big)+O(\varepsilon^2).
$$

由 $dE=T\,dS-p\,dV+\sum_i\mu_i\,dN_i$，

$$
E(\alpha S,\alpha V,\alpha\{N_i\})=E(S,V,\{N_i\})+\varepsilon\Big(TS-pV+\sum_i\mu_iN_i\Big)+O(\varepsilon^2)
=\text{RHS}=(1+\varepsilon)E(S,V,\{N_i\}).
$$

> **【fundamental relation of thermodynamics】**
> 
> $$E(S,V,\{N_i\})=TS-pV+\sum_i\mu_iN_i$$
>
> **这是由 $S,V,\{N_i\}$ 为广延量的性质导致的。**
>

取全微分：

$$
dE=T\,dS-p\,dV+\sum_i\mu_i\,dN_i+\Big(S\,dT-V\,dp+\sum_iN_i\,d\mu_i\Big),
$$

而由热一律有 $dE=T\,dS-p\,dV+\sum_i\mu_i\,dN_i$。从而得 Gibbs–Duhem relation：

> **【Gibbs–Duhem relation】**
> 
> $$S\,dT-V\,dp+\sum_iN_i\,d\mu_i=0$$
>
> 此关系将强度量（$T$、$p$、$\mu_i$，**均为强度量**）之间相联系。
>

## 1.2　Microcanonical Ensemble

孤立系统，$E,V,\{N_i\}$ 均固定。

$W(E,V,\{N_i\})$：**微正则状态和**（microcanonical state sum or partition function），**所有微观态数的和**； **配分函数（所有态 $e^{-\beta(E-\mu)}$ 概率相同）。**

**微正则态密度**（microcanonical density of state）（**$(E,E+dE)$ 间状态数**）：

$$
\Delta(E,V,\{N_i\})=\frac{dW(E,V,\{N_i\})}{dE}\equiv{\sum_R}'\,\delta(E-E_R),
$$

${\sum_R}'$ 的 prime 代表 $\{N_i\}$ 固定，对应的微观态求和。

> **【Boltzmann formula】**
> 
> $$S(E,V,\{N_i\})=\ln W(E,V,\{N_i\})\qquad\text{（自然单位制）}$$
>
> **与热力学的关系。**
>

不好算 $\longrightarrow$ Canonical Ensemble。

## 1.3　Canonical Ensemble

$T,V,\{N_i\}$ 固定，封闭系统。此时 $E$ 有涨落，仅 $\langle E\rangle$ 固定。

此时 $E(S,V,\{N_i\})$ 与 $S(E,V,\{N_i\})$ 不再是热力学完备的 EoS， 我们要用 $T,V,\{N_i\}$ 作为独立变量（Legendre 变换）。

**Free Energy.**

$$
F\equiv E-\frac{\partial E}{\partial S}\Big|_{V,\{N_i\}}S\equiv E-TS ,
$$

从而 **（修正的热一律 for canonical ensemble）**

$$
dF=-S\,dT-p\,dV+\sum_i\mu_i\,dN_i,\qquad\text{variable：}T,V,\{N_i\}\text{}.
$$

从而 $F(T,V,\{N_i\})$ 为 thermodynamically complete EoS：求 $F(T,V,\{N_i\})$ 即已知系统所有热力学性质！

**Q：用 partition function $Z$ 求 $F(T,V,\{N_i\})$？**

对 micro DOS 的 $E$ 作 Laplace Transformation：

$$
\begin{aligned}
Z(T,V,\{N_i\})&=\int_0^\infty dE\,e^{-E/T}\,\Delta(E,V,\{N_i\})\\
&=\int_0^\infty dE\,e^{-E/T}\,{\sum_R}'\,\delta(E-E_R)\\
&={\sum_R}'\,e^{-E_R/T}.
\end{aligned}
$$

此时

$$
Z(T,V,\{N_i\})\ \underset{\text{Laplace}}{\overset{\text{inverse}}{\rightleftharpoons}}\ \Delta(E,V,\{N_i\}) .
$$

inverse Laplace transformation：

$$
\Delta(E,V,\{N_i\})=\frac{1}{2\pi i}\int_{-i\infty+\delta}^{i\infty+\delta}d\Big(\frac1T\Big)\,e^{E/T}\,Z(T,V,\{N_i\}),
$$

**此处取 $\delta>\mathrm{Re}(1/T^*)$，$T^*$ 为 singularity。**

> **【正则配分函数与自由能】**
>
> 已知 $Z(T,V,\{N_i\})$，则 $F(T,V,\{N_i\})=-T\ln Z(T,V,\{N_i\})$ .

比 $W$、$\Delta$ 算起来更简单，所以比起 micro 更 prefer canonical。

## 1.4　Grand Canonical Ensemble

开放系统，$T,V,\{\mu_i\}$ 固定。

此时的 thermodynamically complete EoS 为 Grand potential<strong>（巨势）</strong>：

$$
\Omega=F-\sum_iN_i\frac{\partial F}{\partial N_i}=F-\sum_i\mu_iN_i .
$$

从而 $\Omega=F-\sum_i\mu_iN_i=E-TS-\sum_i\mu_iN_i$， 而由 **$S,V,\{N_i\}$ 为广延量得 $E(S,V,\{N_i\})=TS-pV+\sum_i\mu_iN_i$**，则

$$
\Omega=-pV,\qquad d\Omega=-S\,dT-p\,dV-\sum_jN_j\,d\mu_j ,
$$

故 $\Omega(T,V,\{\mu_i\})$ 为 EoS。

利用 $\Omega=-pV$ 得  $\dfrac{\partial\Omega}{\partial V}\Big|_{T,\{\mu_i\}}=-p=\dfrac{\Omega}{V}$，则 $\Omega$ 仅与 $V$ 线性相关。

**巨配分函数**（grand partition function） $\mathcal Z(T,V,\{\mu_i\})$ 来自对 $Z(T,V,\{N_i\})$ 每个 $N_i$ 作 Laplace 变换（离散版）：

$$
\begin{aligned}
\mathcal Z(T,V,\{\mu_i\})&=\sum_{N_1}e^{\mu_1N_1/T}\cdots\sum_{N_M}e^{\mu_MN_M/T}\,Z(T,V,\{N_i\})\\
&=\sum_{N_1\cdots N_M}{\sum_R}'\,e^{-(E_R-\sum_{i=1}^M\mu_iN_i)/T},
\end{aligned}
$$

指数即 $\beta(E-\mu N)$，**亦即 $\beta E+\alpha N$**。

类似地也可由 inverse Laplace 求出 $Z(T,V,\{N_i\})$：

$$
Z(T,V,N)=\frac{1}{2\pi i}\int_{-i\infty+\delta}^{i\infty+\delta}d\frac{\mu}{T}\,e^{-\mu N/T}\,\mathcal Z(T,V,\mu),
$$

类似应取 $\delta>\mathrm{Re}\big(\frac{\mu}{T}^*\big)$。

用 $\mathcal Z$ 计算巨势这一 EoS：

> **【巨配分函数与巨势】**
> 
> $$\Omega(T,V,\{\mu_i\})=-T\ln\mathcal Z(T,V,\{\mu_i\})$$
>
> 与 Canonical Ensemble 中 $F\sim Z$ 的关系一样。由 $\Omega=-pV$ 得
> 
> $$p=-\frac{\Omega}{V}=\frac{T}{V}\ln\mathcal Z(T,V,\{\mu_i\}) .$$
>

用 Canonical & Grand（**去掉了 $E$、$\{N_i\}$ 限制**）……是因为配分函数算起来更简单。

## 1.5　Ideal Bose/Fermi Gas

单粒子有 $\psi_r$、$\varepsilon_r$（单粒子态 & 本征值），$R=\{n_0,\dots,n_r,\dots\}$ 为**占据数**， **多体系统微观态完全由 $\{n_i\}$ 决定**：

$$
E_R=\sum_{r=0}^{\infty}n_r\varepsilon_r,\qquad N_R=\sum_{r=0}^{\infty}q\,n_r,\qquad q:\ \text{quantum number}
$$

**（spin / flavor / color 导致简并度）**。由

$$
\mathcal Z(T,V,\{\mu_i\})=\sum_{N_1\cdots N_M}\sum_R e^{-(E_R-\sum_i\mu_iN_i)/T},
$$

此处守恒荷为总粒子数 $N$：**所有 $N$ $\times$ 所有微观态**——Grand ensemble 的便利之处：

$$
\begin{aligned}
\mathcal Z_0^{\mathrm{BE/FD}}&=\sum_R e^{-(E_R-\mu N_R)/T}
=\sum_{n_0=0}^{\infty/1}\cdots\sum_{n_1=0}^{\infty/1}\cdots\exp\Big(-\sum_{r=0}^{\infty}\frac{(\varepsilon_r-\mu)n_r}{T}\Big)\\
&=\prod_{r=0}^{\infty}\Big(\sum_{n_r=0}^{\infty/1}\big[e^{-(\varepsilon_r-\mu)/T}\big]^{n_r}\Big).
\end{aligned}
$$

相对论 boson 有 $\mu\le m$（$\mu=m$ 发生 BEC），从而 $e^{-(\varepsilon_r-\mu)/T}<1$，

$$
\mathcal Z_0^{\mathrm{BE}}=\prod_{r=0}^{\infty}\big(1-e^{-(\varepsilon_r-\mu)/T}\big)^{-1},\qquad
\ln\mathcal Z_0^{\mathrm{BE}}=-\sum_{r=0}^{\infty}\ln\big(1-e^{-(\varepsilon_r-\mu)/T}\big).
$$

对于 fermion：

$$
\mathcal Z_0^{\mathrm{FD}}=\prod_{r=0}^{\infty}\big(1+e^{-(\varepsilon_r-\mu)/T}\big),\qquad
\ln\mathcal Z_0^{\mathrm{FD}}=\sum_{r=0}^{\infty}\ln\big(1+e^{-(\varepsilon_r-\mu)/T}\big).
$$

> **【平均占据数】**
> 
> $$\begin{aligned} \langle n_r^{\mathrm{BE/FD}}\rangle&=\frac{1}{\mathcal Z_0^{\mathrm{BE/FD}}}\sum_R n_r\,e^{-\sum_s n_s(\varepsilon_s-\mu)/T} =\frac{\partial}{\partial\big(-\frac{\varepsilon_r-\mu}{T}\big)}\ln\mathcal Z_0\\ &=\frac{\partial}{\partial\big(-\frac{\varepsilon_r-\mu}{T}\big)}\Big[\mp\sum_{r=0}^{\infty}\ln\big(1\mp e^{-(\varepsilon_r-\mu)/T}\big)\Big] =\frac{1}{e^{(\varepsilon_r-\mu)/T}\mp1}. \end{aligned}$$
>

MB Limit：$e^{-(\varepsilon_r-\mu)/T}\ll1$，

$$
\ln\mathcal Z_0^{\mathrm{MB}}=\sum_{r=0}^{\infty}e^{-(\varepsilon_r-\mu)/T},\qquad \langle n_r\rangle=e^{-(\varepsilon_r-\mu)/T}.
$$

**量子态的 sum & integral.** $\sum_{r=0}^{\infty}$：对所有量子态求和。

**例 1** free space

$$
\sum_{r=0}^{\infty}=\sum_{n_x=1}^{\infty}\sum_{n_y=1}^{\infty}\sum_{n_z=1}^{\infty}\equiv\sum_{\vec k}
=\frac{1}{\Delta k_x\Delta k_y\Delta k_z}\sum_{\vec k}\Delta k_x\Delta k_y\Delta k_z
=\frac{V}{\pi^3}\int_0^\infty d^3\vec k=\frac{V}{(2\pi)^3}\int d^3\vec k .
$$

从而（$\theta=1$：FD；$\theta=-1$：BE）

$$
\begin{aligned}
p&=\frac TV\ln\mathcal Z=\frac TV\sum_{r=0}^{\infty}\ln\big(1+e^{-(\varepsilon_r-\mu)/T}\big)
=\frac{T}{\theta}\int\frac{d^3\vec k}{(2\pi)^3}\ln\big(1+\theta e^{-(\varepsilon_k-\mu)/T}\big)\\
&=\frac{T}{\theta}\frac{1}{2\pi^2}\int_0^\infty k^2dk\,\ln\big(1+\theta e^{-(\varepsilon_k-\mu)/T}\big)\\
&=\frac{T}{\theta}\frac{1}{2\pi^2}\Big\{\frac{k^3}{3}\ln\big[1+\theta e^{-(\varepsilon_k-\mu)/T}\big]\Big|_0^\infty
-\int_0^\infty\frac{k^3}{3}\Big(-\frac1T\Big)\frac{d\varepsilon_k}{dk}\,
\frac{\theta e^{-(\varepsilon_k-\mu)/T}}{1+\theta e^{-(\varepsilon_k-\mu)/T}}\Big\}\\
&=\frac{1}{6\pi^2}\int_0^\infty dk\,\frac{k^4}{\varepsilon_k}\langle n_k\rangle
\equiv\frac13\int\frac{d^3k}{(2\pi)^3}\frac{k^2}{\varepsilon_k}\langle n_k\rangle .
\end{aligned}
$$

取 $\varepsilon_k=\dfrac{k^2}{2m}$，

$$
\Rightarrow\quad p=\frac23\int\frac{d^3k}{(2\pi)^3}\,\varepsilon_k\langle n_k\rangle .
$$

anti-particle 部分没有记入，之后讨论。

## 1.6　Conventions & Notations

$$
g_{\mu\nu}=g^{\mu\nu}=\mathrm{diag}(1,-1,-1,-1),\qquad
x^\mu\equiv(x^0,x^1,x^2,x^3)=(t,x,y,z)=(t,\vec x),
$$

$$
x_\mu=g_{\mu\nu}x^\nu=(t,-\vec x),\qquad x^\mu x_\mu=t^2-\vec x^{\,2},
$$

$$
\partial_\mu\equiv\frac{\partial}{\partial x^\mu}=\Big(\frac{\partial}{\partial x^0},\frac{\partial}{\partial x^i}\Big)=(\partial_t,\vec\nabla),\qquad
A^\mu=(A^0,\vec A).
$$

## Chap. 2　Imaginary-Time Path Integral

上章描述如何用 Grand canonical partition function 计算热力学量；本章描述用 Imaginary-Time Path Integral 来计算配分函数。

## 2.1　core formula in Quantum statistics

巨配分函数

$$
\mathcal Z=\sum_R e^{-(E_R-\sum_{i=1}^M\mu_iN_i)/T}\qquad(\text{}R\text{：所有可能微观态}),
$$

$$
\mathcal Z=\sum_R\langle R|e^{-(\hat H-\sum_i\mu_i\hat N_i)/T}|R\rangle .
$$

> **【core formula】**
> 
> $$\mathcal Z=\mathrm{Tr}\big[e^{-\beta(\hat H-\sum_i\mu_i\hat N_i)}\big],\qquad \hat\rho=e^{-\beta(\hat H-\sum_i\mu_i\hat N_i)}\ \text{（{密度矩阵}（density matrix））},$$
> 
> $$\text{可观测量}\quad\langle\hat O\rangle=\frac{1}{\mathcal Z}\mathrm{Tr}\big[\hat O\hat\rho\big].$$
>

从而 $\mathcal Z$ 与具体表示无关，只要 $|R\rangle$ 基底完备。

## 2.2　SHO 热力学

SHO 可视为 $(0+1)$ 维的 QFT。

$$
\text{SHO：}\quad\hat H=\frac{\hat P^2}{2m}+\frac12m\omega^2\hat X^2,\qquad E_n=\Big(n+\frac12\Big)\hbar\omega,
$$

$$
{}|n\rangle=\frac{1}{\sqrt{n!}}(a^\dagger)^n|0\rangle,\qquad
a^\dagger\equiv\frac{1}{\sqrt2}\Big(\sqrt{\frac{m\omega}{\hbar}}\,\hat X-i\sqrt{\frac{1}{m\hbar\omega}}\,\hat P\Big).
$$

则用 energy basis：

$$
\mathcal Z=\mathrm{Tr}\big(e^{-\beta\hat H}\big)=\sum_{n=0}^{\infty}\langle n|e^{-\beta\hat H}|n\rangle=\frac{1}{2\sinh(\frac12\beta\hbar\omega)},
$$

$$
E=\frac{1}{\mathcal Z}\mathrm{Tr}\big(\hat He^{-\beta\hat H}\big)=-\frac{\partial}{\partial\beta}\ln\mathcal Z=\frac12\hbar\omega+\frac{1}{e^{\beta\hbar\omega}-1}\hbar\omega .
$$

## Path-Integral 求 $\mathcal Z$

改为 $x$-basis：

$$
\mathcal Z=\int dx\,\langle x|e^{-\beta\hat H}|x\rangle,
$$

对比形式——propagation amplitude $A(t,x;t',x')=\langle x'|e^{-i\hat H(t'-t)/\hbar}|x\rangle$。

**插入 $N$ 个 $|p\rangle\langle p|$ 和 $|x\rangle\langle x|$**：

$$
\begin{aligned}
\mathcal Z&=\int dx\,\langle x|e^{-\Delta\tau\hat H/\hbar}\cdots e^{-\Delta\tau\hat H/\hbar}|x\rangle\\
&=\int dx\prod_{i=1}^{N}dx_i\,dp_i\;
\underbrace{\langle x_{N+1}|p_N\rangle\langle p_N|e^{-\Delta\tau\hat H/\hbar}|x_N\rangle}_{\text{基本单元}}
\langle x_N|p_{N-1}\rangle\langle p_{N-1}|e^{-\Delta\tau\hat H/\hbar}|x_{N-1}\rangle\\
&\qquad\cdots\langle x_2|p_1\rangle\langle p_1|e^{-\Delta\tau\hat H/\hbar}|x_1\rangle\langle x_1|x_0\rangle,
\qquad x_0=x_{N+1}=x .
\end{aligned}
$$

来求基本单元（**第一行右边 $H(x_k,p_k)$ 此时变为一个数值**）：

$$
\begin{aligned}
\langle x_{k+1}|p_k\rangle\langle p_k|e^{-\frac{\Delta\tau}{\hbar}\hat H(\hat x,\hat p)}|x_k\rangle
&=\frac{1}{\sqrt{2\pi\hbar}}e^{ip_kx_{k+1}/\hbar}\,\langle p_k|e^{-\frac{\Delta\tau}{\hbar}H(x_k,p_k)+O(\Delta\tau^2)}|x_k\rangle\\
&=\frac{1}{2\pi\hbar}\exp\Big\{-\frac{\Delta\tau}{\hbar}\Big[\frac{p_k^2}{2m}-ip_k\frac{x_{k+1}-x_k}{\Delta\tau}+V(x_k)+O(\Delta\tau)\Big]\Big\}.
\end{aligned}
$$

$$
\mathcal Z=\lim_{N\to\infty}\int\prod_{i=1}^{N}\Big(\frac{dx_i\,dp_i}{2\pi\hbar}\Big)
\exp\Big\{-\frac1\hbar\sum_{k=1}^{N}\Delta\tau\Big[\frac{p_k^2}{2m}-ip_k\frac{x_{k+1}-x_k}{\Delta\tau}+V(x_k)\Big]\Big\}\Big|_{x_{N+1}=x_1}.
$$

对 $p_k$ 作 Gaussian 积分：

$$
\int\frac{dp_k}{2\pi\hbar}\exp\Big\{-\frac{\Delta\tau}{\hbar}\Big[\frac{p_k^2}{2m}-ip_k\frac{x_{k+1}-x_k}{\Delta\tau}\Big]\Big\}
=\Big(\frac{m}{2\pi\hbar\Delta\tau}\Big)^{1/2}e^{-\frac{m(x_{k+1}-x_k)^2}{2\hbar\Delta\tau}} .
$$

从而

$$
\begin{aligned}
\mathcal Z&=\lim_{N\to\infty}\prod_{i=1}^{N}\int\frac{dx_i}{\sqrt{2\pi\hbar\Delta\tau/m}}\,
e^{-\frac1\hbar\sum_{k=1}^{N}\Delta\tau\big[\frac m2\big(\frac{x_{k+1}-x_k}{\Delta\tau}\big)^2+V(x_k)\big]}\Big|_{x_{N+1}=x_1}\\
&=C\int_{x(\beta\hbar)=x(0)}\mathcal D[x(\tau)]\;e^{-\frac1\hbar\int_0^{\beta\hbar}d\tau\big[\frac m2\big(\frac{dx}{d\tau}\big)^2+V(x)\big]},
\end{aligned}
$$

$$
C=\Big(\frac{m}{2\pi\hbar\Delta\tau}\Big)^{N/2}=\exp\Big[\frac N2\ln\Big(\frac{mN}{2\pi\hbar\cdot\beta\hbar}\Big)\Big]\qquad\text{（利用 }\Delta\tau=\beta\hbar/N\text{）}.
$$

$C$ 因子随 $N\to\infty$ 发散，但不包含 dynamical information，与 $V(x)$ 无关；之后求 $\ln\mathcal Z$ 的导数，则与 $C$ 无关。

与 QM 中的 Path Integral 相比：

$$
\text{一般的 Path Integral}\quad U\propto\int\mathcal D[x(t)]\,e^{\frac i\hbar\int dt\,\mathcal L_M},\qquad
\mathcal L_M=\frac m2\Big(\frac{dx}{dt}\Big)^2-V(x)\ \text{为 Lagrangian}.
$$

> **【Imaginary-Time Path Integral 的得到方式】**
>
> 1.  Wick rotation：$\tau\equiv it$；
>
> 2.  $\mathcal L_E=-\mathcal L_M(\tau\equiv it)=\dfrac m2\Big(\dfrac{dx}{d\tau}\Big)^2+V(x)$（E：Euclidean，M：Minkowski）；
>
> 3.  令 $\tau$ 积分域为 $[0,\beta\hbar]$；
>
> 4.  引入 PBC of $x(\tau)$，i.e. $x(\beta\hbar)=x(0)$，对所有 $x(\tau)$ 虚时通路求和。
>
> **可以推广到 QFT。**

## $x(\tau)$ with PBC

对于一个任意的、有 PBC 的虚时通路，可写成 Fourier sum：

$$
x(\tau)=\frac1\beta\sum_{n=-\infty}^{+\infty}x_n\,e^{i\omega_n\tau}\qquad(\text{}x_n\text{：Matsubara mode}),
$$

> **【Matsubara frequency】**
> 
> $$x(\beta\hbar)=x(0)\ \Rightarrow\ e^{i\omega_n\beta\hbar}=1,\qquad \omega_n=\frac{2\pi n}{\beta\hbar},\quad n\in\mathbb Z .$$
>

$x(\tau)\in\mathbb R\Rightarrow x(\tau)^*=x(\tau)\Rightarrow x_n=x_{-n}^*$。令 $x_n=a_n+ib_n$，则 $x_n=x_{-n}^*$ 说明 $a_n=a_{-n}$，$b_n=-b_{-n}$，

$$
x(\tau)=\frac1\beta\Big\{a_0+\sum_{n=1}^{\infty}\big[(a_n+ib_n)e^{i\omega_n\tau}+(a_n-ib_n)e^{-i\omega_n\tau}\big]\Big\},
\qquad\text{}a_0\text{：Matsubara zero mode}.
$$

一般的内积形式为（利用正交性）

$$
\frac1\hbar\int_0^{\beta\hbar}x(\tau)y(\tau)\,d\tau=\frac1\beta\sum_{n=-\infty}^{+\infty}x_ny_{-n}=\frac1\beta\sum_nx_ny_n^* .
$$

## 用 Imaginary-Time Path Integral 求 SHO 的 Partition function

虚时 path integral 的指数部分：

$$
\mathcal Z=C\int_{\{\text{所有 }x(\tau):\,x(\beta\hbar)=x(0)\}}\mathcal D[x(\tau)]\;e^{-\frac1\hbar\int_0^{\beta\hbar}d\tau\big[\frac m2\big(\frac{dx}{d\tau}\big)^2+V(x)\big]},
$$

$$
\begin{aligned}
-\frac1\hbar\int_0^{\beta\hbar}d\tau\Big[\frac m2\Big(\frac{dx}{d\tau}\Big)^2+V(x)\Big]
&=-\frac1\hbar\int_0^{\beta\hbar}d\tau\,\frac m2\Big[\frac{dx(\tau)}{d\tau}\frac{dx(\tau)}{d\tau}+\omega^2x(\tau)x(\tau)\Big]
\qquad\text{{（看成内积）}}\\
&=-\frac{m}{2\beta}\sum_{n=-\infty}^{+\infty}\big[i\omega_n\,i\omega_{-n}+\omega^2\big]x_nx_{-n}
\qquad\text{（用 }e^{i\omega_n\tau}\text{ 展开）}\\
&=-\frac{m}{2\beta}\sum_{n=-\infty}^{+\infty}(\omega_n^2+\omega^2)(a_n^2+b_n^2)\\
&=-\frac{m}{2\beta}\omega^2a_0^2-\frac m\beta\sum_{n=1}^{\infty}(\omega_n^2+\omega^2)(a_n^2+b_n^2).
\end{aligned}
$$

**积分换元.**

$$
\mathcal D x(\tau)=\Big|\det\Big[\frac{\delta x(\tau)}{\delta x_n}\Big]\Big|\,da_0\prod_{n=1}^{\infty}da_n\,db_n ,
$$

将对不同 $x(\tau)$ 求和变为对不同 mode 积分。令 $C'\equiv C\,\big|\det\big[\frac{\delta x(\tau)}{\delta x_n}\big]\big|$， 这与 $V(x)$ 形式无关，因为 $x(\tau)\sim x_n$ 来自 PBC。从而

$$
\mathcal Z=C'\int_{-\infty}^{+\infty}da_0\int_{-\infty}^{+\infty}\Big(\prod_{n=1}^{\infty}da_n\,db_n\Big)\,
e^{-\frac{m}{2\beta}\omega^2a_0^2-\frac m\beta\sum_{n=1}^{\infty}(\omega_n^2+\omega^2)(a_n^2+b_n^2)} .
$$

每次积分均为 Gaussian Integral，得

$$
\mathcal Z=C'\sqrt{\frac{2\pi\beta}{m\omega^2}}\;\prod_{n=1}^{\infty}\frac{\pi\beta}{m(\omega_n^2+\omega^2)},\qquad \omega_n=\frac{2\pi n}{\beta\hbar}.
$$

## 归一化常数 $C'$ 的确定

$C'$ 与 $V(x)$ 无关，不妨取 $\omega=0$，此时系统退化为 free particle。 但直接 $\omega\to0$ 会有 **infrared divergence**：**infrared 项来自 $\int da_0$，即 Matsubara zero mode**。 regulate the integration over the zero mode in some way：

$$
\frac{1}{\beta\hbar}\int_0^{\beta\hbar}d\tau\,x(\tau)=\frac{a_0}{\beta},
$$

说明 $a_0/\beta$ 为 $x(\tau)$ 的 $\tau$-平均。

**Now, we can regulate the system by “putting it in a periodic box”, i.e. by restricting the (average) value of $x(\tau)$ to some (large but finite) interval $\Delta x$** （在对 $a_0$（average value）积分时仅在 $\Delta x$ 范围内积分）$\Rightarrow$ **find $C'$ via matching**（每小段 $\Delta x$ 均 match）。

**Effective theory computation:**

$$
\lim_{\omega\to0}\mathcal Z_{\text{regulated}}=C'\int_{\Delta x}da_0\int_{-\infty}^{+\infty}\Big(\prod_{n=1}^{\infty}da_n\,db_n\Big)e^{-\frac m\beta\sum_{n=1}^{\infty}\omega_n^2(a_n^2+b_n^2)}
=C'\beta\Delta x\prod_{n=1}^{\infty}\frac{\pi\beta}{m\omega_n^2}.
$$

**Full theory computation**（真正的 Free particle）:

$$
\begin{aligned}
\lim_{\omega\to0}\mathcal Z_{\text{regulated}}&=\int_{\Delta x}dx\,\langle x|e^{-\beta\hat P^2/2m}|x\rangle
=\int_{\Delta x}dx\int_{-\infty}^{+\infty}dp\,e^{-\beta p^2/2m}\langle x|p\rangle\langle p|x\rangle\\
&=\int_{\Delta x}dx\sqrt{\frac{2\pi m}{\beta}}\Big(\frac{1}{\sqrt{2\pi\hbar}}e^{ipx/\hbar}\Big)\Big(\frac{1}{\sqrt{2\pi\hbar}}e^{-ipx/\hbar}\Big)
=\frac{\Delta x}{2\pi\hbar}\sqrt{\frac{2\pi m}{\beta}} .
\end{aligned}
$$

令两式相等，得

$$
C'=\frac{1}{2\pi\hbar\beta}\sqrt{\frac{2\pi m}{\beta}}\prod_{n=1}^{\infty}\frac{m\omega_n^2}{\pi\beta}\qquad\text{（ultraviolet）}.
$$

$C'$ 确定后，可写下完整的配分函数：

> **【SHO 配分函数（虚时路径积分）】**
> 
> $$\mathcal Z=\frac{1}{\beta\hbar\omega}\prod_{n=1}^{\infty}\frac{\omega_n^2}{\omega_n^2+\omega^2} =\frac{1}{\beta\hbar\omega}\,\frac{1}{\prod_{n=1}^{\infty}\Big[1+\frac{(\beta\hbar\omega/2\pi)^2}{n^2}\Big]} .$$
>
> 由 $\prod_{n=1}^{\infty}\big(1+\frac{x^2}{n^2}\big)=\frac{\sinh\pi x}{\pi x}$ 得与 energy basis 相同的结果。
>

一般单体 $\mathcal Z$ 为 $m$、$T$ 的有限函数，但 QFT 中会遇到 UV 发散。

## 2.3　Neutral scalar field

canonical quantization：

$$
\phi(\vec x,t)=\sum_{\vec k}a_{\vec k}e^{-i(E_kt-\vec k\cdot\vec x)}+a_{\vec k}^*e^{i(E_kt-\vec k\cdot\vec x)},\qquad
E_k=\sqrt{\vec k^2+m^2}\ \text{（相对论色散关系）},
$$

$$
\hat\phi(\vec x,t)=\sum_{\vec k}\hat a_{\vec k}e^{-i(E_kt-\vec k\cdot\vec x)}+\hat a_{\vec k}^\dagger e^{i(E_kt-\vec k\cdot\vec x)}\quad(\text{}\hat a_{\vec k}\text{ 满足 boson 对易关系}),
\qquad \hat H=\sum_{\vec k}E_k\Big(\frac12+\hat a_{\vec k}^\dagger\hat a_{\vec k}\Big).
$$

可类似 SHO 求配分函数：

$$
\mathcal Z_0=\prod_{\vec k}\sum_{n_k=0}^{\infty}\langle n_k|e^{-\beta\hat H}|n_k\rangle=\prod_{\vec k}\frac{e^{-\beta E_k/2}}{1-e^{-\beta E_k}},
\qquad
\ln\mathcal Z_0=-\sum_{\vec k}\Big[\frac{\beta E_k}{2}+\ln\big(1-e^{-\beta E_k}\big)\Big].
$$

field operator in Schrödinger Picture：$\hat\phi(\vec x,t=0)\equiv\hat\phi(\vec x,0)$，

$$
\hat\phi(\vec x,0)|\phi_0\rangle=\phi_0(\vec x)\,|\phi_0(\vec x)\rangle ,
$$

$\phi_0(\vec x)$ 为本征值（**wave function at $t=0$**），$|\phi_0\rangle$ 为本征态。

$$
\int\prod_{\vec x}d\phi_0(\vec x)\,|\phi_0(\vec x)\rangle\langle\phi_0(\vec x)|=\hat 1
$$

对所有 $\vec x$ 标记处的波函数连续取值，每个 $\vec x$ 处均有完备基。

orthogonal relation：

$$
\langle\phi_a|\phi_b\rangle=\prod_{\vec x}\delta\big(\phi_a(\vec x)-\phi_b(\vec x)\big)\equiv\delta[\phi_a-\phi_b]
$$

必须每处 $\vec x$ 的 $\phi_a$、$\phi_b$ 值均相同才非 0。

$\{|\phi_0\rangle\}$ basis 类似 $x$-representation；对应 $p$-representation：

$$
\pi(\vec x,t)=\frac{\partial\mathcal L}{\partial[\partial_t\phi(\vec x,t)]},
$$

对应 Schrödinger picture 中的算符 $\hat\pi(\vec x,0)$（与时间无关）：

$$
\hat\pi(\vec x,0)|\pi_0\rangle\equiv\pi_0(\vec x)|\pi_0\rangle,\qquad
\int\prod_{\vec x}\frac{d\pi_0(\vec x)}{2\pi}|\pi_0\rangle\langle\pi_0|=\hat 1,\qquad
\langle\pi_a|\pi_b\rangle=\prod_{\vec x}2\pi\,\delta\big(\pi_a(\vec x)-\pi_b(\vec x)\big).
$$

类似 $\langle x|p\rangle$，此时有

$$
\langle\phi_a|\pi_b\rangle=\exp\Big[i\int d\vec x\,\pi_b(\vec x)\phi_a(\vec x)\Big].
$$

**此时 $\hat x\to\hat\phi$，$\hat p\to\hat\pi$，$\vec x\Rightarrow$ index。**

为了求 $\mathcal Z=\mathrm{Tr}\,e^{-\beta(\hat H-\mu\hat N)}$，应先求 $\hat H$，应先求 $\hat\pi$：

$$
\text{Lagrangian density }\ \mathcal L=\mathcal L(\phi,\partial_\mu\phi)\ \longrightarrow\ \hat H\equiv\int d\vec x\,\hat{\mathcal H}(\hat\phi,\hat\pi,\nabla\hat\phi).
$$

再由一组完备基对 $e^{-\beta(\hat H-\mu\hat N)}$ 取 trace，即可得 partition function：

$$
\mathcal Z\equiv\mathrm{Tr}\,e^{-\beta\hat H}=\int\prod_{\vec x\in V}d\phi_0(\vec x)\,\langle\phi_0|e^{-\beta\hat H}|\phi_0\rangle ,
$$

与 transition amplitude $\langle\phi_f|e^{-i\hat H(t_f-t_i)}|\phi_i\rangle$ 形式很相似。

## 参考文献

1.  何联毅（Lianyi He）. Finite Temperature Field Theory（课程录像）. 清华大学; bilibili BV12b4y1t7Sg.
