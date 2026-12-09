---
title: "😜物理学者のための固体磁性ガイド（違う）"
date: 2021-10-15T08:39:10+08:00
draft: false
math: true
tags: ["Magnetism", "Solid State Physics", "Condensed Matter", "Handwritten Notes"]
categories: ["Physics Notes"]
---

ここだけの話、固体磁性の手書きノートをちょっとどうぞ。

<!--more-->

最近は紙にノートを書きたいモードに入っていて、そのせいで iPad のスクリーンタイムが急激に減っている。

とにかく一般的な固体物理の教科書から、ごく古典的な固体磁性の原理をいくつか整理（写経）して、これまで空白だったこの部分を埋めた形である。次は超伝導でも見てみたい（

**手書き原稿（PDF）：**[magnetism_guide_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/magnetism_guide/magnetism_guide_handwritten.pdf)

**LaTeX 組版版（PDF）：**[magnetism_guide_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/magnetism_guide/magnetism_guide_latex.pdf)

> 原文は知乎（中国語）に掲載：<https://zhuanlan.zhihu.com/p/421672565>

---

## 概要

**古典論（Classical）：Langevin.** 永久双極子（dipole）$\to$ 常磁性。しかしこれは古典力学（Classical Mechanics）と矛盾し、古典的な熱平衡では磁気モーメントは現れない。

**量子力学（QM）：固有の磁気モーメントが成立.** 電子スピン $\vec S$、電子軌道 $\vec L$ $\to$ 常磁性；外部磁場による誘起磁気モーメント $\vec m$ $\to$ 反磁性。

- $M$：**磁化**（magnetization）、$M=\dfrac{\sum m}{V}$；

- $\chi$：単位体積あたりの**磁化率**（magnetic susceptibility）、$\chi=\dfrac{\mu_0M}{B}$。

1.  **反磁性**（diamagnetism）：電子殻が満たされている $\to$ $S_{\rm tot}=0$、$L_{\rm tot}=0$、誘起モーメント（induced moment）のみ、 $\chi=\mu_0M/B<0$。

2.  **常磁性**（paramagnetism）：原子間の相互作用を無視し、原子の磁気モーメントは外場中で独立に運動する。キュリー則（Curie Thm）$\chi=\dfrac{\mu_0M}{B}=\dfrac{C}{T}$。

3.  **強磁性**（ferromagnetism）：磁気モーメントの相互作用 $\to$ 平行に配列。

    - $T< T_c$：$B=0$ のとき $M\neq0$ が存在し、自発磁化；

    - $T>T_c$：常磁性、$\chi=\dfrac{C}{T-T_c}$、**キュリー–ワイス則**（Curie–Weiss law）。

4.  **反強磁性**（antiferromagnetism）：磁気モーメントの相互作用 $\to$ 反平行に配列、$T_N$：ネール温度。

    - $T< T_N$：$B=0\to M=0$、ただし副格子の磁気モーメント $\neq0$（反平行なので全体の磁気モーメントは 0）；

    - $T>T_N$：常磁性、ネール則 $\chi=\dfrac{C}{T+T_N}$。

5.  **フェリ磁性**（ferrimagnetism）：大きさの異なる隣接磁気モーメントが反平行に配列、$T_c$：キュリー温度。

    - $T< T_c$：$B=0$、$M\neq0$；

    - $T>T_c$：強磁性 / 反強磁性の性質を併せもつ。

6.  複雑な磁性。

3、4、5、6 $\to$ 相互作用を考慮しており、$|g\rangle$ はいずれも秩序配列である。

## 1　原子の磁性 & 外場への応答

- 軌道磁気モーメント $\vec\mu_l=g_l\Big(-\dfrac{e}{2m_e}\Big)\vec l$、スピン磁気モーメント $\vec\mu_s=g_s\Big(-\dfrac{e}{2m_e}\Big)\vec s$；$-\dfrac{e}{2m_e}$：**磁気回転比**（gyromagnetic ratio）。

- $g_l=1$、$g_s=2$：**ランデ因子**（Landé g-factor）。

多電子原子では、$e^-$–$e^-$ 相互作用（interaction）$\to$ $\vec L=\sum_i\vec l_i$（全軌道角運動量）、$\vec S=\sum_i\vec s_i$（全スピン角運動量）に結合する。 $\vec L$ & $\vec S$ の結合：$\vec J=\vec L+\vec S$（全角運動量）。これを **$L$–$S$ 結合**（$L$–$S$ coupling）とよぶ（$e^-$–$e^-$ 相互作用 $\gg$ SOC と仮定）。 そうでない場合は、まず（各電子の）全角運動量 $\vec j_i=\vec l_i+\vec s_i$ に結合させ、その後に全角運動量に結合させる：**$j$–$j$ 結合**（$j$–$j$ coupling）。

$L$–$S$ 結合（coupling）の固有状態 $|J,M_J,L,S\rangle$：

$$
\begin{aligned} \vec\mu_J&=\Big(-\frac{e}{2m}\Big)\vec L+2\Big(-\frac{e}{2m}\Big)\vec S=\Big(-\frac{e}{2m}\Big)\vec J+\Big(-\frac{e}{2m}\Big)\vec S =g_J\Big(-\frac{e}{2m}\Big)\vec J, \end{aligned}
$$

> **【ランデ因子（Landé factor）】**
> 
> $$g_J=\frac{\vec\mu_J\cdot\vec J}{\big(-\frac{e}{2m}\big)\vec J^{\,2}}=\frac{\vec J^{\,2}+\vec S\cdot\vec J}{\vec J^{\,2}} =1+\frac{\vec J^{\,2}+\vec S^{\,2}-\vec L^{\,2}}{2\vec J^{\,2}} =1+\frac{J(J+1)+S(S+1)-L(L+1)}{2J(J+1)},$$
>
> ここで $\vec S\cdot\vec J=\tfrac12(\vec J^{\,2}+\vec S^{\,2}-\vec L^{\,2})$、$\vec J^{\,2}=J(J+1)\hbar^2$、$\vec L^{\,2}=L(L+1)\hbar^2$、$\vec S^{\,2}=S(S+1)\hbar^2$。
>

- $\vec S_{\rm tot}=\sum_i\vec s_i$：$S=0\Rightarrow J=L$、$g_J=1$、原子の磁気モーメントは完全に軌道からの寄与；

- $L=0\Rightarrow J=S$、$g_J=2$、原子の磁気モーメントは完全にスピンからの寄与。

一般的な原子の磁気モーメントの大きさ：

$$
{}|\vec\mu_J|=g_J\Big(\frac{e\hbar}{2m}\Big)\sqrt{J(J+1)}=\sqrt{J(J+1)}\,g_J\mu_B=P\mu_B,
$$

$P=\sqrt{J(J+1)}\,g_J$：**有効ボーア磁子数**（effective number of Bohr magnetons）；$\mu_B=\dfrac{e\hbar}{2m}$：**ボーア磁子**（Bohr magneton）。

エネルギースケール：Coulomb $\gg$ SOC（微細構造、fine structure）$\gg$ 超微細構造（Hyperfine）。

## フント則（Hund’s Rule）

**$S,L,J$ に対する基底状態のフント則（Ground State Hund’s Rule）.**

閉殻の原子（イオン）では、すべての向き $\vec l_i,\vec s_i$ が占有されているので $\vec L=\vec S=\vec J=0$ となり、磁気モーメントはない。trivial！

殻が満たされていない場合、Pauli の原理（Pauli’s Law）に反しない範囲で次が成り立つ：

> **【フント則】**
>
> 1.  スピン量子数の和 $S=\sum_i m_{s_i}$ が最大値をとる；
>
> 2.  1⃝ に反しない範囲で、軌道量子数の和 $L=\sum_i m_{l_i}$ が最大値をとる；
>
> 3.  半分未満の充填：$J=|L-S|$；半分を超える充填：$J=|L+S|$。

1⃝ の意味：電子スピンがすべて同じ向き $\uparrow\uparrow\uparrow\cdots\uparrow$ なので、空間波動関数 $\psi$ は反対称になり、 $\psi_1(r_1)\psi_2(r_2)-\psi_1(r_2)\psi_2(r_1)$、エネルギーがより低くなる。

## 理論的な説明

1⃝ 電子間の Coulomb 相互作用を取り入れる：$H=\sum_iH_i+\sum_{i\neq j}H_{ij}$、$H_{ij}=\dfrac12\dfrac{e^2}{4\pi\varepsilon_0r_{ij}}$。

![図 1](/posts/solid-magnetism-guide/fig_1.png)

*図中の表記：电子数 = 電子数、重 = 重（縮退）*

$e^-$–$e^-$ 相互作用のため、各電子の $\vec s_i,\vec l_i$ はもはや保存せず、縮退が解ける；このとき $\vec S=\sum_i\vec s_i$、$\vec L=\sum_i\vec l_i$ は保存し、 $\to$ $(2L+1)(2S+1)$ 重に縮退する。

例えば $2p^2$ $\boxed{\uparrow\,|\,\uparrow\,|\ \ }$ $\to$ 波動関数が反対称 $\psi_1(r_1)\psi_2(r_2)-\psi_1(r_2)\psi_2(r_1)$、（$H_{ij}$ の寄与により）エネルギーがより低い。 したがって $S,L$ が最大値 $\to$ をとるとエネルギーが最低になる。

次に SOC を考える：$\alpha\vec L\cdot\vec S+\cdots$、これが Coulomb 相互作用と競合（compete）し、結合する。 このとき $\vec J=\vec L+\vec S$ は保存量で、$J,m_J$ はよい量子数であり、$J$ のとりうる値は $|L+S|,|L+S-1|,\dots,|L-S|$：

$$
(2L+1)(2S+1)\ \text{重縮退}\ \longrightarrow\ (2J+1)\ \text{重縮退}.
$$

フントの第 3 則（Hund’s 3rd Rule）から：$<$ 半分のとき $|L-S|$ のエネルギーが最低、$>$ 半分のとき $|L+S|$ のエネルギーが最低。

## 原子の外部磁場への応答

（まずスピンを省いて）軌道磁気モーメントと誘起磁気モーメントを考える。外部磁場中では

$$
H=\sum_i\frac1{2m}\big[\vec p_i+e\vec A(\vec r_i)\big]^2 .
$$

$\vec B=(0,0,B_z)$ に対して、$\vec A=\tfrac12(-B_zy,\ B_zx,\ 0)$ をとる：

$$
\begin{aligned} H&=\sum_i\Big[-\frac{\hbar^2}{2m}\nabla_i^2+\frac em\frac\hbar i\vec A(\vec r_i)\cdot\nabla_i+\frac{e^2}{2m}\vec A^2\Big]+V\\ &=\sum_i\Big\{-\frac{\hbar^2}{2m}\nabla_i^2+\frac{eB_z}{2m}\Big[\frac\hbar i(x_i\partial_{y_i}-y_i\partial_{x_i})\Big]+\frac{e^2B_z^2}{8m}(x_i^2+y_i^2)\Big\}+V\\ &=H_0+\frac{eB_z}{2m}L_z+\frac{e^2B_z^2}{8m}\sum_i(x_i^2+y_i^2), \end{aligned}
$$

$L_z$：全軌道角運動量（A.M.）の $z$ 成分。基底状態は $|L,M_L\rangle$ と表せる。

1 次摂動は $B_z$ の大きさに依存する：

$$
\Delta E=\frac{eB_z}{2m}\langle L,M_L|L_z|L,M_L\rangle+\frac{e^2B_z^2}{8m}\langle L,M_L|\sum_i(x_i^2+y_i^2)|L,M_L\rangle,
$$

2 つの行列要素は、与えられた $|g\rangle$ に対して定数（Const）である。

熱力学より $\mu_z=-\dfrac{\partial(\Delta E)}{\partial B_z}$。（復習（Review）：熱力学–磁性体 $\mathrm dU=T\mathrm dS+\mu_0\mathcal H\mathrm d\mathcal M$、$\mathrm d(U-TS-\mu_0\mathcal H\mathcal M)=-S\mathrm dT-\mathcal M\mathrm dB$、左辺がすなわち $\mathrm d(\Delta E)$。） したがって $\Delta E$ を $\Delta E_1$、$\Delta E_2$ に分けられる：

$$
\begin{aligned} \Delta E_1&\equiv\frac{eB_z}{2m}\langle L,M_L|L_z|L,M_L\rangle=\frac{eB_z}{2m}M_L\hbar=\mu_BM_LB_z,\\ \mu_z^{(1)}&=-\frac{\partial\Delta E_1}{\partial B_z}=-\mu_BM_L, \end{aligned}
$$

すると $\mu_z^{(1)}$ は $B_z$ によらず、軌道の固有磁気モーメントである。

磁場を加えると、異なる向き $M_L$ に対応してエネルギーが分裂し、縮退が解ける。磁気モーメントの向きは角運動量の向きと反対なので、$\Delta E_1=M_L\mu_BB_z$ より、 角運動量の向き $M_L\to-L$、$\Delta E_1$ が小さいほど $\mu_z^{(1)}\to L\mu_B$ と $\vec B$ が同じ向きに対応し、$\sum\mu_z^{(1)}/V$ は $\parallel\vec B$ に向かう：常磁性の現象。

$$
\Delta E_2=\frac{e^2B_z^2}{8m}\langle L,M_L|\sum_i(x_i^2+y_i^2)|L,M_L\rangle>0\qquad\text{（誘起磁気モーメント；}B_z=0\text{ ならばなし！）}
$$

したがって

$$
\mu_z^{(2)}=-\frac{\partial\Delta E_2}{\partial B_z}=-\frac{e^2\langle L,M_L|\sum_i(x_i^2+y_i^2)|L,M_L\rangle}{4m}B_z,\qquad \frac{e^2\langle \cdots\rangle}{4m}>0 ,
$$

$\mu_z^{(2)}\parallel-B_z$：反磁性。

## 2　反磁性

飽和した電子構造では $L=0$、$S=0$ であり、誘起磁気モーメントの寄与のみ $\Rightarrow$ 反磁性。例：希ガス、同様の電子構造をもつイオン。

$$
\mu_j=-\frac{e^2}{4m}\langle L,M_L|\sum_i(x_i^2+y_i^2)|L,M_L\rangle B\qquad\text{（誘起磁気モーメント）}
$$

$j$：結晶を構成する原子またはイオンの種類；$i$：第 $j$ 原子の第 $i$ 電子。

球対称な閉殻に対しては $\sum_ix_i^2=\sum_iy_i^2=\sum_iz_i^2=\tfrac13\sum_ir_i^2$ なので、

$$
\mu_j=-\frac{e^2}{6m}\sum_i\langle r_i^2\rangle B=-\frac{e^2}{6m}Z_j\langle r_i^2\rangle B,
$$

$Z_j$：$j$ 原子の電子の総数；$\langle r_i^2\rangle$：平均半径の 2 乗。したがって

> **【反磁性磁化率】**
> 
> $$\chi_j=\frac{\mu_0\mu_j}{B}=-\frac{\mu_0e^2}{6m}Z_j\langle r_i^2\rangle.$$
>
> 反磁性磁化率は電子数が増えると大きくなり、温度にはほとんどよらない。
>

全磁化率 $\chi=\sum_jn_j\chi_j$（$n_j$：単位体積あたりの $j$ 原子の数密度）；モル磁化率 $\chi_M=N_A\sum_j\chi_j$。

上の理論は He、Ne、Ar などの希ガスとよく一致する；アルカリハライドともよく一致する。例：$\mathrm{Na}^+$、$\mathrm{Cl}^-$、電子も閉殻である。 $|\chi_M(\text{結晶})|<|\chi_M(\text{溶液})|$：距離が小さく、$\langle r_i^2\rangle$ が小さい。

## 3　常磁性

内殻が満たされていない $\to$ スピンが生む永久磁気モーメント；陰イオン / 水がそれらを隔てる $\to$ 相互作用は無視でき、外場中で独立に運動し（Hamiltonian に相互作用項がない）、常磁性を示す。

## キュリー則（Curie Thm）

一般に（スピン $+$ 軌道磁気モーメント）：$\vec\mu_J=g_J\Big(\dfrac{-e}{2m}\Big)\vec J$、$|\vec\mu_J|=P\mu_B=\big[g_J\sqrt{J(J+1)}\big]\mu_B$。

外場 $\to$ **ゼーマン分裂**（Zeeman splitting）、エネルギー準位は

$$
U=-\vec\mu\cdot\vec B=g_J\mu_Bm_JB,\qquad m_J=-J,-J+1,\dots,J
$$

（$m_J$：$\vec B$ 方向成分の磁気量子数）。温度 $T$、MB 分布 $\to$ $\vec B$ 方向成分の統計平均

$$
\bar\mu=\frac{\sum_{m_J}(-g_Jm_J\mu_B)\,e^{-\beta U(m_J)}}{\sum_{m_J}e^{-\beta U(m_J)}} .
$$

$x=Jg_J\mu_BB/k_BT$ とおくと

$$
\bar\mu=Jg_J\mu_B\frac{\sum_{m_J}\big(-\frac{m_J}{J}\big)e^{-\frac{m_J}{J}x}}{\sum_{m_J}e^{-\frac{m_J}{J}x}} =Jg_J\mu_B\frac{\partial}{\partial x}\Big(\ln\sum_{-J}^{J}e^{-\frac{m_J}{J}x}\Big),
$$

対数の中の和がすなわち**分配関数**（partition function） $Z$：

$$
Z\equiv\sum_{m_J=-J}^{J}e^{-\frac{m_J}{J}x}=\sinh\Big(\frac{2J+1}{2J}x\Big)\Big/\sinh\Big(\frac1{2J}x\Big).
$$

したがって次のように定義できる

> **【ブリルアン関数（Brillouin 関数）】**
> 
> $$B_J(x)\equiv\frac{\partial}{\partial x}\ln\Big[\sinh\Big(\frac{2J+1}{2J}x\Big)\Big/\sinh\Big(\frac1{2J}x\Big)\Big] =\frac{2J+1}{2J}\coth\Big(\frac{2J+1}{2J}x\Big)-\frac1{2J}\coth\Big(\frac1{2J}x\Big),$$
> 
> $$\bar\mu=Jg_J\mu_B\frac{\partial}{\partial x}\ln Z=Jg_J\mu_BB_J(x),\qquad x=\frac{Jg_J\mu_BB}{k_BT}.$$
>
> モル磁化 $\mu_M=N_AJg_J\mu_BB_J(x)$。
>

$Jg_J\mu_B$：最大の配向磁気モーメント；$x$ の分子 $Jg_J\mu_BB$：最大の配向磁気モーメントの外場中でのエネルギー、分母 $k_BT$：「熱的」な運動エネルギー。

## うまくいかないとき（When it fails…）

常磁性の仮定：

1.  外場なし $\to$ $(2J+1)$ 重に縮退した基底状態（励起状態は考えない）；

2.  常磁性原子は希薄で、相互作用はない（**結晶場！**）；

3.  外場あり $\to$ 縮退が解ける $\to$ 統計平均。

<strong>結晶場分裂、軌道角運動量の消失：</strong>ヤーン–テラー効果<strong>（Jahn–Teller effect）.</strong> 実験的には $P=2\sqrt{S(S+1)}$、軌道磁気モーメントの寄与が消える $\to$ **軌道角運動量の消失**（orbital quenching）という現象。原因：異方的な結晶場の作用を無視したこと。

例：$p$ 軌道の $m=\pm1,0$ 状態、波動関数（wave function）

$$
\psi_{n,1,\pm1}=R_{n,1}\sqrt{\frac3{8\pi}}\frac1r(x\pm iy),\qquad \psi_{n,1,0}=R_{n,1}\sqrt{\frac3{4\pi}}\frac1r z .
$$

$\to$ 線形独立な 3 つの $|g\rangle$：$p_x=R_{n1}\sqrt{\frac3{4\pi}}\frac1r x=f(r)x$、……

自由空間での電位分布 $\to$ $\nabla^2\varphi=0$、最低次は $\varphi=Ax^2+By^2-(A+B)z^2$。摂動は $\hat{\mathcal H}=e\varphi$ なので

$$
\langle p_x|e\varphi|p_y\rangle=\langle p_x|e\varphi|p_z\rangle=\langle p_y|e\varphi|p_z\rangle=0 ,
$$

したがって $|p_x\rangle,\dots$ が（縮退のある摂動に対する）「よい」量子状態である。エネルギー補正は

$$
\begin{aligned} \Delta E_x&=-\langle p_x|e\varphi|p_x\rangle=A(I_1-I_2),\qquad I_1=\int|f(r)|^2x^4\,\mathrm dx\mathrm dy\mathrm dz,\\ \Delta E_y&=B(I_1-I_2),\qquad\qquad\qquad\qquad\ \ I_2=\int|f(r)|^2x^2y^2\,\mathrm dx\mathrm dy\mathrm dz,\\ \Delta E_z&=-(A+B)(I_1-I_2). \end{aligned}
$$

これが異方的な結晶場がエネルギーに与える影響である。 **この影響 $\gg$ 磁場による分裂エネルギー！！** これが常磁性理論の破綻する原因である。 もし $e\varphi=Ar^2$ が等方的なら、$|p_x\rangle,|p_y\rangle,|p_z\rangle$ の間に差は生じないので、常磁性理論が適用できる。

分裂 $\to$ 非常に低いエネルギー準位：もし $\Delta E>$ 結晶の歪みに必要なエネルギーならば、自発的な歪みが生じる（ヤーン–テラー効果、Jahn–Teller Eff.）。

## ヴァン・ヴレック常磁性（van Vleck para-magnetism）

3 価の La 系（ランタノイド）では大きくずれる！励起状態を考慮していない！

基底状態に磁気モーメントがないと仮定する（例：アルカリ土類（Alkali-Earth）、$ns^2$）。$|0\rangle$ 基底状態、$|s\rangle$ 励起状態、$\Delta=E_s-E_0$、かつ $\langle s|\mu_z|0\rangle\neq0$。弱い場による摂動（Perturbation）$\to$

$$
{}|0'\rangle=|0\rangle+\frac B\Delta\langle s|\mu_z|0\rangle|s\rangle,\qquad |s'\rangle=|s\rangle+\frac B\Delta\langle 0|\mu_z|s\rangle|0\rangle .
$$

このとき、摂動後（After-Perturbation）の磁気モーメントは

$$
\langle 0'|\mu_z|0'\rangle\approx 2B|\langle s|\mu_z|0\rangle|^2/\Delta,\qquad \langle s'|\mu_z|s'\rangle\approx-2B|\langle s|\mu_z|0\rangle|^2/\Delta,
$$

2 次の $(\mu B/\Delta)^2$ の項は省く；両者の磁気モーメントの向きは反対である。

占有数の差：$\Delta N=N\dfrac{1-e^{-\Delta/kT}}{1+e^{-\Delta/kT}}$。

1.  $kT\gg\Delta$ のとき、$\Delta N\approx\dfrac{N\Delta}{2kT}$。合成磁化は

$$
M=\frac{2B|\langle s|\mu_z|0\rangle|^2}{\Delta}\times\Delta N=\frac{2B|\langle s|\mu_z|0\rangle|^2}{\Delta}\cdot\frac{N\Delta}{2kT},\qquad \chi=\mu_0N|\langle s|\mu_z|0\rangle|^2/k_BT,
$$

したがって温度が十分高いときは、やはりキュリー則 $\chi\propto\dfrac1T$ となる。

2.  $kT\ll\Delta$ のとき、$\Delta N\approx N$、$M$ はすべて基底状態が担う：

$$
M=\frac{2NB|\langle s|\mu_z|0\rangle|^2}{\Delta},\qquad \chi=\frac{2N\mu_0|\langle s|\mu_z|0\rangle|^2}{\Delta}\propto\text{Const}.
$$

> **【ヴァン・ヴレック常磁性】**
>
> 基底状態に磁気モーメントがなくても、励起状態がある程度の磁化率の寄与をもつ。励起エネルギーの温度スケール $kT_0=\Delta$ を定義する：
> 
> $$T\gg T_0\ \to\ \text{キュリー常磁性に寄与};\qquad T\ll T_0\ \to\ \text{寄与 }\chi_0\ (\text{Constant!}).$$
>

$\Delta$ が比較的小さいとき、この効果は顕著になる。

## 4　キャリア（内殻でない電子）

## 1⃝ 自由電子：パウリ常磁性（Pauli-Paramagnetism）

内殻電子 $\to$ ほぼ満たされている $\to$ 反磁性を与える。金属の外殻電子 $\to$ 縮退している（強磁性でない金属を考える）。結論：温度によらない。 これまでの MB 分布はもはや成り立たず、FD 分布に置き換わる。自由電子気体の分布で直接見積もると、$E\to$ 運動エネルギーとなり、$\checkmark$ は完全に省ける。

![図 2](/posts/solid-magnetism-guide/fig_2.png)

*図中の表記：内层的格位， = 内側の格子位置、全填满，无净磁矩贡献 = すべて満たされ、正味の磁気モーメントへの寄与なし、仅 = …のみ、面附近的 = 面付近の、有贡献 = 寄与がある*

$$
M\approx\underbrace{N_A}_{1\,\rm mol}\ \underbrace{\frac{\mu_BB}{k_BT}}_{\Delta E/E_{\text{熱}}}\times\underbrace{(\text{割合})}_{\text{占める割合 }T/T_F}\times\underbrace{\mu_B}_{\text{磁気モーメント}},\qquad \chi\approx\frac{\mu_0N_A\mu_B^2}{k_BT_F},
$$

（$\mu_BB/k_BT$：熱励起の割合。）温度によらないと見積もられる。

**$T=0$ のときの $\chi$ を求めよう.**

![図 3](/posts/solid-magnetism-guide/fig_3.png)

*図中の表記：的 = の、加外场 = 外場を加える、重新平衡 = 再び平衡する*

外場を加えると $\uparrow$ バンド（磁気モーメントが場と逆向きの側）が $\mu_BB$ だけ上がり、$\downarrow$ バンドが $\mu_BB$ だけ下がる。電子は高い側から低い側へ流れ、同じ $E_F$ に再び平衡する。

$B=0$ のとき $N_\uparrow(E)=N_\downarrow(E)=\tfrac12N(E)$、$N(E)$：ゼロ磁場での全状態密度。場を加えると

$$
N_\uparrow(E)=\tfrac12N(E+\mu_BB),\qquad N_\downarrow(E)=\tfrac12N(E-\mu_BB),\qquad N(E)=\frac V{2\pi^2}\Big(\frac{2m}{\hbar^2}\Big)^{3/2}\sqrt E .
$$

$$
\begin{aligned} n_\uparrow-n_\downarrow&=\int_{-\mu_BB}^{E_F^0}N_\uparrow(E)f_0(E)\,\mathrm dE-\int_{\mu_BB}^{E_F^0}N_\downarrow(E)f_0(E)\,\mathrm dE\\ &=\frac12\cdot\frac V{2\pi^2}\Big(\frac{2m}{\hbar^2}\Big)^{3/2}\frac23\,E^{3/2}\Big|_{E_F^0-\mu_BB}^{E_F^0+\mu_BB} \approx\mu_BB\,N(E_F^0), \end{aligned}
$$

すなわち $E_F^0$ 付近の状態密度 $\times\Delta E$（$\mu_BB$ は $E_F^0$ に比べて非常に小さい）。

> **【パウリ常磁性】**
> 
> $$\chi_{T=0}=\frac32\,\frac{N_A\mu_0\mu_B^2}{kT_F}.$$
>
> 先の見積もりはほぼ正しい！（ランダウ反磁性を考慮すると）
>

## 2⃝ 自由電子：ランダウ反磁性（Landau-Antimagnetism）

これまでの議論では $\vec B$ は電子の運動を変えないとした；しかし $\vec B$ は**ランダウ準位**（Landau levels）を生む

$$
E(n,k_z)=\Big(n+\frac12\Big)\hbar\omega_c+\frac{\hbar^2}{2m}k_z^2 .
$$

$k_z=$ 定数（Const）の軌道上を運動し、$E_\perp=(n+\tfrac12)\hbar\omega_c=2(n+\tfrac12)\mu_BB$。軌道に沿って運動するサイクロトロン電子は誘起磁気モーメントをもつ：

$$
\mu_n=-\frac{\partial E_\perp}{\partial B}=-2\Big(n+\frac12\Big)\mu_B .
$$

全体の反磁性 $\to$ $\sum_{\text{全軌道}}E_\perp\Rightarrow F$（自由エネルギー）、全反磁性モーメント $M=-\dfrac1V\Big(\dfrac{\partial F}{\partial B}\Big)_{T,V}$。

縮退した自由電子気体：

$$
F=-k_BT\sum_{n,k_z}D_{n,k_z}\ln\Big[1+e^{-\frac{E(n,k_z)-E_F}{k_BT}}\Big],
$$

$D_{n,k_z}$：$n,k_z$ 量子数の縮退度（一辺 $L$ の立方体）：$D_{n,k_z}=\dfrac{e}{\pi\hbar}BL^2=\dfrac{L^2}{\pi\hbar}\omega_cm$。$k_z$ は準連続 $\to$ 和を積分に置き換える：

$$
F=-\frac{L^3}{\pi^2}\frac m{\hbar^2}\mu_BB\,k_BT\sum_n\int_{-\infty}^{+\infty}\ln\Big[1+e^{-\frac{E(n,k_z)-E_F^0}{k_BT}}\Big]\mathrm dk_z .
$$

高温近似 $\mu_BB\ll kT$：

$$
M=-\frac1V\Big(\frac{\partial F}{\partial B}\Big)_{T,V}=-\frac13N(E_F^0)\mu_B^2B,\qquad \chi_{\rm Landau}=-\frac13N(E_F^0)\mu_B^2=-\frac12\,\frac{N_A\mu_0\mu_B^2}{kT_F},
$$

大きさはパウリ常磁性（Pauli Paramagnetism）の $-1/3$。$1\,$K $\sim$ $1\,B$、$T_B\ll T\ll T_F$ となりうる。

> **【縮退した自由電子の全磁化率】**
> 
> $$\chi=\underbrace{\chi_{\rm Pauli}}_{\text{スピン部分}}+\underbrace{\chi_{\rm Landau}}_{\text{軌道部分}}=\frac{N_A\mu_0\mu_B^2}{kT_F}\qquad(kT\gg\mu_BB),$$
>
> 常温で成り立つ。**なんと見積もりと一致する！**
>

## 非縮退キャリアの常磁性 & 反磁性

FD 分布 $\to$ MB 分布。Section 3 をそのまま借りて、$J=\tfrac12$、$g_J=2$ とする：

$$
M=N_AJg_J\mu_BB_J(x)=N_A\mu_BB_{1/2}(x)=N_A\mu_B\tanh\Big(\frac{\mu_BB}{k_BT}\Big).
$$

高温 $\mu_BB\ll k_BT$（$T\gg1\,$K）、$\tanh\big(\frac{\mu_BB}{k_BT}\big)\approx\frac{\mu_BB}{k_BT}$ なので、常磁性磁化率は次のようになる

$$
\chi=\frac{N_A\mu_0\mu_B^2}{kT}\qquad\text{（Curie Thm、Sec.~3 の簡略版）}.
$$

Sec. 3 の復習：$B_J(x)=\frac{2J+1}{2J}\coth\big(\frac{2J+1}{2J}x\big)-\frac1{2J}\coth\big(\frac1{2J}x\big)$、$\bar\mu=Jg_J\mu_B\frac{\partial}{\partial x}\ln Z=Jg_J\mu_BB_J(x)$、$x=\frac{Jg_J\mu_BB}{k_BT}$、モル磁化 $\mu_M=N_AJg_J\mu_BB_J(x)$、$x$ が非常に小さいときがすなわちキュリー則（Curie Thm）。

非縮退キャリアの反磁性も自由エネルギーから求められる。Boltzmann 統計のもとで $F=-kTN_AV\ln Z$。（復習（Review）：縮退した自由電子気体 $F=-k_BT\sum_{n,k_z}D_{n,k_z}\ln\big[1+e^{-\frac{E(n,k_z)-E_F}{k_BT}}\big]$；$E(n,k_z)\gg E_F$ のときがすなわち MB 統計。）

$$
Z=\sum_{n,k_z}D_{n,k_z}\exp\Big(-\frac{E(n,k_z)}{k_BT}\Big).
$$

同様に準連続とみなして積分すると：

$$
\begin{aligned} Z&=\frac{L^3}{\pi^2}\frac m{\hbar^2}\mu_BB\sum_{n=0}^\infty\int_{-\infty}^{+\infty}\exp\Big[-\frac{(n+\frac12)\hbar\omega_c+\frac{\hbar^2k_z^2}{2m}}{kT}\Big]\mathrm dk_z =A\mu_BB\sum_{n=0}^\infty\exp\Big(-\Big(n+\frac12\Big)\frac{2\mu_BB}{kT}\Big)\\ &=\frac A2\mu_BB\frac1{\sinh\big(\frac{\mu_BB}{kT}\big)}. \end{aligned}
$$

$\mathrm dk_z$ が占める位相空間はどれだけか？ したがって

$$
M=-\frac1V\Big(\frac{\partial F}{\partial B}\Big)_{T,V}=k_BTN_A\frac{\partial}{\partial B}(\ln Z)=-N_A\mu_B\Big[\coth\Big(\frac{\mu_BB}{kT}\Big)-\frac{kT}{\mu_BB}\Big].
$$

**ランジュバン関数**（Langevin function） $L(x)=B_{J\to\infty}(x)=\coth x-\dfrac1x$；$x\ll1$ のとき $L(x)\approx\tfrac13x$。すると高温極限では

$$
M\approx-\frac13N_A\mu_B\frac{\mu_BB}{kT}.
$$

またしても $\chi_{\text{常}}=-3\chi_{\text{反}}$。（これは $\mu_BB\ll kT$、$T\gg1\,$K のとき FD / MB 分布のいずれでも成り立つ！）

## 5　強磁性（相互作用の表れ？）

実験的には：$T< T_c$ 自発磁化；$T>T_c$、$\chi=\dfrac{C}{T-\theta}$、しかも常磁性キュリー温度 $\theta$ は一般に強磁性キュリー温度 $T_c$ よりやや大きい。

## ワイスの分子場理論

1 つの磁気モーメントが感じる場は

$$
\vec B=\vec B_{\rm ext}+\underbrace{\vec B_{\rm molecule}}_{\text{他の分子による}}=\vec B_{\rm ext}+\gamma\vec M ,
$$

平均場近似：分子場は周囲の磁化に比例する。したがって $U=-\vec\mu\cdot\vec B\neq-\vec\mu\cdot\vec B_{\rm ext}$。

磁化の方程式 $\to$ **超越方程式**（transcendental equation）：

$$
\left\{\begin{aligned} M(T)&=N_AJg_J\mu_BB_J(x),\\ M(T)&=\frac{k_BT}{\gamma Jg_J\mu_B}x-\frac{B_{\rm ext}}{\gamma}. \end{aligned}\right.
$$

![図 4](/posts/solid-magnetism-guide/fig_4.png)

*図中の表記：铁磁居里温度 = 強磁性キュリー温度、自发磁化 = 自発磁化、斜率 = 傾き*

$T$ が大きいとき、常磁性：

$$
\chi=\frac{N_A\mu_0\mu_J^2/3k}{T-T_c},
$$

高温で成り立ち、このとき交点は原点に近いので線形近似が使える。しかし $T_c$ & $\theta$ を区別できない。

古典電磁気学では $\gamma$ を説明できない！隣接磁気モーメントによる磁場は $\sim\dfrac{\mu_B}{a^3}\sim10^3\,$Gs；実験から得られる分子場係数は

$$
\gamma=\frac{3k_BT_c}{N_AJ(J+1)(g_J\mu_B)^2}
$$

対応する磁場は $\sim10^3\,$T。古典的な電磁相互作用は弱すぎる！

## ハイゼンベルクの交換場

ハイゼンベルクの交換場 $\leftarrow$ 同種粒子の交換相互作用；ハイゼンベルク模型（Heisenberg Model）、あるいは**局在電子模型**（localized-electron model）。相互作用エネルギーを $\vec S_i\cdot\vec S_j$ で表す：

$$
U=-2J_e\vec S_i\cdot\vec S_j=\begin{cases}-J_e\hbar^2, & \uparrow\uparrow\\ \ \ J_e\hbar^2, & \uparrow\downarrow\end{cases}
$$

$\uparrow\uparrow$ が安定なら $J_e>0$ で、強磁性の基底状態；$\uparrow\downarrow$ が安定なら、これは**結合状態**（bonding state）であり、$J_e<0$ となる。

2 つの格子点上の磁性イオンについては、磁気モーメントの起源が複数ある。交換エネルギーは

$$
U=-2J_e\sum_{i,j}\vec S_{1i}\cdot\vec S_{2j}=-2J_e\Big(\sum_i\vec S_{1i}\Big)\cdot\Big(\sum_j\vec S_{2j}\Big),
$$

第 1 段階ではすべての電子の交換積分が同じ（十分離れている）と仮定し、第 2 段階ではフント結合を仮定した。

強磁性体 $\to$ 最近接：

$$
U_{\rm ex}=-2J_e\vec S_0\cdot\sum_{i=1}^z\vec S_i=-\Big(\frac{2J_e\hbar^2}{g_s^2\mu_B^2}\sum_{i=1}^z\vec\mu_i\Big)\cdot\vec\mu_0 ,
$$

$z$：配位数（電子の磁気モーメントのみ）。括弧内がすなわち内部場 $=\gamma\vec M$。したがって

$$
\gamma\vec M=\frac{2J_e\hbar^2}{g_s^2\mu_B^2}\sum_{i=1}^z\vec\mu_i=\frac{2J_e\hbar^2}{g_s^2\mu_B^2}z\bar{\vec\mu},\qquad \gamma\vec M=\gamma N_A\bar{\vec\mu}\ (\text{モル磁気モーメント})
$$

$$
\Rightarrow\quad \gamma=\frac{2zJ_e\hbar^2}{N_A(g_s\mu_B)^2}.
$$

現象論 $+$ の実験から得られる $\gamma=\dfrac{3k_BT_c}{N_AJ(J+1)(g_J\mu_B)^2}$ と比べ、$J=S$ とすると：

> **【ハイゼンベルク交換とキュリー温度】**
> 
> $$k_BT_c=\frac23z\,[S(S+1)]\,J_e\hbar^2$$
>
> これは妥当である！$T_c\sim1000\,$K、$k_BT_c\sim0.086\,$eV、$J_e\hbar^2\sim0.1\,$eV。
>

交換相互作用の本質：Pauli の原理（Pauli Principle）$\to$ スピンが異なる $\to$ 空間波動関数が異なる $\to$ Coulomb 相互作用が異なる。$J_e>0$、$J_e<0$ の根本的な原因は？

## ヒステリシス現象（$T< T_c$）

![図 5](/posts/solid-magnetism-guide/fig_5.png)

*図中の表記：加反向场达到 = 逆向きの場を加えて到達、后 = …の後、有跳变 = 跳びがある、无初始磁化 = 初期磁化なし*

$E'$、$E$ の 2 つの安定解がある；$E$ のエネルギーは $E'$ より高いと仮定する。

しかしワイスの保磁場の理論は誤りである：低温では $B_c/\gamma=M(0)$、$B_c=\gamma M(0)$ で、保磁場より $10^4\sim10^5$ 大きい。

## なぜうまくいかないのか？（Why it fails？）

原因は 2 つ：磁気異方性と磁区。

**磁気異方性** $\leftarrow$ 交換エネルギーに異方性がある：磁化容易方向がいくつか存在する。

![図 6](/posts/solid-magnetism-guide/fig_6.png)

ワイス理論は状態間にごく弱い障壁があり、臨界点に達するまでは変化しないと仮定する；しかしワイス理論は等方的で、障壁がない。

反転：磁化容易 $\to$ 磁化困難 $\to$ 磁化容易、したがって障壁があり（$\ll$ 分子場）、妥当な保磁力が得られる。（この過程は可逆！）

**磁区.** 各領域はそれぞれの磁化容易方向に沿っている。

![図 7](/posts/solid-magnetism-guide/fig_7.png)

*図中の表記：过渡区 = 遷移領域、畴壁：磁化方向逐渐变化， = 磁壁：磁化の向きが徐々に変化し、、降低畴壁能量 = 磁壁エネルギーを下げる、厚度 = 厚さ*

根本的な原因：自発磁化の静磁エネルギー

$$
w_m=\frac{B^2}{2\mu_0},\qquad W=\frac1{2\mu_0}\int B^2\,\mathrm dV\ \longrightarrow\ \text{逆向きの磁区 2 つで }W\text{ は半減}.
$$

磁区の大きさ $\to$ は、ブロッホ壁エネルギー、弾性応力エネルギー、静磁エネルギーの釣り合いで決まる。外部磁場を加えると磁区は合体する（不可逆）。 大きな試料では、磁区境界の移動 $\to$ がさらに保磁場を下げる。

以上で、磁区と磁気異方性によるワイス理論の修正を説明し、それによってヒステリシス効果を説明した；また分子場の強さについてはハイゼンベルクによる修正がある。

## 6　強磁性スピン波

まだ問題がある：1⃝ $\theta>T_c$ はワイスの平均場では説明できない；2⃝ 低温での磁化。

## 低温磁化の問題

例：$N$ 個のスピン（Spin）$\tfrac12$：

$$
M(T)=N_AJg_J\mu_BB_J(x)=N_A\mu_B\tanh x,\qquad x=\frac{Jg_J\mu_B}{k_BT}B\ \overset{B_{\rm ext}=0}{=\!=}\ \frac{Jg_J\mu_B\gamma M(T)}{k_BT}.
$$

したがって $x\gg1$ の低温条件では

$$
\frac{M(T)}{M(0)}=\frac{e^x-e^{-x}}{e^x+e^{-x}}\approx1-2e^{-2x},\qquad \frac{\Delta M}{M(0)}\approx2e^{-2x}\propto e^{-\frac bT},
$$

$M(T)$ 指数関数的 $\to M(0)$。実験では **Bloch の $T^{3/2}$ 則**（Bloch $T^{3/2}$ law）：$\dfrac{\Delta M}{M(0)}=AT^{3/2}$。 これは平均場には 1 粒子励起しかなく、多体の低エネルギー励起がないためである。

![図 8](/posts/solid-magnetism-guide/fig_8.png)

*図中の表記：饱和磁化 = 飽和磁化、这附近的行为 = この付近の振る舞い*

## 平均場理論の臨界指数

臨界点 $T_c$ での臨界的振る舞い。やはり $N$-スピン $\tfrac12$ 系（System）とする。

![図 9](/posts/solid-magnetism-guide/fig_9.png)

*図中の表記：这附近的行为 = この付近の振る舞い*

$T_c$ 付近では $\tanh x\approx x-\dfrac{x^3}3$ なので

$$
\left\{\begin{aligned} M(T)&=M(0)\tanh x\approx M(0)\Big(x-\frac{x^3}3\Big),\qquad M(0)=N\mu_B\ (\text{飽和}),\\ x&=\frac{\mu_B}{k_BT}B\ \overset{B_{\rm ext}=0}{=\!=}\ \frac{M(T)}{M(0)}\frac{T_c}{T}. \end{aligned}\right.
$$

連立すると外場のないときの磁化が得られる：

$$
\frac{M(T)}{M(0)}=\Big[\frac{M(T)}{M(0)}\frac{T_c}T\Big]-\frac13\Big[\frac{M(T)}{M(0)}\frac{T_c}T\Big]^3,\qquad \Big[\frac{M(T)}{M(0)}\Big]^2\approx3\Big(\frac T{T_c}\Big)^3\Big(\frac{T_c}T-1\Big),
$$

> **【平均場の臨界指数】**
>
> $M(T)\propto(T_c-T)^{1/2}$、$\beta=\tfrac12$；しかし実験では $\beta_{\text{強磁性}}\approx0.33$。
>
> 高温 $\to T_c$：$\chi=\dfrac{C}{T-T_c}\propto\dfrac1{(T-T_c)^\alpha}$、ワイスの平均場 $\alpha=1$、実験 $\alpha=1.33$；しかも $T\gg T_c$ は $\chi=\dfrac{C}{T-\theta}$、$\theta\neq T_c$。

**根本的な原因：ゆらぎを無視したこと！**

## 低エネルギー集団励起：強磁性スピン波

低エネルギー励起状態へゆらぐ可能性がある。

![図 10](/posts/solid-magnetism-guide/fig_10.png)

*図中の表記：分布 = 分布*

**1 次元ハイゼンベルク模型（1D Heisenberg Model）.** 先のハイゼンベルク交換エネルギー（最近接、n.n.）：

$$
H_{\rm ex}=-2J\sum_{l=1}^N\vec S_l\cdot\vec S_{l+1}=-J\sum_l\vec S_l\cdot(\vec S_{l-1}+\vec S_{l+1}).
$$

$\vec S_l$ を古典的なベクトルとして扱うと、$\vec S_l\cdot\vec S_{l+1}=S^2\hbar^2$（すべて同じ向きに配列）、その全エネルギーは $U_0=-2NJS^2\hbar^2$（$2N$ 対）。

- 基底状態：$\uparrow\uparrow\uparrow\uparrow\cdots\uparrow\uparrow$；

- 第 1 励起状態：$\uparrow\uparrow\uparrow\downarrow\cdots\uparrow\uparrow$？$\Delta E=8JS^2\hbar^2$（2 対が変化、$2S^2\hbar^2\times2$）。

- では（とりあえず古典化（Classicalize）して）  はどうか？ 隣接する各対の相互作用はほんの少しずつしか増えず、最終的に $8JS^2\hbar^2$ よりずっと低くなる。

## スピン波の分散（Dispersion of Spin Wave）

$$
\frac{\mathrm d\vec S_l}{\mathrm dt}=\frac i\hbar J\sum_{l'}\big[\vec S_l,\ \vec S_{l'}\cdot(\vec S_{l'-1}+\vec S_{l'+1})\big],
$$

添字が異なれば交換し、同じ成分どうしも交換する。交換関係から、成分で書くと：

$$
\begin{aligned} \frac{\mathrm dS_l^x}{\mathrm dt}&=\frac i\hbar J\sum_{l'}\Big\{\big[S_l^x,\ S_{l'}^y(S_{l'-1}^y+S_{l'+1}^y)\big]+\big[S_l^x,\ S_{l'}^z(S_{l'-1}^z+S_{l'+1}^z)\big]\Big\}\\ &=2J\big[S_l^y(S_{l-1}^z+S_{l+1}^z)-S_l^z(S_{l-1}^y+S_{l+1}^y)\big], \end{aligned}
$$

$(x,y,z)$ は巡回置換。

非線形 $\longrightarrow$ 低温を考える（線形化）：$S^x,S^y\ll S^z$、$S^z\approx\hbar S$ と近似する。

$$
\left\{\begin{aligned} \frac{\mathrm dS_l^x}{\mathrm dt}&=2J\hbar S\,(2S_l^y-S_{l-1}^y-S_{l+1}^y),\\ \frac{\mathrm dS_l^y}{\mathrm dt}&=-2J\hbar S\,(2S_l^x-S_{l-1}^x-S_{l+1}^x),\\ \frac{\mathrm dS_l^z}{\mathrm dt}&=0 . \end{aligned}\right.
$$

スピン波解 $S_l^z=S$、$S_l^x=u\,e^{i(qla-\omega t)}$、$S_l^y=v\,e^{i(qla-\omega t)}$ をとり、方程式に代入すると：

$$
-i\omega u=2J\hbar S(2-e^{-iqa}-e^{iqa})v=4J\hbar S(1-\cos qa)v,\qquad -i\omega v=-4J\hbar S(1-\cos qa)u .
$$

非自明解 $\to$ $\begin{vmatrix} i\omega & 4J\hbar S(1-\cos qa)\\ -4J\hbar S(1-\cos qa) & i\omega\end{vmatrix}=0$。

> **【分散方程式（Dispersion Equ.）】**
> 
> $$\omega(q)=4J\hbar S(1-\cos qa).$$
>

$\omega(q)$ 波 $\to$ 等価的に**マグノン**（magnon）とみなせ、スピン波の量子 $\hbar\omega(q)$ をもつ。$q=\pi/a$ のときにのみ $\hbar\omega(q)=8J\hbar^2S$ となり、$\uparrow\uparrow\downarrow\uparrow\uparrow\cdots$ と同じであることがわかる； したがって $q\in1$BZ 内では一般に $q$ のエネルギーがより低い。$q$ は離散的な値をとる（有限 / 周期境界）。BE 統計を用いる：$\langle n(q)\rangle=\dfrac1{e^{\hbar\omega(q)/kT}-1}$。

![図 11](/posts/solid-magnetism-guide/fig_11.png)

**スペクトル密度**（spectral density）：

$$
\rho(\omega)=\frac1{(2\pi)^3}\int\frac{\mathrm dS_\omega}{|\nabla_q\omega(\vec q)|}=\frac1{4\pi^2}\Big(\frac1{2J\hbar Sa^2}\Big)^{3/2}\omega^{1/2}.
$$

したがって $\bar E=\int_0^\infty\hbar\omega\,\rho(\omega)\langle n(\omega)\rangle\mathrm d\omega=AT^{5/2}$、比熱 $C_V=\dfrac{\partial\bar E}{\partial T}\propto T^{3/2}$。

磁化率を考える：

$$
\sum_q\langle n(\vec q)\rangle=\frac1{4\pi^2}\Big(\frac1{2J\hbar Sa^2}\Big)^{3/2}\int_0^\infty\frac{\omega^{1/2}}{e^{\hbar\omega/kT}-1}\mathrm d\omega =\frac1{4\pi^2}\Big(\frac{kT}{2J\hbar^2Sa^2}\Big)^{3/2}\int_0^\infty\frac{\sqrt x\,\mathrm dx}{e^x-1}\propto T^{3/2},
$$

$$
\frac{\Delta M}{M(0)}=\frac{\sum_q\langle n(q)\rangle}{NS}\propto T^{3/2},
$$

したがって Bloch の $3/2$ 則を満たす。

## 7　局在磁気モーメント $\to$ 遍歴磁気モーメント

ハイゼンベルクの局在磁気モーメント $\to$ 分子場（とその強さ）を説明；$\to$（スピン波、低エネルギー励起）が臨界現象を説明。

うまくいかないのは？（When it fails？）飽和磁気モーメント $Jg_J\mu_B$、強磁性 $2S\mu_B$、しかし実験と合わない！

局在電子 $\longrightarrow$ **非局在なバンド電子**（itinerant band electrons）（3d 電子も 4s 価電子と同様に遍歴する）：強磁性の磁性の起源。

**交換分裂：$\uparrow$、$\downarrow$ サブバンドの分裂**、自由電子気体と同様。

![図 12](/posts/solid-magnetism-guide/fig_12.png)

正味の磁気モーメント $\propto$ Fermi 面付近の DOS：

$$
M=N(E_F^0)\mu_B^2(B+\gamma M)
$$

（先の常磁性では分子場を導入していなかった；相互作用は MF 近似）。解くと

$$
M=\frac{\mu_B^2N(E_F^0)}{1-\gamma\mu_B^2N(E_F^0)}B,\qquad \chi=\frac{\mu_0M}{B}=\frac{\chi_P^0}{1-\gamma\mu_B^2N(E_F^0)},
$$

$\chi_P^0$：自由電子気体のパウリ常磁性。

$\gamma$ は電子間の Coulomb 相互作用に関係し、$U=2\gamma\mu_B^2$：

> **【ストーナー判定条件（Stoner criterion）】**
> 
> $$\chi=S\chi_P^0,\qquad S=\frac1{1-\frac12UN(E_F^0)}\quad\text{（Stoner factor）}.$$
>
> $1-\frac12UN(E_F^0)=0$ のとき（ストーナー条件）、常磁性はもはや成り立たない $\to$ 強磁性状態。
>

ここまでは、分子場を用いてパウリ常磁性を修正しただけである（パウリ常磁性を使うのは遍歴電子だからである）。

![図 13](/posts/solid-magnetism-guide/fig_13.png)

*図中の表記：带：宽带 = バンド：広いバンド、和 = と、较小 = 比較的小さい、顺磁相稳定 = 常磁性相が安定、带：窄带 = バンド：狭いバンド、较大 = 比較的大きい、铁磁性稳定 = 強磁性が安定*

局在磁気モーメントの強磁性模型（Model）：$T=0$ のとき、$\uparrow\uparrow\uparrow\cdots\uparrow$ はすべて同じ向きに配列する。 非局在化した d、s 軌道が重なると自発磁化は小さくなり（s バンド $N(E_F)$、$U$ が小さい $\to$ 常磁性がより安定）、バンド模型（Model）で磁気モーメントを求めることができる。

## 8　スピン輸送

電荷輸送と比べて、スピン輸送 $\sim$ nm（この範囲ではスピンは変わらない）。

## 1⃝ 電子のトンネル伝導

![図 14](/posts/solid-magnetism-guide/fig_14.png)

*図中の表記：金属隧道结 = 金属トンネル接合、相当于势垒 = ポテンシャル障壁に相当*

トンネル確率

$$
T(E)=\frac{16E(\phi-E)}{\phi^2}\exp\Big(-\frac{2d}\hbar\sqrt{2m(\phi-E)}\Big).
$$

バイアス電圧を加える：フェルミエネルギーが相対的にずれる。全電流は

![図 15](/posts/solid-magnetism-guide/fig_15.png)

$$
\begin{aligned} I(V)&=(-e)\int N_1(E)f(E)N_2(E-eV)[1-f(E-eV)]T(E)\,\mathrm dE\\ &\quad-(-e)\int N_2(E-eV)f(E-eV)N_1(E)[1-f(E)]T(E)\,\mathrm dE\\ &=(-e)\int N_1(E)N_2(E-eV)\,[f(E)-f(E-eV)]\,T(E)\,\mathrm dE , \end{aligned}
$$

$N(E)$：DOS、$f(E)$：FD 分布。低電圧では $eV\ll E_F$ で、$f(E)-f(E-eV)\approx\Big(\dfrac{\partial f}{\partial E}\Big)eV$、$-\dfrac{\partial f}{\partial E}\approx\delta(E-E_F)$。したがって

$$
I(V)=T(E_F)N_1(E_F)N_2(E_F)e^2V ,
$$

低電圧ではオームの法則に従い、トンネル電流はスピンによらない。

## 2⃝ スピン偏極（$50\%\uparrow$、$50\%\downarrow$ ではない）

先には通常の金属を考えた。強磁性金属にすると、電子のバンドが分裂する。

![図 16](/posts/solid-magnetism-guide/fig_16.png)

*図中の表記：带 = バンド*

> **【スピン偏極率】**
> 
> $$P=\frac{N_\uparrow(E_F)-N_\downarrow(E_F)}{N_\uparrow(E_F)+N_\downarrow(E_F)}.$$
>

$E_F$ が異なり、$P$ が異なる（図のとおり）。すると電子はある程度の偏極率をもつ：$P(\mathrm{Fe})=40\%$、$P(\mathrm{Co})=34\%$、$P(\mathrm{Ni})=11\%$。

3d と 4s が重なっているため、s 電子が偏極し、s 電子を媒介として d 電子の交換相互作用が生じうる。磁気トンネル接合。

## 3⃝ スピン依存トンネル伝導

絶縁層の厚さ $d\ll$ スピン拡散長のとき、トンネルでは Pauli の原理も考慮しなければならない。

![図 17](/posts/solid-magnetism-guide/fig_17.png)

*図中の表記：这样，之前电流的计算还应考虑： = こうして、先の電流の計算ではさらに次を考慮すべきである：、不同自旋分开算 = スピンごとに分けて計算、两侧金属磁化状态 = 両側の金属の磁化状態*

低バイアス $eV\ll E_F$：

$$
\begin{aligned} I_P&=T(E_F)\big[N_{1\uparrow}(E_F)N_{2\uparrow}(E_F)+N_{1\downarrow}(E_F)N_{2\downarrow}(E_F)\big]e^2V,\\ I_A&=T(E_F)\big[N_{1\uparrow}(E_F)N_{2\downarrow}(E_F)+N_{1\downarrow}(E_F)N_{2\uparrow}(E_F)\big]e^2V . \end{aligned}
$$

対応する抵抗：

$$
\begin{aligned} &\text{平行磁化}\quad &R_P&=\frac V{I_P}=\Big\{T(E_F)\big[N_{1\uparrow}N_{2\uparrow}+N_{1\downarrow}N_{2\downarrow}\big]e^2\Big\}^{-1},\\ &\text{反平行磁化}\quad &R_A&=\frac V{I_A}=\Big\{T(E_F)\big[N_{1\uparrow}N_{2\downarrow}+N_{1\downarrow}N_{2\uparrow}\big]e^2\Big\}^{-1} \end{aligned}
$$

（各 $N$ はすべて $E_F$ でとる）。$R_P< R_A$ が成り立つ：反平行磁化のとき、多数スピンの占有状態 $\to$ 少数スピンの空状態。

> **【トンネル磁気抵抗（TMR）】**
> 
> $$\mathrm{TMR}=\frac{R_A-R_P}{R_P}=\frac{2P_1P_2}{1-P_1P_2},$$
>
> DOS がずれる前と比べた抵抗の変化率。
>

## 4⃝ スピンバルブ

磁気トンネル接合の両側に、保磁力の異なる（高い・低い）磁性材料を置く：

1.  強い場 $\to$ 平行磁化、$R_P$；$\downarrow$ 抵抗が大きくなる

2.  弱い逆向きの場 $\to$ 低 $H_c$ の材料が逆向きに磁化、$R_A$；$\downarrow$ 抵抗が小さくなる

3.  強い逆向きの場 $\to$ 平行磁化、$R_P$。

磁気センサー素子。例：磁気記録の読み出しヘッド。
