---
title: "🤨有限温度場の量子論ノート(8)｜有限温度グリーン関数と線形応答理論"
date: 2022-05-09T21:13:53+08:00
draft: false
math: true
tags: ["Finite-Temperature Field Theory", "Quantum Field Theory", "Path Integral", "Handwritten Notes"]
categories: ["Physics Notes"]
---

本節は[量子多体ノート(1)｜線形応答とグリーン関数]({{< relref "/posts/Many-Body-Note-1.md" >}})の、有限温度場の量子論における続編である。以前ゼロ温度の Operator Formalism で用いたグリーン関数と線形応答を、これまでの有限温度場の量子論と組み合わせて、有限温度の場合へ拡張する。

<!--more-->

ポイントは、前の数章で有限温度場の量子論を使って計算した Thermal Propagator やら spectral density やらの物理量が、グリーン関数と一体どういう関係にあるのか？ということである。

答え：以前 Imaginary Formalism で計算した Thermal Propagator は、実は Imaginary-time-ordered グリーン関数にほかならず、それを解析接続すれば Real-time Retarded Green Function が得られる。そして Real-time Green Function こそが、excitation の伝播を記述するという具体的な物理的意味をもつ。同様に虚部をとれば spectral density が得られ、その物理的意味は spectroscopy 実験で測定できる状態密度である。

線形応答理論も場の理論の領域へ拡張できる。その要点は、系に仮想的な外場、つまり興味のある物理量と結合する外場を結合させることである。外場のある系の Path Integral から得られるのは generative functional であり、functional derivative をとれば興味のある物理量を取り出してその期待値を計算できる。functional derivative を 2 回とれば correlator が得られ、ここでは path integral がもともと time-order を内蔵しているので、直接 time-ordered Green Function が得られる。自発的対称性の破れ（Spontaneous Symmetry Breaking, SSB）のある系では connected part、すなわち非ゼロの期待値を取り除いた fluctuation 部分の correlation に関心がある。これは対数をとって disconnected part を取り除くことで得られ、path integral formalism と整合する。

以下が本文である：

**手書き原稿（PDF）：**[ftqft_08_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/ftqft_08/ftqft_08_handwritten.pdf)

**LaTeX 組版版（PDF）：**[ftqft_08_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/ftqft_08/ftqft_08_latex.pdf)

> 原文は知乎（中国語）に掲載：<https://zhuanlan.zhihu.com/p/511775693>

---

## Chap 5. グリーン関数と集団励起（Collective Excitation）

**前章までの復習.** 虚時間経路積分（imaginary-time path integral）を用いて、$\phi^4$、QED、QCD といういくつかの自由な、あるいは摂動的な理論を計算した。本章では**グリーン関数形式**（GF formalism）（canonical / path integral formalism）を導入し、collective excitations / 準粒子（QP）の研究に用いる。

- 励起の伝播（excitation propagation）を調べる $\to$ **実時間グリーン関数**（real-time GF）が必要；

- 以前の虚時間経路積分 $\to$ **熱伝播関数**（thermal propagator）（GF）。

この二つは解析接続によって結びつく（Matsubara formalism / imaginary-time formalism）。

## 5.1　実時間グリーン関数：ボース粒子の場合（Real-time GF: Bosonic Case）

演算子形式（operator formalism）に戻り、Heisenberg 描像を用いる：

$$
\hat O(t,\vec x)\equiv e^{iHt}\,\hat O(0,\vec x)\,e^{-iHt}.
$$

対応して、同様に（$\tau=it$）

$$
\hat O(\tau,\vec x)\equiv e^{H\tau}\,\hat O(0,\vec x)\,e^{-H\tau}.
$$

ボース演算子 $\hat\phi_a$、$\hat\phi_b^\dagger$ に対して、**Wightman 関数**（Wightman functions）を定義する：

> **【Wightman 関数】**
> 
> $$\begin{aligned} D^>_{ab}(t,\vec x;t',\vec x')&\equiv\langle\hat\phi_a(t,\vec x)\,\hat\phi_b^\dagger(t',\vec x')\rangle_\beta,\\ D^<_{ab}(t,\vec x;t',\vec x')&\equiv\langle\hat\phi_b^\dagger(t',\vec x')\,\hat\phi_a(t,\vec x)\rangle_\beta, \end{aligned} \qquad \langle\cdots\rangle_\beta=\frac1Z\operatorname{Tr}\big[e^{-\beta H}\cdots\big]=\operatorname{Tr}[\hat\rho\cdots].$$
>

二つの correlator の関係——**Kubo–Martin–Schwinger 関係**（KMS relation）：

> **【KMS 関係】**
> 
> $$D^<_{ab}(t+i\beta,\vec x;t',\vec x')=D^>_{ab}(t,\vec x;t',\vec x').$$
>

*証明.*

$$
\begin{aligned}
\text{LHS}&=\langle\phi_b^\dagger(t',x')\,\phi_a(t+i\beta,x)\rangle_\beta
=\frac1Z\operatorname{Tr}\big[e^{-\beta H}\phi_b^\dagger(t',x')\,e^{-\beta H}e^{\beta H}\phi_a(t+i\beta,x)\big]\\
&=\frac1Z\operatorname{Tr}\big[\phi_b^\dagger(t',x')\,e^{-\beta H}\,\underbrace{e^{\beta H}\phi_a(t+i\beta,x)e^{-\beta H}}_{\phi_a(t,x)}\big]
=\frac1Z\operatorname{Tr}\big[e^{-\beta H}\phi_a(t,x)\,\phi_b^\dagger(t',x')\big]=\text{RHS}.
\end{aligned}
$$

$\square$

時間 / 空間並進対称性（temporal / translational symmetry）があれば、運動量空間を導入できる：

$$
\begin{cases}
D^>_{ab}(\omega,\vec k)\equiv\displaystyle\int_{-\infty}^{+\infty}\!dt\int_{-\infty}^{+\infty}\!d^3x\;e^{i(\omega t-\vec k\cdot\vec x)}\,D^>_{ab}(t,\vec x;0,\vec 0),\\[8pt]
D^<_{ab}(\omega,\vec k)\equiv\displaystyle\int_{-\infty}^{+\infty}\!dt\int_{-\infty}^{+\infty}\!d^3x\;e^{i(\omega t-\vec k\cdot\vec x)}\,D^<_{ab}(t,\vec x;0,\vec 0).
\end{cases}
$$

**運動量空間の KMS 関係.** （虚時間方向の周期性に由来する）$D^<_{ab}(t+i\beta,\vec x;t',\vec x')=D^>_{ab}(t,\vec x;t',\vec x')$ より、

$$
e^{\omega\beta}\!\int\!dt\,d^3x\;e^{i[\omega(t+i\beta)-\vec k\cdot\vec x]}\,D^<_{ab}(t+i\beta,\vec x;0,\vec 0)=\int\!dt\,d^3x\;e^{i(\omega t-\vec k\cdot\vec x)}\,D^>_{ab}(t,\vec x;0,\vec 0),
$$

> **【運動量空間の KMS 関係】**
> 
> $$e^{\beta\omega}\,D^<_{ab}(\omega,\vec k)=D^>_{ab}(\omega,\vec k).$$
>

## スペクトル密度（Spectral Density）

（Chap 3 で定義したスペクトル表示（spectral representation）と関連する）固有状態で Wightman 関数を展開する：

$$
\begin{aligned}
D^>_{ab}(\omega,\vec k)&=\frac1Z\int\!dt\,d^3x\;e^{i(\omega t-\vec k\cdot\vec x)}\operatorname{Tr}\big[e^{-\beta H}e^{itH}\phi_a(0,\vec x)e^{-itH}\phi_b^\dagger(0,\vec 0)\big]\\
&=\frac1Z\sum_{m,n}\int\!dt\,d^3x\;e^{i(\omega t-\vec k\cdot\vec x)}\operatorname{Tr}\big[\underbrace{e^{-\beta H}e^{itH}|m\rangle}_{\text{c-number}}\langle m|\phi_a(0,\vec x)\underbrace{e^{-itH}|n\rangle}_{\text{c-number}}\langle n|\phi_b^\dagger(0,\vec 0)\big]\\
&=\frac1Z\sum_{m,n}\int\!dt\,d^3x\;e^{i(\omega t-\vec k\cdot\vec x)}\,e^{-\beta E_m}e^{it(E_m-E_n)}\,\langle m|\hat\phi_a(0,\vec x)|n\rangle\langle n|\phi_b^\dagger(0,\vec 0)|m\rangle\\
&=\frac1Z\sum_{m,n}e^{-\beta E_m}\,2\pi\delta(\omega+E_m-E_n)\int\!d^3x\;e^{-i\vec k\cdot\vec x}\,\langle m|\phi_a(0,\vec x)|n\rangle\langle n|\phi_b^\dagger(0,\vec 0)|m\rangle .
\end{aligned}
$$

同様に、

$$
D^<_{ab}(\omega,\vec k)=\frac1Z\sum_{m,n}e^{-\beta E_n}\,2\pi\delta(\omega+E_m-E_n)\int\!d^3x\;e^{-i\vec k\cdot\vec x}\,\langle m|\hat\phi_a(0,\vec x)|n\rangle\langle n|\phi_b^\dagger(0,\vec 0)|m\rangle .
$$

$\omega=E_n-E_m$ なので、この二式は KMS 関係を再現する。

次を定義する

$$
\rho_{ab}(t,\vec x;t',\vec x')\equiv\big\langle[\hat\phi_a(t,\vec x),\hat\phi_b^\dagger(t',\vec x')]\big\rangle_\beta,
$$

これが**スペクトル関数**（spectral function）である。同様に運動量空間での表式もある

$$
\rho_{ab}(\omega,\vec k)\equiv\int\!dt\,d^3x\;e^{i(\omega t-\vec k\cdot\vec x)}\,\rho_{ab}(t,\vec x;0,\vec 0).
$$

交換子の定義より $\rho_{ab}=D^>_{ab}-D^<_{ab}$ であり、KMS 関係と合わせると：

$$
\rho_{ab}(\omega,\vec k)=(e^{\beta\omega}-1)\,D^<_{ab}(\omega,\vec k)=(1-e^{-\beta\omega})\,D^>_{ab}(\omega,\vec k)
$$

> **【Wightman 関数とスペクトル関数】**
> 
> $$D^<_{ab}(\omega,\vec k)=n_B(\omega)\,\rho_{ab}(\omega,\vec k),\qquad D^>_{ab}(\omega,\vec k)=[1+n_B(\omega)]\,\rho_{ab}(\omega,\vec k).$$
>

さらに**統計相関関数**（statistical correlator）も定義できる

$$
\Delta_{ab}(t,\vec x;t',\vec x')\equiv\big\langle\{\phi_a(t,\vec x),\phi_b^\dagger(t',\vec x')\}\big\rangle_\beta ,
$$

$\Delta_{ab}=D^>_{ab}+D^<_{ab}=[1+2n_B(\omega)]\,\rho_{ab}$（運動量空間）が成り立つ。$\Delta_{ab}(\omega,\vec k)$ は $\omega$ の偶関数、$\rho_{ab}$ は奇関数である：$[1+2n_B(-\omega)]=-[1+2n_B(\omega)]$。

**まとめ**：これまでに定義したのは

$$
D^>_{ab}=\langle\phi_a\phi_b^\dagger\rangle,\qquad D^<_{ab}=\langle\phi_b^\dagger\phi_a\rangle,\qquad
\rho_{ab}=\langle[\phi_a,\phi_b^\dagger]\rangle\ \text{（スペクトル関数）},\qquad \Delta_{ab}=\langle\{\phi_a,\phi_b^\dagger\}\rangle .
$$

## 遅延 / 先進 / 時間順序相関関数（Retarded / Advanced / Time-ordered Correlator）

$$
\begin{aligned}
D^R_{ab}(t,\vec x;t',\vec x')&=i\big\langle\theta(t-t')\,[\hat\phi_a(t,\vec x),\hat\phi_b^\dagger(t',\vec x')]\big\rangle_\beta,\\
D^A_{ab}(t,\vec x;t',\vec x')&=-i\big\langle\theta(t'-t)\,[\hat\phi_a(t,\vec x),\hat\phi_b^\dagger(t',\vec x')]\big\rangle_\beta .
\end{aligned}
$$

**実時間順序**（real-time ordered）：

$$
D_{ab}(t,\vec x;t',\vec x')=\theta(t-t')\,D^>_{ab}+\theta(t'-t)\,D^<_{ab}\equiv\langle T\hat\phi_a\hat\phi_b^\dagger\rangle ,
$$

実時間経路積分（real-time path integral）に対応する。経路積分はもともと時間順序（time-order）を内蔵しているからである。

**虚時間順序**（imaginary-time ordered）：

$$
D_{ab}(\tau,\vec x;\tau',\vec x')\equiv\langle T_\tau\hat\phi_a\hat\phi_b^\dagger\rangle ,
$$

虚時間経路積分の結果に対応する。次のようにとり

$$
D_{ab}(\tau,\vec x;0,\vec 0)\equiv\langle\phi_a(\tau,\vec x)\,\phi_b^\dagger(0,\vec 0)\rangle_\beta,\qquad \tau\in(0,\beta),
$$

Fourier 変換する：

$$
D_{ab}(\omega_n,\vec k)=\int_0^\beta\!d\tau\int\!d^3x\;e^{-i(\omega_n\tau+\vec k\cdot\vec x)}\,D_{ab}(\tau,\vec x;0,\vec 0).
$$

$D_{ab}(\tau,\vec x;0,\vec 0)$ の $\tau$ 周期性：このとき $\tau-\beta<0$ であり、

$$
\begin{aligned}
D_{ab}(\tau-\beta,\vec x;0,\vec 0)&=\frac1Z\operatorname{Tr}\big[e^{-\beta H}\phi_b^\dagger(0,\vec 0)\,\phi_a(\tau-\beta,\vec x)\big]
=\frac1Z\operatorname{Tr}\big[e^{-\beta H}\phi_b^\dagger(0,\vec 0)\,e^{-\beta H}\phi_a(\tau,\vec x)e^{\beta H}\big]\\
&=\frac1Z\operatorname{Tr}\big[e^{-\beta H}\phi_a(\tau,\vec x)\,\phi_b^\dagger(0,\vec 0)\big]=D_{ab}(\tau,\vec x;0,\vec 0).
\end{aligned}
$$

したがって $\tau$ 積分の範囲は $(0,\beta)$ であり、$\omega_n=2\pi nT$ は**ボース Matsubara 振動数**（bosonic Matsubara frequency）である。逆 Fourier 変換は

$$
D_{ab}(\tau,\vec x;0,\vec 0)=\frac1\beta\sum_n\int\!\frac{d^3k}{(2\pi)^3}\;e^{i(\omega_n\tau+\vec k\cdot\vec x)}\,D_{ab}(\omega_n,\vec k).
$$

**まとめ**：さらに 4 種類の correlator を導入した

$$
\begin{aligned}
D^R_{ab}&=i\theta(t-t')\langle[\phi_a,\phi_b^\dagger]\rangle, &\qquad D_{ab}&=\langle T\phi_a\phi_b^\dagger\rangle,\\
D^A_{ab}&=-i\theta(t'-t)\langle[\phi_a,\phi_b^\dagger]\rangle, &\qquad D_{ab}&=\langle T_\tau\phi_a\phi_b^\dagger\rangle .
\end{aligned}
$$

以下、各 correlator の間の関係を導く。

次を利用する

$$
\theta(t)=i\int_{-\infty}^{+\infty}\frac{d\omega}{2\pi}\,\frac{e^{-i\omega t}}{\omega+i\epsilon},\qquad\epsilon=0^+,
$$

これで $\theta(t)$ の FT を表せる。$D^{R/A}_{ab}$ と $\rho_{ab}$ にはいずれも交換子が含まれるので、

> **【遅延 / 先進相関関数のスペクトル表示】**
> 
> $$D^R_{ab}(\omega,\vec k)=\int_{-\infty}^{+\infty}\frac{d\omega'}{2\pi}\,\frac{\rho_{ab}(\omega',\vec k)}{\omega'-\omega-i\epsilon},\qquad D^A_{ab}(\omega,\vec k)=\int_{-\infty}^{+\infty}\frac{d\omega'}{2\pi}\,\frac{\rho_{ab}(\omega',\vec k)}{\omega'-\omega+i\epsilon}.$$
>

分母はそれぞれ $\omega'-(\omega+i\epsilon)$ と $\omega'-(\omega-i\epsilon)$ である：$D^R_{ab}$ は $\omega$ の上半平面で、$D^A_{ab}$ は $\omega$ の下半平面で定義されているとみなせる。

$\dfrac{1}{x\pm i\epsilon}=\mathcal P\dfrac1x\mp i\pi\delta(x)$、および $\rho_{ab}$ が実数であること（？）を用いると、上式を実部と虚部に分けられる。したがって

$$
\operatorname{Im}D^R_{ab}(\omega,\vec k)=\tfrac12\rho_{ab}(\omega,\vec k),\qquad
\operatorname{Im}D^A_{ab}(\omega,\vec k)=-\tfrac12\rho_{ab}(\omega,\vec k),
$$

であり、$D^{R}_{ab}$、$D^{A}_{ab}$ の実部は等しい。また

$$
\rho_{ab}(\omega,\vec k)=-i\big[D^R_{ab}-D^A_{ab}\big].
$$

**実時間順序相関関数**（real-time-ordered correlator、Feynman correlator $\langle\phi_a\phi_b^\dagger\rangle$）：

$$
\begin{aligned}
D_{ab}(\omega,\vec k)&=\int\!dt\,d^3x\;e^{i(\omega t-\vec k\cdot\vec x)}\big[\theta(t)D^>_{ab}(t,\vec x;0,\vec 0)+\theta(-t)D^<_{ab}(t,\vec x;0,\vec 0)\big]\\
&=\int\!dt\,d^3x\;e^{i(\omega t-\vec k\cdot\vec x)}
\times\Big\{\int\!\frac{d\omega'}{2\pi}\int\!\frac{d^3k'}{(2\pi)^3}\,e^{-i(\omega't-\vec k'\cdot\vec x)}\big[\theta(t)D^>_{ab}(\omega',\vec k')+\theta(-t)D^<_{ab}(\omega',\vec k')\big]\Big\}\\
&=\int\!dt\,d^3x\;e^{i(\omega t-\vec k\cdot\vec x)}\Big\{\int\!\frac{d\omega'}{2\pi}\int\!\frac{d^3k'}{(2\pi)^3}\,e^{-i(\omega't-\vec k'\cdot\vec x)}\big[\theta(t)e^{\beta\omega'}+\theta(-t)\big]n_B(\omega')\rho_{ab}(\omega',\vec k')\Big\}\\
&=\int\!\frac{d\omega'}{2\pi}\int\!\frac{d^3k'}{(2\pi)^3}\int\!d^3x\,\Big\{\int\!dt\;e^{i(\omega-\omega')t}\big[\theta(t)e^{\beta\omega'}+\theta(-t)\big]\Big\}e^{i(\vec k-\vec k')\cdot\vec x}\,n_B(\omega')\rho_{ab}(\omega',\vec k').
\end{aligned}
$$

$\theta(t)=i\int\frac{d\omega}{2\pi}\frac{e^{-i\omega t}}{\omega+i\epsilon}$ より：

$$
\begin{aligned}
\int\!dt\;e^{i\omega t}\theta(t)&=i\int\!dt\int\!\frac{d\omega'}{2\pi}\,\frac{e^{i(\omega-\omega')t}}{\omega'+i\epsilon}=i\int\!d\omega'\,\frac{\delta(\omega-\omega')}{\omega'+i\epsilon}=\frac{i}{\omega+i\epsilon},\\
\int\!dt\;e^{i\omega t}\theta(-t)&=i\int\!dt\int\!\frac{d\omega'}{2\pi}\,\frac{e^{i(\omega+\omega')t}}{\omega'+i\epsilon}=i\int\!d\omega'\,\frac{\delta(\omega+\omega')}{\omega'+i\epsilon}=\frac{i}{-\omega+i\epsilon}=-\frac{i}{\omega-i\epsilon}.
\end{aligned}
$$

よって（$\int d^3x\,e^{i(\vec k-\vec k')\cdot\vec x}=(2\pi)^3\delta^3(\vec k-\vec k')$）

$$
\begin{aligned}
D_{ab}(\omega,\vec k)&=\int\!\frac{d\omega'}{2\pi}\int\!\frac{d^3k'}{(2\pi)^3}\int\!d^3x\,\Big\{\frac{i\,e^{\beta\omega'}}{\omega-\omega'+i\epsilon}-\frac{i}{\omega-\omega'-i\epsilon}\Big\}e^{i(\vec k-\vec k')\cdot\vec x}\,n_B(\omega')\rho_{ab}(\omega',\vec k')\\
&=i\int\!\frac{d\omega'}{2\pi}\Big\{\frac{e^{\beta\omega'}}{\omega-\omega'+i\epsilon}-\frac{1}{\omega-\omega'-i\epsilon}\Big\}n_B(\omega')\rho_{ab}(\omega',\vec k)\\
&=i\int\!\frac{d\omega'}{2\pi}\Big\{\frac{\rho_{ab}(\omega',\vec k)}{\omega-\omega'+i\epsilon}+\underbrace{\Big(\frac{1}{\omega-\omega'+i\epsilon}-\frac{1}{\omega-\omega'-i\epsilon}\Big)}_{=-2\pi i\,\delta(\omega-\omega')}n_B(\omega')\rho_{ab}(\omega',\vec k)\Big\}\\
&=i\int\!\frac{d\omega'}{2\pi}\,\frac{\rho_{ab}(\omega',\vec k)}{\omega-\omega'+i\epsilon}+n_B(\omega)\rho_{ab}(\omega,\vec k)\\
&=-i\underbrace{\int\!\frac{d\omega'}{2\pi}\,\frac{\rho_{ab}(\omega',\vec k)}{\omega'-\omega-i\epsilon}}_{D^R_{ab}(\omega,\vec k)}+n_B(\omega)\rho_{ab}(\omega,\vec k)\\
\text{または}\ &=-i\underbrace{\int\!\frac{d\omega'}{2\pi}\,\frac{\rho_{ab}(\omega',\vec k)}{\omega'-\omega+i\epsilon}}_{D^A_{ab}(\omega,\vec k)}+[1+n_B(\omega)]\rho_{ab}(\omega,\vec k).
\end{aligned}
$$

（3 行目では $e^{\beta\omega'}n_B(\omega')=1+n_B(\omega')$ と $\frac{1}{x\pm i\epsilon}=\mathcal P\frac1x\mp i\pi\delta(x)$ を用いた。）$T=0$ のときは Feynman correlator に一致する。

> **【時間順序相関関数と遅延 / 先進相関関数】**
> 
> $$D_{ab}(\omega,\vec k)=-i\,D^R_{ab}(\omega,\vec k)+D^<_{ab}(\omega,\vec k)=-i\,D^A_{ab}(\omega,\vec k)+D^>_{ab}(\omega,\vec k).$$
>

**虚時間順序相関関数**（imaginary-time-ordered correlator）：

$$
\begin{aligned}
D_{ab}(\tau,\vec x;0,\vec 0)&\equiv\langle\hat\phi_a(\tau,\vec x)\,\hat\phi_b^\dagger(0,\vec 0)\rangle_\beta
=\frac1Z\sum_m e^{-\beta E_m}\langle m|\hat\phi_a(\tau,\vec x)\hat\phi_b^\dagger(0,\vec 0)|m\rangle\\
&=\frac1Z\sum_{m,n}e^{-\beta E_m}\langle m|e^{\hat H\tau}\hat\phi_a(0,\vec x)e^{-\hat H\tau}|n\rangle\langle n|\hat\phi_b^\dagger(0,\vec 0)|m\rangle\\
&=\frac1Z\sum_{m,n}e^{-\beta E_m}e^{\tau(E_m-E_n)}\langle m|\hat\phi_a(0,\vec x)|n\rangle\langle n|\hat\phi_b^\dagger(0,\vec 0)|m\rangle .
\end{aligned}
$$

FT する：

$$
\begin{aligned}
D_{ab}(\omega_n,\vec k)&\equiv\int_0^\beta\!d\tau\int\!d^3x\;e^{-i(\omega_n\tau+\vec k\cdot\vec x)}D_{ab}(\tau,\vec x;0,\vec 0)\\
&=\frac1Z\sum_{m,n}\Big\{\int_0^\beta\!d\tau\;e^{(-i\omega_n+E_m-E_n)\tau}e^{-\beta E_m}\Big\}
\times\int\!d^3x\,\langle m|\hat\phi_a(0,\vec x)|n\rangle\langle n|\hat\phi_b^\dagger(0,\vec 0)|m\rangle e^{-i\vec k\cdot\vec x}\\
&=\frac1Z\sum_{m,n}\frac{e^{-\beta E_m}-e^{-\beta E_n}}{E_n-E_m+i\omega_n}\int\!d^3x\,\langle m|\hat\phi_a(0,\vec x)|n\rangle\langle n|\hat\phi_b^\dagger(0,\vec 0)|m\rangle e^{-i\vec k\cdot\vec x}.
\end{aligned}
$$

先に得た

$$
\begin{aligned}
D^>_{ab}(\omega,\vec k)&=\frac1Z\sum_{m,n}e^{-\beta E_m}\,2\pi\delta(\omega+E_m-E_n)\int\!d^3x\,\langle m|\phi_a(0,\vec x)|n\rangle\langle n|\phi_b^\dagger(0,\vec 0)|m\rangle e^{-i\vec k\cdot\vec x},\\
D^<_{ab}(\omega,\vec k)&=\frac1Z\sum_{m,n}e^{-\beta E_n}\,2\pi\delta(\omega+E_m-E_n)\int\!d^3x\,\langle m|\phi_a(0,\vec x)|n\rangle\langle n|\phi_b^\dagger(0,\vec 0)|m\rangle e^{-i\vec k\cdot\vec x},\\
\rho_{ab}(\omega,\vec k)&=(e^{\beta\omega}-1)D^<_{ab}(\omega,\vec k)\\
&=\frac1Z\sum_{m,n}\big(e^{-\beta E_m}-e^{-\beta E_n}\big)2\pi\delta(\omega+E_m-E_n)\int\!d^3x\,\langle m|\phi_a(0,\vec x)|n\rangle\langle n|\phi_b^\dagger(0,\vec 0)|m\rangle e^{-i\vec k\cdot\vec x},
\end{aligned}
$$

上の $D_{ab}(\omega_n,\vec k)$ の表式と比較すると（$\omega'=E_n-E_m$）、

$$
D_{ab}(\omega_n,\vec k)=\int\!\frac{d\omega'}{2\pi}\,\frac{\rho_{ab}(\omega',\vec k)}{\omega'+i\omega_n}.
$$

さらに $D^R_{ab}(\omega,\vec k)=\int\frac{d\omega'}{2\pi}\frac{\rho_{ab}(\omega',\vec k)}{\omega'-\omega-i\epsilon}$、$D^A_{ab}(\omega,\vec k)=\int\frac{d\omega'}{2\pi}\frac{\rho_{ab}(\omega',\vec k)}{\omega'-\omega+i\epsilon}$ と比較すると、$D_{ab}(\omega_n,\vec k)$（**熱相関関数**（thermal correlator））は $D^{R/A}_{ab}$ へ解析接続できることがわかる：

> **【解析接続】**
> 
> $$\begin{aligned} D^R_{ab}(\omega,\vec k)&=D_{ab}(\omega_n\to i\omega-\epsilon,\vec k)\quad\Longleftrightarrow\quad k_0=-i\omega_n\to\omega+i\epsilon\qquad\text{（retarded）},\\ D^A_{ab}(\omega,\vec k)&=D_{ab}(\omega_n\to i\omega+\epsilon,\vec k)\quad\Longleftrightarrow\quad k_0=-i\omega_n\to\omega-i\epsilon\qquad\text{（advanced）}. \end{aligned}$$
>

![図 1](/posts/finite-temperature-qft-note-8/fig_1.png)

スペクトル関数は両者の不連続性で与えられる：

$$
\rho_{ab}(\omega,\vec k)=\frac1i\big[D_{ab}(\omega_n\to i\omega-\epsilon,\vec k)-D_{ab}(\omega_n\to i\omega+\epsilon,\vec k)\big]
\equiv\frac1i\operatorname{Disc}D_{ab}(\omega_n\to i\omega,\vec k).
$$

**まとめ**：

$$
\text{虚時間順序 GF}\ \xrightarrow{\ \text{解析接続}\ }\ \text{実時間遅延 / 先進 GF}.
$$

まず $D_{ab}$ を計算し、それを接続して $D^{R/A}_{ab}$ を得れば、さらに系の素励起の分散 / 寿命などの情報が得られる。ただし虚時間順序 GF と実時間順序 GF（Feynman GF）は**直接には対応しない**。

**熱相関関数の混合表示**（mixed representation）：

$$
\begin{cases}
D_{ab}(\omega_n,\vec k)=\displaystyle\int_0^\beta\!d\tau\;e^{-i\omega_n\tau}\,\bar D_{ab}(\tau,\vec k),\\[6pt]
\bar D_{ab}(\tau,\vec k)\equiv\displaystyle\frac1\beta\sum_n e^{i\omega_n\tau}\,D_{ab}(\omega_n,\vec k),
\end{cases}
\qquad D_{ab}(\omega_n,\vec k)=\int\!\frac{d\omega'}{2\pi}\,\frac{\rho_{ab}(\omega',\vec k)}{\omega'+i\omega_n}.
$$

$\omega_n=0$ とおくと：

$$
\underbrace{\int_0^\beta\!d\tau\;\bar D_{ab}(\tau,\vec k)}_{\text{Euclidean correlator}}=\underbrace{\int_{-\infty}^{+\infty}\frac{d\omega}{2\pi}\,\frac{\rho_{ab}(\omega,\vec k)}{\omega}}_{\text{Minkowski correlator}}.
$$

虚時間経路積分で熱伝播関数を求めることができる（自由ボース場）：

$$
D(\tau,\vec x;\tau',\vec x')=\frac1Z\int\!\mathcal D\phi\;\big[\phi(\tau,\vec x)\phi(\tau',\vec x')\big]\,e^{\int d\tau\int d^3x\,\mathcal L[\phi]}
=\langle T_\tau\hat\phi(\tau,\vec x)\hat\phi(\tau',\vec x')\rangle_\beta .
$$

自由ボース場では $D_0(\omega_n,\vec k)=\dfrac{1}{\omega_n^2+E_k^2}$ であり、Matsubara formalism により

> **【自由ボース場の遅延 / 先進伝播関数】**
> 
> $$D^R_0(\omega,\vec k)=\frac{1}{(i\omega-\epsilon)^2+E_k^2}=-\frac{1}{(\omega+i\epsilon)^2-E_k^2},$$
> 
> $$D^A_0(\omega,\vec k)=\frac{1}{(i\omega+\epsilon)^2+E_k^2}=-\frac{1}{(\omega-i\epsilon)^2-E_k^2}.$$
>

したがってスペクトル密度が得られる

$$
\rho_0(\omega,\vec k)=2\operatorname{Im}D^R_0(\omega,\vec k)=-2\operatorname{Im}D^A_0(\omega,\vec k)
=-i\big[D^R_0(\omega,\vec k)-D^A_0(\omega,\vec k)\big]
$$

$$
=\frac{\pi}{E_k}\big[\delta(\omega-E_k)-\delta(\omega+E_k)\big].
$$

**Feynman 相関関数**：

$$
D_0(\omega,\vec k)=-i\,D^R_0(\omega,\vec k)+D^<_0(\omega,\vec k)=-i\,D^R_0(\omega,\vec k)+n_B(\omega)\rho_0(\omega,\vec k),
$$

ここで $D^R_0(\omega,\vec k)=-\mathcal P\Big[\dfrac{1}{\omega^2-E_k^2}\Big]+\dfrac i2\rho_0(\omega,\vec k)$。よって

$$
\begin{aligned}
D_0(\omega,\vec k)&=\mathcal P\Big[\frac{i}{\omega^2-E_k^2}\Big]+\tfrac12\big(1+2n_B(\omega)\big)\rho_0(\omega,\vec k)\\
&=\mathcal P\Big[\frac{i}{\omega^2-E_k^2}\Big]+\frac{\pi}{2E_k}[1+2n_B(\omega)]\times[\delta(\omega-E_k)-\delta(\omega+E_k)]\\
&=\mathcal P\Big[\frac{i}{\omega^2-E_k^2}\Big]+\frac{\pi}{2E_k}[1+2n_B(|\omega|)]\times[\delta(\omega-E_k)+\delta(\omega+E_k)]\\
&=\mathcal P\Big[\frac{i}{\omega^2-E_k^2}\Big]+\pi\delta(\omega^2-E_k^2)\,\big[1+2n_B(|\omega|)\big]\\
&=\frac{i}{\omega^2-E_k^2+i\epsilon}+2\pi n_B(|\omega|)\,\delta(\omega^2-E_k^2).
\end{aligned}
$$

（最後の段：$\mathcal P\frac{i}{x}+\pi\delta(x)=\frac{i}{x+i\epsilon}$ であり、$[1+2n_B]$ のうち $1$ は前の項に繰り込まれ、$2n_B$ の部分が $2\pi n_B\delta$ を与える。）$k_0=\omega$、$K^\mu=(k_0,\vec k)$ とおくと

> **【自由ボース場の実時間順序伝播関数】**
> 
> $$D_0(K)=\underbrace{\frac{i}{K^2-m^2+i\epsilon}}_{\text{Feynman propagator}}+2\pi n_B(|k_0|)\,\delta(K^2-m^2).$$
>

$T=0$ では第 1 項（Feynman propagator）のみが残る。ここからもわかるように、$D_0$（虚時間順序）の解析接続は $D_0$（実時間順序）ではない。

## 相互作用（interaction）の導入

このとき 1PI 自己エネルギー（self-energy）補正を考えることができる；$\Pi(\omega_n,\vec k)$ は摂動 / 非摂動的な方法で求められる。完全な熱伝播関数（full thermal propagator）：

$$
D^{-1}(\omega_n,\vec k)=D_0^{-1}(\omega_n,\vec k)+\Pi(\omega_n,\vec k),\qquad D(\omega_n,\vec k)=\frac{1}{\omega_n^2+E_k^2+\Pi(\omega_n,\vec k)}.
$$

解析接続：$-i\omega_n\to\omega+i\epsilon$（retarded）、$-i\omega_n\to\omega-i\epsilon$（advanced）。

$$
D^R(\omega,\vec k)=-\frac{1}{(\omega+i\epsilon)^2-E_k^2-\Pi^R(\omega,\vec k)},\qquad\text{このとき }\omega\text{ は実時間の周波数},
$$

$$
\Pi^R(\omega,\vec k)=\Pi(-i\omega_n\to\omega+i\epsilon,\vec k)=\operatorname{Re}\Pi^R(\omega,\vec k)+i\operatorname{Im}\Pi^R(\omega,\vec k).
$$

相互作用があると $\operatorname{Im}\Pi^R$ は一般に有限の大きさをもつので、$\omega+i\epsilon$ の中の $i\epsilon$ は無視できる：

$$
D^R(\omega,\vec k)=-\frac{1}{\omega^2-E_k^2-\operatorname{Re}\Pi^R(\omega,\vec k)-i\operatorname{Im}\Pi^R(\omega,\vec k)}.
$$

以下で示すように、$D^R$ の極が集団励起の伝播（collective excitation propagation）の性質を与える。$D^R$ は $\omega$ の上半平面（$\operatorname{Im}\omega>0$）で解析的なので、極は下半平面（$\operatorname{Im}\omega\le0$）に現れるはずである。そこで

$$
\omega_{\text{pole}}=\omega(\vec k)-i\gamma(\vec k),\qquad\gamma>0\ \Rightarrow\ \text{共鳴（resonance）},
$$

と仮定する。$\omega(\vec k)$ は分散関係、$\gamma(\vec k)$ は**減衰率**（damping rate）である（指数的に発散する項は現れない）。

$\operatorname{Im}\Pi^R(\omega,\vec k)$ が小さく、かつ $\gamma(\vec k)$ も小さい場合を考えると、極の条件は分母 $=0$ であり、そのうち $[\omega(\vec k)-i\gamma(\vec k)]^2-E_k^2$ を展開すると：

$$
\begin{aligned}
\text{Re}:&\quad \omega^2(\vec k)-E_k^2-\operatorname{Re}\Pi^R(\omega(\vec k),\vec k)=0,\\
\text{Im}:&\quad -2\omega(\vec k)\gamma(\vec k)-\operatorname{Im}\Pi^R\big(\omega(\vec k)-i\gamma(\vec k),\vec k\big)=0 .
\end{aligned}
$$

自由理論 $\Pi=0$ $\Rightarrow$ $\omega(\vec k)=E_k$。実部 $\to0$ となる点の近傍（vicinity）での振る舞い：

$$
\omega^2-E_k^2-\operatorname{Re}\Pi^R(\omega,\vec k)\simeq Z^{-1}(\vec k)\,[\omega-\omega(\vec k)],
$$

$Z(\vec k)$ を励起の**留数 / 重み**（residue / weight of the excitation）とよぶ。

> **【減衰率と重み】**
> 
> $$\gamma(\vec k)=-Z(\vec k)\operatorname{Im}\Pi^R(\omega(\vec k),\vec k),$$
> 
> $$\begin{aligned}Z^{-1}(\vec k)&=\frac{\partial}{\partial\omega}\big[\omega^2-E_k^2-\operatorname{Re}\Pi^R(\omega,\vec k)\big]\Big|_{\omega=\omega(\vec k)}\\ &=2\omega(\vec k)-\operatorname{Re}\frac{\partial\Pi^R(\omega,\vec k)}{\partial\omega}\Big|_{\omega=\omega(\vec k)} .\end{aligned}$$
>

*証明.* 虚部の方程式で、$\Pi^R$ を $\omega(\vec k)$ のまわりで $\gamma$ の 1 次まで展開すると：

$$
\begin{aligned}
&-2\omega(\vec k)\gamma(\vec k)-\operatorname{Im}\Big[\Pi^R(\omega(\vec k),\vec k)+\frac{\partial\Pi^R(\omega,\vec k)}{\partial\omega}\Big|_{\omega(\vec k)}(-i\gamma(\vec k))\Big]\\
&=-2\omega(\vec k)\gamma(\vec k)-\operatorname{Im}\big[\Pi^R(\omega(\vec k),\vec k)\big]+\operatorname{Re}\frac{\partial\Pi^R}{\partial\omega}\Big|_{\omega(\vec k)}\gamma(\vec k)=0,\\
&-\operatorname{Im}\big[\Pi^R(\omega(\vec k),\vec k)\big]=\Big[2\omega(\vec k)-\operatorname{Re}\frac{\partial\Pi^R}{\partial\omega}\Big|_{\omega(\vec k)}\Big]\gamma(\vec k)=Z^{-1}(\vec k)\,\gamma(\vec k)\\
&\Rightarrow\quad\gamma(\vec k)=-Z(\vec k)\operatorname{Im}\big[\Pi^R(\omega(\vec k),\vec k)\big].
\end{aligned}
$$

$\square$

したがって $D^R(\omega,\vec k)$ の極近傍での振る舞いは

> **【極近傍の遅延伝播関数】**
> 
> $$D^R(\omega,\vec k)=-\frac{Z(\vec k)}{\omega-\omega(\vec k)+i\gamma(\vec k)},$$
>
> となり、$\omega(\vec k)$ とその占める割合 $Z(\vec k)$ を与える。
>

複数の励起モードがある場合（一つの $\vec k$ に複数の $\omega_i(\vec k)$ が対応する）：

$$
D^R(\omega,\vec k)\simeq-\sum_i\frac{Z_i(\vec k)}{\omega-\omega_i(\vec k)+i\gamma_i(\vec k)}+\text{regular terms（連続スペクトル）}.
$$

## 有限温度場の理論の実時間形式（real-time formalism）を作ってみる

**復習**：FTFT の虚時間形式は次を与える

$$
D_0(k_0,\vec k)=\underbrace{\frac{i}{K^2-m^2+i\epsilon}}_{\substack{T=0\ \text{Feynman}\\ \text{（真空部分）}}}+\underbrace{2\pi n_B(|k_0|)\,\delta(K^2-m^2)}_{\text{有限温度部分}} .
$$

<strong>Q：0 K の実時間理論から $\Rightarrow$ 有限温度へ移れるか？</strong>次の置き換えを行う

$$
D_0(\omega_n,\vec k)\to D_0(k_0,\vec k),\qquad \beta\delta_{n,n'}\to2\pi\delta(k_0-k_0'),
$$

$$
T\sum_n\int\!\frac{d^3k}{(2\pi)^3}\to\int_{-\infty}^{+\infty}\frac{dk_0}{2\pi}\int\!\frac{d^3k}{(2\pi)^3}\equiv\int\!\frac{d^4K}{(2\pi)^4}.
$$

$\phi^4$ 理論の $O(\lambda)$ 自己エネルギー：

$$
\Pi=12\lambda\int\!\frac{d^4K}{(2\pi)^4}\Big[\frac{i}{K^2-m^2+i\epsilon}+2\pi n_B(|k_0|)\,\delta(K^2-m^2)\Big].
$$

$\lambda\phi^3$ 理論の 1 ループ自己エネルギーを調べる：

![図 2](/posts/finite-temperature-qft-note-8/fig_2.png)

$$
\Pi(Q=0)\propto\lambda^2T\sum_n\int\!\frac{d^3k}{(2\pi)^3}\Big(\frac{1}{\omega_n^2+E_k^2}\Big)^2,
$$

対数的な UV 発散があり $\Rightarrow$ くりこみ可能である。我々の「実時間形式」のやり方（置き換えを一つしただけ）では：

$$
\Pi(0)\propto\lambda^2T\int\!\frac{d^4K}{(2\pi)^4}\Big[\frac{1}{K^2-m^2+i\epsilon}+2\pi n_B(|k_0|)\,\delta(K^2-m^2)\Big]^2,
$$

<strong>有限温度部分に $\delta^2$ が現れ、ill-defined となる。</strong>実際の実時間形式はもっと複雑である：(1) time-path-ordered approach；(2) operator-based approach。

## 5.2　フェルミ粒子の場合（Fermionic Case）

記号をいくつか変更する。ここで保存荷（conserved charge）を導入すると、以前の $\hat H\to\hat K=\hat H-\mu\hat N$ となる（大正準集団になる）。

$$
\begin{aligned}
S^>_{ab}(t,\vec x;t',\vec x')&\equiv\langle\hat\psi_a(t,\vec x)\,\hat{\bar\psi}_b(t',\vec x')\rangle_\beta,\\
S^<_{ab}(t,\vec x;t',\vec x')&\equiv-\langle\hat{\bar\psi}_b(t',\vec x')\,\hat\psi_a(t,\vec x)\rangle_\beta,
\end{aligned}
$$

演算子の順序を入れ替えたので、負号をつけた。

> **【フェルミ KMS 関係】**
> 
> $$S^<_{ab}(t+i\beta,\vec x;t',\vec x')=-S^>_{ab}(t,\vec x;t',\vec x')$$
>
> 負号は定義中の負号に由来する $\Rightarrow$ 虚時間方向の反周期境界条件（anti-PBC）。
>

対応して次も定義できる（交換子 $[\ ]$ と反交換子 $\{\ \}$ を入れ替える）：

$$
\begin{aligned}
\rho_{ab}(t,\vec x;t',\vec x')&\equiv\big\langle\{\hat\psi_a(t,\vec x),\hat{\bar\psi}_b(t',\vec x')\}\big\rangle_\beta,\\
\Delta_{ab}(t,\vec x;t',\vec x')&\equiv\big\langle[\hat\psi_a(t,\vec x),\hat{\bar\psi}_b(t',\vec x')]\big\rangle_\beta,\\
S^R_{ab}(t,\vec x;t',\vec x')&\equiv i\big\langle\theta(t-t')\{\hat\psi_a(t,\vec x),\hat{\bar\psi}_b(t',\vec x')\}\big\rangle_\beta,\\
S^A_{ab}(t,\vec x;t',\vec x')&\equiv-i\big\langle\theta(t'-t)\{\hat\psi_a(t,\vec x),\hat{\bar\psi}_b(t',\vec x')\}\big\rangle_\beta .
\end{aligned}
$$

実時間順序（real-time ordered）：

$$
S_{ab}(t,\vec x;t',\vec x')=\theta(t-t')\,S^>_{ab}+\theta(t'-t)\,S^<_{ab}\equiv\langle T\hat\psi_a(t,\vec x)\hat{\bar\psi}_b(t',\vec x')\rangle_\beta \quad\text{（}S^<_{ab}\text{ には負号がある）},
$$

虚時間順序（imaginary-time ordered）：

$$
\mathcal S_{ab}(\tau,\vec x;\tau',\vec x')\equiv\langle T_\tau\hat\psi_a(\tau,\vec x)\hat{\bar\psi}_b(\tau',\vec x')\rangle_\beta=S_{ab}(t\to\tau).
$$

以上の correlator はすべて FT して運動量空間に移ることができる。例えば

$$
\mathcal S_{ab}(\tau,\vec x;0,\vec 0)=\frac1\beta\sum_n\int\!\frac{d^3k}{(2\pi)^3}\;e^{i(\omega_n\tau+\vec k\cdot\vec x)}\,\mathcal S_{ab}(\omega_n,\vec k).
$$

## フェルミ相関関数どうしの関係

KMS 関係より $S^>_{ab}(\omega,\vec k)=-e^{\beta\omega}S^<_{ab}(\omega,\vec k)$ なので、

$$
\rho_{ab}(\omega,\vec k)=S^>_{ab}(\omega,\vec k)-S^<_{ab}(\omega,\vec k)=-(e^{\beta\omega}+1)\,S^<_{ab}(\omega,\vec k),
$$

> **【フェルミ Wightman 関数とスペクトル関数】**
> 
> $$S^>_{ab}(\omega,\vec k)=[1-n_F(\omega)]\,\rho_{ab}(\omega,\vec k),\qquad S^<_{ab}(\omega,\vec k)=-n_F(\omega)\,\rho_{ab}(\omega,\vec k).$$
>

上の枠内の二式は $\rho=-(e^{\beta\omega}+1)S^<$ から導かれる。

$\theta(t)=i\int_{-\infty}^{+\infty}\frac{d\omega}{2\pi}\frac{e^{-i\omega t}}{\omega+i0^+}$ を用いると $\Rightarrow$

$$
S^R_{ab}(\omega,\vec k)=\int_{-\infty}^{+\infty}\frac{d\omega'}{2\pi}\,\frac{\rho_{ab}(\omega',\vec k)}{\omega'-(\omega+i\epsilon)},\qquad
S^A_{ab}(\omega,\vec k)=\int_{-\infty}^{+\infty}\frac{d\omega'}{2\pi}\,\frac{\rho_{ab}(\omega',\vec k)}{\omega'-(\omega-i\epsilon)},
$$

> **【フェルミ時間順序相関関数】**
> 
> $$\begin{aligned} S_{ab}(\omega,\vec k)&=-i\int_{-\infty}^{+\infty}\frac{d\omega'}{2\pi}\,\frac{\rho_{ab}(\omega',\vec k)}{\omega'-\omega-i\epsilon}-n_F(\omega)\rho_{ab}(\omega,\vec k)=-iS^R_{ab}(\omega,\vec k)+S^<_{ab}(\omega,\vec k)\\ &=-i\int_{-\infty}^{+\infty}\frac{d\omega'}{2\pi}\,\frac{\rho_{ab}(\omega',\vec k)}{\omega'-\omega+i\epsilon}+[1-n_F(\omega)]\rho_{ab}(\omega,\vec k)=-iS^A_{ab}(\omega,\vec k)+S^>_{ab}(\omega,\vec k). \end{aligned}$$
>

さらに $\frac{1}{\omega\pm i\epsilon}=\mathcal P\frac1\omega\mp i\pi\delta(\omega)$ および $\rho_{ab}\in\mathbb R$ を用いると：

$$
\rho_{ab}(\omega,\vec k)=2\operatorname{Im}S^R_{ab}(\omega,\vec k)=-2\operatorname{Im}S^A_{ab}(\omega,\vec k)=-i\big[S^R_{ab}(\omega,\vec k)-S^A_{ab}(\omega,\vec k)\big].
$$

熱伝播関数（thermal propagator）：

$$
\mathcal S_{ab}(\omega_n,\vec k)=\int_{-\infty}^{+\infty}\frac{d\omega'}{2\pi}\,\frac{\rho_{ab}(\omega',\vec k)}{\omega'+i\omega_n},
$$

したがって解析接続の関係も成り立つ：

> **【フェルミ粒子の場合の解析接続】**
> 
> $$S^R_{ab}(\omega,\vec k)=\mathcal S_{ab}(-i\omega_n\to\omega+i\epsilon,\vec k),\qquad S^A_{ab}(\omega,\vec k)=\mathcal S_{ab}(-i\omega_n\to\omega-i\epsilon,\vec k).$$
>

## 非相対論的フェルミ気体（Non-relativistic Fermi gas）

虚時間経路積分で熱伝播関数を計算する：

$$
\mathcal S(\tau,\vec x;\tau',\vec x')=\frac1Z\int\!\mathcal D\psi\,\big[\psi(\tau,\vec x)\bar\psi(\tau',\vec x')\big]e^{S[\psi,\bar\psi]}
=\langle T_\tau\hat\psi(\tau,\vec x)\hat{\bar\psi}(\tau',\vec x')\rangle_\beta .
$$

自由フェルミ粒子についてはすでに求めた：

$$
\mathcal S_0(\omega_n,\vec k)=\frac{1}{i\omega_n+\epsilon_k-\mu}=-\frac{1}{-i\omega_n-\xi_k},\qquad \xi_k=\epsilon_k-\mu,\quad\epsilon_k=\frac{k^2}{2m}.
$$

解析接続：

$$
S^R_0(\omega,\vec k)=-\frac{1}{\omega+i\epsilon-\xi_k},\qquad S^A_0(\omega,\vec k)=-\frac{1}{\omega-i\epsilon-\xi_k}
$$

$\Rightarrow$ スペクトル密度 $\rho_0(\omega,\vec k)=2\operatorname{Im}S^R_0(\omega,\vec k)=2\pi\delta(\omega-\xi_k)$、時間順序 GF は

$$
S_0(\omega,\vec k)=-iS^R_0(\omega,\vec k)-n_F(\omega)\rho_0(\omega,\vec k)
=\frac{i}{\omega+i\epsilon-\xi_k}-2\pi n_F(\omega)\delta(\omega-\xi_k)
$$

$$
=i\Big[\frac{1-n_F(\xi_k)}{\omega+i\epsilon-\xi_k}+\frac{n_F(\xi_k)}{\omega-i\epsilon-\xi_k}\Big].
$$

$T=0$ のとき、

$$
S_0(E,\vec k)=i\Big[\frac{\theta(k-k_F)}{E+i\epsilon-\epsilon_k}+\frac{\theta(k_F-k)}{E-i\epsilon-\epsilon_k}\Big],\qquad E=\omega+\mu,
$$

となり、（$T=0$ の）時間順序 GF が得られる。

**正準集団と大正準集団**：$\hat H\to\hat K=\hat H-\mu\hat N$。correlator を構成する 2 つの演算子 $\hat X_1$、$\hat X_2$ が

$$
[\hat X_1,\hat N]=0,\qquad[\hat X_2,\hat N]=0,
$$

を満たせば、2 つの formalism の違いはエネルギーシフト（energy shift）$\omega\to\omega+\mu$ だけである。例えば Dirac 場 / 非相対論的 Schrödinger 場ではいずれも成り立つ。

## 5.3　線形応答理論（Linear Response Theory, LRT）

**演算子形式（Operator Formalism）.** 平衡状態

$$
\hat\rho_{(H/I)}(t)=\frac1Z e^{-\beta\hat K},\qquad t\le t_0,
$$

は相互作用描像では時間発展しない。$H_{\text{int}}=0$ for $t\le t_0$ だからである。$t_0$ 以降に摂動を導入する（Schrödinger 描像）：

$$
\hat H^S_{\text{ext}}(t)=\int\!d^3x\;\underbrace{J(t,\vec x)}_{\text{source}}\,\hat Y_S(\vec x),\qquad \hat K'_S=\hat H-\mu\hat N+\hat H^S_{\text{ext}}(t).
$$

すると密度行列（Schrödinger 描像）の時間発展は

$$
i\frac{d\hat\rho_S(t)}{dt}=\big[\hat K'_S(t),\hat\rho_S(t)\big].
$$

相互作用描像（interaction picture）に移ると、$\hat F^I(t)\equiv\hat F(t)=e^{i\hat Kt}\hat F_Se^{-i\hat Kt}$：

$$
i\frac{d\hat\rho(t)}{dt}=\big[\hat H_{\text{ext}}(t),\hat\rho(t)\big],\qquad\text{初期条件 }\hat\rho(t_0)=\rho_0=\frac1Z e^{-\beta\hat K}.
$$

ある物理量 $\langle\hat X(t,\vec x)\rangle=\operatorname{Tr}[\hat\rho(t)\hat X(t,\vec x)]$ を考える。1 次の解は

$$
\hat\rho(t)=\hat\rho(t_0)+i\int_{t_0}^t\!dt'\,\big[\hat\rho(t_0),\hat H_{\text{ext}}(t')\big]+\cdots,
$$

したがって物理量の 1 次の変化は

$$
\delta\langle\hat X(t,\vec x)\rangle=\langle\hat X(t,\vec x)\rangle-\langle\hat X(t,\vec x)\rangle_0
=i\int_{t_0}^t\!dt'\,\operatorname{Tr}\big\{\hat X(t,\vec x)\,[\hat\rho_0,\hat H_{\text{ext}}(t')]\big\}.
$$

トレースの巡回性（cyclicity of trace）$\operatorname{Tr}\{\hat X(t,\vec x)[\hat\rho_0,\hat H_{\text{ext}}(t')]\}=\operatorname{Tr}\{\hat\rho_0[\hat H_{\text{ext}}(t'),\hat X(t,\vec x)]\}$ を用いると、

$$
\Rightarrow\quad\delta\langle\hat X(t,\vec x)\rangle=i\int_{t_0}^t\!dt'\,\big\langle[\hat H_{\text{ext}}(t'),\hat X(t,\vec x)]\big\rangle_\beta .
$$

$\hat H_{\text{ext}}(t)=\int d^3x\,J(t,\vec x)\hat Y(t,\vec x)$ で、$\hat X$、$\hat Y$ がいずれもボース演算子ならば（$t_0\to-\infty$ としてよい）

$$
\delta\langle\hat X(t,\vec x)\rangle=-i\int_{-\infty}^t\!dt'\int\!d^3x'\,J(t',\vec x')\,\big\langle[\hat X(t,\vec x),\hat Y(t',\vec x')]\big\rangle_\beta ,
$$

これは LRT と correlator / GF の関係を示している。遅延相関関数

$$
D^R(t,\vec x;t',\vec x')\equiv i\theta(t-t')\big\langle[\hat X(t,\vec x),\hat Y(t',\vec x')]\big\rangle_\beta ,
$$

を用いて書き直すと

> **【線形応答】**
> 
> $$\underbrace{\delta\langle\hat X(t,\vec x)\rangle}_{\text{output}}=-\int_{-\infty}^{+\infty}\!dt'\int\!d^3x'\;D^R(t,\vec x;t',\vec x')\,\underbrace{J(t',\vec x')}_{\text{source}} .$$
>
> $D^R=i\theta(t-t')\langle[X,Y]\rangle$ は、外部からの励起に対する応答が系の中を伝播する様子を表す：$J\xrightarrow{\ \hat Y\ }\hat X$。
>

運動量空間に移ると：

$$
D^R(t-t',\vec x-\vec x')=\int\!\frac{d\omega}{2\pi}\int\!\frac{d^3k}{(2\pi)^3}\;e^{-i[\omega(t-t')-\vec k\cdot(\vec x-\vec x')]}\,D^R(\omega,\vec k),
$$

$J(t',\vec x')$ と $\delta\langle\hat X(t,\vec x)\rangle$ も同様である。すると

> **【応答率】**
> 
> $$\delta\langle\hat X(\omega,\vec k)\rangle=-J(\omega,\vec k)\,D^R(\omega,\vec k)+O(J^2) \qquad\text{または}\qquad D^R(\omega,\vec k)=-\frac{\delta\langle\hat X(\omega,\vec k)\rangle}{J(\omega,\vec k)}\bigg|_{J=0},$$
>
> $\Rightarrow$ **応答率**（susceptibility）を表す。
>

**例 1** $\hat X=\hat Y=\hat\phi$　 $\hat H_{\text{ext}}(t)=\int d^3x\,J(t,\vec x)\hat\phi(t,\vec x)$ とすると、

$$
D^R(t,\vec x;t',\vec x')\equiv i\theta(t-t')\big\langle[\hat\phi(t,\vec x),\hat\phi(t',\vec x')]\big\rangle_\beta ,
$$

$$
\delta\langle\hat\phi(t,\vec x)\rangle=-\int_{-\infty}^{+\infty}\frac{d\omega}{2\pi}\int\!\frac{d^3k}{(2\pi)^3}\;e^{-i(\omega t-\vec k\cdot\vec x)}\,J(\omega,\vec k)\,D^R(\omega,\vec k).
$$

**インパルス摂動**（impulsive perturbation）$J(t,\vec x)=J_0(\vec k)e^{i\vec k\cdot\vec x}\delta(t)$ を考える：

$$
\Rightarrow J(\omega,\vec q)=(2\pi)^3J_0(\vec k)\,\delta^3(\vec q-\vec k)
\quad\Rightarrow\quad\delta\langle\hat\phi(t,\vec x)\rangle=-J_0(\vec k)e^{i\vec k\cdot\vec x}\int\!\frac{d\omega}{2\pi}\,e^{-i\omega t}D^R(\omega,\vec k).
$$

$D^R(\omega,\vec k)$ が極 $\omega_{\text{pole}}=\omega(\vec k)-i\gamma(\vec k)$ をもつと仮定すると、$D^R(\omega,\vec k)\simeq-\dfrac{Z(\vec k)}{\omega-\omega(\vec k)+i\gamma(\vec k)}$。対応する応答は：

$$
\delta\langle\hat\phi(t,\vec x)\rangle=-i\,Z(\vec k)J_0(\vec k)\,e^{i[\vec k\cdot\vec x-\omega(\vec k)t]}\,e^{-\gamma(\vec k)t}\qquad\text{（resonance）}.
$$

**応答率は系の平衡状態の性質で決まる（theory）；一方 LRT は、摂動を加えて応答を測ることで系の情報が得られることを示している（experiment）。**

平衡状態で $\langle\hat\phi(t,\vec x)\rangle_\beta\neq0$ ならば、注目すべきは

$$
\hat X=\hat Y=\hat\phi(t,\vec x)-\langle\hat\phi(t,\vec x)\rangle ,
$$

であり、connected pieces に対応する。

## 虚時間経路積分形式における LRT（LRT in imaginary-time PI formalism）

虚時間 PI $\Rightarrow$ 熱伝播関数 $\Rightarrow$ 解析接続により実時間遅延 GF が得られる。

一方、演算子形式では：

$$
\delta\langle\hat X(\omega,\vec k)\rangle=-J(\omega,\vec k)D^R(\omega,\vec k)+O(J^2),\qquad
D^R(\omega,\vec k)=-\frac{\delta\langle\hat X(\omega,\vec k)\rangle}{J(\omega,\vec k)}\bigg|_{J=0}\ \ \text{（応答率を表す）},
$$

これは、系に摂動を加えて応答率から遅延 GF が得られることを示している。

ここで外部ソース（external source）を導入する：

$$
\int_0^\beta\!d\tau\int\!d^3x\;\mathcal L[\phi]\ \longrightarrow\ \int_0^\beta\!d\tau\int\!d^3x\;\big\{\mathcal L[\phi]+j(\tau,\vec x)\phi(\tau,\vec x)\big\}.
$$

**生成汎関数**（generating functional）（外場のある分配関数）を定義する

$$
Z[j]=\int\!\mathcal D\phi\;\exp\Big\{\int_X\mathcal L[\phi]+j(\tau,\vec x)\phi(\tau,\vec x)\Big\},
$$

すると $D(\tau,\vec x;\tau',\vec x')$ は汎関数微分（functional derivative）で得られる：

$$
D(\tau,\vec x;\tau',\vec x')=\frac1Z\int\!\mathcal D\phi\;\phi(\tau,\vec x)\phi(\tau',\vec x')\exp\Big\{\int_X\mathcal L[\phi]\Big\}
=\frac1Z\frac{\delta^2Z}{\delta j(\tau,\vec x)\,\delta j(\tau',\vec x')}\bigg|_{j=0},
$$

$$
\langle\phi(\tau,\vec x)\rangle_\beta=\frac1Z\frac{\delta Z}{\delta j(\tau,\vec x)}\bigg|_{j=0}\qquad\text{（SSB があるときこの項は非ゼロ）}.
$$

**連結部分**（connected part）：

$$
F=\langle AB\rangle\ \longrightarrow\ F_c=\langle AB\rangle-\langle A\rangle\langle B\rangle=\big\langle(A-\langle A\rangle)(B-\langle B\rangle)\big\rangle\equiv\langle\tilde A\tilde B\rangle .
$$

対数をとればこれが実現できる：

$$
D_c(\tau,\vec x;\tau',\vec x')=\langle T_\tau\hat{\tilde\phi}(\tau,\vec x)\hat{\tilde\phi}(\tau',\vec x')\rangle,\qquad W[j]\equiv\ln Z[j],\quad W[0]=\ln Z=-\beta\Omega,
$$

> **【連結相関関数】**
> 
> $$\begin{aligned}D_c(\tau,\vec x;\tau',\vec x')&=\frac{\delta^2W[j]}{\delta j(\tau,\vec x)\,\delta j(\tau',\vec x')}\bigg|_{j=0}\\ &=\frac1Z\frac{\delta^2Z}{\delta j(\tau,\vec x)\delta j(\tau',\vec x')}\bigg|_{j=0}-\Big(\frac1Z\frac{\delta Z}{\delta j(\tau,\vec x)}\Big)\Big(\frac1Z\frac{\delta Z}{\delta j(\tau',\vec x')}\Big)\bigg|_{j=0}.\end{aligned}$$
>

以上の例は $X=Y=\phi$ の場合にのみ成り立つ。以下ではより一般の場合へ拡張する。このとき計算すべき遅延 correlator は

$$
D^R(t,\vec x;t',\vec x')=i\theta(t-t')\big\langle[X(t,\vec x),Y(t',\vec x')]\big\rangle_\beta ,
$$

であり、これは熱伝播関数（thermal propagator）の解析接続で得られる。**Q：PI で計算する一般的な方法は？**

一般に $\hat X$、$\hat Y$ は場の演算子から構成されるので、外場を導入できる：

$$
S[J]=\int_0^\beta\!d\tau\int\!d^3x\;\big[\mathcal L+J_X(\tau,\vec x)X(\tau,\vec x)+J_Y(\tau,\vec x)Y(\tau,\vec x)\big],\qquad Z[J]=\int\!\mathcal D\phi\;\exp\{S[J]\}.
$$

すると熱相関関数（thermal correlator）は

$$
D(\tau,\vec x;\tau',\vec x')=\frac1Z\frac{\delta^2Z[J]}{\delta J_X(\tau,\vec x)\,\delta J_Y(\tau',\vec x')}\bigg|_{J_X=J_Y=0}.
$$

連結部分については、$W[J]\equiv\ln Z$、$D_c=\dfrac{\delta^2W}{\delta J_X\,\delta J_Y}\Big|_{J=0}$ である。

**例 2** 希薄な相互作用する非相対論的ボース粒子 / フェルミ粒子（dilute interacting non-relativistic bosons / fermions）

$$
\mathcal L=\bar\psi\Big(i\frac{\partial}{\partial t}+\frac{\nabla^2}{2m}\Big)\psi-V(\bar\psi\psi),
$$

ボース粒子では $\bar\psi=\psi^*$；フェルミ粒子では $\psi=(\psi_\uparrow,\psi_\downarrow)^T$。二体相互作用は $V(\bar\psi\psi)=\frac g2(\bar\psi\psi)^2$ とみなす。

大域的な $U(1)$ 対称性 $\psi\to e^{i\alpha}\psi$、$\bar\psi\to e^{-i\alpha}\bar\psi$ があるので、対応する保存荷 $N=\int d^3x\,\bar\psi\psi$（全粒子数）が存在する。

（連結な）**密度–密度相関関数**（density-density correlation function）を考える

$$
D^c_{nn}(\tau,\vec x;\tau',\vec x')\equiv\langle T_\tau\hat{\tilde n}(\tau,\vec x)\hat{\tilde n}(\tau',\vec x')\rangle,\qquad
$$

$$
\hat X=\hat Y=\hat n(\tau,\vec x)\equiv\hat{\bar\psi}(\tau,\vec x)\hat\psi(\tau,\vec x),\quad
\hat{\tilde n}(\tau,\vec x)\equiv\hat n(\tau,\vec x)-\langle\hat n(\tau,\vec x)\rangle_\beta ,
$$

そこで $\bar\psi\psi$ と結合する補助外場を導入する：

$$
Z[j]\equiv\int\!\mathcal D\bar\psi\mathcal D\psi\;\exp\Big\{\int_X\mathcal L+\mu\bar\psi\psi+j\bar\psi\psi\Big\},\qquad W[j]=\ln Z[j],
$$

$$
D^c_{nn}(\tau,\vec x;\tau',\vec x')=\frac{\delta^2W[j]}{\delta j(\tau,\vec x)\,\delta j(\tau',\vec x')}\bigg|_{j=0}.
$$

運動量空間で扱うほうが便利である：

$$
\psi(X)=\frac{1}{\sqrt V}\sum_K e^{-iK\cdot X}\psi_K,\qquad\bar\psi(X)=\frac{1}{\sqrt V}\sum_K e^{iK\cdot X}\bar\psi_K,\qquad j(X)=\sum_Q e^{-iQ\cdot X}j_Q .
$$

$W[j]$ の 2 階汎関数微分までしか求めないので、$W[j]$ を次のように展開できる：

$$
W[j]=W^{(0)}+W^{(1)}[j]+W^{(2)}[j]+O(j^3),\qquad W^{(0)}=\ln Z=-\beta\Omega=\beta Vp .
$$

次が示せる

$$
W^{(1)}=\beta V j_0n=\beta Vj_0\Big[\frac{1}{\beta V}\sum_K\mathcal S(K)\Big],
$$

$n$ は全密度（total density）、$\mathcal S(K)$ は full propagator、$j_0=j_{Q=0}$ は外部ソースのゼロモード（zero mode）であり、$n=-\dfrac1V\dfrac{\partial\Omega}{\partial\mu}=\dfrac{\partial p}{\partial\mu}$。$W^{(2)}$ は次のように書ける

$$
W^{(2)}=\frac12\int_X\int_{X'}j(X)\,D_{nn}(X,X')\,j(X')=\frac{\beta V}{2}\sum_Q j_{-Q}\,D_{nn}(Q)\,j_Q .
$$

$W^{(2)}$ の具体的な計算は摂動的あるいは非摂動的（MF など）な方法で行える。Fermi gas を例にとる。FT した後

$$
Z[j]=\int\prod_K d\bar\psi_K\,d\psi_K\;\exp\Big(-\sum_{K,K'}\bar\psi_KM_{K,K'}\psi_{K'}\Big),
$$

$$
M_{K,K'}=\beta\big[\mathcal S_0^{-1}(K)\delta_{K,K'}-j_{K-K'}\big],\qquad \mathcal S_0^{-1}(K)=i\omega_n+\frac{k^2}{2m}-\mu,
$$

$$
M=M_0-M_1\ \ \text{（摂動 }M_1\propto j\text{）}.
$$

したがって $W[j]=\ln Z[j]=2\ln\det M$（2 はスピン自由度に由来）。摂動展開すると：

$$
\ln\det M=\operatorname{Tr}\ln M=\operatorname{Tr}\ln(M_0-M_1)=\operatorname{Tr}\ln M_0+\operatorname{Tr}\ln(1-M_0^{-1}M_1)
$$

$$
=\operatorname{Tr}\ln M_0-\sum_{n=1}^\infty\frac1n\operatorname{Tr}(M_0^{-1}M_1)^n .
$$

2 次まで展開すると：

$$
\begin{aligned}
\operatorname{Tr}(M_0^{-1}M_1)^2&=\sum_{K,K_1,K_2,K_3}\underbrace{\big(\beta^{-1}\mathcal S_0(K)\delta_{K,K_1}\big)}_{M_0^{-1}}\underbrace{\big(\beta j_{K_1-K_2}\big)}_{M_1}\underbrace{\big(\beta^{-1}\mathcal S_0(K_2)\delta_{K_2,K_3}\big)}_{M_0^{-1}}\underbrace{\big(\beta j_{K_3-K}\big)}_{M_1}\\
&=\sum_{K,K_2}\mathcal S_0(K)j_{K-K_2}\mathcal S_0(K_2)j_{K_2-K}=\sum_{K,Q}\mathcal S_0(K)j_{-Q}\mathcal S_0(K+Q)j_Q\\
&=\sum_Q j_{-Q}\Big(\sum_K\mathcal S_0(K)\mathcal S_0(K+Q)\Big)j_Q .
\end{aligned}
$$

$W^{(2)}=\frac{\beta V}{2}\sum_Q j_{-Q}D_{nn}(Q)j_Q$ と比較すると、

> **【自由フェルミ気体の密度–密度相関関数】**
> 
> $$D_{nn}(Q)=-\frac{2}{\beta V}\sum_K\mathcal S_0(K)\,\mathcal S_0(K+Q).$$
>

## 参考文献

1.  何联毅（Lianyi He）. Finite Temperature Field Theory（课程录像）. 清华大学; bilibili BV12b4y1t7Sg.
