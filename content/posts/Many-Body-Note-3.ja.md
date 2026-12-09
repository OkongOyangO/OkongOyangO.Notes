---
title: "😖量子多体ノート(3)｜相互作用系のグリーン関数の近似法"
date: 2022-04-14T09:11:16+08:00
draft: false
math: true
tags: ["Many-Body Physics", "Green's Function", "Condensed Matter", "Handwritten Notes"]
categories: ["Physics Notes"]
---

前の 2 回の内容に続いて、今回はグリーン関数を使って相互作用のある、より現実的な例を計算する。

<!--more-->

[量子多体ノート(1)｜線形応答とグリーン関数]({{< relref "/posts/Many-Body-Note-1.md" >}})

[量子多体ノート(2)｜グリーン関数で多体系を解く]({{< relref "/posts/Many-Body-Note-2.md" >}})

本稿では、いくつかの近似法を用いて相互作用系のグリーン関数を求める方法を述べる。ポイントは近似によって EOM を自己無撞着かつ可解にすることであり、特に Hubbard 模型の強磁性／反強磁性の性質に注目する。

本ノートは主に Wolfgang の多体物理の教科書の第 4 章第 1 節を参考に（抜粋）している。

グリーン関数の EOM とスペクトル定理（Spectral Theorem）を使えば、<...> のような形のアンサンブル平均を直接計算するのを避けられることがわかった。相関関数をうまく選びさえすれば、欲しい物理量が求まるのである。この後の摂動論の章では、QFT の Wick の定理と Feynman 図を使って <...> のような形のアンサンブル平均を力ずくで展開して求める方法を見ていく。乞うご期待～

**手書き原稿（PDF）：**[manybody_03_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/manybody_03/manybody_03_handwritten.pdf)

**LaTeX 組版版（PDF）：**[manybody_03_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/manybody_03/manybody_03_latex.pdf)

> 原文は知乎（中国語）に掲載：<https://zhuanlan.zhihu.com/p/498222996>

---

## Chap. 4　相互作用する粒子系

相互作用（interaction）のある、より現実的な多体問題を調べ、解ける方法を探す。

## 4.1　固体中の電子

（Hubbard 模型を考える）Wannier 表示を用いる（オンサイト斥力を表すため）。

> **【Hubbard 模型】**
> 
> $$\mathcal H=\sum_{ij\sigma}(T_{ij}-\mu\delta_{ij})\,a_{i\sigma}^\dagger a_{j\sigma}+\frac12U\sum_{i\sigma}n_{i\sigma}n_{i-\sigma}.$$
>

**Wannier GF**（Wannier グリーン関数）と**高次 GF**（higher-order GF）：

$$
G^\alpha_{ij\sigma}(E)=\langle\!\langle a_{i\sigma};\,a_{j\sigma}^\dagger\rangle\!\rangle^\alpha_E,\qquad
\Gamma^\alpha_{ilm;j\sigma}(E)=\langle\!\langle a_{i{-\sigma}}^\dagger a_{l{-\sigma}}a_{m\sigma};\,a_{j\sigma}^\dagger\rangle\!\rangle^\alpha_E .
$$

1 電子 GF（one-$e^-$ GF）の EOM：

$$
(E+\mu)\,G^\alpha_{ij\sigma}(E)=\hbar\delta_{ij}+\sum_m T_{im}G^\alpha_{mj\sigma}(E)+U\,\Gamma^\alpha_{iii;j\sigma}(E).
$$

1 電子 GF（one-$e^-$ GF）を解くには、高次 GF の EOM も（打ち切るまで）書き下す必要がある：

$$
\begin{aligned}
(E+\mu-U)\,\Gamma^\alpha_{iii;j\sigma}(E)&=\hbar\delta_{ij}\langle n_{i{-\sigma}}\rangle\\
&\quad+\sum_m T_{im}\big\{\Gamma^\alpha_{iim;j\sigma}(E)+\Gamma^\alpha_{imi;j\sigma}(E)-\Gamma^\alpha_{mii;j\sigma}(E)\big\}.
\end{aligned}
$$

厳密に解ける！

**例 1** 無限に狭いバンドの Hubbard 模型（厳密に解ける）

$$
\varepsilon(\vec k)\equiv T_0\iff T_{ij}=T_0\,\delta_{ij}.
$$

すると

$$
(E+\mu-U-T_0)\,\Gamma^\alpha_{iii;j\sigma}(E)=\hbar\delta_{ij}\langle n_{-\sigma}\rangle\qquad\text{（それ自体で閉じる！）},
$$

したがって

$$
G^{\mathrm{ret}}_{ii\sigma}(E)=\frac{\hbar\big(1-\langle n_{-\sigma}\rangle\big)}{E-(T_0-\mu)+i0^+}+\frac{\hbar\langle n_{-\sigma}\rangle}{E-(T_0+U-\mu)+i0^+}.
$$

$G^{\mathrm{ret}}_{ii\sigma}(E)$ には 2 つの極があることがわかる $\Rightarrow$ これはエネルギー準位の分裂に対応し、その差はちょうど $U$ である。また各準位の重みは温度に依存する（$\langle n_{-\sigma}\rangle$ からわかる）：

$$
E_{1\sigma}=E_{1-\sigma}=T_0-\mu,\qquad E_{2\sigma}=E_{2-\sigma}=T_0-\mu+U .
$$

**スペクトル密度**（spectral density）（DOS を反映する）：

$$
S_{ii\sigma}(E)=\hbar\sum_{j=1}^{2}\alpha_{j\sigma}\,\delta(E-E_{j\sigma}),\qquad \alpha_{1\sigma}=1-\langle n_{-\sigma}\rangle,\quad \alpha_{2\sigma}=\langle n_{-\sigma}\rangle .
$$

$\Downarrow$ DOS（サイトは全部で $N$ 個あり、$\frac1N$ と相殺する）：

$$
\rho_\sigma(E)=\frac{1}{N\hbar}\sum_i S_{ii\sigma}(E-\mu)=\frac1\hbar S_{ii\sigma}(E-\mu)
=\big(1-\langle n_{-\sigma}\rangle\big)\,\delta(E-T_0)+\langle n_{-\sigma}\rangle\,\delta\big(E-(T_0+U)\big).
$$

状態は $T_0$ と $T_0+U$ にのみ存在する。

完全に決定するには、期待値 $\langle n_\sigma\rangle$ も求める必要がある（やはりスペクトル定理を使う）：

$$
\begin{aligned}
\langle n_{-\sigma}\rangle&=\frac1\hbar\int_{-\infty}^{+\infty}\!dE\;S_{ii-\sigma}(E)\big[e^{\beta E}+1\big]^{-1}
=\big(1-\langle n_\sigma\rangle\big)f_-(T_0)+\langle n_\sigma\rangle f_-(T_0+U)\\
&=\frac{f_-(T_0)}{1+f_-(T_0)-f_-(T_0+U)} .
\end{aligned}
$$

> **【狭バンド極限の完全な解】**
> 
> $$\begin{aligned} \rho_\sigma(E)=\rho_{-\sigma}(E)=\frac{1}{1+f_-(T_0)-f_-(T_0+U)}\Big\{&\big(1-f_-(T_0+U)\big)\,\delta(E-T_0)\\ &+f_-(T_0)\,\delta(E-T_0-U)\Big\}. \end{aligned}$$
>
> スピンに依存しない $\Rightarrow$ $\langle n_\sigma\rangle=\langle n_{-\sigma}\rangle=\frac12 n$ であり、**自発磁化は生じない**。
>

## Hartree–Fock 近似 + Hubbard $\Rightarrow$ Stoner 模型

**Hartree–Fock 近似**（Hartree–Fock approximation, HFA）の本質は平均場近似であり、ゆらぎを無視することである：

$$
AB=\underbrace{(A-\langle A\rangle)(B-\langle B\rangle)}_{\text{ゆらぎ部分}}+A\langle B\rangle+\langle A\rangle B-\langle A\rangle\langle B\rangle
\ \simeq\ A\langle B\rangle+\langle A\rangle B-\langle A\rangle\langle B\rangle .
$$

これにより高次 GF $\Gamma^\alpha_{iii;j\sigma}(E)$ は次のように近似される

$$
a_{i\sigma}n_{i{-\sigma}}\ \xrightarrow{\ \text{HFA}\ }\ a_{i\sigma}\langle n_{-\sigma}\rangle+\langle a_{i\sigma}\rangle n_{i{-\sigma}}-\langle a_{i\sigma}\rangle\langle n_{-\sigma}\rangle
$$

（並進対称性により $\langle n_{i{-\sigma}}\rangle=\langle n_{-\sigma}\rangle$）：

> **【HFA による打ち切り】**
> 
> $$\Gamma^\alpha_{iii;j\sigma}(E)\ \xrightarrow{\ \text{HFA}\ }\ \langle n_{-\sigma}\rangle\,G^\alpha_{ij\sigma}(E)\qquad\text{（EOM の連鎖を直接打ち切る）}$$
>

したがって HFA での EOM は

$$
\big(E+\mu-U\langle n_{-\sigma}\rangle\big)\,G^\alpha_{ij\sigma}(E)=\hbar\delta_{ij}+\sum_m T_{im}G^\alpha_{mj\sigma}(E).
$$

$\Downarrow$ $k$ 空間へ Fourier 変換：

> **【HFA での GF】**
> 
> $$G_{\vec k\sigma}(E)=\frac{\hbar}{E-\big(\varepsilon(\vec k)+U\langle n_{-\sigma}\rangle-\mu\big)}=G^{(0)}_{\vec k\sigma}\big(E-U\langle n_{-\sigma}\rangle\big).$$
>
> $U\langle n_{-\sigma}\rangle$ は**自己エネルギー**（self-energy）$\Sigma_\sigma$ の役割を果たす。形は Bloch GF と同じだが、くりこまれたエネルギーが入っていることを示している。
>

磁化と粒子密度を使うことができる

$$
m=\tfrac12\big(\langle n_\uparrow\rangle-\langle n_\downarrow\rangle\big),\qquad n=\langle n_\uparrow\rangle+\langle n_\downarrow\rangle .
$$

準粒子（QP）エネルギー（$n,m$ で書き直した）：

$$
E_\sigma(\vec k)=\big(\varepsilon(\vec k)+\tfrac12Un\big)-z_\sigma mU,\qquad z_\uparrow=+1,\ z_\downarrow=-1;\qquad \tfrac12Un-z_\sigma mU=U\langle n_{-\sigma}\rangle .
$$

$G_{\vec k\sigma}(E)$ から $S_{\vec k\sigma}(E)=\hbar\,\delta\big(E-\varepsilon(\vec k)-U\langle n_{-\sigma}\rangle+\mu\big)$ が得られる。スペクトル定理を用いると：

$$
\begin{aligned}
\langle n_{-\sigma}\rangle&=\frac1N\sum_i\langle n_{i{-\sigma}}\rangle=\frac1N\sum_{\vec k}\langle a^\dagger_{\vec k{-\sigma}}a_{\vec k{-\sigma}}\rangle
=\frac1N\sum_{\vec k}\frac1\hbar\int_{-\infty}^{+\infty}\!dE\,f_-(E)\,S_{\vec k{-\sigma}}(E-\mu)\\
&=\frac1N\sum_{\vec k}\frac{1}{1+e^{\beta(\varepsilon(\vec k)+U\langle n_\sigma\rangle-\mu)}},
\end{aligned}
$$

これが $\langle n_{-\sigma}\rangle$ と $\langle n_\sigma\rangle$ の関係を与える。$\Downarrow$ $n,m$ についての自己無撞着方程式に書き直す：

> **【Stoner 模型の自己無撞着方程式】**
> 
> $$\begin{cases} m=\dfrac12\sinh(\beta Um)\,\dfrac1N\displaystyle\sum_{\vec k}g_{\vec k}(\beta,n,m),\\[2mm] n=\dfrac1N\displaystyle\sum_{\vec k}\Big\{\exp\!\big[-\beta\big(\varepsilon(\vec k)+\tfrac12Un-\mu\big)\big]+\cosh(\beta Um)\Big\}\,g_{\vec k}(\beta,n,m), \end{cases}$$
> 
> $$g_{\vec k}(\beta,n,m)=\Big\{\cosh(\beta Um)+\cosh\big[\beta\big(\varepsilon(\vec k)+\tfrac12Un-\mu\big)\big]\Big\}^{-1}.$$
>

$m=0$ は常に解である。$m\neq0$ の解を探すため、$\rho_0(E)=\frac1N\sum_{\vec k}\delta(E-\varepsilon(\vec k))$ を用いて書き直す：

$$
\frac1N\sum_{\vec k}g_{\vec k}(\beta,n,m)=\int_{-\infty}^{+\infty}\!dx\,\rho_0(x)\Big\{\cosh(\beta Um)+\cosh\big[\beta\big(x+\tfrac12Un-\mu\big)\big]\Big\}^{-1}.
$$

**高温で自発磁化はあるか？** $T\to\infty\iff\beta\to0$ とし、$\sinh x\approx x+\frac1{3!}x^3+\cdots$、$\cosh x=1+\frac1{2!}x^2+\cdots$ を用いると：

$$
\frac1N\sum_{\vec k}g_{\vec k}(\beta,n,m)\ \xrightarrow{\ T\to\infty\ }\ \frac12\int_{-\infty}^{+\infty}\!dx\,\rho_0(x)=\frac12 .
$$

これに対応して自己無撞着方程式は $m\to\frac14\beta Um$ となり、解は $m=0$ のみである。答え：高温極限では自発磁化はない。

それでも強磁性が存在するのであれば、**臨界温度**（キュリー温度）$T_c$ があるはずである。$T\xrightarrow{\;<\;}T_c$ のとき $m\approx0$（ただし $m\neq0$）となるはずなので、

$$
1\approx\frac12\beta_cU\int_{-\infty}^{+\infty}\!dx\,\frac{\rho_0(x)}{1+\cosh\big(\beta_c(x+\frac12Un-\mu)\big)} .
$$

自発磁化が存在するなら $T_c>0$ でなければならず、その臨界は $T_c=0^+$ である。

$\displaystyle\delta(x)=\lim_{\beta\to\infty}\frac{\beta}{2\big(1+\cosh(\beta x)\big)}$ を用いると、$T_c=0^+$ のとき

$$
1\approx U\rho_0\big(\mu-\tfrac12Un\big).
$$

$T\approx0$ では $\mu=E_F$ である。$E_\sigma(\vec k)=\varepsilon(\vec k)+\frac12Un-z_\sigma mU$（$m\approx0$）より $E_F=\varepsilon_F+\frac12Un$ であり、$\varepsilon_F$ は自由電子ガスの Fermi エネルギーである。代入すると $1\approx U\rho_0(\varepsilon_F)$。こうして次を得る

> **【Stoner 判定条件】**
> 
> $$1\le U\rho_0(\varepsilon_F)$$
>
> この条件を満たすときにのみ自発磁化が生じうる。
>

------------------------------------------------------------------------

ここで準粒子エネルギー $E_\sigma(\vec k)=\big(\varepsilon(\vec k)+\frac12Un\big)-z_\sigma mU$（$z_\uparrow=+1$、$z_\downarrow=-1$、すなわち $z_\sigma=\pm1$）に戻る。Stoner 判定条件を満たせば $m\neq0$ がありうる $\Rightarrow$ 温度に依存する交換分裂：

$$
\Delta E_{\mathrm{ex}}=2Um .
$$

現在の理論では $\vec k$ に依存しない（$k$ 非依存）。

![図 1](/posts/many-body-note-3/fig_1.png)

$(\vec k,\sigma)\Rightarrow(\vec k+\vec q,\sigma')$ の励起を考えると：

$$
\Delta E_{\sigma\sigma'}(\vec k;\vec q)=\varepsilon(\vec k+\vec q)-\varepsilon(\vec k)+mU(z_\sigma-z_{\sigma'})\qquad\text{（スピン反転があれば最後の項は非ゼロ）}.
$$

**(1) スピン反転なし.** $\varepsilon(\vec k)=\dfrac{\hbar^2k^2}{2m^*}$ と近似すると

$$
\Delta E_{\max}=\frac{\hbar^2}{2m^*}\big(q^2+2k_F|\vec q|\big),\qquad
\Delta E_{\min}=\begin{cases}\dfrac{\hbar^2}{2m^*}\big(q^2-2k_F|\vec q|\big), & |\vec q|>2k_F,\\[2mm] 0, & \text{otherwise}.\end{cases}
$$

![図 2](/posts/many-body-note-3/fig_2.png)

*図中の表記：激发能谱 = 励起スペクトル*

**(2) スピン反転あり.**

$$
\Delta E_{\uparrow\downarrow}(\vec k;\vec q)=\varepsilon(\vec k+\vec q)-\varepsilon(\vec k)+2Um .
$$

(i) 強い強磁性（strong FM、$2Um>\varepsilon_F$）と (ii) 弱い強磁性（weak FM、$2Um<\varepsilon_F$）とで、励起スペクトルが異なる：

![図 3](/posts/many-body-note-3/fig_3.png)

## 4.1.3　電子相関

実は、$\Gamma$ に HFA を施すのは、相互作用に直接 HFA を施すのと同じ効果をもつ $\Rightarrow$ そのまま Stoner 模型になる：

$$
\mathcal H\ \xrightarrow{\ \text{HFA}\ }\ \mathcal H_S=\sum_{ij\sigma}\Big(T_{ij}+\big(U\langle n_{-\sigma}\rangle-\mu\big)\delta_{ij}\Big)a^\dagger_{i\sigma}a_{j\sigma}.
$$

**GF の階層をもっと後で打ち切れば、より多くの情報が得られるかもしれない。**

**復習.** $G^\alpha_{ij\sigma}(E)=\langle\!\langle a_{i\sigma};\,a^\dagger_{j\sigma}\rangle\!\rangle^\alpha_E$ の EOM：

$$
(E+\mu)\,G^\alpha_{ij\sigma}(E)=\hbar\delta_{ij}+\sum_m T_{im}G^\alpha_{mj\sigma}(E)+U\,\Gamma^\alpha_{iii;j\sigma}(E).
$$

2 次 GF：$\Gamma^\alpha_{ilm;j\sigma}(E)=\langle\!\langle a^\dagger_{i{-\sigma}}a_{l{-\sigma}}a_{m\sigma};\,a^\dagger_{j\sigma}\rangle\!\rangle^\alpha_E$、その EOM：

$$
(E+\mu-U)\,\Gamma^\alpha_{iii;j\sigma}(E)=\hbar\delta_{ij}\langle n_{i{-\sigma}}\rangle+\sum_m T_{im}\big\{\Gamma^\alpha_{iim;j\sigma}(E)+\Gamma^\alpha_{imi;j\sigma}(E)-\Gamma^\alpha_{mii;j\sigma}(E)\big\}.
$$

**これまでの HFA.** $G^\alpha_{ij\sigma}(E)=\langle\!\langle a_{i\sigma};\,a^\dagger_{j\sigma}\rangle\!\rangle^\alpha_E$ の EOM：

$$
(E+\mu)\,G^\alpha_{ij\sigma}(E)=\hbar\delta_{ij}+\sum_m T_{im}G^\alpha_{mj\sigma}(E)+U\,\Gamma^\alpha_{iii;j\sigma}(E).
$$

2 次 GF：$\Gamma^\alpha_{ilm;j\sigma}(E)=\langle\!\langle a^\dagger_{i{-\sigma}}a_{l{-\sigma}}a_{m\sigma};\,a^\dagger_{j\sigma}\rangle\!\rangle^\alpha_E$ $\Leftarrow$ HFA を施す：$\Gamma^\alpha_{iii;j\sigma}(E)\to\langle n_{i{-\sigma}}\rangle G^\alpha_{ij\sigma}(E)$ とし、$G$ の EOM に代入する。その EOM：

$$
(E+\mu-U)\,\Gamma^\alpha_{iii;j\sigma}(E)=\hbar\delta_{ij}\langle n_{i{-\sigma}}\rangle+\sum_m T_{im}\big\{\Gamma^\alpha_{iim;j\sigma}(E)+\Gamma^\alpha_{imi;j\sigma}(E)-\Gamma^\alpha_{mii;j\sigma}(E)\big\}.
$$

**今回の HFA.** $G^\alpha_{ij\sigma}(E)=\langle\!\langle a_{i\sigma};\,a^\dagger_{j\sigma}\rangle\!\rangle^\alpha_E$ の EOM：

$$
(E+\mu)\,G^\alpha_{ij\sigma}(E)=\hbar\delta_{ij}+\sum_m T_{im}G^\alpha_{mj\sigma}(E)+U\,\Gamma^\alpha_{iii;j\sigma}(E).
$$

2 次 GF：$\Gamma^\alpha_{ilm;j\sigma}(E)=\langle\!\langle a^\dagger_{i{-\sigma}}a_{l{-\sigma}}a_{m\sigma};\,a^\dagger_{j\sigma}\rangle\!\rangle^\alpha_E$、その EOM：

$$
(E+\mu-U)\,\Gamma^\alpha_{iii;j\sigma}(E)=\hbar\delta_{ij}\langle n_{i{-\sigma}}\rangle+\sum_m T_{im}\big\{\Gamma^\alpha_{iim;j\sigma}(E)+\Gamma^\alpha_{imi;j\sigma}(E)-\Gamma^\alpha_{mii;j\sigma}(E)\big\},
$$

右辺の波括弧内の 3 項（$i\neq m$）に Hartree–Fock 近似を施す：

$$
\begin{aligned}
\Gamma^\alpha_{iim;j\sigma}&\xrightarrow{\ i\neq m\ }\langle n_{i{-\sigma}}\rangle G^\alpha_{mj\sigma}(E),\\
\Gamma^\alpha_{imi;j\sigma}&\xrightarrow{\ i\neq m\ }\langle a^\dagger_{i{-\sigma}}a_{m{-\sigma}}\rangle G^\alpha_{ij\sigma}(E),\\
\Gamma^\alpha_{mii;j\sigma}&\xrightarrow{\ i\neq m\ }\langle a^\dagger_{m{-\sigma}}a_{i{-\sigma}}\rangle G^\alpha_{ij\sigma}(E).
\end{aligned}
$$

こうすると $U\to0$ のバンド極限（以前はこの極限しか再現できなかった）だけでなく、$\varepsilon(\vec k)\to T_0$ の原子極限も再現できる。このとき解は

> **【Hubbard 解（より後での打ち切り）】**
> 
> $$\Sigma_\sigma(E)=U\langle n_{-\sigma}\rangle\frac{E+\mu-T_0}{E+\mu-U\big(1-\langle n_{-\sigma}\rangle\big)-T_0}\ \in\mathbb R,$$
> 
> $$\text{GF:}\quad G_{\vec k\sigma}(E)=\hbar\big[E-\big(\varepsilon(\vec k)-\mu+\Sigma_\sigma(E)\big)\big]^{-1},\qquad \text{DOS:}\quad \rho_\sigma(E)=\rho_0\big(E-\Sigma_\sigma(E-\mu)\big).$$
>

このとき $E-\Sigma_\sigma(E-\mu)$ は極をもつ $\Rightarrow$ バンド分裂（Chap. 3 の最後で触れた）。

しかし、これでもまだ現実とはずれがある：

- 現実：$U/\text{band width}\downarrow$ $\Rightarrow$ サブバンドが重なる；

- ここでの理論：$E-\Sigma_\sigma(E-\mu)$ が常に極をもつため、決して重ならない。

**平坦バンド $W\to0$ の極限で計算しているので、$U/W\sim1$ では破綻する。**

## 4.1.4　内挿法（The Interpolation Method）

1 粒子の場合を見てみよう：

$$
\mathcal H_0=\sum_{\vec k\sigma}\big(\varepsilon(\vec k)-\mu\big)a^\dagger_{\vec k\sigma}a_{\vec k\sigma}\equiv\sum_{ij\sigma}(T_{ij}-\mu\delta_{ij})\,a^\dagger_{i\sigma}a_{j\sigma}.
$$

- 原子極限：$\mathcal H_{00}=\sum_{i\sigma}(T_0-\mu)\,a^\dagger_{i\sigma}a_{i\sigma}$、対応する 1 粒子 GF は重心（centroid）GF：$G_{00\sigma}(E)=\hbar\,(E-T_0+\mu)^{-1}$。

- 一般の 1 粒子 GF：

$$
G^{(0)}_{\vec k\sigma}(E)=\hbar\big(E-\varepsilon(\vec k)+\mu\big)^{-1}=\hbar\big(\hbar G_{00\sigma}^{-1}(E)+T_0-\varepsilon(\vec k)\big)^{-1}.
$$

$\Downarrow$ 一般化：

> **【内挿法】**
> 
> $$G_{\vec k\sigma}(E)=\hbar\big[\hbar G_{0\sigma}^{-1}(E)+T_0-\varepsilon(\vec k)\big]^{-1},$$
>
> ここで $G_{0\sigma}$ は原子極限の GF である。対応する準粒子 DOS は
> 
> $$\rho_\sigma(E)=\rho_0\big[\hbar G_{0\sigma}^{-1}(E-\mu)+T_0\big].$$
>

Hubbard 模型に適用すると：

$$
\begin{aligned}
\hbar G_{0\sigma}^{-1}(E)&=(E-T_0+\mu)\left(1-\frac{U\langle n_{-\sigma}\rangle}{E-T_0+\mu-U\big(1-\langle n_{-\sigma}\rangle\big)}\right)=E+\mu-T_0-\Sigma_\sigma(E),\\
G_{\vec k\sigma}(E)&=\hbar\big[E+\mu-\varepsilon(\vec k)-\Sigma_\sigma(E)\big]^{-1}.
\end{aligned}
$$

バンド極限でも原子極限でも成り立つ。

## 4.1.5　モーメント法

Stoner：弱すぎる；Hubbard 解：制約が強すぎる。

> **【スペクトルモーメント】**
> 
> $$M^{(n)}_{\vec k\sigma}=\frac1\hbar\int_{-\infty}^{+\infty}\!dE\,E^n\,S_{\vec k\sigma}(E),\qquad n=0,1,2,\dots$$
>
> 一方で
> 
> $$M^{(n)}_{\vec k\sigma}=\frac1N\sum_{ij}e^{-i\vec k\cdot(\vec R_i-\vec R_j)}\Big\langle\Big[\big[\cdots[a_{i\sigma},\mathcal H]_-,\cdots,\mathcal H\big]_-,\ \big[\mathcal H,\cdots,[\mathcal H,a^\dagger_{j\sigma}]_-\cdots\big]_-\Big]_+\Big\rangle .$$
>

後者は厳密に計算できるが、一般には最初の $n$ 個（有限個）しか計算できない（$S_{\vec k\sigma}(E)$ の情報を反映している？）

$S_{\vec k\sigma}(E)$ の関数形（$n$ 個のパラメータ）を仮定する $\Rightarrow$ 自己無撞着方程式 $M^{(n)}_{\vec k\sigma}=\frac1\hbar\int_{-\infty}^{+\infty}dE\,E^nS_{\vec k\sigma}(E)$ を立て、未定パラメータを求める。

**例 2** Hubbard 模型　次の関数形を採用する

$$
S_{\vec k\sigma}(E)=\hbar\sum_{j=1}^{n_0}\alpha_{j\sigma}(\vec k)\,\delta\big(E+\mu-E_{j\sigma}(\vec k)\big)
$$

ここで $n_0$ は準粒子の極の個数である。Hubbard 模型では一般に 2 本のバンドに分裂する $\Rightarrow$ 未定パラメータ（$n_0=2$）は $\{\alpha_{j\sigma}(\vec k),E_{j\sigma}(\vec k)\}_{j=1}^{n_0}$ で、全部で $2n_0=4$ 個ある。あとは上の交換子の表式で最初の 4 つのモーメントを求め、自己無撞着方程式を立てて解けばよい。

## 4.1.6　ちょうど半充填の系

![図 4](/posts/many-body-note-3/fig_4.png)

*図中の表記：有 = ある、等现象 = などの現象*

**Q：** 半充填の Hubbard 模型 $\approx$ Heisenberg 模型？**（特に反強磁性（AFM）基底状態）**

局在した半充填状態を出発点として摂動を加える（$n=1$、$U/W\gg1$）：

$$
H=H_0+H_1,\qquad H_0=T_0\sum_{i\sigma}n_{i\sigma}+\frac12U\sum_{i\sigma}n_{i\sigma}n_{i-\sigma},\qquad H_1=\sum_{ij\sigma}^{i\neq j}T_{ij}\,a^\dagger_{i\sigma}a_{j\sigma}.
$$

$d$：二重占有サイトの数 $\Rightarrow$ （$H_0$ にとって）縮退した配置が多数対応し、それらをギリシャ文字 $\alpha,\beta,\gamma$ で $|d\alpha\rangle$ と標識する：

$$
H_0|d\alpha\rangle^{(0)}=E^{(0)}_d|d\alpha\rangle^{(0)}=(NT_0+dU)\,|d\alpha\rangle^{(0)} .
$$

$n=1$ のちょうど半充填 $\Rightarrow$ $d=0$、$|0\alpha\rangle^{(0)}$、$2^N$ 重縮退。

**1 次の縮退摂動論：**

$$
\det\Big({}^{(0)}\langle0\alpha'|H_1|0\alpha\rangle^{(0)}-E^{(1)}_0\delta_{\alpha\alpha'}\Big)=0 .
$$

$H_1$ は必ず

![図 5](/posts/many-body-note-3/fig_5.png)

のようなホッピングを起こし、$d=0\Rightarrow d=1$ となるので、1 次摂動の結果は 0 である。

**2 次摂動論：**

$$
\sum_\alpha c_\alpha\Big\{\sum_{d,\gamma}^{d\neq0}{}^{(0)}\langle0\alpha'|H_1|d\gamma\rangle^{(0)}\,{}^{(0)}\langle d\gamma|H_1|0\alpha\rangle^{(0)}\frac{1}{E^{(0)}_0-E^{(0)}_d}-E^{(2)}_0\delta_{\alpha\alpha'}\Big\}=0,
$$

ここで $c_\alpha$ は摂動を受けた固有状態の係数を与える $\Rightarrow$ 有効固有関数であり、対応する $H_{\mathrm{eff}}$ の行列要素は

$$
{}^{(0)}\langle0\alpha'|\,H_1\sum_{d,\gamma}^{d\neq0}\frac{|d\gamma\rangle^{(0)}\,{}^{(0)}\langle d\gamma|}{E^{(0)}_0-E^{(0)}_d}\,H_1|0\alpha\rangle^{(0)}=-\frac1U\,{}^{(0)}\langle0\alpha'|H_1^2|0\alpha\rangle^{(0)} .
$$

分母を外に出した：$E^{(0)}_0-E^{(0)}_1=-U$、$U=E^{(0)}_1-E^{(0)}_0$；和の中の $d=0$ も寄与しない。

$P_0$ を $d=0$ 状態への射影演算子とする、$P_0=\sum_\alpha|0\alpha\rangle^{(0)}\,{}^{(0)}\langle0\alpha|$：

$$
H_{\mathrm{eff}}=P_0\Big(-\frac{H_1^2}{U}\Big)P_0 .
$$

$H_1$ を代入すると：

$$
H_{\mathrm{eff}}=-\frac1UP_0\Big(\sum_{ij\sigma}^{i\neq j}\ \sum_{mn\sigma'}^{m\neq n}T_{ij}T_{mn}\,a^\dagger_{i\sigma}a_{j\sigma}a^\dagger_{m\sigma'}a_{n\sigma'}\Big)P_0 .
$$

$a^\dagger_{i\sigma}a_{j\sigma}a^\dagger_{m\sigma'}a_{n\sigma'}$ の作用の前後でともに $d=0$ 部分空間にあるためには、$i=n$、$j=m$ でなければならない：

$$
\begin{aligned}
\Rightarrow\ H_{\mathrm{eff}}&=-\frac1UP_0\Big(\sum_{ij\sigma\sigma'}^{i\neq j}T_{ij}T_{ji}\,a^\dagger_{i\sigma}a_{j\sigma}a^\dagger_{j\sigma'}a_{i\sigma'}\Big)P_0\\
&=-\frac1UP_0\Big(\sum_{ij\sigma\sigma'}^{i\neq j}|T_{ij}|^2\,a^\dagger_{i\sigma}a_{i\sigma'}\big(\delta_{\sigma\sigma'}-a^\dagger_{j\sigma'}a_{j\sigma}\big)\Big)P_0 &&\text{（交換関係）}\\
&=-\frac1UP_0\Big(\sum_{ij\sigma}^{i\neq j}|T_{ij}|^2\big(n_{i\sigma}-n_{i\sigma}n_{j\sigma}-a^\dagger_{i\sigma}a_{i-\sigma}a^\dagger_{j-\sigma}a_{j\sigma}\big)\Big)P_0 &&\text{（$\sigma=\sigma'$ \& $\sigma=-\sigma'$）}.
\end{aligned}
$$

スピン演算子：$S^z_i=\frac12\sum_\sigma z_\sigma n_{i\sigma}$（$z_\uparrow=+1$、$z_\downarrow=-1$）、$S^\sigma_i=a^\dagger_{i\sigma}a_{i-\sigma}$。定義を代入すると：

$$
\begin{aligned}
P_0\big(S^z_iS^z_j\big)P_0&=\frac14\sum_{\sigma\sigma'}z_\sigma z_{\sigma'}P_0(n_{i\sigma}n_{j\sigma'})P_0\\
&=\frac14\sum_\sigma\Big\{\underbrace{P_0(n_{i\sigma}n_{j\sigma})P_0}_{\sigma=\sigma'}-\underbrace{P_0(n_{i\sigma}n_{j-\sigma})P_0}_{\sigma=-\sigma'}\Big\}\\
&=\frac14\sum_\sigma\Big\{P_0(n_{i\sigma}n_{j\sigma})P_0-P_0\big[n_{i\sigma}(1-n_{j\sigma})\big]P_0\Big\} &&\text{（}d=0\text{ の部分空間内）}\\
&=\frac12P_0\Big\{\sum_\sigma n_{i\sigma}n_{j\sigma}\Big\}P_0-\frac14P_0\Big\{\sum_\sigma n_{i\sigma}\Big\}P_0\\
&=\frac12P_0\Big\{\sum_\sigma n_{i\sigma}n_{j\sigma}\Big\}P_0-\frac14P_0^2 &&\text{（}d=0\Rightarrow\textstyle\sum_\sigma n_{i\sigma}=1\text{）}.
\end{aligned}
$$

$$
\begin{aligned}
\Rightarrow\ &P_0\Big\{\sum_\sigma n_{i\sigma}n_{j\sigma}\Big\}P_0=P_0\Big\{2S^z_iS^z_j+\tfrac12\Big\}P_0,\\
\Rightarrow\ &P_0\Big\{\sum_\sigma a^\dagger_{i\sigma}a_{i-\sigma}a^\dagger_{j-\sigma}a_{j\sigma}\Big\}P_0=P_0\Big\{\sum_\sigma S^\sigma_iS^{-\sigma}_j\Big\}P_0=P_0\big\{2S^x_iS^x_j+2S^y_iS^y_j\big\}P_0,
\end{aligned}
$$

ここで $S^+_i=S^x_i+iS^y_i$、$S^-_j=S^x_j-iS^y_j$。以上をまとめると

> **【半充填 Hubbard 模型の有効ハミルトニアン】**
> 
> $$H_{\mathrm{eff}}=P_0\Big\{\sum_{ij}^{i\neq j}\frac{|T_{ij}|^2}{U}\big(2\vec S_i\cdot\vec S_j-\tfrac12\big)\Big\}P_0 .$$
>
> $J_{ij}=-2\dfrac{|T_{ij}|^2}{U}<0$ とおけば、Heisenberg 模型と等価になる：
> 
> $$\mathcal H_H=-\sum_{ij}J_{ij}\,\vec S_i\cdot\vec S_j,\qquad \text{一般に } T_{ij}\neq0 \text{ となるのは } \langle ij\rangle .$$
>

- $H_0$：各サイトに向きの任意なスピンが 1 個ずつある $\Rightarrow$ 基底状態（GS）；

- $H_1$：最近接（n.n.）間の仮想ホッピングができるほうがエネルギーが低い $\Rightarrow$ **反強磁性（AFM）**。

さらに $J_{ij}=-2|T_{ij}|^2/U<0$ であることも、反強磁性の基底状態を与える。

## 参考文献

1. Wolfgang Nolting. *Fundamentals of Many-body Physics: Principles and Methods*. Berlin: Springer, 2009. Ch. 4.1 (Electrons in solids).
