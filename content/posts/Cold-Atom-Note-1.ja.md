---
title: "🥶冷却原子物理ノート(1)｜単一原子のスペクトル & 二体問題"
date: 2021-12-02T12:25:35+08:00
draft: false
math: true
tags: ["Cold Atoms", "AMO Physics", "Condensed Matter", "Handwritten Notes"]
categories: ["Physics Notes"]
---

手書きノートの更新はずいぶん久しぶりである。今回は翟荟先生の講義で取った手書きノートである。

<!--more-->

高等研究院のエアコン＋座席が快適すぎて、ノートがしょっちゅう途切れているが、ご容赦を😅

今回のノートは主に冷却原子物理の基礎部分で、原子分子物理における単一原子のスペクトルの光速（！）復習と、一般的な二体問題の扱い方を含む～

あとで復習して、もっと簡潔にまとめられるよう頑張る～💪

**手書き原稿（PDF）：**[coldatom_01_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/coldatom_01/coldatom_01_handwritten.pdf)

**LaTeX 組版版（PDF）：**[coldatom_01_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/coldatom_01/coldatom_01_latex.pdf)

> 原文は知乎（中国語）に掲載：<https://zhuanlan.zhihu.com/p/440330055>

---

2021-09-13

## 講義の概要

冷却原子 $\to$ 量子多体 $\to$ **QM をどう使うか？** 前提知識：量子力学／統計力学、第二量子化。

1.  原子物理の基礎（Atomic Physics Basics）

2.  ボソン系（BEC）

3.  フェルミオン系（BCS）

4.  格子模型（Lattice Model）

主軸：対称性／普遍性（Symmetry / Universality）。

講義の進め方：第 16 週に選択式問題 20 問（A/B/C）の授業内小テスト；宿題は章ごと（each chapter）に出され、試験と同時に提出する（途中 or 最後）。 試験 $+$ 宿題 $\xrightarrow{\text{一定の比率}}$ 成績。

## 1　単一原子（A single particle）

電子 $e^-$ は原子核（nucleus）の周りを運動する。さまざまな相互作用のエネルギースケールに注目する：**エネルギースケールの分離**（separation of energy scales）。

$$
\text{(1) Coulomb interaction}\ \xrightarrow{\ >10^{3}\ }\ \text{(2) SOC}\ \xrightarrow{\ >10^{3}\ }\ \text{(3) Hyperfine interaction}
$$

SOC とはスピン軌道結合（spin–orbit coupling）のことである；隣り合う 2 つのエネルギースケールは $10^3$ 以上異なる。分離が大きい！ したがって一つずつ議論できる（discuss one by one）。

## 1.1　Coulomb 相互作用

原子核–$e^-$ と $e^-$–$e^-$ の 2 つの部分を含む（エネルギースケール：eV、$\sim10^{14}$ Hz）。

**(a) 原子核–$e^-$ 相互作用。** **中心力場**（central force field）：

$$
H_0=-\frac{\hbar^2\nabla^2}{2m^*}-\frac{Ze^2}{r}.
$$

ハミルトニアン／波動関数の対称性：対称操作 $\hat T$ のもとで

$$
H\xrightarrow{\ \hat T\ }H,\qquad \psi\xrightarrow{\ \hat T\ }e^{i\alpha}\psi .
$$

固有状態の対称性 $\le$ ハミルトニアンの対称性。

- $|100\rangle$（$|n\,l\,m\rangle$）：球対称な波動関数。ハミルトニアンと同じ対称性をもち、縮退はない。

- $|21m\rangle$、$m=+1,0,-1$：亜鈴形の波動関数。ハミルトニアンとは対称性が異なり、縮退がある。

$E=E(n,l)$ は実際には $n$ のみに依存する $\Longrightarrow$ $1/r$ ポテンシャル $\to$ $SO(4)$ 対称性。

![図 1](/posts/cold-atom-note-1/fig_1.png)

*図中の表記：无屏蔽：同 = 遮蔽なし：同じ、简并 = 縮退*

**(b) $e^-$–$e^-$ 相互作用。**

\(1\) **遮蔽**（screening）（クーロン遮蔽）：内殻電子 $-(Z-1)e$ が核電荷 $+Ze$ を遮蔽する。遠方（$r>r_\infty$）の電子は $-k/r$ を感じ、近くでは $-Ze/r$ を感じる。

![図 2](/posts/cold-atom-note-1/fig_2.png)

遮蔽を考慮すると：$E_p>E_s$ となり、s／p 軌道はもはや縮退しない。$e^-$–$e^-$ 相互作用は異なる $l$ の間の縮退を解く。

![図 3](/posts/cold-atom-note-1/fig_3.png)

\(2\) 2 つの電子：

- 1 つの軌道に 2 個の $e^-$：スピンは反平行しかとれず、一重項、$S_{\rm tot}=0$。

- 2 つの軌道に 2 個の $e^-$：三重項状態 $|\uparrow\uparrow\rangle$、$|\uparrow\downarrow\rangle+|\downarrow\uparrow\rangle$、$|\downarrow\downarrow\rangle$ をとりうる；このとき空間部分は反対称である：

$$
\big[\psi_1(r_1)\psi_2(r_2)-\psi_1(r_2)\psi_2(r_1)\big]\xrightarrow{\ r_1\to r_2\ }0,
$$

空間部分は 2 電子が近づくと 0 に近づくので、Coulomb 斥力エネルギーがより小さくなる。

![図 4](/posts/cold-atom-note-1/fig_4.png)

> <strong>【</strong>フントの規則<strong>（Hund’s rule）】</strong>
>
> 2 つの軌道に 2 個の電子：$E_{\rm triplet}$ のほうが小さい（スピン平行、空間反対称）。

## 1.2　スピン軌道結合（SOC）

ハミルトニアン中の $\vec S\cdot\vec L$ 項、$\sim10^{-3}$ eV、$\sim10^{11}$ Hz。

2 $e^-$ 系：$\alpha_1\vec s_1\cdot\vec l_1+\alpha_2\vec s_2\cdot\vec l_2$。

Coulomb 相互作用は $S=0$ と $S=1$ の分裂を与える（$\sim1$ eV、$S=1$ が下）。クーロン相互作用においてフントの規則がすでに $S_{\rm tot}$ を固定しているので、$\vec S_{\rm tot}$（$\vec S$）で表す。 $\vec S=\vec s_1+\vec s_2$、$\vec L=\vec l_1+\vec l_2$ とおくと：

$$
\alpha_1\vec s_1\cdot\vec l_1+\alpha_2\vec s_2\cdot\vec l_2=\eta\,\vec S\cdot\vec L+(\cdots),
$$

ここで $\eta\,\vec S\cdot\vec L$ はフントの規則と競合しないが、残りの項 $(\cdots)$ はフントの規則と競合する。

$$
\vec J=\vec j_1+\vec j_2=\vec S+\vec L\quad\text{保存}.
$$

## 1.3　超微細相互作用（Hyperfine）

$\sim10^{-6}$ eV、$\sim10^{8}$–$10^{9}$ Hz。核スピン $\vec I$（$\vec S_{\rm nucleus}$）は角運動量の保存を破る（電子の角運動量 $\vec J$ はもはや保存しない）。

$$
\vec S\cdot\vec L=\tfrac12\big(\vec J^2-\vec S^2-\vec L^2\big)=\tfrac12\big[J(J+1)-S(S+1)-L(L+1)\big],
$$

$$
\alpha_1\vec S\cdot\vec I+\alpha_2\vec L\cdot\vec I=\alpha\,\vec J\cdot\vec I+\cdots,\qquad\text{残りの項は SOC と競合する。}
$$

## 2　アルカリ金属とアルカリ土類金属

<strong></strong>アルカリ金属<strong>（alkali metal）</strong>（H, Li, Na, K, Rb, Cs）。

- 基底状態：$2s^1$、$S=\tfrac12$、$L=0$、${}^2S_{1/2}$。

- 第一励起状態：$2p^1$、$S=\tfrac12$、$L=1$。SOC により ${}^2P_{1/2}$ と ${}^2P_{3/2}$ に分裂し（$\sim10^{-3}$ eV）、$D_1$、$D_2$ 線に対応する。

![図 5](/posts/cold-atom-note-1/fig_5.png)

<strong></strong>アルカリ土類金属<strong>（alkaline-earth metal）</strong>：$ns^2$、$S=0$、$L=0$（$\uparrow\downarrow$）、球対称な波動関数で、基底状態は ${}^1S_0$。 第一励起状態：電子の 1 つが $s$ から $p$ へ励起される（$S=0$ または $1$、$L=1$）。

![図 6](/posts/cold-atom-note-1/fig_6.png)

*図中の表記：自旋不同 = スピンが異なる*

${}^1P_1\to{}^1S_0$ は直接の双極子結合で、寿命が短い；${}^3P_J\to{}^1S_0$ はスピンが異なるため双極子禁制であり、SOC によって ${}^1P_1$ と混ざる（同じ $J$）ことでのみ崩壊できる；${}^3P_0$ は超微細相互作用による混合しか使えず、$\tau\to\infty$。

> **【クロック状態】**
>
> ${}^3P_0$ は減衰が遅く、光時計の作製に用いられる。$\Delta\sim10^{-19}$ s。

## 3　原子と光の相互作用（Atom–light interaction）

アルカリ金属：$L=1$、$S=\tfrac12$ の準位は SOC（微細構造）により ${}^2P_{3/2}$（$J=\tfrac32$）と ${}^2P_{1/2}$（$J=\tfrac12$）に分裂し、なお縮退と超微細分裂がある； 基底状態は $S=\tfrac12$、$L=0$。

ヒルベルト空間 $\to\ |g\rangle,\ |e_1\rangle,|e_2\rangle,\dots$、射影演算子

$$
P_g=|g\rangle\langle g|,\qquad P_e=\mathbb 1-|g\rangle\langle g| .
$$

$$
H_{\rm At}=E_{\rm ex}P_e+\alpha_f\,\vec S\cdot\vec L\qquad\text{（$\alpha_f\vec S\cdot\vec L$ が $J=\tfrac12,\tfrac32$ の分裂を与える）}.
$$

電磁場中の電子：$\frac1{2m}(\vec p-\vec A)^2$。原子の大きさ $\ll$ 電磁波の波長なので、$\vec A$ は $t$ のみに依存する：

$$
H=\frac1{2m}\big(\vec p+e\vec A(t)\big)^2 .
$$

ユニタリー変換を行う

$$
U=e^{-ie\vec A(t)\cdot\vec r/\hbar},\qquad \nabla U=\Big(-\frac{ie\vec A(t)}{\hbar}\Big)U ,
$$

すると

$$
\begin{aligned}
U^\dagger HU&=\frac1{2m}\big[U^\dagger(\vec p+e\vec A(t))U\big]^2=\frac1{2m}\big[U^\dagger\vec pU+e\vec A\big]^2\\
&=\frac1{2m}\Big[\vec p-i\hbar\cdot\Big(-\frac{i}{\hbar}e\vec A(t)\Big)+e\vec A\Big]^2=\frac1{2m}\vec p^{\,2}.
\end{aligned}
$$

Schrödinger 方程式もそれに伴って変換される：

$$
\begin{aligned}
&i\hbar\partial_t\psi=H\psi,\qquad U^\dagger(i\hbar\partial_t\psi)=U^\dagger HU(U^\dagger\psi)\\
\Rightarrow\ &i\hbar\partial_t(U^\dagger\psi)-i\hbar(\partial_tU^\dagger)\psi=(U^\dagger HU)(U^\dagger\psi).
\end{aligned}
$$

ここで $U^\dagger=e^{ie\vec A(t)\cdot\vec r/\hbar}$、$\vec E(t)=-\partial_t\vec A(t)$：

$$
\partial_tU^\dagger=\partial_t\big(\vec A(t)\cdot\vec r\big)\frac{ie}{\hbar}U^\dagger=-\vec E(t)\cdot\vec r\,\frac{ie}{\hbar}U^\dagger .
$$

よって

$$
\frac{\vec p^{\,2}}{2m}(U^\dagger\psi)=i\hbar\partial_t(U^\dagger\psi)-e\vec E(t)\cdot\vec r\,(U^\dagger\psi),
$$

$$
\Big[\frac{\vec p^{\,2}}{2m}+e\vec E(t)\cdot\vec r\Big](U^\dagger\psi)=i\hbar\partial_t(U^\dagger\psi).
$$

$e\vec r=\vec d$ と書く。パリティより：

$$
\langle g|\vec d|g\rangle=0\ \text{（s 波）},\quad \langle e|\vec d|e\rangle=0\ \text{（p 波は中心対称）},\quad
\langle g|\vec d|e\rangle\neq0,\quad \langle e|\vec d|g\rangle\neq0 .
$$

$$
\hat H_d=\vec E\cdot\vec d=\sum_{j=x,y,z}d_jE_j^0\cos(\phi_j-\omega t).
$$

## 3.1　回転波近似

<strong></strong>回転波近似<strong>（rotating wave approximation, RWA）。</strong> 次をとる

$$
\begin{aligned}
\hat U(t)=e^{-i\omega tP_e}&=1+(-i\omega t)P_e+\tfrac12(-i\omega t)^2P_e^2+\cdots\\
&\overset{P_e^n=P_e}{=\!=\!=}P_g+P_e\big(1+(-i\omega t)+\tfrac12(-i\omega t)^2+\cdots\big)=P_g+P_ee^{-i\omega t}.
\end{aligned}
$$

$$
U^\dagger H_dU=\big(P_g+P_ee^{i\omega t}\big)\Big[\sum_{j=x,y,z}\hat d_jE_j^0\,\frac{e^{i(\phi_j-\omega t)}+e^{-i(\phi_j-\omega t)}}{2}\Big]\big(P_g+P_ee^{-i\omega t}\big).
$$

$\langle g| d|g\rangle=0$、$\langle e| d|e\rangle=0$ を用いると：

$$
\begin{aligned}
U^\dagger H_dU&=P_g\Big(\sum_jd_jE_j^0\,\frac{e^{i(\phi_j-2\omega t)}+e^{-i\phi_j}}{2}\Big)P_e
+P_e\Big(\sum_jd_jE_j^0\,\frac{e^{i\phi_j}+e^{-i(\phi_j-2\omega t)}}{2}\Big)P_g .
\end{aligned}
$$

$2\omega t$ を含む項は高周波で振動し、時間平均をとると 0 になる。回転波近似のもとで

$$
P_g\Big(\sum_jd_jE_j^0\frac{e^{-i\phi_j}}{2}\Big)P_e+P_e\Big(\sum_jd_jE_j^0\frac{e^{i\phi_j}}{2}\Big)P_g .
$$

$\mathcal E_j=E_j^0e^{i\phi_j}$ と定義すると

$$
\hat H_d\approx\frac12\sum_{j=x,y,z}\big(\mathcal E_j^*P_gd_jP_e+\mathcal E_jP_ed_jP_g\big).
$$

ユニタリー変換の後、時間依存性は $U$ の中に移された。

<strong></strong>離調<strong>（detuning）。</strong> $\Delta=E_{\rm ex}-\hbar\omega$。量子光学の観点からは、2 次過程には 2 つの経路がある：

![図 7](/posts/cold-atom-note-1/fig_7.png)

*図中の表記：比较小） = 比較的小さい）*

摂動論の $\dfrac{\langle 0|\hat V|n\rangle\langle n|\hat V|0\rangle}{E_n-E_0}$ において：中間状態そのものはエネルギー保存を満たさないが、量子系ではそれでも起こりうる。 回転波近似 $\to$ 物理的には、エネルギーを保存しない過程を取り除くことにあたる。

## 3.2　有効ハミルトニアン

$$
H_d=\vec E\cdot\vec d=\sum_{j=x,y,z}d_jE_j^0\cos(\phi_j-\omega t)\approx\frac12\sum_{j=x,y,z}\big(\mathcal E_j^*P_gd_jP_e+\mathcal E_jP_ed_jP_g\big).
$$

2 次摂動（2nd perturbation）：

$$
H_{\rm eff}=-P_g\hat H_dP_e\hat H_{\rm At}^{-1}P_e\hat H_dP_g=-\frac14\sum_{i,j}\mathcal E_i^*\big[d_i\hat H_{\rm At}^{-1}d_j\big]\mathcal E_j,
\qquad D_{ij}\equiv d_i\hat H_{\rm At}^{-1}d_j .
$$

$\mathcal E_i^*,\mathcal E_j$：光の性質（偏光）；$D_{ij}$：原子の性質。

$\Delta=E_{\rm ex}-\hbar\omega$。QFT では励起状態は寿命をもつ $\to E_{\rm ex}\in\mathbb C$。

## 復習：原子と光の相互作用

$$
\hat H=\underbrace{\hat H_A}_{\text{atom}}+\underbrace{\hat H_d}_{\text{dipole}},\qquad \hat{\vec d}=-e\hat{\vec r},
$$

$$
\left\{\begin{aligned}
\hat H_A&=E_{\rm ex}\hat P_e+\alpha_f\vec S\cdot\vec L\\
\hat H_d&=\sum_{j=x,y,z}\hat d_j\cdot E_j^0\cos(\omega t-\phi_j)
\end{aligned}\right.
\qquad\text{（$E_j^0$ 振幅、$\omega$ 周波数、$\phi_j$ 位相）}
$$

回転波近似（RWA）の後：

$$
\left\{\begin{aligned}
\hat H_A&=\Delta P_e+\alpha_f\hat{\vec S}\cdot\hat{\vec L},\qquad \Delta=E_{\rm ex}-\hbar\omega\ \text{（離調）}\\
\hat H_d&=\frac12\sum_{j=x,y,z}\big(\mathcal E_j^*P_gd_jP_e+\text{h.c.}\big),\qquad \mathcal E_j=E_j^0e^{i\phi_j}
\end{aligned}\right.
$$

**例 1** 偏光　 直線偏光 $\vec{\mathcal E}=\hat e_x$；$\vec{\mathcal E}=\frac1{\sqrt2}E_0(\hat e_x+\hat e_y)$；$\vec{\mathcal E}=\frac1{\sqrt2}E_0(\hat e_x+i\hat e_y)$（円偏光）。

![図 8](/posts/cold-atom-note-1/fig_8.png)

**量子光学の観点から。** $|g\rangle|N\rangle\to|e\rangle|N-1\rangle\to|g\rangle|N\rangle$（エネルギー分母 $E_{\rm ex}-\hbar\omega$）と $|g\rangle|N\rangle\to|e\rangle|N+1\rangle\to|g\rangle|N\rangle$（エネルギー分母 $E_{\rm ex}+\hbar\omega$）；後者は $E_{\rm ex}\sim\hbar\omega$ のとき無視できる。

> **【2 次摂動 $\to$ 有効ハミルトニアン】**
> 
> $$\hat H_{\rm eff}=-P_g\hat H_dP_e\hat H_A^{-1}P_e\hat H_dP_g=-\frac14\sum_{i,j=x,y,z}\mathcal E_i^*D_{ij}\mathcal E_j ,$$
>
> 両端の $P_g=|g\rangle\langle g|$ は射影（projection）である。
>

**簡単な場合。**

1.  $\alpha_f=0$（SOC なし）：$D_{ij}\propto\delta_{ij}$ であり、$\hat H_{\rm eff}=-\frac14\mathcal E_i^*D_{ij}\mathcal E_j=u_s|E|^2$、スカラーポテンシャル。

2.  $\alpha_f\neq0$：$P_e\hat H_A^{-1}P_e$ を扱う、

$$
P_e\hat H_A^{-1}P_e=\frac{P_e^2}{\Delta P_e+\alpha_f\vec S\cdot\vec L}\ \xrightarrow{\ \alpha_f/\Delta\ll1\ }\ \frac1\Delta P_e-\frac{\alpha_f}{\Delta^2}\vec S\cdot\vec L ,
$$

すると（$P_e=1-P_g$）

$$
D_{ij}=\underbrace{P_gd_i\frac1\Delta d_jP_g}_{\text{スカラーポテンシャル}}-\frac{\alpha_f}{\Delta^2}P_gd_i(\hat{\vec S}\cdot\hat{\vec L})d_jP_g .
$$

第 2 項では

$$
\begin{aligned}
      P_gd_i(\hat{\vec S}\cdot\hat{\vec L})d_jP_g&=\underbrace{P_g(\hat{\vec S}\cdot\hat{\vec L})d_id_jP_g}_{=0}-P_g\big[\hat{\vec S}\cdot\hat{\vec L},d_i\big]d_jP_g
      \qquad(\hat{\vec S}\cdot\hat{\vec L}=\textstyle\sum_{l=x,y,z}S_lL_l)\\
      &=-\sum_{l=x,y,z}S_l\,P_g[L_l,d_i]d_jP_g,\qquad [L_l,d_i]=i\hbar\,\varepsilon_{lim}d_m .
      \end{aligned}
$$

> **【スカラーポテンシャルとベクトルポテンシャル（$\alpha_f\neq0$、$\alpha_f/\Delta\ll1$）】**
> 
> $$H_{\rm eff}=\underbrace{u_s|E|^2}_{\text{スカラーポテンシャル}}+\underbrace{iu_v\big(\vec{\mathcal E}^*\times\vec{\mathcal E}\big)}_{\text{ベクトルポテンシャル}}\cdot\vec S .$$
>
> スカラーポテンシャルは振幅のみに依存する；ベクトルポテンシャルは偏光状態に依存し、直線偏光なら $\Rightarrow0$。 有効磁場 $\vec B_{\rm eff}=iu_v(\vec{\mathcal E}^*\times\vec{\mathcal E})$。
>

強い $\vec B$ 場のシミュレーションに使える。ねじれた Zeeman 場の中にあるスピンが非ゼロの粒子 $\Longleftrightarrow$ AB 効果。

## 4　二体相互作用（第 2 章 Two-body interaction）

もはや原子の内部構造には立ち入らず、原子（点粒子とみなす）間の相互作用を考える。

- 電子間：Coulomb（荷電）；

- 原子間：van der Waals（中性）。

![図 9](/posts/cold-atom-note-1/fig_9.png)

*図中の表記：排斥部分 = 斥力部分、吸引势很大 = 引力ポテンシャルが非常に大きい、吸引部分 = 引力部分、有限力程 = 有限の到達距離*

特徴（feature）：

1.  **短距離**（short range）：有限の到達距離 $r_0$ が存在する。

2.  **希薄**（dilute）：粒子間の（平均）距離 $d\gg r_0$。

3.  **低エネルギー**（low energy / ultracold）：原子の運動エネルギーは $\frac{\hbar^2k^2}{2m}$。到達距離に対応するエネルギースケールは

$$
\frac{\hbar^2}{mr_0^2}\gg\frac{\hbar^2k^2}{2m}\iff kr_0\ll1\quad\text{（ド・ブロイ波長 }\gg\text{ 到達距離）}.
$$

ほとんど相互作用しない!?

## 4.1　散乱状態の Schrödinger 方程式

換算質量（有効質量）$\bar m=m/2$：

$$
\Big[-\frac{\hbar^2}{2\bar m}\nabla^2+V(r)\Big]\psi=E\psi .
$$

**部分波展開法**（partial wave method）（$m=0$）：

$$
\psi(\vec r)=\sum_{l=0}^{\infty}\frac{\chi_{kl}(r)}{kr}P_l(\cos\theta),\qquad\text{}\chi_{kl}\text{：動径波動関数}.
$$

$k$ はエネルギーを表し、$E=\dfrac{\hbar^2k^2}{2\bar m}>0$、散乱状態である。 $\chi_{kl}$ は動径 Schrödinger 方程式を満たす

$$
\chi_{kl}''(r)-\frac{l(l+1)}{r^2}\chi_{kl}+\frac{2\bar m}{\hbar^2}\big(E-V(r)\big)\chi_{kl}=0 .
$$

$l=0$（s 波）かつ $r>r_0$（$V=0$）$\Rightarrow$ $\dfrac{d^2\chi_{k0}}{dr^2}+k^2\chi_{k0}=0$。解を次のようにおく

$$
\chi_{k0}=\sin(kr+\delta_k)\qquad\text{（大部分の領域で成り立つ）},
$$

$\delta_k$ は**散乱位相のずれ**（scattering phase shift）であり、散乱ポテンシャルの具体的な形、つまり短距離の情報に関係し、境界条件によって決まる。 短距離相互作用の情報はすべて $\delta_k$ に保持される。

$r=r_0$ における境界条件：

$$
\frac{\chi'}{\chi}\Big|_{r=r_0}\Rightarrow\frac{k\cos(kr+\delta_k)}{\sin(kr+\delta_k)}\Big|_{r=r_0}\ \cong\ \frac{k}{\tan\delta_k}
=\frac{\chi'(r< r_0)}{\chi(r< r_0)}\Big|_{r\to r_0^-},
$$

「$\cong$」は低エネルギーの仮定 $kr_0\ll1$ による。

しかし短距離の $V(r)$ は非常に複雑である。近似 $\bar V\gg\frac{\hbar^2k^2}{2m}$：s 波でかつ $|\bar V|\gg|E|$ なら、動径方程式中の $\frac{l(l+1)}{r^2}$ 項と $E$ 項はどちらも無視できる。 したがって $\chi(r< r_0)$ は $E$ にほとんど依存せず、よって

$$
\frac{\chi'(r< r_0)}{\chi(r< r_0)}\Big|_{r=r_0}=\text{Const}\equiv-\frac1{a_s}.
$$

> <strong>【</strong>散乱長<strong>（scattering length） $a_s$】</strong>
>
> 散乱を特徴づける重要なパラメータ。普遍性の現れ：少数のパラメータ $\to$ 一大クラスの現象、短距離ポテンシャルの詳細を気にする必要はない。
> 
> $$a_s\ \text{が同じ}\ \to\ \delta_k\ \text{が同じ}\ \to\ \text{低エネルギー物理が同じ（普遍性）}.$$
>

## 復習：散乱長

2021-09-29

仮定：(1) 短距離（$\exists\,r_0$）；(2) 希薄（$\bar d\gg r_0$）；(3) 低エネルギー／極低温（$kr_0\ll1$、$T=\frac{\hbar^2k^2}{2m}$）。

部分波展開法、$l=0$、$r>r_0$：

$$
\psi_s=\frac{\sin(kr+\delta_k)}{kr},\qquad\text{}\delta_k\text{ は短距離ポテンシャルのすべての情報を含む}.
$$

$\delta_k$ は境界条件によって決まる：

$$
\underbrace{\frac{\chi'}{\chi}\Big|_{r\to r_0^+}}_{=k\cot\delta_k\ (kr_0\ll1)}=\underbrace{\frac{\chi'}{\chi}\Big|_{r\to r_0^-}}_{=-1/a_s\ (|E|\ll V)} .
$$

> **【散乱長】**
> 
> $$k\cot\delta_k=-\frac1{a_s}$$
>
> **低エネルギー物理の普遍的な記述を与える。**
>

原子はほとんどの時間 $d\gg r_0$ の状態にあり、$\delta_k$ だけが重要である：

$$
\tan\delta_k=-ka_s\ \begin{cases}\approx\delta_k, & k\ll1/a_s\\ \to\pm\infty\ \Rightarrow\ \delta_k=\pm\frac\pi2, & k\gg1/a_s\end{cases}
$$

![図 10](/posts/cold-atom-note-1/fig_10.png)

**$a_s$ の幾何学的意味。**

$$
\chi(r)=\sin(kr+\delta_k)\overset{kr\ll1}{=}\sin\delta_k+(\cos\delta_k)kr+\cdots\ \propto\ 1+\frac{k}{\tan\delta_k}r=1-\frac{r}{a_s}.
$$

$r=a_s$ $\Rightarrow$ 節（波動関数の節点）：$a_s$ は外側の波動関数を線形に外挿したときのゼロ点である。

**例 1** トイモデル：井戸型ポテンシャル　 深さ $V$、幅 $r_0$ の井戸型ポテンシャルで、$\psi(r=0)=0$。井戸の中では $|E|\ll V$（$2\bar m/\hbar^2=1$ の単位をとる）：

$$
\frac{d^2\chi}{dr^2}+V\chi=0,\qquad \chi=\sin(\sqrt V\,r).
$$

![図 11](/posts/cold-atom-note-1/fig_11.png)

*図中の表記：浅阱 = 浅い井戸、平台： = プラトー：、在 = 〜において*

$V$ を大きくすると、$a_s$ は $0$ から $-\infty$ まで減少し（(2)）、次に $+\infty$ から（(3)）減少して $0$ を通過し（(4)）……これが周期的に繰り返される：

![図 12](/posts/cold-atom-note-1/fig_12.png)

ある $a_s$ をとると、それに対応する $V$ は複数ありうる $\to$ 低エネルギー散乱の普遍性。

## 4.2　束縛状態

散乱状態は $E>0$；**束縛状態**（bound state）は $E<0$。s 波の Schrödinger 方程式

$$
\frac{d^2\chi}{dr^2}+\frac{2\bar m}{\hbar^2}\big(E-V(r)\big)\chi=0 .
$$

$E=-|E|<0$、$r>r_0$：

$$
\frac{d^2\chi}{dr^2}=\frac{2\bar m|E|}{\hbar^2}\chi\ \longrightarrow\ \chi\propto e^{\kappa r}\ \text{または}\ \chi\propto e^{-\kappa r}\quad\text{（発散しない項 }e^{-\kappa r}\text{ のみをとれる）}.
$$

境界（両側とも低エネルギー）：

$$
\frac{\chi'}{\chi}\Big|_{r\to r_0^+}=-\sqrt{\frac{2\bar m|E|}{\hbar^2}}=\frac{\chi'}{\chi}\Big|_{r\to r_0^-}=-\frac1{a_s},\qquad \bar m=\frac m2\ \text{（換算質量）}.
$$

> **【束縛状態のエネルギー】**
>
> $a_s<0$ では解がない；$a_s>0$ のときのみ束縛状態がある：
> 
> $$E=-\frac{\hbar^2}{2\bar ma_s^2}=-\frac{\hbar^2}{ma_s^2}.$$
>
> $a_s$ を与えると $\to$ 束縛状態のエネルギーはただ一つの値しかとれない。
>

![図 13](/posts/cold-atom-note-1/fig_13.png)

*図中の表記：虚线） = 破線）、分支：有 = 分枝：〜がある、离开低能态 = 低エネルギー状態から外れる*

![図 14](/posts/cold-atom-note-1/fig_14.png)

> <strong>【</strong>散乱共鳴<strong>（scattering resonance）】</strong>
>
> $a_s\to\pm\infty$：ゼロエネルギー束縛状態の出現。

**まとめ。** 散乱長は連続的な値をとりうる；$a_s$ は束縛状態と確定した関係をもつ。

## 4.3　散乱振幅と散乱断面積

$a_s\sim$ 散乱の強さ？ 二体散乱の強さ $\to$ **散乱振幅**（scattering amplitude） $f$。

![図 15](/posts/cold-atom-note-1/fig_15.png)

平面波を部分波で展開する：

$$
\psi=\frac1{2ikr}\Big[\sum_{l=0}^{\infty}(2l+1)\,i^lP_l(\cos\theta)\big(e^{i(kr-\frac{\pi l}2)}-e^{-i(kr-\frac{\pi l}2)}\big)\Big]+f(\theta)\frac{e^{ikr}}{r}.
$$

s 波成分をとると：

$$
\psi_s=\frac{e^{ikr}(1+2ikf_s)-e^{-ikr}}{2ikr}.
$$

先ほどの s 波解と比較すると

$$
\psi_s\propto\frac{\sin(kr+\delta_k)}{kr}=e^{-i\delta_k}\,\frac{e^{ikr}e^{i2\delta_k}-e^{-ikr}}{2ikr},
$$

次を得る

$$
1+2ikf_s=e^{i2\delta_k}.
$$

よって

$$
\begin{aligned}
f_s&=\frac{e^{i2\delta_k}-1}{2ik}=\frac{\cos(2\delta_k)+i\sin(2\delta_k)-1}{2ik}=\frac{\sin\delta_k(-\sin\delta_k+i\cos\delta_k)}{ik}\\
&=-\frac{1}{ik\big(1+\frac{i}{\tan\delta_k}\big)}=-\frac{1}{ik+\frac1{a_s}}=-\frac{a_s}{1+ika_s}.
\end{aligned}
$$

> **【散乱断面積】**
> 
> $$\sigma=4\pi|f|^2=\begin{cases}4\pi|a_s|^2\propto|a_s|^2, & ka_s\ll1\\[2pt] \dfrac{4\pi}{k^2}, & ka_s\gg1\ \text{（共鳴）}\end{cases}$$
>

![図 16](/posts/cold-atom-note-1/fig_16.png)

## 4.4　なぜ $-1/a_s$ なのか？

$a_s>0\Rightarrow$ 斥力?  $\checkmark$

**例 2** 剛体球模型　 $V(r)=\infty$（$r< r_0$）、$V=0$（$r>r_0$）。$r>r_0$ での解はやはり $\chi(r)=\sin(kr+\delta_k)$ であり、境界条件は $\chi(r_0)=0$、したがって

$$
\chi(r)=\sin\big(k(r-r_0)\big),\qquad \delta_k=-kr_0\ (\ll1)\quad\text{（気体では }r_0\ll2\pi/k\text{）}.
$$

したがって線形領域では $\tan\delta_k\approx\delta_k=-ka_s$ $\Rightarrow$ 剛体球模型では $a_s=r_0>0$ であり、斥力に対応する。

**別の見方。** 重要なのは $\delta_k$ だけである。たとえ $V(r)$ の振る舞いがこれほど異なっていても：

![図 17](/posts/cold-atom-note-1/fig_17.png)

*図中の表記：刚球 = 剛体球、方势阱 = 井戸型ポテンシャル*

**$a_s>0$ なら束縛状態は？**

- $a_s>0\overset{\ ka_s\ll1\ }{\Longrightarrow}$ 斥力；剛体球では $|E|=\big|-\frac{\hbar^2}{ma_s^2}\big|\gg\frac{\hbar^2k^2}{2m}$（$ka_s\ll1$）であり、束縛状態は低エネルギー領域にない。

- $E_{\rm bound}\to0$：共鳴であり、それに対応して線形領域が小さくなる。

> **【小まとめ】**
>
> $ka_s\ll1$ のとき、$a_s>0\to$ 斥力；共鳴付近では、$a_s\to\pm\infty\to$ BCS–BEC クロスオーバー。

## 4.5　普遍性の振り返り

散乱長 $a_s$ $\to$ 低エネルギー物理における（唯一の）普遍性：$a_s$ のような少数のパラメータだけが必要である。

$$
\text{低 }E:\ \begin{cases}E>0 & \text{散乱状態（位相のずれ }\delta_k\text{ のみが重要）}\\ E<0 & \text{束縛状態 }E_b=-\dfrac{\hbar^2}{ma_s^2}\ (a_s>0)\end{cases}
$$

![図 18](/posts/cold-atom-note-1/fig_18.png)

共鳴点付近：低エネルギー領域からのずれ。

**$a_s$ と $f_s$ の関係**（$f_s$：散乱振幅）：

$$
f_s=-\frac{1}{\frac1{a_s}+ik}\ \xrightarrow{\ ka_s\ll1\ }\ -a_s,\qquad \sigma\propto a_s^2 .
$$

**$a_s$ と斥力ポテンシャルの関係**（$ka_s\ll1$）。 剛体芯模型：半径 $R$ 以内で $V=\infty$、$\delta_k=-Rk$。 $a_s(V_0)$ 曲線のうち共鳴から離れた線形領域には上の議論が適用できる；散乱共鳴の近くでは、上の議論は破綻する。

## 4.6　ゼロレンジ模型（Zero-range models）

通常の短距離ポテンシャル：$r_0$ 内の情報はすべて $\delta_k$ に含まれる。模型をさらに簡単にして、局所性（locality）をもつポテンシャル、すなわち $r_0\to0$ を議論したい。

$$
\Big[-\frac{\hbar^2\nabla^2}{2\bar m}+V(r)\Big]\psi=E\psi .
$$

> <strong>【</strong>擬ポテンシャル<strong>（pseudo-potential）】</strong>
>
> 実際のポテンシャルを擬ポテンシャルで置き換えるが、$\delta_k$ は同じ（低エネルギー）で、しかも局所性をもつ。 （固体物理では、バンド $E(k)$ が同じであることが要求される。）

$$
\psi=\frac{\sin(kr+\delta_k)}{r}=\frac{\chi(r)}{r},\qquad \chi(r)\xrightarrow{\ r\to0\ }1-\frac{r}{a_s},
$$

$r=a_s$ は動径波動関数の節（node）の一つである。よって $\psi\xrightarrow{\ r\to0\ }\frac1r-\frac1{a_s}$。

$V(r)\propto\delta(r)$ とすると：$\psi(r\to0)V(r\to0)\to\infty\times\infty$ となり、**問題がある！**

代わりに $V(r)\propto\delta(r)\hat O$ とする。$\hat O$：$1/r$ を取り除く演算子。$\hat O=\partial_rr$ をとる（**Fermi 擬ポテンシャル**（Fermi pseudo-potential））：

$$
\hat O\Big(\frac1r-\frac1{a_s}\Big)=\partial_r\Big(r\cdot\Big(\frac1r-\frac1{a_s}\Big)\Big)=-\frac1{a_s}.
$$

$$
V(r)\psi(r)=\big[\delta(r)\partial_rr\big]\Big(\frac1r-\frac1{a_s}+\cdots\Big),\qquad
-\frac{\hbar^2\nabla^2}{2\bar m}\Big(\frac1r-\frac1{a_s}+\cdots\Big)=\frac{2\pi\hbar^2}{\bar m}\delta(r).
$$

$1/r$ は「点電荷」に相当する：$\nabla^2\frac1r=-4\pi\delta(\vec r)$。 $\big[-\frac{\hbar^2\nabla^2}{2\bar m}+V(r)\big]$ を $\psi$ に作用させた後で $\delta(r)$ が打ち消し合うようにしたい。すると

> **【Fermi 擬ポテンシャル】**
> 
> $$V(r)=\frac{2\pi\hbar^2a_s}{\bar m}\,\delta(r)\,\partial_rr .$$
>

複雑！

## 4.7　第二量子化と $T$ 行列

まず $V(r)=g\,\delta(r)$ とおき、第二量子化で扱う。例えばスピン $\tfrac12$ のフェルミオン：

$$
\hat{\mathcal H}=\underbrace{\int d^3r\,\hat\psi_\sigma^\dagger(\vec r)\Big(-\frac{\hbar^2\nabla^2}{2m}\Big)\hat\psi_\sigma(\vec r)}_{\text{運動エネルギー項：1 体演算子}}
+\int d^3r_1d^3r_2\,\hat\psi_\uparrow^\dagger(\vec r_1)\hat\psi_\downarrow^\dagger(\vec r_2)V(\vec r_1,\vec r_2)\hat\psi_\downarrow(\vec r_2)\hat\psi_\uparrow(\vec r_1),
$$

$\hat\psi_\sigma^{(\dagger)}(\vec r)$：場の演算子で、$\vec r$ においてスピン $\sigma$ のフェルミオンを 1 個消滅（生成）させる。

$V(r)=g\delta(r)$ $\to$ $V(\vec r_1,\vec r_2)=V(\vec r_1-\vec r_2)=g\,\delta(\vec r_1-\vec r_2)$ ならば、

$$
\hat{\mathcal H}=\int d^3r\,\hat\psi_\sigma^\dagger(\vec r)\Big(-\frac{\hbar^2\nabla^2}{2m}\Big)\hat\psi_\sigma(\vec r)+g\int d^3r\,\hat\psi_\uparrow^\dagger(\vec r)\hat\psi_\downarrow^\dagger(\vec r)\hat\psi_\downarrow(\vec r)\hat\psi_\uparrow(\vec r).
$$

$k$ 空間に移る（本質的には $r$ 空間と $k$ 空間の間で基底を取り替えること）：$\hat\psi_\sigma(\vec r)=\int d^3k\,e^{i\vec k\cdot\vec r}\hat\psi_\sigma(\vec k)$。 系は並進対称性をもつ $\to$ 散乱で全運動量が保存する。

$$
\hat{\mathcal H}=\sum_{\vec k}\frac{\hbar^2k^2}{2m}\hat\psi_\sigma^\dagger(\vec k)\hat\psi_\sigma(\vec k)
+\frac gV\sum_{\vec K,\vec k_1,\vec k_2}\hat\psi_\uparrow^\dagger\big(\tfrac{\vec K}2+\vec k_1\big)\hat\psi_\downarrow^\dagger\big(\tfrac{\vec K}2-\vec k_1\big)\hat\psi_\downarrow\big(\tfrac{\vec K}2-\vec k_2\big)\hat\psi_\uparrow\big(\tfrac{\vec K}2+\vec k_2\big).
$$

二体問題：重心系 $\vec K=0$ をとる（$\vec k_1=\vec k_2$ とおく）。**ラダー図**（ladder diagram）：

![図 19](/posts/cold-atom-note-1/fig_19.png)

$$
T_2(E)=g+\underbrace{\frac1V\sum_{\vec p}\frac{\langle\ |\,V\,|p\rangle\langle p|\,V\,|\ \rangle}{E-\frac{\hbar^2p^2}{2\bar m}}}_{\text{2 次摂動}}+\cdots
=g+\frac1V\sum_{\vec p}g\frac{1}{E-\frac{\hbar^2p^2}{2\bar m}}g+\cdots
=\frac{1}{\dfrac1g-\dfrac1V\displaystyle\sum_{\vec p}\frac{1}{E-\frac{\hbar^2p^2}{2\bar m}}}.
$$

**問題が生じる。**

$$
\frac1V\sum_{\vec p}\frac{1}{E-\frac{\hbar^2p^2}{2\bar m}}=\frac{4\pi}{(2\pi)^3}\int_0^{+\infty}p^2dp\,\frac{1}{E-\frac{\hbar^2p^2}{2\bar m}}\ \xrightarrow{\ p\to\infty\ }\ \propto\int dp .
$$

- 高エネルギーで発散する：**紫外発散**（ultraviolet divergence）（上限での発散）。短距離（高エネルギー）で問題が生じていることを示す；

- さらに **赤外発散**（infrared divergence）（下限での発散）もあり、長距離（低エネルギー）で問題が生じていることを示す。

原因：$\delta(\vec r)$ は $k$ 空間で一様であり、$V(k)$ は $k$ に依存しない（$p$ が大きくても！）。

![図 20](/posts/cold-atom-note-1/fig_20.png)

## 参考文献

1.  翟荟. 冷原子物理（課程）. 清华大学高等研究院, 2021 年秋季学期.

2.  Hui Zhai. *Ultracold Atomic Physics*. Cambridge University Press, 2021.
