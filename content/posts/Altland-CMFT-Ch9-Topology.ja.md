---
title: "🫡場の量子論におけるトポロジー（Altland CMPFT Chap.9 読書報告）"
date: 2022-06-19T13:48:19+08:00
draft: false
math: true
tags: ["Quantum Field Theory", "Topology", "Altland-Simons", "Reading Notes"]
categories: ["Physics Notes"]
---

以下は、今学期の有限温度場の理論の期末読書報告で使ったスライドである～

<!--more-->

**手書き原稿（PDF）：**[altland_ch9_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/altland_ch9/altland_ch9_handwritten.pdf)

**LaTeX 組版版（PDF）：**[altland_ch9_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/altland_ch9/altland_ch9_latex.pdf)

> 原文は知乎（中国語）に掲載：<https://zhuanlan.zhihu.com/p/530870173>

---

**読書報告**  
**場の量子論におけるトポロジー**  
(Altland ‘CMPFT’ 第 9 章)  
清華大学物理学科　2022年6月19日

**目次。**

1.  トポロジー入門

2.  $\theta$ 項と Wess–Zumino 項

3.  微分幾何の理論

4.  Chern–Simons 項と FQHE

## 1　トポロジー入門

**興味深い現象。**

![図 1](/posts/altland-cmft-ch9-topology/fig_1.png)

量子ホール効果

トポロジカル物質状態の九マス診断表；内容・厳格派（長距離エンタングルメントが必須）；内容・中立派（トポロジカル励起だけでもよい）；内容・革新派（トポロジーを使っていればトポロジカル秩序）。

実現方法・厳格派（量子多体系でなければならない）；分数量子ホール効果；超流動体と BKT 転移；生体高分子の折りたたみと環化。

実現方法・中立派（物性物理であれば十分）；整数量子ホール効果；トポロジカル絶縁体；フェルミ面の分類問題。

実現方法・革新派（他分野でもよい）；宇宙ひも；地球の赤道波；人類は疑いなくトポロジカル物質状態である（$\times$）。

。

トポロジカル相

**ホモトピー群。**

- 位相的同値

- 連続変形

- 基本群——ループ経路

- $d$ 次元の写像への一般化

> **【ホモトピー群】**
>
> $\phi: S^d\to T$ を **$d$ 次ホモトピー群**（$d$-th homotopy group）$\pi_d(T)$ と呼ぶ。

![図 2](/posts/altland-cmft-ch9-topology/fig_2.png)

![図 3](/posts/altland-cmft-ch9-topology/fig_3.png)

## 2　$\theta$ 項と Wess–Zumino 項

## 2.1　$\theta$ 項

**リング上の粒子。**

- ハミルトニアン：

$$
\hat H=\frac12(-i\partial_\phi-A)^2,\qquad A=\Phi/\Phi_0 .
$$

- 固有値と固有状態：$\psi(0)=\psi(2\pi)$、

$$
\psi_n(\phi)=\frac{1}{\sqrt{2\pi}}\exp(in\phi),\qquad \epsilon_n=\frac12\Big(n-\frac{\Phi}{\Phi_0}\Big)^2,\qquad n\in\mathbb Z .
$$

- 経路積分：

$$
\phi: S_1\to S_1,\quad \tau\mapsto\phi(\tau),\qquad \mathcal Z=\int_{\phi(\beta)-\phi(0)\in2\pi\mathbb Z} D\phi\, e^{-\int d\tau\, L(\phi,\dot\phi)},
$$

$$
\mathcal Z=\sum_W\int_{\phi(\beta)-\phi(0)=2\pi W} D\phi\, e^{-\int d\tau\, L(\phi,\dot\phi)} =\sum_W e^{2\pi iWA}\int_{\phi(\beta)-\phi(0)=2\pi W} D\phi\, e^{-\frac12\int d\tau\,\dot\phi^2}.
$$

![図 4](/posts/altland-cmft-ch9-topology/fig_4.png)

**一般化。**

- **トポロジカルセクター**（Topological Sectors）：

$$
\mathcal Z=\sum_{W\in G}\int D\phi_W\, e^{-S[\phi]}=\sum_{W\in G}e^{-F(W)}\int D\phi_W\, e^{-S_0[\phi]},\qquad S[\phi]=S_0[\phi]+S_{\mathrm{top}}[\phi].
$$

- $F(W)$ の性質：$F(W_1+W_2)=F(W_1)+F(W_2)$。$\pi(M,T)\simeq\mathbb Z$、すなわち $W_i\in\mathbb Z$ は単なる数である。

- $\theta$ 項：

> **【$\theta$ 項】**
> 
> $$F[W]=i\theta W,\qquad S_{\mathrm{top}}[\phi]\equiv i\theta\int_0^\beta\frac{d\tau}{2\pi}\,\dot\phi=iW\theta .$$
>

![図 5](/posts/altland-cmft-ch9-topology/fig_5.png)

**$\pi_2(S^2)$ への一般化。**

- コンパクト化された 2 次元空間：

$$
\mathbf n: S^2\to S^2,\qquad \mathbf x\mapsto\mathbf n(\mathbf x),\qquad |\mathbf n|=1 .
$$

> **【$\pi_2(S^2)$ 上のトポロジカル作用】**
> 
> $$S_{\mathrm{top}}[\mathbf n]=\frac{i\theta}{4\pi}\int dx_1\,dx_2\,\mathbf n\cdot(\partial_1\mathbf n\times\partial_2\mathbf n).$$
>

- 頑健性：

$$
\delta S_{\mathrm{top}}[\mathbf n]=\frac{3i\theta}{4\pi}\int dx_1\,dx_2\,\epsilon^aR^a\mathbf n\cdot(\partial_1\mathbf n\times\partial_2\mathbf n).
$$

$$
\mathbf n^{(W)}:\ \mathbb R^2\to S^2,\qquad (x_1,x_2)\mapsto\Big(\phi=W\tan^{-1}\Big(\frac{x_2}{x_1}\Big),\ \theta=2\tan^{-1}\Big(\frac{a^2}{x_1^2+x_2^2}\Big)\Big),
$$

すなわち **スキルミオン**（skyrmions）である。

![図 6](/posts/altland-cmft-ch9-topology/fig_6.png)

**物理的帰結。**

- **インスタントン気体**（instanton gas）との類似：

![図 7](/posts/altland-cmft-ch9-topology/fig_7.png)

![図 8](/posts/altland-cmft-ch9-topology/fig_8.png)

図 3.4　単一インスタントン配位。

これらの現象は上の 1 次元の例に限らない。一般の $\pi(M,T)\simeq\mathbb Z$ に対して、インスタントンは「粒子」（$W>0$）と「反粒子」（$W<0$）の形で現れ、粒子数と反粒子数の差だけがトポロジカル量子数となる。インスタントン解析の一般的な手順：

1.  平均場方程式を解き、インスタントン／反インスタントンを見つける；

2.  希薄インスタントン相を解析する；

3.  インスタントン間の相関を見つけ、希薄の仮定がいつ破綻するかを調べる；

4.  可能であれば、相関したインスタントン系の物理を理解する。

## 2.2　Wess–Zumino 項

**スピン経路積分。**

- Schur の補題：

$$
\mathrm{id}=C\int dg\,|g\rangle\langle g|,\qquad \hat H=\mathbf B\cdot\hat{\mathbf S},
$$

$$
\mathcal Z=\lim_{N\to\infty}\int_{g_N=g_0}\prod_{i=0}^{N}dg_i\,\exp\Big[-\epsilon\sum_{i=0}^{N-1}\Big(-\frac{\langle g_{i+1}|g_i\rangle-\langle g_i|g_i\rangle}{\epsilon}+\langle g_{i+1}|\mathbf B\cdot\hat{\mathbf S}|g_i\rangle\Big)\Big].
$$

- **スピンコヒーレント状態**（Spin Coherent State）：

$$
{}|\widetilde g(\phi,\theta,\psi)\rangle\equiv e^{-i\phi\hat S_3}e^{-i\theta\hat S_2}e^{-i\psi\hat S_3}|{\uparrow}\rangle .
$$

ここで状態ベクトルのうちゲージに依存しない部分 $|g\rangle$ を導入した：$|\widetilde g\rangle\equiv|g\rangle\exp(-iS\psi)$、等価的に $|g(\phi,\theta)\rangle\equiv e^{-i\phi\hat S_3}e^{-i\theta\hat S_2}|{\uparrow}\rangle$ であり、この表示を経路積分に代入する。

- スピン経路積分：

$$
\mathcal Z=\int Dg\,\exp\Big[-\int_0^\beta d\tau\,\big(-\langle\partial_\tau g|g\rangle+\langle g|\mathbf B\cdot\hat{\mathbf S}|g\rangle\big)\Big],
$$

> **【スピン作用】**
> 
> $$S[\theta,\phi]=S_B[\phi,\theta]+S_{\mathrm{top}}[\phi,\theta]=S\int_0^\beta d\tau\,\big[B\cos\theta+i(1-\cos\theta)\partial_\tau\phi\big].$$
>

![図 9](/posts/altland-cmft-ch9-topology/fig_9.png)

**スピン経路積分におけるトポロジー。**

- トポロジカル作用：

$$
S_{\mathrm{top}}[\phi,\theta]=iS\int_0^\beta d\tau\,\dot{\mathbf n}\cdot\mathbf A=iS\oint_\gamma d\mathbf n\cdot\mathbf A,\qquad \mathbf A=\frac{1-\cos\theta}{\sin\theta}\,\hat{\mathbf e}_\phi .
$$

$$
S_{\mathrm{top}}[\mathbf n]=iS\oint_\gamma d\mathbf n\cdot\mathbf A=iS\int_{A_{\gamma,n}}d\mathbf S\cdot(\nabla\times\mathbf A)=iS\int_{A_{\gamma,n}}d\mathbf S\cdot\mathbf e_r=iS\,A_{\gamma,n}.
$$

- 写像：1D $\to$ 2D（$\theta$ 項とは異なる）。

- スピンの量子化：

$$
iS\int_{A_{\gamma,n}}d\mathbf S\cdot\mathbf B_m+iS\int_{A_{\gamma,s}}d\mathbf S\cdot\mathbf B_m=iS\int_{S^2}d\mathbf S\cdot\mathbf e_r=4\pi iS,
$$

> **【スピンの量子化】**
> 
> $$\exp(4\pi iS)=1 .$$
>

![図 10](/posts/altland-cmft-ch9-topology/fig_10.png)

**フェルミオンと結合した磁気モーメント。**

- 系の作用：

$$
S[\psi,\mathbf n]=\int_0^\beta d\tau\,\bar\psi(\partial_\tau+\xi+\gamma\,\mathbf n\cdot\sigma)\psi,
$$

- フェルミオンについての積分：

$$
S[\mathbf n]=-\operatorname{tr}\ln(\partial_\tau+\xi+\gamma\,\mathbf n\cdot\sigma).
$$

- 変数変換：

$$
\mathbf n\cdot\sigma=(R\mathbf e_3)\cdot\sigma=U\sigma_3U^{-1},\qquad U=e^{-i\frac{\phi}{2}\sigma_3}e^{-i\frac{\theta}{2}\sigma_1}e^{-i\frac{\psi}{2}\sigma_3},
$$

$$
\begin{aligned} S[\mathbf n]\to S[U]&=-\operatorname{tr}\ln(\partial_\tau+\xi+\gamma U\sigma_3U^{-1})=-\operatorname{tr}\ln(U^{-1}\partial_\tau U+\xi+\gamma\sigma_3)\\ &=-\operatorname{tr}\ln(\partial_\tau+\xi+\gamma\sigma_3+U^{-1}\dot U), \end{aligned}
$$

- 1D $\to$ 2D：$|\epsilon\pm\gamma|\gg T$。

> **【Wess–Zumino 作用】**
> 
> $$S[U]\big|_{\xi+\gamma\gg0\gg\xi-\gamma}\equiv S_{\mathrm{WZ}}[U]=-\frac12\int_0^\beta d\tau\,\operatorname{tr}(\sigma_3U^{-1}\dot U),$$
> 
> $$S_{\mathrm{WZ}}[\phi,\theta]=-\frac{i}{2}\int d\tau\,(1-\cos\theta)\partial_\tau\phi .$$
>

## 2.3　まとめ

> **【$\theta$ 項 vs. Wess–Zumino 項】**
>
> - $\theta$ 項：
>
>   - 同じ次元：$\dim M=\dim T$；
>
>   - 任意のトポロジカル位相（$\theta$ に制約なし）；
>
>   - 虚数（位相因子）。
>
> - Wess–Zumino 項：
>
>   - 異なる次元：$\dim M=\dim T-1$；
>
>   - 量子化されたトポロジカル位相（結合定数）；
>
>   - 虚数（位相因子）。

## 3　微分幾何の理論

## 3.1　微分幾何

- 一般の場：

$$
\phi: M\to T,\qquad z\mapsto\phi(z),
$$

- **チャートとアトラス**（Chart & Atlas）：

部分集合 $U_i\subset T$ を、その和 $\bigcup_iU_i=T$ が $T$ を覆うように選ぶ。次に座標写像 $z_i: U_i\to V_i\subset\mathbb R^n$ を定義し、各片 $U_i$ を $\mathbb R^n$ のある開部分集合 $V_i$ に写す；$z_i(p)\in\mathbb R^n$ が点 $p\in T$ の座標表示である。この表示を一意にするため、$z_i$ が可逆であることを要求し、さらに座標変換写像

$$
z_i\circ z_j^{-1}:\ z_j(U_i\cap U_j)\to z_i(U_i\cap U_j)
$$

が微分同相写像（可逆かつ微分可能）であることを要求する。

![図 11](/posts/altland-cmft-ch9-topology/fig_11.png)

- **接ベクトル**（Tangent Vector）：

$$
\mathbf v_p^\gamma(f)\equiv d_s\big|_{s=0}f(\gamma(s)).
$$

- **接空間**（Tangent Space）：すべての経路、$T_pT$。

- 成分と基底：

$$
\mathbf v^\gamma(f)=d_s\big|_{s=0}f(z^{-1}\circ z\circ\gamma(s))\equiv\sum_{i=1}^n\partial_if\,v_i^\gamma,\qquad v_i=\mathbf v(z^i),\qquad \forall f\in\mathcal C(U):\ \mathbf e_i(f)\equiv\partial_if .
$$

- **接束**（Tangent Bundle）：すべての局所接空間の和 $TT\equiv\bigcup_{p\in T}T_pT$。

- **ベクトル場**（Vector Field）：

$$
\mathbf v: T\to TT,\qquad p\mapsto(p,\mathbf v_p),
$$

![図 12](/posts/altland-cmft-ch9-topology/fig_12.png)

- **微分形式：1 形式**

$$
\omega_p:\ T_pT\to\mathbb R,\qquad df_p(\mathbf v_p)\equiv\mathbf v_p(f). \qquad\qquad \begin{aligned} \omega:\ TT&\ \to\ \Lambda^0(T),\\ \mathbf v&\ \to\ \omega(\mathbf v), \end{aligned}
$$

![図 13](/posts/altland-cmft-ch9-topology/fig_13.png)

- **成分と基底：**$\omega=f_i\,dz^i,\qquad f_i=\omega(\mathbf e_i)$。

- **$r$ 形式：**

$$
\omega:\ \underbrace{TT\times\cdots\times TT}_{r}\ \to\ \Lambda^0(T),\qquad (\mathbf v_1,\dots,\mathbf v_r)\ \mapsto\ \omega(\mathbf v_1,\dots,\mathbf v_r).
$$

- **外微分：**

$$
d\omega\equiv\partial_j\,\omega_{I_1,\dots,I_p}\,dz^j\wedge dz^{I_1}\wedge\cdots\wedge dz^{I_p},
$$

- <strong>成分と基底：</strong>座標表示

$$
\omega=\frac{1}{p!}\,\omega_{i_1,\dots,i_p}\,dz^{i_1}\wedge\cdots\wedge dz^{i_p},
$$

- **外積：**

$$
(\omega\wedge\xi)(\mathbf v_1,\dots,\mathbf v_{p+q})\equiv\frac{1}{p!\,q!}\sum_S\operatorname{sgn}(S)\, \omega(\mathbf v_{S(1)},\dots,\mathbf v_{S(p)})\,\xi(\mathbf v_{S(p+1)},\dots,\mathbf v_{S(p+q)}).
$$

- <strong>体積要素：</strong>最高次の形式 $\omega\in\Lambda^n(T)$。

![図 14](/posts/altland-cmft-ch9-topology/fig_14.png)

- **閉形式と完全形式：**

$$
{exact}\ \text{if}\ \omega=d\xi,\qquad\qquad {closed}\ \text{if}\ d\omega=0.
$$

- **接写像と引き戻し：**

$$
\begin{aligned} \phi_*:\ TM&\ \to\ TT,\\ \mathbf v&\ \to\ \phi_*(\mathbf v). \end{aligned} \qquad\qquad \begin{aligned} \phi^*:\ \Lambda(T)&\ \to\ \Lambda(M),\\ \omega&\ \mapsto\ \phi^*(\omega)\equiv\omega\circ\phi_*. \end{aligned}
$$

![図 15](/posts/altland-cmft-ch9-topology/fig_15.png)

- **多様体上の積分：** $\displaystyle\int_U\omega\equiv\int_V\big(z^{-1}\big)^{*}\omega.$

- **微分同相：** $\displaystyle\int_{U_2}\omega=\int_{U_1}\phi^*\omega.$ 

## 3.2　創発する $\theta$ 項

- **同じ次元：** 底多様体と場の多様体の次元が等しい：$\dim M=\dim T=d$、

> **【トポロジカル（$\theta$）項】**
> 
> $$S_{\mathrm{top}}[\phi]=i\theta\int_M\phi^*\omega ,$$
>
> $\phi^*\omega$ は $M$ 上の最高次の形式である。
>

- 自明な場の配位 $\phi_0(x\in M)=\text{const.}\ \Longrightarrow\ \phi_0^*\omega=0$。

- $\phi=\phi_1$ が微分同相写像である場合

$$
\ \Longrightarrow\
\displaystyle S_{\mathrm{top}}[\phi_1]=i\theta\int_M\phi_1^*\omega\overset{(9.35)}{=}i\theta\int_T\omega=1\times i\theta .
$$

<!-- -->

- **任意のトポロジカル位相：**

- **虚数**（位相因子）。

## 3.3　創発する Wess–Zumino 項

- **$\dim M=\dim T-1$：**

  - **Stokes の定理：**$\displaystyle\int_C d\omega=\int_{\partial C}\omega .$

$$
\omega=d\kappa_+\ \ \text{南極を除くいたるところで}
$$

- **次元の拡張：**

$$
\phi:\ M=S^d\ \to\ \Gamma_N\subset S^{d+1}=T,\qquad \tilde\phi:\ S^{d+1}_{\mathrm N}\ \to\ S^{d+1},
$$

$$
S_{\mathrm{WZ}}[\phi]=iC\int_{S^{d+1}_{\mathrm N}}\tilde\phi^*\omega ,
$$

![図 16](/posts/altland-cmft-ch9-topology/fig_16.png)

$$
S_{\mathrm{WZ}}[\phi]=iC\int_{S^{d+1}_{\mathrm N}}\tilde\phi^*d\kappa_{\mathrm N} =iC\int_{S^{d+1}_{\mathrm N}}d(\tilde\phi^*\kappa_{\mathrm N}) =iC\int_{M=S^d}\tilde\phi^*\kappa_{\mathrm N} =iC\int_M\phi^*\kappa_{\mathrm N}.
$$

- **次元の拡張：**

$$
S'_{\mathrm{WZ}}[\phi]\equiv-iC\int_{S^{d+1}_{\mathrm S}}\tilde\phi^*\omega ,
$$

- **量子化された結合定数：**

$$
S_{\mathrm{WZ}}[\phi]-S'_{\mathrm{WZ}}[\phi] =iC\int_{S^{d+1}_{\mathrm S}}\tilde\phi^*\omega+iC\int_{S^{d+1}_{\mathrm N}}\tilde\phi^*\omega =iC\int_{S^{d+1}}\tilde\phi^*\omega=iCW,
$$

> **【量子化された WZ 結合】**
> 
> $$C=2\pi k,\qquad k\in\mathbb Z .$$
>

- **虚数**（位相因子）。

## 4　Chern–Simons 項と FQHE

## 4.1　IQHE の有効場の理論

- **有効場の理論：**

$$
\begin{aligned} e^{iS_{\mathrm{eff}}[A]} &=\int D[c]\,D[c^\dagger]\;e^{\,i\int dt\left[\sum_{m\alpha}c^\dagger_{m\alpha}(i\partial_t)c_{m\alpha}-H[A]\right]}\\ &=\int D[c]\,D[c^\dagger]\;e^{\,i\int dt\left[\sum_{m\alpha}c^\dagger_{m\alpha}(i\partial_t)c_{m\alpha}-H_0[c,c^\dagger]\right]+\int d^dx\;j\cdot A}\\ &=\operatorname{Det}\Big[(i\partial_t-A_{0m})\,\delta^{\alpha\beta}_{mn}-h^{\alpha\beta}_{mn}e^{iA_{mn}}\Big] \end{aligned}
$$

ここで格子ハミルトニアンは

$$
H[A]=\sum_{m,n}\Big(c^\dagger_{m\alpha}h^{\alpha\beta}_{mn}e^{iA_{mn}}c_{n\beta}+\text{h.c.}\Big)+\sum_m A_{0m}c^\dagger_{m\alpha}c_{m\alpha}.
$$

$$
j^\mu=\frac{C_1}{2\pi}\,\epsilon^{\mu\nu\tau}\partial_\nu A_\tau \quad\Longrightarrow\quad S_{\mathrm{eff}}=\frac{C_1}{4\pi}\int d^2x\int dt\,A_\mu\epsilon^{\mu\nu\tau}\partial_\nu A_\tau .
$$

- **4D における Chern–Simons 項：**

$$
S_{\mathrm{eff}}=\frac{C_2}{24\pi^2}\int d^4x\,dt\;\epsilon^{\mu\nu\rho\sigma\tau}A_\mu\partial_\nu A_\rho\partial_\sigma A_\tau \quad\Longrightarrow\quad j_w=\frac{C_2}{4\pi^2}B_zE_z .
$$

## 4.2　複合フェルミオン

- **主要なプラトー：** $\nu=1/m$、$m$ は奇数。

![図 17](/posts/altland-cmft-ch9-topology/fig_17.png)

- **有効場の理論の構成**

$$
\begin{aligned} \hat H_0&=\int d^2x\,a^\dagger(\mathbf x)\left[\frac{1}{2m}(-i\partial_{\mathbf x}+\mathbf A_{\mathrm{ext}})^2+V(\mathbf x)\right]a(\mathbf x),\\ H_{\mathrm{int}}&=\frac12\int d^2x\,d^2x'\,(\hat\rho(\mathbf x)-\hat\rho_0)\,V(\mathbf x-\mathbf x')\,(\hat\rho(\mathbf x')-\hat\rho_0). \end{aligned}
$$

- **裸の $e^-$ の描像：** うまくいかない。

- **巻き付きの位相：**

$$
\Psi(\mathbf x_1,\dots,\mathbf x_N)\to\Psi(\mathbf x_1,\dots,\mathbf x_N)\exp\Big[-2is\sum_{i< j}\arg(\mathbf x_i-\mathbf x_j)\Big],
$$

![図 18](/posts/altland-cmft-ch9-topology/fig_18.png)

$$
\mathbf a=-2s\,\partial_{\mathbf x}\sum_i\arg(\mathbf x-\mathbf x_i) =-2s\sum_i\frac{(x_1-x_{i,1})\mathbf e_2-(x_2-x_{i,2})\mathbf e_1}{|\mathbf x-\mathbf x_i|^2},
$$

$$
b=\epsilon^{ij}\partial_{x_i}a_j=-4\pi s\sum_i\delta(\mathbf x-\mathbf x_i).
$$

## 4.3　有効場の理論の構成

- **第二量子化の枠組みでのゲージ変換：**

$$
a^\dagger(\mathbf x)\to a^\dagger(\mathbf x)\exp\left[-2is\int d^2x'\,\arg(\mathbf x-\mathbf x')\,\hat\rho(\mathbf x')\right]
$$

$$
\hat H_0\to\int d^2x\,a^\dagger(\mathbf x)\left[\frac{1}{2m}(-i\partial_{\mathbf x}+\hat{\mathbf A})^2+V(\mathbf x)\right]a(\mathbf x), \qquad \hat{\mathbf A}=\mathbf A_{\mathrm{ext}}+\hat{\mathbf a}
$$

- **ベクトル場の経路積分を挿入：** $1=\mathcal N\int D\mathbf a_\perp\prod_{\mathbf x,t}\delta\big(b(\mathbf x,t)+4\pi s\rho(\mathbf x,t)\big)$

$$
\begin{aligned} \mathcal Z&=\mathcal N\int D(\bar\psi,\psi)\,D\mathbf a_\perp\prod_{\mathbf x,t}\delta\big(b(\mathbf x,t)+4\pi s\rho(\mathbf x,t)\big) \exp\big(-S[\bar\psi,\psi,\mathbf a_\perp]\big)\\ &=\mathcal N\int D(\bar\psi,\psi)\,D\mathbf a_\perp\,D\phi\, \exp\left(iS[\bar\psi,\psi,\mathbf a_\perp]-i\int d^2x\,dt\,\phi\left(\frac{b}{4\pi s}+\rho\right)\right)\\ &\equiv\mathcal N\int D(\bar\psi,\psi)\,D\mathbf a_\perp\,D\phi\, \exp\left(iS_{\mathrm{CF}}[\psi,\bar\psi,\mathbf a_\perp,\phi]+i\frac{\theta}{2}S_{\mathrm{CS}}[\mathbf a_\perp,\phi]\right), \end{aligned}
$$

- **Chern–Simons 項のゲージ不変性：**

$$
S_{\mathrm{CF}}[\psi,\bar\psi,a_\perp]=\int d^2x\,dt\,\bar\psi\left(i\partial_t+\mu-\phi+\frac{1}{2m}(-i\partial_{\mathbf x}+\mathbf A)^2-V\right)\psi+S_{\mathrm{int}}[\bar\psi,\psi],
$$

$$
S_{\mathrm{CS}}[a_\perp]=-\int d^2x\,dt\,\phi\,\epsilon_{ij}\partial_ia_{\perp,j}, \quad\Longrightarrow\quad S_{\mathrm{CS}}[a]=-\int d^3x\,\epsilon_{\mu\nu\sigma}a_\mu\partial_\nu a_\sigma .
$$

- **ゲージ不変な分配関数：**

$$
\mathcal Z=\mathcal N\int D(\bar\psi,\psi)\,Da\,\exp\left(iS_{\mathrm{CF}}[\bar\psi,\psi,a]+i\frac{\theta}{4}S_{\mathrm{CS}}[a]\right),
$$

$$
S_{\mathrm{CF}}[\psi,\bar\psi,a]=\int d^3x\,\bar\psi\left(i\partial_0+\mu-\phi+\frac{1}{2m}(-i\partial_{\mathbf x}+\mathbf A_{\mathrm{ext}}-\mathbf a)^2-V\right)\psi+S_{\mathrm{int}}[\bar\psi,\psi],
$$

> **【Chern–Simons 作用】**
> 
> $$S_{\mathrm{CS}}[a]=-\int d^3x\;\epsilon_{\mu\nu\sigma}a_\mu\partial_\nu a_\sigma .$$
>

## 4.4　粒子交換統計

- **次の二つの相対位相：**(i) $x^1\to x^1,\ x^2\to x^2$ と (ii) $x^1\to x^2,\ x^2\to x^1$：

$$
\kappa(\phi)=\exp(i\psi\phi),
$$

$\psi$：**交換位相**；$\phi$：**相対配置角**。

- **エニオンを探究する動機：**

  - 3D には存在しない

  - 高 $T_c$ 超伝導に関係する

  - 準 1 次元系における分数化された統計

<!-- -->

- **遷移振幅：**$\langle y^1,y^2|\hat U(t_{\mathrm f},t_{\mathrm i})|y^1,y^2\rangle$

- **実時間経路積分**

$$
\mathcal Z=\int Da\,D\phi\,\exp\left[iS_0[\phi]+i\int d^3x\,j_\mu a^\mu+\frac{i\theta}{4}S_{\mathrm{CS}}[a]\right],
$$

- **ゲージ固定：**$\alpha\int d^3x\,(\partial_\mu a_\mu)^2,\qquad \alpha\to\infty$  

- **ゲージ場を積分消去：**

$$
\langle a_\mu(q)a_\nu(q')\rangle_a=\frac{2}{\theta}\,\frac{\epsilon_{\mu\nu\sigma}q_\sigma}{q^2}\,\delta_{q+q'}
$$

$$
\begin{aligned} \mathcal Z&=\int D(\mathbf x^1,\mathbf x^2)\,\exp\left[-S_0[\phi]+\frac12\int d^3x\,d^3x'\,j_\mu(x)j_\nu(x')\,\langle a_\mu(x)a_\nu(x')\rangle_a\right]\\ &=\int D(\mathbf x^1,\mathbf x^2)\,\exp\left[-S_0[\phi]+\frac12\sum_{qq'}j_\mu(q)j_\nu(q')\,\langle a_\mu(q)a_\nu(q')\rangle_a\right]\\ &=\int D(\mathbf x^1,\mathbf x^2)\,\exp\left[-S_0[\phi]+\frac{\epsilon_{\mu\nu\sigma}}{\theta}\sum_q j_\mu(q)\frac{q_\sigma}{q^2}j_\nu(-q)\right]. \end{aligned}
$$

- **カレントの再定義：**

$$
\tilde j_\mu\equiv-ij_\mu=\partial_\tau\sum_{a=1,2}x^a_\mu(\tau)\,\delta\big(x_1-x^a_1(\tau)\big)\,\delta\big(x_2-x^a_2(\tau)\big),
$$

- **カレントの「磁場」**（Magnetic Field of the current）：

$$
b_\mu=-i\epsilon_{\mu\nu\sigma}\frac{q_\nu}{q^2}\,\tilde j_\sigma .
$$

- **トポロジカル作用**（Topological Action）：

$$
\begin{aligned} S_{\rm top}[x^1,x^2] &=-\frac{i}{\theta}\sum_{aa'}\int d^3x\,\tilde j^a_\mu(x)\,b^{a'}_\mu(x) =-\frac{i}{\theta}\sum_{aa'}\int d\tau\,\frac{dx^a(\tau)}{d\tau}\cdot b^{a'}(x)\\ &=-\frac{i}{\theta}\sum_{aa'}\oint_{\gamma^a}ds\cdot b^{a'} =-\frac{i}{\theta}\sum_{aa'}\int_{S^a}dS\cdot\operatorname{curl}b^{a'} =-\frac{i}{\theta}\sum_{aa'}\int_{S^a}dS\,\tilde j^{a'}\\ &=-\frac{2i}{\theta}\,I(\gamma^a,\gamma^{a'}) . \end{aligned}
$$

![図 19](/posts/altland-cmft-ch9-topology/fig_19.png)

![図 20](/posts/altland-cmft-ch9-topology/fig_20.png)

- **世界線の巻き付き数 $\Rightarrow$ トポロジカル位相**（世界線の巻き付き数がトポロジカル位相を与える）

- **$n$ 粒子 $\Rightarrow$ FQHE におけるエニオン統計**（$n$ 個の粒子に一般化すると、FQHE におけるエニオン統計になる）

一つの粒子がもう一つの粒子の周りを $n$ 周する振幅は位相 $\kappa(2\pi n)=e^{2\pi in\psi}$ を獲得する。ここで $\psi=1/(\pi\theta)$ である。したがって Chern–Simons 作用はまさにエニオンの交換位相を記録している。2 粒子の解析は $N$ 粒子へ、あるいは完全なコヒーレント状態の場の積分へと直接一般化できる。FQHE の Chern–Simons 場の理論では $\theta=(2\pi s)^{-1}$ であり、フェルミオンは（複合）フェルミオンへと変換される。一般に、$\theta$ を調節すれば任意の形の交換統計が得られる。

## 4.5　FQHE のプラトー

- **Hubbard–Stratonovich 変換**（Hubbard–Stratonovich Transformation）：

$$
e^{-\hat\rho_mV_{mn}\hat\rho_n} =\underbrace{\int D\phi\;e^{-\frac14\phi_mV^{-1}_{mn}\phi_n}}_{1}\;e^{-\hat\rho_mV_{mn}\hat\rho_n},
$$

- **シフト**：$\phi_m\to\phi_m+2i(V\hat\rho)_m$、

$$
\exp\left[-\hat\rho_mV_{mn}\hat\rho_n\right]=\int D\phi\,\exp\left[-\frac14\phi_mV^{-1}_{mn}\phi_n-i\phi_m\hat\rho_m\right],
$$

- **密度チャネル**（Density Channel）：

$$
e^{iS_{\rm int}[\bar\psi,\psi]}=\int D\sigma\; e^{\frac i2\int d^3x\,d^3x'\,\sigma(x)\left[V^{-1}(\mathbf x-\mathbf x')\delta(x_0-x_0')\right]\sigma(x') +i\int d^3x\,(\hat\rho(x)-\rho_0)\sigma(x)},
$$

![図 21](/posts/altland-cmft-ch9-topology/fig_21.png)

- **フェルミオン場を積分消去**（Integrate out Fermionic Field）：

$$
\begin{aligned} S[a,\sigma]=&-i\,\mathrm{tr}\ln\left[i\partial_0+\mu-\phi-\sigma+\frac1{2m}(-i\nabla+\mathbf A)^2-V\right]-\rho_0\int d^3x\,\sigma(x)\\ &+\frac12\int d^3x\,d^3x'\,\sigma(x)V^{-1}(\mathbf x-\mathbf x')\delta(x_0-x_0')\sigma(x')+\frac\theta4S_{\rm CS}[a]. \end{aligned}
$$

## 4.6　FQHE — 平均場（0 次）解析

- **平均場配位**（Mean-Field Configuration）：

$$
\left.\frac{\delta S[a,\sigma]}{\delta a_\mu(x)}\right|_{\bar\sigma,\bar a}=\left.\frac{\delta S[a,\sigma]}{\delta\sigma(x)}\right|_{\bar\sigma,\bar a}=0.
$$

$$
\rho[\bar a,\bar\sigma]=\frac1{4\pi s}\,\bar b,\qquad \sigma(x)=-\int d^2x'\,V(\mathbf x-\mathbf x')\,\bigl(\rho[\bar a,\bar\sigma](x')-\rho_0\bigr)\Big|_{x_0'=x_0},
$$

$$
\rho[a,\sigma](x)=i\left(i\partial_0+\mu-\phi-\sigma+\tfrac1{2m}(-i\nabla+\mathbf A)^2-V\right)^{-1}(x,x)
$$

- **一様解**（Homogeneous Solution）、ここで $\hat{\mathbf A}=\mathbf A_{\rm ext}+\hat{\mathbf a}$：

$$
\rho[\bar a,0]=\rho_0=\text{const.},\qquad \sigma=\phi=0,\qquad \bar b=4\pi s\rho_0,\qquad \mathbf a=2s\nu\mathbf A_{\rm ext}.
$$

<!-- -->

- **有効磁場**（Effective Magnetic Field）：$B=B_{\rm ext}-b$、ここで $b=4\pi sNL^{-2}$、

- **複合フェルミオンの Landau 準位**（Landau Level of CFs）：$\nu_{\rm eff}=p$、すなわち $\Phi_{\rm eff}=2\pi N/p$、ここで $\Phi_{\rm eff}=BL^2$、

- **FQHE のプラトー**：

> **【FQHE プラトー】**
> 
> $$\nu=\frac{2\pi N}{B_{\rm ext}L^2}=\frac{p}{2sp+1},$$
>

- **分数電荷**（Fractional Charge）：

$$
\mathcal O(x,x')\equiv\bigl\langle\bar\psi(x)\psi(x')\bigr\rangle,\qquad \text{AB Phase}\quad \phi_\gamma\equiv-q_{\rm eff}\oint_\gamma dx_\mu\,A^\mu_{\rm ext},
$$

$$
\mathbf a_{\rm ext}=2s\nu\mathbf A_{\rm ext},\qquad \hat{\mathbf A}=\mathbf A_{\rm ext}+\hat{\mathbf a}.
$$

平均場近似での伝播関数：

$$
\begin{aligned} \mathcal O(x,x')&=\left\langle\langle x|\bigl(i\partial_0+\mu-\phi-\sigma+\tfrac1{2m}(-i\nabla+\mathbf A)^2-V\bigr)^{-1}|x'\rangle\right\rangle_{a,\sigma}\\ &=\bigl\langle\langle\mathbf x|U(t,t')|\mathbf x'\rangle\bigr\rangle_{a,\sigma}\\ &=\left\langle\int_{\substack{x(t)=x\\x(t')=x'}}Dx\,\exp\left[iS_0[x,\sigma]-i\int dt\,(\phi-\mathbf A\cdot\dot{\mathbf x})\right]\right\rangle_{a,\sigma}\\ &\overset{\rm MF}{\approx}\ \text{const.}\times\int_{\substack{x(t)=x\\x(t')=x'}}Dx\,\exp\left[iS_0[x,0]-iq_{\rm eff}\int d\mathbf x\cdot\mathbf A_{\rm ext}\right]. \end{aligned}
$$

> **【有効電荷】**
> 
> $$q_{\rm eff}=1-2s\nu=\frac1{1+2sp},$$
>

## 4.7　FQHE — ゆらぎ（2 次）の解析

- $a\to\bar a+a$、$\sigma\to\bar\sigma+\sigma$ とシフトし、作用を 2 次まで展開することが目標である。

- **有効場の理論の計算**（Calculating Eff. F.T.）：

$$
S[a,\sigma]=S[a]-\frac\theta2\int d^3x\,\sigma(x)b(x)+\frac12\int d^3x\,d^3x'\,\sigma(x)V^{-1}(\mathbf x-\mathbf x')\delta(x_0-x_0')\sigma(x').
$$

$S_{\rm CS}[a]\to S_{\rm CS}[a]-2\int d^3x\,\sigma b$ となるので、作用の $\sigma$ についての展開全体は次のようになる

$$
S[a,\sigma]\ \xrightarrow{\ \int D\sigma\ }\ S[a]+\frac12\int d^3x\,d^3x'\,b(x)V(\mathbf x-\mathbf x')\delta(x_0-x_0')b(x').
$$

$$
S[a,A']\equiv S_{\rm CF}[\bar a+a+A']+\frac\theta4S_{\rm CS}[\bar a+a],
$$

$$
S_{\rm CF}[a]=-i\,\mathrm{tr}\ln\left(i\partial_0+\mu-a_0-\frac1{2m}(-i\nabla-\mathbf a)^2-V\right)
$$

<!-- -->

- **外場についての展開**（Expansion with respect to ext. field）：

$$
S[a,A']\equiv\sum_nS^{(n)}[a,A'],\qquad K_{\mu\nu}(x,x')=\left.\frac{\delta^2S_{\rm CF}[a]}{\delta a_\mu(x)\delta a_\nu(x')}\right|_{a=\bar a},
$$

$$
S^{(2)}[a,A']=\frac12\int d^3x\,d^3x'\,(a+A')_\mu(x)K_{\mu\nu}(x,x')(a+A')_\nu(x')+\frac\theta4S_{\rm CS}[a],
$$

- **場の勾配についての展開**（Expansion with respect to grad. of field）：$S^{(2)}[a,A']=\sum_{l=0}^{\infty}S^{(2,l)}[a,A']$、ここで $S^{(2,l)}[a,A']$ は $l$ 次の微分 $(\partial_0,\partial_x)$ を含む項である。

$$
S^{(2,1)}[A']\sim A'_\mu(q)\,\frac{q^\mu q^\nu-q^2}{Dq^2+i\omega}\,A'_\nu(-q),\qquad S^{(2,1)}[a,A']=c\,S_{\rm CS}[a+A']+\frac\theta4S_{\rm CS}[a],
$$

- **線形応答**（Linear Response）：

$$
K_{\mu\nu}(q)=-i2c\,\epsilon_{\mu\sigma\nu}q_\sigma+\mathcal O(q^2),\qquad \sigma^0_{12}=-i\lim_{\omega\to0}\omega^{-1}K_{12}(\omega,\mathbf q).
$$

<!-- -->

- **最終的な有効場の理論**（Final Eff. F.T.）：

$$
\begin{aligned} &c_1S[a+b]+c_2S[a]\ \xrightarrow{\ \int Da\ }\ \left(c_1^{-1}+c_2^{-1}\right)^{-1}S[b]\\ \Longrightarrow\quad &S^{(2,1)}[a,A']\ \xrightarrow{\ \int Da\ }\ S_{\rm eff}[A']\equiv\frac{\sigma_{12}}2S_{\rm CS}[A'], \end{aligned}
$$

$$
\sigma_{12}\equiv\left(\frac1{\sigma^0_{12}}+\frac2\theta\right)^{-1},\qquad \theta=1/2\pi s\ \text{ and }\ \sigma^0_{12}=p/2\pi,
$$

- **分数量子ホール伝導度**（Fractional Quantum Hall Conductance）：

> **【分数量子ホール伝導度】**
> 
> $$\sigma_{12}=\frac1{2\pi}\,\frac{p}{1+2sp},$$
>

## 4.8　FQHE — Laughlin 波動関数

- $\nu=1$：$H=-\dfrac1{2m}\left(\nabla-iq_e\boldsymbol A\right)^2$、$\boldsymbol A=B/2\,(-y,x)$。

- 1 体の波動関数（1-body w.f.）：

$$
\Psi_n=\mathrm e^{-|z|^2/4l_B^2}\left(\partial_z-\frac1{2l_B^2}\bar z\right)^nf(z)
$$

- 軌道半径（radius）：

$$
r_m=\sqrt{2m}\,l_B,\qquad \psi_m=\sqrt{N_m}\,z^m\mathrm e^{-|z|^2/4l_B^2}
$$

![図 22](/posts/altland-cmft-ch9-topology/fig_22.png)

- $N$ 体の波動関数（n-body w.f.、$\nu=1$）：

$$
\Psi(z_1,\cdots,z_N)= \begin{vmatrix}1&1&\cdots\\ z_1&z_2&\cdots\\ (z_1)^2&(z_2)^2&\cdots\\ \vdots&\vdots&\vdots\end{vmatrix} \mathrm e^{-|z|^2/4l_B^2}=\prod_{i< j}(z_i-z_j)\,\mathrm e^{-|z|^2/4l_B^2}.
$$

![図 23](/posts/altland-cmft-ch9-topology/fig_23.png)

- **Laughlin 波動関数**（Laughlin w.f.）：

> **【Laughlin 波動関数】**
> 
> $$\Psi_m=\prod_{i< j}(z_i-z_j)^m\,\mathrm e^{-|z|^2/4l_B^2}$$
>

- $z_i$ の最高次数：$m(N-1)$、

$$
r_m=\sqrt{2\times m(N-1)}\,l_B=\sqrt m\,r_1,
$$

- 磁束量子の数：$m$ 倍に増える $\Rightarrow\nu=1/m$。

- 正孔励起の分数電荷（Fractional Charge of Hole Excitation）：

$$
\Psi^h\propto\prod_i(\xi-z_i)\,\Psi_m,
$$

- $m$ 個の正孔のみ $=$ $e^-$ を 1 個、点 $\xi$ で取り除くこと。

## 参考文献

1. A. Altland, B. D. Simons, *Condensed Matter Field Theory*.

2. D. Tong, *The Quantum Hall Effect*, TIFR Infosys Lectures.

3. Xiao-Gang Wen（文小刚），*Theory of Quantum Many-Body Systems*（《量子多体理论》）.
