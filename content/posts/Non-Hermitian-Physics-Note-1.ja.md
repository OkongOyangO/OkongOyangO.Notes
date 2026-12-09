---
title: "😧非エルミート物理ノート(1)｜非エルミート物理学入門"
date: 2021-12-07T17:54:05+08:00
draft: false
math: true
tags: ["Non-Hermitian Physics", "Exceptional Points", "Handwritten Notes"]
categories: ["Physics Notes"]
---

最近、自分のセミナーに関連する分野に注目し始め、文献を大量にかじり始めた（といっても三日坊主ならぬ毎日サボり気味

<!--more-->

半年前、指導教員の勧めで Ueda による200ページにも及ぶレビューを読み始めたが、冒頭から数学の定理が並んでいるせいで、そのまま5か月間興味を失っていた。最近また手に取ってみて、ようやく非エルミートがとても面白く斬新な（？）分野であることに気づいた。

きっかけは去年の野球大会（取り消し線）、ゴホン、きっかけは指導教員と先輩によるレビュー論文で、説明がとても明快で、少なくともあのレビュー冒頭の数学定理ほどとっつきにくく（forbidding）はなかった（実は自分が弱すぎるだけ）。読み終えてそのまま自分の知乎の回答にパクって（plagiarize）しまった：

[一般化ブリルアン域はどのように導入されたのか紹介してもらえますか？](https://www.zhihu.com/question/475328059/answer/2256469459)

その後、NHQM（Non-Hermitian Quantum Mechanics、非エルミート量子力学）や量子開放系（Quantum Open System）といった知識を知りたくなったが、Ueda のレビューは明快ではあるものの、自分が未熟すぎてやはりとっつきにくく感じた。

そこで万能の B站（bilibili）で、**先史時代の非エルミート物理学が人類を飼いならす**動画を見つけた XP：

[非エルミート物理学入門 寇謖鵬_bilibili](https://www.bilibili.com/video/BV1tv411n7tM)

以下はさらに**先史人類が試みたノート**である。どうぞお納めください（

**手書き原稿（PDF）：**[nonhermitian_01_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/nonhermitian_01/nonhermitian_01_handwritten.pdf)

**LaTeX 組版版（PDF）：**[nonhermitian_01_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/nonhermitian_01/nonhermitian_01_latex.pdf)

> 原文は知乎（中国語）に掲載：<https://zhuanlan.zhihu.com/p/442374945>

---

## 1　量子開放系から非エルミート系へ

- 例：粒子の崩壊 $\leftrightarrow$ エネルギー準位の虚部；

- 例：自然放出 $\Rightarrow$ 原子と真空電磁場との結合；

- 多体の非エルミート性：エネルギーの虚部 $\Leftrightarrow$ 準位の幅（ブロードニング）、

$$
G^R(\omega)=\big(\omega-H(k,\omega)\big)^{-1},\qquad H(k,\omega)=H_0(k)+\underbrace{\Sigma(k,\omega)}_{\text{Self-Energy}} ;
$$

- 例：デコヒーレンス。

**マスター方程式。**

$$
\begin{aligned} \dot\rho&=-\frac i\hbar[H,\rho]-\frac12\gamma\sum_i\big(L_i^\dagger L_i\rho+\rho L_i^\dagger L_i-2L_i\rho L_i^\dagger\big)\\ &=-i\big[H_{\rm eff}\rho-\rho H_{\rm eff}^\dagger\big]+\underbrace{\gamma\sum_iL_i\rho L_i^\dagger}_{\text{Jump Term}} , \end{aligned}
$$

ジャンプ項（Jump Term）はデコヒーレンスを引き起こすので、射影して取り除く必要がある。

> **【有効非エルミートハミルトニアン】**
> 
> $$H_{\rm eff}=H-\frac i2\gamma\sum_iL_i^\dagger L_i ,$$
>
> $\mathrm{Re}(E)$：有効エネルギー；$\mathrm{Im}(E)$：各固有状態の減衰率。
>

**非エルミート量子系 $\neq$ 量子開放系。** 必要なのは：

- 部分系が分離可能で、もつれていないこと；

- 環境（Env）の微視的情報に関心を持たないこと；

- 部分系の独立性；

- 系の制御可能性；

- 特殊な結合（Coupling）。

弱測定 $+$ 状態選択：特殊な制御された開放系 $\to$ 模型を直接研究する。

$$
\text{NH Quantum System}\ \overset{\text{縮約}}{\Longrightarrow}\ \text{NH Matrix}.
$$

> **【まとめ】**
>
> 特殊な開放系では、系を研究すること $\Leftrightarrow$ 等価な非エルミート $\hat H_{\rm eff}$ を研究すること。

## エルミート結合と非エルミート結合

![図 1](/posts/non-hermitian-physics-note-1/fig_1.png)

$$
(\sigma_x)^\beta=S\sigma_xS^{-1}=\cosh\beta\,\sigma_x+i\sinh\beta\,\sigma_y=\begin{pmatrix}0&e^\beta\\ e^{-\beta}&0\end{pmatrix}.
$$

## 注入–出力型の非エルミート性

![図 2](/posts/non-hermitian-physics-note-1/fig_2.png)

$H=[a+ib]$ で、虚部は $\begin{cases}\text{gain}&(b>0)\\ \text{loss}&(b<0)\end{cases}$ を表す。

## PT 対称性のトイモデル

$P$：パリティ（Parity）、$T$：時間（Time）。

$$
H=\begin{bmatrix}a+ib&0\\0&a-ib\end{bmatrix}
$$

![図 3](/posts/non-hermitian-physics-note-1/fig_3.png)

*図中の表記：交换 = 交換*

系は不変であることがわかる。エルミート結合（Hermitian Coupling）を加えることもできる：

![図 4](/posts/non-hermitian-physics-note-1/fig_4.png)

このときも PT 対称性があり、$H=\begin{bmatrix}a+ib&g\\ g&a-ib\end{bmatrix}$ である。

$g$ が大きいとき、$A$ と $B$ の間の移り変わりが速く、すぐに平衡に達するので、散逸（Dissipation）のない固有状態、つまり実固有スペクトルが現れうる。一方 $g\to0$ のとき、$A$ と $B$ はほぼ独立で、$ib$ によって $A\nearrow$、$B\searrow$ $\to$ 複素固有スペクトルとなる。

**PT 相転移。**

$$
\det(E\mathbb 1-H)=0\ \Rightarrow\ \begin{vmatrix}E-a-ib&-g\\-g&E-a+ib\end{vmatrix}=(E-a)^2+b^2-g^2=0,\qquad E=a\pm\sqrt{g^2-b^2}.
$$

したがって $g^2>b^2$ のとき実固有スペクトル、$g^2< b^2$ のとき複素固有スペクトルとなる。

**PT 対称性の一般化。**

$$
[PT,H]=0\ \ \text{PT-sym},\qquad \{PT,H\}=0\ \ \text{Anti-PT-sym};\qquad \text{ここで }(PT)^2=\begin{cases}+1&\text{実固有値}\\-1&\text{複素固有値}\end{cases}
$$

**スペクトル。** 例：$H=\begin{pmatrix}i\Gamma&g\\g&-i\Gamma\end{pmatrix}$、$E_\pm=\pm\sqrt{g^2-\Gamma^2}$；$\Gamma=g$：**PT 対称性の自発的破れ**。

## PT 対称相

例：$H=s\begin{pmatrix}i\sin\alpha&1\\1&-i\sin\alpha\end{pmatrix}$、$E_\pm=\pm s\cos\alpha$、

$$
{}|E_+(\alpha)\rangle=\frac{e^{i\alpha/2}}{\sqrt{\cos\alpha}}\begin{pmatrix}1\\ e^{-i\alpha}\end{pmatrix},\qquad |E_-(\alpha)\rangle=\frac{ie^{-i\alpha/2}}{\sqrt{\cos\alpha}}\begin{pmatrix}1\\ -e^{i\alpha}\end{pmatrix}.
$$

係数はどう決めるのか？

**波動関数の非直交性：**$\langle E_+(\alpha)|E_-(\alpha)\rangle\neq0$。（$2\times2$ ならいつでも使える）エルミートな $2\times2$：$H=\varepsilon\mathbb 1+\vec B\cdot\vec\sigma$、Bloch 球上に描くとより直観的である：

![図 5](/posts/non-hermitian-physics-note-1/fig_5.png)

準位の縮退点 $\alpha\to\pm\pi/2$ は **例外点**（exceptional point, EP）であり、$E_+=E_-$ かつ $|E_+(\alpha)\rangle=|E_-(\alpha)\rangle$、つまり波動関数も一致する。

EP をもつハミルトニアン：

$$
H\ \xrightarrow[\text{Bloch 球上の回転}]{\text{ユニタリー回転}}\ M(\kappa)=\begin{pmatrix}0&\kappa\\0&0\end{pmatrix}\quad\text{（Jordan ブロック）}.
$$

一般化 $\to$ **ジョルダン標準形**（Jordan normal form）——任意の非エルミート行列の一般形：

$$
M=V\big(\textstyle\bigoplus\text{Jordan Block}\big)V^{-1}\qquad\text{（相似変換）}.
$$

**EP のトポロジカルな性質。**

$$
i^{-1}\oint_{2C}\mathrm dk\,\boldsymbol l_\pm^\dagger\frac{\mathrm d}{\mathrm dk}\boldsymbol r_\pm=\frac\pi2\oint_{2C}\frac{\mathrm dk}{2\pi i}\frac1k=\pi .
$$

## 波動関数の規格化係数はどう決めるか

$$
\rho=\eta^{1/2},\qquad \eta=\frac1{\cos\alpha}\begin{pmatrix}1&-i\sin\alpha\\ i\sin\alpha&1\end{pmatrix},\qquad H=s\begin{pmatrix}i\sin\alpha&1\\1&-i\sin\alpha\end{pmatrix}\ \ (\text{non-Hermitian}),
$$

$$
h=\rho H\rho^{-1}=s\cos\alpha\begin{pmatrix}0&1\\1&0\end{pmatrix}\ \ (\text{Hermitian}),
$$

$\rho$ は非ユニタリー変換であり、両者のスペクトルは完全に一致する。

## 非エルミート相似変換（相似変換のもとでスペクトルは不変）

> **【定理 1】**
>
> 非エルミート相似変換のもとで、エネルギー準位 $E_n(\beta)$（$H^{\beta_{\rm NH}}$ のもの）はすべて実数であり、エルミート模型のエネルギー準位 $E_n(\beta=0)$（$H^0$ のもの）と同じである。すなわち $E_n(\beta)=E_n(\beta=0)$。

例：$S=\begin{pmatrix}1&0\\0&e^{-\beta}\end{pmatrix}$ とすると、

$$
\begin{aligned} (\sigma^a)^{\beta_{\rm NH}}&=S(\beta_{\rm NH})\sigma^aS(\beta_{\rm NH})^{-1}=\cosh(\beta_{\rm NH})\sigma^a+i\sinh(\beta_{\rm NH})\sigma^b,\qquad a=x,y,z,\\ (\sigma^b)^{\beta_{\rm NH}}&=S(\beta_{\rm NH})\sigma^bS(\beta_{\rm NH})^{-1}=\cosh(\beta_{\rm NH})\sigma^b-i\sinh(\beta_{\rm NH})\sigma^a,\\ (\sigma^c)^{\beta_{\rm NH}}&=S(\beta_{\rm NH})\sigma^cS(\beta_{\rm NH})^{-1}=\sigma^c ; \end{aligned}
$$

例えば

$$
\begin{gathered} \sigma_x\to(\sigma_x)^\beta=S\sigma_xS^{-1}=\cosh\beta\,\sigma_x+i\sinh\beta\,\sigma_y=\begin{pmatrix}0&e^\beta\\ e^{-\beta}&0\end{pmatrix},\\ \sigma_y\to(\sigma_y)^\beta=\cosh\beta\,\sigma_y-i\sinh\beta\,\sigma_x=\begin{pmatrix}0&-ie^\beta\\ ie^{-\beta}&0\end{pmatrix}. \end{gathered}
$$

一般に $H^{\beta_{\rm NH}}=S(\beta_{\rm NH})H^0S(\beta_{\rm NH})^{-1}$、$S(\beta)=\begin{pmatrix}1&0\\0&e^{-\beta}\end{pmatrix}$ である。

## 準エルミート（Quasi-Hermitian、スペクトルが実）

相似変換によって常にエルミートに変換できる：

$$
\begin{gathered} \hat H_{\rm NH}=\hat S\hat H_0\hat S^{-1},\qquad \hat H_{\rm NH}^\dagger=\hat S^{-1}\hat H_0\hat S,\\ \hat S=e^{\beta_{\rm NH}\hat H'},\qquad \hat H_0=\hat H_0^\dagger,\ \ \hat H'=\hat H'^\dagger\ \text{（いずれもエルミート）}. \end{gathered}
$$

$\beta_{\rm NH}$ は系の非エルミート性の度合いを表す実パラメータであり、これにより $\hat H_{\rm NH}\neq\hat H_{\rm NH}^\dagger$ となる非エルミートハミルトニアンが構成される。

$\hat H_{\rm NH}$ と $\hat H_0$ は一方がエルミート、一方が非エルミートであるが、**相似変換**一つ分しか違わないので、先の定理により、両者の（実）スペクトルは同じである！！！

例（先のトイモデルの相似変換による解法）

$$
\hat H_{\rm NH}=h_x\sigma_x+ih_z\sigma_z=h_x\begin{pmatrix}&1\\1&\end{pmatrix}+ih_z\begin{pmatrix}1&\\&-1\end{pmatrix}=\begin{pmatrix}i\Gamma&g\\g&-i\Gamma\end{pmatrix}\quad\text{（先のトイモデル）},
$$

$$
\hat H_0=\sqrt{h_x^2-h_z^2}\,\sigma_x,\qquad \hat S=e^{\beta_{\rm NH}\hat H'},\qquad \beta_{\rm NH}=\frac12\ln\frac{h_x+h_z}{h_x-h_z}.
$$

## 準エルミートの基底

復習：準エルミートのとき、$\hat H_{\rm NH}$ とエルミートハミルトニアン $H_0$ は相似変換一つ分だけ異なり、相似変換はエルミートな $\hat H'$ と実パラメータ $\beta_{\rm NH}$（非エルミート性の度合いを表す）によって「生成」される：

$$
H_{\rm NH}=SH_0S^{-1},\qquad S=e^{\beta_{\rm NH}H'} .
$$

$$
\hat H_{\rm NH}|\Psi^R\rangle=E|\Psi^R\rangle,\qquad \hat H_{\rm NH}^\dagger|\Psi^L\rangle=E^*|\Psi^L\rangle.
$$

スペクトルが同じなので $\hat H_0|\Psi_0\rangle=E|\Psi_0\rangle$ が成り立ち、$|\Psi_0\rangle$ から $|\Psi^L\rangle$、$|\Psi^R\rangle$ を構成できる：

$$
\langle \Psi^L|=\langle \Psi_0|S^{-1}=\langle \Psi_0|e^{-\beta_{\rm NH}H'},\qquad |\Psi^R\rangle=S|\Psi_0\rangle=e^{\beta_{\rm NH}H'}|\Psi_0\rangle
$$

（これは妥当か？）$\Downarrow\quad\langle \Psi_n^L|\Psi_m^R\rangle=\delta_{nm}$、これは直交している。

## 一般の非エルミート模型の基底：双直交基底

> **【双直交基底】**
> 
> $$\left\{\begin{aligned} |\tilde\Psi_n^R\rangle&=\frac{|\Psi_n^R\rangle}{\sqrt{\langle \Psi_n^L|\Psi_n^R\rangle}}\\ |\tilde\Psi_n^L\rangle&=\frac{|\Psi_n^L\rangle}{\sqrt{\langle \Psi_n^R|\Psi_n^L\rangle}} \end{aligned}\right. \quad\Rightarrow\quad \left\{\begin{aligned} H&=\sum E_n|\tilde\Psi_n^R\rangle\langle \tilde\Psi_n^L|\\ H^\dagger&=\sum E_n^*|\tilde\Psi_n^L\rangle\langle \tilde\Psi_n^R| \end{aligned}\right.$$
> 
> $$\sum_n|\tilde\Psi_n^L\rangle\langle \tilde\Psi_n^R|=1,\qquad \langle \Psi_m^L|\Psi_n^R\rangle=\delta_{nm}.$$
>

## 擬エルミート（pseudo-Hermitian、PT 対称性の自発的破れ）

> **【定理 2.1】**
>
> $H$ を Hilbert 空間 $\mathcal{H}$ に作用する線形演算子とする。$H$ のスペクトルが離散的で、その固有値の代数的重複度が有限であり、かつ (2.7) が成り立つと仮定する。このとき次の条件は同値である：
>
> 1.  $H$ の固有値は実数であるか複素共役の対をなし、かつ複素共役対の幾何的重複度と Jordan 次元が一致する；
>
> 2.  $H$ は擬エルミート（pseudo-Hermitian）である。

> **【まとめ】**
>
> 1⃝ 準位の虚部（$+ib$ 利得（gain）；$-ib$ 損失（loss））；2⃝ 波動関数基底の非規格化性；3⃝ 波動関数の非直交性。

以下では、古典系／量子系における具体的な非エルミート系を見ていく。

## 2　古典非エルミート系

Q：$i\dfrac{\mathrm d}{\mathrm dt}|\psi\rangle=H_{\rm eff}|\psi\rangle$ を満たすような「ハミルトニアン」はどう構成するか？

例：結合振動子；例：減衰振動子：

$$
\ddot x=-Dx+\Gamma\dot x\ \Rightarrow\ \frac{\mathrm d}{\mathrm dt}\begin{pmatrix}x\\\dot x\end{pmatrix}=\begin{pmatrix}0&1\\-D&\Gamma\end{pmatrix}\begin{pmatrix}x\\\dot x\end{pmatrix} \ \overset{u=[\sqrt Dx,\ i\dot x]}{\Longrightarrow}\ i\frac{\mathrm d}{\mathrm dt}u=\begin{pmatrix}0&\sqrt D\\\sqrt D&i\Gamma\end{pmatrix}u ,
$$

これはすでに非エルミートだが、さらに Schrödinger 方程式に近い形にして、$H$ をより非エルミートにできる：受動 PT 模型（Passive PT Model）。

## 減衰のある結合多振動子系（物性物理の結晶を模倣）

$$
\ddot{\mathbf x}_k=-D(\mathbf k)\mathbf x_k+\Gamma(\mathbf k)\dot{\mathbf x}_k\ \Longrightarrow\ H(\mathbf k)=\begin{bmatrix}0&Q(\mathbf k)\\Q(\mathbf k)&i\Gamma(\mathbf k)\end{bmatrix},
$$

$$
\begin{aligned} D(\mathbf k)&=\frac{3\kappa}m\Big(1-\frac\eta2\Big)\sigma_0\otimes\sigma_0+\frac\kappa m\sigma^x\otimes[\gamma_3+\gamma_1\cos(\mathbf k\cdot\mathbf a_1)+\gamma_2\cos(\mathbf k\cdot\mathbf a_2)]\\ &\quad+\frac\kappa m\sigma^y\otimes[\gamma_1\sin(\mathbf k\cdot\mathbf a_1)+\gamma_2\sin(\mathbf k\cdot\mathbf a_2)],\\ \Gamma(\mathbf k)&=\Big(i\Omega_0\sigma^y-\frac{b_A+b_B}2\sigma_0-\frac{b_A-b_B}2\sigma^z\Big)\otimes\sigma_0 . \end{aligned}
$$

## 非エルミート性：ジュール熱

同様に、「ハミルトニアン」はどう構成するか？

**キルヒホッフの法則**（Kirchhoff’s law）：

$$
I_a=\frac{V_a}{Z_a}+\sum_{b\neq a}\frac{V_a-V_b}{Z_{ab}}=\sum_{b=1}^NJ_{ab}V_b ,
$$

$J_{ab}$：回路のラプラシアン $\Rightarrow$ 「ハミルトニアン」。

例：単純な並列 RLC 回路の有効非エルミートハミルトニアン：

![図 6](/posts/non-hermitian-physics-note-1/fig_6.png)

$J=i\omega J_C+J_R+(i\omega)^{-1}J_L$

$$
\begin{aligned} &i\omega\vec I(\omega)=i\omega\overleftrightarrow J\vec V(\omega)\ \xrightarrow{\ \text{特性解 }I=0\ }\ \Big(J_C\frac{\mathrm d^2}{\mathrm dt^2}-J_R\frac{\mathrm d}{\mathrm dt}+J_L\Big)V=0\\ &\xrightarrow{\ \tilde V\equiv\sqrt{J_C}V\ }\ \frac{\mathrm d}{\mathrm dt}\begin{pmatrix}\tilde V\\\dot{\tilde V}\end{pmatrix}=\begin{pmatrix}0&\mathbb 1\\-J_C^{-1/2}J_LJ_C^{-1/2}&J_C^{-1/2}J_RJ_C^{-1/2}\end{pmatrix}\begin{pmatrix}\tilde V\\\dot{\tilde V}\end{pmatrix}\\ &\xrightarrow{\ \psi=(V,\ \sqrt{L/C}\,I)^{\rm T}\ }\ i\partial_t\psi_k=H(k)\psi_k\qquad\text{（受動 PT 模型）}. \end{aligned}
$$

Q：PT 対称性の破れの意味は？

ほかにも光学／フォトニクス／流体力学／生物物理などがある。

古典非エルミート系 $\Rightarrow$ 量子系における複雑なトポロジカル構造を模倣できる。

## 3　量子非エルミート系

$$
\text{制御された開放系}\ \longrightarrow\ \text{縮約}\ \longrightarrow\ \text{NH Problem}.
$$

方針：

1.  密度行列の射影と Lindblad マスター方程式；

2.  量子非エルミート系 $=$ 特殊な制御された量子開放系；

3.  PT 対称な 2 準位非エルミート量子系（一例）。

## Lindblad マスター方程式

**相互作用描像における Liouville–von Neumann 方程式。**

$$
\frac{\mathrm d}{\mathrm dt}\rho(t)=-i[H(t),\rho(t)]\equiv\mathcal L(t)\rho(t)\qquad\text{（Schr\"odinger 描像）}.
$$

$H(t)=H_0+H_I(t)$、$U_I(t,t_0)=U_0^\dagger(t,t_0)U(t,t_0)$（$H_I$ のみを含む時間発展）、$i\dfrac{\partial}{\partial t}U_I(t,t_0)=H_I(t)U_I(t,t_0)$；

$$
\rho_I(t)\equiv U_I(t,t_0)\rho(t_0)U_I^\dagger(t,t_0)
$$

これを相互作用描像での密度行列演算子とする。対応する相互作用描像の Liouville–von Neumann 方程式は：

$$
\frac{\mathrm d}{\mathrm dt}\rho_I(t)=-i[H_I(t),\rho_I(t)],\qquad\text{積分形}\quad \rho_I(t)=\rho_I(t_0)-i\int_{t_0}^t\mathrm ds\,[H_I(s),\rho_I(s)].
$$

**系 $\otimes$ 熱浴。**

$$
H(t)=H_S\otimes I_B+I_S\otimes H_B+\underbrace{\hat H_I(t)}_{\text{Coupling}\Rightarrow\text{interaction}} .
$$

$\langle A_S\rangle=\operatorname{Tr}_S(A_S\rho_S)$ なので、$\rho_S$ は熱浴空間についての部分トレースで得られ、その運動方程式も同様に得られる：

$$
\frac{\mathrm d}{\mathrm dt}\rho_S(t)=-i\operatorname{Tr}_B[H(t),\rho(t)].
$$

## 量子マルコフ過程（単純な過程の一種）

縮約を **Dynamical Map**（動力学的写像の一種）として定義する：

$$
\rho_S(0)\mapsto\rho_S(t)=V(t)\{\rho_S(0)\}\equiv\operatorname{Tr}_B\big\{U(t,0)[\rho_S(0)\otimes\rho_B]U^\dagger(t,0)\big\},
$$

ここで

$$
V(t)\{\rho_S\}=\sum_{\alpha,\beta}W_{\alpha\beta}(t)\rho_SW_{\alpha\beta}^\dagger(t),\qquad W_{\alpha\beta}(t)=\sqrt{\lambda_\beta}\langle \varphi_\alpha|U(t,0)|\varphi_\beta\rangle,\qquad \sum_{\alpha\beta}W_{\alpha\beta}^\dagger(t)W_{\alpha\beta}(t)=I_S .
$$

（$\rho_B$ は $t$ を含まない？$\rho_B$ は不変？）

![図 7](/posts/non-hermitian-physics-note-1/fig_7.png)

*図中の表記：将此过程称为 = この過程を〜と呼ぶ*

**量子動力学的半群：**$V(t_1)V(t_2)=V(t_1+t_2)$、$t_1,t_2\ge0$。無記憶性 $\to$ 量子マルコフ過程。

## Lindblad マスター方程式の物理的近似

1⃝ Born；2⃝ RWA；3⃝ Markov（時間方向の局所化）。非エルミート系の過程の変化が $H_{\rm eff}$ に与える影響は考えなくてよい。

- **Born 近似**：すなわち弱結合近似である。この近似のもとでのみ、部分系は物理的な独立性と環境からの分離可能性をもち、開放系となる。この近似はまた、部分系の物理的変化が環境に影響しないことを保証する。ファインマン図の描像に例えれば、「1 ループ」補正だけを考えればよい；

- **回転波近似**：粗視化近似と等価とみなせる。すなわち、環境に関わる「速い」交換過程を平均化して、包絡線のゆっくりした変化に置き換える。ファインマン図の描像に例えれば、「真空図」補正だけを考える。したがって有効非エルミート項は時間に依存しない；

- **Markov 近似**：時間方向の局所化、「時間」のパラメータ化であり、縮約密度行列は半群構造を満たす。この近似の条件により、非エルミート部分系の過程の変化が有効非エルミート模型のハミルトニアンそのものに与える影響を考えなくてよい。

（環境は摂動論的な意味での「真空の量子ゆらぎ」を通じて開放系に影響を与える。）

## リウヴィル超演算子の固有値問題

（$\mathcal L$ の固有値問題も研究できる。）

1.  $\mathcal L[\rho_i]=\lambda_i\rho_i$、$\mathrm{Re}(\lambda_i)\le0$ $\Rightarrow$ 散逸系；

2.  NESS（Non-equilibrium Steady State、非平衡定常状態）：$\mathcal L[\rho_0]=0$、$\lambda_0=0$、時間発展しない。

![図 8](/posts/non-hermitian-physics-note-1/fig_8.png)

*図中の表記：刘维 = リウヴィル*

$$
\text{Liouvillian gap}\quad g:=-\max_{\lambda_i\neq0}\big(\mathrm{Re}\{\lambda_i\}\big),\qquad \text{relaxation time}\quad \tau=1/g .
$$

**例 1** デフェージング　 $H=0$、$L=\sqrt\gamma\,\sigma^z$（一種の測定過程に相当）：

$$
\mathcal L[\rho]=\frac{\mathrm d\rho}{\mathrm dt}=\gamma(\sigma^z\rho\sigma^z-\rho)\ \xrightarrow{\text{eigen-operators}}\ \mathcal L(I_2)=\mathcal L(\sigma^z)=0,\quad \mathcal L(\sigma^x)=-2\gamma\sigma^x,\quad \mathcal L(\sigma^y)=-2\gamma\sigma^y .
$$

固有値は四つ：$0$ が 2 個（NESS が 2 つ）、$-2\gamma$ が 2 個で、Liouvillian gap $=2\gamma$ に対応する。

**例 2** 自然放出　 $H=\sigma^z$、$L=\sqrt\gamma\,\sigma^-$、$\sigma^\pm=\dfrac{\sigma^x\pm i\sigma^y}2$（2 準位系、下向きの遷移）：

$$
\mathcal L[\rho]=\frac{\mathrm d\rho}{\mathrm dt}=-i[\sigma^z,\rho]+\gamma\Big(\sigma^-\rho\sigma^+-\frac12\{\sigma^+\sigma^-,\rho\}\Big).
$$

固有演算子：

$$
\mathcal L\Big[\begin{pmatrix}0&0\\0&1\end{pmatrix}\Big]=0\ \ (\text{Single NESS}),\qquad \mathcal L\Big[\begin{pmatrix}1&\\&-1\end{pmatrix}\Big]=-\gamma\begin{pmatrix}1&\\&-1\end{pmatrix},\qquad \mathcal L[\sigma^\pm]=\Big[-\frac\gamma2\mp2i\Big]\sigma^\pm ,
$$

Liouvillian gap $=\gamma/2$。

以上の Liouvillian 方程式／超演算子についての議論は、すべて一般の量子開放系に対するものであり、非エルミート系に対するものではない。以下では量子開放系 $\to$ 非エルミート系への移行を議論する。

## 制御された量子開放系 $\to$ 非エルミート量子系

![図 9](/posts/non-hermitian-physics-note-1/fig_9.png)

*図中の表記：受控量子开系统： = 制御された量子開放系：、投影的刘维演化问题 = 射影されたリウヴィル時間発展の問題、非厄米量子系统： = 非エルミート量子系：、纯态演化问题 = 純粋状態の時間発展の問題、通过（弱）测量 = （弱）測定によって、进行后选择 = 事後選択を行う、对环境的测量 = 環境に対する測定*

このように熱浴を制御することで、開放系の状態の問題の原始性と独立性が保証される。粒子数が変化しないという前提のもとで、事後選択された状態の重みの変化は、最終的に模型の非エルミート項として有効的に表される。

## 量子測定

**（強）測定による射影。**

$$
{}|\psi\rangle=\sum_ic_i|a_i\rangle\ \xrightarrow[\text{射影操作とみなし、}|a_i\rangle\text{ 状態へ収縮}]{\text{測定 }\hat A}\ |a_i\rangle=\frac{\hat P_i|\psi\rangle}{\sqrt{p_i}},\qquad \text{確率}\ p_i=|\langle a_i|\psi\rangle|^2=|c_i|^2 ,
$$

$$
{}|\psi\rangle\ \xrightarrow{\text{まず射影}}\ \hat P_i|\psi\rangle\ \xrightarrow{\text{次に規格化}}\ \frac{\hat P_i|\psi\rangle}{\sqrt{p_i}} .
$$

固有値が縮退している場合、測定確率は $p_i=\langle \psi|\hat P_i|\psi\rangle$ で、$|a_i\rangle=\dfrac{\hat P_i|\psi\rangle}{\sqrt{p_i}}$ とみなす。混合状態に対しては、測定確率は $p_i=\operatorname{Tr}(\hat P_i\rho)$ であり、

$$
\rho\ \to\ \frac{\hat P_i\rho\hat P_i}{p_i}\qquad\text{（測定後の密度行列、状態の重みが修正される）}.
$$

## 正値演算子値測定（positive operator valued measurement）

（固有値でない値も測定できる。）

和が恒等演算子になる正値演算子の組 $\hat E_n$：$\sum_n\hat E_n=\hat 1$。個人的には、$\hat E_n=|a_n\rangle\langle a_n|$ ならば強測定過程であり、ここでは $\hat E_n$ が作用した後の状態は確定しないと考える。結果 $n$ が得られる確率は $p_n=\langle \psi|\hat E_n|\psi\rangle$、混合状態なら $p_n=\operatorname{Tr}\{\hat E_n\rho\}$ である。射影測定とは異なり、演算子 $\hat E_n$ を知るだけでは測定後の系の状態は決まらない。さらに演算子の組 $\hat A_{nk}$ であって $\hat E_n=\sum_k\hat A_{nk}^\dagger\hat A_{nk}$ を満たすものを知る必要がある。測定結果 $n$ が得られた後、状態は

$$
\rho\to\rho'=(1/p_n)\sum_k\hat A_{nk}\rho\hat A_{nk}^\dagger .
$$

この測定は一般に状態の純粋性を保たない（系の purity は保証されない）。ただし $\hat A_{nk}$ が各 $\hat E_n$ に対してただ一つしかない場合（すなわち $\hat E_n=\hat A_n^\dagger\hat A_n$）は例外で、そのときは $|\psi'\rangle=\hat A_n|\psi\rangle/\sqrt{p_n}$ となる（強測定と区別がない）。

**例 3** 2 準位の純粋状態　 $|\psi\rangle=\alpha|0\rangle+\beta|1\rangle$、$|\alpha|^2+|\beta|^2=1$。射影演算子を次のように選ぶ：

$$
\begin{aligned} \hat E_0&=\Big(\frac{1+\epsilon}2\Big)|0\rangle\langle 0|+\Big(\frac{1-\epsilon}2\Big)|1\rangle\langle 1|=\hat A_0^2 &&\text{やや }|0\rangle\text{ 状態寄り},\\ \hat E_1&=\Big(\frac{1-\epsilon}2\Big)|0\rangle\langle 0|+\Big(\frac{1+\epsilon}2\Big)|1\rangle\langle 1|=\hat A_1^2 &&\text{やや }|1\rangle\text{ 状態寄り},\\ \hat A_0&=\sqrt{\frac{1+\epsilon}2}|0\rangle\langle 0|+\sqrt{\frac{1-\epsilon}2}|1\rangle\langle 1|,\qquad \hat A_1=\sqrt{\frac{1-\epsilon}2}|0\rangle\langle 0|+\sqrt{\frac{1+\epsilon}2}|1\rangle\langle 1| . \end{aligned}
$$

状態の射影 $|\psi_j\rangle=\hat A_j|\psi\rangle/\sqrt{p_j}$：

$$
\begin{aligned} |\psi_0\rangle&=\frac1{\sqrt{1+\epsilon(|\alpha|^2-|\beta|^2)}}\big(\alpha\sqrt{1+\epsilon}|0\rangle+\beta\sqrt{1-\epsilon}|1\rangle\big)\approx\alpha(1+\epsilon|\beta|^2)|0\rangle+\beta(1-\epsilon|\alpha|^2)|1\rangle,\\ |\psi_1\rangle&=\frac1{\sqrt{1-\epsilon(|\alpha|^2-|\beta|^2)}}\big(\alpha\sqrt{1-\epsilon}|0\rangle+\beta\sqrt{1+\epsilon}|1\rangle\big)\approx\alpha(1-\epsilon|\beta|^2)|0\rangle+\beta(1+\epsilon|\alpha|^2)|1\rangle . \end{aligned}
$$

（弱）測定：この種の弱測定では、測定結果はほとんどランダムだが、状態に関する情報を確かに少しだけ含んでいる。弱測定を繰り返して結果の統計を調べると……、状態は状態 0 または状態 1 のほうへドリフトしていき、その全確率はそれぞれ $|\alpha|^2$ と $|\beta|^2$ である。

## 4　弱測定から出発して、Lindblad マスター方程式をもう一度導く

## 量子軌道理論（Quantum Trajectory Theory）

これまで仮定してきた離散的な時間発展についてはどうだろうか？初期に直積状態にある系と環境が、あるユニタリー変換 $\hat U$ を受けるとする：

$$
{}|\Psi\rangle=|\psi\rangle\otimes|E\rangle\ \to\ |\Psi'\rangle=\hat U(|\psi\rangle\otimes|E\rangle).
$$

系だけの状態はどう変化するか？$\mathcal H_S\otimes\mathcal H_E$ 上の任意の演算子は、直積演算子の和 $\hat U=\sum_j\hat A_j\otimes\hat B_j$ として書ける。

初期の縮約密度行列（Original reduced density operator）：

$$
\rho_{\rm sys}=\operatorname{Tr}_{\rm env}\{|\Psi\rangle\langle \Psi|\}=\sum_{j,j',k}|\psi_j\rangle\langle \psi_{j'}|\langle e_k|E_j\rangle\langle E_{j'}|e_k\rangle=\sum_{j,j'}|\psi_j\rangle\langle \psi_{j'}|\langle E_{j'}|E_j\rangle,
$$

ここで $\{|e_k\rangle\}$ は環境の Hilbert 空間 $\mathcal H_E$ 上の正規直交完全基底である。

ユニタリー変換後の系の状態は（ユニタリー時間発展後の縮約密度行列、transformed reduced density operator）

$$
\begin{aligned} \rho_S'&=\operatorname{Tr}_{\rm env}\{\hat U|\Psi\rangle\langle \Psi|\hat U^\dagger\} =\sum_{j,j'}\operatorname{Tr}_{\rm env}\big\{(\hat A_j|\psi\rangle\langle \psi|\hat A_{j'}^\dagger)\otimes(\hat B_j|E\rangle\langle E|\hat B_{j'}^\dagger)\big\}\\ &=\sum_{j,j'}\hat A_j|\psi\rangle\langle \psi|\hat A_{j'}^\dagger\langle E|\hat B_{j'}^\dagger\hat B_j|E\rangle . \end{aligned}
$$

自己共役行列 $M_{jj'}\equiv\langle E|\hat B_{j'}^\dagger\hat B_j|E\rangle$（この量は時間に依存しない：回転波近似）は、正規直交な固有ベクトルの組 $\vec\mu_k=\{\mu_{kj}\}$ と実固有値 $\lambda_k$ をもち、次を満たす：

$$
\sum_{j'}M_{jj'}\mu_{kj'}=\lambda_k\mu_{kj}\ \Rightarrow\ M_{jj'}=\sum_k\lambda_k\mu_{kj}\mu_{kj'}^* .
$$

新しい演算子 $\hat O_k\equiv\sqrt{\lambda_k}\sum_j\mu_{kj}\hat A_j$ を定義する。時間に依存する縮約密度演算子は：

$$
\rho_S'=\operatorname{Tr}_{\rm env}\{\hat U|\Psi\rangle\langle \Psi|\hat U^\dagger\}=\sum_k\hat O_k|\psi\rangle\langle \psi|\hat O_k^\dagger .
$$

**弱結合の仮定：Born 近似。** $\hat U=\exp\big\{-i\epsilon\sum_j\hat A_j\otimes\hat B_j\big\}$ とすると、

$$
\begin{aligned} \rho_S'&=\operatorname{Tr}_{\rm env}\{\hat U|\Psi\rangle\langle \Psi|\hat U^\dagger\} \approx|\psi\rangle\langle \psi|-i\epsilon\sum_j[\hat A_j,|\psi\rangle\langle \psi|]\langle E|\hat B_j|E\rangle\\ &\quad+\frac{\epsilon^2}2\sum_{jj'}\langle E|\hat B_{j'}\hat B_j|E\rangle\times\big(2\hat A_j|\psi\rangle\langle \psi|\hat A_{j'}-\hat A_{j'}\hat A_j|\psi\rangle\langle \psi|-|\psi\rangle\langle \psi|\hat A_{j'}\hat A_j\big), \end{aligned}
$$

ここで（弱結合の仮定：Born 近似）$\sum_j\hat A_j\langle E|\hat B_j|E\rangle=0$ とした。$\hat L_k=\sqrt{\dfrac{\epsilon^2\lambda_k}{\delta t}}\sum_j\mu_{kj}\hat A_j$ とおくと、

**時間半群の仮定：Markov 近似。**

$$
\frac{\rho'-\rho}{\delta t}=\sum_k\Big[\hat L_k\rho\hat L_k^\dagger-(1/2)\hat L_k^\dagger\hat L_k\rho-(1/2)\rho\hat L_k^\dagger\hat L_k\Big]
$$

$\Downarrow$

> **【Lindblad マスター方程式】**
> 
> $$\frac{\mathrm d\rho}{\mathrm dt}=-\frac i\hbar[\hat H_S,\rho]+\sum_k\Big[\hat L_k\rho\hat L_k^\dagger-(1/2)\hat L_k^\dagger\hat L_k\rho-(1/2)\rho\hat L_k^\dagger\hat L_k\Big].$$
>

## 有効非エルミートハミルトニアンの導出

量子マスター方程式（von Neumann 方程式 $+$ 環境との結合）：

$$
\begin{aligned} \dot\rho&=-\frac i\hbar[H,\rho]-\frac12\gamma\sum_i\big(L_i^\dagger L_i\rho+\rho L_i^\dagger L_i-2L_i\rho L_i^\dagger\big)\\ &=\underbrace{-i(H_{\rm eff}\rho-\rho H_{\rm eff}^\dagger)}_{\text{NH term}}+\underbrace{\gamma\sum_iL_i\rho L_i^\dagger}_{\text{Jump term}} . \end{aligned}
$$

ジャンプ項はデコヒーレンスを引き起こすので、射影して取り除く必要がある（具体的には、ジャンプ項を取り除く方法は次のとおり）：

- 環境の量子状態を測定して遷移を検出し、遷移したすべての状態を元の系から除外する；

- 各状態がどのように除外されるかは演算子 $L_i$ によって決まる；

- $L_i$ の違いが異なる非エルミート模型を決める。

有効非エルミート（NH）ハミルトニアン $H_{\rm eff}=H-\frac i2\gamma\sum_iL_i^\dagger L_i$；$H_{\rm eff}$ の固有値：複素数、$\mathrm{Re}\,E\to$ 有効エネルギー、$\mathrm{Im}\,E\to$ 各固有状態の減衰率。

模式図：

![図 10](/posts/non-hermitian-physics-note-1/fig_10.png)

環境の影響による量子状態の修正は、波動関数のノルムの変化とデコヒーレンスをもたらす。デコヒーレンスの影響を射影したあと、状態ごとに異なるノルム変化による有効的な射影効果は、非エルミート項によって記述される：ノルムの変化 $\to$ 相対的な重みの変化 $\to$ 非エルミートハミルトニアンで表す。

## さらなる議論：熱浴と系の結合はきわめて特殊

$|\Psi\rangle=|\psi\rangle_S\otimes|0\rangle_E$。

- 例：デフェージング：$H=0$、$L=\sqrt\gamma\,\sigma^z$、$\mathcal L[\rho]=\dfrac{\mathrm d\rho}{\mathrm dt}=\gamma(\sigma^z\rho\sigma^z-\rho)$。非エルミート項 $-\frac i2\gamma\sum_iL_i^\dagger L_i$ は存在しない（このときそれは単位行列に比例する）：この非エルミート効果は非エルミート模型では記述されない。

- 例：自然放出：$H=\sigma^z$、$L=\sqrt\gamma\,\sigma^-$（$|e\rangle$ から $|g\rangle$ へ移る）、$\mathcal L[\rho]=-i[\sigma^z,\rho]+\gamma\big(\sigma^-\rho\sigma^+-\frac12\{\sigma^+\sigma^-,\rho\}\big)$：対応する非エルミート項がある。

特定の結合のときにのみ $H_{\rm eff}=H-\frac i2\gamma\sum_iL_i^\dagger L_i$ と書くことができ、非エルミートな等価ハミルトニアンで非エルミート性を記述できる……

## 非エルミート模型を記述するその他の方法

**1⃝（Ueda レビュー 4.1）（Feshbach 射影）。** 大きな系に対して $H|\Psi\rangle=E|\Psi\rangle$ が成り立つとき、部分空間へ射影すると：

$$
\begin{gathered} H_{\rm eff}(E)P|\Psi\rangle=EP|\Psi\rangle,\\ H_{\rm eff}(E)=\underbrace{H_{PP}}_{\text{部分空間の有効模型}}+H_{PQ}\frac1{E-\underbrace{H_{QQ}}_{\text{残りの空間の有効模型}}}\underbrace{H_{QP}}_{\text{部分空間と残りの空間の相互作用}}\equiv H_{PP}+\Delta(E)-\frac i2\Gamma(E), \end{gathered}
$$

$H_{QQ}=\sum_\alpha\int\mathrm d\lambda\,\lambda\,|\phi_{\lambda\alpha}\rangle_Q{}_Q\langle \phi_{\lambda\alpha}|$。ここで

$$
\Delta(E)=\mathcal P\int\mathrm d\lambda\,\frac{A^\dagger(\lambda)A(\lambda)}{E-\lambda},\qquad \Gamma(E)=2\pi A^\dagger(E)A(E),\qquad [A(\lambda)]_{\alpha i}={}_Q\langle \phi_{\lambda\alpha}|H_{QP}|\phi_i\rangle_P ,
$$

これは残りの空間による部分空間への摂動の一次補正である。

**2⃝ 一次の Monte Carlo 波動関数法。**

## 多体平衡状態における準粒子の有限寿命 $\leftrightarrow$ 非エルミート

両者の関係は？準位の虚部 $\leftrightarrow$ 準位の幅（非エルミートではない？）。グリーン関数 $\to$ 平均的な入力散逸であり、真の非エルミート性がある。

PRL 124 96401 (2020)：Hubbard 模型で一つの $k$ だけを部分系として取り出し、マスター方程式で研究した問題とグリーン関数の問題（相互作用 $U$ が弱ければ両者は等価；$U$ が強い $\to$ Mott 相）。このときの問題点：強相関 $\to$ 非マルコフとなり、先の Lindblad マスター方程式の導出は破綻する。

## 量子開放系と非エルミート系のまとめ

![図 11](/posts/non-hermitian-physics-note-1/fig_11.png)

*図中の表記：弱测量 = 弱測定、近似 = 近似、微扰 = 摂動、弱耦合） = 弱結合）、量子信息， = 量子情報、、量子测量 = 量子測定、随机量子力学 = 確率的量子力学、非平衡 = 非平衡、态的演化 = 状態の時間発展、多体关 + 联系统 = 多体相関系*

**2 種類の異なる非エルミート現象。**

![図 12](/posts/non-hermitian-physics-note-1/fig_12.png)

*図中の表記：能级展宽 = 準位の幅、粒子量子态模的变化 = 粒子の量子状態のノルムの変化、非厄米 = 非エルミート、进一步研究 = さらなる研究、单粒子能谱、 = 一粒子スペクトル、、发展手法 = 手法の発展、合理近似从而摆脱 = 合理的な近似によって脱却する、过于复杂的开放系统研究 = 複雑すぎる開放系の研究*

Q：非エルミートハミルトニアンは一粒子状態しか記述できないのか？

## 多体系における非エルミート系

粒子数を制御し、第二量子化のレベルで他の状態へ移らないようにする。

## まとめ：部分系が非エルミート系となるために

部分系が非エルミート系となる条件：

- 部分系の分離可能性（部分系と環境がもつれていない、すなわち直積状態をなす）；

- 情報の射影：環境の微視的情報には関心を持たない；

- 部分系の独立性（部分系を独立に定義でき、研究対象を構成し、独立に測定できる）；

- 系の制御可能性（弱測定による選択で部分系を初期状態に戻し続ける）；

- 部分系と熱浴との特殊な結合形式。

環境の外部制御：弱測定 $+$ 状態選択（（事後）選択）$\to$ 部分系を（有効的に）初期状態に戻し続ける。

> **【非エルミート模型】**
>
> 開放系 $+$ 制御可能性 $+$ 部分系と熱浴との特殊な結合形式 $=$ 非エルミート模型。

## 非エルミート模型の物理的実現

**1⃝ 超伝導トランズモン回路。** 調整可能な Rabi 駆動・散逸・離調をもつ 3 準位の超伝導トランズモン回路で事後選択を行い、その例外点近傍で単一の散逸量子ビットの量子状態トモグラフィーを行う。非エルミートハミルトニアンで与えられる部分多様体上の時間発展：

$$
H_{\rm eff}=J(|f\rangle\langle e|+|e\rangle\langle f|)-i(\gamma_e/2)|e\rangle\langle e| ;
$$

$$
\text{Master equation:}\quad \dot\rho=-i[H_c,\rho]+L\rho L^\dagger-\frac12\{L^\dagger L,\rho\},\qquad H_c=J(|e\rangle\langle f|+|f\rangle\langle e|),\qquad L=\sqrt\gamma|g\rangle\langle e| .
$$

$$
H_{\rm eff}=\begin{pmatrix}-i\gamma/2&J\\J&0\end{pmatrix}=\underbrace{\begin{pmatrix}-i\gamma/4&J\\J&i\gamma/4\end{pmatrix}}_{\text{PT symmetric}}\underbrace{-\,i\frac\gamma4\mathbb 1}_{\text{Overall Loss}} ,
$$

EP は $J=\gamma/4$ で現れる：受動 PT 模型（Passive PT Model）。現実的で、実現も難しくない物理現象である。

**2⃝ イオントラップ。**（励起状態に崩壊がある）

$$
H_{\rm eff}=\frac\Omega2\sigma_x-i\gamma|1\rangle\langle 1|=\underbrace{H_{PT}}_{\text{PT Symmetric}}\underbrace{-\,i\frac\gamma2\mathbb 1}_{\text{Overall Loss}},
$$

ここでも PT 対称性の破れが起こり、EP が現れる。

**3⃝ 冷却原子；4⃝ ダイヤモンド NV センターのスピン**；など。

要するに、非エルミート系には物理的実現がある……

## 5　非エルミート研究の最前線におけるその他の問題

非エルミート物理系については、さまざまな疑問が湧いてくる。例えば：

- 多体ボース／フェルミ系は、非エルミートな場合を考えるとどう記述されるか？新しい物理的性質は存在するか？非エルミートな相互作用は新しい物理効果をもたらすか？対称性の自発的破れや長距離秩序の概念は修正が必要か？

- 非エルミートなトポロジカル超伝導はエルミートの場合と異なるか？Majorana フェルミオンの性質は変わるか？

- トポロジカル秩序は非エルミート摂動のもとでも安定か？トポロジカル場の理論には（非ユニタリー共形場理論のような）非エルミートの非自明な拡張が存在するか？新しい非エルミートテンソル圏は存在するか？

- 非エルミート多体系の輸送問題はどう記述するか？非エルミートなトポロジカル絶縁体の量子輸送には、エルミートの場合と異なるどんな結果があるか？ホール伝導度は依然として量子化されるか？

- ……

## 物性物理にとっての非エルミート性

![図 13](/posts/non-hermitian-physics-note-1/fig_13.png)

*図中の表記：新奇 = 新奇な、物理态 = 物理状態、约束 = 制約、拓扑 = トポロジー、关联 = 相関、非厄米 = 非エルミート、的一大研究动机 = の大きな研究動機、强关联 = 強相関、非厄米拓扑物理 = 非エルミートトポロジカル物理、非厄米多体物理 = 非エルミート多体物理、量子序 = 量子秩序、一定程度上摆脱 = ある程度脱却する、从而变成非厄米矩阵问题 = それによって非エルミート行列の問題になる*

## 非エルミート物理模型の分類

1.  エルミート模型に相似変換を施して得られる非エルミート模型（準エルミート問題）；

2.  利得（Gain）と損失（Loss）を加えた PT 対称な非エルミート模型（擬エルミート問題）；

3.  一体／多体の損失を加えた真の非エルミート模型（散逸問題）；

4.  その他、物理パラメータを複素化して得られる非エルミート模型（非エルミート相互作用問題）、例：相互作用の複素化。

<strong>非エルミート問題が従来のエルミート問題と大きく異なる点：</strong>1⃝ 非摂動的；2⃝ 状態とスペクトルの非対応性；3⃝ 異常な物理現象。

**典型的な非エルミート模型：**

1.  相互作用のある Hatano–Nelson 模型；

2.  損失のある Bose–Hubbard 模型；

3.  損失のある Fermi–Hubbard 模型；

4.  非エルミート Ising 模型；

5.  非エルミートトポロジカル超伝導；

6.  非エルミートトポロジカル秩序；

7.  非エルミートトポロジカル絶縁体の輸送。

**例 1** 相互作用のある Hatano–Nelson 模型　

1.  模型の提案：傾いた磁束 $\Leftrightarrow$ 非エルミート Bose–Hubbard（1996）；

2.  $U$ 相互作用項を除くと非対称ホッピング：NHSE（OBC における非エルミート表皮効果）、非トポロジカルな構造；外場下での 1D Hatano–Nelson の波束の時間発展；

3.  冷却原子系における Hatano–Nelson 模型の実現；

4.  相互作用のある Hatano–Nelson 模型の基底状態と Mott 絶縁体の電離問題、PRB 58 16051：厳密解。

相互作用のある Hatano–Nelson 模型にはフラストレーション的な性質があり、実空間 Fermi 面が現れる（PRB 102 081115(R)）。

PRL 123 170401 (2019) に注意：射影項を除かなくても NHSE は残る；正負の虚部は互いに打ち消し合いうるが、なお非エルミートの性質が現れる。

**例 2** 損失のある Fermi–Hubbard 模型　 BCS ハミルトニアン $+$ 複素数値の相互作用：

$$
H_{\rm eff}=\sum_{k\sigma}\epsilon_kc_{k\sigma}^\dagger c_{k\sigma}-U\sum_ic_{i\uparrow}^\dagger c_{i\downarrow}^\dagger c_{i\downarrow}c_{i\uparrow}.
$$

物理的実体：Cooper 対の 2 体損失。2 個のフェルミオンがある確率で結合して新しい粒子になり、そのため損失が生じる：

$$
U=U_1+i\gamma/2,\qquad L_i=c_{i\downarrow}c_{i\uparrow}\quad\text{（2 個のフェルミオンを同時に消滅）}.
$$

Ueda PRL 123 123601：

$$
\begin{gathered} \text{Partition function}\quad Z=\sum_ne^{-\beta E_n}=\sum_n{}_L\langle E_n|e^{-\beta H_{\rm eff}}|E_n\rangle_R ,\\ {}_L\langle E_n|E_m\rangle_R=\delta_{nm}\ \ \text{(normalization)},\qquad \sum_n|E_n\rangle_R{}_L\langle E_n|=1\ \ \text{(completeness)}, \end{gathered}
$$

（疑問あり；双直交基底を用いる。）経路積分と Hubbard–Stratonovich 変換：

$$
S_{\rm eff}(\bar\Delta,\Delta)=-\sum_{\omega_n,\mathbf k}\log(\omega_n^2+\epsilon_{\mathbf k}^2+\bar\Delta\Delta)+\frac{\beta N}U\bar\Delta\Delta .
$$

鞍点条件 $\partial S_{\rm eff}/\partial\bar\Delta=\partial S_{\rm eff}/\partial\Delta=0$：

> **【非エルミートギャップ方程式】**
> 
> $$\frac NU=\sum_{\mathbf k}\frac1{2\sqrt{\epsilon_{\mathbf k}^2+\bar\Delta\Delta}}\tanh\frac{\beta\sqrt{\epsilon_{\mathbf k}^2+\bar\Delta\Delta}}2 ,$$
>
> $U$ と $\bar\Delta\Delta$ はいずれも複素数：エルミートの場合とは異なる。
>

破れと回復：エキゾチックな相転移、例外点。

## 6　非エルミート系における未解決問題

- 物性物理における有効的な非エルミート問題？

- 非エルミート多体模型の物理的実現と制御？

- 非エルミート系のエンタングルメントの問題と量子相転移？

- 非エルミートなトポロジカル絶縁体の正しい輸送問題？

- 長距離エンタングルメントをもつ非エルミートなトポロジカル秩序において、点トポロジーは新しい意味をもつか？

- 開放系の非マルコフ過程における強相関系？

- 非平衡状態の非エルミート問題：新しい物理的結果はあるか？（これまではすべて基底状態を考えていた。）

- ……

エルミート系における基礎概念も改めてチェックする必要がある。

**例 1** 損失のある Kitaev 模型　 PRL 126 077201、量子スピン液体。

- 非エルミート Majorana ゼロモードの異常な非可換統計（$\checkmark$）；

- 可積分系と非エルミート Yang–Baxter 方程式（?）；

- FQHE における非エルミート Moore–Read 状態（?）；

- 非エルミートトポロジカル超伝導体（$\checkmark$）；

- 非エルミート Kitaev 模型における非可換エニオン（?）；

- SU(2) レベル 2 の非エルミートトポロジカル場の理論（?）；

- 非ユニタリーなモジュラーテンソル圏（?）；

- Pi/8 ゲートによるトポロジカル量子計算（$\checkmark$）；

- SU(2) 非ユニタリー結び目理論と非ユニタリー組みひも群（?）；

- 非ユニタリー共形場理論（?）。

## 参考文献

1. Y. Ashida, Z. Gong, M. Ueda. Non-Hermitian physics. *Adv. Phys.* **69**, 249 (2020).
2. 寇谡鹏. 非厄米物理学简介（报告录像）. bilibili BV1tv411n7tM.
3. Y. Ashida, M. Ueda. Full-counting many-particle dynamics: nonlocal and chiral propagation of correlations. *Phys. Rev. Lett.* **120**, 185301 (2018).
