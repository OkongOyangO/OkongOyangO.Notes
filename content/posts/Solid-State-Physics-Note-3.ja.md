---
title: "🤐固体物理ノート(3)｜バンド理論、金属電子論、半導体電子論の基礎"
date: 2021-05-16T12:29:44+08:00
draft: false
math: true
tags: ["Solid State Physics", "Condensed Matter", "Band Theory", "Handwritten Notes"]
categories: ["Physics Notes"]
---

## Part.1 Bloch の定理、ほとんど自由な電子の近似、強束縛近似、擬ポテンシャル法、直交化平面波法

もうすぐ試験もうすぐ試験もうすぐ試験もうすぐ試験もうすぐ試験もうすぐ試験もうすぐ試験もうすぐ試験もうすぐ試験

<!--more-->

復習してない復習してない復習してない復習してない復習してない復習してない復習してない復習してない復習してない復習してない復習してない復習してない

**手書き原稿（PDF）：**[solidstate_03_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/solidstate_03/solidstate_03_handwritten.pdf)

**LaTeX 組版版（PDF）：**[solidstate_03_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/solidstate_03/solidstate_03_latex.pdf)

> 原文は知乎（中国語）に掲載：<https://zhuanlan.zhihu.com/p/372697426>

---

## Chap. 4　バンド理論

![図 1](/posts/solid-state-physics-note-3/fig_1.png)

*図中の表記：金属电导问题 = 金属の電気伝導の問題、博士论文题目） = 博士論文のテーマ）、建议 = 提案、能带论 = バンド理論*

**それ以前**：Drude、Lorentz の**自由電子気体模型**（free electron gas model）。現象論的な緩和時間 $\tau$ で衝突を記述する。

- 成功：**Wiedemann–Franz の経験則**（Wiedemann–Franz law）を説明した

$$
\frac{\kappa}{\sigma T}\approx\frac32\,\frac{k_B^2}{e^2},
$$

これは金属の電気伝導と熱伝導が同じ種類のキャリアによって担われることを示している。

- 困難 ①：$n$ が非常に大きい（イオン芯の中）のに平均自由行程も非常に大きいことを説明できない。

- 困難 ②：自由電子の比熱への寄与が非常に小さいことを説明できない。電子の自由度も数に入れるなら、$N$ 個の原子、$n$ 個の電子はさらに $\frac32nk_B$ の「並進」熱容量を寄与するはずだが、 実際にはそうならない！依然として $3Nk_B$（Dulong–Petit の法則）のままである。

**QM の導入** $\longrightarrow$ FD 分布が MB 分布に取って代わり、次のことが示された：

1.  比熱の問題：金属の電子気体は高度に縮退しており、強い統計的相関をもつ。縮退した Fermi 電子気体の比熱 $\ll$ 古典値 $\frac32nk_B$ である。

2.  電気伝導の問題：古典論と同様の伝導度の式が得られるが、寄与するのは Fermi 面近傍の電子だけである。

**固体**：多数のイオン芯と電子からなる複雑な系。バンド理論は近似理論である：

1.  **断熱近似**（adiabatic approximation）。電子が運動する間、イオン芯は格子点に固定されて動かない。体積変化があったとしても、体積変化の特徴的時間 $\gg$ 電子運動の特徴的時間である。

2.  **一電子近似**（single-electron approximation）。電子間の複雑な相互作用を平均場で記述する $\to$ 平均化された固定の Hamiltonian $\to$ 定常状態。電子はこれらの定常状態の上で FD 分布に従う。 各定常状態は Hartree–Fock 近似で自己無撞着に決められ、すべての電子の分布が互いに整合するようにする。多電子問題 $\to$ 一電子問題。

3.  **周期ポテンシャル**（periodic potential）（有限の結晶では、さらに Born–Karman 条件が必要）。

> **【バンド理論：周期ポテンシャル中の一電子定常状態を解く】**
>
> 基本方程式：
> 
> $$\begin{cases} \Big(-\dfrac{\hbar^2}{2m}\nabla^2+V(\vec r)\Big)\psi(\vec r)=E\psi(\vec r),\\[6pt] V(\vec r+\vec R_l)=V(\vec r),\qquad \vec R_l=\sum_i l_i\vec a_i . \end{cases}$$
>

これも周期的な場の中の波の伝播問題であるが、$\psi(\vec r)$ はスカラー場であり、格子振動はベクトル方程式を扱う点が異なる。

## 4.1　Bloch の定理と Bloch 波

### 4.1.1　並進演算子、周期場中の一電子状態のラベル

QM では一般に、一組の量子数（**両立する可観測量**（compatible observables））で状態をラベルする。

- 自由電子：$[\hat H,\hat{\vec p}]=0$ なので、$\vec k$ で運動量固有状態 $\Psi_{\vec k}=\frac{1}{\sqrt V}e^{i\vec k\cdot\vec r}$ を記述できる；

- 周期場中の電子：$[\hat H,\hat{\vec p}]\neq0$ なので、$\vec k$ では記述できず、運動量は確定しない。

① **並進演算子** $\hat T(\vec a_1),\ \hat T(\vec a_2),\ \hat T(\vec a_3)$。その作用は

$$
\hat T(\vec a_i)\,\varphi(\vec r)=\varphi(\vec r+\vec a_i),\qquad \hat T^{N_i}(\vec a_i)\,\varphi(\vec r)=\varphi(\vec r+N_i\vec a_i),\qquad [\hat T(\vec a_i),\hat T(\vec a_j)]=0 .
$$

一方 $[\hat H,\hat T(\vec a_i)]=0$ であるから、$\hat T(\vec a_i)$ の固有値 / 固有状態で電子状態を記述できる： $\hat H$、$\hat T(\vec a_1)$、$\hat T(\vec a_2)$、$\hat T(\vec a_3)$ は共通の固有関数をもつので、それらの固有値に対応する量子数で周期場中の一電子状態をラベルできる。

② **並進演算子とその固有値**。共通固有関数

$$
\begin{cases}\hat H\varphi=E_n\varphi, & E_n\ \text{エネルギー固有値},\ n\ \text{主量子数},\\ \hat T(\vec a_i)\varphi=\lambda(\vec a_i)\varphi, & \lambda(\vec a_i)\ \text{は}\ \hat T(\vec a_i)\ \text{の固有値}.\end{cases}
$$

$$
\hat T(\vec a_i)\hat H\varphi=E_n\hat T(\vec a_i)\varphi=\hat H\hat T(\vec a_i)\varphi,
$$

したがって $\varphi$ と $\hat T(\vec a_i)\varphi$ はいずれも $E_n$ の固有状態である。

格子の周期性 $V(\vec r+\vec a_i)=V(\vec r)$ より、電子が $\vec r$ と $\vec r+\vec a_i$ に見いだされる確率は等しいので

$$
{}|\varphi|^2=|\hat T(\vec a_i)\varphi|^2=|\lambda(\vec a_i)\varphi|^2\ \Longrightarrow\ |\lambda(\vec a_i)|=1 .
$$

また $\hat T(\vec a_i)\hat T(\vec a_j)=\hat T(\vec a_i+\vec a_j)$ より $\lambda(\vec a_i+\vec a_j)=\lambda(\vec a_i)\lambda(\vec a_j)$ が成り立つ。両者を合わせて、次のようにおける

$$
\lambda(\vec a_i)=e^{i\vec k\cdot\vec a_i},
$$

すると $\vec k$ は並進演算子の固有値に対応する量子数である（生成子 $\hat{\vec k}$）。ただし $\vec k$ は運動量演算子の量子数ではないので、あくまで**準運動量**（quasi-momentum）、**結晶運動量**（crystal momentum）にすぎない。

**有限の結晶、Born–Karman 条件**：

$$
\varphi(\vec r+N_i\vec a_i)=\hat T^{N_i}(\vec a_i)\varphi(\vec r)=\lambda^{N_i}(\vec a_i)\varphi(\vec r)=\varphi(\vec r) \ \Longrightarrow\ \lambda^{N_i}=e^{iN_i\vec k\cdot\vec a_i}=1 .
$$

よって量子数は離散的な値 $N_i\vec k\cdot\vec a_i=2\pi h_i$ をとり、

$$
\vec k=\frac{h_1}{N_1}\vec b_1+\frac{h_2}{N_2}\vec b_2+\frac{h_3}{N_3}\vec b_3,\qquad \vec b_i\ \text{は逆格子ベクトル},
$$

したがって $\vec k$ は格子構造に依存する。

### 4.1.2　Bloch の定理と Bloch 波

周期場中の一電子波動関数は $\psi^n_{\vec k}(\vec r)$ と書ける。$n$、$\vec k$ は量子数である。任意の格子ベクトル $\vec R_l=l_1\vec a_1+l_2\vec a_2+l_3\vec a_3$ だけ並進すると

> **【Bloch の定理】**
> 
> $$\psi^n_{\vec k}(\vec r+\vec R_l)=\hat T(\vec R_l)\psi^n_{\vec k}(\vec r)=\prod_{i=1}^{3}\hat T^{l_i}(\vec a_i)\,\psi^n_{\vec k}(\vec r)=e^{i\vec k\cdot\vec R_l}\,\psi^n_{\vec k}(\vec r).$$
>
> $\vec R_l$ の並進 $\iff$ 位相因子 $e^{i\vec k\cdot\vec R_l}$ がかかる。
>

**系.** Bloch の定理 $\to$ 周期場中の一電子波動関数は**振幅変調された平面波**（amplitude-modulated plane wave）でなければならない

$$
\psi^n_{\vec k}(\vec r)=e^{i\vec k\cdot\vec r}\,u^n_{\vec k}(\vec r),\qquad \text{振幅変調因子の条件}\ u^n_{\vec k}(\vec r)=u^n_{\vec k}(\vec r+\vec R_l).
$$

これが Bloch の定理 $\psi^n_{\vec k}(\vec r+\vec R_l)\overset{?}{=}e^{i\vec k\cdot\vec R_l}\psi^n_{\vec k}(\vec r)$ を満たすことは次のように示せる：

$$
\psi^n_{\vec k}(\vec r+\vec R_l)=e^{i\vec k\cdot\vec r}e^{i\vec k\cdot\vec R_l}u^n_{\vec k}(\vec r+\vec R_l)=e^{i\vec k\cdot\vec R_l}\big(e^{i\vec k\cdot\vec r}u^n_{\vec k}(\vec r)\big).
$$

- 自由電子：$\psi_{\vec k}=e^{i\vec k\cdot\vec r}$、$\vec k$ は真の運動量であり、平面波である；

- 周期場中の電子：$\psi^n_{\vec k}=e^{i\vec k\cdot\vec r}u^n_{\vec k}(\vec r)$、$\vec k$ は準運動量。平面波が格子の周期関数で変調されたもので、**Bloch 波**（Bloch wave）と呼ぶ。 結晶中を減衰せずに伝播し、もはやポテンシャルによって散乱されない。

### 4.1.3　Bloch 波のエネルギースペクトルの特徴

① **確定した $\vec k$** 一つに対して、無限個の離散的なエネルギー固有値 $E_n(\vec k)$ と対応する固有関数 $\psi^n_{\vec k}(\vec r)$ がある、$n=1,2,3,\dots$

$$
\Big[-\frac{\hbar^2}{2m}\nabla^2+V(\vec r)\Big]e^{i\vec k\cdot\vec r}u_{\vec k}(\vec r)=E(\vec k)\,e^{i\vec k\cdot\vec r}u_{\vec k}(\vec r).
$$

$e^{-i\vec k\cdot\vec r}$ を作用させると：

$$
\hat H_{\vec k}u_{\vec k}(\vec r)=E(\vec k)u_{\vec k}(\vec r),\qquad \hat H_{\vec k}\equiv e^{-i\vec k\cdot\vec r}\hat H e^{i\vec k\cdot\vec r}=\hat H+\frac{\hbar^2}{2m}k^2-\frac{i\hbar^2}{m}\vec k\cdot\nabla ,
$$

これは $\hat H$ にゲージ変換を施すことに相当する。すると $u_{\vec k}(\vec r)$（$\hat H_{\vec k}$ に対して）と $\psi_{\vec k}(\vec r)$（$\hat H$ に対して）の固有値は同じで、いずれも $E(\vec k)$ である。 $u_{\vec k}(\vec r)=u_{\vec k}(\vec r+\vec R_l)$ より、方程式 $\hat H_{\vec k}u_{\vec k}=E_{\vec k}u_{\vec k}$ は格子の単位胞一つの中で解けばよく、有限領域のエルミート固有値問題となる。 したがって無限個の離散的な固有値 $E_n(\vec k)$ と $u^n_{\vec k}(\vec r)$ があり、それに対応して無限個の $\psi^n_{\vec k}(\vec r)$ がある（$n=1,2,3,\dots$）。

② **確定した $n$** 一つに対して、$E_n(\vec k)$ は $\vec k$ の周期関数である：

$$
E_n(\vec k)=E_n(\vec k+\vec K_n),\qquad \psi^n_{\vec k}(\vec r)=\psi^n_{\vec k+\vec K_n}(\vec r),\qquad \vec K_n=\sum_i h_i\vec b_i .
$$

$$
\psi^n_{\vec k+\vec K_n}(\vec r)=e^{i(\vec k+\vec K_n)\cdot\vec r}u^n_{\vec k+\vec K_n}(\vec r)=e^{i\vec k\cdot\vec r}\big[e^{i\vec K_n\cdot\vec r}u^n_{\vec k+\vec K_n}(\vec r)\big]=e^{i\vec k\cdot\vec r}\,\bar u^n_{\vec k+\vec K_n}(\vec r),
$$

$\bar u^n_{\vec k+\vec K_n}(\vec r)\equiv e^{i\vec K_n\cdot\vec r}u^n_{\vec k+\vec K_n}(\vec r)$ はやはり格子の周期関数である（$\vec K_n\cdot\vec R_l=2\pi n$ だから）。$\psi^n_{\vec k+\vec K_n}(\vec r)$ をエネルギー固有値方程式に代入すると：

$$
\hat H\psi^n_{\vec k+\vec K_n}(\vec r)=\hat H e^{i\vec k\cdot\vec r}\bar u^n_{\vec k+\vec K_n}(\vec r)=E_n(\vec k+\vec K_n)\,e^{i\vec k\cdot\vec r}\bar u^n_{\vec k+\vec K_n}(\vec r).
$$

① と同様に $e^{-i\vec k\cdot\vec r}$ を作用させると $\hat H_{\vec k}\bar u^n_{\vec k+\vec K_n}(\vec r)=E_n(\vec k+\vec K_n)\bar u^n_{\vec k+\vec K_n}(\vec r)$ となり、 これは方程式 $\hat H_{\vec k}u^n_{\vec k}(\vec r)=E_n(\vec k)u^n_{\vec k}(\vec r)$ とまったく同じである。したがって

$$
\psi^n_{\vec k}(\vec r)=\psi^n_{\vec k+\vec K_n}(\vec r),\qquad E_n(\vec k)=E_n(\vec k+\vec K_n).
$$

よって $\vec k$ を逆格子の単位胞内に制限でき、$\vec k\in1\mathrm{BZ}$。このような $\vec k$ を**還元波数ベクトル**（reduced wave vector）と呼ぶ。

③ **スペクトルのバンド構造**。確定した $n$ に対して $E_n(\vec k)$ は $\vec k$ の周期関数なので、エネルギーには必ず上限・下限 $E_n^{\max}$、$E_n^{\min}$ がある。 同時に結晶は有限の大きさなので $\vec k$ は準連続的に分布し、準連続的な**エネルギーバンド**（energy band）を形成する。

![図 2](/posts/solid-state-physics-note-3/fig_2.png)

④ **スペクトルの対称性**。spin–orbit 相互作用を考えなければ、1BZ において結晶のエネルギースペクトルは結晶格子と同じ対称性をもつ

$$
\hat Q E(\vec k)=E(\vec k),\qquad \hat Q\ \text{は対称点群操作},\quad E(\vec k)\ \text{はエネルギースペクトル}.
$$

直観的には：$\hat Q$ 操作の後、結晶は完全にもとに戻る。 時間反転対称性があれば $E(\vec k)=E(-\vec k)$：$\hat H_{\vec k}u^n_{\vec k}(\vec r)=E_n(\vec k)u^n_{\vec k}(\vec r)$ の複素共役をとり、$\vec k\to-\vec k$ とすると

$$
\hat H_{\vec k}\,u^n_{-\vec k}(\vec r)=E_n(-\vec k)\,u^n_{-\vec k}(\vec r)\qquad(\text{}\hat H\text{ は不変！}),
$$

比べると同じ方程式である。

⑤ **等エネルギー面は BZ 境界面に垂直**。**等エネルギー面**（constant-energy surface）とは、$\vec k$ 空間でエネルギーが等しい $\vec k$ の値がなす曲面のことである。 BZ 境界面は $\vec K_n$ の垂直二等分面なので、**鏡映対称**である。

$a$、$b$ を通る等エネルギー面の法線は $\vec e_{na}\parallel\nabla_{\vec k}E(\vec k)|_a$、$\vec e_{nb}\parallel\nabla_{\vec k}E(\vec k)|_b$。 $\perp$ を $m$ に垂直な成分、$\parallel$ を平行な成分とする。

![図 3](/posts/solid-state-physics-note-3/fig_3.png)

*図中の表記：中垂面） = 垂直二等分面）*

$E(\vec k)=E(\vec k+\vec K_n)$ より $\nabla E|_{\vec k}=\nabla E|_{\vec k+\vec K_n}$ なので

$$
\begin{cases}\nabla_{\vec k}E(\vec k)_\perp|_a=\nabla_{\vec k}E(\vec k)_\perp|_b\\ \nabla_{\vec k}E(\vec k)_\parallel|_a=\nabla_{\vec k}E(\vec k)_\parallel|_b\end{cases}
$$

ところが $a$、$b$ は $m$ に関して対称なので、

$$
\begin{cases}\nabla_{\vec k}E(\vec k)_\perp|_a=-\nabla_{\vec k}E(\vec k)_\perp|_b\\ \nabla_{\vec k}E(\vec k)_\parallel|_a=\nabla_{\vec k}E(\vec k)_\parallel|_b\end{cases}
$$

でなければならない。両方を同時に満たすには $\nabla_{\vec k}E(\vec k)_\perp|_a=\nabla_{\vec k}E(\vec k)_\perp|_b=0$。

> **【等エネルギー面 $\perp$ BZ 境界】**
>
> 等エネルギー面の法線の、BZ 境界に垂直な方向の成分は 0、すなわち等エネルギー面は BZ 境界と直交する。

![図 4](/posts/solid-state-physics-note-3/fig_4.png)

*図中の表記：边界 = 境界*

**Bloch Thm** $\longrightarrow$ 周期構造中の波の伝播の（すべての）特徴：

- フォノンのスペクトル：有限個の分枝、**格子波**。$3nN$ 種類の格子波があり、振幅が異なり、それを重ね合わせる：$u_{lj\sigma}(\vec q,s)=A_{j\sigma}(\vec q,s)e^{i\vec q\cdot\vec R_l}$。 $\vec q\to\vec k$、$s\to n$ と対応させれば Bloch 波と同様である。$A_{j\sigma}$ は原子の上でのみ意味をもち、離散的な $(j,\sigma)\to$ 連続的な $\vec r$。

- 電子のスペクトル：無限個の分枝、**Bloch 波**。

> **【Summary：Bloch の定理とスペクトルの特徴】**
>
> $[\hat H,\hat T(\vec a_i)]=0$ $\Rightarrow$ 共通固有状態 $\psi^n_{\vec k}(\vec r)$、$\lambda(\vec a_i)=e^{i\vec k\cdot\vec a_i}$。 解：$\psi^n_{\vec k}(\vec r)=e^{i\vec k\cdot\vec r}u^n_{\vec k}(\vec r)$（振幅変調された平面波。$u^n_{\vec k}$ は $\vec a_i$ を周期とする関数）。スペクトルの特徴：
>
> 1.  $\vec k$ に無限個の離散的なエネルギー固有値 $E_n(\vec k)$ と固有関数 $\psi^n_{\vec k}(\vec r)$ が対応する；
>
> 2.  $E_n(\vec k)=E_n(\vec k+\vec K_n)$、$\psi^n_{\vec k}(\vec r)=\psi^n_{\vec k+\vec K_n}(\vec r)$；
>
> 3.  スペクトルはバンド構造をなし、各分枝に $E_n^{\max}$、$E_n^{\min}$ がある；
>
> 4.  スペクトルの対称性；
>
> 5.  等エネルギー面 $\perp$ BZ 境界面。

## 4.2　平面波法

\[スペクトルをどう厳密に解くか\]

Bloch Thm より $\psi_{\vec k}(\vec r)=u_{\vec k}(\vec r)e^{i\vec k\cdot\vec r}$、$\vec k\in1\mathrm{BZ}$ で、一電子の波は振幅変調された平面波である。 これまでは $u_{\vec k}(\vec r)$ が周期関数であることを残したままで、その性質を使い切っていない。 Fourier 展開すると（$u_{\vec k}(\vec r)$ は $\vec K_n$ の周期関数なので）：

$$
u_{\vec k}(\vec r)=u_{\vec k}(\vec r+\vec R_l)=\frac{1}{\sqrt{N\Omega}}\sum_{\vec K_n}a_{\vec k}(\vec K_n)e^{i\vec K_n\cdot\vec r},\qquad a_{\vec k}(\vec K_n)=\frac{1}{\sqrt{N\Omega}}\int u_{\vec k}(\vec r)e^{-i\vec K_n\cdot\vec r}d\vec r .
$$

波動関数は次のように書ける

$$
\psi_{\vec k}(\vec r)=\frac{1}{\sqrt{N\Omega}}\sum_{\vec K_n}a_{\vec k}(\vec K_n)e^{i(\vec k+\vec K_n)\cdot\vec r}.
$$

したがって

$$
\begin{aligned} a_{\vec k}(\vec K_n)&=\frac{1}{\sqrt{N\Omega}}\int u_{\vec k}(\vec r)e^{-i\vec K_n\cdot\vec r}d\vec r =\frac{1}{\sqrt{N\Omega}}\int\psi_{\vec k}(\vec r)e^{-i(\vec k+\vec K_n)\cdot\vec r}d\vec r\\ &=\frac{1}{\sqrt{N\Omega}}\int\psi_{\vec k+\vec K_n}(\vec r)e^{-i(\vec k+\vec K_n)\cdot\vec r}d\vec r =a(\vec k+\vec K_n), \end{aligned}
$$

（3 番目の等号で $\psi_{\vec k}=\psi_{\vec k+\vec K_n}$ を用いた）。これは $a_{\vec k}(\vec K_n)$ 自体が**引数 $(\vec k+\vec K_n)$ の関数**であり、$\vec k$ と $\vec K_n$ の和に依存すること（$\vec k\in1\mathrm{BZ}$）を示している。 よって $a$ は逆格子ベクトル $\vec k$ 空間の関数である。

![図 5](/posts/solid-state-physics-note-3/fig_5.png)

$\psi_{\vec k}(\vec r)$ を Dirac 記法で書くと

$$
\psi_{\vec k}(\vec r)=\frac{1}{\sqrt{N\Omega}}\sum_{\vec K_n}a(\vec k+\vec K_n)e^{i(\vec k+\vec K_n)\cdot\vec r},\qquad |\psi_{\vec k}\rangle=\sum_{\vec K_n}a(\vec k+\vec K_n)|\vec k+\vec K_n\rangle ,
$$

$|\vec k+\vec K_n\rangle$：運動量 $\vec k+\vec K_n$ の平面波 $\frac{1}{\sqrt{N\Omega}}e^{i(\vec k+\vec K_n)\cdot\vec r}$。 周期場中の一電子波動関数 $|\psi_{\vec k}\rangle$ は、一連の平面波の重み付きの重ね合わせであることがわかる。

![図 6](/posts/solid-state-physics-note-3/fig_6.png)

未定係数を求めるために（これまではポテンシャルの周期性だけから $|\psi_{\vec k}\rangle$ が振幅変調された平面波であることを得た。これはごく一般的な性質で、具体的なポテンシャルの方程式はまだ代入していない）、 方程式 $\hat H|\psi_{\vec k}\rangle=E|\psi_{\vec k}\rangle$、$\hat H=\hat T+\hat V$ に代入すると

$$
\sum_{\vec K_n}a(\vec k+\vec K_n)(\hat T+\hat V-E)|\vec k+\vec K_n\rangle=0 .
$$

ここで $\hat T=-\frac{\hbar^2}{2m}\nabla^2$。$\hat V=V(\vec r)$ も周期的なので同じく展開し、その property を最大限に活用する：

$$
V(\vec r)=\sum_{\vec K_n}\tilde V(\vec K_n)e^{i\vec K_n\cdot\vec r}=\bar V+\sum_{\vec K_n\neq0}\tilde V(\vec K_n)e^{i\vec K_n\cdot\vec r}=\bar V+\Delta V\qquad(\text{通常 }\bar V=0\text{ とおく}),
$$

$\tilde V(\vec K_n)$ は Fourier transform：$\tilde V(\vec K_n)=\dfrac{1}{N\Omega}\displaystyle\int V(\vec r)e^{-i\vec K_n\cdot\vec r}d\vec r$。

$\langle\vec k+\vec K_{n'}|\vec k+\vec K_n\rangle=\delta_{\vec K_{n'},\vec K_n}$、$\hat T|\vec k+\vec K_n\rangle=\dfrac{\hbar^2}{2m}(\vec k+\vec K_n)^2|\vec k+\vec K_n\rangle$ より

$$
\Big\langle\vec k+\vec K_{n'}\Big|\sum_{\vec K_n}a(\vec k+\vec K_n)(\hat T+\hat V-E)\Big|\vec k+\vec K_n\Big\rangle=0 \tag*{$(*)$}
$$

$$
=\sum_{\vec K_{n'}}\Big\{\Big[\frac{\hbar^2}{2m}(\vec k+\vec K_n)^2-E(\vec k)\Big]\delta_{\vec K_n,\vec K_{n'}}+\langle\vec k+\vec K_n|\hat V|\vec k+\vec K_{n'}\rangle\Big\}a(\vec k+\vec K_{n'})=0 .
$$

行列要素

$$
\begin{aligned} \langle\vec k+\vec K_n|\hat V|\vec k+\vec K_{n'}\rangle&=\frac{1}{N\Omega}\int e^{-i(\vec k+\vec K_n)\cdot\vec r}V(\vec r)e^{i(\vec k+\vec K_{n'})\cdot\vec r}d\vec r\\ &=\frac{1}{N\Omega}\int V(\vec r)e^{-i(\vec K_n-\vec K_{n'})\cdot\vec r}d\vec r=\tilde V(\vec K_n-\vec K_{n'}),\qquad \vec K_n\neq\vec K_{n'} . \end{aligned}
$$

方程式は

$$
\Big[\frac{\hbar^2}{2m}(\vec k+\vec K_n)^2-E(\vec k)\Big]a(\vec k+\vec K_n)+\sum_{\vec K_{n'}\neq\vec K_n}\tilde V(\vec K_n-\vec K_{n'})\,a(\vec k+\vec K_{n'})=0 .
$$

![図 7](/posts/solid-state-physics-note-3/fig_7.png)

*図中の表記：第 = 第、行：对 = 行目：…について、求和 = 和をとる*

この方程式で $a$ が非自明な解をもつには係数行列式がゼロでなければならず、そこから $E(\vec k)$ の方程式（エネルギーバンド）が得られる：

> **【平面波法の永年方程式】**
> 
> $$\det\Big|\Big[\frac{\hbar^2}{2m}(\vec k+\vec K_n)^2-E(\vec k)\Big]\delta_{\vec K_{n'},\vec K_n}+\tilde V(\vec K_n-\vec K_{n'})\Big|=0,\qquad (\vec K_n,\vec K_{n'})\ \text{要素}.$$
>

$\vec K_n$ と $\vec K_{n'}$ はすべての逆格子ベクトルにわたるので、$\infty\times\infty$ 次の行列式となる： 対角要素 $\frac{\hbar^2}{2m}(\vec k+\vec K_n)^2-E(\vec k)$；非対角要素 $\tilde V(\vec K_n-\vec K_{n'})=\langle\vec k+\vec K_n|\hat V|\vec k+\vec K_{n'}\rangle$ （$\vec K_n=\vec K_{n'}$ のとき $\bar V=0$ なので）。

**実際の計算**：有限次の行列式だけをとる。例えば $|\vec k+\vec K_1\rangle,|\vec k+\vec K_2\rangle,\dots,|\vec k+\vec K_{100}\rangle$ とすると 100 個の平面波の重ね合わせで 100 次の行列式となり、 $E(\vec k)$ の 100 次の代数方程式が得られ、原理的には 100 個のエネルギー固有値 $E_n(\vec k)$、$n=1,2,\dots,100$ が解ける。 $\vec k$ は 1BZ 内に制限されるので、波数ベクトルを 1BZ のいくつかの対称軸に沿って変化させれば、それらの対称軸に沿ったスペクトル $E(\vec k)$ が得られる。

**例 1** 3D 単純立方格子　 1BZ は $(\frac{2\pi}{a})^3$ の立方体。1BZ の中心が $\Gamma$、面心が $X$、$\Delta$ は $\Gamma$–$X$ を結ぶ線。$E(\vec k)$ が $\vec k$ 空間において $\Delta$ に沿ってどう変化するかを解くことができる。

![図 8](/posts/solid-state-physics-note-3/fig_8.png)

**Note**：$\tilde V(\vec K_n)$ は周期 $\frac{2\pi}{|\vec K_n|}$ の波動成分の割合を表す。$\vec K_n$ が小さいほど長波長に近い（局所的な特徴をよりよく補正できるので、割合はより大きいはず？）。 $\vec K_n$ を無限個とれば、無限本のスペクトルが解ける。

![図 9](/posts/solid-state-physics-note-3/fig_9.png)

## 4.3　ほとんど自由な電子の近似

4.2 の平面波法

$$
\det\big|\big(T_{\vec k+\vec K_n}-E(\vec k)\big)\delta_{n,n'}+\tilde V(\vec K_n-\vec K_{n'})\big|=0
$$

はスペクトルを厳密に解く方法である。しかしこれは $n$ 次の determinant を解く必要があり、収束性もあまりよくないので、実際には近似法がよく用いられる： $\bar V+\Delta V$ の中の $\Delta V$ を摂動とみなすと、**ほとんど自由な電子の近似**（nearly-free-electron approximation）が得られる。

### 4.3.1　0 次近似

$\Delta V=0$（$\bar V=0$）とすると、電子は完全に自由である：

$$
\begin{cases}\psi_{\vec k}(\vec r)=\dfrac{1}{\sqrt{N\Omega}}\displaystyle\sum_{\vec K_n}a(\vec k+\vec K_n)e^{i(\vec k+\vec K_n)\cdot\vec r}\\ E(\vec k)\end{cases} \ \longrightarrow\ \begin{cases}\psi^0_{\vec k}(\vec r)=\dfrac{1}{\sqrt{N\Omega}}e^{i\vec k\cdot\vec r}\quad(\text{}\ \vec K_n=0\ \text{の成分のみ})\\[4pt] E^0(\vec k)=\dfrac{\hbar^2}{2m}k^2\end{cases}
$$

無限格子：波数ベクトル $\vec k$ は連続的な値をとれる。有限格子（正六面体、一辺 $N_i\vec a_i$）：Born–Karman 境界条件を用いると $\psi^0_{\vec k}(\vec r)=\psi^0_{\vec k}(\vec r+N_i\vec a_i)$ となり、

$$
N_i\vec k\cdot\vec a_i=2\pi h_i,\quad h_i\ \text{は整数},\qquad \vec k=\sum_i\frac{h_i}{N_i}\vec b_i .
$$

$\vec k$ は離散的な値しかとれず、$\vec k$ 空間に準連続的に分布し、その密度は $\frac{N\Omega}{(2\pi)^3}$。波動関数は正規直交関係を満たす

$$
\int\psi^{0*}_{\vec k'}(\vec r)\psi^0_{\vec k}(\vec r)\,d\vec r=\delta_{\vec k',\vec k},\qquad \sum_{\vec k}\psi^{0*}_{\vec k}(\vec r')\psi^0_{\vec k}(\vec r)=\delta(\vec r-\vec r').
$$

### 4.3.2　非縮退摂動

$$
\psi_{\vec k}(\vec r)=\frac{1}{\sqrt{N\Omega}}a(\vec k)e^{i\vec k\cdot\vec r}+\frac{1}{\sqrt{N\Omega}}\sum_{\vec K_n\neq0}a(\vec k+\vec K_n)e^{i(\vec k+\vec K_n)\cdot\vec r}.
$$

$\Delta V$ を小さい量とすると $a(\vec k)\approx1$ で、$a(\vec k+\vec K_n)$ はいずれも小さい量、$\tilde V(\vec K_n-\vec K_{n'})$ もいずれも小さい量である。 未定係数 $a(\vec k+\vec K_n)$ を決める方程式では 1 次の微小量だけを残し、$E^0(\vec k)$ で $E(\vec k)$ を置き換える（$\Delta E(\vec k)$ は 2 次の微小量だから）：

$$
\Big[\frac{\hbar^2}{2m}(\vec k+\vec K_n)^2-E(\vec k)\Big]a(\vec k+\vec K_n)+\sum_{\vec K_{n'}\neq\vec K_n}\tilde V(\vec K_n-\vec K_{n'})\,a(\vec k+\vec K_{n'})=0 ,
$$

和の中で 2 次の微小量にならないのは $\vec K_{n'}=0$ の場合だけなので

$$
\Big(\frac{\hbar^2}{2m}(\vec k+\vec K_n)^2-\frac{\hbar^2}{2m}k^2\Big)a(\vec k+\vec K_n)+\tilde V(\vec K_n)=0, \qquad a(\vec k+\vec K_n)=\frac{\tilde V(\vec K_n)}{\frac{\hbar^2}{2m}\big[k^2-(\vec k+\vec K_n)^2\big]} .
$$

よって 1 次近似の波動関数が得られる

$$
\psi_{\vec k}(\vec r)=\frac{1}{\sqrt{N\Omega}}e^{i\vec k\cdot\vec r}+\frac{1}{\sqrt{N\Omega}}\sum_{\vec K_n\neq0}\frac{\tilde V(\vec K_n)}{\frac{\hbar^2}{2m}\big[k^2-(\vec k+\vec K_n)^2\big]}e^{i(\vec k+\vec K_n)\cdot\vec r} =\frac{1}{\sqrt{N\Omega}}e^{i\vec k\cdot\vec r}u_{\vec k}(\vec r),
$$

$$
u_{\vec k}(\vec r)=1+\sum_{\vec K_n\neq0}\frac{\tilde V(\vec K_n)}{\frac{\hbar^2}{2m}\big[k^2-(\vec k+\vec K_n)^2\big]}e^{i\vec K_n\cdot\vec r}\qquad(\text{1 次近似での変調振幅}),
$$

これは $u_{\vec k}(\vec r)=u_{\vec k}(\vec r+\vec R_l)$ を満たす。

厳密な方程式 $\big[\frac{\hbar^2}{2m}(\vec k+\vec K_n)^2-E(\vec k)\big]a(\vec k+\vec K_n)+\sum_{\vec K_{n'}\neq\vec K_n}\tilde V(\vec K_n-\vec K_{n'})a(\vec k+\vec K_{n'})=0$（任意の $\vec K_n$ について成立） において $\vec K_n=0$ とし、$a(\vec k+\vec K_{n'})$ の 1 次近似を代入すると（$\Delta E=E(\vec k)-E^0(\vec k)$）：

$$
-\Delta E\cdot a(\vec k)+\sum_{\vec K_{n'}\neq0}\tilde V(-\vec K_{n'})\frac{\tilde V(\vec K_{n'})}{\frac{\hbar^2}{2m}\big[k^2-(\vec k+\vec K_{n'})^2\big]}=0 ,
$$

したがって

> **【ほとんど自由な電子：2 次のエネルギー補正】**
> 
> $$E(\vec k)=\frac{\hbar^2}{2m}k^2+\sum_{\vec K_n\neq0}\frac{|\tilde V(\vec K_n)|^2}{\frac{\hbar^2}{2m}\big[k^2-(\vec k+\vec K_n)^2\big]} .$$
>

周期ポテンシャルの摂動を考えると、電子の波動関数（波数ベクトル $\vec k$）$=$ 0 次の平面波 $+$ 散乱波。

散乱波の割合 $\longrightarrow$ は、0 次の状態とのエネルギー差および $\tilde V(\vec K_n)$ で決まる：

$$
a(\vec k+\vec K_n)=\frac{\tilde V(\vec K_n)}{\frac{\hbar^2}{2m}\big[k^2-(\vec k+\vec K_n)^2\big]},
$$

$E(\vec k)$ の 2 次補正は入れない。1 次補正だけを考えているからである。さらに

$$
\tilde V(\vec K_n)=\langle\vec k+\vec K_n|V|\vec k\rangle=\frac{1}{N\Omega}\int V(\vec r)e^{-i\vec K_n\cdot\vec r}d\vec r ,
$$

すなわち $|\vec k\rangle$ と $|\vec k+\vec K_n\rangle$ の間の**散乱行列要素**（scattering matrix element）である（$V$ を散乱ポテンシャルとする）。 散乱ポテンシャルが周期ポテンシャルなので $\langle\vec k'|V|\vec k\rangle=\langle\vec k'|V|\vec k\rangle\,\delta_{\vec k'-\vec k,\vec K_n}$ となり、厳密な**選択則**がある。

一方、上の波動関数とスペクトルは $\frac{\hbar^2}{2m}\big|k^2-(\vec k+\vec K_n)^2\big|\gg|\tilde V(\vec K_n)|$ の場合にしか使えない。そうでなければ $a(\vec k+\vec K_n)\sim1$ となり、適用できない。

### 4.3.3　縮退摂動

$E^0(\vec k)=\frac{k^2}{2m}$ のレベルで $k^2-(\vec k+\vec K_n)^2=0$ ならば、このとき $|\vec k\rangle$ と $|\vec k+\vec K_n\rangle$ は**エネルギー準位が縮退**しており、 小さな摂動でも二つの状態の間に非常に強い結合が生じる。よって散乱波のうち $|\vec k+\vec K_n\rangle$ だけが顕著で、残りは無視できる：

$$
{}|\psi_{\vec k}\rangle=a(\vec k)|\vec k\rangle+a(\vec k+\vec K_n)|\vec k+\vec K_n\rangle .
$$

したがって平面波法で未定係数を決める方程式

$$
\Big[\frac{\hbar^2}{2m}(\vec k+\vec K_n)^2-E(\vec k)\Big]a(\vec k+\vec K_n)+\sum_{\vec K_{n'}\neq\vec K_n}\tilde V(\vec K_n-\vec K_{n'})a(\vec k+\vec K_{n'})=0
$$

のうち 2 つの方程式だけを残す（$|\vec k\rangle$ と $|\vec k+\vec K_n\rangle$ を含まない残りの式は、ゼロに等しいという形で自明に成り立つ）：

$$
\begin{cases} \Big[\dfrac{\hbar^2}{2m}k^2-E(\vec k)\Big]a(\vec k)+\tilde V(-\vec K_n)a(\vec k+\vec K_n)=0 & (\vec K_n\to0,\ \vec K_{n'}=\vec K_n)\\[8pt] \Big[\dfrac{\hbar^2}{2m}(\vec k+\vec K_n)^2-E(\vec k)\Big]a(\vec k+\vec K_n)+\tilde V(\vec K_n)a(\vec k)=0 & (\vec K_{n'}=0) \end{cases}
$$

対応して、エネルギー固有値を決める determinant は 2 次の determinant になる：

$$
\begin{vmatrix}\frac{\hbar^2}{2m}k^2-E(\vec k) & \tilde V(-\vec K_n)\\ \tilde V(\vec K_n) & \frac{\hbar^2}{2m}(\vec k+\vec K_n)^2-E(\vec k)\end{vmatrix}=0 .
$$

エネルギー固有値の解は

$$
E_\pm(\vec k)=\frac12\Big\{\frac{\hbar^2}{2m}\big[k^2+(\vec k+\vec K_n)^2\big]\pm\sqrt{\frac{\hbar^4}{4m^2}\big[k^2-(\vec k+\vec K_n)^2\big]^2+4|\tilde V(\vec K_n)|^2}\Big\}.
$$

$E^0(\vec k)=\frac{\hbar^2k^2}{2m}=E^0(\vec k+\vec K_n)=\frac{\hbar^2(\vec k+\vec K_n)^2}{2m}$、$\tilde V^*(\vec K_n)=\tilde V(-\vec K_n)$ より：

> **【縮退点でのエネルギー準位の分裂】**
> 
> $$E_\pm(\vec k)=\frac{\hbar^2k^2}{2m}\pm|\tilde V(\vec K_n)| .$$
>

こうしてエネルギーの縮退は解ける（実際にはもともと縮退はなく、0 次の扱いが degeneracy を生じさせていたのである）。

### 4.3.4　BZ、エネルギーギャップ、エネルギーバンド、禁制帯

4.3.3 の $k^2=(\vec k+\vec K_n)^2$ の 0 次の縮退現象のため、摂動計算が発散する：

$$
k^2=(\vec k+\vec K_n)^2\ \iff\ \vec K_n\cdot\Big(\vec k+\frac12\vec K_n\Big)=0 .
$$

上の条件を満たす $\vec k$ は $\vec K_n$ の**垂直二等分面**をなす。すなわち 0 次の縮退は BZ 境界面で起こる。

- 1BZ、2BZ、…… は互いを包み込むが交わらず、体積はいずれも $\Omega^*$；

- 1BZ は逆格子の W–S 単位胞である。

![図 10](/posts/solid-state-physics-note-3/fig_10.png)

**例 2** 一次元格子　

![図 11](/posts/solid-state-physics-note-3/fig_11.png)

**例 3** 二次元正方格子　（単位 $\pi/a$）

![図 12](/posts/solid-state-physics-note-3/fig_12.png)

**例 4** 3D 結晶系の 1BZ　 実格子 $\to$ 1BZ の形：sc $\to$ sc、fcc $\to$ bcc、bcc $\to$ fcc。

ほとんど自由な電子の近似によれば、$\vec k$ が BZ 境界面上にくると電子のエネルギーが不連続に跳び、幅 $E_g=2|\tilde V(\vec K_n)|$ の**エネルギーギャップ**（energy gap）ができる （これはすべての $\vec k$ を考えた結果であり、$\vec k$ も連続的には分布できない） $\longrightarrow$ **各 BZ 内で $\vec k$ 状態のエネルギーは準連続的に分布し、エネルギーバンドを形成する**。各バンドが許す状態数は

$$
\underbrace{2}_{\text{電子スピン}}\times\frac{N\Omega}{(2\pi)^3}\times\Omega^*=2N .
$$

バンドとバンドの間には Schrödinger Eq. の固有解がない：**禁制帯**（forbidden band） $\to$ エネルギーギャップ。

**例 5** 一次元のほとんど自由な電子の近似のスペクトル　 方向が 1 つしかないので、バンドとバンドギャップは一対一に対応する。

![図 13](/posts/solid-state-physics-note-3/fig_13.png)

**例 6** 2D、3D　 異なる方向 $\vec k$ のバンドが重なりうるので、バンドとバンドギャップは一対一に対応するとは限らない。

![図 14](/posts/solid-state-physics-note-3/fig_14.png)

*図中の表記：顶 = 頂、底 = 底*

境界面の $M$ 点、$k_M$ 方向での第 1 バンドの頂 $E^1_{\text{頂}}(k_M)=\frac{\hbar^2k_M^2}{2m}-|V_1|$。 $k_x$ 方向に沿った第 1 バンドの頂と第 2 バンドの底は

$$
E^1_{\text{頂}}(k_x)=\frac{\hbar^2k_x^2}{2m}-|V_1|,\qquad E^2_{\text{底}}(k_x)=\frac{\hbar^2k_x^2}{2m}+|V_1| .
$$

$E^1_{\text{頂}}(k_M)>E^2_{\text{底}}(k_x)$ ならば重なりがある、すなわち $\frac{\hbar^2}{2m}(k_M^2-k_x^2)>2|V_1|$。

### 4.3.5　エネルギーギャップの起源

ここではエネルギーギャップが生じる原因を議論する。ほとんど自由な電子の近似 $\longrightarrow$ ギャップは BZ 境界面で生じる：$\vec k$ が BZ 境界面上にあるとき、それと逆格子ベクトル一つだけ異なる $\vec k'=\vec k+\vec K_n$ とエネルギーが等しい、すなわち

$$
\begin{cases}\vec k'-\vec k=\vec K_n\\ k'^2=k^2\end{cases}\qquad\text{（Bragg 反射条件）},\qquad E(\vec k)=E(\vec k+\vec K_n).
$$

確定した $n$ に対して $E_n(\vec k)$ は $\vec k$ の周期関数である：$E_n(\vec k)=E_n(\vec k+\vec K_n)$、$\psi^n_{\vec k}(\vec r)=\psi^n_{\vec k+\vec K_n}(\vec r)$、$\vec K_n=\sum_ih_i\vec b_i$。 そして $E(\vec k)\approx\frac{\hbar^2k^2}{2m}$ は BZ の異なる領域に異なる $n$ を割り当てている。

簡単のため 1D の場合を考える：$k=-\frac{\pi}{a}$、$k'=\frac{\pi}{a}$ なので、波動関数は $e^{-i\frac{\pi}{a}x}$ と $e^{i\frac{\pi}{a}x}$ の線形結合

$$
\psi=a\psi^0_k+b\psi^0_{k'} .
$$

係数 $a,b$ は縮退摂動の部分の方程式から得られる（エネルギーが同じで結合が強く、主要なモードとなるため）：

$$
\begin{cases}(E^0_k-E)a+V_{-1}b=0\\ V_1a+(E^0_{k'}-E)b=0\end{cases} \qquad\text{行列式がゼロ}\ \longrightarrow\ E_\pm=E^0_k\pm|V_1| .
$$

方程式に代入すると

$$
\begin{aligned} E_+:&\quad -|V_1|a+V_{-1}b=0\ \to\ \Big(\frac ab\Big)_+=\frac{V_{-1}}{|V_1|},\qquad E_+\ \text{に対応する状態}\ a_+\psi^0_k+b_+\psi^0_{k'};\\ E_-:&\quad |V_1|a+V_{-1}b=0\ \to\ \Big(\frac ab\Big)_-=-\frac{V_{-1}}{|V_1|},\qquad E_-\ \text{に対応する状態}\ a_-\psi^0_k+b_-\psi^0_{k'} . \end{aligned}
$$

$V_1$ を実数とし、$V_1<0$（逆符号の電荷のポテンシャルエネルギー）とすると $(\frac ab)_\pm=\mp1$。するとこれらの $k$ の値に対応して、波動関数は $e^{i\frac{\pi}{a}x}$ と $e^{-i\frac{\pi}{a}x}$ の進行波を重ね合わせた定在波になる

$$
\psi_+=a\big[e^{-i\pi x/a}-e^{i\pi x/a}\big]=\sqrt{\tfrac2L}\,i\sin\frac{\pi x}{a},\qquad \psi_-=\sqrt{\tfrac2L}\cos\frac{\pi x}{a},\qquad L\ \text{は結晶鎖の長さ}.
$$

$k\to$ が BZ 境界にあるとき、この二種類の**定在波モード**ができ、それぞれ

$$
\rho_+=|\psi_+|^2=\frac2L\sin^2\frac{\pi x}{a},\qquad \rho_-=\frac2L\cos^2\frac{\pi x}{a}.
$$

に対応する。$\psi_+$ は電子をイオン芯の間の隙間（ポテンシャルエネルギーが高い）に集めようとし、$\psi_-$ は電子をイオン芯の周り（ポテンシャルエネルギーが低い）に集めようとする。これが $2|V_1|$ のギャップの起源である。

一次元鎖のポテンシャルエネルギーを $V(x)=2V_1\cos\frac{2\pi x}{a}=V_1\big(e^{\frac{2\pi ix}{a}}+e^{-\frac{2\pi ix}{a}}\big)$ とすると、その Fourier 係数は $V_1$ である （$V(x)$ 他の Fourier 成分とは直交するので考えなくてよい）。

$$
\Delta E=\int_0^LV(x)(\rho_+-\rho_-)\,dx=-2V_1=2|V_1| .
$$

> **【エネルギーギャップの起源】**
>
> 結晶中の電子波の Bragg 反射（とそれによる定在波の形成）こそが、エネルギーギャップができる原因である。

では電子の波数ベクトルが BZ 境界面にくれば必ずギャップが生じるのか？それは周期ポテンシャルの成分 $V_1$ が 0 かどうかにもよる：$\Delta E=2|V_1|=0$ ならギャップはない。

一般に周期ポテンシャル $V(\vec r)=\sum_l\sum_iU(\vec r-\vec R_l-\vec r_i)$、$\vec R_l$：格子点、$\vec r_i$：第 $i$ 番目の原子。 Fourier 変換： $\vec\xi=\vec r-\vec R_l-\vec r_i$ とおくと

$$
\begin{aligned} \tilde V(\vec K_n)&=\frac{1}{N\Omega}\sum_l\sum_ie^{-i\vec K_n\cdot\vec R_l}e^{-i\vec K_n\cdot\vec r_i}\int U(\vec\xi)e^{-i\vec K_n\cdot\vec\xi}d\vec\xi\\ &=\sum_ie^{-i\vec K_n\cdot\vec r_i}\,\frac{1}{\Omega}\int U(\vec\xi)e^{-i\vec K_n\cdot\vec\xi}d\vec\xi=F(\vec K_n), \end{aligned}
$$

すなわち結晶の**幾何学的構造因子**（geometric structure factor）である。

- Chap. 1 では：散乱ポテンシャル $V\propto$ 電子密度 $\rho$；

- Chap. 4 では：散乱ポテンシャルは $e^-$ とイオン芯との相互作用。

$F(\vec K_n)=0$ のときは、BZ 境界面上で Bragg 反射条件を満たしていても、ギャップは生じない。

### 4.3.6　還元波数ベクトル $\bar{\vec k}$ と自由電子の波数ベクトル $\vec k$

ほとんど自由な電子の近似は自由電子を 0 次近似とし、自由電子の波数ベクトル $\vec k$ で周期ポテンシャル中の一電子状態をラベルする $\to$ $\hbar\vec k$ は $\hat{\vec p}$ の固有値であり、$\vec k$ が量子数である。 波動関数は依然として振幅変調された平面波 $\begin{cases}\psi_{\vec k}(\vec r)=e^{i\vec k\cdot\vec r}u_{\vec k}(\vec r)\\ u_{\vec k}(\vec r+\vec R_l)=u_{\vec k}(\vec r)\end{cases}$ であるが、 波動関数とスペクトルは逆空間の周期関数ではなく、異なるバンドに属する状態は異なる BZ の中に分布する。

![図 15](/posts/solid-state-physics-note-3/fig_15.png)

*図中の表記：不同能带 = 異なるバンド*

周期ポテンシャルは摂動にすぎないので、$E(\vec k)$ と $\frac{\hbar^2k^2}{2m}$ のずれは小さいはずである。

しかし厳密には、周期ポテンシャル中の一電子状態は還元波数ベクトル $\bar{\vec k}$ で表すべきであり、$\bar{\vec k}$ は 1BZ に制限される。1BZ の外にある任意の $\vec k$ は $\vec k=\bar{\vec k}+\vec K_n$ と書けるので、 波動関数は形式的に次のように書ける

$$
\psi_{\vec k}(\vec r)=e^{i\bar{\vec k}\cdot\vec r}\big[e^{i\vec K_n\cdot\vec r}u_{\bar{\vec k}+\vec K_n}(\vec r)\big]=e^{i\bar{\vec k}\cdot\vec r}\,\overline{u_{\bar{\vec k}}}(\vec r).
$$

$\overline{u_{\bar{\vec k}}}(\vec r)=e^{i\vec K_n\cdot\vec r}u_{\bar{\vec k}+\vec K_n}(\vec r)$ がやはり格子の周期関数であることはすでに示した。しかしほとんど自由な電子の近似では、$\vec k$ と $\bar{\vec k}$ は同じではない。 Bloch の定理により、ほとんど自由な電子の近似でのスペクトルを 1BZ の外から $\vec K_n$ だけ平行移動して 1BZ に入れるとき、どの BZ から移ってきたかを区別するため、新しい量子数 $n$（バンド番号）を導入する。 すると、もとの波動関数は次のように書ける

$$
\psi_{\vec k}(\vec r)=\psi_{\bar{\vec k}+\vec K_n}(\vec r)=e^{i\bar{\vec k}\cdot\vec r}u^n_{\bar{\vec k}}(\vec r)=\psi^n_{\bar{\vec k}}(\vec r),\qquad u^n_{\bar{\vec k}}(\vec r)=e^{i\vec K_n\cdot\vec r}u_{\bar{\vec k}+\vec K_n}.
$$

### 4.3.7　バンドのゾーン形式

**一次元の場合** $\longrightarrow$

![図 16](/posts/solid-state-physics-note-3/fig_16.png)

*図中の表記：扩展能区图式 = 拡張ゾーン形式、简约能区图式 = 還元ゾーン形式、周期的能区图式 = 周期ゾーン形式*

**二次元・三次元の場合** $\longrightarrow$ 等エネルギー面 / 線を描く。

**Summary.** ここまでで、周期ポテンシャル中の一電子の運動法則を議論した。ここでの導出は **X 線回折の動力学理論**（dynamical theory of X-ray diffraction）にも同様に適用できる： 周期構造中ではやはり Bloch 波 $\sum C_{\vec K_n}|\vec k+\vec K_n\rangle$ となる。Bragg 条件を満たすとき、$\vec k$ は BZ 境界にあり（$|\vec k|=|\vec k+\vec K_n|$）、結合を考える必要があるので、2 つの波の混合波ができる。 Maxwell Eq. から光子エネルギーの 2 次方程式が得られる $\to$ X 線の速度分散。

![図 17](/posts/solid-state-physics-note-3/fig_17.png)

*図中の表記：劈裂 = 分裂、空间 = 空間*

## 4.4　強束縛近似

自由電子の弱い束縛とは逆に、各電子がイオン芯の周りにほぼ束縛されていて、各電子は近似的に孤立していると仮定する $\longrightarrow$ この孤立電子の固有状態で厳密解を展開する。

### 4.4.1　Wannier Function

$\psi^n_{\vec k}(\vec r)=\psi^n_{\vec k+\vec K_n}(\vec r)$ なので、格子ベクトルで展開できる：

$$
\psi^n_{\vec k}(\vec r)=\frac{1}{\sqrt N}\sum_{\vec R_l}a_n(\vec R_l,\vec r)\,e^{i\vec k\cdot\vec R_l},
$$

係数 $a_n(\vec R_l,\vec r)$（$\vec R_l$ の係数）を **Wannier 関数**（Wannier function）と呼ぶ：

$$
a_n(\vec R_l,\vec r)=\frac{1}{\sqrt N}\sum_{\vec k}e^{-i\vec k\cdot\vec R_l}\psi^n_{\vec k}(\vec r)\quad(\vec k\in1\mathrm{BZ}) =\frac{1}{\sqrt N}\sum_{\vec k}e^{i\vec k\cdot(\vec r-\vec R_l)}u^n_{\vec k}(\vec r-\vec R_l),
$$

（$\psi^n_{\vec k}(\vec r)=e^{i\vec k\cdot\vec r}u^n_{\vec k}(\vec r)=e^{i\vec k\cdot\vec r}u^n_{\vec k}(\vec r-\vec R_l)$ を用いた）。これから $a_n(\vec R_l,\vec r)$ は引数 $\vec r-\vec R_l$ だけに依存することがわかるので、$a_n(\vec r-\vec R_l)$ と書く。

① **Wannier 関数の直交性**

$$
\begin{aligned} \int a_n^*(\vec r-\vec R_l)a_{n'}(\vec r-\vec R_{l'})\,d\vec r &=\frac1N\sum_{\vec k}\sum_{\vec k'}e^{i(\vec k\cdot\vec R_l-\vec k'\cdot\vec R_{l'})}\int\psi^{n*}_{\vec k}(\vec r)\psi^{n'}_{\vec k'}(\vec r)\,d\vec r\\ &=\frac1N\sum_{\vec k}\sum_{\vec k'}e^{i(\vec k\cdot\vec R_l-\vec k'\cdot\vec R_{l'})}\delta_{n,n'}\delta_{\vec k,\vec k'}\\ &=\frac1N\sum_{\vec k}e^{i\vec k\cdot(\vec R_l-\vec R_{l'})}\delta_{n,n'}=\delta_{\vec R_l,\vec R_{l'}}\delta_{n,n'} . \end{aligned}
$$

② **Wannier 関数の完全性**

$$
\begin{aligned} \sum_n\sum_{\vec R_l}a_n^*(\vec r-\vec R_l)a_n(\vec r\,{}'-\vec R_l) &=\frac1N\sum_{\vec k}\sum_{\vec k'}\sum_{\vec R_l}e^{i(\vec k-\vec k')\cdot\vec R_l}\sum_n\psi^{n*}_{\vec k}(\vec r)\psi^n_{\vec k'}(\vec r\,{}')\\ &=\sum_{\vec k}\sum_{\vec k'}\delta_{\vec k,\vec k'}\sum_n\psi^{n*}_{\vec k}(\vec r)\psi^n_{\vec k'}(\vec r\,{}')\\ &=\sum_{\vec k}\sum_n\psi^{n*}_{\vec k}(\vec r)\psi^n_{\vec k}(\vec r\,{}')=\delta(\vec r-\vec r\,{}') . \end{aligned}
$$

Wannier function の直交性と完全性を使うと：

> **【Bloch 波と Wannier 関数】**
>
> Wannier 関数を Bloch 波の重ね合わせで表すことも、Bloch 波を Wannier 関数の重ね合わせで表すこともでき、しかもこれらは一対一に対応している：
> 
> $$a_n(\vec r-\vec R_l)=\frac{1}{\sqrt N}\sum_{\vec k}e^{-i\vec k\cdot\vec R_l}\psi^n_{\vec k}(\vec r),\qquad \psi^n_{\vec k}(\vec r)=\frac{1}{\sqrt N}\sum_{\vec R_l}a_n(\vec r-\vec R_l)e^{i\vec k\cdot\vec R_l}.$$
>

### 4.4.2　強束縛近似

Bloch 関数を Wannier 関数で展開できることは厳密に示された。Q：Wannier 基底をどう選ぶか？

結晶中のイオンによる $e^-$ の束縛が強いとき、$a_n(\vec r-\vec R_l)\to\varphi_n(\vec r-\vec R_l)$（孤立電子の波動関数）であり、次を満たす

$$
\Big[-\frac{\hbar^2}{2m}\nabla^2+U(\vec r-\vec R_l)\Big]\varphi_n(\vec r-\vec R_l)=E_n\varphi_n(\vec r-\vec R_l)\qquad(U:\ \text{孤立原子ポテンシャル}),
$$

$n$ $\to$ は異なる軌道に相当する。そこで次のように展開する

$$
\psi^n_{\vec k}(\vec r)=\frac{1}{\sqrt N}\sum_{\vec R_l}e^{i\vec k\cdot\vec R_l}\varphi_n(\vec r-\vec R_l)
$$

（各 $\vec R_l$ に局在した一電子波があり、それに一定の位相変化がついているようなもの）、

$$
\psi^n_{\vec k}(\vec r)=\frac{1}{\sqrt N}e^{i\vec k\cdot\vec r}\Big[\sum_{\vec R_l}e^{-i\vec k\cdot(\vec r-\vec R_l)}\varphi_n(\vec r-\vec R_l)\Big]=\frac{1}{\sqrt N}e^{i\vec k\cdot\vec r}u^n_{\vec k}(\vec r).
$$

これには各孤立原子の波動関数が直交している必要がある $\to$ 重なりが少ないので、このように扱ってよい。方程式に代入すると

$$
\sum_{\vec R_{l'}}\Big[-\frac{\hbar^2}{2m}\nabla^2+V(\vec r)-E(\vec k)\Big]\frac{1}{\sqrt N}e^{i\vec k\cdot\vec R_{l'}}\varphi_n(\vec r-\vec R_{l'})=0,\qquad V(\vec r)=\text{周期ポテンシャル}\ \sum_{\vec R_l}U(\vec r-\vec R_l),
$$

したがって

$$
\sum_{\vec R_{l'}}\frac{1}{\sqrt N}e^{i\vec k\cdot\vec R_{l'}}\big[(E_n-E(\vec k))+V(\vec r)-U(\vec r-\vec R_{l'})\big]\varphi_n(\vec r-\vec R_{l'})=0,
$$

ここで $\big[-\frac{\hbar^2}{2m}\nabla^2+U(\vec r-\vec R_{l'})\big]\varphi_n(\vec r-\vec R_{l'})=E_n\varphi_n(\vec r-\vec R_{l'})$ を用いた。さらに左から $\varphi_n^*(\vec r-\vec R_l)$ を掛けて積分すると：

$$
\begin{aligned} &\int\varphi_n^*(\vec r-\vec R_l)\sum_{\vec R_{l'}}\frac{1}{\sqrt N}e^{i\vec k\cdot\vec R_{l'}}\big[(E_n-E(\vec k))+V(\vec r)-U(\vec r-\vec R_{l'})\big]\varphi_n(\vec r-\vec R_{l'})\,d^3r\\ &=\frac{1}{\sqrt N}e^{i\vec k\cdot\vec R_l}\big[E_n-E(\vec k)\big]+\sum_{\vec R_{l'}}\frac{1}{\sqrt N}e^{i\vec k\cdot\vec R_{l'}}\int\varphi_n^*(\vec r-\vec R_l)\big[V(\vec r)-U(\vec r-\vec R_{l'})\big]\varphi_n(\vec r-\vec R_{l'})\,d\vec r=0 . \end{aligned}
$$

$\vec\xi=\vec r-\vec R_{l'}$ とおくと：

$$
\int\varphi_n^*\big(\vec\xi-(\vec R_l-\vec R_{l'})\big)\big(V(\vec\xi)-U(\vec\xi)\big)\varphi_n(\vec\xi)\,d\vec\xi=-J(\vec R_l-\vec R_{l'})=-J(\vec R_s),
$$

この積分は $\vec R_s=\vec R_l-\vec R_{l'}$ の格子点の差だけの関数である。

![図 18](/posts/solid-state-physics-note-3/fig_18.png)

したがって

$$
E(\vec k)=E_n-\sum_{\vec R_s}J(\vec R_s)e^{-i\vec k\cdot\vec R_s}.
$$

強束縛近似では各格子点の孤立原子の波動関数の重なりは小さいので、和は最近接項だけを含む。$\vec R_s=0$ のとき

$$
J(0)=-\int\big[V(\vec\xi)-U(\vec\xi)\big]|\varphi_n(\vec\xi)|^2d\vec\xi ,
$$

$J(0)$ は結晶場分裂と呼ばれ、一般に正で値は大きくない（$|\varphi(\vec\xi)|^2$ が比較的大きい、すなわち中心のすぐ近くで $V(\vec\xi)-U(\vec\xi)\sim0$ となるため）。 $\vec R_s\neq0$ のとき $J(\vec R_s)$ は**重なり積分**（overlap integral）である。したがって

> **【強束縛近似のエネルギーバンド】**
> 
> $$E(\vec k)=E_n-J(0)-\sum_{\text{n.n.}}J(\vec R_s)e^{-i\vec k\cdot\vec R_s}.$$
>

$\vec k$ は 1BZ に制限され、$N$ 個の準連続な値をとって $N$ 準位のバンドを形成する。バンドの中心は $E_n$ に対して $-J(0)$ だけずれる。

$N$ 原子どうしが非常に離れていて完全に孤立していれば、系全体の一電子状態は $N$ 重に縮退している。近づくと隣接原子の波動関数が重なり、縮退が解けてバンドへと広がる： $N$ 重に縮退した孤立原子の**局在状態**は、$N$ 個の異なる $\vec k$ でラベルされる**広がった状態**に変わり、電子は非局在化して運動エネルギー $-\frac{\hbar^2}{2m}\nabla^2$ は下がる。

![図 19](/posts/solid-state-physics-note-3/fig_19.png)

**例 7** sc 結晶　 sc 結晶を例に、原子の s 状態の電子がつくるバンドをとる：

$$
E_s(\vec k)=E_s-J_0-J_1\big(e^{ik_xa}+e^{-ik_xa}+\cdots\big)=E_s-J_0-2J_1(\cos k_xa+\cos k_ya+\cos k_za).
$$

$\vec k=0$ で極小、$E_{s,\min}=E_s-J_0-6J_1$；$\vec k=(\pm\frac{\pi}{a},\pm\frac{\pi}{a},\pm\frac{\pi}{a})$ で $E_{s,\max}=E_s-J_0+6J_1$。バンド幅は $\Delta E=12J_1$。

よってバンド幅は重なり積分に関係し、重なり積分が大きいほどバンド幅は広い。したがって原子間距離に関係する。 強束縛近似ではバンドは**原子のエネルギー準位から発展してできる**ので、原子準位の量子数でよく表す：3s、3p、3d。

縮退があるとき、例えば p 状態は 3 重縮退、d 状態は 5 重縮退なので、各軌道の線形結合を考慮に入れる必要がある：

$$
\psi^n_{\vec k}(\vec r)=\frac{1}{\sqrt N}\sum_{\vec R_l}a_n(\vec r-\vec R_l)e^{i\vec k\cdot\vec R_l}\ \longrightarrow\ \psi_{\vec k}(\vec r)=\sum_nC_n(\vec k)\frac{1}{\sqrt N}\sum_{\vec R_l}e^{i\vec k\cdot\vec R_l}\varphi_n(\vec r-\vec R_l),
$$

方程式に代入して係数を決める。

## 4.5　直交化平面波法

厳密な平面波法は収束性が悪い $\longleftarrow$ イオン芯の中心付近で波動関数が激しく振動し、大量の平面波の重ね合わせが必要になる。

1940 年、Herring。固体のエネルギーバンド：

- 内殻電子のバンド、**狭いバンド**：強束縛の波動関数で記述できる

$$
{}|\psi_c\rangle=\frac{1}{\sqrt N}\sum_{\vec R_l}e^{i\vec k\cdot\vec R_l}|\varphi_c^{\mathrm{at}}(\vec r-\vec R_l)\rangle,\qquad
$$

$$
\hat H|\psi_c\rangle=E_c|\psi_c\rangle\ (\text{結晶 Hamiltonian}),\qquad \langle\psi_c|\psi_{c'}\rangle=\delta_{cc'}\ (\text{内殻電子バンド});
$$

- 外殻電子のバンド、**広いバンド**：**価電子帯**（valence band）——電子で満たされた最も高いバンド；**伝導帯**（conduction band）——最も低い空のバンド or 半分満ちたバンド。

![図 20](/posts/solid-state-physics-note-3/fig_20.png)

*図中の表記：导带 = 伝導帯、价带 = 価電子帯*

固体の物性は主に伝導帯 or 価電子帯の電子で決まる：イオン芯の中では速く振動し、外では滑らかである。 内殻バンドの波動関数 $|\psi_c\rangle$ と平面波 $|\vec k+\vec K_n\rangle$ の線形結合を用いるのがよい：

$$
{}|\psi_{\vec k}\rangle=\sum_{\vec K_n}a(\vec k+\vec K_n)|\vec k+\vec K_n\rangle+\sum_c^M\beta_c|\psi_c\rangle\qquad(\text{和は }M\text{ 個の内殻電子状態にわたる}).
$$

$\beta_c$ は $\langle\psi_c|\psi_{\vec k}\rangle=0$ との直交化条件で決まるので $\beta_c=-\sum_{\vec K_n}a(\vec k+\vec K_n)\langle\psi_c|\vec k+\vec K_n\rangle$、

$$
{}|\psi_{\vec k}\rangle=\sum_{\vec K_n}a(\vec k+\vec K_n)\Big[|\vec k+\vec K_n\rangle-\sum_c|\psi_c\rangle\langle\psi_c|\vec k+\vec K_n\rangle\Big]=\sum_{\vec K_n}a(\vec k+\vec K_n)|\mathrm{OPW}_{\vec k+\vec K_n}\rangle .
$$

> **【直交化平面波（OPW）】**
> 
> $$|\mathrm{OPW}_{\vec k}\rangle=|\vec k\rangle-\sum_c|\psi_c\rangle\langle\psi_c|\vec k\rangle,$$
>
> 平面波 $|\vec k\rangle$ から内殻の波動関数と内積をもつ部分を取り除いたもので、$\langle\psi_c|\mathrm{OPW}_{\vec k}\rangle=0$ となる（内積の部分を取り除いたので）。
>

![図 21](/posts/solid-state-physics-note-3/fig_21.png)

したがって伝導帯 or 価電子帯の電子の Bloch 波動関数は $|\mathrm{OPW}_{\vec k}\rangle$ で展開できる。$|\mathrm{OPW}_{\vec k}\rangle$ はイオン芯の内側と外側の両方の波動関数の特徴を兼ね備えているので、数個とるだけで十分な精度が得られる。

では $|\mathrm{OPW}_{\vec k}\rangle$ で Bloch 波動関数を展開しよう：

$$
{}|\psi_{\vec k}\rangle=\sum_{\vec K_n}a(\vec k+\vec K_n)|\mathrm{OPW}_{\vec k+\vec K_n}\rangle
$$

（対照的に、平面波法では $|\psi_{\vec k}\rangle=\sum_{\vec K_n}c(\vec k+\vec K_n)|\vec k+\vec K_n\rangle$ である）。 $|\psi_{\vec k}\rangle$ は $(T+V-E(\vec k))|\psi_{\vec k}\rangle=0$ の Schrödinger 方程式を満たすので、展開式を代入すると：

$$
\begin{aligned} &\sum_{\vec K_n}a(\vec k+\vec K_n)\big[(T+V-E(\vec k))|\mathrm{OPW}_{\vec k+\vec K_n}\rangle\big]\\ &=\sum_{\vec K_n}a(\vec k+\vec K_n)\Big[(T+V-E(\vec k))|\vec k+\vec K_n\rangle-(T+V-E(\vec k))\sum_c|\psi_c\rangle\langle\psi_c|\vec k+\vec K_n\rangle\Big]=0 . \end{aligned}
$$

$(T+V)|\psi_c\rangle=E_c|\psi_c\rangle$、$T|\vec k+\vec K_n\rangle=\frac{\hbar^2}{2m}(\vec k+\vec K_n)^2|\vec k+\vec K_n\rangle$ なので

$$
\sum_{\vec K_n}a(\vec k+\vec K_n)\Big\{\Big[\frac{\hbar^2(\vec k+\vec K_n)^2}{2m}-E(\vec k)\Big]|\vec k+\vec K_n\rangle+V|\vec k+\vec K_n\rangle +\sum_c\big[E(\vec k)-E_c\big]|\psi_c\rangle\langle\psi_c|\vec k+\vec K_n\rangle\Big\}=0 .
$$

$\langle\vec k+\vec K_{n'}|$ を作用させると

$$
\sum_{\vec K_n}a(\vec k+\vec K_n)\Big\{\Big[\frac{\hbar^2(\vec k+\vec K_n)^2}{2m}-E(\vec k)\Big]\delta_{\vec K_n,\vec K_{n'}}+\langle\vec k+\vec K_{n'}|U|\vec k+\vec K_n\rangle\Big\}=0,
$$

ここで $U=V+\sum_c(E(\vec k)-E_c)|\psi_c\rangle\langle\psi_c|$ とおいた。方程式が非自明な解をもつ $\to$

$$
\det\Big\{\Big[\frac{\hbar^2(\vec k+\vec K_n)^2}{2m}-E(\vec k)\Big]\delta_{\vec K_n,\vec K_{n'}}+\langle\vec k+\vec K_{n'}|U|\vec k+\vec K_n\rangle\Big\}=0
$$

（この項は平面波法では $\langle\,|V|\,\rangle$ である）。原理的には $(\vec K_n,\vec K_{n'})$ は $\infty\times\infty$ 次であるが、$|\mathrm{OPW}_{\vec k}\rangle$ の性質が十分よいので、少数の項をとるだけで十分な精度になる。

**例 8** 金属 Li　 電子配置 $1s^22s^1$。内殻電子のバンドは 1 本だけなので、直交化平面波で伝導電子の Bloch 波をつくる：

$$
{}|\psi_{\vec k}\rangle=a(\vec k)\big[|\vec k\rangle-|\psi_c\rangle\langle\psi_c|\vec k\rangle\big],\qquad \begin{cases} |\vec k\rangle=\dfrac{1}{\sqrt{N\Omega}}e^{i\vec k\cdot\vec r},\\[6pt] |\psi_c\rangle=\dfrac{1}{\sqrt N}\displaystyle\sum_{\vec R_l}e^{i\vec k\cdot\vec R_l}\varphi^{\mathrm{at}}_{1s}(\vec r-\vec R_l),\\[6pt] \varphi^{\mathrm{at}}_{1s}(r)=\dfrac{1}{\sqrt\pi}\Big(\dfrac{3}{a_B}\Big)^{3/2}e^{-3r/a_B}. \end{cases}
$$

これから Li の妥当な伝導帯スペクトル $E(\vec k)=\dfrac{\langle\psi_{\vec k}|\hat H|\psi_{\vec k}\rangle}{\langle\psi_{\vec k}|\psi_{\vec k}\rangle}$ が容易に得られる。

直交化 $\to$ イオン芯で激しく振動する $\to$ **強い斥力と等価であり、$V$ の引力ポテンシャルと打ち消し合う**。そのため $\langle\cdots|U|\cdots\rangle$ は $\langle\cdots|V|\cdots\rangle$ よりずっと小さく、この方法の収束性はよりよい。

## 4.6　擬ポテンシャル法

4.5 ですでに見たように $\longrightarrow$ 直交化後の $|\mathrm{OPW}_{\vec k}\rangle$ はイオン芯付近で激しく振動し、$V$ の大部分を打ち消す $\longrightarrow$ 有効ポテンシャル $U$。

1959 年、J. C. Phillips、L. Kleinman、**擬ポテンシャル法**（pseudopotential method）。直交化された波動関数を書き直す：

$$
{}|\psi_{\vec k}\rangle=\sum_{\vec K_n}a(\vec k+\vec K_n)\Big[|\vec k+\vec K_n\rangle-\sum_c|\psi_c\rangle\langle\psi_c|\vec k+\vec K_n\rangle\Big]=|\chi_{\vec k}\rangle-\sum_c|\psi_c\rangle\langle\psi_c|\chi_{\vec k}\rangle,
$$

$$
{}|\chi_{\vec k}\rangle=\sum_{\vec K_n}a(\vec k+\vec K_n)|\vec k+\vec K_n\rangle .
$$

$|\chi_{\vec k}\rangle$ は平面波の重ね合わせからなり、$a(\vec k+\vec K_n)$ は直交化平面波法で決まる。

次に $|\chi_{\vec k}\rangle$ が満たす方程式を見よう。結晶中の Bloch 波は Schrödinger Eq. $\hat H|\psi_{\vec k}\rangle=E_{\vec k}|\psi_{\vec k}\rangle$、$\hat H=T+V$ を満たす。したがって

$$
\hat H|\chi_{\vec k}\rangle-\sum_c\langle\psi_c|\chi_{\vec k}\rangle\underbrace{\hat H|\psi_c\rangle}_{=E_c|\psi_c\rangle}=E_{\vec k}|\chi_{\vec k}\rangle-E_{\vec k}\sum_c\langle\psi_c|\chi_{\vec k}\rangle|\psi_c\rangle ,
$$

$$
\hat H|\chi_{\vec k}\rangle+\sum_c(E_{\vec k}-E_c)|\psi_c\rangle\langle\psi_c|\chi_{\vec k}\rangle=E_{\vec k}|\chi_{\vec k}\rangle .
$$

> **【擬ポテンシャル】**
>
> $(T+U)|\chi_{\vec k}\rangle=E_{\vec k}|\chi_{\vec k}\rangle$ と書く。ここで
> 
> $$U=V+\sum_c(E_{\vec k}-E_c)|\psi_c\rangle\langle\psi_c|$$
>
> を **擬ポテンシャル**（pseudopotential）と呼び、$|\chi_{\vec k}\rangle$ は擬ポテンシャルの作用を受ける電子の波動関数（**擬波動関数**（pseudo-wavefunction））である。
>

比較

$$
(T+U)|\chi_{\vec k}\rangle=E_{\vec k}|\chi_{\vec k}\rangle,\qquad (T+V)|\psi_{\vec k}\rangle=E_{\vec k}|\psi_{\vec k}\rangle\qquad(V\to U,\ |\psi_{\vec k}\rangle\to|\chi_{\vec k}\rangle),
$$

ただし固有値はいずれも $E_{\vec k}$ である。しかも我々が主に関心をもつのはエネルギー固有値 $\to$ に対応するバンド構造であり（ここで求めるのは価電子帯・伝導帯の電子の $E_{\vec k}$）、 （バンド理論にとっては）波動関数にはそれほど関心がない。よって $(T+U)$ を Hamiltonian として固有値 $\to$ を求めれば、$T+V$ と同様にバンド構造が求められる。

**Note**：$U$ より、$V$ の大部分が打ち消されたことに相当するので、$U$ はかなり平坦である $\to$ **$U$ に対してほとんど自由な電子の近似を行うのは妥当である** （したがって、ほとんど自由な電子の近似が要求する $U$ が小さいという条件は満たされる）。

$\bigstar$ 別の見方：弱い周期ポテンシャルをとっても、結果はよく合う（弱い周期ポテンシャルを自分で選んでも、結果のずれは大きくない）。

擬ポテンシャルの選び方は一意ではない。一般には：**イオン芯の中ではできるだけ簡単にし、調整可能なパラメータを残しておく**。そのうえで接続条件を用いて、イオン芯の外で $|\psi_{\vec k}\rangle$、$|\chi_{\vec k}\rangle$ が一致するようにする。

Heine：イオン芯の領域で $\to$ の井戸型ポテンシャル、

$$
U=\begin{cases}-A_l, & r\le a_M,\\[2pt] -\dfrac{Ze^2}{r}, & r>a_M.\end{cases}
$$

![図 22](/posts/solid-state-physics-note-3/fig_22.png)

## 4.7　状態密度

固体中のエネルギー準位は準連続的に分布しているので、**状態密度**で完全に記述できる：$\vec k$ 空間では一様に分布するが、$E$ を独立変数とするときは**エネルギー状態密度**（density of states, DOS）を用いる。 確定した一本のバンドに対して

$$
N_n(E)=\frac{2V}{(2\pi)^3}\int_{\Omega^*}d^3k\,\delta\big[E-E_n(\vec k)\big]\qquad(\text{因子 2 はスピンに由来；}\Omega^*\text{：逆格子の単位胞}).
$$

等エネルギー面を用いると：

$$
\delta(E-E_n(\vec k))\,d^3k=dS_E\,dq_\perp\,\delta(E-E_n)=dS_E\frac{dE\,\delta(E-E_n)}{|\nabla_{\vec k}E_n(\vec k)|}\ \longrightarrow\ \frac{dS_E}{|\nabla_{\vec k}E_n(\vec k)|}.
$$

![図 23](/posts/solid-state-physics-note-3/fig_23.png)

したがって

$$
N_n(E)=\begin{cases} \dfrac{2V}{(2\pi)^3}\displaystyle\iint\frac{dS_E}{|\nabla_{\vec k}E_n(\vec k)|}, & 3\mathrm D,\\[10pt] \dfrac{2S}{(2\pi)^2}\displaystyle\int\frac{dl_E}{|\nabla_{\vec k}E_n(\vec k)|}, & 2\mathrm D,\\[10pt] \dfrac{2L}{2\pi}\,\dfrac{2}{|dE_n/dk|_E}, & 1\mathrm D. \end{cases} \qquad\text{全状態密度}\quad N(E)=\sum_nN_n(E).
$$

### 4.7.1　自由電子の状態密度

$E(\vec k)=\frac{\hbar^2k^2}{2m}$、$|\nabla_{\vec k}E(\vec k)|=\frac{\hbar^2k}{m}=\frac{\hbar}{m}\sqrt{2mE}$ なので

$$
N(E)=\frac{2V}{(2\pi)^3}\int\frac{dS}{|\nabla_{\vec k}E(\vec k)|}=\frac{V}{2\pi^2}\Big(\frac{2m}{\hbar^2}\Big)^{3/2}\sqrt E , \qquad N(E)\propto\begin{cases}\sqrt E, & 3\mathrm D\\ 1, & 2\mathrm D\\ 1/\sqrt E, & 1\mathrm D\end{cases}
$$

低励起状態の状態密度は低温の分配関数に最も大きく寄与する：低励起状態は熱運動で励起される確率が大きい $\hookrightarrow$ $N(E\to0)$ が大きく、ゆらぎが大きく、秩序度は小さい。 **低励起状態の状態密度が系の秩序度 & 相転移を決める**。自由電子気体系では：

- 1D：$N(E\to0)\to\infty$、ゆらぎが大きく、長距離秩序はない；

- 2D：$N(E\to0)\to\text{Const}$、準長距離秩序（K–T 転移）；

- 3D：$N(E\to0)\to0$。

実際の問題では、$\{\mathrm{C{=}H}\}$ ポリアセチレンは**準一次元**の鎖状分子とみなされる。準一次元系：鎖と鎖の間の波動関数の結合は弱い。 現象：Peierls 不安定性、Kohn 異常。半導体の反転層、ヘテロ構造、液体 He 表面に吸着した単層の電子は**二次元電子気体**系とみなされる。現象：量子 Hall 効果、K–T 転移、分数統計。

### 4.7.2　バンド電子の状態密度

近似計算の方法による。

**例 9** 3D 強束縛立方結晶の s 電子バンド　 強束縛でのバンドの番号付け $n$ は、孤立原子の準位の分け方と一致する。

$$
E_s(\vec k)=E_s-J_0-2J_1(\cos k_xa+\cos k_ya+\cos k_za)\qquad(\text{}J_1\text{ は等方的：s 電子}).
$$

極小値 $E_{s,\min}=E_s-J_0-6J_1$ の近傍で展開すると：

$$
\begin{aligned}E_s(\vec k\to0)&=E_s-J_0-6J_1+a^2J_1(k_x^2+k_y^2+k_z^2)=E_s-J_0-6J_1+a^2J_1k^2\\&=E_{s,\min}+\frac{\hbar^2}{2m^*_-}k^2,\qquad m^*_-=\frac{\hbar^2}{2a^2J_1}\ (\text{バンド底の有効質量}).\end{aligned}
$$

この近傍の状態密度は

$$
N(E)=\frac{2V}{(2\pi)^3}\int\frac{dS_E}{|\nabla_{\vec k}E(\vec k)|}=\frac{V}{2\pi^2}\Big(\frac{2m^*_-}{\hbar^2}\Big)^{3/2}(E-E_{\min})^{1/2}.
$$

極大値 $E_{s,\max}=E_s-J_0+6J_1$ の近傍で展開すると：

$$
E_s\Big(\vec k\to\big(\pm\tfrac{\pi}{a},\pm\tfrac{\pi}{a},\pm\tfrac{\pi}{a}\big)\Big)=E_{\max}-a^2J_1(\delta k_x^2+\cdots)=E_{\max}+\frac{\hbar^2}{2m^*_+}\delta k^2,
$$

$$
m^*_+=-\frac{\hbar^2}{2a^2J_1}\ (\text{バンド頂の有効質量}),
$$

$$
N(E)=\frac{V}{2\pi^2}\Big(\frac{2|m^*_+|}{\hbar^2}\Big)^{3/2}(E_{\max}-E)^{1/2}.
$$

極値の近傍では、スペクトルと状態密度は自由電子気体と一致する。

一般には

$$
N(E)=\frac{V}{(2\pi)^3aJ_1}\int\frac{dS_E}{\sqrt{\sin^2k_xa+\sin^2k_ya+\sin^2k_za}} .
$$

$|\nabla_{\vec k}E(\vec k)|=0$ となる各点で特異性が現れる：**van Hove 特異点**（van Hove singularity）。 $\vec k=(\frac{\pi}{a},0,0)$、$\vec k=(\frac{\pi}{a},\frac{\pi}{a},0)$：2 種類の鞍点。van Hove 特異点では $N(E)$ の 1 階導関数が不連続になる。

![図 24](/posts/solid-state-physics-note-3/fig_24.png)

---

## Part.2　自由電子気体、Bloch 電子の準古典的運動、バンド理論の限界

今日は久しぶりに運動したら、すっかり体がなまっていた😣

でも少なくとも運動はしたし、久々にドーパミンを補給できた😄

最近、電磁気学の試験を受けて見事に爆死した。原因は試験前に一般相対論を流し読みしていたことだが、一般相対論はほんとに面白い。テンソル計算はいくらやっても覚えられないけど、前に耳にしたことのあるカッコいい「Schwarzschild 解」とか「水星の近日点移動」とかが出てくると、やっぱり エキサイティング なのである。

最近は QFT なんかも勉強したいのだけど力不足で、まず群論と量子力学（2）を補ってからでないと先に進めなさそう TAT

もうすぐ期末だし TOEFL も受けなきゃいけない、突き進むぞ！

（P.S. 固体物理はずいぶんご無沙汰だった QAQ）

## Chap. 5　金属電子論

まずは Chap. 5 金属電子論に入る。

## 5.1　自由電子 Fermi 気体

### 5.1.1　Fermi–Dirac 分布

金属の物性 $\longrightarrow$ 伝導電子。 一電子近似のもとでは（他の電子は平均場ポテンシャルに繰り込まれる）、伝導電子は**近似的に独立な粒子系**とみなせる。 電子はその中に一連の固有状態をもち（これはバンド理論で決まる）、巨視的には、電子は Fermi–Dirac 分布に従ってこれらの固有状態を占める（平衡状態）：

$$
f(E)=\frac{1}{e^{(E-E_F)/k_BT}+1} .
$$

これはエネルギー $E$ の量子状態が電子に（Pauli の原理により 1 個だけ）占有される確率を与える。規格化条件は

$$
\sum_{\text{すべての量子状態}}f(E)=N\ (\text{電子の総数}),
$$

状態についての和（準位についての和）を $E$ についての積分に変えると、バンド理論より

$$
\int_0^\infty f(E)N(E)\,dE=N .
$$

規格化条件は**フェルミエネルギー**（Fermi energy） $E_F$（すなわち化学ポテンシャル $\mu(T)$）を決めるのに使われる。

### 5.1.2　基底状態（$T=0$ K）の分布関数 $f_0(E)$ & 自由電子気体のフェルミエネルギー $E_F^0$

$$
T=0:\qquad f_0(E)=\begin{cases}1, & E\le E_F^0\\ 0, & E>E_F^0\end{cases}=H(E_F^0-E).
$$

$E\le E_F^0$ の状態はすべて占有され、$E>E_F^0$ の状態はすべて空で、$E_F^0$ は価電子の最高エネルギーである。$-\frac{\partial f_0}{\partial E}=-H'(E_F^0-E)=\delta(E_F^0-E)$ が成り立つ。

自由電子気体では $E(\vec k)=\frac{\hbar^2k^2}{2m}$、$N(E)=\frac{V}{2\pi^2}\big(\frac{2m}{\hbar^2}\big)^{3/2}\sqrt E$ なので

$$
N=\int_0^\infty f_0(E)N(E)\,dE=\frac{V}{2\pi^2}\Big(\frac{2m}{\hbar^2}\Big)^{3/2}\int_0^{E_F^0}\sqrt E\,dE ,
$$

> **【自由電子気体の 0 K でのフェルミエネルギー】**
> 
> $$E_F^0=\frac{\hbar^2}{2m}\Big(\frac{3\pi^2N}{V}\Big)^{2/3}=\frac{\hbar^2}{2m}(3\pi^2n)^{2/3},$$
>
> 0 K のフェルミエネルギーは数密度 $n$ だけで決まる。
>

基底状態エネルギー $U_0=\int_0^\infty EN(E)f_0(E)\,dE$、電子の平均エネルギー $\bar\varepsilon_0=\frac{U_0}{N}=\frac35E_F^0$。ゼロ温度での圧力は

$$
p_0=-\Big(\frac{\partial F_0}{\partial V}\Big)_T=-\Big(\frac{\partial(U-TS)}{\partial V}\Big)_{T=0\,\mathrm K}=-\Big(\frac{\partial U_0}{\partial V}\Big)=\frac23\frac{U_0}{V}=\frac25nE_F^0 .
$$

典型的な金属では $n\sim10^{23}/\mathrm{cm}^3$、$m\sim10^{-27}$ g、$E_F^0\sim1.6$ eV、$\bar v_0\sim10^8$ cm/s、$p_0\sim10^{10}$ Pa であり、**圧力は非常に大きい**。

### 5.1.3　励起状態（$T\neq0$ K）のフェルミエネルギー $E_F$

基底状態のフェルミエネルギー $E_F^0$ は非常に高く、$T_F=E_F^0/k_B\sim50000$ K。通常 $T/T_F\sim10^{-2}$ なので、基底状態との差はごく小さい。

$$
f(E)=\frac{1}{e^{(E-E_F)/k_BT}+1}=\begin{cases}1, & E-E_F\ll-k_BT\quad(e^{(E-E_F)/k_BT}\to0)\\ 1/2, & E=E_F\\ 0, & E-E_F\gg k_BT\quad(e^{(E-E_F)/k_BT}\to\infty)\end{cases}
$$

かつ

$$
-\frac{\partial f(E)}{\partial E}=\frac{1}{k_BT}\,\frac{1}{\big(e^{(E-E_F)/k_BT}+1\big)\big(e^{-(E-E_F)/k_BT}+1\big)}\approx\delta(E-E_F).
$$

そこで規格化条件 $\int_0^\infty f(E)N(E)\,dE=N$ には近似が使える：$Q(E)=\int_0^EN(E')\,dE'$、$Q'(E)=N(E)$ とおくと

$$
N=\int_0^\infty f(E)N(E)\,dE=\int_0^\infty f(E)\,d\big(Q(E)\big)=f(E)Q(E)\Big|_0^\infty-\int_0^\infty Q(E)f'(E)\,dE .
$$

$f(\infty)=Q(0)=0$ なので $N=\int_0^\infty Q(E)\big(-f'(E)\big)dE$。$-f'(E)\approx\delta(E_F-E)$ は $E_F$ の近傍でだけ大きいので、$Q(E)$ を $E_F$ のまわりで展開できる

$$
Q(E)\approx Q(E_F)+Q'(E_F)(E-E_F)+\tfrac12Q''(E_F)(E-E_F)^2+\cdots
$$

したがって

$$
\begin{aligned} N&\approx Q(E_F)\int_{-\infty}^{+\infty}\Big(-\frac{\partial f}{\partial E}\Big)dE \\&\quad+Q'(E_F)\underbrace{\int_{-\infty}^{+\infty}(E-E_F)\frac{1}{k_BT}\frac{1}{\big(e^{(E-E_F)/k_BT}+1\big)\big(e^{-(E-E_F)/k_BT}+1\big)}dE}_{\text{奇関数}\ =0}\\ &\quad+\frac12Q''(E_F)\int_{-\infty}^{+\infty}(E-E_F)^2\frac{1}{k_BT}\frac{1}{\big(e^{(E-E_F)/k_BT}+1\big)\big(e^{-(E-E_F)/k_BT}+1\big)}dE\\ &=Q(E_F)+\frac12N'(E_F)(k_BT)^2\underbrace{\int_{-\infty}^{+\infty}\frac{\xi^2d\xi}{(e^\xi+1)(e^{-\xi}+1)}}_{=\pi^2/3}\\ &=Q(E_F)+\frac{\pi^2}{6}N'(E_F)(k_BT)^2 , \end{aligned}
$$

ここで第 1 項は $=\big(f(0)-f(\infty)\big)Q(E_F)=Q(E_F)$。$E_F$ と $E_F^0$ は非常に近いので、$(k_BT)^2$ まで展開すると：

$$
N\approx\underbrace{Q(E_F^0)}_{=N}+(E_F-E_F^0)Q'(E_F^0)+\frac{\pi^2}{6}Q''(E_F^0)(k_BT)^2 ,
$$

したがって

> **【有限温度のフェルミエネルギー】**
> 
> $$E_F=E_F^0-\frac{\pi^2}{6}\frac{Q''(E_F^0)}{Q'(E_F^0)}(k_BT)^2=E_F^0-\frac{\pi^2}{6}\frac{N'(E_F^0)}{N(E_F^0)}(k_BT)^2 .$$
>

$N(E)\propto\sqrt E$（3D）なので

$$
E_F=E_F^0\Big[1-\frac{\pi^2}{12}\Big(\frac{k_BT}{E_F^0}\Big)^2\Big].
$$

自由電子 Fermi 気体は**縮退が非常に強く**、MB 分布とは大きく異なる。条件は

$$
E_F(T)\approx E_F^0\gg k_BT\qquad\text{or}\qquad n\gg n_{\text{臨界}}=\frac{1}{3\pi^2}\Big(\frac{2mk_B}{\hbar^2}\Big)^{3/2}T^{3/2}.
$$

### 5.1.4　自由電子気体の比熱

$U(T)=\int_0^\infty EN(E)f(E)\,dE$。同様の近似法で計算する：$R(E)\equiv\int_0^EE'N(E')\,dE'$、$R'(E)=EN(E)$ とおくと

$$
U(T)=\int_0^\infty f(E)\,d\big(R(E)\big)=f(E)R(E)\Big|_0^\infty+\int_0^\infty R(E)\big(-f'(E)\big)dE .
$$

$f(\infty)=0$、$R(0)=0$ なので $U(T)=\int_0^\infty R(E)\big(-f'(E)\big)dE$。同様にして

$$
U(T)=R(E_F^0)+(E_F-E_F^0)R'(E_F^0)+\frac{\pi^2}{6}R''(E_F^0)(k_BT)^2 ,
$$

$$
E_F^0-E_F\approx\frac{\pi^2}{12E_F^0}(k_BT)^2,\qquad R'(E_F^0)=E_F^0N(E_F^0),\qquad R''(E_F^0)=N(E_F^0)+E_F^0N'(E_F^0).
$$

$N(E)\propto\sqrt E$ より

$$
U(T)=U_0+\underbrace{\frac{\pi^2}{6}N(E_F^0)(k_BT)^2}_{\text{熱励起エネルギー}} .
$$

**定性的な分析**：温度 $T$ では、$E_F^0$ の近傍 $k_BT$ の範囲の電子だけが熱励起される：励起される数 $\sim N(E_F^0)k_BT$、励起エネルギー $\sim k_BT$ （さらに $\frac{\pi^2}{6}$ の因子をつければ $U(T)$ が得られる）。

![図 25](/posts/solid-state-physics-note-3/fig_25.png)

*図中の表記：热激发 = 熱励起*

比熱

$$
C_V=\Big(\frac{\partial U}{\partial T}\Big)_V=\frac{\pi^2}{3}N(E_F^0)k_B^2T,\qquad N(E_F^0)=\frac{V}{2\pi^2}\Big(\frac{2m}{\hbar^2}\Big)^{3/2}\sqrt{E_F^0}=\frac{3N}{2E_F^0},
$$

> **【自由電子気体の比熱】**
> 
> $$C_V=\frac{\pi^2}{2}Nk_B\frac{T}{T_F}.$$
>

これは、固体の比熱に電子の並進の寄与 $\frac32nk_B$ が見られないことも説明する：室温では $T/T_F^0\sim1\%$ であり、しかもこのときフェルミ面上の電子しか熱励起されないので、$C_V^{\text{electron}}$ の $C_V^{\text{total}}$ への寄与はごく小さいのである。

$$
C_V^{\text{total}}=C_V^{\text{lattice}}+C_V^{\text{electron}}\xrightarrow{\ T\to0\ }\gamma T+bT^3,\qquad \gamma=\frac{\pi^2}{2}\frac{Nk_B}{T_F},\quad b=\frac{12}{5}\pi^4\frac{Nk_B}{\Theta_D^3},
$$

ここで $T\to0$ のとき $C_V^{\text{lattice}}\propto T^3$、$C_V^{\text{electron}}\propto T$。$\gamma T=bT^3$：ごく低温で $C_V^{\text{lattice}}$ と $C_V^{\text{electron}}$ のどちらが支配的になるかの境目を与える特徴的温度

$$
T^c=\sqrt{\frac{5}{24\pi^2}\frac{\Theta_D^3}{T_F}},\qquad\text{e.g.}\ T^c_{\mathrm{Cu}}=4.6\,\mathrm K .
$$

$\frac{C_V}{T}=\gamma+bT^2$ なので、傾きが $b$、切片が $\gamma$ となり、直線フィットで $\gamma$、$b$ を求められる。

多くの金属は自由電子気体 model でよく合う。遷移金属は合いが悪い $\to$ free electron gas model は粗すぎる。

元素；$\gamma_{\exp}$/(mJ mol$^{-1}$ K$^{-2}$)；$\gamma_{\exp}/\gamma_{\text{free}}$；元素；$\gamma_{\exp}$/(mJ mol$^{-1}$ K$^{-2}$)；$\gamma_{\exp}/\gamma_{\text{free}}$。

Li；1.6；2.2；Bi；0.08；0.045。

Na；1.4；1.3；Sb；0.11；0.067。

K；2.1；1.3；Ti；3.4；6.1。

Cu；0.70；1.4；V；9.3；16。

Ag；0.65；1.0；Cr；1.4；1.8。

Au；0.73；1.1；Mn（$\gamma$ 相）；9.2；15。

Mg；1.3；1.3；Fe；5.0；8.0。

Al；1.4；1.5；Co；4.7；7.1。

Pb；3.0；2.0；Ni；7.0；11。

。

いくつかの金属元素の電子比熱係数の実験値 $\gamma_{\exp}$ と、自由電子気体理論による値 $\gamma_{\text{free}}$ との比較（遷移金属の $\gamma_{\text{free}}$ の計算では、Cr の $Z$ を 1 とした以外は、すべて $Z=2$）。

周期ポテンシャルを考慮し、（自由電子気体のものではなく）厳密な状態密度 $N(E_F^0)$ を求めるべきである：$N(E_F^0)$ は金属ごとに異なる。一方 free electron gas では $N(E_F^0)=\frac{V}{2\pi^2}\big(\frac{2m}{\hbar^2}\big)^{3/2}\sqrt{\frac{\hbar^2}{2m}\big(\frac{3\pi^2N}{V}\big)^{2/3}}$ は完全に決まっている。

遷移金属：満ちていない s バンド・d バンド $\to$ 内殻電子の狭いバンドで、5 本の d バンドが重なり合い、状態密度が大きい。しかも d バンドと s バンドの重なりが大きく、$E_F^0$ は d バンドの中にある。 そのため遷移金属の $N(E_F)$ は非常に大きく、電子比熱が大きい。

1970 年代以降、$\gamma$ の高い合金が発見された。$N(E_F)$ が非常に大きく、**電子の有効質量 $m^*$ が大きい**ので、**重い電子**（重フェルミオン、heavy fermion）と呼ばれる。

![図 26](/posts/solid-state-physics-note-3/fig_26.png)

## 5.2　金属の Fermi 面

$\vec k$ 空間における $E(\vec k)=E_F$ の曲面であり、$T=0$ K では $E_F$ が電子の占有状態と非占有状態の境界面となる。

第 4 章に戻る。

## 4.8　Bloch 電子の動力学的性質

これまで周期ポテンシャル中の一電子の固有状態と固有エネルギーを議論してきた（周期ポテンシャル中の定常 Schrödinger 方程式を解いた）。これは大いに意味がある：

- これをもとに統計物理によって、電子の平衡状態（エネルギーに従う分布）を議論できる；

- 外場による量子遷移の問題（熱励起、光吸収）も議論できる。

外場中の電子の振る舞いを議論するときは、さらに**外場ポテンシャル $U$** を考える必要がある。このとき電子状態とエネルギーは $t$ とともに変化するので、外場ポテンシャルを含めた **TDSE** を解かなければならない：

$$
-\frac{\hbar}{i}\frac{\partial\psi}{\partial t}=(\hat H+U)\psi\quad(U\ \text{は外場}),
$$

$$
\hat H=T+V=-\frac{\hbar^2}{2m}\nabla^2+V(\vec r),\quad V(\vec r)=V(\vec r+\vec R_l)\ (\text{結晶の周期ポテンシャル}).
$$

この問題の扱い方：

- $\psi$ を固有関数を基底として展開する：**Bloch 表示**；

- or Bloch 関数を用いて完全系をなす Wannier 局在関数を定義する：**Wannier 表示**。

しかし、ある状況では電子を**古典的な粒子**とみなせる。

### 4.8.1　電子の準古典近似

① **波束、電子の座標**。結晶中の $\longrightarrow$ 電子の固有状態 $\vec k$、固有エネルギー $E(\vec k)$（Bloch 固有状態）：波数ベクトルは完全に確定しているが、座標はまったく不確定である。 実際には：$(\vec k-\Delta\vec k,\vec k+\Delta\vec k)$ からなる**波束**（wave packet）。

$$
\text{Bloch 固有状態}\quad\psi^n_{\vec k}(\vec r,t)=e^{i[\vec k\cdot\vec r-E_n(\vec k)t/\hbar]}u^n_{\vec k}(\vec r) \ \xrightarrow{\ \text{波束}\ }
$$

$$
\psi^n_{\vec k}(\vec r,t)=\frac{1}{\Delta k}\int_{k_0-\frac{\Delta k}{2}}^{k_0+\frac{\Delta k}{2}}u^n_{\vec k}(\vec r)\exp\Big[i\Big(\vec k\cdot\vec r-\frac{E_n(\vec k)}{\hbar}t\Big)\Big]dk
$$

（$\vec k$ は準連続的に分布するので、積分で表せる）。$u^n_{\vec k}(\vec r)$ は $\vec k$ とともにゆっくり変化するので、$\delta\vec k=\vec k-\vec k_0$ とおくと：

$$
\psi^n_{\vec k}(\vec r,t)=\frac{u^n_{\vec k_0}(\vec r)}{\Delta k}\exp\Big(i\Big(\vec k_0\cdot\vec r-\frac{E_n(\vec k_0)}{\hbar}t\Big)\Big) \int_{-\frac{\Delta k}{2}}^{\frac{\Delta k}{2}}\exp\Big\{i\Big[\delta\vec k\cdot\Big(\vec r-\frac{\nabla_{\vec k}E_n(\vec k)|_{\vec k_0}}{\hbar}t\Big)\Big]\Big\}d(\delta\vec k).
$$

3 重積分として書くと：

$$
\psi^n_{\vec k}(\vec r,t)\approx\psi^n_{\vec k_0}(\vec r,t)\prod_{i=1}^3\frac{\sin\big(\frac{\Delta k_i}{2}\xi_i\big)}{\frac{\Delta k_i}{2}\xi_i}=\psi^n_{\vec k_0}(\vec r,t)\,\underbrace{A(\vec r,t)}_{\text{波束}}, \qquad \xi_i=x_i-\frac1\hbar\Big(\frac{\partial E_n(\vec k)}{\partial k_i}\Big)_{\vec k_0}t ,
$$

$$
{}|\psi^n_{\vec k}(\vec r,t)|^2=|\psi^n_{\vec k_0}(\vec r,t)|^2\,|A(\vec r,t)|^2 .
$$

![図 27](/posts/solid-state-physics-note-3/fig_27.png)

> **【波束の中心と速度】**
>
> 中心位置 $\bar{\vec r}=\frac1\hbar\nabla_{\vec k}E_n(\vec k)\big|_{\vec k_0}t$、速度 $\bar{\vec v}=\nabla_{\vec k}E_n(\vec k)\big|_{\vec k_0}/\hbar=\frac1m\langle\vec k|\hat{\vec p}|\vec k\rangle$。

$k$ の不確定さ $|\Delta k|$、$r$ の不確定さ $\frac{2\pi}{|\Delta k|}$。

### 4.8.2　外場中の波束の運動、Bloch 電子の準運動量

Ehrenfest Thm：$\dfrac{d\langle A\rangle}{dt}=\dfrac{i}{\hbar}\langle[H,A]\rangle$。

**1D**：$T(a)\psi_k(x)=e^{ika}\psi_k(x)$。これは通常一本のバンドについての結果であるが（$n$ が確定、すなわち $\psi^n_k(\vec r)$ が固有関数）、 複数のバンドで同じ $k$ をもつものの組み合わせであっても、還元ゾーンで $\vec k$ が同じ波数ベクトルであれば、やはり成り立つ。

**一様な外力の作用**：$H=H_0-Fx$。$H_0$ は外力のない周期ポテンシャル中の一電子 Hamiltonian で、$[H_0,T]=0$（$T$ は並進演算子）。

$$
[\hat H,T(a)]=\hat HT(a)-T(a)\hat H=\hat HT(a)-(\hat H-Fa)T(a)=Fa\,\hat T(a),
$$

したがって

$$
\frac{d\langle T\rangle}{dt}=\frac{i}{\hbar}\langle[\hat H,\hat T(a)]\rangle=\frac{iFa}{\hbar}\langle T\rangle , \qquad \langle T\rangle^*\frac{d\langle T\rangle}{dt}=\frac{iFa}{\hbar}|\langle T\rangle|^2,\quad \langle T\rangle\frac{d\langle T\rangle^*}{dt}=-\frac{iFa}{\hbar}|\langle T\rangle|^2,
$$

よって $\dfrac{d|\langle T\rangle|^2}{dt}=0$。これは複素平面内の円の方程式である（複素平面の実軸・虚軸は $\hat T$ の固有値の実部・虚部を表す）。 最初の $\psi_k$ が周期境界条件を満たす Bloch 波で $|\langle T\rangle|^2=e^{ika}\cdot e^{-ika}=1$ であり、その後外力を受けるとすると $|\langle T\rangle|^2=\text{Const}=1$ となり、 $\langle T\rangle$ は複素平面上で**単位円に沿って運動**する。次のように書ける

$$
\langle T\rangle=e^{ik(t)a}\quad\&\quad\frac{d\langle T\rangle}{dt}=\frac{i}{\hbar}(Fa)\langle T\rangle\quad\Longrightarrow\quad ia\frac{dk(t)}{dt}=\frac{iFa}{\hbar},
$$

> **【準運動量の運動方程式】**
> 
> $$\hbar\frac{dk(t)}{dt}=\hbar\dot k(t)=F\qquad(\text{運動量の変化率}=\text{外力}),\qquad\text{3 次元でも同様に}\ \hbar\dot{\vec k}(t)=\vec F .$$
>

これは classical な場合と**似ている**が、$\vec k$ は**結晶運動量**である：電子の運動量はこのようには変化しない。lattice の作用もあるからである。 全体として見れば、電子–格子系全体の力学的運動量が $\vec F$ の割合で変化する。

### 4.8.3　加速度 & 有効質量

以上は Bloch 電子の動力学の運動量による記述である。準古典近似では座標による記述も使える。群速度について

$$
\frac{d\vec v}{dt}=\frac1\hbar\frac{d}{dt}\nabla_{\vec k}E(\vec k)=\frac1\hbar\Big(\frac{d\vec k}{dt}\cdot\nabla_{\vec k}\Big)\nabla_{\vec k}E(\vec k)=\Big(\vec F\cdot\frac{1}{\hbar^2}\nabla_{\vec k}\Big)\nabla_{\vec k}E(\vec k),
$$

これは平均加速度 & 外力の関係を与える。Newton の方程式と比べると：**有効質量**（effective mass） $\{m^{-1}\}=\frac{1}{\hbar^2}\nabla_{\vec k}\nabla_{\vec k}E(\vec k)$。 このように定義した有効質量は 2 階のテンソルであり、成分で書くと

> **【有効質量テンソル】**
> 
> $$\Big(\frac{1}{m^*}\Big)_{\alpha\beta}=\frac{1}{\hbar^2}\frac{\partial^2E(\vec k)}{\partial k_\alpha\partial k_\beta},\qquad \frac{dv_\alpha}{dt}=\Big(\frac{1}{m^*}\Big)_{\alpha\beta}F_\beta .$$
>

微分の順序は交換できるので $\to$ $(\frac{1}{m^*})_{\alpha\beta}=(\frac{1}{m^*})_{\beta\alpha}$ $\to$ は対角化できる。主軸座標では

$$
\frac{1}{m^*_{\alpha\alpha}}=\frac{1}{\hbar^2}\frac{\partial^2E(\vec k)}{\partial k_\alpha^2},\qquad m^*_{\alpha\alpha}\frac{dv_\alpha}{dt}=F_\alpha .
$$

**例 10** sc 結晶の s 電子の強束縛近似バンド　 $E_s(\vec k)=E_s-J_0-2J_1(\cos k_xa+\cos k_ya+\cos k_za)$。$k_x,k_y,k_z$ がすでに主軸座標であることは容易にわかるので

$$
m^*_{\alpha\alpha}=\frac{\hbar^2}{2a^2J_1}(\cos k_\alpha a)^{-1}.
$$

1.  バンドの底 $\vec k=(0,0,0)$：$m^*_{\alpha\alpha}=\frac{\hbar^2}{2a^2J_1}$、正のスカラー；

2.  バンドの頂 $\vec k=(\pm\frac{\pi}{a},\pm\frac{\pi}{a},\pm\frac{\pi}{a})$：$m^*_{\alpha\alpha}=-\frac{\hbar^2}{2a^2J_1}$、負のスカラー；

3.  鞍点 $\vec k=(\pm\frac{\pi}{a},0,0)$：$m^*_{xx}=-\frac{\hbar^2}{2a^2J_1}$、$m^*_{yy}=m^*_{zz}=\frac{\hbar^2}{2a^2J_1}$。

**Note**：このように、外場に対する電子の応答はバンド構造に依存する。広いバンドでは $E(\vec k)$ は $\vec k$ とともに大きく変化する $\to$ $m^*$ は小さい。狭いバンドでは——その逆。 強束縛の観点からは：外殻電子は波動関数の重なりが大きく、$J_1$ が大きく、バンドが広く、有効質量 $m^*$ は比較的小さい。内殻電子は $m^*$ が比較的大きく、**局在性がより強い**。

### 4.8.4　準古典近似の物理的意味

外場は $\vec r$（波束の位置）と $\vec k$（波数ベクトル）の変化を表す方程式の中に**力**として現れる。そのためには、外場が波束のスケールに比べて時空的にゆっくり変化する場である必要がある （波束一つのスケールでは外場はほとんど変化しない；一周期……）。内場の周期ポテンシャルにはそれができない、or Bloch 電子自体がすでに周期ポテンシャルを取り込んでいる $\longrightarrow$ **部分的な古典的取り扱い**：外場は古典的に扱い、イオンの周期ポテンシャルは量子的に扱う。

## 4.9　一定電場中の Bloch 電子の準古典的運動

準古典的運動方程式 $\hbar\dfrac{d\vec k}{dt}=-e\vec E$、$\vec k(t)=\vec k(0)-\dfrac{e\vec E}{\hbar}t$：各電子の波数ベクトルは同じ割合で $\vec E$ と逆向きに動く。

1.  自由電子、内部ポテンシャルなし、バンドなし：$E(\vec k)=\frac{\hbar^2k^2}{2m}$ なので $\vec v(\vec k)=\frac{\hbar\vec k}{m}$、$\vec v(t)=\frac{\hbar}{m}\vec k(0)-\frac{e\vec E}{m}t$ で、電子は限りなく加速され続ける。

2.  Bloch 電子：$\vec v(\vec k(t))=\vec v\big[\vec k(0)-\frac{e\vec E}{\hbar}t\big]$、$\vec v(\vec k)=\frac1\hbar\nabla_{\vec k}E(\vec k)$ で、バンド構造は複雑である。

そして $\vec v(\vec k)$ と $E(\vec k)$ はいずれも $\vec k$ 空間の周期関数なので、$\vec E\parallel\vec K_n$ ならば $\vec v(\vec k(t))$ は**時間とともに振動する**。

1D の場合を例にとる：$t=0$ のとき $k=0$、$m^*>0$ なので、$k$ が大きくなると $v(k)$ も大きくなる。しかし $A$ 点を過ぎると $m^*<0$ となり、$k$ は大きくなるが $v(k)$ は減少する。 1BZ を越えると $C$ と $C'$ は等価になり、電子は $k$ 空間を循環運動する。**この特性は周期場がもたらすもの**であり、具体的にはバンド $E(\vec k)$ の作用として現れる。

![図 28](/posts/solid-state-physics-note-3/fig_28.png)

そして $\vec v$ の周期運動は**交流電流**をもたらす：**Bloch 振動**（Bloch oscillation）、

$$
T_B=\frac{2\pi/d}{eE/\hbar}\quad(2\pi/d:\ \text{電場方向のゾーン境界間距離}),\qquad 1\mathrm D:\ \omega_B=eEd/\hbar .
$$

### 4.9.2　衝突、緩和時間、金属の電気伝導率の式

電子の準古典的動力学方程式から出発すると、実験と矛盾する結論が得られる：準古典動力学は衝突機構のない弾道的な方程式だからである。 自由電子ではイオン芯による散乱を完全に無視しており、Bloch 電子ではイオンのポテンシャルが厳密な周期ポテンシャルなので、得られる Bloch 波動関数は定常解であり、$\psi^n(\vec k)$ 状態にある電子は決して減衰しない速度 $\frac1\hbar\nabla_{\vec k}E(\vec k)$ をもつ。

実際の結晶では必ず衝突があり、現象論的に**緩和時間**（relaxation time） $\tau$（平均衝突時間間隔）で記述できる。よって $\tau\gg T_B$ のときだけ Bloch 振動が観測でき、そのためには結晶が純粋 & 低温であることが必要である。 等価な抵抗力：

$$
\hbar\Big(\frac{d}{dt}+\frac1\tau\Big)\delta k=F .
$$

自由電子気体では $\vec v(\vec k)=\frac{\hbar\vec k}{m}$ なので、上式は $m\big(\frac{d}{dt}+\frac1\tau\big)v_d=F$ となる。定常状態では $\frac{d}{dt}\vec v_d=0$ なので

$$
\vec v_d=-\frac{e\tau\vec E}{m},\qquad \vec J=n(-e)\vec v_d=\frac{ne^2\tau}{m}\vec E=\sigma\vec E,\qquad \sigma=\frac{ne^2\tau}{m}.
$$

これは**自由電子気体にしか適用できない現象論**である！Bloch 電子では $v=\frac1\hbar\nabla_{\vec k}E(\vec k)$ であり、しかもバンド構造があるので、粒子ごとの $m^*$、$\tau$ etc. は $\vec k$ に依存する。電子のエネルギー分布を考慮に入れる必要がある。

### 4.9.3　満ちたバンドの電子は電気を流さない（準古典的運動方程式からの結論）

固体のバンドの対称性 $E_n(\vec k)=E_n(-\vec k)$、$\vec v(\vec k)=\frac1\hbar\nabla_{\vec k}E_n(\vec k)$ $\to$ $\vec v(-\vec k)=-\vec v(\vec k)$。 一本のバンドの電流への寄与は $\vec I=\sum_{\text{電子が占有する}\,\vec k}-e\vec v(\vec k)$。満ちたバンドでは、$\vec k$ の状態があれば $-\vec k$ の状態もある：$-e\vec v(\vec k)+(-e)\vec v(-\vec k)=0$ となり、寄与はない。

さらに一定電場をかけると $\dot{\vec k}=-\frac1\hbar e\vec E$：すべての状態が $\dot{\vec k}=-\frac1\hbar e\vec E$ で移動するが、一様に満たされた満ちたバンドではやはり一様な対称性が保たれる $\to$ $I_{\text{tot}}=0$。

### 4.9.4　ほぼ満ちたバンド & 正孔

（電子がごく少数しかいないバンドでは、電子をキャリアとみなせばよい。）

① **正孔**。満ちたバンド $\xrightarrow{\text{満ちていない}}$ ほぼ満ちたバンド、e.g. $\vec k_e$ の位置の電子が欠けているとき：

$$
\vec I=\sum_{\text{占有された}\,\vec k}(-e)\vec v(\vec k)=\sum_{\text{すべての}\,\vec k}(-e)\vec v(\vec k)-(-e)\vec v(\vec k_e)=e\,\vec v(\vec k_e),
$$

これは電荷 $+e$ のキャリアが $\vec v(\vec k_e)=\frac1\hbar\nabla_{\vec k}E|_{\vec k_e}$ で動くことに相当する $\to$ **正孔**（hole）。 少数の電子が欠けたほぼ満ちたバンド $\longrightarrow$ 少数の正孔だけで記述できる、simple！

② **正孔の性質**

1.  $\vec k_e$ の電子が欠けている。残りの電子の全波数ベクトルを $\sum_{\vec k\neq\vec k_e}\vec k\equiv\vec k_h=-\vec k_e$ と定義し、この系を一つの正孔とみなす：**正孔の波数ベクトル $-\vec k_e$**。

2.  正孔のエネルギー $E_h(\vec k_h)=-E_e(\vec k_e)$。エネルギーの原点を満ちたバンドの状態にとる。右図のように、原点をバンドの頂に置く。

3.  $\vec v_h(\vec k_h)\overset{?}{=}\vec v_e(\vec k_e)$：$\nabla_{\vec k_h}E_h(\vec k_h)=(-\nabla_{\vec k_e})(-E(\vec k_e))$、**正孔の速度 $=$ 欠けた電子の速度**。

4.  $m_h^*=-m_e^*$：$m^*\propto1/\frac{d^2E}{dk^2}$、そして両者の $E(\vec k)$ は逆である。価電子帯の頂の近くでは $m_e^*<0$ なので $m_h^*>0$。

5.  電磁場をかけたときの正孔の quasi-classical な運動方程式

$$
\hbar\frac{d\vec k_h}{dt}=e\big(\vec E+\vec v_h\times\vec B\big)\qquad(\text{正電荷の運動方程式}).
$$

![図 29](/posts/solid-state-physics-note-3/fig_29.png)

*図中の表記：单电子能带） = 一電子バンド）*

### 4.9.5　導体、絶縁体、半導体のバンドの特徴

以上の議論から：

- 導体：満ちていないバンドがある；

- 絶縁体：すべてのバンドが完全に満ちている or 完全に空である；

- 半導体：0 K ではすべて満ちている / 空であり、禁制帯が非常に狭い。有限温度では、満ちたバンドの電子が少数だけ空のバンドに励起され、少数の正孔をもつ価電子帯と少数の電子をもつ（伝導帯）ができる。

$N$ 個の基本単位胞からなる結晶では、各バンドに $2N$ 個の電子が入る。したがって

- 基本単位胞あたりの価電子が**奇数個** $\to$ 導体（整数本のバンドをちょうど満たすことはできない：$2N\times\mathbb Z$）；

- 価電子が**偶数個**：バンドの重なりがあれば導体、小さなバンドギャップ（$\sim1$ eV）があれば半導体、大きなバンドギャップなら絶縁体。

e.g.

- 1 価のアルカリ金属：価電子 1 個 $\longrightarrow$ 良導体；

- 2 価のアルカリ土類金属：価電子 2 個だが、s バンドと p バンドが重なる $\longrightarrow$ 金属的性質；

- Si、Ge：f.c.c. 構造、電子配置 $ns^2np^2$、価電子 8 個、バンドは重ならず、禁制帯の幅 $\sim1$ eV で半導体；ダイヤモンドは $\sim5$ eV で絶縁体。

バンド理論は金属・半導体・絶縁体をうまく説明したが、説明できない場合もある。

## 4.10　一様磁場中の Bloch 電子の準古典運動

### 4.10.1　一様磁場下の力学

準古典力学

$$
\begin{cases}\hbar\dot{\vec k}=-e\vec v(\vec k)\times\vec B,\\[2pt] \vec v(\vec k)=\dot{\vec r}=\dfrac1\hbar\nabla_{\vec k}E(\vec k).\end{cases}
$$

したがって $\vec k$ の $\vec B$ 方向成分は保存する。同時に $\vec v\parallel\nabla_{\vec k}E(\vec k)$ なので $\dot{\vec k}\perp\nabla_{\vec k}E(\vec k)$ となり、電子は等エネルギー面上のみを動く $\longrightarrow$ $\vec B$ に垂直な平面と等エネルギー面の交線上を運動する。$\vec v(\vec k)$ は低エネルギー側から高エネルギー側を向く（$\vec H\parallel k_z$ と仮定）。

電子は $\vec r$ 空間の軌道上で磁場のまわりをらせん運動する：

$$
\hat B\times\hbar\dot{\vec k}=-eB\big[\dot{\vec r}-\hat B(\hat B\cdot\dot{\vec r})\big]=-eB\,\dot{\vec r}_\perp,\qquad \dot{\vec r}_\perp=\dot{\vec r}-\hat B(\hat B\cdot\dot{\vec r})\ \ (\dot{\vec r}\ \text{の}\ \hat B\ \text{に垂直な方向への射影}).
$$

積分すると：

$$
\vec r_\perp(t)-\vec r_\perp(0)=-\frac{\hbar}{eB}\hat B\times\big[\vec k(t)-\vec k(0)\big]=-\frac{\hbar}{eB}\hat B\times\big(\vec k_\perp(t)-\vec k_\perp(0)\big).
$$

$\vec k(t)-\vec k(0)$ は $\hat B$ に垂直な平面内にあり、$\hat B\times\Delta\vec k$ は $\vec k(t)$ の軌跡と相似で、$\hat B$ のまわりに $-\pi/2$ 回転した曲線になる：

> **【$r$ 空間と $k$ 空間の軌道】**
>
> $r$ 空間の電子軌道を $\hat B$ に垂直な面へ射影したものは $k$ 軌道と**相似**である（スケール $\frac{\hbar}{eB}$、$-\pi/2$ 回転）。

自由電子では等エネルギー面は球面 $\to$ $k$ 空間の軌道は平面で切り出した円であり、閉軌道である。しかし Bloch 電子の等エネルギー面は一般に球面ではない $\to$ 円とは限らず、閉じているとも限らない。

一つの軌道に沿って $\vec k_1$ から $\vec k_2$ まで進む時間は

$$
t_2-t_1=\int_{k_1}^{k_2}\frac{dk}{|\dot{\vec k}|},\qquad |\dot{\vec k}|=\frac{eB}{\hbar^2}\big|\nabla_{\vec k}E(\vec k)_\perp\big|\ (\text{}\ \vec B\ \text{に垂直な成分}),
$$

したがって

$$
t_2-t_1=\frac{\hbar^2}{eB}\int_{k_1}^{k_2}\frac{dk}{|\nabla_{\vec k}E(\vec k)_\perp|}\qquad(\text{}\ \nabla_{\vec k}E(\vec k)\ \text{の垂直成分に対応}).
$$

ここで

$$
\delta E=\nabla_{\vec k}E(\vec k)\cdot\delta\vec k=\big|\nabla_{\vec k}E(\vec k)_\perp\big|\,\delta k_\perp
$$

（$\delta\vec k$：ある方向に $\delta\vec k$ だけ進む；$\perp$：$\vec B$ に垂直な平面に沿う）であり、$\delta k_\perp$ は隣り合う $E$、$E+\delta E$ の等エネルギー面を $\vec B$ に垂直な面で切った等エネルギー線どうしの**法線方向の距離**である。これより $|\nabla_{\vec k}E_\perp|$ が得られ、

$$
t_2-t_1=\frac{\hbar^2}{eB}\frac{1}{\delta E}\int_{k_1}^{k_2}\underbrace{\delta k_\perp dk}_{\text{面積要素}},\qquad \int_{k_1}^{k_2}\delta k_\perp dk=\delta A_{21}=A_{21}(E+\delta E)-A_{21}(E),
$$

$A_{21}(E)$ は $\hat B$ に垂直な平面上で、$\vec k_1$ から $\vec k_2$ までの等エネルギー線が掃く面積である。

![図 30](/posts/solid-state-physics-note-3/fig_30.png)

したがって

$$
t_2-t_1=\frac{\hbar^2}{eB}\frac{\partial A_{21}}{\partial E},\qquad A_{21}=\frac12\int_{k_1}^{k_2}\hat B\cdot(\vec k\times d\vec k)=\frac12\int_{k_1}^{k_2}d\vec k\cdot(\hat B\times\vec k).
$$

閉軌道については周期が求まる（$E$ と $E+\delta E$ の等エネルギー線は $k_z$ が同じであることを要する）：

> **【サイクロトロン周期とサイクロトロン振動数】**
> 
> $$T(E,k_z)=\frac{\hbar^2}{eB}\frac{\partial A(E,k_z)}{\partial E},\qquad \omega_c(E,k_z)=\frac{2\pi eB}{\hbar^2}\Big(\frac{\partial A(E,k_z)}{\partial E}\Big)^{-1}.$$
>

特に自由電子気体では等エネルギー面が球面なので、

$$
A(E,k_z)=\pi(k_E^2-k_z^2)=\pi\Big(\frac{2mE}{\hbar^2}-k_z^2\Big),\qquad \frac{\partial A}{\partial E}=\frac{2\pi m}{\hbar^2},\qquad \omega_c=\frac{eB}{m}\ \text{は定数}.
$$

![図 31](/posts/solid-state-physics-note-3/fig_31.png)

一方、一般の Bloch 電子に対しては**サイクロトロン有効質量**（cyclotron effective mass）を定義できる（有効質量そのものではなく、軌道の性質にも依存する）：

$$
m_c^*(E,k_z)=\frac{\hbar^2}{2\pi}\frac{\partial A(E,k_z)}{\partial E},\qquad \omega_c(E,k_z)=\frac{eB}{m_c^*(E,k_z)} .
$$

ただし極値点の近傍で $E(\mathbf k)=\dfrac{\hbar^2k^2}{2m^*}$ となる場合、等エネルギー面は<u>球面</u>であり、自由電子と同様に $m_c^*(E,k_z)=m^*$ となる。

$E(\mathbf k)=\dfrac{\hbar^2}{2}\Big(\dfrac{k_x^2}{m_x^*}+\dfrac{k_y^2}{m_y^*}+\dfrac{k_z^2}{m_z^*}\Big)$ の場合、外部磁場を $\mathbf B=(\alpha\hat x+\beta\hat y+\gamma\hat z)B$ とすると、

$$
A(E,\hat{\mathbf B})=\frac{2\pi}{\hbar^2}\,\frac{E}{\Big(\dfrac{\alpha^2}{m_y^*m_z^*}+\dfrac{\beta^2}{m_z^*m_x^*}+\dfrac{\gamma^2}{m_x^*m_y^*}\Big)^{1/2}},\qquad \frac{1}{m_c^*}=\Big(\frac{m_x^*\alpha^2+m_y^*\beta^2+m_z^*\gamma^2}{m_x^*m_y^*m_z^*}\Big)^{1/2}.
$$

楕円体の等エネルギー面では、電子のサイクロトロン振動数は磁場の向きに依存する。

**停留位相の原理（stationary-phase principle）.** 一般の形の等エネルギー面では、断面ごとに $\omega_c$ の値が異なり、全体の効果はすべての断面の寄与が混ざったものになる。 しかし極値でない領域では位相差が互いに打ち消し合い、極値領域だけが足し合わされて支配的になる。 実験で観測されるのはこの重ね合わせであり、見えるのは主に極値軌道の寄与である。

![図 32](/posts/solid-state-physics-note-3/fig_32.png)

*図中の表記：极大截面 = 極大断面、极小截面 = 極小断面*

### 4.10.2　軌道の量子化

磁場をかけると、電子状態の基本的な量子化の描像が壊される。

**自由電子気体.** $E(\mathbf k)=\dfrac{\hbar^2}{2m}k^2=\dfrac{\hbar^2}{2m}(k_x^2+k_y^2+k_z^2)$ であり、状態は $k_x,k_y,k_z$ で記述される。 $L^3$ の立方体内に閉じ込めると $k_i=\dfrac{2\pi h_i}{L}$ は離散値をとり、$h_i\in\mathbb Z$ である。 したがって $\mathbf k$ の、$k$ 空間における密度は $2L^3/(2\pi)^3$ である。

$k_z$ 方向に $\mathbf B$ をかけると、$k_x,k_y$ はもはやよい量子数ではない（$k_x,k_y$ の量子化の形が変わる）。新たな保存量として $z$ 軸まわりの角運動量が現れる。

$$
\underbrace{E(k_z,n)=\frac{\hbar^2}{2m}k_z^2+\Big(n+\frac12\Big)\hbar\omega_c}_{\text{Landau 準位}},\qquad \omega_c=\frac{eB}{m}\ \text{（自由電子気体のサイクロトロン振動数）}.
$$

これにより $k$ 空間は断面が一定の **Landau 管**（Landau tube）に等分される：$k_x$–$k_y$ 面内の運動エネルギー $\dfrac{\hbar^2}{2m}(k_x^2+k_y^2)$ は $\hbar\omega_c$ を単位として量子化される。

隣り合う Landau 環の面積差は $\pi\Delta(k_x^2+k_y^2)=\dfrac{2\pi eB}{\hbar}$ であり、したがって $k$ 空間における電子のサイクロトロン軌道の面積は $\dfrac{2\pi eB}{\hbar}$ を単位として量子化される。 もともと $2L^3/(2\pi)^3$ の密度で分布していた固有状態は、最も近い Landau 環に集まる（全エネルギーは不変）。

大雑把には<u>二つの Landau 環の間</u>の状態が一つの Landau 環に縮退すると考えてよく、縮退度は

$$
D=\frac{2L^2}{(2\pi)^2}\cdot\Delta A=\frac{eBL^2}{\pi\hbar}.
$$

**Bloch 電子.** Bloch 電子の場合は非常に複雑になる。とはいえ周期運動には常に**ボーア–ゾンマーフェルトの量子化条件**（Bohr–Sommerfeld quantization）が成り立つ：

$$
\oint_{\mathbf p}\mathbf p\cdot d\mathbf r=(n+\gamma)\,2\pi\hbar,
$$

$\gamma$ は 1 より小さい位相補正因子で、自由電子では $\gamma=\tfrac12$ である。

磁場中の電子の運動量：$\left\{\begin{aligned}&\text{機械的運動量}\quad \hbar\mathbf k\\ &\text{場の運動量}\quad -e\mathbf A\end{aligned}\right.$、したがって $\oint\mathbf p\cdot d\mathbf r=\oint\hbar\mathbf k\cdot d\mathbf r-\oint e\mathbf A\cdot d\mathbf r$。

$\hbar\dot{\mathbf k}=-e\,\dot{\mathbf r}\times\mathbf B$ であるから、積分して $\hbar\mathbf k=-e\,\mathbf r\times\mathbf B+\mathbf C$、したがって

$$
\oint\hbar\mathbf k\cdot d\mathbf r=-e\oint\Big(\mathbf r\times\mathbf B-\frac{\mathbf C}{e}\Big)\cdot d\mathbf r=e\,\mathbf B\cdot\oint\mathbf r\times d\mathbf r=2e\Phi ,
$$

$\Phi$ は座標空間の軌道が囲む磁束である。Stokes の定理より

$$
-e\oint\mathbf A\cdot d\mathbf r=-e\int\nabla\times\mathbf A\cdot d\boldsymbol\sigma=-e\int\mathbf B\cdot d\boldsymbol\sigma=-e\Phi .
$$

したがって

$$
\oint\mathbf p\cdot d\mathbf r=e\Phi=(n+\gamma)\,2\pi\hbar .
$$

よって（座標空間の軌道が囲む）磁束は量子化される：

$$
\Phi_n=(n+\gamma)\frac{2\pi\hbar}{e},
$$

すなわち座標空間の軌道の $\hat{\mathbf B}$ への射影は量子化されている：

$$
A(n,r_\perp)=\frac{2\pi\hbar}{eB}(n+\gamma).
$$

$\mathbf r_\perp(t)-\mathbf r_\perp(0)=-\dfrac{\hbar}{eB}\hat{\mathbf B}\times[\mathbf k(t)-\mathbf k(0)]$ であるから、$\mathbf r$ 軌道と $\mathbf k$ 軌道は相似である（面積は長さの 2 乗）：

$$
A(n,k_z)=\Big(\frac{eB}{\hbar}\Big)^2A(n,r_\perp)=\frac{2\pi eB}{\hbar}(n+\gamma).
$$

$k$ 空間の軌道面積は $\dfrac{2\pi eB}{\hbar}$ を単位として量子化され、これは自由電子の場合と一致する。

よい近似として

$$
\frac{\partial A(n,k_z)}{\partial E}=\frac{A(n+1,k_z)-A(n,k_z)}{E_{n+1}(k_z)-E_n(k_z)}, \qquad\text{したがって}\quad E_{n+1}(k_z)-E_n(k_z)=\hbar\omega_c .
$$

## 4.11　直交する一様電場・磁場中の Bloch 電子の運動

### 4.11.1　ホール効果と磁気抵抗

自由電子気体のドリフト速度の理論から説明する：

$$
m\Big(\frac{d}{dt}+\frac1\tau\Big)\mathbf v=-e(\mathbf E+\mathbf v\times\mathbf B).
$$

定常状態では $\mathbf v=-\dfrac{e\tau}{m}(\mathbf E+\mathbf v\times\mathbf B)$。 $\mathbf B$ が $z$ 方向の場合を例にとると、

$$
\left\{\begin{aligned} v_x&=-\frac{e\tau}{m}E_x-\omega_c\tau\,v_y\\ v_y&=-\frac{e\tau}{m}E_y+\omega_c\tau\,v_x\\ v_z&=0 \end{aligned}\right.\qquad \omega_c=\frac{eB}{m}\ \text{はサイクロトロン振動数}.
$$

$\mathbf J=-ne\mathbf v$ より、$x$–$y$ 面内の電流密度 $\mathbf J$ と電場 $\mathbf E$ の関係は

$$
\begin{pmatrix}J_x\\J_y\end{pmatrix}=\frac{\sigma_0}{1+(\omega_c\tau)^2}\begin{pmatrix}1&-\omega_c\tau\\ \omega_c\tau&1\end{pmatrix}\begin{pmatrix}E_x\\E_y\end{pmatrix}, \qquad \sigma_0\equiv\frac{ne^2\tau}{m}\ \text{すなわち磁場のないときの電気伝導率}.
$$

したがって電気伝導率 $\sigma$ や抵抗率 $\rho$ は<u>テンソル</u>であり、$\rho$ は $\sigma$ の逆テンソルである：

$$
\begin{pmatrix}E_x\\E_y\end{pmatrix}=\hat\rho\begin{pmatrix}J_x\\J_y\end{pmatrix}=\begin{pmatrix}\dfrac1{\sigma_0}&\dfrac{\omega_c\tau}{\sigma_0}\\[2mm] -\dfrac{\omega_c\tau}{\sigma_0}&\dfrac1{\sigma_0}\end{pmatrix}\begin{pmatrix}J_x\\J_y\end{pmatrix}.
$$

棒状の導体では $J_y=0$ なので、

$$
E_y=-\frac{\omega_c\tau}{\sigma_0}J_x=-\frac{B}{ne}J_x .
$$

電流に対して横向きの電場が生じる：**ホール電場** $E_H$。

![図 33](/posts/solid-state-physics-note-3/fig_33.png)

ホール角 $\theta_H$： $\tan\theta_H=\dfrac{E_H}{E_\parallel}=\dfrac{E_y}{E_x}\Big|_{J_y=0}=-\omega_c\tau=-\dfrac{eB}{m}\tau$。

> **【ホール係数】**
> 
> $$R_H=\frac{E_y}{BJ_x}=-\frac{1}{ne},\qquad\text{すなわち}\quad E_\perp=R_H\cdot B\cdot J_\parallel\quad(B\text{：磁場；}J_\parallel\text{：平行な電流}).$$
>

**磁気抵抗**（magnetoresistance）：外部磁場によって抵抗率が変化すること。 自由電子気体モデルでは $J_y=0\ \to\ E_x=\dfrac1{\sigma_0}J_x=\rho_0J_x$ であり、変化しない。 しかし実験ではどの物質でもこの変化が観測されている。電子気体のドリフト理論はバンド構造を無視し、粒子の $m,\tau$ などがすべて同じと仮定しているため、すべての粒子でローレンツ力とホール電場による力が打ち消し合ってしまう——**一電子モデルの欠陥**である。

### 4.11.2　2 バンドモデル：ホール効果と磁気抵抗

実際には電子は自由電子ではなく、等エネルギー面も球面ではない。 速度 $v(\mathbf k)$、有効質量、緩和時間はバンド構造 $E(\mathbf k)$ に依存するため、全体の<u>平均ホール電場</u>では $\mathbf B$ 中で異なる電子が受けるローレンツ力を釣り合わせることができない。

より複雑な金属や半導体：輸送特性はしばしばいくつか（複数）の<u>部分的に満たされたバンド</u>で決まり、これは複数種のキャリアに対応する。

![図 34](/posts/solid-state-physics-note-3/fig_34.png)

**2 バンドモデルのホール効果と磁気抵抗.** 前提となる仮定：バンドは等方的 $\to$ 各キャリアはそれぞれ<u>単一の有効質量</u>をもつ。 対応する運動方程式（準古典的）：

$$
m_1\Big(\frac{d}{dt}+\frac1{\tau_1}\Big)\mathbf v_1=-e(\mathbf E+\mathbf v_1\times\mathbf B),\qquad m_2\Big(\frac{d}{dt}+\frac1{\tau_2}\Big)\mathbf v_2=-e(\mathbf E+\mathbf v_2\times\mathbf B),
$$

$\tau_1,\tau_2$ は平均緩和時間である。$\mathbf B$ を $z$ 軸方向、$\mathbf E$ を $x$–$y$ 面内にとれば、<u>1 バンドモデルの結論</u>がそのまま使える：

$$
\begin{pmatrix}J_{1x}\\J_{1y}\end{pmatrix}=\frac{\sigma_1}{1+(\omega_1\tau_1)^2}\begin{pmatrix}1&-\omega_1\tau_1\\ \omega_1\tau_1&1\end{pmatrix}\begin{pmatrix}E_x\\E_y\end{pmatrix},\qquad \begin{pmatrix}J_{2x}\\J_{2y}\end{pmatrix}=\frac{\sigma_2}{1+(\omega_2\tau_2)^2}\begin{pmatrix}1&-\omega_2\tau_2\\ \omega_2\tau_2&1\end{pmatrix}\begin{pmatrix}E_x\\E_y\end{pmatrix},
$$

ここで $\omega_i=\dfrac{eB}{m_i}$、$\sigma_i=\dfrac{n_ie^2\tau_i}{m_i}$、$i=1,2$。全電流 $\mathbf J=\mathbf J_1+\mathbf J_2$：

$$
\begin{pmatrix}J_x\\J_y\end{pmatrix}= \begin{pmatrix} \dfrac{\sigma_1}{1+(\omega_1\tau_1)^2}+\dfrac{\sigma_2}{1+(\omega_2\tau_2)^2} & -\Big(\dfrac{\sigma_1\omega_1\tau_1}{1+(\omega_1\tau_1)^2}+\dfrac{\sigma_2\omega_2\tau_2}{1+(\omega_2\tau_2)^2}\Big)\\[3mm] \dfrac{\sigma_1\omega_1\tau_1}{1+(\omega_1\tau_1)^2}+\dfrac{\sigma_2\omega_2\tau_2}{1+(\omega_2\tau_2)^2} & \dfrac{\sigma_1}{1+(\omega_1\tau_1)^2}+\dfrac{\sigma_2}{1+(\omega_2\tau_2)^2} \end{pmatrix} \begin{pmatrix}E_x\\E_y\end{pmatrix}.
$$

これは厳密な表式である。

**1. 低磁場の場合**、$\omega_1\tau_1\ll1$、$\omega_2\tau_2\ll1$（$\omega\tau=\frac{e\tau}{m}B\propto B$ であり、低磁場とは $B$ がある程度以上小さいことを指す）。$J_y=0$（$x$ 方向にのみ電流を流す）とすると、

$$
\left\{\begin{aligned} J_x&=(\sigma_1+\sigma_2)E_x-(\sigma_1\omega_1\tau_1+\sigma_2\omega_2\tau_2)E_y\\ J_y&=(\sigma_1\omega_1\tau_1+\sigma_2\omega_2\tau_2)E_x+(\sigma_1+\sigma_2)E_y=0 \end{aligned}\right.
$$

$J_y=0$ より $E_x=-\dfrac{\sigma_1+\sigma_2}{\sigma_1\omega_1\tau_1+\sigma_2\omega_2\tau_2}E_y$ が得られ、これを $J_x$ の式に代入すると：

$$
J_x=-\Big[\frac{(\sigma_1+\sigma_2)^2}{\sigma_1\omega_1\tau_1+\sigma_2\omega_2\tau_2}+(\sigma_1\omega_1\tau_1+\sigma_2\omega_2\tau_2)\Big]E_y ,
$$

あるいは

$$
\underbrace{E_y=E_H}_{\text{Hall field}}=-\frac{1}{\dfrac{(\sigma_1+\sigma_2)^2}{\sigma_1\omega_1\tau_1+\sigma_2\omega_2\tau_2}+(\sigma_1\omega_1\tau_1+\sigma_2\omega_2\tau_2)}\,J_x \approx-\frac{\sigma_1\omega_1\tau_1+\sigma_2\omega_2\tau_2}{(\sigma_1+\sigma_2)^2}J_x .
$$

ホール係数の定義より

$$
R_H=\frac{E_y}{BJ_x}=-\frac{\sigma_1\omega_1\tau_1+\sigma_2\omega_2\tau_2}{B(\sigma_1+\sigma_2)^2}=\frac{\sigma_1^2R_1+\sigma_2^2R_2}{(\sigma_1+\sigma_2)^2},
$$

$R_i=-\dfrac{1}{n_ie}$ は第 $i$ 種のキャリアが単独で存在するときのホール係数、$n_i$ はキャリア濃度である。

**2. 高磁場近似**、$\omega_1\tau_1\gg1$、$\omega_2\tau_2\gg1$。このとき

$$
\begin{aligned} J_x&=\Big[\frac{\sigma_1}{(\omega_1\tau_1)^2}+\frac{\sigma_2}{(\omega_2\tau_2)^2}\Big]E_x-\Big[\frac{\sigma_1}{\omega_1\tau_1}+\frac{\sigma_2}{\omega_2\tau_2}\Big]E_y,\\ J_y&=\Big[\frac{\sigma_1}{\omega_1\tau_1}+\frac{\sigma_2}{\omega_2\tau_2}\Big]E_x+\Big[\frac{\sigma_1}{(\omega_1\tau_1)^2}+\frac{\sigma_2}{(\omega_2\tau_2)^2}\Big]E_y=0 . \end{aligned}
$$

同様にして

$$
R_H=-\frac{1}{B\Big(\dfrac{\sigma_1}{\omega_1\tau_1}+\dfrac{\sigma_2}{\omega_2\tau_2}\Big)}=-\frac{1}{(n_1+n_2)e}=-\frac{1}{n_{\text{eff}}\,e},
$$

$n_{\text{eff}}=n_1+n_2$ はキャリアの総密度である。高磁場ではキャリアの個性は現れない。

**磁気抵抗**：外場による抵抗率の変化（単一キャリアでは変化しないことを示した）。$J_y=0$ を代入して解くと

$$
\begin{aligned} \rho=\frac{E_x}{J_x} &=\frac{\dfrac{\sigma_1}{1+(\omega_1\tau_1)^2}+\dfrac{\sigma_2}{1+(\omega_2\tau_2)^2}} {\Big[\dfrac{\sigma_1}{1+(\omega_1\tau_1)^2}+\dfrac{\sigma_2}{1+(\omega_2\tau_2)^2}\Big]^2+\Big[\dfrac{\sigma_1\omega_1\tau_1}{1+(\omega_1\tau_1)^2}+\dfrac{\sigma_2\omega_2\tau_2}{1+(\omega_2\tau_2)^2}\Big]^2}\\ &\overset{\text{}B\text{ を明示する}}{=}\frac{\dfrac{\sigma_1}{1+\mu_1^2B^2}+\dfrac{\sigma_2}{1+\mu_2^2B^2}} {\Big[\dfrac{\sigma_1}{1+\mu_1^2B^2}+\dfrac{\sigma_2}{1+\mu_2^2B^2}\Big]^2+\Big[\dfrac{\sigma_1\mu_1B}{1+\mu_1^2B^2}+\dfrac{\sigma_2\mu_2B}{1+\mu_2^2B^2}\Big]^2}, \end{aligned}
$$

$\mu_i=\dfrac{e\tau_i}{m_i}$ はキャリアの<u>移動度</u>である。 磁場のないときの抵抗率は $\rho_0=\dfrac{1}{\sigma_1+\sigma_2}$ であるから、

$$
\frac{\Delta\rho}{\rho_0}=\frac{\rho-\rho_0}{\rho_0}=\frac{\sigma_1\sigma_2(\mu_1-\mu_2)^2B^2}{(\sigma_1+\sigma_2)^2+(\mu_1\sigma_1+\mu_2\sigma_2)^2B^2}.
$$

Note：

1.  $\Delta\rho$ は常に**正の値**をとり、$\mu_1=\mu_2$ のときに限り $\Delta\rho=0$；

2.  低磁場：$\dfrac{\Delta\rho}{\rho_0}\approx\dfrac{\sigma_1\sigma_2(\mu_1-\mu_2)^2}{(\sigma_1+\sigma_2)^2}B^2$**$\propto B^2$**；

3.  高磁場：$\dfrac{\Delta\rho}{\rho_0}\approx\dfrac{\sigma_1\sigma_2(\mu_1-\mu_2)^2}{(\mu_1\sigma_1+\mu_2\sigma_2)^2}\ \to$ **飽和**。

![図 35](/posts/solid-state-physics-note-3/fig_35.png)

欠点：実際にはキャリアはある分布をもち、状況はより複雑であるが、上記の特徴は保たれる。

**開軌道と磁気抵抗.** 以上の議論はすべて閉軌道を前提としていた：外部磁場中でキャリアは $\mathbf k$ 空間の閉軌道上を運動する。 しかしバンド構造によっては、$\mathbf k$ 空間で<u>開軌道</u>を走ることがある。

高磁場の場合（$\mathbf B$ が $\mathbf E$ よりはるかに大きく、ほぼ $\mathbf B$ のみとみなせて、$\mathbf B$ だけによる運動と考えてよい場合）、方程式は

$$
\begin{pmatrix}J_x\\J_y\end{pmatrix}=\begin{pmatrix}\sigma_{xx}&\dfrac{1}{R_HB}\\[2mm] -\dfrac{1}{R_HB}&\sigma_{yy}\end{pmatrix}\begin{pmatrix}E_x\\E_y\end{pmatrix},
$$

$$
\sigma_{xx}=\sigma_{yy}=\underbrace{\frac{\sigma_1}{(\omega_1\tau_1)^2}+\frac{\sigma_2}{(\omega_2\tau_2)^2}}_{\text{高磁場の場合}}=\Big(\frac{n_1m_1}{\tau_1}+\frac{n_2m_2}{\tau_2}\Big)\Big/B^2=A/B^2,\qquad \underbrace{R_H=-\frac{1}{n_{\text{eff}}e}}_{\text{高磁場の場合}},
$$

$$
\rho=\frac{E_x}{J_x}=\frac{1}{\sigma_{xx}+1/(R_H^2B^2\sigma_{yy})}\qquad\text{（高磁場での磁気抵抗の近似）}.
$$

すべての軌道が閉軌道なら $\sigma_{xx}=\sigma_{yy}\to0$、$\rho\approx AR_H^2$ となり、磁気抵抗 $\to$ 飽和する。

しかし<u>開軌道</u>では、キャリアは磁場によって（閉軌道に閉じ込められて）$\mathbf E$ 方向に周期運動をすることがなく、磁場はもはやキャリアが電場からエネルギーを得るのを有効に妨げない。

$\mathbf k$ 空間の開軌道が $k_x$ 方向に延びているとすると、$\mathbf r$ 空間の軌道は $\mathbf B$（$k_z$）に垂直な面内で $\pi/2$ 回転したものになる：

![図 36](/posts/solid-state-physics-note-3/fig_36.png)

*図中の表記：闭轨道 = 閉軌道、空间轨道 = 空間軌道、开轨道 = 開軌道*

黒矢印：$k$ 空間での運動方向；青矢印：$r$ 空間での運動方向（$\perp$ 等エネルギー線）。

こうして $\mathbf B$ が非常に大きい高磁場近似では、キャリアは $\mathbf r$ 空間の $y$ 方向に<u>正味の</u>速度をもち、$J_y$ への寄与はゼロでない：$\sigma_{yy}$ は 0 に近づかず、一定値 $\sigma_{yy}\to S$ に近づく。したがって

$$
\rho=\frac{1}{\dfrac{A}{B^2}+\dfrac{1}{R_H^2B^2S}}\ \longrightarrow\ \frac{B^2}{A+\dfrac{1}{R_H^2S}}\propto B^2,
$$

$B^2$ とともに際限なく増加する。

Note：

1.  磁気抵抗効果は常に<u>バンド構造</u>と関係しており、ホール効果に支配される。ただし低磁場では開軌道と閉軌道の違いは重要でない： $\omega\tau\ll1$ であり、キャリアは（開軌道・閉軌道を問わず）開軌道のごく一部しか進めないので、$\rho$ は常に局所的な曲率とキャリア速度を等エネルギー面全体で平均したものになる。

2.  閉軌道の飽和効果と開軌道の際限ない増加効果を利用できる：$\mathbf B$ の向きをいろいろ変えて $B$ を大きくすれば、<u>等エネルギー面の形</u>が得られる。

## 4.12　バンド理論の限界

基本仮定 $\left\{\begin{aligned}&\text{厳密な周期ポテンシャル}\\&\text{一電子近似}\end{aligned}\right.$

成功した点：

1.  満ちたバンド・満ちていないバンドで金属と非金属を説明した；

2.  エネルギーギャップの幅は原子間距離に関係する：加圧 $\to$ 間隔が小さくなる $\to$ バンド幅が広がる $\to$ ギャップが消える $\to$ 満ちたバンドの非金属が金属になる、Wilson 転移。

限界：遷移元素の電気伝導性を説明すること。 e.g. MnO：単位胞あたり 3d 電子が 5 個あり、3d バンドは満ちていない；酸素の 2p バンドは満ちている。

$$
\text{バンド理論}\ \Rightarrow\ \text{金属},\qquad \text{実際}\ \Rightarrow\ \text{絶縁体}.
$$

d バンドが狭すぎるからではなく、d バンドの電子の<u>局在性が強すぎる</u>からである。一方 TiO、VO、ReO$_3$ などはよい導体である。

### 4.12.1　電子間の相関効果

一電子近似では $\left\{\begin{aligned}&\text{電子--フォノン相互作用}\\&\text{電子間の相関}\end{aligned}\right.$ を無視している。狭いバンドでは電子の<u>相関が強い</u>。

狭いバンドにおける電子の相関を記述するには、局在した表示に適した Wannier 表示を用いることが多い。すなわち **Hubbard モデル**（Hubbard model）：

$$
H=-\underbrace{\sum_{\langle ll'\rangle\sigma}J(R_{ll'})\,|l\sigma\rangle\langle l'\sigma|}_{\text{最近接格子点間の電子のホッピングエネルギー}} +\underbrace{U\sum_l|l\uparrow\rangle|l\downarrow\rangle\langle l\downarrow|\langle l\uparrow|}_{\text{遮蔽後の同一サイト電子--電子短距離クーロン斥力}}
$$

**（生成・消滅演算子とみなすこともできる。）**

- 第 1 項：電子の非局在化によって運動エネルギーが下がり、$E\downarrow$ となる；

- 第 2 項：同じ軌道を逆向きスピンで占有するときにのみ $U$ が存在し、$E\uparrow$ となる。

両者がともに働いて、電子が**局在**か**遍歴**かを決める。

![図 37](/posts/solid-state-physics-note-3/fig_37.png)

*図中の表記：窄能带，能隙大 = 狭いバンド、ギャップ大、趋于呆在某一能带 = ある一つのバンドにとどまりやすい、从 = …から、角度，能带窄因为 = …の観点では、バンドが狭いのは…ため、几乎限制 = ほぼ閉じ込められ、在离子实周围，趋于 = イオン芯の周囲に、…の傾向、局域 = 局在、宽能带 = 広いバンド、可能上下跃迁 = 上下に遷移しうる、从近自由电子角度， = ほぼ自由な電子の観点から、、很小，束缚小， = 小さく、束縛が弱く、、电子更趋于 = 電子はより…傾向、巡游 = 遍歴*

![図 38](/posts/solid-state-physics-note-3/fig_38.png)

*図中の表記：密度 = 密度、局域 = 局在、巡游 = 遍歴*

この $H$ について固有値・固有状態を解けば $\to$ より厳密に修正されたバンド理論が得られる。だが複雑！厳密解があるのは 1D Model だけである。 定性的には次のことがわかる：電子の非局在化 $\to$ 電子の局在 / 遍歴 $\leftarrow$ 電子の局在化。

**半定量的な考察.**

① まず第 1 項、<u>電子の非局在化の作用</u>を考える。$U=0$ のとき、系の固有状態は Bloch 波である

$$
{}|l\sigma\rangle=\frac{1}{\sqrt N}\sum_k e^{-i\mathbf k\cdot\mathbf R_l}|\mathbf k\sigma\rangle,\qquad \langle l\sigma|=\frac{1}{\sqrt N}\sum_k e^{i\mathbf k\cdot\mathbf R_l}\langle\mathbf k\sigma| ,
$$

$|l\sigma\rangle$ は Wannier 表示の基底である（電子は具体的に一つの格子点 $l$ に局在する）。**これは $|\mathbf k\sigma\rangle$ を $e^{-i\mathbf k\cdot\mathbf R_l}$ で展開したときの各 $\mathbf R_l$ の係数とみなすこともできる。** このときハミルトニアンは

$$
\begin{aligned}&H_{U=0}=\sum_{k\sigma}E(\mathbf k)\,|\mathbf k\sigma\rangle\langle\mathbf k\sigma|,\\& E(\mathbf k)=-\sum_sJ(\mathbf R_s)\,e^{-i\mathbf k\cdot\mathbf R_s} \ \Longleftrightarrow\ \text{TB 近似では}\ E(\mathbf k)=E_s-\sum_sJ(\mathbf R_s)\,e^{-i\mathbf k\cdot\mathbf R_s},\end{aligned}
$$

両者の差は孤立原子の準位 $E_s$ で、定数である。

TB で考えた<u>最も簡単な</u> Model をとる：<u>最近接</u>ホッピングと<u>等方的</u>な波のみを考えると、バンド幅は $W=2zJ_1$、$z$ は配位数である。$J_1$ はバンド幅に比例する。

② 次に第 2 項、<u>電子の局在化の作用</u>を考える。$J_1=0$（すなわち格子定数 $\to\infty$ のとき）とする。 $N_1,N_2$ を格子の 1 電子 / 2 電子占有サイト数とすると、電子の総数は $N=N_1+2N_2$。系のエネルギーは $E=UN_2$、$U>0$。 基底状態：$N_1=N$、$N_2=0$ で、厳密に局在化している。

③ さらに第 1、2 項を同時に考える。$J_1\neq0$、$U\neq0$。系の隣り合う格子点の波動関数が重なり、エネルギースペクトルは $0$ と $U$ を中心とする 2 つの部分バンドを形成する。

![図 39](/posts/solid-state-physics-note-3/fig_39.png)

*図中の表記：上 = 上、带 = バンド、下 = 下*

バンド幅は $W/U$（$\propto J_1/U$）に関係する。

![図 40](/posts/solid-state-physics-note-3/fig_40.png)

*図中の表記：半满 = 半充填*

$E(\mathbf k)$ が半充填のとき、$\dfrac WU<\dfrac{2}{\sqrt3}$ なら下部 Hubbard バンドは完全に満ち、上部 Hubbard バンドは完全に空 $\to$ 絶縁体； $\dfrac WU>\dfrac{2}{\sqrt3}$ ならバンドが重なる $\to$ 金属的。

> **【Mott 転移】**
>
> $\Big(\dfrac WU\Big)_c=\dfrac{2}{\sqrt3}$ が金属–絶縁体転移点（M–I）である。この転移は e–e 相関によるもので、**モット転移**（Mott transition）と呼ばれる。

狭いバンドにおける e–e 相関を考慮すれば、遷移金属酸化物の電気伝導性を説明できる。

### 4.12.2　無秩序系の局在

Chap. 3 の格子波にも同様の効果があった（無秩序 $\to$ 局在）。 e.g. 半導体へのドーピング $\to$ 電子状態の局在。

1958 Anderson：<u>無秩序が電子の局在を引き起こす</u>。まずランダムなポテンシャル場中の電子の運動を研究した。ランダムポテンシャルが十分強い $\to$ 波が局在する。 簡単な無秩序模型を与えた：

$$
H=\sum_i\varepsilon_i|i\rangle\langle i|+\sum_{i\neq j}t_{ij}\,|i\rangle\langle j|,\qquad t_{ij}\ \text{：}i,j\ \text{サイト間の重なり積分}.
$$

最近接サイト間の距離はほぼ等しいと仮定する $\to$ $t_{ij}=\begin{cases}t,&\langle i,j\rangle\ \text{最近接}\\0\end{cases}$ とおく。これが系の**短距離秩序**を与える。 電子のエネルギー $\varepsilon_i$ は $\pm\dfrac\Delta2$ の範囲に等確率でランダムに分布するとすると、これは<u>並進対称性</u>と<u>長距離秩序</u>を壊す。

TB 波動関数 $|\psi\rangle=\sum_ia_i|i\rangle$、$|i\rangle$ はサイト $i$ の原子波動関数である。$H|\psi\rangle=E|\psi\rangle$ から $a_i$ が満たす方程式が得られる：

$$
Ea_i=\varepsilon_ia_i+t\sum_{\alpha=1}^{z}a_{i+\alpha}.
$$

$\Delta=0$ という極端な条件では無秩序がなく、バンド幅は $W=2zt$；$\dfrac\Delta W=0$ で、完全に秩序がある。

もう一方の極端では $\Delta\neq0$ は有限で $t=0$、結合がゼロであり、このとき $W=0$。各サイトは<u>完全に局在した</u>原子軌道の波動関数となり、$\varepsilon_i$ はやはりランダムに分布する： $\dfrac\Delta W\to\infty$ で、完全な無秩序である。

明らかに $\delta=\dfrac{\Delta}{W}\in[0,\infty)$（$\Delta$：エネルギーのばらつき；$W$：バンド幅）が使える。 M–I 転移（拡がった状態から局在状態への転移）がある臨界値 $\delta_c$ に対応することが想像できる。Anderson：摂動論に基づくグリーン関数の方法。

Mott：さらに**移動度端**（mobility edge）を提案した。

$N(E)$：電子の状態密度、$dE$ の中にある状態の数。

![図 41](/posts/solid-state-physics-note-3/fig_41.png)

*図中の表記：扩展态 = 拡がった状態、局域态 = 局在状態、价带迁移率边 = 価電子帯の移動度端、导带迁移率边 = 伝導帯の移動度端*

> **【Summary】**
>
> M–I 転移 $\left\{\begin{aligned}&\text{Mott 転移：e--e 相関、多体効果}\\&\text{Anderson 転移：無秩序の度合いを変える}\end{aligned}\right.$

---

## Part.3　金属電子論・半導体電子論の基礎

論文に追われて徹夜モードに突入、物理を勉強する時間がない、つらい😣

でも論文を書きたくなくてずっとサボっていて、低効率で進行中😣

迫りくる小テストもあるのに、まったく復習する気が起きない。これこそ私のプライド（サボり）😤

## 5.2　金属のフェルミ面

$\mathbf k$ 空間でエネルギーが $E_F$ となる曲面；$T=0$ では占有状態と非占有状態を厳密に分ける境界面である。

Chap. 4 で見たように、Bloch 電子の力学的性質は等エネルギー面の形に強く依存する。 金属中の伝導電子は<u>高度に縮退</u>しているため、外場があるとき占有状況が変わるのはフェルミ面近傍の状態だけである。

絶縁体、非縮退半導体：化学ポテンシャル $\mu$ はちょうど禁制帯の中にある。 厳密には禁制帯には電子の許容状態がないので、Fermi 面という概念は意味を失う；絶縁体 or 非縮退半導体を扱うときは、通常、伝導帯の底付近 or 価電子帯の頂上付近の等エネルギー面を用いる。

### 5.2.1　金属の Fermi 面の作図：ハリソンの作図法（Harrison construction）

擬ポテンシャル法 $\to$ ほぼ自由な電子近似がよく成り立てば、電子 $\simeq$ 自由電子。

W. A. Harrison：理論計算を使わずに、自由電子 $\to$ Bloch 電子のフェルミ面を得る方法。

1.  電子と格子の相互作用が BZ 境界でエネルギーギャップを生み、バンド構造が形成される；

2.  格子の周期ポテンシャルにより、等エネルギー面は $\perp$ BZ 境界となる；

3.  フェルミ面が囲む全体積は電子濃度だけで決まり、周期ポテンシャルの詳細にはよらない。

![図 42](/posts/solid-state-physics-note-3/fig_42.png)

*図中の表記：正方点阵 = 正方格子、费米面半径 = フェルミ面の半径、简约能区图示 = 還元ゾーン形式*

![図 43](/posts/solid-state-physics-note-3/fig_43.png)

周期ゾーン形式（各パネルは $3\times3$ 個の 1BZ）

$k_F=(3\pi^2n)^{1/3}$ はフェルミ面の半径である。

Harrison は自由電子のフェルミ面を描くより直接的な手順を与えた：各逆格子点を中心に半径 $k_F$ の球を描く。 $\ge1$ 個の球の内部にある：1BZ の占有状態；$\ge2$ 個の球の内部にある：2BZ の占有状態；……

実際のフェルミ面は自由電子の場合に比べてゆがむ：フェルミ面は $\perp$ 境界となり、尖った角は丸められる。

フェルミ面の<u>形</u>は還元ゾーン形式で表せるが、その<u>連結性</u>は周期ゾーン形式で表せる。

### 5.2.2　実際の金属のフェルミ面

① **アルカリ金属.** bcc 構造で、単位胞に価電子は 1 個だけ；格子定数を $a$ とすると $n=2/a^3$、よって $k_F=(3\pi^2n)^{1/3}=0.620\,\dfrac{2\pi}{a}$。 bcc の 1BZ は菱形十二面体で、内接球の半径は $0.707\,\dfrac{2\pi}{a}$。 したがってフェルミ面は完全に 1BZ 内に含まれ、実際にはわずかに変形している。

② **アルカリ土類金属.** fcc 構造で、単位胞あたり価電子 2 個（$n$ がより大きい）。フェルミ球は 1BZ の外へはみ出し、2BZ にまで達する。

③ **3 価金属.** Al、fcc 構造で、フェルミ球は 1BZ の外へはみ出し、3、4 BZ ではばらばらに分断される。

④ **貴金属.**

Cu：fcc 構造で、各基本単位胞は 4s 電子を 1 個だけ含み、$k_F=0.782\,\Big(\dfrac{2\pi}{a}\Big)$； 1BZ は 14 面体で、内接球の半径は $\dfrac{\sqrt3}{2}\Big(\dfrac{2\pi}{a}\Big)$。

実際にはゆがみが大きく、多重連結のフェルミ面となる：\[111\] 方向に円柱状の突起（ネック）が引き出される。

![図 44](/posts/solid-state-physics-note-3/fig_44.png)

**共有結合.** atom $a$：$\chi_a(\mathbf r)=\sum_nA_{an}\Phi_{an}(\mathbf r)$；2 atom：$\psi(\mathbf r)=C_a\chi_a(\mathbf r-\mathbf R_a)+C_b\chi_b(\mathbf r-\mathbf R_b)$。

p 軌道：

$$
\Phi_{px}(\mathbf r)=\frac xr f_p(r),\quad \Phi_{py}(\mathbf r)=\frac yr f_p(r),\quad \Phi_{pz}(\mathbf r)=\frac zr f_p(r),
$$

$$
\chi(\mathbf r)=\alpha\Phi_{px}(\mathbf r)+\beta\Phi_{py}(\mathbf r)+\gamma\Phi_{pz}(\mathbf r)=\frac{\mathbf n\cdot\mathbf r}{r}f_p(r).
$$

![図 45](/posts/solid-state-physics-note-3/fig_45.png)

強い結合（strong bond）：

![図 46](/posts/solid-state-physics-note-3/fig_46.png)

さらに s 軌道と p 軌道の線形結合も考える必要がある：$f_s(r)+\Phi_{ps}(r)\ \to$

![図 47](/posts/solid-state-physics-note-3/fig_47.png)

$\sigma$ 結合：$\chi(\mathbf r)=A_sf_s(r)+A_p\dfrac{\mathbf n\cdot\mathbf r}{r}f_p(r)$、例えば

$$
\chi_1(\mathbf r)=A_sf_s(r)+\frac{A_p}{\sqrt3}(x+y+z)\frac{f_p(r)}{r},
$$

$\chi_2(\mathbf r),\chi_3(\mathbf r),\chi_4(\mathbf r)$：$(x,y,z)$ の前の符号を順に $(-,-,+)$、$(+,-,-)$、$(-,+,-)$ とする。

## 5.3　フェルミ面の実験的決定

### 5.3.1　サイクロトロン共鳴

§4.10：$\mathbf B$ 場中で $\mathbf k$ 空間の軌跡はフェルミ面と $\mathbf B$ に垂直な平面との交線であり、閉軌道のサイクロトロン振動数は $\omega_c=\dfrac{eB}{m_c^*}$ である。

サイクロトロン共鳴法：$\mathbf B$ 場 $+$ <u>マイクロ波場</u> $\to$ 共鳴によって振動数を観測する。 マイクロ波の $f$ を固定し、$B$ を変えて共鳴させる：場から急速にエネルギーを吸収し、ある Landau 準位からより高い別の Landau 準位へ遷移する。

条件：

1.  試料が純粋であること。さもないと不純物のせいで一周期を走りきれない；

2.  低温で $B$ が十分大きいこと：はっきりした吸収ピークを見るには $\omega_c\tau\gg1$ で、何周期か走れる必要がある。 室温の通常の金属では $\tau\sim10^{-14}$ s なので $B\gg10^2$ T が必要；$T\sim4$ K でも $B\sim10$ T が必要！

まだ困難がある：**表皮効果**（skin effect） $\to$ 侵入長が小さく、場を電子と結合させられない（周囲の電子気体による遮蔽効果）。 **克服法**：M. Y. Azbel、E. A. Kaner による、磁場を表面に平行にかける方法。

![図 48](/posts/solid-state-physics-note-3/fig_48.png)

*図中の表記：表面 = 表面、微波） = マイクロ波）*

電子が表面から遠く離れていても、軌跡が $(0,\delta)$ の範囲を通過するときにちょうど電場と同位相であれば、マイクロ波場のエネルギーを吸収する： 電場の 1 周期 $\to$ 同位相；電場の 2 周期 $\to$ 同位相；……；電場の $n$ 周期、すなわち $nT_{rf}=T_c$。これは一連の振動数に対応し、 ピークには共鳴振動数 $\omega_c$ が含まれる。$\omega_{rf}$：マイクロ波の振動数とすると、

> **【アズベル–カナー共鳴（Azbel–Kaner resonance）】**
> 
> $$\omega_{rf}=n\omega_c=n\frac{eB}{m^*},\qquad \frac1B=n\frac{e}{m^*\omega_{rf}} .$$
>

![図 49](/posts/solid-state-physics-note-3/fig_49.png)

*図中の表記：表面电阻 = 表面抵抗*

§4.10 でも述べたように、**極値軌道だけが安定である**（位相が打ち消し合い、極値付近でのみ強め合う）$\to$ 観測される共鳴はほぼ極値の寄与である。

e.g. Cu：$[100]$ では極値軌道が一つしかないので共鳴は 1 個だけ；$[111]$ には極値軌道が 2 つある；$[110]$ では「ドッグボーン」形の軌道。 $\mathbf B$ の向きを変えれば、フェルミ面のおおよその情報が得られる。

### 5.3.2　de Haas–van Alphen 効果

**ド・ハース–ファン・アルフェン効果**（de Haas–van Alphen effect）。 サイクロトロン共鳴 $\to$ フェルミ面のおおまかな情報しか与えない；de Haas–van Alphen $\to$ 極値軌道の面積： 金属の磁化率が<u>外部磁場の変化とともに振動する</u>。起源：外部磁場中での電子軌道の量子化。

<u>2 次元自由電子</u>：$N$ 個の電子、一辺 $L$ の正方形試料。磁場をかけると、電子の $\mathbf k$ 空間軌道が<u>量子化</u>され、一連の Landau 環に縮退する：

$$
\begin{aligned} &\text{Landau 環のエネルギー}\ E_n=\Big(n+\frac12\Big)\hbar\omega_c,\quad \omega_c=\frac{eB}{m^*};\\ &\text{縮退度}\ D=\frac{e}{\pi\hbar}BL^2;\qquad \text{環の面積}\ A_n=\frac{2\pi eB}{\hbar}\Big(n+\frac12\Big). \end{aligned}
$$

$B$ を増やしていくと、特異な性質をもつ一連の<u>特定の磁場値</u>が見られる： 磁場 $B_n$ で、ゼロ磁場の Fermi エネルギーがちょうど第 $n$、$n+1$ Landau 準位の間にあり、しかも $n$ 以下の Landau 準位がすべて満たされ、部分的に満たされた準位がないとすると、

$$
D_nn=N,\qquad D_n=\frac{e}{\pi\hbar}B_nL^2 ,
$$

$n$ 個の $D$ 重縮退準位がちょうど完全に満たされる。このとき電子系の全エネルギーはゼロ磁場のときとちょうど同じである。 各 Landau 環の面積は $A_n=\dfrac{2\pi eB}{\hbar}\Big(n+\dfrac12\Big)$、環の間の面積は $\Delta A=\dfrac{2\pi eB}{\hbar}$ で、

$$
2\cdot\Delta A\cdot\Big(\frac{L}{2\pi}\Big)^2=D ,
$$

これは大雑把なもので、最初は $\tfrac12$ から始まり、$N$ が非常に大きいのでよい近似である；環と環の間の状態がすべて一つの環（円周）上に縮退するとみなす。

![図 50](/posts/solid-state-physics-note-3/fig_50.png)

*図中の表記：环 = 環*

$B$ が増えると Landau 環は外側へ広がり、$E_F$ 以下の Landau 準位の数は減り続け、縮退度は増える。

磁場 $B_{n-\frac12}$ のとき、第 $n$ Landau 準位がちょうど $E_F$ に等しくなる：第 $n$ Landau 環が $E_F$ の等エネルギー面と重なり、

$$
D_{n-\frac12}\Big(n-\frac12\Big)=N,\qquad D_{n-\frac12}=\frac{e}{\pi\hbar}B_{n-\frac12}L^2 .
$$

このとき電子系の全エネルギーは極大に達する。ゼロ磁場の場合と比べて、$E_F$ 近くの電子のエネルギーが高くなるからである。

さらに磁場を $B_{n-1}$ まで増やすと、$E_F$ は $n$、$n-1$ 準位の間に来て、電子系の全エネルギーは再びゼロ磁場と同じになり、極小に達する： $D_{n-1}(n-1)=N$、$D_{n-1}=\dfrac{e}{\pi\hbar}B_{n-1}L^2$、……

まとめると、$B$ の増加とともに Landau 環が次々と Fermi 面を横切り、全エネルギーは振動する。その周期は隣り合う軌道の増分で決まる：この 2 つの軌道の $\mathbf k$ 空間での面積はいずれもフェルミ面の面積に等しいので、

$$
A_n=\frac{2\pi eB_n}{\hbar}\Big(n+\frac12\Big)=S_F,\qquad A_{n-1}=\frac{2\pi eB_{n-1}}{\hbar}\Big(n-\frac12\Big)=S_F,
$$

したがって $S_F\Big(\dfrac1{B_n}-\dfrac1{B_{n-1}}\Big)=\dfrac{2\pi e}{\hbar}$。

> **【dHvA 振動の周期】**
>
> 振動は $1/B$ について等間隔の周期をもつ：$U\sim\dfrac1B$ の周期振動、
> 
> $$\Delta\Big(\frac1B\Big)=\frac{2\pi e}{\hbar S_F}.$$
>
> 絶対零度では、磁化 $M=-\dfrac{\partial F}{\partial B}=-\dfrac{\partial U}{\partial B}$ は $\dfrac1B$ を変数として振動する；磁化率 $\chi=\mu_0M/B$ も磁場とともに振動する。
>

3D の場合、この振動は Fermi 面上の極値軌道で決まる。 de Haas–van Alphen 効果 $\to$ $\chi\sim\dfrac1B$ の周期 $T_{1/B}=\dfrac{2\pi e}{\hbar S_F}$ を求めれば、フェルミ面の面積 $S_F$（一般には極値軌道のもの）が得られる。

実験条件：

1.  $\omega_c\tau\gg1$：衝突が軌道の確定と量子化を壊さないこと；

2.  $\hbar\omega_c\gg k_BT$：低温であること。Landau 環が Fermi 面から離れる際に、熱励起で Fermi 面がぼやけないようにする。

上記の方法で測れるのは閉軌道の情報だけであり、開軌道は高磁場の磁気抵抗を用いて測定できる。

## 5.4　輸送現象

現象論的な関係：

$$
\underbrace{\mathbf J_u=-\kappa\nabla T,\qquad \mathbf J_n=-D\nabla n,\qquad \mathbf J_e=-\sigma\nabla\varphi}_{\text{（}\mathbf J_e\text{：電気伝導）}}\ \longrightarrow\ \text{拡散過程は必ず頻繁な衝突を伴う}.
$$

### 5.4.1　非平衡分布関数

電気伝導の問題を例にとる。§4.11 ではドリフト速度モデルで説明した。より厳密な伝導の公式は

$$
\mathbf J_e=-\frac{2e}{(2\pi)^3}\int\underbrace{\mathbf v(\mathbf k)}_{\text{群速度}}\underbrace{f(\mathbf k)}_{\text{}k\text{ 空間での分布}}d^3k .
$$

① $f(\mathbf k)$ が $\mathbf E$ 場の影響を受けず、平衡分布のままだとすると（きわめて不合理な仮定）：$\mathbf E$ が $\mathbf k$ 空間の分布に影響しないと仮定すれば、

$$
f_0(E(\mathbf k),T)=\frac{1}{e^{[E(\mathbf k)-\mu]/k_BT}+1},
$$

すると $f_0(\mathbf k)=f_0(-\mathbf k)$。$\mathbf v(\mathbf k)=\dfrac1\hbar\nabla_{\mathbf k}E(\mathbf k)$ より $\mathbf v(\mathbf k)=-\mathbf v(-\mathbf k)$ であり、平衡状態では $\mathbf J_e=0$。

② 実際には、$\mathbf E$ 場のもとで電子は $\mathbf k$ 空間をドリフトし $\dot{\mathbf k}=-\dfrac{e\mathbf E}{\hbar}$、非平衡分布関数は $f(\mathbf k,T)\neq f(-\mathbf k,T)$ となる。 外場がバンド構造を変えなければ $\mathbf v(\mathbf k)=-\mathbf v(-\mathbf k)$ であり、このとき $\mathbf J_e\neq0$ （$\mathbf J_e\neq0$ の起源をごく定性的に説明すると：$\mathbf E$ 場が分布の対称性を壊す）。

厳密な周期ポテンシャル $\to$ $\dot{\mathbf k}=-e\mathbf E/\hbar$ $\to$ Bloch 振動を起こすだけで、抵抗は生じない。

**抵抗の起源**：結晶中の非周期的な要因

1.  格子振動によってフォノンが電子をランダムに散乱する、$\sim$ 温度 $T$；

2.  格子欠陥・不純物による電子のランダムな散乱。

伝導過程：

- **外場による加速** $\to$ 純粋に力学的な過程で、<u>不可逆な要因はない</u>：電場を取り去っても、分布関数はひとりでに平衡に向かわない；

- **ランダムな散乱** $\to$ 不可逆：エネルギーが散逸し、系は平衡に向かう。

まとめると、ドリフト $+$ 衝突 $\to$ 系を定常状態に向かわせる $\to$ 非平衡定常分布関数。

### 5.4.2　Boltzmann Eq.

$f(\mathbf k)$ にどう作用するかを説明する：分布関数 $f(\mathbf k)$ を求めたい $\leftarrow$ ドリフト、衝突。 前提：平衡に近い過程、局所平衡近似 $\tau\ll\Delta t\ll T$。

$$
\frac{\partial f}{\partial t}=\Big(\frac{\partial f}{\partial t}\Big)_{\text{ドリフト}}+\Big(\frac{\partial f}{\partial t}\Big)_{\text{衝突}} .
$$

① **ドリフト.** $f(\mathbf k,\mathbf r,t)$ を位相空間の流体密度とみなし、$\dfrac{d\mathbf k}{dt}$、$\dfrac{d\mathbf r}{dt}$ を $\mathbf k$、$\mathbf r$ 座標に沿ったドリフト速度成分とする。流体の連続の方程式から

$$
\begin{aligned} \Big(\frac{\partial f}{\partial t}\Big)_{\text{drift}} &=-\nabla_{\mathbf k}\cdot\Big[\underbrace{f\frac{d\mathbf k}{dt}}_{k\text{ 流れ}}\Big]-\nabla_{\mathbf r}\cdot\Big[\underbrace{f\frac{d\mathbf r}{dt}}_{r\text{ 流れ}}\Big]\\ &=-\frac{d\mathbf k}{dt}\cdot\nabla_{\mathbf k}f-\frac{d\mathbf r}{dt}\cdot\nabla_{\mathbf r}f-f\,\nabla_{\mathbf k}\cdot\frac{d\mathbf k}{dt}-f\,\nabla_{\mathbf r}\cdot\frac{d\mathbf r}{dt}. \end{aligned}
$$

$\nabla_{\mathbf k}\cdot\Big(\dfrac{d\mathbf k}{dt}\Big)=\dfrac{d}{dt}(\nabla_{\mathbf k}\cdot\mathbf k)\equiv0$、$\nabla_{\mathbf r}\cdot\Big(\dfrac{d\mathbf r}{dt}\Big)=\dfrac{d}{dt}(\nabla_{\mathbf r}\cdot\mathbf r)\equiv0$（$\nabla$ と $\dfrac{d}{dt}$ は互いに独立）であるから、

$$
\Big(\frac{\partial f}{\partial t}\Big)_{d}=-\frac{d\mathbf k}{dt}\cdot\nabla_{\mathbf k}f-\frac{d\mathbf r}{dt}\cdot\nabla_{\mathbf r}f ,
$$

これは 2 回の衝突の間の純粋に力学的なふるまいを記述し、不可逆な要因はない。

② **衝突.** 衝突は不可逆過程に対応し、系を平衡へと向かわせる。フォノン or 不純物散乱 $\to$ 粒子を $\mathbf k$ 状態から $\mathbf k'$ 状態へ遷移させうる。 $\theta(\mathbf k,\mathbf k')$、$\theta(\mathbf k',\mathbf k)$ を単位時間あたりの $\mathbf k\to\mathbf k'$、$\mathbf k'\to\mathbf k$ の散乱確率とし、スピンは変わらないと仮定する。

1.  単位時間に $\mathbf k$ から同じスピンのすべての $\mathbf k'$ 状態へ散乱される、**正味の減少確率**：

$$
a=\frac{1}{(2\pi)^3}\int\underbrace{f(\mathbf k,\mathbf r,t)}_{\text{電子が }\mathbf k\text{ 状態にある}}\big[1-\underbrace{f(\mathbf k',\mathbf r,t)}_{\text{電子が }\mathbf k'\text{ 状態にある}}\big]\theta(\mathbf k,\mathbf k')\,d\mathbf k' ,
$$

$\dfrac{2}{(2\pi)^3}$ ではない：同じスピンの状態間の遷移だけを考えるからである。

2.  単位時間に $\mathbf k'\to\mathbf k$ によって正味に増える確率：

$$
b=\frac{1}{(2\pi)^3}\int f(\mathbf k',\mathbf r,t)\big[1-f(\mathbf k,\mathbf r,t)\big]\theta(\mathbf k',\mathbf k)\,d\mathbf k' .
$$

すると $\Big(\dfrac{\partial f}{\partial t}\Big)_{\text{collision}}=b-a$。① drift と ② collision を合わせると：

> **【Boltzmann 方程式】**
> 
> $$\frac{\partial f}{\partial t}=-\frac{d\mathbf k}{dt}\cdot\nabla_{\mathbf k}f-\frac{d\mathbf r}{dt}\cdot\nabla_{\mathbf r}f+b-a ,$$
>
> これが分布関数の時間変化を記述する Boltzmann Eq. である。定常問題では $\dfrac{\partial f}{\partial t}=0\ \to\ \dfrac{d\mathbf k}{dt}\cdot\nabla_{\mathbf k}f+\dfrac{d\mathbf r}{dt}\cdot\nabla_{\mathbf r}f=b-a$。
>

ここで $\dfrac{d\mathbf k}{dt}=\dfrac{\mathbf F}{\hbar}$（$k$ 空間の流速場）、$\dfrac{d\mathbf r}{dt}=\mathbf v$、

$$
\nabla_{\mathbf k}f=\nabla_{\mathbf k}E(\mathbf k)\frac{\partial f}{\partial E},\qquad \nabla_{\mathbf r}f=\underbrace{\nabla_{\mathbf r}T}_{\text{温度勾配}}\frac{\partial f}{\partial T}+\underbrace{\nabla_{\mathbf r}\mu}_{\text{化学ポテンシャル勾配}}\frac{\partial f}{\partial\mu}.
$$

純粋な電気伝導の問題を考える $\to$ $\nabla_{\mathbf r}T=0$、$\nabla_{\mathbf r}\mu=0$、$\mathbf F=-e\mathbf E$。すると定常方程式は

$$
-\frac{e\mathbf E}{\hbar}\cdot\nabla_{\mathbf k}f(\mathbf k)=b-a .
$$

## 5.5　金属の電気伝導率

Boltzmann Eq. は複雑な積分微分方程式である $\to$ 現象論的な近似：

$$
\Big(\frac{\partial f}{\partial t}\Big)_c=b-a=-\frac{f-f_0}{\tau(\mathbf k)} .
$$

$\tau(\mathbf k)$ で collision が分布関数に与える影響を記述する：$\mathbf k$ ごとに回復の速さが異なる；空間的には依然として対称性があるので、$\mathbf r$ の関数ではない。 解：$f(t)-f_0=[f(0)-f_0]\exp[-t/\tau(\mathbf k)]$。

Cu 結晶：$T\sim10^2$ K で $\tau\sim10^{-13}$ s；$T\sim4$ K で $\tau\sim10^{-9}$ s。

### 5.5.2　電気伝導率の公式

緩和時間近似のもとでの定常 Boltzmann 方程式：

$$
\frac{e}{\hbar}\mathbf E\cdot\nabla_{\mathbf k}f(\mathbf k)=\frac{f-f_0}{\tau(\mathbf k)} .
$$

分布関数は明らかに電場 $\mathbf E$ に依存する。$|e\mathbf E a|$ が $E_F$ に比べて十分小さいとき（$a$ は格子定数）、$\mathbf E$ について $f$ をべき級数に展開できる：$f=f_0+f_1+f_2+\cdots$。 <u>さらに近似する</u>：線形項だけを残して $f=f_0+f_1$ とすると、

$$
f_1=\frac{e\tau(\mathbf k)}{\hbar}\mathbf E\cdot\nabla_{\mathbf k}f_0=\frac{e\tau(\mathbf k)}{\hbar}\mathbf E\cdot\nabla_{\mathbf k}E(\mathbf k)\Big(\frac{\partial f_0}{\partial E}\Big) =-e\tau(\mathbf k)\,\mathbf E\cdot\mathbf v(\mathbf k)\Big(-\frac{\partial f_0}{\partial E}\Big).
$$

したがって

$$
\begin{aligned} \mathbf J_e&=-\frac{2e}{(2\pi)^3}\int\mathbf v(\mathbf k)f(\mathbf k)\,d^3k =-\frac{2e}{(2\pi)^3}\Big[\underbrace{\int\mathbf v(\mathbf k)f_0(\mathbf k)\,d^3k}_{=0}+\int\mathbf v(\mathbf k)f_1(\mathbf k)\,d^3k\Big]\\ &=\frac{2e^2}{(2\pi)^3}\int\tau(\mathbf k)\,\mathbf v(\mathbf k)\,[\mathbf v(\mathbf k)\cdot\mathbf E]\Big(-\frac{\partial f_0}{\partial E}\Big)d\mathbf k . \end{aligned}
$$

$d\mathbf k=dS\,dk_\perp=\dfrac{dS}{|\nabla_{\mathbf k}E(\mathbf k)|}dE=\dfrac{dS\,dE}{\hbar|\mathbf v(\mathbf k)|}$ より、$d\mathbf k$ の積分を等エネルギー面上の積分に書き換えられる：

$$
\mathbf J_e=\frac{2e^2}{(2\pi)^3}\int\tau(\mathbf k)\,\mathbf v(\mathbf k)\,[\mathbf v(\mathbf k)\cdot\mathbf E]\Big(-\frac{\partial f_0}{\partial E}\Big)\frac{dS}{\hbar|\mathbf v(\mathbf k)|}dE .
$$

$-\dfrac{\partial f_0}{\partial E}\approx\delta(E-\mu)\approx\delta(E-E_F)$ であるから、上の積分はフェルミ面 $S_F$ 上だけで行えばよい。すなわち

$$
\mathbf J_e=\Big[\frac{2e^2}{(2\pi)^3}\frac1\hbar\int\tau(\mathbf k_F)\frac{\mathbf v(\mathbf k_F)\mathbf v(\mathbf k_F)}{|\mathbf v(\mathbf k_F)|}dS_F\Big]\cdot\mathbf E .
$$

したがって電気伝導率は

> **【電気伝導率の公式】**
> 
> $$\sigma=\frac{1}{4\pi^3}\frac{e^2}{\hbar}\int\tau(\mathbf k_F)\frac{\mathbf v(\mathbf k_F)\mathbf v(\mathbf k_F)}{|\mathbf v(\mathbf k_F)|}dS_F,\qquad \sigma_{\alpha\beta}=\frac{1}{4\pi^3}\frac{e^2}{\hbar}\int\tau(\mathbf k_F)\frac{v_\alpha(\mathbf k_F)v_\beta(\mathbf k_F)}{|\mathbf v(\mathbf k_F)|}dS_F,$$
>
> $\mathbf v(\mathbf k)=\frac1\hbar\nabla_{\mathbf k}E(\mathbf k)$。電気伝導率はフェルミ面（およびエネルギースペクトル / バンドの形）に依存する。
>

**等方的な場合.** フェルミ面が球面なら有効質量 $m^*$ は一つであり、$\tau(\mathbf k)$ は $\mathbf k$ の向きによらない。 したがって $v_\alpha v_\beta$ 以外の因子はすべて完全に対称で、$\sigma_{\alpha\beta}=0$（$\alpha\neq\beta$）、$\sigma_{\alpha\beta}\neq0$（$\alpha=\beta$）； さらに球対称性から $\sigma_{\alpha\alpha}\equiv\sigma_0$ はスカラーである：

$$
\sigma_0=\frac13(\sigma_{11}+\sigma_{22}+\sigma_{33})=\frac{1}{4\pi^3}\frac{e^2}{\hbar}\frac13\int\tau(k_F)v_F\,dS_F=\frac{1}{4\pi^3}\frac{e^2}{\hbar}\frac13\tau(k_F)v_F\,4\pi k_F^2 .
$$

$\underbrace{v_F=\dfrac{\hbar k_F}{m^*},\ k_F=(3\pi^2n)^{1/3}}_{\text{自由電子気体}}$ より、前の Chapter の結果 $\sigma_0=\dfrac{ne^2\tau(k_F)}{m^*}$ になる。ただ有効質量で置き換わっただけである。

## 5.6　緩和時間 $\tau(\mathbf k)$ と衝突確率 $\theta(\mathbf k,\mathbf k')$ の関係

$\tau$：現象論的；$\theta$：厳密。両者の関係は？一般には非常に複雑だが、等方的な弾性散射では明確な関係がある。

平衡状態では、衝突は平衡分布関数を変えない：（$\mathbf k$ 状態への）衝突による増加と減少は等しい、

$$
\theta(\mathbf k',\mathbf k)f_0(\mathbf k')[1-f_0(\mathbf k)]=\theta(\mathbf k,\mathbf k')f_0(\mathbf k)[1-f_0(\mathbf k')], \qquad\text{したがって}\quad \theta(\mathbf k',\mathbf k)\,e^{\frac{E(\mathbf k)-E(\mathbf k')}{k_BT}}=\theta(\mathbf k,\mathbf k').
$$

弾性散射 $E(\mathbf k)=E(\mathbf k')$ では $\theta(\mathbf k',\mathbf k)=\theta(\mathbf k,\mathbf k')$： **弾性散乱の場合のアンサンブルの詳細つり合いの原理**であり、QM では<u>遷移行列要素の 2 乗が等しい</u>ことに相当する。

さらに格子が等方的と仮定すると、$\theta(\mathbf k',\mathbf k)$ は $\mathbf k'$、$\mathbf k$ の向きによらず、$\mathbf k'$ と $\mathbf k$ のなす角 $\eta$ だけに依存する。したがって $\theta(\mathbf k',\mathbf k)=\theta(k,k',\eta)\,\delta_{k,k'}$、

$$
\Big(\frac{\partial f}{\partial t}\Big)_{\text{衝突}}=b-a=\frac{1}{(2\pi)^3}\int\theta(k',k,\eta)\,[f(\mathbf k')-f(\mathbf k)]\,\delta_{k,k'}\,d\mathbf k' .
$$

弱電場近似では $f(\mathbf k)=f_0+f_1(\mathbf k)$、

$$
\Big(\frac{\partial f}{\partial t}\Big)_{\text{衝突}}=\frac{1}{(2\pi)^3}\int\theta(k,k',\eta)\,[f_1(\mathbf k')-f_1(\mathbf k)]\,\delta_{k,k'}\,d\mathbf k' .
$$

緩和時間近似の定義式では、弱電場のもとで $\Big(\dfrac{\partial f}{\partial t}\Big)_{\text{衝突}}=-\dfrac{f_1(\mathbf k)}{\tau(\mathbf k)}$ となるので、比較すると

$$
\frac{1}{\tau(\mathbf k)}=\frac{1}{(2\pi)^3}\int\theta(k,k',\eta)\Big[1-\frac{f_1(\mathbf k')}{f_1(\mathbf k)}\Big]\delta_{k,k'}\,d\mathbf k' .
$$

さらに弱電場近似での Boltzmann 方程式の解

$$
f_1=-e\tau(\mathbf k)\,\mathbf E\cdot\mathbf v(\mathbf k)\Big(-\frac{\partial f_0}{\partial E}\Big)=\frac{e\tau(\mathbf k)\hbar}{m^*}\,\mathbf k\cdot\mathbf E\Big(\frac{\partial f_0}{\partial E}\Big)\qquad\text{（}\mathbf v(\mathbf k)=\hbar\mathbf k/m^*\text{ を用いた）},
$$

を $\tau\sim\theta$ の関係に代入する：

$$
\frac{1}{\tau(\mathbf k)}=\frac{1}{(2\pi)^3}\int\theta(k,k',\eta)\Big(1-\frac{\mathbf k'\cdot\mathbf E}{\mathbf k\cdot\mathbf E}\Big)\delta_{k',k}\,d\mathbf k' .
$$

$\mathbf E$ を $\mathbf k$ 空間の $\mathbf k_E$ 方向にとり、$\mathbf k$ と $\mathbf k'$ のなす角を $\eta$、$\mathbf k$、$\mathbf k'$ と $\mathbf E$ のなす角をそれぞれ $\alpha$、$\beta$ とする。 すると $\mathbf k'\cdot\mathbf E=k'E\cos\beta$、$\mathbf k\cdot\mathbf E=kE\cos\alpha$。

球面三角法の公式：$\cos\beta=\cos\alpha\cos\eta+\sin\alpha\sin\eta\cos\varphi$。

$\mathbf k$ を $z$ 軸、$\mathbf k_E$ の $xy$ 面への射影を $x$ 軸にとる（球座標）。被積分関数は<u>球対称</u>で、 $d\mathbf k'=k'^2\sin\eta\,d\eta\,d\varphi\,dk'$。

![図 51](/posts/solid-state-physics-note-3/fig_51.png)

すると緩和時間は次のように書き直せる

$$
\frac{1}{\tau(\mathbf k)}=\frac{1}{(2\pi)^3}\int\theta(k,k,\eta)\big(1-\cos\eta-\underbrace{\tan\alpha\sin\eta\cos\varphi}_{\text{}\varphi\text{ について積分すると 0}}\big)k^2\sin\eta\,d\eta\,d\varphi ,
$$

$$
\Longrightarrow\quad\frac{1}{\tau(\mathbf k)}=\frac{2\pi}{(2\pi)^3}\int\theta(k,k,\eta)(1-\cos\eta)\,k_F^2\sin\eta\,d\eta .
$$

> **【緩和時間と散乱確率】**
>
> 緩和時間は、すべての散乱過程の散乱確率の<u>重み付き積分</u>に<u>反比例</u>する。重み因子は $(1-\cos\eta)$ で、$\eta$ は散乱角である。

重み因子は $\Big(1-\dfrac{\mathbf k'\cdot\mathbf E}{\mathbf k\cdot\mathbf E}\Big)$（散乱された電子が電場方向に失う運動量の割合）に由来する；$\mathbf k$ と $\mathbf k_E$ が同じ向きのとき $\Big(1-\dfrac{\mathbf k'\cdot\mathbf E}{\mathbf k\cdot\mathbf E}\Big)=1-\cos\eta$。したがって大角散乱（$\eta\to\pi$）が $\tau(\mathbf k)$ に大きく寄与する。 上でも $(1-\cos\eta)$ 因子が得られ、$\alpha$ ……は積分の中で消えた。

## 5.7　電子–フォノン相互作用と金属の抵抗率

5.5 $\to$ 現象論的な緩和時間によって、もともと自由電子、いまはバンド電子に対する金属の電気伝導率を修正した

$$
\sigma=\frac{ne^2\tau(k_F)}{m^*}\ \text{（すなわち有効質量とおく）},\qquad \text{抵抗率}\ \rho=\frac{m^*}{ne^2}\frac{1}{\tau(k_F)} ,
$$

ただし $\tau(k_F)$ は現象論的なパラメータである。

5.6 $\to$ $\dfrac{1}{\tau(\mathbf k)}=\dfrac{2\pi}{(2\pi)^3}\int\theta(k,k,\eta)(1-\cos\eta)k_F^2\sin\eta\,d\eta$：さらに微視的な機構から $\tau(\mathbf k)$ を説明する。 等方性の仮定 $\theta(\mathbf k',\mathbf k)=\theta(k',k,\eta)$ を用いて積分を計算しやすくする**が、まだ $\theta$ が残っている**：**$\theta(\mathbf k',\mathbf k)$ をさらにどう解くか**？

抵抗の起源 $\left\{\begin{aligned}&\text{フォノン散乱}\ \to\ \text{温度に依存}\\&\text{不純物散乱}\ \to\ \text{温度によらない残留抵抗}\end{aligned}\right.$ （Cu の室温抵抗率の外挿）

### 5.7.1　時間変化する摂動ポテンシャル

$T=0$ では結晶の厳密な周期ポテンシャルは $V(\mathbf r)=\sum_lU(\mathbf r-\mathbf R_l)$ と書ける。$\mathbf R_l=\sum_il_i\mathbf a_i$、$U(\mathbf r-\mathbf R_l)$ は $\mathbf R_l$ にある局所的なイオンポテンシャルである。 $T\neq0$ では<u>格子振動</u>のために周期ポテンシャルからずれる：

$$
\hat H'=\sum_l\big[U(\mathbf r-\mathbf R_l-\mathbf u_l)-U(\mathbf r-\mathbf R_l)\big]\approx-\sum_l\mathbf u_l\cdot\nabla U\big|_{\mathbf r-\mathbf R_l}.
$$

簡単のため<u>単純格子</u>（単位胞に原子 1 個）のみを考えると、音響フォノンしかない。実数形で書くと：

$$
\mathbf u_l=A_q\hat{\mathbf e}\cos[\mathbf q\cdot\mathbf R_l-\omega(q)t]=\frac12A_q\hat{\mathbf e}\big[e^{i(\mathbf q\cdot\mathbf R_l-\omega(q)t)}+e^{-i(\mathbf q\cdot\mathbf R_l-\omega(q)t)}\big],
$$

$A_q$ は振幅、$\hat{\mathbf e}$ は振幅の方向：$\hat{\mathbf e}\perp\mathbf q$ は横波、$\hat{\mathbf e}\parallel\mathbf q$ は縦波。 具体的な $\mathbf u_l$ を $H'$ の式に代入すると、摂動ポテンシャルが得られる

$$
\hat H'=-\frac12A_qe^{-i\omega(q)t}\sum_le^{i\mathbf q\cdot\mathbf R_l}\,\hat{\mathbf e}\cdot\nabla U(\mathbf r-\mathbf R_l) -\frac12A_qe^{i\omega(q)t}\sum_le^{-i\mathbf q\cdot\mathbf R_l}\,\hat{\mathbf e}\cdot\nabla U(\mathbf r-\mathbf R_l).
$$

### 5.7.2　散乱確率 $\theta(\mathbf k',\mathbf k)$

摂動論より、時間依存摂動 $H'$ $\to$ 固有状態間の遷移が起こる。$\mathbf k$ 状態から $\mathbf k'$ 状態へ遷移する確率は（結果だけを示す）

$$
\begin{aligned} \theta(\mathbf k,\mathbf k')=\frac{2\pi^2}{\hbar}\Big\{&\Big|\Big\langle\mathbf k'\Big|-\frac A2\sum_le^{i\mathbf q\cdot\mathbf R_l}\hat{\mathbf e}\cdot\nabla U(\mathbf r-\mathbf R_l)\Big|\mathbf k\Big\rangle\Big|^2\delta[E(\mathbf k')-E(\mathbf k)-\hbar\omega(q)]\\ +&\Big|\Big\langle\mathbf k'\Big|-\frac A2\sum_le^{-i\mathbf q\cdot\mathbf R_l}\hat{\mathbf e}\cdot\nabla U(\mathbf r-\mathbf R_l)\Big|\mathbf k\Big\rangle\Big|^2\delta[E(\mathbf k')-E(\mathbf k)+\hbar\omega(q)]\Big\}. \end{aligned}
$$

① **エネルギー保存**（$\mathbf k\to\mathbf k'$）。遷移条件：$E(\mathbf k')=E(\mathbf k)\pm\hbar\omega(q)$、$+$：フォノン吸収；$-$：フォノン放出。 Debye 理論によればフォノンの最大エネルギーは $k_B\Theta_D\approx0.03$ eV であり、散乱は主に Fermi 面付近で起こる（$E< E_F$ の状態はすべて占有されているため）。一方 $E_F\sim5$ eV $\gg k_B\Theta_D$ なので、弾性散乱とみなせる。

② **運動量保存.** 吸収と放出の行列要素を計算すると $\to$ <u>運動量保存条件</u>が得られる（phonon–phonon 相互作用とよく似ているが、量子的な観点から出発する）：

$$
\frac{A_q}{2}\Big\langle\mathbf k'\Big|\sum_le^{\pm i\mathbf q\cdot\mathbf R_l}\hat{\mathbf e}\cdot\nabla U(\mathbf r-\mathbf R_l)\Big|\mathbf k\Big\rangle,\qquad |\mathbf k\rangle=e^{i\mathbf k\cdot\mathbf r}u_{\mathbf k}(\mathbf r)\ \text{は Bloch 波}.
$$

したがって行列要素は

$$
\begin{aligned} &\frac{A_q}{2}\sum_le^{\pm i\mathbf q\cdot\mathbf R_l}\int e^{-i(\mathbf k'-\mathbf k)\cdot\mathbf r}u_{\mathbf k'}^*(\mathbf r)u_{\mathbf k}(\mathbf r)\,\hat{\mathbf e}\cdot\nabla U(\mathbf r-\mathbf R_l)\,d\mathbf r\\ ={}&\frac{A_q}{2}\Big(\underbrace{\sum_le^{-i(\mathbf k'-\mathbf k\mp\mathbf q)\cdot\mathbf R_l}}\Big)\Big(\hat{\mathbf e}\cdot\int e^{-i(\mathbf k'-\mathbf k)\cdot\boldsymbol\xi}u_{\mathbf k'}^*(\boldsymbol\xi)u_{\mathbf k}(\boldsymbol\xi)\,\nabla U(\boldsymbol\xi)\,d\boldsymbol\xi\Big) =\frac{A_q}{2}\hat{\mathbf e}\cdot\mathbf I_{\mathbf k'\mathbf k}\,\delta_{\mathbf k'-\mathbf k\mp\mathbf q,\mathbf K_n}, \end{aligned}
$$

$$
\mathbf I_{\mathbf k'\mathbf k}=N\int e^{-i(\mathbf k'-\mathbf k)\cdot\boldsymbol\xi}u_{\mathbf k'}^*(\boldsymbol\xi)u_{\mathbf k}(\boldsymbol\xi)\,\nabla U(\boldsymbol\xi)\,d\boldsymbol\xi,\qquad \text{ただし}\ \frac1N\sum_le^{-i(\mathbf k'-\mathbf k\mp\mathbf q)\cdot\mathbf R_l}=\delta_{\mathbf k'-\mathbf k\mp\mathbf q,\mathbf K_n}.
$$

こうして準運動量保存条件 $\mathbf k'=\mathbf k\pm\mathbf q+\mathbf K_n$（$+$：フォノン吸収；$-$：フォノン放出）が得られる。 $\mathbf I_{\mathbf k'\mathbf k}$ は $\nabla U$ に比例する：金属では $U$ がなだらかで $\nabla U$ が比較的小さいので、散乱は弱く、電気伝導率は大きい。

③ **正常（N）過程と反転（U）過程.**

1. **N 過程**：$\mathbf K_n=0$、すなわち $\mathbf k'=\mathbf k\pm\mathbf q$ で、$\mathbf k',\mathbf k,\mathbf q$ はいずれも 1BZ 内にある。この過程は小角散乱に対応し、

$$
q=|\mathbf k_F'-\mathbf k_F|=2k_F\sin\frac\eta2 .
$$

![図 52](/posts/solid-state-physics-note-3/fig_52.png)

*図中の表記：几乎仅在 = ほぼ…のみ、面附近 = 面の付近*

原子 1 個に電子 1 個が対応し、$n$ は同じ：<u>単純な 1 価金属</u>では、自由電子モデルより $k_F=(3\pi^2n)^{1/3}$、Debye モデルでは最大フォノン波数 $q_D=(6\pi^2n)^{1/3}$ なので、$\dfrac{k_F}{q_D}\approx\Big(\dfrac12\Big)^{1/3}$。 N 過程では $q\le q_D$ $\to$ $\eta\le2\arcsin2^{-2/3}$：散乱角の制限範囲（ごく粗い見積もり）。

2. **U 過程**：$\mathbf K_n\neq0$、$\mathbf k'=\mathbf k\pm\mathbf q+\mathbf K_n$ で、このとき $\mathbf k'-\mathbf k$ は 1BZ の外にあり、大角散乱に対応する。 さらにフェルミ面が BZ 境界に近いときは、ごく小さな $\mathbf q$ でも散乱を起こしうる。

![図 53](/posts/solid-state-physics-note-3/fig_53.png)

ゾーン境界での 2 つのフェルミ球の最小間隔 $q_{\min}$ は、U 過程を起こす最小のフォノン波数 $q_{\min}$ とエネルギー $\hbar\omega_{\min}$ に対応する。 したがって温度 $T<\hbar\omega_{\min}/k_B$ では、熱励起で対応するフォノンエネルギーを与えられず、U 過程は凍結される。

以上をまとめると、フォノン $\mathbf q$ が関与する散乱の散乱確率は次のように書ける

$$
\theta(\mathbf k',\mathbf k,\mathbf q)_\pm=\frac{\pi^2}{2\hbar}|A_q|^2\,|\hat{\mathbf e}\cdot\mathbf I_{\mathbf k\mathbf k'}|^2\,\delta[E(\mathbf k')-E(\mathbf k)\mp\hbar\omega(q)]\,\delta_{\mathbf k'-\mathbf k\mp\mathbf q,\mathbf K_n},
$$

$+$：フォノン吸収；$-$：フォノン放出。

### 5.7.3　抵抗率の温度依存性

上の議論の最終結果は

$$
\theta(\mathbf k',\mathbf k,\mathbf q)_\pm=\frac{\pi^2}{2\hbar}\underbrace{|A_q|^2\,|\hat{\mathbf e}\cdot\mathbf I_{\mathbf k\mathbf k'}|^2}_{\text{まだ議論の余地あり}}\,\delta[E(\mathbf k')-E(\mathbf k)\mp\hbar\omega(q)]\,\delta_{\mathbf k'-\mathbf k\mp\mathbf q,\mathbf K_n}.
$$

以下の議論は等方的、ほぼ弾性散乱、N 過程に限る——温度が比較的低い場合に相当する。

単純格子 $\to$ 単位胞 1 つに原子 1 個、3D $\Rightarrow$ $3N$ 個の音響フォノン（横波 2、縦波 1）。振動モードは直交するので、各振動モードの影響を別々に計算できる。

**任意の一つの振動モードについて**：振幅 $|A_q|^2$ は温度に依存し、基準モードの平均エネルギーから見積もる：

$$
T=\sum_l\frac12m\dot u_l^2=\sum_l\frac m2A_q^2\omega^2(q)\sin^2[\mathbf q\cdot\mathbf R_l-\omega(q)t],\qquad \langle T\rangle=\frac N4m|A_q|^2\omega^2(q)=\frac12\langle n(q)\rangle\hbar\omega(q),
$$

したがって

$$
{}|A_q|^2=\frac{2\hbar\langle n(q)\rangle}{Nm\omega(q)},\qquad \langle n(q)\rangle=\frac{1}{e^{\hbar\omega(q)/k_BT}-1}\ \text{（平均占有数）}.
$$

（さらに極端に簡略化した Model を使う）Debye Model：縦波と横波の波速の違い $\big(\frac{d\omega}{dq}\big)$ を無視し、$\omega(q)=\bar cq$。すると

$$
\theta(\mathbf k,\mathbf k',\mathbf q)=\frac{\pi^2}{Nm\bar c^2}\Big|\hat{\mathbf e}\cdot\frac{\mathbf I_{\mathbf k\mathbf k'}}{|\mathbf q|}\Big|^2\langle n(q)\rangle\,\omega(q)\,\delta_{\mathbf k_F'-\mathbf k_F,\pm\mathbf q}\,\delta[E(\mathbf k')-E(\mathbf k)] .
$$

**ここですべての格子波の振動モードを考慮に入れる**（横波 2、縦波 1 で、$\mathbf q$ 空間で積分する。各フォノンモードは一様に分布する）：

$$
\theta(\mathbf k,\mathbf k')=\frac{3}{(2\pi)^3}\frac{\pi^2}{Nm\bar c^2}\int\Big|\hat{\mathbf e}\cdot\frac{\mathbf I_{\mathbf k\mathbf k'}}{|\mathbf q|}\Big|^2\langle n(q)\rangle\,\omega(q)\,\delta_{\mathbf k_F'-\mathbf k_F,\pm\mathbf q}\,\delta[E(\mathbf k')-E(\mathbf k)]\,d^3q .
$$

さらに $\dfrac{1}{\tau(\mathbf k)}=\dfrac{1}{(2\pi)^2}\int\theta(k,k,\eta)(1-\cos\eta)k_F^2\sin\eta\,d\eta$ より、

$$
\begin{aligned} \frac{1}{\tau(\mathbf k)}&=\frac{1}{(2\pi)^2}\frac{3}{(2\pi)^3}\frac{\pi^2}{Nm\bar c^2}\int d\mathbf k'\int d\mathbf q\,\Big|\hat{\mathbf e}\cdot\frac{\mathbf I_{\mathbf k\mathbf k'}}{|\mathbf q|}\Big|^2\langle n(q)\rangle\,\omega(q)(1-\cos\eta)\,\delta_{\mathbf k_F'-\mathbf k_F,\pm\mathbf q}\,\delta[E(\mathbf k')-E(\mathbf k)]\\ &\overset{\text{$k'$ 積分を $E'$ 積分に置き換え}}{=}\frac{1}{(2\pi)^2}\frac{3}{(2\pi)^3}\frac{\pi^2}{Nm\bar c^2} \iiint\Big|\hat{\mathbf e}\cdot\frac{\mathbf I_{\mathbf k\mathbf k'}}{|\mathbf q|}\Big|^2\langle n(q)\rangle\,\omega(q)(1-\cos\eta)\,\delta_{\mathbf k_F'-\mathbf k_F,\pm\mathbf q}\,\delta[E'-E]\\ &\hspace{14em}\times\underbrace{2\pi\sin\eta\,k'^2\Big(\frac{dE'}{dk'}\Big)^{-1}d\eta\,dE'}\,dq\\ &=\frac{3}{(2\pi)^4}\frac{\pi^2}{Nm\bar c^2}k_F^2\Big(\frac{dE'}{dk'}\Big)^{-1}_{k_F}\int\Big|\hat{\mathbf e}\cdot\frac{\mathbf I_{\mathbf k\mathbf k'}}{|\mathbf k_F'-\mathbf k_F|}\Big|^2\langle n(\mathbf k_F'-\mathbf k_F)\rangle\,\omega(\mathbf k_F'-\mathbf k_F)(1-\cos\eta)\sin\eta\,d\eta . \end{aligned}
$$

以下、高温と低温の極限を議論する：$\mathbf I_{\mathbf k\mathbf k'}\sim\nabla U$、$|\mathbf k_F'-\mathbf k_F|\approx\dfrac1a$（$a$ は単位胞のサイズ）なので、$\dfrac{\mathbf I_{\mathbf k\mathbf k'}}{|\mathbf k_F'-\mathbf k_F|}\approx a\nabla U$ はおよそ eV のオーダーで、**大まかには**散乱角にはあまり依存しない。

① **高温極限.** $\langle n(\mathbf k_F'-\mathbf k_F)\rangle=\dfrac{1}{e^{\hbar\omega(\mathbf k_F'-\mathbf k_F)/k_BT}-1}\approx\dfrac{k_BT}{\hbar\omega(\mathbf k_F'-\mathbf k_F)}$ を代入すると

$$
\frac{1}{\tau(k_F)}=\frac{3}{(2\pi)^4}\frac{\pi^2}{Nm\bar c^2}k_F^2\Big(\frac{dE}{dk}\Big)^{-1}_{k_F}\frac{k_BT}{\hbar}\underbrace{\int\Big|\hat{\mathbf e}\cdot\frac{\mathbf I_{\mathbf k\mathbf k'}}{|\mathbf k_F'-\mathbf k_F|}\Big|^2(1-\cos\eta)\sin\eta\,d\eta}_{\text{可能な散乱角について積分}} ,
$$

よって $\dfrac{1}{\tau(k_F)}\propto T$ であり、$\rho=\dfrac{m^*}{ne^2}\dfrac{1}{\tau(k_F)}$ より

> **【高温極限（U 過程なし）】**
>
> 抵抗率 $\rho\propto T$。

② **低温極限.**

$T\ll\Theta_D$ では、小さなフォノンしか散乱に関与できない $\to$ 散乱角 $\eta$ は小さい：

$$
1-\cos\eta\approx\frac12\eta^2,\quad \sin\eta\approx\eta,\quad \omega=\bar c|\mathbf k_F'-\mathbf k_F|\approx\bar ck_F\eta .
$$

![図 54](/posts/solid-state-physics-note-3/fig_54.png)

*図中の表記：小角散射 = 小角散乱*

したがって

$$
\frac{1}{\tau(k_F)}=\frac{3}{(2\pi)^4}\frac{\pi^2}{Nm\bar c^2}\frac{1}{2(\bar ck_F)^4}k_F^2\Big(\frac{dE}{dk}\Big)^{-1}_{k_F}\int_0^{\omega_D}\Big|\hat{\mathbf e}\cdot\frac{\mathbf I_{\mathbf k\mathbf k'}}{|\mathbf k_F'-\mathbf k_F|}\Big|^2\frac{\omega^4}{e^{\hbar\omega/k_BT}-1}d\omega ,
$$

$\omega_D$ は Debye 振動数、$\omega_D=\bar cq_D$ $\to$ フォノンの $q$ と $\omega$ の上限を決める。$\xi=\hbar\omega/k_BT$ とおくと、

$$
\frac{1}{\tau(k_F)}=\frac{3}{(2\pi)^4}\frac{\pi^2}{Nm\bar c^2}\frac{1}{2(\bar ck_F)^4}k_F^2\Big(\frac{dE}{dk}\Big)^{-1}_{k_F}\Big(\frac{k_BT}{\hbar}\Big)^5\int_0^\infty\Big|\hat{\mathbf e}\cdot\frac{\mathbf I_{\mathbf k\mathbf k'}}{|\mathbf k_F'-\mathbf k_F|}\Big|^2\frac{\xi^4}{e^\xi-1}d\xi .
$$

> **【Bloch–$T^5$ 則】**
>
> 低温では $\rho\propto T^5$。

$(dE/dk)^{-1}_{k_F}$ の項の等方的条件下での簡単化：球形のフェルミ面では、単位体積あたりの状態密度は

$$
N(E)=\frac{2}{(2\pi)^3}\int\frac{dS_E}{|\nabla_{\mathbf k}E(\mathbf k)|}=\frac{1}{4\pi^3}\frac{4\pi k_F^2\,dk}{dE}=\frac{k_F^2}{\pi^2}\Big(\frac{dE}{dk}\Big)^{-1}_{k_F}=\frac{m^*k_F}{\pi^2\hbar^2}.
$$

$\dfrac1\tau\propto$ フェルミ面での有効質量 $m^*$ であることがわかる：$T$ だけでなく<u>有効質量</u>にも依存する。 バンド理論によれば、遷移金属の d バンドは非常に狭い $\to$ $m^*$ が大きく $N(E)$ も大きい。これが遷移金属の<u>高い抵抗率</u>を説明する。（？） Review：4.12 バンド理論の限界——遷移金属酸化物は本来導体のはずなのに insulator である。

## 5.8　プラズモンと準電子

金属電子論は独立電子を基礎としており、e–e 相互作用を<u>平均場</u>とみなしている。以下では、なぜ金属では独立電子の仮定がなお成り立つのかを議論する。

### 5.8.1　プラズモン

$e^-$–$e^-$ 間の相互作用 $\to$ Coulomb $\to$ **長距離**相互作用、すなわち電子は近接するものとだけ相互作用するわけではない。 巨視的なスケールでは、力の長距離性は結晶の**局所的な**<u>電気的中性の破れによって生じる電場</u>として現れる（結晶全体にわたって存在する）。 したがって長距離相互作用 $\to$ 近似的に<u>巨視的な方法</u>で扱う。

自由電子気体 Model：ばらばらの正イオン $\to$ 一様で動かない正電荷の背景（電気的中性により、e–e がクーロン斥力で爆発的に飛び散ることはない） $\to$ 金属の自由電子気体のジェリウム Model：<u>プラズマ</u>、すなわち 2 種類の電荷のうち少なくとも一方が移動できるもの。 正電荷密度 $=$ 平均電子電荷密度 $\rho_0=-ne$；電子は動ける $\to$ その密度を $\rho(\mathbf r,t)$ と書く。 すると局所的な電気的中性の破れによる電場 $\mathbf E$ は $\nabla\cdot\mathbf E=(\rho-\rho_0)/\varepsilon_0$ を満たす。

電場中で電子は加速される：$m\dfrac{d\mathbf v}{dt}=-e\mathbf E$。ここではオームの法則に現れる衝突の効果を無視する。 電荷分布を求めるために、電荷保存則

$$
\frac{\partial\rho}{\partial t}+\nabla\cdot(\rho\mathbf v)=0 .
$$

$\rho-\rho_0\ll\rho_0$ ならば $\dfrac{\partial\rho}{\partial t}+\rho_0\nabla\cdot\underbrace{\mathbf v}_{v\text{ 場}}=0$、さらに $\dfrac{\partial}{\partial t}$ をとると $\to$

$$
\frac{\partial^2\rho}{\partial t^2}=-\rho_0\nabla\cdot\underbrace{\frac{d\mathbf v}{dt}}_{a\text{ 場}}=+\frac{\rho_0e}{m}\nabla\cdot\mathbf E=-\frac{ne^2}{m\varepsilon_0}(\rho-\rho_0).
$$

（$\dfrac{D\mathbf v}{Dt}=\dfrac{\partial\mathbf v}{\partial t}+\mathbf v\cdot\nabla\mathbf v$、$m\dfrac{\partial\mathbf v}{\partial t}\approx-e\mathbf E$？）

> **【プラズマ振動】**
> 
> $$\frac{\partial^2(\rho-\rho_0)}{\partial t^2}+\omega_p^2(\rho-\rho_0)=0,\qquad \omega_p^2=\frac{ne^2}{m\varepsilon_0}.$$
>
> これは、一様な電荷密度からのどんな乱れも $\omega_p$ で振動することを示している。
>

Coulomb ポテンシャルの長距離性のため、e–e 相関はこの集団運動の中に現れる。

以上は長波長極限（$q\to0$）の場合にすぎず、より詳しい理論では $\omega_q=\omega_p+\dfrac{3q^2v_F^2}{10\omega_p}$、$v_F$ は電子のフェルミ速度である。

金属中のプラズマ集団振動は、電子間 Coulomb 力の長距離部分に起源をもつ。Coulomb ポテンシャル場は縦の場なので、これは一種の縦プラズマ振動、すなわち<u>電荷密度波</u>である。 プラズマ振動の量子は $\hbar\omega_p$ であり：**プラズモン**（plasmon）と呼ぶ。

オーダーの見積もり：$n\sim10^{29}\,\mathrm m^{-3}$、$\omega_p\sim10^{16}\,\mathrm s^{-1}$、$\hbar\omega_p\sim10^{-18}\,\mathrm J\sim10$ eV で、金属のフェルミエネルギーより高い。 したがって金属中のプラズマ振動は<u>通常の温度では普通には励起されない</u>；しかし高エネルギー電子線が金属薄膜を通過するときには<u>プラズマ振動</u>を励起できる： 電子線の<u>エネルギー損失スペクトル</u>を測ると、$\hbar\omega_p$ を周期とする振動曲線が得られる（<u>プラズモン</u>の励起に使われ、$\Delta E=(n+\frac12)\hbar\omega_p$）。

一方、衝突の緩和時間は $\sim10^{-12}$ s で $\omega_p\tau\gg1$ なので、衝突を無視するのはよい近似である：プラズモンは 2 回の衝突の間にかなりの回数振動している。

### 5.8.2　電子気体の個別励起

<u>プラズモン</u>は金属電子気体の<u>集団励起</u>であり、金属電子論の一電子とは大きく異なる。（フォノンでもありうる：正電荷の集団振動。） これ以外に、電子の<u>個別励起</u>も存在する。

![図 55](/posts/solid-state-physics-note-3/fig_55.png)

電子気体の基底状態：$\mathbf k$ 状態 $\to$ 空いた $\mathbf k+\mathbf q$ 状態へ移り、$\mathbf k+\mathbf q$ 状態の電子と $\mathbf k$ の正孔が生じる。 このような電子–正孔対の個別励起のエネルギーは：

$$
\hbar\omega_{kq}=\frac{\hbar^2(\mathbf k+\mathbf q)^2}{2m}-\frac{\hbar^2\mathbf k^2}{2m}=\frac{\hbar^2}{2m}(q^2+2\mathbf k\cdot\mathbf q).
$$

Pauli Principle：$k\le k_F$、$|\mathbf k+\mathbf q|>k_F$、

$$
\hbar\omega_{kq}^{\max}=\frac{\hbar^2}{2m}(q^2+2k_Fq),\qquad \hbar\omega_{kq}^{\min}=\begin{cases}\dfrac{\hbar^2}{2m}(q^2-2k_Fq),&q>2k_F\\[2mm] 0,&q\le2k_F\end{cases}.
$$

![図 56](/posts/solid-state-physics-note-3/fig_56.png)

![図 57](/posts/solid-state-physics-note-3/fig_57.png)

$q_c$ は集団励起と個別励起の境界点である：

1.  $q< q_c$ のとき $\omega_p(q)>\omega_{kq}^{\max}$ なので、集団励起が個別の対によって励起されることはなく、個別励起へ減衰することもない： （電子の）集団励起 $\not\rightleftarrows$ 個別励起であり、このとき集団励起は安定である；

2.  $q>q_c$ のとき、プラズマの集団励起は<u>不安定</u>である。

したがって $0< q< q_c$ の長波長領域にのみプラズモンが存在する；$q>q_c$ ではプラズモンは<u>不安定</u>で、<u>個別励起だけが存在する</u>。どうやらこれが一電子仮定の妥当性の源のようである。

### 5.8.3　静電遮蔽、準電子

プラズモン $\to$ Coulomb の<u>長距離相互作用</u>に由来；金属電子の有効相互作用 $\to$ Coulomb ポテンシャルの<u>短距離部分</u>。

電子間の Coulomb 斥力のため $\to$ 電子は周囲の電子を押しのけ、正電荷のジェリウムがむき出しになって、正に帯電した<u>遮蔽雲</u>ができる： このように正電荷をまとって動く電子 $\to$ **準電子**（quasi-electron）。これにより e–e 間のポテンシャルエネルギーはもはや長距離の Coulomb Potential ではなく、遮蔽ポテンシャルになる。

Q：遮蔽ポテンシャルの具体的な形は？<u>伝導電子の海の中の点電荷 $q\delta(\mathbf r)$</u> を考え、その電位を $\varphi(\mathbf r)$ とする：ゆるやかに変化する遮蔽ポテンシャル。 $\lambda_e$ に比べて $\varphi(\mathbf r)$ はゆるやかに変化するポテンシャルだと仮定すると、電子が感じる静電ポテンシャルは広い範囲でほぼ一定である：**Thomas–Fermi 近似**（Thomas–Fermi approximation）。

電荷 $q\delta(\mathbf r)$ はよりゆるやかなポテンシャル $\varphi(\mathbf r)$ をもたらし、周囲の電荷分布を変える。この近似のもとで<u>電子密度</u>は次のように書ける

$$
n(\mathbf r)=\int f\big(\underbrace{E-e\varphi(\mathbf r)}_{\text{エネルギー}}\big)N(E)\,dE ,
$$

$f(E)$ はフェルミ分布関数（一つの状態の平均占有数 $\in(0,1)$）、$N(E)$ は状態密度である。 $e\varphi(\mathbf r)$ は小さい $\to$

$$
n(\mathbf r)\approx\int\Big[f(E)-e\varphi(\mathbf r)\frac{\partial f}{\partial E}\Big]N(E)\,dE =n+e\varphi(\mathbf r)\int\underbrace{\Big(-\frac{\partial f}{\partial E}\Big)}_{\approx\delta(E-E_F)}N(E)\,dE =\underbrace{n}_{\text{平均電子密度}}+e\varphi(\mathbf r)N(E_F),
$$

$n$ は背景の正電荷と打ち消し合う；$e\varphi N(E_F)$ は平均的な分布に対して余分に加わった分布である。$\mathbf r$ における全電荷密度は

$$
\rho(\mathbf r)=\underbrace{q\delta(\mathbf r)}_{\text{点電荷}}-e^2N(E_F)\varphi(\mathbf r).
$$

遮蔽ポテンシャル：$\nabla^2\varphi(\mathbf r)=-\dfrac{1}{\varepsilon_0}\big[q\delta(\mathbf r)-e^2N(E_F)\varphi(\mathbf r)\big]$。 $\varphi(\mathbf r)$、$\delta(\mathbf r)$ を FT する $\to$ $\varphi(\mathbf r)=\dfrac{1}{(2\pi)^3}\displaystyle\int d\mathbf k\,\varphi(\mathbf k)e^{i\mathbf k\cdot\mathbf r}$、 $\delta(\mathbf r)=\dfrac{1}{(2\pi)^3}\displaystyle\int d\mathbf k\,e^{i\mathbf k\cdot\mathbf r}$。解くと

$$
\varphi(\mathbf k)=\frac{q}{\varepsilon_0(k^2+k_s^2)},\qquad k_s^2=\frac{e^2}{\varepsilon_0}N(E_F)=\frac{e^2mk_F}{\varepsilon_0\pi^2\hbar^2}.
$$

こうして自由電子気体に浸された電荷のポテンシャルが得られる

$$
\begin{aligned} \varphi(\mathbf r)&=\frac{1}{(2\pi)^3}\int d\mathbf k\,\varphi(\mathbf k)e^{i\mathbf k\cdot\mathbf r}=\frac{q}{(2\pi)^3\varepsilon_0}\int d^3k\,\frac{1}{k^2+k_s^2}e^{i\mathbf k\cdot\mathbf r}\\ &=\frac{q}{(2\pi)^3\varepsilon_0}\int_0^\infty dk\,\frac{2\pi k^2}{k^2+k_s^2}\int_{-1}^{1}e^{ikr\cos\theta}d(\cos\theta)\\ &=\frac{q}{2\pi^2\varepsilon_0r}\int_0^\infty dk\,\frac{k\sin(kr)}{k^2+k_s^2}=\frac{q}{4\pi\varepsilon_0r}\underbrace{e^{-k_sr}}_{\text{遮蔽因子}} . \end{aligned}
$$

> **【Yukawa ポテンシャル（湯川ポテンシャル）】**
> 
> $$\varphi(\mathbf r)=\frac{q}{4\pi\varepsilon_0r}e^{-k_sr},\qquad \lambda=1/k_s\ \text{は遮蔽長}\sim\text{力の到達距離}.$$
>
> 遮蔽因子が加わり、Coulomb 相互作用が短距離相互作用に変わる。
>

一般の金属では $n\sim10^{29}\,\mathrm m^{-3}$、 $\lambda=\dfrac1{k_s}=\sqrt{\dfrac{\varepsilon_0\pi^2\hbar^2}{e^2m}}\,(3\pi^2n)^{-1/6}\sim1$ Å、 したがって<u>準電子</u>は近似的に独立粒子とみなせる。

$\lambda\propto n^{-1/6}$：$n$ が大きいほど遮蔽が強く、電子間の相関は弱い；$E_{\text{Coulomb}}>E_F$、 電子は拡がった状態にある $\to$ 一電子 $\to$ 個別励起。

1930s Wigner：$n$ が非常に小さいと電子は強く相関する $\to$ 電子状態が局在し、一様な正電荷の背景の中で規則的な格子を作る——<u>Wigner 格子</u>。1979 年に実験で発見された。

遮蔽効果を正イオンに適用する $\to$ 格子の正イオンのポテンシャルは電子にとって短距離相互作用とみなせる。

> **【まとめ】**
>
> $n$ が大きいとき遮蔽効果は強い $\left\{\begin{aligned}&\text{電子}\to\text{拡がった状態}\\&\text{電子--電子、電子--格子の相関は弱い}\to\text{束縛状態の形成を妨げる}\end{aligned}\right.$； 一方 $n$ がある臨界値 $n_c$ まで小さくなると束縛状態が形成される（TB $\to$ ギャップ大）：Mott 転移、金属 $\to$ 絶縁体。

### 5.8.4　プラズマ中の横振動

これまでは縦振動を議論したが、<u>横振動の場合</u>も議論できる。e.g. <u>電磁波が金属を通過する場合</u>：$\nabla\cdot\mathbf E=0$ で $\rho=\rho_0$ となり、 横向きの乱れが励起するプラズマの横振動は<u>密度波ではない</u>。このとき $\nabla\cdot\mathbf E=(\rho-\rho_0)/\varepsilon_0$、$\dfrac{\partial\rho}{\partial t}+\rho_0\nabla\cdot\mathbf v=0$ は重要でない。

加速度の方程式 $m\dfrac{d\mathbf v}{dt}=-e\mathbf E$；Maxwell：$-\nabla\times\nabla\times\mathbf E=\dfrac{1}{c^2}\dfrac{\partial^2\mathbf E}{\partial t^2}+\mu_0\dfrac{\partial\mathbf J}{\partial t}$。 $\mathbf J=-ne\mathbf v$ より

$$
-\nabla\times\nabla\times\mathbf E=\frac{1}{c^2}\frac{\partial^2\mathbf E}{\partial t^2}+\mu_0\frac{ne^2}{m}\mathbf E=\frac{1}{c^2}\Big(\frac{\partial^2\mathbf E}{\partial t^2}+\omega_p^2\mathbf E\Big).
$$

注：縦振動では $\nabla\times\mathbf E=0$ なので $\dfrac{1}{c^2}\Big(\dfrac{\partial^2\mathbf E}{\partial t^2}+\omega_p^2\mathbf E\Big)=0$； 一方、横振動では $\nabla\cdot\mathbf E=0$ $\Rightarrow$ $\nabla^2\mathbf E=\dfrac{1}{c^2}\Big(\dfrac{\partial^2\mathbf E}{\partial t^2}+\omega_p^2\mathbf E\Big)$。

この方程式は波のような解 $e^{i(\mathbf k\cdot\mathbf r-\omega t)}$ をもち、$k^2=\dfrac{\omega^2-\omega_p^2}{c^2}$。誘電関数は

$$
\varepsilon(\omega)=\frac{c^2k^2}{\omega^2}=1-\frac{\omega_p^2}{\omega^2}
$$

（ポラリトンとは異なり、$\mathbf E$ は連続的に変化しうる plasma 媒質に作用する）。 すると $\omega<\omega_p$ では $\varepsilon(\omega)<0$ で $k$ は虚数となり、電磁波は伝播できず全反射される；$\omega>\omega_p$ では $k\in\mathbb R$ で、金属はそのような電磁波に対して透明である。 一般に $\omega_p\sim10^{16}\,\mathrm s^{-1}$ なので、<u>可視光は反射される</u>（金属光沢）が、紫外域では透明である。 金属と同様に、<u>大気の電離層</u>は $\omega_p$ が小さく、電波を反射する。

## Chap. 6　半導体電子論

## 6.1　半導体の基本的特徴と分類

抵抗の温度係数 TCR $\Big(\dfrac{dR}{dT}\Big)$：金属 $>0$；半導体 $<0$。

元素半導体：ダイヤモンド構造；化合物半導体：ZnS 構造。

![図 58](/posts/solid-state-physics-note-3/fig_58.png)

*図中の表記：导带 = 伝導帯、价带 = 価電子帯、导带边 = 伝導帯端、价带边 = 価電子帯端*

$E_g=E_--E_+$：禁制帯 $\sim1$ eV。

**$T=0$**：価電子帯が満ち、伝導帯が空のときは絶縁体 $\big(\frac{dR}{dT}<0\big)$——純粋な半導体。

**$T$ が有限**：熱励起、不純物、格子欠陥、化学組成のずれ $\to$ 価電子帯から伝導帯へ励起 $\to$ 導電する。

2 種類のキャリア：電子、正孔。

### 6.1.1　真性半導体——純粋

真性励起：価電子帯 $\to$ 伝導帯、キャリア濃度 $n=p\sim\dfrac{k_BT}{E_g}$（$n$：電子、$p$：正孔；正の相関）。

<u>結合の観点</u>：価電子帯 $=$ 共有結合中の束縛状態の電子 $\xrightarrow{\text{熱励起}}$ 伝導帯 $=$ 伝導電子。

### 6.1.2　不純物半導体

<u>ドーピング</u>、<u>組成の変化</u>（化合物）$\to$ 電気的性質を大きく変える。

① **ドナー不純物、アクセプター不純物.** 不純物 $\to$ 周期性を壊す $\to$ <u>禁制帯中に局在状態が生じる</u>。

![図 59](/posts/solid-state-physics-note-3/fig_59.png)

*図中の表記：导带 = 伝導帯、价带 = 価電子帯、激发更容易 = 励起がより容易*

伝導帯端の近くに**電子をもつ**（余分な電子かもしれない）局在準位 $E_D$ を与えるもの：ドナー不純物； 価電子帯の頂上の近くに**正孔をもつ**（電子が足りない、つまり正孔が余る）局在準位 $E_A$ を与えるもの。

ドナーのイオン化エネルギー $E_i^D=E_--E_D$、アクセプターのイオン化エネルギー $E_i^A=E_A-E_+$ はいずれも $\ll E_g$：より励起しやすい。 ドナー不純物を含む $\to$ n 型半導体：伝導帯の電子濃度 $n>$ 価電子帯の正孔濃度 $p$；アクセプター不純物を含む $\to$ p 型半導体：$n< p$。

② **ドナー不純物状態とアクセプター不純物状態.** IV 族元素半導体に少量の V 族元素を添加すると<u>電子が余る</u>：そのエネルギー準位とイオン化エネルギーを求める。 As$^+$ と $e^-$ に相当し：水素様原子である。

$$
\text{ドナーのイオン化エネルギー}\quad E_i^D=\frac{e^4m^*}{2(4\pi\varepsilon_0\varepsilon\hbar)^2}=\frac{m^*}{m\varepsilon^2}E_H ,
$$

$m^*$ は有効質量、$\varepsilon$ は比誘電関数 $\to$ いずれも周囲のイオンの影響である。Si では：$m^*\sim0.2m$、$\varepsilon\sim11.8$、$E_i^D\sim19.5$ meV、$E_g\sim1.17$ eV。

ドナーのボーア半径 $a_D=\dfrac{4\pi\varepsilon_0\varepsilon\hbar^2}{m^*e^2}=\dfrac{\varepsilon m}{m^*}a_B$、$a_D\sim30$ Å とかなり大きいので、不純物濃度が高いと<u>波動関数の重なり</u>が生じる：不純物準位が広がってバンドになる。

アクセプター不純物については、電子を正孔に置き換えて半定量的に解析すると同じ結果が得られる。Au などの不純物は、禁制帯中のバンド端から遠く離れたところに深い準位を作りうる。

### 6.1.3　半導体のバンドギャップ

真性光吸収：光照射によって電子が価電子帯から伝導帯へ遷移すること（光導電セル）。

$$
\text{エネルギー・運動量保存}\quad\left\{\begin{aligned}&E_c(\mathbf k^{\prime})-E_v(\mathbf k)=\hbar\omega_{\text{光}}\\&\hbar\mathbf k^{\prime}-\hbar\mathbf k=\hbar\mathbf k_{\text{光}}\ (+\hbar\mathbf K_n)\end{aligned}\right.
$$

しかし $k_{\text{光}}$ は非常に小さいので、U 過程はほとんど起こらない。 真性光吸収が起こる最小の光子エネルギーは $\hbar\omega_{\text{光}}^{\min}=E_g$、しきい波長は $\lambda_0=2\pi\hbar c/E_g$：真性光吸収端。 一般に $\lambda_{\text{光}}\sim10^{-4}$ cm、$k_{\text{光}}\sim10^4\,\mathrm{cm}^{-1}\ll k_{\text{電子}}\sim\dfrac{2\pi}{a}\sim10^8\,\mathrm{cm}^{-1}$、 したがってほぼ $\mathbf k=\mathbf k'$ であり、異なるバンド間の直接遷移 or 垂直遷移にすぎない。 運動量保存の制約により $\mathbf k'=\mathbf k$ はほぼ成り立つが、すべての半導体でバンド端の直接遷移が起こるわけではない。

![図 60](/posts/solid-state-physics-note-3/fig_60.png)

*図中の表記：等 = など、直接能隙半导体 = 直接ギャップ半導体、间接能隙半导体 = 間接ギャップ半導体*

間接ギャップ：過程中にフォノンを 1 個生成 or 消滅させると、

$$
\hbar\mathbf k'-\hbar\mathbf k=\underbrace{\pm\hbar\mathbf q}_{\text{支配的}}+\hbar\mathbf k_{\text{光}},\qquad E_g=E_--E_+=\underbrace{\hbar\omega_{\text{光}}}_{\text{支配的}}\pm\hbar\omega_{\text{ph}},\qquad \hbar\omega_{\text{ph}}\sim0.01\,\text{eV}\ll E_g .
$$

フォノンが関与するバンド端遷移 $\to$ <u>間接遷移、非垂直遷移</u>で、遷移確率ははるかに小さい。

真性光吸収は<u>半導体のバンドギャップ</u>の最良の測定法である：

![図 61](/posts/solid-state-physics-note-3/fig_61.png)

*図中の表記：光 = 光、吸收 = 吸収、直接能隙半导体 = 直接ギャップ半導体、声 = フォノン、间接能隙半导体 = 間接ギャップ半導体*

直接ギャップ：$E_g=\hbar\omega_g$（$T=0$ K の方がよいが、直接遷移は真性光吸収の最小振動数すなわち $\omega_g$ に対応する）。 間接ギャップ：$E_{\text{vert}}$ は直接遷移のしきい値に対応する。一般に、i：間接ギャップ；d：直接ギャップ。

### 6.1.4　励起子

これまでの議論：励起によって価電子帯の電子が伝導帯に飛び移り、電子と正孔が一つずつできるが、両者の相互作用はまだ考えていなかった。 Coulomb ポテンシャル $V(r)=-\dfrac{e^2}{4\pi\varepsilon_0\varepsilon r}$ によって束縛状態ができうる。 （簡単化）電子・正孔の等エネルギー面が球形で、縮退していなければ $\to$ 水素様原子とみなせる。価電子帯の頂上をエネルギーの原点にとる：

$$
\text{エネルギー準位}\quad E_n=E_g-\frac{\mu e^4}{2(4\pi\varepsilon_0\varepsilon\hbar)^2n^2}\quad(n\ \text{は準位の番号}),
$$

$$
\text{Bohr 半径}\quad a=\frac{4\pi\varepsilon_0\varepsilon\hbar^2}{\mu e^2},\qquad \mu=\frac{m_+^*m_-^*}{m_+^*+m_-^*}\ \text{（換算質量）}.
$$

![図 62](/posts/solid-state-physics-note-3/fig_62.png)

*図中の表記：类氢原子能级 = 水素様原子の準位、激子能量） = 励起子エネルギー）*

$n=1$ とすると、<u>伝導帯の底</u>と<u>励起子の束縛状態</u>の間（between）の**最大のエネルギー差**が得られる。 オーダーの見積もり：Si では $a_{\text{Bohr}}\gg a_{\text{Lattice}}$、$\Delta E\sim$ meV：このような励起子は多くの格子点にわたって運動しながら互いに束縛し合っているとみなせる。 束縛が弱く、光子のエネルギーを容易に吸収して自由な電子と正孔になる：**Wannier–Mott 励起子**（Wannier–Mott exciton）。

![図 63](/posts/solid-state-physics-note-3/fig_63.png)

*図中の表記：激子 = 励起子、种去向（ = 通りの行き先（、类似一种中间态 = 一種の中間状態のようなもの、吸收光子，变为自由电子 = 光子を吸収して自由電子になる、空穴 = 正孔、复合发光 = 再結合発光、给出激子的 = 励起子の…を与える、寿命 = 寿命、一般为 = 一般に、量级 = のオーダー、不被激发也会衰变） = 励起されなくても崩壊する）*

Q：励起子の寿命を変えることはできるか？ 高濃度の励起子 $\to$ 励起子の凝縮相：**電子–正孔液滴**（electron–hole droplet）。エネルギーがより低く、より安定である。 液滴中の励起子 $\to$ 導電性の電子と正孔を形成する；発光 $\to$ スペクトル。

分子結晶、イオン結晶 $\to$ 単一の原子・分子に局在した励起子を励起できる $\to$ 強く束縛された励起子：**Frenkel 励起子**（Frenkel exciton）。 励起子は分子・原子の近くに局在しているので、ほぼ<u>原子の励起状態</u>に相当する；ただし隣接原子との結合を介して、励起子はある原子から別の原子へ飛び移り、波として結晶中を伝播できる。

金属では価電子を励起した後の正孔の寿命は短いが、X 線で励起すると寿命を延ばせ、励起子が形成される $\to$ X 線吸収の特異な性質。

## 6.2　半導体のバンド端のバンド構造と有効質量

### 6.2.1　バンド計算の $\mathbf k\cdot\mathbf p$ 法

高対称点の近傍を求める。Bloch 波 $\psi_{\mathbf k}^n(\mathbf r)=e^{i\mathbf k\cdot\mathbf r}u_{\mathbf k}^n(\mathbf r)$ の周期因子が満たす方程式は

$$
\Big(\frac{p^2}{2m}+\frac{\hbar\mathbf k\cdot\mathbf p}{m}+\frac{\hbar^2k^2}{2m}+V\Big)u_{\mathbf k}^n(\mathbf r)=E_n(\mathbf k)\,u_{\mathbf k}^n(\mathbf r).
$$

バンド端の波数ベクトル $\mathbf k_0$ をとる。e.g. $\Gamma$ 点 $\mathbf k_0=(0,0,0)$：

$$
\Big(\frac{p^2}{2m}+V\Big)u_0^n(\mathbf r)=E_n(0)\,u_0^n(\mathbf r)\qquad(\text{}H_0\text{ に対して}),
$$

これが完全に解ければ、一般の方程式で余分に加わった項を摂動とみなせる；<u>$u_0^n(\mathbf r)$ の解は正規直交完全系をなす</u>。 摂動項 $\propto k$ なので、$k$ が小さいところのエネルギースペクトルを求めるのに適している。原理的には、$\mathbf k_0$ での解が完全に求まりさえすれば、$\mathbf k_0+\Delta\mathbf k$ も摂動で扱える。

① **非縮退な極値点近傍の有効質量.** $\mathbf k_0=0$ が**極値点**（エネルギーの 1 次の項が 0 である）で、非縮退なら、

$$
\begin{aligned} u_{\mathbf k}^n(\mathbf r)&=u_0^n(\mathbf r)+\frac\hbar m\sum_{n'\neq n}\frac{\langle u_0^n|\mathbf k\cdot\mathbf p|u_0^{n'}\rangle}{E_n(0)-E_{n'}(0)}u_0^{n'}(\mathbf r),\\ E_n(\mathbf k)&=E_n(0)+\frac{\hbar^2k^2}{2m}+\frac{\hbar^2}{m^2}\sum_{n'\neq n}\frac{\langle u_0^n|\mathbf k\cdot\mathbf p|u_0^{n'}\rangle\langle u_0^{n'}|\mathbf k\cdot\mathbf p|u_0^n\rangle}{E_n(0)-E_{n'}(0)}\\ &=E_n(0)+\frac{\hbar^2k^2}{2m}+\frac{\hbar^2}{m^2}\sum_{n'\neq n}\sum_{\alpha,\beta}\frac{\langle u_0^n|p_\alpha|u_0^{n'}\rangle\langle u_0^{n'}|p_\beta|u_0^n\rangle}{E_n(0)-E_{n'}(0)}k_\alpha k_\beta,\qquad \alpha,\beta=x,y,z. \end{aligned}
$$

主軸座標を適切に選ぶ（対角化する）と、

$$
E_n(\mathbf k)=E_n(0)+\frac{\hbar^2k^2}{2m}+\frac{\hbar^2}{m^2}\sum_{n'\neq n}\sum_\alpha\frac{|\langle u_0^n|p_\alpha|u_0^{n'}\rangle|^2}{E_n(0)-E_{n'}(0)}k_\alpha^2 .
$$

ここで扱っているのは $\mathbf k\cdot\mathbf p$ によるエネルギーの 2 次の補正だけである。一般にバンドの極値点付近では

$$
E_n(\mathbf k)=E_n(0)+\frac12\Big[\frac{\partial^2E_n(\mathbf k)}{\partial k_x^2}\Big]_0k_x^2+\cdots=E_n(0)+\frac{\hbar^2}{2}\sum_\alpha\frac{k_\alpha^2}{m_\alpha^*}\quad\text{（有効質量の定義）},
$$

したがって $m_\alpha^{*-1}=\dfrac{1}{\hbar^2}\Big[\dfrac{\partial^2E_n(\mathbf k)}{\partial k_\alpha^2}\Big]_0$。摂動論と比較すると

> **【$\mathbf k\cdot\mathbf p$ 有効質量】**
> 
> $$\frac{1}{m_\alpha^*}=\frac1m+\underbrace{\frac{2}{m^2}\sum_{n'\neq n}\frac{|\langle u_0^n|p_\alpha|u_0^{n'}\rangle|^2}{E_n(0)-E_{n'}(0)}}_{\mathbf k\cdot\mathbf p\ \text{結合項}} .$$
>
> これは、<u>異なるバンド</u>の電子状態どうしが $\mathbf k\cdot\mathbf p$ を介して結合することで結晶中の電子の有効質量が変わることを示している。**異なるバンドどうしの**結合の結果なのだ！
>

結合項 $\dfrac{|\langle u_0^n|\mathbf k\cdot\mathbf p|u_0^{n'}\rangle|^2}{E_n(0)-E_{n'}(0)}$：分子は行列要素（ゼロでないときにのみ結合がある）、分母はエネルギー差（$\Delta E$ が大きいほど寄与は小さい $\to$ 近くのいくつかのバンドだけとればよい）。

まとめると、簡単な<u>2 バンドモデル</u>（伝導帯 c と価電子帯 v）から出発できる：

$$
\frac{1}{m_\alpha^*}=\frac1m+\frac{2}{m^2}\frac{1}{E_g}|\langle u_0^c|p_\alpha|u_0^v\rangle|^2 .
$$

小さなギャップ $E_g$ $\to$ 小さな有効質量。

![図 64](/posts/solid-state-physics-note-3/fig_64.png)

立方対称の結晶では、一般に $\dfrac{1}{m_\alpha^*}$ はスカラーである：等方的。

Si、Ge などの半導体では、伝導帯端は BZ 中心の $\Gamma$ 点になく $\mathbf k_0\neq0$ であるが、対称性のため常にある対称軸の上にある。 $\mathbf k\cdot\mathbf p$ 近似で同様の結果が得られる

$$
\frac{1}{m_\alpha^*}=\frac1m+\frac{2}{m^2}\sum_{n'\neq n}\frac{|\langle u_{\mathbf k_0}^n|p_\alpha|u_{\mathbf k_0}^{n'}\rangle|^2}{E_n(\mathbf k_0)-E_{n'}(\mathbf k_0)},
$$

一般に異方的である $\to$ 対称軸に沿って $m_l^*$、対称軸に垂直に $m_t^*$。

② **縮退した極値点近傍のバンド構造と有効質量.**
