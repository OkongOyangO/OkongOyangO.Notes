---
title: "😰有限温度場の量子論ノート(4)｜Dirac場とベクトル場"
date: 2022-02-14T20:04:55+08:00
draft: false
math: true
tags: ["Finite-Temperature Field Theory", "Quantum Field Theory", "Path Integral", "Handwritten Notes"]
categories: ["Physics Notes"]
---

皆さん、春節おめでとう～新学期もがんばろう～

<!--more-->

今回は引き続き、虚時間経路積分における Dirac 場とベクトル場に関する内容を補完する。

Dirac 場の経路積分では Grassmann 数を導入する必要があり、さらにボソン場（bosonic field）の虚時間経路積分における周期境界条件を反周期境界条件に変えなければならない。これがフェルミオンの松原和（Fermionic Matsubara sum）につながる。

ボソンのベクトル場には質量のある場合と質量のない場合がある。質量のない電磁場には局所ゲージ不変性（local gauge invariance）があるため、経路積分ではゲージ変換（gauge transformation）のもとで等価な場の冗長性（redundancy）を考慮しなければならない。本ノートでは軸性ゲージ（axial gauge）でこの自由度を固定し、それを一般のゲージ条件へ拡張して、正しいスピン縮退度（spin degeneracy）を導く。さらに、以上の結果を非可換ゲージ場（Non-Abelian Gauge Field）へ一般化することもできる

以下がノートの内容である：

**手書き原稿（PDF）：**[ftqft_04_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/ftqft_04/ftqft_04_handwritten.pdf)

**LaTeX 組版版（PDF）：**[ftqft_04_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/ftqft_04/ftqft_04_latex.pdf)

> 原文は知乎（中国語）に掲載：<https://zhuanlan.zhihu.com/p/467414194>

---

## 2.5　Dirac 場（Dirac Field）

ラグランジアン密度（Lagrangian Density）：

$$
\mathcal L_0=\bar\psi(i\not\partial-m)\psi,\qquad \bar\psi\equiv\psi^\dagger\gamma^0,\qquad \not\partial\equiv\gamma^\mu\partial_\mu .
$$

Dirac 行列（Dirac Matrix）：

$$
\gamma^0=\begin{pmatrix}I_2&\\&-I_2\end{pmatrix},\qquad \gamma^i=\begin{pmatrix}&\sigma_i\\-\sigma_i&\end{pmatrix}.
$$

対応する Euler–Lagrange 方程式から **Dirac 方程式**（Dirac Equation）が得られる：

$$
\partial_\mu\Big(\frac{\partial\mathcal L_0}{\partial(\partial_\mu\bar\psi)}\Big)=\frac{\partial\mathcal L_0}{\partial\bar\psi}
\ \Rightarrow\ (i\not\partial-m)\psi=0,\qquad
\partial_\mu\Big(\frac{\partial\mathcal L_0}{\partial(\partial_\mu\psi)}\Big)=\frac{\partial\mathcal L_0}{\partial\psi}
\ \Rightarrow\ \bar\psi(i\overleftarrow{\not\partial}+m)=0 .
$$

対応する正準共役場（canonically conjugate fields）は次で与えられる

$$
\Pi\equiv\frac{\partial\mathcal L_0}{\partial\dot\psi}=\bar\psi i\gamma^0=i\psi^\dagger,\qquad
\bar\Pi\equiv\frac{\partial\mathcal L_0}{\partial\dot{\bar\psi}}=0
$$

$\Rightarrow$ ハミルトン形式（Hamiltonian Formalism）では $\psi^\dagger$ と $\psi$ を独立に扱うべきである。

Legendre 変換を用いたハミルトニアン密度：

$$
\begin{aligned}
\mathcal H_0&=\Pi\dot\psi-\mathcal L_0(\bar\psi\to-i\Pi\gamma^0)\\
&=\Pi\dot\psi+i\Pi\gamma^0(i\gamma^0\partial_t+i\vec\gamma\cdot\nabla-m)\psi\\
&=-\Pi(\vec\alpha\cdot\nabla+im\gamma^0)\psi,\qquad \vec\alpha\equiv\gamma^0\vec\gamma .
\end{aligned}
$$

$\Pi$ を $\bar\psi$ に置き換えてもよいが、経路積分形式において $\bar\psi$ と $\psi$ が独立であることを保証しなければならない。したがって

$$
\mathcal H_0=\bar\psi(-i\vec\gamma\cdot\nabla+m)\psi .
$$

## 対称性と保存荷

$\mathcal L_0$ も大域的 $U(1)$ 対称性（global symmetry）をもつ。すなわち

$$
\psi\to\psi'=e^{i\alpha}\psi,\qquad \bar\psi\to\bar\psi'=\bar\psi e^{-i\alpha}
$$

という変換のもとで $\mathcal L_0$ は不変である。Noether の定理より、対応する**保存カレント**は

$$
J^\mu=\bar\psi\gamma^\mu\psi,
$$

保存荷（conserved charge）$\Rightarrow$ $\mathcal N\equiv J^0=\bar\psi\gamma^0\psi=\psi^\dagger\psi$.

## 分配関数（Partition Function）$\mathcal Z$

化学ポテンシャルを導入すると

$$
\mathcal Z(T,V,\mu)=\mathrm{Tr}\big(e^{-\beta\hat K}\big)=\mathrm{Tr}\big(e^{-\beta(\hat H-\mu\hat N)}\big),
$$

対応する経路積分形式（Path Integral Form）：

> **【Dirac 場の分配関数の経路積分形式】**
> 
> $$\begin{aligned} \mathcal Z&=\mathcal R\int\mathcal D\Pi\,\mathcal D\psi\,\exp\Big[\int_X\big(\Pi\dot\psi-\mathcal H_0+\mu\mathcal N\big)\Big]\\ &=\mathcal R'\int\mathcal D\bar\psi\,\mathcal D\psi\,\exp\Big[\int_X\big(-\bar\psi\gamma^0\partial_\tau\psi-\mathcal H_0+\mu\mathcal N\big)\Big]\\ &=\mathcal R'\int\mathcal D\bar\psi\,\mathcal D\psi\,\exp\Big[\int_X\bar\psi(i\not\partial+\mu\gamma^0-m)\psi\Big], \end{aligned} \qquad \int_X\equiv\int_0^\beta d\tau\int_Vd^3\vec x,\quad \dot\psi=i\partial_\tau\psi .$$
>

## 補足（Remarks）

1.  同様に人工的なゲージ場（artificial gauge field）$A_\mu=(\mu,\vec 0)$ を導入し、共変微分（covariant derivative）$D_\mu\equiv\partial_\mu-iA_\mu$ を定義すれば、指数部分は次のように書ける

$$
\int_X\bar\psi(i\not\partial+\mu\gamma^0-m)\psi=\int\bar\psi(i\not D-m)\psi .
$$

2.  経路積分における $\psi$ と $\bar\psi$ 場の境界条件はまだ定義していない。 これは Dirac 場の Grassmann 代数的性質（Grassmann Algebraic Nature of Dirac Field）によって決まり $\Rightarrow$ **反周期境界条件（anti-PBC）に対応する**：

$$
\psi(0,\vec x)=-\psi(\beta,\vec x),\qquad \bar\psi(0,\vec x)=-\bar\psi(\beta,\vec x).
$$

## Grassmann 代数の復習

**(i) Grassmann 変数の関数.** $\eta\in\{\text{実 Grassmann 数}\}$

$$
\Rightarrow\ \{\eta,\eta\}=0\ \Rightarrow\ \eta^2=0 .
$$

すると Grassmann 変数の一般の関数は次のように表せる

$$
f(\eta)=a+b\eta\qquad \text{{（Taylor 展開）}},\quad a,\,b:\ \text{古典的な c 数}.
$$

$\eta_1,\eta_2,\dots,\eta_N$ を $N$ 個の独立な Grassmann 数とすると

$$
\{\eta_i,\eta_j\}=0,\qquad i,j=1,2,\dots,N .
$$

$N$ 変数の Grassmann 値関数：

$$
f(\eta_1,\dots,\eta_N)=a+\sum_{i=1}^Na_i\eta_i+\sum_{i,j=1}^Na_{ij}\eta_i\eta_j+\cdots+b\,\eta_1\cdots\eta_N .
$$

例：2変数の Grassmann 値関数：

$$
f(\eta_1,\eta_2)=a+a_1\eta_1+a_2\eta_2+b\,\eta_1\eta_2 .
$$

指数関数などの他の関数は、その Taylor 展開によってこの Grassmann 領域へ拡張できる。

$$
\text{例：}\quad \exp(\eta_1\eta_2)=1+\eta_1\eta_2 .
$$

**(ii) Grassmann 変数による微分.**

$$
\begin{aligned}
\text{左微分：}\quad&\frac{\partial^L}{\partial\eta_i}(\eta_1\eta_2)=\frac{\partial^L\eta_1}{\partial\eta_i}\eta_2-\frac{\partial^L\eta_2}{\partial\eta_i}\eta_1=\delta_{1i}\eta_2-\delta_{2i}\eta_1,\\
\text{右微分：}\quad&\frac{\partial^R}{\partial\eta_i}(\eta_1\eta_2)=\eta_1\frac{\partial^R\eta_2}{\partial\eta_i}-\eta_2\frac{\partial^R\eta_1}{\partial\eta_i}=-\frac{\partial^L}{\partial\eta_i}(\eta_1\eta_2).
\end{aligned}
$$

ここでは L の定義を採用し、「L」は省略する。

系：

$$
\frac{\partial}{\partial\eta_i}\big[\eta_jf(\{\eta\})\big]=\delta_{ij}f(\{\eta\})-\eta_j\frac{\partial f(\{\eta\})}{\partial\eta_i},
$$

したがって

$$
\Big\{\frac{\partial}{\partial\eta_i},\eta_j\Big\}=\delta_{ij}
\ \Rightarrow\ \Big\{\frac{\partial}{\partial\eta_i},\frac{\partial}{\partial\eta_j}\Big\}=0
\ \Rightarrow\ \Big(\frac{\partial}{\partial\eta_i}\Big)^2=0 .
$$

したがって Grassmann 変数による微分もまた Grassmann 数である。

**(iii) 積分.** $\eta$ についての積分は微分の逆演算ではない。もしそうなら

$$
0=\int d\eta\Big(\frac{\partial}{\partial\eta}\Big)^2f(\eta)=\int d\eta\,\frac{\partial}{\partial\eta}\frac{\partial(a+b\eta)}{\partial\eta}=b .
$$

$\Rightarrow$ 積分が微分と同じ働きをするように要請する：

$$
\frac{\partial f(\eta)}{\partial\eta}=b\qquad\&\qquad\int d\eta\,f(\eta)=b ,
$$

すると

$$
\int d\eta=0,\qquad \int\eta\,d\eta=1 .
$$

多重積分については：

$$
\begin{aligned}
\text{内側から：}\quad&\int d\eta_1\int d\eta_2(\eta_2\eta_1)=\int d\eta_1\Big(\int d\eta_2\,\eta_2\eta_1\Big)=+1\qquad\text{{この規約を採用}}\\
\text{外側から：}\quad&\int d\eta_1\int d\eta_2(\eta_2\eta_1)=\int d\eta_2\Big(\int d\eta_1\,\eta_2\eta_1\Big)=-1
\end{aligned}
$$

**(iv) 複素共役.**

$$
(\eta_1\eta_2)^*=\eta_2^*\eta_1^*=-\eta_1^*\eta_2^*,
$$

次のように定義する

$$
\int d\eta^*d\eta\,(\eta\eta^*)=1 .
$$

Gaussian 積分については：

$$
\begin{aligned}
\int d\eta^*d\eta\,\exp(-\eta^*b\eta)&=\int d\eta^*d\eta\,(1-\eta^*b\eta)\\
&=\int d\eta^*d\eta\,(1+b\eta\eta^*)\\
&=b .
\end{aligned}
$$

$N$ 個の複素 Grassmann 変数については：

$$
\int\prod_{i=1}^Nd\eta_i^*d\eta_i\,\exp\Big(-\sum_{i,j=1}^N\eta_i^*M_{ij}\eta_j\Big)\equiv\int d\eta^*d\eta\,\exp(-\eta^\dagger M\eta),\qquad
\text{}M\text{ は Hermite 行列}.
$$

$\eta$ にユニタリー変換（Unitary Transformation）を施す：

$$
\begin{aligned}
\prod_{i=1}^N\eta_i'&=\frac{1}{N!}\varepsilon^{ij\cdots l}\eta_i'\cdots\eta_l'\\
&=\frac{1}{N!}\varepsilon^{ij\cdots l}U_{ii'}\eta_{i'}U_{jj'}\eta_{j'}\cdots U_{ll'}\eta_{l'}\\
&=(\det U)\prod_{i=1}^N\eta_i .
\end{aligned}
$$

ユニタリー変換では $(\det U)(\det U)^*=1$。この変換で $M$ を対角化すると

> **【Grassmann Gaussian 積分】**
> 
> $$\begin{aligned} \int\prod_{i=1}^Nd\eta_i^*d\eta_i\,\exp\Big(-\sum_{i,j=1}^N\eta_i^*M_{ij}\eta_j\Big) &=\int\prod_{i=1}^Nd\eta_i'^*d\eta_i'\,\exp\Big(-\sum_{i=1}^N\eta_i'^*\lambda_i\eta_i'\Big)\\ &=\prod_{i=1}^N\int d\eta_i'^*d\eta_i'\,\exp(-\lambda_i\eta_i'^*\eta_i') =\prod_{i=1}^N\lambda_i=\det M . \end{aligned}$$
>

## Grassmann 代数とフェルミ統計

フェルミオンの生成消滅演算子は反交換関係を満たす

$$
\{a,a^\dagger\}=1,\qquad \hat a|0\rangle=0,\qquad \hat a^\dagger|0\rangle=|1\rangle
$$

$\Rightarrow$ 行列表示（Matrix Representation）：

$$
\hat a=\begin{pmatrix}0&0\\1&0\end{pmatrix},\qquad \hat a^\dagger=\begin{pmatrix}0&1\\0&0\end{pmatrix}.
$$

$\eta,\eta^*$ を2次元 Grassmann 代数の生成元（generators of 2-d Grassmann Algebra）とし、$\eta,\eta^*$ は $a,a^\dagger$ と反交換すると仮定する。 **フェルミオン型コヒーレント状態**（coherent fermionic state）を定義する：

$$
{}|\eta\rangle=e^{-\eta a^\dagger}|0\rangle=(1-\eta\hat a^\dagger)|0\rangle=|0\rangle-\eta|1\rangle,
$$

したがって

$$
a|\eta\rangle=\eta|\eta\rangle=\eta|0\rangle .
$$

$$
\langle\eta|=\langle0|e^{-\hat a\eta^*}=\langle0|-\langle1|\eta^*\qquad\text{これは }(\eta\hat a)^\dagger=\hat a^\dagger\eta^*\text{ と同値}
$$

$$
\langle\eta|0\rangle=\langle0|\eta\rangle=1,\qquad \langle1|\eta\rangle=\langle\eta|1\rangle^*=-\eta,\qquad
\langle\eta|\eta'\rangle=\exp(\eta^*\eta').
$$

したがって

$$
\begin{aligned}
&\int d\eta^*d\eta\,\exp(-\eta^*\eta)\,|\eta\rangle\langle\eta|=|0\rangle\langle0|+|1\rangle\langle1|=1,\\
&\int d\eta^*d\eta\,\exp(-\eta^*\eta)\,\langle-\eta|\hat A|\eta\rangle=\langle0|\hat A|0\rangle+\langle1|\hat A|1\rangle=\mathrm{Tr}(\hat A).
\end{aligned}
$$

## フェルミオン場の経路積分

$\hat H=\omega\hat a^\dagger\hat a$ の形のハミルトニアンに対して、

$$
\mathcal Z=\mathrm{Tr}\,e^{-\beta\hat H}=\int d\eta^*d\eta\,\exp(-\eta^*\eta)\,\langle-\eta|e^{-\beta\hat H}|\eta\rangle .
$$

ボソンの場合には $[0,\beta]$ に $(n+1)$ 個の区間を挿入した；これに対応して、フェルミオンの場合には完全性関係を挿入する

$$
\int d\eta_i^*d\eta_i\,\exp(-\eta_i^*\eta_i)\,|\eta_i\rangle\langle\eta_i|=1 .
$$

以下で $\langle\eta_i|e^{-\varepsilon\hat H(\hat a^\dagger,\hat a)}|\eta_{i-1}\rangle$ の形の項を計算する：

$$
\begin{aligned}
\langle\eta_i|e^{-\varepsilon\hat H(\hat a^\dagger,\hat a)}|\eta_{i-1}\rangle
&\simeq\langle\eta_i|1-\varepsilon\hat H(\hat a^\dagger,\hat a)|\eta_{i-1}\rangle\\
&=\exp(\eta_i^*\eta_{i-1})\big[1-\varepsilon H(\eta_i^*,\eta_{i-1})\big]\\
&\simeq\exp\big(\eta_i^*\eta_{i-1}-\varepsilon H(\eta_i^*,\eta_{i-1})\big).
\end{aligned}
$$

このとき分配関数は

$$
\mathcal Z=\int d\eta^*d\eta\prod_{i=1}^nd\eta_i^*d\eta_i\,e^{-S(\eta_i^*,\eta_i)},
$$

$$
\begin{aligned}
S(\eta_i^*,\eta_i)={}&\eta^*(\eta_n+\eta)+\eta_n^*(\eta_n-\eta_{n-1})+\cdots+\eta_1^*(\eta_1-\eta)\\
&+\varepsilon H(-\eta^*,\eta_n)+\varepsilon H(\eta_n^*,\eta_{n-1})+\cdots+\varepsilon H(\eta_1^*,\eta).
\end{aligned}
$$

反周期境界条件 $\eta_0=\eta$、$\eta_{n+1}=-\eta$ を導入すると

$$
S(\eta_i^*,\eta_i)=\sum_{i=1}^{n+1}\eta_i^*(\eta_i-\eta_{i-1})+\varepsilon\sum_{i=1}^{n+1}H(\eta_i^*,\eta_{i-1}).
$$

$n\to\infty$、$\varepsilon\to0$ の連続極限をとる：

> **【フェルミオンの虚時間経路積分】**
> 
> $$\mathcal Z=\int_{\text{anti-PBC}}\mathcal D\eta^*\mathcal D\eta\,\exp\Big\{\int_0^\beta d\tau\big[-\eta^*\partial_\tau\eta-H(\eta^*,\eta)\big]\Big\},$$
>
> anti-PBC は、和をとる経路において $\eta(0)=-\eta(\beta)$、$\eta^*(0)=-\eta^*(\beta)$ であることを要請する。
>

## 0次元から3次元への一般化：QFT の経路積分

Dirac 場では各 $\vec x$ 添字がそれぞれ一つのフェルミオンモードに対応するので、Dirac 場の分配関数は

$$
\mathcal Z_0=\int_{\text{anti-PBC}}\mathcal D\bar\psi\,\mathcal D\psi\,\exp\Big\{\int_X\bar\psi(i\not\partial+\mu\gamma^0-m)\psi\Big\},
$$

この汎関数積分は、anti-PBC を満たす Grassmann 関数 $\psi(\tau,\vec x)$ と $\bar\psi(\tau,\vec x)$ のすべてにわたる：

$$
\psi(0,\vec x)=-\psi(\beta,\vec x),\qquad \bar\psi(0,\vec x)=-\bar\psi(\beta,\vec x).
$$

## フェルミオンの松原モード（Fermionic Matsubara Mode）

anti-PBC に対しては、対応する Fourier 変換を用いる

$$
\begin{aligned}
\psi(\tau,\vec x)&=\frac{1}{\sqrt V}\sum_{n=-\infty}^{+\infty}\sum_{\vec k}e^{i\omega_n\tau+i\vec k\cdot\vec x}\,\tilde\psi(\omega_n,\vec k),\\
\bar\psi(\tau,\vec x)&=\frac{1}{\sqrt V}\sum_{n=-\infty}^{+\infty}\sum_{\vec k}e^{-i\omega_n\tau-i\vec k\cdot\vec x}\,\tilde{\bar\psi}(\omega_n,\vec k),
\end{aligned}
\qquad\text{anti-PBC（}\tau\text{ 軸上）は松原周波数に現れる}
$$

対応する略記：

$$
\psi(X)=\frac{1}{\sqrt V}\sum_Ke^{-iK\cdot X}\psi_K,\qquad \bar\psi(X)=\frac{1}{\sqrt V}\sum_Ke^{iK\cdot X}\bar\psi_K .
$$

$1/\sqrt V$ によって $\psi_K,\bar\psi_K$ は無次元になる：

$$
[\mathcal L_0]=\mathrm{MeV}^4,\qquad [\bar\psi]=[\psi]=\mathrm{MeV}^{3/2}.
$$

$$
\text{anti-PBC}\ \Rightarrow\ \omega_n=(2n+1)\pi/\beta=(2n+1)\pi T,\quad n\in\mathbb Z\qquad\text{（フェルミオンの松原モード）}
$$

## 自由 Dirac 場の分配関数

$$
\mathcal Z_0=\int_{\text{anti-PBC}}\mathcal D\bar\psi\,\mathcal D\psi\,\exp\Big[\int_X\bar\psi(i\not\partial+\mu\gamma^0-m)\psi\Big].
$$

指数部分：

$$
\begin{aligned}
\int_X\bar\psi(i\not\partial+\mu\gamma^0-m)\psi
&=\frac1V\sum_{K,Q}\bar\psi_K(\not Q+\mu\gamma^0-m)\psi_Q\int_Xe^{i(K-Q)\cdot X}\\
&=\frac1V\sum_{K,Q}\bar\psi_K(\not Q+\mu\gamma^0-m)\psi_Q\,\frac VT\delta^{(4)}_{K,Q}\\
&=-\sum_{K,Q}\bar\psi_KD_{K,Q}\psi_Q ,
\end{aligned}
$$

ここではフェルミオンの松原周波数についての完全性・規格化関係を用いた；最後のステップで周波数どうしの二次形式として書いたのは、二次の指数をもつ Grassmann 積分のほうが扱い慣れているからである。ここで

$$
D_{K,Q}\equiv\frac{S_0^{-1}(K)}{T}\delta^{(4)}_{K,Q},\qquad S_0^{-1}(K)\equiv m-\not K-\mu\gamma^0 ,
$$

$S_0^{-1}(K)$：周波数空間における自由 Dirac 場の熱的伝播関数の逆。

したがって Grassmann 積分を用いて

$$
\mathcal Z_0=\int\prod_Kd\bar\psi_Kd\psi_K\,\exp\Big(-\sum_{K,Q}\bar\psi_KD_{K,Q}\psi_Q\Big)
=\det_{K,4\times4}D=\prod_K\det_{4\times4}\Big[\frac{S_0^{-1}(K)}{T}\Big].
$$

Dirac の内部空間での行列式の計算：

$$
\det_{2N\times2N}\begin{pmatrix}A&B\\C&D\end{pmatrix}=\det_{N\times N}(AD-BD^{-1}CD),
$$

したがって

$$
\begin{aligned}
\det_{4\times4}\Big(\frac{S_0^{-1}(K)}{T}\Big)&=\det_{4\times4}\Big(\frac{m-\not K-\mu\gamma^0}{T}\Big)\\
&=\det_{4\times4}\begin{pmatrix}\dfrac{m-k_0-\mu}{T}I_2&\dfrac1T\vec k\cdot\vec\sigma\\[2mm]-\dfrac1T\vec k\cdot\vec\sigma&\dfrac{m+k_0+\mu}{T}I_2\end{pmatrix}
\qquad\text{}\gamma_\mu\text{ の具体的な表示を用いる}\\
&=\det_{2\times2}\Big[\frac{m^2-(k_0+\mu)^2}{T^2}I_2+\frac{1}{T^2}(\vec k\cdot\vec\sigma)^2\Big].
\end{aligned}
$$

$(\vec k\cdot\vec\sigma)^2=\vec k^2I_2$ を用いると

$$
\det_{4\times4}\Big[\frac{S_0^{-1}(K)}{T}\Big]=\Big[\frac{m^2-(k_0+\mu)^2+\vec k^2}{T^2}\Big]^2=\Big(\frac{E_{\vec k}^2-(k_0+\mu)^2}{T^2}\Big)^2,
$$

$$
\mathcal Z_0=\prod_K\Big[\frac{E_{\vec k}^2-(k_0+\mu)^2}{T^2}\Big]^2 .
$$

## $\ln\mathcal Z_0$ 中の松原和

まず $K$ と $-K$ の項の積を求める<strong>（$\pm\mu$ の（反）粒子の形に整理する）</strong>：

$$
\begin{aligned}
&\big[E_{\vec k}^2-(k_0+\mu)^2\big]\big[E_{\vec k}^2-(-k_0+\mu)^2\big]\\
&=\big[E_{\vec k}^2-(k_0+\mu)^2\big]\big[E_{\vec k}^2-(k_0-\mu)^2\big]\\
&=(E_{\vec k}^2-\mu^2-k_0^2)^2-4\mu^2k_0^2\qquad\text{}k_0=i\omega_n\text{}\\
&=(E_{\vec k}^2-\mu^2+\omega_n^2)^2+4\mu^2\omega_n^2\\
&=\omega_n^4+\omega_n^2\big[(E_{\vec k}-\mu)^2+(E_{\vec k}+\mu)^2\big]+(E_{\vec k}-\mu)^2(E_{\vec k}+\mu)^2\\
&=\big[\omega_n^2+(E_{\vec k}-\mu)^2\big]\big[\omega_n^2+(E_{\vec k}+\mu)^2\big].
\end{aligned}
$$

この結果は $\mu\to-\mu$ の変換のもとで不変である。

$$
\begin{aligned}
\mathcal Z_0&=\prod_{(K,-K)}\Big[\frac{\omega_n^2+(E_{\vec k}-\mu)^2}{T^2}\Big]^2\Big[\frac{\omega_n^2+(E_{\vec k}+\mu)^2}{T^2}\Big]^2
=\prod_K\Big[\frac{\omega_n^2+(E_{\vec k}-\mu)^2}{T^2}\Big]\Big[\frac{\omega_n^2+(E_{\vec k}+\mu)^2}{T^2}\Big],\\
\ln\mathcal Z_0&=\sum_K\Big\{\ln\Big[\frac{\omega_n^2+(E_{\vec k}-\mu)^2}{T^2}\Big]+\ln\Big[\frac{\omega_n^2+(E_{\vec k}+\mu)^2}{T^2}\Big]\Big\}.
\end{aligned}
$$

これはボソン場（Bosonic field）の場合と似ているが、いくつか違いもある：

1.  **符号（ボソンでは「$-$」）；**

2.  **追加の因子「2」（ボソンでは $\frac12$、スピン $\frac12$ では $2\times\frac12$）；**

3.  **$K$ 中の $k_0=i\omega_n=i(2n+1)\pi T$ にはフェルミオンの松原周波数をとる。**

## 松原和（最後に解析的に簡単化できる部分）

$$
\begin{aligned}
\ln\frac{\omega_n^2+(E_{\vec k}\mp\mu)^2}{T^2}&=\ln\Big[(2n+1)^2\pi^2+\Big(\frac{E_{\vec k}\mp\mu}{T}\Big)^2\Big]\\
&=2\int_1^{(E_{\vec k}\mp\mu)/T}dx\,\frac{x}{(2n+1)^2\pi^2+x^2}+\ln\big[(2n+1)^2\pi^2+1\big],
\end{aligned}
$$

最後の項は $\sum_n$ をとると熱力学と無関係な発散項になる；第1項は次の和に対応する

$$
\sum_{n=-\infty}^{+\infty}\frac{1}{(2n+1)^2\pi^2+x^2}.
$$

<strong>方法1：和 $\sum$ の解析的な表式を直接書き下す。</strong>次の式

$$
\sum_{n=1}^{\infty}\frac{1}{(2n-1)^2+x^2}=\frac{\pi}{4x}\tanh\frac{\pi x}{2}
$$

より

$$
\sum_{n=-\infty}^{+\infty}\frac{1}{(2n+1)^2\pi^2+x^2}=\frac1x\Big(\frac12-\frac{1}{e^x+1}\Big)\qquad\text{フェルミオン的！}
$$

**方法2：留数定理**（講義資料を参照）。

したがって

$$
\begin{aligned}
\sum_n\ln\frac{\omega_n^2+(E_{\vec k}\mp\mu)^2}{T^2}&=\int_1^{(E_{\vec k}\mp\mu)/T}dx\Big(1-\frac{2}{e^x+1}\Big)+C\\
&=\frac{E_{\vec k}\mp\mu}{T}+2\ln\big(1+e^{-(E_{\vec k}\mp\mu)/T}\big)+C'.
\end{aligned}
$$

したがってグランドポテンシャル $\Omega_0=-T\ln\mathcal Z_0$ は：

$$
\Omega_0=-2V\int\frac{d^3\vec k}{(2\pi)^3}\Big[E_{\vec k}+T\ln\big(1+e^{-(E_{\vec k}-\mu)/T}\big)+T\ln\big(1+e^{-(E_{\vec k}+\mu)/T}\big)\Big].
$$

対応する正味の電荷密度（net charge density）：

$$
n_0=-\frac1V\frac{\partial\Omega_0}{\partial\mu}\Big|_{T,V}=\underbrace{2}_{\text{{スピン縮退度}}}\int\frac{d^3\vec k}{(2\pi)^3}
\Big[\underbrace{\frac{1}{e^{(E_{\vec k}-\mu)/T}+1}}_{\text{}+\mu\text{ をもつ粒子}}-\underbrace{\frac{1}{e^{(E_{\vec k}+\mu)/T}+1}}_{\text{}-\mu\text{ をもつ反粒子}}\Big].
$$

$T\ll m$、$n_0\ll m^3$ のとき、非相対論的極限（non-relativistic limit）$\mu_{\text{NR}}=\mu-m$ に戻る。

## 2.6　ベクトル場（Vector Field, Spin-1）

- 質量のないスピン1場（massless spin-1 field）$\Rightarrow$ 電磁場（EM field）；

- 質量のあるスピン1場（massive spin-1 field）$\Rightarrow$ 電弱理論（electroweak theory；$W$、$Z$ ボソン）とハドロンの現象論的模型（ベクトル中間子）。

ラグランジアン密度（場は $V^\mu$ 場）：

$$
\mathcal L_0=\underbrace{-\frac14F_{\mu\nu}F^{\mu\nu}}_{\text{ゲージ不変性あり}}+\underbrace{\frac12m^2V_\mu V^\mu}_{\text{質量があるとゲージ不変性なし}},
$$

場の強さテンソル $F^{\mu\nu}\equiv\partial^\mu V^\nu-\partial^\nu V^\mu$。次を用いると

$$
\frac{\partial\mathcal L_0}{\partial(\partial_\mu V_\nu)}=-F^{\mu\nu},
$$

対応する場の運動方程式は Euler–Lagrange 方程式

$$
\partial_\mu\frac{\partial\mathcal L_0}{\partial(\partial_\mu V_\nu)}=\frac{\partial\mathcal L_0}{\partial V_\nu}
\ \Rightarrow\ \partial_\mu F^{\mu\nu}+m^2V^\nu=0 .
$$

$m=0$ のときは電磁気学の Maxwell 方程式になる。 さらに $F^{\mu\nu}=\partial^\mu V^\nu-\partial^\nu V^\mu$ を用いて展開すると、運動方程式（EOM）は

$$
\partial_\mu(\partial^\mu V^\nu-\partial^\nu V^\mu)+m^2V^\nu=0\ \Rightarrow\ (\square+m^2)V^\nu-\partial^\nu(\partial_\mu V^\mu)=0 .
$$

## 共役場（conjugated field）

$\dot X\equiv\partial_0X$ と定義する。

$$
\Pi_\mu\equiv(\Pi_0,\vec\Pi)\equiv\frac{\partial\mathcal L_0}{\partial\dot V^\mu}=-F_{0\mu}=\big(0,\{-\dot V_i+\partial_iV_0\}_{i=1,2,3}\big),
$$

したがって

$$
\Pi_0=0,\qquad \vec\Pi=-\nabla V^0-\dot{\vec V}.
$$

$\Pi_0=0$ は **$V^0$ が独立な自由度ではない**（ゲージ自由度）ことを示す $\Rightarrow$ 質量のあるベクトル場は3つの自由度をもち、$+1,0,-1$ の3つのスピン／偏極に対応し、$\vec V$ でパラメータ化される（4元ベクトル $V^\mu$ の空間成分）。

## $V^\mu$ 場の $V^0$ 成分

運動方程式 $\partial_\mu F^{\mu\nu}+m^2V^\nu=0$ より：

$$
\partial_\nu\partial_\mu F^{\mu\nu}+m^2\partial_\nu V^\nu=0,\qquad\text{}F^{\mu\nu}=-F^{\nu\mu}\text{ より }m^2\partial_\mu V^\mu=0 .
$$

この条件を使って $V^0$ を消去することもできるが、$\partial_\mu V^\mu=\partial_tV^0+\nabla\cdot\vec V=0$ から $V^0$ を求めるには時間について積分する必要がある $\Rightarrow$ 非局所的な表式（non-local expression）になる。

運動方程式の0成分を使えば解決できる：

$$
m^2V^0=-\partial_\mu F^{\mu0}=-\partial_iF^{i0}=-\partial_iF_{0i}=-\nabla\cdot\vec\Pi,
$$

したがって

$$
V^0=-\frac{1}{m^2}\nabla\cdot\vec\Pi .
$$

ハミルトン形式（Hamiltonian formalism）では、$\vec\Pi$ の3成分と $\vec V$ の3成分が独立な成分である。$V^0=-\frac{1}{m^2}\nabla\cdot\vec\Pi$ とおけば、$V^0$ は $\vec\Pi$ の3つの独立な成分によって決まり、**独立な場の成分だけで記述される場の理論が得られる**。

## ハミルトニアン密度（Hamiltonian Density）

電磁気学と同様に、$-\frac14F^{\mu\nu}F_{\mu\nu}=\frac12(\vec E^2-\vec B^2)$ と書く。ここで

$$
\vec E=-\nabla V^0-\dot{\vec V}\equiv\vec\Pi,\qquad B^i=-\frac12\varepsilon^{ijk}F^{jk}.
$$

したがって（使える独立成分で表すと）

$$
\begin{aligned}
\mathcal H_0&=\big(\Pi_\mu\dot V^\mu-\mathcal L_0\big)\Big|_{\dot{\vec V}=-\vec\Pi-\nabla V^0,\ V^0=-\nabla\cdot\vec\Pi/m^2}\\
&=\big(-\vec\Pi\cdot\dot{\vec V}-\mathcal L_0\big)\Big|_{\dot{\vec V}=-\vec\Pi-\nabla V^0,\ V^0=-\nabla\cdot\vec\Pi/m^2}\\
&=\vec\Pi^2-\frac{1}{m^2}\vec\Pi\cdot\nabla(\nabla\cdot\vec\Pi)-\frac12(\vec\Pi^2-\vec B^2)-\frac{m^2}{2}\Big[\frac{1}{m^4}(\nabla\cdot\vec\Pi)^2-\vec V^2\Big].
\end{aligned}
$$

**第2項を書き直す：**

$$
-\frac{1}{m^2}\vec\Pi\cdot\nabla(\nabla\cdot\vec\Pi)=-\frac{1}{m^2}\underbrace{\nabla\cdot(\vec\Pi\,\nabla\cdot\vec\Pi)}_{\text{表面項}}+\frac{1}{m^2}(\nabla\cdot\vec\Pi)^2 ,
$$

表面項（surface term）は積分すると 0 になるので、**削除する**。したがって

$$
\mathcal H_0=\frac12\Big[\vec\Pi^2+\frac{1}{m^2}(\nabla\cdot\vec\Pi)^2+\vec B^2+m^2\vec V^2\Big].
$$

## 虚時間経路積分

中性ベクトル場（neutral vector field）には保存荷がないので、化学ポテンシャル $\mu$ を導入できない。 虚時間経路積分（Imaginary-Time Path Integral）で $\mathcal Z_0=\mathrm{Tr}\,e^{-\beta\hat H_0}$ を計算する：

$$
\mathcal Z_0=\mathcal R\int_{\text{PBC}}\mathcal D\vec\Pi\,\mathcal D\vec V\,\exp\Big(\int_X\big(-\vec\Pi\cdot\dot{\vec V}-\mathcal H_0\big)\Big).
$$

同様に Fourier 変換を用いて計算する：

$$
\vec V(X)=\frac{1}{\sqrt{TV}}\sum_Ke^{-iK\cdot X}\vec V_K,\qquad \vec\Pi(X)=\sqrt{\frac TV}\sum_Ke^{-iK\cdot X}\vec\Pi_K .
$$

次を用いて

$$
\vec B^2=\frac14\epsilon^{nij}\epsilon^{nlm}F^{ij}F^{lm}=\frac12F^{ij}F^{ij}=(\partial^iV^j-\partial^jV^i)\partial^iV^j
$$

指数の中の積分を計算する：

$$
\begin{aligned}
\int_X\big(-\vec\Pi\cdot\dot{\vec V}-\mathcal H_0\big)=\sum_{K,Q}\Big[&-\frac1V\vec\Pi_K\underbrace{(-iq_0)}_{\text{{時間微分から}}}\cdot\vec V_Q-\frac{T}{2V}\vec\Pi_K\cdot\vec\Pi_Q
+\frac{T}{2m^2V}\vec\Pi_K\cdot\vec k\vec q\cdot\vec\Pi_Q\\
&-\frac{m^2}{2TV}\vec V_K\cdot\vec V_Q+\frac{1}{2TV}(k^iV_K^j-k^jV_K^i)q^iV_Q^j\Big]\frac VT\delta^{(4)}_{K,-Q}
\end{aligned}
$$

**よりコンパクトに書くと：**

$$
=-\frac12\sum_K\Big[\vec\Pi_K\cdot\overleftrightarrow M(\vec k)\cdot\vec\Pi_{-K}+2i\frac{k_0}{T}\vec\Pi_K\cdot\vec V_{-K}+\vec V_K\cdot\overleftrightarrow N^{-1}(\vec k)\cdot\vec V_{-K}\Big],
$$

$$
\overleftrightarrow M(\vec k)\equiv I_3+\frac{\vec k\vec k}{m^2},\qquad \overleftrightarrow N^{-1}(\vec k)\equiv\frac{E_{\vec k}^2}{T^2}I_3-\frac{\vec k\vec k}{T^2}
$$

（これは $m^2\neq0$ のとき、すなわち質量のあるベクトル場で成り立つ！）

$\vec\Pi$ 場をシフトして、$\vec\Pi$ 場の Gaussian 積分を**先に積分してしまえる**ようにする（平方完成；熱力学と無関係な定数が得られる）：

$$
\begin{aligned}
\vec\Pi_K\to\vec\Pi_K'&=\vec\Pi_K-i\frac{k_0}{T}\overleftrightarrow M^{-1}(\vec k)\cdot\vec V_K\\
&=\vec\Pi_K-i\frac{k_0}{T}\vec V_K\cdot\overleftrightarrow M^{-1}(\vec k).
\end{aligned}
$$

したがって

$$
\text{指数部分}=-\frac12\sum_K\Big\{\vec\Pi_K'\cdot\overleftrightarrow M(\vec k)\cdot\vec\Pi_{-K}'+\vec V_K\cdot\Big[\overleftrightarrow N^{-1}(\vec k)-\frac{k_0^2}{T^2}\overleftrightarrow M^{-1}(\vec k)\Big]\cdot\vec V_{-K}\Big\}.
$$

同様に積分変数を変換し、$\mathcal D\vec\Pi\,\mathcal D\vec V$ の場の積分を独立な Fourier モードについての積分に変える。 すべての Fourier モードが独立なわけではない。**ベクトル場は実数である $\Rightarrow$** したがって $\vec\Pi_0$、$\vec V_0$ は実数値であり、かつ

$$
\mathrm{Re}\,\vec\Pi_K'=\mathrm{Re}\,\vec\Pi_{-K}',\quad \mathrm{Im}\,\vec\Pi_K'=-\mathrm{Im}\,\vec\Pi_{-K}',\qquad
\mathrm{Re}\,\vec V_K'=\mathrm{Re}\,\vec V_{-K}',\quad \mathrm{Im}\,\vec V_K'=-\mathrm{Im}\,\vec V_{-K}',
$$

「$'$」付きのものはシフト後の場を表す。

$$
\text{指数部分}=-\frac12\sum_K\Big\{\underbrace{\vec\Pi_K'\cdot\overleftrightarrow M(\vec k)\cdot\vec\Pi_{-K}'}+\underbrace{\vec V_K\cdot\Big[\overleftrightarrow N^{-1}(\vec k)-\frac{k_0^2}{T^2}\overleftrightarrow M^{-1}(\vec k)\Big]\cdot\vec V_{-K}}\Big\},
$$

いずれも独立な成分で表すと：

$$
\begin{aligned}
\vec\Pi_K'\cdot\overleftrightarrow M(\vec k)\cdot\vec\Pi_{-K}'&=\mathrm{Re}\,\vec\Pi_K'\cdot\overleftrightarrow M\cdot\mathrm{Re}\,\vec\Pi_K'+\mathrm{Im}\,\vec\Pi_K'\cdot\overleftrightarrow M\cdot\mathrm{Im}\,\vec\Pi_K',\\
\vec V_K\cdot\Big[\overleftrightarrow N^{-1}(\vec k)-\frac{k_0^2}{T^2}\overleftrightarrow M^{-1}(\vec k)\Big]\cdot\vec V_{-K}
&=\mathrm{Re}\,\vec V_K\cdot\Big[\overleftrightarrow N^{-1}-\frac{k_0^2}{T^2}\overleftrightarrow M^{-1}\Big]\cdot\mathrm{Re}\,\vec V_K\\
&\quad+\mathrm{Im}\,\vec V_K\cdot\Big[\overleftrightarrow N^{-1}-\frac{k_0^2}{T^2}\overleftrightarrow M^{-1}\Big]\cdot\mathrm{Im}\,\vec V_K .
\end{aligned}
$$

そして分配関数は（無関係な定数を除いて）

$$
\begin{aligned}
\mathcal Z_0={}&\int d\vec\Pi_0\,d\vec V_0\,\exp\Big[-\frac12\vec\Pi_0\cdot\overleftrightarrow M(0)\cdot\vec\Pi_0-\frac12\vec V_0\cdot\overleftrightarrow N^{-1}\cdot\vec V_0\Big]\\
&\times\prod_{K>0}\int d\,\mathrm{Re}\,\vec\Pi_K\,\exp\big[-\mathrm{Re}\,\vec\Pi_K\cdot\overleftrightarrow M(\vec k)\cdot\mathrm{Re}\,\vec\Pi_K\big]\\
&\times\prod_{K>0}\int d\,\mathrm{Im}\,\vec\Pi_K\,\exp\big[-\mathrm{Im}\,\vec\Pi_K\cdot\overleftrightarrow M(\vec k)\cdot\mathrm{Im}\,\vec\Pi_K\big]\\
&\times\prod_{K>0}\int d\,\mathrm{Re}\,\vec V_K\,\exp\Big\{-\mathrm{Re}\,\vec V_K\cdot\Big[\overleftrightarrow N^{-1}(\vec k)-\frac{k_0^2}{T^2}\overleftrightarrow M^{-1}(\vec k)\Big]\cdot\mathrm{Re}\,\vec V_K\Big\}\\
&\times\prod_{K>0}\int d\,\mathrm{Im}\,\vec V_K\,\exp\Big\{-\mathrm{Im}\,\vec V_K\cdot\Big[\overleftrightarrow N^{-1}(\vec k)-\frac{k_0^2}{T^2}\overleftrightarrow M^{-1}(\vec k)\Big]\cdot\mathrm{Im}\,\vec V_K\Big\}.
\end{aligned}
$$

Gaussian 積分を実行する：

$$
\begin{aligned}
\mathcal Z_0&=\Big\{\det_{3\times3}\big[\overleftrightarrow M(0)\cdot\overleftrightarrow N^{-1}(0)\big]\Big\}^{-1/2}
\times\prod_{K>0}\Big\{\det_{3\times3}\Big[\overleftrightarrow M(\vec k)\cdot\Big(\overleftrightarrow N^{-1}(\vec k)-\frac{k_0^2}{T^2}\overleftrightarrow M^{-1}(\vec k)\Big)\Big]\Big\}^{-1}\\
&=\prod_K\Big\{\det_{3\times3}\Big[\overleftrightarrow M(\vec k)\cdot\Big(\overleftrightarrow N^{-1}(\vec k)-\frac{k_0^2}{T^2}\overleftrightarrow M^{-1}(\vec k)\Big)\Big]\Big\}^{-1/2}
\end{aligned}
$$

**（$K>0$ と $K<0$ の部分の積分結果は同じなので、2倍に分けて考えてよい。）**

$$
\begin{aligned}
&\overleftrightarrow M(\vec k)\cdot\Big(\overleftrightarrow N^{-1}(\vec k)-\frac{k_0^2}{T^2}\overleftrightarrow M^{-1}(\vec k)\Big),\qquad
\overleftrightarrow M(\vec k)\equiv I_3+\frac{\vec k\vec k}{m^2},\quad \overleftrightarrow N^{-1}(\vec k)\equiv\frac{E_{\vec k}^2}{T^2}I_3-\frac{\vec k\vec k}{T^2}\\
&=\Big[\Big(I_3+\frac{\vec k\vec k}{m^2}\Big)\cdot\Big(\frac{E_{\vec k}^2}{T^2}I_3-\frac{\vec k\vec k}{T^2}\Big)\Big]-\frac{k_0^2}{T^2}\underbrace{I_3}_{\text{}\overleftrightarrow M\cdot\overleftrightarrow M^{-1}\text{}}\\
&=\frac{E_{\vec k}^2}{T^2}I_3+\underbrace{\frac{E_{\vec k}^2}{T^2}\frac{\vec k\vec k}{m^2}-\frac{\vec k\vec k}{m^2}\frac{\vec k^2}{T^2}-\frac{\vec k\vec k}{T^2}}_{\text{}=\frac{\vec k\vec k}{m^2T^2}(E_{\vec k}^2-\vec k^2-m^2)=0\text{}}-\frac{k_0^2}{T^2}I_3
=\frac{E_{\vec k}^2-k_0^2}{T^2}I_3 .
\end{aligned}
$$

したがって

> **【質量のあるベクトル場（Massive vector field）】**
> 
> $$\mathcal Z_0=\prod_K\Big(\frac{\omega_n^2+E_{\vec k}^2}{T^2}\Big)^{-3/2},\qquad \ln\mathcal Z_0=-\frac32\sum_K\ln\frac{\omega_n^2+E_{\vec k}^2}{T^2},$$
> 
> $$p_0=-\underbrace{3}_{\text{スピン縮退度 3}}\int\frac{d^3\vec k}{(2\pi)^3}\Big[\frac{E_{\vec k}}{2}+T\ln\big(1-e^{-E_{\vec k}/T}\big)\Big].$$
>

**ここで $\omega_n=2\pi nT$ はボソンの松原周波数である；スカラー場の結果との類推から、圧力 $p_0$ が得られる。**

## 補足（Remarks）

- ここでは単純にスピン縮退因子 3 を持ち込んだわけではない。共役場についての積分は、以前のスカラー場のように無関係な定数を与えるのではなく、$\overleftrightarrow M(\vec k)$ の行列式を与えることがわかる。**それを $V$ 場の結果と組み合わせて初めて、正しい結果が得られる。**

- $m\to0$ としても光子気体の結果は得られない。$m=0$ のとき系はゲージ不変性をもつので、改めて注意深く計算する必要があり、スピン縮退度 2 が得られる。

- **質量のあるベクトル場を計算するもう一つの方法は、** Stueckelberg ラグランジアンを考えることである：

$$
\mathcal L_0=-\frac14F_{\mu\nu}F^{\mu\nu}+\frac12m^2V_\mu V^\mu-\frac\lambda2(\partial_\mu V^\mu)^2,
$$

これは電磁気学のゲージ固定項（gauge-fixing term）と同じ形であり、したがって $\Pi_\mu$、$V^\mu$ の4成分すべてが自由度をもつ。対応する結果は

$$
\ln\mathcal Z_0=-\frac32\sum_K\ln\frac{\omega_n^2+E_{\vec k}^2}{T^2}-\frac12\sum_K\ln\frac{\omega_n^2+E_{\vec k,\lambda}^2}{T^2}, \qquad
    E_{\vec k,\lambda}=\sqrt{\vec k^2+m^2/\lambda},
$$

$\lambda\to0$ のとき、導入されたボソンの質量は非常に重くなり、その影響は無視できる。

## 電磁場（EM Field）

$$
\mathcal L_0=-\frac14F_{\mu\nu}F^{\mu\nu},\qquad F^{\mu\nu}\equiv\partial^\mu A^\nu-\partial^\nu A^\mu ,
$$

ここで $A$ は $m=0$ のときの $V$ であり、電磁気学では $A$ を使うのが慣例である。対応する場の Euler–Lagrange 方程式は

$$
\partial_\mu\frac{\partial\mathcal L_0}{\partial(\partial_\mu A_\nu)}=\frac{\partial\mathcal L_0}{\partial A_\nu}\ \Rightarrow\ \partial_\mu F^{\mu\nu}=0\qquad\text{{これが Maxwell 方程式}}
$$

**正準共役場（canonically conjugated field）：**

$$
\Pi_\mu\equiv(\Pi_0,-\vec\Pi)\equiv\frac{\partial\mathcal L_0}{\partial\dot A^\mu}=-F_{0\mu}=(0,-\vec E),
$$

したがって $\Pi_0=0$、$\vec\Pi=\vec E$。

$$
\Pi_0=0\ \Rightarrow\ A^0\text{ は独立な物理量ではない}\ \Rightarrow\ \vec A\text{ の一成分も独立であってはならない}\ \Rightarrow\ \text{独立な自由度は 2}
$$

これは電磁場の2つの独立な偏極方向に対応する；縦波の自由度（longitudinal d.o.f.）はゲージ不変性によって消える。

**ゲージ不変性（Gauge Invariance）：**$\mathcal L_0$ は局所 $U(1)$ 変換（local transformation）のもとで不変である：

$$
A^\mu(X)\to A'^\mu(X)=A^\mu(X)+\partial^\mu\Lambda(X),
$$

したがって $\Lambda(X)$ を **$A'^3(X)=0$** となるように選べる（**軸性ゲージ**（axial gauge））。 **これは実現可能である。$A^3(X)$ が与えられたとき、$\partial^3\Lambda(X)=-\partial_3\Lambda(X)=-A^3(X)$ を満たすものを探せばよい：**

$$
\Lambda(t,x,y,z)=\int_{z_0}^zdz'\,A^3(t,x,y,z')+F(t,x,y).
$$

以下では $A^\mu(X)$ はあらかじめ軸性ゲージ（Axial Gauge）を満たしていると仮定する。 正準共役場：

$$
\Pi_i=-\Pi^i=-E^i=\partial_iA_0-\partial_0A_i=\partial_iA^0+\dot A^i,\qquad i=1,2 .
$$

**したがって Maxwell 方程式 $\partial_\mu F^{\mu\nu}=0$ を用いて、$A^0$ と $\Pi_3=-E^3$ の物理的な自由度を消去できる：**

$$
\nu=0\ \Rightarrow\ \partial_\mu F^{\mu0}=\partial_iF^{i0}=\nabla\cdot\vec E=0\qquad\text{（Gauss の法則）}
$$

$$
\partial_3E^3=-\partial_1E^1-\partial_2E^2=\partial_1\Pi_1+\partial_2\Pi_2 .
$$

したがって

$$
\begin{aligned}
E^3(t,x,y,z)&=\int_{z_0}^zdz'\big[\partial_1\Pi_1(t,x,y,z')+\partial_2\Pi_2(t,x,y,z')\big]+C_E(t,x,y)\\
&\equiv E_3[\Pi_1,\Pi_2],
\end{aligned}
$$

したがって $E^3$ は $\Pi_1,\Pi_2$ 場によって定義される汎関数である。

$$
E^3=\partial^3A^0-\partial^0A^3=-\partial_3A^0-\underbrace{\partial_0A^3}_{\text{軸性ゲージ}}=-\partial_3A^0 .
$$

これで $A^0$ 場が決まる：

$$
A^0=-\int_{z_0}^zdz'\,E^3(t,x,y,z')+C_A(t,x,y)=(\text{展開 }E^3)\equiv A^0[\Pi_1,\Pi_2]\qquad\text{これも }\Pi_1,\Pi_2\text{ 場の汎関数}
$$

**上の定数は**

$$
C_E(t,x,y)=E^3(t,x,y,z_0),\qquad C_A(t,x,y)=A^0(t,x,y,z_1)\qquad\text{{これでゲージは完全に固定される}}
$$

ここでこのゲージにおけるハミルトニアンを考える：$\Pi_0=0$、$\dot A^3=0$。したがって

$$
\begin{aligned}
\mathcal H_0&=\Pi_\mu\dot A^\mu-\mathcal L_0
=\sum_{i=1,2}\Pi_i\dot A^i-\mathcal L_0\Big|_{\dot A^i=\Pi_i-\partial_iA^0,\ i=1,2}\\
&=-\sum_{i=1,2}\Pi^i(-\Pi^i-\partial_iA^0)-\frac12(\Pi_1^2+\Pi_2^2+E_3^2-\vec B^2)\\
&=\frac12(\Pi_1^2+\Pi_2^2)-\frac12E_3^2+\frac12\vec B^2+\sum_{i=1,2}\Pi^i\partial_iA^0 .
\end{aligned}
$$

$$
\sum_{i=1,2}\Pi^i\partial_iA^0\ \xrightarrow{\text{部分積分して表面項を落とす}}\ -A^0\sum_{i=1,2}\partial_i\Pi^i=-A^0\nabla\cdot\vec\Pi+A^0\partial_3E^3=A^0\partial_3E^3
$$

（最後のステップでは Gauss の法則 $\nabla\cdot\vec\Pi=0$ を用いた）

$$
A^0\partial_3E^3\longrightarrow-E^3\partial_3A^0=E_3^2 .
$$

したがって

$$
\begin{aligned}
\mathcal H_0&=\frac12(\Pi_1^2+\Pi_2^2)-\frac12E_3^2+\frac12\vec B^2+\sum_{i=1,2}\Pi^i\partial_iA^0\\
&=\frac12(\Pi_1^2+\Pi_2^2)-\frac12E_3^2+\frac12\vec B^2+E_3^2\\
&=\frac12(\vec E^2+\vec B^2).
\end{aligned}
$$

$$
\begin{aligned}
\mathcal Z_0={}&\mathcal R\int\underbrace{\prod_{i=1,2}\mathcal D\Pi_i\,\mathcal DA^i}_{\text{軸性ゲージでは }\Pi_1\,\Pi_2\,A^1\,A^2\text{ のみが物理的自由度をもつ}}\\
&\times\exp\Big\{\int_X\Big[\sum_{i=1,2}\Pi_i\dot A^i-\frac12\big(\Pi_1^2+\Pi_2^2+\underbrace{E_3^2[\Pi_1,\Pi_2]}_{\text{}\Pi_1,\Pi_2\text{ 場の汎関数として表す}}+\vec B^2\big)\Big]\Big\}
\end{aligned}
$$

**これもまたシフトした Gaussian 積分であり、解析的に計算できる。** しかしここで $E_3$ は $\Pi_1\,\Pi_2$ 場の汎関数なので直接は計算できない。そこで次の形の追加の汎関数積分を導入する

$$
1=\int\mathcal D\Pi_3\,\delta\big[\Pi_3+E^3[\Pi_1,\Pi_2]\big].
$$

したがって

$$
\mathcal Z_0=\mathcal R\int\prod_{i=1,2,3}\mathcal D\Pi_i\int\prod_{i=1,2}\mathcal DA^i\,\delta\big[\Pi_3+E^3[\Pi_1,\Pi_2]\big]
\times\exp\Big\{\int_X\Big[\sum_{i=1,2}\Pi_i\dot A^i-\frac12(\vec\Pi^2+\vec B^2)\Big]\Big\}.
$$

しかし $E^3[\Pi_1,\Pi_2]$ の形がまだ残っている。Gauss の法則 $\nabla\cdot\vec\Pi=\nabla\cdot\vec E=0$ を用いて、これを $\nabla\cdot\vec\Pi$ の汎関数デルタ関数に変換する：

$$
\delta[\Pi_3+E^3]=\Big|\det\Big[\frac{\delta(\nabla\cdot\vec\Pi(X))}{\delta\Pi_3(Y)}\Big]\Big|\,\delta[\nabla\cdot\vec\Pi],
$$

$$
\det\Big[\frac{\delta(\nabla\cdot\vec\Pi(X))}{\delta\Pi_3(Y)}\Big]=\det\big[-\partial_3\delta^{(4)}(X-Y)\big]\equiv\det M_{XY} .
$$

$M_{XY}\equiv-\partial_3\delta^{(4)}(X-Y)$ は QFT における **Faddeev–Popov 行列式**（Faddeev–Popov determinant）であり、温度 $T$ に依存する寄与をもたらす。

さらに $A^3$ 場についての汎関数積分を導入する

$$
1=\int\mathcal DA^3\,\delta[A^3],
$$

したがって

$$
\mathcal Z_0=\mathcal R\int\mathcal D\vec\Pi\,\mathcal D\vec A\,\delta[\nabla\cdot\vec\Pi]\,\delta[A^3]\,\det M_{XY}\,
\exp\Big\{\int_X\Big[-\vec\Pi\cdot\dot{\vec A}-\frac12(\vec\Pi^2+\vec B^2)\Big]\Big\}.
$$

さらに $\delta[\nabla\cdot\vec\Pi]$ を汎関数積分として書く：

$$
\begin{aligned}
\delta[\nabla\cdot\vec\Pi]&=\mathcal R'\int\mathcal DA^\tau\,\exp\Big(i\int_XA^\tau\nabla\cdot\vec\Pi\Big)\qquad\text{}A^0=iA^\tau\text{}\\
&=\mathcal R''\int\mathcal DA^0\,\exp\Big(\int_XA^0\nabla\cdot\vec\Pi\Big).
\end{aligned}
$$

部分積分（$A^0\nabla\cdot\vec\Pi\to-\vec\Pi\cdot\nabla A^0$）：

$$
\mathcal Z_0=\mathcal R\int\mathcal D\vec\Pi\,\mathcal DA\,\delta[A^3]\,\det M_{XY}\,
\exp\Big[\int_X-\vec\Pi\cdot(\nabla A^0+\dot{\vec A})-\frac12(\vec\Pi^2+\vec B^2)\Big],\qquad\text{}\mathcal DA=\mathcal DA^0\mathcal D\vec A\text{}
$$

$\vec\Pi'=\vec\Pi+\nabla A^0+\dot{\vec A}$ と置き換えると、積分から Gaussian 積分を取り出せる：

$$
\begin{aligned}
\mathcal Z_0&=\underbrace{\mathcal R\int\mathcal D\vec\Pi'\,\exp\Big(-\frac12\int_X\vec\Pi'^2\Big)}_{\text{定数に吸収}}\times\int\mathcal DA\,\delta[A^3]\,\det M_{XY}\,\exp\Big(\int_X\mathcal L_0\Big)\\
&=\mathcal R'\int\mathcal DA\,\delta[A^3]\,\det M_{XY}\,\exp\Big(\int_X\mathcal L_0\Big),\qquad \mathcal L_0[A]=\frac12(\vec E^2-\vec B^2).
\end{aligned}
$$

以下で黒体放射を計算する。軸性ゲージでは、ラグランジアン密度は

$$
\begin{aligned}
\mathcal L_0\big|_{A^3=0}&=\frac12\Big[(\nabla A^0+\dot{\vec A})^2-(\partial_2A^3-\partial_3A^2)^2-(\partial_1A^3-\partial_3A^1)^2-(\partial_1A^2-\partial_2A^1)^2\Big]\\
&=\frac12\Big[(\nabla A^0)^2+2(\partial_1A^0)\dot A^1+2(\partial_2A^0)\dot A^2+(\dot A^1)^2+(\dot A^2)^2\\
&\qquad\ -(\partial_3A^2)^2-(\partial_3A^1)^2-(\partial_1A^2-\partial_2A^1)^2\Big]
\end{aligned}
$$

$\to$ 部分積分した後、次のように書ける

$$
\mathcal L_0\big|_{A^3=0}=-\frac12\begin{pmatrix}A^0&A^1&A^2\end{pmatrix}
\begin{pmatrix}\Delta&\partial_0\partial_1&\partial_0\partial_2\\ \partial_0\partial_1&\partial_0^2-\partial_2^2-\partial_3^2&\partial_1\partial_2\\ \partial_0\partial_2&\partial_1\partial_2&\partial_0^2-\partial_1^2-\partial_3^2\end{pmatrix}
\begin{pmatrix}A^0\\A^1\\A^2\end{pmatrix}.
$$

Fourier 変換：

$$
A^\mu(X)=\frac{1}{\sqrt{TV}}\sum_Ke^{-iK\cdot X}A^\mu_K,\qquad \mu=\tau,1,2;\qquad \text{$A^0=iA^\tau$、$\partial_0=i\partial_\tau$}
$$

$\mathcal L_0$ の時空積分を Fourier モードで表すと

$$
\begin{aligned}
\int_X\mathcal L_0&=-\frac{1}{2T^2}\sum_K\begin{pmatrix}A^\tau_K&A^1_K&A^2_K\end{pmatrix}
\begin{pmatrix}\vec k^2&\omega_nk_x&\omega_nk_y\\ \omega_nk_x&\omega_n^2+\vec k^2-k_x^2&-k_xk_y\\ \omega_nk_y&-k_xk_y&\omega_n^2+\vec k^2-k_y^2\end{pmatrix}
\begin{pmatrix}A^\tau_{-K}\\A^1_{-K}\\A^2_{-K}\end{pmatrix}\\
&=-\frac12\sum_K\vec A_K^{T}\cdot\frac{\overleftrightarrow B(K)}{T^2}\cdot\vec A_{-K},
\end{aligned}
$$

$$
\overleftrightarrow B(K)\equiv\begin{pmatrix}\vec k^2&\omega_nk_x&\omega_nk_y\\ \omega_nk_x&\omega_n^2+\vec k^2-k_x^2&-k_xk_y\\ \omega_nk_y&-k_xk_y&\omega_n^2+\vec k^2-k_y^2\end{pmatrix},\qquad
\vec A_K=\begin{pmatrix}A^\tau\\A^1\\A^2\end{pmatrix}.
$$

すべての独立なモードについて和をとるとき、ゼロモード $A_0$ と $A_K$（$\vec k=0$ のもの）は除外すべきである。

分配関数（Partition Function）：

$$
\mathcal Z_0=\det M_{XY}\int\prod_{n,\vec k\neq0}d\,\mathrm{Re}\,\vec A_K\,d\,\mathrm{Im}\,\vec A_K\,\exp\Big(-\frac12\sum_K\vec A_K^{T}\cdot\frac{\overleftrightarrow B(K)}{T^2}\cdot\vec A_{-K}\Big),
$$

Gaussian 積分を行うと

$$
\mathcal Z_0=\det M_{XY}\prod_{n,\vec k\neq0}\Big[\det_{3\times3}\frac{\overleftrightarrow B(K)}{T^2}\Big]^{-1/2}.
$$

行列式は

$$
T^6\det_{3\times3}\frac{\overleftrightarrow B(K)}{T^2}=(\omega_n^2+\vec k^2)^2k_z^2,
$$

異方的な項 $k_z^2$ が存在するが、これは Faddeev–Popov 行列式によって打ち消される。

Faddeev–Popov 行列式は Grassmann 場の積分で表すことができる。軸性ゲージでは

$$
\begin{aligned}
\det M_{XY}&=\mathcal R\int\mathcal D\bar\eta\,\mathcal D\eta\,\exp\Big[-\int_{X,Y}\bar\eta(X)M_{XY}\eta(Y)\Big]\\
&=\mathcal R\int\mathcal D\bar\eta\,\mathcal D\eta\,\exp\Big[\int_X\bar\eta(X)\partial_3\eta(X)\Big].
\end{aligned}
$$

$\eta$ 場はスピン 0 で Bose–Einstein 統計に従うので、PBC つきの虚時間経路積分を用いる：

$$
\eta(X)=\frac{1}{\sqrt V}\sum_Ke^{-iK\cdot X}\eta_K,\qquad \bar\eta(X)=\frac{1}{\sqrt V}\sum_Ke^{iK\cdot X}\bar\eta_K .
$$

したがって

$$
\int_X\bar\eta(X)\partial_3\eta(X)=\sum_K\bar\eta_K\frac{ik_z}{T}\eta_K ,
$$

$$
\det M_{XY}=\det_{\vec k\neq0}\Big[\frac{-ik_z}{T}\delta_{K,K'}\Big]=\mathcal R\prod_{\vec k\neq0}\frac{k_z}{T}.
$$

したがって

$$
\mathcal Z_0=\mathcal R\prod_{n,\vec k\neq0}\frac{k_z}{T}\Big(\frac{(\omega_n^2+\vec k^2)^2k_z^2}{T^6}\Big)^{-1/2}=\mathcal R\prod_{n,\vec k\neq0}\Big(\frac{\omega_n^2+\vec k^2}{T^2}\Big)^{-1},
$$

$$
\ln\mathcal Z_0=-\sum_{n,\vec k\neq0}\ln\frac{\omega_n^2+\vec k^2}{T^2}\qquad\text{{ゼロモードのない、スピン縮退度 2 の電磁場の分配関数が得られる}}
$$

以前の松原和の結果を用いると、熱力学極限では $\sum$ が $\int$ になるので、$\vec k\neq0$ の除外条件は無視できる：

$$
p_0=\frac TV\ln\mathcal Z_0=-2\int\frac{d^3\vec k}{(2\pi)^3}\Big[\underbrace{\frac k2}_{\text{真空項}}+T\ln\big(1-e^{-k/T}\big)\Big],\qquad k=|\vec k| .
$$

真空項（vacuum term）を除くと

> **【黒体放射】**
> 
> $$\begin{aligned} p_0&=-2T\int\frac{d^3\vec k}{(2\pi)^3}\ln\big(1-e^{-k/T}\big)=-2\frac{T^4}{2\pi^2}\int_0^\infty dx\,x^2\ln(1-e^{-x})\\ &=2\frac{T^4}{6\pi^2}\int dx\,\frac{x^3}{e^x-1}=\frac{2\pi^2T^4}{90}. \end{aligned}$$
>

これは黒体放射（Black Body Radiation）の結果と一致する！

## 任意のゲージ（Arbitrary Gauge）

軸性ゲージでは

$$
\mathcal Z_0=\mathcal R'\int\mathcal DA\,\det\big[-\partial_3\delta^{(4)}(X-Y)\big]\,\delta[A^3]\,\exp\Big(\int_X\mathcal L_0\Big).
$$

ゲージ変換を行う（ゲージ変換後の $A$ 場を $A_\Lambda$ と書く）：

$$
A^3(X)\to A^3_\Lambda(X)=A^3(X)+\partial^3\Lambda(X),
$$

したがって

$$
\det\big[\partial_3\delta^{(4)}(X-Y)\big]=\det\frac{\delta A^3_\Lambda(X)}{\delta\Lambda(Y)}.
$$

新しいゲージ条件を $G[A]=0$ とする（**$A$ 場について線形とみなす**）：

$$
\delta[A^3]=\delta\big[G[A]\big]\,\det\frac{\delta G[A_\Lambda(X)]}{\delta A^3_\Lambda(Y)},
$$

一方

$$
\det\frac{\delta G[A_\Lambda(X)]}{\delta A^3_\Lambda(Y)}\,\det\frac{\delta A^3_\Lambda(X)}{\delta\Lambda(Y)}=\det\frac{\delta G[A_\Lambda(X)]}{\delta\Lambda(Y)} .
$$

したがって $\mathcal Z_0$ の表式を任意のゲージ条件での表式に書き換えられる：

$$
\mathcal Z_0=\mathcal R''\int\mathcal DA\,\det\Big[\frac{\delta G[A_\Lambda(X)]}{\delta\Lambda(Y)}\Big]\,\delta\big[G[A]\big]\,\exp\Big(\int_X\mathcal L_0\Big).
$$

解釈：$\mathcal Z_0=\int\mathcal DA\,\exp\big(\int_X\mathcal L_0\big)$ において、さまざまなゲージのもとで等価な $A$ は一度だけ数える；これは次を挿入することに相当する

$$
1=\int\mathcal D\Lambda\,\delta\big[G[A_\Lambda]\big]\det\frac{\delta G[A_\Lambda(X)]}{\delta\Lambda(Y)},\qquad A^\mu_\Lambda(X)\equiv A^\mu(X)+\partial^\mu\Lambda(X).
$$

したがって

$$
\mathcal Z_0=\underbrace{\Big(\mathcal R\int\mathcal D\Lambda\Big)}_{\text{無関係な発散定数を与えるだけ}}
\underbrace{\int\mathcal DA\,\det\Big[\frac{\delta G[A(X)]}{\delta\Lambda(Y)}\Big]\,\delta\big[G[A]\big]\,\exp\Big(\int_X\mathcal L_0[A]\Big)}_{\text{{任意のゲージでの結果を再現}}}.
$$

さらに共変ゲージ（covariant gauge）$G[A]=\partial_\mu A^\mu-f(X)$ を考えると

$$
\begin{aligned}
G[A_\Lambda(X)]&=\partial_\mu\big(A^\mu(X)+\partial^\mu\Lambda(X)\big)-f(X)\\
&=\partial_\mu A^\mu(X)-f(X)+\partial_\mu\partial^\mu\Lambda(X)\qquad\text{（この部分だけが }\Lambda\text{ に依存）}
\end{aligned}
$$

したがって

$$
\frac{\delta G[A_\Lambda(X)]}{\delta\Lambda(Y)}=\partial_\mu\partial^\mu\delta^{(4)}(X-Y)=\square\delta^{(4)}(X-Y).
$$

このとき

$$
\mathcal Z_0=\int\mathcal DA^\mu\,\det\big[\square\delta^{(4)}(X-Y)\big]\,\delta\big[\partial_\mu A^\mu-f\big]\,\exp\Big(\int_X\mathcal L_0\Big).
$$

$\mathcal Z_0$ は $f(X)$ の具体的な形に依存しないので、$\exp\big(-\frac{1}{2\xi}\int_Xf^2\big)$ を付け加えることができ、

> **【共変ゲージ（Covariant gauge）】**
> 
> $$\mathcal Z_0=\int\mathcal DA\,\det\big[\square\delta^{(4)}(X-Y)\big]\,\exp\Big(\int_X\mathcal L_{\text{eff}}\Big),\qquad \mathcal L_{\text{eff}}\equiv\mathcal L_0-\frac{1}{2\xi}f^2\quad\text{（ゲージ固定項）}$$
>
> Feynman ゲージ $\xi=1$；Landau ゲージ $\xi=0$。
>

$\mathcal L_0=-\frac12(\partial_\mu A_\nu-\partial_\nu A_\mu)\partial^\mu A^\nu$ より、$\mathcal L_{\text{eff}}$ の積分は次のように表せる

$$
\begin{aligned}
\int_X\mathcal L_{\text{eff}}&=\int_X\Big[-\frac12(\partial_\mu A_\nu-\partial_\nu A_\mu)\partial^\mu A^\nu-\frac{1}{2\xi}(\partial_\mu A^\mu)^2\Big]\\
&=\frac12\int_XA^\mu(X)\Big[\square g_{\mu\nu}-\Big(1-\frac1\xi\Big)\partial_\mu\partial_\nu\Big]A^\nu(X)\qquad\text{（部分積分し、表面項を無視）}
\end{aligned}
$$

二次形式になったので、Fourier モードについての和に書き換えられる：

$$
A^\mu(X)=\frac{1}{\sqrt{TV}}\sum_Ke^{-iK\cdot X}A^\mu_K ,
$$

$$
\int_X\mathcal L_{\text{eff}}=-\frac12\sum_KA^\mu_K\frac{\Delta^{-1}_{0,\mu\nu}(K)}{T^2}A^\nu_{-K},\qquad
\Delta^{-1}_{0,\mu\nu}(K)=K^2g_{\mu\nu}-\Big(1-\frac1\xi\Big)K_\mu K_\nu .
$$

$\Delta_{0,\mu\nu}(K)$ は $K$ 空間における熱的伝播関数（thermal propagator）を与える：

$$
\Delta_0^{\mu\nu}(K)=\frac{1}{K^2}\Big[g^{\mu\nu}-(1-\xi)\frac{K^\mu K^\nu}{K^2}\Big],,
$$

$$
K^\mu=(k_0,\vec k),\qquad k_0=-i\omega_n,\qquad \omega_n=2n\pi T\ \text{（ボソンの松原モード）}
$$

**したがって上式から $\mathcal Z_0$ が求まり**、結果は軸性ゲージの場合と同じで、スピン縮退度 $=2$ である。

## 非可換ゲージ場（Non-Abelian Gauge Field）

電磁場の計算結果は、有限温度の非可換ゲージ場（non-Abelian gauge field）、例えば高温グルーオンガス（hot gluon gas）に一般化できる。

ゲージ群 $SU(N_c)$、$N_c=2,3,\dots$；生成元 $T^a$、$a=1,2,\dots,N_c^2-1$。生成元の交換関係：

$$
[T^a,T^b]=if^{abc}T^c,\qquad f^{abc}\text{ は群の構造定数}.
$$

ラグランジアン（Lagrangian）：

$$
\mathcal L=-\frac14F^{a\mu\nu}F^a_{\mu\nu},
$$

場の強さテンソルは今度は

$$
F^a_{\mu\nu}\equiv\partial_\mu A^a_\nu-\partial_\nu A^a_\mu+gf^{abc}A^b_\mu A^c_\nu,\qquad g:\ \text{ゲージ結合定数}.
$$

共変微分を導入する：$D^{ac}_\mu\equiv\partial_\mu\delta^{ac}+gf^{abc}A^b_\mu$。すると場の強さテンソルは

$$
F^a_{\mu\nu}=\partial_\mu A^a_\nu-D^{ac}_\nu A^c_\mu=D^{ac}_\mu A^c_\nu-\partial_\nu A^a_\mu .
$$

無限小の局所ゲージ変換 $\alpha^a(X)$：

$$
A^a_\mu\to A^a_\mu+gf^{abc}A^b_\mu\alpha^c+\partial_\mu\alpha^a=A^a_\mu+D^{ac}_\mu\alpha^c ,
$$

これに対応する場の強さテンソル（field strength tensor）のゲージ変換は

$$
F^a_{\mu\nu}\to F^a_{\mu\nu}+gf^{abc}F^b_{\mu\nu}\alpha^c ,
$$

しかし $\mathcal L$ は不変なので、局所ゲージ対称性（local gauge symmetry）が存在する。

$A^a_\mu$ で表したラグランジアン：

$$
\begin{aligned}
\mathcal L={}&-\frac12(\partial_\mu A^a_\nu-\partial_\nu A^a_\mu)\partial^\mu A^{a\nu}\\
&-gf^{abc}A^{a\mu}A^{b\nu}\partial_\mu A^c_\nu\\
&-\frac{g^2}{4}f^{abe}f^{cde}A^{a\mu}A^{b\nu}A^c_\mu A^d_\nu
\end{aligned}
$$

**可換（Abelian）の場合とは異なり、非可換（non-Abelian）の場合には相互作用のない理論は存在しない。**

分配関数の導出は電磁場と同様である。非物理的な自由度を取り除くために、恒等式を挿入できる（ゲージ変換のもとで等価な場を考慮する）：

$$
1=\int\mathcal D\alpha\,\delta\big[G[A_\alpha]\big]\det\Big[\frac{\delta G[A_\alpha(X)]}{\delta\alpha(Y)}\Big],
$$

$G[A]=0$ はゲージ固定条件である；ゲージ $\alpha$ は可換の場合の $\Lambda$ と同じものである。 分配関数は

$$
\mathcal Z=\int\mathcal DA\,\det\Big[\frac{\delta G[A_\alpha]}{\delta\alpha}\Big]\,\delta\big[G[A_\alpha]\big]\,\exp\Big(\int_X\mathcal L\Big).
$$

例：共変ゲージ（covariant gauge）

$$
G[A^a_\mu]=\partial^\mu A^a_\mu-f^a(X)\qquad\text{（$f^{abc}$ と $f^a$ は別物）}
$$

無限小ゲージ変換（infinitesimal gauge transformation）のもとで

$$
\begin{aligned}
G[A^a_\mu]\to{}&\partial^\mu\big(A^a_\mu+gf^{abc}A^b_\mu\alpha^c+\partial_\mu\alpha^a\big)-f^a\\
={}&\partial^\mu\big(A^a_\mu+D^{ac}_\mu\alpha^c\big)-f^a\equiv G[A_\alpha{}^a_\mu],
\end{aligned}
$$

**ここで $A_\alpha$ は $\alpha$ 場でゲージ変換した後の場を表す；$D^{ac}_\mu\alpha^c$ の部分だけが $\alpha$ 場に依存する。** Faddeev–Popov 行列式：

$$
\frac{\delta G[A_\alpha{}^a_\mu(X)]}{\delta\alpha^c(Y)}=\partial^\mu D^{ac}_\mu\delta^{(4)}(X-Y)\equiv M^{ac}_{XY} .
$$

同様に Gaussian $\exp\big(-\frac{1}{2\xi}\int_Xf^{a2}\big)$ を導入し、$f^a$ について経路積分すると

$$
\mathcal Z=\int\mathcal DA\,\det M^{ac}_{XY}\,\exp\Big\{\int_X\Big[\mathcal L-\frac{1}{2\xi}(\partial^\mu A^a_\mu)^2\Big]\Big\}.
$$

さらに **ゴースト場**（ghost field） $\bar C_a$、$C_a$ を導入する：

> **【非可換ゲージ場の有効ラグランジアン】**
> 
> $$\mathcal Z=\int\mathcal DA\,\mathcal D\bar C\,\mathcal DC\,\exp\Big\{\int_X\mathcal L_{\text{eff}}\Big\},$$
> 
> $$\mathcal L_{\text{eff}}=\mathcal L-\frac{1}{2\xi}(\partial^\mu A^a_\mu)^2+(\partial^\mu\bar C_a)(\partial_\mu C_a)+gf^{abc}(\partial_\mu\bar C_a)A^\mu_bC_c .$$
>

可換の場合とは異なり、非可換の場合にはゴースト場がゲージ場と結合している（最後の項）。

## 2.7　Schrödinger 場（Schrödinger Field）

低エネルギーの場の理論、非相対論的な系。

## 参考文献

1.  何联毅（Lianyi He）. Finite Temperature Field Theory（课程录像）. 清华大学; bilibili BV12b4y1t7Sg.
