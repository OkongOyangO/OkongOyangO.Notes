---
title: "🫢固体物理ノート(2)｜結晶の結合と格子力学"
date: 2021-05-14T09:50:27+08:00
draft: false
math: true
tags: ["Solid State Physics", "Condensed Matter", "Band Theory", "Handwritten Notes"]
categories: ["Physics Notes"]
---

## Part.1 格子の結合

体調はだんだん良くなってきたが、大学2年の後期もそろそろ終わりで、いまは期末試験前のいろいろな小テストに向けて猛烈に予習している。予習自体はそこまで苦痛ではないけれど、やりたくないことを良くないタイミングでやるのは、やはりどうにもやる気が出ない。

<!--more-->

anyway、時間があれば本当に学びたいことを学び、本当にやりたいことをやりたいものだ😊

（P.S. もう勉強する気力がない、ノートのストックも尽きかけている）

**手書き原稿（PDF）：**[solidstate_02_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/solidstate_02/solidstate_02_handwritten.pdf)

**LaTeX 組版版（PDF）：**[solidstate_02_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/solidstate_02/solidstate_02_latex.pdf)

> 原文は知乎（中国語）に掲載：<https://zhuanlan.zhihu.com/p/372189985>

---

**原子の凝集.** **凝集力**（cohesive force） $\leftarrow$ シュレーディンガー方程式における原子核と電子の静電相互作用。

**断熱近似**（adiabatic approximation） $\to$ 任意の瞬間において原子核は固定された位置にある（したがって多粒子の同時運動、あるいはシュレーディンガー方程式の時間依存性を無視する；各瞬間において、電子はこの核を固定した系の固有状態にある）。

**計算.**

- Step 1：間隔 $R$ の固定核系について、固有状態とエネルギー準位 $E(R)$ を求める。

- Step 2：断熱近似により、今度は核も運動させる：

$$
E_{\text{tot}}=\frac{p_1^2}{2m_1}+\frac{p_2^2}{2m_2}+\frac{q_1q_2}{4\pi\varepsilon_0R}+E(R),
$$

$p_i,m_i$ は核の運動量と質量である。

すると原子間に働く力は

$$
F=\underbrace{-\frac{\partial}{\partial R}\Big(\frac{q_1q_2}{4\pi\varepsilon_0R}\Big)}_{\text{核のクーロン力}}\ \underbrace{-\ \frac{\partial E(R)}{\partial R}}_{\text{価電子の再配置による力}} .
$$

結晶になると、価電子は結晶内を遍歴できるので、より複雑になるが、物理は同じである。

## 2.1　原子の電気陰性度

- **2.1.1 原子の**イオン化エネルギー<strong>（ionization energy）</strong>：基底状態の原子が価電子を1個失うのに必要なエネルギー。

- **2.1.2 原子の**電子親和力<strong>（electron affinity）</strong>：基底状態の原子が電子を1個獲得するときに放出するエネルギー。一般に非金属 $>$ 金属。

- **2.1.3 原子の**電気陰性度<strong>（electronegativity）</strong>：化合物分子を構成する原子が電子を引きつける強さを表す物理量で、イオン化エネルギー、電子親和力、価数に関係する。 原子が結合して結晶になるときの、外殻価電子の再配置の傾向もおおまかに記述できる。

## 2.2　結晶結合の種類

### 2.2.1　金属結合

IA 族元素は電気陰性度が低い $\to$ 電子を引きつける力が弱い $\to$ 電子を共有する傾向がある（IB 族の貴金属は d 殻の影響が複雑；遷移金属は d 殻が満たされておらず、さらに複雑）。

価電子は共有化する傾向がある $\to$ 結晶全体を動き回る。  
電子の非局在化 $\to$ 運動エネルギーの減少 $\to$ 凝集力。

![図 1](/posts/solid-state-physics-note-2/fig_1.png)

*図中の表記：基态 = 基底状態、孤立原子视为势阱 = 孤立原子をポテンシャル井戸とみなす*

新しい基底状態では電子のエネルギーがより低く、結合（bonding）を形成しやすい $\to$ 凝集力。 一方で $e^-$–$e^-$、イオン–イオン間の斥力も同様に重要である。

### 2.2.2　共有結合

電気陰性度の比較的強い元素：IVA 族、VIIA 族。

**① 共有結合.**

**例 1** H 原子の結合　 スピン相互作用を無視し、H 原子の基底状態波動関数を組み合わせて、近似的な H 分子の波動関数を作る。 近似的な H$_2$ 分子の波動関数（1、2 は電子、a、b は原子）：

$$
\begin{aligned} \Phi_{\mathrm I}&=c_1\big[\varphi_a(1)\varphi_b(2)+\varphi_a(2)\varphi_b(1)\big]\chi_A &&\text{（反対称スピン）},\\ \Phi_{\mathrm{II}}&=c_2\big[\varphi_a(1)\varphi_b(2)-\varphi_a(2)\varphi_b(1)\big]\chi_S . \end{aligned}
$$

$E=\int\Phi^*\hat H\Phi\,d\tau$ から一重項・三重項のエネルギーが得られる

$$
\begin{cases} E_{\mathrm I}=K+J,\\ E_{\mathrm{II}}=K-J,\end{cases}\qquad K\ \text{はクーロン相互作用},\quad J\ \text{は交換エネルギー（交差項）}.
$$

水素分子では $J<0$ なので、一重項のほうが安定である。

![図 2](/posts/solid-state-physics-note-2/fig_2.png)

実際、三重項は反結合状態であり、一重項は $R_{ab}/a_B=1.518$ で極小をとる結合状態である。

![図 3](/posts/solid-state-physics-note-2/fig_3.png)

*図中の表記：单态 = 一重項、三重态 = 三重項*

一重項のエネルギーが低い $\to$ 二つの核の間の低ポテンシャル領域で $|\Phi_{\mathrm I}|^2$ が大きく、スピン反平行の2個の電子がここに存在する確率が大きい； ここでは $|\nabla\Phi_{\mathrm I}|^2$ が小さく、電子の運動エネルギーが小さい。

パウリの原理 $\to$ スピンの向きが電子の空間分布を決め、それによってクーロン相互作用に影響する——純粋に量子力学的な作用である。

一般化 $\to$ 電子対の形成が共有結合の結合の特徴であり、H$_2$ を H:H と書く。

- 共有結合の**飽和性**（saturation） $\to$ 結合の数は原子殻の不完全に満たされた価電子の数で決まる。

- 共有結合の**方向性**（directionality） $\to$ 電子軌道の重なりの程度 $\to$ 共有結合の強さ：重なりが最大となる方向に結合する。

**② sp$^3$ 混成.** ダイヤモンド：C 原子の基底状態の電子配置は $1s^22s^22p^2$。 $n=2$ の価電子殻には4個の電子がある：2s 殻にはすでに $\uparrow\downarrow$ の電子があり飽和している；2p には6個の電子が入りうるので4個足りないが、2p には対をつくれる電子が2個しかない。 ところがダイヤモンドでは C は4個の最近接 C と共有結合で結合しているので、ダイヤモンドの共有結合は C 原子の基底状態に基づくものではない。

1931 Pauling、Slater $\to$ **sp$^3$ 混成**（sp$^3$ hybridization）：2s と 2p のエネルギーは近いので、2s の1個が 2p に励起され、 その結果 $2s^1\,2p^3$（すべて $\uparrow$）となり、4個の不対電子 $\varphi_{2s},\varphi_{2p_x},\varphi_{2p_y},\varphi_{2p_z}$ をもつ。 これらを組み直して4個の規格化された波動関数にする：

$$
\begin{aligned} \psi_1&=\tfrac12(\varphi_{2s}+\varphi_{2p_x}+\varphi_{2p_y}+\varphi_{2p_z}),\\ \psi_2&=\tfrac12(\varphi_{2s}+\varphi_{2p_x}-\varphi_{2p_y}-\varphi_{2p_z}),\\ \psi_3&=\tfrac12(\varphi_{2s}-\varphi_{2p_x}+\varphi_{2p_y}-\varphi_{2p_z}),\\ \psi_4&=\tfrac12(\varphi_{2s}-\varphi_{2p_x}-\varphi_{2p_y}+\varphi_{2p_z}), \end{aligned} \qquad \begin{array}{l} \text{正四面体の頂点を向く；}\\[2pt] \text{sp}^3\ \text{は励起状態：}+4\ \text{eV；}\\ \text{共有結合の形成：}-7.6\ \text{eV.} \end{array}
$$

共有結合は強い結合であり、結合電子は逃げ出しにくい。例えば Si、Ge などの IV 族結晶はいずれも sp$^3$ 混成をもつ。

**③ 極性共有結合.** 電気陰性度の異なる原子の結合、例えば CH$_4$。

### 2.2.3　イオン結合

電気陰性度の差が非常に大きい元素、例えば IA 族のアルカリ金属と VIIA 族のハロゲン元素。 正負イオンのクーロン引力による結合 $\to$ **イオン結合**（ionic bond）。

正負イオンは閉じた安定な殻をもつ $\to$ クーロン引力だけがあるとみなせる；電子雲が近づく $\to$ パウリ斥力；両者が合わさってイオン間距離が決まる。

- 飽和性がない：対になった結合電子を必要としない；

- 方向性がない。

金属結合はイオン結合の極限状態とみなせる：負イオン $\to e^-$；$e^-$ は質量が小さい $\to$ 格子点に局在できない $\to$ 金属結晶は正イオンの積み重なりである。

### 2.2.4　ファンデルワールス結合

分子間力 $\to$ 原子間力より弱い：分子の双極子モーメントによる相互作用。

**例 2** 二つの振動する双極子　

![図 4](/posts/solid-state-physics-note-2/fig_4.png)

$$
\begin{aligned} H_0&=\frac{p_1^2}{2m}+\frac12\beta x_1^2+\frac{p_2^2}{2m}+\frac12\beta x_2^2,\\ H_1&=e^2\Big(\frac1R+\frac1{R-x_1+x_2}-\frac1{R+x_2}-\frac1{R-x_1}\Big)\simeq-\frac{2e^2x_1x_2}{R^3}. \end{aligned}
$$

$x_s=\frac1{\sqrt2}(x_1+x_2)$、$x_a=\frac1{\sqrt2}(x_1-x_2)$ とおくと

$$
H=\Big[\frac{p_s^2}{2m}+\frac12\Big(\beta-\frac{2e^2}{R^3}\Big)x_s^2\Big]+\Big[\frac{p_a^2}{2m}+\frac12\Big(\beta+\frac{2e^2}{R^3}\Big)x_a^2\Big],
$$

よって $\omega_{s,a}=\big[(\beta\mp\frac{2e^2}{R^3})/m\big]^{1/2}$ となり、2個の独立な調和振動子が得られ、零点エネルギーは $\frac12\hbar(\omega_s+\omega_a)$。 エネルギー変化は

$$
\Delta E=\frac12\hbar(\omega_s+\omega_a)-2\cdot\frac12\hbar\omega_0=-\hbar\omega_0\,\frac18\Big(\frac{2e^2}{\beta R^3}\Big)^2=-\frac{A}{R^6}.
$$

**ファンデルワールス結合** $\to$ 隣り合う分子の瞬間的な電気双極子モーメントが静電場を介して相関する。 金属に似ており、そのため希ガス原子の結晶は金属に似て fcc 構造をとる（$^3$He、$^4$He を除く）。 ただしファンデルワールス力は弱い $\to$ 結晶を形成する温度が低い。

### 2.2.5　水素結合

H は電気陰性度が大きく半径の小さい元素（N、F、O）と**水素結合**（hydrogen bond）を形成する。

**例 3** H$_2$O　 O：$2s^22p^4$、4個の sp$^3$ 混成軌道：2個は H と共有結合をつくり、O は電気陰性度が大きいので H の核がむき出しになる（正電荷）；残り2個は $\uparrow\downarrow$ の電子対である（負電荷）。

![図 5](/posts/solid-state-physics-note-2/fig_5.png)

$\ominus$ 端と $\oplus$ 端が互いに引き合う。H$_2$O は水素結合によって液体の水や固体の氷になる。

### 2.2.6　混合結合

多くの分子や結晶の結合は複合的なものである。

**例 4** グラファイト　 s 状態と $p_x$、$p_y$ 状態を組み合わせて、$x$–$y$ 平面内に3個の等価で規格化された sp$^2$ 混成をつくる；$p_z$ はこの平面に垂直である。

![図 6](/posts/solid-state-physics-note-2/fig_6.png)

*図中の表記：个 = 個、轨道（互成 = 軌道（互いになす*

![図 7](/posts/solid-state-physics-note-2/fig_7.png)

*図中の表記：原子，每个 = 原子、それぞれの、有 = もつ、个 = 個、键 = 結合、垂直于纸面 = 紙面に垂直*

平面でないもの：例えば C$_{60}$、カーボンナノチューブ。

## 2.3　結合エネルギー

2.2 では結合の種類を定性的に議論しただけである；厳密な議論 $\to$ シュレーディンガー方程式を解くのは複雑。 解決策 $\to$ 実験と理論を組み合わせた現象論的方法。

### 2.3.1　内部エネルギー関数と結合エネルギー

凝集して結晶になる $\to$ 全エネルギーが下がる。

- **結合エネルギー**（binding energy） $\to$ 原子が結合して結晶になったときに放出されるエネルギー $W$；

- 結晶の内部エネルギー $\to$ 結晶の運動エネルギー $+$ ポテンシャルエネルギー。

ばらばらの原子の全エネルギーを 0 とすると：$U=0-W=-W$。

内部エネルギーは次のように書ける

$$
U=\underbrace{\text{引力ポテンシャル}}_{\text{長距離相互作用}}+\underbrace{\text{斥力ポテンシャル}}_{\text{本質は系の運動エネルギー}}
$$

![図 8](/posts/solid-state-physics-note-2/fig_8.png)

*図中の表記：吸引 = 引力、排斥 = 斥力、有极小值点 = 極小点をもつ*

内部エネルギー関数 $U$ と巨視的に観測可能な物理量（結晶の平衡体積、体積弾性率）との関係：

- 熱力学第一法則 $dU=T\,dS-p\,dV$；零温度では $dU=-p\,dV$。

- 外圧は通常とても小さく $p=0$ なので、$\left.\dfrac{dU}{dV}\right|_{V_0}=0$ （$U$ を平衡体積 $V_0$（あるいは $a_0$）と結びつける）。

- 結晶の**体積弾性率**（bulk modulus）：$\kappa=-V\dfrac{dp}{dV}$、$\kappa=V\dfrac{d^2U}{dV^2}$。

### 2.3.2　イオン結晶の結合エネルギー

**① 静電引力ポテンシャル**（NaCl 結晶）。一つのイオンについて：

$$
E_p=\frac12\mathop{{\sum}'}_{n_1,n_2,n_3}\frac{(-1)^{n_1+n_2+n_3}e^2}{(n_1^2+n_2^2+n_3^2)^{1/2}\,r}\qquad\text{（$(n_1,n_2,n_3)=(0,0,0)$ を除く；$r$ は正負イオン間距離）}.
$$

Na$^+$Cl$^-$ 一対について：

$$
W_e=\frac{e^2}{r}\mathop{{\sum}'}_{n_1,n_2,n_3}\frac{(-1)^{n_1+n_2+n_3}}{(n_1^2+n_2^2+n_3^2)^{1/2}}=-\frac{\alpha e^2}{r},
$$

$\alpha$：E. Madelung 定数、**マーデルング定数**（Madelung constant）。

**② 重なりによる斥力エネルギー.** 電子雲が重なる $\to$ 電子が高いエネルギー準位へ励起される。 二体の短距離相互作用 $\to b/r^n$（$b,n$ は定数）。NaCl では最近接の6個だけを考える $\to$ イオン一対あたり $6b/r^n$。

**③ 結合エネルギー.** $N$ 個の単位胞：

$$
U=N\Big[-\frac{\alpha e^2}{r}+\frac{6b}{r^n}\Big]=N\Big[-\frac Ar+\frac B{r^n}\Big].
$$

NaCl では体積 $V=2Nr^3$ なので

$$
\left.\frac{dU}{dV}\right|_{V_0}=\left.\frac{dU}{dr}\frac{dr}{dV}\right|_{r_0}=\frac1{6Nr_0^2}\left.\frac{dU}{dr}\right|_{r_0} =\frac N{6Nr_0^2}\Big[\frac A{r_0^2}-\frac{nB}{r_0^{n+1}}\Big]=0 \ \longrightarrow\ \frac BA=\frac1n\,r_0^{\,n-1}.
$$

> **【イオン結晶の体積弾性率と結合エネルギー】**
> 
> $$\kappa=V\left.\frac{d^2U}{dV^2}\right|_{V_0}=\frac{(n-1)\alpha e^2}{18r_0^4},\qquad W=-U(r_0)=\frac{N\alpha e^2}{r_0}\Big(1-\frac1n\Big).$$
>

したがって平衡時の結晶の $\kappa$ と $r_0$ を測定し、$\alpha$ を用いれば $b$、$n$ が得られる；一般に $n\in(8,10)$。 斥力エネルギーはクーロン静電エネルギーの $1/n$ を占める。$n\gg1$ なので、$\kappa=(n-1)\dfrac{\alpha e^2}{18r_0^4}$ より、$\kappa$ は主に斥力によって寄与される。

### 2.3.3　希ガス結晶の結合エネルギー

希ガス $\to$ ファンデルワールス力で結合し、斥力ポテンシャルは経験的に与えられる：

$$
u(R)=-\frac A{R^6}+\frac B{R^{12}},
$$

$A,B$ は未定パラメータで、一般に $A=4\varepsilon\sigma^6$、$B=4\varepsilon\sigma^{12}$ とおくと

> **【レナード＝ジョーンズ・ポテンシャル】**
> 
> $$u(R)=4\varepsilon\Big[\Big(\frac\sigma R\Big)^{12}-\Big(\frac\sigma R\Big)^6\Big]$$
>
> $\varepsilon\to$ 強さ、$\sigma\to$ 力の到達距離；$R/\sigma=2^{1/6}\approx1.12$ で極小。
>

$\triangle$ これは2原子間相互作用の結果である。結晶中では（$\frac12$：相互作用を二重に数えているため；対称性を用いて、$(0,j)$ を取って解析すればよい）：

$$
U_{\text{tot}}=\frac12(4\varepsilon)\Big[\sum_{i,j}\Big(\frac{\sigma}{P_{ij}R}\Big)^{12}-\sum_{i,j}\Big(\frac{\sigma}{P_{ij}R}\Big)^6\Big] =2N\varepsilon\Big(\Big(\frac\sigma R\Big)^{12}\Big[\sum_j\frac1{P_{0j}^{12}}\Big]-\Big(\frac\sigma R\Big)^6\Big[\sum_j\frac1{P_{0j}^6}\Big]\Big),
$$

$P_{ij}R$ は原子 $i,j$ 間の距離であり、$\sum_j P_{ij}^{-n}$ は結晶系だけで決まる：

- f.c.c. 構造：$\sum_jP_{0j}^{-12}=12.13188$、$\sum_jP_{0j}^{-6}=14.45392$；

- 六方最密構造：$\sum_jP_{0j}^{-12}=12.13229$、$\sum_jP_{0j}^{-6}=14.45489$。

レナード＝ジョーンズ・ポテンシャルは短距離ポテンシャルなので、級数は非常に速く収束する：最近接の12個だけを取ると 12 となり、すでに真の値にかなり近い。

$U_{\text{tot}}(r)$ について、極小点では

$$
\left.\frac{dU}{dr}\right|_{r_0}=-2N\varepsilon\Big(12\times12.13\,\frac{\sigma^{12}}{r_0^{13}}-6\times14.45\,\frac{\sigma^6}{r_0^7}\Big)=0,
$$

より $r_0/\sigma=1.09$ $\to$ これはすべての f.c.c. に対する普遍定数である。ただし元素によって実験値には多少のずれがあり、元素が重いほどよく一致する：

$$
\begin{array}{c|cccc} & \text{Ne}&\text{Ar}&\text{Kr}&\text{Xe}\\\hline r_0/\sigma & 1.14 & 1.11 & 1.10 & 1.09\end{array}
$$

こうして $r_0/\sigma$ と $\sum_jP_{0j}^{-n}$ を用いれば、$T=0$、$p=0$ における結合エネルギーが得られる

$$
W=-U(r_0)=2.15\,(4N\varepsilon),\qquad \kappa=V\left.\frac{d^2U}{dV^2}\right|_{r_0}=\frac{75\varepsilon}{\sigma^3}.
$$

$\sigma$ は実験で測定し、$r_0/\sigma=1.09$ を用いて $r_0$ を決める。

**Note.** ファンデルワールス力は弱い $\to$ 零点振動を考慮すべき $\to U\nearrow$、$W\searrow$：Ne、Ar、Kr、Xe に対して $W$ はそれぞれ 28%、10%、6%、4% 減少する。 質量が大きいほど $E_{\text{vibration}}$ は小さく、理論により近くなる。

He については $\Delta x\,\Delta p\sim\hbar$、$\Delta x\sim3$ Å なので $\dfrac{(\Delta p)^2}{2m_{\text{He}}}\approx2.8\times10^{-23}\ \text{J}\approx\frac32kT$、$T\sim2$ K： He の零点振動エネルギー $>$ ファンデルワールス結合エネルギーであり、He の固体状態を実現するのは極めて難しい。

---

## Part.2　格子力学

## 2.1　格子波、ポラリトン

Chap. 2 $\to$ 相互作用力と原子間距離（零温度）（基底状態）。しかし有限温度では、原子は平衡位置の近くで微小振動をしており、すなわち結晶は励起状態にある。 基底状態・励起状態 $\to$ 熱的性質を決める。

19 世紀；エネルギー等分配。

1907；Einstein（Planck）；量子論。

1912；Debye；量子論による修正。

1913；Born, von Kármán。

### 3.1　基準振動と格子波

調和近似のもとで格子振動を調べる $\to$ **基準モード**（normal mode） $\to$ 振幅変調された平面波に対応する。 任意の振動状態 $=$ 基準モードの重ね合わせ。

**3.1.1 微小振動の理論——基準モード.** $N$ 個の原子、$3N$ 自由度：

$$
\begin{aligned} H&=T+V(q_1,q_2,\dots,q_{3N})\\ &=\frac12\sum_{i=1}^{3N}\dot q_i^2+V(0)+\sum_i\Big(\frac{\partial V}{\partial q_i}\Big)_0q_i+\frac12\sum_i\sum_j\Big(\frac{\partial^2V}{\partial q_i\partial q_j}\Big)_0q_iq_j+\cdots\\ &\overset{\text{平衡点}}{=}\frac12\sum_i\dot q_i^2+\frac12\sum_{ij}\lambda_{ij}q_iq_j , \end{aligned}
$$

ここで換算質量座標 $q_i=\sqrt{m_i}\,u_i$ を導入した。 正準方程式 $\dot p_i=-\dfrac{\partial H}{\partial q_i}$、$\dot q_i=\dfrac{\partial H}{\partial p_i}$ $\Rightarrow$ $3N$ 個の方程式

$$
\ddot q_i+\sum_j\lambda_{ij}q_j=0,\qquad \lambda_{ij}=\Big(\frac{\partial^2V}{\partial q_i\partial q_j}\Big)_0\ \text{（{力の定数}（force constant））}.
$$

直交変換 $+$ 基準座標 $\to$ 問題を簡単にする：$H=\frac12\dot q^{\mathsf T}\dot q+\frac12q^{\mathsf T}\lambda q$。 対称な $\lambda$ を対角化 $\to A^{\mathsf T}\lambda A=\omega^2=\operatorname{diag}(\omega_j^2)$、

$$
q=AQ,\quad q^{\mathsf T}=Q^{\mathsf T}A^{\mathsf T}=Q^{\mathsf T}A^{-1};\qquad \dot q=A\dot Q,\quad \dot q^{\mathsf T}=\dot Q^{\mathsf T}A^{\mathsf T}=\dot Q^{\mathsf T}A^{-1},
$$

$$
\begin{aligned} H&=\frac12\dot Q^{\mathsf T}A^{-1}A\dot Q+\frac12Q^{\mathsf T}A^{-1}\lambda AQ=\frac12\dot Q^{\mathsf T}\dot Q+\frac12Q^{\mathsf T}\omega^2Q\\ &=\frac12\sum_j\big(\dot Q_j^2+\omega_j^2Q_j^2\big)=\frac12\sum_j\big(P_j^2+\omega_j^2Q_j^2\big) \end{aligned}
$$

$\to$ $3N$ 個の正準方程式 $\ddot Q_j+\omega_j^2Q_j=0$：$3N$ 個の独立な調和振動子、

$$
Q_j=Ce^{-i\omega_jt},\qquad q_i=\operatorname{Re}\sum_ja_{ij}Q_je^{-i\omega_jt}.
$$

上の古典論はそのまま量子論へ移行できる：$P_j=-i\hbar\dfrac{\partial}{\partial Q_j}$、$Q_j=Q_j$。 直交変換 $\to$ シュレーディンガー方程式が変数分離できる：

$$
\begin{gathered} \frac12\sum_j\Big(-\hbar^2\frac{\partial^2}{\partial Q_j^2}+\omega_j^2Q_j^2\Big)\psi(Q_1,\dots,Q_{3N})=E\,\psi(Q_1,\dots,Q_{3N})\\ \Downarrow\\ \frac12\Big(-\hbar^2\frac{\partial^2}{\partial Q_j^2}+\omega_j^2Q_j^2\Big)\varphi(Q_j)=\varepsilon_j\varphi(Q_j), \end{gathered}
$$

$\varepsilon_j=(n_j+\frac12)\hbar\omega_j$、

$$
E=\sum_j\varepsilon_j=\sum_j\Big(n_j+\frac12\Big)\hbar\omega_j,\qquad \psi=\prod_j\varphi_{n_j}(Q_j).
$$

### 3.2　格子波

$Q_j$ はすべての原子が $\omega_j$ で振動する固有状態を記述する $\to$ 振幅は $t$ に依存しない。$\omega_j$ の基準モードは次のように書ける

$$
u_i(t)=\underbrace{u(\vec{r}_i)}_{\text{位置のみに依存する振幅}}\ \underbrace{e^{-i\omega_jt}}_{\text{不変な振動モード}} .
$$

単純格子を考える：$\vec{r}_i=\vec{R}_l=l_1\vec{a}_1+l_2\vec{a}_2+l_3\vec{a}_3$。 格子の並進対称性 $\to$ 各格子点が完全に同等であることを要求する $\to$ $u(\vec{r}_i)$ には制限がつく。

$u(\vec{0})=A_{j\sigma}$（原子 $j$ の $\sigma$ 方向の振幅）とおくと、偏極 $\sigma$ 方向の原子の振幅 $u(\vec{R}_l)$ は同じだが、位相因子 $\lambda(\vec{r})$ だけ異なってよい：

$$
u(\vec{a}_i)=\lambda(\vec{a}_i)u(0),\qquad u(l_i\vec{a}_i)=\lambda^{l_i}(\vec{a}_i)u(0),
$$

すると $\vec{R}_l$ での振幅は $u(\vec{R}_l)=\lambda^{l_1}(\vec{a}_1)\lambda^{l_2}(\vec{a}_2)\lambda^{l_3}(\vec{a}_3)u(0)$。 $|\lambda(\vec{a}_i)|=1$ と $\lambda(\vec{a}_i+\vec{a}_j)=\lambda(\vec{a}_i)\lambda(\vec{a}_j)$ から $\to$ $\lambda(\vec{a}_i)=e^{i\vec{q}\cdot\vec{a}_i}$（$i=1,2,3$）。したがって $\vec{R}_l$ での振幅は

$$
u_\sigma(\vec{R}_l)=A_{j\sigma}e^{i\vec{q}\cdot(l_1\vec{a}_1+l_2\vec{a}_2+l_3\vec{a}_3)}=A_{j\sigma}e^{i\vec{q}\cdot\vec{R}_l}\quad\text{（振幅の空間的振動）}.
$$

こうして周期格子中の波のような解が得られる

$$
A_{j\sigma}e^{i(\vec{q}\cdot\vec{R}_l-\omega_jt)}=A_{\vec{q}\sigma}e^{i[\vec{q}\cdot\vec{R}_l-\omega(\vec{q})t]},\qquad j\to\vec{q}\ \text{（各モード $\omega_j$ に対応する $\vec{q}$ がある）}.
$$

$\vec{q}$ は通常の意味での波数ベクトルである。格子が不連続なため、波の振幅は格子点上の原子でのみ定義される。そこでこれを**格子波**（lattice wave）と呼ぶ。

> **【格子波】**
>
> $3N$ 自由度をもつ周期構造には $3N$ 個の独立な基準振動があり、これは $3N$ 個の格子波と等価である。

**3.2.1 一次元単原子鎖の微小振動.**

![図 9](/posts/solid-state-physics-note-2/fig_9.png)

$$
m\frac{d^2u_l}{dt^2}=\sum_p\beta_p(u_{l+p}-u_l),\qquad \beta_p:\ \text{右側 }p\text{ 番目の粒子の作用}.
$$

$\triangle$ 最近接粒子の相互作用だけを考える：

$$
m\frac{d^2u_l}{dt^2}=\beta(u_{l+1}+u_{l-1}-2u_l)\qquad\text{（並進対称性 }\beta_{+1}=\beta_{-1}=\beta\text{ を考慮済み）}.
$$

格子波 $u_l=Ae^{i(qla-\omega t)}$ とおき、運動方程式に代入すると：

$$
-m\omega^2Ae^{i(qla-\omega t)}=\beta\big(e^{iqa}+e^{-iqa}-2\big)Ae^{i(qla-\omega t)},
$$

したがって

$$
\omega^2=\frac{2\beta}{m}\big(1-\cos(qa)\big)=\frac{4\beta}{m}\sin^2\Big(\frac12qa\Big) \ \Longrightarrow\ \boxed{\ \omega(q)=2\sqrt{\frac\beta m}\,\Big|\sin\Big(\frac12qa\Big)\Big|\ }
$$

結局、$\omega$ と $q$ の間の一定の関係を満たす格子波解に帰着する。

**3.2.2 格子波の性質.**

**① 分散関係.** $\omega=\omega(q)$ は**分散関係**（dispersion relation）であり、系の力学に関係する。

> **【群速度】**
> 
> $$v(q)=\frac{d\omega(q)}{dq}=\sqrt{\frac\beta m}\,a\cos\Big(\frac12qa\Big)$$
>
> 媒質中のエネルギー輸送速度であり、波数ベクトルと周波数に依存する。
>

$\omega(q)$ は逆空間における周期関数である：$\omega(q)=\omega\big(q+\frac{2\pi}ah\big)=\omega(q+K_h)$、$h\in\mathbb Z$。

![図 10](/posts/solid-state-physics-note-2/fig_10.png)

- $q=\frac{2h+1}a\pi$ のとき $\omega=\omega_{\max}=2\sqrt{\beta/m}$：系の最大固有振動数であり、系の内在的な性質 $\beta$ と $m$ で決まる；

- $q=\frac{2h}a\pi$ のとき $\omega=\omega_{\min}=0$。

長波長極限あるいは連続体極限 $q\to0$ では：$\omega(q)=\sqrt{\beta/m}\,aq=cq$ となり、弾性波が連続媒質中を伝播する；$c$ は音速で、周波数によらず、分散はない。

**②** ある確定した $q$ と $\omega(q)$ が系の一つの基準モードを決める（$N\to\infty$ では無限個の $\omega_j$ がある）。 このとき $pa$ だけ離れた任意の2原子の振動には確定した位相差がある：$u_{l+p}/u_l=e^{iqpa}$。 これは格子波の配位を表し、通常 $a_{ql}=\frac1{\sqrt N}e^{iqla}$ で表す（$l$ はすべての原子を表す）。

**③** $q$ と $q+K_h$ は同じ振動モードを表すので $q\in$ 1BZ とする。なぜなら $e^{i(q+K_h)la}=e^{iqla}$ だからである。

![図 11](/posts/solid-state-physics-note-2/fig_11.png)

したがってすべての独立な振動モードを一つの逆格子単位胞の範囲に制限できる。  
対称にするため、通常は 1BZ：$-\frac\pi a< q\le\frac\pi a$ を取る。

格子波では $q$ に制約がある $\to$ 波の振幅が離散的な格子点上でのみ定義されているからである；一方、連続媒質では $q$ の選び方に制限はない。

![図 12](/posts/solid-state-physics-note-2/fig_12.png)

1BZ における $q_{\max}=\pi/a$ では：

$$
u_l=Ae^{i(\frac\pi ala-\omega t)}=Ae^{il\pi}e^{-i\omega t}=A(-1)^le^{-i\omega t}.
$$

これは進行波ではなく定在波を表す $\to$ 隣り合う格子点は逆向きに振動し、群速度は 0：$v(q)=\dfrac{d\omega}{dq}=\sqrt{\beta/m}\,a\cos(\frac12qa)=0$。

![図 13](/posts/solid-state-physics-note-2/fig_13.png)

**Summary.** この例から、周期構造中の波の伝播の特徴がわかる：スペクトルはバンド構造をなす。 単原子鎖は弾性波に対するローパスフィルターに相当する：固有振動数は制限されなければならない。

**3.2.3 Born–Kármán 境界条件.** 上の議論は格子の並進対称性をフルに利用しており、原子鎖が無限に長いことを要求する $\to$ 自由度が無限で、$E_{\text{tot}}$ が発散する。 実際の結晶では $N$ は有限 $\to$ **Born–Kármán 境界条件**（Born–von Kármán boundary condition）：周期境界条件で、両端をつなぐ； 両端の少数の原子と内部の原子の振動の違いを無視しているだけである。

$$
Ae^{i(qna-\omega t)}=Ae^{i(q(n+N)a-\omega t)}\ \Rightarrow\ e^{iqNa}=1,\quad qNa=2\pi h\in2\pi\mathbb Z,\ h\in\mathbb Z.
$$

したがって $q$ は離散値 $q=\dfrac{2\pi h}{Na}$ をとる。ただし物理的に意味があるのは $-\frac\pi a< q\le\frac\pi a$ の領域内だけである：$-\frac N2< h\le\frac N2$。

> **【1BZ 内の波数ベクトル】**
>
> $q$ は 1BZ 内に間隔 $\Delta q=\dfrac{2\pi}{Na}$ で一様に分布し、$q=\dfrac{2\pi h}{Na}$、$h=-\dfrac N2+1,\,-\dfrac N2+2,\,\dots,\,\dfrac N2-1,\,\dfrac N2$ のみをとり、全部で $N$ 個の値がある。

独立な波数ベクトルの数 $=N$、 波数ベクトル密度 $=\dfrac N{\Omega^*}=\dfrac{Na}{2\pi}=\dfrac1{\Delta q}$

**④** Born–Kármán 境界条件のもとで、すべての独立なモードは直交完全系をなす：

$$
\frac1N\sum_ne^{i(q-q')na}=\delta_{q,q'}\ \ \text{（直交性）},\qquad \frac1N\sum_qe^{iq(n-n')a}=\delta_{n,n'}\ \ \text{（完全性）}.
$$

**3.2.4 基準座標.** 格子振動の固有解

$$
u_{nq}=A_qe^{i[qna-\omega(q)t]}\qquad\text{（$n$ 番目の原子、波数ベクトル $q$ の格子波；$\omega(q)$ は $q$ に対応する周波数）}.
$$

異なる $q$ を重ね合わせる $\to$ 原子の一般の運動

$$
u_n=\sum_qu_{nq}=\sum_qA_qe^{i[qna-\omega(q)t]}=\frac1{\sqrt{NM}}\sum_qQ_q(t)e^{iqna},
$$

$$
Q_q(t)\equiv\sqrt{NM}\,A_qe^{-i\omega(q)t},\qquad\text{あるいは}\quad \sqrt M\,u_n=\frac1{\sqrt N}\sum_qQ_q(t)e^{iqna}.
$$

**Note.**

1.  格子の一般の振動は、すべての独立モード $\frac1{\sqrt N}e^{iqna}$ の線形結合である。

2.  基準座標 $Q_j$ の定義：$q=AQ$ で、$q_i=\sqrt Mu_i=\sum_ja_{ij}Q_j$、$a_{ij}$ は $A$ の行列要素、$\sum_ja_{ij}a_{jk}=\delta_{ik}$。

比較する $\to$ $Q_q(t)=\sqrt{NM}A_qe^{-i\omega(q)t}$、座標変換の行列要素は

$$
\boxed{\ a_{nq}=\frac1{\sqrt N}e^{iqna}\ }\qquad\text{（添字を $n\to i$、$q\to j$ と置き換えただけ）}.
$$

実際に

$$
\begin{aligned} q_i=\sum a_{ij}Q_j\quad&\leftrightarrow\quad q_n=\sum_qa_{nq}Q_q=\sum_q\frac1{\sqrt N}e^{iqna}\cdot\sqrt{NM}A_qe^{-i\omega(q)t},\\ \sum_ja_{ij}a_{jk}=\delta_{ik}\quad&\leftrightarrow\quad \sum_qa_{nq}a_{qm}=\sum_q\frac1{\sqrt N}e^{iqna}\cdot\underbrace{\frac1{\sqrt N}e^{-iqma}}_{\text{共役転置}}=\delta_{m,n}. \end{aligned}
$$

ただしここでは $\mathbb C$ の世界を導入している：転置 $\leftrightarrow$ 共役転置（$\mathbb R\leftrightarrow\mathbb C$）。

**Summary.** 格子の一般の振動は、特解である格子波の重ね合わせである：

$$
u_n(t)=\sum_qA_qu_{nq}(t)=\sum_qA_qe^{-i\omega(q)t}e^{iqna}=\frac1{\sqrt{NM}}\sum_qQ_q(t)e^{iqna},
$$

$$
\underbrace{\sqrt M\,u_n}_{\text{一般の }q_n}=\sum_q\underbrace{Q_q(t)}_{\text{基準 }Q_q}\ \underbrace{a_{nq}}_{\text{係数}} \quad\longleftrightarrow\quad q_i=\sum_ja_{ij}Q_j,\ \ \sum_ja_{ij}a_{jk}=\delta_{ik}.
$$

$Q_q(t)\equiv\sqrt{NM}\,A_q\,e^{-i\omega(q)t}$：$\sqrt{NM}A_qe^{-i\omega(q)t}$ は基準座標の組み合わせであり、$A_q$ は基準モード $q$ の振幅である。 $Q_q$ は系の基準座標 $\to$ ハミルトニアンを対角化できる。

原子変位座標 $\{u_n\}$ では

$$
H=T+V=\frac12\sum_n\Big(M\dot u_n^2+\beta(u_{n+1}-u_n)^2\Big).
$$

座標変換 $u_n=\frac1{\sqrt{NM}}\sum_qQ_qe^{iqna}$。**$u_n\in\mathbb R$ なので $u_n=u_n^*$、したがって $Q_q^*=Q_{-q}$。** $\{Q_q\}$ を用いてハミルトニアンを書く（基準座標であり、$q$ は $N$ 個の離散値をとりうる）：

$$
\begin{aligned} T&=\frac12M\sum_n\dot u_n^2=\frac1{2N}\sum_n\sum_q\sum_{q'}\dot Q_q\dot Q_{q'}e^{i(q+q')na} \overset{\text{直交完全性}}{=}\frac12\sum_q\sum_{q'}\dot Q_q\dot Q_{q'}\delta_{q,-q'}\\ &=\frac12\sum_q\dot Q_q\dot Q_{-q}=\frac12\sum_q\dot Q_q\dot Q_q^*,\\ U&=\frac12\beta\sum_n(u_{n+1}-u_n)^2 =\frac12\beta\sum_n\frac1{NM}\Big[\sum_qQ_qe^{iqna}(e^{iqa}-1)\Big]\times\Big[\sum_{q'}Q_{q'}e^{iq'na}(e^{iq'a}-1)\Big]\\ &=\frac\beta{2M}\sum_q\sum_{q'}Q_qQ_{q'}(e^{iqa}-1)(e^{iq'a}-1)\times\Big[\frac1N\sum_ne^{i(q+q')na}\Big]\\ &=\frac\beta{2M}\sum_q\sum_{q'}Q_qQ_{q'}(e^{iqa}-1)(e^{iq'a}-1)\,\delta_{q,-q'} =\frac\beta{2M}\sum_qQ_qQ_q^*\big(2-e^{-iqa}-e^{iqa}\big)\\ &=\frac\beta M\sum_q(1-\cos qa)\,Q_qQ_q^*=\frac12\sum_q\omega_q^2Q_qQ_q^*,\qquad \omega_q^2\equiv\frac{2\beta}M(1-\cos qa). \end{aligned}
$$

> **【基準座標でのハミルトニアン】**
> 
> $$H=\frac12\sum_{q\in\text{1BZ}}\big(\dot Q_q\dot Q_q^*+\omega_q^2Q_qQ_q^*\big)\qquad\text{確かに対角化されている。}$$
>

### 3.3　一次元二原子鎖の振動

![図 14](/posts/solid-state-physics-note-2/fig_14.png)

**3.3.1 運動方程式.**

$$
\begin{cases} M\dfrac{d^2u_n}{dt^2}=\beta(v_n+v_{n-1}-2u_n),\\[6pt] m\dfrac{d^2v_n}{dt^2}=\beta(u_n+u_{n+1}-2v_n). \end{cases}
$$

格子波解を $u_n=Ae^{i(qna-\omega t)}$、$v_n=Be^{i(qna-\omega t)}$ とおいて方程式に代入し、$\omega(q)$ の関係を求める：

$$
\begin{cases} -\omega^2MA=\beta B(1+e^{-iqa})-2\beta A,\\ -\omega^2mB=\beta A(1+e^{iqa})-2\beta B, \end{cases}
$$

$$
\to\ \begin{vmatrix}2\beta-M\omega^2 & -\beta(1+e^{-iqa})\\ -\beta(1+e^{iqa}) & 2\beta-m\omega^2\end{vmatrix} =Mm\omega^4-2\beta(M+m)\omega^2+4\beta^2\sin^2\frac12qa=0 .
$$

これを解くと

> **【二原子鎖の分散関係】**
> 
> $$\omega_\pm^2=\beta\,\frac{m+M}{mM}\Big\{1\pm\Big[1-\frac{4mM}{(m+M)^2}\sin^2\frac12qa\Big]^{1/2}\Big\}$$
>

$\omega_\pm$ を代入し直すと、原子 $m$、$M$ の振幅比と複素位相が得られる：

$$
\alpha_\pm=\Big(\frac BA\Big)_\pm=-\frac{M\omega_\pm^2-2\beta}{\beta(1+e^{-iqa})}.
$$

**3.3.2 音響波と光学波.** $\omega_\pm$ の分散関係には二つの分枝がある（$M>m$、$\mu=\frac{mM}{m+M}$ とする）：

![図 15](/posts/solid-state-physics-note-2/fig_15.png)

**$\omega_-$ の分枝について**（**音響分枝**（acoustic branch））： $q=0$ で $\omega_-=\omega^-_{\min}=0$；$q=\pm\frac\pi a$ で $\omega_-=\omega^-_{\max}=\sqrt{2\beta/M}$。 小さな $q$（長い波長 $\lambda$）では $\left.\dfrac{d\omega}{dq}\right|_{q\to0}=\dfrac\omega q$：

$$
\begin{cases} \omega_-(q\to0)=\sqrt{\dfrac{\beta}{2(M+m)}}\,aq=cq, & \text{群速度は周波数によらず、長波長の弾性波である；}\\[8pt] \alpha_-=\Big(\dfrac BA\Big)_-=-\dfrac{M\omega_-^2-2\beta}{2\beta}\approx1, & \text{$M$ と $m$ が一緒に運動する。} \end{cases}
$$

**$\omega_+$ の分枝について**（**光学分枝**（optical branch））：$q=0$ のとき $\omega_+=\omega^+_{\max}=\sqrt{2\beta/\mu}$；$q=\pm\frac\pi a$ のとき $\omega_+=\omega^+_{\min}=\sqrt{2\beta/m}$。 $q\to0$ のとき：

$$
\omega_+(q\to0)\approx\sqrt{\frac{2\beta}\mu}\ \to\ \text{振動数は $\beta$ と $\mu$ で決まる};
$$

$$
\alpha_+(q\to0)\approx-\frac Mm\ \to\ \text{$M$ と $m$ が逆向きに振動し、重心は動かない}.
$$

$q\to\pm\frac\pi a$ のとき：

$$
\begin{array}{lll} \omega_-\approx\sqrt{2\beta/M}, & \alpha_-\approx0, & M\ \text{が動き},\ m\ \text{はほとんど動かない};\\ \omega_+\approx\sqrt{2\beta/m}, & \alpha_+\approx\infty, & m\ \text{が動き},\ M\ \text{はほとんど動かない}. \end{array}
$$

このとき重い原子と軽い原子がそれぞれ2種類の定在波モードをつくり、$v_g=0$ となる。

$m\to M$ のとき：1BZ の境界で $\omega_-=\omega_+$；格子定数 $a\to\frac a2$；1BZ は2倍に広がる。

> **【二原子鎖 $=$ 格子波のバンドパスフィルター】**
>
> $\omega>\sqrt{2\beta/\mu}$ と $\omega\in\big(\sqrt{2\beta/M},\sqrt{2\beta/m}\big)$ の波は伝播できない。

**3.3.3 Born–Kármán 境界条件.** $N$ 個の単位胞からなる有限の二原子鎖：$u_n=u_{n+N}$、$v_n=v_{n+N}$。 したがって $q=\frac{2\pi h}{Na}$、$h\in\mathbb Z$、$h\in(-\frac N2,\frac N2]$。 よって $q$ は 1BZ 内で一様に分布する $N$ 個の値をとり、一つの $q$ に $\omega_+(q)$、$\omega_-(q)$ が対応するので、$2N$ 自由度がある。

### 3.4　三次元格子振動、格子波の量子——フォノン

一次元二原子鎖 $\longrightarrow$ 三次元複合格子。

**3.4.1 三次元格子振動.** **① 三次元格子波の性質.** $N$ 個の単位胞があり、各単位胞に $n$ 個の原子がある。単位胞の位置 $\vec{R}_l=l_1\vec{a}_1+l_2\vec{a}_2+l_3\vec{a}_3$ を、便宜上 $l$ で表す（$l_i=1,2,\dots,N_i$）。 格子変位ベクトル $u_{lj\sigma}$：$l$ 番目の単位胞の $j$ 番目の原子（$m_j$）の、$\sigma$ 方向の変位（$\sigma=1,2,3$）。 変位成分は全部で $3nN$ 個 $\to$ $3nN$ 自由度。

$$
T=\sum_{lj\sigma}\frac12m_j\dot u_{lj\sigma}^2,\qquad V\ \text{を 2 次の項まで展開：}\ V=\frac12\sum_{ll',jj',\sigma\sigma'}\Big(\frac{\partial^2V}{\partial u_{lj\sigma}\partial u_{l'j'\sigma'}}\Big)_0u_{lj\sigma}u_{l'j'\sigma'} .
$$

運動方程式

$$
m_j\ddot u_{lj\sigma}=-\sum_{l'j'\sigma'}\lambda_{lj\sigma,l'j'\sigma'}u_{l'j'\sigma'},\qquad \text{力の定数}\ \lambda_{lj\sigma,l'j'\sigma'}\equiv\Big[\frac{\partial^2V}{\partial u_{lj\sigma}\partial u_{l'j'\sigma'}}\Big]_0 .
$$

力の定数は相対位置だけに依存する：$\lambda_{lj\sigma,l'j'\sigma'}=\lambda_{jj'\sigma\sigma'}(\vec{R}_l-\vec{R}_{l'})$。したがって

$$
m_j\ddot u_{lj\sigma}=-\sum_{l'j'\sigma'}\lambda_{jj'\sigma\sigma'}(\vec{R}_l-\vec{R}_{l'})\,u_{l'j'\sigma'} .
$$

$3nN$ 個の連立方程式で、並進対称性をもつ：$l,l'$ を並進しても方程式はまったく同じである。そこで格子波解を次のようにおける

$$
u_{lj\sigma}=A_{j\sigma\vec{q}}\,e^{i(\vec{q}\cdot\vec{R}_l-\omega t)}\qquad\text{（単位胞の並進対称性）}.
$$

ある確定した $\vec{q}$ に対して、すべての単位胞の $j$ 番目の原子の $\sigma$ 方向の運動は同じ振幅をもつが、位相差がある。 **二原子鎖で A、B 原子に……振幅を与えたのと同様；単位胞内には並進対称性がない。**

格子波解（**並進対称性を考慮した後の解**）を元の方程式に代入すると：

$$
m_j\omega^2A_{j\sigma\vec{q}}e^{i(\vec{q}\cdot\vec{R}_l-\omega t)}=\sum_{l'j'\sigma'}A_{j'\sigma'\vec{q}}\,\lambda_{jj'\sigma\sigma'}(\vec{R}_l-\vec{R}_{l'})\,e^{i(\vec{q}\cdot\vec{R}_{l'}-\omega t)},
$$

$$
m_j\omega^2A_{j\sigma\vec{q}}=\sum_{j'\sigma'}\underbrace{\Big[\sum_{l-l'}\lambda_{j\sigma j'\sigma'}(\vec{R}_l-\vec{R}_{l'})\,e^{-i\vec{q}\cdot(\vec{R}_l-\vec{R}_{l'})}\Big]}_{\text{}\vec{q}\text{ のみに依存}}A_{j'\sigma'\vec{q}} =\sum_{j'\sigma'}\lambda_{j\sigma j'\sigma'}(\vec{q})\,A_{j'\sigma'\vec{q}}.
$$

ここで

$$
\lambda_{j\sigma j'\sigma'}(\vec{q})\equiv\sum_{l-l'}\lambda_{j\sigma j'\sigma'}(\vec{R}_l)\,e^{-i\vec{q}\cdot\vec{R}_l}
$$

は $\lambda_{j\sigma j'\sigma'}(\vec{R}_l)$ の Fourier 変換である（**以前にも同様の操作をした**が、そのときは最近接原子の相互作用だった (?)）。 これは $3n$ 次の行列 $\lambda(\vec{q})$ をなす：**動力学行列**（dynamical matrix）。これによって方程式の解法が簡単になる：

$$
m_j\omega^2A_{j\sigma\vec{q}}=\sum_{j'\sigma'}\lambda_{j\sigma j'\sigma'}(\vec{q})\,A_{j'\sigma'\vec{q}}.
$$

非自明な解をもつためには

> **【永年方程式】**
> 
> $$\big|\lambda_{j\sigma j'\sigma'}(\vec{q})-\omega^2m_j\delta_{jj'}\delta_{\sigma\sigma'}\big|_{3n\times3n}=0$$
>
> これから $3n$ 個の分散関係 $\omega_s(\vec{q})$、$s=1,\dots,3n$ が解ける：
> 
> - 3 本の音響波：単位胞の重心の自由度；
>
> - $3n-3$ 本の光学波：単位胞内の原子の相対運動の自由度；1BZ の高対称点やそれを結ぶ線上では $2n-2$ 本の横波と $n-1$ 本の縦波に分かれる。

**「独立な波は 1BZ 内にのみある」という性質もある**：改めて $\lambda_{j\sigma j'\sigma'}(\vec{q})=\sum_l\lambda_{j\sigma j'\sigma'}(\vec{R}_l)e^{-i\vec{q}\cdot\vec{R}_l}$ を見る。 $\vec{K}_h\cdot\vec{R}_l=2\pi n$ なので $\lambda_{j\sigma j'\sigma'}(\vec{q}+\vec{K}_h)=\lambda_{j\sigma j'\sigma'}(\vec{q})$、したがって $\omega_s(\vec{q})=\omega_s(\vec{q}+\vec{K}_h)$： 独立な波数ベクトルは一つの逆格子単位胞内、すなわち 1BZ に制限される。

**② Born–Kármán 境界条件：独立な波数ベクトルの数とモード数.** 結晶を、稜が $N_i\vec{a}_i$ の規則的な平行六面体と仮定する：$N=N_1N_2N_3$、$V=N\Omega$。 境界条件 $u_{l,j\sigma}=u_{l+N_i,j\sigma}$ を、仮定した格子波解 $u_{lj\sigma}=A_{j\sigma\vec{q}}e^{i(\vec{q}\cdot\vec{R}_l-\omega t)}$ に代入すると、 $e^{i\vec{q}\cdot N_i\vec{a}_i}=1$、$\vec{q}\cdot N_i\vec{a}_i=2\pi h_i$（$h_i$ は整数）。よって波数ベクトルは次のようにとれる

$$
\vec{q}=\frac{h_1}{N_1}\vec{b}_1+\frac{h_2}{N_2}\vec{b}_2+\frac{h_3}{N_3}\vec{b}_3=\sum_i\frac{h_i}{N_i}\vec{b}_i\qquad(\vec{b}_i\ \text{は逆格子の基本ベクトル}).
$$

$\vec{q}\in$ 1BZ なので $-\frac{N_i}2< h_i\le\frac{N_i}2$、したがって $h_i$ は一様に分布する $N_i$ 個の離散値をとる。

> **【モード数】**
>
> 独立な波数ベクトルの数は $N_1N_2N_3=N$；一つの $\vec{q}$ に $3n$ 個の $\omega_s$ が対応するので、振動モードは $3nN$ 個ある： 独立な格子波モードの数 $=$ 全自由度数 $=3nN$。

<strong>3.4.2 格子波の量子——</strong>フォノン<strong>（phonon）.</strong> 一組の独立な $\vec{q}$ と $\omega_s(\vec{q})$ は、一つの基準座標 $Q_{\vec{q}}$ で記述される調和振動子と等価であり、エネルギー固有値は

$$
\varepsilon_{\vec{q}s}=\Big(n_{\vec{q}s}+\frac12\Big)\hbar\omega_s(\vec{q}).
$$

これらの基準モードは互いに独立である：系のエネルギーは各モードのフォノン占有数で決まる。ボルツマン分布

$$
P_{n_{\vec{q}s}}=\frac{e^{-\beta n_{\vec{q}s}\hbar\omega_s(\vec{q})}}{\sum_{n_{\vec{q}s}}e^{-\beta n_{\vec{q}s}\hbar\omega_s(\vec{q})}},
$$

から

> **【平均フォノン数と熱励起エネルギー】**
> 
> $$\bar n_{\vec{q}s}(T)=\frac1{e^{\beta\hbar\omega_s(\vec{q})}-1},\qquad \bar E_{\vec{q}s}(T)=\Big(\bar n_{\vec{q}s}+\frac12\Big)\hbar\omega_s(\vec{q});$$
> 
> $$\text{系の全平均フォノン数}\ \bar n(T)=\sum_{\vec{q},s}\bar n_{\vec{q}s}(T),\qquad \text{平均熱励起エネルギー}\ U^V(T)=\sum_{\vec{q},s}\Big[\bar n_{\vec{q}s}(T)+\frac12\Big]\hbar\omega_s(\vec{q}).$$
>

**② フォノンの準運動量.** $\hbar\vec{q}$ のフォノンは、光子のように運動量 $\hbar\vec{q}$ をもつのだろうか？ 物理的な運動量は粒子の並進対称性に関係するが、フォノンの座標は相対座標しか含まず、フォノンは物理的な運動量を運ばない。

**例 5** 一次元単原子鎖　 $p=m\dfrac{d}{dt}\sum_lu_l(t)$ $\leftarrow$ 全体の運動量。ある波数ベクトル $q$ のフォノンについて

$$
u_l=Ae^{i[qla-\omega(q)t]}=u(t)e^{iqla},\qquad p=m\frac{d}{dt}u(t)\sum_le^{iqla}=m\frac{d u(t)}{dt}N\delta_{q,0}.
$$

したがって結晶全体の運動量は $q=0$ のモード、すなわち重心運動という一様なモードに由来する；しかし $\omega(q)=0$ で復元力がないので、このモードは厳密な意味でのフォノンモードではない。 結晶そのものだけを考えると、結晶の運動量に寄与するのは $q=0$、$\omega(q)=0$ という厳密でない意味のフォノンだけである。

しかし粒子と結晶の相互作用を考えるとき、例えば光子–結晶：X 線散乱では。

1.  弾性散乱 $\to$ エネルギーが保存される：光子は $\omega=0$、$\vec{q}=0$ モードと相互作用し、 $\vec{k}'-\vec{k}=\vec{K}_h$、$E(\vec{k}')-E(\vec{k})=0$。

2.  非弾性散乱 $\to$ 波数ベクトル $\vec{q}$、周波数 $\omega(\vec{q})$ のフォノンを励起または吸収する。Born 近似のもとで：

$$
\underbrace{\vec{k}'-\vec{k}}_{\text{粒子の物理的運動量}}=\underbrace{\pm\vec{q}}_{\text{物理的運動量の意味なし}}+\underbrace{\vec{K}_h}_{\substack{\omega=0,\ \vec{q}=0\ \text{モード}\\ \text{物理的運動量の意味あり}}}\quad\text{（系の準運動量保存）},\qquad E(\vec{k}')-E(\vec{k})=\pm\hbar\omega_s(\vec{q}).
$$

**（物理的な運動量は $\vec{q}=0$ モードが担う、と理解すべきである。）**

**Note.** ただし $\vec{q}\neq0$ のフォノンは物理的運動量をもたないので、$\vec{q}\neq0$ のフォノンモードを放出または吸収するとき、$\vec{q}=0$ も励起または吸収され、ちょうど $\hbar(\mp\vec{q}-\vec{K}_h)$ の運動量をもつはずである。 $\vec{K}_h$ が現れるのは格子による対称性の破れのためである。

> **【フォノン】**
>
> phonon：フォノンは格子の集団励起であるボース準粒子で、エネルギー $\hbar\omega_s(\vec{q})$、準運動量 $\hbar\vec{q}$ をもつ。 T（横）/ L（縦）と A（音響）/ O（光学）を組み合わせて、さまざまなフォノンを表す。

### 3.5　イオン結晶中の長波長光学波

一次元二原子鎖における $\omega_+$ 分枝の $q\to0$ の場合 $\xrightarrow{\text{一般化}}$ イオン結晶：正負イオンが逆向きに運動する $\to$ 結晶の分極を伴って内部場が生じる $\to$ 周波数や光学的性質に影響する。

**3.5.1 イオン結晶の長波長光学格子振動が生む内部場.** 正負イオンが逆向きに運動し、相対変位は $\vec{u}_+-\vec{u}_-$、分極は

$$
\vec{P}=\frac1\Omega\,q^*(\vec{u}_+-\vec{u}_-)\qquad(\Omega\ \text{は基本単位胞の体積},\ q^*\ \text{は有効電荷}).
$$

$\vec{u}_+-\vec{u}_-$ が変化する $\to$ 分極 $\vec{P}=\vec{P}_0e^{i(\vec{q}\cdot\vec{r}-\omega t)}$（空間的かつ時間的）$\to$ 分極が巨視的な内部場を生む

$$
\vec{E}=\frac{\frac{\omega^2}{c^2}\vec{P}-\vec{q}(\vec{q}\cdot\vec{P})}{\varepsilon_0(q^2-\omega^2/c^2)}.
$$

格子振動には縦モードと横モードがある：

① 縦振動 $\vec{P}\parallel\vec{q}$：$\vec{E}_L=-\dfrac{\vec{P}}{\varepsilon_0}$；② 横振動 $\vec{P}\perp\vec{q}$：$\vec{E}_T=\dfrac{\omega^2}{\varepsilon_0(c^2q^2-\omega^2)}\vec{P}$ **（電磁波）**。

\[10pt\] 磁場を伴わない渦なしの場 $\to$ イオンは短距離の弾性力に加えて、相対変位と逆向きの長距離クーロン力も受ける $\to$ 全復元力 $\nearrow$ $\to$ 縦振動モードの周波数 $\omega_L$ が上がる。；磁場を伴う渦ありの場 $\to$ 外場の電磁波と結合し、その伝播の性質を変える。外部電磁場の $\vec{k}$、$\omega$ が横光学モードと一致すると共鳴が起こり、結合が最も強くなる。

共鳴領域の外では：

- $\omega>cq$：$\vec{E}_T$ と $\vec{P}$ は逆向きで、横振動の復元力が増える；$q\approx0$ のとき $\vec{E}_T=-\vec{P}/\varepsilon_0$ となり、縦場と同じ形になる；$\omega_T$ は増加する。

- $\omega< cq$：$\vec{E}_T$ と $\vec{P}$ は同じ向きで、復元力を減らし、$\omega_T$ は減少する；$\omega\ll cq$ のとき $\vec{E}_T\to0$ で、復元力を減らす作用 $\to0$、 したがって共鳴周波数は弾性復元力だけで決まる：$\omega=\omega_{TO}$。

**3.5.2 長波長光学波の巨視的運動方程式.**

**① 運動方程式.** 単位胞内には $+q$（$m_+$）と $-q$（$m_-$）だけがあり、等方的な連続媒質であると仮定する。 長波長近似では、結晶中のいたるところで $\vec{u}_+-\vec{u}_-$ はほとんど同じなので、

$$
\vec{W}=\Big(\frac\mu\Omega\Big)^{1/2}(\vec{u}_+-\vec{u}_-)=\rho^{1/2}(\vec{u}_+-\vec{u}_-)
$$

で長波長光学分枝の振動を記述できる。

- 運動エネルギー密度 $T=\frac12\dot{\vec{W}}^2$；

- ポテンシャルエネルギー密度 $V=V_{\text{弾}}+V_{\text{極}}=-\displaystyle\int_0^W\vec{F}\cdot d\vec{W}-\int_0^E\vec{P}\cdot d\vec{E}$、$\vec{F}$ は弾性復元力；調和近似で $\vec{F}=b_{11}\vec{W}$、$b_{11}<0$。

$\vec{P}=\vec{P}_{\text{変位}}+\vec{P}_{\text{電子}}$（正負イオンの変位；内部場 $\vec{E}$ による電子の偏り）。線形近似では $\vec{P}=b_{12}\vec{W}+b_{22}\vec{E}$ なので

$$
V=-\Big(\frac12b_{11}\vec{W}^2+b_{12}\vec{W}\cdot\vec{E}+\frac12b_{22}\vec{E}^2\Big),\qquad b_{ij}\ \text{：動力学係数}.
$$

ラグランジアン密度：

$$
\mathcal L=T-V=\frac12\dot{\vec{W}}^2+\frac12b_{11}W^2+b_{12}\vec{W}\cdot\vec{E}+\frac12b_{22}E^2 .
$$

これから $\vec{W}$ に共役な運動量 $\vec{p}=\partial\mathcal L/\partial\dot{\vec{W}}=\dot{\vec{W}}$ が決まり、

$$
H=\frac12\dot{\vec{W}}^2-\Big(\frac12b_{11}W^2+b_{12}\vec{W}\cdot\vec{E}+\frac12b_{22}E^2\Big).
$$

正準方程式 $\ddot{\vec{W}}=b_{11}\vec{W}+b_{12}\vec{E}$。

> **【黄昆方程式】**
> 
> $$\begin{cases}\ddot{\vec{W}}=b_{11}\vec{W}+b_{12}\vec{E},\\ \vec{P}=b_{21}\vec{W}+b_{22}\vec{E},\end{cases}\qquad b_{12}=b_{21}.$$
>
> **現象論的な連立方程式**であり、$b_{ij}$ は実験で決める。
>

**② 誘電関数と動力学係数 $b_{11},b_{12},b_{22}$ の関係.**

1.  $\vec{E}$ が一定の静電場で、$\vec{W}$ が静的な変位だけなら、$\ddot{\vec{W}}=0=b_{11}\vec{W}+b_{12}\vec{E}$ $\to$ $b_{11}\vec{W}=-b_{12}\vec{E}$。$\vec{P}$ に代入すると：

$$
\vec{P}=\Big(b_{22}-\frac{b_{12}^2}{b_{11}}\Big)\vec{E};\qquad\text{静電分極：}\ \vec{P}=[\varepsilon(0)-1]\varepsilon_0\vec{E},
$$

したがって $[\varepsilon(0)-1]\varepsilon_0=b_{22}-\dfrac{b_{12}^2}{b_{11}}$、$\varepsilon(0)$ は静的誘電関数である。

2.  $\vec{E}$ が高周波電場の場合：$\vec{E}$ の振動周波数は格子振動の周波数よりはるかに高く、$\vec{W}$ は変化についていけないので $\vec{W}=0$、したがって $\vec{P}=b_{22}\vec{E}$。 このとき結晶中には電子分極だけがある：$\vec{P}=[\varepsilon(\infty)-1]\varepsilon_0\vec{E}$。よって $[\varepsilon(\infty)-1]\varepsilon_0=b_{22}$、$\varepsilon(\infty)$ は高周波誘電率である。

したがって $[\varepsilon(0)-\varepsilon(\infty)]\varepsilon_0=-\dfrac{b_{12}^2}{b_{11}}$。 さらに $-b_{11}=\omega_{TO}^2=\omega_0^2$ も示せる。$\omega_{TO}$ は結合のない光学モードの周波数で、$\omega_0$ と書く。すると

> **【動力学係数】**
> 
> $$b_{11}=-\omega_0^2,\qquad b_{12}=b_{21}=\sqrt{\varepsilon_0[\varepsilon(0)-\varepsilon(\infty)]}\,\omega_0,\qquad b_{22}=[\varepsilon(\infty)-1]\varepsilon_0 .$$
>

$\varepsilon(0)$、$\varepsilon(\infty)$ は誘電的性質から得られる；$\omega_0$ は格子の赤外吸収スペクトルから測定できる。

**3.5.3 イオン結晶の長波長光学波の固有周波数 $\omega_{TO}$、$\omega_{LO}$.** 各単位胞に 2 原子あるいは 2 イオンがある $\to$ 光学分枝は 3 本（横 2 本、縦 1 本）。等方的な結晶では、2 本の横振動は縮退している。

![図 16](/posts/solid-state-physics-note-2/fig_16.png)

*図中の表記：时几乎不变 = のときほとんど変化しない、光学波 = 光学波*

長波長の条件では、$\omega$ は $q$ にほとんど依存せず、二つの周波数 $\omega_{TO}$（横）と $\omega_{LO}$（縦）だけに対応する。

- 非イオン結晶では：長波長の場合 $\omega_{TO}=\omega_{LO}$；

- イオン結晶では：縦振動が静電場的な場を生む $\to$ 復元力が増える $\to$ $\omega_{LO}>\omega_{TO}$。

横場との結合を考えなければ、系の固有振動は黄昆方程式と静電方程式を連立させて解ける：

$$
\begin{cases} \ddot{\vec{W}}=b_{11}\vec{W}+b_{12}\vec{E},\\ \vec{P}=b_{21}\vec{W}+b_{22}\vec{E},\\ \nabla\cdot\vec{D}=\nabla\cdot(\varepsilon_0\vec{E}+\vec{P})=0,\\ \nabla\times\vec{E}\approx0 & \text{（ここでは結合がないので、渦ありの場はひとまず省く）}. \end{cases}
$$

$\vec{W}=\vec{W}_T+\vec{W}_L$ とおく：$\nabla\times\vec{W}_T\neq0$、$\nabla\cdot\vec{W}_T=0$；$\nabla\times\vec{W}_L=0$、$\nabla\cdot\vec{W}_L\neq0$。

1.  $\ddot{\vec{W}}=b_{11}\vec{W}+b_{12}\vec{E}\ \xrightarrow{\nabla\times}\ \dfrac{d^2}{dt^2}\nabla\times\vec{W}=b_{11}\nabla\times\vec{W}+b_{12}\nabla\times\vec{E}$。 $\vec{W}=\vec{W}_T+\vec{W}_L$ かつ $\nabla\times\vec{W}_L=0$（さらに $\nabla\times\vec{E}\approx0$）なので、$\dfrac{d^2}{dt^2}\nabla\times\vec{W}_T=b_{11}\nabla\times\vec{W}_T$ を得る。 これを解くと、結合のない横波の固有振動数 $\omega_{TO}^2=\omega_0^2=-b_{11}$ が得られる：弾性復元力だけに依存する。

2.

$$
\begin{cases}\ddot{\vec{W}}=b_{11}\vec{W}+b_{12}\vec{E}\\ \vec{P}=b_{12}\vec{W}+b_{22}\vec{E}\end{cases}
\xrightarrow{\nabla\cdot}
\begin{cases}\nabla\cdot\ddot{\vec{W}}_L=\dfrac{d^2}{dt^2}(\nabla\cdot\vec{W}_L)=b_{11}\nabla\cdot\vec{W}_L+b_{12}\nabla\cdot\vec{E},\\ \nabla\cdot\vec{P}=b_{12}\nabla\cdot\vec{W}_L+b_{22}\nabla\cdot\vec{E}.\end{cases}
$$

$\nabla\cdot\vec{D}=\varepsilon_0\nabla\cdot\vec{E}+\nabla\cdot\vec{P}=0$ を用いると $\nabla\cdot\vec{E}=-\dfrac{b_{12}}{\varepsilon_0+b_{22}}\nabla\cdot\vec{W}_L$。 これを $\nabla\cdot\ddot{\vec{W}}_L=b_{11}\nabla\cdot\vec{W}_L+b_{12}\nabla\cdot\vec{E}$ に代入し直すと

$$
\frac{d^2}{dt^2}(\nabla\cdot\vec{W}_L)=\Big(b_{11}-\frac{b_{12}^2}{\varepsilon_0+b_{22}}\Big)\nabla\cdot\vec{W}_L,\qquad \omega_{LO}^2=-\Big(b_{11}-\frac{b_{12}^2}{\varepsilon_0+b_{22}}\Big)=\frac{\varepsilon(0)}{\varepsilon(\infty)}\,\omega_{TO}^2,
$$

ここで $[\varepsilon(0)-1]\varepsilon_0=b_{22}-\dfrac{b_{12}^2}{b_{11}}$、$[\varepsilon(\infty)-1]\varepsilon_0=b_{22}$ を用いた。

> **【LST 関係式（Lyddane–Sachs–Teller）】**
> 
> $$\frac{\omega_{LO}}{\omega_{TO}}=\Big[\frac{\varepsilon(0)}{\varepsilon(\infty)}\Big]^{1/2}$$
>

$\varepsilon(0)$ はすべての荷電粒子の応答であり、$\varepsilon(\infty)$ は電子の応答だけである $\to$ 一般に $\varepsilon(0)>\varepsilon(\infty)$。

- イオン結晶：長波長光学波の縦波の周波数 $\omega_{LO}$ $>$ 結合のない長波長光学波の横波の周波数 $\omega_{TO}$——縦波が復元力を増やすためである。

- 非イオン結晶では、格子の移動（$\vec{W}$）は変位分極（$\vec{P}$）を生まない（寄与なし）$\to$ $\omega_{LO}=\omega_{TO}$。

<strong>3.5.4 </strong>ポラリトン<strong>（polariton）.</strong> 次に横光学モードと電磁波の相互作用を議論する：共鳴条件 $\to$ フォノン–光子結合 $\to$ 電磁波の伝播特性が変わる。

![図 17](/posts/solid-state-physics-note-2/fig_17.png)

*図中の表記：类声子 = フォノン的、类光子 = 光子的、未耦合 = 結合なし、声子、 = フォノン、、声子、光子 = フォノン、光子、频隙中虚波矢大小 = 周波数ギャップ中の虚数波数ベクトルの大きさ、极化激元 = ポラリトン*

- $\omega_{TO}$ と光子の分散関係が交わる領域 $\to$ 共鳴領域。

- 長波長の横光学モードの周波数 $\omega_{TO}\approx10^{13}\ \text{s}^{-1}$ は遠赤外領域にある；共鳴時の波数ベクトルは $\approx\omega_{TO}/c\approx300\ \text{cm}^{-1}$； 一方 BZ 境界の波数ベクトルは $\approx10^7\ \text{cm}^{-1}$ なので、これらの結合過程は BZ の中心（小さな波数ベクトル）で起こる。

- フォノン–光子の結合した場の量子 $\to$ ポラリトン。

横場との結合のない長波長光学波の固有振動を議論したときは、横方向の分極が生む渦ありの電磁場を無視し（すなわち $\nabla\times\vec{E}\approx0$ とおき）、静電方程式と黄昆方程式を連立させて解いた。 フォノンと光子の結合問題を議論するときは、外部電磁場も横振動に伴う電磁場も渦ありなので、もはや $\nabla\times\vec{E}\approx0$ とはできず、マクスウェル方程式 $+$ 黄昆方程式を用いなければならない。

非磁性の絶縁性結晶では：透磁率 $\mu_r\approx1$、電流 $\vec{j}=0$、自由電荷 $\rho=0$。方程式は

$$
\begin{cases} \ddot{\vec{W}}=b_{11}\vec{W}+b_{12}\vec{E}, & \vec{P}=b_{21}\vec{W}+b_{22}\vec{E},\\[2pt] \nabla\times\vec{E}=-\mu_0\dfrac{\partial\vec{H}}{\partial t}, & \nabla\times\vec{H}=\dfrac{\partial}{\partial t}(\varepsilon_0\vec{E}+\vec{P}),\\[6pt] \nabla\cdot\vec{D}=\nabla\cdot(\varepsilon_0\vec{E}+\vec{P})=0, & \nabla\cdot\vec{H}=0. \end{cases}
$$

波動解を（波数ベクトル $\vec{q}$ として）$\vec{W}=\vec{W}_0e^{i(\vec{q}\cdot\vec{r}-\omega t)}$、$\vec{P}=\vec{P}_0e^{i(\vec{q}\cdot\vec{r}-\omega t)}$、$\vec{E}=\vec{E}_0e^{i(\vec{q}\cdot\vec{r}-\omega t)}$、$\vec{H}=\vec{H}_0e^{i(\vec{q}\cdot\vec{r}-\omega t)}$ とおき、 この波動解を元の方程式に代入すると：

$$
\begin{cases} -\omega^2\vec{W}_0=b_{11}\vec{W}_0+b_{12}\vec{E}_0, & \vec{P}_0=b_{12}\vec{W}_0+b_{22}\vec{E}_0,\\ \vec{q}\times\vec{E}_0=\mu_0\omega\vec{H}_0, & \vec{q}\times\vec{H}_0=-\omega(\varepsilon_0\vec{E}_0+\vec{P}_0),\\ \vec{q}\cdot(\varepsilon_0\vec{E}_0+\vec{P}_0)=0, & \vec{q}\cdot\vec{H}_0=0. \end{cases}
$$

$\vec{W}_0$ を消去すると $\vec{P}_0=\Big(b_{22}-\dfrac{b_{12}^2}{b_{11}+\omega^2}\Big)\vec{E}_0$；$\vec{q}\cdot(\varepsilon_0\vec{E}_0+\vec{P}_0)=0$ から

$$
(\vec{q}\cdot\vec{E}_0)\Big(\varepsilon_0+b_{22}-\frac{b_{12}^2}{b_{11}+\omega^2}\Big)=0 .
$$

2 通りの場合がある：

1.  縦波 $\vec{q}\cdot\vec{E}_0\neq0$ のとき、$\varepsilon_0+b_{22}-\dfrac{b_{12}^2}{b_{11}+\omega^2}=0$ を解いて

$$
\omega^2=\omega_{LO}^2=-\Big(b_{11}-\frac{b_{12}^2}{\varepsilon_0+b_{22}}\Big)=\Big[\frac{\varepsilon(0)}{\varepsilon(\infty)}\Big]\omega_{TO}^2\quad\text{（縦格子波の分散関係）},
$$

したがって縦フォノンは電磁場と結合しない。

2.  横波 $\vec{q}\cdot\vec{E}_0=0$：$(\vec{q}\cdot\vec{E}_0)\big(\varepsilon_0+b_{22}-\frac{b_{12}^2}{b_{11}+\omega^2}\big)=0$ から単純に $\omega$ を解くことはできない。 $\vec{q}\perp\vec{E}_0\perp\vec{H}_0$ に注意する。 $\vec{q}\times\vec{E}_0=\mu_0\omega\vec{H}_0$ から $qE_0-\mu_0\omega H_0=0$； $\vec{q}\times\vec{H}_0=-\omega(\varepsilon_0\vec{E}_0+\vec{P}_0)$ と $\vec{P}_0=\big(b_{22}-\frac{b_{12}^2}{b_{11}+\omega^2}\big)\vec{E}_0$ から $\omega\big(\varepsilon_0+b_{22}-\frac{b_{12}^2}{b_{11}+\omega^2}\big)E_0-qH_0=0$。

これは $E_0$、$H_0$ に関する斉次方程式であり、非自明な解をもつ条件は $\Delta=0$、すなわち

$$
\frac{q^2}{\mu_0\omega^2}=\varepsilon_0+b_{22}-\frac{b_{12}^2}{b_{11}+\omega^2}.
$$

さらに $\mu_0\varepsilon_0=1/c^2$ から $\to$ $\dfrac{q^2c^2}{\omega^2}=\varepsilon(\infty)\dfrac{\omega_{LO}^2-\omega^2}{\omega_{TO}^2-\omega^2}$、これより

$$
\varepsilon(\infty)\omega^4-[\varepsilon(\infty)\omega_{LO}^2+c^2q^2]\omega^2+c^2q^2\omega_{TO}^2=0 .
$$

こうしてポラリトンの分散関係が得られる：

> **【ポラリトンの分散関係（横格子波）】**
> 
> $$\omega_\pm^2(q)=\frac12\Big\{\omega_{LO}^2+\frac{c^2q^2}{\varepsilon(\infty)}\pm\Big[\omega_{LO}^4+\frac{c^4q^4}{\varepsilon^2(\infty)}+\frac{2c^2q^2}{\varepsilon(\infty)}\big(\omega_{LO}^2-2\omega_{TO}^2\big)\Big]^{1/2}\Big\}$$
>

1.  小さな波数ベクトルの領域 $q\to0$ では：横振動・縦振動の電場による復元力はほぼ $-\vec{P}/\varepsilon_0$、

$$
\omega_+^2\approx\omega_{LO}^2\ \ \text{（フォノン的）},\qquad \omega_-^2\approx c^2q^2/\varepsilon(0)\ \ \text{（低周波の光子の分散関係、光子的）}.
$$

2.  $qc\gg\omega_L\sqrt{\varepsilon(\infty)}$：

$$
\omega_+^2\approx c^2q^2/\varepsilon(\infty)\ \ \text{（光子的）},\qquad \omega_-^2\approx\omega_{TO}^2\ \ \text{（フォノン的）}.
$$

このとき横振動が生む電場 $\vec{E}_T\to0$ であり、振動数は結合がないときの値にほぼ等しい。

共鳴領域では結合が強く、TO フォノンも光子ももはや独立な素励起ではない $\to$ 光子とフォノンの混成モード。

![図 18](/posts/solid-state-physics-note-2/fig_18.png)

*図中の表記：无耦合）各向同性 = 結合なし）等方的、非离子晶体 = 非イオン結晶、支简并横模、 = 本の縮退した横モード、、支纵模： = 本の縦モード：、二者在各向同性非离子晶体中进一步简并 = 両者は等方的な非イオン結晶ではさらに縮退する、无耦合）离子晶体 = 結合なし）イオン結晶*

![図 19](/posts/solid-state-physics-note-2/fig_19.png)

*図中の表記：纵模不耦合 = 縦モードは結合しない、新的横模的色散关系 = 新しい横モードの分散関係*

**Summary.**

- $N$ 個の単位胞、単位胞内に $n$ 個の原子をもつ 3 次元結晶は $3Nn$ 自由度をもつ $\to$ したがって $3Nn$ 個の独立な振動モードがある。

- Born–Kármán 周期境界条件 $\to$ 1BZ 内で一様に分布する $N$ 個の $\vec{q}$ しかとれない。

- 永年方程式の $\omega(\vec{q})$ の解 $\to$ $3n$ 個の解： 3 本の音響波（単位胞の重心の自由度で、単位胞を完全に一つの粒子とみなす）； $3n-3$ 本の光学波（単位胞内の原子の相対運動の自由度）で、BZ の高対称点やそれを結ぶ線上では $2(n-1)$ 本の横波（振動 $\perp\vec{q}$）と $n-1$ 本の縦波（振動 $\parallel\vec{q}$）に分かれる。

- 本節では光学波を、しかも長波長極限（$q\to0$）で議論した：イオン結晶の単位胞内の原子は逆向きに運動する（$\oplus\!\to\ \leftarrow\!\ominus$）。 NaCl を例にとると $n=2$ で、光学波は 3 本ある。黄昆方程式 $\ddot{\vec{W}}=b_{11}\vec{W}+b_{12}\vec{E}$、$\vec{P}=b_{21}\vec{W}+b_{22}\vec{E}$ $\xrightarrow{\text{係数の解析}}$ $b_{11}=-\omega_{TO}^2=-\omega_0^2$、$b_{12}=b_{21}=[\varepsilon(0)-\varepsilon(\infty)]^{1/2}\varepsilon_0^{1/2}\omega_0$、$b_{22}=[\varepsilon(\infty)-1]\varepsilon_0$。

- LST 関係式：$\omega_{LO}/\omega_{TO}=[\varepsilon(0)/\varepsilon(\infty)]^{1/2}$。

**② 光子–フォノン結合が生む周波数禁止帯.**

![図 20](/posts/solid-state-physics-note-2/fig_20.png)

*図中の表記：频率禁带 = 周波数禁止帯、新的横模的色散关系 = 新しい横モードの分散関係、纵模不耦合 = 縦モードは結合しない*

$\omega_{TO}<\omega<\omega_{LO}$ の範囲にはポラリトンモードが存在しない：この周波数では電磁波は結晶内を伝播できない。**（格子波の周波数とはどういう関係にあるのか？）**

$\bigstar$ 誘電関数 $\varepsilon(\omega)=c^2q^2/\omega^2$ を考える **（これはどうやって与えられるのか？）**。$\dfrac{c^2q^2}{\omega^2}=\varepsilon(\infty)\dfrac{\omega_{LO}^2-\omega^2}{\omega_{TO}^2-\omega^2}$ と合わせると

$$
\varepsilon(\omega)=\varepsilon(\infty)\frac{\omega_{LO}^2-\omega^2}{\omega_{TO}^2-\omega^2},\qquad \omega=\omega_{LO}\ \text{が零点},\ \ \omega=\omega_{TO}\ \text{が極}.
$$

![図 21](/posts/solid-state-physics-note-2/fig_21.png)

$\omega_{TO}$ と $\big(\frac{\varepsilon(0)}{\varepsilon(\infty)}\big)^{1/2}\omega_{TO}$ の間では $q$ は虚数 $\to$ 減衰波：$\varepsilon(\omega)=\dfrac{c^2q^2}{\omega^2}<0\ \to\ q^2<0$ だからである。

$$
\text{結晶の反射率}\quad R(\omega)=\bigg|\frac{\sqrt{\varepsilon(\omega)}-1}{\sqrt{\varepsilon(\omega)}+1}\bigg|=1\qquad(\sqrt{\varepsilon(\omega)}\ \text{は虚数}).
$$

周波数禁止帯内の電磁波は、すべて反射される。

実験（Expr.）：NaCl の反射率は 100% には達しない。結晶自体に損失があるからである；温度 $\nearrow$、損失 $\nearrow$。

![図 22](/posts/solid-state-physics-note-2/fig_22.png)

*図中の表記：波长 = 波長*

ただし厚さが波長より小さい薄膜では、$\omega\to\omega_{LO}$ で $|q|$ が小さく、透過しうる。

---

## 2.2　局在モード、フォノン状態密度、熱膨張、格子熱伝導

完全復活～

知乎のクリエイターレベルが収益化できるところまで来ていたことに気づいてびっくり～

ところが、アカウント連携でつまずくか、おすすめの質問に興味が湧かないかのどっちかだった～

まあいいか～

### 3.6　不完全格子の振動：局在モード

前の数節 $\to$ 理想的で完全な格子；本節 $\to$ 不完全性（格子欠陥、表面効果）$\to$ 完全な無秩序。 本節で議論する簡単化したモデル：不純物原子を含む一次元原子鎖。

**3.6.1 1次元の完全な単原子鎖.** まず完全な鎖の場合を振り返る。分散関係の復習：

$$
u_l=Ae^{i[qla-\omega(q)t]},\quad q\in\text{1BZ};\qquad \omega(q)=\omega_m\Big|\sin\Big(\frac12qa\Big)\Big|,\quad \omega_m=2\sqrt{\beta/m}.
$$

1.  $\omega\le\omega_m$：波数ベクトル $q$ は実数解をもち、結晶中を減衰せずに伝播する格子波に対応する $\to$ **拡張モード**（extended mode）。

2.  $\omega>\omega_m$：解の $q$ が $\operatorname{Re}(q)>0$ をもつと仮定すると、$\sin(\frac12qa)=\omega/\omega_m>1$ なので $q\in\mathbb C$ は複素数となり、減衰項をもつ：$q=q_1+iq_2$、

$$
\sin\Big(\frac12qa\Big)=\sin\frac12(q_1+iq_2)a=\sin\Big(\frac12q_1a\Big)\cosh\Big(\frac12q_2a\Big)+i\cos\Big(\frac12q_1a\Big)\sinh\Big(\frac12q_2a\Big).
$$

$\omega/\omega_m\in\mathbb R$ であり $q_2\neq0$ なので $\cos(\frac12q_1a)=0$、よって $\frac12q_1a=(h\pm\frac12)\pi$、$q_1=(h\pm\frac12)\frac{2\pi}a=K_h\pm\frac\pi a$。 $q_1\in$ 1BZ なので $q_1=\frac\pi a$；また $q_2=\frac2a\operatorname{arccosh}\frac\omega{\omega_m}$。

![図 23](/posts/solid-state-physics-note-2/fig_23.png)

*図中の表記：平面内的复波矢支 = 平面内の複素波数ベクトルの分枝*

したがって振動は

$$
\begin{aligned} u_n=Ae^{i(qna-\omega t)}&=Ae^{i(\frac\pi a+i\frac2a\operatorname{arccosh}\frac\omega{\omega_m})na-i\omega t} =Ae^{in\pi}\underbrace{e^{-2n\operatorname{arccosh}\frac\omega{\omega_m}}}_{\text{}n\text{ とともに減衰}}\underbrace{e^{-i\omega t}}_{\text{振動}}\\ &=A(-1)^ne^{-\alpha n}e^{-i\omega t},\qquad \alpha\equiv2\operatorname{arccosh}\frac\omega{\omega_m}. \end{aligned}
$$

![図 24](/posts/solid-state-physics-note-2/fig_24.png)

この後、不純物が局在モードを生み出すことを見る。

**3.6.2 欠陥を一つ含む一次元原子鎖.**

![図 25](/posts/solid-state-physics-note-2/fig_25.png)

$\varepsilon=\dfrac{m-m'}{m}$ とおく：$\varepsilon\in(0,1)$ は軽い不純物；$\varepsilon\in(-\infty,0)$ は重い不純物。

まずハミルトニアン $H=T+V$ を書く：

$$
T=\frac12m\sum_l\dot u_l^2+\frac12(m'-m)\dot u_0^2,\qquad V=\frac12\beta\sum_l(u_{l+1}-u_l)^2\ \ \text{（調和近似でのポテンシャルエネルギー）}.
$$

不純物原子が並進対称性を壊すので、$u_l$ を格子波解の形には書けない；しかし完全な原子鎖の振動モードで Fourier 展開することはできる（**実は一般化座標の取り替えである**）：

$$
u_l=\frac1{\sqrt N}\sum_qQ_qe^{iqla}\qquad\text{（$u_l$ を基準モード $Q_q$ の座標に置き換える）}.
$$

したがって運動エネルギーは

$$
\begin{aligned} T&=\frac12m\sum_l\dot u_l^2+\frac12(m'-m)\dot u_0^2 =\frac12m\sum_l\sum_q\sum_{q'}\frac1N\dot Q_q\dot Q_{q'}e^{i(q+q')la}+\frac12\,\frac{m'-m}N\sum_q\sum_{q'}\dot Q_q\dot Q_{q'}\\ &=\frac12m\sum_q\dot Q_q\dot Q_{-q}+\underbrace{\frac12\,\frac{m'-m}N\Big(\sum_q\dot Q_q\Big)^2}_{\text{完全な鎖にはこの項はない}}, \end{aligned}
$$

ここで直交関係 $\frac1N\sum_le^{i(q+q')la}=\delta_{q,-q'}$ を用いた。ポテンシャルエネルギーは

$$
V=\frac12m\sum_q\omega_0^2(q)\,Q_qQ_{-q},\qquad \omega_0^2(q)=\frac{2\beta}m\big(1-\cos(qa)\big)\ \text{は完全結晶の固有振動数}.
$$

$L=T-V$（座標を取り替えて運動方程式を解く）：

$$
P_{-q}=\frac{\partial L}{\partial\dot Q_{-q}}=m\dot Q_q+\frac{m'-m}N\sum_{q'}\dot Q_{q'},\qquad \text{正準方程式}\ \dot P_{-q}=-\frac{\partial H}{\partial Q_{-q}}=-m\omega_0^2(q)Q_q,
$$

より

$$
m\ddot Q_q+\frac{m'-m}N\sum_{q'}\ddot Q_{q'}=-m\omega_0^2(q)Q_q\qquad\text{（{$N$ 個の運動方程式}、斉次 2 階 ODE）}.
$$

$Q_q\sim e^{-i\omega t}$ を代入する。ここで $\omega$ は（欠陥を含む結晶の）求めるべき周波数である：すべての解はこの形であるはずで、$N$ 個の $\omega$ を解けば、一般の $Q_q$（$u_n$）はそれぞれ $\omega$ での振動の線形結合で構成される。すると

$$
Q_q=\frac\varepsilon N\,\frac{\omega^2}{\omega^2-\omega_0^2(q)}\sum_{q'}Q_{q'},\qquad \sum_qQ_q=\Big[\sum_q\frac\varepsilon N\,\frac{\omega^2}{\omega^2-\omega_0^2(q)}\Big]\sum_{q'}Q_{q'} .
$$

> **【欠陥を一つ含む原子鎖の固有振動数】**
> 
> $$F(\omega^2)=\frac{\varepsilon\omega^2}N\sum_q\frac1{\omega^2-\omega_0^2(q)}=1\qquad\text{（超越方程式、グラフを描いて解く）}$$
>

![図 26](/posts/solid-state-physics-note-2/fig_26.png)

*図中の表記：轻杂质 = 軽い不純物、重杂质 = 重い不純物、移到禁带 = 禁止帯へ移る*

1.  軽い不純物：各固有振動数は高周波側へ移動する；一つの振動モードが $\omega>\omega_m$ の禁止帯へ移る $\to$ 不純物原子を中心とする局在モード（$\omega>\omega_m$ なので減衰波となる）。

2.  重い不純物：各固有振動数は低周波側へ移動し、局在モードは分裂して出てこない。これはいま単原子の音響分枝を議論しており、その下端が $\omega=0$（原子がすなわち重心）にあるからである。 複合格子では光学分枝のバンドの下端はゼロでないので、重い不純物は光学分枝のバンドの禁止帯に局在モードを生じうる：下端があり、禁止帯があり、そして重い不純物 $\to$ 固有振動数が下がる。

![図 27](/posts/solid-state-physics-note-2/fig_27.png)

*図中の表記：有下界，有禁带 = 下端があり、禁止帯がある*

**3.6.3 局在モード.** 先ほどはフーリエ変換（完全な鎖の基準座標への取り替え）によって欠陥を含む一次元原子鎖の振動数を求めた：$\omega_0^2(q)\to\omega^2(q)$、$q$ は $N$ 個の離散値。 軽い不純物 $\to$ 局在モード：ここでは運動方程式から出発してこの局在モードを議論する。$u_l$ の運動方程式：

$$
\begin{cases} m'\ddot u_0-\beta(u_1+u_{-1}-2u_0)=0, & l=0,\\ m\ddot u_l-\beta(u_{l+1}+u_{l-1}-2u_l)=0, & l\neq0. \end{cases}
$$

$l=0$ に不純物がある $\to$ 並進対称性が壊れる：波のような解 $e^{i(qna-\omega t)}$ は使えないが、$u_l$ の時間依存性は $u_l=U_le^{-i\omega t}$ の形にとれる。方程式に代入すると：

$$
\begin{cases} U_1+U_{-1}+\Big[\dfrac{4\omega^2}{\omega_m^2}(1-\varepsilon)-2\Big]U_0=0, & n=0,\\[8pt] U_{n+1}+U_{n-1}+\Big[\dfrac{4\omega^2}{\omega_m^2}-2\Big]U_n=0, & n\neq0. \end{cases}
$$

対称性から、対称解 $U_n=U_{-n}$ と反対称解 $U_n=-U_{-n}$ がありうる。 反対称解では $U_0=0$、$U_1+U_{-1}=0$ なので $n=0$ の方程式は役に立たない；そこで対称解を考え、$U_n=A\lambda^{|n|}$ とおく。

二番目の式に代入すると：$A\Big[\lambda^{|n+1|}+\lambda^{|n-1|}+\lambda^{|n|}\Big(\dfrac{4\omega^2}{\omega_m^2}-2\Big)\Big]=0$、したがって

$$
\lambda^2+\Big(\frac{4\omega^2}{\omega_m^2}-2\Big)\lambda+1=0,\qquad \begin{cases}\lambda_+\lambda_-=1,\\ \lambda_++\lambda_-=2-\dfrac{4\omega^2}{\omega_m^2}.\end{cases}
$$

**① $\omega<\omega_m$ のとき**、禁止帯にはなく $\Delta<0$：解は共役な複素根 $\lambda=e^{\pm iqa}$——これはまさに格子波で隣り合う原子の間の位相差であり、拡張モードに対応する。したがって

$$
U_l=Ae^{iqa|l|}+Be^{-iqa|l|},\qquad u_l=U_le^{-i\omega t}\ \ \text{を方程式に代入すると}\ \ \omega^2=\omega_m^2\sin^2\Big(\frac12qa\Big).
$$

これは分散関係（$\omega<\omega_m$）が変化しないことを示している。もともと Born–Kármán 境界条件のもとでは、一様に分布する $q$ が離散的な周波数 $\omega_{0i}$ に対応していた；欠陥（軽い不純物）があると、各 $\omega_{0i}$ は上がる。

![図 28](/posts/solid-state-physics-note-2/fig_28.png)

*図中の表記：移到局域模 = 局在モードへ移る*

$U_0$ の方程式 $U_1+U_{-1}+\big[\frac{4\omega^2}{\omega_m^2}(1-\varepsilon)-2\big]U_0=0$ に代入すると

$$
\begin{gathered} (Ae^{iqa}+Be^{-iqa})+(Ae^{iqa}+Be^{-iqa})+\Big[\frac{4\omega^2}{\omega_m^2}(1-\varepsilon)-2\Big](A+B)=0\\ \to\ \frac{Ae^{iqa}+Be^{-iqa}}{A+B}+\Big(\frac{2\omega^2}{\omega_m^2}(1-\varepsilon)-1\Big)=0 . \end{gathered}
$$

$U_l$ は実数の変位なので $A^*=B$：$A=\frac C2e^{-i\delta}$、$B=\frac C2e^{i\delta}$ $\Rightarrow$ $U_l=C\cos(qa|l|-\delta)$。代入すると

$$
\frac{\cos(qa-\delta)}{\cos\delta}=2\sin^2\frac{qa}2\,(\varepsilon-1)+1 .
$$

$\omega<\omega_m$ の振動モードは、完全な鎖と比べてわずかに変化するだけで、すべて拡張モードであり、小さなずれ $\delta$ をもつ。そこで位相シフトを解くと

> **【拡張モードの位相シフト】**
> 
> $$\tan\delta=\varepsilon\tan\Big(\frac12qa\Big)$$
>
> 位相シフト $\delta$ は $\varepsilon$ と波数ベクトル $q$ に依存する：$m'$ と $m$ の差が大きいほど、また波長が短いほど、位相シフト $\delta$ は大きい。
>

**② $\omega>\omega_m$ のとき**、$\lambda$ の方程式は実根をもち、$U_l=A\lambda^{|l|}$：

$$
2\lambda+\frac{4\omega^2}{\omega_m^2}(1-\varepsilon)-2=0\ \ (l=0),\qquad \lambda^2+\Big(\frac{4\omega^2}{\omega_m^2}-2\Big)\lambda+1=0\ \ (l\neq0).
$$

$\omega$ を消去すると $(\lambda-1)\big[\lambda(1+\varepsilon)+(1-\varepsilon)\big]=0$、よって $\lambda=1$（格子振動には対応しない）と $\lambda=-\dfrac{1-\varepsilon}{1+\varepsilon}$。

軽い不純物 $0<\varepsilon<1$：$\lambda<0$、$|\lambda|<1$ なので

> **【局在モード】**
> 
> $$\omega^2=\frac{\omega_m^2}{1-\varepsilon^2},\qquad u_l=A(-1)^{|l|}\Big(\frac{1-\varepsilon}{1+\varepsilon}\Big)^{|l|}e^{-i\omega t}\quad\text{（隣り合う原子は逆向きに振動する）},$$
>
> 解は $u_l=A(-1)^le^{-\alpha|l|}e^{-i\omega t}$、$\alpha=\ln\dfrac{1+\varepsilon}{1-\varepsilon}$ と書くこともできる。
>

**結論**：周期構造がどのように壊れても、局在状態が現れうる。

**Summary（欠陥を含む単原子鎖）.**

- 完全な鎖の基準座標をそのまま用いる： $T=\frac12m\sum\dot Q_q\dot Q_{-q}+\frac12\frac{m'-m}N\big(\sum\dot Q_q\big)^2$、$V=\frac12m\sum_q\omega_0^2(q)Q_qQ_{-q}$。

- 運動方程式：$P_{-q}=\dfrac{\partial L}{\partial\dot Q_{-q}}=m\dot Q_q+\dfrac{m'-m}N\sum_{q'}\dot Q_{q'}$、  
  $\dot P_{-q}=-\dfrac{\partial H}{\partial Q_{-q}}=-m\omega_0^2(q)Q_q$ $\to$ $m\ddot Q_q+\frac{m'-m}N\sum_{q'}\ddot Q_{q'}=-m\omega_0^2(q)Q_q$。

- 波動解（時間依存性 $e^{-i\omega t}$）を代入すると $Q_q=\dfrac\varepsilon N\dfrac{\omega^2}{\omega^2-\omega_0^2(q)}\sum_{q'}Q_{q'}$、さらに和をとれば $F(\omega^2)=\dfrac{\varepsilon\omega^2}N\sum_q\dfrac1{\omega^2-\omega_0^2(q)}$ が得られる。

- 同様に局在モードの運動方程式：$u_1+u_{-1}+\big(\frac{4\omega^2}{\omega_m^2}(1-\varepsilon)-2\big)u_0=0$；  
  $u_{l+1}+u_{l-1}+\big(\frac{4\omega^2}{\omega_m^2}-2\big)u_l=0$（$l\neq0$）。 対称解（反対称解は省略）：$u_l=U_le^{-i\omega t}$、$U_l=A\lambda^{|l|}$ とおく。

  1.  $\omega<\omega_m$：$\lambda=e^{\pm iqa}$、$U_l=Ae^{iqa|l|}+Be^{-iqa|l|}$、$A=\frac C2e^{-i\delta}$、$B=\frac C2e^{i\delta}$、$\tan\delta=\varepsilon\tan(\frac12qa)$；

  2.  $\omega>\omega_m$：$\lambda=-\frac{1-\varepsilon}{1+\varepsilon}$（$\lambda=1$ は捨てる）。

### 3.7　格子比熱

<strong>3.7.1 </strong>フォノン状態密度<strong>（phonon density of states）.</strong> 一つの基準モードが一つのフォノンに対応する。

$$
U^V(T,V)=\sum_{\vec{q},s}\Big[n_{\vec{q}s}(T)+\frac12\Big]\hbar\omega_s(\vec{q}),\qquad n_{\vec{q}s}(T)=\big[e^{\hbar\omega_s(\vec{q})/k_BT}-1\big]^{-1}\ \text{は平均フォノン数}.
$$

$\to$ 比熱

$$
C_V(T)=\left.\frac{\partial U^V(T,V)}{\partial T}\right|_V=\sum_{\vec{q},s}C[\omega_s(\vec{q})],\qquad C[\omega_s(\vec{q})]=k_B\frac{\big(\frac{\hbar\omega_s(\vec{q})}{k_BT}\big)^2e^{\hbar\omega_s(\vec{q})/k_BT}}{\big(e^{\hbar\omega_s(\vec{q})/k_BT}-1\big)^2},
$$

$C[\omega_s(\vec{q})]$ は $\omega_s(\vec{q})$ の熱容量への寄与を表す。 $\vec{q}$ は $\vec{q}$ 空間で準連続的に分布しているので、独立な $\vec{q}$（$\vec{q}\in$ 1BZ）についての和は積分で置き換えられる：

$$
C_V(T)=\underbrace{\frac V{(2\pi)^3}}_{\text{}\vec{q}\text{ 空間の波数ベクトル密度}}\sum_s\int_{\Omega^*}d\vec{q}\ C[\omega_s(\vec{q})],
$$

$d^3q$ は、もとの準連続分布のうち $\dfrac{d^3q}{(2\pi)^3/V}$ 個の（とりうる）波数ベクトルを占める。 また $C[\omega_s(\vec{q})]$ は $\omega$ のみに依存するので、$\omega$ についての積分とみなすこともできるが、分布はもはや準連続ではないので、重み因子 $\rho(\omega)$ を導入する：

$$
C_V(T)=\int_0^\infty\rho(\omega)\,C(\omega)\,d\omega,\qquad C(\omega)=k_B\frac{\big(\frac{\hbar\omega}{k_BT}\big)^2e^{\hbar\omega/k_BT}}{\big(e^{\hbar\omega/k_BT}-1\big)^2}\ \ \text{（ボルツマン分布を用いてすでに導出）}.
$$

全モード数は独立な $\vec{q}$ の数と等しいはずである：$\int_0^\infty\rho(\omega)d\omega=3nN$。$\int_0^\infty\rho(\omega)d\omega=\frac V{(2\pi)^3}\sum_s\int_{\Omega^*}d\vec{q}$ なので、 両辺に $\delta(\omega-\omega_s(\vec{q}))$ を作用させ、$\delta$ 関数を用いると $\to$

$$
\rho(\omega)=\frac V{(2\pi)^3}\sum_s\int_{\Omega^*}d\vec{q}\ \delta[\omega-\omega_s(\vec{q})]\qquad\text{（物理的意味：$\{\omega_s(\vec{q})\}_{\vec{q},s}$ の中から $\omega$ を選び出す）},
$$

$\Omega^*=(2\pi)^3/\Omega$、$V=N\Omega$。

より具体的な描像：

![図 29](/posts/solid-state-physics-note-2/fig_29.png)

*図中の表記：空间 = 空間*

$\omega\sim\omega+d\omega$ 内のモード数：小さな体積要素 $d^3q=dS_\omega\,dq_\perp$、$d\omega=|\nabla_{\vec{q}}\omega_s(\vec{q})|\,dq_\perp$ なので $dq_\perp=\dfrac{d\omega}{|\nabla_{\vec{q}}\omega_s(\vec{q})|}$。

$$
\sum_{\omega\ \text{表面}}d^3q\cdot\underbrace{\frac V{(2\pi)^3}}_{\text{一様分布}}=\frac V{(2\pi)^3}\sum_s\iint dS_\omega\,dq_\perp=\frac V{(2\pi)^3}\sum_s\iint\frac{dS_\omega}{|\nabla_{\vec{q}}\omega_s(\vec{q})|}\,d\omega .
$$

したがって

$$
\begin{aligned} \rho(\omega)&=\frac V{(2\pi)^3}\sum_s\iiint dS_\omega\,dq_\perp\,\delta(\omega-\omega(\vec{q})) =\frac V{(2\pi)^3}\sum_s\iiint\frac{dS_\omega}{|\nabla_{\vec{q}}\omega_s(\vec{q})|}\,\delta(\omega-\omega(\vec{q}))\,d\omega\\ &=\frac V{(2\pi)^3}\sum_s\iint\frac{dS_\omega}{|\nabla_{\vec{q}}\omega_s(\vec{q})|}. \end{aligned}
$$

これで $\rho(\omega)$ のもう一つの表式が得られる：

> **【フォノン状態密度】**
> 
> $$\rho(\omega)=\frac V{(2\pi)^3}\sum_s\int_{\Omega^*}d\vec{q}\ \delta[\omega-\omega_s(\vec{q})] \ \xrightarrow{\text{積分の仕方を変える}}\ \rho(\omega)=\frac V{(2\pi)^3}\sum_s\iint_{S_\omega}\frac{dS_\omega}{|\nabla_{\vec{q}}\omega_s(\vec{q})|}$$
>
> ここで $\sum_s\iint_{S_\omega}\frac{dS_\omega}{|\nabla_{\vec{q}}\omega_s|}$ は次元ごとに次のようになる：
> 
> $$\begin{cases} \text{3D：}\ \displaystyle\sum_s\iint\frac{dS_\omega}{|\nabla_{\vec{q}}\omega_s(\vec{q})|} & \text{（等周波数面）},\\[10pt] \text{2D：}\ \displaystyle\sum_s\oint\frac{dl_m}{|\nabla_{\vec{q}}\omega_s(\vec{q})|} & \text{（等周波数線）},\\[10pt] \text{1D：}\ \displaystyle\sum_s\frac{2}{|d\omega_s(q)/dq|} & \text{（2 点）}. \end{cases}$$
>

フォノン状態密度は熱励起の主要な特徴を反映する $\to$ 格子中の格子振動に関係する物理過程を決める。

フォノンの群速度 $\vec{v}(\vec{q})=\nabla_{\vec{q}}\omega(\vec{q})=0$ となる臨界点は、$\rho(\omega)$ の特異点を与える：**ヴァン・ホーヴ特異点**（van Hove singularity）。

![図 30](/posts/solid-state-physics-note-2/fig_30.png)

$\vec{q}$ 空間の臨界点 $\vec{q}_c$ は重要な意味をもつ。$\vec{q}_c$ の近くで（局所的な主軸座標系で）展開すると：

$$
\omega_s(\vec{q})=\omega_c+\alpha_1\xi_1^2+\alpha_2\xi_2^2+\alpha_3\xi_3^2 .
$$

臨界点は 4 種類：

①；$\alpha_1,\alpha_2,\alpha_3<0$；$\vec{q}_c$ は局所極大点。

②；$\alpha_1,\alpha_2,\alpha_3>0$；$\vec{q}_c$ は局所極小点。

③；$\alpha_1,\alpha_2,\alpha_3$ のうち一つが正で二つが負；$\vec{q}_c$ は第一種の鞍点。

④；$\alpha_1,\alpha_2,\alpha_3$ のうち一つが負で二つが正；$\vec{q}_c$ は第二種の鞍点。

![図 31](/posts/solid-state-physics-note-2/fig_31.png)

*図中の表記：极小 = 極小、极大 = 極大、对应的 = に対応する、奇点 = 特異点*

**Summary.** 格子比熱 $\xrightarrow{\text{に帰着}}$ フォノン状態密度 $\rho(\omega)$：これには格子力学の方程式を厳密に解く必要がある。 $\omega_s(\vec{q})$ の分散関係を解く $\to$ $|\nabla_{\vec{q}}\omega_s(\vec{q})|$ $\to$ $\rho(\omega)=\frac V{(2\pi)^3}\sum_s\iint\frac{dS_\omega}{|\nabla_{\vec{q}}\omega_s(\vec{q})|}$；モデルが異なれば簡単化の仕方も異なる。

**3.7.2 アインシュタイン模型.** $\omega_s(\vec{q})=\omega_E$ という単一の周波数とすると $\rho_E(\omega)=3nN\,\delta(\omega-\omega_E)$、したがって

$$
C_V^E(T)=\int_0^\infty C(\omega)\,3nN\,\delta(\omega-\omega_E)\,d\omega=3nNk_B\frac{(\hbar\omega_E/k_BT)^2e^{\hbar\omega_E/k_BT}}{\big(e^{\hbar\omega_E/k_BT}-1\big)^2}.
$$

実験と比較する：特性温度——アインシュタイン温度 $T_E=\hbar\omega_E/k_B$ を、フィッティングで最も合う値にとる。 しかし $T\to0$ で $C_V^E$ は指数関数的に 0 に近づくのに対し、$C_V^{\text{Expr.}}\propto T^3$ である。

**3.7.3 デバイ模型.** 結晶を連続媒質として扱い、結晶中の長波長の音響波を考える：$\omega_s(\vec{q})=c_sq$、$c_s=c_l,c_t$ はそれぞれ縦波・横波の速さ。 連続媒質の自由度は無限 $\to$ $\omega$（$q$）に上限が必要：1BZ を球とみなす。

$$
\frac{4\pi}3q_D^3=\Omega^*,\qquad q_D=\Big(\frac{6\pi^2N}V\Big)^{1/3}\qquad\text{（実格子の単位胞を球 }\tfrac{4\pi}3r_s^3=\Omega\text{ とみなしてもよい）}.
$$

平均音速 $\dfrac3{\bar c^3}=\dfrac1{c_l^3}+\dfrac2{c_t^3}$（縦波 1 本、横波 2 本）とすると $\omega_D=\bar cq_D=\Big(\dfrac{6\pi^2N}V\Big)^{1/3}\bar c$。するとフォノン状態密度は

$$
\rho(\omega)=\frac V{(2\pi)^3}\sum_s\iint\frac{dS_\omega}{|\nabla_{\vec{q}}\omega_s(\vec{q})|}= \begin{cases}\dfrac{9N\omega^2}{\omega_D^3}, & 0\le\omega\le\omega_D,\\[6pt] 0, & \omega>\omega_D.\end{cases}
$$

![図 32](/posts/solid-state-physics-note-2/fig_32.png)

*図中の表記：种模型 = 種類のモデル*

対応する比熱は

$$
C_V^D=\int_0^\infty\rho_D(\omega)C(\omega)\,d\omega=\int_0^{\omega_D}\frac{9N\omega^2}{\omega_D^3}\cdot k_B\frac{\big(\frac{\hbar\omega}{k_BT}\big)^2e^{\hbar\omega/k_BT}}{\big(e^{\hbar\omega/k_BT}-1\big)^2}\,d\omega .
$$

$\xi=\dfrac{\hbar\omega}{k_BT}$、**デバイ温度**（Debye temperature） $\theta_D\equiv\dfrac{\hbar\omega_D}{k_B}$ とおくと：

> **【デバイ比熱】**
> 
> $$C_V^D=9Nk_B\Big(\frac T{\theta_D}\Big)^3\int_0^{\theta_D/T}\frac{\xi^4e^\xi}{(e^\xi-1)^2}\,d\xi=3Nk_B\,f\Big(\frac{\theta_D}T\Big)$$
>

$\theta_D$ は未定の定数である：① 固体の弾性率から波の速さ $c_s$ を求める：$\frac3{\bar c^3}=\frac2{c_t^3}+\frac1{c_l^3}$、$\theta_D=\frac\hbar{k_B}\bar c\big(\frac{6\pi^2N}V\big)^{1/3}$；② 全温度域で実験と比較する。

- 高温域 $T\gg\theta_D$：$C_V^D\approx3Nk_B$。

- 低温域 $T\ll\theta_D$：$f\big(\frac{\theta_D}T\big)\approx3\big(\frac T{\theta_D}\big)^3\displaystyle\int_0^\infty\frac{\xi^4e^\xi}{(e^\xi-1)^2}d\xi=\frac{4\pi^4}5\Big(\frac T{\theta_D}\Big)^3$、 $C_V^D\approx\dfrac{12}5\pi^4Nk_B\Big(\dfrac T{\theta_D}\Big)^3$。

次のように理解できる：$U^V(T)\approx$ 励起されたモード数 $\times$ モードあたりの励起フォノン数 $\times$ フォノンのエネルギー。

1.  $T\gg\theta_D$：すべてのモードが励起され、各モードのフォノン数は $T$ に比例する： $\bar n=\dfrac1{e^{\hbar\omega/k_BT}-1}\xrightarrow[e^{\hbar\omega/k_BT}\sim1+\frac{\hbar\omega}{k_BT}]{T\to\infty}\dfrac{k_BT}{\hbar\omega}\propto T$、したがって $C_V$ は $T$ によらない。

2.  $T\ll\theta_D$：$\hbar\omega< k_BT$ のものだけが励起される。すなわち $\dfrac{4\pi q^3}3\le\dfrac{4\pi}3\Big(\dfrac1c\dfrac{k_BT}\hbar\Big)^3$ の内側（$\omega(q)=c_sq$）だけなので、励起数 $\propto T^3$。

ただしデバイ模型は長波長近似を用いており、正確ではない；1BZ を球で近似した $q\le q_D$ も同様である。

より厳密に、1次元原子鎖を例にとると：

$$
\omega(q)=\omega_m\Big|\sin\frac{qa}2\Big|,\qquad \rho(\omega)=\frac{Na}{2\pi}\,\frac2{|\nabla_q\omega(q)|}=\frac{2N}{\pi\omega_m}\,\frac1{\sqrt{1-(\omega/\omega_m)^2}} .
$$

![図 33](/posts/solid-state-physics-note-2/fig_33.png)

デバイ模型は低周波域では一致し、高周波域ではずれることがわかる；しかし高周波域ではすべてのモードが励起されるので、この違いは覆い隠される。

### 3.8　格子の状態方程式と熱膨張

フォノン状態密度があれば、すべての巨視的な熱力学量を与えることができる。

**3.8.1 自由エネルギーとグリューナイゼン方程式.**

① **内部エネルギー関数**

$$
U(T,V)=\underbrace{U^0(V)}_{\text{基底状態のエネルギー}}+\underbrace{U^V(T,V)}_{\text{熱振動のエネルギー}} .
$$

- 基底状態のエネルギー：体積だけの関数である；格子を、原子が格子点上に静止しているものとみなしたもので、**結合エネルギーのようなもの**。零点エネルギーは温度によらないので、振動に無関係な内部エネルギーに含めてある。

- 熱振動のエネルギー（前の数節で議論してきたもの）：

$$
U^V(T,V)=\sum_{\vec{q},s}n_{\vec{q}s}(T)\hbar\omega_s(\vec{q})\xrightarrow{\text{フォノン状態密度を用いる}}U^V(T,V)=\int_0^\infty\frac{\hbar\omega}{e^{\hbar\omega/k_BT}-1}\rho(\omega)\,d\omega .
$$

**Summary**：内部エネルギー $U\xrightarrow{\text{に帰着}}$ フォノン状態密度 $\rho(\omega)$ の計算。

② **自由エネルギー**　系の自由エネルギー

$$
F(T,V)=U-TS=F^0(V)+F^V(T,V),\qquad F^0(V)=U^0(V),\quad F^V(T,V)=U^V(T,V)-TS .
$$

統計力学 $\to$ $F^V(T,V)=-k_BT\ln Z^V$ は振動に関係する自由エネルギーである。分配関数は

$$
Z^V_{\vec{q}s}=\sum_{n_{\vec{q}s}=0}^\infty e^{-n_{\vec{q}s}\hbar\omega_s(\vec{q})/k_BT}=\frac1{1-e^{-\hbar\omega_s(\vec{q})/k_BT}},\qquad Z^V=\prod_{(\vec{q},s)}Z^V_{\vec{q}s}=\prod_{\vec{q},s}\frac1{1-e^{-\hbar\omega_s(\vec{q})/k_BT}} .
$$

したがって

$$
\begin{aligned} F^V(T,V)=-k_BT\ln Z^V&=k_BT\sum_{\vec{q},s}\ln\big[1-e^{-\hbar\omega_s(\vec{q})/k_BT}\big]\\ &=k_BT\int_0^\infty\rho(\omega)\,d\omega\ \ln\big(1-e^{-\hbar\omega/k_BT}\big)\qquad\text{（準連続化して積分にする）}. \end{aligned}
$$

さらにエントロピー $S=-\big(\frac{\partial F}{\partial T}\big)_V$ も求められる。**Summary**：自由エネルギー・エントロピー $\xrightarrow{\text{に帰着}}$ フォノン状態密度 $\rho(\omega)$ を求めること。

③ **グリューナイゼン方程式**　自由エネルギーのうち $F^0(V)=U^0(V)$ は $V$ の式であり、$\omega_s(\vec{q})$ も $V$ に依存する：

$$
\begin{aligned} p=-\Big(\frac{\partial F}{\partial V}\Big)_T &=-\frac{dU^0}{dV}-\sum_{\vec{q},s}\frac{\hbar e^{-\hbar\omega_s(\vec{q})/k_BT}}{1-e^{-\hbar\omega_s(\vec{q})/k_BT}}\,\frac{d\omega_s(\vec{q})}{dV}\\ &=-\frac{dU^0}{dV}-\sum_{\vec{q},s}\frac{\hbar\omega_s(\vec{q})}{e^{\hbar\omega_s(\vec{q})/k_BT}-1}\,\frac1V\,\frac{d\ln\omega_s(\vec{q})}{d\ln V}. \end{aligned}
$$

では $\omega_s(\vec{q})$ と $V$ の関係は？グリューナイゼン（E. Grüneisen）は次を仮定した

$$
\gamma=-\frac{d\ln\omega_s(\vec{q})}{d\ln V}\ \ \text{は定数}\qquad\text{（グリューナイゼン定数）}.
$$

簡単な分析：結晶の体積 $V$ が大きくなると原子間相互作用は弱くなり、$\omega_s(\vec{q})$ は $V$ の増加とともに減少するので、$\gamma>0$。したがって

> **【グリューナイゼン方程式】**
> 
> $$p=\underbrace{-\frac{dU^0(V)}{dV}}_{\text{内部圧力}}+\underbrace{\gamma\frac{U^V(T,V)}V}_{\text{熱圧力}}=p_{\text{内}}+p_{\text{熱}}$$
>
> 内部圧力：$T$ によらず、結晶の原子間相互作用に起因し、凝集エネルギーと体積の関係で決まる； 熱圧力：格子振動に起因し、$T,V$ に依存する。
>

**ファンデルワールス気体の二つの部分に似ているが、こちらは固体結晶である。**

固体の熱圧力のオーダーを見積もろう：古典的なエネルギー等分配では $U^V(T)=3Nk_BT\sim3RT$、$p_{\text{熱}}\approx\gamma\dfrac{3RT}{V_s}$； 理想気体では $p=p_{\text{熱}}=\dfrac{RT}{V_g}$。したがって $\dfrac{p_{\text{結晶}}}{p_{\text{気体}}}\approx3\gamma\dfrac{V_g}{V_s}$；一般に $\gamma\simeq1\sim3$、$V_g/V_s\approx10^3$ なので、 $p_{\text{結晶-熱}}\approx10^3\,$atm。これは、固体の熱的性質を議論するときには……ということを示している。

有限温度では $p_{\text{熱}}$ と $p_{\text{内}}$ が対抗することで平衡が保たれているので、両者は同じオーダーである。 外圧 $p$ は無視できるので、固体の熱力学では $H=U+pV$ と $U$、$G=U-TS+pV$ と $F=U-TS$ の区別を無視する。

**3.8.2 熱膨張とそのグリューナイゼン関係式.** 熱膨張 $\to$ 外圧 $p$ を与えたときの $V\sim T$ の変化。

① **熱膨張（定性的）**　$p\ll p_{\text{内}},p_{\text{熱}}$ なので

$$
p=-\frac{dU^0}{dV}+\gamma\frac{U^V(T,V)}V\approx0\quad\to\quad\frac{dU^0}{dV}=\gamma\frac{U^V}V .
$$

$U^0$ と $V$ の関係はおおよそ次のとおり：

![図 34](/posts/solid-state-physics-note-2/fig_34.png)

- $T=0$ のとき熱振動 $U^V(T,V)=0$ なので $\frac{dU^0}{dV}=0$ であり、図の平衡位置 $V_0$ に対応する。

- $T\neq0$ のとき、$\gamma=0$ なら $\frac{dU^0}{dV}=0$：すると $\frac{dU^0}{dV}=0$ は $T$ によらないので熱膨張はない； $\gamma>0$ なら $\frac{dU^0}{dV}>0$ なので $V=V_0+\Delta V$ となり、体積が膨張する。

② **熱膨張のグリューナイゼン関係式**　グリューナイゼン関係式：

$$
p=-\frac{dU^0}{dV}+\gamma\frac{U^V(T,V)}V\quad\to\quad\Big(p+\frac{dU^0}{dV}\Big)V=\gamma U^V(T,V)\qquad\text{（これはファンデルワールス気体に似ている）}.
$$

体積一定で偏微分する：$\big(\frac{\partial p}{\partial T}\big)_VV=\gamma\big(\frac{\partial U^V}{\partial T}\big)_V=\gamma C_V$。$\big(\frac{\partial p}{\partial T}\big)_V\big(\frac{\partial T}{\partial V}\big)_p\big(\frac{\partial V}{\partial p}\big)_T=-1$ より

$$
\frac1V\gamma C_V=-\Big(\frac{\partial p}{\partial V}\Big)_T\Big(\frac{\partial V}{\partial T}\Big)_p=-V\Big(\frac{\partial p}{\partial V}\Big)_T\,\frac1V\Big(\frac{\partial V}{\partial T}\Big)_p=B\alpha ,
$$

$B=-V\big(\frac{\partial p}{\partial V}\big)_T$ は結晶の体積弾性率、$\alpha=\frac1V\big(\frac{\partial V}{\partial T}\big)_p$ は熱膨張係数である。

> **【熱膨張のグリューナイゼン関係式】**
> 
> $$\frac1V\gamma C_V=B\alpha$$
>
> これは $\gamma$ と $B$、$\alpha$、$C_V$ の間の関係を与える：$B,\alpha,C_V$ は測定可能な物理量なので、$\gamma$ を求めるのに使える。
>

**3.8.3 熱膨張と非調和効果.** 前ではグリューナイゼン方程式を用いて定性的に議論し、$\frac{\gamma C_V}V=B\alpha$ を与えた。

$$
\gamma=-\frac{d\ln\omega_s(\vec{q})}{d\ln V}\qquad\text{これは格子振動の周波数 $\omega$ の体積 $V$ への依存性を表す}.
$$

$\bigstar$ 1D 単原子鎖を例として用いる：

$$
\omega^2(q)=\frac{4\beta}m\sin^2\Big(\frac12qa\Big),\qquad\text{1D の体積は鎖の長さ } L=Na .
$$

周期境界条件のもとで $q=\dfrac{2\pi h}{Na}$（一様に $N$ 等分）$\to$ $aq=\dfrac{2\pi h}N$ は $a$ によらない。したがって

$$
\gamma=-\frac{d\ln\omega(q)}{d\ln L}=-\frac12\,\frac{d\ln\beta}{d\ln(Na)}=-\frac a{2\beta}\,\frac{d\beta}{da}.
$$

力の定数 $\beta$ $\to$ 相互作用ポテンシャルの 2 階微分である（導入：平衡点での 2 次近似）：

$$
\beta=\Big(\frac{d^2V(r)}{dr^2}\Big)_a=\ddot V(a),\qquad \frac{d\beta}{da}=\frac{d\ddot V(a)}{da}=\dddot V(a),\qquad\text{したがって}\ \ \gamma=-\frac a2\,\frac{\dddot V(a)}{\ddot V(a)} .
$$

![図 35](/posts/solid-state-physics-note-2/fig_35.png)

したがって $\dddot V(a)<0$、$\ddot V(a)>0$ で $\gamma>0$ となり、熱膨張が起こる。相互作用が $\dddot V(a)=0$ なら厳密に調和的で $\gamma=0$ となり、熱膨張はない。

> $\bigstar$ 結論：**熱膨張の原因は非調和相互作用である。**

さらなる理解：熱膨張は原子間の非調和相互作用によって引き起こされる。 古典的な振動子の非調和項 $\to$ 温度 $T$ での原子間距離への影響を考えよう：

$$
V(a+\delta)\approx V(a)+f\delta^2-g\delta^3,\qquad f,g>0,\qquad f\equiv\frac1{2!}\Big(\frac{\partial^2V}{\partial r^2}\Big)_a,\quad g\equiv-\frac1{3!}\Big(\frac{\partial^3V}{\partial r^3}\Big)_a .
$$

ボルツマン分布：$(\delta,\delta+d\delta)$ にある確率 $\propto e^{-V(a+\delta)/k_BT}$。この分布を用いて平均のずれ $\bar\delta$ を求める：

$$
\bar\delta=\frac{\int_{-\infty}^{+\infty}\delta\,e^{-V(a+\delta)/k_BT}\,d\delta}{\int_{-\infty}^{+\infty}e^{-V(a+\delta)/k_BT}\,d\delta}.
$$

- $g=0$ なら $V=f\delta^2$ は偶関数 $\to$ $\bar\delta=0$、したがって熱膨張はない！

- $g>0$ なら非調和項がある：

$$
\bar\delta=\frac{\int_{-\infty}^{+\infty}\delta\,e^{-(f\delta^2-g\delta^3)/k_BT}\,d\delta}{\int_{-\infty}^{+\infty}e^{-(f\delta^2-g\delta^3)/k_BT}\,d\delta}.
$$

$g$ の作用は小さいとする：

$$
\begin{aligned} \text{分子}&\approx\int_{-\infty}^{+\infty}\delta\,e^{-f\delta^2/k_BT}\Big(1+\frac{g\delta^3}{k_BT}\Big)d\delta =\int_{-\infty}^{+\infty}\frac{g\delta^4}{k_BT}e^{-f\delta^2/k_BT}\,d\delta=\frac34\pi^{1/2}\Big(\frac g{k_BT}\Big)\Big(\frac{k_BT}f\Big)^{5/2},\\ \text{分母}&\approx\int_{-\infty}^{+\infty}e^{-f\delta^2/k_BT}\,d\delta=\Big(\frac{\pi k_BT}f\Big)^{1/2} \ \ \to\ \ \bar\delta=\frac34\,\frac g{f^2}\,k_BT>0 . \end{aligned}
$$

よって $\bar\delta>0$ であり、$T$ とともに増大する：

> **【古典的非調和振動子の線膨張係数】**
> 
> $$\alpha=\frac1a\,\frac{d\bar\delta}{dT}=\frac34\,\frac{gk_B}{f^2a}$$
>
> さらに $V$ の高次の非調和項まで取ると、$\alpha$ は $T$ に依存するようになる。
>

### 格子の熱伝導性

長い棒に温度勾配 $\frac{dT}{dx}$ があり、熱流が $j_u=-K\frac{dT}{dx}$ であるとすると、熱伝導率 $K$ を定義できる。 これは熱の伝わり方が拡散である（勾配の項があるから）ことを示している；もし直線的に伝わるのなら、$j_u$ は両端の温度差だけで決まるはずである。

気体分子運動論：$K=\frac13Cvl$、$C$ は単位体積あたりの比熱、$v$ は粒子の平均速度、$l$ は粒子の平均自由行程。 $\to$ デバイはこれを導入して誘電体固体の熱伝導率を $K=\frac13Cvl$ と記述した：$C$ はフォノンの比熱、$v$ はフォノンの速度、$l$ はフォノンの平均自由行程である。

導出のための初等的な分子運動論を紹介しよう：分子の濃度を $n$ とすると、$x$ 方向の粒子流束は $\frac12n\langle|v_x|\rangle$；平衡時には逆方向にも同じ流束がある。

![図 36](/posts/solid-state-physics-note-2/fig_36.png)

*図中の表記：从 = から、变为 = に変わる*

対称な分布とみなし、$v_x>0$ の部分だけを考える $\Leftrightarrow|v_x|$。 $c$ を粒子1個の比熱とすると、粒子が局所温度 $T+\Delta T$ の領域から $T$ の場所へ移動するときにエネルギー $c\Delta T$ を放出する； また $\Delta T=\frac{dT}{dx}l_x=\frac{dT}{dx}v_x\tau$、$\tau$ は衝突の平均間隔である。まとめると、$x$ 方向の粒子流束が与える全エネルギー流束は

$$
j_u=-n\langle v_x^2\rangle c\tau\frac{dT}{dx}.
$$

フォノンの場合のように $v$ が定数なら $\langle v_x^2\rangle=\frac13v^2$：

> **【熱伝導率（初等的分子運動論）】**
> 
> $$j_u=-\frac13Cvl\frac{dT}{dx},\qquad l\equiv v\tau,\quad C\equiv nc,\quad K=\frac13Cvl$$
>

**フォノン気体の熱抵抗率.** フォノンの平均自由行程 $l$ は幾何学的散乱とフォノン間の散乱で決まる。 フォノンがすべて調和的な相互作用しかしないなら、異なるフォノン間の衝突機構は存在しない；非調和相互作用があれば異なるフォノン間で衝突が起こり、これが平均自由行程を制限し、影響を与える。

**格子熱伝導率.** 相互作用ポテンシャル中の非調和項 $\to$ 摂動とみなす $\to$ 遷移（フォノン状態間の遷移）を引き起こす。

**例 6** 3 フォノン相互作用　 $n_{\vec{q}_1s_1}\to n_{\vec{q}_1s_1}-1$、$n_{\vec{q}_2s_2}\to n_{\vec{q}_2s_2}+1$、$n_{\vec{q}_3s_3}\to n_{\vec{q}_3s_3}+1$；あるいは二つのフォノンが一つに合体する。

![図 37](/posts/solid-state-physics-note-2/fig_37.png)

*図中の表記：声子作用 = フォノン相互作用、或 = または*

**例 7** 4 フォノン相互作用　

![図 38](/posts/solid-state-physics-note-2/fig_38.png)

「フォノンの衝突」（「散乱」）といっても、物理的な衝突や散乱ではない——フォノンは格子の集団振動モードの一つにすぎない；あるいは**フォノン–フォノン相互作用**（phonon–phonon interaction）と呼ぶ。

$$
\text{エネルギー保存：}\quad \sum_{\vec{q},s}\hbar\omega_s(\vec{q})\,n^i_{\vec{q}s}=\sum_{\vec{q},s}\hbar\omega_s(\vec{q})\,n^f_{\vec{q}s}\qquad\text{（}n_{\vec{q}s}\text{ はフォノン占有数）}.
$$

結晶の並進対称性により、結晶運動量保存則に従うはずである：

$$
\sum_{\vec{q},s}\vec{q}\,n^i_{\vec{q}s}=\sum_{\vec{q},s}\vec{q}\,n^f_{\vec{q}s}+\vec{G}_n\qquad\text{{（運動量保存はどこから来るのか？）}}
$$

**\# 格子による非弾性散乱.**

- 弾性散乱：粒子と静止した格子の相互作用。

- 粒子–フォノン相互作用を伴う場合（単一フォノン過程を例にとる）：エネルギー保存 $\varepsilon'=\varepsilon\pm\hbar\omega_{\vec{q}s}$（$\varepsilon'$ は出射、$\varepsilon$ は入射）が成り立つはずである； さらに結晶運動量保存 $\vec{p}'=\vec{p}\pm\hbar\vec{q}+\hbar\vec{G}_n$ も成り立つはずで、以下ではこの式の導出を議論する。

**X 線の弾性散乱、散乱振幅.** ① X 線は電子と相互作用するので、（$\vec{r},\vec{r}+d\vec{r}$ での）散乱振幅は一方では電子濃度 $n(\vec{r})d\vec{r}$ に比例する； ② 他方では位相因子も考慮して、各 $\vec{r}$ での散乱を重ね合わせなければならない。位相差：$\vec{r}\cdot\vec{k}-\vec{r}\cdot\vec{k}'=\vec{r}\cdot(\vec{k}-\vec{k}')$。

![図 39](/posts/solid-state-physics-note-2/fig_39.png)

*図中の表記：参考点） = 基準点）、处散射 = での散乱*

$$
A_{\text{tot}}=Ae^{-i\omega t}\int n(\vec{r})e^{-i(\vec{k}'-\vec{k})\cdot\vec{r}}\,d\vec{r} .
$$

すると（$\omega$ は入射波の周波数）

$$
A_{\text{tot}}=Ae^{-i\omega t}\int\rho(\vec{r})e^{-i(\vec{k}'-\vec{k})\cdot\vec{r}}\,d\vec{r} .
$$

簡単のため単純格子だけを考え、原子を点状の散乱中心と仮定する：$\rho(\vec{r})\propto\sum_n\delta(\vec{r}-\vec{R}_n(t))$（$\vec{R}_n(t)$ は原子の位置）。 $\vec{R}_n(t)$ は $\vec{R}_n(t)=\vec{R}_n+\vec{u}_n(t)$ と書ける（$\vec{R}_n$ は静止格子の位置、$\vec{u}_n(t)$ は振動による変位）。したがって

$$
\begin{aligned} A_{\text{tot}}&\propto Ae^{-i\omega t}\int\sum_n\delta(\vec{r}-\vec{R}_n(t))e^{-i(\vec{k}'-\vec{k})\cdot\vec{r}}\,d\vec{r} =Ae^{-i\omega t}\sum_ne^{-i(\vec{k}'-\vec{k})\cdot\vec{R}_n(t)}\\ &=Ae^{-i\omega t}\sum_ne^{-i(\vec{k}'-\vec{k})\cdot(\vec{R}_n+\vec{u}_n(t))} =Ae^{-i\omega t}\sum_ne^{-i(\vec{k}'-\vec{k})\cdot\vec{R}_n}e^{-i(\vec{k}'-\vec{k})\cdot\vec{u}_n(t)}\\ &=\underbrace{Ae^{-i\omega t}\sum_ne^{-i(\vec{k}'-\vec{k})\cdot\vec{R}_n}}_{\text{（弾性散乱）静止格子による散乱}}\Big(1\underbrace{-i(\vec{k}'-\vec{k})\cdot\vec{u}_n(t)+\cdots}_{\text{振動部分（非弾性散乱）}}\Big)\qquad\text{（}\vec{u}_n(t)\text{ は微小量なので）}. \end{aligned}
$$

$\vec{u}_n(t)$ は $n$ 番目の格子点の振動（各格子波からなる）である；波数ベクトル $\pm\vec{q}$ の第 $s$ 分枝の格子波（その一成分）は： $\vec{u}_n(t)=\vec{u}_{0s}e^{\pm i(\vec{q}\cdot\vec{R}_n-\omega_s(\vec{q})t)}$。 したがって非弾性散乱に関係する振幅は

$$
\begin{aligned} &Ae^{-i\omega t}\sum_ne^{-i(\vec{k}'-\vec{k})\cdot\vec{R}_n}\big(-i(\vec{k}'-\vec{k})\cdot\vec{u}_n(t)+\cdots\big)\\ \propto\ &\sum_ne^{-i(\vec{k}'-\vec{k})\cdot\vec{R}_n}(\vec{k}'-\vec{k})\cdot\vec{u}_{0s}e^{\pm i(\vec{q}\cdot\vec{R}_n-\omega_s(\vec{q})t)} \qquad\text{（$\vec{q},s$ の部分、すなわち $\vec{q},s$ とだけ相互作用する散乱だけを考える）}\\ =\ &\sum_ne^{-i(\vec{k}'-\vec{k}\mp\vec{q})\cdot\vec{R}_n}\,(\vec{k}'-\vec{k})\cdot\vec{u}_{0s}\,e^{-i(\omega\pm\omega_s(\vec{q}))t}. \end{aligned}
$$

$(\vec{k}'-\vec{k})\cdot\vec{u}_{0s}e^{-i(\omega\pm\omega_s)t}$ は $n$ によらない。$\vec{q},s$ が与える $\vec{u}_{0s}e^{\pm i\vec{q}\cdot\vec{R}_n}$ はすでに前者に組み込まれているからである；この部分の波動関数の周波数は $\omega\pm\omega_s(\vec{q})$ である。 したがって散乱波の周波数 $\omega'$ と入射波との差は格子波の周波数になる：$\hbar\omega'=\hbar\omega\pm\hbar\omega_s(\vec{q})$。

格子の並進対称性により、$\sum_ne^{-i(\vec{k}'-\vec{k}\mp\vec{q})\cdot\vec{R}_n}$ の部分は $\vec{k}'-\vec{k}\mp\vec{q}=$ 逆格子ベクトル $\vec{G}_n$ のときにだけゼロでない（格子の対称性）。したがって

> **【格子運動量保存】**
> 
> $$\hbar\vec{k}'=\hbar\vec{k}\pm\hbar\vec{q}+\hbar\vec{G}_n,\qquad \hbar\omega'=\hbar\omega\pm\hbar\omega_s(\vec{q})$$
>

こうして格子運動量保存の式が導かれた。

**例 8**　 中性子非弾性散乱 $\to$ 格子の $\omega_s(\vec{q})$ を測る：入射粒子のエネルギーと運動量をフォノンと同程度にする必要がある $\to$ 熱中性子が適している。散乱過程：

$$
\vec{p}'=\vec{p}\pm\hbar\vec{q}+\hbar\vec{G}_n\ \ \text{（格子運動量保存）},\qquad \frac{p'^2}{2M_n}=\frac{p^2}{2M_n}\pm\hbar\omega_s(\vec{q}).
$$

$\omega_s(\vec{q})=\omega_s(\vec{q}+\vec{G}_n)$ なので、これは次のようになる

$$
\frac{p'^2}{2M_n}=\frac{p^2}{2M_n}\pm\hbar\omega_s\Big(\frac{\pm(\vec{p}'-\vec{p})}\hbar\Big),\qquad \begin{cases}\text{“}+\text{”：フォノンを吸収},\\ \text{“}-\text{”：フォノンを放出}.\end{cases}
$$

特定の方向に散乱された中性子を測定すると、離散的な $\vec{p}'$ の値とそれに対応するエネルギー $\varepsilon'=p'^2/2M_n$ が得られる； これから周波数 $(\varepsilon'-\varepsilon)/\hbar$ の基準モードと、対応する波数ベクトル $\pm(\vec{p}'-\vec{p})/\hbar$ が得られ、こうして $\omega_s(\vec{q})$ のフォノンスペクトルが得られる。

上の測定では単一フォノン過程と 2 フォノン過程を区別する必要があるが、これは実現可能である：

1.  単一フォノン過程では、フォノン1個を吸収/放出する非弾性散乱は $\vec{k}'=\vec{k}\pm\vec{q}+\vec{G}_n$ を満たさなければならないので、 $\vec{p}'$ は離散的で、$\vec{p}'$ の向きも離散的であり、散乱中性子のエネルギー分布は離散的な鋭いピークに対応する。

2.  多フォノン過程では、一方のフォノンのエネルギーが決まっていても、もう一方のフォノンのエネルギーには多くの可能性がある（$\vec{p}'$ の向きしか決まらない）ので、連続的なスペクトルに対応する。

![図 40](/posts/solid-state-physics-note-2/fig_40.png)

*図中の表記：单声子 = 単一フォノン、多声子 = 多フォノン、综上，整体为 = まとめると全体は*

X 線 $\sim10^3\,$eV $\gg$ 分解すべきエネルギー $\sim$ meV（フォノンのエネルギーのオーダー）；実験では一般に中性子散乱で $\omega_s(\vec{q})$ を測る。

**可視光の非弾性散乱.** 可視光は $k\sim10^5\,\text{cm}^{-1}$、ブリルアンゾーンのスケールは $\sim10^8\,\text{cm}^{-1}$。非弾性散乱での結晶運動量保存：

$$
\vec{k}'=\vec{k}\pm\vec{q}+\vec{G}_n\qquad\text{（$\vec{k}',\vec{k}$ は可視光でスケールは $\ll$ 1BZ；$\vec{G}_n$ のスケールは BZ $n$ 個分）}.
$$

したがって等式が成り立つ条件は $\vec{G}_n=0$ かつ $\vec{q}$ が非常に小さいことである；よって可視光の非弾性散乱からは $\omega(\vec{q}\to0)$ の情報しか得られない。 $\pm\vec{q}$ が音響分枝 $\to$ **ブリルアン散乱**（Brillouin scattering）；$\pm\vec{q}$ が光学分枝 $\to$ **ラマン散乱**（Raman scattering）。

反射される周波数が $\omega$ のままの弾性散乱のほかに、$\omega\pm\omega_s(\vec{q})$ の信号も含まれる： $\omega-\omega_s(\vec{q})$ はストークス線（フォノンを1個放出）、$\omega+\omega_s(\vec{q})$ は反ストークス線（フォノンを1個吸収し、信号はやや弱い）である。

![図 41](/posts/solid-state-physics-note-2/fig_41.png)

*図中の表記：频率 = 周波数、弹性） = 弾性）、强 = 強、弱 = 弱*

$n_s$ はボース統計に従い、$\langle n_s\rangle=\dfrac1{e^{\beta\hbar\omega_s}-1}$；フォノンを1個放出・吸収する強度はそれぞれ

> **【ストークス / 反ストークス強度比】**
> 
> $$I_s\propto\langle n_s\rangle+1,\qquad I_a\propto\langle n_s\rangle,\qquad \frac{I_s}{I_a}=\frac{\langle n_s\rangle+1}{\langle n_s\rangle}=e^{\hbar\omega_s/k_BT}\xrightarrow{T\to0}\text{非常に大きい}$$
>

**格子熱伝導率に戻る.** いまや自然に次のように書ける

$$
\text{格子運動量保存：}\ \sum_{\vec{q},s}\vec{q}\,n^i_{\vec{q}s}=\sum_{\vec{q},s}\vec{q}\,n^f_{\vec{q}s}+\vec{G}_n,\qquad \text{エネルギー保存：}\ \sum_{\vec{q},s}\hbar\omega_s(\vec{q})n^i_{\vec{q}s}=\sum_{\vec{q},s}\hbar\omega_s(\vec{q})n^f_{\vec{q}s},
$$

これはフォノン間の相互作用だけを含み、外部からのエネルギーの流入はない。したがって格子熱伝導は、形式的には温度勾配に駆動されたフォノン気体の拡散とみなせる：

$$
\kappa=\frac13C_Vcl=\frac13C_Vc^2\tau\qquad\text{（$l$ は平均自由行程、$\tau$ は緩和時間）},
$$

**ここでは理想気体の結果をそのまま用いた**。$C_V$ はフォノンの熱容量 $C_V=k_B\frac{(\hbar\omega/k_BT)^2e^{\hbar\omega/k_BT}}{(e^{\hbar\omega/k_BT}-1)^2}$。 デバイ模型では $c$ は $T$ によらない；より精密なモデルでも $K$ の $T$ 依存性は顕著ではない。

1.  $T\gg\theta_D$ のとき、$n_{\vec{q}s}=\dfrac1{e^{\hbar\omega_{\vec{q}s}/k_BT}-1}\approx\dfrac{k_BT}{\hbar\omega_{\vec{q}s}}$、したがって全フォノン数は $T$ に比例する：フォノンの総数が多いほど衝突頻度は大きい。おおよそ $\kappa\propto\dfrac1T$。

2.  $T\ll\theta_D$ のとき、$\omega(\vec{q})\ll\omega_D$、$q\ll q_D$（$q_D$ はおおよそ 1BZ の大きさ）。結晶運動量保存の式で $\vec{G}_n=0$ となり、 結晶運動量は前後で厳密に等しい：**正常過程**（N-process）。これは極低温でのフォノン衝突の主要な過程である。

![図 42](/posts/solid-state-physics-note-2/fig_42.png)

*図中の表記：过程 = 過程*

$\vec{G}_n\neq0$ の過程を **U 過程**（ウムクラップ過程、Umklapp process）と呼ぶ。 U 過程では $\vec{q}_1+\vec{q}_2$ が 1BZ の外にある必要があり、そのため $\vec{q}_3=\vec{q}_1+\vec{q}_2-\vec{G}_n$（衝突後）は $\vec{q}_1+\vec{q}_2$（衝突前）とほぼ逆向きになる。 これは熱伝導率を下げるうえで非常に重要である。U 過程では $\vec{G}_n\neq0$ なので、3 フォノン過程や 4 フォノン過程の中で少なくとも一つは $|\vec{q}_i|\approx|\vec{q}_D|$ であり、そのエネルギーは $\hbar\omega_D$ に近い。

低温条件 $T\ll\theta_D$ $\to$

$$
n_s(\vec{q})=\frac1{e^{\hbar\omega_{\vec{q}s}/k_BT}-1}\approx\frac1{e^{\theta_D/T}-1}\overset{T\ll\theta_D}{\approx}e^{-\theta_D/T},
$$

フォノン数は温度の低下とともに指数関数的に減少し、U 過程は $T\ll\theta_D$ ではほとんど起こらない——U 過程が凍結される $\Rightarrow$ $n\downarrow$、$\tau\uparrow$。 U 過程の凍結に伴い、$\tau\propto e^{T_0/T}$（$T_0\sim\theta_D$）：緩和時間は $T$ の減少とともに指数関数的に増加する。

\#Review：$\kappa=\frac13C_Vc^2\tau$。これにより $T\to0$（$T\ll\theta_D$）では、熱伝導率は $T$ の低下とともに指数関数的に上昇する。

**例 9**　 Al$_2$O$_3$ サファイアは $T<100\,$K で：（$T$ の低下とともに）まず上昇し（50–100 K）、その後下降する（0–50 K）。

構造が完全な理想結晶では、自由行程 $l=c\tau$ は試料サイズまで増大する；このとき熱伝導率は比熱によって制限され、低温では $T^3$ に比例する。

![図 43](/posts/solid-state-physics-note-2/fig_43.png)

右側の部分の温度依存性は U 過程の凍結で決まる；左側の部分は比熱で決まる。

金属中のブロッホ電子と同様に：結晶構造の欠陥 $\to$ フォノン散乱 $\to$ 余分な熱抵抗。 金属では phonon–phonon scattering だけでなく、phonon–electron scattering もある（**まだ議論が必要！**）。

> ここで改めて強調する：本節では phonon–phonon scattering だけを考えた。散乱が存在する原因： 非調和項 $\to$ 摂動 $\to$ 相互の遷移であり、形式的にはフォノンという「粒子」の衝突とみなされる。 **非調和項は格子熱抵抗の本質的な起源**であり、より大きくより良い結晶を作っても解決できない。

**Note.** 本節ではフォノンをほぼ完全に粒子として扱った。すなわち、ある位置をもち、ある領域に局在しているものとして。 しかし本質的には、フォノン $\vec{q}$ はすべての粒子の運動に関係しており、重ね合わせによって局所的な擾乱を得ることはそもそも不可能である。 したがって、ここでのフォノンの粒子的な理解は、温度勾配があるときの問題の波束解とみなすべきであり、群速度は $\vec{v}=\nabla_{\vec{q}}\omega_s(\vec{q})$ である。 $\Delta\vec{q}\ll$ BZ のスケールのとき、波束の位置の不確定さ $\ll$ フォノンの自由行程や試料サイズとなり、こうして粒子の言葉で非常によく記述できる。
