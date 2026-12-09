---
title: "🤨有限温度量子场论笔记(8)｜有限温格林函数与线性响应理论"
date: 2022-05-09T21:13:53+08:00
draft: false
math: true
tags: ["Finite-Temperature Field Theory", "Quantum Field Theory", "Path Integral", "Handwritten Notes"]
categories: ["Physics Notes"]
---

本节内容是[量子多体note(1)｜线性响应与格林函数]({{< relref "/posts/Many-Body-Note-1.md" >}})在有限温量子场论中的延续，我们会将之前用的零温Operator Formalism下的格林函数和线性响应，结合我们之前的有限温量子场论，推广到有限温的情形。

<!--more-->

重点是，我们前几章的有限温量子场论计算的Thermal Propagator啊，spectral density啊，等等物理量，和格林函数究竟有甚么关系？

答：之前用Imaginary Formalism计算的Thermal Propagator其实就是Imaginary-time-ordered格林函数，将其解析延拓就可以得到Real-time Retarded Green Function，而Real-time Green Function才有具体的描述excitation传播的物理意义，同样的通过取虚部可以得到spectral density，其物理意义为可以用spectroscopy实验测量的态密度。

线性响应理论也可以推广到场论的领域中，主要依靠给系统耦合一个假想的、与感兴趣物理量耦合的外场，对有外场的系统的Path Integral得到的是generative functional，通过求functional derivative即可提出感兴趣的物理量从而计算其期望值，而求两次functional derivative就得到了correlator，这里由于path integral自带的time-order，所以会直接得到time-ordered Green Function。对于有自发性对称破缺（Spontaneous Symmetry Breaking, SSB）的系统，我们关心connected part，即去掉非零期望值的fluctuation部分的correlation，可以通过取对数去掉disconnected part，这与path integral formalism一致。

下面是正文：

**手写原稿 PDF：**[ftqft_08_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/ftqft_08/ftqft_08_handwritten.pdf)

**LaTeX 排版 PDF：**[ftqft_08_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/ftqft_08/ftqft_08_latex.pdf)

> 原文发表于知乎：<https://zhuanlan.zhihu.com/p/511775693>

---

## Chap 5. 格林函数与集体激发（Collective Excitation）

**前几章回顾.** 用虚时路径积分（imaginary-time path integral）计算了 $\phi^4$、QED、QCD 若干自由的、微扰的理论。 本章介绍**格林函数形式**（GF formalism）（canonical / path integral formalism），用于研究 collective excitations / 准粒子（QP）。

- 研究激发的传播（excitation propagation）$\to$ 需要**实时格林函数**（real-time GF）；

- 之前的虚时路径积分 $\to$ **热传播子**（thermal propagator）（GF）。

此二者由解析延拓相联系（Matsubara formalism / imaginary-time formalism）。

## 5.1　实时格林函数：玻色情形（Real-time GF: Bosonic Case）

回到算符形式（operator formalism），用 Heisenberg 绘景：

$$
\hat O(t,\vec x)\equiv e^{iHt}\,\hat O(0,\vec x)\,e^{-iHt}.
$$

对应地，类似地有（$\tau=it$）

$$
\hat O(\tau,\vec x)\equiv e^{H\tau}\,\hat O(0,\vec x)\,e^{-H\tau}.
$$

对于玻色算符 $\hat\phi_a$、$\hat\phi_b^\dagger$，定义 **Wightman 函数**（Wightman functions）：

> **【Wightman 函数】**
> 
> $$\begin{aligned} D^>_{ab}(t,\vec x;t',\vec x')&\equiv\langle\hat\phi_a(t,\vec x)\,\hat\phi_b^\dagger(t',\vec x')\rangle_\beta,\\ D^<_{ab}(t,\vec x;t',\vec x')&\equiv\langle\hat\phi_b^\dagger(t',\vec x')\,\hat\phi_a(t,\vec x)\rangle_\beta, \end{aligned} \qquad \langle\cdots\rangle_\beta=\frac1Z\operatorname{Tr}\big[e^{-\beta H}\cdots\big]=\operatorname{Tr}[\hat\rho\cdots].$$
>

两个 correlator 的联系——**Kubo–Martin–Schwinger 关系**（KMS relation）：

> **【KMS 关系】**
> 
> $$D^<_{ab}(t+i\beta,\vec x;t',\vec x')=D^>_{ab}(t,\vec x;t',\vec x').$$
>

*证明.*

$$
\begin{aligned}
\text{LHS}&=\langle\phi_b^\dagger(t',x')\,\phi_a(t+i\beta,x)\rangle_\beta
=\frac1Z\operatorname{Tr}\big[e^{-\beta H}\phi_b^\dagger(t',x')\,e^{-\beta H}e^{\beta H}\phi_a(t+i\beta,x)\big]\\
&=\frac1Z\operatorname{Tr}\big[\phi_b^\dagger(t',x')\,e^{-\beta H}\,\underbrace{e^{\beta H}\phi_a(t+i\beta,x)e^{-\beta H}}_{\phi_a(t,x)}\big]
=\frac1Z\operatorname{Tr}\big[e^{-\beta H}\phi_a(t,x)\,\phi_b^\dagger(t',x')\big]=\text{RHS}.
\end{aligned}
$$

$\square$

若有时间 / 空间平移对称性（temporal / translational symmetry），则可引入动量空间：

$$
\begin{cases}
D^>_{ab}(\omega,\vec k)\equiv\displaystyle\int_{-\infty}^{+\infty}\!dt\int_{-\infty}^{+\infty}\!d^3x\;e^{i(\omega t-\vec k\cdot\vec x)}\,D^>_{ab}(t,\vec x;0,\vec 0),\\[8pt]
D^<_{ab}(\omega,\vec k)\equiv\displaystyle\int_{-\infty}^{+\infty}\!dt\int_{-\infty}^{+\infty}\!d^3x\;e^{i(\omega t-\vec k\cdot\vec x)}\,D^<_{ab}(t,\vec x;0,\vec 0).
\end{cases}
$$

**动量空间的 KMS 关系.** （来自虚时方向的周期性）由 $D^<_{ab}(t+i\beta,\vec x;t',\vec x')=D^>_{ab}(t,\vec x;t',\vec x')$，

$$
e^{\omega\beta}\!\int\!dt\,d^3x\;e^{i[\omega(t+i\beta)-\vec k\cdot\vec x]}\,D^<_{ab}(t+i\beta,\vec x;0,\vec 0)=\int\!dt\,d^3x\;e^{i(\omega t-\vec k\cdot\vec x)}\,D^>_{ab}(t,\vec x;0,\vec 0),
$$

> **【动量空间 KMS 关系】**
> 
> $$e^{\beta\omega}\,D^<_{ab}(\omega,\vec k)=D^>_{ab}(\omega,\vec k).$$
>

## 谱密度（Spectral Density）

（与 Chap 3 定义的谱表示（spectral representation）相联系） 用本征态展开 Wightman 函数：

$$
\begin{aligned}
D^>_{ab}(\omega,\vec k)&=\frac1Z\int\!dt\,d^3x\;e^{i(\omega t-\vec k\cdot\vec x)}\operatorname{Tr}\big[e^{-\beta H}e^{itH}\phi_a(0,\vec x)e^{-itH}\phi_b^\dagger(0,\vec 0)\big]\\
&=\frac1Z\sum_{m,n}\int\!dt\,d^3x\;e^{i(\omega t-\vec k\cdot\vec x)}\operatorname{Tr}\big[\underbrace{e^{-\beta H}e^{itH}|m\rangle}_{\text{c-number}}\langle m|\phi_a(0,\vec x)\underbrace{e^{-itH}|n\rangle}_{\text{c-number}}\langle n|\phi_b^\dagger(0,\vec 0)\big]\\
&=\frac1Z\sum_{m,n}\int\!dt\,d^3x\;e^{i(\omega t-\vec k\cdot\vec x)}\,e^{-\beta E_m}e^{it(E_m-E_n)}\,\langle m|\hat\phi_a(0,\vec x)|n\rangle\langle n|\phi_b^\dagger(0,\vec 0)|m\rangle\\
&=\frac1Z\sum_{m,n}e^{-\beta E_m}\,2\pi\delta(\omega+E_m-E_n)\int\!d^3x\;e^{-i\vec k\cdot\vec x}\,\langle m|\phi_a(0,\vec x)|n\rangle\langle n|\phi_b^\dagger(0,\vec 0)|m\rangle .
\end{aligned}
$$

类似地，

$$
D^<_{ab}(\omega,\vec k)=\frac1Z\sum_{m,n}e^{-\beta E_n}\,2\pi\delta(\omega+E_m-E_n)\int\!d^3x\;e^{-i\vec k\cdot\vec x}\,\langle m|\hat\phi_a(0,\vec x)|n\rangle\langle n|\phi_b^\dagger(0,\vec 0)|m\rangle .
$$

由于 $\omega=E_n-E_m$，这两式还原 KMS 关系。

定义

$$
\rho_{ab}(t,\vec x;t',\vec x')\equiv\big\langle[\hat\phi_a(t,\vec x),\hat\phi_b^\dagger(t',\vec x')]\big\rangle_\beta,
$$

即**谱函数**（spectral function）。同样有动量空间表述

$$
\rho_{ab}(\omega,\vec k)\equiv\int\!dt\,d^3x\;e^{i(\omega t-\vec k\cdot\vec x)}\,\rho_{ab}(t,\vec x;0,\vec 0).
$$

由对易子的定义，$\rho_{ab}=D^>_{ab}-D^<_{ab}$，结合 KMS 关系：

$$
\rho_{ab}(\omega,\vec k)=(e^{\beta\omega}-1)\,D^<_{ab}(\omega,\vec k)=(1-e^{-\beta\omega})\,D^>_{ab}(\omega,\vec k)
$$

> **【Wightman 函数与谱函数】**
> 
> $$D^<_{ab}(\omega,\vec k)=n_B(\omega)\,\rho_{ab}(\omega,\vec k),\qquad D^>_{ab}(\omega,\vec k)=[1+n_B(\omega)]\,\rho_{ab}(\omega,\vec k).$$
>

还可定义**统计关联函数**（statistical correlator）

$$
\Delta_{ab}(t,\vec x;t',\vec x')\equiv\big\langle\{\phi_a(t,\vec x),\phi_b^\dagger(t',\vec x')\}\big\rangle_\beta ,
$$

有 $\Delta_{ab}=D^>_{ab}+D^<_{ab}=[1+2n_B(\omega)]\,\rho_{ab}$（动量空间）。 $\Delta_{ab}(\omega,\vec k)$ 为 $\omega$ 的偶函数，$\rho_{ab}$ 为奇函数：$[1+2n_B(-\omega)]=-[1+2n_B(\omega)]$。

**小结**：已定义

$$
D^>_{ab}=\langle\phi_a\phi_b^\dagger\rangle,\qquad D^<_{ab}=\langle\phi_b^\dagger\phi_a\rangle,\qquad
\rho_{ab}=\langle[\phi_a,\phi_b^\dagger]\rangle\ \text{（谱函数）},\qquad \Delta_{ab}=\langle\{\phi_a,\phi_b^\dagger\}\rangle .
$$

## 推迟 / 超前 / 编时关联函数（Retarded / Advanced / Time-ordered Correlator）

$$
\begin{aligned}
D^R_{ab}(t,\vec x;t',\vec x')&=i\big\langle\theta(t-t')\,[\hat\phi_a(t,\vec x),\hat\phi_b^\dagger(t',\vec x')]\big\rangle_\beta,\\
D^A_{ab}(t,\vec x;t',\vec x')&=-i\big\langle\theta(t'-t)\,[\hat\phi_a(t,\vec x),\hat\phi_b^\dagger(t',\vec x')]\big\rangle_\beta .
\end{aligned}
$$

**实时编时**（real-time ordered）：

$$
D_{ab}(t,\vec x;t',\vec x')=\theta(t-t')\,D^>_{ab}+\theta(t'-t)\,D^<_{ab}\equiv\langle T\hat\phi_a\hat\phi_b^\dagger\rangle ,
$$

与实时路径积分（real-time path integral）对应，因为路径积分自带时间编序（time-order）。

**虚时编时**（imaginary-time ordered）：

$$
D_{ab}(\tau,\vec x;\tau',\vec x')\equiv\langle T_\tau\hat\phi_a\hat\phi_b^\dagger\rangle ,
$$

与虚时路径积分的结果对应。取

$$
D_{ab}(\tau,\vec x;0,\vec 0)\equiv\langle\phi_a(\tau,\vec x)\,\phi_b^\dagger(0,\vec 0)\rangle_\beta,\qquad \tau\in(0,\beta),
$$

作 Fourier 变换：

$$
D_{ab}(\omega_n,\vec k)=\int_0^\beta\!d\tau\int\!d^3x\;e^{-i(\omega_n\tau+\vec k\cdot\vec x)}\,D_{ab}(\tau,\vec x;0,\vec 0).
$$

$D_{ab}(\tau,\vec x;0,\vec 0)$ 的 $\tau$-周期性：此时 $\tau-\beta<0$，

$$
\begin{aligned}
D_{ab}(\tau-\beta,\vec x;0,\vec 0)&=\frac1Z\operatorname{Tr}\big[e^{-\beta H}\phi_b^\dagger(0,\vec 0)\,\phi_a(\tau-\beta,\vec x)\big]
=\frac1Z\operatorname{Tr}\big[e^{-\beta H}\phi_b^\dagger(0,\vec 0)\,e^{-\beta H}\phi_a(\tau,\vec x)e^{\beta H}\big]\\
&=\frac1Z\operatorname{Tr}\big[e^{-\beta H}\phi_a(\tau,\vec x)\,\phi_b^\dagger(0,\vec 0)\big]=D_{ab}(\tau,\vec x;0,\vec 0).
\end{aligned}
$$

从而 $\tau$ 积分范围为 $(0,\beta)$，且 $\omega_n=2\pi nT$ 为**玻色 Matsubara 频率**（bosonic Matsubara frequency）。逆 Fourier 变换为

$$
D_{ab}(\tau,\vec x;0,\vec 0)=\frac1\beta\sum_n\int\!\frac{d^3k}{(2\pi)^3}\;e^{i(\omega_n\tau+\vec k\cdot\vec x)}\,D_{ab}(\omega_n,\vec k).
$$

**小结**：又引入了 4 种 correlator

$$
\begin{aligned}
D^R_{ab}&=i\theta(t-t')\langle[\phi_a,\phi_b^\dagger]\rangle, &\qquad D_{ab}&=\langle T\phi_a\phi_b^\dagger\rangle,\\
D^A_{ab}&=-i\theta(t'-t)\langle[\phi_a,\phi_b^\dagger]\rangle, &\qquad D_{ab}&=\langle T_\tau\phi_a\phi_b^\dagger\rangle .
\end{aligned}
$$

下面引入各 correlator 之间的关系。

利用

$$
\theta(t)=i\int_{-\infty}^{+\infty}\frac{d\omega}{2\pi}\,\frac{e^{-i\omega t}}{\omega+i\epsilon},\qquad\epsilon=0^+,
$$

从而可表示 $\theta(t)$ 的 FT。因为 $D^{R/A}_{ab}$ 和 $\rho_{ab}$ 中都有对易子，

> **【推迟 / 超前关联函数的谱表示】**
> 
> $$D^R_{ab}(\omega,\vec k)=\int_{-\infty}^{+\infty}\frac{d\omega'}{2\pi}\,\frac{\rho_{ab}(\omega',\vec k)}{\omega'-\omega-i\epsilon},\qquad D^A_{ab}(\omega,\vec k)=\int_{-\infty}^{+\infty}\frac{d\omega'}{2\pi}\,\frac{\rho_{ab}(\omega',\vec k)}{\omega'-\omega+i\epsilon}.$$
>

分母分别为 $\omega'-(\omega+i\epsilon)$ 与 $\omega'-(\omega-i\epsilon)$：可认为 $D^R_{ab}$ 定义在 $\omega$ 上半平面，$D^A_{ab}$ 定义在 $\omega$ 下半平面。

利用 $\dfrac{1}{x\pm i\epsilon}=\mathcal P\dfrac1x\mp i\pi\delta(x)$，以及 $\rho_{ab}$ 为实数（？），可拆分上式的实部、虚部。从而

$$
\operatorname{Im}D^R_{ab}(\omega,\vec k)=\tfrac12\rho_{ab}(\omega,\vec k),\qquad
\operatorname{Im}D^A_{ab}(\omega,\vec k)=-\tfrac12\rho_{ab}(\omega,\vec k),
$$

且 $D^{R}_{ab}$、$D^{A}_{ab}$ 实部相同。又有

$$
\rho_{ab}(\omega,\vec k)=-i\big[D^R_{ab}-D^A_{ab}\big].
$$

**实时编时关联函数**（real-time-ordered correlator，Feynman correlator $\langle\phi_a\phi_b^\dagger\rangle$）：

$$
\begin{aligned}
D_{ab}(\omega,\vec k)&=\int\!dt\,d^3x\;e^{i(\omega t-\vec k\cdot\vec x)}\big[\theta(t)D^>_{ab}(t,\vec x;0,\vec 0)+\theta(-t)D^<_{ab}(t,\vec x;0,\vec 0)\big]\\
&=\int\!dt\,d^3x\;e^{i(\omega t-\vec k\cdot\vec x)}
\times\Big\{\int\!\frac{d\omega'}{2\pi}\int\!\frac{d^3k'}{(2\pi)^3}\,e^{-i(\omega't-\vec k'\cdot\vec x)}\big[\theta(t)D^>_{ab}(\omega',\vec k')+\theta(-t)D^<_{ab}(\omega',\vec k')\big]\Big\}\\
&=\int\!dt\,d^3x\;e^{i(\omega t-\vec k\cdot\vec x)}\Big\{\int\!\frac{d\omega'}{2\pi}\int\!\frac{d^3k'}{(2\pi)^3}\,e^{-i(\omega't-\vec k'\cdot\vec x)}\big[\theta(t)e^{\beta\omega'}+\theta(-t)\big]n_B(\omega')\rho_{ab}(\omega',\vec k')\Big\}\\
&=\int\!\frac{d\omega'}{2\pi}\int\!\frac{d^3k'}{(2\pi)^3}\int\!d^3x\,\Big\{\int\!dt\;e^{i(\omega-\omega')t}\big[\theta(t)e^{\beta\omega'}+\theta(-t)\big]\Big\}e^{i(\vec k-\vec k')\cdot\vec x}\,n_B(\omega')\rho_{ab}(\omega',\vec k').
\end{aligned}
$$

由 $\theta(t)=i\int\frac{d\omega}{2\pi}\frac{e^{-i\omega t}}{\omega+i\epsilon}$：

$$
\begin{aligned}
\int\!dt\;e^{i\omega t}\theta(t)&=i\int\!dt\int\!\frac{d\omega'}{2\pi}\,\frac{e^{i(\omega-\omega')t}}{\omega'+i\epsilon}=i\int\!d\omega'\,\frac{\delta(\omega-\omega')}{\omega'+i\epsilon}=\frac{i}{\omega+i\epsilon},\\
\int\!dt\;e^{i\omega t}\theta(-t)&=i\int\!dt\int\!\frac{d\omega'}{2\pi}\,\frac{e^{i(\omega+\omega')t}}{\omega'+i\epsilon}=i\int\!d\omega'\,\frac{\delta(\omega+\omega')}{\omega'+i\epsilon}=\frac{i}{-\omega+i\epsilon}=-\frac{i}{\omega-i\epsilon}.
\end{aligned}
$$

于是（$\int d^3x\,e^{i(\vec k-\vec k')\cdot\vec x}=(2\pi)^3\delta^3(\vec k-\vec k')$）

$$
\begin{aligned}
D_{ab}(\omega,\vec k)&=\int\!\frac{d\omega'}{2\pi}\int\!\frac{d^3k'}{(2\pi)^3}\int\!d^3x\,\Big\{\frac{i\,e^{\beta\omega'}}{\omega-\omega'+i\epsilon}-\frac{i}{\omega-\omega'-i\epsilon}\Big\}e^{i(\vec k-\vec k')\cdot\vec x}\,n_B(\omega')\rho_{ab}(\omega',\vec k')\\
&=i\int\!\frac{d\omega'}{2\pi}\Big\{\frac{e^{\beta\omega'}}{\omega-\omega'+i\epsilon}-\frac{1}{\omega-\omega'-i\epsilon}\Big\}n_B(\omega')\rho_{ab}(\omega',\vec k)\\
&=i\int\!\frac{d\omega'}{2\pi}\Big\{\frac{\rho_{ab}(\omega',\vec k)}{\omega-\omega'+i\epsilon}+\underbrace{\Big(\frac{1}{\omega-\omega'+i\epsilon}-\frac{1}{\omega-\omega'-i\epsilon}\Big)}_{=-2\pi i\,\delta(\omega-\omega')}n_B(\omega')\rho_{ab}(\omega',\vec k)\Big\}\\
&=i\int\!\frac{d\omega'}{2\pi}\,\frac{\rho_{ab}(\omega',\vec k)}{\omega-\omega'+i\epsilon}+n_B(\omega)\rho_{ab}(\omega,\vec k)\\
&=-i\underbrace{\int\!\frac{d\omega'}{2\pi}\,\frac{\rho_{ab}(\omega',\vec k)}{\omega'-\omega-i\epsilon}}_{D^R_{ab}(\omega,\vec k)}+n_B(\omega)\rho_{ab}(\omega,\vec k)\\
\text{或}\ &=-i\underbrace{\int\!\frac{d\omega'}{2\pi}\,\frac{\rho_{ab}(\omega',\vec k)}{\omega'-\omega+i\epsilon}}_{D^A_{ab}(\omega,\vec k)}+[1+n_B(\omega)]\rho_{ab}(\omega,\vec k).
\end{aligned}
$$

（第三步用了 $e^{\beta\omega'}n_B(\omega')=1+n_B(\omega')$ 与 $\frac{1}{x\pm i\epsilon}=\mathcal P\frac1x\mp i\pi\delta(x)$。）$T=0$ 时即为 Feynman correlator。

> **【编时关联函数与推迟 / 超前关联函数】**
> 
> $$D_{ab}(\omega,\vec k)=-i\,D^R_{ab}(\omega,\vec k)+D^<_{ab}(\omega,\vec k)=-i\,D^A_{ab}(\omega,\vec k)+D^>_{ab}(\omega,\vec k).$$
>

**虚时编时关联函数**（imaginary-time-ordered correlator）：

$$
\begin{aligned}
D_{ab}(\tau,\vec x;0,\vec 0)&\equiv\langle\hat\phi_a(\tau,\vec x)\,\hat\phi_b^\dagger(0,\vec 0)\rangle_\beta
=\frac1Z\sum_m e^{-\beta E_m}\langle m|\hat\phi_a(\tau,\vec x)\hat\phi_b^\dagger(0,\vec 0)|m\rangle\\
&=\frac1Z\sum_{m,n}e^{-\beta E_m}\langle m|e^{\hat H\tau}\hat\phi_a(0,\vec x)e^{-\hat H\tau}|n\rangle\langle n|\hat\phi_b^\dagger(0,\vec 0)|m\rangle\\
&=\frac1Z\sum_{m,n}e^{-\beta E_m}e^{\tau(E_m-E_n)}\langle m|\hat\phi_a(0,\vec x)|n\rangle\langle n|\hat\phi_b^\dagger(0,\vec 0)|m\rangle .
\end{aligned}
$$

作 FT：

$$
\begin{aligned}
D_{ab}(\omega_n,\vec k)&\equiv\int_0^\beta\!d\tau\int\!d^3x\;e^{-i(\omega_n\tau+\vec k\cdot\vec x)}D_{ab}(\tau,\vec x;0,\vec 0)\\
&=\frac1Z\sum_{m,n}\Big\{\int_0^\beta\!d\tau\;e^{(-i\omega_n+E_m-E_n)\tau}e^{-\beta E_m}\Big\}
\times\int\!d^3x\,\langle m|\hat\phi_a(0,\vec x)|n\rangle\langle n|\hat\phi_b^\dagger(0,\vec 0)|m\rangle e^{-i\vec k\cdot\vec x}\\
&=\frac1Z\sum_{m,n}\frac{e^{-\beta E_m}-e^{-\beta E_n}}{E_n-E_m+i\omega_n}\int\!d^3x\,\langle m|\hat\phi_a(0,\vec x)|n\rangle\langle n|\hat\phi_b^\dagger(0,\vec 0)|m\rangle e^{-i\vec k\cdot\vec x}.
\end{aligned}
$$

由之前得到的

$$
\begin{aligned}
D^>_{ab}(\omega,\vec k)&=\frac1Z\sum_{m,n}e^{-\beta E_m}\,2\pi\delta(\omega+E_m-E_n)\int\!d^3x\,\langle m|\phi_a(0,\vec x)|n\rangle\langle n|\phi_b^\dagger(0,\vec 0)|m\rangle e^{-i\vec k\cdot\vec x},\\
D^<_{ab}(\omega,\vec k)&=\frac1Z\sum_{m,n}e^{-\beta E_n}\,2\pi\delta(\omega+E_m-E_n)\int\!d^3x\,\langle m|\phi_a(0,\vec x)|n\rangle\langle n|\phi_b^\dagger(0,\vec 0)|m\rangle e^{-i\vec k\cdot\vec x},\\
\rho_{ab}(\omega,\vec k)&=(e^{\beta\omega}-1)D^<_{ab}(\omega,\vec k)\\
&=\frac1Z\sum_{m,n}\big(e^{-\beta E_m}-e^{-\beta E_n}\big)2\pi\delta(\omega+E_m-E_n)\int\!d^3x\,\langle m|\phi_a(0,\vec x)|n\rangle\langle n|\phi_b^\dagger(0,\vec 0)|m\rangle e^{-i\vec k\cdot\vec x},
\end{aligned}
$$

与上面 $D_{ab}(\omega_n,\vec k)$ 的表达式对比（$\omega'=E_n-E_m$），

$$
D_{ab}(\omega_n,\vec k)=\int\!\frac{d\omega'}{2\pi}\,\frac{\rho_{ab}(\omega',\vec k)}{\omega'+i\omega_n}.
$$

再对比 $D^R_{ab}(\omega,\vec k)=\int\frac{d\omega'}{2\pi}\frac{\rho_{ab}(\omega',\vec k)}{\omega'-\omega-i\epsilon}$，$D^A_{ab}(\omega,\vec k)=\int\frac{d\omega'}{2\pi}\frac{\rho_{ab}(\omega',\vec k)}{\omega'-\omega+i\epsilon}$， 得 $D_{ab}(\omega_n,\vec k)$（**热关联函数**（thermal correlator））可解析延拓到 $D^{R/A}_{ab}$：

> **【解析延拓】**
> 
> $$\begin{aligned} D^R_{ab}(\omega,\vec k)&=D_{ab}(\omega_n\to i\omega-\epsilon,\vec k)\quad\Longleftrightarrow\quad k_0=-i\omega_n\to\omega+i\epsilon\qquad\text{（retarded）},\\ D^A_{ab}(\omega,\vec k)&=D_{ab}(\omega_n\to i\omega+\epsilon,\vec k)\quad\Longleftrightarrow\quad k_0=-i\omega_n\to\omega-i\epsilon\qquad\text{（advanced）}. \end{aligned}$$
>

![图 1](/posts/finite-temperature-qft-note-8/fig_1.png)

谱函数由两者的不连续性给出：

$$
\rho_{ab}(\omega,\vec k)=\frac1i\big[D_{ab}(\omega_n\to i\omega-\epsilon,\vec k)-D_{ab}(\omega_n\to i\omega+\epsilon,\vec k)\big]
\equiv\frac1i\operatorname{Disc}D_{ab}(\omega_n\to i\omega,\vec k).
$$

**小结**：

$$
\text{虚时编时 GF}\ \xrightarrow{\ \text{解析延拓}\ }\ \text{实时推迟 / 超前 GF}.
$$

可先算 $D_{ab}$，再延拓得到 $D^{R/A}_{ab}$，进一步得到系统元激发色散 / 寿命等信息。 但虚时编时 GF 与实时编时 GF（Feynman GF）**不直接对应**。

**热关联函数的混合表示**（mixed representation）：

$$
\begin{cases}
D_{ab}(\omega_n,\vec k)=\displaystyle\int_0^\beta\!d\tau\;e^{-i\omega_n\tau}\,\bar D_{ab}(\tau,\vec k),\\[6pt]
\bar D_{ab}(\tau,\vec k)\equiv\displaystyle\frac1\beta\sum_n e^{i\omega_n\tau}\,D_{ab}(\omega_n,\vec k),
\end{cases}
\qquad D_{ab}(\omega_n,\vec k)=\int\!\frac{d\omega'}{2\pi}\,\frac{\rho_{ab}(\omega',\vec k)}{\omega'+i\omega_n}.
$$

令 $\omega_n=0$：

$$
\underbrace{\int_0^\beta\!d\tau\;\bar D_{ab}(\tau,\vec k)}_{\text{Euclidean correlator}}=\underbrace{\int_{-\infty}^{+\infty}\frac{d\omega}{2\pi}\,\frac{\rho_{ab}(\omega,\vec k)}{\omega}}_{\text{Minkowski correlator}}.
$$

可用虚时路径积分求热传播子（自由玻色场）：

$$
D(\tau,\vec x;\tau',\vec x')=\frac1Z\int\!\mathcal D\phi\;\big[\phi(\tau,\vec x)\phi(\tau',\vec x')\big]\,e^{\int d\tau\int d^3x\,\mathcal L[\phi]}
=\langle T_\tau\hat\phi(\tau,\vec x)\hat\phi(\tau',\vec x')\rangle_\beta .
$$

对于自由玻色场有 $D_0(\omega_n,\vec k)=\dfrac{1}{\omega_n^2+E_k^2}$，由 Matsubara formalism

> **【自由玻色场的推迟 / 超前传播子】**
> 
> $$D^R_0(\omega,\vec k)=\frac{1}{(i\omega-\epsilon)^2+E_k^2}=-\frac{1}{(\omega+i\epsilon)^2-E_k^2},$$
> 
> $$D^A_0(\omega,\vec k)=\frac{1}{(i\omega+\epsilon)^2+E_k^2}=-\frac{1}{(\omega-i\epsilon)^2-E_k^2}.$$
>

从而可得谱密度

$$
\rho_0(\omega,\vec k)=2\operatorname{Im}D^R_0(\omega,\vec k)=-2\operatorname{Im}D^A_0(\omega,\vec k)
=-i\big[D^R_0(\omega,\vec k)-D^A_0(\omega,\vec k)\big]
$$

$$
=\frac{\pi}{E_k}\big[\delta(\omega-E_k)-\delta(\omega+E_k)\big].
$$

**Feynman 关联函数**：

$$
D_0(\omega,\vec k)=-i\,D^R_0(\omega,\vec k)+D^<_0(\omega,\vec k)=-i\,D^R_0(\omega,\vec k)+n_B(\omega)\rho_0(\omega,\vec k),
$$

其中 $D^R_0(\omega,\vec k)=-\mathcal P\Big[\dfrac{1}{\omega^2-E_k^2}\Big]+\dfrac i2\rho_0(\omega,\vec k)$。于是

$$
\begin{aligned}
D_0(\omega,\vec k)&=\mathcal P\Big[\frac{i}{\omega^2-E_k^2}\Big]+\tfrac12\big(1+2n_B(\omega)\big)\rho_0(\omega,\vec k)\\
&=\mathcal P\Big[\frac{i}{\omega^2-E_k^2}\Big]+\frac{\pi}{2E_k}[1+2n_B(\omega)]\times[\delta(\omega-E_k)-\delta(\omega+E_k)]\\
&=\mathcal P\Big[\frac{i}{\omega^2-E_k^2}\Big]+\frac{\pi}{2E_k}[1+2n_B(|\omega|)]\times[\delta(\omega-E_k)+\delta(\omega+E_k)]\\
&=\mathcal P\Big[\frac{i}{\omega^2-E_k^2}\Big]+\pi\delta(\omega^2-E_k^2)\,\big[1+2n_B(|\omega|)\big]\\
&=\frac{i}{\omega^2-E_k^2+i\epsilon}+2\pi n_B(|\omega|)\,\delta(\omega^2-E_k^2).
\end{aligned}
$$

（最后一步：$\mathcal P\frac{i}{x}+\pi\delta(x)=\frac{i}{x+i\epsilon}$，$[1+2n_B]$ 中的 $1$ 并入前项，$2n_B$ 部分给出 $2\pi n_B\delta$。） 令 $k_0=\omega$，$K^\mu=(k_0,\vec k)$，则

> **【自由玻色场的实时编时传播子】**
> 
> $$D_0(K)=\underbrace{\frac{i}{K^2-m^2+i\epsilon}}_{\text{Feynman propagator}}+2\pi n_B(|k_0|)\,\delta(K^2-m^2).$$
>

$T=0$ 时仅有第一项（Feynman propagator）。由此也看到：$D_0$（虚时编时）的解析延拓并非 $D_0$（实时编时）。

## 引入相互作用（interaction）

此时可考虑 1PI 自能（self-energy）修正；$\Pi(\omega_n,\vec k)$ 可用微扰 / 非微扰方法求解。 完整的热传播子（full thermal propagator）：

$$
D^{-1}(\omega_n,\vec k)=D_0^{-1}(\omega_n,\vec k)+\Pi(\omega_n,\vec k),\qquad D(\omega_n,\vec k)=\frac{1}{\omega_n^2+E_k^2+\Pi(\omega_n,\vec k)}.
$$

解析延拓：$-i\omega_n\to\omega+i\epsilon$（retarded），$-i\omega_n\to\omega-i\epsilon$（advanced）。

$$
D^R(\omega,\vec k)=-\frac{1}{(\omega+i\epsilon)^2-E_k^2-\Pi^R(\omega,\vec k)},\qquad\text{此时 }\omega\text{ 为实时频率},
$$

$$
\Pi^R(\omega,\vec k)=\Pi(-i\omega_n\to\omega+i\epsilon,\vec k)=\operatorname{Re}\Pi^R(\omega,\vec k)+i\operatorname{Im}\Pi^R(\omega,\vec k).
$$

由于有相互作用时 $\operatorname{Im}\Pi^R$ 一般有限大，从而 $\omega+i\epsilon$ 中的 $i\epsilon$ 可忽略：

$$
D^R(\omega,\vec k)=-\frac{1}{\omega^2-E_k^2-\operatorname{Re}\Pi^R(\omega,\vec k)-i\operatorname{Im}\Pi^R(\omega,\vec k)}.
$$

之后说明：$D^R$ 的极点给出集体激发传播（collective excitation propagation）的性质。 由于 $D^R$ 在 $\omega$ 上半平面（$\operatorname{Im}\omega>0$）解析，极点应出现在下半平面（$\operatorname{Im}\omega\le0$）。假设

$$
\omega_{\text{pole}}=\omega(\vec k)-i\gamma(\vec k),\qquad\gamma>0\ \Rightarrow\ \text{共振（resonance）},
$$

$\omega(\vec k)$ 为色散关系，$\gamma(\vec k)$ 为**阻尼率**（damping rate）（不会有指数爆炸的项）。

考虑 $\operatorname{Im}\Pi^R(\omega,\vec k)$ 小且 $\gamma(\vec k)$ 小的情形，则极点的条件为分母 $=0$，其中 $[\omega(\vec k)-i\gamma(\vec k)]^2-E_k^2$ 展开后：

$$
\begin{aligned}
\text{Re}:&\quad \omega^2(\vec k)-E_k^2-\operatorname{Re}\Pi^R(\omega(\vec k),\vec k)=0,\\
\text{Im}:&\quad -2\omega(\vec k)\gamma(\vec k)-\operatorname{Im}\Pi^R\big(\omega(\vec k)-i\gamma(\vec k),\vec k\big)=0 .
\end{aligned}
$$

自由理论 $\Pi=0$ $\Rightarrow$ $\omega(\vec k)=E_k$。在实部 $\to0$ 附近（vicinity）的行为：

$$
\omega^2-E_k^2-\operatorname{Re}\Pi^R(\omega,\vec k)\simeq Z^{-1}(\vec k)\,[\omega-\omega(\vec k)],
$$

$Z(\vec k)$ 称为激发的**留数 / 权重**（residue / weight of the excitation）。

> **【阻尼率与权重】**
> 
> $$\gamma(\vec k)=-Z(\vec k)\operatorname{Im}\Pi^R(\omega(\vec k),\vec k),$$
> 
> $$\begin{aligned}Z^{-1}(\vec k)&=\frac{\partial}{\partial\omega}\big[\omega^2-E_k^2-\operatorname{Re}\Pi^R(\omega,\vec k)\big]\Big|_{\omega=\omega(\vec k)}\\ &=2\omega(\vec k)-\operatorname{Re}\frac{\partial\Pi^R(\omega,\vec k)}{\partial\omega}\Big|_{\omega=\omega(\vec k)} .\end{aligned}$$
>

*证明.* 由虚部方程，把 $\Pi^R$ 在 $\omega(\vec k)$ 处展开到 $\gamma$ 的一阶：

$$
\begin{aligned}
&-2\omega(\vec k)\gamma(\vec k)-\operatorname{Im}\Big[\Pi^R(\omega(\vec k),\vec k)+\frac{\partial\Pi^R(\omega,\vec k)}{\partial\omega}\Big|_{\omega(\vec k)}(-i\gamma(\vec k))\Big]\\
&=-2\omega(\vec k)\gamma(\vec k)-\operatorname{Im}\big[\Pi^R(\omega(\vec k),\vec k)\big]+\operatorname{Re}\frac{\partial\Pi^R}{\partial\omega}\Big|_{\omega(\vec k)}\gamma(\vec k)=0,\\
&-\operatorname{Im}\big[\Pi^R(\omega(\vec k),\vec k)\big]=\Big[2\omega(\vec k)-\operatorname{Re}\frac{\partial\Pi^R}{\partial\omega}\Big|_{\omega(\vec k)}\Big]\gamma(\vec k)=Z^{-1}(\vec k)\,\gamma(\vec k)\\
&\Rightarrow\quad\gamma(\vec k)=-Z(\vec k)\operatorname{Im}\big[\Pi^R(\omega(\vec k),\vec k)\big].
\end{aligned}
$$

$\square$

从而 $D^R(\omega,\vec k)$ 在极点附近的行为为

> **【极点附近的推迟传播子】**
> 
> $$D^R(\omega,\vec k)=-\frac{Z(\vec k)}{\omega-\omega(\vec k)+i\gamma(\vec k)},$$
>
> 给出 $\omega(\vec k)$ 及其占比 $Z(\vec k)$。
>

若有多个激发模式（一个 $\vec k$ 对应多个 $\omega_i(\vec k)$）：

$$
D^R(\omega,\vec k)\simeq-\sum_i\frac{Z_i(\vec k)}{\omega-\omega_i(\vec k)+i\gamma_i(\vec k)}+\text{regular terms（连续谱）}.
$$

## 尝试建立有限温度场论的实时形式（real-time formalism）

**回顾**：FTFT 的虚时形式给出

$$
D_0(k_0,\vec k)=\underbrace{\frac{i}{K^2-m^2+i\epsilon}}_{\substack{T=0\ \text{Feynman}\\ \text{（真空部分）}}}+\underbrace{2\pi n_B(|k_0|)\,\delta(K^2-m^2)}_{\text{有限温部分}} .
$$

<strong>Q：能否从 0 K 实时理论 $\Rightarrow$ 有限温度？</strong>作替换

$$
D_0(\omega_n,\vec k)\to D_0(k_0,\vec k),\qquad \beta\delta_{n,n'}\to2\pi\delta(k_0-k_0'),
$$

$$
T\sum_n\int\!\frac{d^3k}{(2\pi)^3}\to\int_{-\infty}^{+\infty}\frac{dk_0}{2\pi}\int\!\frac{d^3k}{(2\pi)^3}\equiv\int\!\frac{d^4K}{(2\pi)^4}.
$$

$\phi^4$ 理论 $O(\lambda)$ 自能：

$$
\Pi=12\lambda\int\!\frac{d^4K}{(2\pi)^4}\Big[\frac{i}{K^2-m^2+i\epsilon}+2\pi n_B(|k_0|)\,\delta(K^2-m^2)\Big].
$$

考查 $\lambda\phi^3$ 理论的单圈自能：

![图 2](/posts/finite-temperature-qft-note-8/fig_2.png)

$$
\Pi(Q=0)\propto\lambda^2T\sum_n\int\!\frac{d^3k}{(2\pi)^3}\Big(\frac{1}{\omega_n^2+E_k^2}\Big)^2,
$$

有对数型 UV 发散 $\Rightarrow$ 可被重整化。我们的“实时形式”做法（作了个替换）：

$$
\Pi(0)\propto\lambda^2T\int\!\frac{d^4K}{(2\pi)^4}\Big[\frac{1}{K^2-m^2+i\epsilon}+2\pi n_B(|k_0|)\,\delta(K^2-m^2)\Big]^2,
$$

<strong>有限温部分出现 $\delta^2$，ill-defined。</strong>实际的实时形式更加复杂： (1) time-path-ordered approach；(2) operator-based approach。

## 5.2　费米情形（Fermionic Case）

作一些符号的改变。此处引入守恒荷（conserved charge），则之前的 $\hat H\to\hat K=\hat H-\mu\hat N$（变为巨正则系综了）。

$$
\begin{aligned}
S^>_{ab}(t,\vec x;t',\vec x')&\equiv\langle\hat\psi_a(t,\vec x)\,\hat{\bar\psi}_b(t',\vec x')\rangle_\beta,\\
S^<_{ab}(t,\vec x;t',\vec x')&\equiv-\langle\hat{\bar\psi}_b(t',\vec x')\,\hat\psi_a(t,\vec x)\rangle_\beta,
\end{aligned}
$$

由于作了对易，引入负号。

> **【费米 KMS 关系】**
> 
> $$S^<_{ab}(t+i\beta,\vec x;t',\vec x')=-S^>_{ab}(t,\vec x;t',\vec x')$$
>
> 负号来自定义中的负号 $\Rightarrow$ 虚时方向的反周期边界条件（anti-PBC）。
>

对应地也可定义（对易子 $[\ ]$ 与反对易子 $\{\ \}$ 互换）：

$$
\begin{aligned}
\rho_{ab}(t,\vec x;t',\vec x')&\equiv\big\langle\{\hat\psi_a(t,\vec x),\hat{\bar\psi}_b(t',\vec x')\}\big\rangle_\beta,\\
\Delta_{ab}(t,\vec x;t',\vec x')&\equiv\big\langle[\hat\psi_a(t,\vec x),\hat{\bar\psi}_b(t',\vec x')]\big\rangle_\beta,\\
S^R_{ab}(t,\vec x;t',\vec x')&\equiv i\big\langle\theta(t-t')\{\hat\psi_a(t,\vec x),\hat{\bar\psi}_b(t',\vec x')\}\big\rangle_\beta,\\
S^A_{ab}(t,\vec x;t',\vec x')&\equiv-i\big\langle\theta(t'-t)\{\hat\psi_a(t,\vec x),\hat{\bar\psi}_b(t',\vec x')\}\big\rangle_\beta .
\end{aligned}
$$

实时编时（real-time ordered）：

$$
S_{ab}(t,\vec x;t',\vec x')=\theta(t-t')\,S^>_{ab}+\theta(t'-t)\,S^<_{ab}\equiv\langle T\hat\psi_a(t,\vec x)\hat{\bar\psi}_b(t',\vec x')\rangle_\beta \quad\text{（}S^<_{ab}\text{ 中有负号）},
$$

虚时编时（imaginary-time ordered）：

$$
\mathcal S_{ab}(\tau,\vec x;\tau',\vec x')\equiv\langle T_\tau\hat\psi_a(\tau,\vec x)\hat{\bar\psi}_b(\tau',\vec x')\rangle_\beta=S_{ab}(t\to\tau).
$$

以上 correlator 均可作 FT，从而换到动量空间，例如

$$
\mathcal S_{ab}(\tau,\vec x;0,\vec 0)=\frac1\beta\sum_n\int\!\frac{d^3k}{(2\pi)^3}\;e^{i(\omega_n\tau+\vec k\cdot\vec x)}\,\mathcal S_{ab}(\omega_n,\vec k).
$$

## 各费米关联函数之间的关系

由 KMS 关系，$S^>_{ab}(\omega,\vec k)=-e^{\beta\omega}S^<_{ab}(\omega,\vec k)$，故

$$
\rho_{ab}(\omega,\vec k)=S^>_{ab}(\omega,\vec k)-S^<_{ab}(\omega,\vec k)=-(e^{\beta\omega}+1)\,S^<_{ab}(\omega,\vec k),
$$

> **【费米 Wightman 函数与谱函数】**
> 
> $$S^>_{ab}(\omega,\vec k)=[1-n_F(\omega)]\,\rho_{ab}(\omega,\vec k),\qquad S^<_{ab}(\omega,\vec k)=-n_F(\omega)\,\rho_{ab}(\omega,\vec k).$$
>

上框中两式按 $\rho=-(e^{\beta\omega}+1)S^<$ 推出。

利用 $\theta(t)=i\int_{-\infty}^{+\infty}\frac{d\omega}{2\pi}\frac{e^{-i\omega t}}{\omega+i0^+}$ $\Rightarrow$

$$
S^R_{ab}(\omega,\vec k)=\int_{-\infty}^{+\infty}\frac{d\omega'}{2\pi}\,\frac{\rho_{ab}(\omega',\vec k)}{\omega'-(\omega+i\epsilon)},\qquad
S^A_{ab}(\omega,\vec k)=\int_{-\infty}^{+\infty}\frac{d\omega'}{2\pi}\,\frac{\rho_{ab}(\omega',\vec k)}{\omega'-(\omega-i\epsilon)},
$$

> **【费米编时关联函数】**
> 
> $$\begin{aligned} S_{ab}(\omega,\vec k)&=-i\int_{-\infty}^{+\infty}\frac{d\omega'}{2\pi}\,\frac{\rho_{ab}(\omega',\vec k)}{\omega'-\omega-i\epsilon}-n_F(\omega)\rho_{ab}(\omega,\vec k)=-iS^R_{ab}(\omega,\vec k)+S^<_{ab}(\omega,\vec k)\\ &=-i\int_{-\infty}^{+\infty}\frac{d\omega'}{2\pi}\,\frac{\rho_{ab}(\omega',\vec k)}{\omega'-\omega+i\epsilon}+[1-n_F(\omega)]\rho_{ab}(\omega,\vec k)=-iS^A_{ab}(\omega,\vec k)+S^>_{ab}(\omega,\vec k). \end{aligned}$$
>

再利用 $\frac{1}{\omega\pm i\epsilon}=\mathcal P\frac1\omega\mp i\pi\delta(\omega)$ 以及 $\rho_{ab}\in\mathbb R$：

$$
\rho_{ab}(\omega,\vec k)=2\operatorname{Im}S^R_{ab}(\omega,\vec k)=-2\operatorname{Im}S^A_{ab}(\omega,\vec k)=-i\big[S^R_{ab}(\omega,\vec k)-S^A_{ab}(\omega,\vec k)\big].
$$

热传播子（thermal propagator）：

$$
\mathcal S_{ab}(\omega_n,\vec k)=\int_{-\infty}^{+\infty}\frac{d\omega'}{2\pi}\,\frac{\rho_{ab}(\omega',\vec k)}{\omega'+i\omega_n},
$$

从而也有解析延拓关系：

> **【费米情形的解析延拓】**
> 
> $$S^R_{ab}(\omega,\vec k)=\mathcal S_{ab}(-i\omega_n\to\omega+i\epsilon,\vec k),\qquad S^A_{ab}(\omega,\vec k)=\mathcal S_{ab}(-i\omega_n\to\omega-i\epsilon,\vec k).$$
>

## 非相对论费米气体（Non-relativistic Fermi gas）

用虚时路径积分计算热传播子：

$$
\mathcal S(\tau,\vec x;\tau',\vec x')=\frac1Z\int\!\mathcal D\psi\,\big[\psi(\tau,\vec x)\bar\psi(\tau',\vec x')\big]e^{S[\psi,\bar\psi]}
=\langle T_\tau\hat\psi(\tau,\vec x)\hat{\bar\psi}(\tau',\vec x')\rangle_\beta .
$$

自由费米子已求过：

$$
\mathcal S_0(\omega_n,\vec k)=\frac{1}{i\omega_n+\epsilon_k-\mu}=-\frac{1}{-i\omega_n-\xi_k},\qquad \xi_k=\epsilon_k-\mu,\quad\epsilon_k=\frac{k^2}{2m}.
$$

解析延拓：

$$
S^R_0(\omega,\vec k)=-\frac{1}{\omega+i\epsilon-\xi_k},\qquad S^A_0(\omega,\vec k)=-\frac{1}{\omega-i\epsilon-\xi_k}
$$

$\Rightarrow$ 谱密度 $\rho_0(\omega,\vec k)=2\operatorname{Im}S^R_0(\omega,\vec k)=2\pi\delta(\omega-\xi_k)$，编时 GF

$$
S_0(\omega,\vec k)=-iS^R_0(\omega,\vec k)-n_F(\omega)\rho_0(\omega,\vec k)
=\frac{i}{\omega+i\epsilon-\xi_k}-2\pi n_F(\omega)\delta(\omega-\xi_k)
$$

$$
=i\Big[\frac{1-n_F(\xi_k)}{\omega+i\epsilon-\xi_k}+\frac{n_F(\xi_k)}{\omega-i\epsilon-\xi_k}\Big].
$$

$T=0$ 时，

$$
S_0(E,\vec k)=i\Big[\frac{\theta(k-k_F)}{E+i\epsilon-\epsilon_k}+\frac{\theta(k_F-k)}{E-i\epsilon-\epsilon_k}\Big],\qquad E=\omega+\mu,
$$

即可得（$T=0$ 的）编时 GF。

**正则系综与巨正则系综**：$\hat H\to\hat K=\hat H-\mu\hat N$。若构成 correlator 的 2 个算符 $\hat X_1$、$\hat X_2$ 满足

$$
[\hat X_1,\hat N]=0,\qquad[\hat X_2,\hat N]=0,
$$

则 2 种 formalism 仅相差能量平移（energy shift）：$\omega\to\omega+\mu$。例如 Dirac 场 / 非相对论 Schrödinger 场均成立。

## 5.3　线性响应理论（Linear Response Theory, LRT）

**算符形式（Operator Formalism）.** 平衡态

$$
\hat\rho_{(H/I)}(t)=\frac1Z e^{-\beta\hat K},\qquad t\le t_0,
$$

在相互作用绘景下不演化，因为 $H_{\text{int}}=0$ for $t\le t_0$。 $t_0$ 之后引入微扰（Schrödinger 绘景）：

$$
\hat H^S_{\text{ext}}(t)=\int\!d^3x\;\underbrace{J(t,\vec x)}_{\text{source}}\,\hat Y_S(\vec x),\qquad \hat K'_S=\hat H-\mu\hat N+\hat H^S_{\text{ext}}(t).
$$

则密度矩阵（Schrödinger 绘景）的演化为

$$
i\frac{d\hat\rho_S(t)}{dt}=\big[\hat K'_S(t),\hat\rho_S(t)\big].
$$

换到相互作用绘景（interaction picture），$\hat F^I(t)\equiv\hat F(t)=e^{i\hat Kt}\hat F_Se^{-i\hat Kt}$：

$$
i\frac{d\hat\rho(t)}{dt}=\big[\hat H_{\text{ext}}(t),\hat\rho(t)\big],\qquad\text{初条件 }\hat\rho(t_0)=\rho_0=\frac1Z e^{-\beta\hat K}.
$$

考察某物理量 $\langle\hat X(t,\vec x)\rangle=\operatorname{Tr}[\hat\rho(t)\hat X(t,\vec x)]$。一阶解

$$
\hat\rho(t)=\hat\rho(t_0)+i\int_{t_0}^t\!dt'\,\big[\hat\rho(t_0),\hat H_{\text{ext}}(t')\big]+\cdots,
$$

从而物理量的一阶变化为

$$
\delta\langle\hat X(t,\vec x)\rangle=\langle\hat X(t,\vec x)\rangle-\langle\hat X(t,\vec x)\rangle_0
=i\int_{t_0}^t\!dt'\,\operatorname{Tr}\big\{\hat X(t,\vec x)\,[\hat\rho_0,\hat H_{\text{ext}}(t')]\big\}.
$$

利用迹的轮换性（cyclicity of trace），$\operatorname{Tr}\{\hat X(t,\vec x)[\hat\rho_0,\hat H_{\text{ext}}(t')]\}=\operatorname{Tr}\{\hat\rho_0[\hat H_{\text{ext}}(t'),\hat X(t,\vec x)]\}$，

$$
\Rightarrow\quad\delta\langle\hat X(t,\vec x)\rangle=i\int_{t_0}^t\!dt'\,\big\langle[\hat H_{\text{ext}}(t'),\hat X(t,\vec x)]\big\rangle_\beta .
$$

若 $\hat H_{\text{ext}}(t)=\int d^3x\,J(t,\vec x)\hat Y(t,\vec x)$，$\hat X$、$\hat Y$ 均为玻色算符，则（不妨令 $t_0\to-\infty$）

$$
\delta\langle\hat X(t,\vec x)\rangle=-i\int_{-\infty}^t\!dt'\int\!d^3x'\,J(t',\vec x')\,\big\langle[\hat X(t,\vec x),\hat Y(t',\vec x')]\big\rangle_\beta ,
$$

这说明了 LRT 与 correlator / GF 的关系。利用推迟关联函数

$$
D^R(t,\vec x;t',\vec x')\equiv i\theta(t-t')\big\langle[\hat X(t,\vec x),\hat Y(t',\vec x')]\big\rangle_\beta ,
$$

改写为

> **【线性响应】**
> 
> $$\underbrace{\delta\langle\hat X(t,\vec x)\rangle}_{\text{output}}=-\int_{-\infty}^{+\infty}\!dt'\int\!d^3x'\;D^R(t,\vec x;t',\vec x')\,\underbrace{J(t',\vec x')}_{\text{source}} .$$
>
> $D^R=i\theta(t-t')\langle[X,Y]\rangle$ 反映外部激发在系统中响应的传播：$J\xrightarrow{\ \hat Y\ }\hat X$。
>

换到动量空间：

$$
D^R(t-t',\vec x-\vec x')=\int\!\frac{d\omega}{2\pi}\int\!\frac{d^3k}{(2\pi)^3}\;e^{-i[\omega(t-t')-\vec k\cdot(\vec x-\vec x')]}\,D^R(\omega,\vec k),
$$

$J(t',\vec x')$ 与 $\delta\langle\hat X(t,\vec x)\rangle$ 类似。得

> **【响应率】**
> 
> $$\delta\langle\hat X(\omega,\vec k)\rangle=-J(\omega,\vec k)\,D^R(\omega,\vec k)+O(J^2) \qquad\text{或}\qquad D^R(\omega,\vec k)=-\frac{\delta\langle\hat X(\omega,\vec k)\rangle}{J(\omega,\vec k)}\bigg|_{J=0},$$
>
> $\Rightarrow$ 反映**响应率**（susceptibility）。
>

**例 1** $\hat X=\hat Y=\hat\phi$　 $\hat H_{\text{ext}}(t)=\int d^3x\,J(t,\vec x)\hat\phi(t,\vec x)$，从而

$$
D^R(t,\vec x;t',\vec x')\equiv i\theta(t-t')\big\langle[\hat\phi(t,\vec x),\hat\phi(t',\vec x')]\big\rangle_\beta ,
$$

$$
\delta\langle\hat\phi(t,\vec x)\rangle=-\int_{-\infty}^{+\infty}\frac{d\omega}{2\pi}\int\!\frac{d^3k}{(2\pi)^3}\;e^{-i(\omega t-\vec k\cdot\vec x)}\,J(\omega,\vec k)\,D^R(\omega,\vec k).
$$

考虑**脉冲微扰**（impulsive perturbation） $J(t,\vec x)=J_0(\vec k)e^{i\vec k\cdot\vec x}\delta(t)$：

$$
\Rightarrow J(\omega,\vec q)=(2\pi)^3J_0(\vec k)\,\delta^3(\vec q-\vec k)
\quad\Rightarrow\quad\delta\langle\hat\phi(t,\vec x)\rangle=-J_0(\vec k)e^{i\vec k\cdot\vec x}\int\!\frac{d\omega}{2\pi}\,e^{-i\omega t}D^R(\omega,\vec k).
$$

假定 $D^R(\omega,\vec k)$ 存在极点 $\omega_{\text{pole}}=\omega(\vec k)-i\gamma(\vec k)$，从而 $D^R(\omega,\vec k)\simeq-\dfrac{Z(\vec k)}{\omega-\omega(\vec k)+i\gamma(\vec k)}$。对应的响应：

$$
\delta\langle\hat\phi(t,\vec x)\rangle=-i\,Z(\vec k)J_0(\vec k)\,e^{i[\vec k\cdot\vec x-\omega(\vec k)t]}\,e^{-\gamma(\vec k)t}\qquad\text{（resonance）}.
$$

**响应率由系统平衡态的性质决定（theory）；而 LRT 说明可以通过给微扰、测响应来获得系统信息（experiment）。**

若平衡态 $\langle\hat\phi(t,\vec x)\rangle_\beta\neq0$，则关注

$$
\hat X=\hat Y=\hat\phi(t,\vec x)-\langle\hat\phi(t,\vec x)\rangle ,
$$

与 connected pieces 相对应。

## 虚时路径积分形式中的 LRT（LRT in imaginary-time PI formalism）

虚时 PI $\Rightarrow$ 热传播子 $\Rightarrow$ 解析延拓得到实时推迟 GF。

而在算符形式中：

$$
\delta\langle\hat X(\omega,\vec k)\rangle=-J(\omega,\vec k)D^R(\omega,\vec k)+O(J^2),\qquad
D^R(\omega,\vec k)=-\frac{\delta\langle\hat X(\omega,\vec k)\rangle}{J(\omega,\vec k)}\bigg|_{J=0}\ \ \text{（反映响应率）},
$$

说明我们可以给系统加入微扰，用响应率来获得推迟 GF。

现在引入外源（external source）：

$$
\int_0^\beta\!d\tau\int\!d^3x\;\mathcal L[\phi]\ \longrightarrow\ \int_0^\beta\!d\tau\int\!d^3x\;\big\{\mathcal L[\phi]+j(\tau,\vec x)\phi(\tau,\vec x)\big\}.
$$

定义**生成泛函**（generating functional）（有外场的配分函数）

$$
Z[j]=\int\!\mathcal D\phi\;\exp\Big\{\int_X\mathcal L[\phi]+j(\tau,\vec x)\phi(\tau,\vec x)\Big\},
$$

从而 $D(\tau,\vec x;\tau',\vec x')$ 可通过泛函导数（functional derivative）得到：

$$
D(\tau,\vec x;\tau',\vec x')=\frac1Z\int\!\mathcal D\phi\;\phi(\tau,\vec x)\phi(\tau',\vec x')\exp\Big\{\int_X\mathcal L[\phi]\Big\}
=\frac1Z\frac{\delta^2Z}{\delta j(\tau,\vec x)\,\delta j(\tau',\vec x')}\bigg|_{j=0},
$$

$$
\langle\phi(\tau,\vec x)\rangle_\beta=\frac1Z\frac{\delta Z}{\delta j(\tau,\vec x)}\bigg|_{j=0}\qquad\text{（有 SSB 时此项非零）}.
$$

**连通部分**（connected part）：

$$
F=\langle AB\rangle\ \longrightarrow\ F_c=\langle AB\rangle-\langle A\rangle\langle B\rangle=\big\langle(A-\langle A\rangle)(B-\langle B\rangle)\big\rangle\equiv\langle\tilde A\tilde B\rangle .
$$

取对数可做到这一点：

$$
D_c(\tau,\vec x;\tau',\vec x')=\langle T_\tau\hat{\tilde\phi}(\tau,\vec x)\hat{\tilde\phi}(\tau',\vec x')\rangle,\qquad W[j]\equiv\ln Z[j],\quad W[0]=\ln Z=-\beta\Omega,
$$

> **【连通关联函数】**
> 
> $$\begin{aligned}D_c(\tau,\vec x;\tau',\vec x')&=\frac{\delta^2W[j]}{\delta j(\tau,\vec x)\,\delta j(\tau',\vec x')}\bigg|_{j=0}\\ &=\frac1Z\frac{\delta^2Z}{\delta j(\tau,\vec x)\delta j(\tau',\vec x')}\bigg|_{j=0}-\Big(\frac1Z\frac{\delta Z}{\delta j(\tau,\vec x)}\Big)\Big(\frac1Z\frac{\delta Z}{\delta j(\tau',\vec x')}\Big)\bigg|_{j=0}.\end{aligned}$$
>

以上例子仅对 $X=Y=\phi$ 成立，下面推广到更一般的情形。此时要计算的推迟 correlator 为

$$
D^R(t,\vec x;t',\vec x')=i\theta(t-t')\big\langle[X(t,\vec x),Y(t',\vec x')]\big\rangle_\beta ,
$$

这可通过热传播子（thermal propagator）解析延拓得到。**Q：在 PI 中计算的一般方法？**

一般 $\hat X$、$\hat Y$ 由场算符构成，则可引入外场：

$$
S[J]=\int_0^\beta\!d\tau\int\!d^3x\;\big[\mathcal L+J_X(\tau,\vec x)X(\tau,\vec x)+J_Y(\tau,\vec x)Y(\tau,\vec x)\big],\qquad Z[J]=\int\!\mathcal D\phi\;\exp\{S[J]\}.
$$

从而热关联函数（thermal correlator）为

$$
D(\tau,\vec x;\tau',\vec x')=\frac1Z\frac{\delta^2Z[J]}{\delta J_X(\tau,\vec x)\,\delta J_Y(\tau',\vec x')}\bigg|_{J_X=J_Y=0}.
$$

对于连通部分，$W[J]\equiv\ln Z$，$D_c=\dfrac{\delta^2W}{\delta J_X\,\delta J_Y}\Big|_{J=0}$。

**例 2** 稀薄相互作用的非相对论玻色子 / 费米子（dilute interacting non-relativistic bosons / fermions）

$$
\mathcal L=\bar\psi\Big(i\frac{\partial}{\partial t}+\frac{\nabla^2}{2m}\Big)\psi-V(\bar\psi\psi),
$$

对于玻色子 $\bar\psi=\psi^*$；对于费米子 $\psi=(\psi_\uparrow,\psi_\downarrow)^T$。两体作用视为 $V(\bar\psi\psi)=\frac g2(\bar\psi\psi)^2$。

由于有整体 $U(1)$ 对称性 $\psi\to e^{i\alpha}\psi$，$\bar\psi\to e^{-i\alpha}\bar\psi$，有对应的守恒荷 $N=\int d^3x\,\bar\psi\psi$（总粒子数）。

考虑（连通的）**密度–密度关联函数**（density-density correlation function）

$$
D^c_{nn}(\tau,\vec x;\tau',\vec x')\equiv\langle T_\tau\hat{\tilde n}(\tau,\vec x)\hat{\tilde n}(\tau',\vec x')\rangle,\qquad
$$

$$
\hat X=\hat Y=\hat n(\tau,\vec x)\equiv\hat{\bar\psi}(\tau,\vec x)\hat\psi(\tau,\vec x),\quad
\hat{\tilde n}(\tau,\vec x)\equiv\hat n(\tau,\vec x)-\langle\hat n(\tau,\vec x)\rangle_\beta ,
$$

从而引入辅助外场与 $\bar\psi\psi$ 耦合：

$$
Z[j]\equiv\int\!\mathcal D\bar\psi\mathcal D\psi\;\exp\Big\{\int_X\mathcal L+\mu\bar\psi\psi+j\bar\psi\psi\Big\},\qquad W[j]=\ln Z[j],
$$

$$
D^c_{nn}(\tau,\vec x;\tau',\vec x')=\frac{\delta^2W[j]}{\delta j(\tau,\vec x)\,\delta j(\tau',\vec x')}\bigg|_{j=0}.
$$

在动量空间操作更方便：

$$
\psi(X)=\frac{1}{\sqrt V}\sum_K e^{-iK\cdot X}\psi_K,\qquad\bar\psi(X)=\frac{1}{\sqrt V}\sum_K e^{iK\cdot X}\bar\psi_K,\qquad j(X)=\sum_Q e^{-iQ\cdot X}j_Q .
$$

由于仅求到 $W[j]$ 的 2 阶泛函导数，故可将 $W[j]$ 展开：

$$
W[j]=W^{(0)}+W^{(1)}[j]+W^{(2)}[j]+O(j^3),\qquad W^{(0)}=\ln Z=-\beta\Omega=\beta Vp .
$$

可证明

$$
W^{(1)}=\beta V j_0n=\beta Vj_0\Big[\frac{1}{\beta V}\sum_K\mathcal S(K)\Big],
$$

$n$ 为总密度（total density），$\mathcal S(K)$ 为 full propagator，$j_0=j_{Q=0}$ 为外源的零模（zero mode）， $n=-\dfrac1V\dfrac{\partial\Omega}{\partial\mu}=\dfrac{\partial p}{\partial\mu}$。$W^{(2)}$ 可写作

$$
W^{(2)}=\frac12\int_X\int_{X'}j(X)\,D_{nn}(X,X')\,j(X')=\frac{\beta V}{2}\sum_Q j_{-Q}\,D_{nn}(Q)\,j_Q .
$$

$W^{(2)}$ 的具体计算可用微扰或非微扰（如 MF）方法得到，以 Fermi gas 为例。作 FT 之后

$$
Z[j]=\int\prod_K d\bar\psi_K\,d\psi_K\;\exp\Big(-\sum_{K,K'}\bar\psi_KM_{K,K'}\psi_{K'}\Big),
$$

$$
M_{K,K'}=\beta\big[\mathcal S_0^{-1}(K)\delta_{K,K'}-j_{K-K'}\big],\qquad \mathcal S_0^{-1}(K)=i\omega_n+\frac{k^2}{2m}-\mu,
$$

$$
M=M_0-M_1\ \ \text{（微扰 }M_1\propto j\text{）}.
$$

从而 $W[j]=\ln Z[j]=2\ln\det M$（2 来自自旋自由度）。作微扰展开：

$$
\ln\det M=\operatorname{Tr}\ln M=\operatorname{Tr}\ln(M_0-M_1)=\operatorname{Tr}\ln M_0+\operatorname{Tr}\ln(1-M_0^{-1}M_1)
$$

$$
=\operatorname{Tr}\ln M_0-\sum_{n=1}^\infty\frac1n\operatorname{Tr}(M_0^{-1}M_1)^n .
$$

展到第 2 阶：

$$
\begin{aligned}
\operatorname{Tr}(M_0^{-1}M_1)^2&=\sum_{K,K_1,K_2,K_3}\underbrace{\big(\beta^{-1}\mathcal S_0(K)\delta_{K,K_1}\big)}_{M_0^{-1}}\underbrace{\big(\beta j_{K_1-K_2}\big)}_{M_1}\underbrace{\big(\beta^{-1}\mathcal S_0(K_2)\delta_{K_2,K_3}\big)}_{M_0^{-1}}\underbrace{\big(\beta j_{K_3-K}\big)}_{M_1}\\
&=\sum_{K,K_2}\mathcal S_0(K)j_{K-K_2}\mathcal S_0(K_2)j_{K_2-K}=\sum_{K,Q}\mathcal S_0(K)j_{-Q}\mathcal S_0(K+Q)j_Q\\
&=\sum_Q j_{-Q}\Big(\sum_K\mathcal S_0(K)\mathcal S_0(K+Q)\Big)j_Q .
\end{aligned}
$$

对比 $W^{(2)}=\frac{\beta V}{2}\sum_Q j_{-Q}D_{nn}(Q)j_Q$，得

> **【自由费米气体的密度–密度关联函数】**
> 
> $$D_{nn}(Q)=-\frac{2}{\beta V}\sum_K\mathcal S_0(K)\,\mathcal S_0(K+Q).$$
>

## 参考文献

1.  何联毅（Lianyi He）. Finite Temperature Field Theory（课程录像）. 清华大学; bilibili BV12b4y1t7Sg.
