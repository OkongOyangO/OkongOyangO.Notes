---
title: "🤕基础拓扑学note(3)｜代数拓扑——同调群速成"
date: 2022-01-20T15:56:22+08:00
draft: false
math: true
tags: ["Topology", "Algebraic Topology", "Mathematics", "Handwritten Notes"]
categories: ["Physics Notes"]
---

之前学拓扑，老师因为拖进度，所以没时间讲讲同调论🤡

<!--more-->

所以找了个dl帮俺速成，在此鸣谢 [@王锐腾-return](https://www.zhihu.com/people/6050dbcf6e9be9ad809c09cb6435f68d) ，感谢您的大恩大德🙏

速成的目的是搞懂同调群是啥，并且快速上手计算。因此，笔记分为一下几个part：

+ 同调群的直观几何含义

+ 同调需要的基本概念：单形、复形、链与链群

+ 边缘同态

+ 闭链与边缘链

+ 同调群

+ 映射到非 $\mathbb{Z}$ 的同调群的计算方法：万有系数定理

下面是笔记

**手写原稿 PDF：**[topology_03_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/topology_03/topology_03_handwritten.pdf)

**LaTeX 排版 PDF：**[topology_03_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/topology_03/topology_03_latex.pdf)

> 原文发表于知乎：<https://zhuanlan.zhihu.com/p/459892456>

---

## 0.　同调的几何直观含义

> **【同调的几何含义】**
>
> - $H_0(X)$：$k$ 个连通分支，$H_0(X)\cong\underbrace{\mathbb Z\oplus\mathbb Z\oplus\cdots\oplus\mathbb Z}_{k\text{ 个}}$；
>
> - $H_1(X)$：$k$ 个 1 维洞。例如 $H_1(T^2)\cong\mathbb Z\oplus\mathbb Z$。

$$
\text{同调}\ \Longleftarrow\ \text{同伦}\ \Longleftarrow\ \text{同胚}
$$

同调：研究洞的性质，好算。

## 1.　基本概念：单形、复形、链与链群

## 单形

**单形**（simplex） $\sigma$ 由 $\langle a_0\cdots a_p\rangle$ 定义：

$$
\sigma=\Big\{\vec x\in\mathbb R^n\ \Big|\ \vec x=\sum_{i=0}^{p}\lambda_ia_i,\ \ \sum_{i=0}^{p}\lambda_i=1,\ \ \lambda_i\ge0\Big\}.
$$

![图 1](/posts/basic-topology-note-3/fig_1.png)

## 复形

**复形**（complex） $K=\{\sigma_1,\cdots,\sigma_k\}$，由有限个单形组成。要求：

1.  $\sigma_i\cap\sigma_j$ 为 $K$ 中的单形或 $\varnothing$；

2.  $\sigma_i$ 的面（由 $a_0,\cdots,a_n$ 构成的单形）$\in K$。

**例 1**　

![图 2](/posts/basic-topology-note-3/fig_2.png)

## 链群

**链群**（chain group） $C_p(K)$ 是个群，元素为**链**（chain）：

$$
c_p:\ \underbrace{S_p(K)}_{K\text{ 中所有 }p\text{ 维单形}}\longrightarrow\mathbb Z\qquad\text{（映射）}
$$

$C_p(K)$ 为所有的链映射构成的。

![图 3](/posts/basic-topology-note-3/fig_3.png)

**链映射加法.**

$$
(c_p+d_p)\triangleq e_p,\qquad e_p(\sigma)\triangleq c_p(\sigma)+d_p(\sigma)\ \longrightarrow\ \text{Abel 群！}
$$

- 零元：全都映到 $0\in\mathbb Z$；

- 负元：$-c_p$。

对于每个 $p$ 维单形 $\sigma_i$，总能找到一条链 $c_p^{(i)}$，s.t. $c_p^{(i)}(\sigma_i)=1$，$c_p^{(i)}(\sigma_j)=0$（$j\neq i$），即

> **【单位链】**
> 
> $$c_p^{(i)}(\sigma_j)=\delta_{ij}.$$
>
> 那么之后仅考虑此 $\delta$-like 的链。可用加法构造所有 $c_p$ $\Rightarrow$ **有限生成群！**
>

## 2.　边缘同态

## (1)　$\partial$

$$
\partial:\ \underset{\text{链群}}{C_p(K)}\ \xrightarrow{\ \text{同态}\ }\ \underset{\text{链群}}{C_{p-1}(K)}
$$

$\sigma^p=\langle a_0,\cdots,a_p\rangle$ $\Rightarrow$ 用 $\delta_{ij}$ 对应一个链 $c_p^{(\sigma^p)}$，它映射到

> **【边缘】**
> 
> $$\partial\sigma^p=\tau_0-\tau_1+\tau_2-\tau_3+\cdots+(-1)^p\tau_p,\qquad \tau_i=\langle a_0\cdots a_{i-1}a_{i+1}\cdots a_p\rangle\ \ \text{（均已定向）}.$$
>

例如：

![图 4](/posts/basic-topology-note-3/fig_4.png)

**同态还要保持加法.** 群同态 $f:G\to H$（$G$、$H$ 为群）：$\forall g_1,g_2\in G$，$f(g_1\cdot g_2)=f(g_1)*f(g_2)$。对 $\partial$ 即

$$
\partial(\sigma^p+\pi^p)=\partial\sigma^p+\partial\pi^p .
$$

用线性扩张定义：$\forall c_p=\sum k_i\cdot\sigma_i$ （有限生成；$\sigma_i$ 代表单形决定的单位链）$\Rightarrow$ 定义

$$
\partial c_p=\sum k_i\cdot\partial\sigma_i ,\qquad \text{单形}\ \xrightarrow{\ \text{决定}\ }\ \text{生成元}\ \xrightarrow{\ \text{生成}\ }\ \text{链群}.
$$

## (2)　$\partial^2=0$

$$
\partial^2:\ C_p(K)\longrightarrow C_{p-1}(K)\longrightarrow C_{p-2}(K),\qquad c_p\longmapsto0 .
$$

由此 $B_p\triangleleft Z_p$ $\longrightarrow$ 可以作商 $Z_p/B_p$。

## 3.　闭链、边缘链

$\partial$ 是同态 $\Rightarrow$ 有 $\operatorname{Im}\partial$（像）与 $\operatorname{Ker}\partial$（核）。

一般地，设 $f:\ \text{群 }G\to\text{群 }H$ 是同态：

> **【像与核】**
> 
> $$\operatorname{Im}f=\{f(g)\mid g\in G\}\subset H,\qquad \operatorname{Ker}f=\{g\in G\mid f(g)=e_H\}\subset G .$$
>
> $\operatorname{Im}f$ 是 $H$ 的子群；$\operatorname{Ker}f$ （能映到单位元的元素）也是群，而且是 $G$ 的正规子群。
>

> **【同态第一基本定理】**
>
> $f:G\to H$ 同态，则
> 
> $$G/\operatorname{Ker}f\ \cong\ \operatorname{Im}f,\qquad [g]=g\operatorname{Ker}f .$$
>
> $G/\operatorname{Ker}f$：模去等价类。同构 = 同态 + 逆同态。
>

对 $\partial:C_p(K)\to C_{p-1}(K)$：

> **【闭链群与边缘链群】**
>
> $\operatorname{Ker}\partial=Z_p(K)$：**闭链群**（cycle group）；  
> $\operatorname{Im}\partial=B_{p-1}(K)\triangleleft C_{p-1}(K)$：**边缘链**（boundary）（正规子群）。  
> 闭链：链元素均映到 $0$；边缘链：元素均为某个链的边缘。

$\partial:\ C_{p+1}(K)\longrightarrow B_p(K)$，发现

$$
B_p(K)=\partial C_{p+1}(K)\ \triangleleft\ Z_p(K)\qquad\text{（因为 }\partial^2=0\text{）},
$$

边缘链一定为闭链。

**例 2**　

![图 5](/posts/basic-topology-note-3/fig_5.png)

## 4.　同调群

> **【同调群】**
> 
> $$H_p(K)\triangleq Z_p(K)/B_p(K) .$$
>
> 可以模去，因为 $B_p\triangleleft Z_p$。
>

**例 3** 2 维复形　 （复形的维数 = 最大维单形元素的维数）

![图 6](/posts/basic-topology-note-3/fig_6.png)

**$p>2$：** $H_p(K)=0$。

**$p=2$：** $C_2(K)$ 由 $\sigma=\langle a_0a_1a_2\rangle$ 生成，$\partial\sigma\neq0$。

$$
\forall c_2=k\cdot\sigma\ \Rightarrow\ \partial c_2=k\cdot\partial\sigma\neq0\ (k\neq0).
$$

$c_p$ 为闭链 $\iff$ $\partial c_p=0$。$\partial c_2=0$ 当且仅当 $c_2=0$ $\Rightarrow$ $Z_2(K)=0$，则 $B_2(K)\triangleleft Z_2(K)$ 必为 $0$。从而

$$
H_2(K)=0\qquad\text{（没有 2 维洞）}.
$$

**$p=1$**（算一维洞）：$l_1=\langle a_0a_1\rangle$，$l_2=\langle a_1a_2\rangle$，$l_3=\langle a_0a_2\rangle$，$l_4=\langle a_0a_3\rangle$，$l_5=\langle a_2a_3\rangle$。

来找所有闭链 $c_1\in Z_1(K)$（$\partial c_1=0$）。 任意链由 $l_i$ 线性组合生成：

$$
\forall c_1=\sum_ik_il_i\ \Rightarrow\ \partial c_1=0\ \Rightarrow\ \{k_i\}\text{ 的方程组},
$$

$$
k_1(a_1-a_0)+k_2(a_2-a_1)+k_3(a_2-a_0)+k_4(a_3-a_0)+k_5(a_3-a_2)=0 ,
$$

即 $(\cdots)a_0+(\cdots)a_1+\cdots=0$ $\Rightarrow$ 剩 2 个自由度，$Z_1(K)\cong\mathbb Z^2$。

再来找所有边缘链 $c_1\in B_1(K)$ （$\partial$(某个高维链 $c_{2}$)$=c_1$）： $\forall$ 2 维链 $c_2=k\cdot\sigma$ $\Rightarrow$ 其边缘链 $\forall b_1=\partial(k\cdot\sigma)=k\cdot\partial\sigma$，

$$
B_1(K)=\{k(l_1+l_2-l_3)\}\cong\mathbb Z\qquad\text{（仅一个自由度）}.
$$

从而

$$
H_1(K)\cong\mathbb Z^2/\mathbb Z\cong\mathbb Z\qquad\text{（有一个一维洞）}.
$$

**$p=0$ 时：** $a_0,\ a_1,\ a_2,\ a_3$。

先算 $Z_0(K)$：$c_0=k_0a_0+k_1a_1+k_2a_2+k_3a_3$，$\partial c_0\equiv0$ $\Rightarrow$ $Z_0(K)\cong\mathbb Z^4$ （保持 4 个 d.o.f）。

再算 $B_0(K)$：$\langle\partial l_1\ \partial l_2\ \partial l_3\ \partial l_4\ \partial l_5\mid\varnothing\rangle$ （$\varnothing$：无约束），

$$
b_0=\partial c_1=k_1\partial l_1+\cdots+k_5\partial l_5 ,
$$

$$
\begin{array}{c} \\ \partial l_1\\ \partial l_2\\ \partial l_3\\ \partial l_4\\ \partial l_5\end{array} \!\!\begin{array}{c} \begin{array}{cccc} a_0&a_1&a_2&a_3\end{array}\\ \begin{pmatrix} -1&1&&\\ &-1&1&\\ -1&&1&\\ -1&&&1\\ &&-1&1\end{pmatrix}\end{array} \ \longrightarrow\ \operatorname{rank}=3\ \Rightarrow\ B_0(K)\cong\mathbb Z^3 .
$$

从而 $H_0(K)\cong\mathbb Z^4/\mathbb Z^3\cong\mathbb Z$。

> **【综上】**
> 
> $$H_p(K)=\begin{cases}\mathbb Z, & p\le1\\ 0, & p\ge2\end{cases}$$
>

**例 4** $S^2$　 （1 个连通分支，1 个 2D 洞）

$$
H_p(S^2)\cong H_p(\text{四面体})=\begin{cases}\mathbb Z, & p=0,2\\ 0, & \text{otherwise}\end{cases}
$$

**例 5** $T^2$　 $T^2\simeq$ 下图的三角剖分（按箭头粘合对边）：

![图 7](/posts/basic-topology-note-3/fig_7.png)

> **【结论】**
> 
> $$H_p(T^2)\cong\begin{cases}\mathbb Z, & p=0,2\\ \mathbb Z\oplus\mathbb Z, & p=1\\ 0, & \text{otherwise}\end{cases}$$
>

## 5.　何以映射到 $\mathbb Z$？

> **【万有系数定理】**
> 
> $$H_p(K;G)\cong\big(H_p(K)\otimes G\big)\oplus\operatorname{Tor}\big(H_{p-1}(K),G\big)$$
>
> 算好了 $G=\mathbb Z$ 的结果，则（任意系数 $G$）均可以算。$G$ 不一定是 $\mathbb Z$；$\operatorname{Tor}$ 是函子。
>

**$\operatorname{Tor}$ 的性质**（$A,B$ 均为 Abel 群，同调论中定义也是如此）：

1.  $\operatorname{Tor}(A,B)\cong\operatorname{Tor}(B,A)$；

2.  $\operatorname{Tor}\big(\bigoplus_{i=1}^nA_i,B\big)\cong\bigoplus_{i=1}^n\operatorname{Tor}(A_i,B)$；

3.  若 $A=\mathbb Z^k$，则 $\operatorname{Tor}(A,B)=0$；

4.  $\operatorname{Tor}(\mathbb Z_m,\mathbb Z_n)\cong\mathbb Z_{(m,n)}$，$(m,n)$ 为 $m,n$ 的最大公约数。

**张量积.**

- 交换：$A\otimes B\cong B\otimes A$；

- 分配：$\big(\bigoplus_{i=1}^nA_i\big)\otimes G\cong\bigoplus_{i=1}^n(A_i\otimes G)$；

- 结合：$(A\otimes B)\otimes C\cong A\otimes(B\otimes C)$。

对比：

$$
\begin{array}{ll} \mathbb Z\oplus\mathbb Z\ (\mathbb Z\times\mathbb Z) & \text{元素 }(1,1)\neq(1,2)\neq(2,2)\\[2pt] \mathbb Z\otimes\mathbb Z& \text{元素 }\ 1\otimes0=0\otimes1,\quad 1\otimes2=2\otimes1 \end{array}
$$

$\mathbb R[x]\otimes\mathbb R[y]\cong\mathbb R[x,y]$（$\mathbb R[x]$：$x$ 的多项式）。

## 同调万有系数定理

$$
H_p(K;G)\cong\big(H_p(K)\otimes G\big)\oplus\operatorname{Tor}\big(H_{p-1}(K),G\big)
$$

**例 6** $H_p(T^2;\mathbb Z_2)$

$$
\begin{aligned} H_2(T^2;\mathbb Z_2)&\cong\big(H_2(T^2)\otimes\mathbb Z_2\big)\oplus\operatorname{Tor}\big(H_1(T^2),\mathbb Z_2\big)\\ &\cong(\mathbb Z\otimes\mathbb Z_2)\oplus\operatorname{Tor}\big(\mathbb Z\oplus\mathbb Z,\mathbb Z_2\big) &&\text{分配律 \& }\operatorname{Tor}(\mathbb Z,A)=0\text{}\\ &\cong\mathbb Z\otimes\mathbb Z_2\cong\mathbb Z_2 ,\\[4pt] H_1(T^2;\mathbb Z_2)&\cong\big(H_1(T^2)\otimes\mathbb Z_2\big)\oplus\operatorname{Tor}\big(H_0(T^2),\mathbb Z_2\big)\\ &\cong\big((\mathbb Z\oplus\mathbb Z)\otimes\mathbb Z_2\big)\oplus\operatorname{Tor}(\mathbb Z,\mathbb Z_2) &&\text{分配律 \& }\operatorname{Tor}(\mathbb Z,A)=0\text{}\\ &\cong(\mathbb Z\oplus\mathbb Z)\otimes\mathbb Z_2\cong\mathbb Z_2\oplus\mathbb Z_2 ,\\[4pt] H_0(T^2;\mathbb Z_2)&\cong\mathbb Z_2 \qquad\qquad (H_{-1}(K)\equiv0). \end{aligned}
$$

> **【综上】**
> 
> $$H_p(T^2;\mathbb Z_2)\cong\begin{cases}\mathbb Z_2, & p=0\text{ 或 }2\\ \mathbb Z_2\oplus\mathbb Z_2, & p=1\\ 0, & \text{otherwise}\end{cases}$$
>
