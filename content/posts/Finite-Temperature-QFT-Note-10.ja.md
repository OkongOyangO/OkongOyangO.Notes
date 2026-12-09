---
title: "🥱有限温度場の量子論ノート(10)｜ループ展開、フェルミ場の対称性の破れ、汎関数くりこみ群"
date: 2022-06-11T00:07:39+08:00
draft: false
math: true
tags: ["Finite-Temperature Field Theory", "Quantum Field Theory", "Path Integral", "Handwritten Notes"]
categories: ["Physics Notes"]
---

今回のノートは有限温度場の量子論の最終パートであり、主にループ展開（Loop Expansion）、フェルミ場の自発的対称性の破れ（Spontaneous Symmetry Breaking）、汎関数くりこみ群について議論する。今学期の有限温度場の理論は読書発表を選ぶこともできるので、劣等生の私は無謀にも Altland の Topology の章を勉強してみようと目論んでいる。機会があれば知乎で速習の成果をシェアしたい（フラグ）

<!--more-->

**手書き原稿（PDF）：**[ftqft_10_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/ftqft_10/ftqft_10_handwritten.pdf)

**LaTeX 組版版（PDF）：**[ftqft_10_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/ftqft_10/ftqft_10_latex.pdf)

> 原文は知乎（中国語）に掲載：<https://zhuanlan.zhihu.com/p/527223163>

---

あるいは $G^{(2)}$ だけを残し、$G^{(3)}$ を $\Gamma^{(3)}$ と $G^{(2)}$ で表す（濃い色の大きな円は $\Gamma^{(3)}$、$\Gamma^{(4)}$、薄い色の小さな円は完全伝播関数（full propagator））：

![図 1](/posts/finite-temperature-qft-note-10/fig_1.png)

運動量空間（momentum space）に移ることもでき、各外線（external leg）について Fourier 変換を行う：

$$
\Gamma^{(n)}(X_1,\dots,X_n)=\frac TV\sum_{K_1}\cdots\frac TV\sum_{K_n}e^{i(K_1\cdot X_1+\cdots+K_n\cdot X_n)}\,\tilde\Gamma^{(n)}(K_1,\dots,K_n)\times\frac VT\,\delta^{(4)}_{K_1+\cdots+K_n} .
$$

一様な場（uniform field、ゼロモードのみ）に対しては

$$
\Gamma[\varphi]=\frac VT\sum_{n=1}^\infty\frac{1}{n!}\tilde\Gamma^{(n)}(0,\dots,0)\,\varphi^n .
$$

$\Gamma^{(1)}(X)=-J(X)$ であるから、外場のない $J=0$ の場合には $n=1$ の項を落とせる：

$$
\mathcal V_{\text{eff}}(\varphi)=-\sum_{n=2}^\infty\frac{1}{n!}\tilde\Gamma^{(n)}(0,\dots,0)\,\varphi^n .
$$

## $\hbar$ による有効ポテンシャルの展開

$$
W[J]\equiv\hbar\ln Z[J],\qquad Z[J]\equiv\int\!\mathcal D\phi\,\exp\Big\{\frac1\hbar\Big(S[\phi]+\int_XJ\phi\Big)\Big\},\qquad \phi\equiv\varphi+\sqrt\hbar\,\sigma .
$$

したがって

$$
\begin{aligned}
S[\phi]+\int_XJ\phi&=S[\varphi+\sqrt\hbar\sigma]+\int_XJ(\varphi+\sqrt\hbar\sigma)\\
&=S[\varphi]+\sqrt\hbar\int_X\frac{\delta S[\varphi]}{\delta\varphi(X)}\sigma(X)+\frac\hbar2\int_{X,Y}\sigma(Y)\frac{\delta^2S[\varphi]}{\delta\varphi(Y)\delta\varphi(X)}\sigma(X)\\
&\quad+S_I[\sigma;\varphi]+\int_XJ(X)\varphi(X)+\sqrt\hbar\int_XJ(X)\sigma(X).
\end{aligned}
$$

$\hbar$ の級数として整理すると：

$$
\begin{aligned}
S[\phi]+\int_XJ\phi={}&S[\varphi]+\int_XJ(X)\varphi(X)
+\hbar^{1/2}\int_X\Big\{\frac{\delta S[\varphi]}{\delta\varphi(X)}+J(X)\Big\}\sigma(X)\\
&+\frac\hbar2\int_{X,Y}\sigma(X)\frac{\delta^2S[\varphi]}{\delta\varphi(Y)\delta\varphi(X)}\sigma(Y)+S_I[\sigma;\varphi],
\end{aligned}
$$

外場との結合（coupling）は 0 次の項と線形項にしか寄与しない。$S_I[\sigma;\varphi]$ は $O(\sigma^3)$ の寄与を含む：

$$
\begin{aligned}
S_I[\sigma;\varphi]={}&\frac{\hbar^{3/2}}{6}\int_{X,Y,Z}\frac{\delta^3S[\varphi]}{\delta\varphi(X)\delta\varphi(Y)\delta\varphi(Z)}\sigma(X)\sigma(Y)\sigma(Z)\\
&+\frac{\hbar^2}{24}\int_{X,Y,Z,W}\frac{\delta^4S[\varphi]}{\delta\varphi(X)\delta\varphi(Y)\delta\varphi(Z)\delta\varphi(W)}\sigma(X)\sigma(Y)\sigma(Z)\sigma(W)+O(\hbar^{5/2}).
\end{aligned}
$$

$\varphi^4$ 理論では $O(\hbar^{5/2})=0$ であり、さらに

$$
\begin{gathered}
\frac{\delta^3S[\varphi]}{\delta\varphi(X)\delta\varphi(Y)\delta\varphi(Z)}=-24\lambda\varphi(X)\,\delta^{(4)}(X-Y)\,\delta^{(4)}(X-Z),\\
\frac{\delta^4S[\varphi]}{\delta\varphi(X)\delta\varphi(Y)\delta\varphi(Z)\delta\varphi(W)}=-24\lambda\,\delta^{(4)}(X-Y)\,\delta^{(4)}(Y-Z)\,\delta^{(4)}(Z-W).
\end{gathered}
$$

したがって $\varphi^4$ 理論の $S_I[\sigma;\varphi]$ は次のように書ける：

$$
S_I^{(\varphi^4)}[\sigma;\varphi]=-\lambda\int_X\big[4\hbar^{3/2}\varphi(X)\sigma^3(X)+\hbar^2\sigma^4(X)\big],
$$

ダイアグラムで表すと：

![図 2](/posts/finite-temperature-qft-note-10/fig_2.png)

$\Gamma[\varphi]$（有効作用、effective action）は $W[J]$ の Legendre 変換によって得られる：

$$
\begin{aligned}
\Gamma[\varphi]&=W[J]-\int_XJ(X)\varphi(X)\\
&=S[\varphi]+\hbar\ln\Big[\int\!\mathcal D\sigma\,\exp\Big(\frac{S_1}\hbar+\frac{S_2}\hbar+\frac{S_I}\hbar\Big)\Big],
\end{aligned}
$$

古典作用（classical action）との差 $\to$ 量子補正 $\Gamma_q$。$S_1,S_2,S_I$ はそれぞれ先ほど展開した線形項、2 次の項、高次の項である：

$$
S_1[\sigma;\varphi]=\hbar^{1/2}\int_X\Big\{\frac{\delta S[\varphi]}{\delta\varphi(X)}+J(X)\Big\}\sigma(X),\qquad
S_2[\sigma;\varphi]=\frac\hbar2\int_{X,Y}\sigma(X)\frac{\delta^2S[\varphi]}{\delta\varphi(X)\delta\varphi(Y)}\sigma(Y),
$$

$$
\Gamma_q[\varphi]\equiv\Gamma[\varphi]-S[\varphi]=\hbar\ln\Big[\int\!\mathcal D\sigma\,\exp\Big(\frac{S_1}\hbar+\frac{S_2}\hbar+\frac{S_I}\hbar\Big)\Big].
$$

まず

$$
\frac{\delta S[\varphi]}{\delta\varphi(X)}+J(X)=\frac{\delta S[\varphi]}{\delta\varphi(X)}-\frac{\delta\Gamma[\varphi]}{\delta\varphi(X)}=-\frac{\delta\Gamma_q[\varphi]}{\delta\varphi(X)}\sim O(\hbar),
$$

より

$$
S_1[\sigma;\varphi]=-\hbar^{1/2}\int_X\frac{\delta\Gamma_q[\varphi]}{\delta\varphi(X)}\sigma(X)\sim O(\hbar^{3/2}).
$$

が得られる。

$$
J_q(X)\equiv-\frac{\delta\Gamma_q[\varphi]}{\delta\varphi(X)},\qquad D_t^{-1}(X,Y)\equiv-\frac{\delta^2S[\varphi]}{\delta\varphi(X)\delta\varphi(Y)} .
$$

と定義すると、有効作用の量子部分（quantum part of effective action）$\Gamma_q[\varphi]$ は

$$
\begin{aligned}
\Gamma_q[\varphi]&=\hbar\ln\Big\{\int\!\mathcal D\sigma\,\exp\Big[\underbrace{-\frac12\int_{X,Y}\sigma(X)D_t^{-1}(X,Y)\sigma(Y)}_{\text{tree-level propagator（free part とみなす）}}\\
&\qquad+\underbrace{\frac{S_I[\sigma;\varphi]}{\hbar}}_{\text{interaction}}
+\underbrace{\hbar^{-1/2}\int_XJ_q(X)\sigma(X)}_{\text{quantum fluctuation と結合する外場 }J_q}\Big]\Big\}\\
&=\hbar\ln Z[J_q],
\end{aligned}
$$

$$
\begin{gathered}
Z[J_q]=\exp\Big\{\frac1\hbar S_I\Big[\hbar^{1/2}\frac{\delta}{\delta J_q};\varphi\Big]\Big\}Z_{0,q},\\
Z_{0,q}=\int\!\mathcal D\sigma\,\exp\Big[-\frac12\int_{X,Y}\sigma(X)D_t^{-1}(X,Y)\sigma(Y)+\hbar^{-1/2}\int_XJ_q(X)\sigma(X)\Big].
\end{gathered}
$$

となる。これは摂動展開の方法で計算できる：

1.  $\ln Z[J_q]$ によって非連結（unconnected）な真空泡（vacuum bubbles）が除かれる；

2.  伝播関数（propagator）は $D_t$ である；

3.  $J_q=0$ と $J=0$ は同じではなく、次が成り立つべきである：

$$
J_q=\frac{\delta S[\varphi]}{\delta\varphi(X)}\bigg|_{\varphi=\bar\varphi},
$$

これにより 1PR（one-particle reducible、1 粒子可約）ダイアグラムが消去される（1PI ダイアグラムが残る）。

> **【$\Gamma_q$ の図による表現】**
>
> 以上をまとめると、$\Gamma_q[\varphi]$ は、内線が tree レベルの伝播関数 $D_t(X,Y)$ で与えられ、頂点が $S_I[\sigma;\varphi]$ で定義されるすべての 1PI 真空ダイアグラムの和である。
>
> $\Downarrow$**ループ展開**（loop expansion）：ファインマン図はループの数で分類でき、**各ループは因子 $\hbar$ を寄与する**。

## ループ展開（Loop Expansion）

$\varphi^4$ 理論について：

![図 3](/posts/finite-temperature-qft-note-10/fig_3.png)

*図中の表記：给出 = 与える、因子 = 因子*

(iii) 内線（internal line）は $\hbar$ 因子を寄与しない：

$$
D_t(X,Y)=\frac{\int\!\mathcal D\sigma\,[\sigma(X)\sigma(Y)]\exp\big[-\frac12\int_{Z,W}\sigma(Z)D_t^{-1}(Z,W)\sigma(W)\big]}{\int\!\mathcal D\sigma\,\exp\big[-\frac12\int_{Z,W}\sigma(Z)D_t^{-1}(Z,W)\sigma(W)\big]} .
$$

では $\varphi^4$ 理論のループ展開を考えよう：

\(1\) 1 ループの寄与（one-loop contribution）、$O(\hbar)$：  。 自由場の結果（the free result）：

$$
\Gamma^{(1)}[\varphi]=-\frac\hbar2\operatorname{Tr}\ln D_t^{-1}(X,Y)=-\frac VT\int\!\frac{d^3k}{(2\pi)^3}\Big[\frac{E_k}{2}+T\ln\big(1-e^{-E_k/T}\big)\Big],
$$

ここで $E_k=\sqrt{k^2+M^2(\varphi)}$、$M^2(\varphi)\equiv m^2+12\lambda\varphi^2$。

\(2\) 2 ループの寄与（two-loop contribution）、$O(\hbar^2)$：

![図 4](/posts/finite-temperature-qft-note-10/fig_4.png)

\(3\) 3 ループの寄与（3-loop contribution）、$O(\hbar^3)$：

![図 5](/posts/finite-temperature-qft-note-10/fig_5.png)

## 6.3　1 ループ近似における対称性の回復（Symmetry Restoration in One-Loop Approximation）

$T=0\to$ 対称性は破れている $\Rightarrow$ $T\to\infty$ 対称性は回復する。前の節：$\mathcal V_{\text{eff}}(\varphi)$ は相転移の情報を完全に反映しているが、$\mathcal V_{\text{eff}}(\varphi)$ を厳密に解くのは難しい $\Rightarrow$ 1 ループ近似における $T\neq0$ の $\varphi^4$ 理論を議論する：

$$
\mathcal V_{\text{eff}}(\varphi)\simeq\mathcal V^{(0)}_{\text{eff}}(\varphi)+\mathcal V^{(1)}_{\text{eff}}(\varphi),
$$

$$
\mathcal V^{(0)}_{\text{eff}}(\varphi)=\frac{m^2}{2}\varphi^2+\lambda\varphi^4,\qquad
\mathcal V^{(1)}_{\text{eff}}(\varphi)=\int\!\frac{d^3k}{(2\pi)^3}\Big[\frac{E_k}{2}+T\ln\big(1-e^{-E_k/T}\big)\Big],
$$

$$
E_k=\sqrt{M^2(\varphi)+k^2},\qquad M^2(\varphi)=m^2+12\lambda\varphi^2.
$$

(2) $M^2$ は $\varphi^2<\varphi_0^2/3$ のとき負になり、$\varphi_0^2=-\dfrac{m^2}{4\lambda}$。

$\mathcal V_{\text{eff}}$ は $T$ に依存しない部分と $T$ に依存する部分の 2 つに分けられる：

$$
\begin{gathered}
\mathcal V_{\text{eff}}(\varphi)=\mathcal V_0(\varphi)+\mathcal V_T(\varphi),\\
\mathcal V_0(\varphi)=\frac{m^2}{2}\varphi^2+\lambda\varphi^4+\underbrace{\int\!\frac{d^3k}{(2\pi)^3}\frac{E_k}{2}}_{\text{(1) UV divergent}},\qquad
\mathcal V_T(\varphi)=T\int\!\frac{d^3k}{(2\pi)^3}\ln\big(1-e^{-E_k/T}\big).
\end{gathered}
$$

#### (1) 紫外発散（UV divergence）

次の等式が証明できる：

$$
\int_{-\infty}^{+\infty}\frac{dk_0}{2\pi i}\ln\big(-k_0^2+E_k^2-i\epsilon\big)=E_k\quad(+\text{const}).
$$

*証明.*

$$
\frac{d}{dE_k^2}\int_{-\infty}^{+\infty}\frac{dk_0}{2\pi i}\ln\big(-k_0^2+E_k^2-i\epsilon\big)=\int_{-\infty}^{+\infty}\frac{dk_0}{2\pi i}\frac{1}{-k_0^2+E_k^2-i\epsilon}
=\oint_{\curvearrowleft}\frac{dk_0}{2\pi i}\frac{1}{-k_0^2+E_k^2-i\epsilon}
$$

$$
=\operatorname{Res}\frac{1}{-k_0^2+E_k^2-i\epsilon}\bigg|_{k_0=-\sqrt{E_k^2-i\epsilon}}=\frac{1}{2\sqrt{E_k^2-i\epsilon}}\simeq\frac{1}{2E_k}.
$$

積分路を上半平面で閉じると、極は $-\sqrt{E_k^2-i\epsilon}$ の 1 つだけを含む：

![図 6](/posts/finite-temperature-qft-note-10/fig_6.png)

$E_k^2$ について積分すると：

$$
\int_{-\infty}^{+\infty}\frac{dk_0}{2\pi i}\ln\big(-k_0^2+E_k^2-i\epsilon\big)=\int\frac{1}{2E_k}\,dE_k^2=E_k+\text{Const}\quad(\text{無関係な定数}).
$$

$\square$

したがって紫外発散は：

$$
I(M)\equiv\int\!\frac{d^3k}{(2\pi)^3}\frac{E_k}{2}=-\frac i2\int\!\frac{d^4K}{(2\pi)^4}\ln\big(-K^2+M^2-i\epsilon\big),\qquad K^2=k_0^2-\vec k^2 .
$$

Wick 回転を行う：$ik_4=k_0$、

$$
I(M)=\frac12\int\!\frac{d^4K_E}{(2\pi)^4}\ln\big(K_E^2+M^2\big).
$$

![図 7](/posts/finite-temperature-qft-note-10/fig_7.png)

4 次元球面上の積分を使うと：

$$
\begin{aligned}
I(M)&=\frac12\,\frac{2\pi^2}{(2\pi)^4}\int_0^\infty d|K_E|\,|K_E|^3\ln\big(|K_E|^2+M^2\big)
=\frac{1}{32\pi^2}\int_0^{\Lambda^2}dx\,x\ln(x+M^2)\\
&=\frac{1}{32\pi^2}\underbrace{\Big[M^2\Lambda^2-\frac{M^4}{2}\Big(\ln\frac{\Lambda^2}{M^2}+\frac12\Big)\Big]}_{\text{divergent part}}
+\underbrace{\frac{\Lambda^4}{64\pi^2}\Big[\ln\Lambda^2-\frac12\Big]+O\Big(\frac{1}{\Lambda^2}\Big)}_{\text{indep.\ of $\varphi$ or vanishes in $\Lambda\to\infty$ limit}}.
\end{aligned}
$$

$$
\ln\frac{\Lambda^2}{M^2}=\ln\frac{\mu^2}{M^2}+\ln\frac{\Lambda^2}{\mu^2},\qquad\mu\text{ is an arbitrary energy scale}.
$$

$\Downarrow$ 発散部分：

$$
\begin{aligned}
\frac{1}{32\pi^2}\Big[M^2\Lambda^2-\frac{M^4}{2}\Big(\ln\frac{\Lambda^2}{M^2}+\frac12\Big)\Big]={}&
\underbrace{\frac{1}{64\pi^2}\Big[2m^2\Lambda^2-m^4\ln\frac{\Lambda^2}{\mu^2}\Big]}_{\text{}\varphi\text{ に依存しない}}\\
&+\frac{3\lambda}{8\pi^2}\Big(\Lambda^2-m^2\ln\frac{\Lambda^2}{\mu^2}\Big)\varphi^2
-\Big(\frac{9\lambda^2}{4\pi^2}\ln\frac{\Lambda^2}{\mu^2}\Big)\varphi^4 ,
\end{aligned}
$$

$\varphi^2$、$\varphi^4$ の項の発散しか現れない $\Rightarrow$ くりこみ可能（renormalizable）。

$$
\delta\mathcal L=-\frac12\delta m\,\varphi^2-\delta\lambda\,\varphi^4
$$

くりこみによって発散を打ち消す $\Downarrow$ くりこまれた $T=0$ 部分：

> **【くりこみ後の $T=0$ 部分】**
> 
> $$\mathcal V_0(\varphi)=\Big(1-\frac{3\lambda}{8\pi^2}\Big)\frac{m^2}{2}\varphi^2+\Big(1-\frac{9\lambda}{8\pi^2}\Big)\lambda\varphi^4 +\frac{1}{64\pi^2}\big(m^2+12\lambda\varphi^2\big)^2\ln\Big(\frac{m^2+12\lambda\varphi^2}{\mu^2}\Big)$$
>

**古典ポテンシャル**（classical potential）$\to$ 量子補正によって修正される。このときまだ $\mu$ 依存性が残っており、$m^2,\lambda$ といった物理パラメータも $\mu$ 依存性をもつ。くりこみが厳密（exact）であれば、$\mathcal V_0$ は $\mu$ に依存しないはずである。

$\mathcal V_{\text{eff}}$ の展開からくりこみ条件（renormalization condition）を理解することができる：

$$
\mathcal V_{\text{eff}}(\varphi)=-\sum_{n=1}^\infty\frac{1}{(2n)!}\tilde\Gamma^{(2n)}(0,\dots,0)\,\varphi^{2n} .
$$

くりこみ可能性 $\Rightarrow$ $n=1,\,n=2$ の項の係数だけが発散する。 **したがって、くりこまれた 2 点・4 点バーテックス関数 $\Gamma^{(2)},\Gamma^{(4)}$ = くりこまれた質量の 2 乗 $m^2$、結合定数 $\lambda$ という条件を課すことができる：**

$$
\tilde\Gamma^{(2)}(0,0)=-m^2,\qquad\frac{1}{4!}\tilde\Gamma^{(4)}(0,0,0,0)=-\lambda\qquad(\text{physical parameter}),
$$

これは次と同値である：

$$
\frac{d^2\mathcal V_0(\varphi)}{d\varphi^2}\bigg|_{\varphi=0}=m^2,\qquad\frac{1}{4!}\frac{d^4\mathcal V_0(\varphi)}{d\varphi^4}\bigg|_{\varphi=0}=\lambda .
$$

## 輻射補正による SSB／動的対称性の破れ（SSB through Radiation Correction / Dynamical Symmetry Breaking）

$m^2=0\Rightarrow$ 対称性の破れは古典レベル（classical level）では起こらない：

$$
\mathcal V_0(\varphi)=\Big(1-\frac{9\lambda}{8\pi^2}\Big)\lambda\varphi^4+\frac{9\lambda^2\varphi^4}{4\pi^2}\ln\frac{12\lambda\varphi^2}{\mu^2}
=\lambda\varphi^4\Big(1-\frac{9\lambda}{8\pi^2}+\frac{9\lambda}{4\pi^2}\ln\frac{12\lambda\varphi^2}{\mu^2}\Big).
$$

最小値を探す：

$$
\frac{d\mathcal V_0(\varphi)}{d\varphi}=4\lambda\varphi^3\Big(1+\frac{9\lambda}{4\pi^2}\ln\frac{12\lambda\varphi^2}{\mu^2}\Big)=0
\;\Rightarrow\;\bar\varphi=0\quad\text{または}\quad\bar\varphi_*^2=\frac{\mu^2}{12\lambda}\exp\Big(-\frac{4\pi^2}{9\lambda}\Big).
$$

2 階微分を求めると $\bar\varphi_*$ が大域的最小（global min）であることがわかる。

> **【Coleman–Weinberg 機構】**
>
> これは（くりこまれた）量子補正によって引き起こされる SSB であり、**Coleman–Weinberg 機構**（Coleman–Weinberg mechanism）と呼ばれる。

他の例：フェルミオン理論（fermionic theory）では

- 超伝導の BCS 理論（BCS theory of SC）；

- QCD のカイラル対称性の破れの南部–Jona-Lasinio 模型（Nambu–Jona-Lasinio model）。

対応する秩序変数（order parameter）は $\psi_\uparrow\psi_\downarrow$ と $\bar\psi\psi$ であり、ゆえに SSB は古典レベルでは起こらない。

以上では $\mathcal V_0(\varphi)$、すなわち $T=0$ における対称性の振る舞いとくりこみを議論した。以下では有限温度の影響を議論する。

有限温度の場合：$M^2<0$ のとき、すなわち $0<\varphi^2<\varphi_0^2/3$ において有効ポテンシャルは**非物理的**（unphysical）になり、そのため $\varphi=0$ 付近での $\mathcal V_{\text{eff}}$ の振る舞いを予言できない。 しかし $\lambda\ll1$ の場合にはこの問題はもはや重要ではなく、$\beta_c=1/T_c$ は小さい。

高温展開を考えることができる。$\mathcal V_T$ を次のように書き直す：

$$
\mathcal V_T(\varphi)=\frac{T^4}{2\pi^2}\int_0^\infty dx\,x^2\ln\big(1-e^{-\sqrt{x^2+\alpha^2}}\big),\qquad x=\frac{|\vec k|}{T},\quad\alpha=\frac MT .
$$

高温では $\alpha\ll1$ であり、したがって

$$
\ln\big(1-e^{-\sqrt{x^2+\alpha^2}}\big)=\ln(1-e^{-x})+\frac{1}{e^x-1}\frac{\alpha^2}{2x}+\cdots
$$

よって $\mathcal V_T$ も高温展開できる：

$$
\mathcal V_T(\varphi)=\frac{T^4}{2\pi^2}\int_0^\infty dx\,x^2\Big[\ln(1-e^{-x})+\frac{1}{e^x-1}\frac{\alpha^2}{2x}+\cdots\Big]
=-\frac{\pi^2}{90}T^4+\frac{T^2}{24}M^2+O(TM^3),
$$

弱結合（weak coupling）では後ろのいくつかの項を落とせる。温度の寄与項：$\lambda T^2\varphi^2/2$。したがって

$$
\mathcal V_{\text{eff}}(\varphi)=\frac12\Big[\Big(1-\frac{3\lambda}{8\pi^2}\Big)m^2+\lambda T^2\Big]\varphi^2+\Big(1-\frac{9\lambda}{8\pi^2}\Big)\lambda\varphi^4
+\frac{1}{64\pi^2}\big(m^2+12\lambda\varphi^2\big)^2\ln\Big(\frac{m^2+12\lambda\varphi^2}{\mu^2}\Big).
$$

$\mathcal V_{\text{eff}}$ の $T$ による変化は下図のとおりであり、$T>T_c$ になると対称性が回復する：

![図 8](/posts/finite-temperature-qft-note-10/fig_8.png)

> **【まとめ】**
>
> $\mathcal V_{\text{eff}}$ を展開した後で $\varphi^2,\varphi^4$ の係数をくりこむことで、$T=0$ 部分の紫外発散が解決される。$\mathcal V_T$ 部分については、$\lambda\ll1$ の高温展開近似のもとで、$\mathcal V_{\text{eff}}$ が $T$ の上昇とともに対称性を回復する様子が見られる。

弱結合では、$T=0$ の量子補正を落とすことができる：

$$
\mathcal V_{\text{eff}}(\varphi)\simeq\frac12\big(m^2+\lambda T^2\big)\varphi^2+\lambda\varphi^4,
$$

したがって

$$
T_c=\sqrt{-\frac{m^2}{\lambda}},\qquad\text{このとき}\quad\frac MT=\sqrt\lambda\,\sqrt{\frac{m^2+12\lambda\varphi^2}{-m^2}}\ll1 .
$$

## 6.4　フェルミオン理論（Fermionic Theory）

$m^2<0$ のスカラー場のほかに、前章で出会った弱く相互作用する Bose 気体の Bogoliubov 理論（Bogoliubov’s theory of weakly interacting Bose gas）は、SSB をもつより古いモデルである：

$$
\mathcal L_{\text{eff}}=\psi^*\Big(i\frac{\partial}{\partial t}+\frac{\nabla^2}{2m}+\mu\Big)\psi-\frac g2(\psi^*\psi)^2 .
$$

このとき古典ポテンシャル $U(\psi^*,\psi)=-\mu\psi^*\psi+\dfrac g2(\psi^*\psi)^2$ は $|\psi|\neq0$ の大域的最小をもつ $\Rightarrow$ 古典レベルの SSB $\Rightarrow$ $U(1)$ 対称性の SSB と超流動。

フェルミオン系でも SSB は起こりうるが、$\bar\psi$ と $\psi$ は Grassmann 数である $\Rightarrow$ 古典レベルでは SSB が起こりえない $\Rightarrow$ 複合場（composite field）の非ゼロ期待値 $\Rightarrow$ BCS は動的対称性の破れ（dynamical symmetry breaking）の最初の例である。

**例 1** 超伝導の BCS 理論

$$
\mathcal L=\sum_{\sigma=\uparrow\downarrow}\bar\psi_\sigma\Big(i\frac{\partial}{\partial t}+\frac{\nabla^2}{2m}\Big)\psi_\sigma-g\,\bar\psi_\uparrow\bar\psi_\downarrow\psi_\downarrow\psi_\uparrow .
$$

この Lagrangian は $U(1)$ 対称性をもつ：$\psi_\sigma\to e^{i\alpha}\psi_\sigma$、$\bar\psi_\sigma\to\bar\psi_\sigma e^{-i\alpha}$。 $T< T_c$ のとき SSB が起こる：中性フェルミオンでは $\Rightarrow$ フェルミオン超流動；荷電フェルミオンでは $\Rightarrow$ ゲージ場と結合して超伝導と Meissner 効果が生じる。

虚時間経路積分（imaginary path-integral）：

$$
Z=\int\!\mathcal D\bar\psi_\uparrow\mathcal D\psi_\uparrow\mathcal D\bar\psi_\downarrow\mathcal D\psi_\downarrow\exp\Big\{\frac1\hbar S[\bar\psi_\sigma,\psi_\sigma]\Big\}\qquad(g<0),
$$

$$
S[\bar\psi,\psi]=\int_0^\beta d\tau\int d^3x\Big[\sum_{\sigma=\uparrow,\downarrow}\bar\psi_\sigma\Big(-\frac{\partial}{\partial\tau}+\frac{\nabla^2}{2m}+\mu\Big)\psi_\sigma-g\,\bar\psi_\uparrow\bar\psi_\downarrow\psi_\downarrow\psi_\uparrow\Big].
$$

4 フェルミオン相互作用項があるため、直接は積分できない。Hubbard–Stratonovich 変換を用いれば、これをボソン場の積分に変えることができる。

**南部–Gorkov スピノル**（Nambu–Gorkov spinor）：

$$
\bar\Psi(X)=\big(\bar\psi_\uparrow(X)\;\;\psi_\downarrow(X)\big),\qquad\Psi(X)=\begin{pmatrix}\psi_\uparrow(X)\\ \bar\psi_\downarrow(X)\end{pmatrix},
$$

$$
S[\bar\Psi,\Psi]=\int_X\Big\{\bar\Psi(X)\Big[-\tau_0\frac{\partial}{\partial\tau}+\tau_3\Big(\frac{\nabla^2}{2m}+\mu\Big)\Big]\Psi(X)-g\,\bar\Psi(X)\tau_+\Psi(X)\,\bar\Psi(X)\tau_-\Psi(X)\Big\},
$$

ここで $\tau_\pm=(\tau_1\pm i\tau_2)/2$。

## Hubbard–Stratonovich 変換

複素スカラー場 $\Phi,\Phi^*$ を導入し、次の恒等式を導入する：

$$
1=\int\!\mathcal D\Phi\,e^{-\frac14\Phi_mV^{-1}_{mn}\Phi_n} .
$$

変数変換：$\Phi_m\to\Phi_m+2i(V\hat\rho)_m$、

$$
\begin{aligned}
\exp\big(-\hat\rho_mV_{mn}\hat\rho_n\big)&=\int\!\mathcal D\Phi\,e^{-\frac14\Phi_mV^{-1}_{mn}\Phi_n}\,e^{-\hat\rho_mV_{mn}\hat\rho_n}
=\int\!\mathcal D\Phi\,e^{-\frac14(\Phi+2iV\hat\rho)V^{-1}(\Phi+2iV\hat\rho)-\hat\rho V\hat\rho}\\
&=\int\!\mathcal D\Phi\,\exp\Big[-\frac14\Phi_mV^{-1}_{mn}\Phi_n-i\Phi_m\hat\rho_m\Big].
\end{aligned}
$$

ここで $\exp\big(-g\int_X\bar\psi_\uparrow\bar\psi_\downarrow\psi_\downarrow\psi_\uparrow\big)$（$g<0$）：

$$
\begin{aligned}
&=\int\!\mathcal D\Phi^*\mathcal D\Phi\,\exp\Big(\int_X\frac{|\Phi|^2}{g}\Big)\exp\Big(-g\int_X\bar\psi_\uparrow\bar\psi_\downarrow\psi_\downarrow\psi_\uparrow\Big)\\
&=\int\!\mathcal D\Phi^*\mathcal D\Phi\,\exp\Big[\int_X\frac1g\big(\Phi^*-ig\,\bar\psi_\uparrow\bar\psi_\downarrow\big)\big(\Phi+ig\,\psi_\downarrow\psi_\uparrow\big)\Big]\times\exp\Big(-g\int_X\bar\psi_\uparrow\bar\psi_\downarrow\psi_\downarrow\psi_\uparrow\Big)\\
&=\int\!\mathcal D\Phi^*\mathcal D\Phi\,\exp\Big[\int_X\frac{|\Phi|^2}{g}+i\big(\Phi^*\psi_\downarrow\psi_\uparrow-\bar\psi_\uparrow\bar\psi_\downarrow\Phi\big)\Big]\\
&\overset{\substack{\Phi\to i\Phi\\ \Phi^*\to-i\Phi^*}}{=}\int\!\mathcal D\Phi^*\mathcal D\Phi\,\exp\Big[\int_X\frac{|\Phi|^2}{g}+\big(\Phi^*\psi_\downarrow\psi_\uparrow+\bar\psi_\uparrow\bar\psi_\downarrow\Phi\big)\Big].
\end{aligned}
$$

よって

$$
\begin{aligned}
Z&=\int\!\mathcal D\bar\Psi\mathcal D\Psi\int\!\mathcal D\Phi^*\mathcal D\Phi\,\exp\Big\{\int_X\frac{|\Phi|^2}{g}+\big(\Phi^*\psi_\downarrow\psi_\uparrow+\bar\psi_\uparrow\bar\psi_\downarrow\Phi\big)
+\bar\Psi\Big[-\tau_0\frac{\partial}{\partial\tau}+\tau_3\Big(\frac{\nabla^2}{2m}+\mu\Big)\Big]\Psi\Big\}\\
&=\int\!\mathcal D\bar\Psi\mathcal D\Psi\int\!\mathcal D\Phi^*\mathcal D\Phi\,\exp\Big\{\int_X\frac{|\Phi|^2}{g}+\bar\Psi G^{-1}\Psi\Big\},
\end{aligned}
$$

$$
G^{-1}(X)=-\tau_0\frac{\partial}{\partial\tau}+\tau_3\Big(\frac{\nabla^2}{2m}+\mu\Big)+\tau_+\Phi+\tau_-\Phi^* .
$$

ここで $\Phi^*\psi_\downarrow\psi_\uparrow=\bar\Psi\tau_-\Psi\,\Phi^*$、$\bar\psi_\uparrow\bar\psi_\downarrow\Phi=\bar\Psi\tau_+\Psi\,\Phi$。$\Phi\simeq\psi_\downarrow\psi_\uparrow$、$\Phi^*\simeq\bar\psi_\uparrow\bar\psi_\downarrow$ であることがわかる。

$\mathcal D(\bar\Psi,\Psi)$ を積分すると $\Rightarrow$ ボソン場の経路積分だけが残る：

$$
\begin{aligned}
Z&=\int\!\mathcal D\Phi^*\mathcal D\Phi\,\det[G^{-1}]\exp\Big\{\frac1\hbar\int_X\frac{|\Phi(X)|^2}{g}\Big\}\\
&=\int\!\mathcal D\Phi^*\mathcal D\Phi\,\exp\Big\{\frac1\hbar\underbrace{\Big(\int_X\frac{|\Phi(X)|^2}{g}+\hbar\operatorname{Tr}\ln[G^{-1}]\Big)}_{S_{\text{eff}}[\Phi^*,\Phi]}\Big\}\\
&=\int\!\mathcal D\Phi^*\mathcal D\Phi\,\exp\Big\{\frac1\hbar S_{\text{eff}}[\Phi^*,\Phi]\Big\}.
\end{aligned}
$$

ボソン場を古典部分 $\Delta$ と量子揺らぎ $\phi$ に分解する：

$$
\Phi(X)=\Delta+\sqrt\hbar\,\phi(X),\qquad\Phi^*=\Delta^*+\sqrt\hbar\,\phi^*(X).
$$

有効作用 $\Gamma[\Delta^*,\Delta]$ は、量子揺らぎを積分した後に残る部分である：

$$
\exp\Big\{\frac1\hbar\Gamma[\Delta,\Delta^*]\Big\}=\int\!\mathcal D\phi^*\mathcal D\phi\,\exp\Big\{\frac1\hbar S_{\text{eff}}\big[\Phi(\Delta,\phi),\Phi^*(\Delta^*,\phi^*)\big]\Big\}.
$$

$$
\operatorname{Tr}\ln[G^{-1}]=\operatorname{Tr}\ln[\mathcal G_0^{-1}]+\operatorname{Tr}\ln\big(1+\sqrt\hbar\,\mathcal G_0\Sigma\big),
$$

から

$$
G^{-1}(X)=-\tau_0\frac{\partial}{\partial\tau}+\tau_3\Big(\frac{\nabla^2}{2m}+\mu\Big)+\tau_+\Phi+\tau_-\Phi^*,\qquad
\mathcal G_0^{-1}(X)=-\tau_0\frac{\partial}{\partial\tau}+\tau_3\Big(\frac{\nabla^2}{2m}+\mu\Big)+\tau_+\Delta+\tau_-\Delta^*,
$$

（$\mathcal G_0^{-1}$：量子揺らぎの部分を除いたもの；$\Sigma$：量子揺らぎの部分）

$$
\Sigma=\tau_+\phi(X)+\tau_-\phi^*(X).
$$

次のように展開でき、

$$
\operatorname{Tr}\ln\big(1+\sqrt\hbar\,\mathcal G_0\Sigma\big)=\sum_{n=1}^\infty\frac{(-1)^{n+1}}{n}\hbar^{n/2}\operatorname{Tr}(\mathcal G_0\Sigma)^n ,
$$

したがってループ展開が可能となる。

$O(\hbar)$ までの 1 ループ近似では、$\mathcal V_{\text{eff}}(\Delta,\Delta^*)$ は 3 つの部分に分けられる：

\(i\) $O(\hbar^0)$ の古典部分：

$$
\mathcal V^{(0)}_{\text{eff}}(\Delta,\Delta^*)=-\frac TV\int_X\frac{|\Delta|^2}{g}=-\frac{|\Delta|^2}{g}.
$$

これは $|\Delta|=0$ で最小値をとる $\Rightarrow$ $U(1)$ 対称性は古典レベルでは破れていない **$\Rightarrow$ 動的 SSB**。

\(ii\) $O(\hbar^1)$ の平均場部分：

$$
\mathcal V^{(1)}_{\text{eff,MF}}(\Delta,\Delta^*)=-\frac TV\hbar\operatorname{Tr}\ln[\mathcal G_0^{-1}].
$$

運動量空間で解くことができる：

$$
\mathcal G_0^{-1}(K)=\begin{pmatrix}-ik_n-\xi_k&\Delta\\ \Delta^*&-ik_n+\xi_k\end{pmatrix},\qquad\xi_k=\varepsilon_k-\mu,\quad\varepsilon_k=\frac{k^2}{2m},
$$

$$
\det[-\beta\mathcal G_0^{-1}(K)]=\prod_{n,k}\frac{k_n^2+\xi_k^2+|\Delta|^2}{T^2},
$$

したがって

$$
\mathcal V^{(1)}_{\text{eff,MF}}(\Delta,\Delta^*)=-\frac TV\sum_{n,k}\ln\Big(\frac{k_n^2+\xi_k^2+|\Delta|^2}{T^2}\Big).
$$

松原和をとる：

$$
\mathcal V^{(1)}_{\text{eff,MF}}(\Delta,\Delta^*)=-\int\!\frac{d^3k}{(2\pi)^3}\Big[E_k+2T\ln\big(1+e^{-E_k/T}\big)\Big].
$$

$E_k=\sqrt{\xi_k^2+|\Delta|^2}$ は BCS の励起スペクトルである。 次の項を加えることもできる：

$$
\mathcal V^{(1)}_{\text{eff,MF}}(\Delta,\Delta^*)=-\int\!\frac{d^3k}{(2\pi)^3}\Big[E_k-\xi_k+2T\ln\big(1+e^{-E_k/T}\big)\Big],
$$

そうすれば相互作用のない極限（non-interacting limit）で一致する。

\(iii\) tree レベルの量子揺らぎ：

$$
\mathcal V^{(1)}_{\text{eff,GF}}(\Delta,\Delta^*)=\frac TV\frac\hbar2\operatorname{Tr}\ln[D_\phi^{-1}],
$$

これは有効作用の 2 次の部分（$n=2$ の項）から来る：

$$
S_2=\frac\hbar2\sum_Q\big(\phi^*(Q)\;\;\phi(-Q)\big)\big[\beta D_\phi^{-1}(Q)\big]\begin{pmatrix}\phi(Q)\\ \phi^*(-Q)\end{pmatrix},\qquad
D_\phi^{-1}(Q)=\begin{pmatrix}M_{11}(Q)&M_{12}(Q)\\ M_{21}(Q)&M_{22}(Q)\end{pmatrix},
$$

$$
\begin{gathered}
M_{11}(Q)=M_{22}(-Q)=-\frac1g+\frac{1}{\beta V}\sum_K\big[\mathcal G^0_{11}(K+Q)\,\mathcal G^0_{22}(K)\big],\\
M_{12}(Q)=M_{21}(Q)=\frac{1}{\beta V}\sum_K\big[\mathcal G^0_{12}(K+Q)\,\mathcal G^0_{12}(K)\big],
\end{gathered}
$$

$$
\Rightarrow\quad\mathcal V^{(1)}_{\text{eff,GF}}(\Delta,\Delta^*)=\frac12\int\!\frac{d^3q}{(2\pi)^3}\,T\sum_l\ln\det\big(-\beta D_\phi^{-1}(q_l,\vec q)\big).
$$

BCS 理論では (iii) は無視されるが、これは弱結合 $g$ のもとでは妥当である。ゆえに BCS も一種の（複合場に対する）平均場理論である。したがって

$$
\mathcal V^{\text{BCS}}_{\text{eff}}=\mathcal V^{(0)}_{\text{eff}}+\mathcal V^{(1)}_{\text{eff,MF}}
=-\frac{|\Delta|^2}{g}-\int\!\frac{d^3k}{(2\pi)^3}\big[\underbrace{E_k}_{\text{UV divergent}}+2T\ln\big(1+e^{-E_k/T}\big)\big].
$$

弱い引力：相互作用のない場合の $\mu\simeq E_F$；引力は Fermi 面付近でのみ有効である：$|\varepsilon_k-E_F|<\Lambda$、ただし $\Lambda\ll E_F$。 固体中では $\Lambda$ は自然に **Debye 周波数** $\omega_D$ に対応する。

$$
\mathcal V_{\text{eff}}(|\Delta|)=-\frac{|\Delta|^2}{g}-\int_{-\Lambda}^{\Lambda}d\xi\,\underbrace{N(\xi+E_F)}_{\text{スピンあたりの状態密度}}\Big[\sqrt{\xi^2+|\Delta|^2}+2T\ln\big(1+e^{-\sqrt{\xi^2+|\Delta|^2}/T}\big)\Big].
$$

ここでは FS 付近のモードだけに注目し、高エネルギーのモードは無視する。

$\Lambda\ll E_F$ であるから、$N(\xi+E_F)\simeq N(E_F)\equiv N_0$（Fermi 面の状態密度）：

$$
\mathcal V_{\text{eff}}(|\Delta|)=-\frac{|\Delta|^2}{g}-2N_0\int_0^\Lambda d\xi\Big[\sqrt{\xi^2+|\Delta|^2}+2T\ln\big(1+e^{-\sqrt{\xi^2+|\Delta|^2}/T}\big)\Big].
$$

このときの紫外発散：

$$
\int_0^\Lambda d\xi\Big(\sqrt{\xi^2+|\Delta|^2}-\xi\Big)=\frac\Lambda2\Big(\sqrt{\Lambda^2+|\Delta|^2}-\Lambda\Big)+\frac{|\Delta|^2}{2}\ln\frac{\Lambda+\sqrt{\Lambda^2+|\Delta|^2}}{|\Delta|}.
$$

有効ポテンシャルは $|\Delta|$ にのみ依存するので、$\Delta\in\mathbb R$、$\Delta>0$ としてよい。$\Delta\ll\Lambda$ なので、$\Delta/\Lambda$ で展開できる：

$$
\int_0^\Lambda d\xi\Big(\sqrt{\xi^2+\Delta^2}-\xi\Big)=\frac{\Delta^2}{2}\Big(\ln\frac{2\Lambda}{\Delta}+\frac12\Big).
$$

対数発散は任意のエネルギースケールを導入することで取り除かれる：

$$
\ln\frac{2\Lambda}{\Delta}=\ln\frac\Lambda E+\ln\frac{2E}{\Delta}.
$$

$$
\begin{aligned}
\mathcal V_{\text{eff}}(\Delta)&=\mathcal V_0(\Delta)+\mathcal V_T(\Delta)
=-\frac{\Delta^2}{g}-2N_0\int_0^\Lambda d\xi\Big[\sqrt{\xi^2+\Delta^2}-\xi+2T\ln\big(1+e^{-\sqrt{\xi^2+\Delta^2}/T}\big)\Big],\\
\mathcal V_0(\Delta)&=\Big[-\frac1g-N_0\ln\frac\Lambda E\Big]\Delta^2+N_0\Delta^2\Big(\ln\frac{\Delta}{2E}-\frac12\Big),\\
\mathcal V_T(\Delta)&=-4N_0T\int_0^\infty d\xi\,\ln\big(1+e^{-\sqrt{\xi^2+\Delta^2}/T}\big)\qquad(\text{}\Lambda\to\infty\text{ でも発散しない}).
\end{aligned}
$$

発散部分は、くりこまれた結合定数 $g(E)$（エネルギースケール $E$ における値）で表せる：

$$
-\frac{1}{g(\Lambda)}-N_0\ln\frac\Lambda E=-\frac{1}{g(E)},\qquad g(\Lambda)\text{ は裸の結合定数（bare coupling）}.
$$

この方程式は RG 方程式の解である。物理的な結果はエネルギースケール $E$ に依存しない。

$$
\mathcal V_0(\Delta)=-\frac{\Delta^2}{g(E)}+N_0\Delta^2\Big(\ln\frac{\Delta}{2E}-\frac12\Big).
$$

極値：

$$
\frac{d\mathcal V_0(\Delta)}{d\Delta}=-\frac{2\Delta}{g(E)}+2N_0\Delta\ln\frac{\Delta}{2E}=0\;\Rightarrow\;\Delta=0\quad\text{または}\quad\Delta=\Delta_0=2E\exp\Big(\frac{1}{g(E)N_0}\Big).
$$

**$\Delta$ が $E$ に依存しないことを要求する $\Rightarrow\dfrac{d\Delta_0}{dE}=0\Rightarrow$ RG 方程式を与える：**

$$
1-\frac{1}{N_0}\frac{E}{g^2(E)}\frac{dg(E)}{dE}=0\iff\frac{d}{d\ln E}\Big(\frac{1}{g(E)}\Big)=-N_0 ,
$$

> **【BCS 結合の RG フロー】**
> 
> $$g(E)=\frac{g(\Lambda)}{1+N_0g(\Lambda)\ln\frac\Lambda E}\iff-\frac{1}{g(\Lambda)}=-\frac{1}{g(E)}+N_0\ln\frac\Lambda E$$
>

確かに（上のくりこまれた結合定数と一致して）いることがわかる。分母は 0 になりうる：弱結合 $|g|N_0\ll1$ では、走る結合定数（running coupling）$g(E)$ は $E=E_\times=\Lambda\exp\big[\frac{1}{g(\Lambda)N_0}\big]\ll\Lambda$ で発散する $\Rightarrow$ ある種の不安定性が生じる。このとき $\Delta_0=2E_\times\ll\Lambda$。

$\Lambda\to\omega_D$ とすれば、$T=0$ の標準的な公式と一致する。 $\Delta_0$ を物理的意味をもつ量とみなすことができ、したがって有効ポテンシャルの $T=0$ 部分は

$$
\mathcal V_0(\Delta)=N_0\Delta^2\Big(\ln\frac{\Delta}{\Delta_0}-\frac12\Big)\qquad(\text{}\Delta=\Delta_0\text{ で最小}).
$$

これに $\mathcal V_T$ 部分を加えると：

$$
\frac{\mathcal V_{\text{eff}}(\Delta)}{N_0\Delta_0^2}=\Big(\frac{\Delta}{\Delta_0}\Big)^2\Big(\ln\frac\Delta{\Delta_0}-\frac12\Big)-4\frac{T}{\Delta_0}\int_0^\infty\frac{d\xi}{\Delta_0}\ln\big(1+e^{-\sqrt{\xi^2+\Delta^2}/T}\big).
$$

無次元量を定義する：$\delta=\Delta/\Delta_0$、$t=T/\Delta_0$、$v_{\text{eff}}=\mathcal V_{\text{eff}}/N_0\Delta_0^2$：

$$
v_{\text{eff}}(\delta)=\delta^2\Big(\ln\delta-\frac12\Big)-4t\int_0^\infty dx\,\ln\big(1+e^{-\sqrt{x^2+\delta^2}/t}\big).
$$

グラフを描くと、$t_c=T_c/\Delta_0\simeq0.57$ であることがわかる：

![図 9](/posts/finite-temperature-qft-note-10/fig_9.png)

厳密に計算することもできる：$\dfrac{\partial v_{\text{eff}}(\delta)}{\partial\delta}=0$（極値条件）とおくと、ギャップ方程式（$T\neq0$）が得られる：

$$
\int_0^\infty dx\Big[\frac{1}{\sqrt{x^2+1}}-\frac{1}{\sqrt{x^2+\delta^2}}\Big(1-\frac{2}{e^{\sqrt{x^2+\delta^2}/t}+1}\Big)\Big]=0 .
$$

> **【BCS 臨界温度】**
>
> $\delta=0$ を代入すると臨界温度が得られる：
> 
> $$\frac{T_c}{\Delta_0}=\frac{e^{\gamma_E}}{\pi}\simeq0.57 .$$
>

$T_c$ を測定すれば $\Delta_0$ が得られる。

## QCD の南部–Jona-Lasinio 模型（Nambu–Jona-Lasinio Model of QCD）

$$
\mathcal L_{\text{NJL}}=\bar\psi\big(i\gamma^\mu\partial_\mu-\hat m_q\big)\psi+G\big[(\bar\psi\psi)^2+(\bar\psi i\gamma_5\vec\tau\psi)^2\big],
$$

$$
\psi=\begin{pmatrix}u\\ d\end{pmatrix}\;(\text{{flavor}}),\qquad u=\begin{pmatrix}u_r\\ u_g\\ u_b\end{pmatrix},\;\;d=\begin{pmatrix}d_r\\ d_g\\ d_b\end{pmatrix}\;(\text{{color}}),
$$

$\hat m_q=\operatorname{diag}(m_u,m_d)$、$m_u\simeq m_d=m_0$ としてよい。

Lagrangian はカラー空間において $SU(3)_c$ 対称性をもつ。$m_0=0$ の理想的な状況（カイラル極限、chiral limit）では、フレーバー群のもとでの対称性がある：

$$
SU(2)_L\times SU(2)_R=SU(2)_V\times SU(2)_A:
$$

$$
\text{vector (isospin)}:\;\psi\to\exp\Big(i\vec\alpha\cdot\frac{\vec\tau}{2}\Big)\psi,\qquad
\text{axial (chiral)}:\;\psi\to\exp\Big(i\vec\alpha'\cdot\frac{\vec\tau}{2}\gamma_5\Big)\psi .
$$

Lagrangian の自由部分にはさらに $U(1)$ 対称性がある：

$$
\text{vector (baryon number)}:\;\psi\to\exp(i\theta)\psi,\qquad\text{axial (axial baryon number)}:\;\psi\to\exp(i\theta'\gamma_5)\psi .
$$

しかし相互作用は軸性バリオン数 $U(1)$ を破る。

$SU(2)_V$ については実験でアイソスピンパートナー（isospin partners）が観測されているが、$SU(2)_A$ に関係する「カイラルパートナー（chiral partner）」は観測されていない：

$$
\Rightarrow\quad SU(2)_L\times SU(2)_R\xrightarrow{\text{SSB}}SU(2)_V,
$$

**したがって 3 種類の Goldstone ボソンが存在するはずである**。 実験では見つかっていないが、クォークはわずかに質量をもつだけなので、クォーク質量を摂動とみなせば、QCD のフレーバー・カイラル対称性は SSB を起こしているとみなせる。

SSB は複合場において起こり、ここでは $\bar\psi\psi$ である。

相互作用：$\mathcal L_I=G\big[(\bar\psi\psi)^2+(\bar\psi i\gamma_5\vec\tau\psi)^2\big]$。 $G>0\Rightarrow$ クォークと反クォークの間の引力 $\Rightarrow$ BCS との類推から、$\langle\bar\psi\psi\rangle\neq0$ の SSB が起こると期待する $\Rightarrow$ BCS と同様に Hubbard–Stratonovich 変換を行い、 スカラー場 $\sigma$、$\vec\pi=(\pi_1,\pi_2,\pi_3)$ を導入する：

$$
Z=\int\!\mathcal D\bar\psi\mathcal D\psi\mathcal D\sigma\mathcal D\vec\pi\,\exp\Big\{\frac1\hbar S[\bar\psi,\psi,\sigma,\vec\pi]\Big\},\qquad
S=-\int_X\frac{\sigma^2+\vec\pi^2}{4G}+\int_X\bar\psi G^{-1}\psi,
$$

$$
G^{-1}=-\gamma^0\partial_\tau+i\vec\gamma\cdot\vec\nabla-m_0-\big[\sigma(X)+i\gamma_5\vec\tau\cdot\vec\pi(X)\big].
$$

フェルミ場を積分すると：

$$
Z=\int\!\mathcal D\sigma\mathcal D\vec\pi\,\exp\Big\{\frac1\hbar S_{\text{eff}}[\sigma,\vec\pi]\Big\},\qquad
S_{\text{eff}}[\sigma,\vec\pi]=-\int_X\frac{\sigma^2+\vec\pi^2}{4G}+\hbar\operatorname{Tr}\ln[G^{-1}] .
$$

**このとき $\sigma\sim\bar\psi\psi$ である。**$\sigma$ が非ゼロの期待値を獲得することを期待する $\Rightarrow\langle\bar\psi\psi\rangle\neq0$。 ここでも BCS と同様に、$\sigma$ をゼロモード $\varphi$ と量子揺らぎ $\tilde\sigma,\tilde{\vec\pi}$ に分ける：

$$
\sigma(X)=\varphi+\sqrt\hbar\,\tilde\sigma(X),\qquad\vec\pi=0+\sqrt\hbar\,\tilde{\vec\pi}(X).
$$

量子揺らぎを積分すると、有効作用が得られる：

$$
\exp\Big\{\frac1\hbar\Gamma[\varphi]\Big\}=\int\!\mathcal D\tilde\sigma\mathcal D\tilde{\vec\pi}\,\exp\Big\{\frac1\hbar S_{\text{eff}}[\sigma,\vec\pi]\Big\}.
$$

次の等式を用いて

$$
\operatorname{Tr}\ln G^{-1}=\operatorname{Tr}\ln\mathcal G_0^{-1}+\operatorname{Tr}\ln\big(1-\sqrt\hbar\,\mathcal G_0\Sigma\big),\qquad
\begin{cases}\mathcal G_0^{-1}=-\gamma^0\partial_\tau+i\vec\gamma\cdot\vec\nabla-(m_0+\varphi),\\ \Sigma=\tilde\sigma(X)+i\gamma_5\vec\tau\cdot\tilde{\vec\pi}(X),\end{cases}
$$

$\hbar$ の次数で展開する：

$$
\operatorname{Tr}\ln\big(1-\sqrt\hbar\,\mathcal G_0\Sigma\big)=-\sum_{n=1}^\infty\frac{\hbar^{n/2}}{n}\operatorname{Tr}(\mathcal G_0\Sigma)^n .
$$

$O(\hbar)$ までの 1 ループ近似では、$\mathcal V_{\text{eff}}(\varphi)$ は 3 つの項を含む：

\(i\) 古典部分 $O(\hbar^0)$：

$$
\mathcal V^{(0)}_{\text{eff}}(\varphi)=-\frac TV\Big[-\int_X\frac{\varphi^2}{4G}\Big]=\frac{\varphi^2}{4G}.
$$

$G>0$ なので、古典レベルの最小値は $\varphi=0$ にあり、ゆえにこのレベルでは SSB は起こらない。

\(ii\) 平均場部分 $O(\hbar^1)$：

$$
\mathcal V^{(1)}_{\text{eff,MF}}(\varphi)=-\frac TV\hbar\operatorname{Tr}\ln\mathcal G_0^{-1}.
$$

運動量空間では

$$
\det[-\beta\mathcal G_0^{-1}(K)]=\prod_{n,k}\Big(\frac{k_n^2+\vec k^2+M^2}{T^2}\Big)^{2N_cN_f},
$$

$$
\begin{aligned}
\mathcal V^{(1)}_{\text{eff,MF}}(\varphi)&=-2\hbar N_cN_f\frac TV\sum_{n,k}\ln\Big(\frac{k_n^2+\vec k^2+M^2}{T^2}\Big)\\
&\overset{\substack{\hbar=1\\ \text{Matsubara sum}}}{=}-2N_cN_f\int\!\frac{d^3k}{(2\pi)^3}\Big[E_k+2T\ln\big(1+e^{-E_k/T}\big)\Big],
\end{aligned}
$$

$$
E_k=\sqrt{k^2+M^2},\qquad M=m_0+\varphi .
$$

\(iii\) tree レベルの量子揺らぎ（Gauss 揺らぎ）：

$$
\mathcal V^{(1)}_{\text{eff,GF}}(\varphi)=\frac TV\frac\hbar2\operatorname{Tr}\ln[D_\sigma^{-1}]+\frac TV\frac{3\hbar}{2}\operatorname{Tr}\ln[D_\pi^{-1}],
$$

$D_\sigma$ と $D_\pi$ は $S$ の具体的な形から来ており、簡単にはならない。しかし平均場近似ではふつうこの項を無視する。したがって

$$
\mathcal V^{\text{MF}}_{\text{eff}}(\varphi)=\mathcal V^{(0)}_{\text{eff}}(\varphi)+\mathcal V^{(1)}_{\text{eff,MF}}(\varphi)
=\frac{\varphi^2}{4G}-2N_cN_f\int\!\frac{d^3k}{(2\pi)^3}\Big[E_k+2T\ln\big(1+e^{-E_k/T}\big)\Big].
$$

$m_0=0$ とすると、$M=m_0+\varphi=\varphi$ は完全に SSB によって生成される。ここでの $\int\frac{d^3k}{(2\pi)^3}E_k$ にもまだ紫外発散があるが、$\varphi^4$ 理論とは異なりここではくりこみ不可能（not renormalizable）であるため、カットオフを導入してモデルパラメータとして扱う必要がある。

4 次元でのカットオフ：

$$
\int\!\frac{d^3k}{(2\pi)^3}E_k=\int\!\frac{d^4K_E}{(2\pi)^4}\ln\big(K_E^2+M^2\big)\equiv I_{4D}(M),
$$

$$
I_{4D}(M)=\frac{1}{8\pi^2}\int_0^\Lambda d|K_E|\,|K_E|^3\ln\big(|K_E|^2+M^2\big).
$$

$m=M/\Lambda$ とおくと：

$$
I_{4D}(M)=\frac{\Lambda^4}{32\pi^2}\Big[m^2-m^4\ln\Big(1+\frac{1}{m^2}\Big)+\ln(1+m^2)\Big],
$$

> **【NJL 有効ポテンシャル（$T=0$、4 次元カットオフ）】**
> 
> $$\frac{\mathcal V_0(\varphi)}{\mathcal V_\Lambda}\equiv v_0(m)=\Big(\frac2g-1\Big)m^2-\ln(1+m^2)-m^4\ln\frac{m^2}{1+m^2},$$
> 
> $$\mathcal V_\Lambda\equiv\frac{N_cN_f\Lambda^4}{16\pi^2},\quad g\equiv\frac{N_cN_f}{2\pi^2}G\Lambda^2\;(\text{interaction strength}).$$
>

カイラル極限：$M=\varphi$、$m=\varphi/\Lambda$。

$v_0(m)$ の対称性の破れを解析する：この場合、$g$ がある臨界値 $g_c$ に達したときにのみ SSB が起こる（一方 BCS では任意に小さい $g$ でも SSB が起こる）。図から $g_c\simeq1$ であることがわかる：

![図 10](/posts/finite-temperature-qft-note-10/fig_10.png)

$g_c$ を解析的に決めることもできる：

$$
v_0(m)=2\Big(\frac1g-1\Big)m^2+\frac12m^4-m^4\ln m^2+O(m^6),
$$

$$
\frac{dv_0}{dm}=0\;\;\&\;\;m=0\;\Rightarrow\;g_c=1\quad\text{または}\quad G_c=\frac{2\pi^2}{N_cN_f\Lambda^2}.
$$

ここでは Fermi 面は関与しないが、BCS には Fermi 面がある。これが BCS（$g_c=0$）との違いの源である。

以上は $T$ に依存しない部分の結果、すなわちゼロ温度の結果である。次に有限温度での対称性の回復（2 次相転移）を考える：

$$
\frac{\mathcal V_{\text{eff}}(\varphi)}{\mathcal V_\Lambda}\equiv v(m)=v_0(m)+v_T(m),
$$

$$
\begin{aligned}
v_T(m)&=-32t\int_0^\infty dx\,x^2\ln\big(1+e^{-\sqrt{x^2+m^2}/t}\big),\qquad t\equiv T/\Lambda\\
&\overset{\text{}m\to0\text{ 付近で展開}}{=}v_T(0)+\Big(32\int_0^\infty dy\,\frac{y}{e^y+1}\Big)t^2m^2+O(m^4)
\overset{\text{near }T_c}{=}v_T(0)+\frac{8\pi^2}{3}t^2m^2+O(m^4),
\end{aligned}
$$

$$
\Rightarrow\quad v(m)=2\Big(\frac1g-1+\frac{4\pi^2}{3}t^2\Big)m^2+O(m^4,\,m^4\ln m^2),
$$

> **【NJL カイラル相転移温度】**
>
> $$t_c=\frac{T_c}{\Lambda}=\sqrt{\frac{3}{4\pi^2}\Big(1-\frac1g\Big)}$$
>

相図：

![図 11](/posts/finite-temperature-qft-note-10/fig_11.png)

## 6.5　汎関数くりこみ群（Functional Renormalization Group, FRG）

非摂動的（non-perturbative）であり、小さな結合定数に依存しない。

FRG $\to$ UV から出発して運動量スケールについて徐々に積分していく。FRG フロー方程式 $\to$ 有効作用を解く。 方程式は 1 ループの構造しかもたないが、FRG フローはすべての次数のすべてのダイアグラムを足し合わせる。

有効平均 1PI 作用（effective average 1PI action）$\Gamma_k[\varphi]$ は運動量スケール $k$ に依存する。FRG フロー方程式は運動量スケール $k$ を変数とする $\Gamma_k[\varphi]$ の微分方程式であり、その解は次を満たす：

1.  $k\to\Lambda$、$\Lambda$ は UV の運動量の中のあるスケール：$\Gamma_k[\varphi]$ は古典的な微視的作用（classic microscopic action）に収束する、

$$
\lim_{k\to\Lambda}\Gamma_k[\varphi]\equiv\Gamma_\Lambda[\varphi]=S[\varphi];
$$

2.  $k\to0$、IR 極限：$\Gamma_k[\varphi]$ は完全な 1PI 有効作用（full 1PI effective action）に収束し、熱揺らぎと量子揺らぎ（thermal & quantum fluctuations）をすべて含む、

$$
\lim_{k\to0}\Gamma_k[\varphi]=\Gamma[\varphi].
$$

### FRG フロー方程式

修正された生成汎関数（modified generating functional）：

$$
Z_k[J]=\int\!\mathcal D\phi\,\exp\Big\{S[\phi]+\Delta S_k[\phi]+\int_XJ(X)\phi(X)\Big\}=\exp\Big\{\Delta S_k\Big[\frac{\delta}{\delta J}\Big]\Big\}\underbrace{Z[J]}_{\text{usual generating functional}}.
$$

滑らかな IR レギュレータ項（smooth IR regulator term）：

$$
\Delta S_k[\phi]\equiv-\frac12\int_{X,Y}\phi(X)R_k(X,Y)\phi(Y)=-\frac12\sum_Q\phi_{-Q}\frac{R_k(q)}{T^2}\phi_Q .
$$

要請：$q\gg k$ のとき $R_k(q)\to0$、**これは $q\gg k$ の運動量モードがすでに FRG フローに寄与したことに相当する**；$q\ll k$ のとき $R_k(q)\sim k^2$、**これはまだ FRG フローに取り込まれていない $q\ll k$ のモードに人工的な質量（artificial mass）を与えることに相当する**。 例えば：

![図 12](/posts/finite-temperature-qft-note-10/fig_12.png)

$\Delta S_k$ の項を導入した後、いつもどおり、連結 $n$ 点関数の生成汎関数（generating functional for connected point functions）を導入する：

$$
W_k[J]\equiv\ln Z_k[J],
$$

$$
\text{one-point function}:\quad\frac{\delta W_k[J]}{\delta J(X)}=\langle\phi\rangle_{J,k}\equiv\varphi(X),
$$

**逆に、$\varphi(X)$ 場がわかっていれば $J(X)$ 場を逆算でき、このとき $J=J[\varphi]$ である。**

$$
\text{two-point function}:\quad G_k^{(2)}(X,Y)=\frac{\delta^2W_k[J]}{\delta J(X)\delta J(Y)}=\frac{\delta\varphi(X)}{\delta J(Y)}=\langle\phi(X)\phi(Y)\rangle_{J,k}-\varphi(X)\varphi(Y).
$$

$t\equiv\ln(k/\Lambda)$ を定義する（**パラメータの選び方を反映する**）：

$$
k\frac{\partial}{\partial k}=\frac{\partial}{\partial\ln(k/\Lambda)}\equiv\frac{\partial}{\partial t}.
$$

したがって

$$
\begin{aligned}
\frac{\partial W_k[J]}{\partial t}&=\frac{1}{Z_k[J]}\int\!\mathcal D\phi\,\frac{\partial\Delta S_k[\phi]}{\partial t}\,e^{S[\phi]+\Delta S_k[\phi]+\int_XJ\phi}\\
&=\frac{1}{Z_k[J]}\int\!\mathcal D\phi\,\Big[-\frac12\int_{X,Y}\phi(X)\frac{\partial}{\partial t}R_k(X,Y)\phi(Y)\Big]\times e^{S[\phi]+\Delta S_k[\phi]+\int_XJ\phi}\\
&=-\frac12\int_{X,Y}\Big[\partial_tR_k(X,Y)\underbrace{\frac{1}{Z_k[J]}\int\!\mathcal D\phi\,\phi(X)\phi(Y)\,e^{S[\phi]+\Delta S_k[\phi]+\int_XJ\phi}}_{\text{{two-point function の定義を利用}：}\langle\phi(X)\phi(Y)\rangle_{J,k}}\Big]\\
&=-\frac12\int_{X,Y}\partial_tR_k(X,Y)\,\langle\phi(X)\phi(Y)\rangle_{J,k}
=-\frac12\int_{X,Y}\partial_tR_k(X,Y)\big[G_k^{(2)}(Y,X)+\varphi(X)\varphi(Y)\big]\\
&=-\frac12\operatorname{Tr}_X\big[(\partial_tR_k)G_k^{(2)}\big]+\partial_t\big(\Delta S_k[\varphi]\big).
\end{aligned}
$$

（$\varphi$ はモデルパラメータ $k$ に依存せず、汎関数の引数として扱う。）

**1PI 有効平均作用**（1PI effective (average) action）を定義する：

$$
\Gamma_k[\varphi]\equiv W_k[J]-\Delta S_k[\varphi]-\int_XJ(X)\varphi(X).
$$

$\varphi(X)$ について汎関数微分（functional derivative）をとる：

$$
\frac{\delta\Gamma_k[\varphi]}{\delta\varphi(X)}=\int_Y\frac{\delta W_k[J]}{\delta J(Y)}\frac{\delta J(Y)}{\delta\varphi(X)}+\int_YR_k(X,Y)\varphi(Y)-\int_Y\frac{\delta J(Y)}{\delta\varphi(X)}\varphi(Y)-J(X)
$$

$$
=\int_YR_k(X,Y)\varphi(Y)-J(X),
$$

（$\langle\phi\rangle_{J,k}=\varphi$ を用いると、第 1 項と第 3 項が打ち消し合う。）さらに $\dfrac{\delta}{\delta\varphi(Y)}$ を作用させる：

$$
\frac{\delta J(X)}{\delta\varphi(Y)}=R_k(X,Y)-\Gamma_k^{(2)}(X,Y),\qquad\text{2-point vertex function}\quad\Gamma_k^{(2)}(X,Y)\equiv\frac{\delta^2\Gamma_k[\varphi]}{\delta\varphi(X)\delta\varphi(Y)} .
$$

$\Downarrow$

$$
\delta^{(4)}(X-Y)=\int_Z\frac{\delta J(X)}{\delta\varphi(Z)}\frac{\delta\varphi(Z)}{\delta J(Y)}=\int_Z\big[R_k(X,Z)-\Gamma_k^{(2)}(X,Z)\big]G_k^{(2)}(Z,Y)\qquad(\text{互いに逆}),
$$

したがって

$$
G_k^{(2)}=\big[R_k-\Gamma_k^{(2)}\big]^{-1} .
$$

固定された $\varphi$、したがって固定された $J[\varphi]$ に対して、平均 1PI 有効作用は次のフロー方程式を満たす：

$$
\frac{\partial\Gamma_k[\varphi]}{\partial t}=\frac{\partial W_k[J]}{\partial t}-\frac{\partial\Delta S_k[\varphi]}{\partial t}
=-\frac12\operatorname{Tr}_X\big[(\partial_tR_k)G_k^{(2)}\big]
=-\frac12\operatorname{Tr}_X\Big[(\partial_tR_k)\big[R_k-\Gamma_k^{(2)}\big]^{-1}\Big].
$$

> **【Wetterich 方程式（厳密）】**
> 
> $$\partial_t\Gamma_k[\varphi]=-\frac12\operatorname{Tr}\Big[(\partial_tR_k)\big[R_k-\Gamma_k^{(2)}\big]^{-1}\Big] \qquad\Longleftrightarrow\qquad \frac12\;\text{（1 ループ図：}\times\ \partial_tR_k\text{ の挿入、影付き頂点 }G_k^{(2)}\text{）}$$
>

$D_t^{-1}$ を $\Gamma_k^{(2)}$ の近似として用いると（すなわち $R_k-\Gamma_k^{(2)}\approx D_t^{-1}+R_k$）：

$$
\partial_t\Gamma_k[\varphi]=-\frac12\operatorname{Tr}\Big[(\partial_tR_k)\big[D_t^{-1}+R_k\big]^{-1}\Big]=-\frac12\partial_t\operatorname{Tr}\ln\big(D_t^{-1}+R_k\big).
$$

$t=-\infty\to t=0$ の積分を行う：

$$
\int_{-\infty}^{0}\partial_t\Gamma_k[\varphi]\,dt=S[\varphi]-\Gamma[\varphi]
=-\frac12\operatorname{Tr}\ln\big(D_t^{-1}+R_\infty\big)+\frac12\operatorname{Tr}\ln\big(D_t^{-1}+R_0\big)
=\frac12\operatorname{Tr}\ln D_t^{-1}+\text{const}.
$$

（無限大の）定数を無視すると

$$
\Gamma[\varphi]\simeq S[\varphi]-\frac12\operatorname{Tr}\ln D_t^{-1},
$$

このとき結果は 1 ループ近似となる。

## 参考文献

1.  何联毅（Lianyi He）. Finite Temperature Field Theory（课程录像）. 清华大学; bilibili BV12b4y1t7Sg.
