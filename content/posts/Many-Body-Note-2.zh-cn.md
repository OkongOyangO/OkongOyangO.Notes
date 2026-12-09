---
title: "😳量子多体note(2)｜格林函数求解多体系统"
date: 2022-03-10T22:36:51+08:00
draft: false
math: true
tags: ["Many-Body Physics", "Green's Function", "Condensed Matter", "Handwritten Notes"]
categories: ["Physics Notes"]
---

接着上一节的内容，我们用格林函数解决一些实际例子。

<!--more-->

[量子多体note(1)｜线性响应与格林函数]({{< relref "/posts/Many-Body-Note-1.md" >}})

合适选取的格林函数，包含了系统的所有平衡态以及激发态的信息。本次笔记介绍几种non-interacting 或 few-body的系统，并严格求解格林函数来计算系统的各种性质。

具体而言，通过格林函数的EOM(Equation of Motion)，再用Spectral Theorem来确定各种期望值，最终以确定系统的格林函数，并可以用其解析性质分析其激发态性质。

下面上笔记～

**手写原稿 PDF：**[manybody_02_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/manybody_02/manybody_02_handwritten.pdf)

**LaTeX 排版 PDF：**[manybody_02_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/manybody_02/manybody_02_latex.pdf)

> 原文发表于知乎：<https://zhuanlan.zhihu.com/p/479000294>

---

## 1　常数 $D$ 来自 Spectral Density 的对角项

将 $S^{(\varepsilon)}_{AB}(E)$ 分解为对角 & 非对角 part：

$$
S^{(\varepsilon)}_{AB}(E)=\underbrace{\widehat S^{(\varepsilon)}_{AB}(E)}_{\text{非对角}}
+\underbrace{\hbar(1-\varepsilon)D\,\delta(E)}_{\text{对角}},
$$

$\delta(E)$ 来自 $\delta\big(E-(E_n-E_m)\big)$ 中 $E_n=E_m$ 的项。

$$
\widehat S^{(\varepsilon)}_{AB}(E)=\frac{\hbar}{\Xi}\sum_{n,m}^{E_n\neq E_m}\langle E_n|B|E_m\rangle\langle E_m|A|E_n\rangle\,e^{-\beta E_n}
\big(e^{\beta E}-\varepsilon\big)\,\delta\big[E-(E_n-E_m)\big],
$$

**发现 $\varepsilon=+1$ 时，$E=0$ 对应 $e^{\beta E}-\varepsilon=0$**，此时 ($E_n\neq E_m$) 条件已变得多余！ 故 $S^{(+)}_{AB}(E)$ 无 $\delta(E)$ 成分。

$$
D=\frac1\Xi\sum_{n,m}^{E_n=E_m}\langle E_n|B|E_m\rangle\langle E_m|A|E_n\rangle\,e^{-\beta E_n}.
$$

Correlation function 有 $E_n=E_m$ 与 $E_n\neq E_m$ 2 部分：

$$
\langle B(t')A(t)\rangle=\frac1\Xi\sum_{n,m}\langle E_n|B|E_m\rangle\langle E_m|A|E_n\rangle\,e^{-\beta E_n}\,e^{-\frac i\hbar(E_n-E_m)(t-t')}.
$$

故 ($\varepsilon=+1$) 的 commutator spectral density 无法完全复原 $\langle B(t')A(t)\rangle$，因为 $D$ 并不反映在 $S^{(+)}_{AB}$ 中。

$$
\begin{aligned}
\langle B(t')A(t)\rangle&=D+\frac1\hbar\int_{-\infty}^{+\infty}\!dE\,\frac{\widehat S^{(\varepsilon)}_{AB}(E)}{e^{\beta E}-\varepsilon}\exp\Big(-\frac i\hbar E(t-t')\Big),\\
\langle A(t)B(t')\rangle&=D+\frac1\hbar\int_{-\infty}^{+\infty}\!dE\,\frac{\widehat S^{(\varepsilon)}_{AB}(E)\,e^{\beta E}}{e^{\beta E}-\varepsilon}\exp\Big(-\frac i\hbar E(t-t')\Big).
\end{aligned}
$$

**GF.**

$$
G^{(\varepsilon)}_{AB}(E)=\int_{-\infty}^{+\infty}\!dE'\,\frac{S^{(\varepsilon)}_{AB}(E')}{E-E'},
$$

$$
\begin{aligned}
G^{(-)}_{AB}(E)&=\frac\hbar\Xi\sum_{n,m}\langle E_n|B|E_m\rangle\langle E_m|A|E_n\rangle\,e^{-\beta E_n}\,\frac{e^{\beta(E_n-E_m)}+1}{E-(E_n-E_m)},\\
G^{(+)}_{AB}(E)&=\frac\hbar\Xi\sum_{n,m}^{E_n\neq E_m}\langle E_n|B|E_m\rangle\langle E_m|A|E_n\rangle\,e^{-\beta E_n}\,\frac{e^{\beta(E_n-E_m)}-1}{E-(E_n-E_m)}.
\end{aligned}
$$

$G^{(+)}$ 中的 $E_n\neq E_m$ 来自分子 $e^{\beta(E_n-E_m)}-1$：$E_n=E_m$ 时它为 0。

由此可以导出

> **【$E\to0$ 极限】**
> 
> $$\lim_{E\to0}E\,G^{(\varepsilon)}_{AB}(E)=(1-\varepsilon)\hbar D$$
>
> 这给出了一个可用于计算 $D$ 的方法。
>

一些性质：

- $G^{(+)}_{AB}(E)$ 在原点不发散；

- $G^{(-)}_{AB}(E)$ 在 $E=0$ 处有 1 阶 pole，留数为 $2\hbar D$（$D\neq0$）。

## 2　$G_{AB}$ & $S_{AB}$ 的 Exact Expressions

## 2.1　$G_{AB}$ 的高能行为？

有以下关系：

$$
\begin{aligned}
\langle\!\langle A(t);B(t')\rangle\!\rangle^{\mathrm{ret}}&=-i\theta(t-t')\langle [A(t),B(t')]_{-\varepsilon}\rangle\\
&=+i\varepsilon\,\theta(t-t')\langle [B(t'),A(t)]_{-\varepsilon}\rangle\\
&=\varepsilon\,\langle\!\langle B(t');A(t)\rangle\!\rangle^{\mathrm{adv}}.
\end{aligned}
$$

对 double-time GF 作 FT，得在 spectral repre. 中

$$
G^{\mathrm{ret}}_{AB}(E)=\varepsilon\,G^{\mathrm{adv}}_{BA}(-E).
$$

**由于 $G^{\mathrm{ret}/\mathrm{adv}}_{AB}(E)$ 仅在半个 $E$-complex plane 有定义，则此式仅在 $E\in\mathbb R$ 时有效。**

而我们已知可将 2 个 GF 解析延拓成 $G_{AB}$，则有

$$
G_{AB}(E)=\varepsilon\,G_{BA}(-E),
$$

**对 $E$-complex plane 任一点成立。**

![图 1](/posts/many-body-note-2/fig_1.png)

还有以下关系：

$$
\big(G^{\mathrm{ret},\mathrm{adv}}_{AB}(t,t')\big)^*=\varepsilon\,G^{\mathrm{ret},\mathrm{adv}}_{A^\dagger B^\dagger}(t,t'),
$$

当 $\hat A,\hat B$ 厄米时，有 $A=A^\dagger$，$B=B^\dagger$。

利用 GF 的 EOM 的 spectral repre.：

$$
E\langle\!\langle A;B\rangle\!\rangle^\alpha_E=\hbar\langle [A,B]_{-\varepsilon}\rangle+\langle\!\langle [A,\mathcal H]_-;B\rangle\!\rangle^\alpha_E
\ \Longrightarrow\
E\langle\!\langle A;B\rangle\!\rangle^\alpha_E-\hbar\langle [A,B]_{-\varepsilon}\rangle=\langle\!\langle [A,\mathcal H]_-;B\rangle\!\rangle^\alpha_E .
$$

积分：

$$
\int_{-\infty}^{+\infty}\!dE\,\Big\{E\langle\!\langle A;B\rangle\!\rangle^{\mathrm{ret}}_E-\hbar\langle [A,B]_{-\varepsilon}\rangle\Big\}
=\int_{-\infty}^{+\infty}\!dE\,\langle\!\langle [A,\mathcal H]_-;B\rangle\!\rangle^{\mathrm{ret}}_E \quad\text{（展开）}.
$$

$$
\begin{aligned}
\text{RHS}&=\int_{-\infty}^{+\infty}\!dE\,(-i)\int_0^\infty\!dt\,\langle [[A,\mathcal H]_-(t),B(0)]_{-\varepsilon}\rangle\,e^{\frac i\hbar Et}\\
&=\hbar\int_0^\infty\!dt\,\langle [\dot A(t),B(0)]_{-\varepsilon}\rangle\int_{-\infty}^{+\infty}\!dE\,e^{\frac i\hbar Et}\\
&=2\pi\hbar^2\int_0^\infty\!dt\,\langle [\dot A(t),B(0)]_{-\varepsilon}\rangle\,\delta(t).
\end{aligned}
$$

由 $\int_0^\infty dx\,f(x)\delta(x)=\tfrac12f(0)$ 得

$$
\int_{-\infty}^{+\infty}\!dE\,\Big\{E\,G^{\mathrm{ret}}_{AB}(E)-\hbar\langle [A,B]_{-\varepsilon}\rangle\Big\}=\pi\hbar^2\langle [\dot A(0),B(0)]_{-\varepsilon}\rangle.
$$

类似有

$$
\begin{aligned}
\int_{-\infty}^{+\infty}\!dE\,\Big\{E\,G^{\mathrm{adv}}_{AB}(E)-\hbar\langle [A,B]_{-\varepsilon}\rangle\Big\}&=-\pi\hbar^2\langle [\dot A(0),B(0)]_{-\varepsilon}\rangle,\qquad(3.174)\\
\int_{-\infty}^{+\infty}\!dE\,\Big\{E\,G^{c}_{AB}(E)-\hbar\langle [A,B]_{-\varepsilon}\rangle\Big\}&=\pi\hbar^2\big\{\langle \dot A(0)B(0)\rangle+\varepsilon\langle B(0)\dot A(0)\rangle\big\}.\qquad(3.175)
\end{aligned}
$$

<strong>重要性：</strong>RHS 为可观测量乘积的 expectation value，有限，从而 LHS 必须收敛！

$$
\lim_{E\to\infty}G^\alpha_{AB}(E)\approx\frac\hbar E\langle [A,B]_{-\varepsilon}\rangle,
$$

即高能情形下的 GF 按照 $\sim\frac1E$ 的形式收敛。

> **【Summary】**
>
> 高能（$E\to\infty$）时，$G^\alpha_{AB}(E)\sim\dfrac1E$。

具体可见于 magnetic susceptibility $\chi_{ij}^{\alpha\beta}(E)$、conductivity $\sigma^{\alpha\beta}(E)$、dielectric function $\epsilon(\vec q,E)$ 的形式。

## 2.2　What about $S_{AB}$？——给一些有用的 sum rule

由 $S_{AB}$ 的定义式

$$
S_{AB}(t,t')=\frac1{2\pi}\langle [A(t),B(t')]_{-\varepsilon}\rangle,
$$

$$
\begin{aligned}
(i\hbar\partial_t)^n\big(2\pi S_{AB}(t,t')\big)&=(i\hbar\partial_t)^n\langle [A(t),B(t')]_{-\varepsilon}\rangle\\
&=\Big(i\hbar\frac{\partial}{\partial t}\Big)^n\frac1\hbar\int_{-\infty}^{+\infty}\!dE\,S_{AB}(E)\,e^{-\frac i\hbar E(t-t')}\\
&=\frac1\hbar\int_{-\infty}^{+\infty}\!dE\,S_{AB}(E)\,E^n\,e^{-\frac i\hbar E(t-t')}.
\end{aligned}
$$

用 FT 形式，使求导化为代数操作。令 $t=t'$ 得 **谱矩**（spectral moment）

> **【Spectral moment】**
> 
> $$M^{(n)}_{AB}=\frac1\hbar\int_{-\infty}^{+\infty}\!dE\,S_{AB}(E)\,E^n .$$
>
> 利用 Heisenberg 方程，
> 
> $$M^{(n)}_{AB}=\Big\langle\Big[\underbrace{[\cdots[A,\mathcal H]_-,\mathcal H]_-\cdots,\mathcal H]_-}_{n-p},\ \underbrace{[\mathcal H,\cdots[\mathcal H,B]_-\cdots]_-}_{p}\Big]_{-\varepsilon}\Big\rangle .$$
>

**此式与 $S_{AB}(E)$ 无关，从而可求 $S_{AB}(E)$。**

## 2.3　GF 的 Exact Calculation

利用 $G_{AB}(E)\xrightarrow{E\to\infty}\frac1E$ 与 spectral moment $M^{(n)}_{AB}$。

可以用 High-energy expansion 得到 GF 的具体表达式（因为 $G_{AB}(E)\to\frac1E$，**说明 $E\to\infty$ 时更合理**）：

$$
\begin{aligned}
G_{AB}(E)&=\int_{-\infty}^{+\infty}\!dE'\,\frac{S_{AB}(E')}{E-E'}=\frac1E\int_{-\infty}^{+\infty}\!dE'\,\frac{S_{AB}(E')}{1-E'/E}\quad\text{（展开）}\\
&=\frac1E\sum_{n=0}^\infty\int_{-\infty}^{+\infty}\!dE'\,S_{AB}(E')\Big(\frac{E'}{E}\Big)^n\\
&=\hbar\sum_{n=0}^\infty\frac{M^{(n)}_{AB}}{E^{n+1}} \qquad\text{（$G_{AB}$ 与 $M_{AB}$ 的关系）}.
\end{aligned}
$$

$E\to\infty$ 的零阶近似为 $G_{AB}(E)\approx\frac\hbar E M^{(0)}_{AB}=\frac\hbar E\langle [A,B]_{-\varepsilon}\rangle$，即

$$
\lim_{E\to\infty}G^\alpha_{AB}(E)\approx\frac\hbar E\langle [A,B]_{-\varepsilon}\rangle,
$$

**与之前推出的极限相符。**

## 3　Kramers–Kronig Relations

![图 2](/posts/many-body-note-2/fig_2.png)

**这说明 GF 的 real & imaginary part 有一定联系！**

考虑

$$
I_c(E)=\oint d\bar E\,\frac{G^{\mathrm{ret}}_{AB}(\bar E)}{E-\bar E-i0^+}.
$$

被积函数在 $\bar E=E-i0^+$ 有极点（下半平面）。 **由于 $G^{\mathrm{ret}}_{AB}(\bar E)$ 在 $\bar E$ 上半平面解析 $\Rightarrow I_c(E)=0$**（$E\in\mathbb R$）。

![图 3](/posts/many-body-note-2/fig_3.png)

令 contour $R\to\infty$，有

$$
\begin{aligned}
0&=\int_{-\infty}^{+\infty}\!d\bar E\,\frac{G^{\mathrm{ret}}_{AB}(\bar E)}{E-\bar E-i0^+}
=\mathcal P\int_{-\infty}^{+\infty}\!d\bar E\,\frac{G^{\mathrm{ret}}_{AB}(\bar E)}{E-\bar E}+i\pi\,G^{\mathrm{ret}}_{AB}(E).
\end{aligned}
$$

从而得

$$
G^{\mathrm{ret}}_{AB}(E)=\frac{i}{\pi}\,\mathcal P\int_{-\infty}^{+\infty}\!d\bar E\,\frac{G^{\mathrm{ret}}_{AB}(\bar E)}{E-\bar E},\qquad
\text{类似地有}\quad
G^{\mathrm{adv}}_{AB}(E)=-\frac{i}{\pi}\,\mathcal P\int_{-\infty}^{+\infty}\!d\bar E\,\frac{G^{\mathrm{adv}}_{AB}(\bar E)}{E-\bar E}.
$$

**这将实部 & 虚部相联系，2 边同时取 Im 或 Re 可得**

> **【Kramers–Kronig relations】**
> 
> $$\mathrm{Re}\,G^{\mathrm{ret}/\mathrm{adv}}_{AB}(E)=\mp\frac1\pi\,\mathcal P\int_{-\infty}^{+\infty}\!d\bar E\,\frac{\mathrm{Im}\,G^{\mathrm{ret}/\mathrm{adv}}_{AB}(\bar E)}{E-\bar E},$$
> 
> $$\mathrm{Im}\,G^{\mathrm{ret}/\mathrm{adv}}_{AB}(E)=\pm\frac1\pi\,\mathcal P\int_{-\infty}^{+\infty}\!d\bar E\,\frac{\mathrm{Re}\,G^{\mathrm{ret}/\mathrm{adv}}_{AB}(\bar E)}{E-\bar E}.$$
>

若认为 $S_{AB}(E)\in\mathbb R$，则

$$
\mathrm{Re}\,G^{\mathrm{ret}}_{AB}(E)=\mathrm{Re}\,G^{\mathrm{adv}}_{AB}(E)=\mathcal P\int_{-\infty}^{+\infty}\!d\bar E\,\frac{S_{AB}(\bar E)}{E-\bar E},\qquad
\mathrm{Im}\,G^{\mathrm{ret}}_{AB}(E)=-\mathrm{Im}\,G^{\mathrm{adv}}_{AB}(E)=-\pi S_{AB}(E).
$$

还有与 causal GF 的联系：

$$
\mathrm{Im}\,G^{c}_{AB}(E)=-\pi S_{AB}(E)\,\frac{e^{\beta E}+\varepsilon}{e^{\beta E}-\varepsilon},\qquad
\mathrm{Re}\,G^{c}_{AB}(E)=\mathrm{Re}\,G^{\mathrm{ret},\mathrm{adv}}_{AB}(E).
$$

**这给出了不同 GF 之间转换的方法，不同 GF 各有优势：** $G^{\mathrm{ret}/\mathrm{adv}}_{AB}\to$ EoM 方法；$G^{c}_{AB}\to$ diagram technique。

## 4　First Application

将抽象的 GF 理论用于一些 simple model，与传统方法比较。

## 4.1　Non-interacting Bloch electrons

Bloch electrons：

$$
\mathcal H_0=H_0-\mu\hat N,\qquad H_0=\sum_{\vec k\sigma}\varepsilon(\vec k)\,a^\dagger_{\vec k\sigma}a_{\vec k\sigma},\qquad
\hat N=\sum_{\vec k\sigma}a^\dagger_{\vec k\sigma}a_{\vec k\sigma}.
$$

重要的 GF（one-electron GF）：

$$
G^\alpha_{\vec k\sigma}(E)=\langle\!\langle a_{\vec k\sigma};a^\dagger_{\vec k\sigma}\rangle\!\rangle^\alpha_E,\qquad \alpha=\mathrm{ret}/\mathrm{adv}/c,\qquad {\varepsilon=-\ \text{费米子}}.
$$

**EOM of GF：**

$$
E\,G^\alpha_{\vec k\sigma}(E)=\hbar\langle [a_{\vec k\sigma},a^\dagger_{\vec k\sigma}]_+\rangle+\langle\!\langle [a_{\vec k\sigma},\mathcal H_0]_-;a^\dagger_{\vec k\sigma}\rangle\!\rangle^\alpha .
$$

利用费米子对易关系 $[a_{\vec k\sigma},a^\dagger_{\vec k'\sigma'}]_+=\delta_{\vec k\vec k'}\delta_{\sigma\sigma'}$，

$$
[a_{\vec k\sigma},\mathcal H_0]_-=\sum_{\vec k'\sigma'}\big(\varepsilon(\vec k')-\mu\big)[a_{\vec k\sigma},a^\dagger_{\vec k'\sigma'}a_{\vec k'\sigma'}]_-=\big(\varepsilon(\vec k)-\mu\big)a_{\vec k\sigma},
$$

故

$$
E\,G^\alpha_{\vec k\sigma}(E)=\hbar+\big(\varepsilon(\vec k)-\mu\big)G^\alpha_{\vec k\sigma}(E)\qquad\text{（移到一边）}.
$$

再考虑边条件，得

> **【自由 Bloch 电子的 GF】**
> 
> $$G^{\mathrm{ret},\mathrm{adv}}_{\vec k\sigma}(E)=\frac{\hbar}{E-(\varepsilon(\vec k)-\mu)\pm i0^+},\qquad G_{\vec k\sigma}(E)=\frac{\hbar}{E-(\varepsilon(\vec k)-\mu)}\ \ \text{(combined GF)},$$
> 
> $$S_{\vec k\sigma}(E)=\hbar\,\delta\big(E-(\varepsilon(\vec k)-\mu)\big)\quad\text{(one-}e^-\text{ spectral density)}.$$
>

**$\pm i0^+$：换成 $(t-t')$ 为自变量，则可看出与边条件相符。**

**可写出对应的 time-dependent GF，检查边条件：**

$$
\begin{aligned}
G^{\mathrm{ret}}_{\vec k\sigma}(t-t')&=\frac1{2\pi\hbar}\int_{-\infty}^{+\infty}\!dE\,e^{-\frac i\hbar E(t-t')}\,G^{\mathrm{ret}}_{\vec k\sigma}(E)
=\frac1{2\pi\hbar}\int_{-\infty}^{+\infty}\!dE\,e^{-\frac i\hbar E(t-t')}\,\frac{\hbar}{E-(\varepsilon(\vec k)-\mu)+i0^+}.
\end{aligned}
$$

换元 $\bar E=E-(\varepsilon(\vec k)-\mu)$：

$$
\begin{aligned}
G^{\mathrm{ret}}_{\vec k\sigma}(t-t')&=e^{-\frac i\hbar(\varepsilon(\vec k)-\mu)(t-t')}\cdot\frac1{2\pi}\int_{-\infty}^{+\infty}\!d\bar E\,\frac{e^{-\frac i\hbar\bar E(t-t')}}{\bar E+i0^+}
=-i\theta(t-t')\,e^{-\frac i\hbar(\varepsilon(\vec k)-\mu)(t-t')}.
\end{aligned}
$$

同理

$$
G^{\mathrm{adv}}_{\vec k\sigma}(t-t')=i\theta(t'-t)\,e^{-\frac i\hbar(\varepsilon(\vec k)-\mu)(t-t')}.
$$

可见 time-dependent 版本 GF 有随时间 $(t-t')$ 振荡的形式，且频率即对应的激发能（因为为实数，故无 damping）。 **对于 interacting system，可能有 damping factor $\Rightarrow$ finite lifetime QP。**

## 4.2　Causal GF

Causal GF 边条件为

$$
G^c_{AB}(t,t')=\begin{cases}-i\langle A(t-t')B(0)\rangle, & t>t',\\ -i\varepsilon\langle B(0)A(t-t')\rangle, & t< t'.\end{cases}
$$

此时 $A=a_{\vec k\sigma}$，$B=a^\dagger_{\vec k\sigma}$，边条件为

$$
G^c_{\vec k\sigma}(t-t'=0^+)=-i\big(1-\langle n_{\vec k\sigma}\rangle\big),\qquad G^c_{\vec k\sigma}(t-t'=-0^+)=i\langle n_{\vec k\sigma}\rangle.
$$

从而由 spectral repre. 的 EOM of GF 有

$$
E\,G^\alpha_{\vec k\sigma}(E)=\hbar+\big(\varepsilon(\vec k)-\mu\big)G^\alpha_{\vec k\sigma}(E)\ \Longrightarrow\ c_1+c_2=\hbar,
$$

**对应解可写为**

$$
G^c_{\vec k\sigma}(E)=\frac{c_1}{E-(\varepsilon(\vec k)-\mu)+i0^+}+\frac{c_2}{E-(\varepsilon(\vec k)-\mu)-i0^+},
$$

**FT：**

$$
G^c_{\vec k\sigma}(t-t')=\Big[-i\theta(t-t')\frac{c_1}{\hbar}+i\theta(t'-t)\frac{c_2}{\hbar}\Big]e^{-\frac i\hbar(\varepsilon(\vec k)-\mu)(t-t')}.
$$

由边条件得 $c_1=\hbar\big(1-\langle n_{\vec k\sigma}\rangle\big)$，$c_2=\hbar\langle n_{\vec k\sigma}\rangle$：

$$
G^c_{\vec k\sigma}(E)=\frac{\hbar\big(1-\langle n_{\vec k\sigma}\rangle\big)}{E-(\varepsilon(\vec k)-\mu)+i0^+}+\frac{\hbar\langle n_{\vec k\sigma}\rangle}{E-(\varepsilon(\vec k)-\mu)-i0^+}.
$$

**比 retarded / advanced 更复杂，且 $\langle n_{\vec k\sigma}\rangle$ 待定，故 EOM 方法用于 ret. adv GF 更加方便。**

Time-dependent spectral density：

$$
S_{\vec k\sigma}(t-t')=\frac1{2\pi}\exp\Big[-\frac i\hbar\big(\varepsilon(\vec k)-\mu\big)(t-t')\Big].
$$

$\langle n_{\vec k\sigma}\rangle=\langle a^\dagger_{\vec k\sigma}a_{\vec k\sigma}\rangle=\langle B(t')A(t)\rangle\big|_{t'=t}$，可由 **谱定理**（spectral theorem） 求出：

$$
\langle B(t')A(t)\rangle=\frac1\hbar\int_{-\infty}^{+\infty}\!dE\,\frac{S^{(\varepsilon)}_{AB}(E)}{e^{\beta E}-\varepsilon}\exp\Big(-\frac i\hbar E(t-t')\Big)+\frac12(1+\varepsilon)D,
$$

令 $t'=t$（$S^{(-)}_{AB}(E)=\hbar\,\delta\big(E-(\varepsilon(\vec k)-\mu)\big)$）：

$$
\langle n_{\vec k\sigma}\rangle=\frac1\hbar\int_{-\infty}^{+\infty}\!dE\,\frac{S^{(-)}_{AB}(E)}{e^{\beta E}+1}=\frac{1}{e^{\beta(\varepsilon(\vec k)-\mu)}+1},
$$

即费米分布。

总电子数

$$
N_e=\sum_{\vec k\sigma}\frac1\hbar\int_{-\infty}^{+\infty}\!dE\,S_{\vec k\sigma}(E)\frac{1}{e^{\beta E}+1}=\sum_{\vec k\sigma}\frac1\hbar\int_{-\infty}^{+\infty}\!dE\,f_-(E)\,S_{\vec k\sigma}(E-\mu).
$$

**Density of states：** $\rho_\sigma(E)=\dfrac1{N\hbar}\displaystyle\sum_{\vec k}S_{\vec k\sigma}(E-\mu)$。 对于 Bloch electrons：$\rho_\sigma(E)=\dfrac1N\displaystyle\sum_{\vec k}\delta\big(E-\varepsilon(\vec k)\big)$； 对自由电子气 $\varepsilon(\vec k)=\frac{\hbar^2k^2}{2m}$，$\rho_\sigma(E)\propto\sqrt E$。

对 Bloch electrons 我们直接用 $\vec k,\sigma$ 作 label，得到 $\vec k$-dependent GF $G^\alpha_{\vec k\sigma}(E)$。 也可以考虑 Wannier representation

$$
G^\alpha_{ij\sigma}(E)=\langle\!\langle a_{i\sigma};a^\dagger_{j\sigma}\rangle\!\rangle^\alpha_E ,
$$

对应的 EOM 比 $\vec k$-repre. 更复杂：

$$
E\,G^\alpha_{ij\sigma}(E)=\hbar\delta_{ij}+\sum_m\big(T_{im}-\mu\delta_{im}\big)G^\alpha_{mj\sigma}(E).
$$

也可用 FT 辅助求解：

$$
G^{\mathrm{ret}/\mathrm{adv}}_{ij\sigma}(E)=\frac1N\sum_{\vec k}\frac{\hbar\,e^{i\vec k\cdot(\vec R_i-\vec R_j)}}{E-(\varepsilon(\vec k)-\mu)\pm i0^+}.
$$

## 4.3　第 2 个例子：Spin wave

**$\Rightarrow$ non-interacting boson**：

$$
H_{\mathrm{SW}}=E_0+\sum_{\vec q}\hbar\omega(\vec q)\,a^\dagger_{\vec q}a_{\vec q}.
$$

对应重要的 GF 为 one-magnon GF：

$$
G^\alpha_{\vec q}(t,t')=\langle\!\langle a_{\vec q}(t);a^\dagger_{\vec q}(t')\rangle\!\rangle^\alpha,\qquad {\varepsilon=+\ \text{for boson}}.
$$

Magnon 粒子数不守恒 $\Rightarrow\mu=0$，$\mathcal H=H$。类似求 EOM 中的 $[a_{\vec q},H_{\mathrm{SW}}]_-=\hbar\omega(\vec q)a_{\vec q}$：

$$
\Rightarrow\ E\,G^\alpha_{\vec q}(E)=\hbar+\hbar\omega(\vec q)\,G^\alpha_{\vec q}(E)
\ \Rightarrow\ G^{\mathrm{ret}/\mathrm{adv}}_{\vec q}(E)=\frac{\hbar}{E-\hbar\omega(\vec q)\pm i0^+}.
$$

Spectral density：$S_{\vec q}(E)=\hbar\,\delta\big(E-\hbar\omega(\vec q)\big)$。 类似地 time-dependent GF 也有振荡形式： $G^{\mathrm{ret}}_{\vec q}(t-t')=-i\theta(t-t')\,e^{-i\omega(\vec q)(t-t')}$。

类似利用 spectral theorem，magnon occupation density

$$
m_{\vec q}=\langle a^\dagger_{\vec q}a_{\vec q}\rangle=\frac{1}{e^{\beta\hbar\omega(\vec q)}-1}+D_{\vec q}.
$$

**Boson case 还要定 $D_{\vec q}$ 常数**，要利用 $\lim_{E\to0}E\,G^{(\varepsilon)}_{AB}(E)=(1-\varepsilon)\hbar D$ 求解。 由 $G_{AB}(E)=\int_{-\infty}^{+\infty}dE'\,\frac{S_{AB}(E')}{E-E'}$，**应求**

$$
G^{(-)}_{a_{\vec q}a^\dagger_{\vec q}}(E)=\int_{-\infty}^{+\infty}\!dE'\,\frac{S^{(-)}_{a_{\vec q}a^\dagger_{\vec q}}(E')}{E-E'}
=\frac{\hbar\langle [a_{\vec q},a^\dagger_{\vec q}]_+\rangle}{E-\hbar\omega(\vec q)}=\frac{\hbar(1+2m_{\vec q})}{E-\hbar\omega(\vec q)},
$$

$$
\Rightarrow\ 2\hbar D_{\vec q}=\lim_{E\to0}E\,G^{(-)}_{\vec q}(E)=0,
$$

从而

> **【Magnon 占据数】**
> 
> $$m_{\vec q}=\frac{1}{e^{\beta\hbar\omega(\vec q)}-1}.$$
>

## 4.4　第 3 个例子：2-spin

**（有 interaction 的系统，但仍可以严格求解）**

Simplified Heisenberg model：

$$
H=\underbrace{-J\big(S_1^+S_2^-+S_1^-S_2^++2S_1^zS_2^z\big)}_{\text{exchange interaction}}
\ \underbrace{-\,b\big(S_1^z+S_2^z\big)}_{\text{homogeneous ext.\ }B\text{ field}},\qquad b=\frac1\hbar g_J\mu_BB_0 .
$$

spin-$\tfrac12$ 可作简化：

$$
\begin{cases}
S_i^\mp S_i^\pm=\dfrac{\hbar^2}{2}\mp\hbar S_i^z,\\[4pt]
S_i^\pm S_i^z=-S_i^zS_i^\pm=\mp\dfrac\hbar2S_i^\pm,\\[4pt]
(S_i^\pm)^2=0,\qquad (S_i^z)^2=\dfrac{\hbar^2}{4}.
\end{cases}
$$

还需事先算一些 commutator：

$$
\begin{aligned}
[S_1^-,H]_-&=-J[S_1^-,S_1^+]_-S_2^--2J[S_1^-,S_1^z]_-S_2^z-b[S_1^-,S_1^z]_-\\
&=2\hbar J\big(S_1^zS_2^--S_1^-S_2^z\big)-\hbar bS_1^-,\\
[S_2^-,H]_-&=2\hbar J\big(S_1^-S_2^z-S_1^zS_2^-\big)-\hbar bS_2^-,\\
[S_1^z,H]_-&=-J\big([S_1^z,S_1^+]_-S_2^-+[S_1^z,S_1^-]_-S_2^+\big)\\
&=-\hbar J\big(S_1^+S_2^--S_1^-S_2^+\big)=-[S_2^z,H]_-,\\
[S_1^zS_2^-,H]_-&=[S_1^z,H]_-S_2^-+S_1^z[S_2^-,H]_-\\
&=-\hbar J\big(S_1^+S_2^-S_2^--S_1^-S_2^+S_2^-\big)+2\hbar J\big(S_1^zS_1^-S_2^z-(S_1^z)^2S_2^-\big)-\hbar bS_1^zS_2^-\\
&=\hbar J\Big[S_1^-\Big(\frac{\hbar^2}{2}+\hbar S_2^z\Big)\Big]+2\hbar J\Big(-S_1^-S_2^z\frac\hbar2\Big)-2\hbar J\frac{\hbar^2}{4}S_2^--\hbar bS_1^zS_2^-\\
&=\frac12\hbar^3J\big(S_1^--S_2^-\big)-\hbar bS_1^zS_2^-.
\end{aligned}
$$

（第二行中 $(S_2^-)^2=0$；$S_2^+S_2^-=\frac{\hbar^2}2+\hbar S_2^z$；$S_1^zS_1^-=-\frac\hbar2S_1^-$；$(S_1^z)^2=\frac{\hbar^2}4$。）

交换 $1\leftrightarrow2$ 指标：

$$
[S_2^zS_1^-,H]_-=\frac12\hbar^3J\big(S_2^--S_1^-\big)-\hbar bS_2^zS_1^-.
$$

目标：计算 magnetism，e.g. $\langle S_1^z\rangle=\langle S_2^z\rangle\equiv\langle S^z\rangle$。对应的 GF

$$
G^{(+)}_{11}(t,t')=\langle\!\langle S_1^-(t);S_1^+(t')\rangle\!\rangle^{(+)}.
$$

**但其 EOM 包含更高阶的 GF，但我们可构造 a closed system of eqns.** 还要用到

$$
\begin{aligned}
G^{(+)}_{21}(t,t')&=\langle\!\langle S_2^-(t);S_1^+(t')\rangle\!\rangle^{(+)},\\
\Gamma^{(+)}_{12}(t,t')&=\langle\!\langle (S_1^zS_2^-)(t);S_1^+(t')\rangle\!\rangle^{(+)},\\
\Gamma^{(+)}_{21}(t,t')&=\langle\!\langle (S_2^zS_1^-)(t);S_1^+(t')\rangle\!\rangle^{(+)}.
\end{aligned}
$$

这些 GF 的 EOMs $\Rightarrow$ 需要之前计算的 commutators。还需 inhomogeneities：

$$
\langle [S_1^-,S_1^+]_-\rangle=-2\hbar\langle S^z\rangle,\quad
\langle [S_2^-,S_1^+]_-\rangle=0,
$$

$$
\langle [S_1^zS_2^-,S_1^+]_-\rangle=\hbar\langle S_1^+S_2^-\rangle,\quad
\langle [S_2^zS_1^-,S_1^+]_-\rangle=-2\hbar\langle S_2^zS_1^z\rangle.
$$

定义 abbreviation

$$
\rho_{12}=\langle S_1^+S_2^-\rangle+2\langle S_1^zS_2^z\rangle,\qquad R^{(+)}(E)=\Gamma^{(+)}_{12}(E)-\Gamma^{(+)}_{21}(E).
$$

下面推导 EOM：$E\langle\!\langle A;B\rangle\!\rangle^\alpha_E=\hbar\langle [A,B]_{-\varepsilon}\rangle+\langle\!\langle [A,\mathcal H]_-;B\rangle\!\rangle^\alpha_E$。对 $G^{(+)}_{11}(t,t')=\langle\!\langle S_1^-(t);S_1^+(t')\rangle\!\rangle^{(+)}$：

$$
E\,G^{(+)}_{11}(E)=\hbar\langle [S_1^-,S_1^+]_{-\varepsilon}\rangle+\langle\!\langle [S_1^-,H]_-;S_1^+\rangle\!\rangle^\alpha_E,\qquad
[S_1^-,H]_-=2\hbar J\big(S_1^zS_2^--S_1^-S_2^z\big)-\hbar bS_1^-,
$$

$$
\begin{aligned}
(E+\hbar b)\,G^{(+)}_{11}(E)&=-2\hbar^2\langle S^z\rangle+2\hbar J\,R^{(+)}(E), \qquad(1)\\
\text{类似地有 EOMs：}\\
(E+\hbar b)\,G^{(+)}_{21}(E)&=-2\hbar J\,R^{(+)}(E), \qquad(2)\\
(E+\hbar b)\,R^{(+)}(E)&=\hbar^2\rho_{12}+\hbar^3J\big(G^{(+)}_{11}(E)-G^{(+)}_{21}(E)\big). \qquad(3)
\end{aligned}
$$

**可解得：**

$$
\begin{aligned}
(1)+(2):&\quad (E+\hbar b)\big(G^{(+)}_{11}(E)+G^{(+)}_{21}(E)\big)=-2\hbar^2\langle S^z\rangle,\\
\big((1)-(2)\big)\text{ 代入 }(3):&\quad G^{(+)}_{11}(E)-G^{(+)}_{21}(E)=\frac{-2\hbar^2\langle S^z\rangle+4\hbar J R^{(+)}(E)}{E+\hbar b}\\
\Rightarrow&\quad \Big(E+\hbar b-\frac{4\hbar^4J^2}{E+\hbar b}\Big)\big(G^{(+)}_{11}(E)-G^{(+)}_{21}(E)\big)=-2\hbar^2\langle S^z\rangle+4\hbar J\frac{\hbar^2\rho_{12}}{E+\hbar b}.
\end{aligned}
$$

在具体解出前，**发现在 $E_1=-\hbar b$，$E_2=-\hbar b-2J\hbar^2$，$E_3=-\hbar b+2J\hbar^2$ 有极点。** Rearrange：

$$
\begin{aligned}
G^{(+)}_{11}+G^{(+)}_{21}&=\frac{-2\hbar^2\langle S^z\rangle}{E-E_1},\\
G^{(+)}_{11}-G^{(+)}_{21}&=-\hbar^2\langle S^z\rangle\Big(\frac1{E-E_2}+\frac1{E-E_3}\Big)-\hbar\rho_{12}\Big(\frac1{E-E_2}-\frac1{E-E_3}\Big).
\end{aligned}
$$

于是已解出 $G^{(+)}_{11}$、$G^{(+)}_{21}$：

> **【$G^{(+)}_{11}$、$G^{(+)}_{21}$】**
> 
> $$\begin{aligned} G^{(+)}_{11}(E)&=-\frac{\hbar^2\langle S^z\rangle}{E-E_1}-\frac\hbar2\frac{\eta_+}{E-E_2}-\frac\hbar2\frac{\eta_-}{E-E_3},\\ G^{(+)}_{21}(E)&=-\frac{\hbar^2\langle S^z\rangle}{E-E_1}+\frac\hbar2\frac{\eta_+}{E-E_2}+\frac\hbar2\frac{\eta_-}{E-E_3}, \end{aligned}$$
>
> 其中 $\eta_\pm\equiv\hbar\langle S^z\rangle\pm\rho_{12}$，$\rho_{12}=\langle S_1^+S_2^-\rangle+2\langle S_1^zS_2^z\rangle$。
>

剩下的更高阶 GF $R^{(+)}(E)$ 由 (2) 得：

$$
R^{(+)}(E)=-\frac{E-E_1}{2\hbar J}G^{(+)}_{21}=\frac{\hbar}{2J}\langle S^z\rangle-\frac1{4J}\Big[\eta_+\Big(1-\frac{2J\hbar^2}{E-E_2}\Big)+\eta_-\Big(1+\frac{2J\hbar^2}{E-E_3}\Big)\Big],
$$

$$
\Rightarrow\ R^{(+)}(E)=\frac{\hbar^2}{2}\frac{\eta_+}{E-E_2}-\frac{\hbar^2}{2}\frac{\eta_-}{E-E_3}.
$$

## 4.5　2-spin 系统的自发磁化性质

由之前求出的 $\lim_{E\to0}E\,G^{(\varepsilon)}_{AB}(E)=(1-\varepsilon)\hbar D$， 则 commutator GF（$\varepsilon=+$）应在 $E=0$ 处无极点。**为满足此条件：**

1.  **有外场时 $B_0\neq0\iff b\neq0\iff E_1=-\hbar b\neq0$，显然成立；**

2.  **无外场时，必须要求 $\frac1{E-E_1}$ 的系数为 0（此时 $E_1=-\hbar b=0$）**，$\Downarrow$ 必须有 $\langle S^z\rangle=0$ for $B_0=0$。

> **【结论】**
>
> 故严格无自发磁化。

这在之后算出 $\langle S^z\rangle$ 具体表达式后将再次被验证！

## 4.6　用 spectral theorem 求期望值

GF 还有各种 expectation value $\langle \cdots\rangle$ 未定，可用 spectral theorem 求期望值。 由 $S_{AB}$ 与 $G_{AB}$ 关系

$$
S_{AB}=\mp\frac1\pi\,\mathrm{Im}\,G^{\mathrm{ret}/\mathrm{adv}}_{AB},\qquad
G_{AB}=\begin{cases}G^{\mathrm{ret}}_{AB}, & \mathrm{Im}\,E>0,\\ G^{\mathrm{adv}}_{AB}, & \mathrm{Im}\,E<0,\end{cases}
$$

利用 GF 表达式得

$$
\begin{aligned}
S^{(+)}_{11}(E)&=-\hbar^2\langle S^z\rangle\delta(E-E_1)-\frac\hbar2\eta_+\delta(E-E_2)-\frac\hbar2\eta_-\delta(E-E_3),\\
S^{(+)}_{21}(E)&=-\hbar^2\langle S^z\rangle\delta(E-E_1)+\frac\hbar2\eta_+\delta(E-E_2)+\frac\hbar2\eta_-\delta(E-E_3),\\
S^{(+)}_{R}(E)&=\frac{\hbar^2}{2}\eta_+\delta(E-E_2)-\frac{\hbar^2}{2}\eta_-\delta(E-E_3).
\end{aligned}
$$

再用 spectral theorem，定义 $m_i=\dfrac{1}{e^{\beta E_i}-1}$，$i=1,2,3$，得

$$
\begin{aligned}
\langle S_1^+S_1^-\rangle&=-\hbar\langle S^z\rangle m_1-\frac12\eta_+m_2-\frac12\eta_-m_3+D_{11},\\
\langle S_1^+S_2^-\rangle&=-\hbar\langle S^z\rangle m_1+\frac12\eta_+m_2+\frac12\eta_-m_3+D_{21},\\
\langle S_1^+S_1^zS_2^-\rangle-\langle S_1^+S_2^zS_1^-\rangle&=\frac\hbar2\eta_+m_2-\frac\hbar2\eta_-m_3+D_R .
\end{aligned}
$$

为了具体表达式，我们需要的是 $\langle S^z\rangle$、$\eta_\pm$。则

$$
\begin{cases}
\langle S^z\rangle=-\dfrac\hbar2+\dfrac1\hbar\langle S_1^+S_1^-\rangle,\\[4pt]
\eta_+=-\dfrac2\hbar\big(\langle S_1^+S_1^zS_2^-\rangle-\langle S_1^+S_2^zS_1^-\rangle\big),\\[4pt]
\eta_-=-\eta_++2\hbar\langle S^z\rangle,\\[4pt]
\langle S_1^zS_2^z\rangle=\dfrac14(\eta_+-\eta_-)-\dfrac12\langle S_1^+S_2^-\rangle,
\end{cases}
$$

这些均为之前的定义，或通过对易关系推出的。结合上面三个 spectral theorem 的式子， 此时仅剩 $D$ constants 未定，非齐次项一旦确定，便可解各种 $\langle \cdots\rangle$。

**$D$ 的求解要求 anticommutator GF** $G^{(-)}_{11}$、$G^{(-)}_{21}$、$R^{(-)}$，再求它们在 $E=0$ 处的 residual（因为 commutator GF 不含 $D$ 信息）。

**写它们的 EOM，先求一些 anticommutator：**

$$
\langle [S_1^-,S_1^+]_+\rangle=\hbar^2,\quad \langle [S_2^-,S_1^+]_+\rangle=2\langle S_1^+S_2^-\rangle,\quad
\langle [S_1^zS_2^-,S_1^+]_+\rangle=0,\quad \langle [S_2^zS_1^-,S_1^+]_+\rangle=\hbar^2\langle S^z\rangle.
$$

**EOMs：**

$$
\begin{aligned}
(E+\hbar b)\,G^{(-)}_{11}(E)&=\hbar^3+2\hbar J\,R^{(-)}(E),\\
(E+\hbar b)\,G^{(-)}_{21}(E)&=2\hbar\langle S_1^+S_2^-\rangle-2\hbar J\,R^{(-)}(E),\\
(E+\hbar b)\,R^{(-)}(E)&=-\hbar^3\langle S^z\rangle+\hbar^3J\big(G^{(-)}_{11}(E)-G^{(-)}_{21}(E)\big).
\end{aligned}
$$

**类似地重排：**

$$
\begin{aligned}
G^{(-)}_{11}(E)+G^{(-)}_{21}(E)&=\hbar\,\frac{\hbar^2+2\langle S_1^+S_2^-\rangle}{E-E_1},\\
\Big(E+\hbar b-\frac{4\hbar^4J^2}{E+\hbar b}\Big)\big(G^{(-)}_{11}(E)-G^{(-)}_{21}(E)\big)&=\hbar^3-2\hbar\langle S_1^+S_2^-\rangle-4\hbar^4J\frac{\langle S^z\rangle}{E+\hbar b},\\
G^{(-)}_{11}(E)-G^{(-)}_{21}(E)&=\big(\hbar^3-2\hbar\langle S_1^+S_2^-\rangle\big)\frac12\Big(\frac1{E-E_2}+\frac1{E-E_3}\Big)\\
&\quad+\hbar^2\Big(\frac1{E-E_2}-\frac1{E-E_3}\Big)\langle S^z\rangle.
\end{aligned}
$$

**结合得** $G^{(-)}_{11}$、$G^{(-)}_{21}$、$R^{(-)}$：

$$
\begin{aligned}
G^{(-)}_{11}(E)&=\frac\hbar2\big(\hbar^2+2\langle S_1^+S_2^-\rangle\big)\frac1{E-E_1}
+\frac\hbar2\Big(\frac{\hbar^2}2+\hbar\langle S^z\rangle-\langle S_1^+S_2^-\rangle\Big)\frac1{E-E_2}\\
&\quad+\frac\hbar2\Big(\frac{\hbar^2}2-\hbar\langle S^z\rangle-\langle S_1^+S_2^-\rangle\Big)\frac1{E-E_3},\\
G^{(-)}_{21}(E)&=\frac\hbar2\big(\hbar^2+2\langle S_1^+S_2^-\rangle\big)\frac1{E-E_1}
-\frac\hbar2\Big(\frac{\hbar^2}2+\hbar\langle S^z\rangle-\langle S_1^+S_2^-\rangle\Big)\frac1{E-E_2}\\
&\quad-\frac\hbar2\Big(\frac{\hbar^2}2-\hbar\langle S^z\rangle-\langle S_1^+S_2^-\rangle\Big)\frac1{E-E_3},
\end{aligned}
$$

$$
\begin{aligned}
R^{(-)}(E)&=\frac1{2\hbar J}\Big[\hbar\langle S_1^+S_2^-\rangle-\frac{\hbar^3}2
+\frac\hbar2\Big(\frac{\hbar^2}2+\hbar\langle S^z\rangle-\langle S_1^+S_2^-\rangle\Big)\Big(1-\frac{2J\hbar^2}{E-E_2}\Big)\\
&\qquad\qquad+\frac\hbar2\Big(\frac{\hbar^2}2-\hbar\langle S^z\rangle-\langle S_1^+S_2^-\rangle\Big)\Big(1+\frac{2J\hbar^2}{E-E_3}\Big)\Big]\\
\Rightarrow\ R^{(-)}(E)&=-\frac{\hbar^2}2\Big(\frac{\hbar^2}2+\hbar\langle S^z\rangle-\langle S_1^+S_2^-\rangle\Big)\frac1{E-E_2}
+\frac{\hbar^2}2\Big(\frac{\hbar^2}2-\hbar\langle S^z\rangle-\langle S_1^+S_2^-\rangle\Big)\frac1{E-E_3}.
\end{aligned}
$$

利用 $E\to0$ 的 GF 渐近行为 $\lim_{E\to0}E\,G^{(\varepsilon)}_{AB}(E)=(1-\varepsilon)\hbar D$， 只有 $\frac1{E-E_1}$ 项的系数 $\frac\hbar2(\hbar^2+2\langle S_1^+S_2^-\rangle)$ 在 $b=0$（$E_1=0$）时贡献留数，有

> **【$D$ constants】**
> 
> $$D_{11}=D_{21}=\begin{cases}0, & b\neq0,\\[2pt] \dfrac{\hbar^2}4+\dfrac12\langle S_1^+S_2^-\rangle, & b=0,\end{cases}\qquad D_R\equiv0 .$$
>

从而所有 equal-time correlation function 被完全确定。

## 4.7　$b\neq0$ 时的磁化行为

上述讨论解得

$$
\langle S^z\rangle=-\frac\hbar2\Big(1+m_1+m_3\frac{1+2m_2}{1+m_2+m_3}\Big)^{-1},
$$

**代入 $b$ 得**

> **【2-spin 的磁化】**
> 
> $$\langle S^z\rangle=\frac\hbar2\,\frac{\exp(\beta\hbar b)-\exp(-\beta\hbar b)}{1+\exp(-2\beta\hbar^2J)+\exp(\beta\hbar b)+\exp(-\beta\hbar b)}.$$
>

$B_0\to0^+$ 时有 $\langle S^z\rangle\to0$，**故与之前分析相同，无自发磁化。**

$J\to0$ 时

$$
\langle S^z\rangle\longrightarrow\frac\hbar2\tanh\Big(\frac12\beta g_J\mu_BB_0\Big),
$$

此即无 couple 的 paramagnetism。且

$$
\langle S_1^+S_2^-\rangle\longrightarrow\langle S_1^+\rangle\langle S_2^-\rangle=0,\qquad
\langle S_1^zS_2^z\rangle\longrightarrow\langle S_1^z\rangle\langle S_2^z\rangle=\langle S^z\rangle^2,
$$

$J\to0$ 时关联解除，**可用严格表达式验证**：

$$
\begin{aligned}
\langle S_1^+S_2^-\rangle&=\frac{\hbar^2}2\,\frac{1-\exp(-2\beta\hbar^2J)}{1+\exp(-2\beta\hbar^2J)+\exp(-\beta\hbar b)+\exp(\beta\hbar b)},\\
\langle S_1^zS_2^z\rangle&=\frac{\hbar^2}4\,\frac{\exp(\beta\hbar b)+\exp(-\beta\hbar b)-\exp(-2\beta\hbar^2J)-1}{1+\exp(\beta\hbar b)+\exp(-\beta\hbar b)+\exp(-2\beta\hbar^2J)}.
\end{aligned}
$$

## 4.8　$b=0$ 的磁化行为

**不可用 $b\to0^+$ 极限！因为 spectral theorem 得到的 $D$ constant 在 $b=0$ 时不同于 $b\neq0$（不连续）。**

此时

$$
\begin{aligned}
\langle S_1^+S_1^-\rangle_0&=\frac{\hbar^2}2=\frac12\rho_{12}(m_3-m_2)+\frac{\hbar^2}4+\frac12\langle S_1^+S_2^-\rangle_0,\\
\langle S_1^+S_2^-\rangle_0&=2\langle S_1^zS_2^z\rangle_0,\qquad \rho_{12}=2\langle S_1^+S_2^-\rangle_0,
\end{aligned}
$$

$$
\Longrightarrow\quad \frac{\hbar^2}4=\langle S_1^+S_2^-\rangle_0\Big(m_3-m_2+\frac12\Big).
$$

若此时用 $\displaystyle\langle S_1^+S_2^-\rangle_{b\to0^+}=\frac{\hbar^2}2\,\frac{1-\exp(-2\beta\hbar^2J)}{3+\exp(-2\beta\hbar^2J)}$ 也成立，但是是因为此处我们考虑了 $D$ constant。

## 4.9　$D$ constant 的重要性（另一种 approach）

之前用 $\Gamma^{(+)}_{21}(E)$ 求 $\langle S_1^zS_2^z\rangle$；这次用

$$
P^{(+)}_{21}(E)=\langle\!\langle S_2^z;S_1^z\rangle\!\rangle^{(+)}_E
$$

和 spectral theorem。EOM：

$$
E\,P^{(+)}_{21}(E)=\hbar J\,Q^{(+)}(E),\qquad Q^{(+)}(E)=\langle\!\langle S_1^+S_2^--S_2^+S_1^-;S_1^z\rangle\!\rangle^{(+)}_E .
$$

一通计算求 $Q^{(+)}(E)$ 的 EOM：

$$
E\,Q^{(+)}(E)=-2\hbar^2\langle S_1^+S_2^-\rangle-2J\hbar^3\big\{P^{(+)}_{11}(E)-P^{(+)}_{21}(E)\big\},\qquad P^{(+)}_{11}=\langle\!\langle S_1^z;S_1^z\rangle\!\rangle^{(+)}.
$$

**$P^{(+)}_{11}$ 的 EOM：** $E\,P^{(+)}_{11}(E)=-\hbar J\,Q^{(+)}(E)$，得 $P^{(+)}_{11}(E)=-P^{(+)}_{21}(E)$。 从而结合 $P_{21}$、$P_{11}$、$Q$ 的 EOM 得：

$$
P^{(+)}_{21}=\frac\hbar2\langle S_1^+S_2^-\rangle\Big(\frac1{E+2\hbar^2J}-\frac1{E-2\hbar^2J}\Big).
$$

由 spectral theorem：

$$
\langle S_1^zS_2^z\rangle=-\frac{\hbar^2}4\,\frac{1+e^{-2\beta J\hbar^2}}{1+e^{-2\beta J\hbar^2}+e^{\beta\hbar b}+e^{-\beta\hbar b}}+D_P .
$$

$D_P$ 要用 $P^{(-)}_{21}$ 求其 $E\to0$ 的留数，求 $P^{(-)}_{21}$ 要用其 EOM，与 EOM of $Q^{(-)}$、EOM of $P^{(-)}_{11}$：

$$
\begin{aligned}
E\,P^{(-)}_{21}(E)&=2\hbar\langle S_1^zS_2^z\rangle+\hbar J\,Q^{(-)}(E),\\
E\,Q^{(-)}(E)&=-2J\hbar^3\big\{P^{(-)}_{11}(E)-P^{(-)}_{21}(E)\big\},\\
E\,P^{(-)}_{11}(E)&=\frac{\hbar^3}2-\hbar J\,Q^{(-)}(E).
\end{aligned}
$$

得

$$
D_P=\frac1{2\hbar}\lim_{E\to0}E\,P^{(-)}_{21}(E)=\frac12\langle S_1^zS_2^z\rangle+\frac{\hbar^2}8 .
$$

代回去便用另一种方法求出了 $\langle S_1^zS_2^z\rangle$，与之前一致。

## 5　Summary

> **【Summary】**
>
> Non-interacting 或极简单的 interacting 系统，可以用 chain of EOM 来严格求解 GF、spectral density……，从而严格求解体系性质。

但从 interacting 2-spin 可看到计算已十分复杂，涉及高阶 GF’s EOM，可见 general interacting system **基本不可严格求解。**

Sec. 3.4：可用适当的 decomposition 和截断来近似求解相互作用体系。

## 参考文献

1. Wolfgang Nolting. *Fundamentals of Many-body Physics: Principles and Methods*. Berlin: Springer, 2009. Ch. 3 (Green's functions).
