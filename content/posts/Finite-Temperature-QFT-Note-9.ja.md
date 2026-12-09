---
title: "🤠有限温度場の量子論ノート(9)｜プラズマ・BEC・BCS の集団励起と自発的対称性の破れ"
date: 2022-05-20T22:22:47+08:00
draft: false
math: true
tags: ["Finite-Temperature Field Theory", "Quantum Field Theory", "Path Integral", "Handwritten Notes"]
categories: ["Physics Notes"]
---

何週間もダラダラとサボってしまった。どうせ 5.20（中国のネットでいう告白の日）なんて自分には無縁なので、それなら更新でもしよう。

<!--more-->

前半では、前回の Matsubara 形式（Matsubara Formalism）と、それ以前のいくつかの Chapter で Hard Thermal Loop 近似（Hard Thermal Loop Approximation）を用いて計算した Hot QED の熱グリーン関数、および摂動論で計算した弱相互作用ボース場の熱グリーン関数を解析接続して遅延（Retarded）グリーン関数を求め、その極点の分散（dispersion）を解析することで、これらの系の集団励起のさまざまな性質を導く。Hot QED 中の光子はゼロ温度の光子とは異なり、縦（longitudinal）方向の自由度、すなわちプラズモン（plasmons）が加わる。フェルミオンにも対応する励起としてプラズミーノ（plasminos）がある。一方 BEC 系では、系に大域的 U(1) 対称性の破れ（global U(1) symmetry breaking）が起こるため、ギャップレス（gapless）で線形分散をもつ Goldstone モードが生じる。これが超流動の起源でもある。そして BCS 超伝導は、Cooper 対という複合ボソンの BEC とみなすことができる。

後半は最後の Section である相転移の理論のうち、自発的対称性の破れの部分である。場の非ゼロの期待値（系の自発的対称性の破れの程度を表す量、すなわち秩序変数）と量子ゆらぎ（quantum fluctuation）を分離し、量子ゆらぎの部分について経路積分を実行すると、秩序変数（と温度 T）のみに依存する有効ポテンシャルが得られる。Laplace の方法（Laplace Method）を用いると、熱力学極限では、秩序変数部分の経路積分（この段階で 1 次元積分しか残っていない）によって系は有効ポテンシャルの最小値に位置することになる。有効ポテンシャルの導出は完全に厳密であり（秩序変数の選び方が誤っていない限り）、したがって有効ポテンシャルを厳密に求めれば系の相転移の性質は完全に決まる。おなじみの Landau 理論（Landau Theory）は、実は有効ポテンシャルを秩序変数の 2 次・4 次の関数 $\mathcal{V}_{eff}(\varphi) \approx V_0 + \frac{1}{2} \alpha (T) \varphi^2 + \frac{1}{4} \beta(T) \varphi^4$ に展開したものであり、これは平均場理論の一つの普遍性クラスを与える。例えばこのクラスに属するモデルの臨界指数は $\beta \equiv 1/2$ である。第 2 小節では、生成汎関数を用いて有効ポテンシャルを導入する、もう一つの等価な方法を紹介する。こちらの方法はより一般的（general）で、系が空間依存する秩序（spatial dependent order）を形成する場合、例えば $\varphi = \varphi (X)$ のような場合も解析できる。

![](/posts/finite-temperature-qft-note-9/intro_2.jpg)

以下がノートの本文である：

**手書き原稿（PDF）：**[ftqft_09_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/ftqft_09/ftqft_09_handwritten.pdf)

**LaTeX 組版版（PDF）：**[ftqft_09_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/ftqft_09/ftqft_09_latex.pdf)

> 原文は知乎（中国語）に掲載：<https://zhuanlan.zhihu.com/p/517627086>

---

## 5.4　熱 QED における集団励起（Collective Excitations in Hot QED）

ここでは熱 QED における集団励起を調べる。まずは光子モード（photon mode）を議論する。

$\Delta^{\mu\nu}(Q)$ は生成汎関数から得られる：

$$
Z[J]=\int\!\mathcal D\bar\psi\,\mathcal D\psi\,\mathcal DA\,\mathcal D\bar C\,\mathcal DC\;\exp\Big[\int_X(\mathcal L_{\text{eff}}+J_\mu A^\mu)\Big],
$$

$$
\Delta^{\mu\nu}(\tau,\vec x;\tau',\vec x')=\frac{\delta^2W[J]}{\delta J_\mu(\tau,\vec x)\,\delta J_\nu(\tau',\vec x')}\bigg|_{J=0},\qquad
\Delta^{-1}_{\mu\nu}(Q)=\Delta^{-1}_{0,\mu\nu}(Q)+\Pi_{\mu\nu}(Q).
$$

縦 / 横（longitudinal / transverse）方向に分解する：$\Pi^{\mu\nu}(Q)=\Pi_T(Q)P_T^{\mu\nu}+\Pi_L(Q)P_L^{\mu\nu}$、

$$
\Rightarrow\quad\Delta^{\mu\nu}(Q)=\frac{P_T^{\mu\nu}}{Q^2+\Pi_T(Q)}+\frac{P_L^{\mu\nu}}{Q^2+\Pi_L(Q)}+\xi\frac{E^{\mu\nu}}{Q^2}.
$$

**HTL 近似**：

> **【HTL 自己エネルギー】**
> 
> $$\begin{cases} \Pi_T(Q)=-\dfrac{m_E^2}{2}\dfrac{q_0}{q}\Big[\Big(1-\dfrac{q_0^2}{q^2}\Big)H\Big(\dfrac{q_0}{q}\Big)+\dfrac{q_0}{q}\Big],\\[10pt] \Pi_L(Q)=-m_E^2\Big(1-\dfrac{q_0^2}{q^2}\Big)\Big[1-\dfrac{q_0}{q}H\Big(\dfrac{q_0}{q}\Big)\Big], \end{cases} \qquad H(x)=\frac12\ln\frac{x+1}{x-1},$$
>
> $q_0=-i\omega_l$、$\omega_l=2l\pi T$、$q=|\vec q|$、$m_E^2=e^2T^2/3$。
>

以上は**熱 GF** であり、$q_0=-i\omega_l\to\omega+i\epsilon$ とすると**遅延 GF** が得られる。

$$
H(x+i\delta)=\frac12\ln\frac{x+i\delta+1}{x+i\delta-1}=\frac12\ln\Big|\frac{x+1}{x-1}\Big|-i\frac\pi2\theta(1-x^2),
$$

したがって

$$
H\Big(\frac{\omega+i\epsilon}{q}\Big)=\frac12\ln\Big|\frac{\omega+q}{\omega-q}\Big|-i\frac\pi2\theta(q^2-\omega^2).
$$

$|\omega|< q$ の場合、$\Pi_T(Q)$、$\Pi_L(Q)$ の遅延部分は虚部をもつ $\Rightarrow$ これは熱 QED 中を伝播する光子の減衰（**Landau 減衰**（Landau damping））に対応する。

**まとめ**：熱 QED 中を伝播する光子には減衰がある（T、L モードともに）。

次に遅延 GF の極の分布を調べる $\Rightarrow$ 分散関係と減衰。

### 横励起（Transverse Excitation）

$$
\Delta_T(q_0,q)=-\frac{1}{Q^2+\Pi_T(Q)}=-\frac{1}{q_0^2-q^2+\Pi_T(q_0,q)},
$$

$$
q_0\to\omega+i\epsilon\ \Rightarrow\ \Delta^R_T(\omega,q)=-\frac{1}{\omega^2-q^2+\operatorname{Re}\Pi^R_T(\omega,q)+i\operatorname{Im}\Pi^R_T(\omega,q)} .
$$

$H\big(\frac{\omega+i\epsilon}{q}\big)=\frac12\ln\big|\frac{\omega+q}{\omega-q}\big|-i\frac\pi2\theta(q^2-\omega^2)$ を用いると、

$$
\begin{cases}
\operatorname{Re}\Pi^R_T(\omega,q)=-\dfrac{m_E^2}{2}\Big[\dfrac{\omega}{2q}\Big(1-\dfrac{\omega^2}{q^2}\Big)\ln\Big|\dfrac{\omega+q}{\omega-q}\Big|+\dfrac{\omega^2}{q^2}\Big],\\[10pt]
\operatorname{Im}\Pi^R_T(\omega,q)=\dfrac{\pi m_E^2}{8}\,\dfrac{\omega}{q}\Big(1-\dfrac{\omega^2}{q^2}\Big)\theta(q^2-\omega^2).
\end{cases}
$$

分散関係 $\Rightarrow$ 実部が 0：

$$
\omega_T^2(q)-q^2+\operatorname{Re}\Pi^R_T(\omega_T(q),q)=0
\iff x^2-1-\frac{m^2}{q^2}\Big[(1-x^2)\frac x2\ln\Big|\frac{x+1}{x-1}\Big|+x^2\Big]=0,
$$

ここで $x=\dfrac{\omega_T(q)}{q}$、$m^2=\frac12m_E^2=\frac16e^2T^2$。

- $\omega_T(q)$ と $-\omega_T(q)$ はともに解である $\Rightarrow$ 粒子–反粒子対称性（particle-anti-particle symmetry）；

- $\forall\,q/m$ に対して、つねに $|x|>1$ の解が存在する $\Rightarrow$ 減衰のない横励起（undamped transverse excitation）に対応する（HTL 近似の範囲で）。

小さい $q$ での横モードの分散：

$$
\omega_T^2(q)\simeq\frac23m^2+\frac65q^2=\omega_p^2+\frac65q^2\quad\to\ \text{プラズマ振動（plasma oscillations）},
$$

$$
\omega_p=\sqrt{\tfrac23}\,m=\frac{m_E}{\sqrt3}=\frac13eT\qquad\text{（{プラズマ周波数}（plasma frequency））}.
$$

大きい $q$ での横モードの分散：$\omega_T^2(q)\simeq q^2+m^2$。

**スペクトル密度**：

$$
\rho_T(\omega,q)\equiv2\operatorname{Im}\Delta_T(\omega+i\epsilon,q)
=2\pi Z_T(q)\underbrace{\big[\delta(\omega-\omega_T(q))-\delta(\omega+\omega_T(q))\big]}_{\text{離散スペクトル}}+\underbrace{C_T(\omega,q)}_{\text{連続スペクトル}} .
$$

留数（residue）：

$$
Z_T(q)=\frac{\omega_T(q)\,[\omega_T^2(q)-q^2]}{3\omega_p^2\omega_T^2(q)-[\omega_T^2(q)-q^2]^2}
=\begin{cases}\dfrac{1}{2\omega_p}\Big(1-\dfrac{4q^2}{5\omega_p^2}\Big), & q\ll m,\\[10pt] \dfrac{1}{2q}, & q\gg m.\end{cases}
$$

$q\gg m$ のときは光子に近づき、このとき $\rho_T(\omega,q)\to\rho_0(\omega,q)=\dfrac\pi q\big[\delta(\omega-q)-\delta(\omega+q)\big]$ も成り立つ。

### 縦励起（Longitudinal Excitation）

自由理論（純粋な光子場）では、縦光子は伝播しない（longitudinal photon doesn’t propagate）： $\Delta_L(q_0,q)=-1/q^2$ であり、縦モードは物理的ではない。熱 QED に対しては、HTL を用いると

$$
\Delta_L(q_0,q)=-\frac{1}{q^2+2m^2\big[1-\frac{q_0}{q}H\big(\frac{q_0}{q}\big)\big]},
$$

$q_0=\omega+i\epsilon$ とおくと：

$$
\Delta^R_L(\omega,q)=-\frac{1}{q^2+2m^2\Big(1-\dfrac{\omega}{2q}\ln\Big|\dfrac{\omega+q}{\omega-q}\Big|\Big)+i\pi m^2\dfrac\omega q\,\theta(q^2-\omega^2)}.
$$

実部 $=0$ から分散関係が得られる：

$$
1+\frac{2m^2}{q^2}\Big(1-\frac x2\ln\Big|\frac{x+1}{x-1}\Big|\Big)=0,\qquad x\equiv\omega_L(q)/q .
$$

$\Rightarrow$ 任意の $q/m$ に対して、$|x|>1$ の解がつねに存在する（$|\omega_L|>q$）$\Rightarrow$ 減衰のない縦モード（undamped longitudinal mode）がつねに存在する。

同様に小さい $q$ / 大きい $q$ の極限で展開すると：

$$
\begin{cases}\omega_L^2(q)\simeq\omega_p^2+\frac35q^2, & \text{small }q\text{ limit},\\[4pt] \omega_L(q)\simeq q\Big(1+2\exp\Big(-\dfrac{q^2}{m^2}-2\Big)\Big), & \text{large }q\text{ limit}.\end{cases}
$$

![図 1](/posts/finite-temperature-qft-note-9/fig_1.png)

*図中の表記：更快接近 = より速く近づく*

小さい $q$ の極限では：  
横モード $\to$ 光子（photons）  
縦モード $\to$ **プラズモン（plasmons）**

縦モードのスペクトル密度も計算できる：

$$
\rho_L(\omega,q)=2\pi Z_L(q)\big[\delta(\omega-\omega_L(q))-\delta(\omega+\omega_L(q))\big]+C_L(\omega,q),
$$

$$
Z_L(q)=\frac{\omega_L(q)\,[\omega_L^2(q)-q^2]}{q^2\,[q^2+2m^2-\omega_L^2(q)]}
=\begin{cases}\dfrac{\omega_p}{2q^2}\Big(1-\dfrac{3q^2}{10\omega_p^2}\Big), & q\ll m,\\[10pt] \dfrac{2q}{m^2}\exp\Big(-\dfrac{q^2}{m^2}-2\Big), & q\gg m.\end{cases}
$$

大きい $q$ の行は、上の $\omega_L$ を代入したものである。**重み（weight）が指数関数的に減衰することがわかる $\to$ このとき縦モードはもはや物理的ではない。**

**まとめ**：

1.  横モードについて：$T=0$ では横モードのみが物理的；$T\neq0$、$q\gg m$ でも横モードのみが物理的だが、このときゲージ不変な質量（gauge-invariant mass）をもつ。

2.  縦モードについて：$T\neq0$、$q\gg m$ のとき縦モードは脱結合（decoupled）する；しかし $q$ が小さい（$q\ll m$）ときは、横モードと同じくらい重要である（plasmons）。

3.  QCD でも同様の結果が得られ、$m_E^2=\frac13g^2T^2$ である。

### フェルミオンモード（Fermionic Mode）

続いてフェルミオンモードを議論する：

$$
S(P)=\frac{1}{S_0^{-1}(P)+\Sigma(P)},\qquad S_0^{-1}(P)=M-\not{P},\qquad\Sigma(P)\ \text{は 1PI 自己エネルギー}.
$$

高温で $M\to0$ とし、HTL 近似を用いる：

> **【フェルミオンの HTL 伝播関数】**
> 
> $$\Sigma(p_0,\vec p)=\frac{m_f^2}{p}\Big\{\gamma_0H\Big(\frac{p_0}{p}\Big)+\vec\gamma\cdot\hat p\Big[1-\frac{p_0}{p}H\Big(\frac{p_0}{p}\Big)\Big]\Big\},\qquad m_f^2=\frac18e^2T^2,$$
> 
> $$S(P)=-\frac{1}{\not{P}-\Sigma(P)}=-\frac{1}{A_0\gamma_0-A_s\vec\gamma\cdot\hat p},$$
> 
> $$A_0(p_0,p)=p_0-\frac{m_f^2}{p}H\Big(\frac{p_0}{p}\Big),\qquad A_s(p_0,p)=p+\frac{m_f^2}{p}\Big[1-\frac{p_0}{p}H\Big(\frac{p_0}{p}\Big)\Big].$$
>

エネルギー射影演算子（energy projector）を用いると：

$$
S(P)=\Delta_+(p_0,p)\,\frac{\gamma_0-\vec\gamma\cdot\hat p}{2}+\Delta_-(p_0,p)\,\frac{\gamma_0+\vec\gamma\cdot\hat p}{2},
$$

$$
\Delta_\pm(p_0,p)=-\frac{1}{A_0(p_0,p)\mp A_s(p_0,p)}=-\frac{1}{p_0\mp p-\frac{m_f^2}{p}\Big[\Big(1\mp\frac{p_0}{p}\Big)H\Big(\frac{p_0}{p}\Big)\pm1\Big]}.
$$

これは熱伝播関数での結果である。ここで解析接続を行う：

$$
\Delta^R_\pm(\omega,p)=\Delta_\pm(p_0\to\omega+i\epsilon,p)=-\frac{1}{\omega\mp p-\frac{m_f^2}{p}\Big[\Big(1\mp\frac{\omega}{p}\Big)H\Big(\frac{\omega+i\epsilon}{p}\Big)\pm1\Big]}.
$$

同じく $H\big(\frac{\omega+i\epsilon}{q}\big)=\frac12\ln\big|\frac{\omega+q}{\omega-q}\big|-i\frac\pi2\theta(q^2-\omega^2)$ を用いる。

$$
\operatorname{Re}\Delta^R_+(\omega,p)=-\operatorname{Re}\Delta^R_-(-\omega,p),\qquad\operatorname{Im}\Delta^R_+(\omega,p)=\operatorname{Im}\Delta^R_-(-\omega,p),
$$

より、$[\Delta^R_+(\omega,p)]^{-1}=0$ $\Rightarrow$ 2 つの解 $\omega=\omega_+(p)$、$\omega=-\omega_-(p)$ をもつ（$\omega_\pm(p)>0$）； 上のパリティ（parity）の性質から、$[\Delta^R_-]^{-1}=0$ の解は $\omega=\omega_-(p)$、$\omega=-\omega_+(p)$ である。

**質量ゼロの理論のカイラル不変性（chirality invariance）は有限温度でも成り立つ**：$\Sigma(P)$、$S(P)$ は $\gamma_5$ と反交換する。

$$
\text{helicity / chirality}:\ \chi=\pm1\ \to\ \omega_\pm(p);\qquad \chi=-1\ \text{の解}\ \Rightarrow\ \begin{cases}\text{antifermion holes}\\ \text{{plasminos}}\end{cases}
$$

**小さい / 大きい運動量極限での分散則**（dispersion laws at small / large $p$ limit）：

$$
\omega_\pm(p)\simeq m_f\pm\tfrac13p\quad(p\ll m_f);\qquad
\begin{cases}\omega_+(p)\simeq p+\dfrac{m_f^2}{p}, & p\gg m_f,\\[8pt] \omega_-(p)\simeq p+2p\exp\Big(-\dfrac{2p^2}{m_f^2}-1\Big), & p\gg m_f,\end{cases}
$$

$\omega_-$ はすぐに $p$ に近づく。

**スペクトル関数**（spectral function）：

$$
\rho_\pm(\omega,p)\equiv2\operatorname{Im}\Delta_\pm(\omega+i\epsilon,p)=2\pi\big[Z_\pm(p)\delta(\omega-\omega_\pm(p))+Z_\mp(p)\delta(\omega+\omega_\mp(p))\big]+C_\pm(\omega,p),
$$

$$
Z_\pm(p)=\frac{\omega_\pm^2(p)-p^2}{2m_f^2}:\qquad
p\ll m_f:\ Z_\pm(p)\simeq\frac12\pm\frac{p}{3m_f};
$$

$$
p\gg m_f:\ \begin{cases}Z_+(p)\simeq1+\dfrac{m_f^2}{2p^2}\Big(1-\ln\dfrac{2p^2}{m_f^2}\Big),\\[8pt] Z_-(p)\simeq\dfrac{2p^2}{m_f^2}\exp\Big(-\dfrac{2p^2}{m_f^2}-1\Big).\end{cases}
$$

離散スペクトルの重み $Z_\pm(p)$ からわかるように：$p\ll m_f$ に対しては $\omega_+(p)$ と $\omega_-(p)$ は同じくらい重要であり；$p\gg m_f$ に対しては $\omega_-(p)$ が脱結合（decouple）する。

**注意（Remarks）**：

1.  光子 / フェルミオンの集団モードには類似性がある：横光子と $\chi=1$ のフェルミオンは硬い運動量（hard momentum）では真空と似ており；一方、縦光子と $\chi=-1$ のフェルミオンは脱結合する（これも真空と似ている）。

2.  有限温度の理論では、光子 / 質量ゼロのフェルミオンは $eT$ のオーダーの熱質量（thermal mass）を獲得するが、$T=0$ のゲージ不変性とカイラル対称性は破れていない。

## 5.5　超流体における集団励起（Collective Excitations in Superfluids）

本節では弱相互作用の BEC と強相互作用の BCS を考察する。 **共通点は大域的 $U(1)$ 対称性の破れ（global $U(1)$ symmetry breaking、粒子数保存に対応）$\Rightarrow$ 質量ゼロのボソンモード（massless bosonic mode、すなわち Goldstone モード）である。**

### 弱相互作用ボース気体（Weakly Interacting Bose gas）

$$
\mathcal L=\psi^*\Big(i\frac{\partial}{\partial t}+\frac{\nabla^2}{2m}\Big)\psi-\frac g2(\psi^*\psi)^2,
$$

$g>0$ $\Rightarrow$ s 波チャネルでの斥力的な 2 体相互作用（repulsive 2-body interaction in s-wave channel）であり、$g$ は摂動にすぎないと仮定する。

$$
Z=\int\!\mathcal D\psi^*\mathcal D\psi\;\exp\Big[\int_0^\beta\!d\tau\int\!d^3x\,(\mathcal L+\mu\psi^*\psi)\Big]=\int\!\mathcal D\psi^*\mathcal D\psi\;\exp\{-S[\psi^*,\psi]\},
$$

$$
S=\int_X\Big[\psi^*\Big(\frac{\partial}{\partial\tau}-\frac{\nabla^2}{2m}-\mu\Big)\psi+\frac g2(\psi^*\psi)^2\Big].
$$

$g=0$ のときは相互作用のない BEC で、$T_c$ が存在する；$g>0$ のときも $T_c$ は存在するはずだが、小さな補正を受ける。

ラグランジアン（Lagrangian）は大域的 $U(1)$ 対称性 $\psi\to e^{i\alpha}\psi$、$\psi^*\to\psi^*e^{-i\alpha}$ をもつ；しかし BEC 状態では、大域的 $U(1)$ 対称性に SSB が起こる $\Rightarrow$ 非ゼロの期待値

$$
\langle\psi(\tau,\vec x)\rangle_\beta=\psi_0\neq0,\qquad\langle\psi^*(\tau,\vec x)\rangle_\beta=\psi_0^*\neq0 .
$$

一様な（homogeneous）BEC 状態では、$\psi_0$ は $\vec x$ によらない。

$$
\begin{cases}\psi(\tau,\vec x)=\psi_0+\phi(\tau,\vec x),\\ \psi^*(\tau,\vec x)=\psi_0^*+\phi^*(\tau,\vec x),\end{cases}\qquad
\phi,\phi^*\ \text{は量子ゆらぎ（quantum fluctuation）},
$$

$\phi$、$\phi^*$ はゼロモード（zero mode）をもたず、大域的 $U(1)$ 対称性ももたない。量子ゆらぎのべきで展開すると：

$$
S=S_0+S_1+S_2+S_3+S_4,
$$

$$
\begin{aligned}
S_0&=\beta V\Big(-\mu|\psi_0|^2+\frac g2|\psi_0|^4\Big),\\
S_1&=(-\mu+g|\psi_0|^2)\int_0^\beta\!d\tau\int\!d^3x\,(\psi_0^*\phi+\psi_0\phi^*),\\
S_2&=\int_0^\beta\!d\tau\int\!d^3x\,\Big[\phi^*\Big(\frac{\partial}{\partial\tau}-\frac{\nabla^2}{2m}-\mu\Big)\phi+\frac g2\big(\psi_0^2\phi^{*2}+\psi_0^{*2}\phi^2+4|\psi_0|^2\phi^*\phi\big)\Big],\\
S_3&=\int_0^\beta\!d\tau\int\!d^3x\;g(\psi_0\phi^*+\psi_0^*\phi)|\phi|^2,\\
S_4&=\int_0^\beta\!d\tau\int\!d^3x\;\frac g2(\phi^*\phi)^2 .
\end{aligned}
$$

$\psi_0$：**秩序変数**（order parameter）。$\psi_0$ を厳密に定義するために：

$$
\psi_0=\langle\psi(\tau,\vec x)\rangle_\beta=\lim_{j\to0}\lim_{V\to\infty}\frac{\int\mathcal D\psi^*\mathcal D\psi\;\psi(\tau,\vec x)\,e^{-S[j]}}{\int\mathcal D\psi^*\mathcal D\psi\;e^{-S[j]}},\qquad
S[j]=S-\int_0^\beta\!d\tau\int\!d^3x\,(j\psi+j^*\psi^*),
$$

$j\to0$：摂動（外部ソース）；$V\to\infty$：熱力学極限（先にとる）。

**場の Fourier 変換**：

$$
\psi(\tau,\vec x)=\frac{1}{\sqrt V}\sum_{n,\vec q}e^{i\omega_n\tau+i\vec q\cdot\vec x}\psi(\omega_n,\vec q),\qquad
\psi^*(\tau,\vec x)=\frac{1}{\sqrt V}\sum_{n,\vec q}e^{-i\omega_n\tau-i\vec q\cdot\vec x}\psi^*(\omega_n,\vec q).
$$

SSB のもとで $\psi_0=\lim_{V\to\infty}\frac{1}{\sqrt V}\psi(0,\vec 0)$；量子ゆらぎは**ゼロモードを含まない**：

$$
\phi(\tau,\vec x)=\frac{1}{\sqrt V}\sum_{n\neq0}\sum_{\vec q\neq0}e^{i\omega_n\tau+i\vec q\cdot\vec x}\phi(\omega_n,\vec q),\qquad
\phi^*(\tau,\vec x)=\frac{1}{\sqrt V}\sum_{n\neq0}\sum_{\vec q\neq0}e^{-i\omega_n\tau-i\vec q\cdot\vec x}\phi^*(\omega_n,\vec q).
$$

したがって $S_1=0$（ゼロモードと非ゼロモードは直交する）、

$$
Z=e^{-S_0}\int\!\mathcal D\phi^*\mathcal D\phi\;\exp(-S_2-S_3-S_4).
$$

$S_3$、$S_4$ の部分は計算できないので、近似を行う。$T=0$ のときは最も粗い**平均場近似**（mean-field approximation）が使える：

$$
Z\simeq e^{-S_0}\ \Rightarrow\ \frac{\Omega_0}{V}=-\mu|\psi_0|^2+\frac g2|\psi_0|^4 .
$$

$\Omega_0$ を最小化する $\Rightarrow$ $|\psi_0|^2=\mu/g$、$\Omega_0(\mu)/V=-\mu^2/2g$、$n=-\frac1V\frac{\partial\Omega_0}{\partial\mu}=\mu/g$。 $g=\frac{4\pi a}{m}$ とおき、$a>0$ を s 波散乱長（s-wave scattering length）とすると、$T=0$ の弱相互作用 BEC の Bogoliubov 状態方程式が得られる：

> **【Bogoliubov 状態方程式（$T=0$）】**
> 
> $$\mu=\frac{4\pi an}{m},\qquad p=\mathcal E=\frac{2\pi an^2}{m}.$$
>

しかし MF は集団励起の情報を与えない。そこで $S_2$ を加える（MF approx.）：

$$
Z\simeq e^{-S_0}\int\!\mathcal D\phi^*\mathcal D\phi\;e^{-S_2[\phi^*,\phi]},
$$

$S_2$ は上と同じ。FT のもとで次のように表せる

$$
S_2=\frac\beta2\sum_Q\big(\phi^*(Q)\ \ \phi(-Q)\big)\,M(Q)\begin{pmatrix}\phi(Q)\\ \phi^*(-Q)\end{pmatrix},\qquad
M(Q)=\begin{pmatrix}M_{11}(Q)&M_{12}(Q)\\ M_{21}(Q)&M_{22}(Q)\end{pmatrix},
$$

$$
M_{11}(Q)=M_{22}(-Q)=i\omega_n+\epsilon_q-\mu+2g|\psi_0|^2,\qquad M_{12}(Q)=g\psi_0^2,\qquad M_{21}(Q)=g\psi_0^{*2}.
$$

**熱伝播関数**：

$$
D(Q)=\frac{1}{\omega_n^2+E_q^2}\begin{pmatrix}M_{22}(Q)&-M_{12}(Q)\\ -M_{21}(Q)&M_{11}(Q)\end{pmatrix},\qquad
E_q=\sqrt{(\epsilon_q-\mu+2g|\psi_0|^2)^2-g^2|\psi_0|^4}.
$$

**演算子形式**：

$$
D(\tau,\vec x;\tau',\vec x')=\Big\langle T_\tau\begin{pmatrix}\hat\phi(\tau,\vec x)\hat\phi^\dagger(\tau',\vec x')&\hat\phi(\tau,\vec x)\hat\phi(\tau',\vec x')\\ \hat\phi^\dagger(\tau,\vec x)\hat\phi^\dagger(\tau',\vec x')&\hat\phi^\dagger(\tau,\vec x)\hat\phi(\tau',\vec x')\end{pmatrix}\Big\rangle .
$$

虚時間経路積分では、生成汎関数を用いて次のように得られる：

$$
Z[j^*,j]=\int\!\mathcal D\psi^*\mathcal D\psi\;e^{-S[j^*,j]},\qquad
D_{11}(\tau,\vec x;\tau',\vec x')=\frac{\delta^2\ln Z[j^*,j]}{\delta j(\tau,\vec x)\,\delta j^*(\tau',\vec x')}\bigg|_{j=0}.
$$

熱伝播関数を解析接続 $-i\omega_n\to\omega+i\epsilon$ すると：

$$
D^R(\omega,\vec q)\sim\frac{1}{(\omega+i\epsilon)^2-E_q^2}\begin{pmatrix}M_{22}&-M_{12}\\ -M_{21}&M_{11}\end{pmatrix},
$$

対応する極は $\omega(q)=E_q=\sqrt{(\epsilon_q-\mu+2g|\psi_0|^2)^2-g^2|\psi_0|^4}$ であり、**しかも減衰しないモードである**。

$\psi_0$ を MF の段階で決めるなら $g|\psi_0|^2=\mu$（実際には $S_0+S_2$ を合わせて自己無撞着に決めるべきである）であり、

> **【Bogoliubov 励起スペクトル】**
> 
> $$E_q=\sqrt{(\epsilon_q+\mu)^2-\mu^2}=\sqrt{\epsilon_q(\epsilon_q+2\mu)} .$$
>

小さい $|\vec q|$ $\to$ 線形分散 $E_q\simeq\sqrt{\mu/m}\,|\vec q|=c|\vec q|$、$c=\sqrt{\mu/m}$； 大きい $|\vec q|$ $\to$ 2 次の分散 $E_q\simeq\epsilon_q=\frac{q^2}{2m}$。

**Gauss 近似（Gaussian approximation）.** 化学ポテンシャル $\mu$ は 2 次の理論（quadratic theory）ではまだ決まらない。経路積分を実行すると：

$$
p(\mu)=p_0(\mu)+p_2(\mu),\qquad p_0=\frac{\mu^2}{2g}\ \text{（MF 部分から）},\qquad p_2(\mu)=\frac12\int\!\frac{d^3q}{(2\pi)^3}\,(\epsilon_q+\mu-E_q).
$$

$\mu$ は最終的に粒子数保存から決まる：

$$
n=\frac{\partial p(\mu)}{\partial\mu}=\frac\mu g+\frac12\int\!\frac{d^3q}{(2\pi)^3}\Big(1-\frac{\epsilon_q}{E_q}\Big).
$$

UV 発散はくりこみで取り除ける：裸の斥力（bare repulsion）$g$ と物理的な散乱長 $a$ の間のくりこみ関係

$$
\frac1g=\frac{m}{4\pi a}-\int\!\frac{d^3q}{(2\pi)^3}\,\frac{1}{2\epsilon_q}
\ \Rightarrow\ n=\frac{m\mu}{4\pi a}+\frac12\int\!\frac{d^3q}{(2\pi)^3}\Big[\Big(1-\frac{\epsilon_q+\mu}{E_q}\Big)+\mu\Big(\frac{1}{E_q}-\frac{1}{\epsilon_q}\Big)\Big].
$$

から

$$
n=\frac{m\mu}{4\pi a}-\frac{4(m\mu)^{3/2}}{3\pi^2}\qquad\Rightarrow\ \text{これは }na^3\text{ のべき級数で展開できる：}
$$

1.  0 次近似：$\mu(n)=4\pi an/m$；

2.  1 次近似：**Lee–Huang–Yang 補正**（Lee-Huang-Yang correction）

$$
\mu(n)=\frac{4\pi an}{m}\Big[1+\frac{32}{3\sqrt\pi}(na^3)^{1/2}\Big].
$$

### 超流動フェルミ気体（Superfluid Fermi gas）

$$
\mathcal L=\sum_{\sigma=\uparrow,\downarrow}\bar\psi_\sigma\Big(i\frac{\partial}{\partial t}+\frac{\nabla^2}{2m}\Big)\psi_\sigma-g\,\bar\psi_\uparrow\bar\psi_\downarrow\psi_\downarrow\psi_\uparrow .
$$

**くりこみ**：裸の結合（bare coupling）$g$ と物理的な散乱長 $a$ の関係。**Lippmann–Schwinger 方程式**（Lippmann-Schwinger Eqn.）：

$$
T_{2B}^{-1}(E)=\frac1g-B(E),
$$

$E=k^2/m$ は重心系（C.O.M.）での散乱エネルギーである。2 粒子バブル関数（2-particle bubble function）

$$
B(E)=\int\!\frac{d^3p}{(2\pi)^3}\,\frac{1}{E+i\epsilon-2\epsilon_p}\qquad\text{（UV 発散がある。相互作用に由来）}.
$$

カットオフ（cutoff）を導入する：

$$
B(E)=-\frac{m\Lambda}{2\pi^2}+\frac{m}{4\pi}\sqrt{-m(E+i\epsilon)}+O\Big(\frac1\Lambda\Big)
\ \Rightarrow\ \text{}g\text{ は発散するはず}\ \Rightarrow\ g=g(\Lambda).
$$

散乱振幅（scattering amplitude）：

$$
f(k)=\frac{m}{4\pi}\,\frac{1}{\frac1g+\frac{m\Lambda}{2\pi^2}-\frac{m}{4\pi}\sqrt{-m(E+i\epsilon)}}
=\frac{1}{\frac{4\pi}{m}\big(\frac1g+\frac{m\Lambda}{2\pi^2}\big)+ik}.
$$

低エネルギー極限では s 波散乱振幅 $f(k)=\dfrac{1}{1/a+ik}$ となるので、比較すると

$$
\frac{1}{g(\Lambda)}=\frac{m}{4\pi a}-\frac{m\Lambda}{2\pi^2}=\frac{m}{4\pi a}-\int\!\frac{d^3p}{(2\pi)^3}\,\frac{\theta(\Lambda-|\vec p|)}{2\epsilon_p}.
$$

この関係を用いて、架空の結合定数（imaginary coupling const）$g$ を物理的な $a$ に置き換え、発散を取り除く。

> **【くりこみ関係】**
> 
> $$\frac1g=\frac{m}{4\pi a}-\int\!\frac{d^3p}{(2\pi)^3}\,\frac{1}{2\epsilon_p}.$$
>

その後、虚時間経路積分の計算を行う：

$$
Z=\int\!\mathcal D\bar\psi_\uparrow\mathcal D\psi_\uparrow\mathcal D\bar\psi_\downarrow\mathcal D\psi_\downarrow\;\exp\{-S[\bar\psi_\sigma,\psi_\sigma]\},
$$

$$
S[\bar\psi_\sigma,\psi_\sigma]=\int_0^\beta\!d\tau\int\!d^3x\,\Big[\sum_{\sigma=\uparrow,\downarrow}\bar\psi_\sigma\Big(\frac{\partial}{\partial\tau}-\frac{\nabla^2}{2m}-\mu\Big)\psi_\sigma+g\,\bar\psi_\uparrow\bar\psi_\downarrow\psi_\downarrow\psi_\uparrow\Big].
$$

BCS では、$\psi_\sigma$ 場そのものが非ゼロの期待値をもつのではなく、複合場（composite field）

$$
\langle\psi_\downarrow\psi_\uparrow\rangle=\langle\bar\psi_\uparrow\bar\psi_\downarrow\rangle^*\neq0
$$

が期待値をもつ $\Rightarrow$ **フェルミオン対の凝縮（condensation of fermion pairs、Cooper 対）**。

4 体相互作用を分解（decompose）するには、**Hubbard–Stratonovich 変換**（Hubbard-Stratonovich transformation）を使えばよい：

$$
\exp\Big\{-\int\!d^4X\,g\,\bar\psi_\uparrow\bar\psi_\downarrow\psi_\downarrow\psi_\uparrow\Big\}
=\int\!\mathcal D\Phi^*\mathcal D\Phi\;\exp\Big\{\int\!d^4X\Big[\frac{|\Phi|^2}{g}\pm\big(\Phi^*\psi_\downarrow\psi_\uparrow+\Phi\bar\psi_\uparrow\bar\psi_\downarrow\big)\Big]\Big\},
$$

運動方程式（equation of motion）：$\Phi(X)=g\,\psi_\downarrow(X)\psi_\uparrow(X)$、$\Phi^*(X)=g\,\bar\psi_\uparrow(X)\bar\psi_\downarrow(X)$。

**Nambu–Gorkov スピノル**（Nambu-Gorkov spinor）を用いると、式をよりコンパクトに書ける：

$$
\bar\psi(X)=\big(\bar\psi_\uparrow(X)\ \ \psi_\downarrow(X)\big),\qquad\psi(X)=\begin{pmatrix}\psi_\uparrow(X)\\ \bar\psi_\downarrow(X)\end{pmatrix}.
$$

このとき

$$
Z=\int\!\mathcal D\bar\psi\,\mathcal D\psi\,\mathcal D\Phi^*\mathcal D\Phi\;\exp\{-S'[\bar\psi,\psi,\Phi^*,\Phi]\},
$$

$$
S'=\int\!d^4X\Big[-\frac{|\Phi(X)|^2}{g}+\bar\psi(X)G^{-1}(X)\psi(X)\Big],\qquad
G^{-1}(X)=\begin{pmatrix}\partial_\tau-\frac{\nabla^2}{2m}-\mu&\Phi(X)\\ \Phi^*(X)&\partial_\tau+\frac{\nabla^2}{2m}+\mu\end{pmatrix}.
$$

このとき $\bar\psi$、$\psi$ 場の経路積分は 2 次形式になり、積分できる：

$$
Z=\int\!d\Phi^*d\Phi\;\det[M_F(X,X')]\exp\Big\{\int\!d^4X\,\frac{|\Phi(X)|^2}{g}\Big\},\qquad M_F(X,X')=G^{-1}(X)\,\delta^{(4)}(X-X'),
$$

（$A=\exp(\ln A)$、$\det A=\exp(\operatorname{Tr}\ln A)$）したがって

> **【対場の有効作用】**
> 
> $$Z=\int\!d\Phi^*d\Phi\;\exp\{-S_{\text{eff}}[\Phi^*,\Phi]\},\qquad S_{\text{eff}}=-\int\!d^4X\,\frac{|\Phi(X)|^2}{g}-\operatorname{Tr}\ln[M_F(X,X')],$$
>
> $\operatorname{Tr}$ は汎関数トレース（functional trace）で、Nambu–Gorkov 空間と座標空間の両方に作用する。
>

### 鞍点近似 / 平均場近似（Saddle point Approximation / MF Approx.）

以上の議論はすべて厳密に成り立つ：フェルミオンの問題（fermionic problem）$\Rightarrow$ ボソンの問題（bosonic problem）。しかし厳密に解けないという問題は解決していない。 最も簡単な近似——鞍点有効作用（saddle point effective action）：

$$
Z=\int\!\mathcal D\Phi^*\mathcal D\Phi\;\exp\{-S_{\text{eff}}[\Phi^*,\Phi]\}\simeq\exp\{-S_{\text{eff}}[\Delta^*,\Delta]\},
$$

**鞍点 $\Delta$、$\Delta^*$ は $\Phi$、$\Phi^*$ 場の期待値に対応する**：$\Delta=\langle\Phi(\tau,\vec x)\rangle_\beta$、$\Delta^*=\langle\Phi^*(\tau,\vec x)\rangle_\beta$。

これは $\bar\psi\psi$ 場について積分する前に、対場（pair field）を $\Delta$、$\Delta^*$ に置き換えることと等価である：

$$
Z=\int\!\mathcal D\bar\psi\,\mathcal D\psi\;\exp\{-S_0\},
$$

$$
\text{MF action}:\quad S_0=\int_0^\beta\!d\tau\int\!d^3x\,\Big[-\frac{|\Delta|^2}{g}+\bar\psi(X)G_0^{-1}(X)\psi(X)\Big],
$$

$$
G_0^{-1}=\begin{pmatrix}\partial_\tau-\frac{\nabla^2}{2m}-\mu&\Delta\\ \Delta^*&\partial_\tau+\frac{\nabla^2}{2m}+\mu\end{pmatrix}.
$$

MF 作用（MF action）が得られたら、経路積分を実行できる。FT：

$$
\psi(\tau,\vec x)=\frac{1}{\sqrt V}\sum_{n,\vec k}e^{ik_n\tau+i\vec k\cdot\vec x}\psi_K,\qquad
\bar\psi(\tau,\vec x)=\frac{1}{\sqrt V}\sum_{n,\vec k}e^{-ik_n\tau-i\vec k\cdot\vec x}\bar\psi_K,\qquad k_n=(2n+1)\pi T,
$$

$$
S_0=-\beta V\frac{|\Delta|^2}{g}+\sum_{K,K'}\bar\psi_K D_{KK'}\psi_{K'},\qquad
\begin{cases}D_{KK'}=\beta G_0^{-1}(K)\,\delta^{(4)}_{K,K'},\\[2pt] G_0^{-1}(K)=\begin{pmatrix}ik_n+\xi_k&\Delta\\ \Delta^*&ik_n-\xi_k\end{pmatrix},\\[2pt] \xi_k=\epsilon_k-\mu,\end{cases}
$$

$$
\Rightarrow\quad G_0(K)=-\frac{1}{k_n^2+E_k^2}\begin{pmatrix}ik_n-\xi_k&-\Delta\\ -\Delta^*&ik_n+\xi_k\end{pmatrix},\qquad E_k=\sqrt{\xi_k^2+|\Delta|^2}.
$$

上式の右下の成分は $G_0^{-1}$ の逆行列から書いたものである。解析接続 $-ik_n\to\omega+i\epsilon$ を行うと極 $\omega=\pm E_k$ が得られる： フェルミ超流動におけるフェルミオン励起（fermionic excitation in fermionic superfluidity）。

**経路積分の結果**（$T=0$）：

$$
\frac{\Omega_0}{V}=-\frac{|\Delta|^2}{g}+\int\!\frac{d^3k}{(2\pi)^3}\,(\xi_k-E_k).
$$

$|\Delta|^2$ について最小化（minimize）し、くりこみ関係を代入する：

$$
\frac1g=-\int\!\frac{d^3k}{(2\pi)^3}\,\frac{1}{2E_k}
\ \xrightarrow{\ \text{くりこみ関係}\ }\ \frac{m}{4\pi a}+\int\!\frac{d^3k}{(2\pi)^3}\Big(\frac{1}{2E_k}-\frac{1}{2\epsilon_k}\Big)=0 ,
$$

化学ポテンシャルは粒子数保存から決まる：

$$
n=-\frac1V\frac{\partial\Omega_0}{\partial\mu}=\int\!\frac{d^3k}{(2\pi)^3}\Big(1-\frac{\xi_k}{E_k}\Big).
$$

2 式を連立する $\Rightarrow$ $(\Delta,\mu)$ が求まる。

### ボソン励起（Bosonic Excitation）

$$
\Phi=\Delta+\phi(\tau,\vec x),\qquad\Phi^*=\Delta^*+\phi^*(\tau,\vec x),
$$

したがって

$$
S_{\text{eff}}[\Phi,\Phi^*]=\underbrace{S^{(0)}}_{\beta\Omega_0}+\underbrace{S^{(1)}}_{=0}+S^{(2)}+\cdots
\quad\Rightarrow\quad Z\simeq e^{-S^{(0)}}\int\!\mathcal D\phi\,\mathcal D\phi^*\;\exp\{-S^{(2)}[\phi,\phi^*]\}.
$$

$S^{(2)}$ を求めるには、$\phi$、$\phi^*$ を FT し、$S_{\text{eff}}$ に代入して 2 次の項を探せばよい：

$$
\phi(\tau,\vec x)=\frac{1}{\sqrt V}\sum_{l\neq0}\sum_{\vec q\neq0}e^{iq_l\tau+i\vec q\cdot\vec x}\phi(Q),\qquad
\phi^*(\tau,\vec x)=\frac{1}{\sqrt V}\sum_{l\neq0}\sum_{\vec q\neq0}e^{-iq_l\tau-i\vec q\cdot\vec x}\phi^*(Q),
$$

$$
S_{\text{eff}}=-\beta V\frac{|\Delta|^2}{g}-\frac1g\sum_Q\phi^*(Q)\phi(Q)-\operatorname{Tr}\ln\big[\beta(G^{-1})_{KK'}\big],
$$

$$
(G^{-1})_{K,K'}=G_0^{-1}(K)\delta_{KK'}-(\Sigma_\phi)_{KK'},\qquad
(\Sigma_\phi)_{K,K'}=-\frac{1}{\sqrt V}\big[\sigma_+\phi(K-K')+\sigma_-\phi^*(K'-K)\big],
$$

$\sigma_\pm=\frac12(\sigma_1\pm i\sigma_2)$（Nambu–Gorkov 空間に作用する）。Taylor 展開を用いると：

$$
\operatorname{Tr}\ln[\beta G^{-1}]=\operatorname{Tr}\ln[\beta G_0^{-1}]+\operatorname{Tr}\ln[1-G_0\Sigma_\phi]=\operatorname{Tr}\ln[\beta G_0^{-1}]-\sum_{n=1}^\infty\frac1n\operatorname{Tr}(G_0\Sigma_\phi)^n .
$$

$S^{(2)}$ は Gauss 型の項であり、次のように書ける

$$
S^{(2)}=\frac\beta2\sum_Q\big(\phi^*(Q)\ \ \phi(-Q)\big)\,M(Q)\begin{pmatrix}\phi(Q)\\ \phi^*(-Q)\end{pmatrix},\qquad
M(Q)=\begin{pmatrix}M_{11}(Q)&M_{12}(Q)\\ M_{21}(Q)&M_{22}(Q)\end{pmatrix},
$$

$$
M_{11}(Q)=M_{22}(-Q)=-\frac1g+\frac{1}{\beta V}\sum_K\big[G^0_{11}(K+Q)G^0_{22}(K)\big],
$$

$$
M_{12}(Q)=M_{21}(Q)=\frac{1}{\beta V}\sum_K\big[G^0_{12}(K+Q)G^0_{12}(K)\big].
$$

Matsubara 和をとると

$$
\begin{aligned}
M_{11}(q_l,\vec q)&=-\frac1g-\frac1V\sum_{\vec k}\Big(\frac{u_+^2u_-^2}{iq_l+E_++E_-}-\frac{v_+^2v_-^2}{iq_l-E_+-E_-}\Big),\\
M_{12}(q_l,\vec q)&=\frac1V\sum_{\vec k}\Big(\frac{u_+v_+u_-v_-}{iq_l-E_+-E_-}-\frac{u_+v_+u_-v_-}{iq_l+E_++E_-}\Big),
\end{aligned}
$$

添字 $\pm$ は運動量 $\vec k\pm\vec q/2$ を表し、$u_k^2=\frac12\big(1+\frac{\xi_k}{E_k}\big)$、$v_k^2=\frac12\big(1-\frac{\xi_k}{E_k}\big)$。

> **【対ゆらぎの熱 GF と Goldstone モード】**
> 
> $$D(Q)=\frac{1}{\det[M(Q)]}\begin{pmatrix}M_{22}(Q)&-M_{12}(Q)\\ -M_{21}(Q)&M_{11}(Q)\end{pmatrix},$$
>
> 極 $\Rightarrow$ 励起：$\det[M^R(\omega(\vec q),\vec q)]=0$。
>
> **$\Delta$ を MF レベルで決めるなら $\det[M^R(0,\vec 0)]=0$ $\Rightarrow$ ギャップのない（gapless）Goldstone モード。**

## Chap 6. 熱的相転移（Thermal Phase Transition）

## 6.1　期待値、ゼロモードと有効ポテンシャル（Expectation Value, Zero Mode & Effective Potential）

$\phi^4$ ラグランジアンに対して、$m^2<0$ のとき相転移（**SSB**）が起こる：

$$
\mathcal L[\phi]=\frac12\partial_\mu\phi\,\partial^\mu\phi-\frac12m^2\phi^2-\lambda\phi^4,\qquad S[\phi]=\int_X\mathcal L[\phi].
$$

SSB の厳密な定義：

$$
\langle\phi\rangle=\lim_{J\to0}\lim_{V\to\infty}\frac{\int_p\mathcal D\phi\;\phi\,\exp\{S[\phi]+\int_XJ\phi\}}{\int_p\mathcal D\phi\;\exp\{S[\phi]+\int_XJ\phi\}},
$$

先に熱力学極限（thermodynamic limit）をとり、それから微小な外場を加える。このとき実スカラー場の $\mathbb Z_2$ 対称性に SSB が起こる。

しかし上の定義ではほとんど計算できない。また $\lambda$ が小さくても摂動的には解けない $\Rightarrow$ 非摂動的（non-perturbative）な方法で解く必要がある。

SSB がすでに起こっていると仮定する：

$$
\phi(X)=v+\sigma(X),\qquad\sigma\ \text{は量子ゆらぎ（quantum fluctuation）、ゼロモードなし}.
$$

このとき

$$
\begin{aligned}
\mathcal L[\sigma]&=\frac12\partial_\mu(v+\sigma)\,\partial^\mu(v+\sigma)-\frac12m^2(v+\sigma)^2-\lambda(v+\sigma)^4\\
&=\frac12\partial_\mu\sigma\,\partial^\mu\sigma-\frac12(m^2+12\lambda v^2)\sigma^2-4\lambda v\sigma^3-\lambda\sigma^4\underbrace{-(m^2+4\lambda v^2)v\sigma}_{\text{線形項、積分すると 0}}-U(v),
\end{aligned}
$$

ツリーレベルのポテンシャル（tree-level potential）：$U(v)=\frac12m^2v^2+\lambda v^4$。

Fourier 変換：

$$
\phi(X)=\sqrt{\frac\beta V}\sum_Ke^{-iK\cdot X}\phi_K,\qquad\sigma(X)=\sqrt{\frac\beta V}\sum_{K\neq0}e^{-iK\cdot X}\sigma_K
\quad\Rightarrow\quad\sigma_K=\phi_K,\quad v=\sqrt{\frac\beta V}\,\phi_0 .
$$

$$
\int_p\mathcal D\phi\ \to\ \int_{-\infty}^{+\infty}\!d\phi_0\prod_{K\neq0}\int_{-\infty}^{+\infty}\!d\operatorname{Re}\phi_K\int_{-\infty}^{+\infty}\!d\operatorname{Im}\phi_K ,
$$

$$
Z=\int_{-\infty}^{+\infty}\!d\phi_0\Big(\prod_{K\neq0}\int_{-\infty}^{+\infty}\!d\operatorname{Re}\phi_K\int_{-\infty}^{+\infty}\!d\operatorname{Im}\phi_K\;\exp\{S[\phi]\}\Big)
=\sqrt{VT}\int_{-\infty}^{+\infty}\!d\varphi\;\exp\Big[-\frac VT\mathcal V_{\text{eff}}(\varphi)\Big],
$$

> **【有効ポテンシャル】**
> 
> $$\begin{aligned} \exp\Big[-\frac VT\mathcal V_{\text{eff}}(\varphi)\Big]&\equiv\prod_{K\neq0}\int_{-\infty}^{+\infty}\!d\operatorname{Re}\sigma_K\int_{-\infty}^{+\infty}\!d\operatorname{Im}\sigma_K\;\exp\{S[\varphi+\sigma]\},\\ \mathcal V_{\text{eff}}(\varphi)&\equiv-\frac TV\ln\Big[\prod_{K\neq0}\int\!d\operatorname{Re}\sigma_K\int\!d\operatorname{Im}\sigma_K\;\exp\{S[\varphi+\sigma]\}\Big]\equiv-\frac TV\ln\int\!\mathcal D\sigma\;e^{S[\varphi+\sigma]} . \end{aligned}$$
>

$\mathcal V_{\text{eff}}$ は**有効ポテンシャル**（effective potential）である。**Laplace の方法**（Laplace method）を用いる：

$f(x_0)=\min_{x\in(a,b)}f(x)$ かつ $f''(x_0)>0$ ならば

$$
\lim_{n\to\infty}\frac{\int_a^b\exp[-nf(x)]}{\exp[-nf(x_0)]\sqrt{\frac{2\pi}{nf''(x_0)}}}=1,
$$

すなわち $n\to\infty$ のとき $\int_a^b\exp(-nf(x))\simeq\exp(-nf(x_0))\sqrt{2\pi/(nf''(x_0))}$ となる。

![図 2](/posts/finite-temperature-qft-note-9/fig_2.png)

$Z$（$\mathbb Z_2$ 対称性：$\mathcal V_{\text{eff}}(\varphi)=\mathcal V_{\text{eff}}(-\varphi)$）に対して：

$$
Z=\sqrt{VT}\int_{-\infty}^{+\infty}\!d\varphi\;\exp\Big(-\frac VT\mathcal V_{\text{eff}}\Big)=2\sqrt{VT}\int_0^\infty\!d\varphi\;\exp\Big(-\frac VT\mathcal V_{\text{eff}}(\varphi)\Big),
$$

$V\to\infty$ のとき

$$
Z=\sqrt{\frac{8\pi T^2}{\mathcal V''_{\text{eff}}(\bar\varphi)}}\;\exp\Big[-\frac VT\mathcal V_{\text{eff}}(\bar\varphi)\Big],\qquad\bar\varphi>0\ \text{は極小点（minimum）}.
$$

熱力学ポテンシャル / 自由エネルギー密度（thermodynamical potential / free energy density）：

$$
f(T)\equiv-\lim_{V\to\infty}\frac TV\ln Z=\mathcal V_{\text{eff}}(\bar\varphi)\qquad\text{（定数項は }V\to\infty\text{ により 0 に近づく）}.
$$

$\bar\varphi$ も $T$ に依存する $\Rightarrow$ $\bar\varphi\equiv\bar\varphi(T)$；$\mathcal V_{\text{eff}}$ の形も $T$ に依存する $\Rightarrow$ $\mathcal V_{\text{eff}}(\varphi)\equiv\mathcal V_{\text{eff}}(\varphi;T)$。したがって $f(T)=\mathcal V_{\text{eff}}(\bar\varphi(T);T)$、

$$
\frac{df}{dT}=\underbrace{\frac{\partial\mathcal V_{\text{eff}}(\varphi;T)}{\partial\varphi}\Big|_{\varphi=\bar\varphi}}_{=0\ (\bar\varphi\ \text{は}\ \mathcal V_{\text{eff}}\ \text{minimum})}\frac{d\bar\varphi(T)}{dT}+\frac{\partial\mathcal V_{\text{eff}}(\varphi;T)}{\partial T}\Big|_{\varphi=\bar\varphi}
\quad\Rightarrow\quad\frac{df}{dT}=\frac{\partial\mathcal V_{\text{eff}}(\varphi;T)}{\partial T}\Big|_{\varphi=\bar\varphi},
$$

$\Rightarrow$ $\mathcal V_{\text{eff}}$ が相転移の性質を完全に反映する。 $\mathcal V_{\text{eff}}\equiv-\frac TV\ln\int\mathcal D\sigma\,e^{S[\varphi+\sigma]}$ は解析的とみなしてよい。

- **1 次相転移**：$\frac{df(T)}{dT}$ が跳ぶ $\Rightarrow$ $\bar\varphi(T)$（秩序変数）が跳ぶ。

- **2 次相転移**：$\frac{d^2f(T)}{dT^2}$ が跳ぶ。

$$
\frac{d^2f(T)}{dT^2}=\frac{\partial^2\mathcal V_{\text{eff}}(\varphi;T)}{\partial T^2}\Big|_{\varphi=\bar\varphi}+\frac{\partial^2\mathcal V_{\text{eff}}(\varphi;T)}{\partial\varphi\,\partial T}\Big|_{\varphi=\bar\varphi}\frac{d\bar\varphi(T)}{dT},
$$

$\Rightarrow$ $\mathcal V_{\text{eff}}$ が解析的と仮定しているので、$\frac{d\bar\varphi(T)}{dT}$ が跳び、$\bar\varphi(T)$ は連続である。

**臨界指数**：

$$
\bar\varphi(T)\sim|T-T_c|^\beta,\quad T\to T_c^-;\qquad\chi(T)=\frac{\partial\bar\varphi(T)}{\partial j}\Big|_{j=0}\sim|T-T_c|^{-\gamma},\quad T\to T_c^- .
$$

以上より、$\mathcal V_{\text{eff}}\equiv-\frac TV\ln\int d\sigma\,e^{S[\varphi+\sigma]}$ を求めれば系の相転移の情報は完全に決まる。近似的な方法としては：

1.  **Landau 理論**：$\mathcal V_{\text{eff}}$ の形を $\mathcal V_{\text{eff}}(\varphi;T)=\mathcal V_0+\frac{r(T)}{2}\varphi^2+\frac u4\varphi^4$、$r(T)\propto T-T_c$ と仮定すると、$\beta=\frac12$ が計算できる。

2.  $\mathcal V_{\text{eff}}$ は $\lambda$ の次数で展開できる：最低次 $\Rightarrow$ 古典ポテンシャル（classical potential）；高次の項 $\Rightarrow$ 量子補正（quantum correction）。

### $\mathcal V_{\text{eff}}$ の計算

$$
\mathcal L[\sigma;\varphi]=\frac12\partial_\mu\sigma\,\partial^\mu\sigma-\frac12M^2(\varphi)\sigma^2-4\lambda\varphi\sigma^3-\lambda\sigma^4-U(\varphi)=\mathcal L_0+\mathcal L_I-U(\varphi),
$$

$\mathcal L_0$ は自由部分、$\mathcal L_I$ は相互作用部分；$M^2(\varphi)=m^2+12\lambda\varphi^2$、ツリーレベルのポテンシャル $U(\varphi)=\frac12m^2\varphi^2+\lambda\varphi^4$。

$$
\Rightarrow\quad\mathcal V_{\text{eff}}(\varphi)=U(\varphi)-\frac TV\ln\Big[\int\!\mathcal D\sigma\;e^{S_0[\sigma]+S_I[\sigma]}\Big].
$$

$S_0[\sigma]$ を自由理論として展開することもできるが、$M^2$ には $\lambda$ 依存性がある。$\lambda$ の展開を行う：

$$
\mathcal V_{\text{eff}}(\varphi)=\underbrace{\mathcal V^{(0)}_{\text{eff}}(\varphi)}_{U(\varphi),\ \text{classical potential}}+\underbrace{\mathcal V^{(1)}_{\text{eff}}(\varphi)}_{-\frac TV\ln[\int\mathcal D\sigma\,e^{S_0[\sigma]}],\ \text{one-loop correction}}+\mathcal V^{(2)}_{\text{eff}}(\varphi)+\cdots
$$

$S_0[\sigma]$ は Gauss 型なので厳密に解ける：

$$
\mathcal V^{(1)}_{\text{eff}}(\varphi)=\frac12\frac TV\ln\det\nolimits_K\Big(\frac{D_0^{-1}}{T^2}\Big)=\frac12\frac TV\sum_K\ln\Big[\frac{D_0^{-1}(K)}{T^2}\Big],\qquad D_0(K)=\frac{1}{\omega_n^2+k^2+M^2(\varphi)} .
$$

Matsubara 和をとり、$\sum_{\vec k}$ を積分に置き換えると：

> **【1 ループ有効ポテンシャル】**
> 
> $$\mathcal V^{(1)}_{\text{eff}}(\varphi)=\int\!\frac{d^3k}{(2\pi)^3}\Big[\frac{E_k}{2}+T\ln\big(1-e^{-E_k/T}\big)\Big],\qquad E_k=\sqrt{k^2+M^2(\varphi)} .$$
>

$E_k$ には $\varphi$ 依存性があるので、$\int\frac{d^3k}{(2\pi)^3}\frac{E_k}{2}$ の発散する真空項は直接捨てることができず、**慎重にくりこみを行う必要がある**。

その後の項：

$$
\sum_{n=2}^\infty\mathcal V^{(n)}_{\text{eff}}(\varphi)=-\frac TV\big\langle e^{S_I}-1\big\rangle_{0,\ \text{connected \& 1PI}}=-\frac TV\sum_{n=1}^\infty\frac{1}{n!}\big\langle S_I^n\big\rangle_{0,\ \text{connected \& 1PI}} .
$$

### $O(N)$ 線形 $\sigma$ モデル

実スカラー場は $\mathbb Z_2$ 対称性しかもたない。**$O(N)$ 線形 $\sigma$ モデル**（$O(N)$ linear sigma model）に対しては：

$$
\boldsymbol\phi^T(X)=(\phi_1(X),\dots,\phi_N(X)),\qquad\mathcal L=\frac12\partial_\mu\boldsymbol\phi^T\partial^\mu\boldsymbol\phi-\frac12m^2\boldsymbol\phi^T\boldsymbol\phi-\lambda(\boldsymbol\phi^T\boldsymbol\phi)^2 .
$$

任意の $R_{ij}\in O(N)$ をとると、$\boldsymbol\phi\to R\boldsymbol\phi$、$\mathcal L$ は不変であり、したがって $O(N)$ 対称性をもつ。 $m^2<0$ のときも SSB が起こり、$O(N)$ 対称性より、一般性を失わず

$$
\boldsymbol v^T=(0,0,\dots,v),\qquad\boldsymbol\phi^T=(\pi_1,\pi_2,\dots,v+\sigma).
$$

とおける。したがって $O(N)\to O(N-1)$ となり、同時に $n_G$ 個の Goldstone モードが現れる：

$$
n_G=\#\ \text{of broken generators}=\frac{N(N-1)}{2}-\frac{(N-1)(N-2)}{2}=N-1 .
$$

実スカラー場と同様に解析することもできる。

## 6.2　1 粒子既約形式（One-Particle-Irreducible Formalism）

$\mathcal V_{\text{eff}}(\varphi)\equiv-\frac TV\ln\big[\int\mathcal D\sigma\,e^{S[\varphi+\sigma]}\big]$ 以外に、1PI 形式（1PI formalism）は**有効ポテンシャルを導入する等価な方法**を与える。

**生成汎関数 $Z[J]$ の復習**：

$$
Z[J]\equiv\int\!\mathcal D\phi\;\exp\Big\{S[\phi]+\int_XJ(X)\phi(X)\Big\},\qquad
\langle\phi(X_1)\cdots\phi(X_n)\rangle=\frac1Z\frac{\delta^nZ[J]}{\delta J(X_1)\cdots\delta J(X_n)}\bigg|_{J=0}.
$$

連結生成汎関数（connected generating functional）$W[J]\equiv\ln Z[J]$：

$$
\langle\phi(X_1)\cdots\phi(X_n)\rangle_{\text{conn}}=\frac{\delta^nW[J]}{\delta J(X_1)\cdots\delta J(X_n)}\bigg|_{J=0}.
$$

$\varphi(X)\equiv\dfrac{\delta W[J]}{\delta J(X)}=\langle\phi(X)\rangle_J$ を定義し、**Legendre 変換**（Legendre transformation）を行う：

> **【1PI 有効作用】**
> 
> $$\Gamma[\varphi]\equiv W[J]-\int_XJ(X)\frac{\delta W[J]}{\delta J(X)}=W[J]-\int_XJ(X)\varphi(X).$$
>

$W[J]$ の変数を $J$ から $\varphi(X)$ に変え、もとの $J$ は $\varphi$ の汎関数 $J=J[\varphi]$ となる。具体的には $\varphi=\delta W/\delta J$ という関係で定義される：$W[J]$ が既知なら、$\varphi(X)$ を使って $J(X)$ を解くことができる。

$$
\begin{aligned}
\frac{\delta\Gamma[\varphi]}{\delta\varphi(X)}&=\frac{\delta W[J]}{\delta\varphi(X)}-\int_Y\frac{\delta J(Y)}{\delta\varphi(X)}\varphi(Y)-\int_YJ(Y)\frac{\delta\varphi(Y)}{\delta\varphi(X)},\\
\frac{\delta W[J]}{\delta\varphi(X)}&=\int_Y\frac{\delta W[J]}{\delta J(Y)}\frac{\delta J(Y)}{\delta\varphi(X)}=\int_Y\varphi(Y)\frac{\delta J(Y)}{\delta\varphi(X)},\qquad
\frac{\delta\varphi(Y)}{\delta\varphi(X)}=\delta^{(4)}(X-Y),
\end{aligned}
$$

したがって

$$
\frac{\delta\Gamma[\varphi]}{\delta\varphi(X)}=-J(X).
$$

外場が $J\to0$ のとき $\dfrac{\delta\Gamma[\varphi]}{\delta\varphi(X)}=0$（安定状態、stable state）であり、$\Gamma[\varphi]$ は $\varphi$ 場に関する一つの作用である： (1) $\varphi(X)=\varphi$ は $X$ によらない；(2) $\varphi(X)$ は $X$ に依存する。例えばソリトン（soliton）。 6.1 との違い：6.1 では $X$ によらないゼロモードがあると直接仮定したが、ここでは $\varphi$ が $X$ 依存性をもってよい。

(1) $\varphi(X)=\varphi$ の場合は、有効ポテンシャルを定義できる

$$
\Gamma[\varphi]=-\int_X\mathcal V_{\text{eff}}(\varphi)=-\frac VT\mathcal V_{\text{eff}}(\varphi)\qquad\text{（}\delta\Gamma/\delta\varphi=0\text{ は極値条件に対応）},
$$

$$
\Gamma[\bar\varphi]=W[0]=\ln Z[0],\qquad\mathcal V_{\text{eff}}(\bar\varphi)=-\frac TV\ln Z[0]\equiv f(T)\quad(J=0).
$$

**6.1 での $\mathcal V_{\text{eff}}$ の議論より、この極値は大域的最小値（global minimum）であり、したがって 6.1 の議論と等価である。**

### 生成汎関数としての $\Gamma[\varphi]$（$\Gamma[\varphi]$ as generating functional）

$$
\frac{\delta^n\Gamma[\varphi]}{\delta\varphi(X_1)\cdots\delta\varphi(X_n)}\bigg|_{\varphi=\bar\varphi}=\langle\phi(X_1)\cdots\phi(X_n)\rangle_{\text{1PI}} .
$$

**1PI $n$ 点バーテックス関数**（1PI $n$-point vertex functions）を定義する：

$$
\Gamma^{(n)}(X_1,X_2,\dots,X_n)\equiv\frac{\delta^n\Gamma[\varphi]}{\delta\varphi(X_1)\delta\varphi(X_2)\cdots\delta\varphi(X_n)},
$$

$$
\bar\Gamma^{(n)}(X_1,X_2,\dots,X_n)\equiv\frac{\delta^n\Gamma[\varphi]}{\delta\varphi(X_1)\delta\varphi(X_2)\cdots\delta\varphi(X_n)}\bigg|_{\varphi=\bar\varphi}.
$$

連結 $n$ 点 GF（connected $n$-point GF）：

$$
G^{(n)}(X_1,X_2,\dots,X_n)\equiv\frac{\delta^nW[J]}{\delta J(X_1)\delta J(X_2)\cdots\delta J(X_n)},
$$

$$
\bar G^{(n)}(X_1,X_2,\dots,X_n)\equiv\frac{\delta^nW[J]}{\delta J(X_1)\delta J(X_2)\cdots\delta J(X_n)}\bigg|_{J=0}.
$$

$\Gamma^{(n)}$ を用いると、有効作用は $\varphi(X)$ で展開できる（$\varphi=0$ のまわりで展開）：

$$
\Gamma[\varphi]=\sum_{n=1}^\infty\frac{1}{n!}\int_{X_1,\dots,X_n}\Gamma^{(n)}(X_1,\dots,X_n)\,\varphi(X_1)\cdots\varphi(X_n)\qquad\text{（}n=0\text{ の項は無関係な定数）}.
$$

$\bar\varphi$ のまわりで展開することもできる。$\Delta\varphi(X)\equiv\varphi(X)-\bar\varphi$ とおくと：

$$
\Gamma[\varphi]=\Gamma[\bar\varphi]+\sum_{n=1}^\infty\frac{1}{n!}\int_{X_1\cdots X_n}\bar\Gamma^{(n)}(X_1,\dots,X_n)\,\Delta\varphi(X_1)\cdots\Delta\varphi(X_n).
$$

**ここで $\Gamma[\varphi]$ の汎関数微分を次数ごとに調べる。**

$$
\Gamma^{(1)}(X)=\frac{\delta\Gamma[\varphi]}{\delta\varphi(X)}=-J(X),
$$

$$
\begin{aligned}
\frac{\delta\Gamma^{(1)}(X)}{\delta J(Y)}=-\delta^{(4)}(X-Y)&=\frac{\delta}{\delta J(Y)}\Big(\frac{\delta\Gamma[\varphi]}{\delta\varphi(X)}\Big)
\overset{\text{chain rule}}{=}\int_Z\frac{\delta\varphi(Z)}{\delta J(Y)}\frac{\delta^2\Gamma[\varphi]}{\delta\varphi(Z)\delta\varphi(X)}\\
&=\int_Z\frac{\delta^2W[J]}{\delta J(Y)\delta J(Z)}\frac{\delta^2\Gamma[\varphi]}{\delta\varphi(Z)\delta\varphi(X)}=\int_ZG^{(2)}(Y,Z)\,\Gamma^{(2)}(Z,X),
\end{aligned}
$$

> **【$G^{(2)}$ と $\Gamma^{(2)}$ は互いに逆】**
> 
> $$\int_ZG^{(2)}(Y,Z)\,\Gamma^{(2)}(Z,X)=-\delta^{(4)}(X-Y).$$
>

$J=0$ のとき $D(X,Y)=\bar G^{(2)}(X,Y)\equiv G^{(2)}(X,Y)|_{J=0}$ であり、したがって $\Gamma^{(2)}$ は完全伝播関数（full propagator）の逆である（with factor $-1$）：

$$
\Gamma^{(2)}(X,Y)\big|_{\varphi=\bar\varphi}\equiv\bar\Gamma^{(2)}(X,Y)=-D^{-1}(X,Y)\qquad\text{（外場なし、}\varphi=\bar\varphi\text{ の基底状態に対応）}.
$$

また

$$
\begin{aligned}
D^{-1}(X,Y)&=D_0^{-1}(X,Y)+\Pi(X,Y)=-\bar\Gamma^{(2)}(X,Y)=D_0^{-1}[1+D_0\Pi],\\
\Rightarrow\ D&=[1+D_0\Pi]^{-1}D_0=D_0-D_0\Pi D_0+D_0\Pi D_0\Pi D_0-\cdots,
\end{aligned}
$$

より、ここで

$$
\bar\Gamma^{(2)}=\frac{\delta^2\Gamma[\varphi]}{\delta\varphi(X_1)\delta\varphi(X_2)}\bigg|_{\varphi=\bar\varphi}=\langle\phi(X_1)\phi(X_2)\rangle_{\text{1PI}},
$$

![図 3](/posts/finite-temperature-qft-note-9/fig_3.png)

$-\bar\Gamma^{(2)}=D_0^{-1}+\Pi$、すなわち $D_0^{-1}(X,Y)$ を取り除くと、$\bar\Gamma^{(2)}$ は 1PI 自己エネルギー $\Pi$ と等価である。

$\int_ZG^{(2)}(Y,Z)\Gamma^{(2)}(Z,X)=-\delta^{(4)}(X-Y)$ より：

![図 4](/posts/finite-temperature-qft-note-9/fig_4.png)

$$
\Downarrow\qquad \int_{Z,X}G^{(2)}(Y,Z)\,\Gamma^{(2)}(Z,X)\,G^{(2)}(X,U)=-G^{(2)}(Y,U)
$$

![図 5](/posts/finite-temperature-qft-note-9/fig_5.png)

したがって $\Gamma^{(2)}$ は、2 本の完全伝播関数を取り除いた連結 2 点相関関数（connected 2-point correlation function with 2 full propagators removed）である。

**$n=3$ の場合**：$G^{(2)}$ について汎関数微分を行う。

$$
G^{(3)}(V,Y,U)=\frac{\delta^3W[J]}{\delta J(V)\delta J(Y)\delta J(U)}=\frac{\delta}{\delta J(V)}G^{(2)}(Y,U),
$$

連鎖律（chain rule）：

$$
\frac{\delta}{\delta J(V)}=\int_W\frac{\delta\varphi(W)}{\delta J(V)}\frac{\delta}{\delta\varphi(W)}=\int_W\frac{\delta^2W[J]}{\delta J(V)\delta J(W)}\frac{\delta}{\delta\varphi(W)}=\int_WG^{(2)}(V,W)\frac{\delta}{\delta\varphi(W)}.
$$

$\frac{\delta}{\delta J(V)}$ を上の $-\int G^{(2)}\Gamma^{(2)}G^{(2)}=G^{(2)}$ に作用させる（$\frac{\delta}{\delta J(V)}$ はそれぞれ 2 つの $G^{(2)}$ に作用し、$\int_WG^{(2)}(V,W)\frac{\delta}{\delta\varphi(W)}$ は $\Gamma^{(2)}$ に作用する）：

$$
\begin{aligned}
\frac{\delta}{\delta J(V)}G^{(2)}(Y,U)&=G^{(3)}(V,Y,U)\\
&=\int_WG^{(2)}(V,W)\frac{\delta}{\delta\varphi(W)}\Big[-\int_{Z,X}G^{(2)}(Y,Z)\Gamma^{(2)}(Z,X)G^{(2)}(X,U)\Big]\\
&=-\int_{Z,X}\Big[G^{(3)}(V,Y,Z)\underbrace{\Gamma^{(2)}(Z,X)G^{(2)}(X,U)}_{-\delta(Z-U)}\\
&\hspace{5.4em}+G^{(2)}(Y,Z)\int_WG^{(2)}(V,W)\,\Gamma^{(3)}(W,Z,X)\,G^{(2)}(X,U)\\
&\hspace{5.4em}+\underbrace{G^{(2)}(Y,Z)\Gamma^{(2)}(Z,X)}_{-\delta(Y-X)}G^{(3)}(V,X,U)\Big]\\
&=2G^{(3)}(V,Y,U)\\&\quad-\int_{Z,X}G^{(2)}(Y,Z)\int_WG^{(2)}(V,W)\,\Gamma^{(3)}(W,Z,X)\,G^{(2)}(X,U),
\end{aligned}
$$

> **【$n=3$】**
> 
> $$G^{(3)}(V,Y,U)=\int_{X,W,Z}G^{(2)}(V,W)\,G^{(2)}(Y,Z)\,\Gamma^{(3)}(W,Z,X)\,G^{(2)}(X,U).$$
>

![図 6](/posts/finite-temperature-qft-note-9/fig_6.png)

したがって $\bar\Gamma^{(3)}$ は、3 本の完全伝播関数をすべて取り除いた連結 3 点相関関数（connected 3-point correlation function with all 3 full propagators removed）である。

**$n=4$ のダイアグラム**：

![図 7](/posts/finite-temperature-qft-note-9/fig_7.png)

あるいは $G^{(2)}$ だけを残し、$G^{(3)}$ を $\Gamma^{(3)}$ と $G^{(2)}$ で表す（濃い大きな円は $\Gamma^{(3)}$、$\Gamma^{(4)}$、薄い小さな円は完全伝播関数）：

![図 8](/posts/finite-temperature-qft-note-9/fig_8.png)

運動量空間に移ることもでき、各外線（external leg）について FT を行う：

$$
\Gamma^{(n)}(X_1,\dots,X_n)=\frac TV\sum_{K_1}\cdots\frac TV\sum_{K_n}e^{i(K_1\cdot X_1+\cdots+K_n\cdot X_n)}\,\tilde\Gamma^{(n)}(K_1,\dots,K_n)\times\frac VT\,\delta^{(4)}_{K_1+\cdots+K_n} .
$$

一様な場（uniform field、ゼロモードのみ）に対しては

$$
\Gamma[\varphi]=\frac VT\sum_{n=1}^\infty\frac{1}{n!}\tilde\Gamma^{(n)}(0,\dots,0)\,\varphi^n .
$$

$\Gamma^{(1)}(X)=-J(X)$ なので、外場のない $J=0$ の場合は $n=1$ の項を落とせる：

> **【有効ポテンシャルの 1PI 展開】**
> 
> $$\mathcal V_{\text{eff}}(\varphi)=-\sum_{n=2}^\infty\frac{1}{n!}\tilde\Gamma^{(n)}(0,\dots,0)\,\varphi^n .$$
>

## 参考文献

1.  何联毅（Lianyi He）. Finite Temperature Field Theory（课程录像）. 清华大学; bilibili BV12b4y1t7Sg.
