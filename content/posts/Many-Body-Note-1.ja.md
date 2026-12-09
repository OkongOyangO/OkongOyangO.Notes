---
title: "😲量子多体ノート(1)｜線形応答とグリーン関数"
date: 2022-03-08T13:36:18+08:00
draft: false
math: true
tags: ["Many-Body Physics", "Green's Function", "Condensed Matter", "Handwritten Notes"]
categories: ["Physics Notes"]
---

長らく更新をサボっていたが、最近は久しぶりに物理の基礎固めに取り組んでいる——線形応答理論とグリーン関数の復習（予習）である。主に Wolfgang の多体物理の教科書の第3章を参考に（というか書き写して）いる～

<!--more-->

線形応答理論によれば、多体系の平衡近傍での線形応答は平衡状態の性質だけから求めることができる。その中で最も重要なのが「外場–観測される物理量」の関係を表す応答関数である。磁化率、電気伝導度、誘電関数などは、本質的にはいずれも線形応答理論における応答関数である。

線形応答理論で最も重要な公式の一つが Kubo formula（久保公式）である。これは応答関数の最も重要な成分が（retarded、遅延）グリーン関数であることを教えてくれる。つまりグリーン関数は線形応答理論において重要な位置を占めており、磁化率、電気伝導度、誘電関数などの量の本質もまたグリーン関数だと言ってもよい。

以上の応答関数（あるいはグリーン関数）は、時間または空間の並進対称性をもつ系では、Fourier 変換によってスペクトル表示あるいは k 空間表示に移せることが多い。FT は微分や積分を代数的な積に変えてくれることが多く、形が簡単になる。

我々が最も注目するのは、スペクトル表示における応答関数（あるいはグリーン関数）の極（poles）や特異点（singularities）である。これらの点は、特定の振動数の外場が系と共鳴（Resonance）を起こしていると理解できる。そのため応答関数（あるいはグリーン関数）はさらに重要な意味をもつ——系の素励起の性質を反映するのである！例えば、磁化率とスピン波という素励起の対応関係、あるいは誘電関数とプラズモンという素励起の対応関係がそうである。

グリーン関数が素励起と密接に結びついている以上、グリーン関数は実験で観測できるという意味ももつ。Wolfgang は本の中で一粒子／二粒子のさまざまな分光法（spectroscopies）を挙げ、観測強度などの性質を記述するために intensity（強度）や spectral density（スペクトル密度）といった量を導入している。これらの量、特に一般化されたスペクトル密度は、後で導入する retarded（遅延）、advanced（先進）、causal（因果）の三大グリーン関数とも密接な関係がある。

それではノートをどうぞ～

**手書き原稿（PDF）：**[manybody_01_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/manybody_01/manybody_01_handwritten.pdf)

**LaTeX 組版版（PDF）：**[manybody_01_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/manybody_01/manybody_01_latex.pdf)

> 原文は知乎（中国語）に掲載：<https://zhuanlan.zhihu.com/p/477550302>

---

## Chap. 3　GF（グリーン関数）

**測定可能な量**（observables）には次のものがある：

1.  観測量の固有値；

2.  観測量の期待値：$\langle\hat A(t)\rangle$、$\langle\hat B(t)\rangle$；

3.  観測量どうしの相関関数：$\langle\hat A(t)\cdot\hat B(t)\rangle$。

## 1　線形応答理論

電気伝導度、磁化率、誘電関数 $\Rightarrow$ **遅延グリーン関数（retarded GFs）**。

$$
H=H_0+V_t,\qquad V_t=\underbrace{\hat B}_{\text{observable}}\ \underbrace{F_t}_{\text{field}},
$$

**$\hat A$：観測する物理量。**

外場（field）をかける前は $\langle\hat A\rangle_0=\mathrm{Tr}(\rho_0\hat A)$ であり、$\rho_0$ は平衡状態の**密度行列**（density matrix）である：

$$
\rho_0=\frac{e^{-\beta\mathcal H_0}}{\mathrm{Tr}\big[e^{-\beta\mathcal H_0}\big]},\qquad \mathcal H_0=H_0-\mu\hat N .
$$

場 $F_t$ をオンにすると $\rho_0\to\rho_t$ となり、したがって $\langle\hat A\rangle_t=\mathrm{Tr}(\rho_t\hat A)$ である。シュレーディンガー描像では

$$
i\hbar\dot\rho_t=[\mathcal H_0,\rho_t]_-+[V_t,\rho_t]_- .
$$

場 $F_t$ はある時刻にオンになるとみなすと

$$
\lim_{t\to-\infty}\rho_t=\rho_0 .
$$

ここで相互作用描像（Dirac 描像）に移ると

$$
\rho_t^{D}(t)=e^{\frac{i}{\hbar}\mathcal H_0t}\rho_t\,e^{-\frac{i}{\hbar}\mathcal H_0t},
$$

運動方程式（EOM、Dirac 描像）は次のようになる

$$
\dot\rho_t^{D}(t)=\frac{i}{\hbar}\big[\rho_t^{D},V_t^{D}\big]_-,\qquad
{V_t^{D}=e^{\frac{i}{\hbar}\mathcal H_0t}V_t\,e^{-\frac{i}{\hbar}\mathcal H_0t}},
$$

境界条件は

$$
\lim_{t\to-\infty}\rho_t^{D}(t)=\rho_0 .
$$

これを積分して

$$
\rho_t^{D}(t)=\rho_0-\frac{i}{\hbar}\int_{-\infty}^{t}dt'\,\big[V_{t'}^{D}(t'),\rho_{t'}^{D}(t')\big]_- .
$$

**これは積分方程式であり、反復によって解ける**（以下の2式は原稿では教科書の数式のスクリーンショットだったが、ここでは数式をそのまま書き写す）：

$$
\rho_t^{D}(t)=\rho_0+\sum_{n=1}^{\infty}\rho_t^{D(n)}(t),
$$

$$
\rho_t^{D(n)}(t)=\Big(-\frac{i}{\hbar}\Big)^{n}\int_{-\infty}^{t}dt_1\int_{-\infty}^{t_1}dt_2\cdots\int_{-\infty}^{t_{n-1}}dt_n\,
\Big[V_{t_1}^{D}(t_1),\Big[V_{t_2}^{D}(t_2),\big[\dots,[V_{t_n}^{D}(t_n),\rho_0]_-\dots\big]_-\Big]_-\Big]_- .
$$

摂動が小さければ、線形項までとればよい：

$$
\rho_t\approx\rho_0-\frac{i}{\hbar}\int_{-\infty}^{t}dt'\,e^{-\frac{i}{\hbar}\mathcal H_0t}\big[V_{t'}^{D}(t'),\rho_0\big]_-\,e^{\frac{i}{\hbar}\mathcal H_0t}
$$

（ここでシュレーディンガー描像に戻している）。

これで期待値が計算できる：

$$
\begin{aligned}
\langle\hat A\rangle_t
&=\langle\hat A\rangle_0-\frac{i}{\hbar}\int_{-\infty}^{t}dt'\,\mathrm{Tr}\Big\{e^{-\frac{i}{\hbar}\mathcal H_0t}\big[V_{t'}^{D}(t'),\rho_0\big]_-e^{\frac{i}{\hbar}\mathcal H_0t}\hat A\Big\}\\
&=\langle\hat A\rangle_0-\frac{i}{\hbar}\int_{-\infty}^{t}dt'\,\mathrm{Tr}\Big\{e^{-\frac{i}{\hbar}\mathcal H_0t}\big[e^{\frac{i}{\hbar}\mathcal H_0t'}V_{t'}\,e^{-\frac{i}{\hbar}\mathcal H_0t'},\rho_0\big]_-e^{\frac{i}{\hbar}\mathcal H_0t}\hat A\Big\}\\
&=\langle\hat A\rangle_0-\frac{i}{\hbar}\int_{-\infty}^{t}dt'\,\mathrm{Tr}\Big\{e^{-\frac{i}{\hbar}\mathcal H_0t}\big[e^{\frac{i}{\hbar}\mathcal H_0t'}\hat BF_{t'}\,e^{-\frac{i}{\hbar}\mathcal H_0t'},\rho_0\big]_-e^{\frac{i}{\hbar}\mathcal H_0t}\hat A\Big\}\\
&=\langle\hat A\rangle_0-\frac{i}{\hbar}\int_{-\infty}^{t}dt'\,\mathrm{Tr}\Big\{e^{-\frac{i}{\hbar}\mathcal H_0t}\big[e^{\frac{i}{\hbar}\mathcal H_0t'}\hat BF_{t'}\,e^{-\frac{i}{\hbar}\mathcal H_0t'}\rho_0-\rho_0\,e^{\frac{i}{\hbar}\mathcal H_0t'}\hat BF_{t'}\,e^{-\frac{i}{\hbar}\mathcal H_0t'}\big]e^{\frac{i}{\hbar}\mathcal H_0t}\hat A\Big\}\\
&=\langle\hat A\rangle_0-\frac{i}{\hbar}\int_{-\infty}^{t}dt'\,F_{t'}\Big[\mathrm{Tr}\big(e^{\frac{i}{\hbar}\mathcal H_0t'}\hat Be^{-\frac{i}{\hbar}\mathcal H_0t'}\rho_0\,e^{\frac{i}{\hbar}\mathcal H_0t}\hat Ae^{-\frac{i}{\hbar}\mathcal H_0t}\big)\\
&\qquad\qquad-\mathrm{Tr}\big(\rho_0\,e^{\frac{i}{\hbar}\mathcal H_0t'}\hat Be^{-\frac{i}{\hbar}\mathcal H_0t'}e^{\frac{i}{\hbar}\mathcal H_0t}\hat Ae^{-\frac{i}{\hbar}\mathcal H_0t}\big)\Big]\\
&=\langle\hat A\rangle_0-\frac{i}{\hbar}\int_{-\infty}^{t}dt'\,F_{t'}\,\mathrm{Tr}\big[\rho_0(\hat A^{D}\hat B^{D}-\hat B^{D}\hat A^{D})\big].
\end{aligned}
$$

こうして、平衡状態の期待値と比べると次が得られる：

$$
\Delta A_t=\langle\hat A\rangle_t-\langle\hat A\rangle_0=-\frac{i}{\hbar}\int_{-\infty}^{t}dt'\,F_{t'}\big\langle[\hat A^{D}(t),\hat B^{D}(t')]_-\big\rangle_0 .
$$

$\langle\dots\rangle_0$ は平衡状態の $\rho_0$ で期待値をとることを表す。$\hat O^{D}$ は Dirac 描像での演算子であることを示し、$\hat O^{D}\equiv e^{\frac{i}{\hbar}\mathcal H_0t}\hat O\,e^{-\frac{i}{\hbar}\mathcal H_0t}$ である（外場のないハイゼンベルク描像と同じ）。 **線形応答は系の平衡状態の情報から導くことができる。**

> **【二時間遅延グリーン関数（double-time retarded GF）】**
> 
> $$G^{\mathrm{ret}}_{AB}(t,t')=\langle\!\langle A(t);B(t')\rangle\!\rangle=-i\,\theta(t-t')\big\langle[A(t),B(t')]_-\big\rangle_0 .$$
>

時間変数が2つある $\to$ $t'$ が $t$ に及ぼす影響 $\to$ さらに展開すれば4時間などのグリーン関数も現れる。 ここでの $t$ はハイゼンベルク描像を表し、もう $D$ は付けない。 **遅延グリーン関数は外場に対する系の反応（reaction to external field）を記述する。**

このとき観測量 $A$ の応答は次のように書き直せる

$$
\begin{aligned}
\Delta A_t&=-\frac{i}{\hbar}\int_{-\infty}^{t}dt'\,F_{t'}\big\langle[A(t),B(t')]_-\big\rangle_0\\
&=\frac{1}{\hbar}\int_{-\infty}^{+\infty}dt'\,F_{t'}\Big(-i\theta(t-t')\big\langle[A(t),B(t')]_-\big\rangle_0\Big)\\
&=\frac{1}{\hbar}\int_{-\infty}^{+\infty}dt'\,F_{t'}\,G^{\mathrm{ret}}_{AB}(t,t').
\end{aligned}
$$

$F_t$ を FT で展開すると

$$
F_t=\frac{1}{2\pi\hbar}\int_{-\infty}^{+\infty}dE\,\exp\Big[-\frac{i}{\hbar}(E+i0^+)t\Big]F(E).
$$

$G^{\mathrm{ret}}_{AB}(t,t')=G^{\mathrm{ret}}_{AB}(t-t')$ ならば、これも FT 成分で書ける

$$
G^{\mathrm{ret}}_{AB}(\Delta t)=\frac{1}{2\pi\hbar}\int_{-\infty}^{+\infty}dE\,\exp\Big[-\frac{i}{\hbar}(E+i0^+)\Delta t\Big]G^{\mathrm{ret}}_{AB}(E).
$$

すると

$$
\begin{aligned}
\Delta A_t&=\frac{1}{\hbar}\int_{-\infty}^{+\infty}dt'\,F_{t'}\,G^{\mathrm{ret}}_{AB}(t,t')\\
&=\frac{1}{\hbar}\int_{-\infty}^{+\infty}dt'\Big(\frac{1}{2\pi\hbar}\int_{-\infty}^{+\infty}dE\,\exp\Big[-\frac{i}{\hbar}(E+i0^+)t'\Big]F(E)\Big)\\
&\qquad\times\Big(\frac{1}{2\pi\hbar}\int_{-\infty}^{+\infty}dE'\,\exp\Big[-\frac{i}{\hbar}(E'+i0^+)(t-t')\Big]G^{\mathrm{ret}}_{AB}(E')\Big)\\
&=\frac{1}{2\pi\hbar^2}\int_{-\infty}^{+\infty}dE\int_{-\infty}^{+\infty}dE'\,
\underbrace{\Big(\frac{1}{2\pi\hbar}\int_{-\infty}^{+\infty}dt'\,\exp\Big[-\frac{i}{\hbar}(E-E')t'\Big]\Big)}_{\delta(E-E')}
e^{-\frac{i}{\hbar}(E+i0^+)t}F(E)\,G^{\mathrm{ret}}_{AB}(E').
\end{aligned}
$$

> **【Kubo formula（久保公式）】**
> 
> $$\Delta A_t=\frac{1}{2\pi\hbar^2}\int_{-\infty}^{+\infty}dE\,F(E)\,G^{\mathrm{ret}}_{AB}(E+i0^+)\exp\Big(-\frac{i}{\hbar}(E+i0^+)t\Big)$$
>
> **（異なる振動数の線形応答は互いに干渉しない）**
>

**Kubo formula**（久保公式）を用いて電気伝導度、磁化率、誘電関数を導くことができる——**遅延グリーン関数の応用**である。

## 2　Magnetic Susceptibility（磁化率、線形）

**外場：$\vec B$ 場、空間的に一様（spatially homogeneous）と仮定する**（一般論では $F_t$ にあたる）：

$$
\vec B_t=\frac{1}{2\pi\hbar}\int_{-\infty}^{+\infty}dE\,\exp\Big(-\frac{i}{\hbar}(E+i0^+)t\Big)\vec B(E).
$$

**観測量：$\vec m$、$\vec M$**

$$
\vec m=\sum_i\vec m_i=\frac{g_J\mu_B}{\hbar}\sum_i\vec S_i\quad\text{（全磁気モーメント）},\qquad
\vec M=\frac1V\langle\vec m\rangle=\frac{g_J\mu_B}{\hbar V}\sum_i\langle\vec S_i\rangle\quad\text{（磁化）}.
$$

**導入される摂動**（このとき $\hat A$ と $\hat B$ は同じ）

$$
V_t=-\vec m\cdot\vec B_t=-\frac{1}{2\pi\hbar}\sum_{\alpha}^{(x,y,z)}\int_{-\infty}^{+\infty}dE\,\exp\Big[-\frac{i}{\hbar}(E+i0^+)t\Big]m^\alpha B^\alpha(E).
$$

すると

$$
M_t^\beta-M_0^\beta=-\frac{1}{V\hbar}\sum_\alpha\int_{-\infty}^{+\infty}dt'\,B^\alpha_{t'}\,\langle\!\langle m^\beta(t);m^\alpha(t')\rangle\!\rangle,
\qquad m^\beta\to\sum_iS_i^\beta,\quad m^\alpha\to\sum_jS_j^\alpha .
$$

**$M_0^\beta$：強磁性体の低温での自発磁化を除けば、一般に平衡状態では $\vec M=0$ である。**

> **【磁化率テンソル（magnetic-susceptibility tensor）】**
>
> 次のように定義できる（**個々のスピンの遅延グリーン関数**）
> 
> $$\chi_{ij}^{\beta\alpha}(t,t')=-\frac{\mu_0}{V\hbar}\frac{g_J^2\mu_B^2}{\hbar^2}\langle\!\langle S_i^\beta(t);S_j^\alpha(t')\rangle\!\rangle .$$
>

テンソルを用いて線形応答を書き直せる：

$$
\Delta M_t^\beta=\frac{1}{\mu_0}\sum_{i,j}\sum_\alpha\int_{-\infty}^{+\infty}dt'\,\chi_{ij}^{\beta\alpha}(t,t')B^\alpha_{t'} .
$$

時間並進対称性があれば、エネルギー表示に移れる：

$$
\Delta M_t^\beta=\frac{1}{2\pi\hbar\mu_0}\sum_{i,j}\sum_\alpha\int_{-\infty}^{+\infty}dE\,\exp\Big[-\frac{i}{\hbar}(E+i0^+)t\Big]\chi_{ij}^{\beta\alpha}(E)B^\alpha(E).
$$

**2種類の磁化率に注目する：① 縦（longitudinal）；② 横（transverse）。**

## ① 縦磁化率と常磁性–強磁性転移

$$
\chi_{ij}^{zz}(E)=-\frac{\mu_0}{V\hbar}\frac{g_J^2\mu_B^2}{\hbar^2}\langle\!\langle S_i^z;S_j^z\rangle\!\rangle_E
$$

（エネルギー表示の遅延グリーン関数に書き換えてある）。$\chi^{zz}_{ij}$：$z$ 方向の磁場に対する $z$ 方向の磁化の応答。

**並進対称性をもつ系では、空間についても FT できる：**

$$
\chi_{\vec q}^{zz}(E)=\frac1N\sum_{i,j}\chi_{ij}^{zz}(E)\,e^{i\vec q\cdot(\vec R_i-\vec R_j)} .
$$

無限小の外場が有限の変化を引き起こすとき、自発的な磁気秩序（spontaneous magnetic order）が生じる：

$$
\Big\{\lim_{(\vec q,E)\to(0,0)}\chi_{\vec q}^{zz}(E)\Big\}^{-1}=0\ \longrightarrow\ \text{para}\Leftrightarrow\text{ferro transition}
$$

（**$E\to0$ は時間に依存しない場を表す**）。

## ② 横磁化率

$$
\chi_{ij}^{+-}(E)=-\frac{\mu_0}{V\hbar}\frac{g_J^2\mu_B^2}{\hbar^2}\langle\!\langle S_i^+;S_j^-\rangle\!\rangle_E .
$$

極 $\Rightarrow$ スピン波のエネルギー（マグノン）**、スピン波**：

$$
\big\{\chi_{\vec q}^{+-}(E)\big\}^{-1}=0\iff E=\hbar\omega(\vec q).
$$

**グリーン関数はスピン波の分散関係を反映する。**

## 3　Electrical Conductivity（電気伝導度）

外場は電場に変わるが、やはり空間的に一様とする：

$$
\vec F_t=\frac{1}{2\pi\hbar}\int_{-\infty}^{+\infty}dE\,\exp\Big(-\frac{i}{\hbar}(E+i0^+)t\Big)\vec F(E).
$$

ただし電場（$\vec F_t$）と結合する演算子は電気双極子モーメント $\vec P$ になる：

$$
\vec P=\int d^3r\,\vec r\,\rho(\vec r).
$$

摂動：

$$
V_t=-\vec P\cdot\vec F_t=-\frac{1}{2\pi\hbar}\sum_\alpha^{(x,y,z)}\int_{-\infty}^{+\infty}dE\,\exp\Big[-\frac{i}{\hbar}(E+i0^+)t\Big]P^\alpha F^\alpha(E).
$$

注目する物理量は電流密度である

$$
\vec j=\frac1V\sum_{i=1}^{N}q_i\dot{\vec r}_i=\frac1V\dot{\vec P},\qquad \text{平衡状態}\ \langle\vec j\rangle_0=0 .
$$

したがって Kubo formula から

$$
\langle j^\beta\rangle_t=-\frac1\hbar\sum_\alpha\int_{-\infty}^{+\infty}dt'\,F^\alpha_{t'}\,\langle\!\langle j^\beta(t);P^\alpha(t')\rangle\!\rangle .
$$

エネルギー表示を用いると：

$$
\langle j^\beta\rangle_t=\frac{1}{2\pi\hbar}\sum_\alpha\int_{-\infty}^{+\infty}dE\,\exp\Big[-\frac{i}{\hbar}(E+i0^+)t\Big]\sigma^{\beta\alpha}(E)F^\alpha(E).
$$

電気伝導度テンソルは次で定義される

$$
\sigma^{\beta\alpha}(E)\equiv-\frac1\hbar\langle\!\langle j^\beta;P^\alpha\rangle\!\rangle_E
=-\frac1\hbar\int_{-\infty}^{+\infty}dt\,\langle\!\langle j^\beta(0);P^\alpha(-t)\rangle\!\rangle\,e^{\frac{i}{\hbar}(E+i0^+)t},
$$

これは遅延グリーン関数のエネルギー表示である（$t-t'$ について FT する；**時間的一様性（temporal homogeneity）による**）。

ここで $\langle\!\langle \hat A(t);\hat B(t')\rangle\!\rangle=-i\theta(t-t')\langle[\hat A(t),\hat B(t')]_-\rangle_0$ である（retarded：$B$ が $A$ に及ぼす作用）。したがって

$$
\sigma^{\beta\alpha}(E)=\frac{i}{\hbar}\int_0^{+\infty}dt\,\big\langle[j^\beta,P^\alpha(-t)]_-\big\rangle\exp\Big[\frac{i}{\hbar}(E+i0^+)t\Big]
$$

（**$j^\beta$ は $t=0$ にとるので、シュレーディンガー描像と一致する**）。部分積分すると：

$$
\begin{aligned}
\sigma^{\beta\alpha}(E)
&=\frac{\langle[j^\beta,P^\alpha(-t)]_-\rangle}{E+i0^+}\exp\Big[\frac{i}{\hbar}(E+i0^+)t\Big]\bigg|_0^{\infty\ (\to0)}\\
&\qquad-\int_0^\infty dt\,\frac{\exp\big[\frac{i}{\hbar}(E+i0^+)t\big]}{E+i0^+}\frac{d}{dt}\big\langle[j^\beta,P^\alpha(-t)]_-\big\rangle\\
&=-\frac{\langle[j^\beta,P^\alpha]_-\rangle}{E+i0^+}+\int_0^\infty dt\,\big\langle[j^\beta,\dot P^\alpha(-t)]_-\big\rangle\frac{e^{\frac{i}{\hbar}(E+i0^+)t}}{E+i0^+}
\qquad\Big(\vec j=\frac1V\dot{\vec P}\Big)\\
&=-\frac{\langle[j^\beta,P^\alpha]_-\rangle}{E+i0^+}+iV\frac{\langle\!\langle j^\beta;j^\alpha\rangle\!\rangle_E}{E+i0^+}
\end{aligned}
$$

（**$\langle\!\langle \cdot;\cdot\rangle\!\rangle$ の定義には $i$ が含まれている**）。また

$$
[j^\beta,P^\alpha]_-=\frac1V\sum_{i,j}q_iq_j\big[\dot{\hat r}_i^\beta,\hat r_j^\alpha\big]_-=\frac1V\sum_{i,j}q_iq_j\frac{\hbar}{i}\frac{\delta_{ij}\delta_{\alpha\beta}}{m_i}
\qquad\Big(\text{$\dot{\hat r}_i^\beta$ を $p_i^\beta/m_i$ とみなす}\Big).
$$

同種の電荷キャリア（identical charge carriers）：$q_i=q$、$m_i=m$ とすると、次のように簡単になる

> **【電気伝導度】**
> 
> $$\sigma^{\beta\alpha}(E)=\underbrace{i\hbar\frac{(N/V)q^2}{m(E+i0^+)}\delta_{\alpha\beta}}_{\text{non-interacting part}} +\underbrace{iV\frac{\langle\!\langle j^\beta;j^\alpha\rangle\!\rangle_E}{E+i0^+}}_{\text{particle interaction}}$$
>

非相互作用部分 $\to$ Drude 理論；**粒子間相互作用 $\to$ 電流–電流グリーン関数（current-current GF）に関係する**。

## 4　Dielectric Function（誘電関数）

媒質の外から $\rho_{\mathrm{ext}}$ を加える $\to$ 摂動電荷が生じる（遮蔽効果）$\to$ $\varepsilon(\vec q,E)$（誘電関数）で記述される。

**まず古典的に解析する.** 外場：$\rho_{\mathrm{ext}}$

$$
\rho_{\mathrm{ext}}(\vec r,t)=\frac{1}{2\pi\hbar V}\int_{-\infty}^{+\infty}dE\sum_{\vec q}\rho_{\mathrm{ext}}(\vec q,E)\,e^{i\vec q\cdot\vec r}\exp\Big[-\frac{i}{\hbar}(E+i0^+)t\Big].
$$

媒質内部の電荷分布：

$$
-e\rho(\vec r)=-\frac eV\sum_{\vec q}\rho_{\vec q}\,e^{i\vec q\cdot\vec r}.
$$

摂動：

$$
V_t=\frac{-e}{4\pi\varepsilon_0}\iint d^3r\,d^3r'\,\frac{\rho(\vec r)\rho_{\mathrm{ext}}(\vec r',t)}{|\vec r-\vec r'|}.
$$

ジェリウム模型（Jellium Model）で用いた公式 $\displaystyle\int d^3r\,\frac{e^{-i\vec q\cdot\vec r}}{r}e^{-\alpha r}=\frac{4\pi}{q^2+\alpha^2}$ を使うと

$$
\iint d^3r\,d^3r'\,\frac{\exp[i(\vec q\cdot\vec r+\vec q'\cdot\vec r')]}{|\vec r-\vec r'|}=\delta_{\vec q,-\vec q'}\frac{4\pi V}{q^2}.
$$

$\displaystyle\bar v(\vec q)=\frac{v_0(\vec q)}{-e}=\frac1V\frac{-e}{\varepsilon_0q^2}$ **と定義し**、**$\rho$、$\rho_{\mathrm{ext}}$ の FT 形を書き下すと**、次のように書き直せる

$$
V_t=\frac{1}{2\pi\hbar}\int_{-\infty}^{+\infty}dE\,e^{-\frac{i}{\hbar}(E+i0^+)t}\sum_{\vec q}\bar v(\vec q)\,\rho_{-\vec q}\,\rho_{\mathrm{ext}}(\vec q,E).
$$

ジェリウム模型と同様の仮定をおく。イオンはほぼ静止しており、電子だけが応答する：

$$
\rho_{\mathrm{tot}}(\vec r,t)=\rho_{\mathrm{ext}}(\vec r,t)+\rho_{\mathrm{ind}}(\vec r,t).
$$

$k$ 空間での Maxwell 方程式（$\vec F$：電場）：

$$
i\vec q\cdot\vec D(\vec q,E)=\rho_{\mathrm{ext}}(\vec q,E),\qquad
i\vec q\cdot\vec F(\vec q,E)=\frac{1}{\varepsilon_0}\big(\rho_{\mathrm{ext}}(\vec q,E)+\rho_{\mathrm{ind}}(\vec q,E)\big),
$$

$$
\vec D(\vec q,E)=\varepsilon_0\varepsilon(\vec q,E)\vec F(\vec q,E)\ \Rightarrow\
\rho_{\mathrm{ind}}(\vec q,E)=\Big[\frac{1}{\varepsilon(\vec q,E)}-1\Big]\rho_{\mathrm{ext}}(\vec q,E).
$$

**次に量子力学で解析する.** このとき $\rho=\frac1V\sum_{\vec q}\rho_{\vec q}e^{i\vec q\cdot\vec r}$ の中の $\rho_{\vec q}$ を演算子に置き換えるべきである：

$$
\rho_{\vec q}=\sum_{\vec k\sigma}a^\dagger_{\vec k\sigma}a_{\vec k+\vec q\,\sigma},\qquad \rho_{-\vec q}=\rho_{\vec q}^\dagger .
$$

摂動は次のように書き直せる

$$
V_t=\sum_{\vec q}\underbrace{\rho_{\vec q}^\dagger}_{\text{結合する物理量}}\ \underbrace{\tilde F_t(\vec q)}_{\text{外場}},\qquad
\tilde F_t(\vec q)=\frac{\bar v(\vec q)}{2\pi\hbar}\int_{-\infty}^{+\infty}dE\,\exp\Big[-\frac{i}{\hbar}(E+i0^+)t\Big]\rho_{\mathrm{ext}}(\vec q,E).
$$

観測する物理量を $\hat\rho_{\vec q}=\hat A$ とすると、誘起密度（induced density）は

$$
\langle\rho_{\mathrm{ind}}(\vec q,t)\rangle=-e\big(\langle\rho_{\vec q}\rangle_t-\langle\rho_{\vec q}\rangle_0\big)\quad\text{（すなわち }\Delta\rho\text{）}.
$$

Kubo formula を用いると：

$$
\Delta\langle\rho_{\vec q}\rangle_t=\frac1\hbar\sum_{\vec q'}\int_{-\infty}^{+\infty}dt'\,\tilde F_{t'}(\vec q')\,\langle\!\langle \rho_{\vec q}(t);\rho_{\vec q'}^\dagger(t')\rangle\!\rangle.
$$

並進対称性 $\Rightarrow$ $\langle\!\langle \rho_{\vec q}(t);\rho^\dagger_{\vec q'}(t')\rangle\!\rangle$ は $\vec q=\vec q'$ のときのみゼロでない：

$$
\langle\rho_{\mathrm{ind}}(\vec q,t)\rangle=\frac{-e}{\hbar}\int_{-\infty}^{+\infty}dt'\,\tilde F_{t'}(\vec q)\,\langle\!\langle \rho_{\vec q}(t);\rho_{\vec q}^\dagger(t')\rangle\!\rangle
\ \xrightarrow{\ \text{FT}\ }\
\langle\rho_{\mathrm{ind}}(\vec q,E)\rangle=\frac{-e\bar v(\vec q)}{\hbar}\rho_{\mathrm{ext}}(\vec q,E)\langle\!\langle \rho_{\vec q};\rho_{\vec q}^\dagger\rangle\!\rangle_E .
$$

> **【誘電関数】**
> 
> $$\frac{1}{\varepsilon(\vec q,E)}=1+\frac1\hbar v_0(\vec q)\langle\!\langle \rho_{\vec q};\rho_{\vec q}^\dagger\rangle\!\rangle_E$$
>

2つの極限：

- $\varepsilon\gg1$ のとき $\langle\rho_{\mathrm{ind}}\rangle\simeq-\rho_{\mathrm{ext}}$ となり、遮蔽効果が強い；

- $\varepsilon\to0$ のとき、これは $\langle\!\langle \rho_{\vec q};\rho_{\vec q}^\dagger\rangle\!\rangle_E$ の極に対応し、共鳴振動数に相当する $\to$ **プラズモン**（plasmons）。 $\chi$ の極がマグノン（スピン波）という素励起に対応するのと同様である。

## 5　分光法（Spectroscopies）とスペクトル密度（Spectral Density）

グリーン関数と素励起の結びつき $\Rightarrow$ グリーン関数には観測可能な効果がある。

1.  PES と IPE：**一粒子分光**（光電子分光と逆光電子分光、Photoemission & Inverse photoemission）；

2.  AES と APS：**二粒子分光**。

**① PES（光電子分光、photoemission）.** 遷移演算子 $Z_{-1}=a_\alpha$（電子を1個減らす）。

![図 1](/posts/many-body-note-1/fig_1.png)

**② IPE（逆光電子分光、inverse photoemission）.** 遷移演算子 $Z_{+1}=a_\alpha^\dagger$。

![図 2](/posts/many-body-note-1/fig_2.png)

**③ AES（オージェ電子分光、Auger electron spectroscopy）.** $Z_{-2}=a_\alpha a_\beta$。

![図 3](/posts/many-body-note-1/fig_3.png)

**④ APS（出現電位分光、Appearance-Potential Spectroscopy）.** $Z_{+2}=a_\beta^\dagger a_\alpha^\dagger$。

![図 4](/posts/many-body-note-1/fig_4.png)

**次に各過程が起こる強度（intensity）を計算しよう.** 大正準集団では $\mathcal H=\hat H-\mu\hat N$ を用いる（**以後の $e^{-\beta\mathcal H}$ ではあらゆる粒子数の部分空間を考慮する**）。 $\hat H$ と $\hat N$ は可換なので、$|E_n(N)\rangle$ は同時固有状態である：

$$
\hat H|E_n(N)\rangle=E_n(N)|E_n(N)\rangle,\qquad \hat N|E_n(N)\rangle=N|E_n(N)\rangle,
$$

$$
\Rightarrow\ {\mathcal H|E_n(N)\rangle=(E_n(N)-\mu N)|E_n(N)\rangle}\ \to\ E_n|E_n\rangle
$$

（簡略記法；$E_n$ には特定の $N$ と $E_n(N)$ がすでに含まれている）。

- 状態 $|E_n\rangle$ にある確率は $\frac1\Xi e^{-\beta E_n}$、$\Xi=\mathrm{Tr}\big(e^{-\beta\mathcal H}\big)$；

- 状態 $|E_n\rangle$ から状態 $|E_m\rangle$ へ遷移する確率は $|\langle E_m|Z_r|E_n\rangle|^2$ であり、$r=\pm1$（PES、IPE）、$r=\pm2$（AES、APS）。

以上をまとめると、励起エネルギーが $E\sim E+dE$（$E_m-E_n$：遷移後のエネルギー $-$ 遷移前のエネルギー）の範囲にある全確率（**強度、intensity**）は：

$$
I_r(E)=\frac1\Xi\sum_{m,n}e^{-\beta E_n}|\langle E_m|Z_r|E_n\rangle|^2\,\delta\big(E-(E_m-E_n)\big).
$$

逆過程の遷移行列は $Z_r=Z_{-r}^\dagger$ なので、相補的な分光法（complementary spectroscopies）の強度には次の関係がある：

$$
\begin{aligned}
I_r(E)&=\frac1\Xi\sum_{m,n}e^{-\beta E_n}|\langle E_m|Z_r|E_n\rangle|^2\,\delta\big(E-(E_m-E_n)\big)\\
&=\frac1\Xi\sum_{m,n}e^{\beta E}e^{-\beta E_m}|\langle E_m|Z_r|E_n\rangle|^2\,\delta\big(E-(E_m-E_n)\big)\\
&=\frac1\Xi\sum_{n,m}e^{\beta E}e^{-\beta E_n}|\langle E_n|Z_r|E_m\rangle|^2\,\delta\big(E-(E_n-E_m)\big)\qquad\text{（和の添字を入れ替える）}\\
&=\frac{e^{\beta E}}{\Xi}\sum_{n,m}e^{-\beta E_n}|\langle E_m|Z_{-r}|E_n\rangle|^2\,\delta\big((-E)-(E_m-E_n)\big).
\end{aligned}
$$

$I_{-r}(E)=\frac1\Xi\sum_{m,n}e^{-\beta E_n}|\langle E_m|Z_{-r}|E_n\rangle|^2\delta\big(E-(E_m-E_n)\big)$ と比べると、対称関係（symmetry relation）が得られる：

> **【対称関係とスペクトル密度】**
> 
> $$I_r(E)=e^{\beta E}I_{-r}(-E),$$
> 
> $$\frac1\hbar S_r^{(\pm)}(E)=I_{-r}(E)\mp I_r(-E)=(e^{\beta E}\mp1)\,I_r(-E),$$
> 
> $$\Rightarrow\quad \hbar I_r(E)=\frac{1}{e^{-\beta E}\mp1}S_r^{(\pm)}(-E),\qquad \hbar I_{-r}(E)=\frac{e^{\beta E}}{e^{\beta E}\mp1}S_r^{(\pm)}(E).$$
>

**スペクトル密度は分光法と直接結びついている**——ある種の観測可能な効果である。

FT で元に戻すと、**二時間版の強度が得られる**（展開して $\delta$ 関数を積分で消す）：

$$
\begin{aligned}
&\frac{1}{2\pi\hbar}\int_{-\infty}^{+\infty}dE\,e^{-\frac{i}{\hbar}E(t-t')}I_{-r}(E)\\
&=\frac{1}{2\pi\hbar\,\Xi}\sum_{m,n}e^{-\beta E_n}e^{-\frac{i}{\hbar}(E_m-E_n)(t-t')}\langle E_m|Z_{-r}|E_n\rangle\langle E_n|Z_{-r}^\dagger|E_m\rangle\\
&=\frac{1}{2\pi\hbar}\frac1\Xi\sum_{m,n}e^{-\beta E_n}\langle E_m|e^{\frac{i}{\hbar}\mathcal Ht'}Z_{-r}e^{-\frac{i}{\hbar}\mathcal Ht'}|E_n\rangle\langle E_n|e^{\frac{i}{\hbar}\mathcal Ht}Z_re^{-\frac{i}{\hbar}\mathcal Ht}|E_m\rangle\\
&=\frac{1}{2\pi\hbar}\frac1\Xi\sum_{m,n}e^{-\beta E_n}\langle E_n|Z_r(t)|E_m\rangle\langle E_m|Z_{-r}(t')|E_n\rangle\\
&=\frac{1}{2\pi\hbar}\frac1\Xi\sum_{n}e^{-\beta E_n}\langle E_n|Z_r(t)Z_r^\dagger(t')|E_n\rangle\\
&=\frac{1}{2\pi\hbar}\langle Z_r(t)Z_r^\dagger(t')\rangle .
\end{aligned}
$$

同様に

$$
\frac{1}{2\pi\hbar}\int_{-\infty}^{+\infty}dE\,e^{-\frac{i}{\hbar}E(t-t')}I_r(-E)=\frac{1}{2\pi\hbar}\langle Z_r^\dagger(t')Z_r(t)\rangle .
$$

二時間スペクトル密度（double-time spectral density）を書き下せる

$$
S_r^{(\varepsilon)}(t,t')=\frac{1}{2\pi\hbar}\int_{-\infty}^{+\infty}dE\,e^{-\frac{i}{\hbar}E(t-t')}S_r^{(\varepsilon)}(E)
=\frac{1}{2\pi}\big\langle[Z_r(t),Z_r^\dagger(t')]_{-\varepsilon}\big\rangle,
$$

**$Z_r$、$Z_r^\dagger$ は分光法に対応する遷移演算子である**。つまり、スペクトル密度は分光法の強度にとって中心的な重要性をもつ。

同様に任意の演算子 $\hat A$、$\hat B$ に一般化できる：

$$
{S_{AB}^{(\varepsilon)}(t,t')=\frac{1}{2\pi}\big\langle[\hat A(t),\hat B(t')]_{-\varepsilon}\big\rangle},
$$

これは遅延グリーン関数と密接に関係している。

## 6　二時間グリーン関数（Double-Time GFs）

> **【3種類の二時間グリーン関数】**
> 
> $$\begin{aligned} \text{retarded:}\quad G^{\mathrm{ret}}_{AB}(t,t')&\equiv\langle\!\langle A(t);B(t')\rangle\!\rangle^{\mathrm{ret}}=-i\theta(t-t')\big\langle[A(t),B(t')]_{-\varepsilon}\big\rangle,\\ \text{advanced:}\quad G^{\mathrm{adv}}_{AB}(t,t')&\equiv\langle\!\langle A(t);B(t')\rangle\!\rangle^{\mathrm{adv}}=+i\theta(t'-t)\big\langle[A(t),B(t')]_{-\varepsilon}\big\rangle,\\ \text{causal:}\quad G^{c}_{AB}(t,t')&\equiv\langle\!\langle A(t);B(t')\rangle\!\rangle^{c}=-i\big\langle T_\varepsilon\big(A(t)B(t')\big)\big\rangle . \end{aligned}$$
>

$T_\varepsilon$ は **Wick の時間順序積演算子**（Wick’s time-ordering operator）である：

$$
T_\varepsilon\big(A(t)B(t')\big)=\theta(t-t')A(t)B(t')+\varepsilon\,\theta(t'-t)B(t')A(t),
$$

$\varepsilon$ はボース演算子かフェルミ演算子かによって決まる。

**3つのグリーン関数のほかに、スペクトル密度も重要である：**

$$
S_{AB}(t,t')=\frac{1}{2\pi}\big\langle[A(t),B(t')]_{-\varepsilon}\big\rangle
$$

**（$\varepsilon$ は書かない。$A$、$B$ の性質（フェルミオン的／ボソン的）によるからである）**。

次のことが示せる：$\dfrac{\partial\mathcal H}{\partial t}=0\Rightarrow G_{AB}$、$S_{AB}$ は $(t-t')$ のみに依存する——**時間的一様性（temporal homogeneity）**：

$$
\langle A(t)B(t')\rangle=\langle A(t-t')B(0)\rangle .
$$

## 7　グリーン関数の具体的な計算：グリーン関数の運動方程式（EOM of GF）

> **【グリーン関数の運動方程式（EOM of GF）】**
> 
> $$i\hbar\frac{\partial}{\partial t}G^{\alpha}_{AB}(t-t')=\hbar\,\delta(t-t')\big\langle[A,B]_{-\varepsilon}\big\rangle+\langle\!\langle [A,\mathcal H]_-(t);B(t')\rangle\!\rangle^{\alpha},\qquad \alpha=\mathrm{ret},\mathrm{adv},c .$$
>

境界条件：

$$
G^{\mathrm{ret}}_{AB}(t,t')=0\quad(t< t'),\qquad
G^{\mathrm{adv}}_{AB}(t,t')=0\quad(t>t'),
$$

$$
G^{c}_{AB}(t,t')=\begin{cases}-i\langle A(t-t')B(0)\rangle, & t>t'\\ -i\varepsilon\langle B(0)A(t-t')\rangle, & t< t'\end{cases}
$$

しかし EOM の右辺にはより高次のグリーン関数が現れる $\Rightarrow$ 階層構造（Hierarchy、EOM の連鎖）：

$$
\begin{gathered}
i\hbar\frac{\partial}{\partial t}\langle\!\langle [A,\mathcal H]_-(t);B(t')\rangle\!\rangle^{\alpha}=\hbar\,\delta(t-t')\big\langle\big[[A,\mathcal H]_-,B\big]_{-\varepsilon}\big\rangle\\
+\langle\!\langle \big[[A,\mathcal H]_-,\mathcal H\big]_-(t);B(t')\rangle\!\rangle^{\alpha}+\cdots
\end{gathered}
$$

**時間的一様性があれば、グリーン関数もエネルギー表示で扱える**（FT によって微分方程式を代数方程式に変えられる）：

$$
\delta(E-E')=\frac{1}{2\pi\hbar}\int_{-\infty}^{+\infty}d(t-t')\exp\Big(-\frac{i}{\hbar}(E-E')(t-t')\Big),
$$

$$
\delta(t-t')=\frac{1}{2\pi\hbar}\int_{-\infty}^{+\infty}dE\,\exp\Big(\frac{i}{\hbar}E(t-t')\Big).
$$

**すると、グリーン関数の EOM は代数方程式に書き直せる：**

> **【EOM（エネルギー表示）】**
> 
> $$E\,\langle\!\langle A;B\rangle\!\rangle^{\alpha}_E=\hbar\big\langle[A,B]_{-\varepsilon}\big\rangle+\langle\!\langle [A,\mathcal H]_-;B\rangle\!\rangle^{\alpha}_E$$
>

方程式は簡単になったが、境界条件はまだ残っている $\to$ **複素 $E$ 平面上での解析的な振る舞いに置き換わる**。

## 8　スペクトル表示（Spectral Representation）

ここでは大正準ハミルトニアンとその固有ベクトルを用いる：$\mathcal H|E_n\rangle=E_n|E_n\rangle$。

まず相関関数 $\langle A(t)B(t')\rangle$、$\langle B(t')A(t)\rangle$ の性質を調べる：

$$
\begin{aligned}
\Xi\langle A(t)B(t')\rangle&=\mathrm{Tr}\big\{e^{-\beta\mathcal H}A(t)B(t')\big\}=\sum_n\langle E_n|e^{-\beta\mathcal H}A(t)B(t')|E_n\rangle\\
&=\sum_{n,m}\langle E_n|A(t)|E_m\rangle\langle E_m|B(t')|E_n\rangle e^{-\beta E_n}\\
&=\sum_{n,m}\langle E_n|A|E_m\rangle\langle E_m|B|E_n\rangle e^{-\beta E_n}e^{\frac{i}{\hbar}(E_n-E_m)(t-t')}\\
&=\sum_{n,m}\langle E_n|B|E_m\rangle\langle E_m|A|E_n\rangle e^{-\beta E_n}e^{-\beta(E_m-E_n)}\\
&\qquad\times e^{-\frac{i}{\hbar}(E_n-E_m)(t-t')}\qquad\text{（}m\leftrightarrow n\text{ を入れ替える）}.
\end{aligned}
$$

同様に、

$$
\Xi\langle B(t')A(t)\rangle=\sum_{n,m}\langle E_n|B|E_m\rangle\langle E_m|A|E_n\rangle e^{-\beta E_n}\cdot\exp\Big[-\frac{i}{\hbar}(E_n-E_m)(t-t')\Big].
$$

$\hat A$、$\hat B$ で定義される**スペクトル密度**

$$
S^{(\varepsilon)}_{AB}(t,t')=\frac{1}{2\pi}\big\langle[A(t),B(t')]_{-\varepsilon}\big\rangle
$$

もスペクトル表示に移せる：

> **【スペクトル密度のスペクトル表示】**
> 
> $$S^{(\varepsilon)}_{AB}(E)=\frac\hbar\Xi\sum_{n,m}\langle E_n|B|E_m\rangle\langle E_m|A|E_n\rangle e^{-\beta E_n}\big(e^{\beta E}-\varepsilon\big)\,\delta\big[E-(E_n-E_m)\big]$$
>

**$E_n-E_m$：系がとりうる励起エネルギー。**

## 9　スペクトル密度によるグリーン関数の表現

階段関数：

$$
\theta(t-t')=\frac{i}{2\pi}\int_{-\infty}^{+\infty}dx\,\frac{e^{-ix(t-t')}}{x+i0^+}.
$$

おさらい：

$$
\begin{aligned}
G^{\mathrm{ret}}_{AB}(t,t')&=-i\theta(t-t')\big\langle[A(t),B(t')]_{-\varepsilon}\big\rangle=-i\theta(t-t')\,(2\pi S_{AB}),\\
G^{\mathrm{adv}}_{AB}(t,t')&=+i\theta(t'-t)\big\langle[A(t),B(t')]_{-\varepsilon}\big\rangle=+i\theta(t'-t)\,(2\pi S_{AB}),\\
G^{c}_{AB}(t,t')&=-i\big\langle T_\varepsilon A(t)B(t')\big\rangle,\\
S_{AB}(t,t')&=\frac{1}{2\pi}\big\langle[A(t),B(t')]_{-\varepsilon}\big\rangle .
\end{aligned}
$$

したがって

$$
\begin{aligned}
G^{\mathrm{ret}}_{AB}(E)&=\int_{-\infty}^{+\infty}d(t-t')\,G^{\mathrm{ret}}_{AB}(t-t')\,e^{\frac{i}{\hbar}E(t-t')}\\
&=\int_{-\infty}^{+\infty}d(t-t')\,e^{\frac{i}{\hbar}E(t-t')}\big(-i\theta(t-t')\big)\cdot2\pi\,S_{AB}(t-t')\\
&=\int_{-\infty}^{+\infty}d(t-t')\,e^{\frac{i}{\hbar}E(t-t')}\big(-i\theta(t-t')\big)\cdot2\pi\cdot\frac{1}{2\pi\hbar}\int_{-\infty}^{+\infty}dE'\,S_{AB}(E')\,e^{-\frac{i}{\hbar}E'(t-t')}\\
&=\int_{-\infty}^{+\infty}dE'\int_{-\infty}^{+\infty}dx\,\frac{S_{AB}(E')}{x+i0^+}\cdot\frac{1}{2\pi\hbar}\int_{-\infty}^{+\infty}d(t-t')\,e^{-\frac{i}{\hbar}(\hbar x-E+E')(t-t')}\\
&=\int_{-\infty}^{+\infty}dE'\int_{-\infty}^{+\infty}dx\,\frac{S_{AB}(E')}{x+i0^+}\,\frac1\hbar\,\delta\Big(x-\frac1\hbar(E-E')\Big)
=\int_{-\infty}^{+\infty}dE'\,\frac{S_{AB}(E')}{E-E'+i0^+}.
\end{aligned}
$$

> **【遅延／先進グリーン関数のスペクトル表示】**
> 
> $$G^{\mathrm{ret}}_{AB}(E)=\int_{-\infty}^{+\infty}dE'\,\frac{S_{AB}(E')}{E-E'+i0^+},\qquad G^{\mathrm{adv}}_{AB}(E)=\int_{-\infty}^{+\infty}dE'\,\frac{S_{AB}(E')}{E-E'-i0^+}$$
>

$\pm i0^+$：解析的な振る舞いが異なる。 $G^{\mathrm{ret}}_{AB}$ は上半平面に解析接続でき、$G^{\mathrm{adv}}_{AB}$ が得られる； 一方 $G^{c}_{AB}$ は上半平面にも下半平面にも解析接続できない。 上の2式はスペクトル表示における $G_{AB}$ と $S_{AB}$ の関係を与える。

さらに先に求めた $S_{AB}$ のスペクトル表示

$$
{S_{AB}(E)=\frac\hbar\Xi\sum_{n,m}\langle E_n|B|E_m\rangle\langle E_m|A|E_n\rangle e^{-\beta E_n}\cdot\big(e^{\beta E}-\varepsilon\big)\,\delta\big[E-(E_n-E_m)\big]},
$$

を代入すると

$$
G^{\mathrm{ret/adv}}_{AB}(E)=\frac\hbar\Xi\sum_{n,m}\langle E_n|B|E_m\rangle\langle E_m|A|E_n\rangle e^{-\beta E_n}\frac{e^{\beta(E_n-E_m)}-\varepsilon}{E-(E_n-E_m)\pm i0^+}.
$$

**すべての $E_n-E_m$（$\forall\,n,m$）に極があり、系の励起の振る舞いを反映していることがわかる。**

ret/adv はひとつの関数にまとめて書けることもある：

$$
G_{AB}(E)=\int_{-\infty}^{+\infty}dE'\,\frac{S_{AB}(E')}{E-E'}=\begin{cases}G^{\mathrm{ret}}_{AB}(E), & \mathrm{Im}\,E>0\\ G^{\mathrm{adv}}_{AB}(E), & \mathrm{Im}\,E<0\end{cases}
$$

**このとき特異点は実軸上にある。**

$\Rightarrow$ **Q：$S_{AB}$ をグリーン関数で表すには？** 次の式を用いる

$$
\frac{1}{x-x_0\pm i0^+}=\mathcal P\frac{1}{x-x_0}\mp i\pi\delta(x-x_0),
$$

すると

> **【グリーン関数からスペクトル密度を求める】**
> 
> $$S_{AB}(E)=\frac{i}{2\pi}\big[G_{AB}(E+i0^+)-G_{AB}(E-i0^+)\big],\qquad G_{AB}(E)\equiv\int_{-\infty}^{+\infty}\frac{S_{AB}(E')}{E-E'}\,dE' .$$
>

**では $G^{c}_{AB}$ のスペクトル表示は？**

$$
G^{c}_{AB}(E)=\frac\hbar\Xi\sum_{n,m}\langle E_n|B|E_m\rangle\langle E_m|A|E_n\rangle e^{-\beta E_n}\cdot\bigg[\frac{e^{\beta(E_n-E_m)}}{E-(E_n-E_m)+i0^+}-\frac{\varepsilon}{E-(E_n-E_m)-i0^+}\bigg].
$$

$G^{c}_{AB}(E)$ は $E$ の上下どちらの半平面にも極をもつ。 **ret/adv $\to$ 計算では扱いやすい；causal $\to$ ダイアグラムの技法（Diagram Technique）が使える。**

## 10　スペクトル定理（Spectral Theorem）

- 前節：$G_{AB}$ あるいは $S_{AB}$ は<strong>系の励起状態に関する豊富な情報（極）</strong>を与える；

- 本節：$G_{AB}$ からマクロな熱力学の情報がすべて得られる。

相関関数から出発し、スペクトル密度との関係を考える。次の2式から

$$
{\Xi\langle B(t')A(t)\rangle=\sum_{n,m}\langle E_n|B|E_m\rangle\langle E_m|A|E_n\rangle e^{-\beta E_n}e^{-\frac{i}{\hbar}(E_n-E_m)(t-t')}},
$$

$$
{S^{(\varepsilon)}_{AB}(E)=\frac\hbar\Xi\sum_{n,m}\langle E_n|B|E_m\rangle\langle E_m|A|E_n\rangle e^{-\beta E_n}\big(e^{\beta E}-\varepsilon\big)\delta\big(E-(E_n-E_m)\big)},
$$

> **【スペクトル定理（Spectral Theorem）】**
> 
> $$\langle B(t')A(t)\rangle=\frac1\hbar\int_{-\infty}^{+\infty}dE\,\frac{S^{(-)}_{AB}(E)}{e^{\beta E}+1}\exp\Big(-\frac{i}{\hbar}E(t-t')\Big)$$
>
> $S^{(-)}_{AB}$ は反交換子スペクトル密度（anticommutator spectral density）である。（$t=t'$ のとき期待値 $\langle BA\rangle_t$ になる。）
>

しかし交換子スペクトル密度（commutator spectral density）の場合は異なる：

$$
\langle B(t')A(t)\rangle=\frac1\hbar\int_{-\infty}^{+\infty}dE\,\frac{S^{(\varepsilon)}_{AB}(E)}{e^{\beta E}-\varepsilon}e^{-\frac{i}{\hbar}E(t-t')}+\frac12(1+\varepsilon)D,\qquad {D:\ \text{constant}}.
$$

$\tilde A=A-\langle A\rangle$、$\tilde B=B-\langle B\rangle$ とおくと

$$
S^{(+)}_{AB}(t-t')=S^{(+)}_{\tilde A\tilde B}(t-t'),\qquad \langle\tilde B(t')\tilde A(t)\rangle=\langle B(t')A(t)\rangle-\langle B\rangle\langle A\rangle .
$$

- ところが平均を差し引くと、相関関数は定数だけずれる；

- 一方 $\displaystyle\frac1\hbar\int_{-\infty}^{+\infty}dE\,\frac{S^{(\varepsilon)}_{AB}(E)}{e^{\beta E}-\varepsilon}e^{-\frac{i}{\hbar}E(t-t')}$ **は平均を差し引いても変わらない**。

$\Rightarrow$ このために定数 $D$ を導入する必要がある。

## 参考文献

1. Wolfgang Nolting. *Fundamentals of Many-body Physics: Principles and Methods*. Berlin: Springer, 2009. Ch. 3 (Green's functions).
