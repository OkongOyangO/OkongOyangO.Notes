---
title: "🤥基礎位相幾何学ノート(1)｜点集合位相"
date: 2020-11-13T13:52:32+08:00
draft: false
math: true
tags: ["Topology", "Algebraic Topology", "Mathematics", "Handwritten Notes"]
categories: ["Physics Notes"]
---

衝撃🤯、華大生がこんなに長いこと勉強ノートをアップしていなかったなんて☹️。

<!--more-->

このコラムの筆者は、ノートをちゃんと共有すると宣言しておきながら狂ったように「咕咕咕」（ドタキャン）を繰り返している唯一の人物である🥶。体つきは太っていて、顔色は青白く、ひげはもじゃもじゃ。通っているのは華大だが、ダメで怠け者なうえ、十数年は勉強していない様子である。人と話すときはいつも「まさか、まさか」と言うので、聞く方は半分しか分からない。彼は**ダメ**で、**虚弱**で、しょっちゅう**眠い**ので、人々は彼に「**ダメ虚眠**」というあだ名をつけた。**ダメ虚眠**が店に来ると、みんなが彼を見て笑い、「**ダメ虚眠**、またノートを咕ったな！」と声をかける。彼は答えず、「いま上げてる、いま上げてる」と言って、ノートを何ページか書き出す。すると彼らはわざと大声で「どうせまた人のノートを写したんだろう！」とはやす。**ダメ虚眠**は目を見開いて「根も葉もないことで人の潔白を汚すな……」と言う。「潔白だって？　おととい寮でサボってるのをこの目で見たぞ。」**ダメ虚眠**は顔を真っ赤にし、額に青筋を立てて言い返す。「サボりは咕るとは言わない……サボり！……学問をする者のことが、サボりと言えるか？」続けて難解な言葉が出てくる。「まさか本当に私がサボっていると思っている人はいないよね」だの、「ちょっと一息つくだけ」だの。みんなどっと笑い出し、知乎の内も外も楽しげな空気に満ちた。

![](/posts/basic-topology-note-1/intro_2.jpg)

*ダメ虚眠*

**手書き原稿（PDF）：**[topology_01_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/topology_01/topology_01_handwritten.pdf)

**LaTeX 組版版（PDF）：**[topology_01_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/topology_01/topology_01_latex.pdf)

> 原文は知乎（中国語）に掲載：<https://zhuanlan.zhihu.com/p/287834705>

---

## 2020-09-15

1.  『点集合位相と代数的位相幾何入門』（包志強）；『ホモロジー論』（姜伯駒）。

2.  中間試験 30%（Week 8 の土曜 2pm–4pm）；課題 30%（網絡学堂）。

3.  火曜 18:00–20:00、荷二オフィス棟 218。

## 1. 位相幾何学の紹介

幾何学的対象 $X$ $\xrightarrow[\text{貼り合わせない}]{\text{引き裂かない}}$ 連続的に変形して $Y$ にする：$X\cong Y$（**同相**（homeomorphic））。

① $Y$ に変形できることをどう示すか？各点を追跡する。全単射 $f:X\to Y$：

$$
\begin{aligned} f\ \text{引き裂かない}&\iff f\ \text{連続},\\ f\ \text{貼り合わせない}&\iff f^{-1}\ \text{引き裂かない}\iff f^{-1}\ \text{連続}. \end{aligned}
$$

> **【同相写像】**
>
> $f$ が**同相写像**（homeomorphism）である $\iff$ $f$、$f^{-1}$ がともに連続。

**例 1**　 $R=$ 長方形、$D^2=$ 円板 $=\{(x,y)\mid x^2+y^2\le1\}$。

![図 1](/posts/basic-topology-note-1/fig_1.png)

位相幾何学が研究するのは位相空間と連続写像である。

Q：連続をどう定義するか？$X$ が $Y$ に同相でないことをどう示すか？——**位相不変量**（topological invariant）を構成する。

> **【位相不変量】**
>
> 各幾何学的対象 $X$ に対して代数的な量 $A(X)$ を構成し、次を満たすようにしたい
> 
> $$X\cong Y\ \Longrightarrow\ A(X)\cong A(Y). \qquad(\circledast)$$
>
> こうすれば、同相でない幾何学的対象を区別できる可能性がある：$A(X)\ncong A(Y)$ ならば、($\circledast$) より $X\ncong Y$。
>

Q：($\circledast$) をどう保証するか？

![図 2](/posts/basic-topology-note-1/fig_2.png)

*図中の表記：对象是拓扑空间 = 対象は位相空間、几何世界 = 幾何の世界、范畴 = 圏、不变量 = 不変量、代数世界 = 代数の世界*

あるのは、幾何学的対象と、幾何学的対象のあいだの写像である。e.g. 写真を撮ること：三次元の物体に二次元の不変量を与える。ここで関心があるのは同相（写像）なので、$A$ は幾何の世界の写像にも作用できなければならない。

望ましい性質：

- 幾何学的対象 $X$ $\overset{\text{不変量機構 }A}{\rightsquigarrow}$ 代数的対象 $A(X)$；

- 連続写像 $f:X\to Y$ $\rightsquigarrow$ 代数的準同型 $A(f):A(X)\to A(Y)$。

> **【$A$ の機構が満たす性質】**
> 
> $$A(g\circ f)=A(g)\circ A(f)\quad\text{（}X\cong Y\cong Z\text{ を考える）},\qquad A(\mathrm{id}_X)=\mathrm{id}_{A(X)}\quad\text{（}X\cong X\text{ を考える）}.$$
>

これにより $A$ は位相不変量となる。なぜなら $X\cong Y$ ならば $f:X\to Y$、$g=f^{-1}:Y\to X$ があり：

![図 3](/posts/basic-topology-note-1/fig_3.png)

*図中の表記：几何 = 幾何、代数 = 代数*

$$
g\circ f=\mathrm{id}_X,\quad f\circ g=\mathrm{id}_Y;\qquad \begin{aligned} A(g)\circ A(f)&=A(g\circ f)=A(\mathrm{id}_X)=\mathrm{id}_{A(X)},\\ A(f)\circ A(g)&=A(f\circ g)=\mathrm{id}_{A(Y)}. \end{aligned}
$$

すると $A(g)$ と $A(f)$ は代数の世界で互いに逆である $\Rightarrow A(X)\cong A(Y)$。

**代数的位相幾何**（algebraic topology）：幾何学的対象を代数で「撮影」すること。

**例 2**　 位相不変量の二大類型。

**第一類.** ① 幾何学的対象 $X$ の**連結成分**（connected component）の個数を数える。これを $\pi_0(X)$ と呼ぶ。

![図 4](/posts/basic-topology-note-1/fig_4.png)

*図中の表記：个连通块 = 個の連結成分、个 = 個*

② Poincaré（ポアンカレ）：球面 $S^2$ とトーラス $T^2$ を区別する。輪ゴムを取る：

![図 5](/posts/basic-topology-note-1/fig_5.png)

*図中の表記：球面 = 球面、可缩成一个点 = 一点に縮められる、圆环 = トーラス、不能缩成一个点 = 一点に縮められない*

これにより $S^2\ncong T^2$ が示される。こうして $\pi_1$：**基本群**（fundamental group）が得られる（Poincaré：本質は $\pi_0$）。

Q：輪ゴムが一点に縮むことをどう記述するか？

![図 6](/posts/basic-topology-note-1/fig_6.png)

各時刻 $t$ で、輪ゴムは $X$ 上の閉じた道を表す。

$\gamma_{[0,1]}$ はひとつの端点 $x_0$ を共有している。したがって関心があるのは

$$
\left\{\begin{array}{c}\text{幾何学的対象 } X \text{ 上の、} x_0\\ \text{を端点とするすべての閉じた道}\end{array}\right\}\ \triangleq\ \Omega X \quad\text{（based loop space）}.
$$

![図 7](/posts/basic-topology-note-1/fig_7.png)

輪ゴムが縮む $\Rightarrow$ $\Omega X$ の中の**道**（$\gamma_t$、$t\in[0,1]$ の点からなる道）が与えられる。

先の e.g.② は $\Omega S^2$ がひとつながりであることを述べており、e.g.① は $\Omega T^2$ が複数の連結成分をもつこと（$\gamma_1=\{x_0\}$ に帰着しない道がありうること）を述べている。

> **【基本群】**
>
> $\pi_1(X)=\Omega X$ の（弧状）連結成分の個数を $X$ の基本群と呼ぶ。

以上は第 0 および第 1 **ホモトピー群**（homotopy group） $\rightsquigarrow$ **ホモトピー論**（homotopy theory）である。

**第二類の不変量.**

$$
\begin{array}{c|c|c|c} \text{分類} & 1 & 6,\ 9 & 8\\ \hline & 0\text{ 個の輪} & 1\text{ 個の輪} & 2\text{ 個の輪} \end{array}
$$

![図 8](/posts/basic-topology-note-1/fig_8.png)

*図中の表記：个一维洞 = 個の 1 次元の穴、个二维 = 個の 2 次元、洞 = 穴*

$X,Y,Z,W$ が互いに同相でないことをどう示すか？$Y$、$Z$ の「穴」と $W$ の「穴」は次元が異なる。探り方：「穴」の境界を探る。

予想：$x$ 次元の穴の個数 $y$ を数えられる $\rightsquigarrow$ **ホモロジー論**（homology theory）。

位相空間、連続写像；基本的な位相的性質（連結、コンパクト、Hausdorff）；基本群；特異ホモロジー論。

**中心問題**：同相を判定すること；可能なら、**同相による分類**。幾何学的対象の次元ごとに述べると：

- 0 次元：点からなる；

- 1 次元：円周か直線からなる；

- 2 次元（1860、Möbius：完全に分類できる）；

![図 9](/posts/basic-topology-note-1/fig_9.png)

- 5 次元以上（1960、Smale：代数的不変量で厳密に特徴づけられることが知られている）；

- 4 次元（1982、Freedman：代数的不変量で 4D 位相空間を特徴づけられる）；

- 3 次元（2003、Perelman：3D の対象を特徴づけられる）。

4 次元空間：位相構造 $\Downarrow$ 連続写像を定義できる構造；微分構造 $\Downarrow$ **微分可能**な構造を定義できる。$\mathbb E^4$ 上の微分構造については、人々はほとんど何も知らない。

**位相幾何学の分野による分類.**

1.  **点集合位相**（point-set topology）：一般の位相空間の性質、1900–1930；

2.  **代数的位相幾何**（algebraic topology）：代数的不変量（ホモロジー論、ホモトピー論）、1930–1970；

3.  **微分位相幾何**（differential topology）：幾何学的対象の上で微積分を行う方法を研究する；

4.  **低次元位相幾何**（low-dimensional topology）：2/3/4 次元の位相空間、1980–、着想は QFT に由来する；

5.  2010、ホモトピー論：Jacob Lurie の無限圏論。この観点から代数幾何を書き換えた。

## 1 位相空間

Q：連続写像を定義せよ。$f$ が連続とは、近くの点を近くの点に写すことである。そのためには「近く」を定義しなければならない。

Calculus では $\mathbb R^n$ にユークリッド距離 $d(x,y)=\sqrt{\sum_i(x_i-y_i)^2}$ がある。

**開球近傍**（open ball） $B_r(x_0)=\{x\mid d(x,x_0)< r\}$。

さらに $\Rightarrow$ 開球の族の和集合も $x_0$ の「近く」を表すことができる。

Q：$X$ 上に距離 $d$ がないとき、近くをどう定義するか？さまざまな程度の「近く」をすべて指定する。このような指定を**位相構造**（topology）と呼ぶ。

> **【Def（位相構造）】**
>
> $X$ を集合とする。$X$ 上の位相構造とは、次の条件を満たす部分集合族 $\mathcal T$ をいう：
>
> 1.  $\varnothing,\ X\in\mathcal T$；
>
> 2.  $\mathcal T$ の有限個の成員の共通部分 $\in\mathcal T$；
>
> 3.  $\mathcal T$ の任意個の成員の和集合 $\in\mathcal T$。
>
> （以上を**位相の公理**（axioms of topology）と呼ぶ。）$(X,\mathcal T)$ を**位相空間**（topological space）と呼び、 $\mathcal T$ の成員をこの位相における「**開集合**（open set）」と呼ぶ。

Summary：位相を与える $=$ すべての「開集合」を指定する。

> **【Def（閉集合）】**
>
> $B\subset X$ がこの位相における**閉集合**（closed set） $\iff$ $B^c$ が開集合。

「閉集合」にも対応する位相の公理がある。文脈から $\mathcal T$ が分かるときは、位相空間 $(X,\mathcal T)$ を単に $X$ とも書く。

## 2020-09-22

1\. 写像の連続性を定義するために $\to$ **各程度の近く**を明示する。これを与えられた位相構造と呼ぶ。すなわちすべての開集合（開集合族 $\mathcal T$）を指定する、s.t. ① $\varnothing$、全体集合 $\in\mathcal T$；② 開集合の有限個の共通部分、任意個の和集合 $\in\mathcal T$。

**例 3** （離散位相）　 $X$、$\mathcal T=\{X\text{ の部分集合すべて}\}=2^X$、最大の位相構造。 この位相では、$(X,2^X)\to Y$ の写像はすべて連続である。

**例 4** （密着位相）　 $X$、$\mathcal T=\{\varnothing,X\}=\mathcal T_0$。$Y\to(X,\mathcal T_0)$ の写像はすべて連続である。構造が単純すぎる。

**例 5** （補有限位相）　 $X$、$\mathcal T_f=\{U\mid U\text{ は有限集合の補集合、または }U=\varnothing\text{、または }U=X\}$。反例の構成によく使われる。

**代数幾何における Zariski 位相.** $\mathbb C^n$ において、$V$ が閉集合 $\iff$ $\exists$ $n$ 変数多項式の族 $F_\alpha(x_1,\dots,x_n)$、$\alpha\in$ 添字集合 $I$、s.t.

$$
V=\{(a_1,\dots,a_n)\mid \forall\alpha\in I\ \text{有}\ F_\alpha(a_1,\dots,a_n)=0\},
$$

すなわち $\{F_\alpha\}_{\alpha\in I}$ の共通零点である。その有限和と無限共通部分が閉集合になることを示せ。 $\mathbb C^1$ 上の Zariski topology $=$ $\mathbb C^1$ 上の補有限位相。

**例 6** （補可算位相）　 $(X,\mathcal T_c)$：$U\in\mathcal T_c\iff U=\varnothing$ または $U^c$ が可算集合。

**例 7**　 $X$ 上に $\mathcal T_1$、$\mathcal T_2$ の二つの位相構造があるとする。$\mathcal T_1\subseteq\mathcal T_2$ ならば、$\mathcal T_2$ は $\mathcal T_1$ より**大きい／細かい**（finer）といい、$\mathcal T_1$ は $\mathcal T_2$ より**粗い**（coarser）という。

## 2. 距離位相

位相 $\iff$ 近くを指定すること。$X$ 上に距離があり、距離の概念があるなら、（距離が小さい $\iff$ 近く）として使える。

> **【Def（距離）】**
>
> $X$ 上の**距離**（metric） $d:X\times X\to\mathbb R_{\ge0}$、s.t.
>
> 1.  対称性：$\forall x,y\in X$、$d(x,y)=d(y,x)$；
>
> 2.  正定値性：$\forall x,y\in X$、$d(x,y)\ge0$、かつ $d(x,y)=0\iff x=y$；
>
> 3.  三角不等式：$d(a,b)+d(b,c)\ge d(a,c)$。

> **【Def（距離位相）】**
>
> 距離空間 $(X,d)$ $\overset{\text{誘導}}{\rightsquigarrow}$ **距離位相**（metric topology）。開球近傍 $B_r(x_0):=\{x\mid d(x,x_0)< r\}$ を定義し、
> 
> $$\mathcal T_d=\{U\mid U\text{ は開球の和集合}\},\qquad U=\bigcup_{\alpha\in I}B_{r_\alpha}(x_\alpha),$$
>
> ここで $I$ は非常に大きな添字集合でもよい。
>

**補題.** $\mathcal T_d$ は位相構造である。

*証明.* ① $X$、$\varnothing$ はともに開集合：容易に示せる。② 無限和は開集合：容易に示せる。③ 有限個の共通部分は開集合：まず二つ取る

$$
U=\bigcup_\alpha B_{r_\alpha}(x_\alpha),\qquad V=\bigcup_\beta B_{w_\beta}(y_\beta),\qquad U\cap V=\bigcup_{\alpha,\beta}\big(B_{r_\alpha}(x_\alpha)\cap B_{w_\beta}(y_\beta)\big),
$$

$B_{r_\alpha}(x_\alpha)\cap B_{w_\beta}(y_\beta)\in\mathcal T_d$ を示せば十分である。

![図 10](/posts/basic-topology-note-1/fig_10.png)

$\forall x\in B_{r_1}(x_1)\cap B_{r_2}(x_2)$ に対して、$d(x,x_1)< r_1$、$d(x,x_2)< r_2$ である。正数 $r(x)< r_1-d(x,x_1)$ かつ $r(x)< r_2-d(x,x_2)$ を取る。 すると $\forall\,d(x,y)< r(x)$ について：

$$
d(x_1,y)\le d(x_1,x)+d(x,y)< r_1,\qquad d(x_2,y)\le d(x_2,x)+d(x,y)< r_2,
$$

ゆえに $y\in B_{r(x)}(x)\subset B_{r_1}(x_1)\cap B_{r_2}(x_2)$。したがって

$$
\bigcup_{x\in B_{r_1}(x_1)\cap B_{r_2}(x_2)}B_{r(x)}(x)\ \subset\ B_{r_1}(x_1)\cap B_{r_2}(x_2)\ \subset\ \bigcup_{x\in B_{r_1}(x_1)\cap B_{r_2}(x_2)}B_{r(x)}(x),
$$

（左：各 $B_{r(x)}(x)$ は $B_{r_1}(x_1)\cap B_{r_2}(x_2)$ に含まれる；右：各球は少なくとも中心を含む。） よって $B_{r_1}(x_1)\cap B_{r_2}(x_2)=\bigcup_x B_{r(x)}(x)\in\mathcal T_d$。証明終わり。さらに有限個の共通部分も開集合である。 $\square$

Summary：距離は位相構造を誘導する。

**例 8**　 $\mathbb R^n$ において $d(x,y)=\sqrt{\sum_{i=1}^n(x_i-y_i)^2}$ を取る $\Rightarrow$ $\mathbb R^n$ 上の位相が誘導される：$\mathbb R^n$ の**ユークリッド位相**（Euclidean topology）。 （以後、特に断らない限り $\mathbb R^n$ にはこの位相を与える。）

また以後は、各点の近くがユークリッド空間の形をしているような位相に関心がある：「局所ユークリッド」な空間（**位相多様体**（topological manifold））。

## 3. 用語

> **【Def】**
>
> $B$ が閉集合 $\iff$ $B^c$ が開集合。閉集合の言葉で位相を定義することもできる。

$(X,\mathcal T_X)$ がすでに位相空間であるとして、$X$ の部分集合 $Y$ に着目する。

![図 11](/posts/basic-topology-note-1/fig_11.png)

$X$ にはすでに「近く」の概念があるので、$Y$ は $(X,\mathcal T_X)$ から「近く」の概念を得る（継承する）ことができる（部分空間位相）。

> **【Def（部分空間位相）】**
>
> $\forall\,V\subset Y$：$V$ が $Y$ の開集合 $\iff$ $\exists\,U\in\mathcal T_X$ s.t. $V=U\cap Y$。こうして得られる位相を $Y$ の**部分空間位相**（subspace topology）と呼ぶ。

![図 12](/posts/basic-topology-note-1/fig_12.png)

*図中の表記：开集 = 開集合*

Summary：部分空間 $Y$ の open set は、全空間 $X$ の open set と $Y$ との共通部分である。

以後、特に断らなければ部分空間位相を与えるものとする。

**例 9**　 $\mathbb E^n$ の部分集合は $\mathbb E^n$ から誘導位相を得る。$S^n=\{(x_1,\dots,x_{n+1})\mid \sum x_i^2=1\}$ は $\mathbb R^{n+1}$ から部分空間位相を得る。

> **【Thm】**
>
> $X$ を位相空間とする。
>
> 1.  $Y\mathrel{\underset{\text{open}}{\subset}}X$ ならば、$Z\mathrel{\underset{\text{open}}{\subset}}Y$（部分空間位相）$\iff Z\mathrel{\underset{\text{open}}{\subset}}X$；
>
> 2.  $Y^c\mathrel{\underset{\text{open}}{\subset}}X$ ならば、$Z^c\mathrel{\underset{\text{open}}{\subset}}Y$（部分空間位相、すなわち $Y\setminus Z$）$\iff Z^c\mathrel{\underset{\text{open}}{\subset}}X$（すなわち $X\setminus Z$）。

$Z$ が $Y$ の部分空間位相における閉集合

$$
\begin{aligned} &\iff Y\setminus Z\mathrel{\underset{\text{open}}{\subset}}Y\ \text{（部分空間）}\\ &\iff Y\setminus Z=Y\cap(\text{ある }X\text{ の open set }U)\\ &\iff Z=Y\cap(X\setminus U),\qquad X\setminus U\ \text{は }X\text{ のある閉集合}\\ &\iff Z=Y\cap(X\text{ のある閉集合}). \end{aligned}
$$

Summary：部分空間の開（閉）集合 $=$（$Y\cap X$ のある開（閉）集合）。

①② を示そう。

*証明.* ① $Z\mathrel{\underset{\text{open}}{\subset}}Y\iff Z=Y\cap U,\ U\mathrel{\underset{\text{open}}{\subset}}X\ \overset{\ Y\mathrel{\underset{\text{open}}{\subset}}X\ }{\Longrightarrow}\ Z\mathrel{\underset{\text{open}}{\subset}}X$。 ② 同様。 $\square$

Summary：開部分集合（部分空間位相の下）の開集合は全体空間の開集合である；閉部分集合の閉集合は全体空間の閉集合である。 $\Rightarrow$ 部分空間の開（閉）集合は全空間の開（閉）集合**とは限らない**。

> **【Def（内点、近傍）】**
>
> $X$ を位相空間、$A\subset X$、$a\in A$ とする。$\exists\,a\in U\subset A$、$U\mathrel{\underset{\text{open}}{\subset}}X$ ならば、$a$ は $A$ の**内点**（interior point）であり、同時に $A$ を $a$ の**近傍**（neighbourhood）と呼ぶ。
> 
> $$\operatorname{Int}(A)=A^\circ=\{x\mid x\text{ は }A\text{ の内点}\},$$
>
> を $A$ の**内部**（interior）と呼ぶ。
>

> **【Thm】**
>
> $A$ の内部 $A^\circ$ は、$A$ に含まれるすべての開集合の和集合である：
> 
> $$A^\circ=\bigcup_{\substack{U\mathrel{\underset{\text{open}}{\subset}}X\\ U\subseteq A}}U\ \overset{\text{と書く}}{=\!=}\ C.$$
>

*証明.* ① $A^\circ\subset C$ を示す：$\forall x\in A^\circ\Rightarrow x$ は $A$ の内点 $\Rightarrow\exists$ 開集合 $U$ s.t. $x\in U\subseteq A$；$U\subset C$ であるから $x\in U\subset C$ $\Rightarrow$ ゆえに $A^\circ\subset C$。

② $\forall y\in C\Rightarrow\exists\,U(y)\subset C$ s.t. $y\in U(y)$；$U(y)\subseteq A$ であるから $y\in U(y)\subseteq A$、$y$ は $A$ の内点 $\Rightarrow$ ゆえに $C\subset A^\circ$。Q.E.D. $\square$

Explanation：

1.  $A^\circ=\bigcup U\Rightarrow A^\circ$ 自身が開集合であり、$A^\circ\subset A$；

2.  $A^\circ$ は $A$ の**最大の開部分集合**である；

3.  $A^\circ=\bigcup_{\text{開 }U\subseteq A}U$ を使うと：$A\mathrel{\underset{\text{open}}{\subset}}X\iff A=A^\circ\iff\forall x\in A,\ x\in A^\circ$。

双対的に、**閉包**（closure）を定義できる。$X$ を位相空間、$A\subseteq X$ とする。（類比：点列 $\{x_n\}$ の極限が $L$。）

![図 13](/posts/basic-topology-note-1/fig_13.png)

> **【Def（集積点）】**
>
> $x$ が $A$ の**集積点**（limit point）であるとは：$\forall\,x$ の近傍 $U$ について、$U$ が必ず $A$ と交わること。

次のようにもなる

![図 14](/posts/basic-topology-note-1/fig_14.png)

*図中の表記：的例外 = の例外*

改めて：$\forall\,x$ の穴あき近傍 $U\setminus\{x\}$ について、必ず $(A\setminus\{x\})\cap U\neq\varnothing$。

> **【Def（閉包）】**
>
> $\overline A$ が $A$ の閉包 $\iff$ $\overline A=A\cup\{x\mid x\text{ は }A\text{ の集積点}\}$。

> **【Thm】**
>
> $\overline A$ は $A$ を含むすべての閉集合の共通部分である：
> 
> $$\overline A=\bigcap_{\substack{B\text{ 閉}\\ A\subseteq B}}B\ \overset{\text{と書く}}{=\!=}\ D.$$
>

*証明.* $x\in\overline A$：(a) $x\in A$；または (b) $x$ が $A$ の集積点。

\(a\) $\Rightarrow x\in A\Rightarrow\forall B_i$ s.t. $x\in B_i$ $\Rightarrow x\in\bigcap B$。

\(b\) $\iff$ $x$ の任意の**開近傍** $U$ が $A$ と交わる。（開近傍も近傍の一種であり、近傍の中には必ず開近傍がある。）

> **【Def（開近傍）】**
>
> $U$ が $x$ の**開近傍**（open neighbourhood） $\iff$ $U$ が開集合で、かつ $U$ が $x$ の近傍。

$\big(\bigcap B\big)^c=\bigcup B^c$、$B^c\subset A^c$ より：

$$
\begin{aligned} x\in D&\iff \text{任意の }A\text{ を含む閉集合 }B\ (=U^c),\ x\in B\\ &\iff \forall\,\text{開集合 }U\ \text{s.t.}\ U^c\supseteq A,\ \text{ならば }x\in U^c\\ &\iff \forall\,\text{開集合 }U\ \text{s.t.}\ U\cap A=\varnothing,\ \text{ならば }x\notin U\\ &\iff \forall\,\text{開集合 }U\ \text{s.t.}\ x\in U,\ \text{ならば }U\cap A\neq\varnothing\qquad\text{（対偶）}\\ &\iff \forall\,x\text{ の開近傍 }U,\ \text{について }U\cap A\neq\varnothing\\ &\iff x\in\overline A. \end{aligned}
$$

$\square$

Explanation：① $\overline A=\bigcap_{B\text{ 閉}}B\Rightarrow\overline A$ は閉集合族の共通部分 $\Rightarrow\overline A$ は閉集合；② $A\subset\overline A$； ①② より $\Rightarrow$ ③ $\overline A$ は $A$ を含む**最小の閉集合**である。

**例 10**　 $\mathbb R^1$、ユークリッド位相。$A=\mathbb Q$ として $\overline A$ を求める：$\overline{\mathbb Q}=\mathbb R$。

*証明.* 背理法：$\overline{\mathbb Q}\neq\mathbb R$ とすると、$\mathbb R\setminus\overline{\mathbb Q}=$ 空でない開集合 $=$ 開球近傍の和集合 $=\bigcup B_{r_\alpha}(x_\alpha)$。 $B_{r_\alpha}(x_\alpha)\subset\mathbb R\setminus\overline{\mathbb Q}\subset\mathbb R\setminus\mathbb Q$ を取ると、開球 $B_{r_\alpha}(x_\alpha)$（$\Leftrightarrow$ 開区間 $(a,b)$）には有理数がなく、矛盾する。 $\square$

> **【Def（稠密）】**
>
> $A$ が**稠密**（dense） $\iff$ $\overline A=X$。例えば $\mathbb Q$ は $\mathbb R$ の稠密部分集合である。

$f:X\to\mathbb R$ を連続とし、$f$ の**台**（support）を定義する：

$$
\operatorname{Supp}(f)=\overline{\{x\in X\mid f(x)\neq0\}}.
$$

![図 15](/posts/basic-topology-note-1/fig_15.png)

$f$ は $\operatorname{Supp}(f)$ の外ではいたるところ零である。（$\operatorname{Supp}(f)$ だけに注目すればよい。）

## 2020-09-29

1\. 位相構造を与える $\iff$ 各程度の近くを与える $\iff$ すべての開集合を与える（satisfying 位相の公理）。これにより $f:X\to Y$ が連続かどうかが定義される。

$f:\mathbb R^n\to\mathbb R^m$ の連続性を思い出そう：$\iff\forall\,B_\varepsilon(f(x))\ \exists\,B_\delta(x)$ s.t. $f(B_\delta(x))\subset B_\varepsilon(f(x))$。

> **【Def（連続）】**
>
> $(X,\mathcal T_X)$、$(Y,\mathcal T_Y)$ を位相空間とする。$f:X\to Y$ が $x\in X$ で**連続**（continuous） $\iff$ $\forall\,f(x)\in V\in\mathcal T_Y$、$\exists\,x\in U\in\mathcal T_X$ s.t. $f(U)\subset V$。

$f\in C(X,Y)\iff f$ が $X$ の各点で連続。

大域的な連続性については、別の特徴づけがある。

> **【Thm】**
>
> 次は同値：① $f:X\to Y$ が連続；② 開集合の逆像が開集合；③ 閉集合の逆像が閉集合。

*証明.* ②$\Rightarrow$①：$x\in f^{-1}(\text{開集合})=$ 開集合、$f(x)\in$ 開集合。②$\iff$③。①$\Rightarrow$②：逆像の点はすべて内点である。 $\square$

**例 11**　 ① 離散位相 $\to Y$；$X\to$ 密着位相：どちらも連続。 ② $\mathrm{id}_X:(X,\mathcal T_1)\to(X,\mathcal T_2)$ が連続 $\iff\mathcal T_2\subseteq\mathcal T_1$ $\iff$ $\mathcal T_1$、$\mathcal T_2$ が連続。

**命題.** ① 恒等写像 $\mathrm{id}_X:X\to X$ は連続；② 連続写像の合成は連続。

> **【Def（圏）】**
>
> **圏**（category） $\mathcal C$ とは、次の 5 つのデータをいう：
>
> - **対象の集まり**：$\operatorname{Obj}(\mathcal C)$。$\operatorname{Obj}(\mathcal C)$ の成員を $\mathcal C$ の**対象**（object）と呼び、通常 $X,Y,Z,\dots\in\operatorname{Obj}(\mathcal C)$ と書く。
>
> - **射**：$\forall$ 二つの対象 $X,Y\in\operatorname{Obj}(\mathcal C)$ に対して、集合 $\operatorname{Hom}_{\mathcal C}(X,Y)$ を指定し、その元を $X$ から $Y$ への**射**（morphism）と呼び、$f:X\to Y$ と書く。
>
> - **射の合成則**：$\forall X,Y,Z\in\operatorname{Obj}(\mathcal C)$ に対して「射の合成則」を指定する。すなわち
> 
> $$\operatorname{Hom}_{\mathcal C}(X,Y)\times\operatorname{Hom}_{\mathcal C}(Y,Z)\xrightarrow{\ \circ\ }\operatorname{Hom}_{\mathcal C}(X,Z),\qquad (f,g)\longmapsto g\circ f,$$
>
> $f:X\to Y$、$g:Y\to Z$ の合成を $g\circ f:X\to Z$ と書く。
> 
> - **射の合成は結合的**：$\forall f:X\to Y$、$g:Y\to Z$、$h:Z\to W$、$h\circ(g\circ f)=(h\circ g)\circ f$。
>
> - **恒等射の存在**：$\forall X\in\operatorname{Obj}(\mathcal C)$ に対して射 $\mathrm{id}_X\in\operatorname{Hom}_{\mathcal C}(X,X)$ が存在し、$\forall f\in\operatorname{Hom}_{\mathcal C}(X,Y)$ について $f\circ\mathrm{id}_X=\mathrm{id}_Y\circ f=f$ を満たす。

**例 12**　 集合と写像からなる圏 $\mathsf{Set}$：対象 $=$ 集合；射 $=$ 集合間の写像；恒等射 $=$ 恒等写像。

**例 13**　 線形空間と線形写像の圏 $\mathsf{Vect}$：対象 $=$ 線形空間；$\operatorname{Hom}_{\mathsf{Vect}}(V,W)=\{$$V$ から $W$ へのすべての線形写像$\}$。

**例 14**　 Matrix $=\mathcal M$：

- $\operatorname{Obj}(\mathcal M)=\mathbb Z_{\ge0}$；

- 射：$\operatorname{Hom}_{\mathcal M}(n,m)=\{\text{すべての }m\times n\text{ 行列}\}$；

- 射の合成：$\forall A\in\operatorname{Hom}_{\mathcal M}(n,m)$、$B\in\operatorname{Hom}_{\mathcal M}(m,l)$（$A$ は $m\times n$ 行列、$B$ は $l\times m$ 行列）、 $B\circ A=BA$（行列の積）$\in\operatorname{Hom}_{\mathcal M}(n,l)$。

線形代数によれば、$\mathsf{Vect}$ と Matrix という二つの圏は圏同値である。

**例 15**　 位相空間と連続写像の圏 $\mathsf{Top}$：対象：位相空間；$\operatorname{Hom}_{\mathsf{Top}}(X,Y)=C(X,Y)$、連続写像。

**不変量の理論を構築する**：$\mathsf{Top}$ から別の圏への「撮影」。

![図 16](/posts/basic-topology-note-1/fig_16.png)

*図中の表記：范畴 = 圏、研究世界）= 研究対象の世界）、对象 = 対象、底片 = ネガ、照相 = 撮影*

ただし $\mathcal C$ には Obj の情報だけでなく $\operatorname{Hom}_{\mathcal C}$ の情報もある。

> **【Def（関手）】**
>
> $\mathcal C$ と $\mathcal D$ を二つの圏とする。$\mathcal C$ から $\mathcal D$ への**関手**（functor） $F$ とは、次のデータをいう：
>
> - 各 $X\in\operatorname{Obj}(\mathcal C)$ に対して $F(X)\in\operatorname{Obj}(\mathcal D)$ を指定する；
>
> - 各 $f\in\operatorname{Hom}_{\mathcal C}(X,Y)$ に対して $F(f)\in\operatorname{Hom}_{\mathcal D}(F(X),F(Y))$ を指定する、
>
> ただし次を満たす
>
> 1.  合成射の「撮影」$=$ 射の「撮影」の合成：$\forall f:X\to Y$、$g:Y\to Z$ について $F(g\circ f)=F(g)\circ F(f)$；
>
> 2.  恒等射を保つ：$\forall X\in\operatorname{Obj}(\mathcal C)$ について $F(\mathrm{id}_X)=\mathrm{id}_{F(X)}$。

![図 17](/posts/basic-topology-note-1/fig_17.png)

*図中の表記：范畴 = 圏、研究世界）= 研究対象の世界）、对象 = 対象、底片 = ネガ、照相 = 撮影*

**例 16**　 Matrix から $\mathsf{Vect}_f$ への関手 $F:\mathcal M\to\mathsf{Vect}_f$ がある。定義は：

- 対象レベルの「撮影」：$\forall n\in\mathbb Z_{\ge0}$ に対して $F(n)=\mathbb R^n$ と定義する；

- 射レベルの「撮影」：$\forall A\in\operatorname{Hom}_{\mathcal M}(n,m)$（$A$ は $m\times n$ 行列）に対して、$F(A)=$ 線形写像 $f_A:\mathbb R^n\to\mathbb R^m$ と定義する、

$$
f_A\begin{pmatrix}x_1\\ \vdots\\ x_n\end{pmatrix}=A\begin{pmatrix}x_1\\ \vdots\\ x_n\end{pmatrix}.
$$

①② がともに満たされることを要求すれば、これで関手が定義されたことになる。

**例 17**　 もうひとつ別の関手 $G:\mathsf{Vect}_f\to$ Matrix も用いる：

- 対象レベルの「撮影」：$\forall$ 線形空間 $V\in\operatorname{Obj}(\mathsf{Vect}_f)$ に対して $G(V)=\dim V$ と定義する；

- 射レベルの「撮影」：$\forall$ 線形写像 $f_A\in\operatorname{Hom}_{\mathsf{Vect}_f}(V,W)$ に対して、$G(f)=$ 先の基底に関する「表現行列」と定義する。 このような $G$ を書き下すために、あらかじめ $\mathsf{Vect}_f$ の各対象に基底を選んでおく。

線形代数は関手 $F$、$G$ を用いて、Matrix と $\mathsf{Vect}_f$ が圏同値であることを説明する。

**最も重要な一類の関手.** $\mathcal C$ を圏とし、**対象を一つ与える** $X\in\operatorname{Obj}(\mathcal C)$ と、関手 $h_X:\mathcal C\to\mathsf{Set}$（集合と写像の圏）が得られる。

![図 18](/posts/basic-topology-note-1/fig_18.png)

*図中の表記：函子 = 関手*

$h_X$ は次のように定義される：

- 対象レベルの「撮影」：$\forall Y\in\operatorname{Obj}(\mathcal C)$ に対して $h_X(Y)=\operatorname{Hom}_{\mathcal C}(X,Y)$ と定義する（$X$ は固定）；

- 射レベルの「撮影」：$\forall\varphi\in\operatorname{Hom}_{\mathcal C}(Y,Z)$ に対して $h_X(\varphi)\in\operatorname{Hom}_{\mathsf{Set}}(h_X(Y),h_X(Z))$ を定義する。すなわち $h_X(\varphi):\operatorname{Hom}_{\mathcal C}(X,Y)\to\operatorname{Hom}_{\mathcal C}(X,Z)$ は集合間の写像であり、$g\longmapsto\varphi\circ g$ と定義する。

$$
\boxed{\ \mathcal C\text{ における } X\xrightarrow{\ g\ }Y\xrightarrow{\ \varphi\ }Z\ }\qquad\text{すなわち}\quad h_X(\varphi)(g)=\varphi\circ g.
$$

$h_X(\varphi)$ は $g$ に作用する；$h_X(\varphi)$ は一つの射である：$X\to Y$ の写像から $X\to Z$ の写像への射。

**「カメラ」どうしの比較——関手間の自然変換.** $\mathcal C$ と $\mathcal D$ を圏（現実の空間、「ネガ」の空間）とし、$F,G:\mathcal C\to\mathcal D$ を $\mathcal C$ から $\mathcal D$ への関手とする。

比較：「ネガ」 $\mathcal C\xrightarrow{F}\mathcal D$ $\xrightarrow[\text{ネガ現像の過程を弱める}]{\text{ぼかす}}$ 「ネガ」 $\mathcal C\xrightarrow{G}\mathcal D$。

> **【Def（自然変換）】**
>
> 関手 $F$ から $G$ への**自然変換**（natural transformation） $h$ とは、次のデータをいう：$\forall\,\mathcal C$ の対象 $X$ に対して、$\mathcal D$ の射
> 
> $$h(X):F(X)\to G(X)\qquad\text{（$F$ を $X$ に作用させたものから、$G$ を $X$ に作用させたものへ）},$$
>
> を指定する。ただし $\mathcal C$ の任意の射 $\varphi:X\to Y$ に対して次の図式が（可換に）なること：
> 
> $$\begin{array}{ccc} F(X) & \xrightarrow{\ h(X)\ } & G(X)\\ \big\downarrow{\scriptstyle F(\varphi)} & & \big\downarrow{\scriptstyle G(\varphi)}\\ F(Y) & \xrightarrow{\ h(Y)\ } & G(Y) \end{array} \qquad\Longrightarrow\qquad G(\varphi)\circ h(X)=h(Y)\circ F(\varphi)\quad\text{（$F(X)$ から $G(Y)$ へ）}.$$
>
> $F$ から $G$ への自然変換をしばしば $h:F\Rightarrow G$ と書く。
>

![図 19](/posts/basic-topology-note-1/fig_19.png)

ごく自然にこのような図が描け、ごく自然に $h$ にこれを満たすよう要求する；二つの「撮影」$F$、$G$ の結果を比べるために用いる。

**圏論は役に立つのか？**

> **【Yoneda の補題】**
>
> $\mathcal C$ を圏、$X,Y$ を $\mathcal C$ の二つの対象とすると、$X,Y$ は二つの関手 $h_X:\mathcal C\to\mathsf{Set}$、$h_Y:\mathcal C\to\mathsf{Set}$ を与え、
> 
> $$T=\{\text{ }h_X\text{ から }h_Y\text{ へのすべての自然変換}\}\ \cong\ \operatorname{Hom}_{\mathcal C}(Y,X).$$
>

対象 $X\overset{\text{与える}}{\rightsquigarrow}$「カメラ」$h_X$、対象 $Y\rightsquigarrow$「カメラ」$h_Y$；二つの関手 $\xrightarrow{\text{比較}}$ 自然変換。$\cong$：この二つの集合は同じ大きさで、両者のあいだに全単射がある！

Explanation. この「自然な」全単射を構成しよう：**自然な写像**（Camera 間の比較の仕方）

$$
\operatorname{Hom}_{\mathcal C}(Y,X)\longrightarrow T.
$$

具体的には：各 $\varphi\in\operatorname{Hom}_{\mathcal C}(Y,X)$ に対して、$\varphi$ を使って関手 $h_X$ から $h_Y$ への**自然変換 $H$**（一方の関手から他方の関手へ「弱める」過程）を構成する。

![図 20](/posts/basic-topology-note-1/fig_20.png)

$H$ は次のように定義する：$\forall\,\mathcal C$ の対象 $Z$ に対して、$\mathsf{Set}$ の射 $H(Z)$ を定義する。図にすると：

$$
\begin{array}{ccc} h_X(Z) & \longrightarrow & h_Y(Z)\\ \| & & \|\\ \operatorname{Hom}_{\mathcal C}(X,Z) & & \operatorname{Hom}_{\mathcal C}(Y,Z)\\ \psi & \longmapsto & \psi\circ\varphi \end{array} \qquad\qquad Y\xrightarrow{\ \varphi\ }X\xrightarrow{\ \psi\ }Z
$$

すなわち $H(Z)(\psi)=\psi\circ\varphi$ と定義すれば、定義は完了する。$H$ が確かに自然変換であることは検証でき、これで $H$ の構成が終わる。 さらに、先の $\operatorname{Hom}_{\mathcal C}(Y,X)\to T$ が全単射であることも検証でき、これで Yoneda の補題が証明される。

Yoneda の補題を使うと、$h_X$、$h_Y$ が「同じ」関手 $\Rightarrow$ $X$ と $Y$ は $\mathcal C$ の中で「同じ」対象である、と証明できる。 （「同じ」とは：自然な写像 $\exists\,H:h_X\to h_Y$ があり、さらに $\mathcal H:h_Y\to h_X$ もあること——Camera の変換。）

![図 21](/posts/basic-topology-note-1/fig_21.png)

*図中の表記：从 = から、到 = へ、的所有函子（ = のすべての関手（*

Yoneda は言う：$h_X$ と $h_Y$ のあいだの関係の全体（自然な写像）$=$ $\mathcal C$ の中の $Y$ から $X$ への射の全体、すなわち

$$
T=\{\text{ }h_X\text{ から }h_Y\text{ へのすべての自然変換}\}\cong\operatorname{Hom}_{\mathcal C}(Y,X).
$$

**「系」**：関手 $h_X$ は対象 $X$ を決定する（Yoneda）。対象 $X$ を記述 or 決定するために（$X$ を解剖したり分析したりする必要はなく）、 $h_X$ というこの関手（Camera）の情報をよく調べるだけでよい。 そしてその情報は（研究対象を転換して）：$\forall$ 対象 $Z\longrightarrow h_X(Z)=\operatorname{Hom}_{\mathcal C}(X,Z)$。すなわち次を明らかにするだけでよい：

**$X$ から（$\mathcal C$ の中の）ほかの任意の対象へ、どんな射があるか。**  
$\Downarrow$  
重要な観念の転換

$$
\begin{array}{c|c} \text{集合論の観点} & \text{圏論の観点}\\ \hline \text{対象を記述する：}X & \text{調べる：}X\text{ とほかの対象 }Z\\ \Downarrow & \text{どんな射があるか}\\ \text{列挙する：}X\text{ がどんな元からなるか} & \\ \Downarrow & \\ \text{分解する：}X & \end{array}
$$

## 2020-10-06

## 1. 連続写像

- $f:X\to Y$ が連続 $\iff$ $f$ による開集合の逆像が開集合；

- 連続写像の合成は連続、$\mathrm{id}_X$ は連続 $\rightsquigarrow$ 位相空間と連続写像は圏 $\mathsf{Top}$ をなす。

局所（のデータ）から大域へ（のちにホモロジー論がより良い例を与える）。

> **【命題（貼り合わせ補題）】**
>
> $\{A_i\}$ が $X$ の有限閉被覆ならば、$f:X\to Y$ が連続 $\iff$ $\forall i$、$f$ を $A_i$ に制限した写像 $f|_{A_i}:A_i\to Y$ が連続。

![図 22](/posts/basic-topology-note-1/fig_22.png)

定義：$\{A_\alpha\}$ が $X$ の**被覆**（cover）をなす $\iff\bigcup_{\alpha\in I}A_\alpha=X$；さらに有限被覆、開被覆、閉被覆がある。

\# **包含写像**（inclusion map） $i_A:A\to X$（$A\subseteq X$、$A$ には部分空間位相を取る）を導入すると、$f|_A=f\circ i_A$。 実は、部分空間位相は $i$ を連続にする**最小の位相**である。

*証明.* 「$\Rightarrow$」：$f$ が連続で、包含写像は連続（部分空間）であるから、$f\circ i$ は連続。

「$\Leftarrow$」：$f|_{A_i}:A_i\to Y$ が連続であるとき、$f$ が連続であることを示す。すなわち $\forall\,Y$ の閉集合 $B$ について、$f^{-1}(B)$ が $X$ の閉集合であることを示せばよい。

$f|_{A_i}$ が連続であるから、$f|_{A_i}^{-1}(B)$ は $A_i$ の閉集合である。部分空間位相により、$f|_{A_i}^{-1}(B)=B_i\cap A_i$、$B_i$ は $X$ の閉集合。また $f^{-1}(B)\cap A_i=f|_{A_i}^{-1}(B)=B_i\cap A_i$ であるから

$$
\bigcup_{i\in I}\big(f^{-1}(B)\cap A_i\big)=f^{-1}(B)\cap\Big(\bigcup_{i\in I}A_i\Big)=f^{-1}(B)=\bigcup_{i\in I}(B_i\cap A_i)\quad\text{（有限個の閉集合の和集合）}\ =\ \text{閉集合}.
$$

証明終わり。 $\square$

上の補題は連続関数の構成によく使われる。

**例 18**　 凸多角形から $D^2=\{(x,y)\mid x^2+y^2\le1\}$ への同相写像を構成せよ。

Sol.

![図 23](/posts/basic-topology-note-1/fig_23.png)

任意の $\triangle ABC$、$\triangle DEF$ のあいだには同相写像がある：

![図 24](/posts/basic-topology-note-1/fig_24.png)

## 2 同相

> **【Def（同型）】**
>
> $\mathcal C$ を圏とする。$\mathcal C$ の射 $f:X\to Y$ が**同型**（isomorphism）であるとは、$\exists$ 射 $g:Y\to X$ が存在して $g\circ f=\mathrm{id}_X$ かつ $f\circ g=\mathrm{id}_Y$ を満たすことをいい、 $g$ を $f$ の逆と呼び $g=f^{-1}$ と書く。$\mathcal C$ の二つの対象 $X$ と $Y$ が同型であるとき $X\cong Y$ と書く。

- 圏 $\mathsf{Top}$（位相空間と連続写像）では、isomorphism を**同相写像**と呼ぶ；

- 圏 $\mathsf{Set}$（集合と写像）では、isomorphism を**全単射**と呼ぶ；

- 圏 $\mathsf{Vect}$ では、isomorphism を**線形同型**と呼ぶ。

「のちに」$\mathsf{Top}$ を研究し、そこから**ホモトピー圏**（homotopy category） $\mathcal H$ を取り出す。

**例 19**　 ① 開区間 $\cong\mathbb R^1\cong(-1,1)$。

## 3. 埋め込み

以前：幾何学的対象 $X\longrightarrow$ $\mathbb R^n$ の部分集合とみなし、① $X$ 自身の形、② $X$ を $\mathbb R^n$ の中にどう置くか $\rightsquigarrow$ $X$ をどう $\mathbb R^n$ に**埋め込む**か、に関心があった。

**例 20**　 $X=S^1=$ 円周、$\mathbb R^3$ への置き方はいろいろある：

![図 25](/posts/basic-topology-note-1/fig_25.png)

$S^1$ を $\mathbb R^3$ に置く仕方：**結び目理論**（knot theory）。

> **【Def（埋め込み）】**
>
> $f:X\to Y$ を連続な単射とし、$f(X)\subseteq Y$ には部分空間位相を取る。$g:X\to g(X)$、$x\mapsto f(x)$ とおく。 $g$ が同相写像ならば、$f$ を**埋め込み**（embedding）と呼ぶ（$f$ は $X$ と $f(X)$ を同相にする）。$f:X\hookrightarrow Y$ と書く。

解説：$g:X\to f(X)$ が同相写像であるための要請

1.  $g:X\to f(X)$（部分空間）が連続：$f:X\to Y$ が連続であることから得られる；

2.  $g^{-1}:f(X)\to X$ が連続：

$$
\begin{aligned} &\iff g^{-1}\text{ による開集合の逆像が開集合}\\ &\iff \forall\,X\text{ の開集合 }U,\ (g^{-1})^{-1}(U)=g(U)\text{ が }f(X)\text{ の開集合}\\ &\iff f(X\text{ の開集合})=f(X)\cap(Y\text{ のある開集合}). \end{aligned}
$$

## 4. さらなる位相構造

**① 非交和位相.** 互いに素な $X,Y$ を合わせて大きな位相空間 $X\cup Y$ をつくり、$X\sqcup Y$ と書く。その上の位相を次のように定義する

$$
\mathcal T_{X\sqcup Y}=\{U\cup V\mid U\in\mathcal T_X,\ V\in\mathcal T_Y\},\qquad\text{三つの公理を満たすことは明らか。}
$$

二つの自然な埋め込み $i_X:X\to X\sqcup Y$、$i_Y:Y\to X\sqcup Y$ がある。

**命題.** 任意の位相空間 $Z$ に対して、（全単射）

$$
\operatorname{Hom}_{\mathsf{Top}}(X\sqcup Y,Z)\cong\operatorname{Hom}(X,Z)\times\operatorname{Hom}(Y,Z),
$$

すなわち $X\to Z$、$Y\to Z$ を合わせたものである。

![図 26](/posts/basic-topology-note-1/fig_26.png)

**② 積位相.** $\mathsf{Set}$ の圏では、なぜデカルト積 $X\times Y$（多変数写像）を導入するのか？$\mathsf{Set}$ の圏では、$Z\xrightarrow{f}X\times Y$ は成分 $Z\xrightarrow{f_X}X$、$Z\xrightarrow{f_Y}Y$ で決まる。**射影**（projection）

$$
p_X:X\times Y\to X,\ (x,y)\mapsto x;\qquad p_Y:X\times Y\to Y,\ (x,y)\mapsto y;\qquad f_X=p_X\circ f,\quad f_Y=p_Y\circ f.
$$

![図 27](/posts/basic-topology-note-1/fig_27.png)

$\mathsf{Top}$ の圏でも同じことをしたい：$X\times Y$ に位相を与えて $p_X$、$p_Y$ が連続になるようにする必要がある（$f$、$f_X$、$f_Y$ が連続だから）。すなわち

$$
p_X^{-1}(U_X)=U_X\times Y,\qquad p_Y^{-1}(U_Y)=X\times U_Y\quad\text{が開集合}.
$$

開集合は共通部分を取れる $\Rightarrow U_X\times U_Y$ は開集合 $\Longrightarrow$ さらに任意の和集合も取れる。

> **【Def（積位相）】**
>
> $X\times Y$ 上の**積位相**（product topology）：
> 
> $$\mathcal T_{X\times Y}=\Big\{\bigcup_{\lambda\in\Lambda}U_{X_\lambda}\times U_{Y_\lambda}\ \Big|\ U_{X_\lambda}\in\mathcal T_X,\ U_{Y_\lambda}\in\mathcal T_Y\Big\}.$$
>

**例 21**　 $\mathbb E^1\times\mathbb E^1\cong\mathbb E^2$。

**③ 商位相.** 「貼り合わせ」の操作。

思い出そう：数学のいたるところに同様の「商」空間がある。

![図 28](/posts/basic-topology-note-1/fig_28.png)

*図中の表記：线代 = 線形代数、商空间 = 商空間、数论 = 整数論*

まず、人々はある元どうしを区別しないことを望む。

> **【Def（同値関係）】**
>
> 同値関係 $\to$ 点の組の集合 $R\subset X\times X$：
>
> 1.  反射律：$(x,x)\in R$；
>
> 2.  対称律：$(x,y)\in R\Rightarrow(y,x)\in R$；
>
> 3.  推移律：$(x,y)\in R$、$(y,z)\in R\Rightarrow(x,z)\in R$。

さらに、人々は点の組を区別しないことを望む。

$X$ 上の同値関係 $R$ に対して、$x\sim y\iff(x,y)\in R$ と書く。$\forall x\in X$ に対して

$$
[x]:=\{y\in X\mid y\sim x\},
$$

を $x$ の属する**同値類**（equivalence class）と呼ぶ。$[x]$ は $X$ の部分集合で、$[x]=[y]\iff x\sim y$。

すべての同値類を集めて集合にしたもの $\Rightarrow$ **商集合**（quotient set）（$X$ の部分集合族）を $X/{\sim}$ と書く。例えば

$$
\{x_1,x_2,x_3,x_4,x_5\}\longrightarrow\big\{\{x_1\},\{x_2,x_3\},\{x_4,x_5\}\big\}.
$$

自然な写像 $q:X\to X/{\sim}$、$x\mapsto[x]$ がある（**商写像**（quotient map））。

商集合 $X/{\sim}$ の自然な位相（$q$ が連続であることを要求する）：$q$ が連続 $\iff$ $X/{\sim}$ の開集合 $V$ の逆像 $q^{-1}(V)$ が開集合。 $X$ の分割は有限 $\Rightarrow$ $X/{\sim}$ の分割（位相）は大きすぎてはならない。最大の位相 $\rightarrow$ 商位相：

> **【Def（商位相）】**
> 
> $$\mathcal T_{X/\sim}=\{V\subset X/{\sim}\mid q^{-1}(V)\text{ は }X\text{ の開集合}\}.$$
>

> **【Motivation】**
>
> $\mathsf{Top}$ の圏には対象 $(X,\mathcal T_X)$、$(X/{\sim},\mathcal T_{X/\sim})$ がある——商空間をどう特徴づけるか？ Yoneda：$X/{\sim}$ からほかの位相空間への写像を調べる。

**定理.** $f:X/{\sim}\to Y$ はいつ連続か？

$$
f:X/{\sim}\to Y\ \text{が連続}\iff f\circ q:X\to Y\ \text{が連続}.
$$

*証明.* 「$\Rightarrow$」：$f$ が連続であるとし、$q$（$\mathcal T_{X/\sim}$ の定義により）が連続であるから、$f\circ q$ は連続。

「$\Leftarrow$」：$f\circ q$ が連続であるとき、$f$ が連続であることを示す。$\forall\,Y$ の開集合 $V$ について、$f^{-1}(V)\in\mathcal T_{X/\sim}$ を示す。ところが

$$
f^{-1}(V)\in\mathcal T_{X/\sim}\iff q^{-1}\big(f^{-1}(V)\big)=(f\circ q)^{-1}(V)\in\mathcal T_X,
$$

後者は $f\circ q$ の連続性により成り立つ。 $\square$

## 2020-10-13

## 商位相

$X$ を位相空間とし、いくつかの貼り合わせを行う。貼り合わせの記述：同値関係 $\sim$ を定義し、商集合 $X/{\sim}=\{[x]\mid x\in X\}$、$[x]=[y]\iff x\sim y$。

写像 $X\xrightarrow{\ q\ }X/{\sim}$、$x\mapsto[x]$：貼り合わせ写像、特殊な商写像。商位相は、貼り合わせ写像を連続にする**最大の位相**である：

$$
\mathcal T_{X/\sim}=\{V\subset X/{\sim}\mid q^{-1}(V)\text{ は }X\text{ の開集合}\},\qquad (X/{\sim},\mathcal T_{X/\sim})\text{ は{商空間}（quotient space）}.
$$

空間の研究 $\longrightarrow$ 「貼り合わせ」後の空間が元の空間のある性質を引き継ぐかどうか。

$f:X\to Y$ を全射とし、$\tau_Y$ を $f$ が定める強い位相とする：$f$ が商写像 $\iff$（$U\subseteq Y$ が開集合 $\iff f^{-1}(U)\subseteq X$ が開集合）。

> **【Thm】**
>
> $f:X/{\sim}\to Y$ が連続 $\iff$ $f\circ q:X\to Y$ が連続。

$X/{\sim}\to Y$ の連続写像を構成するには、$X\to Y$ の連続写像を構成すればよい。**$X$ 上で「同値」な点を同じ値に写す**こと。

![図 29](/posts/basic-topology-note-1/fig_29.png)

集合のレベルでは：$f:X\to Y$ が $X/{\sim}$ に降りる $\iff\forall x\sim y$ について $f(x)=f(y)$。これにより（集合としての同型）

$$
\operatorname{Hom}_{\mathsf{Top}}(X/{\sim},Y)\cong\{\tilde f\in\operatorname{Hom}_{\mathsf{Top}}(X,Y)\mid\forall x\sim y\ \text{について}\ \tilde f(x)=\tilde f(y)\},
$$

$$
\{f\in C(X/{\sim},Y)\}\cong\{\tilde f\in C(X,Y)\mid\forall x\sim y\ \text{について}\ \tilde f(x)=\tilde f(y)\}.
$$

後者の条件を満たすとき、$\tilde f$ は $\sim$ と**両立する**という。

**例 22** （「餃子を包む」）　 $D^2=\{(x,y)\mid x^2+y^2\le1\}$、$\partial D^2=\{(x,y)\mid x^2+y^2=1\}$。

貼り合わせ $\iff$ 同値関係の定義：$A$ をつまんで一点にする（$A\subset X$）、すなわち $A$ を一つの同値類にする：

$$
x\overset{A}{\sim}y\iff x=y\ \text{または}\ x,y\in A, \qquad\text{このとき}\quad X/A=X/{\overset{A}{\sim}}.
$$

$S^2\cong D^2/\partial D^2$ を示す。$\partial D^2$ と両立する写像 $\tilde f:D^2\to S^2$ を構成すればよい。

![図 30](/posts/basic-topology-note-1/fig_30.png)

$$
\tilde f(r\cos\theta,r\sin\theta)=\Big(\sqrt{1-(2r-1)^2}\cos\theta,\ \sqrt{1-(2r-1)^2}\sin\theta,\ 2r-1\Big).
$$

$\tilde f$ が連続で、$\partial D^2$ と両立することは容易にわかる。集合のレベルで、$f:D^2/\partial D^2\to S^2$ は単射かつ全射である（$f$ は全単射）。

最後に $f$ が同相写像であることを示す必要があるが、次の定理が使える：**$f:X\to Y$ が連続な全単射で、$X$ が compact、$Y$ が Hausdorff ならば、$f$ は同相写像である。**

## 2 Hausdorff 空間

**例 23**　 $X$ を無限集合とし、補有限位相 $\mathcal T_f$ を与える。Euclid $\mathbb R^1$ への連続写像にはどんなものがあるか？ A：定値写像だけ。

![図 31](/posts/basic-topology-note-1/fig_31.png)

*証明.* そうでないとして、像に二点 $a,b$ があるとする。二つの開球で $a,b$ を分けることは容易に描ける：$a\in U\mathrel{\underset{\text{open}}{\subset}}\mathbb R$、$b\in V\mathrel{\underset{\text{open}}{\subset}}\mathbb R$、$U\cap V=\varnothing$。

$$
\Rightarrow f^{-1}(U)\cap f^{-1}(V)=\varnothing,\qquad f^{-1}(U)\subset X-f^{-1}(V).
$$

$f^{-1}(U)$ は補有限なので無限；したがって $X-f^{-1}(V)$ は無限。ところが $\mathcal T_f$ は $X-f^{-1}(\text{開集合})$ が有限であることを要求するので、矛盾する。 $\square$

このような位相は「面白くない」。このような位相には関心がない：**どの開集合も大きすぎ、その数が少なすぎる**。

そこで以後は位相に制限を加え、**まず $\mathbb R^n$ に似た空間を研究する**。証明では $\mathbb R^n$ の任意の二点 $a,b$ を**開集合**で分離できることを使った $\hookrightarrow$ 二点 $a,b$ を分離する：

- 幾何学的観点：$\exists$ 互いに素な二つの開集合で、それぞれ $a,b$ の一方を含むもの；

- 代数的観点：$\exists$ 連続写像 $f:X\to\mathbb R$ で $f(a)\neq f(b)$ となるもの。

> **【Def（Hausdorff）】**
>
> $\forall a\neq b\in X$ に対して、$\exists$ 互いに素な二つの開集合でそれぞれ $a,b$ の一方を含むものがあるならば、$X$ は **Hausdorff 空間**（Hausdorff space）である。

> **【命題】**
>
> $X$ が Hausdorff 空間 $\iff$ 対角線 $\Delta=\{(x,x)\mid x\in X\}$ が積空間 $X\times X$ の閉部分集合。

*証明.* 「$\Leftarrow$」：$\forall(x,y)\in X\times X-\Delta$、$x\neq y$。

$$
\begin{aligned} \Delta\text{ が }X\times X\text{ の閉部分集合}&\iff X\times X-\Delta\text{ が }X\times X\text{ の開集合}\\ &\iff\forall x\neq y\in X,\ \exists\,\text{開集合 }U=\bigcup_\lambda U_\lambda\times V_\lambda\subset X\times X-\Delta,\ (x,y)\in U. \end{aligned}
$$

すると $(x,y)\in$ ある一つの $U_\lambda\times V_\lambda\subset X\times X-\Delta$、$x\in U_\lambda$、$y\in V_\lambda$、かつ $U_\lambda\cap V_\lambda=\varnothing$ （なぜなら $x\in U_\lambda\cap V_\lambda$ ならば $(x,x)\in U_\lambda\times V_\lambda$ かつ $(x,x)\in\Delta$ となるから）。

![図 32](/posts/basic-topology-note-1/fig_32.png)

$\square$

**例 24**　 $Y$ を Hausdorff 空間、$f,g\in C(X,Y)$ とする。$f,g$ が同じ値をとる点の集合：$\{x\mid f(x)=g(x)\}$ は $X$ の**閉集合**である。

*証明.* $X\xrightarrow{f\times g}Y\times Y$、$x\mapsto(f(x),g(x))$ を考える。成分写像を考えると：$f,g$ の成分が連続 $\iff f\times g$ が連続。 $Y$ が Hausdorff なので $\Delta$ は閉集合であり、$\{x\mid f(x)=g(x)\}=(f\times g)^{-1}(\Delta)$ は閉集合である。 $\square$

Q：どんな空間が Hausdorff か？ A：距離空間はすべて Hausdorff（$T_2$ & $T_4$）である。$T_4$：任意の二つの閉部分集合を分離できる。

証明：$\forall X$ の互いに素な二つの閉部分集合 $A,B$ に対して、互いに素な開集合 $U,V$ が存在して $A,B$ を分離する。

Review：距離空間 $(X,d)$ では、$\forall a\in X$ について $d(a,\cdot)$ は連続関数；$\forall$ 閉集合 $A$ について $d_A(x)=\inf\{d(a,x)\mid a\in A\}$ は連続。 $\mathbb R$ の開／閉集合の $d(a,\cdot)$、$d_A$ による逆像を取って、構成に用いる。

*証明.* 明らかに、一点集合は閉集合：$\big(d(a,\cdot)\big)^{-1}(\{0\})=\{a\}$ は閉集合。$A,B$ を分離する開集合を構成する：

$$
U=\{x\mid d_A(x)< d_B(x)\}=(d_A-d_B)^{-1}\big((-\infty,0)\big)=\text{開集合}\quad(d_A-d_B\text{ は連続、}(-\infty,0)\text{ は開}),
$$

$$
V=\{x\mid d_A(x)>d_B(x)\}\ \text{開集合}.
$$

$U,V$ が $A,B$ を分離することは容易にわかる。 $\square$

（上の性質を定義する）

> **【Def（$T_4$）】**
>
> $\forall$ 閉集合 $A,B$ s.t. $A\cap B=\varnothing$ に対して、開集合 $U,V$ が存在して $A\subseteq U$、$B\subseteq V$、かつ $U\cap V=\varnothing$ となる。

![図 33](/posts/basic-topology-note-1/fig_33.png)

> **【Def（$T_2$、Hausdorff）】**
>
> $\forall x\neq y\in X$ に対して、開集合 $U,V$ が存在して s.t. $x\in U$、$y\in V$、かつ $U\cap V=\varnothing$。

> **【Urysohn の補題】**
>
> $X$ が $T_4$ 空間（幾何寄り）$\iff$ $\forall$ 互いに素な閉集合 $A,B$ は、（代数的に）$A,B$ の二つの閉集合を分離できる：$\exists$ 連続写像 $f:X\to[0,1]$ s.t. $f|_A=0$、$f|_B=1$。

![図 34](/posts/basic-topology-note-1/fig_34.png)

*図中の表記：等高线 = 等高線*

## 3 コンパクト性

$\mathbb R^n$ での一般化：ある種の有限性。

> **【Def（コンパクト）】**
>
> 位相空間 $X$ の任意の**開被覆**に対して、$\exists$ **有限部分被覆** $\iff$ $X$ は**コンパクト**（compact）：
> 
> $$\forall\,X\subseteq\bigcup_{U\in\mathcal U}U,\quad\exists\,\mathcal V\subseteq\mathcal U=\{U_\alpha\mid\alpha\in\text{添字集合 }I\}\ \text{s.t.}\ \bigcup_{i=1}^nU_{\alpha_i}\supseteq X.$$
>

**閉集合**の言葉でも述べられる：$X$ がコンパクト $\iff$ $\forall\,X$ の閉集合族 $\{B_\alpha\mid\alpha\in I\}$ について、$\bigcap_{\alpha\in I}B_\alpha=\varnothing$ ならば、$\exists$ 有限個の $B_{\alpha_i}$ で $\bigcap_{i=1}^nB_{\alpha_i}=\varnothing$。

（1930 年代にコンパクトの定義が確定した。）

$$
\begin{array}{l|l} \text{集合の圏 }\mathsf{Set}\text{ では} & \mathsf{Top}\\ \hline X\text{ が有限集合} & X\text{ がコンパクト}\\ \iff X\text{ の任意の被覆が有限部分被覆をもつ} & \iff X\text{ の任意の開被覆が有限部分被覆をもつ} \end{array}
$$

「コンパクト」はある種の「有限性」である。より一般の圏：$X\in\operatorname{Obj}$ がコンパクト（対応する定義が存在する）。

**Discussion.**

① $\mathbb E^n$ はコンパクトでない。構成：$\mathcal U=\{B_n(0)\mid n\in\mathbb Z_{\ge0}\}$、任意の有限部分被覆 $\bigcup_{i=1}^nB_{\alpha_i}(0)=B_{\max\{\alpha_i\}}(0)\subset\mathbb R^n$。

② （$X$ 無限集合、$\mathcal T_c$ 補可算位相）のコンパクト性：可算個の異なる元 $x_1,x_2,\dots,x_i,\dots$、$i\in\mathbb N$ を取る。 $\{x_k,x_{k+1},\dots\}$ を閉集合 $B_k$ と定義する（補集合が補可算 $\Rightarrow$ 補集合は開）。すると $\bigcap_{i=1}^nB_{\alpha_i}=B_{\max\{\alpha_i\}}\neq\varnothing$：任意の有限個の共通部分は空でない。

Q：部分空間のほうがよく出てくる。部分空間のコンパクト性は？

> **【Def（コンパクト部分集合）】**
>
> $A$ が $X$ の**コンパクト部分集合**（compact subset） $\iff$ $(A,\mathcal T_A\ \text{部分空間位相})$ がコンパクト $\iff$ $\forall\,A$ の $X$ における（$X$ の開集合による）開被覆に対して、$\exists\,A$ の有限部分被覆。

二つ目の $\iff$：「$\Rightarrow$」は trivial、「$\Leftarrow$」は示せる——$A$ の開集合とは $A$ と $X$ の開集合との共通部分であるから。 Def（$A$ の $X$ における開被覆）：$X$ の開集合で $A$ を覆うこと。

> **【命題】**
>
> $X$ がコンパクトならば、$X$ の任意の閉部分集合はコンパクトである。

![図 35](/posts/basic-topology-note-1/fig_35.png)

*証明.* $\forall\,X$ の開集合からなる $A$ の開被覆 $\mathcal U$ に対して、$\mathcal U\cup\{A^c\}$（$A^c$ は開）は $X$ の開被覆である。 $X$ がコンパクト $\Rightarrow\mathcal U\cup\{A^c\}$ には $X$ の有限部分被覆 $\mathcal V\subseteq\mathcal U\cup\{A^c\}$ がある。 すると $\mathcal V-\{A^c\}$ は $X-A^c=A$ の有限部分被覆であり、$\mathcal V-\{A^c\}\subseteq\mathcal U$。 ゆえに $A$ は $X$ のコンパクト部分集合である $\iff A$ は部分空間としてコンパクト。 $\square$

> **【命題】**
>
> Hausdorff 空間のコンパクト部分集合はすべて閉集合である。

*証明.* $A$ を Hausdorff 空間 $X$ のコンパクト部分集合とする。$A^c$ の各点が $A^c$ の内点であること、すなわち $\forall y\in A^c$、$\exists$ 開集合 $V$ s.t. $y\in V\subseteq A^c$ を示す（$A$ と $y$ を分離することが要求される）。

![図 36](/posts/basic-topology-note-1/fig_36.png)

*図中の表記：的有限子覆盖 = の有限部分被覆*

Hausdorff（二点を分離できる）により：$\forall a\in A$、$\exists\,U_y^a$、$V_y^a$ が $a,y$ を分離する。すると $\bigcup_{a\in A}U_y^a\supseteq A$ であり、$A$ の開被覆がある。 $A$ がコンパクトなので、$\exists\{U_y^{a_i}\}_{i=1}^n$ が $A$ の有限部分被覆となる。すると

$$
\bigcap_{i=1}^nV_y^{a_i}\ \overset{\text{def}}{=\!=}\ V_y\quad\text{（開集合の{有限}個の共通部分でなければ開集合とは限らない）}.
$$

$V_y\cap U_y^{a_i}=\varnothing$ であるから $V_y\cap\big(\bigcup_{i=1}^nU_y^{a_i}\big)=\varnothing$、すなわち $\exists\,V_y$ s.t. $y\in V_y$、$V_y\cap A=\varnothing$：$y$ と $A$ が分離された。 $\square$

> **【Thm】**
>
> コンパクト空間の連続写像による**像**はコンパクト：$f:X\to Y$ が連続で $X$ がコンパクト $\Rightarrow f(X)$ はコンパクト（$Y$ の部分空間）。

*証明.* $f(X)$ の $Y$ における任意の開被覆 $\mathcal V=\{V_\alpha\}$ が有限部分被覆をもつことを示せばよい。 $f$ が連続なので $f^{-1}(V_\alpha)\mathrel{\underset{\text{open}}{\subset}}X$、$\{f^{-1}(V_\alpha)\}$ は $X$ の開被覆；$\exists\{f^{-1}(V_{\alpha_i})\}_{i=1}^n$ が $X$ の有限開被覆となる。すると

$$
f(X)\subseteq\bigcup_{i=1}^nf\big(f^{-1}(V_{\alpha_i})\big)\subseteq\bigcup_{i=1}^nV_{\alpha_i},
$$

$f(X)$ には有限開被覆がある。 $\square$

> **【$\bigstar$ Thm】**
>
> $X$ を compact、$Y$ を Hausdorff、$f:X\to Y$ を連続とする。すると $f$ が全単射 $\Rightarrow f$ は同相写像。

*証明.*

$$
B\ \text{閉}\ \overset{\ X\text{ コンパクト}\ }{\Longrightarrow}\ B\ \text{コンパクト}\ \xRightarrow[\text{コンパクト空間の像はコンパクト}]{\ f\text{ 連続}\ }\ f(B)\ \text{コンパクト}\ \xRightarrow[T_2\text{ 空間のコンパクト集合は閉}]{\ Y\text{ Hausdorff}\ }\ f(B)\ \text{閉},
$$

すなわち $f^{-1}$ は連続。 $\square$

**例 25**　 ① $X$ がコンパクト $\Rightarrow$ $X/{\sim}$ もコンパクト（コンパクト空間の商空間はコンパクト）：$q:X\to X/{\sim}$ が連続で $X$ がコンパクトなので、$q(X)$ はコンパクト。ゆえに $D^2/\partial D^2$ はコンパクト。

② Hausdorff 空間の部分集合もまた Hausdorff：$\exists\,U,V$ が $a_1,a_2\in A$ を分離する $\Rightarrow U\cap A$、$V\cap A$ は $A$ の開集合（部分空間）で $a_1,a_2$ を分離する $\Rightarrow$ 部分空間は Hausdorff。 ゆえに $S^2$ は Hausdorff；$\bigstar$ Thm を使って $D^2/\partial D^2\cong S^2$ が得られる。

## 2020-10-20

## 1 コンパクト

$X$ がコンパクト $\iff$ $X$ の任意の開被覆が有限部分被覆をもつ。局所的な構成から大域的な構成へつなぐ橋を提供する。

$X$ 上に対象 $f$ を構成する：局所的な $U_\alpha$ 上ではすでに $f_\alpha$ が構成されているとき、族 $\{f_\alpha\}$ をどう貼り合わせるか？ $X$ がコンパクト $\Rightarrow\{U_\alpha\}$ には有限部分被覆があり、$X=\bigcup_{i=1}^nU_{\alpha_i}$、有限個の $\{f_{\alpha_i}\}_{1\le i\le n}$ を貼り合わせるだけでよい （コンパクト空間の利点；コンパクトでない空間はもっと複雑）。**「被覆」という観点は、影響が深く遠い。**

> **【Thm】**
>
> $X,Y$ がコンパクトならば、$X\times Y$ もコンパクトである。

![図 37](/posts/basic-topology-note-1/fig_37.png)

*図中の表記：若 = もし、为 = である、的一个开覆盖 = の開被覆、乘积空间内开集定义）= 積空間の開集合の定義）*

*証明.* これらの $U_{\alpha_i}\times V_{\alpha_i}$ を取り出して、より大きな開被覆 $\{U_{\alpha_i}\times V_{\alpha_i}\}_{\alpha\in\Lambda,\,i\in I}=\mathcal U'$ をつくる。 $\mathcal U'$ が有限部分被覆をもつことを示せば、$\mathcal U$ は必ず有限部分被覆をもつ。

![図 38](/posts/basic-topology-note-1/fig_38.png)

$\forall x\in X$、$\forall y\in Y$ に対して、$\exists\,\mathcal U'$ の成員で、$U_y\times V_y\ni(x,y)$ と書けるものがある。すると $\{V_y\}_{y\in Y}$ は $Y$ の開被覆をなす。 $Y$ がコンパクトなので、$\exists$ 有限部分被覆 $\{V_{y_i}\}_{i=1}^n$ が得られる。$U_x=\bigcap_{i=1}^nU_{y_i}$ とおくと

$$
U_x\times Y\subseteq\bigcup_{i=1}^nU_{y_i}\times V_{y_i}.
$$

$U_x$ は $X$ の開集合であり、$\{U_x\}_{x\in X}$ は $X$ の開被覆をなすので、有限部分被覆 $\{U_{x_k}\}_{k=1}^m$ がある。すると

$$
\bigcup_{k=1}^mU_{x_k}\times Y\supseteq X\times Y,\qquad\text{すなわち}\quad X\times Y\subseteq\bigcup_{k=1}^m\bigcup_{i=1}^{n_k}U_{y_i^{(k)}}\times V_{y_i^{(k)}},
$$

有限部分被覆がある。 $\square$

これにより $\mathbb E^n$ のコンパクト部分集合を完全に特徴づけられる：

> **【Thm（Heine–Borel）】**
>
> $K\subset\mathbb R^n$ がコンパクト $\iff$ $K$ が $\mathbb R^n$ の有界閉部分集合。

*証明.* 「$\Rightarrow$」：$K$ がコンパクト $\xrightarrow{\text{Hausdorff のコンパクト集合は閉}}$ $K$ は閉。$K$ の $\mathbb R^n$ における開被覆を考え、$\{B_n(0)\mid n\in\mathbb N^*\}$ という開被覆を考える。 $K$ がコンパクト $\to$ 有限部分被覆 $\{B_{n_i}(0)\}_{i=1}^t$ が存在し、$K\subseteq B_{\max\{n_i\}}(0)$、したがって有界。

「$\Leftarrow$」：$K$ を $\mathbb R^n$ の有界閉集合とし、$K$ がコンパクトであることを示す。$\exists\,I=[a_1,b_1]\times\dots\times[a_n,b_n]\supset K$。 Review：微積分では $[a,b]$ はコンパクト；積空間はコンパクト $\Rightarrow I$ はコンパクト；コンパクト空間の閉部分集合はコンパクト。Q.E.D. $\square$

**例 26**　 $S^n=\{(x_1,\dots,x_{n+1})\mid\sum x_i^2=1\}$：$S^n$ は有界；$S^n=f^{-1}(\{1\})$、$f(\vec x)=d(\vec x,\vec 0)$ $\Rightarrow S^n$ は閉集合。したがって $S^n$ はコンパクト。

**例 27**　 直交群 $O(n)=\{A\in M_{n\times n}(\mathbb R)\mid AA^{\mathsf T}=I\}$。$O(n)$ は $\mathbb R^{n\times n}$ に埋め込める：$O(n)\subset M_{n\times n}(\mathbb R)\cong\mathbb E^{(n^2)}$、ユークリッド空間から位相を得る。

1.  $A=(a_{ij})_{1\le i,j\le n}$、$A$ が直交なら行ベクトルの長さは 1、すなわち $\sum_{j=1}^na_{ij}^2=1$（$a_{ij}$ は $\mathbb E^{n\times n}$ への射影に対応する）。

    すると $\sum_i\sum_ja_{ij}^2=n$：$\mathbb E^{n\times n}$ の中の球面であり、したがって $O(n)$ は有界。

2.  $f:M_{n\times n}\to M_{n\times n}$、$f(A)=AA^{\mathsf T}$、$f$ は連続。$O(n)=f^{-1}(\{I_n\})$（$\{I_n\}$ は一点集合）なので、$O(n)$ はコンパクト。

さらにユニタリ群 $U(n)$ もコンパクトであることが示せる。

> **【系（最大最小値の定理）】**
>
> コンパクト空間（空でない）上の連続関数には、必ず最大値・最小値がある。

*証明.* $K$ をコンパクト、$f\in C(K,\mathbb E)$ とする $\xRightarrow[\text{像はコンパクト}]{\text{コンパクト空間}}$ $f(K)$ は $\mathbb E$ のコンパクト集合 $\overset{\text{Heine--Borel}}{\Longrightarrow}$ $f(K)$ は $\mathbb E$ の有界閉集合 $\Rightarrow M=\sup f(K)$ が存在する。

$M\in f(K)$ を示す。背理法：$M\notin f(K)$ とすると、$f(K)$ が閉なので $\exists\,B_\delta(M)\subset f(K)^c$ となり、$M=\sup f(K)$ に矛盾する。 $\square$

さまざまな最適化において、最大最小値の存在を証明するには、一般に最大最小値の定理を使う。

## 2. 連結

思い出そう：**最も直接的な位相不変量：連結成分の個数**。連結を定義してみる：

- ① いくつかの塊に分けられていない：**連結**（connected）；

- ② 任意の二点のあいだに「通路」がある：**弧状連結**（path-connected）。

> **【定義 ①（連結）】**
>
> $X$ が、空でない互いに素な二つの**開集合**の和集合に分解できない。

$$
\begin{aligned} X\ \text{が連結でない}&\iff X\text{ が }U,V\text{ の非交和に分割され、}U,V\text{ が空でなく、かつ }U,V\text{ が互いの集積点を含まない}\\ &\iff X\text{ が }U,V\text{ の非交和に分割され、}U,V\text{ が自分自身の集積点を含む}\\ &\iff X=U\cup V,\ U\cap V=\varnothing,\ \text{かつ }U,V\text{ が閉}\\ &\iff X=U\cup V,\ U\cap V=\varnothing,\ \text{かつ }U,V\text{ が開}\qquad\text{（閉の補集合は開）}. \end{aligned}
$$

> **【Thm（互いに同値な主張）】**
> 
> $$\begin{aligned} X\ \text{が連結}&\iff X\text{ は空でない互いに素な二つの開部分集合の和集合に分解できない}\\ &\iff X\text{ は空でない互いに素な二つの閉部分集合の和集合に分解できない}\\ &\iff X\text{ は開かつ閉であるような空でない真部分集合を含まない}\\ &\iff X\text{ の開かつ閉の部分集合は次のみ：}X\text{ と }\varnothing. \end{aligned}$$
>

同相な物体の連結性は一致する。なぜなら**開集合・閉集合が対応する**から（コンパクト性、Hausdorff 性についても同様）：連続写像は引き裂かず、貼り合わせない。 連結性を使って同相でないことを示せる。

> **【Thm】**
>
> 連結空間の連続写像による像は連結である。

*証明.* 背理法。$f(X)$ が部分空間位相で連結でないとすると、$\exists\,f(X)=W_1\cup W_2$、$W_1\cap W_2=\varnothing$、$W_{1,2}\neq\varnothing$ かつ開。 すると $f^{-1}(W_1)\cup f^{-1}(W_2)=X$ は分割となり、矛盾する。 $\square$

**系.** 連結空間の商空間は連結：$q:X\to X/{\sim}$ は連続かつ全射なので、$X/{\sim}$ は連結。

**系 2.** 同相な空間の連結性は等しい。

**$\mathbb E^1$ の連結部分集合の議論.**

> **【Thm】**
>
> （$\mathbb E^1$ の）連結部分集合は必ず区間 $(a,b)$、$(a,b]$、$[a,b)$、$[a,b]$ である。$a,b\in\mathbb R\cup\{-\infty,+\infty\}$。

*証明.* $A$ を連結とし、$a=\inf A$（または $-\infty$）、$b=\sup A$（または $+\infty$）とする。

① $\forall c\in(a,b)$ について必ず $c\in A$ であること（すると $A$ は必ず区間）を示す。$c\notin A$ とすると、$A\cap(-\infty,c)$ と $A\cap(c,+\infty)$ は $A$ の分割になる。 $c>\inf A$ より $\exists\,x\in(\inf A,c)$ なので、この分割は空でなく開であり、$A$ は連結でないことになって矛盾。よって $(a,b)\subset A$。 $\inf$、$\sup$ の定義から $A\subset[a,b]$、したがって必ず区間である（端点だけを議論すればよい）。

② $(a,b)$、$(a,b]$、$[a,b)$、$[a,b]$ がすべて連結であることを示す。

(2.1) $(a,b)\cong\mathbb E$ なので、$\mathbb E$ が連結であることを示す。$\mathbb E$ が連結でないとすると、$\exists\,\mathbb R$ の開かつ閉で空でない真部分集合 $X$、$\exists\,x_0\notin X$、$x_0\in\mathbb R$。一般性を失わず $0\notin X$、$X\cap\mathbb R_+\neq\varnothing$ とする。

![図 39](/posts/basic-topology-note-1/fig_39.png)

$a=\inf\{x\in X,\ x>0\}$ とおく。$X$ が閉なので $a\in X\cap\mathbb R_+$（$a\in X^c$ ならば $\exists\,B_r(a)\subset X^c$ となり、$(a,a+r)$ の中にも下限があることになってしまう）。したがって $a\neq0$、よって $a>0$。 また $X$ が開集合なので $a$ は $X$ の内点であり、$\exists\,B_\delta(a)\subset X\cap\mathbb R_+$、すると $\exists$ $a$ より小さい $X\cap\mathbb R_+$ の元があることになり、矛盾する。 ゆえに $\mathbb E$ は連結、$(a,b)\cong\mathbb E$ は連結。

(2.2) $(a,b]=\operatorname{Im}f$、$f:(a,+\infty)\to\mathbb R$（$(a,+\infty)$ が連結であることは示した）。

(2.3) $[a,b)\cong(a,b]$。

(2.4) $[a,b]=\operatorname{Im}f$、$f:\mathbb R\to\mathbb R$。

![図 40](/posts/basic-topology-note-1/fig_40.png)

$\square$

> **【命題（連結の判定）】**
>
> $X$ に連結な被覆 $\{U_\alpha\}$ があるとする。すなわち $\bigcup U_\alpha=X$ かつ $U_\alpha$ が連結；連結部分集合 $A$ が存在して s.t. $\forall U_\alpha$ について $A\cap U_\alpha\neq\varnothing$（「幹」）ならば、$X$ は連結である。

![図 41](/posts/basic-topology-note-1/fig_41.png)

*証明.* 背理法。$X$ が連結でないとすると、$X=U\cup V$ かつ $U\cap V=\varnothing$、$U,V$ は空でない開集合。 $A=(A\cap U)\cup(A\cap V)$、どちらも $A$ の開集合である。$A$ が連結 $\Rightarrow A\cap U=\varnothing$ または $A\cap V=\varnothing$ $\Rightarrow$ $A\subset V$ か $A\subset U$ のどちらか。 同様に、各 $U_\alpha\subset U$ または $U_\alpha\subset V$。さらに $U_\alpha\cap A\neq\varnothing$ より、$U_\alpha\subset U$、$A\subset U$ としてよく、すると $U=X$、$V=\varnothing$ となって矛盾！ $\square$

使いやすい補題としてまとめる：

> **【補題】**
>
> $X$ の分割 $X=U\cup V$、$U\cap V=\varnothing$、$U,V$ が開集合、が与えられたとき、$X$ の連結部分集合は必ず $U$、$V$ のどちらか一方に含まれる。

**Def.** $X$ の部分集合 $Y$ が稠密であるとは、$\overline Y=X$ をいう。$\overline{\mathbb Q}=\mathbb R$ を示したように、$\mathbb Q$ は $\mathbb R$ の稠密部分集合である。

> **【命題】**
>
> $X$ が連結な稠密部分集合を含む、すなわち連結部分集合 $A$ が存在して s.t. $\overline A=X$ ならば、$X$ は連結である。

*証明.* $\overline A=X$、$A$ は連結。$X$ が連結でないとすると、$\exists\,X=U\cup V$、$U\cap V=\varnothing$ & $U,V$ は開で空でない。 補題により、$A\subset U$ か $A\subset V$ のどちらか；$A\subset U$ とする。$V$ が開なので $U$ は閉、すると $A\subset U\Rightarrow\overline A\subset\overline U=U$、よって $X\subseteq U$ となり、矛盾。 $\square$

**系.** $X,Y$ が連結 $\Longrightarrow X\times Y$ が連結。

![図 42](/posts/basic-topology-note-1/fig_42.png)

連結な被覆 $\mathcal U=\{X\times\{y\}\}_{y\in Y}$ があり、$\{x\}\times Y$ が「幹」である。$\{x\}\times Y\cong Y$ が連結で、$X\times\{y\}\cong X$ が連結なので、証明終わり。

**例 28** （連結だが弧状連結でない）

$$
A=\{(x,\sin\tfrac1x)\mid 0< x\le1\},\qquad B=\{(0,y)\mid-1\le y\le1\},
$$

$A$ は**位相幾何学者の正弦曲線**（topologist’s sine curve）である。 $X=A\cup B=\overline A$。$A$ は連結で、$A$ は $X$ の稠密部分集合 $\Rightarrow X$ は連結。

## 2020-10-27

## 1. 連結性

$$
X\ \text{が連結}\iff X\text{ が空でない互いに素な開集合の和集合に分解できない}\iff X\text{ の開かつ閉の部分集合は次のみ：}\varnothing\text{ と }X.
$$

（連結性の使い道）$\forall x\in X$ について $P(x)$ が成り立つことを示したい（パラメータ $x$；$P:x\in X\longmapsto$ 主張 $P(x)$）。実行可能な方法：

$$
A=\{x\in X\mid P(x)\text{ が成り立つ}\}\qquad\text{（パラメータが成り立つ空間）},
$$

$A$ が $X$ の開集合①であり、かつ $X$ の閉集合②でもあることを示す。

![図 43](/posts/basic-topology-note-1/fig_43.png)

*図中の表記：参数 = パラメータ、空间 = 空間*

1.  $\iff$ $x$ で $P(x)$ が成り立つならば、$\exists$ 開近傍 $U\ni x$ s.t. $\forall y\in U$ について $P(y)$ が成り立つ；

2.  $\iff$ $x$ で $P(x)$ が成り立たないならば、$\exists$ 開近傍 $V\ni x$ s.t. $\forall z\in V$ について $P(z)$ が成り立たない。

こうして、$X$ が連結で、$P$ が一点 $x_0\in X$ で成り立つ $\Rightarrow$ $A$ は連結空間の開かつ閉の空でない部分集合となる。

> **【命題（中間値の定理）】**
>
> 連結空間上の連続関数は、あらゆる中間値をとる。

*証明.* $X$ が連結で $f\in C(X,\mathbb R)$ ならば $\Rightarrow$ 像 $f(X)\subset\mathbb R$ は連結 $\Rightarrow f(X)$ は四種の区間のどれか $\Rightarrow f(X)$ は自身のあらゆる中間値をとる。Q.E.D. $\square$

**例 29**　 ① $\mathbb R^n$ は連結。なぜなら $\mathbb R^n=\mathbb R\times\mathbb R\times\dots\times\mathbb R$ であり、定理：$X,Y$ が連結 $\Rightarrow X\times Y$ が連結、による。

② $S^n$ は連結。

![図 44](/posts/basic-topology-note-1/fig_44.png)

$\mathcal U=\{S^n-\{N\}\cong\mathbb R^n\ \text{（連結）},\ \text{線分 }L\text{ が通る点 }N\}$、$A=L\setminus\{N\}\cong[0,1)$ は連結。$A$ は $\mathcal U$ のどの成員とも交わる。 連結被覆定理 $\Rightarrow S^n$ は連結。

位相不変量を構成する目的で、次を構成する

$$
\pi_0'(X)=\{X\text{ の連結成分}\},\qquad \pi_0(X)=\{X\text{ の弧状連結成分}\},
$$

すなわち**連結成分**（connected component）と**弧状連結成分**（path component）の集合である。

**方法一**：連結成分：**極大**の連結部分集合（「ある程度」まで拡大して止まることを示す必要がある）。極大連結部分集合の存在を証明するには Zorn の補題が必要。

**方法二**：同値関係を使う。$\sim$ を次のように定義する：$x\sim y\iff\exists$ 連結集合 $A$ s.t. $x,y\in A$。（すると $X/{\sim}$ は異なる連結集合の集合になる。）

まず同値関係であることを示す：① $x\sim x$ ；② $x\sim y\iff y\sim x$ ；③（推移律？）$x\sim y$、$y\sim z\Rightarrow x\sim z$ ：

$$
x\sim y\iff\exists\ \text{連結な }A\supset\{x,y\},\qquad y\sim z\iff\exists\ \text{連結な }B\supset\{y,z\}.
$$

![図 45](/posts/basic-topology-note-1/fig_45.png)

$\mathcal U=\{A,B\}$ の成員は $\{y\}$ と交わる $\Downarrow$ $A\cup B$ は連結 $\Rightarrow x\sim z$。

> **【Def（連結成分）】**
>
> この関係による同値類を $X$ の**連結成分**と呼ぶ。$[x]=\{y\mid y\sim x\}$ の形をしている；$\pi_0'(X)=X/{\sim}$、$X$ の連結成分の集合。

> **【命題】**
>
> 各連結成分 $A$ は**極大連結部分集合**である。すなわち $A$ は連結で、連結集合 $B\supsetneq A$ は存在しない。

*証明.* ① $A$（$[x]$ の形）が連結であることを示す：$\forall y\in[x]$（$y\sim x$）に対して、定義により $\exists$ 連結集合 $A_y\supset\{x,y\}$、明らかに $A_y\subset[x]$ $\Rightarrow\{A_y\}_{y\in[x]}$ は連結被覆で、その成員は連結集合 $\{x\}$ と交わる $\Rightarrow A=\bigcup_yA_y$ は連結。

② $A$ が極大であることを背理法で示す：$A\subsetneq$ 連結な $B$ とすると、$\forall y\in B\setminus A\Rightarrow x,y\in$ 連結な $B\Rightarrow x\sim y$、すると $y\in[x]=A$ となり、矛盾。 $\square$

**例 30**　 $\mathbb Q$ は（$\mathbb R$、ユークリッド位相）から部分空間位相を得る。問：$\mathbb Q$ の連結成分は？ 必ず一点集合。

> $\mathbb Q$ の連結成分 $A$ $\Rightarrow$ $A$ は $\mathbb R$ の連結部分集合 $\Rightarrow$ $A$ は四種の区間のどれか；
>
> $A\subseteq\mathbb Q\Rightarrow A=$ 一点集合。一点集合 $A$ は $\mathbb Q$ の開集合ではないことに注意。

**注**：連結成分は一般に開集合ではない。

> **【命題】**
>
> 連結成分は閉集合である。

*証明.* $A$ を連結成分とし、$A$ の閉包を考える。すると $\overline A$ には連結な稠密部分集合 $A$ がある $\Rightarrow\overline A$ は連結。さらに先の命題により $A$ は極大連結部分集合 $\Rightarrow A=\overline A$、$A$ は閉集合。 $\square$

![図 46](/posts/basic-topology-note-1/fig_46.png)

連結成分が有限個のとき、各連結成分は開かつ閉である。

## 2 弧状連結性

$$
\begin{array}{ll} \text{連結性} & \text{——「連結でない」ことで定義される}\qquad\text{被覆の観点：Sheaf theory（1940）}\\ \text{弧状連結性} & \text{——「つなげられる」}\qquad\text{道の観点：ホモトピー論、代数構造（1960 年代）} \end{array}
$$

> **【定義（Path）】**
>
> 区間 $[0,1]$ から位相空間 $X$ への連続写像 $p:[0,1]\to X$ を**道**（path）と呼ぶ；$p(0)$ を始点、$p(1)$ を終点という。 $p(0)=p(1)$ のとき、**閉路**（loop）と呼ぶ。

> **【定義（弧状連結）】**
>
> $X$ の任意の二点が $X$ の中の道でつながるとき、すなわち $\forall x,y\in X$、$\exists$ path $p:[0,1]\to X$ s.t. $p(0)=x$、$p(1)=y$ のとき、$X$ は弧状連結であるという。

> **【命題】**
>
> 弧状連結空間の連続写像による像は弧状連結である。

証明：道を像空間に「押し出す」操作ができる：$\exists$ 道 $f\circ p$。

![図 47](/posts/basic-topology-note-1/fig_47.png)

Summary：$\mathcal P(X)=\{X\text{ の中の道}\}$、不変量。したがって $\forall$ 連続写像 $f:X\to Y$ は次を与える

$$
f_*:\mathcal P(X)\to\mathcal P(Y),\qquad p\longmapsto f\circ p=f_*(p).
$$

> **【命題】**
>
> 弧状連結空間は連結である。

*証明.* $X$ を弧状連結とし、$X$ が連結であることを示す。背理法、$X$ が $=U\cup V$ に分解されるとする。$\forall x\in U$、$y\in V$ に対して、$X$ が弧状連結なので、 $\exists\,p:[0,1]\to X$ s.t. $p(0)=x$、$p(1)=y$。すると $p^{-1}(U)$ と $p^{-1}(V)$ は空でない開集合で、$p^{-1}(U)\cup p^{-1}(V)$ は $[0,1]$ の分解をなし、$[0,1]$ が連結であることに矛盾する！

![図 48](/posts/basic-topology-note-1/fig_48.png)

$\square$

**弧状連結は連結より強い**（位相幾何学者の正弦曲線）：

$$
X=A\cup B,\qquad A=\{(0,y)\mid-1\le y\le1\},\qquad B=\{(x,\sin\tfrac1x)\mid0< x\le1\}.
$$

前回 $X=\overline B$、$B\cong(0,1]$、$B$ は連結であった。しかし $X$ は弧状連結でない。

*証明.* 背理法。$\exists\,x_0\in A$、$x_1\in B$ のあいだの道 $p:[0,1]\to X$、$p(0)\in A$、$p(1)\in B$ があるとする。

![図 49](/posts/basic-topology-note-1/fig_49.png)

$B$ は $X$ の開集合、$A$ は $X$ の閉集合であるから、$p^{-1}(A)$ は $[0,1]$ の閉集合、$p^{-1}(B)$ は $[0,1]$ の開集合である。 思い出そう：$\mathbb R$ の有界閉集合には $\max$ と $\min$ がある。これにより $t_0=\max p^{-1}(A)$ とおくと、$p^{-1}(B)$ はすべて $t_0$ の右側にある：

$$
\forall t>t_0,\quad p(t)=\Big(x(t),\ \sin\frac1{x(t)}\Big),\qquad\text{かつ }p(t_0)\in A,\ x(t_0)=0.
$$

$t\to t_0^+$ のとき、$\lim_{t\to t_0^+}p(t)$ は極限をもたない（課題）：次の二つの列を取る

$$
\frac1{x(t)}=\Big(2k+\frac12\Big)\pi\ \to\ 1,\qquad \frac1{x(t)}=\Big(2k-\frac12\Big)\pi\ \to\ -1.
$$

$\square$

> **【命題】**
>
> $X,Y$ が弧状連結 $\longrightarrow$ $X\times Y$ が弧状連結：$\mathcal P(X)\times\mathcal P(Y)\to\mathcal P(X\times Y)$、$(\alpha,\beta)\mapsto\alpha\times\beta$。

> **【命題（弧状連結被覆）】**
>
> $\mathcal U$ を $X$ の弧状連結な被覆、$A$ を $X$ の path connected な部分集合とし、$\forall U\in\mathcal U$ について $A\cap U\neq\varnothing$ ならば、$X$ は path connected である。

*証明.* $a\in A$ を固定し、$\forall x\in X$ について $a$ と $x$ のあいだに path があることを示す。$x\in$ ある $U_\alpha\in\mathcal U$、$U_\alpha\cap A\neq\varnothing$、$x_\alpha\in U_\alpha\cap A$ を取る。 $\exists\,U_\alpha$ の中の path $x\xrightarrow{p}x_\alpha$、$\exists\,A$ の中の path $x_\alpha\xrightarrow{q}a$。 $\square$

**道の空間上の二項演算.** $p:[0,1]\to X$、$q:[0,1]\to X$、$p(1)=q(0)$ とすると、**道の積**（product of paths） $p*q:[0,1]\to X$ を次のように定義できる

$$
(p*q)(t)=\begin{cases}p(2t), & t\in[0,\frac12],\\[2pt] q(2t-1), & t\in[\frac12,1].\end{cases}
$$

貼り合わせ補題により $\Rightarrow p*q:[0,1]\to X$ は連続。

道どうしにつねに積が定義できるよう、どれも $x_0$ における loop に限定する：

$$
\Omega X=\{x_0\text{ におけるすべての閉路}\}=\{p:[0,1]\to X\text{ 連続、かつ }p(0)=p(1)=x_0\}.
$$

こうして $\Omega X$ 上に二項演算 $\Omega X\times\Omega X\xrightarrow{\ *\ }\Omega X$、$(p,q)\mapsto p*q$ ができる。

Q：結合的か？ $\alpha,\beta,\gamma\in\Omega X$、結合律 $(\alpha*\beta)*\gamma\overset{?}{=}\alpha*(\beta*\gamma)$。

![図 50](/posts/basic-topology-note-1/fig_50.png)

異なる！ しかし時間配分が少し違うだけである。

![図 51](/posts/basic-topology-note-1/fig_51.png)

このような変形で割ると：$L_0$ が道の族 $L_s$ を通じて $L_1$ に変わるとき、$L_0$ から $L_1$ への**ホモトピー**（homotopy）があるという。

![図 52](/posts/basic-topology-note-1/fig_52.png)

結合律を「修復」する：道のホモトピーで割る（Poincaré）$\longrightarrow\pi_1(X,x_0)$、基本群。

（1970 年代）なぜホモトピーで割って、$L_0$ から $L_1$ へどうホモトピーするかという情報を失わなければならないのか？——割らなくてよい。$\Omega X$ 上の道の乗法を **$A_\infty$ 代数構造**（$A_\infty$-structure）と呼ぶ。

![図 53](/posts/basic-topology-note-1/fig_53.png)

*図中の表記：乘法结构：把两个区间放到区间中 = 乗法構造：二つの区間を一つの区間の中に入れる、乘法结构 = 乗法構造*

同様に、**弧状連結成分**を構成する。

> **【定義】**
>
> $\overset{\text{path}}{\sim}$ を次のように定義する：$x\overset{\text{path}}{\sim}y\iff\exists$ $x$ から $y$ への path。$x$ の属する弧状連結成分 $=[x]$、
> 
> $$\pi_0(X)=X/{\overset{\text{path}}{\sim}}.$$
>

## 2020-11-03

## 1. 連結 v.s. 弧状連結

弧状連結 $\Rightarrow$ 連結。弧状連結成分 $A\Rightarrow A$ は連結 $\Rightarrow A$ はある連結成分に含まれる。

したがって弧状連結成分は連結成分に含まれ、**各連結成分はいくつかの弧状連結成分の和集合に等しい**。 すなわち $\pi_0'(X)$ と $\pi_0(X)$ は一般には異なる（$\pi_0'(X)$ のほうが元の数が少ない）。

**例 31**　 topologist’s sine curve：$\pi_0'(X)=$ 一元集合 $=\{\text{自身}\}$、$\pi_0(X)=$ 二元集合 $=\{A,B\}$。

実際に関心のある空間の大半では、両者の違いは大きくない。

> **【Def（局所弧状連結）】**
>
> 位相空間 $X$ が**局所弧状連結**（locally path-connected）であるとは、$\forall x\in X$ とその開近傍 $U$ に対して、$x$ の弧状連結な開近傍 $V$ が必ず存在して、s.t. $V\subset U$ となること。

![図 54](/posts/basic-topology-note-1/fig_54.png)

> **【Thm】**
>
> $X$ が局所弧状連結ならば、$X$ が連結 $\iff$ $X$ が弧状連結。

*証明.* 「$\Leftarrow$」：明らか。

「$\Rightarrow$」：$X$ を連結とし、$X$ が弧状連結であることを示す。$\forall\,X$ の弧状連結成分 $A$（一般性を失わず $A$ は空でないとする）について、**$A$ が開かつ閉**であることを示せば、$X$ が連結なので $A=X$ となり、$X$ は弧状連結となる。

$A$ が開：$\forall a\in A$ について $a$ が $A$ の内点であることを示す。$a$ には弧状連結な近傍 $U\subset A$ が存在する（容易に示せる：$\forall y\overset{\text{path}}{\sim}x\in U$、$z\overset{\text{path}}{\sim}x\in A$ ならば $y\overset{\text{path}}{\sim}z$、すると $A\cup U=A$、すなわち $U\subset A$）ので、$a$ は $A$ の内点である。

$A$ が閉：$A^c$ は $\varnothing$ か弧状連結集合の和集合であり、どちらも開集合なので、$A$ は閉。 $\square$

Summary：局所弧状連結の条件の下では、連結 $\iff$ 弧状連結；それらについては $\pi_0'=\pi_0$。

以後は**位相多様体**（topological manifold）に関心がある。

> **【定義（$n$ 次元位相多様体）】**
>
> $X$ が $n$ 次元（位相）多様体であるとは、$X$ が Hausdorff であり、$\forall x\in X$ に対して、$x$ の開近傍 $U\cong\mathbb R^n$ または $\mathbb R^n_+$ が存在すること。
> 
> $$\mathbb R^n_+=\{(x_1,\dots,x_n)\in\mathbb R^n\mid x_n\ge0\}\quad\text{（上半ユークリッド空間）}.$$
>

1959、位相多様体と微分多様体を区別する。

![図 55](/posts/basic-topology-note-1/fig_55.png)

*図中の表記：由于 = なぜなら、道路连通 = 弧状連結、维流形局部道路连通 = 次元多様体は局所弧状連結*

*証明.* $\forall x\in X$ とその開近傍 $U$ に対して、$X$ が多様体なので、$\exists\,x$ の（開）近傍 $N$ と同相写像 $\varphi:N\cong\mathbb R^n$ または $\varphi:N\cong\mathbb R^n_+$ が存在する。 前者としてよく、すると $U\cap N$ は開 $\to\varphi(U\cap N)$ は $\mathbb R^n$ の開集合で、$\varphi(x)\in\varphi(U\cap N)$。

![図 56](/posts/basic-topology-note-1/fig_56.png)

すると $\exists\,B_\delta(\varphi(x))\subset\varphi(U\cap N)$（開球）、$\varphi^{-1}\big(B_\delta(\varphi(x))\big)$ は $X$ の中の $x$ の開近傍である。 $B_\delta(\varphi(x))\cong\mathbb R^n$ なので $\varphi^{-1}\big(B_\delta(\varphi(x))\big)\cong\mathbb R^n$、よって弧状連結、よって局所弧状連結。 $\square$
