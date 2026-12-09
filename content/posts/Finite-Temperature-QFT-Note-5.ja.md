---
title: "😨有限温度場の量子論ノート(5)｜自由場の虚時間経路積分まとめ"
date: 2022-05-03T21:55:55+08:00
draft: false
math: true
tags: ["Finite-Temperature Field Theory", "Quantum Field Theory", "Path Integral", "Handwritten Notes"]
categories: ["Physics Notes"]
---

ゴールデンウィーク（中国の五一連休）を利用して、有限温度場の理論と物性場の理論の基礎を復習し直した。

<!--more-->

一般に、前者すなわち有限温度場の理論（Finite Temperature Field Theory, FTFT）は相対論的に共変な場に重きを置き、そこで用いる経路積分は field と canonical conjugate field（正準共役場）についての積分、つまり量子力学（0+1 次元の場の量子論）の経路積分における x と p の積分に相当する。後者は非相対論的な分散関係をもつ場をより重視し、いわゆる coherent state（コヒーレント状態）で構成した単位演算子 $\mathbf{1}$ を、前者と同様に虚時間の各微小区間の伝播子の間に挿入する。

実はこの二つは互いに通じ合う方法である。coherent state で構成した単位行列の本質は、canonical conjugate field と field の内積の部分を先に計算しておくことにあり、量子力学（0+1 次元の場の量子論）の経路積分における $\langle p_i | x_i \rangle = e^{-i p_i x_i}$ のような「つなぎの項」が得られる。これは coherent state の完全性関係 $\mathbf{1} = \int \Pi_i \frac{d \bar{\psi_i} d \psi_i}{\pi} | \psi \rangle \langle \psi | e^{-\sum_i \bar{\psi_i} \psi_i}$ の指数部分 $e^{-\sum_i \bar{\psi_i} \psi_i}$ に直接対応している。ここで虚数単位 i が一つ足りないのは、このとき $i \bar{\psi_i}$ が $\psi_i$ 場の canonical conjugate field だからである。しかしこうして i の因子を括り出すと、 $\psi_i$ と $\bar{\psi_i}$ はそのまま消滅演算子 $a_i$ と生成演算子 $a_i^\dagger$ の固有状態になる。そのため経路積分を行う際に、 $\hat{\mathcal{H}} = \mathcal{H}(a_i,\ a_i^\dagger)$ をそのまま $\mathcal{H}(\psi_i,\ \bar{\psi_i})$ に置き換えることができる。物性物理では $\hat{\mathcal{H}} = \mathcal{H}(a_i,\ a_i^\dagger)$ の形の Hamiltonian のほうがよく現れるので、coherent state による経路積分の方法のほうが便利なのである。

要するに、二つの方法にはそれぞれ長所があり、しかも互いに独立ではない。

その後、実スカラー場、複素スカラー場、Spin-1/2 Dirac 場、Massive Spin-1 Field および Massless Spin-1 Field（電磁場）の経路積分量子化の方法をまとめた。一般的な手順は、まず canonical conjugate field $\Pi$ を積分して熱力学的に無関係な量を出し、次に Fourier 分解によって場の経路積分を独立なモードの多重 Gauss 積分に変え、最後に Matsubara sum（松原和）を求める、というものである。物性場の理論でもさまざまな Matsubara sum を求める場面に出くわす。周回積分と留数定理で Matsubara sum を求める際に用いる補助関数、すなわち Matsubara frequency に極をもち留数が 1 となる関数には、これまで二種類出会った。次式のとおりである：

$$
g(z)=\left\{\begin{array}{ll} \frac{\beta}{\exp (\beta z)-1}, & \text { bosons, } \\ \frac{\beta}{\exp (\beta z)+1}, & \text { fermions, } \end{array} \quad \text { or } g(z)=\begin{array}{rl} \frac{\beta}{3} \operatorname{coth}(\beta z / 2), & \text { bosons, } \\ \frac{\beta}{2} \tanh (\beta z / 2), & \text { fermions, } \end{array}\right.
$$

これを和をとりたい部分に掛け、周回路を変形すれば、和をとる部分の関数の極における留数を Bose/Fermi 分布で重み付けした和に変わる。ただし注意すべきは、周回路を変形する際に用いる補助的な大円弧上の積分が、いつでも 0 になるわけではないことである。例えば mixed representation（混合表示）を求める場合には周回路を柔軟に扱う必要がある。いずれにせよ、その essence は同じである。

---

今回のノートの参考書は以下のとおり。五一の読書リストをそのまま実行したことになる（違う）:

[あなたの五一連休の読書リストは？](https://www.zhihu.com/question/530625597/answer/2466795820)

Condensed Matter Field Theory, Second Edition by Altland Alexander, Simons Ben D.

![](/posts/finite-temperature-qft-note-5/intro_2.jpg)

Finite-temperature field theory principles and applications (Joseph I. Kapusta, Charles Gale)

![](/posts/finite-temperature-qft-note-5/intro_3.jpg)

何联毅（Lianyi He）先生のオンライン講義も参考にした。bilibili にあるので、ワンクリックで一気見できる：

[https://www.bilibili.com/video/BV12b4y1t7Sg](https://www.bilibili.com/video/BV12b4y1t7Sg)

---

ノート本体は以下のとおり：

**手書き原稿（PDF）：**[ftqft_05_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/ftqft_05/ftqft_05_handwritten.pdf)

**LaTeX 組版版（PDF）：**[ftqft_05_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/ftqft_05/ftqft_05_latex.pdf)

> 原文は知乎（中国語）に掲載：<https://zhuanlan.zhihu.com/p/508889318>

---

## 1　虚時間経路積分

$$
Z=\sum_{\text{すべての微視的状態 }R}e^{-(E_R-\sum_{i=1}^M\mu_iN_i)/T}
=\sum_R\langle R|\,e^{-(\hat H-\sum_i\mu_i\hat N_i)/T}\,|R\rangle=\operatorname{Tr}\hat\rho,
\qquad
\langle\hat O\rangle=\frac1Z\operatorname{Tr}\big(\hat O\hat\rho\big).
$$

## 1.1　一粒子状態（Single particle state）

$\beta$ を $N$ 個の区間に分け、$\beta=N\delta\tau$ とする：

$$
\begin{aligned}
Z&=\int dx\,\langle x|e^{-\beta\hat H}|x\rangle
 =\int dx\,\langle x|e^{-\delta\tau\hat H}e^{-\delta\tau\hat H}\cdots e^{-\delta\tau\hat H}|x\rangle\\
&=\int dx\int\prod_{i=1}^N dx_i\,dp_i\ \langle x|p_N\rangle\langle p_N|e^{-\delta\tau\hat H}|x_N\rangle\langle x_N|p_{N-1}\rangle
 \langle p_{N-1}|e^{-\delta\tau\hat H}|x_{N-1}\rangle\langle x_{N-1}|p_{N-2}\rangle\cdots\\
&\qquad\cdots\langle p_1|e^{-\delta\tau\hat H}|x_1\rangle\langle x_1|x\rangle .
\end{aligned}
$$

$\hat H=H(\hat x,\hat p)$ であるから、行列要素 $\langle p|H(\hat x,\hat p)|x\rangle$ は固有値の関数として直接書ける：

$$
\begin{aligned}
Z&=\int dx\int\prod_{i=1}^N\Big(dx_i\,dp_i\,\underbrace{\langle x_{i+1}|p_i\rangle\langle p_i|e^{-\delta\tau\hat H(\hat x,\hat p)}|x_i\rangle}_{
=\frac{1}{2\pi\hbar}e^{ip_ix_{i+1}}\exp(-\delta\tau H(x_i,p_i))\,e^{-ip_ix_i}}\Big)\langle x_1|x\rangle\\
&=\mathcal N\int_{x(\beta)=x(0)}\mathcal D[x(\tau)]\,\mathcal D[p(\tau)]\,\exp\Big\{\int d\tau\,\big[ip\dot x-H(x,p)\big]\Big\}.
\end{aligned}
$$

**Non-relativistic version.** **非相対論的な場合**（non-relativistic version）には、$p(\tau)$ について先に積分できる：

$$
\begin{aligned}
Z&=\mathcal N\int_{x(\beta)=x(0)}\mathcal D[x(\tau)]\,\mathcal D[p(\tau)]\exp\Big\{\int d\tau\Big[ip\dot x-\frac{p^2}{2m}-V(x)\Big]\Big\}\\
&=\mathcal N\int_{x(\beta)=x(0)}\mathcal D[x(\tau)]\Big\{\int\mathcal D[p(\tau)]\exp\Big[\int d\tau\Big(-\frac1{2m}(p-im\dot x)^2\Big)\Big]\Big\}\\
&\qquad\times\exp\Big[\int d\tau\Big(-\frac{m\dot x^2}{2}-V(x)\Big)\Big]\\
&=\mathcal N\int_{x(\beta)=x(0)}\mathcal D[x(\tau)]\exp\Big[-\int_0^\beta d\tau\Big(\frac{m\dot x^2}{2}+V(x)\Big)\Big].
\end{aligned}
$$

ここでは虚時間なので、指数は $\int dt\,L$ にはならない。

## 1.2　具体的に解く：調和振動子

$V(x)=\frac m2\omega^2x^2$。$x(\beta)=x(0)$ を用いて Fourier 展開する：

$$
x(\tau)=\frac1\beta\sum_{n=-\infty}^{+\infty}x_n e^{i\omega_n\tau},
$$

$$
e^{i\omega_n\beta}=1\ \Rightarrow\ \omega_n=\frac{2\pi n}{\beta}\quad\text{（{松原振動数}（Matsubara frequency））}.
$$

$x(\tau)\in\mathbb R\Rightarrow x_n=x_{-n}^*=a_n+ib_n$、したがって

$$
x(\tau)=\frac1\beta\Big\{a_0+\sum_{n=1}^\infty\big[(a_n+ib_n)e^{i\omega_n\tau}+(a_n-ib_n)e^{-i\omega_n\tau}\big]\Big\},
$$

$$
\int_0^\beta d\tau\,x^*(\tau)y(\tau)=\int_0^\beta\frac1{\beta^2}\sum_{n,m}x_n^*y_me^{i(\omega_m-\omega_n)\tau}d\tau=\frac1\beta\sum_nx_ny_{-n}.
$$

よって

$$
\begin{aligned}
Z&=\mathcal N\int da_0\prod_{n=1}^\infty da_n\,db_n\,\exp\Big\{-\frac1\beta\frac m2\sum_n\big[(i\omega_n)(i\omega_{-n})x_nx_{-n}+\omega^2x_nx_{-n}\big]\Big\}\\
&=\mathcal N\int da_0\prod_{n=1}^\infty da_n\,db_n\,\exp\Big\{-\frac m{2\beta}\sum_n(\omega^2+\omega_n^2)(a_n^2+b_n^2)\Big\}\\
&=\mathcal N\int da_0\prod_{n=1}^\infty da_n\,db_n\,\exp\Big\{-\frac m\beta\sum_{n=1}^\infty(\omega^2+\omega_n^2)(a_n^2+b_n^2)-\frac m{2\beta}\omega^2a_0^2\Big\}\\
&=\mathcal N\sqrt{\frac{2\pi\beta}{m\omega^2}}\times\prod_{n=1}^\infty\frac{\pi\beta}{m(\omega^2+\omega_n^2)},
\end{aligned}
$$

ここで Gauss 積分 $\displaystyle\int_{-\infty}^{+\infty}dx\,e^{-\frac12ax^2}=\sqrt{\frac{2\pi}{a}}$ を用いた。 規格化定数は、$\omega=0$ の場合を free particle（自由粒子）と比較して決める。

## 1.3　ボソン場の経路積分（Boson field path integral）

場の演算子の固有状態：

$$
\hat\phi(\vec x,0)|\phi_0\rangle=\phi_0(\vec x)|\phi_0\rangle,\qquad \hat\pi(\vec x,0)|\pi_0\rangle=\pi_0(\vec x)|\pi_0\rangle .
$$

完全基底と内積：

$$
\int\prod_{\vec x}d\phi_0(\vec x)\,|\phi_0\rangle\langle\phi_0|=\mathbb 1,\qquad
\int\prod_{\vec x}\frac{d\pi_0(\vec x)}{2\pi}\,|\pi_0\rangle\langle\pi_0|=\mathbb 1,
$$

$$
\langle\phi_a|\phi_b\rangle=\prod_{\vec x}\delta\big(\phi_a(\vec x)-\phi_b(\vec x)\big)\equiv\delta[\phi_a-\phi_b],\qquad
\langle\pi_a|\pi_b\rangle=\prod_{\vec x}2\pi\delta\big(\pi_a(\vec x)-\pi_b(\vec x)\big),
$$

$$
\langle\phi_a|\pi_b\rangle=\exp\Big[i\int d\vec x\,\pi_b(\vec x)\phi_a(\vec x)\Big].
$$

よって（$\phi_{N+1}\equiv\phi_0$）

$$
\begin{aligned}
Z&=\int\prod_{\vec x}d\phi_0(\vec x)\,\langle\phi_0|e^{-\beta\hat H}|\phi_0\rangle\\
&=\int\prod_{\vec x}d\phi_0(\vec x)\prod_{i=1}^N\frac{d\pi_i(\vec x)\,d\phi_i(\vec x)}{2\pi}\,
\langle\phi_{N+1}|\pi_N\rangle\langle\pi_N|e^{-\delta\tau H}|\phi_N\rangle\cdots\\
&\qquad\cdots\langle\phi_{i+1}|\pi_i\rangle\langle\pi_i|e^{-\delta\tau H}|\phi_i\rangle\cdots
\langle\phi_2|\pi_1\rangle\langle\pi_1|e^{-\delta\tau H}|\phi_1\rangle\langle\phi_1|\phi_0\rangle\\
&=\int\prod_{\vec x}d\phi_0(\vec x)\prod_{i=1}^N\frac{d\pi_i(\vec x)\,d\phi_i(\vec x)}{2\pi}\,
\exp\Big(i\int d\vec x\,\pi_i(\vec x)\big[\phi_{i+1}(\vec x)-\phi_i(\vec x)\big]-\delta\tau\,H[\phi_i,\pi_i]\Big)\\
&=\mathcal N\int_{\phi(\beta)=\phi(0)}\mathcal D[\phi(\vec x,\tau)]\,\mathcal D[\pi(\vec x,\tau)]\,\exp\int_X\big[i\pi\,\partial_\tau\phi-\mathcal H(\phi,\pi)\big],\\
&\qquad \int_X\equiv\int_0^\beta d\tau\int d\vec x,
\end{aligned}
$$

$\mathcal H$ は **ハミルトニアン密度**（Hamiltonian density）である。

free scalar field（自由スカラー場）に対しては：

$$
\mathcal L_0=\tfrac12(\partial\phi)^2-\tfrac12m^2\phi^2=\tfrac12\big[(\partial_t\phi)^2-(\nabla\phi)^2\big]-\tfrac12m^2\phi^2,\qquad
\pi=\frac{\partial\mathcal L}{\partial(\partial_t\phi)}=\partial_t\phi,
$$

$$
\mathcal H_0=\pi\partial_t\phi-\mathcal L=\tfrac12\pi^2+\tfrac12(\nabla\phi)^2+\tfrac12m^2\phi^2 .
$$

Wick 回転 $\tau=it$ を施す。すると指数の中身は

$$
\int_X\big(i\pi\partial_\tau\phi-\mathcal H_0\big)=\int_X\Big(\underbrace{i\pi\partial_\tau\phi-\frac{\pi^2}{2}}_{}-\frac12(\nabla\phi)^2-\frac12m^2\phi^2\Big).
$$

同様に $\pi$ 場を積分で消去できる。平方完成すると

$$
-\frac12\int_X\underbrace{(\pi-i\partial_\tau\phi)^2}_{\pi'^2}
-\int_X\underbrace{\Big[\frac12(\partial_\tau\phi)^2+\frac12(\nabla\phi)^2+\frac12m^2\phi^2\Big]}_{\mathcal L_E}.
$$

したがって $\phi$ 場の積分は

> **【自由スカラー場の虚時間経路積分】**
> 
> $$Z=\mathcal N\int_{\phi(\beta)=\phi(0)}\mathcal D[\phi(\vec x,\tau)]\,\exp\Big[-\int_X\mathcal L_E(\phi)\Big],\qquad \mathcal L_E(\phi)=-\mathcal L_M(\tau\equiv it).$$
>

## 1.4　ボソンのコヒーレント状態によるアプローチ（Bosonic coherent state approach）

上で考えたのは $\hat{\mathcal H}=\mathcal H(\hat\phi,\hat\pi)$ という場の形であり、$\hat\phi,\hat\pi$ の固有値について積分して identity（恒等演算子）を構成した：

$$
\mathbb 1=\int\prod_{\vec x}d\phi_0(\vec x)\,|\phi_0(\vec x)\rangle\langle\phi_0(\vec x)|,\qquad
\mathbb 1=\int\prod_{\vec x}\frac{d\pi_0(\vec x)}{2\pi}\,|\pi_0(\vec x)\rangle\langle\pi_0(\vec x)| .
$$

CMP（物性物理）ではむしろ $\hat{\mathcal H}=\mathcal H(a_i^\dagger,a_i)$ の形に出会うことが多い **$\to$ $a_i^\dagger,a_i$ の固有値について積分して identity を得たい。**

**コヒーレント状態**（coherent state）：$|\phi\rangle=\exp\big(\sum_i\phi_ia_i^\dagger\big)|0\rangle$、したがって $a_i|\phi\rangle=\phi_i|\phi\rangle$； $\langle\theta|\phi\rangle=\exp\big(\sum_i\bar\theta_i\phi_i\big)$。fermionic state（フェルミオン状態）の場合、$\phi_i$ はすべて **Grassmann 数**（Grassmann number）である。

Fock 空間における identity：

$$
\mathbb 1_F=\int\prod_i\frac{d\bar\phi_i\,d\phi_i}{\pi}\,e^{-\sum_i\bar\phi_i\phi_i}\,|\phi\rangle\langle\phi| .
$$

よって（$\zeta=\pm1$ がボソン/フェルミオンに対応）

$$
\begin{aligned}
Z&=\int d(\bar\psi,\psi)\,e^{-\sum_i\bar\psi_i\psi_i}\sum_R\langle R|\psi\rangle\langle\psi|e^{-\beta\hat{\mathcal H}}|R\rangle
 =\int d(\bar\psi,\psi)\,e^{-\sum_i\bar\psi_i\psi_i}\sum_R\langle\zeta\psi|e^{-\beta\hat{\mathcal H}}|R\rangle\langle R|\psi\rangle\\
&=\int d(\bar\psi,\psi)\,e^{-\sum_i\bar\psi_i\psi_i}\langle\zeta\psi|e^{-\beta\mathcal H(a_i^\dagger,a_i)}|\psi\rangle\\
&=\int d(\bar\psi^0,\psi^0)\,e^{-\sum_i\bar\psi^0_i\psi^0_i}\int\prod_{n=1}^Nd(\bar\psi^n,\psi^n)\,
\langle\zeta\psi^0|e^{-\delta\tau\hat{\mathcal H}}|\psi^N\rangle e^{-\sum_i\bar\psi^N_i\psi^N_i}\langle\psi^N|e^{-\delta\tau\hat{\mathcal H}}|\psi^{N-1}\rangle\\
&\qquad\cdots\underbrace{e^{-\sum_i\bar\psi_i^{n+1}\psi_i^{n+1}}\langle\psi^{n+1}|e^{-\delta\tau\hat{\mathcal H}}|\psi^n\rangle}_{
=e^{-\sum_i\bar\psi_i^{n+1}(\psi_i^{n+1}-\psi_i^n)-\delta\tau\mathcal H(\bar\psi^{n+1},\psi^n)}}
\cdots\langle\psi^2|e^{-\delta\tau\hat{\mathcal H}}|\psi^1\rangle e^{-\sum_i\bar\psi^1_i\psi^1_i}\langle\psi^1|\psi^0\rangle .
\end{aligned}
$$

（添字 $i$ は空間の添字とみなせる。）下線部は場の形式と同じ効果を与える。連続極限 $\sum_i\Rightarrow\int d\vec x$、$\sum_n\delta\tau\Rightarrow\int d\tau$ をとると：

$$
Z=\mathcal N\int_{\substack{\psi(\beta)=\zeta\psi(0)\\ \bar\psi(\beta)=\zeta\bar\psi(0)}}\mathcal D\big(\bar\psi(\tau),\psi(\tau)\big)\,
e^{-\int d\tau\,d\vec x\,(\bar\psi\partial_\tau\psi+\mathcal H(\bar\psi,\psi))}
=\mathcal N\int\mathcal D(\bar\psi,\psi)\,e^{-S[\bar\psi,\psi]},
$$

ここで $a^\dagger\to\bar\psi$、$a\to\psi$ である。

> **【コヒーレント状態の経路積分】**
> 
> $$S[\bar\psi,\psi]\equiv\int d\tau\,d\vec x\,\big(\bar\psi\partial_\tau\psi+\mathcal H(\bar\psi,\psi)\big)\quad\text{（{ユークリッド作用}（Euclidean action））},$$
> 
> $$\mathcal L_E[\bar\psi,\psi]\equiv\bar\psi\partial_\tau\psi+\mathcal H(\bar\psi,\psi)\quad\text{（{ユークリッド・ラグランジアン}（Euclidean Lagrangian））}.$$
>

これは $\int\mathcal D\phi\,e^{-\int_X\mathcal L_E(\phi)}$ とは異なる：$\psi$ 場は $\mathrm{Re}\,\psi$ 成分と $\mathrm{Im}\,\psi$ 成分の両方をもつ。

## 2　二種類の identity の関係

<strong>Q：</strong>なぜ「二つの方法」で挿入する identity はあれほど違うのか？<strong>A：</strong>実は互いに通じている。

![図 1](/posts/finite-temperature-qft-note-5/fig_1.png)

*図中の表記：多指标 = 多重添字、也可为连续指标 = 連続添字でもよい*

**(a) 場と共役場**：

$$
\text{Single-particle:}\quad \mathbb 1=\Big(\int dp_i\,|p_i\rangle\langle p_i|\Big)\Big(\int dx_i\,|x_i\rangle\langle x_i|\Big);
$$

$$
\text{Many-body:}\quad \mathbb 1=\Big(\int\prod_i\frac{d\pi_i}{2\pi}|\pi_i\rangle\langle\pi_i|\Big)\Big(\int\prod_i d\phi_i\,|\phi_i\rangle\langle\phi_i|\Big).
$$

$\downarrow$ 二つの積分を一つの積分にまとめ、$\langle p|x\rangle$ を計算しておく。

**(b) コヒーレント状態**：

$$
\text{Single-particle:}\quad \mathbb 1=\Big(\int dp_i\,|p_i\rangle\langle p_i|\Big)\Big(\int dx_i\,|x_i\rangle\langle x_i|\Big)=\int dp_i\,dx_i\,|p_i\rangle\langle x_i|\,\frac{e^{-ip_ix_i}}{\sqrt{2\pi}};
$$

$$
\text{Many-body:}\quad \mathbb 1=\int\prod_i\frac{d\bar\phi_i\,d\phi_i}{\pi}|\phi\rangle\langle\phi|e^{-\sum_i\bar\phi_i\phi_i}
=\int\prod_i\frac{d\mathrm{Re}\phi_i\,d\mathrm{Im}\phi_i}{\pi}|\phi\rangle\langle\phi|e^{-\sum_i\bar\phi_i\phi_i}.
$$

一粒子の式と多体の欄のコヒーレント状態との違い： 指数の中の $i$ が一つ足りない。これは $\bar\phi$ が共役場ではない（共役場は $i\bar\phi$）ため、$i$ が一つずれるのである。

コヒーレント状態は生成・消滅演算子の固有状態なので、$\mathcal H(a_i^\dagger,a_i)\to\mathcal H(\bar\psi,\psi)$ と移るのが便利である。e.g. 2-body interaction（二体相互作用）：

$$
\hat{\mathcal H}(a^\dagger,a)=\sum_{ij}h_{ij}\,a_i^\dagger a_j+\sum_{ijkl}V_{ijkl}\,a_i^\dagger a_j^\dagger a_ka_l
$$

$$
\Rightarrow\ S=\int_0^\beta d\tau\Big[\sum_{ij}\bar\psi_i(\tau)\big[(\partial_\tau-\mu)\delta_{ij}+h_{ij}\big]\psi_j(\tau)
+\sum_{ijkl}V_{ijkl}\,\bar\psi_i(\tau)\bar\psi_j(\tau)\psi_k(\tau)\psi_l(\tau)\Big].
$$

必ずしも連続な空間添字 $\vec x$ を使う必要はない。

## 3　Fourier 変換と松原和

具体的な計算では Fourier transformation（Fourier 変換）を行って積分をモードの和に変える。その際 **松原和**（Matsubara sum）に出くわす。

$$
\begin{cases}
\phi(\vec x,\tau)=\sqrt{\dfrac\beta V}\displaystyle\sum_{n=-\infty}^{+\infty}\sum_{\vec k}e^{i\omega_n\tau+i\vec k\cdot\vec x}\,\tilde\phi(\omega_n,\vec k),\\[3mm]
\pi(\vec x,\tau)=\sqrt{\dfrac1{\beta V}}\displaystyle\sum_{n=-\infty}^{+\infty}\sum_{\vec k}e^{i\omega_n\tau+i\vec k\cdot\vec x}\,\tilde\pi(\omega_n,\vec k).
\end{cases}
$$

記法：$K^\mu=(k_0,\vec k)$、$X^\mu=(x_0,\vec x)$、

$$
k_0=-i\omega_n,\quad x_0=-i\tau=t;\qquad
\omega_n\tau+\vec k\cdot\vec x=-k_0x_0+\vec k\cdot\vec x=-K_\mu X^\mu\equiv-K\cdot X,
$$

$$
\sum_{n=-\infty}^{+\infty}\sum_{\vec k}\equiv\sum_K,\qquad \phi(\tau,\vec x)\equiv\phi(X),\qquad \tilde\phi(\omega_n,\vec k)\equiv\phi_K,\qquad \tilde\pi(\omega_n,\vec k)\equiv\pi_K .
$$

> **【Fourier 展開と直交完全性】**
> 
> $$\phi(X)=\sqrt{\frac\beta V}\sum_Ke^{-iK\cdot X}\phi_K,\qquad \pi(X)=\sqrt{\frac1{\beta V}}\sum_Ke^{-iK\cdot X}\pi_K ;$$
> 
> $$\int_Xe^{-i(K+Q)\cdot X}=\int_0^\beta d\tau\,e^{i(\omega_n+\omega_m)\tau}\int_Vd^3x\,e^{i(\vec k+\vec q)\cdot\vec x} =\beta V\,\delta_{n,-m}\,\delta^{(3)}_{\vec k,-\vec q}=\beta V\,\delta^{(4)}_{K,-Q},$$
> 
> $$\sum_Ke^{-iK\cdot X}=\beta V\,\delta^{(3)}(\vec x)\sum_{m=-\infty}^{+\infty}\delta(\tau-m\beta).$$
>

$\tau$ の積分領域が $(0,\beta)$ のときは $\delta(\tau)$ だけが残りうる。

**$\triangle$ ここで $\pi$ 場が展開できるということは、$\pi$ 場にも PBC（周期境界条件）を課したことを意味する。**

**次元.** 自然単位系 $\hbar=c=k_B=1$。$S=\int d\tau\int_Vd^3x\,\mathcal L_0$ は無次元（dimensionless）である。

$$
[\tau]=[\vec x]=\mathrm{MeV}^{-1}\ \ (k_BT,\ \hbar c/\lambda),\qquad [\mathcal L_0]=\mathrm{MeV}^4 ;
$$

$$
\mathcal L_0=\tfrac12\partial_\mu\phi\,\partial^\mu\phi-\tfrac12m^2\phi^2:\quad [m]=[\partial_\mu]=\mathrm{MeV},\quad[\phi]=\mathrm{MeV},
$$

$$
[\pi]=\Big[\frac{\partial\mathcal L_0}{\partial(\partial_\tau\phi)}\Big]=\frac{\mathrm{MeV}^4}{\mathrm{MeV}\cdot\mathrm{MeV}}=\mathrm{MeV}^2 .
$$

## 4　時空の離散化と規格化定数

Space-time（時空）の離散化：

$$
V/T=L^3/T=(Ma)^3N\varepsilon,\qquad(\vec x,\tau)=(\vec na,\ j\varepsilon),
$$

空間の各方向を $M$ 等分し、虚時間を $N$ 等分する。いまや場 $\phi,\pi$ は格子点上で定義される：$\phi(\vec x,\tau)=\phi(\vec na,j\varepsilon)\equiv\phi_{j,\vec n}$。

$$
\begin{aligned}
Z&=\mathcal N\int\mathcal D\pi(\vec x,\tau)\int_{\text{PBC}}\mathcal D\phi(\vec x,\tau)\,\exp\Big\{\int_X\big(\pi\,i\partial_\tau\phi-\mathcal H\big)\Big\}\\
&=\mathcal N\int\prod_{j=1}^N\prod_{\vec n}\frac{d\pi_{j,\vec n}}{2\pi}\int\prod_{j=0}^N\prod_{\vec n}d\phi_{j,\vec n}\ \delta^{(M^3)}(\phi_{0,\vec n}-\phi_{N,\vec n})\\
&\qquad\times\exp\Big\{\sum_{l=1}^N\varepsilon\sum_{\vec m}a^3\Big[i\pi_{l,\vec m}\frac{\phi_{l,\vec m}-\phi_{l-1,\vec m}}{\varepsilon}-\mathcal H_{l,\vec m}\Big]\Big\}.
\end{aligned}
$$

このとき $\pi$ 場には PBC がない。$\phi$ は $j=0$ と $j=N$ があるからこそ PBC をもち、$\delta^{(M^3)}$ が $\phi$ 場の PBC の制約を導入している。 ここで

$$
\mathcal H_{l,\vec m}=\frac12\pi_{l,\vec m}^2+\frac12\sum_{i=x,y,z}\Big(\frac{\phi_{l,\vec m}-\phi_{l,\vec m-\vec e_i}}{a}\Big)^2+\frac{m^2}{2}\phi_{l,\vec m}^2 .
$$

Review（復習）：$\pi\to\pi'$ と変数変換する。すると指数の中身は

$$
\int_X\big(i\pi\partial_\tau\phi-\mathcal H_0\big)=\int_X\Big(i\pi\partial_\tau\phi-\frac{\pi^2}{2}-\frac12(\nabla\phi)^2-\frac12m^2\phi^2\Big)
$$

$$
=-\frac12\int_X\underbrace{(\pi-i\partial_\tau\phi)^2}_{\pi'^2}-\int_X\underbrace{\Big[\frac12(\partial_\tau\phi)^2+\frac12(\nabla\phi)^2+\frac12m^2\phi^2\Big]}_{\mathcal L_E}.
$$

離散版：$\displaystyle\pi'_{l,\vec m}=\pi_{l,\vec m}-i\,\frac{\phi_{l,\vec m}-\phi_{l-1,\vec m}}{\varepsilon}$。

$$
\begin{aligned}
Z_0&=\mathcal N\int\prod_{j=1}^N\prod_{\vec n}\frac{d\pi_{j,\vec n}}{2\pi}\int\prod_{j=0}^N\prod_{\vec n}d\phi_{j,\vec n}\,\delta^{(M^3)}(\phi_{0,\vec n}-\phi_{N,\vec n})\\
&\qquad\times\exp\Big\{\sum_{l=1}^N\varepsilon\sum_{\vec m}a^3\Big[i\pi_{l,\vec m}\frac{\phi_{l,\vec m}-\phi_{l-1,\vec m}}{\varepsilon}-\mathcal H_{l,\vec m}\Big]\Big\}\\
&=\mathcal N\int\prod_{j=1}^N\prod_{\vec n}\frac{d\pi_{j,\vec n}}{2\pi}\,
\exp\Big\{-\frac12\sum_{l,\vec m}\varepsilon a^3\Big(\pi_{l,\vec m}-i\frac{\phi_{l,\vec m}-\phi_{l-1,\vec m}}{\varepsilon}\Big)^2\Big\}\\
&\qquad\times\int\prod_{j=0}^N\prod_{\vec n}d\phi_{j,\vec n}\,\delta^{(M^3)}(\phi_{0,\vec n}-\phi_{N,\vec n})\,\exp\Big\{-\frac12\sum_{l,\vec m}W_{l,\vec m}\Big\}.
\end{aligned}
$$

離散化した $\pi'$ 場の Gauss 積分から

$$
Z_0=\mathcal N\,(2\pi\varepsilon a^3)^{-NM^3/2}\int\prod_{j=0}^N\prod_{\vec n}d\phi_{j,\vec n}\,\delta^{(M^3)}(\phi_{0,\vec n}-\phi_{N,\vec n})\,\exp\Big\{-\frac12\sum_{l,\vec m}W_{l,\vec m}\Big\}.
$$

$\mathcal N\equiv\mathcal N_\pi\mathcal N_\phi$ とし、$\mathcal N_\pi=(2\pi\varepsilon a^3)^{NM^3/2}$ とおけば、$\pi'$ 場の積分定数と打ち消し合う。したがって

$$
Z_0=\mathcal N_\phi\int\prod_{j=0}^N\prod_{\vec n}d\phi_{j,\vec n}\,\delta^{(M^3)}(\phi_{0,\vec n}-\phi_{N,\vec n})\,\exp\Big\{-\frac12\sum_{l,\vec m}W_{l,\vec m}\Big\},
$$

$$
W_{l,\vec m}=\frac{a^3}{\varepsilon}(\phi_{l,\vec m}-\phi_{l-1,\vec m})^2+\varepsilon a\sum_{i=x,y,z}(\phi_{l,\vec m}-\phi_{l,\vec m-\vec e_i})^2+\varepsilon a^3m^2\phi_{l,\vec m}^2 .
$$

変数変換 $\phi'=\sqrt{a^3/\varepsilon}\,\phi$ によって第 1 項の係数を 1 にする。$\delta(\alpha x)=\frac1{|\alpha|}\delta(x)$ を用いると：

$$
\int\prod_{j=0}^N\prod_{\vec n}d\phi_{j,\vec n}\,\delta^{(M^3)}(\phi_{0,\vec n}-\phi_{N,\vec n})
=\Big(\frac{\varepsilon}{a^3}\Big)^{(N+1)M^3/2}\Big(\frac{a^3}{\varepsilon}\Big)^{M^3/2}\int\prod_{j=0}^N\prod_{\vec n}d\phi'_{j,\vec n}\,\delta^{(M^3)}(\phi'_{0,\vec n}-\phi'_{N,\vec n}).
$$

したがって

$$
Z_0=\mathcal N_\phi\Big(\frac{a^3}{\varepsilon}\Big)^{-NM^3/2}\int\prod_{j=0}^N\prod_{\vec n}d\phi'_{j,\vec n}\,\delta^{(M^3)}(\phi'_{0,\vec n}-\phi'_{N,\vec n})\,\exp\Big\{-\frac12\sum_{l,\vec m}W_{l,\vec m}\Big\}.
$$

$\mathcal N_\phi=\big(\frac{a^3}{2\pi\varepsilon}\big)^{NM^3/2}$ とおく（$2\pi$ を入れたのは便宜のため）。すると

> **【規格化定数】**
> 
> $$\mathcal N=\mathcal N_\phi\mathcal N_\pi=(a^3)^{NM^3}=V^{NM^3}M^{-3NM^3}\qquad\text{——温度に依存しない。}$$
>

ここまで来ると計算は難しい！しかし $\mathcal N$ が熱力学に無関係な量であることはわかる。

**$\pi$ 場にも PBC 条件を導入する.** $\pi_{0,\vec n}$ 場を導入する：

$$
\mathbb 1=\int\prod_{\vec n}d\pi_{0,\vec n}\,\delta^{(M^3)}(\pi_{0,\vec n}-\pi_{N,\vec n}).
$$

こうすると

$$
\int\prod_{j=0}^N\prod_{\vec n}\frac{d\pi_{j,\vec n}}{2\pi}\,\delta^{(M^3)}(\pi_{0,\vec n}-\pi_{N,\vec n})=\int_{\text{PBC}}\mathcal D[\pi(\vec x,\tau)].
$$

このとき $\pi$ 場の定義域は $\tau\in(0,\beta]$ から $\tau\in[0,\beta]$ に変わり、$\phi$ 場と同じになる。これで $\pi$ 場の定義の問題も修正されたことになる。 ゆえに $\int_{\text{PBC}}\mathcal D[\pi(\vec x,\tau)]$ と $\int\mathcal D[\pi(\vec x,\tau)]$ には実質的に違いがなく、**$\pi$ 場に対しても安心して Fourier transform を行ってよい。**

安心して FT を使うと：

$$
\begin{aligned}
-\frac12\int_X\pi^2&=-\frac12\int_X\frac1{\beta V}\sum_K\sum_{K'}e^{-i(K+K')\cdot X}\pi_K\pi_{K'}\\
&=-\frac1{2\beta V}\sum_K\sum_{K'}\beta V\,\delta^{(4)}(K+K')\,\pi_K\pi_{K'}=-\frac12\sum_K\pi_K\pi_{-K},\\
-\int_X\mathcal L_E&=-\frac12\int_X\big[(\partial_\tau\phi)^2+(\nabla\phi)^2+m^2\phi^2\big]\\
&=-\frac12\beta^2\sum_K\sum_{K'}\delta^{(4)}_{K,-K'}\,(K\cdot K'+m^2)\,\phi_K\phi_{K'}\\
&=-\frac12\sum_K\beta^2\underbrace{(m^2-K^2)}_{D_0^{-1}(K)}\phi_K\phi_{-K}.
\end{aligned}
$$

$D_0(K)$ は **熱的伝播関数**（thermal propagator）である。

## 5　自由スカラー場の分配関数

FT を行うと、$\int\mathcal D\pi\,\mathcal D\phi$ も変化する。$\phi,\pi$ 場はどちらも実数なので、$\phi_K^*=\phi_{-K}$、$\pi_K^*=\pi_{-K}$：

$$
\begin{cases}\mathrm{Re}\,\phi_{-K}=\mathrm{Re}\,\phi_K\\ \mathrm{Im}\,\phi_{-K}=-\mathrm{Im}\,\phi_K\end{cases}\qquad
\begin{cases}\mathrm{Re}\,\pi_{-K}=\mathrm{Re}\,\pi_K\\ \mathrm{Im}\,\pi_{-K}=-\mathrm{Im}\,\pi_K\end{cases}
$$

独立な $\phi_K$ は半分だけであり、それを $K>0$ と書く：

$$
\begin{aligned}
K>0:\quad&\{\omega_n:\ n>0\}\ \text{or}\ \{\omega_n=0,\ k_x>0\}\\
\text{or}\quad&\{\omega_n=k_x=0,\ k_y>0\}\ \text{or}\ \{\omega_n=k_x=k_y=0,\ k_z>0\}.
\end{aligned}
$$

このとき $\{K>0\}$、$\{K=0\}$、$\{K<0\}$ ですべてのモードを尽くす。

$\pi(X),\phi(X)$ から $\pi(K),\phi(K)$ への変換には Jacobian が伴うが、熱力学とは無関係である。よって独立な場の成分についての path integral（経路積分）をそのまま等しいとおいてよい（熱力学に無関係な定数の違いを除いて）：

$$
\int\mathcal D\pi=\int d\pi_0\prod_{K>0}d\mathrm{Re}\,\pi_K\,d\mathrm{Im}\,\pi_K .
$$

したがって

$$
\begin{aligned}
\int\mathcal D\pi\,\exp\Big\{-\int_X\frac12\pi^2\Big\}
&=\Big[\int d\pi_0\prod_{K>0}d\mathrm{Re}\,\pi_K\,d\mathrm{Im}\,\pi_K\Big]\exp\Big\{-\frac12\sum_K\pi_K\pi_{-K}\Big\}\\
&=\Big[\int d\pi_0\prod_{K>0}d\mathrm{Re}\,\pi_K\,d\mathrm{Im}\,\pi_K\Big]\exp\Big\{-\frac12\pi_0^2\Big\}\\
&\qquad\times\exp\Big\{-\sum_{K>0}\big[(\mathrm{Re}\,\pi_K)^2+(\mathrm{Im}\,\pi_K)^2\big]\Big\}\\
&=\int d\pi_0\,e^{-\frac12\pi_0^2}\\
&\qquad\times\prod_{K>0}\Big\{\int d\mathrm{Re}\,\pi_K\,d\mathrm{Im}\,\pi_K\,\exp\Big\{-\big[(\mathrm{Re}\,\pi_K)^2+(\mathrm{Im}\,\pi_K)^2\big]\Big\}\Big\}\\
&=\sqrt{2\pi}\prod_{K>0}(\sqrt\pi)^2\qquad\text{——熱力学に無関係な発散項。}
\end{aligned}
$$

同様に、$D_0^{-1}(K)=m^2-K^2$ として：

$$
\begin{aligned}
\int\mathcal D\phi\,\exp\Big\{-\int_X\mathcal L_E\Big\}
&=\Big[\int d\phi_0\prod_{K>0}d\mathrm{Re}\,\phi_K\,d\mathrm{Im}\,\phi_K\Big]\\&\qquad\times e^{-\frac12\sum_K\beta^2D_0^{-1}(K)\,(\mathrm{Re}\,\phi_K^2+\mathrm{Im}\,\phi_K^2)}\\
&=\int d\phi_0\,e^{-\frac12m^2\beta^2\phi_0^2}\\&\qquad\times\prod_{K>0}\int d\mathrm{Re}\,\phi_K\,d\mathrm{Im}\,\phi_K\,e^{-\beta^2D_0^{-1}(K)\,[\mathrm{Re}\,\phi_K^2+\mathrm{Im}\,\phi_K^2]}\\
&=\frac{\sqrt{2\pi}}{m\beta}\prod_{K>0}\frac{2\pi}{2(m^2-K^2)\beta^2}\\
&=\mathcal Q\prod_K\big[\beta^2D_0^{-1}(K)\big]^{-1/2}=\mathcal Q\big[\det\nolimits_K(\beta^2D_0^{-1})\big]^{-1/2}.
\end{aligned}
$$

> **【自由スカラー場】**
> 
> $$\ln Z_0=-\frac12\ln\det\nolimits_K(\beta^2D_0^{-1})=-\frac12\operatorname{Tr}_K\ln(\beta^2D_0^{-1})=-\frac12\sum_K\ln\big[\beta^2D_0^{-1}(K)\big].$$
>

## 6　松原和

$$
m^2-K^2=m^2-(k_0^2-\vec k^2)=m^2-(i\omega_n)^2+\vec k^2=\omega_n^2+E_k^2,
$$

$$
\frac12\sum_n\ln\big[\beta^2D_0^{-1}(K)\big]=\frac12\sum_n\ln\big[\beta^2(m^2-K^2)\big]=\frac12\sum_n\ln\big[\beta^2(\omega_n^2+E_k^2)\big]
=\frac12\sum_n\ln\big[(2\pi n)^2+\beta^2E_k^2\big].
$$

> **【Tricky technique（巧妙な技法）】**
> 
> $$\ln\big[(2\pi n)^2+\beta^2E_k^2\big]=2\int_1^{\beta E_k}dx\,\frac{x}{(2\pi n)^2+x^2}+\underbrace{\ln\big[(2\pi n)^2+1\big]}_{\text{}\sum_n\text{ の後は irrelevant}} .$$
>
> $\sum_n$ をとるには $\displaystyle\int_1^{\beta E_k}dx\,x\sum_n\frac1{(2\pi n)^2+x^2}$ が必要で、ここで
> 
> $$\begin{aligned} \sum_n\frac1{(2\pi n)^2+x^2}&=\frac1{x^2}+2\sum_{n=1}^\infty\frac1{(2\pi n)^2+x^2} =\frac1{x^2}+\frac1{2\pi^2}\sum_{n=1}^\infty\frac1{n^2+(x/2\pi)^2}\\ &=\frac1{x^2}+\frac1{2\pi^2}\Big[\frac{\pi^2}{x}\coth\Big(\frac x2\Big)-\frac{2\pi^2}{x^2}\Big] =\frac1x\Big(\frac12+\frac1{e^x-1}\Big). \end{aligned}$$
>
> ここで次を用いた
> 
> $$\sum_{n=1}^{+\infty}\frac1{n^2+x^2}=\frac{\pi}{2x}\coth(\pi x)-\frac1{2x^2}\quad\text{または}\quad\sum_{n=-\infty}^{+\infty}\frac1{n^2+x^2}=\frac\pi x\coth(\pi x),$$
> 
> $$\coth\frac x2=\frac{e^{x/2}+e^{-x/2}}{e^{x/2}-e^{-x/2}}=\frac2{e^x-1}+1 .$$
>

**留数定理を用いてこの種の和を求める.** $k_0=-i\omega_n$ とおくと、

$$
\sum_{n=-\infty}^{+\infty}\frac1{(2\pi n)^2+x^2}=\frac1{\beta^2}\sum_{n=-\infty}^{+\infty}\frac1{(xT)^2-k_0^2}\equiv T\sum_{n=-\infty}^{+\infty}f(k_0=-i\omega_n),
\qquad f(k_0)=\frac{T}{(xT)^2-k_0^2}.
$$

**留数定理**（residue theorem）を用いて証明する：

> **【松原和の周回積分表示】**
> 
> $$\sum_{n=-\infty}^{+\infty}f(k_0=-i\omega_n)=\frac1{2\pi i}\oint_C dk_0\,f(k_0)\,\frac1{2T}\coth\frac{k_0}{2T}.$$
>

したがって Matsubara sum は周回積分で計算でき、もはや tricky な技巧はいらない。ここでの周回路は $\coth\frac{k_0}{2T}$ のすべての poles（極）を囲むものでなければならない。

*証明.* $\coth\frac{k_0}{2T}=1+\frac2{e^{k_0/T}-1}$、poles $=\{k_0=-i\omega_n,\ \omega_n=\frac{2\pi n}\beta=2\pi nT\}$。

$$
\begin{aligned}
\frac1{2\pi i}\oint_Cdk_0\,f(k_0)\frac1{2T}\coth\frac{k_0}{2T}
&=\sum_n\Big[(k_0+i\omega_n)f(-i\omega_n)\frac1{2T}\coth\frac{k_0}{2T}\Big]_{k_0\to-i\omega_n}\\
&=\sum_nf(-i\omega_n)\frac1{\frac{d}{d(k_0/2T)}\tanh\big(\frac{k_0}{2T}\big)\Big|_{k_0/T=-i2\pi n}}\\
&=\sum_nf(-i\omega_n)\cosh^2(-i\pi n)=\sum_nf(-i\omega_n).
\end{aligned}
$$

さらに、$f(k_0)$ 自身の poles が $C$ の内部にない（ここでは $\pm xT$）ことも要請しなければならない。 $\square$

![図 2](/posts/finite-temperature-qft-note-5/fig_2.png)

したがって二本の直線上（$\uparrow$：$k_0=\delta+ik$；$\downarrow$：$k_0=-\delta-ik$）では、それぞれ次のように書ける

$$
\uparrow:\ \frac1{2T}\coth\frac{k_0}{2T}=\frac1T\Big(\frac12+\frac1{e^{k_0/T}-1}\Big),\qquad
\downarrow:\ \frac1{2T}\coth\frac{k_0}{2T}=\frac1T\Big(-\frac12+\frac1{1-e^{-k_0/T}}\Big).
$$

したがって

$$
\begin{aligned}
\sum_nf(k_0=-i\omega_n)
&=\frac1{2\pi i}\int_{-i\infty+\delta}^{+i\infty+\delta}dk_0\,f(k_0)\frac1{2T}\coth\frac{k_0}{2T}\\
&\qquad+\frac1{2\pi i}\int_{+i\infty-\delta}^{-i\infty-\delta}dk_0\,f(k_0)\frac1{2T}\coth\frac{k_0}{2T}\\
&=\frac1{2\pi i}\int_{-i\infty+\delta}^{+i\infty+\delta}dk_0\,f(k_0)\frac1T\Big(\frac12+\frac1{e^{k_0/T}-1}\Big)\\
&\qquad+\frac1{2\pi i}\int_{+i\infty-\delta}^{-i\infty-\delta}dk_0\,f(k_0)\frac1T\Big(-\frac12+\frac1{1-e^{-k_0/T}}\Big)\\
&=\frac1{2\pi i}\int_{-i\infty+\delta}^{+i\infty+\delta}dk_0\,f(k_0)\frac1T\Big(\frac12+\frac1{e^{k_0/T}-1}\Big)\\
&\qquad-\frac1{2\pi i}\int_{-i\infty+\delta}^{+i\infty+\delta}dk_0\,f(-k_0)\frac1T\Big(-\frac12+\frac1{1-e^{k_0/T}}\Big)\\
&=\frac1{2\pi i}\int_{-i\infty+\delta}^{+i\infty+\delta}dk_0\,f(k_0)\frac1T\Big(\frac12+\frac1{e^{k_0/T}-1}\Big)\\
&\qquad+\frac1{2\pi i}\int_{-i\infty+\delta}^{+i\infty+\delta}dk_0\,f(-k_0)\frac1T\Big(\frac12+\frac1{e^{k_0/T}-1}\Big)\\
&=\frac1{2\pi i}\int_{-i\infty+\delta}^{+i\infty+\delta}dk_0\,\big(f(k_0)+\underbrace{f(-k_0)}_{=f(k_0)}\big)\frac1T\Big(\frac12+\frac1{e^{k_0/T}-1}\Big)
\\&=\frac1{2\pi i}\int dk_0\,2f(k_0)\,\frac1T\Big(\frac12+\frac1{e^{k_0/T}-1}\Big)\\
&=-\frac2T\Big(\frac12+\frac1{e^{k_0/T}-1}\Big)\operatorname{Res}f(k_0=+xT)\Big|_{k_0=+xT}\\
&=-\frac2T\Big(\frac12+\frac1{e^x-1}\Big)\frac1{\frac{d}{dk_0}\big(\frac1f\big)\big|_{k_0=+xT}}\\
&=\frac1{xT}\Big(\frac12+\frac1{e^x-1}\Big),
\end{aligned}
$$

最後から 2 番目のステップ：周回路を右側で閉じ、極 $+xT$ を時計回りに囲む；$f^{-1}=\frac{(xT)^2-k_0^2}{T}$、$\frac{d}{dk_0}(f^{-1})=-\frac{2k_0}{T}=-2x$。

> **【一般に（Generally）】**
> 
![図 3](/posts/finite-temperature-qft-note-5/fig_3.png)

*図中の表記：极点 = 極*

> 
![図 4](/posts/finite-temperature-qft-note-5/fig_4.png)

そして $f(k_0)$ は一般に thermal propagator（熱的伝播関数）$\frac1{E_k^2-k_0^2}$ に由来するので、Matsubara sum $\sim$ thermal propagator の留数 $\sim\operatorname{Res}$(spectra) $\leftarrow$ propagator が発散するところが素励起である。

**最終結果：**

$$
\begin{aligned}
\ln Z_0&=-\frac12\sum_K\ln\big[\beta^2D_0^{-1}(K)\big]\\&=\sum_{\vec k}\Big\{-\frac12\sum_n\ln\big[(2\pi n)^2+\beta^2E_k^2\big]\Big\}\\
&=-\frac12\sum_{\vec k}2\int_1^{\beta E_k}x\,dx\sum_n\frac1{(2\pi n)^2+x^2}+\text{Divergence}\\
&=-\frac12\sum_{\vec k}2\int_1^{\beta E_k}x\,dx\,\frac1x\Big(\frac12+\frac1{e^x-1}\Big)\\
&=-\sum_{\vec k}\Big[\frac{\beta E_k}{2}+\ln\big(1-e^{-\beta E_k}\big)\Big]+\text{Divergence}.
\end{aligned}
$$

**Note：** (1) 摂動論（perturbation theory）ではもはや $Z_0$ には関心を払わない；(2) 保存荷があるときは $\pi$ 場の積分が non-trivial な寄与を与える（化学ポテンシャル $\mu$ がある場合）。

**Remark.**

1.  上の計算では $\frac1{2T}\coth\frac{k_0}{2T}$ を**補助関数**として選んだが、この補助関数の選び方は一意ではない。 Bosonic / Fermionic distribution（ボース／フェルミ分布）と関係づけるため、CMP FT（物性の場の理論）では Bosonic / Fermionic distribution をそのまま補助関数として用いる：

$$
g(z)=\begin{cases}\dfrac{\beta}{\exp(\beta z)-1}&\text{boson}\\[3mm] \dfrac{\beta}{\exp(\beta z)+1}&\text{fermions}\end{cases}
      \qquad\text{or}\qquad
      \begin{cases}\dfrac\beta2\coth\dfrac{\beta z}2&\text{boson}\\[3mm] \dfrac\beta2\tanh\dfrac{\beta z}2&\text{fermions}\end{cases}
$$

左側：分布関数をそのまま覚えればよい。二つの選び方は定数（const）しか違わないので、$\sum_n\operatorname{Res}f(z_n)$ では同じになる。

2.  上の等式は**大円弧上の積分が 0 であること**を要求する！一般には片側で $e^{-\infty}$、もう片側で $\frac1\infty$ による収束がある； しかし Matsubara sum の中に $e^{\tau z}$ があると、この収束性が壊れる。mixed representation（混合表示）で出会うことになる！

## 7　複素スカラー場（Complex scalar field）

$$
\mathcal L_0=\partial_\mu\Phi^*\partial^\mu\Phi-m^2\Phi^*\Phi-V(2\Phi^*\Phi).
$$

連続対称性 $\Phi\to\Phi'=e^{i\alpha}\Phi$（無限小変換：$\Phi'=\Phi+i\alpha\Phi$）があり、対応する **Noether カレント**（Noether current）は：

$$
J^\mu=i\big[\Phi^*\partial^\mu\Phi-(\partial^\mu\Phi^*)\Phi\big]=\phi_2\partial^\mu\phi_1-\phi_1\partial^\mu\phi_2 .
$$

$\Phi$ を Re、Im の二つの部分 $\Phi=\frac1{\sqrt2}(\phi_1+i\phi_2)$ に分けることができ、すると

$$
\mathcal L_0=\frac12\big[\partial_\mu\phi_1\partial^\mu\phi_1+\partial_\mu\phi_2\partial^\mu\phi_2-m^2(\phi_1^2+\phi_2^2)\big]-V(\phi_1^2+\phi_2^2).
$$

共役場は $\pi_1\equiv\frac{\partial\mathcal L}{\partial\dot\phi_1}=\dot\phi_1$、$\pi_2\equiv\frac{\partial\mathcal L}{\partial\dot\phi_2}=\dot\phi_2$。**保存荷**（conserved charge）：

$$
Q=\int_Vd^3\vec x\,J^0=\int_Vd^3\vec x\,(\phi_2\pi_1-\phi_1\pi_2),\qquad \mathcal N=\phi_2\pi_1-\phi_1\pi_2,
$$

$$
\mathcal H=\pi_1\dot\phi_1+\pi_2\dot\phi_2-\mathcal L(\phi,\pi)=\frac12\sum_{i=1,2}\big[\pi_i^2+(\nabla\phi_i)^2+m^2\phi_i^2\big]+V(\phi_1^2+\phi_2^2).
$$

$$
\begin{aligned}
Z&=\operatorname{Tr}e^{-\beta(\hat H-\mu\hat N)}
=\int_{\text{PBC}}\mathcal D\pi_1\mathcal D\pi_2\int_{\text{PBC}}\mathcal D\phi_1\mathcal D\phi_2\,\exp\Big\{\int_X\big(\pi_1i\partial_\tau\phi_1+\pi_2i\partial_\tau\phi_2-\mathcal H+\mu\mathcal N\big)\Big\}.
\end{aligned}
$$

ここで $\mu\mathcal N=\mu\phi_2\pi_1-\mu\phi_1\pi_2$。平方完成すると：

$$
\begin{aligned}
&\pi_1i\partial_\tau\phi_1+\pi_2i\partial_\tau\phi_2-\mathcal H+\mu\mathcal N\\
&=-\frac12(\pi_1-i\partial_\tau\phi_1-\mu\phi_2)^2-\frac12(\pi_2-i\partial_\tau\phi_2+\mu\phi_1)^2
-\frac12(\partial_\tau\phi_1-i\mu\phi_2)^2-\frac12(\partial_\tau\phi_2+i\mu\phi_1)^2\\
&\quad-\frac12(\nabla\phi_1)^2-\frac12(\nabla\phi_2)^2-\frac12m^2\phi_1^2-\frac12m^2\phi_2^2-V(\phi_1^2+\phi_2^2)\\
&=-\frac12\sum_{i=1,2}\big[(\partial_\tau\phi_i)^2+(\nabla\phi_i)^2+(m^2-\mu^2)\phi_i^2\big]-V+\mu(\dot\phi_1\phi_2-\dot\phi_2\phi_1),\qquad \dot\phi\equiv i\partial_\tau\phi\\
&=\mathcal L_0(m^2\to m^2-\mu^2)+\mu\mathcal N(\phi,\partial_\tau\phi)\equiv\mathcal L_{\text{eff}}.
\end{aligned}
$$

最後の 2 行では $\pi$ 場はすでに積分されており、$\pi$ の部分には対応する $\phi,\partial_\tau\phi$ の表式を代入している。つまり保存荷があるとき、$\pi$ 場の path integral は寄与がないわけではなく、mixing が起こりうる。したがって

$$
Z=\int\mathcal D\phi_1\mathcal D\phi_2\,\exp\Big(\int_X\mathcal L_{\text{eff}}\Big).
$$

**Remarks.**

1.  $\mu^2>m^2$ のとき SSB（自発的対称性の破れ）が起こる；**このとき平均値 $\langle\Phi\rangle$ はゼロでなくてよい。**

2.

$$
\mathcal L_{\text{eff}}=(\partial_0+i\mu)\Phi^*(\partial_0-i\mu)\Phi-\nabla\Phi^*\cdot\nabla\Phi-m^2\Phi^*\Phi-V
=(D_\mu\Phi)^*(D^\mu\Phi)-m^2|\Phi|^2-V
$$

$A_\mu=(\mu,\vec 0)$、$D_\mu\equiv\partial_\mu-iA_\mu$。

3.  $V(|\Phi|^2)=0$ なら free theory（自由理論）；$V(|\Phi|^2)\neq0$、e.g. $V=|\Phi|^4$ なら interacting theory（相互作用のある理論）である。

## 7.1　相互作用のない複素スカラー場（Noninteracting complex scalar field）の厳密な計算

まず独立な Fourier モードに移る $\longrightarrow$ 経路積分 $\int\mathcal D\phi$ $\longrightarrow$ 多重積分 $\int\prod_Kd\phi_K$。前と同じく次を用いる

$$
\phi(X)=\sqrt{\frac\beta V}\sum_Ke^{-iK\cdot X}\phi_K,\quad
\pi(X)=\sqrt{\frac1{\beta V}}\sum_Ke^{-iK\cdot X}\pi_K;
$$

$$
\int_Xe^{-i(K+Q)\cdot X}=\beta V\delta^{(4)}_{K,-Q},\quad
\sum_Ke^{-iK\cdot X}=\beta V\delta^{(3)}(\vec x)\sum_{m=-\infty}^{+\infty}\delta(\tau-m\beta);
$$

$$
\omega_n\tau+\vec k\cdot\vec x=-k_0x_0+\vec k\cdot\vec x=-K_\mu X^\mu\equiv-K\cdot X,\qquad k_0=-i\omega_n,\quad x_0=-i\tau .
$$

したがって

$$
\begin{aligned}
\int_X\mathcal L_{\text{eff}}&=\int_X\Big\{-\frac12\sum_{i=1,2}\big[(\partial_\tau\phi_i)^2+(\nabla\phi_i)^2+(m^2-\mu^2)\phi_i^2\big]+\mu(\dot\phi_1\phi_2-\dot\phi_2\phi_1)\Big\}\\
&=-\frac{\beta^2}2\sum_K\Big\{\sum_i\big[(-iK)\cdot(-iK)+m^2-\mu^2\big]\phi_{i,K}\phi_{i,-K}+\mu\,2ik_0\big(\phi_{1,K}\phi_{2,-K}-\phi_{2,K}\phi_{1,-K}\big)\Big\}\\
&=-\frac{\beta^2}2\sum_K\Big\{\sum_i(m^2-\mu^2-K^2)\phi_{i,K}\phi_{i,-K}+2i\mu k_0\underbrace{\big(\phi_{1,K}\phi_{2,-K}-\phi_{2,K}\phi_{1,-K}\big)}_{}\Big\}.
\end{aligned}
$$

mixing term（混合項）があるので、変数変換して平方の形にまとめる（対角化に相当）：

$$
=-\frac{\beta^2}2\sum_K\begin{pmatrix}\phi_{1,K}&\phi_{2,K}\end{pmatrix}
\begin{pmatrix}m^2-\mu^2-K^2&2i\mu k_0\\-2i\mu k_0&m^2-\mu^2-K^2\end{pmatrix}
\begin{pmatrix}\phi_{1,-K}\\\phi_{2,-K}\end{pmatrix}
$$

（行列は Hermitian なので対角化できる。）次のようにおく

$$
\begin{cases}\phi_K^+\equiv\frac1{\sqrt2}(\phi_{1,K}+i\phi_{2,K})\\ \phi_K^-\equiv\frac1{\sqrt2}(\phi_{1,K}-i\phi_{2,K})\end{cases}
\iff
\begin{cases}\phi_{1,K}=\frac1{\sqrt2}(\phi_K^++\phi_K^-)\\ \phi_{2,K}=\frac1{\sqrt2\,i}(\phi_K^+-\phi_K^-)\end{cases}
$$

すると

$$
\begin{cases}
\phi_{1,K}\phi_{1,-K}+\phi_{2,K}\phi_{2,-K}=\phi_K^-\phi_{-K}^++\phi_K^+\phi_{-K}^-,\\
i\big(\phi_{1,K}\phi_{2,-K}-\phi_{2,K}\phi_{1,-K}\big)=\phi_K^-\phi_{-K}^+-\phi_K^+\phi_{-K}^- .
\end{cases}
$$

傍注：$U=\frac1{\sqrt2}\begin{pmatrix}1&i\\1&-i\end{pmatrix}$、$\phi_{-K}=U\Phi_{-K}$、$\phi_K^T=\phi_{-K}^\dagger=\Phi_K^TU^\dagger$、 $U^\dagger U=\frac12\begin{pmatrix}1&1\\-i&i\end{pmatrix}\begin{pmatrix}1&i\\1&-i\end{pmatrix}=\frac12\begin{pmatrix}2&0\\0&2\end{pmatrix}$。実際に使うのは：

$$
\phi_{-K}=\frac1{\sqrt2}\begin{pmatrix}1&1\\i&-i\end{pmatrix}\Phi_{-K},\qquad
\Phi_{-K}=\frac1{\sqrt2}\begin{pmatrix}1&-i\\1&i\end{pmatrix}\phi_{-K},\qquad
\Phi_K^T=\Phi_{-K}^\dagger=\phi_K^T\frac1{\sqrt2}\begin{pmatrix}1&1\\i&-i\end{pmatrix}.
$$

したがって

$$
\begin{aligned}
\int_X\mathcal L_{\text{eff}}
&=-\frac{\beta^2}2\sum_K\Phi_K^T\,\frac12\begin{pmatrix}1&-i\\1&i\end{pmatrix}
\begin{pmatrix}m^2-\mu^2-K^2&2i\mu k_0\\-2i\mu k_0&m^2-\mu^2-K^2\end{pmatrix}
\begin{pmatrix}1&1\\i&-i\end{pmatrix}\Phi_{-K}\\
&=-\frac{\beta^2}2\sum_K\Phi_K^T\,\frac12\begin{pmatrix}1&-i\\1&i\end{pmatrix}\\
&\qquad\times\begin{pmatrix}m^2-\mu^2-K^2-2\mu k_0&m^2-\mu^2-K^2+2\mu k_0\\-2i\mu k_0+i(m^2-\mu^2-K^2)&-2i\mu k_0-i(m^2-\mu^2-K^2)\end{pmatrix}\Phi_{-K}\\
&=-\frac{\beta^2}2\sum_K\Phi_K^T\begin{pmatrix}m^2-\mu^2-K^2-2\mu k_0&0\\0&m^2-\mu^2-K^2+2\mu k_0\end{pmatrix}\Phi_{-K}\\
&=-\frac{\beta^2}2\sum_K\big\{\Phi_{1,K}(m^2-\mu^2-K^2-2\mu k_0)\Phi_{1,-K}\\
&\qquad+\Phi_{2,K}(m^2-\mu^2-K^2+2\mu k_0)\Phi_{2,-K}\big\}\\
&=\sum_{i=1,2}\Big\{-\frac{\beta^2}2(m^2-\mu^2)\Phi_{i,0}^2\\
&\qquad-\beta^2\sum_{K>0}(m^2-\mu^2-K^2+\xi_i\,2\mu k_0)\big[(\mathrm{Re}\,\Phi_{i,K})^2+(\mathrm{Im}\,\Phi_{i,K})^2\big]\Big\},
\quad \xi_i=\begin{cases}-1,&i=1\\+1,&i=2\end{cases}
\end{aligned}
$$

したがって

$$
\begin{aligned}
Z&=\int\mathcal D\phi_1\mathcal D\phi_2\exp\Big(\int_X\mathcal L_{\text{eff}}\Big)\\
&=\int\prod_{i=1,2}d\Phi_{i,0}\prod_{K>0}d\mathrm{Re}\,\Phi_{i,K}\,d\mathrm{Im}\,\Phi_{i,K}\\
&\qquad\times\exp\Big(\sum_{i=1,2}\Big\{-\frac{\beta^2}2(m^2-\mu^2)\Phi_{i,0}^2\\
&\qquad\qquad-\beta^2\sum_{K>0}(m^2-\mu^2-K^2+\xi_i2\mu k_0)\big[(\mathrm{Re}\,\Phi_{i,K})^2+(\mathrm{Im}\,\Phi_{i,K})^2\big]\Big\}\Big)\\
&=\prod_{i=1,2}\Big\{\sqrt{\frac{2\pi}{\beta^2(m^2-\mu^2)}}\prod_{K>0}\frac{\pi}{\beta^2(m^2-\mu^2-K^2+\xi_i2\mu k_0)}\Big\}\qquad(\mu< m)\\
&=\frac{2\pi}{\beta^2(m^2-\mu^2)}\prod_{K>0}\frac{\pi}{\beta^2(m^2-\mu^2-K^2+2\mu k_0)}\\
&\qquad\times\prod_{K>0}\frac{\pi}{\beta^2(m^2-\mu^2-K^2-2\mu k_0)}\\
&=2\prod_K\frac{\pi}{\beta^2(m^2-\mu^2-K^2+2\mu k_0)}\\
&=\mathcal N\prod_K\big[\beta^2(m^2-\mu^2-k_0^2+\vec k^2+2\mu k_0)\big]^{-1}.
\end{aligned}
$$

> **【自由複素スカラー場（化学ポテンシャル $\mu< m$）】**
> 
> $$Z=\mathcal N\prod_K\Big\{\beta^2\big[E_k^2-(k_0-\mu)^2\big]\Big\}^{-1}.$$
>

## 7.2　自由複素スカラー場の松原和（Matsubara sum of free complex scalar field）

$(K,-K)$ の pair（対）を考える：

$$
\begin{aligned}
\big[E_k^2-(k_0+\mu)^2\big]\big[E_k^2-(-k_0+\mu)^2\big]&=(E_k^2-k_0^2-\mu^2)^2-(2\mu k_0)^2
=\big[E_k^2-\mu^2+\omega_n^2\big]^2+4\mu^2\omega_n^2\\
&=\big[\omega_n^2+(E_k-\mu)(E_k+\mu)\big]^2+4\mu^2\omega_n^2\\
&=\omega_n^4+2(E_k-\mu)(E_k+\mu)\omega_n^2+(E_k-\mu)^2(E_k+\mu)^2+4\mu^2\omega_n^2\\
&=\omega_n^4+2(E_k^2+\mu^2)\omega_n^2+(E_k-\mu)^2(E_k+\mu)^2\\
&=\omega_n^4+(E_k+\mu)^2\omega_n^2+(E_k-\mu)^2\omega_n^2+(E_k-\mu)^2(E_k+\mu)^2\\
&=\big[\omega_n^2+(E_k-\mu)^2\big]\big[\omega_n^2+(E_k+\mu)^2\big].
\end{aligned}
$$

したがって

$$
\ln Z=-\sum_K\ln\beta^2\big[E_k^2-(k_0+\mu)^2\big]
=-\frac12\Big\{\sum_K\ln\beta^2\big[\omega_n^2+(E_k-\mu)^2\big]+\sum_K\ln\beta^2\big[\omega_n^2+(E_k+\mu)^2\big]\Big\}.
$$

real scalar field（実スカラー場）の Matsubara sum と類比すると：

$$
\sum_{\vec k}\Big\{-\frac12\sum_n\ln\big[(2\pi n)^2+\beta^2E_k^2\big]\Big\}=-\sum_{\vec k}\Big[\frac{\beta E_k}2+\ln\big(1-e^{-\beta E_k}\big)\Big]+\text{Divergence}.
$$

したがって

> **【自由複素スカラー場】**
> 
> $$\ln Z=-\sum_{\vec k}\Big[\frac{\beta(E_k-\mu)}2+\ln\big(1-e^{-\beta(E_k-\mu)}\big)\Big] -\sum_{\vec k}\Big[\frac{\beta(E_k+\mu)}2+\ln\big(1-e^{-\beta(E_k+\mu)}\big)\Big].$$
>
> 第 1 項：particle（粒子）、化学ポテンシャルは $+\mu$；第 2 項：antiparticle（反粒子）、化学ポテンシャルは $-\mu$。
>

## 7.3　$\mu=m$ のとき SSB が起こる

$$
\begin{aligned}
\int_X\mathcal L_{\text{eff}}&=\sum_{i=1,2}\Big\{-\frac{\beta^2}2\underbrace{(m^2-\mu^2)}_{\to0}\Phi_{i,0}^2\\
&\qquad-\beta^2\sum_{K>0}(m^2-\mu^2-K^2+\xi_i2\mu k_0)\big[(\mathrm{Re}\,\Phi_{i,K})^2+(\mathrm{Im}\,\Phi_{i,K})^2\big]\Big\},
\quad \xi_i=\begin{cases}-1,&i=1\\+1,&i=2\end{cases}
\end{aligned}
$$

**このとき zero mode（ゼロモード）の寄与を分離しなければならない：**$\phi_i(X)=\langle\phi_i(X)\rangle+\phi_i'(X)$。次のようにおいてよい

$$
\phi_1(X)=\sqrt2\,\zeta+\sqrt{\frac\beta V}\sum_{K\neq0}e^{-iK\cdot X}\phi'_{1,K},\qquad
\phi_2(X)=\sqrt{\frac\beta V}\sum_{K\neq0}e^{-iK\cdot X}\phi'_{2,K}.
$$

$$
Z_0=\prod_{K\neq0}\Big(\frac{\omega_n^2+(E_k+\mu)^2}{T^2}\Big)^{-1/2}\Big(\frac{\omega_n^2+(E_k-\mu)^2}{T^2}\Big)^{-1/2}
\times\underbrace{\exp\Big\{-\frac VT(m^2-\mu^2)\zeta^2\Big\}}_{\text{積分に関与しない}},
$$

$$
\ln Z_0=-\frac12\sum_{K\neq0}\Big(\ln\frac{\omega_n^2+(E_k+\mu)^2}{T^2}+\ln\frac{\omega_n^2+(E_k-\mu)^2}{T^2}\Big)-\frac VT(m^2-\mu^2)\zeta^2 .
$$

Matsubara sum をとると：

$$
\frac\Omega V=(m^2-\mu^2)\zeta^2+\int\frac{d^3\vec k}{(2\pi)^3}\Big[E_k+T\ln\big(1-e^{-(E_k-\mu)/T}\big)+T\ln\big(1-e^{-(E_k+\mu)/T}\big)\Big],
$$

$$
n_0=-\frac1V\frac{\partial\Omega_0}{\partial\mu}\Big|_{T,V}=n_c+n_{\text{ex}}(T,\mu),
$$

$$
n_c=2\zeta^2\mu\ \ \text{（凝縮体（condensate）密度）},
$$

$$
n_{\text{ex}}=\int\frac{d^3\vec k}{(2\pi)^3}\Big[\frac1{e^{(E_k-\mu)/T}-1}-\frac1{e^{(E_k+\mu)/T}-1}\Big]\ \ \text{（励起状態の密度）}.
$$

$\zeta$ は $\Omega_0$ の極小化によって決まる：$0=\frac{\partial\Omega_0}{\partial\zeta}=2V\zeta(m^2-\mu^2)$。 すると $\mu< m$ のときは $\zeta=0$；$\mu=m$ のときは $\zeta$ は不定であり、$\zeta=\sqrt{\frac{n_0-n_{\text{ex}}}{2\mu}}=\sqrt{\frac{n_0-n_{\text{ex}}(T,m)}{2m}}$ から求まる。

> **【臨界温度】**
> 
> $$n_0=n_{\text{ex}}(T=T_c,\ \mu=m).$$
>

**例 1** 相対論的ボソン（Relativistic bosons）　 $n_0\gg m^3$、$m\ll T_c$：

$$
E_k\simeq|\vec k|\ \Rightarrow\ n_{\text{ex}}(T,\mu)\approx\frac{\mu T^2}{3}+\frac{\mu^3}{6\pi^2},\qquad T_c=\sqrt{\frac{3n_0}{m}} .
$$

**例 2** 非相対論的極限（Non-relativistic limit）　 $n_0\ll m^3$、$T_c\ll m$：

$$
E_k\simeq m+\frac{\vec k^2}{2m}\ \Rightarrow\ n_{\text{ex}}(T,\mu)\simeq\int\frac{d^3k}{(2\pi)^3}\frac1{e^{k^2/2mT}-1}=\Big(\frac{mT}{2\pi}\Big)^{3/2}\zeta(3/2),\qquad
T_c=\frac{2\pi}{m}\Big(\frac{n_0}{\zeta(3/2)}\Big)^{2/3}.
$$

## 8　Dirac 場（Dirac field）

Free Dirac field（自由 Dirac 場）：$\mathcal L_0=\bar\psi(i\partial\!\!\!/-m)\psi$、

$$
\gamma^0=\begin{pmatrix}I_2&0\\0&-I_2\end{pmatrix},\qquad \gamma^i=\begin{pmatrix}0&\sigma_i\\-\sigma_i&0\end{pmatrix}.
$$

共役場：

$$
\Pi\equiv\frac{\partial\mathcal L_0}{\partial\dot\psi}=\bar\psi\,i\gamma^0=i\psi^\dagger .
$$

$\psi$ を independent field（独立な場）とみなす：Hamiltonian formalism（ハミルトン形式）では $\psi$ と $\psi^\dagger$ は独立である。

$$
\begin{aligned}
\mathcal H_0(\psi,\Pi)&=\Pi\dot\psi-\mathcal L_0(\bar\psi\to-i\Pi\gamma^0)
=\Pi\dot\psi+i\Pi\gamma^0\big(i\gamma^0\partial_t+i\vec\gamma\cdot\nabla-m\big)\psi\\
&=-\Pi\big(\vec\alpha\cdot\nabla+im\gamma^0\big)\psi,\qquad \vec\alpha\equiv\gamma^0\vec\gamma .
\end{aligned}
$$

独立な場を $(\psi,\Pi)$ から $(\psi,\bar\psi)$ に等価的に取り替えることができる（正準方程式は変わりうる）が、**path integral のレベルでは影響はない。**

$$
\mathcal H_0=\bar\psi\big(-i\vec\gamma\cdot\nabla+m\big)\psi,\qquad \bar\psi=\psi^\dagger\gamma_0=-i\Pi\gamma_0\quad\text{（$\bar\psi$ と真の共役場 $\Pi$ の関係）}.
$$

**保存荷.** $\psi\to\psi'=e^{i\alpha}\psi$ は global $U(1)$ symmetry（大域的対称性）であり、対応する Noether current は $J^\mu=\bar\psi\gamma^\mu\psi$、$\mathcal N=\bar\psi\gamma^0\psi$。 $\dot\psi=\partial_t\psi=i\partial_\tau\psi$ を用いると：

$$
\begin{aligned}
Z&=\mathcal N\int\mathcal D\Pi\,\mathcal D\psi\,\exp\Big\{\int_X\Pi\dot\psi-(\mathcal H_0-\mu\mathcal N)\Big\}\\
&=\mathcal N'\int\mathcal D\bar\psi\,\mathcal D\psi\,\exp\Big\{\int_X-\bar\psi\gamma_0\partial_\tau\psi-\bar\psi\big(-i\vec\gamma\cdot\nabla+m\big)\psi+\mu\bar\psi\gamma^0\psi\Big\}\\
&=\int\mathcal D\bar\psi\,\mathcal D\psi\,\exp\Big\{\int_X\bar\psi\big(i\partial\!\!\!/+\mu\gamma^0-m\big)\psi\Big\}
=\int\mathcal D\bar\psi\,\mathcal D\psi\,\exp\Big\{\int_X\bar\psi\big(iD\!\!\!\!/-m\big)\psi\Big\},
\end{aligned}
$$

$D_\mu\equiv\partial_\mu-iA_\mu$、$A_\mu=(\mu,\vec0)$。

## 8.1　自由 Dirac 場（Free Dirac field）の $Z_0$ の計算

anti-PBC（反周期境界条件）に対しても Fourier expansion（Fourier 展開）が使える：

$$
\begin{cases}
\psi(\tau,\vec x)=\dfrac1{\sqrt V}\displaystyle\sum_{n=-\infty}^{+\infty}e^{i\omega_n\tau+i\vec k\cdot\vec x}\tilde\psi(\omega_n,\vec k)\\[3mm]
\bar\psi(\tau,\vec x)=\dfrac1{\sqrt V}\displaystyle\sum_{n=-\infty}^{+\infty}e^{-i\omega_n\tau-i\vec k\cdot\vec x}\tilde{\bar\psi}(\omega_n,\vec k)
\end{cases}
\quad\text{or}\quad
\begin{cases}
\psi(X)=\dfrac1{\sqrt V}\displaystyle\sum_Ke^{-iK\cdot X}\psi_K\\[3mm]
\bar\psi(X)=\dfrac1{\sqrt V}\displaystyle\sum_Ke^{iK\cdot X}\bar\psi_K
\end{cases}
$$

$\psi_K$ は Grassmann 数；$\omega_n=(2n+1)\pi/\beta$ は **フェルミオン松原振動数**（fermionic Matsubara mode）である。 **ここで $\psi(X),\bar\psi(X)$ は APBC の制約をもつ独立な Grassmann 場であり、$\psi_K,\bar\psi_K$ は独立な Grassmann 数である。**

**次元解析.** $[\mathcal L_0]=\mathrm{MeV}^4$、$[\bar\psi]=[\psi]=\mathrm{MeV}^{3/2}$ なので、ここでは $\frac1{\sqrt V}$ をとって $\psi_K,\bar\psi_K$ を dimensionless（無次元）にする。

$$
\begin{aligned}
\int_X\bar\psi\big(i\partial\!\!\!/+\mu\gamma^0-m\big)\psi
&=\frac1V\int_X\sum_K\sum_{K'}e^{iK\cdot X}\bar\psi_K\big(i\partial\!\!\!/+\mu\gamma^0-m\big)e^{-iK'\cdot X}\psi_{K'}\\
&=\frac1V\int_X\sum_K\sum_{K'}\bar\psi_Ke^{i(K-K')\cdot X}\big(K\!\!\!/+\mu\gamma^0-m\big)\psi_{K'}\\
&=\frac1V\beta V\sum_K\sum_{K'}\delta^{(4)}_{KK'}\,\bar\psi_K\big(K\!\!\!/+\mu\gamma^0-m\big)\psi_{K'}\\
&=-\sum_{KQ}\bar\psi_KD_{KQ}\psi_Q,
\end{aligned}
$$

$$
D_{K,Q}\equiv\frac{S_0^{-1}(K)}{T}\delta^{(4)}_{KQ},\qquad S_0^{-1}(K)\equiv m-\mu\gamma^0-K\!\!\!/ .
$$

$$
Z_0=\int\prod_Kd\bar\psi_Kd\psi_K\exp\Big(-\sum_{K,Q}\bar\psi_KD_{KQ}\psi_Q\Big)=\det\nolimits_{K,4\times4}D=\prod_K\det\nolimits_{4\times4}\frac{S_0^{-1}(K)}{T}.
$$

$\det_{2N\times2N}\begin{pmatrix}A&B\\C&D\end{pmatrix}=\det_{N\times N}(AD-BD^{-1}CD)$ を用いる。Dirac 表示では、

$$
\frac{S_0^{-1}}{T}=\frac{m-K\!\!\!/-\mu\gamma^0}{T}=\begin{pmatrix}\frac{m-k_0-\mu}{T}I_2&\frac1T\vec k\cdot\vec\sigma\\[1mm]-\frac1T\vec k\cdot\vec\sigma&\frac{m+k_0+\mu}{T}I_2\end{pmatrix},
$$

$$
\det\frac{S_0^{-1}}{T}=\det\Big(\frac{m-k_0-\mu}{T}\frac{m+k_0+\mu}{T}I_2+\frac1{T^2}(\vec k\cdot\vec\sigma)^2\Big)
$$

$$
\overset{(\vec k\cdot\vec\sigma)^2=\vec k^2}{=\!=}\det\Big(\frac{m^2-(k_0+\mu)^2+\vec k^2}{T^2}I_2\Big)=\Big(\frac{E_k^2-(k_0+\mu)^2}{T^2}\Big)^2 .
$$

> **【自由 Dirac 場】**
> 
> $$Z_0=\prod_K\det\frac{S_0^{-1}(K)}{T}=\prod_K\Big(\frac{E_k^2-(k_0+\mu)^2}{T^2}\Big)^2 .$$
>

## 8.2　フェルミオンの松原和（Fermionic Matsubara sum）

同様に $\omega_n$ dependence（依存性）を取り出し、$K,-K$ の pair を考える：

$$
\begin{aligned}
\big[E_k^2-(k_0+\mu)^2\big]\big[E_k^2-(-k_0+\mu)^2\big]
&=\big(E_k^2-(k_0+\mu)^2\big)\big(E_k^2-(k_0-\mu)^2\big)\\
&=(E_k^2-k_0^2-\mu^2)^2-(2k_0\mu)^2
=(E_k^2+\omega_n^2-\mu^2)^2+4\omega_n^2\mu^2\\
&=\omega_n^4+2\omega_n^2(E_k^2+\mu^2)+(E_k+\mu)^2(E_k-\mu)^2\\
&=\omega_n^4+\omega_n^2\big[(E_k+\mu)^2+(E_k-\mu)^2\big]+(E_k+\mu)^2(E_k-\mu)^2\\
&=\big[\omega_n^2+(E_k+\mu)^2\big]\big[\omega_n^2+(E_k-\mu)^2\big].
\end{aligned}
$$

$$
Z_0=\prod_K\Big(\frac{E_k^2-(k_0+\mu)^2}{T^2}\Big)\Big(\frac{E_k^2-(-k_0+\mu)^2}{T^2}\Big)
=\prod_K\frac{\omega_n^2+(E_k+\mu)^2}{T^2}\,\frac{\omega_n^2+(E_k-\mu)^2}{T^2},
$$

$$
\ln Z_0=\sum_K\Big\{\ln\frac{\omega_n^2+(E_k-\mu)^2}{T^2}+\ln\frac{\omega_n^2+(E_k+\mu)^2}{T^2}\Big\}.
$$

ここで

$$
\sum_n\ln\frac{\omega_n^2+(E_k-\mu)^2}{T^2}=\sum_n\ln\Big[(2n+1)^2\pi^2+\Big(\frac{E_k-\mu}{T}\Big)^2\Big]
$$

$$
=2\sum_n\int_1^{\beta(E_k-\mu)}dx\,\frac{x}{(2n+1)^2\pi^2+x^2}+\ln\big[(2n+1)^2\pi^2+1\big].
$$

$$
\begin{aligned}
\sum_n\frac1{(2n+1)^2\pi^2+x^2}&=\sum_{n=-\infty}^{+\infty}\frac{T^2}{(xT)^2-k_0^2}=T\sum_{n=-\infty}^{+\infty}f(k_0=-i\omega_n),\quad f(k_0)=\frac{T}{(xT)^2-k_0^2}\\
&=\frac1\beta\,\frac1{2\pi i}\oint dk_0\,f(k_0)\,\frac\beta2\tanh\frac{\beta k_0}2\\
&=\frac1{2\pi i}\oint dk_0\,\frac{T}{(xT)^2-k_0^2}\Big(\frac12-\frac1{e^{\beta k_0}+1}\Big)\\
&=-\sum_\pm\operatorname{Res}\frac{T}{(xT)^2-k_0^2}\Big(\frac12-\frac1{e^{\beta k_0}+1}\Big)\Big|_{k_0\to\pm xT}\\
&=-\Big(-\frac{T}{2xT}\Big(\frac12-\frac1{e^x+1}\Big)+\frac{T}{2xT}\Big(\frac12-\frac1{e^{-x}+1}\Big)\Big)\\
&=\frac1{2x}\Big(\frac1{1+e^{-x}}-\frac1{e^x+1}\Big)=\frac1{2x}\,\frac{e^x-1}{e^x+1}.
\end{aligned}
$$

（周回路は前と同じ：まず $\tanh$ の極を囲み、次に $f$ の極 $\pm xT$ を時計回りに囲むように変形する。）

$$
\begin{aligned}
\Rightarrow\ \sum_n\ln\frac{\omega_n^2+(E_k-\mu)^2}{T^2}&=\int_1^{\beta(E_k-\mu)}dx\,\frac{e^x-1}{e^x+1}+\text{Divergence}\\
&=\int_1^{\beta(E_k-\mu)}dx\Big(\frac{2e^x}{e^x+1}-1\Big)+\text{Divergence}\\
&=-\beta(E_k-\mu)+2\ln\big[1+e^{\beta(E_k-\mu)}\big]\\
&=\beta(E_k-\mu)+\ln\frac{(1+e^{\beta(E_k-\mu)})^2}{(e^{\beta(E_k-\mu)})^2}\\
&=\beta(E_k-\mu)+2\ln\big(1+e^{-\beta(E_k-\mu)}\big).
\end{aligned}
$$

> **【自由 Dirac 場の熱力学】**
> 
> $$\ln Z_0=\sum_{\vec k}2\Big(\beta E_k+\ln\big(1+e^{-\beta(E_k-\mu)}\big)+\ln\big(1+e^{-\beta(E_k+\mu)}\big)\Big)$$
> 
> $$=2V\int\frac{d^3k}{(2\pi)^3}\Big(\beta E_k+\ln\big(1+e^{-\beta(E_k-\mu)}\big)+\ln\big(1+e^{-\beta(E_k+\mu)}\big)\Big),$$
> 
> $$\Omega_0=-T\ln Z_0=-2V\int\frac{d^3k}{(2\pi)^3}\Big\{E_k+T\ln\big(1+e^{-\beta(E_k-\mu)}\big)+T\ln\big(1+e^{-\beta(E_k+\mu)}\big)\Big\},$$
> 
> $$n_0=-\frac1V\frac{\partial\Omega_0}{\partial\mu}=2\int\frac{d^3\vec k}{(2\pi)^3}\Big[\underbrace{\frac1{e^{\beta(E_k-\mu)}+1}}_{\text{particle}}-\underbrace{\frac1{e^{\beta(E_k+\mu)}+1}}_{\text{anti-particle}}\Big].$$
>

因子 2 は spin degeneracy（スピン縮退）に由来する。

## 9　スピン 1 のベクトル場（Spin-1 vector field）

$$
\text{Spin-1 vector field}\begin{cases}\text{massless:}&\text{EM field}\\ \text{massive:}&\begin{cases}W,Z\ \text{bosons}\ \ \text{（電弱理論）}\\ \text{vector mesons}\end{cases}\end{cases}
$$

## 9.1　まず massive vector field（質量をもつベクトル場）を議論する

Free Lagrangian（自由ラグランジアン）と conjugate field（共役場）：

$$
\mathcal L_0=-\frac14F_{\mu\nu}F^{\mu\nu}+\frac12m^2V_\mu V^\mu,\qquad F^{\mu\nu}\equiv\partial^\mu V^\nu-\partial^\nu V^\mu,
$$

$$
\Pi_\mu\equiv(\Pi_0,\vec\Pi)\equiv\frac{\partial\mathcal L_0}{\partial(\partial_0V^\mu)}=-F_{0\mu}=(0,\ -\dot V_i+\partial_iV_0).
$$

$\Pi_0=0$ は $V^0$ が独立な自由度でないことを示している $\to$ 独立な自由度は 3 個残る。

古典場の理論では $V_0$ は独立でない。EOM（運動方程式）：$\partial_\mu F^{\mu\nu}+m^2V^\nu=0$ $\Rightarrow$ 0 成分：

$$
V^0=-\frac1{m^2}\partial_\mu F^{\mu0}=-\frac1{m^2}\partial_iF^{i0}=-\frac1{m^2}\nabla\cdot\vec\Pi .
$$

Hamiltonian formalism では $\vec V,\vec\Pi$ が独立な場の成分であり、$V^0=-\frac1{m^2}\nabla\cdot\vec\Pi$ によって $V^0$ が決まる。

$$
\mathcal H_0=\big(\Pi_\mu\dot V^\mu-\mathcal L_0\big)(V,\Pi)=\big(\underbrace{-\vec\Pi\cdot\dot{\vec V}}_{}-\mathcal L_0\big)(V,\Pi),
$$

$\Pi_\mu\dot V^\mu=-\vec\Pi\cdot\dot{\vec V}$ なので、独立でない $\Pi_0,V^0$ の部分は現れない。**このとき $\vec V,\vec\Pi$ が独立変数である：** $\dot{\vec V}=-\vec\Pi-\nabla V^0=-\vec\Pi+\frac1{m^2}\nabla(\nabla\cdot\vec\Pi)$。

電磁気学では $-\frac14F^{\mu\nu}F_{\mu\nu}=\frac12(\vec E^2-\vec B^2)$、$\vec E\equiv-\nabla V^0-\dot{\vec V}\equiv\vec\Pi$、$B^i=-\frac12\varepsilon^{ijk}F^{jk}$。よって

$$
\begin{aligned}
\mathcal H_0&=-\vec\Pi\cdot\Big(-\vec\Pi+\frac1{m^2}\nabla(\nabla\cdot\vec\Pi)\Big)-\frac12(\vec\Pi^2-\vec B^2)-\frac12m^2\Big[\frac1{m^4}(\nabla\cdot\vec\Pi)^2-\vec V^2\Big]\\
&=\frac12(\vec\Pi^2+\vec B^2)\ \underbrace{-\frac1{m^2}\vec\Pi\cdot\nabla(\nabla\cdot\vec\Pi)}_{=-\frac1{m^2}\nabla\cdot(\vec\Pi(\nabla\cdot\vec\Pi))+\frac1{m^2}(\nabla\cdot\vec\Pi)^2}\ -\frac{m^2}2\Big(\frac1{m^4}(\nabla\cdot\vec\Pi)^2-\vec V^2\Big),
\end{aligned}
$$

ここで $-\frac1{m^2}\nabla\cdot(\vec\Pi(\nabla\cdot\vec\Pi))$ は surface term（表面項）である。したがって

> **【Massive vector field のハミルトニアン密度】**
> 
> $$\mathcal H_0=\frac12\Big[\vec\Pi^2+\frac1{m^2}(\nabla\cdot\vec\Pi)^2+\vec B^2+m^2\vec V^2\Big],\qquad\text{独立な場は }\vec\Pi,\ \vec V .$$
>

**conserved charge（保存荷）がないので、化学ポテンシャルは導入できない。**

## 9.2　経路積分（Path integral）

$$
Z_0=\int_{\text{PBC}}\mathcal D\vec\Pi\,\mathcal D\vec V\,\exp\Big\{\int_X\big(-\vec\Pi\cdot\dot{\vec V}-\mathcal H_0\big)\Big\}
$$

（PBC：Grassmann field ではないため。）Fourier 分解：

$$
\vec V(X)=\sqrt{\frac\beta V}\sum_Ke^{-iK\cdot X}\vec V_K,\qquad \vec\Pi(X)=\sqrt{\frac1{\beta V}}\sum_Ke^{-iK\cdot X}\vec\Pi_K .
$$

$\vec B^2=\frac14\varepsilon^{nij}\varepsilon^{nlm}F^{ij}F^{lm}=\frac12F^{ij}F^{ij}=(\partial^iV^j-\partial^jV^i)\partial^iV^j$ を用いると：

$$
\begin{aligned}
\int_X\big(-\vec\Pi\cdot\dot{\vec V}-\mathcal H_0\big)
&=\sum_{KQ}\Big[-\frac1V\vec\Pi_K(-iq_0)\cdot\vec V_Q-\frac{T}{2V}\vec\Pi_K\cdot\vec\Pi_Q+\frac{T}{2m^2V}\vec\Pi_K\cdot\vec k\,\vec q\cdot\vec\Pi_Q\\
&\qquad-\frac{m^2}{2TV}\vec V_K\cdot\vec V_Q+\frac1{2TV}(k^iV_K^j-k^jV_K^i)q^iV_Q^j\Big]\frac VT\delta^{(4)}_{K,-Q}\\
&=-\frac12\sum_K\Big[\vec\Pi_K\cdot\overleftrightarrow M(\vec k)\cdot\vec\Pi_{-K}+\underbrace{2i\frac{k_0}T\vec\Pi_K\cdot\vec V_{-K}}_{}+\vec V_K\cdot\overleftrightarrow N^{-1}(\vec k)\cdot\vec V_{-K}\Big],
\end{aligned}
$$

（交差項：$K$ からは $i\frac{k_0}T\vec\Pi_K\cdot\vec V_{-K}$、$-K$ からは $-i\frac{k_0}T\vec\Pi_{-K}\cdot\vec V_K$ が出て、両者は $\sum_K$ のもとで足し合わされる。）

$$
\overleftrightarrow M(\vec k)\equiv I_3+\frac{\vec k\vec k}{m^2},\qquad \overleftrightarrow N^{-1}(\vec k)\equiv\frac{E_k^2}{T^2}I_3-\frac{\vec k\vec k}{T^2}.
$$

まず $\vec\Pi_K$ 場について積分する。平方完成と同様にして交差項を消去する：

$$
\vec\Pi_K\cdot\overleftrightarrow M(\vec k)\cdot\vec\Pi_{-K}+2i\frac{k_0}T\vec\Pi_K\cdot\vec V_{-K}
=\underbrace{\Big(\vec\Pi_K-i\frac{k_0}T\vec V_KM^{-1}\Big)}_{\vec\Pi'_K}\cdot\overleftrightarrow M\cdot\Big(\vec\Pi_{-K}+i\frac{k_0}TM^{-1}\vec V_{-K}\Big)-\frac{k_0^2}{T^2}\vec V_KM^{-1}\vec V_{-K}.
$$

したがって

$$
\begin{aligned}
\int_X\big(-\vec\Pi\cdot\dot{\vec V}-\mathcal H_0\big)&=-\frac12\sum_K\Big\{\vec\Pi_K'^{\,T}M(\vec k)\vec\Pi'_{-K}+\vec V_K^T\Big[N^{-1}(\vec k)-\frac{k_0^2}{T^2}M^{-1}\Big]\vec V_{-K}\Big\}\\
&=-\frac12\sum_K\Big\{\big(\mathrm{Re}\,\vec\Pi'_K\cdot\overleftrightarrow M\cdot\mathrm{Re}\,\vec\Pi'_K+\mathrm{Im}\cdots\big)+(\cdots)\Big\}.
\end{aligned}
$$

したがって（添字 $0$ は $K=0$ のモードを表す）

$$
\begin{aligned}
Z_0&=\int d\vec\Pi_0\,d\vec V_0\,\exp\Big\{-\frac12\vec\Pi'_0\cdot\overleftrightarrow M(0)\cdot\vec\Pi'_0-\frac12\vec V_0\cdot\overleftrightarrow N^{-1}(0)\cdot\vec V_0\Big\}\\
&\quad\times\int\prod_{K>0}d\mathrm{Re}\,\vec\Pi_K\,d\mathrm{Im}\,\vec\Pi_K\,\exp\Big\{-\mathrm{Re}\,\vec\Pi_K\cdot\overleftrightarrow M(\vec k)\cdot\mathrm{Re}\,\vec\Pi_K-\mathrm{Im}\cdots\Big\}\\
&\quad\times\int\prod_{K>0}d\mathrm{Re}\,\vec V_K\,d\mathrm{Im}\,\vec V_K\,\exp\Big\{-\mathrm{Re}\,\vec V_K\cdot\Big(\overleftrightarrow N^{-1}(\vec k)-\frac{k_0^2}{T^2}\overleftrightarrow M^{-1}(\vec k)\Big)\cdot\mathrm{Re}\,\vec V_K-\mathrm{Im}\cdots\Big\}.
\end{aligned}
$$

すなわち

$$
Z_0=\Big\{\det\nolimits_{3\times3}\overleftrightarrow M(0)\cdot\overleftrightarrow N^{-1}(0)\Big\}^{-1/2}
$$

$$
\times\prod_{K>0}\Big\{\det\nolimits_{3\times3}\overleftrightarrow M(\vec k)\cdot\Big(\overleftrightarrow N^{-1}(\vec k)-\frac{k_0^2}{T^2}\overleftrightarrow M^{-1}(\vec k)\Big)\Big\}^{-1}
$$

$$
=\prod_K\Big\{\det\nolimits_{3\times3}\overleftrightarrow M(\vec k)\cdot\Big[\overleftrightarrow N^{-1}(\vec k)-\frac{k_0^2}{T^2}\overleftrightarrow M^{-1}(\vec k)\Big]\Big\}^{-1/2},
$$

$$
\begin{aligned}
\overleftrightarrow M(\vec k)\cdot\Big[\overleftrightarrow N^{-1}(\vec k)-\frac{k_0^2}{T^2}\overleftrightarrow M^{-1}(\vec k)\Big]
&=\Big(I_3+\frac{\vec k\vec k}{m^2}\Big)\cdot\Big(\frac{E_k^2}{T^2}I_3-\frac{\vec k\vec k}{T^2}\Big)-\frac{k_0^2}{T^2}I_3\\
&=\frac{E_k^2}{T^2}I_3+\frac{E_k^2}{T^2}\frac{\vec k\vec k}{m^2}-\frac{m^2\vec k\vec k}{T^2m^2}-\frac{(\vec k\cdot\vec k)\vec k\vec k}{m^2T^2}-\frac{k_0^2}{T^2}I_3
=\frac1{T^2}(E_k^2+\omega_n^2)I_3 .
\end{aligned}
$$

（$\vec k\vec k$ の項：$E_k^2-m^2-\vec k\cdot\vec k=0$。）したがって

> **【Massive vector field】**
> 
> $$Z_0=\prod_K\Big(\frac{\omega_n^2+E_k^2}{T^2}\Big)^{-3/2},\qquad \ln Z_0=-\frac32\sum_K\ln\frac{\omega_n^2+E_k^2}{T^2},$$
> 
> $$\text{Matsubara sum}\ \Rightarrow\ \ln Z_0=-3\frac VT\int\frac{d^3k}{(2\pi)^3}\Big[\frac{E_k}2+T\ln\big(1-e^{-E_k/T}\big)\Big],\qquad \Omega=-T\ln Z_0=-pV .$$
>

spin degeneracy（スピン縮退度）$=3$。

## 9.3　次に massless vector field（質量ゼロのベクトル場）を議論する

$$
\mathcal L_0=-\frac14F_{\mu\nu}F^{\mu\nu},\qquad F^{\mu\nu}\equiv\partial^\mu A^\nu-\partial^\nu A^\mu .
$$

conjugate field：$\Pi_\mu=(\Pi_0,-\vec\Pi)=\dfrac{\partial\mathcal L_0}{\partial\dot A^\mu}=-F_{0\mu}=(0,-\vec E)$。

$\Pi_0,A_0$ が独立でないのは massive field と同じである。しかし EM field（電磁場）には偏極方向が 2 つしかないので、$\vec A$ 場の中にもまだ独立でない成分が一つある。 **これは gauge invariance（ゲージ不変性）によるもの、すなわち $\mathcal L_0$ が gauge transformation（ゲージ変換）のもとで不変であることに起因する。**

$\mathcal L_0$ は local $U(1)$ transformation（局所変換）のもとで不変である：

$$
A^\mu\to A'^\mu=A^\mu+\partial^\mu\Lambda\qquad\text{$\Rightarrow$ $A^\mu$ が physical なら $A^\mu+\partial^\mu\Lambda$ も physical であり、$\Lambda$ は任意。}
$$

$\Lambda=F(t,x,y)-\int_{z_0}^zdz'\,A^3(t,x,y,z')$ ととれば、s.t.（それによって）$A^3$ 成分を消去できる。これが **軸性ゲージ**（axial gauge）である。

$$
\Pi_i=-\Pi^i=-E^i=\partial_iA_0-\partial_0A_i=\partial_iA^0+\dot A^i,\qquad i=1,2 .
$$

$\Pi_3=-E^3$。$\nabla\cdot\vec E=0$ より $\partial_3E^3=\partial_1\Pi_1+\partial_2\Pi_2$ なので、$E^3=E^3[\Pi_1,\Pi_2]$ は $\Pi_1,\Pi_2$ 場によって決まる。

**いまや Hamiltonian formalism には $A_1,A_2,\Pi_1,\Pi_2$ の 2 組の独立な共役変数しかない。**

$$
\begin{aligned}
\mathcal H_0&=\big(\Pi_\mu\dot A^\mu-\mathcal L_0\big)(\Pi^i,A^i)=\sum_{i=1,2}\Pi_i\dot A^i-\mathcal L_0\\
&=-\sum_{i=1,2}\Pi^i(-\Pi^i-\partial_iA^0)-\frac12\big(\Pi_1^2+\Pi_2^2+\underbrace{E_3^2}_{\text{}\Pi_1,\Pi_2\text{ の汎関数}}-\vec B^2\big)\\
&=\frac12(\Pi_1^2+\Pi_2^2)-\frac12E_3^2+\frac12\vec B^2+\sum_{i=1,2}\Pi^i\partial_iA^0\\
&=\frac12(\vec E^2+\vec B^2),
\end{aligned}
$$

ここで $\sum_{i=1,2}\Pi^i\partial_iA^0\xrightarrow{\text{部分積分}}-A^0\sum_{i=1,2}\partial_i\Pi^i=-A^0\nabla\cdot\vec\Pi+A^0\partial_3E^3=A^0\partial_3E^3\xrightarrow{\text{部分積分}}-E^3\partial_3A^0=E_3^2$。

## 9.4　経路積分（Path integral, massless）

$$
Z_0=\int\mathcal D\Pi_1\mathcal D\Pi_2\mathcal DA^1\mathcal DA^2\,\exp\Big\{\int_X\sum_{i=1,2}\Pi_i\dot A^i-\mathcal H_0\Big\}.
$$

ここでは $E_3=E_3[\Pi_1,\Pi_2]$ があって計算しにくいので、次を導入してみる

$$
\mathbb 1=\int\mathcal D\Pi_3\,\delta\big[\Pi_3+E^3[\Pi_1,\Pi_2]\big]\qquad\text{（{汎関数 $\delta$ 関数}（functional delta function）、無限次元）},
$$

$$
Z_0=\int\mathcal D\Pi_1\mathcal D\Pi_2\mathcal D\Pi_3\mathcal DA^1\mathcal DA^2\,\delta\big[\Pi_3+E^3[\Pi_1,\Pi_2]\big]\exp\Big\{\int_X\sum_{i=1,2}\Pi_i\dot A^i-\mathcal H_0\Big\}.
$$

$\nabla\cdot\vec\Pi=0=\partial_1\Pi^1+\partial_2\Pi^2+\partial_3\Pi^3\iff E^3=E^3[\Pi_1,\Pi_2]$ を用いると：

$$
\delta[\Pi_3+E^3]=\Big|\det\frac{\delta(\nabla\cdot\vec\Pi(X))}{\delta(\Pi_3(Y))}\Big|\,\delta[\nabla\cdot\vec\Pi],\qquad
\det\frac{\delta(\nabla\cdot\vec\Pi(X))}{\delta(\Pi_3(Y))}=\det\big[-\partial_3\delta^{(4)}(X-Y)\big]=\det M_{XY}.
$$

<strong>これが </strong>Faddeev–Popov 行列式<strong>（Faddeev–Popov determinant）であり、温度 $T$ に依存する寄与をもたらす。</strong> ここでは $A_3=0$ でもあるので、$\mathbb 1=\int\mathcal DA^3\,\delta[A^3]$ も導入すると

$$
Z_0=\mathcal N\int\mathcal D\vec\Pi\,\mathcal D\vec A\,\delta[\nabla\cdot\vec\Pi]\,\delta[A^3]\,\det M_{XY}\,\exp\Big\{\int_X-\vec\Pi\cdot\dot{\vec A}-\mathcal H_0\Big\}.
$$

$\Pi^3,A^3$ の独立性を回復させる代わりに gauge の制約を導入した $\Rightarrow$ 他の gauge にも一般化できる。

Functional delta function（汎関数デルタ関数）も $\frac1{2\pi}\int e^{ik\cdot x}dk$ のような積分で表せる：

$$
\delta[\nabla\cdot\vec\Pi]=\mathcal N\int\mathcal DA^\tau\,\exp\Big(i\int_XA^\tau\,\nabla\cdot\vec\Pi\Big)
$$

$$
=\mathcal N'\int\mathcal DA^0\,\exp\Big(\int_XA^0\,\nabla\cdot\vec\Pi\Big)
\overset{\text{部分積分}}{=}\mathcal N''\int\mathcal DA^0\,\exp\Big(\int_X-\vec\Pi\cdot\nabla A^0\Big).
$$

したがって

$$
Z_0=\mathcal N\int\mathcal D\vec\Pi\,\mathcal DA^0\,\mathcal D\vec A\,\det M_{XY}\,\delta[A^3]\,\exp\Big[\int_X-\vec\Pi\cdot(\nabla A^0+\dot{\vec A})-\frac12(\vec\Pi^2+\vec B^2)\Big].
$$

$\vec\Pi'=\vec\Pi+\nabla A^0+\dot{\vec A}$ と置換すると：

$$
Z_0=\underbrace{\mathcal N\int\mathcal D\vec\Pi'\exp\Big(-\frac12\int_X\vec\Pi'^2\Big)}_{\mathcal N'}\times\int\mathcal DA^0\mathcal DA^1\mathcal DA^2\,\det M_{XY}\,\exp\Big(\int_X\mathcal L_0\Big|_{A^3=0}\Big),
$$

$$
\mathcal L_0\big|_{A^3=0}=\frac12\big[(\nabla A^0+\dot{\vec A})^2-\vec B^2\big]
=-\frac12\begin{pmatrix}A^0&A^1&A^2\end{pmatrix}
\begin{pmatrix}\Delta&\partial_0\partial_1&\partial_0\partial_2\\ \partial_0\partial_1&\partial_0^2-\partial_2^2-\partial_3^2&\partial_1\partial_2\\ \partial_0\partial_2&\partial_1\partial_2&\partial_0^2-\partial_1^2-\partial_3^2\end{pmatrix}
\begin{pmatrix}A^0\\A^1\\A^2\end{pmatrix}.
$$

（部分積分した後の形。）Fourier transform を行う：$A^\mu(X)=\sqrt{\frac\beta V}\sum_Ke^{-iK\cdot X}A^\mu_K$、$iA^\tau=A^0$、$\partial_0=i\partial_\tau$：

$$
\int_X\mathcal L_0=-\frac1{2T^2}\sum_K\begin{pmatrix}A^\tau_K&A^1_K&A^2_K\end{pmatrix}
\begin{pmatrix}\vec k^2&\omega_nk_x&\omega_nk_y\\ \omega_nk_x&\omega_n^2+\vec k^2-k_x^2&-k_xk_y\\ \omega_nk_y&-k_xk_y&\omega_n^2+\vec k^2-k_y^2\end{pmatrix}
\begin{pmatrix}A^\tau_{-K}\\A^1_{-K}\\A^2_{-K}\end{pmatrix}
$$

$$
=-\frac1{2T^2}\sum_KA_K^TB(K)A_{-K}.
$$

$K=0$ の項を除外することに注意すべきである。したがって

$$
Z_0=\mathcal N'\det M_{XY}\prod_{K\neq0}\Big(\det\nolimits_{3\times3}\frac{B(K)}{T^2}\Big)^{-1/2}
=\mathcal N'\det M_{XY}\prod_{K\neq0}\Big\{\frac1{T^6}(\omega_n^2+\vec k^2)^2k_z^2\Big\}^{-1/2}.
$$

これは等方的ではないことがわかる。まだ Faddeev–Popov determinant を計算していないからである。

## 9.5　Faddeev–Popov 行列式（Faddeev–Popov determinant）

$\det M_{XY}$ は Grassmann field の積分で表せる：

$$
\det M_{XY}=\mathcal N\int\mathcal D\bar\eta\,\mathcal D\eta\,\exp\Big\{-\int_{X,Y}\bar\eta(X)M_{XY}\eta(Y)\Big\}
=\mathcal N\int\mathcal D\bar\eta\,\mathcal D\eta\,\exp\Big\{-\int_X\bar\eta(X)(-\partial_3)\eta(X)\Big\}.
$$

Fourier transformation によって path integral を多重積分に変える： $\eta(X)=\frac1{\sqrt V}\sum_Ke^{-iK\cdot X}\eta_K$、$\bar\eta(X)=\frac1{\sqrt V}\sum_Ke^{iK\cdot X}\bar\eta_K$。

$$
\begin{aligned}
\int_X\bar\eta(X)\partial_3\eta(X)&=\frac1V\int_X\sum_K\sum_{K'}e^{iK\cdot X}\bar\eta_K\,(ik'_z)\,e^{-iK'\cdot X}\eta_{K'}\\
&=\frac1V\sum_K\sum_{K'}\beta V\delta^{(4)}_{KK'}\,\bar\eta_K(ik_z)\eta_{K'}
=\beta\sum_K\bar\eta_K\,ik_z\,\eta_K .
\end{aligned}
$$

したがって

$$
\det M_{XY}=\mathcal N\int\prod_Kd\bar\eta_Kd\eta_K\,\exp\{\bar\eta_K(ik_z\beta)\eta_K\}=\mathcal N'\prod_{K\neq0}\frac{k_z}{T}
$$

> **【Massless vector field（光子気体）】**
> 
> $$\Rightarrow\ Z_0=\prod_{K\neq0}\Big(\frac{\omega_n^2+\vec k^2}{T^2}\Big)^{-1},\qquad \ln Z_0=-\frac22\sum_{K\neq0}\ln\Big(\frac{\omega_n^2+\vec k^2}{T^2}\Big),$$
> 
> $$p_0=\frac TV\ln Z_0=-2\int\frac{d^3\vec k}{(2\pi)^3}\Big[\frac k2+T\ln\big(1-e^{-k/T}\big)\Big].$$
>

したがって polarization degeneracy（偏極の縮退度）は 2 であり、$\frac k2$ の項は divergent vacuum pressure（発散する真空圧力）である。真空項を除くと：

$$
p=-2T\int\frac{d^3k}{(2\pi)^3}\ln\big(1-e^{-k/T}\big)=-2\frac{T^4}{2\pi^2}\int_0^\infty dx\,x^2\ln\big(1-e^{-x}\big)=2\,\frac{\pi^2T^4}{90}.
$$

## 10　任意のゲージに対する一般的な議論（General discussion for arbitrary gauge）

他の gauge から axial gauge へ移る：

$$
A^3(X)\longrightarrow A^3_{\text{axial}}(X)=A^3(X)+\partial^3\Lambda(X)=0\ \Rightarrow\ \frac{\delta A^3(X)}{\delta\Lambda(Y)}=-\partial_3\delta^{(4)}(X-Y).
$$

これは Faddeev–Popov determinant と同じである。$\Lambda$ がある特定の gauge に関係しているからである。

任意の gauge $G[A]=0$ に対して：

$$
\delta[A^3]=\delta\big[G[A]\big]\,\Big|\det\frac{\delta G[A(X)]}{\delta A^3(Y)}\Big| .
$$

したがって

$$
\begin{aligned}
Z_0&=\mathcal N'\int\mathcal DA\,\det\big(-\partial_3\delta^{(4)}(X-Y)\big)\,\delta[A^3]\,\exp\Big(\int_X\mathcal L_0\Big)\\
&=\mathcal N'\int\mathcal DA\,\det\frac{\delta A^3(X)}{\delta\Lambda(Y)}\,\delta\big[G[A]\big]\,\Big|\det\frac{\delta G[A(X)]}{\delta A^3(Y)}\Big|\,\exp\Big(\int_X\mathcal L_0\Big)\\
&=\mathcal N\int\mathcal DA\,\det\Big|\frac{\delta G[A(X)]}{\delta\Lambda(Y)}\Big|\,\delta\big[G[A]\big]\,\exp\Big(\int_X\mathcal L_0\Big),
\end{aligned}
$$

ここで $A(X)$ は任意の場であり、$\Lambda(Y)$ は axial gauge に移るために用いる gauge transform に対応する。

**もう一つの考え方.** $Z_0=\mathcal N\int\mathcal DA\,\exp\big(\int_X\mathcal L_0[A]\big)$ **自体が gauge redundancy（ゲージの冗長性）をもつ**。次を導入する

$$
\mathbb 1=\int\mathcal D\Lambda\,\delta\big[G[A_\Lambda]\big]\det\Big|\frac{\delta G[A_\Lambda(X)]}{\delta\Lambda(Y)}\Big|\ \Big(=\int\mathcal D\Lambda\,\delta[\Lambda]\Big),\qquad
A^\mu_\Lambda(X)=A^\mu(X)+\partial^\mu\Lambda(X),
$$

したがって

$$
Z_0=\Big(\mathcal N\int\mathcal D\Lambda\Big)\int\mathcal DA\,\delta\big[G[A_\Lambda]\big]\det\Big|\frac{\delta G[A_\Lambda(X)]}{\delta\Lambda(Y)}\Big|\exp\Big(\int_X\mathcal L_0[A]\Big)
$$

（上の式とは高々定数しか違わない）、**同じ結果が得られる；axial gauge では $G[A]=A^3$ ととればよい。**

## 10.1　共変ゲージ（Covariant gauge）

もう一つの特別な gauge で計算し、同じ結果が得られることを確かめて gauge invariance を検証しよう。

$$
G[A]=\partial_\mu A^\mu-f(X),\qquad G[A_\Lambda]=\partial_\mu\big[A^\mu+\partial^\mu\Lambda\big]-f(X),
$$

$$
\Rightarrow\ \frac{\delta G[A_\Lambda(X)]}{\delta\Lambda(Y)}=\partial_\mu\partial^\mu\delta^{(4)}(X-Y)=\Box\,\delta^{(4)}(X-Y).
$$

$$
\begin{aligned}
Z_0&=\mathcal N\int\mathcal DA^\mu\,\det\Big|\frac{\delta G[A_\Lambda(X)]}{\delta\Lambda(Y)}\Big|\,\delta\big[G[A_\Lambda]\big]\exp\Big(\int_X\mathcal L_0[A]\Big)\\
&=\int\mathcal DA^\mu\,\underbrace{\det\big[\Box\,\delta^{(4)}(X-Y)\big]}_{}\,\underbrace{\delta\big[\partial_\mu A^\mu-f\big]}_{}\exp\Big(\int_X\mathcal L_0[A]\Big).
\end{aligned}
$$

一つ目の下括弧：もう一つの Faddeev–Popov determinant であり、Grassmann ghost field（ゴースト場）の方法でも求められる。 二つ目の下括弧：$\exp(-\frac1{2\xi}\int_Xf^2)$ を掛けてから $f$ 場について積分すればよく、熱力学に無関係な定数が余分に出るだけである。

$$
Z_0=\Big(\mathcal N\int\mathcal Df\Big)\int\mathcal DA\,\det\big[\Box\,\delta^{(4)}(X-Y)\big]\exp\Big(\int_X\mathcal L_0\underbrace{-\frac1{2\xi}(\partial_\mu A^\mu)^2}_{\text{ゲージ固定項}}\Big).
$$

$$
\begin{aligned}
\int_X\mathcal L_{\text{eff}}&=\int_X\Big[\mathcal L_0-\frac1{2\xi}(\partial_\mu A^\mu)^2\Big]
=\int_X\Big[-\frac12(\partial_\mu A_\nu-\partial_\nu A_\mu)\partial^\mu A^\nu-\frac1{2\xi}(\partial_\mu A^\mu)^2\Big]\\
&=\int_X\frac12\Big[\underbrace{-\partial_\mu(A_\nu\partial^\mu A^\nu)}_{\text{全微分}}+A_\nu\partial_\mu\partial^\mu A^\nu\Big]
+\int_X\frac12\Big[\underbrace{\partial_\nu(A_\mu\partial^\mu A^\nu)}_{\text{全微分}}-A_\mu\partial_\nu\partial^\mu A^\nu\Big]\\
&\quad-\int_X\frac1{2\xi}(\partial_\nu A^\nu)(\partial_\mu A^\mu)\\
&=\int_X\frac12A_\nu\Box A^\nu-\int_X\frac1{2\xi}A_\mu\partial_\nu\partial^\mu A^\nu-\frac12\int_X\Big(1-\frac1\xi\Big)A_\mu\partial_\nu\partial^\mu A^\nu
-\frac1{2\xi}\int_X(\partial_\nu A^\nu)(\partial_\mu A^\mu)\\
&\overset{\text{}\partial\text{ の順序を交換}}{=}\int_X\frac12A_\nu\Box A^\nu-\frac1{2\xi}\int_X\big[A^\mu\partial_\mu(\partial_\nu A^\nu)+(\partial_\nu A^\nu)(\partial_\mu A^\mu)\big]\\
&\quad-\frac12\int_X\Big(1-\frac1\xi\Big)A_\mu\partial_\nu\partial^\mu A^\nu\\
&=\int_X\frac12A_\nu\Box A^\nu-\frac1{2\xi}\int_X\underbrace{\partial^\mu(A_\mu\partial_\nu A^\nu)}_{\text{全微分}}-\frac12\int_X\Big(1-\frac1\xi\Big)A^\mu\partial_\nu\partial_\mu A^\nu\\
&=\frac12\int_XA^\mu\Big(\Box g_{\mu\nu}-\Big(1-\frac1\xi\Big)\partial_\mu\partial_\nu\Big)A^\nu .
\end{aligned}
$$

Ghost（ゴースト）の部分：

$$
\det\big[\Box\,\delta^{(4)}(X-Y)\big]=\mathcal N\int\mathcal D\bar\eta\,\mathcal D\eta\,\exp\Big[-\int_{X,Y}\bar\eta(X)\,\Box\,\delta^{(4)}(X-Y)\,\eta(Y)\Big]
$$

$$
=\mathcal N\int\mathcal D\bar\eta\,\mathcal D\eta\,\exp\Big[-\int_X\bar\eta(X)\,\partial_\mu\partial^\mu\eta(X)\Big].
$$

Fourier transformation：$\eta(X)=\frac1{\sqrt V}\sum_Ke^{-iK\cdot X}\eta_K$、$\bar\eta(X)=\frac1{\sqrt V}\sum_Ke^{iK\cdot X}\bar\eta_K$。

$$
\int_X\bar\eta(X)\,\partial_\mu\partial^\mu\eta(X)=\sum_K\bar\eta_K\frac{K^2}{T^2}\eta_K
$$

$$
\Rightarrow\ \det\big[\Box\,\delta^{(4)}(X-Y)\big]=\mathcal N'\int\prod_Kd\bar\eta_Kd\eta_K\exp\Big[-\sum_K\bar\eta_K\frac{K^2}{T^2}\eta_K\Big]
$$

$$
=\mathcal N'\det_{K\neq0}\Big(\frac{K^2}{T^2}\Big)=\mathcal N'\prod_{K\neq0}\frac{K^2}{T^2}.
$$

**最後に $A^\mu$ 場についての path integral を完成させる.**

$$
A^\mu=\sqrt{\frac\beta V}\sum_Ke^{-iK\cdot X}A^\mu_K\ \Rightarrow\ \int_X\mathcal L_{\text{eff}}=-\frac12\sum_KA^\mu_K\,\frac{\Delta^{-1}_{0,\mu\nu}(K)}{T^2}\,A^\nu_{-K},
$$

> **【共変ゲージにおける自由光子の伝播関数】**
> 
> $$\Delta^{-1}_{0,\mu\nu}(K)\equiv K^2g_{\mu\nu}-\Big(1-\frac1\xi\Big)K_\mu K_\nu,\qquad \Delta_0^{\mu\nu}(K)=\frac1{K^2}\Big[g^{\mu\nu}-(1-\xi)\frac{K^\mu K^\nu}{K^2}\Big].$$
>

したがって $\int\mathcal DA\,\exp\big(\int_X\mathcal L_{\text{eff}}\big)$ は Gaussian integral（Gauss 積分）になる：

$$
\begin{aligned}
Z_0&=\Big(\prod_{K\neq0}\frac{K^2}{T^2}\Big)\int\prod_KdA_K\,\exp\Big(-\frac12\sum_KA^\mu_K\frac{\Delta^{-1}_{0,\mu\nu}(K)}{T^2}A^\nu_{-K}\Big)\\
&=\Big(\prod_K\frac{K^2}{T^2}\Big)\det_{K\neq0}\big[\Delta_0^{\mu\nu}\big]
=\Big(\prod_{K\neq0}\frac{K^2}{T^2}\Big)\Big(\prod_{K\neq0}\det\frac1{K^2}\Big[g_{\mu\nu}-(1-\xi)\frac{K^\mu K^\nu}{K^2}\Big]\Big)\\
&=\prod_{K\neq0}(-\xi)\Big(\frac{\omega_n^2+\vec k^2}{T^2}\Big)^{-1}.
\end{aligned}
$$

$\prod_K(-\xi)$ は $\mathcal N$ に吸収できるので、

> **【共変ゲージでの結果】**
> 
> $$Z_0=\prod_{n,\vec k\neq0}\Big(\frac{\omega_n^2+\vec k^2}{T^2}\Big)^{-1},\qquad \ln Z_0=-\sum_{n,\vec k\neq0}\ln\frac{\omega_n^2+\vec k^2}{T^2}$$
>
> ——axial gauge の結果と同じである！
>

**これにより path integral**

$$
\mathcal N\int\mathcal DA^\mu\,\det\Big|\frac{\delta G[A_\Lambda(X)]}{\delta\Lambda(Y)}\Big|\,\delta\big[G[A]\big]\exp\Big(\int_X\mathcal L_0[A]\Big)
$$

**の gauge invariance、すなわち異なる $G[A]$ に対して同じ結果を与えることが検証された。**

## 参考文献

1.  何联毅（Lianyi He）. Finite Temperature Field Theory（课程录像）. 清华大学; bilibili BV12b4y1t7Sg.

2.  A. Altland, B. Simons. *Condensed Matter Field Theory*, 2nd ed. Cambridge University Press, 2010.

3.  J. I. Kapusta, C. Gale. *Finite-Temperature Field Theory: Principles and Applications*, 2nd ed. Cambridge University Press, 2006.
