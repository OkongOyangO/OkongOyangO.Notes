---
title: "🤕基礎位相幾何学ノート(3)｜代数的位相幾何——ホモロジー群の速習"
date: 2022-01-20T15:56:22+08:00
draft: false
math: true
tags: ["Topology", "Algebraic Topology", "Mathematics", "Handwritten Notes"]
categories: ["Physics Notes"]
---

以前、位相幾何学を習ったとき、先生が進度を押していたせいでホモロジー論を講義する時間がなかった🤡

<!--more-->

そこで dl（大佬）に頼んで速成してもらった。ここに [@王锐腾-return](https://www.zhihu.com/people/6050dbcf6e9be9ad809c09cb6435f68d) 氏への感謝を記しておく。ご恩は忘れません🙏

速習の目的は、ホモロジー群とは何かを理解し、すぐに計算できるようになることである。そこでノートは次のいくつかの part に分かれている：

+ ホモロジー群の直観的な幾何学的意味

+ ホモロジーに必要な基本概念：単体、複体、鎖と鎖群

+ 境界準同型

+ 輪体と境界鎖

+ ホモロジー群

+ $\mathbb{Z}$ 以外の係数のホモロジー群の計算方法：普遍係数定理

以下がノートである。

**手書き原稿（PDF）：**[topology_03_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/topology_03/topology_03_handwritten.pdf)

**LaTeX 組版版（PDF）：**[topology_03_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/topology_03/topology_03_latex.pdf)

> 原文は知乎（中国語）に掲載：<https://zhuanlan.zhihu.com/p/459892456>

---

## 0.　ホモロジーの幾何学的直観

> **【ホモロジーの幾何学的意味】**
>
> - $H_0(X)$：$k$ 個の連結成分、$H_0(X)\cong\underbrace{\mathbb Z\oplus\mathbb Z\oplus\cdots\oplus\mathbb Z}_{k\text{ 個}}$；
>
> - $H_1(X)$：$k$ 個の 1 次元の穴。例えば $H_1(T^2)\cong\mathbb Z\oplus\mathbb Z$。

$$
\text{ホモロジー}\ \Longleftarrow\ \text{ホモトピー}\ \Longleftarrow\ \text{同相}
$$

ホモロジー：穴の性質を調べるもので、計算しやすい。

## 1.　基本概念：単体、複体、鎖と鎖群

## 単体

**単体**（simplex） $\sigma$ は $\langle a_0\cdots a_p\rangle$ によって定義される：

$$
\sigma=\Big\{\vec x\in\mathbb R^n\ \Big|\ \vec x=\sum_{i=0}^{p}\lambda_ia_i,\ \ \sum_{i=0}^{p}\lambda_i=1,\ \ \lambda_i\ge0\Big\}.
$$

![図 1](/posts/basic-topology-note-3/fig_1.png)

*図中の表記：维单形 = 次元単体*

## 複体

**複体**（complex） $K=\{\sigma_1,\cdots,\sigma_k\}$ は有限個の単体からなる。要請は次のとおり：

1.  $\sigma_i\cap\sigma_j$ は $K$ の単体または $\varnothing$ であること；

2.  $\sigma_i$ の面（$a_0,\cdots,a_n$ から作られる単体）$\in K$ であること。

**例 1**　

![図 2](/posts/basic-topology-note-3/fig_2.png)

*図中の表記：是 = はい、否 = いいえ、添加单形 = 単体を追加、可变为单纯复形 = 単体複体にできる*

## 鎖群

**鎖群**（chain group） $C_p(K)$ は群であり、その元は**鎖**（chain）である：

$$
c_p:\ \underbrace{S_p(K)}_{K\text{ の }p\text{ 次元単体すべて}}\longrightarrow\mathbb Z\qquad\text{（写像）}
$$

$C_p(K)$ はすべての鎖写像からなる。

![図 3](/posts/basic-topology-note-3/fig_3.png)

*図中の表記：链映射 = 鎖写像*

**鎖写像の加法.**

$$
(c_p+d_p)\triangleq e_p,\qquad e_p(\sigma)\triangleq c_p(\sigma)+d_p(\sigma)\ \longrightarrow\ \text{Abel 群！}
$$

- 零元：すべてを $0\in\mathbb Z$ に写す；

- 逆元：$-c_p$。

各 $p$ 次元単体 $\sigma_i$ に対して、鎖 $c_p^{(i)}$ であって $c_p^{(i)}(\sigma_i)=1$、$c_p^{(i)}(\sigma_j)=0$（$j\neq i$）となるものが必ず見つかる。すなわち

> **【単位鎖】**
> 
> $$c_p^{(i)}(\sigma_j)=\delta_{ij}.$$
>
> 以降は、この $\delta$ 型の鎖だけを考える。加法によってすべての $c_p$ を構成できる $\Rightarrow$ **有限生成群！**
>

## 2.　境界準同型

## (1)　$\partial$

$$
\partial:\ \underset{\text{鎖群}}{C_p(K)}\ \xrightarrow{\ \text{準同型}\ }\ \underset{\text{鎖群}}{C_{p-1}(K)}
$$

$\sigma^p=\langle a_0,\cdots,a_p\rangle$ $\Rightarrow$ $\delta_{ij}$ によって鎖 $c_p^{(\sigma^p)}$ が対応し、それは次の元に写る

> **【境界】**
> 
> $$\partial\sigma^p=\tau_0-\tau_1+\tau_2-\tau_3+\cdots+(-1)^p\tau_p,\qquad \tau_i=\langle a_0\cdots a_{i-1}a_{i+1}\cdots a_p\rangle\ \ \text{（いずれも向き付け済み）}.$$
>

例えば：

![図 4](/posts/basic-topology-note-3/fig_4.png)

**準同型は加法も保たなければならない.** 群準同型 $f:G\to H$（$G$、$H$ は群）：$\forall g_1,g_2\in G$、$f(g_1\cdot g_2)=f(g_1)*f(g_2)$。$\partial$ についていえば

$$
\partial(\sigma^p+\pi^p)=\partial\sigma^p+\partial\pi^p .
$$

線形拡張で定義する：$\forall c_p=\sum k_i\cdot\sigma_i$ （有限生成；$\sigma_i$ は単体が定める単位鎖を表す）$\Rightarrow$ 次のように定義する

$$
\partial c_p=\sum k_i\cdot\partial\sigma_i ,\qquad \text{単体}\ \xrightarrow{\ \text{決定}\ }\ \text{生成元}\ \xrightarrow{\ \text{生成}\ }\ \text{鎖群}.
$$

## (2)　$\partial^2=0$

$$
\partial^2:\ C_p(K)\longrightarrow C_{p-1}(K)\longrightarrow C_{p-2}(K),\qquad c_p\longmapsto0 .
$$

これにより $B_p\triangleleft Z_p$ $\longrightarrow$ 商 $Z_p/B_p$ をとることができる。

## 3.　輪体と境界鎖

$\partial$ は準同型 $\Rightarrow$ $\operatorname{Im}\partial$（像）と $\operatorname{Ker}\partial$（核）がある。

一般に、$f:\ \text{群 }G\to\text{群 }H$ を準同型とする：

> **【像と核】**
> 
> $$\operatorname{Im}f=\{f(g)\mid g\in G\}\subset H,\qquad \operatorname{Ker}f=\{g\in G\mid f(g)=e_H\}\subset G .$$
>
> $\operatorname{Im}f$ は $H$ の部分群；$\operatorname{Ker}f$ （単位元に写る元の集まり）もまた群であり、しかも $G$ の正規部分群である。
>

> **【準同型第一定理】**
>
> $f:G\to H$ が準同型ならば
> 
> $$G/\operatorname{Ker}f\ \cong\ \operatorname{Im}f,\qquad [g]=g\operatorname{Ker}f .$$
>
> $G/\operatorname{Ker}f$：同値類で割る。同型 = 準同型 + 逆準同型。
>

$\partial:C_p(K)\to C_{p-1}(K)$ について：

> **【輪体群と境界鎖群】**
>
> $\operatorname{Ker}\partial=Z_p(K)$：**輪体群**（cycle group）；  
> $\operatorname{Im}\partial=B_{p-1}(K)\triangleleft C_{p-1}(K)$：**境界鎖**（boundary）（正規部分群）。  
> 輪体：鎖の元がすべて $0$ に写るもの；境界鎖：元がすべて何らかの鎖の境界であるもの。

$\partial:\ C_{p+1}(K)\longrightarrow B_p(K)$、すると

$$
B_p(K)=\partial C_{p+1}(K)\ \triangleleft\ Z_p(K)\qquad\text{（}\partial^2=0\text{ より）},
$$

境界鎖は必ず輪体である。

**例 2**　

![図 5](/posts/basic-topology-note-3/fig_5.png)

*図中の表記：链 = 鎖、边缘链 = 境界鎖*

## 4.　ホモロジー群

> **【ホモロジー群】**
> 
> $$H_p(K)\triangleq Z_p(K)/B_p(K) .$$
>
> $B_p\triangleleft Z_p$ なので割ることができる。
>

**例 3** 2 次元複体　 （複体の次元 = 最大次元の単体の次元）

![図 6](/posts/basic-topology-note-3/fig_6.png)

**$p>2$：** $H_p(K)=0$。

**$p=2$：** $C_2(K)$ は $\sigma=\langle a_0a_1a_2\rangle$ で生成され、$\partial\sigma\neq0$。

$$
\forall c_2=k\cdot\sigma\ \Rightarrow\ \partial c_2=k\cdot\partial\sigma\neq0\ (k\neq0).
$$

$c_p$ が輪体 $\iff$ $\partial c_p=0$。$\partial c_2=0$ となるのは $c_2=0$ のときに限る $\Rightarrow$ $Z_2(K)=0$、すると $B_2(K)\triangleleft Z_2(K)$ も必ず $0$ である。したがって

$$
H_2(K)=0\qquad\text{（2 次元の穴はない）}.
$$

**$p=1$**（1 次元の穴を数える）：$l_1=\langle a_0a_1\rangle$、$l_2=\langle a_1a_2\rangle$、$l_3=\langle a_0a_2\rangle$、$l_4=\langle a_0a_3\rangle$、$l_5=\langle a_2a_3\rangle$。

すべての輪体 $c_1\in Z_1(K)$（$\partial c_1=0$）を求める。任意の鎖は $l_i$ の線形結合で生成される：

$$
\forall c_1=\sum_ik_il_i\ \Rightarrow\ \partial c_1=0\ \Rightarrow\ \{k_i\}\text{ の連立方程式},
$$

$$
k_1(a_1-a_0)+k_2(a_2-a_1)+k_3(a_2-a_0)+k_4(a_3-a_0)+k_5(a_3-a_2)=0 ,
$$

すなわち $(\cdots)a_0+(\cdots)a_1+\cdots=0$ $\Rightarrow$ 自由度は 2 つ残り、$Z_1(K)\cong\mathbb Z^2$。

次にすべての境界鎖 $c_1\in B_1(K)$ （$\partial$(ある高次元の鎖 $c_{2}$)$=c_1$）を求める： $\forall$ 2 次元鎖 $c_2=k\cdot\sigma$ $\Rightarrow$ その境界鎖は $\forall b_1=\partial(k\cdot\sigma)=k\cdot\partial\sigma$、

$$
B_1(K)=\{k(l_1+l_2-l_3)\}\cong\mathbb Z\qquad\text{（自由度は 1 つだけ）}.
$$

したがって

$$
H_1(K)\cong\mathbb Z^2/\mathbb Z\cong\mathbb Z\qquad\text{（1 次元の穴が 1 つある）}.
$$

**$p=0$ のとき：** $a_0,\ a_1,\ a_2,\ a_3$。

まず $Z_0(K)$ を求める：$c_0=k_0a_0+k_1a_1+k_2a_2+k_3a_3$、$\partial c_0\equiv0$ $\Rightarrow$ $Z_0(K)\cong\mathbb Z^4$ （4 つの d.o.f が保たれる）。

次に $B_0(K)$ を求める：$\langle\partial l_1\ \partial l_2\ \partial l_3\ \partial l_4\ \partial l_5\mid\varnothing\rangle$ （$\varnothing$：拘束なし）、

$$
b_0=\partial c_1=k_1\partial l_1+\cdots+k_5\partial l_5 ,
$$

$$
\begin{array}{c} \\ \partial l_1\\ \partial l_2\\ \partial l_3\\ \partial l_4\\ \partial l_5\end{array} \!\!\begin{array}{c} \begin{array}{cccc} a_0&a_1&a_2&a_3\end{array}\\ \begin{pmatrix} -1&1&&\\ &-1&1&\\ -1&&1&\\ -1&&&1\\ &&-1&1\end{pmatrix}\end{array} \ \longrightarrow\ \operatorname{rank}=3\ \Rightarrow\ B_0(K)\cong\mathbb Z^3 .
$$

したがって $H_0(K)\cong\mathbb Z^4/\mathbb Z^3\cong\mathbb Z$。

> **【まとめ】**
> 
> $$H_p(K)=\begin{cases}\mathbb Z, & p\le1\\ 0, & p\ge2\end{cases}$$
>

**例 4** $S^2$　 （連結成分 1 つ、2 次元の穴 1 つ）

$$
H_p(S^2)\cong H_p(\text{四面体})=\begin{cases}\mathbb Z, & p=0,2\\ 0, & \text{otherwise}\end{cases}
$$

**例 5** $T^2$　 $T^2\simeq$ 下図の三角形分割（矢印に従って向かい合う辺を貼り合わせる）：

![図 7](/posts/basic-topology-note-3/fig_7.png)

> **【結論】**
> 
> $$H_p(T^2)\cong\begin{cases}\mathbb Z, & p=0,2\\ \mathbb Z\oplus\mathbb Z, & p=1\\ 0, & \text{otherwise}\end{cases}$$
>

## 5.　なぜ $\mathbb Z$ への写像なのか？

> **【普遍係数定理】**
> 
> $$H_p(K;G)\cong\big(H_p(K)\otimes G\big)\oplus\operatorname{Tor}\big(H_{p-1}(K),G\big)$$
>
> $G=\mathbb Z$ の結果を計算しておけば、（任意の係数 $G$ についても）すべて計算できる。$G$ は $\mathbb Z$ である必要はない；$\operatorname{Tor}$ は関手である。
>

**$\operatorname{Tor}$ の性質**（$A,B$ はいずれも Abel 群。ホモロジー論での定義もそうである）：

1.  $\operatorname{Tor}(A,B)\cong\operatorname{Tor}(B,A)$；

2.  $\operatorname{Tor}\big(\bigoplus_{i=1}^nA_i,B\big)\cong\bigoplus_{i=1}^n\operatorname{Tor}(A_i,B)$；

3.  $A=\mathbb Z^k$ ならば $\operatorname{Tor}(A,B)=0$；

4.  $\operatorname{Tor}(\mathbb Z_m,\mathbb Z_n)\cong\mathbb Z_{(m,n)}$、$(m,n)$ は $m,n$ の最大公約数。

**テンソル積.**

- 可換性：$A\otimes B\cong B\otimes A$；

- 分配性：$\big(\bigoplus_{i=1}^nA_i\big)\otimes G\cong\bigoplus_{i=1}^n(A_i\otimes G)$；

- 結合性：$(A\otimes B)\otimes C\cong A\otimes(B\otimes C)$。

比較：

$$
\begin{array}{ll} \mathbb Z\oplus\mathbb Z\ (\mathbb Z\times\mathbb Z) & \text{元素 }(1,1)\neq(1,2)\neq(2,2)\\[2pt] \mathbb Z\otimes\mathbb Z& \text{元素 }\ 1\otimes0=0\otimes1,\quad 1\otimes2=2\otimes1 \end{array}
$$

$\mathbb R[x]\otimes\mathbb R[y]\cong\mathbb R[x,y]$（$\mathbb R[x]$：$x$ の多項式）。

## ホモロジーの普遍係数定理

$$
H_p(K;G)\cong\big(H_p(K)\otimes G\big)\oplus\operatorname{Tor}\big(H_{p-1}(K),G\big)
$$

**例 6** $H_p(T^2;\mathbb Z_2)$

$$
\begin{aligned} H_2(T^2;\mathbb Z_2)&\cong\big(H_2(T^2)\otimes\mathbb Z_2\big)\oplus\operatorname{Tor}\big(H_1(T^2),\mathbb Z_2\big)\\ &\cong(\mathbb Z\otimes\mathbb Z_2)\oplus\operatorname{Tor}\big(\mathbb Z\oplus\mathbb Z,\mathbb Z_2\big) &&\text{分配律 \& }\operatorname{Tor}(\mathbb Z,A)=0\text{}\\ &\cong\mathbb Z\otimes\mathbb Z_2\cong\mathbb Z_2 ,\\[4pt] H_1(T^2;\mathbb Z_2)&\cong\big(H_1(T^2)\otimes\mathbb Z_2\big)\oplus\operatorname{Tor}\big(H_0(T^2),\mathbb Z_2\big)\\ &\cong\big((\mathbb Z\oplus\mathbb Z)\otimes\mathbb Z_2\big)\oplus\operatorname{Tor}(\mathbb Z,\mathbb Z_2) &&\text{分配律 \& }\operatorname{Tor}(\mathbb Z,A)=0\text{}\\ &\cong(\mathbb Z\oplus\mathbb Z)\otimes\mathbb Z_2\cong\mathbb Z_2\oplus\mathbb Z_2 ,\\[4pt] H_0(T^2;\mathbb Z_2)&\cong\mathbb Z_2 \qquad\qquad (H_{-1}(K)\equiv0). \end{aligned}
$$

> **【まとめ】**
> 
> $$H_p(T^2;\mathbb Z_2)\cong\begin{cases}\mathbb Z_2, & p=0\text{ または }2\\ \mathbb Z_2\oplus\mathbb Z_2, & p=1\\ 0, & \text{otherwise}\end{cases}$$
>
