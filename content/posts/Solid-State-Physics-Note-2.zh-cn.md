---
title: "🫢固体物理note(2)｜晶体的结合与晶格动力学"
date: 2021-05-14T09:50:27+08:00
draft: false
math: true
tags: ["Solid State Physics", "Condensed Matter", "Band Theory", "Handwritten Notes"]
categories: ["Physics Notes"]
---

## Part.1 晶格的结合

身体状况逐渐好转，不过大二下也接近尾声，目前在疯狂预习准备期末考前的各种小测，虽然预习也不是那么令人心烦，但在不恰当的时间做不想做的事总归缺些动力。

<!--more-->

anyway，希望有时间能学一些真正想学的，做一些真正想做的😊

（P.S.学不动了，笔记存货要么了）

**手写原稿 PDF：**[solidstate_02_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/solidstate_02/solidstate_02_handwritten.pdf)

**LaTeX 排版 PDF：**[solidstate_02_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/solidstate_02/solidstate_02_latex.pdf)

> 原文发表于知乎：<https://zhuanlan.zhihu.com/p/372189985>

---

**原子的聚集.** **内聚力**（cohesive force） $\leftarrow$ Schrödinger Eq. 中核 & electron 的静电作用。

**绝热近似**（adiabatic approximation） $\to$ 任一瞬间原子核在固定位置上 （从而忽略多粒子同时运动，或 Schrödinger Eq. 含时；每一瞬时，电子处在此核固定体系的 eigenstate 上）。

**计算.**

- Step 1：间距为 $R$ 的固定核 system，求本征态及能级 $E(R)$。

- Step 2：由绝热近似，再令核也运动：

$$
E_{\text{tot}}=\frac{p_1^2}{2m_1}+\frac{p_2^2}{2m_2}+\frac{q_1q_2}{4\pi\varepsilon_0R}+E(R),
$$

$p_i,m_i$ 为核的动量、质量。

则原子间作用力为

$$
F=\underbrace{-\frac{\partial}{\partial R}\Big(\frac{q_1q_2}{4\pi\varepsilon_0R}\Big)}_{\text{核 Coulomb 力}}\ \underbrace{-\ \frac{\partial E(R)}{\partial R}}_{\text{价电子重新排布导致的作用力}} .
$$

变为晶体，价电子可在晶体内巡游，更复杂，但物理一致。

## 2.1　原子电负性

- **2.1.1 原子**电离能<strong>（ionization energy）</strong>：基态原子失去一个价电子所需能量。

- **2.1.2 原子**亲和能<strong>（electron affinity）</strong>：基态原子获得一个电子所放出的能量。一般非金属 $>$ 金属。

- **2.1.3 原子**负电性<strong>（electronegativity）</strong>：描述组成化合物分子的原子吸引电子强弱的物理量，与电离能、亲和能、价态有关。 也可大致描述原子结合为晶体时，外层价电子重新排布的规律。

## 2.2　晶体结合的类型

### 2.2.1　金属键结合

IA 族元素负电性低 $\to$ 吸引电子能力弱 $\to$ 倾向共有电子 （IB 族贵金属 d 壳层影响复杂；过渡金属 d 层未满，更复杂）。

价电子倾向于共有化 $\to$ 在整个晶体游荡。  
电子退局域 $\to$ 动能减小 $\to$ 内聚力。

![图 1](/posts/solid-state-physics-note-2/fig_1.png)

在新基态下，电子能量更低，更易形成 bonding $\to$ 内聚力。 而 $e^-$–$e^-$、离子–离子的排斥作用一样重要。

### 2.2.2　共价键结合

负电性较强元素：IVA 族、VIIA 族。

**① 共价键.**

**例 1** H 原子的结合　 略去自旋相互作用，将 H 原子基态波函数结合，构成近似的 H 分子波函数。 近似的 H$_2$ 分子波函数（1、2 为电子，a、b 为原子）：

$$
\begin{aligned} \Phi_{\mathrm I}&=c_1\big[\varphi_a(1)\varphi_b(2)+\varphi_a(2)\varphi_b(1)\big]\chi_A &&\text{（反对称自旋）},\\ \Phi_{\mathrm{II}}&=c_2\big[\varphi_a(1)\varphi_b(2)-\varphi_a(2)\varphi_b(1)\big]\chi_S . \end{aligned}
$$

由 $E=\int\Phi^*\hat H\Phi\,d\tau$ 得单态、三重态能量

$$
\begin{cases} E_{\mathrm I}=K+J,\\ E_{\mathrm{II}}=K-J,\end{cases}\qquad K\ \text{为库仑相互作用},\quad J\ \text{为交换能（交叉项）}.
$$

对于氢分子 $J<0$，则单态更稳定。

![图 2](/posts/solid-state-physics-note-2/fig_2.png)

事实上，三重态为反成键态；单态在 $R_{ab}/a_B=1.518$ 处极小，为成键态。

![图 3](/posts/solid-state-physics-note-2/fig_3.png)

单态能量低 $\to$ 两核之间低势区 $|\Phi_{\mathrm I}|^2$ 大，2 个自旋反平行态电子在此处的概率大； 此处 $|\nabla\Phi_{\mathrm I}|^2$ 小，电子动能小。

Pauli principle $\to$ 自旋取向决定电子空间分布，从而影响 Coulomb 作用——纯 QM 作用。

推广 $\to$ 电子配对是共价键成键特征，将 H$_2$ 记为 H:H。

- 共价键的**饱和性**（saturation） $\to$ 成键数取决于原子壳层未填满价电子数。

- 共价键**方向性**（directionality） $\to$ 电子轨道交叠程度 $\to$ 共价键强弱：在最大交叠方向成键。

**② sp$^3$ 杂化.** 金刚石：C 原子基态电子组态 $1s^22s^22p^2$。 $n=2$ 价电子壳层有 4 电子：2s 层已有 $\uparrow\downarrow$ 电子，已饱和；2p 可容 6 电子，尚缺 4 电子，但 2p 仅有 2 个可配对电子。 而金刚石中 C 与 4 近邻 C 以共价键结合，则金刚石中共价键并非以 C 原子基态为基础。

1931 Pauling、Slater $\to$ **sp$^3$ 杂化**（sp$^3$ hybridization）：2s & 2p 能量接近，1 个 2s 被激发至 2p， 从而变为 $2s^1\,2p^3$（均为 $\uparrow$），有 4 个未配对电子 $\varphi_{2s},\varphi_{2p_x},\varphi_{2p_y},\varphi_{2p_z}$。 重新组合为 4 个归一化波函数：

$$
\begin{aligned} \psi_1&=\tfrac12(\varphi_{2s}+\varphi_{2p_x}+\varphi_{2p_y}+\varphi_{2p_z}),\\ \psi_2&=\tfrac12(\varphi_{2s}+\varphi_{2p_x}-\varphi_{2p_y}-\varphi_{2p_z}),\\ \psi_3&=\tfrac12(\varphi_{2s}-\varphi_{2p_x}+\varphi_{2p_y}-\varphi_{2p_z}),\\ \psi_4&=\tfrac12(\varphi_{2s}-\varphi_{2p_x}-\varphi_{2p_y}+\varphi_{2p_z}), \end{aligned} \qquad \begin{array}{l} \text{形成正 4 面体顶角；}\\[2pt] \text{sp}^3\ \text{为激发态：}+4\ \text{eV；}\\ \text{形成共价键：}-7.6\ \text{eV.} \end{array}
$$

共价键是强键，成键电子难逃离。例如 Si、Ge 等 IV 族晶体均有 sp$^3$ 杂化。

**③ 极性共价键.** 不同负电性原子结合，例如 CH$_4$。

### 2.2.3　离子结合

负电性相差很大的元素，例如 IA 族碱金属、VIIA 族卤族元素。 依靠正负离子 Coulomb 吸引结合 $\to$ **离子键**（ionic bond）。

正负离子具有闭合、稳定壳层 $\to$ 可认为仅有 Coulomb 吸引；当电子云靠近 $\to$ Pauli 排斥；二者共同决定离子间距。

- 无饱和性：不要求成对的成键电子；

- 无方向性。

金属键可视为离子键极限态：负离子 $\to e^-$；$e^-$ 质量小 $\to$ 无法局限在格点上 $\to$ 金属晶体为正离子的堆积。

### 2.2.4　Van der Waals 结合

分子间作用力 $\to$ 比原子间作用力弱：分子的偶极矩作用。

**例 2** 两个振荡偶极子　

![图 4](/posts/solid-state-physics-note-2/fig_4.png)

$$
\begin{aligned} H_0&=\frac{p_1^2}{2m}+\frac12\beta x_1^2+\frac{p_2^2}{2m}+\frac12\beta x_2^2,\\ H_1&=e^2\Big(\frac1R+\frac1{R-x_1+x_2}-\frac1{R+x_2}-\frac1{R-x_1}\Big)\simeq-\frac{2e^2x_1x_2}{R^3}. \end{aligned}
$$

令 $x_s=\frac1{\sqrt2}(x_1+x_2)$，$x_a=\frac1{\sqrt2}(x_1-x_2)$，then

$$
H=\Big[\frac{p_s^2}{2m}+\frac12\Big(\beta-\frac{2e^2}{R^3}\Big)x_s^2\Big]+\Big[\frac{p_a^2}{2m}+\frac12\Big(\beta+\frac{2e^2}{R^3}\Big)x_a^2\Big],
$$

then $\omega_{s,a}=\big[(\beta\mp\frac{2e^2}{R^3})/m\big]^{1/2}$，有 2 个独立的 SHO，零点能 $\frac12\hbar(\omega_s+\omega_a)$。 能量变化

$$
\Delta E=\frac12\hbar(\omega_s+\omega_a)-2\cdot\frac12\hbar\omega_0=-\hbar\omega_0\,\frac18\Big(\frac{2e^2}{\beta R^3}\Big)^2=-\frac{A}{R^6}.
$$

**van der Waals 键** $\to$ 相邻分子的瞬时电偶极矩借静电场而发生关联。 类似金属，故惰性气体原子晶体类似金属，为 fcc 结构（除 $^3$He、$^4$He）。 但范氏力弱 $\to$ 形成晶体温度低。

### 2.2.5　氢键

H 与负电性大、半径小的元素（N、F、O）形成**氢键**（hydrogen bond）。

**例 3** H$_2$O　 O：$2s^22p^4$，4 个 sp$^3$ 杂化轨道：2 个与 H 形成共价键，O 负电性大，将H 核裸露（正电）；2 个为 $\uparrow\downarrow$ 电子对（负电）。

![图 5](/posts/solid-state-physics-note-2/fig_5.png)

$\ominus$、$\oplus$ 端相互吸引。H$_2$O 由氢键形成液态、固态水。

### 2.2.6　混合键

许多分子、晶体的键合是综合性的。

**例 4** 石墨　 s 态与 $p_x$、$p_y$ 态组合，构成在 $x$–$y$ 平面内 3 个等价、归一化的 sp$^2$ 杂化；$p_z$ 与该平面垂直。

![图 6](/posts/solid-state-physics-note-2/fig_6.png)

![图 7](/posts/solid-state-physics-note-2/fig_7.png)

不是平面：例如 C$_{60}$、碳纳米管。

## 2.3　结合能

2.2 只是定性讨论结合类型；严格讨论 $\to$ Schrödinger Eq. 求解复杂。 解决方法 $\to$ 实验、理论相结合的唯象方法。

### 2.3.1　内能函数 & 结合能

凝聚为晶体 $\to$ 总能量降低。

- **结合能**（binding energy） $\to$ 原子结合为晶体后释放的能量 $W$；

- 晶体内能 $\to$ 晶体动能 $+$ 势能。

将分散原子总能量计为 0：$U=0-W=-W$。

内能可写为

$$
U=\underbrace{\text{吸引势能}}_{\text{长程相互作用}}+\underbrace{\text{排斥势能}}_{\text{本质为系统动能}}
$$

![图 8](/posts/solid-state-physics-note-2/fig_8.png)

内能函数 $U$ 与宏观可观测物理量（晶体平衡体积、体积弹性模量）的关系：

- 热一律 $dU=T\,dS-p\,dV$；零温时 $dU=-p\,dV$。

- 外压强通常很小，$p=0$，则 $\left.\dfrac{dU}{dV}\right|_{V_0}=0$ （将 $U$ 与平衡体积 $V_0$（或 $a_0$）联系）。

- 晶体**体积弹性模量**（bulk modulus）：$\kappa=-V\dfrac{dp}{dV}$，$\kappa=V\dfrac{d^2U}{dV^2}$。

### 2.3.2　离子晶体结合能

**① 静电吸引势**（NaCl 晶体）。一个离子：

$$
E_p=\frac12\mathop{{\sum}'}_{n_1,n_2,n_3}\frac{(-1)^{n_1+n_2+n_3}e^2}{(n_1^2+n_2^2+n_3^2)^{1/2}\,r}\qquad\text{（除 $(n_1,n_2,n_3)=(0,0,0)$；$r$ 为正负离子间距）}.
$$

一对 Na$^+$Cl$^-$：

$$
W_e=\frac{e^2}{r}\mathop{{\sum}'}_{n_1,n_2,n_3}\frac{(-1)^{n_1+n_2+n_3}}{(n_1^2+n_2^2+n_3^2)^{1/2}}=-\frac{\alpha e^2}{r},
$$

$\alpha$：E. Madelung const，**马德隆常数**（Madelung constant）。

**② 重叠排斥能.** 电子云交叠 $\to$ 电子向高能级激发。 二体短程作用 $\to b/r^n$（$b,n$ 为 const）。对 NaCl 仅考虑 6 个近邻 $\to$ 一对离子 $6b/r^n$。

**③ 结合能.** $N$ 元胞：

$$
U=N\Big[-\frac{\alpha e^2}{r}+\frac{6b}{r^n}\Big]=N\Big[-\frac Ar+\frac B{r^n}\Big].
$$

对 NaCl，体积 $V=2Nr^3$，则

$$
\left.\frac{dU}{dV}\right|_{V_0}=\left.\frac{dU}{dr}\frac{dr}{dV}\right|_{r_0}=\frac1{6Nr_0^2}\left.\frac{dU}{dr}\right|_{r_0} =\frac N{6Nr_0^2}\Big[\frac A{r_0^2}-\frac{nB}{r_0^{n+1}}\Big]=0 \ \longrightarrow\ \frac BA=\frac1n\,r_0^{\,n-1}.
$$

> **【离子晶体的体积弹性模量与结合能】**
> 
> $$\kappa=V\left.\frac{d^2U}{dV^2}\right|_{V_0}=\frac{(n-1)\alpha e^2}{18r_0^4},\qquad W=-U(r_0)=\frac{N\alpha e^2}{r_0}\Big(1-\frac1n\Big).$$
>

则测平衡时晶体的 $\kappa$ 和 $r_0$，再利用 $\alpha$ 即可得 $b$、$n$；一般 $n\in(8,10)$。 排斥能占 Coulomb 静电能的 $1/n$。$n\gg1$，则由 $\kappa=(n-1)\dfrac{\alpha e^2}{18r_0^4}$，$\kappa$ 主要由排斥力贡献。

### 2.3.3　惰性气体晶体的结合能

惰性气体 $\to$ 靠 van der Waals 力结合，排斥势由经验给出：

$$
u(R)=-\frac A{R^6}+\frac B{R^{12}},
$$

$A,B$ 为待定参数，一般令 $A=4\varepsilon\sigma^6$，$B=4\varepsilon\sigma^{12}$，则

> **【Lennard-Jones potential】**
> 
> $$u(R)=4\varepsilon\Big[\Big(\frac\sigma R\Big)^{12}-\Big(\frac\sigma R\Big)^6\Big]$$
>
> $\varepsilon\to$ 强度，$\sigma\to$ 力程；在 $R/\sigma=2^{1/6}\approx1.12$ 处极小。
>

$\triangle$ 此为 2 原子作用的结论。晶体中（$\frac12$：相互作用计了两次；用对称性，取 $(0,j)$ 分析即可）：

$$
U_{\text{tot}}=\frac12(4\varepsilon)\Big[\sum_{i,j}\Big(\frac{\sigma}{P_{ij}R}\Big)^{12}-\sum_{i,j}\Big(\frac{\sigma}{P_{ij}R}\Big)^6\Big] =2N\varepsilon\Big(\Big(\frac\sigma R\Big)^{12}\Big[\sum_j\frac1{P_{0j}^{12}}\Big]-\Big(\frac\sigma R\Big)^6\Big[\sum_j\frac1{P_{0j}^6}\Big]\Big),
$$

$P_{ij}R$ 为 $i,j$ 原子间距，$\sum_j P_{ij}^{-n}$ 仅与晶系有关：

- f.c.c. 结构：$\sum_jP_{0j}^{-12}=12.13188$，$\sum_jP_{0j}^{-6}=14.45392$；

- 六角密堆结构：$\sum_jP_{0j}^{-12}=12.13229$，$\sum_jP_{0j}^{-6}=14.45489$。

由于 Lennard-Jones 势为短程作用势，级数收敛很快：仅取近邻 12 个即为 12，与真实值已很接近。

对于 $U_{\text{tot}}(r)$，极小值处

$$
\left.\frac{dU}{dr}\right|_{r_0}=-2N\varepsilon\Big(12\times12.13\,\frac{\sigma^{12}}{r_0^{13}}-6\times14.45\,\frac{\sigma^6}{r_0^7}\Big)=0,
$$

得 $r_0/\sigma=1.09$ $\to$ 这对所有 f.c.c. 是普适常数。但不同元素实验值有一定偏离，元素越重，符合越好：

$$
\begin{array}{c|cccc} & \text{Ne}&\text{Ar}&\text{Kr}&\text{Xe}\\\hline r_0/\sigma & 1.14 & 1.11 & 1.10 & 1.09\end{array}
$$

从而利用 $r_0/\sigma$ 和 $\sum_jP_{0j}^{-n}$ 即可得 $T=0$、$p=0$ 时的结合能

$$
W=-U(r_0)=2.15\,(4N\varepsilon),\qquad \kappa=V\left.\frac{d^2U}{dV^2}\right|_{r_0}=\frac{75\varepsilon}{\sigma^3}.
$$

$\sigma$ 由实验测得，并用 $r_0/\sigma=1.09$ 确定 $r_0$。

**Note.** Van der Waals 力弱 $\to$ 零点振动应考虑 $\to U\nearrow$，$W\searrow$：对应 Ne、Ar、Kr、Xe，$W$ 减少 28%、10%、6%、4%。 质量越大，$E_{\text{vibration}}$ 越小，与理论更接近。

对于 He，$\Delta x\,\Delta p\sim\hbar$，$\Delta x\sim3$ Å，则 $\dfrac{(\Delta p)^2}{2m_{\text{He}}}\approx2.8\times10^{-23}\ \text{J}\approx\frac32kT$，$T\sim2$ K： He 的零点振动能 $>$ van der Waals 结合能，He 的固态极难达到。

---

## Part.2　晶格动力学

## 2.1　格波、极化激元

Chap. 2 $\to$ 作用力 & 原子间距（零温）（基态）。但有限温度下，原子会在平衡位置附近作微振动，即晶体处于激发态。 基态、激发态 $\to$ 决定热学性质。

19 世纪；能均分。

1907；Einstein（Planck）；量子理论。

1912；Debye；量子理论修正。

1913；Born, von Kármán。

### 3.1　简正波 & 格波

简谐近似下研究晶格振动 $\to$ **简正模**（normal mode） $\to$ 对应振幅调制平面波。 任一振动态 $=$ 简正模式的叠加。

**3.1.1 微振动理论——简正模.** $N$ 原子，$3N$ 自由度：

$$
\begin{aligned} H&=T+V(q_1,q_2,\dots,q_{3N})\\ &=\frac12\sum_{i=1}^{3N}\dot q_i^2+V(0)+\sum_i\Big(\frac{\partial V}{\partial q_i}\Big)_0q_i+\frac12\sum_i\sum_j\Big(\frac{\partial^2V}{\partial q_i\partial q_j}\Big)_0q_iq_j+\cdots\\ &\overset{\text{平衡点}}{=}\frac12\sum_i\dot q_i^2+\frac12\sum_{ij}\lambda_{ij}q_iq_j , \end{aligned}
$$

此处引入约化质量坐标 $q_i=\sqrt{m_i}\,u_i$。 正则方程 $\dot p_i=-\dfrac{\partial H}{\partial q_i}$，$\dot q_i=\dfrac{\partial H}{\partial p_i}$ $\Rightarrow$ $3N$ 个方程

$$
\ddot q_i+\sum_j\lambda_{ij}q_j=0,\qquad \lambda_{ij}=\Big(\frac{\partial^2V}{\partial q_i\partial q_j}\Big)_0\ \text{（{力常数}（force constant））}.
$$

正交变换 $+$ 简正坐标 $\to$ 简化问题：$H=\frac12\dot q^{\mathsf T}\dot q+\frac12q^{\mathsf T}\lambda q$。 对称 $\lambda$ 对角化 $\to A^{\mathsf T}\lambda A=\omega^2=\operatorname{diag}(\omega_j^2)$，

$$
q=AQ,\quad q^{\mathsf T}=Q^{\mathsf T}A^{\mathsf T}=Q^{\mathsf T}A^{-1};\qquad \dot q=A\dot Q,\quad \dot q^{\mathsf T}=\dot Q^{\mathsf T}A^{\mathsf T}=\dot Q^{\mathsf T}A^{-1},
$$

$$
\begin{aligned} H&=\frac12\dot Q^{\mathsf T}A^{-1}A\dot Q+\frac12Q^{\mathsf T}A^{-1}\lambda AQ=\frac12\dot Q^{\mathsf T}\dot Q+\frac12Q^{\mathsf T}\omega^2Q\\ &=\frac12\sum_j\big(\dot Q_j^2+\omega_j^2Q_j^2\big)=\frac12\sum_j\big(P_j^2+\omega_j^2Q_j^2\big) \end{aligned}
$$

$\to$ $3N$ 个正则方程 $\ddot Q_j+\omega_j^2Q_j=0$：$3N$ 个独立谐振子，

$$
Q_j=Ce^{-i\omega_jt},\qquad q_i=\operatorname{Re}\sum_ja_{ij}Q_je^{-i\omega_jt}.
$$

上述经典理论可直接过渡到 quantum 理论：$P_j=-i\hbar\dfrac{\partial}{\partial Q_j}$，$Q_j=Q_j$。 正交变换 $\to$ Schrödinger Eq. 可分离变量：

$$
\begin{gathered} \frac12\sum_j\Big(-\hbar^2\frac{\partial^2}{\partial Q_j^2}+\omega_j^2Q_j^2\Big)\psi(Q_1,\dots,Q_{3N})=E\,\psi(Q_1,\dots,Q_{3N})\\ \Downarrow\\ \frac12\Big(-\hbar^2\frac{\partial^2}{\partial Q_j^2}+\omega_j^2Q_j^2\Big)\varphi(Q_j)=\varepsilon_j\varphi(Q_j), \end{gathered}
$$

$\varepsilon_j=(n_j+\frac12)\hbar\omega_j$，

$$
E=\sum_j\varepsilon_j=\sum_j\Big(n_j+\frac12\Big)\hbar\omega_j,\qquad \psi=\prod_j\varphi_{n_j}(Q_j).
$$

### 3.2　格波

$Q_j$ 描写所有原子以 $\omega_j$ 振动的本征态 $\to$ 振幅与 $t$ 无关。可将 $\omega_j$ 简正模写为

$$
u_i(t)=\underbrace{u(\vec{r}_i)}_{\text{仅与位置相关的振幅}}\ \underbrace{e^{-i\omega_jt}}_{\text{不变的振动模式}} .
$$

考虑简单晶格：$\vec{r}_i=\vec{R}_l=l_1\vec{a}_1+l_2\vec{a}_2+l_3\vec{a}_3$。 晶格平移对称性 $\to$ 要求各格点完全等同 $\to$ $u(\vec{r}_i)$ 有限制。

令 $u(\vec{0})=A_{j\sigma}$（$j$ 原子在 $\sigma$ 方向的振幅），则原子在偏振 $\sigma$ 方向振幅 $u(\vec{R}_l)$ 相同，但可差相位因子 $\lambda(\vec{r})$：

$$
u(\vec{a}_i)=\lambda(\vec{a}_i)u(0),\qquad u(l_i\vec{a}_i)=\lambda^{l_i}(\vec{a}_i)u(0),
$$

则 $\vec{R}_l$ 处振幅 $u(\vec{R}_l)=\lambda^{l_1}(\vec{a}_1)\lambda^{l_2}(\vec{a}_2)\lambda^{l_3}(\vec{a}_3)u(0)$。 由 $|\lambda(\vec{a}_i)|=1$ 与 $\lambda(\vec{a}_i+\vec{a}_j)=\lambda(\vec{a}_i)\lambda(\vec{a}_j)$ $\to$ $\lambda(\vec{a}_i)=e^{i\vec{q}\cdot\vec{a}_i}$（$i=1,2,3$）。从而 $\vec{R}_l$ 处振幅

$$
u_\sigma(\vec{R}_l)=A_{j\sigma}e^{i\vec{q}\cdot(l_1\vec{a}_1+l_2\vec{a}_2+l_3\vec{a}_3)}=A_{j\sigma}e^{i\vec{q}\cdot\vec{R}_l}\quad\text{（振幅的空间振动）}.
$$

从而得周期晶格中的类波解

$$
A_{j\sigma}e^{i(\vec{q}\cdot\vec{R}_l-\omega_jt)}=A_{\vec{q}\sigma}e^{i[\vec{q}\cdot\vec{R}_l-\omega(\vec{q})t]},\qquad j\to\vec{q}\ \text{（每种模式 $\omega_j$ 有对应的 $\vec{q}$）}.
$$

$\vec{q}$ 为通常定义的波矢。由于晶格不连续性，波振幅仅在格点原子上定义，故称为**格波**（lattice wave）。

> **【格波】**
>
> 一个有 $3N$ 自由度的周期结构，有 $3N$ 个独立的简正波，等价于 $3N$ 个格波。

**3.2.1 一维单原子微振动.**

![图 9](/posts/solid-state-physics-note-2/fig_9.png)

$$
m\frac{d^2u_l}{dt^2}=\sum_p\beta_p(u_{l+p}-u_l),\qquad \beta_p:\ \text{右侧第 }p\text{ 个粒子的作用}.
$$

$\triangle$ 仅考虑近邻粒子作用：

$$
m\frac{d^2u_l}{dt^2}=\beta(u_{l+1}+u_{l-1}-2u_l)\qquad\text{（已考虑平移对称性 }\beta_{+1}=\beta_{-1}=\beta\text{）}.
$$

可令格波 $u_l=Ae^{i(qla-\omega t)}$，代入运动方程：

$$
-m\omega^2Ae^{i(qla-\omega t)}=\beta\big(e^{iqa}+e^{-iqa}-2\big)Ae^{i(qla-\omega t)},
$$

从而有

$$
\omega^2=\frac{2\beta}{m}\big(1-\cos(qa)\big)=\frac{4\beta}{m}\sin^2\Big(\frac12qa\Big) \ \Longrightarrow\ \boxed{\ \omega(q)=2\sqrt{\frac\beta m}\,\Big|\sin\Big(\frac12qa\Big)\Big|\ }
$$

归结为满足一定 $\omega$ 与 $q$ 关系的格波解。

**3.2.2 格波特性.**

**① 色散关系.** $\omega=\omega(q)$ 为**色散关系**（dispersion relation），与系统动力学有关。

> **【群速】**
> 
> $$v(q)=\frac{d\omega(q)}{dq}=\sqrt{\frac\beta m}\,a\cos\Big(\frac12qa\Big)$$
>
> 介质中能量传输速度，依赖于波矢 & 频率。
>

$\omega(q)$ 为倒空间中的周期函数：$\omega(q)=\omega\big(q+\frac{2\pi}ah\big)=\omega(q+K_h)$，$h\in\mathbb Z$。

![图 10](/posts/solid-state-physics-note-2/fig_10.png)

- 当 $q=\frac{2h+1}a\pi$ 时，$\omega=\omega_{\max}=2\sqrt{\beta/m}$：系统最大本征频率，取决于系统内禀性质 $\beta$ 和 $m$；

- $q=\frac{2h}a\pi$ 时，$\omega=\omega_{\min}=0$。

在长波极限或连续介质极限下，$q\to0$：$\omega(q)=\sqrt{\beta/m}\,aq=cq$，弹性波在连续介质中传播；$c$ 为声速，与频率无关，无色散。

**②** 一个确定的 $q$ 和 $\omega(q)$ 确定系统一个简正模（$N\to\infty$ 有无限个 $\omega_j$）。 此时任意 2 个相隔为 $pa$ 的原子振动有确定相位差：$u_{l+p}/u_l=e^{iqpa}$。 这表示格波位形，通常用 $a_{ql}=\frac1{\sqrt N}e^{iqla}$ 表示（$l$ 表示所有原子）。

**③** $q$ 与 $q+K_h$ 代表同一振动模，$q\in$ 1BZ，因为 $e^{i(q+K_h)la}=e^{iqla}$。

![图 11](/posts/solid-state-physics-note-2/fig_11.png)

则可将所有独立振动模式限制在一个倒格子元胞范围内。  
为对称，通常取 1BZ：$-\frac\pi a< q\le\frac\pi a$。

格波对 $q$ 有要求 $\to$ 因为仅在分立格点上定义了波的振幅；而连续介质中 $q$ 的选取无限制。

![图 12](/posts/solid-state-physics-note-2/fig_12.png)

1BZ 中的 $q_{\max}=\pi/a$：

$$
u_l=Ae^{i(\frac\pi ala-\omega t)}=Ae^{il\pi}e^{-i\omega t}=A(-1)^le^{-i\omega t}.
$$

这不代表行波，而代表驻波 $\to$ 相邻格点振动相反，群速度为 0：$v(q)=\dfrac{d\omega}{dq}=\sqrt{\beta/m}\,a\cos(\frac12qa)=0$。

![图 13](/posts/solid-state-physics-note-2/fig_13.png)

**Summary.** 此例中可见周期结构中波的传播特点：频谱成带结构。 一个单原子链相当于弹性波的低通滤波器：本征频率必须限制。

**3.2.3 Born–Kármán 边界条件.** 上述讨论充分利用了晶格的平移对称性，要求原子链无穷长 $\to$ 无穷自由度，$E_{\text{tot}}$ 发散。 实际晶体 $N$ 有限 $\to$ **Born–Kármán 边界条件**（Born–von Kármán boundary condition）：周期性边条件，首尾相连； 仅忽略了两端少量原子与内部原子振动的区别。

$$
Ae^{i(qna-\omega t)}=Ae^{i(q(n+N)a-\omega t)}\ \Rightarrow\ e^{iqNa}=1,\quad qNa=2\pi h\in2\pi\mathbb Z,\ h\in\mathbb Z.
$$

从而 $q$ 取分立值 $q=\dfrac{2\pi h}{Na}$。但 $-\frac\pi a< q\le\frac\pi a$ 区域内才有物理意义：$-\frac N2< h\le\frac N2$。

> **【1BZ 中的波矢】**
>
> $q$ 在 1BZ 中以 $\Delta q=\dfrac{2\pi}{Na}$ 为间距均匀分布，只能取 $q=\dfrac{2\pi h}{Na}$，$h=-\dfrac N2+1,\,-\dfrac N2+2,\,\dots,\,\dfrac N2-1,\,\dfrac N2$，共 $N$ 个值。

独立波矢数 $=N$， 波矢密度 $=\dfrac N{\Omega^*}=\dfrac{Na}{2\pi}=\dfrac1{\Delta q}$

**④** Born–Kármán 边条件下，所有独立模式构成正交、完备集：

$$
\frac1N\sum_ne^{i(q-q')na}=\delta_{q,q'}\ \ \text{（正交性）},\qquad \frac1N\sum_qe^{iq(n-n')a}=\delta_{n,n'}\ \ \text{（完备性）}.
$$

**3.2.4 简正坐标.** 晶格振动本征解

$$
u_{nq}=A_qe^{i[qna-\omega(q)t]}\qquad\text{（第 $n$ 个原子、波矢为 $q$ 的格波，$\omega(q)$ 为与 $q$ 对应的频率）}.
$$

不同 $q$ 叠加 $\to$ 原子的一般运动

$$
u_n=\sum_qu_{nq}=\sum_qA_qe^{i[qna-\omega(q)t]}=\frac1{\sqrt{NM}}\sum_qQ_q(t)e^{iqna},
$$

$$
Q_q(t)\equiv\sqrt{NM}\,A_qe^{-i\omega(q)t},\qquad\text{或写为}\quad \sqrt M\,u_n=\frac1{\sqrt N}\sum_qQ_q(t)e^{iqna}.
$$

**Note.**

1.  晶格一般振动为所有独立模式 $\frac1{\sqrt N}e^{iqna}$ 的线性组合。

2.  简正坐标 $Q_j$ 定义：$q=AQ$，有 $q_i=\sqrt Mu_i=\sum_ja_{ij}Q_j$，$a_{ij}$ 为 $A$ 的矩阵元，$\sum_ja_{ij}a_{jk}=\delta_{ik}$。

比较 $\to$ $Q_q(t)=\sqrt{NM}A_qe^{-i\omega(q)t}$，坐标变换矩阵元

$$
\boxed{\ a_{nq}=\frac1{\sqrt N}e^{iqna}\ }\qquad\text{（仅将指标替换 $n\to i$，$q\to j$）}.
$$

确实有

$$
\begin{aligned} q_i=\sum a_{ij}Q_j\quad&\leftrightarrow\quad q_n=\sum_qa_{nq}Q_q=\sum_q\frac1{\sqrt N}e^{iqna}\cdot\sqrt{NM}A_qe^{-i\omega(q)t},\\ \sum_ja_{ij}a_{jk}=\delta_{ik}\quad&\leftrightarrow\quad \sum_qa_{nq}a_{qm}=\sum_q\frac1{\sqrt N}e^{iqna}\cdot\underbrace{\frac1{\sqrt N}e^{-iqma}}_{\text{转置共轭}}=\delta_{m,n}. \end{aligned}
$$

不过此处引入 $\mathbb C$ 域：转置 $\leftrightarrow$ 共轭转置（$\mathbb R\leftrightarrow\mathbb C$）。

**Summary.** 晶格一般振动为特解的格波的叠加：

$$
u_n(t)=\sum_qA_qu_{nq}(t)=\sum_qA_qe^{-i\omega(q)t}e^{iqna}=\frac1{\sqrt{NM}}\sum_qQ_q(t)e^{iqna},
$$

$$
\underbrace{\sqrt M\,u_n}_{\text{一般 }q_n}=\sum_q\underbrace{Q_q(t)}_{\text{简正 }Q_q}\ \underbrace{a_{nq}}_{\text{系数}} \quad\longleftrightarrow\quad q_i=\sum_ja_{ij}Q_j,\ \ \sum_ja_{ij}a_{jk}=\delta_{ik}.
$$

$Q_q(t)\equiv\sqrt{NM}\,A_q\,e^{-i\omega(q)t}$：$\sqrt{NM}A_qe^{-i\omega(q)t}$ 为简正坐标组合，$A_q$ 为 $q$ 简正模式振幅。 $Q_q$ 为系统的简正坐标 $\to$ 可使 Hamiltonian 对角化。

在原子位移坐标 $\{u_n\}$ 下

$$
H=T+V=\frac12\sum_n\Big(M\dot u_n^2+\beta(u_{n+1}-u_n)^2\Big).
$$

坐标变换 $u_n=\frac1{\sqrt{NM}}\sum_qQ_qe^{iqna}$。**由于 $u_n\in\mathbb R$，$u_n=u_n^*$，从而 $Q_q^*=Q_{-q}$。** 用 $\{Q_q\}$ 来写 Hamiltonian（简正坐标，$q$ 有 $N$ 个分立值可取）：

$$
\begin{aligned} T&=\frac12M\sum_n\dot u_n^2=\frac1{2N}\sum_n\sum_q\sum_{q'}\dot Q_q\dot Q_{q'}e^{i(q+q')na} \overset{\text{正交完备性}}{=}\frac12\sum_q\sum_{q'}\dot Q_q\dot Q_{q'}\delta_{q,-q'}\\ &=\frac12\sum_q\dot Q_q\dot Q_{-q}=\frac12\sum_q\dot Q_q\dot Q_q^*,\\ U&=\frac12\beta\sum_n(u_{n+1}-u_n)^2 =\frac12\beta\sum_n\frac1{NM}\Big[\sum_qQ_qe^{iqna}(e^{iqa}-1)\Big]\times\Big[\sum_{q'}Q_{q'}e^{iq'na}(e^{iq'a}-1)\Big]\\ &=\frac\beta{2M}\sum_q\sum_{q'}Q_qQ_{q'}(e^{iqa}-1)(e^{iq'a}-1)\times\Big[\frac1N\sum_ne^{i(q+q')na}\Big]\\ &=\frac\beta{2M}\sum_q\sum_{q'}Q_qQ_{q'}(e^{iqa}-1)(e^{iq'a}-1)\,\delta_{q,-q'} =\frac\beta{2M}\sum_qQ_qQ_q^*\big(2-e^{-iqa}-e^{iqa}\big)\\ &=\frac\beta M\sum_q(1-\cos qa)\,Q_qQ_q^*=\frac12\sum_q\omega_q^2Q_qQ_q^*,\qquad \omega_q^2\equiv\frac{2\beta}M(1-\cos qa). \end{aligned}
$$

> **【简正坐标下的 Hamiltonian】**
> 
> $$H=\frac12\sum_{q\in\text{1BZ}}\big(\dot Q_q\dot Q_q^*+\omega_q^2Q_qQ_q^*\big)\qquad\text{确实已对角化。}$$
>

### 3.3　一维双原子链振动

![图 14](/posts/solid-state-physics-note-2/fig_14.png)

**3.3.1 运动方程.**

$$
\begin{cases} M\dfrac{d^2u_n}{dt^2}=\beta(v_n+v_{n-1}-2u_n),\\[6pt] m\dfrac{d^2v_n}{dt^2}=\beta(u_n+u_{n+1}-2v_n). \end{cases}
$$

令格波解为 $u_n=Ae^{i(qna-\omega t)}$，$v_n=Be^{i(qna-\omega t)}$，代入方程，来求 $\omega(q)$ 关系：

$$
\begin{cases} -\omega^2MA=\beta B(1+e^{-iqa})-2\beta A,\\ -\omega^2mB=\beta A(1+e^{iqa})-2\beta B, \end{cases}
$$

$$
\to\ \begin{vmatrix}2\beta-M\omega^2 & -\beta(1+e^{-iqa})\\ -\beta(1+e^{iqa}) & 2\beta-m\omega^2\end{vmatrix} =Mm\omega^4-2\beta(M+m)\omega^2+4\beta^2\sin^2\frac12qa=0 .
$$

解得

> **【双原子链的色散关系】**
> 
> $$\omega_\pm^2=\beta\,\frac{m+M}{mM}\Big\{1\pm\Big[1-\frac{4mM}{(m+M)^2}\sin^2\frac12qa\Big]^{1/2}\Big\}$$
>

将 $\omega_\pm$ 代回可得 $m$、$M$ 原子的振幅之比和复相位：

$$
\alpha_\pm=\Big(\frac BA\Big)_\pm=-\frac{M\omega_\pm^2-2\beta}{\beta(1+e^{-iqa})}.
$$

**3.3.2 声学波 & 光学波.** $\omega_\pm$ 的色散关系有两支（设 $M>m$，$\mu=\frac{mM}{m+M}$）：

![图 15](/posts/solid-state-physics-note-2/fig_15.png)

**对于 $\omega_-$ 一支**（**声学支**（acoustic branch））： $q=0$，$\omega_-=\omega^-_{\min}=0$；$q=\pm\frac\pi a$，$\omega_-=\omega^-_{\max}=\sqrt{2\beta/M}$。 对于小的 $q$（长波长 $\lambda$），有 $\left.\dfrac{d\omega}{dq}\right|_{q\to0}=\dfrac\omega q$：

$$
\begin{cases} \omega_-(q\to0)=\sqrt{\dfrac{\beta}{2(M+m)}}\,aq=cq, & \text{群速与频率无关，为长波弹性波；}\\[8pt] \alpha_-=\Big(\dfrac BA\Big)_-=-\dfrac{M\omega_-^2-2\beta}{2\beta}\approx1, & \text{$M$ 和 $m$ 一起运动。} \end{cases}
$$

**对于 $\omega_+$ 一支**（**光学支**（optical branch））：$q=0$ 时，$\omega_+=\omega^+_{\max}=\sqrt{2\beta/\mu}$；$q=\pm\frac\pi a$ 时，$\omega_+=\omega^+_{\min}=\sqrt{2\beta/m}$。 $q\to0$ 时：

$$
\omega_+(q\to0)\approx\sqrt{\frac{2\beta}\mu}\ \to\ \text{振动频率由 $\beta$ 和 $\mu$ 决定};
$$

$$
\alpha_+(q\to0)\approx-\frac Mm\ \to\ \text{$M$ 和 $m$ 反向振动，质心不动}.
$$

$q\to\pm\frac\pi a$ 时：

$$
\begin{array}{lll} \omega_-\approx\sqrt{2\beta/M}, & \alpha_-\approx0, & M\ \text{动},\ m\ \text{几乎不动};\\ \omega_+\approx\sqrt{2\beta/m}, & \alpha_+\approx\infty, & m\ \text{动},\ M\ \text{几乎不动}. \end{array}
$$

此时重、轻原子分别形成 2 种驻波模式，$v_g=0$。

当 $m\to M$ 时：1BZ 边界处 $\omega_-=\omega_+$；晶格参数 $a\to\frac a2$；1BZ 扩大一倍。

> **【双原子链 $=$ 格波带通滤波器】**
>
> $\omega>\sqrt{2\beta/\mu}$ & $\omega\in\big(\sqrt{2\beta/M},\sqrt{2\beta/m}\big)$ 不能传播。

**3.3.3 Born–Kármán 边条件.** $N$ 元胞有限双原子链：$u_n=u_{n+N}$，$v_n=v_{n+N}$。 从而 $q=\frac{2\pi h}{Na}$，$h\in\mathbb Z$，$h\in(-\frac N2,\frac N2]$。 从而 $q$ 在 1BZ 中取均匀分布的 $N$ 个值，而一个 $q$ 对应 $\omega_+(q)$、$\omega_-(q)$，从而有 $2N$ 自由度。

### 3.4　三维晶格振动、格波量子——声子

一维双原子链 $\longrightarrow$ 三维复式晶格。

**3.4.1 三维晶格振动.** **① 三维格波特性.** $N$ 元胞，每个元胞中有 $n$ 原子。元胞位置 $\vec{R}_l=l_1\vec{a}_1+l_2\vec{a}_2+l_3\vec{a}_3$，方便起见用 $l$ 标志（$l_i=1,2,\dots,N_i$）。 晶格位移矢量 $u_{lj\sigma}$：第 $l$ 个元胞、第 $j$ 个原子（$m_j$）、方向为 $\sigma$ 的位移（$\sigma=1,2,3$）。 共有 $3nN$ 个位移分量 $\to$ $3nN$ 个自由度。

$$
T=\sum_{lj\sigma}\frac12m_j\dot u_{lj\sigma}^2,\qquad V\ \text{展开至 2 次项：}\ V=\frac12\sum_{ll',jj',\sigma\sigma'}\Big(\frac{\partial^2V}{\partial u_{lj\sigma}\partial u_{l'j'\sigma'}}\Big)_0u_{lj\sigma}u_{l'j'\sigma'} .
$$

运动方程

$$
m_j\ddot u_{lj\sigma}=-\sum_{l'j'\sigma'}\lambda_{lj\sigma,l'j'\sigma'}u_{l'j'\sigma'},\qquad \text{力常数}\ \lambda_{lj\sigma,l'j'\sigma'}\equiv\Big[\frac{\partial^2V}{\partial u_{lj\sigma}\partial u_{l'j'\sigma'}}\Big]_0 .
$$

力常数仅与相对位置有关：$\lambda_{lj\sigma,l'j'\sigma'}=\lambda_{jj'\sigma\sigma'}(\vec{R}_l-\vec{R}_{l'})$，从而

$$
m_j\ddot u_{lj\sigma}=-\sum_{l'j'\sigma'}\lambda_{jj'\sigma\sigma'}(\vec{R}_l-\vec{R}_{l'})\,u_{l'j'\sigma'} .
$$

$3nN$ 个耦合方程组，有平移对称性：平移 $l,l'$ 方程完全相同。则可令格波解为

$$
u_{lj\sigma}=A_{j\sigma\vec{q}}\,e^{i(\vec{q}\cdot\vec{R}_l-\omega t)}\qquad\text{（元胞平移对称性）}.
$$

对一个确定的 $\vec{q}$，所有元胞中第 $j$ 个原子在 $\sigma$ 方向运动有相同振幅，但有相位差。 **类比双原子链给 A、B 原子……振幅；元胞内无平移对称性。**

格波解（**考虑平移对称性后的解**）代入原方程：

$$
m_j\omega^2A_{j\sigma\vec{q}}e^{i(\vec{q}\cdot\vec{R}_l-\omega t)}=\sum_{l'j'\sigma'}A_{j'\sigma'\vec{q}}\,\lambda_{jj'\sigma\sigma'}(\vec{R}_l-\vec{R}_{l'})\,e^{i(\vec{q}\cdot\vec{R}_{l'}-\omega t)},
$$

$$
m_j\omega^2A_{j\sigma\vec{q}}=\sum_{j'\sigma'}\underbrace{\Big[\sum_{l-l'}\lambda_{j\sigma j'\sigma'}(\vec{R}_l-\vec{R}_{l'})\,e^{-i\vec{q}\cdot(\vec{R}_l-\vec{R}_{l'})}\Big]}_{\text{仅与 }\vec{q}\text{ 有关}}A_{j'\sigma'\vec{q}} =\sum_{j'\sigma'}\lambda_{j\sigma j'\sigma'}(\vec{q})\,A_{j'\sigma'\vec{q}}.
$$

此处

$$
\lambda_{j\sigma j'\sigma'}(\vec{q})\equiv\sum_{l-l'}\lambda_{j\sigma j'\sigma'}(\vec{R}_l)\,e^{-i\vec{q}\cdot\vec{R}_l}
$$

为 $\lambda_{j\sigma j'\sigma'}(\vec{R}_l)$ 的 Fourier transform（**之前有类似操作**，但之前为近邻原子作用 (?)）。 它组成 $3n$ 阶矩阵 $\lambda(\vec{q})$：**动力学矩阵**（dynamical matrix）。这将化简方程求解：

$$
m_j\omega^2A_{j\sigma\vec{q}}=\sum_{j'\sigma'}\lambda_{j\sigma j'\sigma'}(\vec{q})\,A_{j'\sigma'\vec{q}}.
$$

要有非零解，则

> **【久期方程】**
> 
> $$\big|\lambda_{j\sigma j'\sigma'}(\vec{q})-\omega^2m_j\delta_{jj'}\delta_{\sigma\sigma'}\big|_{3n\times3n}=0$$
>
> 从而解出 $3n$ 个色散关系 $\omega_s(\vec{q})$，$s=1,\dots,3n$：
> 
> - 3 支声学波：元胞质心自由度；
>
> - $3n-3$ 支光学波：元胞内原子的相对运动自由度；在 1BZ 高对称点或连线上分为 $2n-2$ 支横波、$n-1$ 支纵波。

**还有“独立波仅在 1BZ 内”的性质**：再来看 $\lambda_{j\sigma j'\sigma'}(\vec{q})=\sum_l\lambda_{j\sigma j'\sigma'}(\vec{R}_l)e^{-i\vec{q}\cdot\vec{R}_l}$。 由于 $\vec{K}_h\cdot\vec{R}_l=2\pi n$，则 $\lambda_{j\sigma j'\sigma'}(\vec{q}+\vec{K}_h)=\lambda_{j\sigma j'\sigma'}(\vec{q})$，从而 $\omega_s(\vec{q})=\omega_s(\vec{q}+\vec{K}_h)$： 独立波矢被限制在一个倒格子元胞内，即 1BZ。

**② Born–Kármán 边条件：独立波矢数 & 模式数.** 假设晶体为规则平行六面体，棱为 $N_i\vec{a}_i$：$N=N_1N_2N_3$，$V=N\Omega$。 边条件 $u_{l,j\sigma}=u_{l+N_i,j\sigma}$，代入我们假设的格波解 $u_{lj\sigma}=A_{j\sigma\vec{q}}e^{i(\vec{q}\cdot\vec{R}_l-\omega t)}$， 从而 $e^{i\vec{q}\cdot N_i\vec{a}_i}=1$，$\vec{q}\cdot N_i\vec{a}_i=2\pi h_i$，$h_i$ 为整数。则可取波矢

$$
\vec{q}=\frac{h_1}{N_1}\vec{b}_1+\frac{h_2}{N_2}\vec{b}_2+\frac{h_3}{N_3}\vec{b}_3=\sum_i\frac{h_i}{N_i}\vec{b}_i\qquad(\vec{b}_i\ \text{为倒点阵基矢}).
$$

$\vec{q}\in$ 1BZ，则 $-\frac{N_i}2< h_i\le\frac{N_i}2$，从而 $h_i$ 可取 $N_i$ 个分立值，均匀分布。

> **【模式数】**
>
> 独立波矢数 $N_1N_2N_3=N$；而一个 $\vec{q}$ 对应 $3n$ 个 $\omega_s$，从而有 $3nN$ 个振动模式： 独立格波模式数 $=$ 总自由度数 $=3nN$。

<strong>3.4.2 格波量子——</strong>声子<strong>（phonon）.</strong> 一个独立的 $\vec{q}$ 和 $\omega_s(\vec{q})$ 等价于一个简正坐标 $Q_{\vec{q}}$ 描述的谐振子，能量本征值

$$
\varepsilon_{\vec{q}s}=\Big(n_{\vec{q}s}+\frac12\Big)\hbar\omega_s(\vec{q}).
$$

这些简正模相互独立：系统能量可用每个模式的声子占据数决定。Boltzmann 分布

$$
P_{n_{\vec{q}s}}=\frac{e^{-\beta n_{\vec{q}s}\hbar\omega_s(\vec{q})}}{\sum_{n_{\vec{q}s}}e^{-\beta n_{\vec{q}s}\hbar\omega_s(\vec{q})}},
$$

从而

> **【平均声子数与热激发能】**
> 
> $$\bar n_{\vec{q}s}(T)=\frac1{e^{\beta\hbar\omega_s(\vec{q})}-1},\qquad \bar E_{\vec{q}s}(T)=\Big(\bar n_{\vec{q}s}+\frac12\Big)\hbar\omega_s(\vec{q});$$
> 
> $$\text{系统总平均声子数}\ \bar n(T)=\sum_{\vec{q},s}\bar n_{\vec{q}s}(T),\qquad \text{平均热激发能}\ U^V(T)=\sum_{\vec{q},s}\Big[\bar n_{\vec{q}s}(T)+\frac12\Big]\hbar\omega_s(\vec{q}).$$
>

**② 声子的准动量.** $\hbar\vec{q}$ 声子是否像光子一样有动量 $\hbar\vec{q}$？ 物理动量与粒子平移对称性有关，但声子坐标仅涉及相对坐标，声子并不携带物理动量。

**例 5** 一维单原子链　 $p=m\dfrac{d}{dt}\sum_lu_l(t)$ $\leftarrow$ 整体动量。对于一种波矢 $q$ 的声子，有

$$
u_l=Ae^{i[qla-\omega(q)t]}=u(t)e^{iqla},\qquad p=m\frac{d}{dt}u(t)\sum_le^{iqla}=m\frac{d u(t)}{dt}N\delta_{q,0}.
$$

则晶体整体动量来源于 $q=0$ 这一模式，即质心运动的均匀模式；而 $\omega(q)=0$，不存在恢复力，此模式并非严格意义上的声子模式。 仅考虑晶体自身，仅 $q=0$、$\omega(q)=0$ 的非严格意义声子对晶体动量有贡献。

但在考虑粒子 & 晶体作用时，例如 photon–crystal：X 射线散射。

1.  弹性散射 $\to$ 均能量守恒：光子与 $\omega=0$、$\vec{q}=0$ 模式相互作用， $\vec{k}'-\vec{k}=\vec{K}_h$，$E(\vec{k}')-E(\vec{k})=0$。

2.  非弹性散射 $\to$ 激发或吸收波矢为 $\vec{q}$、频率为 $\omega(\vec{q})$ 的声子，在 Born 近似下：

$$
\underbrace{\vec{k}'-\vec{k}}_{\text{粒子物理动量}}=\underbrace{\pm\vec{q}}_{\text{无物理动量意义}}+\underbrace{\vec{K}_h}_{\substack{\omega=0,\ \vec{q}=0\ \text{模式}\\ \text{有物理动量意义}}}\quad\text{（系统准动量守恒）},\qquad E(\vec{k}')-E(\vec{k})=\pm\hbar\omega_s(\vec{q}).
$$

**（应理解为：物理动量由 $\vec{q}=0$ 模式承担。）**

**Note.** 但 $\vec{q}\neq0$ 声子无物理动量，则在发射或吸收 $\vec{q}\neq0$ 声子模式时，$\vec{q}=0$ 也被激发或吸收，并且应恰有 $\hbar(\mp\vec{q}-\vec{K}_h)$ 的动量。 $\vec{K}_h$ 出现是由晶格对称性破缺导致的。

> **【声子】**
>
> phonon：声子为晶格集体激发的 Bose 准粒子，能量 $\hbar\omega_s(\vec{q})$，准动量 $\hbar\vec{q}$。 T（横）/ L（纵）与 A（声学）/ O（光学）组合，描述不同声子。

### 3.5　离子晶体中的长光学波

一维双原子中 $\omega_+$ 支 $q\to0$ 情形 $\xrightarrow{\text{推广}}$ 离子晶体：正负离子反向运动 $\to$ 伴随晶体极化产生内场 $\to$ 影响频率、光学性质。

**3.5.1 离子晶体长光学晶格振动产生的内场.** 正负离子反向运动，相对位移为 $\vec{u}_+-\vec{u}_-$，极化强度

$$
\vec{P}=\frac1\Omega\,q^*(\vec{u}_+-\vec{u}_-)\qquad(\Omega\ \text{原胞体积},\ q^*\ \text{价电荷}).
$$

$\vec{u}_+-\vec{u}_-$ 变化 $\to$ 极化 $\vec{P}=\vec{P}_0e^{i(\vec{q}\cdot\vec{r}-\omega t)}$（spatial & sequential）$\to$ 极化产生宏观内场

$$
\vec{E}=\frac{\frac{\omega^2}{c^2}\vec{P}-\vec{q}(\vec{q}\cdot\vec{P})}{\varepsilon_0(q^2-\omega^2/c^2)}.
$$

晶格振动存在纵模 & 横模：

① 纵振动 $\vec{P}\parallel\vec{q}$：$\vec{E}_L=-\dfrac{\vec{P}}{\varepsilon_0}$；② 横振动 $\vec{P}\perp\vec{q}$：$\vec{E}_T=\dfrac{\omega^2}{\varepsilon_0(c^2q^2-\omega^2)}\vec{P}$ **（电磁波）**。

\[10pt\] 无磁场伴随的无旋场 $\to$ 使离子除短程弹性力外，还受与相对位移反向的长程 Coulomb 力 $\to$ 总回复力 $\nearrow$ $\to$ 纵振动模频率 $\omega_L$ 提高。；有磁场伴随的有旋场 $\to$ 与外场电磁波耦合，改变其传播性质。若外电磁场 $\vec{k}$、$\omega$ 与横光学模一致，则发生共振，耦合最强。。

共振区以外：

- $\omega>cq$：$\vec{E}_T$、$\vec{P}$ 相反，横振动回复力增加；$q\approx0$ 时 $\vec{E}_T=-\vec{P}/\varepsilon_0$，与纵场形式相同；$\omega_T$ 增加。

- $\omega< cq$：$\vec{E}_T$、$\vec{P}$ 同向，减小回复力，$\omega_T$ 减小；$\omega\ll cq$ 时 $\vec{E}_T\to0$，减小回复力的作用 $\to0$， 从而共振频率仅由弹性恢复力决定：$\omega=\omega_{TO}$。

**3.5.2 长光学波的宏观运动方程.**

**① 运动方程.** 假设元胞中仅有 $+q$（$m_+$）、$-q$（$m_-$），且为各向同性连续介质。 长波近似下，晶体中各处 $\vec{u}_+-\vec{u}_-$ 几乎一样，可用

$$
\vec{W}=\Big(\frac\mu\Omega\Big)^{1/2}(\vec{u}_+-\vec{u}_-)=\rho^{1/2}(\vec{u}_+-\vec{u}_-)
$$

描述长光频支振动。

- 动能密度 $T=\frac12\dot{\vec{W}}^2$；

- 势能密度 $V=V_{\text{弹}}+V_{\text{极}}=-\displaystyle\int_0^W\vec{F}\cdot d\vec{W}-\int_0^E\vec{P}\cdot d\vec{E}$，$\vec{F}$ 为弹性回复力；简谐近似 $\vec{F}=b_{11}\vec{W}$，$b_{11}<0$。

$\vec{P}=\vec{P}_{\text{位移}}+\vec{P}_{\text{电子}}$（正负离子位移；内场 $\vec{E}$ 使电子偏离）。线性近似下 $\vec{P}=b_{12}\vec{W}+b_{22}\vec{E}$，从而

$$
V=-\Big(\frac12b_{11}\vec{W}^2+b_{12}\vec{W}\cdot\vec{E}+\frac12b_{22}\vec{E}^2\Big),\qquad b_{ij}\ \text{：动力学系数}.
$$

Lagrangian 密度：

$$
\mathcal L=T-V=\frac12\dot{\vec{W}}^2+\frac12b_{11}W^2+b_{12}\vec{W}\cdot\vec{E}+\frac12b_{22}E^2 .
$$

由此可确定 $\vec{W}$ 对应的共轭动量 $\vec{p}=\partial\mathcal L/\partial\dot{\vec{W}}=\dot{\vec{W}}$，

$$
H=\frac12\dot{\vec{W}}^2-\Big(\frac12b_{11}W^2+b_{12}\vec{W}\cdot\vec{E}+\frac12b_{22}E^2\Big).
$$

正则方程 $\ddot{\vec{W}}=b_{11}\vec{W}+b_{12}\vec{E}$。

> **【黄昆方程】**
> 
> $$\begin{cases}\ddot{\vec{W}}=b_{11}\vec{W}+b_{12}\vec{E},\\ \vec{P}=b_{21}\vec{W}+b_{22}\vec{E},\end{cases}\qquad b_{12}=b_{21}.$$
>
> **唯象方程组**，$b_{ij}$ 由实验确定。
>

**② 介电函数与动力学系数 $b_{11},b_{12},b_{22}$ 的关系.**

1.  若 $\vec{E}$ 为恒定静电场，$\vec{W}$ 仅为静态位移，则 $\ddot{\vec{W}}=0=b_{11}\vec{W}+b_{12}\vec{E}$ $\to$ $b_{11}\vec{W}=-b_{12}\vec{E}$。代入 $\vec{P}$：

$$
\vec{P}=\Big(b_{22}-\frac{b_{12}^2}{b_{11}}\Big)\vec{E};\qquad\text{静电极化：}\ \vec{P}=[\varepsilon(0)-1]\varepsilon_0\vec{E},
$$

从而 $[\varepsilon(0)-1]\varepsilon_0=b_{22}-\dfrac{b_{12}^2}{b_{11}}$，$\varepsilon(0)$ 为静电介电函数。

2.  若 $\vec{E}$ 为高频电场：$\vec{E}$ 振动频率远高于晶格振动频率，$\vec{W}$ 跟不上变化，$\vec{W}=0$，从而 $\vec{P}=b_{22}\vec{E}$。 此时晶体中仅有电子极化：$\vec{P}=[\varepsilon(\infty)-1]\varepsilon_0\vec{E}$，得 $[\varepsilon(\infty)-1]\varepsilon_0=b_{22}$，$\varepsilon(\infty)$ 为高频介电常数。

从而 $[\varepsilon(0)-\varepsilon(\infty)]\varepsilon_0=-\dfrac{b_{12}^2}{b_{11}}$。 还可证 $-b_{11}=\omega_{TO}^2=\omega_0^2$，$\omega_{TO}$ 为无耦合光学模频率，记为 $\omega_0$。则

> **【动力学系数】**
> 
> $$b_{11}=-\omega_0^2,\qquad b_{12}=b_{21}=\sqrt{\varepsilon_0[\varepsilon(0)-\varepsilon(\infty)]}\,\omega_0,\qquad b_{22}=[\varepsilon(\infty)-1]\varepsilon_0 .$$
>

$\varepsilon(0)$、$\varepsilon(\infty)$ 由介电性质可得；$\omega_0$ 可由晶格红外吸收谱测得。

**3.5.3 离子晶体长光学波本征频率 $\omega_{TO}$、$\omega_{LO}$.** 每个元胞有 2 原子或 2 离子 $\to$ 3 光频支（2 横 1 纵）。对各向同性晶体，2 横振动简并。

![图 16](/posts/solid-state-physics-note-2/fig_16.png)

长波条件下，$\omega$ 几乎与 $q$ 无关，仅对应两个频率 $\omega_{TO}$（横）和 $\omega_{LO}$（纵）。

- 对于非离子晶体：长波情况下 $\omega_{TO}=\omega_{LO}$；

- 对于离子晶体：纵振动产生类静电场 $\to$ 增加回复力 $\to$ $\omega_{LO}>\omega_{TO}$。

不考虑横场耦合，系统本征振动由黄昆方程、静电方程联合求解：

$$
\begin{cases} \ddot{\vec{W}}=b_{11}\vec{W}+b_{12}\vec{E},\\ \vec{P}=b_{21}\vec{W}+b_{22}\vec{E},\\ \nabla\cdot\vec{D}=\nabla\cdot(\varepsilon_0\vec{E}+\vec{P})=0,\\ \nabla\times\vec{E}\approx0 & \text{（此处无耦合，暂且略去有旋场）}. \end{cases}
$$

令 $\vec{W}=\vec{W}_T+\vec{W}_L$：$\nabla\times\vec{W}_T\neq0$，$\nabla\cdot\vec{W}_T=0$；$\nabla\times\vec{W}_L=0$，$\nabla\cdot\vec{W}_L\neq0$。

1.  $\ddot{\vec{W}}=b_{11}\vec{W}+b_{12}\vec{E}\ \xrightarrow{\nabla\times}\ \dfrac{d^2}{dt^2}\nabla\times\vec{W}=b_{11}\nabla\times\vec{W}+b_{12}\nabla\times\vec{E}$。 由于 $\vec{W}=\vec{W}_T+\vec{W}_L$ & $\nabla\times\vec{W}_L=0$（且 $\nabla\times\vec{E}\approx0$），得 $\dfrac{d^2}{dt^2}\nabla\times\vec{W}_T=b_{11}\nabla\times\vec{W}_T$。 解得无耦合横波的本征振动频率 $\omega_{TO}^2=\omega_0^2=-b_{11}$：仅与弹性回复力有关。

2.

$$
\begin{cases}\ddot{\vec{W}}=b_{11}\vec{W}+b_{12}\vec{E}\\ \vec{P}=b_{12}\vec{W}+b_{22}\vec{E}\end{cases}
\xrightarrow{\nabla\cdot}
\begin{cases}\nabla\cdot\ddot{\vec{W}}_L=\dfrac{d^2}{dt^2}(\nabla\cdot\vec{W}_L)=b_{11}\nabla\cdot\vec{W}_L+b_{12}\nabla\cdot\vec{E},\\ \nabla\cdot\vec{P}=b_{12}\nabla\cdot\vec{W}_L+b_{22}\nabla\cdot\vec{E}.\end{cases}
$$

利用 $\nabla\cdot\vec{D}=\varepsilon_0\nabla\cdot\vec{E}+\nabla\cdot\vec{P}=0$，得 $\nabla\cdot\vec{E}=-\dfrac{b_{12}}{\varepsilon_0+b_{22}}\nabla\cdot\vec{W}_L$。 从而代回 $\nabla\cdot\ddot{\vec{W}}_L=b_{11}\nabla\cdot\vec{W}_L+b_{12}\nabla\cdot\vec{E}$，有

$$
\frac{d^2}{dt^2}(\nabla\cdot\vec{W}_L)=\Big(b_{11}-\frac{b_{12}^2}{\varepsilon_0+b_{22}}\Big)\nabla\cdot\vec{W}_L,\qquad \omega_{LO}^2=-\Big(b_{11}-\frac{b_{12}^2}{\varepsilon_0+b_{22}}\Big)=\frac{\varepsilon(0)}{\varepsilon(\infty)}\,\omega_{TO}^2,
$$

其中用到 $[\varepsilon(0)-1]\varepsilon_0=b_{22}-\dfrac{b_{12}^2}{b_{11}}$，$[\varepsilon(\infty)-1]\varepsilon_0=b_{22}$。

> **【LST 关系（Lyddane–Sachs–Teller）】**
> 
> $$\frac{\omega_{LO}}{\omega_{TO}}=\Big[\frac{\varepsilon(0)}{\varepsilon(\infty)}\Big]^{1/2}$$
>

由于 $\varepsilon(0)$ 为所有带电粒子的响应，$\varepsilon(\infty)$ 仅为电子响应 $\to$ 一般 $\varepsilon(0)>\varepsilon(\infty)$。

- 离子晶体：长光学波纵波频率 $\omega_{LO}$ $>$ 无耦合长光学波横波频率 $\omega_{TO}$——这是因为纵波增加回复力。

- 对于非离子晶体，晶格移动（$\vec{W}$）不产生位移极化（$\vec{P}$）（无贡献）$\to$ $\omega_{LO}=\omega_{TO}$。

<strong>3.5.4 </strong>极化激元<strong>（polariton）.</strong> 现在来讨论横光学模 & 电磁波相互作用：共振条件 $\to$ 声子–光子耦合 $\to$ 电磁波的传播特性改变。

![图 17](/posts/solid-state-physics-note-2/fig_17.png)

- $\omega_{TO}$ 与光子色散关系相交区 $\to$ 共振区。

- 长横光学模频率 $\omega_{TO}\approx10^{13}\ \text{s}^{-1}$，在远红外区域；共振时，波矢 $\approx\omega_{TO}/c\approx300\ \text{cm}^{-1}$； 而 BZ 边界波矢 $\approx10^7\ \text{cm}^{-1}$，则这些耦合过程发生在 BZ 中心（小波矢）的情况下。

- 耦合声子–光子场的量子 $\to$ 极化激元。

讨论无横场耦合的长光学波本征振动时，忽略横向极化产生的有旋电磁场（即令 $\nabla\times\vec{E}\approx0$），用静电方程、黄昆方程联合求解。 在讨论声子 & 光子耦合问题时，由于外电磁场、横振动伴随电磁场均有旋，不再可取 $\nabla\times\vec{E}\approx0$，必须用 Maxwell 方程 $+$ 黄昆方程。

对于非磁性绝缘晶体：磁导率 $\mu_r\approx1$，电流 $\vec{j}=0$，自由电荷 $\rho=0$。方程

$$
\begin{cases} \ddot{\vec{W}}=b_{11}\vec{W}+b_{12}\vec{E}, & \vec{P}=b_{21}\vec{W}+b_{22}\vec{E},\\[2pt] \nabla\times\vec{E}=-\mu_0\dfrac{\partial\vec{H}}{\partial t}, & \nabla\times\vec{H}=\dfrac{\partial}{\partial t}(\varepsilon_0\vec{E}+\vec{P}),\\[6pt] \nabla\cdot\vec{D}=\nabla\cdot(\varepsilon_0\vec{E}+\vec{P})=0, & \nabla\cdot\vec{H}=0. \end{cases}
$$

令波动解为（波矢为 $\vec{q}$）$\vec{W}=\vec{W}_0e^{i(\vec{q}\cdot\vec{r}-\omega t)}$，$\vec{P}=\vec{P}_0e^{i(\vec{q}\cdot\vec{r}-\omega t)}$，$\vec{E}=\vec{E}_0e^{i(\vec{q}\cdot\vec{r}-\omega t)}$，$\vec{H}=\vec{H}_0e^{i(\vec{q}\cdot\vec{r}-\omega t)}$， 将此波动解代回原方程：

$$
\begin{cases} -\omega^2\vec{W}_0=b_{11}\vec{W}_0+b_{12}\vec{E}_0, & \vec{P}_0=b_{12}\vec{W}_0+b_{22}\vec{E}_0,\\ \vec{q}\times\vec{E}_0=\mu_0\omega\vec{H}_0, & \vec{q}\times\vec{H}_0=-\omega(\varepsilon_0\vec{E}_0+\vec{P}_0),\\ \vec{q}\cdot(\varepsilon_0\vec{E}_0+\vec{P}_0)=0, & \vec{q}\cdot\vec{H}_0=0. \end{cases}
$$

消去 $\vec{W}_0$ 得 $\vec{P}_0=\Big(b_{22}-\dfrac{b_{12}^2}{b_{11}+\omega^2}\Big)\vec{E}_0$；由 $\vec{q}\cdot(\varepsilon_0\vec{E}_0+\vec{P}_0)=0$ 得

$$
(\vec{q}\cdot\vec{E}_0)\Big(\varepsilon_0+b_{22}-\frac{b_{12}^2}{b_{11}+\omega^2}\Big)=0 .
$$

2 种情况：

1.  纵波 $\vec{q}\cdot\vec{E}_0\neq0$，则 $\varepsilon_0+b_{22}-\dfrac{b_{12}^2}{b_{11}+\omega^2}=0$，解得

$$
\omega^2=\omega_{LO}^2=-\Big(b_{11}-\frac{b_{12}^2}{\varepsilon_0+b_{22}}\Big)=\Big[\frac{\varepsilon(0)}{\varepsilon(\infty)}\Big]\omega_{TO}^2\quad\text{（纵格波的色散关系）},
$$

则纵声子并不与电磁场耦合。

2.  横波 $\vec{q}\cdot\vec{E}_0=0$：不能简单由 $(\vec{q}\cdot\vec{E}_0)\big(\varepsilon_0+b_{22}-\frac{b_{12}^2}{b_{11}+\omega^2}\big)=0$ 来解出 $\omega$。 注意到 $\vec{q}\perp\vec{E}_0\perp\vec{H}_0$。 由 $\vec{q}\times\vec{E}_0=\mu_0\omega\vec{H}_0$ 得 $qE_0-\mu_0\omega H_0=0$； 由 $\vec{q}\times\vec{H}_0=-\omega(\varepsilon_0\vec{E}_0+\vec{P}_0)$、$\vec{P}_0=\big(b_{22}-\frac{b_{12}^2}{b_{11}+\omega^2}\big)\vec{E}_0$ 得 $\omega\big(\varepsilon_0+b_{22}-\frac{b_{12}^2}{b_{11}+\omega^2}\big)E_0-qH_0=0$。

这是关于 $E_0$、$H_0$ 的齐次方程，有非零解条件 $\Delta=0$，即

$$
\frac{q^2}{\mu_0\omega^2}=\varepsilon_0+b_{22}-\frac{b_{12}^2}{b_{11}+\omega^2}.
$$

再由 $\mu_0\varepsilon_0=1/c^2$ $\to$ $\dfrac{q^2c^2}{\omega^2}=\varepsilon(\infty)\dfrac{\omega_{LO}^2-\omega^2}{\omega_{TO}^2-\omega^2}$，由此得

$$
\varepsilon(\infty)\omega^4-[\varepsilon(\infty)\omega_{LO}^2+c^2q^2]\omega^2+c^2q^2\omega_{TO}^2=0 .
$$

从而得到极化激元的色散关系：

> **【极化激元的色散关系（横格波）】**
> 
> $$\omega_\pm^2(q)=\frac12\Big\{\omega_{LO}^2+\frac{c^2q^2}{\varepsilon(\infty)}\pm\Big[\omega_{LO}^4+\frac{c^4q^4}{\varepsilon^2(\infty)}+\frac{2c^2q^2}{\varepsilon(\infty)}\big(\omega_{LO}^2-2\omega_{TO}^2\big)\Big]^{1/2}\Big\}$$
>

1.  小波矢区域 $q\to0$ 时：横、纵振动电场恢复力几乎为 $-\vec{P}/\varepsilon_0$，

$$
\omega_+^2\approx\omega_{LO}^2\ \ \text{（类声子）},\qquad \omega_-^2\approx c^2q^2/\varepsilon(0)\ \ \text{（低频光子色散关系，类光子）}.
$$

2.  $qc\gg\omega_L\sqrt{\varepsilon(\infty)}$：

$$
\omega_+^2\approx c^2q^2/\varepsilon(\infty)\ \ \text{（类光子）},\qquad \omega_-^2\approx\omega_{TO}^2\ \ \text{（类声子）}.
$$

此时横振动产生电场 $\vec{E}_T\to0$，振动频率近似为无耦合时的频率。

在共振区，耦合强，此时 TO 声子 & 光子均不再是独立的元激发 $\to$ 光子、声子混合模式。

![图 18](/posts/solid-state-physics-note-2/fig_18.png)

![图 19](/posts/solid-state-physics-note-2/fig_19.png)

**Summary.**

- $N$ 元胞、元胞内 $n$ 原子的 3 维晶体有 $3Nn$ 自由度 $\to$ 从而有 $3Nn$ 个独立振动模式。

- Born–Kármán 周期边条件 $\to$ 只能在 1BZ 中取均匀分布的 $N$ 个 $\vec{q}$。

- 久期方程的 $\omega(\vec{q})$ 解 $\to$ $3n$ 个解： 3 支声学波（元胞质心自由度，将元胞完全视为一个粒子）； $3n-3$ 支光学波（元胞内原子相对运动自由度），在 BZ 高对称点或连线上分为 $2(n-1)$ 支横波（振动 $\perp\vec{q}$）、$n-1$ 支纵波（振动 $\parallel\vec{q}$）。

- 本节讨论光学波，且是长波极限条件（$q\to0$）：离子晶体元胞内原子反向运动（$\oplus\!\to\ \leftarrow\!\ominus$）， 以 NaCl 为例，$n=2$，有 3 支光学波。黄昆方程 $\ddot{\vec{W}}=b_{11}\vec{W}+b_{12}\vec{E}$，$\vec{P}=b_{21}\vec{W}+b_{22}\vec{E}$ $\xrightarrow{\text{系数分析}}$ $b_{11}=-\omega_{TO}^2=-\omega_0^2$，$b_{12}=b_{21}=[\varepsilon(0)-\varepsilon(\infty)]^{1/2}\varepsilon_0^{1/2}\omega_0$，$b_{22}=[\varepsilon(\infty)-1]\varepsilon_0$。

- LST 关系：$\omega_{LO}/\omega_{TO}=[\varepsilon(0)/\varepsilon(\infty)]^{1/2}$。

**② 光子–声子耦合产生频率禁区.**

![图 20](/posts/solid-state-physics-note-2/fig_20.png)

在 $\omega_{TO}<\omega<\omega_{LO}$ 范围内不存在极化激元模式：此频率内电磁波无法在晶体内传播。**（与格波频率有何关系？）**

$\bigstar$ 考虑介电函数 $\varepsilon(\omega)=c^2q^2/\omega^2$ **（如何给出？）**。结合 $\dfrac{c^2q^2}{\omega^2}=\varepsilon(\infty)\dfrac{\omega_{LO}^2-\omega^2}{\omega_{TO}^2-\omega^2}$，得

$$
\varepsilon(\omega)=\varepsilon(\infty)\frac{\omega_{LO}^2-\omega^2}{\omega_{TO}^2-\omega^2},\qquad \omega=\omega_{LO}\ \text{为零点},\ \ \omega=\omega_{TO}\ \text{为极点}.
$$

![图 21](/posts/solid-state-physics-note-2/fig_21.png)

在 $\omega_{TO}$ 和 $\big(\frac{\varepsilon(0)}{\varepsilon(\infty)}\big)^{1/2}\omega_{TO}$ 之间，$q$ 为虚数 $\to$ 衰减波：因为 $\varepsilon(\omega)=\dfrac{c^2q^2}{\omega^2}<0\ \to\ q^2<0$。

$$
\text{晶体反射率}\quad R(\omega)=\bigg|\frac{\sqrt{\varepsilon(\omega)}-1}{\sqrt{\varepsilon(\omega)}+1}\bigg|=1\qquad(\sqrt{\varepsilon(\omega)}\ \text{为虚数}).
$$

对于频率禁区内的电磁波，全部反射。

实验（Expr.）：NaCl 的反射率不会达 100%，因为晶体本身有损耗；温度 $\nearrow$，损耗 $\nearrow$。

![图 22](/posts/solid-state-physics-note-2/fig_22.png)

但对厚度小于波长的薄膜，$\omega\to\omega_{LO}$，$|q|$ 较小，可能透射。

---

## 2.2　局域模、声子态密度、热膨胀、晶格热传导

完全康复～

震惊发现知乎创作者等级足够可以恰饭了～

然后发现不是绑账号出问题，就是对推荐问题不感兴趣～

罢了～

### 3.6　非完整晶格的振动：局域模

前几节 $\to$ 理想、完整晶格；本节 $\to$ 非完整性（晶格缺陷、表面效应）$\to$ 完全无序。 本节讨论的简化模型：含杂质原子的一维原子链。

**3.6.1 1D 完整单原子链.** 先来回顾完整链情形。色散关系 review：

$$
u_l=Ae^{i[qla-\omega(q)t]},\quad q\in\text{1BZ};\qquad \omega(q)=\omega_m\Big|\sin\Big(\frac12qa\Big)\Big|,\quad \omega_m=2\sqrt{\beta/m}.
$$

1.  $\omega\le\omega_m$：$q$ 波矢有实数解，对应在晶体中无衰减传播的格波 $\to$ **扩展模**（extended mode）。

2.  $\omega>\omega_m$：假设解的 $q$ 有 $\operatorname{Re}(q)>0$，则 $\sin(\frac12qa)=\omega/\omega_m>1$，则 $q\in\mathbb C$ 为复数，有衰减项：$q=q_1+iq_2$，

$$
\sin\Big(\frac12qa\Big)=\sin\frac12(q_1+iq_2)a=\sin\Big(\frac12q_1a\Big)\cosh\Big(\frac12q_2a\Big)+i\cos\Big(\frac12q_1a\Big)\sinh\Big(\frac12q_2a\Big).
$$

$\omega/\omega_m\in\mathbb R$，而 $q_2\neq0$，则 $\cos(\frac12q_1a)=0$，得 $\frac12q_1a=(h\pm\frac12)\pi$，$q_1=(h\pm\frac12)\frac{2\pi}a=K_h\pm\frac\pi a$。 由于 $q_1\in$ 1BZ，则 $q_1=\frac\pi a$；而 $q_2=\frac2a\operatorname{arccosh}\frac\omega{\omega_m}$。

![图 23](/posts/solid-state-physics-note-2/fig_23.png)

从而振动为

$$
\begin{aligned} u_n=Ae^{i(qna-\omega t)}&=Ae^{i(\frac\pi a+i\frac2a\operatorname{arccosh}\frac\omega{\omega_m})na-i\omega t} =Ae^{in\pi}\underbrace{e^{-2n\operatorname{arccosh}\frac\omega{\omega_m}}}_{\text{随 }n\text{ 衰减}}\underbrace{e^{-i\omega t}}_{\text{振动}}\\ &=A(-1)^ne^{-\alpha n}e^{-i\omega t},\qquad \alpha\equiv2\operatorname{arccosh}\frac\omega{\omega_m}. \end{aligned}
$$

![图 24](/posts/solid-state-physics-note-2/fig_24.png)

之后将看到杂质导致局域模的产生。

**3.6.2 含单个缺陷的一维原子链.**

![图 25](/posts/solid-state-physics-note-2/fig_25.png)

令 $\varepsilon=\dfrac{m-m'}{m}$：$\varepsilon\in(0,1)$ 为轻杂质；$\varepsilon\in(-\infty,0)$ 为重杂质。

先写 Hamiltonian $H=T+V$：

$$
T=\frac12m\sum_l\dot u_l^2+\frac12(m'-m)\dot u_0^2,\qquad V=\frac12\beta\sum_l(u_{l+1}-u_l)^2\ \ \text{（简谐近似下的势能）}.
$$

由于杂质原子破坏平移对称性，$u_l$ 不可写成格波解形式；但可以用完整原子链的振动模 Fourier 展开（**其实是换广义坐标**）：

$$
u_l=\frac1{\sqrt N}\sum_qQ_qe^{iqla}\qquad\text{（将 $u_l$ 换为简正模 $Q_q$ 坐标）}.
$$

从而动能

$$
\begin{aligned} T&=\frac12m\sum_l\dot u_l^2+\frac12(m'-m)\dot u_0^2 =\frac12m\sum_l\sum_q\sum_{q'}\frac1N\dot Q_q\dot Q_{q'}e^{i(q+q')la}+\frac12\,\frac{m'-m}N\sum_q\sum_{q'}\dot Q_q\dot Q_{q'}\\ &=\frac12m\sum_q\dot Q_q\dot Q_{-q}+\underbrace{\frac12\,\frac{m'-m}N\Big(\sum_q\dot Q_q\Big)^2}_{\text{完整链无此项}}, \end{aligned}
$$

用到了正交关系 $\frac1N\sum_le^{i(q+q')la}=\delta_{q,-q'}$。势能

$$
V=\frac12m\sum_q\omega_0^2(q)\,Q_qQ_{-q},\qquad \omega_0^2(q)=\frac{2\beta}m\big(1-\cos(qa)\big)\ \text{为完整晶体的本征频率}.
$$

$L=T-V$（换坐标解运动方程）：

$$
P_{-q}=\frac{\partial L}{\partial\dot Q_{-q}}=m\dot Q_q+\frac{m'-m}N\sum_{q'}\dot Q_{q'},\qquad \text{正则方程}\ \dot P_{-q}=-\frac{\partial H}{\partial Q_{-q}}=-m\omega_0^2(q)Q_q,
$$

得

$$
m\ddot Q_q+\frac{m'-m}N\sum_{q'}\ddot Q_{q'}=-m\omega_0^2(q)Q_q\qquad\text{（{$N$ 个运动方程}，齐次 2 阶 ODEs）}.
$$

$Q_q\sim e^{-i\omega t}$ 代入，则 $\omega$ 为待解的频率（含缺陷晶体的）：所有解都应为此形式，然后解出 $N$ 个 $\omega$，每个一般 $Q_q$（$u_n$）便由 $\omega$ 振动的线性叠加构成。则

$$
Q_q=\frac\varepsilon N\,\frac{\omega^2}{\omega^2-\omega_0^2(q)}\sum_{q'}Q_{q'},\qquad \sum_qQ_q=\Big[\sum_q\frac\varepsilon N\,\frac{\omega^2}{\omega^2-\omega_0^2(q)}\Big]\sum_{q'}Q_{q'} .
$$

> **【单缺陷原子链的本征频率】**
> 
> $$F(\omega^2)=\frac{\varepsilon\omega^2}N\sum_q\frac1{\omega^2-\omega_0^2(q)}=1\qquad\text{（超越方程，绘图求解）}$$
>

![图 26](/posts/solid-state-physics-note-2/fig_26.png)

1.  轻杂质：每个本征频率向高频方向移动；有一个振动模移到 $\omega>\omega_m$ 禁带 $\to$ 以杂质原子为中心的局域模（$\omega>\omega_m$，从而有衰减波）。

2.  重杂质：每个本征频率向低频方向移动，无分裂出局域模。这是由于现在讨论单原子、声频支，下界在 $\omega=0$（原子即质心）。 对复式晶格，光频支频带下界非零，则重杂质可能在光频支频带禁带中产生局域模：有下界、有禁带，而重杂质 $\to$ 本征频下移。

![图 27](/posts/solid-state-physics-note-2/fig_27.png)

**3.6.3 局域模.** 之前用傅立叶变换（换成完整链的简正坐标）求解含缺陷一维原子链的振动频率：从 $\omega_0^2(q)\to\omega^2(q)$，$q$ 为分立的 $N$ 个值。 轻杂质 $\to$ 局域模：现从运动方程出发讨论此局域模。$u_l$ 的运动方程：

$$
\begin{cases} m'\ddot u_0-\beta(u_1+u_{-1}-2u_0)=0, & l=0,\\ m\ddot u_l-\beta(u_{l+1}+u_{l-1}-2u_l)=0, & l\neq0. \end{cases}
$$

$l=0$ 处有杂质 $\to$ 平移对称性破坏：不能用类波解 $e^{i(qna-\omega t)}$，但 $u_l$ 对时间依赖形式可为 $u_l=U_le^{-i\omega t}$。代入方程：

$$
\begin{cases} U_1+U_{-1}+\Big[\dfrac{4\omega^2}{\omega_m^2}(1-\varepsilon)-2\Big]U_0=0, & n=0,\\[8pt] U_{n+1}+U_{n-1}+\Big[\dfrac{4\omega^2}{\omega_m^2}-2\Big]U_n=0, & n\neq0. \end{cases}
$$

由对称性，可能存在对称解 $U_n=U_{-n}$ 与反对称解 $U_n=-U_{-n}$。 反对称解 $U_0=0$，$U_1+U_{-1}=0$，从而 $n=0$ 的方程无用；故来考虑对称解，并令 $U_n=A\lambda^{|n|}$。

代入二式：$A\Big[\lambda^{|n+1|}+\lambda^{|n-1|}+\lambda^{|n|}\Big(\dfrac{4\omega^2}{\omega_m^2}-2\Big)\Big]=0$，从而

$$
\lambda^2+\Big(\frac{4\omega^2}{\omega_m^2}-2\Big)\lambda+1=0,\qquad \begin{cases}\lambda_+\lambda_-=1,\\ \lambda_++\lambda_-=2-\dfrac{4\omega^2}{\omega_m^2}.\end{cases}
$$

**① $\omega<\omega_m$ 时**，不在禁带，$\Delta<0$：解为共轭复根 $\lambda=e^{\pm iqa}$——这正是格波中相邻原子相差的相位，这对应扩展模。从而

$$
U_l=Ae^{iqa|l|}+Be^{-iqa|l|},\qquad u_l=U_le^{-i\omega t}\ \ \text{代入方程得}\ \ \omega^2=\omega_m^2\sin^2\Big(\frac12qa\Big).
$$

这说明色散关系（$\omega<\omega_m$）未变化。而原先在 Born–Kármán 边条件下，均匀分布的 $q$ 对应离散频率 $\omega_{0i}$；在有缺陷时（轻杂质），各 $\omega_{0i}$ 提高。

![图 28](/posts/solid-state-physics-note-2/fig_28.png)

代入 $U_0$ 的方程 $U_1+U_{-1}+\big[\frac{4\omega^2}{\omega_m^2}(1-\varepsilon)-2\big]U_0=0$，则

$$
\begin{gathered} (Ae^{iqa}+Be^{-iqa})+(Ae^{iqa}+Be^{-iqa})+\Big[\frac{4\omega^2}{\omega_m^2}(1-\varepsilon)-2\Big](A+B)=0\\ \to\ \frac{Ae^{iqa}+Be^{-iqa}}{A+B}+\Big(\frac{2\omega^2}{\omega_m^2}(1-\varepsilon)-1\Big)=0 . \end{gathered}
$$

由于 $U_l$ 为实位移，则 $A^*=B$：$A=\frac C2e^{-i\delta}$，$B=\frac C2e^{i\delta}$ $\Rightarrow$ $U_l=C\cos(qa|l|-\delta)$。代入得

$$
\frac{\cos(qa-\delta)}{\cos\delta}=2\sin^2\frac{qa}2\,(\varepsilon-1)+1 .
$$

对于 $\omega<\omega_m$ 的振动模式，与完整链相比仅有微小变化，且均为扩展模，有小位移 $\delta$。则解出相移

> **【扩展模的相移】**
> 
> $$\tan\delta=\varepsilon\tan\Big(\frac12qa\Big)$$
>
> 相移 $\delta$ 依赖于 $\varepsilon$ & 波矢 $q$：$m'$ 与 $m$ 相差越大，波长越短，$\delta$ 相移越大。
>

**② $\omega>\omega_m$ 时**，$\lambda$ 方程有实根，$U_l=A\lambda^{|l|}$：

$$
2\lambda+\frac{4\omega^2}{\omega_m^2}(1-\varepsilon)-2=0\ \ (l=0),\qquad \lambda^2+\Big(\frac{4\omega^2}{\omega_m^2}-2\Big)\lambda+1=0\ \ (l\neq0).
$$

消去 $\omega$：$(\lambda-1)\big[\lambda(1+\varepsilon)+(1-\varepsilon)\big]=0$，得 $\lambda=1$（不对应晶格振动）、$\lambda=-\dfrac{1-\varepsilon}{1+\varepsilon}$。

轻杂质 $0<\varepsilon<1$：$\lambda<0$，$|\lambda|<1$，则

> **【局域模】**
> 
> $$\omega^2=\frac{\omega_m^2}{1-\varepsilon^2},\qquad u_l=A(-1)^{|l|}\Big(\frac{1-\varepsilon}{1+\varepsilon}\Big)^{|l|}e^{-i\omega t}\quad\text{（相邻原子振动方向相反）},$$
>
> 也可将解写为 $u_l=A(-1)^le^{-\alpha|l|}e^{-i\omega t}$，$\alpha=\ln\dfrac{1+\varepsilon}{1-\varepsilon}$。
>

**结论**：任何周期性结构的破坏均可能导致局域态的出现。

**Summary（含缺陷单原子链）.**

- 沿用完整链的简正坐标： $T=\frac12m\sum\dot Q_q\dot Q_{-q}+\frac12\frac{m'-m}N\big(\sum\dot Q_q\big)^2$，$V=\frac12m\sum_q\omega_0^2(q)Q_qQ_{-q}$。

- 运动方程：$P_{-q}=\dfrac{\partial L}{\partial\dot Q_{-q}}=m\dot Q_q+\dfrac{m'-m}N\sum_{q'}\dot Q_{q'}$，  
  $\dot P_{-q}=-\dfrac{\partial H}{\partial Q_{-q}}=-m\omega_0^2(q)Q_q$ $\to$ $m\ddot Q_q+\frac{m'-m}N\sum_{q'}\ddot Q_{q'}=-m\omega_0^2(q)Q_q$。

- 代入波动解（与时间关系 $e^{-i\omega t}$），则 $Q_q=\dfrac\varepsilon N\dfrac{\omega^2}{\omega^2-\omega_0^2(q)}\sum_{q'}Q_{q'}$，再求和便得 $F(\omega^2)=\dfrac{\varepsilon\omega^2}N\sum_q\dfrac1{\omega^2-\omega_0^2(q)}$。

- 同到局域模的运动方程：$u_1+u_{-1}+\big(\frac{4\omega^2}{\omega_m^2}(1-\varepsilon)-2\big)u_0=0$；  
  $u_{l+1}+u_{l-1}+\big(\frac{4\omega^2}{\omega_m^2}-2\big)u_l=0$（$l\neq0$）。 对称解（反对称解略去）：令 $u_l=U_le^{-i\omega t}$，$U_l=A\lambda^{|l|}$。

  1.  $\omega<\omega_m$：$\lambda=e^{\pm iqa}$，$U_l=Ae^{iqa|l|}+Be^{-iqa|l|}$，$A=\frac C2e^{-i\delta}$，$B=\frac C2e^{i\delta}$，$\tan\delta=\varepsilon\tan(\frac12qa)$；

  2.  $\omega>\omega_m$：$\lambda=-\frac{1-\varepsilon}{1+\varepsilon}$（$\lambda=1$ 舍去）。

### 3.7　晶格比热容

<strong>3.7.1 </strong>声子态密度<strong>（phonon density of states）.</strong> 一个简正模对应一个声子。

$$
U^V(T,V)=\sum_{\vec{q},s}\Big[n_{\vec{q}s}(T)+\frac12\Big]\hbar\omega_s(\vec{q}),\qquad n_{\vec{q}s}(T)=\big[e^{\hbar\omega_s(\vec{q})/k_BT}-1\big]^{-1}\ \text{为平均声子数}.
$$

$\to$ 比热容

$$
C_V(T)=\left.\frac{\partial U^V(T,V)}{\partial T}\right|_V=\sum_{\vec{q},s}C[\omega_s(\vec{q})],\qquad C[\omega_s(\vec{q})]=k_B\frac{\big(\frac{\hbar\omega_s(\vec{q})}{k_BT}\big)^2e^{\hbar\omega_s(\vec{q})/k_BT}}{\big(e^{\hbar\omega_s(\vec{q})/k_BT}-1\big)^2},
$$

$C[\omega_s(\vec{q})]$ 表示 $\omega_s(\vec{q})$ 对热容的贡献。 由于 $\vec{q}$ 在 $\vec{q}$ 空间中准连续分布，从而对独立的 $\vec{q}$（$\vec{q}\in$ 1BZ）可用积分代替：

$$
C_V(T)=\underbrace{\frac V{(2\pi)^3}}_{\text{}\vec{q}\text{ 空间波矢密度}}\sum_s\int_{\Omega^*}d\vec{q}\ C[\omega_s(\vec{q})],
$$

$d^3q$ 占据原先准连续分布中的 $\dfrac{d^3q}{(2\pi)^3/V}$ 个（可取）波矢。 而由于 $C[\omega_s(\vec{q})]$ 仅与 $\omega$ 有关，也可视为对 $\omega$ 的积分，但分布不再准连续，权重因子 $\rho(\omega)$ 引入：

$$
C_V(T)=\int_0^\infty\rho(\omega)\,C(\omega)\,d\omega,\qquad C(\omega)=k_B\frac{\big(\frac{\hbar\omega}{k_BT}\big)^2e^{\hbar\omega/k_BT}}{\big(e^{\hbar\omega/k_BT}-1\big)^2}\ \ \text{（用 Boltzmann 分布已推出）}.
$$

总模式数应与独立 $\vec{q}$ 一样多：$\int_0^\infty\rho(\omega)d\omega=3nN$。由于 $\int_0^\infty\rho(\omega)d\omega=\frac V{(2\pi)^3}\sum_s\int_{\Omega^*}d\vec{q}$， 同时作用 $\delta(\omega-\omega_s(\vec{q}))$，用 $\delta$ 函数 $\to$

$$
\rho(\omega)=\frac V{(2\pi)^3}\sum_s\int_{\Omega^*}d\vec{q}\ \delta[\omega-\omega_s(\vec{q})]\qquad\text{（物理意义：从 $\{\omega_s(\vec{q})\}_{\vec{q},s}$ 中选出 $\omega$）},
$$

$\Omega^*=(2\pi)^3/\Omega$，$V=N\Omega$。

更具体的图像：

![图 29](/posts/solid-state-physics-note-2/fig_29.png)

$\omega\sim\omega+d\omega$ 内的模式数：小体元 $d^3q=dS_\omega\,dq_\perp$，$d\omega=|\nabla_{\vec{q}}\omega_s(\vec{q})|\,dq_\perp$，则 $dq_\perp=\dfrac{d\omega}{|\nabla_{\vec{q}}\omega_s(\vec{q})|}$。

$$
\sum_{\omega\ \text{表面}}d^3q\cdot\underbrace{\frac V{(2\pi)^3}}_{\text{均匀分布}}=\frac V{(2\pi)^3}\sum_s\iint dS_\omega\,dq_\perp=\frac V{(2\pi)^3}\sum_s\iint\frac{dS_\omega}{|\nabla_{\vec{q}}\omega_s(\vec{q})|}\,d\omega .
$$

从而

$$
\begin{aligned} \rho(\omega)&=\frac V{(2\pi)^3}\sum_s\iiint dS_\omega\,dq_\perp\,\delta(\omega-\omega(\vec{q})) =\frac V{(2\pi)^3}\sum_s\iiint\frac{dS_\omega}{|\nabla_{\vec{q}}\omega_s(\vec{q})|}\,\delta(\omega-\omega(\vec{q}))\,d\omega\\ &=\frac V{(2\pi)^3}\sum_s\iint\frac{dS_\omega}{|\nabla_{\vec{q}}\omega_s(\vec{q})|}. \end{aligned}
$$

这得到另一 $\rho(\omega)$ 的表达式：

> **【声子态密度】**
> 
> $$\rho(\omega)=\frac V{(2\pi)^3}\sum_s\int_{\Omega^*}d\vec{q}\ \delta[\omega-\omega_s(\vec{q})] \ \xrightarrow{\text{换积分方式}}\ \rho(\omega)=\frac V{(2\pi)^3}\sum_s\iint_{S_\omega}\frac{dS_\omega}{|\nabla_{\vec{q}}\omega_s(\vec{q})|}$$
>
> 其中 $\sum_s\iint_{S_\omega}\frac{dS_\omega}{|\nabla_{\vec{q}}\omega_s|}$ 在不同维数下为：
> 
> $$\begin{cases} \text{3D：}\ \displaystyle\sum_s\iint\frac{dS_\omega}{|\nabla_{\vec{q}}\omega_s(\vec{q})|} & \text{（等频面）},\\[10pt] \text{2D：}\ \displaystyle\sum_s\oint\frac{dl_m}{|\nabla_{\vec{q}}\omega_s(\vec{q})|} & \text{（等频线）},\\[10pt] \text{1D：}\ \displaystyle\sum_s\frac{2}{|d\omega_s(q)/dq|} & \text{（两点）}. \end{cases}$$
>

声子态密度反映热激发主要特性 $\to$ 决定晶格中晶格振动相关的物理过程。

声子群速 $\vec{v}(\vec{q})=\nabla_{\vec{q}}\omega(\vec{q})=0$ 的临界点，将给出 $\rho(\omega)$ 的奇点：**van Hove 奇点**（van Hove singularity）。

![图 30](/posts/solid-state-physics-note-2/fig_30.png)

在 $\vec{q}$ 空间的临界点 $\vec{q}_c$ 有重要意义。在 $\vec{q}_c$ 附近展开（局部主轴坐标系）：

$$
\omega_s(\vec{q})=\omega_c+\alpha_1\xi_1^2+\alpha_2\xi_2^2+\alpha_3\xi_3^2 .
$$

4 类临界点：

①；$\alpha_1,\alpha_2,\alpha_3<0$；$\vec{q}_c$ 局部极大点。

②；$\alpha_1,\alpha_2,\alpha_3>0$；$\vec{q}_c$ 局部极小点。

③；$\alpha_1,\alpha_2,\alpha_3$ 一正二负；$\vec{q}_c$ 第一类鞍点。

④；$\alpha_1,\alpha_2,\alpha_3$ 一负二正；$\vec{q}_c$ 第二类鞍点。

![图 31](/posts/solid-state-physics-note-2/fig_31.png)

**Summary.** 晶格比热容 $\xrightarrow{\text{归结为}}$ 声子态密度 $\rho(\omega)$：这要求严格解晶格动力学方程， 解出 $\omega_s(\vec{q})$ 色散关系 $\to$ $|\nabla_{\vec{q}}\omega_s(\vec{q})|$ $\to$ $\rho(\omega)=\frac V{(2\pi)^3}\sum_s\iint\frac{dS_\omega}{|\nabla_{\vec{q}}\omega_s(\vec{q})|}$；不同模型给出不同简化。

**3.7.2 Einstein model.** $\omega_s(\vec{q})=\omega_E$ 单一频率，则 $\rho_E(\omega)=3nN\,\delta(\omega-\omega_E)$，从而

$$
C_V^E(T)=\int_0^\infty C(\omega)\,3nN\,\delta(\omega-\omega_E)\,d\omega=3nNk_B\frac{(\hbar\omega_E/k_BT)^2e^{\hbar\omega_E/k_BT}}{\big(e^{\hbar\omega_E/k_BT}-1\big)^2}.
$$

与 Expr. 对比：特征温度——Einstein 温度 $T_E=\hbar\omega_E/k_B$，拟合取最接近值。 但 $T\to0$ 时 $C_V^E$ 指数趋于 0，而 $C_V^{\text{Expr.}}\propto T^3$。

**3.7.3 Debye model.** 将晶体作为连续介质处理，考虑晶体中的长波长声学波：$\omega_s(\vec{q})=c_sq$，$c_s=c_l,c_t$ 对应纵、横波波速。 连续介质无穷自由度 $\to$ 需有 $\omega$（$q$）上限：将 1BZ 视为球，

$$
\frac{4\pi}3q_D^3=\Omega^*,\qquad q_D=\Big(\frac{6\pi^2N}V\Big)^{1/3}\qquad\text{（也可将正点阵中元胞视为球 }\tfrac{4\pi}3r_s^3=\Omega\text{）}.
$$

平均声速 $\dfrac3{\bar c^3}=\dfrac1{c_l^3}+\dfrac2{c_t^3}$（1 纵波、2 横波），则 $\omega_D=\bar cq_D=\Big(\dfrac{6\pi^2N}V\Big)^{1/3}\bar c$。则声子态密度

$$
\rho(\omega)=\frac V{(2\pi)^3}\sum_s\iint\frac{dS_\omega}{|\nabla_{\vec{q}}\omega_s(\vec{q})|}= \begin{cases}\dfrac{9N\omega^2}{\omega_D^3}, & 0\le\omega\le\omega_D,\\[6pt] 0, & \omega>\omega_D.\end{cases}
$$

![图 32](/posts/solid-state-physics-note-2/fig_32.png)

对应比热

$$
C_V^D=\int_0^\infty\rho_D(\omega)C(\omega)\,d\omega=\int_0^{\omega_D}\frac{9N\omega^2}{\omega_D^3}\cdot k_B\frac{\big(\frac{\hbar\omega}{k_BT}\big)^2e^{\hbar\omega/k_BT}}{\big(e^{\hbar\omega/k_BT}-1\big)^2}\,d\omega .
$$

令 $\xi=\dfrac{\hbar\omega}{k_BT}$，**Debye 温度**（Debye temperature） $\theta_D\equiv\dfrac{\hbar\omega_D}{k_B}$：

> **【Debye 比热】**
> 
> $$C_V^D=9Nk_B\Big(\frac T{\theta_D}\Big)^3\int_0^{\theta_D/T}\frac{\xi^4e^\xi}{(e^\xi-1)^2}\,d\xi=3Nk_B\,f\Big(\frac{\theta_D}T\Big)$$
>

$\theta_D$ 为待定常量：① 从固体弹性模量出发求波速 $c_s$：$\frac3{\bar c^3}=\frac2{c_t^3}+\frac1{c_l^3}$，$\theta_D=\frac\hbar{k_B}\bar c\big(\frac{6\pi^2N}V\big)^{1/3}$；② 与全温区对比。

- 高温区 $T\gg\theta_D$：$C_V^D\approx3Nk_B$。

- 低温区 $T\ll\theta_D$：$f\big(\frac{\theta_D}T\big)\approx3\big(\frac T{\theta_D}\big)^3\displaystyle\int_0^\infty\frac{\xi^4e^\xi}{(e^\xi-1)^2}d\xi=\frac{4\pi^4}5\Big(\frac T{\theta_D}\Big)^3$， $C_V^D\approx\dfrac{12}5\pi^4Nk_B\Big(\dfrac T{\theta_D}\Big)^3$。

如此理解：$U^V(T)\approx$ 被激发模式数 $\times$ 每个模式激发声子数 $\times$ 声子能量。

1.  $T\gg\theta_D$：所有模式均激发，而每一模式声子数正比于 $T$： $\bar n=\dfrac1{e^{\hbar\omega/k_BT}-1}\xrightarrow[e^{\hbar\omega/k_BT}\sim1+\frac{\hbar\omega}{k_BT}]{T\to\infty}\dfrac{k_BT}{\hbar\omega}\propto T$，从而 $C_V$ 与 $T$ 无关。

2.  $T\ll\theta_D$：仅有 $\hbar\omega< k_BT$ 被激发，即 $\dfrac{4\pi q^3}3\le\dfrac{4\pi}3\Big(\dfrac1c\dfrac{k_BT}\hbar\Big)^3$ 内（$\omega(q)=c_sq$），从而激发数 $\propto T^3$。

但 Debye model 用了长波近似，也不精确；以及 1BZ 球近似 $q\le q_D$。

更严格来看，以 1 维原子链为例：

$$
\omega(q)=\omega_m\Big|\sin\frac{qa}2\Big|,\qquad \rho(\omega)=\frac{Na}{2\pi}\,\frac2{|\nabla_q\omega(q)|}=\frac{2N}{\pi\omega_m}\,\frac1{\sqrt{1-(\omega/\omega_m)^2}} .
$$

![图 33](/posts/solid-state-physics-note-2/fig_33.png)

可见 Debye model 低频区符合，高频区偏离；但由于高频区所有模式均激发，此差别被掩盖。

### 3.8　晶格状态方程 & 热膨胀

有了声子态密度，即可给出所有宏观热力学量。

**3.8.1 自由能 & 格林艾森方程.**

① **内能函数**

$$
U(T,V)=\underbrace{U^0(V)}_{\text{基态能}}+\underbrace{U^V(T,V)}_{\text{热振动能量}} .
$$

- 基态能：仅是体积的函数；将晶格视为原子静止于格点上，**如结合能**。零点能与温度无关，已归入与振动无关的内能中。

- 热振动能量（前几节在讨论）：

$$
U^V(T,V)=\sum_{\vec{q},s}n_{\vec{q}s}(T)\hbar\omega_s(\vec{q})\xrightarrow{\text{用声子态密度}}U^V(T,V)=\int_0^\infty\frac{\hbar\omega}{e^{\hbar\omega/k_BT}-1}\rho(\omega)\,d\omega .
$$

**Summary**：内能 $U\xrightarrow{\text{归结为}}$ 声子态密度 $\rho(\omega)$ 计算。

② **自由能**　系统的自由能

$$
F(T,V)=U-TS=F^0(V)+F^V(T,V),\qquad F^0(V)=U^0(V),\quad F^V(T,V)=U^V(T,V)-TS .
$$

统计力学 $\to$ $F^V(T,V)=-k_BT\ln Z^V$，与振动有关的自由能。配分函数

$$
Z^V_{\vec{q}s}=\sum_{n_{\vec{q}s}=0}^\infty e^{-n_{\vec{q}s}\hbar\omega_s(\vec{q})/k_BT}=\frac1{1-e^{-\hbar\omega_s(\vec{q})/k_BT}},\qquad Z^V=\prod_{(\vec{q},s)}Z^V_{\vec{q}s}=\prod_{\vec{q},s}\frac1{1-e^{-\hbar\omega_s(\vec{q})/k_BT}} .
$$

从而

$$
\begin{aligned} F^V(T,V)=-k_BT\ln Z^V&=k_BT\sum_{\vec{q},s}\ln\big[1-e^{-\hbar\omega_s(\vec{q})/k_BT}\big]\\ &=k_BT\int_0^\infty\rho(\omega)\,d\omega\ \ln\big(1-e^{-\hbar\omega/k_BT}\big)\qquad\text{（准连续化为积分）}. \end{aligned}
$$

还可以求熵 $S=-\big(\frac{\partial F}{\partial T}\big)_V$。**Summary**：自由能、熵 $\xrightarrow{\text{归结为}}$ 声子态密度 $\rho(\omega)$ 求解。

③ **格林艾森方程**　自由能中 $F^0(V)=U^0(V)$ 为 $V$ 的表达式，$\omega_s(\vec{q})$ 也与 $V$ 有关：

$$
\begin{aligned} p=-\Big(\frac{\partial F}{\partial V}\Big)_T &=-\frac{dU^0}{dV}-\sum_{\vec{q},s}\frac{\hbar e^{-\hbar\omega_s(\vec{q})/k_BT}}{1-e^{-\hbar\omega_s(\vec{q})/k_BT}}\,\frac{d\omega_s(\vec{q})}{dV}\\ &=-\frac{dU^0}{dV}-\sum_{\vec{q},s}\frac{\hbar\omega_s(\vec{q})}{e^{\hbar\omega_s(\vec{q})/k_BT}-1}\,\frac1V\,\frac{d\ln\omega_s(\vec{q})}{d\ln V}. \end{aligned}
$$

但 $\omega_s(\vec{q})$ 与 $V$ 的关系？格林艾森（E. Grüneisen）假定

$$
\gamma=-\frac{d\ln\omega_s(\vec{q})}{d\ln V}\ \ \text{为常数}\qquad\text{（Grüneisen 常数）}.
$$

简要分析：晶体体积 $V$ 变大，原子间相互作用变弱，$\omega_s(\vec{q})$ 随 $V$ 增加而减小，$\gamma>0$。从而

> **【格林艾森方程】**
> 
> $$p=\underbrace{-\frac{dU^0(V)}{dV}}_{\text{内压强}}+\underbrace{\gamma\frac{U^V(T,V)}V}_{\text{热压强}}=p_{\text{内}}+p_{\text{热}}$$
>
> 内压强：与 $T$ 无关，起因为晶体原子间相互作用，取决于内聚能与体积的关系； 热压强：起因为晶格振动，与 $T,V$ 有关。
>

**类似范氏气体的两部分，不过这是固体晶体。**

来估计固体热压强的数量级：经典能均分 $U^V(T)=3Nk_BT\sim3RT$，$p_{\text{热}}\approx\gamma\dfrac{3RT}{V_s}$； 理想气体 $p=p_{\text{热}}=\dfrac{RT}{V_g}$。从而 $\dfrac{p_{\text{晶体}}}{p_{\text{气体}}}\approx3\gamma\dfrac{V_g}{V_s}$；一般 $\gamma\simeq1\sim3$，$V_g/V_s\approx10^3$， 从而 $p_{\text{晶体-热}}\approx10^3\,$atm。这说明讨论固体热学性质时。

有限温度下，$p_{\text{热}}$ 与 $p_{\text{内}}$ 是对立从而维持平衡的，从而两者有相同数量级。 外压强 $p$ 可略，从而固体热力学中忽略 $H=U+pV$ 与 $U$、$G=U-TS+pV$ 与 $F=U-TS$ 的区别。

**3.8.2 热膨胀及其格林艾森关系.** 热膨胀 $\to$ 给定外压强 $p$，$V\sim T$ 的变化。

① **热膨胀（定性）**　由于 $p\ll p_{\text{内}},p_{\text{热}}$，从而

$$
p=-\frac{dU^0}{dV}+\gamma\frac{U^V(T,V)}V\approx0\quad\to\quad\frac{dU^0}{dV}=\gamma\frac{U^V}V .
$$

$U^0$ 与 $V$ 关系大致为：

![图 34](/posts/solid-state-physics-note-2/fig_34.png)

- $T=0$ 时热振动 $U^V(T,V)=0$，从而 $\frac{dU^0}{dV}=0$，对应图中 $V_0$ 平衡位置。

- $T\neq0$ 时，若 $\gamma=0$，则 $\frac{dU^0}{dV}=0$：这样 $\frac{dU^0}{dV}=0$ 与 $T$ 无关，从而无热膨胀； 若 $\gamma>0$，则 $\frac{dU^0}{dV}>0$，则 $V=V_0+\Delta V$，体积膨胀。

② **热膨胀的格林艾森关系**　格林艾森关系：

$$
p=-\frac{dU^0}{dV}+\gamma\frac{U^V(T,V)}V\quad\to\quad\Big(p+\frac{dU^0}{dV}\Big)V=\gamma U^V(T,V)\qquad\text{（这类似范氏气体）}.
$$

体积不变，偏微分：$\big(\frac{\partial p}{\partial T}\big)_VV=\gamma\big(\frac{\partial U^V}{\partial T}\big)_V=\gamma C_V$。由 $\big(\frac{\partial p}{\partial T}\big)_V\big(\frac{\partial T}{\partial V}\big)_p\big(\frac{\partial V}{\partial p}\big)_T=-1$，有

$$
\frac1V\gamma C_V=-\Big(\frac{\partial p}{\partial V}\Big)_T\Big(\frac{\partial V}{\partial T}\Big)_p=-V\Big(\frac{\partial p}{\partial V}\Big)_T\,\frac1V\Big(\frac{\partial V}{\partial T}\Big)_p=B\alpha ,
$$

$B=-V\big(\frac{\partial p}{\partial V}\big)_T$ 为晶体体弹模量，$\alpha=\frac1V\big(\frac{\partial V}{\partial T}\big)_p$ 为热膨胀系数。

> **【热膨胀的格林艾森关系】**
> 
> $$\frac1V\gamma C_V=B\alpha$$
>
> 这给出了 $\gamma$ 与 $B$、$\alpha$、$C_V$ 之间的联系：$B,\alpha,C_V$ 为可测物理量，可用于求 $\gamma$。
>

**3.8.3 热膨胀与非谐效应.** 前面我们用格林艾森方程定性讨论，并给出 $\frac{\gamma C_V}V=B\alpha$。

$$
\gamma=-\frac{d\ln\omega_s(\vec{q})}{d\ln V}\qquad\text{它表征了晶格振动频率 $\omega$ 与体积 $V$ 的依赖关系}.
$$

$\bigstar$ 用 1D 单原子链来作为示例：

$$
\omega^2(q)=\frac{4\beta}m\sin^2\Big(\frac12qa\Big),\qquad\text{1D 体积为链长 } L=Na .
$$

周期边条件下 $q=\dfrac{2\pi h}{Na}$（均匀 $N$ 等分）$\to$ $aq=\dfrac{2\pi h}N$ 与 $a$ 无关。从而

$$
\gamma=-\frac{d\ln\omega(q)}{d\ln L}=-\frac12\,\frac{d\ln\beta}{d\ln(Na)}=-\frac a{2\beta}\,\frac{d\beta}{da}.
$$

力常数 $\beta$ $\to$ 为相互作用势的 2 阶导（引入：平衡点的 2 阶近似）：

$$
\beta=\Big(\frac{d^2V(r)}{dr^2}\Big)_a=\ddot V(a),\qquad \frac{d\beta}{da}=\frac{d\ddot V(a)}{da}=\dddot V(a),\qquad\text{从而}\ \ \gamma=-\frac a2\,\frac{\dddot V(a)}{\ddot V(a)} .
$$

![图 35](/posts/solid-state-physics-note-2/fig_35.png)

从而 $\dddot V(a)<0$，$\ddot V(a)>0$，$\gamma>0$，会发生热膨胀。若相互作用 $\dddot V(a)=0$，则严格简谐，$\gamma=0$，无热膨胀。

> $\bigstar$ 结论：**热膨胀的原因是非谐作用。**

进一步理解：热膨胀是由原子间非谐作用引起的。 来考虑经典振子非谐作用项 $\to$ 对 $T$ 温度时间距影响：

$$
V(a+\delta)\approx V(a)+f\delta^2-g\delta^3,\qquad f,g>0,\qquad f\equiv\frac1{2!}\Big(\frac{\partial^2V}{\partial r^2}\Big)_a,\quad g\equiv-\frac1{3!}\Big(\frac{\partial^3V}{\partial r^3}\Big)_a .
$$

Boltzmann 分布：处于 $(\delta,\delta+d\delta)$ 的概率 $\propto e^{-V(a+\delta)/k_BT}$。从而用此分布来求平均偏离 $\bar\delta$：

$$
\bar\delta=\frac{\int_{-\infty}^{+\infty}\delta\,e^{-V(a+\delta)/k_BT}\,d\delta}{\int_{-\infty}^{+\infty}e^{-V(a+\delta)/k_BT}\,d\delta}.
$$

- 若 $g=0$，则 $V=f\delta^2$ 偶函数 $\to$ $\bar\delta=0$，从而无热膨胀！

- 若 $g>0$，有非谐项：

$$
\bar\delta=\frac{\int_{-\infty}^{+\infty}\delta\,e^{-(f\delta^2-g\delta^3)/k_BT}\,d\delta}{\int_{-\infty}^{+\infty}e^{-(f\delta^2-g\delta^3)/k_BT}\,d\delta}.
$$

设 $g$ 作用小：

$$
\begin{aligned} \text{分子}&\approx\int_{-\infty}^{+\infty}\delta\,e^{-f\delta^2/k_BT}\Big(1+\frac{g\delta^3}{k_BT}\Big)d\delta =\int_{-\infty}^{+\infty}\frac{g\delta^4}{k_BT}e^{-f\delta^2/k_BT}\,d\delta=\frac34\pi^{1/2}\Big(\frac g{k_BT}\Big)\Big(\frac{k_BT}f\Big)^{5/2},\\ \text{分母}&\approx\int_{-\infty}^{+\infty}e^{-f\delta^2/k_BT}\,d\delta=\Big(\frac{\pi k_BT}f\Big)^{1/2} \ \ \to\ \ \bar\delta=\frac34\,\frac g{f^2}\,k_BT>0 . \end{aligned}
$$

则 $\bar\delta>0$ 且随 $T$ 增大而增大：

> **【经典非谐振子的线膨胀系数】**
> 
> $$\alpha=\frac1a\,\frac{d\bar\delta}{dT}=\frac34\,\frac{gk_B}{f^2a}$$
>
> 若进一步取 $V$ 的更高阶非谐项，$\alpha$ 将与 $T$ 有关。
>

### 晶格的导热性

若有长杆，温度梯度为 $\frac{dT}{dx}$，而热流为 $j_u=-K\frac{dT}{dx}$，从而可以定义热导系数 $K$。 这说明热的传播方式为扩散（因为有梯度项）；若可以直线传播，则 $j_u$ 仅与两端温差有关。

气体动理论：$K=\frac13Cvl$，$C$ 为单位体积比热容，$v$ 为粒子平均速度，$l$ 为粒子平均自由程。 $\to$ Debye 引入描述介电固体的热导率 $K=\frac13Cvl$：$C$ 为声子比热容，$v$ 为声子速度，$l$ 为声子平均自由程。

来介绍导出的初级动理论：分子浓度为 $n$，$x$ 方向粒子通量 $\frac12n\langle|v_x|\rangle$；平衡时，反方向也存在同样通量。

![图 36](/posts/solid-state-physics-note-2/fig_36.png)

看成以对称分布，仅考虑 $v_x>0$ 部分 $\Leftrightarrow|v_x|$。 若 $c$ 为一个粒子比热容，则粒子在由局域温度为 $T+\Delta T$ 的区域运动到 $T$ 处时释放能量 $c\Delta T$； 而 $\Delta T=\frac{dT}{dx}l_x=\frac{dT}{dx}v_x\tau$，$\tau$ 为碰撞平均间隔。综述可知，$x$ 方向粒子通量给出总能量通量

$$
j_u=-n\langle v_x^2\rangle c\tau\frac{dT}{dx}.
$$

若 $v$ 为常量，如声子情形，则 $\langle v_x^2\rangle=\frac13v^2$：

> **【热导率（初级动理论）】**
> 
> $$j_u=-\frac13Cvl\frac{dT}{dx},\qquad l\equiv v\tau,\quad C\equiv nc,\quad K=\frac13Cvl$$
>

**声子气的热阻率.** 声子平均自由程 $l$ 由几何散射与声子间散射决定。 若声子均为谐作用，则不存在不同声子之间的碰撞机制；若有非谐作用，则不同声子间，这将限制、影响平均自由程。

**晶格热导率.** 相互作用势中的非简谐项 $\to$ 视为微扰 $\to$ 导致跃迁（声子态之间的跃迁）。

**例 6** 3 声子作用　 $n_{\vec{q}_1s_1}\to n_{\vec{q}_1s_1}-1$，$n_{\vec{q}_2s_2}\to n_{\vec{q}_2s_2}+1$，$n_{\vec{q}_3s_3}\to n_{\vec{q}_3s_3}+1$；或两声子合成一个。

![图 37](/posts/solid-state-physics-note-2/fig_37.png)

**例 7** 4 声子作用　

![图 38](/posts/solid-state-physics-note-2/fig_38.png)

“声子碰撞”（“散射”），但并不是物理碰撞 or 散射——声子只是一种晶格集体振动模式；或称为**声子–声子相互作用**（phonon–phonon interaction）。

$$
\text{能量守恒：}\quad \sum_{\vec{q},s}\hbar\omega_s(\vec{q})\,n^i_{\vec{q}s}=\sum_{\vec{q},s}\hbar\omega_s(\vec{q})\,n^f_{\vec{q}s}\qquad\text{（}n_{\vec{q}s}\text{ 为声子占据数）}.
$$

由于晶体的平移对称性，应遵从晶体动量守恒律：

$$
\sum_{\vec{q},s}\vec{q}\,n^i_{\vec{q}s}=\sum_{\vec{q},s}\vec{q}\,n^f_{\vec{q}s}+\vec{G}_n\qquad\text{{（动量守恒如何来？）}}
$$

**\# 晶格的非弹性散射.**

- 弹性散射：粒子与静止晶格作用。

- 涉及粒子–声子作用（以单声子作用为例）：应有能量守恒 $\varepsilon'=\varepsilon\pm\hbar\omega_{\vec{q}s}$（$\varepsilon'$ 出射，$\varepsilon$ 入射）； 还应有晶体动量守恒 $\vec{p}'=\vec{p}\pm\hbar\vec{q}+\hbar\vec{G}_n$，下面来讨论此式导出。

**X 射线弹性散射，散射幅.** ① 由于 X 射线与电子相互作用，故（$\vec{r},\vec{r}+d\vec{r}$ 处的）散射幅一方面正比于电子浓度 $n(\vec{r})d\vec{r}$； ② 另一方面还应考虑相位因子，将各 $\vec{r}$ 处散射叠加。相位差：$\vec{r}\cdot\vec{k}-\vec{r}\cdot\vec{k}'=\vec{r}\cdot(\vec{k}-\vec{k}')$。

![图 39](/posts/solid-state-physics-note-2/fig_39.png)

$$
A_{\text{tot}}=Ae^{-i\omega t}\int n(\vec{r})e^{-i(\vec{k}'-\vec{k})\cdot\vec{r}}\,d\vec{r} .
$$

则（$\omega$ 为入射波的频率）

$$
A_{\text{tot}}=Ae^{-i\omega t}\int\rho(\vec{r})e^{-i(\vec{k}'-\vec{k})\cdot\vec{r}}\,d\vec{r} .
$$

为简便起见，仅考虑简单格子，并假定原子为点状散射中心：$\rho(\vec{r})\propto\sum_n\delta(\vec{r}-\vec{R}_n(t))$（$\vec{R}_n(t)$ 为原子位置）。 可将 $\vec{R}_n(t)$ 写为 $\vec{R}_n(t)=\vec{R}_n+\vec{u}_n(t)$（$\vec{R}_n$ 为静止晶格位置，$\vec{u}_n(t)$ 为振动位移）。从而

$$
\begin{aligned} A_{\text{tot}}&\propto Ae^{-i\omega t}\int\sum_n\delta(\vec{r}-\vec{R}_n(t))e^{-i(\vec{k}'-\vec{k})\cdot\vec{r}}\,d\vec{r} =Ae^{-i\omega t}\sum_ne^{-i(\vec{k}'-\vec{k})\cdot\vec{R}_n(t)}\\ &=Ae^{-i\omega t}\sum_ne^{-i(\vec{k}'-\vec{k})\cdot(\vec{R}_n+\vec{u}_n(t))} =Ae^{-i\omega t}\sum_ne^{-i(\vec{k}'-\vec{k})\cdot\vec{R}_n}e^{-i(\vec{k}'-\vec{k})\cdot\vec{u}_n(t)}\\ &=\underbrace{Ae^{-i\omega t}\sum_ne^{-i(\vec{k}'-\vec{k})\cdot\vec{R}_n}}_{\text{（弹性散射）静止晶格散射}}\Big(1\underbrace{-i(\vec{k}'-\vec{k})\cdot\vec{u}_n(t)+\cdots}_{\text{振动部分（非弹性散射）}}\Big)\qquad\text{（由于 }\vec{u}_n(t)\text{ 为小量）}. \end{aligned}
$$

$\vec{u}_n(t)$ 为第 $n$ 个晶格的振动（由各格波组成）；波矢为 $\pm\vec{q}$ 的第 $s$ 支格波（一个部分）： $\vec{u}_n(t)=\vec{u}_{0s}e^{\pm i(\vec{q}\cdot\vec{R}_n-\omega_s(\vec{q})t)}$。 从而与非弹性散射相关的振幅为

$$
\begin{aligned} &Ae^{-i\omega t}\sum_ne^{-i(\vec{k}'-\vec{k})\cdot\vec{R}_n}\big(-i(\vec{k}'-\vec{k})\cdot\vec{u}_n(t)+\cdots\big)\\ \propto\ &\sum_ne^{-i(\vec{k}'-\vec{k})\cdot\vec{R}_n}(\vec{k}'-\vec{k})\cdot\vec{u}_{0s}e^{\pm i(\vec{q}\cdot\vec{R}_n-\omega_s(\vec{q})t)} \qquad\text{（仅考虑 $\vec{q},s$ 部分，即仅与 $\vec{q},s$ 相作用的散射）}\\ =\ &\sum_ne^{-i(\vec{k}'-\vec{k}\mp\vec{q})\cdot\vec{R}_n}\,(\vec{k}'-\vec{k})\cdot\vec{u}_{0s}\,e^{-i(\omega\pm\omega_s(\vec{q}))t}. \end{aligned}
$$

$(\vec{k}'-\vec{k})\cdot\vec{u}_{0s}e^{-i(\omega\pm\omega_s)t}$ 与 $n$ 无关，因为 $\vec{q},s$ 给出的 $\vec{u}_{0s}e^{\pm i\vec{q}\cdot\vec{R}_n}$ 已归到前者；这一部分波函数频率为 $\omega\pm\omega_s(\vec{q})$。 从而，散射波的频率 $\omega'$ 与入射波的差别为格波频率：$\hbar\omega'=\hbar\omega\pm\hbar\omega_s(\vec{q})$。

由于晶格的平移对称性，$\sum_ne^{-i(\vec{k}'-\vec{k}\mp\vec{q})\cdot\vec{R}_n}$ 部分仅当 $\vec{k}'-\vec{k}\mp\vec{q}=$ 倒格矢 $\vec{G}_n$ 时，此部分才不为零（晶格对称性）。从而

> **【晶格动量守恒】**
> 
> $$\hbar\vec{k}'=\hbar\vec{k}\pm\hbar\vec{q}+\hbar\vec{G}_n,\qquad \hbar\omega'=\hbar\omega\pm\hbar\omega_s(\vec{q})$$
>

推出了晶格动量守恒方程。

**例 8**　 中子非弹性散射 $\to$ 测量晶格的 $\omega_s(\vec{q})$：应使入射粒子能量、动量与声子相近 $\to$ 热中子合适。散射过程：

$$
\vec{p}'=\vec{p}\pm\hbar\vec{q}+\hbar\vec{G}_n\ \ \text{（晶格动量守恒）},\qquad \frac{p'^2}{2M_n}=\frac{p^2}{2M_n}\pm\hbar\omega_s(\vec{q}).
$$

由于 $\omega_s(\vec{q})=\omega_s(\vec{q}+\vec{G}_n)$，则变为

$$
\frac{p'^2}{2M_n}=\frac{p^2}{2M_n}\pm\hbar\omega_s\Big(\frac{\pm(\vec{p}'-\vec{p})}\hbar\Big),\qquad \begin{cases}\text{“}+\text{”：吸收 phonon},\\ \text{“}-\text{”：放出 phonon}.\end{cases}
$$

对特定方向的散射中子进行测量，得到分立的 $\vec{p}'$ 值，相应能量 $\varepsilon'=p'^2/2M_n$； 从而得频率为 $(\varepsilon'-\varepsilon)/\hbar$ 的简正模，相应波矢为 $\pm(\vec{p}'-\vec{p})/\hbar$，从而得 $\omega_s(\vec{q})$ 的声子谱。

上述测量需有效区分单声子、双声子过程，这是可以实现的：

1.  对单声子过程，由于吸收/释放单声子的非弹性散射处须满足 $\vec{k}'=\vec{k}\pm\vec{q}+\vec{G}_n$， 则 $\vec{p}'$ 分立、$\vec{p}'$ 取向分立，从而散射中子能量分布对应分立的尖峰。

2.  对于多声子过程，即使一个声子能量确定，另一声子的能量也有多种可能（只定了 $\vec{p}'$ 的取向），则它对应连续的谱线。

![图 40](/posts/solid-state-physics-note-2/fig_40.png)

X 射线 $\sim10^3\,$eV $\gg$ 需分辨能量 $\sim$ meV（声子能量量级）；实验一般用中子散射来测 $\omega_s(\vec{q})$。

**可见光非弹性散射.** 可见光 $k\sim10^5\,\text{cm}^{-1}$，布里渊区尺度 $\sim10^8\,\text{cm}^{-1}$。非弹性的晶体动量守恒：

$$
\vec{k}'=\vec{k}\pm\vec{q}+\vec{G}_n\qquad\text{（$\vec{k}',\vec{k}$ 为可见光，尺度 $\ll$ 1BZ；$\vec{G}_n$ 尺度为 $n$ 个 BZ 的尺度）}.
$$

则等式成立条件为 $\vec{G}_n=0$ 且 $\vec{q}$ 很小；则可见光的非弹散射仅能得到 $\omega(\vec{q}\to0)$ 的信息。 $\pm\vec{q}$ 为声学支 $\to$ **布里渊散射**（Brillouin scattering）；$\pm\vec{q}$ 为光学支 $\to$ **拉曼散射**（Raman scattering）。

除反射频率仍为 $\omega$ 的弹性散射，还包括 $\omega\pm\omega_s(\vec{q})$ 的信号： $\omega-\omega_s(\vec{q})$ 为 Stokes 线（放出一个声子），$\omega+\omega_s(\vec{q})$ 为 anti-Stokes 线（吸收一个声子，信号弱一些）。

![图 41](/posts/solid-state-physics-note-2/fig_41.png)

$n_s$ 服从 Boson 统计，$\langle n_s\rangle=\dfrac1{e^{\beta\hbar\omega_s}-1}$；放出、吸收一个声子的强度分别为

> **【Stokes / anti-Stokes 强度比】**
> 
> $$I_s\propto\langle n_s\rangle+1,\qquad I_a\propto\langle n_s\rangle,\qquad \frac{I_s}{I_a}=\frac{\langle n_s\rangle+1}{\langle n_s\rangle}=e^{\hbar\omega_s/k_BT}\xrightarrow{T\to0}\text{很大}$$
>

**回到晶格热导率.** 现在可以自然写出

$$
\text{晶格动量守恒：}\ \sum_{\vec{q},s}\vec{q}\,n^i_{\vec{q}s}=\sum_{\vec{q},s}\vec{q}\,n^f_{\vec{q}s}+\vec{G}_n,\qquad \text{能量守恒：}\ \sum_{\vec{q},s}\hbar\omega_s(\vec{q})n^i_{\vec{q}s}=\sum_{\vec{q},s}\hbar\omega_s(\vec{q})n^f_{\vec{q}s},
$$

这仅涉及声子间的作用，无外界能量引入。从而晶格热传导在形式上可视为温度梯度推动的声子气体的扩散：

$$
\kappa=\frac13C_Vcl=\frac13C_Vc^2\tau\qquad\text{（$l$ 为平均自由程，$\tau$ 为弛豫时间）},
$$

**此处直接用了理想气体的结论**，$C_V$ 为声子的热容 $C_V=k_B\frac{(\hbar\omega/k_BT)^2e^{\hbar\omega/k_BT}}{(e^{\hbar\omega/k_BT}-1)^2}$。 在 Debye 模型中 $c$ 与 $T$ 无关；不过更精确模型中 $K$ 与 $T$ 关系也不显著。

1.  $T\gg\theta_D$ 时，$n_{\vec{q}s}=\dfrac1{e^{\hbar\omega_{\vec{q}s}/k_BT}-1}\approx\dfrac{k_BT}{\hbar\omega_{\vec{q}s}}$，从而总声子数正比于 $T$：声子总数越多，碰撞频率越大。大致有 $\kappa\propto\dfrac1T$。

2.  $T\ll\theta_D$ 时，$\omega(\vec{q})\ll\omega_D$，$q\ll q_D$（$q_D$ 大致为 1BZ 的线度）。在晶体动量守恒式中 $\vec{G}_n=0$， 从而晶体动量前后严格相等：**正常过程**（N-process）。这是在极低温度下声子碰撞的主要过程。

![图 42](/posts/solid-state-physics-note-2/fig_42.png)

我们把 $\vec{G}_n\neq0$ 的过程称为 **U 过程**（Umklapp process）。 U 过程要求 $\vec{q}_1+\vec{q}_2$ 在 1BZ 之外，从而 $\vec{q}_3=\vec{q}_1+\vec{q}_2-\vec{G}_n$（碰后）与 $\vec{q}_1+\vec{q}_2$（碰前）几乎相反。 这在降低热导率方面十分重要。由于 U 过程中 $\vec{G}_n\neq0$，则 3 phonon or 4 phonon process 中，至少有一者 $|\vec{q}_i|\approx|\vec{q}_D|$，其能量接近 $\hbar\omega_D$。

低温条件 $T\ll\theta_D$ $\to$

$$
n_s(\vec{q})=\frac1{e^{\hbar\omega_{\vec{q}s}/k_BT}-1}\approx\frac1{e^{\theta_D/T}-1}\overset{T\ll\theta_D}{\approx}e^{-\theta_D/T},
$$

声子数随温度降低而指数减少，U 过程在 $T\ll\theta_D$ 时几乎不发生——U 过程被冻结 $\Rightarrow$ $n\downarrow$，$\tau\uparrow$。 伴随着 U 过程的冻结，$\tau\propto e^{T_0/T}$（$T_0\sim\theta_D$）：弛豫时间随 $T$ 减小指数增加。

\#Review：$\kappa=\frac13C_Vc^2\tau$。这将导致 $T\to0$（$T\ll\theta_D$）时，热导率随 $T$ 下降指数上升。

**例 9**　 Al$_2$O$_3$ 蓝宝石在 $T<100\,$K：（随 $T$ 下降）先上升（50–100 K），后下降（0–50 K）。

对于结构完整的理想晶体，$l=c\tau$ 自由程增加到样品尺寸；此时热导率由比热限制，在低温下正比于 $T^3$。

![图 43](/posts/solid-state-physics-note-2/fig_43.png)

右段的温度依赖由 U 过程冻结决定；左段由比热决定。

类似于金属中的 Bloch 电子：晶体结构缺陷 $\to$ 声子散射 $\to$ 额外热阻。 对于金属，不仅有 phonon–phonon scattering，还有 phonon–electron scattering（**仍待讨论！**）。

> 再此强调：本节仅考虑了 phonon–phonon scattering。存在 scattering 的原因： 非简谐项 $\to$ 微扰 $\to$ 相互跃迁，形式上看成声子“粒子”的碰撞。 **非简谐项是晶格热阻的本征来源**，这无法通过制作更大更好晶体来解决。

**Note.** 本节几乎完全将声子作为粒子看待，即：有一定位置，局域在一定区域。 而本质上声子 $\vec{q}$ 与所有粒子运动有关，且根本不可能通过叠加得到局域扰动。 那么，此处声子的粒子化理解，应看成有温度梯度时问题的波包解，群速 $\vec{v}=\nabla_{\vec{q}}\omega_s(\vec{q})$。 当 $\Delta\vec{q}\ll$ BZ 尺度时，其波包位置不确定度 $\ll$ 声子自由程 or 样品尺寸，这样用粒子语言便是很好的描述。
