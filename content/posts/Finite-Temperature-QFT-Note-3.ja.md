---
title: "😥有限温度場の量子論ノート(3)｜複素スカラー場"
date: 2022-01-24T10:36:49+08:00
draft: false
math: true
tags: ["Finite-Temperature Field Theory", "Quantum Field Theory", "Path Integral", "Handwritten Notes"]
categories: ["Physics Notes"]
---

ずっとサボっていたので、進みがめちゃくちゃ遅い。。。

<!--more-->

今回は引き続き、虚時間経路積分における複素スカラー場の話である。複素スカラー場は Global U(1) Symmetry をもつので、その対称性に保存カレントが対応し、保存電荷が存在する。そこで化学ポテンシャルを導入することになる。化学ポテンシャルを導入すると、その値によっては自発的対称性の破れやボース–アインシュタイン凝縮が起こりうることもわかる。

今回のノートの主な内容：

+ 複素スカラー場の保存カレント

+ 有効ラグランジアンの導出

+ 相互作用のない（Noninteracting）複素スカラー場の分配関数

+ $\mu = m$ 、 $\mu < m$ の場合、および巨視的占有（Macrooccupation）のある BEC 状態

以下がノートの内容である：

**手書き原稿（PDF）：**[ftqft_03_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/ftqft_03/ftqft_03_handwritten.pdf)

**LaTeX 組版版（PDF）：**[ftqft_03_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/ftqft_03/ftqft_03_latex.pdf)

> 原文は知乎（中国語）に掲載：<https://zhuanlan.zhihu.com/p/460992931>

---

## 2.4　複素スカラー場

## 保存電荷 & 化学ポテンシャル $\mu$

これまで考えてきた SHO（調和振動子）や中性スカラー場には保存電荷がなかったが、複素スカラー場ではそれが現れる！

対応する Lagrangian 密度：

$$
\mathcal L=\partial_\mu\Phi^*\partial^\mu\Phi-m^2\Phi^*\Phi-V(2\Phi^*\Phi).
$$

complex field（複素場）を実部 $\phi_1$ & 虚部 $\phi_2$ の 2 つの部分に分解できる：

$$
\Phi=\frac{1}{\sqrt2}(\phi_1+i\phi_2),
$$

$$
\mathcal L=\frac12\big[\partial_\mu\phi_1\partial^\mu\phi_1+\partial_\mu\phi_2\partial^\mu\phi_2-m^2(\phi_1^2+\phi_2^2)\big]-V(\phi_1^2+\phi_2^2).
$$

この Lagrangian は連続対称性をもつ！ Global $U(1)$ 変換を行う：

$$
\Phi\longrightarrow\Phi'=e^{i\alpha}\Phi .
$$

Noether の定理により、これには**保存電荷**（conserved charge）が対応する：

$$
Q=\int_Vd^3\vec x\,J^0,
$$

$$
\text{Noether current:}\quad J^\mu=i\big[\Phi^*\partial^\mu\Phi-(\partial^\mu\Phi^*)\Phi\big]=\phi_2\partial^\mu\phi_1-\phi_1\partial^\mu\phi_2 .
$$

保存電荷 $N=Q$（**粒子数 $-$ 反粒子数**）があるので、化学ポテンシャルを定義できる。

## 共役場

**（$\mathcal H$ の形を導くために）**

$$
\pi_1\equiv\frac{\partial\mathcal L}{\partial\dot\phi_1}=\dot\phi_1,\qquad \pi_2\equiv\frac{\partial\mathcal L}{\partial\dot\phi_2}=\dot\phi_2 .
$$

したがって conserved quantum number（保存量子数）は次のように表せる：

$$
N=\int_Vd^3\vec x\,\mathcal N,\qquad \mathcal N=J^0=\phi_2\pi_1-\phi_1\pi_2 .
$$

対応する Hamiltonian 密度：

$$
\mathcal H=\pi_1\dot\phi_1+\pi_2\dot\phi_2-\mathcal L(\phi,\pi)
=\frac12\sum_{i=1,2}\big[\pi_i^2+(\nabla\phi_i)^2+m^2\phi_i^2\big]+V(\phi_1^2+\phi_2^2),
$$

前の項はちょうど 2 つの実スカラー場である。

対応する大分配関数 $\mathcal Z$ は

$$
\mathcal Z=\mathrm{Tr}\,e^{-\beta\hat K}=\mathrm{Tr}\,e^{-\beta(\hat H-\mu\hat N)} .
$$

経路積分の結果：

> \(i\) Wick 回転を行い、$\tau\equiv it$ と書く。  
> (ii) $\mathcal L_E=-\mathcal L_M(\tau\equiv it)=\frac m2\big(\frac{dx}{d\tau}\big)^2+V(x)$ を導入する。  
> (iii) $\tau$ を区間 $(0,\beta\hbar)$ に制限する。  
> (iv) $x(\tau)$ の周期性、すなわち $x(\beta\hbar)=x(0)$ を課す。

$$
\mathcal Z=\mathcal R\int_{\text{PBC}}\mathcal D\pi_1\mathcal D\pi_2\int_{\text{PBC}}\mathcal D\phi_1\mathcal D\phi_2\,
\exp\Big[\int_X\big(\pi_1\dot\phi_1+\pi_2\dot\phi_2-\mathcal H+\mu\mathcal N\big)\Big],
\qquad \dot\phi_K=i\partial_\tau\phi_K ,
$$

$\mathcal R\propto V^{2F}$。2 つの実スカラー場があるからである。

指数部分：

$$
\begin{aligned}
&\pi_1\dot\phi_1+\pi_2\dot\phi_2-\mathcal H+\mu\mathcal N\\
&=\pi_1\dot\phi_1+\pi_2\dot\phi_2-\frac12(\pi_1^2+\pi_2^2)+\mu(\phi_2\pi_1-\phi_1\pi_2)
-\frac12\sum_i\big[(\nabla\phi_i)^2+m^2\phi_i^2\big]-V(\phi_1^2+\phi_2^2)\\
&=-\frac12\big[\pi_1^2-2\pi_1(\dot\phi_1+\mu\phi_2)\big]-\frac12\big[\pi_2^2-2\pi_2(\dot\phi_2-\mu\phi_1)\big]
-\frac12\sum_i\big[(\nabla\phi_i)^2+m^2\phi_i^2\big]-V(\phi_1^2+\phi_2^2),
\end{aligned}
$$

**平方完成 $\to$ Gaussian 積分になる。**

## 平方完成で $\pi$ 場を積分消去する

ここで $\pi_1'\equiv\pi_1-\dot\phi_1-\mu\phi_2$、$\pi_2'\equiv\pi_2-\dot\phi_2+\mu\phi_1$ と定義する。 対応する Jacobian は 1 であり、$\pi_i'$ の積分は別々に行える。したがって**平方完成で余った項**は

$$
\begin{aligned}
&\frac12(\dot\phi_1+\mu\phi_2)^2+\frac12(\dot\phi_2-\mu\phi_1)^2-\frac12\sum_{i=1,2}\big[(\nabla\phi_i)^2+m^2\phi_i^2\big]-V\\
&=\frac12\sum_{i=1,2}\big[\dot\phi_i^2-(\nabla\phi_i)^2-(m^2-\mu^2)\phi_i^2\big]-V+\mu(\dot\phi_1\phi_2-\dot\phi_2\phi_1)\\
&=\mathcal L+\mu^2|\Phi|^2+\mu\mathcal N\\
&=\mathcal L(m^2\to m^2-\mu^2)+\mu\mathcal N\equiv\mathcal L_{\text{eff}},
\end{aligned}
$$

**$\mu(\dot\phi_1\phi_2-\dot\phi_2\phi_1)$ は交差項であり、$\mathcal N(\phi,\dot\phi)$ の表式でもある。**

\# 対応する Lagrangian 密度（上と同じ）：

$$
\mathcal L=\partial_\mu\Phi^*\partial^\mu\Phi-m^2\Phi^*\Phi-V(2\Phi^*\Phi),\qquad \Phi=\frac{1}{\sqrt2}(\phi_1+i\phi_2),
$$

$$
\mathcal L=\frac12\big[\partial_\mu\phi_1\partial^\mu\phi_1+\partial_\mu\phi_2\partial^\mu\phi_2-m^2(\phi_1^2+\phi_2^2)\big]-V(\phi_1^2+\phi_2^2).
$$

このとき分配関数は次のようになる：

> **【化学ポテンシャルのある複素スカラー場】**
> 
> $$\mathcal Z=C\int\mathcal D\phi_1\mathcal D\phi_2\,\exp\Big(\int_X\mathcal L_{\text{eff}}\Big),\qquad \mathcal L_{\text{eff}}=\mathcal L(m^2\to m^2-\mu^2)+\mu\mathcal N .$$
>

## 注意

1.  結果は単純な $\mathcal L+\mu\mathcal N$ ではない：$\mu^2|\Phi|^2$ の項もある。これは conserved charge が $\dot\phi$ あるいは $\pi$ に依存するためである。

2.  有限の化学ポテンシャル $\mu$ のもとでは、mass term $\to-(m^2-\mu^2)|\Phi|^2$ となる。$m^2>0$ の場合でさえ、 <strong>SSB（自発的対称性の破れ）</strong>は $\mu^2>m^2$ の条件で起こりうる（**Landau 理論を考えよ：2 次の項の係数の符号変化 $\Rightarrow$ SSB**） $\Rightarrow$ 場の期待値がゼロでない $\langle\Phi\rangle\neq0$ $\to$ 密度 / 化学ポテンシャルによって誘起される SSB であり、BEC / 超流動と似ている。

3.  $\mathcal L_{\text{eff}}$ は次のように書ける：

$$
\mathcal L_{\text{eff}}=(\partial_0+i\mu)\Phi^*(\partial_0-i\mu)\Phi-\nabla\Phi^*\cdot\nabla\Phi-m^2\Phi^*\Phi-V .
$$

$\Rightarrow$ 人工ゲージ場（artificial gauge field）$A_\mu=(\mu,\vec 0)$ を導入し、共変微分を定義する：

$$
D_\mu\equiv\partial_\mu-iA_\mu ,
$$

すると $\mathcal L_{\text{eff}}=(D_\mu\Phi)^*(D^\mu\Phi)-m^2\Phi^*\Phi-V$ と書ける。

いま分配関数は

$$
\begin{aligned}
\mathcal Z&=\Big(\mathcal R\int_{\text{PBC}}\prod_{i=1,2}\mathcal D\pi_i\,\exp\Big(-\frac12\int_X\sum_{i=1,2}\pi_i'^2\Big)\Big)
\int_{\text{PBC}}\prod_{i=1,2}\mathcal D\phi_i\,\exp\Big(\int_X\mathcal L_{\text{eff}}\Big)\\
&=\mathcal R'\int_{\text{PBC}}\mathcal D\phi_1\mathcal D\phi_2\,\exp\Big(\int_X\mathcal L_{\text{eff}}\Big),
\end{aligned}
$$

以下ではこの部分だけに注目する。熱力学に関係するのはこの部分である。 上の議論は noninteracting & interacting のどちらの系でも成り立ち、($m^2<0$) の場合でさえ成り立つ<strong>（その情報は $V$ に含まれている）</strong>。

## 相互作用のない複素スカラー場

Noninteracting $\Rightarrow V=0$ なので、場を Fourier 変換できる：

$$
\phi_i(X)=\frac{1}{\sqrt{TV}}\sum_Ke^{-iK\cdot X}\phi_{i,K}\qquad\Big(\text{}\sum_K=\beta V\int_K\text{ および FT の係数}\Big).
$$

時空積分を実行すると（$k_0=-i\omega_n$）：

$$
\int_X\mathcal L_{\text{eff}}=-\frac{1}{2T^2}\sum_K\Big[\sum_{i=1,2}(m^2-\mu^2-K^2)\phi_{i,K}\phi_{i,-K}
+2\mu ik_0\big(\phi_{1,K}\phi_{2,-K}-\phi_{2,K}\phi_{1,-K}\big)\Big],
$$

**第 1 項は $\mathcal L(m^2\to m^2-\mu^2)$ から、第 2 項は $\mu\mathcal N$ から来る**。第 2 項は mixing term（混合項）である $\to$ 行列の対角化に似た方法で mixing term を取り除く。

## 変数を取り替えて mixing term を取り除く

新しいモードを次のように導入する：

$$
\begin{cases}
\phi_K^+\equiv\dfrac{1}{\sqrt2}(\phi_{1,K}+i\phi_{2,K}), & \phi_K^-\equiv\dfrac{1}{\sqrt2}(\phi_{1,K}-i\phi_{2,K}),\\[3mm]
\phi_{1,K}=\dfrac{1}{\sqrt2}(\phi_K^++\phi_K^-), & \phi_{2,K}=\dfrac{1}{\sqrt2\,i}(\phi_K^+-\phi_K^-),
\end{cases}
$$

すると

$$
\begin{cases}
\phi_{1,K}\phi_{1,-K}+\phi_{2,K}\phi_{2,-K}=\phi_K^-\phi_{-K}^++\phi_K^+\phi_{-K}^-,\\
i\big(\phi_{1,K}\phi_{2,-K}-\phi_{2,K}\phi_{1,-K}\big)=\phi_K^-\phi_{-K}^+-\phi_K^+\phi_{-K}^-,
\end{cases}
$$

したがって（**第 2 項で $K\to-K$ と変換する**）

$$
\begin{aligned}
\int_X\mathcal L_{\text{eff}}&=-\frac{1}{2T^2}\sum_K\Big[(m^2-\mu^2-K^2+2\mu k_0)\phi_K^-\phi_{-K}^++(m^2-\mu^2-K^2-2\mu k_0)\phi_K^+\phi_{-K}^-\Big]\\
&=-\frac{1}{T^2}\sum_K(m^2-\mu^2-K^2+2\mu k_0)\phi_K^-\phi_{-K}^+ .
\end{aligned}
$$

## 独立な $\mathrm{Re}\,\phi_K^-$ & $\mathrm{Im}\,\phi_K^-$ を取り出して積分する

Fourier モードはすべてが独立というわけではない：

$$
\mathrm{Re}\,\phi_{-K}^+=\frac{1}{\sqrt2}\big(\mathrm{Re}\,\phi_{1,-K}-\mathrm{Im}\,\phi_{2,-K}\big)=\frac{1}{\sqrt2}\big(\mathrm{Re}\,\phi_{1,K}+\mathrm{Im}\,\phi_{2,K}\big)=\mathrm{Re}\,\phi_K^-,
$$

同様に $\mathrm{Im}\,\phi_{-K}^+=-\mathrm{Im}\,\phi_K^-$。 <strong>実際、最初から最後まで独立なのは $\#(\phi_1,\phi_2)=2$ 個の実スカラー場だけである。</strong>そして

$$
\phi_K^-\phi_{-K}^+=(\mathrm{Re}\,\phi_K^-)^2+(\mathrm{Im}\,\phi_K^-)^2,\qquad
\prod_{i=1,2}\mathcal D\phi_i\ \to\ \prod_K d\,\mathrm{Re}\,\phi_K^-\,d\,\mathrm{Im}\,\phi_K^- .
$$

## $\mu=m$ の場合についての注意

$$
\int_X\mathcal L_{\text{eff}}=-\frac{1}{T^2}\sum_K\underbrace{(m^2-\mu^2-K^2+2\mu k_0)}_{{=\,m^2+\vec k^2+\omega_n^2-\mu^2-2i\mu\omega_n}}\phi_K^-\phi_{-K}^+ .
$$

例外：$\mu=m\to$ zero mode $K=0$ の寄与が消える。 **上の $\int_X\mathcal L_{\text{eff}}$ は積分すべき指数の中にあるので、zero mode についての積分は $\to\int\phi_{K=0}$（定数）となって発散する。** このとき zero mode の $\phi_K^-$ は cyclical variables（循環変数）である。 $\Rightarrow$ このとき $\mu=m$ で BEC が起こるので、この変数について積分することは許されない： 巨視的な数の粒子が $K=0$ mode に凝縮し、循環変数についての積分が発散するという困難が生じる。

## $\mu< m$ の場合

このとき BEC は起こらず、分配関数は（熱力学に無関係な定数は省略して）：

$$
\begin{aligned}
\mathcal Z_0&=\int\prod_Kd\,\mathrm{Re}\,\phi_K^-\,d\,\mathrm{Im}\,\phi_K^-\,
\exp\Big\{-\sum_K\frac{m^2-\mu^2-K^2+2\mu k_0}{T^2}\big[(\mathrm{Re}\,\phi_K^-)^2+(\mathrm{Im}\,\phi_K^-)^2\big]\Big\}\\
&=\prod_K\Big(\frac{m^2-\mu^2-K^2+2\mu k_0}{T^2}\Big)^{-1}=\prod_K\Big[\frac{E_{\vec k}^2-(k_0-\mu)^2}{T^2}\Big]^{-1},
\end{aligned}
$$

すでに対角化されているので、Gaussian 積分ができる。

$\ln\mathcal Z_0$ の中の Matsubara 和をさらに計算するために、$K$ & $-K$ の項の積をとると

$$
\begin{aligned}
&\big[E_{\vec k}^2-(k_0+\mu)^2\big]\big[E_{\vec k}^2-(-k_0+\mu)^2\big]=\big[E_{\vec k}^2-(k_0+\mu)^2\big]\big[E_{\vec k}^2-(k_0-\mu)^2\big]\\
&=\big(E_{\vec k}^2-\mu^2-k_0^2\big)^2-4\mu^2k_0^2=\big(E_{\vec k}^2-\mu^2+\omega_n^2\big)^2+4\mu^2\omega_n^2\\
&=\omega_n^4+\omega_n^2\big[(E_{\vec k}-\mu)^2+(E_{\vec k}+\mu)^2\big]+(E_{\vec k}-\mu)^2(E_{\vec k}+\mu)^2\\
&=\big[\omega_n^2+(E_{\vec k}-\mu)^2\big]\big[\omega_n^2+(E_{\vec k}+\mu)^2\big],
\end{aligned}
$$

**$\omega_n$ をくくり出しておくと Matsubara モードの和がとりやすい**。これは変換 $\mu\to-\mu$ のもとで対称である。したがって

$$
\mathcal Z_0=\prod_{(K,-K),\,K\neq0}\Big(\frac{\omega_n^2+(E_{\vec k}-\mu)^2}{T^2}\Big)^{-1}\Big(\frac{\omega_n^2+(E_{\vec k}+\mu)^2}{T^2}\Big)^{-1}
$$

$$
\times\underbrace{\Big(\frac{m^2-\mu^2}{T^2}\Big)^{-1}}_{K=0}.
$$

和の中で $K\to-K$ としても対称である。もともと $(K,-K)$ のペアについての和だからである。したがってさらに次のように書ける：

$$
\mathcal Z_0=\prod_K\Big(\frac{\omega_n^2+(E_{\vec k}-\mu)^2}{T^2}\Big)^{-\frac12}\Big(\frac{\omega_n^2+(E_{\vec k}+\mu)^2}{T^2}\Big)^{-\frac12},
$$

$$
\ln\mathcal Z_0=-\frac12\sum_K\Big[\ln\frac{\omega_n^2+(E_{\vec k}-\mu)^2}{T^2}+\ln\frac{\omega_n^2+(E_{\vec k}+\mu)^2}{T^2}\Big].
$$

中性スカラー場と比べると：

$$
\ln\mathcal Z_0=-\frac12\sum_K\ln\big[\beta^2\mathcal D_0^{-1}(K)\big]=-\frac12\sum_K\ln\frac{\omega_n^2+E_{\vec k}^2}{T^2},
$$

$$
\big(\mathcal D_0^{-1}(K)\equiv m^2-K^2=m^2+\vec k^2+\omega_n^2=\omega_n^2+E_{\vec k}^2\big).
$$

複素スカラー場には 2 つの部分からの寄与があることがわかる：**化学ポテンシャル $+\mu$ の粒子 & 化学ポテンシャル $-\mu$ の反粒子。** Matsubara 和の計算過程は中性スカラー場と同じで、$E_{\vec k}$ を $E_{\vec k}\pm\mu$ に置き換えるだけでよい。

> **【複素スカラー場のグランドポテンシャル（$\mu< m$）】**
> 
> $$\begin{aligned} \Omega=-T\ln\mathcal Z_0&=V\int\frac{d^3\vec k}{(2\pi)^3}\Big[\frac{E_{\vec k}-\mu}{2}+T\ln\big(1-e^{-(E_{\vec k}-\mu)/T}\big)\\ &\qquad+\frac{E_{\vec k}+\mu}{2}+T\ln\big(1-e^{-(E_{\vec k}+\mu)/T}\big)\Big]\\ &=V\int\frac{d^3\vec k}{(2\pi)^3}\Big[E_{\vec k}+T\ln\big(1-e^{-(E_{\vec k}-\mu)/T}\big)+T\ln\big(1-e^{-(E_{\vec k}+\mu)/T}\big)\Big] \end{aligned}$$
>
> $\ln(1-e^{-(E_{\vec k}-\mu)/T})$ は $m=\mu$ のとき発散する。**上の計算は $\mu< m$ の場合にのみ適用できる。**
>

## $\mu=m$ の場合

系には macrooccupation を記述する新しい自由度が必要である。場の理論の観点からは、複素場の期待値を導入する必要があり、

$$
\phi_i(X)\equiv\langle\phi_i(X)\rangle+\phi_i'(X),\qquad\text{}\langle\cdots\rangle\text{：thermal average},
$$

$$
\langle F[\phi_1,\phi_2]\rangle\equiv\frac1{\mathcal Z}\int\prod_{i=1,2}\mathcal D\phi_i\,F[\phi_1,\phi_2]\exp\Big(\int_X\mathcal L_{\text{eff}}\Big)
=\frac{\int\prod_{i=1,2}\mathcal D\phi_i\,F[\phi_1,\phi_2]\exp\big(\int_X\mathcal L_{\text{eff}}\big)}{\int\prod_{i=1,2}\mathcal D\phi_i\,\exp\big(\int_X\mathcal L_{\text{eff}}\big)} .
$$

$$
\langle\Phi(X)\rangle=\frac{1}{\sqrt2}\langle\phi_1(X)+i\phi_2(X)\rangle\equiv\zeta e^{i\theta} .
$$

ここで $\Phi(X)=\zeta e^{i\theta}+\Phi'(X)$ を $\mathcal L_{\text{eff}}$ に代入すると、quantum fluctuation（量子ゆらぎ）$\Phi'$ の $U(1)$ 変換のもとで $\mathcal L_{\text{eff}}$ は $U(1)$ 不変ではないことがわかる：これこそが SSB の精神である。 **$\mathcal L_{\text{eff}}$ はもとの場 $\Phi$ の対称変換のもとで不変だが、実現される基底状態はそうではない。**

もとの場 $\Phi$ の $U(1)$ 対称性により、$\theta$ は任意に選べるので、$\theta=0$ としてよい。すると

$$
\langle\phi_1(X)\rangle=\sqrt2\,\zeta,\qquad \langle\phi_2(X)\rangle=0 ,
$$

そしてゼロでない $\zeta\Rightarrow$ macrooccupation。 さらに、quantum fluctuation $\phi_i'(X)$ 中の定数部分、すなわち zero modes を $\langle\phi_i(X)\rangle$ に吸収させ、quantum fluctuation $\phi_i'$ の Fourier 展開に zero mode が含まれないようにすることを要求する。すなわち

$$
\phi_i'(X)=\frac{1}{\sqrt{TV}}\sum_{K\neq0}e^{-iK\cdot X}\phi_{i,K}' .
$$

したがって、場 $\phi_1$、$\phi_2$ の FT は次のように書ける：

$$
\begin{cases}
\phi_1(X)=\sqrt2\,\zeta+\dfrac{1}{\sqrt{TV}}\displaystyle\sum_{K\neq0}e^{-iK\cdot X}\phi_{1,K}',\\[3mm]
\phi_2(X)=\dfrac{1}{\sqrt{TV}}\displaystyle\sum_{K\neq0}e^{-iK\cdot X}\phi_{2,K}' .
\end{cases}
$$

逆 FT：

$$
\phi_{i,K}=\sqrt{\frac{T^3}{V}}\int_Xe^{iK\cdot X}\phi_i(X).
$$

これに対応して、逆 FT から zero-mode を求めることができる：

$$
\phi_{1,K=0}=\sqrt{2TV}\,\zeta,\qquad \phi_{2,K=0}=0,
$$

対応する $\phi_K^\pm$：

$$
\phi_0^+=\phi_0^-=\frac{1}{\sqrt2}\phi_{1,K=0}=\sqrt{TV}\,\zeta .
$$

$$
\int_X\mathcal L_{\text{eff}}=-\frac{1}{T^2}\sum_{K\neq0}(m^2-\mu^2-K^2+2\mu k_0)\phi_K^-\phi_{-K}^+
\underbrace{-\frac VT(m^2-\mu^2)\zeta^2}_{\text{zero-mode の寄与を分離}} .
$$

したがって（$\zeta^2$ の項は積分に関与しない）

$$
\begin{aligned}
\mathcal Z_0&=\prod_{K\neq0}\Big[\frac{\omega_n^2+(E_{\vec k}+\mu)^2}{T^2}\Big]^{-\frac12}\Big[\frac{\omega_n^2+(E_{\vec k}-\mu)^2}{T^2}\Big]^{-\frac12}
\times\exp\Big\{-\frac VT(m^2-\mu^2)\zeta^2\Big\},\\
\ln\mathcal Z_0&=-\frac12\sum_{K\neq0}\Big[\ln\frac{\omega_n^2+(E_{\vec k}+\mu)^2}{T^2}+\ln\frac{\omega_n^2+(E_{\vec k}-\mu)^2}{T^2}\Big]-\frac VT(m^2-\mu^2)\zeta^2 .
\end{aligned}
$$

それでも Matsubara 和を計算できるように、zero mode を再び $\sum_K$ に加えてよい。熱力学極限ではその寄与は無視できるからである： 対応する $\sim\frac TV\ln\frac{m^2-\mu^2}{T^2}$ は $V\to\infty$ で $T/V\to0$ となるので、落としてよい。

> **【凝縮を含むグランドポテンシャル】**
> 
> $$\frac{\Omega_0}{V}=(m^2-\mu^2)\zeta^2+\int\frac{d^3\vec k}{(2\pi)^3}\Big[E_{\vec k}+T\ln\big(1-e^{-(E_{\vec k}-\mu)/T}\big)+T\ln\big(1-e^{-(E_{\vec k}+\mu)/T}\big)\Big]$$
>

net charge density（正味の粒子数密度 $\mathcal N$）：

$$
n_0\equiv-\frac1V\frac{\partial\Omega_0}{\partial\mu}\Big|_{T,V}=n_c+n_{\text{ex}}(T,\mu),
$$

$n_c$ は凝縮体の密度で、$n_c=2\zeta^2\mu$（$(m^2-\mu^2)\zeta^2$ の項から）； $n_{\text{ex}}$ は熱励起に対応する net charge density（積分項から）：

$$
n_{\text{ex}}(T,\mu)=\int\frac{d^3\vec k}{(2\pi)^3}\Big[\frac{1}{e^{(E_{\vec k}-\mu)/T}-1}-\frac{1}{e^{(E_{\vec k}+\mu)/T}-1}\Big]\qquad\text{{（2 つの Bose 分布）}}.
$$

**BEC に関係するのは粒子（反粒子ではなく）である：**$\mu=m$ では、粒子の占有数が $\vec k=0\Rightarrow$ 発散する。

## $\zeta$ の決定

$\zeta$ は秩序変数であり、effective potential（有効ポテンシャル、ここでは $\Omega_0$）を最小化することで決まる：

$$
\Rightarrow\quad0=\frac{\partial\Omega_0}{\partial\zeta}\Big|_{T,V,\mu}=2V\zeta(m^2-\mu^2).
$$

$\mu< m$ のとき、$\zeta=0$ はたしかに $\Omega_0$ の極小値である。一方 $\mu=m$ のとき、$\zeta$ は決まらない。

その原因は、このとき $\mu$ がもはや thermodynamic variable（熱力学変数）ではないことにある。$\mu=m$ のまま保たれるからである（非相対論的な場合の $\mu_{\mathrm{NR}}=\mu-m=0$ と同様）。 そこで excited states の total occupation を用いて $n_c$ を決めることができる：すなわち

$$
n_c=2\zeta^2\mu,\qquad n_0=n_c+n_{\text{ex}}(T,\mu=m)
$$

から $\zeta$ を得る（NR の場合に $n_c$ を求めるのと同様）：

> **【凝縮の秩序変数】**
> 
> $$\zeta=\sqrt{\frac{n_0-n_{\text{ex}}(T,\mu=m)}{2m}}$$
>

## 臨界温度 $T_c$

$T\to0$ では $n_{\text{ex}}\to0$ なので、$n_c=n_0$ となる。ある臨界温度 $T_c$ が存在して、

$$
n_0=n_{\text{ex}}(T=T_c,\mu=m)=\int\frac{d^3\vec k}{(2\pi)^3}\Big[\frac{1}{e^{(E_{\vec k}-m)/T_c}-1}-\frac{1}{e^{(E_{\vec k}+m)/T_c}-1}\Big].
$$

## 計算可能な 2 つの極限（統計力学の内容）

**超相対論的極限（ultra-relativistic limit）では**：$n_0\gg m^3$、$m\ll T_c$（静止質量がきわめて小さい）。 したがって $E_{\vec k}\simeq|\vec k|$（超相対論的な分散関係）となり、

$$
n_{\text{ex}}(T,\mu)=\frac{\mu T^2}{3}+\frac{\mu^3}{6\pi^2},
$$

> **【ultra-relativistic $T_c$】**
> 
> $$T_c=\sqrt{\frac{3n_0}{m}}$$
>

**非相対論的極限（non-relativistic limit）では**：$n_0\ll m^3$、$T_c\ll m$（静止エネルギーが非常に大きく、anti-particle の部分は無視できる）。 したがって $E_{\vec k}\simeq m+|\vec k|^2/2m$ となり、anti-particle の部分を落とすと

$$
n_{\text{ex}}(T,m)\simeq\int_0^\infty\frac{4\pi k^2dk}{(2\pi)^3}\,\frac{1}{e^{(k^2/2m)/T}-1}=\Big(\frac{mT}{2\pi}\Big)^{3/2}\zeta\Big(\frac32\Big).
$$

こうして統計力学でおなじみの有名な結果が得られる：

> **【non-relativistic $T_c$】**
> 
> $$T_c=\frac{2\pi}{m}\Big(\frac{n_0}{\zeta(\frac32)}\Big)^{2/3}$$
>

## 参考文献

1.  何联毅（Lianyi He）. Finite Temperature Field Theory（课程录像）. 清华大学; bilibili BV12b4y1t7Sg.
