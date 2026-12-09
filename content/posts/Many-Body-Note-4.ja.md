---
title: "😣量子多体ノート(4)｜横磁場 Ising 模型と経路積分形式"
date: 2022-04-24T23:57:42+08:00
draft: false
math: true
tags: ["Many-Body Physics", "Green's Function", "Condensed Matter", "Handwritten Notes"]
categories: ["Physics Notes"]
---

4 月末に試験を 2 つやらかし、どんよりした気分のまま 21 歳を迎えた。全体として、この 1 年はずっとゆるやかな下り坂で、研究・学業・筋トレ・人付き合い・サボりのバランスを取るのに四苦八苦していた。新しい 1 年ではもっとロバストなバランス点を見つけたいし、あとはもう少し楽しく気楽に過ごせたらいいな。

<!--more-->

それでもこの 1 年、知乎の友人たちからたくさん応援してもらった。これからも頑張ります*･゜ﾟ･*:.｡..｡.:*･'(*ﾟ▽ﾟ*)'･*:.｡. .｡.:*･゜ﾟ･*

今回のノートは Roger Melko のオンライン講義を参考にしている：

[PHYS 733 - Quantum Many-Body Physics (W2016) - Roger Melko](https://pirsa.org/C15078)

今回のノートの内容：

横磁場 Ising 模型とその相図、量子 d 次元 Ising 模型と古典 d+1 次元 Ising 模型の対応（Classical-Quantum Correspondence）、多体コヒーレント状態、ボソン場・フェルミオン場およびスピン系の経路積分形式（Path Integral Formalism）。

**手書き原稿（PDF）：**[manybody_04_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/manybody_04/manybody_04_handwritten.pdf)

**LaTeX 組版版（PDF）：**[manybody_04_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/manybody_04/manybody_04_latex.pdf)

> 原文は知乎（中国語）に掲載：<https://zhuanlan.zhihu.com/p/504382585>

---

## 1　トピック：物性（CM）と量子情報（QI）

- **横磁場 Ising 模型**（Transverse-Field Ising Model, TFIM）$\Rightarrow$ 量子／古典対応

- 多粒子の経路積分

- 量子臨界点：普遍性

- $\phi^4$ 理論

- Ising ゲージ理論 Q.C.

- 対角化の数値的手法（格子模型）

**量子（多体）** $\to$ Hilbert 空間に関心がある —— TISE の解：$\hat H|\psi\rangle=E|\psi\rangle$。

**物性（CM）：**

1.  基底状態（GS）の性質；素励起；トポロジカル不変量（GS の性質）。前の 2 項 $\}$ 「ギャップ」：「ギャップがあるかどうか」が重要。

2.  有限温度（Finite-$T$）：$\rho=|\psi\rangle\langle \psi|\ \to\ \rho=\sum_i e^{-\beta E_i}|\psi_i\rangle\langle \psi_i|$。

3.  時間発展：$|\psi,t\rangle=\mathcal U(t,t_0)|\psi,t_0\rangle$、$\mathcal U(t,t_0)=e^{-i\frac{\hat H}{\hbar}(t-t_0)}$。

4.  その他のユニタリな解。

$\Rightarrow$ これらの問題の完全な解 $\Rightarrow$ ハミルトニアンの対角化（spin-$\tfrac12$：$\sim 16$–$20$ 個）

- **近似的（反復的）対角化**：Lanczos $\Rightarrow\ \sim40$

- 級数展開（高温（high-$T$）展開）

- （量子）モンテカルロ：$10^6\sim10^8$

  - 平衡状態

  - フェルミオンの「負符号問題」$\leftarrow$ 深刻な制約

- DMRG — テンソルネットワーク法 — G. Vidal

**QC（量子計算）**

- 量子アニーリング（D-wave）

- **アナログ量子シミュレータ** $N>40$ 量子ビット

- 汎用（ゲート型）QC（強力／汎用）$N>1000$ 量子ビット規模

**多体問題に対する「伝統的」な解析的手法**

- 有効模型

- 低エネルギー（low-$E$）有効理論

## 2　横磁場 Ising 模型

多体基底における単一サイト演算子の行列要素：

$$
\langle \{\sigma_i'\}|S_j^a|\{\sigma_i\}\rangle=\Big(\prod_{i\neq j}\langle \sigma_i'|\sigma_i\rangle\Big)\langle \sigma_j'|S_j^a|\sigma_j\rangle.
$$

> **【TFIM ハミルトニアン】**
> 
> $$\mathcal H=-\sum_{ij}J_{ij}\,\sigma_i^z\sigma_j^z\;-\;h\sum_i\sigma_i^x ,$$
>
> 第 1 項は交換相互作用、第 2 項は横磁場項である。**制限：最近接のみ**、
> 
> $$\mathcal H=-J\sum_{\langle ij\rangle}\sigma_i^z\sigma_j^z-h\sum_i\sigma_i^x .$$
>

**注：TFIM ハミルトニアンの対称性.** **ユニタリ演算子** $\mathcal U=\prod_{j=1}^N\sigma_j^x$（$\mathcal U^2=1$、$\mathcal U$ はエルミート）：

$$
\mathcal U^\dagger\sigma_j^z\mathcal U=-\sigma_j^z,\qquad \mathcal U^\dagger\sigma_j^y\mathcal U=-\sigma_j^y,\qquad \mathcal U^\dagger\sigma_j^x\mathcal U=\sigma_j^x,\qquad [\mathcal U,\mathcal H]=0 .
$$

$(\mathbb 1,\mathcal U)\to$ 置換群 —— $\mathbb Z_2$ 対称性。

他の対称性もありうる：

$$
\begin{array}{lll}
\text{XY-Model }(S=\tfrac12): & H=-\sum_{\langle ij\rangle}\big(S_i^xS_j^x+S_i^yS_j^y\big) & U(1)\ \text{symmetry}\\[2pt]
\text{Heisenberg-Model }(S=\tfrac12): & H=-\sum_{\langle ij\rangle}\vec S_i\cdot\vec S_j & SU(2)\ \text{symmetry}
\end{array}
$$

## 3　TFIM の相図

**例 1** アンサンブル　（カノニカル — スピン数固定）

$$
P(n)=\frac1Z e^{-E_n/kT},\qquad Z=\sum_n e^{-E_n/kT}=\operatorname{Tr}e^{-\beta H},\qquad \langle O\rangle=\frac1Z\operatorname{Tr}\big(O\,e^{-\beta H}\big).
$$

相図を描く（座標 $h/J$–$T/J$）：

![図 1](/posts/many-body-note-4/fig_1.png)

## 3.1　特殊な場合 ①：$h=0$

$d$ 次元超立方格子上の Ising 模型。$T=0\to$ 基底状態：

$$
{}|\uparrow\uparrow\cdots\uparrow\rangle\quad\text{or}\quad|\downarrow\downarrow\cdots\downarrow\rangle\qquad\text{Ferromagnetic phase},\qquad
E=E_0=-NdJ\quad(d:\ \text{dimensionality}).
$$

![図 2](/posts/many-body-note-4/fig_2.png)

*図中の表記：只考虑 = のみを考える、轴 = 軸*

励起 $\to$ $\left|\begin{matrix}\uparrow&\uparrow&\uparrow\\ \uparrow&\downarrow&\uparrow\\ \uparrow&\uparrow&\uparrow\end{matrix}\right\rangle$、$E=E_0+2d\cdot 2J$。

**パラドックス：基底状態には 2 通りの配置がありうる.** $\mathbb Z_2$ 対称性を適用すると：

$$
\begin{aligned}
\langle \sigma_i^z\rangle&=\frac1Z\operatorname{Tr}\big(\sigma^z e^{-\beta H}\big)=\frac1Z\operatorname{Tr}\big(\mathcal U^\dagger\sigma_i^z e^{-\beta H}\mathcal U\big)
=\frac1Z\operatorname{Tr}\big[(\underbrace{\mathcal U^\dagger\sigma_i^z\mathcal U}_{=-\sigma_i^z})(\underbrace{\mathcal U^\dagger e^{-\beta H}\mathcal U}_{=e^{-\beta H}})\big]\\
&=-\langle \sigma_i^z\rangle\quad\Rightarrow\quad\langle \sigma_i^z\rangle=0 .
\end{aligned}
$$

**熱力学極限、$H$ の修正（微小摂動）** $\to$ **SSB**（$\mathbb Z_2$ 対称性の自発的破れ）$\to$ 強磁性（FM）相。

## 3.2　温度をオンにする

**Q：強磁性相は熱ゆらぎに耐えられるか？** **Peierls の議論（1936）**

**$d=1$)** 強磁性の背景中にできる少数相の液滴（droplet）：

$$
\uparrow\uparrow\uparrow\uparrow\,\big|\,\downarrow\downarrow\downarrow\downarrow\,\big|\,\uparrow\uparrow\uparrow\uparrow\uparrow
\qquad E=E_0+(4J)\quad\text{indep.\ of size of droplet}
$$

**重要なのはそれだけではない。**

自由エネルギー：$F=E-TS$（系は $F$ を最小化するように選ぶ）。

**サイズ $L$ の液滴に伴うエントロピーの増加**：液滴 1 つ $\to$ 状態 $|\{\sigma_i\}\rangle$ のうち、サイト $i$ が下向きスピンをもつものは何通りあるか？

![図 3](/posts/many-body-note-4/fig_3.png)

> **【$d=1$ の自由エネルギー】**
> 
> $$F=E-TS=4J-T\ln L\ (+E_0)$$
>
> ここで $4J$ は液滴のサイズによらない（1D）。$T\neq0$ では $F$ を最小化するため、より大きな $L$（液滴のサイズ）が好まれる。
>

自由エネルギーを下げる液滴が常に存在する

- 液滴が増殖する

- 任意の $T>0$ で強磁性相が壊れる

- 有限温度の相転移はない

**$d=2$)**

![図 4](/posts/many-body-note-4/fig_4.png)

境界の長さ：$L$、エネルギーコスト $2JL$。

<strong>エントロピーの増加：</strong>ランダムウォークで液滴を構成する。各ステップで 4 通りの選択 $\Rightarrow$ $4^L$ 通りの異なるランダムウォーク。さらなる制約：

1.  $L$ ステップ後に出発点へ戻る；

2.  後戻りしない $\Rightarrow$ 3 方向；

3.  自己交差しない $\Rightarrow$ 各ステップ 2 通り。

$\Downarrow$  **$C^L$ 通りのランダムウォーク**、$\Delta S=kL\ln C$。

> **【$d=2$：有限温度相転移】**
> 
> $$F=E-TS=2JL-TL\ln C\ (+E_0)\qquad\Rightarrow\qquad T_c=\frac{2J}{\ln C},\qquad \begin{cases}T< T_c & \text{FM}\\ T>T_c & \text{Normal}\end{cases}$$
>
> 有限温度の相転移に対応する。$C\in(2,3)$ から $1.82J< T_c<2.89J$ が得られる。
>

**2D Ising 模型（Onsager）**：$T_c\approx2.269J=\dfrac{2J}{\ln(1+\sqrt2)}$。

したがって $d\ge2$ では（横磁場なしの場合）：

![図 5](/posts/many-body-note-4/fig_5.png)

## 4　Lec 03. TFIM の相図

ここまでは $h=0$ だった。では $h\neq0$ なら？$[\sigma^z,H]\neq0$。

## 4.1　小さい $h/J\ll1$：摂動論

![図 6](/posts/many-body-note-4/fig_6.png)

$$
H=H_0+H'=-J\sum_{\langle ij\rangle}\sigma_i^z\sigma_j^z-h\sum_i\big(\sigma_i^++\sigma_i^-\big).
$$

復習：$H_0|\uparrow\uparrow\cdots\uparrow\rangle=E_0|\uparrow\uparrow\cdots\uparrow\rangle$、$|\varphi_0\rangle\equiv|\uparrow\uparrow\cdots\uparrow\rangle$ と書き、$E_0=-NdJ$。

$$
E=E_0+E_1+E_2+\cdots,\qquad
{}|\psi_0\rangle=|\varphi_0\rangle+\underbrace{|\delta\psi\rangle}_{O(h)}+\underbrace{|\delta^2\psi\rangle}_{O(h^2)}+\cdots
$$

$$
H'|\uparrow\uparrow\cdots\uparrow\rangle=-h\sum_i\big(\sigma_i^++\sigma_i^-\big)|\uparrow\uparrow\cdots\uparrow\rangle
=-h\sum_i|\uparrow\uparrow\cdots\underset{i\text{th}}{\downarrow}\cdots\uparrow\uparrow\rangle.
$$

1 次の**エネルギー**補正：$E_1=\langle \uparrow\cdots\uparrow|H'|\uparrow\cdots\uparrow\rangle=0$。

破れた対称性を確認する：$H_0|\uparrow\cdots\downarrow_i\cdots\uparrow\rangle=(E_0+2d\cdot2J)|\uparrow\cdots\downarrow_i\cdots\uparrow\rangle$。

1 次の**波動関数**補正：

$$
{}|\delta\psi\rangle=\frac{H'}{E_0-H_0}|\varphi_0\rangle,\qquad
{}|\psi_0\rangle=|\varphi_0\rangle+|\delta\psi\rangle+\cdots=|\uparrow\cdots\uparrow\rangle+\frac{h}{4dJ}\sum_i|\uparrow\cdots\downarrow_i\cdots\uparrow\rangle.
$$

秩序パラメータ：

$$
\langle \sigma_i^z\rangle=\frac{\langle \psi_0|\sigma_i^z|\psi_0\rangle}{\langle \psi_0|\psi_0\rangle},
$$

$$
\langle \psi_0|\psi_0\rangle=1+\Big(\frac{h}{4dJ}\Big)^2\sum_i\sum_j\langle \cdots\downarrow_i\cdots|\cdots\downarrow_j\cdots\rangle+o(h^2)=1+\Big(\frac{h}{4dJ}\Big)^2N+o(h^2),
$$

$$
\begin{aligned}
\langle \psi_0|\sigma_i^z|\psi_0\rangle&=\langle \varphi_0|\sigma_i^z|\varphi_0\rangle+\underbrace{\langle \varphi_0|\sigma_i^z|\delta\psi\rangle}_{0}+\underbrace{\langle \delta\psi|\sigma_i^z|\varphi_0\rangle}_{0}+\langle \delta\psi|\sigma_i^z|\delta\psi\rangle\\
&\quad+\underbrace{\langle \varphi_0|\sigma_i^z|\delta^2\psi\rangle}_{0}+\underbrace{\langle \delta^2\psi|\sigma_i^z|\varphi_0\rangle}_{0}+o(h^2)\\
&=1+\Big(\frac{h}{4dJ}\Big)^2\sum_j\sum_{j'}\langle\cdots\downarrow_j\cdots|\underbrace{\sigma_i^z|\cdots\downarrow_{j'}\cdots\rangle}_{(1-2\delta_{ij'})|\cdots\downarrow_{j'}\cdots\rangle}
=1+\Big(\frac{h}{4dJ}\Big)^2(N-2).
\end{aligned}
$$

> **【小さい $h$：秩序パラメータ】**
> 
> $$\langle \sigma_i^z\rangle=\frac{1+\big(\frac{h}{4dJ}\big)^2(N-2)+\cdots}{1+\big(\frac{h}{4dJ}\big)^2N+\cdots}=1-2\Big(\frac{h}{4dJ}\Big)^2+\cdots$$
>
> 秩序は非ゼロで、$-h^2$ の形で減少する。
>

![図 7](/posts/many-body-note-4/fig_7.png)

## 4.2　大きい $h$ の極限：摂動的アプローチ

$$
H=H_0+H'=-h\sum_i\sigma_i^x-J\sum_{\langle ij\rangle}\sigma_i^z\sigma_j^z .
$$

**$J=0$** $\Rightarrow$ $|\psi_0\rangle=|\rightarrow\rightarrow\rightarrow\cdots\rightarrow\rangle=\bigotimes_{i=1}^N\frac{1}{\sqrt2}\big(|\uparrow\rangle_i+|\downarrow\rangle_i\big)$ $\Rightarrow$ $\langle \sigma_i^z\rangle=0$、これは摂動論のすべての次数で成り立つ。

![図 8](/posts/many-body-note-4/fig_8.png)

*図中の表記：均为 = いずれも*

厳密解は不可能で、数値的にしか解けない。

## 5　TFIM の古典／量子対応

$$
H=-J\sum_{\langle ij\rangle}\sigma_i^z\sigma_j^z-h\sum_i\sigma_i^x\quad\text{(}d\text{ dimensional)}
$$

$\Downarrow$ **$d+1$ 次元の古典模型（Ising）に関係づける**。

量子力学の「問題点」は、分配関数の評価が難しいことである：

$$
Z=\operatorname{Tr}e^{-\beta H}=\operatorname{Tr}e^{-\beta H_0-\beta H_1}\qquad\text{{（多体基底をすべて書き下すことはできない）}}
$$

**古典／量子対応 $\Leftrightarrow$ Trotter 分解.** $\beta=\frac1{k_BT}$、$\epsilon=\frac{\beta}{M}$（$M$：ある大きな整数）。**$\beta$ を固定し、$M\to\infty\Rightarrow\epsilon\to0$**、$\epsilon$ を摂動パラメータとする：

$$
\begin{aligned}
Z&=\operatorname{Tr}\big(e^{-\epsilon H}\big)^{\beta/\epsilon},\\
\epsilon\ll1\ \Rightarrow\ e^{-\epsilon H}&\simeq1-\epsilon H+O(\epsilon^2)=1-\underbrace{\epsilon H_0}_{\text{Ising}}-\underbrace{\epsilon H_1}_{\text{TF}}+O(\epsilon^2)
\simeq e^{-\epsilon H_0+O(\epsilon^2)}\,e^{-\epsilon H_1+O(\epsilon^2)},
\end{aligned}
$$

すると $Z=\operatorname{Tr}\big(e^{-\beta H}\big)\simeq\operatorname{Tr}\big(e^{-\epsilon H_0}e^{-\epsilon H_1}\big)^M$（$O(\epsilon^2)$ の項を無視）。

復習：$\{\sigma_i^z\}$ 基底では $\mathbb 1=\sum_{\{\sigma_i^z=\pm1\}}|\{\sigma_i\}\rangle\langle \{\sigma_i\}|$、$\operatorname{Tr}O=\sum_{\{\sigma_i^z=\pm1\}}\langle \{\sigma_i\}|O|\{\sigma_i\}\rangle$。$M$ 個の因子の間に $\mathbb 1$ を挿入する：

$$
\begin{aligned}
Z&=\sum_{\{\sigma_i\}}\langle \{\sigma_i\}|\underbrace{\big(e^{-\epsilon H_0}e^{-\epsilon H_1}\big)\big(e^{-\epsilon H_0}e^{-\epsilon H_1}\big)\cdots\big(e^{-\epsilon H_0}e^{-\epsilon H_1}\big)}_{M}|\{\sigma_i\}\rangle
\qquad(\sigma_i(\beta)=\sigma_i(0))\\
&=\Big[\prod_\tau\sum_{\{\sigma_i(\tau)\}}\Big]\prod_\tau\langle \{\sigma_i^z(\tau+\epsilon)\}|e^{-\epsilon H_0}e^{-\epsilon H_1}|\{\sigma_i^z(\tau)\}\rangle\qquad\text{(Path Integral)}
\end{aligned}
$$

ここで行列要素を考える（注：下式の 2 行目では 2 つの指数因子の順序を入れ替えている。$O(\epsilon^2)$ の精度では 2 通りの順序は同等であり、以下の右欄でも $e^{-\epsilon H_1}e^{-\epsilon H_0}$ と書く）：

$$
\begin{aligned}
\langle \{\sigma_i^z(\tau+\epsilon)\}|e^{-\epsilon H_0}e^{-\epsilon H_1}|\{\sigma_i^z(\tau)\}\rangle
&=\langle \{\sigma_i'\}|e^{\epsilon h\sum_i\sigma_i^x}\,e^{\epsilon J\sum_{\langle ij\rangle}\sigma_i^z\sigma_j^z}|\{\sigma_i\}\rangle\\
&=\underbrace{\langle \{\sigma_i'\}|e^{\epsilon h\sum_i\sigma_i^x}|\{\sigma_i^z\}\rangle}_{X=\prod_{j=1}^N\langle \{\sigma'\}|e^{\epsilon h\sigma_j^x}|\{\sigma\}\rangle}\;e^{\epsilon J\sum_{\langle ij\rangle}\sigma_i^z\sigma_j^z}.
\end{aligned}
$$

**$e^{\epsilon h\sigma_j^x}=\cosh(\epsilon h\sigma_j^x)+\sinh(\epsilon h\sigma_j^x)$**（$\sigma_j^x=\pm1$）$=\cosh(\epsilon h)+\sigma_j^x\sinh(\epsilon h)$、したがって

$$
X=\prod_{j=1}^N\langle \{\sigma_i'\}|\cosh(\epsilon h)\mathbb 1+\sinh(\epsilon h)\sigma_j^x|\{\sigma_i\}\rangle
=\prod_{j=1}^N\langle \sigma_j^{z\prime}|\cosh(\epsilon h)\mathbb 1+\sinh(\epsilon h)\sigma_j^x|\sigma_j^z\rangle,
$$

$$
C_{\sigma'\sigma}=\begin{cases}\cosh(\epsilon h), & \sigma'\sigma=1\ \ (\text{同じ }\sigma_j^z\sigma_j^{z\prime})\\ \sinh(\epsilon h), & \sigma'\sigma=-1\ \ (\text{異なる }\sigma_j^z\sigma_j^{z\prime})\end{cases}
$$

**行列要素を** $C_{\sigma'\sigma}=A\,e^{K_2\sigma'\sigma}$ **の形に書き**、$K$ と $A$ について解く：

$$
\left.\begin{aligned}Ae^{K_2}&=\cosh(\epsilon h)\\ Ae^{-K_2}&=\sinh(\epsilon h)\end{aligned}\right\}
\ \Rightarrow\
\begin{cases}A=\sqrt{\cosh(\epsilon h)\sinh(\epsilon h)}=\sqrt{\tfrac12\sinh(2\epsilon h)}\\[2pt] K_2=\tfrac12\ln\coth(\epsilon h)\end{cases}
$$

すると

$$
\langle \{\sigma_i'\}|e^{-\epsilon H_1}e^{-\epsilon H_0}|\{\sigma_i\}\rangle
=A^N\exp\Big[K_2\sum_{i=1}^N\sigma_i'\sigma_i+K_1\sum_{\langle ij\rangle}\sigma_i\sigma_j\Big],\qquad K_1=\epsilon J,
$$

ここで $K_2$ 項：同じ空間位置・異なる時刻（$\tau+\epsilon$ と $\tau$）；$K_1$ 項：同時刻・異なる空間位置（最近接）。

**Trotter 分解：**$\epsilon=\beta/M$、$\epsilon M=\beta$；整数 $l=0,1,2,\dots,M-1$、$\tau=0,\epsilon,\dots,\beta-\epsilon$（$\tau_l=l\epsilon$）。

$$
\begin{aligned}
Z&=\Big[\prod_{l=0}^{M-1}\sum_{\{\sigma_i(l)\}}\Big]\prod_{l=0}^{M-1}\langle \{\sigma_i((l+1)\epsilon)\}|e^{-\epsilon H_0}e^{-\epsilon H_1}|\{\sigma_i(l\epsilon)\}\rangle\\
&=\prod_{l=0}^{M-1}\sum_{\{\sigma_i(\tau_l)\}}\prod_{l=0}^{M-1}\langle \{\sigma_i(\tau_l+\epsilon)\}|e^{-\epsilon H_0}e^{-\epsilon H_1}|\{\sigma_i(\tau_l)\}\rangle,\\
\langle \{\sigma_i'\}|e^{-\epsilon H_0}e^{-\epsilon H_1}|\{\sigma_i\}\rangle
&=A^N\exp\Big[K_2\sum_i\sigma_i'\sigma_i+K_1\sum_{\langle ij\rangle}\sigma_i\sigma_j\Big]
=A^N\Big(\prod_{i=1}^Ne^{K_2\sigma_i'\sigma_i}\Big)e^{K_1\sum_{\langle ij\rangle}\sigma_i\sigma_j}.
\end{aligned}
$$

> **【$d+1$ 次元古典 Ising 模型】**
> 
> $$\begin{aligned} Z=A^{MN}\Big[\prod_{l=0}^{M-1}\sum_{\{\sigma_i(l)\}}\Big]\prod_{l=0}^{M-1} \exp\Big[&K_2\sum_i\underbrace{\sigma_i(\tau_l)\sigma_i(\tau_l+\epsilon)}_{\text{same site, diff.\ }\tau}\\ &+K_1\sum_{\langle ij\rangle}\underbrace{\sigma_i(\tau_l)\sigma_j(\tau_l)}_{\text{same }\tau\text{, diff.\ site}}\Big] \end{aligned}$$
>
> すべての $\sigma$ は古典的な c 数である。虚時間の 1 次元が加わり、$K_2$ は $\tau$ 方向の結合強度とみなせる。
>

![図 9](/posts/many-body-note-4/fig_9.png)

したがって、$Z$ で見れば $d$ 次元 TFIM は $d+1$ 次元の古典 Ising 模型である。

> **【まとめ】**
>
> $d$ 次元 TFIM $\longleftrightarrow$ $d+1$ 次元古典 Ising

- ただし異方性がある。

- 異方性が古典 Ising 模型の振る舞いを本質的に変えないなら、古典・量子の両模型は同じ理論で理解できる。$\Rightarrow$ 70 年代の物理（PHY 70s）

- $d$ 次元模型の量子統計力学は、**常に** $d+1$ 次元の何らかの古典統計力学の問題として定式化し直すことができる **（量子モンテカルロ）**。

## 6　コヒーレント状態

**コヒーレント状態**（coherent states）：第二量子化された演算子 $(a^\dagger,a)$ の経路積分表示に必要となる。蓄積する位相をできるだけ吸収してくれるような、適切な固有状態の組を選ぶ：

$$
{}|\psi\rangle=\sum_{n_1,n_2,\dots}C_{n_1n_2\cdots}|n_1n_2\cdots\rangle,\qquad |n_1n_2\cdots\rangle=\frac{(a_1^\dagger)^{n_1}\cdots}{\sqrt{n_1!}\cdots}|0\rangle .
$$

> **【コヒーレント状態】**
>
> $|\varphi\rangle$ がコヒーレント状態であるとは、$a_i|\varphi\rangle=\varphi_i|\varphi\rangle$ が成り立つこと（iff）をいう。

## 6.1　まずはボソン

$\varphi=\{\varphi_i\}$ は複素数の組であり、$|\varphi\rangle\equiv e^{\sum_i\varphi_ia_i^\dagger}|0\rangle$。

いくつかの性質：$\langle \varphi|a_i^\dagger=\langle \varphi|\varphi_i^*$、$\langle \varphi|=\langle 0| e^{\sum_i\varphi_i^*a_i}$。

$a_i^\dagger$ は $|\varphi\rangle$ にどう作用するか？$a_i^\dagger|\varphi\rangle=a_i^\dagger e^{\sum_j\varphi_ja_j^\dagger}|0\rangle=\frac{\partial}{\partial\varphi_i}e^{\sum_j\varphi_ja_j^\dagger}|0\rangle=\frac{\partial}{\partial\varphi_i}|\varphi\rangle$。同様に $\langle \varphi|a_i=\frac{\partial}{\partial\varphi_i^*}\langle \varphi|$。

2 つの状態の重なりは？$\langle \varphi|\varphi'\rangle=\langle \{\varphi_i\}|\{\varphi_i'\}\rangle$。まず 1 つのラベルで考える：

$$
{}|\varphi_i\rangle=e^{\varphi_ia_i^\dagger}|0\rangle=\sum_{n_i}\frac{\varphi_i^{n_i}}{n_i!}(a_i^\dagger)^{n_i}|0\rangle=\sum_{n_i}\frac{\varphi_i^{n_i}}{\sqrt{n_i!}}\cdot\frac{(a_i^\dagger)^{n_i}}{\sqrt{n_i!}}|0\rangle=\sum_{n_i}\frac{\varphi_i^{n_i}}{\sqrt{n_i!}}|n_i\rangle,
$$

$$
\Rightarrow\ \langle \varphi_i|\varphi_j\rangle=\sum_{n_i}\sum_{n_j}\frac{(\varphi_i^*)^{n_i}}{\sqrt{n_i!}}\langle n_i|\frac{(\varphi_j)^{n_j}}{\sqrt{n_j!}}|n_j\rangle=\sum_n\frac{(\varphi_i^*\varphi_j)^n}{n!}=e^{\varphi_i^*\varphi_j},
$$

$$
\Rightarrow\ \text{一般化して }\{\varphi_i\},\{\varphi_j\}:\ \langle \varphi|\varphi'\rangle=e^{\sum_i\varphi_i^*\varphi_i'} .
$$

最後に、コヒーレント状態は Fock 空間における状態の**過完全系**をなす：

> **【ボソンの完全性】**
> 
> $$\int\prod_i\frac{d\varphi_i^*d\varphi_i}{2\pi i}\,e^{-\sum_i\varphi_i^*\varphi_i}|\varphi\rangle\langle \varphi|=\mathbb 1_{\text{Fock}}=\mathbb 1 .$$
>

測度：$\dfrac{d\varphi_i^*d\varphi_i}{2\pi i}=\dfrac{d(\mathrm{Re}\,\varphi_i)\,d(\mathrm{Im}\,\varphi_i)}{\pi}$。

**例 1** 一般の状態 $|\psi\rangle$　 $\displaystyle|\psi\rangle=\int\prod_i\frac{d\varphi_i^*d\varphi_i}{2\pi i}e^{-\sum_i\varphi_i^*\varphi_i}\,\underbrace{\psi(\varphi^*)}_{\langle \varphi|\psi\rangle}|\varphi\rangle$。

## 6.2　フェルミオンのコヒーレント状態

$a_i|\eta\rangle=\eta_i|\eta\rangle$：

$$
\begin{aligned}
&a_\alpha a_\beta|\eta\rangle=a_\alpha\eta_\beta|\eta\rangle=(\pm)\eta_\beta\eta_\alpha|\eta\rangle;\\
&\text{反交換子 }\{a_i,a_j\}=0\ \Rightarrow\ a_\alpha a_\beta|\eta\rangle=-a_\beta a_\alpha|\eta\rangle=(\mp)\eta_\alpha\eta_\beta|\eta\rangle.
\end{aligned}
$$

コヒーレント状態を定義するには $\to$ 固有状態（の固有値）が反交換しなければならない：**Grassmann 数** $\to$ 新しい代数 $\mathcal A$、生成元 $\eta_\alpha$（$\alpha=1,2,\dots$ は何らかの添字）で指定される：$c_0+c_1\eta_1+\cdots\in\mathcal A$。

- 積の結合律：$(\eta_i\eta_j)\eta_k=\eta_i(\eta_j\eta_k)$。

- 共役演算をもつ代数が必要である；共役を定義するには $n=2p$（生成元の数）が必要：

$$
(\eta_\alpha)^*\equiv\eta_\alpha^*,\quad(\eta_\alpha^*)^*=\eta_\alpha\quad\overset{\text{同値}}{\Longleftrightarrow}\quad\overline{(\eta_\alpha)}=\bar\eta_\alpha,\quad\overline{(\bar\eta_\alpha)}=\eta_\alpha;\qquad (c\eta_\alpha)^*=c^*\eta_\alpha^* .
$$

- 生成元を 2 つに制限する：$\eta,\eta^*$ または $\eta,\bar\eta$、基底は $(1,\eta,\eta^*,\eta\eta^*)$。すると

$$
A=c_0+c_1\eta+c_2\eta^*+c_3\eta^*\eta\in\mathcal A,
$$

$$
\text{{あるいは} }A=c_0+c_1\eta+c_2\bar\eta+c_3\bar\eta\eta\in\mathcal A\quad(\bar\eta=\eta^*).
$$

$\left\{\begin{array}{l}\text{Grassmann 数の関数}\\ \text{微積分の諸要素}\end{array}\right.$ を定義する。

## 6.3　Grassmann 数の微積分

**微分：** $\dfrac{\partial\eta}{\partial\eta}=1$、$\dfrac{\partial1}{\partial\eta}=0$、$\dfrac{\partial\eta_i}{\partial\eta_j}=\delta_{ij}$；反交換関係と整合する：$\dfrac{\partial}{\partial\eta}(\bar\eta\eta)=-\dfrac{\partial}{\partial\eta}(\eta\bar\eta)=-\bar\eta$。すると

$$
\frac{\partial A}{\partial\eta}=c_1\frac{\partial\eta}{\partial\eta}+c_3\frac{\partial}{\partial\eta}(\bar\eta\eta)=c_1-c_3\bar\eta,\qquad
\frac{\partial A}{\partial\bar\eta}=c_2+c_3\eta,
$$

$$
\frac{\partial}{\partial\bar\eta}\frac{\partial}{\partial\eta}A=-c_3,\qquad \frac{\partial}{\partial\eta}\frac{\partial}{\partial\bar\eta}A=c_3
\qquad\Rightarrow\qquad\text{{したがって} }\Big\{\frac{\partial}{\partial\eta},\frac{\partial}{\partial\bar\eta}\Big\}=0 .
$$

**積分：**

$$
\int d\eta\,\eta=1,\quad\int d\bar\eta\,\bar\eta=1\quad\&\quad\int d\eta\,1=0,\quad\int d\bar\eta\,1=0;
$$

$$
f(\eta)=f_0+f_1\eta\ \Rightarrow\ \int d\eta\,f(\eta)=f_1,\quad \frac{\partial}{\partial\eta}f(\eta)=f_1 .
$$

積分 $=$ 微分。すると

$$
\int d\eta\,A=c_1-c_3\bar\eta,\qquad \int d\bar\eta\,A=c_2+c_3\eta,\qquad \int d\bar\eta\int d\eta\,A=-\int d\eta\int d\bar\eta\,A=-c_3 .
$$

## 6.4　フェルミオン・コヒーレント状態

$a_i|\eta\rangle=\eta_i|\eta\rangle$。第二量子化に合わせて代数を変更する：$\{\eta_i,a_i\}=0$。

$$
\begin{aligned}
a_ie^{-\eta_ia_i^\dagger}|0\rangle&=a_i\big(1-\eta_ia_i^\dagger+\cdots\big)|0\rangle\\
&=\big(a_i-a_i\eta_ia_i^\dagger\big)|0\rangle=\eta_ia_ia_i^\dagger|0\rangle=\eta_i\big(1-a_i^\dagger a_i\big)|0\rangle\\
&=\eta_i|0\rangle=\eta_i\big(1-\eta_ia_i^\dagger\big)|0\rangle=\eta_ie^{-\eta_ia_i^\dagger}|0\rangle\qquad(\eta^2=0).
\end{aligned}
$$

> **【フェルミオン・コヒーレント状態】**
> 
> $$|\eta\rangle=e^{-\sum_i\eta_ia_i^\dagger}|0\rangle,\qquad \langle \eta|=\langle 0|e^{-\sum_ia_i\bar\eta_i}=\langle 0|e^{\sum_i\bar\eta_ia_i}.$$
>

Grassmann 数のガウス積分は異なる：

$$
\int d\bar\eta\,d\eta\,e^{-\bar\eta\eta}=\int d\bar\eta\,d\eta\,(1-\bar\eta\eta)=1 .
$$

したがって**完全性関係**の分母には $\pi$ が現れない：

> **【完全性（ボソン／フェルミオンの統一表記）】**
>
> $\psi=\varphi$（ボソン）または $\eta$（フェルミオン）：
> 
> $$\int d(\bar\psi,\psi)\,e^{-\sum_i\bar\psi_i\psi_i}|\psi\rangle\langle \psi|=\mathbb 1_F,\qquad d(\bar\psi,\psi)=\prod_i\frac{d\bar\psi_id\psi_i}{\pi^{(1+\rho)/2}},\qquad \begin{cases}\rho=-1 & \text{fermion}\\ \rho=1 & \text{boson}\end{cases}$$
>

フェルミオン・コヒーレント状態の重なり：

$$
\langle \eta|\eta'\rangle=\prod_i\langle 0|(1-a_i\bar\eta_i)(1-\eta_i'a_i^\dagger)|0\rangle=\prod_i\big[\langle 0|0\rangle+\langle 0|a_i\bar\eta_i\eta_i'a_i^\dagger|0\rangle\big]
$$

$$
=\prod_i\big[1+\langle 0|\bar\eta_i\eta_i'a_ia_i^\dagger|0\rangle\big]=\prod_i(1+\bar\eta_i\eta_i')=e^{\sum_i\bar\eta_i\eta_i'} .
$$

## 7　コヒーレント状態経路積分

> **【コヒーレント状態の基本性質（$\psi$：ボソン $\varphi$ またはフェルミオン $\eta$）】**
> 
> $$\begin{aligned} &\text{定義：}\ |\psi\rangle=e^{\rho\sum_i\psi_ia_i^\dagger}|0\rangle,\\ &a_i|\psi\rangle=\psi_i|\psi\rangle,\qquad \langle \psi|a_i=\frac{\partial}{\partial\bar\psi_i}\langle \psi|,\qquad a_i^\dagger|\psi\rangle=\rho\frac{\partial}{\partial\psi_i}|\psi\rangle,\qquad \langle \psi|a_i^\dagger=\langle \psi|\bar\psi_i,\\ &\text{重なり：}\ \langle \psi|\psi'\rangle=\exp\Big(\sum_i\bar\psi_i\psi_i'\Big),\qquad\text{完全性（上述）}. \end{aligned}$$
>

$\langle \psi|a_i$ は $\bar\psi_i$ についての微分であることに注意。目標：第二量子化形式のハミルトニアンから出発する。例えば $H_0=\sum_k\frac{\hbar^2k^2}{2m}a_k^\dagger a_k$、$H_{\text{int}}=\sum_{ij}h_{ij}a_i^\dagger a_j+\sum_{ijkl}V_{ijkl}a_i^\dagger a_j^\dagger a_ka_l$。

<strong></strong>分配関数<strong></strong>：$Z=\operatorname{Tr}e^{-\beta(\hat H-\mu\hat N)}=\sum_{\{n\}}\langle n|e^{-\beta(\hat H-\mu\hat N)}|n\rangle$。

$$
\begin{aligned}
&\text{ボソン：}\ \langle n|\psi\rangle\langle \psi|n\rangle=\langle \psi|n\rangle\langle n|\psi\rangle;\\
&\text{フェルミオン：}\ \langle n|\psi\rangle\langle \psi|n\rangle=\langle -\psi|n\rangle\langle n|\psi\rangle\quad\Big(\langle -\psi|=\langle 0|e^{-\sum_i\bar\psi_ia_i}\Big)
\end{aligned}
$$

$$
\Rightarrow\quad \langle n|\psi\rangle\langle \psi|n\rangle=\langle \rho\psi|n\rangle\langle n|\psi\rangle.
$$

$\mathbb 1_F$ を挿入する：

$$
\begin{aligned}
Z&=\sum_n\langle n|e^{-\beta(\hat H-\mu\hat N)}|n\rangle\\
&=\int d(\bar\psi,\psi)\,e^{-\sum_i\bar\psi_i\psi_i}\sum_n\langle n|\psi\rangle\langle \psi|e^{-\beta(H-\mu N)}|n\rangle\\
&=\int d(\bar\psi,\psi)\,e^{-\sum_i\bar\psi_i\psi_i}\sum_n\langle \rho\psi|e^{-\beta(H-\mu N)}|n\rangle\langle n|\psi\rangle\\
&=\int d(\bar\psi,\psi)\,e^{-\sum_i\bar\psi_i\psi_i}\langle \rho\psi|e^{-\beta\tilde H}|\psi\rangle,\qquad\tilde H\equiv H-\mu N .
\end{aligned}
$$

$\operatorname{Tr}e^{-\beta\tilde H}=\operatorname{Tr}\big(e^{-\Delta\tau\tilde H}e^{-\Delta\tau\tilde H}e^{-\Delta\tau\tilde H}\cdots e^{-\Delta\tau\tilde H}\big)$、隣り合う 2 つの因子の間ごとに $\mathbb 1$ を挿入する：

$$
Z=\prod_\tau\int d\big(\bar\psi(\tau),\psi(\tau)\big)\,e^{-\sum_\tau\sum_i\bar\psi_i(\tau)\psi_i(\tau)}\times
$$

$$
\langle \psi(\beta)|e^{-\Delta\tau\tilde H}|\psi(\beta-\Delta\tau)\rangle\cdots\langle \psi(\Delta\tau)|e^{-\Delta\tau\tilde H}|\psi(0)\rangle,
\qquad \psi(\beta)=\rho\psi(0),
$$

$\rho=1$：ボソン場、周期境界条件（PBC）；$\rho=-1$：フェルミオン場、反周期境界条件（APBC）。

$\Delta\tau\to0$：

$$
\langle \psi'|e^{-\Delta\tau\tilde H}|\psi\rangle=\langle \psi'|(1-\Delta\tau\hat{\tilde H})|\psi\rangle
=e^{-\Delta\tau\tilde H(\bar\psi',\psi)}\langle \psi'|\psi\rangle
$$

$$
=e^{-\Delta\tau\tilde H(\bar\psi',\psi)}e^{\bar\psi'\psi}
\qquad\text{（}\tilde H\text{ は各サイトについての和を含む）}
$$

したがって分配関数は次のように書ける

$$
\begin{aligned}
Z=\int\limits_{\psi(\beta)=\rho\psi(0)}\mathcal D[\bar\psi,\psi]\;&e^{-\sum_\tau\sum_i\bar\psi_i(\tau)\psi_i(\tau)}\\
\times\,&e^{\sum_\tau\left\{\left[\sum_i\bar\psi_i(\tau)\psi_i(\tau-\Delta\tau)\right]-\Delta\tau\tilde H(\bar\psi(\tau),\psi(\tau-\Delta\tau))\right\}},
\end{aligned}
$$

$$
\prod_\tau\int d\big(\bar\psi(\tau),\psi(\tau)\big)=\int\limits_{\psi(\beta)=\rho\psi(0)}\mathcal D(\bar\psi,\psi),
$$

$\psi(\beta)=\rho\psi(0)$：境界条件。

$$
\begin{aligned}
Z=\int\limits_{\psi(\beta)=\rho\psi(0)}\mathcal D[\bar\psi,\psi]&\exp\Big[-\sum_\tau\sum_i\Big(\bar\psi_i(\tau)\big[\psi_i(\tau)-\psi_i(\tau-\Delta\tau)\big]\Big)\Big]\\
&\times\exp\Big[-\sum_\tau\Delta\tau\,\hat H\big(\bar\psi(\tau),\psi(\tau-\Delta\tau)\big)\Big].
\end{aligned}
$$

$\Delta\tau\to0$：$\sum_\tau\Delta\tau\to\int_0^\beta d\tau$、$\bar\psi_i(\tau)\frac{\psi_i(\tau)-\psi_i(\tau-\Delta\tau)}{\Delta\tau}\to\bar\psi_i(\tau)\frac{\partial}{\partial\tau}\psi_i(\tau)$、$\sum_i\bar\psi_i\psi_i\to\bar\psi\psi$。

> **【コヒーレント状態経路積分】**
> 
> $$Z=\int\limits_{\psi(\beta)=\rho\psi(0)}\mathcal D[\bar\psi,\psi]\,\exp\Big[-\int_0^\beta d\tau\,\big(\bar\psi\partial_\tau\psi+\tilde H(\bar\psi,\psi)\big)\Big] =\int\mathcal D[\bar\psi,\psi]\,e^{-S[\bar\psi,\psi]} .$$
>
> **ボソン：PBC；フェルミオン：APBC** $\Rightarrow$ Fourier 変換：$\psi(\tau)=\frac1{\sqrt\beta}\sum_{\omega_n}\psi_ne^{-i\omega_n\tau}$、$\bar\psi(\tau)=\frac1{\sqrt\beta}\sum_{\omega_n}\bar\psi_ne^{i\omega_n\tau}$ $\Rightarrow$ 松原モード：
> 
> $$\text{ボソン：}\ \omega_n=\frac{2n\pi}{\beta}\ \ (e^{i\omega_n\beta}=1),\qquad \text{フェルミオン：}\ \omega_n=\frac{(2n+1)\pi}{\beta}\ \ (e^{i\omega_n\beta}=-1).$$
>

**Q：これらの経路積分は何の役に立つのか？**

- 摂動論を組み立てる：$S=S_0+S_I$ = 非相互作用部分 + 相互作用部分；例えば $\phi^4$ 理論。

- 相関関数 $\langle O_i(t)O_j(t')\rangle$ を計算する、$\langle \cdots\rangle=\frac1Z\operatorname{Tr}\big(\cdots e^{-\beta(H-\mu N)}\big)$ $\Rightarrow$ 物理的な応答関数。

**応答関数と相関関数の関係：**

- 例：磁場と結合したスピン：$\langle \vec\sigma(x_1,t_1)\vec\sigma(x_2,t_2)\rangle\xrightarrow{\text{F.T.}}\chi(\vec p,\omega)$。

- 例：輸送係数：**輸送における散逸 $\to$ ある演算子の熱力学的ゆらぎの行列要素で決まる** —— 揺動散逸定理。

- 例：散乱実験（例えば非弾性散乱）：**構造因子、スペクトル密度関数** $A(\vec q,\omega)$。

## 7.1　経路積分に内在する時間順序

1 粒子の経路積分から出発する：

$$
U(x',t';x,t)=\int\mathcal Dp(t'')\,\mathcal Dx(t'')\,e^{\frac i\hbar\int_t^{t'}[p(t'')\dot x(t'')-\mathcal H(p(t''),x(t''))]dt''}.
$$

**2 つの演算子** $\hat O(x,t_1)$、$\hat O(x,t_2)$ **を考える**（それぞれ $t_1/t_2$ に作用）、$t_1\ge t_2$：

$$
\begin{aligned}
&\langle x'|T_t\,\hat O(x,t_1)\hat O(x,t_2)\,e^{-\frac i\hbar\int_t^{t'}Hdt''}|x\rangle\\
&\overset{\text{時間順序}}{=}\langle x'|e^{-\frac i\hbar\int_{t_1}^{t'}Hdt}\,\hat O(x,t_1)\,e^{-\frac i\hbar\int_{t_2}^{t_1}Hdt}\,\hat O(x,t_2)\,e^{-\frac i\hbar\int_t^{t_2}Hdt}|x\rangle\\
&=\lim\int\prod_{k=1}^{N-1}dx_k\,\langle x'|e^{-\frac{i\epsilon}{\hbar}H}\cdots|x_m\rangle\langle x_m|\hat O(x,t_1)e^{-\frac{i\epsilon}{\hbar}H}|x_{m-1}\rangle\langle x_{m-1}|\cdots\\
&\qquad\cdots|x_n\rangle\langle x_n|\hat O(x,t_2)e^{-\frac{i\epsilon}{\hbar}H}|x_{n-1}\rangle\langle x_{n-1}|\cdots|x\rangle\\
&=\int\mathcal D[p(t'')]\,\mathcal D[x(t'')]\;\underbrace{O(x(t_1))\,O(x(t_2))}_{\text{c 数}}\;e^{\frac i\hbar\int_t^{t'}dt\,(p\dot x-H)} .
\end{aligned}
$$

汎関数積分の構成には、各演算子がそれぞれ対応する時刻に挿入された $\int dx(t)|x(t)\rangle\langle x(t)|$ に作用することが暗に含まれている $\Rightarrow$ 時間順序積 $\Rightarrow$ 物理的な応答関数はそれらを用いて評価すべきである。

## 7.2　$\hat O$ が場の演算子の場合：温度グリーン関数

$$
\mathcal G(\vec r,\vec r';\tau,\tau')=-\langle T_\tau\psi(\vec r,\tau)\psi^\dagger(\vec r',\tau')\rangle=
\begin{cases}-\langle \psi(\vec r,\tau)\psi^\dagger(\vec r',\tau')\rangle, & \tau>\tau'\\ -\langle \psi^\dagger(\vec r',\tau')\psi(\vec r,\tau)\rangle, & \tau<\tau'\end{cases}
$$

経路積分（P.I.）で書くと：

$$
\mathcal G=-\frac1Z\int\mathcal D\bar\psi\,\mathcal D\psi\;T_\tau\,\psi(\vec r,\tau)\bar\psi(\vec r',\tau')\,e^{-S(\bar\psi,\psi)} .
$$

非相互作用ボソン：$\tilde H(\bar\psi,\psi)=(E-\mu)\bar\psi(\vec r,\tau)\psi(\vec r,\tau)$。**Fourier 共役形**（$\omega_n$：松原振動数）：$\psi(\tau)=\frac1{\sqrt\beta}\sum_{\omega_n}\psi_ne^{-i\omega_n\tau}$、$\bar\psi(\tau)=\frac1{\sqrt\beta}\sum_{\omega_n}\bar\psi_ne^{i\omega_n\tau}$。

**作用を Fourier 変換する**：

$$
S[\bar\psi,\psi]=\int_0^\beta d\tau\big[\bar\psi\partial_\tau\psi+\tilde H_0(\bar\psi,\psi)\big],\qquad
S=\sum_{\omega_n}\bar\psi_n\big[-i\omega_n+(E-\mu)\big]\psi_n ,
$$

$$
\mathcal G(\tau',\tau)=-\frac1\beta\sum_{\omega_{n'}}\sum_{\omega_n}\frac1Z\underbrace{\int\mathcal D[\{\bar\psi_n\},\{\psi_n\}]\,\psi_n\bar\psi_{n'}\,e^{-S[\{\bar\psi_n\},\{\psi_n\}]}}_{\text{{ガウス積分}}}\,e^{+i\omega_{n'}\tau'}e^{-i\omega_n\tau}.
$$

> **【Wick の定理（ガウス積分）】**
> 
> $$\langle x_{i_1}x_{i_2}\rangle=\frac{\int\prod_idx_i\,x_{i_1}x_{i_2}\,e^{-\frac12x^TAx}}{\int\prod_idx_i\,e^{-\frac12x^TAx}}=(A^{-1})_{i_1i_2}$$
>

結果（$\omega_n=\omega_{n'}$ のみが寄与する）：

$$
\mathcal G(\tau',\tau)=\frac1\beta\sum_{\omega_n}\big(i\omega_n-(E-\mu)\big)^{-1}e^{-i\omega_n(\tau-\tau')} .
$$

## 8　スピン・コヒーレント状態とスピン経路積分

スピン空間での任意の回転を、**Euler 角 $\chi,\theta,\phi$ を用いて**定義する：$\hat R_j(\alpha)=e^{-i\hat S_j\alpha}$、任意の回転は

$$
\hat R(\chi,\theta,\phi)=e^{-i\phi\hat S_z}e^{-i\theta\hat S_y}e^{-i\chi\hat S_z}.
$$

$(i\neq j)$：$e^{-i\phi\hat S_i}\hat S_je^{i\phi\hat S_i}=S_j\cos\phi+\epsilon_{ijk}S_k\sin\phi$（$e^{\hat X}\hat Ye^{-\hat X}=\hat Y+[\hat X,\hat Y]+\frac1{2!}[\hat X,[\hat X,\hat Y]]+\cdots$）

$$
\Rightarrow\ \hat R(\chi,\theta,\phi)\hat S_z\hat R^\dagger(\chi,\theta,\phi)=\vec S\cdot\vec\Omega\qquad(\vec\Omega:\ \text{回転後のスピンの向きの単位ベクトル}).
$$

$$
\begin{aligned}
\hat R\hat S_z\hat R^\dagger&=e^{-i\phi S_z}e^{-i\theta S_y}e^{-i\chi S_z}S_ze^{i\chi S_z}e^{i\theta S_y}e^{i\phi S_z}
=e^{-i\phi S_z}e^{-i\theta S_y}S_ze^{i\theta S_y}e^{i\phi S_z}\\
&=e^{-i\phi S_z}\big[S_z\cos\theta+S_x\sin\theta\big]e^{i\phi S_z}
=S_z\cos\theta+S_x\sin\theta\cos\phi+S_y\sin\theta\sin\phi=\vec S\cdot\vec\Omega,\\
\vec\Omega&=(\sin\theta\cos\phi,\ \sin\theta\sin\phi,\ \cos\theta).
\end{aligned}
$$

> **【スピン・コヒーレント状態】**
> 
> $$|g\rangle=|g(\chi,\theta,\phi)\rangle=\hat R(\chi,\theta,\phi)|S,+S\rangle=\hat R|S,\uparrow\rangle,$$
>
> すると $(\vec S\cdot\vec\Omega)|g\rangle=\hat R\hat S_z\hat R^\dagger|g\rangle=\hat R\hat S_z\hat R^\dagger(\hat R|\uparrow\rangle)=S\hat R|\uparrow\rangle=S|g\rangle$。
>

以前のコヒーレント状態とは異なる（**もはや連続的に変わる固有値を与えない**）。**$|g\rangle$ は $\vec\Omega$ 軸方向へのスピン射影が最大となる状態である。**（ここで $\vec\Omega(\tau)$ を経路積分における連続な経路と想像してみよう）

注：$\chi$ は $\vec\Omega$ に入らない $\Rightarrow$ **全体の位相／ゲージ因子**：

$$
\langle g(\chi',\theta',\phi')|g(\chi,\theta,\phi)\rangle=e^{-i(\chi-\chi')S}\langle S,+S|e^{i\theta'S_y}e^{i(\phi'-\phi)S_z}e^{-i\theta S_y}|S,+S\rangle.
$$

しかし少なくとも $g=g'$ なら $\langle g'|g\rangle=1$ である。完全性関係が必要となる：

> **【スピンの完全性】**
> 
> $$\frac{2S+1}{4\pi}\int_0^\pi\sin\theta\,d\theta\int_0^{2\pi}d\phi\,|g(\chi,\theta,\phi)\rangle\langle g(\chi,\theta,\phi)| =\frac{2S+1}{4\pi}\int d\Omega\,|g\rangle\langle g|=\mathbb 1 .$$
>
> $SU(2)$ Lie 群の “Haar” 測度。
>

## 8.1　経路積分

$$
Z=\operatorname{Tr}e^{-\beta H}=\operatorname{Tr}\,e^{-\Delta\tau H}\,\overset{\mathbb 1}{\uparrow}\,e^{-\Delta\tau H}\,\overset{\mathbb 1}{\uparrow}\cdots\overset{\mathbb 1}{\uparrow}\,e^{-\Delta\tau H},
$$

**次に必要なのは行列要素** $\langle g(\tau+\Delta\tau)|e^{-\Delta\tau H}|g(\tau)\rangle$ **である**。例えばサンプルのハミルトニアンとして $H=\vec B\cdot\vec S$ または $H=\vec S_i\cdot\vec S_j$ を考えると：

$$
\begin{aligned}
\langle g(\tau+\Delta\tau)|e^{-\Delta\tau H}|g(\tau)\rangle&\simeq\langle g(\tau+\Delta\tau)|1-\Delta\tau H|g(\tau)\rangle
=\langle g(\tau+\Delta\tau)|g(\tau)\rangle-\Delta\tau\langle g(\tau+\Delta\tau)|H|g(\tau)\rangle\\
&=\big(1-\langle g(\tau)|g(\tau)\rangle\big)+\langle g(\tau+\Delta\tau)|g(\tau)\rangle-\Delta\tau\langle g(\tau+\Delta\tau)|H|g(\tau)\rangle\\
&\simeq\exp\big[\langle g(\tau+\Delta\tau)|g(\tau)\rangle-\langle g(\tau)|g(\tau)\rangle-\Delta\tau\langle g(\tau+\Delta\tau)|H|g(\tau)\rangle\big],
\end{aligned}
$$

$$
Z=\int\mathcal D(g)\exp\Big[-\Delta\tau\sum_\tau\Big(-\frac{\langle g(\tau+\Delta\tau)|g(\tau)\rangle-\langle g(\tau)|g(\tau)\rangle}{\Delta\tau}+\langle g(\tau+\Delta\tau)|H|g(\tau)\rangle\Big)\Big].
$$

$\Delta\tau\to0$ とすると：

> **【スピン経路積分】**
> 
> $$Z\ \xrightarrow{\Delta\tau\to0}\ \int\mathcal D(g)\,\exp\Big[-\int_0^\beta d\tau\,\big(-\langle \partial_\tau g|g\rangle+\langle g|H|g\rangle\big)\Big],$$
>
> $\mathcal D(g)$：無限個の Haar 測度。
>

2 つの部分を別々に見てみよう。

**1) $\langle g|\hat H|g\rangle$**、例えば $\hat H=\vec B\cdot\vec S$ または $\vec S\cdot\vec S$。$\langle g|\vec S|g\rangle=\,?$

$$
\langle g|S_z|g\rangle=S\cos\theta,\qquad \langle g|S_x|g\rangle=S\cos\phi\sin\theta,\qquad \langle g|S_y|g\rangle=S\sin\phi\sin\theta
\ \Rightarrow\ \langle g|\vec S|g\rangle=S\vec\Omega.
$$

$\langle g|\hat H|g\rangle=S\vec B\cdot\vec\Omega$；$\vec B=B\vec e_z$ とすると $\langle g|H|g\rangle=SB\cos\theta$ で、これは**古典的**である —— $d+1$ 次元の経路はこの $\theta$ を追うだけである。

**例 1** Heisenberg ハミルトニアン　 $H=J\sum_{\langle ij\rangle}\vec S_i\cdot\vec S_j$：$\langle g|H|g\rangle=JS^2\sum_{\langle ij\rangle}\vec\Omega_i\cdot\vec\Omega_j$ は**古典的**。

$\Rightarrow$ $\langle \partial_\tau g|g\rangle$ の項がなければ、$Z$ は $d+1$ 次元の古典的な分配関数である。

**2) $\langle \partial_\tau g|g\rangle$：「トポロジカル」な部分.** $|g\rangle=e^{-iS\chi}|\tilde g\rangle$、$|\tilde g\rangle=e^{-i\phi S_z}e^{-i\theta S_y}|S,+S\rangle$ と書く：

$$
\begin{aligned}
S_{\text{topo}}[\theta,\phi]&=-\int_0^\beta d\tau\,\langle \partial_\tau g|g\rangle
=-\int_0^\beta d\tau\,\big\langle\partial_\tau\big(e^{-iS\chi}\tilde g\big)\big|e^{-iS\chi}\tilde g\big\rangle\\
&=\int d\tau\Big(-\langle \partial_\tau\tilde g|\tilde g\rangle-iS\frac{\partial\chi}{\partial\tau}\langle \tilde g|\tilde g\rangle\Big).
\end{aligned}
$$

経路は周期的 $\Rightarrow\int_0^\beta d\tau\big(\frac{\partial\chi}{\partial\tau}\big)=0$ $\Rightarrow$ 経路積分は $\chi$ に依存しない $\Rightarrow$ 経路は 2 次元球面上にある。

$$
S_{\text{topo}}[\theta,\phi]=-\int_0^\beta d\tau\,\langle \partial_\tau\tilde g|\tilde g\rangle,
$$

$$
\begin{aligned}
\langle \partial_\tau\tilde g|&=\Big(\frac{\partial}{\partial\tau}e^{-i\phi S_z}e^{-i\theta S_y}|S,+S\rangle\Big)^\dagger\\
&=\Big(\Big(-i\frac{\partial\phi}{\partial\tau}S_ze^{-i\phi S_z}e^{-i\theta S_y}-i\frac{\partial\theta}{\partial\tau}e^{-i\phi S_z}S_ye^{-i\theta S_y}\Big)|S,+S\rangle\Big)^\dagger .
\end{aligned}
$$

$$
\begin{aligned}
\langle \partial_\tau\tilde g|\tilde g\rangle&=\langle S,+S|\Big(i\frac{\partial\phi}{\partial\tau}e^{i\theta S_y}e^{i\phi S_z}S_z+i\frac{\partial\theta}{\partial\tau}e^{i\theta S_y}S_ye^{i\phi S_z}\Big)\cdot\big(e^{-i\phi S_z}e^{-i\theta S_y}\big)|S,+S\rangle\\
&=\langle S,+S|\,i\frac{\partial\phi}{\partial\tau}e^{i\theta S_y}S_ze^{-i\theta S_y}+i\frac{\partial\theta}{\partial\tau}S_y|S,+S\rangle\\
&=\langle S,+S|\,i\frac{\partial\phi}{\partial\tau}\big(S_z\cos\theta-S_x\sin\theta\big)+i\frac{\partial\theta}{\partial\tau}S_y|S,+S\rangle
=iS\cos\theta\frac{\partial\phi}{\partial\tau}.
\end{aligned}
$$

（$S_x$、$S_y$ の 2 項は $|S,+S\rangle$ での期待値がゼロなので、原稿では消してある。）したがって

$$
S_{\text{topo}}[\phi,\theta]=-\int_0^\beta d\tau\,\langle \partial_\tau\tilde g|\tilde g\rangle=-iS\int_0^\beta d\tau\cos\theta\frac{d\phi}{d\tau}
=-iS\int_{\phi_0}^{\phi_0}\cos\theta(\phi)\,d\phi ,
$$

これは $\vec\Omega(\tau)$ の軌跡のみに依存する。

![図 10](/posts/many-body-note-4/fig_10.png)

$$
d\omega=\int_0^\theta\sin\theta\,d\theta\,d\phi=(1-\cos\theta)\,d\phi=(1-\cos\theta)\frac{d\phi}{d\tau}d\tau,
$$

$$
\omega=\int_0^\beta(1-\cos\theta)\frac{d\phi}{d\tau}d\tau=-\int_0^\beta\cos\theta\frac{d\phi}{d\tau}d\tau\qquad\Big(\text{}\textstyle\int_{\phi_0}^{\phi_0}d\phi=0\text{}\Big).
$$

> **【Berry 位相 = 立体角】**
>
> したがって Berry 位相は（軌跡が囲む）面積である：$S_{\text{topo}}=iS\omega$、$\omega$ は**立体角**（solid angle）。

**$\omega$ は N 極側／S 極側のどちらでも取れる** $\Rightarrow$ $S(4\pi)=2\pi\mathbb Z$ $\Rightarrow$ $S=\frac12\mathbb Z$ スピンの量子化。

あるいは作用を書き直すと：$S_{\text{topo}}=iS\int_0^\beta d\tau\,(1-\cos\theta)\dot\phi$。$(\vec\Omega,\hat\theta,\hat\phi)$：球座標の単位ベクトル、$\dot{\vec\Omega}=\dot\theta\,\hat\theta+\dot\phi\sin\theta\,\hat\phi$。

> **【モノポール形式】**
> 
> $$S_{\text{topo}}=iS\int_0^\beta d\tau\,\dot{\vec\Omega}\cdot\vec A,\qquad \vec A=\frac{1-\cos\theta}{\sin\theta}\,\hat\phi\quad(\text{ベクトルポテンシャル})$$
>
> ベクトルポテンシャルの影響下で運動する「電荷」$S$ の作用；$\vec B=\nabla\times\vec A=\vec\Omega$ $\Rightarrow$ 磁気単極子：粒子は磁気単極子の場を感じる、$\nabla\cdot\vec B=4\pi\rho_m$。
>

$\vec A$ は $-\hat z$ 軸に沿って特異的である **（Dirac ストリング）**。

**これは、経路積分における非自明なトポロジーがスピンの作用に与える特別な寄与の、最も単純な例にすぎない** $\to$ 強磁性 vs. 反強磁性の物理。以上は作用 $S$ における最も単純なトポロジカル項を与える；もっと複雑なトポロジカル項もある：

$\theta$ 項、Wess–Zumino–Witten 項、Chern–Simons 項；IQHE、FQHE、Weyl 半金属。

いずれも経路積分の大域的な幾何に影響されるのであって、局所的な構造によるのではない。

## 8.2　古典的な EOM

経路積分はそのハミルトニアン／ラグランジアンの古典的な作用汎関数を含む $\to$ **停留経路** $\delta S=S[g+\delta g]-S[g]=0$。

$$
Z=\int\mathcal Dg\,e^{-\int_0^\beta d\tau(-\langle \partial_\tau g|g\rangle+\langle g|\hat H|g\rangle)}=\int\mathcal Dg\,e^{-[S_{\text{topo}}(\theta,\phi)+S_B(\theta,\phi)]};
$$

$$
\text{もし } H=\vec B\cdot\vec S\ \Rightarrow\ S_B=S\int_0^\beta d\tau\,\vec B\cdot\vec\Omega.
$$

**1 粒子の経路積分を思い出そう**：$S=\int dt\,\mathcal L(\vec r(t),\dot{\vec r}(t);\vec p(t))$。同様にスピン・コヒーレント状態の経路積分では：**ラグランジアン**

$$
\mathcal L=\mathcal L_{\text{topo}}+\mathcal L_B=iS(1-\cos\theta)\dot\phi+S\vec B\cdot\vec\Omega.
$$

**$\mathcal L_B$ において単位ベクトルを変分し、$\frac{\delta\mathcal L_B}{\delta\theta}$、$\frac{\delta\mathcal L_B}{\delta\phi}$ を得る**：

$$
\vec\Omega=(\sin\theta\cos\phi,\sin\theta\sin\phi,\cos\theta),\qquad
\frac{\delta\vec\Omega}{\delta\theta}=(\cos\theta\cos\phi,\cos\theta\sin\phi,-\sin\theta)=\hat\theta,\qquad
\frac{\delta\vec\Omega}{\delta\phi}=\sin\theta\,\hat\phi .
$$

$$
\Rightarrow\ \frac{\delta\mathcal L_{\text{topo}}}{\delta\theta}=iS\sin\theta\,\dot\phi,\qquad
\frac{\delta\mathcal L_{\text{topo}}}{\delta\phi}=\frac{\delta\mathcal L_{\text{topo}}}{\delta\theta}\frac{\delta\theta}{\delta\tau}\frac{\delta\tau}{\delta\phi}=iS\sin\theta\,\dot\theta\,\frac{\dot\phi}{\dot\phi}=iS\sin\theta\,\dot\theta .
$$

作用の変分から得られる 2 つの式：

$$
\begin{aligned}
&\frac{\delta[S_B+S_{\text{topo}}]}{\delta\theta}=iS\dot\phi\sin\theta+S\hat\theta\cdot\vec B=0,\\
&\frac{\delta[S_B+S_{\text{topo}}]}{\delta\phi}=iS\dot\theta\sin\theta+\sin\theta\,S\hat\phi\cdot\vec B=0\ \Rightarrow\ iS\dot\theta+S\hat\phi\cdot\vec B=0 .
\end{aligned}
$$

![図 11](/posts/many-body-note-4/fig_11.png)

$\dot{\vec\Omega}\cdot\hat\theta=\dot\theta,\qquad \dot{\vec\Omega}\cdot\hat\phi=\sin\theta\,\dot\phi$

$$
\Rightarrow\begin{cases}iS\dot{\vec\Omega}\cdot\hat\phi+S\hat\theta\cdot\vec B=0\\ iS\dot{\vec\Omega}\cdot\hat\theta+S\hat\phi\cdot\vec B=0\end{cases}
\qquad \vec\Omega=\hat\theta\times\hat\phi,\quad \hat\phi=\vec\Omega\times\hat\theta,\quad -\hat\theta=\hat\phi\times\vec\Omega
$$

$$
\Rightarrow\begin{cases}iS\dot{\vec\Omega}\cdot\hat\phi-S\underbrace{(\hat\phi\times\vec\Omega)\cdot\vec B}_{(\vec\Omega\times\vec B)\cdot\hat\phi}=0\\[2pt]
iS\dot{\vec\Omega}\cdot\hat\theta-S\underbrace{(\hat\theta\times\vec\Omega)\cdot\vec B}_{(\vec\Omega\times\vec B)\cdot\hat\theta}=0\end{cases}
\qquad\Rightarrow\qquad \dot{\vec\Omega}=\vec\Omega\times\vec B .
$$

古典的な EOM と比較せよ：**$\dfrac{\partial}{\partial t}\vec S=\vec S\times\vec B$**、$\langle \vec S\rangle=S\vec\Omega$。

## 8.3　多体コヒーレント状態経路積分に向けて

多体のスピン・コヒーレント状態経路積分は、典型的には相互作用を含む。例えば「Heisenberg」模型：

$$
\hat H=\frac12\sum_{ij}J_{ij}\,\hat{\vec S}_i\cdot\hat{\vec S}_j .
$$

## 参考文献

1. Roger Melko. PHYS 733 – Quantum Many-Body Physics (Winter 2016). Lecture recordings, Perimeter Institute, PIRSA C15078.
