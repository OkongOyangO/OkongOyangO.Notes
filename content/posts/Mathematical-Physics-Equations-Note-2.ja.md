---
title: "😶数理方程式ノート(2)｜変数分離法、球関数、円柱関数"
date: 2021-01-14T23:27:17+08:00
draft: false
math: true
tags: ["Mathematical Physics", "Differential Equations", "Special Functions", "Handwritten Notes"]
categories: ["Physics Notes"]
---

やっと数理の試験が終わって、しがない🐔の私にも冬休みがやってきた。

<!--more-->

実家に帰ると快適ゾーンにどっぷり浸かって抜け出せなくなる、ぼーっとしていてはいけない！

冬休みは自分を失望させないでいられたらいいな～TAT

**手書き原稿（PDF）：**[mathphys_02_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/mathphys_02/mathphys_02_handwritten.pdf)

**LaTeX 組版版（PDF）：**[mathphys_02_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/mathphys_02/mathphys_02_latex.pdf)

> 原文は知乎（中国語）に掲載：<https://zhuanlan.zhihu.com/p/344393525>

---

## Chap. 6　変数分離法

## 6.1　導入

**1 階線形 PDE.** （境界）曲線 $\gamma:\ \big(x=x(t),\ y=y(t)\big)$ が与えられているとき、（関数）$u=u(x,y)$ について

$$
\begin{cases} a(x,y,u)\,\dfrac{\partial u}{\partial x}+b(x,y,u)\,\dfrac{\partial u}{\partial y}=c(x,y,u) & \text{(1)}\\[8pt] u\big|_\gamma=u\big(x(t),y(t)\big)=z(t) & \text{(2)} \end{cases}
$$

曲線 $\gamma$ 上では、$u$ は $z(t)$ に従って変化する。

曲面 $z=u(x,y)$ を求めたいので、$z$ を $u$ の代わりに用いる。

**解.** 次のようにおく

$$
d\lambda=\frac{dx}{a}=\frac{dy}{b}=\frac{dz}{c},
$$

すると

$$
\frac{dx}{d\lambda}\frac{\partial z}{\partial x}+\frac{dy}{d\lambda}\frac{\partial z}{\partial y}=\frac{dz}{d\lambda},
$$

多変数の合成関数の微分と同様である。したがって、$\lambda$ をパラメータとし、

$$
d\lambda=\frac{dx}{a}=\frac{dy}{b}=\frac{dz}{c}
$$

を満たす曲線は必ず (1) を満たす。すると次の曲線が得られる

$$
x=x^*(\lambda,C_1,C_2,C_3),\qquad y=y^*(\lambda,C_1,C_2,C_3),\qquad z=z^*(\lambda,C_1,C_2,C_3),
$$

$C_1,C_2,C_3$ は積分後に残る 3 つの未定の「定数」である。

$u|_\gamma=z(t)$ が、$\lambda$ をパラメータとする曲線族の中の特別な 1 本になるようにしたい（$\lambda=0$ のとき上の曲線が $\gamma$ になるとしてよい）。代入すると

$$
C_1=C_1(t),\qquad C_2=C_2(t),\qquad C_3=C_3(t),
$$

となる

$$
x=x^*\big(\lambda,C_1(t),\cdots,C_3(t)\big),\quad \cdots
$$

![图 1](/posts/mathematical-physics-equations-note-2/fig_1.png)

*図中の表記：曲线 = 曲線*

すなわち

$$
\begin{cases} x=X(\lambda,t)\\ y=Y(\lambda,t)\\ z=Z(\lambda,t)\end{cases}
$$

パラメータ表示された曲面、すなわち曲面 $z=u(x,y)$ のパラメータ形式が得られる。あとは $\lambda,t$ を消去すればよい：

$$
z=Z\big(\Lambda(x,y),T(x,y)\big)=u(x,y).
$$

**解の存在と一意性：** 正則な変換 $(x,y)\leftrightarrow(\lambda,t)$ を考えると、ヤコビ行列式は

$$
J=\begin{vmatrix}\dfrac{\partial x}{\partial t}&\dfrac{\partial y}{\partial t}\\[8pt]\dfrac{\partial x}{\partial\lambda}&\dfrac{\partial y}{\partial\lambda}\end{vmatrix} =\begin{vmatrix}x'(t)&y'(t)\\ a\big(x(t),\cdots\big)&b\big(x(t),\cdots\big)\end{vmatrix}\neq0 .
$$

**$\geq2$ 階の PDE**

$$
\left.\begin{array}{r} \left.\begin{array}{l}\text{PDE}\\ \text{境界条件}\end{array}\right\}\ \text{一般解（重ね合わせ係数を含む）}\\[10pt] \text{定解条件（初期条件）} \end{array}\right\}\ \text{定解}
$$

## 6.2　両端固定弦の自由振動

$$
\begin{cases} \dfrac{\partial^2u}{\partial t^2}-a^2\dfrac{\partial^2u}{\partial x^2}=0 & \text{方程式}\\[8pt] u|_{x=0}=0,\quad u|_{x=l}=0 & \text{境界条件}\\[4pt] u|_{t=0}=\phi(x),\quad \dfrac{\partial u}{\partial t}\Big|_{t=0}=\psi(x) & \text{初期条件} \end{cases}
$$

特解が変数分離の形をもつと仮定する

$$
u(x,t)=X(x)T(t).
$$

代入すると

$$
\frac{X''(x)}{X(x)}=\frac{1}{a^2}\frac{T''(t)}{T(t)} .
$$

LHS $\Rightarrow$ $t$ に依存せず、RHS $\Rightarrow$ $x$ に依存しないので、

$$
\Rightarrow\ \frac{X''(x)}{X(x)}=\frac{1}{a^2}\frac{T''(t)}{T(t)}=-\lambda=\text{定数}.
$$

$\Rightarrow$ 境界条件

$$
\left.\begin{array}{l}X(0)T(t)=0\\ X(l)T(t)=0\end{array}\right\}\ \overset{\ T(t)\neq0\ }{\Longrightarrow}\ X(0)=X(l)=0 .
$$

**初期条件は変数分離には使えない。** 次より

$$
\begin{cases} X(0)=X(l)=0\\[2pt] \dfrac{X''(x)}{X(x)}=\dfrac{1}{a^2}\dfrac{T''(t)}{T(t)}=-\lambda\end{cases} \qquad\text{ゆえに}\qquad \lambda_n=\Big(\frac{n\pi}{l}\Big)^2 .
$$

特定の $\lambda$ のみが条件を満たし、このような $\{\lambda_n\}$ を**固有値**（eigenvalue）と呼ぶ。

> **【Summary：変数分離】**
>
> - 目標：変数分離形の非零解 $u(x,t)=X(x)T(t)$ を求めること；
>
> - 結果：$X(x)$、$T(t)$ が満たす ODE
> 
> $$X''+\lambda X=0,\quad X(0)=X(l)=0;\qquad T''+\lambda a^2T=0 ;$$
> 
> - 条件：偏微分方程式と境界条件が**斉次**であること。

次を解くことになる

$$
X''+\lambda X=0,\qquad X(0)=X(l)=0\ \ \text{(一組の斉次境界条件)}.
$$

特定の $\lambda$ を求めること $\Rightarrow$ $X(x)$ に対する ODE の定解問題、すなわち**固有値問題**（eigenvalue problem）である。

- $\lambda=0$：零解 $\Rightarrow$ $\lambda=0$ は固有値ではない；

- $\lambda\neq0$：一般解は $A\sin\sqrt\lambda x+B\cos\sqrt\lambda x$。

境界条件を課すと：

$$
\lambda_n=\Big(\frac{n\pi}{l}\Big)^2\ \text{：固有値},\qquad X_n(x)=\sin\frac{n\pi}{l}x\ \text{：固有関数}.
$$

ここで $X_n$ を**固有関数**（eigenfunction）と呼ぶ。

**次に特解と一般解を求める.** 各 $\lambda_n$ について $T''+a^2\lambda_nT=0$ であり、次を得る

$$
T_n(t)=C_n\sin\frac{n\pi}{l}at+D_n\cos\frac{n\pi}{l}at\qquad\Big(=\tilde C_n\,e^{i\frac{n\pi a}{l}t}\Big).
$$

特解：

$$
u_n(x,t)=\tilde C_n\,e^{in\omega t}\sin n\omega\frac{x}{a} .
$$

単独の特解：境界条件は満たす；初期値は（必ずしも満たさない）。

特解を重ね合わせ、初期条件を満たすようにする：

$$
u(x,t)=\sum_{n=1}^{\infty}\Big(C_n\sin\frac{n\pi}{l}at+D_n\cos\frac{n\pi}{l}at\Big)\sin\frac{n\pi}{l}x ,
$$

一般解（境界条件を満たす）。一般解が初期値を満たすようにすると：

$$
\sum_{n=1}^\infty D_n\sin\frac{n\pi x}{l}=\phi(x),\qquad \sum_{n=1}^\infty C_n\frac{n\pi a}{l}\sin\frac{n\pi x}{l}=\psi(x).
$$

係数の決定：固有関数の直交性

$$
\int_0^lX_n(x)X_m(x)\,dx=0,\qquad n\neq m .
$$

then

$$
\int_0^l\phi(x)\sin\frac{m\pi x}{l}\,dx=D_m\int_0^l\sin^2\frac{m\pi x}{l}\,dx=D_m\cdot\frac l2,\qquad \int_0^l\psi(x)\sin\frac{m\pi x}{l}\,dx=C_m\cdot\frac{m\pi a}{2}
$$

$$
\Rightarrow\quad D_n=\frac2l\int_0^l\phi(x)\sin\frac{n\pi x}{l}\,dx,\qquad C_n=\frac{2}{n\pi a}\int_0^l\psi(x)\sin\frac{n\pi x}{l}\,dx .
$$

### 6.2.6　固有関数の直交性の証明

$X''+\lambda X=0$、より一般の境界条件：

$$
\alpha_1X(0)+\beta_1X'(0)=0,\qquad \alpha_2X(l)+\beta_2X'(l)=0 .
$$

$\alpha_1$ と $\beta_1$、$\alpha_2$ と $\beta_2$ はそれぞれ同時には 0 でない。異なる固有値に対応する固有関数は、やはり $[0,l]$ 上で直交する。

第 I 種境界条件；$\alpha\neq0$；$\beta=0$。

第 II 種；$\alpha=0$；$\beta\neq0$。

第 III 種；$\alpha\neq0$；$\beta\neq0$。

$$
X_nX_m''-X_n''X_m=(\lambda_n-\lambda_m)X_mX_n ,
$$

積分すると：

$$
(\lambda_n-\lambda_m)\int X_mX_n=\int\big(X_nX_m''-X_n''X_m\big) =\int d\big(X_nX_m'-X_n'X_m\big)=X_nX_m'-X_n'X_m\Big|_0^l .
$$

境界条件が斉次であることから

$$
\begin{pmatrix}\alpha_1&\beta_1\\ \alpha_2&\beta_2\end{pmatrix}\begin{pmatrix}X_n&X_m\\ X_n'&X_m'\end{pmatrix}\Bigg|_{x=0\text{ または }x=l}=0
$$

$\Rightarrow$ $\alpha_1,\beta_1$ と $\alpha_2,\beta_2$ は同時には 0 でない

$$
\Rightarrow\quad \begin{vmatrix}X_n&X_m\\ X_n'&X_m'\end{vmatrix}_{x=0\text{ または }x=l}=0 ,
$$

証明終わり。

> **【Summary】**
>
> $X''+\lambda X=0$ について、斉次な第一、二、三種境界条件のもとで $\{X_n\}$ は直交性をもつ。

固有関数のノルムの二乗

$$
\|X_n\|^2=\int X_n^2(x)\,dx=\frac l2\qquad\text{(第 I 種境界条件)}.
$$

$1/\|X_n\|$ を固有関数の**規格化因子**（normalization factor）と呼ぶ。

**例 1** 固有値問題

$$
X''+\lambda X=0,\qquad X(0)=0,\quad X(l)-X'(l)=0 .
$$

$$
\begin{aligned} X(0)=0\ &\Rightarrow\ X_\lambda=\sin\sqrt\lambda x,\\ X(l)-X'(l)=0\ &\Rightarrow\ \sin\sqrt\lambda l-\sqrt\lambda\cos\sqrt\lambda l=0\ \Rightarrow\ \sqrt\lambda=\tan l\sqrt\lambda , \end{aligned}
$$

超越方程式である。

### 6.2.7　解の適切性

**(1) 存在性.** エネルギー保存によって存在性を検証する。

運動エネルギー $\dfrac12\displaystyle\int_0^l\rho\Big(\frac{\partial u}{\partial t}\Big)^2dx$、位置エネルギー $\dfrac12\displaystyle\int_0^lT\Big(\frac{\partial u}{\partial x}\Big)^2dx$、

$$
E(t)=\frac12\int_0^l\Big[\rho\Big(\frac{\partial u}{\partial t}\Big)^2+T\Big(\frac{\partial u}{\partial x}\Big)^2\Big]dx .
$$

解を代入すると

$$
E(t)=\frac{m\pi^2a^2}{4l^2}\sum_{n=1}^\infty n^2\big[|C_n|^2+|D_n|^2\big],
$$

これは $t$ に依存せず、エネルギーは保存される。

**(2) 一意性.** 2 つの解 $u_1$、$u_2$ があるとして、$v=u_1-u_2\equiv0$ を示す。

$$
\frac{\partial^2v}{\partial t^2}-a^2\frac{\partial^2v}{\partial x^2}=0,\qquad v|_{x=0}=v|_{x=l}=0,\qquad v|_{t=0}=\frac{\partial v}{\partial t}\Big|_{t=0}=0 .
$$

$E(t)$ は $t$ によらないので $E(t)\equiv0$、したがって

$$
\frac{\partial v}{\partial x}=\frac{\partial v}{\partial t}\equiv0 ,
$$

すなわち $v(x,t)=$ 定数であり、$v|_{x=0}=v|_{x=l}=0$ より $v\equiv0$ を得る。

**(3) 安定性.** エネルギー保存を用いて解の安定性を示せる。

### 6.2.9　変数分離法は、実は解を定在波で展開している

一般解：

$$
u(x,t)=\sum_{n=1}^\infty\Big(C_n\sin\frac{n\pi}{l}at+D_n\cos\frac{n\pi}{l}at\Big)\sin\frac{n\pi x}{l} .
$$

積和の公式より：

$$
\begin{aligned} u&=\frac12\sum_{n=1}^\infty\Big[D_n\sin\frac{n\pi}{l}(x-at)+C_n\cos\frac{n\pi}{l}(x-at)\Big]\\ &\quad+\frac12\sum_{n=1}^\infty\Big[D_n\sin\frac{n\pi}{l}(x+at)-C_n\cos\frac{n\pi}{l}(x+at)\Big]\\ &=f(x-at)+g(x+at), \end{aligned}
$$

（進行波解）（実は解析接続である）

> **【Summary：変数分離法】**
> 
> $$\left.\begin{array}{r} \left.\begin{array}{l}\text{PDE}\\ \text{境界条件}\end{array}\right\}\xrightarrow{\ \text{(1)変数分離、(2)固有値、(3)重ね合わせ}\ }\text{一般解}\\[10pt] \text{定解条件} \end{array}\right\}\xrightarrow{\ \text{(4)直交性で係数を決定}\ }\text{定解}$$
>
> 条件：(1) 固有値が存在すること；(2) 固有関数が基底として展開に使えること；(3) 固有関数が直交すること。
>

## 電信方程式（telegraph equation）

![图 2](/posts/mathematical-physics-equations-note-2/fig_2.png)

単位長さあたりの抵抗；漏れ電導；容量；インダクタンス。

$R$；$G$；$C$；$L$。

**等価回路**

![图 3](/posts/mathematical-physics-equations-note-2/fig_3.png)

$$
\begin{aligned} dj&=-Gv\,dx-\frac{\partial}{\partial t}(Cv\,dx),\\ dv&=-Rj\,dx-L\frac{\partial}{\partial t}j\,dx, \end{aligned}
$$

すなわち

$$
j_x=-Gv-Cv_t,\qquad v_x=-Rj-Lj_t ,
$$

$$
\frac{\partial}{\partial x}j+\Big(G+C\frac{\partial}{\partial t}\Big)v=0,\qquad \Big(R+L\frac{\partial}{\partial t}\Big)j+\frac{\partial}{\partial x}v=0 ,
$$

$$
\Rightarrow\quad LC\,j_{tt}-j_{xx}+(LG+RC)\,j_t+RG\,j=0\qquad\text{または}\qquad LC\,v_{tt}-v_{xx}+(LG+RC)\,v_t+RG\,v=0 ,
$$

$$
\Rightarrow\quad \big(LC\,D_t^2-D_x^2+(LG+RC)D_t+RG\big)\,j=0 .
$$

$R$、$G$ が非常に小さい伝送線路は理想伝送線路であり、

$$
\big(LC\,D_t^2-D_x^2\big)\,j=0 ,
$$

波動方程式となる。

## 6.4　矩形領域の定常問題

**熱伝導と定常問題**

$$
\frac{\partial u}{\partial t}-\kappa\Delta u=0,\qquad \text{定常のとき }\Delta u=0 ,
$$

すなわち $\partial_{xx}u+\partial_{yy}u=0$。定解問題は

$$
\begin{cases} u_{xx}+u_{yy}=0\\[2pt] u|_{x=0}=0,\quad \dfrac{\partial u}{\partial x}\Big|_{x=a}=0\\[8pt] u|_{y=0}=f(x),\quad \dfrac{\partial u}{\partial y}\Big|_{y=b}=0 \end{cases}
$$

変数分離 $u(x,y)=X(x)Y(y)$ を代入すると

$$
X''Y+XY''=0\ \Rightarrow\ \frac{X''}{X}=-\frac{Y''}{Y}=-\lambda \ \Rightarrow\ \begin{cases}X''+\lambda X=0\\ Y''-\lambda Y=0\end{cases}
$$

$\lambda=0$ のとき $X''=0$、$X=C_1x+C_2$、

$$
u|_{x=0}=C_2Y(y)=0\ \Rightarrow\ C_2=0,\qquad \frac{\partial u}{\partial x}\Big|_{x=a}=C_1Y(y)=0\ \Rightarrow\ C_1=0 .
$$

$\lambda\neq0$：$X=C\sin\sqrt\lambda x+D\cos\sqrt\lambda x$、

$$
\text{境界条件}\ \Rightarrow\ X=C\sin\sqrt\lambda x\ \ \text{かつ}\ \ C\sqrt\lambda\cos\sqrt\lambda a=0 \ \Rightarrow\ \sqrt\lambda a=\Big(n+\frac12\Big)\pi \ \Rightarrow\ \lambda_n=\Big(n+\frac12\Big)^2\frac{\pi^2}{a^2} .
$$

$\Rightarrow$ $Y''-\lambda_nY=0$ から次を得る

$$
Y_n(y)=C_n\sinh\Big(n+\frac12\Big)\frac{\pi}{a}y+D_n\cosh\Big(n+\frac12\Big)\frac{\pi}{a}y .
$$

1 つの $\lambda_n=(n+\frac12)^2\frac{\pi^2}{a^2}$ に対する特解は

$$
u_n(x,y)=X_n(x)Y_n(y)=\Big[C_n\sinh\Big(n+\frac12\Big)\frac{\pi y}{a}+D_n\cosh\Big(n+\frac12\Big)\frac{\pi y}{a}\Big]\sin\Big(n+\frac12\Big)\frac{\pi x}{a} .
$$

一般解：

$$
u(x,y)=\sum_{n=0}^\infty\Big[C_n\sinh\Big(n+\frac12\Big)\frac{\pi y}{a}+D_n\cosh\Big(n+\frac12\Big)\frac{\pi y}{a}\Big]\sin\Big(n+\frac12\Big)\frac{\pi x}{a} .
$$

境界条件 $\Rightarrow$ $u|_{y=0}=Y(0)X(x)=f(x)$

$$
\Rightarrow\ \sum_{n=0}^\infty D_n\sin\Big(n+\frac12\Big)\frac{\pi x}{a}=f(x);
$$

$\dfrac{\partial u}{\partial y}\Big|_{y=b}=0$

$$
\Rightarrow\ C_n\cosh\Big(n+\frac12\Big)\frac{\pi b}{a}+D_n\sinh\Big(n+\frac12\Big)\frac{\pi b}{a}=0 .
$$

直交性を用いて $\{C_n\}$、$\{D_n\}$ を求める：

$$
\int_0^a\sin\Big(n+\frac12\Big)\frac{\pi}{a}x\cdot\sin\Big(m+\frac12\Big)\frac{\pi}{a}x\,dx=\frac a2\delta_{mn}
$$

$\Rightarrow$ 次が得られる

$$
D_n=\frac2a\int_0^af(x)\sin\Big(n+\frac12\Big)\frac{\pi x}{a}\,dx,\qquad C_n=-D_n\tanh\frac{2n+1}{2a}\pi b .
$$

**例 2**　 $f(x)=1$、$a=b=1$、正方形の板。定常状態の温度分布。

![图 4](/posts/mathematical-physics-equations-note-2/fig_4.png)

## 6.5　高次元の場合の議論

$N$ 個の変数 $X_1(x_1),\cdots,X_N(x_N)$ を順次分離する：

1.  $N$ 個の常微分方程式と $N-1$ 個の未定定数が得られる；

2.  斉次境界条件 $\Rightarrow$ $(N-1)$ 個の固有値問題；

3.  一般解は $N-1$ 重の和になる。

係数の決定：$N-1$ 組の固有関数の直交性。

**例 3**

$$
\begin{cases} u_t-\kappa(u_{xx}+u_{yy})=0, & x\in(0,a),\ y\in(0,b)\\ u|_{x=0}=0,\quad u_x|_{x=a}=0\\ u|_{y=0}=0,\quad u_y|_{y=b}=0\\ u|_{t=0}=\phi(x,y) \end{cases}
$$

$u=w(x,y)T(t)$ とおくと、

$$
wT'-\kappa(w_{xx}+w_{yy})T=0\ \Rightarrow\ \frac{T'}{T}=\kappa\frac{w_{xx}+w_{yy}}{w}=-\lambda\kappa
$$

$$
\Rightarrow\ \begin{cases}T'+\lambda\kappa T=0 & \text{(1)}\\ \begin{cases}w_{xx}+w_{yy}+\lambda w=0\\ w|_{x=0}=0,\quad w_x|_{x=a}=0\\ w|_{y=0}=0,\quad w_y|_{y=b}=0\end{cases} & \text{(2)} \end{cases}
$$

(2) をさらに変数分離する $w=XY$

$$
\Rightarrow\ X''Y+XY''+\lambda XY=0 \ \Rightarrow\ \frac{X''}{X}=-\frac{Y''}{Y}-\lambda=-\mu,\qquad \frac{Y''}{Y}=\mu-\lambda=-\nu ,
$$

これより

$$
X''+\mu X=0,\quad Y''+\nu Y=0;\qquad X(0)=0,\ X'(a)=0,\ Y(0)=0,\ Y'(b)=0 .
$$

固有値問題：

$$
\mu_n=\Big(\frac{2n+1}{2a}\pi\Big)^2,\quad X_n=\sin\frac{2n+1}{2a}\pi x;\qquad \nu_n=\Big(\frac{2n+1}{2b}\pi\Big)^2,\quad Y_n=\sin\frac{2n+1}{2b}\pi y .
$$

then

$$
\lambda_{mn}=\mu_m+\nu_n=\Big(\frac{2m+1}{2a}\pi\Big)^2+\Big(\frac{2n+1}{2b}\pi\Big)^2,\qquad w_{mn}=\sin\frac{2m+1}{2a}\pi x\,\sin\frac{2n+1}{2b}\pi y ,
$$

$$
\Rightarrow\ T'+\kappa\lambda_{mn}T=0\ \Rightarrow\ T_{mn}=C_{mn}e^{-\kappa\lambda_{mn}t} .
$$

ゆえに一般解は

$$
u(x,y,t)=\sum_{m=0}^\infty\sum_{n=0}^\infty C_{mn}\,e^{-\kappa\lambda_{mn}t}\sin\sqrt{\mu_m}x\,\sin\sqrt{\nu_n}y .
$$

初期条件で係数を決める：

$$
C_{mn}=\frac{4}{ab}\int_0^bdy\int_0^adx\,\Big(\phi(x,y)\sin\sqrt{\mu_m}x\,\sin\sqrt{\nu_n}y\Big).
$$

## Chap. 7　変数分離法（二）

復習：Chap. 6 の変数分離法は、斉次 PDE と斉次境界条件を要求する。

**Q：** PDE と境界条件が非斉次の場合は？

## 7.1　両端固定弦の強制振動

$$
\begin{cases} u_{tt}-a^2u_{xx}=f(x,t), & 0< x< l,\ t>0\\ u|_{x=0}=0,\quad u|_{x=l}=0\\ u|_{t=0}=0,\quad \dfrac{\partial u}{\partial t}\Big|_{t=0}=0 \end{cases}
$$

$u=v+w$ とおく。

$$
v_{tt}-a^2v_{xx}=f(x,t),\qquad w_{tt}-a^2w_{xx}=0 .
$$

$w(x,t)$ が斉次方程式と斉次境界条件を満たすようにする：

$$
\begin{cases}v_{tt}-a^2v_{xx}=f\\ v|_{x=0}=0,\quad v|_{x=l}=0\end{cases} \qquad \begin{cases}w_{tt}-a^2w_{xx}=0\\ w|_{x=0}=0,\quad w|_{x=l}=0\end{cases}
$$

$v$ には初期条件を課さない。$v$ を解いた後で、$w$ の初期条件が得られる

$$
w|_{t=0}=-v|_{t=0},\qquad w_t|_{t=0}=-v_t|_{t=0} .
$$

この方法は**方程式と境界条件を同時に斉次化**するものである。$v(x,t)$ が求まれば、$w$ の求解は斉次の定解問題となり、$v$ から得られた初期条件によって係数を決めればよい！

初期条件は非斉次でもよい！

**例 4** 定解問題

$$
\begin{cases} u_{tt}-a^2u_{xx}=f(x)\\ u|_{x=0}=0,\quad u|_{x=l}=0\\ u|_{t=0}=0,\quad u_t|_{t=0}=0 \end{cases}
$$

非斉次項が $t$ をあらわに含まない $\Rightarrow$ $u\triangleq v(x)+w(x,t)$

$$
\Rightarrow\ \begin{cases} v''=-\dfrac{1}{a^2}f(x)\\[6pt] v(0)=0\\ v(l)=0\end{cases} \qquad \begin{cases} w_{tt}-a^2w_{xx}=0\\ w|_{x=0}=0,\quad w|_{x=l}=0\\ w|_{t=0}=-v(x),\quad w_t|_{t=0}=0\end{cases}
$$

**例 5**　 $f(x,t)=A_0\sin\omega t$ $\Rightarrow$ $u=v(x,t)+w(x,t)$、

$$
\begin{cases}v_{tt}-a^2v_{xx}=A_0\sin\omega t\\ v|_{x=0}=0,\quad v|_{x=l}=0\end{cases} \qquad \begin{cases}w_{tt}-a^2w_{xx}=0\\ w|_{x=0}=0,\quad w|_{x=l}=0\\ w|_{t=0}=-v|_{t=0}\\ w_t|_{t=0}=-v_t|_{t=0}\end{cases}
$$

$v(x,t)=f(x)\sin\omega t$ とおけばよい

$$
\begin{aligned} &\Rightarrow\ -\omega^2f(x)-a^2f''(x)=A_0,\qquad f(0)=f(l)=0\\ &\Rightarrow\ f(x)=-\frac{A_0}{\omega^2}+A\sin\frac{\omega}{a}x+B\cos\frac{\omega x}{a}\\ &\Rightarrow\ f(x)=-\frac{A_0}{\omega^2}\Big(1-\cos\frac{\omega}{a}x\Big)+\frac{A_0}{\omega^2}\tan\frac{\omega l}{2a}\sin\frac{\omega x}{a} =-\frac{A_0}{\omega^2}\Big\{1-\frac{\cos[\omega(x-l/2)/a]}{\cos(\omega l/2a)}\Big\} . \end{aligned}
$$

$w$ の定解問題：$w$ の一般解は

$$
w=\sum_n\Big(C_n\sin\frac{n\pi a}{l}t+D_n\cos\frac{n\pi a}{l}t\Big)\sin\frac{n\pi}{l}x .
$$

初期条件

$$
w|_{t=0}=-v|_{t=0}=0,\qquad w_t|_{t=0}=-v_t|_{t=0}=-\frac{A_0}{\omega}\Big\{1-\frac{\cos(\omega(x-l/2)/a)}{\cos(\omega l/2a)}\Big\}.
$$

係数を決めると $\Rightarrow$

$$
C_n=\frac{2A_0\omega l^3}{\pi^2a}\,\frac{1-(-1)^n}{n^2}\,\frac{1}{(n\pi a)^2-(\omega l)^2},\qquad D_n=0 .
$$

$\bigstar$ **共鳴**：$\omega=\dfrac{(2m+1)\pi a}{l}$ のとき分母が 0 になるので、$v(x,t)=f(x)\,t\sin\omega t$ とおく（あるいは極限をとって解く）べきである。

### 7.1.2　対応する固有関数による展開

一般の $f(x,t)$ はより複雑である。

方針：完全な固有関数系 $\{X_n(x)\}$ を見つけ、解 $u(x,t)$ と非斉次項 $f(x,t)$ をそれによって展開する：

$$
u=\sum_nT_n(t)X_n(x),\qquad f=\sum_ng_n(t)X_n(x).
$$

$\{X_n(x)\}$ を対応する斉次方程式の固有関数とする。$u$、$f$ が上のように展開されるとして、方程式に代入し直すと

$$
\sum_nT_n''(t)X_n(x)-a^2\sum_nT_n(t)X_n''(x)=\sum_ng_n(t)X_n(x).
$$

さらに $X_n$ が満たす ODE $X_n''+\lambda_nX_n=0$ より

$$
\sum_nT_n''X_n+a^2\sum_n\lambda_nT_nX_n=\sum_ng_nX_n .
$$

すると（直交性より）

$$
T_n''+a^2\lambda_nT_n=g_n\qquad\Big(=\frac{1}{\|X_n\|^2}\int fX_n\Big),
$$

非斉次 ODE になる。初期条件もある

$$
u|_{t=0}=\sum_nT_nX_n=\sum_nT_n(0)X_n(x)=0\ \Rightarrow\ T_n\big|_{t=0}=0;\qquad u_t|_{t=0}=0\ \Rightarrow\ T_n'\big|_{t=0}=0 .
$$

斉次の一般解は零である。

**定数変化法.**

$$
T_n''+a^2\lambda_nT_n=g_n,\qquad \text{斉次解の基本系は}\ t_n^1=\sin a\sqrt{\lambda_n}t,\quad t_n^2=\cos a\sqrt{\lambda_n}t .
$$

解は $T_n=c_n^1(t)\,t_n^1(t)+c_n^2(t)\,t_n^2(t)$ の形で、

$$
\begin{aligned} T_n'&=\underbrace{c_n^{1\prime}t_n^1+c_n^{2\prime}t_n^2}_{\text{条件 }=0}+c_n^1t_n^{1\prime}+c_n^2t_n^{2\prime},\\ T_n''&=c_n^{1\prime}t_n^{1\prime}+c_n^{2\prime}t_n^{2\prime}+c_n^1t_n^{1\prime\prime}+c_n^2t_n^{2\prime\prime}, \end{aligned}
$$

then

$$
\underbrace{c_n^1t_n^{1\prime\prime}+a^2\lambda_nc_n^1t_n^1+c_n^2t_n^{2\prime\prime}+a^2\lambda_nc_n^2t_n^2}_{=0} +c_n^{1\prime}t_n^{1\prime}+c_n^{2\prime}t_n^{2\prime}=g_n
$$

$$
\Rightarrow\ \begin{cases}c_n^{1\prime}t_n^1+c_n^{2\prime}t_n^2=0\\ c_n^{1\prime}t_n^{1\prime}+c_n^{2\prime}t_n^{2\prime}=g_n\end{cases}
$$

$c_n^1$、$c_n^2$ を解き、積分して、初期条件で積分定数を決める

$$
\Rightarrow\ T_n(t)=\frac{l}{n\pi a}\int_0^tg_n(\tau)\sin\frac{n\pi a}{l}(t-\tau)\,d\tau .
$$

**例 6** 解き直し

$$
\begin{cases} u_{tt}-a^2u_{xx}=A_0\sin\omega t\\ u|_{x=0}=0,\quad u|_{x=l}=0\\ u|_{t=0}=0,\quad u_t|_{t=0}=0 \end{cases}
$$

## 7.2　非斉次の定常問題

（固有関数展開による解法のさらなる発展）

$$
\begin{cases} u_{xx}+u_{yy}=f(x,y)\\ u|_{x=0}=u|_{y=0}=u|_{x=a}=u|_{y=b}=0 \end{cases}
$$

$\{X_n\}$ または $\{Y_n\}$ で展開でき、それぞれ次を得る

$$
Y_n''-\Big(\frac{n\pi}{a}\Big)^2Y_n=g_n(y)\qquad\text{or}\qquad X_n''-\Big(\frac{n\pi}{b}\Big)^2X_n=h_n(x),
$$

どちらがより解きやすいかを見る；あるいは対称性と直交性を用いて二重展開する：

$$
u=\sum_n\sum_mc_{nm}\sin\frac{n\pi x}{a}\sin\frac{m\pi y}{b},\qquad f=\sum_n\sum_md_{nm}\sin\frac{n\pi x}{a}\sin\frac{m\pi y}{b},
$$

$$
d_{nm}\ \overset{\text{直交性を利用}}{=\!=\!=}\ \frac{4}{ab}\int_0^b\!\!\int_0^af\sin\frac{n\pi}{a}x\sin\frac{m\pi}{b}y\,dx\,dy .
$$

$n,m$ に対して方程式（$c_{nm}\sim d_{nm}$）が得られ、解 $u$（$\{X_n\}\{Y_n\}$ による展開の形）が得られる。

## 7.3　非斉次境界条件

$u$ を $u=v+w$ に分け、$v$ を非斉次境界条件を満たす**特解**とする。$\bigstar$（ここでは）方程式と初期条件を一旦無視するので、この特解は任意にとってよい。

**例 7**　 境界条件 $u|_{x=0}=\mu(t)$、$u|_{x=l}=\nu(t)$。このとき次を満たすだけでよい

$$
v(0,t)=\mu(t),\qquad v(l,t)=\nu(t)
$$

とすればよい。むしろ $y=v(x,t)$ （$v_t(x)$ とみなす）を $t$ をパラメータとする曲線と見て、直線や放物線などにとってもよい……

**例 8**

$$
u_t-\kappa u_{xx}=0,\qquad u|_{x=0}=A\sin\omega t,\quad u|_{x=l}=0,\qquad u|_{t=0}=0 .
$$

$v(x,t)=A\big(1-\frac xl\big)\sin\omega t$ （$x$ について線形）とおくと境界条件を満たす。$u=v+w$ として、次を解くことになる

$$
\begin{cases} w_t-\kappa w_{xx}=-(v_t-\kappa v_{xx})=-\omega A\big(1-\frac xl\big)\cos\omega t & \text{非斉次方程式}\\[4pt] w|_{x=0}=0,\quad w|_{x=l}=0 & \text{斉次境界条件}\\[2pt] w|_{t=0}=-v|_{t=0}=0 \end{cases}
$$

まず斉次 PDE を解く

$$
w_t-\kappa w_{xx}=0,\qquad w|_{x=0,\,x=l}=0,\qquad w|_{t=0}=0 .
$$

変数分離 $w=XT$、

$$
XT'-\kappa X''T=0\ \Rightarrow\ \frac{X''}{X}=\frac{T'}{\kappa T}=-\lambda \ \Rightarrow\ X''+\lambda X=0\ \Rightarrow\ X=A\cos\sqrt\lambda x+B\sin\sqrt\lambda x .
$$

境界条件より $X_n=\sin\dfrac{n\pi x}{l}$、$\lambda_n=\Big(\dfrac{n\pi}{l}\Big)^2$。次のようにおく

$$
w=\sum_{n=1}^\infty T_n(t)\sin\frac{n\pi x}{l},\qquad -\omega A\Big(1-\frac xl\Big)\cos\omega t=\sum_{n=1}^\infty g_n(t)\sin\frac{n\pi x}{l},
$$

then

$$
\begin{aligned} g_n(t)&=\frac2l\int_0^l-\omega A\Big(1-\frac xl\Big)\cos\omega t\cdot\sin\frac{n\pi x}{l}\,dx =-\frac{2\omega A}{l}\cos\omega t\int_0^l\Big(1-\frac xl\Big)\sin\frac{n\pi x}{l}\,dx\\ &=-2\omega A\cos\omega t\,\frac{n\pi-\sin(n\pi)}{n^2\pi^2}=-\frac{2\omega A\cos\omega t}{n\pi} . \end{aligned}
$$

then

$$
w_t-\kappa w_{xx}=-\omega A\Big(1-\frac xl\Big)\cos\omega t
$$

$$
\Downarrow
$$

$$
\sum_{n=1}^\infty T_n'(t)\sin\frac{n\pi x}{l}+\kappa\sum_{n=1}^\infty T_n(t)\Big(\frac{n\pi}{l}\Big)^2\sin\frac{n\pi x}{l} =\sum_{n=1}^\infty-\frac{2\omega A\cos\omega t}{n\pi}\sin\frac{n\pi x}{l},
$$

これより

$$
T_n'+\kappa\Big(\frac{n\pi}{l}\Big)^2T_n=-\frac{2\omega A}{n\pi}\cos\omega t ,
$$

解くと

$$
\begin{aligned} T_n&=e^{-\int\kappa(\frac{n\pi}{l})^2dt}\Big(\int-\frac{2\omega A}{n\pi}\cos\omega t\;e^{\int\kappa(\frac{n\pi}{l})^2dt}+C\Big)\\ &=-\frac{2\omega A}{n\pi}\,\frac{l^2\big(\kappa n^2\pi^2\cos(\omega t)+l^2\omega\sin\omega t\big)}{\kappa^2n^4\pi^4+l^4\omega^2}+C\,e^{-\kappa\frac{n^2\pi^2}{l^2}t} . \end{aligned}
$$

初期条件 $w|_{t=0}=0$

$$
\Rightarrow\ T_n=-\frac{2\omega A}{n\pi}\,\frac{l^2\Big(\kappa n^2\pi^2\big(\cos\omega t-e^{-\kappa\frac{n^2\pi^2}{l^2}t}\big)+l^2\omega\sin\omega t\Big)}{\kappa^2n^4\pi^4+l^4\omega^2} .
$$

解は

$$
w(x,t)=\sum_{n=1}^\infty T_n(t)\sin\frac{n\pi x}{l} .
$$

**Note：** $v(x,t)$（$v_t(x)$）のとり方によって、対応する（非）斉次方程式は異なる。解きやすくするには、方程式も斉次になるように適切な $v(x,t)$ を選ぶ。上の問題では $v_{tt}-a^2v_{xx}=0$ とすべきである。この方法は方程式と境界条件の同時斉次化である。

### 7.3.2　同時斉次化

**例 9**

$$
\begin{cases} u_{tt}-a^2u_{xx}=0\\ u|_{x=0}=0,\quad u_x|_{x=l}=A\sin\omega t\\ u|_{t=0}=0,\quad u_t|_{t=0}=0 \end{cases}
$$

$u=v+w$ とし、$v=f(x)\sin\omega t$ として同時斉次化できるようにする、すなわち $v_{tt}-a^2v_{xx}=0$、

$$
\Rightarrow\ -\omega^2f-a^2f''=0\ \Rightarrow\ f=A'\sin\frac{\omega}{a}x+B'\cos\frac{\omega}{a}x .
$$

境界条件も満たす：

$$
f(0)=0\ \Rightarrow\ B'=0,\qquad f'(l)\sin\omega t=A\sin\omega t\ \Rightarrow\ A'\frac{\omega}{a}\cos\frac{\omega l}{a}=A
$$

$$
\Rightarrow\ v(x,t)=\frac{Aa\sin\frac{\omega x}{a}}{\omega\cos\frac{\omega l}{a}}\sin\omega t .
$$

$w$ が満たす式

$$
\begin{cases} w_{tt}-a^2w_{xx}=0\\ w|_{x=0}=0,\quad w_x|_{x=l}=0\\ w|_{t=0}=-v|_{t=0}=0,\quad w_t|_{t=0}=-v_t|_{t=0}=-\dfrac{Aa\sin\frac{\omega x}{a}}{\cos\frac{\omega l}{a}} \end{cases}
$$

$\Rightarrow$ 一般に：斉次方程式 + 斉次境界条件 $\Longrightarrow$ 変数分離 + 初期条件で係数を決定。

**例 10**

$$
\begin{cases} u_t-\kappa(u_{xx}+u_{yy})=0, & 0< x< a,\ 0< y< b\\ u|_{x=0}=\mu(y),\quad u|_{x=a}=\nu(y)\\ u_y|_{y=0}=\alpha(x),\quad u_y|_{y=b}=\beta(x)\\ u|_{t=0}=\phi(x,y) \end{cases}
$$

$u=v+w$ とし、$v$ は定常方程式を満たす（$t$ に依存しない）、すなわち $v_{xx}+v_{yy}=0$；$v$ は非斉次境界条件を満たす

$$
v|_{x=0}=\mu,\quad v|_{x=a}=\nu,\qquad v_y|_{y=0}=\alpha,\quad v_y|_{y=b}=\beta .
$$

## 7.4　Summary：「矩形」領域での求解

![图 5](/posts/mathematical-physics-equations-note-2/fig_5.png)

*図中の表記：一般 = 一般、定解问题 = 定解問題、方程 = 方程式、边 = 境界、初 = 初期、只满足非齐次边条件 = 非斉次境界条件のみを満たす、边界不齐次 = 境界が斉次でない、解得 = 解くと、齐次 = 斉次、方程不齐次 = 方程式が斉次でない、本征函数展开法 = 固有関数展開法、只满足非齐次方程 = 非斉次方程式のみを満たす、齐次边条件的特解 = 斉次境界条件を満たす特解、齐次方程 = 斉次方程式、齐次边条件 = 斉次境界条件、再将 = 次に、与 = と、叠加， = 重ね合わせる*

Q：矩形でない領域は？座標変換で矩形領域にする。

**要点：** 方程式が線形 + 変数分離可能な斉次境界条件を探すこと。

**例 11**　 二等辺直角三角形上の熱伝導問題。斜辺は断熱：熱流は斜辺と平行。

![图 6](/posts/mathematical-physics-equations-note-2/fig_6.png)

*図中の表記：变为 = となる*

## Chap. 8　変数分離法（三）

## 8.1　直交曲面座標系でのラプラス演算子

円形の境界条件 $u\big|_{\sqrt{x^2+y^2}=a}=0$ に対しては、平面極座標系 $u(r,\phi)\big|_{r=a}=0$ に移れる。微分方程式も、対応する直交曲面座標系に移さなければならない。

### 8.1.1　円柱座標系のラプラシアン

$$
\Delta_2=\partial_{xx}+\partial_{yy},\qquad \text{極座標系}\ \begin{cases}x=r\cos\phi\\ y=r\sin\phi\end{cases}
$$

すると（$\partial_x$、$\partial_y$ を $\partial_r$、$\partial_\phi$ および $r,\phi$ で表したい）

$$
\partial_x=\frac{\partial r}{\partial x}\partial_r+\frac{\partial\phi}{\partial x}\partial_\phi,\qquad \partial_y=\frac{\partial r}{\partial y}\partial_r+\frac{\partial\phi}{\partial y}\partial_\phi ,
$$

係数 $\frac{\partial r}{\partial x},\frac{\partial r}{\partial y}$ と $\frac{\partial\phi}{\partial x},\frac{\partial\phi}{\partial y}$ を $r,\phi$ で表す必要がある。

$$
\begin{cases}dx=\cos\phi\,dr-r\sin\phi\,d\phi\\ dy=\sin\phi\,dr+r\cos\phi\,d\phi\end{cases} \ \Rightarrow\ \begin{cases}dr=\cos\phi\,dx+\sin\phi\,dy\\ d\phi=-\dfrac{\sin\phi}{r}dx+\dfrac{\cos\phi}{r}dy\end{cases}
$$

$$
\Rightarrow\ \partial r/\partial x=\cos\phi,\quad \partial r/\partial y=\sin\phi,\qquad \partial\phi/\partial x=-\frac{\sin\phi}{r},\quad \partial\phi/\partial y=\frac{\cos\phi}{r}
$$

$$
\Rightarrow\ \partial_x=\cos\phi\,\partial_r-\frac{\sin\phi}{r}\partial_\phi,\qquad \partial_y=\sin\phi\,\partial_r+\frac{\cos\phi}{r}\partial_\phi
$$

$$
\begin{aligned} \Rightarrow\ \partial_x\partial_x&=\Big(\cos\phi\,\partial_r-\frac{\sin\phi}{r}\partial_\phi\Big)\Big(\cos\phi\,\partial_r-\frac{\sin\phi}{r}\partial_\phi\Big)\\ &=\cos^2\phi\,\partial_{rr}+\frac{\sin^2\phi}{r^2}\partial_{\phi\phi}-\frac{2\sin\phi\cos\phi}{r}\partial_{r\phi} +\frac{\sin^2\phi}{r}\partial_r+\frac{2\sin\phi\cos\phi}{r^2}\partial_\phi ,\\ \partial_y\partial_y&=\sin^2\phi\,\partial_{rr}+\frac{\cos^2\phi}{r^2}\partial_{\phi\phi}+\frac{2\sin\phi\cos\phi}{r}\partial_{r\phi} +\frac{\cos^2\phi}{r}\partial_r-\frac{2\sin\phi\cos\phi}{r^2}\partial_\phi . \end{aligned}
$$

ゆえに

> **【極座標 / 円柱座標のラプラシアン】**
> 
> $$\Delta_2=\partial_{rr}+\frac1{r^2}\partial_{\phi\phi}+\frac1r\partial_r\qquad\text{または}\qquad \Delta_2\equiv\frac1r\partial_r(r\partial_r)+\frac1{r^2}\partial_{\phi\phi} .$$
>
> 3 次元では？
> 
> $$\Delta_3=\frac1r\partial_r(r\partial_r)+\frac1{r^2}\partial_{\phi\phi}+\partial_{zz} .$$
>

### 8.1.2　球坐标 Laplacian

$$
\begin{cases}x=r\sin\theta\cos\phi\\ y=r\sin\theta\sin\phi\\ z=r\cos\theta\end{cases}
$$

$$
\begin{aligned} \begin{pmatrix}dx\\dy\\dz\end{pmatrix} &=\begin{pmatrix}\sin\theta\cos\phi & r\cos\theta\cos\phi & -r\sin\theta\sin\phi\\ \sin\theta\sin\phi & r\cos\theta\sin\phi & r\sin\theta\cos\phi\\ \cos\theta & -r\sin\theta & 0\end{pmatrix} \begin{pmatrix}dr\\d\theta\\d\phi\end{pmatrix}\\ &=\underbrace{\begin{pmatrix}\sin\theta\cos\phi & \cos\theta\cos\phi & -\sin\phi\\ \sin\theta\sin\phi & \cos\theta\sin\phi & \cos\phi\\ \cos\theta & -\sin\theta & 0\end{pmatrix}}_{\text{直交行列、逆行列は転置}} \begin{pmatrix}dr\\ r\,d\theta\\ r\sin\theta\,d\phi\end{pmatrix} \end{aligned}
$$

$$
\Rightarrow\ \begin{pmatrix}dr\\ r\,d\theta\\ r\sin\theta\,d\phi\end{pmatrix}=Q^T\begin{pmatrix}dx\\dy\\dz\end{pmatrix}
$$

> **【球座標のラプラシアン】**
> 
> $$\Delta_3=\frac1{r^2}\partial_r(r^2\partial_r)+\frac{1}{r^2\sin\theta}\partial_\theta(\sin\theta\,\partial_\theta)+\frac{1}{r^2\sin^2\theta}\partial_{\phi\phi} .$$
>

### 8.1.3　直交曲面座標系

**定義** **直交曲面座標系**（orthogonal curvilinear coordinates） $(q^1,q^2,q^3)$（$(x_1,x_2,x_3)=(x,y,z)$）とは

$$
\vec e_i=\frac1{h_i}\sum_j\frac{\partial x_j}{\partial q^i}\hat x_j
$$

が互いに直交するものをいい、

$$
h_i=\sqrt{\sum_j\Big(\frac{\partial x_j}{\partial q^i}\Big)^2}\qquad\text{{ラメ係数}（Lamé coefficient）}.
$$

then

$$
d\vec r=\sum dx_i\,\hat x_i=\sum h_i\,dq^i\,\vec e_i .
$$

- $h_i\,dq^i$ は線素の $\vec e_i$ 方向成分に対応する；

- $h_ih_j\,dq^idq^j$ は面素（$i\neq j$）に対応する；

- $dx\,dy\,dz=H\,dq^1dq^2dq^3$ は体積要素であり、

$$
H=\Big|\frac{\partial(x,y,z)}{\partial(q^1,q^2,q^3)}\Big|=h_1h_2h_3 .
$$

変換と逆変換

$$
\begin{pmatrix}dx_1\\dx_2\\dx_3\end{pmatrix}=\Big(\frac{\partial x_i}{\partial q^j}\Big)_{ij}\begin{pmatrix}dq^1\\dq^2\\dq^3\end{pmatrix},\qquad \begin{pmatrix}dq^1\\dq^2\\dq^3\end{pmatrix}=\Big(\frac{\partial q^i}{\partial x_j}\Big)_{ij}\begin{pmatrix}dx_1\\dx_2\\dx_3\end{pmatrix}.
$$

すると次を得る

$$
\sum_k\frac{\partial q^i}{\partial x_k}\frac{\partial x_k}{\partial q^j}=\delta_{ij},
$$

すなわち $h_j\vec e_j\cdot\nabla_{xyz}q^i(x,y,z)=\delta_{ij}$ （$q^i$ を $x,y,z$ の関数とみなす）。ゆえに $\nabla q^i$ は $\vec e_i$ と平行であり、さらに

$$
\nabla q^i=\frac1{h_i}\vec e_i,\qquad\text{ゆえに}\quad \vec e_i=h_i\nabla q^i .
$$

合成関数の微分を用いる：$f(q^1,q^2,q^3)=f\big[q^1(x,y,z),\cdots\big]$ に対して、

$$
\nabla f=f_x\vec i+f_y\vec j+f_z\vec k\ \overset{\text{合成}}{=\!=\!=}\ \sum_{i=1}^3\frac{\partial f}{\partial q^i}\nabla q^i=\sum_{i=1}^3\frac{\vec e_i}{h_i}\frac{\partial f}{\partial q^i} .
$$

ゆえに

> **【ナブラ】**
> 
> $$\nabla=\sum_{i=1}^3\frac{\vec e_i}{h_i}\frac{\partial}{\partial q^i} .$$
>

さらに、ベクトル場 $\vec A(q^1,q^2,q^3)=\sum_{i=1}^3\vec e_i\,A^i(q^1,q^2,q^3)$ について考える。

**注意！** $\dfrac{\partial}{\partial q^i}\vec e_j$ は**必ずしも 0 ではない**。

$$
\vec e_i=\varepsilon_{ijk}\,\vec e_j\times\vec e_k=\varepsilon_{ijk}\,h_jh_k\,\nabla q^j\times\nabla q^k=\varepsilon_{ijk}\frac{H}{h_i}\nabla q^j\times\nabla q^k ,
$$

then

$$
\nabla\cdot\vec A=\nabla\cdot\Big(\sum_{i=1}^3\vec e_iA^i\Big)=\nabla\cdot\Big(\frac{HA^i}{h_i}\nabla q^j\times\nabla q^k\,\varepsilon_{ijk}\Big),
$$

$\nabla\cdot(\phi\vec A)=\phi\nabla\cdot\vec A+\nabla\phi\cdot\vec A$ を用いる。

容易に次が得られる

$$
\nabla\cdot(\nabla q^i\times\nabla q^j)=(\nabla\times\nabla q^i)\cdot\nabla q^j-(\nabla\times\nabla q^j)\cdot\nabla q^i=0 ,
$$

ゆえに

> **【発散とラプラシアン】**
> 
> $$\nabla\cdot\vec A=\frac1H\sum_{i=1}^3\frac{\partial}{\partial q^i}\Big(\frac{HA^i}{h_i}\Big) .$$
>
> $\vec A=\nabla f$、$A^i=\dfrac1{h_i}\dfrac{\partial f}{\partial q^i}$ とおくと、
> 
> $$\nabla^2f=\frac1H\sum_{i=1}^3\frac{\partial}{\partial q^i}\Big(\frac{H}{h_i^2}\frac{\partial f}{\partial q^i}\Big) .$$
>

回転も得られる：$\nabla\times(\phi\vec A)=\nabla\phi\times\vec A+\phi\nabla\times\vec A$ を用いて、

$$
\begin{aligned} \nabla\times\vec A&=\nabla\times\Big(\sum_i\vec e_iA^i\Big) =\sum_i\nabla(h_iA^i)\times\nabla q^i+\sum_ih_iA^i\,\nabla\times\nabla q^i\\ &=\sum_i\sum_j\Big(\frac{\partial(h_iA^i)}{\partial q^j}\nabla q^j\times\nabla q^i\Big)+0 =\sum_{i,j}\frac{\partial(h_iA^i)}{h_ih_j\,\partial q^j}\,\vec e_j\times\vec e_i\\ &=\frac1H\begin{vmatrix}h_1\vec e_1&h_2\vec e_2&h_3\vec e_3\\[2pt] \dfrac{\partial}{\partial q^1}&\dfrac{\partial}{\partial q^2}&\dfrac{\partial}{\partial q^3}\\[8pt] h_1A^1&h_2A^2&h_3A^3\end{vmatrix} . \end{aligned}
$$

### 8.1.4　円筒波と球面波

等位相面が平面：**平面波**（plane wave）、$\phi=kx-\omega t=\vec k\cdot\vec r-\omega t$；

- 円柱面：**円筒波**（cylindrical wave）、$\phi=k\rho-\omega t$；

- 球面：**球面波**（spherical wave）、$\phi=kr-\omega t$。

平面波は 1 次元波動方程式 $u_{tt}-a^2u_{xx}=0$ を満たす；$u_{tt}-a^2\Delta u$ は一般の波動方程式（3 次元：$u_{tt}-a^2\Delta u=0$）である。

では円筒波・球面波は？**等方的**な円筒波・球面波（方程式は $r$ のみに依存するはず）を考える。

**球面.**

$$
u_{tt}-a^2(\Delta u)_{r\text{ 部分}}=0\ \Rightarrow\ u_{tt}-\frac{a^2}{r^2}\frac{\partial}{\partial r}\Big(r^2\frac{\partial u}{\partial r}\Big)=0 \quad\text{or}\quad u_{tt}-a^2u_{rr}-\frac{2a^2}{r}u_r=0 .
$$

$(uv)''=u''v+2u'v'+uv''$ より、$v=r$ とおくと：

$$
(ur)_{tt}=ru_{tt},\qquad (ur)_{rr}=ru_{rr}+2u_r ,
$$

すると方程式は $(ur)_{tt}-a^2(ur)_{rr}=0$ となる。進行波解は：

$$
u(r,t)=\frac1r\big[f(r-at)+g(r+at)\big],
$$

球面波：$\frac1r$ は振幅の減衰；$f$ は外向きに広がり、$g$ は内向きに縮む、球対称に伝わる波である。

**円筒.** ホイヘンスの原理、遅延ポテンシャル。

$$
\Delta_{\text{円柱座標}}=\frac1r\frac{\partial}{\partial r}\Big(r\frac{\partial}{\partial r}\Big)+\cdots ,
$$

すると円筒波の方程式は（対称な場合）

$$
u_{tt}-a^2\frac1r\partial_r(r\partial_ru)=0\ \Rightarrow\ u_{tt}-a^2u_{rr}-\frac{a^2}{r}u_r=0 .
$$

$$
(\sqrt r\,u)_{rr}=\sqrt r\,u_{rr}+\frac1{\sqrt r}u_r-\frac{u}{4r\sqrt r}=\sqrt r\Big(u_{rr}+\frac1ru_r-\frac1{4r^2}u\Big) ,
$$

then

$$
(\sqrt r\,u)_{tt}-a^2(\sqrt r\,u)_{rr}-a^2\frac{\sqrt r\,u}{4r^2}=0 .
$$

$r$ が大きいとき $\frac{\sqrt r\,u}{r^2}$ の項は無視できて、$(\sqrt r\,u)_{tt}-a^2(\sqrt r\,u)_{rr}=0$ となり、次を得る

$$
\sqrt r\,u\approx f(r-at)+g(r+at),\qquad u\approx\frac1{\sqrt r}\big[f(r-at)+g(r+at)\big],
$$

振幅は $-\frac12$ 乗で減衰；$f$ は外向きに広がり、$g$ は内向きに縮む。**$r\to\infty$ での近似にすぎない！**

## 8.2　円形領域内のラプラス方程式の第 I 種境界値問題

$$
\text{Laplace Eq.}\quad \Delta u=0,\qquad\text{円領域の境界}\quad x^2+y^2< a^2,\quad u\big|_{x^2+y^2=a^2}=f .
$$

極座標系に直すと

$$
\Rightarrow\ \frac1r\frac{\partial}{\partial r}\Big(r\frac{\partial u}{\partial r}\Big)+\frac1{r^2}\frac{\partial^2u}{\partial\phi^2}=0,\quad 0< r< a;\qquad u|_{r=a}=f(\phi) .
$$

ところが変数分離 $u=R(r)\Phi(\phi)$ の後、境界条件 $R(a)\Phi(\phi)=f(\phi)$ は斉次ではないことがわかる。

$\bigstar$：$R$ と $\Phi$ の ODE とともに固有値問題をなす境界条件がない。

原因：（極座標系を導入したことによる）新たな境界が現れたため。

![图 7](/posts/mathematical-physics-equations-note-2/fig_7.png)

*図中の表記：原来的区域 = 元の領域、换系后 = 座標系変換後*

$\Downarrow$ **解決策：** 新たな条件を導入する（円領域 $x^2+y^2< a^2$ に対して）：

- I に対して：(1) **周期境界条件**（periodic boundary condition）：$u|_{\phi=0}=u|_{\phi=2\pi}$、$u_\phi|_{\phi=0}=u_\phi|_{\phi=2\pi}$；

- II に対して：(2) **有界性条件**（boundedness condition）：$u|_{r=0}$ は有界。

**条件を補えば解ける！**

**1. 方程式と斉次境界条件の変数分離.** $u(r,\phi)=R(r)\Phi(\phi)$、

$$
\Delta u=0\ \Rightarrow\ \frac1r\frac{d}{dr}\Big(r\frac{dR}{dr}\Big)\Phi+\frac1{r^2}\frac{d^2\Phi}{d\phi^2}R=0 \ \Rightarrow\ \frac{r\frac{d}{dr}\big(r\frac{dR}{dr}\big)}{R}=-\frac{\Phi''}{\Phi}=\lambda
$$

$\Rightarrow$ $R$ と $\Phi$ の ODE：

$$
\begin{cases} r\dfrac{d}{dr}\Big(r\dfrac{dR}{dr}\Big)-\lambda R=0\\[8pt] \Phi''+\lambda\Phi=0\end{cases}
$$

境界条件

$$
u|_{\phi=0}=u|_{\phi=2\pi}\ \Rightarrow\ \Phi(0)=\Phi(2\pi),\qquad u_\phi|_{\phi=0}=u_\phi|_{\phi=2\pi}\ \Rightarrow\ \Phi'(0)=\Phi'(2\pi) .
$$

**2. 固有値問題.**

$\lambda=0$：$\Phi_0(\phi)=A_0\phi+B_0\ \overset{\text{境界条件}}{\Longrightarrow}$ 任意定数、固有関数として $\Phi_0(\phi)=1$ をとればよい。

$\lambda\neq0$：$\Phi_\lambda(\phi)=A\sin\sqrt\lambda\phi+B\cos\sqrt\lambda\phi$、

$$
\overset{\text{周期条件}}{\Longrightarrow}\ \begin{aligned} B&=A\sin\sqrt\lambda\,2\pi+B\cos\sqrt\lambda\,2\pi\\ A&=A\cos\sqrt\lambda\,2\pi-B\sin\sqrt\lambda\,2\pi \end{aligned}
$$

斉次式が非零解をもつには：

$$
\begin{vmatrix}\sin\sqrt\lambda2\pi&\cos\sqrt\lambda2\pi-1\\ \cos\sqrt\lambda2\pi-1&-\sin\sqrt\lambda2\pi\end{vmatrix}=0
$$

すなわち

$$
\Rightarrow\ -2+2\cos\sqrt\lambda\,2\pi=0\ \Rightarrow\ \lambda_m=m^2 .
$$

ゆえに任意の $\lambda_m=m^2$ に対して 2 つの固有関数がある

$$
\Phi_{m1}(\phi)=\sin m\phi,\qquad \Phi_{m2}(\phi)=\cos m\phi .
$$

$m=0$ も含められ、$\lambda_m=m^2$、$m=0,1,2,\cdots$ となる。

**3. 特解を求め、重ね合わせて一般解を得る.**

$$
r\frac{d}{dr}\Big(r\frac{dR}{dr}\Big)-\lambda R=0,\quad \lambda=m^2,\ m=0,1,2,\cdots\ \Rightarrow\ r^2R''+rR'-m^2R=0 .
$$

これは**オイラー方程式**（Euler equation）であり、特解は $R=r^\rho$ で、次を得る

$$
\rho(\rho-1)+\rho-m^2=0\ \Rightarrow\ \rho=\pm m,\quad\text{すなわち }R=r^m\text{ または }R=r^{-m} .
$$

$\lambda_0=0$ のとき重根があるので、パラメータ $m$ で微分すると $\dfrac{\partial}{\partial m}(r^m)\Big|_{m=0}=\ln r$、

$$
R_0(r)=C_0+D_0\ln r .
$$

斉次方程式と斉次境界条件（周期条件）を満たす特解がすべて得られる：

$$
u_0=C_0+D_0\ln r,\qquad u_{m1}=(C_{m1}r^m+D_{m1}r^{-m})\sin m\phi,\qquad u_{m2}=(C_{m2}r^m+D_{m2}r^{-m})\cos m\phi .
$$

ゆえに一般解は

$$
u(r,\phi)=C_0+D_0\ln r+\sum_{m=1}^\infty(C_{m1}r^m+D_{m1}r^{-m})\sin m\phi+\sum_{m=1}^\infty(C_{m2}r^m+D_{m2}r^{-m})\cos m\phi .
$$

**4. 有界性条件.**

$$
u(0,\phi)\ \text{有界}\ \Rightarrow\ D_0=0,\quad D_{m1}=D_{m2}=0 ,
$$

then

$$
u(r,\phi)=C_0+\sum_{m=1}^\infty r^m(C_{m1}\sin m\phi+C_{m2}\cos m\phi) \ \overset{\text{ }C_0\text{ を含めて}}{=\!=\!=}\ \sum_{m=0}^\infty r^m(C_{m1}\sin m\phi+C_{m2}\cos m\phi) .
$$

$r=a$ での境界条件：

$$
u(a,\phi)=C_0+\sum_{m=1}^\infty a^m(C_{m1}\sin m\phi+C_{m2}\cos m\phi)=f(\phi) .
$$

固有関数の直交性で係数を決める：

$$
C_0=\frac1{2\pi}\int_0^{2\pi}f(\phi)\,d\phi,\qquad C_{m1}=\frac{1}{a^m\pi}\int_0^{2\pi}\sin m\phi\,f(\phi)\,d\phi,\qquad C_{m2}=\frac{1}{a^m\pi}\int_0^{2\pi}\cos m\phi\,f(\phi)\,d\phi .
$$

<strong>Discussion：</strong>縮退<strong>（degeneracy）.</strong> 2 階常微分方程式の縮退は最大 2 重である。

- 第一、二、三種境界条件 $\Rightarrow$ 縮退なし；

- 周期境界条件 $\Rightarrow$ 縮退あり。

異なる $\lambda$ の固有関数は必ず直交する；同じ $\lambda$ の固有関数は必ずしも直交しないが、直交基底を組み合わせて作れる。本例の $\lambda_m=m^2$ では $\Phi_{\pm m}=e^{\pm im\phi}$ をとれ、直交性の定義は $\int\Phi_1^*\Phi_2=0$ となる。

解析関数の実部・虚部は必ずラプラス方程式の解になることを思い出す：

$$
\begin{array}{lcccc} \text{本例の特解} & 1 & \ln r & r^{\pm m}\cos m\phi & r^{\pm m}\sin m\phi\\ & & \Updownarrow & & \\ \text{対応する解析関数} & z^0 & \ln z & z^m & z^{-m} \end{array}
$$

- 周期条件 $\Rightarrow$ 多価関数のうち根号型の関数を排除する；（ただし $\ln z$ は排除されない：$\ln z$ の実部は周期境界条件を満たす(?)）

- 有界性条件 $\Rightarrow$ 0 で解析的でない $\ln z$ と $z^{-m}$ を排除する。

係数の積分表式を代入すると、解は

$$
\begin{aligned} u(r,\phi)&=\frac1{2\pi}\int_0^{2\pi}f(\phi')\,d\phi' +\frac1\pi\sum_{m=1}^\infty\Big(\frac ra\Big)^m\sin m\phi\int_0^{2\pi}f(\phi')\sin m\phi'\,d\phi'\\ &\quad+\frac1\pi\sum_{m=1}^\infty\Big(\frac ra\Big)^m\cos m\phi\int_0^{2\pi}f(\phi')\cos m\phi'\,d\phi'\\ &=\frac1{2\pi}\int_0^{2\pi}f(\phi')\Big[1+2\sum_{m=1}^\infty\Big(\frac ra\Big)^m\cos m(\phi-\phi')\Big]d\phi' . \end{aligned}
$$

$$
\begin{aligned} \sum_{m=1}^\infty\Big(\frac ra\Big)^m\cos m(\phi-\phi') &=\mathrm{Re}\Big(\sum_{m=1}^\infty\Big(\frac ra e^{i(\phi-\phi')}\Big)^m\Big) =\mathrm{Re}\Big(\frac{1}{1-\frac rae^{i(\phi-\phi')}}\cdot\frac rae^{i(\phi-\phi')}\Big)\\ &=\mathrm{Re}\,\frac{\frac rae^{i(\phi-\phi')}\big(1-\frac rae^{-i(\phi-\phi')}\big)}{1+\frac{r^2}{a^2}-2\frac ra\cos(\phi-\phi')} =\frac{-\frac{r^2}{a^2}+\frac ra\cos(\phi-\phi')}{1+\frac{r^2}{a^2}-2\frac ra\cos(\phi-\phi')} , \end{aligned}
$$

then

> **【ポアソンの積分公式】**
> 
> $$u(r,\phi)=\frac{a^2-r^2}{2\pi}\int_0^{2\pi}\frac{f(\phi')\,d\phi'}{r^2+a^2-2ar\cos(\phi-\phi')} .$$
>

こうして、第一種円境界のラプラス方程式は $f(\phi)$ の積分で表される。複素関数論では、コーシーの積分公式からも得られる。

Q：境界が扇形や環状領域の場合は？

![图 8](/posts/mathematical-physics-equations-note-2/fig_8.png)

*図中の表記：环 = 環、无需有界条件 = 有界性条件は不要、扇 = 扇、无需周期条件 = 周期条件は不要、已知普通边条件 = 通常の境界条件は既知、即可） = 〜でよい）*

Q：$R(r)$ から出発して解く。環状領域の境界条件なら可能。

**例 12** 環状領域の定解問題

$$
r\frac{d}{dr}\Big(r\frac{dR}{dr}\Big)+\lambda R=0,\qquad R(a)=0,\quad R(b)=0 .
$$

$\mu(\mu-1)+\mu+\lambda=0$；$r^2R''+rR'+\lambda R=0$、オイラー方程式

すると解は $r^m$、$r^{-m}$、$1$、$\ln r$ の形ではなく、$r^{im}$、$r^{-im}$、$m=\sqrt\lambda$ の形になる：

$$
R_\lambda(r)=C\,e^{i\sqrt\lambda\ln r}+D\,e^{-i\sqrt\lambda\ln r} \ \overset{\text{または}}{=\!=}\ A\sin\Big(\sqrt\lambda\ln\frac ra\Big)+B\cos\Big(\sqrt\lambda\ln\frac ra\Big) .
$$

境界条件に代入すると $B=0$、$\sin\big(\sqrt\lambda\ln\frac ba\big)=0$。

$$
\text{固有値}\quad \lambda_n=\Big(\frac{n\pi}{\ln b/a}\Big)^2,\qquad \text{固有関数}\quad R_n=\sin\Big(n\pi\frac{\ln r/a}{\ln b/a}\Big) .
$$

固有関数は次の直交規格化関係を満たす：

$$
\int_a^bR_n(r)R_m(r)\,\frac{dr}{r}=\delta_{nm}\frac12\ln\frac ba ,
$$

**重み因子**（weight function） $\frac1r$ が余分にある。これは固有値問題の方程式によって決まる：

$$
\frac{d}{dr}\Big(r\frac{dR}{dr}\Big)+\lambda\frac1rR=0 .
$$

しかし領域が $r< a$ または $r>a$ の場合、$r=0$ や $r=\infty$ での有界性条件は $R_\lambda(r)=A\sin(\sqrt\lambda\ln r)+B\cos(\sqrt\lambda\ln r)$ に対して何の制限も**与えない** $\Rightarrow$ 固有値に制限がなく、任意の実数をとりうる。

実際、$R_\lambda(r)$ の導関数は $r=0$ で非有界であり、このことからこうした「固有関数」が互いに「直交しない」ことが示せる。正確には、このような固有関数は $\delta$ 関数に関して直交規格化される。

## 8.3　直交曲面座標系でのヘルムホルツ方程式の変数分離

**ヘルムホルツ方程式**（Helmholtz equation）：$\Delta u+k^2u=0$。

### 8.3.1　円柱座標

$$
\Rightarrow\ \frac1r\frac{\partial}{\partial r}\Big(r\frac{\partial u}{\partial r}\Big)+\frac1{r^2}\frac{\partial^2u}{\partial\theta^2}+\frac{\partial^2u}{\partial z^2}+k^2u=0 .
$$

変数を順次分離する $u=v(r,\theta)Z(z)$、

$$
\begin{aligned} &\Rightarrow\ \frac1rv_rZ+v_{rr}Z+\frac1{r^2}v_{\theta\theta}Z+vZ''+k^2vZ=0\\ &\Rightarrow\ \frac{v_r}{vr}+\frac{v_{rr}}{v}+\frac{v_{\theta\theta}}{vr^2}+k^2=-\frac{Z''}{Z}=\lambda \end{aligned}
$$

$$
\Rightarrow\ \begin{cases} Z''+\lambda Z=0\\[2pt] \dfrac1r\dfrac{\partial}{\partial r}\Big(r\dfrac{\partial v}{\partial r}\Big)+\dfrac1{r^2}\dfrac{\partial^2v}{\partial\theta^2}+(k^2-\lambda)v=0\end{cases}
$$

さらに $v(r,\theta)$ を分離する、$v(r,\theta)=R(r)\Theta(\theta)$、

$$
\begin{aligned} &\Rightarrow\ \frac1r\frac{d}{dr}\Big(r\frac{dR}{dr}\Big)\Theta+\frac1{r^2}\Theta''R+(k^2-\lambda)R\Theta=0\\ &\Rightarrow\ r\frac{d}{dr}\Big(r\frac{dR}{dr}\Big)\frac1R+(k^2-\lambda)r^2=-\frac{\Theta''}{\Theta}=\mu \end{aligned} \qquad \Rightarrow\ \begin{cases}\Theta''+\mu\Theta=0\\[2pt] \dfrac1r\dfrac{d}{dr}\Big(r\dfrac{dR}{dr}\Big)+\Big(k^2-\lambda-\dfrac{\mu}{r^2}\Big)R=0\end{cases}
$$

まとめると

$$
\begin{cases} Z''+\lambda Z=0\\ \Theta''+\mu\Theta=0\\ \dfrac1r\dfrac{d}{dr}\Big(r\dfrac{dR}{dr}\Big)+\Big(k^2-\lambda-\dfrac{\mu}{r^2}\Big)R=0 \end{cases}
$$

$x=\sqrt{k^2-\lambda}\,r$、$y(x)=R(r)=R\Big(\dfrac{x}{\sqrt{k^2-\lambda}}\Big)$、$\nu^2=\mu$ とおくと、

$$
\frac{dy}{dx}=\frac1{\sqrt{k^2-\lambda}}\frac{dR}{dr} .
$$

$\Rightarrow$ $R$ の方程式は次のようになる

$$
\frac{\sqrt{k^2-\lambda}}{x}\,\frac{d}{\frac{1}{\sqrt{k^2-\lambda}}dx}\Big(\frac{x}{\sqrt{k^2-\lambda}}\cdot\sqrt{k^2-\lambda}\,\frac{dy}{dx}\Big)+\Big(k^2-\lambda-\frac{(k^2-\lambda)\mu}{x^2}\Big)y=0
$$

$$
\Rightarrow\ \frac1x\frac{d}{dx}\Big(x\frac{dy}{dx}\Big)+\Big(1-\frac{\mu}{x^2}\Big)y=0 \ \Rightarrow\ y''+\frac1xy'+\Big(1-\frac{\nu^2}{x^2}\Big)y=0 ,
$$

**ベッセル方程式**（Bessel equation）。

### 8.3.2　球座標

$$
\frac1{r^2}\frac{\partial}{\partial r}\Big(r^2\frac{\partial u}{\partial r}\Big)+\frac1{r^2\sin\theta}\frac{\partial}{\partial\theta}\Big(\sin\theta\frac{\partial u}{\partial\theta}\Big)+\frac1{r^2\sin^2\theta}\frac{\partial^2u}{\partial\phi^2}+k^2u=0 .
$$

1.  $u=R(r)S(\theta,\phi)$；

2.  $S(\theta,\phi)=\Theta(\theta)\Phi(\phi)$。

1\.

$$
\Big[\frac1{r^2}\frac{\partial}{\partial r}\Big(r^2\frac{\partial R}{\partial r}\Big)S+\big((\hat\Delta_\theta+\hat\Delta_\phi)S\big)R+k^2RS\Big]r^2=0 \ \Rightarrow\ \begin{cases}\dfrac1{r^2}\dfrac{\partial}{\partial r}\Big(r^2\dfrac{\partial R}{\partial r}\Big)+\Big(k^2-\dfrac{\lambda}{r^2}\Big)R=0\\[10pt] r^2(\hat\Delta_\theta+\hat\Delta_\phi)S+\lambda S=0\end{cases}
$$

2.

$$
\begin{aligned} &\big[(r^2\hat\Delta_\theta\Theta)\Phi+(r^2\hat\Delta_\phi\Phi)\Theta+\lambda\Phi\Theta\big]\sin^2\theta=0\\ &\frac{\sin^2\theta\,r^2\hat\Delta_\theta\Theta}{\Theta}+\frac{r^2\sin^2\theta\,\hat\Delta_\phi\Phi}{\Phi}+\lambda\sin^2\theta=0\\ &\sin^2\theta\,\frac{r^2\hat\Delta_\theta\Theta}{\Theta}+\lambda\sin^2\theta=\mu=-\frac{r^2\sin^2\theta\,\hat\Delta_\phi\Phi}{\Phi} \end{aligned}
$$

$$
\Rightarrow\ \begin{cases}\dfrac1{\sin\theta}\dfrac{\partial}{\partial\theta}\Big(\sin\theta\dfrac{\partial\Theta}{\partial\theta}\Big)+\Big(\lambda-\dfrac{\mu}{\sin^2\theta}\Big)\Theta=0\\[10pt] \Phi''+\mu\Phi=0\end{cases}
$$

まとめると

$$
\begin{cases} \dfrac1{r^2}\dfrac{\partial}{\partial r}\Big(r^2\dfrac{\partial R}{\partial r}\Big)+\Big(k^2-\dfrac{\lambda}{r^2}\Big)R=0\\[10pt] \dfrac1{\sin\theta}\dfrac{\partial}{\partial\theta}\Big(\sin\theta\dfrac{\partial\Theta}{\partial\theta}\Big)+\Big(\lambda-\dfrac{\mu}{\sin^2\theta}\Big)\Theta=0\\[10pt] \Phi''+\mu\Phi=0 \end{cases}
$$

$\Theta$ の方程式を簡単にする：$x=\cos\theta\in(-1,1)$、$\lambda=l(l+1)$、$dx=-\sin\theta\,d\theta$、$y(x)=y(\cos\theta)=\Theta(\theta)$ とおく、

$$
\frac{d\Theta}{d\theta}=\frac{dy}{dx}\frac{dx}{d\theta}=-\sin\theta\frac{dy}{dx} ,
$$

$$
\Rightarrow\ \frac{d}{-dx}\Big(\frac{1-x^2}{-dx}\cdot dy\Big)+\Big(\lambda-\frac{\mu}{1-x^2}\Big)y=0 .
$$

> **【ルジャンドル方程式と陪ルジャンドル方程式】**
>
> **ルジャンドル方程式**（Legendre equation）：
> 
> $$\frac{d}{dx}\Big[(1-x^2)\frac{dy}{dx}\Big]+l(l+1)y=0 ;$$
>
> **陪ルジャンドル方程式**（associated Legendre equation）：
> 
> $$\frac{d}{dx}\Big[(1-x^2)\frac{dy}{dx}\Big]+\Big(\lambda-\frac{\mu}{1-x^2}\Big)y=0 .$$
>

## Chapter 9.　球関数

## 9.1　ルジャンドル多項式

Legendre Eq.

$$
\frac{d}{dx}\Big[(1-x^2)\frac{dy}{dx}\Big]+\lambda y=0 .
$$

**解析性の判定：**

$$
w''-\frac{2z}{1-z^2}w'+\frac{\lambda}{1-z^2}w=0 .
$$

$z=\pm1$ は正則特異点である。なぜなら

$$
(z\mp1)p=\frac{2z}{z\pm1}\Big|_{z=\pm1}=1,\qquad (z\mp1)^2q=\frac{\lambda\cdot(z\mp1)}{z\pm1}=0 .
$$

$z=\infty$：

$$
\frac1tp\Big(\frac1t\Big)=\frac{\frac2t}{\frac1{t^2}-1}\cdot\frac1t=\frac{2}{1-t^2}\Big|_{t=0}=2,\qquad \frac1{t^2}q\Big(\frac1t\Big)=\frac{\lambda}{1-\frac1{t^2}}\cdot\frac1{t^2}=\frac{\lambda}{t^2-1}=-\lambda .
$$

$z=\pm1,\infty$ はいずれも**正則特異点**である。

$|z|<1$ 内でテイラー級数解が得られる。$w=\sum_{n=0}^\infty c_nz^n$、$\lambda=l(l+1)$ とおくと、

$$
(1-z^2)\sum_{n=0}^\infty(n-1)nc_nz^{n-2}-2z\sum_{n=0}^\infty nc_nz^{n-1}+l(l+1)\sum_{n=0}^\infty c_nz^n=0
$$

$$
\begin{aligned} &\Rightarrow\ \big[n(n+1)-l(l+1)\big]c_n=(n+1)(n+2)c_{n+2},\\ &c_{n+2}=\frac{n(n+1)-l(l+1)}{(n+1)(n+2)}c_n=\frac{(n-l)(n+l+1)}{(n+2)(n+1)}c_n . \end{aligned}
$$

then

$$
\begin{aligned} c_{2n}&=\frac{(2n-2-l)(2n-1+l)}{2n(2n-1)}c_{2n-2} =\frac{(2n-2-l)(2n-1+l)}{2n(2n-1)}\cdot\frac{(2n-4-l)(2n-3+l)}{(2n-2)(2n-3)}c_{2n-4}\\ &=\frac{(2n-2-l)(2n-4-l)\cdots(-l)\cdot(2n-1+l)\cdots(l+1)}{(2n)!}c_0\\ &=2^{2n}\,\frac{\big(n-1-\frac l2\big)\big(n-2-\frac l2\big)\cdots\big(-\frac l2\big)\cdot\big(n+\frac{l-1}{2}\big)\cdots\big(1+\frac{l-1}{2}\big)}{(2n)!}c_0\\ &=\frac{2^{2n}c_0}{(2n)!}\,\frac{\Gamma\big(n-\frac l2\big)}{\Gamma\big(-\frac l2\big)}\cdot\frac{\Gamma\big(n+\frac{l+1}{2}\big)}{\Gamma\big(\frac{l+1}{2}\big)} . \end{aligned}
$$

同様に

$$
c_{2n+1}=\frac{2^{2n}}{(2n+1)!}c_1\,\frac{\Gamma\big(n-\frac{l-1}{2}\big)}{\Gamma\big(-\frac{l-1}{2}\big)}\cdot\frac{\Gamma\big(n+1+\frac l2\big)}{\Gamma\big(1+\frac l2\big)} .
$$

2 つの線形独立な解が得られる：

$$
\begin{aligned} w_1&=\sum_{n=0}^\infty\frac{2^{2n}}{(2n)!}\cdot\frac{\Gamma\big(n-\frac l2\big)}{\Gamma\big(-\frac l2\big)}\cdot\frac{\Gamma\big(n+\frac{l+1}{2}\big)}{\Gamma\big(\frac{l+1}{2}\big)}z^{2n},\\ w_2&=\sum_{n=0}^\infty\frac{2^{2n}}{(2n+1)!}\cdot\frac{\Gamma\big(n-\frac{l-1}{2}\big)}{\Gamma\big(-\frac{l-1}{2}\big)}\cdot\frac{\Gamma\big(n+1+\frac l2\big)}{\Gamma\big(1+\frac l2\big)}z^{2n+1}. \end{aligned}
$$

$\Gamma(z)\sim z^{z-\frac12}\cdot e^{-z}\cdot\sqrt{2\pi}$、

$$
\begin{aligned} \Rightarrow\ c_{2n}&\sim\frac{2^{2n}\big(n-\frac l2\big)^{n-\frac{l+1}{2}}e^{-n+\frac l2}\cdot\big(n+\frac{l+1}{2}\big)^{n+\frac l2}e^{-n-\frac{l+1}{2}}\sqrt{2\pi}}{(2n+1)^{2n+\frac12}e^{-(2n+1)}\,\Gamma\big(\frac{l+1}{2}\big)\Gamma\big(-\frac l2\big)}\\ &=\frac{\sqrt{2\pi}\,e}{\sqrt2}\cdot\frac{\big(n-\frac l2\big)^{n-\frac{l+1}{2}}\big(n+\frac{l+1}{2}\big)^{n+\frac l2}}{\big(n+\frac12\big)^{2n+\frac12}\,\Gamma\big(\frac{l+1}{2}\big)\Gamma\big(-\frac l2\big)} \sim C\cdot\frac{n^{2n-\frac12}}{n^{2n+\frac12}}\sim\frac Cn , \end{aligned}
$$

また

$$
\ln\frac1{1-z^2}=\sum_{n=1}^\infty\frac1nz^{2n} ,
$$

ゆえに $w_1$ と $\ln\frac1{1-z^2}$ は $z=\pm1$ の近傍で漸近的な振る舞いが同じである：$w_1$ は $z=\pm1$ で対数的に発散し、$z=\pm1$ は分岐点である；$w_1$ を全平面に解析接続すると、必ず多価関数になる。

同様に $c_{2n+1}\sim\dfrac{C}{2n+1}$、

$$
\ln\frac{1+z}{1-z}=\sum_{n=0}^\infty\frac{2}{2n+1}z^{2n+1}\qquad\text{漸近的な振る舞いが同じ}.
$$

$w_2$ は $z=\pm1$ で対数的に発散し、$z=\pm1$ は分岐点である；$w_2$ を全平面に解析接続すると、必ず多価関数になる。

正則特異点 $z=\pm1$ の近傍で級数解を求めることもできる。次のようにおく

$$
w_1(z)=(z-1)^\rho\sum_{n=0}^\infty c_n(z-1)^n ,
$$

方程式に代入すると

$$
\begin{aligned} &\big[-(z-1)^2-2(z-1)\big]\sum_{n=0}^\infty(n+\rho)(n+\rho-1)c_n(z-1)^{n+\rho-2} \\ &\qquad+\big[-2(z-1)-2\big]\sum_{n=0}^\infty(n+\rho)c_n(z-1)^{n+\rho-1}+l(l+1)\sum_{n=0}^\infty c_n(z-1)^{n+\rho}=0\\ \Rightarrow\ &\sum_{n=0}^\infty\big[-(n+\rho)(n+\rho-1)-2(n+\rho)+l(l+1)\big](z-1)^{n+\rho}\\ &\qquad+\sum_{n=0}^\infty\big[-2(n+\rho)(n+\rho-1)-2(n+\rho)\big](z-1)^{n+\rho-1}=0 \end{aligned}
$$

$\Rightarrow$（第 2 項 $n=0$）$\Rightarrow\rho^2=0\Rightarrow\rho_1=\rho_2=0$ より、第 2 の解には必ず対数項がある。

2 つの線形独立な解がある：

$$
w_1=\sum_{k=0}^\infty c_k(z-1)^k,\qquad w_2=g\,w_1(z)\ln(z-1)+\sum_{k=0}^\infty d_k(z-z_0)^k ,
$$

$$
\begin{aligned} \Rightarrow\ P_\nu(x)&=\sum_{n=0}^\infty\frac1{(n!)^2}\frac{\Gamma(\nu+n+1)}{\Gamma(\nu-n+1)}\Big(\frac{x-1}{2}\Big)^n,\\ Q_\nu(x)&=\frac12P_\nu(x)\Big[\ln\frac{x+1}{x-1}-2\gamma-2\psi(\nu+1)\Big]\\ &\quad+\sum_{n=0}^\infty\frac1{(n!)^2}\frac{\Gamma(\nu+n+1)}{\Gamma(\nu-n+1)}\Big(1+\frac12+\cdots+\frac1n\Big)\Big(\frac{x-1}{2}\Big)^n . \end{aligned}
$$

### 9.1.2　ルジャンドル多項式

球内領域のラプラス方程式の軸対称境界値問題：

$$
\nabla^2u=0,\qquad u|_\Sigma=f(\Sigma),
$$

$\Sigma$ は球面上の動点（$\to$ 球座標系）。境界条件がある軸まわりに回転対称 $\Rightarrow$ それを極軸にとれば $u=u(r,\theta)$。

球座標で解く。新たな境界条件を導入する：$u|_{\theta=0}$ は有界、$u|_{\theta=\pi}$ は有界。$u(r,\theta)=R(r)\Theta(\theta)$ と分離する：

$$
\frac{d}{dr}\Big(r^2\frac{dR}{dr}\Big)-\lambda R=0,\qquad \frac1{\sin\theta}\frac{d}{d\theta}\Big(\sin\theta\frac{d\Theta}{d\theta}\Big)+\lambda\Theta=0,\qquad \Theta(\theta=0)\cdots
$$

**ルジャンドル方程式**

$$
\frac{d}{dz}\Big[(1-z^2)\frac{dw}{dz}\Big]+\lambda w=0 ,
$$

3 つの特異点 $z=\pm1,\infty$ はいずれも正則特異点。

$z=0$ の近傍で展開すると、解は $w(z)=\sum_{n=0}^\infty c_nz^n$、

$$
\begin{aligned} &\Rightarrow\ \frac{dw}{dz}=\sum_{n=1}^\infty nc_nz^{n-1},\qquad (1-z^2)\frac{dw}{dz}=\sum_{n=1}^\infty nc_nz^{n-1}-\sum_{n=1}^\infty nc_nz^{n+1}\\ &\Rightarrow\ \sum n(n-1)c_nz^{n-2}-\sum n(n+1)c_nz^n+\sum\lambda c_nz^n=0\\ &\Rightarrow\ (n+1)(n+2)c_{n+2}-\big(n(n+1)-\lambda\big)c_n=0 . \end{aligned}
$$

$\lambda\equiv\nu(\nu+1)$ とおくと、解は

$$
\begin{aligned} w_1(z)&=\sum_{n=0}^\infty\frac{2^{2n}}{(2n)!}\,\frac{\Gamma\big(n-\frac\nu2\big)}{\Gamma\big(-\frac\nu2\big)}\,\frac{\Gamma\big(n+\frac{\nu+1}{2}\big)}{\Gamma\big(\frac{\nu+1}{2}\big)}z^{2n},\\ w_2(z)&=\sum_{n=0}^\infty\frac{2^{2n}}{(2n+1)!}\,\frac{\Gamma\big(n-\frac{\nu-1}{2}\big)}{\Gamma\big(-\frac{\nu-1}{2}\big)}\,\frac{\Gamma\big(n+1+\frac\nu2\big)}{\Gamma\big(1+\frac\nu2\big)}z^{2n+1}. \end{aligned}
$$

$w_1(z)$、$w_2(z)$ は $z=\pm1$ の近傍で対数的に発散する：

$$
c_{2n}\sim\text{Const}\times\frac1n\ \sim\ \ln\frac1{1-z^2}=\sum_{n=1}^\infty\frac1nz^{2n},
$$

$$
c_{2n+1}\sim\text{Const}\times\frac1{2n+1}\ \sim\ \ln\frac{1+z}{1-z}=\sum_{n=0}^\infty\frac{2}{2n+1}z^{2n+1},
$$

$z=\pm1$ は分岐点である。

$z=\pm1$ の近傍で展開することもできる。$w(z)=(z-1)^\rho\sum_{n=0}^\infty c_n(z-1)^n$ とおく。$z=1$ では**決定方程式**（indicial equation）

$$
\rho(\rho-1)+\rho=0,\qquad \rho_1=\rho_2=0 .
$$

$w_1$ は $0<|z-1|<2$ で解析的であり、$w_2$ は $z=1$ を分岐点とする対数項をもつ。$z=1$ 近傍の解：

$$
\begin{aligned} P_\nu(z)&=\sum_{n=0}^\infty\frac1{(n!)^2}\frac{\Gamma(\nu+n+1)}{\Gamma(\nu-n+1)}\Big(\frac{z-1}{2}\Big)^n,\\ Q_\nu(z)&=\frac12P_\nu(z)\Big[\ln\frac{z+1}{z-1}-2\gamma-2\psi(\nu+1)\Big]+\sum_{n=0}^\infty\frac1{(n!)^2}\frac{\Gamma(\nu+n+1)}{\Gamma(\nu-n+1)}\Big(1+\cdots+\frac1n\Big)\Big(\frac{z-1}{2}\Big)^n . \end{aligned}
$$

**軸対称球座標のラプラス方程式**（$u$ が $\phi$ によらない）：$\nabla^2u=0$、$u|_\Sigma=f(\Sigma)$ ならば

$$
\frac1{r^2}\frac{\partial}{\partial r}\Big(r^2\frac{\partial u}{\partial r}\Big)+\frac1{r^2\sin\theta}\frac{\partial}{\partial\theta}\Big(\sin\theta\frac{\partial u}{\partial\theta}\Big)=0,
$$

$$
u|_{\theta=0\text{ または }\theta=\pi}\ \text{有界},\qquad u|_{r=0}\ \text{有界},\qquad u|_{r=a}=f(\theta) .
$$

$u=R\Theta$ とおいて変数分離する：

$$
\frac{d}{dr}\Big(r^2\frac{dR}{dr}\Big)-\lambda R=0,\qquad \frac1{\sin\theta}\frac{d}{d\theta}\Big(\sin\theta\frac{d\Theta}{d\theta}\Big)+\lambda\Theta=0,\qquad \Theta(0)\ \text{有界},\ \Theta(\pi)\ \text{有界}.
$$

変換 $x=\cos\theta$、$y(x)=\Theta(\theta)$ を施すと、次になる

$$
\frac{d}{dx}\Big[(1-x^2)\frac{dy}{dx}\Big]+\nu(\nu+1)y=0,\qquad y(\pm1)\ \text{有界}\qquad\text{(Legendre)}.
$$

**方法 1.** 解は $y=c_1y_1(x)+c_2y_2(x)$ で、$y_{1,2}$ は $x=0$ 近傍の級数解である。ただし $y(\pm1)$ が有界であることを要求すると、$\nu$ は特別な値をとらねばならない。

**方法 2.** $x=1$ 近傍の級数解 $y=c_1P_\nu(x)+c_2Q_\nu(x)$。

- $Q_\nu(x)$ は $x=\pm1$ で発散 $\Rightarrow$ $c_2=0$；

- $P_\nu(x)$ は $x=1$ で収束するが、$x=-1$ では発散してしまう。

観察する

$$
P_\nu(x)=\sum_{n=0}^\infty\frac1{(n!)^2}\frac{\Gamma(\nu+n+1)}{\Gamma(\nu-n+1)}\Big(\frac{x-1}{2}\Big)^n,
$$

$$
P_\nu(-1)=\sum_{n=0}^\infty\frac{(-1)^n}{(n!)^2}\frac{\Gamma(\nu+n+1)}{\Gamma(\nu-n+1)}=-\frac{\sin\nu\pi}{\pi}\sum_{n=0}^\infty\frac{\Gamma(n+\nu+1)\Gamma(n-\nu)}{(n!)^2} .
$$

スターリング近似により

$$
\frac{\Gamma(n+\nu+1)\Gamma(n-\nu)}{(n!)^2}\sim\frac1n\qquad\text{発散！}
$$

さらに分母も発散させる必要がある：$\nu-n+1=0,-1,-2,\cdots$、すなわち $\nu=-1,0,1,2,3,\cdots$ を要求する（$x=0$ での級数解を用いれば、級数が打ち切られると理解してもよい）、$\lambda=\nu(\nu+1)=0,0,\cdots$。

すると $P_\nu(x)$ は $l$ 次の多項式、すなわち $l$ 次の**ルジャンドル多項式**（Legendre polynomial）となる：

$$
P_l(x)=\sum_{n=0}^l\frac1{(n!)^2}\frac{(l+n)!}{(l-n)!}\Big(\frac{x-1}{2}\Big)^n .
$$

球面ラプラシアンの固有値問題は $\nu=0,1,2,\cdots$ を要求する。

> **【ロドリグの公式】**
> 
> $$P_l(x)=\frac1{2^l\,l!}\frac{d^l}{dx^l}(x^2-1)^l .$$
>

## 9.2　ルジャンドル多項式の性質

$P_l(x)$ は

$$
\frac{d}{dx}\Big((1-x^2)\frac{dy}{dx}\Big)+l(l+1)y=0,\qquad y(\pm1)\ \text{有界}
$$

の固有関数であり、ルジャンドル多項式は**直交性**をもつ

$$
\int_{-1}^1P_lP_k\,dx=0,\qquad k\neq l .
$$

固有関数の性質 $-l(l+1)$ が固有値：$\frac{d}{dx}\big((1-x^2)\frac{dy}{dx}\big)=-l(l+1)y$。

力ずくで証明することもできる：$\displaystyle\int_{-1}^1x^kP_l(x)\,dx$ を考える。

- $k\pm l$ が奇数のとき $\longrightarrow$ 必ず零、$P_l(x)$ には 1 つおきの次数しかない；

- $k\pm l$ が偶数のとき：**ロドリグの公式を利用して**、

$$
\begin{aligned} \int_{-1}^1x^kP_l(x)\,dx&=\frac1{2^l\,l!}\int_{-1}^1x^k\frac{d^l}{dx^l}(x^2-1)^l\,dx\\ &=\frac1{2^l\,l!}\Big[x^k\frac{d^{l-1}}{dx^{l-1}}(x^2-1)^l\Big|_{-1}^1-k\int_{-1}^1x^{k-1}\frac{d^{l-1}}{dx^{l-1}}(x^2-1)^l\,dx\Big], \end{aligned}
$$

境界項の $\frac{d^{l-1}}{dx^{l-1}}(x^2-1)^l$ は $\pm1$ で等しい。

$$
\Rightarrow\ \int_{-1}^1x^kP_l(x)=\frac1{2^l\,l!}\int_{-1}^1x^k\frac{d^l}{dx^l}(x^2-1)^l\,dx=-\frac1{2^l\,l!}\int_{-1}^1x^k\frac{d^l}{dx^l}(x^2-1)^l\cdots
$$

部分積分を $l$ 回行う：

$$
\int_{-1}^1x^kP_l(x)\,dx=\frac{(-1)^l}{2^l\,l!}\int_{-1}^1\frac{d^lx^k}{dx^l}(x^2-1)^l\,dx .
$$

$k< l$ のとき $\displaystyle\int_{-1}^1x^kP_l(x)\,dx=0$ であり、直交性が得られる。

続けて $k=l+2n$、$n=0,1,2,\cdots$ を計算する：

$$
\int_{-1}^1x^kP_l(x)\,dx=\frac{(-1)^l}{2^l\,l!}\int_{-1}^1\frac{d^lx^k}{dx^l}(x^2-1)^l\,dx .
$$

$k=l+2n$ のとき

$$
\int_{-1}^1x^{l+2n}P_l(x)\,dx=\frac{(-1)^l}{2^l\,l!}\int_{-1}^1\frac{d^lx^{l+2n}}{dx^l}(x^2-1)^l\,dx =\frac1{2^l\,l!}\frac{(l+2n)!}{(2n)!}\int_{-1}^1x^{2n}(1-x^2)^l\,dx .
$$

$x^2=t$ と変換 $\Rightarrow$

$$
\begin{aligned} \int_{-1}^1x^{l+2n}P_l(x)\,dx&=\frac1{2^l\,l!}\frac{(l+2n)!}{(2n)!}\int_0^1t^{n-\frac12}(1-t)^l\,dt \ \overset{\text{B 関数}}{=\!=\!=}\ \frac1{2^l\,l!}\frac{(l+2n)!}{(2n)!}\frac{\Gamma(n+\frac12)\Gamma(l+1)}{\Gamma(n+l+\frac32)}\\ &=\frac1{2^l}\frac{(l+2n)!}{(2n)!}\,\frac{1}{\frac{2n+2l+1}{2}\cdot\frac{2n+2l-1}{2}\cdots\frac{2n+1}{2}} =2\,\frac{(l+2n)!}{(2n)!}\,\frac{1}{\frac{(2n+2l+1)!}{(2n)!\,(2n+2l)\cdots(2n+2)}}\\ &=\frac{2\,(l+2n)!\cdot2^l(n+l)!}{(2n+2l+1)!\,n!}=2^{l+1}\frac{(2n+l)!\,(n+l)!}{(2n+2l+1)!\,n!} . \end{aligned}
$$

$k=l$、$n=0$ のとき（特別！）、

$$
\begin{aligned} \int_{-1}^1x^lP_l(x)\,dx&=\frac1{2^l\,l!}\frac{(l+2n)!}{(2n)!}\frac{\Gamma(n+\frac12)\Gamma(l+1)}{\Gamma(n+l+\frac32)} =\frac1{2^l}\frac{\Gamma(\frac12)\,l!}{\Gamma(l+\frac32)} =\frac{l!}{2^l}\,\frac{\Gamma(\frac12)}{\frac{2l+1}{2}\cdots\frac12\,\Gamma(\frac12)}\\ &=\frac{l!}{2^l}\,\frac{2^{l+1}2^l\,l!}{(2l+1)!}=2^{l+1}\frac{(l!)^2}{(2l+1)!} . \end{aligned}
$$

これより

$$
\int_{-1}^1P_l(x)P_l(x)\,dx=c_l\times2^{l+1}\frac{(l!)^2}{(2l+1)!}=\frac{2}{2l+1} .
$$

> **【Summary：ルジャンドル多項式の直交規格化】**
> 
> $$\int_{-1}^1P_kP_l\,dx=\frac{2\delta_{kl}}{2l+1},\qquad\text{すなわち}\qquad \int_0^\pi P_k(\cos\theta)P_l(\cos\theta)\sin\theta\,d\theta=\frac{2\delta_{kl}}{2l+1} ,$$
>
> $\Updownarrow$ $P_k(\cos\theta)$、$P_l(\cos\theta)$ は $[0,\pi]$ 上で重み関数 $\sin\theta$ に関して直交する。
>

重み関数 $\sin\theta$ は、微分方程式 $\frac{d}{d\theta}\big[\sin\theta\frac{d\Theta}{d\theta}\big]+\lambda\sin\theta\,\Theta=0$ において固有値 $\lambda$ の後ろにある $\sin\theta$ に由来する。

$[-1,1]$ 上の区分的な関数は（**級数の平均収束の意味で**）次のように展開できる

$$
f(x)=\sum_{l=0}^\infty c_lP_l(x),\qquad c_l=\frac{2l+1}{2}\int_{-1}^1f(x)P_l(x)\,dx .
$$

**定義**（級数の**平均収束**（convergence in the mean））

$$
\lim_{N\to\infty}\int_{-1}^1\Big|f(x)-\sum_{l=0}^Nc_lP_l(x)\Big|^2dx=0 ,
$$

分散 $\to0$。$[0,\pi]$ 上の $f(\theta)$ も展開できる（重み関数 $\sin\theta$ に注意）：

$$
f(\theta)=\sum_{l=0}^\infty c_lP_l(\cos\theta),\qquad c_l=\frac{2l+1}{2}\int_0^\pi f(\theta)P_l(\cos\theta)\sin\theta\,d\theta .
$$

**例 13** $x^3$ のルジャンドル多項式展開

$$
c_l=\frac{2l+1}{2}\int_{-1}^1x^3P_l(x)\,dx .
$$

非零の場合：$\int_{-1}^1x^{l+2n}P_l(x)\,dx=2^{l+1}\frac{(2n+l)!\,(n+l)!}{(2n+2l+1)!\,n!}$、$n=0,1,2,\cdots$。

$$
\begin{aligned} c_1&=\frac32\int_{-1}^1x^{1+2\times1}P_1(x)\,dx=\frac32\cdot2^{1+1}\cdot\frac{3!\,2!}{5!\,1!}=\frac{6\times6\times2}{120\times1}=\frac35,\\ c_3&=\frac72\cdot2^4\cdot\frac{3!\,3!}{7!\,0!}=\frac{8\cdot6\cdot6}{6\cdot5\cdot4\cdot3\cdot2\cdot1}=\frac{8\cdot6}{120}=\frac25 , \end{aligned}
$$

すると

$$
x^3=\frac35P_1(x)+\frac25P_3(x) .
$$

## 等角写像法（conformal mapping）

$$
\Delta_2u=0\ \Leftrightarrow\ u_{xx}+u_{yy}=0 .
$$

$\xi=x+iy$，$\eta=x-iy$ とおくと、方程式は $u_{\xi\eta}=0$ となる。まず $\eta$ で積分すると $u_\xi=f(\xi)$（任意関数）、すなわち $u_\xi$ は $\eta$ によらない。さらに $\xi$ で積分して一般解を得る：

$$
u(x,y)=\int f(\xi)\,d\xi+f_2(\eta)=f_1(\xi)+f_2(\eta)=f_1(x+iy)+f_2(x-iy) ,
$$

波動関数の進行波解に似ている。物理量 $u$ は実数なので、$f_1$、$f_2$ は互いに複素共役でなければならず、したがって

$$
u=\mathrm{Re}\,f(z)\quad\text{または}\quad u=\mathrm{Im}\,f(z) ,
$$

$u$ は任意の解析関数の実部または虚部である。

適当な変換 $\zeta=\zeta(z)$，$z=z(\zeta)$、すなわち

$$
\begin{cases}\xi=\xi(x,y)\\ \eta=\eta(x,y)\end{cases}
$$

によって空間の形を変換する。$\zeta$ は解析的であることを要する。$u_{xx}+u_{yy}=f(x,y)$ は次のように変わる

$$
u_{\xi\xi}+u_{\eta\eta}=\frac{1}{|\zeta'(z)|^2}f\big[x(\xi,\eta),y(\xi,\eta)\big] ,
$$

電荷密度は $1/|\zeta'(z)|^2$ 倍になる。

![図 9](/posts/mathematical-physics-equations-note-2/fig_9.png)

$$
\frac{i-1}{i+1}=\frac{\sqrt2\,e^{i\frac{3\pi}{4}}}{\sqrt2\,e^{i\frac{\pi}{4}}}=i,\qquad \frac{-i-1}{-i+1}=\cdots
$$

もし

$$
f(x)=\begin{cases}0,& x<0\\ x^3,& x\geq0\end{cases}
$$

ならば

$$
\begin{aligned} \int_{-1}^1f(x)P_l(x)\,dx&=\int_0^1x^3P_l(x)\,dx=\frac1{2^l\,l!}\int_0^1x^3\frac{d^l}{dx^l}(x^2-1)^l\,dx\\ &=\frac1{2^l\,l!}\Big[x^3\frac{d^{l-1}}{dx^{l-1}}(x^2-1)^l\Big|_0^1-\int_0^13x^2\frac{d^{l-1}}{dx^{l-1}}(x^2-1)^l\,dx\Big]\\ &=\frac1{2^l\,l!}\Big[(-1)^3\,3!\int_0^1\frac{d^{l-3}}{dx^{l-3}}(x^2-1)^l\,dx\Big] =-\frac{3!}{2^l\,l!}\,\frac{d^{l-4}}{dx^{l-4}}(x^2-1)^l\Big|_0^1 , \end{aligned}
$$

$$
c_l=-\frac{2l+1}{2}\,\frac{3!}{2^l\,l!}\,\frac{d^{l-4}}{dx^{l-4}}(x^2-1)^l\Big|_0^1 .
$$

### 9.2.2　Legendre 多項式の母関数

![図 10](/posts/mathematical-physics-equations-note-2/fig_10.png)

点 $(r,\theta,\phi)$ における電位は次に比例する

$$
\frac1{\sqrt{r^2+r'^2-2rr'\cos\theta}}= \begin{cases}\dfrac1r\,\dfrac1{\sqrt{1-2xt+t^2}}, & t=r'/r\\[10pt] \dfrac1{r'}\,\dfrac1{\sqrt{1-2xt+t^2}}, & t=r/r'\end{cases}
$$

$x=\cos\theta$ とし、$\dfrac1{\sqrt{1-2xt+t^2}}\Big|_{t=0}=1$ と定める $\Rightarrow$ $t=0$ の近傍で解析的である。$t=0$ の近傍で Taylor 展開すると

$$
\frac1{\sqrt{1-2xt+t^2}}=\sum_{l=0}^\infty c_lt^l .
$$

次が証明できる

> **【Legendre 関数の母関数】**
> 
> $$\frac1{\sqrt{1-2xt+t^2}}=\sum_{l=0}^\infty P_l(x)\,t^l .$$
>

すなわち

$$
\frac{\partial^l}{\partial t^l}\Big(\frac1{\sqrt{1-2xt+t^2}}\Big)\Big|_{t=0}=l!\,P_l(x) ,
$$

多くの重要な性質が得られる。

$x=1$ とおくと

$$
\frac1{\sqrt{1-2t+t^2}}=\frac1{1-t}=1+t+t^2+\cdots,\qquad P_l(1)=\frac1{l!}\frac{\partial^l}{\partial t^l}\Big(\frac1{1-t}\Big)\Big|_{t=0}=\frac1{l!}\frac{\partial^l(t^l)}{\partial t^l}=1 .
$$

なぜなら

$$
\frac1{\sqrt{1-2xt+t^2}}=\frac1{\sqrt{1-2(-x)(-t)+(-t)^2}} ,
$$

であるから

$$
\sum_{l=0}^\infty P_l(x)t^l=\sum_{l=0}^\infty(-1)^lP_l(-x)t^l ,
$$

>
> $$P_l(x)=(-1)^lP_l(-x) .$$
>

$t=0$（$x=0$ の点）で Taylor 展開すると：

$$
P_l(x)=\sum_{r=0}^{[l/2]}(-1)^r\frac{(2l-2r)!}{2^l\,r!\,(l-r)!\,(l-2r)!}x^{l-2r} ,
$$

$P_l(x)$ の表式が得られる。

### 9.2.3　Legendre 多項式の漸化式

$$
\frac1{\sqrt{1-2xt+t^2}}=\sum_{l=0}^\infty P_l(x)t^l ,
$$

$t$ で微分すると

$$
\frac{x-t}{(1-2xt+t^2)^{3/2}}=\sum_{l=1}^\infty lP_l(x)t^{l-1} ,
$$

ゆえに

$$
\begin{aligned} &\frac{x-t}{\sqrt{1-2xt+t^2}}=(1-2xt+t^2)\sum_{l=1}^\infty lP_l(x)t^{l-1},\\ &(x-t)\sum_{l=0}^\infty P_l(x)t^l=(1-2xt+t^2)\sum_{l=0}^\infty lP_l(x)t^{l-1},\\ &\sum_{l=0}^\infty\big(xP_l(x)t^l+2xlP_l(x)t^l\big)-\sum_{l=0}^\infty\big(P_l(x)+lP_l(x)\big)t^{l+1}-\sum_{l=0}^\infty lP_l(x)t^{l-1}=0\\ \Rightarrow\ &(2l+1)xP_l(x)-lP_{l-1}(x)-(l+1)P_{l+1}(x)=0 , \end{aligned}
$$

すなわち

> **【漸化式】**
> 
> $$(2l+1)xP_l(x)=(l+1)P_{l+1}(x)+lP_{l-1}(x) ,$$
>
> $P_l(x)$ の漸化式（$P_0(x)=1$，$P_1(x)=x$）は、数値計算にきわめて有用である。
>

$$
\frac1{\sqrt{1-2xt+t^2}}=\sum_{l=0}^\infty P_l(x)t^l ,
$$

$x$ で微分すると

$$
\frac{t}{(1-2xt+t^2)^{3/2}}=\sum_{l=0}^\infty P_l'(x)t^l ,
$$

$$
\begin{aligned} &t\sum_{l=0}^\infty P_l(x)t^l=(1-2xt+t^2)\sum_{l=0}^\infty P_l'(x)t^l\\ \Rightarrow\ &P_l'(x)-2xP_{l-1}'(x)-P_{l-1}(x)+P_{l-2}'(x)=0 \end{aligned}
$$

>
> $$\Rightarrow\ P_l(x)=P_{l+1}'(x)-2xP_l'(x)+P_{l-1}'(x) .$$
>

二つの漸化式から

$$
P_{l+1}'(x)=xP_l'(x)+(l+1)P_l(x),\qquad P_{l-1}'(x)=xP_l'(x)-lP_l(x) .
$$

**例 14** 9.2.2　 $\displaystyle\int_{-1}^1xP_k(x)P_l(x)\,dx$ を求めよ。$(2l+1)xP_l(x)=(l+1)P_{l+1}(x)+lP_{l-1}(x)$ を利用する

$$
\Rightarrow\ \text{与式}=\frac1{2l+1}\Big[(l+1)\int P_{l+1}P_k+l\int P_{l-1}P_k\Big] =\frac1{2l+1}\frac{2(l+1)}{2l+3}\delta_{l+1,k}+\frac{l}{2l+1}\frac{2}{2l-1}\delta_{l-1,k} .
$$

<strong>\# 補足：</strong>Lagrange 展開公式<strong>（Lagrange expansion formula）.</strong> $w(z)$、$\varphi(z)$ が閉曲線 $C$ 上および $C$ 内で解析的で、$z=a$ が $C$ 内の一点であり、$C$ 上の任意の点 $\zeta$ に対してパラメータ $t$ が $|t\varphi(\zeta)|<|\zeta-a|$ を満たすならば、

1.  $z=a+t\varphi(z)$ は $C$ 内にただ一つの根をもつ；

2.  $w(z)$ は $t$ のべき級数に展開できる

$$
w(z)=w(a)+\sum_{n=1}^\infty\frac{t^n}{n!}\frac{d^{n-1}}{da^{n-1}}\big\{w'(a)[\varphi(a)]^n\big\} .
$$

Lagrange 展開は次から導かれる

$$
\frac1{2\pi i}\oint_Cf(z)\frac{\psi'(z)}{\psi(z)}\,dz=\sum n_kf(a_k)-\sum p_jf(b_j)
$$

（$a_k$ は零点、$b_j$ は極）。$\psi(z)=z-a-t\varphi(z)$，$f(z)=1$，$f(z)=w(z)$ とおき、Cauchy の積分公式と高階導関数の公式を用いると

$$
\Rightarrow\ \frac1{\zeta-a-t\varphi(\zeta)}=\sum_{n=0}^\infty\frac{[t\varphi(\zeta)]^n}{(\zeta-a)^{n+1}} .
$$

$\varphi(z)=\dfrac{z^2-1}{2}$，$z=x+t\varphi(z)$ とすると

$$
z=\frac{1-\sqrt{1-2xt+t^2}}{t} .
$$

$w(z)=z$ とおくと、Lagrange 展開式は：

$$
\frac{1-\sqrt{1-2xt+t^2}}{t}=x+\sum_{n=1}^\infty\frac{t^n}{n!}\frac{d^{n-1}}{dx^{n-1}}\Big(\frac{x^2-1}{2}\Big)^n .
$$

## 9.4　Legendre 多項式の応用

**一様電場中の接地導体球.** 電位分布を $u(r,\theta)$ とする。

![図 11](/posts/mathematical-physics-equations-note-2/fig_11.png)

*図中の表記：极轴 = 極軸*

$$
u=\underbrace{u_1}_{\text{一様電場}}+\underbrace{u_2}_{\text{誘導電荷の電場}} .
$$

- 物理：誘導電荷は $r=a$ の球面上にのみ分布する；

- 数学：$u_2$ は Laplace 方程式を満たし、解は境界条件で決まる。

$$
u_1=-E_0z=-E_0r\cos\theta .
$$

$u_2$ は $\Delta u_2=0$ を満たし、境界条件は

$$
u_2|_{\theta=0},\ u_2|_{\theta=\pi}\ \text{有界},\qquad u_2|_{r=a}=E_0a\cos\theta-u_0,\qquad u_2|_{r\to\infty}\to0 .
$$

変数分離 $u_2=R(r)\Theta(\theta)$ により、

$$
\Rightarrow\ \begin{cases}\dfrac1{\sin\theta}\dfrac{d}{d\theta}\Big[\sin\theta\dfrac{d\Theta}{d\theta}\Big]+\lambda\Theta=0,\qquad \Theta(0)\ \text{有界},\ \Theta(\pi)\ \text{有界}\\[10pt] \dfrac{d}{dr}\Big(r^2\dfrac{dR}{dr}\Big)-\lambda R=0\end{cases}
$$

$\Theta$ の固有値は $\lambda_l=l(l+1)$，$l=0,1,2,3,\cdots$，$y_l(x)=P_l(x)$，$\Theta_l(\theta)=P_l(\cos\theta)$ である。

**3. 重ね合わせて一般解を作る.** まず常微分方程式を解く：

$$
\frac{d}{dr}\Big[r^2\frac{dR_l(r)}{dr}\Big]-l(l+1)R_l(r)=0\ \Rightarrow\ r^2R_l''(r)+2rR_l'(r)-l(l+1)R_l(r)=0 ,
$$

Euler 方程式：$\lambda(\lambda-1)+2\lambda-l(l+1)=0$，$(\lambda-l)(\lambda+l+1)=0$。解は

$$
R_l(r)=A_lr^l+B_lr^{-l-1},\qquad\text{ゆえに}\quad u_2(r,\theta)=\sum_{l=0}^\infty\big(A_lr^l+B_lr^{-l-1}\big)P_l(\cos\theta) .
$$

固有関数の直交性を用いて係数を決める：$r\to\infty$ で $u\to0$ より、

$$
u_2(r,\theta)=\sum_{l=0}^\infty B_lr^{-l-1}P_l(\cos\theta) .
$$

境界条件

$$
u(r=a,\theta)=E_0a\cos\theta-u_0=E_0aP_1(\cos\theta)-u_0P_0(\cos\theta) \ \Rightarrow\ u_2(a,\theta)=\sum_{l=0}^\infty B_la^{-l-1}P_l(\cos\theta) ,
$$

$B_0=-u_0a$，$B_1=E_0a^3$，$B_l=0$（$l\geq2$）が得られ、したがって

$$
u_2(r,\theta)=\underbrace{-u_0\frac ar}_{\text{点電荷の場}}+\underbrace{\frac{E_0a^3}{r^2}\cos\theta}_{\text{双極子の場}} .
$$

**球座標での Laplace 方程式**

$$
\frac1{r^2}\frac{\partial}{\partial r}\Big(r^2\frac{\partial u}{\partial r}\Big)+\frac1{r^2\sin\theta}\frac{\partial}{\partial\theta}\Big(\sin\theta\frac{\partial u}{\partial\theta}\Big)+\frac1{r^2\sin^2\theta}\frac{\partial^2u}{\partial\varphi^2}=0 .
$$

$u=S(\theta,\varphi)R(r)$ と変数分離する：

$$
S\frac{d}{dr}\Big(r^2\frac{dR}{dr}\Big)+\Big[\frac1{\sin\theta}\frac{\partial}{\partial\theta}\Big(\sin\theta\frac{\partial S}{\partial\theta}\Big)+\frac1{\sin^2\theta}\frac{\partial^2S}{\partial\varphi^2}\Big]R=0
$$

$$
\Rightarrow\ \begin{cases}\dfrac{d}{dr}\Big(r^2\dfrac{dR}{dr}\Big)+\lambda R(r)=0 & \text{（球領域の動径方程式）}\\[10pt] \dfrac1{\sin\theta}\dfrac{\partial}{\partial\theta}\Big(\sin\theta\dfrac{\partial S}{\partial\theta}\Big)+\dfrac1{\sin^2\theta}\dfrac{\partial^2S}{\partial\varphi^2}-\lambda S=0\end{cases}
$$

**円柱座標での Laplace 方程式**

$$
\frac1r\frac{\partial}{\partial r}\Big(r\frac{\partial u}{\partial r}\Big)+\frac1{r^2}\frac{\partial^2u}{\partial\varphi^2}+\frac{\partial^2u}{\partial z^2}=0 .
$$

$z$ によらない場合：$r\dfrac{\partial}{\partial r}\Big(r\dfrac{\partial u}{\partial r}\Big)+\dfrac{\partial^2u}{\partial\varphi^2}=0$。円柱領域の動径固有値問題は

$$
r\frac{d}{dr}\Big(r\frac{dR}{dr}\Big)+\lambda R(r)=0 .
$$

球座標の動径方程式について：変換 $R(r)=\dfrac{w(r)}{\sqrt r}$ を行うと

$$
\frac{dR}{dr}=\frac{\frac{dw}{dr}\sqrt r-\frac12\frac1{\sqrt r}w}{r} ,
$$

代入して

$$
\begin{aligned} \frac{d}{dr}\Big(r^2\frac{dR}{dr}\Big)&=\frac32\sqrt r\,w'+r^{\frac32}w''-\frac14\frac1{\sqrt r}w-\frac12\sqrt r\,w' =\frac1{\sqrt r}\Big(r^2w''+rw'-\frac14w\Big), \end{aligned}
$$

$$
\frac{d}{dr}\Big(r^2\frac{dR}{dr}\Big)+\lambda R=0\ \Leftrightarrow\ r^2w''+\cdots \ \Leftrightarrow\ r(rw')'+\Big(\lambda-\frac14\Big)w=0 .
$$

したがって、球と円柱の動径問題は本質的に同じである：

球；円柱。

固有値 $\lambda$；$\Longleftrightarrow$；固有値 $\lambda-\frac14$。

固有関数 $R(r)$；固有関数 $\sqrt r\,R(r)$。

### 9.4.2　一様に帯電した円環の電位

![図 12](/posts/mathematical-physics-equations-note-2/fig_12.png)

$u$ は $\varphi$ によらず、$u=u(r,\theta)$。Laplace 方程式

$$
\frac1{r^2}\frac{\partial}{\partial r}\Big(r^2\frac{\partial u}{\partial r}\Big)+\frac1{r^2\sin\theta}\frac{\partial}{\partial\theta}\Big(\sin\theta\frac{\partial u}{\partial\theta}\Big)=0,\qquad (r,\theta)\neq(a,\pi/2),
$$

$$
u|_{\theta=0},\ u|_{\theta=\pi}\ \text{有界};\qquad u|_{r=0}\ \text{有界},\quad u|_{r\to\infty}\to0 .
$$

適切な（well-posed）定解問題ではない：静電位の源が反映されていない。

電荷密度は $C\delta(r-a)\delta(\theta-\pi/2)$ であり、定数 $C$ は全電荷量から決まる：

$$
\iiint C\delta(r-a)\delta(\theta-\pi/2)\,r^2\sin\theta\,dr\,d\theta\,d\varphi=Q ,
$$

$2\pi Ca^2=Q$，$C=\frac{Q}{2\pi a^2}$ を得る。方程式は次のようになる

$$
\frac1{r^2}\frac{\partial}{\partial r}\Big(r^2\frac{\partial u}{\partial r}\Big)+\frac1{r^2\sin\theta}\frac{\partial}{\partial\theta}\Big(\sin\theta\frac{\partial u}{\partial\theta}\Big)=-\frac1{\varepsilon_0}\frac{Q}{2\pi a^2}\delta(r-a)\delta\Big(\theta-\frac\pi2\Big),
$$

$$
u|_{\theta=0},\ u|_{\theta=\pi}\ \text{有界};\qquad u|_{r=0}\ \text{有界},\quad u|_{r\to\infty}\to0 .
$$

一般解は

$$
u(r,\theta)=\begin{cases}\displaystyle\sum_{l=0}^\infty A_lr^lP_l(\cos\theta), & r< a\\[10pt] \displaystyle\sum_{l=0}^\infty B_lr^{-l-1}P_l(\cos\theta), & r>a\end{cases}
$$

$r\neq a$ では方程式が Laplace 方程式であること、周期境界条件、$r=0$ で有界、$r\to\infty$ で $u\to0$ を利用した。

$r=a$ の電荷分布はまだ用いていない：

- $r=a$ で $u$ は連続：$u(r,\theta)\big|_{r=a-}^{r=a+}=0$；

- $r=a$ で動径方向の微分は不連続：

$$
r^2\frac{\partial u}{\partial r}\Big|_{r=a-}^{r=a+}=\int_{a-}^{a+}\frac{\partial}{\partial r}\Big(r^2\frac{\partial u}{\partial r}\Big)dr=-\frac{Q}{2\pi\varepsilon_0}\delta\Big(\theta-\frac\pi2\Big) .
$$

**接続条件を用いて係数を決める.**

$$
u(r,\theta)\Big|_{r=a-}^{r=a+}=0\ \Rightarrow\ \sum A_la^lP_l(\cos\theta)=\sum B_la^{-l-1}P_l(\cos\theta)\ \Rightarrow\ A_la^l=B_la^{-l-1} ;
$$

$$
r^2\frac{\partial u}{\partial r}\Big|_{r=a-}^{r=a+}=-\frac{Q}{2\pi\varepsilon_0}\delta\Big(\theta-\frac\pi2\Big) \ \Rightarrow\ \sum_{l=0}^\infty\big(lA_la^{l+1}+(l+1)B_la^{-l}\big)P_l(\cos\theta)=\frac{Q}{2\pi\varepsilon_0}\delta\Big(\theta-\frac\pi2\Big) .
$$

**$\delta(\theta-\frac\pi2)$ を $P_l(\cos\theta)$ で展開する：**

$$
\delta\Big(\theta-\frac\pi2\Big)=\sum_{l=0}^\infty c_lP_l(\cos\theta),\qquad\text{利用する式：}\ \int_0^\pi P_l(\cos\theta)P_k(\cos\theta)\sin\theta\,d\theta=\frac{2\delta_{lk}}{2l+1},
$$

$$
c_l=\frac{2l+1}{2}\int_0^\pi\delta\Big(\theta-\frac\pi2\Big)P_l(\cos\theta)\sin\theta\,d\theta=\frac{2l+1}{2}P_l(0) .
$$

すなわち

$$
\sum_{l=0}^\infty\big(lA_la^{l+1}+(l+1)B_la^{-l}\big)P_l(\cos\theta)=\sum_{l=0}^\infty\frac{Q}{2\pi\varepsilon_0}\frac{2l+1}{2}P_l(0)P_l(\cos\theta)
$$

$$
\Rightarrow\ \begin{cases}A_l\,l\,a^{l+1}+(l+1)B_la^{-l}=\dfrac{Q}{2\pi\varepsilon_0}\dfrac{2l+1}{2}P_l(0)\\[8pt] A_la^l=B_la^{-l-1}\end{cases} \ \Rightarrow\ A_l\,l\,a^{l+1}+(l+1)A_la^{l+1}=\frac{Q}{4\pi\varepsilon_0}(2l+1)P_l(0)
$$

$$
\Rightarrow\ A_l=\frac{Q}{4\pi\varepsilon_0}a^{-l-1}P_l(0),\qquad B_l=\frac{Q}{4\pi\varepsilon_0}a^lP_l(0) .
$$

したがって

$$
u(r,\theta)=\begin{cases}\displaystyle\frac{Q}{4\pi\varepsilon_0a}\sum_{l=0}^\infty\Big(\frac ra\Big)^lP_l(0)P_l(\cos\theta), & r< a\\[12pt] \displaystyle\frac{Q}{4\pi\varepsilon_0a}\sum_{l=0}^\infty\Big(\frac ar\Big)^{l+1}P_l(0)P_l(\cos\theta), & r>a\end{cases}
$$

さらに、$P_l(0)$ の値を代入できる：

$$
P_l(x)=\sum_{r=0}^{[l/2]}(-1)^r\frac{(2l-2r)!}{2^l\,r!\,(l-r)!\,(l-2r)!}x^{l-2r} ,
$$

$l$ が奇数のとき：$P_l(0)=0$；$l$ が偶数のとき：$P_l(0)=(-1)^{l/2}\dfrac{l!}{2^l(\frac l2)!(\frac l2)!}$。ゆえに

$$
P_{2l}(0)=(-1)^l\frac{(2l)!}{2^{2l}(l!)^2} ,
$$

を得る

$$
u(r,\theta)=\begin{cases}\displaystyle\frac{Q}{4\pi\varepsilon_0a}\sum_{l=0}^\infty(-1)^l\frac{(2l)!}{2^{2l}(l!)^2}\Big(\frac ra\Big)^{2l}P_{2l}(\cos\theta), & r< a\\[12pt] \displaystyle\frac{Q}{4\pi\varepsilon_0a}\sum_{l=0}^\infty(-1)^l\frac{(2l)!}{2^{2l}(l!)^2}\Big(\frac ar\Big)^{2l+1}P_{2l}(\cos\theta), & r>a\end{cases}
$$

以上の解法は一般的な解き方の手順に沿っていない。一般には、非斉次項を斉次問題の固有関数で展開するべきである：斉次方程式とは Laplace 方程式であり、$\theta$ の固有関数 $P_l(\cos\theta)$ で展開する、すなわち

$$
u(r,\theta)=\sum_{l=0}^\infty R_l(r)P_l(\cos\theta),\qquad -\frac1{\varepsilon_0}\frac{Q}{2\pi a^2}\delta(r-a)\delta\Big(\theta-\frac\pi2\Big)=\sum_{l=0}^\infty g_l(r)P_l(\cos\theta) .
$$

を得る

$$
g_l(r)=\frac{2l+1}{2}\int_0^\pi-\frac{Q}{2\pi\varepsilon_0a^2}\delta(r-a)\delta\Big(\theta-\frac\pi2\Big)P_l(\cos\theta)\sin\theta\,d\theta =-\frac{(2l+1)Q}{4\pi\varepsilon_0a^2}P_l(0)\delta(r-a) .
$$

さらに定解条件 $R_l(r)|_{r=0}$ は有界、$R_l(r)|_{r\to\infty}\to0$ を用い、解を方程式に代入すると、次が得られる

$$
\begin{cases} \dfrac{d}{dr}\Big(r^2\dfrac{dR_l}{dr}\Big)-l(l+1)R_l=-\dfrac{(2l+1)Q}{4\pi\varepsilon_0}P_l(0)\delta(r-a)\\[10pt] R_l(r)|_{r=0}\ \text{有界},\quad R_l(r)|_{r\to\infty}\to0 \end{cases}
$$

すると $R_l(r)$ は $0< r< a$ と $r>a$ の二つの領域に分けられる（$\delta$ ポテンシャルの解法に類似）、$\Rightarrow$ その後、直交性を用いて係数を決める。

$\triangle$ この問題には<strong>$\delta$ 関数</strong>があるため、対応する解法では**特別なやり方**を採る $\to$ 領域ごとの斉次方程式 & 接続条件に分ける。

$\triangle$ 重ね合わせの係数は、もっと便利な方法でも求められる：

$$
u(r,\theta)=\begin{cases}\displaystyle\sum_{l=0}^\infty A_lr^lP_l(\cos\theta), & r< a\\[10pt] \displaystyle\sum_{l=0}^\infty B_lr^{-l-1}P_l(\cos\theta), & r>a\end{cases}
$$

特定の $\theta$ 方向の $u$、たとえば $u|_{\theta=0}$（軸線方向）、$u|_{\theta=\pi}$ を直接求める：

$$
u\big|_{\theta=0\text{ または }\pi}=\frac{Q}{4\pi\varepsilon_0\sqrt{a^2+r^2}}=\sum(\cdots)P_l(\cos\theta_0) ,
$$

左辺は既知；$(\cdots)$ は $r$ に依存するべき級数である。$\dfrac{Q}{4\pi\varepsilon_0\sqrt{a^2+r^2}}$ を $r$ について展開すればよい。$P_l(1)=(-1)^lP_l(-1)=1$ であるから、

$$
u(r,\theta)\big|_{\theta=0\text{ または }\pi}=\begin{cases}\displaystyle\frac{Q}{4\pi\varepsilon_0a}\sum_{l=0}^\infty(-1)^l\frac{(2l)!}{2^{2l}(l!)^2}\Big(\frac ra\Big)^{2l}, & r< a\\[12pt] \displaystyle\frac{Q}{4\pi\varepsilon_0a}\sum_{l=0}^\infty(-1)^l\frac{(2l)!}{2^{2l}(l!)^2}\Big(\frac ar\Big)^{2l+1}, & r>a\end{cases}
$$

ここで $(-1)^l\frac{(2l)!}{2^{2l}(l!)^2}$ は $\frac1{\sqrt{a^2+r^2}}$ の展開係数である。

### 9.4.3　接続条件

**Def**（**接続条件**（junction condition））媒質 or 源分布が急変する $\Rightarrow$ 急変点の情報を補う。

$\triangle$ 急変点以外の点では解の形が異なる：接続条件 + 定解条件 $\Rightarrow$ 定解。

源分布の急変 $\Rightarrow$ 係数を決める際に接続条件を用いる。e.g. 上の例の $r^2\frac{\partial u}{\partial r}\big|_{a-}^{a+}$。

**例 15**　 長さが $l_1$、$l_2$ で材質の異なる一様で柔らかい弦をつなぐ。波動方程式は

$$
\frac{\partial^2u}{\partial t^2}-a_1^2\frac{\partial^2u}{\partial x^2}=0,\quad x\in(0,l_1);\qquad \frac{\partial^2u}{\partial t^2}-a_2^2\frac{\partial^2u}{\partial x^2}=0,\quad x\in(l_1,l_1+l_2).
$$

境界条件 & 初期条件の形は変わらない：

$$
u|_{x=0}=u|_{x=l_1+l_2}=0,\qquad u|_{t=0}=\phi(x),\quad \frac{\partial u}{\partial t}\Big|_{t=0}=\psi(x) .
$$

接続条件を補う：接続点の両側で振動と力が一致する、

$$
u\Big|_{l_1^-}^{l_1^+}=0,\qquad \frac{\partial u}{\partial x}\Big|_{l_1^-}^{l_1^+}=0 .
$$

同時に変数分離する：

$$
\begin{cases}X_L''+\lambda_1X_L=0\\ T_L''+\lambda_1a_1^2T_L=0\end{cases}\ x\in(0,l_1);\qquad \begin{cases}X_R''+\lambda_2X_R=0\\ T_R''+\lambda_2a_2^2T_R=0\end{cases}\ x\in(l_1,l_1+l_2).
$$

境界条件も変数分離する：$X_L(0)=X_R(l_1+l_2)=0$。接続条件から

$$
T_L(t)X_L(l_1)=T_R(t)X_R(l_1),\qquad T_L(t)X_L'(l_1)=T_R(t)X_R'(l_1)
$$

$\Downarrow$ $T_L(t)$ と $T_R(t)$ は比例するので、$T_L=T_R$ としてよい：

$$
\begin{cases}T_L(t)=T_R(t)\\ X_L(l_1)=X_R(l_1)\\ X_L'(l_1)=X_R'(l_1)\end{cases}
$$

$T_L(t)=T_R(t)=T(t)$ を代入する

$$
\begin{cases}T_L''+\lambda_1a_1^2T_L=0\\ T_R''+\lambda_2a_2^2T_R=0\end{cases} \quad\text{ゆえに}\quad \lambda_1a_1^2=\lambda_2a_2^2=\omega^2,\qquad T''+\omega^2T=0 .
$$

$\Downarrow$ この関係を固有値問題（接続条件つきの ODE）に代入する：

$$
\begin{aligned} &X_L''+\Big(\frac{\omega}{a_1}\Big)^2X_L=0, && X_R''+\Big(\frac{\omega}{a_2}\Big)^2X_R=0,\\ &X_L(0)=0, && X_R(l_1+l_2)=0,\\ &X_L(l_1)=X_R(l_1), && X_L'(l_1)=X_R'(l_1), \end{aligned}
$$

$$
\Rightarrow\ X_L=A\sin\frac{\omega}{a_1}x,\qquad X_R=B\sin\frac{\omega}{a_2}(l_1+l_2-x)
$$

（方程式 & 境界条件を利用した）。接続条件 $\Rightarrow$

$$
\begin{cases}A\sin\Big(\dfrac{\omega l_1}{a_1}\Big)=B\sin\dfrac{\omega l_2}{a_2}\\[10pt] \dfrac{A}{a_1}\cos\Big(\dfrac{\omega l_1}{a_1}\Big)=-\dfrac{B}{a_2}\cos\Big(\dfrac{\omega l_2}{a_2}\Big)\end{cases} \ \Rightarrow\ a_1\tan\Big(\frac{l_1}{a_1}\omega\Big)+a_2\tan\Big(\frac{l_2}{a_2}\omega\Big)=0 ,
$$

$\omega$ に関する超越方程式であり、$\omega$ の値は離散的である。$\omega_n$ は $a_1\tan(\frac{l_1}{a_1}\omega)$ と $-a_2\tan(\frac{l_2}{a_2}\omega)$ の交点であり、対応して

$$
X_n(x)=\begin{cases}\sin\dfrac{\omega_n}{a_2}l_2\,\sin\dfrac{\omega_n}{a_1}x, & (0,l_1)\\[10pt] \sin\dfrac{\omega_n}{a_1}l_1\,\sin\dfrac{\omega_n}{a_2}(l_1+l_2-x), & (l_1,l_1+l_2)\end{cases}
$$

固有関数は**区分関数**である。区分関数を直交させる $\Rightarrow$ 対応する重み因子（重み関数、固有値の脇に置く）を導入する：

$$
\int_0^{l_1+l_2}X_mX_n\mu(x)\,dx=\int_0^{l_1}X_mX_n\mu_1\,dx+\int_{l_1}^{l_1+l_2}X_mX_n\mu_2\,dx .
$$

$\mu_1=\dfrac1{a_1^2}$，$\mu_2=\dfrac1{a_2^2}$ とおく。

$$
X_L''+\Big(\frac{\omega}{a_1}\Big)^2X_L=0,\qquad X_R''+\Big(\frac{\omega}{a_2}\Big)^2X_R=0
$$

$\Downarrow$ と書き直すと

$$
X''+\omega^2\mu(x)X=0 ,
$$

$\mu_1=\dfrac1{a_1^2}$，$\mu_2=\dfrac1{a_2^2}$ となり、一致する。

$\omega^2$ を固有値とみなせば、一部が $\mu(x)X$ となる：$X''+\omega^2\,\mu(x)X=0$、**一つの解釈**である。

領域ごとに $X$ の固有関数を解く（境界条件は斉次で、変数分離できる） $\Downarrow$ 新しい固有関数を組み立てるときに**重み因子**（重み関数）を導入する。各領域の境界は接続条件だけで、境界条件が完全ではないため、固有関数は重み関数に関して直交する。

$X_n$ と $\mu(x)$ が得られ、完全な**直交性の情報**がそろった $\Rightarrow$ 係数が求められる(?)。

新しい解法、固有関数で展開する：

$$
u(x,t)=\sum_{n=1}^\infty X_n(x)\big(C_n\sin\omega_nt+D_n\cos\omega_nt\big) ,
$$

今の一般解は、方程式・斉次境界条件・斉次接続条件を同時に満たす。

固有値問題が超越方程式を含むので、近似としては主要な周波数をいくつか取ればよい。

## 9.5　Legendre 陪関数

**$\phi$ に関して対称な Laplace 方程式**

$$
\frac1{r^2}\frac{\partial}{\partial r}\Big(r^2\frac{\partial u}{\partial r}\Big)+\frac1{r^2\sin\theta}\frac{\partial}{\partial\theta}\Big(\sin\theta\frac{\partial u}{\partial\theta}\Big)=0
$$

$\Downarrow$ 変数分離 $u=R\Theta$ により、

$$
\frac{\partial_r(r^2\partial_rR)}{R}=-\frac{\frac1{\sin\theta}\partial_\theta(\sin\theta\,\partial_\theta\Theta)}{\Theta}=\lambda \ \Rightarrow\ \begin{cases}\dfrac{\partial}{\partial r}\Big(r^2\dfrac{\partial}{\partial r}R\Big)-\lambda R=0\\[10pt] \dfrac1{\sin\theta}\dfrac{\partial}{\partial\theta}\Big(\sin\theta\dfrac{\partial\Theta}{\partial\theta}\Big)+\lambda\Theta=0\end{cases}
$$

変換 $x=\cos\theta$，$y(x)=\Theta(\theta)$ により Legendre 方程式を得る；固有値 $\lambda_l=l(l+1)$，$l=0,1,2,\cdots$；固有関数 $P_l(\cos\theta)$。

**$\phi$ に関して対称でない Laplace 方程式**

$$
\frac1{r^2}\frac{\partial}{\partial r}\Big(r^2\frac{\partial u}{\partial r}\Big)+\frac1{r^2\sin\theta}\frac{\partial}{\partial\theta}\Big(\sin\theta\frac{\partial u}{\partial\theta}\Big)+\frac1{r^2\sin^2\theta}\frac{\partial^2u}{\partial\phi^2}=0
$$

$\Downarrow$ 変数分離 $u=R(r)S(\theta,\phi)$ により、

$$
\Rightarrow\ \begin{cases}\text{同じ動径方程式：}\ \partial_r(r^2\partial_rR)-\lambda R=0\\[4pt] \dfrac1{\sin\theta}\partial_\theta(\sin\theta\,\partial_\theta S)+\dfrac1{\sin^2\theta}\partial_{\phi\phi}S+\lambda S=0\end{cases}
$$

$\Downarrow$ さらに $S(\theta,\phi)=\Theta(\theta)\Phi(\phi)$ と分離する：

$$
\sin\theta\,\partial_\theta(\sin\theta\,\partial_\theta\Theta)\Phi+\Theta\Phi''+\lambda\sin^2\theta\,\Theta\Phi=0 ,
$$

$\Downarrow$ $S$ で割ると：

$$
\frac{\sin\theta\,\partial_\theta(\sin\theta\,\partial_\theta\Theta)}{\Theta}+\lambda\sin^2\theta=-\frac{\Phi''}{\Phi}=\mu .
$$

$\phi$ に関して対称でない Laplace 方程式は、分離すると

$$
\begin{cases}\dfrac1{\sin\theta}\dfrac{d}{d\theta}\Big(\sin\theta\dfrac{d\Theta}{d\theta}\Big)+\Big(\lambda-\dfrac{\mu}{\sin^2\theta}\Big)\Theta=0\\[10pt] \Phi''=-\mu\Phi\end{cases}
$$

$\Phi$ は easy $\Rightarrow$ 周期境界条件 $\Phi(0)=\Phi(2\pi)$，$\Phi'(0)=\Phi'(2\pi)$ $\Rightarrow$

$$
\mu=m^2,\qquad \Phi_m(\phi)=\begin{cases}\cos m\phi\\ \sin m\phi\end{cases},\quad m=0,1,2,\cdots\qquad\big(\text{または }\Phi_m=e^{im\phi},\ m=0,\pm1,\pm2,\pm3,\cdots\big).
$$

$\Theta$ の方程式に戻して代入すると、$\theta$ の固有値問題が得られる：

$$
\frac1{\sin\theta}\frac{d}{d\theta}\Big(\sin\theta\frac{d\Theta}{d\theta}\Big)+\Big(\lambda-\frac{m^2}{\sin^2\theta}\Big)\Theta=0,\qquad \Theta|_{\theta=0}\ \text{有界},\ \Theta|_{\theta=\pi}\ \text{有界}.
$$

同じく変換 $x=\cos\theta$，$y(x)=\Theta(\theta)$，$\lambda=\nu(\nu+1)$ を用いると、

$$
\frac{d}{dx}\Big[(1-x^2)\frac{dy}{dx}\Big]+\Big[\nu(\nu+1)-\frac{m^2}{1-x^2}\Big]y=0,\qquad y(\pm1)\ \text{有界}.
$$

Legendre 方程式より項が一つ多い：**Legendre 陪方程式**（associated Legendre equation）。

- Solution 1：常微分方程式のべき級数解法；

- Solution 2：Legendre 方程式との関係を探す。

Associated Legendre Eq. の特異点での性質は Legendre Eq. と一致する：$x=\pm1,\infty$ はいずれも確定特異点である。

$$
(1-z^2)w''-2zw'+\Big(\nu(\nu+1)-\frac{m^2}{1-z^2}\Big)w=0 .
$$

$z=\pm1$ の近傍での解は

$$
w=(z-1)^\rho\sum_{n=0}^\infty c_n(z-1)^n\equiv\xi^\rho\sum_{n=0}^\infty c_n\xi^n=\sum_{n=0}^\infty c_n\xi^{n+\rho} ,
$$

方程式は次のようになる

$$
\begin{aligned} &(1-z^2)w''-2zw'+\big[\nu(\nu+1)(1-z^2)-m^2\big]w=0\\ &\big[1-(\xi+1)^2\big]w''-2(\xi+1)\big[1-(\xi+1)^2\big]w'+\big[\nu(\nu+1)\big[1-(\xi+1)^2\big]-m^2\big]w=0\\ &\qquad(-\xi^2-2\xi)\qquad(-2\xi-2)(-\xi^2-2\xi)\qquad\nu(\nu+1)(-\xi^2-2\xi)-m^2\\ &(\xi^2+2\xi)w''+(-2\xi^3-6\xi^2-4\xi)w'+\big[\nu(\nu+1)\xi^2+2\nu(\nu+1)\xi+m^2\big]w=0 \end{aligned}
$$

$\xi^{n+\rho-1}$；$2(n+\rho)(n+\rho-1)$。

$\xi^{n+\rho}$；$(n+\rho)(n+\rho-1)-4(n+\rho)+m^2$。

$\xi^{n+\rho+1}$；$-6(n+\rho)+2\nu(\nu+1)$。

$\xi^{n+\rho+2}$；$-2(n+\rho)+\nu(\nu+1)$。

Legendre 陪方程式の**決定方程式**（indicial equation）

$$
\rho(\rho-1)+\rho-\frac{m^2}{4}=0,\qquad\text{したがって}\quad \rho=\pm m/2 .
$$

> $w(z)=(1-z^2)^{m/2}v(z)$ とおき、因子 $(1-z^2)^{m/2}$ をくくり出す。

$v(z)$ は**超球微分方程式**（hyperspherical differential equation）を満たす：

$$
(1-z^2)v''-2(m+1)zv'+\big[\lambda-m(m+1)\big]v=0 .
$$

数学的帰納法で証明する（$v$ は $m=0$ の解）：

$$
(1-z^2)\big(v^{(k)}\big)''-2(k+1)z\big(v^{(k)}\big)'+\big[\lambda-k(k+1)\big]v^{(k)}=0 ,
$$

すると $m$ 階の Associated Legendre の $v(x)$ の解は、**階数 0 の $v(x)$ の $m$ 階導関数**である。$m=0$ は Legendre 方程式であり、解は $P_\nu(z)$、$Q_\nu(z)$ である。

Associated Legendre の解は

$$
w(z)=c_1w_1(z)+c_2w_2(z),\qquad w_1(z)=(1-z^2)^{m/2}P_\nu^{(m)}(z),\qquad w_2(z)=(1-z^2)^{m/2}Q_\nu^{(m)}(z) .
$$

$w_1$、$w_2$ の $z=\pm1$ 近傍での振る舞いを分析する（一般に $P_\nu$ は無限級数）：

$P_\nu(z)$ は $z=-1$ で対数発散する；$Q_\nu(z)$ は $z=\pm1$ のいずれでも対数発散する。

$P_\nu^{(m)}(z)$ は $z=-1$ で $m$ 位の極；$Q_\nu^{(m)}(z)$ は $z=\pm1$ で $m$ 位の極である。

$w_1(z)$ は $z=-1$ で発散する；$w_2(z)$ は $z=\pm1$ で発散する。

$$
y(1)\ \text{有界}\ \Rightarrow\ c_2=0,\qquad y(-1)\ \text{有界}\ \Rightarrow\ \nu-m=\text{自然数}.
$$

固有値 $\lambda_l=l(l+1)$，$l=m,m+1,m+2,\cdots$；固有関数 $y_l(z)=c_1(1-z^2)^{m/2}P_l^{(m)}(z)$。$c_1=(-1)^m$ と取り、次のように記す

> **【$m$ 階 $l$ 次の Legendre 陪関数】**
> 
> $$y_l(z)=P_l^m(z)=(-1)^m(1-z^2)^{m/2}P_l^{(m)}(z) ,$$
>
> その性質は Legendre 関数から導ける。
>

**(1) Legendre 陪関数の直交性.** 階数が同じで次数が異なる Legendre 陪関数は直交する（同じ方程式）：

$$
\int_{-1}^1P_l^m(x)P_k^m(x)\,dx=0,\qquad k\neq l .
$$

直交性は、これを用いて証明できる。

**積分による証明：** 次は既知である

$$
\int_{-1}^1x^kP_l(x)\,dx=\begin{cases}2^{l+1}\dfrac{(l+2n)!\,(l+n)!}{n!\,(2l+2n+1)!}, & k=l+2n,\ n=0,1,2,\cdots\\[8pt] 0\end{cases}
$$

$k\neq l$ とし、一般性を失わず $k< l$ とすると、

$$
\begin{aligned} \int_{-1}^1P_l^m(x)P_k^m(x)\,dx&=\int_{-1}^1(1-x^2)^m\frac{d^mP_l(x)}{dx^m}\frac{d^mP_k(x)}{dx^m}\,dx\\ &=(1-x^2)^m\frac{d^mP_k(x)}{dx^m}\frac{d^{m-1}P_l(x)}{dx^{m-1}}\Big|_{-1}^1\\ &\quad-\int_{-1}^1\frac{d}{dx}\Big[(1-x^2)^m\frac{d^mP_k(x)}{dx^m}\Big]\frac{d^{m-1}P_l(x)}{dx^{m-1}}\,dx . \end{aligned}
$$

部分積分を一回行うたびに $\Rightarrow$ 負号が一つ現れ；$P_l(x)$ の微分は一回減り；残りの因子の微分は一回増える。$m$ 回部分積分すると

$$
\begin{aligned} \int_{-1}^1P_l^m(x)P_k^m(x)\,dx&=\int_{-1}^1(1-x^2)^m\frac{d^mP_k(x)}{dx^m}\frac{d^mP_l(x)}{dx^m}\,dx\\ &=(-1)^m\int_{-1}^1\frac{d^m}{dx^m}\Big[(1-x^2)^m\frac{d^mP_k(x)}{dx^m}\Big]P_l(x)\,dx , \end{aligned}
$$

$(1-x^2)^m$ は $2m$ 次、$\frac{d^mP_k}{dx^m}$ は $k-m$ 次、$\dfrac{d^m}{dx^m}[\ \cdots\ ]$ は **$k$ 次多項式**であるから、

$$
\int_{-1}^1P_k^mP_l^m\,dx=0 .
$$

さらにノルムの二乗を計算する。次は既知である

$$
\int_{-1}^1x^lP_l(x)=2^{l+1}\frac{l!\,l!}{(2l+1)!},\qquad P_l(x)=\frac1{2^l\,l!}\frac{d^l}{dx^l}(x^2-1)^l ,
$$

$$
\begin{aligned} \int_{-1}^1P_l^m(x)P_l^m(x)\,dx&=\int_{-1}^1\frac{d^m}{dx^m}\Big[(x^2-1)^m\frac{d^mP_l(x)}{dx^m}\Big]P_l(x)\,dx\\ &=\frac1{2^l\,l!}\int_{-1}^1\frac{d^m}{dx^m}\Big[(x^2-1)^m\frac{d^{m+l}(x^2-1)^l}{dx^{m+l}}\Big]P_l(x)\,dx , \end{aligned}
$$

角括弧内の $(x^2-1)^m$ は $2m$ 次、$\frac{d^{m+l}(x^2-1)^l}{dx^{m+l}}$ は $l-m$ 次で、$m$ 階微分すると $l$ 次になる。一方 $x^k$（$k< l$）に対しては $\int_{-1}^1x^kP_l(x)\,dx=0$ であるから、

$$
\int_{-1}^1P_l^m(x)P_l^m(x)\,dx=\frac1{2^l\,l!}\times(\text{係数})\times\int_{-1}^1x^lP_l(x)\,dx ,
$$

係数 $=\dfrac{d^m}{dx^m}\Big[(x^2-1)^m\dfrac{d^{m+l}(x^2-1)^l}{dx^{m+l}}\Big]$ の $x^l$ 項の係数：

$$
\begin{aligned} &\frac{d^m}{dx^m}\Big[\big(x^{2m}+c_1x^{2m-1}+\cdots\big)\Big(\frac{d^{m+l}x^{2l}}{dx^{m+l}}+d_1\frac{d^{m+l}x^{2l-2}}{dx^{m+l}}\Big)\Big] \\ &=\frac{d^m}{dx^m}\Big[\big(x^{2m}\cdot(2l)(2l-1)\cdots(l-m+1)x^{l-m}+\cdots\big)\Big]\\ &=\frac{d^m}{dx^m}\Big[\frac{(2l)!}{(l-m)!}x^{l+m}\Big] =\frac{(2l)!}{(l-m)!}(l+m)\cdots(l+1)x^l=\frac{(2l)!\,(l+m)!}{(l-m)!\,l!}x^l . \end{aligned}
$$

を得る

$$
\int_{-1}^1P_l^m(x)P_l^m(x)\,dx=\frac1{2^l\,l!}\times\Big(\frac{(2l)!\,(l+m)!}{(l-m)!\,l!}\Big)\times2^{l+1}\frac{l!\,l!}{(2l+1)!}=\frac{(l+m)!}{(l-m)!}\frac{2}{2l+1}\delta_{kl} .
$$

> **【Summary：Legendre 陪関数の直交規格化】**
> 
> $$\int_{-1}^1P_k^m(x)P_l^m(x)\,dx=\frac{(l+m)!}{(l-m)!}\frac{2}{2l+1}\delta_{kl},$$
>
> または
> 
> $$\int_0^\pi P_k^m(\cos\theta)P_l^m(\cos\theta)\sin\theta\,d\theta=\frac{(l+m)!}{(l-m)!}\frac{2}{2l+1}\delta_{kl} .$$
>

重み関数は $\sin\theta$ である：方程式から来ている

$$
\frac{d}{d\theta}\Big[\sin\theta\frac{d\Theta}{d\theta}\Big]+\Big(\lambda-\frac{m^2}{\sin^2\theta}\Big)\sin\theta\,\Theta=0 .
$$

Associated Legendre Eq. で $m$ を $-m$ に換えても不変であるから、もう一つ別の解があると想像できる

$$
P_l^{-m}(x)=(-1)^m\frac{(1-x^2)^{-m/2}}{2^l\,l!}\frac{d^{l-m}}{dx^{l-m}}(x^2-1)^l .
$$

この解は独立ではなく、次の関係がある

>
> $$P_l^{-m}(x)=(-1)^m\frac{(l-m)!}{(l+m)!}P_l^m(x)$$
>

この直交規格化関係は $\displaystyle\int_{-1}^1P_l^m(x)P_{l'}^{-m}(x)\,dx=(-1)^m\frac{2}{2l+1}\delta_{ll'}$ である。

$\nu=l$ を固定し、$m$ に関する固有値問題とみなすと、**直交性もあるはずである**：

$$
\int_{-1}^1P_l^mP_l^{m'}\frac{dx}{1-x^2}=\frac1m\frac{(l+m)!}{(l-m)!}\delta_{mm'},\quad m,m'>0;\qquad \int_{-1}^1P_l^mP_l^{-m'}\frac{dx}{1-x^2}=\frac{(-1)^m}{m}\delta_{mm'} ,
$$

ここで $\frac1{1-x^2}$ は重み関数である。

$|m|$ が異なる $\to$ 固有値 $m^2$ が異なるので直交する；$m$ と $-m$ $\to$ 必ずしも直交しない（ただし構成できる。$P_l^m$、$P_l^{-m}$ の線形結合）。

### 9.5.2　球面調和関数

球座標系の Laplace 方程式に戻る：

$$
\begin{cases}\dfrac{d}{dr}\Big(r^2\dfrac{dR}{dr}\Big)-\lambda R=0\\[10pt] \dfrac1{\sin\theta}\dfrac{\partial}{\partial\theta}\Big(\sin\theta\dfrac{\partial S}{\partial\theta}\Big)+\dfrac1{\sin^2\theta}\dfrac{\partial^2S}{\partial\phi^2}+\lambda S=0\end{cases}
$$

これは $S(\theta,\phi)$ という二変数関数の固有値問題である。前節の変数分離から固有関数が得られる

$$
S_{lm}(\theta,\phi)=\begin{cases}P_l^m(\cos\theta)\cos m\phi, & m=0,1,2,\cdots\\ P_l^m(\cos\theta)\sin m\phi, & m=1,2,\cdots\end{cases}\qquad\text{全 }2l+1\text{ 個},
$$

$P_l^m(\cos\theta)e^{im\phi}$，$m=0,\pm1,\cdots,\pm l$ とも書ける。固有値 $\lambda_l=l(l+1)$、各固有値 $\lambda_l$ に $(2l+1)$ 個の固有関数がある。

異なる固有値の固有関数は直交し、対応する $2l+1$ 個の縮退した固有関数どうしも直交する：

$$
\begin{aligned} &\int_0^\pi P_l^m(\cos\theta)P_l^m(\cos\theta)\sin\theta\,d\theta\int_0^{2\pi}\cos m\phi\cos m\phi\,d\phi=\frac{(l+m)!}{(l-m)!}\frac{2\pi}{2l+1}(1+\delta_{m0}),\\ &\int_0^\pi P_l^m(\cos\theta)P_l^m(\cos\theta)\sin\theta\,d\theta\int_0^{2\pi}\sin m\phi\sin m\phi\,d\phi=\frac{(l+m)!}{(l-m)!}\frac{2\pi}{2l+1}. \end{aligned}
$$

**球面調和関数の別の表式**

$$
\lambda_l=l(l+1),\quad l=0,1,2,3,\cdots;\qquad S_{lm}(\theta,\phi)=P_l^{|m|}(\cos\theta)e^{im\phi},\quad m=0,\pm1,\pm2,\cdots,\pm l .
$$

より簡単な直交規格化関係がある

$$
\int_0^{2\pi}\!\!\int_0^\pi S_{lm}^*S_{l'm'}\sin\theta\,d\theta\,d\phi=\frac{(l+|m|)!}{(l-|m|)!}\frac{4\pi}{2l+1}\delta_{ll'}\delta_{mm'} .
$$

これにより**球面調和関数**（spherical harmonics）を定義する：

>
> $$Y_{l0}(\theta)=\sqrt{\frac{2l+1}{4\pi}}P_l(\cos\theta),$$
> 
> $$Y_l^m(\theta,\phi)=\sqrt{\frac{2l+1}{4\pi}\frac{(l-|m|)!}{(l+|m|)!}}P_l^{|m|}(\cos\theta)e^{im\phi}=\sqrt{\frac{2l+1}{4\pi}\frac{(l-m)!}{(l+m)!}}P_l^m(\cos\theta)e^{im\phi} .$$
>

極軸の向きを変えて加法公式（**球面調和関数の加法定理**）を得る：

$$
\begin{aligned} P_l(\cos\gamma)=\sqrt{\frac{4\pi}{2l+1}}Y_{l0}(\gamma)&=\frac{4\pi}{2l+1}\sum_{m=-l}^lY_{lm}^*(\theta,\phi)Y_{lm}(\theta',\phi')\\ &=\frac{4\pi}{2l+1}\sum_{m=-l}^l(-1)^mY_{l,-m}(\theta,\phi)Y_{lm}(\theta',\phi') . \end{aligned}
$$

球座標における二点の方位角 $(\theta,\phi)$ & $(\theta',\phi')$、なす角を $\gamma$ とする：

>
> $$\cos\gamma=\cos\theta\cos\theta'+\sin\theta\sin\theta'\cos(\phi-\phi')$$
>

![図 13](/posts/mathematical-physics-equations-note-2/fig_13.png)

*図中の表記：原极轴 = もとの極軸、新极轴 = 新しい極軸、方位角为 = 方位角は*

極軸の向きを調整し、方位角は $(\gamma,\delta)$ となる。**固有値問題の形は変わらない**（もとは $\Delta u=0$ で、動径 $R$ の方程式も変わらない）：

$$
\frac1{\sin\theta}\frac{\partial}{\partial\theta}\Big(\sin\theta\frac{\partial S}{\partial\theta}\Big)+\frac1{\sin^2\theta}\frac{\partial^2S}{\partial\phi^2}+\lambda S=0 ,
$$

やはり $S|_{\gamma=0}$、$S|_{\gamma=\pi}$ は有界、$S|_{\delta=0}=S|_{\delta=2\pi}$，$S_\delta|_{\delta=0}=S_\delta|_{\delta=2\pi}$ である。解は $Y_{lm}(\gamma,\delta)$ と取れ、そのうち一つの解は $Y_{l0}(\gamma)$ である。

固有関数の完備性より、もとの固有関数（$(\theta,\phi)$）で展開でき、同じ解を別の座標で表すと：

$$
Y_{l0}\big(\gamma(\theta,\phi)\big)=\sum_{m=-l}^lA_mY_{lm}(\theta,\phi) ,
$$

$Y_{l0}$ に $(\gamma,\delta)$ を代入し、さらに $(\theta,\phi)$ を代入する；$m=0$ は $\delta$ によらない。

$$
A_m=(-1)^m\int_0^\pi\!\!\int_0^{2\pi}Y_{l,-m}(\theta,\phi)\,Y_{l0}\big(\gamma(\theta,\phi)\big)\sin\theta\,d\theta\,d\phi .
$$

$Y_{l,-m}(\theta,\phi)$ も固有値問題の解であり、$Y_{lm}(\gamma,\delta)$ で展開できる（すなわち $Y_{l,-m}(\theta(\gamma,\delta),\phi(\gamma,\delta))$）：

$$
Y_{l,-m}\big(\theta(\gamma,\delta),\phi(\gamma,\delta)\big)=\sum_{m'=-l}^lB_{m'}Y_{lm'}(\gamma,\delta) .
$$

極軸を回転しても立体角は変わらないので、

$$
A_m=(-1)^m\sum_{m'=-l}^lB_{m'}\int_0^\pi\!\!\int_0^{2\pi}Y_{lm'}(\gamma,\delta)Y_{l0}(\gamma)\sin\gamma\,d\gamma\,d\delta=(-1)^mB_0 \quad(\text{直交性}).
$$

$\gamma=0$，$\theta=\theta'$，$\phi=\phi'$ の場合を考える：

$$
Y_{l,-m}(\theta',\phi')=\sum_{m'=-l}^lB_{m'}Y_{lm'}(0,\delta) ,
$$

$Y_{lm'}(0,\delta)=0$（$m'\neq0$），$Y_{l0}(0)=\sqrt{\frac{2l+1}{4\pi}}$ を得る。

すると

$$
B_0=\sqrt{\frac{4\pi}{2l+1}}Y_{l,-m}(\theta',\phi')\ \Rightarrow\ A_m=(-1)^mB_0=(-1)^m\sqrt{\frac{4\pi}{2l+1}}Y_{l,-m}(\theta',\phi')
$$

$$
\Rightarrow\ Y_{l0}(\gamma)=\sum_{m=-l}^l(-1)^m\sqrt{\frac{4\pi}{2l+1}}Y_{l,-m}(\theta',\phi')Y_{lm}(\theta,\phi) .
$$

## Chap. 10　円柱関数

## 10.1　Bessel 関数 & Neumann 関数

円柱座標での Helmholtz 方程式の変数分離：

$$
\Delta_{\text{円柱}}u+k^2u=0 ,
$$

$$
\frac1r\frac{\partial}{\partial r}\Big(r\frac{\partial u}{\partial r}\Big)+\frac1{r^2}\frac{\partial^2u}{\partial\theta^2}+\frac{\partial^2u}{\partial z^2}+k^2u=0 .
$$

$u=S(r,\theta)Z(z)$ と分離する：

$$
\begin{aligned} &\Rightarrow\ Z\Big(\frac1r\frac{\partial}{\partial r}\Big(r\frac{\partial S}{\partial r}\Big)+\frac1{r^2}\frac{\partial^2S}{\partial\theta^2}+k^2S\Big)+Z''S=0\\ &\Rightarrow\ \frac{Z''}{Z}=-\frac{\frac1r\frac{\partial}{\partial r}\big(r\frac{\partial S}{\partial r}\big)+\frac1{r^2}\frac{\partial^2S}{\partial\theta^2}+k^2S}{S}=-\lambda \end{aligned}
$$

$$
\begin{cases}Z''+\lambda Z=0,\qquad S=R\Theta\\[4pt] \dfrac1r\dfrac{d}{dr}\Big[r\dfrac{dR(r)}{dr}\Big]\Theta+\dfrac{R}{r^2}\dfrac{d^2\Theta}{d\theta^2}+(k^2-\lambda)R\Theta=0\end{cases}
$$

$$
\begin{aligned} &\Rightarrow\ r\frac{d}{dr}\Big[r\frac{dR}{dr}\Big]\Theta+R\frac{d^2\Theta}{d\theta^2}+r^2(k^2-\lambda)R\Theta=0\\ &\Rightarrow\ \frac{r\frac{d}{dr}\big(r\frac{dR}{dr}\big)+r^2(k^2-\lambda)R}{R}=-\frac{\Theta''}{\Theta}=\mu\\ &\Rightarrow\ \frac1r\frac{d}{dr}\Big(r\frac{dR}{dr}\Big)+\Big(k^2-\lambda-\frac{\mu}{r^2}\Big)R=0 . \end{aligned}
$$

$k^2-\lambda\neq0$ とし、変換 $x=\sqrt{k^2-\lambda}\,r$，$y(x)=R(r)$，$\mu=\nu^2$（周期境界条件）を行うと、$\nu$ 階の Bessel 方程式が得られる

$$
\frac1x\frac{d}{dx}\Big(x\frac{dy}{dx}\Big)+\Big(1-\frac{\nu^2}{x^2}\Big)y(x)=0\qquad\text{または}\qquad x^2\frac{d^2y}{dx^2}+x\frac{dy}{dx}+(x^2-\nu^2)y=0 .
$$

> $\bigstar$ 円柱系での Laplace Eq. なら、$k^2-\lambda$ が $-\lambda$ に変わるだけで、本質は同じであり、次のようになる
> 
> $$x^2\frac{d^2y}{dx^2}+x\frac{dy}{dx}-(x^2+\nu^2)y=0 .$$
>

**Def**（**Bessel 方程式**（Bessel equation））$x^2y''+xy'+(x^2-\nu^2)y=0$、または

$$
\frac1z\frac{d}{dz}\Big(z\frac{dw}{dz}\Big)+\Big(1-\frac{\nu^2}{z^2}\Big)w(z)=0 .
$$

特異点は二つ：$z=0$ は確定、$z=\infty$ は不確定。$z=0$ での指数は $\rho=\pm\nu$： $w=\sum c_nz^{n+\rho}$ とおくと、$zw'=\sum(n+\rho)c_nz^{n+\rho}$，$\frac1z(zw')'=\sum(n+\rho)^2c_nz^{n+\rho-2}$，

$$
\sum\big[(n+\rho)^2-\nu^2\big]c_nz^{n+\rho-2}+\sum c_nz^{n+\rho}=0 ,
$$

$n=0$ のとき $\rho^2-\nu^2=0\Rightarrow\rho=\pm\nu$ を得る。

$\nu\neq$ 整数のとき、Bessel 方程式の二つの独立解は

$$
J_{\pm\nu}(z)=\sum_{k=0}^\infty\frac{(-1)^k}{k!\,\Gamma(k\pm\nu+1)}\Big(\frac z2\Big)^{2k\pm\nu},\qquad J_{\pm n}=\sum_{k=0}^\infty\frac{(-1)^k}{k!\,(k\pm n)!}\Big(\frac z2\Big)^{2k\pm n} .
$$

第一解を $J_\nu(z)$ に取り、第二解を $J_\nu(z)$ と $J_{-\nu}(z)$ の線形結合に取ることもできる

$$
N_\nu(z)=\frac{\cos\nu\pi\,J_\nu(z)-J_{-\nu}(z)}{\sin\nu\pi} .
$$

$\nu$ が整数 $n$ のとき、$J_n$ と $J_{-n}$ は線形従属：$J_n=(-1)^nJ_{-n}$。このとき $N_\nu(z)$ の出番となる。$N_n(z)=\lim\limits_{\nu\to n}N_\nu(z)$ と取り、L’Hôpital の定理により：

$$
\begin{aligned} N_n(z)={}&\frac2\pi J_n(z)\ln\frac z2-\frac1\pi\sum_{k=0}^{n-1}\frac{(n-k-1)!}{k!}\Big(\frac z2\Big)^{2k-n}\\ &-\frac1\pi\sum_{k=0}^\infty\frac{(-1)^k}{k!\,(k+n)!}\big[\psi(n+k+1)+\psi(k+1)\big]\Big(\frac z2\Big)^{2k+n} , \end{aligned}
$$

$n=0$ のときは第二項を除く。

$J_\nu(z)$：**Bessel 関数**（Bessel function）；$N_\nu(z)$：**Neumann 関数**（Neumann function）。多価関数としては、$|\arg z|<\pi$ の範囲でのみ成り立つ。

Bessel 関数の基本的な表式であり、これから Bessel 関数の漸化式などの性質が導かれる；ある種の積分の計算にも使える。

**例 16**　 $\displaystyle\int_0^\infty e^{-ax}J_0(bx)\,dx$，$\mathrm{Re}\,a>0$。

$$
\text{与式}=\int_0^\infty e^{-ax}\sum_{k=0}^\infty\frac{(-1)^k}{(k!)^2}\Big(\frac{bx}2\Big)^{2k}dx
$$

$$
\overset{\text{項別積分}}{=\!=}\ \sum_{k=0}^\infty\frac{(-1)^k}{(k!)^2}\Big(\frac b2\Big)^{2k}\int_0^\infty x^{2k}e^{-ax}dx ,
$$

$$
\int_0^\infty x^{2k}e^{-ax}dx=\frac1{a^{2k+1}}\int_0^\infty x^{2k}e^{-x}dx,
$$

$$
\int_0^\infty x^{2k}e^{-x}dx=-x^{2k}e^{-x}\Big|_0^\infty+2k\int_0^\infty x^{2k-1}e^{-x}dx=\cdots=(2k)! .
$$

を得る

$$
\begin{aligned} \text{与式}&=\sum_{k=0}^\infty\frac{(-1)^k(2k)!}{(k!)^2}\Big(\frac b2\Big)^{2k}\frac1{a^{2k+1}} =\frac1a\sum_{k=0}^\infty\frac1{k!}\Big(-\frac12\Big)\Big(-\frac32\Big)\cdots\Big(-\frac{2k-1}2\Big)\Big(\frac ba\Big)^{2k}\\ &=\frac1a\Big(1+\Big(\frac ba\Big)^2\Big)^{-1/2}=\frac1{\sqrt{a^2+b^2}} . \end{aligned}
$$

解析接続できるので、制限条件は外せる。

### 10.1.2　漸化式（Bessel 関数の級数表示を用いる）

>
> $$\frac{d}{dz}\big(z^\nu J_\nu(z)\big)=z^\nu J_{\nu-1}(z),\qquad \frac{d}{dz}\big(z^{-\nu}J_\nu(z)\big)=-z^{-\nu}J_{\nu+1}(z)$$
>

ついでに：$\bigstar$ **決定方程式**（indicial equation）

$$
\rho(\rho-1)+p_0\rho+q_0=0,\qquad \mathrm{Re}\,\rho_1\geq\mathrm{Re}\,\rho_2 .
$$

**漸化式の証明**

$$
J_\nu(z)=\sum_{k=0}^\infty\frac{(-1)^k}{k!\,\Gamma(k+\nu+1)}\Big(\frac z2\Big)^{2k+\nu} ,
$$

ゆえに

$$
\begin{aligned} \frac{d}{dz}\big(z^\nu J_\nu(z)\big)&=\frac{d}{dz}\sum_{k=0}^\infty\frac{(-1)^k}{k!\,\Gamma(k+\nu+1)}\frac{z^{2k+2\nu}}{2^{2k+\nu}}\\ &=\sum_{k=0}^\infty\frac{(-1)^k}{k!\,\Gamma(k+\nu)}\frac{z^{2k+2\nu-1}}{2^{2k+\nu-1}}=z^\nu J_{\nu-1}(z) . \end{aligned}
$$

同様に $\dfrac{d}{dz}\big(z^{-\nu}J_\nu(z)\big)=-z^{-\nu}J_{\nu+1}(z)$ が示せる。この二つの漸化式を次のように書く

$$
\begin{aligned} &\frac{d}{dz}\big(z^\nu J_\nu(z)\big)=\nu z^{\nu-1}J_\nu(z)+z^\nu J_\nu'(z)=z^\nu J_{\nu-1}(z),\\ &\frac{d}{dz}\big(z^{-\nu}J_\nu(z)\big)=-\nu z^{-\nu-1}J_\nu(z)+z^{-\nu}J_\nu'(z)=-z^{-\nu}J_{\nu+1}(z). \end{aligned}
$$

$J_\nu(z)$ または $J_\nu'(z)$ を消去すると、さらに二つの新しい漸化式が得られる：

>
> $$J_{\nu-1}(z)-J_{\nu+1}(z)=2J_\nu'(z),\qquad J_{\nu-1}(z)+J_{\nu+1}(z)=\frac{2\nu}{z}J_\nu(z)$$
>

任意の整数階の Bessel 関数は、必ず $J_0$、$J_1$ から漸化的に表せる。

$\nu=0$ とおく：$\dfrac{d}{dz}\big(z^{-\nu}J_\nu(z)\big)=J_0'(z)=-J_1(z)$、すなわち $J_0'(z)=-J_1(z)$。

**Neumann 関数について**

$$
N_\nu(z)=\frac{\cos\nu\pi\,J_\nu(z)-J_{-\nu}(z)}{\sin\nu\pi} ,
$$

$$
\begin{aligned} \frac{d}{dz}\big[z^\nu N_\nu(z)\big]&=\frac{\cos\nu\pi}{\sin\nu\pi}\frac{d}{dz}\big[z^\nu J_\nu(z)\big]-\frac1{\sin\nu\pi}\frac{d}{dz}\big[z^\nu J_{-\nu}(z)\big]\\ &=\frac{\cos\nu\pi}{\sin\nu\pi}z^\nu J_{\nu-1}(z)+\frac1{\sin\nu\pi}z^\nu J_{-(\nu-1)}(z) =z^\nu\frac{\cos\nu\pi\,J_{\nu-1}(z)+J_{-(\nu-1)}(z)}{\sin\nu\pi}\\ &=z^\nu\frac{\cos(\nu-1)\pi\,J_{\nu-1}(z)-J_{-(\nu-1)}(z)}{\sin(\nu-1)\pi}=z^\nu N_{\nu-1}(z) . \end{aligned}
$$

同様に $\dfrac{d}{dz}\big[z^{-\nu}N_\nu(z)\big]=-z^{-\nu}N_{\nu+1}(z)$。

>
> $$\frac{d}{dz}\big[z^\nu N_\nu(z)\big]=z^\nu N_{\nu-1}(z),\qquad \frac{d}{dz}\big[z^{-\nu}N_\nu(z)\big]=-z^{-\nu}N_{\nu+1}(z)$$
>

**例 17** 10.1.2

$$
\begin{aligned} \int_0^1(1-x^2)J_0(\mu x)\,x\,dx&=\frac1\mu\int_0^1(1-x^2)\frac{d}{dx}\big[xJ_1(\mu x)\big]dx\\ &=\frac1\mu(1-x^2)xJ_1(\mu x)\Big|_0^1+\frac2\mu\int_0^1x^2J_1(\mu x)\,dx\\ &=\frac2{\mu^2}x^2J_2(\mu x)\Big|_0^1=\frac2{\mu^2}J_2(\mu) . \end{aligned}
$$

漸化式 $J_{\nu-1}(z)+J_{\nu+1}(z)=\frac{2\nu}{z}J_\nu(z)$ $\Rightarrow J_0(z)+J_2(z)=\frac2zJ_1(z)$ $\Rightarrow J_2(\mu)=\frac2\mu J_1(\mu)-J_0(\mu)$、

$$
\Rightarrow\ \text{与式}=\frac4{\mu^3}J_1(\mu)-\frac2{\mu^2}J_0(\mu) .
$$

### 10.1.3　漸近展開

漸近展開には二つの型がある：$z\to0$；$z\to\infty$。

> $z\to0$ のときの Bessel：$\displaystyle J_\nu(z)=\frac1{\Gamma(\nu+1)}\Big(\frac z2\Big)^\nu+O(z^{\nu+2})$；
>
> $z\to\infty$ のときの Bessel：$\displaystyle J_\nu(z)\sim\sqrt{\frac2{\pi z}}\cos\Big(z-\frac{\nu\pi}2-\frac\pi4\Big)$，$|\arg z|<\pi$；
>
> $z\to0$ のときの Neumann：$\displaystyle N_\nu(z)\sim-\frac{\Gamma(\nu)}{\pi}\Big(\frac z2\Big)^{-\nu}$；$\nu=0$ のとき $\displaystyle N_0(x)\sim\frac2\pi\ln\frac x2$。
>
> $\nu$ が整数かどうかによらず、$N_\nu(x)$ は常に $x=0$ で発散する。
>
> $z\to\infty$ のときの Neumann：$\displaystyle N_\nu(z)\sim\sqrt{\frac2{\pi z}}\sin\Big(z-\frac{\nu\pi}2-\frac\pi4\Big)$。

## 10.2　整数階 Bessel 関数の性質

Bessel 方程式

$$
\frac1x\frac{d}{dx}\Big[x\frac{dy}{dx}\Big]+\Big(1-\frac{\nu^2}{x^2}\Big)y(x)=0 ,
$$

$\nu^2\equiv\mu$ は通常、次の固有値問題で決まる：

$$
\Phi''+\mu\Phi=0,\qquad \Phi(0)=\Phi(2\pi),\quad \Phi'(0)=\Phi'(2\pi)\qquad\Rightarrow\ \mu=m^2,\quad m=0,1,2,\cdots\ \Rightarrow\ \text{整数階}.
$$

### 10.2.1　Bessel 母関数

>
> $$\exp\Big[\frac z2\Big(t-\frac1t\Big)\Big]=\sum_{n=-\infty}^{+\infty}J_n(z)t^n,\qquad 0<|t|<\infty$$
>

$t=ie^{i\theta}$ とおく：

$$
\begin{aligned} \Rightarrow\ \exp\Big[\frac z2\big(ie^{i\theta}+ie^{-i\theta}\big)\Big]&=\exp\big[iz\cos\theta\big]=\sum_{n=-\infty}^{+\infty}J_n(z)\,i^ne^{in\theta}\\ &=J_0(z)+2\sum_{n=1}^\infty i^nJ_n(z)\cos n\theta , \end{aligned}
$$

これは $e^{iz\cos\theta}$ の余弦展開である。ここで次を用いた

$$
\begin{aligned} J_{-n}&=\sum_{k=0}^\infty\frac{(-1)^k}{k!}\frac1{\Gamma(-n+k+1)}\Big(\frac z2\Big)^{2k-n} \overset{k\leq n-1\text{ のとき }\Gamma\text{ は発散}}{=\!=\!=}\sum_{k=n}^\infty\frac{(-1)^k}{k!}\frac1{(k-n)!}\Big(\frac z2\Big)^{2k-n}\\ &=\sum_{k=0}^\infty\frac{(-1)^{k+n}}{(k+n)!}\frac1{k!}\Big(\frac z2\Big)^{2k+n}=(-1)^nJ_n , \end{aligned}
$$

すなわち $J_{-m}=(-1)^mJ_m$。

さらに $z=kr$ とおく：

$$
e^{ikr\cos\theta}=J_0(kr)+2\sum_{n=1}^\infty i^nJ_n(kr)\cos n\theta ,
$$

平面波の円柱波による展開：左辺は平面波、右辺は円柱波である。位相因子は $e^{-i\omega t}$ と取る。

- 平面波の等位相面：$kr\cos\theta-\omega t=\text{Const}$（平面）。

- 円柱波：$J_n(kr)$ が円柱波を表す。$J_n(kr)\sim\sqrt{\frac2{\pi kr}}\cos\big(kr-\frac{n\pi}2-\frac\pi4\big)$（$J_n$ の $kr\to\infty$ での漸近展開）であり、等位相面は：$kr-\frac{n\pi}2-\frac\pi4\mp\omega t=\text{Const}$（円柱面）。

### 10.2.2　Bessel 関数の積分表示

母関数で $t=e^{i\theta}$ とおく：

$$
\begin{aligned} &\exp\Big[\frac z2\Big(t-\frac1t\Big)\Big]=\sum_{n=-\infty}^{+\infty}J_n(z)t^n,\qquad 0<|t|<\infty\\ \Rightarrow\ &\exp\Big[\frac z2\big(e^{i\theta}-e^{-i\theta}\big)\Big]=\sum_{n=-\infty}^{+\infty}J_n(z)e^{in\theta} \ \Rightarrow\ e^{iz\sin\theta}=\sum_{-\infty}^{+\infty}J_n(z)e^{in\theta} , \end{aligned}
$$

これは $e^{iz\sin\theta}$ の Fourier 展開の形である。係数は直交性を用いて得られる：

$$
J_n(z)=\frac1{2\pi}\int_{-\pi}^\pi e^{iz\sin\theta}\big(e^{in\theta}\big)^*d\theta =\frac1{2\pi}\int_{-\pi}^\pi\big[\cos(z\sin\theta-n\theta)+i\sin(z\sin\theta-n\theta)\big]d\theta ,
$$

虚部は奇関数なので、積分は 0 である。したがって

>
> $$J_n(z)=\frac1{2\pi}\int_{-\pi}^\pi\cos(z\sin\theta-n\theta)\,d\theta$$
>

**例 18**　 もう一度見直す（Bessel 級数に代入するよりよい）：

$$
\begin{aligned} \int_0^\infty e^{-ax}J_0(bx)\,dx&=\frac1{2\pi}\int_0^\infty e^{-ax}dx\int_{-\pi}^\pi\cos(bx\sin\theta)\,d\theta\\ &=\frac1{2\pi}\int_{-\pi}^\pi d\theta\int_0^\infty e^{-ax}\frac{e^{ibx\sin\theta}+e^{-ibx\sin\theta}}2dx\\ &=\frac1{4\pi}\int_{-\pi}^\pi d\theta\Big(\frac1{a-ib\sin\theta}+\frac1{a+ib\sin\theta}\Big)\\ &=\frac1{2\pi}\int_{-\pi}^\pi d\theta\,\frac{a}{a^2+b^2\sin^2\theta}\quad(\searrow\ \text{留数}\cdots) \end{aligned}
$$

または

$$
=\frac1{2\pi}\mathrm{Re}\Big[\int_{-\pi}^\pi\frac{d\theta}{a-ib\sin\theta}\Big] =\frac1{2\pi i}\oint_{|z|=1}\frac{2\,dz}{-bz^2+2az+b}=\frac1{-bz+a}\Big|_{z=(a-\sqrt{a^2+b^2})/b}=\frac1{\sqrt{a^2+b^2}} .
$$

**円孔の Fraunhofer 回折**

振幅 $A\propto\displaystyle\int_{\Sigma'}e^{-i\vec k\cdot\vec r'}d\Sigma'$（円孔面）、円孔は $x$-$y$ 平面にある。

![図 14](/posts/mathematical-physics-equations-note-2/fig_14.png)

*図中の表記：圆孔面 = 円孔面*

ゆえに

$$
\vec k=\frac{2\pi}\lambda(\sin\theta\cos\psi,\sin\theta\sin\psi,\cos\theta),\qquad \vec r'=(\rho\cos\varphi,\rho\sin\varphi,0) \ \Rightarrow\ \vec k\cdot\vec r'=\frac{2\pi\rho\sin\theta}{\lambda}\cos(\psi-\varphi) ,
$$

ゆえに

$$
A\propto\int_0^a\!\!\int_0^{2\pi}e^{-ik\rho\sin\theta\cos(\varphi-\psi)}\rho\,d\rho\,d\varphi \qquad(\text{半径 }a\text{ の円孔}).
$$

Bessel 関数の積分表示 $J_n(z)=\dfrac1{2\pi}\displaystyle\int_0^{2\pi}e^{i(z\sin\theta-n\theta)}d\theta$ により、

$$
\int_0^{2\pi}e^{-ik\rho\sin\theta\cos(\varphi-\psi)}d\varphi=2\pi J_0(k\rho\sin\theta) ,
$$

$A\propto\displaystyle\int_0^aJ_0(k\rho\sin\theta)\rho\,d\rho$ を得る。さらに漸化式 $\frac{d}{dz}\big(zJ_1(z)\big)=zJ_0(z)$ より、

$$
\begin{aligned} \text{与式}&=\frac1{k^2\sin^2\theta}\int_0^{ka\sin\theta}J_0(z)\,z\,dz=\frac1{k^2\sin^2\theta}\,zJ_1(z)\Big|_0^{ka\sin\theta} =\frac{aJ_1(ka\sin\theta)}{k\sin\theta} , \end{aligned}
$$

$$
A\propto\frac{J_1(x)}{x},\qquad x=ka\sin\theta .
$$

光強度

$$
I\propto\Big[\frac{J_1(x)}{x}\Big]^2 ,
$$

零次の明斑（Airy 斑）は $J_1(x)$ の最初の零点 $\mu_1^{(1)}=1.220\pi$ に対応する

$$
\Rightarrow\ \sin\theta_0\approx1.220\frac\lambda D,\qquad D\equiv2a\ \text{（直径）}.
$$

**加法定理**

$$
\exp\Big[\frac z2\Big(t-\frac1t\Big)\Big]=\sum_{k=-\infty}^{\infty}J_k(z)t^k ,
$$

$z=x+y$ とおくと、

$$
\text{LHS}=\exp\Big[\frac x2\Big(t-\frac1t\Big)\Big]\exp\Big[\frac y2\Big(t-\frac1t\Big)\Big]=\sum_{k=-\infty}^{+\infty}\sum_{l=-\infty}^{+\infty}J_k(x)J_l(y)t^{k+l} ,
$$

>
> $$J_n(x+y)=\sum_{k=-\infty}^{+\infty}J_k(x)J_{n-k}(y)$$
>

## 10.3　円柱関数

### 10.3.1　定義

次を満たす

$$
\frac{d}{dz}\big[z^\nu C_\nu(z)\big]=z^\nu C_{\nu-1}(z),\qquad \frac{d}{dz}\big[z^{-\nu}C_\nu(z)\big]=-z^{-\nu}C_{\nu+1}(z) ,
$$

$C_\nu$ が**円柱関数**（cylinder function）である。

- Bessel $J_\nu(z)$ $\longrightarrow$ 第一種；

- Neumann $N_\nu(z)$ $\longrightarrow$ 第二種。

Bessel 方程式

$$
\frac1x\frac{d}{dx}\Big(x\frac{dy}{dx}\Big)+\Big(1-\frac{\nu^2}{x^2}\Big)y=0 ,
$$

漸化式 $\Rightarrow$

$$
J_{\nu-1}(z)-J_{\nu+1}(z)=2J_\nu'(z),\qquad J_{\nu-1}(z)+J_{\nu+1}(z)=\frac{2\nu}{z}J_\nu(z) .
$$

$$
\begin{aligned} zC_\nu'(z)&=\frac z2\big(J_{\nu-1}(z)-J_{\nu+1}(z)\big),\\ \frac1z\big(zC_\nu'\big)'&=\frac1{2z}\big(J_{\nu-1}+zJ_{\nu-1}'-zJ_{\nu+1}'-J_{\nu+1}\big) =\frac12\Big(\frac{J_{\nu-1}}z-\frac{J_{\nu+1}}z+J_{\nu-1}'-J_{\nu+1}'\Big)\\ &=\frac12\Big(\frac1{2(\nu-1)}(J_{\nu-2}+J_\nu)-\frac1{2(\nu+1)}(J_\nu+J_{\nu+2}) +\frac12(J_{\nu-2}-J_\nu)-\frac12(J_\nu-J_{\nu+2})\Big), \end{aligned}
$$

$$
\Big(1-\frac{\nu^2}{x^2}\Big)J_\nu=J_\nu-\frac\nu x\frac{\nu J_\nu}{x}=\cdots
$$

### 10.3.2　Hankel 関数

$J_\nu$ と $N_\nu$ の $x\to\infty$ での漸近展開：

$$
J_\nu\sim\sqrt{\frac2{\pi z}}\cos\Big(z-\frac{\nu\pi}2-\frac\pi4\Big),\qquad N_\nu\sim\sqrt{\frac2{\pi z}}\sin\Big(z-\frac{\nu\pi}2-\frac\pi4\Big) ,
$$

円柱波を表し、発散波も収束波も含む。問題で明確に区別したい場合は、線形結合を作る：

$$
\begin{aligned} H_\nu^{(1)}(z)&\equiv J_\nu(z)+iN_\nu(z)\sim\sqrt{\frac2{\pi z}}\exp\Big(i\Big(z-\frac{\nu\pi}2-\frac\pi4\Big)\Big),\\ H_\nu^{(2)}(z)&\equiv J_\nu(z)-iN_\nu(z)\sim\sqrt{\frac2{\pi z}}\exp\Big(-i\Big(z-\frac{\nu\pi}2-\frac\pi4\Big)\Big). \end{aligned}
$$

さらに時間因子 $e^{-i\omega t}$ を合わせると、$H_\nu^{(1)}$ は発散波、$H_\nu^{(2)}$ は収束波になる。

\# 逆に $J_\nu\sim H_\nu^{(1)}+H_\nu^{(2)}$，$N_\nu\sim H_\nu^{(1)}-H_\nu^{(2)}$ であり、両者の重ね合わせである。

$H_\nu^{(1)}$：第一種 **Hankel 関数**（Hankel function）、$H_\nu^{(2)}$：第二種 Hankel 関数、あわせて**第三種円柱関数**と呼ぶ。

## 10.4　円柱関数の応用

### 10.4.1　Bessel 方程式の固有値問題

**例 19**　 周囲を固定した円形薄膜の固有振動数の問題。

**Analysis.** 初期条件はなく、固有振動数を求める $\to$ 変位が回転不変であるとは結論できない（初期条件は回転対称でないかもしれない）。

極座標をとると、波動方程式は

$$
u_{tt}-c^2\Big(\frac1r\partial_r(r\partial_ru)+\frac1{r^2}u_{\phi\phi}\Big)=0,\qquad u|_{r=0}\ \text{有界},\quad u|_{r=a}=0,\quad\text{周期境界条件}.
$$

どの $\omega$ で $u(r,\phi,t)=v(r,\phi)e^{i\omega t}$ が成り立つか？ 代入すると

$$
\Delta_2v+k^2v=0,\qquad k\equiv\omega/c\qquad(\text{Helmholtz Eq.})
$$

変数分離 $v=R\Phi$：

$$
\Rightarrow\ \begin{cases}\dfrac1r\dfrac{d}{dr}\Big(r\dfrac{dR}{dr}\Big)+\Big(k^2-\dfrac{\mu}{r^2}\Big)R=0\\[8pt] R(0)\ \text{有界},\quad R(a)=0\end{cases} \qquad \begin{cases}\Phi''+\mu\Phi=0\\ \Phi(0)=\Phi(2\pi)\\ \Phi'(0)=\Phi'(2\pi)\end{cases}
$$

$$
\Downarrow\qquad \mu=m^2,\quad \Phi_m=\begin{cases}\cos m\phi\\ \sin m\phi\end{cases};
$$

$$
\frac1r\frac{d}{dr}\Big(r\frac{dR}{dr}\Big)+\Big(k^2-\frac{m^2}{r^2}\Big)R=0,\quad R(0)<\infty,\ R(a)=0\quad(\text{Bessel 方程式}).
$$

$R$ の境界条件 $\Rightarrow$ 取れる $k$ は特定の値に限られる。解いてみる：

\(1\) $k=0$ のとき Euler Eq. になり、$R(r)=\begin{cases}A+B\ln r\\ Ar^m+Br^{-m}\end{cases}$， $R(0)<\infty$ & $R(a)=0\Rightarrow R(r)=0$、**除外する**。

\(2\) $k\neq0$ のとき、方程式の一般解は $R(r)=CJ_m(kr)+DN_m(kr)$。 $R(0)<\infty\Rightarrow D=0$（$N_m$ は 0 で発散する）；$R(a)=0\Rightarrow J_m(ka)=0$。

$$
\text{固有値}\quad k_{mi}^2=\Big(\frac{\mu_i^{(m)}}a\Big)^2,\quad i=1,2,3,\cdots;\qquad \text{固有関数}\quad R_{mi}(r)=J_m(k_{mi}r) ,
$$

$i$ は $J_m$ の $i$ 番目の零点を表す。次を得る

$$
\omega_{mi}=\frac{\mu_i^{(m)}}{a}c ,
$$

$\mu_i^{(m)}$ は $m$ 階 Bessel 関数 $J_m(x)$ の $i$ 番目の正の零点である。

**Discussion**

Q. $m$ 階 Bessel $J_m(x)$ の零点はすべて実数か？ $J_m$ の負の零点は取らないのか？

- $\nu>-1$ または整数のとき、$J_\nu(x)$ は無限個の零点をもつ；

- すべて実数である；

- 実軸上に対称に分布する。

**固有値は必ず 0 より大きい実数**であることが証明できる。

*証明.* Bessel 方程式

$$
\frac1r\frac{d}{dr}\Big(r\frac{dR}{dr}\Big)+\Big(k^2-\frac{m^2}{r^2}\Big)R=0 ,
$$

$\Downarrow$ $rR^*$ を掛けて積分 $\int\cdots dr$ する：

$$
\int_0^aR^*\frac{d}{dr}\Big(r\frac{dR}{dr}\Big)dr+k^2\int_0^aR^*R\,r\,dr-m^2\int_0^aRR^*\frac{dr}{r}=0 ,
$$

$\Downarrow$ 部分積分

$$
k^2\int_0^aR^*R\,r\,dr=m^2\int_0^aR^*R\frac{dr}{r}+\int_0^a\frac{dR}{dr}\frac{dR^*}{dr}\,r\,dr>0 ,
$$

ここで $R^*R=|R|^2$，$\frac{dR}{dr}\frac{dR^*}{dr}=\big|\frac{dR}{dr}\big|^2$。Q.E.D. $\square$

**Bessel 関数の直交関係**

$J_m(k_{mi}r)$ は次を満たす

$$
\frac1r\frac{d}{dr}\Big(r\frac{dJ_m(k_{mi}r)}{dr}\Big)+\Big(k_{mi}^2-\frac{m^2}{r^2}\Big)J_m(k_{mi}r)=0,\qquad J_m(0)<\infty,\quad J_m(k_{mi}a)=0 ;
$$

別の関数 $J_m(kr)$ は次を満たす

$$
\frac1r\frac{d}{dr}\Big(r\frac{dJ_m(kr)}{dr}\Big)+\Big(k^2-\frac{m^2}{r^2}\Big)J_m(kr)=0,\qquad J_m(0)<\infty .
$$

それぞれ $rJ_m(kr)$、$rJ_m(k_{mi}r)$ を掛ける：

$$
\begin{aligned} &J_m(kr)\frac{d}{dr}\Big(r\frac{dJ_m(k_{mi}r)}{dr}\Big)+J_m(kr)\Big(k_{mi}^2-\frac{m^2}{r^2}\Big)J_m(k_{mi}r)\,r=0,\\ &J_m(k_{mi}r)\frac{d}{dr}\Big(r\frac{dJ_m(kr)}{dr}\Big)+J_m(k_{mi}r)\Big(k^2-\frac{m^2}{r^2}\Big)J_m(kr)\,r=0, \end{aligned}
$$

$\Downarrow$ 辺々引く

$$
(k_{mi}^2-k^2)\int_0^aJ_m(k_{mi}r)J_m(kr)\,r\,dr=r\Big(J_m(k_{mi}r)\frac{dJ_m(kr)}{dr}-J_m(kr)\frac{dJ_m(k_{mi}r)}{dr}\Big)\Big|_0^{r=a} .
$$

境界条件 $J_m(0)$ は有界、$J_m(k_{mi}a)=0$、また $\dfrac{dJ_m(k_{mi}r)}{dr}=k_{mi}J_m'(k_{mi}r)$ より、

$$
(k_{mi}^2-k^2)\int_0^aJ_m(kr)J_m(k_{mi}r)\,r\,dr=-k_{mi}a\,J_m(ka)J_m'(k_{mi}a) .
$$

特別な場合：$k=k_{mj}$，$i\neq j$ のとき

$$
(k_{mi}^2-k_{mj}^2)\big\langle J_m(kr)\big|J_m(k_{mi}r)\big\rangle=-k_{mi}a\,\underbrace{J_m(k_{mj}a)}_{=0}J_m'(k_{mi}a) ,
$$

したがって $\displaystyle\int_0^aJ_m(k_{mi}r)J_m(k_{mj}r)\,r\,dr=0$，$k_{mi}\neq k_{mj}$。

場合 2：$k=k_{mi}$

$$
\begin{aligned} \int_0^aJ_m^2(k_{mi}r)\,r\,dr&=-\lim_{k\to k_{mi}}\frac{k_{mi}a}{k_{mi}^2-k^2}J_m(ka)J_m'(k_{mi}a) \overset{\text{L'H\^opital}}{=\!=\!=}-\lim_{k\to k_{mi}}\frac{k_{mi}a^2}{-2k}J_m'(ka)J_m'(k_{mi}a)\\ &=\frac{a^2}2\big[J_m'(k_{mi}a)\big]^2=\frac{a^2}2\big[J_m'(\mu_i^{(m)})\big]^2 . \end{aligned}
$$

**Discussion** 上の結果は境界条件に依存する。第二種・第三種境界条件は別に計算する。

$$
\alpha R'(a)+\beta R(a)=0:\qquad \text{第一種：}\alpha=0;\quad \text{第二種：}\beta=0;\quad \text{第三種：}\alpha\neq0,\ \beta\neq0 .
$$

![図 15](/posts/mathematical-physics-equations-note-2/fig_15.png)

*図中の表記：类：边缘可沿杆自由滑动 = 第二種：縁が棒に沿って自由に滑る、类：边缘带弹性回复力 = 第三種：縁に弾性復元力がはたらく*

第二種境界条件（円環の縁が自由）に対して、規格化係数

$$
\int_0^aJ_m^2(k_{mi}r)\,r\,dr=\Big(1-\frac{m^2}{(\mu_i^{(m)})^2}\Big)\frac{a^2J_m^2(\mu_i^{(m)})}2 .
$$

第三種境界条件（縁に弾性復元力がある）に対して、規格化係数

$$
\frac{a^2}2\Big(J_m'^2(\mu_i^{(m)})+\Big(1-\frac{m^2}{(\mu_i^{(m)})^2}\Big)J_m^2(\mu_i^{(m)})\Big) .
$$

Q：次の積分式を考える

$$
\int_0^x\frac{J_m(x)J_n(x)}{x}dx=\frac{x}{m^2-n^2}\big(J_m'(x)J_n(x)-J_n'(x)J_m(x)\big) .
$$

**Bessel 方程式**

$$
\frac1x\frac{d}{dx}\Big[x\frac{dy}{dx}\Big]+\Big[1-\frac{\nu^2}{x^2}\Big]y(x)=0 ,
$$

解は確定特異点 $x=0$ で $\rho=\pm\nu$。$\nu\neq$ 整数のとき

$$
J_{\pm\nu}(z)=\sum_{k=0}^\infty\frac{(-1)^k}{k!\,\Gamma(k\pm\nu+1)}\Big(\frac z2\Big)^{2k\pm\nu} ;
$$

整数のときは $J_{\pm\nu}$ が線形従属である。そこで第一解を Bessel 関数 $J_\nu$ とし、もう一つの解を $N_\nu=\dfrac{\cos\nu\pi\,J_\nu-J_{-\nu}}{\sin\nu\pi}$ とすればよい。

漸化式

$$
\frac{d}{dz}\big[z^\nu J_\nu(z)\big]=z^\nu J_{\nu-1}(z),\qquad \frac{d}{dz}\big[z^{-\nu}J_\nu(z)\big]=-z^{-\nu}J_{\nu+1}(z) ,
$$

さらに

$$
J_{\nu-1}-J_{\nu+1}=2J_\nu'(z),\qquad J_{\nu-1}+J_{\nu+1}=\frac{2\nu}zJ_\nu(z) .
$$

Neumann 関数についても、性質は同じである：

$$
\frac{d}{dz}\big[z^\nu N_\nu(z)\big]=z^\nu N_{\nu-1}(z),\qquad \frac{d}{dz}\big[z^{-\nu}N_\nu(z)\big]=-z^{-\nu}N_{\nu+1}(z) .
$$

さらに、以上の性質をもつ関数を**円柱関数**と呼ぶ。

**Bessel 関数の漸近展開**

$$
\begin{aligned} &J_\nu(z)\sim\frac1{\Gamma(\nu+1)}\Big(\frac z2\Big)^\nu+O(z^{\nu+2}) && (z\to0)\\ &J_\nu(z)\sim\sqrt{\frac2{\pi z}}\cos\Big(z-\frac{\nu\pi}2-\frac\pi4\Big) && (z\to\infty)\\ &N_\nu(z)\sim-\frac{\Gamma(\nu)}\pi\Big(\frac z2\Big)^{-\nu},\qquad N_0(x)\sim\frac2\pi\ln\frac x2 && (z\to0)\\ &N_\nu(z)\sim\sqrt{\frac2{\pi z}}\sin\Big(z-\frac{\nu\pi}2-\frac\pi4\Big) && (z\to\infty) \end{aligned}
$$

$\nu$ が整数かどうかによらず、$N_\nu(x)$ は $x=0$ で必ず発散する。$z\to\infty$ の二つの式は円柱波の性質をもつ！

Hankel 関数を定義する：

$$
\begin{aligned} H_\nu^{(1)}(z)&\equiv J_\nu+iN_\nu\sim\sqrt{\frac2{\pi z}}\exp\Big[i\Big(z-\frac{\nu\pi}2-\frac\pi4\Big)\Big] &&(\text{発散波})\\ H_\nu^{(2)}(z)&\equiv J_\nu-iN_\nu\sim\sqrt{\frac2{\pi z}}\exp\Big[-i\Big(z-\frac{\nu\pi}2-\frac\pi4\Big)\Big] &&(\text{収束波}) \end{aligned}
$$

整数階 Bessel 関数は、円柱座標の Helmholtz 方程式 $\Delta u+k^2u=0$ の $R$ 方向の固有方程式の固有関数であり、$\phi$ 方向は周期境界条件を満たす：

$$
\frac1x\frac{d}{dx}\Big[x\frac{dy}{dx}\Big]+\Big[1-\frac{\nu^2}{x^2}\Big]y(x)=0,\qquad \nu^2\equiv\mu ,
$$

そして $\mu$ は $\Phi$ の固有方程式 $\Phi''+\mu\Phi=0$，$\Phi(0)=\Phi(2\pi)$，$\Phi'(0)=\Phi'(2\pi)$ で決まり、$\mu=m^2$，$m=0,1,2,\cdots$ となる。

**10.2.1　整数階 Bessel 母関数**

$$
\exp\Big(\frac z2\Big(t-\frac1t\Big)\Big)=\sum_{n=-\infty}^{+\infty}J_n(z)t^n .
$$

$t=ie^{i\theta}$ とおくと、

$$
\exp(iz\cos\theta)=J_0(z)+2\sum_{n=1}^{+\infty}i^nJ_n(z)\cos(n\theta) ,
$$

$\exp(iz\cos\theta)$ の余弦展開である。さらに $z=kr$ とおく：

$$
\exp(ikr\cos\theta)=J_0(kr)+2\sum_{n=1}^{+\infty}i^nJ_n(kr)\cos(n\theta) ,
$$

平面波の円柱波による展開。

**Bessel 関数の積分表示**

$t=e^{i\theta}$ とおく：

$$
\exp(iz\sin\theta)=\sum_{n=-\infty}^{+\infty}J_n(z)e^{in\theta}\qquad(\text{Fourier 展開}),
$$

$$
\text{係数}\quad J_n(z)=\frac1{2\pi}\int_{-\pi}^\pi e^{iz\sin\theta}e^{-in\theta}d\theta =\frac1{2\pi}\int_{-\pi}^\pi\big[\underbrace{\cos(z\sin\theta-n\theta)}_{\text{偶関数}}+i\underbrace{\sin(z\sin\theta-n\theta)}_{\text{奇関数}}\big]d\theta ,
$$

$$
J_n(z)=\frac1\pi\int_0^\pi\cos(z\sin\theta-n\theta)\,d\theta .
$$

$$
\int_0^x\frac{J_m(x)J_n(x)}{x}dx=\frac{x}{m^2-n^2}\big[J_m'(x)J_n(x)-J_n'(x)J_m(x)\big] .
$$

$f(r)$ が $[0,a]$ で連続で、極大・極小が有限個しかなければ、固有関数 $J_m(k_ir)$ で展開できる：

$$
f(r)=\sum_{i=1}^\infty b_iJ_m(k_ir) ,
$$

$J_m(k_ir)$ は固有値問題

$$
\begin{cases}\dfrac1r\dfrac{d}{dr}\Big(r\dfrac{dR}{dr}\Big)+\Big(k^2-\dfrac{m^2}{r^2}\Big)R=0\\[8pt] R(0)\ \text{有界},\quad \alpha R'(a)+\beta R(a)=0\end{cases}
$$

の解であり、

$$
b_i=\frac{\int_0^af(r)J_m(k_ir)\,r\,dr}{\int_0^aJ_m^2(k_ir)\,r\,dr} .
$$

直交関係

$$
\begin{aligned} &\int_0^aJ_m(k_{mi}r)J_m(k_{mj}r)\,r\,dr=0,\qquad k_{mi}\neq k_{mj},\\ &\int_0^aJ_m^2(k_{mi}r)\,r\,dr=-\lim_{k\to k_{mi}}\frac{k_{mi}a}{k_{mi}^2-k^2}J_m(ka)J_m'(k_{mi}a)=\frac{a^2}2\big(J_m'(k_{mi}a)\big)^2 . \end{aligned}
$$

**例 20**　 $[0,1]$ 上の関数 $1-x^2$ を $J_0(\mu_ix)$ で展開せよ。$\mu_i$ は $J_0(x)$ の正の零点である。

$$
1-x^2=\sum_{i=1}^\infty c_iJ_0(\mu_ix)\ \Rightarrow\ c_i=\frac2{J_1^2(\mu_i)}\int_0^1(1-x^2)J_0(\mu_ix)\,x\,dx ,
$$

すると

$$
1-x^2=8\sum_{i=1}^\infty\frac1{\mu_i^3J_1(\mu_i)}J_0(\mu_ix) .
$$

微分すると $\Rightarrow$

$$
x=4\sum_{i=1}^\infty\frac1{\mu_i^2}\frac{J_1(\mu_ix)}{J_1(\mu_i)}\ \Rightarrow\ \sum_{i=1}^\infty\frac1{\mu_i^2}=\frac14 .
$$

## 参考文献

1.  吴崇试.《数学物理方法》（第二版）. 北京：北京大学出版社，2003.
