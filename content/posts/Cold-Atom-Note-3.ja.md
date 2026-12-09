---
title: "😁冷却原子物理ノート(3)｜相互作用するフェルミ粒子系"
date: 2021-12-06T09:46:52+08:00
draft: false
math: true
tags: ["Cold Atoms", "AMO Physics", "Condensed Matter", "Handwritten Notes"]
categories: ["Physics Notes"]
---

翟荟先生の**冷却原子物理**ノートの続きである。今回はノートの第三部：相互作用するフェルミ粒子系である。

<!--more-->

フェルミ粒子系はボース粒子系とは異なり、波動関数が粒子の交換に対して反対称である。相互作用するフェルミ系は、運動量分布の不連続性、低エネルギー励起にギャップがあるかどうか、基底状態が秩序状態（Ordered State）で対応する秩序変数をもつかどうかによって、三つに分類できる：

1. フェルミ液体（Fermi Liquid）

2. BCS 状態

3. 非フェルミ液体（**フェルミ液体でないからといって非フェルミ液体とは限らない**ことに注意）

本章の主な内容は：Fermi Liquid、BCS、そして BCS-BEC クロスオーバー（Crossing）である。それにしても【高研院の教室】+【午後の一限目】の組み合わせは本当に**眠気を誘いすぎる**と、改めて嘆かずにはいられない。講義に出ていた人なら、私のノートが Chapter を一つまるごと飛ばしていることに気づくはずだ。そのまま寝落ちしたからである（違う）

前の二つの part はこちら～ 議論してみたい方、そして**ついでに私をキャリーしてくれる強者の方**、ぜひご教示を！！！

[冷却原子物理ノート(1)｜単一原子のスペクトル & 二体問題]({{< relref "/posts/Cold-Atom-Note-1.md" >}})

[冷却原子物理ノート(2)｜相互作用するボース粒子系]({{< relref "/posts/Cold-Atom-Note-2.md" >}})

**手書き原稿（PDF）：**[coldatom_03_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/coldatom_03/coldatom_03_handwritten.pdf)

**LaTeX 組版版（PDF）：**[coldatom_03_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/coldatom_03/coldatom_03_latex.pdf)

> 原文は知乎（中国語）に掲載：<https://zhuanlan.zhihu.com/p/441667308>

---

## 1　フェルミ液体

2021-11-08

**自由フェルミ粒子.**

$$
{}|\mathrm{FS}\rangle=\prod_{k< k_F}\hat c_k^\dagger|0\rangle
$$

![図 1](/posts/cold-atom-note-3/fig_1.png)

$$
\hat H=\sum_k(\varepsilon_k-\mu)\hat c_k^\dagger\hat c_k,\qquad \varepsilon_F=\mu=\frac{\hbar^2k_F^2}{2m}.
$$

**励起：**

1.  $k< k_F$、$\hat c_k|\mathrm{FS}\rangle$：ホール、$n_k:1\to0$、$E=-(\varepsilon_k-\mu)=|\varepsilon_k-\mu|$；

2.  $k>k_F$、$\hat c_k^\dagger|\mathrm{FS}\rangle$：粒子、$n_k:0\to1$、$E=|\varepsilon_k-\mu|$。

![図 2](/posts/cold-atom-note-3/fig_2.png)

二つの特徴があり、どちらも同じ $k_F$ のところに現れる：

1.  運動量分布の不連続性（GS）；

2.  ギャップレスなフェルミオン的励起；

これが「**Fermi 面**（Fermi surface）」の特徴である。相互作用を導入した後も、この定義で Fermi 面を定める。

**相互作用がある場合：**

- (1)(2) を保つ $\to$ **Fermi 液体**（Fermi liquid）；

- 秩序状態（秩序変数あり、例えば BCS）；

- FL でも秩序状態でもない $\to$ **非 Fermi 液体**（Non-Fermi liquid）。

![図 3](/posts/cold-atom-note-3/fig_3.png)

## FL における輸送

二つの自由フェルミ粒子系があり、$\nabla\mu\neq0$ とする：

![図 4](/posts/cold-atom-note-3/fig_4.png)

*図中の表記：能量范围 = エネルギー範囲*

$$
I=\int dE\,\big(f(E,\mu_L)-f(E,\mu_R)\big)\,v(E)\,g(E)\,T(E),
$$

ここで $v(E)$：速度；$g(E)$：状態密度（DOS）；$T(E)$：透過率（トンネルに入って跳ね返されない確率、$T\le1$）。

> <strong>【</strong>Landauer–Büttiker 公式<strong>（Landauer–Büttiker formula）】</strong>
> 
> $$I=\int dE\,\big(f(E,\mu_L)-f(E,\mu_R)\big)\,v(E)\,g(E)\,T(E)$$
>

$$
v=\frac1\hbar\frac{\partial E}{\partial k},\qquad g=\frac{1}{2\pi\,\partial E/\partial k}\quad\text{（1D）}.
$$

（周期境界条件（PBC）：$k$ は等間隔に離散化される。）

![図 5](/posts/cold-atom-note-3/fig_5.png)

1D：$v\,g=\dfrac1h$。$T=1$（後方散乱なし）であり、さらに

$$
f_L-f_R=\begin{cases}1, & E\in\Delta\mu\\ 0, & \text{otherwise}\end{cases}
\quad\Rightarrow\quad I=\frac{\Delta\mu}{h}.
$$

> **【量子化コンダクタンス】**
> 
> $$G=\frac{I}{\Delta\mu}=\frac1h .$$
>

## フェルミ液体理論

重要なパラメータ：

1.  **有効質量**（effective mass）：$\varepsilon_k\sim\dfrac{k^2}{2m^*}$；

2.  **準粒子留数**（QP residue） $Z$（一般に $Z<1$）。

![図 6](/posts/cold-atom-note-3/fig_6.png)

一般に相互作用があると $\to$ $m^*>m$（ドレッシング）。

## フェルミ・ポーラロン

2 成分系：$\uparrow$ は $|\mathrm{FS}\rangle$ をなし、$\downarrow$ は粒子が一つだけある。

$$
\hat H=\sum_{k\sigma}(\varepsilon_k-\mu_\sigma)\hat c_{k\sigma}^\dagger\hat c_{k\sigma}
+\frac gV\sum_{k,k',q}\hat c_{k+q\uparrow}^\dagger\hat c_{k'-q\downarrow}^\dagger\hat c_{k'\downarrow}\hat c_{k\uparrow},
$$



$$
\mu_\uparrow=\frac{\hbar^2k_F^2}{2m}\ \ (|\uparrow\rangle\text{ には Fermi sea がある}),\qquad \mu_\downarrow=0\ \ (\text{単一粒子のみ}).
$$

**試行波動関数**（粒子–ホール励起、$\psi$ は未定係数）：

$$
{}|\psi\rangle=\psi_0\,\hat c_{p\downarrow}^\dagger|\mathrm{FS}\rangle+\sum_{k>k_F,\,q< k_F}\psi_{kq}\,\hat c_{p-k+q\downarrow}^\dagger\hat c_{k\uparrow}^\dagger\hat c_{q\uparrow}|\mathrm{FS}\rangle.
$$

**変分：**

$$
\begin{aligned}
\varepsilon_p\psi_0+\frac gV\sum_q\chi_q&=\mathcal E\psi_0,\\
E_{kq}\psi_{kq}+\frac gV\chi_q&=\mathcal E\psi_{kq},
\end{aligned}
$$

$$
E_{kq}=\varepsilon_{k\uparrow}+\varepsilon_{p+q-k\downarrow}-\varepsilon_{q\uparrow},\qquad \chi_q=\sum_k\psi_{kq}+\psi_0 .
$$

上式で $\downarrow$ 粒子の運動量は $p+q-k$ である。これより

$$
\chi_q=\frac{\psi_0}{1-\frac gV\sum_k\frac{1}{\mathcal E-E_{kq}}}
\quad\Rightarrow\quad
\mathcal E-\varepsilon_p-\frac gV\sum_q\frac{1}{1-\frac gV\sum_k\frac{1}{\mathcal E-E_{kq}}}=0 .
$$

全運動量は依然として $p$ なので、$\mathcal E\to\mathcal E_p$（相互作用あり）、$\varepsilon_p$（相互作用なし）と書く。Fermi sea（$\uparrow$）の中に一つ（$\downarrow$）を加えると：

> <strong>【</strong>自己エネルギー<strong>（self energy）】</strong>
> 
> $$\mathcal E_p-\varepsilon_p-\Sigma(\mathcal E_p,p)=0 .$$
>

別のアプローチで $\Sigma$ をより精密にできるが、この式は依然として成り立つ；Fermi 液体の性質は $\Sigma$ と関係している。

1.  **有効質量：**$\dfrac{\partial\mathcal E_p}{\partial p^2}=\dfrac{1}{2m^*}$、

$$
\frac{1}{2m^*}-\frac1{2m}-\frac1{2m}\frac{\partial\Sigma}{\partial(p^2/2m)}-\frac{\partial\Sigma}{\partial\mathcal E}\frac{1}{2m^*}=0
      \ \Rightarrow\ \frac{m^*}{m}=\frac{1-\frac{\partial\Sigma}{\partial\mathcal E}}{1+\frac{\partial\Sigma}{\partial(p^2/2m)}} .
$$

2.  **準粒子留数：**$Z^{-1}=1-\dfrac{\partial\Sigma}{\partial\mathcal E}$

## 2　相互作用するフェルミ粒子の行方

1.  **FL**：自由フェルミ気体と同様に FS を保つ $\{$素励起はフェルミオン的でギャップレス；運動量分布は不連続$\}$；自己エネルギー $\Sigma$ が求まれば $\to m^*,\ 1/Z$。

2.  **秩序状態**（本題）：秩序変数を見つけることが要点。

3.  **非フェルミ液体**。

BCS 理論 $\to$ 従来型超伝導を説明する。**Cooper 問題**（Cooper problem）（2 体）は重要な少数体問題の一つである；もう一つ（3 体）は Laughlin の、$3e^-$ が $B$ 場中にある問題である。

## 2.1　FS の安定性

（もし基底状態なら）FS 上の励起エネルギーはすべて $>0$ のはずである。$|0\rangle$ 上の励起と $|\mathrm{FS}\rangle$ 上の励起を比較する（スピン $\frac12$、$N_\uparrow=N_\downarrow$）：Cooper 問題。

1.  $|0\rangle$ 上の励起、$\mu=0$。（ポーラロンとの比較：多数の $\uparrow$ が FS をつくり、そこへ $\downarrow$ を一つ加える。）

2.  $|\mathrm{FS}\rangle=\prod_{k< k_F}c_{k\uparrow}^\dagger c_{k\downarrow}^\dagger|0\rangle$。

$$
\hat H=\sum_{k\sigma}\varepsilon_k\hat c_{k\sigma}^\dagger\hat c_{k\sigma}+\frac gV\sum_{kk'}\hat c_{k\uparrow}^\dagger\hat c_{-k\downarrow}^\dagger\hat c_{-k'\downarrow}\hat c_{k'\uparrow}\qquad\text{（重心系）}.
$$

**(1)** $|\Psi\rangle=\sum_k\psi_k\hat c_{k\uparrow}^\dagger\hat c_{-k\downarrow}^\dagger|0\rangle$、$\hat H|\Psi\rangle=E|\Psi\rangle$ $\Leftrightarrow$

$$
2\varepsilon_k\psi_k+\frac gV\underbrace{\sum_{k'}\psi_{k'}}_{x}=E\psi_k
\quad\Rightarrow\quad \frac1g=\frac1V\sum_k\frac{1}{E-2\varepsilon_k}.
$$

右辺には**紫外発散**がある。 $\Rightarrow$ **くりこみ条件**（renormalization）（共鳴領域付近に関心がある）：

$$
\frac1g=\frac{m}{4\pi\hbar^2a_s}-\frac1V\sum_k\frac{1}{2\varepsilon_k}.
$$

上式の $\sum_k$ の前に $\frac1V$ を補った。

**復習**（引力ポテンシャル）：

![図 7](/posts/cold-atom-note-3/fig_7.png)

これより

$$
\frac{m}{4\pi\hbar^2a_s}=\frac1V\sum_k\Big[\frac{1}{E-2\varepsilon_k}+\frac{1}{2\varepsilon_k}\Big]=f(E)\qquad\text{（もはや発散しない）}.
$$

角括弧の第二項は「$+$」をとる。

![図 8](/posts/cold-atom-note-3/fig_8.png)

*図中の表記：无解，无 = 解なし、なし*

これは以前の 2 体問題と一致する。

**(2) FS 上の励起.**

$$
\hat H=\sum_{k\sigma}(\varepsilon_k-\mu)\hat c_{k\sigma}^\dagger\hat c_{k\sigma}+\frac gV\sum_{kk'}\hat c_{k\uparrow}^\dagger\hat c_{-k\downarrow}^\dagger\hat c_{-k'\downarrow}\hat c_{k'\uparrow}.
$$

このとき波動関数には制限がつく：

$$
{}|\Psi\rangle=\sum_{|k|>k_F}\psi_k\,c_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger|\mathrm{FS}\rangle.
$$

解：

$$
\frac{m}{4\pi\hbar^2a_s}=\frac1V\Big[\sum_{|k|>k_F}\frac{1}{E-2(\varepsilon_k-\mu)}+\sum_k\frac{1}{2\varepsilon_k}\Big]=f_{\rm FS}(E).
$$

二番目の和も同様に「$+$」をとる。

![図 9](/posts/cold-atom-note-3/fig_9.png)

このとき $a_s$ が正でも負でも解があり、$E$ の解はいずれも負であって、不安定である。 $a_s\to0^+$：自身の束縛が非常に強く、もはや FS の影響を受けず、$|0\rangle$ 上の摂動に近づく。

**まとめ.**

1.  $|\mathrm{FS}\rangle$ は $a_s>0$ でも $<0$ でも不安定であり、$|0\rangle$ も不安定である；本質はペアリングにある。

2.  $a_s\to0^+$：$|\mathrm{FS}\rangle$ 上の励起 $\to$ $|0\rangle$ 上の励起となり、束縛が強すぎて FS の効果が消える。

$\to$ ペアリングを考慮して基底状態を再構成する。 \* 金属中では $e^-$–$e^-$ は反発し合い、$a_s$ では記述できない。

## 2.2　平均場理論（一般の秩序状態に対して）

$$
U\hat A^\dagger\hat A=\langle U\hat A^\dagger\rangle\hat A+\hat A^\dagger\langle U\hat A\rangle+\big(U\hat A^\dagger\hat A-\langle U\hat A^\dagger\rangle\hat A-\hat A^\dagger\langle U\hat A\rangle\big)
\approx\langle U\hat A^\dagger\rangle\hat A+\hat A^\dagger\langle U\hat A\rangle-\frac{\langle U\hat A^\dagger\rangle\langle U\hat A\rangle}{U},
$$

ゆらぎ $U(\hat A^\dagger-\langle\hat A^\dagger\rangle)(\hat A-\langle\hat A\rangle)$ を無視する。$\langle U\hat A^\dagger\rangle$ と $\langle U\hat A\rangle$ は互いに共役 $\to$ 秩序変数。 分解の仕方が違えば $\to$ 秩序変数も異なる；平均場（MF）が違えば $\to$ 波動関数も異なる。

$$
\hat H=\sum(\varepsilon_k-\mu)\hat c^\dagger\hat c+\frac gV
\underbrace{\Big(\sum_k\hat c_{k\uparrow}^\dagger\hat c_{-k\downarrow}^\dagger\Big)}_{\hat A^\dagger}
\underbrace{\Big(\sum_{k'}\hat c_{-k'\downarrow}\hat c_{k'\uparrow}\Big)}_{\hat A}
\ \to\ \text{MF Hamiltonian}.
$$

> **【BCS 秩序変数】**
> 
> $$\Delta=\frac gV\sum_k\langle\hat c_{-k\downarrow}\hat c_{k\uparrow}\rangle$$
>

上式の $\sum_k$ は補ったものである。

$$
\begin{aligned}
\hat H_{\rm BCS}&=\sum_k(\varepsilon_k-\mu)\hat c_{k\sigma}^\dagger\hat c_{k\sigma}+\Delta^*\sum_k\hat c_{-k\downarrow}\hat c_{k\uparrow}+\Delta\sum_k\hat c_{k\uparrow}^\dagger\hat c_{-k\downarrow}^\dagger-\frac{|\Delta|^2V}{g}\\
&=\sum_k\begin{pmatrix}\hat c_{k\uparrow}^\dagger & \hat c_{-k\downarrow}\end{pmatrix}
\begin{pmatrix}\varepsilon_k-\mu & \Delta\\ \Delta^* & -(\varepsilon_k-\mu)\end{pmatrix}
\begin{pmatrix}\hat c_{k\uparrow}\\ \hat c_{-k\downarrow}^\dagger\end{pmatrix}
+\sum_k(\varepsilon_k-\mu)-\frac{|\Delta|^2V}{g}\qquad\text{（BdG）}.
\end{aligned}
$$

行列の右下の要素は $-(\varepsilon_k-\mu)$ である。 ボース粒子の場合はユニタリー行列で対角化するとボース粒子の交換関係が満たされなくなるが、フェルミ粒子では可能である。

> **【BCS 準粒子スペクトル】**
> 
> $$\hat H_{\rm BCS}=\sum_kE_k\big(\hat\alpha_k^\dagger\hat\alpha_k-\hat\beta_k^\dagger\hat\beta_k\big)+\text{Const},\qquad E_k=\sqrt{(\varepsilon_k-\mu)^2+\Delta^2}\quad\text{（QP）}.$$
>

## 2.3　Bogoliubov 変換

$$
\begin{pmatrix}\alpha_k\\ \beta_k^\dagger\end{pmatrix}=\begin{pmatrix}u_k & -v_k\\ v_k & u_k\end{pmatrix}\begin{pmatrix}c_{k\uparrow}\\ c_{-k\downarrow}^\dagger\end{pmatrix},\qquad |u|^2+|v|^2=1,
$$

$$
\begin{aligned}
\alpha_k&=u\,c_{k\uparrow}-v\,c_{-k\downarrow}^\dagger, & \beta_k^\dagger&=v\,c_{k\uparrow}+u\,c_{-k\downarrow}^\dagger,\\
\alpha_k^\dagger&=u^*c_{k\uparrow}^\dagger-v^*c_{-k\downarrow}, & \beta_k&=v^*c_{k\uparrow}^\dagger+u^*c_{-k\downarrow}.
\end{aligned}
$$

$\beta_k$ の第二項の係数は $u^*$ である。

励起がすべて $E>0$（$E_k>0$）のとき、GS は QP の真空状態である：

$$
\alpha_k|\Psi_{\rm BCS}\rangle=0=\beta_k|\Psi_{\rm BCS}\rangle
\quad\Rightarrow\quad
{}|\Psi_{\rm BCS}\rangle=\prod_k\big(u_k+v_kc_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger\big)|0\rangle
$$

（容易に確かめられる；空の状態とペアの重ね合わせ状態）。ここまで FS には一切触れていない。

$$
\begin{aligned}
\alpha_{k_0}^\dagger|\Psi\rangle&=c_{k_0\uparrow}^\dagger\prod_{k\neq k_0}\big(u_k+v_kc_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger\big)|0\rangle, & &\text{energy }\mathcal E_{k_0},\\
\beta_{k_0}^\dagger|\Psi\rangle&=c_{-k_0\downarrow}^\dagger\prod_{k\neq k_0}\big(u_k+v_kc_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger\big)|0\rangle, & &\text{energy }\mathcal E_{k_0},\\
\alpha_{k_0}^\dagger\beta_{k_0}^\dagger|\Psi\rangle&=\big(-v_{k_0}+u_{k_0}c_{k_0\uparrow}^\dagger c_{-k_0\downarrow}^\dagger\big)\prod_{k\neq k_0}\big(u_k+v_kc_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger\big)|0\rangle, & &\text{energy }2\mathcal E_{k_0}.
\end{aligned}
$$

要旨（抜粋）：$k_F$ での励起エネルギーは $\Delta$ である；$\Delta\to0$ のとき、$k< k_F$ はホール励起、$k>k_F$ は粒子励起に対応し、満たされた Fermi sea に戻る；$\Delta$ が有限のときは最小のエネルギーギャップ $\Delta$ が存在し、$n_k$ はなめらかなので、FL ではなく秩序相である。（傍注：$E_F$ 以下。）

<strong>秩序状態：</strong>ギャップ $\Delta$；連続な運動量分布。FL に似ている（$\Delta\ll|\varepsilon_k-\mu|$ のところで FL に移行する）。

![図 10](/posts/cold-atom-note-3/fig_10.png)

*図中の表記：虚线） = 破線）、实线） = 実線）*

Fermi 面から遠いところでは FL に近いが、$k_F$ 付近では FL から大きくずれる。

## 2.4　2 体相互作用のトイモデル

井戸型ポテンシャル（深さ $V$）：

![図 11](/posts/cold-atom-note-3/fig_11.png)

Cooper 不安定性 $\to$ 安定な基底状態を構成し直す。$a_s$ $\leftrightarrow$ ペアの波束の幅；対応するエネルギースケールは $\dfrac{\hbar^2}{ma_s^2}\sim\dfrac{\hbar^2k_F^2}{2m}$：

$$
k_Fa_s\gg1\ \Leftrightarrow\ E_F\gg E_{\rm binding};\qquad k_Fa_s\ll1\ \Leftrightarrow\ E_F\ll E_{\rm binding}.
$$

共鳴点をまたぐ物理を議論する：

![図 12](/posts/cold-atom-note-3/fig_12.png)

## 2.5　BCS 理論（おさらい）

秩序変数 $\Delta=\frac gV\sum_k\langle\hat c_{-k\downarrow}\hat c_{k\uparrow}\rangle$。

$$
\begin{aligned}
\hat H_{\rm BCS}&=\sum(\varepsilon_k-\mu)\hat c^\dagger\hat c+\Delta\sum c_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger+\Delta^*\sum c_{-k\downarrow}c_{k\uparrow}-\frac{|\Delta|^2V}{g}\\
&\xrightarrow{\text{ユニタリー変換で対角化}}\ \sum E_k\big(\alpha^\dagger\alpha-\beta^\dagger\beta\big)+\cdots,\qquad E_k=\sqrt{(\varepsilon_k-\mu)^2+\Delta^2},
\end{aligned}
$$

$$
\alpha_k=u\,c_{k\uparrow}-v\,c_{-k\downarrow}^\dagger,\qquad \beta_k^\dagger=v\,c_{k\uparrow}+u\,c_{-k\downarrow}^\dagger .
$$

第二式の左辺は $\beta_k^\dagger$ である。 QP の GS：$\alpha|\mathrm{BCS}\rangle=\beta|\mathrm{BCS}\rangle=0$ $\Rightarrow$ $|\mathrm{BCS}\rangle=\prod\big(u+v\hat c^\dagger\hat c^\dagger\big)|0\rangle$。

**BCS の核心**（縮退のある摂動）：

$$
\begin{pmatrix}0&1\\1&0\end{pmatrix}\Rightarrow\begin{pmatrix}1&\\&-1\end{pmatrix},\qquad
\begin{pmatrix}0&\Delta\\ \Delta&0\end{pmatrix}\Rightarrow\begin{pmatrix}\Delta&\\&-\Delta\end{pmatrix}.
$$

![図 13](/posts/cold-atom-note-3/fig_13.png)

Fermi 面付近の 4 つの状態は縮退している；結合によって新しい固有状態が生じ、$-\Delta$ がよりエネルギーの低い基底状態に対応する。

![図 14](/posts/cold-atom-note-3/fig_14.png)

$$
u_k^2,\ v_k^2=\frac12\Big(1\pm\frac{\varepsilon_k-\mu}{\sqrt{(\varepsilon_k-\mu)^2+\Delta^2}}\Big).
$$

左辺は $u_k^2,v_k^2$ である。

$\Delta$ が小さい場合：

![図 15](/posts/cold-atom-note-3/fig_15.png)

**BCS 理論は実空間での引力ではなく、運動量空間でのペアリングを扱う。**

## 3　BEC–BCS クロスオーバー

![図 16](/posts/cold-atom-note-3/fig_16.png)

$$
\begin{aligned}
{}|\mathrm{BCS}\rangle&=\prod_k\big(u_k+v_kc_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger\big)|0\rangle
\propto\prod_k\Big(1+\frac{v_k}{u_k}c_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger\Big)|0\rangle
=\prod_ke^{\frac{v_k}{u_k}c_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger}|0\rangle\\
&=e^{\sum_k\frac{v_k}{u_k}c_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger}|0\rangle=e^{\hat b^\dagger}|0\rangle,
\qquad \hat b^\dagger=\sum_k\frac{v_k}{u_k}c_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger=\sum_kg_kc_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger .
\end{aligned}
$$

（展開したとき $(\cdots)^2$ 以上の項は、フェルミ粒子なので消える。） $\hat b^\dagger$ がボース的な演算子かどうかを確かめる。$\psi(\vec r)=\int g_ke^{-i\vec k\cdot\vec r}d\vec k$ が Cooper 対の波動関数を与える；波動関数は $g_k$ の形で決まる。

## 3.1　フェルミ超流動（臨界速度が存在する）

2021-11-17

共鳴点付近のふるまいをうまく記述するため、パラメータ $\dfrac{1}{k_Fa_s}$ を定義する。

![図 17](/posts/cold-atom-note-3/fig_17.png)

BCS：$k$ 空間でのペアリング（FS 上で、二重占有と二重空席が互いに結合する）；BEC：実空間でのペアリング。

BCS 波動関数は BEC 波動関数を再現できるか？$|\mathrm{BCS}\rangle=e^{\hat b^\dagger}|0\rangle$ であり、要点は $\hat b$ がボース演算子かどうかである。

$$
g_k=\frac{v_k}{u_k},\qquad u_k^2,\ v_k^2=\frac12\Big(1\pm\frac{\xi}{\sqrt{\xi^2+\Delta^2}}\Big),\qquad
\text{pair wave function }\psi(\vec r)=\int g(\vec k)e^{i\vec k\cdot\vec r}d^3k .
$$

**ギャップ方程式**（自己無撞着方程式）：

$$
\Delta=\frac gV\sum_k\langle\hat c_{-k\downarrow}\hat c_{k\uparrow}\rangle
$$

演算子の順序は前の定義と同じである。 $\to$ くりこみ：

> **【ギャップ方程式と粒子数方程式】**
> 
> $$\begin{gathered} -\frac{m}{4\pi\hbar^2a_s}=\frac1V\sum_k\Big[\frac{1}{2\sqrt{(\varepsilon_k-\mu)^2+\Delta^2}}-\frac{1}{2\varepsilon_k}\Big],\\ N_\sigma=\sum_kn_{k\sigma},\quad N_\uparrow=N_\downarrow=N;\qquad \frac{k_F^3}{6\pi^2}=n=\frac{1}{2V}\sum_k\Big(1-\frac{\varepsilon_k-\mu}{\sqrt{(\varepsilon_k-\mu)^2+\Delta^2}}\Big). \end{gathered}$$
>

ギャップ方程式の第一項の分母は $2E_k$ である。

**無次元化**：$k\to k/k_F$、$\mu\to\mu/E_F$、$\Delta\to\Delta/E_F$（詳しくは方程式を見よ）。

- ギャップ方程式：$-\dfrac{m}{4\pi\hbar^2a_s}\to-\dfrac{1}{4\pi(k_Fa_s)}$；

- 粒子数方程式：$\dfrac{k_F^3}{6\pi^2}\to\dfrac1{6\pi^2}$、$\sum\to\int dk$。

無次元化した方程式の解：

![図 18](/posts/cold-atom-note-3/fig_18.png)

**定性的な説明：**

![図 19](/posts/cold-atom-note-3/fig_19.png)

*図中の表記：小 = 小、变大 = 大きくなる*

$k$ 付近の厚さ $dk$ の球殻を考えると、粒子数が増え、$\mu\searrow$（BCS $\to$ $\frac1{k_Fa_s}\nearrow$）。

![図 20](/posts/cold-atom-note-3/fig_20.png)

もはや FL ではなく、$E_k=\sqrt{(\varepsilon_k-\mu)^2+\Delta^2}$。

## 3.2　$\mu/E_F\sim\frac1{k_Fa_s}$ の漸近的なふるまい

**BCS 極限** $\mu\gg\Delta$：粒子数方程式 $\Rightarrow$ $\mu\cong E_F$；粒子を一つ入れると FS 上に行き、全体のエネルギーが $+E_F$ だけ増えることを意味する。

**BEC 極限** $(-\mu)\gg\Delta$：ギャップ方程式

$$
-\frac{m}{4\pi\hbar^2a_s}\approx\frac1V\sum_k\Big[\frac{1}{2(\varepsilon_k-\mu)}-\frac1{2\varepsilon_k}\Big]
\ \Rightarrow\ \frac{\mu}{E_F}\approx-\frac{1}{(k_Fa_s)^2},\qquad
\mu=-\frac{1}{k_F^2a_s^2}\frac{\hbar^2k_F^2}{2m}=-\frac{\hbar^2}{2ma_s^2}.
$$

ペアの波動関数：$\psi(\vec r)=\int g(\vec k)e^{i\vec k\cdot\vec r}d^3k$、

$$
g(k)=\frac{v_k}{u_k}=\frac{\Delta}{E_k+(\varepsilon_k-\mu)}\approx\frac{\Delta}{-2\mu+2\varepsilon_k}\approx\frac{\Delta}{-2\mu}\big(1-k^2a_s^2\big).
$$

![図 21](/posts/cold-atom-note-3/fig_21.png)

これより、実空間での波動関数のサイズは $\sim a_s$ であることがわかる。

**多体問題と 2 体問題の一致：**

1.  $\mu$ は束縛エネルギー $-\dfrac{\hbar^2}{2ma_s^2}$ を再現できる；

2.  ペアの波動関数 $\to$ 束縛状態の波動関数。

**$\Delta$ について 1 次まで展開した結果：**

$$
\frac{\mu}{E_F}\cong-\frac{1}{(k_Fa_s)^2}+\frac{2k_Fa_s}{3\pi},\qquad
\mu=-\frac{1}{(k_Fa_s)^2}\frac{\hbar^2k_F^2}{2m}+4\pi a_s\frac{\hbar^2}{2m}\frac{k_F^3}{6\pi^2}.
$$

第二項は $k_F^3$ である。

$$
2\mu=-\frac{\hbar^2}{ma_s^2}+\boxed{\frac{4\pi\hbar^2}{(2m)}(2a_s)\,n},\qquad n_\uparrow=n_\downarrow=n,\qquad a_m=2a_s .
$$

$2\mu$：一度に 2 個励起してペアをつくる；枠で囲んだ項：励起エネルギーは $a_s$ に比例する。

$$
\mu=\frac{4\pi\hbar^2a_s}{m}\,n\qquad\text{相互作用するボース粒子の BEC と比較。}
$$

さらに 4 体問題を考えると $a_m=0.6a_s$ が得られるが、$a_m\sim a_s$ という点はすでに捉えられている。

<strong>説明：</strong>ペアの波動関数のサイズは $a_s$；距離が $\sim a_s$ になると Pauli 斥力が働き始める；$a_{\rm molecule}\sim a_s$。 以上が BCS 基底状態 $\to$ BEC である。

相互作用するボース粒子 $\to$ 音速 $c=\sqrt{\dfrac{Un}{m}}$ （今は励起モード）；ここでは $\to$ BEC 分子。

これまでの BEC の議論では、Cooper 対の重心運動量を 0 としていた。

![図 22](/posts/cold-atom-note-3/fig_22.png)

*図中の表記：拆开 = 分解、能量大 = エネルギー大*

BCS にもフォノンモードはあるが、$\varepsilon_{\rm phonon}\sim\Delta$ になると結合が起こり、寿命が短くなる。

## 4　超流動と臨界速度

<strong></strong>Landau の判定条件<strong>（Landau criteria）</strong>

![図 23](/posts/cold-atom-note-3/fig_23.png)

*図中の表記：分子间作用 = 分子間相互作用*

- BCS 側：フェルミオン的モード；

- BEC 側：ボース的なペアの運動：$\frac1{k_Fa_s}\nearrow$、$a_s\searrow$、ペア波動関数のサイズ $\searrow$、相互作用 $\searrow$、$U\searrow$、$c=\sqrt{\frac{Un}{m}}\searrow$。

**中間領域ではどうか？**

中間領域：

1.  非摂動的；

2.  ボース的モードとフェルミオン的モードの両方を考える必要があり、どちらも同等に重要（扱いが難しい）。

HW 6.1、6.3

## 5　光格子

スカラーポテンシャル；ベクトルポテンシャル。

![図 24](/posts/cold-atom-note-3/fig_24.png)

*図中の表記：周期性外势 = 周期的な外部ポテンシャル、与固体晶格无区别 = 固体の結晶格子と区別がない*

**対称性の観点：**

保存量。

ポテンシャルなし；連続並進対称性；運動量 $k$。

任意のポテンシャル；並進対称性なし。

格子ポテンシャル $V(\vec r+\vec R)=V(\vec r)$；**離散並進対称性**（格子）；準運動量（結晶運動量）。

$$
H=-\frac{\hbar^2\nabla^2}{2m}+V_x\cos^2(k_0x)+V_y\cos^2(k_0y)+V_z\cos^2(k_0z)\qquad\text{（立方格子）}.
$$

ハニカム格子も実現できる。

## 5.1　1D 格子

離散並進対称性は異なる $k$ を結合させる。

$$
V(x)=V(x+R)\ \Rightarrow\ V(x)=V_x\cos^2(k_0x)=\frac{V_x}4\big[e^{-2ik_0x}+e^{2ik_0x}+2\big].
$$

角括弧の中の指数は $\pm2ik_0x$ である。 これより $Ve^{ikx}\to e^{i(k\pm2k_0)x}$：$|k\rangle$ と $|k\pm 2nk_0\rangle$ が結合する。 $\pm[(2n-1)k_0,(2n+1)k_0]$ の状態を同じ $[-k_0,k_0]$ の第一ブリルアンゾーン（1BZ）に入れることができ、結合した状態は同じ $k$ をもち、エネルギーが異なる。

ある $k$ に対するハミルトニアンの部分ブロック：

$$
\begin{pmatrix}
\ddots & \ddots & & \\
\frac{V_0}4 & \frac{\hbar^2(k+n2k_0)^2}{2m} & \frac{V_0}4 & \\
 & \ddots & \ddots & \ddots
\end{pmatrix}
\ \to\ \text{対角化し、}k,m\text{ でラベル付け；} n(k)\text{：第 }m\text{ 番目の固有状態}.
$$

対角要素：自由電子のエネルギー；非対角要素：結合。

> <strong>【</strong>Bloch 波動関数<strong>（Bloch wave function）】</strong>
> 
> $$\psi_k^m(x)=\frac{1}{\sqrt L}\sum_nu_n^m(k)\,e^{i(k+n2k_0)x}\qquad\text{（新しい固有状態）}.$$
>

BZ の境界付近では補正が大きく、縮退のある摂動論を用いる。

## 参考文献

1.  翟荟. 冷原子物理（课程）. 清华大学高等研究院, 2021 年秋季学期.

2.  Hui Zhai. *Ultracold Atomic Physics*. Cambridge University Press, 2021.
