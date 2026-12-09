---
title: "😳量子多体ノート(2)｜グリーン関数で多体系を解く"
date: 2022-03-10T22:36:51+08:00
draft: false
math: true
tags: ["Many-Body Physics", "Green's Function", "Condensed Matter", "Handwritten Notes"]
categories: ["Physics Notes"]
---

前回の内容に続いて、グリーン関数を使っていくつかの具体例を解いてみよう。

<!--more-->

[量子多体ノート(1)｜線形応答とグリーン関数]({{< relref "/posts/Many-Body-Note-1.md" >}})

適切に選んだグリーン関数には、系のすべての平衡状態および励起状態の情報が含まれている。今回のノートでは、相互作用のない（non-interacting）系や少数体（few-body）の系をいくつか紹介し、グリーン関数を厳密に求めて系のさまざまな性質を計算する。

具体的には、グリーン関数の EOM（Equation of Motion、運動方程式）を立て、さらにスペクトル定理（Spectral Theorem）で各種の期待値を決めることで、最終的に系のグリーン関数を確定させる。そしてその解析的性質から励起状態の性質を調べることができる。

それではノートをどうぞ～

**手書き原稿（PDF）：**[manybody_02_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/manybody_02/manybody_02_handwritten.pdf)

**LaTeX 組版版（PDF）：**[manybody_02_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/manybody_02/manybody_02_latex.pdf)

> 原文は知乎（中国語）に掲載：<https://zhuanlan.zhihu.com/p/479000294>

---

## 1　定数 $D$ はスペクトル密度の対角項に由来する

$S^{(\varepsilon)}_{AB}(E)$ を対角部分と非対角部分に分解する：

$$
S^{(\varepsilon)}_{AB}(E)=\underbrace{\widehat S^{(\varepsilon)}_{AB}(E)}_{\text{非対角}}
+\underbrace{\hbar(1-\varepsilon)D\,\delta(E)}_{\text{対角}},
$$

$\delta(E)$ は $\delta\big(E-(E_n-E_m)\big)$ のうち $E_n=E_m$ の項に由来する。

$$
\widehat S^{(\varepsilon)}_{AB}(E)=\frac{\hbar}{\Xi}\sum_{n,m}^{E_n\neq E_m}\langle E_n|B|E_m\rangle\langle E_m|A|E_n\rangle\,e^{-\beta E_n}
\big(e^{\beta E}-\varepsilon\big)\,\delta\big[E-(E_n-E_m)\big],
$$

**$\varepsilon=+1$ のとき、$E=0$ は $e^{\beta E}-\varepsilon=0$ に対応することがわかる**。このとき ($E_n\neq E_m$) という条件は余分になる！ したがって $S^{(+)}_{AB}(E)$ には $\delta(E)$ 成分がない。

$$
D=\frac1\Xi\sum_{n,m}^{E_n=E_m}\langle E_n|B|E_m\rangle\langle E_m|A|E_n\rangle\,e^{-\beta E_n}.
$$

相関関数には $E_n=E_m$ と $E_n\neq E_m$ の2つの部分がある：

$$
\langle B(t')A(t)\rangle=\frac1\Xi\sum_{n,m}\langle E_n|B|E_m\rangle\langle E_m|A|E_n\rangle\,e^{-\beta E_n}\,e^{-\frac i\hbar(E_n-E_m)(t-t')}.
$$

したがって ($\varepsilon=+1$) の交換子スペクトル密度では $\langle B(t')A(t)\rangle$ を完全には復元できない。$D$ が $S^{(+)}_{AB}$ に反映されないからである。

$$
\begin{aligned}
\langle B(t')A(t)\rangle&=D+\frac1\hbar\int_{-\infty}^{+\infty}\!dE\,\frac{\widehat S^{(\varepsilon)}_{AB}(E)}{e^{\beta E}-\varepsilon}\exp\Big(-\frac i\hbar E(t-t')\Big),\\
\langle A(t)B(t')\rangle&=D+\frac1\hbar\int_{-\infty}^{+\infty}\!dE\,\frac{\widehat S^{(\varepsilon)}_{AB}(E)\,e^{\beta E}}{e^{\beta E}-\varepsilon}\exp\Big(-\frac i\hbar E(t-t')\Big).
\end{aligned}
$$

**グリーン関数.**

$$
G^{(\varepsilon)}_{AB}(E)=\int_{-\infty}^{+\infty}\!dE'\,\frac{S^{(\varepsilon)}_{AB}(E')}{E-E'},
$$

$$
\begin{aligned}
G^{(-)}_{AB}(E)&=\frac\hbar\Xi\sum_{n,m}\langle E_n|B|E_m\rangle\langle E_m|A|E_n\rangle\,e^{-\beta E_n}\,\frac{e^{\beta(E_n-E_m)}+1}{E-(E_n-E_m)},\\
G^{(+)}_{AB}(E)&=\frac\hbar\Xi\sum_{n,m}^{E_n\neq E_m}\langle E_n|B|E_m\rangle\langle E_m|A|E_n\rangle\,e^{-\beta E_n}\,\frac{e^{\beta(E_n-E_m)}-1}{E-(E_n-E_m)}.
\end{aligned}
$$

$G^{(+)}$ における $E_n\neq E_m$ は分子 $e^{\beta(E_n-E_m)}-1$ に由来する：$E_n=E_m$ のときこれは 0 になる。

ここから次が導ける

> **【$E\to0$ の極限】**
> 
> $$\lim_{E\to0}E\,G^{(\varepsilon)}_{AB}(E)=(1-\varepsilon)\hbar D$$
>
> これは $D$ を計算するのに使える方法を与える。
>

いくつかの性質：

- $G^{(+)}_{AB}(E)$ は原点で発散しない；

- $G^{(-)}_{AB}(E)$ は $E=0$ に1位の極をもち、留数は $2\hbar D$（$D\neq0$）である。

## 2　$G_{AB}$ と $S_{AB}$ の厳密な表式（Exact Expressions）

## 2.1　$G_{AB}$ の高エネルギーでの振る舞いは？

次の関係がある：

$$
\begin{aligned}
\langle\!\langle A(t);B(t')\rangle\!\rangle^{\mathrm{ret}}&=-i\theta(t-t')\langle [A(t),B(t')]_{-\varepsilon}\rangle\\
&=+i\varepsilon\,\theta(t-t')\langle [B(t'),A(t)]_{-\varepsilon}\rangle\\
&=\varepsilon\,\langle\!\langle B(t');A(t)\rangle\!\rangle^{\mathrm{adv}}.
\end{aligned}
$$

二時間グリーン関数を FT すると、スペクトル表示では

$$
G^{\mathrm{ret}}_{AB}(E)=\varepsilon\,G^{\mathrm{adv}}_{BA}(-E).
$$

**$G^{\mathrm{ret}/\mathrm{adv}}_{AB}(E)$ は複素 $E$ 平面の半分でしか定義されていないので、この式は $E\in\mathbb R$ のときにのみ有効である。**

一方、2つのグリーン関数は解析接続によって $G_{AB}$ にまとめられることがわかっているので、

$$
G_{AB}(E)=\varepsilon\,G_{BA}(-E),
$$

**これは複素 $E$ 平面上の任意の点で成り立つ。**

![図 1](/posts/many-body-note-2/fig_1.png)

さらに次の関係もある：

$$
\big(G^{\mathrm{ret},\mathrm{adv}}_{AB}(t,t')\big)^*=\varepsilon\,G^{\mathrm{ret},\mathrm{adv}}_{A^\dagger B^\dagger}(t,t'),
$$

$\hat A,\hat B$ がエルミートのときは $A=A^\dagger$、$B=B^\dagger$ である。

グリーン関数の EOM のスペクトル表示を用いる：

$$
E\langle\!\langle A;B\rangle\!\rangle^\alpha_E=\hbar\langle [A,B]_{-\varepsilon}\rangle+\langle\!\langle [A,\mathcal H]_-;B\rangle\!\rangle^\alpha_E
\ \Longrightarrow\
E\langle\!\langle A;B\rangle\!\rangle^\alpha_E-\hbar\langle [A,B]_{-\varepsilon}\rangle=\langle\!\langle [A,\mathcal H]_-;B\rangle\!\rangle^\alpha_E .
$$

積分する：

$$
\int_{-\infty}^{+\infty}\!dE\,\Big\{E\langle\!\langle A;B\rangle\!\rangle^{\mathrm{ret}}_E-\hbar\langle [A,B]_{-\varepsilon}\rangle\Big\}
=\int_{-\infty}^{+\infty}\!dE\,\langle\!\langle [A,\mathcal H]_-;B\rangle\!\rangle^{\mathrm{ret}}_E \quad\text{（展開）}.
$$

$$
\begin{aligned}
\text{RHS}&=\int_{-\infty}^{+\infty}\!dE\,(-i)\int_0^\infty\!dt\,\langle [[A,\mathcal H]_-(t),B(0)]_{-\varepsilon}\rangle\,e^{\frac i\hbar Et}\\
&=\hbar\int_0^\infty\!dt\,\langle [\dot A(t),B(0)]_{-\varepsilon}\rangle\int_{-\infty}^{+\infty}\!dE\,e^{\frac i\hbar Et}\\
&=2\pi\hbar^2\int_0^\infty\!dt\,\langle [\dot A(t),B(0)]_{-\varepsilon}\rangle\,\delta(t).
\end{aligned}
$$

$\int_0^\infty dx\,f(x)\delta(x)=\tfrac12f(0)$ より

$$
\int_{-\infty}^{+\infty}\!dE\,\Big\{E\,G^{\mathrm{ret}}_{AB}(E)-\hbar\langle [A,B]_{-\varepsilon}\rangle\Big\}=\pi\hbar^2\langle [\dot A(0),B(0)]_{-\varepsilon}\rangle.
$$

同様に

$$
\begin{aligned}
\int_{-\infty}^{+\infty}\!dE\,\Big\{E\,G^{\mathrm{adv}}_{AB}(E)-\hbar\langle [A,B]_{-\varepsilon}\rangle\Big\}&=-\pi\hbar^2\langle [\dot A(0),B(0)]_{-\varepsilon}\rangle,\qquad(3.174)\\
\int_{-\infty}^{+\infty}\!dE\,\Big\{E\,G^{c}_{AB}(E)-\hbar\langle [A,B]_{-\varepsilon}\rangle\Big\}&=\pi\hbar^2\big\{\langle \dot A(0)B(0)\rangle+\varepsilon\langle B(0)\dot A(0)\rangle\big\}.\qquad(3.175)
\end{aligned}
$$

<strong>重要な点：</strong>右辺（RHS）は観測量の積の期待値であり有限なので、左辺（LHS）は収束しなければならない！

$$
\lim_{E\to\infty}G^\alpha_{AB}(E)\approx\frac\hbar E\langle [A,B]_{-\varepsilon}\rangle,
$$

すなわち、高エネルギーではグリーン関数は $\sim\frac1E$ の形で収束する。

> **【まとめ】**
>
> 高エネルギー（$E\to\infty$）では $G^\alpha_{AB}(E)\sim\dfrac1E$ である。

具体的には、磁化率 $\chi_{ij}^{\alpha\beta}(E)$、電気伝導度 $\sigma^{\alpha\beta}(E)$、誘電関数 $\epsilon(\vec q,E)$ の形に見てとれる。

## 2.2　では $S_{AB}$ は？——役に立つ総和則（sum rule）をいくつか

$S_{AB}$ の定義式から出発する

$$
S_{AB}(t,t')=\frac1{2\pi}\langle [A(t),B(t')]_{-\varepsilon}\rangle,
$$

$$
\begin{aligned}
(i\hbar\partial_t)^n\big(2\pi S_{AB}(t,t')\big)&=(i\hbar\partial_t)^n\langle [A(t),B(t')]_{-\varepsilon}\rangle\\
&=\Big(i\hbar\frac{\partial}{\partial t}\Big)^n\frac1\hbar\int_{-\infty}^{+\infty}\!dE\,S_{AB}(E)\,e^{-\frac i\hbar E(t-t')}\\
&=\frac1\hbar\int_{-\infty}^{+\infty}\!dE\,S_{AB}(E)\,E^n\,e^{-\frac i\hbar E(t-t')}.
\end{aligned}
$$

FT の形を使うと、微分が代数的な操作に変わる。$t=t'$ とおくと**スペクトルモーメント**（spectral moment）が得られる

> **【スペクトルモーメント（Spectral moment）】**
> 
> $$M^{(n)}_{AB}=\frac1\hbar\int_{-\infty}^{+\infty}\!dE\,S_{AB}(E)\,E^n .$$
>
> ハイゼンベルク方程式を用いると、
> 
> $$M^{(n)}_{AB}=\Big\langle\Big[\underbrace{[\cdots[A,\mathcal H]_-,\mathcal H]_-\cdots,\mathcal H]_-}_{n-p},\ \underbrace{[\mathcal H,\cdots[\mathcal H,B]_-\cdots]_-}_{p}\Big]_{-\varepsilon}\Big\rangle .$$
>

**この式は $S_{AB}(E)$ を含まないので、ここから $S_{AB}(E)$ を求めることができる。**

## 2.3　グリーン関数の厳密な計算（Exact Calculation）

$G_{AB}(E)\xrightarrow{E\to\infty}\frac1E$ とスペクトルモーメント $M^{(n)}_{AB}$ を利用する。

高エネルギー展開（High-energy expansion）によってグリーン関数の具体的な表式が得られる（$G_{AB}(E)\to\frac1E$ なので、**$E\to\infty$ で考えるほうが自然である**）：

$$
\begin{aligned}
G_{AB}(E)&=\int_{-\infty}^{+\infty}\!dE'\,\frac{S_{AB}(E')}{E-E'}=\frac1E\int_{-\infty}^{+\infty}\!dE'\,\frac{S_{AB}(E')}{1-E'/E}\quad\text{（{展開}）}\\
&=\frac1E\sum_{n=0}^\infty\int_{-\infty}^{+\infty}\!dE'\,S_{AB}(E')\Big(\frac{E'}{E}\Big)^n\\
&=\hbar\sum_{n=0}^\infty\frac{M^{(n)}_{AB}}{E^{n+1}} \qquad\text{（$G_{AB}$ と $M_{AB}$ の関係）}.
\end{aligned}
$$

$E\to\infty$ での0次近似は $G_{AB}(E)\approx\frac\hbar E M^{(0)}_{AB}=\frac\hbar E\langle [A,B]_{-\varepsilon}\rangle$、すなわち

$$
\lim_{E\to\infty}G^\alpha_{AB}(E)\approx\frac\hbar E\langle [A,B]_{-\varepsilon}\rangle,
$$

**先に導いた極限と一致する。**

## 3　Kramers–Kronig の関係式

![図 2](/posts/many-body-note-2/fig_2.png)

**これはグリーン関数の実部と虚部の間にある種のつながりがあることを示している！**

次を考える

$$
I_c(E)=\oint d\bar E\,\frac{G^{\mathrm{ret}}_{AB}(\bar E)}{E-\bar E-i0^+}.
$$

被積分関数は $\bar E=E-i0^+$ に極をもつ（下半平面）。 **$G^{\mathrm{ret}}_{AB}(\bar E)$ は $\bar E$ の上半平面で解析的なので $\Rightarrow I_c(E)=0$**（$E\in\mathbb R$）。

![図 3](/posts/many-body-note-2/fig_3.png)

積分路の $R\to\infty$ とすると

$$
\begin{aligned}
0&=\int_{-\infty}^{+\infty}\!d\bar E\,\frac{G^{\mathrm{ret}}_{AB}(\bar E)}{E-\bar E-i0^+}
=\mathcal P\int_{-\infty}^{+\infty}\!d\bar E\,\frac{G^{\mathrm{ret}}_{AB}(\bar E)}{E-\bar E}+i\pi\,G^{\mathrm{ret}}_{AB}(E).
\end{aligned}
$$

したがって

$$
G^{\mathrm{ret}}_{AB}(E)=\frac{i}{\pi}\,\mathcal P\int_{-\infty}^{+\infty}\!d\bar E\,\frac{G^{\mathrm{ret}}_{AB}(\bar E)}{E-\bar E},\qquad
\text{同様に}\quad
G^{\mathrm{adv}}_{AB}(E)=-\frac{i}{\pi}\,\mathcal P\int_{-\infty}^{+\infty}\!d\bar E\,\frac{G^{\mathrm{adv}}_{AB}(\bar E)}{E-\bar E}.
$$

**これは実部と虚部を結びつける。両辺の Im あるいは Re をとると次が得られる**

> **【Kramers–Kronig の関係式】**
> 
> $$\mathrm{Re}\,G^{\mathrm{ret}/\mathrm{adv}}_{AB}(E)=\mp\frac1\pi\,\mathcal P\int_{-\infty}^{+\infty}\!d\bar E\,\frac{\mathrm{Im}\,G^{\mathrm{ret}/\mathrm{adv}}_{AB}(\bar E)}{E-\bar E},$$
> 
> $$\mathrm{Im}\,G^{\mathrm{ret}/\mathrm{adv}}_{AB}(E)=\pm\frac1\pi\,\mathcal P\int_{-\infty}^{+\infty}\!d\bar E\,\frac{\mathrm{Re}\,G^{\mathrm{ret}/\mathrm{adv}}_{AB}(\bar E)}{E-\bar E}.$$
>

$S_{AB}(E)\in\mathbb R$ とみなせば

$$
\mathrm{Re}\,G^{\mathrm{ret}}_{AB}(E)=\mathrm{Re}\,G^{\mathrm{adv}}_{AB}(E)=\mathcal P\int_{-\infty}^{+\infty}\!d\bar E\,\frac{S_{AB}(\bar E)}{E-\bar E},\qquad
\mathrm{Im}\,G^{\mathrm{ret}}_{AB}(E)=-\mathrm{Im}\,G^{\mathrm{adv}}_{AB}(E)=-\pi S_{AB}(E).
$$

因果グリーン関数とのつながりもある：

$$
\mathrm{Im}\,G^{c}_{AB}(E)=-\pi S_{AB}(E)\,\frac{e^{\beta E}+\varepsilon}{e^{\beta E}-\varepsilon},\qquad
\mathrm{Re}\,G^{c}_{AB}(E)=\mathrm{Re}\,G^{\mathrm{ret},\mathrm{adv}}_{AB}(E).
$$

**これで異なるグリーン関数どうしを変換する方法が得られた。それぞれのグリーン関数に利点がある：** $G^{\mathrm{ret}/\mathrm{adv}}_{AB}\to$ EoM の方法；$G^{c}_{AB}\to$ ダイアグラムの技法（diagram technique）。

## 4　最初の応用

抽象的なグリーン関数の理論をいくつかの簡単な模型（simple model）に適用し、従来の方法と比較する。

## 4.1　相互作用のない Bloch 電子

Bloch 電子：

$$
\mathcal H_0=H_0-\mu\hat N,\qquad H_0=\sum_{\vec k\sigma}\varepsilon(\vec k)\,a^\dagger_{\vec k\sigma}a_{\vec k\sigma},\qquad
\hat N=\sum_{\vec k\sigma}a^\dagger_{\vec k\sigma}a_{\vec k\sigma}.
$$

重要なグリーン関数（一電子グリーン関数、one-electron GF）：

$$
G^\alpha_{\vec k\sigma}(E)=\langle\!\langle a_{\vec k\sigma};a^\dagger_{\vec k\sigma}\rangle\!\rangle^\alpha_E,\qquad \alpha=\mathrm{ret}/\mathrm{adv}/c,\qquad {\varepsilon=-\ \text{フェルミオン}}.
$$

**グリーン関数の EOM：**

$$
E\,G^\alpha_{\vec k\sigma}(E)=\hbar\langle [a_{\vec k\sigma},a^\dagger_{\vec k\sigma}]_+\rangle+\langle\!\langle [a_{\vec k\sigma},\mathcal H_0]_-;a^\dagger_{\vec k\sigma}\rangle\!\rangle^\alpha .
$$

フェルミオンの反交換関係 $[a_{\vec k\sigma},a^\dagger_{\vec k'\sigma'}]_+=\delta_{\vec k\vec k'}\delta_{\sigma\sigma'}$ を用いると、

$$
[a_{\vec k\sigma},\mathcal H_0]_-=\sum_{\vec k'\sigma'}\big(\varepsilon(\vec k')-\mu\big)[a_{\vec k\sigma},a^\dagger_{\vec k'\sigma'}a_{\vec k'\sigma'}]_-=\big(\varepsilon(\vec k)-\mu\big)a_{\vec k\sigma},
$$

したがって

$$
E\,G^\alpha_{\vec k\sigma}(E)=\hbar+\big(\varepsilon(\vec k)-\mu\big)G^\alpha_{\vec k\sigma}(E)\qquad\text{（移項する）}.
$$

さらに境界条件を考慮すると

> **【自由 Bloch 電子のグリーン関数】**
> 
> $$G^{\mathrm{ret},\mathrm{adv}}_{\vec k\sigma}(E)=\frac{\hbar}{E-(\varepsilon(\vec k)-\mu)\pm i0^+},\qquad G_{\vec k\sigma}(E)=\frac{\hbar}{E-(\varepsilon(\vec k)-\mu)}\ \ \text{(combined GF)},$$
> 
> $$S_{\vec k\sigma}(E)=\hbar\,\delta\big(E-(\varepsilon(\vec k)-\mu)\big)\quad\text{(one-}e^-\text{ spectral density)}.$$
>

**$\pm i0^+$：$(t-t')$ を変数にとり直すと、境界条件と合っていることがわかる。**

**対応する時間依存グリーン関数を書き下して、境界条件を確かめよう：**

$$
\begin{aligned}
G^{\mathrm{ret}}_{\vec k\sigma}(t-t')&=\frac1{2\pi\hbar}\int_{-\infty}^{+\infty}\!dE\,e^{-\frac i\hbar E(t-t')}\,G^{\mathrm{ret}}_{\vec k\sigma}(E)
=\frac1{2\pi\hbar}\int_{-\infty}^{+\infty}\!dE\,e^{-\frac i\hbar E(t-t')}\,\frac{\hbar}{E-(\varepsilon(\vec k)-\mu)+i0^+}.
\end{aligned}
$$

$\bar E=E-(\varepsilon(\vec k)-\mu)$ と変数変換すると：

$$
\begin{aligned}
G^{\mathrm{ret}}_{\vec k\sigma}(t-t')&=e^{-\frac i\hbar(\varepsilon(\vec k)-\mu)(t-t')}\cdot\frac1{2\pi}\int_{-\infty}^{+\infty}\!d\bar E\,\frac{e^{-\frac i\hbar\bar E(t-t')}}{\bar E+i0^+}
=-i\theta(t-t')\,e^{-\frac i\hbar(\varepsilon(\vec k)-\mu)(t-t')}.
\end{aligned}
$$

同様に

$$
G^{\mathrm{adv}}_{\vec k\sigma}(t-t')=i\theta(t'-t)\,e^{-\frac i\hbar(\varepsilon(\vec k)-\mu)(t-t')}.
$$

時間依存版のグリーン関数は時間 $(t-t')$ とともに振動する形をしており、その振動数が対応する励起エネルギーであることがわかる（実数なので減衰はない）。 **相互作用系では減衰因子（damping factor）が現れうる $\Rightarrow$ 有限の寿命をもつ準粒子（QP）。**

## 4.2　因果グリーン関数（Causal GF）

因果グリーン関数の境界条件は

$$
G^c_{AB}(t,t')=\begin{cases}-i\langle A(t-t')B(0)\rangle, & t>t',\\ -i\varepsilon\langle B(0)A(t-t')\rangle, & t< t'.\end{cases}
$$

いまは $A=a_{\vec k\sigma}$、$B=a^\dagger_{\vec k\sigma}$ なので、境界条件は

$$
G^c_{\vec k\sigma}(t-t'=0^+)=-i\big(1-\langle n_{\vec k\sigma}\rangle\big),\qquad G^c_{\vec k\sigma}(t-t'=-0^+)=i\langle n_{\vec k\sigma}\rangle.
$$

したがってスペクトル表示でのグリーン関数の EOM から

$$
E\,G^\alpha_{\vec k\sigma}(E)=\hbar+\big(\varepsilon(\vec k)-\mu\big)G^\alpha_{\vec k\sigma}(E)\ \Longrightarrow\ c_1+c_2=\hbar,
$$

**対応する解は次のように書ける**

$$
G^c_{\vec k\sigma}(E)=\frac{c_1}{E-(\varepsilon(\vec k)-\mu)+i0^+}+\frac{c_2}{E-(\varepsilon(\vec k)-\mu)-i0^+},
$$

**FT：**

$$
G^c_{\vec k\sigma}(t-t')=\Big[-i\theta(t-t')\frac{c_1}{\hbar}+i\theta(t'-t)\frac{c_2}{\hbar}\Big]e^{-\frac i\hbar(\varepsilon(\vec k)-\mu)(t-t')}.
$$

境界条件から $c_1=\hbar\big(1-\langle n_{\vec k\sigma}\rangle\big)$、$c_2=\hbar\langle n_{\vec k\sigma}\rangle$ が得られる：

$$
G^c_{\vec k\sigma}(E)=\frac{\hbar\big(1-\langle n_{\vec k\sigma}\rangle\big)}{E-(\varepsilon(\vec k)-\mu)+i0^+}+\frac{\hbar\langle n_{\vec k\sigma}\rangle}{E-(\varepsilon(\vec k)-\mu)-i0^+}.
$$

**retarded / advanced より複雑で、しかも $\langle n_{\vec k\sigma}\rangle$ が未定である。したがって EOM の方法は ret. / adv. グリーン関数に使うほうが便利である。**

時間依存スペクトル密度：

$$
S_{\vec k\sigma}(t-t')=\frac1{2\pi}\exp\Big[-\frac i\hbar\big(\varepsilon(\vec k)-\mu\big)(t-t')\Big].
$$

$\langle n_{\vec k\sigma}\rangle=\langle a^\dagger_{\vec k\sigma}a_{\vec k\sigma}\rangle=\langle B(t')A(t)\rangle\big|_{t'=t}$ は**スペクトル定理**（spectral theorem）から求められる：

$$
\langle B(t')A(t)\rangle=\frac1\hbar\int_{-\infty}^{+\infty}\!dE\,\frac{S^{(\varepsilon)}_{AB}(E)}{e^{\beta E}-\varepsilon}\exp\Big(-\frac i\hbar E(t-t')\Big)+\frac12(1+\varepsilon)D,
$$

$t'=t$ とおくと（$S^{(-)}_{AB}(E)=\hbar\,\delta\big(E-(\varepsilon(\vec k)-\mu)\big)$）：

$$
\langle n_{\vec k\sigma}\rangle=\frac1\hbar\int_{-\infty}^{+\infty}\!dE\,\frac{S^{(-)}_{AB}(E)}{e^{\beta E}+1}=\frac{1}{e^{\beta(\varepsilon(\vec k)-\mu)}+1},
$$

すなわちフェルミ分布である。

全電子数は

$$
N_e=\sum_{\vec k\sigma}\frac1\hbar\int_{-\infty}^{+\infty}\!dE\,S_{\vec k\sigma}(E)\frac{1}{e^{\beta E}+1}=\sum_{\vec k\sigma}\frac1\hbar\int_{-\infty}^{+\infty}\!dE\,f_-(E)\,S_{\vec k\sigma}(E-\mu).
$$

**状態密度（Density of states）：** $\rho_\sigma(E)=\dfrac1{N\hbar}\displaystyle\sum_{\vec k}S_{\vec k\sigma}(E-\mu)$。 Bloch 電子では $\rho_\sigma(E)=\dfrac1N\displaystyle\sum_{\vec k}\delta\big(E-\varepsilon(\vec k)\big)$； 自由電子気体 $\varepsilon(\vec k)=\frac{\hbar^2k^2}{2m}$ では $\rho_\sigma(E)\propto\sqrt E$。

Bloch 電子では $\vec k,\sigma$ をそのままラベルとして用い、$\vec k$ に依存するグリーン関数 $G^\alpha_{\vec k\sigma}(E)$ を得た。 Wannier 表示を考えることもできる

$$
G^\alpha_{ij\sigma}(E)=\langle\!\langle a_{i\sigma};a^\dagger_{j\sigma}\rangle\!\rangle^\alpha_E ,
$$

対応する EOM は $\vec k$ 表示よりも複雑である：

$$
E\,G^\alpha_{ij\sigma}(E)=\hbar\delta_{ij}+\sum_m\big(T_{im}-\mu\delta_{im}\big)G^\alpha_{mj\sigma}(E).
$$

FT を補助に使って解くこともできる：

$$
G^{\mathrm{ret}/\mathrm{adv}}_{ij\sigma}(E)=\frac1N\sum_{\vec k}\frac{\hbar\,e^{i\vec k\cdot(\vec R_i-\vec R_j)}}{E-(\varepsilon(\vec k)-\mu)\pm i0^+}.
$$

## 4.3　2つ目の例：スピン波

**$\Rightarrow$ 相互作用のないボソン**：

$$
H_{\mathrm{SW}}=E_0+\sum_{\vec q}\hbar\omega(\vec q)\,a^\dagger_{\vec q}a_{\vec q}.
$$

対応する重要なグリーン関数は一マグノングリーン関数（one-magnon GF）である：

$$
G^\alpha_{\vec q}(t,t')=\langle\!\langle a_{\vec q}(t);a^\dagger_{\vec q}(t')\rangle\!\rangle^\alpha,\qquad {\varepsilon=+\ \text{ボソンの場合}}.
$$

マグノン数は保存しない $\Rightarrow\mu=0$、$\mathcal H=H$。同様に EOM 中の $[a_{\vec q},H_{\mathrm{SW}}]_-=\hbar\omega(\vec q)a_{\vec q}$ を求めると：

$$
\Rightarrow\ E\,G^\alpha_{\vec q}(E)=\hbar+\hbar\omega(\vec q)\,G^\alpha_{\vec q}(E)
\ \Rightarrow\ G^{\mathrm{ret}/\mathrm{adv}}_{\vec q}(E)=\frac{\hbar}{E-\hbar\omega(\vec q)\pm i0^+}.
$$

スペクトル密度：$S_{\vec q}(E)=\hbar\,\delta\big(E-\hbar\omega(\vec q)\big)$。 同様に時間依存グリーン関数も振動する形をもつ： $G^{\mathrm{ret}}_{\vec q}(t-t')=-i\theta(t-t')\,e^{-i\omega(\vec q)(t-t')}$。

同様にスペクトル定理を用いると、マグノンの占有数密度（magnon occupation density）は

$$
m_{\vec q}=\langle a^\dagger_{\vec q}a_{\vec q}\rangle=\frac{1}{e^{\beta\hbar\omega(\vec q)}-1}+D_{\vec q}.
$$

**ボソンの場合はさらに定数 $D_{\vec q}$ を決める必要があり**、$\lim_{E\to0}E\,G^{(\varepsilon)}_{AB}(E)=(1-\varepsilon)\hbar D$ を用いて求める。 $G_{AB}(E)=\int_{-\infty}^{+\infty}dE'\,\frac{S_{AB}(E')}{E-E'}$ より、**次を求めればよい**

$$
G^{(-)}_{a_{\vec q}a^\dagger_{\vec q}}(E)=\int_{-\infty}^{+\infty}\!dE'\,\frac{S^{(-)}_{a_{\vec q}a^\dagger_{\vec q}}(E')}{E-E'}
=\frac{\hbar\langle [a_{\vec q},a^\dagger_{\vec q}]_+\rangle}{E-\hbar\omega(\vec q)}=\frac{\hbar(1+2m_{\vec q})}{E-\hbar\omega(\vec q)},
$$

$$
\Rightarrow\ 2\hbar D_{\vec q}=\lim_{E\to0}E\,G^{(-)}_{\vec q}(E)=0,
$$

したがって

> **【マグノン占有数】**
> 
> $$m_{\vec q}=\frac{1}{e^{\beta\hbar\omega(\vec q)}-1}.$$
>

## 4.4　3つ目の例：2スピン系

**（相互作用のある系だが、それでも厳密に解ける）**

簡略化したハイゼンベルク模型（Simplified Heisenberg model）：

$$
H=\underbrace{-J\big(S_1^+S_2^-+S_1^-S_2^++2S_1^zS_2^z\big)}_{\text{交換相互作用}}
\ \underbrace{-\,b\big(S_1^z+S_2^z\big)}_{\text{一様な外部 }B\text{ 場}},\qquad b=\frac1\hbar g_J\mu_BB_0 .
$$

スピン $\tfrac12$ では次の簡略化ができる：

$$
\begin{cases}
S_i^\mp S_i^\pm=\dfrac{\hbar^2}{2}\mp\hbar S_i^z,\\[4pt]
S_i^\pm S_i^z=-S_i^zS_i^\pm=\mp\dfrac\hbar2S_i^\pm,\\[4pt]
(S_i^\pm)^2=0,\qquad (S_i^z)^2=\dfrac{\hbar^2}{4}.
\end{cases}
$$

さらに、いくつかの交換子をあらかじめ計算しておく必要がある：

$$
\begin{aligned}
[S_1^-,H]_-&=-J[S_1^-,S_1^+]_-S_2^--2J[S_1^-,S_1^z]_-S_2^z-b[S_1^-,S_1^z]_-\\
&=2\hbar J\big(S_1^zS_2^--S_1^-S_2^z\big)-\hbar bS_1^-,\\
[S_2^-,H]_-&=2\hbar J\big(S_1^-S_2^z-S_1^zS_2^-\big)-\hbar bS_2^-,\\
[S_1^z,H]_-&=-J\big([S_1^z,S_1^+]_-S_2^-+[S_1^z,S_1^-]_-S_2^+\big)\\
&=-\hbar J\big(S_1^+S_2^--S_1^-S_2^+\big)=-[S_2^z,H]_-,\\
[S_1^zS_2^-,H]_-&=[S_1^z,H]_-S_2^-+S_1^z[S_2^-,H]_-\\
&=-\hbar J\big(S_1^+S_2^-S_2^--S_1^-S_2^+S_2^-\big)+2\hbar J\big(S_1^zS_1^-S_2^z-(S_1^z)^2S_2^-\big)-\hbar bS_1^zS_2^-\\
&=\hbar J\Big[S_1^-\Big(\frac{\hbar^2}{2}+\hbar S_2^z\Big)\Big]+2\hbar J\Big(-S_1^-S_2^z\frac\hbar2\Big)-2\hbar J\frac{\hbar^2}{4}S_2^--\hbar bS_1^zS_2^-\\
&=\frac12\hbar^3J\big(S_1^--S_2^-\big)-\hbar bS_1^zS_2^-.
\end{aligned}
$$

（2行目では $(S_2^-)^2=0$；$S_2^+S_2^-=\frac{\hbar^2}2+\hbar S_2^z$；$S_1^zS_1^-=-\frac\hbar2S_1^-$；$(S_1^z)^2=\frac{\hbar^2}4$ を用いた。）

添字 $1\leftrightarrow2$ を入れ替えて：

$$
[S_2^zS_1^-,H]_-=\frac12\hbar^3J\big(S_2^--S_1^-\big)-\hbar bS_2^zS_1^-.
$$

目標：磁性を計算する。例えば $\langle S_1^z\rangle=\langle S_2^z\rangle\equiv\langle S^z\rangle$。対応するグリーン関数は

$$
G^{(+)}_{11}(t,t')=\langle\!\langle S_1^-(t);S_1^+(t')\rangle\!\rangle^{(+)}.
$$

**ただしその EOM はより高次のグリーン関数を含む。それでも閉じた方程式系（a closed system of eqns.）を構成できる。** さらに次も用いる

$$
\begin{aligned}
G^{(+)}_{21}(t,t')&=\langle\!\langle S_2^-(t);S_1^+(t')\rangle\!\rangle^{(+)},\\
\Gamma^{(+)}_{12}(t,t')&=\langle\!\langle (S_1^zS_2^-)(t);S_1^+(t')\rangle\!\rangle^{(+)},\\
\Gamma^{(+)}_{21}(t,t')&=\langle\!\langle (S_2^zS_1^-)(t);S_1^+(t')\rangle\!\rangle^{(+)}.
\end{aligned}
$$

これらのグリーン関数の EOM $\Rightarrow$ 先に計算した交換子が必要になる。さらに非斉次項（inhomogeneities）も必要である：

$$
\langle [S_1^-,S_1^+]_-\rangle=-2\hbar\langle S^z\rangle,\quad
\langle [S_2^-,S_1^+]_-\rangle=0,
$$

$$
\langle [S_1^zS_2^-,S_1^+]_-\rangle=\hbar\langle S_1^+S_2^-\rangle,\quad
\langle [S_2^zS_1^-,S_1^+]_-\rangle=-2\hbar\langle S_2^zS_1^z\rangle.
$$

略記を定義する

$$
\rho_{12}=\langle S_1^+S_2^-\rangle+2\langle S_1^zS_2^z\rangle,\qquad R^{(+)}(E)=\Gamma^{(+)}_{12}(E)-\Gamma^{(+)}_{21}(E).
$$

以下で EOM を導く：$E\langle\!\langle A;B\rangle\!\rangle^\alpha_E=\hbar\langle [A,B]_{-\varepsilon}\rangle+\langle\!\langle [A,\mathcal H]_-;B\rangle\!\rangle^\alpha_E$。$G^{(+)}_{11}(t,t')=\langle\!\langle S_1^-(t);S_1^+(t')\rangle\!\rangle^{(+)}$ に対しては：

$$
E\,G^{(+)}_{11}(E)=\hbar\langle [S_1^-,S_1^+]_{-\varepsilon}\rangle+\langle\!\langle [S_1^-,H]_-;S_1^+\rangle\!\rangle^\alpha_E,\qquad
[S_1^-,H]_-=2\hbar J\big(S_1^zS_2^--S_1^-S_2^z\big)-\hbar bS_1^-,
$$

$$
\begin{aligned}
(E+\hbar b)\,G^{(+)}_{11}(E)&=-2\hbar^2\langle S^z\rangle+2\hbar J\,R^{(+)}(E), \qquad(1)\\
\text{同様に EOM は：}\\
(E+\hbar b)\,G^{(+)}_{21}(E)&=-2\hbar J\,R^{(+)}(E), \qquad(2)\\
(E+\hbar b)\,R^{(+)}(E)&=\hbar^2\rho_{12}+\hbar^3J\big(G^{(+)}_{11}(E)-G^{(+)}_{21}(E)\big). \qquad(3)
\end{aligned}
$$

**これを解くと：**

$$
\begin{aligned}
(1)+(2):&\quad (E+\hbar b)\big(G^{(+)}_{11}(E)+G^{(+)}_{21}(E)\big)=-2\hbar^2\langle S^z\rangle,\\
\big((1)-(2)\big)\text{ を代入 }(3):&\quad G^{(+)}_{11}(E)-G^{(+)}_{21}(E)=\frac{-2\hbar^2\langle S^z\rangle+4\hbar J R^{(+)}(E)}{E+\hbar b}\\
\Rightarrow&\quad \Big(E+\hbar b-\frac{4\hbar^4J^2}{E+\hbar b}\Big)\big(G^{(+)}_{11}(E)-G^{(+)}_{21}(E)\big)=-2\hbar^2\langle S^z\rangle+4\hbar J\frac{\hbar^2\rho_{12}}{E+\hbar b}.
\end{aligned}
$$

具体的に解く前に、**$E_1=-\hbar b$、$E_2=-\hbar b-2J\hbar^2$、$E_3=-\hbar b+2J\hbar^2$ に極があることがわかる。** 整理すると：

$$
\begin{aligned}
G^{(+)}_{11}+G^{(+)}_{21}&=\frac{-2\hbar^2\langle S^z\rangle}{E-E_1},\\
G^{(+)}_{11}-G^{(+)}_{21}&=-\hbar^2\langle S^z\rangle\Big(\frac1{E-E_2}+\frac1{E-E_3}\Big)-\hbar\rho_{12}\Big(\frac1{E-E_2}-\frac1{E-E_3}\Big).
\end{aligned}
$$

こうして $G^{(+)}_{11}$、$G^{(+)}_{21}$ が求まった：

> **【$G^{(+)}_{11}$、$G^{(+)}_{21}$】**
> 
> $$\begin{aligned} G^{(+)}_{11}(E)&=-\frac{\hbar^2\langle S^z\rangle}{E-E_1}-\frac\hbar2\frac{\eta_+}{E-E_2}-\frac\hbar2\frac{\eta_-}{E-E_3},\\ G^{(+)}_{21}(E)&=-\frac{\hbar^2\langle S^z\rangle}{E-E_1}+\frac\hbar2\frac{\eta_+}{E-E_2}+\frac\hbar2\frac{\eta_-}{E-E_3}, \end{aligned}$$
>
> ここで $\eta_\pm\equiv\hbar\langle S^z\rangle\pm\rho_{12}$、$\rho_{12}=\langle S_1^+S_2^-\rangle+2\langle S_1^zS_2^z\rangle$ である。
>

残る高次のグリーン関数 $R^{(+)}(E)$ は (2) から得られる：

$$
R^{(+)}(E)=-\frac{E-E_1}{2\hbar J}G^{(+)}_{21}=\frac{\hbar}{2J}\langle S^z\rangle-\frac1{4J}\Big[\eta_+\Big(1-\frac{2J\hbar^2}{E-E_2}\Big)+\eta_-\Big(1+\frac{2J\hbar^2}{E-E_3}\Big)\Big],
$$

$$
\Rightarrow\ R^{(+)}(E)=\frac{\hbar^2}{2}\frac{\eta_+}{E-E_2}-\frac{\hbar^2}{2}\frac{\eta_-}{E-E_3}.
$$

## 4.5　2スピン系の自発磁化

先に求めた $\lim_{E\to0}E\,G^{(\varepsilon)}_{AB}(E)=(1-\varepsilon)\hbar D$ より、 交換子グリーン関数（$\varepsilon=+$）は $E=0$ に極をもってはならない。**この条件を満たすには：**

1.  **外場があるとき $B_0\neq0\iff b\neq0\iff E_1=-\hbar b\neq0$ なので、明らかに成り立つ；**

2.  **外場がないときは、$\frac1{E-E_1}$ の係数が 0 でなければならない（このとき $E_1=-\hbar b=0$）**。$\Downarrow$ $\langle S^z\rangle=0$ でなければならない（$B_0=0$ のとき）。

> **【結論】**
>
> したがって厳密に自発磁化は存在しない。

このことは、後で $\langle S^z\rangle$ の具体的な表式を計算したときに改めて確かめられる！

## 4.6　スペクトル定理による期待値の計算

グリーン関数にはまだ未定の期待値 $\langle \cdots\rangle$ がいろいろ含まれているが、これらはスペクトル定理で求められる。 $S_{AB}$ と $G_{AB}$ の関係

$$
S_{AB}=\mp\frac1\pi\,\mathrm{Im}\,G^{\mathrm{ret}/\mathrm{adv}}_{AB},\qquad
G_{AB}=\begin{cases}G^{\mathrm{ret}}_{AB}, & \mathrm{Im}\,E>0,\\ G^{\mathrm{adv}}_{AB}, & \mathrm{Im}\,E<0,\end{cases}
$$

とグリーン関数の表式を用いると

$$
\begin{aligned}
S^{(+)}_{11}(E)&=-\hbar^2\langle S^z\rangle\delta(E-E_1)-\frac\hbar2\eta_+\delta(E-E_2)-\frac\hbar2\eta_-\delta(E-E_3),\\
S^{(+)}_{21}(E)&=-\hbar^2\langle S^z\rangle\delta(E-E_1)+\frac\hbar2\eta_+\delta(E-E_2)+\frac\hbar2\eta_-\delta(E-E_3),\\
S^{(+)}_{R}(E)&=\frac{\hbar^2}{2}\eta_+\delta(E-E_2)-\frac{\hbar^2}{2}\eta_-\delta(E-E_3).
\end{aligned}
$$

さらにスペクトル定理を用い、$m_i=\dfrac{1}{e^{\beta E_i}-1}$、$i=1,2,3$ と定義すると

$$
\begin{aligned}
\langle S_1^+S_1^-\rangle&=-\hbar\langle S^z\rangle m_1-\frac12\eta_+m_2-\frac12\eta_-m_3+D_{11},\\
\langle S_1^+S_2^-\rangle&=-\hbar\langle S^z\rangle m_1+\frac12\eta_+m_2+\frac12\eta_-m_3+D_{21},\\
\langle S_1^+S_1^zS_2^-\rangle-\langle S_1^+S_2^zS_1^-\rangle&=\frac\hbar2\eta_+m_2-\frac\hbar2\eta_-m_3+D_R .
\end{aligned}
$$

具体的な表式を得るのに必要なのは $\langle S^z\rangle$、$\eta_\pm$ である。そこで

$$
\begin{cases}
\langle S^z\rangle=-\dfrac\hbar2+\dfrac1\hbar\langle S_1^+S_1^-\rangle,\\[4pt]
\eta_+=-\dfrac2\hbar\big(\langle S_1^+S_1^zS_2^-\rangle-\langle S_1^+S_2^zS_1^-\rangle\big),\\[4pt]
\eta_-=-\eta_++2\hbar\langle S^z\rangle,\\[4pt]
\langle S_1^zS_2^z\rangle=\dfrac14(\eta_+-\eta_-)-\dfrac12\langle S_1^+S_2^-\rangle,
\end{cases}
$$

これらはいずれも先の定義であるか、交換関係から導かれるものである。上のスペクトル定理の3式と合わせると、 残る未定量は定数 $D$ だけであり、非斉次項が決まりさえすれば各種の $\langle \cdots\rangle$ を解くことができる。

**$D$ を求めるには反交換子グリーン関数** $G^{(-)}_{11}$、$G^{(-)}_{21}$、$R^{(-)}$ が必要であり、それらの $E=0$ での留数（residual）を求める（交換子グリーン関数は $D$ の情報を含まないため）。

**それらの EOM を書くために、まずいくつかの反交換子を求める：**

$$
\langle [S_1^-,S_1^+]_+\rangle=\hbar^2,\quad \langle [S_2^-,S_1^+]_+\rangle=2\langle S_1^+S_2^-\rangle,\quad
\langle [S_1^zS_2^-,S_1^+]_+\rangle=0,\quad \langle [S_2^zS_1^-,S_1^+]_+\rangle=\hbar^2\langle S^z\rangle.
$$

**EOM：**

$$
\begin{aligned}
(E+\hbar b)\,G^{(-)}_{11}(E)&=\hbar^3+2\hbar J\,R^{(-)}(E),\\
(E+\hbar b)\,G^{(-)}_{21}(E)&=2\hbar\langle S_1^+S_2^-\rangle-2\hbar J\,R^{(-)}(E),\\
(E+\hbar b)\,R^{(-)}(E)&=-\hbar^3\langle S^z\rangle+\hbar^3J\big(G^{(-)}_{11}(E)-G^{(-)}_{21}(E)\big).
\end{aligned}
$$

**同様に整理すると：**

$$
\begin{aligned}
G^{(-)}_{11}(E)+G^{(-)}_{21}(E)&=\hbar\,\frac{\hbar^2+2\langle S_1^+S_2^-\rangle}{E-E_1},\\
\Big(E+\hbar b-\frac{4\hbar^4J^2}{E+\hbar b}\Big)\big(G^{(-)}_{11}(E)-G^{(-)}_{21}(E)\big)&=\hbar^3-2\hbar\langle S_1^+S_2^-\rangle-4\hbar^4J\frac{\langle S^z\rangle}{E+\hbar b},\\
G^{(-)}_{11}(E)-G^{(-)}_{21}(E)&=\big(\hbar^3-2\hbar\langle S_1^+S_2^-\rangle\big)\frac12\Big(\frac1{E-E_2}+\frac1{E-E_3}\Big)\\
&\quad+\hbar^2\Big(\frac1{E-E_2}-\frac1{E-E_3}\Big)\langle S^z\rangle.
\end{aligned}
$$

**これらを合わせて** $G^{(-)}_{11}$、$G^{(-)}_{21}$、$R^{(-)}$ が得られる：

$$
\begin{aligned}
G^{(-)}_{11}(E)&=\frac\hbar2\big(\hbar^2+2\langle S_1^+S_2^-\rangle\big)\frac1{E-E_1}
+\frac\hbar2\Big(\frac{\hbar^2}2+\hbar\langle S^z\rangle-\langle S_1^+S_2^-\rangle\Big)\frac1{E-E_2}\\
&\quad+\frac\hbar2\Big(\frac{\hbar^2}2-\hbar\langle S^z\rangle-\langle S_1^+S_2^-\rangle\Big)\frac1{E-E_3},\\
G^{(-)}_{21}(E)&=\frac\hbar2\big(\hbar^2+2\langle S_1^+S_2^-\rangle\big)\frac1{E-E_1}
-\frac\hbar2\Big(\frac{\hbar^2}2+\hbar\langle S^z\rangle-\langle S_1^+S_2^-\rangle\Big)\frac1{E-E_2}\\
&\quad-\frac\hbar2\Big(\frac{\hbar^2}2-\hbar\langle S^z\rangle-\langle S_1^+S_2^-\rangle\Big)\frac1{E-E_3},
\end{aligned}
$$

$$
\begin{aligned}
R^{(-)}(E)&=\frac1{2\hbar J}\Big[\hbar\langle S_1^+S_2^-\rangle-\frac{\hbar^3}2
+\frac\hbar2\Big(\frac{\hbar^2}2+\hbar\langle S^z\rangle-\langle S_1^+S_2^-\rangle\Big)\Big(1-\frac{2J\hbar^2}{E-E_2}\Big)\\
&\qquad\qquad+\frac\hbar2\Big(\frac{\hbar^2}2-\hbar\langle S^z\rangle-\langle S_1^+S_2^-\rangle\Big)\Big(1+\frac{2J\hbar^2}{E-E_3}\Big)\Big]\\
\Rightarrow\ R^{(-)}(E)&=-\frac{\hbar^2}2\Big(\frac{\hbar^2}2+\hbar\langle S^z\rangle-\langle S_1^+S_2^-\rangle\Big)\frac1{E-E_2}
+\frac{\hbar^2}2\Big(\frac{\hbar^2}2-\hbar\langle S^z\rangle-\langle S_1^+S_2^-\rangle\Big)\frac1{E-E_3}.
\end{aligned}
$$

グリーン関数の $E\to0$ での漸近的な振る舞い $\lim_{E\to0}E\,G^{(\varepsilon)}_{AB}(E)=(1-\varepsilon)\hbar D$ を用いると、 $\frac1{E-E_1}$ の項の係数 $\frac\hbar2(\hbar^2+2\langle S_1^+S_2^-\rangle)$ だけが $b=0$（$E_1=0$）のとき留数に寄与するので、

> **【定数 $D$】**
> 
> $$D_{11}=D_{21}=\begin{cases}0, & b\neq0,\\[2pt] \dfrac{\hbar^2}4+\dfrac12\langle S_1^+S_2^-\rangle, & b=0,\end{cases}\qquad D_R\equiv0 .$$
>

こうして、すべての同時刻相関関数（equal-time correlation function）が完全に決まる。

## 4.7　$b\neq0$ のときの磁化の振る舞い

以上の議論から

$$
\langle S^z\rangle=-\frac\hbar2\Big(1+m_1+m_3\frac{1+2m_2}{1+m_2+m_3}\Big)^{-1},
$$

**$b$ を代入すると**

> **【2スピン系の磁化】**
> 
> $$\langle S^z\rangle=\frac\hbar2\,\frac{\exp(\beta\hbar b)-\exp(-\beta\hbar b)}{1+\exp(-2\beta\hbar^2J)+\exp(\beta\hbar b)+\exp(-\beta\hbar b)}.$$
>

$B_0\to0^+$ のとき $\langle S^z\rangle\to0$ となる。**したがって先の解析と同じく、自発磁化はない。**

$J\to0$ のとき

$$
\langle S^z\rangle\longrightarrow\frac\hbar2\tanh\Big(\frac12\beta g_J\mu_BB_0\Big),
$$

これは結合のない常磁性そのものである。また

$$
\langle S_1^+S_2^-\rangle\longrightarrow\langle S_1^+\rangle\langle S_2^-\rangle=0,\qquad
\langle S_1^zS_2^z\rangle\longrightarrow\langle S_1^z\rangle\langle S_2^z\rangle=\langle S^z\rangle^2,
$$

$J\to0$ で相関がなくなる。**このことは厳密な表式で確かめられる**：

$$
\begin{aligned}
\langle S_1^+S_2^-\rangle&=\frac{\hbar^2}2\,\frac{1-\exp(-2\beta\hbar^2J)}{1+\exp(-2\beta\hbar^2J)+\exp(-\beta\hbar b)+\exp(\beta\hbar b)},\\
\langle S_1^zS_2^z\rangle&=\frac{\hbar^2}4\,\frac{\exp(\beta\hbar b)+\exp(-\beta\hbar b)-\exp(-2\beta\hbar^2J)-1}{1+\exp(\beta\hbar b)+\exp(-\beta\hbar b)+\exp(-2\beta\hbar^2J)}.
\end{aligned}
$$

## 4.8　$b=0$ のときの磁化の振る舞い

**$b\to0^+$ の極限を使ってはいけない！スペクトル定理から得られる定数 $D$ は、$b=0$ のときと $b\neq0$ のときで異なる（不連続である）からである。**

このとき

$$
\begin{aligned}
\langle S_1^+S_1^-\rangle_0&=\frac{\hbar^2}2=\frac12\rho_{12}(m_3-m_2)+\frac{\hbar^2}4+\frac12\langle S_1^+S_2^-\rangle_0,\\
\langle S_1^+S_2^-\rangle_0&=2\langle S_1^zS_2^z\rangle_0,\qquad \rho_{12}=2\langle S_1^+S_2^-\rangle_0,
\end{aligned}
$$

$$
\Longrightarrow\quad \frac{\hbar^2}4=\langle S_1^+S_2^-\rangle_0\Big(m_3-m_2+\frac12\Big).
$$

このとき $\displaystyle\langle S_1^+S_2^-\rangle_{b\to0^+}=\frac{\hbar^2}2\,\frac{1-\exp(-2\beta\hbar^2J)}{3+\exp(-2\beta\hbar^2J)}$ を用いても成り立つが、それはここで定数 $D$ を考慮しているからである。

## 4.9　定数 $D$ の重要性（別のアプローチ）

先ほどは $\Gamma^{(+)}_{21}(E)$ を用いて $\langle S_1^zS_2^z\rangle$ を求めた。今度は

$$
P^{(+)}_{21}(E)=\langle\!\langle S_2^z;S_1^z\rangle\!\rangle^{(+)}_E
$$

とスペクトル定理を用いる。EOM：

$$
E\,P^{(+)}_{21}(E)=\hbar J\,Q^{(+)}(E),\qquad Q^{(+)}(E)=\langle\!\langle S_1^+S_2^--S_2^+S_1^-;S_1^z\rangle\!\rangle^{(+)}_E .
$$

ひと通り計算して $Q^{(+)}(E)$ の EOM を求めると：

$$
E\,Q^{(+)}(E)=-2\hbar^2\langle S_1^+S_2^-\rangle-2J\hbar^3\big\{P^{(+)}_{11}(E)-P^{(+)}_{21}(E)\big\},\qquad P^{(+)}_{11}=\langle\!\langle S_1^z;S_1^z\rangle\!\rangle^{(+)}.
$$

**$P^{(+)}_{11}$ の EOM：** $E\,P^{(+)}_{11}(E)=-\hbar J\,Q^{(+)}(E)$ より $P^{(+)}_{11}(E)=-P^{(+)}_{21}(E)$。 したがって $P_{21}$、$P_{11}$、$Q$ の EOM を合わせると：

$$
P^{(+)}_{21}=\frac\hbar2\langle S_1^+S_2^-\rangle\Big(\frac1{E+2\hbar^2J}-\frac1{E-2\hbar^2J}\Big).
$$

スペクトル定理より：

$$
\langle S_1^zS_2^z\rangle=-\frac{\hbar^2}4\,\frac{1+e^{-2\beta J\hbar^2}}{1+e^{-2\beta J\hbar^2}+e^{\beta\hbar b}+e^{-\beta\hbar b}}+D_P .
$$

$D_P$ を求めるには $P^{(-)}_{21}$ の $E\to0$ での留数が必要であり、$P^{(-)}_{21}$ を求めるにはその EOM と、$Q^{(-)}$ の EOM、$P^{(-)}_{11}$ の EOM を用いる：

$$
\begin{aligned}
E\,P^{(-)}_{21}(E)&=2\hbar\langle S_1^zS_2^z\rangle+\hbar J\,Q^{(-)}(E),\\
E\,Q^{(-)}(E)&=-2J\hbar^3\big\{P^{(-)}_{11}(E)-P^{(-)}_{21}(E)\big\},\\
E\,P^{(-)}_{11}(E)&=\frac{\hbar^3}2-\hbar J\,Q^{(-)}(E).
\end{aligned}
$$

これより

$$
D_P=\frac1{2\hbar}\lim_{E\to0}E\,P^{(-)}_{21}(E)=\frac12\langle S_1^zS_2^z\rangle+\frac{\hbar^2}8 .
$$

これを代入し直すと、別の方法で $\langle S_1^zS_2^z\rangle$ が求まり、先の結果と一致する。

## 5　まとめ

> **【まとめ】**
>
> 相互作用のない系やごく簡単な相互作用系では、EOM の連鎖（chain of EOM）によってグリーン関数やスペクトル密度などを厳密に求めることができ、したがって系の性質を厳密に解くことができる。

しかし相互作用のある2スピン系からもわかるように、計算はすでにかなり複雑で、高次のグリーン関数の EOM まで関わってくる。一般の相互作用系は**基本的に厳密には解けない**のである。

Sec. 3.4：適切な分解（decomposition）と切断によって、相互作用系を近似的に解くことができる。

## 参考文献

1. Wolfgang Nolting. *Fundamentals of Many-body Physics: Principles and Methods*. Berlin: Springer, 2009. Ch. 3 (Green's functions).
