---
title: "🥵有限温度場の量子論ノート(1)｜統計力学の復習と虚時間経路積分入門"
date: 2022-01-17T22:30:26+08:00
draft: false
math: true
tags: ["Finite-Temperature Field Theory", "Quantum Field Theory", "Path Integral", "Handwritten Notes"]
categories: ["Physics Notes"]
---

来学期は何联毅（Lianyi He）先生の FTFT（Finite Temperature Field Theory、すなわち有限温度場の量子論）に乗り換えた。統計力学と QFT をほんの少しかじったことがあるので興味があったし、猛者たちからは単位も楽勝だと聞いたので、来学期はこれでのんびり養生しつつ、自分を QFT の勉強へ追い立てることにした。

<!--more-->

何联毅先生の FTFT の講義はなんと bilibili に動画があるので、即座にフォロー登録である！

[Finite Temperature Field Theory L01_哔哩哔哩_bilibili](https://www.bilibili.com/video/BV12b4y1t7Sg)

今回のノートは FTFT の講義の導入部分で、内容は以下のとおり：

+ 熱力学と統計物理の速習

+ 虚時間経路積分による系の分配関数の計算（入門）——調和振動子を例に

最近期末試験を終え、締め切りも徹夜で片付けて、一週間遊んで旧友にも会った。そろそろ本当に腰を据えて勉強しなければと感じている。

ところが帰省してからはサボってばかりで、食っちゃ寝の毎日である。もともと冬休みにはやることが山積みだったのに、この調子だと立てたフラグを大量に折ることになりそうだ。はあ、がんばろう～

**手書き原稿（PDF）：**[ftqft_01_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/ftqft_01/ftqft_01_handwritten.pdf)

**LaTeX 組版版（PDF）：**[ftqft_01_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/ftqft_01/ftqft_01_latex.pdf)

> 原文は知乎（中国語）に掲載：<https://zhuanlan.zhihu.com/p/458676312>

---

**FTFT（Finite Temperature Field Theory、有限温度場の量子論）**

## 0. はじめに

## 0.1　基礎物理学の 2 つの課題

1.  微視的レベルにおける物質の運動法則　**要点は対応する作用（Action）を見つけること**

2.  多体物理における様々な相　**More is different**

## 0.2　FTFT

何か？；FTFT $=$ QFT $+$ 統計物理。

なぜか？；初期宇宙における物質の状態。

コンパクト星中の相対論的物質。

多体系における相互作用（CMP）（QFT における摂動・非摂動的手法）。

## 0.3　本講義の主な内容

1.  統計力学

2.  大分配関数の経路積分表示

3.  有限 $T$ における相互作用する場の理論：摂動論

4.  非摂動的手法：再和（Resummation）、1PI・2PI（CJT）形式；自発的対称性の破れとその回復；汎関数くりこみ群

5.  トピックス：高温 QCD 物質；QCD 相転移；電弱相転移；超流動と超伝導

## 第 1 章　熱力学と統計力学

閉じた系：$E$、$N$ が保存する。

**コメント.** 相対論的 QFT では、**粒子数保存に修正が入る**。例えば真空のゆらぎや光子である。このとき厳密な粒子数保存は破れ、正味の粒子数が保存する。言い換えれば正味の電荷 $Q=N^+-N^-$ が保存する：

$$
(E,\ N)\ \text{保存}\ \xrightarrow{\ \text{Relativistic QFT}\ }\ (E,\ \text{場の対称性に対応する保存荷 }\{N_i\})\ \text{保存}.
$$

<strong>$N$ は大域的な位相 $U(1)$ 対称性に由来する；</strong>電荷は電磁 $U(1)$ 対称性に由来する。

## 熱力学第一法則

$$
dE=T\,dS-p\,dV+\sum_{i=1}^{M}\mu_i\,dN_i \qquad\text{各保存荷 $N_i$ にはそれぞれ対応する $\mu_i$ がある}
$$

$E$ は熱力学関数であり、$dE$ は全微分でなければならない。$\Rightarrow$ $E=E(S,V,\{N_i\})$ は**特性関数**である（EoS：熱力学的に完全な状態方程式, thermodynamically complete equation of state）。

$$
T=\frac{\partial E}{\partial S}\Big|_{V,\{N_i\}},\qquad
p=-\frac{\partial E}{\partial V}\Big|_{S,\{N_i\}},\qquad
\mu_j=\frac{\partial E}{\partial N_j}\Big|_{S,V,\{N_i\}_{i\neq j}} .
$$

**エントロピー.**

$$
dS=\frac1T\,dE+\frac pT\,dV-\sum_{i=1}^{M}\frac{\mu_i}{T}\,dN_i,\qquad \text{対応する EoS は } S=S(E,V,\{N_i\}).
$$

$E,V,S,N_i$ は示量変数であり、$V$ が変化すればこれらの量も変化する：

$$
E(\alpha S,\alpha V,\alpha\{N_i\})=\alpha E(S,V,\{N_i\}).
$$

$\alpha=1+\varepsilon$、$|\varepsilon|\ll1$ とおくと、

$$
E(\alpha S,\alpha V,\alpha\{N_i\})=E(S,V,\{N_i\})
+\varepsilon\Big(\frac{\partial E}{\partial S}\Big|_{V,\{N_i\}}S+\frac{\partial E}{\partial V}\Big|_{S,\{N_i\}}V
+\sum_i\frac{\partial E}{\partial N_i}\Big|_{S,V,\{N_j\}_{j\neq i}}N_i\Big)+O(\varepsilon^2).
$$

$dE=T\,dS-p\,dV+\sum_i\mu_i\,dN_i$ より、

$$
E(\alpha S,\alpha V,\alpha\{N_i\})=E(S,V,\{N_i\})+\varepsilon\Big(TS-pV+\sum_i\mu_iN_i\Big)+O(\varepsilon^2)
=\text{RHS}=(1+\varepsilon)E(S,V,\{N_i\}).
$$

> **【熱力学の基本関係式（fundamental relation of thermodynamics）】**
> 
> $$E(S,V,\{N_i\})=TS-pV+\sum_i\mu_iN_i$$
>
> **これは $S,V,\{N_i\}$ が示量変数であるという性質から導かれる。**
>

全微分をとると：

$$
dE=T\,dS-p\,dV+\sum_i\mu_i\,dN_i+\Big(S\,dT-V\,dp+\sum_iN_i\,d\mu_i\Big),
$$

一方、熱力学第一法則より $dE=T\,dS-p\,dV+\sum_i\mu_i\,dN_i$ である。したがって Gibbs–Duhem の関係式が得られる：

> **【Gibbs–Duhem の関係式】**
> 
> $$S\,dT-V\,dp+\sum_iN_i\,d\mu_i=0$$
>
> この関係式は示強変数（$T$、$p$、$\mu_i$、**いずれも示強変数**）どうしを結びつける。
>

## 1.2　ミクロカノニカル集団

孤立系であり、$E,V,\{N_i\}$ はすべて固定されている。

$W(E,V,\{N_i\})$：**ミクロカノニカル状態和**（microcanonical state sum or partition function）、すなわち**すべての微視的状態の数の和**；**分配関数（すべての状態で $e^{-\beta(E-\mu)}$ の確率が等しい）。**

**ミクロカノニカル状態密度**（microcanonical density of state）（**$(E,E+dE)$ の間の状態数**）：

$$
\Delta(E,V,\{N_i\})=\frac{dW(E,V,\{N_i\})}{dE}\equiv{\sum_R}'\,\delta(E-E_R),
$$

${\sum_R}'$ のプライムは、$\{N_i\}$ を固定したもとでの微視的状態についての和を表す。

> **【Boltzmann の公式】**
> 
> $$S(E,V,\{N_i\})=\ln W(E,V,\{N_i\})\qquad\text{（自然単位系）}$$
>
> **熱力学との関係。**
>

計算しにくい $\longrightarrow$ カノニカル集団へ。

## 1.3　カノニカル集団

$T,V,\{N_i\}$ が固定された閉じた系。このとき $E$ はゆらぎ、$\langle E\rangle$ のみが固定される。

このとき $E(S,V,\{N_i\})$ と $S(E,V,\{N_i\})$ はもはや熱力学的に完全な EoS ではなく、$T,V,\{N_i\}$ を独立変数として用いなければならない（Legendre 変換）。

**自由エネルギー.**

$$
F\equiv E-\frac{\partial E}{\partial S}\Big|_{V,\{N_i\}}S\equiv E-TS ,
$$

したがって **（カノニカル集団に対する修正された熱力学第一法則）**

$$
dF=-S\,dT-p\,dV+\sum_i\mu_i\,dN_i,\qquad\text{変数：}T,V,\{N_i\}\text{}.
$$

ゆえに $F(T,V,\{N_i\})$ は熱力学的に完全な EoS である：$F(T,V,\{N_i\})$ が求まれば、系のすべての熱力学的性質がわかる！

**Q：分配関数 $Z$ を用いて $F(T,V,\{N_i\})$ を求めるには？**

ミクロな DOS の $E$ について Laplace 変換を行う：

$$
\begin{aligned}
Z(T,V,\{N_i\})&=\int_0^\infty dE\,e^{-E/T}\,\Delta(E,V,\{N_i\})\\
&=\int_0^\infty dE\,e^{-E/T}\,{\sum_R}'\,\delta(E-E_R)\\
&={\sum_R}'\,e^{-E_R/T}.
\end{aligned}
$$

このとき

$$
Z(T,V,\{N_i\})\ \underset{\text{Laplace}}{\overset{\text{inverse}}{\rightleftharpoons}}\ \Delta(E,V,\{N_i\}) .
$$

逆 Laplace 変換：

$$
\Delta(E,V,\{N_i\})=\frac{1}{2\pi i}\int_{-i\infty+\delta}^{i\infty+\delta}d\Big(\frac1T\Big)\,e^{E/T}\,Z(T,V,\{N_i\}),
$$

**ここで $\delta>\mathrm{Re}(1/T^*)$ ととる。$T^*$ は特異点である。**

> **【カノニカル分配関数と自由エネルギー】**
>
> $Z(T,V,\{N_i\})$ がわかれば、$F(T,V,\{N_i\})=-T\ln Z(T,V,\{N_i\})$ である。

$W$ や $\Delta$ より計算が簡単なので、ミクロカノニカルよりもカノニカルのほうが好まれる。

## 1.4　グランドカノニカル集団

開いた系であり、$T,V,\{\mu_i\}$ が固定されている。

このときの熱力学的に完全な EoS はグランドポテンシャル<strong>（grand potential）</strong>である：

$$
\Omega=F-\sum_iN_i\frac{\partial F}{\partial N_i}=F-\sum_i\mu_iN_i .
$$

したがって $\Omega=F-\sum_i\mu_iN_i=E-TS-\sum_i\mu_iN_i$ である。一方、**$S,V,\{N_i\}$ が示量変数であることから $E(S,V,\{N_i\})=TS-pV+\sum_i\mu_iN_i$** なので、

$$
\Omega=-pV,\qquad d\Omega=-S\,dT-p\,dV-\sum_jN_j\,d\mu_j ,
$$

ゆえに $\Omega(T,V,\{\mu_i\})$ は EoS である。

$\Omega=-pV$ を用いると  $\dfrac{\partial\Omega}{\partial V}\Big|_{T,\{\mu_i\}}=-p=\dfrac{\Omega}{V}$ となるので、$\Omega$ は $V$ に対して線形にしか依存しない。

**大分配関数**（grand partition function） $\mathcal Z(T,V,\{\mu_i\})$ は、$Z(T,V,\{N_i\})$ の各 $N_i$ について Laplace 変換（離散版）を行うことで得られる：

$$
\begin{aligned}
\mathcal Z(T,V,\{\mu_i\})&=\sum_{N_1}e^{\mu_1N_1/T}\cdots\sum_{N_M}e^{\mu_MN_M/T}\,Z(T,V,\{N_i\})\\
&=\sum_{N_1\cdots N_M}{\sum_R}'\,e^{-(E_R-\sum_{i=1}^M\mu_iN_i)/T},
\end{aligned}
$$

指数部分は $\beta(E-\mu N)$、**すなわち $\beta E+\alpha N$** である。

同様に、逆 Laplace 変換によって $Z(T,V,\{N_i\})$ を求めることもできる：

$$
Z(T,V,N)=\frac{1}{2\pi i}\int_{-i\infty+\delta}^{i\infty+\delta}d\frac{\mu}{T}\,e^{-\mu N/T}\,\mathcal Z(T,V,\mu),
$$

同様に $\delta>\mathrm{Re}\big(\frac{\mu}{T}^*\big)$ ととる必要がある。

$\mathcal Z$ を用いて、グランドポテンシャルという EoS を計算する：

> **【大分配関数とグランドポテンシャル】**
> 
> $$\Omega(T,V,\{\mu_i\})=-T\ln\mathcal Z(T,V,\{\mu_i\})$$
>
> カノニカル集団における $F\sim Z$ の関係と同じである。$\Omega=-pV$ より
> 
> $$p=-\frac{\Omega}{V}=\frac{T}{V}\ln\mathcal Z(T,V,\{\mu_i\}) .$$
>

カノニカル集団やグランドカノニカル集団（**$E$、$\{N_i\}$ の制約を外したもの**）を用いるのは……分配関数のほうが計算しやすいからである。

## 1.5　理想ボース／フェルミ気体

一粒子には $\psi_r$、$\varepsilon_r$（一粒子状態と固有値）があり、$R=\{n_0,\dots,n_r,\dots\}$ は**占有数**である。**多体系の微視的状態は $\{n_i\}$ によって完全に決まる**：

$$
E_R=\sum_{r=0}^{\infty}n_r\varepsilon_r,\qquad N_R=\sum_{r=0}^{\infty}q\,n_r,\qquad q:\ \text{量子数}
$$

**（spin / flavor / color により縮退度が生じる）**。大分配関数

$$
\mathcal Z(T,V,\{\mu_i\})=\sum_{N_1\cdots N_M}\sum_R e^{-(E_R-\sum_i\mu_iN_i)/T},
$$

において、ここでの保存荷は全粒子数 $N$ である：**すべての $N$ $\times$ すべての微視的状態**——これがグランドカノニカル集団の便利な点である：

$$
\begin{aligned}
\mathcal Z_0^{\mathrm{BE/FD}}&=\sum_R e^{-(E_R-\mu N_R)/T}
=\sum_{n_0=0}^{\infty/1}\cdots\sum_{n_1=0}^{\infty/1}\cdots\exp\Big(-\sum_{r=0}^{\infty}\frac{(\varepsilon_r-\mu)n_r}{T}\Big)\\
&=\prod_{r=0}^{\infty}\Big(\sum_{n_r=0}^{\infty/1}\big[e^{-(\varepsilon_r-\mu)/T}\big]^{n_r}\Big).
\end{aligned}
$$

相対論的ボソンでは $\mu\le m$（$\mu=m$ で BEC が起こる）なので $e^{-(\varepsilon_r-\mu)/T}<1$ であり、

$$
\mathcal Z_0^{\mathrm{BE}}=\prod_{r=0}^{\infty}\big(1-e^{-(\varepsilon_r-\mu)/T}\big)^{-1},\qquad
\ln\mathcal Z_0^{\mathrm{BE}}=-\sum_{r=0}^{\infty}\ln\big(1-e^{-(\varepsilon_r-\mu)/T}\big).
$$

フェルミオンについては：

$$
\mathcal Z_0^{\mathrm{FD}}=\prod_{r=0}^{\infty}\big(1+e^{-(\varepsilon_r-\mu)/T}\big),\qquad
\ln\mathcal Z_0^{\mathrm{FD}}=\sum_{r=0}^{\infty}\ln\big(1+e^{-(\varepsilon_r-\mu)/T}\big).
$$

> **【平均占有数】**
> 
> $$\begin{aligned} \langle n_r^{\mathrm{BE/FD}}\rangle&=\frac{1}{\mathcal Z_0^{\mathrm{BE/FD}}}\sum_R n_r\,e^{-\sum_s n_s(\varepsilon_s-\mu)/T} =\frac{\partial}{\partial\big(-\frac{\varepsilon_r-\mu}{T}\big)}\ln\mathcal Z_0\\ &=\frac{\partial}{\partial\big(-\frac{\varepsilon_r-\mu}{T}\big)}\Big[\mp\sum_{r=0}^{\infty}\ln\big(1\mp e^{-(\varepsilon_r-\mu)/T}\big)\Big] =\frac{1}{e^{(\varepsilon_r-\mu)/T}\mp1}. \end{aligned}$$
>

MB 極限：$e^{-(\varepsilon_r-\mu)/T}\ll1$ のとき、

$$
\ln\mathcal Z_0^{\mathrm{MB}}=\sum_{r=0}^{\infty}e^{-(\varepsilon_r-\mu)/T},\qquad \langle n_r\rangle=e^{-(\varepsilon_r-\mu)/T}.
$$

**量子状態についての和と積分.** $\sum_{r=0}^{\infty}$：すべての量子状態についての和。

**例 1** 自由空間

$$
\sum_{r=0}^{\infty}=\sum_{n_x=1}^{\infty}\sum_{n_y=1}^{\infty}\sum_{n_z=1}^{\infty}\equiv\sum_{\vec k}
=\frac{1}{\Delta k_x\Delta k_y\Delta k_z}\sum_{\vec k}\Delta k_x\Delta k_y\Delta k_z
=\frac{V}{\pi^3}\int_0^\infty d^3\vec k=\frac{V}{(2\pi)^3}\int d^3\vec k .
$$

したがって（$\theta=1$：FD；$\theta=-1$：BE）

$$
\begin{aligned}
p&=\frac TV\ln\mathcal Z=\frac TV\sum_{r=0}^{\infty}\ln\big(1+e^{-(\varepsilon_r-\mu)/T}\big)
=\frac{T}{\theta}\int\frac{d^3\vec k}{(2\pi)^3}\ln\big(1+\theta e^{-(\varepsilon_k-\mu)/T}\big)\\
&=\frac{T}{\theta}\frac{1}{2\pi^2}\int_0^\infty k^2dk\,\ln\big(1+\theta e^{-(\varepsilon_k-\mu)/T}\big)\\
&=\frac{T}{\theta}\frac{1}{2\pi^2}\Big\{\frac{k^3}{3}\ln\big[1+\theta e^{-(\varepsilon_k-\mu)/T}\big]\Big|_0^\infty
-\int_0^\infty\frac{k^3}{3}\Big(-\frac1T\Big)\frac{d\varepsilon_k}{dk}\,
\frac{\theta e^{-(\varepsilon_k-\mu)/T}}{1+\theta e^{-(\varepsilon_k-\mu)/T}}\Big\}\\
&=\frac{1}{6\pi^2}\int_0^\infty dk\,\frac{k^4}{\varepsilon_k}\langle n_k\rangle
\equiv\frac13\int\frac{d^3k}{(2\pi)^3}\frac{k^2}{\varepsilon_k}\langle n_k\rangle .
\end{aligned}
$$

$\varepsilon_k=\dfrac{k^2}{2m}$ ととると、

$$
\Rightarrow\quad p=\frac23\int\frac{d^3k}{(2\pi)^3}\,\varepsilon_k\langle n_k\rangle .
$$

反粒子の寄与はここでは含めていない。後で議論する。

## 1.6　規約と記法

$$
g_{\mu\nu}=g^{\mu\nu}=\mathrm{diag}(1,-1,-1,-1),\qquad
x^\mu\equiv(x^0,x^1,x^2,x^3)=(t,x,y,z)=(t,\vec x),
$$

$$
x_\mu=g_{\mu\nu}x^\nu=(t,-\vec x),\qquad x^\mu x_\mu=t^2-\vec x^{\,2},
$$

$$
\partial_\mu\equiv\frac{\partial}{\partial x^\mu}=\Big(\frac{\partial}{\partial x^0},\frac{\partial}{\partial x^i}\Big)=(\partial_t,\vec\nabla),\qquad
A^\mu=(A^0,\vec A).
$$

## 第 2 章　虚時間経路積分

前章では、グランドカノニカル分配関数を用いて熱力学量を計算する方法を述べた。本章では、虚時間経路積分を用いて分配関数を計算する方法を述べる。

## 2.1　量子統計の中心公式

大分配関数

$$
\mathcal Z=\sum_R e^{-(E_R-\sum_{i=1}^M\mu_iN_i)/T}\qquad(\text{}R\text{：すべての可能な微視的状態}),
$$

$$
\mathcal Z=\sum_R\langle R|e^{-(\hat H-\sum_i\mu_i\hat N_i)/T}|R\rangle .
$$

> **【中心公式（core formula）】**
> 
> $$\mathcal Z=\mathrm{Tr}\big[e^{-\beta(\hat H-\sum_i\mu_i\hat N_i)}\big],\qquad \hat\rho=e^{-\beta(\hat H-\sum_i\mu_i\hat N_i)}\ \text{（{密度行列}（density matrix））},$$
> 
> $$\text{観測量}\quad\langle\hat O\rangle=\frac{1}{\mathcal Z}\mathrm{Tr}\big[\hat O\hat\rho\big].$$
>

したがって $\mathcal Z$ は具体的な表示によらない。$|R\rangle$ 基底が完全でありさえすればよい。

## 2.2　SHO（調和振動子）の熱力学

SHO は $(0+1)$ 次元の QFT とみなせる。

$$
\text{SHO：}\quad\hat H=\frac{\hat P^2}{2m}+\frac12m\omega^2\hat X^2,\qquad E_n=\Big(n+\frac12\Big)\hbar\omega,
$$

$$
{}|n\rangle=\frac{1}{\sqrt{n!}}(a^\dagger)^n|0\rangle,\qquad
a^\dagger\equiv\frac{1}{\sqrt2}\Big(\sqrt{\frac{m\omega}{\hbar}}\,\hat X-i\sqrt{\frac{1}{m\hbar\omega}}\,\hat P\Big).
$$

エネルギー基底を用いると：

$$
\mathcal Z=\mathrm{Tr}\big(e^{-\beta\hat H}\big)=\sum_{n=0}^{\infty}\langle n|e^{-\beta\hat H}|n\rangle=\frac{1}{2\sinh(\frac12\beta\hbar\omega)},
$$

$$
E=\frac{1}{\mathcal Z}\mathrm{Tr}\big(\hat He^{-\beta\hat H}\big)=-\frac{\partial}{\partial\beta}\ln\mathcal Z=\frac12\hbar\omega+\frac{1}{e^{\beta\hbar\omega}-1}\hbar\omega .
$$

## 経路積分で $\mathcal Z$ を求める

$x$ 基底に切り替える：

$$
\mathcal Z=\int dx\,\langle x|e^{-\beta\hat H}|x\rangle,
$$

形を比較せよ——伝播振幅 $A(t,x;t',x')=\langle x'|e^{-i\hat H(t'-t)/\hbar}|x\rangle$。

**$N$ 個の $|p\rangle\langle p|$ と $|x\rangle\langle x|$ を挿入する**：

$$
\begin{aligned}
\mathcal Z&=\int dx\,\langle x|e^{-\Delta\tau\hat H/\hbar}\cdots e^{-\Delta\tau\hat H/\hbar}|x\rangle\\
&=\int dx\prod_{i=1}^{N}dx_i\,dp_i\;
\underbrace{\langle x_{N+1}|p_N\rangle\langle p_N|e^{-\Delta\tau\hat H/\hbar}|x_N\rangle}_{\text{基本単位}}
\langle x_N|p_{N-1}\rangle\langle p_{N-1}|e^{-\Delta\tau\hat H/\hbar}|x_{N-1}\rangle\\
&\qquad\cdots\langle x_2|p_1\rangle\langle p_1|e^{-\Delta\tau\hat H/\hbar}|x_1\rangle\langle x_1|x_0\rangle,
\qquad x_0=x_{N+1}=x .
\end{aligned}
$$

基本単位を求める（**1 行目の右辺では $H(x_k,p_k)$ はもはや単なる数値である**）：

$$
\begin{aligned}
\langle x_{k+1}|p_k\rangle\langle p_k|e^{-\frac{\Delta\tau}{\hbar}\hat H(\hat x,\hat p)}|x_k\rangle
&=\frac{1}{\sqrt{2\pi\hbar}}e^{ip_kx_{k+1}/\hbar}\,\langle p_k|e^{-\frac{\Delta\tau}{\hbar}H(x_k,p_k)+O(\Delta\tau^2)}|x_k\rangle\\
&=\frac{1}{2\pi\hbar}\exp\Big\{-\frac{\Delta\tau}{\hbar}\Big[\frac{p_k^2}{2m}-ip_k\frac{x_{k+1}-x_k}{\Delta\tau}+V(x_k)+O(\Delta\tau)\Big]\Big\}.
\end{aligned}
$$

$$
\mathcal Z=\lim_{N\to\infty}\int\prod_{i=1}^{N}\Big(\frac{dx_i\,dp_i}{2\pi\hbar}\Big)
\exp\Big\{-\frac1\hbar\sum_{k=1}^{N}\Delta\tau\Big[\frac{p_k^2}{2m}-ip_k\frac{x_{k+1}-x_k}{\Delta\tau}+V(x_k)\Big]\Big\}\Big|_{x_{N+1}=x_1}.
$$

$p_k$ について Gauss 積分を行う：

$$
\int\frac{dp_k}{2\pi\hbar}\exp\Big\{-\frac{\Delta\tau}{\hbar}\Big[\frac{p_k^2}{2m}-ip_k\frac{x_{k+1}-x_k}{\Delta\tau}\Big]\Big\}
=\Big(\frac{m}{2\pi\hbar\Delta\tau}\Big)^{1/2}e^{-\frac{m(x_{k+1}-x_k)^2}{2\hbar\Delta\tau}} .
$$

したがって

$$
\begin{aligned}
\mathcal Z&=\lim_{N\to\infty}\prod_{i=1}^{N}\int\frac{dx_i}{\sqrt{2\pi\hbar\Delta\tau/m}}\,
e^{-\frac1\hbar\sum_{k=1}^{N}\Delta\tau\big[\frac m2\big(\frac{x_{k+1}-x_k}{\Delta\tau}\big)^2+V(x_k)\big]}\Big|_{x_{N+1}=x_1}\\
&=C\int_{x(\beta\hbar)=x(0)}\mathcal D[x(\tau)]\;e^{-\frac1\hbar\int_0^{\beta\hbar}d\tau\big[\frac m2\big(\frac{dx}{d\tau}\big)^2+V(x)\big]},
\end{aligned}
$$

$$
C=\Big(\frac{m}{2\pi\hbar\Delta\tau}\Big)^{N/2}=\exp\Big[\frac N2\ln\Big(\frac{mN}{2\pi\hbar\cdot\beta\hbar}\Big)\Big]\qquad\text{（ }\Delta\tau=\beta\hbar/N\text{ を用いた）}.
$$

因子 $C$ は $N\to\infty$ で発散するが、動力学的な情報は含まず、$V(x)$ にもよらない。後で $\ln\mathcal Z$ の微分をとれば、$C$ は効かなくなる。

QM における経路積分と比べると：

$$
\text{一般の経路積分}\quad U\propto\int\mathcal D[x(t)]\,e^{\frac i\hbar\int dt\,\mathcal L_M},\qquad
\mathcal L_M=\frac m2\Big(\frac{dx}{dt}\Big)^2-V(x)\ \text{は Lagrangian}.
$$

> **【虚時間経路積分の導き方】**
>
> 1.  Wick 回転：$\tau\equiv it$；
>
> 2.  $\mathcal L_E=-\mathcal L_M(\tau\equiv it)=\dfrac m2\Big(\dfrac{dx}{d\tau}\Big)^2+V(x)$（E：Euclidean、M：Minkowski）；
>
> 3.  $\tau$ の積分範囲を $[0,\beta\hbar]$ とする；
>
> 4.  $x(\tau)$ に周期境界条件（PBC）、すなわち $x(\beta\hbar)=x(0)$ を課し、すべての虚時間経路 $x(\tau)$ について和をとる。
>
> **QFT へも一般化できる。**

## PBC を満たす $x(\tau)$

PBC をもつ任意の虚時間経路は、Fourier 和として書ける：

$$
x(\tau)=\frac1\beta\sum_{n=-\infty}^{+\infty}x_n\,e^{i\omega_n\tau}\qquad(\text{}x_n\text{：松原モード}),
$$

> **【松原振動数（Matsubara frequency）】**
> 
> $$x(\beta\hbar)=x(0)\ \Rightarrow\ e^{i\omega_n\beta\hbar}=1,\qquad \omega_n=\frac{2\pi n}{\beta\hbar},\quad n\in\mathbb Z .$$
>

$x(\tau)\in\mathbb R\Rightarrow x(\tau)^*=x(\tau)\Rightarrow x_n=x_{-n}^*$。$x_n=a_n+ib_n$ とおくと、$x_n=x_{-n}^*$ は $a_n=a_{-n}$、$b_n=-b_{-n}$ を意味する。

$$
x(\tau)=\frac1\beta\Big\{a_0+\sum_{n=1}^{\infty}\big[(a_n+ib_n)e^{i\omega_n\tau}+(a_n-ib_n)e^{-i\omega_n\tau}\big]\Big\},
\qquad\text{}a_0\text{：松原ゼロモード}.
$$

一般の内積は（直交性を用いて）次の形になる：

$$
\frac1\hbar\int_0^{\beta\hbar}x(\tau)y(\tau)\,d\tau=\frac1\beta\sum_{n=-\infty}^{+\infty}x_ny_{-n}=\frac1\beta\sum_nx_ny_n^* .
$$

## 虚時間経路積分による SHO の分配関数の計算

虚時間経路積分の指数部分：

$$
\mathcal Z=C\int_{\{\text{すべての }x(\tau):\,x(\beta\hbar)=x(0)\}}\mathcal D[x(\tau)]\;e^{-\frac1\hbar\int_0^{\beta\hbar}d\tau\big[\frac m2\big(\frac{dx}{d\tau}\big)^2+V(x)\big]},
$$

$$
\begin{aligned}
-\frac1\hbar\int_0^{\beta\hbar}d\tau\Big[\frac m2\Big(\frac{dx}{d\tau}\Big)^2+V(x)\Big]
&=-\frac1\hbar\int_0^{\beta\hbar}d\tau\,\frac m2\Big[\frac{dx(\tau)}{d\tau}\frac{dx(\tau)}{d\tau}+\omega^2x(\tau)x(\tau)\Big]
\qquad\text{{（内積とみなす）}}\\
&=-\frac{m}{2\beta}\sum_{n=-\infty}^{+\infty}\big[i\omega_n\,i\omega_{-n}+\omega^2\big]x_nx_{-n}
\qquad\text{（ }e^{i\omega_n\tau}\text{ で展開）}\\
&=-\frac{m}{2\beta}\sum_{n=-\infty}^{+\infty}(\omega_n^2+\omega^2)(a_n^2+b_n^2)\\
&=-\frac{m}{2\beta}\omega^2a_0^2-\frac m\beta\sum_{n=1}^{\infty}(\omega_n^2+\omega^2)(a_n^2+b_n^2).
\end{aligned}
$$

**積分変数の変換.**

$$
\mathcal D x(\tau)=\Big|\det\Big[\frac{\delta x(\tau)}{\delta x_n}\Big]\Big|\,da_0\prod_{n=1}^{\infty}da_n\,db_n ,
$$

異なる $x(\tau)$ についての和を、異なるモードについての積分に置き換える。$C'\equiv C\,\big|\det\big[\frac{\delta x(\tau)}{\delta x_n}\big]\big|$ とおく。これは $V(x)$ の形によらない。なぜなら $x(\tau)\sim x_n$ は PBC に由来するからである。したがって

$$
\mathcal Z=C'\int_{-\infty}^{+\infty}da_0\int_{-\infty}^{+\infty}\Big(\prod_{n=1}^{\infty}da_n\,db_n\Big)\,
e^{-\frac{m}{2\beta}\omega^2a_0^2-\frac m\beta\sum_{n=1}^{\infty}(\omega_n^2+\omega^2)(a_n^2+b_n^2)} .
$$

各積分はいずれも Gauss 積分であり、次を得る：

$$
\mathcal Z=C'\sqrt{\frac{2\pi\beta}{m\omega^2}}\;\prod_{n=1}^{\infty}\frac{\pi\beta}{m(\omega_n^2+\omega^2)},\qquad \omega_n=\frac{2\pi n}{\beta\hbar}.
$$

## 規格化定数 $C'$ の決定

$C'$ は $V(x)$ によらないので、$\omega=0$ ととってよい。このとき系は自由粒子に帰着する。しかし直接 $\omega\to0$ とすると**赤外発散**（infrared divergence）が生じる：**赤外発散の項は $\int da_0$、すなわち松原ゼロモードから来る**。そこでゼロモードについての積分を何らかの方法で正則化する：

$$
\frac{1}{\beta\hbar}\int_0^{\beta\hbar}d\tau\,x(\tau)=\frac{a_0}{\beta},
$$

これは $a_0/\beta$ が $x(\tau)$ の $\tau$ 平均であることを示している。

**ここで、系を「周期的な箱に入れる」ことで正則化できる。すなわち $x(\tau)$ の（平均）値を、ある（大きいが有限な）区間 $\Delta x$ に制限するのである** （$a_0$（平均値）について積分する際、$\Delta x$ の範囲内でのみ積分する）$\Rightarrow$ **マッチングによって $C'$ を求める**（各小区間 $\Delta x$ ごとにマッチさせる）。

**有効理論による計算：**

$$
\lim_{\omega\to0}\mathcal Z_{\text{regulated}}=C'\int_{\Delta x}da_0\int_{-\infty}^{+\infty}\Big(\prod_{n=1}^{\infty}da_n\,db_n\Big)e^{-\frac m\beta\sum_{n=1}^{\infty}\omega_n^2(a_n^2+b_n^2)}
=C'\beta\Delta x\prod_{n=1}^{\infty}\frac{\pi\beta}{m\omega_n^2}.
$$

**完全な理論による計算**（本物の自由粒子）：

$$
\begin{aligned}
\lim_{\omega\to0}\mathcal Z_{\text{regulated}}&=\int_{\Delta x}dx\,\langle x|e^{-\beta\hat P^2/2m}|x\rangle
=\int_{\Delta x}dx\int_{-\infty}^{+\infty}dp\,e^{-\beta p^2/2m}\langle x|p\rangle\langle p|x\rangle\\
&=\int_{\Delta x}dx\sqrt{\frac{2\pi m}{\beta}}\Big(\frac{1}{\sqrt{2\pi\hbar}}e^{ipx/\hbar}\Big)\Big(\frac{1}{\sqrt{2\pi\hbar}}e^{-ipx/\hbar}\Big)
=\frac{\Delta x}{2\pi\hbar}\sqrt{\frac{2\pi m}{\beta}} .
\end{aligned}
$$

両式を等しいとおくと、

$$
C'=\frac{1}{2\pi\hbar\beta}\sqrt{\frac{2\pi m}{\beta}}\prod_{n=1}^{\infty}\frac{m\omega_n^2}{\pi\beta}\qquad\text{（紫外）}.
$$

$C'$ が決まったので、完全な分配関数を書き下せる：

> **【SHO の分配関数（虚時間経路積分）】**
> 
> $$\mathcal Z=\frac{1}{\beta\hbar\omega}\prod_{n=1}^{\infty}\frac{\omega_n^2}{\omega_n^2+\omega^2} =\frac{1}{\beta\hbar\omega}\,\frac{1}{\prod_{n=1}^{\infty}\Big[1+\frac{(\beta\hbar\omega/2\pi)^2}{n^2}\Big]} .$$
>
> $\prod_{n=1}^{\infty}\big(1+\frac{x^2}{n^2}\big)=\frac{\sinh\pi x}{\pi x}$ より、エネルギー基底を用いた場合と同じ結果が得られる。
>

一般に一体問題の $\mathcal Z$ は $m$、$T$ の有限な関数であるが、QFT では UV 発散に出会うことになる。

## 2.3　中性スカラー場

正準量子化：

$$
\phi(\vec x,t)=\sum_{\vec k}a_{\vec k}e^{-i(E_kt-\vec k\cdot\vec x)}+a_{\vec k}^*e^{i(E_kt-\vec k\cdot\vec x)},\qquad
E_k=\sqrt{\vec k^2+m^2}\ \text{（相対論的分散関係）},
$$

$$
\hat\phi(\vec x,t)=\sum_{\vec k}\hat a_{\vec k}e^{-i(E_kt-\vec k\cdot\vec x)}+\hat a_{\vec k}^\dagger e^{i(E_kt-\vec k\cdot\vec x)}\quad(\text{}\hat a_{\vec k}\text{ はボソンの交換関係を満たす}),
\qquad \hat H=\sum_{\vec k}E_k\Big(\frac12+\hat a_{\vec k}^\dagger\hat a_{\vec k}\Big).
$$

SHO と同様にして分配関数を求められる：

$$
\mathcal Z_0=\prod_{\vec k}\sum_{n_k=0}^{\infty}\langle n_k|e^{-\beta\hat H}|n_k\rangle=\prod_{\vec k}\frac{e^{-\beta E_k/2}}{1-e^{-\beta E_k}},
\qquad
\ln\mathcal Z_0=-\sum_{\vec k}\Big[\frac{\beta E_k}{2}+\ln\big(1-e^{-\beta E_k}\big)\Big].
$$

Schrödinger 描像における場の演算子：$\hat\phi(\vec x,t=0)\equiv\hat\phi(\vec x,0)$、

$$
\hat\phi(\vec x,0)|\phi_0\rangle=\phi_0(\vec x)\,|\phi_0(\vec x)\rangle ,
$$

$\phi_0(\vec x)$ は固有値（**$t=0$ における波動関数**）、$|\phi_0\rangle$ は固有状態である。

$$
\int\prod_{\vec x}d\phi_0(\vec x)\,|\phi_0(\vec x)\rangle\langle\phi_0(\vec x)|=\hat 1
$$

すべての $\vec x$ でラベルづけされた各点で波動関数は連続的な値をとり、各 $\vec x$ ごとに完全基底がある。

直交関係：

$$
\langle\phi_a|\phi_b\rangle=\prod_{\vec x}\delta\big(\phi_a(\vec x)-\phi_b(\vec x)\big)\equiv\delta[\phi_a-\phi_b]
$$

すべての点 $\vec x$ で $\phi_a$ と $\phi_b$ の値が一致する場合に限り 0 でない。

$\{|\phi_0\rangle\}$ 基底は $x$ 表示に似ている。対応する $p$ 表示は：

$$
\pi(\vec x,t)=\frac{\partial\mathcal L}{\partial[\partial_t\phi(\vec x,t)]},
$$

Schrödinger 描像における対応する演算子 $\hat\pi(\vec x,0)$（時間によらない）：

$$
\hat\pi(\vec x,0)|\pi_0\rangle\equiv\pi_0(\vec x)|\pi_0\rangle,\qquad
\int\prod_{\vec x}\frac{d\pi_0(\vec x)}{2\pi}|\pi_0\rangle\langle\pi_0|=\hat 1,\qquad
\langle\pi_a|\pi_b\rangle=\prod_{\vec x}2\pi\,\delta\big(\pi_a(\vec x)-\pi_b(\vec x)\big).
$$

$\langle x|p\rangle$ と同様に、このとき

$$
\langle\phi_a|\pi_b\rangle=\exp\Big[i\int d\vec x\,\pi_b(\vec x)\phi_a(\vec x)\Big].
$$

**このとき $\hat x\to\hat\phi$、$\hat p\to\hat\pi$、$\vec x\Rightarrow$ 添字となる。**

$\mathcal Z=\mathrm{Tr}\,e^{-\beta(\hat H-\mu\hat N)}$ を求めるには、まず $\hat H$ を求める必要があり、そのためにはまず $\hat\pi$ を求める必要がある：

$$
\text{ラグランジアン密度 }\ \mathcal L=\mathcal L(\phi,\partial_\mu\phi)\ \longrightarrow\ \hat H\equiv\int d\vec x\,\hat{\mathcal H}(\hat\phi,\hat\pi,\nabla\hat\phi).
$$

さらに完全基底を用いて $e^{-\beta(\hat H-\mu\hat N)}$ のトレースをとれば、分配関数が得られる：

$$
\mathcal Z\equiv\mathrm{Tr}\,e^{-\beta\hat H}=\int\prod_{\vec x\in V}d\phi_0(\vec x)\,\langle\phi_0|e^{-\beta\hat H}|\phi_0\rangle ,
$$

これは遷移振幅 $\langle\phi_f|e^{-i\hat H(t_f-t_i)}|\phi_i\rangle$ と形がよく似ている。

## 参考文献

1.  何联毅（Lianyi He）. Finite Temperature Field Theory（课程录像）. 清华大学; bilibili BV12b4y1t7Sg.
