---
title: "😄冷却原子物理ノート(2)｜相互作用するボース粒子系"
date: 2021-12-03T14:35:30+08:00
draft: false
math: true
tags: ["Cold Atoms", "AMO Physics", "Condensed Matter", "Handwritten Notes"]
categories: ["Physics Notes"]
---

清華大学高等研究院・翟荟先生の**冷却原子物理**講義ノートの続きである。今回はノートの第二部：相互作用するボース粒子系である。

<!--more-->

この講義で多体系を本格的に扱うのはここが初めてである。本章の主な内容は：ほぼ独立な／相互作用するボース粒子系のボース・アインシュタイン凝縮、BEC における多体密度行列と波動関数による記述、低エネルギー励起の流体力学的理論（Hydrodynamic Theory）、弱い相互作用のもとでの Bogoliubov-de Gennes ハミルトニアンへの摂動論的アプローチ（Bogoliubov 理論）、そして位相コヒーレンス（Phase Coherence）である。

とにかく、講義を受けて大いに衝撃を受けたのはもちろんだが、高研院の教室の眠気を誘う力にも感嘆せざるを得なかった😵‍💫（違う）

前回の part はこちら～ 議論してみたい方、そして**ついでに私をキャリーしてくれる強者の方**、ぜひご教示を！！！

[冷却原子物理ノート(1)｜単一原子のスペクトル & 二体問題]({{< relref "/posts/Cold-Atom-Note-1.md" >}})

**手書き原稿（PDF）：**[coldatom_02_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/coldatom_02/coldatom_02_handwritten.pdf)

**LaTeX 組版版（PDF）：**[coldatom_02_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/coldatom_02/coldatom_02_latex.pdf)

> 原文は知乎（中国語）に掲載：<https://zhuanlan.zhihu.com/p/440803750>

---

## 1　くりこみ（ノート 1 の発散問題の続き）

現実の $V(r)$ を Fourier 変換して $V(k)$ を得る：$pr\ll1$ ではほぼ定数であり、$pr\gg1$ では減衰する。

![図 1](/posts/cold-atom-note-2/fig_1.png)

カットオフのエネルギースケールがあるが、これは $\delta$ ポテンシャルには存在しない。

**パラドックス.** $r< r_0$ におけるポテンシャルの詳細は無視したいが、一方で $V(r< r_0)$ の内部のカットオフ・エネルギースケールのような詳細が必要になる。

**解決法.** 発散する部分を別に分離する：

$$
T_2(E)=\frac{1}{\frac1g-\frac1V\sum_p\frac{1}{E-\frac{\hbar^2p^2}{2\bar m}}}
\longrightarrow
\frac{1}{\Big(\frac1g+\frac1V\sum_p\frac{1}{\frac{\hbar^2p^2}{2\bar m}}\Big)-\frac1V\Big(\sum_p\frac{1}{E-\frac{\hbar^2p^2}{2\bar m}}+\sum_p\frac{1}{\frac{\hbar^2p^2}{2\bar m}}\Big)} .
$$

後ろの括弧は収束する：

$$
\frac1V\Big(\sum_p\frac{1}{E-\frac{\hbar^2p^2}{2\bar m}}+\sum_p\frac{1}{\frac{\hbar^2p^2}{2\bar m}}\Big)=\frac{4\pi}{(2\pi)^3}\int_0^\infty p^2dp\Big(\frac{1}{E-\frac{\hbar^2p^2}{2\bar m}}+\frac{1}{\frac{\hbar^2p^2}{2\bar m}}\Big)=-\frac{ikm}{4\pi\hbar^2}.
$$

$$
\Rightarrow\ T_2(E)=\frac{1}{\Big(\frac1g+\frac1V\sum_p\frac{1}{\frac{\hbar^2p^2}{2\bar m}}\Big)+\frac{ikm}{4\pi\hbar^2}}
=\frac{1}{\frac{m}{4\pi\hbar^2}\frac1{a_s}+ik\frac{m}{4\pi\hbar^2}}.
$$

散乱振幅は $f=-\frac{m}{4\pi\hbar^2}T_2$。

> <strong>【</strong>くりこみ<strong>（renormalization）】</strong>
>
> すると次が必要になる：
> 
> $$\frac{m}{4\pi\hbar^2a_s}=\frac1g+\frac1V\sum_p\frac{1}{\frac{\hbar^2p^2}{m}} .$$
>
> $g$ を物理的パラメータとみなすのをやめ、代わりに $a_s$ を物理的パラメータとする。
>

![図 2](/posts/cold-atom-note-2/fig_2.png)

## 2　BEC

2021-10-06

**BE 分布.** 状態 $k$ を占有する粒子数

$$
n_k=\frac{1}{e^{(\varepsilon_k-\mu)/k_BT}-1}.
$$

**熱力学極限.** $N\to\infty$、$V\to\infty$、$n=N/V$ 固定で $\dfrac{n_k}{N}\to0$：各 $k$ 状態の占有数は全粒子数に比べて常に $\to0$ である。

**化学ポテンシャル** $\mu$ は全粒子数 $N$ によって決まる。

![図 3](/posts/cold-atom-note-2/fig_3.png)

$\mu=0$ のとき $n_k=\dfrac{1}{e^{\varepsilon_k/k_BT}-1}$ の分母は 0 に近づきうるので $n_k\to\infty$ となり、$n_k/N\to0$ の条件が破れる。よって分母は $>0$ でなければならない。我々が興味をもつのは $T_c$ である。

**$T_c$ を求める：$\mu(T_c)=0$ となる温度.** 全粒子数の保存：

$$
\begin{aligned}
N&=\sum_k\frac{1}{e^{\varepsilon_k/k_BT_c}-1}=\frac{4\pi V}{(2\pi)^3}\int\frac{k^2dk}{e^{\hbar^2k^2/2mk_BT_c}-1},\\
\frac1{d^3}\sim n&=\frac{4\pi}{(2\pi)^3}\Big(\frac{\sqrt{2mk_BT_c}}{\hbar}\Big)^3\underbrace{\int\frac{k'^2dk'}{e^{k'^2}-1}}_{C\ \text{（3d では発散しない）}} .
\end{aligned}
$$

これより $T_c\propto n^{2/3}$（自由ボース気体）を得る：$n\nearrow\ T_c\nearrow$。

> **【BEC 転移】**
>
> $\mu(T_c)=0$、すなわち $\lambda_T\sim d$ のとき、つまり Bose 気体の縮退が強いときである。

このとき $N=\int_0^\infty n_kd^3k$ は $\vec k=0$ 付近でもはや準連続ではない！

$T< T_c$ でも $\mu(T)$ は $>0$ となってはならない。さもなくば $n_{k=0}<0$ となってしまう！よって $T< T_c$ では $\mu(T)=0$：

$$
N=N_0+\sum_k\frac{1}{e^{\varepsilon_k/k_BT}-1},\qquad
\underbrace{\frac NV}_{\text{finite}}=\underbrace{\frac{N_0}{V}}_{\text{finite（熱力学極限で）}}+\frac1{(2\pi)^3}\int_{\vec k\neq0}\frac{d^3k}{e^{\varepsilon_k/k_BT}-1}.
$$

macro-occupation（巨視的占有）：これを BEC の定義とする。

## 2.1　モードと占有数の定義

**一粒子密度行列**（single-particle density matrix）：

$$
\begin{aligned}
\rho(\vec r,\vec r')&=N\sum_sp_s\int d^3r_2\cdots d^3r_N\,\Psi_s^*(\vec r,\vec r_2,\dots)\Psi_s(\vec r',\vec r_2,\dots)\\
&=\langle\hat\Psi^\dagger(\vec r)\hat\Psi(\vec r')\rangle\qquad\text{（2nd quantization）}.
\end{aligned}
$$

固有値分解（対角化）：

$$
\rho(\vec r,\vec r')=\sum_iN_i\,\phi_i^*(\vec r)\phi_i(\vec r'),\qquad N_i\ \text{占有数},\ \phi_i\ \text{mode},
$$

これは系が相互作用しているか否かによらないので、モードと占有数がうまく定義される。

> **【BEC の定義（熱力学極限 $N\to\infty$）】**
>
> - すべての $i$ について $\lim_{N\to\infty}N_i/N=0$ ならば：通常のモード（normal mode）；
>
> - ただ一つの $i$ についてのみ $\lim_{N\to\infty}N_i/N\neq0$ ならば：**単純 BEC**（simple BEC）；
>
> - 二つ以上の $i$ について $\lim_{N\to\infty}N_i/N\neq0$ ならば：**断片化 BEC**（fragmented BEC）。

実験：レーザー冷却／蒸発冷却；飛行時間（time-of-flight）法 $\Rightarrow$ 運動量分布。

**近似.** 巨視的に占有されていない状態の $\hat\rho$ への寄与を取り除く：$\rho(\vec r,\vec r')\simeq N_0\phi_0^*(\vec r)\phi_0(\vec r')$。

**逆問題.** 巨視的占有がわかっているとき、状態 $\Psi(\vec r_1,\dots,\vec r_N)$ を求める。

1.  最も簡単なもの：直積状態（純粋状態）

$$
\Psi(\vec r_1,\dots,\vec r_N)=\prod_{i=1}^N\phi_0(\vec r_i),
$$

これで $\rho(\vec r,\vec r')\simeq N\phi_0^*(\vec r)\phi_0(\vec r')\approx N_0\phi_0^*(\vec r)\phi_0(\vec r')$ が再現できる。

2.  **コヒーレント状態**（coherent state）：$|\alpha\rangle=e^{\alpha a^\dagger}|0\rangle$、$a|\alpha\rangle=\alpha|\alpha\rangle$。 基底状態を平行移動したものに相当する（調和振動子では依然としてガウス波束である）。

$\hat\Psi(\vec r)|\alpha\rangle=\sqrt N\phi_0(\vec r)|\alpha\rangle$ としたい。そうすれば $\langle\hat\Psi^\dagger(\vec r)\hat\Psi(\vec r')\rangle=N\phi_0^*(\vec r)\phi_0(\vec r')$ となり、再現される。したがって

$$
{}|\alpha\rangle=e^{\int d^3r\sqrt N\phi_0(\vec r)\hat\Psi^\dagger(\vec r)}|0\rangle,
$$

これにより各点がコヒーレント状態となる（第二量子化では $\vec r$ は添字である）。

どちらも非対角長距離秩序（off-diagonal long-range order, ODLRO）をもつ。

## 復習

2021-10-11

一粒子密度行列 $\rho(\vec r,\vec r')=\sum_iN_i\phi_i^*(\vec r)\phi_i(\vec r')$；巨視的占有 $\to$ BEC を定義： $\lim_{N\to\infty}\frac{N_0}{N}\neq0$、$\rho(\vec r,\vec r')\approx N_0\phi_0^*(\vec r)\phi_0(\vec r')$。多体波動関数を逆算する：

$$
\begin{cases}
\text{(1) direct product state：} & \Psi(\vec r_1,\dots,\vec r_N)=\prod_{i=1}^N\phi_0(\vec r_i)\\
\text{(2) coherent state：} & |\ \rangle=e^{\int d^3r\sqrt N\phi_0(\vec r)\hat\Psi^\dagger(\vec r)}|0\rangle
\end{cases}
\ \longrightarrow\ \text{いずれからも}\ \rho(\vec r,\vec r')\approx N_0\phi_0^*(\vec r)\phi_0(\vec r').
$$

## 3　相互作用する Bose 気体のエネルギー

$$
\hat H=\underbrace{\sum_{i=1}^N\Big(-\frac{\hbar^2\nabla_i^2}{2m}+V(\vec r_i)\Big)}_{\text{一体}}+\underbrace{\sum_{i< j}\frac{4\pi\hbar^2a_s}{m}\,\delta(\vec r_{ij})\frac{\partial}{\partial r_{ij}}r_{ij}}_{\text{二体相互作用}},
$$

外部ポテンシャル $V(\vec r)$：原子を閉じ込める。$\psi(r_{ij}\to0)\sim\frac1{r_{ij}}+C$。

$$
\mathcal E=\int\psi^*H\psi\,d^3r_1d^3r_2\cdots d^3r_N .
$$

(1) の直積状態をとると：

$$
\begin{aligned}
\mathcal E&=N\int d^3r\,\phi_0^*(\vec r)\Big[-\frac{\hbar^2\nabla^2}{2m}+V(\vec r)\Big]\phi_0(\vec r)\\
&\quad+\frac{N(N-1)}2\frac{4\pi\hbar^2a_s}{m}\int d^3r_1d^3r_2\,\phi_0^*(\vec r_1)\phi_0^*(\vec r_2)\,\delta(\vec r_{12})\underbrace{\frac{\partial}{\partial r_{12}}r_{12}}_{\text{効かない}}\phi_0(\vec r_1)\phi_0(\vec r_2),
\end{aligned}
$$

なぜなら $\phi_0(\vec r_1)\phi_0(\vec r_2)$ には $1/r_{12}$ の発散がないからである。 また $\rho(\vec r,\vec r')\approx N_0\phi_0^*(\vec r)\phi_0(\vec r')$ ではすでに高エネルギー状態が取り除かれている（長波長）ので、短距離の間隔を考える必要はない。したがって

> **【Gross–Pitaevskii エネルギー汎関数】**
> 
> $$\frac{\mathcal E}{N}=\int d^3r\,\phi_0^*(\vec r)H_0\phi_0(\vec r)+\frac N2\,U\int d^3r\,|\phi_0(\vec r)|^4,\qquad U=\frac{4\pi\hbar^2a_s}{m}.$$
>

$a_s>0$ だが小さい場合を考える：$U\to$ 斥力相互作用。

## 4　流体力学的記述（Hydrodynamics）

2021-10-13

$$
\begin{aligned}
m\frac{\partial\vec v_s}{\partial t}&=-\nabla\Big[-\frac{\hbar^2}{2m}\frac{1}{\sqrt n}\nabla^2\sqrt n+\frac12mv_s^2+V(\vec r)+Un_0\Big]&&\text{（Newton eqn.）}\\
\frac{\partial n}{\partial t}+\nabla\cdot(n\vec v_s)&=0&&\text{（continuity eqn.）}
\end{aligned}
$$

相互作用する BEC：$\mu=Un_0$；自由粒子の BEC：$\mu=0$。

**一様系** $V(\vec r)=0$：低エネルギースケールでの分散関係。密度ゆらぎは波動方程式を満たす

$$
\frac{\partial^2\delta n}{\partial t^2}-\frac{Un_0}{m}\nabla^2\delta n=0,\qquad c^2=\frac{Un_0}{m},
$$

分散はフォノンモードに従う（$\omega\propto|k|$）。

![図 4](/posts/cold-atom-note-2/fig_4.png)

相互作用する BEC、$\mu=Un_0$；自由粒子の BEC、$\mu=0$。

線形分散関係、$\omega\propto|k|$；二次の分散関係、$\omega\propto k^2$。

$\downarrow$；$\downarrow$。

**超流動**（臨界速度あり）；超流動なし。

**Landau の判定条件.** 不純物粒子が流体に運動量を渡し、励起を生成する：

$$
\begin{cases} m\vec v_i=\vec q+m\vec v_f\\ \frac12mv_i^2=\frac12mv_f^2+c|\vec q| \end{cases}
$$

$$
\begin{aligned}
&\Rightarrow\ \tfrac12m(\vec v_i+\vec v_f)\cdot(\vec v_i-\vec v_f)=c|\vec q|
\ \Rightarrow\ \tfrac12(\vec v_i+\vec v_f)\cdot\vec q=c|\vec q|\\
&\Rightarrow\ \Big(\vec v_i-\frac{\vec q}{2m}\Big)\cdot\vec q=c|\vec q|
\ \Rightarrow\ \vec v_i\cdot\vec q-c|\vec q|=\frac{q^2}{2m}>0 .
\end{aligned}
$$

$|\vec v_i|< c$ のとき左辺は $<0$ となるので、$|\vec v_i|< c$ では上式は成り立たず、散乱は起こらない。

> <strong>【</strong>Landau の超流動判定条件<strong>（Landau criterion of superfluidity）】</strong>
> 
> $$v_c=\min_q\frac{\varepsilon(q)}{q};\qquad \varepsilon(q)\propto q^2\ \to\ v_c=0 .$$
>

図から見ることもできる（diagrammatic）：

![図 5](/posts/cold-atom-note-2/fig_5.png)

*図中の表記：任意 = 任意、有交点 = 交点あり、临界） = 臨界）*

$\varepsilon(k)\propto|k|$ と $\varepsilon(k)\propto k^2$ のどちらにも容易に当てはめられる。

## 4.1　外部ポテンシャル中の基底状態

いよいよ外部ポテンシャルを考える！円筒形トラップ：

$$
V(\vec r)=\begin{cases}\frac12m\omega^2r^2 & \text{isotropic}\\[2pt] \frac12m\omega_z^2z^2+\frac12m\omega_\perp^2(x^2+y^2) & \text{anisotropic}\end{cases}
$$

基底状態：$v_s=0$、すると

1.  連続の式：$\partial n/\partial t=0$、分布は時間に依存しない；

2.  Newton 方程式：量子圧を無視する（**Thomas–Fermi 近似**（Thomas–Fermi approx.）、局所密度近似）：

$$
\nabla\big[V(\vec r)+Un(\vec r)\big]=0\ \Rightarrow\ V(\vec r)+Un(\vec r)=\mu\ \Rightarrow\ n(\vec r)=\begin{cases}\dfrac{\mu-V(\vec r)}{U}, & r< R\\[4pt] 0, & r>R\end{cases}
$$

ここで $\mu=\frac12m\omega^2R^2$。

**量子圧の見積もり.**

$$
\int d^3r\,\frac{\mu-V(\vec r)}{U}=\int_0^R4\pi r^2dr\,\frac{\frac12m\omega^2(R^2-r^2)}{U}=N\propto R^5,\qquad R\sim N^{1/5}.
$$

相互作用エネルギー：；$UnN\sim U\frac{N}{R^3}N\sim N^{7/5}$。

ポテンシャルエネルギー：；$V_{\rm tot}\sim\frac12m\omega^2R^2\cdot N\sim N^{7/5}$。

運動エネルギー：；$K\sim\frac{\hbar^2}{m}(\nabla\theta)^2N\sim\frac1{R^2}N\sim N^{3/5}$。

量子圧：；$\big(\frac1{\sqrt n}\nabla^2\sqrt n\big)N\sim\frac1{R^2}N\sim N^{3/5}$。

**$N\to\infty$：量子圧は無視できるほど小さくなる。**

**非等方的な場合.** $\omega_z\ll\omega_\perp$、$R_\rho\ll R_z$（葉巻形）。 TOF 後には縦横比が反転する：凝縮体が細い方向ほど $\to$ 加速度 $a\nearrow$ $\to$ $v_s|_{t\to\infty}\nearrow$。

![図 6](/posts/cold-atom-note-2/fig_6.png)

## 4.2　有限温度：二流体

有限温度の超流動 $\to$ **二流体流体力学**（two-fluid hydrodynamics）。例えば通常の温度でも空気中には音速がある $\to$ これは $T< T_c$ で現れる一つのモードを無視している。

![図 7](/posts/cold-atom-note-2/fig_7.png)

*図中の表記：非 = 非*

## 5　Bogoliubov 理論

**Bogoliubov 理論**（Bogoliubov theory）（摂動論；スピンのないボース粒子；一様系で $k$ はよい量子数）：

$$
\hat H=\sum_k(\varepsilon_k-\mu)\hat a_k^\dagger\hat a_k+\frac U{2V}\sum_{\substack{k_1k_2k_3k_4\\k_1+k_2=k_3+k_4}}\hat a_{k_1}^\dagger\hat a_{k_2}^\dagger\hat a_{k_3}\hat a_{k_4},\qquad \varepsilon_k=\frac{\hbar^2k^2}{2m},
$$

第二項は散乱を表す。相互作用を摂動として扱う。

**0 次.** すべて $k=0$ 状態にあり、$N=N_0$。$\hat a_{k=0}|\ \rangle=\sqrt{N_0}|\ \rangle$（コヒーレント状態）、 $|\ \rangle=e^{\sqrt{N_0}\hat a_{k=0}^\dagger}|0\rangle$、

$$
\langle\hat a_{k=0}^\dagger\hat a_{k=0}\rangle=N,\qquad \langle\hat a_{k=0}\rangle=\sqrt N,\qquad \langle\hat a_{k=0}^\dagger\rangle=\sqrt N .
$$

0 次のエネルギー密度（すべての $\hat a_0^\dagger,\hat a_0$ を $\sqrt N$ に置き換える）：

$$
\frac{\mathcal E}{V}=-\mu n+\frac U2n^2\ \Rightarrow\ \mu=Un .
$$

**1 次.** 相互作用項の演算子のうち二つを $k=0$、残り二つを $(k,-k)$ にとる。全部で 4 項ある（対称因子 4）：

$$
\hat H=\sum_{k\neq0}(\varepsilon_k-\mu+2Un)\hat a_k^\dagger\hat a_k+\frac{Un}2\sum_{k\neq0}\big(\hat a_k^\dagger\hat a_{-k}^\dagger+\hat a_{-k}\hat a_k\big).
$$

![図 8](/posts/cold-atom-note-2/fig_8.png)

*図中の表記：散射与 = 散乱と、交换粒子 = 粒子の交換*

Bogoliubov ハミルトニアン：二次形式 $\to$ 対角化できる。$k=0$ を BEC とみなし、$\hat H_{\rm Bog}$ は $k=0$ 以外の粒子を記述する。

**Bogoliubov（非相互作用 + 摂動的な相互作用）.** 0 次では $\langle\hat a_{k=0}\rangle=\langle\hat a_{k=0}^\dagger\rangle=\sqrt N$ で、すべて $k=0$ に集まっている。 すると $\frac{\mathcal E}V=-\mu n+\frac U2n^2\Rightarrow\mu=Un$（$\partial\mathcal E/\partial n=0$）。

1 次では、非ゼロ運動量の対を考える：

$$
\begin{aligned}
\hat H_{\rm Bog}&=\sum_{k\neq0}(\varepsilon_k+Un)\hat a_k^\dagger\hat a_k+\frac{Un}2\sum_{k\neq0}\big(\hat a_k^\dagger\hat a_{-k}^\dagger+\hat a_k\hat a_{-k}\big)\\
&=\frac12\sum_{k\neq0}\begin{pmatrix}\hat a_k^\dagger & \hat a_{-k}\end{pmatrix}\begin{pmatrix}\varepsilon_k+Un & Un\\ Un & \varepsilon_k+Un\end{pmatrix}\begin{pmatrix}\hat a_k\\ \hat a_{-k}^\dagger\end{pmatrix}+\text{const}.
\end{aligned}
$$

二次形式なので対角化できる！次のようにおく（**Bogoliubov 変換**（Bogoliubov transformation））

$$
\begin{cases}\hat a_k=u_k\hat\alpha_k-v_k\hat\alpha_{-k}^\dagger\\ \hat a_{-k}^\dagger=-v_k\hat\alpha_k+u_k\hat\alpha_{-k}^\dagger\end{cases}
$$

これより（低エネルギー励起）：

> **【Bogoliubov 対角化】**
> 
> $$\hat H_{\rm Bog}=\sum_k\Big\{E_k\hat\alpha_k^\dagger\hat\alpha_k+\frac12\big[E_k-(\varepsilon_k+Un)\big]\Big\},\qquad E_k\equiv\sqrt{\varepsilon_k(\varepsilon_k+2Un)},$$
> 
> $$u_k^2=\frac12\Big(\frac{\varepsilon_k+Un}{E_k}+1\Big),\qquad v_k^2=\frac12\Big(\frac{\varepsilon_k+Un}{E_k}-1\Big).$$
>
> $E_k$：運動量 $k$ の QP の励起エネルギー。$H=\hbar\omega(a^\dagger a+\frac12)$ との類推。
>

**粒子とは何か？** 場の固有モード／明確な分散関係をもつもの。相互作用するボース粒子では、相互作用があるため

$$
H=\sum_k(\varepsilon_k-\mu)\hat a_k^\dagger\hat a_k+\frac U{2V}\sum_{\substack{k_1\cdots k_4\\k_1+k_2=k_3+k_4}}\hat a_{k_1}^\dagger\hat a_{k_2}^\dagger\hat a_{k_3}\hat a_{k_4},
$$

$\hat a_k^\dagger,\hat a_k$ に対しては明確な分散関係がない。一方 1 次近似では、対角化後 $\hat H_{\rm Bog}=\sum_k\{E_k\hat\alpha_k^\dagger\hat\alpha_k+\frac12[E_k-(\varepsilon_k+Un)]\}$ となり： $\hat\alpha_k^\dagger,\hat\alpha_k$ で定義される **準粒子**（quasiparticle, QP） はよく定義された分散関係をもつので、物理的な意味での粒子である。

**分散関係.**

1.  $Un\gg\varepsilon_k$ のとき（低エネルギー）：$E_k=\hbar\sqrt{\frac{Un}m}|k|=\hbar c|k|$、$c$ は前回議論した音速（流体力学）である。低エネルギー $\to$ 線形 $\to$ 超流動。

2.  $\varepsilon_k\gg Un$ のとき（高エネルギー）：$E_k=\varepsilon_k\sqrt{1+\frac{2Un}{\varepsilon_k}}=\varepsilon_k+Un$。

![図 9](/posts/cold-atom-note-2/fig_9.png)

**変換係数を見てみよう.**

$$
\begin{array}{c|cc}
 & u_k^2 & v_k^2\\\hline
k\to0 & \sim1/k & \sim1/k\\
k\to\infty & 1 & 0
\end{array}
$$

$\dfrac{\hbar^2}{2m\xi^2}=Un=\mu=mc^2$ とおき、$k$ を $1/\xi$ と比較する。$\xi$：**回復長**（healing length）。このスケールで運動エネルギーと相互作用が同程度になる。

## 5.1　基底状態と量子枯渇

一般に $E_k>0$ なので、**基底状態 $=$ QP 真空**：$\hat\alpha_k|G\rangle=0$、$\hat\alpha_k^\dagger\hat\alpha_k|G\rangle=0$。 しかし $|G\rangle$ は元のボース粒子の真空とは限らず、$\langle G|\hat a_k^\dagger\hat a_k|G\rangle$ は 0 とは限らない。

確認：$|G\rangle$ は $\hat a_k^\dagger,\hat a_k$ の真空状態とは限らない：

$$
\sum_{k\neq0}\langle G|\hat a_k^\dagger\hat a_k|G\rangle=\sum_{k\neq0}\langle G|(u_k\hat\alpha_k^\dagger-v_k\hat\alpha_{-k})(u_k\hat\alpha_k-v_k\hat\alpha_{-k}^\dagger)|G\rangle=\sum_{k\neq0}v_k^2 .
$$

<strong></strong>量子枯渇<strong>（quantum depletion）</strong>：摂動（相互作用）をオンにすると、粒子が $k\neq0$ の状態へ移る。

Bogoliubov 理論は摂動論なので $\Rightarrow$ 自己無撞着性が要求される：

$$
N_{\rm QD}=\sum_{k\neq0}\langle G|\hat a_k^\dagger\hat a_k|G\rangle=\sum_kv_k^2\ll N .
$$

- $k\to0$：3D では $\int_0\frac1kd^3k=\int_0\frac1kk^2dk$ は収束する；1D では $\int_0\frac1kdk$ が赤外発散となる（低エネルギーの物理に問題がある）。**よって 1D には BEC がない。**

- $k\to\infty$：$E_k$ を展開すると $v_k^2\to1/k^4$ となり、$\int^\infty\frac1{k^4}d^3k$ は収束する。

3D では赤外発散も紫外発散もない $\to$ 自己無撞着である。

$$
\frac{N_{\rm QD}}V\sim\frac1{\xi^3}\ll n\sim\frac1{d^3},\qquad \xi\gg d:
$$

回復長は平均間隔 $d$ よりはるかに大きい。相互作用 $\nearrow$ なら $\xi\searrow$；つまり相互作用が比較的弱いことが要求される。

## 5.2　基底状態のエネルギー

$$
\begin{aligned}
E_G&=\sum_k\frac12\big(E_k-(\varepsilon_k+Un)\big)=\frac12\sum_k\frac{E_k^2-(\varepsilon_k+Un)^2}{E_k+(\varepsilon_k+Un)}\\
&=\frac12\sum_k\frac{-(Un)^2}{E_k+\varepsilon_k+Un}\ \xrightarrow{\ k\to\infty\ }\ \sim\frac1{k^2}.
\end{aligned}
$$

$\int^\infty\frac1{k^2}d^3k$ は高エネルギーで発散する $\to$ QED の真空のゼロ点エネルギーの発散と同様で、くりこみによって取り除かれる。

QP は系の固有励起であり、よく定義された分散関係をもつ。**ただしこれは Bogoliubov ハミルトニアン（1 次近似）の範囲でのみ成り立つ**。もう一つ次数を上げると、Bogoliubov 固有モード（QP）どうしにも相互作用が生じる $\to$ QP の寿命 $\tau$：

$$
\text{if}\ \ \frac{\hbar}{\tau_k}\ (\sim\Delta E_k)\ll E_k\ \to\ \text{QP well-defined}.
$$

## Bogoliubov 理論のまとめ

2021-10-20

$$
\hat H=\sum_k(\varepsilon_k-\mu)\hat a_k^\dagger\hat a_k+\frac U{2V}\sum_{k_1+k_2=k_3+k_4}\hat a_{k_1}^\dagger\hat a_{k_2}^\dagger\hat a_{k_3}\hat a_{k_4},
$$

$$
\langle\hat a_{k=0}\rangle=\langle\hat a_{k=0}^\dagger\rangle=\sqrt{N_0}\ \ \text{（0 次：ゼロ運動量に凝縮）},
$$

$$
\begin{aligned}
\hat H_{\rm Bog}&=\sum_{k\neq0}(\varepsilon_k+Un)\hat a_k^\dagger\hat a_k+\frac{Un}2\sum_{k\neq0}\big(\hat a_k^\dagger\hat a_{-k}^\dagger+\hat a_k\hat a_{-k}\big)\\
&\xrightarrow{\text{Bogoliubov transformation}}
\sum_k\Big(\underbrace{E_k\hat\alpha_k^\dagger\hat\alpha_k}_{\text{dispersion}}+\underbrace{\tfrac12[E_k-(\varepsilon_k+Un)]}_{\text{vacuum energy}}\Big).
\end{aligned}
$$

1.  分散関係：$k\ll1/\xi$ では相互作用が支配的（線形）、$k\gg1/\xi$ では運動エネルギーが支配的（二次）、$\frac{\hbar^2}{2m\xi^2}=Un$（上図参照）。

2.  基底状態：量子枯渇 $N_{\rm qd}=\sum_{k\neq0}a_k^\dagger a_k\ll N$ $\leftarrow$ 自己無撞着条件 (1)（例えば $d=1$ では満たされない）。

3.  ゼロ点エネルギー $\sum_k\frac12\big(E_k-(\varepsilon_k+Un)\big)$ $\to$ 紫外発散。これはゼロ距離相互作用に由来し、くりこみによって $\to$ 有限となる。

1 次では $\hat\alpha_k^\dagger,\hat\alpha_k$ はよく定義された QP であり、崩壊せず $\tau\to\infty$ である。 しかし 2 次（$\{k_1,k_2,k_3,k_4\}$ のうち 3 つを非ゼロにとる）では $\to$ QP 間の相互作用 $\Rightarrow$

> **【自己無撞着条件 (2)】**
>
> $E_k$ の広がり：$\Delta E_k=\dfrac{\hbar}{\Gamma_k}\ll E_k$。2 次近似で $\Gamma_k$ を見積もる。

**2 次のハミルトニアン：**

$$
\frac{U\sqrt{N_0}}{V}\sum_{k_1,k_2,k_3}\big(\hat a_{k_1}^\dagger\hat a_{k_2}^\dagger\hat a_{k_3}+\hat a_{k_1}^\dagger\hat a_{k_2}\hat a_{k_3}\big)\ \xrightarrow{\text{Bogoliubov transformation}}\ \text{4 種類：}
$$

![図 10](/posts/cold-atom-note-2/fig_10.png)

**原子の準位との類推.** $|e\rangle\to|g\rangle+\gamma$（(i) に対応）；$|g\rangle+\gamma\to|e\rangle$（(ii) に対応）。

![図 11](/posts/cold-atom-note-2/fig_11.png)

- **オンシェル過程**（on-shell process）：エネルギー・運動量保存が満たされうるもの、すなわち (i)(ii)。

- **オフシェル過程**（off-shell process）：(iii)(iv)。(iii) $+$ (iv) をつなげてバブル図にできる：真空に対する 2 次摂動 $\to$ 基底状態を補正し、Lamb シフト；真空偏極に対応する。

![図 12](/posts/cold-atom-note-2/fig_12.png)

オンシェル過程は $\tau$ に影響する：(i) **Beliaev 減衰**（Beliaev damping）（$T=0$）；(ii) **Landau 減衰**（Landau damping）（$T\neq0$）。

**(1) Beliaev 減衰.** バーテックス $M_{q,k-q,k}\,\hat\alpha_{k-q}^\dagger\hat\alpha_q^\dagger\hat\alpha_k$。$|\rm vac\rangle$ の中に $k$ の始状態を一つ用意すればよいので、$T=0$ でよい。 Fermi の黄金律：

$$
\frac1\tau=\frac{2\pi}\hbar\sum_q|M_{kq}|^2\delta(E_k-E_q-E_{k-q})\propto k^5 .
$$

べき指数は $>1$（エネルギー保存による制限）。

**(2) Landau 減衰.** $f_k$：ボース粒子の占有数；バーテックス $K_{kq}\,\hat\alpha_{k+q}^\dagger\hat\alpha_k\hat\alpha_q$：

$$
\frac{df_k}{dt}=-\frac{2\pi}\hbar\sum|K_{kq}|^2\underbrace{f_kf_q(1+f_{k+q})}_{\text{boson enhancement factor}}\delta(E_{k+q}-E_k-E_q),
$$

これは $a^\dagger|N\rangle=\sqrt{N+1}|N+1\rangle$、$a|N\rangle=\sqrt N|N-1\rangle$ に由来する。$k+q\to k,\ q$ という過程も存在する：

$$
\frac{df_k}{dt}=\frac{2\pi}\hbar\sum|K_{kq}|^2(1+f_k)(1+f_q)f_{k+q}\,\delta(E_{k+q}-E_k-E_q).
$$

> <strong>【</strong>詳細つり合い条件<strong>（detailed balance condition）】</strong>
> 
> $$f_kf_q(1+f_{k+q})=(1+f_k)(1+f_q)f_{k+q},\qquad f_k=f_k^0\ \text{（Bose 分布）}.$$
>
> $T\neq0$：すべての状態に熱的な占有がある。
>

$f_k$ が Bose 分布からずれた場合（熱平衡からのずれ）を考える、$f_k=f_k^0+\delta f_k$：

$$
\Rightarrow\ \frac{d\,\delta f_k}{dt}=-\frac{2\pi\,\delta f_k}{\hbar}\sum|K_{kq}|^2\big(f_q^0-f_{k+q}^0\big)\delta(E_{k+q}-E_k-E_q).
$$

$T\ll T^*$ のとき（$kT^*=Un_0$）、$\dfrac1\tau\sim\Big(\dfrac{T}{T^*}\Big)^4ck$。

**まとめ.** 相互作用するボース粒子の BEC：流体力学；Bogoliubov 理論。

## 6　位相コヒーレンス（Phase coherence）

これまでは主に、相互作用がエネルギーに与える影響を議論してきた。

**「トイモデル」：二重井戸（double well）.** 障壁は十分高く、準位間隔に比べてトンネリングは弱い；各井戸では一つの準位のみを考える。

![図 13](/posts/cold-atom-note-2/fig_13.png)

パリティ $\to$ $\psi_g=\frac1{\sqrt2}(\psi_1+\psi_2)$、$\psi_e=\frac1{\sqrt2}(\psi_1-\psi_2)$。

**Feynman：** $|G\rangle$ には $\psi(x)=0$ となる節がない $\to$ $|G\rangle$ は縮退しない $\to$ $|G\rangle$ は $H$ と同じ対称性群をもつ。 $\Rightarrow\ \psi_g\propto\psi_1+\psi_2$、$\psi_e\propto\psi_1-\psi_2$。

![図 14](/posts/cold-atom-note-2/fig_14.png)

$+$ 相互作用：

$$
\hat\psi(\vec r)=\psi_1(\vec r)\hat a_1+\psi_2(\vec r)\hat a_2 .
$$

トンネリング：$H=-J(\hat a_1^\dagger\hat a_2+\hat a_2^\dagger\hat a_1)$。井戸内の相互作用は $\propto\hat a_1^\dagger\hat a_1^\dagger\hat a_1\hat a_1=\hat a_1^\dagger\hat a_1\hat a_1^\dagger\hat a_1-\hat a_1^\dagger\delta_{11}\hat a_1=\hat n(\hat n-1)$：

$$
\frac U2\big[\hat n_1(\hat n_1-1)+\hat n_2(\hat n_2-1)\big],\qquad \hat n_1(\hat n_1-1)+\hat n_2(\hat n_2-1)=\tfrac12(n_1+n_2)^2+\tfrac12(n_1-n_2)^2-(n_1+n_2).
$$

> **【二重井戸 Bose–Hubbard 模型】**
> 
> $$\hat H=-J\big(\hat a_1^\dagger\hat a_2+\hat a_2^\dagger\hat a_1\big)+\frac U2\big[\hat n_1(\hat n_1-1)+\hat n_2(\hat n_2-1)\big]$$
>

**(1) 平均場近似.**（単純 BEC、すなわちすべての粒子が同一の状態にあると仮定する；一般形のコヒーレントな重ね合わせ）：

$$
{}|\Psi\rangle_{\rm MF}=\frac1{\sqrt{N!}}\Big(\cos\tfrac\alpha2\,e^{-i\theta/2}\hat a_1^\dagger+\sin\tfrac\alpha2\,e^{i\theta/2}\hat a_2^\dagger\Big)^N|0\rangle .
$$

$$
\langle\hat n_1\rangle=N\cos^2\tfrac\alpha2,\quad \langle\hat n_2\rangle=N\sin^2\tfrac\alpha2,\quad \langle\hat n_1-\hat n_2\rangle=N\cos\alpha,
$$

$$
\langle\hat a_1^\dagger\hat a_2\rangle=N\sin\tfrac\alpha2\cos\tfrac\alpha2\,e^{i\theta},\quad \langle\hat a_2^\dagger\hat a_1\rangle=\cdots
$$

> **【平均場エネルギー】**
> 
> $${}_{\rm MF}\langle\Psi|\hat H|\Psi\rangle_{\rm MF}=-JN\sin\alpha\cos\theta+\frac{UN^2}4\cos^2\alpha .$$
>

$U>0$：$\theta=0$、$\alpha=\pi/2$ が好まれる！$\Delta N=0$。$\theta\neq0$ のとき：

$$
\frac{d\Delta N}{dt}=-\frac{2J}\hbar\langle\hat I\rangle=-\frac{E_J}\hbar\sin\theta,\qquad \hat I:\ \text{current operator},\quad \langle\hat I\rangle=\big\langle i(\hat a_1^\dagger\hat a_2-\hat a_2^\dagger\hat a_1)\big\rangle=N\sin\alpha\sin\theta,
$$

$$
\frac{d\theta}{dt}=\frac{E_c}\hbar\langle\Delta\hat N\rangle\ \Rightarrow\ \frac{d^2\theta}{dt^2}=-\frac{E_cE_J}{\hbar^2}\sin\theta\ \to\ \text{single pendulum}.
$$

二つのモード：

![図 15](/posts/cold-atom-note-2/fig_15.png)

*図中の表記：振荡 = 振動、自俘获 = 自己捕獲*

**(2) 一般形.**

$$
{}|\Psi\rangle=\sum_{l=-N/2}^{N/2}\Psi_l\,\Big|\frac N2+l,\frac N2-l\Big\rangle=\sum_{l=-N/2}^{N/2}\Psi_l\frac{(\hat a_1^\dagger)^{\frac N2+l}(\hat a_2^\dagger)^{\frac N2-l}}{\sqrt{(\frac N2+l)!\,(\frac N2-l)!}}|0\rangle .
$$

![図 16](/posts/cold-atom-note-2/fig_16.png)

$U=0$：$|\rm GS\rangle$ は $\alpha=\frac\pi2$、$\theta=0$：

$$
\begin{aligned}
&|\Psi\rangle=\frac1{\sqrt{N!}}\Big(\frac{\hat a_1^\dagger+\hat a_2^\dagger}{\sqrt2}\Big)^N|0\rangle
\ \longrightarrow\ \frac1{(\frac N2)!}(\hat a_1^\dagger)^{\frac N2}(\hat a_2^\dagger)^{\frac N2}|0\rangle\\
&\qquad\propto\ \frac1{2\pi}\int_0^{2\pi}d\theta\,\frac1{\sqrt{N!}}\Big(\frac{e^{-i\theta/2}\hat a_1^\dagger+e^{i\theta/2}\hat a_2^\dagger}{\sqrt2}\Big)^N|0\rangle .
\end{aligned}
$$

**一回の測定／アンサンブル測定 $\langle\cdots\rangle$.** 二重井戸を解放した後（TOF）重なり合わせ、干渉を測定する：

![図 17](/posts/cold-atom-note-2/fig_17.png)

*図中の表記：测 = 測定*

$$
\begin{aligned}
\langle n(\vec r)\rangle&=\langle\hat\psi^\dagger(\vec r)\hat\psi(\vec r)\rangle=\Big\langle\big(\hat a_1^\dagger\psi_1^*(\vec r)+\hat a_2^\dagger\psi_2^*(\vec r)\big)\big(\hat a_1\psi_1(\vec r)+\hat a_2\psi_2(\vec r)\big)\Big\rangle\\
&=\langle\hat a_1^\dagger\hat a_1\rangle|\psi_1(\vec r)|^2+\langle\hat a_2^\dagger\hat a_2\rangle|\psi_2(\vec r)|^2
+\underbrace{\langle\hat a_1^\dagger\hat a_2\rangle\psi_1^*(\vec r)\psi_2(\vec r)+\langle\hat a_2^\dagger\hat a_1\rangle\psi_1(\vec r)\psi_2^*(\vec r)}_{\text{非局所性（同種性）を保証}} .
\end{aligned}
$$

## 参考文献

1.  翟荟. 冷原子物理（课程）. 清华大学高等研究院, 2021 年秋季学期.

2.  Hui Zhai. *Ultracold Atomic Physics*. Cambridge University Press, 2021.
