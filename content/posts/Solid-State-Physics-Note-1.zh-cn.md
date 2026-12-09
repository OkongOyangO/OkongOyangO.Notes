---
title: "🤧固体物理note(1)｜晶体结构及其对称性"
date: 2021-05-13T13:36:00+08:00
draft: false
math: true
tags: ["Solid State Physics", "Condensed Matter", "Band Theory", "Handwritten Notes"]
categories: ["Physics Notes"]
---

逐渐好起来了，

<!--more-->

逐个消灭ddl的感觉很好，

但感觉目光太浅，看得不远。

**手写原稿 PDF：**[solidstate_01_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/solidstate_01/solidstate_01_handwritten.pdf)

**LaTeX 排版 PDF：**[solidstate_01_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/solidstate_01/solidstate_01_latex.pdf)

> 原文发表于知乎：<https://zhuanlan.zhihu.com/p/371963937>

---

## 1　晶体的结构及其对称性

## 1.1　晶格及其平移对称性

### 一、晶体结构及基元

**1. 晶体结构**

**晶格**（crystal lattice）：晶体中原子的规则排列。  
**晶体结构**（crystal structure）：晶体中原子的具体排列形式。

常见的晶体结构：

**① 简单立方（sc）结构配位数**（coordination number）：每个原子周围最邻近的原子数。 配位数：6。e.g. Po（钋）的 $\alpha$ 相。

**② 体心立方（bcc）晶体结构**立方体中心再放一个。配位数：8。  
e.g. 相当多金属：碱金属 Li、Na、K、Rb、Cs；难熔金属 W、Mo、Nb、Ta。

![图 1](/posts/solid-state-physics-note-1/fig_1.png)

**③ 密堆晶体结构**若将晶体结构视为原子球的规则堆积，sc、bcc 均非最密的堆积方式。 平面内最密的排布如下图，称为**密排面**（close-packed plane）。将密排面堆积可得三维结构：A 为第一层，第二层可在 B 或 C，……

![图 2](/posts/solid-state-physics-note-1/fig_2.png)

第一层在 A 位，第二层可选 B 或 C $\longrightarrow$ 可存在各种各样的周期性堆积排列。

若按照 ABCABC$\cdots$ 排列，则得**面心立方**（face-centered cubic, fcc）晶体结构。

![图 3](/posts/solid-state-physics-note-1/fig_3.png)

配位数 12。e.g. Cu、Ag、Au、Al、Ni。

![图 4](/posts/solid-state-physics-note-1/fig_4.png)

fcc 结构每个原子的周围环境，其形式与取向相同。 

若按照 ABABAB$\cdots$ 排列，则得**六角密堆**（hexagonal close-packed, hcp）晶体结构。

![图 5](/posts/solid-state-physics-note-1/fig_5.png)

![图 6](/posts/solid-state-physics-note-1/fig_6.png)

![图 7](/posts/solid-state-physics-note-1/fig_7.png)

配位数：12，但 A、B 位原子所处地位不同（不等价）：从 A 位原子看，上下两层 B 位原子构成三角形； 从 B 位原子看，上下两层 A 位原子构成三角形，取向相差 $180^\circ$。  
e.g. Be、Mg、Zn、Cd、Ti。

**④ 金刚石结构**除了面心和顶点，还在 4 条空间对角线上占据 4 个： 2 个处于空间对角线 $\tfrac14$ 处，2 个处于空间对角线 $\tfrac34$ 处。

![图 8](/posts/solid-state-physics-note-1/fig_8.png)

![图 9](/posts/solid-state-physics-note-1/fig_9.png)

处于立方体顶角及面心位置的原子（$\circ$）与体内的原子（$\bullet$）是两类不等价的原子（总数一致）： 每个 $\circ$ 配 4 个 $\bullet$，每个 $\bullet$ 配 4 个 $\circ$。配位数为 4，但两类四面体取向相差 $90^\circ$。

除金刚石外，重要的元素半导体晶体，如 Si、Ge 也有此种晶体结构。

------------------------------------------------------------------------

**化合物晶体**

**⑤ NaCl 晶体**每个离子有 6 个异类离子作为最近邻，配位数为 6。显然两种离子不等价。  
e.g. 所有碱金属卤化物晶体都有 NaCl 晶体结构。

**⑥ CsCl 晶体**与体心相似，但体心位置为一种离子，而顶角为另一种离子。配位数 8。  
e.g. CsCl、TlBr、TlI、NH$_4$Cl。

![图 10](/posts/solid-state-physics-note-1/fig_10.png)

**⑦ 立方硫化锌（ZnS）结构**在金刚石结构中，若面心立方位置放一种离子，空间对角线位置为另一种离子（即上面金刚石图中 $\circ$、$\bullet$ 换成两种离子）。 配位数为 4。e.g. ZnS、CuF、CuCl、AgI、ZnSe。

**⑧ 钙钛矿（ABO$_3$）结构**e.g. BaTiO$_3$、LiNbO$_3$、PbZrO$_3$。

![图 11](/posts/solid-state-physics-note-1/fig_11.png)

**2. 简单晶格与复式晶格**

**简单晶格**（simple lattice）（布拉维格子）：sc、bcc、fcc 结构的晶格。 从一个原子到另一任意原子的平移，晶格结构完全复原。

**复式晶格**（composite lattice）：hcp、金刚石、NaCl、CsCl、ZnS、ABO$_3$ 结构。 从一个原子（离子）到另一个的平移，晶格不能复原；可视为 2 个以上布拉维格子套构而成。

- e.g. 金刚石晶格：2 种不等价的原子，每种（$\circ$、$\bullet$）分别构成面心布拉维晶格，沿体对角线错开 $\tfrac14$ 长度。

- e.g. NaCl 晶格：2 组面心布拉维晶格，沿棱错开 $\tfrac12$ 长度。

- e.g. CsCl：2 组简单立方布拉维晶格，沿体对角线错开 $\tfrac12$。

- e.g. ABO$_3$：5 组简单立方布拉维晶格。

**3. 基元**

除化合物晶体（含多种原子）是复式晶格外，单质晶体（仅含一种原子）也可以构成复式晶格。

> **【基元】**
>
> **基元**（basis）：基本的全同的结构单元。
>
> - 简单晶格：基元仅含一个原子；
>
> - 复式晶格：基元可含 2 个以上原子。e.g. 金刚石，基元为 2 个 C 原子；ABO$_3$ 结构，基元为 5 个离子。
>
> 同时，基元的选取有多种选择。

### 二、结点和点阵

忽略基元中原子分布的细节，仅用一几何点来描述 $\longrightarrow$ **结点**（lattice point）； 从而将晶格抽象为纯粹的几何结构 $\longrightarrow$ **点阵**（lattice）。

> **【点阵与晶体结构】**
>
> 将基元按照点阵排布，即可得晶体结构：
> 
> $$\langle\text{点阵}\rangle+\langle\text{基元}\rangle=\langle\text{晶体结构}\rangle .$$
>

### 三、基矢 & 元胞

**1. 基矢**

> **【基矢】**
>
> 描述点阵，总能取 $\vec a_1,\vec a_2,\vec a_3$ 作为**基矢**（basis vectors），使得
> 
> $$\vec R_l=l_1\vec a_1+l_2\vec a_2+l_3\vec a_3=\sum_{i=1}^3 l_i\vec a_i\qquad(l_i\in\mathbb Z)$$
>
> 包含点阵中的所有结点。
>

数学上可用点密度函数描述：

$$
\rho(\vec r)=\sum_{\vec R_l}\delta(\vec r-\vec R_l),
$$

为一系列 $\delta$ 函数之和。

**特定的平移对称性**：$\rho(\vec r+\vec R_l)=\rho(\vec r)$。此平移对称性可推广到晶体的一切物理量， e.g. 电子势函数 $V(\vec r+\vec R_l)=V(\vec r)$。 这比任意的平移对称性而言 $\longrightarrow$ 对称性破缺，称为**破缺的平移对称性**（broken translational symmetry）。

$\vec a_1,\vec a_2,\vec a_3$ 选取不唯一，但所有的选取，元胞体积 $\vec a_1\cdot(\vec a_2\times\vec a_3)$ 一定。

**2. 元胞**：初基元胞、单胞、W-S 元胞。

**(1)** **初基元胞**（primitive cell）是一个空间体积，当该体积对所有 $\vec R_l$ 作平移时，将无空隙填布整个空间。 则可取基矢 $\vec a_1,\vec a_2,\vec a_3$ 所确定的平行六面体作为初基元胞，体积

$$
\Omega=\vec a_1\cdot(\vec a_2\times\vec a_3),
$$

其中仅含一个结点。

基矢选择不唯一，通常规定公认的基矢 & 初基元胞：

![图 12](/posts/solid-state-physics-note-1/fig_12.png)

$$
\begin{gathered} \begin{pmatrix}\vec a_1\\ \vec a_2\\ \vec a_3\end{pmatrix}=A\begin{pmatrix}\vec i\\ \vec j\\ \vec k\end{pmatrix}:\qquad A_{\rm sc}=a\begin{pmatrix}1&&\\&1&\\&&1\end{pmatrix},\\ A_{\rm bcc}=\frac a2\begin{pmatrix}-1&1&1\\1&-1&1\\1&1&-1\end{pmatrix},\qquad A_{\rm fcc}=\frac a2\begin{pmatrix}0&1&1\\1&0&1\\1&1&0\end{pmatrix},\\ \det A_{\rm sc}=a^3,\qquad \det A_{\rm bcc}=\tfrac12a^3,\qquad \det A_{\rm fcc}=\tfrac14a^3 \qquad(\text{结点占据体积}). \end{gathered}
$$

**(2) 单胞**为反映点阵的宏观对称性，往往选择非初基的元胞，称为**单胞**（conventional cell）， 记 $\vec a,\vec b,\vec c$ 为**晶轴**（crystal axes），一般取正交系。如 sc、bcc、fcc 点阵可取立方胞为单胞：

![图 13](/posts/solid-state-physics-note-1/fig_13.png)

**(3)** **W-S 元胞**（Wigner–Seitz cell）：既能完全反映点阵平移对称性，又能充分反映点阵宏观对称性的点阵结构单元。 构造结点的 W-S 元胞：连结近邻结点并作中垂面。

- bcc 的 W-S 元胞为 14 面体：$\tfrac12$ 体对角线中垂面 $+$ 正方体端面；

- fcc 的 W-S 元胞：菱形 12 面体。

## 1.2　晶列和晶面

### 一、晶列及其晶向标志

点阵结点分布在一系列相互平行直线上 $\longrightarrow$ 直线为**晶列**（crystal row）；一族晶列应包含所有结点。  
晶列的方向 $\longrightarrow$ **晶向**（crystal direction）。

从一个结点沿某一晶向到最近邻结点，平移矢量为 $\vec R_l=l_1\vec a_1+l_2\vec a_2+l_3\vec a_3$， 可用 $l_1,l_2,l_3$ 标志晶向，记为 $[l_1l_2l_3]$，称为**晶向指数**（direction indices）。

- $\vec R_l$ 为最短平移矢量，则 $l_1,l_2,l_3$ 为互质整数。

- $l_i$ 可正可负，负指数 $-l_i$ 可记为 $\bar l_i$。

- 常用 $\langle l_1l_2l_3\rangle$ 代表点阵中一组对称的晶向。e.g. sc 晶体，$\langle111\rangle$ 代表 $[111]$、$[\bar111]$、$[1\bar11]$、$[11\bar1]$、$[\bar1\bar11]$、$[\bar11\bar1]$、$[1\bar1\bar1]$、$[\bar1\bar1\bar1]$，共 8 个晶向。

### 二、晶面及有理指数定律

点阵结点（除了可视为排列在一族平行直线上）也可视为排布在平行平面上 $\longrightarrow$ **晶面**（crystal plane），用法线方向确定。

以点阵结点为原点，$\vec e_n$ 为法线方向、距离 $\mu d$ 的晶面方程为

$$
\vec x\cdot\vec e_n=\mu d .
$$

以基矢 $\vec a_1,\vec a_2,\vec a_3$ 为坐标轴，设该晶面与 3 个坐标轴截距为 $r_\mu\vec a_1,\ s_\mu\vec a_2,\ t_\mu\vec a_3$，则

$$
a_1r_\mu\cos(\vec a_1,\vec e_n)=\mu d,\qquad a_2s_\mu\cos(\vec a_2,\vec e_n)=\mu d,\qquad a_3t_\mu\cos(\vec a_3,\vec e_n)=\mu d,
$$

$$
\Longrightarrow\quad \cos(\vec a_1,\vec e_n):\cos(\vec a_2,\vec e_n):\cos(\vec a_3,\vec e_n)=\frac1{a_1r_\mu}:\frac1{a_2s_\mu}:\frac1{a_3t_\mu}.
$$

可见：法线 $\vec e_n$ 与坐标轴 $\vec a_i$ 夹角的余弦 $\cos(\vec a_i,\vec e_n)$ 之比例等于截距倒数之比。

> **【Haüy 晶面有理指数定律】**
>
> $r_\mu,\ s_\mu,\ t_\mu$ 均为**有理数**。

*证明.* 该族晶面中必有 3 个晶面过 $\vec a_1,\vec a_2,\vec a_3$ 端点对应的结点（因为结点必有对应晶面）。 设为第 $h_1,h_2,h_3$ 个晶面，其截距为 $a_1,a_2,a_3$，从而

$$
r_\mu=\frac{\mu}{h_1},\qquad s_\mu=\frac{\mu}{h_2},\qquad t_\mu=\frac{\mu}{h_3}.
$$

$\mu$、$h_i$ 均为整数，则 $r_\mu,\ s_\mu,\ t_\mu$ 均为有理数。

取 $\mu=1$，则 $\frac{a_i}{h_i}\cos(\vec a_i,\vec e_n)=d$（$i=1,2,3$），此即第一晶面方程。 设该（第一）晶面上结点位矢为 $\vec R_l=l_1\vec a_1+l_2\vec a_2+l_3\vec a_3$，则

$$
\vec R_l\cdot\vec e_n=d\ \longrightarrow\ a_1l_1\cos(\vec a_1,\vec e_n)+\cdots=d .
$$

由于 $\frac{a_i}{h_i}\cos(\vec a_i,\vec e_n)=d$，从而得

$$
l_1h_1+l_2h_2+l_3h_3=1 .
$$

若 $h_i$ 不互质，有公因子可将其提出：$h_i=mh_i'$，s.t. $h_i'$ 互质，

$$
m(l_1h_1'+l_2h_2'+l_3h_3')=1\quad\Longrightarrow\quad \underbrace{l_1h_1'+l_2h_2'+l_3h_3'}_{\text{均为整数}}=\frac1m\ \ \text{为分数},
$$

矛盾 $\longrightarrow$ 从而 $h_1,h_2,h_3$ 互质！ $\square$

> **【晶面指数】**
>
> 晶面指标化：$(h_1h_2h_3)$；一组方位不同的对称晶面记为 $\{h_1h_2h_3\}$。

### 三、晶面指数与米勒指数

**晶面指数** $(h_1h_2h_3)$；以基矢 $\vec a_1,\vec a_2,\vec a_3$ 为坐标系。

**米勒指数**（Miller indices） $(hkl)$；以单胞的三条棱 $\vec a,\vec b,\vec c$ 为坐标系。

。

## 1.3　倒点阵

### 一、点阵 Fourier 变换　倒点阵

正点阵（定义在晶体正空间）可用

$$
\rho(\vec r)=\sum_l\delta(\vec r-\vec R_l)
$$

描述（此即粒子数密度）。其 Fourier 变换为**倒点阵**（reciprocal lattice）（定义在动量空间）：

$$
\rho(\vec k)=\sum_l\int_{-\infty}^{+\infty}\delta(\vec r-\vec R_l)\,e^{-i\vec k\cdot\vec r}\,d\vec r=\sum_l e^{-i\vec k\cdot\vec R_l}.
$$

为得 $\rho(\vec k)$ 的具体形式，可由正点阵三个基矢 $\vec a_1,\vec a_2,\vec a_3$ （不线性相关、量纲正确即可！）来定义动量空间基矢 $\vec b_1,\vec b_2,\vec b_3$：

> **【倒点阵基矢】**
> 
> $$\vec b_1=2\pi\,\frac{\vec a_2\times\vec a_3}{\vec a_1\cdot(\vec a_2\times\vec a_3)},\quad\cdots\qquad \vec a_i\cdot\vec b_j=2\pi\delta_{ij}.$$
>
> $\vec b_i$ 量纲为 $L^{-1}$。这样设 $\vec b_i$ 的便利性在于 $\vec a_i\cdot\vec b_j=2\pi\delta_{ij}$。
>

$\vec R_l=l_1\vec a_1+l_2\vec a_2+l_3\vec a_3$，$\vec k=k_1\vec b_1+k_2\vec b_2+k_3\vec b_3$，则 $\vec k\cdot\vec R_l=2\pi(k_1l_1+k_2l_2+k_3l_3)$。代入：

$$
\begin{aligned} \rho(\vec k)&=\sum_l e^{-i\vec k\cdot\vec R_l}=\sum_{l_1,l_2,l_3}e^{-i2\pi(k_1l_1+k_2l_2+k_3l_3)}\\ &=\sum_{h_1h_2h_3}\delta(k_1-h_1)\,\delta(k_2-h_2)\,\delta(k_3-h_3)=\Omega^*\sum_h\delta(\vec k-\vec K_h), \end{aligned}
$$

此处用了 Poisson 求和公式 $\sum_l e^{i2\pi lx}=\sum_h\delta(x-h)$， $\vec K_h=h_1\vec b_1+h_2\vec b_2+h_3\vec b_3$。

可见 $\rho(\vec r)$ 的 Fourier 变换在波矢空间为 $\delta$ 函数之和，则 $\vec K_h$ 为倒点阵结点，$\{\vec b_i\}$ 为倒点阵基矢。

倒点阵初基元胞体积 $\Omega^*=\vec b_1\cdot(\vec b_2\times\vec b_3)$。

物理意义：电子在周期结构中的动量变化 $\Delta\vec k=\vec K_h$。

### 二、倒点阵的性质

**1. 正、倒点阵基矢相互正交**：$\vec a_i\cdot\vec b_j=2\pi\delta_{ij}$。或写为

$$
AB^{T}=2\pi I,\qquad B_{ij}=2\pi\,\frac{C_{ij}}{|A|},\qquad A=\begin{pmatrix}\vec a_1\\ \vec a_2\\ \vec a_3\end{pmatrix},\ \ B=\begin{pmatrix}\vec b_1\\ \vec b_2\\ \vec b_3\end{pmatrix},\ \ |A|=\Omega,
$$

$C_{ij}$ 为 $A$ 的元素 $A_{ij}$ 的代数余子式，即 $B^{T}=2\pi A^{-1}$。 从而

$$
\vec K_h\cdot\vec R_l=2\pi(h_1l_1+h_2l_2+h_3l_3)=2\pi n,\qquad n\in\mathbb Z.
$$

> **【倒点阵的性质 2–3】**
>
> 2.  $\Omega^*=(2\pi)^3/\Omega$。.  正、倒点阵互为倒点阵。

**4. 布里渊区**固体物理中，很少用 $\vec b_1,\vec b_2,\vec b_3$ 构成的平行六面体作为倒点阵的初基元胞，而采用倒点阵的 W-S 初基元胞。

> **【第一布里渊区】**
>
> 倒点阵的 W-S 元胞为**第一布里渊区**（first Brillouin zone）。

**5. 倒点阵保留了正点阵的全部宏观对称性**

设 $g$ 为正点阵的一个点群操作。$\vec R_l$ 为一正格矢，则 $g\vec R_l$ 也是一个正格矢；设 $g^{-1}$ 是 $g$ 的逆变换，则 $g^{-1}\vec R_l$ 也是一个正格矢。 对任一倒格矢 $\vec K_h$ 有

$$
\underbrace{\vec K_h}_{\text{倒格矢}}\cdot\underbrace{g^{-1}\vec R_l}_{\text{正格矢}}=2\pi n .
$$

由于点群操作是正交变换，即操作前后空间两点距离不变：

$$
g(\vec K_h\cdot g^{-1}\vec R_l)=g\vec K_h\cdot gg^{-1}\vec R_l=g\vec K_h\cdot\vec R_l=2\pi n .
$$

从而若 $\vec K_h$ 为倒格矢，$g\vec K_h$ 也为倒格矢。这样 $g\vec K_h$、$g^{-1}\vec K_h$ 均为倒格矢 $\longrightarrow$ 正、倒格子有相同对称性。

**6. 正点阵的一族晶面 $(h_1h_2h_3)$ 垂直于倒格矢**

> **【晶面与倒格矢】**
>
> 正点阵的晶面族 $(h_1h_2h_3)$ 垂直于倒格矢 $\vec K_h=h_1\vec b_1+h_2\vec b_2+h_3\vec b_3$，且晶面间距为
> 
> $$d_{h_1h_2h_3}=\frac{2\pi}{|\vec K_h|}.$$
>

*证明.* 1.2 中已证明，一组互质的晶面指数 $(h_1h_2h_3)$ 表示该族晶面中最靠近原点的晶面，与基矢相交于 $\frac1{h_1}\vec a_1,\ \frac1{h_2}\vec a_2,\ \frac1{h_3}\vec a_3$， 则 $\frac1{h_1}\vec a_1-\frac1{h_2}\vec a_2$ 位于晶面内。而

$$
\vec K_h\cdot\Big(\frac1{h_1}\vec a_1-\frac1{h_2}\vec a_2\Big)=(h_1\vec b_1+h_2\vec b_2+h_3\vec b_3)\cdot\Big(\frac1{h_1}\vec a_1-\frac1{h_2}\vec a_2\Big)=\vec b_1\cdot\vec a_1-\vec b_2\cdot\vec a_2=0 .
$$

从而由 $h_{1,2,3}$ 决定的倒格矢 $\vec K_h=h_1\vec b_1+h_2\vec b_2+h_3\vec b_3$ 与晶面内 $\frac1{h_1}\vec a_1-\frac1{h_2}\vec a_2$ 垂直， 进而对 $\frac1{h_1}\vec a_1-\frac1{h_3}\vec a_3$ 垂直 $\longrightarrow$ $\vec K_h$ 与 $(h_1h_2h_3)$ 晶面垂直。

法向量为 $\vec e_n=\vec K_h/|\vec K_h|$，则晶面间距为

$$
\frac1{h_1}\vec a_1\cdot\vec e_n=\frac{2\pi}{|\vec K_h|}.
$$

$\square$

**7. 关于正点阵的周期函数**（e.g. 势函数 $V(\vec r)=V(\vec r+\vec R_l)$）可以按 $\vec K_h$ 展开为 Fourier 级数

> **【周期函数的 Fourier 级数】**
> 
> $$V(\vec r)=\sum_h V(\vec K_h)\,e^{i\vec K_h\cdot\vec r},\qquad V(\vec K_h)=\frac1\Omega\int_\Omega V(\vec r)\,e^{-i\vec K_h\cdot\vec r}\,d\vec r .$$
>

（看成 Fourier 展开）

*证明.* **（周期性）**

$$
V(\vec r+\vec R_l)=\sum_h V(\vec K_h)\,e^{i\vec K_h\cdot(\vec r+\vec R_l)},\qquad \text{由于 } e^{i\vec K_h\cdot\vec R_l}=e^{i2\pi n}=1,
$$

从而 $V(\vec r+\vec R_l)=\sum_h V(\vec K_h)e^{i\vec K_h\cdot\vec r}=V(\vec r)$，满足周期性质！

<strong>（系数）</strong>由 $V(\vec r)=\sum_h V(\vec K_h)e^{i\vec K_h\cdot\vec r}$，

$$
\int_\Omega V(\vec r)\,e^{-i\vec K_{h'}\cdot\vec r}\,d\vec r=\sum_h V(\vec K_h)\int_\Omega e^{i(\vec K_h-\vec K_{h'})\cdot\vec r}\,d\vec r,
$$

$$
(\vec K_h-\vec K_{h'})\cdot\vec r=\Big(\sum h_i\vec b_i-\sum h_i'\vec b_i\Big)\cdot\sum x_i\vec a_i=2\pi\sum(h_i-h_i')x_i .
$$

对于一个初基元胞积分域 $\Omega$，$\vec r=\sum x_i\vec a_i$ 中 $x_i\in[0,1]$，则 $d^3\vec r=\vec a_1dx_1\cdot(\vec a_2dx_2\times\vec a_3dx_3)=\Omega\,dx_1dx_2dx_3$。从而

$$
\begin{aligned} \int_\Omega V(\vec r)\,e^{-i\vec K_{h'}\cdot\vec r}\,d\vec r &=\sum_h V(\vec K_h)\int_\Omega e^{i(\vec K_h-\vec K_{h'})\cdot\vec r}\,d\vec r\\ &=\sum_h V(\vec K_h)\int_0^1\!\!\int_0^1\!\!\int_0^1 e^{2\pi i\sum(h_i-h_i')x_i}\,\Omega\,dx_1dx_2dx_3\\ &=\Omega\sum_h V(\vec K_h)\,\delta_{h_1h_1'}\delta_{h_2h_2'}\delta_{h_3h_3'}=\Omega\,V(\vec K_{h'}), \end{aligned}
$$

从而 $V(\vec K_h)=\frac1\Omega\int_\Omega V(\vec r)e^{-i\vec K_h\cdot\vec r}d\vec r$。 $\square$

## 1.4　晶体的宏观对称性

### 一、宏观对称性的描述

**1. 对称操作**

点对称操作：绕某点反演 & 绕某轴旋转，以及组合操作 $\longrightarrow$ 本质是几何变换

$$
\vec r(x_1,x_2,x_3)\ \longrightarrow\ \vec r\,{}'(x_1',x_2',x_3')=A\,\vec r(x_1,x_2,x_3),
$$

$A$ 为变换矩阵（线性）。

性质：

1.  $A^TA=I$：这保证晶体的刚性，间距不变；

2.  若晶体在某正交变换下不变，则此变换为一个**对称操作**（symmetry operation）；

3.  描述宏观对称性 $\iff$ 列举对称操作；

4.  三维正交变换 $=$ 轴旋转 $+$ 点反演。

**2. 对称素**

1.  绕某轴转 $\frac{2\pi}{n}$ 及其倍数不变 $\longrightarrow$ 该轴为 $n$ 次旋转轴，记为 $n$；

2.  对某点反演不变 $\longrightarrow$ 此点为对称心，记为 $i$；

3.  绕某轴转 $\frac{2\pi}{n}$，再反演（对轴上一点）不变 $\longrightarrow$ 此轴为 $n$ 次旋转反演轴，记为 $\bar n$。

### 二、平移对称性对宏观对称性的限制

**1. 晶体可能具有的对称素**

设有任意转轴对称轴，转角为 $\theta$。取与此转轴垂直的晶面，晶面内取 $\vec a_1,\vec a_2$ 基矢。

![图 14](/posts/solid-state-physics-note-1/fig_14.png)

对称性要求 $A'$、$B'$ 处有结点，则

$$
\overline{B'A'}=n\,\overline{AB},\quad n\in\mathbb Z\qquad\longrightarrow\qquad n=1-2\cos\theta .
$$

则 $n$ 可取 $-1,0,1,2,3$，对应 $\theta$ 为 $2\pi,\ \frac{2\pi}6,\ \frac{2\pi}4,\ \frac{2\pi}3,\ \frac{2\pi}2$。

> **【晶体可能的旋转轴】**
>
> 晶体只能有 1、2、3、4、6 次旋转轴；同理，晶体只能有 $\bar1,\bar2,\bar3,\bar4,\bar6$ 旋转反演轴。

特别的：

1.  $\bar1$ 就是对称心 $i$（对点反演不变）；

2.  $\bar2$ 为垂直于该轴的对称镜面，记为 $m$：$\bar2=m$；

3.  $\bar3$ 等价于一个 3 次轴加上对称心：$\bar3=3+i$。 则有 $\bar3$ 对称素的晶体，必然同时有 3、$i$ 对称素。

![图 15](/posts/solid-state-physics-note-1/fig_15.png)

1.  $\bar6=3+m$；

2.  $\bar4$ 是一种特殊的对称素：$\bar4$ 既无 4 也无 $i$，但包括一个 2。

> **【8 种独立的对称素】**
>
> 综上所述，晶体宏观对称性仅有 8 种独立的对称素：
> 
> $$1,\ 2,\ 3,\ 4,\ 6,\ \bar1\,(i),\ \bar2,\ \bar4 ,$$
>
> 其中 1 等价于不动操作 $E$。
>

**2. 对称素的组合规则**对称素的组合也有限制。

- e.g. 1两个 2 次轴，夹角只能取 $30^\circ,45^\circ,60^\circ,90^\circ$；

- e.g. 2不可能有多于 1 个 6 次轴；不可能有 6、4 相交。

### 三、实例

![图 16](/posts/solid-state-physics-note-1/fig_16.png)

**1. 立方对称（sc、bcc、fcc 等）的对称素、对称操作**

对称素；对称操作。

3 个 4 次轴；$\langle100\rangle$；转 $\frac\pi2,\ \pi,\ \frac{3\pi}2$；共 9 个。

4 个 3 次轴；$\langle111\rangle$；转 $\frac23\pi,\ \frac43\pi$；共 8 个。

6 个 2 次轴；$\langle110\rangle$；转 $\pi$；共 6 个。

1 个 1 次轴；不动 $E$；共 1 个。

；再加上反演 $i$；一共 48 个。

。

**2. 正四面体对称的对称素、对称操作**（此处用立方体方法）

对称素；对称操作。

3 个 $\bar4$；$\langle100\rangle$；转 $\frac\pi2,\ \pi,\ \frac{3\pi}2$；共 9 个。

4 个 3；$\langle111\rangle$；转 $\frac23\pi,\ \frac43\pi$；共 8 个。

6 个 $\bar2$；$\langle110\rangle$；转 $\pi$；共 6 个。

1 个 1；不动 $E$；共 1 个。

；一共 24 个。

。

### 四、晶体的宏观对称性与宏观物理性质

e.g. 介电常量 $\varepsilon$ 为 2 阶张量，则 $\vec D=\varepsilon\vec E$。

设有对称操作 $A$，有 $A^{-1}=A^T$。操作后 $\vec E\,{}'=A\vec E$，$\vec D\,{}'=A\vec D$。从而

$$
\vec D\,{}'=A\varepsilon\vec E,\qquad \vec E=A^{-1}\vec E\,{}',
$$

$$
\vec D\,{}'=(A\varepsilon A^{-1})\vec E\,{}'=\varepsilon'\vec E\,{}'\quad\Longrightarrow\quad \varepsilon'=A\varepsilon A^{-1}=A\varepsilon A^T .
$$

> **【对称性对张量的限制】**
>
> 但 $A$ 为对晶体的对称操作，应有
> 
> $$\varepsilon'=A\varepsilon A^T=\varepsilon .$$
>

这是对具有 $A$ 对称性的晶体，介电张量 $\varepsilon$ 需满足的条件。

e.g. 具有立方对称的晶体，有 3 个 4 次轴。令 $A$ 为绕 $z$ 轴转 $\theta=\pi$：

$$
A=\begin{pmatrix}-1&&\\&-1&\\&&1\end{pmatrix},\qquad \varepsilon=\begin{pmatrix}\varepsilon_{11}&\varepsilon_{12}&\varepsilon_{13}\\ \varepsilon_{21}&\varepsilon_{22}&\varepsilon_{23}\\ \varepsilon_{31}&\varepsilon_{32}&\varepsilon_{33}\end{pmatrix} =A\varepsilon A^T=\begin{pmatrix}\varepsilon_{11}&\varepsilon_{12}&-\varepsilon_{13}\\ \varepsilon_{21}&\varepsilon_{22}&-\varepsilon_{23}\\ -\varepsilon_{31}&-\varepsilon_{32}&\varepsilon_{33}\end{pmatrix},
$$

则 $\varepsilon_{13}=\varepsilon_{31}=\varepsilon_{23}=\varepsilon_{32}=0$。同理对 $x$ 轴分析可得 $\varepsilon_{12}=\varepsilon_{21}=0$。 进一步，绕 $[111]$ 方向转 $\frac{2\pi}3$，有 $\varepsilon_{\alpha\beta}=\varepsilon_0\delta_{\alpha\beta}$。

> **【立方晶体的介电张量】**
>
> 对立方对称的晶体，介电张量退化为标量。

同样地可证明：

- 正四面体对称 $\longrightarrow$ 介电张量也为标量；

- 六角对称 $\longrightarrow$ $\varepsilon=\begin{pmatrix}\varepsilon_\perp&0&0\\0&\varepsilon_\perp&0\\0&0&\varepsilon_\parallel\end{pmatrix}$， $\varepsilon_\parallel$ 表示沿 6 次轴方向，$\varepsilon_\perp$ 表示 6 次轴垂直平面内。这样的晶体将产生**双折射**（birefringence）现象。

## 1.5　晶体点阵和结构分类

### 一、群的概念

**1. 群**：规定集合内的乘法，满足封闭、结合、幺元、逆。

**2. 对称操作群 —— 点群、空间群**

集合元素；晶体的对称操作。

乘法；连续（复合）操作。

幺元；不动操作 $E$。

逆；转角 平移矢量大小相等、方向相反的操作。

易验证，立方对称的 48 个宏观操作满足群的定义以及群规则。

晶体的对称操作 $=\{$平移对称操作，点群对称操作$\}$。一般对称操作可写为

$$
\vec r\,{}'=g\vec r=\{A\,|\,\vec t\}\,\vec r=A\vec r+\vec t ,
$$

其中 $A$ 对应点群对称操作，$\vec t$ 对应平移对称操作。

### 二、7 个晶系 & 14 种点阵

用对称群对晶体进行分类，先不考虑平移。仅用点阵来描述晶体，则一般可用单胞晶轴 $\vec a,\vec b,\vec c$ 来描述， 具体体现为大小 $a,b,c$ 以及夹角 $\alpha,\beta,\gamma$。

群论 $\longrightarrow$ 严格论证仅有 7 个晶系（由 $a,b,c,\alpha,\beta,\gamma$ 关系决定）。

![图 17](/posts/solid-state-physics-note-1/fig_17.png)

1.  **三斜晶系**：对称素仅有 $E$（或 1）和 $i$（或 $\bar1$）。$a,b,c$ 互不相同，$\alpha,\beta,\gamma$ 互不相同。 对应点群 $C_i$，仅包括 2 个对称素 $E$、$i$。

2.  **单斜晶系**：若有 2 次轴，并以此 2 次轴为 $\vec c$ 方向。为使 $\vec a$ 转 $180^\circ$ 后为 $-\vec a$，则 $\vec a\perp\vec c$，同理 $\vec b\perp\vec c$。 $a,b,c$ 互不相同，$\alpha=\beta=\frac\pi2\neq\gamma$。对应点群 $C_{2h}$，有 2 次轴和 $i$，包含 4 个群元素。

3.  **正交晶系**：若有 2 个 2 次轴，取其为晶轴，类似论证得 $\alpha=\beta=\gamma=\frac\pi2$，$a,b,c$ 互不相同。 对应点群 $D_{2h}$，有 3 个 2 次轴和 $i$，包含 8 个群元素。

4.  **四方晶系**：若有 4 次轴，令其沿 $\vec c$ 方向。$c$ 首先必为 2 次轴，则 $\alpha=\beta=\frac\pi2$；由于是 4 次轴，则 $a=b$，$\gamma=\frac\pi2$。 从而有 $a=b\neq c$，$\alpha=\beta=\gamma=\frac\pi2$。对应点群 $D_{4h}$，有 4 次轴、4 个 2 次轴和 $i$，有 16 个群元素。

5.  **六角晶系**：若有 6 次轴 $\vec c$ $\longrightarrow$ 必为 2 次轴 $\longrightarrow$ $\alpha=\beta=\frac\pi2$；且 $a=b$，$\gamma=\frac{2\pi}3$。 从而有 $a=b\neq c$，$\alpha=\beta=\frac\pi2$，$\gamma=\frac{2\pi}3$。对应点群 $D_{6h}$， 有 6 次轴、$i$，还有 6 个与 6 次轴垂直的 2 次轴，有 24 个群元素。

6.  **立方晶系**：若有两个 4 次轴，必有 3 个 4 次轴、4 个 3 次轴、6 个 2 次轴，即立方体。 $a=b=c$，$\alpha=\beta=\gamma=\frac\pi2$。对应点群 $O_h$，有 48 个群元素，是晶体的最高对称点群。

7.  **三角晶系**：有 3 次轴，令此轴与 $\vec a,\vec b,\vec c$ 夹角相同（总能找到），则 $a=b=c$，$90^\circ\neq\alpha=\beta=\gamma<120^\circ$。对应点群 $D_{3d}$， 1 个 3 次轴、3 个与三次轴垂直的 2 次轴，包含 12 个群元素。

**2. 14 种点阵**

除了点群对称操作外，同时还应考虑平移操作（e.g. sc、bcc、fcc 均为立方体，但有不同的平移对称性）。 从完整对称性角度，存在 14 种点阵。总可通过加心方法构造：

1.  不加心：简单（P）；

2.  体心（I）：$\frac{\vec a}2+\frac{\vec b}2+\frac{\vec c}2$ 处；

3.  面心（F）：每个面心都加；

4.  加底心（A、B、C）：一般选 $\vec c$ 为主要对称轴，$\vec a\vec c$、$\vec b\vec c$ 面加心记为 B、A；由此构成的加心点阵称为 C、B、A 点阵。

若在两组平行面加面心 $\longrightarrow$ 破坏点阵基本要求：

![图 18](/posts/solid-state-physics-note-1/fig_18.png)

发现 A 心与 B 心不等价。

> **【14 种点阵】**
>
> ① 三斜 $\to$ P；② 单斜 $\to$ P、B；③ 正交 $\to$ P、I、F、C；④ 四方 $\to$ P、I。
>
> ⑤ 立方 $\to$ P、I、F；⑥ 六角 $\to$ P；⑦ 三角 $\to$ P。

### 三、晶体结构的 32 种点群 & 230 种空间群

1.  32 种晶体学点群 $\longrightarrow$ 不考虑平移；考虑结点点群 & 基元的对称性。

2.  230 种晶体学空间群 $\longrightarrow$ 考虑平移。

## 1.6　晶体 X 射线衍射

### 一、Bragg 反射公式

对于间距为 $d$ 的晶面，相长干涉条件：

> **【Bragg 公式】**
> 
> $$2d\sin\theta=n\lambda,\qquad n\in\mathbb Z.$$
>

![图 19](/posts/solid-state-physics-note-1/fig_19.png)

Note：① 仅在 $\lambda\sim d$（如 X 射线波段）适用，$\lambda\gg d$（如可见光）不适用；② 未给出衍射强度分布。

### 二、Laue 方程

**1. Laue 方程**

晶体 X 射线衍射 $\longrightarrow$ 主要是 X 射线 & 核外电子作用（散射），可略去原子核影响。 散射：从 $|\vec k\rangle$ 态变为 $|\vec k'\rangle$ 态。

假设散射势 $V(\vec r)=c\,n(\vec r)$，正比于电子密度。由微扰论 Born 近似，跃迁矩阵元为

$$
\langle\vec k'|V(\vec r)|\vec k\rangle\equiv\int\psi_{\vec k'}^*\,c\,n(\vec r)\,\psi_{\vec k}\,d\vec r .
$$

令光子平面波态为 $\psi_{\vec k}(\vec r)=e^{i\vec k\cdot\vec r}$，则

$$
\langle\vec k'|V(\vec r)|\vec k\rangle=c\int n(\vec r)\,e^{i(\vec k-\vec k')\cdot\vec r}\,d\vec r .
$$

散射振幅 $\propto$ 跃迁概率，$\vec k'$ 方向散射波振幅为

$$
u_{\vec k\to\vec k'}=c\int\underbrace{n(\vec r)}_{\text{数密度}}\ \underbrace{e^{i(\vec k-\vec k')\cdot\vec r}}_{\text{相因子}}\,d\vec r .
$$

![图 20](/posts/solid-state-physics-note-1/fig_20.png)

**$c$ 的意义**：取 $n(\vec r)=\delta(\vec r)$ 得 $u_{\vec k\to\vec k'}=c$，故 $c$ 为点电荷的散射幅。

若原子分布在点阵上 $\longrightarrow$ $n(\vec r)$ 为对 $\vec R_l$ 的周期函数 $\longrightarrow$ $n(\vec r)$ 可用倒格矢展开：

$$
n(\vec r)=\frac1V\sum_h n(\vec K_h)\,e^{i\vec K_h\cdot\vec r},\qquad n(\vec K_h)\equiv\int_V n(\vec r)\,e^{-i\vec K_h\cdot\vec r}\,d\vec r .
$$

当晶体体积足够大时可证：

$$
\frac1V\int e^{i(\vec k-\vec k'+\vec K_h)\cdot\vec r}\,d\vec r=\delta_{\vec k'-\vec k,\vec K_h}.
$$

则（将数密度按倒格子展开）

> **【散射振幅】**
> 
> $$u_{\vec k\to\vec k'}=c\sum_h n(\vec K_h)\,\delta_{\vec k'-\vec k,\vec K_h}.$$
>

这说明散射前后波矢差 $\Delta\vec k$ 仅为 $\vec K_h$，且振幅 $\propto n(\vec K_h)$（振幅与展开系数成正比）。

> **【Laue 定理】**
>
> 一组倒格矢确定可能的 X 射线反射，且衍射强度
> 
> $$I_{\vec k\to\vec k'}=|u_{\vec k\to\vec k'}|^2=c^2|n(\vec K_h)|^2 .$$
>

若 $\vec k$ 一定（$\iff$ 单色、方向一定的平行光），则仅当 $\Delta\vec k=\vec k'-\vec k=\vec K_h$ 时能观测到。

**2. Laue Eq. 导出 Bragg Eq.**

**弹性散射**（elastic scattering）： $\begin{cases}\vec k'=\vec k+\vec K_h\\ \vec k'^2=\vec k^2\end{cases}$，得到

$$
\vec k'^2=(\vec k+\vec K_h)^2=\vec k^2+\vec K_h^2+2\vec k\cdot\vec K_h,
$$

则 $2\vec k\cdot\vec K_h+\vec K_h^2=0$。如图，

$$
2|\vec k||\vec K_h|\cos\Big(\frac\pi2+\theta\Big)+|\vec K_h|^2=0 \ \longrightarrow\ \frac{2\sin\theta}{|\vec K_h|}=\frac1{|\vec k|}=\frac\lambda{2\pi}.
$$

![图 21](/posts/solid-state-physics-note-1/fig_21.png)

令 $\vec K_h'$ 为在 $\vec K_h$ 方向最短的倒格矢（第 1 晶面），则 $\vec K_h=n\vec K_h'$，$d=\frac{2\pi}{|\vec K_h'|}$，从而得 Bragg 公式 $2d\sin\theta=n\lambda$。

> **【Laue 方程与 Bragg 公式】**
> 
> $$\begin{cases}\vec k'=\vec k+\vec K_h\\ \vec k'^2=\vec k^2\ \ (\text{能量守恒})\end{cases}\text{的全部解} \quad\iff\quad 2d\sin\theta=n\lambda\ \ \text{对所有晶面 }(n,d).$$
>

故 Bragg 公式（给出相长干涉条件）与 Laue 衍射峰一一对应。

$*$ 晶体衍射学中，将 $\vec K_h$ 对应的 $(h_1h_2h_3)$ 指数称为**衍射面指数**（diffraction indices）。

### 三、原子散射因子 & 几何结构因子

衍射强度 $\longrightarrow$ 倒格矢分量 $n(\vec K_h)=\int_V n(\vec r)\,e^{-i\vec K_h\cdot\vec r}\,d\vec r$。

**1. 点散射模型**$n(\vec r)=\sum_l\delta(\vec r-\vec R_l)$（在各 $\vec R_l$ 结点有电子），

$$
n(\vec K_h)=\sum_l\int\delta(\vec r-\vec R_l)\,e^{-i\vec K_h\cdot\vec r}\,d\vec r=\sum_l e^{-i\vec K_h\cdot\vec R_l}=N\quad(\text{元胞数}),
$$

因为 $\vec K_h\cdot\vec R_l=2\pi n$。

$$
u_{\vec k\to\vec k'}=\sum_h cN\,\delta_{\vec k'-\vec k,\vec K_h}=\begin{cases}cN,&\vec k'-\vec k=\vec K_h\\0,&\text{其他情况}\end{cases}
$$

在 $\vec k'-\vec k=\vec K_h$ 时满足 Laue 条件，衍射峰振幅为电子衍射幅的 $N$ 倍（$N$ 个原子同时参与且相位导致相长）。

**2. 原子散射模型**$n(\vec r)=\sum_l\rho(\vec r-\vec R_l)$，$\rho(\vec r-\vec R_l)$ 为 $\vec R_l$ 局域电子密度。

$$
n(\vec K_h)=\sum_l\int\rho(\vec r-\vec R_l)\,e^{-i\vec K_h\cdot\vec r}\,d\vec r .
$$

令 $\vec\xi=\vec r-\vec R_l$，

$$
n(\vec K_h)=\sum_l e^{-i\vec K_h\cdot\vec R_l}\int\rho(\vec\xi)\,e^{-i\vec K_h\cdot\vec\xi}\,d\vec\xi=Nf(\vec K_h),
$$

$$
f(\vec K_h)=\int\rho(\vec\xi)\,e^{-i\vec K_h\cdot\vec\xi}\,d\vec\xi\ \ (\text{{原子散射因子}（atomic form factor）}).
$$

散射振幅

$$
u_{\vec k\to\vec k'}=\sum_h cNf(\vec K_h)\,\delta_{\vec k'-\vec k,\vec K_h}=\begin{cases}cNf(\vec K_h),&\vec k'-\vec k=\vec K_h\\0,&\text{otherwise}\end{cases}
$$

此为将 $\delta(\vec r)$（点电荷）$\to\rho(\vec r)$（电荷分布）的结果。$\vec k'-\vec k$ 为不同的 $\vec K_h$ 时，$f(\vec K_h)$ 可能不同。

**例 1** 氢原子　 $\rho(r)=(\pi a_B^3)^{-1}\exp(-2r/a_B)$，

$$
\begin{aligned} f(\vec K_h)&=\int\rho(\vec r)\exp(-i\vec K_h\cdot\vec r)\,d\vec r =\int_0^\infty\!\!\int_0^\pi\!\!\int_0^{2\pi}(\pi a_B^3)^{-1}\exp\Big(-\frac{2r}{a_B}-iK_hr\cos\theta\Big)\,r^2\sin\theta\,dr\,d\theta\,d\varphi\\ &=\frac{2}{iK_ha_B^3}\int_0^\infty e^{-2r/a_B}\big(e^{iK_hr}-e^{-iK_hr}\big)\,r\,dr =\frac{16}{(4+K_h^2a_B^2)^2}. \end{aligned}
$$

$a_B\to0$ 时变为点电荷结果。

Note：原子凝聚为晶体 $\longrightarrow$ 最外层电子应重新分布：

![图 22](/posts/solid-state-physics-note-1/fig_22.png)

但实验与自由原子电子分布符合较好 $\longrightarrow$ X 射线衍射强度对于电子的稍许重新分布不敏感。

**Review**

$$
\text{Laue 方程}\ \begin{cases}u_{\vec k\to\vec k'}=c\sum_h n(\vec K_h)\,\delta_{\vec k'-\vec k,\vec K_h}\\[2pt] \text{一组倒格矢确定衍射峰 \& 其强度}\\[2pt] I_{\vec k\to\vec k'}=|u_{\vec k\to\vec k'}|^2=c^2|n(\vec K_h)|^2\end{cases}
$$

强度 $\sim n(\vec K_h)$，而 $n(\vec K_h)$ 可由电子数密度得出：$n(\vec K_h)=\int_V n(\vec r)\,e^{-i\vec K_h\cdot\vec r}\,d\vec r$。

1.  点散射模型：$n(\vec r)=\sum_l\delta(\vec r-\vec R_l)$， $u_{\vec k\to\vec k'}=\begin{cases}cN,&\vec k'-\vec k=\vec K_h\\0,&\text{otherwise}\end{cases}$无分布差别。

2.  原子散射模型（每个 basis 仅有一个原子）：$n(\vec r)=\sum_l\rho(\vec r-\vec R_l)$， $u=\begin{cases}cNf(\vec K_h),&\vec k'-\vec k=\vec K_h\\0,&\text{otherwise}\end{cases}$，

$$
f(\vec K_h)=\int\rho(\vec r)\,e^{-i\vec K_h\cdot\vec r}\,d\vec r\quad(\text{原子散射因子}),
$$

即一个 basis 电子分布的 Fourier 变换。

3.  **几何结构因子**最一般的情形：复式晶格，元胞中不止一个原子。此时

$$
n(\vec r)=\underbrace{\sum_l}_{\text{对晶格求和}}\ \underbrace{\sum_i}_{\substack{\text{对 basis 内第 } i \text{ 个}\\\text{原子的电子分布求和}}}\rho_i(\vec r-\vec R_l-\vec r_i).
$$

令 $\vec\xi=\vec r-\vec R_l-\vec r_i$（本质是为了方便写出 $n(\vec K_h)$），

$$
\begin{aligned} n(\vec K_h)&=\sum_l\sum_i\int\rho_i(\vec\xi)\,e^{-i\vec K_h\cdot(\vec\xi+\vec R_l+\vec r_i)}\,d\vec\xi =\sum_l\sum_i e^{-i\vec K_h\cdot\vec R_l}e^{-i\vec K_h\cdot\vec r_i}\int\rho_i(\vec\xi)\,e^{-i\vec K_h\cdot\vec\xi}\,d\vec\xi\\ &=N\sum_i f_i(\vec K_h)\,e^{-i\vec K_h\cdot\vec r_i}=NF(\vec K_h). \end{aligned}
$$

> **【几何结构因子】**
> 
> $$F(\vec K_h)=\sum_i f_i(\vec K_h)\,e^{-i\vec K_h\cdot\vec r_i},$$
>
> $f_i$ 为元胞 basis 中第 $i$ 个原子的原子散射因子。相当于将单原子的 $f$ 变为多原子的 $F$。
> 
> $$u_{\vec k\to\vec k'}=\sum_h cNF(\vec K_h)\,\delta_{\vec k'-\vec k,\vec K_h}=\begin{cases}cNF(\vec K_h),&\vec k'-\vec k=\vec K_h\\0,&\text{otherwise}\end{cases}\qquad I_{\vec k\to\vec k'}=c^2N^2|F(\vec K_h)|^2 .$$
>
> $F(\vec K_h)$：与点电荷的散射幅之比。
>

实际应用中，总将 $\vec r_i$（在基元中相对位置）与 $\vec K_h$（倒格矢）用正、倒格子的基矢来表示：

$$
\begin{cases}\vec r_i=x_{i1}\vec a_1+x_{i2}\vec a_2+x_{i3}\vec a_3 & (x_{ij}\ \text{一般为分数})\\ \vec K_h=h_1\vec b_1+h_2\vec b_2+h_3\vec b_3 & (h_j\ \text{必为整数})\end{cases} \quad\Longrightarrow
$$

$$
F(\vec K_h)=\sum_i f_i(\vec K_h)\,e^{-2\pi i(h_1x_{i1}+h_2x_{i2}+h_3x_{i3})}.
$$

**4. 消光条件**

根据方程 $u_{\vec k\to\vec k'}=\sum_h cNF(\vec K_h)\,\delta_{\vec k'-\vec k,\vec K_h}$：若 $F(\vec K_h)=0$，则即使满足 Laue 方程也无衍射光。

**例 2** CsCl　 复式 sc，$\vec r_i$：A $(0,0,0)$，B $(\frac12,\frac12,\frac12)$。

$$
F(\vec K_h)=f_A(\vec K_h)+f_B(\vec K_h)\,e^{-i\pi(h_1+h_2+h_3)}=\begin{cases}f_A+f_B,&h_1+h_2+h_3=\text{偶数}\\ f_A-f_B,&h_1+h_2+h_3=\text{奇数}\end{cases}
$$

晶体学中，习惯用单胞以及晶面的米勒指数 $(hkl)$（用单胞的三条棱 $\vec a,\vec b,\vec c$ 决定的指数）。

单胞是扩大的元胞。如 Na 晶体为 bcc 晶系，而单胞结构与 CsCl 相同：

$$
F(\vec K_{hkl})=\begin{cases}2f_{\rm Na}(\vec K_{hkl}),&h+k+l\ \text{偶}\\0,&h+k+l\ \text{奇}\end{cases}
$$

完全可出现消光。

------------------------------------------------------------------------

Note：

1.  用 $\vec a,\vec b,\vec c$ 代替 $\vec a_1,\vec a_2,\vec a_3$ 时，由于正格子被扩大 $\longrightarrow$ 倒格子变小 $\longrightarrow$ 多余倒结点。

2.  Na 晶体：按 b.c.c. 晶格分析 $\longrightarrow$ 倒格子为 f.c.c.

![图 23](/posts/solid-state-physics-note-1/fig_23.png)

若用米勒指数标志晶面，并用晶面间距公式 $d_{hkl}=\frac{2\pi}{|\vec K_{hkl}|}$ 确定这族晶面间距： $h,k,l$ 满足消光条件时，得到的并非真正的面间距，因为 $\vec K_{hkl}$ 较该方向上真实最小倒格矢小 $\longrightarrow$ 得到较大晶面间距。 这使正空间中遗漏了一些晶面。例如 $\vec K_{100}$：$d=\frac{2\pi}{|\vec K_{100}|}=a$。

![图 24](/posts/solid-state-physics-note-1/fig_24.png)

### 四、埃瓦尔德构图法 & 三种 X 射线晶体学分析方法

Laue 方程 $\longrightarrow$ 晶体衍射方向的限制：$\vec k$ 固定，很难使 $\vec k'$ 恰好为 $\vec k+\vec K_h$； $\vec k$ 限制放松 $\longrightarrow$ 更容易看到 Bragg 峰。

![图 25](/posts/solid-state-physics-note-1/fig_25.png)

$\vec k$ 空间中，令入射波矢 $\vec k_0$ 端点 $O$ 在任一倒格点上，以 $\vec k_0$ 起点 $C$ 作球面，则 $|\vec k'|=|\vec k_0|$ $\longrightarrow$ $\vec k'$ 在球面上。 而 $\vec k'-\vec k=\vec G$，$\vec G$ 为倒格矢 $\longrightarrow$ $\vec k'$ 端点 $P$ 在球面和倒格子点阵上。

在 $CP$ 延长方向可观测到衍射峰。

实验上增加产生 Bragg 反射的机会：

**① Laue 法**非单色 X 射线，$|\vec k|$ 变化而方向不变。

![图 26](/posts/solid-state-physics-note-1/fig_26.png)

两球之间（阴影）内的倒格点都满足衍射条件。

**② 旋转晶体法**单色 X 射线，旋转晶体（相当于改变 $\vec k$ 方向）。$\vec k$ 不动，正点阵转则倒点阵也转； Ewald 球在 $\vec k$ 空间固定。

![图 27](/posts/solid-state-physics-note-1/fig_27.png)

测角度 $\varphi$ 可知一切小于 $2k$ 的倒格矢长度。

**③ 粉末法**（**Debye–Scherrer 法**（Debye–Scherrer method））各粉末均可产生衍射，但取向各异（空间上各异）； 与旋转法不同，此时倒格点在球面上运动。

**Note**：本节仅讨论了晶体 X 射线衍射的基本几何理论（$\hookrightarrow$ 晶体衍射的运动学理论）。

- 刚性晶格假设忽略晶格热振动：实际上近邻原子间距因热运动可相差至 10%，此时还可得明锐的 X 射线反射。 Debye $\longrightarrow$ **Debye–Waller 因子**（Debye–Waller factor）。

- 弹性散射也是一种近似。

- 当 X 射线经过较厚样品时，相继原子面的衍射束将与入射束相互作用 $\longrightarrow$ **初级消光**（primary extinction），Pendellösung effect。

- 本节内容也可用于电子、中子衍射。

------------------------------------------------------------------------

## 1.7　准晶体

理想晶体 $\longrightarrow$ 初基元胞在 3 维空间周期性重复得到 $\longrightarrow$ 长程平移对称性 & 取向序； 有周期性倒点阵与之对应，必有明锐衍射斑。

Q：用多于一种的元胞代替一种元胞进行堆积，可填满空间？

**Penrose Diagram**瘦菱形：内角 $\theta$、$4\theta$；胖菱形：内角 $2\theta$、$3\theta$；$\theta=36^\circ$。

1984，D. Shechtman：快速冷却 Al$_4$Mn 合金 $\longrightarrow$ 5 次对称性衍射斑（与平移对称性不相容） $\longrightarrow$ 一种 3 维空间的 Penrose Diagram。

则这种结构完全有序，但无平移对称性，从而可具有与平移对称性不相容的宏观对称性。

> **【准晶】**
>
> **准晶**（quasicrystal） $\longrightarrow$ 有长程序，但无长程平移序。

用 5 条特殊直线切割菱形，再拼接，则得 **Ammann 点阵**（Ammann lattice） $\longrightarrow$ 明显有 5 次对称性。

![图 28](/posts/solid-state-physics-note-1/fig_28.png)

且任一组平行直线，以长间距 $L$、短间距 $S$ 按斐波那契（LSLLSL$\cdots$）排列。

> **【黄金中值】**
> 
> $$\frac LS=\tau=\frac{1+\sqrt5}2 .$$
>

Q：如何产生明亮衍射斑？若有明确倒点阵，则必有明锐衍射斑。

------------------------------------------------------------------------

### 一、一维准周期点阵

$L$、$S$ 构成的集合，定义迭代规则 $T$：

$$
TL=LS,\qquad TS=L,\qquad C_n=T^nL .
$$

则

$$
\begin{aligned} C_0&=L\\ C_1&=LS\\ C_2&=LSL\\ C_3&=LSLLS\\ C_{n+1}&=C_nC_{n-1} \end{aligned}
$$

长度上（取 $S=1$）：

$$
S\to1\ \longrightarrow\ L\to\tfrac{1+\sqrt5}2,
$$

$$
L\to\tfrac{1+\sqrt5}2\ \longrightarrow\ LS\to\tfrac{3+\sqrt5}2=\Big(\tfrac{1+\sqrt5}2\Big)^2,
$$

等比例放大。

$\lim_{n\to\infty}C_n$ 为**标准一维斐波那契点阵**（Fibonacci lattice）。

性质：

1.  完全有序：因为结点由迭代规则完全确定。

2.  没有平移对称性，但有自相似性（尺度变化后序列不变）：取 $LS\Leftrightarrow S'$，$LLS\Leftrightarrow L'$，仍按斐波那契排列。

3.  $C_n$ 中 $L$ 出现 $|L|_n$ 次，$S$ 出现 $|S|_n$ 次，$\lim_{n\to\infty}\frac{|L|_n}{|S|_n}=\tau$。 斐波那契数列 $0,1,1,\dots$：$f_0=0$，$f_1=1$，$f_{n+1}=f_{n-1}+f_n$，

$$
\lim_{n\to\infty}\frac{|L|_n}{|S|_n}=\lim_{n\to\infty}\frac{f_{n+1}}{f_n}=1+\cfrac1{1+\cfrac1{1+\cfrac1{1+\cdots}}}=\tau .
$$

------------------------------------------------------------------------

### 二、投影理论及其衍射谱

关键是求出 Fibonacci 点阵的倒点阵。

1985，Elser：低维准周期点阵可视为高维周期点阵向低维空间的投影。

![图 29](/posts/solid-state-physics-note-1/fig_29.png)

$\cot\theta=\tau$，则 $\bullet$（$\circ$ 在直线上的投影）构成斐波那契点阵：

$$
\triangle:\ (n,\ n\tan\theta),\qquad \circ:\ (n,\ [n\tan\theta])\ \xrightarrow{\ \text{向 }\xi\text{ 投影}\ }\ \xi_n=n\cos\theta+[n\tan\theta]\sin\theta .
$$

取 $\cos\theta=S$，$\cos\theta+\sin\theta=L$，有 $\tan\theta=\frac1\tau$，$\sin\theta=\sin\theta+\cos\theta-\cos\theta=L-S$，则

$$
\xi_n=nS+(L-S)\Big[\frac n\tau\Big],
$$

可验证此为标准 Fibonacci 数列。

点密度：$\rho(\xi)=\sum_n\delta(\xi-\xi_n)$。倒点阵：

$$
\rho(q)=\int\rho(\xi)\,e^{-iq\xi}\,d\xi=\sum_n e^{-iq\xi_n},\qquad \xi_n\equiv nS+(L-S)\Big[\frac n\tau\Big].
$$

我们想知道其是否有周期性。记

$$
\Big[\frac n\tau\Big]=\frac n\tau-\underbrace{\Big\{\frac n\tau\Big\}}_{\text{小数部分}},\qquad \Big\{\frac n\tau+1\Big\}=\Big\{\frac n\tau\Big\},
$$

$\{x\}$ 为 $T=1$ 的周期函数。于是

$$
\xi_n=nS+(L-S)\frac n\tau-(L-S)\Big\{\frac n\tau\Big\}=np-(L-S)\Big\{\frac n\tau\Big\},\qquad p=S+\frac{L-S}\tau .
$$

从而倒点阵

$$
\rho(q)=\sum_n e^{-iqnp}\ \underbrace{e^{iq(L-S)\{n/\tau\}}}_{\substack{\text{宗量为 } n/\tau\text{、周期为 1 的周期函数，}\\\text{可写为 Fourier 级数}}},
$$

$$
e^{iq(L-S)\{n/\tau\}}=\sum_m C_m(q)\,e^{i2\pi mn/\tau},
$$

$$
C_m(q)=\int_0^1 e^{iq(L-S)x}\,e^{-i2\pi mx}\,dx =e^{i[q(L-S)-2\pi m]/2}\,\frac{\sin\{[q(L-S)-2\pi m]/2\}}{[q(L-S)-2\pi m]/2}.
$$

则

$$
\rho(q)=\sum_{n,m}C_m(q)\,e^{-in(pq-2\pi m/\tau)}.
$$

由 Poisson 求和 $\sum_n e^{2\pi inx}=\sum_n\delta(x-n)$，有

$$
\rho(q)=\sum_{n,m}C_m(q)\,\delta\Big(\frac{pq}{2\pi}-\frac m\tau-n\Big) =\sum_{n,m}\underbrace{\frac{2\pi}p\,C_m(q)}_{\text{权重因子}}\ \underbrace{\delta\big[q-2\pi(p\tau)^{-1}(n\tau+m)\big]}_{\delta\text{ 函数}} .
$$

> **【Fibonacci 点阵的衍射谱】**
>
> Fibonacci 点阵的 Fourier 变换为倒空间一系列加权 $\delta$ 函数之和，峰值位于
> 
> $$q_{n,m}=2\pi(p\tau)^{-1}(n\tau+m)=2\pi D^{-1}(n\tau+m),\qquad D\equiv\tau p=L+\frac S\tau,$$
>
> $D$ 为 Fibonacci 点阵平均点阵常数。
>

由 Laue 方程，$|\vec k'-\vec k|=q_{nm}=2\pi D^{-1}(n\tau+m)$ 时，有衍射极大。

衍射峰由 $n,m$ 确定，正是因为是 2 维点阵投影的结果。

实验上用薄膜技术沉积衬底 $\longrightarrow$ 超晶格材料。
