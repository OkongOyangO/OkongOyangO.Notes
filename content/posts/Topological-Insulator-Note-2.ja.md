---
title: "😒トポロジカル絶縁体ノート(2)｜チャーン数とZ2トポロジカル不変量"
date: 2022-02-21T22:07:16+08:00
draft: false
math: true
tags: ["Topological Insulator", "Topology", "Condensed Matter", "Handwritten Notes"]
categories: ["Physics Notes"]
---

あははははは！ノートが来たぞ！

<!--more-->

おや、ノートがもう来ているのに、どうして誰も見ないんだ？

くそっ、なぜ見ない！いいだろう、バレてしまったからには、芝居はもうおしまいだ！

今回のノート、それはチャーン数と Z2 不変量、コードネームは――トポロジカル不変量！

こいつをアップロードしさえすれば、俺の任務は完了だ！

くそっ、陰湿な手を使いやがって（いいねを押してくれないこと）、もう正面から来い（どうかお願いします）

茶番はここまで、ノートをどうぞ～

![](/posts/topological-insulator-note-2/intro_2.jpg)

**手書き原稿（PDF）：**[topoins_02_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/topoins_02/topoins_02_handwritten.pdf)

**LaTeX 組版版（PDF）：**[topoins_02_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/topoins_02/topoins_02_latex.pdf)

> 原文は知乎（中国語）に掲載：<https://zhuanlan.zhihu.com/p/470466041>

---

## 4　トポロジカル不変量

2 種類のトポロジカル不変量：

- $\mathbb Z$：量子化されたホール伝導度（2D）；

- $\mathbb Z_2$：**表面状態（3D）／ヘリカル状態（2D）の数の偶奇**。

## 4.1　ベリー位相とベリー曲率

$$
\begin{aligned}
&\text{TISE}\quad H(R(t))\,|u_n(R(t))\rangle=\varepsilon_n(R(t))\,|u_n(R(t))\rangle\qquad\text{（位相の不定性がある）}\\
&\text{TDSE}\quad i\hbar\partial_t|\Psi(t)\rangle=H(R(t))\,|\Psi(t)\rangle
\end{aligned}
$$

断熱近似のもとで

$$
{}|\Psi(t)\rangle=e^{i\gamma_c(t)}\,e^{-\frac i\hbar\int_0^tdt'\,\varepsilon_n(R(t'))}\,|u_n(R(t))\rangle ,
$$

$\partial_t\gamma_c=i\langle u_n(t)|\partial_t|u_n(t)\rangle$ が成り立つ：

$$
\gamma_c(R(t))=i\int dt\,\langle u_n(R(t))|\partial_t|u_n(R(t))\rangle
   =\int_C d\vec R\cdot\big[i\langle u_n(R)|\nabla_R|u_n(R)\rangle\big]
   =\int_C d\vec R\cdot\vec A_n(\vec R).
$$

> **【ベリー接続】**
> 
> $$\vec A_n(\vec R)=i\langle u_n(\vec R)|\nabla_R|u_n(\vec R)\rangle\qquad\text{}\Rightarrow\text{ パラメータ空間のベクトルポテンシャル}$$
>
> $A$ はゲージに依存する：$|u_n(R)\rangle\to e^{i\chi}|u_n(R)\rangle$ のとき $A_n(R)\to A_n(R)-\nabla_R\chi$。
>

ループ $C$ に対しては、$\gamma_c$ はゲージ不変になる。ループに対しては Stokes の定理が使える：

$$
\gamma_c=\oint_Cd\vec R\cdot\vec A(\vec R)=\int_Sd\vec S\cdot\vec\Omega(\vec R).
$$

> **【ベリー曲率】**
> 
> $$\vec\Omega^n(\vec R)=\nabla_R\times\vec A_n(\vec R)\qquad\text{}\Rightarrow\text{ パラメータ空間の磁場}$$
> 
> $$\Omega^n_{\mu\nu}=\partial_\mu(A_n)_\nu-\partial_\nu(A_n)_\mu=i\big(\langle\partial_\mu u_n|\partial_\nu u_n\rangle-\langle\partial_\nu u_n|\partial_\mu u_n\rangle\big)$$
>

完全性関係 $\sum_n|u_n(R)\rangle\langle u_n(R)|=\mathbb 1$ および

$$
\langle u_m(R)|\nabla_R|u_n(R)\rangle=\frac{\langle u_m(R)|\nabla_RH(R)|u_n(R)\rangle}{E_n-E_m}\qquad(m\neq n),
$$

を用いると、ベリー曲率には別の表式がある

$$
\vec\Omega^n=-\,\mathrm{Im}\sum_{m\neq n}\frac{\langle u_n(R)|\nabla_RH(R)|u_m(R)\rangle\times\langle u_m(R)|\nabla_RH(R)|u_n(R)\rangle}{(E_n-E_m)^2}.
$$

## 4.2　QH とチャーン数（異常速度から QHE を導く）

結晶格子に電場を加える。一般にはポテンシャル $\phi(\vec r)$ を加え、$\vec E(\vec r)=-\nabla\phi$ とする。 しかし線形な $\phi$ はいずれも空間並進対称性を破るので、波数 $k$ はもはやよい量子数ではなく、Bloch の定理が使えない。 そこで空間的に一様な $\vec A=\vec A(t)$ を導入し、$\partial_t\vec A(t)=-\vec E$ とすればよい。ハミルトニアンは

$$
H(t)=\frac1{2m}\big(\vec p+e\vec A(t)\big)^2+V(r),
$$

$$
H(\vec q,t)=H\big(\vec q+\tfrac e\hbar\vec A(t)\big)\quad\text{{（外場がないときの Bloch ハミルトニアンの形）}}.
$$

$\vec k=\vec q+\frac e\hbar\vec A(t)$ とおき、**外場のない格子において電子に対応する波数**を表す。$\vec q$ は依然としてよい量子数である：

$$
\frac{d\vec q}{dt}=0\quad\Rightarrow\quad\frac{d\vec k}{dt}=-\frac e\hbar\vec E .
$$

速度演算子 $\vec v=\dfrac{d\vec r}{dt}=\dfrac i\hbar[H,\vec r]$ は、運動量空間では

$$
\vec v(\vec q)=e^{-i\vec q\cdot\vec r}\,\frac i\hbar[H,\vec r]\,e^{i\vec q\cdot\vec r}=\frac1\hbar\nabla_qH(\vec q,t).
$$

$\vec A(t)$ が存在するため、ハミルトニアンは時間に依存する：$i\hbar\partial_t|\psi(t)\rangle=H(t)|\psi(t)\rangle$。 $|\psi(t)\rangle$ は常に時刻 $t$ の $|u_n(\vec q,t)\rangle$ で展開できる：

$$
{}|\psi(t)\rangle=\sum_ne^{-\frac i\hbar\int_{t_0}^tdt'\,E_n(t')}\,a_n(t)\,|u_n(\vec q,t)\rangle .
$$

TDSE に代入すると

$$
\frac{da_n(t)}{dt}=-\sum_ma_m(t)\,\langle u_n(t)|\partial_tu_m(t)\rangle\exp\Big(-i\int_{t_0}^tdt'\,\omega_{mn}(t')\Big),\qquad
   \omega_{mn}(t)=\big(E_m(t)-E_n(t)\big)/\hbar .
$$

パラメータがゆっくり変化する場合を考える：$\langle u_n(q,t)|\partial_tu_n(q,t)\rangle=\partial_t\vec R\cdot\langle u_n(q,R)|\nabla_R|u_n(q,R)\rangle\ll1$。

- （0 次）$\partial_tR\approx0$ のとき $\partial_ta_n=0$ $\Rightarrow$ 断熱定理。

- （1 次）**$a_m^{(0)}=\delta_{mn}$ とおく**：

$$
\frac{da_m^{(1)}(t)}{dt}=-\langle u_m(q,t)|\partial_t|u_n(q,t)\rangle\,e^{-i\int_{t_0}^tdt'\,\omega_{nm}(t')} ,
$$

$$
m=n\ \Rightarrow\ \frac{da_n^{(1)}(t)}{dt}=0\ \ \text{（必ず直交する）};
$$

$$
m\neq n\ \Rightarrow\ a_m^{(1)}(t)=-i\hbar\frac{\langle u_m(q,t)|\partial_tu_n(q,t)\rangle}{E_n-E_m}\,e^{-i\int_{t_0}^tdt'\,\omega_{nm}(t')} .
$$

**一部が他の状態へと発展する**。

したがって

$$
\begin{aligned}
\vec v_n(\vec q)&=\langle u_n(t)|\vec v(\vec q)|u_n(t)\rangle\\
&=\frac1\hbar\nabla_qE_n(\vec q)-i\sum_{m\neq n}\Big(\frac{\langle u_n(\vec q,t)|\nabla_qH|u_m(\vec q,t)\rangle\langle u_m(\vec q,t)|\partial_tu_n(\vec q,t)\rangle}{E_n-E_m}-\text{h.c.}\Big).
\end{aligned}
$$

$\langle u_n(q,t)|\nabla_qH|u_m(q,t)\rangle=(E_n-E_m)\langle\nabla_qu_n(q,t)|u_m(q,t)\rangle$ **を用いると**、

$$
\vec v_n(\vec q)=\frac1\hbar\nabla_qE_n(\vec q)-\Omega^n_{\vec q,t},\qquad
   \Omega^n_{\vec q,t}=i\big(\langle\nabla_qu_n|\partial_tu_n\rangle-\langle\partial_tu_n|\nabla_qu_n\rangle\big).
$$

**したがって電場中では、$e^-$ は異常横速度 $\propto$ ベリー曲率 を得る：**

$$
\nabla_q=\nabla_k,\qquad \partial_t=\partial_t\vec k\cdot\nabla_k=-\frac e\hbar\vec E\cdot\nabla_k ,
$$

$$
\Rightarrow\ \vec v_n(\vec q)=\frac1\hbar\nabla_kE_n(\vec k)-\frac e\hbar\vec E\times\vec\Omega^n(\vec k),\qquad
   \vec\Omega^n(\vec k)=i\langle\nabla_ku_n|\times|\nabla_ku_n\rangle .
$$

対応する電流（$f(\vec k)$：FD 分布、FS 以下はすべて占有されていると仮定）

$$
\vec j=-e\sum_n\int_{\text{BZ}}\frac{d^2\vec k}{(2\pi)^2}\,\vec v_n(\vec k)\,f(\vec k),
$$

ここで $\vec v_n$ の 2 つの項はそれぞれ：$\frac1\hbar\nabla_kE_n(\vec k)$――満ちたバンドでは積分すると 0；$-\frac e\hbar\vec E\times\vec\Omega^n(\vec k)$――ホール電流。

$$
j_\alpha=\sigma_H\,\varepsilon_{\alpha\beta}E_\beta\quad\text{（{縦方向の電場 $\to$ 横方向の電流}）},\qquad
   \sigma_H=\frac{e^2}{h}\frac1{2\pi}\sum_n\int_{\text{BZ}}d^2\vec k\;\Omega^n(\vec k).
$$

BZ $\sim$ トーラスであるから、これはチャーン数 $\in\mathbb Z$ を与える。

> **【量子化ホール伝導度】**
> 
> $$\sigma_H=\nu\,\frac{e^2}{h},\qquad \nu=\frac1{2\pi}\sum_n\int_{\text{BZ}}d^2\vec k\;\Omega^n(\vec k)\in\mathbb Z$$
>

上の導出は久保公式からも得られる。すなわち $\sigma_H\propto\sum_n\int_{\text{BZ}}d^2k\,\Omega^n(k)$。

## 4.3　周期的断熱発展における電気分極

$$
\nabla\cdot\vec D=-\rho(t),\qquad \vec D=\varepsilon_0\vec E+\vec P,\qquad \partial_t\rho+\nabla\cdot\vec j=0 .
$$

外場 $E$ がないとき（あるいは $E$ が非常に小さいとき？？）：$\nabla\cdot\vec P+\rho=0\ \Rightarrow\ \nabla\cdot(\partial_t\vec P-\vec j)=0$。

断熱過程では、発散のない部分を除いて（up to a divergence free part）、

$$
\Delta P_\alpha=\int_0^Tdt\,j_\alpha\qquad\text{（分極密度の変化）}.
$$

<strong>分極の差はトポロジカルな意味をもつ $\sim$ ベリー位相。</strong>断熱過程では

$$
\vec v_n(\vec q)=\frac1\hbar\nabla_qE_n(\vec q)-\Omega^n_{\vec q,t},\qquad
   \vec j=-e\sum_n\int_{\text{BZ}}\frac{d^2k}{(2\pi)^2}\,\vec v_n(\vec k)f(\vec k),
$$

したがって

$$
\Delta P_\alpha=e\sum_n\int_0^Tdt\int_{\text{BZ}}\frac{d\vec q}{(2\pi)^d}\,\Omega^n_{q_\alpha,t}\qquad\text{（ベリー曲率）}.
$$

断熱過程がパラメータ $\lambda=\lambda(t)$ で記述されるとき：

$$
\Delta P_\alpha=e\sum_n\int_{\lambda(0)}^{\lambda(T)}d\lambda\int_{\text{BZ}}\Omega^n_{q_\alpha,\lambda},\qquad
   \Omega^n_{q_\alpha,\lambda}=\partial_{q_\alpha}A^n_\lambda-\partial_\lambda A^n_{q_\alpha}.
$$

周期的な発展では $\lambda(T)$ と $\lambda(0)$ は同じ状態であり、$q_\alpha$–$\lambda$ はトーラスをなす $\Rightarrow$ $\Delta P_\alpha$ は量子化される。 積分は $\lambda$ の履歴を追わないので、$\lambda$ が何周するかには依存しない。

> **【断熱サイクルにおける分極変化】**
>
> 1 サイクルごとに $\to$ $\Delta P_\alpha=e\nu a$（$a$：格子定数；$\nu$：トポロジカル不変量）

Wannier 関数：$|\vec R,n\rangle=\dfrac1{(2\pi)^d}\displaystyle\int d\vec k\,e^{-i\vec k\cdot(\vec R-\vec r)}|u_{n,\vec k}\rangle$。

King-Smith & Vanderbilt：分極は、$\vec R=0$ に付随する Wannier 状態の中心をすべてのバンドについて足し合わせたものとして定義できる：

$$
\vec P=-e\sum_n\langle\vec R=0,n|\vec r|\vec R=0,n\rangle=-\frac e{2\pi}\oint d\vec k\cdot\vec A(\vec k),\qquad
   \vec A(\vec k)=i\sum_n\langle u_{n,k}|\nabla_k|u_{n,k}\rangle
$$

（**ここで $\vec r=i\nabla_k$ を用いた**）。

<strong>まとめ：</strong>断熱過程（周期的）が生む分極の差は、トポロジカルな量子化効果をもちうる（具体例の計算はなし）。

## 4.4　Thouless ポンプ

1 次元絶縁体の周期的断熱発展 $H(k,t+T)=H(k,t)$ を考える：電荷ポンプ $\in\mathbb Z$ $\Rightarrow$ トポロジカル不変量。 対応する分極変化は

$$
\Delta P=\frac e{2\pi}\oint\big[A(k,T)-A(k,0)\big]=nea .
$$

**例 1** Rice-Mele 模型　 **奇数サイトと偶数サイトでポテンシャル／ホッピングが異なる**：

$$
H=+h_{st}(t)\sum_i(-1)^ic_i^\dagger c_i+\frac12\sum_{i=1}^N\big[t_0+\delta(t)(-1)^i\big]c_i^\dagger c_{i+1}+\text{h.c.},
$$

$$
\delta(t)=\delta_0\cos\frac{2\pi t}T,\qquad h_{st}(t)=h_0\sin\frac{2\pi t}T ,
$$

ここで $\delta(t)$ $\to$ $i$ 番目と $(i+1)$ 番目の $e^-$ のそれぞれの平衡位置からの変位；$h_{st}(t)$ $\to$ 交替するオンサイトポテンシャル。

$2N$ 個の格子サイトを考え、PBC 境界条件を課すと、次の FT を用いることができる

$$
a_k=\frac1{\sqrt N}\sum_{j\in2n}c_je^{-ikj},\qquad b_k=\frac1{\sqrt N}\sum_{j\in2n+1}c_je^{-ikj},
$$

したがって

$$
H=\sum_k\big(a_k^\dagger\ b_k^\dagger\big)\,\vec d(k,t)\cdot\vec\sigma\begin{pmatrix}a_k\\ b_k\end{pmatrix},\qquad
   \begin{cases}
   d_x=\frac12\big(t_0+\delta(t)\big)+\frac12\big(t_0-\delta(t)\big)\cos k\\[2pt]
   d_y=-\frac12\big(t_0-\delta(t)\big)\sin k\\[2pt]
   d_z=h_{st}(t)
   \end{cases}
$$

したがって瞬間的な分散関係は

$$
\epsilon_\pm(k,t)=\pm|\vec d(k,t)|=\pm\Big[h_0^2\sin^2\frac{2\pi t}T+\delta_0^2\cos^2\frac{2\pi t}T\sin^2\frac k2+t_0^2\cos^2\frac k2\Big]^{1/2}.
$$

縮退点 $\Rightarrow$ $h_0=0$ または $\delta_0=0$、$t_0=0$ であり、これがトポロジカル相転移点となる。ギャップは $\Delta E=\min(2|t_0|,2|h_0|,2|\delta_0|)$。 断熱条件：$T\gg\hbar/\min(2|t_0|,2|h_0|,2|\delta_0|)$。

> **【電荷ポンプ】**
> 
> $$n_c=\int_0^Tdt\int_{\text{BZ}}\frac{dk}{2\pi}\,\Omega^n_{k,t} =-\frac1{4\pi}\int dk\int_0^Tdt\,\frac{\vec d(k,t)\cdot\big[\partial_k\vec d(k,t)\times\partial_t\vec d(k,t)\big]}{|\vec d(k,t)|^3} =-\mathrm{sgn}(t_0h_0\delta_0)$$
>
> **チャーン数は $\pm1$ となり（$t_0h_0\delta_0\neq0$ の場合）、$t_0h_0\delta_0=0$ でトポロジカル相転移が起こる。**
>

**電荷ポンプは開いた鎖のエッジ状態によって説明できる。** $\delta(t)\neq0$、$h_{st}(t)=0$ $\Rightarrow$ Rice-Mele 模型は SSH 模型になる（このとき $h_0\neq0$）。 $t=0$ では、$(\delta(t),h_{st}(t))=(+\delta_0,0)$ としてよい。このときホッピング項は $t_0-\delta_0,\ t_0+\delta_0,\ t_0-\delta_0,\ t_0+\delta_0,\ \dots$ となる。 $t_0>\delta_0>0$ のとき、2 つの端状態（ゼロモード）が存在し、$h_0=0$ で縮退している。

- 半充填では、左端状態は**空**、右端状態は**占有**とみなせる。

- $t$ を増やすと $h_{st}(t)\neq0$ となり、ゼロモードは価電子帯／伝導帯へと分離する。

- $t=T/2$ のとき $(\delta(t),h_{st}(t))=(-\delta_0,0)$ であり、このとき端状態はバルク状態になる。

- さらに $t$ を増やすと端状態が再び現れるが、今度は左端状態が**空** $\to$ 占有、右端状態が**占有** $\to$ 空 へと変わっている。

- $t=T$ で $t=0$ の初期状態に戻り、ハミルトニアンは元どおりだが、電荷ポンプが起こっている。

![図 1](/posts/topological-insulator-note-2/fig_1.png)

![図 2](/posts/topological-insulator-note-2/fig_2.png)

## 4.5　Fu-Kane スピンポンプ

Rice-Mele 模型をスピンレスからスピン 1/2 に拡張すればよい：

$$
H=h_{st}(t)\sum_{i,\sigma=\pm1}(-1)^ic_{i,\sigma}^\dagger\sigma^z_{\sigma\sigma'}c_{i,\sigma'}+\frac12\sum_{i,\sigma=\pm1}\big[t_0+(-1)^i\delta(t)\big]c_{i,\sigma}^\dagger c_{i+1,\sigma}+\text{h.c.},
$$

$$
\big(\delta(t),h_{st}(t)\big)=\Big(\delta_0\cos\frac{2\pi t}T,\ h_0\sin\frac{2\pi t}T\Big).
$$

このとき交替オンサイトポテンシャルは交替磁場（スピンごとに逆向きの場）になる。

$\phi_{k,\uparrow}^\dagger=(a_{k,\uparrow}^\dagger,b_{k,\uparrow}^\dagger)$、$\phi_{k,\downarrow}^\dagger=(a_{k,\downarrow}^\dagger,b_{k,\downarrow}^\dagger)$ とおくと、ハミルトニアンは次のように書ける（$4\times4$ Bloch ハミルトニアンの和）

$$
H=\sum_k\big(\phi_{k,\uparrow}^\dagger\ \phi_{k,\downarrow}^\dagger\big)\begin{pmatrix}\vec d_+\cdot\vec\sigma & \\ & \vec d_-\cdot\vec\sigma\end{pmatrix}\begin{pmatrix}\phi_{k,\uparrow}\\ \phi_{k,\downarrow}\end{pmatrix},\qquad
   \begin{cases}
   (\mathbf d_\pm)_x=\frac12\big(t_0+\delta(t)\big)+\frac12\big(t_0-\delta(t)\big)\cos k\\[2pt]
   (\mathbf d_\pm)_y=-\frac12\big(t_0-\delta(t)\big)\sin k\\[2pt]
   (\mathbf d_\pm)_z=\pm h_{st}(t)
   \end{cases}
$$

このとき模型の spin-up と spin-down は分離（decouple）される $\to$ spin-up と spin-down にそれぞれチャーン数を対応させることができる（保存しない場合は？）。 $(\vec d_\pm)_z$ の符号が異なるので、両者のベリー曲率は符号が逆になる：

$$
\Delta P_\uparrow=+ea,\qquad \Delta P_\downarrow=-ea .
$$

> **【スピンポンプ】**
>
> 合わせて見ると、全体として電荷ポンプはないが、量子化されたスピンポンプがある。

**スピンが保存しない例への拡張（SOC を導入、Fu & Kane）**：

$$
V_{so}=\sum_{i,\sigma,\sigma'}i\,\vec e_{so}\cdot\vec\sigma_{\sigma\sigma'}\big(c_{i,\sigma}^\dagger\sigma_{\sigma\sigma'}c_{i+1,\sigma'}-c_{i+1,\sigma}^\dagger\sigma_{\sigma\sigma'}c_{i,\sigma'}\big),
$$

$\vec e_{so}$：SOC を特徴づける任意のベクトル。 したがって $\sigma^z$ はもはやよい量子数ではなく、Bloch ハミルトニアンの形に書くと

$$
V_{so}=\sum_{k,\sigma\sigma'}i\,\vec e_{so}\cdot\vec\sigma_{\sigma\sigma'}\big[(1-e^{ik})a_{k,\sigma}^\dagger b_{k,\sigma'}-(1-e^{-ik})b_{k,\sigma}^\dagger a_{k,\sigma'}\big],
$$

すなわち非対角項が導入された。

しかしこのときも TRS がある：

$$
H(-t)=\Theta H(t)\Theta^{-1}\qquad\text{（$\Theta=i\sigma_yK$ はこの $t$ には作用しない？でないとちょっと当たり前すぎる）}.
$$

周期的断熱発展では $H(t)=H(t+T)$ であり、時間反転不変な時刻が 2 つある

$$
H(t_i^*)=\Theta H(t_i^*)\Theta^{-1},\qquad t_1^*=0,\quad t_2^*=T/2 .
$$

$t_1^*$、$t_2^*$ では Kramers 縮退がある：互いに TR パートナーである 2 つの状態は同じエネルギーをもつ。

## 4.6　整数量子ホール効果：Laughlin の議論

円筒――2 次元 $e^-$ ガス：

![図 3](/posts/topological-insulator-note-2/fig_3.png)

$$
J_x=\sigma_{xy}E_y ,
$$

$$
\frac{dQ}{dt}=-\oint_{C_y}dl\,J_x=-\sigma_{xy}\oint_{C_y}dl\,E_y=-\sigma_{xy}\iint_{S_y}d\vec S\cdot\nabla\times\vec E
   =-\sigma_{xy}\iint_{S_y}d\vec S\cdot\Big(-\frac{\partial\vec B}{\partial t}\Big)=\sigma_{xy}\frac{d\Phi}{dt},
$$

$$
\Delta Q=\sigma_{xy}\Delta\Phi
$$

（$\Delta Q$ と $\Delta\Phi$ がそれぞれ量子単位をとるとき、$\sigma_{xy}$ も量子化される）。 $\Delta\Phi$ として磁束量子 $\Delta\Phi=\phi_0=h/e$ をとる $\Rightarrow$ $\sigma_{xy}=\frac eh\Delta Q$。

**$\Delta Q$ の決定。** $\Phi$ の変化 $\Leftrightarrow$ $\vec A$ 場のゲージ変換：$\vec p+e\vec A\to\vec p+e(\vec A+\delta\vec A)$。 $\delta\vec A=\frac\hbar e\nabla\lambda$ は波動関数のゲージ変換 $\Psi(r)\to e^{i\lambda(r)}\Psi(r)$ に対応する。 1 磁束量子の変化は次に対応する

$$
\oint_{C_y}\delta\vec A\cdot d\vec l=\phi_0=\oint\nabla\Big(\frac\hbar e\lambda\Big)\cdot d\vec l=\frac\hbar e\Delta\lambda\Big|_{C_y(0)}^{C_y(2\pi)}=2\pi\frac\hbar e
   \quad\Rightarrow\quad \lambda(\vec r,\Phi=\phi_0)-\lambda(\vec r,\Phi=0)=2\pi .
$$

すると $e^{i\Delta\lambda}=1$ $\to$ 1 粒子には影響しない（1 体スペクトルは元に戻る）が、**電子の占有を変えることができ、したがって $\Delta Q=ne$。**

![図 4](/posts/topological-insulator-note-2/fig_4.png)

> **【Laughlin の議論】**
>
> したがって $\sigma_{xy}=n\dfrac{e^2}{h}$。

断熱電荷ポンプの 2 次元への一般化とみなせる。

同様に Fu-Kane の議論を Laughlin の議論に拡張すると、QSHE が得られる：

$$
H(\Phi=0)=\Theta H(\Phi=0)\Theta^{-1},\qquad H(\Phi=\phi_0/2)=\Theta H(\Phi=\phi_0/2)\Theta^{-1},
$$

TRS は異なるトポロジカル不変量を与える。 **半磁束量子だけ変化させる $\Rightarrow$ 両端での電子数の偶奇（electron parity）を変える。**

## 4.7　TRS と $\mathbb Z_2$ 指数（TRS からトポロジカル不変量を定義する）

TRS とは：$[\mathcal H(\vec r),\Theta]=0$ $\Leftrightarrow$ $H(-\vec k)=\Theta H(\vec k)\Theta^{-1}$（**運動量空間での等価な表現**）。

**TRIM：$H(\Gamma_i)=\Theta H(\Gamma_i)\Theta^{-1}$ $\to$ 二重縮退（Kramers 縮退）**。スピンのために $\Theta=i\sigma_yK$ となるからである。

スピンを導入した TI には少なくとも 4 バンドが必要である。スピン間のバンドに縮退点があるからである。 **全部で $2N$ 本のバンドがあり、$(n,\mathrm I)$ と $(n,\mathrm{II})$ で時間反転パートナーを表す**：

$$
{}|u_n^{\mathrm I}(-k)\rangle=-e^{i\chi_{k,n}}\,\Theta\,|u_n^{\mathrm{II}}(k)\rangle ,
$$

$\chi_{k,n}$ は、とった固有状態 $|u_n^s(k)\rangle$ の位相に依存する。

![図 5](/posts/topological-insulator-note-2/fig_5.png)

*図中の表記：与 = と、互为 = 互いに、能量相同 = エネルギーが等しい*

**$N=4$ の例、$2N=8$ バンド**

$$
\Theta|u_n^{\mathrm I}(-k)\rangle=-\Theta e^{i\chi_{k,n}}\Theta|u_n^{\mathrm{II}}(k)\rangle=e^{-i\chi_{k,n}}|u_n^{\mathrm{II}}(k)\rangle\qquad\text{（}\Theta^2=-1\text{（スピン 1/2）を利用）},
$$

したがって

$$
{}|u_n^{\mathrm{II}}(-k)\rangle=e^{i\chi_{-k,n}}\,\Theta\,|u_n^{\mathrm I}(k)\rangle .
$$

**部分分極。**

$$
P^s=\int_{\text{BZ}}\frac{dk}{2\pi}A_k^s,\qquad A_k^s=i\sum_n\langle u_n^s(k)|\nabla_k|u_n^s(k)\rangle ,
$$

$A_k^s$ は $s$ 添字をもつすべてのバンドのベリー接続の和である。 しかしこれは I、II の任意の選び方に依存する。

$$
P^{\mathrm I}=\int_0^\pi\frac{dk}{2\pi}A_k^{\mathrm I}+\int_{-\pi}^0\frac{dk}{2\pi}A_k^{\mathrm I}
   =\int_0^\pi\frac{dk}{2\pi}A_k^{\mathrm I}+\int_0^\pi\frac{dk}{2\pi}A_{-k}^{\mathrm I}.
$$

TRS $\Rightarrow$ $\langle\Theta u_n^{\mathrm{II}}(k)|\partial_k|\Theta u_n^{\mathrm{II}}(k)\rangle=-\langle u_n^{\mathrm{II}}(k)|\partial_k|u_n^{\mathrm{II}}(k)\rangle$。

$$
A_{-k}^{\mathrm I}=i\sum_n\langle u_n^{\mathrm I}(-k)|\partial_k|u_n^{\mathrm I}(-k)\rangle ,
$$

$|u_n^{\mathrm I}(-k)\rangle=-e^{i\chi_{k,n}}\Theta|u_n^{\mathrm{II}}(k)\rangle$ を代入すると：

$$
A_{-k}^{\mathrm I}=i\sum_n\big[\langle\Theta u_n^{\mathrm{II}}(k)|\partial_k|\Theta u_n^{\mathrm{II}}(k)\rangle+i\partial_k\chi_{k,n}\big]=A_k^{\mathrm{II}}-\sum_n\partial_k\chi_{k,n} ,
$$

$$
\Rightarrow\ P^{\mathrm I}=\int_0^\pi\frac{dk}{2\pi}A_k-\frac1{2\pi}\sum_n(\chi_{\pi,n}-\chi_{0,n}),
$$

ここで $A_k=A_k^{\mathrm I}+A_k^{\mathrm{II}}$（固有ベクトルの位相の選び方に依存する）。

$U(2N)$ 行列を導入する（$m,n$：**バンド添字**）

$$
w_{mn}(k)=\langle u_m(-k)|\Theta|u_n(k)\rangle ,
$$

$\Theta|u_n(k)\rangle$ は TR パートナーに変わる。したがって非ゼロの行列要素は次のものに限られる

$$
\langle u_n^{\mathrm I}(-k)|\Theta|u_n^{\mathrm{II}}(k)\rangle=-e^{-i\chi_{k,n}},\qquad
   \langle u_n^{\mathrm{II}}(-k)|\Theta|u_n^{\mathrm I}(k)\rangle=e^{-i\chi_{-k,n}} ,
$$

したがって $w(k)$ 行列は $2\times2$ 小行列の直和（ブロック対角）であり、上の 2 式は小行列の非対角要素である。

> **【TRIM における $w$ の反対称性】**
>
> $k=0,\pi$ の TRIM では、$w$ は反対称である：**このとき $\chi_{k,n}$ と $\chi_{-k,n}$ が等しく、$2\times2$ の非対角要素は符号だけが異なるからである。**

反対称行列 $\to$ **パフィアン**（Pfaffian）で特徴づけられる：

$$
\frac{\mathrm{Pf}[w(\pi)]}{\mathrm{Pf}[w(0)]}=\exp\Big[i\sum_n(\chi_{\pi,n}-\chi_{0,n})\Big],\qquad
   \mathrm{Pf}\begin{pmatrix}0&e^{-i\chi_{0,n}}\\-e^{-i\chi_{0,n}}&0\end{pmatrix}=e^{-i\chi_{0,n}}
$$

（**TRIM 点に固有の性質**）。

したがって

$$
P^{\mathrm I}=\int_0^\pi\frac{dk}{2\pi}A_k-\frac1{2\pi}\sum_n(\chi_{\pi,n}-\chi_{0,n})
   =\frac1{2\pi}\Big[\int_0^\pi dk\,A_k+i\ln\frac{\mathrm{Pf}[w(\pi)]}{\mathrm{Pf}[w(0)]}\Big].
$$

$P^{\mathrm{II}}$ にも同様の表式がある：

$$
P^{\mathrm{II}}=\frac1{2\pi}\Big[\int_{-\pi}^0dk\,A_k-i\ln\frac{\mathrm{Pf}[w(\pi)]}{\mathrm{Pf}[w(0)]}\Big],\qquad
   \text{}P^{\mathrm{II}}=P^{\mathrm I}\text{（整数を法として）}.
$$

> **【電荷分極／時間反転分極】**
>
> 電荷分極 $P_\rho=P^{\mathrm I}+P^{\mathrm{II}}$；時間反転分極 $P_\theta=P^{\mathrm I}-P^{\mathrm{II}}$。

$$
\begin{aligned}
P_\theta&=\frac1{2\pi}\Big[\int_0^\pi dk\,A_k-\int_{-\pi}^0dk\,A_k+2i\ln\frac{\mathrm{Pf}[w(\pi)]}{\mathrm{Pf}[w(0)]}\Big]\\
&=\frac1{2\pi i}\Big[\int_0^\pi dk\,\mathrm{Tr}[w^\dagger\nabla_kw]-2\ln\frac{\mathrm{Pf}[w(\pi)]}{\mathrm{Pf}[w(0)]}\Big],
\end{aligned}
$$

ここで

$$
\mathrm{Tr}[w^\dagger\nabla_kw]=\mathrm{Tr}\Big[\begin{pmatrix}0&e^{-i\chi_{-k,n}}\\-e^{i\chi_{k,n}}&0\end{pmatrix}\nabla_k\begin{pmatrix}0&-e^{-i\chi_{k,n}}\\e^{i\chi_{-k,n}}&0\end{pmatrix}\Big]
   =i\nabla_k\chi_{-k,n}-i\nabla_k\chi_{k,n} .
$$

**$w$ のユニタリー性 $w^\dagger=w^{-1}$ を用いると**：

$$
\mathrm{Tr}[w^\dagger\nabla_kw]=\mathrm{Tr}[w^{-1}\nabla_kw]=\mathrm{Tr}[\nabla_k\ln w(k)]=\nabla_k\ln\det[w(k)] ,
$$

$$
\begin{aligned}
\Rightarrow\ P_\theta&=\frac1{2\pi i}\Big[\int_0^\pi dk\,\mathrm{Tr}[w^\dagger\nabla_kw]-2\ln\frac{\mathrm{Pf}[w(\pi)]}{\mathrm{Pf}[w(0)]}\Big]
=\frac1{2\pi i}\Big[\int_0^\pi dk\,\nabla_k\big(\ln\det[w(k)]\big)-2\ln\frac{\mathrm{Pf}[w(\pi)]}{\mathrm{Pf}[w(0)]}\Big]\\
&=\frac1{2\pi i}\Big[\ln\frac{\det(w(\pi))}{\det(w(0))}-2\ln\frac{\mathrm{Pf}[w(\pi)]}{\mathrm{Pf}[w(0)]}\Big].
\end{aligned}
$$

> **【$\mathbb Z_2$ 指数 $P_\theta$】**
> 
> $$(-1)^{P_\theta}=\frac{\sqrt{\det(w(0))}}{\mathrm{Pf}(w(0))}\,\frac{\sqrt{\det(w(\pi))}}{\mathrm{Pf}(w(\pi))}=\mathrm{sgn}\big[\mathrm{Pf}(w(0))\,\mathrm{Pf}(w(\pi))\big]\qquad\big([\mathrm{Pf}(A)]^2=\det(A)\big)$$
>
> ここから、ゲージ $\chi_{k,n}$ によらない $\mathbb Z_2$ 指数 $P_\theta$ が存在することがわかる：LHS $=\pm1$ であり、右辺は波動関数空間の性質を表す量なので、$P_\theta$ は 2 を法として**ゲージの選び方によらない**。
>

周期過程 $H(t+T)=H(t)$ に対して

$$
H(t_1^*=0)=\Theta H(0)\Theta^{-1},\qquad H(t_2^*=T/2)=\Theta H(T/2)\Theta^{-1} .
$$

時間反転分極 $P_\theta$ の変化はゲージ不変である：

$$
\nu=\big[P_\theta(T/2)-P_\theta(0)\big]\bmod2\qquad\text{（{mod 2 をとってはじめて異なるゲージに対して意味をもつ}）}.
$$

周期過程の $t_i^*$ と TRIM $\Gamma_i$ を一対一に対応させることができ、したがって

> **【$\mathbb Z_2$ 指数（TRIM 形式）】**
> 
> $$(-1)^\nu=\prod_i\frac{\sqrt{\det[w(\Gamma_i)]}}{\mathrm{Pf}[w(\Gamma_i)]}$$
>
> $\nu=0$；$\to$ トポロジカルに自明；$\to$ Kramers 縮退したエッジ状態は存在しない。
> 
> $\nu=1$；$\to$ トポロジカルに非自明；$\to$ Kramers 縮退したエッジ状態が存在する。
>
> （バルク・エッジ対応）

エッジ $\to$ バルク $\to$ エッジ は有限系におけるポンプに対応する（？）

## 参考文献

1.  Shun-Qing Shen（沈顺清）. *Topological Insulators: Dirac Equation in Condensed Matter*. Springer.
