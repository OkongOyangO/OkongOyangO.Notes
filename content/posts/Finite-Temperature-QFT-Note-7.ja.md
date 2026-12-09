---
title: "😩有限温度場の量子論ノート(7)｜Resummation と Hard Thermal Loop 近似"
date: 2022-05-08T22:31:36+08:00
draft: false
math: true
tags: ["Finite-Temperature Field Theory", "Quantum Field Theory", "Path Integral", "Handwritten Notes"]
categories: ["Physics Notes"]
---

今回の内容は何联毅（Lianyi He）先生の有限温度場の量子論の第 4 章で、主に Resummation と Hard Thermal Loop Approximation を扱う。

<!--more-->

Resummation は、naive perturbation theory における松原（Matsubara）ゼロモード部分の赤外発散（Infrared Divergence, IR Divergence）の問題を処理する方法である。具体的には、すべての One-Loop 部分を足し上げ直す（再和をとる）ことで、発散を解消するのに十分な thermal mass を与える自己エネルギーを得る。

しかし上の方法は Hot QED/QCD 系では計算が複雑すぎる。高温（あるいは高密度）の場合には Hard Thermal Loop を用いることができる。具体的には、温度 T より一桁小さい external momentum と、T と同じオーダーの loop momentum だけを考える。この方法は実は Kinetic Theory と同じ結果を導くことができ、HTL 近似がある程度は準古典近似であることを示している。

**手書き原稿（PDF）：**[ftqft_07_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/ftqft_07/ftqft_07_handwritten.pdf)

**LaTeX 組版版（PDF）：**[ftqft_07_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/ftqft_07/ftqft_07_latex.pdf)

> 原文は知乎（中国語）に掲載：<https://zhuanlan.zhihu.com/p/511268052>

---

## 第 4 章　Resummation & Hard Thermal Loop

IR 発散 $\Rightarrow$ 素朴な摂動論（naive perturbation theory）は破綻する
例：質量ゼロの $\phi^4$ 理論では 2 次の項が $O(\lambda^{3/2})$ となる
**ハードサーマルループ**（Hard Thermal Loop, HTL） $\Rightarrow$ 高温における 2 点またはそれ以上の点の関数。

## 4.1　質量ゼロの $\phi^4$ 理論

$O(\lambda^2)$ の寄与（$\phi^4$ 理論）：

![図 1](/posts/finite-temperature-qft-note-7/fig_1.png)

$$
\begin{aligned}
\Rightarrow\ \ln Z_I^{(2)}&=36\lambda^2\frac VT\Big[\frac TV\sum_KD_0(K)\Big]^2\frac TV\sum_QD_0(Q)D_0(-Q)\\
&\quad+12\lambda^2\frac VT\Big(\frac TV\Big)^3\sum_{K,P,Q}\big[D_0(K)D_0(Q)D_0(P)D_0(-K-Q-P)\big].
\end{aligned}
$$

$\Omega=-pV=-T\ln Z$

$$
\begin{aligned}
\Rightarrow\ p^{(2)}&=36\lambda^2\mathcal T^2\frac TV\sum_QD_0(Q)D_0(-Q)
+12\lambda^2\Big(\frac TV\Big)^3\sum_{KPQ}D_0(K)D_0(P)D_0(Q)D_0(-K-P-Q).
\end{aligned}
$$

**第 1 項に注目する**

$$
p^{(2a)}=36\lambda^2\mathcal T^2\frac TV\sum_QD_0(Q)D_0(-Q),
$$

$$
\frac TV\sum_QD_0(Q)D_0(-Q)=\int\frac{d^3q}{(2\pi)^3}T\sum_n\frac1{(\omega_n^2+\underbrace{\vec q^2}_{\text{massless}})^2},
$$

$$
\begin{aligned}
T\sum_n\frac1{(\omega_n^2+\vec q^2)^2}&=\frac1{2\pi i}\int_{\|}dk_0\,\frac1{(\vec q^2-k_0^2)^2}\,\frac12\coth\Big(\frac{\beta k_0}2\Big)
=-\operatorname{Res}\frac1{(\vec q^2-k_0^2)^2}\frac12\coth\Big(\frac{\beta k_0}2\Big)\Big|_{k_0=\pm q}\\
&=-\frac1{(2-1)!}\frac{d^{2-1}}{dk_0^{2-1}}\frac1{(q\pm k_0)^2}\frac12\coth\Big(\frac{\beta k_0}2\Big)\Big|_{k_0=\pm q}\\
&=-\frac12\Big\{\mp\frac2{(q\pm k_0)^3}\coth\Big(\frac{\beta k_0}2\Big)+\frac1{(q\pm k_0)^2}\frac\beta2\frac1{\sinh(\frac{\beta k_0}2)^2}\Big\}\\
&=\frac{1+2n_B(q)}{4q^3}+\frac{n_B(q)\big[1+n_B(q)\big]}{2Tq^2}.
\end{aligned}
$$

$q\ll T$ のとき

$$
n_B(q)=\frac1{e^{\beta q}-1}=\frac1{\beta q}-\frac12+O(q),
$$

したがって

$$
\sim\int_0q^2dq\Big[\frac T{q^4}+O(q^{-2})\Big]\qquad\text{{IR divergence}}
$$

さらに、この IR 発散は $n=0$ の松原振動数（Matsubara frequency）から来る（この項に全面的に寄与する）：

$$
p^{(2a)}_{n=0}=36\lambda^2\mathcal T^2T\int\frac{d^3q}{(2\pi)^3}\frac1{(\vec q^2)^2}.
$$

**$m$ を導入すれば、$n=0$ の IR 発散を正則化（regularize）できる：**

$$
\begin{aligned}
\int\frac{d^3q}{(2\pi)^3}\frac1{(m^2+q^2)^2}&=\frac1{2\pi^2}\int_0^\infty q^2dq\,\frac1{(m^2+q^2)^2}=\frac1{2\pi^2m}\int_0^\infty dx\,\frac{x^2}{(x^2+1)^2}=\frac1{8\pi m},\\
\hookrightarrow\ p^{(2a)}_{n=0}&=36\lambda^2\mathcal T^2T\int\frac{d^3q}{(2\pi)^3}\frac1{(q^2+m^2)^2}=\frac{9\lambda^2}{2\pi}\mathcal T^2\frac Tm .
\end{aligned}
$$

実際、$n=0$ 部分の $m$ は self-energy（自己エネルギー）補正によって動的に（dynamically）導入される：

$$
\begin{gathered}
D^{-1}(K)=D_0^{-1}(K)+\Pi(K)\ \Downarrow\ D(K)=\big[D_0^{-1}(K)+\Pi(K)\big]^{-1}\\ \Downarrow\\
D(K)=D_0(K)\underbrace{\big[1+\Pi(K)D_0(K)\big]^{-1}}_{\text{}1-\Pi D_0+(\Pi D_0)^2-(\Pi D_0)^3+\cdots\text{}}.
\end{gathered}
$$

1-loop の自己エネルギー補正を考える：

![図 2](/posts/finite-temperature-qft-note-7/fig_2.png)

$$
=D_0(K)+12D_0(K)(-\lambda\mathcal T)D_0(K)+144D_0(K)(-\lambda\mathcal T)D_0(K)(-\lambda\mathcal T)D_0(K)
$$

**$\Pi(K)=12\lambda\mathcal T+O(\lambda^2)$**

以前 第 3 章で求めたように

![図 3](/posts/finite-temperature-qft-note-7/fig_3.png)

*図中の表記：发散 = 発散、收敛 = 収束*

くりこみ（Renormalization）の後、発散を捨てる（discard）ことができる：

$$
\mathcal T_T=\int\frac{d^3k}{(2\pi)^3}\frac1{2E_k}\frac1{e^{E_k/T}-1}\overset{m=0}{=}\frac1{2\pi^2}\int_0^\infty k^2dk\,\frac1k\frac1{e^{k/T}-1}
=\frac{T^2}{2\pi^2}\int_0^\infty dx\,\frac x{e^x-1}=\frac{T^2}{12}.
$$

したがって

$$
\Pi(K)=12\lambda\mathcal T_T+O(\lambda^2)=12\lambda\frac{T^2}{12}=\lambda T^2\equiv m_T^2,
$$

$$
D(K)=\frac1{D_0^{-1}+\Pi}=\frac1{k^2-k_0^2+\underline{m_T^2}}\qquad\text{{確かに thermal mass が 1 つ導入された}}.
$$

これはすべての 1-loop 図を resummation した結果である。

**IR $\to$ resummation によってオーダーが変わりうることを示している。**

$m\neq0$ のときの $n=0$ の寄与：

$$
p^{(2a)}_{n=0}=36\lambda^2\mathcal T^2T\int\frac{d^3q}{(2\pi)^3}\frac1{(q^2+m_T^2)^2}=\frac{9\lambda^2}{2\pi}\mathcal T^2\frac T{m_T}=\frac{\lambda^{3/2}}{32\pi}T^4 .
$$

ここでは $m_T$ が resummation からどのように導入されるかを示しただけであり、十分に厳密ではない。

### $\phi^4$ resummation の厳密な導出

$$
\ln Z_I=\sum_{\rm connected}\{\text{閉じた Feynman Diagram}\}
$$

$\downarrow$ そのうち次のような形の

![図 4](/posts/finite-temperature-qft-note-7/fig_4.png)

図の集合、すなわち correlation / plasmon ring diagram を考える。このような図の係数は

$$
\frac{12^N}{2N}=12^N\times\underbrace{\frac12}_{\text{back = forward}}\times\underbrace{(N-1)!}_{\text{}N\text{ 個の vertices の loop 上での並べ方}}\times\underbrace{\frac1{N!}}_{\text{}N\text{ 次}}.
$$

対応する寄与は

$$
p^{(N)}_{n=0}=\frac{12^N}{2N}(-\lambda\mathcal T)^NT\int\frac{d^3q}{(2\pi)^3}\underbrace{\frac1{(q^2)^N}}_{\text{{明らかに IR 発散がある}}}.
$$

ここで $N=2\sim\infty$ について和をとる：

$$
\begin{aligned}
p^{(\rm PR)}&=\frac12\sum_{N=2}^\infty\frac{12^N}N(-\lambda\mathcal T)^NT\int\frac{d^3q}{(2\pi)^3}\frac1{(q^2)^N}\\
&=\sum_{N=2}^\infty\frac{12^N}{2N}(-\lambda\mathcal T)^N\frac TV\sum_Q\big[D_0(Q)\big]^N=\frac12\frac TV\sum_Q\sum_{N=2}^\infty\frac1N\big[-\Pi D_0(K)\big]^N,
\qquad\text{}\Pi=12\lambda\mathcal T\text{}.
\end{aligned}
$$

したがって、

$$
\ln(1+x)=\sum_{N=1}^\infty(-1)^N\frac{x^N}N
$$

を用いると

$$
p^{(\rm PR)}=-\frac12\frac TV\sum_Q\big[\ln\big(1+\Pi D_0(K)\big)-\Pi D_0(K)\big].
$$

$$
\Pi=12\lambda\mathcal T\ \xrightarrow{\ R\ }\ 12\lambda\mathcal T_T=m_T^2,
$$

$$
p^{(\rm PR)}=-\frac12T\sum_n\int\frac{d^3q}{(2\pi)^3}\Big[\ln\Big(1+\frac{m_T^2}{\omega_n^2+q^2}\Big)-\frac{m_T^2}{\omega_n^2+q^2}\Big].
$$

IR 発散をもつ部分に注目すると

$$
\begin{aligned}
p^{(\rm PR)}_{n=0}&=-\frac12T\int\frac{d^3q}{(2\pi)^3}\Big[\ln\Big(1+\frac{m_T^2}{q^2}\Big)-\frac{m_T^2}{q^2}\Big]
=-\frac T{4\pi^2}m_T^3\int_0^\infty dx\,x^2\Big[\ln\Big(1+\frac1{x^2}\Big)-\frac1{x^2}\Big].
\end{aligned}
$$

計算すると $I=\int_0^\infty dx\,x^2\big[\ln(1+\frac1{x^2})-\frac1{x^2}\big]$ は収束することがわかる。

$x\equiv\tan u$、$dx=\dfrac{du}{\cos^2u}$ とおくと：

$$
\begin{aligned}
I&=\int_0^{\pi/2}du\,\frac{\tan^2u}{\cos^2u}\Big[\underbrace{\ln(1+\cot^2u)}_{=\,-2\ln\sin u}-\cot^2u\Big]
=\int_0^{\pi/2}du\,\frac{\tan^2u}{\cos^2u}\big(-2\ln\sin u-\cot^2u\big).
\end{aligned}
$$

**$f=\ln\sin u$、$g=\tan^3u/3$、$f'=1/\tan u$、$g'=\tan^2u/\cos^2u$。**

$$
\begin{aligned}
\Rightarrow\ I&=-2\Big[-\frac13\tan^3u\ln\sin u\Big|_0^{\pi/2}-\frac13\int_0^{\pi/2}du\,\tan^2u\Big]-\tan u\Big|_0^{\pi/2}\\
&=\Big[-\frac23\tan^3u\ln\sin u+\frac23(\tan u-u)-\tan u\Big]\Big|_0^{\pi/2}\\
&=-\frac\pi3 .
\end{aligned}
$$

したがって

>
> $$p^{(\rm PR)}_{n=0}=-\frac T{4\pi^2}m_T^3I=\frac{\lambda^{3/2}}{12\pi}T^4=O(\lambda^{3/2}).$$
>

hot QED/QCD でも同様の結果があり、photon/gluon はいずれも質量ゼロのゲージ場（massless gauge field）である。このときは QED、QCD の自己エネルギー補正 $\Pi=\Pi^{\mu\nu}(Q)$ を考える必要がある。 resummation に対応する Feynman Diagram は

![図 5](/posts/finite-temperature-qft-note-7/fig_5.png)

![図 6](/posts/finite-temperature-qft-note-7/fig_6.png)

IR は gauge-boson の 00 成分の $n=0$、$|\vec q|\to0$ 付近から来る：

$$
\Pi^{00}(0,\vec q\to0)=-m_E^2,\qquad\text{}m_E\text{：electrical screening mass}.
$$

結果：次の次数の補正は $O(e^4)$、$O(g^4)$ ではなく、$O(e^3)$、$O(g^3)$ である。なぜなら

$$
m_E\propto\alpha T^2,\qquad\alpha=\underbrace{\frac{e^2}{4\pi}}_{\text{QED}}\ \text{または}\ \underbrace{\frac{g^2}{4\pi}}_{\text{QCD}}.
$$

## 4.2　hot QCD における Ring-diagram

同様に photon（1PI）の self-energy $\Pi_{\mu\nu}(Q)$ を考える：

$$
\Delta^{-1}_{\mu\nu}(Q)=\Delta^{-1}_{0,\mu\nu}(Q)+\Pi_{\mu\nu}(Q).
$$

QED の復習：

$$
\begin{aligned}
Z&=\int\mathcal D\bar\psi\,\mathcal D\psi\,\mathcal DA\,\mathcal D\bar C\,\mathcal DC\,\exp\Big(\int_X\mathcal L_{\rm eff}\Big),\qquad\mathcal L_{\rm eff}=\mathcal L_0+\mathcal L_I,\\
\mathcal L_0&=\bar\psi(i\partial\!\!\!/-M+\mu\gamma^0)\psi-\frac12(\partial_\mu A_\nu-\partial_\nu A_\mu)\partial^\mu A^\nu-\frac1{2\xi}(\partial_\mu A^\mu)^2+(\partial^\mu\bar C)(\partial_\mu C),\\
\mathcal L_I&=-e\bar\psi\gamma^\mu A_\mu\psi .
\end{aligned}
$$

自由伝播関数（free propagator）：

$$
\int_X\Big[-\frac12(\partial_\mu A_\nu-\partial_\nu A_\mu)\partial^\mu A^\nu-\frac1{2\xi}(\partial_\mu A^\mu)^2\Big]
=\frac12\int_XA^\mu(X)\Big[\Box g_{\mu\nu}-\Big(1-\frac1\xi\Big)\partial_\mu\partial_\nu\Big]A^\nu(X).
$$

**Fourier 変換して運動量空間の Propagator を得る：**

$$
A^\mu(X)=\frac1{\sqrt{TV}}\sum_Qe^{-iQ\cdot X}A^\mu_Q,
$$

したがって

$$
\frac12\int_XA^\mu\Big[\Box g_{\mu\nu}-\Big(1-\frac1\xi\Big)\partial_\mu\partial_\nu\Big]A^\nu=-\frac12\sum_QA^\mu_Q\frac{\Delta^{-1}_{0,\mu\nu}(Q)}{T^2}A^\nu_{-Q},
$$

>
> $$\Delta^{-1}_{0,\mu\nu}(Q)=Q^2g_{\mu\nu}-\Big(1-\frac1\xi\Big)Q_\mu Q_\nu=Q^2\Big(P_{\mu\nu}+\frac1\xi E_{\mu\nu}\Big),\qquad E_{\mu\nu}=\frac{Q_\mu Q_\nu}{Q^2},\quad P_{\mu\nu}=g_{\mu\nu}-E_{\mu\nu}.$$
>

$E_{\mu\nu}$**（縦、Longitudinal）**、$P_{\mu\nu}$<strong>（横、transverse）</strong>は射影演算子（Projector）であることがわかる：

$$
E^{\mu\nu}Q_\nu=Q^\mu,\qquad E^\mu{}_\mu=\frac{Q^\mu Q_\mu}{Q^2}=1\ \ \text{{（1 次元分）}}.
$$

$E$ は $Q$ 方向への射影演算子 $\Rightarrow$

$$
E^{\mu\lambda}E_\lambda{}^\nu=\frac{Q^\mu Q^\lambda Q_\lambda Q^\nu}{Q^2\,Q^2}=E^{\mu\nu}.
$$

完全性：$P+E=g$。

$$
\begin{aligned}
P^{\mu\nu}Q_\nu&=g^{\mu\nu}Q_\nu-E^{\mu\nu}Q_\nu=0,\\
P^\mu{}_\mu&=g^\mu{}_\mu-E^\mu{}_\mu=4-1=3\quad\text{{（残り 3 次元への射影）}},\\
P^{\mu\lambda}P_\lambda{}^\nu&=(g^{\mu\lambda}-E^{\mu\lambda})(g_\lambda{}^\nu-E_\lambda{}^\nu)=g^{\mu\nu}-2E^{\mu\nu}+E^{\mu\lambda}E_\lambda{}^\nu
=g^{\mu\nu}-E^{\mu\nu}=P^{\mu\nu}.
\end{aligned}
$$

直交性：$P^{\mu\lambda}E_\lambda{}^\nu=g^{\mu\lambda}E_\lambda{}^\nu-E^{\mu\lambda}E_\lambda{}^\nu=E^{\mu\nu}-E^{\mu\nu}=0$。

すると $\Delta_{0,\mu\nu}$ の逆は $\Delta_0^{\mu\lambda}(Q)\Delta^{-1}_{0,\lambda\nu}(Q)=g^\mu{}_\nu$ を満たす

$$
\Rightarrow\ \Delta_0^{\mu\nu}(Q)=\frac1{Q^2}\big(P^{\mu\nu}+\xi E^{\mu\nu}\big)=\frac1{Q^2}\Big(g^{\mu\nu}-(1-\xi)\frac{Q^\mu Q^\nu}{Q^2}\Big).
$$

カレント保存（Current Conservation） $\Rightarrow$ $Q_\mu\Pi^{\mu\nu}=0$、すなわち $\Pi^{\mu\nu}(Q)$ は横成分のみをもつ。
**さらに Lorentz 不変性（零温の場合）を考えると：**

$$
\Pi^{\mu\nu}(Q)=\Pi(Q^2)P^{\mu\nu}.
$$

したがって完全な伝播関数（Full Propagator）は

$$
\Delta^{\mu\nu}(Q)=\frac{P^{\mu\nu}}{Q^2+\underbrace{\Pi(Q^2)}_{\text{{mass}}}}+\xi\frac{E^{\mu\nu}}{Q^2}.
$$

有限の $T,\mu$ では、さらに多くの projector が必要になる。このとき Lorentz 不変性は破れる：

$$
\int\frac{d^4k}{(2\pi)^4}\xrightarrow{\ T>0\ }T\sum_n\int\frac{d^3k}{(2\pi)^3}.
$$

**しかしカレント保存 $Q_\mu\Pi^{\mu\nu}=0$ は依然として成り立つ。**

## 有限温度における伝播関数

（直接 $\Pi^{\mu\nu}(Q)=\Pi(Q^2)P^{\mu\nu}$ とすることはできない）

Propagator、その逆、self-energy はいずれも 2 階の対称テンソルで構成される：
回転不変性（rotational invariance）があれば、構成要素は：

$$
g_{\mu\nu},\qquad Q_\mu Q_\nu,\qquad u_\mu u_\nu,\qquad Q_\mu u_\nu+Q_\nu u_\mu,
$$

$$
\underbrace{u_\mu=(1,0,0,0)}_{\text{{4 元速度}}}\ \Rightarrow\ \text{多体系の rest frame に対応}\ \to\ \text{より良い展開の仕方を構成できる、}Q=(q_0,\vec q)\text{}.
$$

一般的な Lorentz 構造（generic Lorentz structure）は $f^\mu\equiv(0,\vec q)$ から構成でき、$f^\mu u_\mu=0$ である。

4 元ベクトルを定義する

$$
\begin{aligned}
N^\mu\equiv P^{\mu\nu}f_\nu&=(g^{\mu\nu}-E^{\mu\nu})f_\nu=f^\mu-\frac{Q^\mu Q^\nu}{Q^2}f_\nu\qquad\text{（}Q\text{ と直交する空間への射影）}\\
&=f^\mu-Q^\mu\frac{q^2}{Q^2}=\frac1{Q^2}\big(q_0q^2,\ q_0^2\vec q\big),
\end{aligned}
$$

$N^\mu Q_\mu=0$ である。したがって次を定義できる

$$
\begin{aligned}
B^{\mu\nu}&\equiv\frac{N^\mu N^\nu}{N^2},\qquad E^{\mu\nu}\equiv\frac{Q^\mu Q^\nu}{Q^2},\\
A^{\mu\nu}&\equiv P^{\mu\nu}-B^{\mu\nu}=g^{\mu\nu}-E^{\mu\nu}-B^{\mu\nu},\\
C^{\mu\nu}&\equiv N^\mu Q^\nu+N^\nu Q^\mu .
\end{aligned}
$$

$A,B,E$ が互いに直交することが示せる。

$$
A^{00}=A^{0i}=A^{i0}=0,\qquad A^{ij}=-\delta^{ij}-\frac{q^iq^j}{\vec q^2}.
$$

したがって self-energy は次の形をもつ

$$
\Pi^{\mu\nu}(Q)=\Pi_a(Q)A^{\mu\nu}+\Pi_b(Q)B^{\mu\nu}+\Pi_c(Q)C^{\mu\nu}+\Pi_e(Q)E^{\mu\nu}.
$$

**$Q_\mu\Pi^{\mu\nu}=0$ なので**、$\Pi_c=\Pi_e=0$

>
> $$\Rightarrow\ \Pi^{\mu\nu}=\Pi_T(Q)\underbrace{P_T^{\mu\nu}}_{A}+\Pi_L(Q)\underbrace{P_L^{\mu\nu}}_{B},\qquad \underbrace{P_T^{ij}=-\delta^{ij}+\frac{q^iq^j}{\vec q^2}}_{\text{3D transverse}},\qquad \underbrace{P_L^{\mu\nu}=g^{\mu\nu}-\frac{Q^\mu Q^\nu}{Q^2}-P_T^{\mu\nu}}_{\text{{3D longitudinal}}}.$$
>

photon propagator の逆 $\sim$ self energy
したがって逆は

>
> $$\begin{aligned} \Delta^{-1}_{\mu\nu}(Q)&=\big[Q^2+\Pi_T(Q)\big]P_{T\mu\nu}+\big[Q^2+\Pi_L(Q)\big]P_{L\mu\nu}+\frac1\xi Q^2E_{\mu\nu},\\ \Delta^{\mu\nu}(Q)&=\frac{P_T^{\mu\nu}}{Q^2+\Pi_T(Q)}+\frac{P_L^{\mu\nu}}{Q^2+\Pi_L(Q)}+\xi\frac{E^{\mu\nu}}{Q^2}. \end{aligned}$$
>

零温では Lorentz 不変性があり $\Pi=\Pi(Q^2)$ となるが、有限温度ではそうならない。

$O(e^2)$ の diagram は

![図 7](/posts/finite-temperature-qft-note-7/fig_7.png)

、**Feynman 則（Feynman Rule）により**

$$
\Pi^{\mu\nu}(Q)=e^2\frac TV\sum_K\operatorname{Tr}_D\big(\gamma^\mu S_0(K)\gamma^\nu S_0(K-Q)\big),
$$

$$
S_0(K)=(M-K\!\!\!/-\mu\gamma^0)^{-1}=\frac{M+(k_0+\mu)\gamma^0-\vec\gamma\cdot\vec k}{M^2+k^2-(k_0+\mu)^2}.
$$

**ここで次を考える**

![図 8](/posts/finite-temperature-qft-note-7/fig_8.png)

*図中の表記：的项 = 〜の項*

したがって

$$
p^{(N)}=\frac1{2N}(-1)^N\frac TV\sum_Q\big[\Delta_0^{\mu\nu}(Q)\Pi_{\nu\lambda}(Q)\Delta_0^{\lambda\sigma}(Q)\Pi_{\sigma\delta}(Q)\cdots\Delta_0^{\alpha\gamma}(Q)\Pi_{\gamma\mu}(Q)\big].
$$

**射影（Projection）の性質を用いると：**

$$
\begin{aligned}
\Delta_0^{\mu\nu}\Pi_{\nu\lambda}&=\frac1{Q^2}\big(P^{\mu\nu}+\underbrace{\xi E^{\mu\nu}\big)\big(\Pi_TP_{T\nu\lambda}+\Pi_LP_{L\nu\lambda}}_{\text{直交}}\big)
=\frac1{Q^2}\big(\Pi_TP_T^{\mu\nu}P_{T\nu\lambda}+\Pi_LP_L^{\mu\nu}P_{L\nu\lambda}\big)\\
&=\frac1{Q^2}\big(\Pi_TP_T{}^\mu{}_\lambda+\Pi_LP_L{}^\mu{}_\lambda\big).
\end{aligned}
$$

したがって

$$
\begin{aligned}
p^{(N)}&=\frac1{2N}(-1)^N\frac TV\sum_Q\frac{\overbrace{\Pi_T^NP_T{}^\mu{}_\mu+\Pi_L^NP_L{}^\mu{}_\mu}^{\text{射影演算子の積}}}{(Q^2)^N}
=\frac1{2N}(-1)^N\frac TV\sum_Q\frac{2\Pi_T^N+\Pi_L^N}{(Q^2)^N}.
\end{aligned}
$$

$N=2\to N=\infty$ の resummation：

>
> $$\begin{aligned} p_{\rm ring}&=-2\times\frac12\frac TV\sum_Q\Big[\ln\Big(1+\frac{\Pi_T(Q)}{Q^2}\Big)-\frac{\Pi_T(Q)}{Q^2}\Big] -1\times\frac12\frac TV\sum_Q\Big[\ln\Big(1+\frac{\Pi_L(Q)}{Q^2}\Big)-\frac{\Pi_L(Q)}{Q^2}\Big] \end{aligned}$$
>

**$\leftarrow$ $\xi$ によらない：ゲージ不変性（gauge invariance）。**

$$
\Pi^{\mu\nu}=\Pi_T(Q)\underbrace{P_T^{\mu\nu}}_A+\Pi_L(Q)\underbrace{P_L^{\mu\nu}}_B,
$$

$$
\begin{cases}\Pi^{00}(Q)=\Pi_L(Q)\Big(1-\dfrac{q_0^2}{Q^2}\Big)=-\dfrac{q^2}{Q^2}\Pi_L(Q),\\[6pt]
\Pi^\mu{}_\mu(Q)=\Pi_T(Q)P_T{}^\mu{}_\mu+\Pi_L(Q)P_L{}^\mu{}_\mu=2\Pi_T(Q)+\Pi_L(Q),\end{cases}
$$

$$
\hookrightarrow\ \Pi_L(Q)=-\frac{Q^2}{q^2}\Pi^{00}(Q),\qquad
\Pi_T(Q)=\frac12\Big[\Pi^\mu{}_\mu(Q)+\frac{Q^2}{q^2}\Pi^{00}(Q)\Big]=\frac12\Big[\frac{q_0^2}{q^2}\Pi^{00}(Q)-\Pi^{ii}(Q)\Big].
$$

$\Pi^{00}$、$\Pi^\mu{}_\mu$ は解析的に計算できる：

$$
\begin{aligned}
\Pi^{00}(Q)&=-2e^2\,\mathrm{Re}\int\frac{d^3k}{(2\pi)^3}\frac{n_F(k)}{E_k}\Big(1+\frac{4E_kq_0-4E_k^2-Q^2}{4kq}\ln\frac{R_+}{R_-}\Big),\\
\Pi^\mu{}_\mu(Q)&=-4e^2\,\mathrm{Re}\int\frac{d^3k}{(2\pi)^3}\frac{n_F(k)}{E_k}\Big(1-\frac{2M^2+Q^2}{4kq}\ln\frac{R_+}{R_-}\Big),\\
n_F(k)&=n_F(E_k-\mu)+n_F(E_k+\mu),\qquad R_\pm=Q^2-2q_0E_k\pm2kq .
\end{aligned}
$$

**$n=0$ に注目し、IR 発散を切り分ける（isolate）。**
$\Pi_T(0,\vec q)$、$\Pi_L(0,\vec q)$ を展開できる。$\Pi^{\mu\nu}(Q)=\Pi^{\mu\nu}(-Q)$ なので

$$
\Pi_{T,L}(0,\vec q)=\Pi_{T,L}(0,\vec0)+C^{(1)}_{T,L}|\vec q|+C^{(2)}_{T,L}|\vec q|^2+O(|\vec q|^3).
$$

次の一般的な和（generic sum）を考える：

$$
\begin{aligned}
R&=-\frac12\frac TV\sum_Q\Big[\ln\Big(1+\frac{\Pi(Q)}{Q^2}\Big)-\frac{\Pi(Q)}{Q^2}\Big]
=-\frac12T\sum_n\int\frac{d^3q}{(2\pi)^3}\Big[\ln\Big(1-\frac{\Pi(n,\vec q)}{\omega_n^2+\vec q^2}\Big)+\frac{\Pi(n,\vec q)}{\omega_n^2+\vec q^2}\Big].
\end{aligned}
$$

$F(\vec q)\equiv-\Pi(n=0,\vec q)$

$$
\begin{aligned}
R_{n=0}&=\underbrace{-\frac T2\int\frac{d^3q}{(2\pi)^3}\Big[\ln\Big(1+\frac{F(\vec0)}{q^2}\Big)-\frac{F(\vec0)}{q^2}\Big]}_{\text{(i)}}
+\underbrace{\frac T2\int\frac{d^3q}{(2\pi)^3}\Big[\ln\Big(\frac{1+F(\vec0)/q^2}{1+F(\vec q)/q^2}\Big)-\frac{F(\vec0)-F(\vec q)}{q^2}\Big]}_{\text{(ii)}},
\end{aligned}
$$

$F(\vec q)=F(\vec0)+C^{(1)}|\vec q|+C^{(2)}|\vec q|^2+O(|\vec q|^3)$。

1.  $F(\vec0)=0$ ならば、非解析的な寄与はない；

2.  $F(\vec0)\neq0$ だが $C^{(1)}=0$ ならば、(i) は発散し (ii) は収束する $\Rightarrow$ hot QED；

3.  $F(\vec0)\neq0$、$C^{(1)}\neq0$ ならば、(i)(ii) ともに非解析的（non-analytical）な寄与をもつ $\Rightarrow$ hot QCD。

次が成り立つ：

$$
\Pi_T(0,q\to0)=0,\qquad\lim_{q\to0}\Pi_L(0,\vec q)=-\frac{e^2}{\pi^2}\int_0^\infty\frac{dk}{E_k}(k^2+E_k^2)n_F(k)=-m_E^2 .
$$

したがって

>
> $$p_{\rm ring}=2R_T+R_L=R_L=-\frac T2\int\frac{d^3q}{(2\pi)^3}\Big[\ln\Big(1+\frac{m_E^2}{q^2}\Big)-\frac{m_E^2}{q^2}\Big]=\frac T{12\pi}m_E^3\ \propto e^3,$$
> 
> $$m_E^2=\frac{e^2}{\pi^2}\int_0^\infty\frac{dk}{E_k}(k^2+E_k^2)n_F(k).$$
>

超相対論的極限（ultra relativistic Limit） $\Rightarrow$

$$
m_E^2=\frac{e^2}{\pi^2}\int_0^\infty\frac{dk}k(k^2+k^2)n_F(k)=e^2\Big(\frac{T^2}3+\frac{\mu^2}{\pi^2}\Big),\qquad
\mu=0:\quad p_{\rm ring}=\frac{e^3}{36\sqrt3\pi}T^4 .
$$

非相対論的極限（non relativistic Limit） $\Rightarrow$

$$
m_E^2=\frac{2e^2}T\Big(\frac{MT}{2\pi}\Big)^{3/2}e^{(\mu-M)/T}.
$$

電気的遮蔽質量（electric screening mass）

$$
m_E^2=-\lim_{q\to0}\Pi^{00}(q_0=0,\vec q).
$$

QED で $m_E$ を定義すると、$m_E\sim$ 熱力学的状態方程式（thermodynamic equation of states）が得られる。

<strong>光子自己エネルギーの厳密な表式（Exact Expression for photon self-energy）</strong>は **Dyson–Schwinger 方程式**（Dyson–Schwinger Equation）を満たす：

$$
\Pi^{\mu\nu}(Q)=e^2\frac TV\sum_K\operatorname{Tr}_D\big[\gamma^\mu S(K)\Gamma^\nu(K,K-Q)S(K-Q)\big].
$$

![図 9](/posts/finite-temperature-qft-note-7/fig_9.png)

$$
\Gamma^\mu(\underbrace{K}_{\text{入射運動量}},\underbrace{K-Q}_{\text{出射運動量}}).
$$

$\Gamma^\mu$ の最低次：

![図 10](/posts/finite-temperature-qft-note-7/fig_10.png)

**$\Gamma^\mu(K,P)$、$S(Q)$ は厳密な vertex & propagator だが、両者の間にも関係があるはずである。**

自由な場合の関係（Free version Relation）：$S_0^{-1}(K)=M-K\!\!\!/-\mu\gamma^0$、**$\dfrac{\partial S_0^{-1}(K)}{\partial K_\mu}=-\gamma^\mu$ が成り立つ。**

厳密な結果（Exact result）に対しては：

$$
\frac{\partial S^{-1}(K)}{\partial K_\mu}=-\lim_{Q_\mu\to0}\Gamma^\mu(K,K-Q)\qquad\text{}(Q_{\nu\neq\mu}=0)\text{}
$$

$\downarrow$ **Ward 恒等式の微分形**

>
> $$\frac{\partial S^{-1}(K)}{\partial\mu}=\frac{\partial S^{-1}(K)}{\partial k_0}=-\Gamma^0(K,K).$$
>

$$
\Pi^{\mu\nu}(Q)=e^2\frac TV\sum_K\operatorname{Tr}_D\big[\gamma^\mu S(K)\Gamma^\nu(K,K-Q)S(K-Q)\big],
$$

$\downarrow$ 00 成分

$$
\begin{aligned}
m_E^2=-\lim_{\vec q\to0}\Pi^{00}(q_0=0,\vec q)&=-e^2\frac TV\sum_K\operatorname{Tr}_D\big[\gamma^0S(K)\Gamma^0(K,K)S(K)\big]\\
&=e^2\frac TV\sum_K\operatorname{Tr}_D\Big[\gamma^0S(K)\frac{\partial S^{-1}(K)}{\partial\mu}S(K)\Big]\\
&=-e^2\frac TV\sum_K\operatorname{Tr}_D\Big[\gamma^0S(K)S^{-1}(K)\frac{\partial S}{\partial\mu}\Big]\\
&=e^2\frac\partial{\partial\mu}\Big\{-\frac TV\sum_K\operatorname{Tr}_D\big[\gamma^0S(K)\big]\Big\}.
\end{aligned}
$$

**$\dfrac{\partial S^{-1}S}{\partial\mu}=0=\dfrac{\partial S^{-1}}{\partial\mu}S+S^{-1}\dfrac{\partial S}{\partial\mu}$。**

一方、厳密な Green 関数の関係式（exact Green function relation）

$$
n(T,\mu)=-\frac TV\sum_K\operatorname{Tr}_D\big[\gamma^0S(K)\big],
$$

より

>
> $$m_E^2=e^2\frac{\partial n(T,\mu)}{\partial\mu}=e^2\frac{\partial^2p(T,\mu)}{\partial\mu^2}.$$
>

したがって $m_E$ は状態方程式（eqn. of state）と直接関係している。

$p(T,\mu)$ から $m_E^2$ を求めることができる。**相互作用のない Fermi 気体（non-interacting Fermi gas）に対しては：**

$$
p_0=-2T\int\frac{d^3k}{(2\pi)^3}\Big[\ln\big(1+e^{-\beta(E_k-\mu)}\big)+\ln\big(1+e^{-\beta(E_k+\mu)}\big)\Big].
$$

$T\gg M$ のとき

$$
p_0=\frac{7\pi^2T^4}{180}+\frac{\mu^2T^2}6+\frac{\mu^4}{12\pi^2}.
$$

$O(e^2)$ の次数までで

$$
m_E^2=e^2\frac{\partial^2p_0(T,\mu)}{\partial\mu^2}=e^2\Big(\frac{T^2}3+\frac{\mu^2}{\pi^2}\Big).
$$

## QCD における Ring Diagram

QED と比べて、QCD の self-energy には随伴表現のカラー添字（adjoint color index）も導入する必要がある：

$$
\big[\Delta^{ab}_{\mu\nu}(Q)\big]^{-1}=\big[\Delta^{ab}_{0,\mu\nu}(Q)\big]^{-1}+\Pi^{ab}_{\mu\nu}(Q).
$$

**$\Delta^{ab}_{0,\mu\nu}$、$\Pi^{ab}_{\mu\nu}\propto\delta_{ab}$ なので $\Rightarrow$ カラー空間で対角 $\Rightarrow$ $\Delta^{ab}_{\mu\nu}$ もカラー空間で対角。**

$O(g^2)$ の loop 補正：

![図 11](/posts/finite-temperature-qft-note-7/fig_11.png)

*図中の表記：类似 = 同様*

gluon & ghost 場のため、新しい解析的な項 $O(g^4\ln g^2)$ が現れる。**非可換（Non-Abelian）**

quark を含まない loop（純ゲージ理論、$N_f=0$）を考える。同様に $N=2\to N=\infty$ の resummation を考える。
非可換性のため $\Rightarrow$ $T>0$ では横条件（transverse condition）が破れ、self-energy の一般的な分解（general decomposition）が必要になる。
しかし小さい $q_0,\vec q$ に対しては self-energy はやはり横とみなせる。そして IR 発散は $q_0=0$ & 小さい $\vec q$ で生じるので、以前の結果がそのまま使える：

$$
\begin{aligned}
p_{\rm ring}&=-\frac{N_g}2T\sum_n\int\frac{d^3q}{(2\pi)^3}\Big[\ln\Big(1+\frac{\Pi_L(Q)}{Q^2}\Big)-\frac{\Pi_L(Q)}{Q^2}\Big]\\
&\quad-N_gT\sum_n\int\frac{d^3q}{(2\pi)^3}\Big[\ln\Big(1+\frac{\Pi_T(Q)}{Q^2}\Big)-\frac{\Pi_T(Q)}{Q^2}\Big],\qquad\text{}N_g=N_c^2-1\text{}.
\end{aligned}
$$

$\downarrow$ $n=0$ の寄与だけを考える、$N_g=N_c^2-1$：

$$
\Pi_L(n=0,\vec q)=\Pi^{00}(n=0,\vec q),\qquad\Pi_T(n=0,\vec q)=\frac12\big[\Pi^\mu{}_\mu(n=0,\vec q)-\Pi^{00}(n=0,\vec q)\big].
$$

**gluon の self energy はかなり複雑なので、ここでは結果だけを示す：**

>
> $$\Pi_T(0,\vec0)=0,\qquad-\Pi_L(0,\vec q)=m_E^2-\underbrace{\frac14N_cg^2T|\vec q|}_{\text{{このとき線形項がある}}}+O(|\vec q|^2),\qquad m_E^2=\frac13g^2N_cT^2 .$$
>

$O(g^3)$ の寄与：

$$
p^{(1)}_{\rm ring}=-\frac{N_g}2T\int\frac{d^3q}{(2\pi)^3}\Big[\ln\Big(1+\frac{m_E^2}{q^2}\Big)-\frac{m_E^2}{q^2}\Big]
\quad\Uparrow\ \text{(i)},
$$

$$
R_{n=0}=\underbrace{-\frac T2\int\frac{d^3q}{(2\pi)^3}\Big[\ln\Big(1+\frac{F(\vec0)}{q^2}\Big)-\frac{F(\vec0)}{q^2}\Big]}_{\text{(i)}}
+\underbrace{\frac T2\int\frac{d^3q}{(2\pi)^3}\Big[\ln\Big(\frac{1+F(\vec0)/q^2}{1+F(\vec q)/q^2}\Big)-\frac{F(\vec0)-F(\vec q)}{q^2}\Big]}_{\text{(ii)：線形項 }\to\text{ 対数発散（logarithmically divergence）が存在}}.
$$

#### 危険な項（dangerous term）

$$
\begin{aligned}
&-\frac{N_g}2T\int\frac{d^3q}{(2\pi)^3}\Big[\ln\frac{1+F(q)/q^2}{1+F(0)/q^2}-\frac{F(q)-F(0)}{q^2}\Big]
\equiv\frac{N_gT}{4\pi^2}\frac23(I_1+I_2+I_3),\\
I_1&=\int_0^\infty dq\,\frac{F(q)}{q^2+F(q)}\big[F(q)-F(0)-qF'(q)\big],\\
I_2&=\int_0^\infty q^2dq\,\frac{F(0)\big[F(q)-F(0)\big]}{\big[q^2+F(q)\big]\big[q^2+F(0)\big]},\\
I_3&=\frac12\int_0^\infty q\,dq\,\frac{F(q)F'(q)}{q^2+F(q)}.
\end{aligned}
$$

$q<\Lambda$ に注目して展開する

$$
F(q)=F(0)+qF'(0)+\frac{q^2}2F''(0)+\cdots,\qquad F'(q)=F'(0)+qF''(0)+\cdots
$$

**$g$ に対する非解析的な依存性（non-analytical dependence）を探す：**

$$
\begin{aligned}
I_1&\simeq-\frac12\int_0^\Lambda q^2dq\,\frac{F(0)F''(0)}{q^2+F(0)}\qquad\text{（}\Lambda\to0\text{ で発散しない）}\quad F(q)\propto g^2\ \Rightarrow\ \text{regular powers of }g^2\text{},\\
I_2&\simeq\int_0^\Lambda q^3dq\,\frac{F(0)F'(0)}{\big[q^2+F(0)\big]^2}=\frac12F(0)F'(0)\int_0^{\Lambda^2}\frac{x\,dx}{(x+F(0))^2}\\
&=\frac12F(0)F'(0)\Big[\ln\frac{\Lambda^2+F(0)}{F(0)}-\frac{\Lambda^2}{\Lambda^2+F(0)}\Big]\ \Rightarrow\ \text{}-\frac12F(0)F'(0)\ln g^2\text{}\qquad\text{（}F(q)\propto g^2\text{）},\\
I_3&\simeq\frac12\int_0^\Lambda q\,dq\,\frac{F(0)F'(0)}{q^2+F(0)}=\frac14F(0)F'(0)\int_0^{\Lambda^2}\frac{dx}{x+F(0)}=\frac14F(0)F'(0)\ln\frac{\Lambda^2+F(0)}{F(0)}\\
&\Rightarrow\ \text{}-\frac14F(0)F'(0)\ln g^2\text{}.
\end{aligned}
$$

したがって

$$
p^{(2)}_{\rm ring}=-(\ln g^2)F(0)F'(0)\frac{N_c^2-1}{8\pi^2}T+O(g^4).
$$

**$F(0)=m_E^2=\frac13g^2N_cT^2$、$F'(0)=-\frac14N_cg^2T$ より**

>
> $$\Rightarrow\ p^{(2)}_{\rm ring}=g^4\ln g^2\,\frac{N_c^2(N_c^2-1)}{96\pi^2}T^4\qquad\text{{（第 2 の non-analytical な寄与）}}.$$
>

ここで $N_f$ フレーバーの質量ゼロ quark を導入する：

$$
m_E^2=g^2\Big(\frac{2N_c+N_f}6T^2+\sum_f\frac{\mu_f^2}{2\pi^2}\Big)
$$

>
> $$\Downarrow\quad \begin{cases} p^{(1)}_{\rm ring}=\dfrac{N_c^2-1}{12\pi}g^3T^4\Big(\dfrac{2N_c+N_f}6+\displaystyle\sum_f\frac{\mu_f^2}{2\pi^2T^2}\Big)^{3/2},\\[12pt] p^{(2)}_{\rm ring}=g^4\ln g^2\,\dfrac{N_c(N_c^2-1)}{32\pi^2}T^4\Big(\dfrac{2N_c+N_f}6+\displaystyle\sum_f\frac{\mu_f^2}{2\pi^2T^2}\Big). \end{cases}$$
>

## Resummation のまとめ　<span class="nodecor">Q：IR 発散</span>

摂動展開（Perturbative expansion）では次数ごとに **IR 発散が現れる**
$\downarrow$ 解決策
特定の diagram の系列和（serial sum）をとる。例えば one-loop diagram は **$\sim(g,T)$ or $\sim(e,T)$** の自己エネルギー補正を与えうる。これにより $m_E$ **(thermal mass)** が得られ、**IR 発散項**（一般に $\omega_n=0$ の項）が正則化される！

one-loop レベルで自己エネルギー $\Pi,\Sigma$ を求める必要があるが、**かなり込み入っている** $\Rightarrow$ （和をとり、$q<\Lambda$ 付近で展開し、積分する）
以下では近似法（Hard Thermal Loop）を紹介する。

## Hard Thermal Loop

QED、QCD の自己エネルギー $\Pi^{\mu\nu}$ と 2 点 GF $\Delta^{\mu\nu}$ の計算は<strong>（one loop でさえかなり込み入っている）</strong>が、高温/高密度の場合には近似ができる。

手順：

1.  **“soft” な外部エネルギー & 運動量**：$\underbrace{|q_0|}_{\text{{解析接続後}}},|\vec q|\sim O(eT)$ または $O(gT)$；

2.  loop の内部では、すべての松原振動数 $k_0=-i\omega_n$ について和をとる；

3.  “hard” な空間 loop 運動量 $|\vec k|\sim O(T)$ について積分し、$|q_0|/|\vec k|$ & $|\vec q|/|\vec k|$ について Taylor 展開する。

**例 1** hot QED/QCD における IR 発散の Resummation　 HTL 近似 $\Rightarrow$ ゲージボソンの自己エネルギー $\Pi^{\mu\nu}(Q)\to\Pi^{\mu\nu}_{\rm HTL}(Q)$。

**例 2** 2PI 形式（Cornwall–Jackiw–Tomboulis formalism）　 Dyson–Schwinger 方程式（2-loop 近似）

$$
S^{-1}=S_0^{-1}+\Pi,\qquad\Delta^{-1}=\Delta_0^{-1}+\Sigma .
$$

![図 12](/posts/finite-temperature-qft-note-7/fig_12.png)

高温では HTL を用いて $\Pi$ と $\Sigma$ を求めることで、Dyson–Schwinger 方程式を $g$ の最低次で解くことができる。
高密度 $\Rightarrow$ 同様の近似：Hard Dense Loop。

例：素励起を調べたい $\Rightarrow$ 実時間伝播関数（real-time propagators）を調べる（thermal propagator から解析接続によって得られる：$-i\omega_n\to\omega+i\epsilon$）
$\downarrow$ 低エネルギー/低周波数の励起を考えるなら、**HTL 近似**が使える。

以下では QED の photon self-energy を例として、HTL 近似を示す。

### QED の HTL

**自己エネルギーの形：**$\Pi_{\mu\nu}(Q)=e^2Q^2X_{\mu\nu}\Big(\dfrac{Q^2}{M^2}\Big)$；$T\gg M$ の高温では $\Pi_{\mu\nu}(Q)=e^2T^2Y_{\mu\nu}\Big(\dfrac QT\Big)$ となる。

主張：$Y_{\mu\nu}\sim O(1)$。

$$
\begin{aligned}
\Delta^{-1}_{\mu\nu}(Q)&=\Delta^{-1}_{0,\mu\nu}(Q)+\Pi_{\mu\nu}(Q)
=Q^2\Big(P_{\mu\nu}+\frac1\xi E_{\mu\nu}\Big)+e^2T^2Y_{\mu\nu}\Big(\frac QT\Big).
\end{aligned}
$$

1.  Hard momentum $Q\sim O(T)$ に対しては：$\Delta^{-1}_{0,\mu\nu}\sim O(T^2)$、$\Pi_{\mu\nu}\sim O(e^2T^2)$ なので、$\Pi$ の自己エネルギーの寄与は無視できる。

2.  Soft momentum $Q\sim O(eT)$ に対しては、$\Pi$ は無視できない。

**soft momentum の自己エネルギー計算 $\Pi(Q\sim O(eT))$ だけを考えればよい。**

## HTL 近似による光子自己エネルギー $\Pi_{\mu\nu}(Q)$

まず光子の自己エネルギーを補正しよう。

#### one-loop レベルの自己エネルギー

$$
\Pi^{\mu\nu}(Q)=e^2\frac TV\sum_K\operatorname{Tr}_D\big[\gamma^\mu S_0(K)\gamma^\nu S_0(K-Q)\big].
$$

<strong>thermal part を考える。</strong>高温条件 $T\gg M$ とする。

$\bigstar$：$\sum_K$ の主要な項は Hard momentum $\sim O(T)$ である。
**$n_F(k)\times d^3k\approx\frac1{e^{k/T}+1}\times k^2dk$ は $T$ 付近で極大をとるからである。**
そのためこの近似は Hard Thermal Loop と呼ばれる。

![図 13](/posts/finite-temperature-qft-note-7/fig_13.png)

**$K\sim O(T)$ の寄与に関心がある**。また高温 $T\gg M$ なので $M=0$ とおけて、

$$
\Pi_{\mu\nu}(Q)=e^2\frac TV\sum_K\operatorname{Tr}_D\big[\gamma_\mu K\!\!\!/\gamma_\nu(K\!\!\!/-Q\!\!\!/)\big]\frac1{K^2}\frac1{(K-Q)^2}.
$$

さらに**soft momentum $Q\sim O(eT)$ の Self Energy** の結果に関心があるので、$K\!\!\!/-Q\!\!\!/\simeq K\!\!\!/$ となり、

$$
\begin{aligned}
\operatorname{Tr}_D\big[\gamma_\mu K\!\!\!/\gamma_\nu(K\!\!\!/-Q\!\!\!/)\big]&\simeq\operatorname{Tr}_D\big[\gamma_\mu K\!\!\!/\gamma_\nu K\!\!\!/\big]=K^\alpha K^\beta\operatorname{Tr}_D\big[\gamma_\mu\gamma_\alpha\gamma_\nu\gamma_\beta\big]\\
&=4K^\alpha K^\beta\big(g_{\mu\alpha}g_{\nu\beta}-g_{\mu\nu}g_{\alpha\beta}+g_{\mu\beta}g_{\nu\alpha}\big)
=8K_\mu K_\nu-4K^2g_{\mu\nu}.
\end{aligned}
$$

元の式に代入すると

$$
\Pi_{\mu\nu}(Q)=e^2\frac TV\sum_K\operatorname{Tr}_D\big[\gamma_\mu K\!\!\!/\gamma_\nu(K\!\!\!/-Q\!\!\!/)\big]\frac1{K^2}\frac1{(K-Q)^2}
$$

$$
\simeq\underbrace{8e^2\frac TV\sum_K\frac{K_\mu K_\nu}{K^2(K-Q)^2}}_{\text{(I)}}\underbrace{-4e^2g_{\mu\nu}\frac TV\sum_K\frac1{(K-Q)^2}}_{\text{(II)}}.
$$

まず (II) を求める：

$$
\begin{aligned}
\frac TV\sum_K\frac1{(K-Q)^2}&\overset{K'=K-Q}{=}\frac TV\sum_{K'}\frac1{K'^2}=-\int\frac{d^3k}{(2\pi)^3}T\sum_n\frac1{\omega_n^2+k^2}\\
&=-\frac1{2\pi^2}\int_0^\infty dk\,k^2\frac1{2k}\tanh\frac k{2T}=\frac1{2\pi^2}\int_0^\infty dk\,k\Big[n_F(k)\underbrace{-\frac12}_{\text{{vacuum term}}}\Big]\\
&\xrightarrow{\text{くりこみ}}\frac1{2\pi^2}\int_0^\infty\frac{k\,dk}{e^{k/T}+1}=\frac{T^2}{2\pi^2}\int_0^\infty\frac{x\,dx}{e^x+1}=\frac{T^2}{24}.
\end{aligned}
$$

次に、添字ごとに (I) の Matsubara sum を求める<strong>（$K$ はフェルミオンの運動量なので Fermionic）</strong>：

$$
\begin{aligned}
\mu=\nu=0\text{：}&\quad T\sum_n\frac{k_0^2}{K^2(K-Q)^2}=T\sum_n\frac{K^2+k^2}{K^2(K-Q)^2}\\&\quad=T\sum_n\frac1{(K-Q)^2}+k^2T\sum_n\frac1{K^2(K-Q)^2},\\
\mu=0,\nu=i\text{：}&\quad T\sum_n\frac{k_0k_i}{K^2(K-Q)^2}=k_iT\sum_n\frac{-i\omega_n}{K^2(K-Q)^2},\qquad\text{$k_i=-k^i$，$\vec k=(k^1,k^2,k^3)$}\\
\mu=i,\nu=j\text{：}&\quad T\sum_n\frac{k_ik_j}{K^2(K-Q)^2}=k_ik_j\sum_n\frac1{K^2(K-Q)^2}.
\end{aligned}
$$

$\Downarrow$ まとめ：2 種類の Matsubara sum を求める

$$
\mathcal I_1=T\sum_n\frac1{K^2(K-Q)^2},\qquad\mathcal I_2=T\sum_n\frac{-i\omega_n}{K^2(K-Q)^2}.
$$

$$
\begin{aligned}
\frac1{K^2}&=\frac1{k_0-k}\,\frac1{k_0+k}=\frac1{2k}\Big(\frac1{k_0-k}-\frac1{k_0+k}\Big)=\frac1{2k}\sum_{\eta=\pm}\frac\eta{k_0-\eta k}
=-\sum_{\eta=\pm}\frac\eta{2k}S_0^\eta(K).
\end{aligned}
$$

混合表示（mixed representation）を用いると

$$
\begin{aligned}
\frac1{K^2}&=-\sum_{\eta=\pm}\frac\eta{2k}\int_0^\beta d\tau\,e^{-i\omega_n\tau}\bar S_0^\eta(\tau,\vec k)
=-\sum_{\eta=\pm}\frac\eta{2k}\int_0^\beta d\tau\,e^{-(i\omega_n+\eta k)\tau}\big[1-n_F(\eta k)\big],\\
\frac1{(K-Q)^2}&=-\sum_{\eta=\pm}\frac\eta{2|\vec k-\vec q|}\int_0^\beta d\tau\,e^{-(i\omega_n-i\nu_m)\tau}\bar S_0^\eta(\tau,\vec k-\vec q)\\
&=-\sum_{\eta=\pm}\frac\eta{2|\vec k-\vec q|}\int_0^\beta d\tau\,e^{-(i\omega_n-i\nu_m+\eta|\vec k-\vec q|)\tau}\times\big[1-n_F(\eta|\vec k-\vec q|)\big].
\end{aligned}
$$

**ここで $\omega_n$ はフェルミオンの松原振動数（fermionic Matsubara freq.）である。**

$$
\begin{aligned}
\mathcal I_1&=T\sum_n\sum_{\eta_1\eta_2}\frac{\eta_1\eta_2}{4k|\vec k-\vec q|}\int_0^\beta d\tau_1\int_0^\beta d\tau_2\,e^{-(i\omega_n+\eta_1k)\tau_1}e^{-(i\omega_n-i\nu_m+\eta_2|\vec k-\vec q|)\tau_2}\\
&\qquad\times\big[1-n_F(\eta_1k)\big]\big[1-n_F(\eta_2|\vec k-\vec q|)\big]
\end{aligned}
$$

**$T\displaystyle\sum_ne^{-i\omega_n(\tau_1+\tau_2)}=\sum_{s=-\infty}^{+\infty}(-1)^s\delta\Big(\tau_1+\tau_2-\frac sT\Big)=-\delta\Big(\tau_2+\tau_1-\frac1T\Big)$**

$$
=-\sum_{\eta_1\eta_2}\frac{\eta_1\eta_2}{4k|\vec k-\vec q|}\int_0^\beta d\tau\,\underbrace{e^{i\nu_m(1/T-\tau)}}_{\text{}e^{i\nu_m\frac1T}=1=e^{-q_0\frac1T}\text{}}e^{-(\eta_1k-\eta_2|\vec k-\vec q|)\tau}\times\big[1-n_F(\eta_1k)\big]n_F(\eta_2|\vec k-\vec q|).
$$

$\nu_m=2m\pi T$ はボソンの松原振動数（bosonic Matsubara frequency）である。積分を実行すると

$$
\int_0^\beta d\tau\,e^{(q_0-\eta_1k-\eta_2|k-q|)\tau}=\frac{e^{(\overset{\text{}1=\text{}}{q_0}-\eta_1k-\eta_2|k-q|)/T}-1}{q_0-\eta_1k-\eta_2|k-q|}
$$

>
> $$\Rightarrow\ \mathcal I_1=\sum_{\eta_1\eta_2}\frac{\eta_1\eta_2}{4k|k-q|}\,\frac{n_F(\eta_2|k-q|)-n_F(\eta_1k)}{q_0-\eta_1k-\eta_2|k-q|}.$$
>

$\eta_1,\eta_2$ についての和を展開する：

$$
\begin{aligned}
\mathcal I_1&=\frac1{4k|\mathbf k-\mathbf q|}\bigg[\frac{n_F(|\mathbf k-\mathbf q|)-n_F(k)}{q_0-k+|\mathbf k-\mathbf q|}+\frac{n_F(-|\mathbf k-\mathbf q|)-n_F(-k)}{q_0+k-|\mathbf k-\mathbf q|}\\
&\qquad-\frac{n_F(|\mathbf k-\mathbf q|)-n_F(-k)}{q_0+k+|\mathbf k-\mathbf q|}-\frac{n_F(-|\mathbf k-\mathbf q|)-n_F(k)}{q_0-k-|\mathbf k-\mathbf q|}\bigg]\\
&=\frac1{4k|\mathbf k-\mathbf q|}\bigg[\frac{n_F(|\mathbf k-\mathbf q|)-n_F(k)}{q_0-k+|\mathbf k-\mathbf q|}-\frac{n_F(|\mathbf k-\mathbf q|)-n_F(k)}{q_0+k-|\mathbf k-\mathbf q|}\\
&\qquad-\frac{n_F(|\mathbf k-\mathbf q|)+n_F(k)\underbrace{-1}_{(*)}}{q_0+k+|\mathbf k-\mathbf q|}+\frac{n_F(|\mathbf k-\mathbf q|)+n_F(k)\underbrace{-1}_{(*)}}{q_0-k-|\mathbf k-\mathbf q|}\bigg].
\end{aligned}
$$

$(*)$：発散する真空項（divergent vacuum term）であり、くりこみによって取り除かれる。

$q_0,q\sim O(eT)$、$k\sim O(T)$ を用いると：

$$
{}|\vec k-\vec q|=\sqrt{k^2+q^2-2\vec k\cdot\vec q}=k-\hat k\cdot\vec q+O\Big(\frac{q^2}k\Big)
\ \Rightarrow\ n_F(|\vec k-\vec q|)\simeq n_F(k)-\hat k\cdot\vec q\,\frac{dn_F(k)}{dk}.
$$

したがって

$$
\frac{n_F(|\vec k-\vec q|)-n_F(k)}{q_0\mp(k-|\vec k-\vec q|)}\simeq-\frac{dn_F(k)}{dk}\frac{\hat k\cdot\vec q}{q_0\mp\hat k\cdot\vec q},\qquad
\frac{n_F(|\vec k-\vec q|)+n_F(k)}{q_0\pm(k+|\vec k-\vec q|)}\simeq\pm\frac{n_F(k)}k,
$$

これより

>
> $$\mathcal I_1\simeq\frac1{4k^2}\Big[\frac{dn_F(k)}{dk}\Big(\frac{\hat k\cdot\vec q}{q_0+\hat k\cdot\vec q}-\frac{\hat k\cdot\vec q}{q_0-\hat k\cdot\vec q}\Big)-\frac{2n_F(k)}k\Big].$$
>

次に $\mathcal I_2$ を求める。$\partial_\tau e^{-i\omega_n\tau}=-i\omega_ne^{-i\omega_n\tau}$ より

$$
\begin{aligned}
\mathcal I_2&=T\sum_n\sum_{\eta_1\eta_2}\frac{\eta_1\eta_2}{4k|\vec k-\vec q|}\int_0^\beta d\tau_1\int_0^\beta d\tau_2\Big(\frac\partial{\partial\tau_1}e^{-i\omega_n\tau_1}\Big)e^{-\eta_1k\tau_1}e^{-(i\omega_n-i\nu_m+\eta_2|\vec k-\vec q|)\tau_2}\\
&\qquad\times\big[1-n_F(\eta_1k)\big]\big[1-n_F(\eta_2|\vec k-\vec q|)\big],
\end{aligned}
$$

$$
\int_0^\beta d\tau_1\Big(\frac\partial{\partial\tau_1}e^{-i\omega_n\tau_1}\Big)e^{-\eta_1k\tau_1}\overset{\text{部分積分}}{=}
\underbrace{-e^{-\eta_1k/T}-1}_{\text{(a)}}+\eta_1k\underbrace{\int_0^\beta d\tau_1\,e^{(-i\omega_n-\eta_1k)\tau_1}}_{\text{$\mathcal I_1$ と同様だが、$\eta_1$ が 1 つ余分}},
$$

<strong>(a)：$\displaystyle\sum_{\eta_1}\eta_1\big(-e^{-\eta_1k/T}-1\big)\big[1-n_F(\eta_1k)\big]=\sum_{\eta_1}\eta_1=0$。</strong>したがって

$$
\begin{aligned}
\mathcal I_2&=T\sum_n\sum_{\eta_1\eta_2}\frac{\eta_1^2\eta_2}{4k|\vec k-\vec q|}\int_0^\beta d\tau_1\int_0^\beta d\tau_2\,e^{-(i\omega_n+\eta_1k)\tau_1}e^{-(i\omega_n-i\nu_m+\eta_2|\vec k-\vec q|)\tau_2}\\
&\qquad\times\big[1-n_F(\eta_1k)\big]\big[1-n_F(\eta_2|\vec k-\vec q|)\big].
\end{aligned}
$$

同様にして

>
> $$\mathcal I_2\simeq-\frac1{4k}\frac{dn_F(k)}{dk}\Big(\frac{\hat k\cdot\vec q}{q_0+\hat k\cdot\vec q}+\frac{\hat k\cdot\vec q}{q_0-\hat k\cdot\vec q}\Big).$$
>

<strong>まとめ：</strong>Soft Momentum $Q\sim O(eT)$ の Self energy $\Pi_{\mu\nu}(Q)$ の表式に現れる Hard Momentum $K\sim O(T)$ についての和に注目し、そのオーダーの特徴を利用して $\Pi_{\mu\nu}$ を近似する。

#### 次に自己エネルギー $\Pi_{\mu\nu}$ を求める

$$
\Pi_{\mu\nu}(Q)\simeq8e^2\frac TV\sum_K\underbrace{\frac{K_\mu K_\nu}{K^2(K-Q)^2}}_{\text{{Matsubara sum 部分}}}-4e^2g_{\mu\nu}\underbrace{\frac TV\sum_K\frac1{(K-Q)^2}}_{\text{}=\frac{T^2}{24}\text{}},
$$

ここで Matsubara sum の部分は添字によって次のように分かれる

$$
\begin{aligned}
\mu=\nu=0\text{：}&\quad T\sum_n\frac{k_0^2}{K^2(K-Q)^2}=T\sum_n\frac{K^2+k^2}{K^2(K-Q)^2}\\&\quad=T\sum_n\frac1{(K-Q)^2}+k^2T\sum_n\frac1{K^2(K-Q)^2},\\
\mu=0,\nu=i\text{：}&\quad T\sum_n\frac{k_0k_i}{K^2(K-Q)^2}=k_iT\sum_n\frac{-i\omega_n}{K^2(K-Q)^2},\\
\mu=i,\nu=j\text{：}&\quad T\sum_n\frac{k_ik_j}{K^2(K-Q)^2}=k_ik_j\sum_n\frac1{K^2(K-Q)^2}.
\end{aligned}
$$

一方

$$
\begin{aligned}
\mathcal I_1&=T\sum_n\frac1{K^2(K-Q)^2}\simeq\frac1{4k^2}\Big[\frac{dn_F(k)}{dk}\Big(\frac{\hat k\cdot\vec q}{q_0+\hat k\cdot\vec q}-\frac{\hat k\cdot\vec q}{q_0-\hat k\cdot\vec q}\Big)-\frac{2n_F(k)}k\Big],\\
\mathcal I_2&=T\sum_n\frac{-i\omega_n}{K^2(K-Q)^2}\simeq-\frac1{4k}\frac{dn_F(k)}{dk}\Big(\frac{\hat k\cdot\vec q}{q_0+\hat k\cdot\vec q}+\frac{\hat k\cdot\vec q}{q_0-\hat k\cdot\vec q}\Big).
\end{aligned}
$$

#### 00 成分

$$
\Pi_{00}(Q)=-\frac{e^2T^2}6+2e^2\int\frac{d^3k}{(2\pi)^3}\Big[-\frac{2n_F(k)}k+\frac{dn_F(k)}{dk}\Big(\frac{\hat k\cdot\vec q}{q_0+\hat k\cdot\vec q}-\frac{\hat k\cdot\vec q}{q_0-\hat k\cdot\vec q}\Big)\Big]
$$

$\Downarrow$ 動径方向 & 角度方向の積分に分けられる

$$
\begin{aligned}
\text{Angular：}&\quad\int\frac{d\Omega}{4\pi}\Big(\frac{\hat k\cdot\vec q}{q_0+\hat k\cdot\vec q}-\frac{\hat k\cdot\vec q}{q_0-\hat k\cdot\vec q}\Big)
=\frac12\int_{-1}^1dx\Big(\frac x{x+q_0/q}+\frac x{x-q_0/q}\Big)=2-\frac{q_0}q\ln\frac{q_0+q}{q_0-q},\\
\text{Radial：}&\quad\int_0^\infty\frac{dk\,k^2}{2\pi^2}\frac{dn_F(k)}{dk}=-\int_0^\infty\frac{dk\,k^2}{2\pi^2}\frac{2n_F(k)}k=-\frac{T^2}{12}.
\end{aligned}
$$

$$
\begin{aligned}
\Rightarrow\ \Pi_{00}&=-\frac{e^2T^2}3\Big(1-\frac{q_0}{2q}\ln\frac{q_0+q}{q_0-q}\Big)
=-\frac{e^2T^2}3\Big(1-\frac{q_0}q\int\frac{d\Omega}{4\pi}\frac1{\cos\theta+q_0/q}\Big).
\end{aligned}
$$

#### 0i 成分

$$
\Pi_{0i}=-\hat q_i\frac{e^2T^2}3\frac{q_0}q\Big(1-\frac{q_0}{2q}\ln\frac{q_0+q}{q_0-q}\Big)
=-\frac{e^2T^2}3\frac{q_0}q\int\frac{d\Omega_k}{4\pi}\frac{\hat k_i}{\cos\theta+q_0/q},\qquad\cos\theta=\hat k\cdot\hat q.
$$

#### ij 成分

$$
\Pi_{ij}=\frac{e^2T^2}3\frac{q_0}q\int\frac{d\Omega_k}{4\pi}\frac{\hat k_i\hat k_j}{\cos\theta+q_0/q}.
$$

$\Downarrow$ まとめ：

>
> $$\Pi^{\rm HTL}_{\mu\nu}(Q)=m_E^2\Big(\frac{q_0}q\int\frac{d\Omega}{4\pi}\frac{\hat K_\mu\hat K_\nu}{\hat k\cdot\hat q+q_0/q}-g_{\mu0}g_{\nu0}\Big), \qquad \hat K_\mu=(1,\hat k),\quad\hat K^\mu=(1,-\hat k).$$
>
> **電気的遮蔽質量（electrical screening mass）**$m_E^2=\dfrac{e^2T^2}3$。
>

HTL Self Energy は**横条件**（transverse condition）を満たすことがわかる

$$
Q_\mu\Pi^{\mu\nu}_{\rm HTL}=0.
$$

------------------------------------------------------------------------

#### $\Pi_{\rm HTL}$ で electrical screening mass を再現する

$\Pi_{\rm HTL}$ も次のように分解できる（$\Pi^{\mu\nu}$ には独立な部分が 2 つしかない：$\Pi_T$、$\Pi_L$ または $\Pi^{00}$、$\Pi^\mu{}_\mu$）

$$
\Pi^{\mu\nu}(Q)=\Pi_T(Q)P_T^{\mu\nu}+\Pi_L(Q)P_L^{\mu\nu},
$$

$$
\begin{aligned}
\Pi_L(Q)&=-\frac{Q^2}{q^2}\Pi^{00}(Q),&
\Pi_T(Q)&=\frac12\Big[\Pi^\mu{}_\mu(Q)+\frac{Q^2}{q^2}\Pi^{00}(Q)\Big]
=\frac12\Big[\frac{q_0^2}{q^2}\Pi^{00}(Q)-\Pi^{ii}(Q)\Big].
\end{aligned}
$$

**$\Downarrow$ 以前に求めた $\Pi^{\mu\nu}$ の各成分と合わせると**

$$
\begin{aligned}
\Pi_L(Q)&=-\frac{m_E^2}2\frac{q_0}q\Big[\Big(1-\frac{q_0^2}{q^2}\Big)H\Big(\frac{q_0}q\Big)+\frac{q_0}q\Big],\\
\Pi_T(Q)&=-m_E^2\Big(1-\frac{q_0^2}{q^2}\Big)\Big[1-\frac{q_0}qH\Big(\frac{q_0}q\Big)\Big],\qquad
H(x)\equiv\frac12\ln\frac{x+1}{x-1}.
\end{aligned}
$$

確かめてみると

$$
\lim_{q\to0}\Pi_T(q_0=0,\vec q)=0,\qquad\lim_{q\to0}\underbrace{\Pi_L(q_0=0,\vec q)=-m_E^2}_{\text{{HTL が IR 発散の resummation に十分であることを示す}}}.
$$

## HTL 近似による電子の自己エネルギー $\Sigma$

**次に電子を補正しよう**（これまで電子の伝播関数は補正していなかった）

$$
S^{-1}(P)-S_0^{-1}(P)=\Sigma(P).
$$

One-loop レベルの補正：

![図 14](/posts/finite-temperature-qft-note-7/fig_14.png)

**$\Sigma(P)=e^2\dfrac TV\displaystyle\sum_K\Delta_0^{\mu\nu}(K)\gamma_\mu S_0(P-K)\gamma_\nu$ を得る。**

electron self-energy は一般にゲージ依存（gauge dependent）だが、HTL ではゲージ非依存（gauge-indep.）である。
Feynman ゲージ（$\xi=1$）をとると

$$
\Sigma(P)=-e^2\frac TV\sum_K\frac{\gamma_\mu(P\!\!\!/-K\!\!\!/)\gamma^\mu}{K^2(P-K)^2}.
$$

同様に、HTL では $P_\mu\sim O(eT)$、$K_\mu\sim O(T)$ であり、**$(P\!\!\!/-K\!\!\!/)\simeq-K\!\!\!/$、$\gamma_\mu K\!\!\!/\gamma^\mu=-2K\!\!\!/$**

$$
\Rightarrow\ \Sigma(P)=-2e^2\frac TV\sum_K\frac{K\!\!\!/}{K^2(P-K)^2}.
$$

同様に、一組の Matsubara sum を求める必要がある

$$
\mathcal I_3=T\sum_n\frac1{K^2(P-K)^2},\qquad\mathcal I_4=T\sum_n\frac{-i\omega_n}{K^2(P-K)^2}
$$

（$\mathcal I_1$、$\mathcal I_2$ とは異なり、ここでは $K$ が光子の運動量なので Bosonic Matsubara mode について和をとる）。 過程は同様で、次を得る

$$
\begin{aligned}
\mathcal I_3&\simeq\frac{n_B(k)+n_F(k)}{4k^2}\Big(\frac1{p_0-\hat k\cdot\vec p}-\frac1{p_0+\hat k\cdot\vec p}\Big),\\
\mathcal I_4&\simeq\frac{n_B(k)+n_F(k)}{4k}\Big(\frac1{p_0-\hat k\cdot\vec p}+\frac1{p_0+\hat k\cdot\vec p}\Big).
\end{aligned}
$$

Matsubara sum の後は $\int\frac{d^3k}{(2\pi)^3}$ の積分になり、同様に**動径 & 角度方向**に分ける：

$$
\int_0^\infty k\,dk\,n_B(k)=\frac{\pi^2T^2}6,\qquad\int_0^\infty k\,dk\,n_F(k)=\frac{\pi^2T^2}{12}.
$$

$\Sigma$ もやはり分解できる

$$
\begin{aligned}
\Sigma(p_0,\vec p)&=\gamma^0\Sigma_0(p_0,\vec p)-\vec\gamma\cdot\vec\Sigma(p_0,\vec p),\\
{\Sigma_0(p_0,\vec p)}&{{}=-2e^2\int_0^\infty\frac{dk\,k^2}{2\pi^2}\int\frac{d\Omega}{4\pi}\mathcal I_4,}\\
{\Sigma_i(p_0,\vec p)}&{{}=-2e^2\int_0^\infty\frac{dk\,k^2}{2\pi^2}\int\frac{d\Omega}{4\pi}k_i\mathcal I_3,}
\end{aligned}
$$

>
> $$\Rightarrow\ \Sigma(p_0,\vec p)=\frac{m_f^2}p\Big\{\gamma^0H\Big(\frac{p_0}p\Big)+\vec\gamma\cdot\hat p\Big[1-\frac{p_0}pH\Big(\frac{p_0}p\Big)\Big]\Big\},$$
>
> **フェルミオンの熱質量**（fermion thermal mass）：$m_f=\frac18e^2T^2$。
>

HTL 近似のもとでの $\Pi^{\mu\nu}(Q)$ と $\Sigma(Q)$ を用いると、hot QED plasma 中の素励起を計算できる。

------------------------------------------------------------------------

#### HTL に関する注意

1.  光円錐の近く（near the light cone）、すなわち $|q_0^2-q^2|\ll T^2$ の領域にも使える。

2.  HTL 近似は Ward 恒等式を満たす $\Rightarrow$ カレント保存を満たす。

3.  **後で見るように、HTL は Kinetic Equation から導出できる**。
    これは HTL が一種の準古典近似（quasi-classical approximation）であることを示している。

4.  ここでは hot QED の HTL だけを導いたが、hot QCD でも基本的に同様であり、
$m_E$、$m_f$ だけに修正が入る

$$
\begin{cases}
    m_E^2=\frac13g^2T^2\big(N_c+\frac{N_f}2\big),\\[2pt]
    m_f^2=\frac18g^2T^2\,\frac{N_c^2-1}{2N_c}.
    \end{cases}
$$

<!-- -->

1.  HTL 近似で得られた自己エネルギーを Propagator に入れ、それを基本の Propagator とすることで、HTL 有効理論（HTL Effective Theory）を構成できる。

2.  新しい有効摂動論（new effective perturbation theory）も構築できる

$$
\mathcal L_g=-\frac{m_E^2}2\operatorname{Tr}\Big[F_{\mu\alpha}\int\frac{d\Omega}{4\pi}\frac{\hat K^\alpha\hat K^\beta}{(\hat K\cdot D)^2}F_\beta{}^\mu\Big],\qquad
    F^{\mu\nu}\equiv F^{\mu\nu}_aT^a,\quad D^\mu\equiv\partial^\mu+igA^\mu.
$$

運動量空間における gluon の有効ラグランジアン：

$$
\mathcal L_g=-\frac12\sum_QA^a_\mu(Q)\frac{\Pi^{\mu\nu}_{\rm HTL}(Q)}{T^2}A^a_\nu(-Q).
$$

共変微分 $D^\mu$ がゲージ不変性を回復させ、そのため正しい有効 HTL 3-gluon & 4-gluon vertex を生成する。

quark についても

$$
\mathcal L_q=im_f^2\,\bar\psi\gamma^\mu\int\frac{d\Omega}{4\pi}\frac{\hat K_\mu}{\hat K\cdot D}\psi,\qquad
    \text{運動量空間}\quad\mathcal L_q=-\sum_P\bar\psi(P)\frac{\Sigma(P)}T\psi(-P).
$$

$D^\mu$ はここでもゲージ不変性と正しい有効 HTL quark-gluon vertex を回復させる。

3.  これらの有効ラグランジアン（effective Lagrangian）を用いて、変分的/最適化された摂動論（variational/optimized perturbation theory）を展開できる。

## 4.5　Kinetic Theory からの HTL

![図 15](/posts/finite-temperature-qft-note-7/fig_15.png)

*図中の表記：相同物理的不同表现 = 同じ物理の異なる現れ、与 = と、有紧密联系 = 密接な関係がある、从场论角度 = 場の理論の観点から、非平衡态输运性质 = 非平衡状態の輸送特性*

Hot QED のプラズマを考える

$$
f(\vec x,\vec k,t)\ \text{は phase space distribution}.
$$

**ボルツマン方程式**（Boltzmann Equation）：

$$
\underbrace{Df(\vec x,\vec k,t)}_{\text{{Diffusion}}}\equiv\frac{\partial f}{\partial t}+\vec v\cdot\frac{\partial f}{\partial\vec x}+\vec F\cdot\frac{\partial f}{\partial\vec k}=\underbrace{C[f]}_{\text{{Collision}}}.
$$

弱結合（weak coupling） $\Rightarrow$ 衝突は非常に弱い $\Rightarrow$ **$Df(\vec x,\vec k,t)=0$**

<strong>この例では $T\gg e^2/\bar r$（$\bar r\sim1/T$ は平均粒子間距離）であり、</strong>したがって運動エネルギー $\gg$ 相互作用エネルギーである。

平衡に近い状態を仮定する

$$
\begin{aligned}
f(\vec x,\vec k,t)&=\underbrace{f^{(0)}(\vec k)}_{\text{系は一様 \& 定常}}+f^{(1)}(\vec x,\vec k,t)\\
\Rightarrow\ \frac{\partial f^{(1)}}{\partial t}+\vec v\cdot\frac{\partial f^{(1)}}{\partial\vec x}&=-e\underbrace{(\vec E+\vec v\times\vec B)}_{\text{{弱い場}}}\cdot\frac\partial{\partial\vec k}\big[f^{(0)}(\vec k)+f^{(1)}(\vec x,\vec k,t)\big]\\
&\simeq-e(\vec E+\vec v\times\vec B)\cdot\frac\partial{\partial\vec k}f^{(0)}(\vec k).
\end{aligned}
$$

さらに回転対称性（等方性）により、磁場 $\vec B$ は $f^{(1)}$ に寄与しない。

------------------------------------------------------------------------

誘起電荷密度（induced charge density）

$$
\rho_{\rm ind}(\vec x,t)=e\underbrace{\int\frac{d^3\vec k}{(2\pi)^3}}_{\text{{空間分布のみを考慮}}}f^{(1)}(\vec x,\vec k,t),
$$

誘起電流密度（induced current density）

$$
\vec j_{\rm ind}(\vec x,t)=e\int\frac{d^3\vec k}{(2\pi)^3}\vec v\,f^{(1)}(\vec x,\vec k,t).
$$

4 元カレント（4-current）としてまとめられる

$$
j^\mu_{\rm ind}(\vec x,t)=e\int\frac{d^3k}{(2\pi)^3}v^\mu f^{(1)}(\vec x,\vec k,t),\qquad v^\mu=(1,\vec v).
$$

**カレント保存 $\partial_\mu j^\mu=0$ が成り立つ。なぜなら**

$$
\begin{aligned}
\partial_\mu j^\mu&=e\int\frac{d^3k}{(2\pi)^3}\Big(\frac\partial{\partial t}v^0f^{(1)}+\frac\partial{\partial\vec x}\cdot\vec vf^{(1)}\Big)
=e\int\frac{d^3k}{(2\pi)^3}\,\big[-e(\vec E+\vec v\times\vec B)\big]\cdot\frac\partial{\partial\vec k}f^{(1)}=0.
\end{aligned}
$$

------------------------------------------------------------------------

平衡状態の plasma は中性 $\Rightarrow$ $\rho_{\rm eq}=0$、$\vec j_{\rm eq}=\vec 0$。

ここで弱くゆっくり変化する外部 EM 場（weak & slow varying external EM field）を導入する
**source を次のように書く：**$j^\mu_{\rm cl}(\vec x,t)=(\rho_{\rm cl},\vec j_{\rm cl})$（current source）
**この source は $t=-\infty$ から断熱的に turn on されると仮定する**
Kinetic Theory を用いて plasma の応答を求めたい（LRT でも求められる）
$\Downarrow$ 後の計算では、全 EM 場は $j^\mu_{\rm cl}$、$j^\mu_{\rm ind}$ によって共に決まる（determine） $\to$ 修正されていない Maxwell 方程式（誘電体中のものではない）

$$
\begin{aligned}
\text{{Polarization を定義}}\quad&\frac{\partial\vec P}{\partial t}=\vec j_{\rm ind},\qquad\nabla\cdot\vec P=-\rho_{\rm ind},\\
\text{Displacement（電束密度）を定義}\quad&\vec D=\vec E+\vec P,\\
&\nabla\times\vec E=-\frac{\partial\vec B}{\partial t},\qquad\nabla\cdot\vec B=0,\\
&\nabla\times\vec B=\vec j_{\rm cl}+\frac{\partial\vec D}{\partial t},\qquad\nabla\cdot\vec D=\rho_{\rm cl}.
\end{aligned}
$$

#### Fourier 変換した Maxwell 方程式

$$
\begin{aligned}
E(\vec x,t)&=\int\frac{d^4Q}{(2\pi)^4}e^{-i(q_0t-\vec q\cdot\vec x)}\tilde E(q_0,\vec q),\\
B(\vec x,t)&=\int\frac{d^4Q}{(2\pi)^4}e^{-i(q_0t-\vec q\cdot\vec x)}\tilde B(q_0,\vec q),
\end{aligned}
$$

$$
\Downarrow\qquad
\begin{aligned}
&q\times\tilde E=q_0\tilde B, &&q\cdot\tilde B=0,\\
&q\times\tilde B=-i\tilde j_{\rm cl}-q_0\tilde D, &&q\cdot\tilde D=-i\tilde\rho_{\rm cl}.
\end{aligned}
$$

いま

$$
\left\{
\begin{aligned}
&\text{非平衡分布} &&\frac{\partial f^{(1)}}{\partial t}+\vec v\cdot\frac{\partial f^{(1)}}{\partial\vec x}=-e(\vec E+\vec v\times\vec B)\frac\partial{\partial\vec k}f^{(0)},\\
&\text{induced current/charge} &&j^\mu_{\rm ind}(\vec x,t)=e\int\frac{d^3\vec k}{(2\pi)^3}v^\mu f^{(1)}(\vec x,\vec k,t),\\
&\text{Maxwell Equation} &&\nabla\times\vec E=-\frac{\partial\vec B}{\partial t},\quad\nabla\cdot\vec B=0,\quad
\nabla\times\vec B=\vec j_{\rm cl}+\frac{\partial\vec D}{\partial t},\quad\nabla\cdot\vec D=\rho_{\rm cl},
\end{aligned}
\right.
$$

これらは閉じた方程式系をなす：**Vlasov equations**。与えられた外部ソース（$\vec j_{\rm cl}$、$\rho_{\rm cl}$）に対して自己無撞着に解くことができる。

------------------------------------------------------------------------

平衡状態の $f^{(0)}$ は等方的 $\Rightarrow$ $f^{(0)}(\vec k)=f^{(0)}(k)$、$k=|\vec k|$。
**次式より** $\displaystyle\frac{\partial f^{(1)}}{\partial t}+\vec v\cdot\frac{\partial f^{(1)}}{\partial\vec x}=-e(\vec E+\vec v\times\vec B)\cdot\underbrace{\frac\partial{\partial\vec k}f^{(0)}}_{\text{}=\frac{df^{(0)}}{dk}\hat k\text{}}$

$$
\Downarrow\qquad
f^{(1)}(\vec x,\vec k,t)=-e\frac{df^{(0)}}{dk}\int_{-\infty}^tdt'\,\hat k\cdot\vec E\big(\vec x-\vec v(t-t'),t'\big)e^{\eta t'},
$$

$\eta=0^+$ $\Rightarrow$ **外場は断熱的にスイッチオンされる**。

**次式より** $j^\mu_{\rm ind}(\vec x,t)=e\displaystyle\int\frac{d^3\vec k}{(2\pi)^3}v^\mu f^{(1)}(\vec x,\vec k,t)$、$\tau=t-t'$ とおくと：

$$
\begin{aligned}
\rho_{\rm ind}(\vec x,t)&=-e^2\int\frac{d^3\vec k}{(2\pi)^3}\frac{df^{(0)}}{dk}\int_0^\infty d\tau\,\hat k\cdot\vec E(\vec x-\vec v\tau,t-\tau)e^{-\eta\tau},\\
\vec j_{\rm ind}(\vec x,t)&=-e^2\int\frac{d^3\vec k}{(2\pi)^3}\frac{df^{(0)}}{dk}\vec v\int_0^\infty d\tau\,\hat k\cdot\vec E(\vec x-\vec v\tau,t-\tau)e^{-\eta\tau}.
\end{aligned}
$$

------------------------------------------------------------------------

超相対論的 plasma **$M=0$** を考える
Fourier 変換を行い、$\vec k$ 積分の角度部分 & 動径部分を分離（decouple）する

$$
\begin{aligned}
\tilde\rho_{\rm ind}(q_0,\vec q)&=-ie^2\int_0^\infty\frac{dk\,k^2}{2\pi^2}\frac{df^{(0)}}{dk}\int\frac{d\Omega}{4\pi}\frac{\hat k\cdot\tilde E(q_0,\vec q)}{q_0-\vec q\cdot\hat k+i\eta},\\
\tilde{\vec j}_{\rm ind}(q_0,\vec q)&=-ie^2\int_0^\infty\frac{dk\,k^2}{2\pi^2}\frac{df^{(0)}}{dk}\int\frac{d\Omega}{4\pi}\frac{\hat k\,\hat k\cdot\tilde E(q_0,\vec q)}{q_0-\vec q\cdot\hat k+i\eta}.
\end{aligned}
$$

**$f^{(0)}(k)$ が質量ゼロの Fermi 分布（massless Fermi distribution）であるとすると**

$$
\int_0^\infty\frac{dk\,k^2}{2\pi^2}\frac{df^{(0)}}{dk}=-\frac{T^2}{12}
$$

$$
\begin{aligned}
\Rightarrow\ \tilde\rho_{\rm ind}(q_0,\vec q)&=m_E^2\,i\int\frac{d\Omega}{4\pi}\frac{\hat k\cdot\tilde E(q_0,\vec q)}{q_0-\vec q\cdot\hat k+i\eta},\qquad m_E^2=\frac{e^2T^2}3,\\
\tilde{\vec j}_{\rm ind}(q_0,\vec q)&=m_E^2\,i\int\frac{d\Omega}{4\pi}\frac{\hat k\,\hat k\cdot\tilde E(q_0,\vec q)}{q_0-\vec q\cdot\hat k+i\eta}.
\end{aligned}
$$

（運動量空間）$\vec j_{\rm ind}$ は**誘電率テンソル**（permittivity tensor）で表せる

$$
\tilde D^l=\varepsilon_{lm}\tilde E^m=\tilde E^l+\underbrace{\tilde P^l}_{\sim}=\tilde E^l+\underbrace{\frac i{q_0}\tilde j^l_{\rm ind}}_{\sim},
$$

$\vec j_{\rm ind}=\frac{\partial\vec P}{\partial t}$ なので、$\tilde{\vec P}=\frac i{q_0}\tilde{\vec j}_{\rm ind}$。

$$
\tilde D^l=\varepsilon_{lm}\tilde E^m=\tilde E^l+\tilde P^l=\tilde E^l+\frac i{q_0}\tilde j^l_{\rm ind},\qquad
\tilde j^l_{\rm ind}(q_0,\vec q)=m_E^2\,i\int\frac{d\Omega}{4\pi}\frac{\hat k^l\hat k^m}{q_0-\vec q\cdot\hat k+i\eta}\tilde E^m,
$$

$$
\begin{aligned}
\text{したがって}\quad\varepsilon_{lm}&=\delta_{lm}+\frac i{q_0}m_E^2\,i\int\frac{d\Omega}{4\pi}\frac{\hat k^l\hat k^m}{q_0-\vec q\cdot\hat k+i\eta}\\
&=\delta_{lm}-\frac{m_E^2}{q_0}\int\frac{d\Omega}{4\pi}\frac{\hat k_l\hat k_m}{q_0-\vec q\cdot\hat k+i\eta}\qquad\text{{誘電率テンソルの表式が得られる}}
\end{aligned}
$$

------------------------------------------------------------------------

$\varepsilon_{lm}$ は横（transverse、横場）& 縦（longitudinal、縦場）に分解できる

$$
\varepsilon_{lm}=(\delta_{lm}-\hat q_l\hat q_m)\varepsilon_T+\hat q_l\hat q_m\varepsilon_L,
$$

$$
\begin{aligned}
{\varepsilon_T}&{{}=1-\frac{m_E^2}{2q_0^2}\Big[x^2+\frac{x(1-x^2)}2\ln\frac{x+1}{x-1}\Big],}\qquad x=q_0/q,\\
{\varepsilon_L}&{{}=1-\frac{m_E^2}{q^2}\Big[\frac x2\ln\frac{x+1}{x-1}-1\Big].}
\end{aligned}
$$

------------------------------------------------------------------------

HTL の自己エネルギーの結果と比べると

$$
\Pi^{\mu\nu}(Q)=\Pi_T(Q)P_T^{\mu\nu}+\Pi_L(Q)P_L^{\mu\nu},
$$

$$
\left\{
\begin{aligned}
\Pi_T(Q)&=-\frac{m_E^2}2\Big[x^2+\frac{x(1-x^2)}2\ln\frac{x+1}{x-1}\Big],\\
\Pi_L(Q)&=-m_E^2(1-x^2)\Big(1-\frac x2\ln\frac{x+1}{x-1}\Big),
\end{aligned}\right.
$$

次が成り立つ：$\displaystyle\varepsilon_L=1+\frac{\Pi_L(Q)}{Q^2},\qquad\varepsilon_T=1+\frac{\Pi_T(Q)}{Q^2}.$

より簡潔な形に書ける

$$
\tilde j^\mu_{\rm ind}(q_0,\vec q)=m_E^2\,i\int\frac{d\Omega}{4\pi}v^\mu\frac{\hat k\cdot\tilde E(q_0,\vec q)}{q_0-\vec q\cdot\hat k+i\eta}.
$$

LRT により

$$
j^\mu_{\rm ind}(x)=\int d^4y\,\Pi^{\mu\nu}_{\underset{\text{{retarded GF}}}{R}}(x-y)A_\nu(y)
\quad\Downarrow\quad
\tilde j^\mu_{\rm ind}(q_0,\vec q)=\Pi_R^{\mu\nu}(x-y)\tilde A_\nu(q_0,\vec q).
$$

さらに次の関係

$$
\vec E=-\frac{\partial\vec A}{\partial t}-\nabla A_0,\qquad\tilde E=iq_0\tilde A-i\vec q\tilde A_0,
$$

より

$$
\tilde j^\mu_{\rm ind}(q_0,\vec q)=m_E^2\,i\int\frac{d\Omega}{4\pi}v^\mu\frac{\hat k\cdot\tilde E(q_0,\vec q)}{q_0-\vec q\cdot\hat k+i\eta}
=m_E^2\int\frac{d\Omega}{4\pi}v^\mu\frac{\hat k\cdot\hat q\,\tilde A_0-x\,\hat k\cdot\tilde A}{x+i\eta-\hat k\cdot\hat q}.
$$

ここから $\Pi_R^{\mu\nu}$ を読み取ることができ、HTL の結果と一致する。

## 参考文献

1.  何联毅（Lianyi He）. Finite Temperature Field Theory（课程录像）. 清华大学; bilibili BV12b4y1t7Sg.
