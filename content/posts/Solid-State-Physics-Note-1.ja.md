---
title: "🤧固体物理ノート(1)｜結晶構造とその対称性"
date: 2021-05-13T13:36:00+08:00
draft: false
math: true
tags: ["Solid State Physics", "Condensed Matter", "Band Theory", "Handwritten Notes"]
categories: ["Physics Notes"]
---

だんだん調子が戻ってきた、

<!--more-->

締め切りを一つずつ片付けていく感覚は悪くない、

でも目先のことばかりで、遠くまで見通せていない気がする。

**手書き原稿（PDF）：**[solidstate_01_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/solidstate_01/solidstate_01_handwritten.pdf)

**LaTeX 組版版（PDF）：**[solidstate_01_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/solidstate_01/solidstate_01_latex.pdf)

> 原文は知乎（中国語）に掲載：<https://zhuanlan.zhihu.com/p/371963937>

---

## 1　結晶の構造とその対称性

## 1.1　結晶格子とその並進対称性

### 一、結晶構造と基本構造

**1. 結晶構造**

**結晶格子**（crystal lattice）：結晶中の原子の規則的な配列。  
**結晶構造**（crystal structure）：結晶中の原子の具体的な配列の形。

よく見られる結晶構造：

**① 単純立方（sc）構造の配位数**（coordination number）：各原子の周りにある最近接原子の数。 配位数：6。e.g. Po（ポロニウム）の $\alpha$ 相。

**② 体心立方（bcc）結晶構造**立方体の中心にもう一つ原子を置く。配位数：8。  
e.g. かなり多くの金属：アルカリ金属 Li、Na、K、Rb、Cs；高融点金属 W、Mo、Nb、Ta。

![図 1](/posts/solid-state-physics-note-1/fig_1.png)

*図中の表記：体心构成的点阵 = 体心が成す格子、确实有周期性 = 確かに周期性がある*

**③ 最密充填結晶構造**結晶構造を原子球の規則的な積み重ねとみなすと、sc も bcc も最も密な積み方ではない。 平面内で最も密な配置は下図のとおりで、**最密充填面**（close-packed plane）と呼ばれる。最密充填面を積み重ねると三次元構造が得られる：A を第 1 層とすると、第 2 層は B または C に置ける、……

![図 2](/posts/solid-state-physics-note-1/fig_2.png)

第 1 層を A 位置に置くと、第 2 層は B か C を選べる $\longrightarrow$ さまざまな周期的積層配列があり得る。

ABCABC$\cdots$ の順に積むと、**面心立方**（face-centered cubic, fcc）結晶構造が得られる。

![図 3](/posts/solid-state-physics-note-1/fig_3.png)

*図中の表記：第一层（粗实线）球心在 = 第 1 層（太い実線）の球の中心の位置、第二层（虚线）球心在 = 第 2 層（破線）の球の中心の位置、第三层（点线）球心在 = 第 3 層（点線）の球の中心の位置*

配位数 12。e.g. Cu、Ag、Au、Al、Ni。

![図 4](/posts/solid-state-physics-note-1/fig_4.png)

*図中の表記：相邻的密排面 = 隣り合う最密充填面、一个原子的 = ある原子の、个近邻 = 個の最近接原子*

fcc 構造では、各原子の周囲の環境は形も向きも同じである。 

ABABAB$\cdots$ の順に積むと、**六方最密充填**（hexagonal close-packed, hcp）結晶構造が得られる。

![図 5](/posts/solid-state-physics-note-1/fig_5.png)

*図中の表記：第一、三层（实线） = 第 1・3 層（実線）、第二层（虚线） = 第 2 層（破線）*

![図 6](/posts/solid-state-physics-note-1/fig_6.png)

*図中の表記：俯视图 = 上から見た図*

![図 7](/posts/solid-state-physics-note-1/fig_7.png)

配位数：12。ただし A 位置と B 位置の原子は立場が異なる（非等価）：A 位置の原子から見ると、上下 2 層の B 位置原子が三角形をなす； B 位置の原子から見ると、上下 2 層の A 位置原子が三角形をなし、その向きは $180^\circ$ ずれている。  
e.g. Be、Mg、Zn、Cd、Ti。

**④ ダイヤモンド構造**面心と頂点に加えて、4 本の空間対角線上にも 4 個の原子を置く： 2 個は空間対角線の $\tfrac14$ の位置、2 個は空間対角線の $\tfrac34$ の位置にある。

![図 8](/posts/solid-state-physics-note-1/fig_8.png)

![図 9](/posts/solid-state-physics-note-1/fig_9.png)

*図中の表記：四面体配位 = 四面体配位*

立方体の頂点および面心の位置にある原子（$\circ$）と、立方体内部の原子（$\bullet$）は 2 種類の非等価な原子である（総数は同じ）： 各 $\circ$ には 4 個の $\bullet$ が、各 $\bullet$ には 4 個の $\circ$ が配位する。配位数は 4 だが、2 種類の四面体の向きは $90^\circ$ ずれている。

ダイヤモンドのほか、重要な元素半導体結晶である Si、Ge もこの結晶構造をもつ。

------------------------------------------------------------------------

**化合物結晶**

**⑤ NaCl 結晶**各イオンは 6 個の異種イオンを最近接にもち、配位数は 6。明らかに 2 種類のイオンは非等価である。  
e.g. アルカリハライド結晶はすべて NaCl 型結晶構造をもつ。

**⑥ CsCl 結晶**体心立方に似ているが、体心位置には一方のイオン、頂点には他方のイオンが入る。配位数 8。  
e.g. CsCl、TlBr、TlI、NH$_4$Cl。

![図 10](/posts/solid-state-physics-note-1/fig_10.png)

**⑦ 立方硫化亜鉛（ZnS）構造**ダイヤモンド構造において、面心立方の位置に一方のイオン、空間対角線上の位置に他方のイオンを置いたもの（つまり上のダイヤモンドの図の $\circ$、$\bullet$ を 2 種類のイオンに置き換えたもの）。 配位数は 4。e.g. ZnS、CuF、CuCl、AgI、ZnSe。

**⑧ ペロブスカイト（ABO$_3$）構造**e.g. BaTiO$_3$、LiNbO$_3$、PbZrO$_3$。

![図 11](/posts/solid-state-physics-note-1/fig_11.png)

*図中の表記：灰色大球 = 灰色の大きな球*

**2. 単純格子と複合格子**

**単純格子**（simple lattice）（ブラベー格子）：sc、bcc、fcc 構造の結晶格子。 ある原子から他の任意の原子への並進で、格子構造は完全に元に戻る。

**複合格子**（composite lattice）：hcp、ダイヤモンド、NaCl、CsCl、ZnS、ABO$_3$ 構造。 ある原子（イオン）から別の原子への並進では格子は元に戻らない；2 つ以上のブラベー格子を組み合わせたものとみなせる。

- e.g. ダイヤモンド格子：2 種類の非等価な原子があり、それぞれ（$\circ$、$\bullet$）が面心ブラベー格子をなし、互いに体対角線に沿って $\tfrac14$ の長さだけずれている。

- e.g. NaCl 格子：2 組の面心ブラベー格子が、稜に沿って $\tfrac12$ の長さだけずれている。

- e.g. CsCl：2 組の単純立方ブラベー格子が、体対角線に沿って $\tfrac12$ だけずれている。

- e.g. ABO$_3$：5 組の単純立方ブラベー格子。

**3. 基本構造**

化合物結晶（複数種の原子を含む）が複合格子であるだけでなく、単体結晶（1 種類の原子のみを含む）も複合格子をなし得る。

> **【基本構造】**
>
> **基本構造**（basis）：基本的で互いに同一な構造単位。
>
> - 単純格子：基本構造は原子 1 個のみを含む；
>
> - 複合格子：基本構造は 2 個以上の原子を含み得る。e.g. ダイヤモンドでは基本構造は C 原子 2 個；ABO$_3$ 構造では基本構造はイオン 5 個。
>
> また、基本構造の取り方には複数の選択肢がある。

### 二、格子点と格子

基本構造内の原子分布の詳細を無視し、一つの幾何学的な点だけで表す $\longrightarrow$ **格子点**（lattice point）； これにより結晶格子を純粋な幾何学的構造へと抽象化する $\longrightarrow$ **格子**（lattice）。

> **【格子と結晶構造】**
>
> 基本構造を格子に従って配置すれば、結晶構造が得られる：
> 
> $$\langle\text{格子}\rangle+\langle\text{基本構造}\rangle=\langle\text{結晶構造}\rangle .$$
>

### 三、基本ベクトル & 単位胞

**1. 基本ベクトル**

> **【基本ベクトル】**
>
> 格子を記述するには、常に $\vec a_1,\vec a_2,\vec a_3$ を**基本ベクトル**（basis vectors）として選び、
> 
> $$\vec R_l=l_1\vec a_1+l_2\vec a_2+l_3\vec a_3=\sum_{i=1}^3 l_i\vec a_i\qquad(l_i\in\mathbb Z)$$
>
> が格子のすべての格子点を含むようにできる。
>

数学的には点密度関数で記述できる：

$$
\rho(\vec r)=\sum_{\vec R_l}\delta(\vec r-\vec R_l),
$$

これは一連の $\delta$ 関数の和である。

**特定の並進対称性**：$\rho(\vec r+\vec R_l)=\rho(\vec r)$。この並進対称性は結晶のあらゆる物理量に拡張できる。 e.g. 電子のポテンシャル関数 $V(\vec r+\vec R_l)=V(\vec r)$。 任意の並進対称性と比べると $\longrightarrow$ 対称性の破れであり、**破れた並進対称性**（broken translational symmetry）と呼ぶ。

$\vec a_1,\vec a_2,\vec a_3$ の選び方は一意ではないが、どの選び方でも単位胞の体積 $\vec a_1\cdot(\vec a_2\times\vec a_3)$ は一定である。

**2. 単位胞**：基本単位胞、慣用単位胞、W-S セル。

**(1)** **基本単位胞**（primitive cell）とは、すべての $\vec R_l$ だけ並進させたときに空間全体を隙間なく埋め尽くす空間領域である。 基本ベクトル $\vec a_1,\vec a_2,\vec a_3$ で決まる平行六面体を基本単位胞として取ることができ、その体積は

$$
\Omega=\vec a_1\cdot(\vec a_2\times\vec a_3),
$$

であり、その中には格子点が 1 個だけ含まれる。

基本ベクトルの選び方は一意ではないので、通常は慣例として定まった基本ベクトル & 基本単位胞を用いる：

![図 12](/posts/solid-state-physics-note-1/fig_12.png)

*図中の表記：点阵（简单立方） = 格子（単純立方）、点阵（体心立方） = 格子（体心立方）、点阵（面心立方） = 格子（面心立方）*

$$
\begin{gathered} \begin{pmatrix}\vec a_1\\ \vec a_2\\ \vec a_3\end{pmatrix}=A\begin{pmatrix}\vec i\\ \vec j\\ \vec k\end{pmatrix}:\qquad A_{\rm sc}=a\begin{pmatrix}1&&\\&1&\\&&1\end{pmatrix},\\ A_{\rm bcc}=\frac a2\begin{pmatrix}-1&1&1\\1&-1&1\\1&1&-1\end{pmatrix},\qquad A_{\rm fcc}=\frac a2\begin{pmatrix}0&1&1\\1&0&1\\1&1&0\end{pmatrix},\\ \det A_{\rm sc}=a^3,\qquad \det A_{\rm bcc}=\tfrac12a^3,\qquad \det A_{\rm fcc}=\tfrac14a^3 \qquad(\text{格子点 1 個あたりの体積}). \end{gathered}
$$

**(2) 慣用単位胞**格子の巨視的対称性を反映させるため、基本的でない単位胞を選ぶことが多く、これを**慣用単位胞**（conventional cell）と呼ぶ。 $\vec a,\vec b,\vec c$ を**結晶軸**（crystal axes）と記し、一般に直交系に取る。例えば sc、bcc、fcc 格子では立方体を慣用単位胞として取れる：

![図 13](/posts/solid-state-physics-note-1/fig_13.png)

**(3)** **W-S セル**（Wigner–Seitz cell）：格子の並進対称性を完全に反映し、かつ格子の巨視的対称性も十分に反映する格子の構造単位。 格子点の W-S セルの作り方：近接格子点と結び、その垂直二等分面を作る。

- bcc の W-S セルは 14 面体：$\tfrac12$ 体対角線の垂直二等分面 $+$ 立方体の端面；

- fcc の W-S セル：菱形 12 面体。

## 1.2　結晶列と結晶面

### 一、結晶列とその方位の表し方

格子点は互いに平行な一連の直線上に分布する $\longrightarrow$ その直線を**結晶列**（crystal row）と呼ぶ；一族の結晶列はすべての格子点を含まなければならない。  
結晶列の方向 $\longrightarrow$ **結晶方位**（crystal direction）。

ある格子点からある結晶方位に沿って最近接の格子点へ移る並進ベクトルを $\vec R_l=l_1\vec a_1+l_2\vec a_2+l_3\vec a_3$ とすると、 $l_1,l_2,l_3$ で結晶方位を表すことができ、$[l_1l_2l_3]$ と記して**方位指数**（direction indices）と呼ぶ。

- $\vec R_l$ が最短の並進ベクトルなら、$l_1,l_2,l_3$ は互いに素な整数である。

- $l_i$ は正にも負にもなり得て、負の指数 $-l_i$ は $\bar l_i$ と書ける。

- 格子中の対称な一組の結晶方位はしばしば $\langle l_1l_2l_3\rangle$ で表す。e.g. sc 結晶では、$\langle111\rangle$ は $[111]$、$[\bar111]$、$[1\bar11]$、$[11\bar1]$、$[\bar1\bar11]$、$[\bar11\bar1]$、$[1\bar1\bar1]$、$[\bar1\bar1\bar1]$ の計 8 つの結晶方位を表す。

### 二、結晶面と有理指数の法則

格子点は（一族の平行な直線上に並んでいるとみなせるほか）平行な平面上に並んでいるともみなせる $\longrightarrow$ **結晶面**（crystal plane）。結晶面は法線方向で指定する。

格子点を原点とし、$\vec e_n$ を法線方向、距離 $\mu d$ にある結晶面の方程式は

$$
\vec x\cdot\vec e_n=\mu d .
$$

基本ベクトル $\vec a_1,\vec a_2,\vec a_3$ を座標軸とし、この結晶面の 3 つの座標軸での切片を $r_\mu\vec a_1,\ s_\mu\vec a_2,\ t_\mu\vec a_3$ とすると

$$
a_1r_\mu\cos(\vec a_1,\vec e_n)=\mu d,\qquad a_2s_\mu\cos(\vec a_2,\vec e_n)=\mu d,\qquad a_3t_\mu\cos(\vec a_3,\vec e_n)=\mu d,
$$

$$
\Longrightarrow\quad \cos(\vec a_1,\vec e_n):\cos(\vec a_2,\vec e_n):\cos(\vec a_3,\vec e_n)=\frac1{a_1r_\mu}:\frac1{a_2s_\mu}:\frac1{a_3t_\mu}.
$$

わかること：法線 $\vec e_n$ と座標軸 $\vec a_i$ のなす角の余弦 $\cos(\vec a_i,\vec e_n)$ の比は、切片の逆数の比に等しい。

> **【Haüy の結晶面有理指数の法則】**
>
> $r_\mu,\ s_\mu,\ t_\mu$ はすべて**有理数**である。

*証明.* この族の結晶面のうち、$\vec a_1,\vec a_2,\vec a_3$ の端点に対応する格子点を通る結晶面が必ず 3 枚ある（格子点には必ず対応する結晶面があるから）。 それらを第 $h_1,h_2,h_3$ 番目の結晶面とすると、その切片は $a_1,a_2,a_3$ であり、したがって

$$
r_\mu=\frac{\mu}{h_1},\qquad s_\mu=\frac{\mu}{h_2},\qquad t_\mu=\frac{\mu}{h_3}.
$$

$\mu$、$h_i$ はいずれも整数なので、$r_\mu,\ s_\mu,\ t_\mu$ はすべて有理数である。

$\mu=1$ とすると $\frac{a_i}{h_i}\cos(\vec a_i,\vec e_n)=d$（$i=1,2,3$）となり、これが第 1 結晶面の方程式である。 この（第 1）結晶面上の格子点の位置ベクトルを $\vec R_l=l_1\vec a_1+l_2\vec a_2+l_3\vec a_3$ とすると

$$
\vec R_l\cdot\vec e_n=d\ \longrightarrow\ a_1l_1\cos(\vec a_1,\vec e_n)+\cdots=d .
$$

$\frac{a_i}{h_i}\cos(\vec a_i,\vec e_n)=d$ であるから、

$$
l_1h_1+l_2h_2+l_3h_3=1 .
$$

$h_i$ が互いに素でないなら、公約数をくくり出せる：$h_i=mh_i'$ で、$h_i'$ は互いに素、

$$
m(l_1h_1'+l_2h_2'+l_3h_3')=1\quad\Longrightarrow\quad \underbrace{l_1h_1'+l_2h_2'+l_3h_3'}_{\text{すべて整数}}=\frac1m\ \ \text{は分数},
$$

矛盾 $\longrightarrow$ よって $h_1,h_2,h_3$ は互いに素である！ $\square$

> **【面指数】**
>
> 結晶面の指数付け：$(h_1h_2h_3)$；向きの異なる対称な一組の結晶面は $\{h_1h_2h_3\}$ と記す。

### 三、面指数とミラー指数

**面指数** $(h_1h_2h_3)$；基本ベクトル $\vec a_1,\vec a_2,\vec a_3$ を座標系とする。

**ミラー指数**（Miller indices） $(hkl)$；慣用単位胞の 3 本の稜 $\vec a,\vec b,\vec c$ を座標系とする。

。

## 1.3　逆格子

### 一、格子の Fourier 変換　逆格子

実格子（結晶の実空間で定義される）は

$$
\rho(\vec r)=\sum_l\delta(\vec r-\vec R_l)
$$

で記述できる（これは粒子数密度にほかならない）。その Fourier 変換が**逆格子**（reciprocal lattice）である（運動量空間で定義される）：

$$
\rho(\vec k)=\sum_l\int_{-\infty}^{+\infty}\delta(\vec r-\vec R_l)\,e^{-i\vec k\cdot\vec r}\,d\vec r=\sum_l e^{-i\vec k\cdot\vec R_l}.
$$

$\rho(\vec k)$ の具体形を得るために、実格子の 3 つの基本ベクトル $\vec a_1,\vec a_2,\vec a_3$ （線形独立で次元さえ正しければよい！）から運動量空間の基本ベクトル $\vec b_1,\vec b_2,\vec b_3$ を定義する：

> **【逆格子の基本ベクトル】**
> 
> $$\vec b_1=2\pi\,\frac{\vec a_2\times\vec a_3}{\vec a_1\cdot(\vec a_2\times\vec a_3)},\quad\cdots\qquad \vec a_i\cdot\vec b_j=2\pi\delta_{ij}.$$
>
> $\vec b_i$ の次元は $L^{-1}$ である。$\vec b_i$ をこう定める利点は $\vec a_i\cdot\vec b_j=2\pi\delta_{ij}$ となることにある。
>

$\vec R_l=l_1\vec a_1+l_2\vec a_2+l_3\vec a_3$、$\vec k=k_1\vec b_1+k_2\vec b_2+k_3\vec b_3$ とすると、$\vec k\cdot\vec R_l=2\pi(k_1l_1+k_2l_2+k_3l_3)$。代入すると：

$$
\begin{aligned} \rho(\vec k)&=\sum_l e^{-i\vec k\cdot\vec R_l}=\sum_{l_1,l_2,l_3}e^{-i2\pi(k_1l_1+k_2l_2+k_3l_3)}\\ &=\sum_{h_1h_2h_3}\delta(k_1-h_1)\,\delta(k_2-h_2)\,\delta(k_3-h_3)=\Omega^*\sum_h\delta(\vec k-\vec K_h), \end{aligned}
$$

ここで Poisson の和公式 $\sum_l e^{i2\pi lx}=\sum_h\delta(x-h)$ を用いた。 $\vec K_h=h_1\vec b_1+h_2\vec b_2+h_3\vec b_3$。

$\rho(\vec r)$ の Fourier 変換は波数空間で $\delta$ 関数の和になることがわかる。したがって $\vec K_h$ が逆格子点、$\{\vec b_i\}$ が逆格子の基本ベクトルである。

逆格子の基本単位胞の体積は $\Omega^*=\vec b_1\cdot(\vec b_2\times\vec b_3)$。

物理的意味：周期構造中の電子の運動量変化は $\Delta\vec k=\vec K_h$。

### 二、逆格子の性質

**1. 実格子と逆格子の基本ベクトルは互いに直交する**：$\vec a_i\cdot\vec b_j=2\pi\delta_{ij}$。あるいは

$$
AB^{T}=2\pi I,\qquad B_{ij}=2\pi\,\frac{C_{ij}}{|A|},\qquad A=\begin{pmatrix}\vec a_1\\ \vec a_2\\ \vec a_3\end{pmatrix},\ \ B=\begin{pmatrix}\vec b_1\\ \vec b_2\\ \vec b_3\end{pmatrix},\ \ |A|=\Omega,
$$

$C_{ij}$ は $A$ の成分 $A_{ij}$ の余因子、すなわち $B^{T}=2\pi A^{-1}$。 したがって

$$
\vec K_h\cdot\vec R_l=2\pi(h_1l_1+h_2l_2+h_3l_3)=2\pi n,\qquad n\in\mathbb Z.
$$

> **【逆格子の性質 2–3】**
>
> 2.  $\Omega^*=(2\pi)^3/\Omega$。.  実格子と逆格子は互いに相手の逆格子である。

**4. ブリルアンゾーン**固体物理では、$\vec b_1,\vec b_2,\vec b_3$ が張る平行六面体を逆格子の基本単位胞として使うことはまれで、逆格子の W-S 基本単位胞を用いる。

> **【第一ブリルアンゾーン】**
>
> 逆格子の W-S セルが**第一ブリルアンゾーン**（first Brillouin zone）である。

**5. 逆格子は実格子の巨視的対称性をすべて保つ**

$g$ を実格子の点群操作の一つとする。$\vec R_l$ が実格子ベクトルなら $g\vec R_l$ も実格子ベクトルである；$g^{-1}$ を $g$ の逆変換とすると、$g^{-1}\vec R_l$ も実格子ベクトルである。 任意の逆格子ベクトル $\vec K_h$ に対して

$$
\underbrace{\vec K_h}_{\text{逆格子ベクトル}}\cdot\underbrace{g^{-1}\vec R_l}_{\text{実格子ベクトル}}=2\pi n .
$$

点群操作は直交変換であり、操作の前後で空間の 2 点間の距離は変わらないので：

$$
g(\vec K_h\cdot g^{-1}\vec R_l)=g\vec K_h\cdot gg^{-1}\vec R_l=g\vec K_h\cdot\vec R_l=2\pi n .
$$

よって $\vec K_h$ が逆格子ベクトルなら、$g\vec K_h$ も逆格子ベクトルである。こうして $g\vec K_h$、$g^{-1}\vec K_h$ はいずれも逆格子ベクトル $\longrightarrow$ 実格子と逆格子は同じ対称性をもつ。

**6. 実格子の結晶面族 $(h_1h_2h_3)$ は逆格子ベクトルに垂直である**

> **【結晶面と逆格子ベクトル】**
>
> 実格子の結晶面族 $(h_1h_2h_3)$ は逆格子ベクトル $\vec K_h=h_1\vec b_1+h_2\vec b_2+h_3\vec b_3$ に垂直で、面間隔は
> 
> $$d_{h_1h_2h_3}=\frac{2\pi}{|\vec K_h|}.$$
>

*証明.* 1.2 で示したように、互いに素な面指数 $(h_1h_2h_3)$ はその族のうち原点に最も近い結晶面を表し、基本ベクトルと $\frac1{h_1}\vec a_1,\ \frac1{h_2}\vec a_2,\ \frac1{h_3}\vec a_3$ で交わる。 すると $\frac1{h_1}\vec a_1-\frac1{h_2}\vec a_2$ は結晶面内にある。一方

$$
\vec K_h\cdot\Big(\frac1{h_1}\vec a_1-\frac1{h_2}\vec a_2\Big)=(h_1\vec b_1+h_2\vec b_2+h_3\vec b_3)\cdot\Big(\frac1{h_1}\vec a_1-\frac1{h_2}\vec a_2\Big)=\vec b_1\cdot\vec a_1-\vec b_2\cdot\vec a_2=0 .
$$

したがって $h_{1,2,3}$ で決まる逆格子ベクトル $\vec K_h=h_1\vec b_1+h_2\vec b_2+h_3\vec b_3$ は面内の $\frac1{h_1}\vec a_1-\frac1{h_2}\vec a_2$ と垂直であり、 さらに $\frac1{h_1}\vec a_1-\frac1{h_3}\vec a_3$ とも垂直 $\longrightarrow$ $\vec K_h$ は $(h_1h_2h_3)$ 面に垂直である。

法線ベクトルは $\vec e_n=\vec K_h/|\vec K_h|$ なので、面間隔は

$$
\frac1{h_1}\vec a_1\cdot\vec e_n=\frac{2\pi}{|\vec K_h|}.
$$

$\square$

**7. 実格子についての周期関数**（e.g. ポテンシャル関数 $V(\vec r)=V(\vec r+\vec R_l)$）は $\vec K_h$ で Fourier 級数に展開できる

> **【周期関数の Fourier 級数】**
> 
> $$V(\vec r)=\sum_h V(\vec K_h)\,e^{i\vec K_h\cdot\vec r},\qquad V(\vec K_h)=\frac1\Omega\int_\Omega V(\vec r)\,e^{-i\vec K_h\cdot\vec r}\,d\vec r .$$
>

（Fourier 展開とみなせばよい）

*証明.* **（周期性）**

$$
V(\vec r+\vec R_l)=\sum_h V(\vec K_h)\,e^{i\vec K_h\cdot(\vec r+\vec R_l)},\qquad \text{ここで } e^{i\vec K_h\cdot\vec R_l}=e^{i2\pi n}=1,
$$

よって $V(\vec r+\vec R_l)=\sum_h V(\vec K_h)e^{i\vec K_h\cdot\vec r}=V(\vec r)$ となり、周期性を満たす！

**（係数）** $V(\vec r)=\sum_h V(\vec K_h)e^{i\vec K_h\cdot\vec r}$ より、

$$
\int_\Omega V(\vec r)\,e^{-i\vec K_{h'}\cdot\vec r}\,d\vec r=\sum_h V(\vec K_h)\int_\Omega e^{i(\vec K_h-\vec K_{h'})\cdot\vec r}\,d\vec r,
$$

$$
(\vec K_h-\vec K_{h'})\cdot\vec r=\Big(\sum h_i\vec b_i-\sum h_i'\vec b_i\Big)\cdot\sum x_i\vec a_i=2\pi\sum(h_i-h_i')x_i .
$$

基本単位胞 1 個の積分領域 $\Omega$ では、$\vec r=\sum x_i\vec a_i$ において $x_i\in[0,1]$ であり、$d^3\vec r=\vec a_1dx_1\cdot(\vec a_2dx_2\times\vec a_3dx_3)=\Omega\,dx_1dx_2dx_3$。したがって

$$
\begin{aligned} \int_\Omega V(\vec r)\,e^{-i\vec K_{h'}\cdot\vec r}\,d\vec r &=\sum_h V(\vec K_h)\int_\Omega e^{i(\vec K_h-\vec K_{h'})\cdot\vec r}\,d\vec r\\ &=\sum_h V(\vec K_h)\int_0^1\!\!\int_0^1\!\!\int_0^1 e^{2\pi i\sum(h_i-h_i')x_i}\,\Omega\,dx_1dx_2dx_3\\ &=\Omega\sum_h V(\vec K_h)\,\delta_{h_1h_1'}\delta_{h_2h_2'}\delta_{h_3h_3'}=\Omega\,V(\vec K_{h'}), \end{aligned}
$$

よって $V(\vec K_h)=\frac1\Omega\int_\Omega V(\vec r)e^{-i\vec K_h\cdot\vec r}d\vec r$。 $\square$

## 1.4　結晶の巨視的対称性

### 一、巨視的対称性の記述

**1. 対称操作**

点対称操作：ある点についての反転 & ある軸の周りの回転、およびそれらの組み合わせ $\longrightarrow$ 本質は幾何学的変換である

$$
\vec r(x_1,x_2,x_3)\ \longrightarrow\ \vec r\,{}'(x_1',x_2',x_3')=A\,\vec r(x_1,x_2,x_3),
$$

$A$ は（線形の）変換行列である。

性質：

1.  $A^TA=I$：これにより結晶の剛性、すなわち間隔が変わらないことが保証される；

2.  結晶がある直交変換のもとで不変なら、その変換は**対称操作**（symmetry operation）である；

3.  巨視的対称性の記述 $\iff$ 対称操作の列挙；

4.  三次元の直交変換 $=$ 軸回転 $+$ 点反転。

**2. 対称要素**

1.  ある軸の周りに $\frac{2\pi}{n}$ およびその倍数だけ回転して不変 $\longrightarrow$ その軸は $n$ 回回転軸であり、$n$ と記す；

2.  ある点についての反転で不変 $\longrightarrow$ その点は対称心であり、$i$ と記す；

3.  ある軸の周りに $\frac{2\pi}{n}$ 回転し、さらに（軸上の一点について）反転して不変 $\longrightarrow$ その軸は $n$ 回回反軸であり、$\bar n$ と記す。

### 二、並進対称性による巨視的対称性への制限

**1. 結晶がもち得る対称要素**

任意の回転対称軸があり、回転角を $\theta$ とする。この回転軸に垂直な結晶面を取り、面内に基本ベクトル $\vec a_1,\vec a_2$ を取る。

![図 14](/posts/solid-state-physics-note-1/fig_14.png)

対称性により $A'$、$B'$ に格子点がなければならないので

$$
\overline{B'A'}=n\,\overline{AB},\quad n\in\mathbb Z\qquad\longrightarrow\qquad n=1-2\cos\theta .
$$

すると $n$ は $-1,0,1,2,3$ を取り得て、対応する $\theta$ は $2\pi,\ \frac{2\pi}6,\ \frac{2\pi}4,\ \frac{2\pi}3,\ \frac{2\pi}2$ である。

> **【結晶がもち得る回転軸】**
>
> 結晶がもち得る回転軸は 1、2、3、4、6 回軸のみである；同様に、回反軸も $\bar1,\bar2,\bar3,\bar4,\bar6$ のみである。

特に：

1.  $\bar1$ は対称心 $i$ そのものである（点についての反転で不変）；

2.  $\bar2$ はその軸に垂直な鏡映面であり、$m$ と記す：$\bar2=m$；

3.  $\bar3$ は 3 回軸に対称心を加えたものと等価：$\bar3=3+i$。 したがって $\bar3$ という対称要素をもつ結晶は、必ず 3 と $i$ の対称要素も同時にもつ。

![図 15](/posts/solid-state-physics-note-1/fig_15.png)

*図中の表記：先绕轴转 = まず軸の周りに回転、再对中心反演 = 次に中心について反転*

1.  $\bar6=3+m$；

2.  $\bar4$ は特殊な対称要素である：$\bar4$ は 4 も $i$ も含まないが、2 を一つ含む。

> **【8 種類の独立な対称要素】**
>
> 以上をまとめると、結晶の巨視的対称性には独立な対称要素が 8 種類しかない：
> 
> $$1,\ 2,\ 3,\ 4,\ 6,\ \bar1\,(i),\ \bar2,\ \bar4 ,$$
>
> このうち 1 は恒等操作 $E$ と等価である。
>

**2. 対称要素の組み合わせ規則**対称要素の組み合わせにも制限がある。

- e.g. 1　2 本の 2 回軸のなす角は $30^\circ,45^\circ,60^\circ,90^\circ$ しか取れない；

- e.g. 2　6 回軸が 2 本以上あることはあり得ない；6 回軸と 4 回軸が交わることもあり得ない。

### 三、実例

![図 16](/posts/solid-state-physics-note-1/fig_16.png)

*図中の表記：次轴 = 回軸、正四面体 = 正四面体*

**1. 立方対称（sc、bcc、fcc など）の対称要素と対称操作**

対称要素；対称操作。

3 個の 4 回軸；$\langle100\rangle$；$\frac\pi2,\ \pi,\ \frac{3\pi}2$ 回転；計 9 個。

4 個の 3 回軸；$\langle111\rangle$；$\frac23\pi,\ \frac43\pi$ 回転；計 8 個。

6 個の 2 回軸；$\langle110\rangle$；$\pi$ 回転；計 6 個。

1 個の 1 回軸；恒等操作 $E$；計 1 個。

；さらに反転 $i$ を加えて；合計 48 個。

。

**2. 正四面体対称の対称要素と対称操作**（ここでは立方体を使う方法による）

対称要素；対称操作。

3 個の $\bar4$；$\langle100\rangle$；$\frac\pi2,\ \pi,\ \frac{3\pi}2$ 回転；計 9 個。

4 個の 3；$\langle111\rangle$；$\frac23\pi,\ \frac43\pi$ 回転；計 8 個。

6 個の $\bar2$；$\langle110\rangle$；$\pi$ 回転；計 6 個。

1 個の 1；恒等操作 $E$；計 1 個。

；合計 24 個。

。

### 四、結晶の巨視的対称性と巨視的物性

e.g. 誘電率 $\varepsilon$ は 2 階のテンソルで、$\vec D=\varepsilon\vec E$。

対称操作 $A$ があり、$A^{-1}=A^T$ とする。操作後は $\vec E\,{}'=A\vec E$、$\vec D\,{}'=A\vec D$。したがって

$$
\vec D\,{}'=A\varepsilon\vec E,\qquad \vec E=A^{-1}\vec E\,{}',
$$

$$
\vec D\,{}'=(A\varepsilon A^{-1})\vec E\,{}'=\varepsilon'\vec E\,{}'\quad\Longrightarrow\quad \varepsilon'=A\varepsilon A^{-1}=A\varepsilon A^T .
$$

> **【対称性によるテンソルへの制限】**
>
> しかし $A$ は結晶の対称操作なので、次が成り立たなければならない：
> 
> $$\varepsilon'=A\varepsilon A^T=\varepsilon .$$
>

これが、$A$ という対称性をもつ結晶に対して誘電テンソル $\varepsilon$ が満たすべき条件である。

e.g. 立方対称をもつ結晶には 4 回軸が 3 本ある。$A$ を $z$ 軸周りの $\theta=\pi$ の回転とすると：

$$
A=\begin{pmatrix}-1&&\\&-1&\\&&1\end{pmatrix},\qquad \varepsilon=\begin{pmatrix}\varepsilon_{11}&\varepsilon_{12}&\varepsilon_{13}\\ \varepsilon_{21}&\varepsilon_{22}&\varepsilon_{23}\\ \varepsilon_{31}&\varepsilon_{32}&\varepsilon_{33}\end{pmatrix} =A\varepsilon A^T=\begin{pmatrix}\varepsilon_{11}&\varepsilon_{12}&-\varepsilon_{13}\\ \varepsilon_{21}&\varepsilon_{22}&-\varepsilon_{23}\\ -\varepsilon_{31}&-\varepsilon_{32}&\varepsilon_{33}\end{pmatrix},
$$

よって $\varepsilon_{13}=\varepsilon_{31}=\varepsilon_{23}=\varepsilon_{32}=0$。同様に $x$ 軸について解析すると $\varepsilon_{12}=\varepsilon_{21}=0$ が得られる。 さらに $[111]$ 方向の周りに $\frac{2\pi}3$ 回転させると、$\varepsilon_{\alpha\beta}=\varepsilon_0\delta_{\alpha\beta}$ となる。

> **【立方晶の誘電テンソル】**
>
> 立方対称の結晶では、誘電テンソルはスカラーに縮退する。

同様にして次のことが示せる：

- 正四面体対称 $\longrightarrow$ 誘電テンソルはやはりスカラー；

- 六方対称 $\longrightarrow$ $\varepsilon=\begin{pmatrix}\varepsilon_\perp&0&0\\0&\varepsilon_\perp&0\\0&0&\varepsilon_\parallel\end{pmatrix}$、 $\varepsilon_\parallel$ は 6 回軸に沿う方向、$\varepsilon_\perp$ は 6 回軸に垂直な面内を表す。このような結晶では**複屈折**（birefringence）が生じる。

## 1.5　結晶格子と結晶構造の分類

### 一、群の概念

**1. 群**：集合内に積を定め、閉包性・結合律・単位元・逆元を満たすもの。

**2. 対称操作群 —— 点群、空間群**

集合の元；結晶の対称操作。

積；続けて行う（合成）操作。

単位元；恒等操作 $E$。

逆元；回転角や並進ベクトルの大きさが等しく、向きが逆の操作。

立方対称の 48 個の巨視的操作が群の定義と群の規則を満たすことは容易に確かめられる。

結晶の対称操作 $=\{$並進対称操作、点群対称操作$\}$。一般の対称操作は

$$
\vec r\,{}'=g\vec r=\{A\,|\,\vec t\}\,\vec r=A\vec r+\vec t ,
$$

と書ける。ここで $A$ は点群対称操作、$\vec t$ は並進対称操作に対応する。

### 二、7 つの晶系 & 14 種類の格子

対称群で結晶を分類する。まずは並進を考えない。格子だけで結晶を記述するなら、一般に慣用単位胞の結晶軸 $\vec a,\vec b,\vec c$ で記述でき、 具体的には長さ $a,b,c$ となす角 $\alpha,\beta,\gamma$ で表される。

群論 $\longrightarrow$ 晶系は 7 つしかないことが厳密に示される（$a,b,c,\alpha,\beta,\gamma$ の関係で決まる）。

![図 17](/posts/solid-state-physics-note-1/fig_17.png)

*図中の表記：结点 = 格子点*

1.  **三斜晶系**：対称要素は $E$（または 1）と $i$（または $\bar1$）のみ。$a,b,c$ はすべて異なり、$\alpha,\beta,\gamma$ もすべて異なる。 対応する点群は $C_i$ で、2 つの対称要素 $E$、$i$ のみを含む。

2.  **単斜晶系**：2 回軸があれば、その 2 回軸を $\vec c$ 方向に取る。$\vec a$ を $180^\circ$ 回転させて $-\vec a$ になるためには $\vec a\perp\vec c$ でなければならず、同様に $\vec b\perp\vec c$。 $a,b,c$ はすべて異なり、$\alpha=\beta=\frac\pi2\neq\gamma$。対応する点群は $C_{2h}$ で、2 回軸と $i$ をもち、4 つの群元を含む。

3.  **直方晶系（斜方晶系）**：2 回軸が 2 本あれば、それらを結晶軸に取り、同様の議論から $\alpha=\beta=\gamma=\frac\pi2$、$a,b,c$ はすべて異なる。 対応する点群は $D_{2h}$ で、3 本の 2 回軸と $i$ をもち、8 つの群元を含む。

4.  **正方晶系**：4 回軸があれば、それを $\vec c$ 方向に取る。$c$ はまず 2 回軸でもあるので $\alpha=\beta=\frac\pi2$；4 回軸であるから $a=b$、$\gamma=\frac\pi2$。 よって $a=b\neq c$、$\alpha=\beta=\gamma=\frac\pi2$。対応する点群は $D_{4h}$ で、4 回軸、4 本の 2 回軸と $i$ をもち、16 個の群元をもつ。

5.  **六方晶系**：6 回軸 $\vec c$ があれば $\longrightarrow$ それは 2 回軸でもある $\longrightarrow$ $\alpha=\beta=\frac\pi2$；かつ $a=b$、$\gamma=\frac{2\pi}3$。 よって $a=b\neq c$、$\alpha=\beta=\frac\pi2$、$\gamma=\frac{2\pi}3$。対応する点群は $D_{6h}$ で、 6 回軸、$i$ に加え、6 回軸に垂直な 2 回軸を 6 本もち、24 個の群元をもつ。

6.  **立方晶系**：4 回軸が 2 本あれば、必ず 4 回軸 3 本、3 回軸 4 本、2 回軸 6 本がある。すなわち立方体である。 $a=b=c$、$\alpha=\beta=\gamma=\frac\pi2$。対応する点群は $O_h$ で、48 個の群元をもち、結晶の中で最も対称性の高い点群である。

7.  **三方晶系**：3 回軸があり、この軸と $\vec a,\vec b,\vec c$ のなす角が等しくなるように取る（常に見つけられる）と、$a=b=c$、$90^\circ\neq\alpha=\beta=\gamma<120^\circ$。対応する点群は $D_{3d}$ で、 3 回軸 1 本と、それに垂直な 2 回軸 3 本をもち、12 個の群元を含む。

**2. 14 種類の格子**

点群の対称操作に加えて、並進操作も同時に考える必要がある（e.g. sc、bcc、fcc はいずれも立方体だが、並進対称性が異なる）。 完全な対称性の観点からは、14 種類の格子が存在する。これらは常に「心を加える」方法で構成できる：

1.  心を加えない：単純（P）；

2.  体心（I）：$\frac{\vec a}2+\frac{\vec b}2+\frac{\vec c}2$ の位置；

3.  面心（F）：すべての面の中心に加える；

4.  底心を加える（A、B、C）：一般に $\vec c$ を主対称軸に選び、$\vec a\vec c$ 面、$\vec b\vec c$ 面に心を加えたものを B、A と記す；こうしてできる有心格子を C、B、A 格子と呼ぶ。

2 組の平行な面に面心を加えると $\longrightarrow$ 格子の基本的な要請が破れる：

![図 18](/posts/solid-state-physics-note-1/fig_18.png)

A 心と B 心が等価でないことがわかる。

> **【14 種類の格子】**
>
> ① 三斜 $\to$ P；② 単斜 $\to$ P、B；③ 直方 $\to$ P、I、F、C；④ 正方 $\to$ P、I。
>
> ⑤ 立方 $\to$ P、I、F；⑥ 六方 $\to$ P；⑦ 三方 $\to$ P。

### 三、結晶構造の 32 種類の点群 & 230 種類の空間群

1.  32 種類の結晶点群 $\longrightarrow$ 並進は考えない；格子点の点群 & 基本構造の対称性を考える。

2.  230 種類の結晶空間群 $\longrightarrow$ 並進も考える。

## 1.6　結晶の X 線回折

### 一、Bragg 反射の式

間隔 $d$ の結晶面に対して、強め合う干渉の条件は：

> **【Bragg の式】**
> 
> $$2d\sin\theta=n\lambda,\qquad n\in\mathbb Z.$$
>

![図 19](/posts/solid-state-physics-note-1/fig_19.png)

Note：① $\lambda\sim d$（X 線の波長域など）でのみ適用でき、$\lambda\gg d$（可視光など）では適用できない；② 回折強度の分布は与えない。

### 二、Laue 方程式

**1. Laue 方程式**

結晶の X 線回折 $\longrightarrow$ 主として X 線 & 核外電子の相互作用（散乱）であり、原子核の影響は無視できる。 散乱：$|\vec k\rangle$ 状態から $|\vec k'\rangle$ 状態へ移る。

散乱ポテンシャルを $V(\vec r)=c\,n(\vec r)$ と仮定し、電子密度に比例するとする。摂動論の Born 近似により、遷移行列要素は

$$
\langle\vec k'|V(\vec r)|\vec k\rangle\equiv\int\psi_{\vec k'}^*\,c\,n(\vec r)\,\psi_{\vec k}\,d\vec r .
$$

光子の平面波状態を $\psi_{\vec k}(\vec r)=e^{i\vec k\cdot\vec r}$ とすると

$$
\langle\vec k'|V(\vec r)|\vec k\rangle=c\int n(\vec r)\,e^{i(\vec k-\vec k')\cdot\vec r}\,d\vec r .
$$

散乱振幅 $\propto$ 遷移確率であり、$\vec k'$ 方向の散乱波の振幅は

$$
u_{\vec k\to\vec k'}=c\int\underbrace{n(\vec r)}_{\text{数密度}}\ \underbrace{e^{i(\vec k-\vec k')\cdot\vec r}}_{\text{位相因子}}\,d\vec r .
$$

![図 20](/posts/solid-state-physics-note-1/fig_20.png)

**$c$ の意味**：$n(\vec r)=\delta(\vec r)$ と取ると $u_{\vec k\to\vec k'}=c$ となるので、$c$ は点電荷の散乱振幅である。

原子が格子上に分布しているなら $\longrightarrow$ $n(\vec r)$ は $\vec R_l$ についての周期関数 $\longrightarrow$ $n(\vec r)$ は逆格子ベクトルで展開できる：

$$
n(\vec r)=\frac1V\sum_h n(\vec K_h)\,e^{i\vec K_h\cdot\vec r},\qquad n(\vec K_h)\equiv\int_V n(\vec r)\,e^{-i\vec K_h\cdot\vec r}\,d\vec r .
$$

結晶の体積が十分大きいとき、次が示せる：

$$
\frac1V\int e^{i(\vec k-\vec k'+\vec K_h)\cdot\vec r}\,d\vec r=\delta_{\vec k'-\vec k,\vec K_h}.
$$

すると（数密度を逆格子で展開して）

> **【散乱振幅】**
> 
> $$u_{\vec k\to\vec k'}=c\sum_h n(\vec K_h)\,\delta_{\vec k'-\vec k,\vec K_h}.$$
>

これは、散乱前後の波数ベクトルの差 $\Delta\vec k$ が $\vec K_h$ に限られ、しかも振幅 $\propto n(\vec K_h)$（振幅は展開係数に比例する）であることを示している。

> **【Laue の定理】**
>
> 一組の逆格子ベクトルが可能な X 線反射を決め、回折強度は
> 
> $$I_{\vec k\to\vec k'}=|u_{\vec k\to\vec k'}|^2=c^2|n(\vec K_h)|^2 .$$
>

$\vec k$ が一定（$\iff$ 単色で方向の定まった平行光）なら、$\Delta\vec k=\vec k'-\vec k=\vec K_h$ のときにのみ観測される。

**2. Laue Eq. から Bragg Eq. を導く**

**弾性散乱**（elastic scattering）： $\begin{cases}\vec k'=\vec k+\vec K_h\\ \vec k'^2=\vec k^2\end{cases}$ より

$$
\vec k'^2=(\vec k+\vec K_h)^2=\vec k^2+\vec K_h^2+2\vec k\cdot\vec K_h,
$$

よって $2\vec k\cdot\vec K_h+\vec K_h^2=0$。図のように、

$$
2|\vec k||\vec K_h|\cos\Big(\frac\pi2+\theta\Big)+|\vec K_h|^2=0 \ \longrightarrow\ \frac{2\sin\theta}{|\vec K_h|}=\frac1{|\vec k|}=\frac\lambda{2\pi}.
$$

![図 21](/posts/solid-state-physics-note-1/fig_21.png)

$\vec K_h'$ を $\vec K_h$ 方向で最短の逆格子ベクトル（第 1 結晶面）とすると、$\vec K_h=n\vec K_h'$、$d=\frac{2\pi}{|\vec K_h'|}$ であり、Bragg の式 $2d\sin\theta=n\lambda$ が得られる。

> **【Laue 方程式と Bragg の式】**
> 
> $$\begin{cases}\vec k'=\vec k+\vec K_h\\ \vec k'^2=\vec k^2\ \ (\text{エネルギー保存})\end{cases}\text{のすべての解} \quad\iff\quad 2d\sin\theta=n\lambda\ \ \text{全結晶面について }(n,d).$$
>

ゆえに Bragg の式（強め合う干渉の条件を与える）と Laue の回折ピークは一対一に対応する。

$*$ 結晶回折学では、$\vec K_h$ に対応する $(h_1h_2h_3)$ 指数を**回折指数**（diffraction indices）と呼ぶ。

### 三、原子散乱因子 & 幾何構造因子

回折強度 $\longrightarrow$ 逆格子ベクトル成分 $n(\vec K_h)=\int_V n(\vec r)\,e^{-i\vec K_h\cdot\vec r}\,d\vec r$。

**1. 点散乱モデル** $n(\vec r)=\sum_l\delta(\vec r-\vec R_l)$（各格子点 $\vec R_l$ に電子がある）、

$$
n(\vec K_h)=\sum_l\int\delta(\vec r-\vec R_l)\,e^{-i\vec K_h\cdot\vec r}\,d\vec r=\sum_l e^{-i\vec K_h\cdot\vec R_l}=N\quad(\text{単位胞の数}),
$$

なぜなら $\vec K_h\cdot\vec R_l=2\pi n$ だからである。

$$
u_{\vec k\to\vec k'}=\sum_h cN\,\delta_{\vec k'-\vec k,\vec K_h}=\begin{cases}cN,&\vec k'-\vec k=\vec K_h\\0,&\text{それ以外}\end{cases}
$$

$\vec k'-\vec k=\vec K_h$ のとき Laue 条件が満たされ、回折ピークの振幅は電子 1 個の回折振幅の $N$ 倍になる（$N$ 個の原子が同時に寄与し、位相がそろって強め合う）。

**2. 原子散乱モデル** $n(\vec r)=\sum_l\rho(\vec r-\vec R_l)$、$\rho(\vec r-\vec R_l)$ は $\vec R_l$ における局所的な電子密度である。

$$
n(\vec K_h)=\sum_l\int\rho(\vec r-\vec R_l)\,e^{-i\vec K_h\cdot\vec r}\,d\vec r .
$$

$\vec\xi=\vec r-\vec R_l$ とおくと、

$$
n(\vec K_h)=\sum_l e^{-i\vec K_h\cdot\vec R_l}\int\rho(\vec\xi)\,e^{-i\vec K_h\cdot\vec\xi}\,d\vec\xi=Nf(\vec K_h),
$$

$$
f(\vec K_h)=\int\rho(\vec\xi)\,e^{-i\vec K_h\cdot\vec\xi}\,d\vec\xi\ \ (\text{{原子散乱因子}（atomic form factor）}).
$$

散乱振幅は

$$
u_{\vec k\to\vec k'}=\sum_h cNf(\vec K_h)\,\delta_{\vec k'-\vec k,\vec K_h}=\begin{cases}cNf(\vec K_h),&\vec k'-\vec k=\vec K_h\\0,&\text{otherwise}\end{cases}
$$

これは $\delta(\vec r)$（点電荷）$\to\rho(\vec r)$（電荷分布）と置き換えた結果である。$\vec k'-\vec k$ が異なる $\vec K_h$ のとき、$f(\vec K_h)$ も異なり得る。

**例 1** 水素原子　 $\rho(r)=(\pi a_B^3)^{-1}\exp(-2r/a_B)$、

$$
\begin{aligned} f(\vec K_h)&=\int\rho(\vec r)\exp(-i\vec K_h\cdot\vec r)\,d\vec r =\int_0^\infty\!\!\int_0^\pi\!\!\int_0^{2\pi}(\pi a_B^3)^{-1}\exp\Big(-\frac{2r}{a_B}-iK_hr\cos\theta\Big)\,r^2\sin\theta\,dr\,d\theta\,d\varphi\\ &=\frac{2}{iK_ha_B^3}\int_0^\infty e^{-2r/a_B}\big(e^{iK_hr}-e^{-iK_hr}\big)\,r\,dr =\frac{16}{(4+K_h^2a_B^2)^2}. \end{aligned}
$$

$a_B\to0$ で点電荷の結果に戻る。

Note：原子が凝集して結晶になる $\longrightarrow$ 最外殻電子は再分布するはずである：

![図 22](/posts/solid-state-physics-note-1/fig_22.png)

*図中の表記：分布变化 = 分布の変化*

しかし実験は自由原子の電子分布とよく一致する $\longrightarrow$ X 線回折強度は電子のわずかな再分布には敏感でない。

**Review**

$$
\text{Laue 方程式}\ \begin{cases}u_{\vec k\to\vec k'}=c\sum_h n(\vec K_h)\,\delta_{\vec k'-\vec k,\vec K_h}\\[2pt] \text{一組の逆格子ベクトルが回折ピーク \& その強度を決める}\\[2pt] I_{\vec k\to\vec k'}=|u_{\vec k\to\vec k'}|^2=c^2|n(\vec K_h)|^2\end{cases}
$$

強度 $\sim n(\vec K_h)$ であり、$n(\vec K_h)$ は電子の数密度から求められる：$n(\vec K_h)=\int_V n(\vec r)\,e^{-i\vec K_h\cdot\vec r}\,d\vec r$。

1.  点散乱モデル：$n(\vec r)=\sum_l\delta(\vec r-\vec R_l)$、 $u_{\vec k\to\vec k'}=\begin{cases}cN,&\vec k'-\vec k=\vec K_h\\0,&\text{otherwise}\end{cases}$分布による違いはない。

2.  原子散乱モデル（各 basis に原子が 1 個だけ）：$n(\vec r)=\sum_l\rho(\vec r-\vec R_l)$、 $u=\begin{cases}cNf(\vec K_h),&\vec k'-\vec k=\vec K_h\\0,&\text{otherwise}\end{cases}$、

$$
f(\vec K_h)=\int\rho(\vec r)\,e^{-i\vec K_h\cdot\vec r}\,d\vec r\quad(\text{原子散乱因子}),
$$

すなわち 1 つの basis の電子分布の Fourier 変換である。

3.  **幾何構造因子**最も一般的な場合：複合格子で、単位胞に原子が 2 個以上ある。このとき

$$
n(\vec r)=\underbrace{\sum_l}_{\text{格子についての和}}\ \underbrace{\sum_i}_{\substack{\text{basis 内の第 } i \text{ 番目の}\\\text{原子の電子分布についての和}}}\rho_i(\vec r-\vec R_l-\vec r_i).
$$

$\vec\xi=\vec r-\vec R_l-\vec r_i$ とおくと（本質的には $n(\vec K_h)$ を書きやすくするため）、

$$
\begin{aligned} n(\vec K_h)&=\sum_l\sum_i\int\rho_i(\vec\xi)\,e^{-i\vec K_h\cdot(\vec\xi+\vec R_l+\vec r_i)}\,d\vec\xi =\sum_l\sum_i e^{-i\vec K_h\cdot\vec R_l}e^{-i\vec K_h\cdot\vec r_i}\int\rho_i(\vec\xi)\,e^{-i\vec K_h\cdot\vec\xi}\,d\vec\xi\\ &=N\sum_i f_i(\vec K_h)\,e^{-i\vec K_h\cdot\vec r_i}=NF(\vec K_h). \end{aligned}
$$

> **【幾何構造因子】**
> 
> $$F(\vec K_h)=\sum_i f_i(\vec K_h)\,e^{-i\vec K_h\cdot\vec r_i},$$
>
> $f_i$ は単位胞の basis 中の第 $i$ 番目の原子の原子散乱因子である。単原子の $f$ を多原子の $F$ に置き換えたものに相当する。
> 
> $$u_{\vec k\to\vec k'}=\sum_h cNF(\vec K_h)\,\delta_{\vec k'-\vec k,\vec K_h}=\begin{cases}cNF(\vec K_h),&\vec k'-\vec k=\vec K_h\\0,&\text{otherwise}\end{cases}\qquad I_{\vec k\to\vec k'}=c^2N^2|F(\vec K_h)|^2 .$$
>
> $F(\vec K_h)$：点電荷の散乱振幅に対する比。
>

実際の応用では、$\vec r_i$（基本構造内での相対位置）と $\vec K_h$（逆格子ベクトル）を常に実格子・逆格子の基本ベクトルで表す：

$$
\begin{cases}\vec r_i=x_{i1}\vec a_1+x_{i2}\vec a_2+x_{i3}\vec a_3 & (x_{ij}\ \text{は一般に分数})\\ \vec K_h=h_1\vec b_1+h_2\vec b_2+h_3\vec b_3 & (h_j\ \text{は必ず整数})\end{cases} \quad\Longrightarrow
$$

$$
F(\vec K_h)=\sum_i f_i(\vec K_h)\,e^{-2\pi i(h_1x_{i1}+h_2x_{i2}+h_3x_{i3})}.
$$

**4. 消滅則**

方程式 $u_{\vec k\to\vec k'}=\sum_h cNF(\vec K_h)\,\delta_{\vec k'-\vec k,\vec K_h}$ によれば：$F(\vec K_h)=0$ なら、Laue 方程式を満たしていても回折光は現れない。

**例 2** CsCl　 複合 sc、$\vec r_i$：A $(0,0,0)$、B $(\frac12,\frac12,\frac12)$。

$$
F(\vec K_h)=f_A(\vec K_h)+f_B(\vec K_h)\,e^{-i\pi(h_1+h_2+h_3)}=\begin{cases}f_A+f_B,&h_1+h_2+h_3=\text{偶数}\\ f_A-f_B,&h_1+h_2+h_3=\text{奇数}\end{cases}
$$

結晶学では、慣用単位胞と結晶面のミラー指数 $(hkl)$（慣用単位胞の 3 本の稜 $\vec a,\vec b,\vec c$ で決まる指数）を用いるのが習慣である。

慣用単位胞は拡大された単位胞である。例えば Na 結晶は bcc だが、その慣用単位胞の構造は CsCl と同じである：

$$
F(\vec K_{hkl})=\begin{cases}2f_{\rm Na}(\vec K_{hkl}),&h+k+l\ \text{偶数}\\0,&h+k+l\ \text{奇数}\end{cases}
$$

完全な消滅が起こり得る。

------------------------------------------------------------------------

Note：

1.  $\vec a,\vec b,\vec c$ を $\vec a_1,\vec a_2,\vec a_3$ の代わりに用いると、実格子が拡大される $\longrightarrow$ 逆格子は小さくなる $\longrightarrow$ 余分な逆格子点が生じる。

2.  Na 結晶：b.c.c. 格子として解析すると $\longrightarrow$ 逆格子は f.c.c.

![図 23](/posts/solid-state-physics-note-1/fig_23.png)

*図中の表記：灰粗线所连两点） = 灰色の太線で結んだ 2 点）、单胞 = 慣用単位胞、倒格点 = 逆格子点、灰点：多余倒格点 = 灰色の点：余分な逆格子点*

ミラー指数で結晶面を表し、面間隔の式 $d_{hkl}=\frac{2\pi}{|\vec K_{hkl}|}$ でこの面族の間隔を求める場合： $h,k,l$ が消滅則を満たすとき、得られるのは本当の面間隔ではない。$\vec K_{hkl}$ がその方向の真の最短逆格子ベクトルより小さいので $\longrightarrow$ 大きめの面間隔が得られてしまう。 その結果、実空間で一部の結晶面が見落とされる。例えば $\vec K_{100}$：$d=\frac{2\pi}{|\vec K_{100}|}=a$。

![図 24](/posts/solid-state-physics-note-1/fig_24.png)

*図中の表記：遗漏晶面 = 見落とされた結晶面*

### 四、エワルドの作図法 & 3 種類の X 線結晶解析法

Laue 方程式 $\longrightarrow$ 結晶の回折方向への制限：$\vec k$ を固定すると、$\vec k'$ をちょうど $\vec k+\vec K_h$ にするのは難しい； $\vec k$ への制限を緩める $\longrightarrow$ Bragg ピークが見えやすくなる。

![図 25](/posts/solid-state-physics-note-1/fig_25.png)

*図中の表記：入射方向 = 入射方向*

$\vec k$ 空間において、入射波数ベクトル $\vec k_0$ の終点 $O$ を任意の逆格子点に置き、$\vec k_0$ の始点 $C$ を中心に球面を描くと、$|\vec k'|=|\vec k_0|$ $\longrightarrow$ $\vec k'$ は球面上にある。 一方 $\vec k'-\vec k=\vec G$ で、$\vec G$ は逆格子ベクトル $\longrightarrow$ $\vec k'$ の終点 $P$ は球面上かつ逆格子点上にある。

$CP$ の延長方向に回折ピークが観測できる。

実験的に Bragg 反射の起こる機会を増やす方法：

**① Laue 法**白色（非単色）X 線を用い、$|\vec k|$ は変化するが方向は変わらない。

![図 26](/posts/solid-state-physics-note-1/fig_26.png)

2 つの球の間（影の部分）にある逆格子点はすべて回折条件を満たす。

**② 回転結晶法**単色 X 線を用い、結晶を回転させる（$\vec k$ の方向を変えることに相当）。$\vec k$ は固定のまま、実格子が回れば逆格子も回る； Ewald 球は $\vec k$ 空間に固定されている。

![図 27](/posts/solid-state-physics-note-1/fig_27.png)

*図中の表記：这些格点 = これらの格子点、在圆周上运动 = 円周上を運動する、入射方向 = 入射方向*

角度 $\varphi$ を測れば、$2k$ より短いすべての逆格子ベクトルの長さがわかる。

**③ 粉末法**（**Debye–Scherrer 法**（Debye–Scherrer method））どの粉末粒子も回折を起こし得るが、向きはまちまち（空間的にばらばら）である； 回転法とは異なり、このとき逆格子点は球面上を運動する。

**Note**：本節では結晶の X 線回折の基本的な幾何学的理論（$\hookrightarrow$ 結晶回折の運動学的理論）のみを扱った。

- 剛体格子の仮定は格子の熱振動を無視している：実際には近接原子間距離は熱運動により 10% も変動し得るが、それでも鋭い X 線反射が得られる。 Debye $\longrightarrow$ **Debye–Waller 因子**（Debye–Waller factor）。

- 弾性散乱もまた一つの近似である。

- X 線が厚めの試料を通過するとき、次々と続く原子面からの回折ビームが入射ビームと相互作用する $\longrightarrow$ **一次消衰**（primary extinction）、Pendellösung effect（ペンデル解効果）。

- 本節の内容は電子線回折・中性子回折にも使える。

------------------------------------------------------------------------

## 1.7　準結晶

理想結晶 $\longrightarrow$ 基本単位胞を 3 次元空間で周期的に繰り返して得られる $\longrightarrow$ 長距離の並進対称性 & 配向秩序をもつ； 周期的な逆格子が対応するので、必ず鋭い回折斑点が現れる。

Q：1 種類の単位胞の代わりに 2 種類以上の単位胞を積み重ねて、空間を埋め尽くせるか？

**Penrose Diagram**細い菱形：内角 $\theta$、$4\theta$；太い菱形：内角 $2\theta$、$3\theta$；$\theta=36^\circ$。

1984 年、D. Shechtman：急冷した Al$_4$Mn 合金 $\longrightarrow$ 5 回対称の回折斑点（並進対称性と両立しない） $\longrightarrow$ 一種の 3 次元空間の Penrose Diagram。

つまりこの構造は完全に秩序をもちながら並進対称性をもたず、そのため並進対称性と両立しない巨視的対称性をもち得る。

> **【準結晶】**
>
> **準結晶**（quasicrystal） $\longrightarrow$ 長距離秩序はあるが、長距離の並進秩序はない。

5 本の特別な直線で菱形を切り、つなぎ合わせると **Ammann 格子**（Ammann lattice）が得られる $\longrightarrow$ 明らかに 5 回対称性をもつ。

![図 28](/posts/solid-state-physics-note-1/fig_28.png)

*図中の表記：灰线为 = 灰色の線は、线段，示意） = 線分、模式図）*

しかも任意の一組の平行直線は、長い間隔 $L$ と短い間隔 $S$ がフィボナッチ（LSLLSL$\cdots$）の順に並んでいる。

> **【黄金比】**
> 
> $$\frac LS=\tau=\frac{1+\sqrt5}2 .$$
>

Q：明るい回折斑点はどうやって生じるのか？はっきりした逆格子があれば、必ず鋭い回折斑点が現れる。

------------------------------------------------------------------------

### 一、一次元準周期格子

$L$、$S$ からなる集合に対して、反復規則 $T$ を定義する：

$$
TL=LS,\qquad TS=L,\qquad C_n=T^nL .
$$

すると

$$
\begin{aligned} C_0&=L\\ C_1&=LS\\ C_2&=LSL\\ C_3&=LSLLS\\ C_{n+1}&=C_nC_{n-1} \end{aligned}
$$

長さについて（$S=1$ とする）：

$$
S\to1\ \longrightarrow\ L\to\tfrac{1+\sqrt5}2,
$$

$$
L\to\tfrac{1+\sqrt5}2\ \longrightarrow\ LS\to\tfrac{3+\sqrt5}2=\Big(\tfrac{1+\sqrt5}2\Big)^2,
$$

と、同じ比率で拡大される。

$\lim_{n\to\infty}C_n$ が**標準一次元フィボナッチ格子**（Fibonacci lattice）である。

性質：

1.  完全に秩序がある：格子点が反復規則によって完全に決まるから。

2.  並進対称性はないが、自己相似性がある（スケールを変えても列は不変）：$LS\Leftrightarrow S'$、$LLS\Leftrightarrow L'$ とすると、やはりフィボナッチの順に並ぶ。

3.  $C_n$ において $L$ は $|L|_n$ 回、$S$ は $|S|_n$ 回現れ、$\lim_{n\to\infty}\frac{|L|_n}{|S|_n}=\tau$。 フィボナッチ数列 $0,1,1,\dots$：$f_0=0$、$f_1=1$、$f_{n+1}=f_{n-1}+f_n$、

$$
\lim_{n\to\infty}\frac{|L|_n}{|S|_n}=\lim_{n\to\infty}\frac{f_{n+1}}{f_n}=1+\cfrac1{1+\cfrac1{1+\cfrac1{1+\cdots}}}=\tau .
$$

------------------------------------------------------------------------

### 二、射影理論とその回折スペクトル

鍵となるのは Fibonacci 格子の逆格子を求めることである。

1985 年、Elser：低次元の準周期格子は、高次元の周期格子を低次元空間へ射影したものとみなせる。

![図 29](/posts/solid-state-physics-note-1/fig_29.png)

$\cot\theta=\tau$ とすると、$\bullet$（$\circ$ の直線への射影）はフィボナッチ格子をなす：

$$
\triangle:\ (n,\ n\tan\theta),\qquad \circ:\ (n,\ [n\tan\theta])\ \xrightarrow{\ \text{ }\xi\text{ への射影}\ }\ \xi_n=n\cos\theta+[n\tan\theta]\sin\theta .
$$

$\cos\theta=S$、$\cos\theta+\sin\theta=L$ と取ると、$\tan\theta=\frac1\tau$、$\sin\theta=\sin\theta+\cos\theta-\cos\theta=L-S$ であり、

$$
\xi_n=nS+(L-S)\Big[\frac n\tau\Big],
$$

これが標準 Fibonacci 数列であることは確かめられる。

点密度：$\rho(\xi)=\sum_n\delta(\xi-\xi_n)$。逆格子：

$$
\rho(q)=\int\rho(\xi)\,e^{-iq\xi}\,d\xi=\sum_n e^{-iq\xi_n},\qquad \xi_n\equiv nS+(L-S)\Big[\frac n\tau\Big].
$$

これが周期性をもつかどうかを知りたい。

$$
\Big[\frac n\tau\Big]=\frac n\tau-\underbrace{\Big\{\frac n\tau\Big\}}_{\text{小数部分}},\qquad \Big\{\frac n\tau+1\Big\}=\Big\{\frac n\tau\Big\},
$$

と書くと、$\{x\}$ は $T=1$ の周期関数である。そこで

$$
\xi_n=nS+(L-S)\frac n\tau-(L-S)\Big\{\frac n\tau\Big\}=np-(L-S)\Big\{\frac n\tau\Big\},\qquad p=S+\frac{L-S}\tau .
$$

したがって逆格子は

$$
\rho(q)=\sum_n e^{-iqnp}\ \underbrace{e^{iq(L-S)\{n/\tau\}}}_{\substack{\text{引数 } n/\tau\text{、周期 1 の周期関数で、}\\\text{Fourier 級数に書ける}}},
$$

$$
e^{iq(L-S)\{n/\tau\}}=\sum_m C_m(q)\,e^{i2\pi mn/\tau},
$$

$$
C_m(q)=\int_0^1 e^{iq(L-S)x}\,e^{-i2\pi mx}\,dx =e^{i[q(L-S)-2\pi m]/2}\,\frac{\sin\{[q(L-S)-2\pi m]/2\}}{[q(L-S)-2\pi m]/2}.
$$

すると

$$
\rho(q)=\sum_{n,m}C_m(q)\,e^{-in(pq-2\pi m/\tau)}.
$$

Poisson の和公式 $\sum_n e^{2\pi inx}=\sum_n\delta(x-n)$ より

$$
\rho(q)=\sum_{n,m}C_m(q)\,\delta\Big(\frac{pq}{2\pi}-\frac m\tau-n\Big) =\sum_{n,m}\underbrace{\frac{2\pi}p\,C_m(q)}_{\text{重み因子}}\ \underbrace{\delta\big[q-2\pi(p\tau)^{-1}(n\tau+m)\big]}_{\delta\text{ 関数}} .
$$

> **【Fibonacci 格子の回折スペクトル】**
>
> Fibonacci 格子の Fourier 変換は、逆空間における重み付き $\delta$ 関数の和であり、ピークは
> 
> $$q_{n,m}=2\pi(p\tau)^{-1}(n\tau+m)=2\pi D^{-1}(n\tau+m),\qquad D\equiv\tau p=L+\frac S\tau,$$
>
> に位置する。$D$ は Fibonacci 格子の平均格子定数である。
>

Laue 方程式より、$|\vec k'-\vec k|=q_{nm}=2\pi D^{-1}(n\tau+m)$ のとき回折極大が現れる。

回折ピークが $n,m$ で決まるのは、まさに 2 次元格子の射影の結果だからである。

実験的には薄膜技術で基板上に堆積させる $\longrightarrow$ 超格子材料。
