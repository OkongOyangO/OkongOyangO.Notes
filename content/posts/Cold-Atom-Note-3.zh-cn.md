---
title: "😁冷原子物理Note(3)｜相互作用费米子体系"
date: 2021-12-06T09:46:52+08:00
draft: false
math: true
tags: ["Cold Atoms", "AMO Physics", "Condensed Matter", "Handwritten Notes"]
categories: ["Physics Notes"]
---

继续翟荟老师的**冷原子物理**笔记。本次更新为笔记的第三部分：相互作用的费米子体系。

<!--more-->

费米子体系与玻色子体系不同，因为波函数交换反对称。根据相互作用费米体系的动量分布不连续性、低能激发是否有Gap、基态是否有Ordered State并有对应序参量，可以将费米体系分成三类：

1. 费米液体（Fermi Liquid）

2. BCS态

3. 非费米液体（注意**不是费米液体不一定就是非费米液体**）

本章内容主要包括：Fermi Liquid、BCS与BCS-BEC Crossing。然后不得不继续感叹【高研院教室】+【下午第一节课】真的**太催眠了**，上过课的同学就会发现我笔记直接漏了一个Chapter，因为直接睡过去了（bushi

前两part内容放在这里～有兴趣交流的朋友或者**有兴趣ddw的dl**请不吝赐教！！！

[冷原子物理Note(1)｜单原子光谱 & 二体问题]({{< relref "/posts/Cold-Atom-Note-1.md" >}})

[冷原子物理Note(2)｜相互作用玻色子体系]({{< relref "/posts/Cold-Atom-Note-2.md" >}})

**手写原稿 PDF：**[coldatom_03_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/coldatom_03/coldatom_03_handwritten.pdf)

**LaTeX 排版 PDF：**[coldatom_03_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/coldatom_03/coldatom_03_latex.pdf)

> 原文发表于知乎：<https://zhuanlan.zhihu.com/p/441667308>

---

## 1　Fermi Liquid

2021-11-08

**Free fermions.**

$$
{}|\mathrm{FS}\rangle=\prod_{k< k_F}\hat c_k^\dagger|0\rangle
$$

![图 1](/posts/cold-atom-note-3/fig_1.png)

$$
\hat H=\sum_k(\varepsilon_k-\mu)\hat c_k^\dagger\hat c_k,\qquad \varepsilon_F=\mu=\frac{\hbar^2k_F^2}{2m}.
$$

**Excitations：**

1.  $k< k_F$，$\hat c_k|\mathrm{FS}\rangle$：hole，$n_k:1\to0$，$E=-(\varepsilon_k-\mu)=|\varepsilon_k-\mu|$；

2.  $k>k_F$，$\hat c_k^\dagger|\mathrm{FS}\rangle$：particle，$n_k:0\to1$，$E=|\varepsilon_k-\mu|$。

![图 2](/posts/cold-atom-note-3/fig_2.png)

两个特征，均出现在同一个 $k_F$ 处：

1.  动量分布不连续性（GS）；

2.  gapless fermionic excitation；

这就是 “**Fermi 面**（Fermi surface）” 的特征。引入 interaction 后仍用此定义 Fermi surface。

**有相互作用：**

- 保持 (1)(2) $\to$ **Fermi 液体**（Fermi liquid）；

- 有序态（order parameter，e.g. BCS）；

- 既非 FL 又非 ordered $\to$ **非 Fermi 液体**（Non-Fermi liquid）。

![图 3](/posts/cold-atom-note-3/fig_3.png)

## Transport in FL

两个 free fermion system，$\nabla\mu\neq0$：

![图 4](/posts/cold-atom-note-3/fig_4.png)

$$
I=\int dE\,\big(f(E,\mu_L)-f(E,\mu_R)\big)\,v(E)\,g(E)\,T(E),
$$

其中 $v(E)$：velocity；$g(E)$：DOS；$T(E)$：transmission（进入 tunnel 不被弹回的概率，$T\le1$）。

> <strong>【</strong>Landauer–Büttiker 公式<strong>（Landauer–Büttiker formula）】</strong>
> 
> $$I=\int dE\,\big(f(E,\mu_L)-f(E,\mu_R)\big)\,v(E)\,g(E)\,T(E)$$
>

$$
v=\frac1\hbar\frac{\partial E}{\partial k},\qquad g=\frac{1}{2\pi\,\partial E/\partial k}\quad\text{（1D）}.
$$

（PBC：$k$ 等间距离散化。）

![图 5](/posts/cold-atom-note-3/fig_5.png)

1D：$v\,g=\dfrac1h$。$T=1$（no back scattering），且

$$
f_L-f_R=\begin{cases}1, & E\in\Delta\mu\\ 0, & \text{otherwise}\end{cases}
\quad\Rightarrow\quad I=\frac{\Delta\mu}{h}.
$$

> **【Quantized conductance】**
> 
> $$G=\frac{I}{\Delta\mu}=\frac1h .$$
>

## Fermi Liquid Theory

Important parameters：

1.  **有效质量**（effective mass）：$\varepsilon_k\sim\dfrac{k^2}{2m^*}$；

2.  **准粒子留数**（QP residue） $Z$（一般 $Z<1$）。

![图 6](/posts/cold-atom-note-3/fig_6.png)

一般有相互作用 $\to$ $m^*>m$（dressing）。

## Fermi polaron

2-component：$\uparrow$ 为 $|\mathrm{FS}\rangle$，$\downarrow$ 只有 one particle。

$$
\hat H=\sum_{k\sigma}(\varepsilon_k-\mu_\sigma)\hat c_{k\sigma}^\dagger\hat c_{k\sigma}
+\frac gV\sum_{k,k',q}\hat c_{k+q\uparrow}^\dagger\hat c_{k'-q\downarrow}^\dagger\hat c_{k'\downarrow}\hat c_{k\uparrow},
$$



$$
\mu_\uparrow=\frac{\hbar^2k_F^2}{2m}\ \ (|\uparrow\rangle\text{ 有 Fermi sea}),\qquad \mu_\downarrow=0\ \ (\text{仅有单粒子}).
$$

**Trial wave function**（particle–hole excitation，$\psi$ 为待定系数）：

$$
{}|\psi\rangle=\psi_0\,\hat c_{p\downarrow}^\dagger|\mathrm{FS}\rangle+\sum_{k>k_F,\,q< k_F}\psi_{kq}\,\hat c_{p-k+q\downarrow}^\dagger\hat c_{k\uparrow}^\dagger\hat c_{q\uparrow}|\mathrm{FS}\rangle.
$$

**Variation：**

$$
\begin{aligned}
\varepsilon_p\psi_0+\frac gV\sum_q\chi_q&=\mathcal E\psi_0,\\
E_{kq}\psi_{kq}+\frac gV\chi_q&=\mathcal E\psi_{kq},
\end{aligned}
$$

$$
E_{kq}=\varepsilon_{k\uparrow}+\varepsilon_{p+q-k\downarrow}-\varepsilon_{q\uparrow},\qquad \chi_q=\sum_k\psi_{kq}+\psi_0 .
$$

上式中 $\downarrow$ 粒子的动量为 $p+q-k$。由此

$$
\chi_q=\frac{\psi_0}{1-\frac gV\sum_k\frac{1}{\mathcal E-E_{kq}}}
\quad\Rightarrow\quad
\mathcal E-\varepsilon_p-\frac gV\sum_q\frac{1}{1-\frac gV\sum_k\frac{1}{\mathcal E-E_{kq}}}=0 .
$$

Total momentum 仍为 $p$，故 $\mathcal E\to\mathcal E_p$（with interaction），$\varepsilon_p$（without）。在 Fermi sea（$\uparrow$）中加入一个（$\downarrow$）：

> <strong>【</strong>自能<strong>（self energy）】</strong>
> 
> $$\mathcal E_p-\varepsilon_p-\Sigma(\mathcal E_p,p)=0 .$$
>

可用 diff. approach 精确化 $\Sigma$，但此 eqn 仍成立；Fermi liquid 性质与 $\Sigma$ 相关。

1.  **Eff. mass：**$\dfrac{\partial\mathcal E_p}{\partial p^2}=\dfrac{1}{2m^*}$，

$$
\frac{1}{2m^*}-\frac1{2m}-\frac1{2m}\frac{\partial\Sigma}{\partial(p^2/2m)}-\frac{\partial\Sigma}{\partial\mathcal E}\frac{1}{2m^*}=0
      \ \Rightarrow\ \frac{m^*}{m}=\frac{1-\frac{\partial\Sigma}{\partial\mathcal E}}{1+\frac{\partial\Sigma}{\partial(p^2/2m)}} .
$$

2.  **QP residue：**$Z^{-1}=1-\dfrac{\partial\Sigma}{\partial\mathcal E}$

## 2　Fate of interacting fermions

1.  **FL**：与自由费米气类似，保留 FS $\{$元激发 fermionic，gapless；动量分布不连续性$\}$；self energy $\Sigma$ 可求 $\to m^*,\ 1/Z$。

2.  **Ordered state**（topic）：重点找 order parameter。

3.  **non-Fermi liquid**。

BCS theory $\to$ 解释传统 SC。**Cooper 问题**（Cooper problem）（2-body）是重要的 few-body problem 之一；another（3-body）：Laughlin，$3e^-$ in $B$ field。

## 2.1　Stability of FS

（if it’s a GS）FS 上激发能量均 $>0$。对比 $|0\rangle$ 与 $|\mathrm{FS}\rangle$ 上的激发（spin-$\frac12$，$N_\uparrow=N_\downarrow$）：Cooper problem。

1.  $|0\rangle$ 上的激发，$\mu=0$。（对比 Polaron：一堆 $\uparrow$ 形成 FS，加一个 $\downarrow$。）

2.  $|\mathrm{FS}\rangle=\prod_{k< k_F}c_{k\uparrow}^\dagger c_{k\downarrow}^\dagger|0\rangle$。

$$
\hat H=\sum_{k\sigma}\varepsilon_k\hat c_{k\sigma}^\dagger\hat c_{k\sigma}+\frac gV\sum_{kk'}\hat c_{k\uparrow}^\dagger\hat c_{-k\downarrow}^\dagger\hat c_{-k'\downarrow}\hat c_{k'\uparrow}\qquad\text{（质心系）}.
$$

**(1)** $|\Psi\rangle=\sum_k\psi_k\hat c_{k\uparrow}^\dagger\hat c_{-k\downarrow}^\dagger|0\rangle$，$\hat H|\Psi\rangle=E|\Psi\rangle$ $\Leftrightarrow$

$$
2\varepsilon_k\psi_k+\frac gV\underbrace{\sum_{k'}\psi_{k'}}_{x}=E\psi_k
\quad\Rightarrow\quad \frac1g=\frac1V\sum_k\frac{1}{E-2\varepsilon_k}.
$$

右边有 **ultraviolet divergence**。 $\Rightarrow$ **重整化条件**（renormalization）（关心共振区附近）：

$$
\frac1g=\frac{m}{4\pi\hbar^2a_s}-\frac1V\sum_k\frac{1}{2\varepsilon_k}.
$$

上式 $\sum_k$ 前补上 $\frac1V$。

**Review**（attractive potential，吸引势）：

![图 7](/posts/cold-atom-note-3/fig_7.png)

从而

$$
\frac{m}{4\pi\hbar^2a_s}=\frac1V\sum_k\Big[\frac{1}{E-2\varepsilon_k}+\frac{1}{2\varepsilon_k}\Big]=f(E)\qquad\text{（不再发散）}.
$$

方括号中第二项取“$+$”。

![图 8](/posts/cold-atom-note-3/fig_8.png)

这与之前的 2 体问题一致。

**(2) FS 上的 excitation.**

$$
\hat H=\sum_{k\sigma}(\varepsilon_k-\mu)\hat c_{k\sigma}^\dagger\hat c_{k\sigma}+\frac gV\sum_{kk'}\hat c_{k\uparrow}^\dagger\hat c_{-k\downarrow}^\dagger\hat c_{-k'\downarrow}\hat c_{k'\uparrow}.
$$

此时波函数有限制：

$$
{}|\Psi\rangle=\sum_{|k|>k_F}\psi_k\,c_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger|\mathrm{FS}\rangle.
$$

Solution：

$$
\frac{m}{4\pi\hbar^2a_s}=\frac1V\Big[\sum_{|k|>k_F}\frac{1}{E-2(\varepsilon_k-\mu)}+\sum_k\frac{1}{2\varepsilon_k}\Big]=f_{\rm FS}(E).
$$

第二个求和同样取“$+$”。

![图 9](/posts/cold-atom-note-3/fig_9.png)

此时 $a_s$ 正负均有解，$E$ 的解均为负的，不稳定。 $a_s\to0^+$：自身 binding 很强，不再受 FS 影响，接近 $|0\rangle$ 上的微扰。

**Summary.**

1.  $|\mathrm{FS}\rangle$ 不论 $a_s>0$ or $<0$ 均不稳定；$|0\rangle$ 也不稳定；本质在 pairing。

2.  $a_s\to0^+$：$|\mathrm{FS}\rangle$ 上的 excitation $\to$ $|0\rangle$ 上的，binding 强到 FS 作用消失。

$\to$ reconstruct the GS considering pairing。 \* 金属中 $e^-$–$e^-$ repel，无法用 $a_s$ 描述。

## 2.2　Mean field theory（for general ordered states）

$$
U\hat A^\dagger\hat A=\langle U\hat A^\dagger\rangle\hat A+\hat A^\dagger\langle U\hat A\rangle+\big(U\hat A^\dagger\hat A-\langle U\hat A^\dagger\rangle\hat A-\hat A^\dagger\langle U\hat A\rangle\big)
\approx\langle U\hat A^\dagger\rangle\hat A+\hat A^\dagger\langle U\hat A\rangle-\frac{\langle U\hat A^\dagger\rangle\langle U\hat A\rangle}{U},
$$

忽略 fluctuation $U(\hat A^\dagger-\langle\hat A^\dagger\rangle)(\hat A-\langle\hat A\rangle)$。$\langle U\hat A^\dagger\rangle$ 与 $\langle U\hat A\rangle$ 互为共轭 $\to$ order parameter。 不同拆法 $\to$ 不同 order parameter；不同 MF $\to$ 不同波函数。

$$
\hat H=\sum(\varepsilon_k-\mu)\hat c^\dagger\hat c+\frac gV
\underbrace{\Big(\sum_k\hat c_{k\uparrow}^\dagger\hat c_{-k\downarrow}^\dagger\Big)}_{\hat A^\dagger}
\underbrace{\Big(\sum_{k'}\hat c_{-k'\downarrow}\hat c_{k'\uparrow}\Big)}_{\hat A}
\ \to\ \text{MF Hamiltonian}.
$$

> **【BCS order parameter】**
> 
> $$\Delta=\frac gV\sum_k\langle\hat c_{-k\downarrow}\hat c_{k\uparrow}\rangle$$
>

上式中的 $\sum_k$ 为补写。

$$
\begin{aligned}
\hat H_{\rm BCS}&=\sum_k(\varepsilon_k-\mu)\hat c_{k\sigma}^\dagger\hat c_{k\sigma}+\Delta^*\sum_k\hat c_{-k\downarrow}\hat c_{k\uparrow}+\Delta\sum_k\hat c_{k\uparrow}^\dagger\hat c_{-k\downarrow}^\dagger-\frac{|\Delta|^2V}{g}\\
&=\sum_k\begin{pmatrix}\hat c_{k\uparrow}^\dagger & \hat c_{-k\downarrow}\end{pmatrix}
\begin{pmatrix}\varepsilon_k-\mu & \Delta\\ \Delta^* & -(\varepsilon_k-\mu)\end{pmatrix}
\begin{pmatrix}\hat c_{k\uparrow}\\ \hat c_{-k\downarrow}^\dagger\end{pmatrix}
+\sum_k(\varepsilon_k-\mu)-\frac{|\Delta|^2V}{g}\qquad\text{（BdG）}.
\end{aligned}
$$

矩阵右下元为 $-(\varepsilon_k-\mu)$。 Boson 用幺正矩阵对角化，因为不再满足 Boson 对易关系；但 Fermion 可以。

> **【BCS 准粒子谱】**
> 
> $$\hat H_{\rm BCS}=\sum_kE_k\big(\hat\alpha_k^\dagger\hat\alpha_k-\hat\beta_k^\dagger\hat\beta_k\big)+\text{Const},\qquad E_k=\sqrt{(\varepsilon_k-\mu)^2+\Delta^2}\quad\text{（QP）}.$$
>

## 2.3　Bogoliubov transformation

$$
\begin{pmatrix}\alpha_k\\ \beta_k^\dagger\end{pmatrix}=\begin{pmatrix}u_k & -v_k\\ v_k & u_k\end{pmatrix}\begin{pmatrix}c_{k\uparrow}\\ c_{-k\downarrow}^\dagger\end{pmatrix},\qquad |u|^2+|v|^2=1,
$$

$$
\begin{aligned}
\alpha_k&=u\,c_{k\uparrow}-v\,c_{-k\downarrow}^\dagger, & \beta_k^\dagger&=v\,c_{k\uparrow}+u\,c_{-k\downarrow}^\dagger,\\
\alpha_k^\dagger&=u^*c_{k\uparrow}^\dagger-v^*c_{-k\downarrow}, & \beta_k&=v^*c_{k\uparrow}^\dagger+u^*c_{-k\downarrow}.
\end{aligned}
$$

$\beta_k$ 中第二项系数为 $u^*$。

当激发均为 $E>0$（$E_k>0$），GS 为 QP 真空态：

$$
\alpha_k|\Psi_{\rm BCS}\rangle=0=\beta_k|\Psi_{\rm BCS}\rangle
\quad\Rightarrow\quad
{}|\Psi_{\rm BCS}\rangle=\prod_k\big(u_k+v_kc_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger\big)|0\rangle
$$

（易验证；空态 + pair 的叠加态）。So far，FS not mentioned。

$$
\begin{aligned}
\alpha_{k_0}^\dagger|\Psi\rangle&=c_{k_0\uparrow}^\dagger\prod_{k\neq k_0}\big(u_k+v_kc_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger\big)|0\rangle, & &\text{energy }\mathcal E_{k_0},\\
\beta_{k_0}^\dagger|\Psi\rangle&=c_{-k_0\downarrow}^\dagger\prod_{k\neq k_0}\big(u_k+v_kc_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger\big)|0\rangle, & &\text{energy }\mathcal E_{k_0},\\
\alpha_{k_0}^\dagger\beta_{k_0}^\dagger|\Psi\rangle&=\big(-v_{k_0}+u_{k_0}c_{k_0\uparrow}^\dagger c_{-k_0\downarrow}^\dagger\big)\prod_{k\neq k_0}\big(u_k+v_kc_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger\big)|0\rangle, & &\text{energy }2\mathcal E_{k_0}.
\end{aligned}
$$

摘录大意：在 $k_F$ 处激发能为 $\Delta$；$\Delta\to0$ 时，$k< k_F$ 对应 hole 激发、$k>k_F$ 对应 particle 激发，回到填满的 Fermi sea；$\Delta$ 有限时存在最小能隙 $\Delta$，$n_k$ 光滑，故不是 FL，而是有序相。（旁注：$E_F$ 以下。）

<strong>Ordered state：</strong>Gap $\Delta$；continuous momentum distribution。与 FL 相似（在 $\Delta\ll|\varepsilon_k-\mu|$ 时过渡到 FL）。

![图 10](/posts/cold-atom-note-3/fig_10.png)

远离 Fermi surface 与 FL 接近；near $k_F$ 与 FL 有大偏离。

## 2.4　2-body interaction toy model

Square well（depth $V$）：

![图 11](/posts/cold-atom-note-3/fig_11.png)

Cooper instability $\to$ 重新构造稳定基态。$a_s$ $\leftrightarrow$ pair 波包宽度；对应 energy scale $\dfrac{\hbar^2}{ma_s^2}\sim\dfrac{\hbar^2k_F^2}{2m}$：

$$
k_Fa_s\gg1\ \Leftrightarrow\ E_F\gg E_{\rm binding};\qquad k_Fa_s\ll1\ \Leftrightarrow\ E_F\ll E_{\rm binding}.
$$

讨论 across 共振点的 physics：

![图 12](/posts/cold-atom-note-3/fig_12.png)

## 2.5　BCS theory（recap）

Order parameter $\Delta=\frac gV\sum_k\langle\hat c_{-k\downarrow}\hat c_{k\uparrow}\rangle$。

$$
\begin{aligned}
\hat H_{\rm BCS}&=\sum(\varepsilon_k-\mu)\hat c^\dagger\hat c+\Delta\sum c_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger+\Delta^*\sum c_{-k\downarrow}c_{k\uparrow}-\frac{|\Delta|^2V}{g}\\
&\xrightarrow{\text{幺正变换对角化}}\ \sum E_k\big(\alpha^\dagger\alpha-\beta^\dagger\beta\big)+\cdots,\qquad E_k=\sqrt{(\varepsilon_k-\mu)^2+\Delta^2},
\end{aligned}
$$

$$
\alpha_k=u\,c_{k\uparrow}-v\,c_{-k\downarrow}^\dagger,\qquad \beta_k^\dagger=v\,c_{k\uparrow}+u\,c_{-k\downarrow}^\dagger .
$$

第二式左边为 $\beta_k^\dagger$。 QP GS：$\alpha|\mathrm{BCS}\rangle=\beta|\mathrm{BCS}\rangle=0$ $\Rightarrow$ $|\mathrm{BCS}\rangle=\prod\big(u+v\hat c^\dagger\hat c^\dagger\big)|0\rangle$。

**BCS 核心**（简并微扰）：

$$
\begin{pmatrix}0&1\\1&0\end{pmatrix}\Rightarrow\begin{pmatrix}1&\\&-1\end{pmatrix},\qquad
\begin{pmatrix}0&\Delta\\ \Delta&0\end{pmatrix}\Rightarrow\begin{pmatrix}\Delta&\\&-\Delta\end{pmatrix}.
$$

![图 13](/posts/cold-atom-note-3/fig_13.png)

Fermi surface 附近的 4 个态 degenerate；耦合产生新的本征态，$-\Delta$ 对应更低能量的基态。

![图 14](/posts/cold-atom-note-3/fig_14.png)

$$
u_k^2,\ v_k^2=\frac12\Big(1\pm\frac{\varepsilon_k-\mu}{\sqrt{(\varepsilon_k-\mu)^2+\Delta^2}}\Big).
$$

左边为 $u_k^2,v_k^2$。

对于 small $\Delta$：

![图 15](/posts/cold-atom-note-3/fig_15.png)

**BCS Theory 不涉及 real space 吸引，而是动量空间的 Pairing。**

## 3　BEC–BCS crossover

![图 16](/posts/cold-atom-note-3/fig_16.png)

$$
\begin{aligned}
{}|\mathrm{BCS}\rangle&=\prod_k\big(u_k+v_kc_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger\big)|0\rangle
\propto\prod_k\Big(1+\frac{v_k}{u_k}c_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger\Big)|0\rangle
=\prod_ke^{\frac{v_k}{u_k}c_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger}|0\rangle\\
&=e^{\sum_k\frac{v_k}{u_k}c_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger}|0\rangle=e^{\hat b^\dagger}|0\rangle,
\qquad \hat b^\dagger=\sum_k\frac{v_k}{u_k}c_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger=\sum_kg_kc_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger .
\end{aligned}
$$

（展开 $(\cdots)^2$ 以上的项，由于为 Fermion 会消去。） 检查 $\hat b^\dagger$ 是否为 bosonic operator。$\psi(\vec r)=\int g_ke^{-i\vec k\cdot\vec r}d\vec k$ 给出 Cooper pair 的 wave function；wave function 由 $g_k$ 形式决定。

## 3.1　Fermi superfluid（存在 critical velocity）

2021-11-17

为了好刻画共振点附近行为，定义参数 $\dfrac{1}{k_Fa_s}$。

![图 17](/posts/cold-atom-note-3/fig_17.png)

BCS：$k$-space pairing（FS 上，双占 & 双空相互耦合）；BEC：real space pairing。

BCS 波函数能否 reproduce BEC 波函数？$|\mathrm{BCS}\rangle=e^{\hat b^\dagger}|0\rangle$，重点在于 $\hat b$ 是否为 boson 算符。

$$
g_k=\frac{v_k}{u_k},\qquad u_k^2,\ v_k^2=\frac12\Big(1\pm\frac{\xi}{\sqrt{\xi^2+\Delta^2}}\Big),\qquad
\text{pair wave function }\psi(\vec r)=\int g(\vec k)e^{i\vec k\cdot\vec r}d^3k .
$$

**Gap equation**（self-consistent eqn.）：

$$
\Delta=\frac gV\sum_k\langle\hat c_{-k\downarrow}\hat c_{k\uparrow}\rangle
$$

算符次序与前文定义一致。 $\to$ renormalization：

> **【Gap equation & number equation】**
> 
> $$\begin{gathered} -\frac{m}{4\pi\hbar^2a_s}=\frac1V\sum_k\Big[\frac{1}{2\sqrt{(\varepsilon_k-\mu)^2+\Delta^2}}-\frac{1}{2\varepsilon_k}\Big],\\ N_\sigma=\sum_kn_{k\sigma},\quad N_\uparrow=N_\downarrow=N;\qquad \frac{k_F^3}{6\pi^2}=n=\frac{1}{2V}\sum_k\Big(1-\frac{\varepsilon_k-\mu}{\sqrt{(\varepsilon_k-\mu)^2+\Delta^2}}\Big). \end{gathered}$$
>

Gap equation 第一项分母为 $2E_k$。

**无量纲化**：$k\to k/k_F$，$\mu\to\mu/E_F$，$\Delta\to\Delta/E_F$（具体看方程）。

- Gap eqn：$-\dfrac{m}{4\pi\hbar^2a_s}\to-\dfrac{1}{4\pi(k_Fa_s)}$；

- Num eqn：$\dfrac{k_F^3}{6\pi^2}\to\dfrac1{6\pi^2}$，$\sum\to\int dk$。

无量纲化后 eqn 的解：

![图 18](/posts/cold-atom-note-3/fig_18.png)

**定性解释：**

![图 19](/posts/cold-atom-note-3/fig_19.png)

考虑 $k$ 附近 $dk$ 球壳，粒子数变多，$\mu\searrow$（BCS $\to$ $\frac1{k_Fa_s}\nearrow$）。

![图 20](/posts/cold-atom-note-3/fig_20.png)

已不再是 FL，$E_k=\sqrt{(\varepsilon_k-\mu)^2+\Delta^2}$。

## 3.2　$\mu/E_F\sim\frac1{k_Fa_s}$ 的渐近行为

**BCS limit** $\mu\gg\Delta$：num eqn $\Rightarrow$ $\mu\cong E_F$；说明放入一个粒子，它会到 FS 上，从而整体能量 $+E_F$。

**BEC limit** $(-\mu)\gg\Delta$：gap equation

$$
-\frac{m}{4\pi\hbar^2a_s}\approx\frac1V\sum_k\Big[\frac{1}{2(\varepsilon_k-\mu)}-\frac1{2\varepsilon_k}\Big]
\ \Rightarrow\ \frac{\mu}{E_F}\approx-\frac{1}{(k_Fa_s)^2},\qquad
\mu=-\frac{1}{k_F^2a_s^2}\frac{\hbar^2k_F^2}{2m}=-\frac{\hbar^2}{2ma_s^2}.
$$

Pair wave function：$\psi(\vec r)=\int g(\vec k)e^{i\vec k\cdot\vec r}d^3k$，

$$
g(k)=\frac{v_k}{u_k}=\frac{\Delta}{E_k+(\varepsilon_k-\mu)}\approx\frac{\Delta}{-2\mu+2\varepsilon_k}\approx\frac{\Delta}{-2\mu}\big(1-k^2a_s^2\big).
$$

![图 21](/posts/cold-atom-note-3/fig_21.png)

从而可得在 real space 中波函数尺寸 $\sim a_s$。

**多体与 2-body 问题的吻合：**

1.  $\mu$ can recover binding energy $-\dfrac{\hbar^2}{2ma_s^2}$；

2.  pair w.f. $\to$ bound state w.f.。

**对 $\Delta$ 展开到 1 阶的结果：**

$$
\frac{\mu}{E_F}\cong-\frac{1}{(k_Fa_s)^2}+\frac{2k_Fa_s}{3\pi},\qquad
\mu=-\frac{1}{(k_Fa_s)^2}\frac{\hbar^2k_F^2}{2m}+4\pi a_s\frac{\hbar^2}{2m}\frac{k_F^3}{6\pi^2}.
$$

第二项中为 $k_F^3$。

$$
2\mu=-\frac{\hbar^2}{ma_s^2}+\boxed{\frac{4\pi\hbar^2}{(2m)}(2a_s)\,n},\qquad n_\uparrow=n_\downarrow=n,\qquad a_m=2a_s .
$$

$2\mu$：一次激发 2 个，形成 pair；方框项：激发能与 $a_s$ 成正比。

$$
\mu=\frac{4\pi\hbar^2a_s}{m}\,n\qquad\text{比较 interacting boson 的 BEC。}
$$

进一步考虑 4 体问题可得 $a_m=0.6a_s$，但 $a_m\sim a_s$ is captured。

<strong>解释：</strong>Pair w.f. 尺寸 $a_s$；距离 $\sim a_s$ 时，Pauli repulsion 开始作用；$a_{\rm molecule}\sim a_s$。 以上为 BCS ground state $\to$ BEC。

Interacting boson $\to$ 声速 $c=\sqrt{\dfrac{Un}{m}}$ （现在为 excited modes）；now $\to$ BEC molecule。

之前讨论 BEC 将 Cooper Pair 质心动量设为 0。

![图 22](/posts/cold-atom-note-3/fig_22.png)

BCS 中也有 phonon mode，但 $\varepsilon_{\rm phonon}\sim\Delta$ 时会发生 coupling，从而寿命短。

## 4　Superfluidity & Critical Velocity

<strong></strong>Landau 判据<strong>（Landau criteria）</strong>

![图 23](/posts/cold-atom-note-3/fig_23.png)

- BCS 一侧：Fermionic Mode；

- BEC 一侧：bosonic pair motion：$\frac1{k_Fa_s}\nearrow$，$a_s\searrow$，pair w.f. size $\searrow$，interaction $\searrow$，$U\searrow$，$c=\sqrt{\frac{Un}{m}}\searrow$。

**What about intermediate region?**

中间区：

1.  non-perturbative；

2.  同时关心 bosonic / fermionic mode，equally important（hard to handle）。

HW 6.1，6.3

## 5　Optical Lattice

Scalar Potential；Vector Potential。

![图 24](/posts/cold-atom-note-3/fig_24.png)

**Symmetry 角度：**

守恒量。

no potential；连续平移对称性；动量 $k$。

arbitrary potential；无平移对称性。

Lattice potential $V(\vec r+\vec R)=V(\vec r)$；**离散平移对称性**（Lattice）；quasi-momentum（crystal-，晶格动量）。

$$
H=-\frac{\hbar^2\nabla^2}{2m}+V_x\cos^2(k_0x)+V_y\cos^2(k_0y)+V_z\cos^2(k_0z)\qquad\text{（cubic lattice）}.
$$

还可实现 honeycomb lattice。

## 5.1　1D Lattice

discrete translational symmetry 将不同 $k$ 耦合。

$$
V(x)=V(x+R)\ \Rightarrow\ V(x)=V_x\cos^2(k_0x)=\frac{V_x}4\big[e^{-2ik_0x}+e^{2ik_0x}+2\big].
$$

方括号中指数为 $\pm2ik_0x$。 从而 $Ve^{ikx}\to e^{i(k\pm2k_0)x}$：$|k\rangle$ 与 $|k\pm 2nk_0\rangle$ 耦合。 可将 $\pm[(2n-1)k_0,(2n+1)k_0]$ 的态放入同一个 $[-k_0,k_0]$ 的 1BZ 中，从而耦合的态有相同 $k$，不同能量。

对一个 $k$ 的 sub block of Hamiltonian：

$$
\begin{pmatrix}
\ddots & \ddots & & \\
\frac{V_0}4 & \frac{\hbar^2(k+n2k_0)^2}{2m} & \frac{V_0}4 & \\
 & \ddots & \ddots & \ddots
\end{pmatrix}
\ \to\ \text{对角化，用 }k,m\text{ 标记；} n(k)\text{：第 }m\text{ 个本征态}.
$$

对角元：自由电子能量；非对角元：耦合。

> <strong>【</strong>Bloch 波函数<strong>（Bloch wave function）】</strong>
> 
> $$\psi_k^m(x)=\frac{1}{\sqrt L}\sum_nu_n^m(k)\,e^{i(k+n2k_0)x}\qquad\text{（新的本征态）}.$$
>

BZ 边界修正大，简并微扰。

## 参考文献

1.  翟荟. 冷原子物理（课程）. 清华大学高等研究院, 2021 年秋季学期.

2.  Hui Zhai. *Ultracold Atomic Physics*. Cambridge University Press, 2021.
