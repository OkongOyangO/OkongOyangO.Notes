---
title: "😩有限温度量子场论笔记(7)｜Resummation与Hard Thermal Loop近似"
date: 2022-05-08T22:31:36+08:00
draft: false
math: true
tags: ["Finite-Temperature Field Theory", "Quantum Field Theory", "Path Integral", "Handwritten Notes"]
categories: ["Physics Notes"]
---

本次的内容是Lianyi He老师的有限温度量子场论第四章的内容，主要包括Resummation和Hard Thermal Loop Approximation。

<!--more-->

Resummation处理了naive perturbation theory中Matsumara零模部分的红外发散（Infrared Divergence, IR Divergence）问题，具体方法是将所有的One-Loop部分重新求和，得到自能部分能给出足够解决发散的thermal mass。

但上述方法在Hot QED/QCD系统中的计算过于复杂，对于高温（或高密度）情况，我们可以做Hard Thermal Loop，具体而言，只考虑比温度T小一个量级的external momentum和与T一个量级的loop momentum，此方法事实上可以与Kinetic Theory导出一样的结果，这说明HTL近似一定程度上是一种准经典近似。

**手写原稿 PDF：**[ftqft_07_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/ftqft_07/ftqft_07_handwritten.pdf)

**LaTeX 排版 PDF：**[ftqft_07_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/ftqft_07/ftqft_07_latex.pdf)

> 原文发表于知乎：<https://zhuanlan.zhihu.com/p/511268052>

---

## Chap 4. Resummation & Hard Thermal Loop

IR divergence $\Rightarrow$ naive perturbation theory breaks down  
e.g. Massless $\phi^4$ theory 2 阶项为 $O(\lambda^{3/2})$  
**硬热圈**（Hard Thermal Loop, HTL） $\Rightarrow$ two- or higher-point functions at high temperature.

## 4.1　Massless $\phi^4$ theory

$O(\lambda^2)$ contribution in $\phi^4$ theory：

![图 1](/posts/finite-temperature-qft-note-7/fig_1.png)

$$
\begin{aligned}
\Rightarrow\ \ln Z_I^{(2)}&=36\lambda^2\frac VT\Big[\frac TV\sum_KD_0(K)\Big]^2\frac TV\sum_QD_0(Q)D_0(-Q)\\
&\quad+12\lambda^2\frac VT\Big(\frac TV\Big)^3\sum_{K,P,Q}\big[D_0(K)D_0(Q)D_0(P)D_0(-K-Q-P)\big].
\end{aligned}
$$

$\Omega=-pV=-T\ln Z$

$$
\begin{aligned}
\Rightarrow\ p^{(2)}&=36\lambda^2\mathcal T^2\frac TV\sum_QD_0(Q)D_0(-Q)
+12\lambda^2\Big(\frac TV\Big)^3\sum_{KPQ}D_0(K)D_0(P)D_0(Q)D_0(-K-P-Q).
\end{aligned}
$$

**关注第一项**

$$
p^{(2a)}=36\lambda^2\mathcal T^2\frac TV\sum_QD_0(Q)D_0(-Q),
$$

$$
\frac TV\sum_QD_0(Q)D_0(-Q)=\int\frac{d^3q}{(2\pi)^3}T\sum_n\frac1{(\omega_n^2+\underbrace{\vec q^2}_{\text{massless}})^2},
$$

$$
\begin{aligned}
T\sum_n\frac1{(\omega_n^2+\vec q^2)^2}&=\frac1{2\pi i}\int_{\|}dk_0\,\frac1{(\vec q^2-k_0^2)^2}\,\frac12\coth\Big(\frac{\beta k_0}2\Big)
=-\operatorname{Res}\frac1{(\vec q^2-k_0^2)^2}\frac12\coth\Big(\frac{\beta k_0}2\Big)\Big|_{k_0=\pm q}\\
&=-\frac1{(2-1)!}\frac{d^{2-1}}{dk_0^{2-1}}\frac1{(q\pm k_0)^2}\frac12\coth\Big(\frac{\beta k_0}2\Big)\Big|_{k_0=\pm q}\\
&=-\frac12\Big\{\mp\frac2{(q\pm k_0)^3}\coth\Big(\frac{\beta k_0}2\Big)+\frac1{(q\pm k_0)^2}\frac\beta2\frac1{\sinh(\frac{\beta k_0}2)^2}\Big\}\\
&=\frac{1+2n_B(q)}{4q^3}+\frac{n_B(q)\big[1+n_B(q)\big]}{2Tq^2}.
\end{aligned}
$$

$q\ll T$ 时

$$
n_B(q)=\frac1{e^{\beta q}-1}=\frac1{\beta q}-\frac12+O(q),
$$

从而

$$
\sim\int_0q^2dq\Big[\frac T{q^4}+O(q^{-2})\Big]\qquad\text{{IR divergence}}
$$

更进一步，此 IR divergence 来自 $n=0$ 的 Matsubara frequency（完全贡献此项）：

$$
p^{(2a)}_{n=0}=36\lambda^2\mathcal T^2T\int\frac{d^3q}{(2\pi)^3}\frac1{(\vec q^2)^2}.
$$

**引入 $m$，则可 regularize $n=0$ IR divergence：**

$$
\begin{aligned}
\int\frac{d^3q}{(2\pi)^3}\frac1{(m^2+q^2)^2}&=\frac1{2\pi^2}\int_0^\infty q^2dq\,\frac1{(m^2+q^2)^2}=\frac1{2\pi^2m}\int_0^\infty dx\,\frac{x^2}{(x^2+1)^2}=\frac1{8\pi m},\\
\hookrightarrow\ p^{(2a)}_{n=0}&=36\lambda^2\mathcal T^2T\int\frac{d^3q}{(2\pi)^3}\frac1{(q^2+m^2)^2}=\frac{9\lambda^2}{2\pi}\mathcal T^2\frac Tm .
\end{aligned}
$$

事实上，$n=0$ 部分的 $m$ 由 self-energy 修正而被 dynamically 引入：

$$
\begin{gathered}
D^{-1}(K)=D_0^{-1}(K)+\Pi(K)\ \Downarrow\ D(K)=\big[D_0^{-1}(K)+\Pi(K)\big]^{-1}\\ \Downarrow\\
D(K)=D_0(K)\underbrace{\big[1+\Pi(K)D_0(K)\big]^{-1}}_{\text{}1-\Pi D_0+(\Pi D_0)^2-(\Pi D_0)^3+\cdots\text{}}.
\end{gathered}
$$

考虑 1-loop 自能修正：

![图 2](/posts/finite-temperature-qft-note-7/fig_2.png)

$$
=D_0(K)+12D_0(K)(-\lambda\mathcal T)D_0(K)+144D_0(K)(-\lambda\mathcal T)D_0(K)(-\lambda\mathcal T)D_0(K)
$$

**$\Pi(K)=12\lambda\mathcal T+O(\lambda^2)$**

之前 Chap 3 求过

![图 3](/posts/finite-temperature-qft-note-7/fig_3.png)

Renormalization 之后，可 discard divergence：

$$
\mathcal T_T=\int\frac{d^3k}{(2\pi)^3}\frac1{2E_k}\frac1{e^{E_k/T}-1}\overset{m=0}{=}\frac1{2\pi^2}\int_0^\infty k^2dk\,\frac1k\frac1{e^{k/T}-1}
=\frac{T^2}{2\pi^2}\int_0^\infty dx\,\frac x{e^x-1}=\frac{T^2}{12}.
$$

从而

$$
\Pi(K)=12\lambda\mathcal T_T+O(\lambda^2)=12\lambda\frac{T^2}{12}=\lambda T^2\equiv m_T^2,
$$

$$
D(K)=\frac1{D_0^{-1}+\Pi}=\frac1{k^2-k_0^2+\underline{m_T^2}}\qquad\text{{确实引入了一个 thermal mass}}.
$$

这是将所有 1-loop 图进行 resummation 后的结果。

**说明 IR $\to$ resummation 可导致 order 发生变化。**

$m\neq0$ 时 $n=0$ 的贡献：

$$
p^{(2a)}_{n=0}=36\lambda^2\mathcal T^2T\int\frac{d^3q}{(2\pi)^3}\frac1{(q^2+m_T^2)^2}=\frac{9\lambda^2}{2\pi}\mathcal T^2\frac T{m_T}=\frac{\lambda^{3/2}}{32\pi}T^4 .
$$

我们此处仅提出 $m_T$ 如何从 resummation 中引入，但不够严格。

### Strict Derivation of $\phi^4$ resummation

$$
\ln Z_I=\sum_{\rm connected}\{\text{闭合 Feynman Diagram}\}
$$

$\downarrow$ 考虑其中形如

![图 4](/posts/finite-temperature-qft-note-7/fig_4.png)

the set of correlation / plasmon ring diagram，这样的图系数为

$$
\frac{12^N}{2N}=12^N\times\underbrace{\frac12}_{\text{back = forward}}\times\underbrace{(N-1)!}_{\text{}N\text{ 个 vertices 在 loop 上的排布}}\times\underbrace{\frac1{N!}}_{\text{}N\text{ 阶}}.
$$

对应的贡献

$$
p^{(N)}_{n=0}=\frac{12^N}{2N}(-\lambda\mathcal T)^NT\int\frac{d^3q}{(2\pi)^3}\underbrace{\frac1{(q^2)^N}}_{\text{{显然有 IR divergence}}}.
$$

现在将 $N=2\sim\infty$ 进行求和：

$$
\begin{aligned}
p^{(\rm PR)}&=\frac12\sum_{N=2}^\infty\frac{12^N}N(-\lambda\mathcal T)^NT\int\frac{d^3q}{(2\pi)^3}\frac1{(q^2)^N}\\
&=\sum_{N=2}^\infty\frac{12^N}{2N}(-\lambda\mathcal T)^N\frac TV\sum_Q\big[D_0(Q)\big]^N=\frac12\frac TV\sum_Q\sum_{N=2}^\infty\frac1N\big[-\Pi D_0(K)\big]^N,
\qquad\text{}\Pi=12\lambda\mathcal T\text{}.
\end{aligned}
$$

从而由

$$
\ln(1+x)=\sum_{N=1}^\infty(-1)^N\frac{x^N}N
$$

得

$$
p^{(\rm PR)}=-\frac12\frac TV\sum_Q\big[\ln\big(1+\Pi D_0(K)\big)-\Pi D_0(K)\big].
$$

$$
\Pi=12\lambda\mathcal T\ \xrightarrow{\ R\ }\ 12\lambda\mathcal T_T=m_T^2,
$$

$$
p^{(\rm PR)}=-\frac12T\sum_n\int\frac{d^3q}{(2\pi)^3}\Big[\ln\Big(1+\frac{m_T^2}{\omega_n^2+q^2}\Big)-\frac{m_T^2}{\omega_n^2+q^2}\Big].
$$

关注有 IR divergence 的

$$
\begin{aligned}
p^{(\rm PR)}_{n=0}&=-\frac12T\int\frac{d^3q}{(2\pi)^3}\Big[\ln\Big(1+\frac{m_T^2}{q^2}\Big)-\frac{m_T^2}{q^2}\Big]
=-\frac T{4\pi^2}m_T^3\int_0^\infty dx\,x^2\Big[\ln\Big(1+\frac1{x^2}\Big)-\frac1{x^2}\Big].
\end{aligned}
$$

计算发现 $I=\int_0^\infty dx\,x^2\big[\ln(1+\frac1{x^2})-\frac1{x^2}\big]$ 收敛。

$x\equiv\tan u$，$dx=\dfrac{du}{\cos^2u}$：

$$
\begin{aligned}
I&=\int_0^{\pi/2}du\,\frac{\tan^2u}{\cos^2u}\Big[\underbrace{\ln(1+\cot^2u)}_{=\,-2\ln\sin u}-\cot^2u\Big]
=\int_0^{\pi/2}du\,\frac{\tan^2u}{\cos^2u}\big(-2\ln\sin u-\cot^2u\big).
\end{aligned}
$$

**$f=\ln\sin u$，$g=\tan^3u/3$，$f'=1/\tan u$，$g'=\tan^2u/\cos^2u$。**

$$
\begin{aligned}
\Rightarrow\ I&=-2\Big[-\frac13\tan^3u\ln\sin u\Big|_0^{\pi/2}-\frac13\int_0^{\pi/2}du\,\tan^2u\Big]-\tan u\Big|_0^{\pi/2}\\
&=\Big[-\frac23\tan^3u\ln\sin u+\frac23(\tan u-u)-\tan u\Big]\Big|_0^{\pi/2}\\
&=-\frac\pi3 .
\end{aligned}
$$

从而

>
> $$p^{(\rm PR)}_{n=0}=-\frac T{4\pi^2}m_T^3I=\frac{\lambda^{3/2}}{12\pi}T^4=O(\lambda^{3/2}).$$
>

hot QED/QCD 中也有类似结果，photon/gluon 均为 massless gauge field。此时应考虑 QED，QCD 自能的修正 $\Pi=\Pi^{\mu\nu}(Q)$。 对应 resummation 的 Feynman Diagram 为

![图 5](/posts/finite-temperature-qft-note-7/fig_5.png)

![图 6](/posts/finite-temperature-qft-note-7/fig_6.png)

IR 来自 gauge-boson 00-component 的 $n=0$，$|\vec q|\to0$ 附近：

$$
\Pi^{00}(0,\vec q\to0)=-m_E^2,\qquad\text{}m_E\text{：electrical screening mass}.
$$

Result：下一阶修正不是 $O(e^4)$，$O(g^4)$，而是 $O(e^3)$，$O(g^3)$。因为

$$
m_E\propto\alpha T^2,\qquad\alpha=\underbrace{\frac{e^2}{4\pi}}_{\text{QED}}\ \text{或}\ \underbrace{\frac{g^2}{4\pi}}_{\text{QCD}}.
$$

## 4.2　Ring-diagrams in hot QCD

类似来考虑 photon（1PI）self-energy $\Pi_{\mu\nu}(Q)$：

$$
\Delta^{-1}_{\mu\nu}(Q)=\Delta^{-1}_{0,\mu\nu}(Q)+\Pi_{\mu\nu}(Q).
$$

Review of QED：

$$
\begin{aligned}
Z&=\int\mathcal D\bar\psi\,\mathcal D\psi\,\mathcal DA\,\mathcal D\bar C\,\mathcal DC\,\exp\Big(\int_X\mathcal L_{\rm eff}\Big),\qquad\mathcal L_{\rm eff}=\mathcal L_0+\mathcal L_I,\\
\mathcal L_0&=\bar\psi(i\partial\!\!\!/-M+\mu\gamma^0)\psi-\frac12(\partial_\mu A_\nu-\partial_\nu A_\mu)\partial^\mu A^\nu-\frac1{2\xi}(\partial_\mu A^\mu)^2+(\partial^\mu\bar C)(\partial_\mu C),\\
\mathcal L_I&=-e\bar\psi\gamma^\mu A_\mu\psi .
\end{aligned}
$$

free propagator：

$$
\int_X\Big[-\frac12(\partial_\mu A_\nu-\partial_\nu A_\mu)\partial^\mu A^\nu-\frac1{2\xi}(\partial_\mu A^\mu)^2\Big]
=\frac12\int_XA^\mu(X)\Big[\Box g_{\mu\nu}-\Big(1-\frac1\xi\Big)\partial_\mu\partial_\nu\Big]A^\nu(X).
$$

**作 Fourier Transform 得动量空间 Propagator：**

$$
A^\mu(X)=\frac1{\sqrt{TV}}\sum_Qe^{-iQ\cdot X}A^\mu_Q,
$$

从而

$$
\frac12\int_XA^\mu\Big[\Box g_{\mu\nu}-\Big(1-\frac1\xi\Big)\partial_\mu\partial_\nu\Big]A^\nu=-\frac12\sum_QA^\mu_Q\frac{\Delta^{-1}_{0,\mu\nu}(Q)}{T^2}A^\nu_{-Q},
$$

>
> $$\Delta^{-1}_{0,\mu\nu}(Q)=Q^2g_{\mu\nu}-\Big(1-\frac1\xi\Big)Q_\mu Q_\nu=Q^2\Big(P_{\mu\nu}+\frac1\xi E_{\mu\nu}\Big),\qquad E_{\mu\nu}=\frac{Q_\mu Q_\nu}{Q^2},\quad P_{\mu\nu}=g_{\mu\nu}-E_{\mu\nu}.$$
>

发现 $E_{\mu\nu}$**（Longitudinal）**，$P_{\mu\nu}$<strong>（transverse）</strong>为 Projector：

$$
E^{\mu\nu}Q_\nu=Q^\mu,\qquad E^\mu{}_\mu=\frac{Q^\mu Q_\mu}{Q^2}=1\ \ \text{{（1 个维度）}}.
$$

$E$ 为 $Q$ 方向的投影算符 $\Rightarrow$

$$
E^{\mu\lambda}E_\lambda{}^\nu=\frac{Q^\mu Q^\lambda Q_\lambda Q^\nu}{Q^2\,Q^2}=E^{\mu\nu}.
$$

完备：$P+E=g$。

$$
\begin{aligned}
P^{\mu\nu}Q_\nu&=g^{\mu\nu}Q_\nu-E^{\mu\nu}Q_\nu=0,\\
P^\mu{}_\mu&=g^\mu{}_\mu-E^\mu{}_\mu=4-1=3\quad\text{{（剩余 3 个维度的投影）}},\\
P^{\mu\lambda}P_\lambda{}^\nu&=(g^{\mu\lambda}-E^{\mu\lambda})(g_\lambda{}^\nu-E_\lambda{}^\nu)=g^{\mu\nu}-2E^{\mu\nu}+E^{\mu\lambda}E_\lambda{}^\nu
=g^{\mu\nu}-E^{\mu\nu}=P^{\mu\nu}.
\end{aligned}
$$

正交：$P^{\mu\lambda}E_\lambda{}^\nu=g^{\mu\lambda}E_\lambda{}^\nu-E^{\mu\lambda}E_\lambda{}^\nu=E^{\mu\nu}-E^{\mu\nu}=0$。

则 $\Delta_{0,\mu\nu}$ 的逆满足 $\Delta_0^{\mu\lambda}(Q)\Delta^{-1}_{0,\lambda\nu}(Q)=g^\mu{}_\nu$

$$
\Rightarrow\ \Delta_0^{\mu\nu}(Q)=\frac1{Q^2}\big(P^{\mu\nu}+\xi E^{\mu\nu}\big)=\frac1{Q^2}\Big(g^{\mu\nu}-(1-\xi)\frac{Q^\mu Q^\nu}{Q^2}\Big).
$$

Current Conservation $\Rightarrow$ $Q_\mu\Pi^{\mu\nu}=0$，即 $\Pi^{\mu\nu}(Q)$ 横向。  
**再考虑 Lorentz Invariance（0 温情形）：**

$$
\Pi^{\mu\nu}(Q)=\Pi(Q^2)P^{\mu\nu}.
$$

从而 Full Propagator

$$
\Delta^{\mu\nu}(Q)=\frac{P^{\mu\nu}}{Q^2+\underbrace{\Pi(Q^2)}_{\text{{mass}}}}+\xi\frac{E^{\mu\nu}}{Q^2}.
$$

At finite $T,\mu$，需要更多 projector。此时 Lorentz Invariance 被破坏：

$$
\int\frac{d^4k}{(2\pi)^4}\xrightarrow{\ T>0\ }T\sum_n\int\frac{d^3k}{(2\pi)^3}.
$$

**但仍有 current conservation $Q_\mu\Pi^{\mu\nu}=0$。**

## Propagator at finite temperature

（不能直接有 $\Pi^{\mu\nu}(Q)=\Pi(Q^2)P^{\mu\nu}$）

Propagator，inverse，self-energy 均为 2 阶对称张量来构造：  
若有 rotational invariance，组成部分：

$$
g_{\mu\nu},\qquad Q_\mu Q_\nu,\qquad u_\mu u_\nu,\qquad Q_\mu u_\nu+Q_\nu u_\mu,
$$

$$
\underbrace{u_\mu=(1,0,0,0)}_{\text{{4-速度}}}\ \Rightarrow\ \text{对应 rest frame of many-body system}\ \to\ \text{可构造更好的展开方式，}Q=(q_0,\vec q)\text{}.
$$

generic Lorentz structure 可从 $f^\mu\equiv(0,\vec q)$ 构造，有 $f^\mu u_\mu=0$。

定义 4-矢量

$$
\begin{aligned}
N^\mu\equiv P^{\mu\nu}f_\nu&=(g^{\mu\nu}-E^{\mu\nu})f_\nu=f^\mu-\frac{Q^\mu Q^\nu}{Q^2}f_\nu\qquad\text{（投影到与 }Q\text{ 正交空间）}\\
&=f^\mu-Q^\mu\frac{q^2}{Q^2}=\frac1{Q^2}\big(q_0q^2,\ q_0^2\vec q\big),
\end{aligned}
$$

有 $N^\mu Q_\mu=0$。从而可定义

$$
\begin{aligned}
B^{\mu\nu}&\equiv\frac{N^\mu N^\nu}{N^2},\qquad E^{\mu\nu}\equiv\frac{Q^\mu Q^\nu}{Q^2},\\
A^{\mu\nu}&\equiv P^{\mu\nu}-B^{\mu\nu}=g^{\mu\nu}-E^{\mu\nu}-B^{\mu\nu},\\
C^{\mu\nu}&\equiv N^\mu Q^\nu+N^\nu Q^\mu .
\end{aligned}
$$

可证 $A,B,E$ 相互正交。

$$
A^{00}=A^{0i}=A^{i0}=0,\qquad A^{ij}=-\delta^{ij}-\frac{q^iq^j}{\vec q^2}.
$$

从而 self-energy 有以下形式

$$
\Pi^{\mu\nu}(Q)=\Pi_a(Q)A^{\mu\nu}+\Pi_b(Q)B^{\mu\nu}+\Pi_c(Q)C^{\mu\nu}+\Pi_e(Q)E^{\mu\nu}.
$$

**由于 $Q_\mu\Pi^{\mu\nu}=0$**，$\Pi_c=\Pi_e=0$

>
> $$\Rightarrow\ \Pi^{\mu\nu}=\Pi_T(Q)\underbrace{P_T^{\mu\nu}}_{A}+\Pi_L(Q)\underbrace{P_L^{\mu\nu}}_{B},\qquad \underbrace{P_T^{ij}=-\delta^{ij}+\frac{q^iq^j}{\vec q^2}}_{\text{3D transverse}},\qquad \underbrace{P_L^{\mu\nu}=g^{\mu\nu}-\frac{Q^\mu Q^\nu}{Q^2}-P_T^{\mu\nu}}_{\text{{3D longitudinal}}}.$$
>

inverse of photon propagator $\sim$ self energy  
从而 inverse 为

>
> $$\begin{aligned} \Delta^{-1}_{\mu\nu}(Q)&=\big[Q^2+\Pi_T(Q)\big]P_{T\mu\nu}+\big[Q^2+\Pi_L(Q)\big]P_{L\mu\nu}+\frac1\xi Q^2E_{\mu\nu},\\ \Delta^{\mu\nu}(Q)&=\frac{P_T^{\mu\nu}}{Q^2+\Pi_T(Q)}+\frac{P_L^{\mu\nu}}{Q^2+\Pi_L(Q)}+\xi\frac{E^{\mu\nu}}{Q^2}. \end{aligned}$$
>

零温时有 Lorentz invariance，$\Pi=\Pi(Q^2)$，但有限温则无。

$O(e^2)$ diagram 为

![图 7](/posts/finite-temperature-qft-note-7/fig_7.png)

，**由 Feynman Rule**

$$
\Pi^{\mu\nu}(Q)=e^2\frac TV\sum_K\operatorname{Tr}_D\big(\gamma^\mu S_0(K)\gamma^\nu S_0(K-Q)\big),
$$

$$
S_0(K)=(M-K\!\!\!/-\mu\gamma^0)^{-1}=\frac{M+(k_0+\mu)\gamma^0-\vec\gamma\cdot\vec k}{M^2+k^2-(k_0+\mu)^2}.
$$

**现在考虑**

![图 8](/posts/finite-temperature-qft-note-7/fig_8.png)

从而

$$
p^{(N)}=\frac1{2N}(-1)^N\frac TV\sum_Q\big[\Delta_0^{\mu\nu}(Q)\Pi_{\nu\lambda}(Q)\Delta_0^{\lambda\sigma}(Q)\Pi_{\sigma\delta}(Q)\cdots\Delta_0^{\alpha\gamma}(Q)\Pi_{\gamma\mu}(Q)\big].
$$

**利用 Projection 性质：**

$$
\begin{aligned}
\Delta_0^{\mu\nu}\Pi_{\nu\lambda}&=\frac1{Q^2}\big(P^{\mu\nu}+\underbrace{\xi E^{\mu\nu}\big)\big(\Pi_TP_{T\nu\lambda}+\Pi_LP_{L\nu\lambda}}_{\text{正交}}\big)
=\frac1{Q^2}\big(\Pi_TP_T^{\mu\nu}P_{T\nu\lambda}+\Pi_LP_L^{\mu\nu}P_{L\nu\lambda}\big)\\
&=\frac1{Q^2}\big(\Pi_TP_T{}^\mu{}_\lambda+\Pi_LP_L{}^\mu{}_\lambda\big).
\end{aligned}
$$

从而

$$
\begin{aligned}
p^{(N)}&=\frac1{2N}(-1)^N\frac TV\sum_Q\frac{\overbrace{\Pi_T^NP_T{}^\mu{}_\mu+\Pi_L^NP_L{}^\mu{}_\mu}^{\text{投影算符连乘}}}{(Q^2)^N}
=\frac1{2N}(-1)^N\frac TV\sum_Q\frac{2\Pi_T^N+\Pi_L^N}{(Q^2)^N}.
\end{aligned}
$$

$N=2\to N=\infty$ 的 resummation：

>
> $$\begin{aligned} p_{\rm ring}&=-2\times\frac12\frac TV\sum_Q\Big[\ln\Big(1+\frac{\Pi_T(Q)}{Q^2}\Big)-\frac{\Pi_T(Q)}{Q^2}\Big] -1\times\frac12\frac TV\sum_Q\Big[\ln\Big(1+\frac{\Pi_L(Q)}{Q^2}\Big)-\frac{\Pi_L(Q)}{Q^2}\Big] \end{aligned}$$
>

**$\leftarrow$ 与 $\xi$ 无关，gauge invariance。**

$$
\Pi^{\mu\nu}=\Pi_T(Q)\underbrace{P_T^{\mu\nu}}_A+\Pi_L(Q)\underbrace{P_L^{\mu\nu}}_B,
$$

$$
\begin{cases}\Pi^{00}(Q)=\Pi_L(Q)\Big(1-\dfrac{q_0^2}{Q^2}\Big)=-\dfrac{q^2}{Q^2}\Pi_L(Q),\\[6pt]
\Pi^\mu{}_\mu(Q)=\Pi_T(Q)P_T{}^\mu{}_\mu+\Pi_L(Q)P_L{}^\mu{}_\mu=2\Pi_T(Q)+\Pi_L(Q),\end{cases}
$$

$$
\hookrightarrow\ \Pi_L(Q)=-\frac{Q^2}{q^2}\Pi^{00}(Q),\qquad
\Pi_T(Q)=\frac12\Big[\Pi^\mu{}_\mu(Q)+\frac{Q^2}{q^2}\Pi^{00}(Q)\Big]=\frac12\Big[\frac{q_0^2}{q^2}\Pi^{00}(Q)-\Pi^{ii}(Q)\Big].
$$

$\Pi^{00}$，$\Pi^\mu{}_\mu$ 可解析计算：

$$
\begin{aligned}
\Pi^{00}(Q)&=-2e^2\,\mathrm{Re}\int\frac{d^3k}{(2\pi)^3}\frac{n_F(k)}{E_k}\Big(1+\frac{4E_kq_0-4E_k^2-Q^2}{4kq}\ln\frac{R_+}{R_-}\Big),\\
\Pi^\mu{}_\mu(Q)&=-4e^2\,\mathrm{Re}\int\frac{d^3k}{(2\pi)^3}\frac{n_F(k)}{E_k}\Big(1-\frac{2M^2+Q^2}{4kq}\ln\frac{R_+}{R_-}\Big),\\
n_F(k)&=n_F(E_k-\mu)+n_F(E_k+\mu),\qquad R_\pm=Q^2-2q_0E_k\pm2kq .
\end{aligned}
$$

**关注 $n=0$ s.t. IR divergence isolated。**  
可以展开 $\Pi_T(0,\vec q)$，$\Pi_L(0,\vec q)$；由于 $\Pi^{\mu\nu}(Q)=\Pi^{\mu\nu}(-Q)$，则有

$$
\Pi_{T,L}(0,\vec q)=\Pi_{T,L}(0,\vec0)+C^{(1)}_{T,L}|\vec q|+C^{(2)}_{T,L}|\vec q|^2+O(|\vec q|^3).
$$

考虑以下 generic sum：

$$
\begin{aligned}
R&=-\frac12\frac TV\sum_Q\Big[\ln\Big(1+\frac{\Pi(Q)}{Q^2}\Big)-\frac{\Pi(Q)}{Q^2}\Big]
=-\frac12T\sum_n\int\frac{d^3q}{(2\pi)^3}\Big[\ln\Big(1-\frac{\Pi(n,\vec q)}{\omega_n^2+\vec q^2}\Big)+\frac{\Pi(n,\vec q)}{\omega_n^2+\vec q^2}\Big].
\end{aligned}
$$

$F(\vec q)\equiv-\Pi(n=0,\vec q)$

$$
\begin{aligned}
R_{n=0}&=\underbrace{-\frac T2\int\frac{d^3q}{(2\pi)^3}\Big[\ln\Big(1+\frac{F(\vec0)}{q^2}\Big)-\frac{F(\vec0)}{q^2}\Big]}_{\text{(i)}}
+\underbrace{\frac T2\int\frac{d^3q}{(2\pi)^3}\Big[\ln\Big(\frac{1+F(\vec0)/q^2}{1+F(\vec q)/q^2}\Big)-\frac{F(\vec0)-F(\vec q)}{q^2}\Big]}_{\text{(ii)}},
\end{aligned}
$$

$F(\vec q)=F(\vec0)+C^{(1)}|\vec q|+C^{(2)}|\vec q|^2+O(|\vec q|^3)$。

1.  if $F(\vec0)=0$，则无非解析贡献；

2.  if $F(\vec0)\neq0$ 但 $C^{(1)}=0$，则 (i) 发散，(ii) 收敛 $\Rightarrow$ hot QED；

3.  if $F(\vec0)\neq0$，$C^{(1)}\neq0$，则 (i)(ii) 均有 non-analytical 贡献 $\Rightarrow$ hot QCD。

有

$$
\Pi_T(0,q\to0)=0,\qquad\lim_{q\to0}\Pi_L(0,\vec q)=-\frac{e^2}{\pi^2}\int_0^\infty\frac{dk}{E_k}(k^2+E_k^2)n_F(k)=-m_E^2 .
$$

从而

>
> $$p_{\rm ring}=2R_T+R_L=R_L=-\frac T2\int\frac{d^3q}{(2\pi)^3}\Big[\ln\Big(1+\frac{m_E^2}{q^2}\Big)-\frac{m_E^2}{q^2}\Big]=\frac T{12\pi}m_E^3\ \propto e^3,$$
> 
> $$m_E^2=\frac{e^2}{\pi^2}\int_0^\infty\frac{dk}{E_k}(k^2+E_k^2)n_F(k).$$
>

ultra relativistic Limit $\Rightarrow$

$$
m_E^2=\frac{e^2}{\pi^2}\int_0^\infty\frac{dk}k(k^2+k^2)n_F(k)=e^2\Big(\frac{T^2}3+\frac{\mu^2}{\pi^2}\Big),\qquad
\mu=0:\quad p_{\rm ring}=\frac{e^3}{36\sqrt3\pi}T^4 .
$$

non relativistic Limit $\Rightarrow$

$$
m_E^2=\frac{2e^2}T\Big(\frac{MT}{2\pi}\Big)^{3/2}e^{(\mu-M)/T}.
$$

electric screening mass

$$
m_E^2=-\lim_{q\to0}\Pi^{00}(q_0=0,\vec q).
$$

可用 QED 定义 $m_E$，得 $m_E\sim$ thermodynamic equation of states。

**Exact Expression for photon self-energy** 满足 **Dyson–Schwinger 方程**（Dyson–Schwinger Equation）：

$$
\Pi^{\mu\nu}(Q)=e^2\frac TV\sum_K\operatorname{Tr}_D\big[\gamma^\mu S(K)\Gamma^\nu(K,K-Q)S(K-Q)\big].
$$

![图 9](/posts/finite-temperature-qft-note-7/fig_9.png)

$$
\Gamma^\mu(\underbrace{K}_{\text{入射动量}},\underbrace{K-Q}_{\text{出射动量}}).
$$

lowest order of $\Gamma^\mu$：

![图 10](/posts/finite-temperature-qft-note-7/fig_10.png)

**$\Gamma^\mu(K,P)$，$S(Q)$ 虽为 exact vertex & propagator，但也应有联系。**

Free version Relation：$S_0^{-1}(K)=M-K\!\!\!/-\mu\gamma^0$，**有 $\dfrac{\partial S_0^{-1}(K)}{\partial K_\mu}=-\gamma^\mu$。**

对于 Exact result：

$$
\frac{\partial S^{-1}(K)}{\partial K_\mu}=-\lim_{Q_\mu\to0}\Gamma^\mu(K,K-Q)\qquad\text{}(Q_{\nu\neq\mu}=0)\text{}
$$

$\downarrow$ **Differential form of Ward Identity**

>
> $$\frac{\partial S^{-1}(K)}{\partial\mu}=\frac{\partial S^{-1}(K)}{\partial k_0}=-\Gamma^0(K,K).$$
>

$$
\Pi^{\mu\nu}(Q)=e^2\frac TV\sum_K\operatorname{Tr}_D\big[\gamma^\mu S(K)\Gamma^\nu(K,K-Q)S(K-Q)\big],
$$

$\downarrow$ 00 component

$$
\begin{aligned}
m_E^2=-\lim_{\vec q\to0}\Pi^{00}(q_0=0,\vec q)&=-e^2\frac TV\sum_K\operatorname{Tr}_D\big[\gamma^0S(K)\Gamma^0(K,K)S(K)\big]\\
&=e^2\frac TV\sum_K\operatorname{Tr}_D\Big[\gamma^0S(K)\frac{\partial S^{-1}(K)}{\partial\mu}S(K)\Big]\\
&=-e^2\frac TV\sum_K\operatorname{Tr}_D\Big[\gamma^0S(K)S^{-1}(K)\frac{\partial S}{\partial\mu}\Big]\\
&=e^2\frac\partial{\partial\mu}\Big\{-\frac TV\sum_K\operatorname{Tr}_D\big[\gamma^0S(K)\big]\Big\}.
\end{aligned}
$$

**$\dfrac{\partial S^{-1}S}{\partial\mu}=0=\dfrac{\partial S^{-1}}{\partial\mu}S+S^{-1}\dfrac{\partial S}{\partial\mu}$。**

而由 exact Green function relation

$$
n(T,\mu)=-\frac TV\sum_K\operatorname{Tr}_D\big[\gamma^0S(K)\big],
$$

从而

>
> $$m_E^2=e^2\frac{\partial n(T,\mu)}{\partial\mu}=e^2\frac{\partial^2p(T,\mu)}{\partial\mu^2}.$$
>

从而 $m_E$ 直接与 eqn. of state 相关。

可用 $p(T,\mu)$ 来求 $m_E^2$。**对于 non-interacting Fermi gas：**

$$
p_0=-2T\int\frac{d^3k}{(2\pi)^3}\Big[\ln\big(1+e^{-\beta(E_k-\mu)}\big)+\ln\big(1+e^{-\beta(E_k+\mu)}\big)\Big].
$$

$T\gg M$ 时

$$
p_0=\frac{7\pi^2T^4}{180}+\frac{\mu^2T^2}6+\frac{\mu^4}{12\pi^2}.
$$

to $O(e^2)$ 阶，有

$$
m_E^2=e^2\frac{\partial^2p_0(T,\mu)}{\partial\mu^2}=e^2\Big(\frac{T^2}3+\frac{\mu^2}{\pi^2}\Big).
$$

## Ring Diagrams in QCD

相比 QED，QCD 的 self-energy 还应引入 adjoint color index：

$$
\big[\Delta^{ab}_{\mu\nu}(Q)\big]^{-1}=\big[\Delta^{ab}_{0,\mu\nu}(Q)\big]^{-1}+\Pi^{ab}_{\mu\nu}(Q).
$$

**由于 $\Delta^{ab}_{0,\mu\nu}$，$\Pi^{ab}_{\mu\nu}\propto\delta_{ab}$ $\Rightarrow$ diagonal in color space $\Rightarrow$ $\Delta^{ab}_{\mu\nu}$ also diagonal in color space。**

$O(g^2)$ 阶的 loop correction：

![图 11](/posts/finite-temperature-qft-note-7/fig_11.png)

由于 gluon & ghost field，会出现 new analytical term $O(g^4\ln g^2)$。**Non-Abelian**

考虑 loop without quarks（pure gauge theory，$N_f=0$）。同样考虑 $N=2\to N=\infty$ resummation。  
由于 non-Abelian $\Rightarrow$ $T>0$ 的 transverse condition break down，从而需要对 self-energy 进行 general decomposition。  
但对于小的 $q_0,\vec q$，self-energy 仍可视为 transverse；而 IR divergence occurs at $q_0=0$ & small $\vec q$，仍可用之前的结果：

$$
\begin{aligned}
p_{\rm ring}&=-\frac{N_g}2T\sum_n\int\frac{d^3q}{(2\pi)^3}\Big[\ln\Big(1+\frac{\Pi_L(Q)}{Q^2}\Big)-\frac{\Pi_L(Q)}{Q^2}\Big]\\
&\quad-N_gT\sum_n\int\frac{d^3q}{(2\pi)^3}\Big[\ln\Big(1+\frac{\Pi_T(Q)}{Q^2}\Big)-\frac{\Pi_T(Q)}{Q^2}\Big],\qquad\text{}N_g=N_c^2-1\text{}.
\end{aligned}
$$

$\downarrow$ 仅考虑 $n=0$ contribution，$N_g=N_c^2-1$：

$$
\Pi_L(n=0,\vec q)=\Pi^{00}(n=0,\vec q),\qquad\Pi_T(n=0,\vec q)=\frac12\big[\Pi^\mu{}_\mu(n=0,\vec q)-\Pi^{00}(n=0,\vec q)\big].
$$

**gluon self energy 比较复杂，此处给出结果：**

>
> $$\Pi_T(0,\vec0)=0,\qquad-\Pi_L(0,\vec q)=m_E^2-\underbrace{\frac14N_cg^2T|\vec q|}_{\text{{此时有线性项}}}+O(|\vec q|^2),\qquad m_E^2=\frac13g^2N_cT^2 .$$
>

$O(g^3)$ contribution：

$$
p^{(1)}_{\rm ring}=-\frac{N_g}2T\int\frac{d^3q}{(2\pi)^3}\Big[\ln\Big(1+\frac{m_E^2}{q^2}\Big)-\frac{m_E^2}{q^2}\Big]
\quad\Uparrow\ \text{(i)},
$$

$$
R_{n=0}=\underbrace{-\frac T2\int\frac{d^3q}{(2\pi)^3}\Big[\ln\Big(1+\frac{F(\vec0)}{q^2}\Big)-\frac{F(\vec0)}{q^2}\Big]}_{\text{(i)}}
+\underbrace{\frac T2\int\frac{d^3q}{(2\pi)^3}\Big[\ln\Big(\frac{1+F(\vec0)/q^2}{1+F(\vec q)/q^2}\Big)-\frac{F(\vec0)-F(\vec q)}{q^2}\Big]}_{\text{(ii)：线性项 }\to\text{ 存在 logarithmically divergence}}.
$$

#### dangerous term

$$
\begin{aligned}
&-\frac{N_g}2T\int\frac{d^3q}{(2\pi)^3}\Big[\ln\frac{1+F(q)/q^2}{1+F(0)/q^2}-\frac{F(q)-F(0)}{q^2}\Big]
\equiv\frac{N_gT}{4\pi^2}\frac23(I_1+I_2+I_3),\\
I_1&=\int_0^\infty dq\,\frac{F(q)}{q^2+F(q)}\big[F(q)-F(0)-qF'(q)\big],\\
I_2&=\int_0^\infty q^2dq\,\frac{F(0)\big[F(q)-F(0)\big]}{\big[q^2+F(q)\big]\big[q^2+F(0)\big]},\\
I_3&=\frac12\int_0^\infty q\,dq\,\frac{F(q)F'(q)}{q^2+F(q)}.
\end{aligned}
$$

关注 $q<\Lambda$，并作展开

$$
F(q)=F(0)+qF'(0)+\frac{q^2}2F''(0)+\cdots,\qquad F'(q)=F'(0)+qF''(0)+\cdots
$$

**找出可能的 non-analytical dependence on $g$：**

$$
\begin{aligned}
I_1&\simeq-\frac12\int_0^\Lambda q^2dq\,\frac{F(0)F''(0)}{q^2+F(0)}\qquad\text{（在 }\Lambda\to0\text{ 时不发散）}\quad F(q)\propto g^2\ \Rightarrow\ \text{regular powers of }g^2\text{},\\
I_2&\simeq\int_0^\Lambda q^3dq\,\frac{F(0)F'(0)}{\big[q^2+F(0)\big]^2}=\frac12F(0)F'(0)\int_0^{\Lambda^2}\frac{x\,dx}{(x+F(0))^2}\\
&=\frac12F(0)F'(0)\Big[\ln\frac{\Lambda^2+F(0)}{F(0)}-\frac{\Lambda^2}{\Lambda^2+F(0)}\Big]\ \Rightarrow\ \text{}-\frac12F(0)F'(0)\ln g^2\text{}\qquad\text{（}F(q)\propto g^2\text{）},\\
I_3&\simeq\frac12\int_0^\Lambda q\,dq\,\frac{F(0)F'(0)}{q^2+F(0)}=\frac14F(0)F'(0)\int_0^{\Lambda^2}\frac{dx}{x+F(0)}=\frac14F(0)F'(0)\ln\frac{\Lambda^2+F(0)}{F(0)}\\
&\Rightarrow\ \text{}-\frac14F(0)F'(0)\ln g^2\text{}.
\end{aligned}
$$

从而

$$
p^{(2)}_{\rm ring}=-(\ln g^2)F(0)F'(0)\frac{N_c^2-1}{8\pi^2}T+O(g^4).
$$

**由 $F(0)=m_E^2=\frac13g^2N_cT^2$，$F'(0)=-\frac14N_cg^2T$**

>
> $$\Rightarrow\ p^{(2)}_{\rm ring}=g^4\ln g^2\,\frac{N_c^2(N_c^2-1)}{96\pi^2}T^4\qquad\text{{（第二部分 non-analytical 贡献）}}.$$
>

现在引入 $N_f$-flavor massless quarks：

$$
m_E^2=g^2\Big(\frac{2N_c+N_f}6T^2+\sum_f\frac{\mu_f^2}{2\pi^2}\Big)
$$

>
> $$\Downarrow\quad \begin{cases} p^{(1)}_{\rm ring}=\dfrac{N_c^2-1}{12\pi}g^3T^4\Big(\dfrac{2N_c+N_f}6+\displaystyle\sum_f\frac{\mu_f^2}{2\pi^2T^2}\Big)^{3/2},\\[12pt] p^{(2)}_{\rm ring}=g^4\ln g^2\,\dfrac{N_c(N_c^2-1)}{32\pi^2}T^4\Big(\dfrac{2N_c+N_f}6+\displaystyle\sum_f\frac{\mu_f^2}{2\pi^2T^2}\Big). \end{cases}$$
>

## Summary on Resummation　<span class="nodecor">Q：IR divergence</span>

Perturbative expansion order-by-order **出现 IR divergence**  
$\downarrow$ Solution  
对特定 diagram 的 serial sum，e.g. one-loop diagram 可能给出 **$\sim(g,T)$ or $\sim(e,T)$** 的自能修正，从而给出 $m_E$ **(thermal mass)**，使得 **IR divergent terms**（一般为 $\omega_n=0$ 的项） regularized！

要求在 one-loop level 求自能 $\Pi,\Sigma$，**但 quite involved** $\Rightarrow$ （求和，在 $q<\Lambda$ 附近展开，求积分）  
下面介绍近似方法（Hard Thermal Loop）。

## Hard Thermal Loop

QED，QCD 的自能 $\Pi^{\mu\nu}$ 和 two point GF $\Delta^{\mu\nu}$ 计算<strong>（quite involved even at one loop）</strong>，在高温/高密度情形下可作近似。

步骤：

1.  **“soft” external energy & momenta**：$\underbrace{|q_0|}_{\text{{解析延拓后}}},|\vec q|\sim O(eT)$ or $O(gT)$；

2.  inside the loop，sum over all Matsubara frequency $k_0=-i\omega_n$；

3.  integrate over “hard” spatial loop momenta $|\vec k|\sim O(T)$，Taylor Expand to $|q_0|/|\vec k|$ & $|\vec q|/|\vec k|$。

**例 1** Resummation of IR divergence in hot QED/QCD　 HTL approx. $\Rightarrow$ gauge boson self-energy $\Pi^{\mu\nu}(Q)\to\Pi^{\mu\nu}_{\rm HTL}(Q)$。

**例 2** 2PI formalism (Cornwall–Jackiw–Tomboulis formalism)　 Dyson–Schwinger equation（2-loop approximation）

$$
S^{-1}=S_0^{-1}+\Pi,\qquad\Delta^{-1}=\Delta_0^{-1}+\Sigma .
$$

![图 12](/posts/finite-temperature-qft-note-7/fig_12.png)

对于高温，可用 HTL 求 $\Pi$ 和 $\Sigma$ s.t. Dyson–Schwinger eqn. 可在 $g$ 最低阶求解。  
高密度 $\Rightarrow$ similar approximation：Hard Dense Loop。

e.g. 若想研究元激发 $\Rightarrow$ 研究 real-time propagators （可由 thermal propagator 解析延拓得到：$-i\omega_n\to\omega+i\epsilon$）  
$\downarrow$ 考虑低能/低频率激发，可用 **HTL approximation**。

下面以 photon self-energy in QED 为例，给出 HTL Approximation。

### QED HTL

**自能形式：**$\Pi_{\mu\nu}(Q)=e^2Q^2X_{\mu\nu}\Big(\dfrac{Q^2}{M^2}\Big)$；$T\gg M$ 高温时有 $\Pi_{\mu\nu}(Q)=e^2T^2Y_{\mu\nu}\Big(\dfrac QT\Big)$。

Claim：$Y_{\mu\nu}\sim O(1)$。

$$
\begin{aligned}
\Delta^{-1}_{\mu\nu}(Q)&=\Delta^{-1}_{0,\mu\nu}(Q)+\Pi_{\mu\nu}(Q)
=Q^2\Big(P_{\mu\nu}+\frac1\xi E_{\mu\nu}\Big)+e^2T^2Y_{\mu\nu}\Big(\frac QT\Big).
\end{aligned}
$$

1.  对于 Hard momentum $Q\sim O(T)$：$\Delta^{-1}_{0,\mu\nu}\sim O(T^2)$，$\Pi_{\mu\nu}\sim O(e^2T^2)$，从而 $\Pi$ 自能贡献可略。

2.  对于 Soft momentum $Q\sim O(eT)$，从而 $\Pi$ 不可略。

**我们仅需考虑 soft momentum 的自能计算：$\Pi(Q\sim O(eT))$。**

## Photon Self Energy $\Pi_{\mu\nu}(Q)$ with HTL Approximation

先来修正光子自能。

#### self energy at one-loop level

$$
\Pi^{\mu\nu}(Q)=e^2\frac TV\sum_K\operatorname{Tr}_D\big[\gamma^\mu S_0(K)\gamma^\nu S_0(K-Q)\big].
$$

<strong>考虑 thermal part，</strong>高温条件下 $T\gg M$。

$\bigstar$：$\sum_K$ 中的主导项为 Hard momentum $\sim O(T)$，  
**因为 $n_F(k)\times d^3k\approx\frac1{e^{k/T}+1}\times k^2dk$ 在 $T$ 附近有极大，**  
从而此近似称为 Hard Thermal Loop。

![图 13](/posts/finite-temperature-qft-note-7/fig_13.png)

**关心 $K\sim O(T)$ 贡献**，且有高温 $T\gg M$，从而可令 $M=0$，得

$$
\Pi_{\mu\nu}(Q)=e^2\frac TV\sum_K\operatorname{Tr}_D\big[\gamma_\mu K\!\!\!/\gamma_\nu(K\!\!\!/-Q\!\!\!/)\big]\frac1{K^2}\frac1{(K-Q)^2}.
$$

又由于**关心 soft momentum $Q\sim O(eT)$ 的 Self Energy** 结果，$K\!\!\!/-Q\!\!\!/\simeq K\!\!\!/$，则有

$$
\begin{aligned}
\operatorname{Tr}_D\big[\gamma_\mu K\!\!\!/\gamma_\nu(K\!\!\!/-Q\!\!\!/)\big]&\simeq\operatorname{Tr}_D\big[\gamma_\mu K\!\!\!/\gamma_\nu K\!\!\!/\big]=K^\alpha K^\beta\operatorname{Tr}_D\big[\gamma_\mu\gamma_\alpha\gamma_\nu\gamma_\beta\big]\\
&=4K^\alpha K^\beta\big(g_{\mu\alpha}g_{\nu\beta}-g_{\mu\nu}g_{\alpha\beta}+g_{\mu\beta}g_{\nu\alpha}\big)
=8K_\mu K_\nu-4K^2g_{\mu\nu}.
\end{aligned}
$$

代回原式

$$
\Pi_{\mu\nu}(Q)=e^2\frac TV\sum_K\operatorname{Tr}_D\big[\gamma_\mu K\!\!\!/\gamma_\nu(K\!\!\!/-Q\!\!\!/)\big]\frac1{K^2}\frac1{(K-Q)^2}
$$

$$
\simeq\underbrace{8e^2\frac TV\sum_K\frac{K_\mu K_\nu}{K^2(K-Q)^2}}_{\text{(I)}}\underbrace{-4e^2g_{\mu\nu}\frac TV\sum_K\frac1{(K-Q)^2}}_{\text{(II)}}.
$$

先求 (II)：

$$
\begin{aligned}
\frac TV\sum_K\frac1{(K-Q)^2}&\overset{K'=K-Q}{=}\frac TV\sum_{K'}\frac1{K'^2}=-\int\frac{d^3k}{(2\pi)^3}T\sum_n\frac1{\omega_n^2+k^2}\\
&=-\frac1{2\pi^2}\int_0^\infty dk\,k^2\frac1{2k}\tanh\frac k{2T}=\frac1{2\pi^2}\int_0^\infty dk\,k\Big[n_F(k)\underbrace{-\frac12}_{\text{{vacuum term}}}\Big]\\
&\xrightarrow{\text{重整化}}\frac1{2\pi^2}\int_0^\infty\frac{k\,dk}{e^{k/T}+1}=\frac{T^2}{2\pi^2}\int_0^\infty\frac{x\,dx}{e^x+1}=\frac{T^2}{24}.
\end{aligned}
$$

再按不同指标求解 (I) 的 Matsubara sum<strong>（Fermionic，因为 $K$ 为费米子动量）</strong>：

$$
\begin{aligned}
\mu=\nu=0\text{：}&\quad T\sum_n\frac{k_0^2}{K^2(K-Q)^2}=T\sum_n\frac{K^2+k^2}{K^2(K-Q)^2}\\&\quad=T\sum_n\frac1{(K-Q)^2}+k^2T\sum_n\frac1{K^2(K-Q)^2},\\
\mu=0,\nu=i\text{：}&\quad T\sum_n\frac{k_0k_i}{K^2(K-Q)^2}=k_iT\sum_n\frac{-i\omega_n}{K^2(K-Q)^2},\qquad\text{$k_i=-k^i$，$\vec k=(k^1,k^2,k^3)$}\\
\mu=i,\nu=j\text{：}&\quad T\sum_n\frac{k_ik_j}{K^2(K-Q)^2}=k_ik_j\sum_n\frac1{K^2(K-Q)^2}.
\end{aligned}
$$

$\Downarrow$ 总结：求 2 类 Matsubara sum

$$
\mathcal I_1=T\sum_n\frac1{K^2(K-Q)^2},\qquad\mathcal I_2=T\sum_n\frac{-i\omega_n}{K^2(K-Q)^2}.
$$

$$
\begin{aligned}
\frac1{K^2}&=\frac1{k_0-k}\,\frac1{k_0+k}=\frac1{2k}\Big(\frac1{k_0-k}-\frac1{k_0+k}\Big)=\frac1{2k}\sum_{\eta=\pm}\frac\eta{k_0-\eta k}
=-\sum_{\eta=\pm}\frac\eta{2k}S_0^\eta(K).
\end{aligned}
$$

用 mixed representation

$$
\begin{aligned}
\frac1{K^2}&=-\sum_{\eta=\pm}\frac\eta{2k}\int_0^\beta d\tau\,e^{-i\omega_n\tau}\bar S_0^\eta(\tau,\vec k)
=-\sum_{\eta=\pm}\frac\eta{2k}\int_0^\beta d\tau\,e^{-(i\omega_n+\eta k)\tau}\big[1-n_F(\eta k)\big],\\
\frac1{(K-Q)^2}&=-\sum_{\eta=\pm}\frac\eta{2|\vec k-\vec q|}\int_0^\beta d\tau\,e^{-(i\omega_n-i\nu_m)\tau}\bar S_0^\eta(\tau,\vec k-\vec q)\\
&=-\sum_{\eta=\pm}\frac\eta{2|\vec k-\vec q|}\int_0^\beta d\tau\,e^{-(i\omega_n-i\nu_m+\eta|\vec k-\vec q|)\tau}\times\big[1-n_F(\eta|\vec k-\vec q|)\big].
\end{aligned}
$$

**此处 $\omega_n$ 为 fermionic Matsubara freq.**

$$
\begin{aligned}
\mathcal I_1&=T\sum_n\sum_{\eta_1\eta_2}\frac{\eta_1\eta_2}{4k|\vec k-\vec q|}\int_0^\beta d\tau_1\int_0^\beta d\tau_2\,e^{-(i\omega_n+\eta_1k)\tau_1}e^{-(i\omega_n-i\nu_m+\eta_2|\vec k-\vec q|)\tau_2}\\
&\qquad\times\big[1-n_F(\eta_1k)\big]\big[1-n_F(\eta_2|\vec k-\vec q|)\big]
\end{aligned}
$$

**$T\displaystyle\sum_ne^{-i\omega_n(\tau_1+\tau_2)}=\sum_{s=-\infty}^{+\infty}(-1)^s\delta\Big(\tau_1+\tau_2-\frac sT\Big)=-\delta\Big(\tau_2+\tau_1-\frac1T\Big)$**

$$
=-\sum_{\eta_1\eta_2}\frac{\eta_1\eta_2}{4k|\vec k-\vec q|}\int_0^\beta d\tau\,\underbrace{e^{i\nu_m(1/T-\tau)}}_{\text{}e^{i\nu_m\frac1T}=1=e^{-q_0\frac1T}\text{}}e^{-(\eta_1k-\eta_2|\vec k-\vec q|)\tau}\times\big[1-n_F(\eta_1k)\big]n_F(\eta_2|\vec k-\vec q|).
$$

$\nu_m=2m\pi T$ 为 bosonic Matsubara frequency。完成

$$
\int_0^\beta d\tau\,e^{(q_0-\eta_1k-\eta_2|k-q|)\tau}=\frac{e^{(\overset{\text{}1=\text{}}{q_0}-\eta_1k-\eta_2|k-q|)/T}-1}{q_0-\eta_1k-\eta_2|k-q|}
$$

>
> $$\Rightarrow\ \mathcal I_1=\sum_{\eta_1\eta_2}\frac{\eta_1\eta_2}{4k|k-q|}\,\frac{n_F(\eta_2|k-q|)-n_F(\eta_1k)}{q_0-\eta_1k-\eta_2|k-q|}.$$
>

将 $\eta_1,\eta_2$ 求和展开：

$$
\begin{aligned}
\mathcal I_1&=\frac1{4k|\mathbf k-\mathbf q|}\bigg[\frac{n_F(|\mathbf k-\mathbf q|)-n_F(k)}{q_0-k+|\mathbf k-\mathbf q|}+\frac{n_F(-|\mathbf k-\mathbf q|)-n_F(-k)}{q_0+k-|\mathbf k-\mathbf q|}\\
&\qquad-\frac{n_F(|\mathbf k-\mathbf q|)-n_F(-k)}{q_0+k+|\mathbf k-\mathbf q|}-\frac{n_F(-|\mathbf k-\mathbf q|)-n_F(k)}{q_0-k-|\mathbf k-\mathbf q|}\bigg]\\
&=\frac1{4k|\mathbf k-\mathbf q|}\bigg[\frac{n_F(|\mathbf k-\mathbf q|)-n_F(k)}{q_0-k+|\mathbf k-\mathbf q|}-\frac{n_F(|\mathbf k-\mathbf q|)-n_F(k)}{q_0+k-|\mathbf k-\mathbf q|}\\
&\qquad-\frac{n_F(|\mathbf k-\mathbf q|)+n_F(k)\underbrace{-1}_{(*)}}{q_0+k+|\mathbf k-\mathbf q|}+\frac{n_F(|\mathbf k-\mathbf q|)+n_F(k)\underbrace{-1}_{(*)}}{q_0-k-|\mathbf k-\mathbf q|}\bigg].
\end{aligned}
$$

$(*)$：divergent vacuum term，会被 renormalization 移除。

利用 $q_0,q\sim O(eT)$，$k\sim O(T)$：

$$
{}|\vec k-\vec q|=\sqrt{k^2+q^2-2\vec k\cdot\vec q}=k-\hat k\cdot\vec q+O\Big(\frac{q^2}k\Big)
\ \Rightarrow\ n_F(|\vec k-\vec q|)\simeq n_F(k)-\hat k\cdot\vec q\,\frac{dn_F(k)}{dk}.
$$

从而

$$
\frac{n_F(|\vec k-\vec q|)-n_F(k)}{q_0\mp(k-|\vec k-\vec q|)}\simeq-\frac{dn_F(k)}{dk}\frac{\hat k\cdot\vec q}{q_0\mp\hat k\cdot\vec q},\qquad
\frac{n_F(|\vec k-\vec q|)+n_F(k)}{q_0\pm(k+|\vec k-\vec q|)}\simeq\pm\frac{n_F(k)}k,
$$

得

>
> $$\mathcal I_1\simeq\frac1{4k^2}\Big[\frac{dn_F(k)}{dk}\Big(\frac{\hat k\cdot\vec q}{q_0+\hat k\cdot\vec q}-\frac{\hat k\cdot\vec q}{q_0-\hat k\cdot\vec q}\Big)-\frac{2n_F(k)}k\Big].$$
>

再来求 $\mathcal I_2$，由 $\partial_\tau e^{-i\omega_n\tau}=-i\omega_ne^{-i\omega_n\tau}$，则

$$
\begin{aligned}
\mathcal I_2&=T\sum_n\sum_{\eta_1\eta_2}\frac{\eta_1\eta_2}{4k|\vec k-\vec q|}\int_0^\beta d\tau_1\int_0^\beta d\tau_2\Big(\frac\partial{\partial\tau_1}e^{-i\omega_n\tau_1}\Big)e^{-\eta_1k\tau_1}e^{-(i\omega_n-i\nu_m+\eta_2|\vec k-\vec q|)\tau_2}\\
&\qquad\times\big[1-n_F(\eta_1k)\big]\big[1-n_F(\eta_2|\vec k-\vec q|)\big],
\end{aligned}
$$

$$
\int_0^\beta d\tau_1\Big(\frac\partial{\partial\tau_1}e^{-i\omega_n\tau_1}\Big)e^{-\eta_1k\tau_1}\overset{\text{分部积分}}{=}
\underbrace{-e^{-\eta_1k/T}-1}_{\text{(a)}}+\eta_1k\underbrace{\int_0^\beta d\tau_1\,e^{(-i\omega_n-\eta_1k)\tau_1}}_{\text{与 $\mathcal I_1$ 类似，但多一个 $\eta_1$}},
$$

<strong>(a)：$\displaystyle\sum_{\eta_1}\eta_1\big(-e^{-\eta_1k/T}-1\big)\big[1-n_F(\eta_1k)\big]=\sum_{\eta_1}\eta_1=0$。</strong>从而

$$
\begin{aligned}
\mathcal I_2&=T\sum_n\sum_{\eta_1\eta_2}\frac{\eta_1^2\eta_2}{4k|\vec k-\vec q|}\int_0^\beta d\tau_1\int_0^\beta d\tau_2\,e^{-(i\omega_n+\eta_1k)\tau_1}e^{-(i\omega_n-i\nu_m+\eta_2|\vec k-\vec q|)\tau_2}\\
&\qquad\times\big[1-n_F(\eta_1k)\big]\big[1-n_F(\eta_2|\vec k-\vec q|)\big].
\end{aligned}
$$

类似可得

>
> $$\mathcal I_2\simeq-\frac1{4k}\frac{dn_F(k)}{dk}\Big(\frac{\hat k\cdot\vec q}{q_0+\hat k\cdot\vec q}+\frac{\hat k\cdot\vec q}{q_0-\hat k\cdot\vec q}\Big).$$
>

<strong>Summary：</strong>关注 Soft Momentum $Q\sim O(eT)$ Self energy $\Pi_{\mu\nu}(Q)$ 表达式中 Hard Momentum $K\sim O(T)$ 的求和，利用其量级特点，对 $\Pi_{\mu\nu}$ 作近似。

#### 下面来求自能 $\Pi_{\mu\nu}$

$$
\Pi_{\mu\nu}(Q)\simeq8e^2\frac TV\sum_K\underbrace{\frac{K_\mu K_\nu}{K^2(K-Q)^2}}_{\text{{Matsubara sum 部分}}}-4e^2g_{\mu\nu}\underbrace{\frac TV\sum_K\frac1{(K-Q)^2}}_{\text{}=\frac{T^2}{24}\text{}},
$$

其中 Matsubara sum 部分按指标分为

$$
\begin{aligned}
\mu=\nu=0\text{：}&\quad T\sum_n\frac{k_0^2}{K^2(K-Q)^2}=T\sum_n\frac{K^2+k^2}{K^2(K-Q)^2}\\&\quad=T\sum_n\frac1{(K-Q)^2}+k^2T\sum_n\frac1{K^2(K-Q)^2},\\
\mu=0,\nu=i\text{：}&\quad T\sum_n\frac{k_0k_i}{K^2(K-Q)^2}=k_iT\sum_n\frac{-i\omega_n}{K^2(K-Q)^2},\\
\mu=i,\nu=j\text{：}&\quad T\sum_n\frac{k_ik_j}{K^2(K-Q)^2}=k_ik_j\sum_n\frac1{K^2(K-Q)^2}.
\end{aligned}
$$

而

$$
\begin{aligned}
\mathcal I_1&=T\sum_n\frac1{K^2(K-Q)^2}\simeq\frac1{4k^2}\Big[\frac{dn_F(k)}{dk}\Big(\frac{\hat k\cdot\vec q}{q_0+\hat k\cdot\vec q}-\frac{\hat k\cdot\vec q}{q_0-\hat k\cdot\vec q}\Big)-\frac{2n_F(k)}k\Big],\\
\mathcal I_2&=T\sum_n\frac{-i\omega_n}{K^2(K-Q)^2}\simeq-\frac1{4k}\frac{dn_F(k)}{dk}\Big(\frac{\hat k\cdot\vec q}{q_0+\hat k\cdot\vec q}+\frac{\hat k\cdot\vec q}{q_0-\hat k\cdot\vec q}\Big).
\end{aligned}
$$

#### 00-component

$$
\Pi_{00}(Q)=-\frac{e^2T^2}6+2e^2\int\frac{d^3k}{(2\pi)^3}\Big[-\frac{2n_F(k)}k+\frac{dn_F(k)}{dk}\Big(\frac{\hat k\cdot\vec q}{q_0+\hat k\cdot\vec q}-\frac{\hat k\cdot\vec q}{q_0-\hat k\cdot\vec q}\Big)\Big]
$$

$\Downarrow$ 可分为径向 & 角向的积分

$$
\begin{aligned}
\text{Angular：}&\quad\int\frac{d\Omega}{4\pi}\Big(\frac{\hat k\cdot\vec q}{q_0+\hat k\cdot\vec q}-\frac{\hat k\cdot\vec q}{q_0-\hat k\cdot\vec q}\Big)
=\frac12\int_{-1}^1dx\Big(\frac x{x+q_0/q}+\frac x{x-q_0/q}\Big)=2-\frac{q_0}q\ln\frac{q_0+q}{q_0-q},\\
\text{Radial：}&\quad\int_0^\infty\frac{dk\,k^2}{2\pi^2}\frac{dn_F(k)}{dk}=-\int_0^\infty\frac{dk\,k^2}{2\pi^2}\frac{2n_F(k)}k=-\frac{T^2}{12}.
\end{aligned}
$$

$$
\begin{aligned}
\Rightarrow\ \Pi_{00}&=-\frac{e^2T^2}3\Big(1-\frac{q_0}{2q}\ln\frac{q_0+q}{q_0-q}\Big)
=-\frac{e^2T^2}3\Big(1-\frac{q_0}q\int\frac{d\Omega}{4\pi}\frac1{\cos\theta+q_0/q}\Big).
\end{aligned}
$$

#### 0i-component

$$
\Pi_{0i}=-\hat q_i\frac{e^2T^2}3\frac{q_0}q\Big(1-\frac{q_0}{2q}\ln\frac{q_0+q}{q_0-q}\Big)
=-\frac{e^2T^2}3\frac{q_0}q\int\frac{d\Omega_k}{4\pi}\frac{\hat k_i}{\cos\theta+q_0/q},\qquad\cos\theta=\hat k\cdot\hat q.
$$

#### ij-component

$$
\Pi_{ij}=\frac{e^2T^2}3\frac{q_0}q\int\frac{d\Omega_k}{4\pi}\frac{\hat k_i\hat k_j}{\cos\theta+q_0/q}.
$$

$\Downarrow$ summerization：

>
> $$\Pi^{\rm HTL}_{\mu\nu}(Q)=m_E^2\Big(\frac{q_0}q\int\frac{d\Omega}{4\pi}\frac{\hat K_\mu\hat K_\nu}{\hat k\cdot\hat q+q_0/q}-g_{\mu0}g_{\nu0}\Big), \qquad \hat K_\mu=(1,\hat k),\quad\hat K^\mu=(1,-\hat k).$$
>
> **electrical screening mass**$m_E^2=\dfrac{e^2T^2}3$.
>

发现 HTL Self Energy 满足 **横向条件**（transverse condition）

$$
Q_\mu\Pi^{\mu\nu}_{\rm HTL}=0.
$$

------------------------------------------------------------------------

#### 用 $\Pi_{\rm HTL}$ 复现 electrical screening mass

$\Pi_{\rm HTL}$ 也可分解为（$\Pi^{\mu\nu}$ 中仅有 2 个独立部分，$\Pi_T$、$\Pi_L$ 或 $\Pi^{00}$、$\Pi^\mu{}_\mu$）

$$
\Pi^{\mu\nu}(Q)=\Pi_T(Q)P_T^{\mu\nu}+\Pi_L(Q)P_L^{\mu\nu},
$$

$$
\begin{aligned}
\Pi_L(Q)&=-\frac{Q^2}{q^2}\Pi^{00}(Q),&
\Pi_T(Q)&=\frac12\Big[\Pi^\mu{}_\mu(Q)+\frac{Q^2}{q^2}\Pi^{00}(Q)\Big]
=\frac12\Big[\frac{q_0^2}{q^2}\Pi^{00}(Q)-\Pi^{ii}(Q)\Big].
\end{aligned}
$$

**$\Downarrow$ 结合之前已求得的 $\Pi^{\mu\nu}$ 各分量**

$$
\begin{aligned}
\Pi_L(Q)&=-\frac{m_E^2}2\frac{q_0}q\Big[\Big(1-\frac{q_0^2}{q^2}\Big)H\Big(\frac{q_0}q\Big)+\frac{q_0}q\Big],\\
\Pi_T(Q)&=-m_E^2\Big(1-\frac{q_0^2}{q^2}\Big)\Big[1-\frac{q_0}qH\Big(\frac{q_0}q\Big)\Big],\qquad
H(x)\equiv\frac12\ln\frac{x+1}{x-1}.
\end{aligned}
$$

验证发现

$$
\lim_{q\to0}\Pi_T(q_0=0,\vec q)=0,\qquad\lim_{q\to0}\underbrace{\Pi_L(q_0=0,\vec q)=-m_E^2}_{\text{{说明 HTL 用于 IR divergence resummation 已足够}}}.
$$

## Electron Self Energy $\Sigma$ with HTL Approximation

**现在再来修正电子**（之前未修正过电子的传播子）

$$
S^{-1}(P)-S_0^{-1}(P)=\Sigma(P).
$$

One-loop level correction：

![图 14](/posts/finite-temperature-qft-note-7/fig_14.png)

**得 $\Sigma(P)=e^2\dfrac TV\displaystyle\sum_K\Delta_0^{\mu\nu}(K)\gamma_\mu S_0(P-K)\gamma_\nu$。**

electron self-energy 一般为 gauge dependent，但对于 HTL 是 gauge-indep.  
取 Feynman Gauge（$\xi=1$）

$$
\Sigma(P)=-e^2\frac TV\sum_K\frac{\gamma_\mu(P\!\!\!/-K\!\!\!/)\gamma^\mu}{K^2(P-K)^2}.
$$

类似地，在 HTL 中，$P_\mu\sim O(eT)$，$K_\mu\sim O(T)$ **$(P\!\!\!/-K\!\!\!/)\simeq-K\!\!\!/$，$\gamma_\mu K\!\!\!/\gamma^\mu=-2K\!\!\!/$**

$$
\Rightarrow\ \Sigma(P)=-2e^2\frac TV\sum_K\frac{K\!\!\!/}{K^2(P-K)^2}.
$$

同样应求一组 Matsubara sum

$$
\mathcal I_3=T\sum_n\frac1{K^2(P-K)^2},\qquad\mathcal I_4=T\sum_n\frac{-i\omega_n}{K^2(P-K)^2}
$$

（与 $\mathcal I_1$、$\mathcal I_2$ 不同，此处对 Bosonic Matsubara mode 求和，因为 $K$ 为光子动量）。 过程类似，得

$$
\begin{aligned}
\mathcal I_3&\simeq\frac{n_B(k)+n_F(k)}{4k^2}\Big(\frac1{p_0-\hat k\cdot\vec p}-\frac1{p_0+\hat k\cdot\vec p}\Big),\\
\mathcal I_4&\simeq\frac{n_B(k)+n_F(k)}{4k}\Big(\frac1{p_0-\hat k\cdot\vec p}+\frac1{p_0+\hat k\cdot\vec p}\Big).
\end{aligned}
$$

Matsubara sum 之后为 $\int\frac{d^3k}{(2\pi)^3}$ 积分，类似分为**径向 & 角向**：

$$
\int_0^\infty k\,dk\,n_B(k)=\frac{\pi^2T^2}6,\qquad\int_0^\infty k\,dk\,n_F(k)=\frac{\pi^2T^2}{12}.
$$

$\Sigma$ 仍可分解

$$
\begin{aligned}
\Sigma(p_0,\vec p)&=\gamma^0\Sigma_0(p_0,\vec p)-\vec\gamma\cdot\vec\Sigma(p_0,\vec p),\\
{\Sigma_0(p_0,\vec p)}&{{}=-2e^2\int_0^\infty\frac{dk\,k^2}{2\pi^2}\int\frac{d\Omega}{4\pi}\mathcal I_4,}\\
{\Sigma_i(p_0,\vec p)}&{{}=-2e^2\int_0^\infty\frac{dk\,k^2}{2\pi^2}\int\frac{d\Omega}{4\pi}k_i\mathcal I_3,}
\end{aligned}
$$

>
> $$\Rightarrow\ \Sigma(p_0,\vec p)=\frac{m_f^2}p\Big\{\gamma^0H\Big(\frac{p_0}p\Big)+\vec\gamma\cdot\hat p\Big[1-\frac{p_0}pH\Big(\frac{p_0}p\Big)\Big]\Big\},$$
>
> **费米子热质量**（fermion thermal mass）：$m_f=\frac18e^2T^2$.
>

利用 HTL 近似下的 $\Pi^{\mu\nu}(Q)$ 和 $\Sigma(Q)$，可以计算 hot QED plasma 中的元激发。

------------------------------------------------------------------------

#### Remarks on HTL

1.  也可用于 near the light cone $|q_0^2-q^2|\ll T^2$ region.

2.  HTL Approx 满足 Ward identity $\Rightarrow$ 满足 current conservation.

3.  **之后看到可以从 Kinetic Equation 导出 HTL**，  
    说明 HTL 是一种 quasi-classical approximation。

4.  我们仅推导了 hot QED 的 HTL，对于 hot QCD，基本类似，  
仅有 $m_E$，$m_f$ 有修正

$$
\begin{cases}
    m_E^2=\frac13g^2T^2\big(N_c+\frac{N_f}2\big),\\[2pt]
    m_f^2=\frac18g^2T^2\,\frac{N_c^2-1}{2N_c}.
    \end{cases}
$$

<!-- -->

1.  可以将 HTL Approx. 得到的自能放入 Propagator 中，以此作为基本的 Propagator，从而构造 HTL Effective Theory。

2.  new effective perturbation theory 也可被建立

$$
\mathcal L_g=-\frac{m_E^2}2\operatorname{Tr}\Big[F_{\mu\alpha}\int\frac{d\Omega}{4\pi}\frac{\hat K^\alpha\hat K^\beta}{(\hat K\cdot D)^2}F_\beta{}^\mu\Big],\qquad
    F^{\mu\nu}\equiv F^{\mu\nu}_aT^a,\quad D^\mu\equiv\partial^\mu+igA^\mu.
$$

gluon effective Lagrangian in momentum space：

$$
\mathcal L_g=-\frac12\sum_QA^a_\mu(Q)\frac{\Pi^{\mu\nu}_{\rm HTL}(Q)}{T^2}A^a_\nu(-Q).
$$

Covariant derivative $D^\mu$ recovers gauge invariance, hence generates correct effective HTL 3-gluon & 4-gluon vertices.

quark 也有

$$
\mathcal L_q=im_f^2\,\bar\psi\gamma^\mu\int\frac{d\Omega}{4\pi}\frac{\hat K_\mu}{\hat K\cdot D}\psi,\qquad
    \text{动量空间}\quad\mathcal L_q=-\sum_P\bar\psi(P)\frac{\Sigma(P)}T\psi(-P).
$$

$D^\mu$ again recovers gauge invariance & correct effective HTL quark-gluon vertex.

3.  利用这些 effective Lagrangian，可发展一套 variational/optimized perturbation theory。

## 4.5　HTL from Kinetic Theory

![图 15](/posts/finite-temperature-qft-note-7/fig_15.png)

考虑 Hot QED 的等离子体

$$
f(\vec x,\vec k,t)\ \text{为 phase space distribution}.
$$

**玻尔兹曼方程**（Boltzmann Equation）：

$$
\underbrace{Df(\vec x,\vec k,t)}_{\text{{Diffusion}}}\equiv\frac{\partial f}{\partial t}+\vec v\cdot\frac{\partial f}{\partial\vec x}+\vec F\cdot\frac{\partial f}{\partial\vec k}=\underbrace{C[f]}_{\text{{Collision}}}.
$$

weak coupling $\Rightarrow$ 碰撞很弱 $\Rightarrow$ **$Df(\vec x,\vec k,t)=0$**

<strong>本例中 $T\gg e^2/\bar r$，$\bar r\sim1/T$ 为平均粒子间距，</strong>从而动能 $\gg$ 相互作用能。

假设近平衡态

$$
\begin{aligned}
f(\vec x,\vec k,t)&=\underbrace{f^{(0)}(\vec k)}_{\text{系统均匀 \& 稳定}}+f^{(1)}(\vec x,\vec k,t)\\
\Rightarrow\ \frac{\partial f^{(1)}}{\partial t}+\vec v\cdot\frac{\partial f^{(1)}}{\partial\vec x}&=-e\underbrace{(\vec E+\vec v\times\vec B)}_{\text{{弱场}}}\cdot\frac\partial{\partial\vec k}\big[f^{(0)}(\vec k)+f^{(1)}(\vec x,\vec k,t)\big]\\
&\simeq-e(\vec E+\vec v\times\vec B)\cdot\frac\partial{\partial\vec k}f^{(0)}(\vec k).
\end{aligned}
$$

再由旋转对称性（各向同性），磁场 $\vec B$ 不对 $f^{(1)}$ 有贡献。

------------------------------------------------------------------------

induced charge density

$$
\rho_{\rm ind}(\vec x,t)=e\underbrace{\int\frac{d^3\vec k}{(2\pi)^3}}_{\text{{仅考虑空间分布}}}f^{(1)}(\vec x,\vec k,t),
$$

induced current density

$$
\vec j_{\rm ind}(\vec x,t)=e\int\frac{d^3\vec k}{(2\pi)^3}\vec v\,f^{(1)}(\vec x,\vec k,t).
$$

可总结为 4-current

$$
j^\mu_{\rm ind}(\vec x,t)=e\int\frac{d^3k}{(2\pi)^3}v^\mu f^{(1)}(\vec x,\vec k,t),\qquad v^\mu=(1,\vec v).
$$

**有电流守恒 $\partial_\mu j^\mu=0$，因为**

$$
\begin{aligned}
\partial_\mu j^\mu&=e\int\frac{d^3k}{(2\pi)^3}\Big(\frac\partial{\partial t}v^0f^{(1)}+\frac\partial{\partial\vec x}\cdot\vec vf^{(1)}\Big)
=e\int\frac{d^3k}{(2\pi)^3}\,\big[-e(\vec E+\vec v\times\vec B)\big]\cdot\frac\partial{\partial\vec k}f^{(1)}=0.
\end{aligned}
$$

------------------------------------------------------------------------

平衡态的 plasma，中性 $\Rightarrow$ $\rho_{\rm eq}=0$，$\vec j_{\rm eq}=\vec 0$。

现在引入一个 weak & slow varying external EM field  
**source 记为**$j^\mu_{\rm cl}(\vec x,t)=(\rho_{\rm cl},\vec j_{\rm cl})$current source  
**假设此 source 被绝热地 turn on from $t=-\infty$**  
希望用 Kinetic Theory 求出 plasma 的响应（也可用 LRT 求出）  
$\Downarrow$ 之后计算时，总的 EM field 应由 $j^\mu_{\rm cl}$、$j^\mu_{\rm ind}$ 共同 determine $\to$ 未修正的 Maxwell Eqn.（不在电介质内的）

$$
\begin{aligned}
\text{{定义 Polarization}}\quad&\frac{\partial\vec P}{\partial t}=\vec j_{\rm ind},\qquad\nabla\cdot\vec P=-\rho_{\rm ind},\\
\text{定义 Displacement（电位移矢量）}\quad&\vec D=\vec E+\vec P,\\
&\nabla\times\vec E=-\frac{\partial\vec B}{\partial t},\qquad\nabla\cdot\vec B=0,\\
&\nabla\times\vec B=\vec j_{\rm cl}+\frac{\partial\vec D}{\partial t},\qquad\nabla\cdot\vec D=\rho_{\rm cl}.
\end{aligned}
$$

#### Fourier Transformed Maxwell Equation

$$
\begin{aligned}
E(\vec x,t)&=\int\frac{d^4Q}{(2\pi)^4}e^{-i(q_0t-\vec q\cdot\vec x)}\tilde E(q_0,\vec q),\\
B(\vec x,t)&=\int\frac{d^4Q}{(2\pi)^4}e^{-i(q_0t-\vec q\cdot\vec x)}\tilde B(q_0,\vec q),
\end{aligned}
$$

$$
\Downarrow\qquad
\begin{aligned}
&q\times\tilde E=q_0\tilde B, &&q\cdot\tilde B=0,\\
&q\times\tilde B=-i\tilde j_{\rm cl}-q_0\tilde D, &&q\cdot\tilde D=-i\tilde\rho_{\rm cl}.
\end{aligned}
$$

现在

$$
\left\{
\begin{aligned}
&\text{非平衡态分布} &&\frac{\partial f^{(1)}}{\partial t}+\vec v\cdot\frac{\partial f^{(1)}}{\partial\vec x}=-e(\vec E+\vec v\times\vec B)\frac\partial{\partial\vec k}f^{(0)},\\
&\text{induced current/charge} &&j^\mu_{\rm ind}(\vec x,t)=e\int\frac{d^3\vec k}{(2\pi)^3}v^\mu f^{(1)}(\vec x,\vec k,t),\\
&\text{Maxwell Equation} &&\nabla\times\vec E=-\frac{\partial\vec B}{\partial t},\quad\nabla\cdot\vec B=0,\quad
\nabla\times\vec B=\vec j_{\rm cl}+\frac{\partial\vec D}{\partial t},\quad\nabla\cdot\vec D=\rho_{\rm cl},
\end{aligned}
\right.
$$

构成闭合方程组：**Vlasov equations**，对于给定外源（$\vec j_{\rm cl}$、$\rho_{\rm cl}$）可以自洽求解。

------------------------------------------------------------------------

平衡态 $f^{(0)}$ 各向同性 $\Rightarrow$ $f^{(0)}(\vec k)=f^{(0)}(k)$，$k=|\vec k|$。  
**由** $\displaystyle\frac{\partial f^{(1)}}{\partial t}+\vec v\cdot\frac{\partial f^{(1)}}{\partial\vec x}=-e(\vec E+\vec v\times\vec B)\cdot\underbrace{\frac\partial{\partial\vec k}f^{(0)}}_{\text{}=\frac{df^{(0)}}{dk}\hat k\text{}}$

$$
\Downarrow\qquad
f^{(1)}(\vec x,\vec k,t)=-e\frac{df^{(0)}}{dk}\int_{-\infty}^tdt'\,\hat k\cdot\vec E\big(\vec x-\vec v(t-t'),t'\big)e^{\eta t'},
$$

$\eta=0^+$ $\Rightarrow$ **外场 adiabatically switched on**。

**由** $j^\mu_{\rm ind}(\vec x,t)=e\displaystyle\int\frac{d^3\vec k}{(2\pi)^3}v^\mu f^{(1)}(\vec x,\vec k,t)$，$\tau=t-t'$：

$$
\begin{aligned}
\rho_{\rm ind}(\vec x,t)&=-e^2\int\frac{d^3\vec k}{(2\pi)^3}\frac{df^{(0)}}{dk}\int_0^\infty d\tau\,\hat k\cdot\vec E(\vec x-\vec v\tau,t-\tau)e^{-\eta\tau},\\
\vec j_{\rm ind}(\vec x,t)&=-e^2\int\frac{d^3\vec k}{(2\pi)^3}\frac{df^{(0)}}{dk}\vec v\int_0^\infty d\tau\,\hat k\cdot\vec E(\vec x-\vec v\tau,t-\tau)e^{-\eta\tau}.
\end{aligned}
$$

------------------------------------------------------------------------

考虑 ultrarelativistic plasma<strong>$M=0$</strong>  
作 Fourier 变换，并将 $\vec k$ 积分的角向 & 径向 decouple

$$
\begin{aligned}
\tilde\rho_{\rm ind}(q_0,\vec q)&=-ie^2\int_0^\infty\frac{dk\,k^2}{2\pi^2}\frac{df^{(0)}}{dk}\int\frac{d\Omega}{4\pi}\frac{\hat k\cdot\tilde E(q_0,\vec q)}{q_0-\vec q\cdot\hat k+i\eta},\\
\tilde{\vec j}_{\rm ind}(q_0,\vec q)&=-ie^2\int_0^\infty\frac{dk\,k^2}{2\pi^2}\frac{df^{(0)}}{dk}\int\frac{d\Omega}{4\pi}\frac{\hat k\,\hat k\cdot\tilde E(q_0,\vec q)}{q_0-\vec q\cdot\hat k+i\eta}.
\end{aligned}
$$

**$f^{(0)}(k)$ 为 massless Fermi distribution，则**

$$
\int_0^\infty\frac{dk\,k^2}{2\pi^2}\frac{df^{(0)}}{dk}=-\frac{T^2}{12}
$$

$$
\begin{aligned}
\Rightarrow\ \tilde\rho_{\rm ind}(q_0,\vec q)&=m_E^2\,i\int\frac{d\Omega}{4\pi}\frac{\hat k\cdot\tilde E(q_0,\vec q)}{q_0-\vec q\cdot\hat k+i\eta},\qquad m_E^2=\frac{e^2T^2}3,\\
\tilde{\vec j}_{\rm ind}(q_0,\vec q)&=m_E^2\,i\int\frac{d\Omega}{4\pi}\frac{\hat k\,\hat k\cdot\tilde E(q_0,\vec q)}{q_0-\vec q\cdot\hat k+i\eta}.
\end{aligned}
$$

（动量空间）$\vec j_{\rm ind}$ 可用 **介电张量**（permittivity tensor） 表达

$$
\tilde D^l=\varepsilon_{lm}\tilde E^m=\tilde E^l+\underbrace{\tilde P^l}_{\sim}=\tilde E^l+\underbrace{\frac i{q_0}\tilde j^l_{\rm ind}}_{\sim},
$$

由于 $\vec j_{\rm ind}=\frac{\partial\vec P}{\partial t}$，故 $\tilde{\vec P}=\frac i{q_0}\tilde{\vec j}_{\rm ind}$。

$$
\tilde D^l=\varepsilon_{lm}\tilde E^m=\tilde E^l+\tilde P^l=\tilde E^l+\frac i{q_0}\tilde j^l_{\rm ind},\qquad
\tilde j^l_{\rm ind}(q_0,\vec q)=m_E^2\,i\int\frac{d\Omega}{4\pi}\frac{\hat k^l\hat k^m}{q_0-\vec q\cdot\hat k+i\eta}\tilde E^m,
$$

$$
\begin{aligned}
\text{从而}\quad\varepsilon_{lm}&=\delta_{lm}+\frac i{q_0}m_E^2\,i\int\frac{d\Omega}{4\pi}\frac{\hat k^l\hat k^m}{q_0-\vec q\cdot\hat k+i\eta}\\
&=\delta_{lm}-\frac{m_E^2}{q_0}\int\frac{d\Omega}{4\pi}\frac{\hat k_l\hat k_m}{q_0-\vec q\cdot\hat k+i\eta}\qquad\text{{得到介电张量表达式}}
\end{aligned}
$$

------------------------------------------------------------------------

可将 $\varepsilon_{lm}$ 分解为 transverse（横场）& longitudinal（纵场）

$$
\varepsilon_{lm}=(\delta_{lm}-\hat q_l\hat q_m)\varepsilon_T+\hat q_l\hat q_m\varepsilon_L,
$$

$$
\begin{aligned}
{\varepsilon_T}&{{}=1-\frac{m_E^2}{2q_0^2}\Big[x^2+\frac{x(1-x^2)}2\ln\frac{x+1}{x-1}\Big],}\qquad x=q_0/q,\\
{\varepsilon_L}&{{}=1-\frac{m_E^2}{q^2}\Big[\frac x2\ln\frac{x+1}{x-1}-1\Big].}
\end{aligned}
$$

------------------------------------------------------------------------

对比 HTL 的自能结果

$$
\Pi^{\mu\nu}(Q)=\Pi_T(Q)P_T^{\mu\nu}+\Pi_L(Q)P_L^{\mu\nu},
$$

$$
\left\{
\begin{aligned}
\Pi_T(Q)&=-\frac{m_E^2}2\Big[x^2+\frac{x(1-x^2)}2\ln\frac{x+1}{x-1}\Big],\\
\Pi_L(Q)&=-m_E^2(1-x^2)\Big(1-\frac x2\ln\frac{x+1}{x-1}\Big),
\end{aligned}\right.
$$

有$\displaystyle\varepsilon_L=1+\frac{\Pi_L(Q)}{Q^2},\qquad\varepsilon_T=1+\frac{\Pi_T(Q)}{Q^2}.$

可写成更紧凑的形式

$$
\tilde j^\mu_{\rm ind}(q_0,\vec q)=m_E^2\,i\int\frac{d\Omega}{4\pi}v^\mu\frac{\hat k\cdot\tilde E(q_0,\vec q)}{q_0-\vec q\cdot\hat k+i\eta}.
$$

由 LRT

$$
j^\mu_{\rm ind}(x)=\int d^4y\,\Pi^{\mu\nu}_{\underset{\text{{retarded GF}}}{R}}(x-y)A_\nu(y)
\quad\Downarrow\quad
\tilde j^\mu_{\rm ind}(q_0,\vec q)=\Pi_R^{\mu\nu}(x-y)\tilde A_\nu(q_0,\vec q).
$$

由

$$
\vec E=-\frac{\partial\vec A}{\partial t}-\nabla A_0,\qquad\tilde E=iq_0\tilde A-i\vec q\tilde A_0,
$$

从而

$$
\tilde j^\mu_{\rm ind}(q_0,\vec q)=m_E^2\,i\int\frac{d\Omega}{4\pi}v^\mu\frac{\hat k\cdot\tilde E(q_0,\vec q)}{q_0-\vec q\cdot\hat k+i\eta}
=m_E^2\int\frac{d\Omega}{4\pi}v^\mu\frac{\hat k\cdot\hat q\,\tilde A_0-x\,\hat k\cdot\tilde A}{x+i\eta-\hat k\cdot\hat q}.
$$

从中可读出 $\Pi_R^{\mu\nu}$，与 HTL 结果相同。

## 参考文献

1.  何联毅（Lianyi He）. Finite Temperature Field Theory（课程录像）. 清华大学; bilibili BV12b4y1t7Sg.
