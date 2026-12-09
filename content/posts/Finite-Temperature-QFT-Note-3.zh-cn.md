---
title: "😥有限温度量子场论笔记(3)｜复标量场"
date: 2022-01-24T10:36:49+08:00
draft: false
math: true
tags: ["Finite-Temperature Field Theory", "Quantum Field Theory", "Path Integral", "Handwritten Notes"]
categories: ["Physics Notes"]
---

一直在摸鱼，进度巨缓慢。。。

<!--more-->

本次的内容继续虚时路径积分中复标量场的相关内容。由于复标量场有Global U(1) Symmetry，从而对称性对应了守恒流，有了守恒荷，从而将要引入化学势。引入化学势后，我们还会看到化学势的不同取值，可能会导致自发对称性破缺和波色-爱因斯坦凝聚。

本次笔记内容主要包括：

+ 复标量场的守恒流

+ 等效拉格朗日量的导出

+ Noninteracting 复标量场的配分函数

+ $\mu = m$ 、 $\mu < m$ 的情形及存在宏观占据(Macrooccupation)的BEC态

下面是笔记内容：

**手写原稿 PDF：**[ftqft_03_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/ftqft_03/ftqft_03_handwritten.pdf)

**LaTeX 排版 PDF：**[ftqft_03_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/ftqft_03/ftqft_03_latex.pdf)

> 原文发表于知乎：<https://zhuanlan.zhihu.com/p/460992931>

---

## 2.4　Complex Scalar Field

## 守恒荷 & Chemical Potential $\mu$

之前考虑的 SHO、Neutral scalar field 无守恒荷，而 Complex Scalar Field 则会遇到！

对应 Lagrangian 密度：

$$
\mathcal L=\partial_\mu\Phi^*\partial^\mu\Phi-m^2\Phi^*\Phi-V(2\Phi^*\Phi).
$$

可将 complex field 分解为实部 $\phi_1$ & 虚部 $\phi_2$ 两个部分：

$$
\Phi=\frac{1}{\sqrt2}(\phi_1+i\phi_2),
$$

$$
\mathcal L=\frac12\big[\partial_\mu\phi_1\partial^\mu\phi_1+\partial_\mu\phi_2\partial^\mu\phi_2-m^2(\phi_1^2+\phi_2^2)\big]-V(\phi_1^2+\phi_2^2).
$$

此 Lagrangian 有连续对称性！作 Global $U(1)$ Transformation

$$
\Phi\longrightarrow\Phi'=e^{i\alpha}\Phi .
$$

由 Noether’s theorem，这对应一个**守恒荷**（conserved charge）

$$
Q=\int_Vd^3\vec x\,J^0,
$$

$$
\text{Noether current:}\quad J^\mu=i\big[\Phi^*\partial^\mu\Phi-(\partial^\mu\Phi^*)\Phi\big]=\phi_2\partial^\mu\phi_1-\phi_1\partial^\mu\phi_2 .
$$

有守恒荷 $N=Q$（**正粒子数 $-$ 反粒子数**），则可以定义 Chemical Potential。

## conjugated field

**（为了推出 $\mathcal H$ 形式）**

$$
\pi_1\equiv\frac{\partial\mathcal L}{\partial\dot\phi_1}=\dot\phi_1,\qquad \pi_2\equiv\frac{\partial\mathcal L}{\partial\dot\phi_2}=\dot\phi_2 .
$$

从而 conserved quantum number 可表述为

$$
N=\int_Vd^3\vec x\,\mathcal N,\qquad \mathcal N=J^0=\phi_2\pi_1-\phi_1\pi_2 .
$$

对应的 Hamiltonian density：

$$
\mathcal H=\pi_1\dot\phi_1+\pi_2\dot\phi_2-\mathcal L(\phi,\pi)
=\frac12\sum_{i=1,2}\big[\pi_i^2+(\nabla\phi_i)^2+m^2\phi_i^2\big]+V(\phi_1^2+\phi_2^2),
$$

前一项即 2 个 real scalar field。

对应的巨配分函数 $\mathcal Z$ 为

$$
\mathcal Z=\mathrm{Tr}\,e^{-\beta\hat K}=\mathrm{Tr}\,e^{-\beta(\hat H-\mu\hat N)} .
$$

Path Integral 结果：

> \(i\) Carry out a Wick rotation, denoting $\tau\equiv it$.  
> (ii) Introduce $\mathcal L_E=-\mathcal L_M(\tau\equiv it)=\frac m2\big(\frac{dx}{d\tau}\big)^2+V(x)$.  
> (iii) Restrict $\tau$ to the interval $(0,\beta\hbar)$.  
> (iv) Require periodicity of $x(\tau)$, i.e., $x(\beta\hbar)=x(0)$.

$$
\mathcal Z=\mathcal R\int_{\text{PBC}}\mathcal D\pi_1\mathcal D\pi_2\int_{\text{PBC}}\mathcal D\phi_1\mathcal D\phi_2\,
\exp\Big[\int_X\big(\pi_1\dot\phi_1+\pi_2\dot\phi_2-\mathcal H+\mu\mathcal N\big)\Big],
\qquad \dot\phi_K=i\partial_\tau\phi_K ,
$$

$\mathcal R\propto V^{2F}$，因为有 2 个 real scalar field。

指数项：

$$
\begin{aligned}
&\pi_1\dot\phi_1+\pi_2\dot\phi_2-\mathcal H+\mu\mathcal N\\
&=\pi_1\dot\phi_1+\pi_2\dot\phi_2-\frac12(\pi_1^2+\pi_2^2)+\mu(\phi_2\pi_1-\phi_1\pi_2)
-\frac12\sum_i\big[(\nabla\phi_i)^2+m^2\phi_i^2\big]-V(\phi_1^2+\phi_2^2)\\
&=-\frac12\big[\pi_1^2-2\pi_1(\dot\phi_1+\mu\phi_2)\big]-\frac12\big[\pi_2^2-2\pi_2(\dot\phi_2-\mu\phi_1)\big]
-\frac12\sum_i\big[(\nabla\phi_i)^2+m^2\phi_i^2\big]-V(\phi_1^2+\phi_2^2),
\end{aligned}
$$

**配平方 $\to$ 变为 Gaussian 积分。**

## 配平方将 $\pi$ 场积分掉

此处定义 $\pi_1'\equiv\pi_1-\dot\phi_1-\mu\phi_2$，$\pi_2'\equiv\pi_2-\dot\phi_2+\mu\phi_1$， 对应的 Jacobian 为 1，且 $\pi_i'$ 的积分可以分开进行。从而**配后多余的项**为

$$
\begin{aligned}
&\frac12(\dot\phi_1+\mu\phi_2)^2+\frac12(\dot\phi_2-\mu\phi_1)^2-\frac12\sum_{i=1,2}\big[(\nabla\phi_i)^2+m^2\phi_i^2\big]-V\\
&=\frac12\sum_{i=1,2}\big[\dot\phi_i^2-(\nabla\phi_i)^2-(m^2-\mu^2)\phi_i^2\big]-V+\mu(\dot\phi_1\phi_2-\dot\phi_2\phi_1)\\
&=\mathcal L+\mu^2|\Phi|^2+\mu\mathcal N\\
&=\mathcal L(m^2\to m^2-\mu^2)+\mu\mathcal N\equiv\mathcal L_{\text{eff}},
\end{aligned}
$$

**$\mu(\dot\phi_1\phi_2-\dot\phi_2\phi_1)$ 为交叉项，也是 $\mathcal N(\phi,\dot\phi)$ 表达式。**

\# 对应 Lagrangian 密度（同上）：

$$
\mathcal L=\partial_\mu\Phi^*\partial^\mu\Phi-m^2\Phi^*\Phi-V(2\Phi^*\Phi),\qquad \Phi=\frac{1}{\sqrt2}(\phi_1+i\phi_2),
$$

$$
\mathcal L=\frac12\big[\partial_\mu\phi_1\partial^\mu\phi_1+\partial_\mu\phi_2\partial^\mu\phi_2-m^2(\phi_1^2+\phi_2^2)\big]-V(\phi_1^2+\phi_2^2).
$$

此时 Partition Function 变为

> **【有化学势的复标量场】**
> 
> $$\mathcal Z=C\int\mathcal D\phi_1\mathcal D\phi_2\,\exp\Big(\int_X\mathcal L_{\text{eff}}\Big),\qquad \mathcal L_{\text{eff}}=\mathcal L(m^2\to m^2-\mu^2)+\mu\mathcal N .$$
>

## Remarks

1.  The result is not simply $\mathcal L+\mu\mathcal N$：还有 $\mu^2|\Phi|^2$ 项，这是因为 conserved charge 与 $\dot\phi$ 或 $\pi$ 有关。

2.  在有限化学势 $\mu$ 下，mass term $\to-(m^2-\mu^2)|\Phi|^2$。Even for $m^2>0$ case， <strong>SSB（对称性自发破缺）</strong>可在 $\mu^2>m^2$ 的条件下发生（**考虑 Landau Theory：2 次项系数的符号变化 $\Rightarrow$ SSB**） $\Rightarrow$ nonzero expectation value of the field $\langle\Phi\rangle\neq0$ $\to$ density / chemical potential induced SSB，与 BEC / superfluidity 类似。

3.  $\mathcal L_{\text{eff}}$ 可写为

$$
\mathcal L_{\text{eff}}=(\partial_0+i\mu)\Phi^*(\partial_0-i\mu)\Phi-\nabla\Phi^*\cdot\nabla\Phi-m^2\Phi^*\Phi-V .
$$

$\Rightarrow$ 引入 artificial gauge field $A_\mu=(\mu,\vec 0)$，定义 covariant derivative

$$
D_\mu\equiv\partial_\mu-iA_\mu ,
$$

从而可写为 $\mathcal L_{\text{eff}}=(D_\mu\Phi)^*(D^\mu\Phi)-m^2\Phi^*\Phi-V$。

现在配分函数为

$$
\begin{aligned}
\mathcal Z&=\Big(\mathcal R\int_{\text{PBC}}\prod_{i=1,2}\mathcal D\pi_i\,\exp\Big(-\frac12\int_X\sum_{i=1,2}\pi_i'^2\Big)\Big)
\int_{\text{PBC}}\prod_{i=1,2}\mathcal D\phi_i\,\exp\Big(\int_X\mathcal L_{\text{eff}}\Big)\\
&=\mathcal R'\int_{\text{PBC}}\mathcal D\phi_1\mathcal D\phi_2\,\exp\Big(\int_X\mathcal L_{\text{eff}}\Big),
\end{aligned}
$$

现在仅关注此部分，它与 Thermodynamics 有关。 上述讨论对 noninteracting & interacting 系统均有效，even for ($m^2<0$) case **（包含在 $V$ 的信息中）**。

## Noninteracting Complex scalar field

Noninteracting $\Rightarrow V=0$，则可对场作 Fourier Transformation：

$$
\phi_i(X)=\frac{1}{\sqrt{TV}}\sum_Ke^{-iK\cdot X}\phi_{i,K}\qquad\Big(\text{}\sum_K=\beta V\int_K\text{ 以及 FT 系数}\Big).
$$

completing the space-time integration（$k_0=-i\omega_n$）：

$$
\int_X\mathcal L_{\text{eff}}=-\frac{1}{2T^2}\sum_K\Big[\sum_{i=1,2}(m^2-\mu^2-K^2)\phi_{i,K}\phi_{i,-K}
+2\mu ik_0\big(\phi_{1,K}\phi_{2,-K}-\phi_{2,K}\phi_{1,-K}\big)\Big],
$$

**第一项来自 $\mathcal L(m^2\to m^2-\mu^2)$，第二项来自 $\mu\mathcal N$**；第二项为 mixing term $\to$ 通过类似矩阵对角化的方法去除 mixing term。

## 更换 variable 以去除 mixing term

introduce new modes as

$$
\begin{cases}
\phi_K^+\equiv\dfrac{1}{\sqrt2}(\phi_{1,K}+i\phi_{2,K}), & \phi_K^-\equiv\dfrac{1}{\sqrt2}(\phi_{1,K}-i\phi_{2,K}),\\[3mm]
\phi_{1,K}=\dfrac{1}{\sqrt2}(\phi_K^++\phi_K^-), & \phi_{2,K}=\dfrac{1}{\sqrt2\,i}(\phi_K^+-\phi_K^-),
\end{cases}
$$

从而

$$
\begin{cases}
\phi_{1,K}\phi_{1,-K}+\phi_{2,K}\phi_{2,-K}=\phi_K^-\phi_{-K}^++\phi_K^+\phi_{-K}^-,\\
i\big(\phi_{1,K}\phi_{2,-K}-\phi_{2,K}\phi_{1,-K}\big)=\phi_K^-\phi_{-K}^+-\phi_K^+\phi_{-K}^-,
\end{cases}
$$

从而（**第二项作 $K\to-K$ 变换**）

$$
\begin{aligned}
\int_X\mathcal L_{\text{eff}}&=-\frac{1}{2T^2}\sum_K\Big[(m^2-\mu^2-K^2+2\mu k_0)\phi_K^-\phi_{-K}^++(m^2-\mu^2-K^2-2\mu k_0)\phi_K^+\phi_{-K}^-\Big]\\
&=-\frac{1}{T^2}\sum_K(m^2-\mu^2-K^2+2\mu k_0)\phi_K^-\phi_{-K}^+ .
\end{aligned}
$$

## 提取独立的 $\mathrm{Re}\,\phi_K^-$ & $\mathrm{Im}\,\phi_K^-$ 作积分

Fourier modes are not all indep.：

$$
\mathrm{Re}\,\phi_{-K}^+=\frac{1}{\sqrt2}\big(\mathrm{Re}\,\phi_{1,-K}-\mathrm{Im}\,\phi_{2,-K}\big)=\frac{1}{\sqrt2}\big(\mathrm{Re}\,\phi_{1,K}+\mathrm{Im}\,\phi_{2,K}\big)=\mathrm{Re}\,\phi_K^-,
$$

类似地 $\mathrm{Im}\,\phi_{-K}^+=-\mathrm{Im}\,\phi_K^-$。 <strong>事实上自始至终仅有 $\#(\phi_1,\phi_2)=2$ 个实标量场独立。</strong>而

$$
\phi_K^-\phi_{-K}^+=(\mathrm{Re}\,\phi_K^-)^2+(\mathrm{Im}\,\phi_K^-)^2,\qquad
\prod_{i=1,2}\mathcal D\phi_i\ \to\ \prod_K d\,\mathrm{Re}\,\phi_K^-\,d\,\mathrm{Im}\,\phi_K^- .
$$

## Remark on $\mu=m$ case

$$
\int_X\mathcal L_{\text{eff}}=-\frac{1}{T^2}\sum_K\underbrace{(m^2-\mu^2-K^2+2\mu k_0)}_{{=\,m^2+\vec k^2+\omega_n^2-\mu^2-2i\mu\omega_n}}\phi_K^-\phi_{-K}^+ .
$$

exception：$\mu=m\to$ zero mode $K=0$ contribution vanishes。 **上述 $\int_X\mathcal L_{\text{eff}}$ 在待积分指数中，则对 zero mode 积分 $\to\int\phi_{K=0}$（常数）发散。** 此时 zero mode 的 $\phi_K^-$ 为 cyclical variables（循环变量）。 $\Rightarrow$ 因为此时 $\mu=m$ 发生 BEC，此时不允许对此变量积分： 宏观数量凝聚到 $K=0$ mode 上，出现对循环变量积分发散的困难。

## $\mu< m$ case

此时不发生 BEC，配分函数为（已忽略热力学无关常数）：

$$
\begin{aligned}
\mathcal Z_0&=\int\prod_Kd\,\mathrm{Re}\,\phi_K^-\,d\,\mathrm{Im}\,\phi_K^-\,
\exp\Big\{-\sum_K\frac{m^2-\mu^2-K^2+2\mu k_0}{T^2}\big[(\mathrm{Re}\,\phi_K^-)^2+(\mathrm{Im}\,\phi_K^-)^2\big]\Big\}\\
&=\prod_K\Big(\frac{m^2-\mu^2-K^2+2\mu k_0}{T^2}\Big)^{-1}=\prod_K\Big[\frac{E_{\vec k}^2-(k_0-\mu)^2}{T^2}\Big]^{-1},
\end{aligned}
$$

已对角化，可 Gaussian 积分。

为进一步计算 $\ln\mathcal Z_0$ 中的 Matsubara sum，the product of $K$ & $-K$ term is

$$
\begin{aligned}
&\big[E_{\vec k}^2-(k_0+\mu)^2\big]\big[E_{\vec k}^2-(-k_0+\mu)^2\big]=\big[E_{\vec k}^2-(k_0+\mu)^2\big]\big[E_{\vec k}^2-(k_0-\mu)^2\big]\\
&=\big(E_{\vec k}^2-\mu^2-k_0^2\big)^2-4\mu^2k_0^2=\big(E_{\vec k}^2-\mu^2+\omega_n^2\big)^2+4\mu^2\omega_n^2\\
&=\omega_n^4+\omega_n^2\big[(E_{\vec k}-\mu)^2+(E_{\vec k}+\mu)^2\big]+(E_{\vec k}-\mu)^2(E_{\vec k}+\mu)^2\\
&=\big[\omega_n^2+(E_{\vec k}-\mu)^2\big]\big[\omega_n^2+(E_{\vec k}+\mu)^2\big],
\end{aligned}
$$

**将 $\omega_n$ 提出便于 Matsubara mode 求和**；symmetrical under transformation $\mu\to-\mu$。从而

$$
\mathcal Z_0=\prod_{(K,-K),\,K\neq0}\Big(\frac{\omega_n^2+(E_{\vec k}-\mu)^2}{T^2}\Big)^{-1}\Big(\frac{\omega_n^2+(E_{\vec k}+\mu)^2}{T^2}\Big)^{-1}
$$

$$
\times\underbrace{\Big(\frac{m^2-\mu^2}{T^2}\Big)^{-1}}_{K=0}.
$$

将求和中的 $K\to-K$ 是对称的，因为本身就是 $(K,-K)$ 的 pair sum。从而进一步写为

$$
\mathcal Z_0=\prod_K\Big(\frac{\omega_n^2+(E_{\vec k}-\mu)^2}{T^2}\Big)^{-\frac12}\Big(\frac{\omega_n^2+(E_{\vec k}+\mu)^2}{T^2}\Big)^{-\frac12},
$$

$$
\ln\mathcal Z_0=-\frac12\sum_K\Big[\ln\frac{\omega_n^2+(E_{\vec k}-\mu)^2}{T^2}+\ln\frac{\omega_n^2+(E_{\vec k}+\mu)^2}{T^2}\Big].
$$

与 neutral scalar field 相比：

$$
\ln\mathcal Z_0=-\frac12\sum_K\ln\big[\beta^2\mathcal D_0^{-1}(K)\big]=-\frac12\sum_K\ln\frac{\omega_n^2+E_{\vec k}^2}{T^2},
$$

$$
\big(\mathcal D_0^{-1}(K)\equiv m^2-K^2=m^2+\vec k^2+\omega_n^2=\omega_n^2+E_{\vec k}^2\big).
$$

发现 Complex Scalar Field 有 2 部分 contribution：**particle with $+\mu$ 化学势 & antiparticle with $-\mu$ 化学势。** Matsubara sum 的计算过程与 neutral scalar field 一致，仅将 $E_{\vec k}$ 改为 $E_{\vec k}\pm\mu$ 即可。

> **【复标量场的巨势（$\mu< m$）】**
> 
> $$\begin{aligned} \Omega=-T\ln\mathcal Z_0&=V\int\frac{d^3\vec k}{(2\pi)^3}\Big[\frac{E_{\vec k}-\mu}{2}+T\ln\big(1-e^{-(E_{\vec k}-\mu)/T}\big)\\ &\qquad+\frac{E_{\vec k}+\mu}{2}+T\ln\big(1-e^{-(E_{\vec k}+\mu)/T}\big)\Big]\\ &=V\int\frac{d^3\vec k}{(2\pi)^3}\Big[E_{\vec k}+T\ln\big(1-e^{-(E_{\vec k}-\mu)/T}\big)+T\ln\big(1-e^{-(E_{\vec k}+\mu)/T}\big)\Big] \end{aligned}$$
>
> $\ln(1-e^{-(E_{\vec k}-\mu)/T})$ 在 $m=\mu$ 时发散。**上述计算仅适用于 $\mu< m$ case。**
>

## $\mu=m$ case

系统需要新的描述 macrooccupation 的自由度。从场论角度出发，需引入 expectation value of complex field，从而

$$
\phi_i(X)\equiv\langle\phi_i(X)\rangle+\phi_i'(X),\qquad\text{}\langle\cdots\rangle\text{：thermal average},
$$

$$
\langle F[\phi_1,\phi_2]\rangle\equiv\frac1{\mathcal Z}\int\prod_{i=1,2}\mathcal D\phi_i\,F[\phi_1,\phi_2]\exp\Big(\int_X\mathcal L_{\text{eff}}\Big)
=\frac{\int\prod_{i=1,2}\mathcal D\phi_i\,F[\phi_1,\phi_2]\exp\big(\int_X\mathcal L_{\text{eff}}\big)}{\int\prod_{i=1,2}\mathcal D\phi_i\,\exp\big(\int_X\mathcal L_{\text{eff}}\big)} .
$$

$$
\langle\Phi(X)\rangle=\frac{1}{\sqrt2}\langle\phi_1(X)+i\phi_2(X)\rangle\equiv\zeta e^{i\theta} .
$$

此时将 $\Phi(X)=\zeta e^{i\theta}+\Phi'(X)$ 代入 $\mathcal L_{\text{eff}}$，发现此时 quantum fluctuation $\Phi'$ 的 $U(1)$ transformation 下 $\mathcal L_{\text{eff}}$ 并非 $U(1)$ invariant：这便是 SSB 的精神所在。 **$\mathcal L_{\text{eff}}$ 在原场 $\Phi$ 的对称变换下不变，但 realized ground state 不是。**

由于原场 $\Phi$ 的 $U(1)$ 对称性，$\theta$ 可任意选取，不妨取为 $\theta=0$，从而

$$
\langle\phi_1(X)\rangle=\sqrt2\,\zeta,\qquad \langle\phi_2(X)\rangle=0 ,
$$

而 nonzero $\zeta\Rightarrow$ macrooccupation。 我们还要求将 quantum fluctuation $\phi_i'(X)$ 中的 Constant，即 zero modes，吸收到 $\langle\phi_i(X)\rangle$ 中，s.t. quantum fluctuation $\phi_i'$ 在 Fourier 展开时无 zero mode，i.e.

$$
\phi_i'(X)=\frac{1}{\sqrt{TV}}\sum_{K\neq0}e^{-iK\cdot X}\phi_{i,K}' .
$$

从而现在 field $\phi_1$、$\phi_2$ 的 FT 写作

$$
\begin{cases}
\phi_1(X)=\sqrt2\,\zeta+\dfrac{1}{\sqrt{TV}}\displaystyle\sum_{K\neq0}e^{-iK\cdot X}\phi_{1,K}',\\[3mm]
\phi_2(X)=\dfrac{1}{\sqrt{TV}}\displaystyle\sum_{K\neq0}e^{-iK\cdot X}\phi_{2,K}' .
\end{cases}
$$

inverse FT：

$$
\phi_{i,K}=\sqrt{\frac{T^3}{V}}\int_Xe^{iK\cdot X}\phi_i(X).
$$

相应地，我们由 inverse FT 可求出 zero-mode：

$$
\phi_{1,K=0}=\sqrt{2TV}\,\zeta,\qquad \phi_{2,K=0}=0,
$$

对应的 $\phi_K^\pm$：

$$
\phi_0^+=\phi_0^-=\frac{1}{\sqrt2}\phi_{1,K=0}=\sqrt{TV}\,\zeta .
$$

$$
\int_X\mathcal L_{\text{eff}}=-\frac{1}{T^2}\sum_{K\neq0}(m^2-\mu^2-K^2+2\mu k_0)\phi_K^-\phi_{-K}^+
\underbrace{-\frac VT(m^2-\mu^2)\zeta^2}_{\text{zero-mode contribution 被提出}} .
$$

从而（$\zeta^2$ 项不参与积分）

$$
\begin{aligned}
\mathcal Z_0&=\prod_{K\neq0}\Big[\frac{\omega_n^2+(E_{\vec k}+\mu)^2}{T^2}\Big]^{-\frac12}\Big[\frac{\omega_n^2+(E_{\vec k}-\mu)^2}{T^2}\Big]^{-\frac12}
\times\exp\Big\{-\frac VT(m^2-\mu^2)\zeta^2\Big\},\\
\ln\mathcal Z_0&=-\frac12\sum_{K\neq0}\Big[\ln\frac{\omega_n^2+(E_{\vec k}+\mu)^2}{T^2}+\ln\frac{\omega_n^2+(E_{\vec k}-\mu)^2}{T^2}\Big]-\frac VT(m^2-\mu^2)\zeta^2 .
\end{aligned}
$$

为了仍能计算 Matsubara sum，可将 zero mode 再加入到 $\sum_K$ 中，其在热力学极限下的贡献可略： 因为对应的 $\sim\frac TV\ln\frac{m^2-\mu^2}{T^2}$ 在 $V\to\infty$ 时 $T/V\to0$，从而可略去。

> **【含凝聚的巨势】**
> 
> $$\frac{\Omega_0}{V}=(m^2-\mu^2)\zeta^2+\int\frac{d^3\vec k}{(2\pi)^3}\Big[E_{\vec k}+T\ln\big(1-e^{-(E_{\vec k}-\mu)/T}\big)+T\ln\big(1-e^{-(E_{\vec k}+\mu)/T}\big)\Big]$$
>

net charge density（净粒子数密度 $\mathcal N$）：

$$
n_0\equiv-\frac1V\frac{\partial\Omega_0}{\partial\mu}\Big|_{T,V}=n_c+n_{\text{ex}}(T,\mu),
$$

$n_c$ 为凝聚体的密度，$n_c=2\zeta^2\mu$（来自 $(m^2-\mu^2)\zeta^2$ 项）； $n_{\text{ex}}$ 为热激发对应 net charge density（来自积分项）：

$$
n_{\text{ex}}(T,\mu)=\int\frac{d^3\vec k}{(2\pi)^3}\Big[\frac{1}{e^{(E_{\vec k}-\mu)/T}-1}-\frac{1}{e^{(E_{\vec k}+\mu)/T}-1}\Big]\qquad\text{{（2 个 Bose 分布）}}.
$$

<strong>BEC 与 particle（而非 antiparticle）有关：</strong>at $\mu=m$，particle occupation at $\vec k=0\Rightarrow$ divergent。

## $\zeta$ 的确定

$\zeta$ 为序参量，由最小化 effective potential（此处为 $\Omega_0$）确定：

$$
\Rightarrow\quad0=\frac{\partial\Omega_0}{\partial\zeta}\Big|_{T,V,\mu}=2V\zeta(m^2-\mu^2).
$$

$\mu< m$ 时，$\zeta=0$ 确实为 $\Omega_0$ 的极小值；而 $\mu=m$ 时，$\zeta$ undetermined。

造成此现象的原因是此时 $\mu$ 不再是 thermodynamic variable，因为它将保持 $\mu=m$（类似 non-relativistic 中 $\mu_{\mathrm{NR}}=\mu-m=0$）。 从而可以用 excited states 的 total occupation 来确定 $n_c$：从而由

$$
n_c=2\zeta^2\mu,\qquad n_0=n_c+n_{\text{ex}}(T,\mu=m)
$$

来获得 $\zeta$（类似求 NR case 的 $n_c$）：

> **【凝聚序参量】**
> 
> $$\zeta=\sqrt{\frac{n_0-n_{\text{ex}}(T,\mu=m)}{2m}}$$
>

## 临界温度 $T_c$

由于 $T\to0$，$n_{\text{ex}}\to0$，从而 $n_c=n_0$。存在一临界温度 $T_c$，s.t.

$$
n_0=n_{\text{ex}}(T=T_c,\mu=m)=\int\frac{d^3\vec k}{(2\pi)^3}\Big[\frac{1}{e^{(E_{\vec k}-m)/T_c}-1}-\frac{1}{e^{(E_{\vec k}+m)/T_c}-1}\Big].
$$

## 两种可计算极限（统计力学内容）

**在 ultra-relativistic limit 下**：$n_0\gg m^3$，$m\ll T_c$（静质量极小）。 从而 $E_{\vec k}\simeq|\vec k|$（超相对论色散关系），从而

$$
n_{\text{ex}}(T,\mu)=\frac{\mu T^2}{3}+\frac{\mu^3}{6\pi^2},
$$

> **【ultra-relativistic $T_c$】**
> 
> $$T_c=\sqrt{\frac{3n_0}{m}}$$
>

**在 non-relativistic limit 下**：$n_0\ll m^3$，$T_c\ll m$（静能很大，anti-particle 部分可略）。 从而 $E_{\vec k}\simeq m+|\vec k|^2/2m$，从而略去 anti-particle 部分后

$$
n_{\text{ex}}(T,m)\simeq\int_0^\infty\frac{4\pi k^2dk}{(2\pi)^3}\,\frac{1}{e^{(k^2/2m)/T}-1}=\Big(\frac{mT}{2\pi}\Big)^{3/2}\zeta\Big(\frac32\Big).
$$

从而得统计力学中的著名结论：

> **【non-relativistic $T_c$】**
> 
> $$T_c=\frac{2\pi}{m}\Big(\frac{n_0}{\zeta(\frac32)}\Big)^{2/3}$$
>

## 参考文献

1.  何联毅（Lianyi He）. Finite Temperature Field Theory（课程录像）. 清华大学; bilibili BV12b4y1t7Sg.
