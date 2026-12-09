---
title: "😍分数チャーン絶縁体(Fractional Chern Insulator)"
date: 2022-11-26T16:18:23+08:00
draft: false
math: true
tags: ["Fractional Chern Insulator", "Quantum Geometry", "Topology", "Reading Notes"]
categories: ["Physics Notes"]
---

本稿は、読者が分数チャーン絶縁体(Fractional Chern Insulator)の研究に素早く入門できるようにすることを目的とし、これまでの分数量子ホール効果、量子幾何、理想トポロジカルフラットバンドに関するノートを統合・整理するものである。同時に、近年の理想トポロジカルフラットバンド、Vortexability、Kähler 幾何などに関するさらに進んだ研究も紹介する。

<!--more-->

これまでの内容は以下を参照：

[分数量子ホール効果(FQHE)、GMP 代数と分数チャーン絶縁体(FCI)](https://zhuanlan.zhihu.com/p/574597173)

[量子幾何(Quantum Geometry)](https://zhuanlan.zhihu.com/p/580756343)

[トポロジカルフラットバンドにおける分数チャーン絶縁体｜バンド幾何と GMP 代数](https://zhuanlan.zhihu.com/p/580954377)

[なぜ Landau 準位は理想トポロジカルフラットバンドなのか？](https://zhuanlan.zhihu.com/p/581596244)

**手書き原稿（PDF）：**[fci_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/fci/fci_handwritten.pdf)

**LaTeX 組版版（PDF）：**[fci_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/fci/fci_latex.pdf)

> 原文は知乎（中国語）に掲載：<https://zhuanlan.zhihu.com/p/586913698>

---

**分数チャーン絶縁体と量子幾何**  
O空O扬O、清華大学

## 1　FQHE と GMP 代数

> **【GMP 代数（LLL へ射影した密度演算子）】**
> 
> $$\big[\bar{\hat n}_{\vec k},\bar{\hat n}_{\vec q}\big] =\Big(e^{\frac{k^*q\ell^2}{2}}-e^{\frac{kq^*\ell^2}{2}}\Big)\,\bar{\hat n}_{\vec k+\vec q}$$
>

**He-4 超流動**（He-4 SF）から**分数量子ホール液体**（FQH liquid）へ：

![図 1](/posts/fractional-chern-insulator-slides/fig_1.png)

**励起状態波動関数の仮定（Ansatz excitation w.f.）**：

$$
\text{He-4 SF:}\quad |\psi_{\vec q}\rangle=\hat n_{\vec q}\,|\psi_0\rangle , \qquad\qquad \text{FQH liquid:}\quad |\psi_{\vec q}\rangle=\bar{\hat n}_{\vec q}\,|\psi_0\rangle ,
$$

ここで $\bar{\hat n}_{\vec q}$ は、最低 Landau 準位（L.L.L.）へ射影した密度演算子 $\hat n_{\vec q}$ である。その交換子（commutator）から上の枠内の GMP 代数が得られる。

## 1.1　$\hat n_{\vec q}$ の L.L.L. への射影

問題：$\hat n_{\vec q}$ を L.L.L. へ射影すること $\overset{?}{\Longleftrightarrow}$ 置き換え $z_i^*\to 2\ell^2\dfrac{\partial}{\partial z_i}$。

**L.L.L. 状態**：

$$
\psi(z)=f(z)\,e^{-\frac{|z|^2}{4\ell^2}},\qquad |\psi_f\rangle\equiv|f\rangle .
$$

**内積**：

$$
\langle g|f\rangle=\int g^*(z^*)\,f(z)\,e^{-\frac{|z|^2}{2\ell^2}}\,dx\,dy .
$$

**行列要素**：

$$
\begin{aligned} \langle g|z^*|f\rangle&=\int g^*(z^*)\,z^*f(z)\,e^{-\frac{|z|^2}{2\ell^2}}\,dx\,dy\\ &=\int g^*(z^*)\Big[-2\ell^2\frac{\partial}{\partial z}e^{-\frac{|z|^2}{2\ell^2}}\Big]f(z)\,dx\,dy\\ &=\int g^*(z^*)\Big[2\ell^2\frac{\partial}{\partial z}f(z)\Big]e^{-\frac{|z|^2}{2\ell^2}}\,dx\,dy =\Big\langle g\Big|2\ell^2\frac{\partial}{\partial z}f\Big\rangle . \end{aligned}
$$

すなわち L.L.L. 内では $z_i^*\to 2\ell^2\,\partial/\partial z_i$ となる。

## 1.2　順序の問題

**順序の問題？**$zz^*=z^*z$ ？

$$
\langle g|zz^*|f\rangle=\int g^*(z^*)\,zz^*f(z)\,e^{-\frac{|z|^2}{2\ell^2}}\,dx\,dy =\int g^*(z^*)\Big[2\ell^2\frac{\partial}{\partial z}\,z f(z)\Big]e^{-\frac{|z|^2}{2\ell^2}}\,dx\,dy .
$$

したがって射影の規則は：

1.  **正規順序（Normal ordering）**：$zz^*\cdots z^*z=z^*\cdots z^*z\cdots z$（すべての $z^*$ を左へ移す）；

2.  **置き換え（Substitution）**：$z_i^*\to 2\ell^2\dfrac{\partial}{\partial z_i}$。

よって（上線は射影を表す）

$$
\begin{aligned} \bar{\hat n}_{\vec q}&=\sum_{j=1}^N\overline{e^{-i\vec q\cdot\hat{\vec r}_j}} =\sum_{j=1}^N\overline{e^{-iqz_j^*/2}\,e^{-iq^*z_j/2}} =\sum_{j=1}^N e^{-iq\ell^2\frac{\partial}{\partial z_j}}\,e^{-iq^*z_j/2},\\ \bar{\hat n}_{\vec q}&=e^{-q^2\ell^2/2}\sum_{j=1}^N e^{-iq^*z_j/2}\,e^{-iq\ell^2\frac{\partial}{\partial z_j}} . \end{aligned}
$$

## 1.3　GMP 代数の導出

> **【BCH 公式】**
>
> $[X,[X,Y]]=[Y,[X,Y]]=0$ ならば、
> 
> $$e^Xe^Y=e^{X+Y+\frac12[X,Y]} .$$
>

BCH 公式を用いて中央の二つの指数関数を入れ替える：

$$
\begin{aligned} \big[\bar{\hat n}_{\vec k},\bar{\hat n}_{\vec q}\big] &=\sum_{i=1}^N\sum_{j=1}^N e^{-ik\ell^2\frac{\partial}{\partial z_i}}\,\underline{e^{-ik^*z_i/2}\,e^{-iq\ell^2\frac{\partial}{\partial z_j}}}\,e^{-iq^*z_j/2}-(k\leftrightarrow q)\\ &=\sum_{i=1}^N e^{-ik\ell^2\frac{\partial}{\partial z_i}}\,\underline{e^{-ik^*z_i/2}\,e^{-iq\ell^2\frac{\partial}{\partial z_i}}}\,e^{-iq^*z_i/2}-(k\leftrightarrow q)\\ &=\sum_{i=1}^N e^{-ik\ell^2\frac{\partial}{\partial z_i}}\,\underline{e^{-iq\ell^2\frac{\partial}{\partial z_i}}\,e^{-ik^*z_i/2}\,e^{-\frac{k^*q\ell^2}{2}\left[z_i,\frac{\partial}{\partial z_i}\right]}}\,e^{-iq^*z_i/2}-(k\leftrightarrow q)\\ &=\Big(e^{\frac{k^*q\ell^2}{2}}-e^{\frac{kq^*\ell^2}{2}}\Big)\,\bar{\hat n}_{\vec k+\vec q} . \end{aligned}
$$

2 行目で $i\neq j$ の項は互いに可換であり、交換子の中で打ち消し合う。

実ベクトルで書くと、文献中の形と等価である（$q=q_x+iq_y$、$k^*q=\mathbf k\cdot\mathbf q+i\,\mathbf k\wedge\mathbf q$）：

$$
\big[\bar n_{\mathbf q_1},\bar n_{\mathbf q_2}\big]=2i\exp\Big(\frac{\mathbf q_1\cdot\mathbf q_2\,\ell_B^2}{2}\Big)\sin\Big(\frac{\mathbf q_1\wedge\mathbf q_2\,\ell_B^2}{2}\Big)\bar n_{\mathbf q_1+\mathbf q_2}, \qquad \mathbf q_1\wedge\mathbf q_2\equiv\hat{\mathbf z}\cdot(\mathbf q_1\times\mathbf q_2)
$$

$$
\Longleftrightarrow\qquad \mathcal P n_{\mathbf q}\mathcal P\equiv e^{-q^2\ell_B^2/4}\,\bar\rho_{\mathbf q},\qquad \big[\bar\rho_{\mathbf q_1},\bar\rho_{\mathbf q_2}\big]=2i\sin\Big(\frac{\mathbf q_1\wedge\mathbf q_2\,\ell_B^2}{2}\Big)\bar\rho_{\mathbf q_1+\mathbf q_2} .
$$

## 1.4　励起エネルギーと FQHE の安定性

**$|\psi_{\vec q}\rangle=\bar{\hat n}_{\vec q}|\psi_0\rangle$ の励起エネルギー？**$\Longleftrightarrow$**FQHE の安定性**

$$
E_{\vec q}=\frac{\langle\psi_{\vec q}|\hat H|\psi_{\vec q}\rangle}{\langle\psi_{\vec q}|\psi_{\vec q}\rangle} =\frac{\big\langle\psi_0\big|\bar{\hat n}_{\vec q}^\dagger\hat H\bar{\hat n}_{\vec q}\big|\psi_0\big\rangle}{\big\langle\psi_0\big|\bar{\hat n}_{\vec q}^\dagger\bar{\hat n}_{\vec q}\big|\psi_0\big\rangle} .
$$

分子は次のように書ける

$$
\big\langle\psi_0\big|\bar{\hat n}_{\vec q}^\dagger\hat H\bar{\hat n}_{\vec q}\big|\psi_0\big\rangle =E_0\big\langle\psi_0\big|\bar{\hat n}_{\vec q}^\dagger\bar{\hat n}_{\vec q}\big|\psi_0\big\rangle +\frac12\Big\langle\psi_0\Big|\Big[\bar{\hat n}_{\vec q}^\dagger,\big[\hat H,\bar{\hat n}_{\vec q}\big]\Big]\Big|\psi_0\Big\rangle ,
$$

**射影振動子強度**（projected oscillator strength）と**射影構造因子**（projected static structure factor）を定義する

$$
\bar f(q)\equiv\frac1{2N}\Big\langle\psi_0\Big|\Big[\bar{\hat n}_{\vec q}^\dagger,\big[\hat H,\bar{\hat n}_{\vec q}\big]\Big]\Big|\psi_0\Big\rangle, \qquad \bar S(q)\equiv\frac1N\big\langle\psi_0\big|\bar{\hat n}_{\vec q}^\dagger\bar{\hat n}_{\vec q}\big|\psi_0\big\rangle ,
$$

すると

> **【励起エネルギー】**
> 
> $$E_{\vec q}=E_0+\frac{\bar f(\vec q)}{\bar S(\vec q)} .$$
>

**GMP の出番！**$\mathcal P_{LLL}|\psi_0\rangle=|\psi_0\rangle$、$\mathcal P_{LLL}^2=\mathcal P_{LLL}$ なので、$\bar f$ 中の $\hat H$ は射影後の $\bar{\hat H}$ に置き換えられる：

$$
\bar f(q)\equiv\frac1{2N}\Big\langle\psi_0\Big|\Big[\bar{\hat n}_{\vec q}^\dagger,\big[\bar{\hat H},\bar{\hat n}_{\vec q}\big]\Big]\Big|\psi_0\Big\rangle ,
$$

そして $\big[\bar{\hat H},\bar{\hat n}_{\vec q}\big]$ は GMP 代数だけで計算できる。ここで相互作用ハミルトニアンとその射影は

$$
H=\frac1{2\mathcal A}\sum_{\vec q}v_q\big(\hat n_{\vec q}^\dagger\hat n_{\vec q}-N\big) \ \Longrightarrow\ \bar H=\frac1{2\mathcal A}\sum_{\vec q}v_q\Big(\overline{\hat n_{\vec q}^\dagger\hat n_{\vec q}}-N\Big) =\frac1{2\mathcal A}\sum_{\vec q}v_q\Big(\bar{\hat n}_{\vec q}^\dagger\bar{\hat n}_{\vec q}-Ne^{-q^2\ell^2/2}\Big).
$$

<strong>射影構造因子。</strong>通常の構造因子は

$$
S(q)\equiv\frac1N\big\langle\psi_0\big|\hat n_{\vec q}^\dagger\hat n_{\vec q}\big|\psi_0\big\rangle =\frac1N\big\langle\psi_0\big|\mathcal P_{LLL}\hat n_{\vec q}^\dagger\hat n_{\vec q}\mathcal P_{LLL}\big|\psi_0\big\rangle =\frac1N\Big\langle\psi_0\Big|\overline{\hat n_{\vec q}^\dagger\hat n_{\vec q}}\Big|\psi_0\Big\rangle .
$$

一方

$$
\begin{aligned} \bar{\hat n}_{\vec q}\bar{\hat n}_{-\vec q} &=\sum_j e^{-iq\ell^2\frac{\partial}{\partial z_j}}e^{-i\frac{q^*z_j}{2}}\sum_k e^{+iq\ell^2\frac{\partial}{\partial z_k}}e^{+i\frac{q^*z_k}{2}}\\ &=\sum_{j,k}e^{-iq\ell^2\left[\frac{\partial}{\partial z_j}-\frac{\partial}{\partial z_k}\right]} e^{-iq^*\left[\frac{z_j-z_k}{2}\right]}e^{-\frac{q^2\ell^2}{2}\left[\frac{\partial}{\partial z_k},z_j\right]} =\overline{\hat n_{\vec q}\hat n_{-\vec q}}+N\Big[e^{-\frac{q^2\ell^2}{2}}-1\Big] . \end{aligned}
$$

二つの項はそれぞれ $S(q)$ と $S_1(q)$ を与える：

> **【射影構造因子】**
> 
> $$\bar S(q)=S(q)-S_1(q),\qquad S_1(\vec q)=1-e^{-q^2\ell^2/2} .$$
>

## 2　格子系における GMP 代数

連続系の場合（L.L.L.）：

$$
\big[\bar\rho_{\mathbf q_1},\bar\rho_{\mathbf q_2}\big]=2i\sin\Big(\frac{\mathbf q_1\wedge\mathbf q_2\,\ell_B^2}{2}\Big)\bar\rho_{\mathbf q_1+\mathbf q_2}\qquad(\text{射影 }\mathcal P_{LLL}).
$$

$\Downarrow$ 格子では第 $\alpha$ バンドへ射影する：

$$
\mathcal P_\alpha=\sum_{\mathbf k}|\mathbf k,\alpha\rangle\langle\mathbf k,\alpha| .
$$

$q$ について展開する：

$$
\begin{aligned} \rho_q&=e^{-iq\cdot r}=1+(-iq\cdot r)+\frac1{2!}(-iq\cdot r)^2+\dots\\ \bar\rho_q&=\mathcal P_\alpha\rho_q\mathcal P_\alpha=\mathcal P_\alpha-i\mathcal P_\alpha(q\cdot r)\mathcal P_\alpha-\frac1{2!}\mathcal P_\alpha(q\cdot r)^2\mathcal P_\alpha+\dots \end{aligned}
$$

$\mathcal O(q^2)$：

$$
[\bar\rho_{q_1},\bar\rho_{q_2}]=\big[-i\mathcal P_\alpha(q_1\cdot r)\mathcal P_\alpha,\,-i\mathcal P_\alpha(q_2\cdot r)\mathcal P_\alpha\big]+\mathcal O(q^3).
$$

$\mathcal O(q^3)$：

$$
\begin{aligned} \mathcal O(q^3)&=\Big[-i\mathcal P_\alpha(q_1\cdot r)\mathcal P_\alpha,\,-\frac1{2!}\mathcal P_\alpha(q_2\cdot r)^2\mathcal P_\alpha\Big] +\Big[-\frac1{2!}\mathcal P_\alpha(q_1\cdot r)^2\mathcal P_\alpha,\,-i\mathcal P_\alpha(q_2\cdot r)\mathcal P_\alpha\Big]\\ &=\frac i2\big(q_{1a}q_{2b}q_{2c}-q_{2a}q_{1b}q_{1c}\big)\big[\mathcal P_\alpha r_a\mathcal P_\alpha,\ \mathcal P_\alpha r_br_c\mathcal P_\alpha\big]\\ &=\frac i2\big(q_{1a}q_{2b}q_{2c}-q_{2a}q_{1b}q_{1c}\big)\big[\,\cdots\,\big] \end{aligned}
$$

**結論**：

- $\mathcal O(q^2)\ \longrightarrow$ (G1) Berry 曲率は $\boldsymbol k$ に依存しない。

- $\mathcal O(q^3)\ \longrightarrow$ (G2) Fubini–Study 計量は $\boldsymbol k$ に依存しない。

すなわち：$\mathcal O(q^2)$ の次数では **Berry 曲率**（Berry curvature）が平坦であること、$\mathcal O(q^3)$ の次数では **Fubini–Study 計量**（Fubini–Study metric）が平坦であることが要求される。

## 2.1　量子幾何テンソルの不等式

> **【トレースと行列式の不等式】**
> 
> $$\operatorname{tr}g^\alpha(k)\ \ge\ 2\sqrt{\det g^\alpha}\ \ge\ |\mathcal B^\alpha(k)|$$
>

まず二つ目の不等号を証明する：

$$
\det g^\alpha(k)\ge\frac{|\mathcal B^\alpha(k)|^2}{4} \iff \det Q^\alpha(k)=\det g^\alpha(k)-\frac{|\mathcal B^\alpha(k)|^2}{4}\ge0 ,
$$

ここで**量子幾何テンソル**（quantum geometric tensor）は

$$
Q^\alpha_{ij}(k)=\big\langle\partial_iu^\alpha_k\big|1-\mathcal P^\alpha_k\big|\partial_ju^\alpha_k\big\rangle .
$$

次のようにおく

$$
{}|\alpha\rangle\equiv\big(1-\mathcal P^\alpha_k\big)|\partial_1u^\alpha_k\rangle,\qquad |\beta\rangle\equiv\big(1-\mathcal P^\alpha_k\big)|\partial_2u^\alpha_k\rangle ,
$$

すると

$$
\det Q^\alpha=Q^\alpha_{11}Q^\alpha_{22}-Q^\alpha_{12}Q^\alpha_{21}=\langle\alpha|\alpha\rangle\langle\beta|\beta\rangle-|\langle\alpha|\beta\rangle|^2 ,
$$

したがって

$$
\det Q^\alpha=\langle\alpha|\alpha\rangle\langle\beta|\beta\rangle-|\langle\alpha|\beta\rangle|^2\ge0 .
$$

次に一つ目の不等号を証明する。$g^\alpha$ を次のように書く

$$
g^\alpha=\sqrt{\det g^\alpha}\begin{pmatrix}\tilde g_{11}&\tilde g_{12}\\ \tilde g_{21}&\tilde g_{22}\end{pmatrix}, \qquad \det\tilde g=\tilde g_{11}\tilde g_{22}-\tilde g_{12}\tilde g_{21}=1 ,
$$

すると

$$
\begin{aligned} \operatorname{tr}g^\alpha&=\sqrt{\det g^\alpha}\,(\tilde g_{11}+\tilde g_{22})\\ &\ge2\sqrt{\det g^\alpha}\sqrt{\tilde g_{11}\tilde g_{22}}\\ &=2\sqrt{\det g^\alpha}\sqrt{1+\tilde g_{12}\tilde g_{21}}\\ &=2\sqrt{\det g^\alpha}\sqrt{1+\tilde g_{12}^2}\\ &\ge2\sqrt{\det g^\alpha}\ \ge\ |\mathcal B^\alpha| . \end{aligned}
$$

等号成立条件：

$$
\operatorname{tr}g^\alpha=2\sqrt{\det g^\alpha}\iff g^\alpha\propto\mathbb I_{2\times2} .
$$

## 2.2　Roy の四つの条件

> **【FCI のバンド幾何条件（Roy）】**
>
> - Berry 曲率は $\boldsymbol k$ に依存しない。
>
> - Fubini–Study 計量は $\boldsymbol k$ に依存しない。
>
> - 行列式不等式 $\int d^2\boldsymbol k\sqrt{\det g_{\mathrm{FS}}}\ge\pi|C|$ が飽和する（行列式条件）。
>
> - トレース不等式 $\int d^2\boldsymbol k\,\operatorname{tr}g_{\mathrm{FS}}(\boldsymbol k)\ge2\pi|C|$ が飽和する（トレース条件）。

![図 2](/posts/fractional-chern-insulator-slides/fig_2.png)

すなわち：(G1) は $\mathcal O(q^2)$ から、(G2) は $\mathcal O(q^3)$ から来ており、(G3) は格子における一般化された GMP 代数（左）に、(G4) は標準的な GMP 代数（右）に対応する。

**前提条件！**(G1)(G2) は (G3)(G4) の前提である。

## 3　従来の FCI 指標

- $\mathcal O(q^2)$ は平坦な Berry 曲率を要求する；

- $\mathcal O(q^3)$ は平坦な Fubini–Study 計量を要求する；

- $\det g^\alpha=\dfrac{|\mathcal B_\alpha|^2}{4}$ のとき、格子系における一般化された GMP 代数が得られる

$$
[\bar\rho_{q_1},\bar\rho_{q_2}]=2i\sin\Big(\frac{q_1\wedge q_2\,\bar{\mathcal B}_\alpha}{2}\Big)e^{q_{1l}g^\alpha_{lm}q_{2m}}\bar\rho_{q_1+q_2};
$$

- $\operatorname{tr}g^\alpha=|\mathcal B_\alpha|$ のとき、格子系における標準的な GMP 代数が得られる

$$
[\bar\rho_{q_1},\bar\rho_{q_2}]=2i\sin\Big(\frac{q_1\wedge q_2\,\bar{\mathcal B}_\alpha}{2}\Big)e^{q_1\cdot q_2\ell_B^2/2}\bar\rho_{q_1+q_2}.
$$

$\Longrightarrow$ これにより従来の **FCI 判定基準**（FCI indicators）が得られる：

> **【従来の FCI 指標】**
>
> - Berry 曲率の平坦性：$\sqrt{\langle\Delta\mathcal B_\alpha(k)^2\rangle}\equiv\sqrt{\langle\mathcal B_\alpha(k)^2\rangle-\langle\mathcal B_\alpha(k)\rangle^2}$
>
> - Fubini–Study 計量の平坦性：$\sqrt{\langle\Delta g^\alpha_{ab}(k)^2\rangle}\equiv\sqrt{\langle g^\alpha_{ab}(k)^2\rangle-\langle g^\alpha_{ab}(k)\rangle^2}$
>
> - 行列式条件：$\mathcal D\equiv\int_{BZ}d^2k\,D(k)$、$D(k)\equiv\sqrt{\det g^\alpha(k)}-\dfrac{|\mathcal B_\alpha(k)|}{2}$
>
> - トレース条件：$\mathcal T\equiv\int_{BZ}d^2k\,T(k)$、$T(k)\equiv\operatorname{tr}g^\alpha(k)-|\mathcal B_\alpha(k)|$
>
> **+**
>
> - バンドの平坦性：$\sqrt{\langle\Delta E(k)^2\rangle}\equiv\sqrt{\langle E(k)^2\rangle-\langle E(k)\rangle^2}$

## 4　Landau 準位のバンド幾何

**従来の Bloch の定理。**

$$
H\psi_k(r)=E_k\psi_k(r),\qquad \mathcal T(R)\psi_k(r)=\psi_k(r+R)=e^{ik\cdot R}\psi_k(r).
$$

**PBC**（周期境界条件）：

$$
u_k(r)=e^{-ik\cdot r}\psi_k(r),\qquad u_k(r)=u_k(r+R).
$$

<strong>磁気 Bloch の定理。</strong>磁場があると $[H,\mathcal T(R)]\neq0$ なので、代わりに**磁気並進演算子**（magnetic translation）を用いる

$$
\mathcal M(\mathbf R)\equiv e^{-i\xi_{\mathbf R}(\mathbf r)}\mathcal T(\mathbf R),\qquad \nabla\xi_{\mathbf R}(\mathbf r)=\mathbf A(\mathbf r+\mathbf R)-\mathbf A(\mathbf r),
$$

$$
H\psi_k(r)=E_k\psi_k(r),\qquad \mathcal M(\mathbf R)\psi_{m,\mathbf k}(\mathbf r)=e^{i\mathbf k\cdot\mathbf R}\psi_{m,\mathbf k}(\mathbf r).
$$

**Twisted BC**（ねじれ境界条件）：

$$
u_k(r)=e^{-ik\cdot r}\psi_k(r),\qquad u_{m,\mathbf k}(\mathbf r+\mathbf R)=e^{i\xi_{\mathbf R}(\mathbf r)}u_{m,\mathbf k}(\mathbf r).
$$

<strong>並進演算子の可換性。</strong>磁場がないとき $[\mathcal T(R_1),\mathcal T(R_2)]=0$：

$$
\mathcal T(R_1)\mathcal T(R_2)\psi_k(r)=\mathcal T(R_1)e^{ik\cdot R_2}\psi_k(r)=e^{ik\cdot(R_1+R_2)}\psi_k(r)=\mathcal T(R_2)\mathcal T(R_1)\psi_k(r).
$$

磁場があるとき（$[H,\mathcal T(R)]\neq0$ なので $\mathcal M(\mathbf R)$ を用いる）、磁気並進は一般に可換でない：

$$
\hat{\mathcal M}(\boldsymbol R_1)\hat{\mathcal M}(\boldsymbol R_2)=\hat{\mathcal M}(\boldsymbol R_2)\hat{\mathcal M}(\boldsymbol R_1)\,\zeta, \qquad \zeta:=e^{i2\pi\phi},\quad \phi:=\frac{BA}{h/e}.
$$

**ここでは次のように選ぶ**：$|B|a_xa_y=2\pi$、$\mathcal M(\mathbf R)\psi_{m,\mathbf k}(\mathbf r)=e^{i\mathbf k\cdot\mathbf R}\psi_{m,\mathbf k}(\mathbf r)$。

**磁気並進**：$[H,\mathcal T(R)]\neq0\ \Rightarrow\ \mathcal M(\mathbf R)\equiv e^{-i\xi_{\mathbf R}(\mathbf r)}\mathcal T(\mathbf R)$、$\nabla\xi_{\mathbf R}(\mathbf r)=\mathbf A(\mathbf r+\mathbf R)-\mathbf A(\mathbf r)$。以下より

$$
\left. \begin{aligned} &\mathcal M(\mathbf R)\psi_{m,\mathbf k}(\mathbf r)=e^{-i\xi_{\mathbf R}(\mathbf r)}\mathcal T(\mathbf R)\psi_{m,\mathbf k}(\mathbf r)=e^{-i\xi_{\mathbf R}(\mathbf r)}\psi_{m,\mathbf k}(\mathbf r+\mathbf R)\\ &\mathcal M(\mathbf R)\psi_{m,\mathbf k}(\mathbf r)=e^{i\mathbf k\cdot\mathbf R}\psi_{m,\mathbf k}(\mathbf r)\\ &u_k(r)=e^{-ik\cdot r}\psi_k(r) \end{aligned} \ \right\} \ \Longrightarrow
$$

$$
u_{m,\mathbf k}(\mathbf r+\mathbf R)=e^{i\xi_{\mathbf R}(\mathbf r)}u_{m,\mathbf k}(\mathbf r) \quad\text{（Twisted BC）}.
$$

<strong>Landau 準位 $\to$ バンド。</strong>Landau ゲージでは

$$
\mathbf A(\mathbf r)=(0,\,Bx),\qquad \xi_{\mathbf a_x}(\mathbf r)=Ba_xy,\qquad \xi_{\mathbf a_y}(\mathbf r)=0,
$$

二つの $\xi$ はどちらも

$$
\nabla\xi_{\mathbf R}(\mathbf r)=\mathbf A(\mathbf r+\mathbf R)-\mathbf A(\mathbf r)
$$

から得られる。

**ねじれ境界条件（Twisted BC）。**

$$
u_{m,\mathbf k}(x+a_x,y)=e^{iBa_xy}\,u_{m,\mathbf k}(x,y),\qquad u_{m,\mathbf k}(x,y+a_y)=u_{m,\mathbf k}(x,y).
$$

Landau ゲージにおける Landau 準位の固有状態（$K_y\in\mathbb R$）

$$
\eta_{K_y}(x,y)=h_m\!\left(x-K_y/B\right)e^{iK_yy},\qquad a_x\to0,\quad a_y\to\infty,\quad |B|a_xa_y=2\pi
$$

は単独では上のねじれ境界条件を満たさないが、それらの重ね合わせ

$$
\psi_{m,\mathbf k}=\int_{-\infty}^{\infty}dK_y\,C_m(K_y;\mathbf k)\,\eta_{K_y},\qquad C_m(K_y;\mathbf k)=\sum_{l=-\infty}^{\infty}e^{ik_xa_xl}\,\delta\!\left(K_y-\left(k_y+\frac{2\pi l}{a_y}\right)\right)
$$

はねじれ境界条件を満たす。

*参考*：S. H. Simon and M. S. Rudner, *Contrasting lattice geometry dependent versus independent quantities: Ramifications for Berry curvature, energy gaps, and dynamics*.

## 4.1　平坦な幾何は厳しすぎるかもしれない！

Bloch 状態 $|\psi_n(\mathbf k)\rangle=e^{i\mathbf k\cdot\hat{\mathbf r}}|u_n(\mathbf k)\rangle$。単位胞内の第 $\alpha$ 軌道の位置を $\mathbf x^{(1)}_\alpha$ から $\mathbf x^{(2)}_\alpha$ へ動かす：

$$
\delta\mathbf x_\alpha\equiv\mathbf x^{(2)}_\alpha-\mathbf x^{(1)}_\alpha \quad\Longrightarrow\quad u^{(2)}_{n\alpha}(\mathbf k)=e^{-i\mathbf k\cdot\delta\mathbf x_\alpha}\,u^{(1)}_{n\alpha}(\mathbf k).
$$

$\delta\mathbf x_\alpha$ が**単位胞の埋め込み自由度**（unit cell embedding d.o.f.）である。

> **【定義】**
> 
> $$\boldsymbol{\mathcal A}_n(\mathbf k)=i\langle u_n(\mathbf k)|\nabla_{\mathbf k}|u_n(\mathbf k)\rangle,\qquad \boldsymbol\Omega_n(\mathbf k)=\nabla_{\mathbf k}\times\boldsymbol{\mathcal A}_n(\mathbf k).$$
>

上の変換を代入すると

$$
\begin{aligned} \boldsymbol{\mathcal A}^{(2)}_n(\mathbf k)&=\boldsymbol{\mathcal A}^{(1)}_n(\mathbf k)+\overline{\delta\mathbf x_n}(\mathbf k),\\ \boldsymbol\Omega^{(2)}_n(\mathbf k)&=\boldsymbol\Omega^{(1)}_n(\mathbf k)+\nabla_{\mathbf k}\times\overline{\delta\mathbf x_n}(\mathbf k), \end{aligned} \qquad \overline{\delta\mathbf x_n}(\mathbf k)\equiv\sum_\alpha\delta\mathbf x_\alpha\,|u_{n\alpha}(\mathbf k)|^2 .
$$

## 4.2　ゲージ変換との違い

- **単位胞埋め込み変換**：$|\psi_n(\mathbf k)\rangle=e^{i\mathbf k\cdot\hat{\mathbf r}}|u_n(\mathbf k)\rangle$、$\delta\mathbf x_\alpha\equiv\mathbf x^{(2)}_\alpha-\mathbf x^{(1)}_\alpha$ $\Rightarrow$ $u^{(2)}_{n\alpha}(\mathbf k)=e^{-i\mathbf k\cdot\delta\mathbf x_\alpha}u^{(1)}_{n\alpha}(\mathbf k)$。

- **ゲージ変換**（Berry 曲率は不変）：

$$
{}|u_k\rangle\to|u'_k\rangle\equiv e^{i\phi(k)}|u_k\rangle,\qquad \phi(k)=\phi(k+G)\ \bmod 2\pi .
$$

一般に $\delta\mathbf x_\alpha\notin\{\mathbf R_i\}\Rightarrow\delta\mathbf x_\alpha\cdot\mathbf k\neq0\ \bmod 2\pi$：埋め込み変換の位相 $e^{-i\mathbf k\cdot\delta\mathbf x_\alpha}$ は一般にゲージ変換の位相 $e^{i\phi(k)}$ ではない。

![図 3](/posts/fractional-chern-insulator-slides/fig_3.png)

すなわち単位胞の埋め込みを変えても、強束縛パラメータ $\{t_{ij}\},\{U_{ij}\}$ は変わらず、スペクトル $\{E_n\}$ も変わらず、多体ギャップと FCI の安定性も変わらない。しかし上の $\boldsymbol{\mathcal A}^{(2)}_n,\ \boldsymbol\Omega^{(2)}_n$ はすでに変わっているので、フラットバンドの幾何条件は単位胞埋め込み自由度の選び方に依存する：（G1）Berry 曲率が $\mathbf k$ に依存しない；（G2）Fubini–Study 計量が $\mathbf k$ に依存しない；（G3）行列式条件が飽和する；（G4）トレース条件が飽和する。

**平坦な幾何は厳しすぎるかもしれない！**

*参考*：J. Wang, J. Cano, A. J. Millis, Z. Liu and B. Yang, *Exact Landau Level Description of Geometry and Interaction in a Flatband*； J. Wang, S. Klevtsov and Z. Liu, *Origin of Model Fractional Chern Insulators in All Topological Ideal Flatbands: Explicit Color-entangled Wavefunction and Exact Density Algebra*.

- (G1) Berry 曲率が $\mathbf k$ に依存しない、(G2) Fubini–Study 計量が $\mathbf k$ に依存しない：重要ではない (?)

- (G3) 行列式条件、(G4) トレース条件：**重要 (?)**

## 5　条件の緩和：バンド幾何は $\mathbf k$ に依存してよい

> **【トレース条件 $\Longleftrightarrow$ $k$-正則性】**
>
> - **トレース条件**（trace condition）：$\operatorname{tr}g_{FS}-|\mathcal B|=0$、$g^{FS}_{\mu\nu}(\mathbf k)=\frac12\delta_{\mu\nu}|\mathcal B(\mathbf k)|$；
>
> - **$k$-正則性**（$k$-holomorphicity）：$u_{\mathbf k}=u_k=u_{k_x+ik_y}\ \Leftrightarrow\ \bar\partial_ku_{\mathbf k}=0$。

両者は等価である。$\Downarrow$ 一般化できるか？

## 6　一般化：トポロジカル理想フラットバンド

*参考*：J. Wang, J. Cano, A. J. Millis, Z. Liu and B. Yang, *Exact Landau Level Description of Geometry and Interaction in a Flatband*.

等方的なトレース条件を一般の定数行列 $\omega_{\mu\nu}$ へ拡張する（**トポロジカル理想フラットバンド**（topological ideal flatband））：

$$
g^{FS}_{\mu\nu}(\mathbf k)=\frac12\delta_{\mu\nu}|\mathcal B(\mathbf k)| \quad\Longrightarrow\quad g^{FS}_{\mu\nu}(\mathbf k)=\frac12\omega_{\mu\nu}|\mathcal B(\mathbf k)|,
$$

$$
\mathcal Q^{ab}_{\mathbf k}\,\omega_b=0\quad\text{for}\quad\forall\mathbf k,\qquad \omega^{ab}=\omega^a\omega^{b*}+\omega^{a*}\omega^b,\qquad i\epsilon^{ab}=\omega^{a*}\omega^b-\omega^a\omega^{b*}.
$$

**等方的な場合：**

$$
\omega_\mu=\frac1{\sqrt2}(1,i),\qquad \omega_{\mu\nu}=\omega^*_\mu\omega_\nu+\omega^*_\nu\omega_\mu,\qquad \omega_{\mu\nu}=\begin{pmatrix}1&0\\0&1\end{pmatrix}.
$$

複素座標 $k\equiv\omega^a\mathbf k_a$ をとると、（規格化を除いて）

$$
u^{\rm Bloch}_{\mathbf k}(\mathbf r)=N_{\mathbf k}\,u^{\rm holo}_k(\mathbf r),\qquad \bar\partial_ku^{\rm holo}_k=0 .
$$

> **【Kähler 幾何】**
> 
> $$\text{Trace}'\text{ condition: }\ \operatorname{tr}g'_{\rm FS}-|\mathcal F'|=0 \quad\Longleftrightarrow\quad \text{}k\text{-holomorphic: }\ \bar\partial_k|u'_k\rangle=0 .$$
>

*参考*：J. Wang, S. Klevtsov and Z. Liu, *Origin of Model Fractional Chern Insulators in All Topological Ideal Flatbands: Explicit Color-entangled Wavefunction and Exact Density Algebra*.

## 6.1　Berry 曲率 $\sim$ 規格化

$$
u^{\rm Bloch}_{\mathbf k}(\mathbf r)=N_{\mathbf k}\,u^{\rm holo}_k(\mathbf r),\qquad \bar\partial_ku^{\rm holo}_k=0,\qquad k\equiv\omega^a\mathbf k_a .
$$

Berry 接続として $\bar A_{\mathbf k}\equiv\omega_a\boldsymbol A^a_{\mathbf k}$ をとると、

$$
\begin{aligned} \bar A_k&\equiv-i\langle u^{\rm Bloch}_{\mathbf k}|\bar\partial_ku^{\rm Bloch}_{\mathbf k}\rangle\\ &=-i\int d^2\mathbf r\;N_{\mathbf k}u^{{\rm holo}*}_k(\mathbf r)\,\bar\partial_k\!\left[N_{\mathbf k}u^{\rm holo}_k(\mathbf r)\right]\\ &=-i\left(N_{\mathbf k}^{-1}\bar\partial_kN_{\mathbf k}\right)\int d^2\mathbf r\;N_{\mathbf k}^2\,u^{{\rm holo}*}_k(\mathbf r)\,u^{\rm holo}_k(\mathbf r)\\ &=-i\,\bar\partial_k\log N_{\mathbf k}. \end{aligned}
$$

Berry 曲率は

$$
\Omega_{\mathbf k}=-i\left(\partial_k\bar A_{\mathbf k}-\bar\partial_kA_{\mathbf k}\right) \quad\Longrightarrow\quad \boxed{\ \Omega_{\mathbf k}=-2\,\partial_k\bar\partial_k\ln N_{\mathbf k}\ }
$$

$N_{\mathbf k}$ から Gauss 部分を分離する：

> **【Berry 曲率 = 定数 + ゆらぎ】**
> 
> $$N_{\mathbf k}=e^{-\frac{\mathcal C}{4}|\mathbf k|^2}\,\tilde N_{\mathbf k},\qquad \Omega_{\mathbf k}=\mathcal C+\tilde\Omega_{\mathbf k},\qquad \tilde\Omega_{\mathbf k}=-2\,\partial_k\bar\partial_k\ln\tilde N_{\mathbf k}.$$
>

## 6.2　規格化の再定義による Berry 曲率の平坦化

![図 4](/posts/fractional-chern-insulator-slides/fig_4.png)

論文の脚注 \[64\] の意味は次のとおりである：これは波動関数の $L^2$ ノルムの定義を $\mathbf k$ とともに変化するように変えることと等価であり、$\langle\cdot|\cdot\rangle'_{L^2}=\tilde N_{\mathbf k}^2\langle\cdot|\cdot\rangle_{L^2}$；修正後の $L^2$ ノルムで規格化された波動関数 $u_{\mathbf k}(\mathbf r)$ は新しい Hilbert 空間 $\tilde{\mathcal H}$ に属する。

![図 5](/posts/fractional-chern-insulator-slides/fig_5.png)

**渦付与可能性**（vortexability）、トレース条件、$k$-正則性の三者は互いに等価である。

<strong>等方的な場合：トレース条件 $\Longleftrightarrow$ 渦付与可能性。</strong>次を定義する

$$
{}|u_{\mathbf ka}\rangle:=e^{-i\mathbf k\cdot\mathbf r}|\psi_{\mathbf ka}\rangle,\qquad \mathcal Q:=1-\mathcal P=1-\sum_{\mathbf ka}|\psi_{\mathbf ka}\rangle\langle\psi_{\mathbf ka}| .
$$

次の式

$$
-i\nabla_{\mathbf k}|\psi^a_{\mathbf k}\rangle=\hat{\mathbf r}\,|\psi^a_{\mathbf k}\rangle+e^{i\mathbf k\mathbf r}\left(-i\nabla_{\mathbf k}\right)|u^a_{\mathbf k}\rangle
$$

に $\mathcal Q$ を作用させると

$$
\mathcal Q\mathbf r\,|\psi^a_{\mathbf k}\rangle=\mathcal Q\,ie^{i\mathbf k\cdot\mathbf r}\nabla_{\mathbf k}|u^a_{\mathbf k}\rangle .
$$

$\langle\psi_{\mathbf k'}|e^{i\mathbf k\cdot\mathbf r}\nabla_{\mathbf k}|u_{\mathbf k}\rangle$ は $\mathbf k\neq\mathbf k'$ のとき消えるので、

$$
\mathcal Q\,e^{i\mathbf k\cdot\mathbf r}\nabla_{\mathbf k}|u_{\mathbf k}\rangle=e^{i\mathbf k\cdot\mathbf r}Q(\mathbf k)\nabla_{\mathbf k}|u_{\mathbf k}\rangle .
$$

複素座標 $z$ をとると、

$$
\mathcal Qz\,|\psi_{\mathbf ka}\rangle=0\quad\Longleftrightarrow\quad Q(\mathbf k)\,\bar\partial_k|u_{\mathbf ka}\rangle=0,
$$

> **【トレース条件からのずれ = 渦付与可能性からのずれ】**
> 
> $$\int d^2\mathbf k\,\big(\operatorname{tr}g_{\rm FS}(\mathbf k)-\mathcal F(\mathbf k)\big)=\sum_a\int d^2\mathbf k\,\big\|Q(\mathbf k)\,\bar\partial_ku^a_{\mathbf k}\big\|^2 .$$
>

*参考*：P. J. Ledwith, A. Vishwanath and D. E. Parker, *Vortexability: A Unifying Criterion for Ideal Fractional Chern Insulators*.

![図 6](/posts/fractional-chern-insulator-slides/fig_6.png)

渦の付与（Vortex attachment）：

$$
{}|\Psi^{(2s)}\rangle=\prod_{i< j}(z_i-z_j)^{2s}\,|\Psi_{\nu=1}\rangle .
$$

**一般化：**

$$
z(\mathbf r)=x^{(z)}+iy^{(z)}=x'+iy' .
$$

$$
{}|u_{\mathbf ka}\rangle:=e^{-i\mathbf k\cdot\mathbf r}|\psi_{\mathbf ka}\rangle \quad\Longrightarrow\quad |u^{(z)}_{\mathbf ka}\rangle=e^{-i\mathbf k\cdot\mathbf r^{(z)}}|\psi_{\mathbf ka}\rangle .
$$

これはまさに単位胞埋め込み自由度である：$\mathbf r'(\mathbf r+\mathbf a)=\mathbf r'(\mathbf r)+\mathbf a$。これに対応して（$\Updownarrow$）、

> **【一般化されたトレース条件】**
> 
> $$T=\left[\min_{\mathbf r'(\mathbf r)}\int\operatorname{tr}g'_{\rm FS}\,d^2\mathbf k\right]-2\pi C\ \ge\ 0 .$$
>

## 7　Berry 曲率の平坦化手順

*参考*：D. Varjas, A. Abouelkomsan, K. Yang and E. J. Bergholtz, *Topological lattice models with constant Berry curvature*.

![図 7](/posts/fractional-chern-insulator-slides/fig_7.png)

矢印の方向に循環的に反復する（Iterate）。

## 8　その他のパラメータの平坦化

*参考*：同上（Varjas, Abouelkomsan, Yang and Bergholtz）。

> **【理想トポロジカルフラットバンド】**
> 
> $$2g_{\mu\nu}(\mathbf k)=\omega_{\mu\nu}\,|\mathcal F(\mathbf k)|,$$
>
> $\omega$ は行列式が 1 の定数の正定値行列である。
>

$\Downarrow$ **定量化**：BZ 全体にわたる次の量の標準偏差

$$
\omega(\mathbf k)_{\mu\nu}=2g(\mathbf k)_{\mu\nu}/|\mathcal F(\mathbf k)|
$$

を用いる。$\Rightarrow$ **平坦化の反復（Flattening Iteration）…**

## 参考文献

1. S. A. Parameswaran, R. Roy, S. L. Sondhi. *Fractional Chern insulators and the $W_\infty$ algebra* (2012).

2. R. Roy. *Band geometry of fractional topological insulators* (2014).

3. S. H. Simon, M. S. Rudner. *Contrasting lattice geometry dependent versus independent quantities: Ramifications for Berry curvature, energy gaps, and dynamics*.

4. J. Wang, J. Cano, A. J. Millis, Z. Liu, B. Yang. *Exact Landau Level Description of Geometry and Interaction in a Flatband*.

5. J. Wang, S. Klevtsov, Z. Liu. *Origin of Model Fractional Chern Insulators in All Topological Ideal Flatbands: Explicit Color-entangled Wavefunction and Exact Density Algebra*.

6. P. J. Ledwith, A. Vishwanath, D. E. Parker. *Vortexability: A Unifying Criterion for Ideal Fractional Chern Insulators*.

7. D. Varjas, A. Abouelkomsan, K. Yang, E. J. Bergholtz. *Topological lattice models with constant Berry curvature*.
