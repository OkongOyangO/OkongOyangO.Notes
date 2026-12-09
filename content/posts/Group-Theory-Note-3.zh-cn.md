---
title: "🙃群论note(3)｜特征标理论、直积表示、广义投影算符"
date: 2022-04-16T18:19:22+08:00
draft: false
math: true
tags: ["Group Theory", "Representation Theory", "Mathematical Physics", "Handwritten Notes"]
categories: ["Physics Notes"]
---

要期中了，还没去听过课，赶紧速成群论。and 要托福了，祝我不寄TAT

<!--more-->

本次的内容是特征标理论、直积表示和广义投影算符。

在定义了群函数空间上的内积后，特征标理论让我们能够方便地判断群表示的可约性和等价性，而且利用内积我们能将可约表示中最基本的不可约“分量”给提取出来。

直积表示包括直积的表示和表示的直积，利用特征标理论我们能分离出表示直积中的基本成分，即由哪些不可约表示直和而成。

广义投影算符理论算是表示空间中更形象的理解群表示的一种方法，即最基本的不可约群表示空间的直和构成了整个表示空间（群元素作用的空间），而广义投影算符 $P_{ki}^{(p)}$ 能将一个表示空间中的任意一个矢量投影到某一个群表示 $A^{(p)}$ 特定的基 $\psi_i^{(p)}$ 上并转移到 $\psi_k^{(p)}$ 方向上。类似于量子力学中的 $|k^{(p)}\rangle \langle i^{(p)}|$ ，用bra-ket可以比较直观的理解。

下面是笔记部分～

**手写原稿 PDF：**[grouptheory_03_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/grouptheory_03/grouptheory_03_handwritten.pdf)

**LaTeX 排版 PDF：**[grouptheory_03_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/grouptheory_03/grouptheory_03_latex.pdf)

> 原文发表于知乎：<https://zhuanlan.zhihu.com/p/499715522>

---

## 1　$D_3$ 的全部不可约表示（承上篇）

**例 1** $D_3$ 的三维表示　 三维空间中的 $D_3$ 表示可约化为一个 1 维表示 $A_1$ 和一个 2 维表示 $\Gamma$。 由 $\sum_i S_i^2=n$：

$$
6=1^2+2^2+x^2\ \Rightarrow\ x=1 ,
$$

所以还有一个 1 维表示，即**恒等表示**（identity representation） $S$。

把每个不可约表示的每个矩阵元都看成群上的函数，得到 6 个群表示函数：

$$
\begin{array}{c|cccccc}
\hline
 & e & d & f & a & b & c\\ \hline
S & 1 & 1 & 1 & 1 & 1 & 1\\
A_1 & 1 & 1 & 1 & -1 & -1 & -1\\
\Gamma_{11} & 1 & -1/2 & -1/2 & 1 & -1/2 & -1/2\\
\Gamma_{12} & 0 & \sqrt3/2 & -\sqrt3/2 & 0 & \sqrt3/2 & -\sqrt3/2\\
\Gamma_{21} & 0 & -\sqrt3/2 & \sqrt3/2 & 0 & \sqrt3/2 & -\sqrt3/2\\
\Gamma_{22} & 1 & -1/2 & -1/2 & -1 & 1/2 & 1/2\\ \hline
\end{array}
$$

每一行是 6 维空间中的一个矢量（6 维空间中的基矢），乘以 $\sqrt{S_i}$ 后正交归一， 这里的内积定义为 $\frac1n\sum_{g\in G}A^{(i)*}_{\mu\nu}(g)\,A^{(i')}_{\mu'\nu'}(g)$。

## 2　特征标理论

给定的表示空间，群的表示也不唯一：选取不同的基可能得到不同的表示，它们之间由相似变换进行联系。 我们希望找出表示中不依赖基的某些固有性质。由于

$$
\operatorname{Tr}(A)=\operatorname{Tr}(XAX^{-1}) ,
$$

迹在相似变换下不变 $\Rightarrow$ **特征标**（character）。

> **【特征标】**
>
> 设 $A=\{A(g_\alpha)\}$ 为 $G=\{g_\alpha\}$ 的一个表示。表示 $A$ 的特征标为
> 
> $$\chi^A=\Big\{\dots,\ \chi^A(g_\alpha)=\sum_i A_{ii}(g_\alpha),\ \dots\Big\},$$
>
> 即每个表示矩阵的迹（trace）；$\chi^A(g_\alpha)$ 称为群元素 $g_\alpha$ 的特征标。 $\chi^A:\ G\to\mathbb C$（或 $\mathbb R$）是一个**群函数**（group function），取值于 $\mathbb C$ 时称为复特征标。
>

**例 1** $D_3$ 的 3 个不等价不可约表示的特征标

$$
\begin{array}{c|cccccc}
 & e & d & f & a & b & c\\ \hline
\chi^S & 1 & 1 & 1 & 1 & 1 & 1\\
\chi^{A_1} & 1 & 1 & 1 & -1 & -1 & -1\\
\chi^{\Gamma} & 2 & -1 & -1 & 0 & 0 & 0
\end{array}
$$

$\chi^{A_1}$ 在 $a,b,c$ 上取 $-1$：涉及空间反演。第一列：由于单位元 $e\to I$，其迹反映表示的维数（dimension）。

## 2.1　特征标的性质

1.  对群的某一表示，**单位元的特征标 $=$ 表示的维数**。

2.  **等价表示（差相似变换）的特征标相同**。

3.  **不可约幺正表示 $\Rightarrow$ 特征标的模为 1**。这里 $\langle\cdot|\cdot\rangle$ 为群表示（群函数）之间的内积。  
由幺正表示的正交性定理，只考虑对角元：

$$
\frac1n\sum_{k=1}^n A^{(p)*}_{ii}(g_k)\,A^{(p)}_{i'i'}(g_k)=\frac1{S_p}\,\delta_{ii'}\qquad(\delta_{pp}\,\delta_{ii'}\,\delta_{ii'}=\delta_{ii'}) ,
$$

对 $i,i'$ 求和 $\sum_i\sum_{i'}$：

$$
\frac1n\sum_{k=1}^n\chi^{(p)*}(g_k)\,\chi^{(p)}(g_k)=\frac1{S_p}\sum_i\sum_{i'}\delta_{ii'}=\frac1{S_p}\,S_p=1 ,
$$

即 $\langle\chi^{(p)}|\chi^{(p)}\rangle=1$，其中

$$
\langle\chi^{(p)}|\chi^{(r)}\rangle=\frac1n\sum_{k=1}^n\chi^{(p)*}(g_k)\,\chi^{(r)}(g_k) .
$$

$p,r$ 是不同表示的指标；特征标已经取过迹，没有矩阵指标（相当于 1 维）。 此性质可作为判断表示是否可约的判据。

4.  **不等价的不可约幺正表示，特征标正交**：第 $p$、$r$ 个不可约表示的特征标满足 $\langle\chi^{(p)}|\chi^{(r)}\rangle=0$。 正交性定理中有 $\delta_{pr}$，将 $\delta_{\mu\mu'}\delta_{\nu\nu'}$ 部分取迹即可。

> **【特征标第一正交关系】**
>
> 综合 (3)(4)：$\langle\chi^{(p)}|\chi^{(r)}\rangle=\delta_{pr}$。

1.  **可约表示的特征标 $=$ 它包含的所有不可约表示的特征标之和**。

*证明.* $A$ 为 $G$ 的可约表示，则可约化为有限个不等价不可约表示的矩阵直和

$$
A(g_k)=\sum_{i=1}^{q}\oplus\, m_iA^{(i)}(g_k),\qquad g_k\in G ,
$$

$A^{(i)}$ 为 $G$ 的第 $i$ 个不可约表示，$m_i$ 为 $A$ 中包含 $A^{(i)}$ 的个数。对角元求和 $\Rightarrow$

$$
\chi^A(g_k)=\sum_{i=1}^{q}m_i\,\chi^{(i)}(g_k) .
$$

$\square$

由第一正交关系，

$$
m_i=\langle\chi^{(i)}|\chi^A\rangle=\frac1n\sum_{k=1}^n\chi^{(i)*}(g_k)\,\chi^A(g_k) ,
$$

用此式可知 $A$ 中包含多少个 $A^{(i)}$（$m_i$ 个），从而完成对表示 $A$ 的约化。 但各不可约块在对角线上的排序并未确定。

2.  **特征标相等的表示等价**。

    *证明.* 若表示 $A,A'$ 有相同的特征标，则由 $m_i=\langle\chi^{(i)}|\chi^A\rangle=\frac1n\sum_k\chi^{(i)*}(g_k)\chi^A(g_k)$ 求出的 $m_i$、$m_i'$ 相同 $\Rightarrow$ 有相同的约化结果（除了对角线上的排序），从而 $A,A'$ 等价。 $\square$

> **【等价判据（(2)+(6)）】**
>
> 两个表示等价 $\iff$ 特征标相等。

1.  **可约表示的特征标的模大于 1**。可约 $\Rightarrow$ 对角线上至少有 2 个不可约表示 $A^{(p)}$、$A^{(q)}$： 或者二者等价，$m_p=2$；或者不等价，$m_p=m_q=1$。从而由 $\chi^A(g_k)=\sum_{i=1}^q m_i\chi^{(i)}(g_k)$，

$$
\langle\chi^A|\chi^A\rangle=\sum_{i,j}m_im_j\langle\chi^{(i)}|\chi^{(j)}\rangle=\sum_{i,j}m_im_j\,\delta_{ij}=\sum_i m_i^2>1 .
$$

2.  **同类元素的特征标相等**。

*证明.* $\forall g\in G$，与 $g$ 同类的元素集合为 $\{hgh^{-1}\mid h\in G\}$。

$$
\begin{aligned}
      \chi^A(hgh^{-1})&=\sum_i A_{ii}(hgh^{-1})=\sum_{ijk}A_{ij}(h)A_{jk}(g)A_{ki}(h^{-1})\\
      &=\sum_{ijk}A_{ki}(h^{-1})A_{ij}(h)A_{jk}(g)=\sum_{jk}\delta_{kj}A_{jk}(g)=\sum_j A_{jj}(g)=\chi^A(g).
      \end{aligned}
$$

$\square$

由于性质 (8)，对特征标引入**类函数**（class function）的概念比较方便： 若群函数满足 $f(K_i)=f(g_i)$，即在类上取常值，则称为类函数，其中 $K_i$ 为 $G$ 中包含 $g_i$ 的类， $K_i=\{hg_ih^{-1}\mid h\in G\}$；从而 $f(K_i)$ 是定义在类上的函数。

利用类函数的性质，特征标第一正交关系可写为

$$
\frac1n\sum_{i=1}^{q}n_i\,\chi^{(p)*}(K_i)\,\chi^{(r)}(K_i)=\delta_{pr},
$$

$q$ 为类的总数，$n_i$ 为类 $K_i$ 中的元素个数。

1.  **特征标第二正交关系**

> **【特征标第二正交关系】**
> 
> $$\frac{n_i}{n}\sum_{p=1}^{q}\chi^{(p)*}(K_i)\,\chi^{(p)}(K_{i'})=\delta_{ii'} .$$
>

## 3　完备性定理

> **【完备性定理】**
>
> 全部不等价不可约幺正表示的特征标集合 $\{\chi^{(i)}(K_j)\}$ 在类函数空间上是完备的。

$\{\chi^{(i)}(K_j)\}$ 可作为类函数空间上的一组完备基，任意类函数均可用该组基线性展开：

$$
f(K_j)=\sum_i c_i\,\chi^{(i)}(K_j) .
$$

一个不可约表示 $\Rightarrow$ 一个类函数，于是

- 所有不等价、不可约表示的数目 $=$ 类函数基的数目；

- 完备类函数基的数目 $=$ 类的数目。

> **【表示数目定理】**
>
> 对于有限群：不等价不可约表示的数目 $=$ 类的数目。

这解决了 Burnside 定理中求和项个数的问题：有限群所有不等价不可约表示维数的平方和 $=$ 群的阶，

$$
n=\sum_i S_i^2 .
$$

**矢量空间观点.** 群 $G$ 有 $q$ 个类 $K_j$、$q'$ 个不等价不可约幺正表示 $A^{(i)}$。由特征标第一、第二正交关系，可以产生 2 个矢量空间：

1.  “$K$ 空间”：矢量为 $\chi^{(i)}$，不可约表示指标 $i$ 用于区分不同矢量，有 $q'$ 个独立的矢量； $\chi^{(i)}$ 的分量形式为 $\chi^{(i)}(K_j)$，分量数为 $q$ $\Rightarrow$ $q'\le q$。

2.  “$p$ 空间”：矢量为 $\chi(K_j)$，$K_j$ 用于区分不同矢量，有 $q$ 个独立矢量； $\chi(K_j)$ 的分量形式为 $\chi^{(i)}(K_j)$ $\Rightarrow$ $q'\ge q$。

从而 $q=q'$。

## 4　特征标的用途

- 性质 (6)：特征标相同的表示等价 $\iff$ 判断群表示是否等价。

- 性质 (3)：不可约幺正 $\Rightarrow$ 特征标的模为 1；性质 (7)：可约 $\Rightarrow$ 特征标的模 $>1$。 二者合起来 $\Rightarrow$ 判断表示是否可约。

- 用不可约幺正表示的特征标与表示 $A$ 作内积 $\langle\chi^{(i)}|\chi^A\rangle=m_i$ $\Rightarrow$ 用来约化表示。

## 5　特征标表

为将特征标的正交归一性表述清楚，排成表（方阵表），称为**特征标表**（character table）：

$$
\begin{array}{c|ccccc}
 & K_1=\{e\} & K_2 & K_3 & \cdots & K_q\\ \hline
\Gamma^{(1)}\equiv S & 1 & 1 & 1 & \cdots & 1\\
\Gamma^{(2)} & S_2 & \chi^{(2)}(K_2) & \chi^{(2)}(K_3) & \cdots & \chi^{(2)}(K_q)\\
\vdots & \vdots & \vdots & \vdots & & \vdots\\
\Gamma^{(q')} & S_q & \chi^{(q')}(K_2) & \chi^{(q')}(K_3) & \cdots & \chi^{(q')}(K_q)
\end{array}
$$

第一列 $S_i$ 是 $\Gamma^{(i)}$ 的维数。由特征标第一、第二正交关系，每行之间、每列之间均为正交归一关系（带相应的权重）。

**例 1** $D_3$ 的特征标表　 $D_3$ 有 3 个不等价的不可约表示：$S$（恒等）、$A_1$（parity）、$\Gamma$； 3 个类 $K_1=\{e\}$，$K_2=\{d,f\}$，$K_3=\{a,b,c\}$。

$$
\begin{array}{c|ccc}
 & K_1 & K_2 & K_3\\ \hline
\chi^S & 1 & 1 & 1\\
\chi^{A_1} & 1 & 1 & -1\\
\chi^{\Gamma} & 2 & -1 & 0
\end{array}
\qquad\xrightarrow{\ \times\sqrt{n_i}\ }\qquad
\begin{array}{c}
(1,\ \sqrt2,\ \sqrt3)\\ (1,\ \sqrt2,\ -\sqrt3)\\ (2,\ -\sqrt2,\ 0)
\end{array}
$$

- 行：各列分别乘以 $\sqrt{\text{类中元素数}}=\sqrt1,\sqrt2,\sqrt3$ 后正交。

- 列：不加处理就直接正交，但模按 $n_i/n$ 归一（列模方分别为 $6,3,2=n/n_i$）。

**验证特征标表的性质.** Review：内积定义

$$
\langle A^{(p)}_{\mu\nu}|A^{(r)}_{\mu'\nu'}\rangle=\frac1n\sum_{k=1}^nA^{(p)*}_{\mu\nu}(g_k)\,A^{(r)}_{\mu'\nu'}(g_k),
$$

本质是群函数空间上的内积。

行矢量的正交归一性：

$$
\begin{aligned}
\langle\chi^{A_1}|\chi^{\Gamma}\rangle&=\frac1n\sum_{i=1}^3n_i\,\chi^{A_1*}(K_i)\,\chi^{\Gamma}(K_i)=\frac16\big(1\times1\times2+2\times1\times(-1)+3\times(-1)\times0\big)=0,\\
\langle\chi^{\Gamma}|\chi^{\Gamma}\rangle&=\frac1n\sum_{i=1}^3n_i\,\chi^{\Gamma*}(K_i)\,\chi^{\Gamma}(K_i)=\frac16\big(1\times2\times2+2\times(-1)\times(-1)+3\times0\times0\big)=1 .
\end{aligned}
$$

列矢量的正交归一性（求和遍历 $i=S,A_1,\Gamma$）：

$$
\begin{aligned}
\langle K_2|K_3\rangle&=\frac{n_2}{n}\sum_{i}\chi^{(i)*}(K_2)\,\chi^{(i)}(K_3)=\frac26\big(1\times1+1\times(-1)+(-1)\times0\big)=0,\\
\langle K_2|K_2\rangle&=\frac{n_2}{n}\sum_{i}\chi^{(i)*}(K_2)\,\chi^{(i)}(K_2)=\frac26\big(1\times1+1\times1+(-1)\times(-1)\big)=1 .
\end{aligned}
$$

最后一式括号内三项相加得 3，乘 $\frac26$ 得 1。

## 6　求群的全部不等价不可约表示

**例 1** 求群 $D_3$ 的全部不等价不可约表示　

1.  **给出乘法表**（行元素左乘列元素）：

$$
\begin{array}{c|cccccc}
       & e & d & f & a & b & c\\ \hline
      e & e & d & f & a & b & c\\
      d & d & f & e & c & a & b\\
      f & f & e & d & b & c & a\\
      a & a & b & c & e & d & f\\
      b & b & c & a & f & e & d\\
      c & c & a & b & d & f & e
      \end{array}
$$

（原稿贴入教材“表 1.2 $D_3$ 的乘法表”。）

2.  **寻找生成元**（简化分析）：$D_3$ 有 2 个生成元 $a,b$，

$$
a^2=b^2=(ab)^3=(ba)^3=e,\qquad c=bab,\quad d=ab,\quad f=ba .
$$

本篇的乘法表与 $d=ab$、$f=ba$ 一致，也与 §1 的 2 维表示矩阵（按矩阵乘法）一致。

3.  **寻找类**（确定表示个数）：$D_3$ 有 3 个类 $K_1=\{e\}$，$K_2=\{d,f\}$，$K_3=\{a,b,c\}$，故有 3 个不等价的不可约表示。

4.  **利用 Burnside 定理确定不可约表示的维数**（确定表示维度）：$S_1^2+S_2^2+S_3^2=6$，从而 $S_1=1$，$S_2=1$，$S_3=2$。

5.  **利用定义关系求表示**（用到第 (2) 步的生成元与关系）。 先求 1 维不可约表示，用 $a,b$ 代表数（1 维矩阵）：

$$
a^2=b^2=(ab)^3=1\ \Rightarrow\ ab=1,\quad a,b=\pm1\ \Rightarrow\ \begin{cases}a=1\\ b=1\end{cases}\ \text{或}\ \begin{cases}a=-1\\ b=-1\end{cases},
$$

此为两个 1 维表示。再求 2 维，令 $e,a,b$ 为 2 维方阵：

$$
e=\begin{pmatrix}1&0\\0&1\end{pmatrix},\quad a=\begin{pmatrix}a_{11}&0\\0&a_{22}\end{pmatrix},\quad b=\begin{pmatrix}b_{11}&b_{12}\\ b_{21}&b_{22}\end{pmatrix},
$$

$$
a^2=b^2=(ab)^3=1\ \Rightarrow\ a=\begin{pmatrix}1&0\\0&-1\end{pmatrix},\quad b=\frac12\begin{pmatrix}-1&\sqrt3\\ \sqrt3&1\end{pmatrix},
$$

进一步生成其他群元素的表示。

从而得到 $D_3$ 的 3 个不等价不可约表示。

**Summary：求群表示的 3 种方法.**

1.  对“有具体操作意义”的群：选择群元素的作用空间，并选一组基；将群元素作用到基上，形成 new basis； new basis 用原 basis 线性展开 $\longrightarrow$ 展开系数即矩阵元素。

2.  对“抽象”群（仅已知乘法表）： (i) 乘法表 $\Rightarrow$ (ii) 生成元与关系（简化计算步骤）$\Rightarrow$ (iii) 类个数 $\Rightarrow$ 不可约幺正表示个数 $\Rightarrow$ (iv) Burnside 定理 $\sum S_i^2=n$ 确定维数 $S_i$ $\Rightarrow$ (v) 利用关系求解生成元对应的表示，再复原其余元素。  
    此法说明：有限群的全部不等价不可约表示可由群乘法表（群结构）完全确定。

3.  **正则表示**（regular representation）（self-study）。

## 7　群表示的直积

> **【表示的直积】**
>
> 设 $A=\{A(g_i)\}$、$B=\{B(g_i)\}$ 为群 $G=\{g_i\}$ 的 2 个表示，则它们的直积
> 
> $$A\otimes B=\{A(g_i)\otimes B(g_i)\}$$
>
> 也是群 $G$ 的一个表示：$g_i\to[A\otimes B](g_i)\equiv A(g_i)\otimes B(g_i)$。
>

保乘法：

$$
\begin{aligned}
A(g_ig_j)\otimes B(g_ig_j)&=[A(g_i)A(g_j)]\otimes[B(g_i)B(g_j)]\\
&=[A(g_i)\otimes B(g_i)]\cdot[A(g_j)\otimes B(g_j)] .
\end{aligned}
$$

特征标：$\chi^{A\otimes B}=\chi^A\chi^B$，因为 $\operatorname{Tr}[A\otimes B]=(\operatorname{Tr}A)(\operatorname{Tr}B)$。

**表示直积的分解.**

> **【Clebsch–Gordan 展开】**
> 
> $$A^{(i)}(g)\otimes A^{(j)}(g)=\sum_k\oplus\, a_{ijk}\,A^{(k)}(g),\qquad g\in G ,$$
>
> $a_{ijk}$ 为 $A^{(k)}$ 在 $A^{(i)}\otimes A^{(j)}$ 中出现的次数，称为**约化系数**（reduction coefficient）。
>

利用特征标可分解出系数：

$$
\begin{aligned}
a_{ijk}=\langle\chi^{(k)}|\chi^{(i)\otimes(j)}\rangle
&=\frac1n\sum_{l=1}^n\chi^{(k)*}(g_l)\,\chi^{(i)\otimes(j)}(g_l)
=\frac1n\sum_{l=1}^n\chi^{(k)*}(g_l)\,\chi^{(i)}(g_l)\,\chi^{(j)}(g_l)\\
&=\frac1n\sum_{l=1}^q n_l\,\chi^{(k)*}(K_l)\,\chi^{(i)}(K_l)\,\chi^{(j)}(K_l) \qquad\text{（用类，$n_l$ 为 $K_l$ 中元素个数）}.
\end{aligned}
$$

## 7.1　表示空间角度

把群元素作用在具体的“物理”空间上。 荷载群 $G$ 的 2 个不可约表示 $A^{(p)}$ 和 $A^{(r)}$ 的基分别为 $\{\psi_i\mid i=1,2,\dots,S_p\}$ 和 $\{\varphi_\alpha\mid\alpha=1,2,\dots,S_r\}$ （元素作用在基上，用原基展开可得表示矩阵系数）。构造

$$
\{\Phi_{i\alpha}\equiv\psi_i\varphi_\alpha\mid i=1,2,\dots,S_p;\ \alpha=1,2,\dots,S_r\},\qquad\text{维数为 }S_p\times S_r .
$$

将 $g\in G$ 作用在新的基底 $\{\Phi_{i\alpha}\}$ 上：

$$
g(\dots,\Phi_{i\alpha},\dots)=(\dots,\Phi_{i\alpha},\dots)\big(A^{(p)}(g)\otimes A^{(r)}(g)\big).
$$

写成分量形式：

$$
\begin{aligned}
g\,\Phi_{i\alpha}&=\sum_{j=1}^{S_p}\sum_{\beta=1}^{S_r}\big[A^{(p)}(g)\otimes A^{(r)}(g)\big]_{j\beta,\,i\alpha}\,\Phi_{j\beta}
=\sum_{j=1}^{S_p}\sum_{\beta=1}^{S_r}\psi_j\big(A^{(p)}(g)\big)_{ji}\ \varphi_\beta\big(A^{(r)}(g)\big)_{\beta\alpha}\\
&=(g\psi_i)(g\varphi_\alpha),
\end{aligned}
$$

即群元素同时作用到 2 个表示空间的基上。

**表示直积的约化.** 想从 $A^{(p)}\otimes A^{(r)}$ 中约化出 $A^{(k)}$：荷载 $A^{(k)}$ 的基由 $\{\Phi_{i\alpha}\}$ 的线性组合给出，

$$
\psi^{(k),t}_m=\sum_{i\alpha}C^{(k),t}_{m,\,i\alpha}\,\Phi_{i\alpha}=\sum_{i\alpha}C^{(k),t}_{m,\,i\alpha}\,\psi_i\varphi_\alpha ,
$$

$m=1,2,\dots,S_k$ 为基分量的标记，$C$ 为线性组合系数；$t=1,\dots,t_k$，$t_k$ 为约化中出现 $A^{(k)}$ 的个数（即 $a_{prk}$）。 若 $A^{(k)}$ 仅出现 1 次（$a_{prk}=1$），则无需使用标记 $t$。 进一步，若所有约化系数均 $\le1$，则称为**简单可约**（simple reducibility）。

维数关系：

$$
\sum_k t_kS_k=S_p\times S_r .
$$

**例 1** $D_3$ 的不可约表示 $S,A_1,\Gamma$ 的直积

$$
S\otimes A_1=A_1,\qquad S\otimes\Gamma=\Gamma,\qquad A_1\otimes\Gamma=\Gamma,\qquad \Gamma\otimes\Gamma=S\oplus A_1\oplus\Gamma ,
$$

前两式：任何表示与恒等表示的直积 $=$ 该表示。 可以用特征标与每个表示直积作内积，求出所含的不可约表示：

$$
\begin{aligned}
a_{\Gamma\otimes\Gamma,S}=\langle\chi^S|\chi^{\Gamma\otimes\Gamma}\rangle
&=\frac16\sum_{l=1}^3n_l\,\chi^{S*}(K_l)\,\chi^{\Gamma}(K_l)\,\chi^{\Gamma}(K_l)\\
&=\frac16\big(\underbrace{1\times1\times2\times2}_{K_1}+\underbrace{2\times1\times(-1)\times(-1)}_{K_2}+\underbrace{3\times1\times0\times0}_{K_3}\big)=1,
\end{aligned}
$$

$$
a_{\Gamma\otimes\Gamma,A_1}=\langle\chi^{A_1}|\chi^{\Gamma\otimes\Gamma}\rangle=1,\qquad a_{\Gamma\otimes\Gamma,\Gamma}=\langle\chi^{\Gamma}|\chi^{\Gamma\otimes\Gamma}\rangle=1 .
$$

三个系数都是 1，与 $\chi^{\Gamma\otimes\Gamma}=(4,1,0)=\chi^S+\chi^{A_1}+\chi^{\Gamma}$ 一致。

**例 2** 恒等表示在 $A^{(p)}\otimes A^{(r)*}$ 中出现的次数　 $n$ 阶有限群的不可约表示 $A^{(p)}$ 与另一不可约表示 $A^{(r)}$ 的复共轭 $A^{(r)*}$ 作直积，求其中 $S$ 出现的次数。 共轭表示的特征标为 $\chi^*$，且 $\chi^S(g_k)=1$：

$$
\begin{aligned}
a_{pr^*,S}=\langle\chi^S|\chi^{(p)\otimes(r^*)}\rangle&=\frac1n\sum_{k=1}^n\chi^{S*}(g_k)\,\chi^{(p)}(g_k)\,[\chi^{(r)}(g_k)]^*\\
&=\frac1n\sum_{k=1}^n\chi^{(p)}(g_k)\,[\chi^{(r)}(g_k)]^*=\langle\chi^{(r)}|\chi^{(p)}\rangle=\delta_{rp}.
\end{aligned}
$$

$\Rightarrow$ 仅当 2 个互为共轭的表示作直积时才出现恒等表示，且仅出现 1 次。

## 8　直积群的表示

$G_1=\{g_{1\alpha}\}$ 与 $G_2=\{g_{2\beta}\}$ 的直积群为

$$
G=G_1\otimes G_2=\{g_{\alpha\beta}\equiv g_{1\alpha}g_{2\beta}\},
$$

$G_1,G_2$ 为 $G=G_1\otimes G_2$ 的不变子群。

> **【直积群的表示】**
>
> 若 $A(G_1)=\{A(g_{1\alpha})\}$、$B(G_2)=\{B(g_{2\beta})\}$ 分别为 $G_1$、$G_2$ 的表示，则群表示的直积
> 
> $$C(G)=A(G_1)\otimes B(G_2)=\{A(g_{1\alpha})\otimes B(g_{2\beta})\}\equiv\{C(g_{\alpha\beta})\}$$
>
> 是群 $G$ 的表示（保乘法）。
>

*证明.* 群 $G$ 的元素可唯一地写为两个直积因子的元素乘积：$g_{\alpha\beta}\doteq g_{1\alpha}g_{2\beta}$，$g_{\alpha'\beta'}\doteq g_{1\alpha'}g_{2\beta'}$。 从而有对应 $g_{\alpha\beta}\to C(g_{\alpha\beta})=A(g_{1\alpha})\otimes B(g_{2\beta})$。证明保乘法（利用 $G_1$、$G_2$ 元素对易）：

$$
\begin{aligned}
C(g_{\alpha\beta}g_{\alpha'\beta'})&=A(g_{1\alpha}g_{1\alpha'})\otimes B(g_{2\beta}g_{2\beta'})
=[A(g_{1\alpha})\cdot A(g_{1\alpha'})]\otimes[B(g_{2\beta})\cdot B(g_{2\beta'})]\\
&=[A(g_{1\alpha})\otimes B(g_{2\beta})]\cdot[A(g_{1\alpha'})\otimes B(g_{2\beta'})]=C(g_{\alpha\beta})\cdot C(g_{\alpha'\beta'}).
\end{aligned}
$$

$\square$

特征标：$\chi^{A\otimes B}(g_{\alpha\beta})=\chi^A(g_{1\alpha})\,\chi^B(g_{2\beta})$。

> **【结论】**
>
> 1.  若两个直积因子的表示均不可约，则直积群的表示也不可约；若有一个直积因子的表示可约，则直积群的表示可约（reducible）。
>
> 2.  直积群类的个数 $=$ 直积因子类个数的积。

\(1\) 的证明：计算特征标的模（不可约 $\iff$ 模为 1），$\langle\chi^C|\chi^C\rangle=\langle\chi^A|\chi^A\rangle\,\langle\chi^B|\chi^B\rangle$。 (2) 中类的个数 $=$ 不可约表示的个数，所以直积群的不可约表示完全由直积因子的不可约表示确定。

**逆结论.**

1.  直积群的不可约表示 $=$ 直积因子不可约表示的直积 $\Rightarrow$ 用直积因子的不可约表示生成直积群的不可约表示即可！

2.  直积群的表示 $=\oplus$ 直积群的不可约表示 $=\oplus$（直积因子不可约表示的直积）。

## 8.1　表示空间角度

$A(G_1)$、$B(G_2)$ 的基分别为 $\{\varphi_i\mid i=1,2,\dots,S_1\}$、$\{\psi_j\mid j=1,2,\dots,S_2\}$ $\Rightarrow$ $C(G)=A(G_1)\otimes B(G_2)$ 的基为

$$
\{\Theta_{ij}\equiv\varphi_i\psi_j\mid i=1,2,\dots,S_1;\ j=1,2,\dots,S_2\}.
$$

$g_{\alpha\beta}\in G$ 作用于 $\Theta_{ij}$：

$$
\begin{aligned}
g_{\alpha\beta}\Theta_{ij}&=\sum_{k,l}^{S_1,S_2}C_{kl,ij}(g_{\alpha\beta})\,\Theta_{kl}
=\sum_{k,l}^{S_1,S_2}\big[A_{ki}(g_{1\alpha})B_{lj}(g_{2\beta})\big]\varphi_k\psi_l\\
&=\sum_{k,l}^{S_1,S_2}\big(\varphi_kA_{ki}(g_{1\alpha})\big)\big(\psi_lB_{lj}(g_{2\beta})\big)
=(g_{1\alpha}\varphi_i)(g_{2\beta}\psi_j),
\end{aligned}
$$

即 $g_{\alpha\beta}$ 拆成 $g_{1\alpha}$、$g_{2\beta}$，两个直积因子的元素分别作用在各自表示空间的基分量上。

**例 1** 两个 2 阶群的直积　 $G_1=\{a,\ a^2=e\}$，$G_2=\{b,\ b^2=e'\}$ 各有 2 个 1 维不可约表示： $S_1,S_2$（恒等表示）与 $A_1,A_2$（nontrivial 1 维表示）。

$$
\begin{array}{c|cc}
G_1 & e & a\\ \hline
S_1 & 1 & 1\\
A_1 & 1 & -1
\end{array}
\qquad\qquad
\begin{array}{c|cc}
G_2 & e' & b\\ \hline
S_2 & 1 & 1\\
A_2 & 1 & -1
\end{array}
$$

直积群 $G=G_1\otimes G_2=\{ee',\ eb,\ ae',\ ab\}$，$4=1^2+1^2+1^2+1^2$，有 4 个不可约表示。 利用 $G_1,G_2$ 的不可约表示可构造 $G$ 的不可约表示（由于均为 1 维表示，矩阵元素 $=$ 特征标）：

$$
\begin{array}{c|cccc|c}
G_1\otimes G_2 & ee' & eb & ae' & ab & \\ \hline
S=S_1\otimes S_2 & 1 & 1 & 1 & 1 & \chi^{(S)}\\
A=S_1\otimes A_2 & 1 & -1 & 1 & -1 & \chi^{(A)}\\
A'=A_1\otimes S_2 & 1 & 1 & -1 & -1 & \chi^{(A')}\\
A''=A_1\otimes A_2 & 1 & -1 & -1 & 1 & \chi^{(A'')}
\end{array}
$$

## 9　广义投影算符

可约表示 $\Rightarrow$ 不可约表示的直和。表示空间的观点：将可约表示空间“分成”不可约表示空间的和，二者只差一个变换：

![图 1](/posts/group-theory-note-3/fig_1.png)

**Q**：怎样从荷载可约表示的基中，将荷载不可约表示的基提取出来？ **A**：**广义投影算符**（generalized projection operator, GPO）。 投影算符 $|i\rangle\langle i|$ $\Rightarrow$ 广义：$|i\rangle\langle j|$。

设 $T_g$ 为 $g$ 诱导的在坐标空间上的变换，$\psi^{(p)}_i$ 为荷载 $A^{(p)}$ 的基：

$$
T_g\,\psi^{(p)}_i=\sum_jA^{(p)}_{ji}(g)\,\psi^{(p)}_j .
$$

两边乘以 $\sum_gA^{(r)*}_{kl}(g)$，由正交性定理：

$$
\begin{aligned}
\sum_gA^{(r)*}_{kl}(g)\,T_g\,\psi^{(p)}_i&=\sum_{g,j}A^{(r)*}_{kl}(g)\,A^{(p)}_{ji}(g)\,\psi^{(p)}_j
=\sum_j\frac{n}{S_p}\,\delta_{rp}\,\delta_{kj}\,\delta_{li}\,\psi^{(p)}_j\\
&=\frac{n}{S_p}\,\delta_{rp}\,\delta_{li}\,\psi^{(p)}_k .
\end{aligned}
$$

> **【广义投影算符】**
>
> 令
> 
> $$P^{(r)}_{kl}\equiv\frac{S_r}{n}\sum_gA^{(r)*}_{kl}(g)\,T_g ,$$
>
> 则有
> 
> $$P^{(r)}_{kl}\,\psi^{(p)}_i=\delta_{rp}\,\delta_{li}\,\psi^{(p)}_k .$$
>
> $P^{(p)}_{kl}$ 称为与 $A^{(p)}$ 相联系的广义投影算符（GPO），或**转移算符**（transfer operator）。
>

类比 $\big(|k\rangle\langle l|\big)|i^{(p)}\rangle$：将 $P_{kl}$ 看成 $|k\rangle\langle l|$ 即可。 若右边 $\neq0$，则 $P^{(r)}_{kl}$ 将第 $i$ 个基分量 $\psi^{(p)}_i$ 变为同一表示下的另一个基分量 $\psi^{(p)}_k$。

$S_p$ 维不可约表示 $\Rightarrow$ $S_p^2$ 个广义投影算符；$n=\sum_pS_p^2$ $\Rightarrow$ $n$ 阶有限群有 $n$ 个 GPO：

$$
\{P^{(i)}_{mn}\mid i=1,2,\dots,q;\ m,n=1,\dots,S_i\},
$$

$q$ 为不可约表示个数 $=$ 类的个数，$S_i$ 为维数。

## 9.1　性质

以下反复使用 $P^{(r)}_{kl}\psi^{(p)}_i=\delta_{rp}\delta_{li}\psi^{(p)}_k$。

1.  $(P^{(p)}_{kl}\Phi|\Psi)=(\Phi|P^{(p)}_{lk}\Psi)$，$\forall\,\Phi,\Psi\in V$。  
令 $\Phi=\psi^{(r)}_i$，$\Psi=\psi^{(r)}_j$：

$$
\begin{aligned}
      (P^{(p)}_{kl}\psi^{(r)}_i|\psi^{(r)}_j)&=\delta_{pr}\delta_{li}\,(\psi^{(r)}_k|\psi^{(r)}_j)=\delta_{pr}\delta_{li}\delta_{kj}\\
      &=(\psi^{(r)}_i|P^{(p)}_{lk}\psi^{(r)}_j)=(\psi^{(r)}_i|\,\delta_{pr}\delta_{kj}\,\psi^{(r)}_l) .
      \end{aligned}
$$

对任意 $\Phi,\Psi\in V$ 线性叠加即可。

令 $P^{(p)}_k\equiv P^{(p)}_{kk}$（看成 $|k\rangle\langle k|$），有 $(P^{(p)}_k\Phi|\Psi)=(\Phi|P^{(p)}_k\Psi)$，则 $P^{(p)}_k$ 为 Hermitian。

2.  $P^{(p)}_{kl}P^{(r)}_{st}=\delta_{pr}\,\delta_{ls}\,P^{(p)}_{kt}$（看成 $|k\rangle\langle l|s\rangle\langle t|$）。 特别地，$P^{(p)}_kP^{(r)}_s=\delta_{pr}\delta_{ks}P^{(p)}_k$，

$$
\big(P^{(p)}_k\big)^2=P^{(p)}_k ,
$$

即**幂等算符**（idempotent operator），这是投影算符的性质。$P^{(p)}_{kl}$ 为 $P^{(p)}_k$ 的推广，故称之为广义投影算符。

3.  $P^{(p)}_{kl}$ 作用于非 $A^{(p)}$ 表示的基上均为 0。

4.  表示空间 $V$ 中任一函数可以由荷载所有不可约表示的函数基线性展开：

$$
\Psi=\sum_{i=1}^q\sum_{j=1}^{S_i}c_{ij}\,\psi^{(i)}_j ,
$$

$c_{ij}$ 为 $\Psi$ 在 $A^{(i)}$ 表示下 $\psi^{(i)}_j$ 基上的分量，可用广义投影算符得出：

$$
P^{(p)}_{kl}\Psi=c_{p,l}\,\psi^{(p)}_k,\qquad P^{(p)}_k\Psi=c_{p,k}\,\psi^{(p)}_k .
$$

## 9.2　表示空间约化

1.  $V$ 中基底为 $\{\phi_i\mid i=1,2,3,\dots,S\}$，取 $\Psi=\sum_i\phi_i$。

2.  从 $\{P^{(p)}_k\mid k=1,2,\dots,S_p\}$ 中选取 $P^{(p)}_1$ 作用于 $\Psi$。若 $P^{(p)}_1\Psi=0$，则用其他广义投影算符：$P^{(p)}_{n_0}\Psi=\psi^{(p)}_{n_0}$； 若全为 0，则构造更一般的 $\Psi=\sum_ic_i\phi_i$。

3.  将 $P^{(p)}_{n\,n_0}$（$n\neq n_0$）作用在 $\psi^{(p)}_{n_0}$ 上，可得其他 $S_p-1$ 个基分量。

**注意.**

1.  用 $S_p$ 个 GPO $\{P^{(p)}_k\mid k=1,\dots,S_p\}$ 给出的 $\{P^{(p)}_k\Psi\mid k=1,\dots,S_p\}$ 不一定归一，但正交； 且 $\{P^{(p)}_k\Psi\}$ 不一定是荷载该表示的基。

2.  $A=\sum_i\oplus\,c_iA^{(i)}$，仅在 $c_i\le1$ 时约化唯一。

## 9.3　第二类投影算符

> **【第二类投影算符】**
> 
> $$P^{(p)}=\sum_kP^{(p)}_k=\frac{S_p}{n}\sum_g\chi^{(p)*}(g)\,T_g ,$$
>
> 相当于 $\sum_k|k^{(p)}\rangle\langle k^{(p)}|$，只用到特征标，可直接分出 $A^{(p)}$ 表示中的部分。
>

## 参考文献

1. 韩其智，孙洪洲．《群论》．北京：北京大学出版社，1987．
2. 阮东．群论讲义．清华大学物理系．
