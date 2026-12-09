---
title: "🙃群論ノート(3)｜指標理論、直積表現、一般化射影演算子"
date: 2022-04-16T18:19:22+08:00
draft: false
math: true
tags: ["Group Theory", "Representation Theory", "Mathematical Physics", "Handwritten Notes"]
categories: ["Physics Notes"]
---

中間試験が迫っているのに、まだ一度も講義に出ていないので、大急ぎで群論を詰め込む。and TOEFL も迫っている、どうか爆死しませんように TAT

<!--more-->

今回の内容は指標理論、直積表現、そして一般化射影演算子である。

群関数空間上に内積を定義すると、指標理論によって群表現の可約性と同値性を手軽に判定できるようになる。さらに内積を使えば、可約表現の中から最も基本的な既約「成分」を取り出すことができる。

直積表現には「直積群の表現」と「表現の直積」の二つがある。指標理論を用いると、表現の直積に含まれる基本成分、すなわちどの既約表現の直和でできているかを分離できる。

一般化射影演算子の理論は、表現空間の中で群表現をより直観的に理解するための方法といえる。すなわち、最も基本的な既約表現空間の直和が表現空間全体（群の元が作用する空間）を構成し、一般化射影演算子 $P_{ki}^{(p)}$ は表現空間内の任意のベクトルを、ある群表現 $A^{(p)}$ の特定の基底 $\psi_i^{(p)}$ に射影したうえで $\psi_k^{(p)}$ の方向へ移す。量子力学の $|k^{(p)}\rangle \langle i^{(p)}|$ と同様で、bra-ket を使うと直観的に理解しやすい。

以下がノート本体である～

**手書き原稿（PDF）：**[grouptheory_03_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/grouptheory_03/grouptheory_03_handwritten.pdf)

**LaTeX 組版版（PDF）：**[grouptheory_03_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/grouptheory_03/grouptheory_03_latex.pdf)

> 原文は知乎（中国語）に掲載：<https://zhuanlan.zhihu.com/p/499715522>

---

## 1　$D_3$ のすべての既約表現（前回の続き）

**例 1** $D_3$ の 3 次元表現　 3 次元空間における $D_3$ の表現は、1 次元表現 $A_1$ と 2 次元表現 $\Gamma$ に簡約できる。 $\sum_i S_i^2=n$ より：

$$
6=1^2+2^2+x^2\ \Rightarrow\ x=1 ,
$$

したがって 1 次元表現がもう一つあり、それが**恒等表現**（identity representation） $S$ である。

各既約表現の各行列要素を群上の関数とみなすと、6 個の群表現関数が得られる：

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

各行は 6 次元空間の一つのベクトル（6 次元空間の基底ベクトル）であり、$\sqrt{S_i}$ を掛けると正規直交になる。 ここで内積は $\frac1n\sum_{g\in G}A^{(i)*}_{\mu\nu}(g)\,A^{(i')}_{\mu'\nu'}(g)$ で定義する。

## 2　指標理論

与えられた表現空間でも、群の表現は一意ではない：基底の取り方によって異なる表現が得られ、それらは相似変換で結ばれている。 そこで、基底に依存しない表現固有の性質を見つけたい。

$$
\operatorname{Tr}(A)=\operatorname{Tr}(XAX^{-1}) ,
$$

であるから、トレースは相似変換で不変 $\Rightarrow$ **指標**（character）。

> **【指標】**
>
> $A=\{A(g_\alpha)\}$ を $G=\{g_\alpha\}$ の一つの表現とする。表現 $A$ の指標は
> 
> $$\chi^A=\Big\{\dots,\ \chi^A(g_\alpha)=\sum_i A_{ii}(g_\alpha),\ \dots\Big\},$$
>
> すなわち各表現行列のトレース（trace）であり、$\chi^A(g_\alpha)$ を群の元 $g_\alpha$ の指標という。 $\chi^A:\ G\to\mathbb C$（または $\mathbb R$）は一つの**群関数**（group function）であり、値を $\mathbb C$ にとるときは複素指標という。
>

**例 1** $D_3$ の 3 つの非同値な既約表現の指標

$$
\begin{array}{c|cccccc}
 & e & d & f & a & b & c\\ \hline
\chi^S & 1 & 1 & 1 & 1 & 1 & 1\\
\chi^{A_1} & 1 & 1 & 1 & -1 & -1 & -1\\
\chi^{\Gamma} & 2 & -1 & -1 & 0 & 0 & 0
\end{array}
$$

$\chi^{A_1}$ は $a,b,c$ で $-1$ をとる：空間反転が関わっている。第 1 列：単位元は $e\to I$ なので、そのトレースは表現の次元（dimension）を表す。

## 2.1　指標の性質

1.  群のある表現について、**単位元の指標 $=$ 表現の次元**。

2.  **同値な表現（相似変換だけ異なる）の指標は等しい**。

3.  **既約ユニタリ表現 $\Rightarrow$ 指標のノルムは 1**。ここで $\langle\cdot|\cdot\rangle$ は群表現（群関数）どうしの内積である。  
ユニタリ表現の直交性定理において、対角要素だけを考える：

$$
\frac1n\sum_{k=1}^n A^{(p)*}_{ii}(g_k)\,A^{(p)}_{i'i'}(g_k)=\frac1{S_p}\,\delta_{ii'}\qquad(\delta_{pp}\,\delta_{ii'}\,\delta_{ii'}=\delta_{ii'}) ,
$$

$i,i'$ について和 $\sum_i\sum_{i'}$ をとると：

$$
\frac1n\sum_{k=1}^n\chi^{(p)*}(g_k)\,\chi^{(p)}(g_k)=\frac1{S_p}\sum_i\sum_{i'}\delta_{ii'}=\frac1{S_p}\,S_p=1 ,
$$

すなわち $\langle\chi^{(p)}|\chi^{(p)}\rangle=1$ である。ここで

$$
\langle\chi^{(p)}|\chi^{(r)}\rangle=\frac1n\sum_{k=1}^n\chi^{(p)*}(g_k)\,\chi^{(r)}(g_k) .
$$

$p,r$ は異なる表現の添字であり、指標はすでにトレースをとっているので行列の添字をもたない（1 次元に相当）。 この性質は表現が可約かどうかの判定基準として使える。

4.  **非同値な既約ユニタリ表現の指標は直交する**：第 $p$、第 $r$ の既約表現の指標は $\langle\chi^{(p)}|\chi^{(r)}\rangle=0$ を満たす。 直交性定理には $\delta_{pr}$ があるので、$\delta_{\mu\mu'}\delta_{\nu\nu'}$ の部分についてトレースをとればよい。

> **【指標の第一直交関係】**
>
> (3)(4) をまとめると：$\langle\chi^{(p)}|\chi^{(r)}\rangle=\delta_{pr}$。

1.  **可約表現の指標 $=$ それが含むすべての既約表現の指標の和**。

*証明.* $A$ を $G$ の可約表現とすると、有限個の非同値な既約表現の行列直和に簡約できる。

$$
A(g_k)=\sum_{i=1}^{q}\oplus\, m_iA^{(i)}(g_k),\qquad g_k\in G ,
$$

$A^{(i)}$ は $G$ の第 $i$ の既約表現、$m_i$ は $A$ に含まれる $A^{(i)}$ の個数である。対角要素の和をとると $\Rightarrow$

$$
\chi^A(g_k)=\sum_{i=1}^{q}m_i\,\chi^{(i)}(g_k) .
$$

$\square$

第一直交関係より、

$$
m_i=\langle\chi^{(i)}|\chi^A\rangle=\frac1n\sum_{k=1}^n\chi^{(i)*}(g_k)\,\chi^A(g_k) ,
$$

この式から $A$ に $A^{(i)}$ がいくつ含まれるか（$m_i$ 個）がわかり、表現 $A$ の簡約が完了する。 ただし、各既約ブロックの対角線上での並び順は決まらない。

2.  **指標が等しい表現は同値である**。

    *証明.* 表現 $A,A'$ が同じ指標をもつならば、$m_i=\langle\chi^{(i)}|\chi^A\rangle=\frac1n\sum_k\chi^{(i)*}(g_k)\chi^A(g_k)$ から求めた $m_i$、$m_i'$ は等しい $\Rightarrow$ 簡約結果も（対角線上の並び順を除いて）同じであり、したがって $A,A'$ は同値である。 $\square$

> **【同値性の判定基準（(2)+(6)）】**
>
> 二つの表現が同値 $\iff$ 指標が等しい。

1.  **可約表現の指標のノルムは 1 より大きい**。可約 $\Rightarrow$ 対角線上に少なくとも 2 つの既約表現 $A^{(p)}$、$A^{(q)}$ がある： 両者が同値なら $m_p=2$、非同値なら $m_p=m_q=1$。したがって $\chi^A(g_k)=\sum_{i=1}^q m_i\chi^{(i)}(g_k)$ より、

$$
\langle\chi^A|\chi^A\rangle=\sum_{i,j}m_im_j\langle\chi^{(i)}|\chi^{(j)}\rangle=\sum_{i,j}m_im_j\,\delta_{ij}=\sum_i m_i^2>1 .
$$

2.  **同じ類の元の指標は等しい**。

*証明.* $\forall g\in G$ に対し、$g$ と同じ類に属する元の集合は $\{hgh^{-1}\mid h\in G\}$ である。

$$
\begin{aligned}
      \chi^A(hgh^{-1})&=\sum_i A_{ii}(hgh^{-1})=\sum_{ijk}A_{ij}(h)A_{jk}(g)A_{ki}(h^{-1})\\
      &=\sum_{ijk}A_{ki}(h^{-1})A_{ij}(h)A_{jk}(g)=\sum_{jk}\delta_{kj}A_{jk}(g)=\sum_j A_{jj}(g)=\chi^A(g).
      \end{aligned}
$$

$\square$

性質 (8) があるので、指標については**類関数**（class function）の概念を導入すると便利である： 群関数が $f(K_i)=f(g_i)$ を満たす、すなわち類の上で一定値をとるとき、これを類関数という。ここで $K_i$ は $G$ において $g_i$ を含む類であり、 $K_i=\{hg_ih^{-1}\mid h\in G\}$；したがって $f(K_i)$ は類の上で定義された関数である。

類関数の性質を用いると、指標の第一直交関係は次のように書ける。

$$
\frac1n\sum_{i=1}^{q}n_i\,\chi^{(p)*}(K_i)\,\chi^{(r)}(K_i)=\delta_{pr},
$$

$q$ は類の総数、$n_i$ は類 $K_i$ に含まれる元の個数である。

1.  **指標の第二直交関係**

> **【指標の第二直交関係】**
> 
> $$\frac{n_i}{n}\sum_{p=1}^{q}\chi^{(p)*}(K_i)\,\chi^{(p)}(K_{i'})=\delta_{ii'} .$$
>

## 3　完全性定理

> **【完全性定理】**
>
> すべての非同値な既約ユニタリ表現の指標の集合 $\{\chi^{(i)}(K_j)\}$ は、類関数空間において完全である。

$\{\chi^{(i)}(K_j)\}$ は類関数空間の完全基底として使え、任意の類関数はこの基底で線形展開できる：

$$
f(K_j)=\sum_i c_i\,\chi^{(i)}(K_j) .
$$

一つの既約表現 $\Rightarrow$ 一つの類関数、したがって

- すべての非同値な既約表現の数 $=$ 類関数の基底の数；

- 完全な類関数基底の数 $=$ 類の数。

> **【表現の数の定理】**
>
> 有限群について：非同値な既約表現の数 $=$ 類の数。

これで Burnside の定理における和の項数の問題が解決する：有限群のすべての非同値な既約表現の次元の二乗和 $=$ 群の位数、

$$
n=\sum_i S_i^2 .
$$

**ベクトル空間の観点.** 群 $G$ が $q$ 個の類 $K_j$ と $q'$ 個の非同値な既約ユニタリ表現 $A^{(i)}$ をもつとする。指標の第一・第二直交関係から、2 つのベクトル空間が得られる：

1.  「$K$ 空間」：ベクトルは $\chi^{(i)}$ で、既約表現の添字 $i$ で異なるベクトルを区別し、独立なベクトルは $q'$ 個ある； $\chi^{(i)}$ の成分は $\chi^{(i)}(K_j)$ で、成分の数は $q$ $\Rightarrow$ $q'\le q$。

2.  「$p$ 空間」：ベクトルは $\chi(K_j)$ で、$K_j$ で異なるベクトルを区別し、独立なベクトルは $q$ 個ある； $\chi(K_j)$ の成分は $\chi^{(i)}(K_j)$ $\Rightarrow$ $q'\ge q$。

したがって $q=q'$ である。

## 4　指標の使い道

- 性質 (6)：指標が同じ表現は同値 $\iff$ 群表現が同値かどうかを判定する。

- 性質 (3)：既約ユニタリ $\Rightarrow$ 指標のノルムは 1；性質 (7)：可約 $\Rightarrow$ 指標のノルム $>1$。 両者を合わせると $\Rightarrow$ 表現が可約かどうかを判定できる。

- 既約ユニタリ表現の指標と表現 $A$ の内積 $\langle\chi^{(i)}|\chi^A\rangle=m_i$ をとる $\Rightarrow$ 表現の簡約に使う。

## 5　指標表

指標の正規直交性をわかりやすく表すために表（正方形の表）に並べたものを**指標表**（character table）という：

$$
\begin{array}{c|ccccc}
 & K_1=\{e\} & K_2 & K_3 & \cdots & K_q\\ \hline
\Gamma^{(1)}\equiv S & 1 & 1 & 1 & \cdots & 1\\
\Gamma^{(2)} & S_2 & \chi^{(2)}(K_2) & \chi^{(2)}(K_3) & \cdots & \chi^{(2)}(K_q)\\
\vdots & \vdots & \vdots & \vdots & & \vdots\\
\Gamma^{(q')} & S_q & \chi^{(q')}(K_2) & \chi^{(q')}(K_3) & \cdots & \chi^{(q')}(K_q)
\end{array}
$$

第 1 列の $S_i$ は $\Gamma^{(i)}$ の次元である。指標の第一・第二直交関係により、行どうし、列どうしはいずれも（対応する重みつきで）正規直交している。

**例 1** $D_3$ の指標表　 $D_3$ には 3 つの非同値な既約表現 $S$（恒等）、$A_1$（parity）、$\Gamma$ がある； 3 つの類は $K_1=\{e\}$，$K_2=\{d,f\}$，$K_3=\{a,b,c\}$。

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

- 行：各列にそれぞれ $\sqrt{\text{類の元の数}}=\sqrt1,\sqrt2,\sqrt3$ を掛けると直交する。

- 列：何もしなくてもそのまま直交するが、ノルムは $n_i/n$ で規格化される（列のノルムの二乗はそれぞれ $6,3,2=n/n_i$）。

**指標表の性質の検証.** Review：内積の定義

$$
\langle A^{(p)}_{\mu\nu}|A^{(r)}_{\mu'\nu'}\rangle=\frac1n\sum_{k=1}^nA^{(p)*}_{\mu\nu}(g_k)\,A^{(r)}_{\mu'\nu'}(g_k),
$$

本質的には群関数空間上の内積である。

行ベクトルの正規直交性：

$$
\begin{aligned}
\langle\chi^{A_1}|\chi^{\Gamma}\rangle&=\frac1n\sum_{i=1}^3n_i\,\chi^{A_1*}(K_i)\,\chi^{\Gamma}(K_i)=\frac16\big(1\times1\times2+2\times1\times(-1)+3\times(-1)\times0\big)=0,\\
\langle\chi^{\Gamma}|\chi^{\Gamma}\rangle&=\frac1n\sum_{i=1}^3n_i\,\chi^{\Gamma*}(K_i)\,\chi^{\Gamma}(K_i)=\frac16\big(1\times2\times2+2\times(-1)\times(-1)+3\times0\times0\big)=1 .
\end{aligned}
$$

列ベクトルの正規直交性（和は $i=S,A_1,\Gamma$ にわたる）：

$$
\begin{aligned}
\langle K_2|K_3\rangle&=\frac{n_2}{n}\sum_{i}\chi^{(i)*}(K_2)\,\chi^{(i)}(K_3)=\frac26\big(1\times1+1\times(-1)+(-1)\times0\big)=0,\\
\langle K_2|K_2\rangle&=\frac{n_2}{n}\sum_{i}\chi^{(i)*}(K_2)\,\chi^{(i)}(K_2)=\frac26\big(1\times1+1\times1+(-1)\times(-1)\big)=1 .
\end{aligned}
$$

最後の式では括弧内の 3 項の和が 3 で、$\frac26$ を掛けると 1 になる。

## 6　群のすべての非同値な既約表現を求める

**例 1** 群 $D_3$ のすべての非同値な既約表現を求める　

1.  **乗積表を与える**（行の元を列の元に左から掛ける）：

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

（原稿には教科書の「表 1.2 $D_3$ の乗積表」が貼り付けてある。）

2.  **生成元を探す**（解析を簡単にする）：$D_3$ には 2 つの生成元 $a,b$ があり、

$$
a^2=b^2=(ab)^3=(ba)^3=e,\qquad c=bab,\quad d=ab,\quad f=ba .
$$

本稿の乗積表は $d=ab$、$f=ba$ と整合しており、§1 の 2 次元表現行列（行列の積による）とも整合している。

3.  **類を探す**（表現の個数を決める）：$D_3$ には 3 つの類 $K_1=\{e\}$，$K_2=\{d,f\}$，$K_3=\{a,b,c\}$ があるので、非同値な既約表現は 3 つある。

4.  **Burnside の定理で既約表現の次元を決める**（表現の次元を決める）：$S_1^2+S_2^2+S_3^2=6$ より $S_1=1$，$S_2=1$，$S_3=2$。

5.  **定義関係を使って表現を求める**（第 (2) 段階の生成元と関係式を用いる）。 まず 1 次元既約表現を求める。$a,b$ を数（1 次元行列）とみなすと：

$$
a^2=b^2=(ab)^3=1\ \Rightarrow\ ab=1,\quad a,b=\pm1\ \Rightarrow\ \begin{cases}a=1\\ b=1\end{cases}\ \text{または}\ \begin{cases}a=-1\\ b=-1\end{cases},
$$

これが 2 つの 1 次元表現である。次に 2 次元表現を求める。$e,a,b$ を 2 次元正方行列とする：

$$
e=\begin{pmatrix}1&0\\0&1\end{pmatrix},\quad a=\begin{pmatrix}a_{11}&0\\0&a_{22}\end{pmatrix},\quad b=\begin{pmatrix}b_{11}&b_{12}\\ b_{21}&b_{22}\end{pmatrix},
$$

$$
a^2=b^2=(ab)^3=1\ \Rightarrow\ a=\begin{pmatrix}1&0\\0&-1\end{pmatrix},\quad b=\frac12\begin{pmatrix}-1&\sqrt3\\ \sqrt3&1\end{pmatrix},
$$

さらにそこから他の群の元の表現を生成する。

こうして $D_3$ の 3 つの非同値な既約表現が得られる。

**Summary：群表現を求める 3 つの方法.**

1.  「具体的な操作としての意味をもつ」群の場合：群の元が作用する空間を選び、基底を一組選ぶ；群の元を基底に作用させて new basis をつくり、 new basis を元の basis で線形展開する $\longrightarrow$ 展開係数がそのまま行列要素になる。

2.  「抽象的な」群（乗積表だけがわかっている）の場合： (i) 乗積表 $\Rightarrow$ (ii) 生成元と関係式（計算手順を簡略化）$\Rightarrow$ (iii) 類の個数 $\Rightarrow$ 既約ユニタリ表現の個数 $\Rightarrow$ (iv) Burnside の定理 $\sum S_i^2=n$ で次元 $S_i$ を決める $\Rightarrow$ (v) 関係式を使って生成元に対応する表現を解き、残りの元を復元する。  
    この方法からわかるように、有限群のすべての非同値な既約表現は群の乗積表（群構造）によって完全に決まる。

3.  **正則表現**（regular representation）（self-study）。

## 7　群表現の直積

> **【表現の直積】**
>
> $A=\{A(g_i)\}$、$B=\{B(g_i)\}$ を群 $G=\{g_i\}$ の 2 つの表現とすると、その直積
> 
> $$A\otimes B=\{A(g_i)\otimes B(g_i)\}$$
>
> も群 $G$ の一つの表現である：$g_i\to[A\otimes B](g_i)\equiv A(g_i)\otimes B(g_i)$。
>

積を保つ：

$$
\begin{aligned}
A(g_ig_j)\otimes B(g_ig_j)&=[A(g_i)A(g_j)]\otimes[B(g_i)B(g_j)]\\
&=[A(g_i)\otimes B(g_i)]\cdot[A(g_j)\otimes B(g_j)] .
\end{aligned}
$$

指標：$\chi^{A\otimes B}=\chi^A\chi^B$。なぜなら $\operatorname{Tr}[A\otimes B]=(\operatorname{Tr}A)(\operatorname{Tr}B)$ だからである。

**表現の直積の分解.**

> **【Clebsch–Gordan 展開】**
> 
> $$A^{(i)}(g)\otimes A^{(j)}(g)=\sum_k\oplus\, a_{ijk}\,A^{(k)}(g),\qquad g\in G ,$$
>
> $a_{ijk}$ は、$A^{(k)}$ が $A^{(i)}\otimes A^{(j)}$ の中に現れる回数であり、**簡約係数**（reduction coefficient）という。
>

指標を使えば係数を分離できる：

$$
\begin{aligned}
a_{ijk}=\langle\chi^{(k)}|\chi^{(i)\otimes(j)}\rangle
&=\frac1n\sum_{l=1}^n\chi^{(k)*}(g_l)\,\chi^{(i)\otimes(j)}(g_l)
=\frac1n\sum_{l=1}^n\chi^{(k)*}(g_l)\,\chi^{(i)}(g_l)\,\chi^{(j)}(g_l)\\
&=\frac1n\sum_{l=1}^q n_l\,\chi^{(k)*}(K_l)\,\chi^{(i)}(K_l)\,\chi^{(j)}(K_l) \qquad\text{（類を用いる。$n_l$ は $K_l$ の元の個数）}.
\end{aligned}
$$

## 7.1　表現空間の観点

群の元を具体的な「物理的」空間に作用させる。 群 $G$ の 2 つの既約表現 $A^{(p)}$ と $A^{(r)}$ を担う基底をそれぞれ $\{\psi_i\mid i=1,2,\dots,S_p\}$ と $\{\varphi_\alpha\mid\alpha=1,2,\dots,S_r\}$ とする （元を基底に作用させ、元の基底で展開すれば表現行列の係数が得られる）。次のものを構成する。

$$
\{\Phi_{i\alpha}\equiv\psi_i\varphi_\alpha\mid i=1,2,\dots,S_p;\ \alpha=1,2,\dots,S_r\},\qquad\text{次元は }S_p\times S_r .
$$

$g\in G$ を新しい基底 $\{\Phi_{i\alpha}\}$ に作用させる：

$$
g(\dots,\Phi_{i\alpha},\dots)=(\dots,\Phi_{i\alpha},\dots)\big(A^{(p)}(g)\otimes A^{(r)}(g)\big).
$$

成分で書くと：

$$
\begin{aligned}
g\,\Phi_{i\alpha}&=\sum_{j=1}^{S_p}\sum_{\beta=1}^{S_r}\big[A^{(p)}(g)\otimes A^{(r)}(g)\big]_{j\beta,\,i\alpha}\,\Phi_{j\beta}
=\sum_{j=1}^{S_p}\sum_{\beta=1}^{S_r}\psi_j\big(A^{(p)}(g)\big)_{ji}\ \varphi_\beta\big(A^{(r)}(g)\big)_{\beta\alpha}\\
&=(g\psi_i)(g\varphi_\alpha),
\end{aligned}
$$

すなわち群の元が 2 つの表現空間の基底に同時に作用する。

**表現の直積の簡約.** $A^{(p)}\otimes A^{(r)}$ から $A^{(k)}$ を簡約して取り出したい：$A^{(k)}$ を担う基底は $\{\Phi_{i\alpha}\}$ の線形結合で与えられる。

$$
\psi^{(k),t}_m=\sum_{i\alpha}C^{(k),t}_{m,\,i\alpha}\,\Phi_{i\alpha}=\sum_{i\alpha}C^{(k),t}_{m,\,i\alpha}\,\psi_i\varphi_\alpha ,
$$

$m=1,2,\dots,S_k$ は基底成分のラベル、$C$ は線形結合の係数；$t=1,\dots,t_k$ で、$t_k$ は簡約において $A^{(k)}$ が現れる個数（すなわち $a_{prk}$）である。 $A^{(k)}$ が 1 回しか現れない（$a_{prk}=1$）ならラベル $t$ は不要である。 さらに、すべての簡約係数が $\le1$ ならば**単純可約**（simple reducibility）という。

次元の関係：

$$
\sum_k t_kS_k=S_p\times S_r .
$$

**例 1** $D_3$ の既約表現 $S,A_1,\Gamma$ の直積

$$
S\otimes A_1=A_1,\qquad S\otimes\Gamma=\Gamma,\qquad A_1\otimes\Gamma=\Gamma,\qquad \Gamma\otimes\Gamma=S\oplus A_1\oplus\Gamma ,
$$

最初の 2 式：どんな表現も恒等表現との直積 $=$ その表現自身。 各表現の指標と直積の指標の内積をとれば、含まれる既約表現が求まる：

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

3 つの係数はすべて 1 であり、$\chi^{\Gamma\otimes\Gamma}=(4,1,0)=\chi^S+\chi^{A_1}+\chi^{\Gamma}$ と整合する。

**例 2** $A^{(p)}\otimes A^{(r)*}$ に恒等表現が現れる回数　 $n$ 次の有限群の既約表現 $A^{(p)}$ と、別の既約表現 $A^{(r)}$ の複素共役 $A^{(r)*}$ との直積をとり、その中に $S$ が現れる回数を求める。 共役表現の指標は $\chi^*$ であり、また $\chi^S(g_k)=1$：

$$
\begin{aligned}
a_{pr^*,S}=\langle\chi^S|\chi^{(p)\otimes(r^*)}\rangle&=\frac1n\sum_{k=1}^n\chi^{S*}(g_k)\,\chi^{(p)}(g_k)\,[\chi^{(r)}(g_k)]^*\\
&=\frac1n\sum_{k=1}^n\chi^{(p)}(g_k)\,[\chi^{(r)}(g_k)]^*=\langle\chi^{(r)}|\chi^{(p)}\rangle=\delta_{rp}.
\end{aligned}
$$

$\Rightarrow$ 互いに共役な 2 つの表現の直積をとるときに限り恒等表現が現れ、しかも 1 回だけ現れる。

## 8　直積群の表現

$G_1=\{g_{1\alpha}\}$ と $G_2=\{g_{2\beta}\}$ の直積群は

$$
G=G_1\otimes G_2=\{g_{\alpha\beta}\equiv g_{1\alpha}g_{2\beta}\},
$$

であり、$G_1,G_2$ は $G=G_1\otimes G_2$ の不変部分群である。

> **【直積群の表現】**
>
> $A(G_1)=\{A(g_{1\alpha})\}$、$B(G_2)=\{B(g_{2\beta})\}$ をそれぞれ $G_1$、$G_2$ の表現とすると、群表現の直積
> 
> $$C(G)=A(G_1)\otimes B(G_2)=\{A(g_{1\alpha})\otimes B(g_{2\beta})\}\equiv\{C(g_{\alpha\beta})\}$$
>
> は群 $G$ の表現である（積を保つ）。
>

*証明.* 群 $G$ の元は、二つの直積因子の元の積として一意に書ける：$g_{\alpha\beta}\doteq g_{1\alpha}g_{2\beta}$，$g_{\alpha'\beta'}\doteq g_{1\alpha'}g_{2\beta'}$。 したがって対応 $g_{\alpha\beta}\to C(g_{\alpha\beta})=A(g_{1\alpha})\otimes B(g_{2\beta})$ がある。積を保つことを示す（$G_1$、$G_2$ の元が可換であることを用いる）：

$$
\begin{aligned}
C(g_{\alpha\beta}g_{\alpha'\beta'})&=A(g_{1\alpha}g_{1\alpha'})\otimes B(g_{2\beta}g_{2\beta'})
=[A(g_{1\alpha})\cdot A(g_{1\alpha'})]\otimes[B(g_{2\beta})\cdot B(g_{2\beta'})]\\
&=[A(g_{1\alpha})\otimes B(g_{2\beta})]\cdot[A(g_{1\alpha'})\otimes B(g_{2\beta'})]=C(g_{\alpha\beta})\cdot C(g_{\alpha'\beta'}).
\end{aligned}
$$

$\square$

指標：$\chi^{A\otimes B}(g_{\alpha\beta})=\chi^A(g_{1\alpha})\,\chi^B(g_{2\beta})$。

> **【結論】**
>
> 1.  二つの直積因子の表現がともに既約ならば、直積群の表現も既約である；どちらか一方の直積因子の表現が可約ならば、直積群の表現は可約（reducible）である。
>
> 2.  直積群の類の数 $=$ 直積因子の類の数の積。

\(1\) の証明：指標のノルムを計算する（既約 $\iff$ ノルムが 1）と、$\langle\chi^C|\chi^C\rangle=\langle\chi^A|\chi^A\rangle\,\langle\chi^B|\chi^B\rangle$。 (2) について、類の数 $=$ 既約表現の数なので、直積群の既約表現は直積因子の既約表現によって完全に決まる。

**逆の結論.**

1.  直積群の既約表現 $=$ 直積因子の既約表現の直積 $\Rightarrow$ 直積因子の既約表現から直積群の既約表現を生成すればよい！

2.  直積群の表現 $=\oplus$ 直積群の既約表現 $=\oplus$（直積因子の既約表現の直積）。

## 8.1　表現空間の観点

$A(G_1)$、$B(G_2)$ の基底をそれぞれ $\{\varphi_i\mid i=1,2,\dots,S_1\}$、$\{\psi_j\mid j=1,2,\dots,S_2\}$ とすると $\Rightarrow$ $C(G)=A(G_1)\otimes B(G_2)$ の基底は

$$
\{\Theta_{ij}\equiv\varphi_i\psi_j\mid i=1,2,\dots,S_1;\ j=1,2,\dots,S_2\}.
$$

$g_{\alpha\beta}\in G$ を $\Theta_{ij}$ に作用させる：

$$
\begin{aligned}
g_{\alpha\beta}\Theta_{ij}&=\sum_{k,l}^{S_1,S_2}C_{kl,ij}(g_{\alpha\beta})\,\Theta_{kl}
=\sum_{k,l}^{S_1,S_2}\big[A_{ki}(g_{1\alpha})B_{lj}(g_{2\beta})\big]\varphi_k\psi_l\\
&=\sum_{k,l}^{S_1,S_2}\big(\varphi_kA_{ki}(g_{1\alpha})\big)\big(\psi_lB_{lj}(g_{2\beta})\big)
=(g_{1\alpha}\varphi_i)(g_{2\beta}\psi_j),
\end{aligned}
$$

すなわち $g_{\alpha\beta}$ は $g_{1\alpha}$、$g_{2\beta}$ に分かれ、二つの直積因子の元がそれぞれの表現空間の基底成分に作用する。

**例 1** 2 つの 2 次群の直積　 $G_1=\{a,\ a^2=e\}$，$G_2=\{b,\ b^2=e'\}$ はそれぞれ 2 つの 1 次元既約表現をもつ： $S_1,S_2$（恒等表現）と $A_1,A_2$（nontrivial な 1 次元表現）。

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

直積群 $G=G_1\otimes G_2=\{ee',\ eb,\ ae',\ ab\}$ は $4=1^2+1^2+1^2+1^2$ より 4 つの既約表現をもつ。 $G_1,G_2$ の既約表現を使って $G$ の既約表現を構成できる（すべて 1 次元表現なので、行列要素 $=$ 指標）：

$$
\begin{array}{c|cccc|c}
G_1\otimes G_2 & ee' & eb & ae' & ab & \\ \hline
S=S_1\otimes S_2 & 1 & 1 & 1 & 1 & \chi^{(S)}\\
A=S_1\otimes A_2 & 1 & -1 & 1 & -1 & \chi^{(A)}\\
A'=A_1\otimes S_2 & 1 & 1 & -1 & -1 & \chi^{(A')}\\
A''=A_1\otimes A_2 & 1 & -1 & -1 & 1 & \chi^{(A'')}
\end{array}
$$

## 9　一般化射影演算子

可約表現 $\Rightarrow$ 既約表現の直和。表現空間の観点では、可約表現空間を既約表現空間の和に「分ける」ことであり、両者は一つの変換だけ異なる：

![図 1](/posts/group-theory-note-3/fig_1.png)

**Q**：可約表現を担う基底から、既約表現を担う基底をどうやって取り出すか？ **A**：**一般化射影演算子**（generalized projection operator, GPO）。 射影演算子 $|i\rangle\langle i|$ $\Rightarrow$ 一般化：$|i\rangle\langle j|$。

$T_g$ を $g$ が誘導する座標空間上の変換とし、$\psi^{(p)}_i$ を $A^{(p)}$ を担う基底とする：

$$
T_g\,\psi^{(p)}_i=\sum_jA^{(p)}_{ji}(g)\,\psi^{(p)}_j .
$$

両辺に $\sum_gA^{(r)*}_{kl}(g)$ を掛けると、直交性定理より：

$$
\begin{aligned}
\sum_gA^{(r)*}_{kl}(g)\,T_g\,\psi^{(p)}_i&=\sum_{g,j}A^{(r)*}_{kl}(g)\,A^{(p)}_{ji}(g)\,\psi^{(p)}_j
=\sum_j\frac{n}{S_p}\,\delta_{rp}\,\delta_{kj}\,\delta_{li}\,\psi^{(p)}_j\\
&=\frac{n}{S_p}\,\delta_{rp}\,\delta_{li}\,\psi^{(p)}_k .
\end{aligned}
$$

> **【一般化射影演算子】**
>
> 次のようにおく：
> 
> $$P^{(r)}_{kl}\equiv\frac{S_r}{n}\sum_gA^{(r)*}_{kl}(g)\,T_g ,$$
>
> すると
> 
> $$P^{(r)}_{kl}\,\psi^{(p)}_i=\delta_{rp}\,\delta_{li}\,\psi^{(p)}_k .$$
>
> $P^{(p)}_{kl}$ を $A^{(p)}$ に付随する一般化射影演算子（GPO）、または**移行演算子**（transfer operator）という。
>

$\big(|k\rangle\langle l|\big)|i^{(p)}\rangle$ との類推：$P_{kl}$ を $|k\rangle\langle l|$ とみなせばよい。 右辺が $\neq0$ ならば、$P^{(r)}_{kl}$ は第 $i$ の基底成分 $\psi^{(p)}_i$ を同じ表現の別の基底成分 $\psi^{(p)}_k$ に移す。

$S_p$ 次元の既約表現 $\Rightarrow$ $S_p^2$ 個の一般化射影演算子；$n=\sum_pS_p^2$ $\Rightarrow$ $n$ 次の有限群には $n$ 個の GPO がある：

$$
\{P^{(i)}_{mn}\mid i=1,2,\dots,q;\ m,n=1,\dots,S_i\},
$$

$q$ は既約表現の個数 $=$ 類の個数、$S_i$ は次元である。

## 9.1　性質

以下では $P^{(r)}_{kl}\psi^{(p)}_i=\delta_{rp}\delta_{li}\psi^{(p)}_k$ を繰り返し用いる。

1.  $(P^{(p)}_{kl}\Phi|\Psi)=(\Phi|P^{(p)}_{lk}\Psi)$，$\forall\,\Phi,\Psi\in V$。  
$\Phi=\psi^{(r)}_i$，$\Psi=\psi^{(r)}_j$ とおくと：

$$
\begin{aligned}
      (P^{(p)}_{kl}\psi^{(r)}_i|\psi^{(r)}_j)&=\delta_{pr}\delta_{li}\,(\psi^{(r)}_k|\psi^{(r)}_j)=\delta_{pr}\delta_{li}\delta_{kj}\\
      &=(\psi^{(r)}_i|P^{(p)}_{lk}\psi^{(r)}_j)=(\psi^{(r)}_i|\,\delta_{pr}\delta_{kj}\,\psi^{(r)}_l) .
      \end{aligned}
$$

任意の $\Phi,\Psi\in V$ については線形結合をとればよい。

$P^{(p)}_k\equiv P^{(p)}_{kk}$（$|k\rangle\langle k|$ とみなす）とおくと $(P^{(p)}_k\Phi|\Psi)=(\Phi|P^{(p)}_k\Psi)$ となり、$P^{(p)}_k$ は Hermitian である。

2.  $P^{(p)}_{kl}P^{(r)}_{st}=\delta_{pr}\,\delta_{ls}\,P^{(p)}_{kt}$（$|k\rangle\langle l|s\rangle\langle t|$ とみなす）。 特に $P^{(p)}_kP^{(r)}_s=\delta_{pr}\delta_{ks}P^{(p)}_k$ であり、

$$
\big(P^{(p)}_k\big)^2=P^{(p)}_k ,
$$

すなわち**冪等演算子**（idempotent operator）であり、これは射影演算子の性質である。$P^{(p)}_{kl}$ は $P^{(p)}_k$ の一般化なので、一般化射影演算子と呼ばれる。

3.  $P^{(p)}_{kl}$ は $A^{(p)}$ 以外の表現の基底に作用するとすべて 0 になる。

4.  表現空間 $V$ の任意の関数は、すべての既約表現を担う関数基底で線形展開できる：

$$
\Psi=\sum_{i=1}^q\sum_{j=1}^{S_i}c_{ij}\,\psi^{(i)}_j ,
$$

$c_{ij}$ は $\Psi$ の、$A^{(i)}$ 表現における基底 $\psi^{(i)}_j$ 上の成分であり、一般化射影演算子を使って求められる：

$$
P^{(p)}_{kl}\Psi=c_{p,l}\,\psi^{(p)}_k,\qquad P^{(p)}_k\Psi=c_{p,k}\,\psi^{(p)}_k .
$$

## 9.2　表現空間の簡約

1.  $V$ の基底を $\{\phi_i\mid i=1,2,3,\dots,S\}$ とし、$\Psi=\sum_i\phi_i$ をとる。

2.  $\{P^{(p)}_k\mid k=1,2,\dots,S_p\}$ から $P^{(p)}_1$ を選んで $\Psi$ に作用させる。$P^{(p)}_1\Psi=0$ ならば他の一般化射影演算子を使う：$P^{(p)}_{n_0}\Psi=\psi^{(p)}_{n_0}$； すべて 0 ならば、より一般的な $\Psi=\sum_ic_i\phi_i$ を構成する。

3.  $P^{(p)}_{n\,n_0}$（$n\neq n_0$）を $\psi^{(p)}_{n_0}$ に作用させれば、残りの $S_p-1$ 個の基底成分が得られる。

**注意.**

1.  $S_p$ 個の GPO $\{P^{(p)}_k\mid k=1,\dots,S_p\}$ から得られる $\{P^{(p)}_k\Psi\mid k=1,\dots,S_p\}$ は規格化されているとは限らないが、直交はしている； また $\{P^{(p)}_k\Psi\}$ がその表現を担う基底であるとは限らない。

2.  $A=\sum_i\oplus\,c_iA^{(i)}$ のとき、簡約が一意になるのは $c_i\le1$ の場合に限る。

## 9.3　第二種射影演算子

> **【第二種射影演算子】**
> 
> $$P^{(p)}=\sum_kP^{(p)}_k=\frac{S_p}{n}\sum_g\chi^{(p)*}(g)\,T_g ,$$
>
> これは $\sum_k|k^{(p)}\rangle\langle k^{(p)}|$ に相当し、指標だけを用いて $A^{(p)}$ 表現の部分を直接分離できる。
>

## 参考文献

1. 韩其智，孙洪洲．《群论》．北京：北京大学出版社，1987．
2. 阮东．群论讲义．清华大学物理系．
