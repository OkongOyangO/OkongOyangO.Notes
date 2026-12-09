---
title: "🤓グリーン関数のあれこれ"
date: 2021-10-12T17:07:59+08:00
draft: false
math: true
tags: ["Green's Function", "Many-Body Physics", "Renormalization", "Condensed Matter", "Handwritten Notes"]
categories: ["Physics Notes"]
---

## グリーン関数 = 伝播子

+ グリーン関数の物理的な意味は、ずばり伝播子である！

量子状態 $|\psi(t)\rangle$ そのものは、正規直交な完全基底の線形結合で表すことができる。例えばエネルギー固有状態の基底 $\{|E_n\rangle\}_{n}$ や、座標基底（表示）$\{|r\rangle\}$ などである。

<!--more-->

時間依存グリーン関数が記述するのは、時刻 $t$ から $t'$ までの間に基底 $|r\rangle$ が基底 $|r'\rangle$ へ伝播する確率振幅である。したがって時間依存グリーン関数は次のように書ける：

$$
G(r',t';r,t) = \langle r',t'|r,t\rangle = \langle r'|e^{-iH(t'-t)}|r\rangle
$$

なぜなら明らかに

$$
\langle r'|\psi(t')\rangle = \psi(r',t') = \langle r'|e^{-iH(t'-t)}|\psi(t)\rangle = \int d^3r\,\langle r'|e^{-iH(t'-t)}|r\rangle\langle r|\psi(t)\rangle
$$

これは bra(c)ket の中に $\hat{\mathbf{1}}$ を挿入しただけである。

+ エネルギー固有状態で展開してもいいよね～

$\hat{\mathbf{1}} = \sum_n |n\rangle\langle n|$ を挿入すれば、ほら：

$$
G(r,t;r',t') = \langle r|e^{-iH(t-t')}|r'\rangle = \sum_n\langle r|e^{-iH(t-t')}|n\rangle\langle n|r'\rangle = \sum_n e^{-iE_n(t-t')}\langle r|n\rangle\langle n|r'\rangle
$$

## 周波数領域、楽しく Fourier 変換しよう～

+ Fourier 変換

GF（Green Function、グリーン関数）は $t-t'$ にしか依存しないことがわかる。それなら Fourier 変換しちゃおう～

$$
G(r,r';E) = \frac{1}{2\pi}\int G(r,r';t-t')\,e^{iE(t-t')}\,d(t-t')
$$

エネルギー固有状態を基底として展開すると：

$$
G(r,r';E) = \sum_n \langle r|n\rangle\langle n|r'\rangle\,\delta(E-E_n)
$$

+ 遅延（Retarded）？先進（Advanced）？

座右の書『物理学者のための数学公式集』をめくってみると：

$$
\begin{aligned}
2\pi\delta(E-E_n) &= \int_{-\infty}^{+\infty} dt\, e^{i(E-E_n)t} = \lim_{\eta\to 0^+}\int_{-\infty}^{+\infty} dt\, e^{i(E-E_n)t}e^{-\eta|t|} \\
&= \lim_{\eta\to 0^+}\int_{0}^{+\infty} dt\, e^{i(E-E_n+i\eta)t} + \lim_{\eta\to 0^+}\int_{-\infty}^{0} dt\, e^{i(E-E_n-i\eta)t} \\
&= \lim_{\eta\to 0^+}\int_{-\infty}^{+\infty} dt\,\theta(t)\, e^{i(E-E_n+i\eta)t} + \lim_{\eta\to 0^+}\int_{-\infty}^{+\infty} dt\,\theta(-t)\, e^{i(E-E_n-i\eta)t} \\
&= \lim_{\eta\to 0^+}\frac{i}{E-E_n+i\eta} - \lim_{\eta\to 0^+}\frac{i}{E-E_n-i\eta}
\end{aligned}
$$

二つの部分に分かれていることがわかる。一つは $t>0$、もう一つは $t<0$ で、それぞれ GF という伝播子の時間軸上での伝播方向に対応している。これで分類しよう：

+ $\frac{i}{E-E_n+i\eta}$ は $t$ 軸の正の向きに伝播し、**先に因あり、後に果あり、あなたの報いはこの私**という causality（因果律）に合致するので、Retarded GF（遅延グリーン関数）と呼ぼう～

+ $\frac{i}{E-E_n-i\eta}$ のほうは Advanced GF（先進グリーン関数）と呼ぶことにしよう～

第二量子化では次のようにも書ける：

$$
G(r,t;r',t') = \langle \mathcal{T}[\hat{\psi}(r,t)\hat{\psi}^\dagger(r',t')]\rangle = \theta(t-t')\langle\hat{\psi}(r,t)\hat{\psi}^\dagger(r',t')\rangle + \theta(t'-t)\langle\hat{\psi}^\dagger(r',t')\hat{\psi}(r,t)\rangle
$$

いずれにせよ $\mathcal{T}$ は $t$、$t'$ のうち大きいほうを左に置き、それが最後に状態に作用する。

---

## 手書きノート

GF のレビュー論文を一本じっくり読んだ。格子模型をくりこみ（Renormalization）で解く手法もいくつか含まれていたので、アップしておく～

読んだのは Odashima M M, Prado B G, Vernek E. の *Pedagogical introduction to equilibrium Green's functions* である。前回の「あれこれ」もこの論文をまとめたものなので、皆さまの応援＆ご指摘をどうぞよろしく：）

**手書き原稿（PDF）：**[greens_function_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/greens_function/greens_function_handwritten.pdf)

**LaTeX 組版版（PDF）：**[greens_function_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/greens_function/greens_function_latex.pdf)

> 原文は知乎（中国語）に掲載：<https://zhuanlan.zhihu.com/p/420673005>

---

## 1　量子グリーン関数

TDSE（時間依存シュレーディンガー方程式）：

$$
i\hbar\frac{\partial}{\partial t}\Psi(\vec r,t)=H\Psi(\vec r,t)
$$

$$
\Downarrow
$$

$$
\Big[i\hbar\frac{\partial}{\partial t}+\frac{\hbar^2}{2m}\nabla^2\Big]\Psi=V\Psi
$$

右辺を非斉次項とみなすが、右辺は $\Psi$ に依存する。したがって再帰的な解法が必要となる $\;\to\;$ **Lippmann–Schwinger 方程式**（Lippmann–Schwinger Eqn.）。

自由な解：$H_0|\phi\rangle=E|\phi\rangle$；摂動を受けた解：$(H_0+V)|\psi\rangle=E|\psi\rangle$、

$$
{}|\psi\rangle=|\phi\rangle+\frac{1}{E-H_0}V|\psi\rangle,\qquad \frac{1}{E-H_0}:\ \text{inverse of }(E-H_0)\text{, GF}.
$$

特異点の問題を避けるため：

$$
{}|\psi^\pm\rangle=|\phi\rangle+\frac{1}{E-H_0\pm i\varepsilon}V|\psi^\pm\rangle.
$$

自由粒子状態の完全系 $|\phi_\beta\rangle$ を挿入できる：

$$
{}|\psi^\pm\rangle=|\phi\rangle+\int d\beta\,\frac{|\phi_\beta\rangle}{E-E_\beta\pm i\varepsilon}\langle \phi_\beta|V|\psi^\pm\rangle,
$$

>
> $$|\psi_\alpha^\pm\rangle=|\phi_\alpha\rangle+\int d\beta\,\frac{T^\pm_{\beta\alpha}|\phi_\beta\rangle}{E_\alpha-E_\beta\pm i\varepsilon},\qquad T^\pm_{\beta\alpha}\equiv\langle \phi_\beta|V|\psi_\alpha^\pm\rangle.$$
>

ここでも同様に、$(i\hbar\partial_t-\hat H_0)$ の逆を導入する：

$$
\Big(i\hbar\frac{\partial}{\partial t}+\frac{\hbar^2}{2m}\nabla^2\Big)G(\vec r,t;\vec r',t')=\delta^{(3)}(\vec r-\vec r')\,\delta(t-t'),
$$

すると

$$
\Psi(\vec r,t)=\int G(\vec r,t;\vec r',t')\,V(\vec r',t')\Psi(\vec r',t')\,d^3r'.
$$

GF は**伝播子**（propagator）とも呼ばれる。

#### グリーン関数の基本理論

$$
Df(x)=g(x),\qquad DG(x,x')=\delta(x-x')\ \Rightarrow\ f(x)=\int G(x,x')g(x')\,dx'.
$$

#### グリーン関数の伝播的性質をもう少し詳しく：

時間発展演算子：$U(t,t')=e^{-\frac i\hbar H(t-t')}$、

$$
\begin{aligned} |\Psi(t)\rangle&=U(t,t')|\Psi(t')\rangle,\\ \Psi(\vec r,t)=\langle\vec r|\Psi(t)\rangle&=\langle \vec r|e^{-\frac i\hbar H(t-t')}|\Psi(t')\rangle\\ \text{(insert identity)}\quad&=\int\langle \vec r|e^{-\frac i\hbar H(t-t')}|\vec r'\rangle\langle\vec r'|\Psi(t')\rangle\,d\vec r' \equiv\int G(\vec r,t;\vec r',t')\,\Psi(\vec r',t')\,d^3r', \end{aligned}
$$

$$
G(\vec r,t;\vec r',t')=\langle \vec r|e^{-\frac i\hbar H(t-t')}|\vec r'\rangle=\langle\vec r,t|\vec r',t'\rangle,\qquad |\vec r,t\rangle\equiv e^{\frac i\hbar Ht}|\vec r\rangle.
$$

完全系（$H$ の固有状態）を用いて、再び完全性関係 $\sum_n|n\rangle\langle n|=1$ を挿入する：

$$
G(\vec r,t;\vec r',t')=\sum_n\langle \vec r|e^{-\frac i\hbar H(t-t')}|n\rangle\langle n|\vec r'\rangle =\sum_n\langle\vec r|n\rangle\langle n|\vec r'\rangle\,e^{-\frac i\hbar E_n(t-t')} =\sum_n\varphi_n(\vec r)\varphi_n^*(\vec r')\,e^{-\frac i\hbar E_n(t-t')}.
$$

FT $\to$ 周波数領域$\dfrac1{2\pi}\displaystyle\int e^{ip(x-a)}dp=\delta(x-a)$：

$$
\begin{aligned} G(\vec r,\vec r';E)&=\frac1{2\pi\hbar}\int G(\vec r,\vec r';t-t')\,e^{i\frac E\hbar(t-t')}\,d(t-t')\\ &=\frac1{2\pi\hbar}\int\sum_n\varphi_n(\vec r)\varphi_n^*(\vec r')\,e^{\frac i\hbar(E-E_n)(t-t')}\,d(t-t')\\ &=\sum_n\varphi_n(\vec r)\varphi_n^*(\vec r')\,\delta(E-E_n). \end{aligned}
$$

因果律を保証するため $t'< t$ とし、したがって $e^{i\frac E\hbar(t-t')}\to e^{i\frac E\hbar\theta(t-t')(t-t')}$。

$$
\begin{aligned} G(r,t;r',t')&=G(r,r',t-t')=\sum_n\varphi_n(\vec r)\varphi_n^*(\vec r')\,e^{-iE_n(t-t')},\\ G(r,r';E)&=\int_{-\infty}^{+\infty}dt\,G(r,r',t)\,e^{iEt} =\sum_n\varphi_n(\vec r)\varphi_n^*(\vec r')\underbrace{\int_{-\infty}^{+\infty}dt\,e^{i(E-E_n)t}}_{2\pi\delta(E-E_n)}. \end{aligned}
$$

$$
\begin{aligned} &\lim_{\eta\to0^+}\int_{-\infty}^{+\infty}dt\,e^{i(E-E_n)t}e^{-\eta|t|} =\lim_{\eta\to0^+}\Big(\int_{-\infty}^0\cdots+\int_0^{+\infty}\cdots\Big)\\ &=\frac1{i(E-E_n)-\eta}(0-1)+\frac1{i(E-E_n)+\eta}(1-0)\\ &=\lim_{\eta\to0^+}\Big(\underbrace{\frac{i}{E-E_n+i\eta}}_{\text{Retarded}}-\underbrace{\frac{i}{E-E_n-i\eta}}_{\text{Advanced}}\Big), \end{aligned}
$$

したがって

$$
\int_0^\infty dt\,e^{i(E-E_n)t}=\lim_{\eta\to0^+}\frac{i}{E-E_n+i\eta}=\frac{i}{E-E_n}.
$$

Feynman は GF を伝播子として場の量子論（QFT）に導入し、摂動展開のための Feynman ダイアグラムを考案した。

## 2　第二量子化

**Feynman 伝播子**（Feynman Propagator）：

$$
G(\vec r,t;\vec r',t')=\big\langle T[\psi(\vec r,t)\psi^\dagger(\vec r',t')]\big\rangle =\theta(t-t')\langle \psi(\vec r,t)\psi^\dagger(\vec r',t')\rangle-\theta(t'-t)\langle \psi^\dagger(\vec r',t')\psi(\vec r,t)\rangle.
$$

#### 電子のグリーン関数

“因果的（Causal）” GF（粒子と反粒子）：

$$
G^c_{ij}(t,t')=-i\big\langle T[c_i(t)c_j^\dagger(t')]\big\rangle,
$$

$c_j^\dagger$ は $e^-$ を $j$ 番目のサイトに生成する。

$$
T[c_i(t)c_j^\dagger(t')]=\theta(t-t')\,c_i(t)c_j^\dagger(t')-\theta(t'-t)\,c_j^\dagger(t')c_i(t).
$$

時間順序演算子は因果的な順序付けを保証する（後の時刻ほど左へ）。

さらに 2 つの GF：

>
> $$\begin{aligned} \text{retarded GF}\quad G^r_{ij}(t,t')&=-i\theta(t-t')\big\langle\{c_i(t),c_j^\dagger(t')\}\big\rangle,\\ \text{advanced GF}\quad G^a_{ij}(t,t')&=+i\theta(t'-t)\big\langle\{c_i(t),c_j^\dagger(t')\}\big\rangle. \end{aligned}$$
>

$G^r_{ij}$ は $t>t'$ のときのみ非零（$G^a_{ij}$ は $t'>t$ のとき）$\hookrightarrow$ 摂動を加えた後の応答を計算する。

また $G^a_{ij}(t,t')=[G^r_{ij}(t,t')]^\dagger$ が成り立つ。

GF は系の励起に関する情報を担っている；**時間発展はハミルトニアンによって支配されるからである。**

## 3　スペクトル表示

時間領域の GF $\to$ エネルギー領域の GF；平衡状態 / $\partial\mathcal H/\partial t=0$ のとき $\to$ $G$ は $t-t'$ のみに依存し、すなわち $G(t,t')=G(t-t')$。

例：自由粒子のハミルトニアン（相互作用のない系）：$\mathcal H=\sum_m\varepsilon_mc_m^\dagger c_m$。

Heisenberg 描像：

$$
\begin{cases}c_n(t)=e^{-i\varepsilon_nt}c_n\\ c_n^\dagger(t)=e^{i\varepsilon_nt}c_n^\dagger\end{cases}
$$

次に、第二量子化版の GF によれば

$$
\begin{aligned} G^r_{ij}(t,t')&=-i\theta(t-t')\big\langle\{c_i(t),c_j^\dagger(t')\}\big\rangle &&\text{retarded }t>t'\\ G^a_{ij}(t,t')&=\phantom{-}i\theta(t'-t)\big\langle\{c_i(t),c_j^\dagger(t')\}\big\rangle &&\text{advanced }t< t' \end{aligned}
$$

すると

$$
\begin{aligned} G^r_{nn'}(t-t')&=-i\theta(t-t')\,e^{-i\varepsilon_n(t-t')}\,\delta_{nn'},\\ G^a_{nn'}(t-t')&=\phantom{-}i\theta(t'-t)\,e^{i\varepsilon_n(t'-t)}\,\delta_{nn'}\qquad\text{(diagonal for non-interacting)}. \end{aligned}
$$

スペクトル表示：

$$
\theta(t)=-\frac1{2\pi i}\int_{-\infty}^{\infty}d\omega\,\frac{e^{-i\omega t}}{\omega+i\eta}
$$

$$
\begin{aligned} G^r_{nn}(t-t')&=\frac1{2\pi}\int_{-\infty}^{+\infty}d\omega\,\frac{e^{-i(\omega+\varepsilon_n)(t-t')}}{\omega+i\eta} =\frac1{2\pi}\int_{-\infty}^{+\infty}\frac{e^{-i\omega(t-t')}}{\omega-\varepsilon_n+i\eta}\,d\omega\\ &\equiv\frac1{2\pi}\int_{-\infty}^{+\infty}G^r_{nn}(\omega)\,e^{-i\omega(t-t')}\,d\omega \end{aligned}
$$

>
> $$G^r_{nn}(\omega)=\frac1{\omega-\varepsilon_n+i\eta}\ \ (\text{上半平面で解析的}),\qquad G^a_{nn}(\omega)=\frac1{\omega-\varepsilon_n-i\eta}\ \ (\text{下半平面で解析的}).$$
>

$$
G^{r/a}_{nn'}(\omega)=\langle n|\sum_m\frac{|m\rangle\langle m|}{\omega-\varepsilon_m\pm i\eta}|n'\rangle.
$$

サイト基底：

$$
G^{r/a}_{ij}(\omega)=\sum_n\frac{\langle i|n\rangle\langle n|j\rangle}{\omega-\varepsilon_n\pm i\eta}.
$$

1.  相互作用のない系：極 $\leftrightarrow$ 固有エネルギー；

2.  対角な遅延/先進 GF（サイト基底 $\{|i\rangle\}$）の虚部 $\Downarrow$ 系の局所状態密度：

$$
\rho_i(\omega)=\mp\frac1\pi\,\mathrm{Im}\{G^{r/a}_{ii}(\omega)\}.
$$

密度行列：対角成分 $\to$ 占有数；非対角成分 $\to$ 共分散。

**証明**（定義から説明する）：離散スペクトルの**局所状態密度**（Local Density of states）

$$
\rho_i(\omega)=\sum_n|\langle n|i\rangle|^2\,\delta(\omega-\varepsilon_n),
$$

$\rho_i(\omega)$：エネルギー $\omega$ の状態がサイト $i$ 上にいくつ観測されるか；$|\langle n|i\rangle|^2$：固有状態 $|n\rangle$ において粒子がサイト $i$ に観測される確率（期待個数）；$\delta(\omega-\varepsilon_n)$：準位は離散的なので、$\omega=$ ある準位 $\varepsilon_n$ のときにだけ観測される。

*証明.* $\mathrm{RHS}=\mp\frac1\pi\mathrm{Im}\{G^{r/a}_{ii}(\omega)\}$、遅延の場合を例にとると：

$$
\begin{aligned} \mathrm{Im}\,G^r_{ii}(\omega)&=\big(G^r_{ii}(\omega)-G^{r\dagger}_{ii}(\omega)\big)/(2i) =\sum_n|\langle n|i\rangle|^2\Big(\frac1{\omega-\varepsilon_n+i\eta}-\frac1{\omega-\varepsilon_n-i\eta}\Big)\Big/2i\\ &=\sum_n|\langle n|i\rangle|^2\,(-2\pi i)\,\delta(\omega-\varepsilon_n)/2i\qquad(\leftarrow\text{Cauchy})\\ &=-\pi\sum_n|\langle n|i\rangle|^2\,\delta(\omega-\varepsilon_n), \end{aligned}
$$

したがって LHS $=$ RHS. $\square$

① 極 $\leftrightarrow$ 固有エネルギー。では相互作用のある系ではどうなるか？

#### 遅延グリーン関数：

$$
\begin{aligned} G^r_{ij}(t,t')&=-i\theta(t-t')\big\langle\{c_i(t),c_j^\dagger(t')\}\big\rangle\\ &=-i\theta(t-t')\big\langle\{e^{iH(t-t')}c_i(t')e^{-iH(t-t')},c_j^\dagger(t')\}\big\rangle\quad(\leftarrow\text{Heisenberg Picture})\\ &=-i\theta(t-t')\big\langle\big[e^{iH(t-t')}c_i(t')e^{-iH(t-t')}c_j^\dagger(t')+c_j^\dagger(t')e^{iH(t-t')}c_i(t')e^{-iH(t-t')}\big]\big\rangle, \end{aligned}
$$

$$
\begin{aligned} G^r_{ij}(t,t')&=-i\theta(t-t')\sum_m\big\langle\big[e^{iH(t-t')}c_i(t')e^{-iH(t-t')}|m\rangle\langle m| c_j^\dagger(t')\\ &\hspace{6em}+c_j^\dagger(t')e^{iH(t-t')}|m\rangle\langle m| c_i(t')e^{-iH(t-t')}\big]\big\rangle\\ &=-i\theta(t-t')\sum_m\big\langle\big[e^{-i\varepsilon_m(t-t')}e^{iH(t-t')}c_i(t')|m\rangle\langle m| c_j^\dagger(t')\\ &\hspace{6em}+e^{i\varepsilon_m(t-t')}c_j^\dagger(t')|m\rangle\langle m| c_i(t')e^{-iH(t-t')}\big]\big\rangle. \end{aligned}
$$

**量子統計平均**（Quantum Statistical average）：

$$
\langle A\rangle=Z^{-1}\operatorname{Tr}[e^{-\beta H}A]=Z^{-1}\sum_n\langle n| e^{-\beta H}A|n\rangle=Z^{-1}\sum_ne^{-\beta\varepsilon_n}\langle n|A|n\rangle
$$

$$
\begin{aligned} \Rightarrow G^r_{ij}(t,t')&=-i\frac1Z\theta(t-t')\sum_{nm}e^{-\beta\varepsilon_n}\Big[e^{-i\varepsilon_m(t-t')}\langle n| e^{iH(t-t')}c_i(t')|m\rangle\langle m| c_j^\dagger(t')|n\rangle\\ &\hspace{9em}+e^{i\varepsilon_m(t-t')}\langle n| c_j^\dagger(t')|m\rangle\langle m| c_i(t')e^{-iH(t-t')}|n\rangle\Big]\\ &=-i\frac1Z\theta(t-t')\sum_{nm}e^{-\beta\varepsilon_n}\Big[e^{i(\varepsilon_n-\varepsilon_m)(t-t')}\langle n| c_i(t')|m\rangle\langle m| c_j^\dagger(t')|n\rangle\\ &\hspace{9em}+e^{i(\varepsilon_m-\varepsilon_n)(t-t')}\langle n| c_j^\dagger(t')|m\rangle\langle m| c_i(t')|n\rangle\Big]. \end{aligned}
$$

対角成分（$i=j$ とおく）：

$$
\begin{aligned} G^r_{ii}(t,t')&=-i\frac1Z\theta(t-t')\sum_{nm}e^{-\beta\varepsilon_n}\Big[e^{i(\varepsilon_n-\varepsilon_m)(t-t')}\langle n| c_i(t')|m\rangle\langle m| c_i^\dagger(t')|n\rangle\\ &\hspace{9em}+e^{i(\varepsilon_m-\varepsilon_n)(t-t')}\langle n| c_i^\dagger(t')|m\rangle\langle m| c_i(t')|n\rangle\Big]\\ &\overset{\text{index change}}{=}-i\frac1Z\theta(t-t')\sum_{nm}|\langle n| c_i(t')|m\rangle|^2\,e^{-i(\varepsilon_m-\varepsilon_n)(t-t')}\big(e^{-\beta\varepsilon_n}+e^{-\beta\varepsilon_m}\big). \end{aligned}
$$

$\theta(t)=-\frac1{2\pi i}\int\frac{e^{-i\omega t}}{\omega+i\eta}d\omega$ を用いると：

> **【一般の相互作用系の GF】**
> 
> $$\text{Spectral form}\qquad G^r_{ii}(\omega)=\frac1Z\sum_{nm}\frac{|\langle n| c_i(0)|m\rangle|^2}{\omega-(\varepsilon_m-\varepsilon_n)+i\eta}\big(e^{-\beta\varepsilon_n}+e^{-\beta\varepsilon_m}\big)$$
> 
> $$\text{Local DOS}\qquad \rho_i(\omega)=\frac1Z\sum_{nm}|\langle n| c_i(0)|m\rangle|^2\big(e^{-\beta\varepsilon_n}+e^{-\beta\varepsilon_m}\big)\,\delta[\omega-(\varepsilon_m-\varepsilon_n)]$$
>

$$
\int\rho_i(\omega)\,d\omega=\frac1Z\sum_{nm}|\langle n| c_i(0)|m\rangle|^2\big(e^{-\beta\varepsilon_n}+e^{-\beta\varepsilon_m}\big).
$$

一般化すると：

1.  極 $\leftrightarrow$ $\varepsilon_m-\varepsilon_n$（エネルギー準位の差）；

2.  局所 DOS は温度 $T$ に依存する。

一般化はしたものの、以下では相互作用のない項のみを議論する。

**$*$ Cauchy の関係式**

$$
\frac1{\omega-\varepsilon\pm i\eta}=\mathrm{P.V.}\Big(\frac1{\omega-\varepsilon}\Big)\mp i\pi\delta(\omega-\varepsilon),
$$

したがって

$$
\frac1{\omega-\varepsilon+i\eta}-\frac1{\omega-\varepsilon-i\eta}=-2\pi i\,\delta(\omega-\varepsilon).
$$

## 4　運動方程式（EOM）の方法

$$
\begin{aligned} i\partial_tG^r_{ij}(t,t')&=i(-i)\partial_t\theta(t-t')\big\langle\{c_i(t),c_j^\dagger(t')\}\big\rangle -i\theta(t-t')\big\langle\{i\dot c_i(t),c_j^\dagger(t')\}\big\rangle\\ &=\delta(t-t')\delta_{ij}-i\theta(t-t')\big\langle\{[c_i,H](t),c_j^\dagger(t')\}\big\rangle\\ &\qquad\text{(Hamiltonian determines its dynamics)}. \end{aligned}
$$

遅延 GF の簡略記法（スペクトル形式）：

$$
G^r_{ij}(\omega)=\langle\!\langle c_i;c_j^\dagger\rangle\!\rangle,\qquad \delta(t)=\frac1{2\pi}\int e^{i\omega t}(-1)\,d\omega .
$$

スペクトル表示では、$\partial_t\to i\omega$、$\delta(t)\to-1$、したがって

$$
i(i\omega)G^r_{ij}(\omega)=-\delta_{ij}-\langle\!\langle [c_i,H];c_j^\dagger\rangle\!\rangle,
$$

>
> $$\omega G^r_{ij}(\omega)=\delta_{ij}+\langle\!\langle [c_i,H];c_j^\dagger\rangle\!\rangle\qquad(\text{{coupling with other propagators}})$$
>

## A. 相互作用のない線形鎖

局在したエネルギー準位（単一軌道）$\sim$ s 軌道…

$$
\mathcal H=\sum_l\varepsilon_lc_l^\dagger c_l+\sum_l\big(t_{l+1,l}\,c_l^\dagger c_{l+1}+t_{l,l+1}\,c_{l+1}^\dagger c_l\big) =h_{\rm pot}+h_{\rm kin},
$$

$h_{\rm pot}$：局所ポテンシャル、$h_{\rm kin}$：運動エネルギー；エルミートであるための必要十分条件は $t_{l+1,l}^*=t_{l,l+1}$。すると

$$
\begin{aligned} [c_i,h_{\rm pot}]&=\sum_l\varepsilon_l[c_i,c_l^\dagger c_l]=\varepsilon_ic_i,\\ [c_i,h_{\rm kin}]&=\sum_l\big\{t_{l+1,l}[c_i,c_l^\dagger c_{l+1}]+t_{l,l+1}[c_i,c_{l+1}^\dagger c_l]\big\} =\big(t_{i+1,i}\,c_{i+1}+t_{i-1,i}\,c_{i-1}\big)=\sum_{j=\pm1}t_{i+j,i}\,c_{i+j}. \end{aligned}
$$

すると EOM は次のようになる

$$
\omega G^r_{ij}(\omega)=\delta_{ij}+\langle\!\langle [c_i,H];c_j^\dagger\rangle\!\rangle=\delta_{ij}+\varepsilon_iG^r_{ij}+\sum_{k=\pm1}t_{i+k,i}\,G^r_{i+k,j}(\omega)
$$

$$
\to\quad(\omega-\varepsilon_i+i\eta)\,G^r_{ij}(\omega)=\delta_{ij}+\sum_{k=\pm1}t_{i+k,i}\,G^r_{i+k,j}(\omega).
$$

ここで扱ったのは最も簡単な例にすぎない：最近接（n.n.）結合、相互作用のないハミルトニアン；運動エネルギーもポテンシャルエネルギーも一体演算子のみである。相互作用のある系では $\to$ 解析解・数値解を得るのは難しい。

## B. 2 サイト鎖：H$_2$

**s 軌道のみを考える**

$$
H=\varepsilon_0(n_1+n_2)+t\,c_2^\dagger c_1+t^*c_1^\dagger c_2,\qquad n_i=c_i^\dagger c_i,
$$

$$
H=\begin{pmatrix}\varepsilon_0&\\&\varepsilon_0\end{pmatrix}+\begin{pmatrix}&t^*\\t&\end{pmatrix} \quad\text{then}\quad\varepsilon=\varepsilon_0\mp|t|.
$$

![図 1](/posts/greens-function-notes/fig_1.png)
*図中の表記：反成键 = 反結合、成键 = 結合、分子轨道 = 分子軌道*

#### 局所グリーン関数

$$
G^r_{ij}(t,t')=-i\theta(t-t')\big\langle\{c_i(t),c_j^\dagger(t')\}\big\rangle
$$

GF の EOM：

$$
\omega G^r_{ij}(\omega)=\delta_{ij}+\langle\!\langle [c_i,H];c_j^\dagger\rangle\!\rangle
$$

$$
\Big\downarrow\ \text{Approx.\ single particle / n.n.\ coupling}
$$

$$
(\omega-\varepsilon_i+i\eta)\,G^r_{ij}(\omega)=\delta_{ij}+\sum_{k=\pm1}t_{i+k,i}\,G^r_{i+k,j}(\omega).
$$

2 サイトの場合：

$$
\begin{aligned} (\omega-\varepsilon_0+i\eta)\,G^r_{11}(\omega)&=1+t\,G^r_{21}(\omega),\\ (\omega-\varepsilon_0+i\eta)\,G^r_{21}(\omega)&=t^*G^r_{11}(\omega). \end{aligned}
$$

**（最近接結合を摂動とみなせば、これは無摂動の場合にあたる）**

孤立サイトに対する**裸の局所グリーン関数**（undressed local GF）を導入しよう：

>
> $$g^r(\omega)=\frac1{\omega-\varepsilon_0+i\eta}=g^r_1(\omega)=g^r_2(\omega)$$
>

$t=0$ とおく：結合強度 $\to0$、すなわち孤立サイト模型、

$$
g^r=\begin{pmatrix}g^r_1&\\&g^r_2\end{pmatrix},\qquad G^r=\begin{pmatrix}G^r_{11}&G^r_{12}\\G^r_{21}&G^r_{22}\end{pmatrix}.
$$

$(1\leftrightarrow2)$ 対称性 $\to$ $G^r_{11}=G^r_{22}$、$g^r_1=g^r_2=g^r$。

EOM $\to$ 連立方程式（Coupling Eqn.）：

$$
\begin{cases}(\omega-\varepsilon_0+i\eta)\,G^r_{11}(\omega)=1+t\,G^r_{21}(\omega)\\ (\omega-\varepsilon_0+i\eta)\,G^r_{21}(\omega)=t^*G^r_{11}(\omega)\end{cases}
$$

ここで次の条件を用いる：

$$
g^r(\omega)=G^r_{11}(\omega)\big|_{t\to0}=\frac1{\omega-\varepsilon_0+i\eta}
$$

書き直すと $\to$

$$
\begin{cases}G^r_{11}(\omega)=g^r(\omega)+g^r(\omega)\,t\,G^r_{21}(\omega)\\ G^r_{21}(\omega)=g^r(\omega)\,t^*G^r_{11}(\omega)\end{cases}
$$

すると

>
> $$G^r=g^r+g^rVG^r,\qquad V=\begin{pmatrix}&t^*\\t&\end{pmatrix}\ \ (\text{it's the perturbation term})$$
> 
> $$G^r=(1-g^rV)^{-1}g^r\qquad(\text{厳密解})$$
>

したがって $G^r$ は $g^r$ と $V$（結合項）から導くことができる。

2 サイトの場合、$G^r_{11}$ を解けば $\to$ LDOS が得られる。② を ① に代入するだけでよい：

$$
\begin{cases}G^r_{11}(\omega)=g^r(\omega)+g^r(\omega)\,t\,G^r_{21}(\omega)\quad(1)\\ G^r_{21}(\omega)=g^r(\omega)\,t^*G^r_{11}(\omega)\quad(2)\end{cases}
$$

$$
G^r_{11}(\omega)=g^r(\omega)+g^r(\omega)\,t\,g^r(\omega)\,t^*G^r_{11}(\omega)
$$

$$
\begin{aligned} \to\ G^r_{11}(\omega)&=\frac{g^r(\omega)}{1-|t|^2\big(g^r(\omega)\big)^2} =\frac{1/(\omega-\varepsilon_0+i\eta)}{1-|t|^2\dfrac{g^r(\omega)}{\omega-\varepsilon_0+i\eta}}\quad(\text{1 つの }g^r\text{ を残す})\\ &=\frac1{\omega-\varepsilon_0-|t|^2g^r(\omega)+i\eta},\qquad g^r(\omega)=\mathrm{Re}+i\,\mathrm{Im}. \end{aligned}
$$

$$
t=0:\quad G^r_{11}(\omega)=g^r(\omega)=\frac1{\omega-\varepsilon_0+i\eta}
$$

$$
\xrightarrow[\ t\ ]{\ \text{Coupling を加える}\ }\ \frac1{\omega-\big[\varepsilon_0+|t|^2\,\mathrm{Re}\,g^r(\omega)\big]+i\big(\eta-|t|^2\,\mathrm{Im}\,g^r(\omega)\big)}
$$

注記：$\varepsilon_0$：$\varepsilon_0$ で共鳴（resonance）に達する；$+i\eta$：$\delta$ 関数から幅を持ったピークへ；分母の実部：共鳴エネルギーの変化；分母の虚部：ピークの広がり。

2 サイトの例では $g^r(\omega)=\dfrac1{\omega-\varepsilon_0+i\eta}$ であり、虚部 $\to$ $\delta$ 関数的、したがって正しい。

$$
G_{11}(\omega)=\frac{1/2}{\omega-(\varepsilon_0-|t|)+i\eta}+\frac{1/2}{\omega-(\varepsilon_0+|t|)+i\eta}.
$$

前に述べたとおり：GF の極 $\to$ 固有エネルギーに対応；GF の虚部 $\to$ LDOS。

$\omega=\varepsilon_0+|t|$；$\omega=\varepsilon_0-|t|$。

確率 $\tfrac12$ でサイト 1 に存在；確率 $\tfrac12$ でサイト 1 に存在。

**LDOS は $\tfrac12$（積分値）**；**LDOS は $\tfrac12$（積分値）**。

## 5　Dyson 方程式

>
> $$G(\omega)=g(\omega)+g(\omega)\,\Sigma(\omega)\,G(\omega)$$
>

**（復習）$\underset{\text{dressed}}{G^r}=\underset{\text{undressed}}{g^r}+g^rVG^r$**（摂動論的アプローチの範囲内で）。

非常に重要な項：自己エネルギー（self-energy）$\sim$ 自己無撞着な相互作用。相互作用を含めるとさらに複雑になる；2 サイト問題ではまだ相互作用はない。

## 6　半無限線形鎖

![図 2](/posts/greens-function-notes/fig_2.png)

半無限 $\to$ 対角化できない $\to$ 再帰的アプローチ $\to$ tight-binding（TB）模型に適している。

#### デシメーション法

くりこみ $\to$ 有効サイト 2；H$_2$ 模型の反転対称性は使わない。

![図 3](/posts/greens-function-notes/fig_3.png)

すると $G^r=g^r+g^rVG^r$：

$$
\begin{aligned} \begin{pmatrix}G^r_{11}\\G^r_{21}\end{pmatrix}&=\begin{pmatrix}g^r_1\\0\end{pmatrix}+\begin{pmatrix}g^r_1&\\&g^r_2\end{pmatrix}\begin{pmatrix}&t^*\\t&\end{pmatrix}\begin{pmatrix}G^r_{11}\\G^r_{21}\end{pmatrix} =\begin{pmatrix}g^r_1\\0\end{pmatrix}+\begin{pmatrix}&g^r_1t^*\\g^r_2t&\end{pmatrix}\begin{pmatrix}G^r_{11}\\G^r_{21}\end{pmatrix}\\ \Rightarrow\begin{pmatrix}G^r_{11}\\G^r_{21}\end{pmatrix}&=\begin{pmatrix}g^r_1+g^r_1t^*G^r_{21}\\ g^r_2\,t\,G^r_{11}\end{pmatrix} \end{aligned}
$$

![図 4](/posts/greens-function-notes/fig_4.png)

ここで $g^r_2=\tilde G_2$ とおくと、方程式は次のように書ける

$$
\begin{cases}G_{11}=g_1+g_1\,t\,G_{21}\\ G_{21}=\tilde G_2\,t^*G_{11}\end{cases}
$$

ところが $t\to0$ のとき、**$\tilde G_2$ は有効サイト $\tilde2$ がサイト 1 から孤立したときの GF** であり、したがって $\tilde G_2=G_{11}$、よって

$$
g_1|t|^2G_{11}^2-G_{11}+g_1=0.
$$

$$
\begin{pmatrix}G^r_{11}&G^r_{12}&G^r_{13}&\cdots\\G^r_{21}&G^r_{22}&G^r_{23}&\cdots\\G^r_{31}&G^r_{32}&G^r_{33}&\cdots\\\vdots&&&\ddots\end{pmatrix}
$$

$t\to0$（1 と $\tilde2$ の間）：サイト 1 は孤立し、$G^r_{1i}=0$（$i\ne1$）；したがって残りの $G^r_{\tilde2\tilde2}$ は半無限鎖の端になる $\to$ $\tilde G^r_2\to G^r_{11}$（undressed）。

$\to$ 解

$$
G_{11}=\frac1{2g_1|t|^2}\Big(1\pm\sqrt{1-4|t|^2g_1^2}\Big).
$$

$g_1=\dfrac1{\omega-\varepsilon_0+i\eta}$ を代入すると

$$
G_{11}=\frac{\omega-\varepsilon_0+i\eta}{2|t|^2}\Big[1\pm\sqrt{1-\frac{4|t|^2}{(\omega-\varepsilon_0+i\eta)^2}}\Big].
$$

$|\omega|\to\infty$ で 0 に近づくべきなので、“$-$” 符号をとる：

>
> $$G_{11}=\frac{\omega-\varepsilon_0+i\eta}{2|t|^2}\Big[1-\sqrt{1-\frac{4|t|^2}{(\omega-\varepsilon_0+i\eta)^2}}\Big]$$
>

$G_{11}$ は実は**表面グリーン関数**（surface GF）である。

$\mathrm{Im}\,G$ と $\mathrm{Re}\,G$ は**ヒルベルト変換**（Hilbert Transform）で結ばれている：

$$
g(y)=\frac1\pi\,\mathrm{P.V.}\int_{-\infty}^{+\infty}\frac{f(x)\,dx}{x-y}.
$$

端の状態密度（edge DOS）が得られる：

$$
\rho_1(\omega)=-\frac1\pi\,\mathrm{Im}\,G_{11}(\omega)=\frac1{\pi|t|}\sqrt{1-\Big(\frac{\omega-\varepsilon_0}{2|t|}\Big)^2}\ \theta\big(2|t|-|\omega-\varepsilon_0|\big).
$$

よって

![図 5](/posts/greens-function-notes/fig_5.png)

バンド幅は $4|t|$。

## 7　無限線形鎖

同様に、無限鎖は次のようにみなせる

![図 6](/posts/greens-function-notes/fig_6.png)

すると、やはり一般の 2 サイトの EOM（スペクトル領域）の方程式

$$
\begin{pmatrix}G^r_{11}\\G^r_{21}\end{pmatrix}=\begin{pmatrix}g^r_1+g^r_1t^*G^r_{21}\\ g^r_2\,t\,G^r_{11}\end{pmatrix}
$$

$g^r_1,g^r_2$ は $t$、$t^*$ をオフにしたときの結果、すなわち

![図 7](/posts/greens-function-notes/fig_7.png)

したがって $g^r_1=g^r_2=G^r_{11}(\text{semi-infinite})\equiv\tilde G_1$ となり、

$$
G_{11}=\frac{\tilde G_1}{1-\tilde G_1^2|t|^2}.
$$

次のように分けることもできる

![図 8](/posts/greens-function-notes/fig_8.png)

3 サイトの一般の EOM 方程式で計算すると：

$$
G_0=\frac{g_0}{1-2|t|^2g_0\tilde G_1},\qquad g_0\ \text{すなわち}\ g_1\ \text{単独（isolated）}\ \to\frac1{\omega-\varepsilon_0+i\eta}.
$$

**両者は一致し、結果は一意である。**

よって

$$
G_0=\frac{-i}{2|t|}\,\frac1{\sqrt{1-\Big(\dfrac{\omega-\varepsilon_0+i\eta}{2|t|}\Big)^2}}
$$

虚部をとる $\to$ LDOS：

![図 9](/posts/greens-function-notes/fig_9.png)

スパイク $\to$ 低次元周期系：**ファン・ホーフ特異点**（van-Hove singularity）。

## 8　3 サイト模型と表面–バルク再帰的グリーン関数法

![図 10](/posts/greens-function-notes/fig_10.png)

以下では簡単のため “$r$” を省略する（遅延）。

$$
g_i\,(\text{undressed})=\frac1{\omega-\varepsilon_0+i\eta}.
$$

**サイト 1**：

$$
G_{11}=g_1+g_1\,t\,G_{21},
$$

$G_{ij}$：“$i$ から $j$ へ”：

$$
G_{21}=g_2\,t^*G_{11}+g_2\,t\,G_{31},\qquad G_{31}=g_3\,t^*G_{21}.
$$

![図 11](/posts/greens-function-notes/fig_11.png)

これより

$$
G_{11}=\cfrac{g_1}{1-\cfrac{g_1t\,g_2t^*}{1-g_2t\,g_3t^*}}.
$$

**サイト 2**：

$$
G_{22}=g_2+g_2\,t^*\underbrace{G_{12}}_{g_1tG_{22}}+g_2\,t\underbrace{G_{32}}_{g_3t^*G_{22}} \qquad(\text{{$2\to2$,\ $2\to2$}})
$$

無限和と同様に：

![図 12](/posts/greens-function-notes/fig_12.png)

しかし $G_{12}$、$G_{32}$ はすでに GF であり、$1\to2$、$3\to2$ のすべての過程がすでに取り込まれているので、解は

$$
G_{22}=\frac{g_2}{1-g_2t^*g_1t-g_2t\,g_3t^*}.
$$

**つまり最初の一歩でどこへホップするかで分類する：$2\to2$、$2\to1$、$2\to3$ が完全系をなす；2 回目のホッピングまで考える必要はなく、考えると二重に数えてしまう。**

**サイト 3**：

$$
G_{33}=g_3+g_3\,t^*G_{23}.
$$

添字を入れ替えて、サイト 1 の結果を使える：$1\to3$、$3\to1$、$t\to t^*$：

$$
G_{33}=\cfrac{g_3}{1-\cfrac{g_3t^*g_2t}{1-g_2t^*g_1t}}
$$

**ここから、無限級数の和（summation）に似ていることがわかる。**

## 9　再帰的グリーン関数

## A. 表面グリーン関数のデシメーション

![図 13](/posts/greens-function-notes/fig_13.png)

$$
\begin{cases}G_{11}=g_1+g_1\,t\,G_{21}\\ G_{21}=g_2\,t\,G_{31}+g_2\,t^*G_{11}\end{cases}
$$

$$
(1-g_1t\,g_2t^*)\,G_{11}=g_1+g_1t\,g_2t\,G_{31}\qquad(\text{非対角の }G_{21}\text{ を消去})
$$

![図 14](/posts/greens-function-notes/fig_14.png)

$$
\begin{aligned} G_{21}&=g_2\,t\,G_{31}+g_2\,t^*G_{11},\\ G_{31}&=g_3\,t\,G_{41}+g_3\,t^*G_{21},\\ &\ \,\cdots \end{aligned}
$$

一般に：

$$
\begin{aligned} G_{n-1,1}&=g_{n-1}\,t\,G_{n,1}+g_{n-1}\,t^*G_{n-2,1},\\ G_{n1}&=g_n\,t\,G_{n+1,1}+g_n\,t^*G_{n-1,1},\\ G_{n+1,1}&=g_{n+1}\,t\,G_{n+2,1}+g_{n+1}\,t^*G_{n,1}. \end{aligned}
$$

再帰的な表式：

>
> $$G_{n1}=\frac{g_nt\,g_{n+1}t\,G_{n+2,1}+g_nt^*g_{n-1}t^*G_{n-2,1}}{1-g_nt\,g_{n+1}t^*-g_nt^*g_{n-1}t}$$
>

**$G_{n1}$ の非対角項に対する漸化式が得られた**；境界条件は

$$
G_{11}=\frac{g_1+g_1t\,g_2t\,G_{31}}{1-g_1t\,g_2t^*}.
$$

新しい変数で書き直すと：

$$
\alpha_1=t\,g\,t,\qquad \beta_1=t^*g\,t^*,\qquad \tilde\varepsilon_1=\varepsilon+t\,g\,t^*,\qquad \varepsilon_1=\tilde\varepsilon_1+t^*g\,t.
$$

漸化関係：

$$
(\omega-\varepsilon_1+i\eta)\,G_{n1}=\alpha_1G_{n+2,1}+\beta_1G_{n-2,1},\qquad \alpha_1=\beta_1^*.
$$

**元の関係式と比べてみよう：**

$$
\begin{aligned} G_{n1}&=g\,t^*G_{n-1,1}+g\,t\,G_{n+1,1}\\ \to\ (\omega-\varepsilon_0+i\eta)\,G_{n1}&=t^*G_{n-1,1}+t\,G_{n+1,1}. \end{aligned}
$$

$\alpha_0=\beta_0^*=t$ とおくと

$$
(\omega-\varepsilon_0+i\eta)\,G_{n1}=\beta_0G_{n-1,1}+\alpha_0G_{n+1,1}.
$$

スケールが $\tfrac12$ に縮んだことがわかる。

関係式のパラメータ：$\varepsilon_i$、$\alpha_i$、$\beta_i$、$g_i$（**undressed**）。反復関係：

>
> $$\begin{aligned} \alpha_x&=\alpha_{x-1}\,g_{x-1}\,\alpha_{x-1},\\ \beta_x&=\beta_{x-1}\,g_{x-1}\,\beta_{x-1},\\ \varepsilon_x^S&=\varepsilon_{x-1}+\alpha_{x-1}\,g_{x-1}\,\beta_{x-1},\\ \varepsilon_x&=\varepsilon_x^S+\beta_{x-1}\,g_{x-1}\,\alpha_{x-1}. \end{aligned}$$
>

スケール変換を繰り返し選び続ける $\to$ くりこみ（Renormalization）。

## 参考文献

1. M. M. Odashima, B. G. Prado, E. Vernek. Pedagogical introduction to equilibrium Green's functions: condensed matter examples with numerical implementations. *Rev. Bras. Ensino Fís.* **39**, e1303 (2017).
