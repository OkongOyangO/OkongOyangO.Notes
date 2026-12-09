---
title: "🥳“冷原子物理”课程笔记（下）"
date: 2021-12-23T22:55:04+08:00
draft: false
math: true
tags: ["Cold Atoms", "AMO Physics", "Condensed Matter", "Handwritten Notes"]
categories: ["Physics Notes"]
---

## 引言

继续更新THU物理系知名课程，翟荟老师开的“冷原子物理”的笔，本次笔记主要包括该课程下半学期的内容。
上半学期的内容参见：

<!--more-->

[“冷原子物理”课程笔记（上）]({{< relref "/posts/Cold-Atom-Course-Notes-1.md" >}})

本次更新内容主要包括

+ 费米液体理论：interacting Fermi Liquid的定义标准和重要参量、一维FL的量子化电导、自能对有效质量和Quasi-Particle Residue的修正。

+ 费米超流体：BCS平均场理论以及BCS-BEC Crossover。

+ 光晶格和拓扑绝缘体：能带理论回顾，Dirac Point & Weyl Point，拓扑绝缘体，周期驱动光晶格对Haldane Model的实现。

放几个对应之前课堂笔记的链接：

[冷原子物理Note(3)｜相互作用费米子体系]({{< relref "/posts/Cold-Atom-Note-3.md" >}})

[冷原子物理Note(4)｜光晶格与拓扑绝缘体]({{< relref "/posts/Cold-Atom-Note-4.md" >}})

剩下第八章Hubbard Model的内容没时间整理成Well-arranged Note了，不过之前听的比较认真，应该（？）不算断片，还算清楚，链接放在这里：

[冷原子物理Note(5)｜Bose-Hubbard Model]({{< relref "/posts/Cold-Atom-Note-5.md" >}})

[冷原子物理Note(6)｜Fermi-Hubbard Model, Thermalization & Entanglement]({{< relref "/posts/Cold-Atom-Note-6.md" >}})

**手写原稿 PDF：**[coldatom_course_2_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/coldatom_course_2/coldatom_course_2_handwritten.pdf)

**LaTeX 排版 PDF：**[coldatom_course_2_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/coldatom_course_2/coldatom_course_2_latex.pdf)

> 原文发表于知乎：<https://zhuanlan.zhihu.com/p/449174690>

---

## Chap. 5　Fermi Liquid

## 1.1　non-interacting Fermi Gas

$$
H=\sum_k(\epsilon_k-\mu)\hat c_k^\dagger\hat c_k,\qquad |FS\rangle=\prod_{k< k_F}c_k^\dagger|0\rangle\ \ \text{（基态）},\qquad \mu=\epsilon_{k_F}.
$$

激发态：

1.  hole excitation：$c_k|FS\rangle$，$k< k_F$，$n_k:1\to0$，$E=-(\epsilon_k-\mu)=|\epsilon_k-\mu|$；

2.  particle excitation：$c_k^\dagger|FS\rangle$，$n_k:0\to1$，$E=\epsilon_k-\mu=|\epsilon_k-\mu|$。

![图 1](/posts/cold-atom-course-notes-2/fig_1.png)

1⃝2⃝ 为 Generalized FL Feature。$Z$：**准粒子留数**（Quasi-Particle Residue）。

## 1.2　Quantized Conductance（Transport of FL）

![图 2](/posts/cold-atom-course-notes-2/fig_2.png)

Landauer–Büttiker formalism：

$$
I=\sum_{\underbrace{n}_{\text{tunneling channel index}}}\int\mathrm dE\,\underbrace{v(E)}_{\text{group velocity}}\,\underbrace{g(E)}_{\text{DOS}}\,\underbrace{\mathcal T_n(E)}_{\substack{\text{transmission}\\ \text{一般 tune 为 }\mathcal T=1}}\,\underbrace{\big[f(E,\mu_L)-f(E,\mu_R)\big]}_{\text{平衡态占据数}},
$$

$$
v(E)=\frac1\hbar\frac{\partial E}{\partial k},\qquad g(E)=\frac{1}{2\pi\big(\frac{\partial E}{\partial k}\big)}\ \text{(1D)},\qquad f(E,\mu)=\begin{cases}1 & E<\mu\\ 0 & E>\mu\end{cases}
$$

从而 $v(E)g(E)=\frac1h$。仅有 1 个 channel 时

$$
I=\int_{\mu_R}^{\mu_L}\mathrm dE\,\frac1h=\frac{\Delta\mu}{h}\qquad\text{（$\mu$ 可为电化学势，从而 $\Delta\mu=\Delta V$）}.
$$

> **【一个 channel 的 conductance】**
> 
> $$G=\frac{I}{\Delta\mu}=\frac1h\qquad\text{（单位化学势差带来的电流）}$$
>

## 1.3　Important parameters of FL

1⃝ effective mass $\varepsilon_k=\frac{\hbar^2k^2}{2m^*}$；2⃝ QP residue $Z$。

由此可得一系列与 FL Low-energy excitation 相关的性质：

$$
D(E_F)=\frac{Vk_Fm^*}{2\pi^2\hbar^2},\qquad C_V=\frac{Vk_B^2k_FTm^*}{3\hbar^2}.
$$

## 1.4　Categorization of Fermi Gas

1.  FL；

2.  ordered states（break certain symmetry）：e.g. BCS pairing order；e.g. Charge-density wave；e.g. Spin-density wave；

3.  non-Fermi Liquid：**除了 1⃝2⃝ 均归类至此，无 well-defined QP**。

## 1.5　Fermi Polaron

在 spin up polarized Fermi Gas 中引入一个 spin down。Hamiltonian 为一般的 interacting fermion：

$$
\hat H=\sum_{k\sigma}\epsilon_{k\sigma}c_{k\sigma}^\dagger c_{k\sigma}+\frac gV\sum_{kk'q}c_{k+q\uparrow}^\dagger c_{-k+q\downarrow}^\dagger c_{-k'+q\downarrow}c_{k'+q\uparrow},
$$

$$
\text{renormalization condition}\quad \frac1g+\frac1V\sum_k\frac{1}{2\epsilon_k}=\frac{m}{4\pi\hbar^2a_s}.
$$

此时 spin $\uparrow$ 在 thermodynamic limit 下，spin $\downarrow$ 在 single atom 条件下：

$$
\epsilon_{k\uparrow}=\epsilon_k-\mu,\qquad \epsilon_{k\downarrow}=\epsilon_k,\qquad \mu=\frac{\hbar^2k_F^2}{2m}.
$$

## 1.6　Trial Wave function

假设总动量为 $p$：

$$
{}|\Psi\rangle_p=\psi_0c_{p\downarrow}^\dagger|FS\rangle+\sum_{\substack{|k|>k_F\\ |q|< k_F}}\psi_{k,q}\,c_{p+q-k\downarrow}^\dagger\underbrace{c_{k\uparrow}^\dagger c_{q\uparrow}}_{\text{particle-hole pair excitation}}|FS\rangle,
$$

$|k|>k_F$：在 FS 之外；$|q|< k_F$：在 FS 之内。 normalization：$|\psi_0|^2+\sum_{kq}|\psi_{kq}|^2=1$。**此处仅考虑激发一对 particle-hole pair，是合理近似。**

能量

$$
\begin{aligned}
\mathcal E_p=\langle \Psi |H|\Psi\rangle_p&=\epsilon_p|\psi_0|^2+\sum_{kq}|\psi_{kq}|^2\underbrace{(\epsilon_{k,\uparrow}+\epsilon_{p+q-k,\downarrow}-\epsilon_{q,\uparrow})}_{E_{kq}(p)}\\
&\quad+\frac gV\Big(\sum_q|\psi_0|^2+\sum_{kk'q}\psi_{k'q}\psi_{kq}^*+\sum_{kq}(\psi_0^*\psi_{kq}+\psi_0\psi_{kq}^*)\Big).
\end{aligned}
$$

minimization（变分法）$\Rightarrow$

$$
\begin{cases}
E_{kq}\psi_{kq}+\dfrac gV\chi_q=\mathcal E_p\psi_{kq} & \text{\textcircled{\scriptsize 1}（对 $\psi_{kq}^*$）}\\[8pt]
\epsilon_p\psi_0+\dfrac gV\sum_q\chi_q=\mathcal E_p\psi_0 & \text{\textcircled{\scriptsize 2}（对 $\psi_0^*$）}
\end{cases}
\qquad
\begin{cases}
E_{kq}(p)=\epsilon_{k\uparrow}+\epsilon_{p+q-k\downarrow}-\epsilon_{q\uparrow} & \text{\textcircled{\scriptsize 3}}\\[2pt]
\chi_q=\sum_k\psi_{kq}+\psi_0 & \text{\textcircled{\scriptsize 4}}
\end{cases}
$$

**此时 $\mathcal E_p$ 为 $\delta\big(|\psi_0|^2+\sum_{kq}|\psi_{kq}|^2\big)=0$ 的 Lagrange 乘子。**

1⃝ $\Rightarrow\psi_{kq}=\frac gV\frac{\chi_q}{\mathcal E-E_{kq}(p)}$，代入4⃝ $\Rightarrow$

$$
\chi_q=\psi_0+\chi_q\frac gV\sum_{k>k_F}\frac{1}{\mathcal E_p-E_{kq}(p)},
$$

$$
\Rightarrow\ \begin{cases}
\chi_q=\dfrac{\psi_0}{1-\frac gV\sum_{|k|>k_F}\frac{1}{\mathcal E_p-E_{kq}(p)}}\\[14pt]
\mathcal E_p=\epsilon_p+\dfrac gV\sum_{|q|< k_F}\dfrac{1}{1-\frac gV\sum_{|k|>k_F}\frac{1}{\mathcal E_p-E_{kq}(p)}}
\end{cases}
\quad\text{（代入 \textcircled{\scriptsize 2} 得，消去 $\psi_0$）}
$$

renormalization $\Rightarrow$ **一个自洽方程**：

$$
\mathcal E_p=\epsilon_p+\frac1V\sum_{|q|< k_F}\frac{1}{\frac{m}{4\pi\hbar^2a_s}-\frac1V\sum_k\frac{1}{2\epsilon_k}-\frac1V\sum_{|k|>k_F}\frac{1}{\mathcal E_p-E_{kq}(p)}} .
$$

## 1.7　Self Energy

> **【Polaron self energy】**
> 
> $$\Sigma(\vec p,\omega)=\frac1V\sum_{|q|< k_F}\frac{1}{\frac{m}{4\pi\hbar^2a_s}-\frac1V\sum_k\frac{1}{2\epsilon_k}-\frac1V\sum_{|k|>k_F}\frac{1}{\omega-E_{kq}(p)}}$$
>

将 $\mathcal E_p$ 改为 $\omega$；renormalization 一项的求和不用 $|k|>k_F$。 从而 $\omega-\epsilon_p-\Sigma(\vec p,\omega)=0$ 给出 Polaron 的激发谱，包含 FL 的所有 interaction 信息。

## 1.8　Modified $m^*$

由 $\frac{\partial\omega}{\partial p^2}=\frac{1}{2m^*}$，$\omega-\epsilon_p-\Sigma(\vec p,\omega)=0$：

$$
\Rightarrow\ \frac{\partial\omega}{\partial p^2}-\frac{1}{2m}-\frac{\partial\Sigma}{\partial p^2}-\frac{\partial\Sigma}{\partial\omega}\frac{\partial\omega}{\partial p^2}=0
\ \Rightarrow\ \frac{\partial\omega}{\partial p^2}=\frac{\frac{1}{2m}+\big(\frac{\partial\Sigma}{\partial p^2}\big)_\omega}{1-\frac{\partial\Sigma}{\partial\omega}}=\frac{1}{2m^*},
$$

$$
\text{从而}\quad \frac{m^*}{m}=\frac{1-\frac{\partial\Sigma}{\partial\omega}}{1+\frac{\partial\Sigma}{\partial(p^2/2m)}} .
$$

## 1.9　Modified $Z$

回到 trial wave function

$$
{}|\Psi\rangle_p=\underbrace{\psi_0c_{p\downarrow}^\dagger|FS\rangle}_{\text{不改变 FS（因为 FS 为 }\uparrow\text{ 的）}}+\sum_{\substack{k>k_F\\ q< k_F}}\psi_{kq}\,c_{p+q-k\downarrow}^\dagger\underbrace{c_{k\uparrow}^\dagger c_{q\uparrow}}_{\substack{\text{particle-hole pair}\\ \text{会改变 }\uparrow\text{ FS}}}|FS\rangle,
$$

从而 $Z=1-\sum_{kq}|\psi_{kq}|^2=|\psi_0|^2$（由归一化条件）。

$$
\text{Define}\quad \Pi_q=\frac{1}{\frac{m}{4\pi\hbar^2a_s}-\frac1V\sum_k\frac{1}{2\epsilon_k}-\frac1V\sum_{|k|>k_F}\frac{1}{\omega-E_{kq}(p)}},
$$

从而 Self-Energy

$$
\Sigma(p,\omega)=\frac1V\sum_{|q|< k_F}\Pi_q(p,\omega).
$$

由

$$
\psi_{kq}=\frac gV\frac{\chi_q}{\mathcal E-E_{kq}(p)},\quad \chi_q=\frac{\psi_0}{1-\frac gV\sum_{|k|>k_F}\frac{1}{\mathcal E-E_{kq}(p)}}\quad\Rightarrow\quad \psi_{kq}=\frac1V\frac{\Pi_q}{\omega-E_{kq}(p)}\psi_0 ,
$$

从而

$$
\frac{1}{|\psi_0|^2}=\frac1Z=\Big(1+\frac{1}{V^2}\sum_{\substack{k>k_F\\ q< k_F}}\frac{\Pi_q^2}{(\omega-E_{kq}(p))^2}\Big),
$$

$$
\frac{\partial\Pi_q^{-1}}{\partial\omega}=-\frac{1}{\Pi_q^2}\frac{\partial\Pi_q}{\partial\omega}=\frac1V\sum_{|k|>k_F}\frac{1}{(\omega-E_{kq}(p))^2},
$$

而

$$
\frac{1}{V^2}\sum_{\substack{k>k_F\\ q< k_F}}\frac{\Pi_q^2}{(\omega-E_{kq}(p))^2}=-\frac1V\sum_{q< k_F}\frac{\partial\Pi_q}{\partial\omega}=-\frac{\partial\Sigma(p,\omega)}{\partial\omega},
$$

从而 $\frac1Z=\big(1-\frac{\partial}{\partial\omega}\Sigma(p,\omega)\big)$。

> **【Summary】**
> 
> $$\frac{m^*}{m}=\frac{1-\frac{\partial\Sigma}{\partial\omega}}{1+\frac{\partial\Sigma}{\partial(p^2/2m)}},\qquad \frac1Z=1-\frac{\partial}{\partial\omega}\Sigma(p,\omega)$$
>

## Chap. 6　Fermi Superfluid

interacting Fermion：

$$
\hat H=\sum_{k\sigma}(\epsilon_k-\mu)c_{k\sigma}^\dagger c_{k\sigma}+\frac gV\sum_{kk'q}c_{k+\frac q2\uparrow}^\dagger c_{-k+\frac q2\downarrow}^\dagger c_{-k'+\frac q2\downarrow}c_{k'+\frac q2\uparrow}
$$

## 2.1　Stability of FS

考虑 $|0\rangle$ 与 $|FS\rangle$ 上的对激发。

#### 1⃝ vacuum background（$\mu=0$）：Cooper Problem

$$
{}|\Psi\rangle=\sum_k\psi_kc_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger|0\rangle,\qquad H|\Psi\rangle=E|\Psi\rangle\ \Rightarrow\ 2\epsilon_k\psi_k+\frac gV\sum_{k'}\psi_{k'}=E\psi_k
$$

$\Rightarrow$ self-consistent eqn.

$$
\frac1g=\frac1V\sum_k\frac{1}{E-2\epsilon_k},
$$

renormalization condition for $g$：

$$
\frac{m}{4\pi\hbar^2a_s}=\frac1V\sum_k\Big(\frac{1}{E-2\epsilon_k}+\frac{1}{2\epsilon_k}\Big)=f(E).
$$

**$a_s>0$ 可解出 $E_b$，有 bound state；但 $a_s<0$ 无解，故 vacuum 对 positive $a_s$ 不稳定。**

#### 2⃝ FS background

将 $\epsilon_k$ 改为 $\epsilon_k-\mu$ 即可，$\mu=E_F$：

$$
\frac{m}{4\pi\hbar^2a_s}=\frac1V\sum_k\Big(\frac{1}{E-2(\epsilon_k-\mu)}+\underbrace{\frac{1}{2\epsilon_k}}_{\text{来自 renormalization}}\Big)=g(E).
$$

**完全不稳定，无论 $a_s$ 取何值都有更稳定的对激发** $\Rightarrow$ reconstruction of GS。

## 2.2　BCS MF Hamiltonian

$$
gA^\dagger A=\langle gA^\dagger\rangle A+A^\dagger\langle gA\rangle+\underbrace{\big(gA^\dagger A-\langle gA^\dagger\rangle A-A^\dagger\langle gA\rangle\big)}_{=\,g(A^\dagger-\langle A^\dagger\rangle)(A-\langle A\rangle)-g\langle A^\dagger\rangle\langle A\rangle},
$$

忽略涨落 $g(A^\dagger-\langle A^\dagger\rangle)(\hat A-\langle \hat A\rangle)$，从而

$$
gA^\dagger A=\langle gA^\dagger\rangle A+A^\dagger\langle gA\rangle-\frac{\langle gA^\dagger\rangle\langle gA\rangle}{g}.
$$

**考虑 c.o.m 动量为 0：$q=0$。**

$$
\begin{aligned}
\hat{\mathcal H}&=\sum_{k\sigma}(\epsilon_k-\mu)c_{k\sigma}^\dagger c_{k\sigma}+\frac gV\sum_{kk'q}c_{k+\frac q2\uparrow}^\dagger c_{-k+\frac q2\downarrow}^\dagger c_{-k'+\frac q2\downarrow}c_{k'+\frac q2\uparrow}\\
&=\sum_{k\sigma}(\epsilon_k-\mu)c_{k\sigma}^\dagger c_{k\sigma}+\frac gV\sum_{kk'}c_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger c_{-k'\downarrow}c_{k'\uparrow}\\
&=\sum_{k\sigma}(\epsilon_k-\mu)c_{k\sigma}^\dagger c_{k\sigma}+\frac gV\Big(\underbrace{\sum_kc_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger}_{A^\dagger}\Big)\Big(\underbrace{\sum_{k'}c_{-k'\downarrow}c_{k'\uparrow}}_{A}\Big).
\end{aligned}
$$

**取 $\Delta=-\frac gV\sum_k\langle c_{-k\downarrow}c_{k\uparrow}\rangle=\langle gA^\dagger\rangle$；$\Delta$ 有自由 phase factor，取为正实数。** 从而

$$
\begin{aligned}
\hat H_{\rm BCS}&=\sum_{k\sigma}(\epsilon_k-\mu)c_{k\sigma}^\dagger c_{k\sigma}\ \underbrace{-\ \Delta\sum_kc_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger-\Delta\sum_kc_{-k\downarrow}c_{k\uparrow}-\frac{\Delta^2V}{g}}_{\text{MF Approx}}\\
&=\sum_k\Big[\begin{pmatrix}c_{k\uparrow}^\dagger & c_{-k\downarrow}\end{pmatrix}\begin{pmatrix}\epsilon_k-\mu & -\Delta\\ -\Delta & -(\epsilon_k-\mu)\end{pmatrix}\begin{pmatrix}c_{k\uparrow}\\ c_{-k\downarrow}^\dagger\end{pmatrix}+(\epsilon_k-\mu)\Big]-\frac{\Delta^2V}{g}\\
&=\sum_k\big[\mathcal E_k(\alpha_k^\dagger\alpha_k-\beta_k\beta_k^\dagger)+(\epsilon_k-\mu)\big]-\frac{\Delta^2V}{g}\\
&=\sum_k\big[\mathcal E_k(\alpha_k^\dagger\alpha_k+\beta_k^\dagger\beta_k)-(\mathcal E_k-\epsilon_k+\mu)\big]-\frac{\Delta^2V}{g}.
\end{aligned}
$$

> **【新能谱与新准粒子（此时为幺正变换）】**
> 
> $$\mathcal E_k=\sqrt{(\epsilon_k-\mu)^2+\Delta^2},\qquad \begin{cases}\alpha_k=u_kc_{k\uparrow}-v_kc_{-k\downarrow}^\dagger\\ \beta_k^\dagger=v_kc_{k\uparrow}+u_kc_{-k\downarrow}^\dagger\end{cases}$$
> 
> $$u_k^2=\frac12\Big(1+\frac{\epsilon_k-\mu}{\mathcal E_k}\Big),\quad v_k^2=\frac12\Big(1-\frac{\epsilon_k-\mu}{\mathcal E_k}\Big)$$
>

$\alpha_k$、$\beta_k$ 仍满足 Fermionic Anticommutation Relation。

## 2.3　Diagonalization

#### 1⃝ New GS

$\alpha_k|BCS\rangle=0$，$\beta_k|BCS\rangle=0$，从而

$$
{}|BCS\rangle=\prod_k\big(\underbrace{u_k}_{\text{空态}}+\underbrace{v_kc_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger}_{\text{pairing}}\big)|0\rangle\qquad\text{{（叠加态）}}.
$$

$$
\begin{aligned}
\alpha_k|BCS\rangle&=(u_kc_{k\uparrow}-v_kc_{-k\downarrow})\prod_k(u_k+v_kc_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger)|0\rangle
=(u_kc_{k\uparrow}-v_kc_{-k\downarrow})v_kc_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger|0\rangle\\
&=u_kv_k\underbrace{c_{k\uparrow}c_{k\uparrow}^\dagger}_{(1-c_{k\uparrow}^\dagger c_{k\uparrow})}c_{-k\downarrow}^\dagger|0\rangle-v_k^2c_{-k\downarrow}c_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger|0\rangle
=u_kv_kc_{-k\downarrow}^\dagger|0\rangle+v_k^2c_{k\uparrow}^\dagger|0\rangle .
\end{aligned}
$$

momentum distribution：$n_{k\sigma}=|v_k|^2$。

#### 2⃝ 零点能，gap function

$$
E_{\rm BCS}=\sum_k\big[(\epsilon_k-\mu)-\mathcal E_k\big]-\frac{\Delta^2V}{g},
$$

$$
\langle BCS|H_{\rm BCS}|BCS\rangle=E_{\rm BCS}\ \Rightarrow\ \Delta=-\frac gV\sum_kv_ku_k=-\frac gV\sum_k\frac{\Delta}{2\mathcal E_k}\;\Big(=-\frac gV\sum_k\frac{\Delta}{2\sqrt{(\epsilon_k-\mu)^2+\Delta^2}}\Big).
$$

自洽求解，但有发散问题。 renormalization：

$$
\frac{m}{4\pi\hbar^2a_s}=\frac1g+\frac1V\sum_k\frac{1}{2\epsilon_k},
$$

$$
-\frac gV\sum_k\frac{1}{2\mathcal E_k}
=\frac{\overbrace{\frac1V\sum_k\Big(\frac{1}{2\mathcal E_k}-\frac{1}{2\epsilon_k}\Big)+\frac{m}{4\pi\hbar^2a_s}}^{=0}+\frac1V\sum_k\frac{1}{2\epsilon_k}-\frac{m}{4\pi\hbar^2a_s}}{\frac1V\sum_k\frac{1}{2\epsilon_k}-\frac{m}{4\pi\hbar^2a_s}}=1,
$$

从而

> **【gap equation（用来确定 $\Delta$）】**
> 
> $$-\frac{m}{4\pi\hbar^2a_s}=\frac1V\sum_k\Big(\frac{1}{2\mathcal E_k}-\frac{1}{2\epsilon_k}\Big)\quad\Big(\text{or }\frac{\partial E_{\rm BCS}}{\partial\Delta}=0\Big)$$
> 
> $$\Longrightarrow\ -\frac{m}{4\pi\hbar^2a_s}=\frac1V\sum_k\Big(\frac{1}{2\sqrt{(\epsilon_k-\mu)^2+\Delta^2}}-\frac{1}{2\epsilon_k}\Big)$$
>

#### 3⃝ excitation spectrum

$$
\left.\begin{array}{l}\alpha_{k_0}^\dagger|BCS\rangle\\ \beta_{k_0}^\dagger|BCS\rangle\end{array}\right\}\Rightarrow\Delta E=\mathcal E_{k_0},\qquad \alpha_{k_0}^\dagger\beta_{k_0}^\dagger|BCS\rangle\Rightarrow\Delta E=2\mathcal E_{k_0}.
$$

$\Delta\to0$ 时

$$
\begin{cases}
u_k^2=\frac12\Big(1+\frac{\epsilon_k-\mu}{\sqrt{(\epsilon_k-\mu)^2+\Delta^2}}\Big)\to\frac12\Big(1+\frac{\epsilon_k-\mu}{|\epsilon_k-\mu|}\Big)=\theta(\epsilon_k-\mu)\\[8pt]
v_k^2=\frac12\Big(1-\frac{\epsilon_k-\mu}{\sqrt{(\epsilon_k-\mu)^2+\Delta^2}}\Big)\to\frac12\Big(1-\frac{\epsilon_k-\mu}{|\epsilon_k-\mu|}\Big)=\theta(\mu-\epsilon_k)
\end{cases}
$$

$$
\begin{array}{lll}
\epsilon_k<\mu,\ k< k_F: & \alpha_k^\dagger=u_kc_{k\uparrow}^\dagger-v_kc_{-k\downarrow}\to c_{-k\downarrow}, & \text{FS 下的 hole excitation}\\
 & \beta_k^\dagger=v_kc_{k\uparrow}+u_kc_{-k\downarrow}^\dagger\to c_{k\uparrow}, & \\[4pt]
\epsilon_k>\mu,\ k>k_F: & \alpha_k^\dagger\to c_{k\uparrow}^\dagger,\quad \beta_k^\dagger\to c_{k\downarrow}^\dagger & \text{FS 上的 particle excitation}
\end{array}
$$

## 2.4　Physical Interpretation of BCS Pairing

![图 3](/posts/cold-atom-course-notes-2/fig_3.png)

取 $k\in FS$，从而 $-k\in FS$。$\Delta=0$ 时 (a) 中四个态 degenerate，因为 FS 上 FL 激发 Gapless（pairing in $k$-space）。 $\Rightarrow$ 引入空态 & Pairing 态的 Couple（简并微扰），**产生更稳定基态，在 FS 附近最明显，非 FS 附近也有类似 pairing**。

## 2.5　BCS–BEC Crossover

参数 $-\frac{1}{k_Fa_s}$。

![图 4](/posts/cold-atom-course-notes-2/fig_4.png)

positive $a_s\Rightarrow$ bound state：$E_b=-\frac{\hbar^2}{ma_s^2}\Rightarrow\mu=-\frac{\hbar^2}{2ma_s^2}$，molecular boson of size $a_s$。

**BEC Limit**：$|a_s|\ll\frac{1}{k_F}$，$E_b\gg\frac{\hbar^2k_F^2}{2m}$ $\to$ loses Fermionic feature，可发生 BEC。

negative $a_s\Rightarrow$ pairing in momentum space around FS surface。

改写 BCS w.f.

$$
{}|BCS\rangle\propto\prod_k\Big(1+\frac{v_k}{u_k}c_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger\Big)|0\rangle=\exp\Big\{\sum_k\frac{v_k}{u_k}c_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger\Big\}|0\rangle,\qquad \tilde g_k=\frac{v_k}{u_k}=\frac{\Delta}{\mathcal E_k+(\epsilon_k-\mu)} .
$$

Normalization factor $A=\sum_k|\tilde g_k|^2$，$g_k=\tilde g_k/\sqrt A$，从而 $\sum_k|g_k|^2=1$。 定义 paired fermion 产生算符

$$
b^\dagger=\sum_kg_k\,c_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger .
$$

Cooper Pair Wave function：

$$
\psi(\vec r)=\frac{1}{\sqrt{(2\pi)^3}}\int\mathrm d^3k\,g_k\,e^{i\vec k\cdot\vec r}\qquad\text{（若 $k\uparrow$ 与 $-k\downarrow$ 相互 bound 在 real space）}.
$$

为能描述 BEC，应有 $[b,b^\dagger]\approx1$；actually

$$
[b,b^\dagger]=\sum_k|g_k|^2(1-n_{k\uparrow}-n_{-k\downarrow})
$$

可见此时出现 Bosonic Operator 条件为 $n_{k\uparrow},n_{-k\downarrow}\to0$。 **届时** $|\Psi\rangle\propto e^{\sqrt A\,b^\dagger}|0\rangle$（BEC 中的 Coherent State）。以上大致介绍 BCS–BEC Cross Over 过程及条件。

## 2.6　Chemical Potential & Gap Equation

这两个结果来自 2 self-consistent eqn.：

1.  gap equation：$-\dfrac{m}{4\pi\hbar^2a_s}=\dfrac1V\sum_k\Big(\dfrac{1}{2\mathcal E_k}-\dfrac{1}{2\epsilon_k}\Big)$；

2.  number equation：$N_\sigma=\sum_kn_{k\sigma}=\sum_k|v_k|^2$，$N_\uparrow=N_\downarrow=N$，从而

$$
\frac{k_F^3}{6\pi^2}=n=\frac{1}{2V}\sum_k\Big(1-\frac{\epsilon_k-\mu}{\mathcal E_k}\Big),\qquad E_F=\frac{\hbar^2k_F^2}{2m}.
$$

旁注（Fermi 球计数）：$N=\int\frac{\mathrm d\omega}{h^3}=$ $=\frac{4\pi}{(2\pi)^3}\frac{k_F^3}{3}=\frac{k_F^3}{6\pi^2}$。

## 2.7　无量纲化以便数值求解

令

$$
\begin{cases}\tilde k=k/k_F\\ \tilde\mu=\mu/E_F\\ \tilde\Delta=\Delta/E_F\end{cases}\qquad
\begin{array}{ll}
\text{gap}: & -\dfrac{m}{4\pi\hbar^2a_s}=\dfrac1V\sum_k\Big(\dfrac{1}{2\mathcal E_k}-\dfrac{1}{2\epsilon_k}\Big)\\[10pt]
 & \dfrac{1}{4\pi}\Big(-\dfrac{1}{k_Fa_s}\Big)=\displaystyle\int\frac{\mathrm d^3\tilde k}{(2\pi)^3}\Big(\frac{1}{\big((\tilde k^2-\tilde\mu)^2+\tilde\Delta^2\big)^{1/2}}-\frac{1}{\tilde k^2}\Big)\\[14pt]
\text{num}: & \dfrac{k_F^3}{6\pi^2}=\dfrac{1}{2V}\sum_k\Big(1-\dfrac{\epsilon_k-\mu}{\mathcal E_k}\Big)\\[10pt]
 & \dfrac{1}{6\pi^2}=\dfrac12\displaystyle\int\frac{\mathrm d^3\tilde k}{(2\pi)^3}\Big(1-\frac{\tilde k^2-\tilde\mu}{\big((\tilde k^2-\tilde\mu)^2+\tilde\Delta^2\big)^{1/2}}\Big)
\end{array}
$$

![图 5](/posts/cold-atom-course-notes-2/fig_5.png)

## 2.8　BCS Limit

$\Delta\ll\mu$，$\mu\simeq E_F$，从而

> **【BCS limit】**
> 
> $$\Delta=\frac{8E_F}{e^2}\exp\Big(\frac{\pi}{2k_Fa_s}\Big)$$
>

仅在 FS 附近 $\Delta$ 的范围内有变化。

## 2.9　BEC Limit

此时 spin-$\uparrow$ & $\downarrow$ fermions form bounded pair。 $\mu<0$ 且 $|\mu|\gg\Delta$ 时有 $|\epsilon_k-\mu|\ge-\mu\gg\Delta$（**从渐近线可以看出**）。

#### 1⃝ zeroth order of $\Delta$ recovers the 2-body bound state gap equation

$$
-\frac{m}{4\pi\hbar^2a_s}=\sum_k\Big(\frac{1}{2(\epsilon_k-\mu)}-\frac{1}{2\epsilon_k}\Big),\qquad \mathcal E_k\to\epsilon_k-\mu\ \Rightarrow\ \begin{cases}v_k^2\simeq0\\ n_{k\sigma}\simeq0\end{cases}
$$

从而此时可以有 $[b,b^\dagger]=\sum|g_k|^2=1$，**确实是 Boson**。令 $2\mu=E_b$ 得 $\frac{\mu}{E_F}=-\big(\frac{1}{k_Fa_s}\big)^2$。

$$
\tilde g_k=\frac{v_k}{u_k}=\frac{\Delta}{\mathcal E_k+(\epsilon_k-\mu)}\approx\frac{\Delta}{2(\epsilon_k-\mu)}\approx\frac{\Delta}{-2\mu}\big(1-k^2a_s^2\big)
$$

**$k$ 空间分布范围 $\frac{1}{a_s}$，从而 real space size $\sim a_s$。**

#### 2⃝ First order correction of $\Delta$

**体现 interaction between molecules，从而有 BEC。** number eqn. $\frac{k_F^3}{6\pi^2}=n=\frac{1}{2V}\sum_k\Big(1-\frac{\epsilon_k-\mu}{\sqrt{\Delta^2+(\epsilon_k-\mu)^2}}\Big)$ gives

$$
\frac{16}{3\pi}=\Big(\frac{\Delta}{E_F}\Big)^2\sqrt{\frac{E_F}{-\mu}},\qquad\text{代入 }\frac{\mu}{E_F}=-\frac{1}{(k_Fa_s)^2}\text{ 得}\quad \Delta=4E_F/\sqrt{3\pi k_Fa_s}.
$$

从而确实存在 BEC Limit：$\frac{\Delta}{-\mu}\sim(k_Fa_s)^{3/2}\ll1$。

gap eqn in 1st order of $\Delta$：

$$
-\frac{\pi}{4k_Fa_s}=-\frac\pi4\sqrt{\frac{-\mu}{E_F}}-\frac{\sqrt{-\mu/E_F}\,\pi}{64}\Big(\frac{\Delta}{-\mu}\Big)^2 .
$$

1st correction of $\mu$：

$$
\frac{\mu}{E_F}=-\frac{1}{(k_Fa_s)^2}\Big(1-\frac18\Big(\frac{\Delta}{-\mu}\Big)^2\Big)=-\frac{1}{(k_Fa_s)^2}+\frac{2k_Fa_s}{3\pi}.
$$

Chemical potential of molecule：

$$
\mu_m=2\mu=-\frac{\hbar^2}{ma_s^2}+\underbrace{\frac{4\pi\hbar^2\overbrace{(2a_s)}^{\text{分子间 Scattering Length}}}{\underbrace{(2m)}_{\text{分子质量}}}n_m}_{\text{interaction}}
$$

$\Downarrow$ MF Method of BEC gives $\Rightarrow\mu=Un_0$，$U=\frac{4\pi\hbar^2a_s}{m}$。 给出对应 Bosonic pair 之间二体作用的散射长度为 $2a_s=a_m$；严格 4-body $\Rightarrow a_m=0.6a_s$，总之 $a_m\sim a_s$。 也证明一个类似 hard core 的 Bosonic pair 有 $a_s$ 的 real space size。

> **【Summary（BEC limit）】**
>
> $\tilde g_k$ $k$ 空间分布范围 $\sim1/a_s\Rightarrow$ real space size $a_s$；  
> zeroth order $\to\mu\approx\frac12E_b=-\frac{\hbar^2}{2ma_s^2}$；  
> 1st order $\to$ num eqn. $\to\Delta\propto\frac{1}{\sqrt{k_Fa_s}}$；gap eqn $\to\mu=\frac12E_b+Un_m\to a_m\sim a_s\to$ real space size $a_s$。

## 2.10　Excitation & Superfluidity

![图 6](/posts/cold-atom-course-notes-2/fig_6.png)

## 2.11　2 types of Low-E excitation

#### 1⃝ fermionic

即 $\alpha_k^\dagger$、$\beta_k^\dagger$，其 Dispersion 由 $\mathcal E_k$ 决定。

![图 7](/posts/cold-atom-course-notes-2/fig_7.png)

(iii) intermediate regime：

![图 8](/posts/cold-atom-course-notes-2/fig_8.png)

#### 2⃝ Bosonic Mode

即 diatomic molecule 的 phonon mode。 BEC 中易理解，因为 real space 有 molecule； BCS 中对应 phonon mode 来自 c.o.M 动量，但 $H_{\rm BCS}$ 在 $p_{\rm c.o.M}=0$ 中考虑，应用 random phase approximation（RPA）解。 结论：BCS 比 BEC 中 phonon mode 声速大。

从而 BCS 中以 Fermionic Mode 为主导（更低能），BEC 中以 Bosonic Mode 为主导（Fermionic gap 很大）。

## 2.12　Intermediate Regime

复杂！

1.  non-perturbative when $|a_s|$ 很大 ；

2.  需同时关注 Bosonic & Fermionic Mode。

## Chap. 7　Non-interacting Band

## 3.1　Band Theory

### 1D Lattice

discrete translational symmetry 将不同 $k$ 耦合： $V(x)=V(x+R)\Rightarrow$ e.g.

$$
V(x)=V_0\cos^2(k_0x)=\frac{V_0}{4}\big[e^{-2ik_0x}+e^{2ik_0x}+2\big],
$$

从而 $Ve^{ikx}\to e^{i(k\pm2k_0)x}$：$|k\rangle$ 与 $|k\pm 2nk_0\rangle$ 耦合。 可将 $\pm[(2n-1)k_0,(2n+1)k_0]$ 的态放入同一个 $[-k_0,k_0]$ 的 1BZ 中， 从而耦合的态有相同 $k$、不同能量 $\Rightarrow$ **用 Band Index $m$ 标记**。 对一个 $k$ 的 sub block of Hamiltonian：

$$
\begin{pmatrix}
\ddots & \ddots & & \\
\ddots & \frac{\hbar^2(k+n2k_0)^2}{2m} & \frac{V_0}{4} & \\
 & \frac{V_0}{4} & \ddots & \ddots\\
 & & \ddots & \ddots
\end{pmatrix}
\ \longrightarrow\ \text{对角化，用 $k$、$m$：$n(k)$ 第 $m$ 个本征态}
$$

（对角元：自由电子能量；非对角元 $\frac{V_0}{4}$：耦合。）从而

$$
\psi_k^m(x)=\frac{1}{\sqrt L}\sum_nu_n^m(k)\,e^{i(k+n2k_0)x}\qquad\text{（新的本征态：Bloch Wave Function）}.
$$

BZ 边界修正大，简并微扰 $\Rightarrow$ Band Repulsion & Band Gap。

### Insulator 分类

$$
\text{Insulator：有 Charge Gap}\ \begin{cases}
\text{Band Insulator}\ \begin{cases}\text{topological}\\ \text{topological trivial}\end{cases}\quad\text{{（由满带的拓扑性质决定）}}\\[10pt]
\text{Mott Insulator}\ \Rightarrow\ \text{interaction}
\end{cases}
$$

### Higher dimensional

1⃝ Indirect Band Gap；2⃝ Van Hove Singularity inside a band（local max/min，saddle point）。

### Wannier Wave function

$$
w_m(x-x_i)=\frac{1}{\sqrt{N_s}}\sum_ke^{-ikx_i}\psi_k^m(x),\qquad x_i=(2i+1)\pi/2k_0\ \text{labels the site index}.
$$

利用 Wannier wave function 可以构造波函数：

$$
\psi_k^m(x)=\frac{1}{\sqrt{N_s}}\sum_ie^{ikx_i}w_m(x-x_i).
$$

Wannier w.f. 构成一组正交完备的 Single Particle Basis：

$$
\int w_m^*(x-x_i)\,w_{m'}(x-x_j)\,\mathrm dx=\delta_{mm'}\delta_{ij}.
$$

### Maximally Localized Wannier w.f. (TB Model)

由于 $\tilde\psi_k^m(x)=e^{i\theta_m(k)}\psi_k^m(x)$，$\theta_m(k_0)=\theta_m(-k_0)$（有 momentum dependent phase d.o.f.）， 可选取 $\theta_m(k)$ s.t. $\tilde\psi_k^m(x)$ maximally localized（结论要求 $\theta_m(k)$ uniform in $k$-space）。

### TB Model

field operator $\hat\psi(\vec r)=\sum_{m,R_i}\hat b_{m,i}\,w_m(\vec r-\vec R_i)$。一般的 2nd Quantized Hamiltonian

$$
\hat H=\int\mathrm d^3r\,\hat\psi^\dagger(\vec r)\Big[-\frac{\hbar^2}{2m}\nabla^2+U(\vec r)\Big]\hat\psi(\vec r)+\frac12\int\mathrm d^3r_1\mathrm d^3r_2\,\hat\psi^\dagger(\vec r_1)\hat\psi^\dagger(\vec r_2)V(\vec r_1,\vec r_2)\hat\psi(\vec r_2)\hat\psi(\vec r_1).
$$

从而 General Lattice Model Gives

$$
\hat H=-\sum_{ijm}J_{ij}^m\,b_{m,i}^\dagger b_{m,j}+\frac12U_{iji'j'}^{mnm'n'}\sum_{\substack{mnm'n'\\ iji'j'}}b_{m,i}^\dagger b_{m',i'}^\dagger b_{n,j}b_{n',j'}-\mu\sum_{i,m}b_{m,i}^\dagger b_{m,i},
$$

其中 $J_{ij}^m$ 考虑了 inter-site hopping，$\mu$ 考虑 onsite potential。

简化：ignore band index（single band model）；由于 $w_m$ 取为 maximally localized，可仅考虑 n.n. $J$，仅考虑 onsite interaction。 从而变为 Hubbard model：

> **【Hubbard model】**
> 
> $$H=-J\sum_{\langle ij\rangle,\sigma}c_{i\sigma}^\dagger c_{j\sigma}+U\sum_in_{i\uparrow}n_{i\downarrow}-\mu\sum_{i\sigma}n_{i\sigma}$$
>

忽略 $U$ 则为 TB Band Model。进一步，可引入 Fourier Transformation

$$
b_i=\frac{1}{\sqrt{N_s}}\sum_kb_ke^{ik\cdot r_i},\qquad k\in1\text{BZ}.
$$

对于 cubic lattice，从而

$$
-J\sum_{\langle ij\rangle}b_i^\dagger b_j=-2J\sum_k\big[\cos(\vec k\cdot\hat x)+\cos(\vec k\cdot\hat y)+\cos(\vec k\cdot\hat z)\big]b_k^\dagger b_k .
$$

## 3.2　Dirac Semimetal

### HoneyComb Lattice

一个 unit cell 包含 A、B site。

![图 9](/posts/cold-atom-course-notes-2/fig_9.png)

$$
\vec a_1=(0,\sqrt3)a,\quad \vec a_2=\Big(\frac32,-\frac{\sqrt3}{2}\Big)a,\quad \Big(\vec a_3=\Big(-\frac32,-\frac{\sqrt3}{2}\Big)a\Big)
$$

$$
\longrightarrow\ \text{reciprocal lattice}\quad \vec b_1=\frac{2\pi}{a}\Big(\frac13,\frac{1}{\sqrt3}\Big),\quad \vec b_2=\frac{2\pi}{a}\Big(\frac23,0\Big).
$$

如图 (b) 所示取 1BZ，$\vec K=\frac{2\pi}{a}\big(0,\frac{2}{3\sqrt3}\big)$，$\vec K'=\frac{2\pi}{a}\big(0,-\frac{2}{3\sqrt3}\big)$（之后发现 $K$、$K'$ 为 Dirac Point）。

$$
\hat H=-J_1\sum_{\langle ij\rangle}\big(c_{B,j}^\dagger c_{A,i}+\text{h.c.}\big)\ \Big\downarrow\ \text{写成 Bloch Hamiltonian}
$$

![图 10](/posts/cold-atom-course-notes-2/fig_10.png)

$$
\hat H=\sum_k\begin{pmatrix}c_A^\dagger(k) & c_B^\dagger(k)\end{pmatrix}\hat H(\vec k)\begin{pmatrix}c_A(k)\\ c_B(k)\end{pmatrix},\qquad
\hat H(\vec k)=-J_1\begin{pmatrix}0 & 1+e^{i\vec k\cdot\vec a_3}+e^{-i\vec k\cdot\vec a_2}\\ 1+e^{-i\vec k\cdot\vec a_3}+e^{i\vec k\cdot\vec a_2} & 0\end{pmatrix}.
$$

左下元对应 $c_B^\dagger c_A$（从 A $\to$ B）：1⃝ $1$：同一个 unit cell；2⃝ $e^{i\vec k\cdot\vec a_2}$：向 $\vec a_2$ 方向的下一个 unit cell；3⃝ $e^{-i\vec k\cdot\vec a_3}$：向 $-\vec a_3$ 方向的下一个 unit cell。 note：$e^{i\vec k\cdot(\text{hopping 方向})}$。

$\hat H(k)$ 之后可写为 $H(k)=\vec B(\vec k)\cdot\vec\sigma$ $\Rightarrow$ 对应 Eigenvalue 为 $\pm|\vec B(\vec k)|$。此时 $B_z=0$，

$$
B_x=-J_1\big(1+\cos(\vec k\cdot\vec a_3)+\cos(\vec k\cdot\vec a_2)\big),\qquad B_y=J_1\big(\sin(\vec k\cdot\vec a_3)-\sin(\vec k\cdot\vec a_2)\big).
$$

发现 $|\vec B(\vec K)|=|\vec B(\vec K')|=0\Rightarrow$ Dirac Point $\Rightarrow$ Dirac Semimetal。

### Stability of Dirac Point

引入微扰：1⃝ 次近邻（无相位）；2⃝ hopping 强度改变；3⃝ 次次近邻。

$$
H(k)=\begin{pmatrix}\Lambda_1 & 1+\Lambda_2e^{i\vec k\cdot\vec a_2}+\Lambda_2e^{-i\vec k\cdot\vec a_2}+\Lambda_3\\ 1+\Lambda_2^*e^{-i\vec k\cdot\vec a_2}+\Lambda_2^*e^{i\vec k\cdot\vec a_2}+\Lambda_3^* & \Lambda_1\end{pmatrix}
$$

这仅改变 Dirac Point 位置，不会使其消失。

### Equation for Dirac/Weyl Points

若 $B_z=0$，对 2D 系统

$$
\begin{cases}B_x(k_x,k_y)=0\\ B_y(k_x,k_y)=0\end{cases}\Rightarrow\ \text{2 Eqns 2 Variables，一般总有解}
$$

（无解对应 $K$ 与 $K'$ 的 merge $\Rightarrow$ 一般 Insulator。） 若 $B_z\neq0$，对 2D 系统 $\Rightarrow$ 3 Eqns 2 Variables，一般无解； 若 $B_z\neq0$，对 3D 系统，总有解 $\Rightarrow$ Weyl Point & Weyl Semimetal。

### Topology in Dirac Semimetal

考察一个映射的拓扑分类：$K$ 点附近一圈 $q=k-K\longrightarrow\hat B(k)=\frac{\vec B(k)}{|\vec B(k)|}$。

![图 11](/posts/cold-atom-course-notes-2/fig_11.png)

一般而言是 $S^1\to S^2$，$\pi_1(S^2)$ Trivial；但 $B_z=0$，故为 $\pi_1(S^1)=\mathbb Z$，可按照 winding number 分类。 在 $K$、$K'$ 附近的一圈，对应 winding number 相反。

### Why nonzero winding number（topological invariant）？

因为在 $K$、$K'$ 点，$|\vec B(K)|=|\vec B(K')|=0$，从而 $\hat B(k)$ not well-defined。 这类似 Vortex，在 core 处 $n\to0$，从而 phase not well-defined。 两者均为 topological defect；当 map-not-well-defined-point 经过考察的 $S^1$（原像）边界时，从而有**拓扑数的不连续变化**。

在 Weyl Semimetal 中，可用 $S^2$ 包围 Weyl Point（或体系一个区域）： $S^2$ 上的 $k$ 点 $\longrightarrow\hat B(k)=\vec B(k)/|\vec B(k)|\in S^2$。 此时不必 $B_z=0$，$\pi_2(S^2)=\mathbb Z$ 对应 Chern number。**这在 Real Space 的对应为 Monopole（磁单极子）。**

### Symmetry Protection of $B_z(k)=0$

n.n. hopping Honeycomb Lattice 有 Inversion Symmetry（A$\leftrightarrow$B）与 TRS。

#### 1⃝ IS（A$\leftrightarrow$B）（$k\to-k$ 对 Bloch Hamiltonian）

从而 Bloch Hamiltonian 变化为

$$
H(k)\to\underbrace{\sigma_x}_{\text{将 A、B 对换}}\hat H(-k)\sigma_x=\hat H(k)\qquad\text{{（Inverse 后系统不变）}},
$$

$$
\text{从而}\quad \begin{array}{ll} B_x(k)=B_x(-k) & \sigma_x\sigma_x\sigma_x=\sigma_x\\ B_y(k)=-B_y(-k) & \sigma_x\sigma_y\sigma_x=-\sigma_y\\ B_z(k)=-B_z(-k) & \sigma_x\sigma_z\sigma_x=-\sigma_z\end{array}
$$

#### 2⃝ TRS（$k\to-k$ in $H(k)$）并取共轭

$$
\mathcal T\hat H(-k)\mathcal T^{-1}=\hat H(k),\qquad\text{从而}\quad \begin{array}{ll} B_x(k)=B_x(-k) & \mathcal T\sigma_x\mathcal T^{-1}=\sigma_x\\ B_y(k)=-B_y(-k) & \mathcal T\sigma_y\mathcal T^{-1}=-\sigma_y\\ B_z(k)=B_z(-k) & \mathcal T\sigma_z\mathcal T^{-1}=\sigma_z\end{array}
$$

> **【Symmetry protection】**
>
> 从而 IS + TRS $\Rightarrow B_z=0$。

## 3.3　Topological Band Insulator

**之前的 Topological defect 考察形如 BZ 边界的 $S^{d-1}$ 到 Wave Function Space 的 Map 的 Topology；** 现在考察 entire BZ $\to$ Wave Function Space。

### 1D：SSH

![图 12](/posts/cold-atom-course-notes-2/fig_12.png)

$$
\begin{align}
\hat H&=-J_1\Big(\sum_i\hat c_{A,i}^\dagger\hat c_{B,i}+\text{h.c.}\Big)-J_2\Big(\sum_i\hat c_{A,i+1}^\dagger\hat c_{B,i}+\text{h.c.}\Big). \qquad(7.45)
\end{align}
$$

This Hamiltonian can be written in the momentum space as

$$
\begin{align}
\hat H&=\sum_k\big(\hat c_A^\dagger(k),\hat c_B^\dagger(k)\big)H(k)\begin{pmatrix}\hat c_A(k)\\ \hat c_B(k)\end{pmatrix}, \qquad(7.46)
\end{align}
$$

where the matrix is given by

$$
\begin{align}
H(k)&=\begin{pmatrix}0 & J_1+J_2e^{-ika}\\ J_1+J_2e^{ika} & 0\end{pmatrix}. \qquad(7.47)
\end{align}
$$

由于 Symmetry Protection（IS + TRS），$B_z=0$，从而 $\text{BZ}\cong S^1\longrightarrow\hat B(k)\in S^1$（Equator of Bloch Sphere），有 $\pi_1(S^1)=\mathbb Z$ 的 nontrivial 拓扑分类。 **注意此时开始考查 entire BZ as a manifold。** Specifically，我们给出一个具体的 Map 形式

$$
w=\frac1\pi\int_{-\pi}^{\pi}\mathrm dk\,\hat B_x(k)\,\partial_k\hat B_y(k) ,
$$

此即 winding number，它仅在系统发生“非连续”的 Topological Phase Transition 时改变。 具体而言，$J_1=J_2$ 时有 Gap Closing，此时 BZ 上有一点 gapless $\Rightarrow$ 对应 $|\vec B(k)|=0$，即**topological defect**（因为没有良定的 $\hat B(k)$）。 由于 $B_z=0$ involves Symmetry Protection $\Rightarrow$ SPT（symmetry-protected topological phase）。

### 2D：Haldane Model

（Haldane 仅 break TRS）

- 引入带 phase 的 next nearest neighboring hopping $\hookrightarrow$ Break TRS，respect IS；

- 引入 A、B site 不同的 potential $\hookrightarrow$ Break IS，respect TRS。

> **【Haldane model】**
> 
> $$H=-J_1\sum_{\langle ij\rangle}\big(\hat c_{B,j}^\dagger\hat c_{A,i}+\text{h.c.}\big)+J_2\sum_{\langle \langle ij\rangle\rangle}\big(e^{-i\phi}\hat c_{A,j}^\dagger\hat c_{A,i}+e^{i\phi}\hat c_{B,j}^\dagger\hat c_{B,i}+\text{h.c.}\big) +M\sum_i\big(\hat c_{A,i}^\dagger\hat c_{A,i}-\hat c_{B,i}^\dagger\hat c_{B,i}\big)$$
>

#### 如何破坏 TRS 而保证 IS

![图 13](/posts/cold-atom-course-notes-2/fig_13.png)

### Chern Insulator & Chern number

$$
\text{此时}\quad \left.\begin{array}{l}B_x=-J_1\big(1+\cos(\vec k\cdot\vec a_3)+\cos(\vec k\cdot\vec a_2)\big)\\ B_y=J_1\big(\sin(\vec k\cdot\vec a_3)-\sin(\vec k\cdot\vec a_2)\big)\end{array}\right\}\text{不变},\qquad B_z=M+2J_2\sin\phi\sum_\alpha\sin(\vec k\cdot\vec a_\alpha).
$$

此时 $\text{BZ}\cong T^2\longrightarrow\hat B(k)=\frac{\vec B(k)}{|\vec B(k)|}\in S^2$，可对应 $\pi_2(S^2)=\mathbb Z$（Chern number）。 此处可将 $T^2$ 视为 $S^2$，Homotopy Group 一样。

> **【同样给出 Chern number 定义】**
> 
> $$\mathcal C=\frac{1}{2\pi}\int_{\rm BZ}\mathrm d^2k\,\Omega(k),\qquad \Omega(k)=\underbrace{\frac12\Big(\frac{\partial\hat B}{\partial k_x}\times\frac{\partial\hat B}{\partial k_y}\Big)\cdot\hat B}_{\text{Berry Curvature}}$$
>

一般 Chern number 是对应特定 Band 而言。此处为 2-band model，从而 $\mathcal C$ 为与 $\hat B$ 平行方向对应 Band 的 Chern number，反平行则为 $-\mathcal C$。

### nonzero Chern number

要求 $\text{BZ}\to S^2$ 将 $S^2$ 包一圈（反包一圈）。对于 Haldane model，there’s a short cut： 必须映射到 North Pole & South Pole（**shortcut 在于这竟是充要条件**）：

$$
B_x=B_y=0\ \Rightarrow\ \text{{回忆 Honeycomb：仅可能在 $K$ \& $K'$ 达到}},
$$

则必须 $K$ 与 $K'$ 一个映到 N、一个映到 S，从而 $B_z(K)B_z(K')<0$，从而

> **【Haldane 拓扑相条件】**
> 
> $$-3\sqrt3\,|J_2\sin\phi|< M<3\sqrt3\,|J_2\sin\phi|$$
>

从而得到 Phase Diagram distinguished by Chern number（of upper Band）：

![图 14](/posts/cold-atom-course-notes-2/fig_14.png)

此处 Gap closing 对应拓扑相变也因为 $|\vec B(k)|=0$。

### Summary & Real Space Counterpart

。

；Semimetal；Topological insulator。

Mapping；From a surface $S_{d-1}$ in BZ to BWF space；From entire BZ $T_d$ to BWF space。

Homotopy group；$\Pi_{d-1}(\mathcal M)$；$\Pi_d(\mathcal M)$。

Examples in 1D；—；$\Pi_1(S^1)$: SSH model (winding number)。

Examples in 2D；$\Pi_1(S^1)$: Dirac semimetal (winding number)；$\Pi_2(S^2)$: Haldane model (Chern number)。

Examples in 3D；$\Pi_2(S^2)$: Weyl semimetal (Chern number)；—。

。

Chap. 4 考虑 Real Space $\Sigma\to$ Phase：

$$
\partial\Sigma\ \text{topological defect}\begin{cases}\pi_1(S^1)\ \text{对应 Vortex}\\ \pi_2(S^2)\ \text{对应 Monopole}\end{cases}\qquad \Sigma:\ \pi_2(S^2)\ \text{对应 Skyrmion}
$$

此处 $\Sigma=\mathbb R^2$ 非闭曲面，我们将 $\infty$ 捏成一点（compactify），相当于引入边条件。

## 3.4　Periodical-Driven Lattice

（目标为在冷原子体系实现 Haldane Model）

### 1D Lattice + 运动 $f(t)$ = 加电磁场

$$
H=\frac{p_x^2}{2m}+V\cos^2\big(k(x+f(t))\big)
$$

引入随动坐标系 $\begin{cases}t'\equiv t\\ x'\equiv x+f(t)\end{cases}$（这是一个含时坐标变换，TDSE $\to$ TISE 会带来修正）：

$$
i\hbar\frac{\partial}{\partial t}=i\hbar\frac{\partial}{\partial t'}+i\hbar\frac{\partial}{\partial x'}\frac{\partial x'}{\partial t}=i\hbar\frac{\partial}{\partial t'}-p_x\cdot f'(t),
$$

从而

$$
i\hbar\frac{\partial}{\partial t'}\psi(x',t')=\big[H+p_xf'(t)\big]\psi(x',t')=H'\psi(x',t'),\qquad
H'=\frac{1}{2m}\big(\underbrace{-i\hbar\partial_{x'}+mf'(t)}_{\text{看成 }p_x-A_x}\big)^2+V\cos^2(kx').
$$

则以 $f(t)$ 运动的晶格可以视为加一个电磁场。

### Realizing Haldane Model — Vibrating Honeycomb

Vibrating Honeycomb 即在 Honeycomb 中引入 EM Field。但 Haldane / HoneyComb 为 TB Model。

**Peierls Substitution** — EM field in TB Model：

$$
H=\frac{(\vec p-\vec A(t))^2}{2m}+V(x,y)\ \longrightarrow\ H_{\rm TB}=-J\sum_{\langle ij\rangle}e^{i\vec A(t)\cdot\vec r_{ij}}c_i^\dagger c_j .
$$

但此时 $\phi$ 含时，希望不含时。

### Floquet Problem（有 Discrete Time-translation-Symmetry）

$\hat H(t)=\hat H(t+T)$。时间演化算符

$$
{}|\psi(t)\rangle=\hat U(t)|\psi(0)\rangle,\qquad \hat U(t)=\hat{\mathcal T}e^{-\frac i\hbar\int_0^t\mathrm dt'H(t')} .
$$

我们希望获得一个等效而不含时的 Time-indep. Hamiltonian $\Rightarrow$ Floquet Hamiltonian：

$$
\hat U(T)=\hat{\mathcal T}e^{-\frac i\hbar\int_0^T\mathrm dt'H(t')}=e^{-iH_{\rm eff}T/\hbar}\qquad\text{（{$T$ 为周期}）}.
$$

这样即可以 $H_{\rm eff}$ 为 Hamiltonian（仅在 $t=nT$ 时刻观测）。 而为了不损失过多信息，要求 $\omega\gg$ typical energy（e.g. Band width $W$）。 可以按照 $n\omega$ 展开（$T$ 周期）：

$$
H(t)=\sum_nH_ne^{in\omega t},\qquad H_{\rm eff}=H_0+\sum_n\frac{[H_n,H_{-n}]}{n\hbar\omega}+\underbrace{\cdots}_{\text{高阶微扰}}
$$

2 阶微扰：$\frac{H_nH_{-n}}{n\hbar\omega}$（吸收 $n$ 个光子再放出）与 $\frac{H_{-n}H_n}{-n\hbar\omega}$（放出 $n$ 个光子再吸收）。

Haldane Model，应加入 Circularly Polarized Driving。限制

$$
\text{Band Width}\sim J\ll\omega\ll E_g\sim\text{Band Gap}
$$

这在一般材料中难以实现，但在 Optical Lattice 中可控。

## 参考文献

1.  翟荟. 冷原子物理（课程）. 清华大学高等研究院, 2021 年秋季学期.

2.  Hui Zhai. *Ultracold Atomic Physics*. Cambridge University Press, 2021.
