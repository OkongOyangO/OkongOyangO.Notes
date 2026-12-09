---
title: "😏トポロジカル絶縁体ノート(1)｜Dirac方程式からエッジ状態へ"
date: 2022-02-18T22:06:02+08:00
draft: false
math: true
tags: ["Topological Insulator", "Topology", "Condensed Matter", "Handwritten Notes"]
categories: ["Physics Notes"]
---

おいおい [@O空O扬O](https://www.zhihu.com/people/8ecb34e30980adca5dd792adaa2b03f7)、トポロジカル絶縁体を一体何回、何回、何回勉強したんだ、看板を掛け替えただけで中身は同じじゃないか！

<!--more-->

他の人だってこう言えるだろう、俺は別の分野をやってるんだから、こんなの分からなくてもいいんだって。

お前のこれは一体どんな知識なんだ、[@O空O扬O](https://www.zhihu.com/people/8ecb34e30980adca5dd792adaa2b03f7)に勉強させるって、[@O空O扬O](https://www.zhihu.com/people/8ecb34e30980adca5dd792adaa2b03f7) が今どのレベルか分かってるのか、これっぽっちの固体物理とトポロジーの知識の蓄えで学べると思うか？学べない、そんな能力はないんだ、分かるか？

このままじゃ理解できなくなる、理解できなきゃ退学、退学したら詰み、詰んだら人生リメイクだ。

ナレーション：しかし言い換えれば、[@O空O扬O](https://www.zhihu.com/people/8ecb34e30980adca5dd792adaa2b03f7) は現時点でトポロジカル絶縁体を最もマスターできる見込みのある人物で...

おお、ありがたや！もう言っただろう、こういう知識はそもそも基礎ができていないんだ。今後 paper を読むときや面接のような大事な場面で、[@O空O扬O](https://www.zhihu.com/people/8ecb34e30980adca5dd792adaa2b03f7) がちゃんと力を発揮できると俺に保証できるのか、現実を見ろ！

[@O空O扬O](https://www.zhihu.com/people/8ecb34e30980adca5dd792adaa2b03f7) に忠告しておく、まずは自分の基礎知識、トポロジカル絶縁体というこの考え方をしっかり理解しろ。教科書に沿って式を導くのはなかなか上手くできているのに、なんで途中を飛ばすんだ、言ってみろ。

結局理解できずに何度も何度も読み返して、それで教科書のせいにする、どう説明するつもりだ？

面の皮が厚すぎる！

![](/posts/topological-insulator-note-1/intro_2.jpg)

---

茶番はここまで、本題に入る。

**手書き原稿（PDF）：**[topoins_01_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/topoins_01/topoins_01_handwritten.pdf)

**LaTeX 組版版（PDF）：**[topoins_01_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/topoins_01/topoins_01_latex.pdf)

> 原文は知乎（中国語）に掲載：<https://zhuanlan.zhihu.com/p/469284696>

---

## 2　Dirac 方程式から出発する

## 2.1　Dirac 方程式

$$
H=c\,\vec p\cdot\vec\alpha+mc^2\beta ,\qquad \alpha_i^2=\beta^2=1,\qquad \{\alpha_i,\alpha_j\}=0\quad(i\neq j;\ i=0\Leftrightarrow\alpha_0=\beta).
$$

$\Rightarrow$ クリフォード代数 $\Rightarrow$ 行列表示。

1.  1D / 2D：パウリ行列（$D$ は時間の次元を含まない）。

$$
\{\sigma_i,\sigma_j\}=2\delta_{ij},\qquad
         \sigma_x=\begin{pmatrix}0&1\\1&0\end{pmatrix},\quad
         \sigma_y=\begin{pmatrix}0&-i\\i&0\end{pmatrix},\quad
         \sigma_z=\begin{pmatrix}1&0\\0&-1\end{pmatrix}.
$$

したがって 1D、2D ではこの中から 2 / 3 個を選べばよい（いずれも $2\times2$ 行列）：

- 例えば 1D：$\alpha_x=\sigma_x$、$\beta=\sigma_z$；

    - 例えば 2D：$\alpha_x=\sigma_x$、$\alpha_y=\sigma_y$、$\beta=\sigma_z$。

2.  3D：少なくとも $4\times4$ の行列表現が必要である：

$$
\alpha_i=\begin{pmatrix}0&\sigma_i\\ \sigma_i&0\end{pmatrix}=\sigma_x\otimes\sigma_i,\qquad
         \beta=\begin{pmatrix}\sigma_0&0\\0&-\sigma_0\end{pmatrix}=\sigma_z\otimes\sigma_0 .
$$

$H_{\text{Dirac}}$ に対応する固有エネルギーは $E_\pm=\pm\sqrt{m^2c^4+p^2c^2}$ である。負エネルギー部分 $\Rightarrow$ 反粒子。

$H_{\text{Dirac}}$ は（相互作用のない）多体状態を記述し、負エネルギー状態はすべて占有されている：

- 粒子 $\Rightarrow$ 正エネルギー状態の一つが占有される；

- ホール $\Rightarrow$ 負エネルギー状態の一つが空いている。

**$m\to-m$ のとき $\beta\to-\beta$ とすれば方程式は不変であり、しかも $\alpha_i,\beta$ はすべての反交換関係を満たす** $\Rightarrow$ 質量 $\pm$ の粒子の間にトポロジカルな区別はない。

## 2.2　束縛状態の解

$m$ が空間位置によって変化する（符号を反転する）と、束縛状態が形成されうる **$\Rightarrow$ ここに Dirac 方程式と TI のつながりが現れる。**

**例 1** 1 次元の例　 $v\vec p\cdot\vec\alpha$ において $p_x=-i\hbar\partial_x$、$\alpha_x=\sigma_x$ とする：

$$
h(x)=-iv\hbar\partial_x\sigma_x+m(x)v^2\sigma_z,\qquad
   m(x)=\begin{cases}-m_1, & x<0\\ +m_2, & x\ge0\end{cases}\qquad(m_{1,2}>0).
$$

行列を書き下すと、固有方程式は

$$
\begin{pmatrix} m(x)v^2 & -iv\hbar\partial_x\\ -iv\hbar\partial_x & -m(x)v^2\end{pmatrix}
   \begin{pmatrix}\varphi_1(x)\\ \varphi_2(x)\end{pmatrix}=E\begin{pmatrix}\varphi_1(x)\\ \varphi_2(x)\end{pmatrix}.
$$

**試行解** $\begin{pmatrix}\varphi_1\\ \varphi_2\end{pmatrix}=\begin{pmatrix}\varphi_1^+\\ \varphi_2^+\end{pmatrix}e^{-\lambda_+x}$（$x>0$）**を代入する**と

$$
\det\begin{pmatrix} m_2v^2-E & iv\hbar\lambda_+\\ iv\hbar\lambda_+ & -E-m_2v^2\end{pmatrix}=0
   \quad\Rightarrow\quad \lambda_+=\pm\sqrt{m_2^2v^4-E^2}\,/\,v\hbar .
$$

1.  $m_2^2v^4< E^2$ のとき、$\lambda_+$ は純虚数 $\Rightarrow$ 広がった状態（バルク状態）であり、ここでは興味の対象ではない。

2.  $m_2^2v^4>E^2$ のとき、これは束縛状態である：$\displaystyle \varphi_1^+=-\frac{iv\hbar\lambda_+}{m_2v^2-E}\,\varphi_2^+$。

同様に、$x<0$ に対しても試行解 $\vec\varphi(x)=\vec\varphi^-e^{+\lambda_-x}$ をとると

$$
\lambda_-=\sqrt{m_1^2v^4-E^2}\,/\,v\hbar,\qquad \varphi_1^-=-\frac{iv\hbar\lambda_-}{m_1v^2+E}\,\varphi_2^- .
$$

$x=0$ で波動関数が連続 $\Rightarrow$ $\vec\varphi^+=\vec\varphi^-$、したがって

$$
\frac{-\sqrt{m_2^2v^4-E^2}}{m_2v^2-E}=-\frac{\sqrt{m_1^2v^4-E^2}}{m_1v^2+E}.
$$

これより $E=0$ の解

$$
\Psi(x)=\sqrt{\frac{v}{\hbar}\frac{m_1m_2}{m_1+m_2}}\begin{pmatrix}1\\ i\end{pmatrix}e^{-|m(x)vx|/\hbar}.
$$

> **【ゼロエネルギー境界状態】**
>
> 真空を $m\to+\infty$ とみなせば（真空中で波動関数が急速に減衰することに対応）、$m<0$ の OBC 材料にはゼロエネルギーの境界状態が存在する。

## 2.3　ゼロモードの頑健性

$$
H\varphi=E\varphi\overset{E=0}{=}0
   \ \Rightarrow\ \big(-iv\hbar\partial_x\sigma_x+m(x)v^2\sigma_z\big)\varphi(x)=0
   \ \overset{\ \sigma_x\times\ }{\Longrightarrow}\ \partial_x\varphi(x)=-\frac{m(x)v}{\hbar}\sigma_y\varphi(x).
$$

$\sigma_y$ の固有状態をとる：$\sigma_y\varphi_\eta(x)=\eta\,\varphi_\eta(x)$、$\varphi_\pm=\frac1{\sqrt2}\begin{pmatrix}1\\ \pm i\end{pmatrix}\varphi(x)$。

$$
\Rightarrow\ \partial_x\varphi(x)=-\eta\frac{m(x)v}{\hbar}\varphi(x),\qquad
   \varphi_\eta(x)\propto\frac1{\sqrt2}\begin{pmatrix}1\\ \eta i\end{pmatrix}\exp\Big[-\int^x\eta\frac{m(x')v}{\hbar}\,dx'\Big].
$$

$x\to\pm\infty$：$\varphi(x)\propto\exp\big(-|m(\pm\infty)vx|/\hbar\big)$。 任意の $m(x)$ の分布に対して、常にゼロモードが存在する $\Rightarrow$ 頑健性（Robustness）。

## 2.4　2 次元の場合

$p_y=\hbar k_y$ はよい量子数である。このとき 2 つの解がある

$$
\begin{aligned}
\Psi_+(x,k_y)&=\sqrt{\frac{v}{\hbar}\frac{m_1m_2}{m_1+m_2}}\begin{pmatrix}1\\0\\0\\i\end{pmatrix}e^{-|m(x)vx|/\hbar+ik_yy},\\
\Psi_-(x,k_y)&=\sqrt{\frac{v}{\hbar}\frac{m_1m_2}{m_1+m_2}}\begin{pmatrix}0\\1\\i\\0\end{pmatrix}e^{-|m(x)vx|/\hbar+ik_yy},
\end{aligned}
\qquad\text{対応するエネルギー}\quad
\begin{cases}\epsilon_+=\hbar vk_y\\ \epsilon_-=-\hbar vk_y\end{cases}
$$

2 つのスピノルは、スピン／粒子・反粒子の自由度において直交している。 $\vec\Sigma=\begin{pmatrix}\vec\sigma&\\&\vec\sigma\end{pmatrix}$ をとると、$\langle\Psi|\vec\Sigma|\Psi\rangle$ がスピンの向きを与える：$\langle\vec\Sigma\rangle_\pm=\pm\hat z$。

**検証**：$H$ を $m(x)v^2\beta+vp_x\alpha_x$ と $vp_y\alpha_y$ の 2 つの部分に分けると

$$
\big(m(x)v^2\beta+vp_x\alpha_x\big)\Psi_\pm=0,\qquad (vp_y\alpha_y)\Psi_\pm=\pm vp_y\Psi_\pm .
$$

対応する群速度は $v_\pm=\dfrac{\partial\epsilon_\pm}{\hbar\,\partial k}=\pm v$。 このときヘリカル状態が存在する。系が TRS（時間反転対称性）をもつため、群速度とスピンが結びついている（2D QSHE）。

![図 1](/posts/topological-insulator-note-1/fig_1.png)

さらに、$p_z=0$ の Dirac 方程式は、スピンごとに 2 つの独立な方程式に帰着する：

$$
h(x)=vp_x\sigma_x\pm vp_y\sigma_y+m(x)v^2\sigma_z ,
$$

ここで $\pm vp_y\sigma_y$ は異なる速度に対応する。

## 2.5　なぜ Dirac 方程式ではだめなのか？

真空のような純粋に線形な Dirac 方程式 $\Rightarrow$ 境界状態は説明できる； しかし Dirac 方程式の対称性（TRS）のため $\Rightarrow$ $m>0$ と $m<0$ にトポロジカルな区別がない。 以上より、線形 Dirac 方程式は……の記述には適さない。

## 2.6　Dirac 方程式への 2 次の補正

$$
H=v\vec p\cdot\vec\alpha+(mv^2-B\vec p^{\,2})\beta .
$$

2 次の項が $m$ と $-m$ の間の対称性を破り、そのため線形 Dirac 方程式とはトポロジカルに異なるものとなる。

![図 2](/posts/topological-insulator-note-1/fig_2.png)

## 2.7　修正 Dirac 方程式の束縛状態

**1 次元の場合。** **$\alpha_x=\sigma_x$、$\beta=\sigma_z$ とすればよい**：

$$
h(x)=vp_x\sigma_x+(mv^2-Bp_x^2)\sigma_z .
$$

$x\ge0$ の OBC を考え、ゼロモードを考える：

$$
\sigma_x\times\big(h(x)\varphi(x)=0\big)\ \Rightarrow\
   \partial_x\varphi(x)=-\frac1{v\hbar}\big(mv^2+B\hbar^2\partial_x^2\big)\sigma_y\varphi(x).
$$

$\varphi(x)=\chi_\eta\phi(x)$ とおくと（$\chi_\eta$ は $\sigma_y$ の固有状態）、

$$
\partial_x\phi(x)=-\frac{\eta}{v\hbar}\big(mv^2+B\hbar^2\partial_x^2\big)\phi(x).
$$

$\phi(x)\propto e^{-\lambda x}$ とおくと

$$
B\hbar^2\lambda^2-\eta v\hbar\lambda+mv^2=0\quad\Rightarrow\quad
   \lambda_++\lambda_-=\frac{\eta v}{\hbar B},\qquad \lambda_+\lambda_-=\frac{mv^2}{B\hbar^2}.
$$

境界条件を満たすように組み合わせる。OBC は $\phi(x=0)=\phi(x=+\infty)=0$ を要求する：

$$
\varphi_\eta(x)=\frac{C}{\sqrt2}\begin{pmatrix}\mathrm{sgn}(B)\\ i\end{pmatrix}\big(e^{-x/\xi_+}-e^{-x/\xi_-}\big),\qquad
   \xi_\pm^{-1}=\frac{v}{2|B|\hbar}\big(1\pm\sqrt{1-4mB}\big).
$$

> **【存在条件】**
>
> この解は $mB>0$ のときにのみ存在する！2D、3D の場合も同様である。

分布は図のとおり：

![図 3](/posts/topological-insulator-note-1/fig_3.png)

等価な 4 成分形式は次のとおり（高次元の系で用いる）

$$
\Psi_1=\frac{C}{\sqrt2}\begin{pmatrix}\mathrm{sgn}(B)\\0\\0\\i\end{pmatrix}\big(e^{-x/\xi_+}-e^{-x/\xi_-}\big),\qquad
   \Psi_2=\frac{C}{\sqrt2}\begin{pmatrix}0\\ \mathrm{sgn}(B)\\ i\\0\end{pmatrix}\big(e^{-x/\xi_+}-e^{-x/\xi_-}\big).
$$

**2 次元の場合：ヘリカル状態。** 2 つの分枝に分解する

$$
h_\pm=vp_x\sigma_x\pm vp_y\sigma_y+(mv^2-Bp^2)\sigma_z .
$$

$h_\pm$ はそれぞれ単独では TRS をもたないが、元の 4 成分の $H$ は TRS をもつ。 **$y$ 部分を摂動とみなし、$\{\Psi_1,\Psi_2\}$ を基底とする**：

$$
\Delta H_{2D}=vp_y\alpha_y-Bp_y^2\beta,\qquad
   H_{\text{eff}}=\big(\langle\Psi_1|,\langle\Psi_2|\big)\,\Delta H_{2D}\begin{pmatrix}|\Psi_1\rangle\\ |\Psi_2\rangle\end{pmatrix}
   =vp_y\,\mathrm{sgn}(B)\,\sigma_z .
$$

$\mathrm{sgn}(B)$ は、$B=0$ ならばヘリカル状態が消えることを示している。 $\epsilon_{p_y,\pm}=\pm vp_y$ $\to$ 2 種類の群速度 $+v\hat y$ と $-v\hat y$ $\Rightarrow$ ヘリカル状態。

エッジ状態の厳密解：

$$
\epsilon_{p_y,\pm}=\pm vp_y\,\mathrm{sgn}(B),\qquad
   \xi_\pm^{-1}=\frac{v}{2|B|\hbar}\Big(1\pm\sqrt{1-4mB+4B^2p_y^2/v^2}\Big),
$$

$$
\begin{gathered}\Psi_1=\frac{C}{\sqrt2}\begin{pmatrix}\mathrm{sgn}(B)\\0\\0\\i\end{pmatrix}\big(e^{-x/\xi_+}-e^{-x/\xi_-}\big)e^{+ip_yy/\hbar},\\
   \Psi_2=\frac{C}{\sqrt2}\begin{pmatrix}0\\ \mathrm{sgn}(B)\\ i\\0\end{pmatrix}\big(e^{-x/\xi_+}-e^{-x/\xi_-}\big)e^{+ip_yy/\hbar}.\end{gathered}
$$

**チャーン数。** 2 次元系では、チャーン数／TKNN 整数によってトポロジカルに自明／非自明な状態を区別できる。 2 バンドの $H(p)=\vec d(p)\cdot\vec\sigma$ $\Rightarrow$

$$
n_c=-\frac1{4\pi}\int_{\text{BZ}}d^2p\,\frac{\vec d\cdot(\partial_{p_x}\vec d\times\partial_{p_y}\vec d)}{d^3}.
$$

格子 $\Rightarrow\int_{\text{BZ}}\Rightarrow n_c$ は整数；連続体 $\Rightarrow\int_{\mathbb R^2}\Rightarrow$ 分数。

連続体：$h_\pm=vp_x\sigma_x\pm vp_y\sigma_y+(mv^2-Bp^2)\sigma_z$ $\Rightarrow$

$$
n_\pm=\pm\big(\mathrm{sgn}(m)+\mathrm{sgn}(B)\big)/2 .
$$

**スピンごとに異なるチャーン数をもち**、逆向きの $\sigma_\pm$ はホール電流を打ち消し合う。 **対応するホール伝導度** $\sigma_\pm=n_\pm e^2/h$：

> **【QSHE の判定条件】**
>
> $mB>0$；$\Rightarrow n_\pm=\pm1$；$\Rightarrow$ トポロジカルに非自明（QSHE）。
>
> $mB<0$；$\Rightarrow n_\pm=0$；$\Rightarrow$ トポロジカルに自明（trivial）。

**3 次元の場合：表面状態。** このとき $p_y,p_z$ がよい量子数であり、やはり摂動法を用いる：

$$
\Delta H_{3D}=vp_y\alpha_y+vp_z\alpha_z-B(p_y^2+p_z^2)\beta .
$$

次を用いる

$$
\begin{gathered}\Psi_1=\frac{C}{\sqrt2}\begin{pmatrix}\mathrm{sgn}(B)\\0\\0\\i\end{pmatrix}\big(e^{-x/\xi_+}-e^{-x/\xi_-}\big)e^{i(p_yy+p_zz)/\hbar},\\
   \Psi_2=\frac{C}{\sqrt2}\begin{pmatrix}0\\ \mathrm{sgn}(B)\\ i\\0\end{pmatrix}\big(e^{-x/\xi_+}-e^{-x/\xi_-}\big)e^{i(p_yy+p_zz)/\hbar},\end{gathered}
$$

すると

$$
H_{\text{eff}}=\big(\langle\Psi_1|\ \langle\Psi_2|\big)\,\Delta H_{3D}\begin{pmatrix}|\Psi_1\rangle\\ |\Psi_2\rangle\end{pmatrix}=v\,\mathrm{sgn}(B)\,(\vec p\times\vec\sigma)_x \quad\text{（{見た目がよくない}）}.
$$

ユニタリー変換 $\begin{pmatrix}\bar\Psi_1\\ \bar\Psi_2\end{pmatrix}=\frac1{\sqrt2}\begin{pmatrix}1&-i\\-i&1\end{pmatrix}\begin{pmatrix}\Psi_1\\ \Psi_2\end{pmatrix}$ を行うと：

$$
H_{\text{eff}}=v\,\mathrm{sgn}(B)\,(p_y\sigma_y+p_z\sigma_z).
$$

**したがって分散関係** $\epsilon_{p,\pm}=\pm vp$、$p=\sqrt{p_y^2+p_z^2}$（**円錐状の分散**）が得られる：表面状態の単一の Dirac コーンである。

![図 4](/posts/topological-insulator-note-1/fig_4.png)

ここでの $\sigma_i$ は実スピンではない。系によっては $|\Psi_1\rangle$、$|\Psi_2\rangle$ がほぼ $z$ 方向に偏極しており、その場合は $\sigma_i$ を実スピンとみなしてよい。

**厳密解**：

$$
\Psi_\pm=C\,\Psi_\pm^0\big(e^{-x/\xi_+}-e^{-x/\xi_-}\big)\exp\big[+i(p_yy+p_zz)/\hbar\big],\qquad \tan\theta=p_y/p_z,
$$

$$
\Psi_+^0=\begin{pmatrix}\cos\frac\theta2\,\mathrm{sgn}(B)\\ -i\sin\frac\theta2\,\mathrm{sgn}(B)\\ \sin\frac\theta2\\ i\cos\frac\theta2\end{pmatrix},\qquad
   \Psi_-^0=\begin{pmatrix}\sin\frac\theta2\,\mathrm{sgn}(B)\\ i\cos\frac\theta2\,\mathrm{sgn}(B)\\ -\cos\frac\theta2\\ i\sin\frac\theta2\end{pmatrix},
$$

$$
\xi_\pm^{-1}=\frac{v}{2|B|\hbar}\Big(1\pm\sqrt{1-4mB+4B^2p^2/v^2}\Big).
$$

このとき $\xi$ は $p$ に依存する。

> **【まとめ】**
>
> 以上の境界状態はいずれも $mB>0$（すなわちトポロジカルに非自明）のときにのみ存在する。これが $\mathbb Z_2$ 指数を与え、TI の大きなクラスを記述する。

上の修正 Dirac 方程式は無から生まれたものではなく、バンドの $\Gamma$ 点近傍での $k\cdot p$ 展開から得られる。

## 3　トポロジカル絶縁体の最小格子模型

## 3.1　強束縛模型

$$
H=\sum_{i,\sigma=\uparrow\downarrow}\epsilon_0\,c_{i,\sigma}^\dagger c_{i,\sigma}+\sum_{\langle i,j\rangle,\sigma=\uparrow\downarrow}t_{ij}\,c_{i,\sigma}^\dagger c_{j,\sigma}.
$$

PBC $c_{i,\sigma}=c_{i+N,\sigma}$ を導入し、$t_{ij}=t$ として Fourier 変換を行う：

$$
c_{i,\sigma}=\frac1{\sqrt N}\sum_{k_n}e^{ik_nR_i}c_{k_n,\sigma},\qquad
   c_{i,\sigma}^\dagger=\frac1{\sqrt N}\sum_{k_n}e^{-ik_nR_i}c_{k_n,\sigma}^\dagger,\qquad
   k_n=\frac{2n\pi}{Na},\quad n=0,1,2,\dots,N-1 .
$$

したがって

$$
H=\sum_{k_n}\epsilon(k_n)\,c_{k_n,\sigma}^\dagger c_{k_n,\sigma},\qquad \epsilon(k_n)=\epsilon_0+2t\cos k_na .
$$

## 3.2　連続模型から格子模型へ

連続模型 $\to$ 長波長極限における低 $E$ 物理；格子模型 $\to$ 有限の BZ。次の変換を行う

$$
\begin{cases}
k_i\to\dfrac1a\sin k_ia & \text{{($x\approx\sin x$, $|x|\ll1$)}}\\[6pt]
k_i^2\to\dfrac4{a^2}\sin^2\dfrac{k_ia}2=\dfrac2{a^2}(1-\cos k_ia) & \text{{$\sin^2\frac{k_ia}2$ を用いて $\sin^2k_ia$ による長距離ホッピングを避ける}}
\end{cases}
$$

**質量ゼロの Dirac 粒子に対する格子模型のフェルミオン・ダブリング問題。** **$k_i\to\frac1a\sin k_ia$ により $k_ia=\pi$ に余分なゼロ点が生じる；したがって正方格子では、$k=(0,0),\ (0,\frac\pi a),\ (\frac\pi a,0),\ (\frac\pi a,\frac\pi a)$ に 4 つの Dirac コーンが現れる。** ゼロ点は $k_i=\frac{\pi}{2a}$ にある。

大きな $B$ 項は $(\frac\pi a,\frac\pi a)$ のゼロ点を取り除くことができる。なぜなら $\frac{4B}{a^2}\sin^2\frac{ka}2\to Bk^2$ だからである。 格子模型は $B$ が大きいときにのみ連続模型と等価である；$B$ 項が小さい場合、$\Gamma$ 点のギャップは必ずしも開かない $\to$ トポロジカル転移。

上の変換を用いると、トポロジカル格子模型が得られる：

> **【トポロジカル格子模型】**
> 
> $$H=\frac{\hbar v}{a}\sum_{i=x,y,z}\sin k_ia\,\alpha_i+\Big(mv^2-B\frac{4\hbar^2}{a^2}\sum_{i=x,y,z}\sin^2\frac{k_ia}2\Big)\beta$$
>
> 対応する分散関係
> 
> $$E=\pm\sqrt{\frac{\hbar^2v^2}{a^2}\sum_{i=x,y,z}\sin^2k_ia+\Big(mv^2-B\frac{4\hbar^2}{a^2}\sum_{i=x,y,z}\sin^2\frac{k_ia}2\Big)^2}$$
>

- $mB<0$ のとき、質量項は符号を変えず、常にギャップ $\Delta E=2|m|v^2$ が存在する；

- $mB=0$（$B\neq0$）ならば、$k_ia=0$ でギャップが閉じ、$E_{0,+}=E_{0,-}$ となる；

- $mB>0$：$mv^2=4B\hbar^2/a^2$（1D 2D 3D）、$8B\hbar^2/a^2$（2D 3D）、$12B\hbar^2/a^2$（3D）でギャップレス点が現れる。

$k$ 空間の Bloch ハミルトニアンを格子空間のハミルトニアンに書き換えて、この変換の役割を見てみよう：

$$
\begin{aligned}
H=&\sum_{i,n,m}\Delta\,c_{i,n}^\dagger\beta_{nm}c_{i,m}-t\sum_{\langle i,j\rangle}c_{j,n}^\dagger\beta_{nm}c_{i,m}\\
&+it'\sum_{i,a,n,m}\Big[c_{i+a,n}^\dagger(\alpha_a)_{nm}c_{i,m}-c_{i,n}^\dagger(\alpha_a)_{nm}c_{i+a,m}\Big],
\end{aligned}
$$

$i,j$ はサイトの添字、$n,m$ は Dirac 行列の次元に関する添字、$a=x,y,z$ である。 $c_i^\dagger\equiv(c_{i,1}^\dagger,\dots,c_{i,D}^\dagger)$ とおくと（$D$ は Dirac 行列の次元）、よりコンパクトに書ける：

$$
H=\sum_i\Delta\,c_i^\dagger\beta c_i-t\sum_{\langle i,j\rangle}c_j^\dagger\beta c_i+it'\sum_{i,a}\big[c_{i+a}^\dagger\alpha_ac_i-c_i^\dagger\alpha_ac_{i+a}\big].
$$

パラメータの関係：

$$
t'=\frac{\hbar v}{2a}=\frac v2,\qquad \Delta-2dt=mv^2,\qquad t=-B\hbar^2/a^2=-B .
$$

## 3.3　1 次元格子模型

$$
H=\Delta\sum_{j=1}^Nc_j^\dagger\sigma_zc_j-t\sum_{j=1}^{N-1}\big(c_{j+1}^\dagger\sigma_zc_j+c_j^\dagger\sigma_zc_{j+1}\big)
     +it'\sum_{j=1}^{N-1}\big(c_{j+1}^\dagger\sigma_xc_j-c_j^\dagger\sigma_xc_{j+1}\big),
$$

ここで $c_j^\dagger=(c_{j,\uparrow}^\dagger,c_{j,\downarrow}^\dagger)$ である。 OBC $\Rightarrow$ エッジ状態を求める；**格子基底で書いてはじめて OBC とエッジ状態を書き下せる。**

$(c_1^\dagger,\dots,c_N^\dagger)$ を基底とすると、ハミルトニアンは次のように書ける（**$2N\times2N$**）

$$
H=\begin{pmatrix}
\Delta\sigma_z & T & 0 & 0 & \cdots & 0\\
T^\dagger & \Delta\sigma_z & T & 0 & \cdots & 0\\
0 & T^\dagger & \Delta\sigma_z & T & \cdots & 0\\
\vdots & \vdots & \ddots & \ddots & \ddots & \vdots\\
0 & 0 & 0 & T^\dagger & \Delta\sigma_z & T\\
0 & 0 & 0 & 0 & T^\dagger & \Delta\sigma_z
\end{pmatrix},\qquad T=-t\sigma_z-it'\sigma_x .
$$

固有状態を $\Psi^\dagger=(\Psi_1^\dagger,\dots,\Psi_{2N}^\dagger)$ とすると、固有方程式は

$$
\Delta\sigma_z\Psi_j+T\Psi_{j+1}+T^\dagger\Psi_{j-1}=E\Psi_j ,
$$

**$\Psi_0=0$ とおく（半無限）**。 試行解 $\Psi_{j+1}=\lambda\Psi_j=\lambda^{j+1}\Psi$ を導入すると

$$
\big(\Delta\sigma_z+\lambda T+\lambda^{-1}T^\dagger\big)\Psi\equiv P\Psi=E\Psi,\qquad
   P=\vec\gamma\cdot\vec\sigma,\quad
   \begin{cases}\gamma_x=-it'(\lambda-\lambda^{-1})\\ \gamma_y=0\\ \gamma_z=\Delta-\lambda t-t\lambda^{-1}\end{cases}
$$

一般に $P$ は非エルミートであるが、$E\in\mathbb R$ であるためには次のいずれかが必要である

1.  $P$（あるいは $\gamma$ の各成分）が実数 $\Rightarrow$ $\lambda=e^{ik}$、これはバルクバンドを与える；

2.  あるいは非ゼロの複素成分が $E=0$ を与える $\Rightarrow$ 「annihilator condition」（エッジ状態を与える）：$\gamma_z=is\gamma_x$（$s=\pm1$）ならば、

$$
P=\gamma_x(\sigma_x+is\sigma_z),\qquad \Psi=\frac1{\sqrt2}(1,-is)^T,\qquad\text{したがって } P\Psi=0 .
$$

したがって

$$
\gamma_z=\Delta-\lambda t-t\lambda^{-1}=is\big(-it'(\lambda-\lambda^{-1})\big)=st'(\lambda-\lambda^{-1}),\qquad
   \lambda_\pm(s)=\frac{\Delta}{2(t+st')}\Big[1\pm\sqrt{1-\frac{4(t^2-t'^2)}{\Delta^2}}\Big].
$$

境界条件は $|\lambda_\pm|<1$ を要求する（$j\to+\infty$ で発散してはならない）。 **したがって $\lambda_+\lambda_-=\dfrac{t-st'}{t+st'}<1$（複素共役対の絶対値の 2 乗であれ、2 つの実数の積であれ、いずれも 1 より小さくなければならない）$\Rightarrow s=\mathrm{sgn}(t'/t)$**（**$s$ の値は十分条件によって決まる**）：

- Case ①：$4(t^2-t'^2)>\Delta^2$ のとき $\lambda_\pm$ は複素数であり、 $|\lambda_\pm|^2=\dfrac{t-st'}{t+st'}=\dfrac{1-|t'/t|}{1+|t'/t|}$；

- Case ②：$4(t^2-t'^2)<\Delta^2$ のとき解は実数であり、次が要求される

$$
{}|\lambda_\pm|^2=\frac{\Delta^2}{4(t+st')^2}\Big[2-\frac{4(t^2-t'^2)}{\Delta^2}\pm2\sqrt{1-\frac{4(t^2-t'^2)}{\Delta^2}}\Big]<1,
$$

これは $4(t^2-t'^2)<\Delta^2<4t^2$ を要求する。

> **【1D エッジ状態の存在条件】**
>
> ①② $\Rightarrow$ $\Delta^2<4t^2$ のときにのみエッジ状態が存在する。

境界条件 $\Psi_0$ から解は $\Psi_j=(\lambda_+^j-\lambda_-^j)\Psi$ となり、$j=1$ で消えない項をもつ。

**特別な場合：$t=t'$、$\Delta=0$** のとき（**$E=0$ の解に対応**）

$$
\Psi_L=(\varphi_1,0,0,\dots)^T,\qquad \Psi_R=(0,\dots,\varphi_N)^T,
$$

$$
T^\dagger\varphi_1=0,\quad T\varphi_N=0,\qquad
   \varphi_1=\frac1{\sqrt2}\begin{pmatrix}1\\-i\end{pmatrix},\quad \varphi_N=\frac1{\sqrt2}\begin{pmatrix}1\\ i\end{pmatrix}.
$$

縮退したエッジ状態 $\to$ その線形結合も $E=0$ のエッジ状態である。

## 3.4　2 次元格子模型

**整数量子ホール効果。**

$$
H=\frac{\hbar v}{a}\sum_{i=x,y}\sin k_ia\,\alpha_i+\Big(mv^2-B\frac{4\hbar^2}{a^2}\sum_{i=x,y}\sin^2\frac{k_ia}2\Big)\beta,\qquad
   {\alpha_x=\sigma_x,\ \alpha_y=\sigma_y,\ \beta=\sigma_z}.
$$

Bloch ハミルトニアンは 2 バンド形式 $H=\vec d(\vec k)\cdot\vec\sigma$ に書ける：

$$
d_x=A\sin k_xa,\qquad d_y=A\sin k_ya,\qquad d_z=\Delta-4B\sin^2\frac{k_xa}2-4B\sin^2\frac{k_ya}2 .
$$

**対応する固有状態** $E_{k,\pm}=\pm|\vec d(\vec k)|$。 ゼロ点：

$$
{}|\vec d(\vec k)|=0\iff\begin{cases}\sin^2k_xa=\sin^2k_ya=0\\[2pt] \Delta=4B\sin^2\frac{k_xa}2+4B\sin^2\frac{k_ya}2\end{cases}
$$

3 つの解：

1.  $\Delta=0$、$k_xa=k_ya=0$；

2.  $\Delta=4B$、$(k_xa,k_ya)=(\pi,0)$ または $(0,\pi)$；

3.  $\Delta=8B$、$(k_xa,k_ya)=(\pi,\pi)$。

よって $\Delta$ を変化させると、$(0,0)$、$(0,\pi)$、$(\pi,0)$、$(\pi,\pi)$ でギャップの閉じと再開が起こる $\Rightarrow$ トポロジカル転移。

**エッジ状態。** リボン形状を考える：$x$ 方向は PBC、$y$ 方向は OBC とする。$x$ 方向のみ FT すると

$$
H(k_x)=\sum_{j=1}^Nc_{k_x,j}^\dagger h_{j,j}(k_x)c_{k_x,j}+\sum_{j=1}^{N-1}\Big(c_{k_x,j}^\dagger h_{j,j+1}(k_x)c_{k_x,j+1}+c_{k_x,j+1}^\dagger h_{j+1,j}(k_x)c_{k_x,j}\Big),
$$

ここで（1 次元の問題に帰着する）

$$
\begin{aligned}
h_{j,j}(k_x)&=A\sin k_x\,\sigma_x+\Big(\Delta-2B-4B\sin^2\frac{k_xa}2\Big)\sigma_z,\\
h_{j,j+1}(k_x)&=B\sigma_z-\frac i2A\sigma_y,\\
h_{j+1,j}(k_x)&=h_{j,j+1}^\dagger(k_x)=B\sigma_z+\frac i2A\sigma_y .
\end{aligned}
$$

したがって前節の方法でエッジ状態を求めることができる（次元還元）。

**QSHE。** 時間反転 $\Theta=i\sigma_yK$ の作用のもとで、$k_i\to-k_i$、$\sigma_i\to-\sigma_i$：

$$
\begin{aligned}
\Theta\,\vec d(-\vec k)\cdot\vec\sigma\,\Theta^{-1}&=-\vec d(-\vec k)\cdot\vec\sigma\\
&=A\sigma_x\sin k_xa+A\sigma_y\sin k_ya-\sigma_z\Big(\Delta-4B\sin^2\frac{k_xa}2-4B\sin^2\frac{k_ya}2\Big).
\end{aligned}
$$

$\vec d(\vec k)\cdot\vec\sigma$ を「spin-up」セクター、$-\vec d(-\vec k)\cdot\vec\sigma$ を「spin-down」セクターとする：

$$
H_{\text{QSHE}}=\begin{pmatrix}\vec d(\vec k)\cdot\vec\sigma & \\ & -\vec d(-\vec k)\cdot\vec\sigma\end{pmatrix}.
$$

## 3.5　3 次元格子模型

$$
H=A\sum_{i=x,y,z}\alpha_i\sin k_ia+\beta\Big(\Delta-4B\sum_{i=x,y,z}\sin^2\frac{k_ia}2\Big).
$$

対応するゼロ点（ギャップの閉じと再開が起こりうる）：

$$
\sin^2k_xa=\sin^2k_ya=\sin^2k_za=0,\qquad \Delta=4B\sum_{i=x,y,z}\sin^2\frac{k_ia}2 ,
$$

すると $\Delta=0,\ 4B,\ 8B,\ 12B$ に解がある；$0<\Delta<4B$ と $8B<\Delta<12B$ はトポロジカルに非自明である。 **同様の次元還元によってエッジ状態を求めることができる。**

## 3.6　TRIM におけるパリティ

TRIM における固有状態のパリティは、トポロジカル相転移が起こると変化する。

**パリティ演算子**：$\pi^\dagger\vec x\pi=-\vec x$、$\pi^\dagger\vec p\pi=-\vec p$。 $\pi$：ユニタリーかつエルミート、$\pi^\dagger=\pi^{-1}=\pi$、$\pi^2=1$、**固有値：$\pm1$**。

Dirac 方程式では、完全なパリティ演算子は $P=\pi\beta$ であり、したがって $P\alpha_iP=-\alpha_i$、$P\beta P=\beta$、 よって Dirac 方程式は $P$ の作用のもとで不変である。

**1 次元格子模型。** 2 準位系の固有状態は（$\Theta$ は時間反転を表す）

$$
\psi_1=\begin{pmatrix}-\dfrac{A\sin k_xa}{\sqrt{2E_+(E_++\Delta-4B\sin^2\frac{k_xa}2)}}\\ 0\\ 0\\ \dfrac{\Delta-4B\sin^2\frac{k_xa}2+E_+}{\sqrt{2E_+(E_++\Delta-4B\sin^2\frac{k_xa}2)}}\end{pmatrix},\qquad \psi_2=\Theta\psi_1 .
$$

系はパリティ対称性（Dirac 方程式に対する完全なパリティ）をもつ：$PH(k)P=H(-k)$。 TRIM では、$\Gamma_i=-\Gamma_i$ は BZ 内で同じ点である。 1 次元格子では $\Gamma_1=0$、$\Gamma_2=\frac12K=\frac\pi a$。 固有状態 $|\psi_1\rangle$ のパリティを計算できる（**$\vec d(k)$ 方向の $E_+$ 状態に対応**）。次のように定義する

$$
\delta\big|_{k=\Gamma_i}\equiv\langle\psi_1|P|\psi_1\rangle=\mathrm{sgn}\Big(-\Delta+4B\sin^2\frac{\Gamma_ia}2\Big),
$$

したがって

$$
\delta|_{\Gamma_1}=\mathrm{sgn}(-\Delta),\qquad \delta|_{\Gamma_2}=\mathrm{sgn}(-\Delta+4B).
$$

**パリティの符号反転は $\Delta=0$ または $\Delta=4B$ に対応する。**

> **【1D：$\mathbb Z_2$ 指数 $\nu$】**
> 
> $$(-1)^\nu=\delta|_{\Gamma_1}\,\delta|_{\Gamma_2}=\mathrm{sgn}(\Delta)\,\mathrm{sgn}(\Delta-4B)$$
>
> ここで $\nu=1$ の状態は $0<\Delta^2<4B\Delta$ に対応し、トポロジカルに非自明である；$\nu=0$ ならばトポロジカルに自明な状態である。
>

**2 次元（正方）格子。** このとき固有状態は

$$
\psi_1=\begin{pmatrix}-\dfrac{A\sin k_xa}{\sqrt{2E_+(E_++\Delta-4B\sin^2\frac{k_xa}2)}}\\ 0\\ 0\\ \dfrac{\Delta-4B\sin^2\frac{k_xa}2+E_+}{\sqrt{2E_+(E_++\Delta-4B\sin^2\frac{k_xa}2)}}\end{pmatrix},\qquad \psi_2=\Theta\psi_1 .
$$

$$
\delta|_{\Gamma_i}=\langle\psi_1|P|\psi_1\rangle=\mathrm{sgn}\Big(-\Delta+4B\sum_{j=x,y}\sin^2\frac{\Gamma_i^{(j)}a}2\Big).
$$

2 次元正方格子の TRIM：$\Gamma_1=(0,0)$、$\Gamma_2=\frac1a(0,\pi)$、$\Gamma_3=\frac1a(\pi,0)$、$\Gamma_4=\frac1a(\pi,\pi)$。対応する $|\psi_1\rangle$ のパリティは

$$
\delta|_{\Gamma_1}=-\mathrm{sgn}\Delta,\qquad \delta|_{\Gamma_2}=\delta|_{\Gamma_3}=-\mathrm{sgn}(\Delta-4B),\qquad \delta|_{\Gamma_4}=-\mathrm{sgn}(\Delta-8B).
$$

> **【2D：$\mathbb Z_2$ 指数 $\nu$】**
> 
> $$(-1)^\nu=\mathrm{sgn}(\Delta)\,[\mathrm{sgn}(\Delta-4B)]^2\,\mathrm{sgn}(\Delta-8B)$$
>
> $\nu=1\Rightarrow0<\Delta^2<8B\Delta\Rightarrow$ トポロジカルに非自明。
>

**3 次元立方格子** には 8 つの TRIM がある：

$$
\begin{aligned}
&\delta|_{\Gamma_ia=(0,0,0)}=-\mathrm{sgn}(\Delta),\\
&\delta|_{\Gamma_ia=(0,0,\pi)}=\delta|_{\Gamma_ia=(0,\pi,0)}=\delta|_{\Gamma_ia=(\pi,0,0)}=\mathrm{sgn}(-\Delta+4B),\\
&\delta|_{\Gamma_ia=(0,\pi,\pi)}=\delta|_{\Gamma_ia=(\pi,\pi,0)}=\delta|_{\Gamma_ia=(\pi,0,\pi)}=\mathrm{sgn}(-\Delta+8B),\\
&\delta|_{\Gamma_ia=(\pi,\pi,\pi)}=\mathrm{sgn}(-\Delta+12B).
\end{aligned}
$$

$$
\begin{aligned}
&\text{面 } k_x=0:\ (-1)^{\nu_1}=\mathrm{sgn}(\Delta)\,\mathrm{sgn}(\Delta-8B),\\
&\text{面 } k_y=0:\ (-1)^{\nu_2}=\mathrm{sgn}(\Delta)\,\mathrm{sgn}(\Delta-8B),\\
&\text{面 } k_z=0:\ (-1)^{\nu_3}=\mathrm{sgn}(\Delta)\,\mathrm{sgn}(\Delta-8B),\\
&\text{面 } k_xa=\pi:\ (-1)^{\nu_1'}=\mathrm{sgn}(\Delta-4B)\,\mathrm{sgn}(\Delta-12B).
\end{aligned}
$$

すべての TRIM を考慮した $\mathbb Z_2$ 指数：

$$
(-1)^{\nu_0}=\prod_i\delta_i=(-1)^{\nu_1+\nu_1'}=\mathrm{sgn}(\Delta)\,\mathrm{sgn}(\Delta-4B)\,\mathrm{sgn}(\Delta-8B)\,\mathrm{sgn}(\Delta-12B).
$$

したがって $B>0$ のとき、$0<\Delta<4B$、$8B<\Delta<12B$ でトポロジカルに非自明である。

> **【まとめ：$B>0$ の立方格子の場合】**
>
> 1.  1 次元では、$0<\Delta<4B$ でトポロジカルに非自明である。
>
> 2.  2 次元では、$0<\Delta<4B$ および $4B<\Delta<8B$ でトポロジカルに非自明である。
>
> 3.  3 次元では、$0<\Delta<4B$ および $8B<\Delta<12B$ でトポロジカルに非自明である。

前提は連続格子 Dirac 方程式である：

$$
H=\frac{\hbar v}{a}\sum_{i=x,y,z}\sin k_ia\,\alpha_i+\Big(mv^2-B\frac{4\hbar^2}{a^2}\sum_{i=x,y,z}\sin^2\frac{k_ia}2\Big)\beta .
$$

## 参考文献

1.  Shun-Qing Shen（沈顺清）. *Topological Insulators: Dirac Equation in Condensed Matter*. Springer.
