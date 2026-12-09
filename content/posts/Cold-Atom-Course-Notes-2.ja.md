---
title: "🥳「冷却原子物理」講義ノート（後編）"
date: 2021-12-23T22:55:04+08:00
draft: false
math: true
tags: ["Cold Atoms", "AMO Physics", "Condensed Matter", "Handwritten Notes"]
categories: ["Physics Notes"]
---

## はじめに

清華大学（THU）物理学科の名物講義、翟荟先生による「冷却原子物理」のノートの続きである。今回のノートは主にこの講義の後半の内容を扱う。
前半の内容は以下を参照：

<!--more-->

[「冷却原子物理」講義ノート（前編）]({{< relref "/posts/Cold-Atom-Course-Notes-1.md" >}})

今回の更新内容は主に以下のとおり

+ フェルミ液体理論：相互作用するフェルミ液体（interacting Fermi Liquid）の定義の基準と重要なパラメータ、一次元 FL の量子化コンダクタンス、自己エネルギーによる有効質量と準粒子留数（Quasi-Particle Residue）の補正。

+ フェルミ超流体：BCS 平均場理論および BCS-BEC クロスオーバー。

+ 光格子とトポロジカル絶縁体：バンド理論の復習、Dirac 点と Weyl 点、トポロジカル絶縁体、周期駆動光格子による Haldane 模型の実現。

以前の講義ノートの対応する記事へのリンクもいくつか貼っておく：

[冷却原子物理ノート(3)｜相互作用するフェルミ粒子系]({{< relref "/posts/Cold-Atom-Note-3.md" >}})

[冷却原子物理ノート(4)｜光格子とトポロジカル絶縁体]({{< relref "/posts/Cold-Atom-Note-4.md" >}})

残りの第 8 章 Hubbard 模型の内容は、きちんとしたノート（Well-arranged Note）に整理する時間がなかった。ただ講義は比較的真面目に聞いていたので、たぶん（？）記憶が飛んでいるほどではなく、まあ明快なほうだと思う。リンクはここに置いておく：

[冷却原子物理ノート(5)｜Bose-Hubbard 模型]({{< relref "/posts/Cold-Atom-Note-5.md" >}})

[冷却原子物理ノート(6)｜フェルミ・ハバード模型、熱化とエンタングルメント]({{< relref "/posts/Cold-Atom-Note-6.md" >}})

**手書き原稿（PDF）：**[coldatom_course_2_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/coldatom_course_2/coldatom_course_2_handwritten.pdf)

**LaTeX 組版版（PDF）：**[coldatom_course_2_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/coldatom_course_2/coldatom_course_2_latex.pdf)

> 原文は知乎（中国語）に掲載：<https://zhuanlan.zhihu.com/p/449174690>

---

## 第 5 章　フェルミ液体

## 1.1　相互作用のないフェルミ気体

$$
H=\sum_k(\epsilon_k-\mu)\hat c_k^\dagger\hat c_k,\qquad |FS\rangle=\prod_{k< k_F}c_k^\dagger|0\rangle\ \ \text{（基底状態）},\qquad \mu=\epsilon_{k_F}.
$$

励起状態：

1.  ホール励起（hole excitation）：$c_k|FS\rangle$、$k< k_F$、$n_k:1\to0$、$E=-(\epsilon_k-\mu)=|\epsilon_k-\mu|$；

2.  粒子励起（particle excitation）：$c_k^\dagger|FS\rangle$、$n_k:0\to1$、$E=\epsilon_k-\mu=|\epsilon_k-\mu|$。

![図 1](/posts/cold-atom-course-notes-2/fig_1.png)

*図中の表記：动量分布 = 運動量分布、基态 = 基底状態、仍用此条件 = 引き続きこの条件を用いる、来定义 = で定義する*

1⃝2⃝ は一般化された FL の特徴（Generalized FL Feature）である。$Z$：**準粒子留数**（Quasi-Particle Residue）。

## 1.2　量子化コンダクタンス（FL の輸送）

![図 2](/posts/cold-atom-course-notes-2/fig_2.png)

*図中の表記：考虑 = 考える*

Landauer–Büttiker 形式：

$$
I=\sum_{\underbrace{n}_{\text{tunneling channel index}}}\int\mathrm dE\,\underbrace{v(E)}_{\text{group velocity}}\,\underbrace{g(E)}_{\text{DOS}}\,\underbrace{\mathcal T_n(E)}_{\substack{\text{transmission}\\ \text{通常は tune して }\mathcal T=1}}\,\underbrace{\big[f(E,\mu_L)-f(E,\mu_R)\big]}_{\text{平衡状態の占有数}},
$$

$$
v(E)=\frac1\hbar\frac{\partial E}{\partial k},\qquad g(E)=\frac{1}{2\pi\big(\frac{\partial E}{\partial k}\big)}\ \text{(1D)},\qquad f(E,\mu)=\begin{cases}1 & E<\mu\\ 0 & E>\mu\end{cases}
$$

したがって $v(E)g(E)=\frac1h$。channel が 1 つだけのとき

$$
I=\int_{\mu_R}^{\mu_L}\mathrm dE\,\frac1h=\frac{\Delta\mu}{h}\qquad\text{（$\mu$ は電気化学ポテンシャルでもよく、その場合 $\Delta\mu=\Delta V$）}.
$$

> **【channel 1 つあたりのコンダクタンス】**
> 
> $$G=\frac{I}{\Delta\mu}=\frac1h\qquad\text{（単位化学ポテンシャル差あたりの電流）}$$
>

## 1.3　FL の重要なパラメータ

1⃝ 有効質量 $\varepsilon_k=\frac{\hbar^2k^2}{2m^*}$；2⃝ 準粒子留数 $Z$。

これらから、FL の低エネルギー励起に関係する一連の性質が得られる：

$$
D(E_F)=\frac{Vk_Fm^*}{2\pi^2\hbar^2},\qquad C_V=\frac{Vk_B^2k_FTm^*}{3\hbar^2}.
$$

## 1.4　フェルミ気体の分類

1.  FL；

2.  秩序状態（何らかの対称性を破る）：例えば BCS 対秩序；例えば電荷密度波；例えばスピン密度波；

3.  非フェルミ液体：**1⃝2⃝ 以外はすべてここに分類され、well-defined な準粒子をもたない**。

## 1.5　フェルミポーラロン

スピン上向きに偏極したフェルミ気体の中に、スピン下向きの粒子を 1 つ導入する。ハミルトニアンは一般的な相互作用するフェルミオン系のものである：

$$
\hat H=\sum_{k\sigma}\epsilon_{k\sigma}c_{k\sigma}^\dagger c_{k\sigma}+\frac gV\sum_{kk'q}c_{k+q\uparrow}^\dagger c_{-k+q\downarrow}^\dagger c_{-k'+q\downarrow}c_{k'+q\uparrow},
$$

$$
\text{renormalization condition}\quad \frac1g+\frac1V\sum_k\frac{1}{2\epsilon_k}=\frac{m}{4\pi\hbar^2a_s}.
$$

このとき spin $\uparrow$ は熱力学極限にあり、spin $\downarrow$ は単一原子の条件下にある：

$$
\epsilon_{k\uparrow}=\epsilon_k-\mu,\qquad \epsilon_{k\downarrow}=\epsilon_k,\qquad \mu=\frac{\hbar^2k_F^2}{2m}.
$$

## 1.6　試行波動関数

全運動量を $p$ とする：

$$
{}|\Psi\rangle_p=\psi_0c_{p\downarrow}^\dagger|FS\rangle+\sum_{\substack{|k|>k_F\\ |q|< k_F}}\psi_{k,q}\,c_{p+q-k\downarrow}^\dagger\underbrace{c_{k\uparrow}^\dagger c_{q\uparrow}}_{\text{particle-hole pair excitation}}|FS\rangle,
$$

$|k|>k_F$：FS の外側；$|q|< k_F$：FS の内側。規格化：$|\psi_0|^2+\sum_{kq}|\psi_{kq}|^2=1$。**ここでは粒子-ホール対を 1 対だけ励起する場合のみを考える。これは妥当な近似である。**

エネルギー

$$
\begin{aligned}
\mathcal E_p=\langle \Psi |H|\Psi\rangle_p&=\epsilon_p|\psi_0|^2+\sum_{kq}|\psi_{kq}|^2\underbrace{(\epsilon_{k,\uparrow}+\epsilon_{p+q-k,\downarrow}-\epsilon_{q,\uparrow})}_{E_{kq}(p)}\\
&\quad+\frac gV\Big(\sum_q|\psi_0|^2+\sum_{kk'q}\psi_{k'q}\psi_{kq}^*+\sum_{kq}(\psi_0^*\psi_{kq}+\psi_0\psi_{kq}^*)\Big).
\end{aligned}
$$

最小化（変分法）$\Rightarrow$

$$
\begin{cases}
E_{kq}\psi_{kq}+\dfrac gV\chi_q=\mathcal E_p\psi_{kq} & \text{\textcircled{\scriptsize 1}（$\psi_{kq}^*$ について）}\\[8pt]
\epsilon_p\psi_0+\dfrac gV\sum_q\chi_q=\mathcal E_p\psi_0 & \text{\textcircled{\scriptsize 2}（$\psi_0^*$ について）}
\end{cases}
\qquad
\begin{cases}
E_{kq}(p)=\epsilon_{k\uparrow}+\epsilon_{p+q-k\downarrow}-\epsilon_{q\uparrow} & \text{\textcircled{\scriptsize 3}}\\[2pt]
\chi_q=\sum_k\psi_{kq}+\psi_0 & \text{\textcircled{\scriptsize 4}}
\end{cases}
$$

**このとき $\mathcal E_p$ は $\delta\big(|\psi_0|^2+\sum_{kq}|\psi_{kq}|^2\big)=0$ に対する Lagrange 乗数である。**

1⃝ $\Rightarrow\psi_{kq}=\frac gV\frac{\chi_q}{\mathcal E-E_{kq}(p)}$、これを 4⃝ に代入すると $\Rightarrow$

$$
\chi_q=\psi_0+\chi_q\frac gV\sum_{k>k_F}\frac{1}{\mathcal E_p-E_{kq}(p)},
$$

$$
\Rightarrow\ \begin{cases}
\chi_q=\dfrac{\psi_0}{1-\frac gV\sum_{|k|>k_F}\frac{1}{\mathcal E_p-E_{kq}(p)}}\\[14pt]
\mathcal E_p=\epsilon_p+\dfrac gV\sum_{|q|< k_F}\dfrac{1}{1-\frac gV\sum_{|k|>k_F}\frac{1}{\mathcal E_p-E_{kq}(p)}}
\end{cases}
\quad\text{（\textcircled{\scriptsize 2} に代入し、$\psi_0$ を消去）}
$$

くりこみ $\Rightarrow$ **一つの自己無撞着方程式**：

$$
\mathcal E_p=\epsilon_p+\frac1V\sum_{|q|< k_F}\frac{1}{\frac{m}{4\pi\hbar^2a_s}-\frac1V\sum_k\frac{1}{2\epsilon_k}-\frac1V\sum_{|k|>k_F}\frac{1}{\mathcal E_p-E_{kq}(p)}} .
$$

## 1.7　自己エネルギー

> **【ポーラロンの自己エネルギー】**
> 
> $$\Sigma(\vec p,\omega)=\frac1V\sum_{|q|< k_F}\frac{1}{\frac{m}{4\pi\hbar^2a_s}-\frac1V\sum_k\frac{1}{2\epsilon_k}-\frac1V\sum_{|k|>k_F}\frac{1}{\omega-E_{kq}(p)}}$$
>

$\mathcal E_p$ を $\omega$ に置き換える；くりこみの項の和では $|k|>k_F$ の制限をつけない。こうして $\omega-\epsilon_p-\Sigma(\vec p,\omega)=0$ はポーラロンの励起スペクトルを与え、FL の相互作用に関するすべての情報を含む。

## 1.8　$m^*$ の補正

$\frac{\partial\omega}{\partial p^2}=\frac{1}{2m^*}$、$\omega-\epsilon_p-\Sigma(\vec p,\omega)=0$ より：

$$
\Rightarrow\ \frac{\partial\omega}{\partial p^2}-\frac{1}{2m}-\frac{\partial\Sigma}{\partial p^2}-\frac{\partial\Sigma}{\partial\omega}\frac{\partial\omega}{\partial p^2}=0
\ \Rightarrow\ \frac{\partial\omega}{\partial p^2}=\frac{\frac{1}{2m}+\big(\frac{\partial\Sigma}{\partial p^2}\big)_\omega}{1-\frac{\partial\Sigma}{\partial\omega}}=\frac{1}{2m^*},
$$

$$
\text{したがって}\quad \frac{m^*}{m}=\frac{1-\frac{\partial\Sigma}{\partial\omega}}{1+\frac{\partial\Sigma}{\partial(p^2/2m)}} .
$$

## 1.9　$Z$ の補正

試行波動関数に戻ると

$$
{}|\Psi\rangle_p=\underbrace{\psi_0c_{p\downarrow}^\dagger|FS\rangle}_{\text{FS を変えない（FS は }\uparrow\text{ のものなので）}}+\sum_{\substack{k>k_F\\ q< k_F}}\psi_{kq}\,c_{p+q-k\downarrow}^\dagger\underbrace{c_{k\uparrow}^\dagger c_{q\uparrow}}_{\substack{\text{particle-hole pair}\\ \text{は }\uparrow\text{ FS を変える}}}|FS\rangle,
$$

したがって $Z=1-\sum_{kq}|\psi_{kq}|^2=|\psi_0|^2$（規格化条件より）。

$$
\text{Define}\quad \Pi_q=\frac{1}{\frac{m}{4\pi\hbar^2a_s}-\frac1V\sum_k\frac{1}{2\epsilon_k}-\frac1V\sum_{|k|>k_F}\frac{1}{\omega-E_{kq}(p)}},
$$

したがって自己エネルギーは

$$
\Sigma(p,\omega)=\frac1V\sum_{|q|< k_F}\Pi_q(p,\omega).
$$

以下より

$$
\psi_{kq}=\frac gV\frac{\chi_q}{\mathcal E-E_{kq}(p)},\quad \chi_q=\frac{\psi_0}{1-\frac gV\sum_{|k|>k_F}\frac{1}{\mathcal E-E_{kq}(p)}}\quad\Rightarrow\quad \psi_{kq}=\frac1V\frac{\Pi_q}{\omega-E_{kq}(p)}\psi_0 ,
$$

したがって

$$
\frac{1}{|\psi_0|^2}=\frac1Z=\Big(1+\frac{1}{V^2}\sum_{\substack{k>k_F\\ q< k_F}}\frac{\Pi_q^2}{(\omega-E_{kq}(p))^2}\Big),
$$

$$
\frac{\partial\Pi_q^{-1}}{\partial\omega}=-\frac{1}{\Pi_q^2}\frac{\partial\Pi_q}{\partial\omega}=\frac1V\sum_{|k|>k_F}\frac{1}{(\omega-E_{kq}(p))^2},
$$

一方

$$
\frac{1}{V^2}\sum_{\substack{k>k_F\\ q< k_F}}\frac{\Pi_q^2}{(\omega-E_{kq}(p))^2}=-\frac1V\sum_{q< k_F}\frac{\partial\Pi_q}{\partial\omega}=-\frac{\partial\Sigma(p,\omega)}{\partial\omega},
$$

したがって $\frac1Z=\big(1-\frac{\partial}{\partial\omega}\Sigma(p,\omega)\big)$。

> **【まとめ】**
> 
> $$\frac{m^*}{m}=\frac{1-\frac{\partial\Sigma}{\partial\omega}}{1+\frac{\partial\Sigma}{\partial(p^2/2m)}},\qquad \frac1Z=1-\frac{\partial}{\partial\omega}\Sigma(p,\omega)$$
>

## 第 6 章　フェルミ超流体

相互作用するフェルミオン：

$$
\hat H=\sum_{k\sigma}(\epsilon_k-\mu)c_{k\sigma}^\dagger c_{k\sigma}+\frac gV\sum_{kk'q}c_{k+\frac q2\uparrow}^\dagger c_{-k+\frac q2\downarrow}^\dagger c_{-k'+\frac q2\downarrow}c_{k'+\frac q2\uparrow}
$$

## 2.1　FS の安定性

$|0\rangle$ と $|FS\rangle$ の上での対励起を考える。

#### 1⃝ 真空背景（$\mu=0$）：Cooper 問題

$$
{}|\Psi\rangle=\sum_k\psi_kc_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger|0\rangle,\qquad H|\Psi\rangle=E|\Psi\rangle\ \Rightarrow\ 2\epsilon_k\psi_k+\frac gV\sum_{k'}\psi_{k'}=E\psi_k
$$

$\Rightarrow$ 自己無撞着方程式

$$
\frac1g=\frac1V\sum_k\frac{1}{E-2\epsilon_k},
$$

$g$ に対するくりこみ条件：

$$
\frac{m}{4\pi\hbar^2a_s}=\frac1V\sum_k\Big(\frac{1}{E-2\epsilon_k}+\frac{1}{2\epsilon_k}\Big)=f(E).
$$

**$a_s>0$ では $E_b$ が解けて束縛状態が存在する；しかし $a_s<0$ では解がないので、真空は正の $a_s$ に対して不安定である。**

#### 2⃝ FS 背景

$\epsilon_k$ を $\epsilon_k-\mu$ に置き換えればよい。$\mu=E_F$：

$$
\frac{m}{4\pi\hbar^2a_s}=\frac1V\sum_k\Big(\frac{1}{E-2(\epsilon_k-\mu)}+\underbrace{\frac{1}{2\epsilon_k}}_{\text{くりこみに由来}}\Big)=g(E).
$$

**完全に不安定であり、$a_s$ がどんな値でもより安定な対励起が存在する** $\Rightarrow$ 基底状態の再構成（reconstruction of GS）。

## 2.2　BCS 平均場ハミルトニアン

$$
gA^\dagger A=\langle gA^\dagger\rangle A+A^\dagger\langle gA\rangle+\underbrace{\big(gA^\dagger A-\langle gA^\dagger\rangle A-A^\dagger\langle gA\rangle\big)}_{=\,g(A^\dagger-\langle A^\dagger\rangle)(A-\langle A\rangle)-g\langle A^\dagger\rangle\langle A\rangle},
$$

ゆらぎ $g(A^\dagger-\langle A^\dagger\rangle)(\hat A-\langle \hat A\rangle)$ を無視すると、

$$
gA^\dagger A=\langle gA^\dagger\rangle A+A^\dagger\langle gA\rangle-\frac{\langle gA^\dagger\rangle\langle gA\rangle}{g}.
$$

**重心運動量が 0、すなわち $q=0$ の場合を考える。**

$$
\begin{aligned}
\hat{\mathcal H}&=\sum_{k\sigma}(\epsilon_k-\mu)c_{k\sigma}^\dagger c_{k\sigma}+\frac gV\sum_{kk'q}c_{k+\frac q2\uparrow}^\dagger c_{-k+\frac q2\downarrow}^\dagger c_{-k'+\frac q2\downarrow}c_{k'+\frac q2\uparrow}\\
&=\sum_{k\sigma}(\epsilon_k-\mu)c_{k\sigma}^\dagger c_{k\sigma}+\frac gV\sum_{kk'}c_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger c_{-k'\downarrow}c_{k'\uparrow}\\
&=\sum_{k\sigma}(\epsilon_k-\mu)c_{k\sigma}^\dagger c_{k\sigma}+\frac gV\Big(\underbrace{\sum_kc_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger}_{A^\dagger}\Big)\Big(\underbrace{\sum_{k'}c_{-k'\downarrow}c_{k'\uparrow}}_{A}\Big).
\end{aligned}
$$

**$\Delta=-\frac gV\sum_k\langle c_{-k\downarrow}c_{k\uparrow}\rangle=\langle gA^\dagger\rangle$ とおく；$\Delta$ には自由な位相因子があるので、正の実数にとる。** したがって

$$
\begin{aligned}
\hat H_{\rm BCS}&=\sum_{k\sigma}(\epsilon_k-\mu)c_{k\sigma}^\dagger c_{k\sigma}\ \underbrace{-\ \Delta\sum_kc_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger-\Delta\sum_kc_{-k\downarrow}c_{k\uparrow}-\frac{\Delta^2V}{g}}_{\text{MF Approx}}\\
&=\sum_k\Big[\begin{pmatrix}c_{k\uparrow}^\dagger & c_{-k\downarrow}\end{pmatrix}\begin{pmatrix}\epsilon_k-\mu & -\Delta\\ -\Delta & -(\epsilon_k-\mu)\end{pmatrix}\begin{pmatrix}c_{k\uparrow}\\ c_{-k\downarrow}^\dagger\end{pmatrix}+(\epsilon_k-\mu)\Big]-\frac{\Delta^2V}{g}\\
&=\sum_k\big[\mathcal E_k(\alpha_k^\dagger\alpha_k-\beta_k\beta_k^\dagger)+(\epsilon_k-\mu)\big]-\frac{\Delta^2V}{g}\\
&=\sum_k\big[\mathcal E_k(\alpha_k^\dagger\alpha_k+\beta_k^\dagger\beta_k)-(\mathcal E_k-\epsilon_k+\mu)\big]-\frac{\Delta^2V}{g}.
\end{aligned}
$$

> **【新しいエネルギースペクトルと新しい準粒子（このとき変換はユニタリー）】**
> 
> $$\mathcal E_k=\sqrt{(\epsilon_k-\mu)^2+\Delta^2},\qquad \begin{cases}\alpha_k=u_kc_{k\uparrow}-v_kc_{-k\downarrow}^\dagger\\ \beta_k^\dagger=v_kc_{k\uparrow}+u_kc_{-k\downarrow}^\dagger\end{cases}$$
> 
> $$u_k^2=\frac12\Big(1+\frac{\epsilon_k-\mu}{\mathcal E_k}\Big),\quad v_k^2=\frac12\Big(1-\frac{\epsilon_k-\mu}{\mathcal E_k}\Big)$$
>

$\alpha_k$、$\beta_k$ は依然としてフェルミオンの反交換関係を満たす。

## 2.3　対角化

#### 1⃝ 新しい基底状態

$\alpha_k|BCS\rangle=0$、$\beta_k|BCS\rangle=0$ より、

$$
{}|BCS\rangle=\prod_k\big(\underbrace{u_k}_{\text{空状態}}+\underbrace{v_kc_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger}_{\text{pairing}}\big)|0\rangle\qquad\text{{（重ね合わせ状態）}}.
$$

$$
\begin{aligned}
\alpha_k|BCS\rangle&=(u_kc_{k\uparrow}-v_kc_{-k\downarrow})\prod_k(u_k+v_kc_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger)|0\rangle
=(u_kc_{k\uparrow}-v_kc_{-k\downarrow})v_kc_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger|0\rangle\\
&=u_kv_k\underbrace{c_{k\uparrow}c_{k\uparrow}^\dagger}_{(1-c_{k\uparrow}^\dagger c_{k\uparrow})}c_{-k\downarrow}^\dagger|0\rangle-v_k^2c_{-k\downarrow}c_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger|0\rangle
=u_kv_kc_{-k\downarrow}^\dagger|0\rangle+v_k^2c_{k\uparrow}^\dagger|0\rangle .
\end{aligned}
$$

運動量分布：$n_{k\sigma}=|v_k|^2$。

#### 2⃝ ゼロ点エネルギー、ギャップ関数

$$
E_{\rm BCS}=\sum_k\big[(\epsilon_k-\mu)-\mathcal E_k\big]-\frac{\Delta^2V}{g},
$$

$$
\langle BCS|H_{\rm BCS}|BCS\rangle=E_{\rm BCS}\ \Rightarrow\ \Delta=-\frac gV\sum_kv_ku_k=-\frac gV\sum_k\frac{\Delta}{2\mathcal E_k}\;\Big(=-\frac gV\sum_k\frac{\Delta}{2\sqrt{(\epsilon_k-\mu)^2+\Delta^2}}\Big).
$$

自己無撞着に解くが、発散の問題がある。くりこみ：

$$
\frac{m}{4\pi\hbar^2a_s}=\frac1g+\frac1V\sum_k\frac{1}{2\epsilon_k},
$$

$$
-\frac gV\sum_k\frac{1}{2\mathcal E_k}
=\frac{\overbrace{\frac1V\sum_k\Big(\frac{1}{2\mathcal E_k}-\frac{1}{2\epsilon_k}\Big)+\frac{m}{4\pi\hbar^2a_s}}^{=0}+\frac1V\sum_k\frac{1}{2\epsilon_k}-\frac{m}{4\pi\hbar^2a_s}}{\frac1V\sum_k\frac{1}{2\epsilon_k}-\frac{m}{4\pi\hbar^2a_s}}=1,
$$

したがって

> **【ギャップ方程式（$\Delta$ を決める）】**
> 
> $$-\frac{m}{4\pi\hbar^2a_s}=\frac1V\sum_k\Big(\frac{1}{2\mathcal E_k}-\frac{1}{2\epsilon_k}\Big)\quad\Big(\text{or }\frac{\partial E_{\rm BCS}}{\partial\Delta}=0\Big)$$
> 
> $$\Longrightarrow\ -\frac{m}{4\pi\hbar^2a_s}=\frac1V\sum_k\Big(\frac{1}{2\sqrt{(\epsilon_k-\mu)^2+\Delta^2}}-\frac{1}{2\epsilon_k}\Big)$$
>

#### 3⃝ 励起スペクトル

$$
\left.\begin{array}{l}\alpha_{k_0}^\dagger|BCS\rangle\\ \beta_{k_0}^\dagger|BCS\rangle\end{array}\right\}\Rightarrow\Delta E=\mathcal E_{k_0},\qquad \alpha_{k_0}^\dagger\beta_{k_0}^\dagger|BCS\rangle\Rightarrow\Delta E=2\mathcal E_{k_0}.
$$

$\Delta\to0$ のとき

$$
\begin{cases}
u_k^2=\frac12\Big(1+\frac{\epsilon_k-\mu}{\sqrt{(\epsilon_k-\mu)^2+\Delta^2}}\Big)\to\frac12\Big(1+\frac{\epsilon_k-\mu}{|\epsilon_k-\mu|}\Big)=\theta(\epsilon_k-\mu)\\[8pt]
v_k^2=\frac12\Big(1-\frac{\epsilon_k-\mu}{\sqrt{(\epsilon_k-\mu)^2+\Delta^2}}\Big)\to\frac12\Big(1-\frac{\epsilon_k-\mu}{|\epsilon_k-\mu|}\Big)=\theta(\mu-\epsilon_k)
\end{cases}
$$

$$
\begin{array}{lll}
\epsilon_k<\mu,\ k< k_F: & \alpha_k^\dagger=u_kc_{k\uparrow}^\dagger-v_kc_{-k\downarrow}\to c_{-k\downarrow}, & \text{FS の下のホール励起}\\
 & \beta_k^\dagger=v_kc_{k\uparrow}+u_kc_{-k\downarrow}^\dagger\to c_{k\uparrow}, & \\[4pt]
\epsilon_k>\mu,\ k>k_F: & \alpha_k^\dagger\to c_{k\uparrow}^\dagger,\quad \beta_k^\dagger\to c_{k\downarrow}^\dagger & \text{FS の上の粒子励起}
\end{array}
$$

## 2.4　BCS 対形成の物理的解釈

![図 3](/posts/cold-atom-course-notes-2/fig_3.png)

$k\in FS$ をとると、$-k\in FS$ でもある。$\Delta=0$ のとき (a) の 4 つの状態は縮退している。FS 上の FL 励起はギャップレスだからである（$k$ 空間での対形成）。$\Rightarrow$ 空状態と対状態の結合（縮退摂動）を導入すると、**より安定な基底状態が生じる。これは FS 付近で最も顕著だが、FS から離れたところでも同様の対形成がある**。

## 2.5　BCS–BEC クロスオーバー

パラメータは $-\frac{1}{k_Fa_s}$。

![図 4](/posts/cold-atom-course-notes-2/fig_4.png)

*図中の表記：波包大小 = 波束の大きさ*

正の $a_s\Rightarrow$ 束縛状態：$E_b=-\frac{\hbar^2}{ma_s^2}\Rightarrow\mu=-\frac{\hbar^2}{2ma_s^2}$、大きさ $a_s$ の分子ボソン。

**BEC 極限**：$|a_s|\ll\frac{1}{k_F}$、$E_b\gg\frac{\hbar^2k_F^2}{2m}$ $\to$ フェルミオン的な特徴を失い、BEC が起こりうる。

負の $a_s\Rightarrow$ FS 表面付近の運動量空間での対形成。

BCS 波動関数を書き直す

$$
{}|BCS\rangle\propto\prod_k\Big(1+\frac{v_k}{u_k}c_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger\Big)|0\rangle=\exp\Big\{\sum_k\frac{v_k}{u_k}c_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger\Big\}|0\rangle,\qquad \tilde g_k=\frac{v_k}{u_k}=\frac{\Delta}{\mathcal E_k+(\epsilon_k-\mu)} .
$$

規格化因子 $A=\sum_k|\tilde g_k|^2$、$g_k=\tilde g_k/\sqrt A$ とすると $\sum_k|g_k|^2=1$。対になったフェルミオンの生成演算子を定義する

$$
b^\dagger=\sum_kg_k\,c_{k\uparrow}^\dagger c_{-k\downarrow}^\dagger .
$$

Cooper 対の波動関数：

$$
\psi(\vec r)=\frac{1}{\sqrt{(2\pi)^3}}\int\mathrm d^3k\,g_k\,e^{i\vec k\cdot\vec r}\qquad\text{（$k\uparrow$ と $-k\downarrow$ が実空間で互いに束縛されているならば）}.
$$

BEC を記述できるためには $[b,b^\dagger]\approx1$ であるべきだ；実際には

$$
[b,b^\dagger]=\sum_k|g_k|^2(1-n_{k\uparrow}-n_{-k\downarrow})
$$

したがって、ボソン演算子となる条件は $n_{k\uparrow},n_{-k\downarrow}\to0$ であることがわかる。**そのとき** $|\Psi\rangle\propto e^{\sqrt A\,b^\dagger}|0\rangle$（BEC におけるコヒーレント状態）。以上で BCS–BEC クロスオーバーの過程と条件を大まかに紹介した。

## 2.6　化学ポテンシャルとギャップ方程式

これら 2 つの結果は 2 本の自己無撞着方程式から得られる：

1.  ギャップ方程式：$-\dfrac{m}{4\pi\hbar^2a_s}=\dfrac1V\sum_k\Big(\dfrac{1}{2\mathcal E_k}-\dfrac{1}{2\epsilon_k}\Big)$；

2.  数方程式：$N_\sigma=\sum_kn_{k\sigma}=\sum_k|v_k|^2$、$N_\uparrow=N_\downarrow=N$、したがって

$$
\frac{k_F^3}{6\pi^2}=n=\frac{1}{2V}\sum_k\Big(1-\frac{\epsilon_k-\mu}{\mathcal E_k}\Big),\qquad E_F=\frac{\hbar^2k_F^2}{2m}.
$$

傍注（Fermi 球の数え上げ）：$N=\int\frac{\mathrm d\omega}{h^3}=$ $=\frac{4\pi}{(2\pi)^3}\frac{k_F^3}{3}=\frac{k_F^3}{6\pi^2}$。

## 2.7　数値計算のための無次元化

次のようにおく

$$
\begin{cases}\tilde k=k/k_F\\ \tilde\mu=\mu/E_F\\ \tilde\Delta=\Delta/E_F\end{cases}\qquad
\begin{array}{ll}
\text{gap}: & -\dfrac{m}{4\pi\hbar^2a_s}=\dfrac1V\sum_k\Big(\dfrac{1}{2\mathcal E_k}-\dfrac{1}{2\epsilon_k}\Big)\\[10pt]
 & \dfrac{1}{4\pi}\Big(-\dfrac{1}{k_Fa_s}\Big)=\displaystyle\int\frac{\mathrm d^3\tilde k}{(2\pi)^3}\Big(\frac{1}{\big((\tilde k^2-\tilde\mu)^2+\tilde\Delta^2\big)^{1/2}}-\frac{1}{\tilde k^2}\Big)\\[14pt]
\text{num}: & \dfrac{k_F^3}{6\pi^2}=\dfrac{1}{2V}\sum_k\Big(1-\dfrac{\epsilon_k-\mu}{\mathcal E_k}\Big)\\[10pt]
 & \dfrac{1}{6\pi^2}=\dfrac12\displaystyle\int\frac{\mathrm d^3\tilde k}{(2\pi)^3}\Big(1-\frac{\tilde k^2-\tilde\mu}{\big((\tilde k^2-\tilde\mu)^2+\tilde\Delta^2\big)^{1/2}}\Big)
\end{array}
$$

![図 5](/posts/cold-atom-course-notes-2/fig_5.png)

*図中の表記：中间态 = 中間状態*

## 2.8　BCS 極限

$\Delta\ll\mu$、$\mu\simeq E_F$ より

> **【BCS 極限】**
> 
> $$\Delta=\frac{8E_F}{e^2}\exp\Big(\frac{\pi}{2k_Fa_s}\Big)$$
>

FS 付近の $\Delta$ 程度の範囲内でのみ変化がある。

## 2.9　BEC 極限

このときスピン $\uparrow$ と $\downarrow$ のフェルミオンは束縛対を形成する。$\mu<0$ かつ $|\mu|\gg\Delta$ のとき、$|\epsilon_k-\mu|\ge-\mu\gg\Delta$ となる（**漸近線から見てとれる**）。

#### 1⃝ $\Delta$ の 0 次で二体束縛状態のギャップ方程式が再現される

$$
-\frac{m}{4\pi\hbar^2a_s}=\sum_k\Big(\frac{1}{2(\epsilon_k-\mu)}-\frac{1}{2\epsilon_k}\Big),\qquad \mathcal E_k\to\epsilon_k-\mu\ \Rightarrow\ \begin{cases}v_k^2\simeq0\\ n_{k\sigma}\simeq0\end{cases}
$$

したがってこのとき $[b,b^\dagger]=\sum|g_k|^2=1$ となりうるので、**確かにボソンである**。$2\mu=E_b$ とおくと $\frac{\mu}{E_F}=-\big(\frac{1}{k_Fa_s}\big)^2$ を得る。

$$
\tilde g_k=\frac{v_k}{u_k}=\frac{\Delta}{\mathcal E_k+(\epsilon_k-\mu)}\approx\frac{\Delta}{2(\epsilon_k-\mu)}\approx\frac{\Delta}{-2\mu}\big(1-k^2a_s^2\big)
$$

**$k$ 空間での分布範囲は $\frac{1}{a_s}$ なので、実空間でのサイズは $\sim a_s$。**

#### 2⃝ $\Delta$ の 1 次補正

**分子間の相互作用を反映し、それによって BEC が生じる。** 数方程式 $\frac{k_F^3}{6\pi^2}=n=\frac{1}{2V}\sum_k\Big(1-\frac{\epsilon_k-\mu}{\sqrt{\Delta^2+(\epsilon_k-\mu)^2}}\Big)$ から

$$
\frac{16}{3\pi}=\Big(\frac{\Delta}{E_F}\Big)^2\sqrt{\frac{E_F}{-\mu}},\qquad\text{ここに }\frac{\mu}{E_F}=-\frac{1}{(k_Fa_s)^2}\text{ を代入すると}\quad \Delta=4E_F/\sqrt{3\pi k_Fa_s}.
$$

したがって確かに BEC 極限が存在する：$\frac{\Delta}{-\mu}\sim(k_Fa_s)^{3/2}\ll1$。

$\Delta$ の 1 次でのギャップ方程式：

$$
-\frac{\pi}{4k_Fa_s}=-\frac\pi4\sqrt{\frac{-\mu}{E_F}}-\frac{\sqrt{-\mu/E_F}\,\pi}{64}\Big(\frac{\Delta}{-\mu}\Big)^2 .
$$

$\mu$ の 1 次補正：

$$
\frac{\mu}{E_F}=-\frac{1}{(k_Fa_s)^2}\Big(1-\frac18\Big(\frac{\Delta}{-\mu}\Big)^2\Big)=-\frac{1}{(k_Fa_s)^2}+\frac{2k_Fa_s}{3\pi}.
$$

分子の化学ポテンシャル：

$$
\mu_m=2\mu=-\frac{\hbar^2}{ma_s^2}+\underbrace{\frac{4\pi\hbar^2\overbrace{(2a_s)}^{\text{分子間の散乱長}}}{\underbrace{(2m)}_{\text{分子の質量}}}n_m}_{\text{interaction}}
$$

$\Downarrow$ BEC の平均場法により $\Rightarrow\mu=Un_0$、$U=\frac{4\pi\hbar^2a_s}{m}$。これより、対応するボソン対どうしの二体相互作用の散乱長は $2a_s=a_m$ となる；厳密な 4 体計算では $\Rightarrow a_m=0.6a_s$ であり、いずれにせよ $a_m\sim a_s$。これはまた、ハードコアに似たボソン対が $a_s$ 程度の実空間サイズをもつことも示している。

> **【まとめ（BEC 極限）】**
>
> $\tilde g_k$ の $k$ 空間での分布範囲 $\sim1/a_s\Rightarrow$ 実空間サイズ $a_s$；  
> 0 次 $\to\mu\approx\frac12E_b=-\frac{\hbar^2}{2ma_s^2}$；  
> 1 次 $\to$ 数方程式 $\to\Delta\propto\frac{1}{\sqrt{k_Fa_s}}$；ギャップ方程式 $\to\mu=\frac12E_b+Un_m\to a_m\sim a_s\to$ 実空間サイズ $a_s$。

## 2.10　励起と超流動性

![図 6](/posts/cold-atom-course-notes-2/fig_6.png)

*図中の表記：对应 = 対応*

## 2.11　2 種類の低エネルギー励起

#### 1⃝ フェルミオン的励起

すなわち $\alpha_k^\dagger$、$\beta_k^\dagger$ であり、その分散は $\mathcal E_k$ で決まる。

![図 7](/posts/cold-atom-course-notes-2/fig_7.png)

(iii) 中間領域：

![図 8](/posts/cold-atom-course-notes-2/fig_8.png)

*図中の表記：当 = 〜のとき、变大，粒子数有变多趋势， = が大きくなると、粒子数が増える傾向があり、从而 = したがって、最终 = 最終的に、负数 = 負の数*

#### 2⃝ ボソン的モード

すなわち二原子分子のフォノンモードである。BEC では実空間に分子が存在するので理解しやすい；BCS では対応するフォノンモードは重心運動量に由来するが、$H_{\rm BCS}$ は $p_{\rm c.o.M}=0$ で考えているので、乱雑位相近似（RPA）を用いて解く。結論：フォノンモードの音速は BEC より BCS のほうが大きい。

したがって BCS ではフェルミオン的モードが支配的（よりエネルギーが低い）であり、BEC ではボソン的モードが支配的（フェルミオン的ギャップが非常に大きい）である。

## 2.12　中間領域

複雑！

1.  $|a_s|$ が非常に大きいときは非摂動的；

2.  ボソン的モードとフェルミオン的モードの両方に同時に注意を払う必要がある。

## 第 7 章　相互作用のないバンド

## 3.1　バンド理論

### 一次元格子

離散的な並進対称性が異なる $k$ を結合させる：$V(x)=V(x+R)\Rightarrow$ 例えば

$$
V(x)=V_0\cos^2(k_0x)=\frac{V_0}{4}\big[e^{-2ik_0x}+e^{2ik_0x}+2\big],
$$

したがって $Ve^{ikx}\to e^{i(k\pm2k_0)x}$：$|k\rangle$ と $|k\pm 2nk_0\rangle$ が結合する。$\pm[(2n-1)k_0,(2n+1)k_0]$ の状態を同一の $[-k_0,k_0]$ の第 1 ブリルアンゾーン（1BZ）の中に入れることができ、そうすると結合した状態は同じ $k$ と異なるエネルギーをもつ $\Rightarrow$ **バンド指数 $m$ でラベルづけする**。ある $k$ に対するハミルトニアンの部分ブロック：

$$
\begin{pmatrix}
\ddots & \ddots & & \\
\ddots & \frac{\hbar^2(k+n2k_0)^2}{2m} & \frac{V_0}{4} & \\
 & \frac{V_0}{4} & \ddots & \ddots\\
 & & \ddots & \ddots
\end{pmatrix}
\ \longrightarrow\ \text{対角化し、$k$、$m$ で表す：$n(k)$ の第 $m$ 固有状態}
$$

（対角要素：自由電子のエネルギー；非対角要素 $\frac{V_0}{4}$：結合。）したがって

$$
\psi_k^m(x)=\frac{1}{\sqrt L}\sum_nu_n^m(k)\,e^{i(k+n2k_0)x}\qquad\text{（新しい固有状態：Bloch 波動関数）}.
$$

BZ 境界では補正が大きく、縮退摂動 $\Rightarrow$ バンド反発とバンドギャップ。

### 絶縁体の分類

$$
\text{絶縁体：電荷ギャップあり}\ \begin{cases}
\text{バンド絶縁体}\ \begin{cases}\text{topological}\\ \text{topological trivial}\end{cases}\quad\text{{（占有バンドのトポロジカルな性質で決まる）}}\\[10pt]
\text{Mott 絶縁体}\ \Rightarrow\ \text{interaction}
\end{cases}
$$

### 高次元

1⃝ 間接バンドギャップ；2⃝ バンド内部の Van Hove 特異点（局所的な極大／極小、鞍点）。

### Wannier 波動関数

$$
w_m(x-x_i)=\frac{1}{\sqrt{N_s}}\sum_ke^{-ikx_i}\psi_k^m(x),\qquad x_i=(2i+1)\pi/2k_0\ \text{labels the site index}.
$$

Wannier 波動関数を用いて波動関数を構成できる：

$$
\psi_k^m(x)=\frac{1}{\sqrt{N_s}}\sum_ie^{ikx_i}w_m(x-x_i).
$$

Wannier 関数は正規直交完全な一粒子基底をなす：

$$
\int w_m^*(x-x_i)\,w_{m'}(x-x_j)\,\mathrm dx=\delta_{mm'}\delta_{ij}.
$$

### 最局在 Wannier 関数（TB 模型）

$\tilde\psi_k^m(x)=e^{i\theta_m(k)}\psi_k^m(x)$、$\theta_m(k_0)=\theta_m(-k_0)$（運動量に依存する位相の自由度がある）なので、$\theta_m(k)$ をうまく選んで $\tilde\psi_k^m(x)$ が最大限に局在するようにできる（結論として $\theta_m(k)$ は $k$ 空間で一様であることが要求される）。

### TB 模型

場の演算子 $\hat\psi(\vec r)=\sum_{m,R_i}\hat b_{m,i}\,w_m(\vec r-\vec R_i)$。一般の第二量子化ハミルトニアン

$$
\hat H=\int\mathrm d^3r\,\hat\psi^\dagger(\vec r)\Big[-\frac{\hbar^2}{2m}\nabla^2+U(\vec r)\Big]\hat\psi(\vec r)+\frac12\int\mathrm d^3r_1\mathrm d^3r_2\,\hat\psi^\dagger(\vec r_1)\hat\psi^\dagger(\vec r_2)V(\vec r_1,\vec r_2)\hat\psi(\vec r_2)\hat\psi(\vec r_1).
$$

したがって一般の格子模型は次を与える

$$
\hat H=-\sum_{ijm}J_{ij}^m\,b_{m,i}^\dagger b_{m,j}+\frac12U_{iji'j'}^{mnm'n'}\sum_{\substack{mnm'n'\\ iji'j'}}b_{m,i}^\dagger b_{m',i'}^\dagger b_{n,j}b_{n',j'}-\mu\sum_{i,m}b_{m,i}^\dagger b_{m,i},
$$

ここで $J_{ij}^m$ はサイト間ホッピングを、$\mu$ はオンサイトポテンシャルを表す。

簡単化：バンド指数を無視する（単一バンド模型）；$w_m$ は最大局在にとってあるので、最近接の $J$ のみ、またオンサイト相互作用のみを考えればよい。こうして Hubbard 模型となる：

> **【Hubbard 模型】**
> 
> $$H=-J\sum_{\langle ij\rangle,\sigma}c_{i\sigma}^\dagger c_{j\sigma}+U\sum_in_{i\uparrow}n_{i\downarrow}-\mu\sum_{i\sigma}n_{i\sigma}$$
>

$U$ を無視すれば TB バンド模型となる。さらに Fourier 変換を導入できる

$$
b_i=\frac{1}{\sqrt{N_s}}\sum_kb_ke^{ik\cdot r_i},\qquad k\in1\text{BZ}.
$$

立方格子の場合、したがって

$$
-J\sum_{\langle ij\rangle}b_i^\dagger b_j=-2J\sum_k\big[\cos(\vec k\cdot\hat x)+\cos(\vec k\cdot\hat y)+\cos(\vec k\cdot\hat z)\big]b_k^\dagger b_k .
$$

## 3.2　Dirac 半金属

### ハニカム格子

1 つの単位胞は A、B サイトを含む。

![図 9](/posts/cold-atom-course-notes-2/fig_9.png)

*図中の表記：两个 = 2 つの、在 = 〜において、处相接（示意） = で接する（模式図）*

$$
\vec a_1=(0,\sqrt3)a,\quad \vec a_2=\Big(\frac32,-\frac{\sqrt3}{2}\Big)a,\quad \Big(\vec a_3=\Big(-\frac32,-\frac{\sqrt3}{2}\Big)a\Big)
$$

$$
\longrightarrow\ \text{reciprocal lattice}\quad \vec b_1=\frac{2\pi}{a}\Big(\frac13,\frac{1}{\sqrt3}\Big),\quad \vec b_2=\frac{2\pi}{a}\Big(\frac23,0\Big).
$$

図 (b) のように 1BZ をとり、$\vec K=\frac{2\pi}{a}\big(0,\frac{2}{3\sqrt3}\big)$、$\vec K'=\frac{2\pi}{a}\big(0,-\frac{2}{3\sqrt3}\big)$ とする（後で $K$、$K'$ が Dirac 点であることがわかる）。

$$
\hat H=-J_1\sum_{\langle ij\rangle}\big(c_{B,j}^\dagger c_{A,i}+\text{h.c.}\big)\ \Big\downarrow\ \text{Bloch ハミルトニアンの形に書く}
$$

![図 10](/posts/cold-atom-course-notes-2/fig_10.png)

$$
\hat H=\sum_k\begin{pmatrix}c_A^\dagger(k) & c_B^\dagger(k)\end{pmatrix}\hat H(\vec k)\begin{pmatrix}c_A(k)\\ c_B(k)\end{pmatrix},\qquad
\hat H(\vec k)=-J_1\begin{pmatrix}0 & 1+e^{i\vec k\cdot\vec a_3}+e^{-i\vec k\cdot\vec a_2}\\ 1+e^{-i\vec k\cdot\vec a_3}+e^{i\vec k\cdot\vec a_2} & 0\end{pmatrix}.
$$

左下の要素は $c_B^\dagger c_A$（A $\to$ B）に対応する：1⃝ $1$：同じ単位胞；2⃝ $e^{i\vec k\cdot\vec a_2}$：$\vec a_2$ 方向の隣の単位胞；3⃝ $e^{-i\vec k\cdot\vec a_3}$：$-\vec a_3$ 方向の隣の単位胞。注：$e^{i\vec k\cdot(\text{ホッピング方向})}$。

$\hat H(k)$ は後で $H(k)=\vec B(\vec k)\cdot\vec\sigma$ と書けて $\Rightarrow$ 対応する固有値は $\pm|\vec B(\vec k)|$ である。このとき $B_z=0$、

$$
B_x=-J_1\big(1+\cos(\vec k\cdot\vec a_3)+\cos(\vec k\cdot\vec a_2)\big),\qquad B_y=J_1\big(\sin(\vec k\cdot\vec a_3)-\sin(\vec k\cdot\vec a_2)\big).
$$

$|\vec B(\vec K)|=|\vec B(\vec K')|=0\Rightarrow$ Dirac 点 $\Rightarrow$ Dirac 半金属であることがわかる。

### Dirac 点の安定性

摂動を導入する：1⃝ 第二近接（位相なし）；2⃝ ホッピング強度の変化；3⃝ 第三近接。

$$
H(k)=\begin{pmatrix}\Lambda_1 & 1+\Lambda_2e^{i\vec k\cdot\vec a_2}+\Lambda_2e^{-i\vec k\cdot\vec a_2}+\Lambda_3\\ 1+\Lambda_2^*e^{-i\vec k\cdot\vec a_2}+\Lambda_2^*e^{i\vec k\cdot\vec a_2}+\Lambda_3^* & \Lambda_1\end{pmatrix}
$$

これは Dirac 点の位置を変えるだけで、消滅させることはない。

### Dirac／Weyl 点の方程式

$B_z=0$ のとき、2 次元系では

$$
\begin{cases}B_x(k_x,k_y)=0\\ B_y(k_x,k_y)=0\end{cases}\Rightarrow\ \text{2 Eqns 2 Variables、一般に常に解をもつ}
$$

（解がないのは $K$ と $K'$ が合体（merge）する場合に対応する $\Rightarrow$ 通常の絶縁体。）$B_z\neq0$ で 2 次元系の場合 $\Rightarrow$ 3 Eqns 2 Variables となり、一般に解はない；$B_z\neq0$ で 3 次元系の場合は常に解がある $\Rightarrow$ Weyl 点と Weyl 半金属。

### Dirac 半金属のトポロジー

ある写像のトポロジカルな分類を考える：$K$ 点まわりの一周 $q=k-K\longrightarrow\hat B(k)=\frac{\vec B(k)}{|\vec B(k)|}$。

![図 11](/posts/cold-atom-course-notes-2/fig_11.png)

一般には $S^1\to S^2$ であり、$\pi_1(S^2)$ は自明である；しかし $B_z=0$ なので $\pi_1(S^1)=\mathbb Z$ となり、巻き付き数（winding number）で分類できる。$K$、$K'$ のまわりの一周では、対応する巻き付き数が逆符号になる。

### なぜ巻き付き数（トポロジカル不変量）がゼロでないのか？

$K$、$K'$ 点では $|\vec B(K)|=|\vec B(K')|=0$ であり、したがって $\hat B(k)$ が well-defined でないからである。これは渦（Vortex）に似ている：渦の中心（core）では $n\to0$ となり、位相が well-defined でない。どちらもトポロジカル欠陥である；写像が well-defined でない点が、考えている $S^1$（原像）の境界を横切るとき、**トポロジカル数の不連続な変化**が生じる。

Weyl 半金属では、$S^2$ で Weyl 点（あるいは系のある領域）を囲むことができる：$S^2$ 上の $k$ 点 $\longrightarrow\hat B(k)=\vec B(k)/|\vec B(k)|\in S^2$。このときは $B_z=0$ である必要はなく、$\pi_2(S^2)=\mathbb Z$ が Chern 数に対応する。**これは実空間では Monopole（磁気単極子）に対応する。**

### $B_z(k)=0$ の対称性による保護

最近接ホッピングのハニカム格子は空間反転対称性（A$\leftrightarrow$B）と時間反転対称性（TRS）をもつ。

#### 1⃝ IS（A$\leftrightarrow$B）（Bloch ハミルトニアンに対して $k\to-k$）

したがって Bloch ハミルトニアンは次のように変化する

$$
H(k)\to\underbrace{\sigma_x}_{\text{A、B を入れ替える}}\hat H(-k)\sigma_x=\hat H(k)\qquad\text{{（反転後も系は不変）}},
$$

$$
\text{したがって}\quad \begin{array}{ll} B_x(k)=B_x(-k) & \sigma_x\sigma_x\sigma_x=\sigma_x\\ B_y(k)=-B_y(-k) & \sigma_x\sigma_y\sigma_x=-\sigma_y\\ B_z(k)=-B_z(-k) & \sigma_x\sigma_z\sigma_x=-\sigma_z\end{array}
$$

#### 2⃝ TRS（$k\to-k$ を $H(k)$ に施す）とともに複素共役をとる

$$
\mathcal T\hat H(-k)\mathcal T^{-1}=\hat H(k),\qquad\text{したがって}\quad \begin{array}{ll} B_x(k)=B_x(-k) & \mathcal T\sigma_x\mathcal T^{-1}=\sigma_x\\ B_y(k)=-B_y(-k) & \mathcal T\sigma_y\mathcal T^{-1}=-\sigma_y\\ B_z(k)=B_z(-k) & \mathcal T\sigma_z\mathcal T^{-1}=\sigma_z\end{array}
$$

> **【対称性による保護】**
>
> したがって IS + TRS $\Rightarrow B_z=0$。

## 3.3　トポロジカルバンド絶縁体

**以前のトポロジカル欠陥の議論では、BZ 内の境界のような $S^{d-1}$ から波動関数空間への写像のトポロジーを考えた；** 今度は BZ 全体 $\to$ 波動関数空間 を考える。

### 一次元：SSH

![図 12](/posts/cold-atom-course-notes-2/fig_12.png)

$$
\begin{align}
\hat H&=-J_1\Big(\sum_i\hat c_{A,i}^\dagger\hat c_{B,i}+\text{h.c.}\Big)-J_2\Big(\sum_i\hat c_{A,i+1}^\dagger\hat c_{B,i}+\text{h.c.}\Big). \qquad(7.45)
\end{align}
$$

このハミルトニアンは運動量空間で次のように書ける

$$
\begin{align}
\hat H&=\sum_k\big(\hat c_A^\dagger(k),\hat c_B^\dagger(k)\big)H(k)\begin{pmatrix}\hat c_A(k)\\ \hat c_B(k)\end{pmatrix}, \qquad(7.46)
\end{align}
$$

ここで行列は次で与えられる

$$
\begin{align}
H(k)&=\begin{pmatrix}0 & J_1+J_2e^{-ika}\\ J_1+J_2e^{ika} & 0\end{pmatrix}. \qquad(7.47)
\end{align}
$$

対称性による保護（IS + TRS）により $B_z=0$ なので、$\text{BZ}\cong S^1\longrightarrow\hat B(k)\in S^1$（Bloch 球の赤道）となり、$\pi_1(S^1)=\mathbb Z$ という非自明なトポロジカル分類がある。**ここから BZ 全体を多様体として考え始めることに注意。** 具体的に、写像の具体的な形を与えると

$$
w=\frac1\pi\int_{-\pi}^{\pi}\mathrm dk\,\hat B_x(k)\,\partial_k\hat B_y(k) ,
$$

これが巻き付き数であり、系が「非連続的な」トポロジカル相転移を起こすときにのみ変化する。具体的には、$J_1=J_2$ のときギャップが閉じ、BZ 上の一点がギャップレスになる $\Rightarrow$ これは $|\vec B(k)|=0$、すなわち**トポロジカル欠陥**に対応する（well-defined な $\hat B(k)$ が存在しないため）。$B_z=0$ には対称性による保護が関わるので $\Rightarrow$ SPT（symmetry-protected topological phase、対称性に保護されたトポロジカル相）である。

### 二次元：Haldane 模型

（Haldane 模型は TRS のみを破る）

- 位相つきの次近接ホッピングを導入 $\hookrightarrow$ TRS を破り、IS は保つ；

- A、B サイトに異なるポテンシャルを導入 $\hookrightarrow$ IS を破り、TRS は保つ。

> **【Haldane 模型】**
> 
> $$H=-J_1\sum_{\langle ij\rangle}\big(\hat c_{B,j}^\dagger\hat c_{A,i}+\text{h.c.}\big)+J_2\sum_{\langle \langle ij\rangle\rangle}\big(e^{-i\phi}\hat c_{A,j}^\dagger\hat c_{A,i}+e^{i\phi}\hat c_{B,j}^\dagger\hat c_{B,i}+\text{h.c.}\big) +M\sum_i\big(\hat c_{A,i}^\dagger\hat c_{A,i}-\hat c_{B,i}^\dagger\hat c_{B,i}\big)$$
>

#### IS を保ちつつ TRS を破る方法

![図 13](/posts/cold-atom-course-notes-2/fig_13.png)

*図中の表記：的 = の、对应 = 対応*

### Chern 絶縁体と Chern 数

$$
\text{このとき}\quad \left.\begin{array}{l}B_x=-J_1\big(1+\cos(\vec k\cdot\vec a_3)+\cos(\vec k\cdot\vec a_2)\big)\\ B_y=J_1\big(\sin(\vec k\cdot\vec a_3)-\sin(\vec k\cdot\vec a_2)\big)\end{array}\right\}\text{不変},\qquad B_z=M+2J_2\sin\phi\sum_\alpha\sin(\vec k\cdot\vec a_\alpha).
$$

このとき $\text{BZ}\cong T^2\longrightarrow\hat B(k)=\frac{\vec B(k)}{|\vec B(k)|}\in S^2$ であり、$\pi_2(S^2)=\mathbb Z$（Chern 数）に対応させられる。ここでは $T^2$ を $S^2$ とみなしてよい。ホモトピー群は同じである。

> **【Chern 数の定義も同様に与えられる】**
> 
> $$\mathcal C=\frac{1}{2\pi}\int_{\rm BZ}\mathrm d^2k\,\Omega(k),\qquad \Omega(k)=\underbrace{\frac12\Big(\frac{\partial\hat B}{\partial k_x}\times\frac{\partial\hat B}{\partial k_y}\Big)\cdot\hat B}_{\text{Berry Curvature}}$$
>

一般に Chern 数は特定のバンドに対して定義される。ここでは 2 バンド模型なので、$\mathcal C$ は $\hat B$ と平行な方向に対応するバンドの Chern 数であり、反平行のバンドでは $-\mathcal C$ となる。

### ゼロでない Chern 数

$\text{BZ}\to S^2$ が $S^2$ を一周包む（あるいは逆向きに一周包む）ことが要求される。Haldane 模型には近道がある：北極と南極の両方に写像されなければならない（**近道というのは、これがなんと必要十分条件だということ**）：

$$
B_x=B_y=0\ \Rightarrow\ \text{{ハニカム格子を思い出すと：$K$ \& $K'$ でしか実現しえない}},
$$

すると $K$ と $K'$ の一方が N に、もう一方が S に写像されなければならず、したがって $B_z(K)B_z(K')<0$、ゆえに

> **【Haldane 模型がトポロジカル相となる条件】**
> 
> $$-3\sqrt3\,|J_2\sin\phi|< M<3\sqrt3\,|J_2\sin\phi|$$
>

こうして（上のバンドの）Chern 数で区別される相図が得られる：

![図 14](/posts/cold-atom-course-notes-2/fig_14.png)

*図中の表記：仅 = 〜のみ、没有拓扑效应 = トポロジカルな効果なし、也能得到 = でも得られる、在 = 〜において、线上 = 線上*

ここでギャップの閉じがトポロジカル相転移に対応するのも、$|\vec B(k)|=0$ のためである。

### まとめと実空間での対応物

。

；半金属；トポロジカル絶縁体。

写像；BZ 内の曲面 $S_{d-1}$ から BWF 空間へ；BZ 全体 $T_d$ から BWF 空間へ。

ホモトピー群；$\Pi_{d-1}(\mathcal M)$；$\Pi_d(\mathcal M)$。

1D の例；—；$\Pi_1(S^1)$: SSH 模型（巻き付き数）。

2D の例；$\Pi_1(S^1)$: Dirac 半金属（巻き付き数）；$\Pi_2(S^2)$: Haldane 模型（Chern 数）。

3D の例；$\Pi_2(S^2)$: Weyl 半金属（Chern 数）；—。

。

第 4 章では実空間 $\Sigma\to$ 位相 を考えた：

$$
\partial\Sigma\ \text{topological defect}\begin{cases}\pi_1(S^1)\ \text{は Vortex に対応}\\ \pi_2(S^2)\ \text{は Monopole に対応}\end{cases}\qquad \Sigma:\ \pi_2(S^2)\ \text{は Skyrmion に対応}
$$

ここで $\Sigma=\mathbb R^2$ は閉曲面ではないので、$\infty$ を一点につまむ（コンパクト化する）。これは境界条件を導入することに相当する。

## 3.4　周期駆動格子

（目標は冷却原子系で Haldane 模型を実現すること）

### 一次元格子 + 運動 $f(t)$ = 電磁場を加える

$$
H=\frac{p_x^2}{2m}+V\cos^2\big(k(x+f(t))\big)
$$

共動座標系 $\begin{cases}t'\equiv t\\ x'\equiv x+f(t)\end{cases}$ を導入する（これは時間に依存する座標変換なので、TDSE $\to$ TISE で補正が生じる）：

$$
i\hbar\frac{\partial}{\partial t}=i\hbar\frac{\partial}{\partial t'}+i\hbar\frac{\partial}{\partial x'}\frac{\partial x'}{\partial t}=i\hbar\frac{\partial}{\partial t'}-p_x\cdot f'(t),
$$

したがって

$$
i\hbar\frac{\partial}{\partial t'}\psi(x',t')=\big[H+p_xf'(t)\big]\psi(x',t')=H'\psi(x',t'),\qquad
H'=\frac{1}{2m}\big(\underbrace{-i\hbar\partial_{x'}+mf'(t)}_{\text{次とみなす：}p_x-A_x}\big)^2+V\cos^2(kx').
$$

すなわち、$f(t)$ で運動する格子は電磁場を加えたものとみなせる。

### Haldane 模型の実現 — 振動するハニカム格子

振動するハニカム格子（Vibrating Honeycomb）とは、ハニカム格子に電磁場を導入したものである。しかし Haldane 模型／ハニカム格子は TB 模型である。

**Peierls 置換** — TB 模型における電磁場：

$$
H=\frac{(\vec p-\vec A(t))^2}{2m}+V(x,y)\ \longrightarrow\ H_{\rm TB}=-J\sum_{\langle ij\rangle}e^{i\vec A(t)\cdot\vec r_{ij}}c_i^\dagger c_j .
$$

しかしこのとき $\phi$ は時間に依存してしまう。時間に依存しないものにしたい。

### Floquet 問題（離散的な時間並進対称性をもつ）

$\hat H(t)=\hat H(t+T)$。時間発展演算子

$$
{}|\psi(t)\rangle=\hat U(t)|\psi(0)\rangle,\qquad \hat U(t)=\hat{\mathcal T}e^{-\frac i\hbar\int_0^t\mathrm dt'H(t')} .
$$

時間に依存しない等価なハミルトニアンを得たい $\Rightarrow$ Floquet ハミルトニアン：

$$
\hat U(T)=\hat{\mathcal T}e^{-\frac i\hbar\int_0^T\mathrm dt'H(t')}=e^{-iH_{\rm eff}T/\hbar}\qquad\text{（{$T$ は周期}）}.
$$

こうすれば $H_{\rm eff}$ をハミルトニアンとみなせる（$t=nT$ の時刻でのみ観測する場合）。情報を失いすぎないためには、$\omega\gg$ 典型的なエネルギー（例えばバンド幅 $W$）が要求される。$n\omega$ で展開できる（周期 $T$）：

$$
H(t)=\sum_nH_ne^{in\omega t},\qquad H_{\rm eff}=H_0+\sum_n\frac{[H_n,H_{-n}]}{n\hbar\omega}+\underbrace{\cdots}_{\text{高次の摂動}}
$$

2 次摂動：$\frac{H_nH_{-n}}{n\hbar\omega}$（$n$ 個の光子を吸収してから放出）と $\frac{H_{-n}H_n}{-n\hbar\omega}$（$n$ 個の光子を放出してから吸収）。

Haldane 模型のためには、円偏光駆動（Circularly Polarized Driving）を加える必要がある。制約は

$$
\text{Band Width}\sim J\ll\omega\ll E_g\sim\text{Band Gap}
$$

これは通常の物質では実現が難しいが、光格子では制御可能である。

## 参考文献

1.  翟荟. 冷原子物理（课程）. 清华大学高等研究院, 2021 年秋季学期.

2.  Hui Zhai. *Ultracold Atomic Physics*. Cambridge University Press, 2021.
