---
title: "🤠有限温度量子场论笔记(9)｜等离子体、BEC、BCS的集体激发与自发对称性破缺"
date: 2022-05-20T22:22:47+08:00
draft: false
math: true
tags: ["Finite-Temperature Field Theory", "Quantum Field Theory", "Path Integral", "Handwritten Notes"]
categories: ["Physics Notes"]
---

摆了好几周的烂，反正5.20与我无关，不如更新。

<!--more-->

前半部分利用上节的Matsubara Formalism以及之前几个Chapter用Hard Thermal Loop Approximation计算的的Hot QED热格林函数和微扰论计算的弱相互作用bose场的热格林函数进行解析延拓，得到Retarded格林函数，并分析其极点的dispersion从而给出这些体系的集体激发的各种性质。其中Hot QED中的光子与零温光子不同，多出了longitudinal方向的自由度，及plasmons，费米子亦有对应的plasminos激发，而在BEC体系中由于系统发生global U(1) symmetry breaking, 从而产生了gapless 线性色散的 Goldstone mode，这也是超流的来源，而BCS超导则可以视为Cooper pair这一复合波色子的BEC。

后半部分为最后一个Section的相变理论中的自发对称性破缺部分，通过将场的非零expectation量（描述系统自发对称性破缺的程度，即序参量）和quantum fluctuation分离，再将quantum fluctuation部分进行路径积分后，可以得到只和序参量（还有温度T）相关的有效势能，利用Laplace Method，在热力学极限下，序参量部分的路径积分（此时只剩一维积分）将使得系统位于有效势能的最小值。有效势能的推导是完全严格的（除非序参量选择不正确），从而有效势能的严格求解完全确定了系统的相变性质。我们常见的Landau Theory事实上是将有效势能展开出关于序参量的2、4阶函数 $\mathcal{V}_{eff}(\varphi) \approx V_0 + \frac{1}{2} \alpha (T) \varphi^2 + \frac{1}{4} \beta(T) \varphi^4$ ，这给出平均场理论的一个普适类，例如这个类中模型的临界指数 $\beta \equiv 1/2$ 。第二小节则介绍了利用生成泛函引入等效势的另一种等价的方法，但此方法更加general，能够分析系统形成spatial dependent order，例如 $\varphi = \varphi (X)$ 的情形。

![](/posts/finite-temperature-qft-note-9/intro_2.jpg)

下面是笔记正文：

**手写原稿 PDF：**[ftqft_09_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/ftqft_09/ftqft_09_handwritten.pdf)

**LaTeX 排版 PDF：**[ftqft_09_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/ftqft_09/ftqft_09_latex.pdf)

> 原文发表于知乎：<https://zhuanlan.zhihu.com/p/517627086>

---

## 5.4　热 QED 中的集体激发（Collective Excitations in Hot QED）

现在来研究热 QED 中的集体激发，先讨论光子模式（photon mode）。

$\Delta^{\mu\nu}(Q)$ 可由生成泛函得到：

$$
Z[J]=\int\!\mathcal D\bar\psi\,\mathcal D\psi\,\mathcal DA\,\mathcal D\bar C\,\mathcal DC\;\exp\Big[\int_X(\mathcal L_{\text{eff}}+J_\mu A^\mu)\Big],
$$

$$
\Delta^{\mu\nu}(\tau,\vec x;\tau',\vec x')=\frac{\delta^2W[J]}{\delta J_\mu(\tau,\vec x)\,\delta J_\nu(\tau',\vec x')}\bigg|_{J=0},\qquad
\Delta^{-1}_{\mu\nu}(Q)=\Delta^{-1}_{0,\mu\nu}(Q)+\Pi_{\mu\nu}(Q).
$$

分解到纵向 / 横向（longitudinal / transverse）方向：$\Pi^{\mu\nu}(Q)=\Pi_T(Q)P_T^{\mu\nu}+\Pi_L(Q)P_L^{\mu\nu}$，

$$
\Rightarrow\quad\Delta^{\mu\nu}(Q)=\frac{P_T^{\mu\nu}}{Q^2+\Pi_T(Q)}+\frac{P_L^{\mu\nu}}{Q^2+\Pi_L(Q)}+\xi\frac{E^{\mu\nu}}{Q^2}.
$$

**HTL 近似**：

> **【HTL 自能】**
> 
> $$\begin{cases} \Pi_T(Q)=-\dfrac{m_E^2}{2}\dfrac{q_0}{q}\Big[\Big(1-\dfrac{q_0^2}{q^2}\Big)H\Big(\dfrac{q_0}{q}\Big)+\dfrac{q_0}{q}\Big],\\[10pt] \Pi_L(Q)=-m_E^2\Big(1-\dfrac{q_0^2}{q^2}\Big)\Big[1-\dfrac{q_0}{q}H\Big(\dfrac{q_0}{q}\Big)\Big], \end{cases} \qquad H(x)=\frac12\ln\frac{x+1}{x-1},$$
>
> $q_0=-i\omega_l$，$\omega_l=2l\pi T$，$q=|\vec q|$，$m_E^2=e^2T^2/3$。
>

以上为**热 GF**，经 $q_0=-i\omega_l\to\omega+i\epsilon$ 得到**推迟 GF**。

$$
H(x+i\delta)=\frac12\ln\frac{x+i\delta+1}{x+i\delta-1}=\frac12\ln\Big|\frac{x+1}{x-1}\Big|-i\frac\pi2\theta(1-x^2),
$$

从而

$$
H\Big(\frac{\omega+i\epsilon}{q}\Big)=\frac12\ln\Big|\frac{\omega+q}{\omega-q}\Big|-i\frac\pi2\theta(q^2-\omega^2).
$$

对于 $|\omega|< q$ 的情形，$\Pi_T(Q)$、$\Pi_L(Q)$ 的推迟部分有虚部 $\Rightarrow$ 对应光子在热 QED 传播中的阻尼（**Landau 阻尼**（Landau damping））。

**小结**：光子在热 QED 中传播有阻尼（T、L 模式均有）。

下面研究推迟 GF 中的极点分布 $\Rightarrow$ 色散关系与阻尼。

### 横向激发（Transverse Excitation）

$$
\Delta_T(q_0,q)=-\frac{1}{Q^2+\Pi_T(Q)}=-\frac{1}{q_0^2-q^2+\Pi_T(q_0,q)},
$$

$$
q_0\to\omega+i\epsilon\ \Rightarrow\ \Delta^R_T(\omega,q)=-\frac{1}{\omega^2-q^2+\operatorname{Re}\Pi^R_T(\omega,q)+i\operatorname{Im}\Pi^R_T(\omega,q)} .
$$

利用 $H\big(\frac{\omega+i\epsilon}{q}\big)=\frac12\ln\big|\frac{\omega+q}{\omega-q}\big|-i\frac\pi2\theta(q^2-\omega^2)$，从而

$$
\begin{cases}
\operatorname{Re}\Pi^R_T(\omega,q)=-\dfrac{m_E^2}{2}\Big[\dfrac{\omega}{2q}\Big(1-\dfrac{\omega^2}{q^2}\Big)\ln\Big|\dfrac{\omega+q}{\omega-q}\Big|+\dfrac{\omega^2}{q^2}\Big],\\[10pt]
\operatorname{Im}\Pi^R_T(\omega,q)=\dfrac{\pi m_E^2}{8}\,\dfrac{\omega}{q}\Big(1-\dfrac{\omega^2}{q^2}\Big)\theta(q^2-\omega^2).
\end{cases}
$$

色散关系 $\Rightarrow$ 实部为 0：

$$
\omega_T^2(q)-q^2+\operatorname{Re}\Pi^R_T(\omega_T(q),q)=0
\iff x^2-1-\frac{m^2}{q^2}\Big[(1-x^2)\frac x2\ln\Big|\frac{x+1}{x-1}\Big|+x^2\Big]=0,
$$

其中 $x=\dfrac{\omega_T(q)}{q}$，$m^2=\frac12m_E^2=\frac16e^2T^2$。

- $\omega_T(q)$ 与 $-\omega_T(q)$ 均为解 $\Rightarrow$ 粒子–反粒子对称（particle-anti-particle symmetry）；

- $\forall\,q/m$，均有 $|x|>1$ 的解 $\Rightarrow$ 对应无阻尼的横向激发（undamped transverse excitation）（HTL 近似下）。

小 $q$ 下横向模式的色散：

$$
\omega_T^2(q)\simeq\frac23m^2+\frac65q^2=\omega_p^2+\frac65q^2\quad\to\ \text{等离子体振荡（plasma oscillations）},
$$

$$
\omega_p=\sqrt{\tfrac23}\,m=\frac{m_E}{\sqrt3}=\frac13eT\qquad\text{（{等离子体频率}（plasma frequency））}.
$$

大 $q$ 下横向模式的色散：$\omega_T^2(q)\simeq q^2+m^2$。

**谱密度**：

$$
\rho_T(\omega,q)\equiv2\operatorname{Im}\Delta_T(\omega+i\epsilon,q)
=2\pi Z_T(q)\underbrace{\big[\delta(\omega-\omega_T(q))-\delta(\omega+\omega_T(q))\big]}_{\text{离散谱}}+\underbrace{C_T(\omega,q)}_{\text{连续谱}} .
$$

留数（residue）：

$$
Z_T(q)=\frac{\omega_T(q)\,[\omega_T^2(q)-q^2]}{3\omega_p^2\omega_T^2(q)-[\omega_T^2(q)-q^2]^2}
=\begin{cases}\dfrac{1}{2\omega_p}\Big(1-\dfrac{4q^2}{5\omega_p^2}\Big), & q\ll m,\\[10pt] \dfrac{1}{2q}, & q\gg m.\end{cases}
$$

$q\gg m$ 时接近光子，此时也有 $\rho_T(\omega,q)\to\rho_0(\omega,q)=\dfrac\pi q\big[\delta(\omega-q)-\delta(\omega+q)\big]$。

### 纵向激发（Longitudinal Excitation）

在自由理论（纯光子场）中，纵向光子不传播（longitudinal photon doesn’t propagate）： $\Delta_L(q_0,q)=-1/q^2$，纵向模式不是物理的。对于热 QED，用 HTL 得到

$$
\Delta_L(q_0,q)=-\frac{1}{q^2+2m^2\big[1-\frac{q_0}{q}H\big(\frac{q_0}{q}\big)\big]},
$$

令 $q_0=\omega+i\epsilon$：

$$
\Delta^R_L(\omega,q)=-\frac{1}{q^2+2m^2\Big(1-\dfrac{\omega}{2q}\ln\Big|\dfrac{\omega+q}{\omega-q}\Big|\Big)+i\pi m^2\dfrac\omega q\,\theta(q^2-\omega^2)}.
$$

实部 $=0$ 得色散关系：

$$
1+\frac{2m^2}{q^2}\Big(1-\frac x2\ln\Big|\frac{x+1}{x-1}\Big|\Big)=0,\qquad x\equiv\omega_L(q)/q .
$$

$\Rightarrow$ 对于任何 $q/m$，$|x|>1$ 总存在解（$|\omega_L|>q$）$\Rightarrow$ 总存在无阻尼的纵向模式（undamped longitudinal mode）。

类似地在小 $q$ / 大 $q$ 极限下展开：

$$
\begin{cases}\omega_L^2(q)\simeq\omega_p^2+\frac35q^2, & \text{small }q\text{ limit},\\[4pt] \omega_L(q)\simeq q\Big(1+2\exp\Big(-\dfrac{q^2}{m^2}-2\Big)\Big), & \text{large }q\text{ limit}.\end{cases}
$$

![图 1](/posts/finite-temperature-qft-note-9/fig_1.png)

在小 $q$ 极限下：  
横向模式 $\to$ 光子（photons）  
纵向模式 $\to$ **等离子体激元（plasmons）**

也可以计算纵向模式的谱密度：

$$
\rho_L(\omega,q)=2\pi Z_L(q)\big[\delta(\omega-\omega_L(q))-\delta(\omega+\omega_L(q))\big]+C_L(\omega,q),
$$

$$
Z_L(q)=\frac{\omega_L(q)\,[\omega_L^2(q)-q^2]}{q^2\,[q^2+2m^2-\omega_L^2(q)]}
=\begin{cases}\dfrac{\omega_p}{2q^2}\Big(1-\dfrac{3q^2}{10\omega_p^2}\Big), & q\ll m,\\[10pt] \dfrac{2q}{m^2}\exp\Big(-\dfrac{q^2}{m^2}-2\Big), & q\gg m.\end{cases}
$$

大 $q$ 一行按上面的 $\omega_L$ 代入。**发现权重（weight）指数衰减 $\to$ 此时纵向模式不再是物理的。**

**小结**：

1.  对于横向模式：$T=0$，只有横向模式是物理的；$T\neq0$、$q\gg m$，只有横向模式是物理的，但此时有规范不变的质量（gauge-invariant mass）。

2.  对于纵向模式：$T\neq0$、$q\gg m$ 时纵向模式退耦（decoupled）；但 $q$ 较小（$q\ll m$）时，与横向模式一样重要（plasmons）。

3.  QCD 有类似结果，$m_E^2=\frac13g^2T^2$。

### 费米模式（Fermionic Mode）

再来讨论费米模式：

$$
S(P)=\frac{1}{S_0^{-1}(P)+\Sigma(P)},\qquad S_0^{-1}(P)=M-\not{P},\qquad\Sigma(P)\ \text{为 1PI 自能}.
$$

高温 $M\to0$，用 HTL 近似：

> **【费米子的 HTL 传播子】**
> 
> $$\Sigma(p_0,\vec p)=\frac{m_f^2}{p}\Big\{\gamma_0H\Big(\frac{p_0}{p}\Big)+\vec\gamma\cdot\hat p\Big[1-\frac{p_0}{p}H\Big(\frac{p_0}{p}\Big)\Big]\Big\},\qquad m_f^2=\frac18e^2T^2,$$
> 
> $$S(P)=-\frac{1}{\not{P}-\Sigma(P)}=-\frac{1}{A_0\gamma_0-A_s\vec\gamma\cdot\hat p},$$
> 
> $$A_0(p_0,p)=p_0-\frac{m_f^2}{p}H\Big(\frac{p_0}{p}\Big),\qquad A_s(p_0,p)=p+\frac{m_f^2}{p}\Big[1-\frac{p_0}{p}H\Big(\frac{p_0}{p}\Big)\Big].$$
>

利用能量投影算符（energy projector）：

$$
S(P)=\Delta_+(p_0,p)\,\frac{\gamma_0-\vec\gamma\cdot\hat p}{2}+\Delta_-(p_0,p)\,\frac{\gamma_0+\vec\gamma\cdot\hat p}{2},
$$

$$
\Delta_\pm(p_0,p)=-\frac{1}{A_0(p_0,p)\mp A_s(p_0,p)}=-\frac{1}{p_0\mp p-\frac{m_f^2}{p}\Big[\Big(1\mp\frac{p_0}{p}\Big)H\Big(\frac{p_0}{p}\Big)\pm1\Big]}.
$$

此为热传播子中的结果，现在作解析延拓：

$$
\Delta^R_\pm(\omega,p)=\Delta_\pm(p_0\to\omega+i\epsilon,p)=-\frac{1}{\omega\mp p-\frac{m_f^2}{p}\Big[\Big(1\mp\frac{\omega}{p}\Big)H\Big(\frac{\omega+i\epsilon}{p}\Big)\pm1\Big]}.
$$

同样利用 $H\big(\frac{\omega+i\epsilon}{q}\big)=\frac12\ln\big|\frac{\omega+q}{\omega-q}\big|-i\frac\pi2\theta(q^2-\omega^2)$。由

$$
\operatorname{Re}\Delta^R_+(\omega,p)=-\operatorname{Re}\Delta^R_-(-\omega,p),\qquad\operatorname{Im}\Delta^R_+(\omega,p)=\operatorname{Im}\Delta^R_-(-\omega,p),
$$

$[\Delta^R_+(\omega,p)]^{-1}=0$ $\Rightarrow$ 有 2 个解 $\omega=\omega_+(p)$、$\omega=-\omega_-(p)$，$\omega_\pm(p)>0$； 由上述宇称（parity）性质，$[\Delta^R_-]^{-1}=0$ 的解为 $\omega=\omega_-(p)$、$\omega=-\omega_+(p)$。

**无质量理论的手征不变性（chirality invariance）在有限温下仍成立**：$\Sigma(P)$、$S(P)$ 与 $\gamma_5$ 反对易。

$$
\text{helicity / chirality}:\ \chi=\pm1\ \to\ \omega_\pm(p);\qquad \chi=-1\ \text{解}\ \Rightarrow\ \begin{cases}\text{antifermion holes}\\ \text{{plasminos}}\end{cases}
$$

**小 / 大动量极限下的色散律**（dispersion laws at small / large $p$ limit）：

$$
\omega_\pm(p)\simeq m_f\pm\tfrac13p\quad(p\ll m_f);\qquad
\begin{cases}\omega_+(p)\simeq p+\dfrac{m_f^2}{p}, & p\gg m_f,\\[8pt] \omega_-(p)\simeq p+2p\exp\Big(-\dfrac{2p^2}{m_f^2}-1\Big), & p\gg m_f,\end{cases}
$$

$\omega_-$ 很快接近 $p$。

**谱函数**（spectral function）：

$$
\rho_\pm(\omega,p)\equiv2\operatorname{Im}\Delta_\pm(\omega+i\epsilon,p)=2\pi\big[Z_\pm(p)\delta(\omega-\omega_\pm(p))+Z_\mp(p)\delta(\omega+\omega_\mp(p))\big]+C_\pm(\omega,p),
$$

$$
Z_\pm(p)=\frac{\omega_\pm^2(p)-p^2}{2m_f^2}:\qquad
p\ll m_f:\ Z_\pm(p)\simeq\frac12\pm\frac{p}{3m_f};
$$

$$
p\gg m_f:\ \begin{cases}Z_+(p)\simeq1+\dfrac{m_f^2}{2p^2}\Big(1-\ln\dfrac{2p^2}{m_f^2}\Big),\\[8pt] Z_-(p)\simeq\dfrac{2p^2}{m_f^2}\exp\Big(-\dfrac{2p^2}{m_f^2}-1\Big).\end{cases}
$$

从离散谱的权重 $Z_\pm(p)$ 可以看出：对于 $p\ll m_f$，$\omega_+(p)$ 与 $\omega_-(p)$ 同样重要；对于 $p\gg m_f$，$\omega_-(p)$ 退耦（decouple）。

**Remarks**：

1.  光子 / 费米子的集体模式具有相似性：横向光子、$\chi=1$ 的费米子在硬动量（hard momentum）下与真空类似；而纵向光子、$\chi=-1$ 的费米子则退耦（也与真空类似）。

2.  在有限温理论中，光子 / 无质量费米子获得 $eT$ 量级的热质量（thermal mass），但 $T=0$ 的规范不变性与手征对称性未破缺。

## 5.5　超流体中的集体激发（Collective Excitations in Superfluids）

本节考查弱相互作用 BEC 与强相互作用 BCS。 **相同点在于整体 $U(1)$ 对称性破缺（global $U(1)$ symmetry breaking，对应粒子数守恒）$\Rightarrow$ 无质量玻色模式（massless bosonic mode，即 Goldstone 模式）。**

### 弱相互作用玻色气体（Weakly Interacting Bose gas）

$$
\mathcal L=\psi^*\Big(i\frac{\partial}{\partial t}+\frac{\nabla^2}{2m}\Big)\psi-\frac g2(\psi^*\psi)^2,
$$

$g>0$ $\Rightarrow$ s 波道的排斥两体相互作用（repulsive 2-body interaction in s-wave channel），假设 $g$ 仅为微扰。

$$
Z=\int\!\mathcal D\psi^*\mathcal D\psi\;\exp\Big[\int_0^\beta\!d\tau\int\!d^3x\,(\mathcal L+\mu\psi^*\psi)\Big]=\int\!\mathcal D\psi^*\mathcal D\psi\;\exp\{-S[\psi^*,\psi]\},
$$

$$
S=\int_X\Big[\psi^*\Big(\frac{\partial}{\partial\tau}-\frac{\nabla^2}{2m}-\mu\Big)\psi+\frac g2(\psi^*\psi)^2\Big].
$$

$g=0$ 时为无相互作用 BEC，有 $T_c$；$g>0$ 时，应也有 $T_c$，但有小的修正。

Lagrangian 有整体 $U(1)$ 对称性 $\psi\to e^{i\alpha}\psi$，$\psi^*\to\psi^*e^{-i\alpha}$；但在 BEC 态中，整体 $U(1)$ 对称性发生 SSB $\Rightarrow$ 非零期望值

$$
\langle\psi(\tau,\vec x)\rangle_\beta=\psi_0\neq0,\qquad\langle\psi^*(\tau,\vec x)\rangle_\beta=\psi_0^*\neq0 .
$$

对于均匀（homogeneous）BEC 态，$\psi_0$ 与 $\vec x$ 无关。

$$
\begin{cases}\psi(\tau,\vec x)=\psi_0+\phi(\tau,\vec x),\\ \psi^*(\tau,\vec x)=\psi_0^*+\phi^*(\tau,\vec x),\end{cases}\qquad
\phi,\phi^*\ \text{为量子涨落（quantum fluctuation）},
$$

$\phi$、$\phi^*$ 没有零模（zero mode），没有整体 $U(1)$ 对称性。按照量子涨落的幂次展开：

$$
S=S_0+S_1+S_2+S_3+S_4,
$$

$$
\begin{aligned}
S_0&=\beta V\Big(-\mu|\psi_0|^2+\frac g2|\psi_0|^4\Big),\\
S_1&=(-\mu+g|\psi_0|^2)\int_0^\beta\!d\tau\int\!d^3x\,(\psi_0^*\phi+\psi_0\phi^*),\\
S_2&=\int_0^\beta\!d\tau\int\!d^3x\,\Big[\phi^*\Big(\frac{\partial}{\partial\tau}-\frac{\nabla^2}{2m}-\mu\Big)\phi+\frac g2\big(\psi_0^2\phi^{*2}+\psi_0^{*2}\phi^2+4|\psi_0|^2\phi^*\phi\big)\Big],\\
S_3&=\int_0^\beta\!d\tau\int\!d^3x\;g(\psi_0\phi^*+\psi_0^*\phi)|\phi|^2,\\
S_4&=\int_0^\beta\!d\tau\int\!d^3x\;\frac g2(\phi^*\phi)^2 .
\end{aligned}
$$

$\psi_0$：**序参量**（order parameter）。为了给出 $\psi_0$ 的严格定义：

$$
\psi_0=\langle\psi(\tau,\vec x)\rangle_\beta=\lim_{j\to0}\lim_{V\to\infty}\frac{\int\mathcal D\psi^*\mathcal D\psi\;\psi(\tau,\vec x)\,e^{-S[j]}}{\int\mathcal D\psi^*\mathcal D\psi\;e^{-S[j]}},\qquad
S[j]=S-\int_0^\beta\!d\tau\int\!d^3x\,(j\psi+j^*\psi^*),
$$

$j\to0$：微扰（外源）；$V\to\infty$：热力学极限（先取）。

**场的 Fourier 变换**：

$$
\psi(\tau,\vec x)=\frac{1}{\sqrt V}\sum_{n,\vec q}e^{i\omega_n\tau+i\vec q\cdot\vec x}\psi(\omega_n,\vec q),\qquad
\psi^*(\tau,\vec x)=\frac{1}{\sqrt V}\sum_{n,\vec q}e^{-i\omega_n\tau-i\vec q\cdot\vec x}\psi^*(\omega_n,\vec q).
$$

SSB 下 $\psi_0=\lim_{V\to\infty}\frac{1}{\sqrt V}\psi(0,\vec 0)$；量子涨落**不含零模**：

$$
\phi(\tau,\vec x)=\frac{1}{\sqrt V}\sum_{n\neq0}\sum_{\vec q\neq0}e^{i\omega_n\tau+i\vec q\cdot\vec x}\phi(\omega_n,\vec q),\qquad
\phi^*(\tau,\vec x)=\frac{1}{\sqrt V}\sum_{n\neq0}\sum_{\vec q\neq0}e^{-i\omega_n\tau-i\vec q\cdot\vec x}\phi^*(\omega_n,\vec q).
$$

从而 $S_1=0$（零模与非零模正交），

$$
Z=e^{-S_0}\int\!\mathcal D\phi^*\mathcal D\phi\;\exp(-S_2-S_3-S_4).
$$

作近似，因为 $S_3$、$S_4$ 部分不会计算。$T=0$ 时可用最粗糙的**平均场近似**（mean-field approximation）：

$$
Z\simeq e^{-S_0}\ \Rightarrow\ \frac{\Omega_0}{V}=-\mu|\psi_0|^2+\frac g2|\psi_0|^4 .
$$

最小化 $\Omega_0$ $\Rightarrow$ $|\psi_0|^2=\mu/g$，$\Omega_0(\mu)/V=-\mu^2/2g$，$n=-\frac1V\frac{\partial\Omega_0}{\partial\mu}=\mu/g$。 令 $g=\frac{4\pi a}{m}$，$a>0$ 为 s 波散射长度（s-wave scattering length），从而得 $T=0$ 弱相互作用 BEC 的 Bogoliubov 状态方程：

> **【Bogoliubov 状态方程（$T=0$）】**
> 
> $$\mu=\frac{4\pi an}{m},\qquad p=\mathcal E=\frac{2\pi an^2}{m}.$$
>

但 MF 未给出集体激发的信息，现在再加入 $S_2$（MF approx.）：

$$
Z\simeq e^{-S_0}\int\!\mathcal D\phi^*\mathcal D\phi\;e^{-S_2[\phi^*,\phi]},
$$

$S_2$ 同上。在 FT 下可表示为

$$
S_2=\frac\beta2\sum_Q\big(\phi^*(Q)\ \ \phi(-Q)\big)\,M(Q)\begin{pmatrix}\phi(Q)\\ \phi^*(-Q)\end{pmatrix},\qquad
M(Q)=\begin{pmatrix}M_{11}(Q)&M_{12}(Q)\\ M_{21}(Q)&M_{22}(Q)\end{pmatrix},
$$

$$
M_{11}(Q)=M_{22}(-Q)=i\omega_n+\epsilon_q-\mu+2g|\psi_0|^2,\qquad M_{12}(Q)=g\psi_0^2,\qquad M_{21}(Q)=g\psi_0^{*2}.
$$

**热传播子**：

$$
D(Q)=\frac{1}{\omega_n^2+E_q^2}\begin{pmatrix}M_{22}(Q)&-M_{12}(Q)\\ -M_{21}(Q)&M_{11}(Q)\end{pmatrix},\qquad
E_q=\sqrt{(\epsilon_q-\mu+2g|\psi_0|^2)^2-g^2|\psi_0|^4}.
$$

**算符形式**：

$$
D(\tau,\vec x;\tau',\vec x')=\Big\langle T_\tau\begin{pmatrix}\hat\phi(\tau,\vec x)\hat\phi^\dagger(\tau',\vec x')&\hat\phi(\tau,\vec x)\hat\phi(\tau',\vec x')\\ \hat\phi^\dagger(\tau,\vec x)\hat\phi^\dagger(\tau',\vec x')&\hat\phi^\dagger(\tau,\vec x)\hat\phi(\tau',\vec x')\end{pmatrix}\Big\rangle .
$$

在虚时路径积分中，可以用生成泛函得到：

$$
Z[j^*,j]=\int\!\mathcal D\psi^*\mathcal D\psi\;e^{-S[j^*,j]},\qquad
D_{11}(\tau,\vec x;\tau',\vec x')=\frac{\delta^2\ln Z[j^*,j]}{\delta j(\tau,\vec x)\,\delta j^*(\tau',\vec x')}\bigg|_{j=0}.
$$

热传播子作解析延拓 $-i\omega_n\to\omega+i\epsilon$：

$$
D^R(\omega,\vec q)\sim\frac{1}{(\omega+i\epsilon)^2-E_q^2}\begin{pmatrix}M_{22}&-M_{12}\\ -M_{21}&M_{11}\end{pmatrix},
$$

对应极点 $\omega(q)=E_q=\sqrt{(\epsilon_q-\mu+2g|\psi_0|^2)^2-g^2|\psi_0|^4}$，**且为不衰减的模式**。

若 $\psi_0$ 在 MF 阶段确定，则 $g|\psi_0|^2=\mu$（事实上应结合 $S_0+S_2$ 用自洽方法确定），有

> **【Bogoliubov 激发谱】**
> 
> $$E_q=\sqrt{(\epsilon_q+\mu)^2-\mu^2}=\sqrt{\epsilon_q(\epsilon_q+2\mu)} .$$
>

小 $|\vec q|$ $\to$ 线性色散 $E_q\simeq\sqrt{\mu/m}\,|\vec q|=c|\vec q|$，$c=\sqrt{\mu/m}$； 大 $|\vec q|$ $\to$ 二次色散 $E_q\simeq\epsilon_q=\frac{q^2}{2m}$。

**Gaussian approximation.** 化学势 $\mu$ 对于二次理论（quadratic theory）仍未确定。完成路径积分：

$$
p(\mu)=p_0(\mu)+p_2(\mu),\qquad p_0=\frac{\mu^2}{2g}\ \text{（来自 MF 部分）},\qquad p_2(\mu)=\frac12\int\!\frac{d^3q}{(2\pi)^3}\,(\epsilon_q+\mu-E_q).
$$

$\mu$ 最终由粒子数守恒来确定：

$$
n=\frac{\partial p(\mu)}{\partial\mu}=\frac\mu g+\frac12\int\!\frac{d^3q}{(2\pi)^3}\Big(1-\frac{\epsilon_q}{E_q}\Big).
$$

UV 发散可用重整化消除：有 bare repulsion $g$ 与物理散射长度 $a$ 的重整化关系

$$
\frac1g=\frac{m}{4\pi a}-\int\!\frac{d^3q}{(2\pi)^3}\,\frac{1}{2\epsilon_q}
\ \Rightarrow\ n=\frac{m\mu}{4\pi a}+\frac12\int\!\frac{d^3q}{(2\pi)^3}\Big[\Big(1-\frac{\epsilon_q+\mu}{E_q}\Big)+\mu\Big(\frac{1}{E_q}-\frac{1}{\epsilon_q}\Big)\Big].
$$

从而

$$
n=\frac{m\mu}{4\pi a}-\frac{4(m\mu)^{3/2}}{3\pi^2}\qquad\Rightarrow\ \text{可用 }na^3\text{ 幂级数展开：}
$$

1.  零阶近似：$\mu(n)=4\pi an/m$；

2.  一阶近似：**Lee–Huang–Yang 修正**（Lee-Huang-Yang correction）

$$
\mu(n)=\frac{4\pi an}{m}\Big[1+\frac{32}{3\sqrt\pi}(na^3)^{1/2}\Big].
$$

### 超流费米气体（Superfluid Fermi gas）

$$
\mathcal L=\sum_{\sigma=\uparrow,\downarrow}\bar\psi_\sigma\Big(i\frac{\partial}{\partial t}+\frac{\nabla^2}{2m}\Big)\psi_\sigma-g\,\bar\psi_\uparrow\bar\psi_\downarrow\psi_\downarrow\psi_\uparrow .
$$

**重整化**：bare coupling $g$ 与物理散射长度 $a$ 的关系。**Lippmann–Schwinger 方程**（Lippmann-Schwinger Eqn.）：

$$
T_{2B}^{-1}(E)=\frac1g-B(E),
$$

$E=k^2/m$ 为质心系（C.O.M.）中的散射能量。两粒子 bubble 函数（2-particle bubble function）

$$
B(E)=\int\!\frac{d^3p}{(2\pi)^3}\,\frac{1}{E+i\epsilon-2\epsilon_p}\qquad\text{（有 UV 发散，来自相互作用）}.
$$

引入截断（cutoff）：

$$
B(E)=-\frac{m\Lambda}{2\pi^2}+\frac{m}{4\pi}\sqrt{-m(E+i\epsilon)}+O\Big(\frac1\Lambda\Big)
\ \Rightarrow\ \text{}g\text{ 应发散}\ \Rightarrow\ g=g(\Lambda).
$$

散射振幅（scattering amplitude）：

$$
f(k)=\frac{m}{4\pi}\,\frac{1}{\frac1g+\frac{m\Lambda}{2\pi^2}-\frac{m}{4\pi}\sqrt{-m(E+i\epsilon)}}
=\frac{1}{\frac{4\pi}{m}\big(\frac1g+\frac{m\Lambda}{2\pi^2}\big)+ik}.
$$

低能极限有 s 波散射振幅 $f(k)=\dfrac{1}{1/a+ik}$，对比得

$$
\frac{1}{g(\Lambda)}=\frac{m}{4\pi a}-\frac{m\Lambda}{2\pi^2}=\frac{m}{4\pi a}-\int\!\frac{d^3p}{(2\pi)^3}\,\frac{\theta(\Lambda-|\vec p|)}{2\epsilon_p}.
$$

用该关系，将 imaginary coupling const $g$ 换为物理的 $a$，并消除发散。

> **【重整化关系】**
> 
> $$\frac1g=\frac{m}{4\pi a}-\int\!\frac{d^3p}{(2\pi)^3}\,\frac{1}{2\epsilon_p}.$$
>

之后进行虚时路径积分计算：

$$
Z=\int\!\mathcal D\bar\psi_\uparrow\mathcal D\psi_\uparrow\mathcal D\bar\psi_\downarrow\mathcal D\psi_\downarrow\;\exp\{-S[\bar\psi_\sigma,\psi_\sigma]\},
$$

$$
S[\bar\psi_\sigma,\psi_\sigma]=\int_0^\beta\!d\tau\int\!d^3x\,\Big[\sum_{\sigma=\uparrow,\downarrow}\bar\psi_\sigma\Big(\frac{\partial}{\partial\tau}-\frac{\nabla^2}{2m}-\mu\Big)\psi_\sigma+g\,\bar\psi_\uparrow\bar\psi_\downarrow\psi_\downarrow\psi_\uparrow\Big].
$$

在 BCS 中，并非 $\psi_\sigma$ 场本身有非零期望值，而是复合场（composite field）

$$
\langle\psi_\downarrow\psi_\uparrow\rangle=\langle\bar\psi_\uparrow\bar\psi_\downarrow\rangle^*\neq0
$$

$\Rightarrow$ **费米子对的凝聚（condensation of fermion pairs，Cooper pair）**。

为了分解（decompose）4 体相互作用，可以用 **Hubbard–Stratonovich 变换**（Hubbard-Stratonovich transformation）：

$$
\exp\Big\{-\int\!d^4X\,g\,\bar\psi_\uparrow\bar\psi_\downarrow\psi_\downarrow\psi_\uparrow\Big\}
=\int\!\mathcal D\Phi^*\mathcal D\Phi\;\exp\Big\{\int\!d^4X\Big[\frac{|\Phi|^2}{g}\pm\big(\Phi^*\psi_\downarrow\psi_\uparrow+\Phi\bar\psi_\uparrow\bar\psi_\downarrow\big)\Big]\Big\},
$$

运动方程（equation of motion）：$\Phi(X)=g\,\psi_\downarrow(X)\psi_\uparrow(X)$，$\Phi^*(X)=g\,\bar\psi_\uparrow(X)\bar\psi_\downarrow(X)$。

利用 **Nambu–Gorkov 旋量**（Nambu-Gorkov spinor），可将公式写得更紧凑：

$$
\bar\psi(X)=\big(\bar\psi_\uparrow(X)\ \ \psi_\downarrow(X)\big),\qquad\psi(X)=\begin{pmatrix}\psi_\uparrow(X)\\ \bar\psi_\downarrow(X)\end{pmatrix}.
$$

此时

$$
Z=\int\!\mathcal D\bar\psi\,\mathcal D\psi\,\mathcal D\Phi^*\mathcal D\Phi\;\exp\{-S'[\bar\psi,\psi,\Phi^*,\Phi]\},
$$

$$
S'=\int\!d^4X\Big[-\frac{|\Phi(X)|^2}{g}+\bar\psi(X)G^{-1}(X)\psi(X)\Big],\qquad
G^{-1}(X)=\begin{pmatrix}\partial_\tau-\frac{\nabla^2}{2m}-\mu&\Phi(X)\\ \Phi^*(X)&\partial_\tau+\frac{\nabla^2}{2m}+\mu\end{pmatrix}.
$$

此时 $\bar\psi$、$\psi$ 场的路径积分为二次型，可以积掉：

$$
Z=\int\!d\Phi^*d\Phi\;\det[M_F(X,X')]\exp\Big\{\int\!d^4X\,\frac{|\Phi(X)|^2}{g}\Big\},\qquad M_F(X,X')=G^{-1}(X)\,\delta^{(4)}(X-X'),
$$

（$A=\exp(\ln A)$，$\det A=\exp(\operatorname{Tr}\ln A)$）从而

> **【配对场的有效作用量】**
> 
> $$Z=\int\!d\Phi^*d\Phi\;\exp\{-S_{\text{eff}}[\Phi^*,\Phi]\},\qquad S_{\text{eff}}=-\int\!d^4X\,\frac{|\Phi(X)|^2}{g}-\operatorname{Tr}\ln[M_F(X,X')],$$
>
> $\operatorname{Tr}$ 为泛函迹（functional trace），同时作用于 Nambu–Gorkov 空间与坐标空间。
>

### 鞍点近似 / 平均场近似（Saddle point Approximation / MF Approx.）

以上讨论均严格成立：fermionic problem $\Rightarrow$ bosonic problem，但无法解决严格求解的问题。 最简单的近似——鞍点有效作用量（saddle point effective action）：

$$
Z=\int\!\mathcal D\Phi^*\mathcal D\Phi\;\exp\{-S_{\text{eff}}[\Phi^*,\Phi]\}\simeq\exp\{-S_{\text{eff}}[\Delta^*,\Delta]\},
$$

**鞍点 $\Delta$、$\Delta^*$ 对应 $\Phi$、$\Phi^*$ 场的期望值**：$\Delta=\langle\Phi(\tau,\vec x)\rangle_\beta$，$\Delta^*=\langle\Phi^*(\tau,\vec x)\rangle_\beta$。

这等价于在对 $\bar\psi\psi$ 场积分前将配对场（pair field）换为 $\Delta$、$\Delta^*$：

$$
Z=\int\!\mathcal D\bar\psi\,\mathcal D\psi\;\exp\{-S_0\},
$$

$$
\text{MF action}:\quad S_0=\int_0^\beta\!d\tau\int\!d^3x\,\Big[-\frac{|\Delta|^2}{g}+\bar\psi(X)G_0^{-1}(X)\psi(X)\Big],
$$

$$
G_0^{-1}=\begin{pmatrix}\partial_\tau-\frac{\nabla^2}{2m}-\mu&\Delta\\ \Delta^*&\partial_\tau+\frac{\nabla^2}{2m}+\mu\end{pmatrix}.
$$

得到 MF action 后，可作路径积分。FT：

$$
\psi(\tau,\vec x)=\frac{1}{\sqrt V}\sum_{n,\vec k}e^{ik_n\tau+i\vec k\cdot\vec x}\psi_K,\qquad
\bar\psi(\tau,\vec x)=\frac{1}{\sqrt V}\sum_{n,\vec k}e^{-ik_n\tau-i\vec k\cdot\vec x}\bar\psi_K,\qquad k_n=(2n+1)\pi T,
$$

$$
S_0=-\beta V\frac{|\Delta|^2}{g}+\sum_{K,K'}\bar\psi_K D_{KK'}\psi_{K'},\qquad
\begin{cases}D_{KK'}=\beta G_0^{-1}(K)\,\delta^{(4)}_{K,K'},\\[2pt] G_0^{-1}(K)=\begin{pmatrix}ik_n+\xi_k&\Delta\\ \Delta^*&ik_n-\xi_k\end{pmatrix},\\[2pt] \xi_k=\epsilon_k-\mu,\end{cases}
$$

$$
\Rightarrow\quad G_0(K)=-\frac{1}{k_n^2+E_k^2}\begin{pmatrix}ik_n-\xi_k&-\Delta\\ -\Delta^*&ik_n+\xi_k\end{pmatrix},\qquad E_k=\sqrt{\xi_k^2+|\Delta|^2}.
$$

上式右下元按 $G_0^{-1}$ 求逆写出。作解析延拓 $-ik_n\to\omega+i\epsilon$，得极点 $\omega=\pm E_k$： 费米超流中的费米激发（fermionic excitation in fermionic superfluidity）。

**路径积分结果**（$T=0$）：

$$
\frac{\Omega_0}{V}=-\frac{|\Delta|^2}{g}+\int\!\frac{d^3k}{(2\pi)^3}\,(\xi_k-E_k).
$$

对 $|\Delta|^2$ 取极小（minimize），代入重整化关系：

$$
\frac1g=-\int\!\frac{d^3k}{(2\pi)^3}\,\frac{1}{2E_k}
\ \xrightarrow{\ \text{重整化关系}\ }\ \frac{m}{4\pi a}+\int\!\frac{d^3k}{(2\pi)^3}\Big(\frac{1}{2E_k}-\frac{1}{2\epsilon_k}\Big)=0 ,
$$

化学势由粒子数守恒确定：

$$
n=-\frac1V\frac{\partial\Omega_0}{\partial\mu}=\int\!\frac{d^3k}{(2\pi)^3}\Big(1-\frac{\xi_k}{E_k}\Big).
$$

两式联立 $\Rightarrow$ 解出 $(\Delta,\mu)$。

### 玻色激发（Bosonic Excitation）

$$
\Phi=\Delta+\phi(\tau,\vec x),\qquad\Phi^*=\Delta^*+\phi^*(\tau,\vec x),
$$

从而

$$
S_{\text{eff}}[\Phi,\Phi^*]=\underbrace{S^{(0)}}_{\beta\Omega_0}+\underbrace{S^{(1)}}_{=0}+S^{(2)}+\cdots
\quad\Rightarrow\quad Z\simeq e^{-S^{(0)}}\int\!\mathcal D\phi\,\mathcal D\phi^*\;\exp\{-S^{(2)}[\phi,\phi^*]\}.
$$

为了求出 $S^{(2)}$，可将 $\phi$、$\phi^*$ 作 FT，代入 $S_{\text{eff}}$ 找 2 阶项：

$$
\phi(\tau,\vec x)=\frac{1}{\sqrt V}\sum_{l\neq0}\sum_{\vec q\neq0}e^{iq_l\tau+i\vec q\cdot\vec x}\phi(Q),\qquad
\phi^*(\tau,\vec x)=\frac{1}{\sqrt V}\sum_{l\neq0}\sum_{\vec q\neq0}e^{-iq_l\tau-i\vec q\cdot\vec x}\phi^*(Q),
$$

$$
S_{\text{eff}}=-\beta V\frac{|\Delta|^2}{g}-\frac1g\sum_Q\phi^*(Q)\phi(Q)-\operatorname{Tr}\ln\big[\beta(G^{-1})_{KK'}\big],
$$

$$
(G^{-1})_{K,K'}=G_0^{-1}(K)\delta_{KK'}-(\Sigma_\phi)_{KK'},\qquad
(\Sigma_\phi)_{K,K'}=-\frac{1}{\sqrt V}\big[\sigma_+\phi(K-K')+\sigma_-\phi^*(K'-K)\big],
$$

$\sigma_\pm=\frac12(\sigma_1\pm i\sigma_2)$（作用于 Nambu–Gorkov 空间）。利用 Taylor 展开：

$$
\operatorname{Tr}\ln[\beta G^{-1}]=\operatorname{Tr}\ln[\beta G_0^{-1}]+\operatorname{Tr}\ln[1-G_0\Sigma_\phi]=\operatorname{Tr}\ln[\beta G_0^{-1}]-\sum_{n=1}^\infty\frac1n\operatorname{Tr}(G_0\Sigma_\phi)^n .
$$

$S^{(2)}$ 为 Gaussian 项，可写作

$$
S^{(2)}=\frac\beta2\sum_Q\big(\phi^*(Q)\ \ \phi(-Q)\big)\,M(Q)\begin{pmatrix}\phi(Q)\\ \phi^*(-Q)\end{pmatrix},\qquad
M(Q)=\begin{pmatrix}M_{11}(Q)&M_{12}(Q)\\ M_{21}(Q)&M_{22}(Q)\end{pmatrix},
$$

$$
M_{11}(Q)=M_{22}(-Q)=-\frac1g+\frac{1}{\beta V}\sum_K\big[G^0_{11}(K+Q)G^0_{22}(K)\big],
$$

$$
M_{12}(Q)=M_{21}(Q)=\frac{1}{\beta V}\sum_K\big[G^0_{12}(K+Q)G^0_{12}(K)\big].
$$

作 Matsubara 求和后

$$
\begin{aligned}
M_{11}(q_l,\vec q)&=-\frac1g-\frac1V\sum_{\vec k}\Big(\frac{u_+^2u_-^2}{iq_l+E_++E_-}-\frac{v_+^2v_-^2}{iq_l-E_+-E_-}\Big),\\
M_{12}(q_l,\vec q)&=\frac1V\sum_{\vec k}\Big(\frac{u_+v_+u_-v_-}{iq_l-E_+-E_-}-\frac{u_+v_+u_-v_-}{iq_l+E_++E_-}\Big),
\end{aligned}
$$

下标 $\pm$ 表示动量 $\vec k\pm\vec q/2$，$u_k^2=\frac12\big(1+\frac{\xi_k}{E_k}\big)$，$v_k^2=\frac12\big(1-\frac{\xi_k}{E_k}\big)$。

> **【配对涨落的热 GF 与 Goldstone 模式】**
> 
> $$D(Q)=\frac{1}{\det[M(Q)]}\begin{pmatrix}M_{22}(Q)&-M_{12}(Q)\\ -M_{21}(Q)&M_{11}(Q)\end{pmatrix},$$
>
> 极点 $\Rightarrow$ 激发：$\det[M^R(\omega(\vec q),\vec q)]=0$。
>
> **若 $\Delta$ 在 MF level 确定，则 $\det[M^R(0,\vec 0)]=0$ $\Rightarrow$ 无能隙（gapless）的 Goldstone 模式。**

## Chap 6. 热相变（Thermal Phase Transition）

## 6.1　期望值、零模与有效势（Expectation Value, Zero Mode & Effective Potential）

对于 $\phi^4$ Lagrangian，在 $m^2<0$ 时将发生相变（**SSB**）：

$$
\mathcal L[\phi]=\frac12\partial_\mu\phi\,\partial^\mu\phi-\frac12m^2\phi^2-\lambda\phi^4,\qquad S[\phi]=\int_X\mathcal L[\phi].
$$

SSB 严格定义：

$$
\langle\phi\rangle=\lim_{J\to0}\lim_{V\to\infty}\frac{\int_p\mathcal D\phi\;\phi\,\exp\{S[\phi]+\int_XJ\phi\}}{\int_p\mathcal D\phi\;\exp\{S[\phi]+\int_XJ\phi\}},
$$

先取热力学极限（thermodynamic limit），再加入极小外场。此时实标量场的 $\mathbb Z_2$ 对称性发生 SSB。

但用上述定义基本无法计算，而即使 $\lambda$ 很小，也无法微扰求解 $\Rightarrow$ 要求用非微扰（non-perturbative）的方式求解。

假设已发生 SSB：

$$
\phi(X)=v+\sigma(X),\qquad\sigma\ \text{为量子涨落（quantum fluctuation），没有零模}.
$$

此时

$$
\begin{aligned}
\mathcal L[\sigma]&=\frac12\partial_\mu(v+\sigma)\,\partial^\mu(v+\sigma)-\frac12m^2(v+\sigma)^2-\lambda(v+\sigma)^4\\
&=\frac12\partial_\mu\sigma\,\partial^\mu\sigma-\frac12(m^2+12\lambda v^2)\sigma^2-4\lambda v\sigma^3-\lambda\sigma^4\underbrace{-(m^2+4\lambda v^2)v\sigma}_{\text{线性项，积分后为 0}}-U(v),
\end{aligned}
$$

树图势（tree-level potential）：$U(v)=\frac12m^2v^2+\lambda v^4$。

Fourier 变换：

$$
\phi(X)=\sqrt{\frac\beta V}\sum_Ke^{-iK\cdot X}\phi_K,\qquad\sigma(X)=\sqrt{\frac\beta V}\sum_{K\neq0}e^{-iK\cdot X}\sigma_K
\quad\Rightarrow\quad\sigma_K=\phi_K,\quad v=\sqrt{\frac\beta V}\,\phi_0 .
$$

$$
\int_p\mathcal D\phi\ \to\ \int_{-\infty}^{+\infty}\!d\phi_0\prod_{K\neq0}\int_{-\infty}^{+\infty}\!d\operatorname{Re}\phi_K\int_{-\infty}^{+\infty}\!d\operatorname{Im}\phi_K ,
$$

$$
Z=\int_{-\infty}^{+\infty}\!d\phi_0\Big(\prod_{K\neq0}\int_{-\infty}^{+\infty}\!d\operatorname{Re}\phi_K\int_{-\infty}^{+\infty}\!d\operatorname{Im}\phi_K\;\exp\{S[\phi]\}\Big)
=\sqrt{VT}\int_{-\infty}^{+\infty}\!d\varphi\;\exp\Big[-\frac VT\mathcal V_{\text{eff}}(\varphi)\Big],
$$

> **【有效势】**
> 
> $$\begin{aligned} \exp\Big[-\frac VT\mathcal V_{\text{eff}}(\varphi)\Big]&\equiv\prod_{K\neq0}\int_{-\infty}^{+\infty}\!d\operatorname{Re}\sigma_K\int_{-\infty}^{+\infty}\!d\operatorname{Im}\sigma_K\;\exp\{S[\varphi+\sigma]\},\\ \mathcal V_{\text{eff}}(\varphi)&\equiv-\frac TV\ln\Big[\prod_{K\neq0}\int\!d\operatorname{Re}\sigma_K\int\!d\operatorname{Im}\sigma_K\;\exp\{S[\varphi+\sigma]\}\Big]\equiv-\frac TV\ln\int\!\mathcal D\sigma\;e^{S[\varphi+\sigma]} . \end{aligned}$$
>

$\mathcal V_{\text{eff}}$ 为**有效势**（effective potential），利用 **Laplace 方法**（Laplace method）：

若 $f(x_0)=\min_{x\in(a,b)}f(x)$ 且 $f''(x_0)>0$，则

$$
\lim_{n\to\infty}\frac{\int_a^b\exp[-nf(x)]}{\exp[-nf(x_0)]\sqrt{\frac{2\pi}{nf''(x_0)}}}=1,
$$

即 $n\to\infty$ 时有 $\int_a^b\exp(-nf(x))\simeq\exp(-nf(x_0))\sqrt{2\pi/(nf''(x_0))}$。

![图 2](/posts/finite-temperature-qft-note-9/fig_2.png)

对于 $Z$（$\mathbb Z_2$ 对称性：$\mathcal V_{\text{eff}}(\varphi)=\mathcal V_{\text{eff}}(-\varphi)$）：

$$
Z=\sqrt{VT}\int_{-\infty}^{+\infty}\!d\varphi\;\exp\Big(-\frac VT\mathcal V_{\text{eff}}\Big)=2\sqrt{VT}\int_0^\infty\!d\varphi\;\exp\Big(-\frac VT\mathcal V_{\text{eff}}(\varphi)\Big),
$$

$V\to\infty$ 时

$$
Z=\sqrt{\frac{8\pi T^2}{\mathcal V''_{\text{eff}}(\bar\varphi)}}\;\exp\Big[-\frac VT\mathcal V_{\text{eff}}(\bar\varphi)\Big],\qquad\bar\varphi>0\ \text{为极小点（minimum）}.
$$

热力学势 / 自由能密度（thermodynamical potential / free energy density）：

$$
f(T)\equiv-\lim_{V\to\infty}\frac TV\ln Z=\mathcal V_{\text{eff}}(\bar\varphi)\qquad\text{（常数项因 }V\to\infty\text{ 而趋于 0）}.
$$

$\bar\varphi$ 也与 $T$ 有关 $\Rightarrow$ $\bar\varphi\equiv\bar\varphi(T)$；$\mathcal V_{\text{eff}}$ 的形式也与 $T$ 有关 $\Rightarrow$ $\mathcal V_{\text{eff}}(\varphi)\equiv\mathcal V_{\text{eff}}(\varphi;T)$。从而 $f(T)=\mathcal V_{\text{eff}}(\bar\varphi(T);T)$，

$$
\frac{df}{dT}=\underbrace{\frac{\partial\mathcal V_{\text{eff}}(\varphi;T)}{\partial\varphi}\Big|_{\varphi=\bar\varphi}}_{=0\ (\bar\varphi\ \text{为}\ \mathcal V_{\text{eff}}\ \text{minimum})}\frac{d\bar\varphi(T)}{dT}+\frac{\partial\mathcal V_{\text{eff}}(\varphi;T)}{\partial T}\Big|_{\varphi=\bar\varphi}
\quad\Rightarrow\quad\frac{df}{dT}=\frac{\partial\mathcal V_{\text{eff}}(\varphi;T)}{\partial T}\Big|_{\varphi=\bar\varphi},
$$

$\Rightarrow$ $\mathcal V_{\text{eff}}$ 完全反映相变性质。 $\mathcal V_{\text{eff}}\equiv-\frac TV\ln\int\mathcal D\sigma\,e^{S[\varphi+\sigma]}$ 可认为是解析的。

- **1 级相变**：$\frac{df(T)}{dT}$ 发生跳变 $\Rightarrow$ $\bar\varphi(T)$（序参量）发生跳变。

- **2 级相变**：$\frac{d^2f(T)}{dT^2}$ 发生跳变。

$$
\frac{d^2f(T)}{dT^2}=\frac{\partial^2\mathcal V_{\text{eff}}(\varphi;T)}{\partial T^2}\Big|_{\varphi=\bar\varphi}+\frac{\partial^2\mathcal V_{\text{eff}}(\varphi;T)}{\partial\varphi\,\partial T}\Big|_{\varphi=\bar\varphi}\frac{d\bar\varphi(T)}{dT},
$$

$\Rightarrow$ 由于假设 $\mathcal V_{\text{eff}}$ 解析，$\frac{d\bar\varphi(T)}{dT}$ 发生跳变，而 $\bar\varphi(T)$ 连续。

**临界指数**：

$$
\bar\varphi(T)\sim|T-T_c|^\beta,\quad T\to T_c^-;\qquad\chi(T)=\frac{\partial\bar\varphi(T)}{\partial j}\Big|_{j=0}\sim|T-T_c|^{-\gamma},\quad T\to T_c^- .
$$

综上，$\mathcal V_{\text{eff}}\equiv-\frac TV\ln\int d\sigma\,e^{S[\varphi+\sigma]}$ 的求解完全确定系统的相变信息。可用近似方法：

1.  **Landau 理论**：假设 $\mathcal V_{\text{eff}}$ 的形式为 $\mathcal V_{\text{eff}}(\varphi;T)=\mathcal V_0+\frac{r(T)}{2}\varphi^2+\frac u4\varphi^4$，$r(T)\propto T-T_c$，从而可计算 $\beta=\frac12$。

2.  $\mathcal V_{\text{eff}}$ 可按 $\lambda$ 阶数展开：最低阶 $\Rightarrow$ 经典势（classical potential）；高阶项 $\Rightarrow$ 量子修正（quantum correction）。

### $\mathcal V_{\text{eff}}$ 的计算

$$
\mathcal L[\sigma;\varphi]=\frac12\partial_\mu\sigma\,\partial^\mu\sigma-\frac12M^2(\varphi)\sigma^2-4\lambda\varphi\sigma^3-\lambda\sigma^4-U(\varphi)=\mathcal L_0+\mathcal L_I-U(\varphi),
$$

$\mathcal L_0$ 为自由部分，$\mathcal L_I$ 为相互作用部分；$M^2(\varphi)=m^2+12\lambda\varphi^2$，树图势 $U(\varphi)=\frac12m^2\varphi^2+\lambda\varphi^4$。

$$
\Rightarrow\quad\mathcal V_{\text{eff}}(\varphi)=U(\varphi)-\frac TV\ln\Big[\int\!\mathcal D\sigma\;e^{S_0[\sigma]+S_I[\sigma]}\Big].
$$

可以用 $S_0[\sigma]$ 作为自由理论展开，但 $M^2$ 中有 $\lambda$ 依赖。作 $\lambda$ 的展开：

$$
\mathcal V_{\text{eff}}(\varphi)=\underbrace{\mathcal V^{(0)}_{\text{eff}}(\varphi)}_{U(\varphi),\ \text{classical potential}}+\underbrace{\mathcal V^{(1)}_{\text{eff}}(\varphi)}_{-\frac TV\ln[\int\mathcal D\sigma\,e^{S_0[\sigma]}],\ \text{one-loop correction}}+\mathcal V^{(2)}_{\text{eff}}(\varphi)+\cdots
$$

$S_0[\sigma]$ 为 Gaussian 型，可严格求解：

$$
\mathcal V^{(1)}_{\text{eff}}(\varphi)=\frac12\frac TV\ln\det\nolimits_K\Big(\frac{D_0^{-1}}{T^2}\Big)=\frac12\frac TV\sum_K\ln\Big[\frac{D_0^{-1}(K)}{T^2}\Big],\qquad D_0(K)=\frac{1}{\omega_n^2+k^2+M^2(\varphi)} .
$$

作 Matsubara 求和并将 $\sum_{\vec k}$ 换为积分：

> **【单圈有效势】**
> 
> $$\mathcal V^{(1)}_{\text{eff}}(\varphi)=\int\!\frac{d^3k}{(2\pi)^3}\Big[\frac{E_k}{2}+T\ln\big(1-e^{-E_k/T}\big)\Big],\qquad E_k=\sqrt{k^2+M^2(\varphi)} .$$
>

$E_k$ 中有 $\varphi$ 依赖，从而 $\int\frac{d^3k}{(2\pi)^3}\frac{E_k}{2}$ 的发散真空项不能直接舍弃，**应谨慎作重整化**。

之后的项：

$$
\sum_{n=2}^\infty\mathcal V^{(n)}_{\text{eff}}(\varphi)=-\frac TV\big\langle e^{S_I}-1\big\rangle_{0,\ \text{connected \& 1PI}}=-\frac TV\sum_{n=1}^\infty\frac{1}{n!}\big\langle S_I^n\big\rangle_{0,\ \text{connected \& 1PI}} .
$$

### $O(N)$ 线性 $\sigma$ 模型

实标量场仅有 $\mathbb Z_2$ 对称性。对于 **$O(N)$ 线性 $\sigma$ 模型**（$O(N)$ linear sigma model）：

$$
\boldsymbol\phi^T(X)=(\phi_1(X),\dots,\phi_N(X)),\qquad\mathcal L=\frac12\partial_\mu\boldsymbol\phi^T\partial^\mu\boldsymbol\phi-\frac12m^2\boldsymbol\phi^T\boldsymbol\phi-\lambda(\boldsymbol\phi^T\boldsymbol\phi)^2 .
$$

任取 $R_{ij}\in O(N)$，$\boldsymbol\phi\to R\boldsymbol\phi$，$\mathcal L$ 不变，从而有 $O(N)$ 对称性。 $m^2<0$ 时也有 SSB，由 $O(N)$ 对称性，不妨令

$$
\boldsymbol v^T=(0,0,\dots,v),\qquad\boldsymbol\phi^T=(\pi_1,\pi_2,\dots,v+\sigma).
$$

从而 $O(N)\to O(N-1)$，同时出现 $n_G$ 个 Goldstone 模式：

$$
n_G=\#\ \text{of broken generators}=\frac{N(N-1)}{2}-\frac{(N-1)(N-2)}{2}=N-1 .
$$

也可类似实标量场进行分析。

## 6.2　单粒子不可约形式（One-Particle-Irreducible Formalism）

除了 $\mathcal V_{\text{eff}}(\varphi)\equiv-\frac TV\ln\big[\int\mathcal D\sigma\,e^{S[\varphi+\sigma]}\big]$，1PI formalism 给出**等价的引入有效势的方法**。

**回顾生成泛函 $Z[J]$**：

$$
Z[J]\equiv\int\!\mathcal D\phi\;\exp\Big\{S[\phi]+\int_XJ(X)\phi(X)\Big\},\qquad
\langle\phi(X_1)\cdots\phi(X_n)\rangle=\frac1Z\frac{\delta^nZ[J]}{\delta J(X_1)\cdots\delta J(X_n)}\bigg|_{J=0}.
$$

连通生成泛函（connected generating functional）$W[J]\equiv\ln Z[J]$：

$$
\langle\phi(X_1)\cdots\phi(X_n)\rangle_{\text{conn}}=\frac{\delta^nW[J]}{\delta J(X_1)\cdots\delta J(X_n)}\bigg|_{J=0}.
$$

定义 $\varphi(X)\equiv\dfrac{\delta W[J]}{\delta J(X)}=\langle\phi(X)\rangle_J$，作 **Legendre 变换**（Legendre transformation）：

> **【1PI 有效作用量】**
> 
> $$\Gamma[\varphi]\equiv W[J]-\int_XJ(X)\frac{\delta W[J]}{\delta J(X)}=W[J]-\int_XJ(X)\varphi(X).$$
>

将 $W[J]$ 的变量从 $J$ 变为 $\varphi(X)$，而原来的 $J$ 变为 $\varphi$ 的泛函 $J=J[\varphi]$，具体由 $\varphi=\delta W/\delta J$ 这一关系定义：已知 $W[J]$，可用 $\varphi(X)$ 解出 $J(X)$。

$$
\begin{aligned}
\frac{\delta\Gamma[\varphi]}{\delta\varphi(X)}&=\frac{\delta W[J]}{\delta\varphi(X)}-\int_Y\frac{\delta J(Y)}{\delta\varphi(X)}\varphi(Y)-\int_YJ(Y)\frac{\delta\varphi(Y)}{\delta\varphi(X)},\\
\frac{\delta W[J]}{\delta\varphi(X)}&=\int_Y\frac{\delta W[J]}{\delta J(Y)}\frac{\delta J(Y)}{\delta\varphi(X)}=\int_Y\varphi(Y)\frac{\delta J(Y)}{\delta\varphi(X)},\qquad
\frac{\delta\varphi(Y)}{\delta\varphi(X)}=\delta^{(4)}(X-Y),
\end{aligned}
$$

从而

$$
\frac{\delta\Gamma[\varphi]}{\delta\varphi(X)}=-J(X).
$$

外场 $J\to0$ 时有 $\dfrac{\delta\Gamma[\varphi]}{\delta\varphi(X)}=0$（stable state），则 $\Gamma[\varphi]$ 为与 $\varphi$ 场相关的一个作用量： (1) $\varphi(X)=\varphi$ 与 $X$ 无关；(2) $\varphi(X)$ 与 $X$ 有关，例如孤子（soliton）。 与 6.1 不同：6.1 我们直接假定有一个与 $X$ 无关的零模，此处 $\varphi$ 可以有 $X$ 依赖。

对于 (1) $\varphi(X)=\varphi$，可以定义有效势

$$
\Gamma[\varphi]=-\int_X\mathcal V_{\text{eff}}(\varphi)=-\frac VT\mathcal V_{\text{eff}}(\varphi)\qquad\text{（}\delta\Gamma/\delta\varphi=0\text{ 对应极值条件）},
$$

$$
\Gamma[\bar\varphi]=W[0]=\ln Z[0],\qquad\mathcal V_{\text{eff}}(\bar\varphi)=-\frac TV\ln Z[0]\equiv f(T)\quad(J=0).
$$

**由 6.1 对 $\mathcal V_{\text{eff}}$ 的讨论，此极值为 global minimum，从而与 6.1 的讨论等价。**

### $\Gamma[\varphi]$ 作为生成泛函（$\Gamma[\varphi]$ as generating functional）

$$
\frac{\delta^n\Gamma[\varphi]}{\delta\varphi(X_1)\cdots\delta\varphi(X_n)}\bigg|_{\varphi=\bar\varphi}=\langle\phi(X_1)\cdots\phi(X_n)\rangle_{\text{1PI}} .
$$

定义 **1PI $n$ 点顶角函数**（1PI $n$-point vertex functions）：

$$
\Gamma^{(n)}(X_1,X_2,\dots,X_n)\equiv\frac{\delta^n\Gamma[\varphi]}{\delta\varphi(X_1)\delta\varphi(X_2)\cdots\delta\varphi(X_n)},
$$

$$
\bar\Gamma^{(n)}(X_1,X_2,\dots,X_n)\equiv\frac{\delta^n\Gamma[\varphi]}{\delta\varphi(X_1)\delta\varphi(X_2)\cdots\delta\varphi(X_n)}\bigg|_{\varphi=\bar\varphi}.
$$

连通 $n$ 点 GF（connected $n$-point GF）：

$$
G^{(n)}(X_1,X_2,\dots,X_n)\equiv\frac{\delta^nW[J]}{\delta J(X_1)\delta J(X_2)\cdots\delta J(X_n)},
$$

$$
\bar G^{(n)}(X_1,X_2,\dots,X_n)\equiv\frac{\delta^nW[J]}{\delta J(X_1)\delta J(X_2)\cdots\delta J(X_n)}\bigg|_{J=0}.
$$

利用 $\Gamma^{(n)}$，有效作用量可用 $\varphi(X)$ 展开（在 $\varphi=0$ 附近展开）：

$$
\Gamma[\varphi]=\sum_{n=1}^\infty\frac{1}{n!}\int_{X_1,\dots,X_n}\Gamma^{(n)}(X_1,\dots,X_n)\,\varphi(X_1)\cdots\varphi(X_n)\qquad\text{（}n=0\text{ 项为无关常数）}.
$$

也可以在 $\bar\varphi$ 附近展开，令 $\Delta\varphi(X)\equiv\varphi(X)-\bar\varphi$：

$$
\Gamma[\varphi]=\Gamma[\bar\varphi]+\sum_{n=1}^\infty\frac{1}{n!}\int_{X_1\cdots X_n}\bar\Gamma^{(n)}(X_1,\dots,X_n)\,\Delta\varphi(X_1)\cdots\Delta\varphi(X_n).
$$

**现在逐阶检查 $\Gamma[\varphi]$ 的泛函导数。**

$$
\Gamma^{(1)}(X)=\frac{\delta\Gamma[\varphi]}{\delta\varphi(X)}=-J(X),
$$

$$
\begin{aligned}
\frac{\delta\Gamma^{(1)}(X)}{\delta J(Y)}=-\delta^{(4)}(X-Y)&=\frac{\delta}{\delta J(Y)}\Big(\frac{\delta\Gamma[\varphi]}{\delta\varphi(X)}\Big)
\overset{\text{chain rule}}{=}\int_Z\frac{\delta\varphi(Z)}{\delta J(Y)}\frac{\delta^2\Gamma[\varphi]}{\delta\varphi(Z)\delta\varphi(X)}\\
&=\int_Z\frac{\delta^2W[J]}{\delta J(Y)\delta J(Z)}\frac{\delta^2\Gamma[\varphi]}{\delta\varphi(Z)\delta\varphi(X)}=\int_ZG^{(2)}(Y,Z)\,\Gamma^{(2)}(Z,X),
\end{aligned}
$$

> **【$G^{(2)}$ 与 $\Gamma^{(2)}$ 互逆】**
> 
> $$\int_ZG^{(2)}(Y,Z)\,\Gamma^{(2)}(Z,X)=-\delta^{(4)}(X-Y).$$
>

$J=0$ 时 $D(X,Y)=\bar G^{(2)}(X,Y)\equiv G^{(2)}(X,Y)|_{J=0}$，从而 $\Gamma^{(2)}$ 为 full propagator 的逆（with factor $-1$）：

$$
\Gamma^{(2)}(X,Y)\big|_{\varphi=\bar\varphi}\equiv\bar\Gamma^{(2)}(X,Y)=-D^{-1}(X,Y)\qquad\text{（无外场，对应 }\varphi=\bar\varphi\text{ 的基态）}.
$$

又由

$$
\begin{aligned}
D^{-1}(X,Y)&=D_0^{-1}(X,Y)+\Pi(X,Y)=-\bar\Gamma^{(2)}(X,Y)=D_0^{-1}[1+D_0\Pi],\\
\Rightarrow\ D&=[1+D_0\Pi]^{-1}D_0=D_0-D_0\Pi D_0+D_0\Pi D_0\Pi D_0-\cdots,
\end{aligned}
$$

其中

$$
\bar\Gamma^{(2)}=\frac{\delta^2\Gamma[\varphi]}{\delta\varphi(X_1)\delta\varphi(X_2)}\bigg|_{\varphi=\bar\varphi}=\langle\phi(X_1)\phi(X_2)\rangle_{\text{1PI}},
$$

![图 3](/posts/finite-temperature-qft-note-9/fig_3.png)

$-\bar\Gamma^{(2)}=D_0^{-1}+\Pi$，即将 $D_0^{-1}(X,Y)$ 去掉后，$\bar\Gamma^{(2)}$ 等价于 1PI 的自能 $\Pi$。

由 $\int_ZG^{(2)}(Y,Z)\Gamma^{(2)}(Z,X)=-\delta^{(4)}(X-Y)$：

![图 4](/posts/finite-temperature-qft-note-9/fig_4.png)

$$
\Downarrow\qquad \int_{Z,X}G^{(2)}(Y,Z)\,\Gamma^{(2)}(Z,X)\,G^{(2)}(X,U)=-G^{(2)}(Y,U)
$$

![图 5](/posts/finite-temperature-qft-note-9/fig_5.png)

从而 $\Gamma^{(2)}$ 为去掉了 2 条 full propagator 的连通 2 点关联函数（connected 2-point correlation function with 2 full propagators removed）。

**$n=3$ 情形**：对 $G^{(2)}$ 作泛函导数。

$$
G^{(3)}(V,Y,U)=\frac{\delta^3W[J]}{\delta J(V)\delta J(Y)\delta J(U)}=\frac{\delta}{\delta J(V)}G^{(2)}(Y,U),
$$

链式法则（chain rule）：

$$
\frac{\delta}{\delta J(V)}=\int_W\frac{\delta\varphi(W)}{\delta J(V)}\frac{\delta}{\delta\varphi(W)}=\int_W\frac{\delta^2W[J]}{\delta J(V)\delta J(W)}\frac{\delta}{\delta\varphi(W)}=\int_WG^{(2)}(V,W)\frac{\delta}{\delta\varphi(W)}.
$$

将 $\frac{\delta}{\delta J(V)}$ 作用于上面的 $-\int G^{(2)}\Gamma^{(2)}G^{(2)}=G^{(2)}$（$\frac{\delta}{\delta J(V)}$ 分别作用于两个 $G^{(2)}$，$\int_WG^{(2)}(V,W)\frac{\delta}{\delta\varphi(W)}$ 作用于 $\Gamma^{(2)}$）：

$$
\begin{aligned}
\frac{\delta}{\delta J(V)}G^{(2)}(Y,U)&=G^{(3)}(V,Y,U)\\
&=\int_WG^{(2)}(V,W)\frac{\delta}{\delta\varphi(W)}\Big[-\int_{Z,X}G^{(2)}(Y,Z)\Gamma^{(2)}(Z,X)G^{(2)}(X,U)\Big]\\
&=-\int_{Z,X}\Big[G^{(3)}(V,Y,Z)\underbrace{\Gamma^{(2)}(Z,X)G^{(2)}(X,U)}_{-\delta(Z-U)}\\
&\hspace{5.4em}+G^{(2)}(Y,Z)\int_WG^{(2)}(V,W)\,\Gamma^{(3)}(W,Z,X)\,G^{(2)}(X,U)\\
&\hspace{5.4em}+\underbrace{G^{(2)}(Y,Z)\Gamma^{(2)}(Z,X)}_{-\delta(Y-X)}G^{(3)}(V,X,U)\Big]\\
&=2G^{(3)}(V,Y,U)\\&\quad-\int_{Z,X}G^{(2)}(Y,Z)\int_WG^{(2)}(V,W)\,\Gamma^{(3)}(W,Z,X)\,G^{(2)}(X,U),
\end{aligned}
$$

> **【$n=3$】**
> 
> $$G^{(3)}(V,Y,U)=\int_{X,W,Z}G^{(2)}(V,W)\,G^{(2)}(Y,Z)\,\Gamma^{(3)}(W,Z,X)\,G^{(2)}(X,U).$$
>

![图 6](/posts/finite-temperature-qft-note-9/fig_6.png)

从而 $\bar\Gamma^{(3)}$ 为去掉了全部 3 条 full propagator 的连通 3 点关联函数（connected 3-point correlation function with all 3 full propagators removed）。

**$n=4$ 的图**：

![图 7](/posts/finite-temperature-qft-note-9/fig_7.png)

或者仅保留 $G^{(2)}$，将 $G^{(3)}$ 用 $\Gamma^{(3)}$ 和 $G^{(2)}$ 表示（深色大圆为 $\Gamma^{(3)}$、$\Gamma^{(4)}$，浅色小圆为 full propagator）：

![图 8](/posts/finite-temperature-qft-note-9/fig_8.png)

可换到动量空间，对每个外腿（external leg）作 FT：

$$
\Gamma^{(n)}(X_1,\dots,X_n)=\frac TV\sum_{K_1}\cdots\frac TV\sum_{K_n}e^{i(K_1\cdot X_1+\cdots+K_n\cdot X_n)}\,\tilde\Gamma^{(n)}(K_1,\dots,K_n)\times\frac VT\,\delta^{(4)}_{K_1+\cdots+K_n} .
$$

对于均匀场（uniform field，仅有零模），有

$$
\Gamma[\varphi]=\frac VT\sum_{n=1}^\infty\frac{1}{n!}\tilde\Gamma^{(n)}(0,\dots,0)\,\varphi^n .
$$

由于 $\Gamma^{(1)}(X)=-J(X)$，对于无外场 $J=0$ 的情形，可去掉 $n=1$ 项：

> **【有效势的 1PI 展开】**
> 
> $$\mathcal V_{\text{eff}}(\varphi)=-\sum_{n=2}^\infty\frac{1}{n!}\tilde\Gamma^{(n)}(0,\dots,0)\,\varphi^n .$$
>

## 参考文献

1.  何联毅（Lianyi He）. Finite Temperature Field Theory（课程录像）. 清华大学; bilibili BV12b4y1t7Sg.
