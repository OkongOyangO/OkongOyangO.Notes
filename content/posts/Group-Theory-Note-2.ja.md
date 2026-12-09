---
title: "🙂群論ノート(2)｜有限群の表現論の基礎"
date: 2022-03-28T20:51:55+08:00
draft: false
math: true
tags: ["Group Theory", "Representation Theory", "Mathematical Physics", "Handwritten Notes"]
categories: ["Physics Notes"]
---

最近はあれこれ立て込んで心身ともにへとへとで、講義ノートの書き写しがむしろストレス解消になってしまった。。。

<!--more-->

---

それはさておき、今回のノートの内容は有限群の表現論の基本的なアイデアである：

+ 群の表現の定義。

+ 群の表現の同値性、可約性、ユニタリ性。

+ 群関数と群表現関数。

群の表現とは、行列などを群の元に準同型に対応する対象として用い、群の構造を再現するものである。

群の構造は一般に有限で、書き尽くせるものであるのに対し、群の表現は千差万別である。このことは、群の表現の特性、すなわち同値性、可約性、ユニタリ性に基づいて、あらゆる表現の中から最も基本的な成分を選び出し、群の構造やその他の性質を表すのに用いることができることを意味している。

群の表現論は物理、特に量子物理のいたるところに現れる。

**手書き原稿（PDF）：**[grouptheory_02_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/grouptheory_02/grouptheory_02_handwritten.pdf)

**LaTeX 組版版（PDF）：**[grouptheory_02_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/grouptheory_02/grouptheory_02_latex.pdf)

> 原文は知乎（中国語）に掲載：<https://zhuanlan.zhihu.com/p/489186466>

---

抽象群の観点からは、同型な 2 つの群はまったく同じである。 有限群 $G$ に対しては、それに準同型（同型）に対応する**行列群**を常に見つけることができる；この行列群 $\Rightarrow$ $G$ の**線形表現**。

**内容**：群の表現の定義と分類、指標、基本定理、計算のテクニック。

## 1　群の表現論の基本概念

$G=\{\dots,g,\dots\}$ を抽象群、$A(G)=\{\dots,A(g),\dots\}$ を線形空間 $R_n$ 上の行列群とする。

> **【群の表現】**
>
> $G\sim A(G)$（準同型）のとき、$A(G)$ を $G$ の行列表現、または線形表現、あるいは単に**表現**（representation）とよぶ。 準同型写像 $\Rightarrow$ 乗法の関係が保たれる：$g_1,g_2\in G$ ならば
> 
> $$A(g_1)A(g_2)=A(g_1g_2).$$
>

- $A(G)$ が作用する空間 $R_n$ $\Rightarrow$ 群 $G$ の**表現空間**（representation space）；

- $R_n$ のベクトル基底 $\Rightarrow$ 群 $G$ の表現を担う基底、すなわち**表現の基底**（basis of representation）；

- $R_n$ の次元（基底ベクトルの個数）$\Rightarrow$ **表現の次元**（dimension of representation）。

$G\sim A(G)$ であるだけでなく $G\cong A(G)$ でもあるとき、$A(G)$ を $G$ の**忠実な表現**（faithful representation）とよぶ； $G\sim A(G)$ だけで $G\cong A(G)$ でないときは**忠実でない表現**（unfaithful representation）であり、 それは商群 $G/H$（$H$ は準同型の核）の構造だけを正確に表す。

## 1.1　群の表現の簡単な性質

1.  表現行列はすべて正方行列である；

2.  $A(e)=I$；

3.  互いに逆な元 $\to$ 逆行列：$A(g^{-1})=[A(g)]^{-1}$。

## 1.2　表現を求める基本的な方法

1.  群 $G$ が作用する表現空間 $V$ を与え、$\{\dots,\varphi_i,\dots\}$ を $V$ の基底とする。群の元をある種の「作用」「変換」とみなす。

2.  $g_\alpha\in G$ をそれぞれ $\{\dots,\varphi_i,\dots\}$ に作用させる（$g$ を $\varphi\in V$ に作用させる）。$g_\alpha\varphi_i$ は元の基底で展開できる：

$$
g_\alpha\varphi_i=\sum_j A_{ji}(g_\alpha)\,\varphi_j ,
$$

これにより次の対応が得られる

$$
g_\alpha\longleftrightarrow A(g_\alpha)=\begin{pmatrix} & \vdots & \\ \cdots & A_{ji} & \cdots\\ & \vdots & \end{pmatrix}.
$$

ただし、作用させることのできる線形空間を見つけることが前提である。

上の対応で得られる行列全体の集合 $A(G)=\{\dots,A(g_\alpha),\dots\}$ は群の表現をなす：

$$
\begin{aligned}
g_\alpha g_\beta\varphi_i&=g_\alpha\sum_j A_{ji}(g_\beta)\varphi_j=\sum_{j,k}A_{ji}(g_\beta)A_{kj}(g_\alpha)\varphi_k ,\\
g_\alpha g_\beta\varphi_i&=\sum_k A_{ki}(g_\alpha g_\beta)\varphi_k
\quad\Longrightarrow\quad A_{ki}(g_\alpha g_\beta)=\sum_j A_{kj}(g_\alpha)A_{ji}(g_\beta),
\end{aligned}
$$

すなわち行列の等式 $A(g_\alpha)A(g_\beta)=A(g_\alpha g_\beta)$ が成り立つ。

## 1.3　物理への応用でよく使われる基底

1.  $E^3$ の直交座標系 $\{\vec i,\vec j,\vec k\}$；

2.  関数基底：正規直交な完全関数系 $\{\varphi_j(\vec r)\mid j=1,2,\dots,n\}$ で、関数空間を張る。 基底関数は直交性 $\int\varphi_i^*(\vec r)\varphi_j(\vec r)\,d\vec r=\delta_{ij}$ をもち、 関数空間の任意の波動関数はそれらで展開できる：$\Phi(\vec r)=\sum_i c_i\varphi_i(\vec r)$。

## 1.4　座標基底から関数基底へ

群 $G$ の元が $\vec r$ に作用する：$\vec r\to\vec r\,{}'=g\vec r$、$g\in G$。このとき関数空間 $W$ を表現空間として選ぶには、2 段階で考える：

1.  $V$ のベクトル基底 $\{\dots,\vec e_i,\dots\}$ を選ぶと、自然に $G$ の基本的な表現 $A(G)$ が得られる；

2.  次に群の元の関数基底への作用を考える。$g$ の作用のもとで、独立変数 $\vec r$ と関数形の両方が変化する：

$$
\vec r\to\vec r\,{}'=g\vec r,\qquad \varphi_i(\vec r)\to\varphi_i'(\vec r\,{}')\triangleq(g\circ\varphi_i)(\vec r\,{}').
$$

独立変数 $\vec r\to\vec r\,{}'=g\vec r$ が変わるだけでなく、関数形 $\varphi\to\varphi'$ も変わる。

新しい関数基底は $\{\dots,\varphi_i'(\vec r\,{}'),\dots\}$ である。$\varphi_i'(\vec r\,{}')$ はまだ元の関数基底でそのまま展開することはできない。独立変数が異なるからである （$\vec r\to\vec r\,{}'$ の変換は定義域を変えることがあり、異なる基底のもとにあることさえある）。

**出発点**：変換の前後で関数の値は変わらない、

$$
\varphi'(\vec r\,{}')=\varphi(\vec r)\quad\Longrightarrow\quad\varphi'(g\vec r)=\varphi(\vec r).
$$

例えば温度場は基底の選び方によらない。

**能動的観点**：$\varphi_i'(\vec r)=\varphi_i(g^{-1}\vec r)$。すなわち $\varphi_i'(\vec r)$ は元の座標系上の新しい関数であり、その $\vec r$ における値は元の関数の $g^{-1}\vec r$ における値である。 $\varphi_i(g^{-1}\vec r)\in W$ なので、$\varphi_i'(\vec r)=\varphi_i(g^{-1}\vec r)$ は元の関数基底で展開できる：

$$
\varphi_i'(\vec r)=\varphi_i(g^{-1}\vec r)=\sum_j B_{ji}(g)\,\varphi_j(\vec r).
$$

対応関係はこれで決まったが、それが表現の要件（乗法の関係）を保つことも示す必要がある。

## 1.5　群の表現を求める例

**例 1**　 すべての元が単位行列に対応する $\Rightarrow$ **恒等表現**（identity representation）。

**例 2**　 空間の固定軸 $\vec k$ のまわりの回転群 $SO(2)=\{C_k(\theta)\}$ の表現（どんな行列に対応するか？）。 正規直交基底は $\{\vec i,\vec j,\vec k\}$ である。群の元をこれらの基底ベクトルに作用させた結果を求め、$\vec i,\vec j,\vec k$ の線形結合で表す（$\vec i,\vec j,\vec k$ で展開する）：

$$
\begin{aligned}
\vec i\,{}'&=C_k(\theta)\vec i=\cos\theta\,\vec i+\sin\theta\,\vec j+0\,\vec k,\\
\vec j\,{}'&=C_k(\theta)\vec j=-\sin\theta\,\vec i+\cos\theta\,\vec j+0\,\vec k,\\
\vec k\,{}'&=C_k(\theta)\vec k=0\,\vec i+0\,\vec j+1\,\vec k .
\end{aligned}
$$

この順序は $\vec e_i\,{}'=\sum_j A_{ji}\vec e_j$ であることに注意：$\vec e_i\,{}'$ の展開係数が行列の第 $i$ 列に並ぶ。したがって行列表現は次のようになる（行列要素を $A_{ij}$ と記す）

$$
A(C_k(\theta))=\begin{pmatrix}\cos\theta&-\sin\theta&0\\ \sin\theta&\cos\theta&0\\ 0&0&1\end{pmatrix}.
$$

**例 3** $D_3$ 群の表現　

1.  表現空間を $E^3$ とし、正規直交基底を $\{\vec i,\vec j,\vec k\}$、原点を三角形の重心にとる。$D_3$ は $a,b$ の 2 つの生成元をもつので、$a,b$ だけを考えればよい。

![図 1](/posts/group-theory-note-2/fig_1.png)

$a$ の作用については：

$$
\begin{cases}\vec i\,{}'=a\vec i=-\vec i\\ \vec j\,{}'=a\vec j=\vec j\\ \vec k\,{}'=a\vec k=-\vec k\end{cases}
\qquad A(a)=\begin{pmatrix}-1&0&0\\0&1&0\\0&0&-1\end{pmatrix};
$$

一方 $b$ の作用については：

$$
\begin{cases}\vec i\,{}'=b\vec i=\tfrac12\vec i+\tfrac{\sqrt3}{2}\vec j+0\vec k\\[2pt] \vec j\,{}'=b\vec j=\tfrac{\sqrt3}{2}\vec i-\tfrac12\vec j+0\vec k\\[2pt] \vec k\,{}'=b\vec k=0\vec i+0\vec j-1\vec k\end{cases}
\qquad A(b)=\begin{pmatrix}\tfrac12&\tfrac{\sqrt3}{2}&0\\ \tfrac{\sqrt3}{2}&-\tfrac12&0\\ 0&0&-1\end{pmatrix}.
$$

$\Rightarrow$ これにより群のすべての元を生成できる：

$$
\begin{aligned}
A(e)&=A(a)^2=A(b)^2=\begin{pmatrix}1&0&0\\0&1&0\\0&0&1\end{pmatrix}, &
A(c)&=A(b)A(a)A(b)=\begin{pmatrix}\tfrac12&-\tfrac{\sqrt3}{2}&0\\ -\tfrac{\sqrt3}{2}&-\tfrac12&0\\ 0&0&-1\end{pmatrix},\\
A(d)&=A(a)A(b)=\begin{pmatrix}-\tfrac12&-\tfrac{\sqrt3}{2}&0\\ \tfrac{\sqrt3}{2}&-\tfrac12&0\\ 0&0&1\end{pmatrix}, &
A(f)&=A(b)A(a)=\begin{pmatrix}-\tfrac12&\tfrac{\sqrt3}{2}&0\\ -\tfrac{\sqrt3}{2}&-\tfrac12&0\\ 0&0&1\end{pmatrix}.
\end{aligned}
$$

1.  6 次元の関数空間を表現空間として選ぶ。基底は

$$
\{\phi_1(\vec r)=x^2,\ \phi_2(\vec r)=y^2,\ \phi_3(\vec r)=z^2,\ \phi_4(\vec r)=xy,\ \phi_5(\vec r)=yz,\ \phi_6(\vec r)=zx\}.
$$

まず $a$ の作用を考える。1 の議論より、 $\left(\begin{smallmatrix}x'\\y'\\z'\end{smallmatrix}\right)=\left(\begin{smallmatrix}-1&&\\&1&\\&&-1\end{smallmatrix}\right)\left(\begin{smallmatrix}x\\y\\z\end{smallmatrix}\right)$、かつ $a=a^{-1}$。 基底に作用させると $a\circ\phi_1(\vec r)=\phi_1'(\vec r)=\phi_1(a^{-1}\vec r)=(x')^2=(-x)^2=x^2=1\,\phi_1(\vec r)$。同様にして、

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

行列の形 $(\phi_1',\dots,\phi_6')=(\phi_1,\dots,\phi_6)\,A(a)$ に書くと

$$
A(a)=\operatorname{diag}(1,\ 1,\ 1,\ -1,\ -1,\ 1).
$$

同様にして 6 次正方行列による群の表現が得られる。（次元が高いほど同型になりやすい。）

以上の群の表現では、一般に群 $G$ の元 $g$ の物理的な意味が明確であることが求められる。

## 2　表現の同値性

群の表現 $\Rightarrow$ ある基底のもとでの行列の集合；基底は任意にとれる $\Rightarrow$ $\infty$ 通りの表現。

**問題**：いくつの「独立な」表現があれば、群の本質を完全に反映できるか？

> **【同値な表現】**
>
> $A(G)=\{\dots,A(g),\dots\}$ が $G=\{\dots,g,\dots\}$ の表現ならば（$X$ は正則）
> 
> $$A'(G)=XA(G)X^{-1}=\{\dots,XA(g)X^{-1},\dots\}$$
>
> も $G$ の表現であり、$A'$ と $A$ は**同値**（equivalent）であるという。相似変換のもとで乗法の関係は変わらない。
>

同値な表現 $\Rightarrow$ 同じ群の異なる基底での表現。表現空間 $V$ に 2 組の異なる基底 $\varphi=\{\dots,\varphi_i,\dots\}$、$\varphi'=\{\dots,\varphi_i',\dots\}$ があり、次の関係があるとする（$S$：基底変換行列）：

$$
\begin{aligned}
\varphi_i'&=\sum_j S_{ji}\varphi_j,\qquad g_\alpha\varphi_i=\sum_j A_{ji}(g_\alpha)\varphi_j,\\
g_\alpha\varphi_i'&=g_\alpha\sum_j S_{ji}\varphi_j=\sum_{j,k}S_{ji}A_{kj}(g_\alpha)\varphi_k
=\sum_{j,k,l}S_{ji}A_{kj}(g_\alpha)(S^{-1})_{lk}\varphi_l'\\
&=\sum_j\big(S^{-1}AS\big)_{ji}\varphi_j' .
\end{aligned}
$$

したがって $A'(G)=S^{-1}A(G)S$（すなわち定義の $X=S^{-1}$）。

## 3　表現の可約性

**表現の可約性**（reducibility of representation）：適当な基底を選んで、表現行列が**ブロック構造**（block structure）をもつようにする：

$$
\left(\begin{array}{c|c}A&B\\\hline 0&C\end{array}\right)\ \Rightarrow\ \text{ブロック構造あり},\qquad
\left(\begin{array}{c|c}A&0\\\hline 0&C\end{array}\right)\ \Rightarrow\ \text{対角ブロック構造}.
$$

## 3.1　可約表現

> **【可約表現】**
>
> $A(G)$ が三角ブロック構造をもつ同値な表現 $A'(G)=XA(G)X^{-1}$（$X$ は正則行列）をもつとき、すなわち $\forall g\in G$ について
> 
> $$A'(g)=\begin{pmatrix}C(g)&N(g)\\0&B(g)\end{pmatrix},$$
>
> とすべての表現行列が同じブロック構造をもつとき、$A(G)$ を**可約表現**（reducible representation）とよぶ。
>

$A'(G)$ の 2 つの対角ブロック正方行列 $C(G)$ と $B(G)$ はいずれも群の表現である：

$$
\begin{aligned}
A'(g_\alpha)A'(g_\beta)&=\begin{pmatrix}C(g_\alpha)&N(g_\alpha)\\0&B(g_\alpha)\end{pmatrix}\begin{pmatrix}C(g_\beta)&N(g_\beta)\\0&B(g_\beta)\end{pmatrix}\\
&=\begin{pmatrix}C(g_\alpha)C(g_\beta)&C(g_\alpha)N(g_\beta)+N(g_\alpha)B(g_\beta)\\0&B(g_\alpha)B(g_\beta)\end{pmatrix},
\end{aligned}
$$

一方 $A'(g_\alpha g_\beta)=\begin{pmatrix}C(g_\alpha g_\beta)&N(g_\alpha g_\beta)\\0&B(g_\alpha g_\beta)\end{pmatrix}$ なので、

$$
C(g_\alpha)C(g_\beta)=C(g_\alpha g_\beta),\qquad B(g_\alpha)B(g_\beta)=B(g_\alpha g_\beta).
$$

$\Rightarrow$ 群の表現の簡約に使える。

**表現空間から見ると**、可約表現 $A'(G)$ が $\left(\begin{smallmatrix}C&N\\0&B\end{smallmatrix}\right)$ の形をもつ $\Rightarrow$ 表現空間 $V$ には $G$ 不変な真部分空間 $W$ が存在する：$\forall g\in G$、$\forall y\in W$ について $A(g)y\in W$（この部分空間からはみ出さない）。したがって

$$
V=W\oplus W^\perp=\{\underbrace{e_1,\dots,e_m}_{W},\ \underbrace{e_{m+1},\dots,e_n}_{W^\perp}\}, \qquad
y=\sum_{i=1}^m y_ie_i=\begin{pmatrix}y_i\\0\end{pmatrix}\begin{matrix}\}\ m\text{ 行}\\ \}\ n-m\text{ 行}\end{matrix},
$$

$$
A'(g)=\begin{pmatrix}C&N\\0&B\end{pmatrix}\ \Rightarrow\ A'(g)y=\begin{pmatrix}Cy\\0\end{pmatrix}.
$$

ここで $A'$ は相似変換後の結果である $\Rightarrow$ 元の $A$ は三角ブロック構造をもたないかもしれないが、不変部分空間はもっている。

$N(g)\neq0$ のとき、$W^\perp$ は不変部分空間ではなく、このような表現を**直既約表現**（indecomposable representation）、あるいは「可約だが完全可約ではない」表現とよぶ。

## 3.2　完全可約表現

> **【完全可約表現】**
>
> $\exists\,A'(G)=XA(G)X^{-1}=\begin{pmatrix}C(g)&0\\0&B(g)\end{pmatrix}$（$\forall g\in G$）のとき、 $A(G)$ を**完全可約表現**（completely reducible representation）とよぶ。このとき $W$、$W^\perp$ はいずれも不変部分空間である。

## 3.3　既約表現

**まとめ**：群の表現の可約性は、表現空間が群不変な真部分空間をもつかどうかと密接に関係している；群不変な真部分空間をもたない表現が**既約表現**（irreducible representation）である。

1.  既約な部分空間が複数ある場合に一般化できる；

2.  群の既約表現がいくつかわかっていれば、行列の直和によって一連の群の表現を構成できる——本質的に新しい内容はない。

ゆえに我々が注目する群の表現の目標はさらに絞られる $\to$ **非同値な既約表現をすべて求める**。

**例 1**　 どんな群の 1 次元表現も既約である。行列 $\to$ スカラーだからである。

**例 2**　 $G_2^c=\{a,\ a^2=e\}$ には 2 つの 1 次元表現がある：

$$
A^1(e)\to1,\ A^1(a)\to1;\qquad A^2(e)\to1,\ A^2(a)\to-1.
$$

行列の直和で 2 次元表現を構成すると：$A(e)\to\left(\begin{smallmatrix}1&\\&1\end{smallmatrix}\right)$、$A(a)\to\left(\begin{smallmatrix}1&\\&-1\end{smallmatrix}\right)$ となるが、本質的に新しい内容はない。

**例 3**　 実数の加法群 $\tilde{\mathbb R}$。定数 $k$ を与えて $A_k(x)=e^{kx}$ とおくと、$A_k(x+x')=A_k(x)A_k(x')=e^{k(x+x')}$。 $\tilde{\mathbb R}$ には $\infty$ 個の非同値な既約表現がある。

**例 4** $\tilde{\mathbb R}$ の 2 次元表現　 $A(x)=\begin{pmatrix}1&0\\x&1\end{pmatrix}$、 $A(x_1)A(x_2)=\begin{pmatrix}1&0\\x_1&1\end{pmatrix}\begin{pmatrix}1&0\\x_2&1\end{pmatrix}=\begin{pmatrix}1&0\\x_1+x_2&1\end{pmatrix}$。

この 2 次元表現は可約である：$\tilde{\mathbb R}$ の不変部分空間 $W$ が存在し、$e_1=\left(\begin{smallmatrix}0\\1\end{smallmatrix}\right)$、$\forall\vec r\in W$ について、 $\vec r=r_1e_1=\left(\begin{smallmatrix}0\\r_1\end{smallmatrix}\right)$、 $A(x)\vec r=\left(\begin{smallmatrix}1&0\\x&1\end{smallmatrix}\right)\left(\begin{smallmatrix}0\\r_1\end{smallmatrix}\right)=\left(\begin{smallmatrix}0\\r_1\end{smallmatrix}\right)\in W$。 しかし補空間 $\overline W$ は $\tilde{\mathbb R}$ 不変ではないので、この 2 次元表現は**可約だが直既約**である。

**例 5** $SO(2)=\{C_k(\theta)\}$　 表現空間を 3 次元ユニタリ空間 $V$、正規直交基底を $\{\vec i,\vec j,\vec k\}$ とする。次のようにとる

$$
A(C_k(\theta))=\begin{pmatrix}\cos\theta&-\sin\theta&0\\ \sin\theta&\cos\theta&0\\0&0&1\end{pmatrix},\qquad
X=\begin{pmatrix}1&i&0\\ i&1&0\\ 0&0&1\end{pmatrix},\qquad
XA(C_k(\theta))X^{-1}=\begin{pmatrix}e^{i\theta}&&\\&e^{-i\theta}&\\&&1\end{pmatrix}.
$$

$A(C_k(\theta))$ は完全可約表現である。それに応じて、表現空間 $V$ は互いに補い合う 3 つの $SO(2)$ 不変部分空間の直和に分解できる。

**例 6** $D_3$ 群の 3 次元表現の簡約　 $A(D_3)$ のすべての元は対角ブロック構造をもつ（§1 例 3）：

$$
A(a)=\begin{pmatrix}-1&&\\&1&\\&&-1\end{pmatrix},\quad
A(b)=\begin{pmatrix}\tfrac12&\tfrac{\sqrt3}{2}&0\\ \tfrac{\sqrt3}{2}&-\tfrac12&0\\0&0&-1\end{pmatrix},\quad
A(e),\ A(c),\ A(d),\ A(f)\ \text{§1 例 3 と同じ}.
$$

**1 次元既約表現**：$A_1(e,d,f)=1$、$A_1(a,b,c)=-1$。

**2 次元既約表現**：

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

これらは群の表現の「積み木」である：他の表現はそれらの行列の直和にすぎない。 $\Gamma$ は同時対角化できず、相似変換で対角化することもできない $\Rightarrow$ $\Gamma$ は既約である。

$\Gamma$ の基底 $\{\vec i,\vec j\}$ は $D_3$ 不変部分空間 $W$ を張り、$\{\vec k\}$ は $D_3$ のもう一つの不変部分空間 $W^\perp$ を張る $\Rightarrow$ $E^3=W\oplus W^\perp$。

## 4　表現のユニタリ性

> **【ユニタリ表現】**
>
> すべての表現行列がユニタリ行列（unitary）であるとき、**ユニタリ表現**（unitary representation）とよぶ：
> 
> $$A^\dagger(g)=A^{-1}(g)=A(g^{-1}).$$
>

ユニタリ表現を担う表現空間 $\to$ 複素内積空間。

**例 1**　 $D_3$ 群の 3 次元表現 $\to$ ユニタリ（unitary）。

> **【定理】**
>
> ユニタリ表現が可約 $\Rightarrow$ 完全可約。

*証明.* $A(G)$ を群 $G$ の可約なユニタリ表現とし、表現空間 $V$ をユニタリ空間とする。 可約性 $\Rightarrow$ $V$ には不変な真部分空間 $W$ がある：$\forall y\in W$、$g\in G$ について $A(g)y\in W$。 $V$ は $W$ とその直交補空間 $W^\perp$ の直和に分解できる、

$$
W^\perp=\{x\in V\mid\langle x|y\rangle=0,\ \forall y\in W\}.
$$

$W^\perp$ も $G$ の不変部分空間であることを示せばよい：$\forall x\in W^\perp$、$y\in W$ について、

$$
\langle A(g)x|y\rangle=\langle x|A^\dagger(g)y\rangle=\langle x|A(g^{-1})y\rangle=\langle x|y'\rangle=0\qquad(y'=A(g^{-1})y\in W).
$$

したがって $W^\perp$ も $G$ の不変部分空間である。 $\square$

**系.** 有限次元のユニタリ表現 $\to$ いくつかの既約ユニタリ表現の直和に分解できる。

有限群について、その表現を求める課題 $\to$ **すべての、非同値な、既約な、ユニタリな表現**。

**まとめ.**

$$
\begin{array}{lll}
\hline
\text{(1) 同値性} & A'(G)=X^{-1}A(G)X\ \text{と}\ A(G)\ \text{は同値} & \text{equivalent}\\\hline
\text{(2) 分解可能性（可約性）} & \begin{pmatrix}C&N\\0&B\end{pmatrix} & \text{indecomposable}\\[10pt]
 & \begin{pmatrix}C&0\\0&B\end{pmatrix} & \text{completely reducible}\\[10pt]
 & \text{これ以上簡約できない（本質的）} & \text{irreducible}\\\hline
\text{(3) ユニタリ性} & \text{後で見るように、ユニタリ性は普遍的な意味をもつ} & \\\hline
\end{array}
$$

既約性は対称性や量子数と関係している。

## 5　理論と応用

## 5.1　Maschke の定理

> **【Maschke の定理】**
>
> 内積空間上の有限群の任意の表現は、あるユニタリ表現と同値である。

上の内容は通常、有限群の表現のユニタリ性定理とよばれる。

*証明.* 位数 $n$ の群 $G$ が内積空間 $V$ 上に非ユニタリ表現 $A$ をもつとする：$\exists\,(A(g_i)x|A(g_i)y)\neq(x|y)$。 いま、$V$ 上に正則な線形正方行列 $X$ が存在して、$A$ の同値な表現 $X^{-1}AX$ がユニタリになることを示す。

**新しい内積を定義する**

$$
\langle x|y\rangle=\frac1n\sum_{j=1}^n\big(A(g_j)x\,\big|\,A(g_j)y\big).
$$

**再配列定理**より、

$$
\begin{aligned}
\langle A(g_i)x|A(g_i)y\rangle&=\frac1n\sum_{j=1}^n\big(A(g_i)A(g_j)x\,\big|\,A(g_i)A(g_j)y\big)
=\frac1n\sum_{k=1}^n\big(A(g_k)x\,\big|\,A(g_k)y\big)=\langle x|y\rangle .
\end{aligned}
$$

**新しい内積のもとで、$A$ はユニタリ表現である。**

$e=\{e_1,\dots,e_n\}$ を $V$ の内積 $(\cdot|\cdot)$ に関する基底、$f=\{f_1,\dots,f_n\}$ を新しい内積 $\langle\cdot|\cdot\rangle$ に関する基底とし、いずれも正規直交とする： $(e_i|e_j)=\delta_{ij}=\langle f_i|f_j\rangle$。

**問題**：$e$-basis と $f$-basis をどう結びつけるか？ $f_i=Xe_i$ とおくと、このような行列 $X$ は必ず存在し、$(e_j|f_i)=(e_j|X|e_i)$。したがって

$$
\langle Xx|Xy\rangle=\sum_{i,j}\langle x_if_i|y_jf_j\rangle=\sum_{i,j}x_i^*y_j\langle f_i|f_j\rangle=\sum_i x_i^*y_i=(x|y).
$$

よって

$$
\big(X^{-1}A(g_i)Xx\,\big|\,X^{-1}A(g_i)Xy\big)
\overset{\text{新しい内積の定義}}{=}\langle A(g_i)Xx|A(g_i)Xy\rangle
\overset{\text{再配列定理}}{=}\langle Xx|Xy\rangle=(x|y),
$$

したがって $X^{-1}AX$ はユニタリ表現である。 $\square$

**幾何学的な意味**：内積空間を与える $\Rightarrow$ 正規直交基底を選べば、ユニタリ変換に対応する行列はユニタリ行列になる；直交しない基底を選べば、対応する行列は非ユニタリになる。

$\Rightarrow$ 有限群の表現が可約 $\to$ 完全可約（まずユニタリ表現に直し、次に §4 の定理を使う）。

**有限群の表現の中心課題**：**すべての非同値な既約ユニタリ表現を求めること**（非ユニタリ表現は常にユニタリ表現に直せる）。

## 5.2　Schur の補題

（Schur、1905）行列の理論 $\to$ 群の表現論 $\to$ 非同値な既約表現が満たす直交性定理。

> **【Schur の補題 1（複素表現にのみ適用）】**
>
> $\exists\,M$ が群 $G$ のある既約表現 $A$ のすべての表現行列と可換：$[M,A(g)]=0$、$\forall g\in G$ ならば、 $M$ は必ず定数行列である：
> 
> $$M=\lambda I=\lambda\begin{pmatrix}1&&\\&\ddots&\\&&1\end{pmatrix}.$$
>

必ず $[I,A]=0$ が成り立つので、$M\neq\lambda I$ となる解が得られれば、その表現は可約である。 これは表現が可約かどうかを判定する根拠を与える：$M$ が $[M,A(G)]=0$ を満たすとき、

- $M$ が定数行列だけ $\Rightarrow$ 既約；

- 定数でない $M$ がある $\Rightarrow$ 可約。

**例 1** $SO(2)=\{C_k(\theta)\}$ の 2 次元表現 $A=\left(\begin{smallmatrix}\cos\theta&-\sin\theta\\ \sin\theta&\cos\theta\end{smallmatrix}\right)$ の可約性　 $M=\left(\begin{smallmatrix}a&b\\c&d\end{smallmatrix}\right)$ とおき、$[M,A]=0$ に代入すると 4 元連立方程式が得られ、解くと $a=d$、$b=-c$。 $M$ は定数行列ではない $\Rightarrow$ $A$ は可約表現である（完全可約であることも示せる）。

**例 2** 任意の Abel 群の既約表現はすべて 1 次元である　 $A(\mathcal R)$ が Abel 群 $\mathcal R=\{\dots,a,\dots\}$ の既約表現ならば、乗法の関係が保たれることから

$$
\forall\,a,a'\in\mathcal R:\quad A(a)A(a')=A(a')A(a)\qquad\text{（次元はまだ不明）}.
$$

これはすべての $A(\mathcal R)$ と可換な行列 $M=A(a)$ が存在することにほかならず、しかも $a$ は任意にとれる（Abel）。 Schur の補題 1（既約であり、かつそれと可換な $M$ が存在する）より $\Rightarrow$ $\forall a'\in\mathcal R$ について $A(a')=M(a')\,I$、ここで $M(a')$ は複素数である。 $A(\mathcal R)$ が既約ならば、必ず 1 次元である。

**例 3** 2 次元回転群 $SO(2)=\{C_k(\theta)\}$ の既約表現　 $SO(2)$ は Abel 群なので、既約表現は必ず 1 次元である：$A(C_k(\theta))=a(\theta)$、$a(\theta)$ は複素数値の連続関数であり、

$$
a(\theta_1+\theta_2)=a(\theta_1)a(\theta_2)
\ \overset{\ \frac{d}{d\theta_1}\big|_{\theta_1=0}\ }{\Longrightarrow}\ a'(\theta_2)=a'(0)a(\theta_2)
\ \Rightarrow\ a(\theta)=a(0)\,e^{a'(0)\theta}.
$$

$a'(0)=im$、$a(0)=1$ とおく $\Rightarrow$ ユニタリ（unitary）；周期境界条件 $a(\theta)=a(\theta+2\pi)$ $\Rightarrow$ $m\in\mathbb Z$。 これにより $SO(2)$ のすべての既約ユニタリ表現 $a_m(\theta)=e^{im\theta}$ が得られる。 これらは互いに非同値か？ 1 次元では $Xa(\theta)X^{-1}=a(\theta)$ なので、異なる $m$ の表現は互いに非同値である。

> **【Schur の補題 2】**
>
> $A$、$B$ をともに $G$ の**非同値な既約表現**とし、次元をそれぞれ $S_A$、$S_B$ とする。$\exists$ $S_B\times S_A$ 行列 $M$ が
> 
> $$\underset{(S_B\times S_A)(S_A\times S_A)}{MA(g)}=\underset{(S_B\times S_B)(S_B\times S_A)}{B(g)M},\qquad\forall g\in G,$$
>
> を満たすならば、必ず $M=0$ である。
>

**逆命題**：次元の等しい表現が同値かどうかの判定条件——$S_A=S_B$ で、$\exists\,M\neq0$ が $MA=BM$ を満たすならば、$A$、$B$ は同値である。

## 6　群関数と群表現関数

直交性定理と完全性定理をより簡潔に述べ、理解するために、群関数の概念を導入する。

> **【群関数】**
>
> 群 $G=\{\dots,g_i,\dots\}$ から $\mathbb C$ への写像 $\varphi:\ g_i\mapsto\varphi(g_i)$ が存在し、$\varphi(g_i)$ が複素数（数体への写像）であるとき、 $\varphi(g_i)$ を $G$ 上の**群関数**（group function）とよぶ。

> **【定理】**
>
> 位数 $n$ の有限群には、線形独立な群関数がちょうど $n$ 個しかない。

位数 $n$ の群 $G=\{\dots,g_i,\dots\}$ の $n$ 個の群関数 $f_i(g_j)=\delta_{ij}$；任意の $\varphi(g_i)$ は $\{f_k(g_i)\}$ で展開できる：

$$
\varphi(g_i)=\sum_{k=1}^n\varphi_kf_k(g_i)\qquad(\varphi_k=\varphi(g_k)).
$$

$\operatorname{Span}\{f_k(g_i)\mid k=1,2,\dots,n\}$ $\to$ 群関数空間 $V_G$。

$V_G$ には（群関数に対する）内積 $\langle\cdot|\cdot\rangle$ を導入できる：

$$
\langle\varphi_k|\varphi_l\rangle\equiv\frac1n\sum_{i=1}^n\varphi_k^*(g_i)\varphi_l(g_i).
$$

この内積のもとで $\{f_k(g_i)\mid k=1,\dots,n\}$ は直交するが規格化されていない：

$$
\langle f_k|f_l\rangle=\frac1n\sum_{i=1}^nf_k^*(g_i)f_l(g_i)=\frac1n\sum_{i=1}^n\delta_{ik}\delta_{il}=\frac1n\delta_{kl},
$$

したがって $\{\sqrt n\,f_k(g_i)\mid k=1,2,\dots,n\}$ $\Rightarrow$ $V_G$ の正規直交基底。

> **【群表現関数】**
>
> $A(G)$ を $G$ の表現、$A(g)$ を行列とする $\Rightarrow$ $A_{ij}(g)$ は $G$ 上の関数である。 これは群の表現（group representation）から得られるので、**群表現関数**（group representation function）とよぶ。

- $A(G)$ の次元が $S_A$ $\Rightarrow$ $S_A^2$ 個の群表現関数。

- 逆に、$g\in G$ を与えると、$S_A^2$ 個の群表現関数が $A_{ij}(g)$ の集合を与える $\Rightarrow$ $g$ の表現行列 $A(g)=\left(\begin{smallmatrix}\square&\square&\cdots&\square\\ \square&\square&\cdots&\square\\ \vdots&\vdots&\ddots&\vdots\\ \square&\square&\cdots&\square\end{smallmatrix}\right)$。

- 独立な群関数 $\to$ 群関数空間、$n$ 次元（$n$ は群の位数）。

- 独立な群表現関数 $\to$ 線形空間（群表現関数空間）を張る。

## 7　直交性定理と完全性定理

**直交性定理**（orthogonality theorem）と**完全性定理**（completeness theorem）は、非同値・既約・ユニタリな表現の行列要素の間の関係を与える。

> **【直交性定理】**
>
> 位数 $n$ の有限群が非同値な既約ユニタリ表現 $A^{(p)}(G)$ と $A^{(r)}(G)$ をもち、それらの表現の次元をそれぞれ $S_p$ と $S_r$ とすると、 $A^{(p)}(G)$ から生じる $S_p^2$ 個の群表現関数 $A^{(p)}_{\mu\nu}(g_k)$ と、$A^{(r)}(G)$ から生じる $S_r^2$ 個の群表現関数 $A^{(r)}_{\mu'\nu'}(g_k)$ は次を満たす
> 
> $$\big\langle A^{(p)}_{\mu\nu}\big|A^{(r)}_{\mu'\nu'}\big\rangle\equiv\frac1n\sum_{k=1}^nA^{(p)*}_{\mu\nu}(g_k)A^{(r)}_{\mu'\nu'}(g_k)=\frac1{S_p}\delta_{pr}\delta_{\mu\mu'}\delta_{\nu\nu'}.$$
>

> **【完全性定理】**
>
> 有限群 $G$ のすべての非同値な既約ユニタリ表現 $A^{(i)}$（$i=1,2,\dots,q$）から生じる群表現関数の集合 $\{A^{(i)}_{\mu\nu}(g_k)\mid i=1,2,\dots,q;\ \mu,\nu=1,2,\dots,S_i\}$ は群表現関数空間の完全系をなす $\iff$ 任意の群関数 $\psi(g_k)$ が $\{A^{(i)}_{\mu\nu}(g_k)\}$ の線形結合に展開できる：
> 
> $$\psi(g_k)=\sum_{i\mu\nu}C^{(i)}_{\mu\nu}A^{(i)}_{\mu\nu}(g_k).$$
>

$C^{(i)}_{\mu\nu}$ は展開係数であり、$C^{(i)}_{\mu\nu}=S_i\big\langle A^{(i)}_{\mu\nu}\big|\psi\big\rangle$。

**結論**：有限群 $G$ の非同値な既約ユニタリ表現 $A^{(i)}$（$i=1,2,\dots,q$）から生じる群表現関数の集合（すべての表現のすべての行列要素）

$$
\{\sqrt{S_i}\,A^{(i)}_{\mu\nu}(g_k)\mid i=1,2,\dots,q;\ \mu,\nu=1,2,\dots,S_i\}
$$

は群表現関数空間の正規直交基底であり、空間の次元は $\sum_iS_i^2$ である。一方、群関数空間の次元 $n$ $=$ 群の位数 $n$。

> **【Burnside の定理】**
>
> 有限群のすべての非同値な既約表現の次元の 2 乗の和 $=$ 群の位数：
> 
> $$n=\sum_iS_i^2.$$
>

これにより、有限群の非同値な既約表現の個数と次元は大きく制限される。例えば群の位数 $n<5$ $\Rightarrow$ 既約表現はすべて 1 次元である。

**幾何学的なイメージ.** 一つの群表現関数 $A^{(p)}_{\mu\nu}$ は一つのベクトルとみなせる：

- $(p;\mu,\nu)$ $\Rightarrow$ 異なるベクトル（$p$：異なる表現；$\mu,\nu$：群の表現行列の添字）；

- $(g_k)$ $\Rightarrow$ 異なる $k$ がベクトルの成分の方向。

したがって群表現関数空間は単にベクトル空間として理解できる：群表現関数の直交性定理 $\Rightarrow$ ベクトル空間の直交性定理（正規直交性）。 群の位数 $n$ $\Rightarrow$ ベクトル空間の全次元。

![図 2](/posts/group-theory-note-2/fig_2.png)

$$
\begin{array}{l|c|c}
\hline
 & \text{群表現関数空間} & \text{ベクトル空間}\\\hline
\text{ベクトル} & A^{(p)}_{\mu\nu} & \mathbf r_i\\
\text{ベクトルの成分} & A^{(p)}_{\mu\nu}(g_1),\ A^{(p)}_{\mu\nu}(g_2),\ \dots,\ A^{(p)}_{\mu\nu}(g_n) & r_{i1},\ r_{i2},\ r_{i3}\\
\text{内積の定義} & \big\langle A^{(p)}_{\mu\nu}\big|A^{(r)}_{\mu'\nu'}\big\rangle=\tfrac1n\textstyle\sum_{k=1}^nA^{(p)*}_{\mu\nu}(g_k)A^{(r)}_{\mu'\nu'}(g_k) & (\mathbf r_i|\mathbf r_j)=\textstyle\sum_{\alpha=1}^3r^*_{i\alpha}r_{j\alpha}\\
\text{正規直交性} & \big\langle A^{(p)}_{\mu\nu}\big|A^{(r)}_{\mu'\nu'}\big\rangle=\tfrac1{S_p}\delta_{pr}\delta_{\mu\mu'}\delta_{\nu\nu'} & (\mathbf r_i|\mathbf r_j)=\delta_{ij}\\
\text{正規直交基底} & \{\dots,\sqrt{S_i}\,A^{(i)}_{\mu\nu}(g_k),\dots\} & \{\dots,\mathbf e_i\equiv\mathbf r_i,\dots\}\\
\text{完全性} & \psi(g_k)=\textstyle\sum_{i\mu\nu}C^{(i)}_{\mu\nu}A^{(i)}_{\mu\nu}(g_k) & \mathbf r=\textstyle\sum_{i=1}^3r_i\mathbf e_i\\\hline
\end{array}
$$

**例 1**（$D_3$ の群表現関数）　 $D_3$ の 3 次元表現 $\to$ 1 次元の $A_1$ と 2 次元の $\Gamma$（§3）。Burnside の定理より

$$
6=1^2+2^2+x^2\ \Rightarrow\ x=1,
$$

もう一つ 1 次元表現がある：恒等表現 $S$。下の表の 6 行がそのまま 6 個の群表現関数である：

$$
\begin{array}{c|cccccc}
\hline
\text{ベクトル} & e & d & f & a & b & c\\\hline
S & 1 & 1 & 1 & 1 & 1 & 1\\[2pt]
A_1 & 1 & 1 & 1 & -1 & -1 & -1\\[3pt]
\Gamma_{11} & 1 & -\tfrac12 & -\tfrac12 & -1 & \tfrac12 & \tfrac12\\[3pt]
\Gamma_{12} & 0 & -\tfrac{\sqrt3}{2} & \tfrac{\sqrt3}{2} & 0 & \tfrac{\sqrt3}{2} & -\tfrac{\sqrt3}{2}\\[3pt]
\Gamma_{21} & 0 & \tfrac{\sqrt3}{2} & -\tfrac{\sqrt3}{2} & 0 & \tfrac{\sqrt3}{2} & -\tfrac{\sqrt3}{2}\\[3pt]
\Gamma_{22} & 1 & -\tfrac12 & -\tfrac12 & 1 & -\tfrac12 & -\tfrac12\\\hline
\end{array}
$$

各行は 6 次元空間の基底ベクトルであり、$\sqrt{S_i}$ を掛けると正規直交になる。ここでの内積は次のように定義される

$$
\frac1n\sum_{g\in G}A^{(i)*}_{\mu\nu}(g)A^{(i')}_{\mu'\nu'}(g).
$$

## 8　指標の理論

表現空間を与えても、群の表現は一意ではない：異なる基底を選べば異なる表現が得られうるし、それらは相似変換で結ばれている。 そこで、表現のうち基底によらない固有の性質を見つけたい：

$$
\operatorname{Tr}(A)=\operatorname{Tr}(XAX^{-1})\ \Rightarrow\ \text{character（指標）}.
$$

> **【指標】**
>
> $A=\{A(g_\alpha)\}$ を $G=\{g_\alpha\}$ の表現とする。表現 $A$ の**指標**（character）は
> 
> $$\chi^A=\Big\{\dots,\ \chi^A(g_\alpha)=\sum_iA_{ii}(g_\alpha),\ \dots\Big\}\qquad(\text{trace}),$$
>
> であり、$\chi^A(g_\alpha)$ を群の元 $g_\alpha$ の指標とよぶ。
>

$\chi^A:\ G\to\mathbb C\ (\mathbb R)$ は群関数である；$\mathbb C$ に値をとるとき複素指標とよぶ。

**例 1** $D_3$ の 3 つの非同値な既約表現の指標

$$
\begin{array}{c|cccccc}
 & e & d & f & a & b & c\\\hline
\chi^S & 1 & 1 & 1 & 1 & 1 & 1\\
\chi^{A_1} & 1 & 1 & 1 & -1 & -1 & -1\\
\chi^{\Gamma} & 2 & -1 & -1 & 0 & 0 & 0
\end{array}
$$

$\chi^{A_1}$ は $a,b,c$ 上で $-1$ である：空間反転が関わっている。 単位元は $e\to I$ なので、$\chi(e)$ は表現の次元を表す。

## 8.1　指標の性質

1.  群のある表現について、単位元の指標 $\to$ 次元。

2.  同値な表現（相似変換だけの違い）の指標は等しい。

3.  既約ユニタリ表現 $\to$ 指標のノルムは 1（$\langle\cdot|\cdot\rangle$ は群表現関数空間の内積）。 ユニタリ表現の直交性定理より、対角要素だけを考えると：

$$
\frac1n\sum_{k=1}^nA^{(p)*}_{ii}(g_k)A^{(p)}_{i'i'}(g_k)=\frac1{S_p}\delta_{ii'}\quad(\delta_{pp}\delta_{ii'}\delta_{ii'}=\delta_{ii'}),
$$

$i,i'$ について和 $\sum_i\sum_{i'}$ をとると：

$$
\frac1n\sum_{k=1}^n\chi^{(p)*}(g_k)\chi^{(p)}(g_k)=\frac1{S_p}\sum_i\sum_{i'}\delta_{ii'}=\frac1{S_p}S_p=1,
      \qquad\text{すなわち}\ \langle\chi^{(p)}|\chi^{(p)}\rangle=1,
$$

ここで $\langle\chi^{(p)}|\chi^{(r)}\rangle=\frac1n\sum_{k=1}^n\chi^{(p)*}(g_k)\chi^{(r)}(g_k)$（$p,r$ は異なる表現の添字；トレースをとったので次元の添字はもうない）。 この性質は表現が可約かどうかの判定条件として使える。

4.  非同値な既約ユニタリ表現の指標は直交する：第 $p$、第 $r$ の既約表現の指標は $\langle\chi^{(p)}|\chi^{(r)}\rangle=0$ を満たす。 直交性定理には $\delta_{pr}$ があるので、$\delta_{\mu\mu'}\delta_{\nu\nu'}$ の部分をトレースで消せばよい。

> **【指標の第一直交関係】**
>
> (3)(4) をあわせると $\Rightarrow$ $\langle\chi^{(p)}|\chi^{(r)}\rangle=\delta_{pr}$。

1.  可約表現の指標 $=$ それに含まれるすべての既約表現の指標の和。

*証明.* $A$ を $G$ の可約表現とすると、有限個の非同値な既約表現の行列の直和に簡約できる：

$$
A(g_k)=\bigoplus_{i=1}^q m_iA^{(i)}(g_k),\qquad g_k\in G.
$$

トレースをとれば $\chi^A(g_k)=\sum_{i=1}^q m_i\chi^{(i)}(g_k)$ が得られる。 $\square$

## 参考文献

1. 韩其智，孙洪洲．《群论》．北京：北京大学出版社，1987．
2. 阮东．群论讲义．清华大学物理系．
