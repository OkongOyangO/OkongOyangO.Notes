---
title: "😱有限温度場の量子論ノート(6)｜摂動論、有限温度ファインマン図、有限温度量子電磁力学、有限温度量子色力学、くりこみ"
date: 2022-05-07T18:59:29+08:00
draft: false
math: true
tags: ["Finite-Temperature Field Theory", "Quantum Field Theory", "Path Integral", "Handwritten Notes"]
categories: ["Physics Notes"]
---

有限温度場の理論、引き続き速習中ing。。。

<!--more-->

今回のノートでは、スカラー場、Dirac スピノル、そしてゲージ場の有限温度摂動論を扱う。ゼロ温度の場の量子論と同様に、ファインマン図を描いて摂動展開を行うことができ、それによって有限温度の量子電磁力学と量子色力学（hot QED & hot QCD）を調べることができる。

今回のノートでは $\phi^4$ 理論を用いてくりこみの概念を紹介し、次のことを主張する：ゼロ温度の場の量子論で適切なくりこみを行いさえすれば、有限温度で現れる温度依存の紫外発散（UV divergence）はすべて消去できる。これにより有限温度の場の量子論で出会う発散の問題の一部が解決され、$\phi^4$、hot QED/QCD 理論における最低次の摂動近似が得られる。

残りの赤外発散（IR divergence）の問題は loop diagram（ループ図）の resummation（再和）によって解決される。これについては後の Hard Thermal Loop の章で詳しく扱う。

**手書き原稿（PDF）：**[ftqft_06_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/ftqft_06/ftqft_06_handwritten.pdf)

**LaTeX 組版版（PDF）：**[ftqft_06_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/ftqft_06/ftqft_06_latex.pdf)

> 原文は知乎（中国語）に掲載：<https://zhuanlan.zhihu.com/p/510866401>

---

## 1　摂動論

$$
\begin{aligned}
Z&=\mathcal N\int\mathcal D\phi\,e^{S[\phi]}=\mathcal N\int\mathcal D\phi\,e^{S_0[\phi]}e^{S_I[\phi]}=\mathcal N\int\mathcal D\phi\,e^{S_0[\phi]}\sum_{n=0}^\infty\frac1{n!}(S_I[\phi])^n\\
&=\sum_{n=0}^\infty\frac1{n!}\mathcal N\int\mathcal D\phi\,(S_I[\phi])^ne^{S_0[\phi]}
=Z_0\sum_{n=0}^\infty\frac1{n!}\frac{\mathcal N\int\mathcal D\phi\,(S_I[\phi])^ne^{S_0[\phi]}}{\mathcal N\int\mathcal D\phi\,e^{S_0[\phi]}}\\
&=Z_0\sum_{n=0}^\infty\frac1{n!}\big\langle S_I[\phi]^n\big\rangle_0\equiv Z_0Z_I .
\end{aligned}
$$

<strong>(1) $Z_I-1$ はすべての </strong>真空図<strong>（vacuum diagram）の和である.</strong>

$$
\begin{gathered}
Z_0[J]=\mathcal N\int\mathcal D\phi\,\exp\Big\{S_0[\phi]+\int_XJ(X)\phi(X)\Big\},\\
\phi(X)\exp\Big\{S_0[\phi]+\int_YJ(Y)\phi(Y)\Big\}=\frac{\delta}{\delta J(X)}\exp\Big\{S_0[\phi]+\int_YJ(Y)\phi(Y)\Big\}.
\end{gathered}
$$

したがって

$$
\begin{aligned}
\Rightarrow\ \big\langle(S_I[\phi])^n\big\rangle_{0,J}&=\frac{\mathcal N}{Z_0[J]}\int\mathcal D\phi\,(S_I[\phi])^n\exp\Big\{S_0[\phi]+\int_YJ(Y)\phi(Y)\Big\}\\
&=\frac{\mathcal N}{Z_0[J]}\int\mathcal D\phi\,\Big(S_I\Big[\frac{\delta}{\delta J(X)}\Big]\Big)^n\exp\Big\{S_0[\phi]+\int_YJ(Y)\phi(Y)\Big\}\\
&=\frac1{Z_0[J]}\Big(S_I\Big[\frac{\delta}{\delta J(X)}\Big]\Big)^nZ_0[J],
\end{aligned}
$$

$$
Z_I[J]=\sum_{n=0}^\infty\frac1{n!}\frac1{Z_0[J]}\Big(S_I\Big[\frac{\delta}{\delta J(X)}\Big]\Big)^nZ_0[J],\qquad
Z_I[J]-1=\sum_{n=1}^\infty\frac1{n!}\frac1{Z_0[J]}\Big(S_I\Big[\frac{\delta}{\delta J(X)}\Big]\Big)^nZ_0[J],
$$

$$
Z_0[J]=Z_0[0]\exp\Big\{\frac12\int_X\int_YJ(X)D(X-Y)J(Y)\Big\}.
$$

<strong>(2) $\ln Z_I$ はすべての </strong>連結図<strong>（connected diagram）の和である.</strong>

$$
\langle A_1A_2\cdots A_n\rangle_c=\langle\tilde A_1\tilde A_2\cdots\tilde A_n\rangle,\qquad \tilde A=A-\langle A\rangle;
$$

$$
\ln Z_I=\langle S_I\rangle_{0,c}+\frac12\langle S_I^2\rangle_{0,c}+\cdots=\sum_{n=1}^\infty\frac1{n!}\big\langle(S_I[\phi])^n\big\rangle_{0,c}.
$$

## 2　摂動

1.  $\phi^4$ 理論：

$$
\mathcal L_0=\frac12\big(\partial_\mu\phi\,\partial^\mu\phi-m^2\phi^2\big),\qquad \mathcal L_I=-\lambda\phi^4 .
$$

2.  湯川理論：

$$
\mathcal L_0=\bar\psi(i\partial\!\!\!/-M)\psi+\frac12\big(\partial_\mu\phi\,\partial^\mu\phi-m^2\phi^2\big),\qquad \mathcal L_I=g\bar\psi\phi\psi=g\phi\bar\psi\psi .
$$

3.  QED（共変ゲージ）：

$$
\mathcal L_0=\bar\psi(i\partial\!\!\!/-M)\psi-\frac12(\partial_\mu A_\nu-\partial_\nu A_\mu)\partial^\mu A^\nu-\frac1{2\xi}(\partial_\mu A^\mu)^2+(\partial^\mu\bar C)(\partial_\mu C),\qquad
         \mathcal L_I=-e\bar\psi\gamma^\mu A_\mu\psi .
$$

4.  QCD（共変ゲージ）：

$$
\begin{aligned}
      \mathcal L_0&=\sum_{f=1}^{N_f}\sum_{i=1}^{N_c}\bar\psi_i^f(i\partial\!\!\!/-M_f)\psi_i^f-\frac12\sum_{a=1}^{N_c^2-1}(\partial_\mu A_\nu^a-\partial_\nu A_\mu^a)\partial^\mu A_a^\nu
      -\frac1{2\xi}(\partial^\mu A_\mu^a)^2+\underbrace{(\partial^\mu\bar C_a)(\partial_\mu C_a)}_{\text{ゴースト場}},\\
      \mathcal L_I&=g\sum_{f=1}^{N_f}\sum_{i,j=1}^{N_c}\sum_{a=1}^{N_c^2-1}\bar\psi_i^f\gamma^\mu A_\mu^aT^a_{ij}\psi_j^f+gf^{abc}(\partial_\mu\bar C_a)A_b^\mu C_c\\
      &\quad-g\sum_{a,b,c=1}^{N_c^2-1}f^{abc}A_a^\mu A_b^\nu\partial_\mu A_\nu^c-\frac{g^2}4\sum_{a,b,c,d,e=1}^{N_c^2-1}f^{abe}f^{cde}A_a^\mu A_b^\nu A_\mu^cA_\nu^d .
      \end{aligned}
$$

ゴースト場 $\Rightarrow$ Faddeev–Popov 行列式を求める。

## 3　$\phi^4$ 理論

$$
\ln Z_I=-\lambda\int_X\langle\phi^4(X)\rangle_{0,c}+O(\lambda^2),\qquad
\int_X\langle\phi^4(X)\rangle_0\equiv\int_X\Big\{\frac{\int\mathcal D\phi\,\phi^4(X)e^{S_0[\phi]}}{\int\mathcal D\phi\,e^{S_0[\phi]}}\Big\}.
$$

$\phi(X)=\sqrt{\frac\beta V}\sum_Ke^{-iK\cdot X}\phi_K$ を用いると：

$$
\int_X\langle\phi^4(X)\rangle_0=\Big(\frac\beta V\Big)^2\sum_{K_1\cdots K_4}\frac{\int\mathcal D\phi_K\,\phi_{K_1}\phi_{K_2}\phi_{K_3}\phi_{K_4}e^{S_0[\phi]}}{\int\mathcal D\phi_K\,e^{S_0[\phi]}}\int_Xe^{-i(K_1+K_2+K_3+K_4)\cdot X},
$$

$$
\mathcal D\phi_K\equiv d\phi_0\prod_{K>0}d\mathrm{Re}\,\phi_K\,d\mathrm{Im}\,\phi_K,\qquad
S_0[\phi]=-\frac12\sum_K\frac{D_0^{-1}(K)}{T^2}\phi_K\phi_{-K},
$$

$$
D_0^{-1}(K)=m^2-K^2=\omega_n^2+E_k^2 .
$$

$K_1,K_2,K_3,K_4$ が対をなすときのみ非零となる：(1) $K_1=-K_2$、$K_3=-K_4$；(2) $K_1=-K_3$、$K_2=-K_4$；(3) $K_1=-K_4$、$K_2=-K_3$。したがって

$$
\begin{aligned}
\int_X\langle\phi^4(X)\rangle_0&=\Big(\frac\beta V\Big)^2\sum_{K_1,K_2,K_3,K_4}\frac VT\frac1{\int\mathcal D\phi_K\,e^{S_0[\phi]}}\int\mathcal D\phi_K\,e^{S_0[\phi]}\phi_{K_1}\phi_{K_2}\phi_{K_3}\phi_{K_4}\\
&\qquad\times\Big[\delta^{(4)}_{K_1,-K_2}\delta^{(4)}_{K_3,-K_4}+\delta^{(4)}_{K_1,-K_3}\delta^{(4)}_{K_2,-K_4}+\delta^{(4)}_{K_1,-K_4}\delta^{(4)}_{K_2,-K_3}\Big]\\
&=\frac3{T^2V^2}\frac VT\sum_{K_1,K_2}\frac{\int\mathcal D\phi_K\,e^{S_0[\phi]}\phi_{K_1}\phi_{-K_1}\phi_{K_2}\phi_{-K_2}}{\int\mathcal D\phi_K\,e^{S_0[\phi]}} .
\end{aligned}
$$

ここで

$$
\exp(S_0[\phi])=\exp\Big[-\frac12\frac{D_0^{-1}(0)}{T^2}\phi_0^2\Big]\prod_{K>0}\exp\Big\{-\frac{D_0^{-1}(K)}{T^2}\big[(\mathrm{Re}\,\phi_K)^2+(\mathrm{Im}\,\phi_K)^2\big]\Big\}.
$$

$K_1=0$ のとき：

$$
\frac{\int d\phi_0\,\phi_0^2\,e^{-\frac12\frac{D_0^{-1}(0)}{T^2}\phi_0^2}}{\int d\phi_0\,e^{-\frac12\frac{D_0^{-1}(0)}{T^2}\phi_0^2}}=T^2D_0(0);
$$

$K_1\neq0$ のとき：

$$
\frac{\int d\mathrm{Re}\,\phi_{K_1}d\mathrm{Im}\,\phi_{K_1}\big[(\mathrm{Re}\,\phi_{K_1})^2+(\mathrm{Im}\,\phi_{K_1})^2\big]\exp\{\cdots\}}{\int d\mathrm{Re}\,\phi_{K_1}d\mathrm{Im}\,\phi_{K_1}\exp\{\cdots\}}
=\frac{\int_0^\infty dr\,r^3\exp\big[-\frac{D_0^{-1}(K_1)}{T^2}r^2\big]}{\int_0^\infty dr\,r\exp\big[-\frac{D_0^{-1}(K_1)}{T^2}r^2\big]}=T^2D_0(K_1).
$$

したがって

$$
\int_X\langle\phi^4(X)\rangle_0=3\frac VT\Big[\frac TV\sum_{K_1}D_0(K_1)\Big]\Big[\frac TV\sum_{K_2}D_0(K_2)\Big]=3\frac VT\Big[\frac TV\sum_KD_0(K)\Big]^2,
$$

$$
\ln Z_I=-\lambda\int_X\langle\phi^4(X)\rangle_{0,c}=-3\lambda\frac VT\mathcal T^2+O(\lambda^2).
$$

![図 1](/posts/finite-temperature-qft-note-6/fig_1.png)

tadpole diagram（タドポール図）の二乗：**二重泡図**（double bubble diagram）。

## 3.1　松原和

$$
T\sum_{n=-\infty}^{+\infty}D_0(-i\omega_n,\vec k)=T\sum_{n=-\infty}^{+\infty}\frac1{\omega_n^2+E_k^2}=\frac1E\Big(\frac12+\frac1{e^{\beta E}-1}\Big),
$$

$$
\mathcal T=\int\frac{d^3k}{(2\pi)^3}\frac1{E_k}\Big(\underbrace{\frac12}_{\text{発散する真空項}}+\underbrace{\frac1{e^{\beta E_k}-1}}_{\text{収束する熱的寄与}}\Big).
$$

発散する真空項は、1 ループレベルの質量くりこみ（mass renormalization at one loop level）と同じものである。質量ゼロのボソン（massless boson）に対しては：

$$
\mathcal T_T=\int\frac{d^3k}{(2\pi)^3}\frac1{E_k}\frac1{e^{\beta E_k}-1}=\frac1{2\pi^2}\int_0^\infty dk\,k^2\frac1k\frac1{e^{k/T}-1}
=\frac{T^2}{2\pi^2}\int_0^\infty dx\,\frac{x}{e^x-1}=\frac{T^2}{12}.
$$

> **【$\phi^4$ 理論の一次の圧力】**
> 
> $$p_I=\frac TV\ln Z_I=-3\lambda\mathcal T^2+O(\lambda^2)=-\frac{\lambda}{48}T^4+O(\lambda^2).$$
>

## 4　ファインマン則

$$
Z_0[J]=Z_0[0]\exp\Big\{\frac12\int_X\int_YJ(X)D(X-Y)J(Y)\Big\},\qquad
Z_I[J]=\sum_{n=0}^\infty\frac1{n!}\frac1{Z_0[J]}\Big(S_I\Big[\frac{\delta}{\delta J(X)}\Big]\Big)^nZ_0[J],
$$

$$
\frac{Z[J]}{Z_0}=\exp\Big\{S_I\Big[\frac{\delta}{\delta J}\Big]\Big\}\exp\Big\{\frac12\int_X\int_YJ(X)D_0(X-Y)J(Y)\Big\}.
$$

> **【有限温度ファインマン則（$\phi^4$）】**
>
> 1.  $n$ 次：$n$ 個の頂点；
>
> 2.  組合せ因子 $1/n!$；
>
> 3.  各頂点：$-\lambda$、$\dfrac VT\delta^{(4)}_{K_f,K_i}=(2\pi)^3\delta^{(3)}(\vec k_f-\vec k_i)\dfrac1T\delta_{n_fn_i}$；
>
> 4.  内線 $=$ 熱的伝播関数 $D_0(K)=\dfrac1{m^2-K^2}=\dfrac1{E_k^2-k_0^2}=\dfrac1{\omega_n^2+E_k^2}$；
>
> 5.  内部運動量（internal momenta）については和（積分）をとる：$\dfrac TV\sum_K\equiv T\sum_n\int\dfrac{d^3k}{(2\pi)^3}$。

これを用いて $\phi^4$ 理論の 2 次の摂動を計算できる：二つの頂点 $\times\ \times\ \to$

![図 2](/posts/finite-temperature-qft-note-6/fig_2.png)

$$
\begin{aligned}
24\ \text{(バスケットボール図, 内線 }K_1,\dots,K_4\text{)}&=24\frac1{2!}(-\lambda)^2\Big(\frac TV\Big)^4\sum_{K_1}\sum_{K_2}\sum_{K_3}\sum_{K_4}\Big[\frac VT\delta^{(4)}_{K_1+K_2+K_3+K_4,0}\Big]^2\\
&\qquad\times D_0(K_1)D_0(K_2)D_0(K_3)D_0(K_4),\\
72\ \text{(泡の鎖)}&=72\frac1{2!}(-\lambda)^2\Big(\frac TV\Big)^4\sum_{K_1}\sum_{K_2}\sum_{K_3}\sum_{K_4}\Big[\frac VT\delta^{(4)}_{K_1+K_2+K_3,K_1}\Big]\\
&\qquad\times\Big[\frac VT\delta^{(4)}_{K_2+K_3+K_4,K_4}\Big]\\
&\qquad\times D_0(K_1)D_0(K_2)D_0(K_3)D_0(K_4),
\end{aligned}
$$

> **【$\phi^4$ 理論の二次】**
> 
> $$\begin{aligned} \ln Z_I^{(2)}&=36\lambda^2\frac VT\Big[\frac TV\sum_KD_0(K)\Big]^2\frac TV\sum_QD_0(Q)D_0(-Q)\\ &\quad+12\lambda^2\frac VT\Big(\frac TV\Big)^3\sum_{K,P,Q}\big[D_0(K)D_0(Q)D_0(P)D_0(-K-Q-P)\big]. \end{aligned}$$
>

$(\delta^{(4)}_{K,Q})^2$ という anomaly（異常）は現れない。このときそれは Kronecker delta であり、値は 1 だからである。

## 5　湯川理論のファインマン則

![図 3](/posts/finite-temperature-qft-note-6/fig_3.png)

*図中の表記：为 = ～である*

**閉じたフェルミオンループ（closed fermion loop）には $(-1)$ 因子を付け加える。**

最低次は 2 次である：

![図 4](/posts/finite-temperature-qft-note-6/fig_4.png)

対応する寄与は：

$$
\begin{aligned}
\ln Z_I^{(2)}&=\big(\text{ダンベル図}\big)-\big(\text{弦を張ったループ図}\big)\\
&=\frac1{2!}g^2\frac VT\Big\{\frac TV\sum_K\sum_\alpha[S_0(K)]_{\alpha\alpha}\Big\}^2D_0(0)\\
&\quad-\frac1{2!}g^2\frac VT\Big(\frac TV\Big)^2\sum_{K,P}\sum_{\alpha,\beta}[S_0(K)]_{\alpha\beta}[S_0(P)]_{\beta\alpha}D_0(P-K).
\end{aligned}
$$

トレースを用いると、次のように書ける

> **【湯川理論の二次】**
> 
> $$\ln Z_I^{(2)}=\frac1{2!}g^2\frac VT\Big\{\frac TV\sum_K\operatorname{Tr}[S_0(K)]\Big\}^2D_0(0)-\frac1{2!}g^2\frac VT\Big(\frac TV\Big)^2\sum_{K,P}\operatorname{Tr}[S_0(K)S_0(P)]D_0(P-K).$$
>

## 6　スペクトル密度と伝播関数の混合表示

目的：ループ図の計算を簡単にすること。

**Cauchy の積分公式**（Cauchy integral formula）：$\displaystyle\Delta(z)=\frac1{2\pi i}\oint_Cdz'\,\frac{\Delta(z')}{z'-z}$。

$\Delta(z)$ が実軸上にのみ特異点（singularities）をもつならば、右図に示す積分路を用いることができ、したがって

$$
\begin{aligned}
\Delta(z)&=\frac1{2\pi i}\int_{-\infty+i\eta}^{+\infty+i\eta}dz'\frac{\Delta(z')}{z'-z}-\frac1{2\pi i}\int_{-\infty-i\eta}^{+\infty-i\eta}dz'\frac{\Delta(z')}{z'-z}\\
&=\frac1{2\pi i}\int_{-\infty}^{+\infty}d\omega\frac{\Delta(\omega+i\eta)}{\omega-z+i\eta}-\frac1{2\pi i}\int_{-\infty}^{+\infty}d\omega\frac{\Delta(\omega-i\eta)}{\omega-z-i\eta}.
\end{aligned}
$$

大きな円弧の部分は $\lim_{|z|\to\infty}\Delta(z)=0$ であるから、寄与は 0 である。

![図 5](/posts/finite-temperature-qft-note-6/fig_5.png)

**$\omega\in\mathbb R$ に対して $\Delta(\omega)\in\mathbb R$ ならば、**（$\omega\in\mathbb R$ の近くで展開でき、$\Delta(\omega\pm i\eta)$ は互いに複素共役となるはずなので）

$$
\Delta(\omega+i\eta)-\Delta(\omega-i\eta)=\Delta(\omega+i\eta)-\Delta^*(\omega+i\eta)=2i\,\mathrm{Im}\,\Delta(\omega+i\eta).
$$

$\rho(\omega)=2\,\mathrm{Im}\,\Delta(\omega+i\eta)$ とおくと、**スペクトル表示**（spectral representation）が得られる：

> **【スペクトル表示】**
> 
> $$\Delta(z)=\frac1{2\pi}\int_{-\infty}^{+\infty}d\omega\,\frac{\rho(\omega)}{\omega-z},\qquad \rho(\omega)=2\,\mathrm{Im}\,\Delta(\omega+i\eta).$$
>

$z=\nu+i\delta$ をとり、$\delta>\eta$ もやはり $0^+$ とする：

$$
\begin{aligned}
\Delta(\nu+i\delta)&=\frac1{2\pi}\int_{-\infty}^{+\infty}d\omega\frac{\rho(\omega)}{\omega-\nu-i\delta}
=\frac1{2\pi}P\!\int_{-\infty}^{+\infty}d\omega\frac{\rho(\omega)}{\omega-\nu}+\frac i2\int_{-\infty}^{+\infty}d\omega\,\rho(\omega)\delta(\omega-\nu)\\
&=\frac1{2\pi}P\!\int_{-\infty}^{+\infty}d\omega\frac{\rho(\omega)}{\omega-\nu}+\frac i2\rho(\nu).
\end{aligned}
$$

ここでは $\frac1{x-i\eta}=P\frac1x+i\pi\delta(x)$ を用いた。**これは実部と虚部を区別するためである。** したがって $\mathrm{Im}\,\Delta(\nu+i\delta)=\frac12\rho(\nu)$ となり、これはスペクトル密度（spectral density）の定義に立ち戻る。この式を用いてスペクトル表示を計算できる。

## 6.1　自由な熱的伝播関数のスペクトル表示

$$
D_0(K)=D_0(k_0=-i\omega_n,\vec k)=\frac1{E_k^2-k_0^2}.
$$

ここで $k_0$ の取りうる値の範囲を $\{-i\omega_n\}$ から $\mathbb C$ に広げても、依然として上の表式が成り立つ。**前述の条件を満たすか確認する**：(1) 極（poles）は $\pm E_k\in\mathbb R$ にのみある；(2) $|\mathrm{Im}\,z|>0$ で解析的である；(3) $\lim_{|k_0|\to\infty}D_0(K)=0$。したがって

$$
D_0(k_0=-i\omega_n,\vec k)=\frac1{2\pi}\int_{-\infty}^{+\infty}d\omega\,\frac{\rho_0(\omega,\vec k)}{\omega+i\omega_n},\qquad n\neq0;
$$

$n=0$ は適切な解析接続によって到達できる。

ここで

$$
\begin{aligned}
\rho_0(\omega,\vec k)&=2\,\mathrm{Im}\,D_0(\omega+i\eta,\vec k)=2\,\mathrm{Im}\Big[\frac1{E_k^2-(\omega+i\eta)^2}\Big]\\
&=\frac2{2E_k}\mathrm{Im}\Big[\frac1{E_k-\omega-i\eta}+\frac1{E_k+\omega+i\eta}\Big]\\
&=\frac1{E_k}\mathrm{Im}\Big[P\frac1{E_k-\omega}+i\pi\delta(E_k-\omega)+P\frac1{E_k+\omega}-i\pi\delta(E_k+\omega)\Big]\\
&=\frac\pi{E_k}\big[\underbrace{\delta(E_k-\omega)}_{\text{粒子}}-\underbrace{\delta(E_k+\omega)}_{\text{反粒子}}\big].
\end{aligned}
$$

素励起のエネルギースペクトルの情報が読み取れる。

**奇関数の性質**：$\rho_0(-\omega,\vec k)=-\rho_0(\omega,\vec k)$。

$\rho_0$ に幅（広がり）があるならば、その幅は寿命に反比例する。

![図 6](/posts/finite-temperature-qft-note-6/fig_6.png)

## 7　伝播関数の混合表示

虚時間部分について Fourier 変換を行う：

$$
\begin{cases}
D_0(k_0=-i\omega_n,\vec k)\equiv\displaystyle\int_0^\beta d\tau\,e^{-i\omega_n\tau}\bar D_0(\tau,\vec k),\\[3mm]
\bar D_0(\tau,\vec k)\equiv T\displaystyle\sum_ne^{i\omega_n\tau}D_0(k_0=-i\omega_n,\vec k).
\end{cases}
$$

スペクトル表示を用いると：

$$
\bar D_0(\tau,\vec k)=T\sum_ne^{i\omega_n\tau}D_0(k_0=-i\omega_n,\vec k)=T\sum_ne^{i\omega_n\tau}\int_{-\infty}^{+\infty}\frac{d\omega}{2\pi}\frac{\rho_0(\omega,\vec k)}{\omega+i\omega_n},
$$

$$
\bar D_0(\tau,\vec k)=\int_{-\infty}^{+\infty}\frac{d\omega}{2\pi}\rho_0(\omega,\vec k)\,\underbrace{T\sum_n\frac{e^{i\omega_n\tau}}{\omega+i\omega_n}}_{\text{新しい松原和}}.
$$

**ただし指数因子があるので、積分路は慎重に選ばなければならない。**$f(k_0)=\dfrac{e^{-k_0\tau}}{\omega-k_0}$ とおく：

$$
\begin{aligned}
T\sum_nf(-i\omega_n)&=\frac1{2\pi i}\int_{\|}dk_0\,f(k_0)\,\frac12\coth\Big(\frac{\beta k_0}2\Big)\\
&=\frac1{2\pi i}\int_{\uparrow}dk_0\,f(k_0)\underbrace{\Big(\frac12+\frac1{e^{\beta k_0}-1}\Big)}_{\frac12\coth(\frac{\beta k_0}2)}
-\frac1{2\pi i}\int_{\uparrow}dk_0\,f(-k_0)\underbrace{\Big(\frac12+\frac1{e^{-\beta k_0}-1}\Big)}_{\frac12\coth(-\frac{\beta k_0}2)}\\
&=\frac1{2\pi i}\int_{\uparrow}dk_0\,\big[f(k_0)+f(-k_0)\big]\Big(\frac12+\frac1{e^{\beta k_0}-1}\Big)\\
&=\frac1{2\pi i}\int_{\uparrow}dk_0\,\frac12\big[f(k_0)+f(-k_0)\big]
+\frac1{2\pi i}\int_{\uparrow}dk_0\,\big[\underbrace{f(k_0)}_{\frac{e^{-k_0\tau}}{\omega-k_0}}+\underbrace{f(-k_0)}_{\frac{e^{k_0\tau}}{\omega+k_0}}\big]\frac1{e^{\beta k_0}-1}\\
&=\frac1{2\pi i}\Big(\int_{\uparrow}dk_0\,\frac12f(k_0)-\int_{\downarrow}d(-k_0)\,\frac12f(-k_0)\Big)
+\frac1{2\pi i}\oint_{\supset}dk_0\,\big[f(k_0)+f(-k_0)\big]\frac1{e^{\beta k_0}-1}\\
&=\frac1{2\pi i}\oint_{\supset}dk_0\,f(k_0)+\frac1{2\pi i}\oint_{\supset}dk_0\,\big[f(k_0)+f(-k_0)\big]\frac1{e^{\beta k_0}-1}.
\end{aligned}
$$

（$\oint_\supset$：右側で閉じた時計回りの積分路。）

$$
\begin{aligned}
\omega>0\text{：}\quad\text{LHS}&=-\operatorname{Res}f\Big|_{k_0=\omega}-\operatorname{Res}\big[f(k_0)+f(-k_0)\big]\frac1{e^{\beta k_0}-1}\Big|_{k_0=\omega}\\
&=e^{-\omega\tau}+e^{-\omega\tau}\frac1{e^{\beta\omega}-1};\\
\omega<0\text{：}\quad\text{LHS}&=-\operatorname{Res}\big[f(k_0)+f(-k_0)\big]\frac1{e^{\beta k_0}-1}\Big|_{k_0=-\omega}\\
&=-e^{-\omega\tau}\frac1{e^{-\beta\omega}-1}=-e^{-\omega\tau}\Big(\frac{e^{-\beta\omega}}{e^{-\beta\omega}-1}-1\Big)\\
&=-e^{-\omega\tau}\Big(\frac1{1-e^{\beta\omega}}-1\Big)=e^{-\omega\tau}\Big(1+\frac1{e^{\beta\omega}-1}\Big).
\end{aligned}
$$

結果は同じである。したがって

> **【混合表示】**
> 
> $$\begin{aligned} \bar D_0(\tau,\vec k)&=\int_{-\infty}^{+\infty}\frac{d\omega}{2\pi}\rho_0(\omega,\vec k)\,T\sum_n\frac{e^{i\omega_n\tau}}{\omega+i\omega_n}\\ &=\int_{-\infty}^{+\infty}\frac{d\omega}{2\pi}\rho_0(\omega,\vec k)\,e^{-\omega\tau}\big[1+n_B(\omega)\big],\qquad n_B=\frac1{e^{\beta\omega}-1}. \end{aligned}$$
>

自由なスカラー伝播関数（free scalar propagator）に対しては、$\rho_0(\omega,\vec k)=\frac\pi{E_k}\big[\delta(E_k-\omega)-\delta(E_k+\omega)\big]$：

$$
\begin{aligned}
\bar D_0(\tau,\vec k)&=\int_{-\infty}^{+\infty}\frac{d\omega}{2\pi}\rho_0(\omega,\vec k)e^{-\omega\tau}\big[1+n_B(\omega)\big]\\
&=\int_{-\infty}^{+\infty}\frac{d\omega}{2\pi}\frac\pi{E_k}\big[\delta(E_k-\omega)-\delta(E_k+\omega)\big]e^{-\omega\tau}\big[1+n_B(\omega)\big]\\
&=\frac1{2E_k}\Big\{e^{-E_k\tau}\big[1+n_B(E_k)\big]-e^{E_k\tau}\big[1+n_B(-E_k)\big]\Big\},
\end{aligned}
$$

ここで $n_B(E)+n_B(-E)=-1$ を用いた。スペクトル表示を用いることで計算が簡単になる。

## 7.1　混合表示を用いた計算

**例 1** タドポール図

$$
\begin{aligned}
\mathcal T&\equiv\frac TV\sum_KD_0(K)\\
&=\int\frac{d^3k}{(2\pi)^3}T\sum_nD_0(K)=\int\frac{d^3k}{(2\pi)^3}T\sum_nD_0(K)e^{-i\omega_n(\tau=0)}=\int\frac{d^3k}{(2\pi)^3}\bar D_0(\tau=0,\vec k)\\
&=\int\frac{d^3k}{(2\pi)^3}\frac1{2E_k}\big[1+2n_B(E_k)\big]=\int\frac{d^3k}{(2\pi)^3}\frac1{E_k}\Big(\frac12+\frac1{e^{\beta E_k}-1}\Big).
\end{aligned}
$$

主に QED における計算を簡単にするために用いる。

**例 2** Dirac 場の伝播関数

$$
S_0(K)=(M-K\!\!\!/-\mu\gamma^0)^{-1}=\frac{M+K\!\!\!/+\mu\gamma^0}{M^2+\vec k^2-(k_0+\mu)^2}=\frac{M+K_\mu\gamma^\mu+\mu\gamma^0}{E_k^2-(k_0+\mu)^2}.
$$

**正・負エネルギーへの射影演算子**（projection operators for $\pm$ energy states）を導入する：

$$
\Lambda_k^\pm\equiv\frac{E_k\pm\gamma^0(\vec\gamma\cdot\vec k+M)}{2E_k},\qquad
\Lambda_k^++\Lambda_k^-=1,\quad(\Lambda_k^\pm)^2=\Lambda_k^\pm,\quad\Lambda_k^\pm\Lambda_k^\mp=0,
$$

さらに $(\Lambda_k^++\Lambda_k^-)\gamma^0=\gamma^0$、$(\Lambda_k^+-\Lambda_k^-)\gamma^0=\dfrac{M-\vec\gamma\cdot\vec k}{E_k}$ も成り立つ。これにより Dirac 伝播関数を分解できる：

$$
\begin{aligned}
S_0(K)&=\frac{(k_0+\mu)\gamma^0-\vec\gamma\cdot\vec k+M}{E_k^2-(k_0+\mu)^2}
=\frac{(k_0+\mu)(\Lambda_k^++\Lambda_k^-)\gamma^0+E_k(\Lambda_k^+-\Lambda_k^-)\gamma^0}{(E_k+k_0+\mu)(E_k-k_0-\mu)}\\
&=\frac{(k_0+\mu+E_k)\Lambda_k^++(k_0+\mu-E_k)\Lambda_k^-}{(E_k+k_0+\mu)(E_k-k_0-\mu)}\gamma^0
=-\sum_{\eta=\pm}\frac1{k_0+\mu-\eta E_k}\Lambda_k^\eta\gamma^0 .
\end{aligned}
$$

> **【Dirac 伝播関数の正・負エネルギー分解】**
> 
> $$S_0(K)=\sum_{\eta=\pm}S_0^\eta(K)\,\Lambda_k^\eta\gamma^0,\qquad S_0^\eta(K)=-\frac1{k_0+\mu-\eta E_k}\quad\text{（正/負エネルギーの伝播関数）}.$$
>

$S_0^\eta$ はスカラーであり、内部自由度は $\Lambda_k^\eta\gamma^0$ に含まれている $\to$ 以前スカラー場に対して用いたスペクトル定理（spectral theorem）が使える：

$$
S_0^\eta(K)=\int_{-\infty}^{+\infty}\frac{d\omega}{2\pi}\frac{\rho_0^\eta(\omega,\vec k)}{\omega-k_0},
$$

$$
\rho_0^\eta(\omega,\vec k)=2\,\mathrm{Im}\,S_0^\eta(\omega+i\delta,\vec k)=2\,\mathrm{Im}\Big(-\frac1{\omega+i\delta+\mu-\eta E_k}\Big)=2\pi\delta(\omega+\mu-\eta E_k).
$$

同様に、熱的伝播関数 $S_0^\eta(K)$ の混合表示が書ける：

$$
\bar S_0^\eta(\tau,\vec k)=T\sum_ne^{i\omega_n\tau}S_0^\eta(K),\qquad S_0^\eta(K)=\int_0^\beta d\tau\,e^{-i\omega_n\tau}\bar S_0^\eta(\tau,\vec k).
$$

スペクトル表示を用いると：

$$
\bar S_0^\eta(\tau,\vec k)=\int_{-\infty}^{+\infty}\frac{d\omega}{2\pi}\rho_0^\eta(\omega,\vec k)\,\underbrace{T\sum_ne^{i\omega_n\tau}\frac1{\omega+i\omega_n}}_{\text{未計算：フェルミオンの松原和}} .
$$

## 7.2　フェルミオンの混合表示

$f(k_0)=\dfrac{e^{-k_0\tau}}{\omega-k_0}$、$\frac12\tanh\frac{\beta k_0}2=\Big(\frac12-\frac1{e^{\beta k_0}+1}\Big)$ とおく：

$$
\begin{aligned}
T\sum_nf(-i\omega_n)&=\frac1{2\pi i}\int_{\|}dk_0\,f(k_0)\,\frac12\tanh\Big(\frac{\beta k_0}2\Big)\\
&=\frac1{2\pi i}\int_{\uparrow}dk_0\,f(k_0)\underbrace{\Big(\frac12-\frac1{e^{\beta k_0}+1}\Big)}_{\frac12\tanh(\frac{\beta k_0}2)}
-\frac1{2\pi i}\int_{\uparrow}dk_0\,f(-k_0)\underbrace{\Big(\frac12-\frac1{e^{-\beta k_0}+1}\Big)}_{\frac12\tanh(-\frac{\beta k_0}2)}\\
&=\frac1{2\pi i}\int_{\uparrow}dk_0\,\big[f(k_0)+f(-k_0)\big]\underbrace{\Big(\frac12-\frac1{e^{\beta k_0}+1}\Big)}_{\frac12\tanh(\frac{\beta k_0}2)}\\
&=\frac1{2\pi i}\int_{\uparrow}dk_0\,\frac12\big[f(k_0)+f(-k_0)\big]
-\frac1{2\pi i}\int_{\uparrow}dk_0\,\big[\underbrace{f(k_0)}_{\frac{e^{-k_0\tau}}{\omega-k_0}}+\underbrace{f(-k_0)}_{\frac{e^{k_0\tau}}{\omega+k_0}}\big]\frac1{e^{\beta k_0}+1}\\
&=\frac1{2\pi i}\Big(\int_{\uparrow}dk_0\,\frac12f(k_0)-\int_{\downarrow}d(-k_0)\,\frac12f(-k_0)\Big)
+\frac1{2\pi i}\oint_{\supset}dk_0\,\big[f(k_0)+f(-k_0)\big]\frac1{e^{\beta k_0}+1}\\
&=\frac1{2\pi i}\oint_{\supset}dk_0\,f(k_0)-\frac1{2\pi i}\oint_{\supset}dk_0\,\big[f(k_0)+f(-k_0)\big]\frac1{e^{\beta k_0}+1}.
\end{aligned}
$$

$$
\begin{aligned}
\omega>0\text{ のとき}\quad\text{LHS}&=-\operatorname{Res}f\Big|_{k_0=\omega}+\operatorname{Res}\big[f(k_0)+f(-k_0)\big]\frac1{e^{\beta k_0}+1}\Big|_{k_0=\omega}\\
&=e^{-\omega\tau}-e^{-\omega\tau}\frac1{e^{\beta\omega}+1}=e^{-\omega\tau}\Big(1-\frac1{e^{\beta\omega}+1}\Big);\\
\omega<0\text{ のとき}\quad\text{LHS}&=+\operatorname{Res}\big[f(k_0)+f(-k_0)\big]\frac1{e^{\beta k_0}+1}\Big|_{k_0=-\omega}\\
&=e^{-\omega\tau}\frac1{e^{-\beta\omega}+1}=-e^{-\omega\tau}\Big(\frac{e^{-\beta\omega}}{e^{-\beta\omega}+1}-1\Big)\\
&=-e^{-\omega\tau}\Big(\frac1{1+e^{\beta\omega}}-1\Big)=e^{-\omega\tau}\Big(1-\frac1{e^{\beta\omega}+1}\Big).
\end{aligned}
$$

結果は同じである。

> **【まとめ】**
> 
> $$T\sum_nf(k_0=-i\omega_n)=e^{-\omega\tau}\Big(1+\frac{\zeta}{e^{\beta\omega}-\zeta}\Big)=e^{-\omega\tau}\big(1+\zeta\,n_\zeta(\omega)\big),\qquad \zeta=\begin{cases}+1&\text{ボソン}\\-1&\text{フェルミオン}\end{cases}$$
>

さらに既知の結果 $\rho_0^\eta(\omega,\vec k)=2\pi\delta(\omega+\mu-\eta E_k)$ を代入すると

$$
\begin{aligned}
\bar S_0^\eta(\tau,\vec k)&=\int_{-\infty}^{+\infty}\frac{d\omega}{2\pi}2\pi\delta(\omega+\mu-\eta E_k)\,e^{-\omega\tau}\big[1-n_F(\omega)\big]
=e^{-(\eta E_k-\mu)\tau}\big[1-n_F(\eta E_k-\mu)\big]\\
&=\begin{cases}e^{-(E_k-\mu)\tau}\big[1-n_F(E_k-\mu)\big]&\text{正エネルギー}\\[2pt] e^{(E_k+\mu)\tau}\,n_F(E_k+\mu)&\text{負エネルギー}\end{cases}
\end{aligned}
$$

$n_F(\omega)+n_F(-\omega)=1$。

>
> $$\Rightarrow\quad\bar S_0(\tau,\vec k)=\sum_{\eta=\pm}\bar S_0^\eta(\tau,\vec k)\Lambda_k^\eta\gamma^0 =e^{-(E_k-\mu)\tau}\big[1-n_F(E_k-\mu)\big]\Lambda_k^+\gamma^0+e^{(E_k+\mu)\tau}n_F(E_k+\mu)\Lambda_k^-\gamma^0 .$$
>

**混合表示は QED、QCD の計算において有用である。**

## 8　QED

$$
Z=\int\mathcal D\bar\psi\,\mathcal D\psi\,\mathcal DA^\mu\,\mathcal D\bar c\,\mathcal Dc\,\exp\Big(\int_X\mathcal L_{\rm eff}\Big),\qquad \mathcal L_{\rm eff}=\mathcal L_0+\mathcal L_I,
$$

$$
\begin{aligned}
\mathcal L_0&=\bar\psi(i\partial\!\!\!/-M+\underline{\mu\gamma^0})\psi-\frac12(\partial_\mu A_\nu-\partial_\nu A_\mu)\partial^\mu A^\nu\underline{{}-\frac1{2\xi}(\partial_\mu A^\mu)^2}
+\underline{(\partial^\mu\bar c)(\partial_\mu c)},\\
\mathcal L_I&=-e\bar\psi\gamma^\mu A_\mu\psi .
\end{aligned}
$$

**ゴースト場は他の場と相互作用せず、ゲージ不変性（gauge invariance）がもたらす余分な自由度を消去するためだけに導入される（ただし QCD では省略できない）。**

#### ファインマン則：

![図 7](/posts/finite-temperature-qft-note-6/fig_7.png)

$\;=-e\gamma^\mu_{\alpha\beta}$

![図 8](/posts/finite-temperature-qft-note-6/fig_8.png)

$\;=\Delta_0^{\mu\nu}(K)=\dfrac1{K^2}\Big[g^{\mu\nu}-(1-\xi)\dfrac{K^\mu K^\nu}{K^2}\Big]$

$\frac1{K^2}$：$K=0$ は存在しない $\to$ ある一つの図は存在しない。

以降では **ファインマンゲージ**（Feynman gauge）、$\xi=1$ を用いる。**理論は $\xi$ に依存しないはずであり、展開の途中で $\xi$ を含む項が現れたら、他の部分の和がそれを打ち消す。**

$$
\Delta_0^{\mu\nu}(K)=\frac1{K^2}g^{\mu\nu}.
$$

**スカラー部分を括り出すことができる：$\Delta_0(K)=-\dfrac1{K^2}=\dfrac1{\omega_n^2+k^2}$、**$\Delta_0^{\mu\nu}=-g^{\mu\nu}\Delta_0$。

#### 最低次のファインマン図（2 次）

$\dfrac12$

![図 9](/posts/finite-temperature-qft-note-6/fig_9.png)

*図中の表記：对应 = 対応する、项，不存在 = 項、存在しない*

$-\;\dfrac12$

![図 10](/posts/finite-temperature-qft-note-6/fig_10.png)

したがって

$$
\ln Z_I^{(2)}=\frac12\times\big(\text{上の二つ目の図}\big).
$$

#### ファインマン則を使わない場合の結果

$$
\begin{aligned}
\ln Z_I^{(2)}&=\frac{e^2}2\int_X\int_Y\big\langle\bar\psi\gamma_\mu A^\mu\psi(X)\,\bar\psi\gamma_\mu A^\mu\psi(Y)\big\rangle_0\\
&=\frac{e^2}2\int_X\int_Y\frac{\int\mathcal D\bar\psi\,\mathcal D\psi\,\mathcal DA\,\big[\bar\psi\gamma_\mu A^\mu\psi(X)\,\bar\psi\gamma_\mu A^\mu\psi(Y)\big]e^{S_0}}{\int\mathcal D\bar\psi\,\mathcal D\psi\,\mathcal DA\,e^{S_0}} .
\end{aligned}
$$

Fourier 変換を行う：

$$
\psi(X)=\frac1{\sqrt V}\sum_Ke^{-iK\cdot X}\psi_K,\qquad \bar\psi(X)=\frac1{\sqrt V}\sum_Ke^{iK\cdot X}\bar\psi_K,\qquad
A^\mu(X)=\sqrt{\frac\beta V}\sum_Ke^{-iK\cdot X}A^\mu_K .
$$

すると

$$
\ln Z_I^{(2)}=\frac{e^2}2\frac1{VT^3}\sum_{K_1\cdots K_6}\underbrace{\delta_{K_1,K_2+K_3}}_{X}\,\underbrace{\delta_{K_4,K_5+K_6}}_{Y}\,
\frac{\int\mathcal D\phi_K\,\big[\bar\psi_{K_1}\gamma_\mu A^\mu_{K_2}\psi_{K_3}\,\bar\psi_{K_4}\gamma_\nu A^\nu_{K_5}\psi_{K_6}\big]e^{S_0}}{\int\mathcal D\phi_K\,e^{S_0}},
$$

$$
\begin{aligned}
\mathcal D\phi_K&=\prod_Kd\bar\psi_K\,d\psi_K\prod_\mu\prod_{K>0}d\,\mathrm{Re}A_K^\mu\,d\,\mathrm{Im}A_K^\mu,\\
S_0&=-\sum_K\bar\psi_K\frac{S_0^{-1}(K)}{T}\psi_K-\frac12\sum_KA_K^\mu\frac{\Delta^{-1}_{0,\mu\nu}(K)}{T^2}A^\nu_{-K}.
\end{aligned}
$$

次の図について

![図 11](/posts/finite-temperature-qft-note-6/fig_11.png)

、$\Delta^{-1}_{0,\mu\nu}(K=0)=0$ であり、かつ $K_2=-K_5=0$、$K_1=K_3$、$K_4=K_6$ であるから、一つ目の図（diagram）は寄与しない。

次の図については

![図 12](/posts/finite-temperature-qft-note-6/fig_12.png)

次を得る

$$
\ln Z_I^{(2)}=-\frac12e^2\frac VT\Big(\frac TV\Big)^2\sum_{K,P}\sum_{\alpha,\beta,\gamma,\delta}\big[S_0(K)\big]_{\gamma\alpha}\gamma^\nu_{\alpha\beta}\big[S_0(P)\big]_{\beta\delta}\gamma^\mu_{\delta\gamma}\,\Delta_{0,\mu\nu}(P-K).
$$

Dirac 添字について和をとる $\Rightarrow$ トレース：

$$
\ln Z_I^{(2)}=-\frac12e^2\frac VT\Big(\frac TV\Big)^2\sum_{K,P}\operatorname{Tr}\big[S_0(K)\gamma^\nu S_0(P)\gamma^\mu\big]\Delta_{0,\mu\nu}(P-K).
$$

混合表示を用いれば熱的部分（松原和）の計算を遂行できる。さらに光子伝播関数（photon propagator）の部分も必要である：

$$
\bar\Delta_0(\tau,\vec k)=\frac1{2k}\Big\{e^{-k\tau}\big[1+n_B(k)\big]+e^{k\tau}n_B(k)\Big\}.
$$

したがって

$$
\ln Z_I^{(2)}=\frac{e^2}2\frac VT\Big(\frac TV\Big)^2\sum_{K,P}\sum_{\eta_1,\eta_2}\operatorname{Tr}\big[\Lambda_k^{\eta_1}\gamma^0\gamma^\mu\Lambda_p^{\eta_2}\gamma^0\gamma_\mu\big]
\times S_0^{\eta_1}(K)S_0^{\eta_2}(P)\Delta_0(P-K),
$$

$$
\begin{aligned}
\tau_{\eta_1\eta_2}(\vec k,\vec p)&\equiv\operatorname{Tr}\big[\Lambda_k^{\eta_1}\gamma^0\gamma^\mu\Lambda_p^{\eta_2}\gamma^0\gamma_\mu\big]\\
&=\frac1{4E_kE_p}\operatorname{Tr}\Big\{\big[E_k+\eta_1\gamma^0(\vec\gamma\cdot\vec k+M)\big]\gamma^0\gamma^\mu\big[E_p+\eta_2\gamma^0(\vec\gamma\cdot\vec p+M)\big]\gamma^0\gamma_\mu\Big\}\\
&=\frac1{4E_kE_p}\Big\{E_kE_p\operatorname{Tr}(\gamma^0\gamma^\mu\gamma^0\gamma_\mu)
+\eta_2E_k\operatorname{Tr}\big(\gamma^0\gamma^\mu\gamma^0(\vec\gamma\cdot\vec p+M)\gamma^0\gamma_\mu\big)\\
&\qquad+\eta_1E_p\operatorname{Tr}\big(\gamma^0(\vec\gamma\cdot\vec k+\underbrace{M}_{\text{(a)}})\gamma^0\gamma^\mu\gamma^0\gamma_\mu\big)\\
&\qquad+\eta_1\eta_2\operatorname{Tr}\big(\gamma^0(\vec\gamma\cdot\vec k+\underbrace{M}_{\text{(a)}})\gamma^0\gamma^\mu\gamma^0(\vec\gamma\cdot\vec p+M)\gamma^0\gamma_\mu\big)\Big\}
\end{aligned}
$$

(a)：奇数個の $\gamma$ のトレース $=0$。**$\gamma^0\vec\gamma=-\vec\gamma\gamma^0$。**

$$
\begin{aligned}
\phantom{\tau_{\eta_1\eta_2}(\vec k,\vec p)}&=\frac1{4E_kE_p}\Big\{E_kE_p\operatorname{Tr}(\gamma^0\gamma^\mu\gamma^0\gamma_\mu)
-\eta_2E_k\operatorname{Tr}(\gamma^0\gamma^\mu\vec\gamma\cdot\vec p\gamma_\mu)-\eta_1E_p\operatorname{Tr}(\vec\gamma\cdot\vec k\gamma^\mu\gamma^0\gamma_\mu)\\
&\qquad+\eta_1\eta_2\operatorname{Tr}\big((M-\vec\gamma\cdot\vec k)\gamma^\mu(M-\vec\gamma\cdot\vec p)\gamma_\mu\big)\Big\}
\end{aligned}
$$

反交換性：$\gamma^\mu\gamma^0\gamma_\mu=\gamma^\mu(2g_{0\mu}I_4-\gamma_\mu\gamma^0)=2\gamma^0-4\gamma^0=-2\gamma^0$；$\operatorname{Tr}(\gamma^0\gamma^i)=0$。

$$
=\frac1{4E_kE_p}\Big\{-8E_kE_p+\eta_1\eta_2\big[16M^2+\operatorname{Tr}(\vec\gamma\cdot\vec k\gamma^\mu\vec\gamma\cdot\vec p\gamma_\mu)\big]\Big\}
$$

$$
\operatorname{Tr}(\gamma^i\gamma^\mu\gamma^j\gamma_\mu)=g_{\mu\nu}\operatorname{Tr}(\gamma^i\gamma^\mu\gamma^j\gamma^\nu)
=g_{\mu\nu}\big(g^{i\mu}g^{j\nu}-g^{ij}g^{\mu\nu}+g^{i\nu}g^{j\mu}\big)
=4(g^{ij}-4g^{ij}+g^{ij})=-8g^{ij}=8\delta_{ij}
$$

したがって

>
> $$\tau_{\eta_1\eta_2}(\vec k,\vec p)=-2\Big(1-\eta_1\eta_2\frac{2M^2+\vec k\cdot\vec p}{E_kE_p}\Big).$$
>

したがって次のように書き換えられる

$$
\begin{aligned}
\ln Z_I^{(2)}&=\frac{e^2}2\frac VT\Big(\frac TV\Big)^2\sum_{K,P}\sum_{\eta_1,\eta_2}\tau_{\eta_1\eta_2}(\vec k,\vec p)\,S_0^{\eta_1}(K)S_0^{\eta_2}(P)\Delta_0(P-K)\\
&=\frac{e^2}2\frac VT\,T^2\sum_{n,m}\int\frac{d^3k\,d^3p}{(2\pi)^6}\sum_{\eta_1,\eta_2}\tau_{\eta_1\eta_2}(\vec k,\vec p)
\int_0^\beta d\tau_1d\tau_2d\tau_3\,e^{-i\omega_n\tau_1}e^{-i\omega_m\tau_2}e^{-i(\omega_m-\omega_n)\tau_3}\\
&\qquad\times\bar S_0^{\eta_1}(\tau_1,\vec k)\,\bar S_0^{\eta_2}(\tau_2,\vec p)\,\bar\Delta_0(\tau_3,\vec p-\vec k).
\end{aligned}
$$

$\displaystyle\sum_ne^{i\omega_n\tau}=\sum_{n=-\infty}^{+\infty}e^{i(2n+1)\pi T\tau}=\frac1T\sum_{m=-\infty}^{+\infty}\delta\Big(\tau-\frac mT\Big)e^{im\pi}=\frac1T\sum_{m=-\infty}^{+\infty}(-1)^m\delta\Big(\tau-\frac mT\Big)$ を用いると、次のようになる

$$
T^2\sum_{n,m}e^{-i\omega_n\tau_1}e^{-i\omega_m\tau_2}e^{-i(\omega_m-\omega_n)\tau_3}
=\sum_r(-1)^r\delta\Big(\tau_1-\tau_3-\frac rT\Big)\sum_s(-1)^s\delta\Big(\tau_2+\tau_3-\frac sT\Big).
$$

**$\tau_i\in(0,\frac1T)$ であるから、$\tau_1-\tau_3\in(-\frac1T,\frac1T)$、$\tau_2+\tau_3\in(0,\frac2T)$ $\Rightarrow$ $r=0$、$s=1$。**

$$
T^2\sum_{n,m}e^{-i\omega_n\tau_1}e^{-i\omega_m\tau_2}e^{-i(\omega_m-\omega_n)\tau_3}=-\delta(\tau_1-\tau_3)\,\delta\Big(\tau_2+\tau_3-\frac1T\Big).
$$

したがって

$$
\begin{aligned}
\ln Z_I^{(2)}&=-\frac{e^2}2\frac VT\int\frac{d^3k}{(2\pi)^3}\frac{d^3p}{(2\pi)^3}\sum_{\eta_1\eta_2}\tau_{\eta_1\eta_2}(k,p)\\
&\qquad\times\int_0^\beta d\tau_1d\tau_2d\tau_3\,\delta(\tau_1-\tau_3)\,\delta\Big(\tau_2+\tau_3-\frac1T\Big)\bar S_0^{\eta_1}(\tau_1,k)\bar S_0^{\eta_2}(\tau_2,p)\bar\Delta_0(\tau_3,p-k)\\
&=-\frac{e^2}2\frac VT\int\frac{d^3k}{(2\pi)^3}\frac{d^3p}{(2\pi)^3}\sum_{\eta_1\eta_2}\tau_{\eta_1\eta_2}(k,p)\int_0^\beta d\tau\,\bar S_0^{\eta_1}(\tau,k)\,\bar S_0^{\eta_2}\Big(\frac1T-\tau,p\Big)\bar\Delta_0(\tau,p-k).
\end{aligned}
$$

#### $\displaystyle\int_0^\beta d\tau\,\bar S_0^{\eta_1}(\tau,k)\,\bar S_0^{\eta_2}\Big(\frac1T-\tau,p\Big)\bar\Delta_0(\tau,p-k)$ の計算

次を用いる

$$
\bar S_0^\eta(\tau,k)=e^{-(\eta E_k-\mu)\tau}\big[1-n_F(\eta E_k-\mu)\big],\qquad
\bar\Delta_0(\tau,k)=\frac1{2k}\Big\{e^{-k\tau}\big[1+n_B(k)\big]+e^{k\tau}n_B(k)\Big\},
$$

すると

$$
\begin{aligned}
&\int_0^\beta d\tau\,\bar S_0^{\eta_1}(\tau,k)\,\bar S_0^{\eta_2}\Big(\frac1T-\tau,p\Big)\bar\Delta_0(\tau,p-k)\\
&=\int_0^\beta d\tau\,e^{-(\eta_1E_k-\mu)\tau}\big[1-n_F(\eta_1E_k-\mu)\big]\,e^{-(\eta_2E_p-\mu)\tau}\big[1-n_F(\eta_2E_p-\mu)\big]\\
&\qquad\times\frac1{2|p-k|}\Big\{e^{-|p-k|\tau}\big[1+n_B(|p-k|)\big]+e^{|p-k|\tau}n_B(|p-k|)\Big\}.
\end{aligned}
$$

**$e^{-q\tau}\big(1+n_B(q)\big)+e^{q\tau}n_B(q)=\sum_{\eta_3=\pm1}\eta_3e^{-\eta_3q\tau}\big[1+n_B(\eta_3q)\big]$、$q\equiv|p-k|$；さらに $e^{-\beta E}\big(1-n_F(E)\big)=n_F(E)$ より：**

$$
\begin{aligned}
\ln Z_I^{(2)}&=-\frac{e^2}2\frac VT\int\frac{d^3k}{(2\pi)^3}\frac{d^3p}{(2\pi)^3}\frac1{2q}\sum_{\eta_1\eta_2\eta_3}\tau_{\eta_1\eta_2}(k,p)\\
&\qquad\times\big(1-n_F(\eta_1E_k-\mu)\big)n_F(\eta_2E_p-\mu)\times\eta_3\big[1+n_B(\eta_3q)\big]\times\int_0^\beta d\tau\,e^{-(\eta_1E_k-\eta_2E_p+\eta_3q)\tau}\\
&=-\frac{e^2}2\frac VT\int\frac{d^3k}{(2\pi)^3}\frac{d^3p}{(2\pi)^3}\frac1{2q}\sum_{\eta_1\eta_2\eta_3}\frac{\tau_{\eta_1\eta_2}(k,p)}{\eta_1E_k-\eta_2E_p+\eta_3q}\\
&\qquad\times\Big\{\big(1-n_F(\eta_1E_k-\mu)\big)n_F(\eta_2E_p-\mu)\,\eta_3\big[1+n_B(\eta_3q)\big]\Big\}\\
&\qquad\times\big(1-e^{-(\eta_1E_k-\mu)/T}e^{(\eta_2E_p-\mu)/T}e^{-\eta_3q/T}\big)\\
&=-\frac{e^2}2\frac VT\int\frac{d^3k}{(2\pi)^3}\frac{d^3p}{(2\pi)^3}\frac1{2q}\sum_{\eta_1\eta_2\eta_3}\frac{\tau_{\eta_1\eta_2}(k,p)}{\eta_1E_k-\eta_2E_p+\eta_3q}\\
&\qquad\times\Big\{\big(1-n_F(\eta_1E_k-\mu)\big)n_F(\eta_2E_p-\mu)\,\eta_3\big[1+n_B(\eta_3q)\big]\\
&\qquad\quad-n_F(\eta_1E_k-\mu)\big(1-n_F(\eta_2E_p-\mu)\big)\,\eta_3\,n_B(\eta_3q)\Big\}.
\end{aligned}
$$

略記 $n_1^\pm\equiv n_F(E_k\mp\mu)$、$n_2^\pm\equiv n_F(E_p\mp\mu)$、$n_3\equiv n_B(q)$ を導入する。$(\eta_1\eta_2\eta_3)$ に対応する $\{\cdots\}$ は：

$$
\begin{aligned}
(+++)&:\ (1-n_1^+)n_2^+(1+n_3)-n_1^+(1-n_2^+)n_3=n_2^+-n_1^+n_2^+-n_1^+n_3+n_2^+n_3\\
(++-)&:\ (1-n_1^+)n_2^+n_3-n_1^+(1-n_2^+)(1+n_3)=-n_1^++n_1^+n_2^+-n_1^+n_3+n_2^+n_3\\
(+-+)&:\ (1-n_1^+)(1-n_2^-)(1+n_3)-n_1^+n_2^-n_3=1-n_1^+-n_2^-+n_3+n_1^+n_2^--n_1^+n_3-n_2^-n_3\\
(+--)&:\ (1-n_1^+)(1-n_2^-)n_3-n_1^+n_2^-(1+n_3)=n_3-n_1^+n_2^--n_1^+n_3-n_2^-n_3\\
(-++)&:\ n_1^-n_2^+(1+n_3)-(1-n_1^-)(1-n_2^+)n_3=-n_3+n_1^-n_2^++n_1^-n_3+n_2^+n_3\\
(-+-)&:\ n_1^-n_2^+n_3-(1-n_1^-)(1-n_2^+)(1+n_3)=-1+n_1^-+n_2^+-n_3-n_1^-n_2^++n_1^-n_3+n_2^+n_3\\
(--+)&:\ n_1^-(1-n_2^-)(1+n_3)-(1-n_1^-)n_2^-n_3=n_1^--n_1^-n_2^-+n_1^-n_3-n_2^-n_3\\
(---)&:\ n_1^-(1-n_2^-)n_3-(1-n_1^-)n_2^-(1+n_3)=-n_2^-+n_1^-n_2^-+n_1^-n_3-n_2^-n_3
\end{aligned}
$$

**これらの項は散乱過程を与える：**

1.  フェルミオンについては、入射する粒子／反粒子（incoming particles/antiparticles）$\to n_{1,2}^\pm$ で、すでに占有された状態から出発する；  
    出射（outgoing）$\to$ Pauli blocking factor（パウリ・ブロッキング因子）$1-n_{1,2}^\pm$ で、すでに占有された状態には入れない。

2.  ボソンについては、入射（incoming）$\to n_3$；  
    出射（outgoing）$\to$ **Bose–Einstein 増強因子（Bose–Einstein enhancement factor）** $1+n_3$。

3.  第一項：順反応（forward reaction）；第二項：逆反応（backward reaction）。

$(+++)$；。

![図 13](/posts/finite-temperature-qft-note-6/fig_13.png)

；

![図 14](/posts/finite-temperature-qft-note-6/fig_14.png)

。

\[4pt\] $(++-)$；。

![図 15](/posts/finite-temperature-qft-note-6/fig_15.png)

；

![図 16](/posts/finite-temperature-qft-note-6/fig_16.png)

。

\[4pt\] $(+-+)$；。

![図 17](/posts/finite-temperature-qft-note-6/fig_17.png)

；

![図 18](/posts/finite-temperature-qft-note-6/fig_18.png)

。

\[4pt\] $(+--)$；。

![図 19](/posts/finite-temperature-qft-note-6/fig_19.png)

；

![図 20](/posts/finite-temperature-qft-note-6/fig_20.png)

。

\[4pt\] $(-++)$；。

![図 21](/posts/finite-temperature-qft-note-6/fig_21.png)

；

![図 22](/posts/finite-temperature-qft-note-6/fig_22.png)

。

\[4pt\] $(-+-)$；。

![図 23](/posts/finite-temperature-qft-note-6/fig_23.png)

；

![図 24](/posts/finite-temperature-qft-note-6/fig_24.png)

。

\[4pt\] $(--+)$；。

![図 25](/posts/finite-temperature-qft-note-6/fig_25.png)

；

![図 26](/posts/finite-temperature-qft-note-6/fig_26.png)

。

\[4pt\] $(---)$；。

![図 27](/posts/finite-temperature-qft-note-6/fig_27.png)

；

![図 28](/posts/finite-temperature-qft-note-6/fig_28.png)

。

\[4pt\]。

その中には次のものがある

$$
\begin{cases}\text{(a) 粒子数の 2 次の項}\\ \text{(b) 粒子数の線形項}\\ \text{(c) 粒子数によらない定数項}\end{cases}
$$

(c)：真空のエネルギーシフト（energy shift of vacuum）；

(b)：フェルミオンと光子の真空自己エネルギーのくりこみ（fermion & photon vacuum self-energy renormalizations）によって相殺される。  
$\phi^4$ 理論を例にとると：

$$
\ln Z_I^{(1)}=-3\lambda\frac VT\,\mathcal T^2=-3\lambda\frac VT\Big[\frac TV\sum_KD_0(K)\Big]^2,\qquad
\mathcal T=\int\frac{d^3k}{(2\pi)^3}\frac1{2E_k}\big[\underline{1}+2n_B(E_k)\big].
$$

<strong>これまでの計算では真空項（上式で下線を引いた $1$）を直接捨てていた（drop vacuum term）。</strong>しかし

$$
\begin{aligned}
\ln Z_I^{(1)}&=-3\lambda\frac VT\int\frac{d^3k}{(2\pi)^3}\frac{d^3p}{(2\pi)^3}\,\frac{1+2n_B(E_k)+2n_B(E_p)}{4E_kE_p}\\
&\quad-3\lambda\frac VT\int\frac{d^3k}{(2\pi)^3}\frac{d^3p}{(2\pi)^3}\,\frac{n_B(E_k)n_B(E_p)}{E_kE_p}.
\end{aligned}
$$

第一項（丸で囲んだ部分）：$\int\frac{d^3k}{(2\pi)^3}$ を一つ積分すれば有限になるが、もう一つの $\int\frac{d^3p}{(2\pi)^3}$ が発散をもたらす。

これについては後のくりこみ（renormalization）で説明する。とにかく、(b) の線形項はひとまず捨てておく。

粒子数の二次形式部分の寄与のみを考える。次のように定義する

$$
\bar\tau_+\equiv\tau_{++}=\tau_{--},\qquad\bar\tau_-\equiv\tau_{+-}=\tau_{-+}.
$$

したがって

$$
\begin{aligned}
\ln Z_I^{(2)}&=-\frac{e^2}2\frac VT\int\frac{d^3k}{(2\pi)^3}\frac{d^3p}{(2\pi)^3}\frac1{2q}\sum_{\eta_1\eta_2\eta_3}\frac{\tau_{\eta_1\eta_2}(k,p)}{\eta_1E_k-\eta_2E_p+\eta_3q}\\
&\qquad\times\Big\{\big(1-n_F(\eta_1E_k-\mu)\big)n_F(\eta_2E_p-\mu)\,\eta_3\big[1+n_B(\eta_3q)\big]\\
&\qquad\quad-n_F(\eta_1E_k-\mu)\big(1-n_F(\eta_2E_p-\mu)\big)\,\eta_3\,n_B(\eta_3q)\Big\}\\
&=-\frac{e^2}2\frac VT\int\frac{d^3k}{(2\pi)^3}\frac{d^3p}{(2\pi)^3}\frac1{2q}\big[\bar\tau_+(k,p)\mathcal A(k,p)+\bar\tau_-(k,p)\mathcal B(k,p)\big],
\end{aligned}
$$

$$
\begin{aligned}
\mathcal A(\mathbf k,\mathbf p)&=\frac{-n_1^+n_2^+-n_1^+n_3+n_2^+n_3}{E_k-E_p+q}+\frac{n_1^+n_2^+-n_1^+n_3+n_2^+n_3}{E_k-E_p-q}\\
&\quad+\frac{-n_1^-n_2^-+n_1^-n_3-n_2^-n_3}{-E_k+E_p+q}+\frac{n_1^-n_2^-+n_1^-n_3-n_2^-n_3}{-E_k+E_p-q},\\
\mathcal B(\mathbf k,\mathbf p)&=\frac{n_1^+n_2^--n_1^+n_3-n_2^-n_3}{E_k+E_p+q}+\frac{-n_1^+n_2^--n_1^+n_3-n_2^-n_3}{E_k+E_p-q}\\
&\quad+\frac{n_1^-n_2^++n_1^-n_3+n_2^+n_3}{-E_k-E_p+q}+\frac{-n_1^-n_2^++n_1^-n_3+n_2^+n_3}{-E_k-E_p-q}.
\end{aligned}
$$

さらに簡単にできる：

$$
n_1\equiv n_1^++n_1^-=n_F(E_k-\mu)+n_F(E_k+\mu),\qquad n_2=n_2^++n_2^-=n_F(E_p-\mu)+n_F(E_p+\mu).
$$

したがって

>
> $$\mathcal A(\mathbf k,\mathbf p)=2\,\frac{q(n_1^+n_2^++n_1^-n_2^-)-(E_k-E_p)(n_1-n_2)n_3}{(E_k-E_p)^2-q^2}$$
>
> および
> 
> $$\mathcal B(\mathbf k,\mathbf p)=2\,\frac{-q(n_1^+n_2^-+n_1^-n_2^+)-(E_k+E_p)(n_1+n_2)n_3}{(E_k+E_p)^2-q^2}.$$
>

さらに

$$
\bar\tau_\pm(k,p)=-2\Big(1\mp\frac{2M^2+\vec k\cdot\vec p}{E_kE_p}\Big)=\pm\frac{(E_k\mp E_p)^2-(\vec p-\vec k)^2+2M^2}{E_kE_p},
$$

とおくと、さらに次のように簡単になる

>
> $$\begin{aligned} \ln Z_I^{(2)}&=-\frac{e^2}2\frac VT\int\frac{d^3\mathbf k\,d^3\mathbf p}{(2\pi)^6}\frac1{E_kE_p} \times\bigg\{\mathcal W_-\Big[n_1^+n_2^++n_1^-n_2^--(E_k-E_p)(n_1-n_2)\frac{n_3}q\Big]\\ &\qquad+\mathcal W_+\Big[n_1^+n_2^-+n_1^-n_2^++(E_k+E_p)(n_1+n_2)\frac{n_3}q\Big]\bigg\}, \qquad\mathcal W_\pm=1+\frac{2M^2}{(E_k\pm E_p)^2-q^2}. \end{aligned}$$
>

$\int\frac{d^3k}{(2\pi)^3}\int\frac{d^3p}{(2\pi)^3}$ の積分における $k\leftrightarrow p$ 対称性を用いると：

$$
\begin{aligned}
\{\cdots\}&=\mathcal W_-(n_1^+n_2^++n_1^-n_2^-)+\mathcal W_+(n_1^+n_2^-+n_1^-n_2^+)
-2n_1\frac{n_3}q\big[\mathcal W_-(E_k-E_p)-\mathcal W_+(E_k+E_p)\big],\\
[\cdots]&=-2E_p+2M^2\Big[\frac{E_k-E_p}{(E_k-E_p)^2-q^2}+\frac{E_k+E_p}{(E_k+E_p)^2-q^2}\Big]
=-2E_p\Big[1+\underbrace{\frac{M^2\,\vec k\cdot\vec q}{(\vec k\cdot\vec q)^2-q^2E_k^2}}_{(*)}\Big].
\end{aligned}
$$

$(*)$ この項について：$d^3p\Rightarrow d^3q=d^3(p-k)$ と変数変換すると、$\vec k\cdot\vec q$ は $\vec q$ について奇関数であるから、積分は消える（integral vanishes）。したがって

$$
\begin{aligned}
\ln Z_I^{(2)}&=-\frac{e^2}2\frac VT\int\frac{d^3k}{(2\pi)^3}\frac{d^3p}{(2\pi)^3}\frac1{E_kE_p}
\times\big[\mathcal W_-(n_1^+n_2^++n_1^-n_2^-)+\mathcal W_+(n_1^+n_2^-+n_1^-n_2^+)\big]\\
&\quad-2e^2\frac VT\underbrace{\int\frac{d^3k}{(2\pi)^3}\frac{n_1}{E_k}}_{(**)}\ \underbrace{\int\frac{d^3q}{(2\pi)^3}\frac{n_3}q}_{=\,T^2/12},
\end{aligned}
$$

$(**)$ $\downarrow M\ll k$：$\displaystyle\int\frac{d^3k}{(2\pi)^3}\frac{n_F(k-\mu)+n_F(k+\mu)}k=\frac{T^2}{12}+\frac{\mu^2}{4\pi^2}$。

$M\to0$ のとき

$$
\mathcal W_-(n_1^+n_2^++n_1^-n_2^-)+\mathcal W_+(n_1^+n_2^-+n_1^-n_2^+)\longrightarrow n_1^+n_2^++n_1^-n_2^-+n_1^+n_2^-+n_1^-n_2^+=n_1n_2,
$$

したがって

$$
\int\frac{d^3k}{(2\pi)^3}\int\frac{d^3p}{(2\pi)^3}\frac{n_1n_2}{kp}=\Big(\int\frac{d^3k}{(2\pi)^3}\frac{n_1}k\Big)^2=\Big(\frac{T^2}{12}+\frac{\mu^2}{4\pi^2}\Big)^2.
$$

>
> $$\begin{aligned} \Rightarrow\ \ln Z_I^{(2)}&=-\frac{e^2}2\frac VT\Big(\frac{T^2}{12}+\frac{\mu^2}{4\pi^2}\Big)^2-2e^2\frac VT\Big(\frac{T^2}{12}+\frac{\mu^2}{4\pi^2}\Big)\frac{T^2}{12}\\ &=-\frac{e^2}{288}\frac VT\Big(5T^4+\frac{18}{\pi^2}T^2\mu^2+\frac9{\pi^4}\mu^4\Big)\qquad(M\ll k). \end{aligned}$$
>

## 9　QCD

新しい量子数：カラー（color）**カラーゲージ群（color gauge group）：$SU(3)$**

$SU(N_c)$ の場合を解析する

$$
\text{生成子：}\ [T^a,T^b]=i\underbrace{f^{abc}}_{\text{群の構造定数}}T^c,\qquad a,b,c=1,2,\cdots,N_c^2-1,
$$

$$
\mathcal L_{\rm QCD}=\sum_{f=1}^{N_f}\sum_{i=1}^{N_c}\bar\psi_i^f(iD\!\!\!/-M_f)\psi_i^f-\frac14F^{a\mu\nu}F^a_{\mu\nu}.
$$

$\psi_i^f$：$SU(N_c)$ 表現に属するクォーク場、カラー添字 $i\in\{1,2,\cdots,N_c\}$；

$F^a_{\mu\nu}$：ゲージ場 $A^\mu_a$ $\to$ カラーは随伴表現（adjoint representation）に属する、$a\in\{1,2,\cdots,N_c^2-1\}$。

$$
F^a_{\mu\nu}=\partial_\mu A^a_\nu-\partial_\nu A^a_\mu+gf_{abc}A^b_\mu A^c_\nu,\qquad D_\mu=\partial_\mu-igA^a_\mu T_a .
$$

無限小の局所ゲージ変換（local gauge transformation）$\alpha^a(X)$：

$$
\begin{aligned}
A^a_\mu&\longrightarrow A^a_\mu+gf^{abc}A^b_\mu\alpha^c+\partial_\mu\alpha^a,\\
F^a_{\mu\nu}&\longrightarrow F^a_{\mu\nu}+gf^{abc}F^b_{\mu\nu}\alpha^c,\qquad\text{ただし }F^a_{\mu\nu}F^{a\mu\nu}\text{ は不変}.
\end{aligned}
$$

クォーク–グルーオン相互作用（quark–gluon interaction）項を不変に保つには、次のようにすればよい

$$
\psi\longrightarrow\exp(igT^a\alpha^a)\psi .
$$

## 9.1　QCD の量子化

QED と同様である。

$$
Z=\int\mathcal D\bar\psi\,\mathcal D\psi\,\mathcal DA\,\delta\big[G[A^a_\mu]\big]\det\Big(\frac{\delta G[A^a_\mu]}{\delta\alpha^c}\Big)\exp\Big[\int_X\big(\mathcal L_{\rm QCD}+\bar\psi\mu\gamma^0\psi\big)\Big].
$$

共変ゲージ（covariant gauge）：$G[A^a_\mu]=\partial^\mu A^a_\mu-f^a(X)=0$。**無限小ゲージ変換を施すと**

$$
\begin{aligned}
A^a_\mu&\longrightarrow A^a_\mu+gf^{abc}A^b_\mu\alpha^c+\partial_\mu\alpha^a,\\
G[A^a_\mu]&\longrightarrow\partial^\mu\big(A^a_\mu+gf^{abc}A^b_\mu\alpha^c+\partial_\mu\alpha^a\big)-f^a,\\
\Rightarrow\ \frac{\delta G[A^a_\mu]}{\delta\alpha^c}&=\big(\Box\,\delta^{ac}+gf^{abc}\partial^\mu(A^b_\mu\cdots)\big)\delta^{(4)}(X-Y)\equiv M^{ac}_{XY}.
\end{aligned}
$$

（$\Box\delta^{ac}$ は $\partial^\mu\partial_\mu\alpha^a$ から来る。）

QED と同様に、熱力学に影響しない補助因子 $\exp\big(-\frac1{2\xi}\int_Xf_a^2\big)$ を導入し、$f^a$ について経路積分を行う：

$$
\begin{aligned}
Z&=\int\mathcal D\bar\psi\,\mathcal D\psi\,\mathcal DA\,\underbrace{\det M^{ac}_{XY}}_{\text{ゴースト場を導入}}\exp\Big\{\int_X\mathcal L+\bar\psi\mu\gamma^0\psi-\frac1{2\xi}(\partial^\mu A_\mu)^2\Big\}\\
&=\int\mathcal D\bar\psi\,\mathcal D\psi\,\mathcal DA\,\mathcal D\bar C\,\mathcal DC\,\exp\Big\{\int_X\mathcal L_{\rm eff}\Big\},
\end{aligned}
$$

>
> $$\mathcal L_{\rm eff}=\mathcal L_{\rm QCD}+\bar\psi\mu\gamma^0\psi-\frac1{2\xi}(\partial^\mu A_\mu)^2+(\partial^\mu\bar C_a)(\partial_\mu C_a) +\underline{gf^{abc}(\partial_\mu\bar C_a)A^\mu_bC_c}.$$
>

下線を引いた項：ゴースト場はグルーオンと結合（coupling）しているので、摂動計算（perturbative calculation）ではゴースト場の寄与を必ず考慮しなければならない。

## 9.2　Hot QCD のファインマン則

\(i\) クォーク–グルーオン頂点

![図 29](/posts/finite-temperature-qft-note-6/fig_29.png)

\(ii\) ゴースト–グルーオン頂点

![図 30](/posts/finite-temperature-qft-note-6/fig_30.png)

\(iii\) 3 グルーオン頂点

![図 31](/posts/finite-temperature-qft-note-6/fig_31.png)

\(iv\)

![図 32](/posts/finite-temperature-qft-note-6/fig_32.png)

各頂点でエネルギー・運動量が保存する。

\(v\) 伝播関数

$$
\big[S_0(K)\big]^{fg}_{\alpha\beta,ij}=\underbrace{\big[S_0(K)\big]_{\alpha\beta}}_{\text{電子と同じ形}}\delta_{ij}\delta_{fg},\qquad
\big[\Delta_0^{\mu\nu}(K)\big]_{ab}=\underbrace{\Delta_0^{\mu\nu}(K)}_{\text{光子と同じ形}}\delta_{ab},\quad\Delta_0^{\mu\nu}=-g^{\mu\nu}\Delta_0(K).
$$

ゴースト場の伝播関数：

![図 33](/posts/finite-temperature-qft-note-6/fig_33.png)

随伴表現のカラーを運ぶ。

\(vi\) 各ゴーストループ $\Rightarrow$ 因子 $(-1)$。ゴースト場はフェルミオン的な場（fermionic field）だからである。

#### 最低次

![図 34](/posts/finite-temperature-qft-note-6/fig_34.png)

## 10　くりこみ

有限温度（finite temperature）は新しい UV 発散を持ち込まない；UV 発散は $T=\mu=0$ の真空においてすでにくりこまれているはずである。  
**これまでの章では、質量と結合定数（mass & coupling）はすでにくりこみが済んでいるものとみなし、UV 発散項（UV divergent term）をそのまま捨てていた。**

$\phi^4$ 理論における $O(\lambda)$ 項、および QED における $O(e^2)$ 項には、2 種類の UV 発散がある：(1) $T$ に依存しないもの(2) $T$ に依存するもの。

主張：真空においてくりこみの手続きが適切に行われていれば、UV 発散する $T$ 依存項は消えるはずである。

$\phi^4$ 理論を例にとり、$O(\lambda)$ 項について：

$$
\begin{aligned}
\ln Z_I^{(1)}&=-3\lambda\frac VT\int\frac{d^3k}{(2\pi)^3}\int\frac{d^3p}{(2\pi)^3}\frac{\big[1+2n_B(E_k)\big]\big[1+2n_B(E_p)\big]}{4E_kE_p}\\
&=-3\lambda\frac VT\int\frac{d^3k}{(2\pi)^3}\int\frac{d^3p}{(2\pi)^3}\frac{\overbrace{1}^{\text{}T\text{ 非依存の UV 発散}}+\overbrace{2n_B(E_k)+2n_B(E_p)}^{\text{}T\text{ 依存の UV 発散}}}{4E_kE_p}\\
&\quad-3\lambda\frac VT\int\frac{d^3k}{(2\pi)^3}\int\frac{d^3p}{(2\pi)^3}\frac{n_B(E_k)n_B(E_p)}{E_kE_p}.
\end{aligned}
$$

くりこみ可能な理論において、自由エネルギー密度 $f(T)$ をくりこまれたパラメータ（物理的なパラメータ）で表し直せば、発散が摂動の各次数ごとに消えることを示そう。この手続きは $T=0$ の場合とまったく同じである。

$$
\Omega(T,V)\big|_{\mu=0}=F(T,V)=-T\ln Z,\qquad f(T)=\lim_{V\to\infty}\frac1VF(T,V).
$$

したがって

$$
f(T)=\underbrace{J(m,T)}_{\text{自由場の結果}}+3\lambda\underbrace{\big[I(m,T)\big]^2}_{O(\lambda)\text{ の項}}+O(\lambda^2),
$$

<strong>$m$ は質量であり、</strong>この物質の性質を記述する（$T$ 以外では唯一の）パラメータである。

$$
\begin{aligned}
J(m,T)&\equiv\int\frac{d^3k}{(2\pi)^3}\Big[\frac{E_k}2+T\ln\big(1-e^{-\beta E_k}\big)\Big]
=T\sum_n\int\frac{d^3k}{(2\pi)^3}\Big[\frac12\ln(\omega_n^2+E_k^2)-\text{const}\Big],\\
I(m,T)&\equiv\frac1m\frac d{dm}J(m,T)=\int\frac{d^3k}{(2\pi)^3}\frac1{2E_k}\big[1+2n_B(E_k)\big]
=T\sum_n\int\frac{d^3k}{(2\pi)^3}\frac1{\omega_n^2+E_k^2}.
\end{aligned}
$$

$J$、$I$ は $T$ に依存しない部分と $T$ に依存する部分に分けられる：

$$
\begin{aligned}
J(m,T)&=J_0(m)+J_T(m,T), & I(m,T)&=I_0(m)+I_T(m,T),\\
J_0(m)&=\int\frac{d^3k}{(2\pi)^3}\frac{E_k}2\quad\text{発散}, & I_0(m)&=\frac1m\frac d{dm}J_0(m)=\int\frac{d^3k}{(2\pi)^3}\frac1{2E_k}\quad\text{発散},\\
J_T(m,T)&=T\int\frac{d^3k}{(2\pi)^3}\ln\big(1-e^{-\beta E_k}\big), & I_T(m,T)&=\frac1m\frac d{dm}J_T(m,T)=\int\frac{d^3k}{(2\pi)^3}\frac{n_B(E_k)}{E_k}.
\end{aligned}
$$

$k\to\infty$：$e^{-\beta E_k}\to e^{-\beta k}$、$\ln(1-e^{-\beta E_k})\to-e^{-\beta k}$、$J_T\to\int^\infty k^2dk\,e^{-\beta k}$ は収束する；$I_T\to\int^\infty\frac1k\cdot\frac1{e^{\beta k}}\cdot k^2dk$ も収束する。

## 10.1　正則化

真空部分：$J_0$、$I_0$ は UV 発散する。

ここでは **次元正則化**（dimensional regularization scheme）を用いる。次元を $d$ とする：

$$
J_0(m)=\int\frac{d^dk}{(2\pi)^d}\frac{E_k}2,\qquad I_0(m)=\int\frac{d^dk}{(2\pi)^d}\frac1{2E_k}.
$$

$d=3-2\epsilon$ とおき、一般的な積分（generic integral）を定義する

$$
\Phi(m,d,A)\equiv\int\frac{d^dk}{(2\pi)^d}\frac1{(|\vec k|^2+m^2)^A}.
$$

球対称性により、角度部分を積分すると

$$
d^dk=\frac{\pi^{d/2}}{\Gamma(d/2)}(k^2)^{\frac{d-2}2}d(k^2),
$$

$$
\begin{aligned}
\Phi(m,d,A)&=\frac{\pi^{d/2}}{\Gamma(\frac d2)}\frac1{(2\pi)^d}\int_0^\infty d(k^2)\,(k^2)^{\frac{d-2}2}(k^2+m^2)^{-A}\\
\big(k^2=m^2t\big)\quad&=\frac{m^{d-2A}}{\Gamma(d/2)(4\pi)^{d/2}}\int_0^\infty dt\,t^{\frac d2-1}(1+t)^{-A}\\
\big(t=\tfrac1s-1\big)\quad&=\frac{m^{d-2A}}{\Gamma(\frac d2)(4\pi)^{d/2}}\int_0^1ds\,s^{A-\frac d2-1}(1-s)^{\frac d2-1}
=\frac{m^{d-2A}}{\Gamma(\frac d2)(4\pi)^{d/2}}\underbrace{B\Big(A-\frac d2,\frac d2\Big)}_{\text{ベータ関数}}.
\end{aligned}
$$

$B(p,q)=\dfrac{\Gamma(p)\Gamma(q)}{\Gamma(p+q)}$ より

>
> $$\Phi(m,d,A)=\frac1{(4\pi)^{d/2}}\frac{\Gamma(A-\frac d2)}{\Gamma(A)}\frac1{(m^2)^{A-\frac d2}}.$$
>

$\Phi(m,d,A)$ を用いると

$$
\begin{aligned}
J_0(m)&=\int\frac{d^dk}{(2\pi)^d}\frac{E_k}2=\frac12\int\frac{d^dk}{(2\pi)^d}(m^2+k^2)^{1/2}
=\frac12\Phi\Big(m,d=3-2\epsilon,A=-\frac12\Big)\\
&=\frac12\frac1{(4\pi)^{d/2}}\frac{\Gamma(-2+\epsilon)}{\Gamma(-\frac12)}\frac1{(m^2)^{A-\frac d2}}.
\end{aligned}
$$

**$\Gamma(s+1)=s\Gamma(s)$ を用いると：**

$$
\begin{aligned}
\Gamma(-2+\epsilon)&=\frac1{(-2+\epsilon)(-1+\epsilon)\epsilon}\Gamma(1+\epsilon)=\frac1{2\epsilon}\Big(1+\frac\epsilon2\Big)(1+\epsilon)(1-\gamma_E\epsilon)+O(\epsilon),\\
\Gamma\Big(-\frac12\Big)&=\frac1{-\frac12}\Gamma\Big(\frac12\Big)=-2\sqrt\pi,\\
\frac1{(4\pi)^{d/2}}&=(4\pi)^{-\frac32+\epsilon}=\frac{2\sqrt\pi}{(4\pi)^2}\big[1+\epsilon\ln(4\pi)\big]+O(\epsilon^2),\\
\frac1{(m^2)^{A-\frac d2}}&=(m^2)^{2-\epsilon}=m^4\underbrace{\mu^{-2\epsilon}}_{(*)}\Big(\frac{\mu^2}{m^2}\Big)^\epsilon=m^4\mu^{-2\epsilon}\Big(1+\epsilon\ln\frac{\mu^2}{m^2}\Big)+O(\epsilon^2).
\end{aligned}
$$

**$(*)$ ここでくりこみスケールパラメータ（renormalization scale parameter）$\mu$ を導入した。**

$$
\begin{aligned}
\text{まとめると}\quad J_0(m)&=\frac12\frac1{(4\pi)^{d/2}}\frac{\Gamma(-2+\epsilon)}{\Gamma(-\frac12)}\frac1{(m^2)^{A-\frac d2}}\\
&=\frac12\Big\{\frac{2\sqrt\pi}{(4\pi)^2}\big[1+\epsilon\ln(4\pi)\big]+O(\epsilon^2)\Big\}
\frac{\frac1{2\epsilon}(1+\frac\epsilon2)(1+\epsilon)(1-\gamma_E\epsilon)+O(\epsilon)}{-2\sqrt\pi}\\
&\qquad\times\Big\{m^4\mu^{-2\epsilon}\Big(1+\epsilon\ln\frac{\mu^2}{m^2}\Big)+O(\epsilon^2)\Big\}\\
&=-\frac{m^4\mu^{-2\epsilon}}{64\pi^2}\Big[\frac1\epsilon+\ln\frac{\mu^2}{m^2}+\ln(4\pi)-\gamma_E+\frac32+O(\epsilon)\Big].
\end{aligned}
$$

$\overline{\rm MS}$ スキームを導入してさらに簡単にする：$\ln\bar\mu^2\equiv\ln\mu^2+\ln(4\pi)-\gamma_E$

>
> $$\begin{aligned} \Rightarrow\ J_0(m)&=-\frac{m^4\mu^{-2\epsilon}}{64\pi^2}\Big[\frac1\epsilon+\ln\frac{\bar\mu^2}{m^2}+\frac32+O(\epsilon)\Big],\\ I_0(m)&=\frac1m\frac d{dm}J_0(m)=-\frac{m^2\mu^{-2\epsilon}}{16\pi^2}\Big[\frac1\epsilon+\ln\frac{\bar\mu^2}{m^2}+1+O(\epsilon)\Big]. \end{aligned}$$
>

$\displaystyle\int_{-\infty}^{+\infty}\frac{dk_4}{2\pi}\frac1{k_4^2+E_k^2}=\frac1{2E_k}$ $\Leftarrow$ $\big(\Phi(m,1,1)=\frac1{2m}\big)$ であるから、$I_0(m)$ は次のようにも書ける

$$
I_0(m)=\int\frac{d^{d+1}k_E}{(2\pi)^{d+1}}\frac1{k_E^2+m^2}=\int\frac{d^dk}{(2\pi)^d}\frac1{2E_k},\qquad\text{}d+1\text{：時空の次元}.
$$

$T=0$ の極限を考える：

$$
I(m,T)=T\sum_n\int\frac{d^dk}{(2\pi)^d}\frac1{\omega_n^2+k^2+m^2},\qquad T\sum_nf(\omega_n)\xrightarrow{T\to0}\int_{-\infty}^{+\infty}\frac{dk_4}{2\pi}f(k_4).
$$

**これは $I(m,T\to0)=I_0(m)=\displaystyle\int\frac{dk_E}{2\pi}\int\frac{d^dk}{(2\pi)^d}\frac1{k_E^2+E_k^2}$ を意味する**（$k_E^2+E_k^2=k_E^2+\vec k^2+m^2$）。すなわち上の $I_0(m)$ の表式である。

## 10.2　くりこみ群の一般的な議論

Q：物理的なパラメータとは？ $m,\lambda$ は測定可能か？

ここで $m^2,\lambda$ を $m_B^2,\lambda_B$ と書き、裸のパラメータ（bare parameter、くりこまれていないパラメータ）とする **$\to$ 理論の中にのみ現れる**；  
これに対応して、くりこまれたパラメータ（renormalized parameter）$m_R^2,\lambda_R$ を導入する **$\to$ 物理量（physical quantities）と結びつく**。

$\lambda_R\ll1$ のとき $m_R\to m_B$、$\lambda_R\to\lambda_B$ となるべきであるから、**$m_B,\lambda_B$ と $m_R,\lambda_R$ の関係を Taylor 級数で表すことができる：**

$$
\begin{cases}
m_B^2=m_R^2+\lambda_Rg^{(1)}(m_R^2)+O(\lambda_R^2),\\
\lambda_B=\lambda_R+\lambda_R^2h^{(1)}(m_R^2)+O(\lambda_R^3).
\end{cases}
$$

注意：$m_R,\lambda_R$ は $T=0$ で定義される。

**$g^{(1)},h^{(1)}$ は正則化を取り除く（$\epsilon\to0$）ときに発散するはずである（例えば $\propto1/\epsilon$ の極が現れる）。**  
しかし $\epsilon$ が非零であれば $g^{(1)},h^{(1)}$ は常に有限であり、Taylor 展開が成り立つとみなせる。

まとめ：**物理的な（くりこまれた）パラメータ $m_R,\lambda_R$ を用いて、もともと仮想的な（imaginary）パラメータ $m_B,\lambda_B$ を表した。**

ここで、これまでの計算における裸のパラメータをくりこまれたパラメータで置き換える：

$$
\begin{aligned}
f(T)&=J\big(m(m_R,\lambda_R),T\big)+3\lambda(m_R,\lambda_R)\big[I\big(m(m_R,\lambda_R),T\big)\big]^2+O\big(\lambda^2(m_R,\lambda_R)\big)\\
&=\phi^{(0)}(m_R^2,T)+\lambda_R\underbrace{\Big[\phi^{(1)}(m_R^2,T)+\frac{\partial\phi^{(0)}(m_R^2,T)}{\partial m_R^2}g^{(1)}(m_R^2)\Big]}_{\text{次数 }O(\lambda_R)\text{ までは質量のみくりこみが必要}}+O(\lambda_R^2),
\end{aligned}
$$

**ここで $\phi^{(0)},\phi^{(1)}$ は裸のパラメータによる摂動計算から得られる：**

$$
f(T)=\phi^{(0)}(m_B^2,T)+\lambda_B\phi^{(1)}(m_B^2,T)+O(\lambda_B^2).
$$

<strong>まとめ：</strong>一般的な議論を経て、裸のパラメータとくりこみ群のパラメータ（RG para.）の間には一定の関係（特に摂動展開の形の関係）があることを提起した。**$\to$ Q：具体的な関係は？**

## 10.3　くりこみスキーム：極質量スキーム（pole mass scheme）

真に物理的なパラメータ $m_{\rm phy}^2$ を（$O(\lambda_R)$ の次数まで）決めるには、完全伝播関数（full propagator）$D(K)$ を計算しなければならない。

> 定義：完全伝播関数 $D(K)$ の $\vec k=0$ における極 $\Rightarrow m_{\rm phy}^2$。

**自己エネルギー**（self-energy）**$\Pi(K)$ を定義する**：$D^{-1}(K)=D_0^{-1}(K)+\Pi(K)$。完全伝播関数も摂動展開で求めることができる：

![図 35](/posts/finite-temperature-qft-note-6/fig_35.png)

したがって $O(\lambda)$ までで

![図 36](/posts/finite-temperature-qft-note-6/fig_36.png)

*図中の表記：在 = において、考虑） = 考慮）*

$$
D_0^{-1}(K)=m_B^2-K^2=m_B^2+\vec k^2-k_0^2 .
$$

**$\Pi=0$ の自由理論：$\vec k=0$ のとき $D^{-1}=D_0^{-1}=m_B^2-k_0^2$ で、極は $m_B^2$ にある。**

このとき

$$
\begin{aligned}
D^{-1}(k_0,\vec k=0)&=D_0^{-1}(k_0,\vec k=0)+\Pi(k_0,\vec k=0)+O(\lambda_B^2)
=m_B^2-k_0^2-12\lambda_BI_0(m_B)+O(\lambda_B^2),
\end{aligned}
$$

したがって

>
> $$m_{\rm phy}^2=m_B^2-12\lambda_BI_0(m_B)+O(\lambda_B^2)=m_R^2 \quad\xrightarrow{\ \text{逆に解く}\ }\quad m_B^2=m_R^2-12\lambda_RI_0(m_R)+O(\lambda_R^2).$$
>

**これはすべて摂動論が成り立つことが前提である。**  
先の一般的な議論と比較すると：

$$
m_B^2=m_R^2-\lambda_Rg^{(1)}(m_R^2)+O(\lambda_R^2)\quad\Downarrow\quad g^{(1)}(m_R^2)=-12I_0(m_R).
$$

**$d=3-2\epsilon$ の次元正則化では**

$$
I_0(m_R)=-\frac{m_R^2\mu^{-2\epsilon}}{16\pi^2}\Big[\frac1\epsilon+\ln\frac{\bar\mu^2}{m_R^2}+1+O(\epsilon)\Big],
$$

先の一般的な議論と比較すると、**正則化を取り除くとき確かに $1/\epsilon$ の形の極による発散が現れる**

$\downarrow$ これらの発散はくりこみ群（RG）の後、$f(T)$ の中で打ち消し合うと期待できる。

<strong>まとめ：</strong>極質量スキームを用いて具体的なくりこみ群の関係 $m_B=m_B(m_R,\lambda_R)$ を決定した。

## 10.4　$f(T)$ の形を見直す

$$
f(T)=J(m_B,T)+3\lambda_B\big[I(m_B,T)\big]^2+O(\lambda_B^2).
$$

いま極質量スキームにより $m_B^2=m_R^2-12\lambda_RI_0(m_R)+O(\lambda_R^2)$ が得られている。

$$
I(m,T)=\frac1m\frac d{dm}J(m,T)=2\frac d{dm^2}J(m,T).
$$

**くりこみ群のパラメータのまわりで Taylor 展開する：**

$$
\begin{aligned}
J(m_B,T)&=J(m_R,T)+(m_B^2-m_R^2)\frac{\partial J(m_R,T)}{\partial m_R^2}+O(\lambda_R^2)\\
&=J(m_R,T)+\big(-12\lambda_RI_0(m_R)\big)\Big(\frac12I(m,T)\Big)+O(\lambda_R^2)\\
&=J(m_R,T)-6\lambda_R\underbrace{I_0(m_R)}_{T\text{ 非依存部分}}I(m_R,T),\\
\lambda_B\big[I(m_B,T)\big]^2&=\lambda_R\big[I(m_R,T)\big]^2+O(\lambda_R^2).
\end{aligned}
$$

したがって

$$
\begin{aligned}
f(T)&=J(m_R,T)-6\lambda_RI_0(m_R)I(m_R,T)+3\lambda_R\big[I(m_R,T)\big]^2+O(\lambda_R^2)\\
&=J(m_R,T)+3\lambda_R\big[I^2(m_R,T)-2I_0(m_R)I(m_R,T)\big]+O(\lambda_R^2).
\end{aligned}
$$

**いま、くりこみ群のパラメータで表した $O(\lambda_R)$ 項が有限であることを示せる。これでくりこみ群の役目は果たされた：物理的なパラメータに取り替えれば、無限大は自動的に消える。**

#### $O(\lambda_R)$ までの有限性の証明：

$$
J(m,T)=J_0(m)+J_T(m),\qquad I(m,T)=I_0(m)+I_T(m),
$$

$$
\begin{aligned}
I^2(m_R,T)-2I_0(m_R)I(m_R,T)&=\big[I_0(m_R)+I_T(m_R)\big]^2-2I_0(m_R)\big[I_0(m_R)+I_T(m_R)\big]\\
&=-I_0^2(m_R)+I_T^2(m_R).
\end{aligned}
$$

したがって

>
> $$\begin{aligned} f(T)&=J(m_R,T)+3\lambda_R\big[I^2(m_R,T)-2I_0(m_R)I(m_R,T)\big]+O(\lambda_R^2)\\ &=\underbrace{\big[J_0(m_R)-3\lambda_RI_0^2(m_R)\big]}_{T\text{ 非依存}}+\underbrace{\big[J_T(m_R)+3\lambda_RI_T^2(m_R)\big]}_{T\text{ 依存；RG}\ \Rightarrow\ \text{収束}}+O(\lambda_R^2). \end{aligned}$$
>

裸のパラメータで表した $f(T)$ と比較する：

$$
\begin{aligned}
f(T)&=J(m_B,T)+3\lambda_B\big[I(m_B,T)\big]^2+O(\lambda_B^2)\\
&=\big[J_0(m_B)+J_T(m_B)\big]+3\lambda_B\big[I_0(m_B)+I_T(m_B)\big]^2+O(\lambda_B^2)\\
&=\big(J_0(m_B)+3\lambda_BI_0^2(m_B)\big)+\Big[J_T(m_B)+\underbrace{6\lambda_BI_0(m_B)I_T(m_B)}_{\text{RG なし}\ \Rightarrow\ \text{発散！}}+3\lambda_BI_T^2(m_B)\Big]+O(\lambda_B^2).
\end{aligned}
$$

$J_0(m)=\int\frac{d^3k}{(2\pi)^3}\frac{E_k}2\to$ 発散； $J_T(m,T)=T\int\frac{d^3k}{(2\pi)^3}\ln(1-e^{-\beta E_k})\to$ 収束；  
$I_0(m)=\frac1m\frac d{dm}J_0(m)=\int\frac{d^3k}{(2\pi)^3}\frac1{2E_k}\to$ 発散； $I_T(m,T)=\frac1m\frac d{dm}J_T(m,T)=\int\frac{d^3k}{(2\pi)^3}\frac{n_B(E_k)}{E_k}\to$ 収束。

> **【まとめ】**
>
> くりこみ群（RG）$\Rightarrow$ $T$ に依存する発散は打ち消される！**（真空における 1 ループレベルの質量くりこみ）**

図式的に表すと次のようになる

![図 37](/posts/finite-temperature-qft-note-6/fig_37.png)

**バツ印（cross）は counter term（相殺項）$\delta m^2$ を表す。**

$T$ に依存しない部分は依然として発散するが、熱力学とは無関係であり、重力においてのみ効いてくる。

## 参考文献

1.  何联毅（Lianyi He）. Finite Temperature Field Theory（课程录像）. 清华大学; bilibili BV12b4y1t7Sg.
