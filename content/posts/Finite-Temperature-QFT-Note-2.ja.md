---
title: "😓有限温度場の量子論ノート(2)｜虚時間経路積分-中性スカラー場"
date: 2022-01-18T22:04:47+08:00
draft: false
math: true
tags: ["Finite-Temperature Field Theory", "Quantum Field Theory", "Path Integral", "Handwritten Notes"]
categories: ["Physics Notes"]
---

今週も追っかけ視聴の記録——FTFT！  (๑•̀ㅂ•́) ✧

<!--more-->

今回の内容は、何联毅（Lianyi He）先生のオンライン講義の第3・4・5回分である。

[Finite Temperature Field Theory L03_ビリビリ_bilibili](https://www.bilibili.com/video/BV11Y411x7KW)

前回は、正準演算子形式（canonical operator formalism）と虚時間経路積分形式（imaginary-time path integral formalism）という二つの異なる方法で単一調和振動子（single harmonic oscillator, SHO）の分配関数を計算した。今回はそれを踏まえて、二つの方法で中性スカラー場（neutral scalar field）の分配関数を計算する。主な内容は次のとおりである：

+ 場の経路積分への一般化

+ 次元の問題と、経路積分の時空格子による扱い方

+ 共役場（conjugate field）、すなわち $\pi$ 場の経路積分への周期境界条件の導入と、その物理的意味

+ 無次元化した後の経路積分の計算：積分変数の変換、松原和（Matsubara sum）、発散項（divergent terms）の処理

+ Remarks：一見複雑な経路積分形式、一見不要な$\pi$ 場の経路積分

最後に少し予告を。これまでに学んだ SHO と中性スカラー場の分配関数には、どちらにも保存荷という量が現れなかった。次回は複素スカラー場（complex scalar field）を扱い、そこでこの物理量に出会うことになる。つづく～

以下がノートである。有識者の皆さま、ぜひご指摘・ご教示をお願いします、連れてってください (*/ω＼*)

**手書き原稿（PDF）：**[ftqft_02_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/ftqft_02/ftqft_02_handwritten.pdf)

**LaTeX 組版版（PDF）：**[ftqft_02_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/ftqft_02/ftqft_02_latex.pdf)

> 原文は知乎（中国語）に掲載：<https://zhuanlan.zhihu.com/p/459145961>

---

## 場の虚時間経路積分（Imaginary-Time Path Integral）

次の変換を行う：(i) $\phi_i=\phi_f=\phi_0$；(ii) $t_f-t_i=-i\beta$。すると $[t_i,t_f]$ は虚時間 $[0,\beta]$ になる。 したがって分配関数は虚時間経路積分によって得られ、対応して

$$
\hat U(t_f,t_i)=e^{-i\hat H(t_f-t_i)}\ \longrightarrow\ e^{-\beta\hat K},
$$

$\hat U$：時間発展演算子；$e^{-\beta\hat K}$：Gibbs 演算子（Gibbs Operator）。

同様にして分配関数（Partition Function）を計算する（いくつかの区間に分割し、$N\Delta\tau=\beta$）：

$$
\begin{aligned}
\mathcal Z&=\int\prod_{\vec x\in V}d\phi_0(\vec x)\,\langle\phi_0|e^{-\beta\hat H}|\phi_0\rangle\\
&=\int\prod_{\vec x\in V}d\phi_0(\vec x)\,\langle\phi_0|e^{-\Delta\tau\hat H}\cdots e^{-\Delta\tau\hat H}|\phi_0\rangle .
\end{aligned}
$$

間に次を挿入する

$$
\int\prod_{\vec x\in V}d\phi_i(\vec x)\,|\phi_i\rangle\langle\phi_i|=\hat 1,\qquad
\int\prod_{\vec x\in V}\frac{d\pi_i(\vec x)}{2\pi}\,|\pi_i\rangle\langle\pi_i|=\hat 1 .
$$

したがって

$$
\begin{aligned}
\langle\phi_0|e^{-\beta\hat H}|\phi_0\rangle
&=\int\Big[\prod_{i=1}^{N}\prod_{\vec x\in V}\frac{d\pi_i(\vec x)\,d\phi_i(\vec x)}{2\pi}\Big]\langle\phi_0|\phi_N\rangle\\
&\qquad\times\langle\phi_N|e^{-\Delta\tau\hat H}|\pi_N\rangle\langle\pi_N|\phi_{N-1}\rangle\cdots\langle\phi_1|e^{-\Delta\tau\hat H}|\pi_1\rangle\langle\pi_1|\phi_0\rangle ,
\end{aligned}
$$

$$
\begin{aligned}
\langle\phi_j|e^{-\Delta\tau\hat H}|\pi_j\rangle\langle\pi_j|\phi_{j-1}\rangle
&=\langle\phi_j|e^{-\Delta\tau H(\phi_j,\pi_j,\nabla\phi_j)+O(\Delta\tau^2)}|\pi_j\rangle\,e^{-i\int_V d\vec x\,\pi_j(\vec x)\phi_{j-1}(\vec x)}\\
&=\exp\Big\{\Delta\tau\int_V d\vec x\Big[i\pi_j\frac{\phi_j-\phi_{j-1}}{\Delta\tau}-\mathcal H(\phi_j,\pi_j,\nabla\phi_j)+O(\Delta\tau)\Big]\Big\}.
\end{aligned}
$$

よって

$$
\begin{aligned}
\mathcal Z=\lim_{N\to\infty}&\int\Big[\prod_{i=1}^{N}\prod_{\vec x\in V}\frac{d\pi_i(\vec x)}{2\pi}\Big]\Big[\prod_{i=0}^{N}\prod_{\vec x\in V}d\phi_i(\vec x)\Big]\delta[\phi_0-\phi_N]\\
&\times\exp\Big\{\sum_{j=1}^{N}\Delta\tau\int_V d\vec x\Big[i\pi_j\frac{\phi_j-\phi_{j-1}}{\Delta\tau}-\mathcal H(\phi_j,\pi_j,\nabla\phi_j)\Big]\Big\},
\end{aligned}
$$

ここで $\dfrac{\phi_j-\phi_{j-1}}{\Delta\tau}\to\partial_\tau\phi(\vec x,\tau)$ である。ここにも PBC（周期境界条件）$\phi(\vec x,\beta)=\phi(\vec x,0)$ が課されている。

連続極限（continuum limit）：

> **【場の虚時間経路積分】**
> 
> $$\begin{aligned} \mathcal Z&=\int\mathcal D\phi(\vec x,\tau)\,\mathcal D\pi(\vec x,\tau)\;\delta[\phi_0-\phi_N]\\ &=\mathcal R\int\mathcal D\pi(\vec x,\tau)\int_{\text{periodic}}\mathcal D\phi(\vec x,\tau)\; \exp\Big\{\int_0^\beta d\tau\int_V d\vec x\,\big[\pi(\vec x,\tau)\,i\partial_\tau\phi(\vec x,\tau)-\mathcal H(\phi,\pi,\nabla\phi)\big]\Big\} \end{aligned}$$
>
> $\mathcal R$ は規格化係数（normalization coefficient）である。
>

$\int\mathcal D\phi$：すべての $\phi(\vec x,\tau)$ の経路（束、bundle）について和をとる；$\int\mathcal D\pi$：すべての $\pi(\vec x,\tau)$ の経路（束）について和をとる；指数の中身は虚時間積分である。 **$\int_V d\vec x$：各「添字」$\vec x$ における位相を足し合わせる $\to$ 振幅を掛け合わせる。**

単一調和振動子を一般化したものが調和スカラー場（Harmonic scalar field）であり、そのラグランジアン密度（Lagrangian density）は

$$
\mathcal L_0=\frac12\partial_\mu\phi\,\partial^\mu\phi-\frac12m^2\phi^2 .
$$

## 次元の問題

虚時間形式（imaginary-time formalism）：$t\to-i\tau$。作用 $S=\int_0^\beta d\tau\int_V d^3\vec x\,\mathcal L_0\ \to$ 無次元：

$$
[\tau]=[\vec x]=\mathrm{MeV}^{-1},\quad [\mathcal L_0]=\mathrm{MeV}^4,\quad [m]=[\partial_\mu]=\mathrm{MeV},
$$

$$
[\phi(\vec x,\tau)]=\mathrm{MeV},\quad [\pi]=[\partial\mathcal L_0/\partial\dot\phi]=\mathrm{MeV}^2 .
$$

## 規格化係数 $\mathcal R$ の決定

時空（spacetime）を離散化して扱う：

$$
\frac VT=\frac{L^3}{T}=(Ma)^3N\varepsilon ,
$$

$L$ を $M$ 等分し、虚時間 $[0,\beta]$ を $N$ 等分する。

![図 1](/posts/finite-temperature-qft-note-2/fig_1.png)

したがって一つの格子点（grid point）は一つの4元ベクトルで表せる：

$$
(\vec x,\tau)=(\vec n a,\ j\varepsilon),\qquad j=0,1,2,\dots,N,\qquad \vec n=(n_x,n_y,n_z),\quad n_i=0,1,2,\dots,M .
$$

このとき連続関数は格子点 $(\vec n,j)$ 上で定義されたものになる（格子離散化）：

$$
\begin{aligned}
\mathcal Z&=\mathcal R\int\mathcal D\pi(\vec x,\tau)\int_{\text{periodic}}\mathcal D\phi(\vec x,\tau)\,
\exp\Big\{\int_0^\beta d\tau\int_V d\vec x\,\big[\pi(\vec x,\tau)\,i\partial_\tau\phi(\vec x,\tau)-\mathcal H(\phi,\pi,\nabla\phi)\big]\Big\}\\
&=\mathcal R\int\Big[\prod_{j=1}^{N}\prod_{\vec n}\frac{d\pi_{j,\vec n}}{2\pi}\Big]\Big[\prod_{j=0}^{N}\prod_{\vec n}d\phi_{j,\vec n}\Big]
\delta^{(M^3)}(\phi_{0,\vec n}-\phi_{N,\vec n})\\
&\qquad\times\exp\Big\{\sum_{l=1}^{N}\varepsilon\sum_{\vec n}a^3\Big[i\pi_{l,\vec n}\frac{\phi_{l,\vec n}-\phi_{l-1,\vec n}}{\varepsilon}-\mathcal H_{l,\vec n}\Big]\Big\}.
\end{aligned}
$$

自由な中性スカラー場（free neutral scalar field）に対しては：

$$
\mathcal H=\pi\dot\phi-\mathcal L_0=\frac12\pi^2+\frac12(\nabla\phi)^2+\frac{m^2}{2}\phi^2 ,
$$

対応する離散化版は

$$
\mathcal H_{l,\vec n}=\frac12\pi_{l,\vec n}^2+\frac12\sum_{i=x,y,z}\Big(\frac{\phi_{l,\vec n}-\phi_{l,\vec n-\vec e_i}}{a}\Big)^2+\frac{m^2}{2}\phi_{l,\vec n}^2 .
$$

$\pi_{l,\vec n}$ についての Gaussian 積分では、変数変換 $\pi'_{l,\vec n}=\pi_{l,\vec n}-i\dfrac{\phi_{l,\vec n}-\phi_{l-1,\vec n}}{\varepsilon}$（平方完成）を行うと、次を得る

$$
\begin{aligned}
\mathcal Z_0=\mathcal R&\int\Big[\prod_{j=1}^{N}\prod_{\vec n}\frac{d\pi'_{j,\vec n}}{2\pi}\Big]\exp\Big(-\frac{\varepsilon a^3}{2}\sum_{l=1}^{N}\sum_{\vec n}\pi'^2_{l,\vec n}\Big)\\
&\times\int\Big[\prod_{j=0}^{N}\prod_{\vec n}d\phi_{j,\vec n}\Big]\delta^{(M^3)}(\phi_{0,\vec n}-\phi_{N,\vec n})\exp\Big\{-\frac12\sum_{l=1}^{N}\sum_{\vec n}W_{l,\vec n}\Big\},
\end{aligned}
$$

ここで残りの項は

$$
W_{l,\vec n}=\frac{a^3}{\varepsilon}(\phi_{l,\vec n}-\phi_{l-1,\vec n})^2+\varepsilon a\sum_{i=x,y,z}(\phi_{l,\vec n}-\phi_{l,\vec n-\vec e_i})^2+\varepsilon a^3m^2\phi_{l,\vec n}^2 .
$$

$\pi'$ 部分の積分は Gaussian 積分であり、結果は $(2\pi\varepsilon a^3)^{-NM^3/2}$ である。

規格化因子 $\mathcal R$ を2つの部分に分ける：$\mathcal R=\mathcal R_\pi\mathcal R_\phi$。 $\mathcal R_\pi=(2\pi\varepsilon a^3)^{NM^3/2}$ とおく（格子の分割を細かくするほど $\mathcal R$ が急速に発散することがわかる）。 積分変数 $\pi''_{l,\vec n}=(2\pi\varepsilon a^3)^{1/2}\pi'_{l,\vec n}$ を定義すれば $\mathcal R_\pi$ を吸収できる。

残りの部分（$j$：時間点、$\vec n$：空間点）：

$$
\mathcal Z_0=\mathcal R_\phi\int\Big[\prod_{j=0}^{N}\prod_{\vec n}d\phi_{j,\vec n}\Big]\delta^{(M^3)}(\phi_{0,\vec n}-\phi_{N,\vec n})\exp\Big\{-\frac12\sum_{l=1}^{N}\sum_{\vec n}W_{l,\vec n}\Big\}.
$$

$\phi$ 場については $[\phi]=\mathrm{MeV}$ であり、$a$、$\varepsilon$ でその次元を補う方法はいくつもある：$[\sqrt{a\varepsilon}]=[\sqrt{a^3/\varepsilon}]=\mathrm{MeV}^{-1}$。

$\phi$ の係数を調整して積分変数を変換し、$W$ の第1項の係数が 1 になるようにする：$\phi'_{j,\vec n}=\sqrt{\dfrac{a^3}{\varepsilon}}\,\phi_{j,\vec n}$ と定義する。 このとき $\mathcal R_\phi$ は体積 $V$ のみに依存し、温度 $T$ には依存しない：このとき $\ln\mathcal Z=\ln\mathcal R_\phi+\cdots$ であり、**$\ln\mathcal R_\phi$ は $T$ と無関係である**。

$$
\mathcal Z_0=\mathcal R_\phi\Big(\frac{a^3}{\varepsilon}\Big)^{-NM^3/2}\int\Big[\prod_{j=0}^{N}\prod_{\vec n}d\phi'_{j,\vec n}\Big]\delta^{(M^3)}(\phi'_{0,\vec n}-\phi'_{N,\vec n})\exp\Big\{-\frac12\sum_{l=1}^{N}\sum_{\vec n}W_{l,\vec n}\Big\},
$$

**変数変換により $(a^3/\varepsilon)^{-(N+1)M^3/2}$ が現れる**；$\delta$ 関数の引数を変えるときに $(a^3/\varepsilon)^{M^3/2}$ が現れ、**無次元の $\delta$ 関数が得られる**。

$$
W_{l,\vec n}=(\phi'_{l,\vec n}-\phi'_{l-1,\vec n})^2+\sum_{i=x,y,z}\Big(\frac\varepsilon a\Big)^2(\phi'_{l,\vec n}-\phi'_{l,\vec n-\vec e_i})^2+\varepsilon^2m^2\phi'^2_{l,\vec n}.
$$

したがって

$$
\mathcal R_\pi=(2\pi\varepsilon a^3)^{NM^3/2},\qquad \mathcal R_\phi=\Big(\frac{a^3}{2\pi\varepsilon}\Big)^{NM^3/2}
$$

（ここでは $(a^3/\varepsilon)^{NM^3/2}$ ではなく、$(2\pi)^{-NM^3/2}$ を加えてある。これは便宜のためである）、

> **【規格化係数】**
> 
> $$\mathcal R=\mathcal R_\pi\mathcal R_\phi=(a^3)^{NM^3}=\Big(\frac{L^3}{M^3}\Big)^{NM^3}=V^{NM^3}M^{-3NM^3},$$
>
> **温度に依存しないことが確定する**；$M^{-3NM^3}$ は熱力学的に無関係（thermodynamically irrelevant）である：空間を何個に切り分けるかだけで決まるので、無視できる。 $NM^3$ は格子点の総数（total grid point number）である。$F=\lim_{N,M\to\infty}NM^3$ と定義すれば、$\mathcal R\propto V^F$ と書ける。
>

自由場の虚時間経路積分（Imaginary-time path integral）は計算が難しいことがわかるが、相互作用がある場合には役に立つ。残る自由場の部分は、経路積分でも正準量子化の形式でも計算できる。

## $\pi$ 場の積分

$\pi$ 場（正準共役場、canonically conjugated field）には PBC の制約がない。$\pi$ 場の積分の復習：

$$
\int\Big[\prod_{j=1}^{N}\prod_{\vec n}\frac{d\pi_{j,\vec n}}{2\pi}\Big](\cdots)\qquad\text{は }j=1\text{ から始まる}.
$$

次の恒等式を挿入できる：

$$
1=\int\Big[\prod_{\vec n}d\pi_{0,\vec n}\Big]\delta^{(M^3)}(\pi_{0,\vec n}-\pi_{N,\vec n}),
$$

**もともと $\pi(\tau=0)$ には制約がない**；$\pi(\tau=0)$ の場を $\pi(\tau=\beta)$ の場と同じに選ぶことで、$\pi$ 場にも PBC を導入する。したがって

$$
\int\Big[\prod_{j=1}^{N}\prod_{\vec n}\frac{d\pi_{j,\vec n}}{2\pi}\Big]
=(2\pi)^{M^3}\int\Big[\prod_{j=0}^{N}\prod_{\vec n}\frac{d\pi_{j,\vec n}}{2\pi}\Big]\delta^{(M^3)}(\pi_{0,\vec n}-\pi_{N,\vec n})
\equiv\int_{\text{periodic}}\mathcal D[\pi(\vec x,\tau)],
$$

$(2\pi)^{M^3}$：熱力学的に無関係。これで $\mathcal Z$ の虚時間経路積分の形を書き直せる：

> **【虚時間経路積分（$\phi$、$\pi$ ともに周期場）】**
> 
> $$\mathcal Z=\mathcal R\int_{\text{PBC}}\mathcal D[\phi(\vec x,\tau)]\int_{\text{PBC}}\mathcal D[\pi(\vec x,\tau)]\times \exp\Big\{\int_0^\beta d\tau\int_V d\vec x\,\big[i\pi\partial_\tau\phi-\mathcal H\big]\Big\}$$
>
> PBC：$\phi(\vec x,\tau=0)=\phi(\vec x,\tau=\beta)$ を満たすすべての周期場；$\pi(\vec x,\tau=0)=\pi(\vec x,\tau=\beta)$ を満たすすべての周期場。
>

**なぜ $\pi$ 場に PBC を課すのか？** 前に述べたように、$\int\big[\prod_{j=1}^{N}\prod_{\vec n}\frac{d\pi_{j,\vec n}}{2\pi}\big](\cdots)$ は $j=1$ から始まる。 連続極限（continuum limit）では、これは $\pi(\vec x,\tau)$ が $\tau\in(0,\beta]$ でのみ定義されていることを意味する。 ここで $\pi(\vec x,\tau=0)$ を付け加える（そしてそれを $\pi(\tau=\beta)$ と同じにして PBC とする）のは表記の便宜のためであり、どのような $\pi(\vec x,\tau=0)$ を加えても $\int\big[\prod_{j=1}^{N}\prod_{\vec n}\frac{d\pi_{j,\vec n}}{2\pi}\big](\cdots)$ には影響しない。 **影響するのは、さらに $\int\big[\prod_{j=0}^{N}\prod_{\vec n}\frac{d\pi_{j,\vec n}}{2\pi}\big](\cdots)$ と書き直したときの具体的な結果だけである。**

$\pi$ が実質的に定義されているのは次の範囲だけである

![図 2](/posts/finite-temperature-qft-note-2/fig_2.png)

以上の離散的な議論によって、測度の問題を発散する $\mathcal R$（$\mathcal R\propto V^F$）に押し付けた。この $\mathcal R$ は熱力学とは無関係なので、以降は考えない<strong>（数学的には厳密でない）</strong>。

## 相互作用のない中性スカラー場に戻る

ハミルトニアン密度（Hamiltonian density）：

$$
\mathcal H=\mathcal H_0=\frac12\pi^2+\frac12(\nabla\phi)^2+\frac{m^2}{2}\phi^2 .
$$

$\pi'=\pi-i\partial_\tau\phi$ とシフトして、経路積分の指数部分を調べる：

$$
\begin{aligned}
i\pi\partial_\tau\phi-\mathcal H_0&=-\frac12\pi'^2+\frac12\big[(i\partial_\tau\phi)^2-(\nabla\phi)^2-m^2\phi^2\big]\\
&=-\frac12\pi'^2-\frac12\big[(\partial_\tau\phi)^2+(\nabla\phi)^2+m^2\phi^2\big],
\end{aligned}
$$

**$-\frac12\pi'^2$ は熱力学と無関係な Gaussian 積分を与えるだけである**；$\frac12[(i\partial_\tau\phi)^2-(\nabla\phi)^2-m^2\phi^2]$ が実際に有効なラグランジアンである。

ラグランジアンは Euclid 形式で書ける：

$$
\mathcal L_M=\frac12\big[(\partial_t\phi)^2-(\nabla\phi)^2-m^2\phi^2\big]
\ \xrightarrow{\ \partial_t\to i\partial_\tau,\ \text{かつ符号を反転}\ }\
\mathcal L_E=\frac12\big[(\partial_\tau\phi)^2+(\nabla\phi)^2+m^2\phi^2\big].
$$

> \(i\) Wick 回転を行い、$\tau\equiv it$ と書く。  
> (ii) $\mathcal L_E=-\mathcal L_M(\tau\equiv it)=\frac m2\big(\frac{dx}{d\tau}\big)^2+V(x)$ を導入する。  
> (iii) $\tau$ を区間 $(0,\beta\hbar)$ に制限する。  
> (iv) $x(\tau)$ の周期性、すなわち $x(\beta\hbar)=x(0)$ を要請する。

したがって

$$
\mathcal Z=\mathcal R\int_{\text{PBC}}\mathcal D\pi\,e^{-\frac12\int_X\pi^2}\int_{\text{PBC}}\mathcal D\phi\,e^{-\int_X\mathcal L_E},\qquad
\int_X\equiv\int_0^\beta d\tau\int_V d^3\vec x\ \ \text{（時空積分を表す）}.
$$

2つの部分はいずれも Gaussian 積分（Gaussian integral）であり、計算できる。

## 自由スカラー場の $\mathcal Z$ を計算する

まず $\phi$、$\pi$ 場を Fourier 変換する：

$$
\begin{cases}
\phi(\vec x,\tau)=\sqrt{\dfrac\beta V}\displaystyle\sum_{n=-\infty}^{+\infty}\sum_{\vec k}e^{i\omega_n\tau+i\vec k\cdot\vec x}\,\tilde\phi(\omega_n,\vec k),\\[3mm]
\pi(\vec x,\tau)=\sqrt{\dfrac1{\beta V}}\displaystyle\sum_{n=-\infty}^{+\infty}\sum_{\vec k}e^{i\omega_n\tau+i\vec k\cdot\vec x}\,\tilde\pi(\omega_n,\vec k),
\end{cases}
\qquad \omega_n=\frac{2\pi n}{\beta}\ \ \text{（ボソンの松原モード）}.
$$

$\sum_n$：$[0,\beta]$ の PBC から来る FT；**$\sum_{\vec k}$：空間についての FT であり、有限の空間なら $\sum_{\vec k}$、無限なら $\int d^3k$ となる**。 フェルミオン（Fermion）の場合は反周期境界条件 a-PBC があるため $(2n+1)\pi/\beta$ になる。

$\tilde\phi$、$\tilde\pi$ はいずれも無次元（dimensionless）である。なぜなら $\big[\sqrt{\beta/V}\big]=\mathrm{MeV}$、$\big[\sqrt{1/(\beta V)}\big]=\mathrm{MeV}^2$ だからである（格子上ではそれぞれ $\sqrt{N\varepsilon/(M^3a^3)}$、$\sqrt{1/(N\varepsilon M^3a^3)}$）。 FT 後の変数に移ると $V^{-F}$ 因子が現れ、これが $\mathcal R$ を打ち消す。

系が有限の箱の中にあり $V=L^3$ ならば、$\vec k$ も離散的である：

$$
\vec k=\frac{2\pi\vec n}{L},\quad \vec n=(n_x,n_y,n_z),\qquad \sum_{\vec k}\to V\int\frac{d^3\vec k}{(2\pi)^3}\ \ \text{（熱力学極限では積分になる）}.
$$

**記法（Notations）.**

$$
K^\mu=(k_0,\vec k),\quad k_0=-i\omega_n;\qquad X^\mu=(x_0,\vec x),\quad x_0\equiv-i\tau;
$$

$$
\omega_n\tau+\vec k\cdot\vec x=-k_0x_0+\vec k\cdot\vec x=-K_\mu X^\mu\equiv-K\cdot X\qquad(\text{Minkowski 内積}).
$$

さらに和を次のように書く：

$$
\sum_{n=-\infty}^{+\infty}\sum_{\vec k}\equiv\sum_K,\qquad \phi(\tau,\vec x)\equiv\phi(X),\qquad \tilde\phi(\omega_n,\vec k)\equiv\phi_K,\qquad \tilde\pi(\omega_n,\vec k)\equiv\pi_K .
$$

したがって以上の記法のもとで、Fourier 変換は次のように書ける

$$
\phi(X)=\sqrt{\frac\beta V}\sum_Ke^{-iK\cdot X}\phi_K,\qquad \pi(X)=\sqrt{\frac1{\beta V}}\sum_Ke^{-iK\cdot X}\pi_K .
$$

対応する**直交関係（orthogonal relation）**（$q_0=-i\omega_m$、$\vec q=2\pi\vec m/L$）：

$$
\int_Xe^{-i(K+Q)\cdot X}=\int_0^\beta d\tau\,e^{i(\omega_n+\omega_m)\tau}\int_Vd^3\vec x\,e^{i(\vec k+\vec q)\cdot\vec x}
=\beta V\,\delta_{n,-m}\,\delta^{(3)}_{\vec n,-\vec m}=\beta V\,\delta^{(4)}_{K,-Q}.
$$

**完全性関係（completeness relation）.** 次の等式を用いる：

$$
\sum_{n=-\infty}^{+\infty}e^{i\omega_n\tau}=\beta\sum_{m=-\infty}^{+\infty}\delta(\tau-m\beta),\qquad
\sum_{\vec k}e^{i\vec k\cdot\vec x}\to V\int\frac{d^3\vec k}{(2\pi)^3}e^{i\vec k\cdot\vec x}=V\delta^{(3)}(\vec x),
$$

2つの式を合わせると次を得る

$$
\sum_Ke^{-iK\cdot X}=\beta V\,\delta^{(3)}(\vec x)\sum_{m=-\infty}^{+\infty}\delta(\tau-m\beta).
$$

## 指数の中の積分の計算

$$
\mathcal Z=\mathcal R\int_{\text{PBC}}\mathcal D\pi\,e^{-\frac12\int_X\pi^2}\int_{\text{PBC}}\mathcal D\phi\,e^{-\int_X\mathcal L_E}.
$$

$\pi$ を Fourier 展開する：

$$
\begin{aligned}
-\frac12\int_X\pi^2(X)&=-\frac{1}{2\beta V}\sum_K\sum_Q\pi_K\pi_Q\int_Xe^{-i(K+Q)\cdot X}
=-\frac{1}{2\beta V}\sum_K\sum_Q\pi_K\pi_Q\,\beta V\,\delta^{(4)}_{K,-Q}\\
&=-\frac12\sum_K\pi_K\pi_{-K},
\end{aligned}
$$

すなわち、単一調和振動子の場合に松原モード（Matsubara mode）を使って内積を求めたことの一般化である。

$-\int_X\mathcal L_E$ も同様に展開する。ここで $\mathcal L_E=\frac12\big[(\partial_\tau\phi)^2+(\nabla\phi)^2+m^2\phi^2\big]$：

$$
\begin{aligned}
-\int_X\mathcal L_E&=-\frac{\beta}{2V}\sum_K\sum_Q(K\cdot Q+m^2)\phi_K\phi_Q\int_Xe^{-i(K+Q)\cdot X}\\
&=-\frac{\beta}{2V}\sum_K\sum_Q(K\cdot Q+m^2)\phi_K\phi_Q\,\beta V\,\delta^{(4)}_{K,-Q}\\
&=-\frac12\sum_K\beta^2(m^2-K^2)\phi_K\phi_{-K}=-\frac12\sum_K\beta^2\mathcal D_0^{-1}(K)|\phi_K|^2 .
\end{aligned}
$$

> **【Euclid／熱的伝播関数（thermal propagator）$\mathcal D_0(K)$】**
> 
> $$\mathcal D_0^{-1}(K)\equiv m^2-K^2=m^2+\vec k^2+\omega_n^2=\omega_n^2+E_k^2$$
>
> $K$ 空間では単にスカラーの逆数として書けるようだが、$X$ 空間ではそうはいかない。
>

## $\mathcal Z$ の積分変数の変換

さらに $\phi(X)$、$\pi(X)$ が実数であることを用いる：

$$
\phi_K^*=\phi_{-K},\quad \pi_K^*=\pi_{-K};
$$

$$
\mathrm{Re}\,\phi_{-K}=\mathrm{Re}\,\phi_K,\ \ \mathrm{Im}\,\phi_{-K}=-\mathrm{Im}\,\phi_K,\qquad
\mathrm{Re}\,\pi_{-K}=\mathrm{Re}\,\pi_K,\ \ \mathrm{Im}\,\pi_{-K}=-\mathrm{Im}\,\pi_K ,
$$

したがって Fourier モードのうち独立なのは半分だけである：

1.  $\tilde\phi(\omega_n,k_x,k_y,k_z)$（$n\ge1$）；

2.  $\tilde\phi(0,k_x,k_y,k_z)$（$k_x>0$）；

3.  $\tilde\phi(0,0,k_y,k_z)$（$k_y>0$）；

4.  $\tilde\phi(0,0,0,k_z)$（$k_z>0$）。

$\Rightarrow$ これらを $K>0$ と定義すれば、$K<0$ も定義できる；$K>0$、$K=0$、$K<0$ で $K$ 空間を完全に覆う。

単一調和振動子と同様に、ここで積分変数を変換する：

$$
\mathcal R\,\mathcal D\pi\,\mathcal D\phi=\mathcal R\,\mathcal J\,d\pi_0\,d\phi_0\prod_{K>0}d(\mathrm{Re}\,\pi_K)\,d(\mathrm{Im}\,\pi_K)\,d(\mathrm{Re}\,\phi_K)\,d(\mathrm{Im}\,\phi_K),
$$

$$
\mathcal J=\Big(\sqrt{\frac1{\beta V}}\Big)^F\Big(\sqrt{\frac\beta V}\Big)^F\mathcal J'=\frac{1}{V^F}\mathcal J',\qquad\text{}\mathcal J'\text{：ヤコビアンの無次元部分}.
$$

したがって $\mathcal R\mathcal J=C\mathcal J'$。SHO の場合と同じく、この非常に発散的な値（very divergent value）は直接には計算できない。

## 外側の大きな積分：$\pi$ 場部分の計算

$$
\begin{aligned}
&\int d\pi_0\prod_{K>0}d\,\mathrm{Re}\,\pi_K\,d\,\mathrm{Im}\,\pi_K\,e^{-\frac12\sum_K|\pi_K|^2}\\
&=\int d\pi_0\,e^{-\pi_0^2/2}\int\prod_{K>0}d\,\mathrm{Re}\,\pi_K\,d\,\mathrm{Im}\,\pi_K\,e^{-\sum_{K>0}[(\mathrm{Re}\,\pi_K)^2+(\mathrm{Im}\,\pi_K)^2]}
=\sqrt{2\pi}\prod_{K>0}\pi\equiv Q ,
\end{aligned}
$$

$Q$ は非常に発散的（very divergent）である。

## 外側の大きな積分：$\phi$ 場部分の計算

$\mathcal D_0^{-1}(-K)=\mathcal D_0^{-1}(K)$ という事実を用いると（$K>0$ の部分と $K<0$ の部分が係数 $\frac12$ と相殺する）、

$$
\begin{aligned}
&\int d\phi_0\prod_{K>0}d\,\mathrm{Re}\,\phi_K\,d\,\mathrm{Im}\,\phi_K\,e^{-\frac12\sum_K\beta^2\mathcal D_0^{-1}(K)|\phi_K|^2}\\
&=\int d\phi_0\,e^{-\frac12\beta^2m^2\phi_0^2}\prod_{K>0}\int d\,\mathrm{Re}\,\phi_K\,d\,\mathrm{Im}\,\phi_K\,
e^{-\beta^2\mathcal D_0^{-1}(K)[(\mathrm{Re}\,\phi_K)^2+(\mathrm{Im}\,\phi_K)^2]}\\
&=\frac{\sqrt{2\pi}}{\beta m}\prod_{K>0}\pi\big[\beta^2\mathcal D_0^{-1}(K)\big]^{-1}\qquad\text{（Gaussian 積分を行う）}\\
&=Q\prod_{K}\big[\beta^2\mathcal D_0^{-1}(K)\big]^{-1/2}=Q\big[\det\nolimits_K(\beta^2\mathcal D_0^{-1})\big]^{-1/2}.
\end{aligned}
$$

したがって対数をとると（$\ln Q$ のような非常に発散的で熱力学と無関係な項は省く）：

> **【自由スカラー場】**
> 
> $$\ln\mathcal Z_0=-\frac12\ln\det\nolimits_K(\beta^2\mathcal D_0^{-1})=-\frac12\mathrm{Tr}_K\ln(\beta^2\mathcal D_0^{-1})=-\frac12\sum_K\ln\big[\beta^2\mathcal D_0^{-1}(K)\big]$$
>

## $\sum_K$ 中の松原和の計算 (1)

$\sum_n$ はすべての $\omega_n$ についての和 $\to$ 松原和（Matsubara sum）を表し、解析的に計算できる。$\omega_n=2\pi n/\beta$ なので、

$$
\frac12\sum_n\ln\big[\beta^2\mathcal D_0^{-1}(K)\big]=\frac12\sum_n\ln\big[\beta^2(\omega_n^2+E_k^2)\big]=\frac12\sum_n\ln\big[(2\pi n)^2+\beta^2E_k^2\big],
$$

$$
\ln\big[(2\pi n)^2+\beta^2E_k^2\big]=2\int_1^{\beta E_k}dx\,\frac{x}{(2\pi n)^2+x^2}+\ln\big[(2\pi n)^2+1\big].
$$

$\sum_n\ln[(2\pi n)^2+1]$ は $\ln\mathcal Z_0$ に熱力学と無関係な発散値を与えるので、**第1項だけに注目して松原和を解析的に求める**：

$$
\int_1^{\beta E_k}dx\,x\sum_{n=-\infty}^{+\infty}\frac{1}{(2\pi n)^2+x^2}.
$$

したがって（$n=0$ の項と $\pm n$ の項）

$$
\begin{aligned}
\sum_{n=-\infty}^{+\infty}\frac{1}{(2\pi n)^2+x^2}&=\frac1{x^2}+2\sum_{n=1}^{\infty}\frac{1}{(2\pi n)^2+x^2}
=\frac1{x^2}+\frac{1}{2\pi^2}\sum_{n=1}^{\infty}\frac{1}{n^2+(x/2\pi)^2}\\
&=\frac1{x^2}+\frac{1}{2\pi^2}\Big[\frac{\pi^2}{x}\coth\Big(\frac x2\Big)-\frac{2\pi^2}{x^2}\Big]
=\frac1x\Big(\frac12+\frac{1}{e^x-1}\Big),
\end{aligned}
$$

ここで等式 $\displaystyle\sum_{n=1}^{\infty}\frac{1}{n^2+x^2}=\frac{\pi}{2x}\coth(\pi x)-\frac{1}{2x^2}$ を用いた。

## $\sum_K$ 中の松原和の計算 (2)：留数定理を用いる

$$
\sum_{n=-\infty}^{+\infty}\frac{1}{(2\pi n)^2+x^2}=\frac{1}{\beta^2}\sum_{n=-\infty}^{+\infty}\frac{1}{(xT)^2-k_0^2}\equiv T\sum_{n=-\infty}^{+\infty}f(k_0=-i\omega_n)\qquad(k_0=-i\omega_n),
$$

$f(k_0)=\dfrac{T}{(xT)^2-k_0^2}$ は $k_0$ 複素平面上で定義された関数である。次を示すことができる：

$$
\sum_{n=-\infty}^{+\infty}f(k_0=-i\omega_n)=\frac{1}{2\pi i}\oint_Cdk_0\,f(k_0)\,\frac{1}{2T}\coth\frac{k_0}{2T},
$$

周回路 $C$ は下図のとおりである：

![図 3](/posts/finite-temperature-qft-note-2/fig_3.png)

*証明.* $\coth\dfrac{k_0}{2T}=\dfrac{e^{k_0/T}+1}{e^{k_0/T}-1}$ より、$k_0=-i\omega_n=-i(2n\pi T)$ はすべて極であることがわかり、**しかも $f(k_0)$ はこれらの極の近傍で解析的である**。留数定理より：

$$
\begin{aligned}
\frac{1}{2\pi i}\oint_Cdk_0\,f(k_0)\frac1{2T}\coth\frac{k_0}{2T}
&=\sum_{\text{極 }k_0}\mathrm{Res}\Big\{f(k_0)\frac1{2T}\coth\frac{k_0}{2T}\Big\}
=\sum_{\text{極 }k_0}\frac{f(k_0)}{\frac{d}{dk}\Big[\big(\frac1{2T}\coth\frac{k}{2T}\big)^{-1}\Big]\Big|_{k_0}}\\
&=\sum_{n=-\infty}^{+\infty}f(k_0=-i\omega_n)\,\frac{1}{2T}\,\frac{e^{-i\omega_n/T}+1}{\frac1Te^{-i\omega_n/T}}
=\sum_{n=-\infty}^{+\infty}f(k_0=-i\omega_n).
\end{aligned}
$$

$\square$

求めたいのは $\sum_nf(k_0=-i\omega_n)$ なので、周回積分を求めればよい。 上記の極を除けば $f(k_0)\frac1{2T}\coth\frac{k_0}{2T}$ はいたるところ解析的なので、周回路 $C$ を次のように変形できる：

![図 4](/posts/finite-temperature-qft-note-2/fig_4.png)

**これは $C$ の内部に含まれる極を変えないので、周回積分の値は変わらない。**

右側 $\uparrow$：

$$
\frac12\coth\frac{k_0}{2T}=\frac12\,\frac{e^{k_0/T}+1}{e^{k_0/T}-1}=\frac12+\frac{1}{e^{k_0/T}-1}\qquad\text{（$\mathrm{Re}(k_0)>0$ なので分母 $>0$）};
$$

左側 $\downarrow$：同様に

$$
\frac12\coth\frac{k_0}{2T}=-\frac12+\frac{1}{1-e^{-k_0/T}} .
$$

したがって（**上の等式を用いて**）

$$
\begin{aligned}
\sum_{n=-\infty}^{+\infty}f(k_0=-i\omega_n)
&=\frac{1}{2\pi i}\int_{-i\infty+\delta}^{i\infty+\delta}dk_0\,f(k_0)\frac{1}{2T}\coth\frac{k_0}{2T}
+\frac{1}{2\pi i}\int_{i\infty-\delta}^{-i\infty-\delta}dk_0\,f(k_0)\frac{1}{2T}\coth\frac{k_0}{2T}\\
&=\frac{1}{2\pi i}\int_{-i\infty+\delta}^{i\infty+\delta}dk_0\,f(k_0)\frac1T\Big(\frac12+\frac{1}{e^{k_0/T}-1}\Big)\\
&\quad+\frac{1}{2\pi i}\int_{i\infty-\delta}^{-i\infty-\delta}dk_0\,f(k_0)\frac1T\Big(-\frac12+\frac{1}{1-e^{-k_0/T}}\Big).
\end{aligned}
$$

第2項にだけ変数変換 $k_0\to-k_0$ を行う：

$$
\begin{aligned}
&=\frac{1}{2\pi i}\int_{-i\infty+\delta}^{i\infty+\delta}dk_0\,f(k_0)\frac1T\Big(\frac12+\frac{1}{e^{k_0/T}-1}\Big)
+\frac{1}{2\pi i}\int_{-i\infty+\delta}^{i\infty+\delta}dk_0\,f(-k_0)\frac1T\Big(\frac12+\frac{1}{e^{k_0/T}-1}\Big)\\
&=\frac{1}{2\pi i}\int_{-i\infty+\delta}^{i\infty+\delta}dk_0\,\big[f(k_0)+f(-k_0)\big]\frac1T\Big[\frac12+\frac{1}{e^{k_0/T}-1}\Big]
\qquad\text{（}f(-k_0)=f(k_0)\text{ を用いた）}.
\end{aligned}
$$

$f(k_0)$ は $k_0^\pm=\pm xT$ に極をもつ；$\int_{-i\infty+\delta}^{i\infty+\delta}dk_0$ を右側の周回積分に変える：

![図 5](/posts/finite-temperature-qft-note-2/fig_5.png)

したがって

$$
\begin{aligned}
\sum_{n=-\infty}^{+\infty}f(k_0=-i\omega_n)&=\frac1T\,\frac{1}{2\pi i}\oint_Cdk_0\,2f(k_0)\Big(\frac12+\frac{1}{e^{k_0/T}-1}\Big)\\
&=-\frac1T\,\mathrm{Res}\Big\{2f(k_0)\Big(\frac12+\frac{1}{e^{k_0/T}-1}\Big)\Big\}\Big|_{k_0=+xT}\\
&=-\frac1T\lim_{k_0\to+xT}(k_0-xT)\,2f(k_0)\Big(\frac12+\frac{1}{e^{k_0/T}-1}\Big)=\frac{1}{xT}\Big(\frac12+\frac{1}{e^x-1}\Big),
\end{aligned}
$$

**新しい極と留数定理を使えばこの結果が得られる。「$-$」は周回の向きから来る。**

## 残りの松原和と $\sum_K=\sum_n\sum_{\vec k}$ を完成させる

以上の計算をまとめると、$\ln\mathcal Z_0=-\frac12\sum_K\ln[\beta^2\mathcal D_0^{-1}(K)]$ における松原和、すなわち松原周波数 $\omega_n$ についての和の部分が得られる：

$$
\frac12\sum_n\ln\big[\beta^2\mathcal D_0^{-1}(K)\big]=\int_1^{\beta E_k}dx\Big(\frac12+\frac{1}{e^x-1}\Big)+\frac12\sum_n\ln\big((2\pi n)^2+1\big),
$$

後の項：熱力学と無関係な発散部分。

$$
\int_1^{\beta E_k}dx\Big(\frac12+\frac{1}{e^x-1}\Big)=\Big[\frac x2+\ln(1-e^{-x})\Big]_1^{\beta E_k}
=\frac{\beta E_k}{2}+\ln(1-e^{-\beta E_k})-\Big(\frac12+\ln(1-e^{-1})\Big).
$$

さらに $\sum_{\vec k}$ の部分を加えて $\sum_K$ を完成させる：

$$
\begin{aligned}
\ln\mathcal Z_0&=-\frac12\sum_K\ln\big[\beta^2\mathcal D_0^{-1}(K)\big]\\
&=-\sum_{\vec k}\Big[\frac{\beta E_k}{2}+\ln(1-e^{-\beta E_k})\Big]
\underbrace{-\frac12\sum_{\vec k}\sum_n\ln\big[(2\pi n)^2+1\big]+\sum_{\vec k}\Big[\frac12+\ln(1-e^{-1})\Big]}_{\text{非常に発散的で熱力学と無関係な項}}.
\end{aligned}
$$

## 正準量子化の結果との比較

思い出そう：正準演算子形式（canonical operator formalism）で $\mathcal Z_0$ を一度計算した（異なる $\vec k$ がそれぞれ一つの調和振動子モードに対応する）。その結果は

$$
\mathcal Z_0=\prod_{\vec k}\sum_{n_{\vec k}=0}^{\infty}\langle n_{\vec k}|e^{-\beta\hat H_{\vec k}}|n_{\vec k}\rangle=\prod_{\vec k}\frac{e^{-\beta E_k/2}}{1-e^{-\beta E_k}},
$$

ここから次が導かれる

$$
\ln\mathcal Z_0=-\sum_{\vec k}\Big[\frac{\beta E_k}{2}+\ln\big(1-e^{-\beta E_k}\big)\Big].
$$

一方、虚時間経路積分（Imaginary-Time Path Integral）で求めた $\ln\mathcal Z_0$ は

$$
\ln\mathcal Z_0=-\sum_{\vec k}\Big[\frac{\beta E_k}{2}+\ln(1-e^{-\beta E_k})\Big]+(\text{非常に発散的で熱力学と無関係な項}),
$$

確かに一致している！ただし発散項はグランドポテンシャル $\Omega=-T\ln\mathcal Z_0$ にはやはり寄与する。

## 発散項（Divergent Terms）

次を定義する

$$
\mathcal A=-\frac12\sum_{\vec k}\sum_n\ln\big[(2\pi n)^2+1\big],\qquad \mathcal B=\sum_{\vec k}\Big[\frac12+\ln(1-e^{-1})\Big],
$$

すると、発散項を一切落とさない分配関数は

$$
\mathcal Z_0=\underbrace{\mathcal R\mathcal JQ^2e^{\mathcal A+\mathcal B}}_{\text{pre-factor}}\prod_{\vec k}\exp\Big\{-\Big[\frac{\beta E_k}{2}+\ln(1-e^{-\beta E_k})\Big]\Big\}.
$$

**以下でこの項が 1 であることを示す**（これを前因子（pre-factor）と呼ぶ）。

単一調和振動子から出発する：

$$
\begin{aligned}
\mathcal Z_{\mathrm{HO}}&=\frac{1}{\beta\omega}\prod_{n=1}^{\infty}\frac{\omega_n^2}{\omega_n^2+\omega^2}
=\frac1\beta\prod_{n=-\infty}^{+\infty}(\omega_n^2+\omega^2)^{-1/2}\prod_{n'=-\infty}^{+\infty}(\omega_{n'}^2)^{1/2}
\qquad\text{（$n'$ には $n'=0$ を含めない）}\\
&=\exp\Big\{-\Big[\frac{\beta\omega}{2}+\ln(1-e^{-\beta\omega})\Big]\Big\}.
\end{aligned}
$$

自由スカラー場に一般化する：$\omega\leftrightarrow E_{\vec k}=\sqrt{\vec k^2+m^2}$、各 $\vec k$ がそれぞれ一つのモードである：

$$
\mathcal Z_0=\prod_{\vec k}\Big[\frac1\beta\prod_{n=-\infty}^{+\infty}(\omega_n^2+E_{\vec k}^2)^{-1/2}\prod_{n'=-\infty}^{+\infty}(\omega_{n'}^2)^{1/2}\Big]
=\prod_{\vec k}\exp\Big\{-\Big[\frac{\beta E_{\vec k}}{2}+\ln(1-e^{-\beta E_{\vec k}})\Big]\Big\}.
$$

先の式と比べれば、前因子 $=1$ である。

## 自由スカラー場の圧力と真空エネルギー

熱力学極限では、$\sum_{\vec k}$ は積分 $V\int\frac{d^3k}{(2\pi)^3}$ になる。

> **【自由スカラー場のグランドポテンシャルと圧力】**
> 
> $$\text{グランドポテンシャル}\quad \Omega_0=-T\ln\mathcal Z_0=V\int\frac{d^3\vec k}{(2\pi)^3}\Big[\frac{E_{\vec k}}{2}+T\ln\big(1-e^{-E_{\vec k}/T}\big)\Big],$$
> 
> $$\text{関係式 }\Omega_0=-pV,\quad \text{より圧力}\quad p=-\int\frac{d^3\vec k}{(2\pi)^3}\Big[\frac{E_{\vec k}}{2}+T\ln\big(1-e^{-E_{\vec k}/T}\big)\Big].$$
>

$E_{\vec k}/2$ の項：この項は $T$ に依存せず発散し、$-\infty$ の寄与を与える $\to$ 真空エネルギー（vacuum energy）に対応する。 **$T\ln(1-e^{-E_{\vec k}/T})$：$T$ に依存する圧力の部分。**

## 補足（Remarks）

**$\blacktriangle$ 経路積分形式の難しさは**見かけ**にすぎない.** 相互作用のない自由スカラー場の分配関数 $\mathcal Z_0$ の計算では、経路積分形式は難しく、大量の発散に出くわす；**正準演算子形式なら簡単！**

しかし相互作用（interaction）を加えると、$S=S_{\text{non-interacting}}+S_{\text{interaction}}=S_0+S_I$ となり、摂動論（Perturbation Theory）が使える（相互作用の作用を摂動とみなし、経路積分の振幅の位相に作用させる）：

$$
\mathcal Z=\sum_{n=0}^{\infty}\frac1{n!}\int\mathcal D\phi\,\big(S_I[\phi]\big)^ne^{S_0[\phi]}
=\mathcal Z_0\sum_{n=0}^{\infty}\frac1{n!}\,\frac{\int\mathcal D\phi\,(S_I[\phi])^ne^{S_0[\phi]}}{\int\mathcal D\phi\,e^{S_0[\phi]}} .
$$

したがって $\mathcal Z_0$ は0次近似にすぎず、どう計算してもかまわない；一方、関心のある高次の摂動は引き続き経路積分で求めるが、そこではもはや $\mathcal Z_0$ の計算に出くわすことはない。

<strong>$\blacktriangle$ </strong>一見**無関係に見える $\pi$ 場の経路積分の部分.** $\pi(X)$ 場の経路積分は定数を与えるだけなので、$\mathcal Z_0$ を2つの部分に分けられる：

$$
\mathcal Z_0=\mathcal Z_\pi\mathcal Z_\phi,\qquad \mathcal Z_\phi=\int_{\text{PBC}}\mathcal D\phi\,\exp\Big(-\int_X\mathcal L_E[\phi]\Big),
$$

以降は $\phi$ 場の部分だけに注目すればよく、熱力学に関係するのはこの部分だけである。 系に保存荷があり、$N$ が $\pi$ に関係する場合には化学ポテンシャル $\mu$ が存在し、この表式に修正が加わる。

## 参考文献

1.  何联毅（Lianyi He）. Finite Temperature Field Theory（课程录像）. 清华大学; bilibili BV12b4y1t7Sg.
