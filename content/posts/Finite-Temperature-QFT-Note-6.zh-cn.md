---
title: "😱有限温度量子场论笔记(6)｜微扰论、有限温费曼图、有限温量子电动力学、有限温量子色动力学、重整化"
date: 2022-05-07T18:59:29+08:00
draft: false
math: true
tags: ["Finite-Temperature Field Theory", "Quantum Field Theory", "Path Integral", "Handwritten Notes"]
categories: ["Physics Notes"]
---

有限温场论继续速成ing。。。

<!--more-->

本次笔记的内容包括Scalar、Dirac Spinor，以及 gauge field的有限温微扰论，与零温量子场论类似，也可以画费曼图来进行微扰展开，从而可以研究有限温的量子电动力学和量子色动力学（hot QED & hot QCD）。

本次笔记利用 $\phi^4$ 理论介绍了重整化的概念，并提出：只要零温量子场论中进行了合理的重整化，有限温中遇到的温度相关的紫外发散（UV divergence）都可以被消除，由此可以解决一部分有限温量子场论中遇到的发散问题，得到$\phi^4$、hot QED/QCD理论中最低阶的微扰近似。

还有一部分的红外发散（IR divergence）问题则由loop diagram的resummation解决，这在之后的Hard Thermal Loop一章中会具体提到。

**手写原稿 PDF：**[ftqft_06_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/ftqft_06/ftqft_06_handwritten.pdf)

**LaTeX 排版 PDF：**[ftqft_06_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/ftqft_06/ftqft_06_latex.pdf)

> 原文发表于知乎：<https://zhuanlan.zhihu.com/p/510866401>

---

## 1　微扰论

$$
\begin{aligned}
Z&=\mathcal N\int\mathcal D\phi\,e^{S[\phi]}=\mathcal N\int\mathcal D\phi\,e^{S_0[\phi]}e^{S_I[\phi]}=\mathcal N\int\mathcal D\phi\,e^{S_0[\phi]}\sum_{n=0}^\infty\frac1{n!}(S_I[\phi])^n\\
&=\sum_{n=0}^\infty\frac1{n!}\mathcal N\int\mathcal D\phi\,(S_I[\phi])^ne^{S_0[\phi]}
=Z_0\sum_{n=0}^\infty\frac1{n!}\frac{\mathcal N\int\mathcal D\phi\,(S_I[\phi])^ne^{S_0[\phi]}}{\mathcal N\int\mathcal D\phi\,e^{S_0[\phi]}}\\
&=Z_0\sum_{n=0}^\infty\frac1{n!}\big\langle S_I[\phi]^n\big\rangle_0\equiv Z_0Z_I .
\end{aligned}
$$

<strong>(1) $Z_I-1$ 为所有 </strong>真空图<strong>（vacuum diagram） 的和.</strong>

$$
\begin{gathered}
Z_0[J]=\mathcal N\int\mathcal D\phi\,\exp\Big\{S_0[\phi]+\int_XJ(X)\phi(X)\Big\},\\
\phi(X)\exp\Big\{S_0[\phi]+\int_YJ(Y)\phi(Y)\Big\}=\frac{\delta}{\delta J(X)}\exp\Big\{S_0[\phi]+\int_YJ(Y)\phi(Y)\Big\}.
\end{gathered}
$$

于是

$$
\begin{aligned}
\Rightarrow\ \big\langle(S_I[\phi])^n\big\rangle_{0,J}&=\frac{\mathcal N}{Z_0[J]}\int\mathcal D\phi\,(S_I[\phi])^n\exp\Big\{S_0[\phi]+\int_YJ(Y)\phi(Y)\Big\}\\
&=\frac{\mathcal N}{Z_0[J]}\int\mathcal D\phi\,\Big(S_I\Big[\frac{\delta}{\delta J(X)}\Big]\Big)^n\exp\Big\{S_0[\phi]+\int_YJ(Y)\phi(Y)\Big\}\\
&=\frac1{Z_0[J]}\Big(S_I\Big[\frac{\delta}{\delta J(X)}\Big]\Big)^nZ_0[J],
\end{aligned}
$$

$$
Z_I[J]=\sum_{n=0}^\infty\frac1{n!}\frac1{Z_0[J]}\Big(S_I\Big[\frac{\delta}{\delta J(X)}\Big]\Big)^nZ_0[J],\qquad
Z_I[J]-1=\sum_{n=1}^\infty\frac1{n!}\frac1{Z_0[J]}\Big(S_I\Big[\frac{\delta}{\delta J(X)}\Big]\Big)^nZ_0[J],
$$

$$
Z_0[J]=Z_0[0]\exp\Big\{\frac12\int_X\int_YJ(X)D(X-Y)J(Y)\Big\}.
$$

<strong>(2) $\ln Z_I$ 为所有 </strong>连通图<strong>（connected diagram） 的和.</strong>

$$
\langle A_1A_2\cdots A_n\rangle_c=\langle\tilde A_1\tilde A_2\cdots\tilde A_n\rangle,\qquad \tilde A=A-\langle A\rangle;
$$

$$
\ln Z_I=\langle S_I\rangle_{0,c}+\frac12\langle S_I^2\rangle_{0,c}+\cdots=\sum_{n=1}^\infty\frac1{n!}\big\langle(S_I[\phi])^n\big\rangle_{0,c}.
$$

## 2　Perturbations

1.  $\phi^4$ theory：

$$
\mathcal L_0=\frac12\big(\partial_\mu\phi\,\partial^\mu\phi-m^2\phi^2\big),\qquad \mathcal L_I=-\lambda\phi^4 .
$$

2.  Yukawa theory：

$$
\mathcal L_0=\bar\psi(i\partial\!\!\!/-M)\psi+\frac12\big(\partial_\mu\phi\,\partial^\mu\phi-m^2\phi^2\big),\qquad \mathcal L_I=g\bar\psi\phi\psi=g\phi\bar\psi\psi .
$$

3.  QED（covariant gauge）：

$$
\mathcal L_0=\bar\psi(i\partial\!\!\!/-M)\psi-\frac12(\partial_\mu A_\nu-\partial_\nu A_\mu)\partial^\mu A^\nu-\frac1{2\xi}(\partial_\mu A^\mu)^2+(\partial^\mu\bar C)(\partial_\mu C),\qquad
         \mathcal L_I=-e\bar\psi\gamma^\mu A_\mu\psi .
$$

4.  QCD（covariant gauge）：

$$
\begin{aligned}
      \mathcal L_0&=\sum_{f=1}^{N_f}\sum_{i=1}^{N_c}\bar\psi_i^f(i\partial\!\!\!/-M_f)\psi_i^f-\frac12\sum_{a=1}^{N_c^2-1}(\partial_\mu A_\nu^a-\partial_\nu A_\mu^a)\partial^\mu A_a^\nu
      -\frac1{2\xi}(\partial^\mu A_\mu^a)^2+\underbrace{(\partial^\mu\bar C_a)(\partial_\mu C_a)}_{\text{ghost field}},\\
      \mathcal L_I&=g\sum_{f=1}^{N_f}\sum_{i,j=1}^{N_c}\sum_{a=1}^{N_c^2-1}\bar\psi_i^f\gamma^\mu A_\mu^aT^a_{ij}\psi_j^f+gf^{abc}(\partial_\mu\bar C_a)A_b^\mu C_c\\
      &\quad-g\sum_{a,b,c=1}^{N_c^2-1}f^{abc}A_a^\mu A_b^\nu\partial_\mu A_\nu^c-\frac{g^2}4\sum_{a,b,c,d,e=1}^{N_c^2-1}f^{abe}f^{cde}A_a^\mu A_b^\nu A_\mu^cA_\nu^d .
      \end{aligned}
$$

Ghost field $\Rightarrow$ 求 Faddeev–Popov 行列式。

## 3　$\phi^4$ theory

$$
\ln Z_I=-\lambda\int_X\langle\phi^4(X)\rangle_{0,c}+O(\lambda^2),\qquad
\int_X\langle\phi^4(X)\rangle_0\equiv\int_X\Big\{\frac{\int\mathcal D\phi\,\phi^4(X)e^{S_0[\phi]}}{\int\mathcal D\phi\,e^{S_0[\phi]}}\Big\}.
$$

用 $\phi(X)=\sqrt{\frac\beta V}\sum_Ke^{-iK\cdot X}\phi_K$：

$$
\int_X\langle\phi^4(X)\rangle_0=\Big(\frac\beta V\Big)^2\sum_{K_1\cdots K_4}\frac{\int\mathcal D\phi_K\,\phi_{K_1}\phi_{K_2}\phi_{K_3}\phi_{K_4}e^{S_0[\phi]}}{\int\mathcal D\phi_K\,e^{S_0[\phi]}}\int_Xe^{-i(K_1+K_2+K_3+K_4)\cdot X},
$$

$$
\mathcal D\phi_K\equiv d\phi_0\prod_{K>0}d\mathrm{Re}\,\phi_K\,d\mathrm{Im}\,\phi_K,\qquad
S_0[\phi]=-\frac12\sum_K\frac{D_0^{-1}(K)}{T^2}\phi_K\phi_{-K},
$$

$$
D_0^{-1}(K)=m^2-K^2=\omega_n^2+E_k^2 .
$$

仅当 $K_1,K_2,K_3,K_4$ 成对时才非零：(1) $K_1=-K_2$，$K_3=-K_4$；(2) $K_1=-K_3$，$K_2=-K_4$；(3) $K_1=-K_4$，$K_2=-K_3$。从而

$$
\begin{aligned}
\int_X\langle\phi^4(X)\rangle_0&=\Big(\frac\beta V\Big)^2\sum_{K_1,K_2,K_3,K_4}\frac VT\frac1{\int\mathcal D\phi_K\,e^{S_0[\phi]}}\int\mathcal D\phi_K\,e^{S_0[\phi]}\phi_{K_1}\phi_{K_2}\phi_{K_3}\phi_{K_4}\\
&\qquad\times\Big[\delta^{(4)}_{K_1,-K_2}\delta^{(4)}_{K_3,-K_4}+\delta^{(4)}_{K_1,-K_3}\delta^{(4)}_{K_2,-K_4}+\delta^{(4)}_{K_1,-K_4}\delta^{(4)}_{K_2,-K_3}\Big]\\
&=\frac3{T^2V^2}\frac VT\sum_{K_1,K_2}\frac{\int\mathcal D\phi_K\,e^{S_0[\phi]}\phi_{K_1}\phi_{-K_1}\phi_{K_2}\phi_{-K_2}}{\int\mathcal D\phi_K\,e^{S_0[\phi]}} .
\end{aligned}
$$

其中

$$
\exp(S_0[\phi])=\exp\Big[-\frac12\frac{D_0^{-1}(0)}{T^2}\phi_0^2\Big]\prod_{K>0}\exp\Big\{-\frac{D_0^{-1}(K)}{T^2}\big[(\mathrm{Re}\,\phi_K)^2+(\mathrm{Im}\,\phi_K)^2\big]\Big\}.
$$

$K_1=0$ 时：

$$
\frac{\int d\phi_0\,\phi_0^2\,e^{-\frac12\frac{D_0^{-1}(0)}{T^2}\phi_0^2}}{\int d\phi_0\,e^{-\frac12\frac{D_0^{-1}(0)}{T^2}\phi_0^2}}=T^2D_0(0);
$$

$K_1\neq0$ 时：

$$
\frac{\int d\mathrm{Re}\,\phi_{K_1}d\mathrm{Im}\,\phi_{K_1}\big[(\mathrm{Re}\,\phi_{K_1})^2+(\mathrm{Im}\,\phi_{K_1})^2\big]\exp\{\cdots\}}{\int d\mathrm{Re}\,\phi_{K_1}d\mathrm{Im}\,\phi_{K_1}\exp\{\cdots\}}
=\frac{\int_0^\infty dr\,r^3\exp\big[-\frac{D_0^{-1}(K_1)}{T^2}r^2\big]}{\int_0^\infty dr\,r\exp\big[-\frac{D_0^{-1}(K_1)}{T^2}r^2\big]}=T^2D_0(K_1).
$$

从而

$$
\int_X\langle\phi^4(X)\rangle_0=3\frac VT\Big[\frac TV\sum_{K_1}D_0(K_1)\Big]\Big[\frac TV\sum_{K_2}D_0(K_2)\Big]=3\frac VT\Big[\frac TV\sum_KD_0(K)\Big]^2,
$$

$$
\ln Z_I=-\lambda\int_X\langle\phi^4(X)\rangle_{0,c}=-3\lambda\frac VT\mathcal T^2+O(\lambda^2).
$$

![图 1](/posts/finite-temperature-qft-note-6/fig_1.png)

tadpole diagram 的平方：**双泡图**（double bubble diagram）。

## 3.1　Matsubara sum

$$
T\sum_{n=-\infty}^{+\infty}D_0(-i\omega_n,\vec k)=T\sum_{n=-\infty}^{+\infty}\frac1{\omega_n^2+E_k^2}=\frac1E\Big(\frac12+\frac1{e^{\beta E}-1}\Big),
$$

$$
\mathcal T=\int\frac{d^3k}{(2\pi)^3}\frac1{E_k}\Big(\underbrace{\frac12}_{\text{divergent vacuum term}}+\underbrace{\frac1{e^{\beta E_k}-1}}_{\text{convergent thermal contribution}}\Big).
$$

发散的真空项与 mass renormalization at one loop level 相同。对于 massless boson：

$$
\mathcal T_T=\int\frac{d^3k}{(2\pi)^3}\frac1{E_k}\frac1{e^{\beta E_k}-1}=\frac1{2\pi^2}\int_0^\infty dk\,k^2\frac1k\frac1{e^{k/T}-1}
=\frac{T^2}{2\pi^2}\int_0^\infty dx\,\frac{x}{e^x-1}=\frac{T^2}{12}.
$$

> **【$\phi^4$ 理论一阶压强】**
> 
> $$p_I=\frac TV\ln Z_I=-3\lambda\mathcal T^2+O(\lambda^2)=-\frac{\lambda}{48}T^4+O(\lambda^2).$$
>

## 4　Feynman rules

$$
Z_0[J]=Z_0[0]\exp\Big\{\frac12\int_X\int_YJ(X)D(X-Y)J(Y)\Big\},\qquad
Z_I[J]=\sum_{n=0}^\infty\frac1{n!}\frac1{Z_0[J]}\Big(S_I\Big[\frac{\delta}{\delta J(X)}\Big]\Big)^nZ_0[J],
$$

$$
\frac{Z[J]}{Z_0}=\exp\Big\{S_I\Big[\frac{\delta}{\delta J}\Big]\Big\}\exp\Big\{\frac12\int_X\int_YJ(X)D_0(X-Y)J(Y)\Big\}.
$$

> **【有限温 Feynman rules（$\phi^4$）】**
>
> 1.  $n$-th order：$n$ vertices；
>
> 2.  combinatorial factor $1/n!$；
>
> 3.  each vertex：$-\lambda$，$\dfrac VT\delta^{(4)}_{K_f,K_i}=(2\pi)^3\delta^{(3)}(\vec k_f-\vec k_i)\dfrac1T\delta_{n_fn_i}$；
>
> 4.  internal line $=$ thermal propagator $D_0(K)=\dfrac1{m^2-K^2}=\dfrac1{E_k^2-k_0^2}=\dfrac1{\omega_n^2+E_k^2}$；
>
> 5.  对于 internal momenta 应有求和（积分）：$\dfrac TV\sum_K\equiv T\sum_n\int\dfrac{d^3k}{(2\pi)^3}$。

可由此计算 $\phi^4$ theory 的 2 阶微扰：两个顶点 $\times\ \times\ \to$

![图 2](/posts/finite-temperature-qft-note-6/fig_2.png)

$$
\begin{aligned}
24\ \text{(basketball, 内线 }K_1,\dots,K_4\text{)}&=24\frac1{2!}(-\lambda)^2\Big(\frac TV\Big)^4\sum_{K_1}\sum_{K_2}\sum_{K_3}\sum_{K_4}\Big[\frac VT\delta^{(4)}_{K_1+K_2+K_3+K_4,0}\Big]^2\\
&\qquad\times D_0(K_1)D_0(K_2)D_0(K_3)D_0(K_4),\\
72\ \text{(bubble chain)}&=72\frac1{2!}(-\lambda)^2\Big(\frac TV\Big)^4\sum_{K_1}\sum_{K_2}\sum_{K_3}\sum_{K_4}\Big[\frac VT\delta^{(4)}_{K_1+K_2+K_3,K_1}\Big]\\
&\qquad\times\Big[\frac VT\delta^{(4)}_{K_2+K_3+K_4,K_4}\Big]\\
&\qquad\times D_0(K_1)D_0(K_2)D_0(K_3)D_0(K_4),
\end{aligned}
$$

> **【$\phi^4$ 理论二阶】**
> 
> $$\begin{aligned} \ln Z_I^{(2)}&=36\lambda^2\frac VT\Big[\frac TV\sum_KD_0(K)\Big]^2\frac TV\sum_QD_0(Q)D_0(-Q)\\ &\quad+12\lambda^2\frac VT\Big(\frac TV\Big)^3\sum_{K,P,Q}\big[D_0(K)D_0(Q)D_0(P)D_0(-K-Q-P)\big]. \end{aligned}$$
>

不会出现 $(\delta^{(4)}_{K,Q})^2$ anomaly，因为此时为 Kronecker delta，值为 1。

## 5　Feynman rules for Yukawa theory

![图 3](/posts/finite-temperature-qft-note-6/fig_3.png)

**对于 closed fermion loop，应加入 $(-1)$ factor。**

最低阶为 2 阶：

![图 4](/posts/finite-temperature-qft-note-6/fig_4.png)

对应 contribution 为：

$$
\begin{aligned}
\ln Z_I^{(2)}&=\big(\text{dumbbell}\big)-\big(\text{loop with chord}\big)\\
&=\frac1{2!}g^2\frac VT\Big\{\frac TV\sum_K\sum_\alpha[S_0(K)]_{\alpha\alpha}\Big\}^2D_0(0)\\
&\quad-\frac1{2!}g^2\frac VT\Big(\frac TV\Big)^2\sum_{K,P}\sum_{\alpha,\beta}[S_0(K)]_{\alpha\beta}[S_0(P)]_{\beta\alpha}D_0(P-K).
\end{aligned}
$$

利用 trace，可写为

> **【Yukawa 理论二阶】**
> 
> $$\ln Z_I^{(2)}=\frac1{2!}g^2\frac VT\Big\{\frac TV\sum_K\operatorname{Tr}[S_0(K)]\Big\}^2D_0(0)-\frac1{2!}g^2\frac VT\Big(\frac TV\Big)^2\sum_{K,P}\operatorname{Tr}[S_0(K)S_0(P)]D_0(P-K).$$
>

## 6　Spectral density & mixed representation of the propagator

目的：简化 loop diagram 的计算。

**Cauchy 积分公式**（Cauchy integral formula）：$\displaystyle\Delta(z)=\frac1{2\pi i}\oint_Cdz'\,\frac{\Delta(z')}{z'-z}$。

若 $\Delta(z)$ 仅在实轴上有 singularities，则可用右图所示围道，从而

$$
\begin{aligned}
\Delta(z)&=\frac1{2\pi i}\int_{-\infty+i\eta}^{+\infty+i\eta}dz'\frac{\Delta(z')}{z'-z}-\frac1{2\pi i}\int_{-\infty-i\eta}^{+\infty-i\eta}dz'\frac{\Delta(z')}{z'-z}\\
&=\frac1{2\pi i}\int_{-\infty}^{+\infty}d\omega\frac{\Delta(\omega+i\eta)}{\omega-z+i\eta}-\frac1{2\pi i}\int_{-\infty}^{+\infty}d\omega\frac{\Delta(\omega-i\eta)}{\omega-z-i\eta}.
\end{aligned}
$$

大圆弧部分因为 $\lim_{|z|\to\infty}\Delta(z)=0$，故贡献为 0。

![图 5](/posts/finite-temperature-qft-note-6/fig_5.png)

<strong>若 $\omega\in\mathbb R$ 有 $\Delta(\omega)\in\mathbb R$，</strong>则（可在 $\omega\in\mathbb R$ 附近展开，则 $\Delta(\omega\pm i\eta)$ 应互为共轭）

$$
\Delta(\omega+i\eta)-\Delta(\omega-i\eta)=\Delta(\omega+i\eta)-\Delta^*(\omega+i\eta)=2i\,\mathrm{Im}\,\Delta(\omega+i\eta).
$$

令 $\rho(\omega)=2\,\mathrm{Im}\,\Delta(\omega+i\eta)$，从而得 **谱表示**（spectral representation）：

> **【谱表示】**
> 
> $$\Delta(z)=\frac1{2\pi}\int_{-\infty}^{+\infty}d\omega\,\frac{\rho(\omega)}{\omega-z},\qquad \rho(\omega)=2\,\mathrm{Im}\,\Delta(\omega+i\eta).$$
>

取 $z=\nu+i\delta$，$\delta>\eta$ 也为 $0^+$：

$$
\begin{aligned}
\Delta(\nu+i\delta)&=\frac1{2\pi}\int_{-\infty}^{+\infty}d\omega\frac{\rho(\omega)}{\omega-\nu-i\delta}
=\frac1{2\pi}P\!\int_{-\infty}^{+\infty}d\omega\frac{\rho(\omega)}{\omega-\nu}+\frac i2\int_{-\infty}^{+\infty}d\omega\,\rho(\omega)\delta(\omega-\nu)\\
&=\frac1{2\pi}P\!\int_{-\infty}^{+\infty}d\omega\frac{\rho(\omega)}{\omega-\nu}+\frac i2\rho(\nu).
\end{aligned}
$$

此处利用了 $\frac1{x-i\eta}=P\frac1x+i\pi\delta(x)$，**用于区分实部 & 虚部。** 从而 $\mathrm{Im}\,\Delta(\nu+i\delta)=\frac12\rho(\nu)$，这又回到 spectral density 定义。可用此式计算 spectral representation。

## 6.1　Free thermal propagator 的 spectral representation

$$
D_0(K)=D_0(k_0=-i\omega_n,\vec k)=\frac1{E_k^2-k_0^2}.
$$

现在将 $k_0$ 的取值范围从 $\{-i\omega_n\}$ 变为 $\mathbb C$，仍为上述表达式。**检查是否满足前述条件**： (1) poles 仅在 $\pm E_k\in\mathbb R$；(2) 在 $|\mathrm{Im}\,z|>0$ 解析；(3) $\lim_{|k_0|\to\infty}D_0(K)=0$。于是

$$
D_0(k_0=-i\omega_n,\vec k)=\frac1{2\pi}\int_{-\infty}^{+\infty}d\omega\,\frac{\rho_0(\omega,\vec k)}{\omega+i\omega_n},\qquad n\neq0;
$$

$n=0$ 可用适当的解析延拓达到。

此处

$$
\begin{aligned}
\rho_0(\omega,\vec k)&=2\,\mathrm{Im}\,D_0(\omega+i\eta,\vec k)=2\,\mathrm{Im}\Big[\frac1{E_k^2-(\omega+i\eta)^2}\Big]\\
&=\frac2{2E_k}\mathrm{Im}\Big[\frac1{E_k-\omega-i\eta}+\frac1{E_k+\omega+i\eta}\Big]\\
&=\frac1{E_k}\mathrm{Im}\Big[P\frac1{E_k-\omega}+i\pi\delta(E_k-\omega)+P\frac1{E_k+\omega}-i\pi\delta(E_k+\omega)\Big]\\
&=\frac\pi{E_k}\big[\underbrace{\delta(E_k-\omega)}_{\text{particle}}-\underbrace{\delta(E_k+\omega)}_{\text{antiparticle}}\big].
\end{aligned}
$$

看出元激发能谱信息。

**奇函数性质**：$\rho_0(-\omega,\vec k)=-\rho_0(\omega,\vec k)$。

若 $\rho_0$ 有展宽，则展宽与寿命成反比。

![图 6](/posts/finite-temperature-qft-note-6/fig_6.png)

## 7　Mixed representation of the propagator

对虚时部分作 Fourier 变换：

$$
\begin{cases}
D_0(k_0=-i\omega_n,\vec k)\equiv\displaystyle\int_0^\beta d\tau\,e^{-i\omega_n\tau}\bar D_0(\tau,\vec k),\\[3mm]
\bar D_0(\tau,\vec k)\equiv T\displaystyle\sum_ne^{i\omega_n\tau}D_0(k_0=-i\omega_n,\vec k).
\end{cases}
$$

利用 spectral representation：

$$
\bar D_0(\tau,\vec k)=T\sum_ne^{i\omega_n\tau}D_0(k_0=-i\omega_n,\vec k)=T\sum_ne^{i\omega_n\tau}\int_{-\infty}^{+\infty}\frac{d\omega}{2\pi}\frac{\rho_0(\omega,\vec k)}{\omega+i\omega_n},
$$

$$
\bar D_0(\tau,\vec k)=\int_{-\infty}^{+\infty}\frac{d\omega}{2\pi}\rho_0(\omega,\vec k)\,\underbrace{T\sum_n\frac{e^{i\omega_n\tau}}{\omega+i\omega_n}}_{\text{新的 Matsubara sum}}.
$$

<strong>但有指数因子，应谨慎选取围道。</strong>令 $f(k_0)=\dfrac{e^{-k_0\tau}}{\omega-k_0}$：

$$
\begin{aligned}
T\sum_nf(-i\omega_n)&=\frac1{2\pi i}\int_{\|}dk_0\,f(k_0)\,\frac12\coth\Big(\frac{\beta k_0}2\Big)\\
&=\frac1{2\pi i}\int_{\uparrow}dk_0\,f(k_0)\underbrace{\Big(\frac12+\frac1{e^{\beta k_0}-1}\Big)}_{\frac12\coth(\frac{\beta k_0}2)}
-\frac1{2\pi i}\int_{\uparrow}dk_0\,f(-k_0)\underbrace{\Big(\frac12+\frac1{e^{-\beta k_0}-1}\Big)}_{\frac12\coth(-\frac{\beta k_0}2)}\\
&=\frac1{2\pi i}\int_{\uparrow}dk_0\,\big[f(k_0)+f(-k_0)\big]\Big(\frac12+\frac1{e^{\beta k_0}-1}\Big)\\
&=\frac1{2\pi i}\int_{\uparrow}dk_0\,\frac12\big[f(k_0)+f(-k_0)\big]
+\frac1{2\pi i}\int_{\uparrow}dk_0\,\big[\underbrace{f(k_0)}_{\frac{e^{-k_0\tau}}{\omega-k_0}}+\underbrace{f(-k_0)}_{\frac{e^{k_0\tau}}{\omega+k_0}}\big]\frac1{e^{\beta k_0}-1}\\
&=\frac1{2\pi i}\Big(\int_{\uparrow}dk_0\,\frac12f(k_0)-\int_{\downarrow}d(-k_0)\,\frac12f(-k_0)\Big)
+\frac1{2\pi i}\oint_{\supset}dk_0\,\big[f(k_0)+f(-k_0)\big]\frac1{e^{\beta k_0}-1}\\
&=\frac1{2\pi i}\oint_{\supset}dk_0\,f(k_0)+\frac1{2\pi i}\oint_{\supset}dk_0\,\big[f(k_0)+f(-k_0)\big]\frac1{e^{\beta k_0}-1}.
\end{aligned}
$$

（$\oint_\supset$：向右闭合的顺时针围道。）

$$
\begin{aligned}
\omega>0\text{：}\quad\text{LHS}&=-\operatorname{Res}f\Big|_{k_0=\omega}-\operatorname{Res}\big[f(k_0)+f(-k_0)\big]\frac1{e^{\beta k_0}-1}\Big|_{k_0=\omega}\\
&=e^{-\omega\tau}+e^{-\omega\tau}\frac1{e^{\beta\omega}-1};\\
\omega<0\text{：}\quad\text{LHS}&=-\operatorname{Res}\big[f(k_0)+f(-k_0)\big]\frac1{e^{\beta k_0}-1}\Big|_{k_0=-\omega}\\
&=-e^{-\omega\tau}\frac1{e^{-\beta\omega}-1}=-e^{-\omega\tau}\Big(\frac{e^{-\beta\omega}}{e^{-\beta\omega}-1}-1\Big)\\
&=-e^{-\omega\tau}\Big(\frac1{1-e^{\beta\omega}}-1\Big)=e^{-\omega\tau}\Big(1+\frac1{e^{\beta\omega}-1}\Big).
\end{aligned}
$$

结果相同。从而

> **【Mixed representation】**
> 
> $$\begin{aligned} \bar D_0(\tau,\vec k)&=\int_{-\infty}^{+\infty}\frac{d\omega}{2\pi}\rho_0(\omega,\vec k)\,T\sum_n\frac{e^{i\omega_n\tau}}{\omega+i\omega_n}\\ &=\int_{-\infty}^{+\infty}\frac{d\omega}{2\pi}\rho_0(\omega,\vec k)\,e^{-\omega\tau}\big[1+n_B(\omega)\big],\qquad n_B=\frac1{e^{\beta\omega}-1}. \end{aligned}$$
>

对于 free scalar propagator，$\rho_0(\omega,\vec k)=\frac\pi{E_k}\big[\delta(E_k-\omega)-\delta(E_k+\omega)\big]$：

$$
\begin{aligned}
\bar D_0(\tau,\vec k)&=\int_{-\infty}^{+\infty}\frac{d\omega}{2\pi}\rho_0(\omega,\vec k)e^{-\omega\tau}\big[1+n_B(\omega)\big]\\
&=\int_{-\infty}^{+\infty}\frac{d\omega}{2\pi}\frac\pi{E_k}\big[\delta(E_k-\omega)-\delta(E_k+\omega)\big]e^{-\omega\tau}\big[1+n_B(\omega)\big]\\
&=\frac1{2E_k}\Big\{e^{-E_k\tau}\big[1+n_B(E_k)\big]-e^{E_k\tau}\big[1+n_B(-E_k)\big]\Big\},
\end{aligned}
$$

利用 $n_B(E)+n_B(-E)=-1$。利用 spectral representation 简化计算。

## 7.1　利用 mixed representation 进行计算

**例 1** tadpole diagram

$$
\begin{aligned}
\mathcal T&\equiv\frac TV\sum_KD_0(K)\\
&=\int\frac{d^3k}{(2\pi)^3}T\sum_nD_0(K)=\int\frac{d^3k}{(2\pi)^3}T\sum_nD_0(K)e^{-i\omega_n(\tau=0)}=\int\frac{d^3k}{(2\pi)^3}\bar D_0(\tau=0,\vec k)\\
&=\int\frac{d^3k}{(2\pi)^3}\frac1{2E_k}\big[1+2n_B(E_k)\big]=\int\frac{d^3k}{(2\pi)^3}\frac1{E_k}\Big(\frac12+\frac1{e^{\beta E_k}-1}\Big).
\end{aligned}
$$

主要用于简化 QED 中的计算。

**例 2** Dirac field propagator

$$
S_0(K)=(M-K\!\!\!/-\mu\gamma^0)^{-1}=\frac{M+K\!\!\!/+\mu\gamma^0}{M^2+\vec k^2-(k_0+\mu)^2}=\frac{M+K_\mu\gamma^\mu+\mu\gamma^0}{E_k^2-(k_0+\mu)^2}.
$$

引入 **正负能投影算符**（projection operators for $\pm$ energy states）：

$$
\Lambda_k^\pm\equiv\frac{E_k\pm\gamma^0(\vec\gamma\cdot\vec k+M)}{2E_k},\qquad
\Lambda_k^++\Lambda_k^-=1,\quad(\Lambda_k^\pm)^2=\Lambda_k^\pm,\quad\Lambda_k^\pm\Lambda_k^\mp=0,
$$

进一步还有 $(\Lambda_k^++\Lambda_k^-)\gamma^0=\gamma^0$，$(\Lambda_k^+-\Lambda_k^-)\gamma^0=\dfrac{M-\vec\gamma\cdot\vec k}{E_k}$。可以将 Dirac propagator 分解：

$$
\begin{aligned}
S_0(K)&=\frac{(k_0+\mu)\gamma^0-\vec\gamma\cdot\vec k+M}{E_k^2-(k_0+\mu)^2}
=\frac{(k_0+\mu)(\Lambda_k^++\Lambda_k^-)\gamma^0+E_k(\Lambda_k^+-\Lambda_k^-)\gamma^0}{(E_k+k_0+\mu)(E_k-k_0-\mu)}\\
&=\frac{(k_0+\mu+E_k)\Lambda_k^++(k_0+\mu-E_k)\Lambda_k^-}{(E_k+k_0+\mu)(E_k-k_0-\mu)}\gamma^0
=-\sum_{\eta=\pm}\frac1{k_0+\mu-\eta E_k}\Lambda_k^\eta\gamma^0 .
\end{aligned}
$$

> **【Dirac propagator 的正负能分解】**
> 
> $$S_0(K)=\sum_{\eta=\pm}S_0^\eta(K)\,\Lambda_k^\eta\gamma^0,\qquad S_0^\eta(K)=-\frac1{k_0+\mu-\eta E_k}\quad\text{（正/负能的 propagator）}.$$
>

$S_0^\eta$ 是标量，内禀自由度在 $\Lambda_k^\eta\gamma^0$ 中 $\to$ 可用之前针对标量场的 spectral theorem：

$$
S_0^\eta(K)=\int_{-\infty}^{+\infty}\frac{d\omega}{2\pi}\frac{\rho_0^\eta(\omega,\vec k)}{\omega-k_0},
$$

$$
\rho_0^\eta(\omega,\vec k)=2\,\mathrm{Im}\,S_0^\eta(\omega+i\delta,\vec k)=2\,\mathrm{Im}\Big(-\frac1{\omega+i\delta+\mu-\eta E_k}\Big)=2\pi\delta(\omega+\mu-\eta E_k).
$$

类似可写出 thermal propagator $S_0^\eta(K)$ 的 mixed representation：

$$
\bar S_0^\eta(\tau,\vec k)=T\sum_ne^{i\omega_n\tau}S_0^\eta(K),\qquad S_0^\eta(K)=\int_0^\beta d\tau\,e^{-i\omega_n\tau}\bar S_0^\eta(\tau,\vec k).
$$

利用 spectral representation：

$$
\bar S_0^\eta(\tau,\vec k)=\int_{-\infty}^{+\infty}\frac{d\omega}{2\pi}\rho_0^\eta(\omega,\vec k)\,\underbrace{T\sum_ne^{i\omega_n\tau}\frac1{\omega+i\omega_n}}_{\text{尚未计算：fermionic Matsubara sum}} .
$$

## 7.2　Fermionic mixed representation

令 $f(k_0)=\dfrac{e^{-k_0\tau}}{\omega-k_0}$，$\frac12\tanh\frac{\beta k_0}2=\Big(\frac12-\frac1{e^{\beta k_0}+1}\Big)$：

$$
\begin{aligned}
T\sum_nf(-i\omega_n)&=\frac1{2\pi i}\int_{\|}dk_0\,f(k_0)\,\frac12\tanh\Big(\frac{\beta k_0}2\Big)\\
&=\frac1{2\pi i}\int_{\uparrow}dk_0\,f(k_0)\underbrace{\Big(\frac12-\frac1{e^{\beta k_0}+1}\Big)}_{\frac12\tanh(\frac{\beta k_0}2)}
-\frac1{2\pi i}\int_{\uparrow}dk_0\,f(-k_0)\underbrace{\Big(\frac12-\frac1{e^{-\beta k_0}+1}\Big)}_{\frac12\tanh(-\frac{\beta k_0}2)}\\
&=\frac1{2\pi i}\int_{\uparrow}dk_0\,\big[f(k_0)+f(-k_0)\big]\underbrace{\Big(\frac12-\frac1{e^{\beta k_0}+1}\Big)}_{\frac12\tanh(\frac{\beta k_0}2)}\\
&=\frac1{2\pi i}\int_{\uparrow}dk_0\,\frac12\big[f(k_0)+f(-k_0)\big]
-\frac1{2\pi i}\int_{\uparrow}dk_0\,\big[\underbrace{f(k_0)}_{\frac{e^{-k_0\tau}}{\omega-k_0}}+\underbrace{f(-k_0)}_{\frac{e^{k_0\tau}}{\omega+k_0}}\big]\frac1{e^{\beta k_0}+1}\\
&=\frac1{2\pi i}\Big(\int_{\uparrow}dk_0\,\frac12f(k_0)-\int_{\downarrow}d(-k_0)\,\frac12f(-k_0)\Big)
+\frac1{2\pi i}\oint_{\supset}dk_0\,\big[f(k_0)+f(-k_0)\big]\frac1{e^{\beta k_0}+1}\\
&=\frac1{2\pi i}\oint_{\supset}dk_0\,f(k_0)-\frac1{2\pi i}\oint_{\supset}dk_0\,\big[f(k_0)+f(-k_0)\big]\frac1{e^{\beta k_0}+1}.
\end{aligned}
$$

$$
\begin{aligned}
\omega>0\text{ 则}\quad\text{LHS}&=-\operatorname{Res}f\Big|_{k_0=\omega}+\operatorname{Res}\big[f(k_0)+f(-k_0)\big]\frac1{e^{\beta k_0}+1}\Big|_{k_0=\omega}\\
&=e^{-\omega\tau}-e^{-\omega\tau}\frac1{e^{\beta\omega}+1}=e^{-\omega\tau}\Big(1-\frac1{e^{\beta\omega}+1}\Big);\\
\omega<0\text{ 则}\quad\text{LHS}&=+\operatorname{Res}\big[f(k_0)+f(-k_0)\big]\frac1{e^{\beta k_0}+1}\Big|_{k_0=-\omega}\\
&=e^{-\omega\tau}\frac1{e^{-\beta\omega}+1}=-e^{-\omega\tau}\Big(\frac{e^{-\beta\omega}}{e^{-\beta\omega}+1}-1\Big)\\
&=-e^{-\omega\tau}\Big(\frac1{1+e^{\beta\omega}}-1\Big)=e^{-\omega\tau}\Big(1-\frac1{e^{\beta\omega}+1}\Big).
\end{aligned}
$$

结果相同。

> **【综上】**
> 
> $$T\sum_nf(k_0=-i\omega_n)=e^{-\omega\tau}\Big(1+\frac{\zeta}{e^{\beta\omega}-\zeta}\Big)=e^{-\omega\tau}\big(1+\zeta\,n_\zeta(\omega)\big),\qquad \zeta=\begin{cases}+1&\text{boson}\\-1&\text{fermion}\end{cases}$$
>

再利用已有结论 $\rho_0^\eta(\omega,\vec k)=2\pi\delta(\omega+\mu-\eta E_k)$，代入得

$$
\begin{aligned}
\bar S_0^\eta(\tau,\vec k)&=\int_{-\infty}^{+\infty}\frac{d\omega}{2\pi}2\pi\delta(\omega+\mu-\eta E_k)\,e^{-\omega\tau}\big[1-n_F(\omega)\big]
=e^{-(\eta E_k-\mu)\tau}\big[1-n_F(\eta E_k-\mu)\big]\\
&=\begin{cases}e^{-(E_k-\mu)\tau}\big[1-n_F(E_k-\mu)\big]&\text{正能}\\[2pt] e^{(E_k+\mu)\tau}\,n_F(E_k+\mu)&\text{负能}\end{cases}
\end{aligned}
$$

$n_F(\omega)+n_F(-\omega)=1$。

>
> $$\Rightarrow\quad\bar S_0(\tau,\vec k)=\sum_{\eta=\pm}\bar S_0^\eta(\tau,\vec k)\Lambda_k^\eta\gamma^0 =e^{-(E_k-\mu)\tau}\big[1-n_F(E_k-\mu)\big]\Lambda_k^+\gamma^0+e^{(E_k+\mu)\tau}n_F(E_k+\mu)\Lambda_k^-\gamma^0 .$$
>

**mixed representation 在 QED，QCD 的计算中有用。**

## 8　QED

$$
Z=\int\mathcal D\bar\psi\,\mathcal D\psi\,\mathcal DA^\mu\,\mathcal D\bar c\,\mathcal Dc\,\exp\Big(\int_X\mathcal L_{\rm eff}\Big),\qquad \mathcal L_{\rm eff}=\mathcal L_0+\mathcal L_I,
$$

$$
\begin{aligned}
\mathcal L_0&=\bar\psi(i\partial\!\!\!/-M+\underline{\mu\gamma^0})\psi-\frac12(\partial_\mu A_\nu-\partial_\nu A_\mu)\partial^\mu A^\nu\underline{{}-\frac1{2\xi}(\partial_\mu A^\mu)^2}
+\underline{(\partial^\mu\bar c)(\partial_\mu c)},\\
\mathcal L_I&=-e\bar\psi\gamma^\mu A_\mu\psi .
\end{aligned}
$$

**ghost field 不与其他场作用，其引入仅用于消去 gauge invariance 带来的自由度（但在 QCD 中不能略去）。**

#### Feynman Rules：

![图 7](/posts/finite-temperature-qft-note-6/fig_7.png)

$\;=-e\gamma^\mu_{\alpha\beta}$

![图 8](/posts/finite-temperature-qft-note-6/fig_8.png)

$\;=\Delta_0^{\mu\nu}(K)=\dfrac1{K^2}\Big[g^{\mu\nu}-(1-\xi)\dfrac{K^\mu K^\nu}{K^2}\Big]$

$\frac1{K^2}$：不存在 $K=0$ $\to$ 有一个图不存在。

之后用 **费曼规范**（Feynman gauge），$\xi=1$。**理论应当与 $\xi$ 无关，若展开过程中出现 $\xi$ 项，则有其他部分的和与此抵消。**

$$
\Delta_0^{\mu\nu}(K)=\frac1{K^2}g^{\mu\nu}.
$$

**可以将标量部分提出：$\Delta_0(K)=-\dfrac1{K^2}=\dfrac1{\omega_n^2+k^2}$，**$\Delta_0^{\mu\nu}=-g^{\mu\nu}\Delta_0$。

#### 最低阶 Feynman Diagram（2 阶）

$\dfrac12$

![图 9](/posts/finite-temperature-qft-note-6/fig_9.png)

$-\;\dfrac12$

![图 10](/posts/finite-temperature-qft-note-6/fig_10.png)

从而

$$
\ln Z_I^{(2)}=\frac12\times\big(\text{上面第二个图}\big).
$$

#### 不使用 Feynman Rule 结果为

$$
\begin{aligned}
\ln Z_I^{(2)}&=\frac{e^2}2\int_X\int_Y\big\langle\bar\psi\gamma_\mu A^\mu\psi(X)\,\bar\psi\gamma_\mu A^\mu\psi(Y)\big\rangle_0\\
&=\frac{e^2}2\int_X\int_Y\frac{\int\mathcal D\bar\psi\,\mathcal D\psi\,\mathcal DA\,\big[\bar\psi\gamma_\mu A^\mu\psi(X)\,\bar\psi\gamma_\mu A^\mu\psi(Y)\big]e^{S_0}}{\int\mathcal D\bar\psi\,\mathcal D\psi\,\mathcal DA\,e^{S_0}} .
\end{aligned}
$$

作 Fourier 变换：

$$
\psi(X)=\frac1{\sqrt V}\sum_Ke^{-iK\cdot X}\psi_K,\qquad \bar\psi(X)=\frac1{\sqrt V}\sum_Ke^{iK\cdot X}\bar\psi_K,\qquad
A^\mu(X)=\sqrt{\frac\beta V}\sum_Ke^{-iK\cdot X}A^\mu_K .
$$

得

$$
\ln Z_I^{(2)}=\frac{e^2}2\frac1{VT^3}\sum_{K_1\cdots K_6}\underbrace{\delta_{K_1,K_2+K_3}}_{X}\,\underbrace{\delta_{K_4,K_5+K_6}}_{Y}\,
\frac{\int\mathcal D\phi_K\,\big[\bar\psi_{K_1}\gamma_\mu A^\mu_{K_2}\psi_{K_3}\,\bar\psi_{K_4}\gamma_\nu A^\nu_{K_5}\psi_{K_6}\big]e^{S_0}}{\int\mathcal D\phi_K\,e^{S_0}},
$$

$$
\begin{aligned}
\mathcal D\phi_K&=\prod_Kd\bar\psi_K\,d\psi_K\prod_\mu\prod_{K>0}d\,\mathrm{Re}A_K^\mu\,d\,\mathrm{Im}A_K^\mu,\\
S_0&=-\sum_K\bar\psi_K\frac{S_0^{-1}(K)}{T}\psi_K-\frac12\sum_KA_K^\mu\frac{\Delta^{-1}_{0,\mu\nu}(K)}{T^2}A^\nu_{-K}.
\end{aligned}
$$

对于

![图 11](/posts/finite-temperature-qft-note-6/fig_11.png)

， 由于 $\Delta^{-1}_{0,\mu\nu}(K=0)=0$，且 $K_2=-K_5=0$，$K_1=K_3$，$K_4=K_6$，则第一个 diagram 无贡献。

对于

![图 12](/posts/finite-temperature-qft-note-6/fig_12.png)

有

$$
\ln Z_I^{(2)}=-\frac12e^2\frac VT\Big(\frac TV\Big)^2\sum_{K,P}\sum_{\alpha,\beta,\gamma,\delta}\big[S_0(K)\big]_{\gamma\alpha}\gamma^\nu_{\alpha\beta}\big[S_0(P)\big]_{\beta\delta}\gamma^\mu_{\delta\gamma}\,\Delta_{0,\mu\nu}(P-K).
$$

对于 Dirac indices 求和 $\Rightarrow$ Trace：

$$
\ln Z_I^{(2)}=-\frac12e^2\frac VT\Big(\frac TV\Big)^2\sum_{K,P}\operatorname{Tr}\big[S_0(K)\gamma^\nu S_0(P)\gamma^\mu\big]\Delta_{0,\mu\nu}(P-K).
$$

可利用 mixed representation 完成 thermal part（Matsubara sum）的计算。还要求 photon propagator 的部分：

$$
\bar\Delta_0(\tau,\vec k)=\frac1{2k}\Big\{e^{-k\tau}\big[1+n_B(k)\big]+e^{k\tau}n_B(k)\Big\}.
$$

从而

$$
\ln Z_I^{(2)}=\frac{e^2}2\frac VT\Big(\frac TV\Big)^2\sum_{K,P}\sum_{\eta_1,\eta_2}\operatorname{Tr}\big[\Lambda_k^{\eta_1}\gamma^0\gamma^\mu\Lambda_p^{\eta_2}\gamma^0\gamma_\mu\big]
\times S_0^{\eta_1}(K)S_0^{\eta_2}(P)\Delta_0(P-K),
$$

$$
\begin{aligned}
\tau_{\eta_1\eta_2}(\vec k,\vec p)&\equiv\operatorname{Tr}\big[\Lambda_k^{\eta_1}\gamma^0\gamma^\mu\Lambda_p^{\eta_2}\gamma^0\gamma_\mu\big]\\
&=\frac1{4E_kE_p}\operatorname{Tr}\Big\{\big[E_k+\eta_1\gamma^0(\vec\gamma\cdot\vec k+M)\big]\gamma^0\gamma^\mu\big[E_p+\eta_2\gamma^0(\vec\gamma\cdot\vec p+M)\big]\gamma^0\gamma_\mu\Big\}\\
&=\frac1{4E_kE_p}\Big\{E_kE_p\operatorname{Tr}(\gamma^0\gamma^\mu\gamma^0\gamma_\mu)
+\eta_2E_k\operatorname{Tr}\big(\gamma^0\gamma^\mu\gamma^0(\vec\gamma\cdot\vec p+M)\gamma^0\gamma_\mu\big)\\
&\qquad+\eta_1E_p\operatorname{Tr}\big(\gamma^0(\vec\gamma\cdot\vec k+\underbrace{M}_{\text{(a)}})\gamma^0\gamma^\mu\gamma^0\gamma_\mu\big)\\
&\qquad+\eta_1\eta_2\operatorname{Tr}\big(\gamma^0(\vec\gamma\cdot\vec k+\underbrace{M}_{\text{(a)}})\gamma^0\gamma^\mu\gamma^0(\vec\gamma\cdot\vec p+M)\gamma^0\gamma_\mu\big)\Big\}
\end{aligned}
$$

(a)：奇数个 $\gamma$ 的 Trace $=0$。**$\gamma^0\vec\gamma=-\vec\gamma\gamma^0$。**

$$
\begin{aligned}
\phantom{\tau_{\eta_1\eta_2}(\vec k,\vec p)}&=\frac1{4E_kE_p}\Big\{E_kE_p\operatorname{Tr}(\gamma^0\gamma^\mu\gamma^0\gamma_\mu)
-\eta_2E_k\operatorname{Tr}(\gamma^0\gamma^\mu\vec\gamma\cdot\vec p\gamma_\mu)-\eta_1E_p\operatorname{Tr}(\vec\gamma\cdot\vec k\gamma^\mu\gamma^0\gamma_\mu)\\
&\qquad+\eta_1\eta_2\operatorname{Tr}\big((M-\vec\gamma\cdot\vec k)\gamma^\mu(M-\vec\gamma\cdot\vec p)\gamma_\mu\big)\Big\}
\end{aligned}
$$

反对易性：$\gamma^\mu\gamma^0\gamma_\mu=\gamma^\mu(2g_{0\mu}I_4-\gamma_\mu\gamma^0)=2\gamma^0-4\gamma^0=-2\gamma^0$；$\operatorname{Tr}(\gamma^0\gamma^i)=0$。

$$
=\frac1{4E_kE_p}\Big\{-8E_kE_p+\eta_1\eta_2\big[16M^2+\operatorname{Tr}(\vec\gamma\cdot\vec k\gamma^\mu\vec\gamma\cdot\vec p\gamma_\mu)\big]\Big\}
$$

$$
\operatorname{Tr}(\gamma^i\gamma^\mu\gamma^j\gamma_\mu)=g_{\mu\nu}\operatorname{Tr}(\gamma^i\gamma^\mu\gamma^j\gamma^\nu)
=g_{\mu\nu}\big(g^{i\mu}g^{j\nu}-g^{ij}g^{\mu\nu}+g^{i\nu}g^{j\mu}\big)
=4(g^{ij}-4g^{ij}+g^{ij})=-8g^{ij}=8\delta_{ij}
$$

从而

>
> $$\tau_{\eta_1\eta_2}(\vec k,\vec p)=-2\Big(1-\eta_1\eta_2\frac{2M^2+\vec k\cdot\vec p}{E_kE_p}\Big).$$
>

从而可以改写为

$$
\begin{aligned}
\ln Z_I^{(2)}&=\frac{e^2}2\frac VT\Big(\frac TV\Big)^2\sum_{K,P}\sum_{\eta_1,\eta_2}\tau_{\eta_1\eta_2}(\vec k,\vec p)\,S_0^{\eta_1}(K)S_0^{\eta_2}(P)\Delta_0(P-K)\\
&=\frac{e^2}2\frac VT\,T^2\sum_{n,m}\int\frac{d^3k\,d^3p}{(2\pi)^6}\sum_{\eta_1,\eta_2}\tau_{\eta_1\eta_2}(\vec k,\vec p)
\int_0^\beta d\tau_1d\tau_2d\tau_3\,e^{-i\omega_n\tau_1}e^{-i\omega_m\tau_2}e^{-i(\omega_m-\omega_n)\tau_3}\\
&\qquad\times\bar S_0^{\eta_1}(\tau_1,\vec k)\,\bar S_0^{\eta_2}(\tau_2,\vec p)\,\bar\Delta_0(\tau_3,\vec p-\vec k).
\end{aligned}
$$

利用 $\displaystyle\sum_ne^{i\omega_n\tau}=\sum_{n=-\infty}^{+\infty}e^{i(2n+1)\pi T\tau}=\frac1T\sum_{m=-\infty}^{+\infty}\delta\Big(\tau-\frac mT\Big)e^{im\pi}=\frac1T\sum_{m=-\infty}^{+\infty}(-1)^m\delta\Big(\tau-\frac mT\Big)$， 从而

$$
T^2\sum_{n,m}e^{-i\omega_n\tau_1}e^{-i\omega_m\tau_2}e^{-i(\omega_m-\omega_n)\tau_3}
=\sum_r(-1)^r\delta\Big(\tau_1-\tau_3-\frac rT\Big)\sum_s(-1)^s\delta\Big(\tau_2+\tau_3-\frac sT\Big).
$$

**由于 $\tau_i\in(0,\frac1T)$，则 $\tau_1-\tau_3\in(-\frac1T,\frac1T)$，$\tau_2+\tau_3\in(0,\frac2T)$ $\Rightarrow$ $r=0$，$s=1$。**

$$
T^2\sum_{n,m}e^{-i\omega_n\tau_1}e^{-i\omega_m\tau_2}e^{-i(\omega_m-\omega_n)\tau_3}=-\delta(\tau_1-\tau_3)\,\delta\Big(\tau_2+\tau_3-\frac1T\Big).
$$

从而

$$
\begin{aligned}
\ln Z_I^{(2)}&=-\frac{e^2}2\frac VT\int\frac{d^3k}{(2\pi)^3}\frac{d^3p}{(2\pi)^3}\sum_{\eta_1\eta_2}\tau_{\eta_1\eta_2}(k,p)\\
&\qquad\times\int_0^\beta d\tau_1d\tau_2d\tau_3\,\delta(\tau_1-\tau_3)\,\delta\Big(\tau_2+\tau_3-\frac1T\Big)\bar S_0^{\eta_1}(\tau_1,k)\bar S_0^{\eta_2}(\tau_2,p)\bar\Delta_0(\tau_3,p-k)\\
&=-\frac{e^2}2\frac VT\int\frac{d^3k}{(2\pi)^3}\frac{d^3p}{(2\pi)^3}\sum_{\eta_1\eta_2}\tau_{\eta_1\eta_2}(k,p)\int_0^\beta d\tau\,\bar S_0^{\eta_1}(\tau,k)\,\bar S_0^{\eta_2}\Big(\frac1T-\tau,p\Big)\bar\Delta_0(\tau,p-k).
\end{aligned}
$$

#### $\displaystyle\int_0^\beta d\tau\,\bar S_0^{\eta_1}(\tau,k)\,\bar S_0^{\eta_2}\Big(\frac1T-\tau,p\Big)\bar\Delta_0(\tau,p-k)$ 的计算

利用

$$
\bar S_0^\eta(\tau,k)=e^{-(\eta E_k-\mu)\tau}\big[1-n_F(\eta E_k-\mu)\big],\qquad
\bar\Delta_0(\tau,k)=\frac1{2k}\Big\{e^{-k\tau}\big[1+n_B(k)\big]+e^{k\tau}n_B(k)\Big\},
$$

得

$$
\begin{aligned}
&\int_0^\beta d\tau\,\bar S_0^{\eta_1}(\tau,k)\,\bar S_0^{\eta_2}\Big(\frac1T-\tau,p\Big)\bar\Delta_0(\tau,p-k)\\
&=\int_0^\beta d\tau\,e^{-(\eta_1E_k-\mu)\tau}\big[1-n_F(\eta_1E_k-\mu)\big]\,e^{-(\eta_2E_p-\mu)\tau}\big[1-n_F(\eta_2E_p-\mu)\big]\\
&\qquad\times\frac1{2|p-k|}\Big\{e^{-|p-k|\tau}\big[1+n_B(|p-k|)\big]+e^{|p-k|\tau}n_B(|p-k|)\Big\}.
\end{aligned}
$$

**$e^{-q\tau}\big(1+n_B(q)\big)+e^{q\tau}n_B(q)=\sum_{\eta_3=\pm1}\eta_3e^{-\eta_3q\tau}\big[1+n_B(\eta_3q)\big]$，$q\equiv|p-k|$； 再由 $e^{-\beta E}\big(1-n_F(E)\big)=n_F(E)$：**

$$
\begin{aligned}
\ln Z_I^{(2)}&=-\frac{e^2}2\frac VT\int\frac{d^3k}{(2\pi)^3}\frac{d^3p}{(2\pi)^3}\frac1{2q}\sum_{\eta_1\eta_2\eta_3}\tau_{\eta_1\eta_2}(k,p)\\
&\qquad\times\big(1-n_F(\eta_1E_k-\mu)\big)n_F(\eta_2E_p-\mu)\times\eta_3\big[1+n_B(\eta_3q)\big]\times\int_0^\beta d\tau\,e^{-(\eta_1E_k-\eta_2E_p+\eta_3q)\tau}\\
&=-\frac{e^2}2\frac VT\int\frac{d^3k}{(2\pi)^3}\frac{d^3p}{(2\pi)^3}\frac1{2q}\sum_{\eta_1\eta_2\eta_3}\frac{\tau_{\eta_1\eta_2}(k,p)}{\eta_1E_k-\eta_2E_p+\eta_3q}\\
&\qquad\times\Big\{\big(1-n_F(\eta_1E_k-\mu)\big)n_F(\eta_2E_p-\mu)\,\eta_3\big[1+n_B(\eta_3q)\big]\Big\}\\
&\qquad\times\big(1-e^{-(\eta_1E_k-\mu)/T}e^{(\eta_2E_p-\mu)/T}e^{-\eta_3q/T}\big)\\
&=-\frac{e^2}2\frac VT\int\frac{d^3k}{(2\pi)^3}\frac{d^3p}{(2\pi)^3}\frac1{2q}\sum_{\eta_1\eta_2\eta_3}\frac{\tau_{\eta_1\eta_2}(k,p)}{\eta_1E_k-\eta_2E_p+\eta_3q}\\
&\qquad\times\Big\{\big(1-n_F(\eta_1E_k-\mu)\big)n_F(\eta_2E_p-\mu)\,\eta_3\big[1+n_B(\eta_3q)\big]\\
&\qquad\quad-n_F(\eta_1E_k-\mu)\big(1-n_F(\eta_2E_p-\mu)\big)\,\eta_3\,n_B(\eta_3q)\Big\}.
\end{aligned}
$$

引入简写 $n_1^\pm\equiv n_F(E_k\mp\mu)$，$n_2^\pm\equiv n_F(E_p\mp\mu)$，$n_3\equiv n_B(q)$。$(\eta_1\eta_2\eta_3)$ 对应的 $\{\cdots\}$：

$$
\begin{aligned}
(+++)&:\ (1-n_1^+)n_2^+(1+n_3)-n_1^+(1-n_2^+)n_3=n_2^+-n_1^+n_2^+-n_1^+n_3+n_2^+n_3\\
(++-)&:\ (1-n_1^+)n_2^+n_3-n_1^+(1-n_2^+)(1+n_3)=-n_1^++n_1^+n_2^+-n_1^+n_3+n_2^+n_3\\
(+-+)&:\ (1-n_1^+)(1-n_2^-)(1+n_3)-n_1^+n_2^-n_3=1-n_1^+-n_2^-+n_3+n_1^+n_2^--n_1^+n_3-n_2^-n_3\\
(+--)&:\ (1-n_1^+)(1-n_2^-)n_3-n_1^+n_2^-(1+n_3)=n_3-n_1^+n_2^--n_1^+n_3-n_2^-n_3\\
(-++)&:\ n_1^-n_2^+(1+n_3)-(1-n_1^-)(1-n_2^+)n_3=-n_3+n_1^-n_2^++n_1^-n_3+n_2^+n_3\\
(-+-)&:\ n_1^-n_2^+n_3-(1-n_1^-)(1-n_2^+)(1+n_3)=-1+n_1^-+n_2^+-n_3-n_1^-n_2^++n_1^-n_3+n_2^+n_3\\
(--+)&:\ n_1^-(1-n_2^-)(1+n_3)-(1-n_1^-)n_2^-n_3=n_1^--n_1^-n_2^-+n_1^-n_3-n_2^-n_3\\
(---)&:\ n_1^-(1-n_2^-)n_3-(1-n_1^-)n_2^-(1+n_3)=-n_2^-+n_1^-n_2^-+n_1^-n_3-n_2^-n_3
\end{aligned}
$$

**以上这些项给出了散射过程：**

1.  对于 fermions，incoming particles/antiparticles $\to n_{1,2}^\pm$ 从已有占据的态出发；  
    outgoing $\to$ Pauli blocking factor $1-n_{1,2}^\pm$ 不能到已占据的态上。

2.  对于 bosons，incoming $\to n_3$；  
    outgoing $\to$ **Bose–Einstein enhancement factor** $1+n_3$。

3.  第一项：forward reaction；第二项：backward reaction。

$(+++)$；。

![图 13](/posts/finite-temperature-qft-note-6/fig_13.png)

；

![图 14](/posts/finite-temperature-qft-note-6/fig_14.png)

。

\[4pt\] $(++-)$；。

![图 15](/posts/finite-temperature-qft-note-6/fig_15.png)

；

![图 16](/posts/finite-temperature-qft-note-6/fig_16.png)

。

\[4pt\] $(+-+)$；。

![图 17](/posts/finite-temperature-qft-note-6/fig_17.png)

；

![图 18](/posts/finite-temperature-qft-note-6/fig_18.png)

。

\[4pt\] $(+--)$；。

![图 19](/posts/finite-temperature-qft-note-6/fig_19.png)

；

![图 20](/posts/finite-temperature-qft-note-6/fig_20.png)

。

\[4pt\] $(-++)$；。

![图 21](/posts/finite-temperature-qft-note-6/fig_21.png)

；

![图 22](/posts/finite-temperature-qft-note-6/fig_22.png)

。

\[4pt\] $(-+-)$；。

![图 23](/posts/finite-temperature-qft-note-6/fig_23.png)

；

![图 24](/posts/finite-temperature-qft-note-6/fig_24.png)

。

\[4pt\] $(--+)$；。

![图 25](/posts/finite-temperature-qft-note-6/fig_25.png)

；

![图 26](/posts/finite-temperature-qft-note-6/fig_26.png)

。

\[4pt\] $(---)$；。

![图 27](/posts/finite-temperature-qft-note-6/fig_27.png)

；

![图 28](/posts/finite-temperature-qft-note-6/fig_28.png)

。

\[4pt\]。

其中存在

$$
\begin{cases}\text{(a) 粒子数 2 次项}\\ \text{(b) 粒子数线性项}\\ \text{(c) 与粒子数无关的常数项}\end{cases}
$$

(c)：energy shift of vacuum；

(b)：canceled by the fermion & photon vacuum self-energy renormalizations。  
以 $\phi^4$-theory 为例：

$$
\ln Z_I^{(1)}=-3\lambda\frac VT\,\mathcal T^2=-3\lambda\frac VT\Big[\frac TV\sum_KD_0(K)\Big]^2,\qquad
\mathcal T=\int\frac{d^3k}{(2\pi)^3}\frac1{2E_k}\big[\underline{1}+2n_B(E_k)\big].
$$

<strong>之前的计算直接 drop vacuum term（上式中划线的 $1$）。</strong>但

$$
\begin{aligned}
\ln Z_I^{(1)}&=-3\lambda\frac VT\int\frac{d^3k}{(2\pi)^3}\frac{d^3p}{(2\pi)^3}\,\frac{1+2n_B(E_k)+2n_B(E_p)}{4E_kE_p}\\
&\quad-3\lambda\frac VT\int\frac{d^3k}{(2\pi)^3}\frac{d^3p}{(2\pi)^3}\,\frac{n_B(E_k)n_B(E_p)}{E_kE_p}.
\end{aligned}
$$

第一项（圈出部分）：虽然积掉一个 $\int\frac{d^3k}{(2\pi)^3}$ 有限，但还有一个 $\int\frac{d^3p}{(2\pi)^3}$ 将导致发散。

这在之后的 renormalization 中将给出解释，总之将 (b) 线性项先扔掉。

仅考虑粒子数 2 次型部分的贡献。Define

$$
\bar\tau_+\equiv\tau_{++}=\tau_{--},\qquad\bar\tau_-\equiv\tau_{+-}=\tau_{-+}.
$$

从而

$$
\begin{aligned}
\ln Z_I^{(2)}&=-\frac{e^2}2\frac VT\int\frac{d^3k}{(2\pi)^3}\frac{d^3p}{(2\pi)^3}\frac1{2q}\sum_{\eta_1\eta_2\eta_3}\frac{\tau_{\eta_1\eta_2}(k,p)}{\eta_1E_k-\eta_2E_p+\eta_3q}\\
&\qquad\times\Big\{\big(1-n_F(\eta_1E_k-\mu)\big)n_F(\eta_2E_p-\mu)\,\eta_3\big[1+n_B(\eta_3q)\big]\\
&\qquad\quad-n_F(\eta_1E_k-\mu)\big(1-n_F(\eta_2E_p-\mu)\big)\,\eta_3\,n_B(\eta_3q)\Big\}\\
&=-\frac{e^2}2\frac VT\int\frac{d^3k}{(2\pi)^3}\frac{d^3p}{(2\pi)^3}\frac1{2q}\big[\bar\tau_+(k,p)\mathcal A(k,p)+\bar\tau_-(k,p)\mathcal B(k,p)\big],
\end{aligned}
$$

$$
\begin{aligned}
\mathcal A(\mathbf k,\mathbf p)&=\frac{-n_1^+n_2^+-n_1^+n_3+n_2^+n_3}{E_k-E_p+q}+\frac{n_1^+n_2^+-n_1^+n_3+n_2^+n_3}{E_k-E_p-q}\\
&\quad+\frac{-n_1^-n_2^-+n_1^-n_3-n_2^-n_3}{-E_k+E_p+q}+\frac{n_1^-n_2^-+n_1^-n_3-n_2^-n_3}{-E_k+E_p-q},\\
\mathcal B(\mathbf k,\mathbf p)&=\frac{n_1^+n_2^--n_1^+n_3-n_2^-n_3}{E_k+E_p+q}+\frac{-n_1^+n_2^--n_1^+n_3-n_2^-n_3}{E_k+E_p-q}\\
&\quad+\frac{n_1^-n_2^++n_1^-n_3+n_2^+n_3}{-E_k-E_p+q}+\frac{-n_1^-n_2^++n_1^-n_3+n_2^+n_3}{-E_k-E_p-q}.
\end{aligned}
$$

可进一步简化：

$$
n_1\equiv n_1^++n_1^-=n_F(E_k-\mu)+n_F(E_k+\mu),\qquad n_2=n_2^++n_2^-=n_F(E_p-\mu)+n_F(E_p+\mu).
$$

从而

>
> $$\mathcal A(\mathbf k,\mathbf p)=2\,\frac{q(n_1^+n_2^++n_1^-n_2^-)-(E_k-E_p)(n_1-n_2)n_3}{(E_k-E_p)^2-q^2}$$
>
> and
> 
> $$\mathcal B(\mathbf k,\mathbf p)=2\,\frac{-q(n_1^+n_2^-+n_1^-n_2^+)-(E_k+E_p)(n_1+n_2)n_3}{(E_k+E_p)^2-q^2}.$$
>

进一步令

$$
\bar\tau_\pm(k,p)=-2\Big(1\mp\frac{2M^2+\vec k\cdot\vec p}{E_kE_p}\Big)=\pm\frac{(E_k\mp E_p)^2-(\vec p-\vec k)^2+2M^2}{E_kE_p},
$$

进一步简化为

>
> $$\begin{aligned} \ln Z_I^{(2)}&=-\frac{e^2}2\frac VT\int\frac{d^3\mathbf k\,d^3\mathbf p}{(2\pi)^6}\frac1{E_kE_p} \times\bigg\{\mathcal W_-\Big[n_1^+n_2^++n_1^-n_2^--(E_k-E_p)(n_1-n_2)\frac{n_3}q\Big]\\ &\qquad+\mathcal W_+\Big[n_1^+n_2^-+n_1^-n_2^++(E_k+E_p)(n_1+n_2)\frac{n_3}q\Big]\bigg\}, \qquad\mathcal W_\pm=1+\frac{2M^2}{(E_k\pm E_p)^2-q^2}. \end{aligned}$$
>

利用 $\int\frac{d^3k}{(2\pi)^3}\int\frac{d^3p}{(2\pi)^3}$ 积分 $k\leftrightarrow p$ 对称性：

$$
\begin{aligned}
\{\cdots\}&=\mathcal W_-(n_1^+n_2^++n_1^-n_2^-)+\mathcal W_+(n_1^+n_2^-+n_1^-n_2^+)
-2n_1\frac{n_3}q\big[\mathcal W_-(E_k-E_p)-\mathcal W_+(E_k+E_p)\big],\\
[\cdots]&=-2E_p+2M^2\Big[\frac{E_k-E_p}{(E_k-E_p)^2-q^2}+\frac{E_k+E_p}{(E_k+E_p)^2-q^2}\Big]
=-2E_p\Big[1+\underbrace{\frac{M^2\,\vec k\cdot\vec q}{(\vec k\cdot\vec q)^2-q^2E_k^2}}_{(*)}\Big].
\end{aligned}
$$

$(*)$ 对此项：将 $d^3p\Rightarrow d^3q=d^3(p-k)$，由于 $\vec k\cdot\vec q$ 对 $\vec q$ 为奇函数，则 integral vanishes。从而

$$
\begin{aligned}
\ln Z_I^{(2)}&=-\frac{e^2}2\frac VT\int\frac{d^3k}{(2\pi)^3}\frac{d^3p}{(2\pi)^3}\frac1{E_kE_p}
\times\big[\mathcal W_-(n_1^+n_2^++n_1^-n_2^-)+\mathcal W_+(n_1^+n_2^-+n_1^-n_2^+)\big]\\
&\quad-2e^2\frac VT\underbrace{\int\frac{d^3k}{(2\pi)^3}\frac{n_1}{E_k}}_{(**)}\ \underbrace{\int\frac{d^3q}{(2\pi)^3}\frac{n_3}q}_{=\,T^2/12},
\end{aligned}
$$

$(**)$ $\downarrow M\ll k$：$\displaystyle\int\frac{d^3k}{(2\pi)^3}\frac{n_F(k-\mu)+n_F(k+\mu)}k=\frac{T^2}{12}+\frac{\mu^2}{4\pi^2}$。

$M\to0$ 时

$$
\mathcal W_-(n_1^+n_2^++n_1^-n_2^-)+\mathcal W_+(n_1^+n_2^-+n_1^-n_2^+)\longrightarrow n_1^+n_2^++n_1^-n_2^-+n_1^+n_2^-+n_1^-n_2^+=n_1n_2,
$$

从而

$$
\int\frac{d^3k}{(2\pi)^3}\int\frac{d^3p}{(2\pi)^3}\frac{n_1n_2}{kp}=\Big(\int\frac{d^3k}{(2\pi)^3}\frac{n_1}k\Big)^2=\Big(\frac{T^2}{12}+\frac{\mu^2}{4\pi^2}\Big)^2.
$$

>
> $$\begin{aligned} \Rightarrow\ \ln Z_I^{(2)}&=-\frac{e^2}2\frac VT\Big(\frac{T^2}{12}+\frac{\mu^2}{4\pi^2}\Big)^2-2e^2\frac VT\Big(\frac{T^2}{12}+\frac{\mu^2}{4\pi^2}\Big)\frac{T^2}{12}\\ &=-\frac{e^2}{288}\frac VT\Big(5T^4+\frac{18}{\pi^2}T^2\mu^2+\frac9{\pi^4}\mu^4\Big)\qquad(M\ll k). \end{aligned}$$
>

## 9　QCD

新的量子数：color**color gauge group：$SU(3)$**

分析 $SU(N_c)$ 的情形

$$
\text{Generators：}\ [T^a,T^b]=i\underbrace{f^{abc}}_{\text{group structure constant}}T^c,\qquad a,b,c=1,2,\cdots,N_c^2-1,
$$

$$
\mathcal L_{\rm QCD}=\sum_{f=1}^{N_f}\sum_{i=1}^{N_c}\bar\psi_i^f(iD\!\!\!/-M_f)\psi_i^f-\frac14F^{a\mu\nu}F^a_{\mu\nu}.
$$

$\psi_i^f$：quark field in $SU(N_c)$ representation，color index $i\in\{1,2,\cdots,N_c\}$；

$F^a_{\mu\nu}$：Gauge Field $A^\mu_a$ $\to$ color in adjoint representation，$a\in\{1,2,\cdots,N_c^2-1\}$。

$$
F^a_{\mu\nu}=\partial_\mu A^a_\nu-\partial_\nu A^a_\mu+gf_{abc}A^b_\mu A^c_\nu,\qquad D_\mu=\partial_\mu-igA^a_\mu T_a .
$$

无限小 local gauge transformation $\alpha^a(X)$：

$$
\begin{aligned}
A^a_\mu&\longrightarrow A^a_\mu+gf^{abc}A^b_\mu\alpha^c+\partial_\mu\alpha^a,\\
F^a_{\mu\nu}&\longrightarrow F^a_{\mu\nu}+gf^{abc}F^b_{\mu\nu}\alpha^c,\qquad\text{但 }F^a_{\mu\nu}F^{a\mu\nu}\text{ 不变}.
\end{aligned}
$$

为使 quark–gluon interaction 项不变，应有

$$
\psi\longrightarrow\exp(igT^a\alpha^a)\psi .
$$

## 9.1　Quantization of QCD

类似 QED。

$$
Z=\int\mathcal D\bar\psi\,\mathcal D\psi\,\mathcal DA\,\delta\big[G[A^a_\mu]\big]\det\Big(\frac{\delta G[A^a_\mu]}{\delta\alpha^c}\Big)\exp\Big[\int_X\big(\mathcal L_{\rm QCD}+\bar\psi\mu\gamma^0\psi\big)\Big].
$$

covariant gauge：$G[A^a_\mu]=\partial^\mu A^a_\mu-f^a(X)=0$。**作无穷小 gauge transformation 后**

$$
\begin{aligned}
A^a_\mu&\longrightarrow A^a_\mu+gf^{abc}A^b_\mu\alpha^c+\partial_\mu\alpha^a,\\
G[A^a_\mu]&\longrightarrow\partial^\mu\big(A^a_\mu+gf^{abc}A^b_\mu\alpha^c+\partial_\mu\alpha^a\big)-f^a,\\
\Rightarrow\ \frac{\delta G[A^a_\mu]}{\delta\alpha^c}&=\big(\Box\,\delta^{ac}+gf^{abc}\partial^\mu(A^b_\mu\cdots)\big)\delta^{(4)}(X-Y)\equiv M^{ac}_{XY}.
\end{aligned}
$$

（$\Box\delta^{ac}$ 来自 $\partial^\mu\partial_\mu\alpha^a$。）

类似 QED，引入一个不影响热力学的辅助 factor $\exp\big(-\frac1{2\xi}\int_Xf_a^2\big)$，并对 $f^a$ 作 Path Integral：

$$
\begin{aligned}
Z&=\int\mathcal D\bar\psi\,\mathcal D\psi\,\mathcal DA\,\underbrace{\det M^{ac}_{XY}}_{\text{引入 Ghost field}}\exp\Big\{\int_X\mathcal L+\bar\psi\mu\gamma^0\psi-\frac1{2\xi}(\partial^\mu A_\mu)^2\Big\}\\
&=\int\mathcal D\bar\psi\,\mathcal D\psi\,\mathcal DA\,\mathcal D\bar C\,\mathcal DC\,\exp\Big\{\int_X\mathcal L_{\rm eff}\Big\},
\end{aligned}
$$

>
> $$\mathcal L_{\rm eff}=\mathcal L_{\rm QCD}+\bar\psi\mu\gamma^0\psi-\frac1{2\xi}(\partial^\mu A_\mu)^2+(\partial^\mu\bar C_a)(\partial_\mu C_a) +\underline{gf^{abc}(\partial_\mu\bar C_a)A^\mu_bC_c}.$$
>

划线项：ghost field 与 gluon 有 coupling，在 perturbative calculation 中必需考虑 ghost field 的贡献。

## 9.2　Feynman Rules for Hot QCD

\(i\) quark–gluon vertex

![图 29](/posts/finite-temperature-qft-note-6/fig_29.png)

\(ii\) ghost–gluon vertex

![图 30](/posts/finite-temperature-qft-note-6/fig_30.png)

\(iii\) 3-gluon vertex

![图 31](/posts/finite-temperature-qft-note-6/fig_31.png)

\(iv\)

![图 32](/posts/finite-temperature-qft-note-6/fig_32.png)

每个 vertices 有能动量守恒。

\(v\) propagator

$$
\big[S_0(K)\big]^{fg}_{\alpha\beta,ij}=\underbrace{\big[S_0(K)\big]_{\alpha\beta}}_{\text{与电子形式一致}}\delta_{ij}\delta_{fg},\qquad
\big[\Delta_0^{\mu\nu}(K)\big]_{ab}=\underbrace{\Delta_0^{\mu\nu}(K)}_{\text{与光子形式一致}}\delta_{ab},\quad\Delta_0^{\mu\nu}=-g^{\mu\nu}\Delta_0(K).
$$

ghost field propagator：

![图 33](/posts/finite-temperature-qft-note-6/fig_33.png)

传播 adjoint color。

\(vi\) 每个 ghost loop $\Rightarrow$ factor $(-1)$，因为 ghost field 为 fermionic field。

#### 最低阶

![图 34](/posts/finite-temperature-qft-note-6/fig_34.png)

## 10　Renormalization

finite temperature 并不引入新的 UV divergence；UV divergence 应在 $T=\mu=0$ 的 vacuum 中已被 renormalized。  
**之前 chapter 中，我们直接认为 mass & coupling 已完成重整化，并直接 discard UV divergent term。**

$\phi^4$ theory 中的 $O(\lambda)$ 项，以及 QED 中的 $O(e^2)$ 项，有 2 种 UV divergence：(1) $T$-independent(2) $T$-dependent。

Claim: if the renormalization procedure is done properly in the vacuum, UV divergent $T$-dep. terms should vanish.

以 $\phi^4$-theory 为例，$O(\lambda)$ 项：

$$
\begin{aligned}
\ln Z_I^{(1)}&=-3\lambda\frac VT\int\frac{d^3k}{(2\pi)^3}\int\frac{d^3p}{(2\pi)^3}\frac{\big[1+2n_B(E_k)\big]\big[1+2n_B(E_p)\big]}{4E_kE_p}\\
&=-3\lambda\frac VT\int\frac{d^3k}{(2\pi)^3}\int\frac{d^3p}{(2\pi)^3}\frac{\overbrace{1}^{\text{}T\text{-indep UV divergence}}+\overbrace{2n_B(E_k)+2n_B(E_p)}^{\text{}T\text{-dep UV divergence}}}{4E_kE_p}\\
&\quad-3\lambda\frac VT\int\frac{d^3k}{(2\pi)^3}\int\frac{d^3p}{(2\pi)^3}\frac{n_B(E_k)n_B(E_p)}{E_kE_p}.
\end{aligned}
$$

Let’s show in a renormalizable theory, divergences disappear order-by-order if we re-express the free energy density $f(T)$ in terms of renormalized parameters (physical para.’s). This procedure is identical to that at $T=0$.

$$
\Omega(T,V)\big|_{\mu=0}=F(T,V)=-T\ln Z,\qquad f(T)=\lim_{V\to\infty}\frac1VF(T,V).
$$

从而

$$
f(T)=\underbrace{J(m,T)}_{\text{Free field 结果}}+3\lambda\underbrace{\big[I(m,T)\big]^2}_{O(\lambda)\text{ 项}}+O(\lambda^2),
$$

<strong>$m$ 为质量，</strong>是描述该物性质的（除 $T$ 以外唯一）参数。

$$
\begin{aligned}
J(m,T)&\equiv\int\frac{d^3k}{(2\pi)^3}\Big[\frac{E_k}2+T\ln\big(1-e^{-\beta E_k}\big)\Big]
=T\sum_n\int\frac{d^3k}{(2\pi)^3}\Big[\frac12\ln(\omega_n^2+E_k^2)-\text{const}\Big],\\
I(m,T)&\equiv\frac1m\frac d{dm}J(m,T)=\int\frac{d^3k}{(2\pi)^3}\frac1{2E_k}\big[1+2n_B(E_k)\big]
=T\sum_n\int\frac{d^3k}{(2\pi)^3}\frac1{\omega_n^2+E_k^2}.
\end{aligned}
$$

$J$，$I$ 可分为 $T$-indep. & $T$-dep. parts：

$$
\begin{aligned}
J(m,T)&=J_0(m)+J_T(m,T), & I(m,T)&=I_0(m)+I_T(m,T),\\
J_0(m)&=\int\frac{d^3k}{(2\pi)^3}\frac{E_k}2\quad\text{发散}, & I_0(m)&=\frac1m\frac d{dm}J_0(m)=\int\frac{d^3k}{(2\pi)^3}\frac1{2E_k}\quad\text{发散},\\
J_T(m,T)&=T\int\frac{d^3k}{(2\pi)^3}\ln\big(1-e^{-\beta E_k}\big), & I_T(m,T)&=\frac1m\frac d{dm}J_T(m,T)=\int\frac{d^3k}{(2\pi)^3}\frac{n_B(E_k)}{E_k}.
\end{aligned}
$$

$k\to\infty$：$e^{-\beta E_k}\to e^{-\beta k}$，$\ln(1-e^{-\beta E_k})\to-e^{-\beta k}$，$J_T\to\int^\infty k^2dk\,e^{-\beta k}$ 收敛； $I_T\to\int^\infty\frac1k\cdot\frac1{e^{\beta k}}\cdot k^2dk$ 收敛。

## 10.1　Regularization

vacuum parts：$J_0$，$I_0$ are UV divergent.

此处我们用 **维数正规化**（dimensional regularization scheme）。令维度为 $d$：

$$
J_0(m)=\int\frac{d^dk}{(2\pi)^d}\frac{E_k}2,\qquad I_0(m)=\int\frac{d^dk}{(2\pi)^d}\frac1{2E_k}.
$$

令 $d=3-2\epsilon$，定义一个 generic Integral

$$
\Phi(m,d,A)\equiv\int\frac{d^dk}{(2\pi)^d}\frac1{(|\vec k|^2+m^2)^A}.
$$

由球对称性，可将角部分积分后得

$$
d^dk=\frac{\pi^{d/2}}{\Gamma(d/2)}(k^2)^{\frac{d-2}2}d(k^2),
$$

$$
\begin{aligned}
\Phi(m,d,A)&=\frac{\pi^{d/2}}{\Gamma(\frac d2)}\frac1{(2\pi)^d}\int_0^\infty d(k^2)\,(k^2)^{\frac{d-2}2}(k^2+m^2)^{-A}\\
\big(k^2=m^2t\big)\quad&=\frac{m^{d-2A}}{\Gamma(d/2)(4\pi)^{d/2}}\int_0^\infty dt\,t^{\frac d2-1}(1+t)^{-A}\\
\big(t=\tfrac1s-1\big)\quad&=\frac{m^{d-2A}}{\Gamma(\frac d2)(4\pi)^{d/2}}\int_0^1ds\,s^{A-\frac d2-1}(1-s)^{\frac d2-1}
=\frac{m^{d-2A}}{\Gamma(\frac d2)(4\pi)^{d/2}}\underbrace{B\Big(A-\frac d2,\frac d2\Big)}_{\text{Beta function}}.
\end{aligned}
$$

由 $B(p,q)=\dfrac{\Gamma(p)\Gamma(q)}{\Gamma(p+q)}$ 得

>
> $$\Phi(m,d,A)=\frac1{(4\pi)^{d/2}}\frac{\Gamma(A-\frac d2)}{\Gamma(A)}\frac1{(m^2)^{A-\frac d2}}.$$
>

利用 $\Phi(m,d,A)$ 有

$$
\begin{aligned}
J_0(m)&=\int\frac{d^dk}{(2\pi)^d}\frac{E_k}2=\frac12\int\frac{d^dk}{(2\pi)^d}(m^2+k^2)^{1/2}
=\frac12\Phi\Big(m,d=3-2\epsilon,A=-\frac12\Big)\\
&=\frac12\frac1{(4\pi)^{d/2}}\frac{\Gamma(-2+\epsilon)}{\Gamma(-\frac12)}\frac1{(m^2)^{A-\frac d2}}.
\end{aligned}
$$

**利用 $\Gamma(s+1)=s\Gamma(s)$：**

$$
\begin{aligned}
\Gamma(-2+\epsilon)&=\frac1{(-2+\epsilon)(-1+\epsilon)\epsilon}\Gamma(1+\epsilon)=\frac1{2\epsilon}\Big(1+\frac\epsilon2\Big)(1+\epsilon)(1-\gamma_E\epsilon)+O(\epsilon),\\
\Gamma\Big(-\frac12\Big)&=\frac1{-\frac12}\Gamma\Big(\frac12\Big)=-2\sqrt\pi,\\
\frac1{(4\pi)^{d/2}}&=(4\pi)^{-\frac32+\epsilon}=\frac{2\sqrt\pi}{(4\pi)^2}\big[1+\epsilon\ln(4\pi)\big]+O(\epsilon^2),\\
\frac1{(m^2)^{A-\frac d2}}&=(m^2)^{2-\epsilon}=m^4\underbrace{\mu^{-2\epsilon}}_{(*)}\Big(\frac{\mu^2}{m^2}\Big)^\epsilon=m^4\mu^{-2\epsilon}\Big(1+\epsilon\ln\frac{\mu^2}{m^2}\Big)+O(\epsilon^2).
\end{aligned}
$$

**$(*)$ 此处引入 renormalization scale parameter $\mu$。**

$$
\begin{aligned}
\text{综上}\quad J_0(m)&=\frac12\frac1{(4\pi)^{d/2}}\frac{\Gamma(-2+\epsilon)}{\Gamma(-\frac12)}\frac1{(m^2)^{A-\frac d2}}\\
&=\frac12\Big\{\frac{2\sqrt\pi}{(4\pi)^2}\big[1+\epsilon\ln(4\pi)\big]+O(\epsilon^2)\Big\}
\frac{\frac1{2\epsilon}(1+\frac\epsilon2)(1+\epsilon)(1-\gamma_E\epsilon)+O(\epsilon)}{-2\sqrt\pi}\\
&\qquad\times\Big\{m^4\mu^{-2\epsilon}\Big(1+\epsilon\ln\frac{\mu^2}{m^2}\Big)+O(\epsilon^2)\Big\}\\
&=-\frac{m^4\mu^{-2\epsilon}}{64\pi^2}\Big[\frac1\epsilon+\ln\frac{\mu^2}{m^2}+\ln(4\pi)-\gamma_E+\frac32+O(\epsilon)\Big].
\end{aligned}
$$

引入 $\overline{\rm MS}$ scheme 进一步简化：$\ln\bar\mu^2\equiv\ln\mu^2+\ln(4\pi)-\gamma_E$

>
> $$\begin{aligned} \Rightarrow\ J_0(m)&=-\frac{m^4\mu^{-2\epsilon}}{64\pi^2}\Big[\frac1\epsilon+\ln\frac{\bar\mu^2}{m^2}+\frac32+O(\epsilon)\Big],\\ I_0(m)&=\frac1m\frac d{dm}J_0(m)=-\frac{m^2\mu^{-2\epsilon}}{16\pi^2}\Big[\frac1\epsilon+\ln\frac{\bar\mu^2}{m^2}+1+O(\epsilon)\Big]. \end{aligned}$$
>

由于 $\displaystyle\int_{-\infty}^{+\infty}\frac{dk_4}{2\pi}\frac1{k_4^2+E_k^2}=\frac1{2E_k}$ $\Leftarrow$ $\big(\Phi(m,1,1)=\frac1{2m}\big)$， 从而 $I_0(m)$ 也可写为

$$
I_0(m)=\int\frac{d^{d+1}k_E}{(2\pi)^{d+1}}\frac1{k_E^2+m^2}=\int\frac{d^dk}{(2\pi)^d}\frac1{2E_k},\qquad\text{}d+1\text{：spacetime dimension}.
$$

考虑 $T=0$ 极限：

$$
I(m,T)=T\sum_n\int\frac{d^dk}{(2\pi)^d}\frac1{\omega_n^2+k^2+m^2},\qquad T\sum_nf(\omega_n)\xrightarrow{T\to0}\int_{-\infty}^{+\infty}\frac{dk_4}{2\pi}f(k_4).
$$

**说明 $I(m,T\to0)=I_0(m)=\displaystyle\int\frac{dk_E}{2\pi}\int\frac{d^dk}{(2\pi)^d}\frac1{k_E^2+E_k^2}$**（$k_E^2+E_k^2=k_E^2+\vec k^2+m^2$），即上面 $I_0(m)$ 的表达式。

## 10.2　Generic Discussion for RG

Q: Physical para.’s? $m,\lambda$ measurable?

现在将 $m^2,\lambda$ 记为 $m_B^2,\lambda_B$ bare parameter（未重整化的参数）**$\to$ only in theory**；  
与之对应的，引入 renormalized parameter $m_R^2,\lambda_R$ **$\to$ 与 physical quantities 相关**。

令 $\lambda_R\ll1$ 时，应有 $m_R\to m_B$，$\lambda_R\to\lambda_B$，**从而可用 Taylor Series 表示 $m_B,\lambda_B$ 与 $m_R,\lambda_R$ 关系：**

$$
\begin{cases}
m_B^2=m_R^2+\lambda_Rg^{(1)}(m_R^2)+O(\lambda_R^2),\\
\lambda_B=\lambda_R+\lambda_R^2h^{(1)}(m_R^2)+O(\lambda_R^3).
\end{cases}
$$

注意：$m_R,\lambda_R$ 在 $T=0$ 定义。

**$g^{(1)},h^{(1)}$ 在 regularization 被 remove（$\epsilon\to0$）时应发散（e.g. 出现 $\propto1/\epsilon$ 极点），**  
但对于非零 $\epsilon$，$g^{(1)},h^{(1)}$ 总是有限的，可视为 Taylor 展开成立。

Summary：**我们用 physical 的 parameter（renormalized）$m_R,\lambda_R$ 表示了最初 imaginary 的 parameter $m_B,\lambda_B$。**

现在将之前计算中的 bare parameter 替换为 renormalized para.’s：

$$
\begin{aligned}
f(T)&=J\big(m(m_R,\lambda_R),T\big)+3\lambda(m_R,\lambda_R)\big[I\big(m(m_R,\lambda_R),T\big)\big]^2+O\big(\lambda^2(m_R,\lambda_R)\big)\\
&=\phi^{(0)}(m_R^2,T)+\lambda_R\underbrace{\Big[\phi^{(1)}(m_R^2,T)+\frac{\partial\phi^{(0)}(m_R^2,T)}{\partial m_R^2}g^{(1)}(m_R^2)\Big]}_{\text{To order }O(\lambda_R)\text{，仅有 mass 需要被重整化}}+O(\lambda_R^2),
\end{aligned}
$$

**其中 $\phi^{(0)},\phi^{(1)}$ 来自 bare para.’s perturbative calculation：**

$$
f(T)=\phi^{(0)}(m_B^2,T)+\lambda_B\phi^{(1)}(m_B^2,T)+O(\lambda_B^2).
$$

<strong>Summary：</strong>经过一些 general discussion，提出 bare para.’s & RG para. 之间有一定（特别是 perturbative expansion）的关系。**$\to$ Q：具体关系？**

## 10.3　Renormalization scheme：pole mass scheme

为了确定真正 physical 的参数 $m_{\rm phy}^2$（to order $O(\lambda_R)$），应当计算 full propagator $D(K)$。

> Def：full propagator $D(K)$ 在 $\vec k=0$ 的 pole $\Rightarrow m_{\rm phy}^2$。

<strong>定义 </strong>自能<strong>（self-energy） $\Pi(K)$</strong>：$D^{-1}(K)=D_0^{-1}(K)+\Pi(K)$。full propagator 也可微扰展开求解：

![图 35](/posts/finite-temperature-qft-note-6/fig_35.png)

从而 to $O(\lambda)$ 有

![图 36](/posts/finite-temperature-qft-note-6/fig_36.png)

$$
D_0^{-1}(K)=m_B^2-K^2=m_B^2+\vec k^2-k_0^2 .
$$

**$\Pi=0$ 的 free theory：$\vec k=0$ 时 $D^{-1}=D_0^{-1}=m_B^2-k_0^2$，pole 在 $m_B^2$。**

此时

$$
\begin{aligned}
D^{-1}(k_0,\vec k=0)&=D_0^{-1}(k_0,\vec k=0)+\Pi(k_0,\vec k=0)+O(\lambda_B^2)
=m_B^2-k_0^2-12\lambda_BI_0(m_B)+O(\lambda_B^2),
\end{aligned}
$$

从而

>
> $$m_{\rm phy}^2=m_B^2-12\lambda_BI_0(m_B)+O(\lambda_B^2)=m_R^2 \quad\xrightarrow{\ \text{逆}\ }\quad m_B^2=m_R^2-12\lambda_RI_0(m_R)+O(\lambda_R^2).$$
>

**这一切的前提是微扰成立。**  
对比之前 generic discussion：

$$
m_B^2=m_R^2-\lambda_Rg^{(1)}(m_R^2)+O(\lambda_R^2)\quad\Downarrow\quad g^{(1)}(m_R^2)=-12I_0(m_R).
$$

**对于 $d=3-2\epsilon$ 的 dimension regularization**

$$
I_0(m_R)=-\frac{m_R^2\mu^{-2\epsilon}}{16\pi^2}\Big[\frac1\epsilon+\ln\frac{\bar\mu^2}{m_R^2}+1+O(\epsilon)\Big],
$$

和之前 generic discussion 对比，**在 remove regularization 时确实有形如 $1/\epsilon$ 的 pole divergence**

$\downarrow$ We may expect these divergence will cancel out in $f(T)$ after RG.

<strong>Summary：</strong>利用 pole mass scheme 确定具体的 RG 关系：$m_B=m_B(m_R,\lambda_R)$。

## 10.4　Review the form of $f(T)$

$$
f(T)=J(m_B,T)+3\lambda_B\big[I(m_B,T)\big]^2+O(\lambda_B^2).
$$

现在用 pole mass scheme 得 $m_B^2=m_R^2-12\lambda_RI_0(m_R)+O(\lambda_R^2)$，

$$
I(m,T)=\frac1m\frac d{dm}J(m,T)=2\frac d{dm^2}J(m,T).
$$

**Taylor Expansion around RG para.’s：**

$$
\begin{aligned}
J(m_B,T)&=J(m_R,T)+(m_B^2-m_R^2)\frac{\partial J(m_R,T)}{\partial m_R^2}+O(\lambda_R^2)\\
&=J(m_R,T)+\big(-12\lambda_RI_0(m_R)\big)\Big(\frac12I(m,T)\Big)+O(\lambda_R^2)\\
&=J(m_R,T)-6\lambda_R\underbrace{I_0(m_R)}_{T\text{-indep part}}I(m_R,T),\\
\lambda_B\big[I(m_B,T)\big]^2&=\lambda_R\big[I(m_R,T)\big]^2+O(\lambda_R^2).
\end{aligned}
$$

从而有

$$
\begin{aligned}
f(T)&=J(m_R,T)-6\lambda_RI_0(m_R)I(m_R,T)+3\lambda_R\big[I(m_R,T)\big]^2+O(\lambda_R^2)\\
&=J(m_R,T)+3\lambda_R\big[I^2(m_R,T)-2I_0(m_R)I(m_R,T)\big]+O(\lambda_R^2).
\end{aligned}
$$

**现在，用 RG-para 表示的 $O(\lambda_R)$ 项，可证明 finite。从而完成了 RG 的任务：换成 physical 的参数后 infinity 自动 vanish。**

#### Proof of finity to $O(\lambda_R)$：

$$
J(m,T)=J_0(m)+J_T(m),\qquad I(m,T)=I_0(m)+I_T(m),
$$

$$
\begin{aligned}
I^2(m_R,T)-2I_0(m_R)I(m_R,T)&=\big[I_0(m_R)+I_T(m_R)\big]^2-2I_0(m_R)\big[I_0(m_R)+I_T(m_R)\big]\\
&=-I_0^2(m_R)+I_T^2(m_R).
\end{aligned}
$$

从而

>
> $$\begin{aligned} f(T)&=J(m_R,T)+3\lambda_R\big[I^2(m_R,T)-2I_0(m_R)I(m_R,T)\big]+O(\lambda_R^2)\\ &=\underbrace{\big[J_0(m_R)-3\lambda_RI_0^2(m_R)\big]}_{T\text{-indep}}+\underbrace{\big[J_T(m_R)+3\lambda_RI_T^2(m_R)\big]}_{T\text{-dep；RG}\ \Rightarrow\ \text{收敛}}+O(\lambda_R^2). \end{aligned}$$
>

对比 bare para.’s 表示的 $f(T)$：

$$
\begin{aligned}
f(T)&=J(m_B,T)+3\lambda_B\big[I(m_B,T)\big]^2+O(\lambda_B^2)\\
&=\big[J_0(m_B)+J_T(m_B)\big]+3\lambda_B\big[I_0(m_B)+I_T(m_B)\big]^2+O(\lambda_B^2)\\
&=\big(J_0(m_B)+3\lambda_BI_0^2(m_B)\big)+\Big[J_T(m_B)+\underbrace{6\lambda_BI_0(m_B)I_T(m_B)}_{\text{无 RG}\ \Rightarrow\ \text{diverge!}}+3\lambda_BI_T^2(m_B)\Big]+O(\lambda_B^2).
\end{aligned}
$$

$J_0(m)=\int\frac{d^3k}{(2\pi)^3}\frac{E_k}2\to$ 发散； $J_T(m,T)=T\int\frac{d^3k}{(2\pi)^3}\ln(1-e^{-\beta E_k})\to$ 收敛；  
$I_0(m)=\frac1m\frac d{dm}J_0(m)=\int\frac{d^3k}{(2\pi)^3}\frac1{2E_k}\to$ 发散； $I_T(m,T)=\frac1m\frac d{dm}J_T(m,T)=\int\frac{d^3k}{(2\pi)^3}\frac{n_B(E_k)}{E_k}\to$ 收敛。

> **【Summary】**
>
> RG $\Rightarrow$ $T$-dependent divergence cancelled out!**（mass renormalization in vacuum at one loop level）**

diagramatically expressed as

![图 37](/posts/finite-temperature-qft-note-6/fig_37.png)

**cross 代表 counter term $\delta m^2$。**

$T$-indep 部分仍发散，但与热力学无关，仅在 gravity 中起作用。

## 参考文献

1.  何联毅（Lianyi He）. Finite Temperature Field Theory（课程录像）. 清华大学; bilibili BV12b4y1t7Sg.
