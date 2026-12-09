---
title: "😉群論ノート(4)｜SU(2)、SO(3)と角運動量"
date: 2022-04-18T23:04:42+08:00
draft: false
math: true
tags: ["Group Theory", "Representation Theory", "Mathematical Physics", "Handwritten Notes"]
categories: ["Physics Notes"]
---

今回の速習内容は、高等量子力学でしょっちゅう出てくる SU(2)、SO(3) と角運動量の話である。

<!--more-->

角運動量は群論の物理学への応用としてきわめて古典的な例であり、高等量子力学でも扱われる。SO(3) の群表現は軌道角運動量を与え、SU(2) は軌道角運動量と内部角運動量（スピン）を含め、半整数も含むすべての角運動量の情報を与える。そして群表現の直積の簡約は、角運動量の合成や量子力学でおなじみの CG 係数にそのまま対応している。

**手書き原稿（PDF）：**[grouptheory_04_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/grouptheory_04/grouptheory_04_handwritten.pdf)

**LaTeX 組版版（PDF）：**[grouptheory_04_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/grouptheory_04/grouptheory_04_latex.pdf)

> 原文は知乎（中国語）に掲載：<https://zhuanlan.zhihu.com/p/500853747>

---

原稿は第 3 章「SU(2) & SO(3)」であり、以下の §1–§6 は原稿の 3.1–3.6 節に順に対応する。

## 1　回転群に関する一般的事項

## 1.1　直交変換と $O(3)$

**直交変換**（orthogonal transformation）：$\vec r\to\vec r\,{}'=\hat A\vec r$，すなわち $x_i\to x_i'=\sum_{j=1}^3A_{ij}x_j$。

> **【直交変換】**
>
> 定義：$(A\vec r\,|\,A\vec r)=(\vec r\,|\,\vec r)$，または $\sum_i x_ix_i=\sum_i x_i'x_i'$，
> 
> $$\iff\quad AA^{T}=A^{T}A=E .$$
>

**性質.** (1) $\det A=\pm1$；(2) $(A\vec r\,|\,A\vec r\,{}')=(\vec r\,|\,\vec r\,{}')$。

**3 次元実直交群.** $E^3$ 上のすべての直交変換の集合 $\Rightarrow$ 3 次元**実直交群**（real orthogonal group） $O(3)$：

$$
O(3)=\{A\in GL(3,\mathbb R)\mid A^TA=AA^T=E\}\ \leqslant\ GL(3,\mathbb R).
$$

$\det=+1$ の条件を加えると $SO(3)\subset O(3)$ が得られ、$SO(3)$ は $O(3)$ の不変部分群である。 $\det=-1$ の部分 $ISO(3)$ は $SO(3)$ の剰余類であり、$O(3)=\{SO(3),\,ISO(3)\}$。ここで **$I$ は空間反転（inversion）で、$I=-E$**。

$K\equiv\{E,I\}$ とおくと

$$
O(3)=SO(3)\otimes K,\qquad O(3)/K\cong SO(3),\qquad O(3)/SO(3)\cong K .
$$

$K$ は 1 次元既約表現を 2 つしかもたない。前章（直積群の表現）より、$O(3)$ の既約表現を求めるには、あとは **$SO(3)$ の既約表現**を求めればよい。

## 1.2　$SO(3)$ のパラメータと回転軸

**連続群**（continuous group）（Lie 群）は連続的に変化できる独立な実パラメータで特徴づけられ、これらのパラメータを**群パラメータ**（group parameters）という。

$SO(3)$ の群の元：9 個の行列要素 $-$ 6 個の直交条件式 $=$ 3 個のパラメータ。よく使われるパラメータ表示は 2 通りある：

1.  方位角 $(\theta,\varphi,\psi)$：方向 $(\theta,\varphi)$ のベクトル $\vec n$ のまわりに角度 $\psi$ だけ回転する；

2.  Euler 角 $(\alpha,\beta,\gamma)$。

> **【回転軸定理】**
>
> $\forall\,A\in SO(3)$ に対し、$E^3$ の中にはある $\vec n$ が必ず存在して $A\vec n=\vec n$ となる（$A$ には必ず回転軸がある）。

*証明.* $(A-E)\vec n=0$ が非零解をもつ $\iff\operatorname{Det}(A-E)=0$。ところが

$$
\begin{aligned}
\operatorname{Det}(A-E)&=\operatorname{Det}(A-E)^T=\operatorname{Det}(A^T-E)=\operatorname{Det}(A^{-1}-E)\\
&=\operatorname{Det}A^{-1}\,\operatorname{Det}(-E)\,\operatorname{Det}(A-E)=-\underbrace{\operatorname{Det}(A^T)}_{=1}\operatorname{Det}(A-E)=-\operatorname{Det}(A-E).
\end{aligned}
$$

したがって $\operatorname{Det}(A-E)=-\operatorname{Det}(A-E)$，すなわち $\operatorname{Det}(A-E)=0$。 $\square$

よって $SO(3)$ の群の元はすべて $C_{\vec n}(\psi)$ と書ける：$\vec n$ の方位角は $\theta\in[0,\pi]$，$\varphi\in[0,2\pi)$，回転角は $\psi\in[0,\pi]$。 $C_{\vec n}(\psi)$ による $SO(3)$ の元の記述は一意ではない：$C_{\vec n}(\pi)=C_{-\vec n}(\pi)$。 固定座標軸で表すと：

$$
C_{\vec n}(\psi)=C_k(\varphi)\,C_j(\theta)\,C_k(\psi)\,C_j^{-1}(\theta)\,C_k^{-1}(\varphi).
$$

## 1.3　$SO(3)$ 群の類

$\big(gC_{\vec n}(\psi)g^{-1}\big)\,g\vec n=g\vec n$，および

$$
\operatorname{Trace}\big(gC_{\vec n}(\psi)g^{-1}\big)=\operatorname{Trace}\big(C_{\vec n}(\psi)\big)=1+2\cos\psi
$$

（同じ類の元の指標は等しい）より、同じ類の元は回転角 $\psi$ が等しい：$gC_{\vec n}(\psi)g^{-1}=C_{g\vec n}(\psi)$。したがって回転角 $\psi$ によって $SO(3)$ の類を記述できる。

## 1.4　Euler 角による $SO(3)$ の群の元の記述

まず $\vec k$ 軸のまわりに $\alpha$、次に $\vec j\,{}'$ 軸のまわりに $\beta$、さらに $\vec k\,{}''$ 軸のまわりに $\gamma$ 回転する：

$$
g(\alpha\beta\gamma)=C_{k''}(\gamma)\,C_{j'}(\beta)\,C_k(\alpha)\quad\text{（動軸表示）},\qquad
\alpha\in[0,2\pi),\ \beta\in[0,\pi],\ \gamma\in[0,2\pi).
$$

これは固定座標軸による表示と同等である：

> **【Euler 角（固定軸表示）】**
> 
> $$g(\alpha\beta\gamma)=C_k(\alpha)\,C_j(\beta)\,C_k(\gamma).$$
>

*証明.*

$$
\begin{aligned}
C_{j'}(\beta)&=C_{C_k(\alpha)j}(\beta)=C_k(\alpha)\,C_j(\beta)\,C_k(\alpha)^{-1}
\ \Rightarrow\ C_{j'}(\beta)\,C_k(\alpha)=C_k(\alpha)\,C_j(\beta),\\
C_{k''}(\gamma)&=C_{C_k(\alpha)C_j(\beta)k}(\gamma)=C_k(\alpha)\,C_j(\beta)\,C_k(\gamma)\,\big(C_k(\alpha)C_j(\beta)\big)^{-1}.
\end{aligned}
$$

両式を $C_{k''}(\gamma)C_{j'}(\beta)C_k(\alpha)$ に代入すればよい。 $\square$

注意：Euler 角 $\alpha,\beta,\gamma$ による $SO(3)$ の元の指定も一意ではない―― $\beta=0$ のとき $k=k'=k''$ であり、$\alpha+\gamma$ が同じなら同一の回転である；$\beta=\pi$ のときは、$\alpha-\gamma$ が同じなら同一の回転である。

## 2　SU(2) と SO(3) の準同型関係

spin-1/2 で使う。

## 2.1　$SU(2)$

複素数体上の 2 次元ユニタリ群 $U(2,\mathbb C)\overset{\text{略記}}{=\!=}U(2)\subset GL(2,\mathbb C)$：8 個の実パラメータ $-$ 4 個のユニタリ条件 $=$ 4 個の実パラメータ。 さらに $\det=+1$ を課すと：

> **【2 次元特殊ユニタリ群 $SU(2)$】**
> 
> $$SU(2)\equiv\{u\in U(2)\mid\det u=+1\},\qquad u=\begin{pmatrix}a&b\\-b^*&a^*\end{pmatrix},\quad aa^*+bb^*=1,\quad a,b\in\mathbb C.$$
>
> したがって $SU(2)$ は 3 個の実パラメータで決まる；$a,b$ を **Cayley–Klein パラメータ**（Cayley–Klein parameters）という。
>

## 2.2　$SU(2)\sim SO(3)$：対応関係を探す

$SO(3)$ が作用する対象は $\vec r=(x,y,z)$ であり、$SU(2)$ が作用する対象は

$$
\vec r=(x,y,z)\ \Longleftrightarrow\ h=\vec r\cdot\vec\sigma=\begin{pmatrix}z&x-iy\\x+iy&-z\end{pmatrix},\qquad \det h=-|\vec r|^2,\quad \operatorname{tr}h=0 .
$$

$h$ に $SU(2)$ 変換 $uhu^\dagger=\bar h=\vec r\,{}'\cdot\vec\sigma$ を施すと、$\det\bar h=-|\vec r\,{}'|^2$，$\operatorname{tr}\bar h=0$ となる。 **したがって各 $u\in SU(2)$ は 3 次元の座標変換 $\vec r\to\vec r\,{}'=R_u\vec r$ を誘導する**：

![図 1](/posts/group-theory-note-4/fig_1.png)

$\det\bar h=-|\vec r\,{}'|^2=\det(uhu^\dagger)=\det h=-|\vec r|^2$ より、$R_u$ は直交変換である（さらに $\det R_u=+1$ を示せば回転である）。

$\det R_u=f(a,b)$ は $a,b$ の連続関数であり、しかも $\det R_u=+1$ または $-1$。$u\in SU(2)$ に対しては $|a|^2+|b|^2=1$ であり、特別な値 $a=1,b=0$ を代入すると：$R_u=E$，$\det R_u=+1$。 連続性より、**$\forall\,u\in SU(2)$，$\det R_u=+1$**。

以上より、各 $u\in SU(2)$ は 3 次元回転操作 $R_u\in SO(3)$ を誘導する。準同型であるためには、さらに積を保つことを示す必要がある。

$$
\begin{aligned}
u(\vec r\cdot\vec\sigma)u^\dagger&=(R_u\vec r)\cdot\vec\sigma,\qquad v(\vec r\cdot\vec\sigma)v^\dagger=(R_v\vec r)\cdot\vec\sigma,\\
(R_{uv}\vec r)\cdot\vec\sigma&=(uv)(\vec r\cdot\vec\sigma)(uv)^\dagger=u\big[(R_v\vec r)\cdot\vec\sigma\big]u^\dagger=(R_uR_v\vec r)\cdot\vec\sigma .
\end{aligned}
$$

よって積を保つ：$R_{uv}=R_uR_v$。

## 2.3　$SU(2)\sim SO(3)$ の多重度

準同型核定理を用いる：$E_{3\times3}$ に対応する $SU(2)$ の元を調べる。

まず具体的な対応関係を求める。$g(\alpha\beta\gamma)=R_u=C_k(\alpha)\,C_j(\beta)\,C_k(\gamma)$（3 つの因子を順に $R_{u_1},R_{u_2},R_{u_3}$ と書く）なので、 $u(\vec r\cdot\vec\sigma)u^\dagger=(R_u\vec r)\cdot\vec\sigma$ を用いて一つずつ対応させる：

$$
\begin{aligned}
R_{u_1}&=\begin{pmatrix}\cos\alpha&-\sin\alpha&0\\ \sin\alpha&\cos\alpha&0\\0&0&1\end{pmatrix}=C_k(\alpha)
&&\longleftrightarrow\quad u_1(\alpha)=\begin{pmatrix}e^{-\frac i2\alpha}&0\\0&e^{\frac i2\alpha}\end{pmatrix},\\
R_{u_2}&=\begin{pmatrix}\cos\beta&0&\sin\beta\\0&1&0\\-\sin\beta&0&\cos\beta\end{pmatrix}=C_j(\beta)
&&\longleftrightarrow\quad u_2(\beta)=\begin{pmatrix}\cos\frac\beta2&-\sin\frac\beta2\\ \sin\frac\beta2&\cos\frac\beta2\end{pmatrix}.
\end{aligned}
$$

両者を掛け合わせると

> **【$SU(2)$ の元の Euler 角表示】**
> 
> $$u_1(\alpha)\,u_2(\beta)\,u_1(\gamma)= \begin{pmatrix}\cos\frac\beta2\,e^{-\frac i2(\alpha+\gamma)}&-\sin\frac\beta2\,e^{-\frac i2(\alpha-\gamma)}\\[3pt] \sin\frac\beta2\,e^{\frac i2(\alpha-\gamma)}&\cos\frac\beta2\,e^{\frac i2(\alpha+\gamma)}\end{pmatrix}\equiv u(\alpha\beta\gamma).$$
>

恒等回転 $E_{3\times3}=R_{u_0}$ には 2 つの $SU(2)$ の元が対応する：

$$
E_{3\times3}=R_{u_0}\ \longleftarrow\ \begin{cases}u_1(0)=E_{2\times2},\\ u_1(2\pi)=-E_{2\times2}.\end{cases}
$$

> **【$SU(2)\to SO(3)$ は 2:1 準同型】**
>
> $H=\{E_{2\times2},-E_{2\times2}\}$ はこの準同型の核である；剰余類 $uH=\{u,-u\}$ は同一の回転 $R_u\in SO(3)$ に対応する。 したがって $SU(2)\to SO(3)$ は 2:1 の準同型写像であり、$SU(2)/\{\pm E\}\cong SO(3)$。

**幾何学的意味.** 2 次元ユニタリ空間で $2\pi$ 回転しても元に戻らない。これは**内部回転**（intrinsic rotation）であり、軌道（実空間）の回転とは区別される。

## 3　SU(2) の既約表現

## 3.1　2 次元表現から出発する

$$
u=\begin{pmatrix}a&b\\-b^*&a^*\end{pmatrix},\qquad aa^*+bb^*=1 .
$$

行列の集合 $\{u\mid a,b\in\mathbb C,\ aa^*+bb^*=1\}$ はそれ自体が $SU(2)$ の忠実な表現であり、しかも既約である。対応する表現空間は 2 次元ユニタリ空間である：

$$
\begin{pmatrix}\bar x_1\\ \bar x_2\end{pmatrix}=\begin{pmatrix}a&b\\-b^*&a^*\end{pmatrix}\begin{pmatrix}x_1\\x_2\end{pmatrix}.
$$

**問題.** $SU(2)$ の*すべての*非同値な既約ユニタリ表現を求める。

**方針.** 表現を担う他の基底関数を構成する：

- 3 次元表現空間 $V_3=\{x_1^2,\ x_1x_2,\ x_2^2\}$；

- 4 次元表現空間 $V_4=\{x_1^3,\ x_1^2x_2,\ x_1x_2^2,\ x_2^3\}$；

- …；$m+1$ 次元表現空間 $V_{m+1}=\dots$

$V_i$ が $u$ の作用で閉じていることは確かめられる。例えば

$$
\begin{aligned}
\bar x_1^2&=(ax_1+bx_2)^2=a^2x_1^2+2ab\,x_1x_2+b^2x_2^2,\\
\bar x_1\bar x_2&=(ax_1+bx_2)(-b^*x_1+a^*x_2)=-ab^*x_1^2+(aa^*-bb^*)x_1x_2+a^*b\,x_2^2,\\
\bar x_2^2&=(-b^*x_1+a^*x_2)^2=b^{*2}x_1^2-2a^*b^*x_1x_2+a^{*2}x_2^2,
\end{aligned}
$$

したがって

$$
u\ \longrightarrow\ \text{3 次元表現}\quad\begin{pmatrix}a^2&2ab&b^2\\-ab^*&aa^*-bb^*&a^*b\\ b^{*2}&-2a^*b^*&a^{*2}\end{pmatrix}.
$$

**問：もう少し正式にできないか？**（実はこれで $SU(2)$ のすべてのユニタリ表現がすでに得られている。）

## 3.2　一般の既約表現 $A^{(j)}$

$SU(2)$ 群のすべての既約表現を統一的に与えるために、次の関数基底を考える（角運動量理論）：

$$
f^j(\vec r)\equiv\{f^j_m(x_1,x_2)\mid m=j,j-1,\dots,-j\},\qquad
f^j_m(x_1,x_2)=\frac{x_1^{\,j+m}x_2^{\,j-m}}{\sqrt{(j+m)!\,(j-m)!}},
$$

ここで $j=0,\tfrac12,1,\tfrac32,\dots$。

**関数変換演算子**（function transformation operator）を導入する（作用する空間は関数空間）：

$$
\bar f^j(\vec r)=P(u)f^j(\vec r)=f^j(u\vec r).
$$

$P(u)$ は関数に作用して、関数の形は変えずに引数だけを変換する。

![図 2](/posts/group-theory-note-4/fig_2.png)

$$
P(u)f^j_m(\vec r)=f^j_m(u\vec r)=\frac{(ax_1+bx_2)^{j+m}(-b^*x_1+a^*x_2)^{j-m}}{\sqrt{(j+m)!\,(j-m)!}} .
$$

二項定理で展開すると：

$$
P(u)f^j_m(\vec r)=\sum_{k=0}^{j+m}\sum_{k'=0}^{j-m}\frac{(-)^{j-m-k'}\sqrt{(j+m)!\,(j-m)!}}{(j+m-k)!\,k!\,(j-m-k')!\,k'!}\,
a^{j+m-k}b^k\,b^{*\,j-m-k'}a^{*\,k'}\,x_1^{2j-k-k'}x_2^{k+k'} .
$$

$m'=j-k-k'$ を導入すると：

$$
\begin{aligned}
P(u)f^j_m(\vec r)&=\sum_{m'=-j}^{j}\sum_k\frac{(-)^{k-m+m'}\sqrt{(j+m)!\,(j-m)!\,(j+m')!\,(j-m')!}}{(j+m-k)!\,(j-m'-k)!\,k!\,(k-m+m')!}\,
a^{j+m-k}a^{*\,j-m'-k}\\
&\qquad\times b^k\,b^{*\,k-m+m'}\cdot\frac{x_1^{\,j+m'}x_2^{\,j-m'}}{\sqrt{(j+m')!\,(j-m')!}}\\
&=\sum_{m'}A^{(j)}_{mm'}(u)\,f^j_{m'}(\vec r).
\end{aligned}
$$

> **【$SU(2)$ の既約表現】**
> 
> $$\begin{aligned} A^{(j)}_{mm'}(u)=\sum_k&\frac{(-)^{k-m+m'}\sqrt{(j+m)!\,(j-m)!\,(j+m')!\,(j-m')!}}{(j+m-k)!\,(j-m'-k)!\,k!\,(k-m+m')!}\\ &\times a^{j+m-k}\,a^{*\,j-m'-k}\,b^k\,b^{*\,k-m+m'}, \end{aligned}$$
>
> 和の範囲は $\max(0,m-m')\le k\le\min(j+m,\,j-m')$。 **$A^{(j)}(u)$ が $SU(2)$ のすべての非同値な既約ユニタリ表現を与えることが証明できる。**
>

$j=0,\tfrac12,1$ のときの表現空間の基底関数と行列の具体形：

$$
\begin{array}{c|l|l}
\hline
 & \text{基底関数} & \text{表現行列}\\\hline
j=0 & f^0_0=1 & A^{(0)}(u)=1\\\hline
j=\tfrac12 & f^{1/2}_{1/2}=x_1,\quad f^{1/2}_{-1/2}=x_2 & A^{(1/2)}(u)=u=\begin{pmatrix}a&b\\-b^*&a^*\end{pmatrix}\\[8pt]\hline
j=1 & f^{1}_{1}=\dfrac{x_1^2}{\sqrt2},\quad f^{1}_{0}=x_1x_2,\quad f^{1}_{-1}=\dfrac{x_2^2}{\sqrt2} &
A^{(1)}(u)=\begin{pmatrix}a^2&\sqrt2\,ab&b^2\\-\sqrt2\,ab^*&a^*a-b^*b&\sqrt2\,a^*b\\ b^{*2}&-\sqrt2\,a^*b^*&a^{*2}\end{pmatrix}\\[14pt]\hline
\end{array}
$$

## 3.3　偶奇性

$+u$、$-u$ は $SU(2)$ 群の 2 つの異なる元であり、行列表現は次を満たす。

$$
A^{(j)}(u)=(-1)^{2j}A^{(j)}(-u).
$$

1.  $j$ が整数 $\Rightarrow A^{(j)}(u)=A^{(j)}(-u)$：$SU(2)$ 群の**偶表現**（even representation）；

2.  $j$ が正の半奇数 $\Rightarrow A^{(j)}(u)=-A^{(j)}(-u)$：このとき $u$ と $A^{(j)}(u)$ は一対一に対応し、$SU(2)$ 群の**奇表現**（odd representation）である。

## 3.4　$SU(2)$ 群の指標

$SU(2)$ のすべての既約表現 $A^{(j)}$，$j\in\mathbb N/2$ がすでに得られたので、$A^{(j)}$ の指標を求めよう。 任意のユニタリ行列はユニタリ対角化できる：$\forall\,u\in SU(2)$ は $SU(2)$ の対角行列と同値にできる。

$$
SuS^\dagger=u_3(\psi)=\begin{pmatrix}e^{-i\psi/2}&0\\0&e^{i\psi/2}\end{pmatrix},\qquad 0\le\psi<4\pi .
$$

同じ類の元は同じ指標をもつ。さらに

$$
\begin{pmatrix}0&1\\-1&0\end{pmatrix}u_3(\psi)\begin{pmatrix}0&-1\\1&0\end{pmatrix}=u_3(-\psi)=u_3(4\pi-\psi),
$$

であるから、$u_3(\psi)$（$0\le\psi\le2\pi$）で $SU(2)$ 群のすべての類を代表でき、$\psi\in[0,2\pi]$ ですべての類がちょうど分けられる。

$A^{(j)}$ 表現において $u_3(\psi)$ に対応する行列（$a=e^{-i\psi/2}$，$b=0$）：

$$
A^{(j)}\big(u_3(\psi)\big)=\operatorname{diag}\big(e^{-ij\psi},\ e^{-i(j-1)\psi},\ \dots,\ e^{ij\psi}\big).
$$

トレースをとると

> **【$SU(2)$ の指標】**
> 
> $$\begin{aligned} \chi^{(j)}(\psi)\equiv\chi^{(j)}\big(u_3(\psi)\big)&=\sum_{m=-j}^{j}e^{-im\psi}=e^{-ij\psi}\sum_{n=0}^{2j}(e^{i\psi})^n\\ &=e^{-ij\psi}\,\frac{e^{i(2j+1)\psi}-1}{e^{i\psi}-1}=\frac{\sin\frac{(2j+1)\psi}{2}}{\sin\frac{\psi}{2}},\qquad j\in\frac{\mathbb N}{2}. \end{aligned}$$
>

## 3.5　$SO(3)$ 群の既約表現

$SU(2)\sim SO(3)$ の準同型関係と $SU(2)$ の既約表現がわかっている $\Rightarrow$ $SO(3)$ の既約表現。

$SU(2)\sim SO(3)$ の準同型関係より、

$$
u(\alpha\beta\gamma)=\begin{pmatrix}\cos\frac\beta2\,e^{-\frac i2(\alpha+\gamma)}&-\sin\frac\beta2\,e^{-\frac i2(\alpha-\gamma)}\\[3pt]
\sin\frac\beta2\,e^{\frac i2(\alpha-\gamma)}&\cos\frac\beta2\,e^{\frac i2(\alpha+\gamma)}\end{pmatrix}=\begin{pmatrix}a&b\\-b^*&a^*\end{pmatrix},
$$

よって $a=\cos\frac\beta2\,e^{-\frac i2(\alpha+\gamma)}$，$b=-\sin\frac\beta2\,e^{-\frac i2(\alpha-\gamma)}$。 $a(\alpha\beta\gamma)$、$b(\alpha\beta\gamma)$ を $A^{(j)}$ の行列表現に代入すれば、対応する行列表現 $D^{(j)}(\alpha\beta\gamma)$ が得られる：

$$
\begin{aligned}
D^{(j)}_{mm'}(\alpha\beta\gamma)=\sum_k&(-)^k\frac{\sqrt{(j+m)!\,(j-m)!\,(j+m')!\,(j-m')!}}{(j+m-k)!\,(j-m'-k)!\,k!\,(k-m+m')!}\\
&\times e^{-im\alpha}\Big(\cos\frac\beta2\Big)^{2j+m-m'-2k}\Big(\sin\frac\beta2\Big)^{2k-m+m'}e^{-im'\gamma}.
\end{aligned}
$$

**$j$、$k$ のとりうる値はどちらも変わらないが、群表現になっているかどうかはさらに確かめる必要がある。**

1.  $j=\tfrac12,\tfrac32,\dots$ のとき（$SO(3)$ は軌道角運動量の群）：$\pm u$ は同じ $(\alpha\beta\gamma)$ に対応するが、対応するのは $\pm D^{(j)}_{mm'}(\alpha\beta\gamma)$ なので、群表現にはならない。

![図 3](/posts/group-theory-note-4/fig_3.png)

（**二価を許す一般化された表現に拡張できる。**）

2.  $j=0,1,2,\dots$ のときは、二価性の問題は生じない：

![図 4](/posts/group-theory-note-4/fig_4.png)

$D^{(j)}(\alpha\beta\gamma)$，$j=0,1,2,\dots$ が $SO(3)$ 群のすべての非同値な既約表現であることが証明できる。

**ユニタリ性.** $D^{(j)}$ はユニタリ行列なので

$$
[D^{(j)}(g)]^\dagger=[D^{(j)}(g)]^{-1}=D^{(j)}(g^{-1}),\qquad [D^{(j)}(g)]^\dagger D^{(j)}(g)=D^{(j)}(g)[D^{(j)}(g)]^\dagger=1 .
$$

成分で書くと：$[D^{(j)}(g)^\dagger]_{mm'}=[D^{(j)}(g)]^*_{m'm}=[D^{(j)}(g)^{-1}]_{mm'}=[D^{(j)}(g^{-1})]_{mm'}$，

$$
\sum_l\big(D^{(j)}(g)\big)^*_{lm'}\big(D^{(j)}(g)\big)_{lm}=\delta_{mm'},\qquad
\sum_l\big(D^{(j)}(g)\big)^*_{m'l}\big(D^{(j)}(g)\big)_{ml}=\delta_{mm'} .
$$

さらに分解できる：$[D^{(j)}(\alpha\beta\gamma)]_{mm'}=e^{-im\alpha}\,d^{(j)}_{mm'}(\beta)\,e^{-im'\gamma}$。ここで $d^{(j)}_{mm'}(\beta)$ は $j$ 軸のまわりの角度 $\beta$ の回転の行列要素である：

> **【Wigner の $d$ 関数】**
> 
> $$\begin{aligned} d^{(j)}_{mm'}(\beta)=\sum_k&(-)^k\frac{\sqrt{(j+m)!\,(j-m)!\,(j+m')!\,(j-m')!}}{(j+m-k)!\,(j-m'-k)!\,k!\,(k-m+m')!}\\ &\times\Big(\cos\frac\beta2\Big)^{2j+m-m'-2k}\Big(\sin\frac\beta2\Big)^{2k-m+m'} . \end{aligned}$$
>
> $d^{(j)}_{mm'}(\beta)$ は $D^{(j)}_{mm'}(\alpha\beta\gamma)$ の nontrivial な部分である。
>

$d^{(j)}_{mm'}(\beta)$ の対称性：

$$
d^{(j)}_{mm'}(\beta)=(-1)^{m-m'}d^{(j)}_{m'm}(\beta),\qquad d^{(j)}_{mm'}(-\beta)=d^{(j)}_{m'm}(\beta),
$$

$$
d^{(j)}_{mm'}(\beta)=d^{(j)}_{-m',-m}(\beta),\qquad d^{(j)}_{mm'}(\pi-\beta)=(-1)^{j-m'}d^{(j)}_{-m',m}(\beta).
$$

以上の 4 式は上の $d$ の公式で数値的に確認済みである。

## 4　SU(2) と SO(3) 群の Lie 代数

本節では $SU(2)$ と $SO(3)$ のリー代数を扱う。

## 4.1　定義

Lie 代数の定義は次のとおりである。

> **【Lie 代数】**
>
> $g$ を数体 $K$ 上の線形空間とし、$\forall\,x,y\in g$ に対して積を $[x,y]=xy-yx$ で定義する。この積（**交換子**（commutator）、または**リー積**（Lie product））が次を満たすとき
>
> 1.  閉包性：$x,y\in g\Rightarrow[x,y]\in g$；
>
> 2.  双線形性：$[x,ay+bz]=a[x,y]+b[x,z]$，$[ax+by,z]=a[x,z]+b[y,z]$；
>
> 3.  反対称性：$[x,y]=-[y,x]$；
>
> 4.  Jacobi 恒等式：$[[x,y],z]+(\text{巡回置換})=0$，
>
> $g$ を **Lie 代数**（Lie algebra）という。

## 4.2　生成元と構造定数

リー代数 $g$ には基底 $\{X_1,\dots,X_n\}$ が存在し、$g$ の任意の元はこの基底の線形結合で書ける：

$$
g=\Big\{\sum_i\alpha_iX_i\ \Big|\ \alpha_i\in K,\ i=1,2,\dots,n\Big\}.
$$

$n$ を $g$ の次元といい、$X_i$ を $g$ の**生成元**（generator）という。 $X_i$ どうしの交換関係がわかっていれば、任意の 2 元の交換子もわかる：

> **【構造定数】**
> 
> $$[X_i,X_j]=\sum_{k=1}^nC_{ij}^{\,k}X_k ,$$
>
> $n^3$ 個の定数 $C_{ij}^{\,k}$ を**構造定数**（structure constants）という。
>

これらは $n^3$ 個の独立な値ではない。Lie 代数の性質より：

$$
\begin{aligned}
\text{反対称性}&\ \Rightarrow\ C_{ij}^{\,k}=-C_{ji}^{\,k},\\
\text{Jacobi}&\ \Rightarrow\ \sum_{k=1}^n\big(C_{ij}^{\,k}C_{kq}^{\,p}+C_{jq}^{\,k}C_{ki}^{\,p}+C_{qi}^{\,k}C_{kj}^{\,p}\big)=0 .
\end{aligned}
$$

リー代数は**リーの三定理**（Lie’s three theorems）を基礎とする $\Rightarrow$ リー群の無限小の元は上記の Lie 代数を満たす； **単位元近傍の Lie 代数の性質でリー群全体を特徴づけられる**（無限小から有限の大きさを生成する）。 **リー代数の生成元の数 $=$ リー群のパラメータの数。**

## 4.3　$SU(2)$ の Lie 代数

$$
SU(2)=\{u\in GL(2,\mathbb C)\mid u^\dagger u=uu^\dagger=E,\ \det u=1\}.
$$

$E$ の近傍の $u=E-iM$，$|M|\to0$ を考える。ユニタリ条件

$$
(E-iM)^\dagger(E-iM)=E+i(M^\dagger-M)+O(M^2)=E\ \Rightarrow\ M^\dagger=M ,
$$

より、$M$ はエルミート行列である。独立な $M$ は $\{E,\vec\sigma\}$ $\Rightarrow$ $M=\delta_0E+\vec\delta\cdot\vec\sigma$。さらに次が要求される。

$$
\det u=\det(E-iM)=\det\begin{pmatrix}1-i\delta_0-i\delta_z&-i\delta_x-\delta_y\\-i\delta_x+\delta_y&1-i\delta_0+i\delta_z\end{pmatrix}
=1-2i\delta_0+O(\delta^2)=1\ \Rightarrow\ \delta_0=0 ,
$$

よって $M=\vec\delta\cdot\vec\sigma$，$|\vec\delta|\to0$。したがって $SU(2)$ の単位元に無限に近い群の元は $E-i\vec\delta\cdot\vec\sigma$ と表せる。 $\sigma_i$ のリー積

$$
[\sigma_x,\sigma_y]=2i\sigma_z,\qquad[\sigma_y,\sigma_z]=2i\sigma_x,\qquad[\sigma_z,\sigma_x]=2i\sigma_y
$$

は双線形性、反対称性、Jacobi 恒等式を満たす。

> **【$su(2)$】**
>
> $\{\sigma_i\}$ は閉じたリー代数構造をなし、これを $SU(2)$ 群のリー代数 $su(2)$ という。 これは単位元近傍でしか定義されていないが、リーの三定理により、$SU(2)$ 全体の Lie 代数は生成元の交換関係で完全に決まる。

$su(2)$ の任意の元は 3 つの生成元 $\sigma_i$ の線形結合で与えられる（定義された積は交換子）：

$$
X=\vec r\cdot\vec\sigma=\begin{pmatrix}z&x-iy\\x+iy&-z\end{pmatrix}\in su(2).
$$

**$su(2)$ の生成元と $SU(2)$ の群の元との関係**：$e^{-i[su(2)]}=SU(2)$。$\lim_{n\to\infty}(1+T/n)^n=e^T$ より、

$$
\begin{aligned}
\lim_{n\to\infty}\Big(E-i\frac Xn\Big)^n&=e^{-iX}=e^{-i\vec r\cdot\vec\sigma}=\sum_{n=0}^\infty\frac{(-i\vec r\cdot\vec\sigma)^n}{n!}\\
&=\begin{pmatrix}\cos r-i\frac zr\sin r&-i\frac xr\sin r-\frac yr\sin r\\[3pt]-i\frac xr\sin r+\frac yr\sin r&\cos r+i\frac zr\sin r\end{pmatrix}\in SU(2).
\end{aligned}
$$

$SU(2)$ の元は $su(2)$ の元から**指数写像**によって得られる。

## 4.4　$SO(3)$ の Lie 代数

無限小の元 $E+M$（このとき $M$ は実行列）について、直交条件 $\Rightarrow M^T=-M$。独立な $3\times3$ 実反対称行列は

$$
I_x=\begin{pmatrix}0&0&0\\0&0&-1\\0&1&0\end{pmatrix},\qquad I_y=\begin{pmatrix}0&0&1\\0&0&0\\-1&0&0\end{pmatrix},\qquad I_z=\begin{pmatrix}0&-1&0\\1&0&0\\0&0&0\end{pmatrix}.
$$

すると $M=\delta\vec\psi\cdot\vec I=\delta\psi\,\vec n\cdot\vec I$ であり、$\vec n$ は $\delta\vec\psi$ 方向の単位ベクトル $(\sin\theta\cos\varphi,\sin\theta\sin\varphi,\cos\theta)$ である。 $M$ をエルミートな形に書くこともできる：$J_i=iI_i$（角運動量）とおくと、

$$
E+M=E-i\,\delta\psi\,\vec n\cdot\vec J .
$$

$J_i$ のリー積 $[J_i,J_j]=i\varepsilon_{ijk}J_k$ が Lie 代数の定義を満たすことが示せる。

> **【$o(3)$ と指数写像】**
>
> $J_i$ は $SO(3)$ のリー代数を張り、これを $o(3)$ と書く。$SO(3)$ の元と $J_i$ の関係もやはり指数写像である（$Y=\psi\,\vec n\cdot\vec J$）：
> 
> $$\begin{aligned} C_{\vec n}(\psi)&=\lim_{m\to\infty}\Big(E-i\frac Ym\Big)^m=e^{-i\psi\vec n\cdot\vec J} =1+\sum_{k=0}^\infty\frac{\psi^{2k+1}}{(2k+1)!}(-i\vec n\cdot\vec J)^{2k+1}+\sum_{k=1}^\infty\frac{\psi^{2k}}{(2k)!}(-i\vec n\cdot\vec J)^{2k}\\ &=\begin{pmatrix} n_x^2(1-\cos\psi)+\cos\psi & n_xn_y(1-\cos\psi)-n_z\sin\psi & n_xn_z(1-\cos\psi)+n_y\sin\psi\\ n_xn_y(1-\cos\psi)+n_z\sin\psi & n_y^2(1-\cos\psi)+\cos\psi & n_yn_z(1-\cos\psi)-n_x\sin\psi\\ n_xn_z(1-\cos\psi)-n_y\sin\psi & n_yn_z(1-\cos\psi)+n_x\sin\psi & n_z^2(1-\cos\psi)+\cos\psi \end{pmatrix}. \end{aligned}$$
>

これは $C_{\vec n}(\psi)=C_{C_k(\varphi)C_j(\theta)k}(\psi)=C_k(\varphi)\,C_j(\theta)\,C_k(\psi)\,C_j(\theta)^{-1}C_k(\varphi)^{-1}$ と一致する。

## 4.5　$su(2)$ と $o(3)$ の同型関係

リー代数どうしにも同型（一対一対応）の関係がある。$\vec J\,{}'=\frac12\vec\sigma$（$su(2)$ の生成元）とスケールし直すと、$J'$ と $J$ は同じ交換関係をもち、$su(2)\cong o(3)$。

$$
\begin{array}{c|c|c|c|c}
\hline
\text{リー代数} & \text{生成元} & & \text{群の元} & \text{リー群}\\\hline
su(2) & \vec\sigma & \Longrightarrow & e^{-i\vec r\cdot\vec\sigma}=e^{-i\vec r\,{}'\cdot\vec J\,{}'},\ \ |\vec r\,{}'|\in[0,4\pi) & SU(2)\\\hline
o(3) & \vec J & \Longrightarrow & e^{-i\vec r\cdot\vec J},\ \ |\vec r|\in[0,2\pi) & SO(3)\\\hline
\end{array}
$$

**しかし $SU(2)$ と $SO(3)$ は同型ではない。パラメータの範囲が異なるからである。**

## 4.6　$o(3)$ の既約表現

$su(2)$ と $o(3)$ は同型なので、$o(3)$ のものだけを求めればよい。$o(3)$ の積の関係を満たす準同型な行列群（群表現）は一意ではない。 $o(3)$ のすべての非同値な群表現を求める $\Rightarrow$ 指数写像で群の表現が得られる；生成元の行列表現さえわかればよい。

**表現の求め方.** (1) 作用する空間の基底を一組選ぶ；(2) 生成元を作用させ、基底で展開する。よく使われる方法：

1.  角運動量の量子力学：$[J^2,J_z]=0$，$|\phi m\rangle$ を作用の基底とする；

2.  ボソン法：$a_1,a_2$ の 2 つの boson mode $\Rightarrow$ $J$、$J_z$；

3.  微分法。

#### (1) 角運動量の量子力学.

表現空間の基底を $|\phi m\rangle$ にとる：$J^2|\phi m\rangle=\phi|\phi m\rangle$，$J_0|\phi m\rangle=m|\phi m\rangle$。 **球面調和型の生成元**：

$$
J_0=J_z,\qquad J_{\pm1}=\mp\frac{1}{\sqrt2}(J_x\pm iJ_y),
$$

このとき

$$
[J_0,J_{\pm1}]=\pm J_{\pm1},\qquad [J_{+1},J_{-1}]=-J_0,\qquad J_0^\dagger=J_0,\qquad J_{\pm1}^\dagger=-J_{\mp1}.
$$

$J_0(J_{\pm1}|\phi m\rangle)=(m\pm1)(J_{\pm1}|\phi m\rangle)$ より、$|\phi(m\pm1)\rangle\propto J_{\pm1}|\phi m\rangle$。

**この空間での行列要素を求めよう。**

$$
\langle\phi m|J_{+1}|\phi(m-1)\rangle=\langle\phi(m-1)|J_{+1}^\dagger|\phi m\rangle^*=-\langle\phi(m-1)|J_{-1}|\phi m\rangle^* .
$$

$[J_{+1},J_{-1}]=-J_0$ を用い、$J_{\pm1}$ は隣り合う $m$ どうししか結ばない（これらの行列要素だけが非零）ことに注意すると：

$$
\begin{aligned}
\langle\phi m|J_{+1}J_{-1}|\phi m\rangle&=\langle\phi m|J_{-1}J_{+1}|\phi m\rangle-m,\\
\langle\phi m|J_{+1}|\phi(m-1)\rangle\langle\phi(m-1)|J_{-1}|\phi m\rangle&=\langle\phi m|J_{-1}|\phi(m+1)\rangle\langle\phi(m+1)|J_{+1}|\phi m\rangle-m .
\end{aligned}
$$

したがって

$$
-|\langle\phi m|J_{+1}|\phi(m-1)\rangle|^2=-|\langle\phi m|J_{-1}|\phi(m+1)\rangle|^2-m ,
$$

となり、**漸化式**（recursion relation）が得られる：

$$
\begin{aligned}
{}|\langle\phi(m-1)|J_{-1}|\phi m\rangle|^2&=|\langle\phi m|J_{-1}|\phi(m+1)\rangle|^2+m,\\
{}|\langle\phi(m+1)|J_{+1}|\phi m\rangle|^2&=|\langle\phi m|J_{+1}|\phi(m-1)\rangle|^2-m .
\end{aligned}
$$

有限次元の既約表現なので、$m$ には必ず最大値 $\hat m$ と最小値 $\check m$ があり、$\langle\phi\hat m|J_{-1}|\phi(\hat m+1)\rangle=0$。漸化式を用いると、

$$
{}|\langle\phi(\hat m-1)|J_{-1}|\phi\hat m\rangle|^2=|\langle\phi\hat m|J_{-1}|\phi(\hat m+1)\rangle|^2+\hat m=\hat m,\ \dots
$$

これより

$$
{}|\langle\phi(\hat m-(i+1))|J_{-1}|\phi(\hat m-i)\rangle|^2=(i+1)\Big(\hat m-\frac i2\Big),\qquad i=0,1,2,\dots
$$

$m$ の最小値を $\check m=\hat m-i_0$ とすると、$|\langle\phi(\hat m-(i_0+1))|J_{-1}|\phi(\hat m-i_0)\rangle|^2=(i_0+1)(\hat m-\frac{i_0}2)=0$ であり、 $i_0=2\hat m$，$\check m=-\hat m\equiv-j$ が求まる。よって

$$
{}|\langle\phi(m-1)|J_{-1}|\phi m\rangle|^2=\frac12(j+m)(j-m+1),\qquad |\langle\phi(m+1)|J_{+1}|\phi m\rangle|^2=\frac12(j-m)(j+m+1),
$$

位相因子は未定である。

> **【Condon–Shortley 規約のもとでの行列要素】**
>
> 通常は **Condon–Shortley 規約**（Condon–Shortley phase convention）をとり、その結果
> 
> $$\begin{aligned} \langle\phi(m-1)|J_{-1}|\phi m\rangle&=\sqrt{\tfrac12(j+m)(j-m+1)},\\ \langle\phi(m+1)|J_{+1}|\phi m\rangle&=-\sqrt{\tfrac12(j-m)(j+m+1)}, \end{aligned}$$
>
> かつ $\langle\phi m|J^2|\phi m\rangle=j(j+1)$。これで $o(3)$ の、$|jm\rangle$ 上での既約表現が得られた。
>

![図 5](/posts/group-theory-note-4/fig_5.png)

上昇演算子 $J_{+1}$ と下降演算子 $J_{-1}$ の基底 $|jm\rangle$ への作用。各行が一つの既約表現 $j$ を表し、  
右端の点がその表現の最高ウェイト状態 $|jj\rangle$、左端の点が最低ウェイト状態 $|j,-j\rangle$ である。

#### (2) ボソン法.

**Schwinger の方法**（Schwinger boson method）：$\vec J=\frac12A^\dagger\vec\sigma A$，$A=\begin{pmatrix}a_1\\a_2\end{pmatrix}$。すると

$$
\begin{aligned}
J_{+1}&=-\tfrac{1}{\sqrt2}J_+=-\tfrac{1}{\sqrt2}a_1^\dagger a_2, & J_0&=\tfrac12(N_1-N_2),\\
J_{-1}&=+\tfrac{1}{\sqrt2}J_-=+\tfrac{1}{\sqrt2}a_2^\dagger a_1, & J^2&=\tfrac14(N_1+N_2)(N_1+N_2+2).
\end{aligned}
$$

これらを $|n_1n_2\rangle=\dfrac{(a_1^\dagger)^{n_1}(a_2^\dagger)^{n_2}}{\sqrt{n_1!\,n_2!}}|00\rangle$ に作用させると、$m=\frac12(n_1-n_2)$，$j=\frac12(n_1+n_2)$。 **このときの結果は Condon–Shortley 規約による結果と一致する。**

#### (3) 微分法.

$$
a\longleftrightarrow\frac{\partial}{\partial x},\qquad a^\dagger\longleftrightarrow x,\qquad [a,a^\dagger]=1\longleftrightarrow[\partial_x,x]=1 .
$$

したがって $J$ のボソン実現から微分による実現が得られる：

$$
J_{+1}=-\frac{1}{\sqrt2}x_1\frac{\partial}{\partial x_2},\qquad J_{-1}=+\frac{1}{\sqrt2}x_2\frac{\partial}{\partial x_1},\qquad
J_0=\frac12\Big(x_1\frac{\partial}{\partial x_1}-x_2\frac{\partial}{\partial x_2}\Big),
$$

$$
{}|jm\rangle=\frac{x_1^{\,j+m}x_2^{\,j-m}}{\sqrt{(j+m)!\,(j-m)!}} ,
$$

これはちょうど §3 の関数基底 $f^j_m(x_1,x_2)$ である。

## 4.7　$o(3)$ の既約表現と $SO(3)$ の既約表現の関係

作用する空間は同じであり、$|jm\rangle=f^j_m(x_1,x_2)$ を基底として行列表現が得られる。

$$
\begin{aligned}
D^{j}_{m'm}(\alpha\beta\gamma)&=\langle jm'|R(\alpha\beta\gamma)|jm\rangle
=\langle jm'|e^{-i\alpha J_z}e^{-i\beta J_y}e^{-i\gamma J_z}|jm\rangle\\
&=e^{-im'\alpha}\langle jm'|e^{-i\beta J_y}|jm\rangle e^{-im\gamma}
=e^{-im'\alpha}\,d^{\,j}_{m'm}(\beta)\,e^{-im\gamma}.
\end{aligned}
$$

これが $SO(3)$ の既約表現であり、$j=0,1,2,\dots$。 **$o(3)\cong su(2)$ より、同様に $SU(2)$ の既約表現も得られ、$j\in\mathbb N/2$。**

## 5　SO(3) 群表現の直積（角運動量の合成）

$D^{(j)}$ はユニタリ表現であり、$D^{(j_1)}\otimes D^{(j_2)}$ もユニタリ表現で、一般には可約である：

$$
D^{(j_1)}\otimes D^{(j_2)}=\sum_j\oplus\,a_jD^{(j)} .
$$

$D^{(j)}$ が現れる回数 $a_j$ は指標理論で計算できる。

$$
\chi^{(j)}(\psi)\equiv\operatorname{Tr}D^{(j)}(\psi00)=\sum_{m=-j}^{j}e^{-im\psi}=\frac{\sin\frac{(2j+1)\psi}{2}}{\sin\frac\psi2},
$$

より、$D^{(j_1)}\otimes D^{(j_2)}$ の指標は

$$
\begin{aligned}
\chi^{(j_1\times j_2)}(\psi)&=\chi^{(j_1)}(\psi)\,\chi^{(j_2)}(\psi)=\sum_{m_1=-j_1}^{j_1}e^{-im_1\psi}\sum_{m_2=-j_2}^{j_2}e^{-im_2\psi}\\
&=\sum_{j=|j_1-j_2|}^{j_1+j_2}\ \sum_{m=-j}^{j}e^{-im\psi}=\sum_{j=|j_1-j_2|}^{j_1+j_2}\chi^{(j)}(\psi),
\end{aligned}
$$

よって $j$ は $2\min(j_1,j_2)+1$ 個の値をとる。

> **【Clebsch–Gordan 定理】**
> 
> $$D^{(j_1)}\otimes D^{(j_2)}=\sum_{j=|j_1-j_2|}^{j_1+j_2}\oplus\,D^{(j)} .$$
>

**例 1**　 $D^{(2)}\otimes D^{(3)}=D^{(1)}\oplus D^{(2)}\oplus\cdots\oplus D^{(5)}$，次元は $5\times7=3+5+\cdots+11$。

## 5.1　CG 係数

$D^{(j_1)}\otimes D^{(j_2)}$ はユニタリ表現なので、あるユニタリ行列 $S$ が必ず存在して $D^{(j_1)}\otimes D^{(j_2)}$ を対角化する：

$$
S\big(D^{(j_1)}\otimes D^{(j_2)}\big)S^\dagger=\begin{pmatrix}D^{(j_1+j_2)}&&\\&\ddots&\\&&D^{(|j_1-j_2|)}\end{pmatrix}\equiv M .
$$

$D^{(j_1)}\otimes D^{(j_2)}$ の行と列は $(m_1m_2)$ でラベルし、$D^{(j)}$ は $(j,m)$ でラベルする；$S$ は列を $m_1m_2$、行を $jm$ でラベルできる：

$$
S^{j_1j_2}_{jm,m_1m_2}\equiv S_{jm,m_1m_2},\qquad M_{j'm',jm}=\delta_{j'j}D^{(j)}_{m'm} .
$$

すると成分の形で

$$
\sum_{m_1'm_2'm_1m_2}S_{j'm',m_1'm_2'}\big(D^{(j_1)}\otimes D^{(j_2)}\big)_{m_1'm_2',m_1m_2}S^*_{jm,m_1m_2}=\delta_{j'j}D^{(j)}_{m'm} ,
$$

<strong>$\Rightarrow$ $S_{jm,m_1m_2}$ は $SO(3)$ の </strong>CG 係数<strong>（Clebsch–Gordan coefficients）である。</strong>

表現空間から見ると、$|j_1m_1\rangle\otimes|j_2m_2\rangle$ は直積表現の基底であり、$|jm\rangle$（$j=|j_1-j_2|,\dots,j_1+j_2$）もそうである：

$$
{}|jm\rangle=\sum_{m_1m_2}S_{jm,m_1m_2}\,|j_1m_1\rangle\otimes|j_2m_2\rangle .
$$

Condon–Shortley の位相因子を用いると、次が得られる。

> **【CG 係数（Racah の公式）】**
> 
> $$\begin{aligned} S_{jm,m_1m_2}=\delta_{m,m_1+m_2}&\sqrt{\frac{(2j+1)(j+j_1-j_2)!\,(j-j_1+j_2)!\,(-j+j_1+j_2)!\,(j+m)!\,(j-m)!}{(j+j_1+j_2+1)!\,(j_1+m_1)!\,(j_1-m_1)!\,(j_2+m_2)!\,(j_2-m_2)!}}\\ &\times\sum_k\frac{(-1)^{j_1-m_1+k}\,(j+j_1-m_2-k)!\,(j_2+m_2+k)!}{k!\,(j-m-k)!\,(j+j_1-j_2-k)!\,(k-j_1+j_2+m)!} . \end{aligned}$$
>

（上式は $j_1,j_2\le2$ のすべての場合について、sympy の CG 係数と一項ずつ照合済みである。）

CG 係数には別の名前と記号もある：Wigner 係数 $C^{j_1j_2j}_{m_1m_2m}$；これと密接に関係するのが **3j 記号**（3j symbol） $\left(\begin{smallmatrix}j_1&j_2&j\\m_1&m_2&m\end{smallmatrix}\right)$ である。

**$\ge3$ 個の角運動量の合成に一般化できる**：**Racah 係数**（Racah coefficients）、または 6j 係数。

## 6　既約テンソル演算子

**既約テンソル演算子**（irreducible tensor operator）を導入する理由：

1.  演算子の分類：**座標が変わったとき、既約テンソル演算子は決まった変換規則に従う**；

2.  角運動量固有状態の間での既約テンソル演算子の行列計算を簡単にする。

## 6.1　演算子の変換

古い座標で、関数 $\varphi(\vec r)$ に演算子 $T(\vec r)$ が作用して別の関数 $\psi(\vec r)$ になるとする：

$$
\psi(\vec r)=T(\vec r)\,\varphi(\vec r).
$$

古い座標に回転操作 $g\in SO(3)$ を施すと、新しい座標で関数と演算子はそれぞれ次のようになる。

$$
\varphi(\vec r)\to\varphi'(\vec r\,{}')=P_g\varphi(\vec r\,{}'),\qquad \psi(\vec r)\to\psi'(\vec r\,{}')=P_g\psi(\vec r\,{}'),\qquad T(\vec r)\to T'(\vec r\,{}'),
$$

$P_g$ は $g$ に付随する関数変換演算子であり、ユニタリである：$P_g^\dagger=P_g^{-1}$。

**座標が変わっても（座標軸が回転しても）空間の同じ点での関数値は変わらず、新しい座標では関数の形が変わる**；等式 $\psi'(\vec r\,{}')=T'(\vec r\,{}')\varphi'(\vec r\,{}')$ の形は不変である。したがって

$$
P_g\psi(\vec r\,{}')=T'(\vec r\,{}')\,P_g\varphi(\vec r\,{}'),\qquad\text{または}\qquad \psi(\vec r)=P_g^{-1}T'(\vec r)\,P_g\,\varphi(\vec r).
$$

> **【演算子の変換】**
> 
> $$T'(\vec r)=P_g\,T(\vec r)\,P_g^{-1}=P_g\,T(\vec r)\,P_g^\dagger .$$
>

## 参考文献

1. 韩其智，孙洪洲．《群论》．北京：北京大学出版社，1987．
2. 阮东．群论讲义．清华大学物理系．
