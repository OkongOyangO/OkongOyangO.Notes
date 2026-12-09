---
title: "🫣冷却原子物理ノート(6)｜フェルミ・ハバード模型、熱化とエンタングルメント"
date: 2021-12-15T21:32:50+08:00
draft: false
math: true
tags: ["Cold Atoms", "AMO Physics", "Condensed Matter", "Handwritten Notes"]
categories: ["Physics Notes"]
---

オワタ。<strong>翟荟（Zhai Hui）</strong>先生の**冷却原子物理**講義ノートを、まだまだまだ更新し続ける。今回はノートの第六部：Hubbard 模型のうちのフェルミ・ハバード模型（Fermi-Hubbard Model）と、熱化およびエンタングルメントに関するいくつかの議論である。

<!--more-->

Fermi-Hubbard Model（FHB）のサイト内斥力 U やホッピング強度 J は Bose-Hubbard Model（BHM）と同様だが、フェルミ粒子のスピンと Pauli の原理を考慮しなければならない。そのためサイト内斥力の形が変わり、さらに外場（例えば外部磁場）のもとで異なるスピンの化学ポテンシャル $\mu$ が異なることも考える必要がある。これによって、Mott 絶縁体（MI）状態、ペアリング（SF）状態、反強磁性スピン秩序（AFM）など、豊かでエキゾチックな量子相が現れる。

本章の主な内容は：FHM のハミルトニアン、粒子–正孔変換（Particle-Hole Transformation）が斥力 U と引力 U の相図をどう結びつけるか、二部格子（Bipartite Lattice）による PH 変換の補完、FHM の相図の一部と残りの部分の課題、熱化における ETH、ETH を超える現象（例えば厳密に可積分な系と多体局在）、そしてこれらの系においてエンタングルメント・エントロピーが示す体積則／面積則である。

来週は期末試験。いま**途切れのない**ノートを整理中で、試験に落ちなければアップする（たぶん）

前の五つの part はこちら～

議論してみたい方、そして**ついでに私をキャリーしてくれる強者の方**、ぜひご教示を！！！

[冷却原子物理ノート(1)｜単一原子のスペクトル & 二体問題]({{< relref "/posts/Cold-Atom-Note-1.md" >}})

[冷却原子物理ノート(2)｜相互作用するボース粒子系]({{< relref "/posts/Cold-Atom-Note-2.md" >}})

[冷却原子物理ノート(3)｜相互作用するフェルミ粒子系]({{< relref "/posts/Cold-Atom-Note-3.md" >}})

[冷却原子物理ノート(4)｜光格子とトポロジカル絶縁体]({{< relref "/posts/Cold-Atom-Note-4.md" >}})

[冷却原子物理ノート(5)｜Bose-Hubbard 模型]({{< relref "/posts/Cold-Atom-Note-5.md" >}})

**手書き原稿（PDF）：**[coldatom_06_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/coldatom_06/coldatom_06_handwritten.pdf)

**LaTeX 組版版（PDF）：**[coldatom_06_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/coldatom_06/coldatom_06_latex.pdf)

> 原文は知乎（中国語）に掲載：<https://zhuanlan.zhihu.com/p/445130194>

---

## 1　Fermi-Hubbard 模型（2021-12-13）

$$
H=-J\sum_{\langle i,j\rangle,\sigma}\hat c_{i\sigma}^\dagger\hat c_{j\sigma}+U\sum_i\hat n_{i\uparrow}\hat n_{i\downarrow},\qquad U>0\ \text{repulsive},\quad U<0\ \text{attractive}.
$$

フェルミ粒子ではスピンを考慮しなければならない。

**正準集団（粒子数保存）.** $N_\sigma=\sum_in_{i\sigma}$ は保存する、$\sigma=\uparrow$ または $\downarrow$。組み直すと：

$$
N\equiv N_\uparrow+N_\downarrow,\qquad m\equiv N_\uparrow-N_\downarrow\qquad\text{（}N_s\text{：サイト数）}.
$$

$N=N_s$：**半充填**（half filling）；$N-N_s=\delta$：半充填からのずれ、すなわち「**ドーピング**（doping）」；$m$：スピン偏極。

**大正準集団.** 粒子数 $\to$ 化学ポテンシャル：$\uparrow$、$\downarrow$ はそれぞれ独立な化学ポテンシャル $\mu_\uparrow$、$\mu_\downarrow$ をもち、これを組み合わせて

$$
\mu=\frac{\mu_\uparrow+\mu_\downarrow}2\ \text{（全体の化学ポテンシャル）},\qquad h=\frac{\mu_\uparrow-\mu_\downarrow}2\ \text{（Zeeman 場、スピンに作用）}.
$$

このとき

$$
H=-J\sum_{\langle i,j\rangle,\sigma}\hat c_{i\sigma}^\dagger\hat c_{j\sigma}+U\sum_i\hat n_{i\uparrow}\hat n_{i\downarrow}-\mu\sum_i(\hat n_{i\uparrow}+\hat n_{i\downarrow})-h\sum_i(\hat n_{i\uparrow}-\hat n_{i\downarrow}).
$$

## 1.1　対称性の解析

サイト内斥力の項を書き換える（フェルミ粒子の数演算子：$\hat n_i=\hat n_i^2$）：

$$
n_{i\uparrow}n_{i\downarrow}=\frac12\big[\underbrace{(n_{i\uparrow}+n_{i\downarrow})}_{n_i}{}^2-(n_{i\uparrow}+n_{i\downarrow})\big].
$$

恒等式：

$$
\frac12\hat n_i^2=\hat n_i-\frac23\hat{\vec S}_i^2,\qquad \hat{\vec S}_i=\frac12\hat c_{i\alpha}^\dagger\vec\sigma_{\alpha\beta}\hat c_{i\beta}\ \ \text{（}\vec\sigma\text{：Pauli 行列）},
$$

$$
\begin{aligned}
\hat S_x&=\tfrac12\begin{pmatrix}\hat c_{i\uparrow}^\dagger&\hat c_{i\downarrow}^\dagger\end{pmatrix}\begin{pmatrix}0&1\\1&0\end{pmatrix}\begin{pmatrix}\hat c_{i\uparrow}\\ \hat c_{i\downarrow}\end{pmatrix},&
\hat S_y&=\tfrac12\begin{pmatrix}\hat c_{i\uparrow}^\dagger&\hat c_{i\downarrow}^\dagger\end{pmatrix}\begin{pmatrix}0&-i\\i&0\end{pmatrix}\begin{pmatrix}\hat c_{i\uparrow}\\ \hat c_{i\downarrow}\end{pmatrix},\\
\hat S_z&=\tfrac12\begin{pmatrix}\hat c_{i\uparrow}^\dagger&\hat c_{i\downarrow}^\dagger\end{pmatrix}\begin{pmatrix}1&0\\0&-1\end{pmatrix}\begin{pmatrix}\hat c_{i\uparrow}\\ \hat c_{i\downarrow}\end{pmatrix},&
\hat n&=\begin{pmatrix}\hat c_{i\uparrow}^\dagger&\hat c_{i\downarrow}^\dagger\end{pmatrix}\begin{pmatrix}1&0\\0&1\end{pmatrix}\begin{pmatrix}\hat c_{i\uparrow}\\ \hat c_{i\downarrow}\end{pmatrix}.
\end{aligned}
$$

$\vec S^2$ の項 $\to$ スピン回転のもとで不変（$SU(2)$ は $(c_\uparrow,c_\downarrow)^T$ に作用する）。$n_i$ も回転のもとで不変である。なぜなら $\hat n=(\hat c_{i\uparrow}^\dagger\ \hat c_{i\downarrow}^\dagger)\,u^\dagger\,\mathbb I\,u\,(\hat c_{i\uparrow}\ \hat c_{i\downarrow})^T$ は変わらないからである。

**局所 $SU(2)$ 対称性.** 各 $i$ ごとに異なる $SU(2)_i$ 回転（$i\ne j$ なら異なる）を施すと $\Rightarrow$ ホッピング項があるため、局所スピン回転対称性はない；しかし大域的なスピン回転対称性はある：すべての $i$ に同じ $U$ を施せばよい。

- 化学ポテンシャル項 $\to$ 局所回転対称性あり；

- Zeeman 項 $\propto(n_{i\uparrow}-n_{i\downarrow})$ $\to$ $z$ 軸まわりの回転のもとでのみ不変。

> **【まとめ】**
> 
> $$\begin{cases}h=0\ \to\ SU(2)\ \text{global spin-rotation symmetry}\\ h\ne0\ \to\ U(1)\ \text{global spin-rotation symmetry（along }z\text{-axis）}\end{cases}$$
> 
> $$\overset{\text{equivalent}}{\Longleftrightarrow}\quad \text{canonical ensemble (?)}\ \begin{cases}m=0\\ m\ne0\end{cases}$$
>

## 1.2　粒子–正孔対称性

別の置き換え：

$$
n_{i\uparrow}n_{i\downarrow}=\underbrace{\Big(n_{i\uparrow}-\frac12\Big)\Big(n_{i\downarrow}-\frac12\Big)}_{\text{PHS の議論に便利}}-\frac14+\underbrace{\frac12(n_{i\uparrow}+n_{i\downarrow})}_{\text{吸収先：}\mu},
$$

$$
H=-J\sum_{\langle i,j\rangle,\sigma}\hat c_{i\sigma}^\dagger\hat c_{j\sigma}+U\sum_i\Big(\hat n_{i\uparrow}-\frac12\Big)\Big(\hat n_{i\downarrow}-\frac12\Big)-\mu\sum_i(\hat n_{i\uparrow}+\hat n_{i\downarrow})-h\sum_i(\hat n_{i\uparrow}-\hat n_{i\downarrow}).
$$

これまではハミルトニアンの対称性 $U^\dagger HU=H$（不変）を議論してきた；ここでは 2 つの $\hat H$ をつなぐ対称性 $U^\dagger HU=H'$（変化する）を議論する。

$$
H\psi=E\psi\ \Rightarrow\ U^\dagger HU(U^\dagger\psi)=E(U^\dagger\psi)\ \Rightarrow\ H'\psi'=E\psi' .
$$

$H$ の性質がわかれば $\to$ $H'$ の性質もほぼわかる：一つの系 $H$ の情報から $\xrightarrow{\text{infer}}$ 別の系 $H'$ の情報を得る。

<strong></strong>粒子–正孔変換<strong>（particle-hole symmetry, PHS）.</strong> スピン $\downarrow$ についてのみ入れ替える：

$$
\begin{cases}\hat c_{i\uparrow}\to\hat c_{i\uparrow}\\ \hat c_{i\uparrow}^\dagger\to\hat c_{i\uparrow}^\dagger\end{cases}\qquad \begin{cases}\hat c_{i\downarrow}\to\hat c_{i\downarrow}^\dagger\\ \hat c_{i\downarrow}^\dagger\to\hat c_{i\downarrow}\end{cases}
$$

したがって

1.  $n_{i\downarrow}=\hat c_{i\downarrow}^\dagger\hat c_{i\downarrow}\Rightarrow\hat c_{i\downarrow}\hat c_{i\downarrow}^\dagger=1-\hat c_{i\downarrow}^\dagger\hat c_{i\downarrow}$、すなわち $n_{i\downarrow}-\frac12\Rightarrow\frac12-n_{i\downarrow}$。このとき $U>0\Rightarrow U<0$ となり、$|U|$ は変わらない。

2.  $n_{i\uparrow}+n_{i\downarrow}\Rightarrow n_{i\uparrow}-n_{i\downarrow}+1$、$n_{i\uparrow}-n_{i\downarrow}\Rightarrow n_{i\uparrow}+n_{i\downarrow}-1$：

$$
\sum_i(n_{i\uparrow}+n_{i\downarrow}-1)\Rightarrow\sum_i(n_{i\uparrow}-n_{i\downarrow}),\qquad \sum_i(n_{i\uparrow}-n_{i\downarrow})\Rightarrow\sum_i(n_{i\uparrow}+n_{i\downarrow}-1).
$$

ドーピング $\longleftrightarrow$ スピン偏極。このとき $\mu$ と $h$ の役割が入れ替わり、正準集団では $\delta$ と $m$ が入れ替わることに対応する。

![図 1](/posts/cold-atom-note-6/fig_1.png)

*図中の表記：对应 = 対応*

1.  では、ホッピング項はどうなるか？

$$
\sum_{\langle i,j\rangle}\hat c_{i\downarrow}^\dagger\hat c_{j\downarrow}\ \Rightarrow\ \sum_{\langle i,j\rangle}\hat c_{i\downarrow}\hat c_{j\downarrow}^\dagger=-\sum_{\langle i,j\rangle}\hat c_{j\downarrow}^\dagger\hat c_{i\downarrow},
$$

これは $J$ の符号を反転させることに相当する。

<strong></strong>二部格子<strong>（bipartite lattice）.</strong>

![図 2](/posts/cold-atom-note-6/fig_2.png)

*図中の表記：实心 = 塗りつぶし（黒丸）、空心 = 白抜き（白丸）*

三角格子は二部格子ではない。格子が二部格子であるとすると、隣接サイトはすべてもう一方の副格子に属する。

**修正 PH 変換.** $A$ 副格子はそのままにし、$B_\downarrow$ 副格子には $(-1)$ をつける：こうするとフェルミ粒子の反交換による $(-1)$ 因子が打ち消し合い、これまでの議論に影響しない。このとき $A$、$B$ 副格子は $(i_x,i_y)\to i_x+i_y$ のパリティで決まる（$(0,0)$、$(1,1)$ は $B$；$(1,0)$、$(0,1)$ は $A$）。

$$
\begin{cases}\hat c_{i\downarrow}\to(-1)^{i_x+i_y}\hat c_{i\downarrow}^\dagger\\ \hat c_{i\downarrow}^\dagger\to(-1)^{i_x+i_y}\hat c_{i\downarrow}\end{cases}\ \ (\uparrow\text{ は不変}),\qquad -1=e^{i\pi}\ \Rightarrow\ \hat c_{i\downarrow}\to e^{\pm i\vec Q\cdot\vec R_i}\hat c_{i\downarrow}^\dagger,\quad \vec Q\equiv(\pi,\pi).
$$

**Fourier 変換 —— 運動量空間.** $\hat c_{\vec k\downarrow}\Longrightarrow\hat c^\dagger_{-\vec k+\vec Q,\downarrow}$：

$$
\hat c_{\vec k\downarrow}=\sum_ie^{i\vec k\cdot\vec R_i}\hat c_{i\downarrow}\ \Rightarrow\ \sum_ie^{i\vec k\cdot\vec R_i}e^{-i\vec Q\cdot\vec R_i}\hat c_{i\downarrow}^\dagger=\sum_ie^{-i(-\vec k+\vec Q)\cdot\vec R_i}\hat c_{i\downarrow}^\dagger=\hat c^\dagger_{-\vec k+\vec Q,\downarrow}.
$$

これはスペクトルの反転をもたらす：

$$
-2J(\cos k_x+\cos k_y)\,\hat c_{\vec k\downarrow}^\dagger\hat c_{\vec k\downarrow}\ \Rightarrow\ -2J\big[\cos(k_x+\pi)+\cos(k_y+\pi)\big]\,\hat c_{\vec k+\vec Q\downarrow}\hat c_{\vec k+\vec Q\downarrow}^\dagger.
$$

二部格子 $\Rightarrow$ $\hat c_{\vec k\downarrow}\Rightarrow\hat c^\dagger_{-\vec k+\vec Q,\downarrow}$、$\epsilon(\vec k)=-\epsilon(-\vec k+\vec Q)$。

![図 3](/posts/cold-atom-note-6/fig_3.png)

*図中の表記：对应 = 対応*

$N_\uparrow=N_\downarrow$、$U<0$、$h=0$：BCS（$U<0$ 側で $\mu$ 軸、$\delta$ 軸に沿う）：

$$
\Delta=\sum_k\langle\hat c_{-k\downarrow}\hat c_{k\uparrow}\rangle\ne0\ \ (\propto e^{i\theta}),\qquad \Delta^*=\sum_k\langle\hat c_{k\uparrow}^\dagger\hat c_{-k\downarrow}^\dagger\rangle\ne0\ \ (\propto e^{-i\theta}).
$$

PH 変換を施すと、$U>0$ 側で「BCS」に対応するのは AF 領域である（$h$ 軸、$m$ 軸に沿う。上図参照）。変換後の秩序変数 $\Rightarrow$ **スピン秩序**になる：

$$
e^{i\theta}\sum_k\langle\hat c_{k+Q\downarrow}^\dagger\hat c_{k\uparrow}\rangle,\qquad e^{-i\theta}\sum_k\langle\hat c_{k\uparrow}^\dagger\hat c_{k+Q\downarrow}\rangle .
$$

$e^{i\theta}$ はスピン回転に対応する $\to$ $z$ 軸まわりの回転不変性。

![図 4](/posts/cold-atom-note-6/fig_4.png)

$N_\uparrow=N_\downarrow$ を要求しない場合：

- BCS に対しては：ドーピング $\delta$ は変えられるが、$N_\uparrow=N_\downarrow$、すなわち $m=0$；

- $\Downarrow$ AF に対しては：$\delta=0$ であればよく、$N_\uparrow=N_\downarrow$ の制限はない。

## 2　AF 不安定性と Fermi 面のネスティング

$U<0$：BCS 不安定性 $\Rightarrow$ $U>0$：AF 不安定性？

- BCS：FS があり、$\vec k_F$ と $-\vec k_F$ での励起は $\Delta E\to0$；

- AF：運動量移行 $k\to k+Q$。すべての $k$ について、$k$ と $k+Q$ がともに FS 上にあることが要求される。

無限小の $U$ $\to$ 不安定性が生じる $\to$ 運動エネルギーと競合しない。本質的には FS 上の励起がギャップレスだからである。

運動エネルギーは $-2J(\cos k_x+\cos k_y)$；相互作用のない FS：$-2J(\cos k_x+\cos k_y)=0$ $\to$ $k_x=\pm k_y\pm\pi$（FS）。

![図 5](/posts/cold-atom-note-6/fig_5.png)

> **【Fermi 面のネスティング】**
>
> **Fermi 面のネスティング**（Fermi surface nesting）：$\exists\,Q$ s.t. $\forall\,k\in\text{FS}$、$k+Q\in\text{FS}$。 FS ネスティング $\Rightarrow$ $\vec k\to\vec k+\vec Q$ の移動にかかるエネルギーコストが $\to0$ となり、FS 不安定性が生じる。

ここでは $h=0$、すなわち $\uparrow$、$\downarrow$ の FS は同じである；より一般の $h\ne0$ では、$\uparrow$ と $\downarrow$ それぞれの FS を考える必要がある。

最近接ホッピング $\Rightarrow$ 分散 $\epsilon(k)=-2J(\cos k_x+\cos k_y)$ から $\epsilon(k)=-\epsilon(-k+Q)$ が見てとれる；実はこれは PHS によって決まっている。 **$k$ と $-k+Q$ のモードを同時に励起する $\Rightarrow$ ギャップレス (?)**

一般に、もし $\epsilon(k)=-\epsilon(-k+Q)$、$\forall k$ ならば、次のような粒子–正孔変換のもとで

$$
\underbrace{\sum_k\epsilon(\vec k)\,\hat c_{k}^\dagger\hat c_{k}}_{\text{この情報がわかれば}}\ \longrightarrow\ \underbrace{\sum_k\epsilon(-k+Q)\,\hat c_{-k+Q}^\dagger\hat c_{-k+Q}}_{\text{これらの情報が導ける}},
$$

$$
\text{repulsive }U_0>0\text{ FHM}\ \leftrightarrow\ \text{attractive }-U_0<0\text{ FHM}.
$$

**6.1 節.** 引力相互作用 $\Rightarrow$ フェルミ粒子のペアリング $\Rightarrow$ Cooper 不安定性。ペアリング秩序：

$$
\Delta=\sum_k\langle\hat c_{-k\downarrow}\hat c_{k\uparrow}\rangle\ne0\quad\text{or}\quad\Delta^*=\sum_k\langle\hat c_{k\uparrow}^\dagger\hat c_{-k\downarrow}^\dagger\rangle\ne0 .
$$

![図 6](/posts/cold-atom-note-6/fig_6.png)

**PH 変換後の秩序変数.**

$$
\Delta\to\sum_k\langle\hat c_{k+Q\downarrow}^\dagger\hat c_{k\uparrow}\rangle,\qquad \Delta^*\to\sum_k\langle\hat c_{k\uparrow}^\dagger\hat c_{k+Q\downarrow}\rangle,
$$

すなわち面内スピン秩序 $S^-$、$S^+$ であり、運動量 $Q$ をもつ。非ゼロ運動量をもつスピン秩序 $\to$ **スピン密度波**（spin density wave, SDW）。$Q=(\pi,\pi)$ $\Rightarrow$ $A$、$B$ 副格子で SDW が逆向き $\to$ **反強磁性スピン秩序**。

> **【弱結合不安定性】**
>
> 任意に小さい引力 $U<0$ $\Rightarrow$ ペアリング秩序；$\Downarrow$ 任意に小さい斥力 $U>0$ $\to$ AFM 秩序。

**FS ネスティング.** 粒子–正孔励起 $\hat c_{k\sigma}^\dagger\hat c_{k+Q\sigma'}$ を考える：FS ネスティングによりこの励起はゼロエネルギーとなり、

$$
\begin{cases}\sigma\ne\sigma'\ \to\ \text{spin wave order}\\ \sigma=\sigma'\ \to\ \text{density wave order}\end{cases}
$$

さらに無限小の相互作用だけで不安定性を引き起こせる。

![図 7](/posts/cold-atom-note-6/fig_7.png)

転移温度 $T_c$ の傾向：

1.  弱相互作用領域：$T_c$ は $|U|$ の増大とともに上昇する。相互作用 $|U|$ と熱励起 $k_BT$ の競合として理解できる。

2.  強相互作用領域：$T_c$ は $|U|$ の増大とともに減少する。このときホッピング項が摂動となる。

**例 1** 斥力 $U>0$ をもつ 2 サイト半充填

$$
\underbrace{|\uparrow,\uparrow\rangle;\ |\downarrow,\downarrow\rangle;\ |\uparrow,\downarrow\rangle;\ |\downarrow,\uparrow\rangle}_{J=0\text{ のとき 4 重縮退}};\quad \underbrace{|\uparrow\downarrow,0\rangle,\ |0,\uparrow\downarrow\rangle}_{\text{前者より }U>0\text{ だけ高い励起状態}}
$$

- 電荷移動にギャップがある：$|\uparrow,\downarrow\rangle\Rightarrow|0,\uparrow\downarrow\rangle$ でエネルギーは $+U$：Mott 絶縁体状態。

- 弱いホッピング：$|\uparrow,\downarrow\rangle$、$|\downarrow,\uparrow\rangle$ は 2 次摂動 $\propto-J^2/U$ によってエネルギーが下がる（**超交換**（superexchange））。これは AFM に対応するので、AFM が有利となる。

$$
\Delta E=\sum\frac{|\langle n'|\Delta H|n\rangle|^2}{E_n-E_{n'}} .
$$

## 2.1　多サイトの場合

超交換の 2 次摂動を考える：

$$
H_{\text{eff}}=-\frac{J^2}U\sum_{\langle i,j\rangle,ss'}\big(\hat c_{is}^\dagger\hat c_{js}\hat c_{js'}^\dagger\hat c_{is'}+\text{h.c.}\big).
$$

次の関係

$$
\sum_{ss'}\hat c_{is}^\dagger\hat c_{js'}^\dagger\hat c_{is'}\hat c_{js}=-2\vec S_i\cdot\vec S_j-\frac12n_in_j ,
$$

から

$$
H_{\text{eff}}=J_{\text{ex}}\sum_{\langle i,j\rangle}\vec S_i\cdot\vec S_j,\qquad J_{\text{ex}}=\frac{4J^2}U>0\quad\text{（因子 4：可能な経路の総数）}.
$$

![図 8](/posts/cold-atom-note-6/fig_8.png)

$J_{\text{ex}}>0\Rightarrow$ AFM が有利。$\Delta E\sim J_{\text{ex}}=\dfrac{4J^2}U\approx k_BT_c$ なので、$T_c$ は $U$ の増大とともに減少する。

**(3) 中間温度 $T$ 領域.** Mott 絶縁体：$T\lesssim U$；AFM：$U\gg J$。系はすでに絶縁体になっているが、スピン秩序はまだ形成されていない。

**引力相互作用.** 同様の超交換があり、同様の中間領域もある：ペアリング／電荷ギャップはすでに形成されているが、秩序はまだ形成されていない。

![図 9](/posts/cold-atom-note-6/fig_9.png)

## 3　$SO(4)$ 対称性

全スピン演算子：

$$
\hat{\vec S}=\frac12\sum_i\begin{pmatrix}\hat c_{i\uparrow}^\dagger&\hat c_{i\downarrow}^\dagger\end{pmatrix}\vec\sigma\begin{pmatrix}\hat c_{i\uparrow}\\ \hat c_{i\downarrow}\end{pmatrix}.
$$

PH 変換を施す：

$$
\begin{aligned}
\hat S^x\to\hat L^x&=\frac12\sum_i(-1)^{i_x+i_y}\big(\hat c_{i\uparrow}^\dagger\hat c_{i\downarrow}^\dagger+\hat c_{i\downarrow}\hat c_{i\uparrow}\big),\\
\hat S^y\to\hat L^y&=\frac i2\sum_i(-1)^{i_x+i_y}\big(\hat c_{i\uparrow}^\dagger\hat c_{i\downarrow}^\dagger-\hat c_{i\downarrow}\hat c_{i\uparrow}\big),\\
\hat S^z\to\hat L^z&=\frac12\Big(\sum_i(\hat c_{i\uparrow}^\dagger\hat c_{i\uparrow}+\hat c_{i\downarrow}^\dagger\hat c_{i\downarrow})-N_s\Big).
\end{aligned}
$$

- $\mu=0$ の FHM：$[H,\vec L]=0$、$\vec L$ 角運動量が保存 $\to$ $SU(2)$ 回転対称性；

- すでに示したように、$h=0$ の FHM では $[H,\vec S]=0$、$\vec S$ 全スピンが保存 $\to$ $SU(2)$ 対称性。

> **【両者を合わせると：$\mu=h=0$】**
>
> $SU(2)\times SU(2)$ 対称性。$S_z+L_z=N_\uparrow-N_s/2$；与えられた $N_s$ に対して $S_z+L_z=n/2$、$n\in\mathbb Z$：すべての表現が許されるわけではない
> 
> $$\Rightarrow\ SU(2)\times SU(2)/\mathbb Z_2\sim SO(4)\ \to\ \text{enlarged symmetry at }\mu=h=0 .$$
>

斥力 FHM、$\mu=0$、$h\ne0$ $\to$ $U(1)$ の縮退空間（$z$ 軸まわりの回転で不変）。 2D：有限 $T$ での **KT 転移**（Kosterlitz–Thouless transition） $\to$ 面内 AFM。これは渦と呼ばれる $U(1)$ 秩序変数のトポロジカル欠陥の増殖によって引き起こされる。

$\mu=h=0$ のとき、$U(1)$ 多様体 $\Rightarrow S^2$：

![図 10](/posts/cold-atom-note-6/fig_10.png)

$S^2$ は 2D でトポロジカル欠陥を許さない $\Rightarrow$ 有限 $T$ での KT 転移はない。

引力 FHM については、PH 変換を施せばよい：AFM 秩序 $\to$ ペアリング秩序となり、同様に転移は $T\to0$。

**これまでに議論したのは：**

1.  $\mu=0$ の斥力 FHM（$\delta=0$、ちょうど半充填）；

2.  $h=0$ の引力 FHM（$m=0$、偏極がちょうどつり合っている）；

および、さまざまな $U$–$T$ における相（上の AF / BCS 対応図と相図を参照）。

**難しい問題.**

- 半充填から離れた斥力 FHM（$\delta\ne0$）（$\mu\ne0$）：(1) $n\gtrsim1$ または $n\lesssim1$；(2) $n\ll1$。ここで $n=\dfrac{N_\uparrow+N_\downarrow}{N_s}$。

- $\Downarrow$ PH 変換：半充填から離れた引力 FHM（$m\ne0$）（$h\ne0$）：(1) 小さなスピン不均衡；(2) ほぼ完全なスピン偏極。

$\to$ d 波の高 $T_c$ 超伝導；強磁性。

## 4　熱化とエンタングルメント

閉じた多体量子系 $\to$ 熱平衡：情報（$T$、$\mu$ など）$\to$ 平衡に達すると消去される； しかしユニタリー時間発展 $\to$ 情報を消去できない $\to$ **パラドックス**。 $\Rightarrow$ 大域的ではなく、局所的な観測量に注目すべきである。

- 古典的な熱化：**エルゴード仮説**（ergodicity hypothesis）（長時間発展の後、各微視的状態が等確率になる）；

- 量子的な熱化：**固有状態熱化仮説**（eigenstate thermalization hypothesis, ETH）。

> **【ETH】**
> 
> $$\langle\alpha|\hat O|\alpha\rangle=\langle\rho_{\text{mc}}(E_\alpha)\hat O\rangle .$$
>

$(\delta E)^2=\langle\Psi_0|H^2|\Psi_0\rangle-(\langle\Psi_0|H|\Psi_0\rangle)^2$ が無視できる初期状態、すなわちすべての状態 $|\alpha\rangle$（$|\Psi_0\rangle=\sum_\alpha a_\alpha|\alpha\rangle$）について $E_\alpha\approx E=\langle\Psi_0|H|\Psi_0\rangle$ となる場合を考える。$\langle\alpha|\hat O|\alpha\rangle=\langle\rho_{\text{mc}}(E_\alpha)\hat O\rangle$ が成り立てば、

$$
\langle\hat O\rangle_\infty=\langle\rho_{\text{mc}}(E)\hat O\rangle\sum_\alpha|a_\alpha|^2=\langle\rho_{\text{mc}}(E)\hat O\rangle ,
$$

となり、系全体が純粋状態にあるのか熱平衡状態にあるのかを区別できない。

**より強い ETH.** $\forall\,|\alpha\rangle$（系全体の多体純粋状態）に対して $\rho_A^\alpha=\operatorname{Tr}_B|\alpha\rangle\langle\alpha|$ とすると、$\exists\,\rho_{\text{eq}}(T)$（系全体の熱平衡密度行列）であって、次を満たすものがある：

$$
\rho_A^{\text{eq}}=\operatorname{Tr}_B\rho_{\text{eq}}(T)\quad\&\quad\rho_A^\alpha=\rho_A^{\text{eq}} .
$$

$T$ と $|\alpha\rangle$ の関係：$E_\alpha=\langle\rho_{\text{eq}}(T)\hat H\rangle$。系全体の任意の多体純粋状態 $|\alpha\rangle$ について、$B$ を熱浴とみなすことができ、熱的に見える。

<strong></strong>エンタングルメント・エントロピー<strong>（entanglement entropy）.</strong> 上記のより強い ETH $\Rightarrow$ エンタングルメント・エントロピーの体積則。 熱力学的エントロピー：示量変数 $\Rightarrow$ 体積に比例する（$\rho_A^{\text{eq}}$ から求める：$\rho_A^{\text{eq}}=\operatorname{Tr}_B\rho_{\text{eq}}(T)$、$\rho_{\text{eq}}(T)=\frac1Ze^{-\hat H/k_BT}$）。 （strong ETH $\Leftrightarrow\rho_A^{\text{eq}}=\rho_A^\alpha$）なので、エンタングルメント・エントロピーについて $|\alpha\rangle\propto$ 体積、つまり体積則が成り立つ。ETH の帰結：多体純粋状態のエンタングルメント・エントロピーは $\propto V$。 ETH は多くの模型の数値計算である程度検証されている。

## 4.1　ETH が破れる場合

1.  厳密に可積分な系（特定の相互作用やポテンシャルからずれると不安定）；

2.  **多体局在**（many-body localization, MBL）（小さな摂動に対して安定）。

![図 11](/posts/cold-atom-note-6/fig_11.png)

**ETH の破れの特徴.**

1.  観測量–エネルギー関係。ETH によれば：$\langle\hat O\rangle_\alpha=\langle\alpha|\hat O|\alpha\rangle=\langle\rho_{\text{mc}}(E_\alpha)\hat O\rangle$。$\langle\hat O\rangle(E)$ の関係が不連続なら、ETH は破れている。

2.  初期の局所情報。ETH：初期状態の情報は $\xrightarrow{\text{thermalize}}$ 系全体にかき混ぜられ、局所観測量では観測できなくなる。十分長い時間の後も情報が保たれていれば $\to$ MBL（ETH の破れ）。

3.  エンタングルメント・エントロピー。ETH：体積則（$\rho_A^\alpha=\rho_A^{\text{eq}}$ であり、$\rho_A^{\text{eq}}$ は熱的状態なので $S\propto V$）；MBL：面積則（$S\propto$ 面積（界面））。

## 4.2　MBL 模型

**(1) フェルミ粒子模型**：隣接相互作用をもつ乱れたポテンシャル、

$$
\hat H=\underbrace{-J\sum_i(\hat c_{i}^\dagger\hat c_{i+1}+\text{h.c.})}_{\text{adjacent hopping}}+\underbrace{V\sum_i\hat n_i\hat n_{i+1}}_{\text{adjacent interaction}}+\underbrace{\sum_i\epsilon_i\hat n_i}_{\text{random potential}},\qquad \epsilon_i\in[-W,W].
$$

**(2) スピン模型**：ランダム Zeeman 場中の Heisenberg 模型、

$$
H=J_\perp\sum_i(\sigma_i^x\sigma_{i+1}^x+\sigma_i^y\sigma_{i+1}^y)+J_z\sum_i\sigma_i^z\sigma_{i+1}^z+\sum_ih_i\sigma_i^z,\qquad h_i\in\Big[-\frac W2,\frac W2\Big],
$$

$J_\perp$、$J_z$ は結合の強さである。

\(1\) $\Leftrightarrow$ (2)：**Jordan–Wigner 変換**（Jordan–Wigner transformation）：

$$
\begin{cases}\sigma_i^+=\frac12(\sigma_i^x+i\sigma_i^y)=e^{-i\pi\sum_{j=1}^{i-1}c_j^\dagger c_j}\,c_i^\dagger\\[2pt] \sigma_i^-=\frac12(\sigma_i^x-i\sigma_i^y)=e^{i\pi\sum_{j=1}^{i-1}c_j^\dagger c_j}\,c_i\\[2pt] \sigma_i^z=2c_i^\dagger c_i-1\end{cases}
$$

フェルミ演算子の前の符号因子がフェルミ統計を保証する。したがって 2 つの模型は同一の相図をもつ：

![図 12](/posts/cold-atom-note-6/fig_12.png)

## 参考文献

1.  翟荟. 冷原子物理（课程）. 清华大学高等研究院, 2021 年秋季学期.

2.  Hui Zhai. *Ultracold Atomic Physics*. Cambridge University Press, 2021.
