---
title: "😄冷原子物理Note(2)｜相互作用玻色子体系"
date: 2021-12-03T14:35:30+08:00
draft: false
math: true
tags: ["Cold Atoms", "AMO Physics", "Condensed Matter", "Handwritten Notes"]
categories: ["Physics Notes"]
---

继续更新清华高研院翟荟老师的**冷原子物理**课程笔记。本次更新为笔记的第二部分：相互作用的玻色子体系。

<!--more-->

这是本课程第一次开始正式研究多体系统。本章内容主要包括：近独立/相互作用玻色子体系的玻色-爱因斯坦凝聚、BEC下多体密度矩阵和波函数的描述、低能激发的Hydrodynamic Theory、弱相互作用下Bogoliubov-de Gennes Hamiltonian的Perturbative Approach（Bogoliubov Theory）、以及Phase Coherence。

总之上完除了大受震撼，还不得不感叹高研院的教室太催眠了😵‍💫（bushi

上一part内容放在这里～有兴趣交流的朋友或者**有兴趣ddw的dl**请不吝赐教！！！

[冷原子物理Note(1)｜单原子光谱 & 二体问题]({{< relref "/posts/Cold-Atom-Note-1.md" >}})

**手写原稿 PDF：**[coldatom_02_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/coldatom_02/coldatom_02_handwritten.pdf)

**LaTeX 排版 PDF：**[coldatom_02_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/coldatom_02/coldatom_02_latex.pdf)

> 原文发表于知乎：<https://zhuanlan.zhihu.com/p/440803750>

---

## 1　重整化（接 Note 1 的发散问题）

对真实的 $V(r)$ 作 Fourier 变换得 $V(k)$：$pr\ll1$ 时近似为常数，$pr\gg1$ 时衰减。

![图 1](/posts/cold-atom-note-2/fig_1.png)

cut-off energy scale，which doesn’t exist in $\delta$-potential。

**Paradox.** 想要 neglect $r< r_0$ 的 potential detail，但又需要 $V(r< r_0)$ 内 cut-off energy scale 一类的细节。

**Solution.** 把发散部分单独分出来：

$$
T_2(E)=\frac{1}{\frac1g-\frac1V\sum_p\frac{1}{E-\frac{\hbar^2p^2}{2\bar m}}}
\longrightarrow
\frac{1}{\Big(\frac1g+\frac1V\sum_p\frac{1}{\frac{\hbar^2p^2}{2\bar m}}\Big)-\frac1V\Big(\sum_p\frac{1}{E-\frac{\hbar^2p^2}{2\bar m}}+\sum_p\frac{1}{\frac{\hbar^2p^2}{2\bar m}}\Big)} .
$$

后一个括号收敛：

$$
\frac1V\Big(\sum_p\frac{1}{E-\frac{\hbar^2p^2}{2\bar m}}+\sum_p\frac{1}{\frac{\hbar^2p^2}{2\bar m}}\Big)=\frac{4\pi}{(2\pi)^3}\int_0^\infty p^2dp\Big(\frac{1}{E-\frac{\hbar^2p^2}{2\bar m}}+\frac{1}{\frac{\hbar^2p^2}{2\bar m}}\Big)=-\frac{ikm}{4\pi\hbar^2}.
$$

$$
\Rightarrow\ T_2(E)=\frac{1}{\Big(\frac1g+\frac1V\sum_p\frac{1}{\frac{\hbar^2p^2}{2\bar m}}\Big)+\frac{ikm}{4\pi\hbar^2}}
=\frac{1}{\frac{m}{4\pi\hbar^2}\frac1{a_s}+ik\frac{m}{4\pi\hbar^2}}.
$$

散射振幅 $f=-\frac{m}{4\pi\hbar^2}T_2$。

> <strong>【</strong>重整化<strong>（renormalization）】</strong>
>
> then we need
> 
> $$\frac{m}{4\pi\hbar^2a_s}=\frac1g+\frac1V\sum_p\frac{1}{\frac{\hbar^2p^2}{m}} .$$
>
> 我们放弃认为 $g$ 是一个 physical parameter，而以 $a_s$ 为 physical parameter。
>

![图 2](/posts/cold-atom-note-2/fig_2.png)

## 2　BEC

2021-10-06

**BE 分布.** $k$ 态的占据粒子数

$$
n_k=\frac{1}{e^{(\varepsilon_k-\mu)/k_BT}-1}.
$$

**热力学极限.** $N\to\infty$，$V\to\infty$，$n=N/V$ fixed，$\dfrac{n_k}{N}\to0$：每个 $k$ 态的占据数与总粒子数相比，总是 $\to0$。

**化学势** $\mu$ 由总粒子数 $N$ 确定。

![图 3](/posts/cold-atom-note-2/fig_3.png)

$\mu=0$ 时 $n_k=\dfrac{1}{e^{\varepsilon_k/k_BT}-1}$，分母可以趋于 0，从而 $n_k\to\infty$，破坏 $n_k/N\to0$ 的条件；所以须分母 $>0$。我们对 $T_c$ 感兴趣。

**找 $T_c$ 使 $\mu(T_c)=0$.** 总粒子数守恒：

$$
\begin{aligned}
N&=\sum_k\frac{1}{e^{\varepsilon_k/k_BT_c}-1}=\frac{4\pi V}{(2\pi)^3}\int\frac{k^2dk}{e^{\hbar^2k^2/2mk_BT_c}-1},\\
\frac1{d^3}\sim n&=\frac{4\pi}{(2\pi)^3}\Big(\frac{\sqrt{2mk_BT_c}}{\hbar}\Big)^3\underbrace{\int\frac{k'^2dk'}{e^{k'^2}-1}}_{C\ \text{（3d 情况下不发散）}} .
\end{aligned}
$$

从而得到 $T_c\propto n^{2/3}$（free bosonic gas）：$n\nearrow\ T_c\nearrow$。

> **【BEC 转变】**
>
> $\mu(T_c)=0$，即 $\lambda_T\sim d$ 时，亦即 Bose 气体简并强烈时。

此时 $N=\int_0^\infty n_kd^3k$ 在 $\vec k=0$ 附近不再准连续！

$T< T_c$ 时 $\mu(T)$ 也不应 $>0$，否则 $n_{k=0}<0$！从而 $T< T_c$ 时 $\mu(T)=0$：

$$
N=N_0+\sum_k\frac{1}{e^{\varepsilon_k/k_BT}-1},\qquad
\underbrace{\frac NV}_{\text{finite}}=\underbrace{\frac{N_0}{V}}_{\text{finite（热力学极限下）}}+\frac1{(2\pi)^3}\int_{\vec k\neq0}\frac{d^3k}{e^{\varepsilon_k/k_BT}-1}.
$$

macro-occupation（宏观占据）：作为 BEC 的定义。

## 2.1　Mode 与占据数的定义

**单粒子密度矩阵**（single-particle density matrix）：

$$
\begin{aligned}
\rho(\vec r,\vec r')&=N\sum_sp_s\int d^3r_2\cdots d^3r_N\,\Psi_s^*(\vec r,\vec r_2,\dots)\Psi_s(\vec r',\vec r_2,\dots)\\
&=\langle\hat\Psi^\dagger(\vec r)\hat\Psi(\vec r')\rangle\qquad\text{（2nd quantization）}.
\end{aligned}
$$

本征值分解（对角化）：

$$
\rho(\vec r,\vec r')=\sum_iN_i\,\phi_i^*(\vec r)\phi_i(\vec r'),\qquad N_i\ \text{占据数},\ \phi_i\ \text{mode},
$$

与系统 interacting / non-interacting 无关，从而良好定义了 mode & occupation number。

> **【BEC 的定义（热力学极限 $N\to\infty$）】**
>
> - 若对所有 $i$，$\lim_{N\to\infty}N_i/N=0$：normal mode；
>
> - 若只对一个 $i$，$\lim_{N\to\infty}N_i/N\neq0$：**简单 BEC**（simple BEC）；
>
> - 若对多于一个 $i$，$\lim_{N\to\infty}N_i/N\neq0$：**碎片化 BEC**（fragmented BEC）。

实验：laser cooling / evaporative cooling；time-of-flight method $\Rightarrow$ momentum distribution。

**Approx.** 剔除非宏观占据态在 $\hat\rho$ 中的贡献：$\rho(\vec r,\vec r')\simeq N_0\phi_0^*(\vec r)\phi_0(\vec r')$。

**Inverse question.** 已知宏观占据，求态 $\Psi(\vec r_1,\dots,\vec r_N)$。

1.  Simplest：直积态（pure state）

$$
\Psi(\vec r_1,\dots,\vec r_N)=\prod_{i=1}^N\phi_0(\vec r_i),
$$

then we can reproduce $\rho(\vec r,\vec r')\simeq N\phi_0^*(\vec r)\phi_0(\vec r')\approx N_0\phi_0^*(\vec r)\phi_0(\vec r')$。

2.  **相干态**（coherent state）：$|\alpha\rangle=e^{\alpha a^\dagger}|0\rangle$，$a|\alpha\rangle=\alpha|\alpha\rangle$。 相当于基态的平移（for SHO，仍为高斯波包）。

We want $\hat\Psi(\vec r)|\alpha\rangle=\sqrt N\phi_0(\vec r)|\alpha\rangle$，then $\langle\hat\Psi^\dagger(\vec r)\hat\Psi(\vec r')\rangle=N\phi_0^*(\vec r)\phi_0(\vec r')$，reproduce。Thus

$$
{}|\alpha\rangle=e^{\int d^3r\sqrt N\phi_0(\vec r)\hat\Psi^\dagger(\vec r)}|0\rangle,
$$

使得各点均为相干态（2nd quantization 中 $\vec r$ 是指标）。

两者均有 off-diagonal long-range order（ODLRO）。

## 回顾

2021-10-11

Single-particle density matrix $\rho(\vec r,\vec r')=\sum_iN_i\phi_i^*(\vec r)\phi_i(\vec r')$；宏观占据 $\to$ define BEC： $\lim_{N\to\infty}\frac{N_0}{N}\neq0$，$\rho(\vec r,\vec r')\approx N_0\phi_0^*(\vec r)\phi_0(\vec r')$。逆推多体波函数：

$$
\begin{cases}
\text{(1) direct product state：} & \Psi(\vec r_1,\dots,\vec r_N)=\prod_{i=1}^N\phi_0(\vec r_i)\\
\text{(2) coherent state：} & |\ \rangle=e^{\int d^3r\sqrt N\phi_0(\vec r)\hat\Psi^\dagger(\vec r)}|0\rangle
\end{cases}
\ \longrightarrow\ \text{均可得}\ \rho(\vec r,\vec r')\approx N_0\phi_0^*(\vec r)\phi_0(\vec r').
$$

## 3　相互作用 Bose 气体的能量

$$
\hat H=\underbrace{\sum_{i=1}^N\Big(-\frac{\hbar^2\nabla_i^2}{2m}+V(\vec r_i)\Big)}_{\text{单体}}+\underbrace{\sum_{i< j}\frac{4\pi\hbar^2a_s}{m}\,\delta(\vec r_{ij})\frac{\partial}{\partial r_{ij}}r_{ij}}_{\text{二体相互作用}},
$$

外势 $V(\vec r)$：束缚住原子。$\psi(r_{ij}\to0)\sim\frac1{r_{ij}}+C$。

$$
\mathcal E=\int\psi^*H\psi\,d^3r_1d^3r_2\cdots d^3r_N .
$$

取 (1) 直积态：

$$
\begin{aligned}
\mathcal E&=N\int d^3r\,\phi_0^*(\vec r)\Big[-\frac{\hbar^2\nabla^2}{2m}+V(\vec r)\Big]\phi_0(\vec r)\\
&\quad+\frac{N(N-1)}2\frac{4\pi\hbar^2a_s}{m}\int d^3r_1d^3r_2\,\phi_0^*(\vec r_1)\phi_0^*(\vec r_2)\,\delta(\vec r_{12})\underbrace{\frac{\partial}{\partial r_{12}}r_{12}}_{\text{不起作用}}\phi_0(\vec r_1)\phi_0(\vec r_2),
\end{aligned}
$$

因为 $\phi_0(\vec r_1)\phi_0(\vec r_2)$ 没有 $1/r_{12}$ 的发散。 因为 $\rho(\vec r,\vec r')\approx N_0\phi_0^*(\vec r)\phi_0(\vec r')$ 已将高能态剔除（长波），无需考虑短程间距。从而

> **【Gross–Pitaevskii 能量泛函】**
> 
> $$\frac{\mathcal E}{N}=\int d^3r\,\phi_0^*(\vec r)H_0\phi_0(\vec r)+\frac N2\,U\int d^3r\,|\phi_0(\vec r)|^4,\qquad U=\frac{4\pi\hbar^2a_s}{m}.$$
>

考虑 $a_s>0$ 但较小：$U\to$ 排斥作用。

## 4　流体力学描述（Hydrodynamics）

2021-10-13

$$
\begin{aligned}
m\frac{\partial\vec v_s}{\partial t}&=-\nabla\Big[-\frac{\hbar^2}{2m}\frac{1}{\sqrt n}\nabla^2\sqrt n+\frac12mv_s^2+V(\vec r)+Un_0\Big]&&\text{（Newton eqn.）}\\
\frac{\partial n}{\partial t}+\nabla\cdot(n\vec v_s)&=0&&\text{（continuity eqn.）}
\end{aligned}
$$

Interacting BEC：$\mu=Un_0$；free-particle BEC：$\mu=0$。

**Uniform system** $V(\vec r)=0$：dispersion relation in low-energy scale。Density fluctuation 满足波动方程

$$
\frac{\partial^2\delta n}{\partial t^2}-\frac{Un_0}{m}\nabla^2\delta n=0,\qquad c^2=\frac{Un_0}{m},
$$

dispersion obeys phonon modes（$\omega\propto|k|$）。

![图 4](/posts/cold-atom-note-2/fig_4.png)

Interacting BEC，$\mu=Un_0$；Free-particle BEC，$\mu=0$。

linear dispersion relation，$\omega\propto|k|$；quadratic dispersion relation，$\omega\propto k^2$。

$\downarrow$；$\downarrow$。

**superfluidity**（critical speed）；no superfluidity。

**Landau 判据.** 杂质粒子把动量传给流体，产生激发：

$$
\begin{cases} m\vec v_i=\vec q+m\vec v_f\\ \frac12mv_i^2=\frac12mv_f^2+c|\vec q| \end{cases}
$$

$$
\begin{aligned}
&\Rightarrow\ \tfrac12m(\vec v_i+\vec v_f)\cdot(\vec v_i-\vec v_f)=c|\vec q|
\ \Rightarrow\ \tfrac12(\vec v_i+\vec v_f)\cdot\vec q=c|\vec q|\\
&\Rightarrow\ \Big(\vec v_i-\frac{\vec q}{2m}\Big)\cdot\vec q=c|\vec q|
\ \Rightarrow\ \vec v_i\cdot\vec q-c|\vec q|=\frac{q^2}{2m}>0 .
\end{aligned}
$$

When $|\vec v_i|< c$，LHS $<0$，故 $|\vec v_i|< c$ 时上式不成立，不会散射。

> <strong>【</strong>Landau 超流判据<strong>（Landau criterion of superfluidity）】</strong>
> 
> $$v_c=\min_q\frac{\varepsilon(q)}{q};\qquad \varepsilon(q)\propto q^2\ \to\ v_c=0 .$$
>

也可以从图上看（diagrammatic）：

![图 5](/posts/cold-atom-note-2/fig_5.png)

easy to adapt to $\varepsilon(k)\propto|k|$ & $\varepsilon(k)\propto k^2$。

## 4.1　外势中的基态

现在考虑外势！cylindrical trap：

$$
V(\vec r)=\begin{cases}\frac12m\omega^2r^2 & \text{isotropic}\\[2pt] \frac12m\omega_z^2z^2+\frac12m\omega_\perp^2(x^2+y^2) & \text{anisotropic}\end{cases}
$$

Ground state：$v_s=0$，then

1.  continuity eqn.：$\partial n/\partial t=0$，distribution independent of time；

2.  Newton eqn.：ignoring the quantum pressure（**Thomas–Fermi 近似**（Thomas–Fermi approx.），local-density approx.）：

$$
\nabla\big[V(\vec r)+Un(\vec r)\big]=0\ \Rightarrow\ V(\vec r)+Un(\vec r)=\mu\ \Rightarrow\ n(\vec r)=\begin{cases}\dfrac{\mu-V(\vec r)}{U}, & r< R\\[4pt] 0, & r>R\end{cases}
$$

其中 $\mu=\frac12m\omega^2R^2$。

**估算 quantum pressure.**

$$
\int d^3r\,\frac{\mu-V(\vec r)}{U}=\int_0^R4\pi r^2dr\,\frac{\frac12m\omega^2(R^2-r^2)}{U}=N\propto R^5,\qquad R\sim N^{1/5}.
$$

Interacting energy：；$UnN\sim U\frac{N}{R^3}N\sim N^{7/5}$。

Potential energy：；$V_{\rm tot}\sim\frac12m\omega^2R^2\cdot N\sim N^{7/5}$。

Kinetic energy：；$K\sim\frac{\hbar^2}{m}(\nabla\theta)^2N\sim\frac1{R^2}N\sim N^{3/5}$。

Quantum pressure：；$\big(\frac1{\sqrt n}\nabla^2\sqrt n\big)N\sim\frac1{R^2}N\sim N^{3/5}$。

**$N\to\infty$：quantum pressure diminishes。**

**Anisotropic.** $\omega_z\ll\omega_\perp$，$R_\rho\ll R_z$（雪茄形）。 TOF 后长宽比反转：凝聚体越窄的方向 $\to$ 加速度 $a\nearrow$ $\to$ $v_s|_{t\to\infty}\nearrow$。

![图 6](/posts/cold-atom-note-2/fig_6.png)

## 4.2　有限温度：二流体

有限温度下的 superfluid $\to$ **二流体流体力学**（two-fluid hydrodynamics）。e.g. 一般温度下，空气中也有声速 $\to$ 忽略了 $T< T_c$ 时的一种 mode。

![图 7](/posts/cold-atom-note-2/fig_7.png)

## 5　Bogoliubov 理论

**Bogoliubov 理论**（Bogoliubov theory）（perturbation theory；spinless boson；uniform system，$k$ 为好量子数）：

$$
\hat H=\sum_k(\varepsilon_k-\mu)\hat a_k^\dagger\hat a_k+\frac U{2V}\sum_{\substack{k_1k_2k_3k_4\\k_1+k_2=k_3+k_4}}\hat a_{k_1}^\dagger\hat a_{k_2}^\dagger\hat a_{k_3}\hat a_{k_4},\qquad \varepsilon_k=\frac{\hbar^2k^2}{2m},
$$

第二项为 scattering。以相互作用作微扰。

**0-th order.** 均在 $k=0$ 态，$N=N_0$。$\hat a_{k=0}|\ \rangle=\sqrt{N_0}|\ \rangle$（coherent state）， $|\ \rangle=e^{\sqrt{N_0}\hat a_{k=0}^\dagger}|0\rangle$，

$$
\langle\hat a_{k=0}^\dagger\hat a_{k=0}\rangle=N,\qquad \langle\hat a_{k=0}\rangle=\sqrt N,\qquad \langle\hat a_{k=0}^\dagger\rangle=\sqrt N .
$$

0-th energy density（把所有 $\hat a_0^\dagger,\hat a_0$ 换为 $\sqrt N$）：

$$
\frac{\mathcal E}{V}=-\mu n+\frac U2n^2\ \Rightarrow\ \mu=Un .
$$

**First order.** 相互作用项中两个算符取 $k=0$、另两个取 $(k,-k)$，共 4 项（symmetry factor 4）：

$$
\hat H=\sum_{k\neq0}(\varepsilon_k-\mu+2Un)\hat a_k^\dagger\hat a_k+\frac{Un}2\sum_{k\neq0}\big(\hat a_k^\dagger\hat a_{-k}^\dagger+\hat a_{-k}\hat a_k\big).
$$

![图 8](/posts/cold-atom-note-2/fig_8.png)

Bogoliubov Hamiltonian：二次型 $\to$ 可对角化。认为 $k=0$ 为 BEC，$\hat H_{\rm Bog}$ 描述非 $k=0$ 粒子。

**Bogoliubov（non-interacting + perturbative interaction）.** 零阶 $\langle\hat a_{k=0}\rangle=\langle\hat a_{k=0}^\dagger\rangle=\sqrt N$，全聚集在 $k=0$； then $\frac{\mathcal E}V=-\mu n+\frac U2n^2\Rightarrow\mu=Un$（$\partial\mathcal E/\partial n=0$）。

一阶，考虑一对非零动量：

$$
\begin{aligned}
\hat H_{\rm Bog}&=\sum_{k\neq0}(\varepsilon_k+Un)\hat a_k^\dagger\hat a_k+\frac{Un}2\sum_{k\neq0}\big(\hat a_k^\dagger\hat a_{-k}^\dagger+\hat a_k\hat a_{-k}\big)\\
&=\frac12\sum_{k\neq0}\begin{pmatrix}\hat a_k^\dagger & \hat a_{-k}\end{pmatrix}\begin{pmatrix}\varepsilon_k+Un & Un\\ Un & \varepsilon_k+Un\end{pmatrix}\begin{pmatrix}\hat a_k\\ \hat a_{-k}^\dagger\end{pmatrix}+\text{const}.
\end{aligned}
$$

二次型，可对角化！令（**Bogoliubov 变换**（Bogoliubov transformation））

$$
\begin{cases}\hat a_k=u_k\hat\alpha_k-v_k\hat\alpha_{-k}^\dagger\\ \hat a_{-k}^\dagger=-v_k\hat\alpha_k+u_k\hat\alpha_{-k}^\dagger\end{cases}
$$

从而（low-energy excitation）：

> **【Bogoliubov 对角化】**
> 
> $$\hat H_{\rm Bog}=\sum_k\Big\{E_k\hat\alpha_k^\dagger\hat\alpha_k+\frac12\big[E_k-(\varepsilon_k+Un)\big]\Big\},\qquad E_k\equiv\sqrt{\varepsilon_k(\varepsilon_k+2Un)},$$
> 
> $$u_k^2=\frac12\Big(\frac{\varepsilon_k+Un}{E_k}+1\Big),\qquad v_k^2=\frac12\Big(\frac{\varepsilon_k+Un}{E_k}-1\Big).$$
>
> $E_k$：动量 $k$ 的 QP 的激发能。类比 $H=\hbar\omega(a^\dagger a+\frac12)$。
>

**What is a particle?** 场的 eigenmode / 有明确色散关系。对于 interacting boson，由于有 interaction

$$
H=\sum_k(\varepsilon_k-\mu)\hat a_k^\dagger\hat a_k+\frac U{2V}\sum_{\substack{k_1\cdots k_4\\k_1+k_2=k_3+k_4}}\hat a_{k_1}^\dagger\hat a_{k_2}^\dagger\hat a_{k_3}\hat a_{k_4},
$$

对于 $\hat a_k^\dagger,\hat a_k$ 没有明确色散关系。而在 1 阶近似下，对角化后 $\hat H_{\rm Bog}=\sum_k\{E_k\hat\alpha_k^\dagger\hat\alpha_k+\frac12[E_k-(\varepsilon_k+Un)]\}$： $\hat\alpha_k^\dagger,\hat\alpha_k$ 定义的 **准粒子**（quasiparticle, QP） 有良定色散关系，从而是物理意义上的 particle。

**Dispersion relation.**

1.  $Un\gg\varepsilon_k$ 时（低能）：$E_k=\hbar\sqrt{\frac{Un}m}|k|=\hbar c|k|$，$c$ 为上次讨论的声速（hydrodynamic）。低能 $\to$ 线性 $\to$ superfluidity。

2.  $\varepsilon_k\gg Un$ 时（高能）：$E_k=\varepsilon_k\sqrt{1+\frac{2Un}{\varepsilon_k}}=\varepsilon_k+Un$。

![图 9](/posts/cold-atom-note-2/fig_9.png)

**来看变换系数.**

$$
\begin{array}{c|cc}
 & u_k^2 & v_k^2\\\hline
k\to0 & \sim1/k & \sim1/k\\
k\to\infty & 1 & 0
\end{array}
$$

令 $\dfrac{\hbar^2}{2m\xi^2}=Un=\mu=mc^2$，以 $k$ 与 $1/\xi$ 对比。$\xi$：**愈合长度**（healing length），在此尺度上动能 & interaction 可比。

## 5.1　基态与量子耗尽

一般 $E_k>0$，从而 **ground state $=$ QP vacuum**：$\hat\alpha_k|G\rangle=0$，$\hat\alpha_k^\dagger\hat\alpha_k|G\rangle=0$。 但 $|G\rangle$ 不一定是原先 boson 的真空，$\langle G|\hat a_k^\dagger\hat a_k|G\rangle$ 不一定为 0。

验证：$|G\rangle$ 不一定为 $\hat a_k^\dagger,\hat a_k$ 的 vacuum state：

$$
\sum_{k\neq0}\langle G|\hat a_k^\dagger\hat a_k|G\rangle=\sum_{k\neq0}\langle G|(u_k\hat\alpha_k^\dagger-v_k\hat\alpha_{-k})(u_k\hat\alpha_k-v_k\hat\alpha_{-k}^\dagger)|G\rangle=\sum_{k\neq0}v_k^2 .
$$

<strong></strong>量子耗尽<strong>（quantum depletion）</strong>：perturbation（interaction）turned on，粒子跑到 $k\neq0$ 的态。

由于 Bogoliubov theory is perturbative $\Rightarrow$ 要求 self-consistent：

$$
N_{\rm QD}=\sum_{k\neq0}\langle G|\hat a_k^\dagger\hat a_k|G\rangle=\sum_kv_k^2\ll N .
$$

- $k\to0$：3D 时 $\int_0\frac1kd^3k=\int_0\frac1kk^2dk$ 收敛；1D 时 $\int_0\frac1kdk$ 为 infrared divergence（低能物理有问题）。**从而 1D 无 BEC。**

- $k\to\infty$：$E_k$ 展开，$v_k^2\to1/k^4$，$\int^\infty\frac1{k^4}d^3k$ 收敛。

3D 条件下无红外、紫外发散 $\to$ self-consistent。

$$
\frac{N_{\rm QD}}V\sim\frac1{\xi^3}\ll n\sim\frac1{d^3},\qquad \xi\gg d:
$$

healing length 远大于平均间距 $d$。interaction $\nearrow$，$\xi\searrow$；亦即要求 interaction 比较弱。

## 5.2　基态能量

$$
\begin{aligned}
E_G&=\sum_k\frac12\big(E_k-(\varepsilon_k+Un)\big)=\frac12\sum_k\frac{E_k^2-(\varepsilon_k+Un)^2}{E_k+(\varepsilon_k+Un)}\\
&=\frac12\sum_k\frac{-(Un)^2}{E_k+\varepsilon_k+Un}\ \xrightarrow{\ k\to\infty\ }\ \sim\frac1{k^2}.
\end{aligned}
$$

$\int^\infty\frac1{k^2}d^3k$ 在高能发散 $\to$ 类似 QED 真空零点能发散，将被 renormalization 消除。

QP 为体系的本征激发，有良定 dispersion relation，**但这仅在 Bogoliubov Hamiltonian（一阶近似）中成立**。再往下一阶，此时 Bogoliubov eigenmode（QP）之间也有相互作用 $\to$ life time $\tau$ of QP：

$$
\text{if}\ \ \frac{\hbar}{\tau_k}\ (\sim\Delta E_k)\ll E_k\ \to\ \text{QP well-defined}.
$$

## Bogoliubov 理论小结

2021-10-20

$$
\hat H=\sum_k(\varepsilon_k-\mu)\hat a_k^\dagger\hat a_k+\frac U{2V}\sum_{k_1+k_2=k_3+k_4}\hat a_{k_1}^\dagger\hat a_{k_2}^\dagger\hat a_{k_3}\hat a_{k_4},
$$

$$
\langle\hat a_{k=0}\rangle=\langle\hat a_{k=0}^\dagger\rangle=\sqrt{N_0}\ \ \text{（0-th：condense 在零动量）},
$$

$$
\begin{aligned}
\hat H_{\rm Bog}&=\sum_{k\neq0}(\varepsilon_k+Un)\hat a_k^\dagger\hat a_k+\frac{Un}2\sum_{k\neq0}\big(\hat a_k^\dagger\hat a_{-k}^\dagger+\hat a_k\hat a_{-k}\big)\\
&\xrightarrow{\text{Bogoliubov transformation}}
\sum_k\Big(\underbrace{E_k\hat\alpha_k^\dagger\hat\alpha_k}_{\text{dispersion}}+\underbrace{\tfrac12[E_k-(\varepsilon_k+Un)]}_{\text{vacuum energy}}\Big).
\end{aligned}
$$

1.  Dispersion relation：$k\ll1/\xi$ 相互作用主导（线性），$k\gg1/\xi$ 动能主导（二次），$\frac{\hbar^2}{2m\xi^2}=Un$（见上图）。

2.  Ground state：quantum depletion $N_{\rm qd}=\sum_{k\neq0}a_k^\dagger a_k\ll N$ $\leftarrow$ self-consistence condition (1)（e.g. $d=1$ 不满足）。

3.  Zero-point energy $\sum_k\frac12\big(E_k-(\varepsilon_k+Un)\big)$ $\to$ ultraviolet divergence，来自 zero-range interaction，经 renormalization $\to$ finite。

在 1st order，$\hat\alpha_k^\dagger,\hat\alpha_k$ 是 well-defined QPs，no decay，$\tau\to\infty$。 But in 2nd order（取 $\{k_1,k_2,k_3,k_4\}$ 中 3 个非零）$\to$ interaction between QPs $\Rightarrow$

> **【self-consistence condition (2)】**
>
> broadening of $E_k$：$\Delta E_k=\dfrac{\hbar}{\Gamma_k}\ll E_k$。用 2nd order approximation 估计 $\Gamma_k$。

**2nd order Hamiltonian：**

$$
\frac{U\sqrt{N_0}}{V}\sum_{k_1,k_2,k_3}\big(\hat a_{k_1}^\dagger\hat a_{k_2}^\dagger\hat a_{k_3}+\hat a_{k_1}^\dagger\hat a_{k_2}\hat a_{k_3}\big)\ \xrightarrow{\text{Bogoliubov transformation}}\ \text{4 种类型：}
$$

![图 10](/posts/cold-atom-note-2/fig_10.png)

**类比 atomic level.** $|e\rangle\to|g\rangle+\gamma$（对应 (i)）；$|g\rangle+\gamma\to|e\rangle$（对应 (ii)）。

![图 11](/posts/cold-atom-note-2/fig_11.png)

- **on-shell process**（在壳过程）：能量–动量守恒可满足，即 (i)(ii)。

- **off-shell process**（离壳过程）：(iii)(iv)。可将 (iii) $+$ (iv) 连接成气泡图：对真空的 2nd 微扰 $\to$ 修正 ground state，对应 Lamb shift；vacuum polarization。

![图 12](/posts/cold-atom-note-2/fig_12.png)

on-shell 过程对 $\tau$ 有影响：(i) **Beliaev 阻尼**（Beliaev damping）（$T=0$）；(ii) **Landau 阻尼**（Landau damping）（$T\neq0$）。

**(1) Beliaev damping.** 顶点 $M_{q,k-q,k}\,\hat\alpha_{k-q}^\dagger\hat\alpha_q^\dagger\hat\alpha_k$。在 $|\rm vac\rangle$ 中准备一个 $k$ 的初态即可，故 $T=0$。 Fermi golden rule：

$$
\frac1\tau=\frac{2\pi}\hbar\sum_q|M_{kq}|^2\delta(E_k-E_q-E_{k-q})\propto k^5 .
$$

幂指数 $>1$（被 energy conservation 限制）。

**(2) Landau damping.** $f_k$：boson population；顶点 $K_{kq}\,\hat\alpha_{k+q}^\dagger\hat\alpha_k\hat\alpha_q$：

$$
\frac{df_k}{dt}=-\frac{2\pi}\hbar\sum|K_{kq}|^2\underbrace{f_kf_q(1+f_{k+q})}_{\text{boson enhancement factor}}\delta(E_{k+q}-E_k-E_q),
$$

来自 $a^\dagger|N\rangle=\sqrt{N+1}|N+1\rangle$，$a|N\rangle=\sqrt N|N-1\rangle$。也存在 $k+q\to k,\ q$ 的过程：

$$
\frac{df_k}{dt}=\frac{2\pi}\hbar\sum|K_{kq}|^2(1+f_k)(1+f_q)f_{k+q}\,\delta(E_{k+q}-E_k-E_q).
$$

> <strong>【</strong>细致平衡条件<strong>（detailed balance condition）】</strong>
> 
> $$f_kf_q(1+f_{k+q})=(1+f_k)(1+f_q)f_{k+q},\qquad f_k=f_k^0\ \text{（Bose 分布）}.$$
>
> $T\neq0$：所有态上均有热占据。
>

考虑 $f_k$ 偏离 Bose 分布的情况（偏离热平衡），$f_k=f_k^0+\delta f_k$：

$$
\Rightarrow\ \frac{d\,\delta f_k}{dt}=-\frac{2\pi\,\delta f_k}{\hbar}\sum|K_{kq}|^2\big(f_q^0-f_{k+q}^0\big)\delta(E_{k+q}-E_k-E_q).
$$

在 $T\ll T^*$ 时（$kT^*=Un_0$），$\dfrac1\tau\sim\Big(\dfrac{T}{T^*}\Big)^4ck$。

**Summary.** BEC of interacting boson：hydrodynamics；Bogoliubov。

## 6　相位相干（Phase coherence）

之前主要讨论 interaction 对 energy 的影响。

**“Toy model”：双势阱（double well）.** 势垒较高，使得与能级间距相比 tunneling 比较弱；每个阱仅考虑一个能级。

![图 13](/posts/cold-atom-note-2/fig_13.png)

Parity $\to$ $\psi_g=\frac1{\sqrt2}(\psi_1+\psi_2)$，$\psi_e=\frac1{\sqrt2}(\psi_1-\psi_2)$。

**Feynman：** $|G\rangle$ has no node s.t. $\psi(x)=0$ $\to$ $|G\rangle$ has no degeneracy $\to$ $|G\rangle$ 与 $H$ 的对称性群一样。 $\Rightarrow\ \psi_g\propto\psi_1+\psi_2$，$\psi_e\propto\psi_1-\psi_2$。

![图 14](/posts/cold-atom-note-2/fig_14.png)

$+$ interaction：

$$
\hat\psi(\vec r)=\psi_1(\vec r)\hat a_1+\psi_2(\vec r)\hat a_2 .
$$

隧穿：$H=-J(\hat a_1^\dagger\hat a_2+\hat a_2^\dagger\hat a_1)$。阱内相互作用 $\propto\hat a_1^\dagger\hat a_1^\dagger\hat a_1\hat a_1=\hat a_1^\dagger\hat a_1\hat a_1^\dagger\hat a_1-\hat a_1^\dagger\delta_{11}\hat a_1=\hat n(\hat n-1)$：

$$
\frac U2\big[\hat n_1(\hat n_1-1)+\hat n_2(\hat n_2-1)\big],\qquad \hat n_1(\hat n_1-1)+\hat n_2(\hat n_2-1)=\tfrac12(n_1+n_2)^2+\tfrac12(n_1-n_2)^2-(n_1+n_2).
$$

> **【双阱 Bose–Hubbard 模型】**
> 
> $$\hat H=-J\big(\hat a_1^\dagger\hat a_2+\hat a_2^\dagger\hat a_1\big)+\frac U2\big[\hat n_1(\hat n_1-1)+\hat n_2(\hat n_2-1)\big]$$
>

**(1) Mean-field approx.**（假设为 single BEC，即所有粒子均处于同一个态上；一般形式的相干叠加）：

$$
{}|\Psi\rangle_{\rm MF}=\frac1{\sqrt{N!}}\Big(\cos\tfrac\alpha2\,e^{-i\theta/2}\hat a_1^\dagger+\sin\tfrac\alpha2\,e^{i\theta/2}\hat a_2^\dagger\Big)^N|0\rangle .
$$

$$
\langle\hat n_1\rangle=N\cos^2\tfrac\alpha2,\quad \langle\hat n_2\rangle=N\sin^2\tfrac\alpha2,\quad \langle\hat n_1-\hat n_2\rangle=N\cos\alpha,
$$

$$
\langle\hat a_1^\dagger\hat a_2\rangle=N\sin\tfrac\alpha2\cos\tfrac\alpha2\,e^{i\theta},\quad \langle\hat a_2^\dagger\hat a_1\rangle=\cdots
$$

> **【平均场能量】**
> 
> $${}_{\rm MF}\langle\Psi|\hat H|\Psi\rangle_{\rm MF}=-JN\sin\alpha\cos\theta+\frac{UN^2}4\cos^2\alpha .$$
>

$U>0$：$\theta=0$，$\alpha=\pi/2$ preferred！$\Delta N=0$。$\theta\neq0$ 时：

$$
\frac{d\Delta N}{dt}=-\frac{2J}\hbar\langle\hat I\rangle=-\frac{E_J}\hbar\sin\theta,\qquad \hat I:\ \text{current operator},\quad \langle\hat I\rangle=\big\langle i(\hat a_1^\dagger\hat a_2-\hat a_2^\dagger\hat a_1)\big\rangle=N\sin\alpha\sin\theta,
$$

$$
\frac{d\theta}{dt}=\frac{E_c}\hbar\langle\Delta\hat N\rangle\ \Rightarrow\ \frac{d^2\theta}{dt^2}=-\frac{E_cE_J}{\hbar^2}\sin\theta\ \to\ \text{single pendulum}.
$$

两种模式：

![图 15](/posts/cold-atom-note-2/fig_15.png)

**(2) General form.**

$$
{}|\Psi\rangle=\sum_{l=-N/2}^{N/2}\Psi_l\,\Big|\frac N2+l,\frac N2-l\Big\rangle=\sum_{l=-N/2}^{N/2}\Psi_l\frac{(\hat a_1^\dagger)^{\frac N2+l}(\hat a_2^\dagger)^{\frac N2-l}}{\sqrt{(\frac N2+l)!\,(\frac N2-l)!}}|0\rangle .
$$

![图 16](/posts/cold-atom-note-2/fig_16.png)

$U=0$：$|\rm GS\rangle$ 为 $\alpha=\frac\pi2$，$\theta=0$：

$$
\begin{aligned}
&|\Psi\rangle=\frac1{\sqrt{N!}}\Big(\frac{\hat a_1^\dagger+\hat a_2^\dagger}{\sqrt2}\Big)^N|0\rangle
\ \longrightarrow\ \frac1{(\frac N2)!}(\hat a_1^\dagger)^{\frac N2}(\hat a_2^\dagger)^{\frac N2}|0\rangle\\
&\qquad\propto\ \frac1{2\pi}\int_0^{2\pi}d\theta\,\frac1{\sqrt{N!}}\Big(\frac{e^{-i\theta/2}\hat a_1^\dagger+e^{i\theta/2}\hat a_2^\dagger}{\sqrt2}\Big)^N|0\rangle .
\end{aligned}
$$

**Single measure / ensemble measure $\langle\cdots\rangle$.** 双阱释放后（TOF）重叠，测 interference：

![图 17](/posts/cold-atom-note-2/fig_17.png)

$$
\begin{aligned}
\langle n(\vec r)\rangle&=\langle\hat\psi^\dagger(\vec r)\hat\psi(\vec r)\rangle=\Big\langle\big(\hat a_1^\dagger\psi_1^*(\vec r)+\hat a_2^\dagger\psi_2^*(\vec r)\big)\big(\hat a_1\psi_1(\vec r)+\hat a_2\psi_2(\vec r)\big)\Big\rangle\\
&=\langle\hat a_1^\dagger\hat a_1\rangle|\psi_1(\vec r)|^2+\langle\hat a_2^\dagger\hat a_2\rangle|\psi_2(\vec r)|^2
+\underbrace{\langle\hat a_1^\dagger\hat a_2\rangle\psi_1^*(\vec r)\psi_2(\vec r)+\langle\hat a_2^\dagger\hat a_1\rangle\psi_1(\vec r)\psi_2^*(\vec r)}_{\text{保证非定域性（全同性）}} .
\end{aligned}
$$

## 参考文献

1.  翟荟. 冷原子物理（课程）. 清华大学高等研究院, 2021 年秋季学期.

2.  Hui Zhai. *Ultracold Atomic Physics*. Cambridge University Press, 2021.
