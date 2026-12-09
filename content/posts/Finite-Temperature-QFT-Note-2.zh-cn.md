---
title: "😓有限温度量子场论笔记(2)｜虚时路径积分-中性标量场"
date: 2022-01-18T22:04:47+08:00
draft: false
math: true
tags: ["Finite-Temperature Field Theory", "Quantum Field Theory", "Path Integral", "Handwritten Notes"]
categories: ["Physics Notes"]
---

继续追番打卡——FTFT！  (๑•̀ㅂ•́) ✧

<!--more-->

本次内容是Lianyi He老师的第3、4、5次网课的内容

[Finite Temperature Field Theory L03_哔哩哔哩_bilibili](https://www.bilibili.com/video/BV11Y411x7KW)

本次内容在上次用canonical operator formalism和imaginary-time path integral formalism两种不同途径计算single harmonic oscillator（SHO）的配分函数的基础上，用两种途径计算了中性标量场（neutral scalar field）的配分函数，内容主要包括：

+ 场的路径积分的推广

+ 量纲问题以及路径积分的时空格点处理办法

+ 给conjugate field，即 $\pi$ 场的路径积分引入周期边条件，及其物理含义

+ 无量纲化后的路径积分计算：积分换元、Matsubara sum、divergent terms的处理

+ Remarks：看似复杂的path integral formalism、看似不必要的$\pi$ 场路径积分

最后来点预告，目前学到的SHO和中性标量场的配分函数，其中都未涉及守恒荷这个量，而在下一节，我们将处理complex scalar field，其中我们会encounter这一物理量，未完待续～

下面是笔记，跪求dl不吝赐教，ddw (*/ω＼*)

**手写原稿 PDF：**[ftqft_02_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/ftqft_02/ftqft_02_handwritten.pdf)

**LaTeX 排版 PDF：**[ftqft_02_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/ftqft_02/ftqft_02_latex.pdf)

> 原文发表于知乎：<https://zhuanlan.zhihu.com/p/459145961>

---

## 场的 Imaginary-Time Path Integral

作以下变换：(i) $\phi_i=\phi_f=\phi_0$；(ii) $t_f-t_i=-i\beta$，则 $[t_i,t_f]$ 变为 $[0,\beta]$ 虚时。 从而配分函数可用虚时路径积分获得，对应的

$$
\hat U(t_f,t_i)=e^{-i\hat H(t_f-t_i)}\ \longrightarrow\ e^{-\beta\hat K},
$$

$\hat U$：时间演化算符；$e^{-\beta\hat K}$：Gibbs Operator。

类似地来算 Partition Function（分为多段，$N\Delta\tau=\beta$）：

$$
\begin{aligned}
\mathcal Z&=\int\prod_{\vec x\in V}d\phi_0(\vec x)\,\langle\phi_0|e^{-\beta\hat H}|\phi_0\rangle\\
&=\int\prod_{\vec x\in V}d\phi_0(\vec x)\,\langle\phi_0|e^{-\Delta\tau\hat H}\cdots e^{-\Delta\tau\hat H}|\phi_0\rangle .
\end{aligned}
$$

在中间插入

$$
\int\prod_{\vec x\in V}d\phi_i(\vec x)\,|\phi_i\rangle\langle\phi_i|=\hat 1,\qquad
\int\prod_{\vec x\in V}\frac{d\pi_i(\vec x)}{2\pi}\,|\pi_i\rangle\langle\pi_i|=\hat 1 .
$$

从而

$$
\begin{aligned}
\langle\phi_0|e^{-\beta\hat H}|\phi_0\rangle
&=\int\Big[\prod_{i=1}^{N}\prod_{\vec x\in V}\frac{d\pi_i(\vec x)\,d\phi_i(\vec x)}{2\pi}\Big]\langle\phi_0|\phi_N\rangle\\
&\qquad\times\langle\phi_N|e^{-\Delta\tau\hat H}|\pi_N\rangle\langle\pi_N|\phi_{N-1}\rangle\cdots\langle\phi_1|e^{-\Delta\tau\hat H}|\pi_1\rangle\langle\pi_1|\phi_0\rangle ,
\end{aligned}
$$

$$
\begin{aligned}
\langle\phi_j|e^{-\Delta\tau\hat H}|\pi_j\rangle\langle\pi_j|\phi_{j-1}\rangle
&=\langle\phi_j|e^{-\Delta\tau H(\phi_j,\pi_j,\nabla\phi_j)+O(\Delta\tau^2)}|\pi_j\rangle\,e^{-i\int_V d\vec x\,\pi_j(\vec x)\phi_{j-1}(\vec x)}\\
&=\exp\Big\{\Delta\tau\int_V d\vec x\Big[i\pi_j\frac{\phi_j-\phi_{j-1}}{\Delta\tau}-\mathcal H(\phi_j,\pi_j,\nabla\phi_j)+O(\Delta\tau)\Big]\Big\}.
\end{aligned}
$$

于是

$$
\begin{aligned}
\mathcal Z=\lim_{N\to\infty}&\int\Big[\prod_{i=1}^{N}\prod_{\vec x\in V}\frac{d\pi_i(\vec x)}{2\pi}\Big]\Big[\prod_{i=0}^{N}\prod_{\vec x\in V}d\phi_i(\vec x)\Big]\delta[\phi_0-\phi_N]\\
&\times\exp\Big\{\sum_{j=1}^{N}\Delta\tau\int_V d\vec x\Big[i\pi_j\frac{\phi_j-\phi_{j-1}}{\Delta\tau}-\mathcal H(\phi_j,\pi_j,\nabla\phi_j)\Big]\Big\},
\end{aligned}
$$

其中 $\dfrac{\phi_j-\phi_{j-1}}{\Delta\tau}\to\partial_\tau\phi(\vec x,\tau)$。此处也有 PBC 条件 $\phi(\vec x,\beta)=\phi(\vec x,0)$。

continuum limit：

> **【场的虚时路径积分】**
> 
> $$\begin{aligned} \mathcal Z&=\int\mathcal D\phi(\vec x,\tau)\,\mathcal D\pi(\vec x,\tau)\;\delta[\phi_0-\phi_N]\\ &=\mathcal R\int\mathcal D\pi(\vec x,\tau)\int_{\text{periodic}}\mathcal D\phi(\vec x,\tau)\; \exp\Big\{\int_0^\beta d\tau\int_V d\vec x\,\big[\pi(\vec x,\tau)\,i\partial_\tau\phi(\vec x,\tau)-\mathcal H(\phi,\pi,\nabla\phi)\big]\Big\} \end{aligned}$$
>
> $\mathcal R$ 为 normalization coefficient。
>

$\int\mathcal D\phi$：对所有 $\phi(\vec x,\tau)$ path（bundle）求和；$\int\mathcal D\pi$：对所有 $\pi(\vec x,\tau)$ path（bundle）求和；指数中为虚时积分。 **$\int_V d\vec x$：将每个“指标”$\vec x$ 处的相位相加 $\to$ 振幅相乘。**

单个谐振子的推广便是 Harmonic scalar field，Lagrangian density 为

$$
\mathcal L_0=\frac12\partial_\mu\phi\,\partial^\mu\phi-\frac12m^2\phi^2 .
$$

## 量纲问题

imaginary-time formalism：$t\to-i\tau$，action $S=\int_0^\beta d\tau\int_V d^3\vec x\,\mathcal L_0\ \to$ dimensionless：

$$
[\tau]=[\vec x]=\mathrm{MeV}^{-1},\quad [\mathcal L_0]=\mathrm{MeV}^4,\quad [m]=[\partial_\mu]=\mathrm{MeV},
$$

$$
[\phi(\vec x,\tau)]=\mathrm{MeV},\quad [\pi]=[\partial\mathcal L_0/\partial\dot\phi]=\mathrm{MeV}^2 .
$$

## Normalization coeff. $\mathcal R$ 的确定

将 spacetime 离散化处理：

$$
\frac VT=\frac{L^3}{T}=(Ma)^3N\varepsilon ,
$$

将 $L$ 分为 $M$ 份，将虚时 $[0,\beta]$ 分为 $N$ 份。

![图 1](/posts/finite-temperature-qft-note-2/fig_1.png)

从而一个 grid point 可用一个 4-vector 表示：

$$
(\vec x,\tau)=(\vec n a,\ j\varepsilon),\qquad j=0,1,2,\dots,N,\qquad \vec n=(n_x,n_y,n_z),\quad n_i=0,1,2,\dots,M .
$$

此时连续函数变为定义在格点 $(\vec n,j)$ 上（格点离散化）：

$$
\begin{aligned}
\mathcal Z&=\mathcal R\int\mathcal D\pi(\vec x,\tau)\int_{\text{periodic}}\mathcal D\phi(\vec x,\tau)\,
\exp\Big\{\int_0^\beta d\tau\int_V d\vec x\,\big[\pi(\vec x,\tau)\,i\partial_\tau\phi(\vec x,\tau)-\mathcal H(\phi,\pi,\nabla\phi)\big]\Big\}\\
&=\mathcal R\int\Big[\prod_{j=1}^{N}\prod_{\vec n}\frac{d\pi_{j,\vec n}}{2\pi}\Big]\Big[\prod_{j=0}^{N}\prod_{\vec n}d\phi_{j,\vec n}\Big]
\delta^{(M^3)}(\phi_{0,\vec n}-\phi_{N,\vec n})\\
&\qquad\times\exp\Big\{\sum_{l=1}^{N}\varepsilon\sum_{\vec n}a^3\Big[i\pi_{l,\vec n}\frac{\phi_{l,\vec n}-\phi_{l-1,\vec n}}{\varepsilon}-\mathcal H_{l,\vec n}\Big]\Big\}.
\end{aligned}
$$

对于 free neutral scalar field：

$$
\mathcal H=\pi\dot\phi-\mathcal L_0=\frac12\pi^2+\frac12(\nabla\phi)^2+\frac{m^2}{2}\phi^2 ,
$$

对应的离散化版本为

$$
\mathcal H_{l,\vec n}=\frac12\pi_{l,\vec n}^2+\frac12\sum_{i=x,y,z}\Big(\frac{\phi_{l,\vec n}-\phi_{l,\vec n-\vec e_i}}{a}\Big)^2+\frac{m^2}{2}\phi_{l,\vec n}^2 .
$$

对于 $\pi_{l,\vec n}$ 的 Gaussian 积分，换元 $\pi'_{l,\vec n}=\pi_{l,\vec n}-i\dfrac{\phi_{l,\vec n}-\phi_{l-1,\vec n}}{\varepsilon}$（配平方），得

$$
\begin{aligned}
\mathcal Z_0=\mathcal R&\int\Big[\prod_{j=1}^{N}\prod_{\vec n}\frac{d\pi'_{j,\vec n}}{2\pi}\Big]\exp\Big(-\frac{\varepsilon a^3}{2}\sum_{l=1}^{N}\sum_{\vec n}\pi'^2_{l,\vec n}\Big)\\
&\times\int\Big[\prod_{j=0}^{N}\prod_{\vec n}d\phi_{j,\vec n}\Big]\delta^{(M^3)}(\phi_{0,\vec n}-\phi_{N,\vec n})\exp\Big\{-\frac12\sum_{l=1}^{N}\sum_{\vec n}W_{l,\vec n}\Big\},
\end{aligned}
$$

其中剩余项

$$
W_{l,\vec n}=\frac{a^3}{\varepsilon}(\phi_{l,\vec n}-\phi_{l-1,\vec n})^2+\varepsilon a\sum_{i=x,y,z}(\phi_{l,\vec n}-\phi_{l,\vec n-\vec e_i})^2+\varepsilon a^3m^2\phi_{l,\vec n}^2 .
$$

$\pi'$ 部分积分为 Gaussian 积分，结果为 $(2\pi\varepsilon a^3)^{-NM^3/2}$。

将 normalization factor $\mathcal R$ 分为 2 部分：$\mathcal R=\mathcal R_\pi\mathcal R_\phi$。 令 $\mathcal R_\pi=(2\pi\varepsilon a^3)^{NM^3/2}$（此处看到 grid 分割越多，$\mathcal R$ 迅速发散）， 可通过定义积分变量 $\pi''_{l,\vec n}=(2\pi\varepsilon a^3)^{1/2}\pi'_{l,\vec n}$ 来吸收 $\mathcal R_\pi$。

剩余部分（$j$：时间点，$\vec n$：空间点）：

$$
\mathcal Z_0=\mathcal R_\phi\int\Big[\prod_{j=0}^{N}\prod_{\vec n}d\phi_{j,\vec n}\Big]\delta^{(M^3)}(\phi_{0,\vec n}-\phi_{N,\vec n})\exp\Big\{-\frac12\sum_{l=1}^{N}\sum_{\vec n}W_{l,\vec n}\Big\}.
$$

对于 $\phi$ 场，$[\phi]=\mathrm{MeV}$，用 $a$、$\varepsilon$ 补偿其量纲有多种选择：$[\sqrt{a\varepsilon}]=[\sqrt{a^3/\varepsilon}]=\mathrm{MeV}^{-1}$。

我们通过调整 $\phi$ 的系数进行积分换元，s.t. $W$ 第一项系数变为 1：定义 $\phi'_{j,\vec n}=\sqrt{\dfrac{a^3}{\varepsilon}}\,\phi_{j,\vec n}$。 此时 $\mathcal R_\phi$ 仅依赖于体积 $V$ 而不依赖于温度 $T$：此时 $\ln\mathcal Z=\ln\mathcal R_\phi+\cdots$，**$\ln\mathcal R_\phi$ 与 $T$ 无关**。

$$
\mathcal Z_0=\mathcal R_\phi\Big(\frac{a^3}{\varepsilon}\Big)^{-NM^3/2}\int\Big[\prod_{j=0}^{N}\prod_{\vec n}d\phi'_{j,\vec n}\Big]\delta^{(M^3)}(\phi'_{0,\vec n}-\phi'_{N,\vec n})\exp\Big\{-\frac12\sum_{l=1}^{N}\sum_{\vec n}W_{l,\vec n}\Big\},
$$

**换元出现 $(a^3/\varepsilon)^{-(N+1)M^3/2}$**；改变 $\delta$ 函数自变量时会出现 $(a^3/\varepsilon)^{M^3/2}$，**得到无量纲的 $\delta$ 函数**。

$$
W_{l,\vec n}=(\phi'_{l,\vec n}-\phi'_{l-1,\vec n})^2+\sum_{i=x,y,z}\Big(\frac\varepsilon a\Big)^2(\phi'_{l,\vec n}-\phi'_{l,\vec n-\vec e_i})^2+\varepsilon^2m^2\phi'^2_{l,\vec n}.
$$

从而

$$
\mathcal R_\pi=(2\pi\varepsilon a^3)^{NM^3/2},\qquad \mathcal R_\phi=\Big(\frac{a^3}{2\pi\varepsilon}\Big)^{NM^3/2}
$$

（此处不是 $(a^3/\varepsilon)^{NM^3/2}$，而是加入了 $(2\pi)^{-NM^3/2}$，it’s for convenience），

> **【归一化系数】**
> 
> $$\mathcal R=\mathcal R_\pi\mathcal R_\phi=(a^3)^{NM^3}=\Big(\frac{L^3}{M^3}\Big)^{NM^3}=V^{NM^3}M^{-3NM^3},$$
>
> **确定与温度无关**；$M^{-3NM^3}$ thermodynamically irrelevant：仅取决于我们将空间切为多少块，可以 neglect。 $NM^3$ 为 total grid point number。定义 $F=\lim_{N,M\to\infty}NM^3$，则可写为 $\mathcal R\propto V^F$。
>

发现自由场的 Imaginary-time path integral 计算困难，但它在相互作用情形好用；剩余自由场可用 path integral，也可以用正则量子化形式计算。

## $\pi$ 场的积分

$\pi$ 场（canonically conjugated field）没有 PBC 限制。Review of $\pi$-field integral：

$$
\int\Big[\prod_{j=1}^{N}\prod_{\vec n}\frac{d\pi_{j,\vec n}}{2\pi}\Big](\cdots)\qquad\text{是从 }j=1\text{ 开始}.
$$

可以插入以下 identity：

$$
1=\int\Big[\prod_{\vec n}d\pi_{0,\vec n}\Big]\delta^{(M^3)}(\pi_{0,\vec n}-\pi_{N,\vec n}),
$$

**原本对 $\pi(\tau=0)$ 无限制**；选择 $\pi(\tau=0)$ 场与 $\pi(\tau=\beta)$ 场一样，从而 $\pi$ 场也引入 PBC。从而

$$
\int\Big[\prod_{j=1}^{N}\prod_{\vec n}\frac{d\pi_{j,\vec n}}{2\pi}\Big]
=(2\pi)^{M^3}\int\Big[\prod_{j=0}^{N}\prod_{\vec n}\frac{d\pi_{j,\vec n}}{2\pi}\Big]\delta^{(M^3)}(\pi_{0,\vec n}-\pi_{N,\vec n})
\equiv\int_{\text{periodic}}\mathcal D[\pi(\vec x,\tau)],
$$

$(2\pi)^{M^3}$：thermodynamically irrelevant。现在可以重写 $\mathcal Z$ 的 imaginary-time path integral 的形式：

> **【虚时路径积分（$\phi$、$\pi$ 均为周期场）】**
> 
> $$\mathcal Z=\mathcal R\int_{\text{PBC}}\mathcal D[\phi(\vec x,\tau)]\int_{\text{PBC}}\mathcal D[\pi(\vec x,\tau)]\times \exp\Big\{\int_0^\beta d\tau\int_V d\vec x\,\big[i\pi\partial_\tau\phi-\mathcal H\big]\Big\}$$
>
> PBC：所有 $\phi(\vec x,\tau=0)=\phi(\vec x,\tau=\beta)$ 的周期场；所有 $\pi(\vec x,\tau=0)=\pi(\vec x,\tau=\beta)$ 的周期场。
>

**Why $\pi$-field with PBC?** 正如之前所说的，$\int\big[\prod_{j=1}^{N}\prod_{\vec n}\frac{d\pi_{j,\vec n}}{2\pi}\big](\cdots)$ 是从 $j=1$ 开始。 在 continuum limit 下，这代表 $\pi(\vec x,\tau)$ 仅在 $\tau\in(0,\beta]$ 有定义。 此处加一个 $\pi(\vec x,\tau=0)$（并令它与 $\pi(\tau=\beta)$ 相同，从而为 PBC）是为了方便表示，加任何 $\pi(\vec x,\tau=0)$ 不影响 $\int\big[\prod_{j=1}^{N}\prod_{\vec n}\frac{d\pi_{j,\vec n}}{2\pi}\big](\cdots)$， **仅影响进一步改写为 $\int\big[\prod_{j=0}^{N}\prod_{\vec n}\frac{d\pi_{j,\vec n}}{2\pi}\big](\cdots)$ 的具体结果。**

$\pi$ 的有效定义仅在

![图 2](/posts/finite-temperature-qft-note-2/fig_2.png)

现在通过离散的讨论，将测度修到 divergent $\mathcal R$（$\mathcal R\propto V^F$）上，而此 $\mathcal R$ 与 thermodynamics 无关，之后不再考虑<strong>（数学上不严格）</strong>。

## Back to non-interacting neutral scalar field

Hamiltonian density：

$$
\mathcal H=\mathcal H_0=\frac12\pi^2+\frac12(\nabla\phi)^2+\frac{m^2}{2}\phi^2 .
$$

shift $\pi'=\pi-i\partial_\tau\phi$，来考察路径积分的指数项：

$$
\begin{aligned}
i\pi\partial_\tau\phi-\mathcal H_0&=-\frac12\pi'^2+\frac12\big[(i\partial_\tau\phi)^2-(\nabla\phi)^2-m^2\phi^2\big]\\
&=-\frac12\pi'^2-\frac12\big[(\partial_\tau\phi)^2+(\nabla\phi)^2+m^2\phi^2\big],
\end{aligned}
$$

**$-\frac12\pi'^2$ 仅为与热力学无关的 Gaussian 积分**；$\frac12[(i\partial_\tau\phi)^2-(\nabla\phi)^2-m^2\phi^2]$ 为实际有效 Lagrangian。

Lagrangian 可写成 Euclidean 形式：

$$
\mathcal L_M=\frac12\big[(\partial_t\phi)^2-(\nabla\phi)^2-m^2\phi^2\big]
\ \xrightarrow{\ \partial_t\to i\partial_\tau,\ \text{并取负值}\ }\
\mathcal L_E=\frac12\big[(\partial_\tau\phi)^2+(\nabla\phi)^2+m^2\phi^2\big].
$$

> \(i\) Carry out a Wick rotation, denoting $\tau\equiv it$.  
> (ii) Introduce $\mathcal L_E=-\mathcal L_M(\tau\equiv it)=\frac m2\big(\frac{dx}{d\tau}\big)^2+V(x)$.  
> (iii) Restrict $\tau$ to the interval $(0,\beta\hbar)$.  
> (iv) Require periodicity of $x(\tau)$, i.e., $x(\beta\hbar)=x(0)$.

从而

$$
\mathcal Z=\mathcal R\int_{\text{PBC}}\mathcal D\pi\,e^{-\frac12\int_X\pi^2}\int_{\text{PBC}}\mathcal D\phi\,e^{-\int_X\mathcal L_E},\qquad
\int_X\equiv\int_0^\beta d\tau\int_V d^3\vec x\ \ \text{（代表 spacetime integral）}.
$$

2 部分均为 Gaussian integral，可计算。

## 计算 free scalar field 的 $\mathcal Z$

先对 $\phi$、$\pi$ 场作 Fourier Transform：

$$
\begin{cases}
\phi(\vec x,\tau)=\sqrt{\dfrac\beta V}\displaystyle\sum_{n=-\infty}^{+\infty}\sum_{\vec k}e^{i\omega_n\tau+i\vec k\cdot\vec x}\,\tilde\phi(\omega_n,\vec k),\\[3mm]
\pi(\vec x,\tau)=\sqrt{\dfrac1{\beta V}}\displaystyle\sum_{n=-\infty}^{+\infty}\sum_{\vec k}e^{i\omega_n\tau+i\vec k\cdot\vec x}\,\tilde\pi(\omega_n,\vec k),
\end{cases}
\qquad \omega_n=\frac{2\pi n}{\beta}\ \ \text{（Boson Matsubara mode）}.
$$

$\sum_n$：$[0,\beta]$ PBC 导致的 FT；**$\sum_{\vec k}$：对空间的 FT，有限空间则为 $\sum_{\vec k}$，无限则为 $\int d^3k$**。 对于 Fermion 会变成 $(2n+1)\pi/\beta$，因为有反周期 a-PBC。

$\tilde\phi$、$\tilde\pi$ 均为 dimensionless，因为 $\big[\sqrt{\beta/V}\big]=\mathrm{MeV}$，$\big[\sqrt{1/(\beta V)}\big]=\mathrm{MeV}^2$ （格点上分别为 $\sqrt{N\varepsilon/(M^3a^3)}$、$\sqrt{1/(N\varepsilon M^3a^3)}$）。 则换到 FT 后的 variable，此时出现 $V^{-F}$ factor，which compensates the $\mathcal R$。

若体系在有限 box 中，$V=L^3$，$\vec k$ 也是离散化的：

$$
\vec k=\frac{2\pi\vec n}{L},\quad \vec n=(n_x,n_y,n_z),\qquad \sum_{\vec k}\to V\int\frac{d^3\vec k}{(2\pi)^3}\ \ \text{（在热力学极限下化为积分）}.
$$

**Notations.**

$$
K^\mu=(k_0,\vec k),\quad k_0=-i\omega_n;\qquad X^\mu=(x_0,\vec x),\quad x_0\equiv-i\tau;
$$

$$
\omega_n\tau+\vec k\cdot\vec x=-k_0x_0+\vec k\cdot\vec x=-K_\mu X^\mu\equiv-K\cdot X\qquad(\text{Minkowski 内积}).
$$

进一步记求和为：

$$
\sum_{n=-\infty}^{+\infty}\sum_{\vec k}\equiv\sum_K,\qquad \phi(\tau,\vec x)\equiv\phi(X),\qquad \tilde\phi(\omega_n,\vec k)\equiv\phi_K,\qquad \tilde\pi(\omega_n,\vec k)\equiv\pi_K .
$$

从而在以上 notation 下，Fourier Transform 可写成

$$
\phi(X)=\sqrt{\frac\beta V}\sum_Ke^{-iK\cdot X}\phi_K,\qquad \pi(X)=\sqrt{\frac1{\beta V}}\sum_Ke^{-iK\cdot X}\pi_K .
$$

对应的 **orthogonal relation**（$q_0=-i\omega_m$，$\vec q=2\pi\vec m/L$）：

$$
\int_Xe^{-i(K+Q)\cdot X}=\int_0^\beta d\tau\,e^{i(\omega_n+\omega_m)\tau}\int_Vd^3\vec x\,e^{i(\vec k+\vec q)\cdot\vec x}
=\beta V\,\delta_{n,-m}\,\delta^{(3)}_{\vec n,-\vec m}=\beta V\,\delta^{(4)}_{K,-Q}.
$$

**completeness relation.** 利用等式：

$$
\sum_{n=-\infty}^{+\infty}e^{i\omega_n\tau}=\beta\sum_{m=-\infty}^{+\infty}\delta(\tau-m\beta),\qquad
\sum_{\vec k}e^{i\vec k\cdot\vec x}\to V\int\frac{d^3\vec k}{(2\pi)^3}e^{i\vec k\cdot\vec x}=V\delta^{(3)}(\vec x),
$$

从而结合两式我们得到

$$
\sum_Ke^{-iK\cdot X}=\beta V\,\delta^{(3)}(\vec x)\sum_{m=-\infty}^{+\infty}\delta(\tau-m\beta).
$$

## 指数中积分的计算

$$
\mathcal Z=\mathcal R\int_{\text{PBC}}\mathcal D\pi\,e^{-\frac12\int_X\pi^2}\int_{\text{PBC}}\mathcal D\phi\,e^{-\int_X\mathcal L_E}.
$$

将 $\pi$ Fourier 展开：

$$
\begin{aligned}
-\frac12\int_X\pi^2(X)&=-\frac{1}{2\beta V}\sum_K\sum_Q\pi_K\pi_Q\int_Xe^{-i(K+Q)\cdot X}
=-\frac{1}{2\beta V}\sum_K\sum_Q\pi_K\pi_Q\,\beta V\,\delta^{(4)}_{K,-Q}\\
&=-\frac12\sum_K\pi_K\pi_{-K},
\end{aligned}
$$

即单个谐振子情形时，用 Matsubara mode 来求内积的推广。

$-\int_X\mathcal L_E$ 类似展开，其中 $\mathcal L_E=\frac12\big[(\partial_\tau\phi)^2+(\nabla\phi)^2+m^2\phi^2\big]$：

$$
\begin{aligned}
-\int_X\mathcal L_E&=-\frac{\beta}{2V}\sum_K\sum_Q(K\cdot Q+m^2)\phi_K\phi_Q\int_Xe^{-i(K+Q)\cdot X}\\
&=-\frac{\beta}{2V}\sum_K\sum_Q(K\cdot Q+m^2)\phi_K\phi_Q\,\beta V\,\delta^{(4)}_{K,-Q}\\
&=-\frac12\sum_K\beta^2(m^2-K^2)\phi_K\phi_{-K}=-\frac12\sum_K\beta^2\mathcal D_0^{-1}(K)|\phi_K|^2 .
\end{aligned}
$$

> **【Euclidean / thermal propagator $\mathcal D_0(K)$】**
> 
> $$\mathcal D_0^{-1}(K)\equiv m^2-K^2=m^2+\vec k^2+\omega_n^2=\omega_n^2+E_k^2$$
>
> 在 $K$ 空间似乎可以直接写为标量的逆，而在 $X$ 空间不行。
>

## $\mathcal Z$ 的积分换元

再利用 $\phi(X)$、$\pi(X)$ 为实数的事实：

$$
\phi_K^*=\phi_{-K},\quad \pi_K^*=\pi_{-K};
$$

$$
\mathrm{Re}\,\phi_{-K}=\mathrm{Re}\,\phi_K,\ \ \mathrm{Im}\,\phi_{-K}=-\mathrm{Im}\,\phi_K,\qquad
\mathrm{Re}\,\pi_{-K}=\mathrm{Re}\,\pi_K,\ \ \mathrm{Im}\,\pi_{-K}=-\mathrm{Im}\,\pi_K ,
$$

从而仅有一半的 Fourier mode 是独立的：

1.  $\tilde\phi(\omega_n,k_x,k_y,k_z)$ with $n\ge1$；

2.  $\tilde\phi(0,k_x,k_y,k_z)$ with $k_x>0$；

3.  $\tilde\phi(0,0,k_y,k_z)$ with $k_y>0$；

4.  $\tilde\phi(0,0,0,k_z)$ with $k_z>0$。

$\Rightarrow$ 定义为 $K>0$，从而也可定义 $K<0$；$K>0$、$K=0$、$K<0$ 完全覆盖 $K$ 空间。

类似单个谐振子，现在积分换元：

$$
\mathcal R\,\mathcal D\pi\,\mathcal D\phi=\mathcal R\,\mathcal J\,d\pi_0\,d\phi_0\prod_{K>0}d(\mathrm{Re}\,\pi_K)\,d(\mathrm{Im}\,\pi_K)\,d(\mathrm{Re}\,\phi_K)\,d(\mathrm{Im}\,\phi_K),
$$

$$
\mathcal J=\Big(\sqrt{\frac1{\beta V}}\Big)^F\Big(\sqrt{\frac\beta V}\Big)^F\mathcal J'=\frac{1}{V^F}\mathcal J',\qquad\text{}\mathcal J'\text{：Jacobian 的无量纲部分}.
$$

从而 $\mathcal R\mathcal J=C\mathcal J'$。就像 SHO 中那样，此 very divergent value 无法直接计算。

## 外部大积分 $\pi$ 场部分的计算

$$
\begin{aligned}
&\int d\pi_0\prod_{K>0}d\,\mathrm{Re}\,\pi_K\,d\,\mathrm{Im}\,\pi_K\,e^{-\frac12\sum_K|\pi_K|^2}\\
&=\int d\pi_0\,e^{-\pi_0^2/2}\int\prod_{K>0}d\,\mathrm{Re}\,\pi_K\,d\,\mathrm{Im}\,\pi_K\,e^{-\sum_{K>0}[(\mathrm{Re}\,\pi_K)^2+(\mathrm{Im}\,\pi_K)^2]}
=\sqrt{2\pi}\prod_{K>0}\pi\equiv Q ,
\end{aligned}
$$

$Q$ is very divergent.

## 外部大积分 $\phi$ 场部分的计算

Using the fact $\mathcal D_0^{-1}(-K)=\mathcal D_0^{-1}(K)$，可将（$K>0$ 部分与 $K<0$ 部分与 $\frac12$ coeff 相消）

$$
\begin{aligned}
&\int d\phi_0\prod_{K>0}d\,\mathrm{Re}\,\phi_K\,d\,\mathrm{Im}\,\phi_K\,e^{-\frac12\sum_K\beta^2\mathcal D_0^{-1}(K)|\phi_K|^2}\\
&=\int d\phi_0\,e^{-\frac12\beta^2m^2\phi_0^2}\prod_{K>0}\int d\,\mathrm{Re}\,\phi_K\,d\,\mathrm{Im}\,\phi_K\,
e^{-\beta^2\mathcal D_0^{-1}(K)[(\mathrm{Re}\,\phi_K)^2+(\mathrm{Im}\,\phi_K)^2]}\\
&=\frac{\sqrt{2\pi}}{\beta m}\prod_{K>0}\pi\big[\beta^2\mathcal D_0^{-1}(K)\big]^{-1}\qquad\text{（作 Gaussian 积分）}\\
&=Q\prod_{K}\big[\beta^2\mathcal D_0^{-1}(K)\big]^{-1/2}=Q\big[\det\nolimits_K(\beta^2\mathcal D_0^{-1})\big]^{-1/2}.
\end{aligned}
$$

则在取对数时（我们略去 $\ln Q$ 这些 very divergent 且与热力学无关的项）：

> **【自由标量场】**
> 
> $$\ln\mathcal Z_0=-\frac12\ln\det\nolimits_K(\beta^2\mathcal D_0^{-1})=-\frac12\mathrm{Tr}_K\ln(\beta^2\mathcal D_0^{-1})=-\frac12\sum_K\ln\big[\beta^2\mathcal D_0^{-1}(K)\big]$$
>

## $\sum_K$ 中 Matsubara sum 的计算 (1)

$\sum_n$ 代表对所有 $\omega_n$ 求和 $\to$ Matsubara sum，可以解析计算。由于 $\omega_n=2\pi n/\beta$，

$$
\frac12\sum_n\ln\big[\beta^2\mathcal D_0^{-1}(K)\big]=\frac12\sum_n\ln\big[\beta^2(\omega_n^2+E_k^2)\big]=\frac12\sum_n\ln\big[(2\pi n)^2+\beta^2E_k^2\big],
$$

$$
\ln\big[(2\pi n)^2+\beta^2E_k^2\big]=2\int_1^{\beta E_k}dx\,\frac{x}{(2\pi n)^2+x^2}+\ln\big[(2\pi n)^2+1\big].
$$

$\sum_n\ln[(2\pi n)^2+1]$ 给 $\ln\mathcal Z_0$ 贡献热力学无关的 divergent value，则**仅关注第 1 项来进行我们的解析求 Matsubara sum**：

$$
\int_1^{\beta E_k}dx\,x\sum_{n=-\infty}^{+\infty}\frac{1}{(2\pi n)^2+x^2}.
$$

从而（$n=0$ 项与 $\pm n$ 项）

$$
\begin{aligned}
\sum_{n=-\infty}^{+\infty}\frac{1}{(2\pi n)^2+x^2}&=\frac1{x^2}+2\sum_{n=1}^{\infty}\frac{1}{(2\pi n)^2+x^2}
=\frac1{x^2}+\frac{1}{2\pi^2}\sum_{n=1}^{\infty}\frac{1}{n^2+(x/2\pi)^2}\\
&=\frac1{x^2}+\frac{1}{2\pi^2}\Big[\frac{\pi^2}{x}\coth\Big(\frac x2\Big)-\frac{2\pi^2}{x^2}\Big]
=\frac1x\Big(\frac12+\frac{1}{e^x-1}\Big),
\end{aligned}
$$

利用等式 $\displaystyle\sum_{n=1}^{\infty}\frac{1}{n^2+x^2}=\frac{\pi}{2x}\coth(\pi x)-\frac{1}{2x^2}$。

## $\sum_K$ 中 Matsubara sum 的计算 (2)：利用留数定理

$$
\sum_{n=-\infty}^{+\infty}\frac{1}{(2\pi n)^2+x^2}=\frac{1}{\beta^2}\sum_{n=-\infty}^{+\infty}\frac{1}{(xT)^2-k_0^2}\equiv T\sum_{n=-\infty}^{+\infty}f(k_0=-i\omega_n)\qquad(k_0=-i\omega_n),
$$

$f(k_0)=\dfrac{T}{(xT)^2-k_0^2}$ 为定义在 $k_0$ 复平面上的函数。可以证明：

$$
\sum_{n=-\infty}^{+\infty}f(k_0=-i\omega_n)=\frac{1}{2\pi i}\oint_Cdk_0\,f(k_0)\,\frac{1}{2T}\coth\frac{k_0}{2T},
$$

$C$ 围道如下图所示：

![图 3](/posts/finite-temperature-qft-note-2/fig_3.png)

*证明.* $\coth\dfrac{k_0}{2T}=\dfrac{e^{k_0/T}+1}{e^{k_0/T}-1}$，可见 $k_0=-i\omega_n=-i(2n\pi T)$ 均为极点，**而 $f(k_0)$ 在此极点邻域均解析**。由留数定理：

$$
\begin{aligned}
\frac{1}{2\pi i}\oint_Cdk_0\,f(k_0)\frac1{2T}\coth\frac{k_0}{2T}
&=\sum_{\text{极点 }k_0}\mathrm{Res}\Big\{f(k_0)\frac1{2T}\coth\frac{k_0}{2T}\Big\}
=\sum_{\text{极点 }k_0}\frac{f(k_0)}{\frac{d}{dk}\Big[\big(\frac1{2T}\coth\frac{k}{2T}\big)^{-1}\Big]\Big|_{k_0}}\\
&=\sum_{n=-\infty}^{+\infty}f(k_0=-i\omega_n)\,\frac{1}{2T}\,\frac{e^{-i\omega_n/T}+1}{\frac1Te^{-i\omega_n/T}}
=\sum_{n=-\infty}^{+\infty}f(k_0=-i\omega_n).
\end{aligned}
$$

$\square$

我们想求的是 $\sum_nf(k_0=-i\omega_n)$，则要求围道积分。 由于除以上极点外 $f(k_0)\frac1{2T}\coth\frac{k_0}{2T}$ 均解析，我们可以调整 contour $C$ as：

![图 4](/posts/finite-temperature-qft-note-2/fig_4.png)

**这不影响 $C$ 中包含的极点，则围道积分值不变。**

右侧 $\uparrow$：

$$
\frac12\coth\frac{k_0}{2T}=\frac12\,\frac{e^{k_0/T}+1}{e^{k_0/T}-1}=\frac12+\frac{1}{e^{k_0/T}-1}\qquad\text{（由于 $\mathrm{Re}(k_0)>0$，分母 $>0$）};
$$

左侧 $\downarrow$：类似有

$$
\frac12\coth\frac{k_0}{2T}=-\frac12+\frac{1}{1-e^{-k_0/T}} .
$$

则（**利用上述等式**）

$$
\begin{aligned}
\sum_{n=-\infty}^{+\infty}f(k_0=-i\omega_n)
&=\frac{1}{2\pi i}\int_{-i\infty+\delta}^{i\infty+\delta}dk_0\,f(k_0)\frac{1}{2T}\coth\frac{k_0}{2T}
+\frac{1}{2\pi i}\int_{i\infty-\delta}^{-i\infty-\delta}dk_0\,f(k_0)\frac{1}{2T}\coth\frac{k_0}{2T}\\
&=\frac{1}{2\pi i}\int_{-i\infty+\delta}^{i\infty+\delta}dk_0\,f(k_0)\frac1T\Big(\frac12+\frac{1}{e^{k_0/T}-1}\Big)\\
&\quad+\frac{1}{2\pi i}\int_{i\infty-\delta}^{-i\infty-\delta}dk_0\,f(k_0)\frac1T\Big(-\frac12+\frac{1}{1-e^{-k_0/T}}\Big).
\end{aligned}
$$

仅对第 2 项作变量代换 $k_0\to-k_0$：

$$
\begin{aligned}
&=\frac{1}{2\pi i}\int_{-i\infty+\delta}^{i\infty+\delta}dk_0\,f(k_0)\frac1T\Big(\frac12+\frac{1}{e^{k_0/T}-1}\Big)
+\frac{1}{2\pi i}\int_{-i\infty+\delta}^{i\infty+\delta}dk_0\,f(-k_0)\frac1T\Big(\frac12+\frac{1}{e^{k_0/T}-1}\Big)\\
&=\frac{1}{2\pi i}\int_{-i\infty+\delta}^{i\infty+\delta}dk_0\,\big[f(k_0)+f(-k_0)\big]\frac1T\Big[\frac12+\frac{1}{e^{k_0/T}-1}\Big]
\qquad\text{（利用 }f(-k_0)=f(k_0)\text{）}.
\end{aligned}
$$

$f(k_0)$ 在 $k_0^\pm=\pm xT$ 处为极点；将 $\int_{-i\infty+\delta}^{i\infty+\delta}dk_0$ 变为右侧围道积分：

![图 5](/posts/finite-temperature-qft-note-2/fig_5.png)

则

$$
\begin{aligned}
\sum_{n=-\infty}^{+\infty}f(k_0=-i\omega_n)&=\frac1T\,\frac{1}{2\pi i}\oint_Cdk_0\,2f(k_0)\Big(\frac12+\frac{1}{e^{k_0/T}-1}\Big)\\
&=-\frac1T\,\mathrm{Res}\Big\{2f(k_0)\Big(\frac12+\frac{1}{e^{k_0/T}-1}\Big)\Big\}\Big|_{k_0=+xT}\\
&=-\frac1T\lim_{k_0\to+xT}(k_0-xT)\,2f(k_0)\Big(\frac12+\frac{1}{e^{k_0/T}-1}\Big)=\frac{1}{xT}\Big(\frac12+\frac{1}{e^x-1}\Big),
\end{aligned}
$$

**可以用新的极点 & 留数定理从而得，“$-$”来自围道方向。**

## 完成剩下的 Matsubara sum 以及 $\sum_K=\sum_n\sum_{\vec k}$

综上计算，我们得 $\ln\mathcal Z_0=-\frac12\sum_K\ln[\beta^2\mathcal D_0^{-1}(K)]$ 中的 Matsubara sum，即对 Matsubara freq. $\omega_n$ 求和的部分：

$$
\frac12\sum_n\ln\big[\beta^2\mathcal D_0^{-1}(K)\big]=\int_1^{\beta E_k}dx\Big(\frac12+\frac{1}{e^x-1}\Big)+\frac12\sum_n\ln\big((2\pi n)^2+1\big),
$$

后一项：与热力学无关的 divergent part。

$$
\int_1^{\beta E_k}dx\Big(\frac12+\frac{1}{e^x-1}\Big)=\Big[\frac x2+\ln(1-e^{-x})\Big]_1^{\beta E_k}
=\frac{\beta E_k}{2}+\ln(1-e^{-\beta E_k})-\Big(\frac12+\ln(1-e^{-1})\Big).
$$

从而再加入 $\sum_{\vec k}$ 部分以完成 $\sum_K$：

$$
\begin{aligned}
\ln\mathcal Z_0&=-\frac12\sum_K\ln\big[\beta^2\mathcal D_0^{-1}(K)\big]\\
&=-\sum_{\vec k}\Big[\frac{\beta E_k}{2}+\ln(1-e^{-\beta E_k})\Big]
\underbrace{-\frac12\sum_{\vec k}\sum_n\ln\big[(2\pi n)^2+1\big]+\sum_{\vec k}\Big[\frac12+\ln(1-e^{-1})\Big]}_{\text{very divergent 热力学无关项}}.
\end{aligned}
$$

## 与正则量子化结果的比对

我们回忆：我们用 canonical 的 operator formalism 已计算过一次 $\mathcal Z_0$（不同 $\vec k$ 对应一个谐振子 mode），得到

$$
\mathcal Z_0=\prod_{\vec k}\sum_{n_{\vec k}=0}^{\infty}\langle n_{\vec k}|e^{-\beta\hat H_{\vec k}}|n_{\vec k}\rangle=\prod_{\vec k}\frac{e^{-\beta E_k/2}}{1-e^{-\beta E_k}},
$$

which leads to

$$
\ln\mathcal Z_0=-\sum_{\vec k}\Big[\frac{\beta E_k}{2}+\ln\big(1-e^{-\beta E_k}\big)\Big].
$$

而 Imaginary-Time Path Integral 求出的 $\ln\mathcal Z_0$ 为

$$
\ln\mathcal Z_0=-\sum_{\vec k}\Big[\frac{\beta E_k}{2}+\ln(1-e^{-\beta E_k})\Big]+(\text{very divergent 热力学无关项}),
$$

发现确实一致！不过 divergent terms 在巨势 $\Omega=-T\ln\mathcal Z_0$ 中仍有贡献。

## Divergent Terms

定义

$$
\mathcal A=-\frac12\sum_{\vec k}\sum_n\ln\big[(2\pi n)^2+1\big],\qquad \mathcal B=\sum_{\vec k}\Big[\frac12+\ln(1-e^{-1})\Big],
$$

则不 drop out 所有 divergent term 的 partition function 为

$$
\mathcal Z_0=\underbrace{\mathcal R\mathcal JQ^2e^{\mathcal A+\mathcal B}}_{\text{pre-factor}}\prod_{\vec k}\exp\Big\{-\Big[\frac{\beta E_k}{2}+\ln(1-e^{-\beta E_k})\Big]\Big\}.
$$

**下面来证明这项为 1**（称其为 pre-factor）。

从单个谐振子出发：

$$
\begin{aligned}
\mathcal Z_{\mathrm{HO}}&=\frac{1}{\beta\omega}\prod_{n=1}^{\infty}\frac{\omega_n^2}{\omega_n^2+\omega^2}
=\frac1\beta\prod_{n=-\infty}^{+\infty}(\omega_n^2+\omega^2)^{-1/2}\prod_{n'=-\infty}^{+\infty}(\omega_{n'}^2)^{1/2}
\qquad\text{（$n'$ 不加入 $n'=0$）}\\
&=\exp\Big\{-\Big[\frac{\beta\omega}{2}+\ln(1-e^{-\beta\omega})\Big]\Big\}.
\end{aligned}
$$

推广到 free scalar field：$\omega\leftrightarrow E_{\vec k}=\sqrt{\vec k^2+m^2}$，每个 $\vec k$ 均为一个 mode：

$$
\mathcal Z_0=\prod_{\vec k}\Big[\frac1\beta\prod_{n=-\infty}^{+\infty}(\omega_n^2+E_{\vec k}^2)^{-1/2}\prod_{n'=-\infty}^{+\infty}(\omega_{n'}^2)^{1/2}\Big]
=\prod_{\vec k}\exp\Big\{-\Big[\frac{\beta E_{\vec k}}{2}+\ln(1-e^{-\beta E_{\vec k}})\Big]\Big\}.
$$

与之前式子对比，则 pre-factor $=1$。

## free scalar field 的压强 & vacuum energy

热力学极限下，$\sum_{\vec k}$ 变为积分 $V\int\frac{d^3k}{(2\pi)^3}$。

> **【自由标量场的巨势与压强】**
> 
> $$\text{巨势}\quad \Omega_0=-T\ln\mathcal Z_0=V\int\frac{d^3\vec k}{(2\pi)^3}\Big[\frac{E_{\vec k}}{2}+T\ln\big(1-e^{-E_{\vec k}/T}\big)\Big],$$
> 
> $$\text{由 }\Omega_0=-pV,\quad \text{压强}\quad p=-\int\frac{d^3\vec k}{(2\pi)^3}\Big[\frac{E_{\vec k}}{2}+T\ln\big(1-e^{-E_{\vec k}/T}\big)\Big].$$
>

$E_{\vec k}/2$ 项：发现此项与 $T$ 无关且发散，giving a $-\infty$ contribution $\to$ 对应 vacuum energy。 **$T\ln(1-e^{-E_{\vec k}/T})$：与 $T$ 相关的压强部分。**

## Remarks

<strong>$\blacktriangle$ The </strong>Seemingly<strong> Difficulty of Path Integral Formalism.</strong> 对 non-interacting free scalar field 的配分函数 $\mathcal Z_0$ 的计算： path integral formalism 困难，遇到大量 divergence；**canonical operator formalism simple!**

但加入 interaction 后，$S=S_{\text{non-interacting}}+S_{\text{interaction}}=S_0+S_I$，可以用 Perturbation Theory （将 interaction Action 视为微扰，作用于 Path integral 的振幅相位）：

$$
\mathcal Z=\sum_{n=0}^{\infty}\frac1{n!}\int\mathcal D\phi\,\big(S_I[\phi]\big)^ne^{S_0[\phi]}
=\mathcal Z_0\sum_{n=0}^{\infty}\frac1{n!}\,\frac{\int\mathcal D\phi\,(S_I[\phi])^ne^{S_0[\phi]}}{\int\mathcal D\phi\,e^{S_0[\phi]}} .
$$

从而 $\mathcal Z_0$ 仅为 0-th order approximation，怎么算都好；而我们关心的 higher order perturbation 仍用 Path integral 求解，而且不再 encounter $\mathcal Z_0$ 的计算。

<strong>$\blacktriangle$ The </strong>seemingly<strong> irrelevant part of $\pi$-field path integral.</strong> 由于对 $\pi(X)$ 场的 Path Integral 仅贡献常数，可以把 $\mathcal Z_0$ 分为 2 部分：

$$
\mathcal Z_0=\mathcal Z_\pi\mathcal Z_\phi,\qquad \mathcal Z_\phi=\int_{\text{PBC}}\mathcal D\phi\,\exp\Big(-\int_X\mathcal L_E[\phi]\Big),
$$

之后可仅关注 $\phi$ 场部分，仅此部分与热力学相关。 若体系有守恒荷，且 $N$ 与 $\pi$ 有关，则存在化学势 $\mu$，会使此表达式有修正。

## 参考文献

1.  何联毅（Lianyi He）. Finite Temperature Field Theory（课程录像）. 清华大学; bilibili BV12b4y1t7Sg.
