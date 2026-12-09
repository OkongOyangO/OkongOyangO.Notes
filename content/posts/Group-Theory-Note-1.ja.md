---
title: "😎群論ノート(1)｜部分群、剰余類、共役類、不変部分群、商群、同型、準同型"
date: 2022-03-19T14:57:09+08:00
draft: false
math: true
tags: ["Group Theory", "Representation Theory", "Mathematical Physics", "Handwritten Notes"]
categories: ["Physics Notes"]
---

群論を知らないあなたは、どれほど強くても、所詮は見かけ倒しである。

<!--more-->

![](/posts/group-theory-note-1/intro_2.jpg)

要旨：再配列定理から出発し、部分群と生成元、剰余類と Lagrange の定理、共役類、不変部分群と商群、同型と準同型、そして群の直積を順に整理する。D₃、S₃ などを例として用いる。

**手書き原稿（PDF）：**[grouptheory_01_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/grouptheory_01/grouptheory_01_handwritten.pdf)

**LaTeX 組版版（PDF）：**[grouptheory_01_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/grouptheory_01/grouptheory_01_latex.pdf)

> 原文は知乎（中国語）に掲載：<https://zhuanlan.zhihu.com/p/483721764>

---

## 1　再配列定理

> **【再配列定理】**
>
> $\forall\,u\in G$ に対し、$G$ の各元は $g_iu$（または $ug_i$）の形に一意的に書ける（$g_i\in G$）。さらに $g_i\neq g_j \Rightarrow g_iu\neq g_ju$ である。すなわち
> 
> $$uG=G,\qquad Gu=G,$$
>
> 群の元を左または右から掛けても、群の元が並べ替えられるだけである。
>

*証明.*

1.  存在性：$\forall f\in G$ について、$f=fe=(fu^{-1})u=gu$、ここで $g=fu^{-1}\in G$。

2.  重複しないこと：$g_i\neq g_j$ でありながら $g_iu=g_ju$ とすると、右から $u^{-1}$ を掛けて $g_i=g_j$ となり矛盾する。

$\square$

## 2　乗積表

$G=\{e,g_1,g_2,\dots,g_n\}$ とする。**乗積表**（multiplication table）の第 $u$ 行は $u$ を各列の元に左から掛けたもの、第 $u$ 列は $u$ を各行の元に右から掛けたものである。再配列定理により、各行・各列はいずれも $G$ の並べ替えになっている。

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

無限群では乗積表を書き下せないが、再配列の性質はやはり成り立つ。

## 3　群の例

**例 1**（自明な群）　 元が $e$ ひとつだけの群。

**例 2**（位数 2 の群）　 乗法の構造は一通りしかなく、$\tilde{\mathbb Z}_2$ と記す。2 つの実現：

- $\{e,I\}$、$e$ は恒等変換、$I$ は空間反転；

- mod 2 の加法 $\{0,1\}$。一般に mod $n$ の加法は $a\oplus b=\begin{cases}a+b,& a+b< n\\ a+b-n,& a+b\ge n\end{cases}$ で定義され、その集合を $\mathbb Z_n$、群を $\tilde{\mathbb Z}_n$ と記す。

$$
\begin{array}{c|cc} & e & I\\\hline e&e&I\\ I&I&e\end{array}
\qquad\qquad
\begin{array}{c|cc} \oplus & 0 & 1\\\hline 0&0&1\\ 1&1&0\end{array}
$$

**例 3** $(\mathbb Z,+)$　 $\tilde{\mathbb Z}$ と記し、Abel 離散群である。群の 4 条件を一つずつ確かめる：

1.  **閉包性**（closure）：$\forall a,b\in\mathbb Z$、$a+b\in\mathbb Z$；

2.  **結合法則**（associativity）：$(a+b)+c=a+(b+c)$；

3.  **単位元**（identity element）：$0\in\mathbb Z$、$0+a=a+0=a$；

4.  **逆元**（inverse）：$\forall a\in\mathbb Z$、$-a\in\mathbb Z$、$(-a)+a=a+(-a)=0$。

同様に $\tilde{\mathbb R}$、$\tilde{\mathbb C}$ もある。

**例 4** $(\mathbb R^3,\ \text{ベクトル加法})$　 任意の $n$ 次元線形空間のベクトル加法に一般化できる。

**例 5** 一般線形群　 $n$ 次の正則な複素正方行列は行列の積について群をなし、$GL(n,\mathbb C)$（complex matrix group）と記す。$n\ge2$ のとき $GL(n,\mathbb C)$ は非 Abel 連続群である。そのうち $\det=1$ の行列全体は $SL(n,\mathbb C)$ をなす（§4 例 3 を参照）。

**例 6** 置換群　 1, 2, 3 の 3 つの対象の置換は全部で 6 通りある：

$$
P_1=\left(\begin{smallmatrix}1&2&3\\1&2&3\end{smallmatrix}\right),\ P_2=\left(\begin{smallmatrix}1&2&3\\2&1&3\end{smallmatrix}\right),\ P_3=\left(\begin{smallmatrix}1&2&3\\3&2&1\end{smallmatrix}\right),\ P_4=\left(\begin{smallmatrix}1&2&3\\1&3&2\end{smallmatrix}\right),\ P_5=\left(\begin{smallmatrix}1&2&3\\2&3&1\end{smallmatrix}\right),\ P_6=\left(\begin{smallmatrix}1&2&3\\3&1&2\end{smallmatrix}\right) .
$$

**置換の積.** この節では $P_iP_j$ を「まず $P_i$、次に $P_j$」と約束する。例えば、まず $P_2$、次に $P_3$：

![図 1](/posts/group-theory-note-1/fig_1.png)

完全な乗積表（行 $P_i$、列 $P_j$ の位置が $P_iP_j$）：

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

$n$ 個の対象に一般化すると：$n!$ 通りの置換 $P_i=\left(\begin{smallmatrix}1&2&\cdots&n\\ m_1&m_2&\cdots&m_n\end{smallmatrix}\right)$ が**置換群**（permutation group / symmetric group）をなし、$S_n$ と記す。$n\ge3$ のとき $S_n$ は非 Abel である。

**例 7** 巡回群　 べき乗の列 $C^n=\{a,a^2,\dots,a^n=e\}$ は乗法について群をなし、位数 $n$ の**巡回群**（cyclic group）とよばれる。構造は $\tilde{\mathbb Z}_n$ と同じである。例えば位数 2 の群 $\{e,I\}\cong\tilde{\mathbb Z}_2$ はまさに位数 2 の巡回群である。無限巡回群は $C^\infty\cong\tilde{\mathbb Z}$。

**例 8** 位数 6 の二面体群 $D_3$　 正三角形の対称性の群。

![図 2](/posts/group-theory-note-1/fig_2.png)

$e$：回転しない。

$d$：IV のまわりに $2\pi/3$ 回転；$f$：IV のまわりに $4\pi/3$ 回転。

$a$：I のまわりに $\pi$ 回転；$b$：II のまわりに $\pi$ 回転 $c$：III のまわりに $\pi$ 回転。

$\{e,d,f,a,b,c\}$ は位数 6 の群をなし、$D_3$ と記す。軸 IV は紙面に垂直である。

**例 9** $SO(2)$　 3 次元空間で固定軸 $\vec k$ のまわりの回転 $\{R_{\vec k}(\theta)\mid -\pi\le\theta<\pi\}$ は群をなす：

1.  閉包性：$R_k(\theta_1)R_k(\theta_2)=R_k(\theta_1+\theta_2 \bmod 2\pi)$；

2.  結合法則：$\big(R_k(\theta_1)R_k(\theta_2)\big)R_k(\theta_3)=R_k(\theta_1)\big(R_k(\theta_2)R_k(\theta_3)\big)$；

3.  単位元：$R_k(0)$；

4.  逆元：$R_k(\theta)^{-1}=R_k(-\theta)$。

これを $SO(2)$ と記す。すなわち 2 次元平面内の純粋な回転である。$SO(2)$ は連続パラメータ $\theta$ ひとつでラベル付けされ、**最も簡単な Lie 群**である。

## 4　部分群

$H\subseteq G$ であって $H$ が $G$ の乗法について群をなすとき、$H$ を $G$ の**部分群**（subgroup）とよび、$H\leqslant G$ と記す。

- 部分群は必ず単位元 $e$ を含む；

- $G$ は複数の部分群をもちうるが、それらは少なくとも共通の元 $e$ をひとつもつ。

> **【部分群の判定条件】**
>
> 空でない部分集合 $H\subseteq G$ が部分群である $\iff$ $\forall\,h_\alpha,h_\beta\in H$ に対し $h_\alpha h_\beta^{-1}\in H$。

*証明.* 「$\Leftarrow$」（判定条件 $\Rightarrow$ 部分群）：

1.  $h_\beta=h_\alpha$ とおく：$h_\alpha h_\alpha^{-1}=e\in H$、単位元；

2.  $h_\alpha=e$ とおく：$e\,h_\beta^{-1}=h_\beta^{-1}\in H$、逆元；

3.  $h_\alpha,h_\beta\in H\Rightarrow h_\beta^{-1}\in H\Rightarrow h_\alpha h_\beta=h_\alpha(h_\beta^{-1})^{-1}\in H$、閉包性；

4.  結合法則は $G$ の乗法により保証される（そのまま引き継ぐ）。

「$\Rightarrow$」：$H$ が部分群ならば $h_\beta^{-1}\in H$ であり、閉包性より $h_\alpha h_\beta^{-1}\in H$。 $\square$

**共通部分と和集合.** 部分群の共通部分 $H_1\cap H_2$ はやはり部分群である；部分群の和集合 $H_1\cup H_2$ は部分群とは限らない。

- 共通部分：$h_\alpha,h_\beta\in H_1\cap H_2$ ならば、$H_1$、$H_2$ のそれぞれで $h_\alpha h_\beta^{-1}\in H_1$、$h_\alpha h_\beta^{-1}\in H_2$ となるので、$h_\alpha h_\beta^{-1}\in H_1\cap H_2$。

- 和集合の反例：$\{0,2,4\}$ と $\{0,3\}$ はともに $\tilde{\mathbb Z}_6$ の部分群であるが、$2\oplus3=5\notin\{0,2,3,4\}$。

**例 1** 自明な部分群　 $\{e\}$ と $G$ 自身を**自明な部分群**（trivial subgroup）とよび、それ以外の部分群を非自明な部分群とよぶ。

**例 2** 群の列　 偶数全体 $\mathbb Z_e$：$\tilde{\mathbb Z}_e\leqslant\tilde{\mathbb Z}\leqslant\tilde{\mathbb R}\leqslant\tilde{\mathbb C}$。

**例 3** $GL(n,\mathbb R)$　 $n$ 次の正則な実行列。$\det=1$ の条件を加えると：$GL(n,\mathbb C)\to SL(n,\mathbb C)$、$GL(n,\mathbb R)\to SL(n,\mathbb R)$、そして

$$
SL(n,\mathbb R)\ \leqslant\ \begin{Bmatrix}SL(n,\mathbb C)\\ GL(n,\mathbb R)\end{Bmatrix}\ \leqslant\ GL(n,\mathbb C).
$$

**例 4** $D_3$ の部分群　 $\{e,d,f\}$（0、$2\pi/3$、$4\pi/3$ の回転）、$\{e,a\}$、$\{e,b\}$、$\{e,c\}$。

**例 5** 巡回部分群　 $\forall g\in G$ について $C_g^m=\{g,g^2,\dots,g^m=e\}\leqslant G$。

> **【元の位数】**
>
> $g^m=e$ を満たす最小の自然数 $m$ を $g$ の**位数**（order of element / period）とよぶ。どの元にも位数がある。

位数 $n$ の有限群では、べき $g^k$ は閉包性によりすべて $G$ に属するので、必ずある $m\le n$ で $g^m=e$ となる。さもなければ $C_g$ が $G$ より大きくなってしまう。

**例 6** 中心　 $Z(G)=\{a\in G\mid ax=xa,\ \forall x\in G\}$ は $G$ の Abel 部分群であり、$G$ の**中心**（center）とよばれる。

## 5　生成元

$S=\{g_1,g_2,\dots\}\subseteq G$、$G'\leqslant G$ とする。$G'$ のすべての元が $S$ の元（およびその逆元）の積として書けるとき、$S$ を $G'$ の**生成系**（generating set）、$S$ の元を $G'$ の生成元とよぶ。$G'=G$ でもよい。

- 生成元は一意ではない；有限群では、個数が最小となる生成元の組を考えることができる。

- 有限群 $\Rightarrow$ 生成元は有限個；逆は成り立たない：有限個の生成元が無限群を生成することがある（例えば $\tilde{\mathbb Z}=\langle1\rangle$）。

**例 1** 生成元がひとつ　 $C^n=\{a,\dots,a^n=e\}$：$S=\{a\}$；$\tilde{\mathbb Z}$：$S=\{1\}$。

**例 2** 生成元が 2 つ　 $D_3$：$S=\{a,b\}$、 $e=a^2,\ d=ba,\ f=ab,\ a,\ b,\ c=bab$。

**生成される群.** $S=\{g_1,\dots,g_s\}$ によって生成される群は

$$
\langle g_1,\dots,g_s\rangle=\{\,g_{k_1}^{i_1}\cdots g_{k_t}^{i_t}\mid t\in\mathbb N;\ i_1,\dots,i_t\in\mathbb Z;\ k_1,\dots,k_t\in\{1,\dots,s\}\,\}.
$$

生成元を用いて部分群を構成する：$\langle g_1\rangle=C^m_{g_1}$（ある巡回部分群）、$\langle g_1,g_2\rangle\leqslant G$、$\langle g_1,g_2,g_3\rangle\leqslant G$、……

**定義関係.** 集合 $W=\{W_i(g_1,\dots,g_s)=e\mid i=1,\dots,m\}$、ここで $W_i$ は $g_1,\dots,g_s$ からなる積（語）であり、各 $W_i=e$ を**定義関係**（defining relation）とよぶ。定義関係は余計なものではない：一般に、少数の関係だけで群を定義できる。

> **【$D_3$ の定義関係】**
> 
> $$a^2=e,\qquad b^2=e,\qquad (ab)^3=e .$$
>

この 3 つの関係から、長さ 2、3 の語はすべて簡約できる：$aa=bb=e$；$aaa=a$、$bbb=b$、$abb=a$、$baa=b$、$aab=b$、$bba=a$、$aba=bab$。したがって $D_3$ には相異なる元が 6 個しかない。

## 6　剰余類

部分群と群全体との関係を調べ、最終的に Lagrange の定理を導く。

$H\leqslant G$、$u\in G$、$u\notin H$ とする。次のように定義する：

$$
uH=\{uh_\alpha\mid h_\alpha\in H\}\ \text{（\textbf{左剰余類}（left coset））},\qquad Hu=\{h_\alpha u\mid h_\alpha\in H\}\ \text{（右剰余類）},
$$

$u$ を剰余類の**代表元**（representative）とよぶ。以下では左剰余類を例にとる。

1.  剰余類の元の個数 $=$ 部分群 $H$ の位数（群の位数 = 元の個数）。

2.  $uH\cap H=\varnothing$：もし $uh_\alpha=h'\in H$ ならば $u=h'h_\alpha^{-1}\in H$ となり矛盾する。

3.  剰余類は部分群をなさない（単位元を含まない）。

4.  **剰余類定理**：2 つの剰余類は完全に一致するか、完全に異なる（共通の元をもたない）かのいずれかである。

    *証明.* $u_1,u_2\notin H$ とし、$u_1H$ と $u_2H$ が共通の元 $u_1h_n=u_2h_m$ をもつとする。すると $u_2^{-1}u_1=h_mh_n^{-1}\in H$ であり、 再配列定理より $u_2^{-1}u_1H=H$、すなわち $u_1H=u_2H$。共通の元がひとつでもあれば、2 つの剰余類は完全に一致する。 $\square$

5.  剰余類の代表元は一意ではない：剰余類のどの元も代表元になりうる。$v\in uH$ ならば $v=ve\in vH$ であり、この剰余類は $uH$ と共通の元 $v$ をもつので、(4) より $vH=uH$； $v\notin uH$ ならば $vH$ と $uH$ は完全に異なる。

> **【Lagrange の定理】**
>
> 有限群の部分群の位数は、その群の位数の約数である：$|G|=j\,|H|$、$j$ を $H$ の $G$ における**指数**（index）とよぶ。

*証明.* $u_1\notin H$ をとると、左剰余類 $u_1H$ は $H$ と完全に異なる。$H\cup u_1H\neq G$ ならば $u_2\in G\setminus(H\cup u_1H)$ をとり、$u_2H$ はこれまでの 2 つのいずれとも交わらない。 これを $G$ を尽くすまで続ける。各剰余類はどれも $|H|$ 個の元をもつので、$|G|$ は $|H|$ の整数倍である。 $\square$

逆は成り立たない：$|G|$ の約数がすべてある部分群の位数になるとは限らない。

**系.** 位数が素数の群はすべて巡回群であり、自明な部分群しかもたない。各元が生成する群 $\langle g\rangle$ の位数は素数 $p$ を割り切るので、$\{e\}$ か $G$ のいずれかでしかありえず、したがって $G=\langle g\rangle$ は巡回群である。

**補足.** 部分群を与えたとき、剰余類による群の完全な分割の仕方は一意である：もし 2 通りの分割があれば、完全に一致する剰余類を見つけて順に取り除いていくことができ、最後に異なる分割片は残らない。

**例 1** $D_3$ の剰余類　 非自明な部分群は 4 つ：$H_1=\{e,d,f\}$、$H_2=\{e,a\}$、$H_3=\{e,b\}$、$H_4=\{e,c\}$。

$$
\begin{array}{cccc c}
\hline
\text{部分群} & \text{左剰余類} & \text{右剰余類} & \text{部分群と相異なる剰余類の総数} & \text{部分群の元の数}\\\hline
H_1 & aH_1 & H_1a & 2 & 3\\
H_2 & bH_2,\ cH_2 & H_2b,\ H_2c & 3 & 2\\
H_3 & aH_3,\ cH_3 & H_3a,\ H_3c & 3 & 2\\
H_4 & aH_4,\ bH_4 & H_4a,\ H_4b & 3 & 2\\\hline
\end{array}
$$

$H_1$ については $aH_1=H_1a$ である。剰余類のどの元も代表元になりうる：

$$
aH_1=\{a,b,c\}=bH_1=cH_1,\qquad bH_2=\{b,\ ba=d\}=dH_2=\{da=b,\ d\}.
$$

## 7　共役な元と共役類

> **【共役】**
>
> $f,g\in G$ に対し、$\exists\,h\in G$ で $hfh^{-1}=g$（同値な言い方として $hf=gh$；また $\exists\,h'=h^{-1}$ で $h'gh'^{-1}=f$ とも同値）となるとき、 $f$ と $g$ は**共役**（conjugate）であるといい、$f\sim g$ と記す。$hfh^{-1}$ を $h$ による $f$ の**共役演算**（conjugate operation）とよぶ。

共役は同値関係である：

1.  反射律：$f=e^{-1}fe$、よって $f\sim f$；

2.  対称律：$f\sim g\Rightarrow g\sim f$；

3.  推移律：$f_1\sim g$、$f_2\sim g$ $\Rightarrow$ $f_1\sim f_2$。$h_1f_1h_1^{-1}=g=h_2f_2h_2^{-1}$ から $(h_2^{-1}h_1)f_1(h_2^{-1}h_1)^{-1}=f_2$ が得られる。

> **【共役類】**
>
> 互いに共役な元全体が一つの**共役類**（conjugacy class）をなす。$g$ を含む類は $\{g_igg_i^{-1}\mid g_i\in G\}$ である。

**例 1** $D_3$　 $D_3=\{e,d,f,a,b,c\}$ には 3 つの類がある：$\{e\}$、$\{d,f\}$、$\{a,b,c\}$。

**例 2** Abel 群　 各元がそれ自身で一つの類をなす：$a_iaa_i^{-1}=aa_ia_i^{-1}=a$、$\forall a_i$。

**類の性質.**

1.  単位元 $e$ はそれだけで一つの類をなす。

2.  同じ類の元は位数が等しい。

    *証明.* $g_\beta=Xg_\alpha X^{-1}$ とし、$g_\alpha$ の位数を $n$ とする。すると $g_\beta^n=(Xg_\alpha X^{-1})^n=Xg_\alpha^nX^{-1}=XeX^{-1}=e$ なので、$g_\beta$ の位数 $m\le n$； 逆に同様にして $n\le m$、よって $m=n$。 $\square$

3.  群は通常いくつかの類を含み、各元はただ一つの類に属する：異なる 2 つの類は共通の元をもたない。

> **【類の定理】**
>
> 有限群において、各類の元の個数は群の位数の約数である。

*証明.* 類の元 $f$ をひとつとり、$f$ と可換な元全体を考える：

$$
H^f=\{h\in G\mid hfh^{-1}=f\}=\{h\in G\mid hf=fh\}.
$$

**$H^f$ は部分群である**：逆元——$h\in H^f\Rightarrow f=h^{-1}fh\Rightarrow fh^{-1}=h^{-1}f$、よって $h^{-1}\in H^f$； 閉包性——$h_\alpha,h_\beta\in H^f\Rightarrow h_\alpha h_\beta f h_\beta^{-1}h_\alpha^{-1}=h_\alpha fh_\alpha^{-1}=f$、よって $h_\alpha h_\beta\in H^f$。

**鍵となる補題**：$g_\alpha fg_\alpha^{-1}=g_\beta fg_\beta^{-1}$（2 つの元による $f$ の共役が $f$ の類の同じ元を与える）$\iff$ $g_\alpha,g_\beta$ が $H^f$ の同じ左剰余類に属する。

- 「$\Rightarrow$」：$g_\alpha fg_\alpha^{-1}=g_\beta fg_\beta^{-1}\Rightarrow(g_\alpha^{-1}g_\beta)f(g_\alpha^{-1}g_\beta)^{-1}=f\Rightarrow g_\alpha^{-1}g_\beta\in H^f\Rightarrow g_\beta\in g_\alpha H^f$。

- 「$\Leftarrow$」：$g_\beta=g_\alpha h$、$h\in H^f$ とすると、$g_\beta fg_\beta^{-1}=g_\alpha hfh^{-1}g_\alpha^{-1}=g_\alpha fg_\alpha^{-1}$。

したがって、異なる剰余類の元で $f$ の共役をとると $f$ の類の異なる元が得られる；$g fg^{-1}$（$g$ は $G$ 全体を動く）は $f$ の類を尽くす。 ゆえに $f$ の類の元の個数 $=$ $H^f$ の $G$ における指数（剰余類の個数）であり、Lagrange の定理より $|G|$ の約数である。 $\square$

$H^f$ を使わずに証明することも試みてほしい。

**類による群の完全な分割.** 各元はただ一つの類に属するので、類全体は群の一つの分割を与える：

![図 3](/posts/group-theory-note-1/fig_3.png)

## 8　不変部分群

> **【不変部分群】**
>
> 部分群 $H\leqslant G$ が、各 $h\in H$ に対して $h$ と同じ類の元をすべて含むとき、すなわち $\forall\,u\in G,\ \forall\,h\in H:\ uhu^{-1}\in H$ のとき、 $H$ を $G$ の**不変部分群**（invariant / normal subgroup、正規部分群）とよび、$H\trianglelefteq G$ と記す。不変部分群とは、いくつかの完全な類からなる部分群にほかならない。

**例 1** $D_3$　 4 つの非自明な部分群のうち、不変部分群は $\{e,d,f\}$ だけである。

**例 2** Abel 群　 Abel 群の部分群はすべて不変部分群である：各元がそれ自身で一つの類をなすので、どの部分群もいくつかの類の非交和になっている。

**不変部分群による群の分類.**

- $G$ が非自明な不変部分群を含まないとき、**単純群**（simple group）とよぶ；

- $G$ が非自明な Abel 不変部分群を含まないとき、**半単純群**（semi-simple group）とよぶ。

> **【定理】**
>
> $H\trianglelefteq G$、$u\in G$、$u\notin H$ とする。$h$ が $H$ 全体を動くとき、$uhu^{-1}$ もちょうど $H$ のすべての元を、それぞれ一度ずつ動く。すなわち
> 
> $$uHu^{-1}=H,\qquad uH=Hu .$$
>
> **不変部分群の左剰余類と右剰余類は完全に一致する。**
>

*証明.*（ここでは $h\in H$ を動かし、$u$ は固定する。） (1) 尽くすこと：$H$ は不変なので、$\forall h\in H$ に対し $u^{-1}hu=h'\in H$、したがって $h=uh'u^{-1}$ となり、どの $h$ も得られる。 (2) 一度だけであること：$h_\alpha\neq h_\beta$ でありながら $uh_\alpha u^{-1}=uh_\beta u^{-1}$ とすると $h_\alpha=h_\beta$ となり矛盾する。 $\square$

## 9　商群

$H\trianglelefteq G$ とし、その剰余類の列（coset chain）を $\{H,u_1H,u_2H,\dots,u_{j-1}H\}$ とする。2 つの剰余類の積を考える：

$$
\begin{aligned}
(u_iH)(u_kH)&=(u_iHu_k)H=(u_iu_k)(u_k^{-1}Hu_k)H\\
&=(u_iu_k)\,HH &&\text{（$H$ は不変：$u_k^{-1}Hu_k=H$）}\\
&=(u_iu_k)H &&\text{（閉包性：$HH=H$）.}
\end{aligned}
$$

これにより剰余類どうしの「乗法」が定義される。

> **【商群】**
>
> 不変部分群 $H$ の剰余類は上の乗法について群をなし、これを**商群**（quotient group、剰余群）とよび、$G/H$ と記す。その元は集合（$H$ およびその剰余類、左右の区別なし）である。 $|G|=n$、$|H|=m$ ならば $|G/H|=j=n/m$；Lagrange の定理より、$j$ も $n$ の約数である。

**例 1** $D_3/d_3$　 $D_3$ の不変部分群 $d_3=\{e,d,f\}$ の剰余類の列は $d_3,\ ad_3$ なので、$D_3/d_3=\{d_3,\ ad_3\}\cong\tilde{\mathbb Z}_2$。

## 10　同型

> **【同型】**
>
> 群 $G$ と $F$ の元の間に一対一対応 $g_i\leftrightarrow f_i$ が存在し、乗法を保つ： $g_i\leftrightarrow f_i,\ g_j\leftrightarrow f_j\ \Rightarrow\ g_ig_j\leftrightarrow f_if_j$ とき、 $G$ と $F$ は**同型**（isomorphic）であるといい、$G\cong F$ と記す。

**同型の性質.**

1.  $G\cong F\Rightarrow F\cong G$（元が一対一に対応する）。

2.  互いに逆な元は互いに逆な元に対応する：$g_i\leftrightarrow f_i\iff g_i^{-1}\leftrightarrow f_i^{-1}$；単位元は単位元に対応する $e_G\leftrightarrow e_F$。

3.  同型な群の乗積表は同じなので、群論の範囲ではそれらを「抽象的に等しい」という（具体的な意味は異なってよい）。抽象的に等しい群全体 $\Rightarrow$ 一つの**抽象群**（abstract group）。

位数（有限）を与えると、乗法の構造が異なる（互いに同型でない）群は有限個しかない：

$$
\begin{array}{cc|cc}
\hline
\text{位数} & \text{群の個数} & \text{位数} & \text{群の個数}\\\hline
1&1&9&2\\ 2&1&10&2\\ 3&1&11&1\\ 4&2&12&5\\ 5&1&13&1\\ 6&2&14&2\\ 7&1&15&1\\ 8&5&16&14\\\hline
\end{array}
$$

**例 1** 位数 2 の群　 空間反転群 $K=\{E,I\}$ と数の乗法の群 $N_2=\{1,-1\}$：$K\cong N_2$。位数 2 の群の乗積表は一通りしかない： $\begin{array}{c|cc} & e & a\\\hline e&e&a\\ a&a&e\end{array}$。

**例 2** 位数 3 の群　 任意の位数 3 の群 $\cong$ 位数 3 の巡回群 $C^3$：位数 3 の群の乗法の構造は一通りしかない。

**例 3** 位数 4 の巡回群　 $G=\{e=1,\ a=i,\ b=-1,\ c=-i\}$、 $F=\Big\{E=\left(\begin{smallmatrix}1&0\\0&1\end{smallmatrix}\right),\ A=\left(\begin{smallmatrix}0&1\\-1&0\end{smallmatrix}\right),\ B=\left(\begin{smallmatrix}-1&0\\0&-1\end{smallmatrix}\right),\ C=\left(\begin{smallmatrix}0&-1\\1&0\end{smallmatrix}\right)\Big\}$。 どちらも巡回群であり、$G\cong F$。

**例 4** $D_3\cong S_3$　 三角形の頂点 $A,B,C$ を $1,2,3$ に対応させればよい（正三角形の対称性の群 $\cong$ 3 元の置換群）：

$$
e,\ d,\ f,\ a,\ b,\ c\quad\longleftrightarrow\quad P_1,\ P_6,\ P_5,\ P_4,\ P_3,\ P_2 .
$$

> **【Cayley の定理】**
>
> 任意の位数 $n$ の有限群は、置換群 $S_n$（位数 $n!$）のある部分群と同型である。

*証明.* 位数 $n$ の群の元をある順序で並べて $G=\{g_1,\dots,g_n\}$ とする。$g_\alpha\in G$ に対し、再配列定理より $g_\alpha G=\{g_{\alpha_1},\dots,g_{\alpha_n}\}$ は $G$ の並べ替えであり、これから次の対応が得られる：

$$
g_\alpha\longleftrightarrow P(g_\alpha)=\begin{pmatrix}1&2&\cdots&n\\ \alpha_1&\alpha_2&\cdots&\alpha_n\end{pmatrix}.
$$

次に積も対応することを示す：$g_\beta g_\alpha G=\{g_{\gamma_1},\dots,g_{\gamma_n}\}$ ならば $g_\gamma=g_\beta g_\alpha\leftrightarrow P(g_\gamma)=P(g_\beta)P(g_\alpha)$。 よって $n$ 個の異なる置換 $P(g_1),\dots,P(g_n)$ は閉包性、結合法則、単位元、逆元を満たし、$S_n$ の部分群 $S_n'$ をなし、$G\cong S_n'\leqslant S_n$。 $\square$

**自己同型**（automorphism）. 群からそれ自身への同型。自明な自己同型 $\varphi_0:g_i\leftrightarrow g_i$。 $C^3=\{a,a^2,a^3=e\}$ には非自明な自己同型 $\varphi_1:\ e\leftrightarrow e,\ a\leftrightarrow a^2$（回転の向きを反転）がある。

## 11　準同型

> **【準同型】**
>
> 同型の一対一対応を多対一に緩めたもの：$g_i\to f_i,\ g_j\to f_j\ \Rightarrow\ g_ig_j\to f_if_j$ のとき、$G$ と $F$ は**準同型**（homomorphic）であるといい、$G\sim F$ と記す。

**準同型の性質.**

1.  $G\sim F$ だからといって $F\sim G$ とは限らない。

2.  $G\sim F$ は $G$ の互いに逆な元を $F$ の互いに逆な元に写す。

3.  $G_1\sim F$、$G_2\sim F$ であっても、$G_1\sim G_2$ や $G_2\sim G_1$ とは限らない。

4.  どんな群にも自明な準同型がある：すべてを単位元 $e$ に写すもの。

**準同型の核.** $G\sim F$ のとき、$G$ のうち $e_F$ に写される元の集合を**核**（kernel）とよぶ。

> **【準同型定理（核の定理）】**
>
> $G\sim F$ とし、その核を $H$ とすると、(1) $H$ は $G$ の不変部分群である；(2) 商群 $G/H\cong F$。

*証明.* (1) $\forall h\in H$ について $h\to e_F$。$\forall g\in G$ について $g\to f$ とすると、$ghg^{-1}\to fe_Ff^{-1}=e_F$、よって $ghg^{-1}\in H$。 $g$ は $G$ 全体を動くので、$H$ は $h$ と同じ類の元をすべて含み、$H$ は不変部分群である。

\(2\) $G/H=\{H,g_1H,\dots,g_{j-1}H\}$ とし、$g_iH\to f_i$ とおくと $G/H\sim F$。これが一対一対応であることを示せばよい： $g_\alpha H\neq g_\beta H$ でありながら $g_\alpha\to f$、$g_\beta\to f$ とすると、$g_\alpha^{-1}g_\beta\to f^{-1}f=e_F$、すなわち $g_\alpha^{-1}g_\beta\in H$、 したがって $g_\beta H=g_\alpha H$ となり矛盾する。ゆえに $G/H\cong F$。 $\square$

**例 1** $D_3\sim K$　 $D_3$ は不変部分群 $d_3=\{e,d,f\}$ をもち、$D_3/d_3=\{d_3,ad_3\}$ は位数 2 の群である。位数 2 の群はすべて同型なので、$D_3/d_3\cong K=\{E,I\}$（位数 2 の空間反転群）。 これから次の準同型が構成できる：

$$
\{e,d,f\}\to E,\qquad \{a,b,c\}\to I,
$$

$d_3$ がまさにその核である。

## 12　群の直積

部分群、剰余類、類などは、群の元を分類し、群をより小さな群や集合に分割するものであった。逆に、群をどうやって大きくするか？——群の直積である。

## 12.1　群が 2 つの部分群の直積である場合

> **【直積】**
>
> 位数 $n$ の群 $G$ が 2 つの部分群 $G_1,G_2$ をもち、(1) $G$ の任意の元が $g_{\alpha\beta}=g_{1\alpha}g_{2\beta}$（$g_{1\alpha}\in G_1$、$g_{2\beta}\in G_2$）と一意的に表せる； (2) $g_{1\alpha}g_{2\beta}=g_{2\beta}g_{1\alpha}$、 を満たすとき、$G$ を $G_1$、$G_2$ の**直積**（direct product）とよび、$G=G_1\otimes G_2$ と記す；$G_1,G_2$ を**直積因子**（direct product factor）とよび、$n=n_1n_2$ である。 直積は商群の逆演算とみなせる。

**直積の性質.**

- 条件 (2) より、$G_1$ の各元は $G_2$ の各元と可換であり、$G_1\otimes G_2=G_2\otimes G_1$。

- 単位元は $G_1$、$G_2$ の唯一の共通元である。$G_1$ の元を列、$G_2$ の元を行として並べた表は、ちょうど $G$ のすべての元を与える。

- $G_1,G_2$ はともに $G$ の不変部分群である。  
*証明.* $g_{1\gamma}g_{2\beta}\in G$ と任意の $g_{1\alpha}\in G_1$ に対し（$G_1$、$G_2$ の元が可換であることを用いて）：

$$
(g_{1\gamma}g_{2\beta})\,g_{1\alpha}\,(g_{1\gamma}g_{2\beta})^{-1}=g_{1\gamma}g_{2\beta}g_{1\alpha}g_{2\beta}^{-1}g_{1\gamma}^{-1}=g_{1\gamma}g_{1\alpha}g_{1\gamma}^{-1}\in G_1 .
$$

$g_{1\gamma}g_{2\beta}$ は $G$ 全体を動くので、$g_{1\alpha}$ の類全体が $G_1$ に含まれ、$G_1\trianglelefteq G$；$G_2$ も同様である。

- 一方の直積因子による $G$ の商群は、もう一方の直積因子と同型である：$G/G_2\cong G_1$、$G/G_1\cong G_2$。  
  *証明.* $G_2\trianglelefteq G$ であり、$G_1$ の元 $\{g_{11},\dots,g_{1n_1}\}$ をとって剰余類の列 $G_2,\ g_{11}G_2,\dots,g_{1n_1}G_2$ をつくる； これは必ず $G$ を尽くす。さもなければ条件 (1)（$g_{1\alpha}g_{2\beta}$ が $G$ を尽くす）に反する。剰余類の代表元はちょうど $G_1$ をなすので、自然な同型 $g_{1\alpha}G_2\leftrightarrow g_{1\alpha}$ が得られる。

**例 1** $C^6$　 $C^6=\{a,\dots,a^6=e\}$ は 2 つの不変部分群 $C^2=\{a^3,a^6=e\}$、$C^3=\{a^2,a^4,a^6=e\}$ をもち、$C^6/C^2\cong C^3$、$C^6/C^3\cong C^2$、$C^6=C^2\otimes C^3$。

**例 2** $D_3$　 $D_3$ には非自明な不変部分群が 1 つしかないので、不変部分群の直積として表すことはできない。

## 12.2　群の 2 つの部分群の直積

$G_1,G_2\leqslant G$ について、$G$ の一部の元だけが (1) $g_{\alpha\beta}=g_{1\alpha}g_{2\beta}$ と一意的に表せる；(2) $g_{1\alpha}g_{2\beta}=g_{2\beta}g_{1\alpha}$ を満たすとき、 $G_1\otimes G_2$ は位数 $n_1n_2$ の群をなし、一般に $G_1\otimes G_2\leqslant G$。§12.1 は $G_1\otimes G_2=G$ の特別な場合である。

**例 3** $S_2\otimes S_1\leqslant S_3$　 $S_3\,(\cong D_3)$ は部分群 $S_2=\left\{\left(\begin{smallmatrix}1&2\\1&2\end{smallmatrix}\right),\left(\begin{smallmatrix}1&2\\2&1\end{smallmatrix}\right)\right\}$（位数 2）、$S_1=\left\{\left(\begin{smallmatrix}3\\3\end{smallmatrix}\right)\right\}$（位数 1）をもつ：

$$
S_2\otimes S_1=\left\{\left(\begin{smallmatrix}1&2&3\\1&2&3\end{smallmatrix}\right),\ \left(\begin{smallmatrix}1&2&3\\2&1&3\end{smallmatrix}\right)\right\}\leqslant S_3 .
$$

同様に $S_m\otimes S_n\leqslant S_{m+n}$。

## 12.3　2 つの群の直積群

既知の群からより大きな群を得る。 群 $G_a=\{\dots,g_a,\dots\}$ の位数を $n_a$、$G_b=\{\dots,g_b,\dots\}$ の位数を $n_b$ とする。(1) $G_a\cap G_b=\{e\}$；(2) $\forall g_a\in G_a,\ g_b\in G_b$ について $g_ag_b=g_bg_a$ を要求すれば、 直積 $G=G_a\otimes G_b$ をつくることができる。ここで $g_ag_b$ は「組」の形で現れているだけで、既存の何らかの乗法ではない。乗法は次のように定義する：

$$
(g_ag_b)(g_a'g_b')=(g_ag_a')(g_bg_b')=g_a''g_b''\in G\quad\text{（閉包性）},
$$

同様に $G/G_a\cong G_b$、$G/G_b\cong G_a$ が成り立つ。

**例 4** 物理における直積　 系の低い対称性をより高い対称性に拡張する。例えば $SU(2)\otimes U(1)$ 対称性など。 2 つの群の元が異なる対象に作用する（群の元をある種の「操作」とみなし、作用する自由度が異なる）とき、それらは必ず可換であり、したがって直積をつくることができる。

## 参考文献

1. 韩其智，孙洪洲．《群论》．北京：北京大学出版社，1987．
2. 阮东．群论讲义．清华大学物理系．
