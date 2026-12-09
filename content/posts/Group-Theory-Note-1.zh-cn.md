---
title: "😎群论note(1)｜子群、陪集、类、不变子群、商群、同构、同态"
date: 2022-03-19T14:57:09+08:00
draft: false
math: true
tags: ["Group Theory", "Representation Theory", "Mathematical Physics", "Handwritten Notes"]
categories: ["Physics Notes"]
---

不会群论的你，再强大，也是假的。

<!--more-->

![](/posts/group-theory-note-1/intro_2.jpg)

摘要：从重排定理出发，依次整理子群与生成元、陪集与 Lagrange 定理、共轭类、不变子群与商群、同构与同态，以及群的直积，并以 D₃、S₃ 等为例。

**手写原稿 PDF：**[grouptheory_01_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/grouptheory_01/grouptheory_01_handwritten.pdf)

**LaTeX 排版 PDF：**[grouptheory_01_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/grouptheory_01/grouptheory_01_latex.pdf)

> 原文发表于知乎：<https://zhuanlan.zhihu.com/p/483721764>

---

## 1　重排定理

> **【重排定理】**
>
> $\forall\,u\in G$，$G$ 中每个元素都可唯一地写成 $g_iu$（或 $ug_i$）的形式（$g_i\in G$），且 $g_i\neq g_j \Rightarrow g_iu\neq g_ju$。即
> 
> $$uG=G,\qquad Gu=G,$$
>
> 左乘或右乘一个群元素只把群元素重新排列。
>

*证明.*

1.  存在性：$\forall f\in G$，$f=fe=(fu^{-1})u=gu$，其中 $g=fu^{-1}\in G$。

2.  不重复：若 $g_i\neq g_j$ 而 $g_iu=g_ju$，右乘 $u^{-1}$ 得 $g_i=g_j$，矛盾。

$\square$

## 2　乘法表

设 $G=\{e,g_1,g_2,\dots,g_n\}$。**乘法表**（multiplication table） 的第 $u$ 行是 $u$ 左乘各列元素，第 $u$ 列是 $u$ 右乘各行元素； 由重排定理，每一行、每一列都是 $G$ 的一个重排。

$$
\begin{array}{c|cccccc}
      & e & g_1 & \cdots & u & \cdots & g_n\\ \hline
  e   & e & g_1 & \cdots & u & \cdots & g_n\\
  g_1 & g_1 & & & g_1u & & \\
  \vdots & & & & \vdots & & \\
  u   & u & ug_1 & \cdots & uu & \cdots & ug_n\\
  \vdots & & & & \vdots & & \\
  g_n & g_n & & & g_nu & &
\end{array}
$$

无限群写不出乘法表，但重排性质仍然成立。

## 3　群的例子

**例 1** (平凡群)　 只有一个元素 $e$。

**例 2** (2 阶群)　 只有一种乘法结构，记为 $\tilde{\mathbb Z}_2$。两个实现：

- $\{e,I\}$，$e$ 为恒等，$I$ 为空间反演；

- 模 2 加法 $\{0,1\}$。一般地，模 $n$ 加法定义为 $a\oplus b=\begin{cases}a+b,& a+b< n\\ a+b-n,& a+b\ge n\end{cases}$，集合记为 $\mathbb Z_n$，群记为 $\tilde{\mathbb Z}_n$。

$$
\begin{array}{c|cc} & e & I\\\hline e&e&I\\ I&I&e\end{array}
\qquad\qquad
\begin{array}{c|cc} \oplus & 0 & 1\\\hline 0&0&1\\ 1&1&0\end{array}
$$

**例 3** $(\mathbb Z,+)$　 记为 $\tilde{\mathbb Z}$，是 Abel 离散群。逐条验证群的 4 个条件：

1.  **封闭性**（closure）：$\forall a,b\in\mathbb Z$，$a+b\in\mathbb Z$；

2.  **结合律**（associativity）：$(a+b)+c=a+(b+c)$；

3.  **单位元**（identity element）：$0\in\mathbb Z$，$0+a=a+0=a$；

4.  **逆元**（inverse）：$\forall a\in\mathbb Z$，$-a\in\mathbb Z$，$(-a)+a=a+(-a)=0$。

同理有 $\tilde{\mathbb R}$、$\tilde{\mathbb C}$。

**例 4** $(\mathbb R^3,\ \text{矢量加法})$　 可推广到任意 $n$ 维线性空间的矢量加法。

**例 5** 一般线性群　 $n$ 阶非奇异复方阵在矩阵乘法下构成群，记为 $GL(n,\mathbb C)$（complex matrix group）。 $n\ge2$ 时 $GL(n,\mathbb C)$ 是非 Abel 连续群。其中全体 $\det=1$ 的矩阵构成 $SL(n,\mathbb C)$（见 §4 例 3）。

**例 6** 置换群　 1, 2, 3 三个对象共有 6 种置换：

$$
P_1=\left(\begin{smallmatrix}1&2&3\\1&2&3\end{smallmatrix}\right),\ P_2=\left(\begin{smallmatrix}1&2&3\\2&1&3\end{smallmatrix}\right),\ P_3=\left(\begin{smallmatrix}1&2&3\\3&2&1\end{smallmatrix}\right),\ P_4=\left(\begin{smallmatrix}1&2&3\\1&3&2\end{smallmatrix}\right),\ P_5=\left(\begin{smallmatrix}1&2&3\\2&3&1\end{smallmatrix}\right),\ P_6=\left(\begin{smallmatrix}1&2&3\\3&1&2\end{smallmatrix}\right) .
$$

**置换的乘积.** 本节约定 $P_iP_j$ 表示“先 $P_i$ 再 $P_j$”。例如先 $P_2$ 再 $P_3$：

![图 1](/posts/group-theory-note-1/fig_1.png)

完整乘法表（行 $P_i$、列 $P_j$ 处为 $P_iP_j$）：

$$
\begin{array}{c|cccccc}
 & P_1 & P_2 & P_3 & P_4 & P_5 & P_6\\\hline
P_1 & P_1 & P_2 & P_3 & P_4 & P_5 & P_6\\
P_2 & P_2 & P_1 & P_5 & P_6 & P_3 & P_4\\
P_3 & P_3 & P_6 & P_1 & P_5 & P_4 & P_2\\
P_4 & P_4 & P_5 & P_6 & P_1 & P_2 & P_3\\
P_5 & P_5 & P_4 & P_2 & P_3 & P_6 & P_1\\
P_6 & P_6 & P_3 & P_4 & P_2 & P_1 & P_5
\end{array}
$$

推广到 $n$ 个对象：$n!$ 种置换 $P_i=\left(\begin{smallmatrix}1&2&\cdots&n\\ m_1&m_2&\cdots&m_n\end{smallmatrix}\right)$ 构成 **置换群**（permutation group / symmetric group），记为 $S_n$。$n\ge3$ 时 $S_n$ 非 Abel。

**例 7** 循环群　 幂序列 $C^n=\{a,a^2,\dots,a^n=e\}$ 对乘法构成群，称为 $n$ 阶**循环群**（cyclic group），结构与 $\tilde{\mathbb Z}_n$ 相同。 例如 2 阶群 $\{e,I\}\cong\tilde{\mathbb Z}_2$ 就是 2 阶循环群。无限循环群 $C^\infty\cong\tilde{\mathbb Z}$。

**例 8** 6 阶二面体群 $D_3$　 正三角形的对称群。

![图 2](/posts/group-theory-note-1/fig_2.png)

$e$：不转。

$d$：绕 IV 转 $2\pi/3$；$f$：绕 IV 转 $4\pi/3$。

$a$：绕 I 转 $\pi$；$b$：绕 II 转 $\pi$ $c$：绕 III 转 $\pi$。

$\{e,d,f,a,b,c\}$ 构成 6 阶群，记为 $D_3$。轴 IV 垂直于纸面。

**例 9** $SO(2)$　 三维空间中绕固定轴 $\vec k$ 的转动 $\{R_{\vec k}(\theta)\mid -\pi\le\theta<\pi\}$ 构成群：

1.  封闭性：$R_k(\theta_1)R_k(\theta_2)=R_k(\theta_1+\theta_2 \bmod 2\pi)$；

2.  结合律：$\big(R_k(\theta_1)R_k(\theta_2)\big)R_k(\theta_3)=R_k(\theta_1)\big(R_k(\theta_2)R_k(\theta_3)\big)$；

3.  单位元：$R_k(0)$；

4.  逆元：$R_k(\theta)^{-1}=R_k(-\theta)$。

记为 $SO(2)$，即二维平面内的纯转动。$SO(2)$ 由一个连续参数 $\theta$ 标记，是**最简单的 Lie 群**。

## 4　子群

$H\subseteq G$ 且 $H$ 在 $G$ 的乘法下构成群，称 $H$ 为 $G$ 的**子群**（subgroup），记 $H\leqslant G$。

- 子群必含单位元 $e$；

- $G$ 可以有多个子群，它们至少有一个公共元素 $e$。

> **【子群判据】**
>
> 非空子集 $H\subseteq G$ 是子群 $\iff$ $\forall\,h_\alpha,h_\beta\in H$，有 $h_\alpha h_\beta^{-1}\in H$。

*证明.* “$\Leftarrow$”（判据 $\Rightarrow$ 子群）：

1.  取 $h_\beta=h_\alpha$：$h_\alpha h_\alpha^{-1}=e\in H$，单位元；

2.  取 $h_\alpha=e$：$e\,h_\beta^{-1}=h_\beta^{-1}\in H$，逆元；

3.  $h_\alpha,h_\beta\in H\Rightarrow h_\beta^{-1}\in H\Rightarrow h_\alpha h_\beta=h_\alpha(h_\beta^{-1})^{-1}\in H$，封闭性；

4.  结合律由 $G$ 的乘法保证（沿用）。

“$\Rightarrow$”：$H$ 是子群，则 $h_\beta^{-1}\in H$，由封闭性 $h_\alpha h_\beta^{-1}\in H$。 $\square$

**交与并.** 子群 $H_1\cap H_2$ 仍是子群；子群 $H_1\cup H_2$ 不一定是子群。

- 交：$h_\alpha,h_\beta\in H_1\cap H_2$，则在 $H_1$、$H_2$ 中分别有 $h_\alpha h_\beta^{-1}\in H_1$、$h_\alpha h_\beta^{-1}\in H_2$，故 $h_\alpha h_\beta^{-1}\in H_1\cap H_2$。

- 并的反例：$\{0,2,4\}$ 与 $\{0,3\}$ 都是 $\tilde{\mathbb Z}_6$ 的子群，但 $2\oplus3=5\notin\{0,2,3,4\}$。

**例 1** 平凡子群　 $\{e\}$ 与 $G$ 本身称为**平凡子群**（trivial subgroup），其余子群为非平凡子群。

**例 2** 群链　 全体偶数 $\mathbb Z_e$：$\tilde{\mathbb Z}_e\leqslant\tilde{\mathbb Z}\leqslant\tilde{\mathbb R}\leqslant\tilde{\mathbb C}$。

**例 3** $GL(n,\mathbb R)$　 $n$ 阶非奇异实矩阵。加上 $\det=1$ 的条件：$GL(n,\mathbb C)\to SL(n,\mathbb C)$，$GL(n,\mathbb R)\to SL(n,\mathbb R)$，且

$$
SL(n,\mathbb R)\ \leqslant\ \begin{Bmatrix}SL(n,\mathbb C)\\ GL(n,\mathbb R)\end{Bmatrix}\ \leqslant\ GL(n,\mathbb C).
$$

**例 4** $D_3$ 的子群　 $\{e,d,f\}$（转 0、$2\pi/3$、$4\pi/3$），$\{e,a\}$，$\{e,b\}$，$\{e,c\}$。

**例 5** 循环子群　 $\forall g\in G$，$C_g^m=\{g,g^2,\dots,g^m=e\}\leqslant G$。

> **【元素的阶】**
>
> 使 $g^m=e$ 成立的最小自然数 $m$ 称为 $g$ 的**阶**（order of element / period）。每个元素都有阶。

对 $n$ 阶有限群，幂 $g^k$ 由封闭性都在 $G$ 中，故必有 $m\le n$ 使 $g^m=e$，否则 $C_g$ 比 $G$ 还大。

**例 6** 中心　 $Z(G)=\{a\in G\mid ax=xa,\ \forall x\in G\}$ 是 $G$ 的 Abel 子群，称为 $G$ 的**中心**（center）。

## 5　生成元

设 $S=\{g_1,g_2,\dots\}\subseteq G$，$G'\leqslant G$。若 $G'$ 的所有元素都能写成 $S$ 中元素（及其逆）的乘积，则称 $S$ 为 $G'$ 的**生成元集合**（generating set），$S$ 的元素为 $G'$ 的生成元。可以有 $G'=G$。

- 生成元不唯一；对有限群，可以考虑一组个数最少的生成元。

- 有限群 $\Rightarrow$ 生成元有限；反之不成立：有限个生成元可以生成无限群（如 $\tilde{\mathbb Z}=\langle1\rangle$）。

**例 1** 一个生成元　 $C^n=\{a,\dots,a^n=e\}$：$S=\{a\}$；$\tilde{\mathbb Z}$：$S=\{1\}$。

**例 2** 两个生成元　 $D_3$：$S=\{a,b\}$， $e=a^2,\ d=ba,\ f=ab,\ a,\ b,\ c=bab$。

**生成的群.** 由 $S=\{g_1,\dots,g_s\}$ 生成的群

$$
\langle g_1,\dots,g_s\rangle=\{\,g_{k_1}^{i_1}\cdots g_{k_t}^{i_t}\mid t\in\mathbb N;\ i_1,\dots,i_t\in\mathbb Z;\ k_1,\dots,k_t\in\{1,\dots,s\}\,\}.
$$

用生成元构造子群：$\langle g_1\rangle=C^m_{g_1}$（某个循环子群），$\langle g_1,g_2\rangle\leqslant G$，$\langle g_1,g_2,g_3\rangle\leqslant G$，……

**定义关系.** 集合 $W=\{W_i(g_1,\dots,g_s)=e\mid i=1,\dots,m\}$，其中 $W_i$ 是由 $g_1,\dots,g_s$ 组成的乘积（字），每个 $W_i=e$ 称为一个**定义关系**（defining relation）。 定义关系并非多余：一般用少数几条关系即可定义一个群。

> **【$D_3$ 的定义关系】**
> 
> $$a^2=e,\qquad b^2=e,\qquad (ab)^3=e .$$
>

由这三条关系，长度 2、3 的字都可约化：$aa=bb=e$；$aaa=a$，$bbb=b$，$abb=a$，$baa=b$，$aab=b$，$bba=a$，$aba=bab$。所以 $D_3$ 只有 6 个不同元素。

## 6　陪集

研究子群与整个群的关系，最终导出 Lagrange 定理。

设 $H\leqslant G$，$u\in G$，$u\notin H$。定义

$$
uH=\{uh_\alpha\mid h_\alpha\in H\}\ \text{（\textbf{左陪集}（left coset））},\qquad Hu=\{h_\alpha u\mid h_\alpha\in H\}\ \text{（右陪集）},
$$

$u$ 称为陪集的**代表元**（representative）。以下以左陪集为例。

1.  陪集中元素个数 $=$ 子群 $H$ 的阶（群的阶 = 元素个数）。

2.  $uH\cap H=\varnothing$：若 $uh_\alpha=h'\in H$，则 $u=h'h_\alpha^{-1}\in H$，矛盾。

3.  陪集不构成子群（不含单位元）。

4.  **陪集定理**：两个陪集或者完全相同，或者完全不同（无公共元素）。

    *证明.* 设 $u_1,u_2\notin H$，$u_1H$ 与 $u_2H$ 有公共元素 $u_1h_n=u_2h_m$。则 $u_2^{-1}u_1=h_mh_n^{-1}\in H$， 由重排定理 $u_2^{-1}u_1H=H$，即 $u_1H=u_2H$。只要有一个公共元素，两陪集就完全相同。 $\square$

5.  陪集的代表元不唯一：陪集中任意元素都可作代表元。若 $v\in uH$，则 $v=ve\in vH$ 与 $uH$ 有公共元素 $v$，由 (4) $vH=uH$； 若 $v\notin uH$，则 $vH$ 与 $uH$ 完全不同。

> **【Lagrange 定理】**
>
> 有限群的子群的阶是该群的阶的因子：$|G|=j\,|H|$，$j$ 为 $H$ 在 $G$ 中的**指标**（index）。

*证明.* 取 $u_1\notin H$，左陪集 $u_1H$ 与 $H$ 完全不同。若 $H\cup u_1H\neq G$，取 $u_2\in G\setminus(H\cup u_1H)$，则 $u_2H$ 与前两者都不相交。 如此继续直到穷尽 $G$。每个陪集都有 $|H|$ 个元素，故 $|G|$ 是 $|H|$ 的整数倍。 $\square$

逆定理不成立：$|G|$ 的因子不一定都是某个子群的阶。

**推论.** 阶为素数的群都是循环群，且只有平凡子群。每个元素生成的群 $\langle g\rangle$ 的阶整除素数 $p$，只能是 $\{e\}$ 或 $G$，故 $G=\langle g\rangle$ 为循环群。

**补充.** 给定子群后，用陪集把群完全分割的方式是唯一的：若有两种分割，可以找到完全相同的陪集依次移除，最后不会剩下不同的分割块。

**例 1** $D_3$ 的陪集　 4 个非平凡子群 $H_1=\{e,d,f\}$，$H_2=\{e,a\}$，$H_3=\{e,b\}$，$H_4=\{e,c\}$。

$$
\begin{array}{cccc c}
\hline
\text{子群} & \text{左陪集} & \text{右陪集} & \text{子群与不同陪集总数} & \text{子群元素数}\\\hline
H_1 & aH_1 & H_1a & 2 & 3\\
H_2 & bH_2,\ cH_2 & H_2b,\ H_2c & 3 & 2\\
H_3 & aH_3,\ cH_3 & H_3a,\ H_3c & 3 & 2\\
H_4 & aH_4,\ bH_4 & H_4a,\ H_4b & 3 & 2\\\hline
\end{array}
$$

对 $H_1$ 有 $aH_1=H_1a$。陪集中任意元素都可作代表元：

$$
aH_1=\{a,b,c\}=bH_1=cH_1,\qquad bH_2=\{b,\ ba=d\}=dH_2=\{da=b,\ d\}.
$$

## 7　共轭元素与类

> **【共轭】**
>
> 对 $f,g\in G$，若 $\exists\,h\in G$ 使 $hfh^{-1}=g$（等价地 $hf=gh$；也等价于 $\exists\,h'=h^{-1}$ 使 $h'gh'^{-1}=f$）， 则称 $f$ 与 $g$ **共轭**（conjugate），记 $f\sim g$。$hfh^{-1}$ 称为 $h$ 对 $f$ 的**共轭运算**（conjugate operation）。

共轭是等价关系：

1.  自反性：$f=e^{-1}fe$，故 $f\sim f$；

2.  对称性：$f\sim g\Rightarrow g\sim f$；

3.  传递性：$f_1\sim g$，$f_2\sim g$ $\Rightarrow$ $f_1\sim f_2$。由 $h_1f_1h_1^{-1}=g=h_2f_2h_2^{-1}$ 得 $(h_2^{-1}h_1)f_1(h_2^{-1}h_1)^{-1}=f_2$。

> **【类】**
>
> 所有相互共轭的元素构成一个**类**（conjugacy class）。$g$ 所在的类为 $\{g_igg_i^{-1}\mid g_i\in G\}$。

**例 1** $D_3$　 $D_3=\{e,d,f,a,b,c\}$ 有 3 个类：$\{e\}$，$\{d,f\}$，$\{a,b,c\}$。

**例 2** Abel 群　 每个元素自成一类：$a_iaa_i^{-1}=aa_ia_i^{-1}=a$，$\forall a_i$。

**类的性质.**

1.  单位元 $e$ 自成一类。

2.  同类元素的阶相同。

    *证明.* 设 $g_\beta=Xg_\alpha X^{-1}$，$g_\alpha$ 的阶为 $n$。则 $g_\beta^n=(Xg_\alpha X^{-1})^n=Xg_\alpha^nX^{-1}=XeX^{-1}=e$，故 $g_\beta$ 的阶 $m\le n$； 反过来同理 $n\le m$，所以 $m=n$。 $\square$

3.  一个群通常含几个类，每个元素只属于一个类：两个不同的类没有公共元素。

> **【类定理】**
>
> 有限群中每个类的元素个数都是群的阶的因子。

*证明.* 取类中一个元素 $f$，考虑与 $f$ 对易的所有元素

$$
H^f=\{h\in G\mid hfh^{-1}=f\}=\{h\in G\mid hf=fh\}.
$$

**$H^f$ 是子群**：逆元——$h\in H^f\Rightarrow f=h^{-1}fh\Rightarrow fh^{-1}=h^{-1}f$，故 $h^{-1}\in H^f$； 封闭——$h_\alpha,h_\beta\in H^f\Rightarrow h_\alpha h_\beta f h_\beta^{-1}h_\alpha^{-1}=h_\alpha fh_\alpha^{-1}=f$，故 $h_\alpha h_\beta\in H^f$。

**关键引理**：$g_\alpha fg_\alpha^{-1}=g_\beta fg_\beta^{-1}$（两个元素对 $f$ 的共轭给出 $f$ 类中同一元素）$\iff$ $g_\alpha,g_\beta$ 属于 $H^f$ 的同一个左陪集。

- “$\Rightarrow$”：$g_\alpha fg_\alpha^{-1}=g_\beta fg_\beta^{-1}\Rightarrow(g_\alpha^{-1}g_\beta)f(g_\alpha^{-1}g_\beta)^{-1}=f\Rightarrow g_\alpha^{-1}g_\beta\in H^f\Rightarrow g_\beta\in g_\alpha H^f$。

- “$\Leftarrow$”：$g_\beta=g_\alpha h$，$h\in H^f$，则 $g_\beta fg_\beta^{-1}=g_\alpha hfh^{-1}g_\alpha^{-1}=g_\alpha fg_\alpha^{-1}$。

因此不同陪集的元素对 $f$ 作共轭，给出 $f$ 类中的不同元素；$g fg^{-1}$（$g$ 取遍 $G$）穷举 $f$ 的类。 于是 $f$ 类的元素个数 $=$ $H^f$ 在 $G$ 中的指标（陪集个数），由 Lagrange 定理是 $|G|$ 的因子。 $\square$

可尝试不用 $H^f$ 来证明。

**类完全分割群.** 每个元素只属于一个类，所以全部类构成群的一个分割：

![图 3](/posts/group-theory-note-1/fig_3.png)

## 8　不变子群

> **【不变子群】**
>
> 若子群 $H\leqslant G$ 对每个 $h\in H$ 都包含与 $h$ 同类的所有元素，即 $\forall\,u\in G,\ \forall\,h\in H:\ uhu^{-1}\in H$， 则称 $H$ 为 $G$ 的**不变子群**（invariant / normal subgroup），记 $H\trianglelefteq G$。不变子群就是由若干个完整的类组成的子群。

**例 1** $D_3$　 4 个非平凡子群中只有 $\{e,d,f\}$ 是不变子群。

**例 2** Abel 群　 Abel 群的子群都是不变子群：每个元素自成一类，任何子群都是若干类的无交并。

**用不变子群给群分类.**

- 若 $G$ 不含非平凡不变子群，称为**单群**（simple group）；

- 若 $G$ 不含非平凡的 Abel 不变子群，称为**半单群**（semi-simple group）。

> **【定理】**
>
> 设 $H\trianglelefteq G$，$u\in G$，$u\notin H$。当 $h$ 取遍 $H$ 时，$uhu^{-1}$ 也恰好取遍 $H$ 的所有元素且每个只出现一次，即
> 
> $$uHu^{-1}=H,\qquad uH=Hu .$$
>
> **不变子群的左陪集与右陪集完全相同。**
>

*证明.* （这里遍历 $h\in H$，$u$ 固定。） (1) 取遍：$H$ 不变，故 $\forall h\in H$，$u^{-1}hu=h'\in H$，从而 $h=uh'u^{-1}$，每个 $h$ 都被取到。 (2) 仅一次：若 $h_\alpha\neq h_\beta$ 而 $uh_\alpha u^{-1}=uh_\beta u^{-1}$，则 $h_\alpha=h_\beta$，矛盾。 $\square$

## 9　商群

设 $H\trianglelefteq G$，其陪集串（coset chain）为 $\{H,u_1H,u_2H,\dots,u_{j-1}H\}$。考察两个陪集相乘：

$$
\begin{aligned}
(u_iH)(u_kH)&=(u_iHu_k)H=(u_iu_k)(u_k^{-1}Hu_k)H\\
&=(u_iu_k)\,HH &&\text{（$H$ 不变：$u_k^{-1}Hu_k=H$）}\\
&=(u_iu_k)H &&\text{（封闭性：$HH=H$）.}
\end{aligned}
$$

这定义了陪集之间的“乘法”。

> **【商群】**
>
> 不变子群 $H$ 的陪集在上述乘法下构成群，称为**商群**（quotient group），记为 $G/H$。它的元素是集合（$H$ 及其陪集，不分左右）。 若 $|G|=n$，$|H|=m$，则 $|G/H|=j=n/m$；由 Lagrange 定理，$j$ 也是 $n$ 的因子。

**例 1** $D_3/d_3$　 $D_3$ 的不变子群 $d_3=\{e,d,f\}$，陪集串为 $d_3,\ ad_3$，所以 $D_3/d_3=\{d_3,\ ad_3\}\cong\tilde{\mathbb Z}_2$。

## 10　同构

> **【同构】**
>
> 若群 $G$ 与 $F$ 的元素之间存在一一对应 $g_i\leftrightarrow f_i$，且保持乘法： $g_i\leftrightarrow f_i,\ g_j\leftrightarrow f_j\ \Rightarrow\ g_ig_j\leftrightarrow f_if_j$， 则称 $G$ 与 $F$ **同构**（isomorphic），记 $G\cong F$。

**同构的性质.**

1.  $G\cong F\Rightarrow F\cong G$（元素一一对应）。

2.  互逆元素对应互逆元素：$g_i\leftrightarrow f_i\iff g_i^{-1}\leftrightarrow f_i^{-1}$；单位元对应单位元 $e_G\leftrightarrow e_F$。

3.  同构的群乘法表相同，所以在群论范围内称它们“抽象地相等”（具体含义可以不同）。所有抽象相等的群 $\Rightarrow$ 一个**抽象群**（abstract group）。

给定阶数（有限）时，不同乘法结构（互不同构）的群只有有限个：

$$
\begin{array}{cc|cc}
\hline
\text{阶} & \text{群的个数} & \text{阶} & \text{群的个数}\\\hline
1&1&9&2\\ 2&1&10&2\\ 3&1&11&1\\ 4&2&12&5\\ 5&1&13&1\\ 6&2&14&2\\ 7&1&15&1\\ 8&5&16&14\\\hline
\end{array}
$$

**例 1** 2 阶群　 空间反演群 $K=\{E,I\}$ 与数乘群 $N_2=\{1,-1\}$：$K\cong N_2$。2 阶群的乘法表只有一种： $\begin{array}{c|cc} & e & a\\\hline e&e&a\\ a&a&e\end{array}$。

**例 2** 3 阶群　 任意 3 阶群 $\cong$ 3 阶循环群 $C^3$：3 阶群只有一种乘法结构。

**例 3** 4 阶循环群　 $G=\{e=1,\ a=i,\ b=-1,\ c=-i\}$， $F=\Big\{E=\left(\begin{smallmatrix}1&0\\0&1\end{smallmatrix}\right),\ A=\left(\begin{smallmatrix}0&1\\-1&0\end{smallmatrix}\right),\ B=\left(\begin{smallmatrix}-1&0\\0&-1\end{smallmatrix}\right),\ C=\left(\begin{smallmatrix}0&-1\\1&0\end{smallmatrix}\right)\Big\}$。 二者都是循环群，$G\cong F$。

**例 4** $D_3\cong S_3$　 把三角形顶点 $A,B,C$ 与 $1,2,3$ 对应即可（正三角形对称群 $\cong$ 3 元素置换群）：

$$
e,\ d,\ f,\ a,\ b,\ c\quad\longleftrightarrow\quad P_1,\ P_6,\ P_5,\ P_4,\ P_3,\ P_2 .
$$

> **【Cayley 定理】**
>
> 任何一个 $n$ 阶有限群都同构于置换群 $S_n$（$n!$ 阶）的某个子群。

*证明.* 把 $n$ 阶群的元素按一定次序排列为 $G=\{g_1,\dots,g_n\}$。对 $g_\alpha\in G$，由重排定理 $g_\alpha G=\{g_{\alpha_1},\dots,g_{\alpha_n}\}$ 是 $G$ 的一个重排，由此得对应

$$
g_\alpha\longleftrightarrow P(g_\alpha)=\begin{pmatrix}1&2&\cdots&n\\ \alpha_1&\alpha_2&\cdots&\alpha_n\end{pmatrix}.
$$

再证乘积也对应：若 $g_\beta g_\alpha G=\{g_{\gamma_1},\dots,g_{\gamma_n}\}$，则 $g_\gamma=g_\beta g_\alpha\leftrightarrow P(g_\gamma)=P(g_\beta)P(g_\alpha)$。 于是 $n$ 个不同置换 $P(g_1),\dots,P(g_n)$ 满足封闭性、结合律、单位元、逆元，构成 $S_n$ 的子群 $S_n'$，且 $G\cong S_n'\leqslant S_n$。 $\square$

**自同构**（automorphism）. 群到自身的同构。平庸的自同构 $\varphi_0:g_i\leftrightarrow g_i$。 $C^3=\{a,a^2,a^3=e\}$ 有非平庸自同构 $\varphi_1:\ e\leftrightarrow e,\ a\leftrightarrow a^2$（旋转方向反向）。

## 11　同态

> **【同态】**
>
> 把同构的一一对应放宽为多对一：$g_i\to f_i,\ g_j\to f_j\ \Rightarrow\ g_ig_j\to f_if_j$，称 $G$ 与 $F$ **同态**（homomorphic），记 $G\sim F$。

**同态的性质.**

1.  $G\sim F$ 不一定有 $F\sim G$。

2.  $G\sim F$ 把 $G$ 中的互逆元素映为 $F$ 中的互逆元素。

3.  $G_1\sim F$，$G_2\sim F$，不一定有 $G_1\sim G_2$ 或 $G_2\sim G_1$。

4.  任何群都有平庸同态：全部映到单位元 $e$。

**同态核.** $G\sim F$ 时，$G$ 中映到 $e_F$ 的元素集合称为**同态核**（kernel）。

> **【同态核定理】**
>
> 设 $G\sim F$，同态核为 $H$，则 (1) $H$ 是 $G$ 的不变子群；(2) 商群 $G/H\cong F$。

*证明.* (1) $\forall h\in H$，$h\to e_F$。$\forall g\in G$，$g\to f$，则 $ghg^{-1}\to fe_Ff^{-1}=e_F$，所以 $ghg^{-1}\in H$。 $g$ 取遍 $G$，$H$ 包含与 $h$ 同类的所有元素，$H$ 为不变子群。

\(2\) $G/H=\{H,g_1H,\dots,g_{j-1}H\}$，令 $g_iH\to f_i$，则 $G/H\sim F$。只需证这是一一对应： 若 $g_\alpha H\neq g_\beta H$ 但 $g_\alpha\to f$、$g_\beta\to f$，则 $g_\alpha^{-1}g_\beta\to f^{-1}f=e_F$，即 $g_\alpha^{-1}g_\beta\in H$， 从而 $g_\beta H=g_\alpha H$，矛盾。故 $G/H\cong F$。 $\square$

**例 1** $D_3\sim K$　 $D_3$ 有不变子群 $d_3=\{e,d,f\}$，$D_3/d_3=\{d_3,ad_3\}$ 为 2 阶群。所有 2 阶群都同构，故 $D_3/d_3\cong K=\{E,I\}$（2 阶空间反演群）。 由此可构造同态

$$
\{e,d,f\}\to E,\qquad \{a,b,c\}\to I,
$$

$d_3$ 就是同态核。

## 12　群的直积

子群、陪集、类等把群元素分类、把群分割成较小的群或集合。反过来，怎样把群扩大？——群的直积。

## 12.1　群是两个子群的直积

> **【直积】**
>
> 若 $n$ 阶群 $G$ 有两个子群 $G_1,G_2$ 满足 (1) $G$ 的任意元素都可唯一表示为 $g_{\alpha\beta}=g_{1\alpha}g_{2\beta}$（$g_{1\alpha}\in G_1$，$g_{2\beta}\in G_2$）； (2) $g_{1\alpha}g_{2\beta}=g_{2\beta}g_{1\alpha}$， 则称 $G$ 为 $G_1$、$G_2$ 的**直积**（direct product），记 $G=G_1\otimes G_2$；$G_1,G_2$ 称为**直积因子**（direct product factor），$n=n_1n_2$。 直积可看作商群的逆运算。

**直积的性质.**

- 由条件 (2)，$G_1$ 的每个元素与 $G_2$ 的每个元素对易，$G_1\otimes G_2=G_2\otimes G_1$。

- 单位元是 $G_1$、$G_2$ 唯一的公共元素。以 $G_1$ 元素为列、$G_2$ 元素为行排成的表格恰好给出 $G$ 的所有元素。

- $G_1,G_2$ 都是 $G$ 的不变子群。  
*证明.* 对 $g_{1\gamma}g_{2\beta}\in G$ 和任意 $g_{1\alpha}\in G_1$（利用 $G_1$、$G_2$ 元素对易）：

$$
(g_{1\gamma}g_{2\beta})\,g_{1\alpha}\,(g_{1\gamma}g_{2\beta})^{-1}=g_{1\gamma}g_{2\beta}g_{1\alpha}g_{2\beta}^{-1}g_{1\gamma}^{-1}=g_{1\gamma}g_{1\alpha}g_{1\gamma}^{-1}\in G_1 .
$$

$g_{1\gamma}g_{2\beta}$ 取遍 $G$，所以 $g_{1\alpha}$ 的整个类都在 $G_1$ 中，$G_1\trianglelefteq G$；$G_2$ 同理。

- $G$ 对一个直积因子的商群同构于另一个直积因子：$G/G_2\cong G_1$，$G/G_1\cong G_2$。  
  *证明.* $G_2\trianglelefteq G$，取 $G_1$ 的元素 $\{g_{11},\dots,g_{1n_1}\}$ 构造陪集串 $G_2,\ g_{11}G_2,\dots,g_{1n_1}G_2$； 它必能穷尽 $G$，否则违反条件 (1)（$g_{1\alpha}g_{2\beta}$ 穷尽 $G$）。陪集代表元恰好构成 $G_1$，于是有自然同构 $g_{1\alpha}G_2\leftrightarrow g_{1\alpha}$。

**例 1** $C^6$　 $C^6=\{a,\dots,a^6=e\}$ 有 2 个不变子群 $C^2=\{a^3,a^6=e\}$、$C^3=\{a^2,a^4,a^6=e\}$，且 $C^6/C^2\cong C^3$，$C^6/C^3\cong C^2$，$C^6=C^2\otimes C^3$。

**例 2** $D_3$　 $D_3$ 只有 1 个非平凡不变子群，无法表示为不变子群的直积。

## 12.2　群的两个子群的直积

$G_1,G_2\leqslant G$，若只有 $G$ 的一部分元素满足：(1) 可唯一表示为 $g_{\alpha\beta}=g_{1\alpha}g_{2\beta}$；(2) $g_{1\alpha}g_{2\beta}=g_{2\beta}g_{1\alpha}$， 则 $G_1\otimes G_2$ 构成 $n_1n_2$ 阶群，一般 $G_1\otimes G_2\leqslant G$。§12.1 是 $G_1\otimes G_2=G$ 的特例。

**例 3** $S_2\otimes S_1\leqslant S_3$　 $S_3\,(\cong D_3)$ 有子群 $S_2=\left\{\left(\begin{smallmatrix}1&2\\1&2\end{smallmatrix}\right),\left(\begin{smallmatrix}1&2\\2&1\end{smallmatrix}\right)\right\}$（2 阶）、$S_1=\left\{\left(\begin{smallmatrix}3\\3\end{smallmatrix}\right)\right\}$（1 阶）：

$$
S_2\otimes S_1=\left\{\left(\begin{smallmatrix}1&2&3\\1&2&3\end{smallmatrix}\right),\ \left(\begin{smallmatrix}1&2&3\\2&1&3\end{smallmatrix}\right)\right\}\leqslant S_3 .
$$

同理 $S_m\otimes S_n\leqslant S_{m+n}$。

## 12.3　两个群的直积群

从已知的群得到更大的群。 群 $G_a=\{\dots,g_a,\dots\}$ 为 $n_a$ 阶，$G_b=\{\dots,g_b,\dots\}$ 为 $n_b$ 阶。要求 (1) $G_a\cap G_b=\{e\}$；(2) $\forall g_a\in G_a,\ g_b\in G_b$，$g_ag_b=g_bg_a$， 则可作直积 $G=G_a\otimes G_b$。此处 $g_ag_b$ 只是以“对”的形式出现，不是某种已有的乘法。乘法定义为

$$
(g_ag_b)(g_a'g_b')=(g_ag_a')(g_bg_b')=g_a''g_b''\in G\quad\text{（封闭性）},
$$

类似地有 $G/G_a\cong G_b$，$G/G_b\cong G_a$。

**例 4** 物理中的直积　 把系统较低的对称性扩展到较高的对称性，如 $SU(2)\otimes U(1)$ 对称性等。 当两个群的元素作用于不同对象（把群元素看作某种“操作”，作用的自由度不同）时，它们必然对易，从而可以作直积。

## 参考文献

1. 韩其智，孙洪洲．《群论》．北京：北京大学出版社，1987．
2. 阮东．群论讲义．清华大学物理系．
