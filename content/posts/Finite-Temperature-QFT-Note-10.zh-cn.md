---
title: "🥱有限温度量子场论笔记(10)｜圈展开、费米场的对称性破缺、泛函重整化群"
date: 2022-06-11T00:07:39+08:00
draft: false
math: true
tags: ["Finite-Temperature Field Theory", "Quantum Field Theory", "Path Integral", "Handwritten Notes"]
categories: ["Physics Notes"]
---

本次note为有限温量子场论的最后一part，主要就Loop Expansion、费米场的Spontaneous Symmetry Breaking、泛函重整化群进行讨论。本学期的有限温场论可以选择做读书汇报，本学渣妄图学习一下Altland的Topology一章，有机会在知乎分享一下速成成果（Flag）

<!--more-->

**手写原稿 PDF：**[ftqft_10_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/ftqft_10/ftqft_10_handwritten.pdf)

**LaTeX 排版 PDF：**[ftqft_10_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/ftqft_10/ftqft_10_latex.pdf)

> 原文发表于知乎：<https://zhuanlan.zhihu.com/p/527223163>

---

或者仅保留 $G^{(2)}$，将 $G^{(3)}$ 用 $\Gamma^{(3)}$ 和 $G^{(2)}$ 表示（深色大圆为 $\Gamma^{(3)}$、$\Gamma^{(4)}$，浅色小圆为 full propagator）：

![图 1](/posts/finite-temperature-qft-note-10/fig_1.png)

可换到动量空间（momentum space），对每个外腿（external leg）作 FT：

$$
\Gamma^{(n)}(X_1,\dots,X_n)=\frac TV\sum_{K_1}\cdots\frac TV\sum_{K_n}e^{i(K_1\cdot X_1+\cdots+K_n\cdot X_n)}\,\tilde\Gamma^{(n)}(K_1,\dots,K_n)\times\frac VT\,\delta^{(4)}_{K_1+\cdots+K_n} .
$$

对于均匀场（uniform field，仅有 zero mode），有

$$
\Gamma[\varphi]=\frac VT\sum_{n=1}^\infty\frac{1}{n!}\tilde\Gamma^{(n)}(0,\dots,0)\,\varphi^n .
$$

由于 $\Gamma^{(1)}(X)=-J(X)$，对于无外场 $J=0$ 的情形，可去掉 $n=1$ 项：

$$
\mathcal V_{\text{eff}}(\varphi)=-\sum_{n=2}^\infty\frac{1}{n!}\tilde\Gamma^{(n)}(0,\dots,0)\,\varphi^n .
$$

## 按 $\hbar$ 展开有效势能

$$
W[J]\equiv\hbar\ln Z[J],\qquad Z[J]\equiv\int\!\mathcal D\phi\,\exp\Big\{\frac1\hbar\Big(S[\phi]+\int_XJ\phi\Big)\Big\},\qquad \phi\equiv\varphi+\sqrt\hbar\,\sigma .
$$

从而

$$
\begin{aligned}
S[\phi]+\int_XJ\phi&=S[\varphi+\sqrt\hbar\sigma]+\int_XJ(\varphi+\sqrt\hbar\sigma)\\
&=S[\varphi]+\sqrt\hbar\int_X\frac{\delta S[\varphi]}{\delta\varphi(X)}\sigma(X)+\frac\hbar2\int_{X,Y}\sigma(Y)\frac{\delta^2S[\varphi]}{\delta\varphi(Y)\delta\varphi(X)}\sigma(X)\\
&\quad+S_I[\sigma;\varphi]+\int_XJ(X)\varphi(X)+\sqrt\hbar\int_XJ(X)\sigma(X).
\end{aligned}
$$

按 $\hbar$ 的级数整理好：

$$
\begin{aligned}
S[\phi]+\int_XJ\phi={}&S[\varphi]+\int_XJ(X)\varphi(X)
+\hbar^{1/2}\int_X\Big\{\frac{\delta S[\varphi]}{\delta\varphi(X)}+J(X)\Big\}\sigma(X)\\
&+\frac\hbar2\int_{X,Y}\sigma(X)\frac{\delta^2S[\varphi]}{\delta\varphi(Y)\delta\varphi(X)}\sigma(Y)+S_I[\sigma;\varphi],
\end{aligned}
$$

与外场的 coupling 仅贡献 0 次项和线性项；$S_I[\sigma;\varphi]$ 包含 $O(\sigma^3)$ 贡献：

$$
\begin{aligned}
S_I[\sigma;\varphi]={}&\frac{\hbar^{3/2}}{6}\int_{X,Y,Z}\frac{\delta^3S[\varphi]}{\delta\varphi(X)\delta\varphi(Y)\delta\varphi(Z)}\sigma(X)\sigma(Y)\sigma(Z)\\
&+\frac{\hbar^2}{24}\int_{X,Y,Z,W}\frac{\delta^4S[\varphi]}{\delta\varphi(X)\delta\varphi(Y)\delta\varphi(Z)\delta\varphi(W)}\sigma(X)\sigma(Y)\sigma(Z)\sigma(W)+O(\hbar^{5/2}).
\end{aligned}
$$

对于 $\varphi^4$ theory，有 $O(\hbar^{5/2})=0$，且

$$
\begin{gathered}
\frac{\delta^3S[\varphi]}{\delta\varphi(X)\delta\varphi(Y)\delta\varphi(Z)}=-24\lambda\varphi(X)\,\delta^{(4)}(X-Y)\,\delta^{(4)}(X-Z),\\
\frac{\delta^4S[\varphi]}{\delta\varphi(X)\delta\varphi(Y)\delta\varphi(Z)\delta\varphi(W)}=-24\lambda\,\delta^{(4)}(X-Y)\,\delta^{(4)}(Y-Z)\,\delta^{(4)}(Z-W).
\end{gathered}
$$

从而 $\varphi^4$ theory 的 $S_I[\sigma;\varphi]$ 可写为

$$
S_I^{(\varphi^4)}[\sigma;\varphi]=-\lambda\int_X\big[4\hbar^{3/2}\varphi(X)\sigma^3(X)+\hbar^2\sigma^4(X)\big],
$$

用 diagram 表述：

![图 2](/posts/finite-temperature-qft-note-10/fig_2.png)

$\Gamma[\varphi]$（effective action）由 $W[J]$ 作 Legendre 变换得到：

$$
\begin{aligned}
\Gamma[\varphi]&=W[J]-\int_XJ(X)\varphi(X)\\
&=S[\varphi]+\hbar\ln\Big[\int\!\mathcal D\sigma\,\exp\Big(\frac{S_1}\hbar+\frac{S_2}\hbar+\frac{S_I}\hbar\Big)\Big],
\end{aligned}
$$

与 classical action 的差 $\to$ quantum correction $\Gamma_q$；$S_1,S_2,S_I$ 即之前展开的线性项、二阶项和高阶项：

$$
S_1[\sigma;\varphi]=\hbar^{1/2}\int_X\Big\{\frac{\delta S[\varphi]}{\delta\varphi(X)}+J(X)\Big\}\sigma(X),\qquad
S_2[\sigma;\varphi]=\frac\hbar2\int_{X,Y}\sigma(X)\frac{\delta^2S[\varphi]}{\delta\varphi(X)\delta\varphi(Y)}\sigma(Y),
$$

$$
\Gamma_q[\varphi]\equiv\Gamma[\varphi]-S[\varphi]=\hbar\ln\Big[\int\!\mathcal D\sigma\,\exp\Big(\frac{S_1}\hbar+\frac{S_2}\hbar+\frac{S_I}\hbar\Big)\Big].
$$

由

$$
\frac{\delta S[\varphi]}{\delta\varphi(X)}+J(X)=\frac{\delta S[\varphi]}{\delta\varphi(X)}-\frac{\delta\Gamma[\varphi]}{\delta\varphi(X)}=-\frac{\delta\Gamma_q[\varphi]}{\delta\varphi(X)}\sim O(\hbar),
$$

得

$$
S_1[\sigma;\varphi]=-\hbar^{1/2}\int_X\frac{\delta\Gamma_q[\varphi]}{\delta\varphi(X)}\sigma(X)\sim O(\hbar^{3/2}).
$$

定义

$$
J_q(X)\equiv-\frac{\delta\Gamma_q[\varphi]}{\delta\varphi(X)},\qquad D_t^{-1}(X,Y)\equiv-\frac{\delta^2S[\varphi]}{\delta\varphi(X)\delta\varphi(Y)} .
$$

从而 quantum part of effective action $\Gamma_q[\varphi]$ 为

$$
\begin{aligned}
\Gamma_q[\varphi]&=\hbar\ln\Big\{\int\!\mathcal D\sigma\,\exp\Big[\underbrace{-\frac12\int_{X,Y}\sigma(X)D_t^{-1}(X,Y)\sigma(Y)}_{\text{tree-level propagator（看成 free part）}}\\
&\qquad+\underbrace{\frac{S_I[\sigma;\varphi]}{\hbar}}_{\text{interaction}}
+\underbrace{\hbar^{-1/2}\int_XJ_q(X)\sigma(X)}_{\text{与 quantum fluctuation 耦合的外场 }J_q}\Big]\Big\}\\
&=\hbar\ln Z[J_q],
\end{aligned}
$$

$$
\begin{gathered}
Z[J_q]=\exp\Big\{\frac1\hbar S_I\Big[\hbar^{1/2}\frac{\delta}{\delta J_q};\varphi\Big]\Big\}Z_{0,q},\\
Z_{0,q}=\int\!\mathcal D\sigma\,\exp\Big[-\frac12\int_{X,Y}\sigma(X)D_t^{-1}(X,Y)\sigma(Y)+\hbar^{-1/2}\int_XJ_q(X)\sigma(X)\Big].
\end{gathered}
$$

可以用微扰展开方法计算：

1.  $\ln Z[J_q]$ 将 unconnected 的 vacuum bubbles 排除；

2.  Propagator 为 $D_t$；

3.  $J_q=0$ 与 $J=0$ 并不相同，应有

$$
J_q=\frac{\delta S[\varphi]}{\delta\varphi(X)}\bigg|_{\varphi=\bar\varphi},
$$

这将消除 1PR（one-particle reducible）diagram（留下 1PI diagram）。

> **【$\Gamma_q$ 的图形表示】**
>
> 综上，$\Gamma_q[\varphi]$ is the sum of all 1PI vacuum diagrams with internal lines given by the tree-level propagator $D_t(X,Y)$ and vertices defined by $S_I[\sigma;\varphi]$.
>
> $\Downarrow$**圈展开**（loop expansion）：Feynman diagram 可按 loop 数目来分类，**each loop contributes a factor $\hbar$**.

## Loop Expansion

对于 $\varphi^4$ theory：

![图 3](/posts/finite-temperature-qft-note-10/fig_3.png)

(iii) internal line 不贡献 $\hbar$ 因子：

$$
D_t(X,Y)=\frac{\int\!\mathcal D\sigma\,[\sigma(X)\sigma(Y)]\exp\big[-\frac12\int_{Z,W}\sigma(Z)D_t^{-1}(Z,W)\sigma(W)\big]}{\int\!\mathcal D\sigma\,\exp\big[-\frac12\int_{Z,W}\sigma(Z)D_t^{-1}(Z,W)\sigma(W)\big]} .
$$

现在考虑 $\varphi^4$ theory 的 loop expansion：

\(1\) one-loop contribution，$O(\hbar)$：  。 The free result:

$$
\Gamma^{(1)}[\varphi]=-\frac\hbar2\operatorname{Tr}\ln D_t^{-1}(X,Y)=-\frac VT\int\!\frac{d^3k}{(2\pi)^3}\Big[\frac{E_k}{2}+T\ln\big(1-e^{-E_k/T}\big)\Big],
$$

其中 $E_k=\sqrt{k^2+M^2(\varphi)}$，$M^2(\varphi)\equiv m^2+12\lambda\varphi^2$。

\(2\) two-loop contribution，$O(\hbar^2)$：

![图 4](/posts/finite-temperature-qft-note-10/fig_4.png)

\(3\) 3-loop contribution，$O(\hbar^3)$：

![图 5](/posts/finite-temperature-qft-note-10/fig_5.png)

## 6.3　单圈近似下的对称性恢复（Symmetry Restoration in One-Loop Approximation）

$T=0\to$ broken symmetry $\Rightarrow$ $T\to\infty$ symmetry restored. 之前的 section：$\mathcal V_{\text{eff}}(\varphi)$ 完全反映相变信息，但 $\mathcal V_{\text{eff}}(\varphi)$ 严格求解困难 $\Rightarrow$ 来讨论 $T\neq0$ $\varphi^4$ theory in one-loop approximation：

$$
\mathcal V_{\text{eff}}(\varphi)\simeq\mathcal V^{(0)}_{\text{eff}}(\varphi)+\mathcal V^{(1)}_{\text{eff}}(\varphi),
$$

$$
\mathcal V^{(0)}_{\text{eff}}(\varphi)=\frac{m^2}{2}\varphi^2+\lambda\varphi^4,\qquad
\mathcal V^{(1)}_{\text{eff}}(\varphi)=\int\!\frac{d^3k}{(2\pi)^3}\Big[\frac{E_k}{2}+T\ln\big(1-e^{-E_k/T}\big)\Big],
$$

$$
E_k=\sqrt{M^2(\varphi)+k^2},\qquad M^2(\varphi)=m^2+12\lambda\varphi^2.
$$

(2) $M^2$ 在 $\varphi^2<\varphi_0^2/3$ 时变为负值，$\varphi_0^2=-\dfrac{m^2}{4\lambda}$。

$\mathcal V_{\text{eff}}$ 可分为 $T$-indep & $T$-dep 两个部分：

$$
\begin{gathered}
\mathcal V_{\text{eff}}(\varphi)=\mathcal V_0(\varphi)+\mathcal V_T(\varphi),\\
\mathcal V_0(\varphi)=\frac{m^2}{2}\varphi^2+\lambda\varphi^4+\underbrace{\int\!\frac{d^3k}{(2\pi)^3}\frac{E_k}{2}}_{\text{(1) UV divergent}},\qquad
\mathcal V_T(\varphi)=T\int\!\frac{d^3k}{(2\pi)^3}\ln\big(1-e^{-E_k/T}\big).
\end{gathered}
$$

#### (1) UV divergence.

可证等式

$$
\int_{-\infty}^{+\infty}\frac{dk_0}{2\pi i}\ln\big(-k_0^2+E_k^2-i\epsilon\big)=E_k\quad(+\text{const}).
$$

*证明.*

$$
\frac{d}{dE_k^2}\int_{-\infty}^{+\infty}\frac{dk_0}{2\pi i}\ln\big(-k_0^2+E_k^2-i\epsilon\big)=\int_{-\infty}^{+\infty}\frac{dk_0}{2\pi i}\frac{1}{-k_0^2+E_k^2-i\epsilon}
=\oint_{\curvearrowleft}\frac{dk_0}{2\pi i}\frac{1}{-k_0^2+E_k^2-i\epsilon}
$$

$$
=\operatorname{Res}\frac{1}{-k_0^2+E_k^2-i\epsilon}\bigg|_{k_0=-\sqrt{E_k^2-i\epsilon}}=\frac{1}{2\sqrt{E_k^2-i\epsilon}}\simeq\frac{1}{2E_k}.
$$

围道在上半平面闭合，只包含 $-\sqrt{E_k^2-i\epsilon}$ 一个极点：

![图 6](/posts/finite-temperature-qft-note-10/fig_6.png)

对 $E_k^2$ 积分：

$$
\int_{-\infty}^{+\infty}\frac{dk_0}{2\pi i}\ln\big(-k_0^2+E_k^2-i\epsilon\big)=\int\frac{1}{2E_k}\,dE_k^2=E_k+\text{Const}\quad(\text{无关常数}).
$$

$\square$

从而 UV divergence：

$$
I(M)\equiv\int\!\frac{d^3k}{(2\pi)^3}\frac{E_k}{2}=-\frac i2\int\!\frac{d^4K}{(2\pi)^4}\ln\big(-K^2+M^2-i\epsilon\big),\qquad K^2=k_0^2-\vec k^2 .
$$

作 Wick rotation：$ik_4=k_0$，

$$
I(M)=\frac12\int\!\frac{d^4K_E}{(2\pi)^4}\ln\big(K_E^2+M^2\big).
$$

![图 7](/posts/finite-temperature-qft-note-10/fig_7.png)

可用 4D sphere 积分：

$$
\begin{aligned}
I(M)&=\frac12\,\frac{2\pi^2}{(2\pi)^4}\int_0^\infty d|K_E|\,|K_E|^3\ln\big(|K_E|^2+M^2\big)
=\frac{1}{32\pi^2}\int_0^{\Lambda^2}dx\,x\ln(x+M^2)\\
&=\frac{1}{32\pi^2}\underbrace{\Big[M^2\Lambda^2-\frac{M^4}{2}\Big(\ln\frac{\Lambda^2}{M^2}+\frac12\Big)\Big]}_{\text{divergent part}}
+\underbrace{\frac{\Lambda^4}{64\pi^2}\Big[\ln\Lambda^2-\frac12\Big]+O\Big(\frac{1}{\Lambda^2}\Big)}_{\text{indep.\ of $\varphi$ or vanishes in $\Lambda\to\infty$ limit}}.
\end{aligned}
$$

$$
\ln\frac{\Lambda^2}{M^2}=\ln\frac{\mu^2}{M^2}+\ln\frac{\Lambda^2}{\mu^2},\qquad\mu\text{ is an arbitrary energy scale}.
$$

$\Downarrow$ divergent part：

$$
\begin{aligned}
\frac{1}{32\pi^2}\Big[M^2\Lambda^2-\frac{M^4}{2}\Big(\ln\frac{\Lambda^2}{M^2}+\frac12\Big)\Big]={}&
\underbrace{\frac{1}{64\pi^2}\Big[2m^2\Lambda^2-m^4\ln\frac{\Lambda^2}{\mu^2}\Big]}_{\text{与 }\varphi\text{ 无关}}\\
&+\frac{3\lambda}{8\pi^2}\Big(\Lambda^2-m^2\ln\frac{\Lambda^2}{\mu^2}\Big)\varphi^2
-\Big(\frac{9\lambda^2}{4\pi^2}\ln\frac{\Lambda^2}{\mu^2}\Big)\varphi^4 ,
\end{aligned}
$$

只出现 $\varphi^2$、$\varphi^4$ 项的发散 $\Rightarrow$ renormalizable。

$$
\delta\mathcal L=-\frac12\delta m\,\varphi^2-\delta\lambda\,\varphi^4
$$

用 renormalization 将 divergence 抵消 $\Downarrow$ renormalized $T=0$ part：

> **【重整化后的 $T=0$ 部分】**
> 
> $$\mathcal V_0(\varphi)=\Big(1-\frac{3\lambda}{8\pi^2}\Big)\frac{m^2}{2}\varphi^2+\Big(1-\frac{9\lambda}{8\pi^2}\Big)\lambda\varphi^4 +\frac{1}{64\pi^2}\big(m^2+12\lambda\varphi^2\big)^2\ln\Big(\frac{m^2+12\lambda\varphi^2}{\mu^2}\Big)$$
>

**Classical potential** $\to$ modified by quantum correction. 此时仍有 $\mu$-dependence，此时 $m^2,\lambda$ 这些 physical parameter 也有 $\mu$-dependence。若 renormalization is exact，then $\mathcal V_0$ should be indep. of $\mu$.

可从 $\mathcal V_{\text{eff}}$ 的展开来理解 renormalization condition：

$$
\mathcal V_{\text{eff}}(\varphi)=-\sum_{n=1}^\infty\frac{1}{(2n)!}\tilde\Gamma^{(2n)}(0,\dots,0)\,\varphi^{2n} .
$$

renormalizability $\Rightarrow$ 仅有 $n=1,\,n=2$ 的项系数发散。 **从而可 impose the renormalized 2 & 4 point vertex function $\Gamma^{(2)},\Gamma^{(4)}$ = renormalized mass squared $m^2$, coupling $\lambda$：**

$$
\tilde\Gamma^{(2)}(0,0)=-m^2,\qquad\frac{1}{4!}\tilde\Gamma^{(4)}(0,0,0,0)=-\lambda\qquad(\text{physical parameter}),
$$

这等价于

$$
\frac{d^2\mathcal V_0(\varphi)}{d\varphi^2}\bigg|_{\varphi=0}=m^2,\qquad\frac{1}{4!}\frac{d^4\mathcal V_0(\varphi)}{d\varphi^4}\bigg|_{\varphi=0}=\lambda .
$$

## SSB through Radiation Correction / Dynamical Symmetry Breaking

$m^2=0\Rightarrow$ symmetry breaking 不发生在 classical level：

$$
\mathcal V_0(\varphi)=\Big(1-\frac{9\lambda}{8\pi^2}\Big)\lambda\varphi^4+\frac{9\lambda^2\varphi^4}{4\pi^2}\ln\frac{12\lambda\varphi^2}{\mu^2}
=\lambda\varphi^4\Big(1-\frac{9\lambda}{8\pi^2}+\frac{9\lambda}{4\pi^2}\ln\frac{12\lambda\varphi^2}{\mu^2}\Big).
$$

找 minimum：

$$
\frac{d\mathcal V_0(\varphi)}{d\varphi}=4\lambda\varphi^3\Big(1+\frac{9\lambda}{4\pi^2}\ln\frac{12\lambda\varphi^2}{\mu^2}\Big)=0
\;\Rightarrow\;\bar\varphi=0\quad\text{或}\quad\bar\varphi_*^2=\frac{\mu^2}{12\lambda}\exp\Big(-\frac{4\pi^2}{9\lambda}\Big).
$$

求 2 阶导得出 $\bar\varphi_*$ 为 global min。

> **【Coleman–Weinberg mechanism】**
>
> 这是由 quantum correction（renormalized）造成的 SSB：**Coleman–Weinberg mechanism**。

其他例子：fermionic theory 中

- BCS theory of SC；

- Nambu–Jona-Lasinio model of chiral symmetry breaking in QCD。

对应的 order parameter 为 $\psi_\uparrow\psi_\downarrow$ 和 $\bar\psi\psi$，故 SSB 不在 classical level 发生。

以上讨论了 $\mathcal V_0(\varphi)$，即 $T=0$ 的 symmetry behavior & renormalization。下面讨论有限温的影响。

有限温情形：effective potential becomes **unphysical** for $M^2<0$，i.e. $0<\varphi^2<\varphi_0^2/3$，从而无法预测 $\varphi=0$ 附近的 $\mathcal V_{\text{eff}}$ 行为。 但对于 $\lambda\ll1$ 的情形，此问题不再重要，$\beta_c=1/T_c$ is small。

可以考虑高温展开。$\mathcal V_T$ 改写为

$$
\mathcal V_T(\varphi)=\frac{T^4}{2\pi^2}\int_0^\infty dx\,x^2\ln\big(1-e^{-\sqrt{x^2+\alpha^2}}\big),\qquad x=\frac{|\vec k|}{T},\quad\alpha=\frac MT .
$$

高温下 $\alpha\ll1$，从而

$$
\ln\big(1-e^{-\sqrt{x^2+\alpha^2}}\big)=\ln(1-e^{-x})+\frac{1}{e^x-1}\frac{\alpha^2}{2x}+\cdots
$$

从而 $\mathcal V_T$ 也可高温展开：

$$
\mathcal V_T(\varphi)=\frac{T^4}{2\pi^2}\int_0^\infty dx\,x^2\Big[\ln(1-e^{-x})+\frac{1}{e^x-1}\frac{\alpha^2}{2x}+\cdots\Big]
=-\frac{\pi^2}{90}T^4+\frac{T^2}{24}M^2+O(TM^3),
$$

对于 weak coupling 可以略去后几项；temperature 贡献项：$\lambda T^2\varphi^2/2$。从而

$$
\mathcal V_{\text{eff}}(\varphi)=\frac12\Big[\Big(1-\frac{3\lambda}{8\pi^2}\Big)m^2+\lambda T^2\Big]\varphi^2+\Big(1-\frac{9\lambda}{8\pi^2}\Big)\lambda\varphi^4
+\frac{1}{64\pi^2}\big(m^2+12\lambda\varphi^2\big)^2\ln\Big(\frac{m^2+12\lambda\varphi^2}{\mu^2}\Big).
$$

$\mathcal V_{\text{eff}}$ 随 $T$ 变化如下图所示，$T>T_c$ 后，对称性恢复：

![图 8](/posts/finite-temperature-qft-note-10/fig_8.png)

> **【Summary】**
>
> 将 $\mathcal V_{\text{eff}}$ 展开后将 $\varphi^2,\varphi^4$ 的系数 renormalize，从而解决 $T=0$ 部分的 UV divergence；$\mathcal V_T$ 部分在 $\lambda\ll1$ 的高温展开近似下，可看到 $\mathcal V_{\text{eff}}$ 随 $T$ 升高的 symmetry restoration。

对于 weak coupling，可将 $T=0$ 的 quantum correction 略去：

$$
\mathcal V_{\text{eff}}(\varphi)\simeq\frac12\big(m^2+\lambda T^2\big)\varphi^2+\lambda\varphi^4,
$$

从而

$$
T_c=\sqrt{-\frac{m^2}{\lambda}},\qquad\text{此时}\quad\frac MT=\sqrt\lambda\,\sqrt{\frac{m^2+12\lambda\varphi^2}{-m^2}}\ll1 .
$$

## 6.4　费米子理论（Fermionic Theory）

除了 $m^2<0$ 的 scalar field 外，上一章中遇到的 Bogoliubov’s theory of weakly interacting Bose gas 是更早的一种有 SSB 的模型：

$$
\mathcal L_{\text{eff}}=\psi^*\Big(i\frac{\partial}{\partial t}+\frac{\nabla^2}{2m}+\mu\Big)\psi-\frac g2(\psi^*\psi)^2 .
$$

此时 classical potential $U(\psi^*,\psi)=-\mu\psi^*\psi+\dfrac g2(\psi^*\psi)^2$ 有 $|\psi|\neq0$ 的 global minimum $\Rightarrow$ classical level SSB $\Rightarrow$ SSB of $U(1)$ symmetry & superfluidity。

Fermionic system 也可以发生 SSB，但 $\bar\psi$ 与 $\psi$ 为 Grassmann number $\Rightarrow$ 无法在 classical level 发生 SSB $\Rightarrow$ nonzero expectation value of composite field $\Rightarrow$ BCS 为第一个 dynamical symmetry breaking 的例子。

**例 1** BCS theory of SC

$$
\mathcal L=\sum_{\sigma=\uparrow\downarrow}\bar\psi_\sigma\Big(i\frac{\partial}{\partial t}+\frac{\nabla^2}{2m}\Big)\psi_\sigma-g\,\bar\psi_\uparrow\bar\psi_\downarrow\psi_\downarrow\psi_\uparrow .
$$

此 Lagrangian 有 $U(1)$ symmetry：$\psi_\sigma\to e^{i\alpha}\psi_\sigma$，$\bar\psi_\sigma\to\bar\psi_\sigma e^{-i\alpha}$。 在 $T< T_c$ 时，发生 SSB：对于中性 fermions $\Rightarrow$ fermionic SF；对于 charged fermions $\Rightarrow$ 与 gauge field couple 形成 SC 和 Meissner effect。

Imaginary path-integral：

$$
Z=\int\!\mathcal D\bar\psi_\uparrow\mathcal D\psi_\uparrow\mathcal D\bar\psi_\downarrow\mathcal D\psi_\downarrow\exp\Big\{\frac1\hbar S[\bar\psi_\sigma,\psi_\sigma]\Big\}\qquad(g<0),
$$

$$
S[\bar\psi,\psi]=\int_0^\beta d\tau\int d^3x\Big[\sum_{\sigma=\uparrow,\downarrow}\bar\psi_\sigma\Big(-\frac{\partial}{\partial\tau}+\frac{\nabla^2}{2m}+\mu\Big)\psi_\sigma-g\,\bar\psi_\uparrow\bar\psi_\downarrow\psi_\downarrow\psi_\uparrow\Big].
$$

由于 4-fermion interaction 项的存在，无法直接积分。可用 Hubbard–Stratonovich transformation 将其变为 bosonic field 的积分。

**Nambu–Gorkov 旋量**（Nambu–Gorkov spinor）：

$$
\bar\Psi(X)=\big(\bar\psi_\uparrow(X)\;\;\psi_\downarrow(X)\big),\qquad\Psi(X)=\begin{pmatrix}\psi_\uparrow(X)\\ \bar\psi_\downarrow(X)\end{pmatrix},
$$

$$
S[\bar\Psi,\Psi]=\int_X\Big\{\bar\Psi(X)\Big[-\tau_0\frac{\partial}{\partial\tau}+\tau_3\Big(\frac{\nabla^2}{2m}+\mu\Big)\Big]\Psi(X)-g\,\bar\Psi(X)\tau_+\Psi(X)\,\bar\Psi(X)\tau_-\Psi(X)\Big\},
$$

其中 $\tau_\pm=(\tau_1\pm i\tau_2)/2$。

## Hubbard–Stratonovich Transformation

引入 complex scalar field $\Phi,\Phi^*$，引入 identity

$$
1=\int\!\mathcal D\Phi\,e^{-\frac14\Phi_mV^{-1}_{mn}\Phi_n} .
$$

Variable change：$\Phi_m\to\Phi_m+2i(V\hat\rho)_m$，

$$
\begin{aligned}
\exp\big(-\hat\rho_mV_{mn}\hat\rho_n\big)&=\int\!\mathcal D\Phi\,e^{-\frac14\Phi_mV^{-1}_{mn}\Phi_n}\,e^{-\hat\rho_mV_{mn}\hat\rho_n}
=\int\!\mathcal D\Phi\,e^{-\frac14(\Phi+2iV\hat\rho)V^{-1}(\Phi+2iV\hat\rho)-\hat\rho V\hat\rho}\\
&=\int\!\mathcal D\Phi\,\exp\Big[-\frac14\Phi_mV^{-1}_{mn}\Phi_n-i\Phi_m\hat\rho_m\Big].
\end{aligned}
$$

此处 $\exp\big(-g\int_X\bar\psi_\uparrow\bar\psi_\downarrow\psi_\downarrow\psi_\uparrow\big)$（$g<0$）：

$$
\begin{aligned}
&=\int\!\mathcal D\Phi^*\mathcal D\Phi\,\exp\Big(\int_X\frac{|\Phi|^2}{g}\Big)\exp\Big(-g\int_X\bar\psi_\uparrow\bar\psi_\downarrow\psi_\downarrow\psi_\uparrow\Big)\\
&=\int\!\mathcal D\Phi^*\mathcal D\Phi\,\exp\Big[\int_X\frac1g\big(\Phi^*-ig\,\bar\psi_\uparrow\bar\psi_\downarrow\big)\big(\Phi+ig\,\psi_\downarrow\psi_\uparrow\big)\Big]\times\exp\Big(-g\int_X\bar\psi_\uparrow\bar\psi_\downarrow\psi_\downarrow\psi_\uparrow\Big)\\
&=\int\!\mathcal D\Phi^*\mathcal D\Phi\,\exp\Big[\int_X\frac{|\Phi|^2}{g}+i\big(\Phi^*\psi_\downarrow\psi_\uparrow-\bar\psi_\uparrow\bar\psi_\downarrow\Phi\big)\Big]\\
&\overset{\substack{\Phi\to i\Phi\\ \Phi^*\to-i\Phi^*}}{=}\int\!\mathcal D\Phi^*\mathcal D\Phi\,\exp\Big[\int_X\frac{|\Phi|^2}{g}+\big(\Phi^*\psi_\downarrow\psi_\uparrow+\bar\psi_\uparrow\bar\psi_\downarrow\Phi\big)\Big].
\end{aligned}
$$

于是

$$
\begin{aligned}
Z&=\int\!\mathcal D\bar\Psi\mathcal D\Psi\int\!\mathcal D\Phi^*\mathcal D\Phi\,\exp\Big\{\int_X\frac{|\Phi|^2}{g}+\big(\Phi^*\psi_\downarrow\psi_\uparrow+\bar\psi_\uparrow\bar\psi_\downarrow\Phi\big)
+\bar\Psi\Big[-\tau_0\frac{\partial}{\partial\tau}+\tau_3\Big(\frac{\nabla^2}{2m}+\mu\Big)\Big]\Psi\Big\}\\
&=\int\!\mathcal D\bar\Psi\mathcal D\Psi\int\!\mathcal D\Phi^*\mathcal D\Phi\,\exp\Big\{\int_X\frac{|\Phi|^2}{g}+\bar\Psi G^{-1}\Psi\Big\},
\end{aligned}
$$

$$
G^{-1}(X)=-\tau_0\frac{\partial}{\partial\tau}+\tau_3\Big(\frac{\nabla^2}{2m}+\mu\Big)+\tau_+\Phi+\tau_-\Phi^* .
$$

其中 $\Phi^*\psi_\downarrow\psi_\uparrow=\bar\Psi\tau_-\Psi\,\Phi^*$，$\bar\psi_\uparrow\bar\psi_\downarrow\Phi=\bar\Psi\tau_+\Psi\,\Phi$；发现 $\Phi\simeq\psi_\downarrow\psi_\uparrow$，$\Phi^*\simeq\bar\psi_\uparrow\bar\psi_\downarrow$。

将 $\mathcal D(\bar\Psi,\Psi)$ 积掉 $\Rightarrow$ 仅剩 bosonic field path integral：

$$
\begin{aligned}
Z&=\int\!\mathcal D\Phi^*\mathcal D\Phi\,\det[G^{-1}]\exp\Big\{\frac1\hbar\int_X\frac{|\Phi(X)|^2}{g}\Big\}\\
&=\int\!\mathcal D\Phi^*\mathcal D\Phi\,\exp\Big\{\frac1\hbar\underbrace{\Big(\int_X\frac{|\Phi(X)|^2}{g}+\hbar\operatorname{Tr}\ln[G^{-1}]\Big)}_{S_{\text{eff}}[\Phi^*,\Phi]}\Big\}\\
&=\int\!\mathcal D\Phi^*\mathcal D\Phi\,\exp\Big\{\frac1\hbar S_{\text{eff}}[\Phi^*,\Phi]\Big\}.
\end{aligned}
$$

将 bosonic field 分解为 classical part $\Delta$ 与 quantum fluctuation $\phi$：

$$
\Phi(X)=\Delta+\sqrt\hbar\,\phi(X),\qquad\Phi^*=\Delta^*+\sqrt\hbar\,\phi^*(X).
$$

effective action $\Gamma[\Delta^*,\Delta]$ 为将 quantum fluctuation 积掉后的剩余部分：

$$
\exp\Big\{\frac1\hbar\Gamma[\Delta,\Delta^*]\Big\}=\int\!\mathcal D\phi^*\mathcal D\phi\,\exp\Big\{\frac1\hbar S_{\text{eff}}\big[\Phi(\Delta,\phi),\Phi^*(\Delta^*,\phi^*)\big]\Big\}.
$$

由

$$
\operatorname{Tr}\ln[G^{-1}]=\operatorname{Tr}\ln[\mathcal G_0^{-1}]+\operatorname{Tr}\ln\big(1+\sqrt\hbar\,\mathcal G_0\Sigma\big),
$$

$$
G^{-1}(X)=-\tau_0\frac{\partial}{\partial\tau}+\tau_3\Big(\frac{\nabla^2}{2m}+\mu\Big)+\tau_+\Phi+\tau_-\Phi^*,\qquad
\mathcal G_0^{-1}(X)=-\tau_0\frac{\partial}{\partial\tau}+\tau_3\Big(\frac{\nabla^2}{2m}+\mu\Big)+\tau_+\Delta+\tau_-\Delta^*,
$$

（$\mathcal G_0^{-1}$：去掉 quantum fluctuation 部分；$\Sigma$：quantum fluctuation 部分）

$$
\Sigma=\tau_+\phi(X)+\tau_-\phi^*(X).
$$

可以作展开

$$
\operatorname{Tr}\ln\big(1+\sqrt\hbar\,\mathcal G_0\Sigma\big)=\sum_{n=1}^\infty\frac{(-1)^{n+1}}{n}\hbar^{n/2}\operatorname{Tr}(\mathcal G_0\Sigma)^n ,
$$

从而可作 loop expansion。

In the one-loop approximation to the order $O(\hbar)$，$\mathcal V_{\text{eff}}(\Delta,\Delta^*)$ 可分为 3 个部分：

\(i\) classical part of order $O(\hbar^0)$：

$$
\mathcal V^{(0)}_{\text{eff}}(\Delta,\Delta^*)=-\frac TV\int_X\frac{|\Delta|^2}{g}=-\frac{|\Delta|^2}{g}.
$$

在 $|\Delta|=0$ 有最小值 $\Rightarrow$ $U(1)$ symmetry not broken at classical level **$\Rightarrow$ Dynamical SSB**。

\(ii\) mean-field part of order $O(\hbar^1)$：

$$
\mathcal V^{(1)}_{\text{eff,MF}}(\Delta,\Delta^*)=-\frac TV\hbar\operatorname{Tr}\ln[\mathcal G_0^{-1}].
$$

可在动量空间中求解：

$$
\mathcal G_0^{-1}(K)=\begin{pmatrix}-ik_n-\xi_k&\Delta\\ \Delta^*&-ik_n+\xi_k\end{pmatrix},\qquad\xi_k=\varepsilon_k-\mu,\quad\varepsilon_k=\frac{k^2}{2m},
$$

$$
\det[-\beta\mathcal G_0^{-1}(K)]=\prod_{n,k}\frac{k_n^2+\xi_k^2+|\Delta|^2}{T^2},
$$

从而

$$
\mathcal V^{(1)}_{\text{eff,MF}}(\Delta,\Delta^*)=-\frac TV\sum_{n,k}\ln\Big(\frac{k_n^2+\xi_k^2+|\Delta|^2}{T^2}\Big).
$$

作 Matsubara sum：

$$
\mathcal V^{(1)}_{\text{eff,MF}}(\Delta,\Delta^*)=-\int\!\frac{d^3k}{(2\pi)^3}\Big[E_k+2T\ln\big(1+e^{-E_k/T}\big)\Big].
$$

$E_k=\sqrt{\xi_k^2+|\Delta|^2}$ 为 BCS excitation spectrum。 也可加入一项：

$$
\mathcal V^{(1)}_{\text{eff,MF}}(\Delta,\Delta^*)=-\int\!\frac{d^3k}{(2\pi)^3}\Big[E_k-\xi_k+2T\ln\big(1+e^{-E_k/T}\big)\Big],
$$

从而在 non-interacting limit 下相同。

\(iii\) quantum fluctuations at tree level：

$$
\mathcal V^{(1)}_{\text{eff,GF}}(\Delta,\Delta^*)=\frac TV\frac\hbar2\operatorname{Tr}\ln[D_\phi^{-1}],
$$

来自 effective action 的 quadratic part（$n=2$ 项）：

$$
S_2=\frac\hbar2\sum_Q\big(\phi^*(Q)\;\;\phi(-Q)\big)\big[\beta D_\phi^{-1}(Q)\big]\begin{pmatrix}\phi(Q)\\ \phi^*(-Q)\end{pmatrix},\qquad
D_\phi^{-1}(Q)=\begin{pmatrix}M_{11}(Q)&M_{12}(Q)\\ M_{21}(Q)&M_{22}(Q)\end{pmatrix},
$$

$$
\begin{gathered}
M_{11}(Q)=M_{22}(-Q)=-\frac1g+\frac{1}{\beta V}\sum_K\big[\mathcal G^0_{11}(K+Q)\,\mathcal G^0_{22}(K)\big],\\
M_{12}(Q)=M_{21}(Q)=\frac{1}{\beta V}\sum_K\big[\mathcal G^0_{12}(K+Q)\,\mathcal G^0_{12}(K)\big],
\end{gathered}
$$

$$
\Rightarrow\quad\mathcal V^{(1)}_{\text{eff,GF}}(\Delta,\Delta^*)=\frac12\int\!\frac{d^3q}{(2\pi)^3}\,T\sum_l\ln\det\big(-\beta D_\phi^{-1}(q_l,\vec q)\big).
$$

BCS theory 中 (iii) 被忽略，这在 weak coupling $g$ 下合理。故 BCS 也是一种 mean-field theory（for composite field）。从而

$$
\mathcal V^{\text{BCS}}_{\text{eff}}=\mathcal V^{(0)}_{\text{eff}}+\mathcal V^{(1)}_{\text{eff,MF}}
=-\frac{|\Delta|^2}{g}-\int\!\frac{d^3k}{(2\pi)^3}\big[\underbrace{E_k}_{\text{UV divergent}}+2T\ln\big(1+e^{-E_k/T}\big)\big].
$$

Weak attraction：$\mu\simeq E_F$ of the non-interacting case；attraction 仅在 Fermi surface 附近有效：$|\varepsilon_k-E_F|<\Lambda$ with $\Lambda\ll E_F$。 在固体中 $\Lambda$ 很自然地与 **Debye frequency** $\omega_D$ 对应。

$$
\mathcal V_{\text{eff}}(|\Delta|)=-\frac{|\Delta|^2}{g}-\int_{-\Lambda}^{\Lambda}d\xi\,\underbrace{N(\xi+E_F)}_{\text{能态密度 per spin}}\Big[\sqrt{\xi^2+|\Delta|^2}+2T\ln\big(1+e^{-\sqrt{\xi^2+|\Delta|^2}/T}\big)\Big].
$$

此处仅关注 FS 附近的 mode，忽略高能 mode。

由于 $\Lambda\ll E_F$，则 $N(\xi+E_F)\simeq N(E_F)\equiv N_0$（费米面能态密度）：

$$
\mathcal V_{\text{eff}}(|\Delta|)=-\frac{|\Delta|^2}{g}-2N_0\int_0^\Lambda d\xi\Big[\sqrt{\xi^2+|\Delta|^2}+2T\ln\big(1+e^{-\sqrt{\xi^2+|\Delta|^2}/T}\big)\Big].
$$

此时的 UV divergence：

$$
\int_0^\Lambda d\xi\Big(\sqrt{\xi^2+|\Delta|^2}-\xi\Big)=\frac\Lambda2\Big(\sqrt{\Lambda^2+|\Delta|^2}-\Lambda\Big)+\frac{|\Delta|^2}{2}\ln\frac{\Lambda+\sqrt{\Lambda^2+|\Delta|^2}}{|\Delta|}.
$$

effective potential 仅与 $|\Delta|$ 有关，不妨令 $\Delta\in\mathbb R$，$\Delta>0$。$\Delta\ll\Lambda$，可按 $\Delta/\Lambda$ 展开：

$$
\int_0^\Lambda d\xi\Big(\sqrt{\xi^2+\Delta^2}-\xi\Big)=\frac{\Delta^2}{2}\Big(\ln\frac{2\Lambda}{\Delta}+\frac12\Big).
$$

logarithm divergence 通过引入 arbitrary energy scale 来移除：

$$
\ln\frac{2\Lambda}{\Delta}=\ln\frac\Lambda E+\ln\frac{2E}{\Delta}.
$$

$$
\begin{aligned}
\mathcal V_{\text{eff}}(\Delta)&=\mathcal V_0(\Delta)+\mathcal V_T(\Delta)
=-\frac{\Delta^2}{g}-2N_0\int_0^\Lambda d\xi\Big[\sqrt{\xi^2+\Delta^2}-\xi+2T\ln\big(1+e^{-\sqrt{\xi^2+\Delta^2}/T}\big)\Big],\\
\mathcal V_0(\Delta)&=\Big[-\frac1g-N_0\ln\frac\Lambda E\Big]\Delta^2+N_0\Delta^2\Big(\ln\frac{\Delta}{2E}-\frac12\Big),\\
\mathcal V_T(\Delta)&=-4N_0T\int_0^\infty d\xi\,\ln\big(1+e^{-\sqrt{\xi^2+\Delta^2}/T}\big)\qquad(\text{}\Lambda\to\infty\text{ 不会发散}).
\end{aligned}
$$

divergent part 可用 renormalized coupling $g(E)$（energy scale at $E$）表示：

$$
-\frac{1}{g(\Lambda)}-N_0\ln\frac\Lambda E=-\frac{1}{g(E)},\qquad g(\Lambda)\text{ 为 bare coupling}.
$$

此方程为 RG equation 的 solution；physical results are indep. of energy scale $E$。

$$
\mathcal V_0(\Delta)=-\frac{\Delta^2}{g(E)}+N_0\Delta^2\Big(\ln\frac{\Delta}{2E}-\frac12\Big).
$$

Extremum：

$$
\frac{d\mathcal V_0(\Delta)}{d\Delta}=-\frac{2\Delta}{g(E)}+2N_0\Delta\ln\frac{\Delta}{2E}=0\;\Rightarrow\;\Delta=0\quad\text{或}\quad\Delta=\Delta_0=2E\exp\Big(\frac{1}{g(E)N_0}\Big).
$$

**要求 $\Delta$ 与 $E$ 无关 $\Rightarrow\dfrac{d\Delta_0}{dE}=0\Rightarrow$ 给出 RG equation：**

$$
1-\frac{1}{N_0}\frac{E}{g^2(E)}\frac{dg(E)}{dE}=0\iff\frac{d}{d\ln E}\Big(\frac{1}{g(E)}\Big)=-N_0 ,
$$

> **【BCS 耦合的 RG 流】**
> 
> $$g(E)=\frac{g(\Lambda)}{1+N_0g(\Lambda)\ln\frac\Lambda E}\iff-\frac{1}{g(\Lambda)}=-\frac{1}{g(E)}+N_0\ln\frac\Lambda E$$
>

可见确实（与上面的 renormalized coupling 一致）。分母可以为 0：at weak coupling $|g|N_0\ll1$，the running coupling $g(E)$ becomes divergent at $E=E_\times=\Lambda\exp\big[\frac{1}{g(\Lambda)N_0}\big]\ll\Lambda$ $\Rightarrow$ some kind of instability occurs；此时 $\Delta_0=2E_\times\ll\Lambda$。

$\Lambda\to\omega_D$，则与 standard formula for $T=0$ 相同。 可将 $\Delta_0$ 视为有物理意义的物理量，从而 $T=0$ part of the effective potential 为

$$
\mathcal V_0(\Delta)=N_0\Delta^2\Big(\ln\frac{\Delta}{\Delta_0}-\frac12\Big)\qquad(\text{在 }\Delta=\Delta_0\text{ 时最小}).
$$

加上 $\mathcal V_T$ part：

$$
\frac{\mathcal V_{\text{eff}}(\Delta)}{N_0\Delta_0^2}=\Big(\frac{\Delta}{\Delta_0}\Big)^2\Big(\ln\frac\Delta{\Delta_0}-\frac12\Big)-4\frac{T}{\Delta_0}\int_0^\infty\frac{d\xi}{\Delta_0}\ln\big(1+e^{-\sqrt{\xi^2+\Delta^2}/T}\big).
$$

定义无量纲数：$\delta=\Delta/\Delta_0$，$t=T/\Delta_0$，$v_{\text{eff}}=\mathcal V_{\text{eff}}/N_0\Delta_0^2$：

$$
v_{\text{eff}}(\delta)=\delta^2\Big(\ln\delta-\frac12\Big)-4t\int_0^\infty dx\,\ln\big(1+e^{-\sqrt{x^2+\delta^2}/t}\big).
$$

作图，发现 $t_c=T_c/\Delta_0\simeq0.57$：

![图 9](/posts/finite-temperature-qft-note-10/fig_9.png)

也可严格计算：令 $\dfrac{\partial v_{\text{eff}}(\delta)}{\partial\delta}=0$（极值条件），得 gap equation（$T\neq0$）：

$$
\int_0^\infty dx\Big[\frac{1}{\sqrt{x^2+1}}-\frac{1}{\sqrt{x^2+\delta^2}}\Big(1-\frac{2}{e^{\sqrt{x^2+\delta^2}/t}+1}\Big)\Big]=0 .
$$

> **【BCS 临界温度】**
>
> $\delta=0$ 代入得 critical temperature
> 
> $$\frac{T_c}{\Delta_0}=\frac{e^{\gamma_E}}{\pi}\simeq0.57 .$$
>

可通过测 $T_c$ 得 $\Delta_0$。

## Nambu–Jona-Lasinio Model of QCD

$$
\mathcal L_{\text{NJL}}=\bar\psi\big(i\gamma^\mu\partial_\mu-\hat m_q\big)\psi+G\big[(\bar\psi\psi)^2+(\bar\psi i\gamma_5\vec\tau\psi)^2\big],
$$

$$
\psi=\begin{pmatrix}u\\ d\end{pmatrix}\;(\text{{flavor}}),\qquad u=\begin{pmatrix}u_r\\ u_g\\ u_b\end{pmatrix},\;\;d=\begin{pmatrix}d_r\\ d_g\\ d_b\end{pmatrix}\;(\text{{color}}),
$$

$\hat m_q=\operatorname{diag}(m_u,m_d)$，可令 $m_u\simeq m_d=m_0$。

Lagrangian 有 $SU(3)_c$ symmetry in the color space。对于 $m_0=0$ 的理想状态（chiral limit），有 flavor group 下的对称性

$$
SU(2)_L\times SU(2)_R=SU(2)_V\times SU(2)_A:
$$

$$
\text{vector (isospin)}:\;\psi\to\exp\Big(i\vec\alpha\cdot\frac{\vec\tau}{2}\Big)\psi,\qquad
\text{axial (chiral)}:\;\psi\to\exp\Big(i\vec\alpha'\cdot\frac{\vec\tau}{2}\gamma_5\Big)\psi .
$$

Free part of Lagrangian 还有 $U(1)$ symmetries：

$$
\text{vector (baryon number)}:\;\psi\to\exp(i\theta)\psi,\qquad\text{axial (axial baryon number)}:\;\psi\to\exp(i\theta'\gamma_5)\psi .
$$

但 interaction breaks the axial baryon number $U(1)$。

$SU(2)_V$ 在实验中有 isospin partners 可观测；$SU(2)_A$ 相关的 “chiral partner” 却未观测到

$$
\Rightarrow\quad SU(2)_L\times SU(2)_R\xrightarrow{\text{SSB}}SU(2)_V,
$$

**从而应有 3 种 Goldstone boson**。 实验未发现，但 quarks 仅 slightly massive，若将 quark mass 视为微扰，则可认为 flavor chiral symmetry in QCD 发生了 SSB。

SSB 在 composite field 中发生，此处为 $\bar\psi\psi$。

Interaction：$\mathcal L_I=G\big[(\bar\psi\psi)^2+(\bar\psi i\gamma_5\vec\tau\psi)^2\big]$。 $G>0\Rightarrow$ quark 与 antiquark 的吸引 $\Rightarrow$ 类比 BCS，我们期望发生 $\langle\bar\psi\psi\rangle\neq0$ 的 SSB $\Rightarrow$ 类比 BCS，作 Hubbard–Stratonovich transformation， 引入 scalar field $\sigma$，$\vec\pi=(\pi_1,\pi_2,\pi_3)$：

$$
Z=\int\!\mathcal D\bar\psi\mathcal D\psi\mathcal D\sigma\mathcal D\vec\pi\,\exp\Big\{\frac1\hbar S[\bar\psi,\psi,\sigma,\vec\pi]\Big\},\qquad
S=-\int_X\frac{\sigma^2+\vec\pi^2}{4G}+\int_X\bar\psi G^{-1}\psi,
$$

$$
G^{-1}=-\gamma^0\partial_\tau+i\vec\gamma\cdot\vec\nabla-m_0-\big[\sigma(X)+i\gamma_5\vec\tau\cdot\vec\pi(X)\big].
$$

积掉费米场：

$$
Z=\int\!\mathcal D\sigma\mathcal D\vec\pi\,\exp\Big\{\frac1\hbar S_{\text{eff}}[\sigma,\vec\pi]\Big\},\qquad
S_{\text{eff}}[\sigma,\vec\pi]=-\int_X\frac{\sigma^2+\vec\pi^2}{4G}+\hbar\operatorname{Tr}\ln[G^{-1}] .
$$

<strong>此时 $\sigma\sim\bar\psi\psi$。</strong>我们希望 $\sigma$ 获得非零期望值 $\Rightarrow\langle\bar\psi\psi\rangle\neq0$。 这时仍类似 BCS，我们将 $\sigma$ 分为 zero mode $\varphi$ 与 quantum fluctuation $\tilde\sigma,\tilde{\vec\pi}$：

$$
\sigma(X)=\varphi+\sqrt\hbar\,\tilde\sigma(X),\qquad\vec\pi=0+\sqrt\hbar\,\tilde{\vec\pi}(X).
$$

将 quantum fluctuation 积掉，得 effective action

$$
\exp\Big\{\frac1\hbar\Gamma[\varphi]\Big\}=\int\!\mathcal D\tilde\sigma\mathcal D\tilde{\vec\pi}\,\exp\Big\{\frac1\hbar S_{\text{eff}}[\sigma,\vec\pi]\Big\}.
$$

利用等式

$$
\operatorname{Tr}\ln G^{-1}=\operatorname{Tr}\ln\mathcal G_0^{-1}+\operatorname{Tr}\ln\big(1-\sqrt\hbar\,\mathcal G_0\Sigma\big),\qquad
\begin{cases}\mathcal G_0^{-1}=-\gamma^0\partial_\tau+i\vec\gamma\cdot\vec\nabla-(m_0+\varphi),\\ \Sigma=\tilde\sigma(X)+i\gamma_5\vec\tau\cdot\tilde{\vec\pi}(X),\end{cases}
$$

按 $\hbar$ 阶数展开：

$$
\operatorname{Tr}\ln\big(1-\sqrt\hbar\,\mathcal G_0\Sigma\big)=-\sum_{n=1}^\infty\frac{\hbar^{n/2}}{n}\operatorname{Tr}(\mathcal G_0\Sigma)^n .
$$

One-loop approximation to order $O(\hbar)$，$\mathcal V_{\text{eff}}(\varphi)$ 包含三项：

\(i\) classical part $O(\hbar^0)$：

$$
\mathcal V^{(0)}_{\text{eff}}(\varphi)=-\frac TV\Big[-\int_X\frac{\varphi^2}{4G}\Big]=\frac{\varphi^2}{4G}.
$$

$G>0$，则 classical level 的最小值在 $\varphi=0$ 处，故此 level 不发生 SSB。

\(ii\) mean-field part $O(\hbar^1)$：

$$
\mathcal V^{(1)}_{\text{eff,MF}}(\varphi)=-\frac TV\hbar\operatorname{Tr}\ln\mathcal G_0^{-1}.
$$

在动量空间中

$$
\det[-\beta\mathcal G_0^{-1}(K)]=\prod_{n,k}\Big(\frac{k_n^2+\vec k^2+M^2}{T^2}\Big)^{2N_cN_f},
$$

$$
\begin{aligned}
\mathcal V^{(1)}_{\text{eff,MF}}(\varphi)&=-2\hbar N_cN_f\frac TV\sum_{n,k}\ln\Big(\frac{k_n^2+\vec k^2+M^2}{T^2}\Big)\\
&\overset{\substack{\hbar=1\\ \text{Matsubara sum}}}{=}-2N_cN_f\int\!\frac{d^3k}{(2\pi)^3}\Big[E_k+2T\ln\big(1+e^{-E_k/T}\big)\Big],
\end{aligned}
$$

$$
E_k=\sqrt{k^2+M^2},\qquad M=m_0+\varphi .
$$

\(iii\) quantum fluctuation at tree level（Gaussian fluctuation）：

$$
\mathcal V^{(1)}_{\text{eff,GF}}(\varphi)=\frac TV\frac\hbar2\operatorname{Tr}\ln[D_\sigma^{-1}]+\frac TV\frac{3\hbar}{2}\operatorname{Tr}\ln[D_\pi^{-1}],
$$

$D_\sigma$ 与 $D_\pi$ 来自 $S$ 的具体形式，不能化简。但在平均场近似下通常忽略此项。从而

$$
\mathcal V^{\text{MF}}_{\text{eff}}(\varphi)=\mathcal V^{(0)}_{\text{eff}}(\varphi)+\mathcal V^{(1)}_{\text{eff,MF}}(\varphi)
=\frac{\varphi^2}{4G}-2N_cN_f\int\!\frac{d^3k}{(2\pi)^3}\Big[E_k+2T\ln\big(1+e^{-E_k/T}\big)\Big].
$$

若 $m_0=0$，从而 $M=m_0+\varphi=\varphi$ 完全由 SSB 生成。此处的 $\int\frac{d^3k}{(2\pi)^3}E_k$ 仍有 UV divergence，但与 $\varphi^4$ theory 不同，此处 not renormalizable，需引入 cut-off 并作为模型参数。

Cut-off in 4D：

$$
\int\!\frac{d^3k}{(2\pi)^3}E_k=\int\!\frac{d^4K_E}{(2\pi)^4}\ln\big(K_E^2+M^2\big)\equiv I_{4D}(M),
$$

$$
I_{4D}(M)=\frac{1}{8\pi^2}\int_0^\Lambda d|K_E|\,|K_E|^3\ln\big(|K_E|^2+M^2\big).
$$

令 $m=M/\Lambda$：

$$
I_{4D}(M)=\frac{\Lambda^4}{32\pi^2}\Big[m^2-m^4\ln\Big(1+\frac{1}{m^2}\Big)+\ln(1+m^2)\Big],
$$

> **【NJL 有效势（$T=0$，4D cut-off）】**
> 
> $$\frac{\mathcal V_0(\varphi)}{\mathcal V_\Lambda}\equiv v_0(m)=\Big(\frac2g-1\Big)m^2-\ln(1+m^2)-m^4\ln\frac{m^2}{1+m^2},$$
> 
> $$\mathcal V_\Lambda\equiv\frac{N_cN_f\Lambda^4}{16\pi^2},\quad g\equiv\frac{N_cN_f}{2\pi^2}G\Lambda^2\;(\text{interaction strength}).$$
>

Chiral limit：$M=\varphi$，$m=\varphi/\Lambda$。

分析 $v_0(m)$ 的 symmetry breaking：此时仅当 $g$ 达到一临界 $g_c$ 时才发生 SSB（而 BCS 中任意小 $g$ 均发生 SSB）。图中可见 $g_c\simeq1$：

![图 10](/posts/finite-temperature-qft-note-10/fig_10.png)

也可以解析确定 $g_c$：

$$
v_0(m)=2\Big(\frac1g-1\Big)m^2+\frac12m^4-m^4\ln m^2+O(m^6),
$$

$$
\frac{dv_0}{dm}=0\;\;\&\;\;m=0\;\Rightarrow\;g_c=1\quad\text{或}\quad G_c=\frac{2\pi^2}{N_cN_f\Lambda^2}.
$$

此时未涉及 Fermi surface，而 BCS 有 Fermi surface，这是与 BCS $g_c=0$ 区别的来源。

以上为 $T$-indep part 的结果，即 0 温结果。再考虑有限温的 symmetry restoration（2 阶相变）：

$$
\frac{\mathcal V_{\text{eff}}(\varphi)}{\mathcal V_\Lambda}\equiv v(m)=v_0(m)+v_T(m),
$$

$$
\begin{aligned}
v_T(m)&=-32t\int_0^\infty dx\,x^2\ln\big(1+e^{-\sqrt{x^2+m^2}/t}\big),\qquad t\equiv T/\Lambda\\
&\overset{\text{在 }m\to0\text{ 附近展开}}{=}v_T(0)+\Big(32\int_0^\infty dy\,\frac{y}{e^y+1}\Big)t^2m^2+O(m^4)
\overset{\text{near }T_c}{=}v_T(0)+\frac{8\pi^2}{3}t^2m^2+O(m^4),
\end{aligned}
$$

$$
\Rightarrow\quad v(m)=2\Big(\frac1g-1+\frac{4\pi^2}{3}t^2\Big)m^2+O(m^4,\,m^4\ln m^2),
$$

> **【NJL 手征相变温度】**
>
> $$t_c=\frac{T_c}{\Lambda}=\sqrt{\frac{3}{4\pi^2}\Big(1-\frac1g\Big)}$$
>

相图：

![图 11](/posts/finite-temperature-qft-note-10/fig_11.png)

## 6.5　泛函重整化群（Functional Renormalization Group, FRG）

non-perturbative，不依赖 small coupling const。

FRG $\to$ 从 UV 开始逐渐对 momentum scale 作积分；FRG flow equation $\to$ 解出 effective action。 方程仅有 one-loop 结构，而 FRG flow 将所有阶的所有 diagram 全部叠加。

Effective average 1PI action $\Gamma_k[\varphi]$ depends on a momentum scale $k$。FRG flow equation 为 momentum scale $k$ 为变量的 $\Gamma_k[\varphi]$ 的微分方程，其解满足：

1.  $k\to\Lambda$，$\Lambda$ 为 UV momentum 中的一个 scale：$\Gamma_k[\varphi]$ 收敛至 classic microscopic action，

$$
\lim_{k\to\Lambda}\Gamma_k[\varphi]\equiv\Gamma_\Lambda[\varphi]=S[\varphi];
$$

2.  $k\to0$，IR 极限：$\Gamma_k[\varphi]$ 收敛至 full 1PI effective action，包含所有 thermal & quantum fluctuations，

$$
\lim_{k\to0}\Gamma_k[\varphi]=\Gamma[\varphi].
$$

### FRG flow equation

Modified generating functional：

$$
Z_k[J]=\int\!\mathcal D\phi\,\exp\Big\{S[\phi]+\Delta S_k[\phi]+\int_XJ(X)\phi(X)\Big\}=\exp\Big\{\Delta S_k\Big[\frac{\delta}{\delta J}\Big]\Big\}\underbrace{Z[J]}_{\text{usual generating functional}}.
$$

Smooth IR regulator term：

$$
\Delta S_k[\phi]\equiv-\frac12\int_{X,Y}\phi(X)R_k(X,Y)\phi(Y)=-\frac12\sum_Q\phi_{-Q}\frac{R_k(q)}{T^2}\phi_Q .
$$

要求：$q\gg k$ 时 $R_k(q)\to0$，**相当于 $q\gg k$ 的 momentum mode 已贡献到 FRG flow 中**；$q\ll k$ 时 $R_k(q)\sim k^2$，**相当于给尚未考虑入 FRG flow 的 $q\ll k$ mode 一个 artificial mass**。 e.g.：

![图 12](/posts/finite-temperature-qft-note-10/fig_12.png)

引入 $\Delta S_k$ 项后，as usual，引入 generating functional for connected $n$-point function：

$$
W_k[J]\equiv\ln Z_k[J],
$$

$$
\text{one-point function}:\quad\frac{\delta W_k[J]}{\delta J(X)}=\langle\phi\rangle_{J,k}\equiv\varphi(X),
$$

**反之，若已知 $\varphi(X)$ 场，则可反推 $J(X)$ 场，此时 $J=J[\varphi]$。**

$$
\text{two-point function}:\quad G_k^{(2)}(X,Y)=\frac{\delta^2W_k[J]}{\delta J(X)\delta J(Y)}=\frac{\delta\varphi(X)}{\delta J(Y)}=\langle\phi(X)\phi(Y)\rangle_{J,k}-\varphi(X)\varphi(Y).
$$

定义 $t\equiv\ln(k/\Lambda)$（**反映参数选取**）：

$$
k\frac{\partial}{\partial k}=\frac{\partial}{\partial\ln(k/\Lambda)}\equiv\frac{\partial}{\partial t}.
$$

从而

$$
\begin{aligned}
\frac{\partial W_k[J]}{\partial t}&=\frac{1}{Z_k[J]}\int\!\mathcal D\phi\,\frac{\partial\Delta S_k[\phi]}{\partial t}\,e^{S[\phi]+\Delta S_k[\phi]+\int_XJ\phi}\\
&=\frac{1}{Z_k[J]}\int\!\mathcal D\phi\,\Big[-\frac12\int_{X,Y}\phi(X)\frac{\partial}{\partial t}R_k(X,Y)\phi(Y)\Big]\times e^{S[\phi]+\Delta S_k[\phi]+\int_XJ\phi}\\
&=-\frac12\int_{X,Y}\Big[\partial_tR_k(X,Y)\underbrace{\frac{1}{Z_k[J]}\int\!\mathcal D\phi\,\phi(X)\phi(Y)\,e^{S[\phi]+\Delta S_k[\phi]+\int_XJ\phi}}_{\text{{利用 two-point function 的定义}：}\langle\phi(X)\phi(Y)\rangle_{J,k}}\Big]\\
&=-\frac12\int_{X,Y}\partial_tR_k(X,Y)\,\langle\phi(X)\phi(Y)\rangle_{J,k}
=-\frac12\int_{X,Y}\partial_tR_k(X,Y)\big[G_k^{(2)}(Y,X)+\varphi(X)\varphi(Y)\big]\\
&=-\frac12\operatorname{Tr}_X\big[(\partial_tR_k)G_k^{(2)}\big]+\partial_t\big(\Delta S_k[\varphi]\big).
\end{aligned}
$$

（$\varphi$ 与 model parameter $k$ 无关，作为泛函的宗量。）

定义 **1PI 有效平均作用量**（1PI effective (average) action）：

$$
\Gamma_k[\varphi]\equiv W_k[J]-\Delta S_k[\varphi]-\int_XJ(X)\varphi(X).
$$

对 $\varphi(X)$ 作 functional derivative：

$$
\frac{\delta\Gamma_k[\varphi]}{\delta\varphi(X)}=\int_Y\frac{\delta W_k[J]}{\delta J(Y)}\frac{\delta J(Y)}{\delta\varphi(X)}+\int_YR_k(X,Y)\varphi(Y)-\int_Y\frac{\delta J(Y)}{\delta\varphi(X)}\varphi(Y)-J(X)
$$

$$
=\int_YR_k(X,Y)\varphi(Y)-J(X),
$$

（利用 $\langle\phi\rangle_{J,k}=\varphi$，第一、三项相消。）进一步作 $\dfrac{\delta}{\delta\varphi(Y)}$：

$$
\frac{\delta J(X)}{\delta\varphi(Y)}=R_k(X,Y)-\Gamma_k^{(2)}(X,Y),\qquad\text{2-point vertex function}\quad\Gamma_k^{(2)}(X,Y)\equiv\frac{\delta^2\Gamma_k[\varphi]}{\delta\varphi(X)\delta\varphi(Y)} .
$$

$\Downarrow$

$$
\delta^{(4)}(X-Y)=\int_Z\frac{\delta J(X)}{\delta\varphi(Z)}\frac{\delta\varphi(Z)}{\delta J(Y)}=\int_Z\big[R_k(X,Z)-\Gamma_k^{(2)}(X,Z)\big]G_k^{(2)}(Z,Y)\qquad(\text{互为逆}),
$$

从而

$$
G_k^{(2)}=\big[R_k-\Gamma_k^{(2)}\big]^{-1} .
$$

对于 fixed $\varphi$ & thus fixed $J[\varphi]$，the average 1PI effective action 满足 the flow equation：

$$
\frac{\partial\Gamma_k[\varphi]}{\partial t}=\frac{\partial W_k[J]}{\partial t}-\frac{\partial\Delta S_k[\varphi]}{\partial t}
=-\frac12\operatorname{Tr}_X\big[(\partial_tR_k)G_k^{(2)}\big]
=-\frac12\operatorname{Tr}_X\Big[(\partial_tR_k)\big[R_k-\Gamma_k^{(2)}\big]^{-1}\Big].
$$

> **【Wetterich equation（exact）】**
> 
> $$\partial_t\Gamma_k[\varphi]=-\frac12\operatorname{Tr}\Big[(\partial_tR_k)\big[R_k-\Gamma_k^{(2)}\big]^{-1}\Big] \qquad\Longleftrightarrow\qquad \frac12\;\text{（单圈图：}\times\ \partial_tR_k\text{ 插入，阴影顶点 }G_k^{(2)}\text{）}$$
>

若用 $D_t^{-1}$ 作为 $\Gamma_k^{(2)}$ 的近似（即 $R_k-\Gamma_k^{(2)}\approx D_t^{-1}+R_k$）：

$$
\partial_t\Gamma_k[\varphi]=-\frac12\operatorname{Tr}\Big[(\partial_tR_k)\big[D_t^{-1}+R_k\big]^{-1}\Big]=-\frac12\partial_t\operatorname{Tr}\ln\big(D_t^{-1}+R_k\big).
$$

作 $t=-\infty\to t=0$ 的积分：

$$
\int_{-\infty}^{0}\partial_t\Gamma_k[\varphi]\,dt=S[\varphi]-\Gamma[\varphi]
=-\frac12\operatorname{Tr}\ln\big(D_t^{-1}+R_\infty\big)+\frac12\operatorname{Tr}\ln\big(D_t^{-1}+R_0\big)
=\frac12\operatorname{Tr}\ln D_t^{-1}+\text{const}.
$$

忽略（infinite）const 后，有

$$
\Gamma[\varphi]\simeq S[\varphi]-\frac12\operatorname{Tr}\ln D_t^{-1},
$$

此时结果为 one-loop approximation。

## 参考文献

1.  何联毅（Lianyi He）. Finite Temperature Field Theory（课程录像）. 清华大学; bilibili BV12b4y1t7Sg.
