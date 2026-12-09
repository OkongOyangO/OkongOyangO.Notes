---
title: "🤥基础拓扑学note(1)｜点集拓扑"
date: 2020-11-13T13:52:32+08:00
draft: false
math: true
tags: ["Topology", "Algebraic Topology", "Mathematics", "Handwritten Notes"]
categories: ["Physics Notes"]
---

震惊🤯，华大学子竟然这么久没有上传学习笔记☹️。

<!--more-->

本专栏作者是宣称要好好分享笔记而疯狂咕咕咕的唯一的人🥶。他身材很肥硕，青白脸色，一脸乱蓬蓬的胡子。上的虽然是华大，可是又菜又懒，似乎十多年没有学习。他对人说话，总是“不会吧不会吧”，听的人半懂不懂的。因为他又**菜**，又**虚**，经常犯**困**，别人便替他取下一个绰号，叫作**菜虚困**。**菜虚困**一到店，所有的人便都看着他笑，有的叫道，“**菜虚困**，你又咕笔记了！”他不回答，说：“在上传了，在上传了。”便导出几页笔记。他们又故意的高声嚷道，“你一定又抄人家笔记了！”**菜虚困**睁大眼睛说，“你怎么这样凭空污人清白……”“什么清白？我前天亲眼见你在寝室摸鱼。”**菜虚困**便涨红了脸，额上的青筋条条绽出，争辩道，“摸鱼不能算咕……摸鱼！……读书人的事，能算摸鱼么？”接连便是难懂的话，什么“不会真的有人觉得我在摸鱼吧”，什么“放松亿会儿”之类，引得众人都哄笑起来：知乎内外充满了快活的空气。

![](/posts/basic-topology-note-1/intro_2.jpg)

*菜虚困*

**手写原稿 PDF：**[topology_01_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/topology_01/topology_01_handwritten.pdf)

**LaTeX 排版 PDF：**[topology_01_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/topology_01/topology_01_latex.pdf)

> 原文发表于知乎：<https://zhuanlan.zhihu.com/p/287834705>

---

## 2020-09-15

1.  《点集拓扑与代数拓扑引论》，包志强；《同调论》，姜伯驹。

2.  期中 30%（Week 8 周六 2pm–4pm）；作业 30%（网络学堂）。

3.  Tue. 18:00–20:00，荷二办公楼 218。

## 1. 拓扑学简介

几何物体 $X$ $\xrightarrow[\text{不粘合}]{\text{不撕开}}$ 连续形变为 $Y$：$X\cong Y$（**同胚**（homeomorphic））。

① 如何说明可形变到 $Y$？追踪各点。双射 $f:X\to Y$：

$$
\begin{aligned} f\ \text{不撕开}&\iff f\ \text{连续},\\ f\ \text{不粘合}&\iff f^{-1}\ \text{不撕开}\iff f^{-1}\ \text{连续}. \end{aligned}
$$

> **【同胚映射】**
>
> $f$ 为一个**同胚映射**（homeomorphism） $\iff$ $f$、$f^{-1}$ 都连续。

**例 1**　 $R=$ 矩形，$D^2=$ 圆盘 $=\{(x,y)\mid x^2+y^2\le1\}$。

![图 1](/posts/basic-topology-note-1/fig_1.png)

拓扑学研究拓扑空间 & 连续映射。

Q：如何定义连续？如何说明 $X$ 无法同胚为 $Y$？——构造**拓扑不变量**（topological invariant）。

> **【拓扑不变量】**
>
> 对每个几何物体 $X$，构造一个代数量 $A(X)$，希望
> 
> $$X\cong Y\ \Longrightarrow\ A(X)\cong A(Y). \qquad(\circledast)$$
>
> 这样就有可能区分不同胚的几何物体：若 $A(X)\ncong A(Y)$，则由 ($\circledast$)，$X\ncong Y$。
>

Q：如何去保证 ($\circledast$)？

![图 2](/posts/basic-topology-note-1/fig_2.png)

有：几何物体、几何物体间的映射。e.g. 照相：给三维物体一个二维的不变量。 我们关心同胚（映射），故 $A$ 也能作用于几何世界的映射。

希望：

- 几何物体 $X$ $\overset{\text{不变量机制 }A}{\rightsquigarrow}$ 代数对象 $A(X)$；

- 连续映射 $f:X\to Y$ $\rightsquigarrow$ 代数同态 $A(f):A(X)\to A(Y)$。

> **【$A$ 机制满足的性质】**
> 
> $$A(g\circ f)=A(g)\circ A(f)\quad\text{（考虑 }X\cong Y\cong Z\text{）},\qquad A(\mathrm{id}_X)=\mathrm{id}_{A(X)}\quad\text{（考虑 }X\cong X\text{）}.$$
>

由此 $A$ 就是一个拓扑不变量。因为若 $X\cong Y$，有 $f:X\to Y$，$g=f^{-1}:Y\to X$：

![图 3](/posts/basic-topology-note-1/fig_3.png)

$$
g\circ f=\mathrm{id}_X,\quad f\circ g=\mathrm{id}_Y;\qquad \begin{aligned} A(g)\circ A(f)&=A(g\circ f)=A(\mathrm{id}_X)=\mathrm{id}_{A(X)},\\ A(f)\circ A(g)&=A(f\circ g)=\mathrm{id}_{A(Y)}. \end{aligned}
$$

则 $A(g)$ 和 $A(f)$ 在代数世界中互为逆 $\Rightarrow A(X)\cong A(Y)$。

**代数拓扑**（algebraic topology）：几何对象的代数“照相”。

**例 2**　 两大类拓扑不变量。

**第一类.** ① 数几何物体 $X$ 的**连通块**（connected component）个数，称为 $\pi_0(X)$。

![图 4](/posts/basic-topology-note-1/fig_4.png)

② Poincaré（庞加莱）：区分球面 $S^2$ 与圆环 $T^2$。取橡皮筋：

![图 5](/posts/basic-topology-note-1/fig_5.png)

由此说明 $S^2\ncong T^2$。得到 $\pi_1$：**基本群**（fundamental group）（Poincaré：本质为 $\pi_0$）。

Q：如何描述橡皮筋缩成一个点？

![图 6](/posts/basic-topology-note-1/fig_6.png)

每个 $t$ 时刻，橡皮筋都代表 $X$ 上的一条闭道路。

$\gamma_{[0,1]}$ 共有一个端点 $x_0$。因此，关心的是

$$
\left\{\begin{array}{c}\text{几何物体 } X \text{ 上所有以 } x_0\\ \text{为端点的封闭道路}\end{array}\right\}\ \triangleq\ \Omega X \quad\text{（based loop space）}.
$$

![图 7](/posts/basic-topology-note-1/fig_7.png)

橡皮筋缩小 $\Rightarrow$ 给出 $\Omega X$ 中的一个**道路**（$\gamma_t$，$t\in[0,1]$ 的点组成的道路）。

前述 e.g.② 说 $\Omega S^2$ 是连成一块的；e.g.① 说 $\Omega T^2$ 不止一个连通块（有可能有不构成 $\gamma_1=\{x_0\}$ 的道路）。

> **【基本群】**
>
> $\pi_1(X)=\Omega X$ 的（道路）连通分支的个数，称为 $X$ 的基本群。

以上是第 0 个 & 第 1 个**同伦群**（homotopy group） $\rightsquigarrow$ **同伦论**（homotopy theory）。

**第二类不变量.**

$$
\begin{array}{c|c|c|c} \text{分类} & 1 & 6,\ 9 & 8\\ \hline & 0\text{ 个圈} & 1\text{ 个圈} & 2\text{ 个圈} \end{array}
$$

![图 8](/posts/basic-topology-note-1/fig_8.png)

如何说明 $X,Y,Z,W$ 彼此不同胚？$Y$、$Z$ 的“洞”与 $W$ 的“洞”维数不同。探测方式：探测“洞”的边界。

猜：可以数 $x$ 维洞的个数 $y$ $\rightsquigarrow$ **同调论**（homology theory）。

拓扑空间、连续映射；基本的拓扑性质（连通、紧致、Hausdorff）；基本群；奇异同调论。

**中心问题**：判断同胚；若可能，**按同胚分类**。按照几何物体维数来叙述：

- 0 维：点组成；

- 1 维：由圆周 or 直线构成；

- 2 维（1860，Möbius：可完全分类）；

![图 9](/posts/basic-topology-note-1/fig_9.png)

- 5 维以上（1960，Smale：已知代数不变量可精确刻画）；

- 4 维（1982，Freedman：可用代数不变量刻画 4D 拓扑空间）；

- 3 维（2003，Perelman：可刻画 3D 物体）。

4 维空间：拓扑结构 $\Downarrow$ 可定义连续映射的结构；微分结构 $\Downarrow$ 可定义**可微**的结构。 $\mathbb E^4$ 上微分结构人们知之甚少。

**按拓扑学分支分类.**

1.  **点集拓扑**（point-set topology）：一般拓扑空间的性质，1900–1930；

2.  **代数拓扑**（algebraic topology）：代数不变量（同调论、同伦论），1930–1970；

3.  **微分拓扑**（differential topology）：研究在几何物体上做微积分的办法；

4.  **低维拓扑**（low-dimensional topology）：2/3/4 维拓扑空间，1980–，其中想法来自 QFT；

5.  2010，同伦论：Jacob Lurie 无穷范畴理论，并用此观点改写代数几何。

## 1 拓扑空间

Q：定义连续映射。$f$ 连续：把附近的点映到附近。为此，定义“附近”。

Calculus 中 $\mathbb R^n$ 有欧氏距离 $d(x,y)=\sqrt{\sum_i(x_i-y_i)^2}$。

**开球邻域**（open ball） $B_r(x_0)=\{x\mid d(x,x_0)< r\}$。

进一步 $\Rightarrow$ 一族开球之并也可代表 $x_0$ 的一个附近。

Q：$X$ 上没有度量 $d$，如何定义附近？指定所有各种程度的“附近”。将这样一种指定称为一个**拓扑结构**（topology）。

> **【Def（拓扑结构）】**
>
> 若 $X$ 为一个集合，所谓 $X$ 上的一个拓扑结构指满足以下条件的一个子集族 $\mathcal T$：
>
> 1.  $\varnothing,\ X\in\mathcal T$；
>
> 2.  $\mathcal T$ 中有限个成员的交 $\in\mathcal T$；
>
> 3.  $\mathcal T$ 中若干成员的并 $\in\mathcal T$。
>
> （以上称为**拓扑公理**（axioms of topology）。）称 $(X,\mathcal T)$ 为一个**拓扑空间**（topological space）， 称 $\mathcal T$ 中成员为此拓扑上的“**开集**（open set）”。

Summary：给出拓扑 $=$ 指定所有“开集”。

> **【Def（闭集）】**
>
> $B\subset X$ 为此拓扑上的**闭集**（closed set） $\iff$ $B^c$ 为开集。

“闭集”也有对应的拓扑公理。若从上下文可知道 $\mathcal T$，也把拓扑空间 $(X,\mathcal T)$ 简称为 $X$。

## 2020-09-22

1\. 为了定义映射连续 $\to$ 指明**各程度的附近**，称此为给定的一个拓扑结构。即指定所有的开集（开集族 $\mathcal T$），s.t. ① $\varnothing$、全集 $\in\mathcal T$；② 开集有限交、任意并 $\in\mathcal T$。

**例 3** （离散拓扑）　 $X$，$\mathcal T=\{X\text{ 的所有子集}\}=2^X$，最大的拓扑结构。 对此拓扑而言，从 $(X,2^X)\to Y$ 的映射均连续。

**例 4** （平凡拓扑）　 $X$，$\mathcal T=\{\varnothing,X\}=\mathcal T_0$。从 $Y\to(X,\mathcal T_0)$ 的映射都连续。结构过于简单。

**例 5** （余有限拓扑）　 $X$，$\mathcal T_f=\{U\mid U\text{ 为有限集的余（补）集，或 }U=\varnothing\text{，或 }U=X\}$。多用于构造反例。

**代数几何中的 Zariski 拓扑.** $\mathbb C^n$ 中，$V$ 为闭集 $\iff$ $\exists$ 一族 $n$ 元多项式 $F_\alpha(x_1,\dots,x_n)$，$\alpha\in$ 指标集 $I$，s.t.

$$
V=\{(a_1,\dots,a_n)\mid \forall\alpha\in I\ \text{有}\ F_\alpha(a_1,\dots,a_n)=0\},
$$

即 $\{F_\alpha\}_{\alpha\in I}$ 的公共零点。证其有限并与无限交为闭集。 $\mathbb C^1$ 上的 Zariski topology $=$ $\mathbb C^1$ 上的余有限拓扑。

**例 6** （余可数拓扑）　 $(X,\mathcal T_c)$：$U\in\mathcal T_c\iff U=\varnothing$ 或 $U^c$ 为可数集。

**例 7**　 设 $X$ 上有 $\mathcal T_1$、$\mathcal T_2$ 两个拓扑结构。若 $\mathcal T_1\subseteq\mathcal T_2$，则称 $\mathcal T_2$ 比 $\mathcal T_1$ **更大/更精细**（finer），$\mathcal T_1$ 比 $\mathcal T_2$ **更粗略**（coarser）。

## 2. 度量拓扑

拓扑 $\iff$ 指定附近。若 $X$ 上有度量，有距离概念，则可用（距离小 $\iff$ 附近）。

> **【Def（度量）】**
>
> $X$ 上的**度量**（metric） $d:X\times X\to\mathbb R_{\ge0}$，s.t.
>
> 1.  对称：$\forall x,y\in X$，$d(x,y)=d(y,x)$；
>
> 2.  正定：$\forall x,y\in X$，$d(x,y)\ge0$，且 $d(x,y)=0\iff x=y$；
>
> 3.  三角不等式：$d(a,b)+d(b,c)\ge d(a,c)$。

> **【Def（度量拓扑）】**
>
> 度量空间 $(X,d)$ $\overset{\text{诱导}}{\rightsquigarrow}$ **度量拓扑**（metric topology）。定义开球邻域 $B_r(x_0):=\{x\mid d(x,x_0)< r\}$，
> 
> $$\mathcal T_d=\{U\mid U\text{ 为若干开球之并}\},\qquad U=\bigcup_{\alpha\in I}B_{r_\alpha}(x_\alpha),$$
>
> 其中 $I$ 可能为一个很大的指标集。
>

**引理.** $\mathcal T_d$ 是一个拓扑结构。

*证明.* ① $X$、$\varnothing$ 都是开集：易证。② 无限并为开集：易证。③ 有限交为开集：先取两个

$$
U=\bigcup_\alpha B_{r_\alpha}(x_\alpha),\qquad V=\bigcup_\beta B_{w_\beta}(y_\beta),\qquad U\cap V=\bigcup_{\alpha,\beta}\big(B_{r_\alpha}(x_\alpha)\cap B_{w_\beta}(y_\beta)\big),
$$

证 $B_{r_\alpha}(x_\alpha)\cap B_{w_\beta}(y_\beta)\in\mathcal T_d$ 即可。

![图 10](/posts/basic-topology-note-1/fig_10.png)

$\forall x\in B_{r_1}(x_1)\cap B_{r_2}(x_2)$，有 $d(x,x_1)< r_1$，$d(x,x_2)< r_2$。取正数 $r(x)< r_1-d(x,x_1)$ 且 $r(x)< r_2-d(x,x_2)$。 这样 $\forall\,d(x,y)< r(x)$：

$$
d(x_1,y)\le d(x_1,x)+d(x,y)< r_1,\qquad d(x_2,y)\le d(x_2,x)+d(x,y)< r_2,
$$

故 $y\in B_{r(x)}(x)\subset B_{r_1}(x_1)\cap B_{r_2}(x_2)$。于是

$$
\bigcup_{x\in B_{r_1}(x_1)\cap B_{r_2}(x_2)}B_{r(x)}(x)\ \subset\ B_{r_1}(x_1)\cap B_{r_2}(x_2)\ \subset\ \bigcup_{x\in B_{r_1}(x_1)\cap B_{r_2}(x_2)}B_{r(x)}(x),
$$

（左：每个 $B_{r(x)}(x)$ 都包含于 $B_{r_1}(x_1)\cap B_{r_2}(x_2)$；右：每个球至少含球心。） 从而 $B_{r_1}(x_1)\cap B_{r_2}(x_2)=\bigcup_x B_{r(x)}(x)\in\mathcal T_d$。得证，进而有限交也为开集。 $\square$

Summary：度量可诱导拓扑结构。

**例 8**　 $\mathbb R^n$ 中取 $d(x,y)=\sqrt{\sum_{i=1}^n(x_i-y_i)^2}$ $\Rightarrow$ 诱导 $\mathbb R^n$ 上的拓扑：$\mathbb R^n$ 的**欧式拓扑**（Euclidean topology）。 （之后若无说明，$\mathbb R^n$ 均赋予此拓扑。）

且以后，关心每个点附近都形如欧式空间的拓扑：“局部欧”的空间（**拓扑流形**（topological manifold））。

## 3. 术语

> **【Def】**
>
> $B$ 为闭集 $\iff$ $B^c$ 为开集。可用闭集语言定义拓扑。

设 $(X,\mathcal T_X)$ 已是一个拓扑，我们来关心 $X$ 的子集 $Y$。

![图 11](/posts/basic-topology-note-1/fig_11.png)

$X$ 已有“附近”概念，则 $Y$ 可从 $(X,\mathcal T_X)$ 中获得（继承）“附近”的概念（子空间拓扑）。

> **【Def（子空间拓扑）】**
>
> $\forall\,V\subset Y$：$V$ 为 $Y$ 的开集 $\iff$ $\exists\,U\in\mathcal T_X$ s.t. $V=U\cap Y$。这样得到的拓扑称为 $Y$ 的**子空间拓扑**（subspace topology）。

![图 12](/posts/basic-topology-note-1/fig_12.png)

Summary：子空间 $Y$ 的 open set 均为全空间 $X$ 的 open set 与 $Y$ 的交。

以后若不加以说明，则默认赋予子空间拓扑。

**例 9**　 $\mathbb E^n$ 的子集从 $\mathbb E^n$ 获得诱导拓扑。$S^n=\{(x_1,\dots,x_{n+1})\mid \sum x_i^2=1\}$ 从 $\mathbb R^{n+1}$ 获得子空间拓扑。

> **【Thm】**
>
> 设 $X$ 为拓扑空间。
>
> 1.  若 $Y\mathrel{\underset{\text{open}}{\subset}}X$，则 $Z\mathrel{\underset{\text{open}}{\subset}}Y$（子空间拓扑）$\iff Z\mathrel{\underset{\text{open}}{\subset}}X$；
>
> 2.  若 $Y^c\mathrel{\underset{\text{open}}{\subset}}X$，则 $Z^c\mathrel{\underset{\text{open}}{\subset}}Y$（子空间拓扑，即 $Y\setminus Z$）$\iff Z^c\mathrel{\underset{\text{open}}{\subset}}X$（即 $X\setminus Z$）。

$Z$ 为 $Y$ 子空间拓扑下的闭集

$$
\begin{aligned} &\iff Y\setminus Z\mathrel{\underset{\text{open}}{\subset}}Y\ \text{（子空间）}\\ &\iff Y\setminus Z=Y\cap(\text{某个 }X\text{ 的 open set }U)\\ &\iff Z=Y\cap(X\setminus U),\qquad X\setminus U\ \text{为 }X\text{ 的某个闭集}\\ &\iff Z=Y\cap(X\text{ 的某个闭集}). \end{aligned}
$$

Summary：子空间开（闭）集 $=$（$Y\cap X$ 的某个开（闭）集）。

来证 ①②。

*证明.* ① $Z\mathrel{\underset{\text{open}}{\subset}}Y\iff Z=Y\cap U,\ U\mathrel{\underset{\text{open}}{\subset}}X\ \overset{\ Y\mathrel{\underset{\text{open}}{\subset}}X\ }{\Longrightarrow}\ Z\mathrel{\underset{\text{open}}{\subset}}X$。 ② 类似。 $\square$

Summary：开子集（子空间拓扑下）的开集为全集的开集；闭子集的闭集为全集的闭集。 $\Rightarrow$ 子空间开（闭）集**不一定**为全空间的开（闭）集。

> **【Def（内点、邻域）】**
>
> $X$ 为拓扑空间，$A\subset X$，$a\in A$。若 $\exists\,a\in U\subset A$，$U\mathrel{\underset{\text{open}}{\subset}}X$，则 $a$ 为 $A$ 的**内点**（interior point），同时称 $A$ 为 $a$ 的**邻域**（neighbourhood）。
> 
> $$\operatorname{Int}(A)=A^\circ=\{x\mid x\text{ 为 }A\text{ 的内点}\},$$
>
> 称为 $A$ 的**内部**（interior）。
>

> **【Thm】**
>
> $A$ 的内部 $A^\circ$ 为包含在 $A$ 中的所有开集之并：
> 
> $$A^\circ=\bigcup_{\substack{U\mathrel{\underset{\text{open}}{\subset}}X\\ U\subseteq A}}U\ \overset{\text{记为}}{=\!=}\ C.$$
>

*证明.* ① 证 $A^\circ\subset C$：$\forall x\in A^\circ\Rightarrow x$ 为 $A$ 内点 $\Rightarrow\exists$ 开集 $U$ s.t. $x\in U\subseteq A$；有 $U\subset C$，故 $x\in U\subset C$ $\Rightarrow$ 故 $A^\circ\subset C$。

② $\forall y\in C\Rightarrow\exists\,U(y)\subset C$ s.t. $y\in U(y)$；有 $U(y)\subseteq A$，故 $y\in U(y)\subseteq A$，$y$ 为 $A$ 的内点 $\Rightarrow$ 故 $C\subset A^\circ$。Q.E.D. $\square$

Explanation：

1.  $A^\circ=\bigcup U\Rightarrow A^\circ$ 本身为一个开集，$A^\circ\subset A$；

2.  $A^\circ$ 为 $A$ 的**最大开子集**；

3.  利用 $A^\circ=\bigcup_{\text{开 }U\subseteq A}U$：若 $A\mathrel{\underset{\text{open}}{\subset}}X\iff A=A^\circ\iff\forall x\in A,\ x\in A^\circ$。

对偶地，可定义**闭包**（closure）。若 $X$ 为拓扑空间，$A\subseteq X$。（类比：点列 $\{x_n\}$ 极限为 $L$。）

![图 13](/posts/basic-topology-note-1/fig_13.png)

> **【Def（极限点）】**
>
> 称 $x$ 为 $A$ 的一个**极限点**（limit point）：$\forall\,x$ 的邻域 $U$，$U$ 总与 $A$ 相交。

有

![图 14](/posts/basic-topology-note-1/fig_14.png)

改为：$\forall\,x$ 的去心邻域 $U\setminus\{x\}$，总有 $(A\setminus\{x\})\cap U\neq\varnothing$。

> **【Def（闭包）】**
>
> $\overline A$ 为 $A$ 的闭包 $\iff$ $\overline A=A\cup\{x\mid x\text{ 为 }A\text{ 的极限点}\}$。

> **【Thm】**
>
> $\overline A$ 是所有包含 $A$ 的闭集的交：
> 
> $$\overline A=\bigcap_{\substack{B\text{ 闭}\\ A\subseteq B}}B\ \overset{\text{记为}}{=\!=}\ D.$$
>

*证明.* $x\in\overline A$：(a) $x\in A$；或 (b) $x$ 为 $A$ 的极限点。

\(a\) $\Rightarrow x\in A\Rightarrow\forall B_i$ s.t. $x\in B_i$ $\Rightarrow x\in\bigcap B$。

\(b\) $\iff$ $x$ 的任何**开邻域** $U$ 与 $A$ 相交。（开邻域也为邻域的一种；邻域中必有开邻域。）

> **【Def（开邻域）】**
>
> $U$ 为 $x$ 的**开邻域**（open neighbourhood） $\iff$ $U$ 开，且 $U$ 为 $x$ 的邻域。

由 $\big(\bigcap B\big)^c=\bigcup B^c$，$B^c\subset A^c$：

$$
\begin{aligned} x\in D&\iff \text{对任何包含 }A\text{ 的闭集 }B\ (=U^c),\ x\in B\\ &\iff \forall\,\text{开集 }U\ \text{s.t.}\ U^c\supseteq A,\ \text{有 }x\in U^c\\ &\iff \forall\,\text{开集 }U\ \text{s.t.}\ U\cap A=\varnothing,\ \text{有 }x\notin U\\ &\iff \forall\,\text{开集 }U\ \text{s.t.}\ x\in U,\ \text{有 }U\cap A\neq\varnothing\qquad\text{（逆否）}\\ &\iff \forall\,x\text{ 的开邻域 }U,\ \text{有 }U\cap A\neq\varnothing\\ &\iff x\in\overline A. \end{aligned}
$$

$\square$

Explanation：① $\overline A=\bigcap_{B\text{ 闭}}B\Rightarrow\overline A$ 为一族闭集之交 $\Rightarrow\overline A$ 为闭集；② $A\subset\overline A$； 由 ①② $\Rightarrow$ ③ $\overline A$ 为包含 $A$ 的**最小闭集**。

**例 10**　 $\mathbb R^1$，欧氏拓扑。$A=\mathbb Q$，求 $\overline A$：$\overline{\mathbb Q}=\mathbb R$。

*证明.* 反证法：若 $\overline{\mathbb Q}\neq\mathbb R$，则 $\mathbb R\setminus\overline{\mathbb Q}=$ 非空的开集 $=$ 若干开球邻域之并 $=\bigcup B_{r_\alpha}(x_\alpha)$。 取 $B_{r_\alpha}(x_\alpha)\subset\mathbb R\setminus\overline{\mathbb Q}\subset\mathbb R\setminus\mathbb Q$，故开球 $B_{r_\alpha}(x_\alpha)$（$\Leftrightarrow$ 开区间 $(a,b)$）中无有理数，矛盾。 $\square$

> **【Def（稠密）】**
>
> 称 $A$ **稠密**（dense） $\iff$ $\overline A=X$。例如 $\mathbb Q$ 为 $\mathbb R$ 的稠密子集。

设 $f:X\to\mathbb R$ 连续，定义 $f$ 的**支集**（support）：

$$
\operatorname{Supp}(f)=\overline{\{x\in X\mid f(x)\neq0\}}.
$$

![图 15](/posts/basic-topology-note-1/fig_15.png)

$f$ 在 $\operatorname{Supp}(f)$ 外处处为零。（可只关注 $\operatorname{Supp}(f)$。）

## 2020-09-29

1\. 给出拓扑结构 $\iff$ 给出各程度的附近 $\iff$ 给出所有开集（satisfying 拓扑公理）。由此定义 $f:X\to Y$ 是否连续。

回忆 $f:\mathbb R^n\to\mathbb R^m$ 的连续：$\iff\forall\,B_\varepsilon(f(x))\ \exists\,B_\delta(x)$ s.t. $f(B_\delta(x))\subset B_\varepsilon(f(x))$。

> **【Def（连续）】**
>
> $(X,\mathcal T_X)$、$(Y,\mathcal T_Y)$ 为拓扑空间。$f:X\to Y$ 在 $x\in X$ **连续**（continuous） $\iff$ $\forall\,f(x)\in V\in\mathcal T_Y$，$\exists\,x\in U\in\mathcal T_X$ s.t. $f(U)\subset V$。

$f\in C(X,Y)\iff f$ 在 $X$ 每点处都连续。

对于整体的连续性，有另一个刻画。

> **【Thm】**
>
> 以下等价：① $f:X\to Y$ 连续；② 开集原像集为开集；③ 闭集原像集为闭集。

*证明.* ②$\Rightarrow$①：$x\in f^{-1}(\text{开集})=$ 开集，$f(x)\in$ 开集。②$\iff$③。①$\Rightarrow$②：原像中的点都是内点。 $\square$

**例 11**　 ① 离散拓扑 $\to Y$；$X\to$ 平凡拓扑：都连续。 ② $\mathrm{id}_X:(X,\mathcal T_1)\to(X,\mathcal T_2)$ 连续 $\iff\mathcal T_2\subseteq\mathcal T_1$ $\iff$ $\mathcal T_1$、$\mathcal T_2$ 连续。

**命题.** ① 恒同映射 $\mathrm{id}_X:X\to X$ 连续；② 连续映射复合连续。

> **【Def（范畴）】**
>
> 所谓一个**范畴**（category） $\mathcal C$，指如下 5 个数据：
>
> - **对象集**：$\operatorname{Obj}(\mathcal C)$。称 $\operatorname{Obj}(\mathcal C)$ 的成员为 $\mathcal C$ 的**对象**（object），通常记 $X,Y,Z,\dots\in\operatorname{Obj}(\mathcal C)$。
>
> - **态射**：$\forall$ 两个对象 $X,Y\in\operatorname{Obj}(\mathcal C)$，指定出一个集合 $\operatorname{Hom}_{\mathcal C}(X,Y)$，称它的元素为从 $X$ 到 $Y$ 的**态射**（morphism），记为 $f:X\to Y$。
>
> - **态射复合法则**：$\forall X,Y,Z\in\operatorname{Obj}(\mathcal C)$，指定出“态射复合法则”，即
> 
> $$\operatorname{Hom}_{\mathcal C}(X,Y)\times\operatorname{Hom}_{\mathcal C}(Y,Z)\xrightarrow{\ \circ\ }\operatorname{Hom}_{\mathcal C}(X,Z),\qquad (f,g)\longmapsto g\circ f,$$
>
> 记为：$f:X\to Y$、$g:Y\to Z$ 复合为 $g\circ f:X\to Z$。
> 
> - **态射复合是结合的**：$\forall f:X\to Y$，$g:Y\to Z$，$h:Z\to W$，$h\circ(g\circ f)=(h\circ g)\circ f$。
>
> - **存在单位态射**：$\forall X\in\operatorname{Obj}(\mathcal C)$，存在一个态射 $\mathrm{id}_X\in\operatorname{Hom}_{\mathcal C}(X,X)$，满足 $\forall f\in\operatorname{Hom}_{\mathcal C}(X,Y)$，$f\circ\mathrm{id}_X=\mathrm{id}_Y\circ f=f$。

**例 12**　 集合 & 映射构成的范畴 $\mathsf{Set}$：对象 $=$ 集合；态射 $=$ 集合间的映射；单位态射 $=$ 恒同映射。

**例 13**　 线性空间 & 线性映射的范畴 $\mathsf{Vect}$：对象 $=$ 线性空间；$\operatorname{Hom}_{\mathsf{Vect}}(V,W)=\{$从 $V$ 到 $W$ 的所有线性映射$\}$。

**例 14**　 Matrix $=\mathcal M$：

- $\operatorname{Obj}(\mathcal M)=\mathbb Z_{\ge0}$；

- 态射：$\operatorname{Hom}_{\mathcal M}(n,m)=\{\text{所有 }m\times n\text{ 的矩阵}\}$；

- 态射的复合：$\forall A\in\operatorname{Hom}_{\mathcal M}(n,m)$，$B\in\operatorname{Hom}_{\mathcal M}(m,l)$（$A$ 为一个 $m\times n$ 矩阵，$B$ 为一个 $l\times m$ 矩阵）， $B\circ A=BA$（矩阵乘法）$\in\operatorname{Hom}_{\mathcal M}(n,l)$。

线性代数告诉我们 $\mathsf{Vect}$ 与 Matrix 这两个范畴等价。

**例 15**　 拓扑空间 & 连续映射的范畴 $\mathsf{Top}$：对象：拓扑空间；$\operatorname{Hom}_{\mathsf{Top}}(X,Y)=C(X,Y)$，连续映射。

**构建不变量理论**：从 $\mathsf{Top}$ 到别的范畴的一个“照相”。

![图 16](/posts/basic-topology-note-1/fig_16.png)

但 $\mathcal C$ 不仅包含了 Obj 信息，还有 $\operatorname{Hom}_{\mathcal C}$ 的信息。

> **【Def（函子）】**
>
> 设 $\mathcal C$ 与 $\mathcal D$ 是两个范畴，所谓从 $\mathcal C$ 到 $\mathcal D$ 的一个**函子**（functor） $F$，指如下数据：
>
> - 对每个 $X\in\operatorname{Obj}(\mathcal C)$，指定 $F(X)\in\operatorname{Obj}(\mathcal D)$；
>
> - 对每个 $f\in\operatorname{Hom}_{\mathcal C}(X,Y)$，指定 $F(f)\in\operatorname{Hom}_{\mathcal D}(F(X),F(Y))$，
>
> 满足
>
> 1.  复合态射的“照相” $=$ 态射“照相”的复合：$\forall f:X\to Y$，$g:Y\to Z$，有 $F(g\circ f)=F(g)\circ F(f)$；
>
> 2.  保持单位态射：$\forall X\in\operatorname{Obj}(\mathcal C)$，有 $F(\mathrm{id}_X)=\mathrm{id}_{F(X)}$。

![图 17](/posts/basic-topology-note-1/fig_17.png)

**例 16**　 Matrix 到 $\mathsf{Vect}_f$ 有一个函子 $F:\mathcal M\to\mathsf{Vect}_f$。定义为：

- 对象层面的“照相”：$\forall n\in\mathbb Z_{\ge0}$，定义 $F(n)=\mathbb R^n$；

- 态射层面的“照相”：$\forall A\in\operatorname{Hom}_{\mathcal M}(n,m)$（$A$ 为 $m\times n$ 的矩阵），定义 $F(A)=$ 线性映射 $f_A:\mathbb R^n\to\mathbb R^m$，

$$
f_A\begin{pmatrix}x_1\\ \vdots\\ x_n\end{pmatrix}=A\begin{pmatrix}x_1\\ \vdots\\ x_n\end{pmatrix}.
$$

要求 ①② 均满足，便由此定义了一个函子。

**例 17**　 还用到另一个函子 $G:\mathsf{Vect}_f\to$ Matrix：

- 对象层面的“照相”：$\forall$ 线性空间 $V\in\operatorname{Obj}(\mathsf{Vect}_f)$，定义 $G(V)=\dim V$；

- 态射层面的“照相”：$\forall$ 线性映射 $f_A\in\operatorname{Hom}_{\mathsf{Vect}_f}(V,W)$，定义 $G(f)=$ 前述基底下的“表示矩阵”。 为了写出这么一个 $G$，事先为 $\mathsf{Vect}_f$ 中的每个对象选定一个基底。

线性代数利用函子 $F$、$G$ 说明 Matrix 与 $\mathsf{Vect}_f$ 等价。

**最重要的一类函子.** 若 $\mathcal C$ 为一个范畴，**给定一个对象** $X\in\operatorname{Obj}(\mathcal C)$，给出一个函子 $h_X:\mathcal C\to\mathsf{Set}$（集合 & 映射的范畴）。

![图 18](/posts/basic-topology-note-1/fig_18.png)

$h_X$ 定义如下：

- 对象层面的“照相”：$\forall Y\in\operatorname{Obj}(\mathcal C)$，定义 $h_X(Y)=\operatorname{Hom}_{\mathcal C}(X,Y)$（$X$ 给定）；

- 态射层面的“照相”：$\forall\varphi\in\operatorname{Hom}_{\mathcal C}(Y,Z)$，定义 $h_X(\varphi)\in\operatorname{Hom}_{\mathsf{Set}}(h_X(Y),h_X(Z))$，即 $h_X(\varphi):\operatorname{Hom}_{\mathcal C}(X,Y)\to\operatorname{Hom}_{\mathcal C}(X,Z)$ 是集合之间的映射，定义为 $g\longmapsto\varphi\circ g$。

$$
\boxed{\ \mathcal C\text{ 中 } X\xrightarrow{\ g\ }Y\xrightarrow{\ \varphi\ }Z\ }\qquad\text{即}\quad h_X(\varphi)(g)=\varphi\circ g.
$$

$h_X(\varphi)$ 作用于 $g$；$h_X(\varphi)$ 为一个态射：从 $X\to Y$ 的映射到 $X\to Z$ 的映射。

**“照相机”之间的比较——函子间的自然变换.** 设 $\mathcal C$ 和 $\mathcal D$ 为范畴（真实空间、“底片”空间），$F,G:\mathcal C\to\mathcal D$ 为从 $\mathcal C$ 到 $\mathcal D$ 的函子。

比较：“底片” $\mathcal C\xrightarrow{F}\mathcal D$ $\xrightarrow[\text{弱化洗底片过程}]{\text{模糊化}}$ “底片” $\mathcal C\xrightarrow{G}\mathcal D$。

> **【Def（自然变换）】**
>
> 所谓从函子 $F$ 到 $G$ 的一个**自然变换**（natural transformation） $h$，指如下数据：$\forall\,\mathcal C$ 中对象 $X$，指定出 $\mathcal D$ 中的一个态射
> 
> $$h(X):F(X)\to G(X)\qquad\text{（从 $F$ 函子作用于 $X$ 到 $G$ 函子作用于 $X$）},$$
>
> 满足：对 $\mathcal C$ 中任何态射 $\varphi:X\to Y$，有如下图表（交换）：
> 
> $$\begin{array}{ccc} F(X) & \xrightarrow{\ h(X)\ } & G(X)\\ \big\downarrow{\scriptstyle F(\varphi)} & & \big\downarrow{\scriptstyle G(\varphi)}\\ F(Y) & \xrightarrow{\ h(Y)\ } & G(Y) \end{array} \qquad\Longrightarrow\qquad G(\varphi)\circ h(X)=h(Y)\circ F(\varphi)\quad\text{（从 $F(X)$ 到 $G(Y)$）}.$$
>
> 经常记从 $F$ 到 $G$ 的自然变换为 $h:F\Rightarrow G$。
>

![图 19](/posts/basic-topology-note-1/fig_19.png)

很自然地画出这样一个图，很自然要求 $h$ 满足；用来比较两个“照相” $F$、$G$ 的结果。

**范畴论有用吗？**

> **【Yoneda 引理】**
>
> 设 $\mathcal C$ 为一个范畴，$X,Y$ 为 $\mathcal C$ 的两个对象，则 $X,Y$ 给出两个函子 $h_X:\mathcal C\to\mathsf{Set}$，$h_Y:\mathcal C\to\mathsf{Set}$，且
> 
> $$T=\{\text{从 }h_X\text{ 到 }h_Y\text{ 的所有自然变换}\}\ \cong\ \operatorname{Hom}_{\mathcal C}(Y,X).$$
>

对象 $X\overset{\text{给出}}{\rightsquigarrow}$“照相机” $h_X$，对象 $Y\rightsquigarrow$“照相机” $h_Y$；两个函子 $\xrightarrow{\text{比较}}$ 自然变换。$\cong$：这两个集合一样大，它们之间存在双射！

Explanation. 来构造这个“自然”的双射：有**自然映射**（Camera 间的比较方式）

$$
\operatorname{Hom}_{\mathcal C}(Y,X)\longrightarrow T.
$$

具体地说：对每个 $\varphi\in\operatorname{Hom}_{\mathcal C}(Y,X)$，用 $\varphi$ 构造一个从函子 $h_X$ 到 $h_Y$ 的**自然变换 $H$**（从一个函子“弱化”到另一个函子的过程）。

![图 20](/posts/basic-topology-note-1/fig_20.png)

$H$ 定义为：$\forall\,\mathcal C$ 中对象 $Z$，去定义 $\mathsf{Set}$ 的态射 $H(Z)$。画图：

$$
\begin{array}{ccc} h_X(Z) & \longrightarrow & h_Y(Z)\\ \| & & \|\\ \operatorname{Hom}_{\mathcal C}(X,Z) & & \operatorname{Hom}_{\mathcal C}(Y,Z)\\ \psi & \longmapsto & \psi\circ\varphi \end{array} \qquad\qquad Y\xrightarrow{\ \varphi\ }X\xrightarrow{\ \psi\ }Z
$$

即定义 $H(Z)(\psi)=\psi\circ\varphi$，这样便定义完毕。可验证 $H$ 的确是自然变换，我们便把 $H$ 构造完成。 进一步可验证前述 $\operatorname{Hom}_{\mathcal C}(Y,X)\to T$ 是双射，这便证明了 Yoneda 引理。

利用 Yoneda 引理，人们可证明：若 $h_X$、$h_Y$ 为“相同”的函子 $\Rightarrow$ $X$ 与 $Y$ 是 $\mathcal C$ 中“相同”的对象。 （“相同”：指有自然映射，$\exists\,H:h_X\to h_Y$，又有 $\mathcal H:h_Y\to h_X$——Camera 变换。）

![图 21](/posts/basic-topology-note-1/fig_21.png)

Yoneda 说：$h_X$ 与 $h_Y$ 之间的关系全体（自然映射）$=$ $\mathcal C$ 中 $Y$ 到 $X$ 的态射全体，即

$$
T=\{\text{从 }h_X\text{ 到 }h_Y\text{ 的所有自然变换}\}\cong\operatorname{Hom}_{\mathcal C}(Y,X).
$$

**“推论”**：函子 $h_X$ 确定了对象 $X$（Yoneda）。为了描述 or 确定对象 $X$（并不用解剖、分析 $X$），只需去研究清楚 $h_X$ 这个函子（Camera）的信息， 而后者的这些信息（转变研究对象为）：$\forall$ 对象 $Z\longrightarrow h_X(Z)=\operatorname{Hom}_{\mathcal C}(X,Z)$。即只需弄清楚：

**$X$ 到任何（$\mathcal C$ 中）别的对象有哪些态射。**  
$\Downarrow$  
重要的观念转变

$$
\begin{array}{c|c} \text{集合论观点} & \text{范畴论观点}\\ \hline \text{描述对象 }X & \text{研究 }X\text{ 与别的对象 }Z\\ \Downarrow & \text{有哪些态射}\\ \text{去枚举 }X\text{ 由哪些元素组成} & \\ \Downarrow & \\ \text{剖分 }X & \end{array}
$$

## 2020-10-06

## 1. 连续映射

- $f:X\to Y$ 连续 $\iff$ $f$ 下开集的原像集为开集；

- 连续映射的复合是连续，$\mathrm{id}_X$ 连续 $\rightsquigarrow$ 拓扑空间与连续映射构成范畴 $\mathsf{Top}$。

从局部（数据）到整体（以后同调论提供更好的范例）。

> **【命题（粘连引理）】**
>
> 若 $\{A_i\}$ 是 $X$ 的一个有限闭覆盖，则 $f:X\to Y$ 是连续的 $\iff$ $\forall i$，$f$ 限制在 $A_i$ 上的映射 $f|_{A_i}:A_i\to Y$ 连续。

![图 22](/posts/basic-topology-note-1/fig_22.png)

定义：$\{A_\alpha\}$ 构成 $X$ 的**覆盖**（cover） $\iff\bigcup_{\alpha\in I}A_\alpha=X$；进一步有有限覆盖、开覆盖、闭覆盖。

\# 引入**含入映射**（inclusion map） $i_A:A\to X$（$A\subseteq X$，$A$ 上取子空间拓扑），则 $f|_A=f\circ i_A$。 事实上，子空间拓扑为使 $i$ 连续的**最小拓扑**。

*证明.* “$\Rightarrow$”：$f$ 连续，由于含入映射连续（子空间），则 $f\circ i$ 连续。

“$\Leftarrow$”：$f|_{A_i}:A_i\to Y$ 连续，来证 $f$ 连续。即证 $\forall\,Y$ 的闭集 $B$，$f^{-1}(B)$ 为 $X$ 上的闭集即可。

由 $f|_{A_i}$ 连续，故 $f|_{A_i}^{-1}(B)$ 为 $A_i$ 中的闭集。由子空间拓扑，$f|_{A_i}^{-1}(B)=B_i\cap A_i$，$B_i$ 为 $X$ 的闭集。又有 $f^{-1}(B)\cap A_i=f|_{A_i}^{-1}(B)=B_i\cap A_i$，故

$$
\bigcup_{i\in I}\big(f^{-1}(B)\cap A_i\big)=f^{-1}(B)\cap\Big(\bigcup_{i\in I}A_i\Big)=f^{-1}(B)=\bigcup_{i\in I}(B_i\cap A_i)\quad\text{（有限个闭集之并）}\ =\ \text{闭集}.
$$

得证。 $\square$

上述引理常用于构造连续函数。

**例 18**　 构造从凸多边形到 $D^2=\{(x,y)\mid x^2+y^2\le1\}$ 的同胚。

Sol.

![图 23](/posts/basic-topology-note-1/fig_23.png)

对任何 $\triangle ABC$、$\triangle DEF$，之间有同胚：

![图 24](/posts/basic-topology-note-1/fig_24.png)

## 2 同胚

> **【Def（同构）】**
>
> 设 $\mathcal C$ 为一个范畴，称 $\mathcal C$ 中的态射 $f:X\to Y$ 是一个**同构**（isomorphism），若 $\exists$ 态射 $g:Y\to X$ 满足 $g\circ f=\mathrm{id}_X$ 且 $f\circ g=\mathrm{id}_Y$， 并称 $g$ 为 $f$ 的逆，记为 $g=f^{-1}$。称 $\mathcal C$ 中两个对象 $X$ 与 $Y$ 是同构的，记为 $X\cong Y$。

- 用于 $\mathsf{Top}$ 的范畴（拓扑空间与连续映射），isomorphism 称为**同胚**；

- 用于 $\mathsf{Set}$ 的范畴（集合与映射），isomorphism 称为**双射**；

- 用于 $\mathsf{Vect}$ 的范畴，isomorphism 称为**线性同构**。

“以后”研究 $\mathsf{Top}$，从中给出一个**同伦范畴**（homotopy category） $\mathcal H$。

**例 19**　 ① 开区间 $\cong\mathbb R^1\cong(-1,1)$。

## 3. 嵌入

以前：几何物体 $X\longrightarrow$ 视为 $\mathbb R^n$ 的子集，关心 ① $X$ 自身的形状；② 如何把 $X$ 放置在 $\mathbb R^n$ 中 $\rightsquigarrow$ $X$ 如何**嵌入** $\mathbb R^n$。

**例 20**　 $X=S^1=$ 圆周，放入 $\mathbb R^3$ 的方式不同：

![图 25](/posts/basic-topology-note-1/fig_25.png)

$S^1$ 放在 $\mathbb R^3$ 中的方式：**扭结理论**（knot theory）。

> **【Def（嵌入）】**
>
> $f:X\to Y$ 连续单射，$f(X)\subseteq Y$ 上取子空间拓扑。令 $g:X\to g(X)$，$x\mapsto f(x)$。 若 $g$ 为同胚，则称 $f$ 为**嵌入**（embedding）（$f$ 使 $X$ 与 $f(X)$ 同胚），记为 $f:X\hookrightarrow Y$。

解读：$g:X\to f(X)$ 同胚要求

1.  $g:X\to f(X)$（子空间）连续：可由 $f:X\to Y$ 连续得；

2.  $g^{-1}:f(X)\to X$ 连续：

$$
\begin{aligned} &\iff g^{-1}\text{ 下开集的原像集为开集}\\ &\iff \forall\,X\text{ 的开集 }U,\ (g^{-1})^{-1}(U)=g(U)\text{ 为 }f(X)\text{ 上的开集}\\ &\iff f(X\text{ 上开集})=f(X)\cap(Y\text{ 上某开集}). \end{aligned}
$$

## 4. 更多拓扑结构

**① 无交并拓扑.** 不相交的 $X,Y$ 合成大的拓扑空间 $X\cup Y$，记为 $X\sqcup Y$。定义其上拓扑

$$
\mathcal T_{X\sqcup Y}=\{U\cup V\mid U\in\mathcal T_X,\ V\in\mathcal T_Y\},\qquad\text{显然满足三公理。}
$$

有两个自然的嵌入 $i_X:X\to X\sqcup Y$，$i_Y:Y\to X\sqcup Y$。

**命题.** 对任何拓扑空间 $Z$，有（双射）

$$
\operatorname{Hom}_{\mathsf{Top}}(X\sqcup Y,Z)\cong\operatorname{Hom}(X,Z)\times\operatorname{Hom}(Y,Z),
$$

即把 $X\to Z$、$Y\to Z$ 合并。

![图 26](/posts/basic-topology-note-1/fig_26.png)

**② 乘积拓扑.** $\mathsf{Set}$ 范畴上，为何引入笛卡尔积 $X\times Y$（多元映射）？$\mathsf{Set}$ 范畴下，$Z\xrightarrow{f}X\times Y$ 由分量 $Z\xrightarrow{f_X}X$、$Z\xrightarrow{f_Y}Y$ 决定。**投影映射**（projection）

$$
p_X:X\times Y\to X,\ (x,y)\mapsto x;\qquad p_Y:X\times Y\to Y,\ (x,y)\mapsto y;\qquad f_X=p_X\circ f,\quad f_Y=p_Y\circ f.
$$

![图 27](/posts/basic-topology-note-1/fig_27.png)

我们希望在 $\mathsf{Top}$ 范畴上做一样的事：我们需对 $X\times Y$ 赋予拓扑，使 $p_X$、$p_Y$ 连续（因为 $f$、$f_X$、$f_Y$ 连续），使得

$$
p_X^{-1}(U_X)=U_X\times Y,\qquad p_Y^{-1}(U_Y)=X\times U_Y\quad\text{为开集}.
$$

开集能取交 $\Rightarrow U_X\times U_Y$ 为开集 $\Longrightarrow$ 还能任意并。

> **【Def（乘积拓扑）】**
>
> $X\times Y$ 上的**乘积拓扑**（product topology）：
> 
> $$\mathcal T_{X\times Y}=\Big\{\bigcup_{\lambda\in\Lambda}U_{X_\lambda}\times U_{Y_\lambda}\ \Big|\ U_{X_\lambda}\in\mathcal T_X,\ U_{Y_\lambda}\in\mathcal T_Y\Big\}.$$
>

**例 21**　 $\mathbb E^1\times\mathbb E^1\cong\mathbb E^2$。

**③ 商拓扑.** “粘合”操作。

回忆：数学中处处有类似的“商”空间。

![图 28](/posts/basic-topology-note-1/fig_28.png)

首先，人们希望不区分某些元素。

> **【Def（等价关系）】**
>
> 等价关系 $\to$ 点对的集合 $R\subset X\times X$：
>
> 1.  自反：$(x,x)\in R$；
>
> 2.  对称：$(x,y)\in R\Rightarrow(y,x)\in R$；
>
> 3.  传递：$(x,y)\in R$，$(y,z)\in R\Rightarrow(x,z)\in R$。

进一步，人们希望不区分点对。

对于 $X$ 上的等价关系 $R$，记 $x\sim y\iff(x,y)\in R$。$\forall x\in X$，记

$$
[x]:=\{y\in X\mid y\sim x\},
$$

称为 $x$ 所在的**等价类**（equivalence class）。$[x]$ 为 $X$ 的子集，且 $[x]=[y]\iff x\sim y$。

把所有等价类构成集合 $\Rightarrow$ **商集**（quotient set）（$X$ 的子集族），记为 $X/{\sim}$。例如

$$
\{x_1,x_2,x_3,x_4,x_5\}\longrightarrow\big\{\{x_1\},\{x_2,x_3\},\{x_4,x_5\}\big\}.
$$

有自然的映射 $q:X\to X/{\sim}$，$x\mapsto[x]$（**粘合映射**（quotient map））。

商集 $X/{\sim}$ 的自然拓扑（来要求 $q$ 连续）：$q$ 连续 $\iff$ $X/{\sim}$ 的开集 $V$ 的原像 $q^{-1}(V)$ 为开集。 $X$ 的划分有限 $\Rightarrow$ $X/{\sim}$ 的划分（拓扑）不能太大。最大拓扑 $\rightarrow$ 商拓扑：

> **【Def（商拓扑）】**
> 
> $$\mathcal T_{X/\sim}=\{V\subset X/{\sim}\mid q^{-1}(V)\text{ 为 }X\text{ 上的开集}\}.$$
>

> **【Motivation】**
>
> $\mathsf{Top}$ 范畴内有对象 $(X,\mathcal T_X)$、$(X/{\sim},\mathcal T_{X/\sim})$——如何刻画商空间？ Yoneda：考察 $X/{\sim}$ 到其他拓扑空间的映射。

**定理.** $f:X/{\sim}\to Y$ 何时连续？

$$
f:X/{\sim}\to Y\ \text{连续}\iff f\circ q:X\to Y\ \text{连续}.
$$

*证明.* “$\Rightarrow$”：设 $f$ 连续，$q$（由 $\mathcal T_{X/\sim}$ 定义）连续，则 $f\circ q$ 连续。

“$\Leftarrow$”：已知 $f\circ q$ 连续，证 $f$ 连续。$\forall\,Y$ 中开集 $V$，来证 $f^{-1}(V)\in\mathcal T_{X/\sim}$。而

$$
f^{-1}(V)\in\mathcal T_{X/\sim}\iff q^{-1}\big(f^{-1}(V)\big)=(f\circ q)^{-1}(V)\in\mathcal T_X,
$$

后者由 $f\circ q$ 连续成立。 $\square$

## 2020-10-13

## 商拓扑

$X$ 拓扑空间，做一些粘合。描述粘合：定义等价关系 $\sim$，商集 $X/{\sim}=\{[x]\mid x\in X\}$，$[x]=[y]\iff x\sim y$。

映射 $X\xrightarrow{\ q\ }X/{\sim}$，$x\mapsto[x]$：粘合映射，特殊的商映射。商拓扑为使粘合映射连续的**最大拓扑**：

$$
\mathcal T_{X/\sim}=\{V\subset X/{\sim}\mid q^{-1}(V)\text{ 为 }X\text{ 的开集}\},\qquad (X/{\sim},\mathcal T_{X/\sim})\text{ 为{商空间}（quotient space）}.
$$

研究空间 $\longrightarrow$ “粘合”后的空间是否继承某些原空间的性质。

$f:X\to Y$ 为满射，$\tau_Y$ 为 $f$ 决定的强拓扑：$f$ 为商映射 $\iff$（$U\subseteq Y$ 开集 $\iff f^{-1}(U)\subseteq X$ 开集）。

> **【Thm】**
>
> $f:X/{\sim}\to Y$ 连续 $\iff$ $f\circ q:X\to Y$ 连续。

构造从 $X/{\sim}\to Y$ 的连续映射，只需构造 $X\to Y$ 的连续映射，**把 $X$ 上“等价”的点映到同一值**。

![图 29](/posts/basic-topology-note-1/fig_29.png)

集合层面：$f:X\to Y$ 可下放到 $X/{\sim}$ 上 $\iff\forall x\sim y$ 有 $f(x)=f(y)$。由此（集合同构）

$$
\operatorname{Hom}_{\mathsf{Top}}(X/{\sim},Y)\cong\{\tilde f\in\operatorname{Hom}_{\mathsf{Top}}(X,Y)\mid\forall x\sim y\ \text{有}\ \tilde f(x)=\tilde f(y)\},
$$

$$
\{f\in C(X/{\sim},Y)\}\cong\{\tilde f\in C(X,Y)\mid\forall x\sim y\ \text{有}\ \tilde f(x)=\tilde f(y)\}.
$$

满足后一条件时，称 $\tilde f$ 与 $\sim$ **相容**。

**例 22** （“包饺子”）　 $D^2=\{(x,y)\mid x^2+y^2\le1\}$，$\partial D^2=\{(x,y)\mid x^2+y^2=1\}$。

粘合 $\iff$ 定义等价关系：把 $A$ 捏成一点（$A\subset X$），即把 $A$ 变为一个等价类：

$$
x\overset{A}{\sim}y\iff x=y\ \text{或}\ x,y\in A, \qquad\text{则}\quad X/A=X/{\overset{A}{\sim}}.
$$

证明 $S^2\cong D^2/\partial D^2$。仅需要构造与 $\partial D^2$ 相容的映射 $\tilde f:D^2\to S^2$。

![图 30](/posts/basic-topology-note-1/fig_30.png)

$$
\tilde f(r\cos\theta,r\sin\theta)=\Big(\sqrt{1-(2r-1)^2}\cos\theta,\ \sqrt{1-(2r-1)^2}\sin\theta,\ 2r-1\Big).
$$

易得 $\tilde f$ 连续，且与 $\partial D^2$ 相容。由集合层面，$f:D^2/\partial D^2\to S^2$ 既单又满（$f$ 是双射）。

最后要证 $f$ 是同胚，可用定理：**$f:X\to Y$ 连续双射，如果 $X$ compact，$Y$ 是 Hausdorff，则 $f$ 为同胚。**

## 2 Hausdorff 空间

**例 23**　 若 $X$ 为无限集，赋予余有限拓扑 $\mathcal T_f$，到 Euclid $\mathbb R^1$ 有哪些连续映射？A：只有常值映射。

![图 31](/posts/basic-topology-note-1/fig_31.png)

*证明.* 否则，若有两个像点 $a,b$，易画出两开球把 $a,b$ 分开：$a\in U\mathrel{\underset{\text{open}}{\subset}}\mathbb R$，$b\in V\mathrel{\underset{\text{open}}{\subset}}\mathbb R$，$U\cap V=\varnothing$。

$$
\Rightarrow f^{-1}(U)\cap f^{-1}(V)=\varnothing,\qquad f^{-1}(U)\subset X-f^{-1}(V).
$$

$f^{-1}(U)$ 余有限，故无限；于是 $X-f^{-1}(V)$ 无限。而 $\mathcal T_f$ 要求 $X-f^{-1}(\text{开集})$ 有限，矛盾。 $\square$

这样的拓扑“不有趣”。我们不关心这样的拓扑：**每个开集都太大，数量太少**。

因此，以后对拓扑加以限制，**先研究类似 $\mathbb R^n$ 的空间**。证明中用到 $\mathbb R^n$ 中任何两点 $a,b$ 可用**开集**分开 $\hookrightarrow$ 分离 $a,b$ 两个点：

- 几何观点：$\exists$ 两个不相交开集，各包含 $a,b$ 之一；

- 代数观点：$\exists$ 连续映射 $f:X\to\mathbb R$ 使 $f(a)\neq f(b)$。

> **【Def（Hausdorff）】**
>
> 若 $\forall a\neq b\in X$，$\exists$ 两个不相交开集，各包含 $a,b$ 之一，则 $X$ 为 **Hausdorff 空间**（Hausdorff space）。

> **【命题】**
>
> $X$ 为 Hausdorff 空间 $\iff$ 对角线 $\Delta=\{(x,x)\mid x\in X\}$ 是乘积空间 $X\times X$ 的闭子集。

*证明.* “$\Leftarrow$”：$\forall(x,y)\in X\times X-\Delta$，$x\neq y$。

$$
\begin{aligned} \Delta\text{ 为 }X\times X\text{ 的闭子集}&\iff X\times X-\Delta\text{ 为 }X\times X\text{ 的开集}\\ &\iff\forall x\neq y\in X,\ \exists\,\text{开集 }U=\bigcup_\lambda U_\lambda\times V_\lambda\subset X\times X-\Delta,\ (x,y)\in U. \end{aligned}
$$

则 $(x,y)\in$ 某一个 $U_\lambda\times V_\lambda\subset X\times X-\Delta$，$x\in U_\lambda$，$y\in V_\lambda$，且 $U_\lambda\cap V_\lambda=\varnothing$ （因为若 $x\in U_\lambda\cap V_\lambda$，则 $(x,x)\in U_\lambda\times V_\lambda$ 且 $(x,x)\in\Delta$）。

![图 32](/posts/basic-topology-note-1/fig_32.png)

$\square$

**例 24**　 若 $Y$ 为 Hausdorff 空间，$f,g\in C(X,Y)$。关心 $f,g$ 相同轨道的集合：$\{x\mid f(x)=g(x)\}$ 为 $X$ 的**闭集**。

*证明.* 考虑 $X\xrightarrow{f\times g}Y\times Y$，$x\mapsto(f(x),g(x))$。考察分量映射：$f,g$ 分量连续 $\iff f\times g$ 连续。 由于 $Y$ Hausdorff，则 $\Delta$ 为闭集，则 $\{x\mid f(x)=g(x)\}=(f\times g)^{-1}(\Delta)$ 为闭集。 $\square$

Q：哪些空间 Hausdorff？A：度量空间都是 Hausdorff（$T_2$ & $T_4$）。$T_4$：可分离任两个闭子集。

证：$\forall X$ 两个不相交闭子集 $A,B$，存在不相交的开集 $U,V$ 分离 $A,B$。

Review：对度量空间 $(X,d)$，$\forall a\in X$，$d(a,\cdot)$ 为连续函数；$\forall$ 闭集 $A$，$d_A(x)=\inf\{d(a,x)\mid a\in A\}$ 连续。 把 $\mathbb R$ 中开/闭集对 $d(a,\cdot)$、$d_A$ 取原像，用来构造。

*证明.* 显然，单点集为闭集：$\big(d(a,\cdot)\big)^{-1}(\{0\})=\{a\}$ 为闭集。来构造分离 $A,B$ 的开集：

$$
U=\{x\mid d_A(x)< d_B(x)\}=(d_A-d_B)^{-1}\big((-\infty,0)\big)=\text{开集}\quad(d_A-d_B\text{ 连续，}(-\infty,0)\text{ 开}),
$$

$$
V=\{x\mid d_A(x)>d_B(x)\}\ \text{开集}.
$$

易得 $U,V$ 分离 $A,B$。 $\square$

（定义上述性质）

> **【Def（$T_4$）】**
>
> $\forall$ 闭集 $A,B$ s.t. $A\cap B=\varnothing$，存在开集 $U,V$ 使得 $A\subseteq U$，$B\subseteq V$，且 $U\cap V=\varnothing$。

![图 33](/posts/basic-topology-note-1/fig_33.png)

> **【Def（$T_2$，Hausdorff）】**
>
> $\forall x\neq y\in X$，存在开集 $U,V$ s.t. $x\in U$，$y\in V$，且 $U\cap V=\varnothing$。

> **【Urysohn 引理】**
>
> $X$ 为 $T_4$ 空间（偏几何）$\iff$ $\forall$ 不相交闭集 $A,B$，可（代数上）分离 $A,B$ 两个闭集：$\exists$ 连续映射 $f:X\to[0,1]$ s.t. $f|_A=0$，$f|_B=1$。

![图 34](/posts/basic-topology-note-1/fig_34.png)

## 3 紧致性

$\mathbb R^n$ 中推广：某种有限性。

> **【Def（紧致）】**
>
> 若拓扑空间 $X$ 的任意**开覆盖**，$\exists$ **有限子覆盖** $\iff$ $X$ **紧致**（compact）：
> 
> $$\forall\,X\subseteq\bigcup_{U\in\mathcal U}U,\quad\exists\,\mathcal V\subseteq\mathcal U=\{U_\alpha\mid\alpha\in\text{指标集 }I\}\ \text{s.t.}\ \bigcup_{i=1}^nU_{\alpha_i}\supseteq X.$$
>

也可用**闭集**语言叙述：$X$ 紧致 $\iff$ $\forall\,X$ 的一族闭集 $\{B_\alpha\mid\alpha\in I\}$，若 $\bigcap_{\alpha\in I}B_\alpha=\varnothing$，则 $\exists$ 有限多个 $B_{\alpha_i}$，$\bigcap_{i=1}^nB_{\alpha_i}=\varnothing$。

（1930s 确定紧致的定义。）

$$
\begin{array}{l|l} \text{集合范畴 }\mathsf{Set}\text{ 中} & \mathsf{Top}\\ \hline X\text{ 是有限集} & X\text{ 紧致}\\ \iff X\text{ 的任何覆盖都有有限子覆盖} & \iff X\text{ 的任何开覆盖都有有限子覆盖} \end{array}
$$

“紧致”是某种“有限性”。更一般的范畴：$X\in\operatorname{Obj}$ 紧致（存在相应定义）。

**Discussion.**

① $\mathbb E^n$ 不紧。构造：$\mathcal U=\{B_n(0)\mid n\in\mathbb Z_{\ge0}\}$，任何有限子覆盖 $\bigcup_{i=1}^nB_{\alpha_i}(0)=B_{\max\{\alpha_i\}}(0)\subset\mathbb R^n$。

② （$X$ 无限集，$\mathcal T_c$ 余可数拓扑）的紧致性：取可数个不同元素 $x_1,x_2,\dots,x_i,\dots$，$i\in\mathbb N$。 定义 $\{x_k,x_{k+1},\dots\}$ 为闭集 $B_k$（余集余可数 $\Rightarrow$ 余集开）。则 $\bigcap_{i=1}^nB_{\alpha_i}=B_{\max\{\alpha_i\}}\neq\varnothing$：任何有限交不空。

Q：子空间更常见。子空间的紧致性？

> **【Def（紧致子集）】**
>
> $A$ 为 $X$ 的**紧致子集**（compact subset） $\iff$ $(A,\mathcal T_A\ \text{子空间拓扑})$ 紧致 $\iff$ $\forall\,A$ 在 $X$ 上的（$X$ 的开集）开覆盖，$\exists\,A$ 的有限子覆盖。

第二个 $\iff$：“$\Rightarrow$” trivial，“$\Leftarrow$” 可证——因为 $A$ 上开集即 $A$ 与 $X$ 的开集的交。 Def（$A$ 在 $X$ 中的开覆盖）：用 $X$ 的开集去覆盖 $A$。

> **【命题】**
>
> $X$ 紧致，则 $X$ 的任意闭子集紧致。

![图 35](/posts/basic-topology-note-1/fig_35.png)

*证明.* $\forall\,X$ 中开集构成的 $A$ 的开覆盖 $\mathcal U$，则 $\mathcal U\cup\{A^c\}$（$A^c$ 开）为 $X$ 的开覆盖。 $X$ 紧致 $\Rightarrow\mathcal U\cup\{A^c\}$ 有 $X$ 的有限子覆盖 $\mathcal V\subseteq\mathcal U\cup\{A^c\}$。 则 $\mathcal V-\{A^c\}$ 是 $X-A^c=A$ 的有限子覆盖，$\mathcal V-\{A^c\}\subseteq\mathcal U$。 故 $A$ 为 $X$ 的紧致子集 $\iff A$ 子空间紧致。 $\square$

> **【命题】**
>
> Hausdorff 空间的紧致子集均为闭集。

*证明.* 若 $A$ 为 Hausdorff 空间 $X$ 的紧致子集，证 $A^c$ 中每个点均为 $A^c$ 的内点，即 $\forall y\in A^c$，$\exists$ 开集 $V$ s.t. $y\in V\subseteq A^c$（要求分离 $A$ 与 $y$）。

![图 36](/posts/basic-topology-note-1/fig_36.png)

由 Hausdorff（可分离两个点）：$\forall a\in A$，$\exists\,U_y^a$、$V_y^a$ 分离 $a,y$。则 $\bigcup_{a\in A}U_y^a\supseteq A$，有 $A$ 的开覆盖。 则由于 $A$ 紧，$\exists\{U_y^{a_i}\}_{i=1}^n$ 为 $A$ 的有限子覆盖。则

$$
\bigcap_{i=1}^nV_y^{a_i}\ \overset{\text{def}}{=\!=}\ V_y\quad\text{（开集{有限}交才是开集）}.
$$

$V_y\cap U_y^{a_i}=\varnothing$，则 $V_y\cap\big(\bigcup_{i=1}^nU_y^{a_i}\big)=\varnothing$，即 $\exists\,V_y$ s.t. $y\in V_y$，$V_y\cap A=\varnothing$：把 $y$ 与 $A$ 分离。 $\square$

> **【Thm】**
>
> 紧致空间在连续映射下的**像集**紧致：$f:X\to Y$ 连续，$X$ 紧 $\Rightarrow f(X)$ 紧（$Y$ 的子空间）。

*证明.* 只需证 $f(X)$ 在 $Y$ 中任何开覆盖 $\mathcal V=\{V_\alpha\}$ 有有限子覆盖。 由于 $f$ 连续，$f^{-1}(V_\alpha)\mathrel{\underset{\text{open}}{\subset}}X$，$\{f^{-1}(V_\alpha)\}$ 为 $X$ 的开覆盖；$\exists\{f^{-1}(V_{\alpha_i})\}_{i=1}^n$ 为 $X$ 的有限开覆盖。则

$$
f(X)\subseteq\bigcup_{i=1}^nf\big(f^{-1}(V_{\alpha_i})\big)\subseteq\bigcup_{i=1}^nV_{\alpha_i},
$$

$f(X)$ 有有限开覆盖。 $\square$

> **【$\bigstar$ Thm】**
>
> 设 $X$ compact，$Y$ Hausdorff，$f:X\to Y$ 连续。则 $f$ 双射 $\Rightarrow f$ 为同胚。

*证明.*

$$
B\ \text{闭}\ \overset{\ X\text{ 紧}\ }{\Longrightarrow}\ B\ \text{紧}\ \xRightarrow[\text{紧空间像集紧}]{\ f\text{ 连续}\ }\ f(B)\ \text{紧}\ \xRightarrow[T_2\text{ 空间紧集闭}]{\ Y\text{ Hausdorff}\ }\ f(B)\ \text{闭},
$$

即 $f^{-1}$ 连续。 $\square$

**例 25**　 ① $X$ 紧 $\Rightarrow$ 则 $X/{\sim}$ 紧（紧空间商空间紧）：因为 $q:X\to X/{\sim}$ 连续，$X$ 紧，$q(X)$ 紧。故 $D^2/\partial D^2$ 紧。

② Hausdorff 空间子集也是 Hausdorff：因为 $\exists\,U,V$ 分离 $a_1,a_2\in A$ $\Rightarrow U\cap A$、$V\cap A$ 为 $A$ 的开集（子空间），分离 $a_1,a_2$ $\Rightarrow$ 子空间 Hausdorff。 故 $S^2$ Hausdorff；用 $\bigstar$ Thm 得 $D^2/\partial D^2\cong S^2$。

## 2020-10-20

## 1 紧致

$X$ 紧致 $\iff$ $X$ 的任何开覆盖有有限子覆盖。提供从局部构造拼成整体构造的桥梁。

在 $X$ 上构造对象 $f$：局部 $U_\alpha$ 上已构造 $f_\alpha$，如何用一族 $\{f_\alpha\}$ 拼接？ 若 $X$ 紧 $\Rightarrow\{U_\alpha\}$ 有有限子覆盖，$X=\bigcup_{i=1}^nU_{\alpha_i}$，只要拼有限个 $\{f_{\alpha_i}\}_{1\le i\le n}$ （紧致空间的优点；非紧空间更加复杂）。**“覆盖”的观点，影响深远。**

> **【Thm】**
>
> 若 $X,Y$ 紧，则 $X\times Y$ 也紧。

![图 37](/posts/basic-topology-note-1/fig_37.png)

*证明.* 将这些 $U_{\alpha_i}\times V_{\alpha_i}$ 取出，构成更大的开覆盖 $\{U_{\alpha_i}\times V_{\alpha_i}\}_{\alpha\in\Lambda,\,i\in I}=\mathcal U'$。 证 $\mathcal U'$ 有有限子覆盖，则 $\mathcal U$ 必有有限子覆盖。

![图 38](/posts/basic-topology-note-1/fig_38.png)

$\forall x\in X$，$\forall y\in Y$，$\exists\,\mathcal U'$ 中成员，不妨记为 $U_y\times V_y\ni(x,y)$。则 $\{V_y\}_{y\in Y}$ 构成 $Y$ 的开覆盖。 由 $Y$ 紧，得 $\exists$ 有限子覆盖 $\{V_{y_i}\}_{i=1}^n$。令 $U_x=\bigcap_{i=1}^nU_{y_i}$，则

$$
U_x\times Y\subseteq\bigcup_{i=1}^nU_{y_i}\times V_{y_i}.
$$

$U_x$ 为 $X$ 开集，$\{U_x\}_{x\in X}$ 构成 $X$ 的开覆盖，有有限子覆盖 $\{U_{x_k}\}_{k=1}^m$。则

$$
\bigcup_{k=1}^mU_{x_k}\times Y\supseteq X\times Y,\qquad\text{即}\quad X\times Y\subseteq\bigcup_{k=1}^m\bigcup_{i=1}^{n_k}U_{y_i^{(k)}}\times V_{y_i^{(k)}},
$$

有有限子覆盖。 $\square$

由此可完全刻画 $\mathbb E^n$ 的紧致子集：

> **【Thm（Heine–Borel）】**
>
> $K\subset\mathbb R^n$ 紧致 $\iff$ $K$ 为 $\mathbb R^n$ 的有界闭子集。

*证明.* “$\Rightarrow$”：$K$ 紧 $\xrightarrow{\text{Hausdorff 紧集为闭集}}$ $K$ 闭。考虑 $K$ 在 $\mathbb R^n$ 中的开覆盖，考虑这样的开覆盖 $\{B_n(0)\mid n\in\mathbb N^*\}$。 $K$ 紧 $\to$ 存在 $\{B_{n_i}(0)\}_{i=1}^t$ 有限子覆盖，则 $K\subseteq B_{\max\{n_i\}}(0)$，有界。

“$\Leftarrow$”：设 $K$ 为 $\mathbb R^n$ 的有界闭集，来证 $K$ 紧。$\exists\,I=[a_1,b_1]\times\dots\times[a_n,b_n]\supset K$。 Review：微积分中 $[a,b]$ 紧；乘积空间紧 $\Rightarrow I$ 紧；紧空间的闭子集紧致。Q.E.D. $\square$

**例 26**　 $S^n=\{(x_1,\dots,x_{n+1})\mid\sum x_i^2=1\}$：$S^n$ 有界；$S^n=f^{-1}(\{1\})$，$f(\vec x)=d(\vec x,\vec 0)$ $\Rightarrow S^n$ 为闭集。则 $S^n$ 紧致。

**例 27**　 正交群 $O(n)=\{A\in M_{n\times n}(\mathbb R)\mid AA^{\mathsf T}=I\}$。$O(n)$ 可嵌入 $\mathbb R^{n\times n}$ 中：$O(n)\subset M_{n\times n}(\mathbb R)\cong\mathbb E^{(n^2)}$，从欧氏空间获得拓扑。

1.  $A=(a_{ij})_{1\le i,j\le n}$，$A$ 正交，行向量模长为 1，即 $\sum_{j=1}^na_{ij}^2=1$（$a_{ij}$ 对应 $\mathbb E^{n\times n}$ 中的投影）。

    则 $\sum_i\sum_ja_{ij}^2=n$：$\mathbb E^{n\times n}$ 中的一个球面，故 $O(n)$ 有界。

2.  $f:M_{n\times n}\to M_{n\times n}$，$f(A)=AA^{\mathsf T}$，$f$ 连续。$O(n)=f^{-1}(\{I_n\})$（$\{I_n\}$ 为单点集），故 $O(n)$ 紧。

进一步可证酉群 $U(n)$ 也紧致。

> **【推论（最值 Thm）】**
>
> 紧致空间（非空）上的连续函数，一定有最值。

*证明.* 设 $K$ 紧，$f\in C(K,\mathbb E)$ $\xRightarrow[\text{像集紧}]{\text{紧空间}}$ $f(K)$ 为 $\mathbb E$ 的紧集 $\overset{\text{Heine--Borel}}{\Longrightarrow}$ $f(K)$ 为 $\mathbb E$ 有界闭集 $\Rightarrow M=\sup f(K)$ 存在。

来证 $M\in f(K)$，反证法：若 $M\notin f(K)$，由于 $f(K)$ 闭，则 $\exists\,B_\delta(M)\subset f(K)^c$，与 $M=\sup f(K)$ 矛盾。 $\square$

在各种优化中，证明最值存在，一般使用最值 Thm。

## 2. 连通

回忆：**最直接的拓扑不变量：连通块数**。试图定义连通：

- ① 未被分开为多块：**连通**（connected）；

- ② 任两点间有“通路”：**道路连通**（path-connected）。

> **【定义 ①（连通）】**
>
> $X$ 不能被分解为两个非空不相交**开集**的并集。

$$
\begin{aligned} X\ \text{不连通}&\iff X\text{ 剖分为 }U,V\text{ 的不交并，且 }U,V\text{ 非空，且禁止 }U,V\text{ 含对方的极限点}\\ &\iff X\text{ 剖分为 }U,V\text{ 的不交并，}U,V\text{ 含自己的极限点}\\ &\iff X=U\cup V,\ U\cap V=\varnothing,\ \text{且 }U,V\text{ 闭}\\ &\iff X=U\cup V,\ U\cap V=\varnothing,\ \text{且 }U,V\text{ 开}\qquad\text{（闭补开）}. \end{aligned}
$$

> **【Thm（彼此等价断言）】**
> 
> $$\begin{aligned} X\ \text{连通}&\iff X\text{ 不能分解为两个非空不相交开子集之并}\\ &\iff X\text{ 不能分解为两个非空不相交闭子集之并}\\ &\iff X\text{ 不含既开又闭的非空真子集}\\ &\iff X\text{ 的既开又闭子集仅有 }X\text{ 和 }\varnothing. \end{aligned}$$
>

同胚物体连通性一致，因为**开闭集相对应**（还有紧致性、Hausdorff 性）：连续映射不撕开、不粘合。 可利用连通性说明不同胚。

> **【Thm】**
>
> 连通空间在连续映射下的像集连通。

*证明.* 反证法。设 $f(X)$ 在子空间拓扑下不连通，则 $\exists\,f(X)=W_1\cup W_2$，$W_1\cap W_2=\varnothing$，$W_{1,2}\neq\varnothing$ 且开。 则 $f^{-1}(W_1)\cup f^{-1}(W_2)=X$ 为一个剖分，矛盾。 $\square$

**推论.** 连通空间的商空间连通：$q:X\to X/{\sim}$ 连续且满，故 $X/{\sim}$ 连通。

**推论 2.** 同胚空间连通性相同。

**讨论 $\mathbb E^1$ 的连通子集.**

> **【Thm】**
>
> （$\mathbb E^1$ 的）连通子集一定是区间 $(a,b)$、$(a,b]$、$[a,b)$、$[a,b]$，$a,b\in\mathbb R\cup\{-\infty,+\infty\}$。

*证明.* 设 $A$ 连通，$a=\inf A$（或 $-\infty$），$b=\sup A$（或 $+\infty$）。

① 证 $\forall c\in(a,b)$，必有 $c\in A$（则 $A$ 必为区间）。若有 $c\notin A$，则 $A\cap(-\infty,c)$ 与 $A\cap(c,+\infty)$ 为 $A$ 的剖分。 由 $c>\inf A$，$\exists\,x\in(\inf A,c)$，故剖分非空且开，则 $A$ 不连通，矛盾。从而 $(a,b)\subset A$。 由 $\inf$、$\sup$ 定义，$A\subset[a,b]$，则必为区间（仅需讨论端点）。

② 来证 $(a,b)$、$(a,b]$、$[a,b)$、$[a,b]$ 均连通。

(2.1) $(a,b)\cong\mathbb E$，来证 $\mathbb E$ 连通。若 $\mathbb E$ 不连通，则 $\exists\,\mathbb R$ 的既开又闭的非空真子集 $X$，$\exists\,x_0\notin X$，$x_0\in\mathbb R$。不妨设 $0\notin X$，$X\cap\mathbb R_+\neq\varnothing$。

![图 39](/posts/basic-topology-note-1/fig_39.png)

令 $a=\inf\{x\in X,\ x>0\}$。由于 $X$ 闭，$a\in X\cap\mathbb R_+$（若 $a\in X^c$，则 $\exists\,B_r(a)\subset X^c$，则 $(a,a+r)$ 中也为下确界）。从而 $a\neq0$，从而 $a>0$。 又由于 $X$ 为开集，$a$ 为 $X$ 内点，$\exists\,B_\delta(a)\subset X\cap\mathbb R_+$，则 $\exists$ 比 $a$ 小的 $X\cap\mathbb R_+$ 中元素，矛盾。 故 $\mathbb E$ 连通，$(a,b)\cong\mathbb E$ 连通。

(2.2) $(a,b]=\operatorname{Im}f$，$f:(a,+\infty)\to\mathbb R$（$(a,+\infty)$ 已证连通）。

(2.3) $[a,b)\cong(a,b]$。

(2.4) $[a,b]=\operatorname{Im}f$，$f:\mathbb R\to\mathbb R$。

![图 40](/posts/basic-topology-note-1/fig_40.png)

$\square$

> **【命题（判断连通）】**
>
> 若 $X$ 有一连通覆盖 $\{U_\alpha\}$，即 $\bigcup U_\alpha=X$ 且 $U_\alpha$ 连通；若存在连通子集 $A$ s.t. $\forall U_\alpha$，$A\cap U_\alpha\neq\varnothing$（“树干”），则 $X$ 连通。

![图 41](/posts/basic-topology-note-1/fig_41.png)

*证明.* 反证法。若 $X$ 不连通，则 $X=U\cup V$ 且 $U\cap V=\varnothing$，$U,V$ 为非空开集。 $A=(A\cap U)\cup(A\cap V)$，两者都是 $A$ 的开集。由 $A$ 连通 $\Rightarrow A\cap U=\varnothing$ 或 $A\cap V=\varnothing$ $\Rightarrow$ 或者 $A\subset V$，或者 $A\subset U$。 类似，每个 $U_\alpha\subset U$ 或 $U_\alpha\subset V$。又由 $U_\alpha\cap A\neq\varnothing$，不妨令 $U_\alpha\subset U$、$A\subset U$，则 $U=X$，$V=\varnothing$，矛盾！ $\square$

总结为好用的引理：

> **【引理】**
>
> 设给出 $X$ 的一个划分 $X=U\cup V$，$U\cap V=\varnothing$ 且 $U,V$ 为开集，则 $X$ 的连通子集一定包含在 $U$、$V$ 之一中。

**Def.** 称 $X$ 的子集 $Y$ 是稠密的，若 $\overline Y=X$。如证明过 $\overline{\mathbb Q}=\mathbb R$，则 $\mathbb Q$ 为 $\mathbb R$ 的稠密子集。

> **【命题】**
>
> 若 $X$ 包含连通的稠密子集，即存在连通子集 $A$ s.t. $\overline A=X$，则 $X$ 连通。

*证明.* $\overline A=X$，$A$ 连通。设 $X$ 不连通，则 $\exists\,X=U\cup V$，$U\cap V=\varnothing$ & $U,V$ 开、非空。 由引理，或者 $A\subset U$，或者 $A\subset V$；不妨令 $A\subset U$。$V$ 开，则 $U$ 闭，则 $A\subset U\Rightarrow\overline A\subset\overline U=U$，则 $X\subseteq U$，矛盾。 $\square$

**推论.** $X,Y$ 连通 $\Longrightarrow X\times Y$ 连通。

![图 42](/posts/basic-topology-note-1/fig_42.png)

连通覆盖 $\mathcal U=\{X\times\{y\}\}_{y\in Y}$，有 $\{x\}\times Y$ 为“树干”。由于 $\{x\}\times Y\cong Y$ 连通，$X\times\{y\}\cong X$ 连通，得证。

**例 28** （连通但不道路连通）

$$
A=\{(x,\sin\tfrac1x)\mid 0< x\le1\},\qquad B=\{(0,y)\mid-1\le y\le1\},
$$

$A$ 为**拓扑学家的正弦曲线**（topologist’s sine curve）。 $X=A\cup B=\overline A$。$A$ 连通，$A$ 为 $X$ 的稠密子集 $\Rightarrow X$ 连通。

## 2020-10-27

## 1. 连通性

$$
X\ \text{连通}\iff X\text{ 不能被分解为不相交非空开集的并}\iff X\text{ 中既开又闭子集只有 }\varnothing\text{ 与 }X.
$$

（连通性的用处）要证 $\forall x\in X$ 有 $P(x)$ 成立（参数 $x$；$P:x\in X\longmapsto$ 断言 $P(x)$）。可行方法：

$$
A=\{x\in X\mid P(x)\text{ 成立}\}\qquad\text{（参数成立的空间）},
$$

来证 $A$ 既是 $X$ 的开集①，又是 $X$ 的闭集②。

![图 43](/posts/basic-topology-note-1/fig_43.png)

1.  $\iff$ 如果 $x$ 处 $P(x)$ 成立，则 $\exists$ 开邻域 $U\ni x$ s.t. $\forall y\in U$ 有 $P(y)$ 成立；

2.  $\iff$ 如果 $x$ 处 $P(x)$ 不成立，则 $\exists$ 开邻域 $V\ni x$ s.t. $\forall z\in V$ 有 $P(z)$ 不成立。

这样，若 $X$ 连通且 $P$ 在一点 $x_0\in X$ 处成立 $\Rightarrow$ $A$ 是连通空间既开又闭的非空子集。

> **【命题（介值 Thm）】**
>
> 连通空间上的连续函数可取到一切中间值。

*证明.* 若 $X$ 连通，$f\in C(X,\mathbb R)$ $\Rightarrow$ 像 $f(X)\subset\mathbb R$ 连通 $\Rightarrow f(X)$ 为四种区间之一 $\Rightarrow f(X)$ 取遍自身一切介值。Q.E.D. $\square$

**例 29**　 ① $\mathbb R^n$ 连通，因为 $\mathbb R^n=\mathbb R\times\mathbb R\times\dots\times\mathbb R$，且定理：$X,Y$ 连通 $\Rightarrow X\times Y$ 连通。

② $S^n$ 连通。

![图 44](/posts/basic-topology-note-1/fig_44.png)

$\mathcal U=\{S^n-\{N\}\cong\mathbb R^n\ \text{（连通）},\ \text{线段 }L\text{ 过 }N\}$，$A=L\setminus\{N\}\cong[0,1)$ 连通。$A$ 与 $\mathcal U$ 的成员均相交。 连通覆盖定理 $\Rightarrow S^n$ 连通。

出于构造拓扑不变量的目的，构造

$$
\pi_0'(X)=\{X\text{ 的连通分支}\},\qquad \pi_0(X)=\{X\text{ 的道路连通分支}\},
$$

即**连通分支**（connected component）与**道路连通分支**（path component）的集合。

**方法一**：连通分支：**极大**的连通子集（需证扩大到“一定程度”为止）。需用 Zorn 引理证明极大连通子集的存在性。

**方法二**：用等价关系。定义 $\sim$ 为：$x\sim y\iff\exists$ 连通集 $A$ s.t. $x,y\in A$。（则 $X/{\sim}$ 变为不同连通集的集合。）

先证是等价关系：① $x\sim x$ ；② $x\sim y\iff y\sim x$ ；③（传递性？）$x\sim y$，$y\sim z\Rightarrow x\sim z$ ：

$$
x\sim y\iff\exists\ \text{连通 }A\supset\{x,y\},\qquad y\sim z\iff\exists\ \text{连通 }B\supset\{y,z\}.
$$

![图 45](/posts/basic-topology-note-1/fig_45.png)

$\mathcal U=\{A,B\}$ 成员与 $\{y\}$ 相交 $\Downarrow$ $A\cup B$ 连通 $\Rightarrow x\sim z$。

> **【Def（连通分支）】**
>
> 称此关系下的等价类为 $X$ 的**连通分支**，形如 $[x]=\{y\mid y\sim x\}$；$\pi_0'(X)=X/{\sim}$，$X$ 的连通分支的集合。

> **【命题】**
>
> 每个连通分支 $A$ 是一个**极大连通子集**，即 $A$ 连通，且不存在连通集 $B\supsetneq A$。

*证明.* ① 证 $A$（形如 $[x]$）连通：$\forall y\in[x]$（$y\sim x$），由定义 $\exists$ 连通集 $A_y\supset\{x,y\}$，显然 $A_y\subset[x]$ $\Rightarrow\{A_y\}_{y\in[x]}$ 是连通覆盖，且其成员与连通集 $\{x\}$ 相交 $\Rightarrow A=\bigcup_yA_y$ 连通。

② 证 $A$ 极大，反证法：设 $A\subsetneq$ 连通 $B$，$\forall y\in B\setminus A\Rightarrow x,y\in$ 连通 $B\Rightarrow x\sim y$，则 $y\in[x]=A$，矛盾。 $\square$

**例 30**　 $\mathbb Q$ 从（$\mathbb R$，欧氏拓扑）获取子空间拓扑。问：$\mathbb Q$ 的连通分支？必为单点集。

> $\mathbb Q$ 的连通分支 $A$ $\Rightarrow$ $A$ 为 $\mathbb R$ 的连通子集 $\Rightarrow$ $A$ 为四种区间之一；
>
> $A\subseteq\mathbb Q\Rightarrow A=$ 单点集。注意到单点集 $A$ 不是 $\mathbb Q$ 的开集。

**说明**：连通分支一般不是开集。

> **【命题】**
>
> 连通分支是闭集。

*证明.* $A$ 为连通分支，考虑 $A$ 的闭包。这样 $\overline A$ 有一个稠密子集 $A$ 连通 $\Rightarrow\overline A$ 连通。又由前命题说 $A$ 是极大连通子集 $\Rightarrow A=\overline A$，$A$ 为闭集。 $\square$

![图 46](/posts/basic-topology-note-1/fig_46.png)

连通分支有限时，每个连通分支既开又闭。

## 2 道路连通性

$$
\begin{array}{ll} \text{连通性} & \text{——用“不连通”定义}\qquad\text{覆盖观点：Sheaf theory（1940）}\\ \text{道路连通性} & \text{——“能连在一起”}\qquad\text{道路观点：同伦论、代数结构（1960s）} \end{array}
$$

> **【定义（Path）】**
>
> 从区间 $[0,1]$ 到拓扑空间 $X$ 的连续映射 $p:[0,1]\to X$ 称为一条**道路**（path）；$p(0)$ 为起点，$p(1)$ 为终点。 若 $p(0)=p(1)$，则称为一个**闭路**（loop）。

> **【定义（道路连通）】**
>
> 若 $X$ 中任何两点可通过 $X$ 中道路相连，即 $\forall x,y\in X$，$\exists$ path $p:[0,1]\to X$ s.t. $p(0)=x$，$p(1)=y$，则称 $X$ 道路连通。

> **【命题】**
>
> 道路连通空间在连续映射下的像道路连通。

证：可把道路“推”到像空间的操作：$\exists$ 道路 $f\circ p$。

![图 47](/posts/basic-topology-note-1/fig_47.png)

Summary：$\mathcal P(X)=\{X\text{ 中的道路}\}$，不变量。从而 $\forall$ 连续映射 $f:X\to Y$ 给出

$$
f_*:\mathcal P(X)\to\mathcal P(Y),\qquad p\longmapsto f\circ p=f_*(p).
$$

> **【命题】**
>
> 道路连通空间连通。

*证明.* 设 $X$ 道路连通，来证 $X$ 连通。反证法，设 $X$ 分解 $=U\cup V$。$\forall x\in U$，$y\in V$，由 $X$ 道路连通， $\exists\,p:[0,1]\to X$ s.t. $p(0)=x$，$p(1)=y$。则 $p^{-1}(U)$ 与 $p^{-1}(V)$ 非空且为开集，$p^{-1}(U)\cup p^{-1}(V)$ 构成 $[0,1]$ 的分解，与 $[0,1]$ 连通矛盾！

![图 48](/posts/basic-topology-note-1/fig_48.png)

$\square$

**道路连通强于连通**（拓扑学家的正弦曲线）：

$$
X=A\cup B,\qquad A=\{(0,y)\mid-1\le y\le1\},\qquad B=\{(x,\sin\tfrac1x)\mid0< x\le1\}.
$$

上次 $X=\overline B$，$B\cong(0,1]$，$B$ 连通。但 $X$ 不道路连通。

*证明.* 反证法。若 $\exists\,x_0\in A$、$x_1\in B$ 间的一条道路 $p:[0,1]\to X$，$p(0)\in A$，$p(1)\in B$。

![图 49](/posts/basic-topology-note-1/fig_49.png)

注意到 $B$ 是 $X$ 的开集，$A$ 是 $X$ 的闭集，则 $p^{-1}(A)$ 是 $[0,1]$ 的闭集，$p^{-1}(B)$ 是 $[0,1]$ 的开集。 回忆：$\mathbb R$ 的有界闭集有 $\max$ 与 $\min$。由此设 $t_0=\max p^{-1}(A)$，则 $p^{-1}(B)$ 均在 $t_0$ 右边：

$$
\forall t>t_0,\quad p(t)=\Big(x(t),\ \sin\frac1{x(t)}\Big),\qquad\text{且 }p(t_0)\in A,\ x(t_0)=0.
$$

当 $t\to t_0^+$，$\lim_{t\to t_0^+}p(t)$ 无极限（作业）：取两条

$$
\frac1{x(t)}=\Big(2k+\frac12\Big)\pi\ \to\ 1,\qquad \frac1{x(t)}=\Big(2k-\frac12\Big)\pi\ \to\ -1.
$$

$\square$

> **【命题】**
>
> $X,Y$ 道路连通 $\longrightarrow$ $X\times Y$ 道路连通：$\mathcal P(X)\times\mathcal P(Y)\to\mathcal P(X\times Y)$，$(\alpha,\beta)\mapsto\alpha\times\beta$。

> **【命题（道路连通覆盖）】**
>
> 设 $\mathcal U$ 是 $X$ 的道路连通覆盖，$A$ 是 $X$ 的 path connected 子集，且 $\forall U\in\mathcal U$，$A\cap U\neq\varnothing$，则 $X$ path connected。

*证明.* 固定 $a\in A$，证 $\forall x\in X$，$a$ 与 $x$ 之间有 path。$x\in$ 某 $U_\alpha\in\mathcal U$，$U_\alpha\cap A\neq\varnothing$，取 $x_\alpha\in U_\alpha\cap A$。 $\exists\,U_\alpha$ 中 path $x\xrightarrow{p}x_\alpha$，$\exists\,A$ 中 path $x_\alpha\xrightarrow{q}a$。 $\square$

**道路空间上有二元运算.** 设 $p:[0,1]\to X$，$q:[0,1]\to X$，且 $p(1)=q(0)$，则可定义**乘积 path**（product of paths） $p*q:[0,1]\to X$ 为

$$
(p*q)(t)=\begin{cases}p(2t), & t\in[0,\frac12],\\[2pt] q(2t-1), & t\in[\frac12,1].\end{cases}
$$

用粘接引理 $\Rightarrow p*q:[0,1]\to X$ 连续。

为保证道路总有乘积，限制它们都为 $x_0$ 处的 loop：

$$
\Omega X=\{x_0\text{ 处的所有闭路}\}=\{p:[0,1]\to X\text{ 连续，且 }p(0)=p(1)=x_0\}.
$$

这样 $\Omega X$ 上有二元运算 $\Omega X\times\Omega X\xrightarrow{\ *\ }\Omega X$，$(p,q)\mapsto p*q$。

Q：是否结合？$\alpha,\beta,\gamma\in\Omega X$，结合律 $(\alpha*\beta)*\gamma\overset{?}{=}\alpha*(\beta*\gamma)$。

![图 50](/posts/basic-topology-note-1/fig_50.png)

不同！但仅差一些时间分配。

![图 51](/posts/basic-topology-note-1/fig_51.png)

若模去这种变形：$L_0$ 可通过一族通路 $L_s$ 变为 $L_1$，称从 $L_0$ 到 $L_1$ 有一个**同伦**（homotopy）。

![图 52](/posts/basic-topology-note-1/fig_52.png)

“修复”结合律：模去道路的同伦（Poincaré）$\longrightarrow\pi_1(X,x_0)$，基本群。

（1970s）为何要模去同伦，从而失去 $L_0$ 到 $L_1$ 如何同伦的信息？——不要模。称 $\Omega X$ 上的道路乘法为 **$A_\infty$ 代数结构**（$A_\infty$-structure）。

![图 53](/posts/basic-topology-note-1/fig_53.png)

类似地，构造**道路连通分支**。

> **【定义】**
>
> 定义 $\overset{\text{path}}{\sim}$ 为：$x\overset{\text{path}}{\sim}y\iff\exists$ 从 $x$ 到 $y$ 的 path。$x$ 所在的道路连通分支 $=[x]$，
> 
> $$\pi_0(X)=X/{\overset{\text{path}}{\sim}}.$$
>

## 2020-11-03

## 1. 连通 v.s. 道路连通

道路连通 $\Rightarrow$ 连通。道路连通分支 $A\Rightarrow A$ 连通 $\Rightarrow A$ 包含在某连通分支中。

因此道路连通分支包含在连通分支中，从而**每个连通分支都等于若干道路连通分支之并**。 即 $\pi_0'(X)$ 与 $\pi_0(X)$ 一般不同（$\pi_0'(X)$ 元素个数更少）。

**例 31**　 topologist’s sine curve：$\pi_0'(X)=$ 单元集 $=\{\text{本身}\}$，$\pi_0(X)=$ 二元集 $=\{A,B\}$。

对实际感兴趣的大部分空间，两者区别不大。

> **【Def（局部道路连通）】**
>
> 称拓扑空间 $X$ **局部道路连通**（locally path-connected），若 $\forall x\in X$ 及其开邻域 $U$，总存在 $x$ 的道路连通的开邻域 $V$，s.t. $V\subset U$。

![图 54](/posts/basic-topology-note-1/fig_54.png)

> **【Thm】**
>
> 若 $X$ 局部道路连通，则 $X$ 连通 $\iff$ $X$ 道路连通。

*证明.* “$\Leftarrow$”：显然。

“$\Rightarrow$”：设 $X$ 连通，证 $X$ 道路连通。$\forall\,X$ 的一个道路连通分支 $A$（不妨设 $A$ 非空），来证 **$A$ 既开又闭**，从而由 $X$ 连通得 $A=X$，则 $X$ 道路连通。

$A$ 开：来证 $\forall a\in A$，$a$ 为 $A$ 的内点。$a$ 存在道路连通邻域 $U\subset A$（易证：$\forall y\overset{\text{path}}{\sim}x\in U$，$z\overset{\text{path}}{\sim}x\in A$，则 $y\overset{\text{path}}{\sim}z$，则 $A\cup U=A$，即 $U\subset A$），则 $a$ 为 $A$ 的内点。

$A$ 闭：$A^c$ 为 $\varnothing$ 或道路连通集的并，均为开集，则 $A$ 闭。 $\square$

Summary：局部道路连通条件下，连通 $\iff$ 道路连通；对它们而言 $\pi_0'=\pi_0$。

之后关心**拓扑流形**（topological manifold）。

> **【定义（$n$ 维拓扑流形）】**
>
> 称 $X$ 是一个 $n$ 维（拓扑）流形，若 $X$ 是 Hausdorff 的，且 $\forall x\in X$，存在 $x$ 的开邻域 $U\cong\mathbb R^n$ 或 $\mathbb R^n_+$。
> 
> $$\mathbb R^n_+=\{(x_1,\dots,x_n)\in\mathbb R^n\mid x_n\ge0\}\quad\text{（上半欧氏空间）}.$$
>

1959，区分拓扑流形与微分流形。

![图 55](/posts/basic-topology-note-1/fig_55.png)

*证明.* $\forall x\in X$ 及其开邻域 $U$，由于 $X$ 为流形，则 $\exists\,x$ 的（开）邻域 $N$，且同胚 $\varphi:N\cong\mathbb R^n$ 或 $\varphi:N\cong\mathbb R^n_+$。 不妨设前者，则 $U\cap N$ 开 $\to\varphi(U\cap N)$ 为 $\mathbb R^n$ 开集，且 $\varphi(x)\in\varphi(U\cap N)$。

![图 56](/posts/basic-topology-note-1/fig_56.png)

则 $\exists\,B_\delta(\varphi(x))\subset\varphi(U\cap N)$（开球），则 $\varphi^{-1}\big(B_\delta(\varphi(x))\big)$ 为 $X$ 中的一个 $x$ 的开邻域。 $B_\delta(\varphi(x))\cong\mathbb R^n$，则 $\varphi^{-1}\big(B_\delta(\varphi(x))\big)\cong\mathbb R^n$，则道路连通，则局部道路连通。 $\square$
