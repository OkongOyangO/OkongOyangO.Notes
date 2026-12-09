---
title: "😭場の量子論ノート(2)｜相互作用する系、ウィックの定理とファインマン図"
date: 2022-04-11T21:12:47+08:00
draft: false
math: true
tags: ["Quantum Field Theory", "Feynman Diagrams", "Handwritten Notes"]
categories: ["Physics Notes"]
---

n 回目の速習で、ついにファインマン図までたどり着いた。やったー！

<!--more-->

本節では、すでに厳密に解いた自由場のファインマン伝播子（Feynman Propagator）を用いて、相互作用する系のファインマン伝播子を摂動的に展開したい。ここでの摂動展開には Dirac（相互作用）描像における Dyson 方程式を用いる。展開した各項はウィックの定理で縮約（contraction）をとることで計算でき、この縮約の過程はファインマン図（Feynman Diagram）として図示できる。あとは相互作用ごとに対応するファインマン則（Feynman Rule）を与えれば、展開の手続きを簡略化できる～

ファインマン図では真空ループ（vacuum loop）などの発散にも出くわすが、ここではリンククラスター定理（linked-cluster theorem）で解決する。この部分の物理（真空エネルギーに関係する）は今後さらに掘り下げる。

そしてファインマン図の最も典型的な応用は、場の量子論に対応する実験観測量、すなわち散乱断面積と崩壊率の計算である。さらに散乱の非相対論的近似から、近似的な非相対論的ポテンシャル——湯川ポテンシャル、Coulomb ポテンシャルなど——も得られる。

ウィックの定理とファインマン図の用途はこれだけにとどまらない。機会があれば多体分野の関連ノートも上げたい～

**手書き原稿（PDF）：**[qft_02_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/qft_02/qft_02_handwritten.pdf)

**LaTeX 組版版（PDF）：**[qft_02_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/qft_02/qft_02_latex.pdf)

> 原文は知乎（中国語）に掲載：<https://zhuanlan.zhihu.com/p/496822658>

---

## 1　相互作用する場とファインマン図

## くりこみ可能な理論

場の理論は短距離・高エネルギーの理論を無視しているので、$\int d^3p$ 積分を行う際には、実際には **高エネルギーカットオフ**（high-energy cutoff） $\Lambda$ を入れてから $\Lambda\to\infty$ の極限をとるべきである。 求める物理量が $\Lambda$ に依存しないことを期待する $\to$ **くりこみ可能**（renormalizable）。

結合定数が (mass/$\Lambda$) の負の次元をもつならば、その理論はくりこみ不可能となる。

最もよく見かける相互作用理論：

- $\phi^4$ 理論：$\displaystyle \mathcal L=\frac12(\partial\phi)^2-\frac12m^2\phi^2-\frac{\lambda}{4!}\phi^4$ （標準電弱理論）

- QED：（$e^-$ と電磁場）

$$
\mathcal L_{\text{QED}}=\mathcal L_{\text{Dirac}}+\mathcal L_{\text{Maxwell}}+\mathcal L_{\text{int}}
       =\bar\psi(i\partial\!\!\!/-m)\psi-\frac14F_{\mu\nu}F^{\mu\nu}-e\underbrace{\bar\psi\gamma^\mu\psi}_{j^\mu}A_\mu
$$

- 湯川理論：（核子 ($\psi$) と π 中間子 ($\phi$)）

$$
\mathcal L_{\text{Yukawa}}=\mathcal L_{\text{Dirac}}+\mathcal L_{\text{K-G}}+\mathcal L_{\text{int}}=\mathcal L_{\text{Dirac}}+\mathcal L_{\text{K-G}}-g\bar\psi\psi\phi
$$

弱結合の理論には摂動論が使える。一方で **強結合場の理論**（strongly coupled field theory）も存在し、次のような奇妙な現象が現れる：

- **電荷の分数化**（Charge fractionalization）：固体中の素励起は分数電荷 $1/N$（$N\in2\mathbb Z+1$）をもちうる。例えば分数量子 Hall 効果。

- **閉じ込め**（Confinement）：QCD の素励起はクォークだが、単独では決して現れず、3つ1組（バリオン）か反クォークとの組（メソン）としてのみ現れる。

- **創発する空間**（Emergent space）：ある種の4次元場の理論は強結合で10次元の量子重力理論となり、励起はより高い次元を運動するグラビトンのように振る舞う（AdS/CFT 対応）。

## 準備 1：Dyson の公式

**相互作用描像**（interaction picture） では $H=H_0+H_{\text{int}}$ であり、

$$
{}|\psi(t)\rangle_I=e^{iH_0t}|\psi(t)\rangle_S,\qquad O_I=e^{iH_0t}O_Se^{-iH_0t},\qquad H_I=e^{iH_0t}H_{\text{int}}e^{-iH_0t}.
$$

この描像での EOM は

$$
i\frac{d|\psi(t)\rangle_I}{dt}=H_I(t)|\psi(t)\rangle_I .
$$

時間発展演算子 $|\psi(t)\rangle_I=U_I(t,t_0)|\psi(t_0)\rangle_I$ を導入すると

$$
i\frac{d}{dt}U_I(t,t_0)=H_I(t)U_I(t,t_0).
$$

積分すると：

$$
U_I(t,t_0)=U(t_0,t_0)+(-i)\int_{t_0}^tH_I(t')U_I(t',t_0)\,dt' .
$$

反復する（$H_I$ が摂動であることが必要）：$U_I^{(0)}(t,t_0)=\mathbf 1$ を代入すると

$$
\begin{aligned}
U_I^{(1)}(t,t_0)&=\mathbf 1+(-i)\int_{t_0}^tH_I(t')\,dt',\\
U_I^{(2)}(t,t_0)&=\mathbf 1+(-i)\int_{t_0}^tH_I(t')\,dt'+(-i)^2\int_{t_0}^tdt'\int_{t_0}^{t'}dt''\,H_I(t')H_I(t''),\\
&\ \,\vdots\\
U_I(t,t_0)&=\mathbf 1+(-i)\int_{t_0}^tdt'\,H_I(t')+\cdots\\
&\quad+(-i)^n\int_{t_0}^tdt_1\int_{t_0}^{t_1}dt_2\cdots\int_{t_0}^{t_{n-1}}dt_n\,H_I(t_1)H_I(t_2)\cdots H_I(t_n)+\cdots
\end{aligned}
$$

**時間順序**（time-order）を用いる：

![図 1](/posts/qft-note-2/fig_1.png)

$$
\begin{aligned}
&\mathcal T\,(-i)^2\int_{t_0}^tdt'\int_{t_0}^tdt''\,H_I(t')H_I(t'')\\
&=(-i)^2\int_{t_0}^tdt'\int_{t_0}^{t'}dt''\,H_I(t')H_I(t'')+(-i)^2\int_{t_0}^tdt'\int_{t'}^{t}dt''\,H_I(t'')H_I(t')\\
&=(-i)^2\int_{t_0}^tdt'\int_{t_0}^{t'}dt''\,H_I(t')H_I(t'')+(-i)^2\int_{t_0}^tdt''\int_{t_0}^{t''}dt'\,H_I(t'')H_I(t')\\
&=2(-i)^2\int_{t_0}^tdt'\int_{t_0}^{t'}dt''\,H_I(t')H_I(t'') .
\end{aligned}
$$

2行目と3行目の最後の項は同じもので、積分変数が違うだけである（積分順序の交換）。したがって

> **【Dyson の公式】**
> 
> $$\begin{aligned}U_I(t,t_0)&=1+(-i)\int_{t_0}^tdt_1\,H_I(t_1)+\cdots+\frac{(-i)^n}{n!}\mathcal T\Big\{\int_{t_0}^tdt_1\cdots dt_n\,H_I(t_1)\cdots H_I(t_n)\Big\}+\cdots\\ &=\mathcal T\exp\Big(-i\int_{t_0}^tdt'\,H_I(t')\Big).\end{aligned}$$
>

## 準備 2：相互作用する基底状態

相互作用を導入すると、自由理論の基底状態 $|0\rangle$ はもはや全体の基底状態ではない。相互作用する基底状態を $|\Omega\rangle$ とする。  
経路積分形式でも同様で、平均をとるアンサンブルが変わるが、最終的には摂動展開を用いて、自由理論のアンサンブル（これなら計算できる）のもとで解く。ここでも $|\Omega\rangle$ を、自由基底状態 $|0\rangle$ で計算できる形に書き直す。

相互作用する理論の **ファインマン伝播子**（Feynman propagator） $\langle\Omega|\mathcal T\phi(x)\phi(y)|\Omega\rangle$ を計算してみよう。

$$
e^{-iHT}|0\rangle=\sum_ne^{-iE_nT}|n\rangle\langle n|0\rangle
\ \underset{\text{要請：}\langle\Omega|0\rangle\neq0}{\overset{\text{弱い相互作用のもとで}}{=}}\ e^{-iE_0T}|\Omega\rangle\langle\Omega|0\rangle+\sum_{n\neq0}e^{-iE_nT}|n\rangle\langle n|0\rangle
$$

$$
\Rightarrow\quad|\Omega\rangle=\big(e^{-iE_0T}\langle\Omega|0\rangle\big)^{-1}\Big(e^{-iHT}|0\rangle-\sum_{n\neq0}e^{-iE_nT}|n\rangle\langle n|0\rangle\Big).
$$

$T\to\infty(1-i\epsilon)$ とすると、$n\neq0$ の寄与は $n=0$ よりも速く減衰する：

$$
\begin{aligned}
{}|\Omega\rangle&=\lim_{T\to\infty(1-i\epsilon)}\big(e^{-iE_0T}\langle\Omega|0\rangle\big)^{-1}e^{-iHT}|0\rangle\\
&=\lim_{T\to\infty(1-i\epsilon)}\big(e^{-iE_0(T+t_0)}\langle\Omega|0\rangle\big)^{-1}e^{-iH(T+t_0)}|0\rangle\\
&=\lim_{T\to\infty(1-i\epsilon)}\big(e^{-iE_0(t_0-(-T))}\langle\Omega|0\rangle\big)^{-1}e^{-iH(t_0-(-T))}e^{-iH_0(-T-t_0)}|0\rangle\\
&=\lim_{T\to\infty(1-i\epsilon)}\big(e^{-iE_0(t_0-(-T))}\langle\Omega|0\rangle\big)^{-1}U_I(t_0,-T)|0\rangle ,
\end{aligned}
$$

3行目では $e^{-iH_0(-T-t_0)}$ を挿入し、$H_0|0\rangle=0$ を用いた。同様に

$$
\langle\Omega|=\lim_{T\to\infty(1-i\epsilon)}\langle0|U_I(T,t_0)\big(e^{-iE_0(T-t_0)}\langle0|\Omega\rangle\big)^{-1}.
$$

$x^0>y^0>t_0$ とすると

$$
\begin{aligned}
\langle\Omega|\phi(x)\phi(y)|\Omega\rangle=\lim_{T\to\infty(1-i\epsilon)}&\big(e^{-iE_0(T-t_0)}\langle0|\Omega\rangle\big)^{-1}\langle0|U_I(T,t_0)\\
&\times\underbrace{[U_I(x^0,t_0)]^\dagger\phi_I(x)U_I(x^0,t_0)}_{\phi(x)}\ \underbrace{[U_I(y^0,t_0)]^\dagger\phi_I(y)U_I(y^0,t_0)}_{\phi(y)}\\
&\times U_I(t_0,-T)|0\rangle\big(e^{-iE_0(t_0-(-T))}\langle\Omega|0\rangle\big)^{-1}\\
=\lim_{T\to\infty(1-i\epsilon)}&\big(|\langle0|\Omega\rangle|^2e^{-iE_0(2T)}\big)^{-1}\\
&\times\langle0|U_I(T,x^0)\phi_I(x)U_I(x^0,y^0)\phi_I(y)U_I(y^0,-T)|0\rangle .
\end{aligned}
$$

これを次で割る

$$
\begin{aligned}
\langle\Omega|\Omega\rangle=1&=\lim_{T\to\infty(1-i\epsilon)}\big(e^{-iE_0(T-t_0)}\langle0|\Omega\rangle\big)^{-1}\langle0|U_I(T,t_0)\\
&\qquad\times U_I(t_0,-T)|0\rangle\big(e^{-iE_0(t_0-(-T))}\langle\Omega|0\rangle\big)^{-1}\\
&=\lim_{T\to\infty(1-i\epsilon)}\big(|\langle0|\Omega\rangle|^2e^{-iE_0(2T)}\big)^{-1}\langle0|U_I(T,-T)|0\rangle ,
\end{aligned}
$$

次を得る

$$
\langle\Omega|\phi(x)\phi(y)|\Omega\rangle=\lim_{T\to\infty(1-i\epsilon)}\frac{\langle0|U_I(T,x^0)\phi_I(x)U_I(x^0,y^0)\phi_I(y)U_I(y^0,-T)|0\rangle}{\langle0|U_I(T,-T)|0\rangle}.
$$

\[ページ下部のこの式は透かしで一部隠れていたため、上の式に基づいて補った。\]

したがってファインマン伝播子は

> **【相互作用する系の2点関数】**
> 
> $$\begin{aligned}\langle\Omega|\mathcal T\phi(x)\phi(y)|\Omega\rangle&=\lim_{T\to\infty}\frac{\langle0|\mathcal T\phi_I(x)\phi_I(y)\exp\big[-i\int_{-T}^TH_I(t')dt'\big]|0\rangle}{\langle0|\mathcal T\exp\big[-i\int_{-T}^TH_I(t')dt'\big]|0\rangle}\\ &=\frac{\langle0|\mathcal T\phi_I(x)\phi_I(y)\exp\big[-i\int_{-\infty}^{\infty}H_I(t')dt'\big]|0\rangle}{\langle0|\mathcal T\exp\big[-i\int_{-\infty}^{+\infty}H_I(t')dt'\big]|0\rangle}.\end{aligned}$$
>

自由基底状態での計算に帰着できた。あとは必要に応じて $U_I$ をある次数まで展開すればよい！  
展開すると $\langle0|\mathcal T\phi(x_1)\cdots\phi(x_n)|0\rangle$ などの項が現れるので、ウィックの定理で計算する。

## ウィックの定理

相互作用描像 $\xrightarrow{\ \text{no }H_{\text{int}}\ }$ Heisenberg 描像。 $\phi(x)$ を2つの部分（生成・消滅演算子）に分ける：

$$
\phi_I(x)=\phi_I^+(x)+\phi_I^-(x),\qquad \phi_I^\pm(x)=\int\frac{d^3p}{(2\pi)^3}\frac{1}{\sqrt{2E_p}}\,a_p^\mp e^{\mp ip\cdot x}.
$$

自由部分のみを考えているので、自由理論の Heisenberg 描像に相当する。

$$
\phi_I^+|0\rangle=0,\qquad \langle0|\phi_I^-=0 .
$$

したがって $x^0>y^0$ ならば：

$$
\begin{aligned}
\mathcal T\phi_I(x)\phi_I(y)&=\phi_I(x)\phi_I(y)=\big(\phi_I^+(x)+\phi_I^-(x)\big)\big(\phi_I^+(y)+\phi_I^-(y)\big)\\
&=\underbrace{:\phi_I(x)\phi_I(y):}_{\text{生成演算子を左へ、消滅演算子を右へ}}+\,[\phi_I^+(x),\phi_I^-(y)] .
\end{aligned}
$$

正規順序の項は $\langle0|\cdots|0\rangle$ をとると必ず 0 になる。

$y^0>x^0$ ならば

$$
\mathcal T\phi_I(x)\phi_I(y)=\,:\phi_I(y)\phi_I(x):+\,[\phi_I^+(y),\phi_I^-(x)] .
$$

次のように記す（**縮約**（contraction）と呼ぶ）

> **【縮約とファインマン伝播子】**
> 
> $$\overbrace{\phi_I(x)\phi_I(y)}=\begin{cases}[\phi_I^+(x),\phi_I^-(y)], & x^0>y^0\\ [\phi_I^+(y),\phi_I^-(x)], & y^0>x^0\end{cases}\qquad\text{（いずれも c 数）}.$$
>
> $\langle0|:\phi\cdots\phi:|0\rangle=0$ であるから
> 
> $$\langle0|\mathcal T\phi(x)\phi(y)|0\rangle=\overbrace{\phi(x)\phi(y)}=D_F(x-y)\qquad\text{（ファインマン伝播子）}.$$
>

（$\phi_I$ とは Heisenberg 描像の $\phi$ のことなので、$\phi_I\equiv\phi$ と書いてよい。）

これを一般化したものがウィックの定理である：

> **【ウィックの定理】**
> 
> $$\mathcal T\phi(x_1)\cdots\phi(x_n)=\,:\phi(x_1)\cdots\phi(x_n):+\ \text{可能なすべての縮約}.$$
>

$\phi_i\equiv\phi(x_i)$ と記す。

**例 1**

$$
\begin{aligned}\mathcal T\phi_1\phi_2\phi_3\phi_4=\,:\phi_1\phi_2\phi_3\phi_4:&+D_F(x_1-x_2)D_F(x_3-x_4)\\&+D_F(x_1-x_3)D_F(x_2-x_4)+D_F(x_1-x_4)D_F(x_2-x_3),\end{aligned}
$$

したがって

$$
\langle0|\mathcal T\phi_1\phi_2\phi_3\phi_4|0\rangle=D_F(x_1-x_2)D_F(x_3-x_4)+D_F(x_1-x_3)D_F(x_2-x_4)+D_F(x_1-x_4)D_F(x_2-x_3).
$$

## ファインマン図

$\langle0|\mathcal T\phi_1\cdots\phi_m|0\rangle$ はファインマン図で表すことができる。

![図 2](/posts/qft-note-2/fig_2.png)

![図 3](/posts/qft-note-2/fig_3.png)

![図 4](/posts/qft-note-2/fig_4.png)

（3つの図はそれぞれ、$\phi_1$ など4つの場の3通りのペアリングに対応する。）

摂動展開において、ファインマン図は $\langle0|\mathcal T\phi_i\cdots\phi_j|0\rangle$ に含まれる縮約の表式を図示してくれる。

**例 2**

$$
\langle\Omega|\mathcal T\phi(x)\phi(y)|\Omega\rangle=\frac{\langle0|\mathcal T\phi_I(x)\phi_I(y)\exp\big[-i\int_{-\infty}^\infty H_I(t')dt'\big]|0\rangle}{\langle0|\mathcal T\exp\big[-i\int_{-\infty}^\infty H_I(t')dt'\big]|0\rangle}\equiv\frac{\mathcal N}{\mathcal D}.
$$

分子を $\phi^4$ 理論の1次まで展開する：

$$
\begin{aligned}
\mathcal N&=\langle0|\mathcal T\Big\{\phi_I(x)\phi_I(y)+\phi_I(x)\phi_I(y)\Big[-i\int dt\,H_I(t)\Big]+\cdots\Big\}|0\rangle\\
&=D_F(x-y)+\langle0|\mathcal T\phi_I(x)\phi_I(y)\Big(-i\frac{\lambda}{4!}\Big)\int dt\int d^3z\,e^{iH_0t}\phi^4(z)e^{-iH_0t}|0\rangle\\
&=D_F(x-y)+\langle0|\mathcal T\phi_I(x)\phi_I(y)\Big(-i\frac{\lambda}{4!}\Big)\int d^4z\,\phi_I^4(z)|0\rangle\\
&=D_F(x-y)+\Big(-i\frac{\lambda}{4!}\Big)\int d^4z\,\underbrace{\langle0|\mathcal T\phi(x)\phi(y)\phi^4(z)|0\rangle}_{\text{ウィックの定理で計算}} .
\end{aligned}
$$

対応するファインマン図：

![図 5](/posts/qft-note-2/fig_5.png)

![図 6](/posts/qft-note-2/fig_6.png)

*図中の表記：种 = 通り*

![図 7](/posts/qft-note-2/fig_7.png)

*図中の表記：从而 = したがって、恰好可以作为 = ちょうど…として使える、引入 = 導入、若有 = もし…があれば、应对其作积分 = それについて積分すべき、个数 = 個数、对应 = 対応*

より高次の場合には **対称因子**（symmetry number）を導入するとよい。 一般に $n$ 個の頂点には $n!\,(4!)^n$ 通りの線の結び方がある（これにより $\frac1{n!}\big(-i\frac{\lambda}{4!}\int dx_i\big)^n$ の中の $\big(\frac1{4!}\big)^n\frac1{n!}$ が打ち消される）。 しかし対称性があると非等価な図の数が減り、$\dfrac{n!\,(4!)^n}{S}$ 通りになる。$S$：対称因子。

![図 8](/posts/qft-note-2/fig_8.png)

*図中の表記：本应有 = 本来…あるはず、种 = 通り、有 = ある、相当于 = …に相当、与 = と、的结合 = の結合*

**例 3** (最も一般的な場合)　 対称性がまったくない場合（模式図）：

![図 9](/posts/qft-note-2/fig_9.png)

> **【異なるファインマン図の数】**
> 
> $$\frac{n!\,(4!)^n}{S}\quad\text{ が異なるファインマン図の数（}S\text{：対称因子）}.$$
>

![図 10](/posts/qft-note-2/fig_10.png)

*図中の表記：总结 = まとめ、尚未考虑分母，仅考虑 = 分母はまだ考えず…のみ考える*

## 運動量空間のファインマン則

ファインマン伝播子：

$$
D_F(x-y)=\int\frac{d^4p}{(2\pi)^4}\frac{i}{p^2-m^2+i\epsilon}e^{-ip\cdot(x-y)},\qquad \tilde D_F(p)=\frac{i}{p^2-m^2+i\epsilon}.
$$

運動量空間の伝播子のほうが形が簡単である。

位置空間との関係：外点に対応する $x,y$ を F.T. し、すべての $D_F$ を $\tilde D_F$ の F.T. として書いて求め、最後に外線（external leg）に対応する $p$ 積分を取り除く。

![図 11](/posts/qft-note-2/fig_11.png)

$\ \longrightarrow\ \displaystyle\int d^4z\,e^{-ip_1z}e^{-ip_2z}e^{-ip_3z}e^{ip_4z}=(2\pi)^4\delta^{(4)}(p_1+p_2+p_3-p_4)$

各頂点は運動量保存に対応し、$(2\pi)^4\delta^{(4)}(\sum p_{\text{in}}-\sum p_{\text{out}})$ を導入する必要がある。 $D_F(x-y)=D_F(y-x)$ なので、矢印の向きは任意でよい。 最後にすべての内線（internal legs）について積分する。

位置空間のファインマン図に運動量を付け加えただけなので、図も対称因子も同じであり、対応する運動量空間のファインマン則は次の通り：

![図 12](/posts/qft-note-2/fig_12.png)

（第3項の $e^{-ip\cdot x}$ の箇所の書き込み：求めた結果は位置空間のものである。）

いくつかの結論を使わずに、一歩ずつ進めることもできる：

![図 13](/posts/qft-note-2/fig_13.png)

## 非連結な部分

$\infty$ の発散をもたらす：

![図 14](/posts/qft-note-2/fig_14.png)

*図中の表記：多余 = 余分*

$$
\underbrace{\int\frac{d^4p_3}{(2\pi)^4}\tilde D_F(p_3)}_{D_F(0)}\ \underbrace{\int\frac{d^4p_4}{(2\pi)^4}\tilde D_F(p_4)}_{D_F(0)}\ \int\frac{d^4p_1}{(2\pi)^4}\tilde D_F(p_1)\tilde D_F(p_1),\qquad
(2\pi)^4\delta^{(4)}(0)=2T\cdot V .
$$

### 非連結図の指数化

![図 15](/posts/qft-note-2/fig_15.png)

*図中の表記：结论 = 結論*

一方、分母は

$$
\mathcal D=\langle0|\mathcal T\exp\Big[-i\int_{-\infty}^{\infty}H_I(t')dt'\Big]|0\rangle=\exp[\text{非連結図の和}],
$$

したがって

![図 16](/posts/qft-note-2/fig_16.png)

さらに一般化できる：

> **【$n$ 点関数】**
> 
> $$\langle\Omega|\mathcal T\phi_1\cdots\phi_n|\Omega\rangle=\text{外線 }n\text{ 本の連結図の和}.$$
>

## 非連結な和、真空エネルギーと真空バブル

非連結な和（disconnected sum）は **真空エネルギー**（vacuum energy） に関係している。

$$
\begin{aligned}
&\lim_{T\to\infty(1-i\epsilon)}\langle0|\mathcal T\phi_I(x)\phi_I(y)\exp\Big[-i\int_{-T}^Tdt\,H_I(t)\Big]|0\rangle\\
&=\langle\Omega|\mathcal T\phi(x)\phi(y)|\Omega\rangle\cdot\lim_{T\to\infty(1-i\epsilon)}\big(|\langle0|\Omega\rangle|^2e^{-iE_0\cdot(2T)}\big)
\end{aligned}
$$

$$
\Downarrow
$$

$$
(\text{連結図の和})\times\exp(\text{非連結図の和})=(\text{連結図の和})\times|\langle0|\Omega\rangle|^2\exp(-iE_0\cdot(2T)),
$$

$$
\exp(\text{非連結図の和})\propto\exp(-iE_0\cdot(2T)).
$$

非連結な和には $(2\pi)^4\delta^{(4)}(0)=2T\cdot V$ の因子が含まれるので

> **【真空エネルギー密度】**
> 
> $$\frac{E_0}{V}=i\,[\text{非連結図の和}]\big/\big[(2\pi)^4\delta^{(4)}(0)\big].$$
>

## 散乱

QFT を実験と結びつけよう。観測量は **散乱断面積**（cross section） と **崩壊率**（decay rate） であり、これこそ QFT が予言すべきものである。

始状態を $|i\rangle$、終状態を $|f\rangle$ とすると、$|i\rangle$ から $|f\rangle$ へ発展する確率振幅は

$$
\langle f|S|i\rangle=\lim_{T\to\infty}\langle f|U(T,-T)|i\rangle,\qquad
S=\underbrace{\mathbf 1}_{\text{何も変わらない場合}}+\underbrace{iT}_{\text{散乱が起こる場合}} .
$$

$S$ と $T$ は4元運動量保存を満たすべきなので、$(2\pi)^4\delta^{(4)}(\sum p_i-\sum p_f)$ を含むはずである：

> **【$\mathcal M$ の定義】**
> 
> $$\langle p_1p_2\cdots|iT|k_Ak_B\cdots\rangle=(2\pi)^4\delta^{(4)}\Big(\sum k-\sum p\Big)\cdot i\mathcal M(\{k_i\}\to\{p_f\}).$$
>

ここで $\mathcal M$ は、量子力学における散乱振幅と同じ位置づけにある。

以下では $i\mathcal M$ と崩壊率・散乱振幅との関係を導く。

**波束。**

$$
{}|\phi\rangle=\int\frac{d^3k}{(2\pi)^3}\frac{1}{\sqrt{2E_k}}\phi(\vec k)|\vec k\rangle,\qquad |\vec k\rangle=\sqrt{2E_k}\,a_k^\dagger|0\rangle\ \Rightarrow\ \langle\vec p|\vec q\rangle=2E_p(2\pi)^3\delta^{(3)}(\vec p-\vec q),
$$

この相対論的規格化のもとで、相対論的に不変な規格化の形が得られる：

$$
\text{規格化}\quad\langle\phi|\phi\rangle=1\quad\Longleftrightarrow\quad\int\frac{d^3k}{(2\pi)^3}|\phi(\vec k)|^2=1 .
$$

確率を計算したい

$$
\mathcal P=|\underbrace{\langle\phi_1\phi_2\cdots|}_{\text{未来}}\underbrace{\phi_A\phi_B\rangle}_{\text{過去}}|^2 .
$$

$A$、$B$ の波束の空間的な間隔を考慮すると、位相が導入される：

$$
{}|\phi_A\phi_B\rangle_{\text{in}}=\int\frac{d^3k_A}{(2\pi)^3}\int\frac{d^3k_B}{(2\pi)^3}\frac{\phi_A(\vec k_A)\phi_B(\vec k_B)e^{-i\vec b\cdot\vec k_B}}{\sqrt{(2E_A)(2E_B)}}|\vec k_A\vec k_B\rangle_{\text{in}},
$$

同様に

$$
{}_{\text{out}}\langle\phi_1\phi_2\cdots|=\Big(\prod_f\int\frac{d^3p_f}{(2\pi)^3}\frac{\phi_f(p_f)}{\sqrt{2E_{p_f}}}\Big)\,{}_{\text{out}}\langle p_1p_2\cdots| .
$$

ここで求めるべきは ${}_{\text{out}}\langle p_1p_2\cdots|S|\vec k_A\vec k_B\rangle_{\text{in}}$ である。

$d^3p_1\cdots d^3p_n$ へ散乱される確率は

$$
\mathcal P(AB\to1,2,\dots,n)=\underbrace{\Big(\prod_f\frac{d^3p_f}{(2\pi)^3}\frac{1}{2E_f}\Big)\big|{}_{\text{out}}\langle p_1\cdots p_n|\phi_A\phi_B\rangle_{\text{in}}\big|^2}_{\text{積分変数 }dp_f\text{ の積分を外すと、ある参照系での表式になる}} .
$$

$\phi_A\phi_B$ は $\vec b$ に依存するが、積分後は Lorentz 不変である。

1つの $A$ と多数の $\{B_i\}$ がある場合、散乱が起こる回数は

$$
N=\sum_{\substack{\text{入射するすべての}\\ B_i\ \text{波束}}}\mathcal P_{B_i}=\int d^2b\,n_B\,\mathcal P(\vec b)
$$

（$\vec b$ で数えることにする。$n_B$：$\vec b$ における $B_i$ の面密度。）

**散乱断面積：**

$$
\sigma=\frac{N}{n_B}=\frac{\int d^2b\,n_B\mathcal P(\vec b)}{n_B}\ \overset{n_B\ \text{定数}}{=\!=}\ \int d^2b\,\mathcal P(\vec b).
$$

実際にはこれは $d\sigma$ である。$\prod_fd^3p_f$ への出射確率しか含んでいないからである。したがって（$|\phi_A\phi_B\rangle_{\text{in}}$ を展開する。$\bar k$ はダミー変数）

$$
\begin{aligned}
d\sigma&=\Big(\prod_f\frac{d^3p_f}{(2\pi)^3}\frac{1}{2E_f}\Big)\int d^2b\,\big|{}_{\text{out}}\langle p_1\cdots p_n|\phi_A\phi_B\rangle_{\text{in}}\big|^2_{(\vec b)}\\
&=\Big(\prod_f\frac{d^3p_f}{(2\pi)^3}\frac{1}{2E_f}\Big)\underbrace{\int d^2b\ e^{i\vec b\cdot(\bar k_B-k_B)}}_{(2\pi)^2\delta^{(2)}(k_B^\perp-\bar k_B^\perp)}
\Big(\prod_{i=A,B}\int\frac{d^3k_i}{(2\pi)^3}\frac{\phi_i(k_i)}{\sqrt{2E_i}}\int\frac{d^3\bar k_i}{(2\pi)^3}\frac{\phi_i^*(\bar k_i)}{\sqrt{2\bar E_i}}\Big)\\
&\quad\times\big({}_{\text{out}}\langle\{p_f\}|\{k_i\}\rangle_{\text{in}}\big)\big({}_{\text{out}}\langle\{p_f\}|\{\bar k_i\}\rangle_{\text{in}}\big)^* .
\end{aligned}
$$

さらに $S$ 行列および $i\mathcal M$ の定義

$$
\langle p_1p_2\cdots|iT|k_Ak_B\cdots\rangle=(2\pi)^4\delta^{(4)}\Big(\sum k-\sum p\Big)\cdot i\mathcal M(\{k_i\}\to\{p_f\}),
$$

から、まったく変化しない場合（散乱なし）を除くと：

$$
\begin{aligned}
\big({}_{\text{out}}\langle\{p_f\}|\{k_i\}\rangle_{\text{in}}\big)&=i\mathcal M(\{k_i\}\to\{p_f\})(2\pi)^4\delta^{(4)}\Big(\sum k_i-\sum p_f\Big),\\
\big({}_{\text{out}}\langle\{p_f\}|\{\bar k_i\}\rangle_{\text{in}}\big)^*&=-i\mathcal M^*(\{\bar k_i\}\to\{p_f\})(2\pi)^4\delta^{(4)}\Big(\sum\bar k_i-\sum p_f\Big).
\end{aligned}
$$

以下では $\delta$ 関数を用いて $\bar{\boldsymbol k}_i$ について積分する。$\int\bar k_i^x$ と $\int\bar k_i^y$ の積分は自明で、$\bar k_A^\perp=k_A^\perp$、$\bar k_B^\perp=k_B^\perp$ となる。次に $\bar k^z$ の積分を求める：

$$
\begin{aligned}
&\int d\bar k_A^z\,d\bar k_B^z\,\delta\Big(\bar k_A^z+\bar k_B^z-\sum p_f^z\Big)\,\delta\Big(\bar E_A+\bar E_B-\sum E_f\Big)\\
&=\int d\bar k_A^z\,\delta\Big(\sqrt{\bar k_A^2+m_A^2}+\sqrt{\bar k_B^2+m_B^2}-\sum E_f\Big)\Big|_{\bar k_B^z=\sum p_f^z-\bar k_A^z}\\
&=\int d\bar k_A^z\,\delta\Big(\sqrt{\bar k_A^2+m_A^2}+\sqrt{\big(\textstyle\sum p_f^z-\bar k_A^z\big)^2+m_B^2}-\sum E_f\Big)\equiv\int d\bar k_A^z\,\delta\big(f(\bar k_A^z)\big)\\
&=\frac{1}{\Big|\frac{df(\bar k_A)}{d\bar k_A}\Big|_{f(\bar k_A)=0}}=\frac{1}{\Big|\frac{\bar k_A^z}{\bar E_A}-\frac{\bar k_B^z}{\bar E_B}\Big|}\equiv\frac{1}{|v_A-v_B|}.
\end{aligned}
$$

$|v_A-v_B|$：この参照系におけるビームの相対速度。 したがって

$$
\begin{aligned}
d\sigma&=\Big(\prod_f\frac{d^3p_f}{(2\pi)^3}\frac{1}{2E_f}\Big)(2\pi)^2\delta^{(2)}(k_B^\perp-\bar k_B^\perp)\\
&\quad\times\int\frac{d^3k_A}{(2\pi)^3}\frac{\phi_A(k_A)}{\sqrt{2E_A}}\int\frac{d^3\bar k_A}{(2\pi)^3}\frac{\phi_A^*(\bar k_A)}{\sqrt{2\bar E_A}}\\
&\quad\times\int\frac{d^3k_B}{(2\pi)^3}\frac{\phi_B(k_B)}{\sqrt{2E_B}}\int\frac{d^3\bar k_B}{(2\pi)^3}\frac{\phi_B^*(\bar k_B)}{\sqrt{2\bar E_B}}\\
&\quad\times\mathcal M(\{k_i\}\to\{p_f\})\,\mathcal M^*(\{\bar k_i\}\to\{p_f\})\\
&\quad\times(2\pi)^4\delta^{(4)}\Big(\sum k_i-\sum p_f\Big)(2\pi)^4\delta^{(4)}\Big(\sum\bar k_i-\sum p_f\Big)\\[3pt]
&=\Big(\prod_f\frac{d^3p_f}{(2\pi)^3}\frac{1}{2E_f}\Big)(2\pi)\delta(k_B^x-\bar k_B^x)\,(2\pi)\delta(k_B^y-\bar k_B^y)\\
&\quad\times\int\frac{dk_A^x}{2\pi}\frac{\phi_A(k_A)}{\sqrt{2E_A}}\int\frac{d\bar k_A^x}{2\pi}\frac{\phi_A^*(\bar k_A)}{\sqrt{2\bar E_A}}\\
&\quad\times\int\frac{dk_B^x}{2\pi}\frac{\phi_B(k_B)}{\sqrt{2E_B}}\int\frac{d\bar k_B^x}{2\pi}\frac{\phi_B^*(\bar k_B)}{\sqrt{2\bar E_B}}\\
&\quad\times\int\frac{dk_A^y}{2\pi}\int\frac{d\bar k_A^y}{2\pi}\int\frac{dk_B^y}{2\pi}\int\frac{d\bar k_B^y}{2\pi}\\
&\quad\times\int\frac{dk_A^z}{2\pi}\int\frac{d\bar k_A^z}{2\pi}\int\frac{dk_B^z}{2\pi}\int\frac{d\bar k_B^z}{2\pi}\\
&\quad\times\mathcal M(\{k_i\}\to\{p_f\})\,\mathcal M^*(\{\bar k_i\}\to\{p_f\})\\
&\quad\times(2\pi)\delta\Big(k_A^x+k_B^x-\sum p_f^x\Big)(2\pi)\delta\Big(k_A^y+k_B^y-\sum p_f^y\Big)\\
&\quad\times(2\pi)\delta\Big(k_A^z+k_B^z-\sum p_f^z\Big)(2\pi)\delta\Big(E_A+E_B-\sum E_f\Big)\\
&\quad\times(2\pi)\delta\Big(\bar k_A^x+\bar k_B^x-\sum p_f^x\Big)(2\pi)\delta\Big(\bar k_A^y+\bar k_B^y-\sum p_f^y\Big)\\
&\quad\times(2\pi)\delta\Big(\bar k_A^z+\bar k_B^z-\sum p_f^z\Big)(2\pi)\delta\Big(\bar E_A+\bar E_B-\sum E_f\Big).
\end{aligned}
$$

（ここで $(2\pi)\delta(k_B^x-\bar k_B^x)(2\pi)\delta(k_B^y-\bar k_B^y)$ は $\int d\bar k_B^x$、$\int d\bar k_B^y$ と打ち消し合う。$\int d\bar k_A^z\,d\bar k_B^z$ は最後の2つの $\delta$ とともに、上の計算どおり $\frac{1}{|v_A-v_B|}$ を与える。）

$$
\begin{aligned}
&=\Big(\prod_f\frac{d^3p_f}{(2\pi)^3}\frac{1}{2E_f}\Big)\frac{1}{|v_A-v_B|}\\
&\quad\times\int\frac{dk_A^x}{2\pi}\frac{\phi_A(k_A)}{\sqrt{2E_A}}\int\frac{d\bar k_A^x}{2\pi}\frac{\phi_A^*(\bar k_A)}{\sqrt{2\bar E_A}}\int\frac{dk_B^x}{2\pi}\frac{\phi_B(k_B)}{\sqrt{2E_B}}\ \frac{\phi_B^*(\bar k_B)}{\sqrt{2\bar E_B}}\\
&\quad\times\int\frac{dk_A^y}{2\pi}\int\frac{d\bar k_A^y}{2\pi}\int\frac{dk_B^y}{2\pi}\int\frac{dk_A^z}{2\pi}\int\frac{dk_B^z}{2\pi}\\
&\quad\times\mathcal M(\{k_i\}\to\{p_f\})\,\mathcal M^*(\{\bar k_i\}\to\{p_f\})\\
&\quad\times(2\pi)\delta\Big(k_A^x+k_B^x-\sum p_f^x\Big)(2\pi)\delta\Big(k_A^y+k_B^y-\sum p_f^y\Big)\\
&\quad\times(2\pi)\delta\Big(k_A^z+k_B^z-\sum p_f^z\Big)(2\pi)\delta\Big(E_A+E_B-\sum E_f\Big)\\
&\quad\times(2\pi)\delta\Big(\bar k_A^x+k_B^x-\sum p_f^x\Big)(2\pi)\delta\Big(\bar k_A^y+k_B^y-\sum p_f^y\Big).
\end{aligned}
$$

このとき $\bar k_B^\perp=k_B^\perp$ である。$\bar k_A^x,\bar k_A^y$ について積分すると、自動的に $k_A^\perp=\bar k_A^\perp$ となる。$\bar k_A^z+\bar k_B^z=\sum p_f^z$、$\bar E_A+\bar E_B=\sum E_f$ と合わせて：

$$
\left\{\begin{aligned}
&k_A^z+k_B^z=\bar k_A^z+\bar k_B^z && \text{①}\\
&E_A+E_B=\bar E_A+\bar E_B && \text{②}\\
&\bar k_A^\perp=k_A^\perp && \text{③④}\\
&\bar k_B^\perp=k_B^\perp && \text{⑤⑥}
\end{aligned}\right.
\qquad 6\ \text{本の方程式}\ \to\ \bar k_A=k_A,\quad \bar k_B=k_B,\qquad\text{すなわち }\bar k_i=k_i .
$$

$$
\begin{aligned}
d\sigma&=\Big(\prod_f\frac{d^3p_f}{(2\pi)^3}\frac{1}{2E_f}\Big)\frac{1}{|v_A-v_B|}\\
&\quad\times\int\frac{dk_A^x}{2\pi}\int\frac{dk_A^y}{2\pi}\int\frac{dk_A^z}{2\pi}\frac{\phi_A(k_A)}{\sqrt{2E_A}}\frac{\phi_A^*(k_A)}{\sqrt{2E_A}}\\
&\quad\times\int\frac{dk_B^x}{2\pi}\int\frac{dk_B^y}{2\pi}\int\frac{dk_B^z}{2\pi}\frac{\phi_B(k_B)}{\sqrt{2E_B}}\frac{\phi_B^*(k_B)}{\sqrt{2E_B}}\\
&\quad\times\mathcal M(\{k_i\}\to\{p_f\})\,\mathcal M^*(\{k_i\}\to\{p_f\})\\
&\quad\times(2\pi)\delta\Big(k_A^x+k_B^x-\sum p_f^x\Big)(2\pi)\delta\Big(k_A^y+k_B^y-\sum p_f^y\Big)\\
&\quad\times(2\pi)\delta\Big(k_A^z+k_B^z-\sum p_f^z\Big)(2\pi)\delta\Big(E_A+E_B-\sum E_f\Big).
\end{aligned}
$$

$\phi_A,\phi_B$ の中心 $p_A,p_B$ の近くでは $\mathcal M$ はほとんど変化しないので、積分の外に出せる。以上をまとめると

$$
\begin{aligned}
d\sigma&=\Big(\prod_f\frac{d^3p_f}{(2\pi)^3}\frac{1}{2E_f}\Big)\frac{|\mathcal M(p_A,p_B\to\{p_f\})|^2}{2E_A2E_B|v_A-v_B|}\\
&\quad\times\int\frac{d^3k_A}{(2\pi)^3}\int\frac{d^3k_B}{(2\pi)^3}\,|\phi_A(k_A)|^2|\phi_B(k_B)|^2(2\pi)^4\delta^{(4)}\Big(k_A+k_B-\sum p_f\Big)\\
&\approx\Big(\prod_f\frac{d^3p_f}{(2\pi)^3}\frac{1}{2E_f}\Big)\frac{|\mathcal M(p_A,p_B\to\{p_f\})|^2}{2E_A2E_B|v_A-v_B|}(2\pi)^4\delta^{(4)}\Big(p_A+p_B-\sum p_f\Big)\\
&\quad\times\underbrace{\int\frac{d^3k_A}{(2\pi)^3}\int\frac{d^3k_B}{(2\pi)^3}|\phi_A(k_A)|^2|\phi_B(k_B)|^2}_{\text{規格化条件}\ \to\ 1},
\end{aligned}
$$

> **【微分散乱断面積】**
> 
> $$\begin{aligned}d\sigma&=\Big(\prod_f\frac{d^3p_f}{(2\pi)^3}\frac{1}{2E_f}\Big)\frac{|\mathcal M(p_A,p_B\to\{p_f\})|^2}{2E_A2E_B|v_A-v_B|}\\ &\quad\times(2\pi)^4\delta^{(4)}\Big(p_A+p_B-\sum p_f\Big).\end{aligned}$$
>

もはや波束には依存しない！

$$
\int d\Pi_n=\prod_f\int\frac{d^3p_f}{(2\pi)^3}\frac{1}{2E_f}(2\pi)^4\delta^{(4)}\Big(p_A+p_B-\sum p_f\Big)
$$

は Lorentz 不変であり、$\mathcal M$ も Lorentz 不変である。 しかし

$$
\frac{1}{E_AE_B|v_A-v_B|}=\frac{1}{|E_Bp_A^z-E_Ap_B^z|}=\frac{1}{|\epsilon_{\mu xy\nu}p_A^\mu p_B^\nu|}\quad\text{は不変ではなく、参照系に依存する},
$$

ただし $z$ 方向のブーストのもとでは不変である（異なる参照系での断面積）。

## 重心系（CM）における 2体 $\to$ 2体

CM 系での運動量保存 $\Rightarrow\ \vec p_A=-\vec p_B$、$\vec p_1=-\vec p_2\ \Rightarrow\ p_1=|\vec p_A|=|\vec p_B|=|\vec p_2|$。

$$
\begin{aligned}
\int d\Pi_2&=\int\frac{dp_1\,p_1^2\,d\Omega}{(2\pi)^3\,2E_1\,2E_2}(2\pi)\delta\big(E_{\text{cm}}-E_1(p_1)-E_2(p_1)\big),\qquad E_1=\sqrt{p_1^2+m_1^2},\ E_2=\sqrt{p_1^2+m_2^2}\\
&=\int d\Omega\,\frac{p_1^2}{(2\pi)^3\,2E_1\,2E_2}(2\pi)\frac{1}{\Big|\frac{d}{dp_1}\big(E_{\text{cm}}-E_1(p_1)-E_2(p_1)\big)\Big|_{E_{\text{cm}}-E_1(p_1)-E_2(p_1)=0}}\\
&=\int d\Omega\,\frac{p_1^2}{16\pi^2E_1E_2}\Big(\frac{p_1}{E_1}+\frac{p_1}{E_2}\Big)^{-1}
=\int d\Omega\,\frac{|\vec p_1|}{16\pi^2E_{\text{cm}}} .
\end{aligned}
$$

> **【CM 系における $2\to2$ 断面積】**
> 
> $$\Big(\frac{d\sigma}{d\Omega}\Big)_{\text{CM}}=\frac{1}{2E_A2E_B|v_A-v_B|}\frac{|\vec p_1|}{(2\pi)^2\,4E_{\text{cm}}}|\mathcal M(p_Ap_B\to p_1p_2)|^2 .$$
>
> $m_A=m_B=m_1=m_2=m$ または $p_i\approx E_i$ ならば
> 
> $$\Big(\frac{d\sigma}{d\Omega}\Big)_{\text{CM}}\approx\frac{|\mathcal M|^2}{64\pi^2E_{\text{cm}}^2}.$$
>

以上で断面積が得られた。

## 崩壊率

すべての $p_i$ について積分すると、全崩壊確率が得られる。このとき始状態は粒子 $A$ 1個のみであり、静止系を考える。したがって

$$
\begin{aligned}
\mathcal P(AB\to1,2,\dots,n)&=\Big(\prod_f\frac{d^3p_f}{(2\pi)^3}\frac{1}{2E_f}\Big)\big|{}_{\text{out}}\langle p_1\cdots p_n|\phi_A\phi_B\rangle_{\text{in}}\big|^2\\
&=\frac{1}{2m_A}\Big(\prod_f\frac{d^3p_f}{(2\pi)^3}\frac{1}{2E_f}\Big)\big|\mathcal M(m_A,\vec 0\to\{p_f\})\big|^2(2\pi)^4\delta^{(4)}\Big(p_A-\sum p_f\Big).
\end{aligned}
$$

## 4.6　ファインマン図による $S$ 行列と $\mathcal M$ の計算

前節で観測量（断面積、崩壊率、…）を $\mathcal M$ と結びつけた。ここでは結論だけを述べる：

> **【$i\mathcal M$ と図】**
> 
> $$i\mathcal M\cdot(2\pi)^4\delta^{(4)}(p_A+p_B-\textstyle\sum p_f)=\text{連結かつ切断（amputated）された図の和}.$$
>

![図 17](/posts/qft-note-2/fig_17.png)

*図中の表記：最终结果总会带上 = 最終結果には常に…が付く、因子，则求 = 因子（よって…を求める）、的 = の*

![図 18](/posts/qft-note-2/fig_18.png)

**切断（Amputated）：**（外線上の自己エネルギー補正を取り除く）

![図 19](/posts/qft-note-2/fig_19.png)

### 形式的な扱い（厳密ではない）

![図 20](/posts/qft-note-2/fig_20.png)

*図中の表記：对应 = 対応、图 = 図、故不在考虑范围内 = よって考慮の対象外*

1次の項は

$$
\begin{aligned}
&{}_0\langle p_1p_2|\mathcal T\Big(-i\frac{\lambda}{4!}\int d^4x\,\phi_I^4(x)\Big)|p_Ap_B\rangle_0\\
&={}_0\langle p_1p_2|\mathcal N\Big(-i\frac{\lambda}{4!}\int d^4x\,\phi_I^4(x)+\text{contractions}\Big)|p_Ap_B\rangle_0 .
\end{aligned}
$$

このとき左右は $|0\rangle$ ではないので、$\phi$ と $|p\rangle$ の縮約を考える必要がある：

$$
\begin{aligned}
\phi_I^+(x)|p\rangle_0&=\int\frac{d^3k}{(2\pi)^3}\frac{1}{\sqrt{2E_k}}a_ke^{-ik\cdot x}\big(\sqrt{2E_p}\,a_p^\dagger|0\rangle\big)\\
&=\int\frac{d^3k}{(2\pi)^3}\frac{1}{\sqrt{2E_k}}(2\pi)^3\delta^{(3)}(\vec k-\vec p)\sqrt{2E_p}\,|0\rangle=e^{-ip\cdot x}|0\rangle .
\end{aligned}
$$

したがって次のようにおける

$$
\overbrace{\phi_I(x)|p\rangle}=e^{-ip\cdot x}|0\rangle,\qquad \overbrace{\langle p|\phi_I(x)}=\langle0|e^{ip\cdot x}.
$$

1次の項のうち、$\langle p_1p_2|\phi_I\phi_I\phi_I\phi_I|p_Ap_B\rangle$ の形の項（4つの外部状態がそれぞれ1つの $\phi_I$ と縮約する）だけが連結であり、次に対応する

![図 21](/posts/qft-note-2/fig_21.png)

$\ \displaystyle=(4!)\Big(-i\frac{\lambda}{4!}\Big)\int d^4x\,e^{-ip_Ax}e^{-ip_Bx}e^{ip_1x}e^{ip_2x}=(-i\lambda)(2\pi)^4\delta^{(4)}(p_A+p_B-p_1-p_2)$

> **【$\phi^4$ の最低次の結果】**
> 
> $$\Rightarrow\ \mathcal M=-\lambda,\qquad\text{1次近似では}\quad\Big(\frac{d\sigma}{d\Omega}\Big)_{\text{CM}}=\frac{\lambda^2}{64\pi^2E_{\text{cm}}^2},$$
> 
> $$\sigma_{\text{total}}=\frac12\int d\Omega\Big(\frac{d\sigma}{d\Omega}\Big)_{\text{cm}}=\frac{\lambda^2}{32\pi E_{\text{cm}}^2}.$$
>

$\Rightarrow$ 実験で測定でき、$\lambda$ が決まる。

## 4.7　フェルミオンのファインマン則

**追加規則：** 交換による $(-1)$ 因子を考慮する。

縮約：

$$
\overbrace{\psi(x)\bar\psi(y)}=S_F(x-y),\qquad \overbrace{\psi(x)\psi(y)}=\overbrace{\bar\psi(x)\bar\psi(y)}=0,
$$

$$
\mathcal N(\psi_1\psi_2\bar\psi_3\bar\psi_4)\big|_{\psi_1\text{ と }\bar\psi_3\text{ を縮約}}=-\overbrace{\psi_1\bar\psi_3}\,\mathcal N(\psi_2\bar\psi_4)=-S_F(x_1-x_3)\mathcal N(\psi_2\bar\psi_4).
$$

一方の側へ移して（反交換による符号も考慮して）から縮約を取り出す。

フェルミオンの外部状態に対して：

$$
\begin{aligned}
\overbrace{\psi_I(x)|\vec p,s\rangle}&=\int\frac{d^3p'}{(2\pi)^3}\frac{1}{\sqrt{2E_{p'}}}\sum_{s'}a_{p'}^{s'}u^{s'}(p')e^{-ip'\cdot x}\sqrt{2E_p}\,a_p^{s\dagger}|0\rangle\\
&=e^{-ip\cdot x}u^s(p)|0\rangle\qquad\text{}\Rightarrow\text{ 反フェルミオンにも一般化できる。}
\end{aligned}
$$

### 湯川理論（Dirac $\sim$ K-G 相互作用）

$$
H=H_{\text{Dirac}}+H_{\text{KG}}+g\int d^3x\,\bar\psi\psi\phi .
$$

フェルミオン($p$) + フェルミオン($k$) $\to$ フェルミオン($p'$) + フェルミオン($k'$) を考える。

この散乱に寄与するのは2次の項のみである。そのうち一つを例として挙げる：

$$
\langle p',k'|\frac{1}{2!}(-ig)\int d^4x\,\bar\psi\psi\phi\,(-ig)\int d^4y\,\bar\psi\psi\phi\,|p,k\rangle
$$

（縮約：$\langle p'|$ と $\bar\psi(x)$、$\psi(x)$ と $|p\rangle$、$\langle k'|$ と $\bar\psi(y)$、$\psi(y)$ と $|k\rangle$、$\phi(x)$ と $\phi(y)$。）

$$
\begin{aligned}
&=(-ig)^2\int\frac{d^4q}{(2\pi)^4}\underbrace{\frac{i}{q^2-m_\phi^2}}_{\text{内部 }\phi\text{ 線}}(2\pi)^4\delta^{(4)}(p'-p+q)\times(2\pi)^4\delta^{(4)}(k'-k-q)\,\bar u(p')u(p)\,\bar u(k')u(k)\\
&=\frac{-ig^2}{q^2-m_\phi^2}\bar u(p')u(p)\,\bar u(k')u(k)\,(2\pi)^4\delta^{(4)}(p'+k'-p-k)=i\mathcal M\,(2\pi)^4\delta^{(4)}(p'+k'-p-k).
\end{aligned}
$$

（$\frac1{2!}$ は $x,y$ の交換による $2!$ 因子と打ち消し合う。）

![図 22](/posts/qft-note-2/fig_22.png)

したがって

> **【湯川散乱への2つの2次の寄与】**
> 

![図 23](/posts/qft-note-2/fig_23.png)

>
> もう一つの2次の寄与：
> 

![図 24](/posts/qft-note-2/fig_24.png)

これは $\langle p',k'|\frac{1}{2!}(-ig)\int d^4x\,\bar\psi\psi\phi\,(-ig)\int d^4y\,\bar\psi\psi\phi\,|p,k\rangle$ におけるもう一つの縮約（$\langle p'|$ と $\bar\psi(x)$、$\psi(x)$ と $|k\rangle$、$\langle k'|$ と $\bar\psi(y)$、$\psi(y)$ と $|p\rangle$）に対応する。 **ただし2つのダイアグラムの間には余分な符号がつくことがある！**

![図 25](/posts/qft-note-2/fig_25.png)

*図中の表記：第二种收缩只需交换 = 2番目の縮約は…を交換するだけ、与 = と、一次 = 1回*

![図 26](/posts/qft-note-2/fig_26.png)

*図中の表記：来自 = …に由来、的交换次数 = の交換回数*

**$n$ 個のフェルミオン伝播子からなる閉じたループについては**：

![図 27](/posts/qft-note-2/fig_27.png)

$$
\begin{aligned}
&=\bar\psi\psi\,\bar\psi\psi\,\bar\psi\psi\,\bar\psi\psi\qquad\text{（各 $\psi$ を次の $\bar\psi$ と縮約し、最初の $\bar\psi$ を最後の $\psi$ と縮約）}\\
&=\underbrace{(-1)}_{\text{}\bar\psi\text{ を末尾へ移す}}\operatorname{Tr}\big[\overbrace{\psi\bar\psi}\,\overbrace{\psi\bar\psi}\,\overbrace{\psi\bar\psi}\,\overbrace{\psi\bar\psi}\big]
=(-1)\operatorname{Tr}[S_FS_FS_FS_F] .
\end{aligned}
$$

## 湯川ポテンシャル

![図 28](/posts/qft-note-2/fig_28.png)

*図中の表記：为了与经典的势场比较，来考查 = 古典的なポテンシャルと比較するため…を調べる、仅有 = …のみ、有贡献 = 寄与する*

**非相対論的極限**（non-relativistic limit） で計算する。$m\gg|\vec p|$：

$$
p=(m,\vec p),\quad k=(m,\vec k),\quad p'=(m,\vec p'),\quad k'=(m,\vec k'),\qquad u^s(p)=\sqrt m\begin{pmatrix}\xi^s\\ \xi^s\end{pmatrix}\ \text{など},
$$

$$
(p'-p)^2=-|\vec p'-\vec p|^2+\mathcal O(\vec p^4).
$$

復習：$\xi$ の規格化、$\xi^{s'\dagger}\xi^s=\delta^{ss'}$、

$$
\bar u^{s'}(p')u^s(p)=2m\,\xi^{s'\dagger}\xi^s=2m\delta^{ss'},\qquad \bar u^{r'}(k')u^r(k)=2m\,\xi^{r'\dagger}\xi^r=2m\delta^{rr'} .
$$

$$
\begin{aligned}
i\mathcal M&=(-ig)^2\Big(\underbrace{\bar u(p')u(p)}_{2m\delta^{ss'}}\ \underbrace{\frac{i}{(p'-p)^2-m_\phi^2}}_{-\frac{i}{|\vec p'-\vec p|^2+m_\phi^2}}\ \underbrace{\bar u(k')u(k)}_{2m\delta^{rr'}}\Big)\\
&=ig^2\frac{1}{|\vec p'-\vec p|^2+m_\phi^2}\,2m\delta^{ss'}\,2m\delta^{rr'} .
\end{aligned}
$$

$\Rightarrow$ 行列要素にはさらに運動量保存の項がある。

**散乱の Born 近似：**

$$
\langle p'|iT|p\rangle=-i\tilde V(\vec q)(2\pi)\delta(E_{p'}-E_p),\qquad \vec q=\vec p'-\vec p .
$$

比較すると

> **【湯川ポテンシャル】**
> 
> $$\tilde V(\vec q)=\frac{-g^2}{|\vec q|^2+m_\phi^2}\quad\Rightarrow\quad V(\vec x)=-\frac{g^2}{4\pi}\frac1re^{-m_\phi r}\qquad\text{（引力）}.$$
>

$f_1(p)\bar f_2(k)\to f_1(p')\bar f_2(k')$：

$$
\bar v^s(k)v^{s'}(k')\approx m\big(\xi^{s\dagger},\,-\xi^{s\dagger}\big)\begin{pmatrix}0&1\\1&0\end{pmatrix}\begin{pmatrix}\xi^{s'}\\-\xi^{s'}\end{pmatrix}=-2m\delta^{ss'} .
$$

![図 29](/posts/qft-note-2/fig_29.png)

*図中の表記：外线 = 外線、两者收缩方式不同，给出 = 両者は縮約の仕方が異なり…を与える、这与 = これは…と、的负号抵消 = の負号と打ち消し合う、同理 = 同様に、之间也为 = の間も…である*

> **【結論】**
>
> 湯川ポテンシャルは常に引力である。

## 4.8　QED のファインマン則

![図 30](/posts/qft-note-2/fig_30.png)

*図中の表記：中的 = …の中の*

**Lorentz ゲージ**（Lorentz gauge） $\partial_\mu A^\mu=0$ $\to$ $p\cdot\epsilon=0$ のもとで；場の方程式：$\partial^2A_\mu=0$（$p^2=0$）、各成分が $m=0$ の Klein–Gordon 方程式を満たす。  
$\downarrow$ 運動量空間での解：$\epsilon_\mu(p)e^{-ip\cdot x}$、$p^2=0$、$\epsilon_\mu(p)$：任意の4元ベクトル。

$$
A_\mu(x)=\int\frac{d^3p}{(2\pi)^3}\frac{1}{\sqrt{2E_p}}\sum_{r=0}^3\big(a_p^r\epsilon_\mu^r(p)e^{-ip\cdot x}+a_p^{r\dagger}\epsilon_\mu^{r*}(p)e^{ip\cdot x}\big),
$$

$r=0,1,2,3$ $\Rightarrow$ 偏極ベクトルの基底。

ただし始状態・終状態の光子は横偏極であることを要求する：

$$
\epsilon^\mu=(0,\vec\epsilon),\quad \vec p\cdot\vec\epsilon=0;\qquad \text{左/右円偏光}\ \Rightarrow\ \epsilon^\mu=(0,1,\pm i,0)/\sqrt2 .
$$

## Coulomb ポテンシャル

![図 31](/posts/qft-note-2/fig_31.png)

非相対論的極限：$\bar u(p')\gamma^0u(p)=u^\dagger(p')u(p)\approx+2m\xi'^\dagger\xi$、$\bar u(p')\gamma^iu(p)$ は無視でき、$g_{00}=+1$：

$$
i\mathcal M=\frac{+ie^2}{-|\vec p'-\vec p|^2}(2m\xi'^\dagger\xi)_p(2m\xi'^\dagger\xi)_kg_{00}=\frac{-ie^2}{|\vec p'-\vec p|^2}(2m\xi'^\dagger\xi)_p(2m\xi'^\dagger\xi)_k .
$$

湯川の場合と比べて余分な $-1$ がある $\Rightarrow$ 斥力ポテンシャル。

粒子–反粒子：

![図 32](/posts/qft-note-2/fig_32.png)

## 参考文献

1.  M. E. Peskin and D. V. Schroeder, *An Introduction to Quantum Field Theory* (Addison-Wesley, 1995), Chapter 4.

2.  D. Tong, *Lectures on Quantum Field Theory*, University of Cambridge lecture notes, Chapter 3 (Interacting Fields).
