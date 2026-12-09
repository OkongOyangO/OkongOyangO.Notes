---
title: "🤒基礎位相幾何学ノート(2)｜代数的位相幾何――ホモトピー論、ファン・カンペンの定理、閉曲面の基本群"
date: 2020-12-01T09:06:18+08:00
draft: false
math: true
tags: ["Topology", "Algebraic Topology", "Mathematics", "Handwritten Notes"]
categories: ["Physics Notes"]
---

## Part.1 ホモトピー論

「位相幾何をやるなら力任せに練習しろ、なんて、あんまり役に立たないぞ」

<!--more-->

彼は納得がいかない様子だった。

「おいおい……ボウズ、俺が一か月かけて学んだ位相幾何学を、二か月で学びに来たってのか」

彼には学べなかった。

彼は「こんなの役に立たないよ」と言う。

私は「いや、これは役に立つ」と答えた。

「これは化勁（かけい）だよ。位相幾何学を学ぶというのは化勁を学ぶことなんだ」。その後は何だったか、「**圏の言葉で頭がいっぱい**」だの、「**自然変換**」だの。

彼がどうしても私を試すと言うので、私は「いいよ」と答えた。

言い終わるやいなや、彼はパッと立ち上がった。速い！　そして出てくるなり<strong>「基本群」</strong>に<strong>「頂点ホモトピー」</strong>ときた。私は全部受け流した。

受け流したあとは、当然、基礎位相幾何学の勉強は寸止めということで、こちらから<strong>「押し出しホモトピー」</strong>を一問出し、私は一声吼えて答案回収の構えに入った。この時間なら、基礎位相幾何学の寸止めルールでは、もう彼の負けだからだ。

私が拳を収めて手を止めたその隙に、彼は不意打ちで<strong>「位相群」</strong>を一問出してきた。

ああ、**油断した、まだ習っていなかった**。二分ほどして、その場で涙が出た。解けない。私は言った、<strong>婷婷（ティンティン）</strong>と。

**手書き原稿（PDF）：**[topology_02_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/topology_02/topology_02_handwritten.pdf)

**LaTeX 組版版（PDF）：**[topology_02_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/topology_02/topology_02_latex.pdf)

> 原文は知乎（中国語）に掲載：<https://zhuanlan.zhihu.com/p/323169271>

---

## 代数的位相幾何

### 2　ホモトピー

**① ポアンカレ：$S^2$ と $T^2$ が異なることの証明.**

![図 1](/posts/basic-topology-note-2/fig_1.png)

球面上の輪ゴム $\Longrightarrow$ 連続的に変化する道の族が得られる：時刻 $t$ の道 $\gamma_t:[0,1]\to X$。 $\{\gamma_t\}_{t\in[0,1]}$ は $\gamma_0$ から $\gamma_1$ への連続的な変化の過程を与える――これが**ホモトピー**（homotopy）である。

**②** $\Omega X=\{X\text{ における }x_0\text{ を始点かつ終点とする閉じた道}\}$。$\Omega X$ には積が定義できる。

$$
\Omega X\times\Omega X\xrightarrow{\ *\ }\Omega X,\qquad (p,q)\longmapsto p*q=\text{まず歩く }p\text{、次に歩く }q .
$$

この演算は結合的ではない（時間配分が異なる）：$(a*b)*c\overset{?}{=}a*(b*c)$ だが、一方から他方へ連続的に移すことはできる。

$$
\begin{array}{c|ccc} & a & b & c\\\hline (a*b)*c & \tfrac14 & \tfrac14 & \tfrac12\\[2pt] a*(b*c) & \tfrac12 & \tfrac14 & \tfrac14 \end{array}
$$

![図 2](/posts/basic-topology-note-2/fig_2.png)

*図中の表記：道路时刻 = 道の時刻、同伦时刻 = ホモトピーの時刻*

「$*$」の積は結合的ではないが、ホモトピーを除いて（up to a homotopy、ホモトピーの差を除いて）結合的である。

![図 3](/posts/basic-topology-note-2/fig_3.png)

*図中の表記：（ホモトピー）X と Y を位相空間とする。X から Y への一つのホモトピーとは、連続写像の族のことである。各々は連続写像であり、かつ時刻に連続的に依存する。厳密には、連続写像として定義される。記号や図による表し方もある。*

$X\times[0,1]$ は柱体のように見える。これを $Y$ に写すとねじれた柱体になる：

![図 4](/posts/basic-topology-note-2/fig_4.png)

*図中の表記：上底 = 上底面、下底 = 下底面、时刻切片 = 時刻スライス*



$h_t(x)=H(x,t)\ \forall x$、すなわち $h_t=H(\cdot,t)$ を、ホモトピー $H$ の $t$ **切片**（section）と呼ぶ。こうして $H\longleftrightarrow$ 切片の族 $\{h_t\}_{t\in[0,1]}$ が対応する（特別な場合 $X=[0,1]$ では $h_t$ は道である）。 $H$ は切片の族で記述できる。

各道 $\eta_x:[0,1]\to Y$、$t\mapsto H(x,t)$ を、$H$ の $x$ における**軌跡**（trace）と呼ぶ。

**例 1**　 $Y$ が $E^n$ の凸部分集合（$\forall P,Q\in Y$ に対し線分 $\overline{PQ}\subset Y$）であれば、$\forall$ $X$ から $Y$ への連続写像 $f,g$ に対して**直線ホモトピー**（straight-line homotopy）

$$
H(x,t)=f(x)+t\big(g(x)-f(x)\big),
$$

が存在する。$f$ から $g$ へ「等速で歩いていく」ものである。

**例 2**　 $Y$ は $S^n$ で、$f,g\in C(X,S^n)$ かつ $\forall x\in X$ に対し $f(x)\neq-g(x)$ とする。 $E^{n+1}$ の中で $f\to g$ の直線ホモトピーを作ると、各軌跡は原点を通らないので、$f(x)$ から $g(x)$ への線分は中心射影で $S^n$ 上に写せる。

$$
h_t(x)=\frac{(1-t)f(x)+t\,g(x)}{\big\|(1-t)f(x)+t\,g(x)\big\|}.
$$

とおくと、$h_0=f$、$h_1=g$ となる。

ホモトピーを定義するのは**ホモトピーで割る**ためである：ホモトピックなものを「等しい」とみなす（すると「$*$」は結合的になる）。 ホモトピーで割ると、ホモトピーのとり方は「忘れられる」。

**まとめ：圏 Top.** 対象：$X,Y,Z$；射：連続写像 $f,g,h$。

![図 5](/posts/basic-topology-note-2/fig_5.png)

*図中の表記：空间 = 空間*

射があるだけでなく、射と射の間にもホモトピーがある。「二層の射」を定義する：**2-射**（2-morphism）（すなわち射の間の射）。 この世界は圏よりも豊かであり、2-morphism と呼ばれる。

**例 3** Vec 圏　 対象：線形空間 $V,W,U$；射：線形写像。行列の相似（$V$ の基底を取り替える） $\longrightarrow$ 射の間に「相似」「共役」があり、たとえば $f=S^{-1}\circ g\circ S$ となる。この共役関係は 2-射に似ている。

**ホモトピーで割りたい** $\Longrightarrow$ ホモトピーが実際に同値関係であることが必要である。

> **【Thm】**
>
> ホモトピーは $C(X,Y)$ 上の同値関係を与える：① 反射律；② 対称律；③ 推移律。

*証明.*

1.  $H(x,t)=f(x)\ \forall t$ とおけば、ホモトピーが得られる。

2.  $f\overset{H}{\simeq}g$ ならば、$\exists\,H':g\simeq f$ s.t. $H'(x,t)=H(x,1-t)$（時間軸の反転）。

3.  $f\overset{F}{\simeq}g$、$g\overset{G}{\simeq}h$ ならば、

$$
H(x,t)=\begin{cases}F(x,2t), & t\le\tfrac12\\ G(x,2t-1), & t\ge\tfrac12\end{cases}\qquad\text{（「積ホモトピー」）}.
$$

$\square$

![図 6](/posts/basic-topology-note-2/fig_6.png)

*図中の表記：同伦可以 = ホモトピーは、叠着来 = 重ねて行える、给出 = 与える、挨着来 = 並べて行える、映射复合 = 写像の合成、的同伦 = のホモトピー*

ホモトピーというこの 2-morphism には、2 つの方向の積「合成」がある。

> **【Def（写像類）】**
>
> ホモトピー関係で $C(X,Y)$ を同値類に分け、各同値類を**写像類**（mapping class）と呼ぶ。 $f$ の属する写像類を $\langle f\rangle$ と書き、$X$ から $Y$ へのすべての写像類のなす集合を $[X,Y]$ と書く。

![図 7](/posts/basic-topology-note-2/fig_7.png)

ホモトピーは $H(x,t)=g_t\big(f_t(x)\big)=G\big(F(x,t),t\big)$ である。 写像類には「合成」が定義できる：$\langle f\rangle\circ\langle g\rangle=\langle f\circ g\rangle$。この定義は代表元の選び方によらない。

**例 4** 元の空間のホモトピー $\longrightarrow$ 商空間のホモトピー　 どのように誘導するか？

![図 8](/posts/basic-topology-note-2/fig_8.png)

*図中の表記：原空间 = 元の空間、商空间 = 商空間、商映射 = 商写像*

**可換図式**：各 $\longrightarrow$ は一つの写像であり、2 つの経路（図の灰色の矢印）は一致しなければならない。すなわち

$$
q\circ H=H'\circ(p\times\mathrm{id}) .
$$

ホモトピー $H$ が商空間と「両立」することが要求される。 $p$ は商写像なので、$H'$ が連続 $\iff$ $q\circ H$ が連続であり、証明が済む。

$H'$ は次のように定義できる：$\forall\,(x',t)\in X'\times[0,1]$ に対し、$x\in X$ s.t. $p(x)=x'$ を取って $H'(x',t)=q\big(H(x,t)\big)$ とする。 これは $x$ の選び方によらない。$H$ が商写像と両立するからである。

私たちが最も気にするのは道 $p:I\to X$、$p\in C(I,X)$ である。ホモトピーの定義を $C(I,X)$ に適用する。

> **【Def（自由ホモトピー）】**
>
> 道 $\alpha,\beta:[0,1]\to X$ が**自由ホモトピック**（freely homotopic）であるとは、$\alpha,\beta\in C(I,X)$ が写像としてホモトピックであること （道の時刻 $s$、ホモトピーの時刻 $t$）、すなわち連続写像 $H:I_s\times I_t\to X$ s.t.（下図参照）が存在することである。 始点・終点には制限を課さないので、自由ホモトピーと呼ぶ。

![図 9](/posts/basic-topology-note-2/fig_9.png)

*図中の表記：同伦 = ホモトピー、道路 = 道*

> **【Def（端点固定ホモトピー）】**
>
> $\alpha,\beta$ が**端点固定ホモトピック**（homotopic rel endpoints）：$\exists\,H:I\times I\to X$ s.t.
> 
> $$H(\cdot,0)=\alpha,\quad H(\cdot,1)=\beta,\qquad\text{かつ}\quad H(0,t)=\alpha(0)=\beta(0),\quad H(1,t)=\alpha(1)=\beta(1).$$
>

![図 10](/posts/basic-topology-note-2/fig_10.png)

*図中の表記：同伦 = ホモトピー、道路 = 道*

**20201110**　コホモロジー：

- de Rham ―― 微分形式（自由部分を読み出す）；

- 特異ホモロジー（自由部分とねじれ部分を読み出す）；

- Čech コホモロジー ―― 層のコホモロジー（代数幾何において；幾何において）。

### 1　ホモトピー（homotopy）

道のホモトピーは自由ホモトピーと端点固定ホモトピーに分かれる：

- 自由ホモトピー：$\alpha\simeq\beta\iff\exists\,H:I\times I\to X$、$h_0=\alpha$、$h_1=\beta$；

- 端点固定ホモトピー：さらに $\alpha(0)=\beta(0)$、$\alpha(1)=\beta(1)$ を要求し、$\alpha\simeq_p\beta$ と書く（$p$：path）。

![図 11](/posts/basic-topology-note-2/fig_11.png)

*図中の表記：自由同伦 = 自由ホモトピー、定端同伦 = 端点固定ホモトピー、同伦 = ホモトピー、道路 = 道*

**以上の準備のもとで基本群を構成する.** $X$ を位相空間とし、基点 $x_0\in X$ を固定する。

$$
\begin{aligned}\Omega X_{x_0}&=\big\{\text{path }\alpha:[0,1]\to X\ \big|\ \alpha(0)=\alpha(1)=x_0\big\}\\ &=\{\text{ }x_0\text{ を基点とする閉路}\}.\end{aligned}
$$

![図 12](/posts/basic-topology-note-2/fig_12.png)

積が定義でき、結合律が成り立つ（ホモトピーの差を除いて。それを割り去りたい）。

明らかに $\simeq_p$（端点固定ホモトピー）は $\Omega X$ 上の**同値関係**であり、① $\alpha\simeq_p\alpha$；② $\alpha\simeq_p\beta\iff\beta\simeq_p\alpha$；③ $\alpha\simeq_p\beta,\ \beta\simeq_p\gamma\Rightarrow\alpha\simeq_p\gamma$ を満たす。

> **【基本群】**
>
> $\Omega X_{x_0}$ を端点固定ホモトピーで割ったものが、$X$ の $x_0$ を基点とする**基本群**（fundamental group）である
> 
> $$\pi_1(X,x_0)=\Omega X_{x_0}/\simeq_p .$$
>
> $\pi_1(X,x_0)$ の元は $\simeq_p$ の同値類 $[\alpha]$ の形をしている： $[\alpha]=\{\beta\mid\beta\simeq_p\alpha\}$、$[\alpha]=[\beta]\iff\alpha\simeq_p\beta\iff\exists$ 端点固定ホモトピー。
>

![図 13](/posts/basic-topology-note-2/fig_13.png)

$\pi_1(X,x_0)$ は、$x_0$ における閉路の端点固定ホモトピーによる同値類を記述する。

**例 5** $\pi_1$ が有限（自明）な例　 凸部分集合 $X\subset E^n$（部分空間）では、$\pi_1(X,x_0)=$ 一元集合（単連結）。 なぜなら $X$ の中の $\forall$ path $\alpha,\beta:I\to X$ に対し、$\exists$ 直線ホモトピー

$$
H(s,t)=\alpha(s)+t\big(\beta(s)-\alpha(s)\big)\qquad(s\text{：道の時刻},\ t\text{：ホモトピーの時刻}).
$$

代表元として点道 $e_{x_0}$（定値閉路）が取れる。すなわち $\forall\,p\in\Omega X$ に対し $p\simeq_p e_{x_0}$、つまり $\pi_1(X,x_0)=\{[e_{x_0}]\}$。

$\pi_1$ 上に積を構成する $\longrightarrow$ 群構造。

**Group**：単位元があり、逆元があり、結合的な二項演算をもつ集合。

**Q. なぜ群を気にするのか？** 圏 $\mathcal C$ があるとき、射 $f\in\mathrm{Hom}(X,Y)$ が**同型**（isomorphism）であるとは $\iff$ $\exists$ 射 $g\in\mathrm{Hom}(Y,X)$ s.t. $f\circ g=\mathrm{id}_Y$、$g\circ f=\mathrm{id}_X$ が成り立つことをいう。$\Rightarrow$ ある種の同一視を反映する。

$X\in\mathrm{Obj}(\mathcal C)$ にはどんな対称性があるか？ すなわち

$$
\mathrm{Aut}_{\mathcal C}(X)=\{X\text{ から }X\text{ へのすべての同型}\},
$$

にも群構造がある：「積」$=$ $\mathcal C$ における射の合成であり、$\forall f,g\in\mathrm{Aut}_{\mathcal C}(X)$ に対し $m(f,g)=g\circ f$ と定義できる。

- 結合律：射の合成について明らかに成り立つ；

- 単位元：$e=\mathrm{id}_X$；

- 逆元：$f$ には逆 $f^{-1}$ がある。

$\Downarrow$  $\mathrm{Aut}_{\mathcal C}(X)$ は $X$ 自身の対称性を記述する。

**例 6** Set　 集合の圏では、$n$ 元集合 $|X|=n$：$\mathrm{Aut}_{\mathrm{Set}}(X)=\{X\text{ から }X\text{ への全単射}\}=n$ 次の置換群 $S_n$。

**例 7** Vect　 $X=\mathbb R^n$：$\mathrm{Aut}_{\mathrm{Vect}}(X)\cong\{n\text{ 次の可逆行列}\}=GL(n,\mathbb R)$。

**例 8** Vect$_{\text{内積}}$　 射を内積を保つ線形写像とすると：$\mathrm{Aut}_{\mathrm{Vect}_{\text{内積}}}(X)\cong\{n\text{ 次の直交行列}\}=O(n)$。

**例 9** Minkowski　 $\mathbb R^4$ にミンコフスキー計量を与え、内積 $\langle(\vec x,t),(\vec x',t')\rangle=tt'-\vec x\cdot\vec x'$ とする：

$$
\mathrm{Aut}_{\mathrm{Min}}(\mathbb R^4)=\text{ローレンツ群}.
$$

**Def（可換群 / アーベル群）**：「積」が可換な群。

**目標**：$\pi_1(X,x_0)$ 上に群構造を入れる $\longleftarrow$ 道の積から来る。

> **【補題】**
>
> ① $\alpha_0\simeq_p\alpha_1$、$\beta_0\simeq_p\beta_1$ ならば、$\alpha_0*\beta_0\simeq_p\alpha_1*\beta_1$。
>
> ② $\alpha_0\simeq_p\alpha_1\Rightarrow(\alpha_0)^{-1}\simeq_p(\alpha_1)^{-1}$。

![図 14](/posts/basic-topology-note-2/fig_14.png)

ここで「逆の道」を定義する：$\alpha^{-1}(s)=\alpha(1-s)$。

*証明.* ① $\alpha_0\simeq_p\alpha_1\iff\exists\,\{\alpha_t\}_{t\in I}$、$\beta_0\simeq_p\beta_1\iff\exists\,\{\beta_t\}_{t\in I}$ から、$\{\alpha_t*\beta_t\}_{t\in I}$ が得られる。 ホモトピー $A:[0,1]\times[0,1]\to X$、

$$
A(\cdot,0)=\alpha_0,\quad A(\cdot,1)=\alpha_1,\qquad\text{端点固定：}\ \begin{cases}A(0,t)=\alpha_0(0)=\alpha_1(0)\\ A(1,t)=\alpha_0(1)=\alpha_1(1)\end{cases}
$$

ホモトピー $B:[0,1]\times[0,1]\to X$ も同様に取れる。…… すると、ホモトピー $H:\underbrace{[0,1]}_{\text{道の時刻}}\times\underbrace{[0,1]}_{\text{ホモトピーの時刻}}\to X$ は、**速度を二倍**にするだけで得られる：

$$
H(s,t)=\begin{cases}A(2s,t), & 0\le s\le\tfrac12\\ B(2s-1,t), & \tfrac12\le s\le1 .\end{cases}
$$

切片の観点から見ると、$h_t=\alpha_t*\beta_t$（積の道）であり、ここで

$$
\alpha*\beta\,(t)=\begin{cases}\alpha(2t), & 0\le t\le\tfrac12\\ \beta(2t-1), & \tfrac12\le t\le1 .\end{cases}
$$

② $\alpha_0\to\alpha_1$ にホモトピー $H$ があり、対応する切片が $\{\alpha_t\}_{t\in I}$ であれば、$\{\alpha_t^{-1}\}_{t\in I}$ が $\alpha_0^{-1}\to\alpha_1^{-1}$ のホモトピーを与える。 $\square$

**しかし $\pi_1$ の元は path ではなく $[p]$ であり、それに対応して積が定まる。**

これにより、$\pi_1(X,x_0)$ 上に**道の類**（端点固定ホモトピー同値類）の積と逆が定義できる。

$$
\text{積を定義する}\quad \pi_1(X,x_0)\times\pi_1(X,x_0)\longrightarrow\pi_1(X,x_0),\qquad([\alpha],[\beta])\longmapsto[\alpha*\beta].
$$

道の類の「代表元」の積の道の類 $=$ 道の類の積。

これを証明する（積が代表元の選び方によらないこと）：

$$
\begin{aligned} [\alpha]*[\beta]&=[\alpha*\beta]\\ [\alpha']*[\beta']&=[\alpha'*\beta'] \end{aligned} \qquad [\alpha]=[\alpha'],\ [\beta]=[\beta']:\quad \alpha\simeq_p\alpha',\ \beta\simeq_p\beta'\ \overset{\text{補題 (1)}}{\Longrightarrow}\ \alpha\beta\simeq_p\alpha'\beta'.
$$

したがって、道の積と道の類の積は両立する。同様に、道の逆と道の類の逆も両立する：$[\alpha]=[\alpha']\Rightarrow[\alpha^{-1}]=[\alpha'^{-1}]$。

さらに単位元、すなわち点道を見つける：$e=[c_{x_0}]$（点道の類）。

> **【Thm】**
>
> $\pi_1(X,x_0)$ は群である（結合的；単位元 $\in G$；逆元 $\in G$）。

*証明.* ① 結合律：$\big([\alpha]*[\beta]\big)*[c]=[\alpha]*\big([\beta]*[c]\big)$。

$$
\text{LHS}=[\alpha*\beta]*[c]=[(\alpha*\beta)*c]\overset{\triangle}{=}[\alpha*(\beta*c)]=[\alpha]*[\beta*c]=[\alpha]*\big([\beta]*[c]\big)=\text{RHS}.
$$

$(\alpha*\beta)*c\simeq_p\alpha*(\beta*c)$ を示せばよい：

![図 15](/posts/basic-topology-note-2/fig_15.png)

*図中の表記：道路 = 道、同伦 = ホモトピー*

② $[e_{x_0}]$ が単位元：$a*e_{x_0}\simeq_p a\simeq_p e_{x_0}*a$、よって $[e_{x_0}]*[a]=[a]=[a]*[e_{x_0}]$。 対応するホモトピー $a*e_{x_0}\to a$：

$$
H(s,t)=h_t(s)=\begin{cases}a\!\left(\dfrac{2s}{1+t}\right), & 0\le s\le\dfrac{1+t}{2}\\[6pt] x_0, & \dfrac{1+t}{2}\le s\le1 .\end{cases}
$$

![図 16](/posts/basic-topology-note-2/fig_16.png)

③ 逆元：$a*a^{-1}\simeq_p a^{-1}*a\simeq_p e_{x_0}$。対応するホモトピー

$$
H(s,t)=h_t(s)=\begin{cases}a(2s), & 0\le s\le\dfrac{1-t}{2}\\[6pt] a(1-t), & \dfrac{1-t}{2}\le s\le\dfrac{1+t}{2}\\[6pt] a(2-2s), & \dfrac{1+t}{2}\le s\le1 .\end{cases}
$$

![図 17](/posts/basic-topology-note-2/fig_17.png)

$a$ を「少しだけ」歩き、しばらく待ってから、歩いて戻る；だんだんと「サボって」いく $\square$

**上記のホモトピーの構成では貼り合わせ補題（pasting lemma）を用いた。**

**まとめ**：$\big(\pi_1(X,x_0),\ \text{道の類の積 }*\big)$ は群構造をなす。

**不変量が必要である.**

![図 18](/posts/basic-topology-note-2/fig_18.png)

*図中の表記：基点 = 基点、映射的 = 写像の、照相 = 写し取る（撮影）、群的范畴 = 群の圏*

### 3　連続写像は $\pi_1$ 間の群準同型を与える

> **【群準同型】**
>
> **群準同型**（group homomorphism）とは、積と単位元を保つ写像をいう：$(G,\circ)$、$(H,*)$ を群とするとき、$f:G\to H$ が群準同型であるとは、
> 
> $$f(a\circ b)=f(a)*f(b),\qquad f(e_G)=e_H .$$
>

**Note：群準同型は逆元も保つ.** すなわち $\forall a\in G$ に対し、 $f(a\circ a^{-1})=f(a)*f(a^{-1})$ であり、左辺 $=f(e_G)=e_H$ なので、「$=$」から $[f(a)]^{-1}=f(a^{-1})$ を得る。

![図 19](/posts/basic-topology-note-2/fig_19.png)

*図中の表記：从拓扑空间到群的 = 位相空間から群への、照相 = 写し取る（撮影）、选 = 選ぶ、为基点 = を基点とする、连续映射 = 連続写像、群同态 = 群準同型、如何 = どのように、选好基点 = 基点を選んでおく、的空间） = の空間）*

連続写像 $f:X\to Y$ は $\pi_1$ の間の準同型を誘導する

$$
f_*:\pi_1(X,x_0)\longrightarrow\pi_1\big(Y,f(x_0)\big).
$$

**Group $\leftrightarrow$ Top：準同型 $\leftrightarrow$ 連続写像、同型 $\leftrightarrow$ 同相写像。**

![図 20](/posts/basic-topology-note-2/fig_20.png)

$f_*([a])=[f\circ a]$ と定義すると、連続写像 $f$ が群準同型 $f_*$ に「写し取られる」。

**（ただし $f_*$ は元から元への写像として定義しただけである）** **（$f_*$ が群準同型であることを確かめる）**：① 積；② 単位元。

$$
\text{(1)}\quad \begin{array}{ccc} f_*([a]*[b]) & \overset{?}{=} & f_*([a])*f_*([b])\\ \| & & \|\\ f_*([a*b]) & \overset{?}{=} & [(f\circ a)*(f\circ b)]\\ \| & & \\ {}[f\circ(a*b)] & & \end{array} \qquad\qquad \text{(2)}\quad \begin{array}{ccc} f_*([e_{x_0}]) & \overset{?}{=} & [e_{f(x_0)}]\\ \| & & \\ {}[f\circ e_{x_0}] & & \end{array}
$$

どちらも残る一歩 $[f\circ(a*b)]\overset{?}{=}[(f\circ a)*(f\circ b)]$ と $[f\circ e_{x_0}]\overset{?}{=}[e_{f(x_0)}]$ は trivial である。

$\pi_1$ が確かに**関手**であることを確かめたい：すでに $\mathrm{Obj}(\mathrm{Top})\to\mathrm{Obj}(\mathrm{Group})$、$\mathrm{Hom}(\mathrm{Top})\to\mathrm{Hom}(\mathrm{Group})$ はある； さらに $\pi_1$ が ① 射の合成；② 恒等射を保つことを確かめる必要がある。

**命題 ①**

![図 21](/posts/basic-topology-note-2/fig_21.png)

*図中の表記：诱导 = 誘導*

すなわち $(g\circ f)_*=g_*\circ f_*$。

**命題 ②**　Group：$\pi_1(X,x_0)\circlearrowleft(\mathrm{id}_X)_*$  $\Uparrow\pi_1$ が誘導  Top：$(X,x_0)\circlearrowleft\mathrm{id}_X$、すなわち $(\mathrm{id}_X)_*=\mathrm{id}_{\pi_1(X,x_0)}$。

> **【系】**
>
> $\pi_1$ は**位相不変量**である。具体的には：$f:X\to Y$ が同相写像（$X\cong Y$）ならば、$\forall x_0\in X$ に対し、
> 
> $$f_*:\pi_1(X,x_0)\to\pi_1\big(Y,f(x_0)\big)\ \ \text{（誘導される写像）は群同型}.$$
>

**Def** 群準同型 $f:G\to H$ が**群同型**（group isomorphism）であるとは $\iff$ $\exists$ 群準同型 $g:H\to G$ s.t. $g\circ f=\mathrm{id}_G$、$f\circ g=\mathrm{id}_H$ $\iff$ $f$ が単射かつ全射の群準同型であることをいう。

**系の証明.**

![図 22](/posts/basic-topology-note-2/fig_22.png)

*図中の表記：函子 = 関手*

関手が合成射と恒等射を保つことを使う：$\pi_1(f)=f_*$、$\pi_1(g)=g_*$、$\pi_1(\mathrm{id}_X)=(\mathrm{id}_X)_*$、$\pi_1(\mathrm{id}_Y)=(\mathrm{id}_Y)_*$。

$$
\pi_1(f\circ g)=\pi_1(f)\circ\pi_1(g)=f_*\circ g_* \quad=\quad \pi_1(\mathrm{id}_Y)=(\mathrm{id}_Y)_* .
$$

逆もまた同様である！

**20201117**

### 1　基本群

$\pi_1(X,x_0)=\{x_0\text{ における閉路}\}/\text{端点固定ホモトピー}$。

**Q：基点 $x_0$ にどう依存するか？** $x_0\to x_1$ へのどんな道の類に対しても、群準同型（基点変更の群同型と呼ぶ）が得られる：

$$
\begin{aligned} \beta_p:\ &\pi_1(X,x_0)\longrightarrow\pi_1(X,x_1),\\ &\beta_p[\alpha]=[(p^{-1}*\alpha)*p]\overset{\text{結合律}}{=}[p^{-1}*\alpha*p]. \end{aligned}
$$

![図 23](/posts/basic-topology-note-2/fig_23.png)


**命題.** ① $\beta_p$ は確かに群準同型である；② $p\simeq_p q$（path）ならば $\beta_p=\beta_q$；③ $\beta_q\circ\beta_p=\beta_{p*q}$。

*証明.* (i) $\beta_p$ が積を保つこと、すなわち $\beta_p([\alpha]*[\beta])\overset{?}{=}\beta_p([\alpha])*\beta_p([\beta])$：

$$
\begin{aligned} \text{LHS}&=\beta_p([\alpha*\beta])=[p^{-1}*\alpha*\beta*p],\\ \text{RHS}&=[p^{-1}*\alpha*\underbrace{p*p^{-1}}_{\simeq_p\,e_{x_0}}*\beta*p]=[p^{-1}*\alpha*\beta*p]. \end{aligned}
$$

（$[p]*[p^{-1}]=[e_{x_0}]$。）

\(ii\) 単位元を保つこと：$\beta_p([e_{x_0}])=[p^{-1}*e_{x_0}*p]=[e_{x_1}]$。

(i)(ii) $\Rightarrow$ $\beta_p$ は群準同型。②③は trivial。 $\square$

以上より、$\beta_p$ は群同型である（下の系を見よ）。

**Q：$\pi_1(X,x_0)$ は基点 $x_0$ に依存するか？** 同一の弧状連結成分の中では $x_0$ によらず、同型の差しかない。

> **【Thm（押し出し同型）】**
>
> $x_0,x_1\in$ 同一の弧状連結成分ならば $\Rightarrow$ $\exists$ 道の類 $\omega:x_0\to x_1$ が存在し、
> 
> $$\omega_\#:\pi_1(X,x_0)\longrightarrow\pi_1(X,x_1),\qquad \alpha\ (\text{道の類})\longmapsto\omega^{-1}*\alpha*\omega$$
>
> は群同型である。
>

![図 24](/posts/basic-topology-note-2/fig_24.png)

**系.** $\beta_p$ は群同型である。

*証明.* $\beta_p:\pi_1(X,x_0)\to\pi_1(X,x_1)$、$\beta_{p^{-1}}:\pi_1(X,x_1)\to\pi_1(X,x_0)$。

$$
\beta_{p^{-1}}\circ\beta_p\overset{(3)}{=}\beta_{p*p^{-1}}\overset{(2)}{=}\beta_{e_{x_0}}=\mathrm{Id}_{\pi_1(X,x_0)} .
$$

同様に、$\beta_p\circ\beta_{p^{-1}}=\mathrm{Id}_{\pi_1(X,x_1)}$  $\Rightarrow$  $\pi_1(X,x_0)\cong\pi_1(X,x_1)$。 $\square$

したがって、$x_0$ と $x_1$ が弧状連結であれば、$\pi_1(X,x_0)$ と $\pi_1(X,x_1)$ は**群同型** の差しかない（$p$ が押し出し準同型 $\beta_p:\pi_1(X,x_0)\to\pi_1(X,x_1)$ を誘導する）。

よって、同じ弧状連結成分の中の基点については、$X$ の基本群を計算すると**同型**になる $\Rightarrow$ 弧状連結成分ごとに異なる基本群がある。

![図 25](/posts/basic-topology-note-2/fig_25.png)

*図中の表記：道路连通分支 = 弧状連結成分*

$$
\pi_1(X,x_\alpha)=\pi_1(X_\alpha,x_\alpha),\qquad x_\alpha\in X_\alpha,
$$

なぜなら $x_\alpha$ の閉路は $X_\alpha$ の中にしか存在しないからである。

<strong>基点選びの面倒を避ける：圏――</strong>基本亜群<strong>（fundamental groupoid） $\pi_{\le1}X$.</strong>

![図 26](/posts/basic-topology-note-2/fig_26.png)

*図中の表記：照相 = 写し取る（撮影）、范畴 = 圏、的每一个点 = の各点、态射 = 射*

$$
\mathrm{Hom}_{\pi_{\le1}X}(x,y)=\{\text{ }x\text{ から }y\text{ への道}\}/\text{端点固定ホモトピー}.
$$

具体的には、$x$ から $y$ への morphism とは、$x$ から $y$ への**道の類**のことである。射の合成は

$$
[\alpha]:x\to y,\quad[\beta]:y\to z,\qquad [\beta]\circ[\alpha]=[\alpha*\beta].
$$

と定義する。恒等射 $\mathrm{Id}_x$ は $[e_x]$ と定義する。

基本群の情報をどう読み出すか？ **Review.** 圏 $\mathcal C$、$X\in\mathrm{Obj}(\mathcal C)$、$\mathrm{Aut}_{\mathcal C}(X)=\{\mathcal C\text{ における }X\text{ から }X\text{ への同型}\}$。すると

>
> $$\pi_1(X,x_0)=\mathrm{Aut}_{\pi_{\le1}(X)}(x_0).$$
>

**2.**

$$
\begin{array}{rcl} \text{位相} & \Big| & \text{群}\\[2pt] (X,x_0)\ \text{基点付き空間} & \rightsquigarrow & \pi_1(X,x_0)\ \text{群}\\ \text{連続写像 } f:X\to Y & \rightsquigarrow & \text{群準同型 } f_*:\pi_1(X,x_0)\to\pi_1\big(Y,f(x_0)\big)\\ \text{ホモトピー } H:f\simeq g & \rightsquigarrow & ? \end{array}
$$

> **【Thm】**
>
> $H:f\simeq g$、$f:X\to Y$、$g:X\to Y$ とすると、$\forall x_0\in X$ に対し、基本群の準同型の間の関係は下図（可換）のようになる：
> 

![図 27](/posts/basic-topology-note-2/fig_27.png)

$f,g$ が異なる $\Rightarrow$ $\pi_1(Y,f(x_0))$ と $\pi_1(Y,g(x_0))$ は一般に異なる $\Downarrow$ 基点を取り替える必要があるかもしれず、同型の差が生じる。

![図 28](/posts/basic-topology-note-2/fig_28.png)

$w(t)=H(x_0,t)$ とすると、$w(t)$ は $f(x_0)$ から $g(x_0)$ への道であり、$\beta_w$ が押し出し同型を与え、$g_*=\beta_w\circ f_*$ となる。 すなわち右側の図式は可換である。これを証明する。

$\forall\,[\alpha]\in\pi_1(X,x_0)$ に対し、$g_*([\alpha])\overset{?}{=}\beta_w\circ f_*([\alpha])$、すなわち

$$
g\circ\alpha\simeq_p w^{-1}*(f\circ\alpha)*w ,
$$

を示せばよい。この二つのループが端点固定ホモトピックであることを示す。

![図 29](/posts/basic-topology-note-2/fig_29.png)

*図中の表記：构造方法 = 構成方法*

$[\alpha]\in\pi_1(X,x_0)$、$\alpha$ は $X$ の中の一つの道で、$\alpha:[0,1]\to X$（$s$：道の時刻）。

![図 30](/posts/basic-topology-note-2/fig_30.png)

$$
Q(s,t)=\big(\alpha(s),t\big),
$$

$$
(H\circ Q)\circ a=w=(H\circ Q)\circ d,\qquad (H\circ Q)\circ b=f\circ\alpha,\qquad (H\circ Q)\circ c=g\circ\alpha .
$$

$I\times I$ は凸集合 $\Rightarrow$ $b*d\simeq_p a*c$（直線ホモトピーがある）。 この直線ホモトピーに $(H\circ Q)$ を合成すると $Y$ の中の道のホモトピーが得られる。すなわち

$$
(H\circ Q)(b*d)\simeq_p(H\circ Q)(a*c),\quad\text{すなわち}\quad (f\circ\alpha)*w\simeq_p w*(g\circ\alpha),
$$

よって $w^{-1}*(f\circ\alpha)*w\simeq_p g\circ\alpha$。$I\times I$ の直線ホモトピーが誘導するホモトピーをそのまま利用した。

![図 31](/posts/basic-topology-note-2/fig_31.png)

*図中の表記：交换： = 可換：*

> **【定義（位相群）】**
>
> $G$ が**位相群**（topological group）であるとは、$G$ が位相空間であり、かつ $G$ 上に群構造があること、すなわち群の積 $m:G\times G\to G$ があり、 単位元 $e\in G$ があり、逆元 $G\xrightarrow{(\cdot)^{-1}}G$ があることをいう；群構造と位相構造が両立すること、すなわち $m:G\times G\to G$ が連続で、逆元をとる写像 $(\cdot)^{-1}:G\to G$ も連続であることを要求する。

**例 10**　 $S^1=\{z\in\mathbb C\mid|z|=1\}$、複素数の積 $\rightsquigarrow$ $S^1$ は群をなす；$S^1$ は $\mathbb R^2$ から部分空間位相を受け継ぐ。 以上より $S^1$ は位相群である。

> **【Thm：位相群の基本群は必ず可換群である】**
>
> $G$ を位相群とすると、$\pi_1(G,e)$ は可換群である。

*証明.* $\forall\,[\alpha],[\beta]\in\pi_1(G,e)$ に対し、常に $[\alpha]*[\beta]=[\beta]*[\alpha]$ となることを示せばよい。

$\alpha:[0,1]\to G$ は連続写像で、$\alpha(0)=\alpha(1)=e$。

$\alpha$ を用いてホモトピー $H:\mathrm{Id}_G\simeq\mathrm{Id}_G$ を作る。ここで両端の $\mathrm{Id}_G$ はそれぞれ「$\alpha(0)$ の右乗」と「$\alpha(1)$ の右乗」である； すると、$\alpha(t)$ の右乗というホモトピーが得られる。

![図 32](/posts/basic-topology-note-2/fig_32.png)

*図中の表記：单位元 = 単位元*

$H:G\times I\to G$ は $H(g,t)=m\big(g,\alpha(t)\big)=g\cdot\alpha(t)$。あるいは形式的には、$H$ は合成

$$
G\times I\xrightarrow{\ \mathrm{id}_G\times\alpha\ }G\times G\xrightarrow{\ m\ }G,\qquad (g,t)\mapsto\big(g,\alpha(t)\big)\mapsto g\cdot\alpha(t).
$$

である。よって $H$ は連続で、$H(\cdot,0)=\mathrm{Id}_G$、$H(\cdot,1)=\mathrm{Id}_G$。これにより、群準同型と基点変更の同型が誘導される：

![図 33](/posts/basic-topology-note-2/fig_33.png)

$w=H(e,t)=e\cdot\alpha(t)=\alpha(t)$、$\beta_w=\beta_\alpha$。 上の図式が可換であることから、$\forall\,[\gamma]\in\pi_1(G,e)$ に対し $[\gamma]=[\alpha^{-1}*\gamma*\alpha]$。 左から $\alpha$ を掛けると $\Rightarrow$ $[\alpha*\gamma]=[\gamma*\alpha]$。$\alpha,\gamma$ は任意なので、$\pi_1(G,e)$ は可換である。 $\square$

**同相** $X\cong Y$：$\exists$ 連続写像 $f:X\to Y$、$g:Y\to X$ s.t. $g\circ f=\mathrm{Id}_X$、$f\circ g=\mathrm{Id}_Y$。

> **【定義（ホモトピー同値）】**
>
> 位相空間 $X$ と $Y$ が**ホモトピー同値**（homotopy equivalent）であるとは、$X\simeq Y$ と書き、$\exists$ 連続写像 $f:X\to Y$、$g:Y\to X$ が存在して、 ホモトピーで書き直すと：$g\circ f\simeq\mathrm{id}_X$ かつ $f\circ g\simeq\mathrm{id}_Y$ が成り立つことをいう。 このような $f$ を $X$ から $Y$ へのホモトピー同値と呼び、$g$ を $f$ の**ホモトピー逆写像**（homotopy inverse）と呼ぶ。

**圏 Top**：対象――位相空間 $X,Y,\dots$；射――$\mathrm{Hom}_{\mathrm{Top}}(X,Y)=C(X,Y)$。

思い出そう：$C(X,Y)$ には同値関係（ホモトピー $\sim$）があり、$[X,Y]=C(X,Y)/\!\sim$ は写像類の集合である。

証明：写像の合成は写像類に降ろせる。 $f_0\simeq f_1:X\to Y$、$g_0\simeq g_1:Y\to Z$ ならば $\Rightarrow$ $g_0\circ f_0\simeq g_1\circ f_1:X\to Z$。これにより次が定義できる

$$
[X,Y]\times[Y,Z]\xrightarrow[\text{合成}]{\ \circ\ }[X,Z],\qquad([f],[g])\longmapsto[g\circ f].
$$

位相空間の「**ホモトピー圏**（homotopy category）」$\mathcal H$ = Homotopy を定義できる：対象――位相空間； 射――写像類 $\mathrm{Hom}_{\mathcal H}(X,Y)=[X,Y]$。

問う：$\mathcal H$ における同型とは何か？ $X,Y\in\mathrm{Obj}(\mathcal H)$ が同型であるとは、$\exists\,f\in\mathrm{Hom}_{\mathcal H}(X,Y)=[X,Y]$、 $g\in\mathrm{Hom}_{\mathcal H}(Y,X)=[Y,X]$ が存在して、

$$
f\circ g=\mathrm{Id}_Y\in\mathrm{Hom}_{\mathcal H}(Y,Y),\qquad g\circ f=\mathrm{Id}_X\in\mathrm{Hom}_{\mathcal H}(X,X).
$$

が成り立つことをいう。すると $\mathcal H$（ホモトピー圏）における同型とはホモトピー同値のことである。

> **【命題：ホモトピー同値な位相空間は同型な基本群をもつ】**
>
> $f:X\to Y$ をホモトピー同値とすると、$\forall x_0\in X$ に対し、$f_*:\pi_1(X,x_0)\to\pi_1\big(Y,f(x_0)\big)$ は群同型である。

*証明.* $X,Y$ がホモトピー同値なので、$\exists$ 連続 $g:Y\to X$ s.t.

$$
g\circ f\simeq \mathrm{Id}_X\quad\text{かつ}\quad f\circ g\simeq \mathrm{Id}_Y .
$$

話をしやすくするため、先ほどの

![図 34](/posts/basic-topology-note-2/fig_34.png)

を「ホモトピーが**自然変換**（natural transformation）を与える」と呼ぶことにする。これが**基本群のホモトピー不変性定理**である：

空間 $X$；亜群 $\pi_{\le1}X$。

写像；関手。

ホモトピー；自然変換。

$g\circ f\simeq \mathrm{id}_X$：

![図 35](/posts/basic-topology-note-2/fig_35.png)

*図中の表記：换基点同构 = 基点変更の同型*

すると $\beta_w\circ\big((g\circ f)_*\big)=\mathrm{id}\ \Rightarrow\ (g\circ f)_*=\beta_w^{-1}$ は同型であり、すなわち

$$
(g\circ f)_*=g_*\circ f_*\ \text{は同型}.
$$

**事実.** $\alpha,\beta$ を群準同型とする。$\beta\circ\alpha=$ 同型 $\gamma$ ならば、$\beta$ は全射、$\alpha$ は単射である。 したがって

$$
\begin{aligned} g_*&:\pi_1(Y,f(x_0))\longrightarrow\pi_1(X,g\circ f(x_0)) &&\text{全射},\\ f_*&:\pi_1(X,x_0)\longrightarrow\pi_1(Y,f(x_0)) &&\text{単射}. \end{aligned}
$$

次に $(X,x_0)\xrightarrow{\ f\ }(Y,f(x_0))\xrightarrow{\ g\ }\cdots$ を見る：

![図 36](/posts/basic-topology-note-2/fig_36.png)

$f\circ g\simeq\mathrm{id}_Y$ に対し、定理 $\bigstar$ を用いる：

![図 37](/posts/basic-topology-note-2/fig_37.png)

*図中の表記：换基点同构 = 基点変更の同型*

同様に $f_*\circ g_*=$ 同型 $\Rightarrow$ $f_*$ は全射、$g_*$ は単射。以上の

$$
\begin{aligned} f_*&:\pi_1(X,gf(x_0))\longrightarrow\pi_1(Y,fgf(x_0)) &&\text{全射},\\ g_*&:\pi_1(Y,f(x_0))\longrightarrow\pi_1(X,gf(x_0)) &&\text{単射}. \end{aligned}
$$

を合わせると $\Rightarrow$ $g_*$ は同型。Q.E.D. $\square$

---

DDL が多すぎる。身の回りでいろいろなことが起きて、将来が見えなくて、自分が情けない

---

## 1　基本群

*20201201*

$\pi_1(X,x_0)=\{x_0\text{ における閉路}\}/\text{端点固定ホモトピー}$ は位相不変量であり、実際にはホモトピー同値不変量である。

ホモトピー同値 $\iff$ $\exists\, g:Y\to X$ s.t. $g\circ f\simeq\mathrm{id}_X$、$f\circ g\simeq\mathrm{id}_Y$； このとき同型 $f_*:\pi_1(X,x_0)\to\pi_1(Y,f(x_0))$ が誘導される。

**Q. 具体例は？**

**例 11**　 $X\subset\mathbb{R}^n$ が凸部分集合ならば、$X$ の任意の二つの道の間に直線ホモトピーがある $\Downarrow$

$$
\pi_1(X,x_0)=\{[e_{x_0}]\}=\{e\}\quad\text{自明群}.
$$

**例 12**　 $S^1=\{z\in\mathbb{C}\mid |z|=1\}$、基点 $x_0=1\in\mathbb{C}$。

> **【Thm】**
>
> $\pi_1(S^1,x_0)\cong\mathbb{Z}$。$\mathbb{Z}$ は整数の加法群を表す：群演算 $=$ 加法、単位元 $=0$、$a$ の逆元 $=-a$。

「回転数」が閉路の端点固定ホモトピー類を完全に記述する。  
<strong>Q：</strong>閉路の端点固定ホモトピー類の回転数はどう定義するか？

**方法一：**$x_0$ を通過するたびに、向きに応じて「$\pm1$」を割り当て、すべての値を足し合わせる。 これには「速度」の概念が必要になる $\to$ 微分を使う $\to$（微分位相幾何）。

![図 38](/posts/basic-topology-note-2/fig_38.png)

*図中の表記：裁判 = 審判*

<strong>方法二：</strong>トラックを「引き伸ばす」：

![図 39](/posts/basic-topology-note-2/fig_39.png)

$\mathbb{R}$ は $S^1$ の各点の近傍の局所的な情報を再現するので、$\mathbb{R}$ 上に $S^1$ の中の閉路 $\alpha$ の進み方を再現できる。 すると $\mathbb{R}$ 上の一本の道 $\tilde\alpha$ が得られ、$\alpha$ の回転数を

$$
q(\alpha)=\tilde\alpha(1)-\tilde\alpha(0)\qquad\text{（代数的位相幾何の観点）}.
$$

と定義する。

**二つのトラックの関係：**$p:\mathbb{R}\to S^1$、$p(x)=e^{2\pi i x}$。

> **【Def（被覆写像）】**
>
> $p:E\to B$ が**被覆写像**（covering map）であるとは、$p$ が全射であり、かつ $\forall\, b\in B$ に対し、$\exists$ $b$ の開近傍 $U_b$ が存在して、$p^{-1}(U_b)$ が互いに素な開集合の族 $\{V_{b,\lambda}\}_{\lambda\in\Lambda}$ の和集合になること、すなわち
> 
> $$p^{-1}(U_b)=\bigsqcup_{\lambda\in\Lambda}V_{b,\lambda},$$
>
> であり、かつ $\forall\,\lambda\in\Lambda$ に対し $p|_{V_{b,\lambda}}:V_{b,\lambda}\to U_b$ が同相写像であることをいう。
>

概念図（$E$：全空間、$B$：底空間）：

![図 40](/posts/basic-topology-note-2/fig_40.png)

*図中の表記：全空间 = 全空間、底空间 = 底空間*

各 $p^{-1}(b)$ を $b$ 上の**ファイバー**（fiber）と呼び、$F_b$ と書く。

**例 13**　 $p:\mathbb{R}^1\to S^1$、$p(x)=e^{2\pi ix}$ は被覆写像である（無限被覆）。

**例 14**　 $p^n:S^1\to S^1$、$p^n(z)=z^n$（$n\in\mathbb{Z}\setminus\{0\}$）は被覆写像である（$|n|$ 重被覆）。

**例 15**　 $\mathbb{C}-\{0\}\xrightarrow{\ p(z)=z^n\ }\mathbb{C}-\{0\}$、$n\in\mathbb{Z}_+$：$n$ 重被覆。

> **【命題（被覆の重複度）】**
>
> $p:E\to B$ を被覆写像とし、底空間は連結とする；ある $b_0\in B$ に対し $|F_{b_0}|<+\infty$ ならば、 $\forall\,b\in B$ に対し $|F_b|=|F_{b_0}|$（等濃度）。$|F_{b_0}|$ をこの被覆の**重複度 / 葉数**（number of sheets）と呼ぶ。

*証明.* $A=\{b\in B\mid \#F_b=\#F_{b_0}\}$ とおく（$\#Y=|Y|$ とする）。 明らかに $b_0\in A$；$A=B$ を示すには、$A$ が開かつ閉であることを示せばよい（$B$ が連結であることと合わせて $\Rightarrow A=B$ となり、証明が完成する）。

1.  $A$ は開：各点 $b\in A$ が $A$ の内点であることを示せばよい。そのため、定義より $\exists\,b$ の開近傍 $V$ s.t. $p^{-1}(V)=\bigsqcup_\alpha U_\alpha$ かつ $p:U_\alpha\cong V$。すると $\forall\,b'\in V$ に対し、$p:U_\alpha\cong V$ より、

$$
\#F_{b'}=\#F_b=\#F_{b_0}\qquad(\text{なぜなら } b\in A).
$$

よって $\exists\, b\in$ 開集合 $V\subset A$ であり、したがって $A$ は開である（$b$ が任意であるため）。

2.  $A$ は閉：$A^c$ が開であることを示せばよく、同様に証明できる：$\#F_{b'}=\#F_b\neq\#F_{b_0}$（なぜなら $b\in A^c$）。

さらに $B$ が連結であることから、空でない $A$ が開かつ閉 $\Rightarrow A=B$：$\forall\,x,y\in B$ に対し、$\#F_x=\#F_y$。 $\square$

これにより、有限被覆で底空間が連結の場合の重複度 / 葉数を論じることができる。以後、被覆写像を論じるときは底空間が連結であると仮定する。

「$E$ の中に $B$ の中の道を再現する」こと（写像の持ち上げ）を論じよう。

> **【Def（写像の持ち上げ）】**
>
> 連続写像 $\tilde f:X\to E$ が $f:X\to B$ の**持ち上げ**（lift）であるとは、$p\circ\tilde f=f$ が成り立つことをいう。
> 

![図 41](/posts/basic-topology-note-2/fig_41.png)

*図中の表記：复迭 = 被覆*

概念図：

![図 42](/posts/basic-topology-note-2/fig_42.png)

*図中の表記：道路时刻 = 道の時刻*

**例 16** （複素関数の多価関数）　 $\sqrt{(z-a)(z-b)}$： $f(z)=(z-a)(z-b)$ はうまく定義されている。

![図 43](/posts/basic-topology-note-2/fig_43.png)

*図中の表記：这是一个二重复迭 = これは二重被覆である*

$z=0$ では $\sqrt{z}$ が一価なので、$\mathbb{C}-\{a,b\}\xrightarrow{f}\mathbb{C}-\{0\}$ を考えれば十分である。 $g^2=f\iff p\circ g=f$、すなわち $f(z)$ の $p(w)=w^2$ に関する持ち上げを見つけることになる。

------------------------------------------------------------------------

「$f$ に持ち上げ $\tilde f$ があるかどうかを判定する」ことは重要である！ 「被覆写像」の定義 $\longleftrightarrow$ 持ち上げ問題が局所的には解をもつこと。

なぜなら：$e\in p^{-1}(f(x))$ とし、$b=f(x)$ の基本近傍 $V$ を取る。$p^{-1}(V)=\bigsqcup_\alpha U_\alpha$。 $p:U_\alpha\xrightarrow{\ \cong\ }V$ であること、すなわち $p|_{U_\alpha}:U_\alpha\to V$ が同相写像であることに注意すると、局所的には持ち上げ

$$
\tilde f=(p|_{U_\alpha})^{-1}\circ f.
$$

がある。

![図 44](/posts/basic-topology-note-2/fig_44.png)

しかし分かるのは、持ち上げの障害は「大域的」なものから来ること、すなわち基本群の構造から来ることである。

> **【命題（道は常に持ち上げられる）】**
>
> $p:E\to B$ が被覆写像で、$\alpha:[0,1]\to B$ が道ならば、$\forall\,e\in F_{\alpha(0)}$ に対し、$\alpha$ の一意な持ち上げ $\tilde\alpha:I\to E$ s.t. $\tilde\alpha(0)=e$ が存在する。  
> 始点を固定すれば、底空間の中の道には常に一意な持ち上げがある。 明らかなので、証明しない。

![図 45](/posts/basic-topology-note-2/fig_45.png)

------------------------------------------------------------------------

**ホモトピーの持ち上げ.** $H:X\times I\to B$ を底空間 $B$ の中のホモトピーとする。 （ホモトピーの片側に持ち上げがあれば、ホモトピー全体に持ち上げがある。）

![図 46](/posts/basic-topology-note-2/fig_46.png)

> **【Thm（ホモトピー持ち上げ定理）】**
>
> ホモトピーの片側に持ち上げがあれば、ホモトピー全体に持ち上げがある。  
> 具体的には：$H:X\times I\to B$ をホモトピーとし、その片側 $f=H(\cdot,0)$（ホモトピーの始点）にすでに持ち上げ $\tilde f:X\to E$ があるとすると、 $H:X\times I\to B$ には持ち上げ
> 
> $$\tilde H:X\times I\to E\quad\text{s.t.}\quad \tilde H(\cdot,0)=\tilde f$$
>
> （ここで $X$ は弧状連結かつ局所弧状連結）がある。
>

![図 47](/posts/basic-topology-note-2/fig_47.png)

各軌跡（trace）$H(x_0,t)=t_{x_0}(t)$ を見る： すると各 $\tilde H(x_0,t)$ の始点が、$B$ から $E$ への持ち上げを定める

$$
H(x_0,0)\xrightarrow{\ \text{一意に対応}\ }\tilde H(x_0,0);
$$

「道はすべて持ち上げられる」という命題を使うと、

$$
H(x_0,t)\xrightarrow{\ \text{一意に対応}\ }\tilde H(x_0,t).
$$

したがって、各 $\{\tilde H(x_0,t)\}_{x_0\in X}$ を貼り合わせたものが、$H$ の持ち上げ $\tilde H$ を一意に定める。

具体的に書き下すと： 道 $\alpha_x=H(x,\cdot)$（trace、「$\cdot$」はホモトピーの時刻）には、$\tilde f(x)$ を始点とする一意な持ち上げ $\tilde\alpha_x:I\to E$ があり、 始点は $\tilde\alpha_x(0)=\tilde f(x)$ である。すべての $x\in X$ に対して、

$$
\tilde H:X\times I\to E,\qquad \tilde H(x,t)=\tilde\alpha_x(t)\qquad\text{（構成された }\tilde H\text{）}.
$$

と定義する。明らかに（満たすべき条件）

$$
\tilde H(x,0)=\tilde\alpha_x(0)=\tilde f(x),\qquad p\circ\tilde H(x,t)=p(\tilde\alpha_x(t))=\alpha_x(t)=H(x,t).
$$

比較的難しいのは、$\tilde H$ が連続であることを注意深く証明する点である。

**Summary.**

1.  道には常に持ち上げがある；持ち上げの始点を決めれば一意に定まる。

2.  ホモトピー $H:f\to g$ の片側 $H(x,0)=f(x)$ に持ち上げ $\tilde f(x)$ があれば、① より、対応する $H$ に持ち上げ $\tilde H$ がある。

> **【Thm】**
>
> $\pi_1(S^1,x_0)\cong\mathbb{Z}$（整数の加法群）。

*証明.* 回転数を定義する

$$
q:\pi_1(S^1,x_0)\longrightarrow\mathbb{Z},\qquad q([\alpha])=\tilde\alpha(1)-\tilde\alpha(0),
$$

$\tilde\alpha$ は $\alpha$ の一つの持ち上げであり、ここで用いる被覆は $p:\mathbb{R}\to S^1$、$p(x)=e^{2\pi i x}$ である。

① **$q$ が well-defined であること、すなわち $\alpha$、$\tilde\alpha$ の選び方によらないことの確認。**

(1.1) 持ち上げによらないこと。示す：$\tilde\alpha,\hat\alpha$ がともに $\alpha$ の持ち上げであるとする。$\hat\alpha-\hat\alpha(0)+\tilde\alpha(0)$（ただし $\hat\alpha(0),\tilde\alpha(0)\in\mathbb{Z}$）も $\alpha$ の持ち上げであることに注意し、これを $\gamma$ と書く （整数だけ変化させても、$p(x)=e^{2\pi ix}$ による被覆では変わらないため）。 かつ $\gamma(0)=\tilde\alpha(0)$ で、始点が等しい。道の持ち上げの一意性より $(\gamma=\tilde\alpha)$、よって $\gamma(1)=\tilde\alpha(1)$、すなわち

$$
\hat\alpha(1)-\hat\alpha(0)+\tilde\alpha(0)=\tilde\alpha(1)\ \Longrightarrow\ \hat\alpha(1)-\hat\alpha(0)=\tilde\alpha(1)-\tilde\alpha(0).
$$

回転数 $q$ の定義は持ち上げの選び方によらない。

(1.2) $q([\alpha])$ は $\alpha$ の選び方によらない（「道の類」にも持ち上げがある）。 $[\alpha]=[\beta]$ とし、$\alpha$ を使っても $\beta$ を使っても $q$ の結果が同じであることを示す。$\alpha$ に持ち上げ $\tilde\alpha$ を一つ選ぶ。$\alpha\underset{\text{path}}{\simeq}\beta$ なので、$\exists$ 端点固定ホモトピー $H:\alpha\simeq\beta$。 ホモトピー持ち上げ定理により、$H$ は $\tilde H$ に持ち上げられ、さらに $\tilde\beta=\tilde H(\cdot,1)$ は $\beta$ の持ち上げである （片側 $H(\cdot,0)=\alpha$ にすでに持ち上げ $\tilde\alpha$ が定められているので、$\tilde H$ は一意）。

![図 48](/posts/basic-topology-note-2/fig_48.png)

$H$ は端点固定ホモトピーなので $\Rightarrow$ $H$ の左右両側は定値の道 $\Rightarrow$ $\tilde\beta(0)=\tilde\alpha(0)$、$\tilde\beta(1)=\tilde\alpha(1)$ （定値の道の持ち上げは定値の道である）。よって

$$
q([\alpha])=\tilde\alpha(1)-\tilde\alpha(0)=\tilde\beta(1)-\tilde\beta(0).
$$

これにより $q([\alpha])$ は $\alpha$ の選び方によらない。

② **$q:\pi_1(S^1,x_0)\to\mathbb{Z}$ は群準同型である**、すなわち

$$
q([\alpha]*[\beta])\overset{?}{=}q([\alpha])+q([\beta]).
$$

$\alpha$ には持ち上げ $\tilde\alpha$ があり、$\beta$ には持ち上げ $\tilde\beta$ がある；$\alpha*\beta$、$[\alpha]*[\beta]$ は繋ぎやすいが、$\tilde\alpha,\tilde\beta$ は繋ぎにくい。

![図 49](/posts/basic-topology-note-2/fig_49.png)

*図中の表記：平移 = 平行移動、首尾相连 = 首尾をつなぐ*

次のようにおく

$$
\tilde\gamma=\tilde\alpha*\big(\tilde\beta-\tilde\beta(0)+\tilde\alpha(1)\big),
$$

ここで $\tilde\beta-\tilde\beta(0)+\tilde\alpha(1)$ も $\beta$ の持ち上げである（整数だけ平行移動しても、$p(x)=e^{2\pi ix}$ による被覆では変わらない）  すると $p\circ\tilde\gamma=\alpha*\beta$ $\Rightarrow$

$$
\begin{aligned} q([\alpha*\beta])=q([\alpha]*[\beta])&=\tilde\gamma(1)-\tilde\gamma(0)\qquad\text{（持ち上げの選び方によらない）}\\ &=\big(\tilde\beta-\tilde\beta(0)+\tilde\alpha(1)\big)(1)-\big(\tilde\beta-\tilde\beta(0)+\tilde\alpha(1)\big)(0)\\ &=q([\alpha])+q([\beta]). \end{aligned}
$$

（単位元を保つ変換。）

③ **$q$ は単射か？** $q([\alpha])=0$ ならば、$[\alpha]=e\in\pi_1(S^1,x_0)$ である：

$$
0=q([\alpha])=\tilde\alpha(1)-\tilde\alpha(0)\ \Rightarrow\ \tilde\alpha\ \text{の始点と終点が一致する}\quad(\tilde\alpha\ \text{は}\ \alpha\ \text{の持ち上げ}).
$$

$\mathbb{R}$ は凸集合 $\Rightarrow$ $\tilde\alpha$ と $c_{\tilde\alpha(0)}$ の間に直線ホモトピー $\tilde H$ があり、このホモトピーは端点固定（かつ $\tilde\alpha(0)=\tilde\alpha(0)=\tilde\alpha(1)$）

$$
\Rightarrow\ p\circ\tilde H\ \text{は}\ S^1\ \text{の中のホモトピーで、}\ p\circ\tilde\alpha\underset{\text{端点固定}}{\simeq}p\circ c_{\tilde\alpha(0)} \ \Rightarrow\ \alpha\underset{\text{path}}{\simeq}\text{定値の道}\ \Rightarrow\ [\alpha]=e\in\pi_1(S^1,x_0).
$$

④ **$q$ は全射か？**（「像」の中から一点を取る）$\forall\,n\in\mathbb{Z}$ に対し、$\alpha_n(t)=e^{2\pi i n t}$、持ち上げ $\tilde\alpha_n(t)=nt$、

$$
q([\alpha_n])=\tilde\alpha_n(1)-\tilde\alpha_n(0)=n .
$$

$n$ が正なら反時計回り、$n$ が負なら時計回り。 $\square$

**代数学の基本定理.** $n$（$n\ge1$）次の複素係数多項式は必ず根をもつ。

------------------------------------------------------------------------

## 1.　$\pi_1(S^1,1)\cong\mathbb{Z}$

*20201208*

$\pi_1(S^1,1)\cong\mathbb{Z}$ 整数の加法群；被覆写像 $p:\mathbb{R}\to S^1\subset\mathbb{C}$、$p(x)=e^{2\pi ix}$。

この同型は回転数から来る

$$
q:\pi_1(S^1,1)\xrightarrow{\ \cong\ }\mathbb{Z},\qquad [\alpha]\mapsto\tilde\alpha(1)-\tilde\alpha(0).
$$

道の類の代表元：$\alpha_n(t)=e^{2\pi i n t}$。

![図 50](/posts/basic-topology-note-2/fig_50.png)

*図中の表記：复迭 = 被覆*

**例 17**　 (1920) Brouwer の不動点 Thm。

> **【Brouwer の不動点定理】**
>
> $n$ 次元球体 $D^n=\{(x_1,\dots,x_n)\mid \sum x_i^2\le1\}$ から自身への写像 $f:D^n\to D^n$ は必ず不動点をもつ。

*証明.* 背理法。$f(x)\neq x$、$\forall\,x\in D^n$ と仮定する。

同様に、$f(x)$ と $x$ の差異を記述するため、$g:D^n\to\partial D^n=S^{n-1}$ を定義する。 $g(x)$ は半直線 $\overrightarrow{f(x)\,x}$ と $\partial D^n$ の唯一の交点と定義する。$f(x)$ が連続なので $g(x)$ も連続である （$g$ の解析的な表式が書ける）。次を利用する

$$
\begin{cases} g(x)-f(x)=\lambda\,(x-f(x)),\\ |g(x)|^2=1 .\end{cases}
$$

Review（一次元の場合）：$f:[0,1]\to[0,1]$ が連続なら、$\exists\,f(x)=x$ となる点がある：$g(x)\equiv f(x)-x$、すなわち $f(x)$ と $x$ の差異。

![図 51](/posts/basic-topology-note-2/fig_51.png)

**Summary.** 仮定より $f:D^n\to D^n$ に不動点がない $\Rightarrow$ すると $\forall\,x\in\partial D^n$ に対し $g(x)=x$ となる。 なぜなら $x$ が $\partial D^n$ 上にあるとき、半直線 $\overrightarrow{f(x)\,x}$ と $\partial D^n$ の交点は必ず $x$ だからである。 $\square$

> **【Def（レトラクション）】**
>
> $A\subset X$ に対し、$r:X\to A$ が**レトラクション**（retract）であるとは、$r|_A:A\to A=\mathrm{id}_A$ が成り立つことをいう。

ここで、$D^n$ から $\partial D^n$ へのレトラクションが存在しないことを示す（これにより Brouwer の定理の証明が完成する）。

背理法：$\exists$ retract $r:D^n\to\partial D^n$ と仮定する、

![図 52](/posts/basic-topology-note-2/fig_52.png)

*図中の表記：拓扑 = 位相、同构 = 同型、群 = 群*

- $n=2$ のとき：$\pi_1(S^{n-1},1)\cong\mathbb{Z}$、$\pi_1(D^n,1)\cong\{e\}$、不可能である！

- $n>2$ のとき：$\pi_1(S^{n-1},1)\cong\{e\}$、この議論は効かない。

**一般の $n$**：第 $(n-1)$ ホモロジー群 $H_{n-1}(\cdot)$ を用いる、

![図 53](/posts/basic-topology-note-2/fig_53.png)

*図中の表記：矛盾 = 矛盾*

高次元の Brouwer の定理は、より高級な関手で証明する。

------------------------------------------------------------------------

> **【代数学の基本定理】**
>
> 次数が 0 でない複素係数一変数多項式 $p(z)=a_0+a_1z+\dots+a_nz^n$ には必ず複素根 $z\in\mathbb{C}$ が存在する。（一般性を失わず、モニックとしてよい：$z^n+a_{n-1}z^{n-1}+\dots+a_0$。）

*証明.* 背理法。$p(z)\neq0$、$\forall\, z\in\mathbb{C}$ と仮定する。

$$
\hat p:\ \mathbb{C}\xrightarrow{\ p\ }\mathbb{C}\setminus\{0\}\xrightarrow[\ r(w)=w/|w|\ ]{\ \text{retract } r\ }S^1,\qquad \mathbb{C}\setminus\{0\}\cong\text{円柱面}.
$$

![図 54](/posts/basic-topology-note-2/fig_54.png)

*図中の表記：边界 = 境界、圆盘 = 円板*

すると $\hat p:\mathbb{C}\to S^1$ であり、$\hat p|_{C_R}$ は $C_R$ を $S^1$ に写す。次のようにも見なせる

![図 55](/posts/basic-topology-note-2/fig_55.png)

*図中の表記：含入 = 包含*

$(\hat p|_{C_R})_*$ は零準同型である。

ホモトピー $H:C_R\times[0,1]\to S^1$ がある、

$$
H(z,t)=\frac{z^n+t\,(a_{n-1}z^{n-1}+\cdots)}{\big|z^n+t\,(a_{n-1}z^{n-1}+\cdots)\big|}.
$$

分母が 0 にならないことを示すため（$C_R$ 上では $|z|=R$）：

$$
\begin{aligned} \frac{\text{分母}}{R^n}&=\frac{|z^n|}{R^n}\,\Big|1+t\Big(\frac{a_{n-1}}{z}+\frac{a_{n-2}}{z^2}+\cdots\Big)\Big| =\Big|1+t\Big(\frac{a_{n-1}}{z}+\frac{a_{n-2}}{z^2}+\cdots\Big)\Big|\\ &\ge 1-t\Big(\frac{|a_{n-1}|}{R}+\cdots\Big)\qquad\text{（三角不等式）}\\ &\ge 1-\Big(\frac{|a_{n-1}|}{R}+\cdots\Big). \end{aligned}
$$

$\exists\,R$ が十分大きく s.t. $1-\big(\frac{|a_{n-1}|}{R}+\cdots\big)>0$ とすれば、分母が $0$ にならないことが保証され、$H$ is well defined。

$$
H(\cdot,0)\ \text{写像：}\ H(z,0)=\frac{z^n}{|z^n|}\equiv q(z),\qquad H(z,1)=\hat p(z).
$$

よって $H:q\simeq\hat p$ となり、ホモトピー不変性定理により：

![図 56](/posts/basic-topology-note-2/fig_56.png)

*図中の表記：换基点同构 = 基点変更の同型*

$\square$

$\pi_1$ の最も重要な計算方法：Van Kampen。

## 2　群論の言葉の簡単な解説

> **【Def（部分群）】**
>
> $G$ を群とし、$H\subset G$ が $e_G\in H$ を満たし、かつ $H$ の元が $G$ の積と逆元をとる操作について閉じているとき、$H$ を**部分群**（subgroup）と呼び、$H< G$ と書く。

> **【Def（剰余類）】**
>
> $H< G$ ならば、$H$ を用いて $G$ 上の同値関係 $\overset{H}{\sim}$ が定まる：
> 
> $$g_1\overset{H}{\sim}g_2\iff\exists\,h\in H\ \text{s.t.}\ g_2=hg_1 .$$
>

これは確かに同値関係である： ① 反射律 $g\overset{H}{\sim}g$：$e\in H$、$g=eg$ だから； ② 対称律 $g_1\overset{H}{\sim}g_2$ ならば $g_1=hg_2$、よって $g_2=h^{-1}g_1$； ③ 推移律 $g_1\overset{H}{\sim}g_2,\ g_2\overset{H}{\sim}g_3\Rightarrow g_1\overset{H}{\sim}g_3$。

そこで $\overset{H}{\sim}$ で割ることを考える：

$$
[g]=\{hg\mid\forall\,h\in H\}\equiv Hg,
$$

これを $g$ が代表する $H$ の**右剰余類**（right coset）と呼ぶ。このような同値類全体の集合 $\Rightarrow\{[g]\}=G/\overset{H}{\sim}=H\backslash G$。

同様に、**左剰余類**（left coset）も定義できる：$[g]_L=\{gh\mid h\in H\}=gH$、$g$ が与える $H$ の左剰余類と呼ぶ。 このような同値類全体の集合 $\Rightarrow\{[g]_L\}=G/\overset{L}{\sim}=G/H$。

> **【定義（正規部分群）】**
>
> $G$ の部分群 $H$ が $G$ の**正規部分群**（normal subgroup）であるとは、$\forall\,h\in H$、$g\in G\Rightarrow g^{-1}hg\in H$ が成り立つことをいう （$H$ が共役操作について閉じている）。$H\lhd G$ と書く。あるいは $g^{-1}Hg=H$（剰余類の記法）、or $Hg=gH$ とも述べられる。

$H\lhd G$ ならば、$H$ の左右の剰余類は一致する：$\forall\,g$ に対し $gH=Hg$。なぜなら $g^{-1}Hg=H$ であり、左から $g$ を掛けると $Hg=gH$ だからである。

$H\lhd G$ ならば、$G/H=H\backslash G$ 上には自然に群構造が入る。具体的には（右剰余類を例に）：剰余類の積を次のように定義する

$$
(Hg_1)\cdot(Hg_2)\overset{?}{=}H(g_1g_2).
$$

示す：$Hg_1=Hg_1'$、$Hg_2=Hg_2'$ ならば、$(Hg_1')\cdot(Hg_2')=H(g_1'g_2')$ が上と一致する。<u>$H$ が正規であることが必要</u>：

$$
g_1'=h_1g_1\ (\exists\,h_1\in H),\quad g_2'=h_2g_2\ (\exists\,h_2\in H)\ \Rightarrow\ g_1'g_2'=h_1g_1h_2g_2 .
$$

$g_1H=Hg_1$ より $g_1h_2\in Hg_1\Rightarrow\exists\,h$ が存在して $g_1h_2=hg_1$、よって

$$
g_1'g_2'=h_1(g_1h_2)g_2=h_1(hg_1)g_2\ \Rightarrow\ Hg_1'g_2'=Hg_1g_2 .
$$

剰余類の上に群構造が定義できる。

> **【Summary（商群）】**
>
> $H\lhd G$ に対し、$H\backslash G=G/H$ 上には一つの積がある（さらに逆元 $(Hg)^{-1}=H(g^{-1})$、単位元 $He=H$ も定義できる）。 すなわち $H\backslash G$ は群であり、これを $G$ を正規部分群 $H$ で割って得られる**商群**（quotient group）と呼ぶ（$G/H$ と書く）。

商群 $G/H$：「$H$ の各元を殺す」こと、すなわち強引に $H$ の元を単位元 $e$ と同一視する：

$$
hg=eg=g .
$$

連動して、$hg$ を $g$ と同一視し、$gh$ を $g$ と同一視する。

![図 57](/posts/basic-topology-note-2/fig_57.png)

*図中の表記：正规子群 = 正規部分群、强行等同 = 強引に同一視する*

さらに、$S\subset G$ を部分集合とし、$S$ の元で割りたいとする。 次を定義する

$$
\langle S\rangle=S\ \text{が生成する部分群}=G\ \text{の}\ S\ \text{を含む最小の部分群} =\{s_1^{\pm1}s_2^{\pm1}\cdots s_t^{\pm1}\mid t\ge0,\ s_i\in S\},
$$

すべての元とその逆元、および単位元（$t=0$）を含む必要がある：$S\subset\langle S\rangle$、$S^{-1}\subset\langle S\rangle$。

$$
[S]=S\ \text{が生成する正規部分群}=G\ \text{の}\ S\ \text{を含む最小の正規部分群}
$$

$$
=\Big\{(g_1^{-1}s_1^{\pm}g_1)(g_2^{-1}s_2^{\pm}g_2)\cdots(g_t^{-1}s_t^{\pm}g_t)\ \Big|\ t\ge0,\ g_1,\dots,g_t\in G,\ s_1,\dots,s_t\in S\Big\},
$$

$S\subset[S]$、$S^{-1}\subset[S]$、$g^{-1}[S]g=[S]\Rightarrow g^{-1}s^{\pm}g\in[S]$。

部分集合 $S\subset G$ について：$S$ で割る $\Rightarrow$ すべての $g^{-1}s^{\pm}g$（$\forall\,g\in G$、$\forall\,s\in S$）で割る $\Rightarrow$ $[S]$ で割る。 したがって「$S$ で割る」ことは $G/[S]$ と述べられる。

$\pi_1(X_1\vee X_2)=\,?$「連結和」の基本群。

$\pi_1(X_1)$ と $\pi_1(X_2)$ の元が交互に並んだ（有限の文字列）次の形のもの

$$
[\alpha_1][\alpha_2]\cdots[\alpha_k],
$$

隣り合う二つの $[\alpha_i]$ は $X_1,X_2$ の基本群の元を表す（$[\alpha_1]\in\pi_1(X_1)$、$[\alpha_2]\in\pi_1(X_2)$）。 （$[\alpha_i],[\alpha_{i+1}]\in\pi_1(X_1)$ ならば、それらを掛けて一つの元にできる。）

位相空間としては $X_1$ と $X_2$ を $x_0$ 点で貼り合わせる：

![図 58](/posts/basic-topology-note-2/fig_58.png)

「一点和」と呼び、$X_1\vee X_2$ と書く、「つながった」ものである。  
$X_1$ を「歩き回って」から、$X_2$ を「歩き回る」ことができる。

群論では：

> **【Def（群の自由積 free product）】**
>
> $G_1,G_2$ を二つの群とし、新しい群 $G_1*G_2$ を次のように定義する：
>
> - **語**（word）：$G_1\cup G_2$ の元を左から右へ順に並べた有限長の文字列で、$s_1s_2s_3s_4\cdots s_k$、$s_i\in G_1\cup G_2$ の形のもの。（まだ約分を導入していないので、$s_i,s_{i+1}$ は同じ $G_j$ に属してもよい。）
>
> - **既約語**（reduced word）：① $\exists\,s_i,s_{i+1}$ が同じ $G_j$ に属するなら、$s_i,s_{i+1}$ を掛ける（$G_j$ の積）、 $s_1s_2\cdots s_is_{i+1}\cdots s_n$ を $s_1s_2\cdots s_*\cdots s_n$ に約分する； ② $\exists\,s_i\in G_j$ が単位元であれば、削除する。これ以上約分できない word を「既約語」と呼ぶ。
>
> $G_1*G_2=\{\text{すべての既約語}\}$ と定義する。

$G_1*G_2$ 上に群構造があることはどう示すか？$w_1,w_2\in G_1*G_2$ に対し、$w_1\circ w_2=w_1w_2$ を並べて置き、約分の規則を使って既約語にする、と定義する。

**Thm**（上の積は結合的である）（簡単ではない）。#

次に「単位元」、すなわち空の既約語を探す。次に「逆元」：$w=s_1s_2\cdots s_n$、$w^{-1}=s_n^{-1}\cdots s_2^{-1}s_1^{-1}$。

------------------------------------------------------------------------

**例 18**　 $\mathbb{Z}$（整数の加法群）$\mathbb{Z}=\{0,\pm1,\pm2,\cdots\}$ は、群の積が加法である。 また $\mathbb{Z}$ は $\{a^0,a^{\pm1},a^{\pm2},\cdots\}$（群の積が乗法）とも同型である。 $\mathbb{Z}$ を無限巡回群と呼ぶ。自由積を書くときは、$\mathbb{Z}$ は後者の書き方を用いる：

$$
\mathbb{Z}*\mathbb{Z}=\{a_1^x\mid x\in\mathbb{Z}\}*\{a_2^y\mid y\in\mathbb{Z}\} =\{\text{ } a_1^{x_1}a_2^{y_1}a_1^{x_2}a_2^{y_2}\cdots a_1^{x_t}a_2^{y_t}\ \text{ の形の既約語}\},
$$

これを $F_2$ と書く、$F\to$「free」。

一般化すると

$$
F_n=\mathbb{Z}*\cdots*\mathbb{Z}=\{a_1^{\square}\}*\{a_2^{\square}\}*\{a_3^{\square}\}*\cdots*\{a_n^{\square}\} =\{\text{ } a_1,\dots,a_n \text{ の冪からなる既約語}\}=\langle a_1a_2\cdots a_n\rangle,
$$

となり、$a_1,\dots,a_n$ が生成する**自由群**（free group）と呼ぶ。

さらに $F_n$ の中の有限個の既約語を<u>割りたい</u>

$$
r_1=a_{i_1}^{x_{i_1}}a_{i_2}^{x_{i_2}}\cdots a_{i_t}^{x_{i_t}},\quad r_2=a_{j_1}^{x_{j_1}}\cdots,\quad r_3=\cdots
$$

> **【有限表示群】**
>
> 商群
> 
> $$F_n\big/[\{r_1,\dots,r_q\}]\ \overset{\text{と書く}}{=}\ \langle a_1,\dots,a_n\mid r_1,r_2,\dots,r_q\rangle ,$$
>
> が得られる。$a_1,\dots,a_n$ は生成元、$r_1,\dots,r_q$ は割り去る関係であり、**有限表示群**（finitely presented group）と呼ぶ。
>

「読み方」$\langle a_1,\dots,a_n\mid r_1,\dots,r_q\rangle=F_n$ で強引に $r_i=$ 単位元 $=$ とする。生成元 $a_1,\dots,a_n$ があり、さらにそれらが $r_i$ の与える関係 / 方程式を満たすことを要求する。

**例 19**　 $\langle a\mid a^2\rangle=\{a^0,a^1\}=\mathbb{Z}/2\mathbb{Z}$。

**例 20**　 $\langle a,b\mid aba^{-1}b^{-1}\rangle=\langle a,b\ \text{が生成元}\mid\text{制約を一つ加える } aba^{-1}b^{-1}=e\iff ab=ba\rangle=\mathbb{Z}\times\mathbb{Z}$ （直積）。

------------------------------------------------------------------------

## 1　Van Kampen Thm

*20201215*

**Q：**$X$ がいくつかの基本的な材料を貼り合わせてできているとき、$\pi_1(X)=\,?$

具体的には：$U_1,U_2$ を二つの開集合とし、$U_1\cup U_2=X$、かつ基点 $x_0\in U_1\cap U_2$ で、 $U_1\cap U_2$ が弧状連結（$x_0$ の選び方によらない）とする。

$\pi_1(U_1)$、$\pi_1(U_2)$ を用いて $\pi_1(U_1\cup U_2)$ を表そう。$U_1\cap U_2=V$ と書く。

![図 59](/posts/basic-topology-note-2/fig_59.png)

大まかに見ると：$U_1\xrightarrow{\text{包含 } i_1}X\xleftarrow{\text{包含 } i_2}U_2$、かつ $i_1|_{U_1\cap U_2}=i_2|_{U_1\cap U_2}$； $U_1$ の中の $V$ と $U_2$ の中の $V$ を同一視する。

![図 60](/posts/basic-topology-note-2/fig_60.png)

予想：$\pi_1(X,x_0)=$ $\pi_1(U_1,x_0)$ と $\pi_1(U_2,x_0)$ を合併したもので、 $\pi_1(U_1,x_0)$ の中の $\pi_1(V)$ と $\pi_1(U_2,x_0)$ の中の $\pi_1(V)$ は区別しない。 Group 圏では、$G_1*G_2$ が群の「合併」である。

> **【Thm（Van Kampen）】**
>
> $X=U_1\cup U_2$、ここで $U_i$ は $X$ の開集合（$\forall\,i$）、$U_1\cap U_2$ は path connected とすると、
> 
> $$\pi_1(X,x_0)=\pi_1(U_1,x_0)*\pi_1(U_2,x_0)\Big/\ \forall\,[\alpha]\in\pi_1(V,x_0)\ \text{に対し}\ (j_1)_*[\alpha]=(j_2)_*[\alpha].$$
>

![図 61](/posts/basic-topology-note-2/fig_61.png)

「正当な」書き方：

$$
\pi_1(X,x_0)=\pi_1(U_1,x_0)*\pi_1(U_2,x_0)\Big/\big((j_1)_*[\alpha]\big)^{-1}\big((j_2)_*[\alpha]\big),
$$

したがって

$$
\pi_1(X,x_0)=\pi_1(U_1,x_0)*\pi_1(U_2,x_0)\Big/\Big[\Big\{\big((j_1)_*[\alpha]\big)^{-1}(j_2)_*[\alpha]\ \Big|\ \forall\,[\alpha]\in\pi_1(U_1\cap U_2,x_0)\Big\}\Big],
$$

ここで $[\,\cdot\,]$ は生成される正規部分群である。

------------------------------------------------------------------------

証明は直接的ではない。

**Grothendieck’s proof.** 射を考える

$$
\mathrm{Hom}_{\text{Group}}\big(\pi_1(X,x_0),G\big)=\{X\ \text{上の}\ G\text{-covering}\}.
$$

次に対して

$$
\mathrm{Hom}_{\text{Group}}\Big(\pi_1(U_1)*\pi_1(U_2)\Big/\big((j_1)_*[\alpha]\big)^{-1}(j_2)_*[\alpha],\ G\Big),
$$

<u>群の圏</u>の中で $\phi_1:\pi_1(U_1)\to G$、$\phi_2:\pi_1(U_2)\to G$ を一つ取り、$\phi_1\big((j_1)_*[\alpha]\big)=\phi_2\big((j_2)_*[\alpha]\big)$、$\forall\,[\alpha]\in\pi_1(U_1\cap U_2)$ とする：

$$
\begin{aligned} &\mathrm{Hom}_{\text{Group}}\Big(\pi_1(U_1)*\pi_1(U_2)\Big/\big((j_1)_*[\alpha]\big)^{-1}(j_2)_*[\alpha],\ G\Big)\\ &\cong\Big\{\mathrm{Hom}_{\text{Group}}\big(\pi_1(U_1),G\big)\times\mathrm{Hom}_{\text{Group}}\big(\pi_1(U_2),G\big)\ \Big|\\ &\qquad\qquad\phi_1\big((j_1)_*[\alpha]\big)=\phi_2\big((j_2)_*[\alpha]\big),\ \forall\,[\alpha]\in\pi_1(U_1\cap U_2)\Big\}\\ &=\{U_1\ \text{上の一つの}\ G\text{-covering}\ Y_1,\ U_2\ \text{上の一つの}\ G\text{-covering}\ Y_2\mid \text{二つの}\ G\text{-covering が}\ V\ \text{上で一致する}\}. \end{aligned}
$$

------------------------------------------------------------------------

**例 21**　 $\pi_1(U_1)=\langle a_1,\dots,a_s\mid\text{関係 }\alpha_1,\dots,\alpha_t\rangle$（$a_i$：生成元；$\alpha_i$：割り去る関係、 $\alpha_i$ は $a_1,\dots,a_s$ からなる語）、

$$
\pi_1(U_2)=\langle b_1,\dots,b_p\mid\text{関係 }\beta_1,\dots,\beta_q\rangle,\qquad \pi_1(U_1\cap U_2)=\langle c_1,\dots,c_k\mid\text{関係 }\gamma_1,\dots,\gamma_l\rangle,
$$

$$
\begin{aligned} \Rightarrow\ &\pi_1(U_1)*\pi_1(U_2)\Big/\Big[\Big\{\big((j_1)_*[w]\big)^{-1}(j_2)_*[w]\ \Big|\ \forall\,[w]\in\pi_1(U_1\cap U_2)\Big\}\Big]\\ &\cong\Big\langle a_1,\dots,a_s,b_1,\dots,b_p\ \Big|\ \alpha_1,\dots,\alpha_t,\ \beta_1,\dots,\beta_q,\ (j_1)_*c_1=(j_2)_*c_1,\ \dots\Big\rangle . \end{aligned}
$$

$\forall\,w\in\pi_1(V)$ を割り去り、$(j_1)_*w=(j_2)_*w$ とする。各 $w=c_{i_1}c_{i_2}\cdots c_{i_l}$ は、次を割り去るよう教えてくれる

$$
(j_1)_*(c_{i_1})\,(j_1)_*(c_{i_2})\cdots(j_1)_*(c_{i_l})=(j_2)_*(c_{i_1})\,(j_2)_*(c_{i_2})\cdots(j_2)_*(c_{i_l}).
$$

複雑な語に対応する割り去るべき関係は、生成元に対応する割り去るべき関係の中に含まれている。

**結論：**$\pi_1(V)$ の生成元が教えてくれる関係だけを割り去れば十分である。

------------------------------------------------------------------------

**特別な場合.**

> **【定義（単連結）】**
>
> 空間 $Y$ が**単連結**（simply connected）であるとは、$Y$ が弧状連結であり、かつ $\forall\,y_0\in Y$ に対し $\pi_1(Y,y_0)\cong\{e\}$ 自明群となることをいう。

**特別な場合 1.** $U_1\cap U_2$ が<u>単連結</u>ならば、Van Kampen より

$$
\pi_1(X)\cong\pi_1(U_1)*\pi_1(U_2)\Big/\Big[\Big\{\big((j_1)_*(e)\big)^{-1}\big((j_2)_*(e)\big)\Big\}\Big]=\pi_1(U_1)*\pi_1(U_2).
$$

**特別な場合 2.** $U_2$ が<u>単連結</u>ならば、$\pi_1(U_2)=\{e\}$：

$$
\begin{aligned} \pi_1(X)&=\pi_1(U_1)*\{e\}\Big/\ \forall\,[\alpha]\in\pi_1(U_1\cap U_2),\ (j_1)_*[\alpha]=(j_2)_*[\alpha]=e\\ &=\pi_1(U_1)\Big/\ (j_1)_*[\alpha],\ \forall\,[\alpha]\in\pi_1(U_1\cap U_2)\qquad\text{（共通部分の基本群を割り去る）}, \end{aligned}
$$

$$
\pi_1(X)\cong\pi_1(U_1)\Big/\ (j_1)_*:\pi_1(U_1\cap U_2)\to\pi_1(U_1)\ \text{の像}.
$$

**例 22**　 $S^n$（$n\ge2$）は $\pi_1(S^n)\cong\{e\}$、$\forall\,n\ge2$ をみたす。

$U_1=S^n-\{\text{北極点 }N\}$、$U_2=S^n-\{\text{南極点 }S\}$（ともに開集合）とおくと、$S^n=U_1\cup U_2$。

Van Kampen を用いる。まず $U_1\cap U_2$ が<u>弧状連結</u>であることを示す：

$$
U_1\cap U_2\cong S^{n-1}\times(-1,1).
$$

$n\ge2$ より $S^{n-1}$ は弧状連結であり、$(-1,1)$ も弧状連結なので、$U_1\cap U_2$ は弧状連結となり、Van Kampen が使える。

![図 62](/posts/basic-topology-note-2/fig_62.png)

そして $U_1\cong U_2\cong E^n$ で基本群は自明なので、

$$
\pi_1(S^n)=\pi_1(U_1)*\pi_1(U_2)\cong\{e\},
$$

よって $\pi_1(S^n)$ は自明群である、$\forall\,n\ge2$。

> **【Summary】**
> 
> $$\pi_1(S^k)=\begin{cases}\text{自明}, & k\neq1,\\ \mathbb Z, & k=1.\end{cases}$$
>

**例 23** $S^1\vee S^1$　 $X=S^1\vee S^1$。次のように取る

![図 63](/posts/basic-topology-note-2/fig_63.png)

すると $U_1,U_2$ は開であり、かつ $U_1\cap U_2$ は path connected である。van Kampen を用いると、$\pi_1(U_1\cap U_2)$ が自明（可縮な空間）であることが分かる。 そして $U_1\simeq S^1$、$U_2\simeq S^1$ なので、

$$
\pi_1(S^1\vee S^1)=\pi_1(S^1)*\pi_1(S^1)\cong\mathbb Z*\mathbb Z.
$$

$$
\begin{gathered} \pi_1(U_1)=\{[a]^0,[a]^{\pm1},[a]^{\pm2},\cdots\},\quad [a]=[\text{左の輪を一周}];\\ \pi_1(U_2)=\{[b]^0,[b]^{\pm1},[b]^{\pm2},\cdots\},\quad [b]=[\text{右の輪を一周}]. \end{gathered}
$$

すると

$$
\pi_1(\infty)=\{\text{ }[a]^{\square}[b]^{\square}\text{ が交互に並んでできる word}\}=\langle a,b\rangle=F_2(a,b).
$$
## 2　変形レトラクション

**Review.**

- **レトラクション**（retraction）：$\Longleftrightarrow\ r\circ i=\mathrm{id}_A$；

- **変形レトラクション**（deformation retraction）：$\Longleftrightarrow\ r\circ i=\mathrm{id}_A,\quad i\circ r\simeq\mathrm{id}_X$。

同じことだが、次のようなホモトピー $H:X\times I\to X$ が存在するということである。

$$
\begin{aligned} H(x,0)&=x, &&\forall x\in X,\\ H(x,1)&=i(r(x))=r(x), &&\forall x\in X,\\ H(a,1)&=r(a)=a, &&\forall a\in A\subset X. \end{aligned}
$$

$x$ は $H(x,\cdot)$ に沿って $x$ から $r(x)$ へ向かう。

![図 64](/posts/basic-topology-note-2/fig_64.png)

> **【変形レトラクションはホモトピー同値】**
>
> 変形レトラクションがホモトピー同値であることは明らかである：
> 
> $$r\text{ は変形レトラクト}\ \Rightarrow\ r\circ i=\mathrm{id}_A\simeq\mathrm{id}_A,\quad i\circ r\simeq\mathrm{id}_X \ \Rightarrow\ r,i\text{ は互いにホモトピー逆}\ \Rightarrow\ r\text{ と }i\text{ はともにホモトピー同値}.$$
>
> したがって $r$ が誘導する $r_*:\pi_1(X)\to\pi_1(A)$ と $i_*:\pi_1(A)\to\pi_1(X)$ は群同型である。
>

**Review.**

![図 65](/posts/basic-topology-note-2/fig_65.png)

*図中の表記：不动 = 不動、收缩到交点 = 交点へ収縮*

$\forall y\in U_1-A$ について、$y$ は単位時間で矢印に沿って $x_0$ まで進む。

上の図（$x_1,x_2$ が $H(x_i,\cdot)$ に沿って $A$ へ入っていく）をもう一度見よう。$A$ の元がまったく動かない場合、これを**強変形レトラクション**（strong deformation retraction）という。

**例 24** $\mathbb R^n\setminus\{0\}$　 （Review：以前 $\mathbb C\setminus\{0\}\to S^1$，$z\mapsto z/|z|$ を考えたが、これが変形レトラクションである。） 一般化：$\mathbb R^n\setminus\{0\}\to S^{n-1}$ には変形レトラクション $\boldsymbol x\mapsto \boldsymbol x/\|\boldsymbol x\|$ がある。よって $\mathbb R^n\setminus\{0\}\simeq S^{n-1}$ であり、

$$
\pi_1(\mathbb R^n\setminus\{\text{点 }x_0\})\cong\pi_1(S^{n-1})\cong \begin{cases}\text{自明群}, & n=3,\\ \mathbb Z, & n=2,\\ \text{自明群}, & n=1.\end{cases}
$$

さらに

$$
\mathbb R^n\setminus\{k\text{ 個の点 }x_1,\dots,x_k\}\simeq\underbrace{S^{n-1}\vee S^{n-1}\vee\cdots\vee S^{n-1}}_{k\text{ 個の楔和}}.
$$

を考えよう。

![図 66](/posts/basic-topology-note-2/fig_66.png)

*図中の表記：挖去点附近向外推，远处向内收 = 点を除いて近くを外へ押し出し、遠くを内へ縮める*

**例 25** $\mathbb R^2$ から 2 点を除く　 $\pi_1(\mathbb R^2\setminus\{\text{两点 }x_0,x_1\})\cong\pi_1(S^1\vee S^1)=\langle a,b\rangle$，$a$：$x_0$ を 1 周、$b$：$x_1$ を 1 周。

![図 67](/posts/basic-topology-note-2/fig_67.png)

**例 26** $\pi_1(\mathbb R^3\setminus\text{標準 }S^1)$　

![図 68](/posts/basic-topology-note-2/fig_68.png)

*図中の表記：门 = 門、扫过区域 = 掃過する領域、挖去孔的 = 穴を除いた、球面 = 球面、直径 = 直径*

![図 69](/posts/basic-topology-note-2/fig_69.png)

*図中の表記：球面 = 球面、直径 = 直径*

したがって

$$
\pi_1(\mathbb R^3\setminus S^1)\cong\pi_1(S^2\vee S^1)\cong\pi_1(S^2)*\pi_1(S^1)/e\cong\mathbb Z.
$$

**例 27** 曲面　

> **【Def（2 次元多様体 / 曲面）】**
>
> Hausdorff 空間 $X$ が**2 次元多様体**（2-manifold）であるとは、$\forall x\in X$ に対して $x$ の開近傍 $U$ が存在して $U\cong\mathbb R^2$ または $\mathbb R^2_+$ となることをいう。 2 次元多様体を**曲面**（surface）という。

$$
\begin{aligned} X\setminus\partial X&=\{X\text{ の内点}\}=\{x\in X\mid x\text{ が }X\text{ 内にもつ開近傍}\cong\mathbb R^2\},\\ \partial X&=X\setminus\{X\text{ の内点}\}=X\text{ の境界}. \end{aligned}
$$

$X=S^2$：$\partial S^2=\varnothing$、各点の開近傍が $\cong\mathbb R^2$ だからである。$\partial D=S^1$。

関心があるのは境界のないコンパクトな 2 次元多様体 $=$ **閉曲面**（closed surface）である。

> **【Def（連結和）】**
>
> $X,Y\in\{\text{闭曲面}\}$ に対し、**連結和**（connected sum） $X\#Y$ $\overset{\text{def}}{=}$ まず $X,Y$ からそれぞれ開円板 $D$ を取り除き、次に境界 $\partial D\cong S^1$ を同相写像で貼り合わせたもの。

![図 70](/posts/basic-topology-note-2/fig_70.png)

![図 71](/posts/basic-topology-note-2/fig_71.png)

*図中の表記：粘合 = 貼り合わせ*

> **【Def（$\Sigma_g$）】**
> 
> $$\Sigma_g\overset{\text{def}}{=}\underbrace{T^2\#T^2\#\cdots\#T^2}_{g\text{ 個}}$$
>
> 種数（**genus**）が $g$ の向き付け可能な曲面。
>

![図 72](/posts/basic-topology-note-2/fig_72.png)

**Q：基本群は？** $\Sigma_2$ の基本群を考える。

**①** $\pi_1(T^2\setminus D)=\pi_1(\text{円板を 1 つ除いたトーラス})$。

![図 73](/posts/basic-topology-note-2/fig_73.png)

*図中の表記：粘合 = 貼り合わせ*

すると $T^2\setminus\text{开圆盘}\cong$ 五角形の貼り合わせである。

**多角形の貼り合わせ**（polygon gluing）で表す。向きを記録するため、境界を反時計回りに回り、回る向きと同じ向きの辺を $x$、逆向きの辺を $x^{-1}$ と書く。

![図 74](/posts/basic-topology-note-2/fig_74.png)

**②**

![図 75](/posts/basic-topology-note-2/fig_75.png)

*図中の表記：粘 = 貼る*

すると $\Sigma_2$ は八角形 $a_1b_1a_1^{-1}b_1^{-1}a_2b_2a_2^{-1}b_2^{-1}$ から得られる。

> **【一般化】**
> 
> $$\Sigma_g=(a_1b_1a_1^{-1}b_1^{-1})\cdots(a_gb_ga_g^{-1}b_g^{-1}).$$
>

**$\mathbb RP^2$.**

$$
\mathbb RP^2=\{\mathbb R^3\text{ 内の }O\text{ を通る直線全体の集合}\}\cong S^2/\text{対蹠点で割る}.
$$

![図 76](/posts/basic-topology-note-2/fig_76.png)

*図中の表記：为对径点， = は対蹠点であり、模去对径点 = 対蹠点で割る、则 = すると、南北半球一致 = 北半球と南半球は一致する*

$$
\begin{aligned} \mathbb RP^2&\cong\text{北半球}/\text{赤道の対蹠点（貼り合わせ）}\\ &\cong D^2/\text{境界の対蹠点}\\ &\cong\text{二角形の貼り合わせ}, \end{aligned}
$$

![図 77](/posts/basic-topology-note-2/fig_77.png)

$$
\text{表記：}aa.
$$

> **【Def（$\mathbb RP^2$ の繰り返し連結和）】**
> 
> $$mP^2\overset{\text{def}}{=}\mathbb RP^2\#\cdots\#\mathbb RP^2 .$$
>
> 種数が $m$ の向き付け不可能な曲面。
>

ここで $\mathbb RP^2\setminus\text{开 }D^2$ を調べる：

![図 78](/posts/basic-topology-note-2/fig_78.png)

*図中の表記：开 = 開*

![図 79](/posts/basic-topology-note-2/fig_79.png)

*図中の表記：记为 = と書く*

すると

> **【閉曲面の多角形表示】**
> 
> $$\begin{aligned} mP^2&\ \text{の表記：}\ a_1a_1a_2a_2\cdots a_ma_m &&\text{向き付け不可能},\\ \Sigma_g&\ \text{の表記：}\ (a_1b_1a_1^{-1}b_1^{-1})\cdots(a_gb_ga_g^{-1}b_g^{-1}) &&\text{向き付け可能}. \end{aligned}$$
>

---

## Part.2　van Kampen の定理、閉曲面の基本群

位相幾何の講義が終わった。

期末試験は半日で 1 科目復習するだけでは落としそう、ダメだこりゃ👎！

2020-12-22

## 1　閉曲面の分類

**Torus.**

![図 80](/posts/basic-topology-note-2/fig_80.png)

境界を反時計回りに進むとき、番号 $x$ の辺が反時計回りの向きなら $x$、そうでなければ $x^{-1}$ と書く。 $aba^{-1}b^{-1}$ を記録する：トーラスの多角形表示。

穴を開けたトーラス：

![図 81](/posts/basic-topology-note-2/fig_81.png)

*図中の表記：可先把 = まず～を、两侧连接而无影响 = 両側をつないでも影響はない、使五个顶点粘成一点 = 五つの頂点を 1 点に貼り合わせる*

> **【連結和 $gT^2$】**
> 
> $$\underbrace{T^2\#T^2\#\cdots\#T^2}_{g\text{ 個}}=gT^2\ \text{または}\ \Sigma_g,$$
>
> 種数が $g$ の向き付け可能な曲面。
>

![図 82](/posts/basic-topology-note-2/fig_82.png)

$$
\underbrace{a_1^{-1}b_1^{-1}a_1b_1}_{\text{形如 }a_1b_1a_1^{-1}b_1^{-1}}\ \underbrace{b_2a_2b_2^{-1}a_2^{-1}}_{\text{形如 }a_2b_2a_2^{-1}b_2^{-1}}
$$

すると

$$
gT^2=(a_1b_1a_1^{-1}b_1^{-1})\cdots(a_gb_ga_g^{-1}b_g^{-1}),
$$

とつねにこの等価な形に書ける。種数が $g$ の向き付け可能な曲面である。

**向き付け不可能：**

$$
\mathbb RP^2=\mathbb R^3\text{ 内の }O\text{ を通るすべての直線}=S^2/\text{対蹠点}=D^2/\partial D^2\text{ 対蹠同一視} =
$$

![図 83](/posts/basic-topology-note-2/fig_83.png)

$$
=aa .
$$

$\mathbb RP^2$ に穴を 1 つ開ける： $\mathbb RP^2\setminus\mathring D^2=$

![図 84](/posts/basic-topology-note-2/fig_84.png)

。

$$
\underbrace{\mathbb RP^2\#\cdots\#\mathbb RP^2}_{m\text{ 個}}=mP^2,\qquad\text{種数 }m\text{ の向き付け不可能曲面}.
$$

> **【Thm（閉曲面の分類定理）】**
>
> すべての**閉曲面**（closed surface）（コンパクトで境界のない 2 次元多様体）は、次の曲面のいずれか 1 つに同相である：
>
> - 向き付け可能：$gT^2$（$S^2\cong 0T^2$ と約束する）；
>
> - 向き付け不可能：$mP^2$（$m\ge1$），$\mathbb RP^2\cong 1P^2$。

この証明は容易ではない：

1.  同相写像の構成：任意の $S$ は $gT^2$ または $mP^2$ のいずれか 1 つに同相である（Morse 理論）。参考：Milnor, *Morse Theory*；Donaldson, *Riemann Surfaces*。

2.  上の 2 種類の曲面のうち任意の 2 つは同相でない：基本群 $\pi_1$ やホモロジー群を計算すればよい。

**$\pi_1$ を計算しよう.** $X=gT^2$ を例に（e.g. $g=2$）、van Kampen の定理を使う。

![図 85](/posts/basic-topology-note-2/fig_85.png)

*図中の表記：八边形 = 八角形、按 = ～に従って、边指示粘好 = 辺の指示どおりに貼り合わせる、为开集 = は開集合、也为开集 = も開集合*

![図 86](/posts/basic-topology-note-2/fig_86.png)

*図中の表記：有 = ある、道路连通 = 弧状連結*

$U_2$ は単連結 $\to\pi_1(U_2)=\{e\}$ 平凡群。van Kampen の定理を使うと：

$$
\pi_1(X)\cong\pi_1(U_1)*\underbrace{\pi_1(U_2)}_{\text{自明群}}\Big/\big((i_1)_*:\pi_1(V)\to\pi_1(U_1)\text{ の像}\big) =\pi_1(U_1)\big/\mathrm{Im}\big(\pi_1(V)\to\pi_1(U_1)\big).
$$

![図 87](/posts/basic-topology-note-2/fig_87.png)

*図中の表記：发现 = 気づく、能形变收缩到自己的边界： = 自分の境界へ変形収縮できる：、有形变收缩 = 変形収縮がある、为边界）， = は境界）、是同伦等价 = ホモトピー同値である*

$Y=$ 八角形の境界を貼り合わせた後の空間

![図 88](/posts/basic-topology-note-2/fig_88.png)

$$
=S^1\vee S^1\vee S^1\vee S^1 .
$$

$r$ は $\pi_1$ の間の同型 $r_*:\pi_1(U_1)\to\pi_1(Y)$ を誘導する：

![図 89](/posts/basic-topology-note-2/fig_89.png)

したがって

$$
\pi_1(U_1)/\mathrm{Im}(i_1)_*\cong\pi_1(Y)\big/\mathrm{Im}\big(\pi_1(V)\to\pi_1(U_1)\to\pi_1(Y)\big).
$$

$$
\pi_1(Y)\cong\underset{\text{周回 }a_1}{\mathbb Z}*\underset{\text{周回 }b_1}{\mathbb Z}*\underset{\text{周回 }a_2}{\mathbb Z}*\underset{\text{周回 }b_2}{\mathbb Z}=\langle a_1,b_1,a_2,b_2\rangle, \qquad a_1:\ \text{周回 }a_1\text{ を一周}.
$$

思い出そう、$V=$ 円環 $\cong S^1\times(0,1)$ なので

$$
\pi_1(V)\cong\pi_1(S^1)=\mathbb Z=\langle c\rangle,\qquad [c]=\text{巡回 }V\text{ の中心円周を一周}.
$$

$$
\begin{array}{ccccc} \pi_1(V) & \xrightarrow{\ (i_1)_*\ } & \pi_1(U_1) & \xrightarrow{\ r_*\ } & \pi_1(Y)\\[2pt] [c] & \longmapsto & [c] & \longmapsto & [r\circ c] \end{array}
$$

$$
[r\circ c]=\text{八角形の境界を一周}=a_1*b_1*a_1^{-1}*b_1^{-1}a_2b_2a_2^{-1}b_2^{-1}.
$$

> **【閉曲面の基本群】**
>
> 以上をまとめると、
> 
> $$\pi_1(X)\cong\langle a_1,b_1,a_2,b_2\mid a_1b_1a_1^{-1}b_1^{-1}a_2b_2a_2^{-1}b_2^{-1}\rangle\quad(\text{この類の語で割る}).$$
> 
> $$\pi_1(gT^2)=\langle a_1,a_2,\dots,a_g,b_1,\dots,b_g\mid a_1b_1a_1^{-1}b_1^{-1}\cdots a_gb_ga_g^{-1}b_g^{-1}\rangle .$$
>
> 同様に
> 
> $$\pi_1(mP^2)=\langle a_1,a_2,\dots,a_m\mid a_1a_1a_2a_2\cdots a_ma_m\rangle .$$
>

**例 28** $T^2$

$$
\pi_1(T^2)=\langle \underbrace{a_1,b_1}_{\text{語 }a_1,b_1\text{ で生成}}\mid \underbrace{a_1b_1a_1^{-1}b_1^{-1}}_{\text{これを単位元として約す}}\rangle =\langle a_1,b_1\mid \underbrace{a_1b_1=b_1a_1}_{\text{可換}}\rangle .
$$

$a_1,b_1$ はいつでも交換できるので、$a_1,b_1$ からなる交互の語 $a_1^{m_1}b_1^{m_2}a_1^{m_3}b_1^{m_4}\cdots\square^{\square}\square^{\square}$ は、交換することでつねに

$$
a_1^{m_1}a_1^{m_3}\cdots\ b_1^{m_2}b_1^{m_4}\cdots=a_1^{s}b_1^{t},
$$

の形にできる。これは $a_1,b_1$ をそれぞれ合計で何周するかだけで決まる。 よって

$$
\pi_1(T^2)\cong\mathbb Z\times\mathbb Z\quad(\text{平面上の整数格子点がなす加法群}).
$$

**群の直積.**

$$
G_1\times G_2=\{(g_1,g_2)\mid g_1\in G_1,\ g_2\in G_2\}\ \leftarrow\text{元素};
$$

群の積は各成分ごとに行う：$(g_1,g_2)\circ(h_1,h_2)=(g_1\circ h_1,\ g_2\circ h_2)$。

> **【命題】**
> 
> $$\pi_1(X\times Y)\cong\pi_1(X)\times\pi_1(Y).$$
>

*証明.* $X\times Y$ の道はその成分によって完全に決まる。したがって $\alpha:I\to X$、$\beta:I\to Y$ はそれぞれ $X$ と $Y$ の道であり、ホモトピーも各成分空間のホモトピーが 1 つずつ与えられたものである。 $\square$

$$
\pi_1(\mathbb RP^2)=\langle a\mid a^2\rangle=\{a^0,a^1\},\qquad a^0=e,\quad a^0\cdot a^1=a^1\cdot a^0=a^1,\quad a^1\cdot a^1=e .
$$

$$
\cdots a^{-2}\,a^{-1}\,a^0\,a^1\,a^2\cdots\big/\text{模去 }a^2, \qquad \pi_1(\mathbb RP^2)=\mathbb Z/2\mathbb Z=\{[\text{奇数}],[\text{偶数}]\}.
$$

> **【Thm（Borsuk–Ulam）】**
>
> $f:S^2\to\mathbb R^2$ を連続とすると、$\exists\,\vec x\in S^2$ s.t. $f(-\vec x)=f(\vec x)$。 すなわち、ある対蹠点の組で $f$ の値が等しい（$(x,y)$ の値が完全に一致する）。

*証明.* 背理法：$\forall\vec x\in S^2$ について $f(\vec x)\neq f(-\vec x)$ と仮定する。

$$
g(\vec x)=\frac{f(\vec x)-f(-\vec x)}{\|f(\vec x)-f(-\vec x)\|},
$$

を定義する。分母は仮定よりゼロでないので well-defined である。こうして奇関数 $g:S^2\to S^1$、$g(-\vec x)=-g(\vec x)$ が得られる。別の版の Borsuk–Ulam の定理に帰着される：

> **【Borsuk–Ulam（別版）】**
>
> $S^2$ から $S^1$ への連続な奇関数は存在しない。

*Proof.* 背理法：$g:S^2\to S^1$ が奇関数なら、$g(x_0)$ と $g(-x_0)$ は必ず対蹠点である。

![図 90](/posts/basic-topology-note-2/fig_90.png)

*図中の表記：与 = と、处处对径 = いたるところ対蹠*

すると $g\circ\alpha$ は $S^1$ を $\mathbb Z+\tfrac12$ 周し、$g\circ\beta$ も $S^1$ を $\mathbb Z+\tfrac12$ 周する。さらに

$$
g(\beta(t))=g(-\alpha(t))=-g(\alpha(t)),
$$

なので $g\circ\alpha$ と $g\circ\beta$ の周回数は等しく、したがって $(g\circ\alpha)*(g\circ\beta)$ は $S^1$ を $2\mathbb Z+1$ 周する。一方 $\alpha*\beta\simeq e_{x_0}$ であり、矛盾する。

ただし $D^2=$ 北半球：

![図 91](/posts/basic-topology-note-2/fig_91.png)

*図中の表記：平凡 = 自明、单位元） = 単位元）、奇数 = 奇数、奇 = 奇*

$\square$

## 2　複素関数

$$
g(z)\overset{?}{=}\sqrt{(z-a_1)(z-a_2)\cdots(z-a_{2n})},\qquad f(z)=(z-a_1)(z-a_2)\cdots(z-a_{2n}),
$$

$g(z)\overset{?}{=}\sqrt{f(z)}$、すなわち $g^2(z)=f(z)$。

$\sqrt0=0$ は一価である $\Rightarrow$ $\mathbb C\setminus f^{-1}(\{0\})$ を考える：

![図 92](/posts/basic-topology-note-2/fig_92.png)

*図中の表記：二重 = 2 重、寻找 = 探す*

そこで問う：$f$ には**持ち上げ**（lift）があるか？

> **【写像の持ち上げ定理】**
>
> $p:E\to B$ を**被覆写像**（covering map）、$f:X\to B$ を連続、$x_0\in X$ とする。 $b_0=f(x_0)$、$e_0\in p^{-1}(b_0)$（すなわち $p(e_0)=b_0$）とおく。 $X$ は弧状連結かつ局所弧状連結とする。このとき：$\exists$ 連続写像 $\tilde f$ が存在して $p\circ\tilde f=f$ かつ $\tilde f(x_0)=e_0$ となる。すなわち次の図が可換である、
> 

![図 93](/posts/basic-topology-note-2/fig_93.png)

>
> $\Longleftrightarrow\ f_*(\pi_1(X,x_0))\subseteq p_*(\pi_1(E,e_0))$。

*証明.* 「$\Rightarrow$」：$\exists\tilde f$ とすると、

![図 94](/posts/basic-topology-note-2/fig_94.png)

基本群のレベルで可換図式が成り立つ。すなわち $f_*=p_*\circ\tilde f_*\ \Rightarrow\ \mathrm{Im}\,f_*\subseteq\mathrm{Im}\,p_*$。

「$\Leftarrow$」：$f_*(\pi_1(X,x_0))\subseteq p_*(\pi_1(E,e_0))$ とし、$\tilde f$ を構成する。$\forall x\in X$ について： $x_0$ から $x$ への path $\alpha$ を取る $\Rightarrow$ $f(\alpha)$ は $B$ の道であり、

![図 95](/posts/basic-topology-note-2/fig_95.png)

$e_0$ を始点とする道 $\widetilde{f(\alpha)}$ へ一意的に持ち上げられる。すなわち $p\circ\tilde f=f$。

**Q：この構成は well-defined か？** 別の path $\beta$ を選んだとき、$\widetilde{f(\alpha)}$ と $\widetilde{f(\beta)}$ の終点は問題なく一致するか？

![図 96](/posts/basic-topology-note-2/fig_96.png)

$[\alpha\beta^{-1}]\in\pi_1(X,x_0)$ を調べよう：

$$
[f(\alpha)*f(\beta^{-1})]=f_*[\alpha\beta^{-1}]\in\mathrm{Im}\,f_*\subseteq\mathrm{Im}\,p_*,
$$

よって $\exists\,[\tilde\delta]\in\pi_1(E,e_0)$ s.t. $p_*[\tilde\delta]=[f(\alpha)f(\beta^{-1})]$、 すなわち $p\circ\tilde\delta\overset{\text{定端}}{\simeq}f(\alpha)*f(\beta^{-1})$ が存在する。言い換えれば、次のようなホモトピーが $\exists$：

![図 97](/posts/basic-topology-note-2/fig_97.png)

$H$ の一端 $p\circ\tilde\delta$ にはすでに持ち上げ $\tilde\delta$ があることに注意すると、 ホモトピー全体を $E$ のホモトピー $\tilde H$ に持ち上げられる。$\tilde H$ のもう一端は $f(\alpha)f(\beta^{-1})$ の持ち上げであり、前半が $\widetilde{f(\alpha)}$、後半が $\widetilde{f(\beta^{-1})}$ である。したがって

$$
\widetilde{f(\alpha)}\ \text{终}=\widetilde{f(\beta^{-1})}\ \text{起}=\widetilde{f(\beta)}\ \text{终}.
$$

最後に $\tilde f$ が連続であることを示す。# $\square$

> **【Summary】**
>
> $f$ に持ち上げがある $\Longleftrightarrow\ \mathrm{Im}\,f_*\subseteq\mathrm{Im}\,p_*$。

**我々の問題（複素関数）への応用.**

![図 98](/posts/basic-topology-note-2/fig_98.png)

$$
\pi_1(X)=\pi_1(\text{平面から }2n\text{ 個の穴を除く}) =\pi_1\Big(
$$

![図 99](/posts/basic-topology-note-2/fig_99.png)

$$
\Big) =\pi_1(\underbrace{S^1\vee S^1\vee\cdots\vee S^1}_{2n\text{ 個の円周の楔和}}),
$$

$$
\pi_1(X)=\langle[\alpha_1],\dots,[\alpha_{2n}]\rangle .
$$

持ち上げはあるか？ $\mathrm{Im}\,f_*$ を問えばよい。

> **【補題】**
>
> $C\subset\mathbb C$ を単純閉曲線、$f(z)$ を多項式とし、$C$ 上のいたるところでゼロでなく、$C$ の内部に $f$ の根が（重複度を込めて）全部で $k$ 個あるとする。このとき $C\xrightarrow{f}\mathbb C\setminus\{0\}$ が誘導する
> 
> $$f_*:\underset{\mathbb Z}{\pi_1(C)}\longrightarrow\underset{\mathbb Z}{\pi_1(\mathbb C\setminus\{0\})}$$
>
> は $k$ 倍する準同型に等しい。すなわち $f_*(1)=k$。
>

我々の例に戻ると、$f_*([\alpha_i])=1$ であり、

$$
\mathrm{Im}\,f_*=\mathbb Z,\qquad\text{而}\quad\mathrm{Im}\,p_*=2\mathbb Z,
$$

よって $\mathrm{Im}\,f_*\not\subseteq\mathrm{Im}\,p_*$ となり、持ち上げは定義できない。すなわち $\sqrt{f(z)}$ は定義できない。

**分岐切断の導入.**

![図 100](/posts/basic-topology-note-2/fig_100.png)

$n$ 本の**分岐切断**（branch cut）を導入する：

$$
Y=\mathbb C\setminus\{\underbrace{l_1,l_2,\dots,l_n}_{\text{除く：}n\text{ 本の分岐切断}}\}.
$$

![図 101](/posts/basic-topology-note-2/fig_101.png)

問題は次のようになる：

![図 102](/posts/basic-topology-note-2/fig_102.png)

*図中の表記：基点 = 基点、光源 = 光源*

この方法を使うと、

$$
Y\simeq\underbrace{S^1\vee S^1\vee\cdots\vee S^1}_{n\text{ 個}},\qquad \pi_1(Y)=\langle[\beta_1],\dots,[\beta_n]\rangle,\qquad f_*:\pi_1(Y)\to\pi_1(\mathbb C\setminus\{0\})\ \text{の像}:
$$

$$
\text{（Lemma）}\quad f_*[\beta_i]=\beta_i\text{ 内 }f\text{ 根数}=2 \ \Longrightarrow\ \mathrm{Im}\,f_*=2\mathbb Z=\mathrm{Im}\,p_*,
$$

持ち上げが存在しうる。

まだ補題を証明していなかったので、証明しよう。

*証明.* $C$ の内部に $f$ の根が $k$ 個 $z_1,\dots,z_k$、外部に根が $w_1,\dots,w_l$ あるとする。

$$
\Rightarrow\ f(z)=\underbrace{(z-z_1)\cdots(z-z_k)}_{P(z)}\underbrace{(z-w_1)\cdots(z-w_l)}_{Q(z)}=P(z)Q(z).
$$

<u>利点</u>：$P$ は $C$ の外に根を持たず、$Q$ は $C$ の内に根を持たない。この点を利用して $f$ をホモトピーで変形する。

**①** $C$ の内部を $D$（境界を含む）とする。**主張：**$Q:C\to\mathbb C\setminus0$ は定値写像にホモトピックである。

![図 103](/posts/basic-topology-note-2/fig_103.png)

Jordan 曲線定理：$D\cong$ 円板。次のホモトピーがある

$$
C\times[0,1]\to C\times[0,1]/C\times\{1\}\cong D\xrightarrow{\ Q\ }\mathbb C\setminus0,
$$

このホモトピーの一方の側は $Q:C\to\mathbb C\setminus\{0\}$、もう一方の側は $Q:C\to\mathbb C\setminus\{0\}$ の定値写像である。

**②** $P:C\to\mathbb C\setminus\{0\}$ は $z^k$ 写像にホモトピックである。$P$ は $C$ の外に根を持たない。

![図 104](/posts/basic-topology-note-2/fig_104.png)

*図中の表記：充分大 = 十分大きい*

ホモトピー $C\times[0,1]\cong E\xrightarrow{\ P\ }\mathbb C\setminus\{0\}$（$\cong$ は Jordan 曲線定理による）：

- 一方の側：$C\xrightarrow{\ P\ }\mathbb C\setminus\{0\}$；

- もう一方の側：$C\xrightarrow{\ \cong\ }C_R\xrightarrow{\ P\ }\mathbb C\setminus\{0\}$。

![図 105](/posts/basic-topology-note-2/fig_105.png)

*図中の表記：同构 = 同型、乘 = 掛ける*

$\square$

---

## Part.3　基本群 & ホモトピー論の review

問題にぶつかったら開き直る、大課題が解けなければ新しいシリーズを始める～

$$
\begin{array}{l|l|l|l} & \text{位相 Top} & \text{群 Group} & \text{圏論}\\ \hline \text{基本群} & \text{位相空間 } X & \text{基本群 } \pi_1(X,x) & \text{基本亜群 } \Pi_{\le 1}(X)\\[2pt] & \text{連続写像 } f:X\to Y & \text{群準同型 } f_*:\pi_1(X,x) & \text{関手 } f_*:\Pi_{\le1}(X)\\ & & \qquad\to\pi_1(Y,f(x)) & \qquad\to\Pi_{\le1}(Y)\\[2pt] & \text{ホモトピー } H:f\simeq g & g_*=[w(x)]^{-1}\cdot f_*\cdot[w(x)] & \text{ } f_* \text{ から } g_* \text{ への自然変換}\\ & & w(x)=H(x,\cdot)\ \text{（一点の軌跡）} & \\[2pt] & \text{ホモトピー同値 } f:X\to Y & \text{基本群の同型} & \text{圏同値}\\ & & f_*:\pi_1(X,x)\to\pi_1(Y,f(x)) & f_*:\Pi_{\le1}X\to\Pi_{\le1}Y \end{array}
$$

> **【Def（ホモトピー）】**
>
> $f,g:X\to Y$ を連続写像とする。もし $\exists\,H\in C(X\times I,Y)$ であって
> 
> $$H(x,0)=f(x),\qquad H(x,1)=g(x)$$
>
> （第 2 変数を**ホモトピー時刻**（homotopy time）という）を満たすならば、$f,g$ は**ホモトピック**（homotopic）であるといい、$H:f\simeq g$ または $f\overset{H}{\simeq}g$ と書く。
>

- **スライス**（slice）：$\{H(\cdot,t)\}_{t\in I}$、各ホモトピー時刻における写像；

- **軌跡**（trace）：$\{H(x,\cdot)\}_{x\in X}$、各点がホモトピー時刻とともに動く跡。

スライスの族と軌跡の族は、どちらもホモトピーを完全に決める。

![図 106](/posts/basic-topology-note-2/fig_106.png)

**例 29**　 $f,g\in C(X,\ E^n\text{ の凸部分集合})$ には必ず**直線ホモトピー**（straight-line homotopy）

$$
H(x,t)=f(x)+\big(g(x)-f(x)\big)t .
$$

がある。

![図 107](/posts/basic-topology-note-2/fig_107.png)

**例 30**　 $f,g\in C(X,S^n)$、$\forall x\in X$ について $f(x)\neq-g(x)$（どの trace も原点を通らない）。 $E^{n+1}$ での直線ホモトピーを、中心から $S^n$ へ射影する。

**例 31**　 **対蹠写像**（antipodal map） $r:S^1\to S^1$，$r(z)=-z$ は恒等写像 $\mathrm{id}_{S^1}$ とホモトピックである：

$$
H(z,t)=e^{i\pi t}\,r(z),\qquad H(z,0)=r(z),\qquad H(z,1)=-r(z)=z .
$$

> **【Thm（ホモトピーと合成）】**
>
> $f\simeq f':X\to Y$、$g\simeq g':Y\to Z$ ならば $g\circ f\simeq g'\circ f'$。

*証明.* $F:f\simeq f'$、$G:g\simeq g'$ とし、$H(x,t)=G\big(F(x,t),t\big)$、すなわち $g_t\big(f_t(x)\big)$ を取る。 $\square$

> **【Thm】**
>
> 「$\simeq$」は**同値関係**（equivalence relation）である（商を取れる）：
> 
> $$\begin{aligned} &\text{反射律：} && H'(x,t)=f(x),\\ &\text{対称律：} && H'(x,t)=H(x,1-t),\\ &\text{推移律：} && H(x,t)=\begin{cases} H_{fg}(x,2t), & 0\le t\le\tfrac12,\\ H_{gh}(x,2t-1), & \tfrac12\le t\le 1.\end{cases} \end{aligned}$$
>

> **【Def（ホモトピー類）】**
>
> $f$ とそれにホモトピックな写像全体が、$f$ の**ホモトピー類**（homotopy class） $[f]$ をなす。ホモトピー類全体の集合を
> 
> $$[X,Y]=\mathrm{Hom}(X,Y)/\simeq .$$
>
> と書く。

$[X,Y]$ はつねに空でない。少なくとも**定値写像**（constant map）の属するホモトピー類を 1 つ含む。

上の合成の定理により、ホモトピー類は合成でき、合成の類 = 類の合成である。

$$
[f]\circ[g]=[f\circ g].
$$

**零ホモトピック**（null-homotopic）：$f\simeq$ 定値写像。

> **【Thm（もとの空間と商写像が「両立する」ホモトピー $\xrightarrow{\text{誘導}}$ 商空間のホモトピー）】**
> 

![図 108](/posts/basic-topology-note-2/fig_108.png)

>
> $p,q$ はいずれも**商写像**（quotient map）（$U$ 閉 $\Leftrightarrow f^{-1}(U)$ 閉）とする。$\forall\,p(x_1)=p(x_2)$ について $q\big(H(x_1,t)\big)=q\big(H(x_2,t)\big)$ ならば、

商写像の本質は**貼り合わせ**である。$p$ は同値関係に相当し、「まとめる写像」である。

![図 109](/posts/basic-topology-note-2/fig_109.png)

$X'\to Z$ の写像を $X\to Z$ から自然に誘導できるようにするには、$\forall\,p(x_1)=p(x_2)$ に対して $F(x_1)=F(x_2)$ が必要である。

![図 110](/posts/basic-topology-note-2/fig_110.png)

*図中の表記：最后粘在一起 = 最後に貼り合わせる、一致就行 = 一致していればよい、不能一对多 = 1 対多にはできない*

$$
p(x_1)=p(x_2)\ \Longrightarrow\ q\big(f(x_1)\big)=q\big(f(x_2)\big),
$$

かつ各スライスで成り立つ：

$$
p(x_1)=p(x_2)\ \Longrightarrow\ q\big(H(x_1,t)\big)=q\big(H(x_2,t)\big).
$$

可換図式から読み取れるだろうか？

![図 111](/posts/basic-topology-note-2/fig_111.png)

存在すること（つまり両立性から自然に誘導できること）の証明 $\Rightarrow$ 商写像の知識を使う：

![図 112](/posts/basic-topology-note-2/fig_112.png)

$f$ と $q$ は両立する：$f$ 連続 $\Leftrightarrow$ $f'$ 連続。 $q\circ H$ は連続で、$p\times\mathrm{id}$ は商写像 $\Leftrightarrow$ $H'$ は連続。

> **【Def（相対ホモトピー）】**
>
> $A\subset X$、$f,g\in\mathrm{Hom}(X,Y)$ とする。$H:f\simeq g$ が
> 
> $$H(a,t)=f(a)=g(a)\qquad \forall\,a\in A,\ t\in I,$$
>
> を満たすとき、$H:f\simeq g\ (\mathrm{rel}\ A)$ と書き、**相対ホモトピー**（homotopy relative to $A$）という。すなわち **領域 $A$ は動かない**。
>

相対ホモトピーにもホモトピーと同様の性質があるが、領域に注意すべきである：

![図 113](/posts/basic-topology-note-2/fig_113.png)

![図 114](/posts/basic-topology-note-2/fig_114.png)

**2.** $f:S^1\to X$ が零ホモトピック $\Leftrightarrow$ $\exists\,F:D^2\to X$ s.t. $F|_{S^1}=f$。

- 「$\Leftarrow$」：$H(z,t)\overset{\text{def}}{=}F\big(z(1-t)\big)$。

- 「$\Rightarrow$」：$\exists\,H(z,t)$ s.t. $H(z,0)=f(z)$，$H(z,1)=x_0$。

$$
F\big(z(1-t)\big)=H(z,t) .
$$

とおく。

連続性に注意する。

![図 115](/posts/basic-topology-note-2/fig_115.png)

**例 32** （『包』4.1.5）　 $f:S^1\to S^1$ が $\mathrm{id}:S^1\to S^1$ にホモトピックでない $\Rightarrow$ $\exists\,x\in S^1$ s.t. $f(x)=x$。

すなわち：$\forall\,x\in S^1$ について $f(x)\neq x$ ならば、$f$ が $\mathrm{id}$ とホモトピックであることを示せ。

![図 116](/posts/basic-topology-note-2/fig_116.png)

*図中の表記：商映射 = 商写像*

![図 117](/posts/basic-topology-note-2/fig_117.png)

次を使う：$f,g\in C(X,S^n)$、$f(x)\neq-g(x)$ ならば必ずホモトピーがある。

$$
g=-\mathrm{id}_{S^1}.
$$

を取る。

$\forall\,x$ について $f(x)\neq x$ ならば $f(x)\neq-g(x)$ であり、 直線ホモトピー $\longrightarrow$ 球面への射影。

2 種類のホモトピー（直線ホモトピーがあるもの）：

- $C(X,\ E^n\text{ の凸部分集合})$；

- $C(X,S^n)$、$f(x)\neq-g(x)$：道の両端が対蹠点でない。

写像のホモトピーが得られたので、次は**道のホモトピー**をうまく導入できる。

> **【Def（ホモトピー同値）】**
>
> $X,Y$ を位相空間とする。$\exists\,f:X\to Y$ と $g:Y\to X$ があって
> 
> $$f\circ g\simeq\mathrm{id}_Y,\qquad g\circ f\simeq\mathrm{id}_X,$$
>
> が成り立つならば、$X$ と $Y$ は**ホモトピー同値**（homotopy equivalent）であり、$f,g$ は互いに**ホモトピー逆写像**（homotopy inverse）である。
>

同相はホモトピー同値の非常に特殊な場合である。

$$
\begin{array}{lll} \text{ホモトピー同値} & f\circ g\simeq\mathrm{id}_Y & g\circ f\simeq\mathrm{id}_X\\ \text{変形レトラクト関係} & i\circ r\simeq\mathrm{id}_X & r\circ i=\mathrm{id}_A \qquad A\subset X,\ \ i:A\hookrightarrow X,\ \ r:X\to A\\ \text{同相} & f\circ g=\mathrm{id}_Y & g\circ f=\mathrm{id}_X \end{array}
$$

$r:X\to A$：$X$ から部分集合 $A$ へ移る。

$$
\underset{r|_A=\mathrm{id}_A}{\text{レトラクション } r}\ \longrightarrow\ \underset{i\circ r\simeq\mathrm{id}_X}{\text{変形レトラクト } r}\ \longrightarrow\ \underset{i\circ r\simeq\mathrm{id}_X\ (\mathrm{rel}\ A)}{\text{強変形レトラクト } r}
$$

- **レトラクション**（retraction）：$X$ から $A$ へ一瞬で移り、途中の情報は残らない。$A$ の点は始めも終わりも動かない。

- **変形レトラクション**（deformation retraction）：$\simeq$ は対応するホモトピー $H$、すなわち path があることを意味する。$A$ の点は「ずっとサボっていて」よい。

- **強変形レトラクション**（strong deformation retraction）：$\mathrm{rel}\ A$、ホモトピーの過程で $A$ の点は完全に動かない。

![図 118](/posts/basic-topology-note-2/fig_118.png)

*図中の表記：收缩映射 = レトラクション、形变收缩 = 変形レトラクション、强形变收缩 = 強変形レトラクション*

各点の「経路」を与える $\longrightarrow\{\text{trace}\}_x\longrightarrow H\longrightarrow$ ホモトピー同値。

![図 119](/posts/basic-topology-note-2/fig_119.png)

$A\simeq X$ である。変形レトラクションの関係があるから

$$
\Uparrow
$$

$H$ がある

$$
\Uparrow
$$

trace が与えられている。

ホモトピー同値は位相空間の間の一種の同値関係である：

1.  $X\simeq X$：$f=\mathrm{id}_X=g$；

2.  

3.  ホモトピーの合成。

> **【Def（可縮）】**
>
> 空間が 1 点へ変形収縮できるとき、**可縮**（contractible）であるという。

**例 33**　 $E^n$ の凸部分集合 $\xrightarrow{\ \text{変形レトラクト}\ }\{x_0\}$ 点。

![図 120](/posts/basic-topology-note-2/fig_120.png)

**例 34**　 $T^2\setminus\{pt\}\xrightarrow{\ \text{変形レトラクト}\ }S^1\vee S^1$（1 点和）。

![図 121](/posts/basic-topology-note-2/fig_121.png)

多角形表示は境界へ縮められる。

ホモトピー同値を定義するのは、

$$
\underset{\text{位相空間のホモトピー同値}}{X\simeq Y}\ \longrightarrow\ \underset{\text{基本群の同型}}{\pi_1(X)\cong\pi_1(Y)} .
$$

だからである。

## 変形レトラクションの例をさらに

**Bing の家**（Bing’s house）：

![図 122](/posts/basic-topology-note-2/fig_122.png)

**例 35** （4.2.1）

$$
X\xrightarrow{\ f\ }Y\xrightarrow{\ g\ (h)\ }X\xrightarrow{\ f\ }Y\longrightarrow X, \qquad X\xrightarrow{\ \mathrm{id}_X\ }X,\quad Y\longrightarrow Y
$$

$$
\begin{array}{lll} g\circ f\overset{H}{\simeq}\mathrm{id}_X: & H(x,t), & H(x,0)=(g\circ f)(x)\ \Leftrightarrow\ H(x,1)=\mathrm{id}(x)=x,\\[3pt] h\circ f\overset{H'}{\simeq}\mathrm{id}_X: & H'(x,t), & H'(x,0)=(h\circ f)(x)\ \Leftrightarrow\ H'(x,1)=\mathrm{id}(x)=x,\\[3pt] f\circ h\simeq\mathrm{id}_Y. & & \end{array}
$$

$$
f\circ g\simeq\mathrm{id}_Y\simeq f\circ h .
$$

![図 123](/posts/basic-topology-note-2/fig_123.png)

- 「$\Rightarrow$」：

$$
g=\mathrm{id}_X\circ g\simeq(h\circ f)\circ g=h\circ(f\circ g)\simeq h\circ\mathrm{id}_Y=h .
$$

- 「$\Leftarrow$」：

$$
h\circ f\simeq g\circ f\simeq\mathrm{id}_X,\qquad f\circ h\simeq f\circ g\simeq\mathrm{id}_Y .
$$

**2.** $S^1\vee S^1$（「8」の字形）と「枠 + 対角線」は同相ではないが、ホモトピー同値である：

![図 124](/posts/basic-topology-note-2/fig_124.png)

*図中の表記：去切点 = 接点を除く、切点 = 接点、方框 = 枠、一点 = 1 点*

$E^2\setminus\{pt_1,pt_2\}$ を構成する。これはそれぞれの空間へ変形収縮できる：

![図 125](/posts/basic-topology-note-2/fig_125.png)

*図中の表記：方框 = 枠、对角线 = 対角線、形变 = 変形*

**3.**

![図 126](/posts/basic-topology-note-2/fig_126.png)

**例 36** （4.2.4）　 $A$ を $X$ の変形レトラクト、$A\subseteq B\subseteq X$、$B$ を $X$ のレトラクトとする。

![図 127](/posts/basic-topology-note-2/fig_127.png)

$$
A\subseteq B\ \text{故}\ r|_A=\mathrm{id}_A,\qquad i\circ r\simeq\mathrm{id}_B .
$$

また：$r=i:A\hookrightarrow B$；$r_A\circ i_B=$

## 4.3　群のよく使う知識

$$
\begin{aligned} &g\circ f\ \text{単射}\ \Rightarrow\ f\ \text{単射},\\ &g\circ f\ \text{全射}\ \Rightarrow\ g\ \text{全射},\\ &g\circ f\ \text{同型}\ \Rightarrow\ g\circ f\ \text{単射かつ全射}\ \Rightarrow\ g\ \text{全射},\ f\ \text{単射}. \end{aligned}
$$

> **【Def（剰余類）】**
>
> $H\leqslant G$（subgroup）とし、
> 
> $$aH=\{au\mid u\in H\},\qquad Ha=\{ua\mid u\in H\}.$$
>
> $\forall\,a\in G$ について $aH=Ha$ ならば、$H$ を $G$ の**正規部分群**（normal subgroup）という。
>

> **【Thm】**
>
> $H\leqslant G$ ならば $aH=bH\ \Leftrightarrow\ a^{-1}b\in H$。

$H$ が正規部分群ならば $\longrightarrow$ 剰余類にうまく定義された積が入る：

$$
\left.\begin{aligned} a_1H&=a_2H\\ b_1H&=b_2H\end{aligned}\right\}\ \longrightarrow\ a_1b_1H=a_2b_2H .
$$

*証明.*

$$
\begin{aligned} a_1H=a_2H\ &\Leftrightarrow\ a_1^{-1}a_2\in H,\\ b_1H=b_2H\ &\Leftrightarrow\ b_1^{-1}b_2\in H,\\ a_1b_1H=a_2b_2H\ &\Leftrightarrow\ (a_1b_1)^{-1}(a_2b_2)\in H . \end{aligned}
$$

そして

$$
(a_1b_1)^{-1}(a_2b_2)=b_1^{-1}\,\underline{a_1^{-1}a_2b_2}\ \overset{\exists u}{=\!=}\ \underbrace{b_1^{-1}b_2}_{\in H}\ \underbrace{u}_{\in H}\in H, \qquad a_1^{-1}a_2b_2=b_2u .
$$

$\square$

> **【商群】**
>
> $H$ を $G$ の正規部分群とするとき、
> 
> $$G/H=\{aH\mid a\in G\}$$
>
> を**商群**（quotient group）という。
> 
> $$\pi:G\longrightarrow G/H,\qquad a\longmapsto aH$$
>
> を**自然準同型**（natural homomorphism）という。
>

## 基本群の定義

ホモトピーに現れる写像を、特別な写像である**道**に取り替える。

> **【端点固定ホモトピー】**
>
> 道 $a,b$ が $a(0)=b(0)=x$、$a(1)=b(1)=y$ を満たすとする。$\exists\,H:I\times I\to X$ が $a$ から $b$ へのホモトピーであるとき、 $a$ と $b$ は**端点固定ホモトピック**（path homotopic）であるといい、$a\underset{p}{\simeq}b$ と書く。 $a$ と端点固定ホモトピックな道の集合を $[a]$ と書く。

![図 128](/posts/basic-topology-note-2/fig_128.png)

**閉道**（loop）：$a(0)=a(1)=x_0$、$x_0$ を**基点**（base point）という。閉道の端点固定ホモトピー類を**閉道類**という。

$x_0$ を基点とする閉道類のなす集合を $\pi_1(X,x_0)$ と書く $\longrightarrow$ これに群の積を定義する。

**道の積**：

$$
c(t)=\begin{cases} a(2t), & 0\le t\le\tfrac12,\\ b(2t-1), & \tfrac12\le t\le 1,\end{cases}\qquad c=ab .
$$

$\longrightarrow$ $a_1\underset{p}{\simeq}a_2$、$b_1\underset{p}{\simeq}b_2$ ならば $a_1b_1\underset{p}{\simeq}a_2b_2$：

$$
[a]*[b]=[a*b] .
$$

$$
H(t,s)=\begin{cases} H_a(2t,s), & 0\le t\le\tfrac12,\\ H_b(2t-1,s), & \tfrac12\le t\le 1,\end{cases} \qquad h_t=f_t\,g_t .
$$

$\pi_1(X,x_0)$ はこの積について群構造をもつ：

① **結合律**：

$$
\big([a]*[b]\big)*[c]=[a]*\big([b]*[c]\big),
$$

すなわち $(a*b)*c\underset{p}{\simeq}a*(b*c)$。

$$
H(t,s)=\begin{cases} a\!\left(\dfrac{4t}{1+s}\right), & t\le\dfrac{1+s}{4},\\[8pt] b\!\left(4\Big(t-\dfrac{1+s}{4}\Big)\right), & \dfrac{1+s}{4}\le t\le\dfrac{2+s}{4},\\[8pt] c\!\left(\dfrac{4\big(t-\frac{2+s}{4}\big)}{2-s}\right), & \dfrac{2+s}{4}\le t\le 1. \end{cases}
$$

![図 129](/posts/basic-topology-note-2/fig_129.png)

*図中の表記：道路 = 道、同伦 = ホモトピー*

② **単位元の存在**：

$$
a\,e_{x_0}\underset{p}{\simeq}a\underset{p}{\simeq}e_{x_0}\,a .
$$

![図 130](/posts/basic-topology-note-2/fig_130.png)

③ **逆元**：

$$
a*a^{-1}\underset{p}{\simeq}a^{-1}*a\underset{p}{\simeq}e_{x_0} .
$$

$$
H(s,t)=h_t(s)=\begin{cases} a(2s), & 0\le s\le\dfrac{1-t}{2},\\[6pt] a(1-t), & \dfrac{1-t}{2}\le s\le\dfrac{1+t}{2},\\[6pt] a(2-2s), & \dfrac{1+t}{2}\le s\le 1. \end{cases}
$$

![図 131](/posts/basic-topology-note-2/fig_131.png)

*図中の表記：不动 = 不動*

以上より、$\pi_1(X,x_0)$ は端点固定の道の類の積について群構造をもつ。

> **【Def（押し出し同型）】**
>
> 同じ道の類の上にある $x_0,x_1$：$\pi_1(X,x_0)$ と $\pi_1(X,x_1)$ は**同型**（元の入れ替え）を除いて同じである。 $\omega$ を $x_0$ から $x_1$ への道の類とすると、それは**押し出し同型**（push-forward isomorphism）
> 
> $$\omega_\#:\pi_1(X,x_0)\longrightarrow\pi_1(X,x_1),\qquad \alpha\longmapsto\omega^{-1}*\alpha*\omega .$$
>
> を誘導する。
>

![図 132](/posts/basic-topology-note-2/fig_132.png)

*証明.* ① 積を保つ：$\forall\,\alpha,\beta\in\pi_1(X,x_0)$ について、

$$
\omega_\#(\alpha)*\omega_\#(\beta)=\omega_\#(\alpha*\beta),
$$

すなわち $(\omega^{-1}\alpha\omega)(\omega^{-1}\beta\omega)=\omega^{-1}(\alpha\beta)\omega$  $\checkmark$、準同型である。

② 可逆：逆準同型を見つける。一方で

$$
\underbrace{(\omega^{-1})_\#\circ(\omega)_\#}_{=\ \mathrm{id}_{\pi_1(X,x_0)}}:\ \alpha\longmapsto\omega\,(\omega^{-1}\alpha\,\omega)\,\omega^{-1}=\alpha ,
$$

また $\omega_\#\circ(\omega^{-1})_\#=\mathrm{id}_{\pi_1(X,x_1)}$ も成り立つ。以上で証明された。 $\square$

> **【Thm】**
> 
> $$\pi_1(S^1,x_0)\cong\mathbb Z.$$
>

$$
a_{q,\theta}:[0,1]\to S^1,\qquad t\longmapsto\big(\cos(2\pi qt+\theta),\ \sin(2\pi qt+\theta)\big),
$$

とおく。

$q$ は $\gamma$ の**回転数**（winding number）として定義できる。すると

$$
\pi_1\big(S^1,(\cos\theta,\sin\theta)\big)=\{[a_{n,\theta}]\mid n\in\mathbb Z\}=\{[a_{1,\theta}]^n\mid n\in\mathbb Z\}.
$$

厳密な証明はまだ欠けている。

> **【Def（単連結空間）】**
>
> $\pi_1(X,x_0)\cong$ 平凡群のとき、$X$ を**単連結空間**（simply connected space）という。

**例 37** （4.4.3）　 $X$ に**単連結**な開部分空間の族 $X_1,X_2,\dots$ があり、$X_i\subseteq X_{i+1}$ かつ $X=\bigcup_{i=0}^{\infty}X_i$ ならば、$X$ は単連結である。

*証明.* $\{X_i\}$ は $X$ の**開被覆**をなす。$\forall\,a:I\to X$ について、$a(I)$ は閉集合でコンパクトなので、有限部分被覆 $\{X_{n_j}\}_{j=1}^{m}$ がある。 $a$ は $X_{\max\{n_j\}}$（単連結）の中で $e_{x_0}$ とホモトピックである。Q.E.D. $\square$

**例 38** （4.4.4）　 単連結空間 $X$ において、$a,b$ が端点固定ホモトピック $\Leftrightarrow$ 始点と終点が同じ。

$$
a\simeq a(\bar b\,b)\simeq\ \cdots\ b
$$

$$
\bar b\,b\simeq e_{x_0}\ (\text{第一段階で用いる}),\qquad a\,\bar b\simeq e_{x_0}.
$$

**例 39** （4.4.5）

$$
\begin{aligned} (\alpha\beta)_\#&=\beta_\#\circ\alpha_\#: && (\alpha\beta)^{-1}\gamma(\alpha\beta)=\beta^{-1}(\alpha^{-1}\gamma\alpha)\beta,\\ \big([e_{x_0}]\big)_\#&=\mathrm{id}_{\pi_1(X,x_0)}: && \overline{e_{x_0}}\,w\,e_{x_0}\simeq w,\ \ \text{ならば}\ [e_{x_0}]^{-1}\alpha[e_{x_0}]=\alpha . \end{aligned}
$$

---

## Part.4　van Kampen の定理 review

大課題が解けなくて、つらいつらい₍₍ (̨̡ ‾᷄ᗣ‾᷅ )̧̢ ₎₎₍₍ (̨̡ ‾᷄ᗣ‾᷅ )̧̢ ₎₎₍₍ (̨̡ ‾᷄ᗣ‾᷅ )̧̢ ₎₎

位相幾何学のノートはここでひとまず区切り T∆T、大課題に取りかかりに行く

上の連続写像 $f$ がさらに**ホモトピー同値**ならば、$f_*$ は**基本群の同型**である。

> **【Thm（ホモトピックな写像が誘導する準同型）】**
>
> $f,g:X\to Y$ がホモトピックで、$H$ を $f$ から $g$ へのホモトピーとする。道を
> 
> $$\gamma:[0,1]\to Y,\qquad t\mapsto H(x_0,t)\quad(\text{始点 } f(x_0) \text{ 終点 } g(x_0)),$$
>
> と定義する。この道はホモトピーの trace から得られる。これらが誘導する基本群の準同型は**押し出し同型**を除いて同じである：
> 
> $$g_*=[\gamma]_\#\circ f_*:\ \pi_1(X,x_0)\to\pi_1(Y,g(x_0)),\qquad f_*:\ \pi_1(X,x_0)\to\pi_1(Y,f(x_0)),$$
>
> $[\gamma]_\#$ は $f(x_0)$ を $g(x_0)$ へ押し出す。
>

![図 133](/posts/basic-topology-note-2/fig_133.png)

したがってホモトピー $H$ は、$f_*$ から $g_*$ への、ある種の「同型」（**自然変換**（natural transformation））を誘導する。

*証明.* $g_*$ は誘導によって

$$
g_*:[a]\longmapsto[g\circ a],\qquad g_*([a])=[g\circ a].
$$

と定義される。一方

$$
\big([\gamma]_\#\circ f_*\big)([a])=[\gamma]_\#\big([f\circ a]\big)=[\gamma]^{-1}[f\circ a][\gamma] .
$$

したがって

$$
g\circ a\ \underset{p}{\simeq}\ \gamma^{-1}*(f\circ a)*\gamma \qquad(\text{道路同伦})
$$

だけを示せばよい。

![図 134](/posts/basic-topology-note-2/fig_134.png)

$$
h_t=\underbrace{\gamma}_{0\sim t}*H(a(s),t)*\underbrace{\gamma^{-1}}_{0\sim t},\qquad a_t=h_t\circ a ,
$$

とおく。

$\square$

これによって次が示された

$$
f\overset{H}{\simeq}g\ \xrightarrow{\ \pi_1\ }\ f_*\ \text{と}\ g_*\ \text{は押し出し同型の分だけ異なる}:\qquad g_*=[H(x_0,\cdot)]_\#\circ f_* .
$$

> **【Thm（基本群のホモトピー不変性）】**
>
> $f:X\to Y$ がホモトピー同値ならば、$f_*$ は同型である。

*証明.*

$$
g\circ f\simeq\mathrm{id}_X \ \Longrightarrow\ g_*\circ f_*\ \text{は}\ \mathrm{id}_{\pi_1(X)}\ \text{と同型を除いて等しい} \ \Longrightarrow\ g_*\ \text{全射},\ f_*\ \text{単射}.
$$

同様に $f_*$ は全射、$g_*$ は単射 $\Rightarrow$ $f_*$ は同型である。 $\square$

- $X\simeq Y$ でどちらも**弧状連結**ならば、$\pi_1(X,x_0)\cong\pi_1(Y,y_0)$。

- 特別なホモトピー同値 $\to$ 変形レトラクション：包含写像 $i:A\hookrightarrow X$ が誘導する準同型 $i_*$ は同型である。

  - e.g. 可縮空間 $\simeq\{x_0\}$ $\Rightarrow$ 基本群は平凡群；かつ弧状連結で、基本群は自明である。

**例 40**　 Möbius の帯の境界はそのレトラクトではない。さもなければ $\pi_1$ が同型になってしまう。

生成元が 2 つ以上

$$
\Downarrow
$$

**語**（word）：$w=c_1^{\varepsilon_1}\cdots c_k^{\varepsilon_k}$、$k$ は語の長さ。

$w$ に $cc^{-1}$ や $c^{-1}c$ の断片が含まれなければ、$w$ は**約化語**（reduced word）である。

> **【Def（自由群）】**
>
> $C$ を文字集合とする約化語全体は群 $F(C)$ をなす $\to$ $C$ が生成する**自由群**（free group）；単位元：空語。  
> 積 $\to$ 積をとった後の約化語；
> 
> $$w=c_1^{\varepsilon_1}\cdots c_k^{\varepsilon_k},\qquad w^{-1}=c_k^{-\varepsilon_k}\cdots c_1^{-\varepsilon_1}.$$
>

$C$ が **$n$ 元の有限集合**ならば $\to$ $F(C)$ は有限生成の自由群であり、$n$ をその**階数**（rank）という $\to$ $\operatorname{rank}F(C)$。

$C=\varnothing$：$F(C)$ は平凡群；$C=\{a\}$：$F(C)\cong\mathbb Z$。

一般に、$C$ が生成する群は $F(C)$ のような自由群ではない

$$
\Downarrow
$$

関係式（relator）もある。

> **【Thm】**
>
> $G$ が $C$ で**生成**される（自由群ではない）とき、**唯一の準同型**
> 
> $$\xi:F(C)\to G$$
>
> が存在して、s.t. $\forall a\in C$ について、$\xi$ は $a$（語の長さ $1$ の約化語として）を $a$（$G$ の元として）へ写す。
>

群の第一同型定理 

ここで、いくつかの**語**は $G$ の単位元に写される $\to$ さらに約される：これらの語が $\ker\xi$ をなす。

> **【Def（relator）】**
>
> $\ker\xi$ を $G$ の**関係**（relator）という。

しかし $\xi$ を書き下すのは大変である。単位元に写る $F(C)$ の word をすべて書かなければならないからだ。ただし、一般にはこれらの relator を推論によって生成できる：

> **【Def（表示）】**
>
> $R\subseteq F(C)$ の元がすべて $G$ の relator であり、かつ $F(C)$ の $R$ を含む最小の正規部分群がちょうど $\ker\xi$ である （$R$ が「生成」する最小の正規部分群で、生成関係でもある）とき、$R$ を $G$ の**基本関係の組**（set of defining relators）といい、 $\langle C\mid R\rangle$ という表現を $G$ の**表示**（presentation）という。$F(C)/\ker\xi$ とも書く。
> 
> $$\xi(r\in R)=1_G .$$
>

$C=\{c_1,\dots,c_m\}$、$R=\{r_1,\dots,r_n\}$ がどちらも有限集合ならば、表示を

$$
\langle c_1,\dots,c_m\mid r_1,\dots,r_n\rangle
$$

と書き、$\to$ **有限表示群**（finitely presented group）という。

$R$ を含む**最小の正規部分群**を $[R]$ とすると、次が示せる：

$$
[R]=\{x_1r_1^{\varepsilon_1}x_1^{-1}\cdots x_nr_n^{\varepsilon_n}x_n^{-1}\mid x_i\in F(C),\ r_i\in R,\ \varepsilon_i=\pm1\}.
$$

$[R]$ は積について閉じている。また

$$
\begin{aligned} y\,(x_1r_1^{\varepsilon_1}x_1^{-1}\cdots x_nr_n^{\varepsilon_n}x_n^{-1}) &=(yx_1r_1^{\varepsilon_1}x_1^{-1}y^{-1})(yx_2r_2^{\varepsilon_2}x_2^{-1}y^{-1})\cdots(yx_nr_n^{\varepsilon_n}x_n^{-1}y^{-1})\,y, \end{aligned}
$$

なので $y[R]\subseteq[R]y$；同様に $y[R]\supseteq[R]y$。

$\forall$ $R$ を含む正規部分群 $N$ について、 $xN=Nx$ が成り立つ。すなわち $\exists\, r,s\in N$ s.t.

$$
xr=sx\quad(r\in R),\qquad s=xrx^{-1}\in N,
$$

$xrx^{-1}$ の形の元（およびその積）はすべて $\in N$ である。よって $[R]\subseteq N$。

**例 41**　 $F(C)$ の表示：$\langle C\mid\varnothing\rangle$。

**例 42**　 $\mathbb Z_n$：$\langle c\mid c^n\rangle$。

> **【Def（群の自由積）】**
>
> 2 つの群 $G_1=\langle C_1\mid R_1\rangle$、$G_2=\langle C_2\mid R_2\rangle$ について。$C_1$、$C_2$ の共通部分が空集合となるコピー $C_1'$、$C_2'$ を取る。 すると自然な準同型 $\eta_i:F(C_i)\to F(C_1'\cup C_2')$ があり、各文字をそのコピーに置き換える。$R_i'=\eta_i(R_i)$ とおく。このとき群
> 
> $$\langle C_1'\cup C_2'\mid R_1'\cup R_2'\rangle$$
>
> を $G_1$、$G_2$ の**自由積**（free product）といい、$G_1*G_2$ と書く。
>

その元は word $s_1s_2s_3\cdots s_k$、$s_i\in G_1\cup G_2$ である。隣り合う $s_2$、$s_3$ が同時に $G_1$ または $G_2$ に属していてもよい。

reduced word：

- $s_i,s_{i+1}\in$ 同じ $G_j$ ならば、まとめて $s_i^*$ とする；

- $s_i\in G_j$ が単位元ならば、削除する。

すると

$$
G_1*G_2=\{\text{所有约化字}\},
$$

すなわち、これ以上約化できないすべての $s_1s_2\cdots s_n$ である。

群 $G_1$、$G_2$ の自由積は、表示に頼らずもっと抽象的に特徴づけることもできる：

![図 135](/posts/basic-topology-note-2/fig_135.png)

**例 43**　 $G$ が**可換群**で、$\forall a,b\in G$ について $ab=ba$ ならば、$aba^{-1}b^{-1}=1$ は 1 つの relator である。

$G$ に表示 $\langle C\mid R\rangle$ があるが可換でない場合は、この種の関係を補って**可換化**（abelianization）できる：

$$
\langle C\mid R\cup\{aba^{-1}b^{-1}\mid a,b\in C\}\rangle .
$$

$$
[a,b]=aba^{-1}b^{-1}\ \longrightarrow\ \text{交換子},\qquad [G,G]=\{aba^{-1}b^{-1}\mid a,b\in G\}.
$$

したがって

$$
G\ \text{の可換化}\ \cong G/[G,G].
$$

可換化すると各元のべきがまとめられる $\to$ 加法の形に書ける：

$$
c_1^{g_1}\cdots c_n^{g_n}\ \longrightarrow\ \rho(g)=g_1\langle c_1\rangle+\cdots+g_n\langle c_n\rangle .
$$

各基本関係はベクトルに対応し、したがって行列に対応する $\to$ 可換化の係数行列。

## van Kampen の定理

$X$ が基本的な素材の貼り合わせでできている：$X=U_1\cup U_2$ のとき、$\pi_1(X)$ を求める。 $U_1,U_2$ は 2 つの開集合で、$U_1\cup U_2=X$、$x_0\in U_1\cap U_2$、$U_1\cap U_2$ は**弧状連結**とする。

**Seifert–van Kampen の定理**（Seifert–van Kampen theorem）：

![図 136](/posts/basic-topology-note-2/fig_136.png)

> **【Van Kampen Thm】**
>
> $X,Y$ をどちらも $Z$ の開部分集合とし、$Z=X\cup Y$、$X\cap Y$ は空でなく弧状連結とする。
> 
> $$i:X\cap Y\hookrightarrow X,\quad j:X\cap Y\hookrightarrow Y,\quad p:X\hookrightarrow X\cup Y,\quad q:Y\hookrightarrow X\cup Y$$
>
> を対応する包含写像とする：
> 

![図 137](/posts/basic-topology-note-2/fig_137.png)

>
> $X\cap Y$ に基点 $x_0$ を固定し、$\pi_1(X,x_0)$ には表示 $\langle C\mid R\rangle$、$\pi_1(Y,x_0)$ には表示 $\langle D\mid S\rangle$、 共通部分の基本群 $\pi_1(X\cap Y,x_0)$ には表示 $\langle E\mid T\rangle$ があるとする。
>
> 各生成元 $e\in E$ について、$C$ を文字集合とする語 $e_C$ を、s.t. $\pi_1(X,x_0)$ で $e_C$ に従って計算すると $i_\pi(e)$ が得られるように固定する。 同様に、$D$ を文字集合とする語 $e_D$ を、$\pi_1(Y,x_0)$ で $e_D$ に従って計算すると $j_\pi(e)$ が得られるように固定する。このとき $\pi_1(X\cup Y,x_0)$ には表示
> 
> $$\langle C_{p_\pi}\cup D_{q_\pi}\mid R_{p_\pi}\cup S_{q_\pi}\cup\tilde E\rangle,\qquad \tilde E=\{p_\pi(e_C)^{-1}q_\pi(e_D)\mid e\in E\};$$
>
> がある。あるいは
> 
> $$\pi_1(X\cup Y,x_0)\cong\big(\pi_1(X,x_0)*\pi_1(Y,x_0)\big)/N,$$
>
> $N$ は、自由積の中のすべての $i_\pi(e)^{-1}j_\pi(e)$ の形の語（$e\in\pi_1(X\cap Y,x_0)$）の**最小正規部分群**である。
>

対応：$\langle C_{p_\pi}\cup D_{q_\pi}\mid R_{p_\pi}\cup S_{q_\pi}\rangle$ は自由積 $\pi_1(X,x_0)*\pi_1(Y,x_0)$ に対応し、$\tilde E$ は $N$ に対応する。

$\pi_1(X\cup Y,x_0)$ の生成元は $C_{p_\pi}\cup D_{q_\pi}$ である

$$
\Downarrow
$$

**$X\cup Y$ の閉道の類 $\xrightarrow{\ \text{に変換}\ }$ $X$、$Y$ の閉道の類の積**（$C$、$D$ などの生成元で表される）、たとえば $\gamma\simeq\gamma_1\gamma_2$。

![図 138](/posts/basic-topology-note-2/fig_138.png)

表示の関係：

1.  $X$、$Y$ から引き継ぐもの；

2.  $\tilde E$ の中の関係：ある道を表す語に $p_\pi(e_C)$ の形の部分語があれば、それを $q_\pi(e_D)$ で置き換えてまったく差し支えない。

$\pi_1(X)$ と $\pi_1(Y)$ を**併合**して（$\to$ 自由積 $\to$ $\pi_1(X\cup Y)$ の元は $\pi_1(X)$、$\pi_1(Y)$ が交互に並んでできた語）区別しない。

① $\forall[\alpha]\in\pi_1(X\cap Y,x_0)$ について、

$$
(i_X^{X\cap Y})_*([\alpha])=(i_Y^{X\cap Y})_*([\alpha]) :
$$

$[\alpha]$ を $X$、$Y$ へ射影すると、異なる生成元に対応することがある。

![図 139](/posts/basic-topology-note-2/fig_139.png)

![図 140](/posts/basic-topology-note-2/fig_140.png)

$$
\langle a,b\rangle*\langle c,d\rangle\ni acbdadbc
$$

![図 141](/posts/basic-topology-note-2/fig_141.png)

自由積としての約化だけでは：$a\,(cb)\,dadbc$。

しかし、$b$、$c$ は本質的に同じである：

$$
[b]=(i_X^{X\cap Y})_*([\alpha]),\qquad [c]=(i_Y^{X\cap Y})_*([\alpha])
$$

$$
\Downarrow
$$

$$
a\alpha^2dad\alpha^2,\qquad ab^2dadb^2,\qquad a_1a_2^2a_3a_1a_3a_2^2 .
$$

![図 142](/posts/basic-topology-note-2/fig_142.png)

![図 143](/posts/basic-topology-note-2/fig_143.png)

*図中の表記：交集 = 共通部分、平凡群 = 平凡群*

$$
\pi_1\big(\text{上図の空間}\big)=\langle a\mid\varnothing_X\cup\varnothing_Y\cup\tilde E\rangle=\langle a\mid a^{-1}\rangle \ \text{または}\ \langle a\mid a\rangle=\text{自明群}.
$$

$b$ は $X$ では $a$、$Y$ では空（$e_{x_0}$）である $\to$ つまり、$e_{x_0}$ と $b$ は $X\cup Y$ でホモトピックだと分かる—— これは $X\cup Y$ の中で見たのではなく、代数的位相幾何の結果である。

$$
\begin{array}{ccccc} b & \xrightarrow{\ i_X^{X\cap Y}\ } & a & \longrightarrow & \cdots\\[2pt] b & \xrightarrow{\ i_Y^{X\cap Y}\ } & e_{x_0} & \longrightarrow & \cdots \end{array} \qquad\text{（両者は } X\cup Y \text{ 内で同じ）}
$$

表示 $\langle\ \mid\ \rangle$ を 1 つ書き出せばよい。すると $a^{-1}e_{x_0}$ は単位元である。

**特別な場合：$X$ が単連結。**

$$
\pi_1(X\cup Y)=\langle D_{q_\pi}\mid S_{q_\pi}\cup\tilde E\rangle,\qquad \tilde E=\{q_\pi(e_D)\mid e\in E\}.
$$

**例 44** トーラスの基本群 $\pi_1(T^2)$　

![図 144](/posts/basic-topology-note-2/fig_144.png)

$$
\begin{aligned} X&=T^2-\{pt\}\simeq S^1\vee S^1 && \text{开},\\ Y&=\mathring D^2\simeq\{pt\} && \text{开},\\ X\cap Y&\simeq S^1 && \text{开 \& 道路连通}. \end{aligned}
$$

then

$$
\pi_1(T^2)=\langle\underbrace{[a]_{T^2},[b]_{T^2}}_{\text{生成元}}\mid\tilde E\rangle,\qquad \tilde E=\{p_\pi(e_C)\mid e\in E\}.
$$

![図 145](/posts/basic-topology-note-2/fig_145.png)

*図中の表記：一样 = 同じ*

$$
\pi_1(T^2)=\big\langle[a]_{T^2},[b]_{T^2}\ \big|\ [a]_{T^2}[b]_{T^2}[a]_{T^2}^{-1}[b]_{T^2}^{-1}\big\rangle .
$$

$aba^{-1}b^{-1}$ は本当に単位元なのか？それもあまり自明ではない。

![図 146](/posts/basic-topology-note-2/fig_146.png)

*図中の表記：可以取下来 = 取り外せる*

**例 45**　 $\pi_1(\mathbb R^3\setminus\text{標準 }S^1)$：

![図 147](/posts/basic-topology-note-2/fig_147.png)

$\simeq S^1$。

**例 46**　 $\mathbb R^n\setminus\{k\text{ 個の点}\}\simeq\underbrace{S^{n-1}\vee\cdots\vee S^{n-1}}_{k\text{ 個の楔和}}$。

![図 148](/posts/basic-topology-note-2/fig_148.png)

## 曲面 & 閉曲面の基本群

**曲面**（surface） $\to$ Hausdorff 空間の 2 次元多様体：

$$
\forall x\in X,\ \exists\, x \text{ 的开邻域 } U \text{ s.t. } U\cong\underset{x\in X\setminus\partial X}{\mathbb R^2}\ \text{または}\ \underset{x\in\partial X}{\mathbb R^2_+} .
$$

関心があるのは境界のないコンパクトな 2 次元多様体：**閉曲面**（closed surface）である。

> **【Def（連結和 $\#$）】**
>
> 開円板を取り除き、さらに境界 $\partial D\cong S^1$ を**貼り合わせる**と、**連結和**（connected sum）が得られる。

**種数**（genus）が $g$ の向き付け可能な曲面

$$
\Sigma_g=gT^2=\underbrace{T^2\#\cdots\#T^2}_{g\text{ 個}} .
$$

① $\pi_1(T^2-D)=\ ?$

![図 149](/posts/basic-topology-note-2/fig_149.png)

② $T^2\#T^2$：

![図 150](/posts/basic-topology-note-2/fig_150.png)

*図中の表記：与此处方向无关， = ここでの向きとは無関係で、仅换各边的符号即可 = 各辺の記号を入れ替えるだけでよい*

$$
\Sigma_2=(a_1b_1a_1^{-1}b_1^{-1})(a_2b_2a_2^{-1}b_2^{-1}),\qquad \Sigma_g=(a_1b_1a_1^{-1}b_1^{-1})\cdots(a_gb_ga_g^{-1}b_g^{-1}).
$$

**向き付け不可能な曲面**（non-orientable surface）：

$$
\mathbb RP^2=\{\mathbb R^3 \text{ 内の } O \text{ 点を通る直線の集合}\}\cong D^2\ \text{の対蹠点の貼り合わせ}=aa\quad(\text{多角形表示}).
$$

![図 151](/posts/basic-topology-note-2/fig_151.png)

*図中の表記：对径点粘合 = 対蹠点を貼り合わせる*

連結和：

![図 152](/posts/basic-topology-note-2/fig_152.png)

*図中の表記：粘合 = 貼り合わせ*

![図 153](/posts/basic-topology-note-2/fig_153.png)

$$
mP^2=\underbrace{\mathbb RP^2\#\cdots\#\mathbb RP^2}_{m}\quad\text{種数 } m \text{ の向き付け不可能曲面} \ =(a_1a_1)(a_2a_2)\cdots(a_ma_m)\quad(\text{多角形表示}).
$$

> **【Thm（閉曲面の分類定理）】**
>
> すべての閉曲面は $gT^2$（$g\ge0$）または $mP^2$（$m\ge1$）のいずれか 1 つに同相である。

証明は容易ではない。

基本群を計算しよう：

**例 47**　 $\pi_1(2T^2)=\ ?$

$$
2T^2=(a_1b_1a_1^{-1}b_1^{-1})(a_2b_2a_2^{-1}b_2^{-1}) .
$$

![図 154](/posts/basic-topology-note-2/fig_154.png)

*図中の表記：单连通 = 単連結*

$X$ は自分の境界へ変形収縮できるので、

![図 155](/posts/basic-topology-note-2/fig_155.png)

*図中の表記：粘合 = 貼り合わせ*

すると

$$
X\simeq S^1\vee S^1\vee S^1\vee S^1 \ \Longrightarrow\ \pi_1(X)\cong\pi_1(S^1\vee S^1\vee S^1\vee S^1)\cong\mathbb Z*\mathbb Z*\mathbb Z*\mathbb Z=\langle[a_1],[a_2],[b_1],[b_2]\rangle .
$$

$$
\pi_1(X\cap Y)=\pi_1\big(\text{环形区域}\big)=\pi_1(S^1)\cong\mathbb Z=\langle[c]\rangle .
$$

![図 156](/posts/basic-topology-note-2/fig_156.png)

then

$$
\pi_1(2T^2)\cong\langle a_1,b_1,a_2,b_2\mid a_1b_1a_1^{-1}b_1^{-1}a_2b_2a_2^{-1}b_2^{-1}\rangle .
$$

一般化：

> **【閉曲面の基本群】**
> 
> $$\pi_1(gT^2)=\langle a_1,a_2,\dots,a_g,b_1,\dots,b_g\mid(a_1b_1a_1^{-1}b_1^{-1})\cdots(a_gb_ga_g^{-1}b_g^{-1})\rangle \quad(\text{関係式は多角形表示そのもの}),$$
> 
> $$\pi_1(mP^2)=\langle a_1,a_2,\dots,a_m\mid a_1a_1a_2a_2\cdots a_ma_m\rangle .$$
>

生成元 $a_i,b_i$ はここでは道の類である。多角形の中央を 1 周することは $\simeq$ 境界を 1 周することであり、$\simeq$ 多角形表示だからである。

特に、$\pi_1(T^2)$ は可換群であり、$\pi_1(T^2)\cong\mathbb Z\times\mathbb Z$（群の直積）；$\pi_1(\mathbb RP^2)=\langle a\mid a^2\rangle=\mathbb Z/2\mathbb Z$。

> **【命題】**
> 
> $$\pi_1(X\times Y)\cong\pi_1(X)\times\pi_1(Y).$$
>

*証明.* $X\times Y$ の道はその成分によって完全に決まる：$\alpha:I\to X$、$\beta:I\to Y$ はそれぞれ $X$、$Y$ の path である。ホモトピーも各成分の間で互いに決まる。 $\square$

van Kampen を使うとき、$X,Y$ が閉部分集合であっても、それぞれがある開近傍の変形レトラクトであればよい。
