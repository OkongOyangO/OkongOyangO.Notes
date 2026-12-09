---
title: "🤗冷却原子物理ノート(4)｜光格子とトポロジカル絶縁体"
date: 2021-12-07T11:38:39+08:00
draft: false
math: true
tags: ["Cold Atoms", "AMO Physics", "Condensed Matter", "Handwritten Notes"]
categories: ["Physics Notes"]
---

翟荟先生の**冷却原子物理**ノートの続き続き続き続きである。今回はノートの第4部：光格子とトポロジカル絶縁体。

<!--more-->

光格子は冷却原子物理の実験において重要な一部である。具体的には、空間的に周期的に分布する電磁場を利用して、実際の固体中の格子ポテンシャルに似たものを模擬し、物性理論のいくつかのモデルをある程度実現・検証するというものである。

本章の内容は主に：バンド理論の駆け足の復習、ほぼ自由な電子近似と強束縛近似の復習、Honeycomb Lattice（蜂の巣格子）のバンド構造・対称性・バンドのトポロジカルな性質の具体的な解析、そして光格子の実験的実現の理論的基礎である。

高等研究院の講義はとても眠気を誘うが、コーヒーでなんとか乗り切ったので、ノートはまあまあ揃っている（？）し、そんなに長くは寝ていない…はず（？）

前の3つの part はこちら～

交流に興味のある方、あるいは**私を引っ張ってくれる強者（dl）の皆さま**、ぜひご教示を！！！

期末が近く、well formatted なノートを書く余裕がなかなかないので、読者の強者の皆さまどうかご容赦を～**時間があれば更新する、きっと更新するから（TAT）**

[冷却原子物理ノート(1)｜単一原子のスペクトル & 二体問題]({{< relref "/posts/Cold-Atom-Note-1.md" >}})

[冷却原子物理ノート(2)｜相互作用するボース粒子系]({{< relref "/posts/Cold-Atom-Note-2.md" >}})

[冷却原子物理ノート(3)｜相互作用するフェルミ粒子系]({{< relref "/posts/Cold-Atom-Note-3.md" >}})

**手書き原稿（PDF）：**[coldatom_04_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/coldatom_04/coldatom_04_handwritten.pdf)

**LaTeX 組版版（PDF）：**[coldatom_04_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/coldatom_04/coldatom_04_latex.pdf)

> 原文は知乎（中国語）に掲載：<https://zhuanlan.zhihu.com/p/442180621>

---

## 1　準位反発とバンド

<strong></strong>準位反発<strong>（level repulsion）.</strong>

$$
\begin{pmatrix}\varepsilon&\Delta\\ \Delta&-\varepsilon\end{pmatrix}\ \longrightarrow\ \begin{pmatrix}+\sqrt{\varepsilon^2+\Delta^2}&\\ &-\sqrt{\varepsilon^2+\Delta^2}\end{pmatrix}
$$

**状態密度（DoS）.** 自由粒子（free particle）：すべてのエネルギーに状態がある。格子（lattice）：**エネルギーギャップ**（band gap）が現れ、ギャップ内には状態がない。

![図 1](/posts/cold-atom-note-4/fig_1.png)

*図中の表記：所有能量均有态 = すべてのエネルギーに状態がある、能隙中没有态 = ギャップ内に状態がない*

**絶縁体の分類.**

$$
\text{Insulator}\begin{cases}
\text{Band Insulator：band gap}\ \begin{cases}\text{topological}\\ \text{topological trivial}\end{cases}\ \text{（満ちたバンドのトポロジカルな性質による）}\\[12pt]
\text{Mott Insulator：interaction between particles}\ \to\ \text{topological?（open research）}
\end{cases}
$$

絶縁体であるかどうかは統計性とは無関係で、charge excitation（電荷励起）だけが問題となる。

## 2　Wannier 関数

Bloch 波動関数 $|\psi^{(0)}\rangle$ は広がっている（extended）。より良い近似のためには局在した基底の組が必要であり、そのほうが相互作用を表現するのに適している。

$$
\psi^m_k(x)=\frac1{\sqrt L}\sum_n u^m_n(k)\,e^{i(k+2nk_0)x} .
$$

バンド指標 $m$ を固定して、**Wannier 関数**（Wannier function）を定義する：

$$
w_m(x-x_i)=\frac1{\sqrt L}\sum_{k\in\text{1BZ}}e^{-ikx_i}\,\psi^m_k(x) .
$$

これは Bloch 波動関数の Fourier 変換にすぎないので、やはり直交しており、並進で互いに移り合う正規直交完全基底をなす。

![図 2](/posts/cold-atom-note-4/fig_2.png)

Wannier 関数の対称性は原子軌道のそれに近い。

**最大局在**（maximally localized）Wannier 関数を選ぶと、$J^m_{ij}$ は指数関数的に減衰する（exponentially decay）：

$$
J^m_{ij}=-\int dx\,w_m(x-x_i)\Big(-\frac{\hbar^2\nabla^2}{2m}+V(x)\Big)w_m(x-x_j) .
$$

$$
\hat H=-J\sum\hat c_i^\dagger\hat c_j\ \longrightarrow\ H=\sum_k(-2J\cos k)\,\hat c_k^\dagger\hat c_k\qquad\Rightarrow\qquad\text{band width }4J .
$$

## 3　蜂の巣格子（2021-11-24）

![図 3](/posts/cold-atom-note-4/fig_3.png)

**蜂の巣格子**（honeycomb lattice）：Wannier 関数を maximally localized になるよう選ぶ $\to$ **強束縛極限**（tight binding limit）、

$$
\hat H=-J\sum_{\langle i,j\rangle}\hat c_i^\dagger\hat c_j\qquad\text{（最近接ホッピングのみを考える）}.
$$

1つの unit cell は 2 個の原子（2 sites）を含み、したがって discrete translation symmetry（離散並進対称性）をもつ：

$$
\vec a_1=(0,\sqrt3)\,a,\qquad \vec a_2=\Big(\tfrac32,-\tfrac{\sqrt3}2\Big)a,
$$

$$
\vec a_3=\Big(-\tfrac32,-\tfrac{\sqrt3}2\Big)a .
$$

square lattice（正方格子）では、1 unit cell に 1 site しかない。

**逆格子ベクトル**（reciprocal lattice vector）は $\vec b_i\cdot\vec a_j=2\pi\delta_{ij}$、$i,j\in\{1,2\}$ を満たす：

$$
\vec b_1=\frac{2\pi}a\Big(\frac13,\frac1{\sqrt3}\Big),\qquad \vec b_2=\frac{2\pi}a\Big(\frac23,0\Big).
$$

ここで $\vec b_1,\vec b_2$ は（1 次元のときの）$2k_0$ と同じ役割を果たす。$\vec b_1,\vec b_2$ から 2D の 1BZ を構成する。

![図 4](/posts/cold-atom-note-4/fig_4.png)

$$
K=\frac{2\pi}a\Big(0,\frac2{3\sqrt3}\Big),\qquad K'=\frac{2\pi}a\Big(0,-\frac2{3\sqrt3}\Big).
$$

3 つの $K$ は等価であり、3 つの $K'$ も等価である。

## 4　強束縛模型

形式的には $\hat H=-J\sum_{\langle i,j\rangle}\hat c_i^\dagger\hat c_j$ であり、各 $A$ は 3 つの $B$ とつながっている。ここで Fourier 変換を行う。しかし単一の site だけでは discrete translation symmetry をもたないので、準運動量 $k$ という量子数を導入するには、$A$、$B$ の**副格子**（sublattice）を導入しなければならない。したがって

$$
\hat H=\sum_k\begin{pmatrix}\hat c_{Ak}^\dagger&\hat c_{Bk}^\dagger\end{pmatrix}\mathcal H(k)\begin{pmatrix}\hat c_{Ak}\\ \hat c_{Bk}\end{pmatrix},\qquad
\mathcal H(\vec k)=-J\begin{pmatrix}0&1+e^{i\vec k\cdot\vec a_3}+e^{-i\vec k\cdot\vec a_2}\\ 1+e^{-i\vec k\cdot\vec a_3}+e^{i\vec k\cdot\vec a_2}&0\end{pmatrix}.
$$

右上の 3 項はそれぞれ $A$ の 3 つの近接 $B$ に対応する：同じ cell 内の $B$、$-\vec a_3$ だけ平行移動した cell 内の $B$、$\vec a_2$ だけ平行移動した cell 内の $B$ である。左下はそのエルミート共役（h.c.）である。

![図 5](/posts/cold-atom-note-4/fig_5.png)

*図中の表記：同一 = 同じ、的 = の、平移 = 平行移動*

Pauli 行列で展開する：

$$
\mathcal H(\vec k)=B_0(\vec k)\,\mathbb I+\vec B(\vec k)\cdot\vec\sigma.
$$

これはスピンに磁場をかけたのと同じで、スピン（擬スピン、pseudo spin）とみなせば固有状態は 2 つある。対応する固有エネルギーは

$$
\varepsilon(\vec k)=B_0(\vec k)\pm|\vec B(\vec k)|\quad\Rightarrow\quad\text{2 bands},\qquad \hat B(\vec k)=\frac{\vec B(\vec k)}{|\vec B(\vec k)|}.
$$

右上の要素の実部と虚部をとる（$\mathcal H_{12}=B_x-iB_y$）：

$$
B_x(\vec k)=-J\big[1+\cos(\vec k\cdot\vec a_3)+\cos(\vec k\cdot\vec a_2)\big],\qquad B_y(\vec k)=J\big[\sin(\vec k\cdot\vec a_3)-\sin(\vec k\cdot\vec a_2)\big].
$$

具体的に計算すると：

$$
\begin{aligned}
B_x(\vec k)&=-J\Big[1+\cos\Big(\tfrac32k_x+\tfrac{\sqrt3}2k_y\Big)+\cos\Big(\tfrac32k_x-\tfrac{\sqrt3}2k_y\Big)\Big],\\
B_y(\vec k)&=J\Big[\sin\Big(-\tfrac32k_x-\tfrac{\sqrt3}2k_y\Big)-\sin\Big(\tfrac32k_x-\tfrac{\sqrt3}2k_y\Big)\Big].
\end{aligned}
$$

$\vec K$ 点では $B_x(\vec K)=0$、$B_y(\vec K)=0$ であり、$\vec K'$ についても同様である。したがってバンドは $\vec K$、$\vec K'$ でギャップをもたない。

**Dirac 点**（Dirac point）の近傍では $\to$ 線形分散となる。FS（フェルミ面）がここにあると、insulator でもなく、普通の金属でもない。このとき BCS 相互作用を加えても SC（超伝導）にはならない：BCS は FS に有限の状態があることを要求するが、ここでは FS での DoS が 0 だからである。

![図 6](/posts/cold-atom-note-4/fig_6.png)

**問題.** 条件がちょうど満たされているから **Dirac 半金属**（Dirac semi-metal）が存在するのか？ Stability（安定性）は？

## 5　摂動とトポロジー

系に摂動を加える：

$$
\mathcal H(\vec k)=-J\begin{pmatrix}\Lambda&1+\lambda_1e^{i\vec k\cdot\vec a_3}+\lambda_2e^{-i\vec k\cdot\vec a_2}+\cdots\\ 1+\lambda_1^*e^{-i\vec k\cdot\vec a_3}+\lambda_2^*e^{i\vec k\cdot\vec a_2}+\cdots&\Lambda\end{pmatrix},
$$

ここで $\Lambda$：次近接、$\lambda$：hopping intensity（ホッピング強度）、$\cdots$：次々近接。 $\Rightarrow$ より一般的な Bloch ハミルトニアン

$$
\mathcal H(\vec k)=B_0(\vec k)\,\mathbb I+\vec B(\vec k)\cdot\vec\sigma,\qquad \varepsilon(\vec k)=B_0(\vec k)\pm|\vec B(\vec k)| .
$$

Dirac 点を探す：$|\vec B(\vec k)|=0$ を解く。$B_z=0$ ならば、

$$
\begin{cases}B_x(k_x,k_y)=0\\ B_y(k_x,k_y)=0\end{cases}\qquad\text{2 eqns, 2 variables}\ \Rightarrow\ \text{一般に常に解がある。}
$$

しかし $B_z$ を加えると $\Rightarrow$ insulator になる。

$B_z$ があっても semimetal を保ちたい？ $\Rightarrow$ $k_z$ を導入する $\Rightarrow$ **Weyl 半金属**（Weyl semi-metal）：3 eqns, 3 variables（ただし 2 sites per unit cell は保証する必要がある）。

**トポロジカルな違い（2D，$B_z=0$）.** 一般の $\mathcal H(k)$ は $K$、$K'$ の Dirac 点を移動させるだけである。$K=K'$ となったときにはじめて絶縁体になる $\cong$ **渦–反渦の対消滅**（vortex–antivortex annihilation）。

**なぜ Dirac 点を渦とみなせるのか？** $B_z=0\ \to$ 擬スピンは球面の赤道上にしか分布しない。

![図 7](/posts/cold-atom-note-4/fig_7.png)

*図中の表記：只在赤道上 = 赤道上のみ、移动时穿过 = 移動するときに通過する、点 = 点*

（Vortex（渦）は実空間のものであり、ここではその運動量空間での類比である。）

$$
{}|\vec B(\vec k)|=0\ \begin{cases}\text{エネルギー：gapless point}\\ \text{Topology：連続性の破れ}\ \to\ \text{change topological \#}\end{cases}
$$

このとき $\hat B(\vec k)=\vec B(\vec k)/|\vec B(\vec k)|$ は well-defined でない。 $K$、$K'$ の winding \#（巻き数）は逆符号である。$K=K'$ で annihilate（対消滅）$\Rightarrow$ このときはじめて insulator になりうる。

$B_z$ がある $\Rightarrow$ $\pi_1(S^2)\cong$ trivial。Weyl 半金属：$\pi_2(S^2)=\mathbb Z$（Chern \#）、$S^2\to S^2$ の写像。

## 6　$B_z=0$ の起源：Dirac 点の対称性による保護

<strong>(1) </strong>空間反転対称性<strong>（inversion symmetry, IS）.</strong> $A\leftrightarrow B$、$\vec k\to-\vec k$ のもとで Hamiltonian は不変：

$$
\begin{pmatrix}c_A\\ c_B\end{pmatrix}\to\begin{pmatrix}c_B\\ c_A\end{pmatrix}=\sigma_x\begin{pmatrix}c_A\\ c_B\end{pmatrix}\quad\Rightarrow\quad \sigma_x\,\mathcal H(-\vec k)\,\sigma_x=\mathcal H(\vec k).
$$

$$
\mathcal H(\vec k)=\vec B(\vec k)\cdot\vec\sigma=B_x(\vec k)\sigma_x+B_y(\vec k)\sigma_y+B_z(\vec k)\sigma_z,\qquad
\sigma_x(\sigma_x,\sigma_y,\sigma_z)\sigma_x=(\sigma_x,-\sigma_y,-\sigma_z),
$$

$$
B_x(-\vec k)=B_x(\vec k)\ \text{（偶）},\qquad B_y(-\vec k)=-B_y(\vec k)\ \text{（奇）},\qquad \boxed{B_z(-\vec k)=-B_z(\vec k)}\ \text{（奇）}.
$$

<strong>(2) </strong>時間反転対称性<strong>（time-reversal symmetry, TRS）.</strong> $\vec k\to-\vec k$、$i\to-i$（$\vec S\to-\vec S$）：

$$
\mathcal T\mathcal H(-\vec k)\mathcal T^{-1}=\mathcal H(\vec k),\qquad \mathcal T\sigma_x\mathcal T^{-1}=\sigma_x,\quad \mathcal T\sigma_y\mathcal T^{-1}=-\sigma_y\ \text{（ }i\text{ を含む）},\quad \mathcal T\sigma_z\mathcal T^{-1}=\sigma_z .
$$

したがって

$$
B_x(-\vec k)=B_x(\vec k),\qquad B_y(-\vec k)=-B_y(\vec k),\qquad \boxed{B_z(-\vec k)=B_z(\vec k)} .
$$

$B_x$、$B_y$ についての結論は IS と一致するが、$B_z$ についての結論は逆である。

> **【Dirac 点の対称性による保護】**
> 
> $$\text{TRS}+\text{IS}\ \Rightarrow\ B_z=0 .$$
>
> 言い換えれば、Dirac 点を壊す $\Leftrightarrow$ どちらかの対称性を破る。Weyl 半金属は symmetry protection（対称性による保護）を必要としない（Weyl point）。
>

## 7　Haldane 模型の簡便な判定法

**Haldane 模型**（Haldane model）については、Chern number を求める以外に簡便な方法がある：

$$
B_z(K)\,B_z(K')\ \begin{cases}=0 & \text{臨界}\\ >0 & \text{trivial}\\ <0 & \text{topological の可能性あり}\end{cases}
$$

臨界：$B_z(K)=0$ または $B_z(K')=0$。

![図 8](/posts/cold-atom-note-4/fig_8.png)

## 8　トポロジーの復習（2021-11-29，Review on Topology）

<strong></strong>ホモトピー群<strong>（homotopy group）.</strong> 原像 $\to M$ を連続変形で分類する $\to$ Gp（群）：

$$
S^1\to M\ \Rightarrow\ \text{Gp}\cong\pi_1(M),\qquad S^2\to M\ \Rightarrow\ \text{Gp}\cong\pi_2(M).
$$

e.g. $\pi_1(S^1)\cong\mathbb Z$、$\pi_1(S^2)\cong I$（自明）、$\pi_2(S^2)\cong\mathbb Z$。

<strong></strong>トポロジカル励起<strong>（topological excitation）（多体系、real space）.</strong> Order parameter（秩序変数）の実空間での配置も 1 つの map である：Real Space $\to$ Order parameter。e.g. BEC、spin。

分類：<strong>(1) </strong>トポロジカル欠陥<strong>（topological defect）</strong>：境界 $\to$ Order Parameter。注目する領域 $\Omega$ の境界 $\partial\Omega$ から order parameter への写像。

- e.g. 1：2D では $\partial\Omega$ は 1D。1D boundary $\to$ order parameter なので $\pi_1$ を使う：$\pi_1(S^1)\cong\mathbb Z$（order parameter 空間は $S^1$、e.g. 赤道面）、vortex に対応する。

![図 9](/posts/cold-atom-note-4/fig_9.png)

*図中の表記：不连续（不能连续形变） = 不連続（連続変形できない）*

- e.g. 2：3D $\to$ 2D boundary では $\pi_2(S^2)\cong\mathbb Z$ を見る（order parameter 空間は $S^2$、e.g. Bloch 球）$\to$「monopole」を定義する。

**Singularity**（特異点）：写像が well-defined でない点。これに対応して **non-singular** な場合がある：領域 $\Omega$ そのものを原像とし、境界がないことを要求する（homotopy group を使いたいが、$S^1$、$S^2$ には境界がないから）：**compactified** $\Omega\to$ order parameter。 e.g. $\mathbb R^2\to$ $\infty$ を 1 点につまむ $\to$ compactified $\mathbb R^2$（「立体射影」）、これで $\pi_2(M)$ を定義できる。$\pi_2(S^2)\to$ **スキルミオン**（skyrmion）。

## 9　トポロジカルなバンド構造

Momentum space（1BZ）$\to$ Bloch w.f.（波動関数）：$U(1)$ phase 以外の w.f. の構造を調べる。これは real space $\to$ order parameter で定義される topological excitation との類比である。

**Topological Defect**：$\partial\Omega\to$ Bloch w.f.；**Topological Insulator**：1BZ $\to$ Bloch w.f.（1BZ は自動的に compactified）。

2D；$\pi_1(S^1)=\mathbb Z$（TRS+IS $\Rightarrow B_z=0$、$\vec B$ は赤道上）；singularity があるので winding \# が定まり、$\mathbb Z$ となる；この singularity $\Rightarrow$ 縮退（when $|\vec B|=0$）：Dirac semimetal；$\pi_2(S^2)=\mathbb Z$（$T^2$ と $S^2$ の違いは無視）：Chern insulator。

3D；Weyl semimetal：$\pi_2(S^2)=\mathbb Z$。

## 10　蜂の巣格子 $\to$ 絶縁体：対称性を破る

いよいよ insulator を調べる：honeycomb lattice $\to$ insulator にするには、**対称性を破る**必要がある。

![図 10](/posts/cold-atom-note-4/fig_10.png)

$\vec a_1=(0,\sqrt3)a$、$\vec a_2=(\tfrac32,-\tfrac{\sqrt3}2)a$、$\vec a_3=(-\tfrac32,-\tfrac{\sqrt3}2)a$。

$$
H=-J\sum_{\langle i,j\rangle}\hat c_i^\dagger\hat c_j\ \to
$$

$$
H=\sum_k\begin{pmatrix}c_{Ak}^\dagger&c_{Bk}^\dagger\end{pmatrix}\begin{pmatrix}0&1+e^{i\vec k\cdot\vec a_3}+e^{-i\vec k\cdot\vec a_2}\\ 1+e^{-i\vec k\cdot\vec a_3}+e^{i\vec k\cdot\vec a_2}&0\end{pmatrix}\begin{pmatrix}c_{Ak}\\ c_{Bk}\end{pmatrix},
$$

$$
\hat{\mathcal H}(\vec k)=\epsilon(\vec k)\,\mathbb I+\vec B(\vec k)\cdot\vec\sigma.
$$

**対称性を破る.**

**(1) IS を破る.** $A$ と $B$ の $\epsilon$ を異なるものにする。これは $B_z=m$（constant $\sigma_z$）を加えることに相当する：

$$
\begin{pmatrix}m&1+e^{i\vec k\cdot\vec a_3}+e^{-i\vec k\cdot\vec a_2}\\ 1+e^{-i\vec k\cdot\vec a_3}+e^{i\vec k\cdot\vec a_2}&-m\end{pmatrix}.
$$

TI（トポロジカル絶縁体）を実現できるか？ できない。1BZ 全体を覆い尽くすことが要求されるからである。

**(2) TRS を破る（Haldane, 1988）.** 次近接ホッピングを考え、hopping に phase を加えるが、IS は破らない。

![図 11](/posts/cold-atom-note-4/fig_11.png)

*図中の表記：实线： = 実線：、子格次近邻， = 副格子内の次近接、、虚线： = 破線：*

すると次近接ホッピングは次を与える：

$$
\Delta\hat{\mathcal H}(\vec k)=\begin{pmatrix}2J_2\sum_\alpha\cos(\vec k\cdot\vec a_\alpha+\phi_A)&0\\ 0&2J_2\sum_\alpha\cos(\vec k\cdot\vec a_\alpha+\phi_B)\end{pmatrix}.
$$

## 11　Haldane 模型を実験でどう実現するか（2021-12-01）

N.N. hopping $\Rightarrow$ 安定な Dirac 点（IS、TRS によって保護される）。

1.  IS を破り、TRS を保つ（$A$、$B$ のエネルギーが異なる）；

2.  TRS を破る（Haldane）：次近接ホッピングを導入する（IS は保つ）。

![図 12](/posts/cold-atom-note-4/fig_12.png)

Haldane 模型を実験でどう実現するか？ **Dynamic lattice**（動的格子） $\Rightarrow$ n.n.n. hopping。

**例 1** 1D lattice

$$
\mathcal H=\frac{p_x^2}{2m}+V\cos^2\!\big(k(x+f(t))\big).
$$

格子とともに動く座標系に移る：$t'=t$、$x'=x+f(t)$、$\dfrac{\partial}{\partial x}=\dfrac{\partial}{\partial x'}$、よって $\dfrac{p_x^2}{2m}\to\dfrac{p_{x'}^2}{2m}$、$V\cos^2(k(x+f))\to V\cos^2(kx')$。 変換が時間に依存するので、TDSE（時間依存シュレーディンガー方程式）にも影響する：$i\hbar\partial_t\psi=H\psi$ であり、

$$
i\hbar\frac{\partial}{\partial t}=i\hbar\frac{\partial}{\partial t'}+\underbrace{i\hbar\frac{\partial}{\partial x'}}_{-p_x}\underbrace{\frac{\partial x'}{\partial t}}_{f'(t)} .
$$

したがって

$$
i\hbar\frac{\partial}{\partial t'}\psi(x',t')=\big[H+p_xf'(t)\big]\psi(x',t')=H'\psi(x',t'),
$$

$$
H'=\frac1{2m}\big(\underbrace{-i\hbar\partial_{x'}+mf'(t)}_{p_x-A_x}\big)^2+V\cos^2(kx') .
$$

よって $f(t)$ で運動する格子は、電磁場中の運動と等価であり、このときの有効電場は

$$
E_x=-\frac{\partial A_x}{\partial t}=mf''(t).
$$

- $f(t)=vt$（等速運動）ならば $E=0$ であり、観測可能な物理的効果はない；

- $f(t)=\frac12at^2$（等加速度運動）ならば $E=ma$。

$f(t)=b\sin\omega t$ ならば、格子は振動している（光格子は振動する反射鏡によって作られる）：

![図 13](/posts/cold-atom-note-4/fig_13.png)

*図中の表記：光晶格 = 光格子、振动反射镜 = 振動する反射鏡*

$$
A_x=-mb\omega\cos\omega t,\qquad E_x=mf''(t)=-mb\omega^2\sin\omega t .
$$

**例 2** Vibrating honeycomb lattice（振動する蜂の巣格子）

$$
\hat H=\frac{\vec p^{\,2}}{2m}+V\big(x+b\sin\omega t,\ y+b\sin(\omega t+\phi)\big)\ \xrightarrow{\text{共動座標系へ}}\ \frac{(\vec p-\vec A(t))^2}{2m}+V(x,y).
$$

電場を加えたことと等価であり、このとき $\phi$ は光の偏光を意味する：

$$
A_x=-m\omega b\cos\omega t,\quad A_y=-m\omega b\cos(\omega t+\phi);
$$

$$
\phi=0\ \text{linearly polarized},\quad \phi=\pi/2\ \text{circularly polarized}.
$$

**Tight binding approximation（強束縛近似）.** $H=-J\sum_{\langle i,j\rangle}\hat c_i^\dagger\hat c_j$：最低バンド & most localized Wannier function をとる。 TB approx. における電磁場の効果（**Peierls 置換**（Peierls substitution））：

$$
H=\frac{(\vec p-\vec A(t))^2}{2m}+V(x,y)\ \Longrightarrow\ H_{\text{TB}}=-J\sum_{\langle i,j\rangle}e^{i\vec A(t)\cdot\vec r_{ij}}\,\hat c_i^\dagger\hat c_j .
$$

電場は十分弱く、band 間遷移を引き起こさないことが要求される。

## 12　Floquet 問題の一般的な扱い方

$H(t)=H(t+T)$：discrete time translation symmetry（離散時間並進対称性）。

$$
i\hbar\frac{\partial}{\partial t}\psi=H(t)\psi\ \Rightarrow\ |\psi(t)\rangle=U(t)|\psi(0)\rangle,\qquad U(t)=\hat T\exp\Big(-\frac i\hbar\int_0^tdt'\,H(t')\Big)\ \text{（時間順序演算子）}.
$$

time-independent な Hamiltonian を探す $\cong$ **Floquet ハミルトニアン**（Floquet Hamiltonian）：

$$
\hat U(T)=\hat T\exp\Big(-\frac i\hbar\int_0^Tdt'\,H(t')\Big)\equiv e^{-iH_{\text{eff}}T/\hbar} .
$$

$nT$ の時刻にのみ観測する。情報をあまり失わないためには、$\omega\gg$ 典型的なエネルギーであることが要求される。 バンドについては $\omega\gg J$（hopping integral）。

より一般の $H(t)$ を $n\omega$ で展開する：$H(t)=\sum_nH_ne^{in\omega t}$、すると

$$
H_{\text{eff}}=H_0+\sum_n\frac{[H_n,H_{-n}]}{n\hbar\omega}+\cdots ,
$$

第 2 項は二次摂動（2nd order perturbation）であり、「$\cdots$」はより高次の摂動過程である。

**RWA（回転波近似）.** $\dfrac{H_nH_{-n}}{n\hbar\omega}$：$n$ 個の photon を吸収してから放出する；$\dfrac{H_{-n}H_n}{-n\hbar\omega}$：その逆。

## 13　Floquet で Haldane 模型の次近接ホッピングを実現する

このとき $H_{\text{eff}}$ によって Haldane 模型の n.n.n. hopping を実現できる。 他の制約は？ TRS $\times$、IS $\checkmark$ $\to$ 駆動方式：**circular polarized**（円偏光）、これで Dirac 点にギャップが開く。

![図 14](/posts/cold-atom-note-4/fig_14.png)

> **【実現条件】**
> 
> $$\underbrace{J}_{\text{band width}}\ \ll\ \omega\ \ll\ \underbrace{E_g}_{\text{gap}}$$
>
> 一般の物質では難しいが、光格子なら制御可能である。graphene では phonon などの他の励起が生じうる。
>

HW（宿題）：7.1，7.2，7.5，7.6。

## 参考文献

1.  翟荟. 冷原子物理（课程）. 清华大学高等研究院, 2021 年秋季学期.

2.  Hui Zhai. *Ultracold Atomic Physics*. Cambridge University Press, 2021.
