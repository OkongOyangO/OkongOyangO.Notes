---
title: "🤭冷却原子物理ノート(5)｜Bose-Hubbard 模型"
date: 2021-12-14T15:07:02+08:00
draft: false
math: true
tags: ["Cold Atoms", "AMO Physics", "Condensed Matter", "Handwritten Notes"]
categories: ["Physics Notes"]
---

翟荟先生の冷却原子物理の講義ノートを引き続き更新する。今回はノートの第5部：Hubbard 模型のうちの Bose-Hubbard 模型である。

<!--more-->

Hubbard 模型では、on-site repulsion（オンサイト斥力）U、hopping intensity（ホッピング強度）J & chemical potential（化学ポテンシャル）$\mu$ の違いに応じて、古典的な相とは異なる豊かな exotic quantum phase（エキゾチックな量子相）が現れる。例えば Mott Insulator (MI) 状態、Superfluidity (SF) 状態、Antiferromagnetic spin order (AFM) などである。

本章の内容は主に：Bose-Hubbard Model (BHM) のハミルトニアン、2 つの極限における Mott Insulator (MI) 状態と Superfluidity (SF) 状態、BHM の phase diagram（相図）、そして量子相転移の臨界点（Quantum Critical Point、すなわち QCP）近傍における系の臨界的性質である。

期末が近いので授業中に寝るわけにもいかず、ノートの記憶が飛んでいる箇所もだんだん減ってきた。がんばろう！

前の4つの part はこちら～

交流に興味のある方、あるいは**私を引っ張ってくれる強者（dl）の皆さま**、ぜひご教示を！！！

[冷却原子物理ノート(1)｜単一原子のスペクトル & 二体問題]({{< relref "/posts/Cold-Atom-Note-1.md" >}})

[冷却原子物理ノート(2)｜相互作用するボース粒子系]({{< relref "/posts/Cold-Atom-Note-2.md" >}})

[冷却原子物理ノート(3)｜相互作用するフェルミ粒子系]({{< relref "/posts/Cold-Atom-Note-3.md" >}})

[冷却原子物理ノート(4)｜光格子とトポロジカル絶縁体]({{< relref "/posts/Cold-Atom-Note-4.md" >}})

**手書き原稿（PDF）：**[coldatom_05_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/coldatom_05/coldatom_05_handwritten.pdf)

**LaTeX 組版版（PDF）：**[coldatom_05_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/coldatom_05/coldatom_05_latex.pdf)

> 原文は知乎（中国語）に掲載：<https://zhuanlan.zhihu.com/p/445129992>

---

## 1　Hubbard 模型（Chap. 8）

**Hubbard 模型**（Hubbard model）には Bose と Fermi の 2 種類がある。これまではいずれも interaction を考えていなかった（QP、準粒子）：

$$
\text{Bose：}\ H=-J\sum_{\langle i,j\rangle}\hat b_i^\dagger\hat b_j,\qquad \text{Fermi：}\ H=-J\sum_{\langle i,j\rangle}\hat c_i^\dagger\hat c_j
$$

（localized Wannier function をとって long-range hopping を避ける。）同時に相互作用は $U\ll E_g$ であり、相互作用によって他の band へ顕著に励起されることはない（single band model を考えればよい）。

> **【Bose / Fermi Hubbard 模型】**
> 
> $$\text{Bose：}\ H=-J\sum_{\langle i,j\rangle}\hat b_i^\dagger\hat b_j+\frac U2\sum_i\hat n_i(\hat n_i-1)-\mu\sum_i\hat n_i$$
> 
> $$\text{Fermi：}\ H=-J\sum_{\langle i,j\rangle,\sigma}\hat c_{i\sigma}^\dagger\hat c_{j\sigma}+U\sum_i n_{i\uparrow}n_{i\downarrow}-\mu\sum_{i\sigma}n_{i\sigma}$$
>
> 相互作用項はいずれも onsite である。
>

**BHM：3 つの energy scale $\Rightarrow$ 2 つの parameter.** $U>0$：

![図 1](/posts/cold-atom-note-5/fig_1.png)

2 つの極限で基底状態は異なる：

1.  相互作用なし（$U\to0$）：準運動量 $=0$ への BEC、

$$
\hat b_{k=0}^\dagger=\frac1{\sqrt{N_s}}\sum_i\hat b_i^\dagger\,\big(e^{ikR_i}=1\big),\qquad (\hat b_{k=0}^\dagger)^N|0\rangle\ \text{：BEC}.
$$

低エネルギーでは 2 次の分散である。

2.  ある程度の相互作用がある（$U>0$）：低エネルギー側はまず線形分散となり、$\Delta\approx\dfrac{\hbar^2}{m\xi^2}$、$\xi$ は**回復長**（healing length）で、折れ曲がりの位置は $k\sim1/\xi$。

3.  $J=0$、相互作用が支配的：

$$
H=\sum_i\Big(\frac U2n_i(n_i-1)-\mu n_i\Big)=\frac U2\sum_i\Big(n_i^2-2\Big(\frac\mu U+\frac12\Big)n_i\Big)
         =\sum_i\frac U2\Big(n_i-\Big(\frac\mu U+\frac12\Big)\Big)^2+\text{const}.
$$

$n_i$ は $\frac\mu U+\frac12$ に最も近い整数をとる：$n_i=[\mu/U]+1$。

![図 2](/posts/cold-atom-note-5/fig_2.png)

*図中の表記：二次型 = 二次形式、线性 = 線形*

## 2　Bose-Hubbard 模型（2021-12-06）

$$
\hat H=-J\sum_{\langle i,j\rangle}\hat b_i^\dagger\hat b_j+\frac U2\sum_in_i(n_i-1)-\mu\sum_in_i\qquad\text{（}\mu\text{ の項が粒子数を制御する）}.
$$

3 つの量 $J,U,\mu$ $\to$ 2 つのパラメータ。

## 2.1　第 1 の極限（$U\to0$）

1 粒子基底状態：運動量 0。すべての粒子がこの状態にある：

$$
\frac1{\sqrt{N!}}\Big(\frac1{\sqrt{N_s}}\sum_i\hat b_i^\dagger\Big)^N|0\rangle .
$$

**例 1** 3-site, 2 boson

$$
\frac1{\sqrt{2!}}\Big(\frac{\hat b_1^\dagger+\hat b_2^\dagger+\hat b_3^\dagger}{\sqrt3}\Big)^2|0\rangle,
$$

さまざまな occupation（占有）$\hat b_i^\dagger\hat b_j^\dagger$ が存在する：

![図 3](/posts/cold-atom-note-5/fig_3.png)

各 site 上の占有数を調べる：

$$
P[n_i]\ \xrightarrow{N\to\infty}\ \text{Poisson distribution}\ \ e^{-\bar n}\frac{\bar n^{n_i}}{n_i!}.
$$

1.  $\langle\delta n_i^2\rangle\sim\bar n$：**粒子数ゆらぎ**（particle number fluctuation）。（Review：**phase coherence**（位相コヒーレンス）；phase と particle number は共役。）

2.  **非対角長距離秩序**（off-diagonal long-range order, ODLRO）：$\langle\hat b_i^\dagger\hat b_j\rangle\to$ この固有値 $C$ が存在し、$N\to\infty$ でも 0 にならない。

3.  Spectrum（gapless）：

$$
H=\sum_k-2J(\cos k_x+\cdots)\,\hat b_k^\dagger\hat b_k ,
$$

0 のまわりで展開してもやはり二次形式であり、これは 1 粒子状態である。

ある程度の interaction があると線形分散の領域が現れる。低エネルギー状態から離れると二次形式に戻る（上図 (2) 参照）。

- $\xi$：healing length。$\xi$ は interaction とも BEC とも関係がある。そうでなければ線形分散は存在せず、超流動もない。

- $\xi$ & $\Delta$ を define できる：特性長 & 特性エネルギー（このときある程度の $U$ があり、$U\to0$）。

## 2.2　第 2 の極限（$J\to0$）

このときすべての site は decouple するので、site index を省略する：$H=\frac U2n(n-1)-\mu n$。二次形式なので平方完成する：

$$
H=\frac U2\Big[n-\Big(\frac\mu U+\frac12\Big)\Big]^2+\text{const}.
$$

$H$ を最小にする：$n=[\mu/U]+1$（$n$ は物理的に整数であることを考慮）。このとき

$$
{}|\psi\rangle=\prod_i(\hat b_i^\dagger)^{n_i}|0\rangle .
$$

この 2 つの wave function について、$J\to0$ のとき：

1.  粒子数ゆらぎがなく（no particle \# fluctuation）、異なる site 間に phase coherence がない；

2.  no ODLRO、すなわち $\langle\hat b_i^\dagger\hat b_j\rangle\to0$：各 site の粒子数が確定しているので、$\hat b_i|\cdot\rangle$ と $\hat b_j|\cdot\rangle$ は直交するからである。

以上は $J=0$ の議論である。$J\ne0$ ならば $|\psi\rangle=\prod_i(\hat b_i^\dagger)^{n_i}|0\rangle+(\cdots)$ となり、このとき

![図 4](/posts/cold-atom-note-5/fig_4.png)

*図中の表記：展宽 = 広がり、对应特征长度 = 特性長に対応*

## 2.3　励起スペクトル

同様に excitation spectrum を議論しよう：particle excitation / hole excitation（粒子を加える / 取り除く；Review：Fermi BCS）。

**Particle excitation**（$n_0\to n_0+1$）：

$$
\Delta E=\Big[\frac U2(n_0+1)n_0-\mu(n_0+1)\Big]-\big(n_0+1\to n_0\big)=Un_0-\mu=U\Big(n_0-\frac\mu U\Big)>0,
$$

なぜなら $n_0=[\mu/U]+1$ だからである。

**Hole excitation**（同様に）：

$$
\Delta E=\mu+U-Un_0=U\Big[\frac\mu U+1-n_0\Big]>0
$$

（$n_0$ 状態はたしかに基底状態である）。

![図 5](/posts/cold-atom-note-5/fig_5.png)

*図中の表記：实线： = 実線：、虚线： = 破線：、主导 = 支配的*

整数点：$H=\frac U2\big[n-(\frac\mu U+\frac12)\big]^2$ であるから、$\frac\mu U+\frac12$ が半整数に近いところでは、$n=\frac\mu U+1$ と $n=\frac\mu U$ が縮退する（gap が閉じる）。

## 3　量子相転移

**量子相転移**（quantum phase transition）（Review：Haldane model）。

1.  **Temperature.** 基底状態（$T=0$）で、他のパラメータによって駆動される。thermal phase transition（$T$ 駆動、有限 $T$）と対比せよ。

2.  **Phase.** 熱力学極限 $N\to\infty$、$V\to\infty$（$n$ 固定）で議論する。このときにのみ singularity（特異性）が現れる。何らかの「universal quantity（普遍量）」によって定義される。e.g. order parameter、e.g. topological invariant。

3.  <strong></strong>量子臨界点<strong>（quantum critical point, QCP）.</strong>

**Q：熱力学第三法則によれば $T=0$ K には到達できないのに、なぜ $T=0$ K で定義するのか？** A：$T=0$ K でのみ QCP が存在するからである。

![図 6](/posts/cold-atom-note-5/fig_6.png)

*図中の表記：填满能带导致 = 満ちたバンドによる、相互作用导致 = 相互作用による*

superfluid と Mott insulator の両側に length scale $\xi_\pm$ と energy scale $\Delta_\pm$ があることがわかる：

![図 7](/posts/cold-atom-note-5/fig_7.png)

QCP に近づくと、energy scale $\to0$、length scale $\to\infty$ となることがわかる（$\Delta_\pm$、$\xi_\pm$ の物理的意味は異なるが）。

> **【臨界指数】**
>
> さらに重要なことに、$g_c$ の近傍では
> 
> $$\Delta_\pm\sim|g-g_c|^{z\nu},\qquad \xi_\pm^{-1}\sim|g-g_c|^{\nu},$$
>
> $\nu$、$z$ は**臨界指数**（critical exponent）である。一般に $z=2$ または $z=1$。 具体的には、$\Delta_\pm$ の前の係数 $\alpha_\pm$ は異なってよいが、指数 $\nu$ は同じである。
>

$z=2$ のとき $\Delta\sim1/\xi^2$：非相対論的；$z=1$：相対論的な場合。

<strong>Q：なぜ critical exponent は細部によらず、</strong>普遍性<strong>（universality）をもつのか？</strong> $g\to g_c$ のとき $\xi\to\infty$ となり、このとき特性長は観測できる「最小」の範囲を表すので、微視的な細部（e.g. lattice の形）はもはや重要でなくなる。

QCP の存在が特性長の発散を enforce する。有限温度では、低エネルギー物理の普遍性がありうるし、その feature はごく少数の parameter で capture される。

![図 8](/posts/cold-atom-note-5/fig_8.png)

*図中の表記：控制 = 制御*

Quantum critical regime（量子臨界領域）：low energy physics に universality が現れる。$\Delta_\pm$ のような energy scale によって決まる theory は存在せず、まったく新しい low-E theory がある。e.g. energy scale がない、e.g. スケール変換のもとで不変……

**Review.** Scattering phase shift $\delta_l$：few-body の low-E physics の universality；QCP：many-body の low-E physics の universality。

## 4　Bose-Hubbard 模型の 2 つの相（2021-12-08）

![図 9](/posts/cold-atom-note-5/fig_9.png)

## 4.1　$J\to0$：Mott 絶縁体

$n_0$：GS（基底状態）で各格子点に置かれる boson の数。

![図 10](/posts/cold-atom-note-5/fig_10.png)

*図中の表記：虚线： = 破線：、实线： = 実線：*

$$
\text{particle：}\ \Delta E=Un_0-\mu\ge0,\qquad \text{hole：}\ \Delta E=\mu+U-Un_0\ge0 .
$$

以上は $J=0$ の結果である。$J\to0$（小さいがゼロでない）ならば、新しく加えた粒子は hopping できる。Hopping はエネルギーを下げるが、これは off-diagonal term が生じたことに帰着でき、degenerate perturbation theory（縮退摂動論）で理解できる：

$$
\begin{pmatrix}0&1\\1&0\end{pmatrix}\ \to\ \begin{pmatrix}1&\\&-1\end{pmatrix}.
$$

このとき particle excitation は（ゼロでない $J$ を考慮して）：

$$
\Delta E=Un_0-\mu-J(n_0+1).
$$

$n_0+1$ は $\hat b^\dagger|n\rangle=\sqrt{n+1}\,|n+1\rangle$、$\hat b|n\rangle=\sqrt n\,|n-1\rangle$ に由来する（**ボース増強因子**（boson enhancement factor））。1 回の hopping：

$$
\hat b_{i+1}^\dagger\hat b_i\,|\dots,\underbrace{n_0+1}_{(i)},\underbrace{n_0}_{(i+1)},\dots\rangle\ \to\ \text{yield}\ \sqrt{n_0+1}\times\sqrt{n_0+1}.
$$

同様に、hole excitation：

$$
\Delta E=\mu+U-Un_0-Jn_0 .
$$

particle / hole excitation のどちらか一方が 0 になれば、charge gap $\to0$。

## 4.2　相図

![図 11](/posts/cold-atom-note-5/fig_11.png)

*図中の表記：尖端： = 先端：、纵轴整数点： = 縦軸の整数点：、本身 = それ自身*

上に行くほど $n_0$ は大きくなり、$J$ によって gap $\to0$ となるのに必要な値は小さくなる。横軸は $J/U$ であり、前の $U/J$ とは逆になっている。

## 4.3　平均場理論

以上は MI 状態の上での摂動であった。SF 状態から出発して MF 理論を用いることもできる。**平均場理論**（mean field theory）：

$$
\begin{aligned}
-J\hat b_i^\dagger\hat b_j&=-J\langle\hat b_i^\dagger\rangle\hat b_j-J\hat b_i^\dagger\langle\hat b_j\rangle+\big(\underbrace{-J\hat b_i^\dagger\hat b_j+J\langle\hat b_i^\dagger\rangle\hat b_j+J\hat b_i^\dagger\langle\hat b_j\rangle}_{\text{仮定：}\langle\hat b_i^\dagger\hat b_j\rangle\approx\langle\hat b_i^\dagger\rangle\langle\hat b_j\rangle}\big)\\
&\approx-J\langle\hat b_i^\dagger\rangle\hat b_j-J\hat b_i^\dagger\langle\hat b_j\rangle+J\langle\hat b_i^\dagger\rangle\langle\hat b_j\rangle .
\end{aligned}
$$

order parameter $\phi=zJ\langle\hat b_i\rangle$（$z$ は配位数）を導入すると

> **【平均場ハミルトニアン】**
> 
> $$H_{\text{MF}}=\sum_i\Big\{-\phi\,\hat b_i^\dagger-\phi^*\hat b_i+\frac U2n_i(n_i-1)-\mu n_i+\frac{|\phi|^2}{zJ}\Big\}.$$
>

$\hat b_i^\dagger\hat b_j$：実空間での hopping $\to$ 各 site の粒子数が不確定 $\to$ 実空間での particle \# fluctuation $\to$ 異なる格子点間の phase coherence。

$\phi=zJ\langle\psi|\hat b_i|\psi\rangle$ は particle \# fluctuation を反映している。 $|\psi\rangle=|\dots0\dots1\dots\rangle$（site $i$、site $j$）ならば必ず $\phi=0$ である。異なる可能性が重ね合わさっている場合を除いては：

$$
\begin{aligned}|\psi\rangle=\ &|\dots0\dots1\dots\rangle\\ +\ &|\dots1\dots1\dots\rangle\\ +\ &|\dots0\dots0\dots\rangle,\end{aligned}
$$

これ自体が異なる粒子数状態のゆらぎをもっている。

**Why MF?** BCS と比べてみよう：

$$
\frac gV\sum_{k,k'}c_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger c_{-k'\downarrow}c_{k'\uparrow}=\frac gV\Big(\sum_kc_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger\Big)\Big(\sum_{k'}c_{-k'\downarrow}c_{k'\uparrow}\Big),
$$

ここで order parameter $\Delta=\langle\psi|\sum_kc_{-k\downarrow}c_{k\uparrow}|\psi\rangle$ は、momentum space における Cooper pair の particle \# fluctuation を反映している。

> **【Summary：Particle \# Fluctuation Matters!】**
>
> それは異なる site 間の phase coherence に影響するからである：$\hat b_i^\dagger\hat b_j$ 実空間での hopping $\to$ 各 site の粒子数が不確定 $\to$ 実空間での particle \# fluctuation $\to$ 異なる格子点間の phase coherence。
>
> SF；BCS。
>
> Order parameter；$\phi=zJ\langle\psi|\hat b_i|\psi\rangle$；$\Delta=\langle\psi|\sum_kc_{-k\downarrow}c_{k\uparrow}|\psi\rangle$。
>
> 意味；実空間での particle \# fluctuation；運動量空間での Cooper pair 数の fluctuation。

BCS の MF 法と同様に、$\Delta$ は自己無撞着方程式から得られ（$\langle\cdots\rangle$ を含むため）$\to$ gap equation に至る。同様に、$\phi$ にも自己無撞着方程式がある。

## 5　平均場の解法と相転移点

$$
H_{\text{MF}}=\sum_i\Big\{-\phi\,\hat b_i^\dagger-\phi^*\hat b_i+\frac U2n_i(n_i-1)-\mu n_i+\frac{|\phi|^2}{zJ}\Big\}
$$

これは二次形式ではないので、BCS のように直接 $\to$ diagonalize とはいかない。数値的に解くしかない $\to$ 反復 $\to$ $\phi_i\cong\phi_{i+1}$。

- $\phi=0$：Mott insulator に戻る、$H_{\text{MF}}=\sum_i\frac U2n_i(n_i-1)-\mu n_i$；

- $\phi\ne0$：particle \# fluctuation がある。

SF はまず BEC である $\to$ $k=0$（基底状態）に macro occupation（巨視的占有）がある：

$$
\frac{N_0}N=\frac1N\langle\hat b_{k=0}^\dagger\hat b_{k=0}\rangle,\qquad \hat b_{k=0}^\dagger=\frac1{\sqrt{N_s}}\sum_i\hat b_i^\dagger\quad(N_s\text{：site \#}),
$$

$$
\frac{N_0}N=\frac1{NN_s}\sum_{ij}\langle\hat b_i^\dagger\hat b_j\rangle=\frac{|\phi|^2}n .
$$

![図 12](/posts/cold-atom-note-5/fig_12.png)

*図中の表記：减少）： = 減少）：、减少 = 減少*

## 5.1　相転移点を求める

数値計算 $\to$ 反復によって $\phi\to0$ となる点を探す。2nd order phase transition（二次相転移）を仮定する：

![図 13](/posts/cold-atom-note-5/fig_13.png)

2nd order：order parameter が自然な small parameter になる $\to$ perturbation theory（摂動論）。

$\phi$ が小さいとき、エネルギーは（Mott insulator $\phi=0$ の $|n_0\rangle$ を 0 次とし、$-\phi\hat b_i^\dagger-\phi^*\hat b_i$ を摂動とする）：

$$
\mathcal E(\phi)=\mathcal E_0-\frac{\langle n_0|\hat b|n_0+1\rangle\langle n_0+1|\hat b^\dagger|n_0\rangle}{E(n_0+1)-E(n_0)}|\phi|^2-\frac{\langle n_0|\hat b^\dagger|n_0-1\rangle\langle n_0-1|\hat b|n_0\rangle}{E(n_0-1)-E(n_0)}|\phi|^2+\frac{|\phi|^2}{zJ}+O(|\phi|^4).
$$

> **【Landau 展開】**
>
> したがって
> 
> $$\mathcal E(\phi)=\mathcal E_0-\Big(\frac{n_0+1}{n_0U-\mu}+\frac{n_0}{\mu+U-Un_0}-\frac1{zJ}\Big)|\phi|^2+b|\phi|^4\equiv\mathcal E_0+a|\phi|^2+b|\phi|^4\qquad(b>0).$$
>

![図 14](/posts/cold-atom-note-5/fig_14.png)

**Landau の二次相転移理論**（Landau’s 2nd order phase transition theory）。相転移点：

$$
a=0\iff\frac{n_0+1}{n_0U-\mu}+\frac{n_0}{\mu+U-Un_0}-\frac1{zJ}=0 .
$$

**そして orderless $\to$ ordering の相転移は、orderless 側（MI 状態）の susceptibility（感受率）によって決まる。**

## 5.2　有効作用と emergent Lorentz symmetry

$\mathcal E(\phi)$ はそのまま $\mathcal E_{\min}$ をとればよいように見えるが、phase transition point の近傍では $\phi$ は実際には fluctuation をもつ。そこで $\phi=\text{const}\to\phi=\phi(\vec x,t)$（場）とし、energy $\mathcal E(\phi)\to$ action $S[\phi^*,\phi]$：

$$
S[\phi^*,\phi]=\int_0^\beta d\tau\int d^3\mathbf r\,\big[u\,\phi^*\partial_\tau\phi+v|\partial_\tau\phi|^2+w|\nabla\phi|^2-a|\phi|^2+b|\phi|^4+\dots\big].
$$

有効作用が gauge symmetry（$\phi\to\phi e^{i\theta(\tau)}$、同時に $\mu\to\mu+i\partial_\tau\theta$）を満たすことを要求すると、次が導かれる：

$$
\frac{\partial a}{\partial\mu}-u=0,\qquad u=\frac{n_0+1}{(n_0U-\mu)^2}-\frac{n_0}{(\mu-U(n_0-1))^2}.
$$

particle-hole symmetric point（$n_0U-\mu=\mu-U(n_0-1)$）の近傍では $u=0$ となり、時間の二階微分項が支配的になる：

$$
S[\phi^*,\phi]=\int_0^\beta d\tau\int d^3\mathbf r\,\big[v|\partial_\tau\phi|^2+w|\nabla\phi|^2-a|\phi|^2+b|\phi|^4+\dots\big];
$$

さらに $\tau\to\tau/\sqrt v$、$\mathbf r\to\mathbf r/\sqrt w$ とスケールし直すと：

$$
S[\phi^*,\phi]=\int_0^\beta d\tau\int d^3\mathbf r\,\big[|\partial_\tau\phi|^2+|\nabla\phi|^2-a|\phi|^2+b|\phi|^4+\dots\big],
$$

これは Lorentz symmetry（$z=1$）をもち、もとの非相対論的 Hamiltonian よりも高い対称性をもつ：**emergent Lorentz symmetry**（創発的ローレンツ対称性）。

**Review：状態と Hamiltonian の対称性.**

- 一般に GS は $\hat H$ と同じ対称性をもつ。一般に ES（励起状態）は $\hat H$ より対称性が低い。

- 多体系では、GS が $\hat H$ より対称性が低いことがある：**自発的対称性の破れ**（spontaneous symmetry breaking）；

- しかし特殊な場合には、GS が $\hat H$ より高い対称性をもつ $\to$ **創発対称性**（emergent symmetry）（low-E、熱力学極限で議論する）。

non-relativistic Bose system では（hydrodynamical method）$\to$ phonon mode（Goldstone mode）しかない。 Relativistic Bose system：Goldstone mode のほかに **Higgs モード**（Higgs mode）があり、gap をもつ。だからこそ大型加速器で Higgs particle を探すのである。

Higgs mechanism $\to$ gauge particle の質量の起源を説明する。CMP（物性物理）では：photon は massless $\to$ SC（超伝導体）中では massive photon となる。

![図 15](/posts/cold-atom-note-5/fig_15.png)

## 参考文献

1.  翟荟. 冷原子物理（课程）. 清华大学高等研究院, 2021 年秋季学期.

2.  Hui Zhai. *Ultracold Atomic Physics*. Cambridge University Press, 2021.
