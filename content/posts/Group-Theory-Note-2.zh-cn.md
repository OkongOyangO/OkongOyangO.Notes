---
title: "🙂群论note(2)｜有限群表示论基础"
date: 2022-03-28T20:51:55+08:00
draft: false
math: true
tags: ["Group Theory", "Representation Theory", "Mathematical Physics", "Handwritten Notes"]
categories: ["Physics Notes"]
---

最近忙一堆事身心俱疲，抄写讲义甚至成了一件解压的事。。。

<!--more-->

---

anyway，本次note内容是有限群表示论的一些basic idea：

+ 群表示的定义。

+ 群表示的等价性、可约性、幺正性。

+ 群函数和群表示函数。

群表示就是用矩阵、etc. 作为群元素同态对应的对象，再现群的结构。

群的结构一般是有限的，能表述完的，而群的表示却各式各样，这说明根据群表示的特性，即等价性、可约性、幺正性，我们能选出所有表示中最基本的成分，并用于表示群的结构和其他性质。

群表示论在物理特别是量子物理中随处可见。

**手写原稿 PDF：**[grouptheory_02_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/grouptheory_02/grouptheory_02_handwritten.pdf)

**LaTeX 排版 PDF：**[grouptheory_02_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/grouptheory_02/grouptheory_02_latex.pdf)

> 原文发表于知乎：<https://zhuanlan.zhihu.com/p/489186466>

---

从抽象群观点而言，两个同构的群完全相同。 对于有限群 $G$，总能找到与之对应的同态（同构）的**矩阵群**；此矩阵群 $\Rightarrow$ $G$ 的**线性表示**。

**内容**：群表示的定义、分类，特征标，基本定理，计算技巧。

## 1　群表示论基本概念

设 $G=\{\dots,g,\dots\}$ 为一个抽象群，$A(G)=\{\dots,A(g),\dots\}$ 为线性空间 $R_n$ 上的一个矩阵群。

> **【群的表示】**
>
> 若 $G\sim A(G)$（同态），则称 $A(G)$ 为 $G$ 的一个矩阵表示，或线性表示，或简称**表示**（representation）。 同态映射 $\Rightarrow$ 乘法关系不变：若 $g_1,g_2\in G$，则
> 
> $$A(g_1)A(g_2)=A(g_1g_2).$$
>

- $A(G)$ 作用的空间 $R_n$ $\Rightarrow$ 群 $G$ 的**表示空间**（representation space）；

- $R_n$ 的矢量基 $\Rightarrow$ 荷载群 $G$ 的表示的基，即**表示的基**（basis of representation）；

- $R_n$ 的维数（基矢个数）$\Rightarrow$ **表示的维数**（dimension of representation）。

若不仅有 $G\sim A(G)$，还有 $G\cong A(G)$，则 $A(G)$ 为 $G$ 的一个**忠实表示**（faithful representation）； 仅有 $G\sim A(G)$ 而没有 $G\cong A(G)$，则为**非忠实表示**（unfaithful representation）， 它仅精确表示了商群 $G/H$（$H$ 为同态核）的结构。

## 1.1　群表示的简单性质

1.  所有表示矩阵均为方阵；

2.  $A(e)=I$；

3.  互逆元素 $\to$ 逆矩阵：$A(g^{-1})=[A(g)]^{-1}$。

## 1.2　求表示的基本方法

1.  给出群 $G$ 作用的表示空间 $V$，设 $\{\dots,\varphi_i,\dots\}$ 为 $V$ 上的基。将群元素视为某种“作用”“变换”。

2.  将 $g_\alpha\in G$ 分别作用于 $\{\dots,\varphi_i,\dots\}$ 上（$g$ 作用于 $\varphi\in V$ 上）。$g_\alpha\varphi_i$ 可用原基展开：

$$
g_\alpha\varphi_i=\sum_j A_{ji}(g_\alpha)\,\varphi_j ,
$$

于是得到对应关系

$$
g_\alpha\longleftrightarrow A(g_\alpha)=\begin{pmatrix} & \vdots & \\ \cdots & A_{ji} & \cdots\\ & \vdots & \end{pmatrix}.
$$

但前提是找到一个可作用的线性空间。

所有上述对应的矩阵集合 $A(G)=\{\dots,A(g_\alpha),\dots\}$ 构成群的一个表示：

$$
\begin{aligned}
g_\alpha g_\beta\varphi_i&=g_\alpha\sum_j A_{ji}(g_\beta)\varphi_j=\sum_{j,k}A_{ji}(g_\beta)A_{kj}(g_\alpha)\varphi_k ,\\
g_\alpha g_\beta\varphi_i&=\sum_k A_{ki}(g_\alpha g_\beta)\varphi_k
\quad\Longrightarrow\quad A_{ki}(g_\alpha g_\beta)=\sum_j A_{kj}(g_\alpha)A_{ji}(g_\beta),
\end{aligned}
$$

即有矩阵等式 $A(g_\alpha)A(g_\beta)=A(g_\alpha g_\beta)$。

## 1.3　物理应用中常见的基

1.  $E^3$ 的直角坐标系 $\{\vec i,\vec j,\vec k\}$；

2.  函数基：正交完备的函数集合 $\{\varphi_j(\vec r)\mid j=1,2,\dots,n\}$，张成函数空间。 基函数有正交性 $\int\varphi_i^*(\vec r)\varphi_j(\vec r)\,d\vec r=\delta_{ij}$， 且函数空间中任意波函数可用它们展开：$\Phi(\vec r)=\sum_i c_i\varphi_i(\vec r)$。

## 1.4　从坐标基到函数基

群 $G$ 的元素作用于 $\vec r$：$\vec r\to\vec r\,{}'=g\vec r$，$g\in G$。此时再选函数空间 $W$ 作为表示空间，分两步：

1.  选择 $V$ 中一组矢量基 $\{\dots,\vec e_i,\dots\}$，自然得 $G$ 的一个基本表示 $A(G)$；

2.  再考虑群元素对函数基的作用。在 $g$ 作用下，自变量 $\vec r$ 与函数形式均发生变化：

$$
\vec r\to\vec r\,{}'=g\vec r,\qquad \varphi_i(\vec r)\to\varphi_i'(\vec r\,{}')\triangleq(g\circ\varphi_i)(\vec r\,{}').
$$

不仅改变了自变量 $\vec r\to\vec r\,{}'=g\vec r$，还改变函数形式 $\varphi\to\varphi'$。

新的函数基为 $\{\dots,\varphi_i'(\vec r\,{}'),\dots\}$。$\varphi_i'(\vec r\,{}')$ 还不能直接用原函数基展开，因为自变量不同 （$\vec r\to\vec r\,{}'$ 的变换可能改变定义域，甚至在不同基下）。

**出发点**：变换前后函数值不变，

$$
\varphi'(\vec r\,{}')=\varphi(\vec r)\quad\Longrightarrow\quad\varphi'(g\vec r)=\varphi(\vec r).
$$

例如温度场不依赖于基底选择。

**主动观点**：$\varphi_i'(\vec r)=\varphi_i(g^{-1}\vec r)$。即 $\varphi_i'(\vec r)$ 为原参考系上的新函数，它在 $\vec r$ 处的值为原函数在 $g^{-1}\vec r$ 处的值。 由于 $\varphi_i(g^{-1}\vec r)\in W$，$\varphi_i'(\vec r)=\varphi_i(g^{-1}\vec r)$ 可用原函数基展开：

$$
\varphi_i'(\vec r)=\varphi_i(g^{-1}\vec r)=\sum_j B_{ji}(g)\,\varphi_j(\vec r).
$$

对应关系已解决，还应证明它保持表示的要求（乘法关系）。

## 1.5　求群表示的例子

**例 1**　 所有元素都对应单位矩阵 $\Rightarrow$ **恒等表示**（identity representation）。

**例 2**　 绕空间固定轴 $\vec k$ 的转动群 $SO(2)=\{C_k(\theta)\}$ 的表示（对应什么矩阵？）。 正交归一基为 $\{\vec i,\vec j,\vec k\}$。给出群元素作用于这些基矢的结果，并用 $\vec i,\vec j,\vec k$ 的线性组合表示（用 $\vec i,\vec j,\vec k$ 展开）：

$$
\begin{aligned}
\vec i\,{}'&=C_k(\theta)\vec i=\cos\theta\,\vec i+\sin\theta\,\vec j+0\,\vec k,\\
\vec j\,{}'&=C_k(\theta)\vec j=-\sin\theta\,\vec i+\cos\theta\,\vec j+0\,\vec k,\\
\vec k\,{}'&=C_k(\theta)\vec k=0\,\vec i+0\,\vec j+1\,\vec k .
\end{aligned}
$$

注意此顺序为 $\vec e_i\,{}'=\sum_j A_{ji}\vec e_j$：$\vec e_i\,{}'$ 的展开系数排成矩阵的第 $i$ 列。从而矩阵表示为（矩阵元记作 $A_{ij}$）

$$
A(C_k(\theta))=\begin{pmatrix}\cos\theta&-\sin\theta&0\\ \sin\theta&\cos\theta&0\\ 0&0&1\end{pmatrix}.
$$

**例 3** $D_3$ 群的表示　

1.  取表示空间为 $E^3$，令正交基为 $\{\vec i,\vec j,\vec k\}$，原点在三角形重心。$D_3$ 有 $a,b$ 两个生成元，只需考虑 $a,b$ 即可。

![图 1](/posts/group-theory-note-2/fig_1.png)

对于 $a$ 的作用：

$$
\begin{cases}\vec i\,{}'=a\vec i=-\vec i\\ \vec j\,{}'=a\vec j=\vec j\\ \vec k\,{}'=a\vec k=-\vec k\end{cases}
\qquad A(a)=\begin{pmatrix}-1&0&0\\0&1&0\\0&0&-1\end{pmatrix};
$$

而对于 $b$ 的作用：

$$
\begin{cases}\vec i\,{}'=b\vec i=\tfrac12\vec i+\tfrac{\sqrt3}{2}\vec j+0\vec k\\[2pt] \vec j\,{}'=b\vec j=\tfrac{\sqrt3}{2}\vec i-\tfrac12\vec j+0\vec k\\[2pt] \vec k\,{}'=b\vec k=0\vec i+0\vec j-1\vec k\end{cases}
\qquad A(b)=\begin{pmatrix}\tfrac12&\tfrac{\sqrt3}{2}&0\\ \tfrac{\sqrt3}{2}&-\tfrac12&0\\ 0&0&-1\end{pmatrix}.
$$

$\Rightarrow$ 从而可生成群内所有元素：

$$
\begin{aligned}
A(e)&=A(a)^2=A(b)^2=\begin{pmatrix}1&0&0\\0&1&0\\0&0&1\end{pmatrix}, &
A(c)&=A(b)A(a)A(b)=\begin{pmatrix}\tfrac12&-\tfrac{\sqrt3}{2}&0\\ -\tfrac{\sqrt3}{2}&-\tfrac12&0\\ 0&0&-1\end{pmatrix},\\
A(d)&=A(a)A(b)=\begin{pmatrix}-\tfrac12&-\tfrac{\sqrt3}{2}&0\\ \tfrac{\sqrt3}{2}&-\tfrac12&0\\ 0&0&1\end{pmatrix}, &
A(f)&=A(b)A(a)=\begin{pmatrix}-\tfrac12&\tfrac{\sqrt3}{2}&0\\ -\tfrac{\sqrt3}{2}&-\tfrac12&0\\ 0&0&1\end{pmatrix}.
\end{aligned}
$$

1.  选取 6 维函数空间作为表示空间，基为

$$
\{\phi_1(\vec r)=x^2,\ \phi_2(\vec r)=y^2,\ \phi_3(\vec r)=z^2,\ \phi_4(\vec r)=xy,\ \phi_5(\vec r)=yz,\ \phi_6(\vec r)=zx\}.
$$

先考虑 $a$ 的作用。由 1 的讨论， $\left(\begin{smallmatrix}x'\\y'\\z'\end{smallmatrix}\right)=\left(\begin{smallmatrix}-1&&\\&1&\\&&-1\end{smallmatrix}\right)\left(\begin{smallmatrix}x\\y\\z\end{smallmatrix}\right)$，且 $a=a^{-1}$。 作用于基，有 $a\circ\phi_1(\vec r)=\phi_1'(\vec r)=\phi_1(a^{-1}\vec r)=(x')^2=(-x)^2=x^2=1\,\phi_1(\vec r)$。类似地，

$$
\begin{cases}
a\circ\phi_1(\vec r)=\phi_1(a^{-1}\vec r)=(x')^2=(-x)^2=x^2=1\,\phi_1(\vec r)\\
a\circ\phi_2(\vec r)=\phi_2(a^{-1}\vec r)=(y')^2=y^2=1\,\phi_2(\vec r)\\
a\circ\phi_3(\vec r)=\phi_3(a^{-1}\vec r)=(z')^2=(-z)^2=z^2=1\,\phi_3(\vec r)\\
a\circ\phi_4(\vec r)=\phi_4(a^{-1}\vec r)=x'y'=(-x)y=-xy=-1\,\phi_4(\vec r)\\
a\circ\phi_5(\vec r)=\phi_5(a^{-1}\vec r)=y'z'=y(-z)=-yz=-1\,\phi_5(\vec r)\\
a\circ\phi_6(\vec r)=\phi_6(a^{-1}\vec r)=z'x'=(-z)(-x)=zx=1\,\phi_6(\vec r)
\end{cases}
$$

写成矩阵形式 $(\phi_1',\dots,\phi_6')=(\phi_1,\dots,\phi_6)\,A(a)$，得

$$
A(a)=\operatorname{diag}(1,\ 1,\ 1,\ -1,\ -1,\ 1).
$$

类似地得到 6 维方阵的群表示。（维度越高越可能同构。）

以上群表示一般要求群 $G$ 中的元素 $g$ 物理意义明显。

## 2　表示的等价性

群的表示 $\Rightarrow$ 某个基底下的矩阵集合；基底可任取 $\Rightarrow$ $\infty$ 种表示。

**问题**：多少个“独立”的表示才能将群的本质完全反映？

> **【等价表示】**
>
> 若 $A(G)=\{\dots,A(g),\dots\}$ 为 $G=\{\dots,g,\dots\}$ 的一个表示，则（$X$ 非奇异）
> 
> $$A'(G)=XA(G)X^{-1}=\{\dots,XA(g)X^{-1},\dots\}$$
>
> 也为 $G$ 的一个表示，称 $A'$ 与 $A$ **等价**（equivalent）。相似变换下乘法关系不变。
>

等价表示 $\Rightarrow$ 同一个群在不同基上的表示。设表示空间 $V$ 上有两组不同的基 $\varphi=\{\dots,\varphi_i,\dots\}$、$\varphi'=\{\dots,\varphi_i',\dots\}$，有如下关系（$S$：过渡矩阵）：

$$
\begin{aligned}
\varphi_i'&=\sum_j S_{ji}\varphi_j,\qquad g_\alpha\varphi_i=\sum_j A_{ji}(g_\alpha)\varphi_j,\\
g_\alpha\varphi_i'&=g_\alpha\sum_j S_{ji}\varphi_j=\sum_{j,k}S_{ji}A_{kj}(g_\alpha)\varphi_k
=\sum_{j,k,l}S_{ji}A_{kj}(g_\alpha)(S^{-1})_{lk}\varphi_l'\\
&=\sum_j\big(S^{-1}AS\big)_{ji}\varphi_j' .
\end{aligned}
$$

从而 $A'(G)=S^{-1}A(G)S$（即定义中 $X=S^{-1}$）。

## 3　表示的可约性

**表示的可约性**（reducibility of representation）：选取适当基底，使表示矩阵有**块结构**（block structure）：

$$
\left(\begin{array}{c|c}A&B\\\hline 0&C\end{array}\right)\ \Rightarrow\ \text{有块结构},\qquad
\left(\begin{array}{c|c}A&0\\\hline 0&C\end{array}\right)\ \Rightarrow\ \text{对角块结构}.
$$

## 3.1　可约表示

> **【可约表示】**
>
> 若 $A(G)$ 存在等价表示 $A'(G)=XA(G)X^{-1}$（$X$ 为非奇异矩阵）具有三角块结构，即 $\forall g\in G$ 有
> 
> $$A'(g)=\begin{pmatrix}C(g)&N(g)\\0&B(g)\end{pmatrix},$$
>
> 所有表示矩阵都有同样的块结构，则称 $A(G)$ 为**可约表示**（reducible representation）。
>

$A'(G)$ 中的 2 个对角块方阵 $C(G)$ 与 $B(G)$ 均为群的表示：

$$
\begin{aligned}
A'(g_\alpha)A'(g_\beta)&=\begin{pmatrix}C(g_\alpha)&N(g_\alpha)\\0&B(g_\alpha)\end{pmatrix}\begin{pmatrix}C(g_\beta)&N(g_\beta)\\0&B(g_\beta)\end{pmatrix}\\
&=\begin{pmatrix}C(g_\alpha)C(g_\beta)&C(g_\alpha)N(g_\beta)+N(g_\alpha)B(g_\beta)\\0&B(g_\alpha)B(g_\beta)\end{pmatrix},
\end{aligned}
$$

另一方面 $A'(g_\alpha g_\beta)=\begin{pmatrix}C(g_\alpha g_\beta)&N(g_\alpha g_\beta)\\0&B(g_\alpha g_\beta)\end{pmatrix}$，从而有

$$
C(g_\alpha)C(g_\beta)=C(g_\alpha g_\beta),\qquad B(g_\alpha)B(g_\beta)=B(g_\alpha g_\beta).
$$

$\Rightarrow$ 可用于约化群的表示。

**从表示空间来看**，可约表示 $A'(G)$ 具有 $\left(\begin{smallmatrix}C&N\\0&B\end{smallmatrix}\right)$ 的形式 $\Rightarrow$ 表示空间 $V$ 存在一个 $G$ 不变的真子空间 $W$：$\forall g\in G$，$\forall y\in W$，$A(g)y\in W$（不会跑出此子空间）。从而

$$
V=W\oplus W^\perp=\{\underbrace{e_1,\dots,e_m}_{W},\ \underbrace{e_{m+1},\dots,e_n}_{W^\perp}\}, \qquad
y=\sum_{i=1}^m y_ie_i=\begin{pmatrix}y_i\\0\end{pmatrix}\begin{matrix}\}\ m\text{ 行}\\ \}\ n-m\text{ 行}\end{matrix},
$$

$$
A'(g)=\begin{pmatrix}C&N\\0&B\end{pmatrix}\ \Rightarrow\ A'(g)y=\begin{pmatrix}Cy\\0\end{pmatrix}.
$$

此处 $A'$ 为相似变换后的结果 $\Rightarrow$ 原本的 $A$ 可能没有三角块结构，但有不变子空间。

$N(g)\neq0$ 时，$W^\perp$ 不是不变子空间，从而称为**不可分表示**（indecomposable representation），或“可约但不完全可约”的表示。

## 3.2　完全可约表示

> **【完全可约表示】**
>
> 若 $\exists\,A'(G)=XA(G)X^{-1}=\begin{pmatrix}C(g)&0\\0&B(g)\end{pmatrix}$（$\forall g\in G$）， 则称 $A(G)$ 为**完全可约表示**（completely reducible representation）。此时 $W$、$W^\perp$ 均为不变子空间。

## 3.3　不可约表示

**小结**：群表示的可约性与表示空间是否存在群不变的真子空间紧密相关；不存在群不变真子空间的表示即**不可约表示**（irreducible representation）。

1.  可推广到有多个不可约子空间的情形；

2.  已知群的若干不可约表示，通过矩阵直和可构造一系列群表示——没有实质的新内容。

故我们关注的群表示目标进一步缩小 $\to$ **找出所有不等价的不可约表示**。

**例 1**　 任何群的一维表示均不可约，因为矩阵 $\to$ 标量。

**例 2**　 $G_2^c=\{a,\ a^2=e\}$ 有 2 个 1 维表示：

$$
A^1(e)\to1,\ A^1(a)\to1;\qquad A^2(e)\to1,\ A^2(a)\to-1.
$$

用矩阵直和构造 2 维表示：$A(e)\to\left(\begin{smallmatrix}1&\\&1\end{smallmatrix}\right)$，$A(a)\to\left(\begin{smallmatrix}1&\\&-1\end{smallmatrix}\right)$，本质上没有新内容。

**例 3**　 实数加法群 $\tilde{\mathbb R}$。给定常数 $k$，令 $A_k(x)=e^{kx}$，则 $A_k(x+x')=A_k(x)A_k(x')=e^{k(x+x')}$。 $\tilde{\mathbb R}$ 有 $\infty$ 多个不等价的不可约表示。

**例 4** $\tilde{\mathbb R}$ 的 2 维表示　 $A(x)=\begin{pmatrix}1&0\\x&1\end{pmatrix}$， $A(x_1)A(x_2)=\begin{pmatrix}1&0\\x_1&1\end{pmatrix}\begin{pmatrix}1&0\\x_2&1\end{pmatrix}=\begin{pmatrix}1&0\\x_1+x_2&1\end{pmatrix}$。

此 2 维表示可约：存在一个 $\tilde{\mathbb R}$ 的不变子空间 $W$，$e_1=\left(\begin{smallmatrix}0\\1\end{smallmatrix}\right)$，$\forall\vec r\in W$， $\vec r=r_1e_1=\left(\begin{smallmatrix}0\\r_1\end{smallmatrix}\right)$， $A(x)\vec r=\left(\begin{smallmatrix}1&0\\x&1\end{smallmatrix}\right)\left(\begin{smallmatrix}0\\r_1\end{smallmatrix}\right)=\left(\begin{smallmatrix}0\\r_1\end{smallmatrix}\right)\in W$。 但互补空间 $\overline W$ 不是 $\tilde{\mathbb R}$ 不变的，故此 2 维表示**可约不可分**。

**例 5** $SO(2)=\{C_k(\theta)\}$　 选表示空间为 3 维酉空间 $V$，正交归一基 $\{\vec i,\vec j,\vec k\}$。取

$$
A(C_k(\theta))=\begin{pmatrix}\cos\theta&-\sin\theta&0\\ \sin\theta&\cos\theta&0\\0&0&1\end{pmatrix},\qquad
X=\begin{pmatrix}1&i&0\\ i&1&0\\ 0&0&1\end{pmatrix},\qquad
XA(C_k(\theta))X^{-1}=\begin{pmatrix}e^{i\theta}&&\\&e^{-i\theta}&\\&&1\end{pmatrix}.
$$

$A(C_k(\theta))$ 为完全可约表示。相应地，表示空间 $V$ 可分解为 3 个互补的 $SO(2)$ 不变子空间的直和。

**例 6** 约化 $D_3$ 群的 3 维表示　 $A(D_3)$ 所有元素均有对角块结构（§1 例 3）：

$$
A(a)=\begin{pmatrix}-1&&\\&1&\\&&-1\end{pmatrix},\quad
A(b)=\begin{pmatrix}\tfrac12&\tfrac{\sqrt3}{2}&0\\ \tfrac{\sqrt3}{2}&-\tfrac12&0\\0&0&-1\end{pmatrix},\quad
A(e),\ A(c),\ A(d),\ A(f)\ \text{同 §1 例 3}.
$$

**1 维不可约表示**：$A_1(e,d,f)=1$，$A_1(a,b,c)=-1$。

**2 维不可约表示**：

$$
\begin{aligned}
\Gamma(e)&=\begin{pmatrix}1&0\\0&1\end{pmatrix}, &
\Gamma(d)&=\begin{pmatrix}-\tfrac12&-\tfrac{\sqrt3}{2}\\ \tfrac{\sqrt3}{2}&-\tfrac12\end{pmatrix}, &
\Gamma(f)&=\begin{pmatrix}-\tfrac12&\tfrac{\sqrt3}{2}\\ -\tfrac{\sqrt3}{2}&-\tfrac12\end{pmatrix},\\
\Gamma(a)&=\begin{pmatrix}-1&0\\0&1\end{pmatrix}, &
\Gamma(b)&=\begin{pmatrix}\tfrac12&\tfrac{\sqrt3}{2}\\ \tfrac{\sqrt3}{2}&-\tfrac12\end{pmatrix}, &
\Gamma(c)&=\begin{pmatrix}\tfrac12&-\tfrac{\sqrt3}{2}\\ -\tfrac{\sqrt3}{2}&-\tfrac12\end{pmatrix}.
\end{aligned}
$$

它们是群表示的“积木”：其他表示不过是它们的矩阵直和。 $\Gamma$ 无法同时对角化，也无法用相似变换对角化 $\Rightarrow$ $\Gamma$ 不可约。

$\Gamma$ 的基 $\{\vec i,\vec j\}$ 张成 $D_3$ 不变子空间 $W$，$\{\vec k\}$ 张成 $D_3$ 的另一个不变子空间 $W^\perp$ $\Rightarrow$ $E^3=W\oplus W^\perp$。

## 4　表示的幺正性

> **【幺正表示】**
>
> 若所有表示矩阵均为幺正矩阵（unitary），则称为**幺正表示**（unitary representation）：
> 
> $$A^\dagger(g)=A^{-1}(g)=A(g^{-1}).$$
>

荷载幺正表示的表示空间 $\to$ 复内积空间。

**例 1**　 $D_3$ 群的 3 维表示 $\to$ 幺正（unitary）。

> **【定理】**
>
> 幺正表示可约 $\Rightarrow$ 完全可约。

*证明.* 设 $A(G)$ 为群 $G$ 的一个可约的幺正表示，表示空间 $V$ 为酉空间。 可约性 $\Rightarrow$ $V$ 中有不变真子空间 $W$：$\forall y\in W$，$g\in G$，$A(g)y\in W$。 $V$ 可分解为 $W$ 及其正交补子空间 $W^\perp$ 的直和，

$$
W^\perp=\{x\in V\mid\langle x|y\rangle=0,\ \forall y\in W\}.
$$

只需证明 $W^\perp$ 也是 $G$ 的不变子空间：$\forall x\in W^\perp$，$y\in W$，

$$
\langle A(g)x|y\rangle=\langle x|A^\dagger(g)y\rangle=\langle x|A(g^{-1})y\rangle=\langle x|y'\rangle=0\qquad(y'=A(g^{-1})y\in W).
$$

从而 $W^\perp$ 也是 $G$ 的不变子空间。 $\square$

**推论.** 有限维幺正表示 $\to$ 可分解为几个不可约幺正表示的直和。

对于一个有限群，求其表示的任务 $\to$ **全部的、不等价的、不可约的、幺正的表示**。

**小结.**

$$
\begin{array}{lll}
\hline
\text{(1) 等价性} & A'(G)=X^{-1}A(G)X\ \text{与}\ A(G)\ \text{等价} & \text{equivalent}\\\hline
\text{(2) 可分性（可约性）} & \begin{pmatrix}C&N\\0&B\end{pmatrix} & \text{indecomposable}\\[10pt]
 & \begin{pmatrix}C&0\\0&B\end{pmatrix} & \text{completely reducible}\\[10pt]
 & \text{不能再约化（本质）} & \text{irreducible}\\\hline
\text{(3) 幺正性} & \text{后面会看到幺正性具有普遍意义} & \\\hline
\end{array}
$$

不可约性与对称性、量子数相关。

## 5　理论和应用

## 5.1　Maschke 定理

> **【Maschke 定理】**
>
> 有限群在内积空间上的任意一个表示都等价于一个幺正表示。

上面所述通常称为有限群表示的幺正性定理。

*证明.* 设 $n$ 阶群 $G$ 在内积空间 $V$ 上有一非幺正表示 $A$：$\exists\,(A(g_i)x|A(g_i)y)\neq(x|y)$。 现在证明 $V$ 上存在一个非奇异线性方阵 $X$，使 $A$ 的等价表示 $X^{-1}AX$ 是幺正的。

**定义新内积**

$$
\langle x|y\rangle=\frac1n\sum_{j=1}^n\big(A(g_j)x\,\big|\,A(g_j)y\big).
$$

由**重排定理**，

$$
\begin{aligned}
\langle A(g_i)x|A(g_i)y\rangle&=\frac1n\sum_{j=1}^n\big(A(g_i)A(g_j)x\,\big|\,A(g_i)A(g_j)y\big)
=\frac1n\sum_{k=1}^n\big(A(g_k)x\,\big|\,A(g_k)y\big)=\langle x|y\rangle .
\end{aligned}
$$

**在新内积下，$A$ 为幺正表示。**

设 $e=\{e_1,\dots,e_n\}$ 为 $V$ 在内积 $(\cdot|\cdot)$ 下的一组基，$f=\{f_1,\dots,f_n\}$ 为新内积 $\langle\cdot|\cdot\rangle$ 下的一组基，均正交归一： $(e_i|e_j)=\delta_{ij}=\langle f_i|f_j\rangle$。

**问题**：怎样将 $e$-basis 与 $f$-basis 联系？令 $f_i=Xe_i$，必然存在这样的矩阵 $X$，$(e_j|f_i)=(e_j|X|e_i)$。从而

$$
\langle Xx|Xy\rangle=\sum_{i,j}\langle x_if_i|y_jf_j\rangle=\sum_{i,j}x_i^*y_j\langle f_i|f_j\rangle=\sum_i x_i^*y_i=(x|y).
$$

于是

$$
\big(X^{-1}A(g_i)Xx\,\big|\,X^{-1}A(g_i)Xy\big)
\overset{\text{新内积定义}}{=}\langle A(g_i)Xx|A(g_i)Xy\rangle
\overset{\text{重排定理}}{=}\langle Xx|Xy\rangle=(x|y),
$$

从而 $X^{-1}AX$ 为幺正表示。 $\square$

**几何意义**：给定内积空间 $\Rightarrow$ 选一组正交归一基，幺正变换的相应矩阵为幺正矩阵；若选取一组非正交基，对应矩阵就是非幺正的。

$\Rightarrow$ 有限群的表示可约 $\to$ 完全可约（先化为幺正表示，再用 §4 的定理）。

**有限群表示的中心任务**：**寻求所有不等价、不可约的幺正表示**（非幺正表示总可变为幺正表示）。

## 5.2　Schur 引理

（Schur，1905）矩阵理论 $\to$ 群表示理论 $\to$ 不等价不可约表示满足的正交性定理。

> **【Schur 引理 1（仅适用于复表示）】**
>
> 若 $\exists\,M$ 与群 $G$ 的一个不可约表示 $A$ 的所有表示矩阵对易：$[M,A(g)]=0$，$\forall g\in G$， 则 $M$ 一定为常数矩阵：
> 
> $$M=\lambda I=\lambda\begin{pmatrix}1&&\\&\ddots&\\&&1\end{pmatrix}.$$
>

由于必然有 $[I,A]=0$，故若解出 $M\neq\lambda I$ 的解，则表示可约。 这提供了判断表示是否可约的依据：若 $M$ 满足 $[M,A(G)]=0$，

- 若 $M$ 仅为常数矩阵 $\Rightarrow$ 不可约；

- 若有非常数的 $M$ $\Rightarrow$ 可约。

**例 1** $SO(2)=\{C_k(\theta)\}$ 的 2 维表示 $A=\left(\begin{smallmatrix}\cos\theta&-\sin\theta\\ \sin\theta&\cos\theta\end{smallmatrix}\right)$ 的可约性　 令 $M=\left(\begin{smallmatrix}a&b\\c&d\end{smallmatrix}\right)$，代入 $[M,A]=0$ 得 4 元方程组，解得 $a=d$，$b=-c$。 $M$ 不是常数矩阵 $\Rightarrow$ $A$ 为可约表示（还可证明它完全可约）。

**例 2** 任何 Abel 群的所有不可约表示均为 1 维的　 若 $A(\mathcal R)$ 为 Abel 群 $\mathcal R=\{\dots,a,\dots\}$ 的一个不可约表示，乘法关系保持不变要求

$$
\forall\,a,a'\in\mathcal R:\quad A(a)A(a')=A(a')A(a)\qquad\text{（尚不知维度）}.
$$

此即存在一个与所有 $A(\mathcal R)$ 对易的矩阵 $M=A(a)$，且 $a$ 可任取（Abel）。 由 Schur 引理 1（不可约，且存在 $M$ 与之对易）$\Rightarrow$ $\forall a'\in\mathcal R$，$A(a')=M(a')\,I$，其中 $M(a')$ 是一个复数。 若 $A(\mathcal R)$ 不可约，则一定是 1 维的。

**例 3** 2 维旋转群 $SO(2)=\{C_k(\theta)\}$ 的不可约表示　 $SO(2)$ 为 Abel 群，不可约表示必为 1 维：$A(C_k(\theta))=a(\theta)$，$a(\theta)$ 为复值连续函数，且

$$
a(\theta_1+\theta_2)=a(\theta_1)a(\theta_2)
\ \overset{\ \frac{d}{d\theta_1}\big|_{\theta_1=0}\ }{\Longrightarrow}\ a'(\theta_2)=a'(0)a(\theta_2)
\ \Rightarrow\ a(\theta)=a(0)\,e^{a'(0)\theta}.
$$

令 $a'(0)=im$，$a(0)=1$ $\Rightarrow$ 幺正（unitary）；周期边条件 $a(\theta)=a(\theta+2\pi)$ $\Rightarrow$ $m\in\mathbb Z$。 从而得到 $SO(2)$ 所有不可约的幺正表示 $a_m(\theta)=e^{im\theta}$。 它们是否不等价？1 维时 $Xa(\theta)X^{-1}=a(\theta)$，所以不同 $m$ 的表示互不等价。

> **【Schur 引理 2】**
>
> 设 $A$、$B$ 均为 $G$ 的**不等价的不可约表示**，维数分别为 $S_A$、$S_B$。若 $\exists$ $S_B\times S_A$ 矩阵 $M$ 使
> 
> $$\underset{(S_B\times S_A)(S_A\times S_A)}{MA(g)}=\underset{(S_B\times S_B)(S_B\times S_A)}{B(g)M},\qquad\forall g\in G,$$
>
> 则必有 $M=0$。
>

**逆命题**：判断维数相等的表示是否等价的判据——若 $S_A=S_B$，$\exists\,M\neq0$ 使 $MA=BM$，则 $A$、$B$ 等价。

## 6　群函数与群表示函数

为更简洁地表述和理解正交性定理与完备性定理，引入群函数的概念。

> **【群函数】**
>
> 若存在群 $G=\{\dots,g_i,\dots\}$ 到 $\mathbb C$ 内的映射 $\varphi:\ g_i\mapsto\varphi(g_i)$，$\varphi(g_i)$ 为复数（映到数域）， 则称 $\varphi(g_i)$ 为 $G$ 上的**群函数**（group function）。

> **【定理】**
>
> $n$ 阶有限群仅有 $n$ 个线性独立的群函数。

$n$ 阶群 $G=\{\dots,g_i,\dots\}$ 的 $n$ 个群函数 $f_i(g_j)=\delta_{ij}$；任何 $\varphi(g_i)$ 都可用 $\{f_k(g_i)\}$ 展开：

$$
\varphi(g_i)=\sum_{k=1}^n\varphi_kf_k(g_i)\qquad(\varphi_k=\varphi(g_k)).
$$

$\operatorname{Span}\{f_k(g_i)\mid k=1,2,\dots,n\}$ $\to$ 群函数空间 $V_G$。

$V_G$ 中可引入（对群函数的）内积 $\langle\cdot|\cdot\rangle$：

$$
\langle\varphi_k|\varphi_l\rangle\equiv\frac1n\sum_{i=1}^n\varphi_k^*(g_i)\varphi_l(g_i).
$$

在此内积下 $\{f_k(g_i)\mid k=1,\dots,n\}$ 正交但不归一：

$$
\langle f_k|f_l\rangle=\frac1n\sum_{i=1}^nf_k^*(g_i)f_l(g_i)=\frac1n\sum_{i=1}^n\delta_{ik}\delta_{il}=\frac1n\delta_{kl},
$$

所以 $\{\sqrt n\,f_k(g_i)\mid k=1,2,\dots,n\}$ $\Rightarrow$ $V_G$ 的正交归一基。

> **【群表示函数】**
>
> $A(G)$ 为 $G$ 的一个表示，$A(g)$ 为矩阵 $\Rightarrow$ $A_{ij}(g)$ 为 $G$ 上的函数。 它由群表示（group representation）而来，故称为**群表示函数**（group representation function）。

- $A(G)$ 的维度为 $S_A$ $\Rightarrow$ $S_A^2$ 个群表示函数。

- 反之，给定 $g\in G$，$S_A^2$ 个群表示函数给出 $A_{ij}(g)$ 的集合 $\Rightarrow$ $g$ 的表示矩阵 $A(g)=\left(\begin{smallmatrix}\square&\square&\cdots&\square\\ \square&\square&\cdots&\square\\ \vdots&\vdots&\ddots&\vdots\\ \square&\square&\cdots&\square\end{smallmatrix}\right)$。

- 独立的群函数 $\to$ 群函数空间，$n$ 维（$n$ 为群的阶）。

- 独立的群表示函数 $\to$ 张成线性空间（群表示函数空间）。

## 7　正交性定理与完备性定理

**正交性定理**（orthogonality theorem）与**完备性定理**（completeness theorem）给出不等价、不可约、幺正表示的矩阵元之间的关系。

> **【正交性定理】**
>
> $n$ 阶有限群有不等价、不可约的幺正表示 $A^{(p)}(G)$ 与 $A^{(r)}(G)$，它们的表示维数分别为 $S_p$ 与 $S_r$， 则由 $A^{(p)}(G)$ 产生的 $S_p^2$ 个群表示函数 $A^{(p)}_{\mu\nu}(g_k)$ 与由 $A^{(r)}(G)$ 产生的 $S_r^2$ 个群表示函数 $A^{(r)}_{\mu'\nu'}(g_k)$ 满足
> 
> $$\big\langle A^{(p)}_{\mu\nu}\big|A^{(r)}_{\mu'\nu'}\big\rangle\equiv\frac1n\sum_{k=1}^nA^{(p)*}_{\mu\nu}(g_k)A^{(r)}_{\mu'\nu'}(g_k)=\frac1{S_p}\delta_{pr}\delta_{\mu\mu'}\delta_{\nu\nu'}.$$
>

> **【完备性定理】**
>
> 有限群 $G$ 的全部不等价不可约幺正表示 $A^{(i)}$（$i=1,2,\dots,q$）产生的群表示函数集合 $\{A^{(i)}_{\mu\nu}(g_k)\mid i=1,2,\dots,q;\ \mu,\nu=1,2,\dots,S_i\}$ 构成群表示函数空间上的一个完备集 $\iff$ 任意群函数 $\psi(g_k)$ 都可展开为 $\{A^{(i)}_{\mu\nu}(g_k)\}$ 的线性组合：
> 
> $$\psi(g_k)=\sum_{i\mu\nu}C^{(i)}_{\mu\nu}A^{(i)}_{\mu\nu}(g_k).$$
>

$C^{(i)}_{\mu\nu}$ 为展开系数，$C^{(i)}_{\mu\nu}=S_i\big\langle A^{(i)}_{\mu\nu}\big|\psi\big\rangle$。

**结论**：有限群 $G$ 的不等价不可约幺正表示 $A^{(i)}$（$i=1,2,\dots,q$）产生的群表示函数集合（所有表示的每一个矩阵元）

$$
\{\sqrt{S_i}\,A^{(i)}_{\mu\nu}(g_k)\mid i=1,2,\dots,q;\ \mu,\nu=1,2,\dots,S_i\}
$$

为群表示函数空间中的一组正交归一基，空间维数为 $\sum_iS_i^2$。另一方面，群函数空间的维度 $n$ $=$ 群的阶 $n$。

> **【Burnside 定理】**
>
> 有限群所有不等价、不可约表示的维数平方和 $=$ 群的阶：
> 
> $$n=\sum_iS_i^2.$$
>

这大大限制了有限群不等价、不可约表示的数目与维数。例如群的阶 $n<5$ $\Rightarrow$ 所有不可约表示均为 1 维。

**几何图像.** 一个群表示函数 $A^{(p)}_{\mu\nu}$ 可以看成一个矢量：

- $(p;\mu,\nu)$ $\Rightarrow$ 不同的矢量（$p$：不同的表示；$\mu,\nu$：群表示矩阵的下标）；

- $(g_k)$ $\Rightarrow$ 不同的 $k$ 为矢量的分量方向。

从而可以简单地把群表示函数空间理解为矢量空间：群表示函数的正交性定理 $\Rightarrow$ 矢量空间的正交性定理（正交归一性）。 群的阶 $n$ $\Rightarrow$ 矢量空间的总维数。

![图 2](/posts/group-theory-note-2/fig_2.png)

$$
\begin{array}{l|c|c}
\hline
 & \text{群表示函数空间} & \text{矢量空间}\\\hline
\text{矢量} & A^{(p)}_{\mu\nu} & \mathbf r_i\\
\text{矢量分量} & A^{(p)}_{\mu\nu}(g_1),\ A^{(p)}_{\mu\nu}(g_2),\ \dots,\ A^{(p)}_{\mu\nu}(g_n) & r_{i1},\ r_{i2},\ r_{i3}\\
\text{内积定义} & \big\langle A^{(p)}_{\mu\nu}\big|A^{(r)}_{\mu'\nu'}\big\rangle=\tfrac1n\textstyle\sum_{k=1}^nA^{(p)*}_{\mu\nu}(g_k)A^{(r)}_{\mu'\nu'}(g_k) & (\mathbf r_i|\mathbf r_j)=\textstyle\sum_{\alpha=1}^3r^*_{i\alpha}r_{j\alpha}\\
\text{正交归一性} & \big\langle A^{(p)}_{\mu\nu}\big|A^{(r)}_{\mu'\nu'}\big\rangle=\tfrac1{S_p}\delta_{pr}\delta_{\mu\mu'}\delta_{\nu\nu'} & (\mathbf r_i|\mathbf r_j)=\delta_{ij}\\
\text{正交归一基} & \{\dots,\sqrt{S_i}\,A^{(i)}_{\mu\nu}(g_k),\dots\} & \{\dots,\mathbf e_i\equiv\mathbf r_i,\dots\}\\
\text{完备性} & \psi(g_k)=\textstyle\sum_{i\mu\nu}C^{(i)}_{\mu\nu}A^{(i)}_{\mu\nu}(g_k) & \mathbf r=\textstyle\sum_{i=1}^3r_i\mathbf e_i\\\hline
\end{array}
$$

**例 1** （$D_3$ 的群表示函数）　 $D_3$ 的三维表示 $\to$ 1 维 $A_1$ 与 2 维 $\Gamma$（§3）。由 Burnside 定理

$$
6=1^2+2^2+x^2\ \Rightarrow\ x=1,
$$

还有一个 1 维表示：恒等表示 $S$。下表的 6 行即 6 个群表示函数：

$$
\begin{array}{c|cccccc}
\hline
\text{矢量} & e & d & f & a & b & c\\\hline
S & 1 & 1 & 1 & 1 & 1 & 1\\[2pt]
A_1 & 1 & 1 & 1 & -1 & -1 & -1\\[3pt]
\Gamma_{11} & 1 & -\tfrac12 & -\tfrac12 & -1 & \tfrac12 & \tfrac12\\[3pt]
\Gamma_{12} & 0 & -\tfrac{\sqrt3}{2} & \tfrac{\sqrt3}{2} & 0 & \tfrac{\sqrt3}{2} & -\tfrac{\sqrt3}{2}\\[3pt]
\Gamma_{21} & 0 & \tfrac{\sqrt3}{2} & -\tfrac{\sqrt3}{2} & 0 & \tfrac{\sqrt3}{2} & -\tfrac{\sqrt3}{2}\\[3pt]
\Gamma_{22} & 1 & -\tfrac12 & -\tfrac12 & 1 & -\tfrac12 & -\tfrac12\\\hline
\end{array}
$$

每一行是 6 维空间中的一个基矢，乘以 $\sqrt{S_i}$ 后正交归一。此处的内积定义为

$$
\frac1n\sum_{g\in G}A^{(i)*}_{\mu\nu}(g)A^{(i')}_{\mu'\nu'}(g).
$$

## 8　特征标理论

给定表示空间，群的表示也不唯一：选取不同的基可能得到不同的表示，它们之间由相似变换联系。 我们希望找出表示中不依赖于基的某些固有性质：

$$
\operatorname{Tr}(A)=\operatorname{Tr}(XAX^{-1})\ \Rightarrow\ \text{character（特征标）}.
$$

> **【特征标】**
>
> 设 $A=\{A(g_\alpha)\}$ 为 $G=\{g_\alpha\}$ 的一个表示。表示 $A$ 的**特征标**（character）为
> 
> $$\chi^A=\Big\{\dots,\ \chi^A(g_\alpha)=\sum_iA_{ii}(g_\alpha),\ \dots\Big\}\qquad(\text{trace}),$$
>
> $\chi^A(g_\alpha)$ 称为群元素 $g_\alpha$ 的特征标。
>

$\chi^A:\ G\to\mathbb C\ (\mathbb R)$ 是一个群函数；取值于 $\mathbb C$ 时称为复特征标。

**例 1** $D_3$ 的 3 个不等价不可约表示的特征标

$$
\begin{array}{c|cccccc}
 & e & d & f & a & b & c\\\hline
\chi^S & 1 & 1 & 1 & 1 & 1 & 1\\
\chi^{A_1} & 1 & 1 & 1 & -1 & -1 & -1\\
\chi^{\Gamma} & 2 & -1 & -1 & 0 & 0 & 0
\end{array}
$$

$\chi^{A_1}$ 在 $a,b,c$ 上为 $-1$：涉及空间反演。 由于单位元 $e\to I$，所以 $\chi(e)$ 反映表示的维数。

## 8.1　特征标的性质

1.  对群的某一表示，单位元的特征标 $\to$ 维数。

2.  等价表示（只差一个相似变换）的特征标相同。

3.  不可约幺正表示 $\to$ 特征标的模为 1（$\langle\cdot|\cdot\rangle$ 为群表示函数空间的内积）。 由幺正表示的正交性定理，只考虑对角元素：

$$
\frac1n\sum_{k=1}^nA^{(p)*}_{ii}(g_k)A^{(p)}_{i'i'}(g_k)=\frac1{S_p}\delta_{ii'}\quad(\delta_{pp}\delta_{ii'}\delta_{ii'}=\delta_{ii'}),
$$

对 $i,i'$ 求和 $\sum_i\sum_{i'}$：

$$
\frac1n\sum_{k=1}^n\chi^{(p)*}(g_k)\chi^{(p)}(g_k)=\frac1{S_p}\sum_i\sum_{i'}\delta_{ii'}=\frac1{S_p}S_p=1,
      \qquad\text{即}\ \langle\chi^{(p)}|\chi^{(p)}\rangle=1,
$$

其中 $\langle\chi^{(p)}|\chi^{(r)}\rangle=\frac1n\sum_{k=1}^n\chi^{(p)*}(g_k)\chi^{(r)}(g_k)$（$p,r$ 为不同表示的指标；已取迹，不再有维度指标）。 此性质可作为判断表示是否可约的判据。

4.  不等价的不可约幺正表示特征标正交：第 $p$、$r$ 个不可约表示的特征标满足 $\langle\chi^{(p)}|\chi^{(r)}\rangle=0$。 正交性定理中有 $\delta_{pr}$，将 $\delta_{\mu\mu'}\delta_{\nu\nu'}$ 部分取迹掉即可。

> **【特征标第一正交关系】**
>
> 综合 (3)(4) $\Rightarrow$ $\langle\chi^{(p)}|\chi^{(r)}\rangle=\delta_{pr}$。

1.  可约表示的特征标 $=$ 它包含的所有不可约表示特征标之和。

*证明.* $A$ 为 $G$ 的可约表示，则可约化为有限个不等价不可约表示的矩阵直和：

$$
A(g_k)=\bigoplus_{i=1}^q m_iA^{(i)}(g_k),\qquad g_k\in G.
$$

取迹即得 $\chi^A(g_k)=\sum_{i=1}^q m_i\chi^{(i)}(g_k)$。 $\square$

## 参考文献

1. 韩其智，孙洪洲．《群论》．北京：北京大学出版社，1987．
2. 阮东．群论讲义．清华大学物理系．
