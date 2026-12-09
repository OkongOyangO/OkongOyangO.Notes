---
title: "😷解析力学ノート｜仮想仕事の原理とラグランジュ方程式、ラグランジュ力学と変分法、中心力場と微小振動"
date: 2021-03-14T10:34:25+08:00
draft: false
math: true
tags: ["Analytical Mechanics", "Classical Mechanics", "Handwritten Notes"]
categories: ["Physics Notes"]
---

## Part.1 仮想仕事の原理とラグランジュ方程式

解析力学は今学期あまり出来の良くない科目だが、前半は何とか形になったので、ノートを公開しておく。

<!--more-->

冬休みに帰省して怠けすぎた QAQ

**手書き原稿（PDF）：**[analmech_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/analmech/analmech_handwritten.pdf)

**LaTeX 組版版（PDF）：**[analmech_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/analmech/analmech_latex.pdf)

> 原文は知乎（中国語）に掲載：<https://zhuanlan.zhihu.com/p/356966297>

---

*20200620*

## 1.3　運動の記述：拘束と一般化座標

ニュートンの運動法則により：

$$
\left.\begin{aligned}&\text{位置ベクトル } \vec r\\ &\text{速度 } \dot{\vec r}\end{aligned}\right\}\ \Rightarrow\ \text{以後の任意の運動はすべて定まる}
$$

$\Rightarrow$ 任意の運動に対して、$\vec r$、$\dot{\vec r}$ は**独立な変数**とみなせる。

**球座標の基底**

$$
\begin{aligned} \hat r&=\sin\theta\cos\varphi\,\hat x+\sin\theta\sin\varphi\,\hat y+\cos\theta\,\hat z\\ \hat\theta&=\Big(\frac{\partial \hat r}{\partial \theta}\Big)=\cos\theta\cos\varphi\,\hat x+\cos\theta\sin\varphi\,\hat y-\sin\theta\,\hat z\\ \hat\varphi&=\frac{1}{\sin\theta}\Big(\frac{\partial \hat r}{\partial \varphi}\Big)=-\sin\varphi\,\hat x+\cos\varphi\,\hat y \end{aligned}
$$

このとき、基底は位置とともに変化する：

![図 1](/posts/analytical-mechanics-note/fig_1.png)

$$
\begin{aligned} \dot{\hat r}&=\dot\theta\,\hat\theta+\sin\theta\,\dot\varphi\,\hat\varphi\\ \dot{\hat\theta}&=-\dot\theta\,\hat r+\cos\theta\,\dot\varphi\,\hat\varphi\\ \dot{\hat\varphi}&=-\sin\theta\,\dot\varphi\,\hat r-\cos\theta\,\dot\varphi\,\hat\theta \end{aligned}
$$

これより次が得られる

$$
\begin{aligned} \vec r&=r\hat r\\ \dot{\vec r}&=\dot r\,\hat r+r\dot\theta\,\hat\theta+r\sin\theta\,\dot\varphi\,\hat\varphi\\ \ddot{\vec r}&=(\ddot r-r\dot\theta^2-r\sin^2\theta\,\dot\varphi^2)\,\hat r\\ &\quad+(2\dot r\dot\theta+r\ddot\theta-r\sin\theta\cos\theta\,\dot\varphi^2)\,\hat\theta\\ &\quad+(2\dot r\dot\varphi\sin\theta+2r\dot\theta\dot\varphi\cos\theta+r\ddot\varphi\sin\theta)\,\hat\varphi \end{aligned}
$$

> **【Def 1.3.1（拘束）】**
>
> 系の位形や速度に対してあらかじめ課される幾何学的 or 運動学的な制限を**拘束**（constraint）という。しばしば**拘束方程式**（equation of constraint）として表される
> 
> $$\Phi_k(\vec r_1,\dots,\vec r_N,\dot{\vec r}_1,\dots,\dot{\vec r}_N,t)=0 .$$
>

> **【Def 1.3.2（ホロノーム拘束）】**
>
> 拘束方程式が速度を含まない形 $\Phi(\vec r,t)=0$ に書けるとき**ホロノーム拘束**（holonomic constraint）といい、そうでなければ**非ホロノーム拘束**（nonholonomic constraint）という。

例：単振り子：$x^2+y^2+z^2=l^2$、ホロノーム。

例：平面上の車輪：

$$
\frac{\dot x}{\cos\theta}-\frac{\dot y}{\sin\theta}=0,\qquad \dot x^2+\dot y^2=R^2\dot\varphi^2 .
$$

![図 2](/posts/analytical-mechanics-note/fig_2.png)

例：$x\dot x+y\dot y+z\dot z=0$：積分することでホロノーム拘束にできる（つまりこれもホロノームであり、非ホロノームの場合もある）。

非ホロノーム拘束が積分不可能 $\Leftrightarrow$ **座標どうしの間**の有限な方程式で拘束方程式と同値なものが見つからない。

例：$\dot x^2+\dot y^2+\dot z^2=1$：位形空間内に曲面 $\Phi(x,y,z)=0$ で、拘束方程式を満たすすべての軌道がその曲面内に収まるようなものは見つからない。

**Q：速度を含む拘束がホロノームかどうかをどう判定するか？**

線形拘束：

$$
A(x,y,t)\dot x+B(x,y,t)\dot y+C(x,y,t)=0
$$

$$
\Rightarrow\quad A(x,y,t)\,dx+B\,dy+C\,dt=0\qquad\text{（微分形式）}
$$

積分可能ならば、上式は全微分である

$$
\underset{\text{1-微分形式}}{\omega}=A(x,y,t)\,dx+B(x,y,t)\,dy+C(x,y,t)\,dt
$$

> **【Thm 1.3.1（$\omega=0$ が積分可能であるための必要十分条件）】**
> 
> $$\omega\wedge d\omega=0$$
>

**\# 「$d$」外微分**

$$
\begin{aligned} &df(x,y,t)=\frac{\partial f}{\partial x} dx+\frac{\partial f}{\partial y} dy+\frac{\partial f}{\partial t} dt\\ &d(g\,df)=dg\wedge df,\qquad dd=0\\ &d(\omega_1\wedge\omega_2)=d\omega_1\wedge\omega_2+(-1)^r\omega_1\wedge d\omega_2\qquad(\omega_1\ \text{は } r\text{-形式}) \end{aligned}
$$

$n$ 次元空間の $p$-形式

$$
\omega=\sum_{1\le i_1<\cdots< i_p\le n}a_{i_1\cdots i_p}\,dx^{i_1}\wedge\cdots\wedge dx^{i_p}
$$

外積と外微分を用いれば、1-形式を任意の $n$-形式へ容易に拡張できる。$n$ 個の独立変数からなる系では、高々 $n$ 次の外形式までである。

1-形式 $\omega=A(x,y,t)\,dx+B(x,y,t)\,dy+C(x,y,t)\,dt$ に対して、

![図 41](/posts/analytical-mechanics-note/fig_41.png)

命題の必要十分条件：

$$
A\Big(\frac{\partial C}{\partial y}-\frac{\partial B}{\partial t}\Big)+B\Big(\frac{\partial A}{\partial t}-\frac{\partial C}{\partial x}\Big)+C\Big(\frac{\partial B}{\partial x}-\frac{\partial A}{\partial y}\Big)=0
$$

特に、$\frac{\partial C}{\partial y}=\frac{\partial B}{\partial t}$、$\frac{\partial A}{\partial t}=\frac{\partial C}{\partial x}$、$\frac{\partial A}{\partial y}=\frac{\partial B}{\partial x}$ ならば、拘束も積分可能である。

1-形式 $\omega$ の可積分条件は任意の自由度 $f$ の場合に拡張できる。力学系に **1-形式の拘束**が同時に複数存在するときは：

$$
\Omega\wedge d\omega_i=0,\quad i=1,2,\dots,n;\qquad \Omega=\omega_1\wedge\omega_2\wedge\omega_3\wedge\cdots\wedge\omega_n\neq0 .
$$

例：粗い水平面上を転がる球は非ホロノーム拘束を受ける。拘束：

$$
\begin{aligned} &\dot x+a(\dot\varphi\sin\theta\cos\psi-\dot\theta\sin\psi)=0\\ &\dot y+a(\dot\varphi\sin\theta\sin\psi+\dot\theta\cos\psi)=0 \end{aligned}
$$

$$
\begin{aligned} \omega_1&=1\,dx+0\,dy+a\sin\theta\cos\psi\,d\varphi-a\sin\psi\,d\theta+0\,d\psi\\ \omega_2&=0\,dx+1\,dy+a\sin\theta\sin\psi\,d\varphi+a\cos\psi\,d\theta+0\,d\psi\\ d\omega_1&=a\cos\theta\cos\psi\,d\theta\wedge d\varphi-a\sin\theta\sin\psi\,d\psi\wedge d\varphi-a\cos\psi\,d\psi\wedge d\theta\\ d\omega_2&=a\cos\theta\sin\psi\,d\theta\wedge d\varphi+a\sin\theta\cos\psi\,d\psi\wedge d\varphi-a\sin\psi\,d\psi\wedge d\theta \end{aligned}
$$

![図 42](/posts/analytical-mechanics-note/fig_42.png)

ホロノーム拘束 $\longrightarrow$ 独立な座標の数が減る。

$$
\text{分類}\ \begin{cases}\text{定常 / 非定常}\\[2pt] \text{不可解 / 可解}\end{cases}
$$

**一般化座標**（generalized coordinates） $q_i$、**一般化速度**（generalized velocities） $\dot q_i$。

> **【Thm（古典的ラグランジュ関係）】**
>
> $1\le i\le N$、$1\le j\le f$：
> 
> $$\frac{\partial \dot{\vec r}_i}{\partial \dot q_j}=\frac{\partial \vec r_i}{\partial q_j},\qquad \frac{d}{dt}\Big(\frac{\partial \vec r_i}{\partial q_j}\Big)=\frac{\partial \dot{\vec r}_i}{\partial q_j}$$
>

加速度 $\sim$ 一般化加速度、一般化速度：

$$
\vec a_i=\ddot{\vec r}_i=\sum_{j=1}^f\frac{\partial \vec r_i}{\partial q_j}\ddot q_j+\sum_{j=1}^f\sum_{k=1}^f\frac{\partial^2\vec r_i}{\partial q_j\partial q_k}\dot q_j\dot q_k+2\sum_{j=1}^f\frac{\partial^2\vec r_i}{\partial q_j\partial t}\dot q_j+\frac{\partial^2\vec r_i}{\partial t^2}
$$

> **【Thm（古典的ニールセン関係）】**
>
> $1\le i\le N$、$1\le j\le f$：
> 
> $$\frac{\partial \ddot{\vec r}_i}{\partial \ddot q_j}=\frac{\partial \vec r_i}{\partial q_j},\qquad \frac{\partial \ddot{\vec r}_i}{\partial \dot q_j}=2\frac{\partial \dot{\vec r}_i}{\partial q_j}$$
>

一般化座標の選び方は複数あり、自由度 $f$ の力学系の 2 組の座標 $q$、$q'$ について $\Big|\frac{\partial q}{\partial q'}\Big|\neq0$ である。

一般化座標間の変換 $q=q(q',t)$、$q'=q'(q,t)$。

**ラグランジュ関係とニールセン関係**

$$
\frac{\partial \dot q_i}{\partial \dot q'_j}=\frac{\partial q_i}{\partial q'_j},\qquad \frac{d}{dt}\Big(\frac{\partial q_i}{\partial q'_j}\Big)=\frac{\partial \dot q_i}{\partial q'_j},\qquad \frac{\partial \ddot q_i}{\partial \ddot q'_j}=\frac{\partial q_i}{\partial q'_j},\qquad \frac{\partial \ddot q_i}{\partial \dot q'_j}=2\frac{\partial \dot q_i}{\partial q'_j}
$$

## 1.4　仮想変位

$N$ 個の質点、時間 $dt$、実変位 $d\vec r_i$（$i=1,2,\dots,N$）は**運動方程式**と**拘束方程式**を満たす。

たとえば $n$ 個のホロノーム拘束 $\Phi_k(\vec r,t)=0$、$k=1,2,\dots,n$ を受ける系では、実変位は必ず次を満たす

$$
\sum_{i=1}^N\frac{\partial \Phi_k}{\partial \vec r_i}\cdot d\vec r_i+\frac{\partial \Phi_k}{\partial t}dt=0,\qquad k=1,2,\dots,n .
$$

実変位 $\propto$ 時間間隔：$d\vec r_i=\dot{\vec r}_i\,dt$。

> **【Def（仮想変位）】**
>
> 与えられた時刻 $t$ における拘束が許すすべての仮想的な無限小変位を**仮想変位**（virtual displacement）という。

![図 3](/posts/analytical-mechanics-note/fig_3.png)

*図中の表記：虚位移 = 仮想変位、实位移 = 実変位*

位置ベクトルの仮想変位は、一般化座標の仮想変位でも表せる。仮想変位は、可能な変位のすべてと一致するとは限らない。

> **【Def（変分）】**
>
> 関数 $\varphi(x)$ の**変分**（variation）：ある条件（ここでは或る時刻 $t$ の拘束）のもとでの**関数形の無限小のずれ** $\delta\varphi$、すなわち関数形の変化。例：$\varphi$ から $\varphi_1$ に変えるとき、$\delta\varphi=\varphi_1-\varphi$。

変分と微分は互いに独立 $\Leftarrow$ 独立変数 $x$ の変化によるものではない：

$$
\delta\Big(\frac{d\varphi}{dx}\Big)=\frac{d}{dx}(\delta\varphi),\qquad \delta d=d\delta .
$$

**全変化**を考えることもある：

$$
\Delta\varphi=\delta\varphi+d\varphi=\delta\varphi+\frac{d\varphi}{dx}\Delta x
$$

仮想変位とは質点の位置ベクトル（一般化座標）の変分（ここでは或る時刻 $t$ の拘束）のことであり、**等時変分**ともいう。

質点の位置ベクトルの全変化：$\Delta\vec r_i=\delta\vec r_i+\dot{\vec r}_i\,dt$；一般化座標の全変化：$\Delta q_i=\delta q_i+\dot q_i\,\Delta t$。

ホロノーム拘束 $\Phi_i(\vec r,t)=0$（$i=1,2,3,\dots,n$）が仮想変位に課す条件は、**仮想変位**に関する線形連立方程式として現れる

$$
\sum_{j=1}^N\frac{\partial \Phi_i}{\partial \vec r_j}\cdot\delta\vec r_j=0\qquad(i=1,2,\dots,n)
$$

一般化座標の数 $=3N-n$ なので、一般化座標はホロノーム拘束を自動的に満たす。

次の形の**線形非ホロノーム拘束**を考える

$$
\sum_{k=1}^fB_{jk}(q,t)\,\dot q_k+B_{j0}(q,t)=0\qquad(j=1,2,\dots,n)
$$

拘束を微分形式にすると

$$
\sum_{k=1}^fB_{jk}(q,t)\,dq_k+B_{j0}(q,t)\,dt=0
$$

仮想変位の定義から、線形非ホロノーム拘束が仮想変位に課す制限が得られる

$$
\sum_{k=1}^fB_{jk}(q,t)\,\delta q_k=0
$$

> **【Thm（Hertz–Hölder）】**
>
> 変分 $\delta q_k$ が満たす条件は、微分形の拘束方程式から $dt$ の項を除き、$\delta q_k$ を $dq_k$ の代わりに用いることで得られる。ホロノーム拘束と線形非ホロノーム拘束のどちらにも適用できる。

## 1.5　仮想仕事と仮想仕事の原理

$\vec F$：質点に働く力；$\vec F\cdot d\vec r$：微小仕事；$\vec F\cdot\delta\vec r$：**仮想仕事**（virtual work）。

拘束によって導入される力 $\Rightarrow$ **拘束力**（force of constraint）。

> **【Def（理想拘束）】**
>
> 拘束力がする仮想仕事の総和がゼロである：
> 
> $$\sum_{i=1}^N\vec R_i\cdot\delta\vec r_i=0 ,$$
>
> $\vec R_i$：第 $i$ 質点に働く拘束力。
>

例：なめらかな曲面・曲線；質点と剛体の**軽い棒**との連結；理想的な蝶番で連結された剛体；なめらかな面で接する 2 つの剛体 $\longrightarrow$ 理想ホロノーム拘束。

例：完全に粗い面に接する剛体；氷上を摩擦なく滑るスケートの刃（横滑りは許されない）。

非理想拘束 $\longrightarrow$ $\vec f$ を能動力とみなす。

$N$ 質点系が次の形の理想拘束を受けるとする：

$$
\underbrace{\sum_{i=1}^{N}\vec B_{ji}(\vec r,\dot{\vec r},t)\cdot\delta\vec r_i=0}_{\text{拘束方程式}}\qquad(j=1,2,\dots,n)
$$

拘束力は次を満たす

$$
\sum_{i=1}^{N}\vec R_i\cdot\delta\vec r_i=0\qquad\text{}\leftarrow\text{ 拘束が理想的であることによる}
$$

この式は、個々の拘束がすべて理想拘束であることを要求するよりも緩い条件である。仮想変位は $n$ 個の互いに独立な線形方程式で制限されるので、自由度は $3N-n$ である。

拘束方程式 $\to$ 仮想変位の独立性に対する制限を取り除くために：**ラグランジュの未定乗数法**。

$$
\sum_{i}\Big(\vec R_i-\sum_{j=1}^n\lambda_j\vec B_{ji}\Big)\cdot\delta\vec r_i=0
$$

余分に $n$ 個の独立な乗数を導入する $\Rightarrow$ $3N$ 個の仮想変位成分の間の従属性を消去できる。$\delta\vec r_i$ は任意に変化できるので、

$$
\vec R_i=\sum_{j=1}^n\lambda_j\vec B_{ji} ,
$$

これが拘束力と拘束方程式の関係である。

$\vec F_i$：第 $i$ 質点に働く能動力。平衡状態で静止しているならば：$\vec F_i+\vec R_i=0$

$$
\Rightarrow\quad(\vec F_i+\vec R_i)\cdot\delta\vec r_i=0\quad\overset{\text{理想拘束}}{\Longrightarrow}\quad\sum_{i}\vec F_i\cdot\delta\vec r_i=0
$$

> **【Thm（仮想仕事の原理）Principle of virtual work】**
>
> 理想拘束のもとでの平衡状態の必要条件：
> 
> $$\sum_i\vec F_i\cdot\delta\vec r_i=0\qquad(\delta\vec r_i\ \text{は}\ j=1,2,\dots,n\ \text{の拘束条件下での仮想変位})$$
>
> 能動力は、拘束条件が許す任意の仮想変位に対して全仮想仕事がゼロである。拘束が**ホロノーム**かつ**定常**ならば、この条件は十分条件でもある。
>

*証明.* （十分性）背理法による。$i$ 番目の質点に働く力が釣り合っていないとする：$\vec F_i+\vec R_i\neq0$。時間 $dt$ 後に質点が $d\vec r_i$ だけ変位し、質点は初め静止していたので $\Rightarrow(\vec F_i+\vec R_i)\cdot d\vec r_i>0$。同様にして質点が複数あれば $\Rightarrow\sum_i(\vec F_i+\vec R_i)\cdot d\vec r_i>0$。

**拘束がホロノームかつ定常ならば、実変位 $\subset$ 仮想変位**であるから、$\exists$ 特定の仮想変位 $\delta\vec r_i$ で $\sum_i(\vec F_i+\vec R_i)\cdot\delta\vec r_i>0$ となるものがある。 理想拘束 $\Rightarrow\sum_i\vec R_i\cdot\delta\vec r_i=0$ $\Rightarrow\sum_i\vec F_i\cdot\delta\vec r_i>0$ となり、条件 $\sum\vec F_i\cdot\delta\vec r_i=0$ と矛盾する。ゆえに $\sum\vec F_i\cdot\delta\vec r_i=0\Rightarrow$ 力の釣り合い状態。 $\square$

実は：拘束がホロノームかつ定常 $\not\Leftrightarrow$ 実変位 $\subset$ 仮想変位。

一般化座標での表現（自由度 $f$）：

$$
Q_k=\sum_i\vec F_i\cdot\frac{\partial \vec r_i}{\partial q_k},\qquad \text{となり}\quad \sum_{k=1}^fQ_k\,\delta q_k=0 .
$$

理想ホロノーム拘束のみを受けるならば $\delta q_k$ は互いに独立である：

$$
\sum_{k=1}^fQ_k\,\delta q_k=0\ \Leftrightarrow\ Q_k=0\quad\forall\,k=1,2,\dots,f
$$

## 1.6　例題

**例 1.**　平衡位置を求める。

![図 4](/posts/analytical-mechanics-note/fig_4.png)

2 次元；拘束：3 $\to$ 自由度 1。一般化座標：$\theta$、$\sin\varphi=\dfrac{l}{2r}$。能動力：$\vec G_1$、$\vec G_2$、$\sum\vec F_i\cdot\delta\vec r_i=0$ を用いる。$y$ 方向を考える：

$$
y_1=r\cos(\theta-\varphi),\quad y_2=r\cos(\theta+\varphi);\qquad \delta y_1=-r\sin(\theta-\varphi)\,\delta\theta,\quad \delta y_2=-r\sin(\theta+\varphi)\,\delta\theta
$$

$$
\begin{aligned} \sum_i\vec F_i\cdot\delta\vec r_i&=m_1g\,\delta y_1+m_2g\,\delta y_2=-gr\big(m_1\sin(\theta-\varphi)+m_2\sin(\theta+\varphi)\big)\delta\theta=0\\ \Rightarrow\ \tan\theta&=\frac{m_1-m_2}{m_1+m_2}\tan\varphi \end{aligned}
$$

Q：拘束力はどう求めるか？拘束力を能動力とみなし、**対応する仮想変位**を導入する必要がある。

例：質点が軽い棒から受ける支持力：質点が棒に沿って仮想変位 $\delta l$ をする（棒が $\delta l$ 変化し、$\theta$ が $\delta\theta$ 変化する。両者は独立）。

$$
\begin{aligned} &\text{ } \sin\varphi=l/2r\ \text{より}\quad \delta\varphi=\frac{\delta l}{2r\cos\varphi}\\ &y_1=r\cos(\theta+\varphi)\ \text{より}\quad \delta y_1=-r\sin(\theta+\varphi)(\delta\theta+\delta\varphi)\\ &\text{同様に}\quad \delta y_2=r\sin(\varphi-\theta)(\delta\theta-\delta\varphi) \end{aligned}
$$

他の拘束は理想的 $\Rightarrow$

$$
\begin{aligned} \delta W&=m_1g\,\delta y_1+m_2g\,\delta y_2+T\,\delta l\\ &=-gr\big[m_1\sin(\theta+\varphi)-m_2\sin(\varphi-\theta)\big]\delta\theta\\ &\quad-\Big\{\frac{gr}{\sqrt{4r^2-l^2}}\big[m_1\sin(\theta+\varphi)+m_2\sin(\varphi-\theta)\big]-T\Big\}\delta l=0 \end{aligned}
$$

$\delta\theta$、$\delta l$ は独立 $\Rightarrow$

$$
T=\frac{gr}{\sqrt{4r^2-l^2}}\big[m_1\sin(\theta+\varphi)+m_2\sin(\varphi-\theta)\big]=\frac{m_1m_2gl}{\sqrt{(m_1^2+m_2^2)r^2+(2r^2-l^2)m_1m_2}}
$$

支持力 $N$ を求めるときは、$r_1$ の変動が $\theta$、$\varphi$ を変えるので、拘束方程式を書き直し、極座標に改める：

$$
x_1=r_1\sin\theta_1,\quad y_1=r_1\cos\theta_1;\qquad x_2=r_2\sin\theta_2,\quad y_2=r_2\cos\theta_2
$$

拘束方程式：

$$
(x_1-x_2)^2+(y_1-y_2)^2=l^2\qquad\text{または}\qquad r_1^2+r_2^2-2r_1r_2\cos(\theta_2-\theta_1)=l^2
$$

仮想変位は次の関係を満たす：

$$
\begin{aligned} &\delta y_1=\cos\theta_1\,\delta r_1-r_1\sin\theta_1\,\delta\theta_1,\qquad \delta y_2=\cos\theta_2\,\delta r_2-r_2\sin\theta_2\,\delta\theta_2\\ &[r_1-r_2\cos(\theta_2-\theta_1)]\,\delta r_1+[r_2-r_1\cos(\theta_2-\theta_1)]\,\delta r_2+r_1r_2\sin(\theta_2-\theta_1)(\delta\theta_2-\delta\theta_1)=0 \end{aligned}
$$

$$
\begin{aligned} \delta W={}&m_1g\,\delta y_1+m_2g\,\delta y_2-N_1\,\delta r_1-N_2\,\delta r_2\qquad\text{4 個の仮想変位のうち独立なのは 3 個のみ}\\ ={}&(m_1g\cos\theta_1-N_1)\,\delta r_1+(m_2g\cos\theta_2-N_2)\,\delta r_2-m_1gr_1\sin\theta_1\,\delta\theta_1-m_2gr_2\sin\theta_2\,\delta\theta_2\\ &+\lambda\Big([r_1-r_2\cos(\theta_2-\theta_1)]\,\delta r_1+[r_2-r_1\cos(\theta_2-\theta_1)]\,\delta r_2+r_1r_2\sin(\theta_2-\theta_1)(\delta\theta_2-\delta\theta_1)\Big) \end{aligned}
$$

ラグランジュの乗数 $\lambda$ を導入する（$r_1=r_2=r$ とする）：

$$
\begin{aligned} &-\big[m_1gr\sin\theta_1+\lambda r^2\sin(\theta_2-\theta_1)\big]\delta\theta_1-\big[m_2gr\sin\theta_2-\lambda r^2\sin(\theta_2-\theta_1)\big]\delta\theta_2\\ &+\big\{m_1g\cos\theta_1-N_1+\lambda r[1-\cos(\theta_2-\theta_1)]\big\}\delta r_1+\big\{m_2g\cos\theta_2-N_2+\lambda r[1-\cos(\theta_2-\theta_1)]\big\}\delta r_2=0 \end{aligned}
$$

4 個の仮想変位は独立に変化できるとみなせるので、対応する係数はすべて 0

$$
\Rightarrow\ \begin{cases} \cos(\theta_2-\theta_1)=\cos2\varphi=1-\dfrac{l^2}{2r^2}\\ m_1g\sin\theta_1=-\lambda r\sin(\theta_2-\theta_1)\\ m_2g\sin\theta_2=\lambda r\sin(\theta_2-\theta_1)\\ N_1=m_1g\cos\theta_1+\lambda r[1-\cos(\theta_2-\theta_1)]\\ N_2=m_2g\cos\theta_2+\lambda r[1-\cos(\theta_2-\theta_1)] \end{cases}
$$

$$
\Rightarrow\ \sin\theta_1=-\frac{\mu}{m_1},\qquad \sin\theta_2=\frac{\mu}{m_2}
$$

$$
\begin{aligned} \Rightarrow\ \sin(\theta_2-\theta_1)&=\frac{\mu}{m_2}\sqrt{1-\Big(\frac{\mu}{m_1}\Big)^2}+\frac{\mu}{m_1}\sqrt{1-\Big(\frac{\mu}{m_2}\Big)^2} =\sin2\varphi=2\cdot\frac{l}{2r}\sqrt{1-\Big(\frac{l}{2r}\Big)^2}\\ \cos(\theta_2-\theta_1)&=1-\frac{l^2}{2r^2}=-\frac{\mu}{m_2}\cdot\frac{\mu}{m_1}+\sqrt{1-\Big(\frac{\mu}{m_1}\Big)^2}\sqrt{1-\Big(\frac{\mu}{m_2}\Big)^2} \end{aligned}
$$

$$
\begin{aligned} &m_1m_2\cos2\varphi=-\mu^2+\sqrt{m_1^2-\mu^2}\sqrt{m_2^2-\mu^2}\\ &m_1^2m_2^2\cos^22\varphi+\mu^4+2m_1m_2\cos2\varphi\cdot\mu^2=m_1^2m_2^2+\mu^4-(m_1^2+m_2^2)\mu^2\\ \Rightarrow\ &(m_1^2+m_2^2+2m_1m_2\cos2\varphi)\,\mu^2=m_1^2m_2^2\sin^22\varphi\\ \Rightarrow\ &\mu=\frac{m_1m_2\sin2\varphi}{\sqrt{m_1^2+m_2^2+2m_1m_2\cos2\varphi}} \end{aligned}
$$

（四）から

$$
N_1=\frac{m_1^2g+m_1m_2g}{\sqrt{m_1^2+m_2^2+2m_1m_2\cos2\varphi}},\qquad N_2=\frac{m_2^2g+m_1m_2g}{\sqrt{m_1^2+m_2^2+2m_1m_2\cos2\varphi}}
$$

**仮想仕事の原理による拘束力の求め方**：対応する**仮想変位**を導入する。

- 余分な拘束方程式に対しては、仮想変位の独立性を保つためにラグランジュの乗数を導入すべきである；

- **ごく一部**の拘束力だけを求めるなら、仮想仕事の原理が便利である。

例：長さ $2l$ の一様な棒を半径 $R$ の半球に載せたときの平衡位形を求める。

![図 5](/posts/analytical-mechanics-note/fig_5.png)

$$
y_c=(2R\cos\theta-l)\sin\theta,\qquad \delta y_c=(2R\cos2\theta-l\cos\theta)\,\delta\theta
$$

棒に働く重力を $G$ とすると、$\delta W=G\,\delta y=0\Rightarrow\cos\theta_0=\dfrac{l+\sqrt{l^2+32R^2}}{8R}$。

検証

$$
\delta^2W=(l\sin\theta_0-4R\sin2\theta_0)(\delta\theta)^2=-\sqrt{l^2+32R^2}\,\sin\theta_0(\delta\theta)^2<0 ,
$$

安定な平衡である。

棒がはみ出す必要がある：$2l>2R\cos\theta_0\Rightarrow l\ge\sqrt{\tfrac23}\,R$。

$l< R$ のときは、球の内側に対称に置くこともでき、これも安定な平衡で、$y_c'=-\sqrt{R^2-l^2}$。

$y_c$ と $y_c'$ を比べると、$\dfrac lR\ge\dfrac12\sqrt{157-15\sqrt{105}}\approx0.9077$ のとき、前者の方がより安定である。

### 1.6.2　懸垂線の問題

長さ $a$、質量 $m$ の棒が $n$ 本あり、末端が：(1) 水平力 $P$ を受ける；(2) 鉛直ななめらかな壁に接する；(3) 固定されている。

![図 6](/posts/analytical-mechanics-note/fig_6.png)

第 $i$ 棒の重心：

$$
x_i=a\Big(\sum_{j=1}^{i-1}\sin\theta_j+\frac12\sin\theta_i\Big),\qquad y_i=a\Big(\sum_{j=1}^{i-1}\cos\theta_j+\frac12\cos\theta_i\Big)
$$

重力による仮想仕事：

$$
\delta W_G=-mga\sum_{i=1}^n\Big(\sum_{j=1}^{i-1}\sin\theta_j\,\delta\theta_j+\sin\theta_i\frac{\delta\theta_i}{2}\Big)=-mga\sum_{i=1}^n\Big(n+\frac12-i\Big)\sin\theta_i\,\delta\theta_i
$$

(1)：

$$
\begin{aligned} &\delta W_P=P\cdot a\cdot\sum_{i=1}^n\cos\theta_i\,\delta\theta_i\\ \Rightarrow\ &\delta W=a\sum_{i=1}^n\Big(P\cos\theta_i-\Big(n+\frac12-i\Big)mg\sin\theta_i\Big)\delta\theta_i=0\\ \Rightarrow\ &\tan\theta_i=\frac{P}{mg\big(n+\frac12-i\big)} \end{aligned}
$$

(2)：理想拘束 $a\sum_{i=1}^n\sin\theta_i-X=0$ を導入する。仮想変位への制限：$\sum_{i=1}^n\cos\theta_i\,\delta\theta_i=0$

$$
\begin{aligned} \Rightarrow\ &\sum_{i=1}^n\Big[\lambda\cos\theta_i-mg\Big(n-i+\frac12\Big)\sin\theta_i\Big]\delta\theta_i=0\\ \Rightarrow\ &\tan\theta_i=\frac{\lambda}{\big(n-i+\frac12\big)mg} \end{aligned}
$$

（$\lambda$ は実は鉛直な壁が与える水平力である）。拘束方程式に代入する：

$$
a\sum_{i=1}^n\frac{\lambda}{\sqrt{\lambda^2+m^2g^2\big(n-i+\frac12\big)^2}}=X\qquad\text{（}\lambda\text{ について解ける）}
$$

$na>X$ のときにのみ解をもつ。

\(3\) 新たな 2 つの拘束：

$$
a\sum_{i=1}^n\sin\theta_i=X,\qquad a\sum_{i=1}^n\cos\theta_i=Y
$$

仮想変位への制限：

$$
\sum_{i=1}^n\cos\theta_i\,\delta\theta_i=0,\qquad \sum_{i=1}^n\sin\theta_i\,\delta\theta_i=0
$$

このとき 2 つのラグランジュ乗数を導入する

$$
\begin{aligned} &\sum_{i=1}^n\Big\{\lambda_X\cos\theta_i-\Big[\lambda_Y+mg\Big(n-i+\frac12\Big)\Big]\sin\theta_i\Big\}\delta\theta_i=0\\ \Rightarrow\ &\tan\theta_i=\frac{\lambda_X}{\lambda_Y+mg\big(n-i+\frac12\big)} \end{aligned}
$$

$\lambda_X$、$\lambda_Y$ は次を満たす

$$
\sum_{i=1}^n\frac{\lambda_X}{\sqrt{\lambda_X^2+\big(\lambda_Y+mg(n-i+\frac12)\big)^2}}=\frac Xa,\qquad \sum_{i=1}^n\frac{\lambda_Y+mg(n-i+\frac12)}{\sqrt{\lambda_X^2+\big(\lambda_Y+mg(n-i+\frac12)\big)^2}}=\frac Ya
$$

（解をもつ条件は $\sqrt{X^2+Y^2}< na$）

極限の場合、無限に多くの短い棒 $\longrightarrow$ 懸垂線の問題。

例：懸垂線の線密度を $\rho$ として、懸垂曲線の方程式を求める。

紐の長さは不変：$dx^2+dy^2=ds^2$。両端が $(x_1,y_1)$、$(x_2,y_2)$ に固定され、紐の長さが $s$ であるとする。

$$
\text{拘束方程式}\qquad x_2-x_1=\int_0^s\sqrt{1-\Big(\frac{dy}{ds}\Big)^2}\,ds
$$

$y$ について変分をとる

$$
0=\int_0^s\frac{\big(\frac{dy}{ds}\big)\,\delta\big(\frac{dy}{ds}\big)}{\sqrt{1-\big(\frac{dy}{ds}\big)^2}}\,ds=0
$$

変分と微分は互いに独立：$\delta\Big(\dfrac{dy}{ds}\Big)=\dfrac{d\,\delta y}{ds}$。部分積分すると：

$$
\frac{\frac{dy}{ds}\cdot\delta y}{\sqrt{1-\big(\frac{dy}{ds}\big)^2}}\bigg|_0^s-\int_0^s\frac{d}{ds}\bigg\{\Big(\frac{dy}{ds}\Big)\Big/\sqrt{1-\Big(\frac{dy}{ds}\Big)^2}\bigg\}\delta y\,ds=0
$$

懸垂線の両端は固定されているので $\delta y|_s=\delta y|_0=0$

$$
\Rightarrow\quad \int_0^s\frac{d}{ds}\bigg\{\Big(\frac{dy}{ds}\Big)\Big/\sqrt{1-\Big(\frac{dy}{ds}\Big)^2}\bigg\}\delta y\,ds=0
$$

$\sqrt{1-\big(\frac{dy}{ds}\big)^2}=\dfrac{dx}{ds}$ および $\dfrac{d}{ds}=\dfrac{dx}{ds}\dfrac{d}{dx}=\dfrac{1}{\sqrt{1+\big(\frac{dy}{dx}\big)^2}}\dfrac{d}{dx}$ より、整理すると：

$$
\int_0^s\frac{1}{\sqrt{1+\big(\frac{dy}{dx}\big)^2}}\frac{d^2y}{dx^2}\,\delta y\,ds=0\qquad\text{}\Leftarrow\text{ 拘束方程式}
$$

能動力：重力。仮想仕事

$$
\delta W=\int_0^s\rho g\,\delta y\,ds=0
$$

ラグランジュの乗数を導入する

$$
\Rightarrow\quad \int_0^s\bigg(\rho g-\lambda\frac{\frac{d^2y}{dx^2}}{\sqrt{1+\big(\frac{dy}{dx}\big)^2}}\bigg)ds\,\delta y=0
$$

$a=\lambda/\rho g$ とおくと

$$
\frac{d^2y}{dx^2}\Big/\sqrt{1+\Big(\frac{dy}{dx}\Big)^2}=\frac1a
$$

積分して

$$
\sinh^{-1}\Big(\frac{dy}{dx}\Big)=\frac xa,\qquad \frac{dy}{dx}=\sinh\Big(\frac xa\Big)\quad\Rightarrow\quad y=a\cosh\Big(\frac xa\Big)
$$

ここで原点の縦座標を取り直した。

## Chapter 2.　ラグランジュ方程式

### 2.1　ダランベール–ラグランジュの原理

仮想仕事 $\Rightarrow$ 静力学。Q：動力学は？

$\vec F_i$、$\vec R_i$：$i$ 番目の質点が受ける能動力と拘束力。ニュートンの第 2 法則：$\vec F_i+\vec R_i=m_i\ddot{\vec r}_i$。**慣性力** $\vec I_i=-m_i\ddot{\vec r}_i$ を導入する：

$$
\vec F_i+\vec R_i+\vec I_i=0\qquad\text{d'Alembert の原理}
$$

ここでダランベールの原理と仮想仕事の原理を結びつける。

> **【Thm（ダランベール–ラグランジュの原理）】**
>
> 理想拘束（$\sum_i\vec R_i\cdot\delta\vec r_i=0$）のもとでは、実現しうる真の運動は、能動力と慣性力の仮想仕事がゼロであることを満たす
> 
> $$\sum_i(\vec F_i+\vec I_i)\cdot\delta\vec r_i=0,\qquad \vec I_i=-m_i\ddot{\vec r}_i$$
>

例：(1) なめらか；(2) 球の半径 $r$、純粋転がり。

![図 7](/posts/analytical-mechanics-note/fig_7.png)

一般化座標：$(X,d)$。

$$
x=X-d\cos\theta,\quad y=d\sin\theta;\qquad \delta x=\delta X-\cos\theta\,\delta d,\quad \delta y=\sin\theta\,\delta d
$$

加速度：

$$
\ddot x=\ddot X-\cos\theta\,\ddot d=-a+a'\cos\theta,\qquad \ddot y=\ddot d\sin\theta=-a'\sin\theta
$$

ダランベールの原理：

$$
\begin{aligned} &-M\ddot X\,\delta X-m\ddot x\,\delta x-m(\ddot y+g)\,\delta y=0\\ \Rightarrow\ &\big[(M+m)a-ma'\cos\theta\big]\delta X+(ma'-ma\cos\theta-mg\sin\theta)\,\delta d=0 \end{aligned}
$$

$\delta X$、$\delta d$ は独立

$$
\Rightarrow\ \begin{cases}(M+m)a=ma'\cos\theta\\ ma'-ma\cos\theta=mg\sin\theta\end{cases}\qquad\Rightarrow\ a'=\frac{(M+m)g\sin\theta}{M+m\sin^2\theta}
$$

小球に替える（純粋転がり拘束を表すために座標 $\varphi$ を導入する）と、新たな拘束 $d=r\varphi$、$\ddot d=r\ddot\varphi$。

さらに慣性モーメント由来の慣性力のモーメント $I_R=-\frac25mr^2\ddot\varphi$ を導入する：

$$
\begin{aligned} &\delta W_R=I_R\,\delta\varphi=-\frac25m\ddot d\,\delta d=\frac25ma'\,\delta d\\ \Rightarrow\ &a'=\frac{(M+m)g\sin\theta}{M+m\sin^2\theta+\frac25(M+m)} \end{aligned}
$$

滑る物体が斜面に及ぼす垂直抗力を求める：法線方向の移動 $s$ を導入し、$s=X\sin\theta$、$\delta s=\sin\theta\,\delta X$。

![図 8](/posts/analytical-mechanics-note/fig_8.png)

\(1\) なめらかな場合：

$$
\begin{aligned} &\delta W_N=-N\sin\theta\,\delta X\\ &\text{質量 } M:\quad \delta W_N+\delta W_I=-N\sin\theta\,\delta X-M\ddot X\,\delta X=0\\ &N=\frac{Ma}{\sin\theta}=\frac{mMg\cos\theta}{M+m\sin^2\theta} \end{aligned}
$$

**(2) 粗い場合**　垂直抗力は？$d=r\varphi$、$\ddot d=-a'=r\ddot\varphi$。$m$ について：

$$
\begin{aligned} \delta W_f&=f(\delta d-\cos\theta\,\delta X)\\ \delta W_G&=-mg\sin\theta\,\delta d\\ \delta W_N&=N\cdot\delta X\sin\theta\\ \delta W_I&=m(a-a'\cos\theta)(\delta X-\delta d\cos\theta)+ma'\sin\theta(\delta d\sin\theta)-\frac25mr^2\ddot\varphi\,\delta\varphi\\ &\qquad\Big(-\frac25mr^2\ddot\varphi\,\delta\varphi=\frac25ma'\,\delta d\Big)\\ \delta W_\tau&=-fr\,\delta\varphi\qquad(=-f\,\delta d) \end{aligned}
$$

$$
\begin{aligned} \delta W={}&\big(-f\cos\theta+N\sin\theta+m(a-a'\cos\theta)\big)\delta X\\ &+\Big(-mg\sin\theta-m(a-a'\cos\theta)\cos\theta+ma'\sin^2\theta+\frac25ma'\Big)\delta d \end{aligned}
$$

例：曲線 $y=f(x)$、$x\ge0$ が $y$ 軸まわりに角速度 $\omega$ で回転し、質点がその上を摩擦なく滑るとき、運動方程式を求める。

3 次元座標：$x=r\cos\omega t$、$y=r\sin\omega t$、$z=f(r)$；自由度 1、一般化座標 $r$。

$$
\text{仮想変位}\quad \delta x=\cos\omega t\,\delta r,\quad \delta y=\sin\omega t\,\delta r,\quad \delta z=\frac{df}{dr}\delta r
$$

$$
\text{加速度}\quad \begin{aligned} \ddot x&=-\omega^2r\cos\omega t-2\omega\dot r\sin\omega t+\ddot r\cos\omega t\\ \ddot y&=-\omega^2r\sin\omega t+2\omega\dot r\cos\omega t+\ddot r\sin\omega t\\ \ddot z&=\frac{df}{dr}\ddot r+\frac{d^2f}{dr^2}\dot r^2 \end{aligned}
$$

能動力：**重力**；**拘束は理想的**。

$$
\begin{aligned} \text{d'Alembert}\ \Rightarrow\ \delta W&=\delta W_G+\delta W_I=-m\big(\ddot x\,\delta x+\ddot y\,\delta y+(\ddot z+g)\,\delta z\big)=0\\ \Rightarrow\ &\Big\{\Big(1+\Big(\frac{df}{dr}\Big)^2\Big)\ddot r+\frac{d^2f}{dr^2}\frac{df}{dr}\dot r^2-\omega^2r+g\frac{df}{dr}\Big\}\delta r=0 \end{aligned}
$$

運動方程式：

$$
\Big[1+\Big(\frac{df}{dr}\Big)^2\Big]\ddot r+\frac{d^2f}{dr^2}\frac{df}{dr}\dot r^2-\omega^2r+g\frac{df}{dr}=0
$$

$$
\text{または}\quad \frac12\frac{d}{dr}\Big\{\Big[1+\Big(\frac{df}{dr}\Big)^2\Big]\dot r^2\Big\}-\omega^2r+g\frac{df}{dr}=0
$$

平衡位置は $\dfrac{df}{dr}=\dfrac{\omega^2}{g}r$ を満たす。$r$ で積分すると（運動方程式）

$$
\frac12\Big[1+\Big(\frac{df}{dr}\Big)^2\Big]\dot r^2-\frac12\omega^2r^2+gf=C ,
$$

$\frac12\big[1+(f'(r))^2\big]\dot r^2-\frac12\omega^2r^2+gf(r)$ は保存量である。

### 2.2　ラグランジュ方程式

系がホロノーム拘束を受け、自由度 $<$ 位置座標の数 $\Rightarrow$ ダランベール–ラグランジュ方程式を一般化座標の形に書き直す：

$$
\delta\vec r_i=\sum_k\frac{\partial \vec r_i}{\partial q_k}\delta q_k\qquad(i=1,2,3,\dots,N)\qquad(*)
$$

復習：ダランベール —— ホロノーム拘束（拘束力の仮想仕事は 0）のもとで、能動力 + 慣性力の仮想仕事は 0（ニュートンの第 2 法則）：

$$
\sum_i(\vec F_i-m_i\ddot{\vec r}_i)\cdot\delta\vec r_i=0
$$

$(*)$ を代入すると

$$
\sum_k\Big(\sum_i\vec F_i\cdot\frac{\partial \vec r_i}{\partial q_k}-\sum_im_i\ddot{\vec r}_i\cdot\frac{\partial \vec r_i}{\partial q_k}\Big)\delta q_k=0
$$

一般化座標の数 = 自由度

$$
\to\quad \underbrace{\sum_i\vec F_i\cdot\frac{\partial \vec r_i}{\partial q_k}}_{\text{一般化力}}-\sum_im_i\ddot{\vec r}_i\cdot\frac{\partial \vec r_i}{\partial q_k}\equiv0\qquad\forall\,k=1,2,\dots,f
$$

$$
Q_k=\sum_i\vec F_i\cdot\frac{\partial \vec r_i}{\partial q_k}
$$

$k$ 座標の一般化力 = 第 $i$ の力 $\cdot$ 第 $i$ の力の変位 / $\Delta q_k$ の微小変化。

部分積分：

$$
\ddot{\vec r}_i\cdot\frac{\partial \vec r_i}{\partial q_k}=\frac{d}{dt}\Big(\dot{\vec r}_i\cdot\frac{\partial \vec r_i}{\partial q_k}\Big)-\dot{\vec r}_i\cdot\frac{d}{dt}\Big(\frac{\partial \vec r_i}{\partial q_k}\Big)
$$

復習：古典的ラグランジュ関係：

$$
\frac{\partial \dot{\vec r}_i}{\partial \dot q_k}=\frac{\partial \vec r_i}{\partial q_k},\qquad \frac{d}{dt}\Big(\frac{\partial \vec r_i}{\partial q_k}\Big)=\frac{\partial \dot{\vec r}_i}{\partial q_k}
$$

![図 43](/posts/analytical-mechanics-note/fig_43.png)

運動エネルギー $T=\sum_i\frac12m_i\dot{\vec r}_i^{\,2}$ を用いて戻すと

$$
Q_k=\frac{d}{dt}\Big(\frac{\partial T}{\partial \dot q_k}\Big)-\frac{\partial T}{\partial q_k}
$$

> **【Def（第二種ラグランジュ方程式）】**
> 
> $$\frac{d}{dt}\Big(\frac{\partial T}{\partial \dot q_k}\Big)-\frac{\partial T}{\partial q_k}=Q_k$$
>
> オイラー演算子 $\hat E_k=\dfrac{d}{dt}\frac{\partial }{\partial \dot q_k}-\frac{\partial }{\partial q_k}$、方程式 $\hat E_k(T)=Q_k$。
>

系にさらに理想的な**非ホロノーム拘束**（$\sum\vec R_i\cdot\delta\vec r_i\neq0$）の線形微分拘束がある場合：ラグランジュの未定乗数法により、拘束力を一般化力に含める

$$
\hat E_k(T)=Q_k+\sum_j\lambda_jB_{jk}
$$

運動エネルギーの導入：スカラーであり、座標と時間の 1 階微分しか含まない。

### 2.3　運動エネルギーの構造

古典的ニールセン関係

$$
\frac{\partial \ddot q_i}{\partial \ddot q'_j}=\frac{\partial q_i}{\partial q'_j},\qquad \frac{\partial \ddot q_i}{\partial \dot q'_j}=2\frac{\partial \dot q_i}{\partial q'_j}
$$

ニールセン方程式が得られる

$$
\frac{\partial \dot T}{\partial \dot q_k}-2\frac{\partial T}{\partial q_k}=Q_k
$$

![図 44](/posts/analytical-mechanics-note/fig_44.png)

$$
\Downarrow
$$

$$
Q_k=\sum_im_i\ddot{\vec r}_i\cdot\frac{\partial \vec r_i}{\partial q_k}=\frac{\partial \dot T}{\partial \dot q_k}-2\frac{\partial T}{\partial q_k}
$$

$$
Q_k=\hat N_k[T],\qquad \hat N_k=\frac{\partial }{\partial \dot q_k}\frac{d}{dt}-2\frac{\partial }{\partial q_k};\qquad \hat E_k=\frac{d}{dt}\frac{\partial }{\partial \dot q_k}-\frac{\partial }{\partial q_k}
$$

$T=\frac12\sum_im_i\dot{\vec r}_i\cdot\dot{\vec r}_i$ は質点速度の同次 2 次式だが、一般化速度の同次 2 次式であるとは限らない：

$$
\begin{aligned} \dot{\vec r}_i&=\frac{d}{dt}(\vec r_i),\qquad \vec r_i=\vec r_i(q,t)\ \Rightarrow\ \dot{\vec r}_i=\dot{\vec r}_i(q,\dot q,t)\\ &=\sum_{k=1}^f\frac{\partial \vec r_i}{\partial q_k}\dot q_k+\frac{\partial \vec r_i}{\partial t}(q,t) \end{aligned}
$$

$T=\frac12m\dot{\vec r}_i^{\,2}$

$$
\begin{aligned} \Rightarrow\ T=T(q,\dot q,t)={}&\frac12\sum_im_i\frac{\partial \vec r_i}{\partial t}\cdot\frac{\partial \vec r_i}{\partial t} +\frac12\sum_i\sum_{k=1}^f\sum_{l=1}^fm_i\frac{\partial \vec r_i}{\partial q_k}\cdot\frac{\partial \vec r_i}{\partial q_l}\dot q_k\dot q_l\\ &+\sum_im_i\sum_{k=1}^f\Big(\frac{\partial \vec r_i}{\partial q_k}\cdot\frac{\partial \vec r_i}{\partial t}\Big)\dot q_k \end{aligned}
$$

一般化座標での運動エネルギーの表式：

$$
\begin{aligned} T&=T_0+T_1+T_2\\ T_0&=\frac12\sum_im_i\frac{\partial \vec r_i}{\partial t}\cdot\frac{\partial \vec r_i}{\partial t}\\ T_1&=\sum_im_i\sum_{k=1}^f\Big(\frac{\partial \vec r_i}{\partial q_k}\cdot\frac{\partial \vec r_i}{\partial t}\Big)\dot q_k\\ T_2&=\frac12\sum_i\sum_{k=1}^f\sum_{l=1}^fm_i\frac{\partial \vec r_i}{\partial q_k}\cdot\frac{\partial \vec r_i}{\partial q_l}\dot q_k\dot q_l \end{aligned}
$$

> **【Def（定常系）】**
>
> $T_0=T_1=0$ ならば系は**定常**である（$\vec r_i$ が $t$ に依らない）；そうでなければ非定常。非定常であって $T$ が時間に陽に依存しない $\Rightarrow$ 半非定常。

容易に次が得られる

$$
\sum_{k=1}^f\dot q_k\frac{\partial T}{\partial \dot q_k}=2T_2+T_1
$$

補足：

$$
\begin{aligned} \dot q_k\frac{\partial T}{\partial \dot q_k}&=\sum_im\dot{\vec r}_i\cdot\frac{\partial \dot{\vec r}_i}{\partial \dot q_k}\dot q_k =\sum_im_i\sum_l\Big(\frac{\partial \vec r_i}{\partial q_l}\dot q_l+\frac{\partial \vec r_i}{\partial t}\Big)\cdot\Big(\frac{\partial \vec r_i}{\partial q_k}\dot q_k\Big) \end{aligned}
$$

系が定常ならば $T_1=0$、すると

$$
\sum_{k=1}^f\dot q_k\frac{\partial T}{\partial \dot q_k}=2T
$$

質点速度 $\dot{\vec r}_i$ で記述した運動エネルギーに対しては

$$
\sum_{i=1}^N\dot{\vec r}_i\cdot\frac{\partial T}{\partial \dot{\vec r}_i}=2T
$$

### 2.4　ポテンシャル系のラグランジュ方程式

> **【Def（ポテンシャル系）】**
>
> **ポテンシャル力**（potential force）：$\vec F=-\nabla V$。

理想ホロノーム拘束で、能動力がポテンシャル力のとき、一般化力は：

$$
Q_k=\sum_i\vec F_i\cdot\frac{\partial \vec r_i}{\partial q_k}=-\sum_i\frac{\partial V_i}{\partial \vec r_i}\cdot\frac{\partial \vec r_i}{\partial q_k}=-\sum_i\frac{\partial V_i}{\partial q_k}
$$

$$
V(q,t)\equiv\sum_iV_i(\vec r_i(q,t))\qquad\text{位置 }q\text{ のみに依存}
$$

すると一般化力 $Q_k=-\dfrac{\partial V}{\partial q_k}$。

> **【Def（ラグランジアン）】**
> 
> $$L=T-V$$
>

> **【Def（オイラー–ラグランジュ方程式）】**
> 
> $$\frac{d}{dt}\Big(\frac{\partial T}{\partial \dot q_k}\Big)-\frac{\partial T}{\partial q_k}=Q_k\quad\Longrightarrow\quad \frac{d}{dt}\Big(\frac{\partial L}{\partial \dot q_k}\Big)-\frac{\partial L}{\partial q_k}=0,\qquad \hat E_k(L)=0$$
>
> 理想ホロノーム拘束かつ保存系。
>

**非保存力がある場合**：$\hat E_k(L)=Q_{\text{非}k}$。

例：RLC 回路：

![図 9](/posts/analytical-mechanics-note/fig_9.png)

$$
V=\frac{Q^2}{2C},\qquad T=\frac{LI^2}{2}=\frac{L\dot Q^2}{2},\qquad \mathcal Q=-R\dot Q+\varepsilon\quad\text{（一般化力）}
$$

$$
\begin{aligned} \Rightarrow\ &\text{Lagrangian}=T-V=\frac12L\dot Q^2-\frac12\frac{Q^2}{C}\\ &\hat E(\mathcal L)=\mathcal Q\ \Rightarrow\ \frac{d}{dt}(L\dot Q)+\frac QC=-R\dot Q+\varepsilon\\ \Rightarrow\ &\ddot Q+\frac RL\dot Q+\frac{Q}{LC}=\frac{\varepsilon}{L} \end{aligned}
$$

### 2.5　ラグランジュ方程式の形式不変性

次を観察する

$$
\frac{d}{dt}\Big(\frac{\partial L}{\partial \dot q_k}\Big)-\frac{\partial L}{\partial q_k}=Q_k\qquad(k=1,2,\dots,f)
$$

ラグランジアンは一意ではない：

$$
L'=L+\frac{d}{dt}\Phi(q,t),\qquad \text{$\phi(q,\dot q,t)=\frac{d}{dt}\Phi(q,t)$、$\Phi(q,t)$ は任意の二階微分可能な関数}
$$

すると $\dfrac{d}{dt}\Big(\frac{\partial L'}{\partial \dot q_k}\Big)-\frac{\partial L'}{\partial q_k}=Q_k$ も同様に成り立つ。次が成り立つ

$$
\frac{d}{dt}\frac{\partial \phi}{\partial \dot q_k}-\frac{\partial \phi}{\partial q_k}=0\qquad\forall\,k
$$

$\phi=\frac{d}{dt}\Phi(q,t)=\sum_{k=1}^f\frac{\partial \Phi}{\partial q_k}\dot q_k+\frac{\partial \Phi}{\partial t}$ より、$\phi$ の $\dot q_k$ への依存は**線形**である

$$
\Downarrow\qquad \frac{\partial }{\partial \dot q_l}\Big(\frac{\partial \phi}{\partial \dot q_k}\Big)=0\qquad\text{さもなくば }\frac{\partial \phi}{\partial \dot q_k}\text{ は一般化速度に依存してしまう}
$$

系の運動 $\overset{\text{決定}}{\Longleftarrow}$ ラグランジュ方程式。軌道が未知のとき、$\ddot q$ は $q$、$\dot q$ と独立にとれる。 したがって等式が恒等的に成り立つには、$\frac{d}{dt}\frac{\partial \phi}{\partial \dot q_k}-\frac{\partial \phi}{\partial q_k}=0$ の式に $\ddot q$ が現れてはならない：

$$
\phi=\sum_{l=1}^f\frac{\partial \Phi}{\partial q_l}\dot q_l+\frac{\partial \Phi}{\partial t},\qquad \phi_k=\frac{\partial \Phi}{\partial q_k},\quad \phi_0=\frac{\partial \Phi}{\partial t}
$$

![図 45](/posts/analytical-mechanics-note/fig_45.png)

すると

$$
\frac{\partial^2\Phi}{\partial q_l\partial q_k}=\frac{\partial^2\Phi}{\partial q_k\partial q_l},\qquad \frac{\partial^2\Phi}{\partial t\partial q_k}=\frac{\partial^2\Phi}{\partial q_k\partial t}
$$

$\phi$ を 1-形式で書くと

$$
\omega=\phi\,dt=\sum_{k=1}^f\phi_k\,dq_k+\phi_0\,dt
$$

$\omega$ が全微分ならば、必ず $\omega\wedge d\omega=0$ である。一方 $\omega=\phi\,dt$ は任意 $\Rightarrow$

$$
d\omega=\frac12\sum_{k=1}^f\sum_{l=1}^f\Big(\frac{\partial \phi_k}{\partial q_l}-\frac{\partial \phi_l}{\partial q_k}\Big)dq_l\wedge dq_k+\sum_{k=1}^f\Big(\frac{\partial \phi_k}{\partial t}-\frac{\partial \phi_0}{\partial q_k}\Big)dt\wedge dq_k
$$

座標変換 $q'=q'(q,t)$（ヤコビアン $\big|\frac{\partial q'}{\partial q}\big|\neq0$）、**点変換**。

$$
L'(q',\dot q',t)=L\big(q(q',t),\dot q(q',\dot q',t),t\big)\qquad\text{Q：ラグランジュ方程式を満たすか？}
$$

一般化速度の変換：

$$
\dot q_k=\sum_{l=1}^f\frac{\partial q_k}{\partial q'_l}\dot q'_l+\frac{\partial q_k}{\partial t},\qquad \dot q'_k=\sum_{l=1}^f\frac{\partial q'_k}{\partial q_l}\dot q_l+\frac{\partial q'_k}{\partial t}
$$

Q：$\dfrac{d}{dt}\Big(\frac{\partial L'}{\partial \dot q'_k}\Big)-\frac{\partial L'}{\partial q'_k}=Q'_k$ を満たすか？

![図 46](/posts/analytical-mechanics-note/fig_46.png)

*図中の表記：本身独立 = それ自体は独立*

$$
Q'_k=\sum_i\vec F_i\cdot\frac{\partial \vec r_i}{\partial q'_k}=\sum_{l=1}^f\sum_i\vec F_i\cdot\frac{\partial \vec r_i}{\partial q_l}\frac{\partial q_l}{\partial q'_k}=\sum_{l=1}^fQ_l\frac{\partial q_l}{\partial q'_k}
$$

すると

$$
\frac{d}{dt}\Big(\frac{\partial L'}{\partial \dot q'_k}\Big)-\frac{\partial L'}{\partial q'_k}=\sum_{l=1}^f\Big(\frac{d}{dt}\Big(\frac{\partial L}{\partial \dot q_l}\Big)-\frac{\partial L}{\partial q_l}\Big)\frac{\partial q_l}{\partial q'_k}=\sum_{l=1}^fQ_l\frac{\partial q_l}{\partial q'_k}\qquad\text{Q.E.D.}
$$

ゆえに**座標変換** $q'=q'(q,t)$ の後のラグランジアンは：

$$
L'(q',\dot q',t)=L\big(q(q',t),\dot q(q',\dot q',t),t\big)
$$

特別な変換を 1 つ考える：

$$
\left.\begin{aligned}&\text{質量}\to\mu\\&\text{時間}\to\tau\\&\text{距離}\to\lambda\end{aligned}\right\}\ \text{倍}\qquad\text{スケール変換}
$$

$$
T=\mu\lambda^2\tau^{-2}\,T'\qquad\text{運動エネルギー}
$$

ポテンシャルが同次の構造 $V=\mu^p\lambda^q\tau^r\,V'$ をもち、かつ

$$
\mu\lambda^2\tau^{-2}=\mu^p\lambda^q\tau^r,\qquad\text{すなわち}\quad \mu^{p-1}\lambda^{q-2}\tau^{r+2}=1 ,
$$

ならば、$L'=T'-V'$ は形式上、定数 $C=\mu\lambda^2\tau^{-2}=\mu^p\lambda^q\tau^r$ だけの違いしかない。

ラグランジュ方程式を使えるためには、拘束が理想ホロノームで、能動力がポテンシャル力であることが要請される；すると 2 つの系のラグランジュ方程式は同じ形になる。

スケール変換により、運動の軌道は比例して別の軌道に移る。

惑星の太陽まわりの運動（太陽の質量は不変）：$p=1$、$q=-1$、$r=0$

$$
\Rightarrow\ \text{要請}\ \mu^{p-1}\lambda^{q-2}\tau^{r+2}=1,\quad\text{ゆえに}\ \tau^2=\lambda^3,\qquad \frac{\text{周期}^2}{\text{長さスケール}^3}=\text{定数}
$$

調和振動子系：$p=0$、$q=2$、$r=0$

$$
\Rightarrow\ \mu=\tau^2,\quad\text{ゆえに}\ \frac{\text{質量}}{\text{周期}^2}=\text{定数}
$$

### 2.6　系のエネルギー

理想ホロノーム拘束：$T=\frac12\sum_im_i\dot{\vec r}_i^{\,2}$；能動力はポテンシャル力：$V=V(\vec r,t)$。

> **【Def（運動量、系のエネルギー）】**
>
> 第 $i$ 質点の運動量 $\vec p_i=m_i\dot{\vec r}_i=\frac{\partial T}{\partial \dot{\vec r}_i}=\frac{\partial L}{\partial \dot{\vec r}_i}$、また $\sum_i\dot{\vec r}_i\cdot\vec p_i=\sum_im_i\dot{\vec r}_i^{\,2}=2T$。
>
> 系のエネルギー
> 
> $$E=\sum_i\dot{\vec r}_i\cdot\vec p_i-L=T+V$$
>

容易に次が得られる

![図 47](/posts/analytical-mechanics-note/fig_47.png)

*図中の表記：牛二 = ニュートンの第二法則*

$V=V(\vec r)$ が時間に陽に依存しなければ、エネルギーは保存する（保存系）。

この議論は一般化座標でも成り立つ：

$$
p_k=\frac{\partial L}{\partial \dot q_k}\qquad\text{一般化運動量}
$$

ただし一般化座標 $\{q_k\}$ で表すと、$T$ が $\dot q$ の同次 2 次式であるとは限らず、$V$ が $\dot q_k$ を含むこともある。

$E$（実際にはハミルトニアン）も $T+V$ に等しいとは限らない。

**ビリアル定理**：

$$
\frac{d}{dt}\Big(\sum_i\vec r_i\cdot\vec p_i\Big)=\sum_i\dot{\vec p}_i\cdot\vec r_i+\sum_i\dot{\vec r}_i\cdot\vec p_i=-\sum_i\frac{\partial V}{\partial \vec r_i}\cdot\vec r_i+2T
$$

次のようにおく

$$
\overline G=\lim_{\tau\to\infty}\frac1\tau\int_0^\tau G(t)\,dt\qquad\text{}G\text{ 的時間平均}
$$

$$
\Rightarrow\quad \overline{\frac{d}{dt}\Big(\sum_i\vec r_i\cdot\vec p_i\Big)}=\lim_{\tau\to\infty}\frac1\tau\sum_i\vec r_i\cdot\vec p_i\Big|_0^\tau
$$

$\vec r_i\cdot\vec p_i$ は有界なので、

$$
\overline{\frac{d}{dt}\Big(\sum_i\vec r_i\cdot\vec p_i\Big)}=0
$$

> **【ビリアル定理】**
> 
> $$2\overline T=\overline{\sum_i\frac{\partial V}{\partial \vec r_i}\cdot\vec r_i}$$
>
> $V$ が $\vec r_i$ の $K$ 次の同次式 $V\propto r_i^K$ ならば、$2\overline T=K\overline V$。
>

調和振動子では $K=2$；重力ポテンシャルでは $K=-1$。

例：太陽の平均温度の見積もり：

$$
\underset{\text{運動エネルギー}}{\overline T}=\frac32Nk_B\underset{\text{ケルビン温度}}{\mathcal T}
$$

$$
\Rightarrow\quad \overline T\sim-\frac{\overline V}{2}\sim\frac{GM^2}{3Nk_BR}\sim\frac{GM_{\text{sun}}m_{\text{molecule}}}{3k_BR}\sim10^7\,\mathrm K
$$

### 2.7　一般化ポテンシャル

オイラー–ラグランジュ方程式を導いたとき、$V$ が $q$ のみに依存すること：$\frac{\partial V}{\partial \dot q_k}=0$ を用いた。

一般化力が一般化速度 $\dot q$ に依存する場合、次を満たす

$$
Q_k=\frac{d}{dt}\Big(\frac{\partial V}{\partial \dot q_k}\Big)-\frac{\partial V}{\partial q_k}
$$

$V=V(q,\dot q,t)$ が存在しうる。このようなポテンシャル関数を**一般化ポテンシャル**（generalized potential）といい、対応する一般化力を一般化ポテンシャル力という。

これを満たす一般化力 $Q_k$ と $V$ は $\dot q$ の 1 次関数に限られる。そうでなければ $Q_k$ が加速度に依存してしまう：

$$
\underset{k\times1}{\vec Q}\,dt=\underset{k\times(k+1)}{\hat Q}\underset{(k+1)\times1}{\begin{pmatrix}d\vec q\\ dt\end{pmatrix}}
$$

次のように仮定する

$$
Q_k(q,\dot q,t)=\sum_{l=1}^fQ_{kl}(q,t)\,\dot q_l+Q_{k0}(q,t)
$$

同様に、一般化ポテンシャルは次のように表せる

$$
V(q,\dot q,t)=\sum_{l=1}^fV_l(q,t)\,\dot q_l+V_0(q,t)
$$

$$
\begin{aligned} Q_k&=\frac{d}{dt}\Big(\frac{\partial V}{\partial \dot q_k}\Big)-\frac{\partial V}{\partial q_k} =\frac{d}{dt}V_k-\sum_{l=1}^f\frac{\partial V_l}{\partial q_k}\dot q_l-\frac{\partial V_0}{\partial q_k}\\ &=\sum_{l=1}^f\Big(\frac{\partial V_k}{\partial q_l}-\frac{\partial V_l}{\partial q_k}\Big)\dot q_l+\Big(\frac{\partial V_k}{\partial t}-\frac{\partial V_0}{\partial q_k}\Big) \end{aligned}
$$

両者の関係：

$$
Q_{kl}=\frac{\partial V_k}{\partial q_l}-\frac{\partial V_l}{\partial q_k},\qquad Q_{k0}=\frac{\partial V_k}{\partial t}-\frac{\partial V_0}{\partial q_k}
$$

$V$ を 1-形式に書き直すと

$$
\begin{aligned} \omega&=\sum_{k=1}^fV_k\,dq_k+V_0\,dt\\ d\omega&=\frac12\sum_{k=1}^f\sum_{l=1}^f\Big(\frac{\partial V_k}{\partial q_l}-\frac{\partial V_l}{\partial q_k}\Big)dq_l\wedge dq_k+\sum_{k=1}^f\Big(\frac{\partial V_k}{\partial t}-\frac{\partial V_0}{\partial q_k}\Big)dt\wedge dq_k\\ &=\frac12\sum_{k=1}^f\sum_{l=1}^fQ_{kl}\,dq_l\wedge dq_k+\sum_{k=1}^fQ_{k0}\,dt\wedge dq_k \end{aligned}
$$

> **【定理（一般化力がポテンシャルをもつ条件）】**
>
> $\forall\,k,l$ に対して次が成り立つ
> 
> $$\begin{aligned} &Q_{kl}=-Q_{lk}\qquad\text{または}\qquad \frac{\partial Q_k}{\partial \dot q_l}=-\frac{\partial Q_l}{\partial \dot q_k}\\ &\frac{\partial Q_{k0}}{\partial q_l}-\frac{\partial Q_{l0}}{\partial q_k}=\frac{\partial Q_{kl}}{\partial t}\qquad\text{または}\qquad \frac{\partial Q_k}{\partial q_l}-\frac{\partial Q_l}{\partial q_k}=\frac{d}{dt}\Big(\frac{\partial Q_k}{\partial \dot q_l}\Big) \end{aligned}$$
>

- 一般化力の成分 $Q_k$ には $\dot q_k$ を含む項は必ず現れない。すなわち、速度に依存する一般化力は運動方向に垂直である；

- 一般化力が時間に陽に依存しなければ、$\frac{\partial Q_{k0}}{\partial q_l}=\frac{\partial Q_{l0}}{\partial q_k}$；

- 一般化ポテンシャルの表式は一意ではない。1 つの表式は：

$$
V(q,\dot q,t)=-\sum_{k=1}^fq_k\int_0^1Q_k(\tau q,\tau\dot q,t)\,d\tau
$$

例：自由度 2 のある系：$Q_x=\dot y$、$Q_y=1-\dot x$。この力は次を満たす

$$
\begin{pmatrix}Q_x\\ Q_y\end{pmatrix}dt=\begin{pmatrix}0&1&0\\ -1&0&1\end{pmatrix}\begin{pmatrix}dx\\ dy\\ dt\end{pmatrix}
$$

左辺の $2\times2$ 部分は反対称であり、かつ $\frac{\partial Q_{k0}}{\partial q_l}-\frac{\partial Q_{l0}}{\partial q_k}=\frac{\partial Q_{kl}}{\partial t}$ を満たす。すると

$$
V(x,y;\dot x,\dot y;t)=\frac12(\dot xy-x\dot y)-y\qquad\text{または}\qquad V(x,y;\dot x,\dot y;t)=\dot xy+\dot yt
$$

例：ローレンツ力：

$$
\vec f=q(\vec E+\vec v\times\vec B)\qquad\text{}Q_{ij}=B_k\varepsilon_{ijk}\text{}
$$

成分

$$
\begin{aligned} f_x&=qE_x+q(B_zv_y-B_yv_z)\\ f_y&=qE_y+q(B_xv_z-B_zv_x)\\ f_z&=qE_z+q(B_yv_x-B_xv_y) \end{aligned} \qquad \begin{pmatrix}f_x\\ f_y\\ f_z\end{pmatrix}dt=q\begin{pmatrix}0&B_z&-B_y&E_x\\ -B_z&0&B_x&E_y\\ B_y&-B_x&0&E_z\end{pmatrix}\begin{pmatrix}dx\\ dy\\ dz\\ dt\end{pmatrix}
$$

（左辺の $3\times3$ 部分は反対称）さらに $\vec B=\nabla\times\vec A$、$\vec E=-\nabla\phi-\frac{\partial \vec A}{\partial t}$、および

$$
Q_{kl}=\frac{\partial V_k}{\partial q_l}-\frac{\partial V_l}{\partial q_k},\qquad Q_{k0}=\frac{\partial V_k}{\partial t}-\frac{\partial V_0}{\partial q_k} ,
$$

を用いると、次が得られる

> **【ローレンツ力の一般化ポテンシャル】**
> 
> $$V=q\phi-q\vec v\cdot\vec A$$
>

![図 48](/posts/analytical-mechanics-note/fig_48.png)

### 2.8　ガウスの最小拘束の原理

$$
\begin{aligned} &\text{ニュートン方程式}\ \Rightarrow\ \text{運動がどのように起こるかを示す}\\ &\text{ダランベール}\ \Rightarrow\ \text{起こり得る様々な運動のうち実際に起こるものを示す}\ \Rightarrow\ \text{変分原理} \end{aligned}
$$

一般化座標と一般化速度が張る状態空間において、ダランベールの定理が与えるのは**与えられた状態における状態の変化**である。

![図 10](/posts/analytical-mechanics-note/fig_10.png)

*図中の表記：给出这个点 = この点を与える、指出之后怎么变 = その後どう変わるかを示す*

別の形の原理を導入する：C. F. Gauss の最小拘束の原理。

> **【Def（ガウスの拘束）】**
>
> $N$ 質点系で、$i$ 番目の質点が力 $\vec F_i$ を受けるとき、次を定義する
> 
> $$Z=\frac12\sum_i\frac1{m_i}(m_i\ddot{\vec r}_i-\vec F_i)^2$$
>
> を系の拘束という。
>

> **【Thm（ガウスの最小拘束）】**
>
> ある時刻における確定した運動（位形と速度の情報）に対して、**運動状態**は拘束 $Z$ が極小となるように実際に変化する。

$Z$ の変分をとると

$$
\delta Z=\sum_i(m_i\ddot{\vec r}_i-\vec F_i)\cdot\delta\ddot{\vec r}_i+\frac12\sum_im_i(\delta\ddot{\vec r}_i)^2
$$

$\delta\ddot{\vec r}_i$ は独立な変分であり、位置ベクトルや速度の変化によって生じるものではない。極小 $\Rightarrow m_i\ddot{\vec r}_i-\vec F_i=0$；2 階変分が正 $\Rightarrow$ 極小値。したがってニュートンの第 2 法則と同値である。

拘束を導入すると独立ではなくなる（$\vec F_i$ は能動力）。

$N$ 質点が $n$ 個の拘束 $\Phi_j(\vec r,\dot{\vec r},t)=0$（$j=1,2,\dots,n$）を受けるとする：

$$
\text{拘束方程式}\ \xrightarrow{\ d/dt\ }\ \sum_i\Big(\frac{\partial \Phi_j}{\partial \vec r_i}\cdot\dot{\vec r}_i+\frac{\partial \Phi_j}{\partial \dot{\vec r}_i}\cdot\ddot{\vec r}_i\Big)+\frac{\partial \Phi_j}{\partial t}=0
$$

状態空間の確定した状態では、質点の $\vec r$、$\dot{\vec r}$ は確定して不変なので、上式は加速度に対する拘束方程式である。変分をとると

$$
\sum_i\frac{\partial \Phi_j}{\partial \dot{\vec r}_i}\cdot\delta\ddot{\vec r}_i=0\qquad\text{これは加速度の変分が満たす方程式である}
$$

ラグランジュの乗数 $\lambda_j$ を導入すると、質点の力学は次のようになる

$$
m_i\ddot{\vec r}_i=\vec F_i+\underbrace{\sum_{j=1}^n\lambda_j\frac{\partial \Phi_j}{\partial \dot{\vec r}_i}}_{\text{拘束力}}
$$

系が受ける作用が**拘束のみ**に由来するならば、ガウスの拘束は次のようになる

$$
Z=\frac12\sum_i\frac1{m_i}\vec I_i^{\,2},\qquad \vec I_i\ \text{は慣性力}\ \vec I_i=-m_i\ddot{\vec r}_i
$$

位置ベクトルと慣性力を成分化し、$3N$ 個の座標をすべて $q^\sigma$（$\sigma=1,2,\dots,3N$）と書く。これは $x_1,y_1,z_1,x_2,y_2,z_2,\dots$, $x_N,y_N,z_N$ に対応する；慣性力も $I_\sigma$（$\sigma=1,2,\dots,3N$）と書く。

微小距離の定義を導入する：

$$
ds^2=\underset{\text{計量テンソル}}{g_{\sigma\tau}}\,dq^\sigma dq^\tau\qquad\text{アインシュタインの縮約規則},\qquad g_{\sigma\tau}=m_\sigma\delta_{\sigma\tau}
$$

その逆変テンソル $g^{\sigma\tau}$ は $g^{\sigma\kappa}g_{\kappa\tau}=\delta^\sigma_\tau$ を満たし、すると $g^{\sigma\tau}=\dfrac1{m_\sigma}\delta_{\sigma\tau}$。

系の運動エネルギー

$$
T=\frac12g_{\sigma\tau}\dot q^\sigma\dot q^\tau=\frac12\Big(\frac{ds}{dt}\Big)^2=\frac{v^2}{2},\qquad v=\frac{ds}{dt}=\sqrt{g_{\sigma\tau}\dot q^\sigma\dot q^\tau}
$$

は $N$ 質点系の位形空間における運動の速さである。

系が能動力を受けないとき、運動エネルギー $T$ は保存し、$v$ は時間によらないので、さらに

$$
\dot q^\sigma=v\frac{dq^\sigma}{ds},\qquad \ddot q^\sigma=v^2\frac{d^2q^\sigma}{ds^2}
$$

慣性力は次のように表せる

$$
I_\sigma=-g_{\sigma\tau}v^2\frac{d^2q^\tau}{ds^2}
$$

ガウスの拘束は次のようになる

$$
Z=\frac12g^{\sigma\tau}I_\sigma I_\tau=\frac12v^4K^2,\qquad K=\sqrt{g_{\sigma\tau}\frac{d^2q^\sigma}{ds^2}\frac{d^2q^\tau}{ds^2}}\quad\text{は曲線の曲率}
$$

> **【Thm（H. R. Hertz の最小曲率の原理）】**
>
> 力が働かない条件のもとで、力学系は位形空間のさまざまな軌道のうち、実際の軌道が**曲率最小**となるように運動する。

2 点間で曲率が最小の曲線は、距離が最短の曲線である。曲線の長さは

$$
s=\int_{\xi_1}^{\xi_2}\frac{ds}{d\xi}\,d\xi=\int_{\xi_1}^{\xi_2}\sqrt{g_{\sigma\tau}\frac{dq^\sigma}{d\xi}\frac{dq^\tau}{d\xi}}\,d\xi
$$

$\xi$ は曲線のパラメータ。変分をとると

$$
\delta s=\int_{\xi_1}^{\xi_2}\frac12\Big(\frac{ds}{d\xi}\Big)^{-1}\Big(\frac{\partial g_{\sigma\tau}}{\partial q^\nu}\frac{dq^\sigma}{d\xi}\frac{dq^\tau}{d\xi}\delta q^\nu+2g_{\sigma\tau}\frac{d\,\delta q^\sigma}{d\xi}\frac{dq^\tau}{d\xi}\Big)d\xi
$$

パラメータ $\xi$ を適当に選び（たとえば $s=\xi$）、$\dfrac{ds}{d\xi}$ が定数となるようにする。曲線の両端点での変分はゼロなので、上式を部分積分し、和の添字を整理すると

$$
\begin{aligned} &\Downarrow\\ &\delta s=-\int_{\xi_1}^{\xi_2}\Big(\frac{ds}{d\xi}\Big)^{-1}\Big(g_{\sigma\tau}\frac{d^2q^\tau}{d\xi^2}+\Gamma_{\sigma\tau\nu}\frac{dq^\tau}{d\xi}\frac{dq^\nu}{d\xi}\Big)\delta q^\sigma\,d\xi\\ &\Gamma_{\sigma\tau\nu}=\frac12\Big(\frac{\partial g_{\sigma\tau}}{\partial q^\nu}+\frac{\partial g_{\sigma\nu}}{\partial q^\tau}-\frac{\partial g_{\tau\nu}}{\partial q^\sigma}\Big) \end{aligned}
$$

$$
\delta s=0\ \Rightarrow\ g_{\sigma\tau}\frac{d^2q^\tau}{d\xi^2}+\Gamma_{\sigma\tau\nu}\frac{dq^\tau}{d\xi}\frac{dq^\nu}{d\xi}=0
$$

$\Gamma^\sigma_{\tau\nu}=g^{\sigma\sigma'}\Gamma_{\sigma'\tau\nu}$ とおき、計量テンソルの性質を用いると

> **【測地線方程式】**
> 
> $$\frac{d^2q^\sigma}{d\xi^2}+\Gamma^\sigma_{\tau\nu}\frac{dq^\tau}{d\xi}\frac{dq^\nu}{d\xi}=0\qquad\text{測地線が満たす方程式}$$
>

---

## Part.2　ラグランジュ力学と変分法

統計力学の勉強も一般相対論の勉強もサボりすぎたので、ノートをアップして一息つく🐟

早く学校に戻りたい。

## Chap. 3　Lagrange 方程式の応用

e.g. 単振り子：$T=\frac12ml^2\dot\theta^2$，$V=mgl(1-\cos\theta)$。

Lagrange Equation：$\dfrac{d}{dt}\Big(\frac{\partial L}{\partial \dot\theta}\Big)-\frac{\partial L}{\partial \theta}=0$

$$
\begin{aligned} &\Rightarrow\ \ddot\theta+\omega^2\sin\theta=0,\qquad \omega^2=g/l\\ &\Rightarrow\ \frac12\dot\theta^2-\omega^2\cos\theta=C=-\omega^2\cos\theta_0\\ &\Rightarrow\ \dot\theta^2=4\omega^2\Big(\sin^2\frac{\theta_0}{2}-\sin^2\frac\theta2\Big)\\ &\Rightarrow\ \frac{d\frac\theta2}{\sqrt{\sin^2\frac{\theta_0}{2}-\sin^2\frac\theta2}}=\omega\,dt \end{aligned}
$$

$\Rightarrow$ $u=\dfrac{\sin\theta/2}{\sin\theta_0/2}$，$k=\sin\dfrac{\theta_0}{2}$ とおくと，

$$
\int_0^u\frac{du'}{\sqrt{(1-u'^2)(1-k^2u'^2)}}=\omega t+\delta
$$

楕円積分 $x=\displaystyle\int_0^u\frac{du'}{\sqrt{(1-u'^2)(1-k^2u'^2)}}$ により，楕円正弦関数 $u=\mathrm{sn}(k,x)$ を定義する。

単振り子の厳密解：$u(t)=\mathrm{sn}(k,\omega t+\delta)$。

周期：

$$
\begin{aligned} &(1-k^2u^2)^{-\frac12}=1+\sum_{n=1}^\infty\frac{(2n-1)!!}{(2n)!!}(ku)^{2n}\\ &\int_0^1\frac{u^{2n}}{\sqrt{1-u^2}}du=\frac{2n-1}{2n}\int_0^1\frac{u^{2(n-1)}}{\sqrt{1-u^2}}du \end{aligned}
$$

したがって

$$
\int_0^1\frac{u^{2n}}{\sqrt{1-u^2}}du=\frac{(2n-1)!!}{(2n)!!}\frac\pi2
$$

$$
\Rightarrow\ T=T_0\Big(1+\sum_{n=1}^\infty\Big[\frac{(2n-1)!!}{(2n)!!}\Big]^2k^{2n}\Big)\qquad\text{円周振り子}
$$

e.g. サイクロイド振り子。サイクロイドの方程式

$$
\begin{cases}x=b(\theta+\sin\theta)\\ y=b(1-\cos\theta)\end{cases}
$$

$$
\begin{aligned} T&=\frac12m(\dot x^2+\dot y^2)=2mb^2\cos^2\frac\theta2\,\dot\theta^2=8m\dot\xi^2,\qquad \text{とおく}\ \xi=b\sin\frac\theta2\\ V&=mgy=mgb(1-\cos\theta)=\frac{2mg}{b}\xi^2\\ \Rightarrow\ L&=8m\dot\xi^2-\frac{2mg}{b}\xi^2\\ \Rightarrow\ &\text{運動方程式}\quad \ddot\xi+\omega^2\xi=0,\qquad \omega=\sqrt{\frac{g}{4b}} \end{aligned}
$$

e.g. ホイヘンスの振り子（サイクロイドを拘束板とする）。

### 3.1　非ホロノミック系の力学

e.g. **簡単な氷そり**

![図 11](/posts/analytical-mechanics-note/fig_11.png)

*図中の表記：冰刀 = 刃（スケートのブレード）、支点 = 支点、速度沿此方向 = 速度はこの方向*

氷そりの下に刃が一枚固定されており，氷上での**運動方向**を規定する。刃の上に一つの支点があり，そこを通る**氷面に垂直な軸**のまわりに回転できる。質量中心はちょうど支点の上にあり，座標は $(x,y,\theta)$ の三つである。

拘束

$$
\frac{dy}{dx}=\tan\theta\qquad\text{または}\qquad \dot x\sin\theta-\dot y\cos\theta=0\qquad\text{非ホロノミック}
$$

$$
T=\frac12m(\dot x^2+\dot y^2)+\frac12J\dot\theta^2,\qquad V=C;\qquad \text{とれる}\ L=T=\frac12m(\dot x^2+\dot y^2)+\frac12J\dot\theta^2
$$

拘束の変分形式：$\sin\theta\,\delta x-\cos\theta\,\delta y=0$。

拘束の作用は **Lagrange の未定乗数**を導入することで，系が受ける**非ポテンシャル力**に置き換えられる。こうして L.E. が得られる

$$
m\ddot x=\lambda\sin\theta,\qquad m\ddot y=-\lambda\cos\theta,\qquad \ddot\theta=0
$$

$\ddot\theta=0$ は，系が等角速度でしか回転できないことを意味する。$\dot\theta=\omega=\text{const}$；もう一度積分して $\theta=\omega t+\theta_0$。

$x$，$y$ 方向の運動方程式から乗数 $\lambda$ を消去する：

$$
\begin{aligned} &\ddot x\cos\theta+\ddot y\sin\theta=0\\ &\frac{d}{dt}(\dot x\cos\theta+\dot y\sin\theta)=\ddot x\cos\theta+\ddot y\sin\theta+(-\dot x\sin\theta+\dot y\cos\theta)\dot\theta \end{aligned}
$$

よって $\dot x\cos\theta+\dot y\sin\theta=v=\text{constant}$ であり，氷そりの刃方向の速さは不変である：

$$
\dot x=v\cos\theta=v\cos(\omega t+\theta_0),\qquad \dot y=v\sin\theta=v\sin(\omega t+\theta_0)
$$

周期 $T=2\pi/\omega$ の等速円運動をする。

e.g. **直立する転がり円板**：一般化座標は 4 個で，$\underset{\text{投影}}{x,y}$，$\underset{\text{方向}}{\theta}$，$\underset{\text{転角}}{\varphi}$ である。

非ホロノミック拘束：

$$
dx-r\cos\theta\,d\varphi=0,\qquad dy-r\sin\theta\,d\varphi=0
$$

組み合わせると

$$
\sin\theta\,dx-\cos\theta\,dy=0,\qquad \cos\theta\,dx+\sin\theta\,dy-r\,d\varphi=0
$$

$\Rightarrow$ 仮想変位は次の方程式を満たす：

$$
\sin\theta\,\delta x-\cos\theta\,\delta y=0,\qquad \cos\theta\,\delta x+\sin\theta\,\delta y-r\,\delta\varphi=0
$$

一般化速度との関係：

$$
\sin\theta\,\dot x-\cos\theta\,\dot y=0,\qquad \cos\theta\,\dot x+\sin\theta\,\dot y-r\dot\varphi=0
$$

系の運動エネルギー

$$
T=\frac12m(\dot x^2+\dot y^2)+\frac12J_1\dot\theta^2+\frac12J_2\dot\varphi^2,\qquad V\triangleq0,\qquad \text{then}\ L=T
$$

![図 12](/posts/analytical-mechanics-note/fig_12.png)

二つの仮想変位の制限式から Lagrange の未定乗数 $\lambda_1$，$\lambda_2$ を導入でき，系の運動方程式が得られる

$$
\begin{aligned} \delta W={}&(-m\ddot x+\lambda_1\sin\theta+\lambda_2\cos\theta)\,\delta x+(-m\ddot y-\lambda_1\cos\theta+\lambda_2\sin\theta)\,\delta y\\ &+(-J_1\ddot\theta)\,\delta\theta+(-J_2\ddot\varphi-\lambda_2r)\,\delta\varphi=0 \end{aligned}
$$

（能動力はゼロ，慣性力のする仕事は 0 であり，Lagrange の未定乗数を導入した）

then $\Rightarrow\theta=\Omega t+\theta_0$，等角速度で回転する。

$$
\left.\begin{aligned}m\ddot x&=\lambda_1\sin\theta+\lambda_2\cos\theta\\ m\ddot y&=-\lambda_1\cos\theta+\lambda_2\sin\theta\end{aligned}\right\} \Rightarrow\begin{cases}\lambda_1=-m\ddot y\cos\theta+m\ddot x\sin\theta\\ \lambda_2=m\ddot x\cos\theta+m\ddot y\sin\theta\end{cases}\qquad J_2\ddot\varphi=-\lambda_2r
$$

$$
\begin{aligned} \lambda_1&=m\frac{d}{dt}(\dot x\sin\theta-\dot y\cos\theta)-m(\dot x\cos\theta+\dot y\sin\theta)\dot\theta=0-mr\dot\varphi\dot\theta\\ \lambda_2&=m\frac{d}{dt}(\dot x\cos\theta+\dot y\sin\theta)+m(\dot x\sin\theta-\dot y\cos\theta)\dot\theta=mr\ddot\varphi \end{aligned}
$$

代入して

$$
\begin{aligned} &(J_2+mr^2)\ddot\varphi=0\ \Rightarrow\ \ddot\varphi=0,\qquad \varphi=\omega t+\varphi_0\\ &v=\dot x\cos\theta+\dot y\sin\theta=r\omega=\text{Const} \end{aligned}
$$

then

$$
\dot x=v\cos\theta=v\cos(\Omega t+\theta_0),\qquad \dot y=v\sin\theta=v\sin(\Omega t+\theta_0) ,
$$

等速円運動である。

e.g. 斜面上の直立する転がり円板（円板面 $\perp$ 斜面）。

ポテンシャルエネルギー $V=-mgx\sin\alpha$ を導入する：

$$
L=\frac12m(\dot x^2+\dot y^2)+\frac12J_1\dot\theta^2+\frac12J_2\dot\varphi^2+mgx\sin\alpha
$$

Lagrange の未定乗数を導入すると，運動方程式は：

$$
\begin{cases} m\ddot x=\lambda_1\sin\theta+\lambda_2\cos\theta+mg\sin\alpha\\ m\ddot y=-\lambda_1\cos\theta+\lambda_2\sin\theta\\ J_1\ddot\theta=0\\ J_2\ddot\varphi=-\lambda_2r \end{cases} \Rightarrow\ \begin{cases} \lambda_1=-m\ddot y\cos\theta+m\ddot x\sin\theta-mg\sin\alpha\sin\theta\\ \lambda_2=m\ddot x\cos\theta-mg\sin\alpha\cos\theta+m\ddot y\sin\theta \end{cases}
$$

![図 49](/posts/analytical-mechanics-note/fig_49.png)

![図 13](/posts/analytical-mechanics-note/fig_13.png)

初期状態を $x=y=0$，$\dot\varphi=0$，$\theta_0=0$（$x$ 方向に沿う）とすると，then

$$
\begin{cases}x=\dfrac{mgr^2}{4\mathcal J_2\Omega^2}\sin\alpha\,(1-\cos2\Omega t)\\[6pt] y=\dfrac{mgr^2}{4\mathcal J_2\Omega^2}\sin\alpha\,(2\Omega t-\sin2\Omega t)\end{cases}
$$

$\Omega\to0$ のとき，$x=\dfrac{mgr^2}{\mathcal J_2}\sin\alpha\dfrac{t^2}{2}$ となり，等加速度運動である。

### 3.2　準座標における L.E.

$f$ 個の一般化座標 $\Rightarrow$ 配位。運動エネルギーを書くとき，通常は $\dot q_k$ で直接与えられるのではなく，次の形の

$$
\omega_s=\sum_{k=1}^fa_{sk}\dot q_k\qquad(\text{}a_{sk}\text{ は一般化座標で与えられる})
$$

線形結合によって与えられる。$\omega_s$：**準速度**（quasi-velocity）。準速度を用いて $\{\dot q_k\}$ を逆に解く：

$$
\dot q_k=\sum_{s=1}^fb_{ks}\omega_s,\qquad (b)=(a)^{-1}
$$

同様に定義する

$$
\underset{\text{準座標の微分}}{d\pi_s}=\sum_{k=1}^fa_{sk}\,dq_k\qquad\text{（ただし一般に積分不可能）}
$$

$\omega_s=\dot\pi_s$。微分式から微分の関係が得られる

$$
\frac{\partial }{\partial \pi_s}=\sum_{k=1}^fb_{ks}\frac{\partial }{\partial q_k}\qquad\text{および}\qquad \frac{\partial }{\partial q_k}=\sum_{s=1}^fa_{sk}\frac{\partial }{\partial \pi_s}
$$

Lagrange の関係 $\frac{\partial \dot q_k}{\partial \omega_s}=\frac{\partial q_k}{\partial \pi_s}$ と同様で，式の簡約に用いる。

理想ホロノミック拘束下の Lagrange：

$$
\frac{d}{dt}\frac{\partial L}{\partial \dot q_k}-\frac{\partial L}{\partial q_k}=Q_k
$$

$$
\overset{\text{準座標}}{\Longrightarrow}\quad \sum_{k=1}^f\frac{d}{dt}\frac{\partial L}{\partial \dot q_k}b_{ks}-\sum_{k=1}^f\frac{\partial L}{\partial q_k}b_{ks}=\sum_{k=1}^fQ_kb_{ks}
$$

$$
\{q,\omega_s,t\}\ \longrightarrow\ \{q,\dot q,t\}\ \xrightarrow{\ L\ }\ \text{Lagrangian}\qquad(\text{まとめて }L^*)
$$

Lagrangian は変わる：

$$
L^*(q,\omega,t)=L\Big(q_k,\sum_{s=1}^fb_{ks}\omega_s,t\Big)\qquad\text{または}\qquad L(q,\dot q,t)=L^*\Big(q_s,\sum_{k=1}^fa_{sk}\dot q_k,t\Big)
$$

![図 50](/posts/analytical-mechanics-note/fig_50.png)

次の式から

$$
\sum_{k=1}^fa_{lk}b_{ks}=\delta_{ls},\qquad \dot a_{lk}=\sum_{r=1}^f\frac{\partial a_{lk}}{\partial q_r}\dot q_r=\sum_{r=1}^f\sum_{m=1}^f\frac{\partial a_{lk}}{\partial q_r}b_{rm}\omega_m\qquad\text{（無 }\partial_t\text{）}
$$

次を得る

$$
\sum_{k=1}^f\frac{d}{dt}\Big(\frac{\partial L}{\partial \dot q_k}\Big)b_{ks}=\frac{d}{dt}\frac{\partial L^*}{\partial \omega_s}+\sum_k\sum_l\sum_r\sum_m\frac{\partial L^*}{\partial \omega_l}\frac{\partial a_{lk}}{\partial q_r}b_{rm}b_{ks}\omega_m
$$

同時に（$L\sim(q,\dot q,t)$）

![図 51](/posts/analytical-mechanics-note/fig_51.png)

then

$$
\sum_{k=1}^f\frac{\partial L}{\partial q_k}b_{ks}=\sum_{k=1}^f\frac{\partial L^*}{\partial q_k}b_{ks}+\sum_k\sum_l\sum_r\sum_m\frac{\partial L^*}{\partial \omega_l}\frac{\partial a_{lr}}{\partial q_k}b_{rm}b_{ks}\omega_m
$$

then

> **【準座標における Lagrange Equation】**
> 
> $$\frac{d}{dt}\Big(\frac{\partial L^*}{\partial \omega_s}\Big)-\frac{\partial L^*}{\partial \pi_s}+\sum_l\sum_m\gamma^l_{ms}\frac{\partial L^*}{\partial \omega_l}\omega_m=P^*_s$$
> 
> $$\gamma^l_{ms}=\sum_k\sum_r\Big(\frac{\partial a_{lk}}{\partial q_r}-\frac{\partial a_{lr}}{\partial q_k}\Big)b_{rm}b_{ks}\quad\text{Boltzmann の三標記号}$$
> 
> $$P^*_s=\sum_kQ_kb_{ks}\quad\text{は準座標における一般化力}$$
>

e.g. 準座標の方法で**簡単な氷そり**を解く。線形非ホロノミック拘束 $\dot x\sin\theta-\dot y\cos\theta=0$。

$$
\text{準速度}\quad \begin{cases} \omega_1=\dot x\sin\theta-\dot y\cos\theta & \text{刃に垂直な方向}\\ \omega_2=\dot x\cos\theta+\dot y\sin\theta & \text{刃の方向}\\ (\omega_3=\dot\theta) \end{cases}
$$

$\Rightarrow$ 対応する**準座標の微分**：

$$
\begin{cases}d\pi_1=dx\sin\theta-dy\cos\theta\\ d\pi_2=dx\cos\theta+dy\sin\theta\end{cases}
$$

$\theta$ は三番目の準座標である。拘束方程式は $\omega_1=0$ または $\delta\pi_1=0$ となる。逆変換

$$
\begin{pmatrix}\dot x\\ \dot y\\ \dot\theta\end{pmatrix}=\begin{pmatrix}\sin\theta&\cos\theta&0\\ -\cos\theta&\sin\theta&0\\ 0&0&1\end{pmatrix}\begin{pmatrix}\omega_1\\ \omega_2\\ \omega_3\end{pmatrix},\qquad \begin{cases}\dot x=\omega_1\sin\theta+\omega_2\cos\theta\\ \dot y=-\omega_1\cos\theta+\omega_2\sin\theta\\ (\dot\theta=\omega_3)\end{cases}
$$

$$
L=\frac12m(\omega_1^2+\omega_2^2)+\frac12J\dot\theta^2
$$

すべての Boltzmann の三標記号 $\gamma^l_{ms}$ は 0 である。運動方程式

$$
\frac{d}{dt}\Big(\frac{\partial L^*}{\partial \omega_s}\Big)-\frac{\partial L^*}{\partial \pi_s}+\sum_l\sum_m\gamma^l_{ms}\frac{\partial L^*}{\partial \omega_l}\omega_m=P^*_s,\qquad P^*_s=\sum_kQ_kb_{ks}
$$

$$
\begin{aligned} &\Downarrow\\ &m\dot\omega_1=\lambda,\qquad m\dot\omega_2=m\frac{d}{dt}(\dot x\cos\theta+\dot y\sin\theta)=0,\qquad J\ddot\theta=0\\ &\Big(\lambda=\sum_k\sum_j\lambda_jB_{jk}b_{k1}=\lambda\big(\sin\theta\cdot\sin\theta+(-\cos\theta)(-\cos\theta)\big)\Big) \end{aligned}
$$

**\# Review**　第二種 L.E.：$\hat E_k(T)=Q_k$，$\hat E_k=\frac{d}{dt}\frac{\partial }{\partial \dot q_k}-\frac{\partial }{\partial q_k}$。系にさらに理想的・非ホロノミックな線形微分拘束が存在する場合，Lagrange の未定乗数法で拘束反力を一般化力 $Q_k$ に取り込める：

$$
\hat E_k(T)=Q_k+\sum_j\lambda_jB_{jk},\qquad \text{線形微分拘束}\ \sum_kB_{jk}\dot q_k=0\quad(j=1,\dots,n\ \text{拘束の個数})\ \#
$$

$\Rightarrow\omega_1=0$ となり，最初の方程式は自明である。拘束方程式と運動方程式の結果は先ほどと同じである。$\omega_2$ を導入すると直交性が保証され，より便利である。

準座標と準速度は時間微分の関係にはないので，

$$
\delta\omega\neq\frac{d}{dt}\delta\pi\qquad\Big(\omega=\frac{d\pi}{dt},\quad \delta\omega=\delta\frac{d\pi}{dt}\Big)
$$

違いを計算してみよう：

$$
\begin{aligned} {*}1\quad&\delta\pi_s=\sum_ka_{sk}\,\delta q_k\ \Rightarrow\ \frac{d}{dt}\delta\pi_s=\sum_ka_{sk}\,\delta\dot q_k+\sum_k\sum_l\frac{\partial a_{sk}}{\partial q_l}\dot q_l\,\delta q_k\\ {*}2\quad&\delta\omega_s=\sum_ka_{sk}\,\delta\dot q_k+\sum_k\sum_l\frac{\partial a_{sk}}{\partial q_l}\dot q_k\,\delta q_l \end{aligned}
$$

$$
\begin{aligned} \frac{d}{dt}\delta\pi_s-\delta\omega_s&=\sum_k\sum_l\sum_r\sum_m\Big(\frac{\partial a_{sk}}{\partial q_l}-\frac{\partial a_{sl}}{\partial q_k}\Big)b_{lm}b_{kr}\,\omega_m\,\delta\pi_r\\ &=\sum_r\sum_m\gamma^s_{mr}\,\omega_m\,\delta\pi_r \end{aligned}
$$

ここでは準速度・準座標の逆変換を用いた。

### 3.3　運動する参照系における L.E.

もとの慣性系（静止系）での位置ベクトルを $\vec r$，運動系の原点の静止系での位置を $\vec r_0$，運動系での位置ベクトルを $\vec r'$ とする：$\vec r=\vec r_0+\vec r'$。

- 静止系での $t$ による微分；

- 運動系での $t$ による微分：$\dfrac{d}{dt}=\dfrac{\tilde d}{dt}+\vec\omega\times$。

$$
\dot{\vec r}=\dot{\vec r}_0+\dot{\vec r}'+\vec\omega\times\vec r'\qquad\text{または}\qquad \vec v=\vec v_0+\vec v'+\vec\omega\times\vec r'
$$

運動エネルギー

$$
\begin{aligned} T&=\frac12m(\vec v_0+\vec v'+\vec\omega\times\vec r')\cdot(\vec v_0+\vec v'+\vec\omega\times\vec r')\\ &=\frac12m\big(v_0^2+v'^2+(\vec\omega\times\vec r')^2+2\vec v_0\cdot\vec v'+2\vec v_0\cdot(\vec\omega\times\vec r')+2\vec v'\cdot(\vec\omega\times\vec r')\big) \end{aligned}
$$

$(\vec\omega\times\vec r')^2=\omega^2r'^2-(\vec\omega\cdot\vec r')^2$，$\vec v_0\cdot(\vec\omega\times\vec r')=-(\vec\omega\times\vec v_0)\cdot\vec r'$ を用いて，運動エネルギーを簡約する

$$
T=\frac12mv_0^2+\frac12mv'^2+\frac12m\big[\omega^2r'^2-(\vec\omega\cdot\vec r')^2\big]+m\vec v_0\cdot\vec v'-m(\vec\omega\times\vec v_0)\cdot\vec r'+m(\vec\omega\times\vec r')\cdot\vec v'
$$

> **【運動系における第二種 Lagrange 方程式】**
> 
> $$\frac{\tilde d}{dt}\Big(\frac{\partial T}{\partial \vec v'}\Big)-\frac{\partial T}{\partial \vec r'}=\vec F'$$
>
> この式はどの系でも成り立つ（第二種 Lagrange），$T=T\big(\vec r(\vec r'),\vec v(\vec r',\vec v'),t\big)$。
>

$$
\begin{aligned} &\Big[m\dot{\vec v}'+m(\vec\omega\times\vec v')+m\frac{d\vec\omega}{dt}\times\vec r'+m\dot{\vec v}_0\Big] -\Big[m\omega^2\vec r'-m(\vec\omega\cdot\vec r')\vec\omega-m(\vec\omega\times\vec v_0)-m(\vec\omega\times\vec v')\Big]=\vec F'\\ &m\dot{\vec v}'=\vec F'-m(\dot{\vec v}_0+\vec\omega\times\vec v_0)+m\big[\omega^2\vec r'-(\vec\omega\cdot\vec r')\vec\omega\big]-2m(\vec\omega\times\vec v')-m\dot{\vec\omega}\times\vec r'\qquad\text{（ニュートンの第二法則の変形）} \end{aligned}
$$

運動方程式は次のようになる

$$
m\vec a'=\vec F'\underbrace{-m\vec a_0}_{\text{(並進)慣性力}}+\underbrace{m\big[\omega^2\vec r'-(\vec\omega\cdot\vec r')\vec\omega\big]}_{-m\vec\omega\times(\vec\omega\times\vec r')\ \text{遠心力}}\underbrace{-2m\vec\omega\times\vec v'}_{\text{コリオリ力}}\underbrace{-m\dot{\vec\omega}\times\vec r'}_{\text{接線方向の慣性力}}
$$

$\vec a_0=\dot{\vec v}_0+\vec\omega\times\vec v_0$：慣性系から見た原点の加速度；$F_{co}=-2m\vec\omega\times\vec v'$：コリオリ力。

![図 14](/posts/analytical-mechanics-note/fig_14.png)

慣性力の形に従って，$T$ の中の対応する部分を書き出し，一つずつ対応させる：

$$
\text{(?)}\quad L=\underbrace{\frac12mv'^2}_{\text{質点の運動エネルギー}}\underbrace{-m\vec a_0\cdot\vec r'}_{\text{並進慣性力のポテンシャルエネルギー}}\underbrace{-\frac12m\big[(\vec\omega\cdot\vec r')^2-\omega^2r'^2\big]}_{\text{遠心ポテンシャル}}+\underbrace{m(\vec\omega\times\vec r')\cdot\vec v'}_{\text{コリオリ力に対応する一般化ポテンシャル関数}}
$$

$$
\begin{aligned} T={}&\frac12mv_0^2+\frac12mv'^2+\frac12m\big[\omega^2r'^2-(\vec\omega\cdot\vec r')^2\big] +m\vec v_0\cdot\vec v'-m(\vec\omega\times\vec v_0)\cdot\vec r'+m(\vec\omega\times\vec r')\cdot\vec v'\\ &m(\vec v_0\cdot\vec v')=m(\vec v_0\cdot\dot{\vec r}')=m\frac{d}{dt}(\vec v_0\cdot\vec r')-m\dot{\vec v}_0\cdot\vec r'\qquad\Big(\frac{d}{dt}(m\vec v_0\cdot\vec r')=m\dot{\vec v}_0\cdot\vec r'+m\vec v_0\cdot\vec v'\Big) \end{aligned}
$$

? Personally,

$$
\begin{aligned} m\vec v_0\cdot\vec v'-m(\vec\omega\times\vec v_0)\cdot\vec r'\ &\Rightarrow\ \text{並進慣性力の一般化ポテンシャル}\\ m(\vec\omega\times\vec r')\cdot\vec v'\ &\Rightarrow\ \text{コリオリ力 \& 接線方向慣性力の一般化ポテンシャル}\\ \frac12m\big[\omega^2r'^2-(\vec\omega\cdot\vec r')^2\big]\ &\Rightarrow\ \text{遠心力のポテンシャルエネルギー}\\ \frac12mv'^2\ &\Rightarrow\ \text{運動エネルギー}\\ \frac12mv_0^2\ &\Rightarrow\ \text{}t\text{ のみに依存} \end{aligned}
$$

e.g. コリオリ力が自由落下に及ぼす影響。

![図 15](/posts/analytical-mechanics-note/fig_15.png)

$$
\dot{\vec v}=\vec g+2\vec v\times\vec\omega\ \Rightarrow\ \begin{cases} \ddot\xi=2\dot\eta\,\omega\sin\varphi\\ \ddot\eta=-2\dot\xi\,\omega\sin\varphi-2\dot\zeta\,\omega\cos\varphi\\ \ddot\zeta=-g+2\dot\eta\,\omega\cos\varphi \end{cases}
$$

$$
\dot\xi(0)=\dot\eta(0)=\dot\zeta(0)=0,\qquad \xi(0)=\eta(0)=0,\qquad \zeta(0)=\zeta_0
$$

方程式から $\Rightarrow$

$$
\dot\xi=2\eta\,\omega\sin\varphi,\qquad \dot\zeta=-gt+2\eta\,\omega\cos\varphi
$$

$\ddot\eta$ の方程式に代入する：

$$
\begin{aligned} \ddot\eta&=-4\omega^2\sin^2\varphi\,\eta+2g\omega\cos\varphi\,t-4\omega^2\cos^2\varphi\,\eta=-4\omega^2\eta+2g\omega\cos\varphi\,t\\ &\ddot\eta+4\omega^2\eta=2g\omega\cos\varphi\,t\\ \eta&=\frac{g\cos\varphi}{2\omega}\Big[t-\frac{\sin(2\omega t)}{2\omega}\Big]\qquad\text{落体は緯線に沿って東へずれる} \end{aligned}
$$

代入し直すと

$$
\begin{aligned} \xi&=\frac14g\sin2\varphi\Big(t^2-\frac{1-\cos2\omega t}{2\omega^2}\Big)\\ \zeta&=\zeta_0-\frac12gt^2+\frac12g\cos^2\varphi\Big(t^2-\frac{1-\cos2\omega t}{2\omega^2}\Big) \end{aligned}
$$

通常の落体運動では $\omega t\ll1$（$\omega\sim10^{-4}\,\mathrm s^{-1}$，$t\ll10^3\,\mathrm s$）であり，then

$$
\begin{aligned} \xi&=\frac1{12}g\omega^2t^4\sin2\varphi\\ \eta&=\frac13g\omega t^3\cos\varphi\\ \zeta&=\zeta_0-\frac12gt^2\Big[1-\frac13(\omega t)^2\cos^2\varphi\Big] \end{aligned}
$$

$\omega t\ll1$ は観測しにくい $\to$ 効果を得るには長時間の積算が必要である。

e.g. **フーコー振り子**。振り子のおもりは拘束 $\xi^2+\eta^2+\zeta^2-l^2=0$ を受ける。微分すると，仮想変位は次の方程式を満たす

$$
\xi\,\delta\xi+\eta\,\delta\eta+\zeta\,\delta\zeta=0,\qquad \xi\dot\xi+\eta\dot\eta+\zeta\dot\zeta=0\quad\text{線形拘束}
$$

拘束の制限を解除するため Lagrange の未定乗数 $\lambda$ を導入すると，運動方程式は

$$
\begin{aligned} \ddot\xi&=2\dot\eta\,\omega\sin\varphi+\lambda\xi\\ \ddot\eta&=-2\dot\xi\,\omega\sin\varphi-2\dot\zeta\,\omega\cos\varphi+\lambda\eta\\ \ddot\zeta&=-g+2\dot\eta\,\omega\cos\varphi+\lambda\zeta \end{aligned}
$$

ここで支点を原点にとると，平衡位置は $(0,0,-l)$ である。

振り子は平衡位置の近くで微小振動する。$\xi$ と $\eta$ は $l$ に比べて一次の微小量なので $l^2-\zeta^2$ は二次の微小量であり，また $l-\zeta\sim2l$ なので $l+\zeta$ は二次の微小量である。したがって $\dot\zeta$ と $\ddot\zeta$ はいずれも二次の微小量となる。

第三式から $\lambda(-l)+(-g)=0\Rightarrow\lambda=-g/l$。

$$
\ddot\xi-2\Omega\dot\eta+\omega_0^2\xi=0,\qquad \ddot\eta+2\Omega\dot\xi+\omega_0^2\eta=0;\qquad \omega_0^2=g/l,\quad \Omega=\omega\sin\varphi
$$

複素関数 $z(t)=\xi(t)+i\eta(t)$ にまとめると：

$$
\ddot z+2i\Omega\dot z+\omega_0^2z=0
$$

一般解

$$
z(t)=C_1e^{-i(\Omega+\omega')t}+C_2e^{-i(\Omega-\omega')t},\qquad \omega'=\sqrt{\omega_0^2+\Omega^2}
$$

$z(0)=Ae^{i\theta}$，$\dot z(0)=0$ とおくと，then

$$
\begin{aligned} \xi(t)&=A\Big[\cos(\omega't)\cos(\Omega t-\theta)+\frac{\Omega}{\omega'}\sin(\omega't)\sin(\Omega t-\theta)\Big]\\ \eta(t)&=A\Big[-\cos(\omega't)\sin(\Omega t-\theta)+\frac{\Omega}{\omega'}\sin(\omega't)\cos(\Omega t-\theta)\Big] \end{aligned}
$$

### 3.4　散逸関数を含む Lagrange Equation

線形の粘性抵抗力 $\vec f=-k\dot{\vec r}$。$N$ 質点の力学系に対して，**Rayleigh の散逸関数**（Rayleigh dissipation function） $\mathcal F$ を導入する：

$$
\mathcal F=\frac12\sum_{i=1}^Nk_i\dot{\vec r}_i^{\,2},\qquad \text{明らかに}\quad \vec f_i=-\frac{\partial \mathcal F}{\partial \dot{\vec r}_i}
$$

古典的な Lagrange の関係を用いて，粘性抵抗力の一般化力を証明できる：

$$
\underset{\text{一般化力}}{Q'_k}=\sum_{i=1}^N\vec f_i\cdot\frac{\partial \vec r_i}{\partial q_k}=-\sum_{i=1}^N\frac{\partial \mathcal F}{\partial \dot{\vec r}_i}\cdot\frac{\partial \dot{\vec r}_i}{\partial \dot q_k}=-\frac{\partial \mathcal F}{\partial \dot q_k}
$$

散逸関数の物理的意味を議論する。系が**定常**，すなわち運動エネルギーが**一般化速度の斉二次式**であるならば，次が証明できる

$$
\begin{aligned} \sum_{k=1}^f\frac{d}{dt}\Big(\frac{\partial T}{\partial \dot q_k}\Big)\dot q_k-\sum_{k=1}^f\frac{\partial T}{\partial q_k}\dot q_k &=\frac{d}{dt}\Big(\sum_{k=1}^f\frac{\partial T}{\partial \dot q_k}\dot q_k\Big)-\sum_{k=1}^f\Big(\frac{\partial T}{\partial \dot q_k}\ddot q_k+\frac{\partial T}{\partial q_k}\dot q_k\Big)\\ &=\frac{d}{dt}(2T)-\frac{dT}{dt}=\frac{dT}{dt} \end{aligned}
$$

運動エネルギーの構造の復習

拘束が定常で，理想的かつホロノミックであり，粘性力を除く能動力がすべてポテンシャル力で，ポテンシャルエネルギーが時間を含まないとき，

$$
\sum_k^f\frac{\partial V}{\partial q_k}\dot q_k=\frac{dV}{dt}\qquad\Big(\frac{\partial V}{\partial t}=0\Big)
$$

系が定常であれば，Rayleigh の散逸関数も一般化速度の斉二次式であり，

$$
\sum_k\frac{\partial \mathcal F}{\partial \dot q_k}\dot q_k=2\mathcal F
$$

**二つの条件を同時に満たす**とき，系の L.E. は

$$
\begin{aligned} &\frac{d}{dt}\Big(\frac{\partial T}{\partial \dot q_k}\Big)-\frac{\partial T}{\partial q_k}+\frac{\partial V}{\partial q_k}=-\frac{\partial \mathcal F}{\partial \dot q_k}\\ &\sum_k\dot q_k\Big(\frac{d}{dt}\Big(\frac{\partial T}{\partial \dot q_k}\Big)-\frac{\partial T}{\partial q_k}+\frac{\partial V}{\partial q_k}\Big)=-\sum_k\frac{\partial \mathcal F}{\partial \dot q_k}\dot q_k\\ &\Downarrow\\ &\frac{dE}{dt}=-2\mathcal F \end{aligned}
$$

したがって，散逸関数の 2 倍は単位時間あたりに系が失う力学的エネルギーである。

e.g. 二自由度の力学系

$$
T=\frac12(\dot q_1^2+\dot q_2^2),\qquad V=\frac12(\omega_{01}^2q_1^2+\omega_{02}^2q_2^2)
$$

弱い減衰のもとでの系の運動を求めよう。散逸関数：

$$
\mathcal F=h_{11}\dot q_1^2+2h_{12}\dot q_1\dot q_2+h_{22}\dot q_2^2
$$

$$
\begin{aligned} \Rightarrow\ &\text{L.E.}\quad \frac{d}{dt}\Big(\frac{\partial L}{\partial \dot q_k}\Big)-\frac{\partial L}{\partial q_k}=-\frac{\partial \mathcal F}{\partial \dot q_k}\\ \Rightarrow\ &\begin{cases}\ddot q_1+\omega_{01}^2q_1+2h_{11}\dot q_1+2h_{12}\dot q_2=0\\ \ddot q_2+\omega_{02}^2q_2+2h_{22}\dot q_2+2h_{12}\dot q_1=0\end{cases}\\ \Rightarrow\ &\text{特解}\quad q_i=A_ie^{i\omega t} \end{aligned}
$$

得られる

$$
\begin{cases}(\omega_{01}^2+2i\omega h_{11}-\omega^2)A_1+2i\omega h_{12}A_2=0\\ 2i\omega h_{12}A_1+(\omega_{02}^2+2i\omega h_{22}-\omega^2)A_2=0\end{cases}
$$

非自明解をもつ条件：

$$
(\omega^2-2i\omega h_{11}-\omega_{01}^2)(\omega^2-2i\omega h_{22}-\omega_{02}^2)+4h_{12}^2\omega^2=0
$$

$\omega_1=\omega_{01}+ih_{11}$，$\omega_2=\omega_{02}+ih_{22}$ を得る。then

$$
\begin{aligned} q_1(t)&=A(\omega_{01}^2-\omega_{02}^2)e^{-h_{11}t}e^{i\omega_{01}t}+iB\omega_{02}e^{-h_{22}t}e^{i\omega_{02}t}\\ q_2(t)&=B(\omega_{02}^2-\omega_{01}^2)e^{-h_{22}t}e^{i\omega_{02}t}+iA\omega_{01}e^{-h_{11}t}e^{i\omega_{01}t} \end{aligned}
$$

Rayleigh の散逸関数は一般化速度の斉二次式である。より一般の場合：

$$
\vec f_i=-k_i\underbrace{\phi_i(v_i)\frac{\vec v_i}{v_i}}_{\text{$\vec v_i$ と逆向きで，$|\vec v_i|$ に依存}}
$$

対応する一般化力

$$
\begin{aligned} Q'_k&=-\sum_ik_i\phi_i(v_i)\frac{\vec v_i}{v_i}\cdot\frac{\partial \vec r_i}{\partial q_k}=-\sum_ik_i\phi_i(v_i)\frac{\vec v_i}{v_i}\cdot\frac{\partial \dot{\vec r}_i}{\partial \dot q_k}\\ &=-\sum_ik_i\phi_i(v_i)\frac{\partial v_i}{\partial \dot q_k}=-\frac{\partial }{\partial \dot q_k}\sum_ik_i\int_0^{v_i}\phi_i(u)\,du \end{aligned}
$$

![図 16](/posts/analytical-mechanics-note/fig_16.png)

Lurie（路里叶）は散逸関数を一般化して，**Lurie の散逸関数**とした：

$$
\Phi=\sum_ik_i\int_0^{v_i}\phi_i(u)\,du,\qquad Q'_k=-\frac{\partial \Phi}{\partial \dot q_k}
$$

$$
\text{ポテンシャルエネルギー}\ \xrightarrow{\ \text{}q_i\text{ で偏微分}\ }\ \text{ポテンシャル力（一般化力）};\qquad \text{散逸関数}\ \xrightarrow{\ \text{}\dot q_i\text{ で偏微分}\ }\ \text{粘性力（一般化力）}
$$

同様に，**定常な Lagrangian**（$\dot q$ の二次斉次式）をもつ**時間を含まない力学系**について証明できる：

$$
\frac{dE}{dt}=-\sum_k\dot q_k\frac{\partial \Phi}{\partial \dot q_k}
$$

$\Phi$ が一般化速度の斉 $m$ 次式であるならば，

$$
\frac{dE}{dt}=-m\Phi;\qquad m=1\ \text{クーロン摩擦},\qquad m=2\ \text{線形減衰}
$$

### 3.5　打撃運動の L.E.

巨大で短時間の外力の作用：配位は変わらず，速度や運動量が有限量だけ変化する。

L.E. の体系における記述：$\Delta t$ の間に巨大な一般化力 $Q_k$ を受ける。打撃の力積

$$
I_k=\int_t^{t+\Delta t}Q_k\,dt
$$

$$
\begin{aligned} &\text{L.E.}\quad \frac{d}{dt}\Big(\frac{\partial L}{\partial \dot q_k}\Big)-\frac{\partial L}{\partial q_k}=Q_k\\ &\int_t^{t+\Delta t}\ \Rightarrow\ \frac{\partial L}{\partial \dot q_k}\Big|_t^{t+\Delta t}-\int_t^{t+\Delta t}\underbrace{\frac{\partial L}{\partial q_k}}_{\text{有限}}dt=\int_t^{t+\Delta t}Q_k\,dt\\ &\Rightarrow\ \Delta p_k=I_k,\qquad p_k=\frac{\partial L}{\partial \dot q_k}\ \text{一般化運動量} \end{aligned}
$$

**例：二重振り子への打撃**。打撃後の状態を求める。

![図 17](/posts/analytical-mechanics-note/fig_17.png)

$$
x_2=l_1\sin\theta_1+l_2\sin\theta_2,\qquad y_2=l_1\cos\theta_1+l_2\cos\theta_2
$$

$$
T=\frac12m_1l_1^2\dot\theta_1^2+\frac12m_2\big[l_1^2\dot\theta_1^2+l_2^2\dot\theta_2^2+2l_1l_2\cos(\theta_1-\theta_2)\dot\theta_1\dot\theta_2\big]
$$

$$
\begin{aligned} p_1&=\frac{\partial T}{\partial \dot\theta_1}=(m_1l_1^2+m_2l_1^2)\dot\theta_1+m_2l_1l_2\cos(\theta_1-\theta_2)\dot\theta_2\\ p_2&=\frac{\partial T}{\partial \dot\theta_2}=m_2l_1l_2\cos(\theta_1-\theta_2)\dot\theta_1+m_2l_2^2\dot\theta_2 \end{aligned}
$$

打撃点 $x'=l_1\sin\theta_1+l_2x\sin\theta_2$，

$$
\begin{aligned} I_1&=(-I)\frac{\partial x'}{\partial \theta_1}=-Il_1\cos\theta_1\\ I_2&=(-I)\frac{\partial x'}{\partial \theta_2}=-Il_2x\cos\theta_2 \end{aligned}
$$

then $\Delta p_1=-Il_1\cos\theta_1$，$\Delta p_2=-Il_2x\cos\theta_2$。初期状態は $\theta_1=\theta_2=0$，$p_1=p_2=0$：

$$
\begin{cases}(m_1+m_2)l_1^2\dot\theta_1+m_2l_1l_2\dot\theta_2=-Il_1=p_1'\\ m_2l_1l_2\dot\theta_1+m_2l_2^2\dot\theta_2=-Il_2x=p_2'\end{cases}
$$

したがって

$$
\dot\theta_1=-\frac{(1-x)I}{m_1l_1},\qquad \dot\theta_2=\frac{[m_2(1-x)-m_1x]I}{m_1m_2l_2}
$$

### 3.6　Lagrange 力学の逆問題

Q：運動方程式が先にわかっているとき，逆に Lagrange 量を決定できるか？

自由度 $f$，運動方程式が与えられているとする

$$
\sum_{k=1}^fA_{sk}(q,\dot q,t)\ddot q_k+B_s(q,\dot q,t)=0,\qquad\text{すなわち}\quad \mathbf A\ddot{\vec q}+\vec B=0
$$

> **【Thm（R. M. Santilli）】**
>
> $\hat E_k(L)=0$ をもつ L.E. となるための条件（理想ホロノミック拘束下の保存系の L.E.；対応する Lagrangian を見つけられる）：
> 
> $$\begin{aligned} &A_{sk}=A_{ks},\qquad \frac{\partial A_{sm}}{\partial \dot q_k}=\frac{\partial A_{km}}{\partial \dot q_s}\\ &\frac{\partial B_s}{\partial \dot q_k}+\frac{\partial B_k}{\partial \dot q_s}=2\Big[\frac{\partial }{\partial t}+\sum_{m=1}^f\dot q_m\frac{\partial }{\partial q_m}\Big]A_{sk}\\ &\frac{\partial B_s}{\partial q_k}-\frac{\partial B_k}{\partial q_s}=\frac12\Big[\frac{\partial }{\partial t}+\sum_{m=1}^f\dot q_m\frac{\partial }{\partial q_m}\Big]\Big(\frac{\partial B_s}{\partial \dot q_k}-\frac{\partial B_k}{\partial \dot q_s}\Big) \end{aligned}$$
>

ただし $L$ は一意ではなく，必ずしも運動ポテンシャルの意味をもつとも限らない。

Lagrangian を構成する方法を議論する。Lagrangian $L$ がすでに見つかったと仮定する：

$$
\sum_{k=1}^f\frac{\partial^2L}{\partial\dot q_s\partial\dot q_k}\ddot q_k+\sum_{k=1}^f\frac{\partial^2L}{\partial\dot q_s\partial q_k}\dot q_k+\frac{\partial^2L}{\partial\dot q_s\partial t}-\frac{\partial L}{\partial q_s}=0\qquad(s=1,2,\dots,f)
$$

（$\frac{d}{dt}\big(\frac{\partial L}{\partial \dot q_s}\big)$ を展開した）

運動方程式 $\mathbf A\ddot{\vec q}+\vec B=0$，すなわち $\sum_kA_{sk}\ddot q_k+B_s=0$。$A(q,\dot q,t)$，$B(q,\dot q,t)$ は既知で，$L=K+\vec D\cdot\dot{\vec q}+C$ における $K,D,C$ を求める。then

$$
\begin{cases}A_{sk}=\dfrac{\partial^2L}{\partial\dot q_s\partial\dot q_k}\\[2ex] B_s=\displaystyle\sum_k\frac{\partial^2L}{\partial\dot q_s\partial q_k}\dot q_k+\frac{\partial^2L}{\partial\dot q_s\partial t}-\frac{\partial L}{\partial q_s}\end{cases}
$$

この形の Lagrangian を試してみる（独立変数に注意）：

$$
L(q,\dot q,t)=K(q,\dot q,t)+\sum_{s=1}^fD_s(q,t)\dot q_s+C(q,t)
$$

これを代入し戻すと，次が得られる

![図 52](/posts/analytical-mechanics-note/fig_52.png)

第 (1) 式から $K$ が求まる。$D_s$ の項を求めるため，第 (2) 式を $\dot q_r$ で微分すると，

$$
\frac{\partial D_s}{\partial q_r}-\frac{\partial D_r}{\partial q_s}=\frac{\partial B_s}{\partial \dot q_r}-\Big[\frac{\partial }{\partial t}+\sum_{i=1}^f\dot q_i\frac{\partial }{\partial q_i}\Big]\frac{\partial^2K}{\partial\dot q_s\partial\dot q_r}+\frac{\partial^2K}{\partial q_s\partial\dot q_r}-\frac{\partial^2K}{\partial\dot q_s\partial q_r}
$$

$B$ は既知で，$K$ は $A$ から解ける；右辺はすべて既知なので，$D_s$ が解ける。係数の対称性を利用して，式は次のように簡約できる

$$
\frac{\partial D_s}{\partial q_r}-\frac{\partial D_r}{\partial q_s}=\frac12\Big(\frac{\partial B_s}{\partial \dot q_r}-\frac{\partial B_r}{\partial \dot q_s}\Big)+\Big(\frac{\partial^2K}{\partial q_s\partial\dot q_r}-\frac{\partial^2K}{\partial\dot q_s\partial q_r}\Big)\equiv Z_{sr}
$$

もとの方程式に代入し戻すと

$$
\frac{\partial C}{\partial q_s}=\frac{\partial D_s}{\partial t}-B_s-\frac{\partial K}{\partial q_s}+\frac{\partial^2K}{\partial\dot q_s\partial t}+\sum_{r=1}^f\Big[\frac{\partial^2K}{\partial q_s\partial\dot q_r}+\frac12\Big(\frac{\partial B_s}{\partial \dot q_r}-\frac{\partial B_r}{\partial \dot q_s}\Big)\Big]\dot q_r\equiv W_s
$$

右辺はすべて既知なので，$C$ が求まる。これにより $K,D,C$ の表式が得られる：

$$
K(q,\dot q,t)=\sum_s\sum_r\dot q_s\int_0^1d\tau\Big\{\int_0^1d\tau'\,A_{sr}(q,\tau'\dot q,t)\,\dot q_r\Big\}(q,\tau\dot q,t)
$$

全体は $(q,\dot q,t)$ の関数であり，$\dot q$ の部分を $\tau\dot q$ に置き換える。

$$
\begin{aligned} D_s(q,t)&=\sum_rq_r\int_0^1\tau\,Z_{sr}(\tau q,t)\,d\tau\\ C(q,t)&=\sum_sq_s\int_0^1W_s(\tau q,t)\,d\tau \end{aligned}
$$

**例 3.6.1**　ある力学系の運動方程式が

$$
\sum_r\underbrace{c_{sr}(t)}_{A_{sr}}\ddot q_r+\underbrace{\sum_r\dot c_{sr}(t)\dot q_r+\sum_ra_{sr}q_r}_{B_s}=0
$$

であるとする。ただし $a_{sr}=a_{rs}$，$c_{rs}=c_{sr}$。これを Lagrange 形式で書け。

Lagrangian が存在する条件を満たすことは容易にわかる。$\dfrac{\partial^2K}{\partial\dot q_s\partial\dot q_r}=c_{sr}(t)$ から

$$
K=\sum_s\sum_r\dot q_s\int_0^1d\tau\Big\{\int_0^1d\tau'\,c_{sr}(t)\,\dot q_r\Big\}(\tau\dot q,t)=\frac12\sum_s\sum_rc_{sr}(t)\dot q_s\dot q_r
$$

$B_s$ と $K$ から $Z_{sr}=0$ が容易に得られ，したがって $D_s=0$。

$$
W_s=-B_s+\frac{\partial^2K}{\partial\dot q_s\partial t}=-\sum_r\dot c_{sr}(t)\dot q_r-\sum_ra_{sr}q_r+\sum_r\dot c_{sr}(t)\dot q_r=-\sum_ra_{sr}q_r
$$

したがって

$$
C=\sum_sq_s\int_0^1W_s(\tau q,t)\,d\tau=-\frac12\sum_{s=1}^f\sum_{r=1}^fa_{sr}(t)\,q_sq_r
$$

これより次が得られる

$$
L=K+\vec D\cdot\dot{\vec q}+C=\frac12\sum_s\sum_rc_{sr}(t)\dot q_s\dot q_r-\frac12\sum_s\sum_ra_{sr}\,q_sq_r
$$

e.g. $\ddot q+\gamma\dot q+\omega^2q=0$，$\gamma>0$ の Lagrange 形式。

Lagrangian の存在条件を満たさないが，因子を付け加えることができる：

$$
e^{\gamma t}\ddot q+e^{\gamma t}\gamma\dot q+e^{\gamma t}\omega^2q=0
$$

then $A_{sk}=A_{ks}$ ，$\frac{\partial A_{sm}}{\partial \dot q_k}=\frac{\partial A_{km}}{\partial \dot q_s}$ ，

![図 53](/posts/analytical-mechanics-note/fig_53.png)

$\dfrac{\partial^2K}{\partial\dot q^2}=e^{\gamma t}$ から $K=\frac12e^{\gamma t}\dot q^2$，

$$
\frac{\partial C}{\partial q}-\frac{\partial D}{\partial t}=-B+\frac{\partial^2K}{\partial\dot q\partial t}=-e^{\gamma t}\omega^2q
$$

$D=0$，$C=-\frac12e^{\gamma t}q^2$ を得る。よって

$$
L=\frac12e^{\gamma t}(\dot q^2-\omega^2q^2)
$$

この Lagrangian はもはや運動ポテンシャルの意味をもたない。

### 3.7　相対論的粒子の Lagrangian

特殊相対論では：

$$
m\dot{\vec v}=\vec F\ \Rightarrow\ \frac{d}{dt}\Big(\frac{m_0\vec v}{\sqrt{1-(v/c)^2}}\Big)=\vec F
$$

ここから $L$ を構成して，$\dfrac{d}{dt}\frac{\partial L}{\partial \vec v}-\frac{\partial L}{\partial \vec r}=\vec F$ を満たすようにする。この二つの方程式について，$L$ は $\vec r$ を陽に含まないと考えてよく，

$$
\vec P=\frac{m_0\vec v}{\sqrt{1-v^2/c^2}}=\frac{\partial L}{\partial \vec v}
$$

then

$$
L=\vec v\cdot\int_0^1\frac{m_0\tau\vec v\,d\tau}{\sqrt{1-(\tau v/c)^2}}=-m_0c^2\sqrt{1-(v/c)^2}
$$

これが相対論的粒子の Lagrangian である：

$$
L=-m_0c^2\sqrt{1-\frac{v^2}{c^2}}\ \approx\ \frac12m_0v^2-m_0c^2
$$

低速では運動エネルギー $T$ と定数だけ異なる；高速では $T=m_0c^2\Big(\dfrac1{\sqrt{1-v^2/c^2}}-1\Big)$。

自由粒子に対しては，エネルギーは

$$
E=\vec P\cdot\vec v-L=\frac{m_0c^2}{\sqrt{1-v^2/c^2}}
$$

## Chap. 4　変分原理の積分形式——最小作用の原理

**汎関数**（functional） $J[y]$：関数 $y$ の形に応じて異なる値をとる。汎関数：曲線の空間 $\to$ 実数の集合。

汎関数の定義域は無限次元空間（曲線の空間）である：関数 $\to$ 数。$(t_0,t_1)$ の中で $y(t)$ はすべて独立で，座標は一つである。

e.g. 二点間の道のりの長さ。大地を曲面 $z=z(x,y)$ とみなすと，$A$ から $B$ へは異なる $y=y(x)$ が存在する。

![図 18](/posts/analytical-mechanics-note/fig_18.png)

経路の長さ：

$$
J[y]=\int_{x_0}^{x_1}\sqrt{1+\Big(\frac{dy}{dx}\Big)^2+\Big(\frac{\partial z}{\partial x}+\frac{\partial z}{\partial y}\frac{dy}{dx}\Big)^2}\,dx
$$

$$
y\ \text{形式}\ \xrightarrow[\text{写像}]{\ J\ }\ \text{長さの値}\qquad\text{関数 }y\Rightarrow\text{ は一本の経路を表す}
$$

問うことができる：極値は？最大値・最小値は？

### 4.1　汎関数の極値問題

$$
J[y]=\int_{x_0}^{x_1}\mathcal F(y,y',x)\,dx,\qquad y'=\frac{dy}{dx}
$$

$y$ はベクトル $(y_1,\dots,y_k)$ でもよい。

積分の下限 $x_0$ は固定し，上限についてはひとまず要求しないことにする。変分：

![図 54](/posts/analytical-mechanics-note/fig_54.png)

微分と変分は順序を交換できる。

$J$ がある特定の関数形 $\overset{*}{y}(x)$ で**極値**をとるならば，**必要条件** $\delta J=0$ が成り立つ。

異なる $x$ では $\delta y$ は独立であり，$\delta J=0$ は積分限界上と積分内の各点での変分がいずれもゼロであることを要求する。後者から次が得られる

$$
\frac{d}{dx}\frac{\partial \mathcal F}{\partial y_k'}-\frac{\partial \mathcal F}{\partial y_k}=0\qquad\text{L.\ Euler 方程式}
$$

**《方法》**　# 変分とは汎関数の微分である

$$
\Phi(\gamma+h)-\Phi(\gamma)=F+R
$$

![図 19](/posts/analytical-mechanics-note/fig_19.png)

- $F$ は $h$ に線形に依存する（線形部分）：有限次元の線形 $\sum_{i=1}^nA_i h_i$；無限次元の線形

$$
\sum_{t_i}A_{t_i}h_{t_i}\ \xrightarrow{\ t_i\ \text{連続}\ }\ \int_{t_0}^{t_1}A(h,\gamma)\cdot h(t)\,dt=F(h,\gamma)
$$

（$A$ が $F$ の線形性を決める）

- $R(h,\gamma)=O(h^2)$，すなわち when $|h|<\varepsilon$，$\big|\frac{dh}{dt}\big|<\varepsilon$ のとき，$|R|< C\varepsilon^2$。

このとき，汎関数 $\Phi$ は微分可能であり，$F(h)$ の線形部分を**微分**または**変分** $\delta\Phi$ と呼ぶ。

**停留曲線**（stationary curve） $\gamma$：すべての $h$ に対して $\delta\Phi=0$ or $F(h,\gamma)=0$ となるような曲線（変分が 0）。

> **【Thm（停留曲線 $\Leftrightarrow$ L. Euler 方程式）】**
>
> $\gamma:x=x(t)$ が $\Phi(\gamma)=\int_{t_0}^{t_1}L(x,\dot x,t)\,dt$ の，$x(t_0)=x_0$，$x(t_1)=x_1$ の二点を通る曲線の間での停留曲線であることは
> 
> $$\Longleftrightarrow\quad x(t)\ \text{を満たす}\ \frac{d}{dt}\Big(\frac{\partial L}{\partial \dot x}\Big)-\frac{\partial L}{\partial x}=0\qquad\text{（L.\ Euler 方程式）}$$
>

汎関数 $\Phi(\gamma)=\int_{t_0}^{t_1}L(x(t),\dot x(t),t)\,dt$ を定義する。これは微分可能である。$\gamma=\{(t,x):x=x(t),\ t_0\le t\le t_1\}$ は $x(t)$ を方程式とする曲線；$L(a,b,c)$ は三変数の微分可能な関数である。

$$
\begin{aligned} \Phi(\gamma+h)-\Phi(\gamma)&=\int_{t_0}^{t_1}\big[L(x+h,\dot x+\dot h,t)-L(x,\dot x,t)\big]dt\\ &=\int_{t_0}^{t_1}\Big(\frac{\partial L}{\partial x}h+\frac{\partial L}{\partial \dot x}\dot h\Big)dt+O(h^2)=F(h)+R \end{aligned}
$$

$$
F(h)=\int_{t_0}^{t_1}\Big(\frac{\partial L}{\partial x}h+\frac{\partial L}{\partial \dot x}\dot h\Big)dt\qquad\text{Q：}h\text{ に線形依存するか？}
$$

部分積分

$$
F(h)=\int_{t_0}^{t_1}\frac{\partial L}{\partial x}h\,dt-\int_{t_0}^{t_1}h\frac{d}{dt}\Big(\frac{\partial L}{\partial \dot x}\Big)dt+h\frac{\partial L}{\partial \dot x}\Big|_{t_0}^{t_1}
$$

これも線形である：$\int_{t_0}^{t_1}\big[\delta(t-t_1)-\delta(t-t_0)\big]\frac{\partial L}{\partial \dot x}h\,dt$ に相当する。

$(t_0,x_0)$，$(t_1,x_1)$ を通る停留曲線：

$$
F(h)=\int_{t_0}^{t_1}\Big[\frac{\partial L}{\partial x}-\frac{d}{dt}\Big(\frac{\partial L}{\partial \dot x}\Big)\Big]h\,dt+0\qquad(h(t_0)=h(t_1)=0)
$$

$h$ は任意なので，then $\frac{\partial L}{\partial x}-\frac{d}{dt}\big(\frac{\partial L}{\partial \dot x}\big)=0$。

$L(a,b,c)=\sqrt{1+b^2}$ とすると，$\Phi(\gamma)$ は曲線の長さである。

e.g. 長さの停留曲線は直線である。

$$
L=\sqrt{1+\dot x^2},\qquad \frac{\partial L}{\partial x}=0,\qquad \frac{\partial L}{\partial \dot x}=\frac{\dot x}{\sqrt{1+\dot x^2}}
$$

$$
\begin{aligned} \text{L.\ Euler 方程式}\ &\Rightarrow\ \frac{\partial L}{\partial x}-\frac{d}{dt}\Big(\frac{\partial L}{\partial \dot x}\Big)=0\ \Rightarrow\ \frac{d}{dt}\Big(\frac{\partial L}{\partial \dot x}\Big)=0\ \Rightarrow\ \frac{\dot x}{\sqrt{1+\dot x^2}}=\mathrm{Const}\\ \dot x&=c_1,\qquad x=c_1t+c_2\quad\text{直線} \end{aligned}
$$

$n$ 次元空間のパラメータ曲線（$n$ 個の「座標」）に拡張できる：$\gamma=\{(x_1,x_2,\dots,x_n,t),\ x_i=x_i(t),\ t\in[t_0,t_1]\}$。

![図 20](/posts/analytical-mechanics-note/fig_20.png)

汎関数は $\Phi(\gamma)=\int_{t_0}^{t_1}L(\vec x,\dot{\vec x},t)\,dt$ となり，$(t_0,\vec x_0)$，$(t_1,\vec x_1)$ を通る停留曲線は次を満たす

$$
\frac{d}{dt}\frac{\partial L}{\partial \dot{\vec x}}-\frac{\partial L}{\partial \vec x}=0
$$

$n$ 個の二階方程式：

$$
\frac{d}{dt}\Big(\frac{\partial L}{\partial \dot x_1},\frac{\partial L}{\partial \dot x_2},\dots,\frac{\partial L}{\partial \dot x_n}\Big)-\Big(\frac{\partial L}{\partial x_1},\frac{\partial L}{\partial x_2},\dots,\frac{\partial L}{\partial x_n}\Big)=0
$$

（前者は $\ddot x,\dot x,x,t$ を含み，後者は $\dot x,x,t$ を含む。）$\vec x(t_0)=\vec x_0$，$\vec x(t_1)=\vec x_1$ により，$2n$ 個の方程式で決まる。

曲線 $\gamma$ がある汎関数の停留曲線であることは**座標の選び方によらない**。e.g. デカルト座標系と極座標系での曲線長の汎関数。

**《分析》**　変分：

![図 55](/posts/analytical-mechanics-note/fig_55.png)

$y_k(x_0)$ は既知で，$x_0$ の端点は確定しており，$\delta y_k|_{x_0}=0$：

$$
\sum_{k=1}^n\frac{\partial \mathcal F}{\partial y_k'}\delta y_k\Big|_{x_1}+\mathcal F\big|_{x_1}\delta x_1=0
$$

独立に変化する $\delta x_1$ が余分に現れるので，then 境界条件を決めるために付加条件を加える必要がある。

e.g. 1$x_1$ の端点が確定している。

ときには $y(x)$ に制限を課した上で汎関数の極値を求める（多変数関数の条件付き極値 $\to$ 無限変数）：**Lagrange の未定乗数法**。

$$
\text{拘束：}\int_{x_0}^{x_1}G(y,x)\,dx=0\qquad(\Psi(\gamma)=0)
$$

$$
\text{変分：}\quad G\big|_{x_1}\delta x_1+\int_{x_0}^{x_1}\sum_{k=1}^n\frac{\partial G}{\partial y_k}\delta y_k\,dx=0\qquad(\times\lambda)
$$

（変分座標 $\delta y_k$ に対する拘束）

$$
\Rightarrow\ \frac{d}{dx}\frac{\partial \mathcal F}{\partial y_k'}-\frac{\partial \mathcal F}{\partial y_k}-\lambda\frac{\partial G}{\partial y_k}=0
$$

（$\delta y_k$ の係数，$\delta x_1$ は含まない）：対応する L. Euler 方程式は上の式である。積分上限が与える境界条件

$$
(\mathcal F+\lambda G)\big|_{x_1}\delta x_1+\sum_{k=1}^n\frac{\partial \mathcal F}{\partial y_k'}\delta y_k\Big|_{x_1}=0
$$

（$x_0$ の端点が固定であることはすでに用いた）

乗数 $\lambda$ は $y(x)$ を代入して解く。極大・極小はさらに $\delta^2J$ で判定する：$\delta^2J>0$ なら極小；$\delta^2J<0$ なら極大。

e.g. 円柱面上の $(R,0,0)$ と $(R\cos\theta,R\sin\theta,h)$ の間の最短曲線，$x^2+y^2=R^2$。

![図 21](/posts/analytical-mechanics-note/fig_21.png)

曲線のパラメータ表示 $x=R\cos\varphi$，$y=R\sin\varphi$，$z=z(\varphi)$，$0<\varphi<\theta$。長さの汎関数：

$$
J=\int_0^{\theta}\sqrt{R^2+z'^2}\,d\varphi
$$

Euler 方程式

$$
\frac{d}{d\varphi}\frac{z'}{\sqrt{R^2+z'^2}}=0\ \Rightarrow\ z'(\varphi)=\mathrm{Const},\qquad z(\varphi)=\frac{h\varphi}{\theta}
$$

e.g. 平面上に長さ $l$ の滑らかな単純閉曲線があるとき，囲まれる面積が極値をとるのは円であることを示せ。

曲線のパラメータ表示 $(x(t),y(t))$，$t\in[0,s]$。面積の汎関数

$$
J=\iint_D dx\,dy=\frac12\oint_C(x\,dy-y\,dx)=\frac12\int_0^s(x\dot y-y\dot x)\,dt
$$

変分

$$
\begin{aligned} &\frac12\int_0^s\Big(\delta x\,\dot y+x\frac{d}{dt}\delta y-\delta y\,\dot x-y\frac{d}{dt}\delta x\Big)dt\\ ={}&\frac12\int_0^s\dot y\,\delta x\,dt-\frac12\int_0^s\dot x\,\delta y\,dt+\underbrace{\frac12x\,\delta y\Big|_0^s}_{=0}-\frac12\int_0^s\dot x\,\delta y\,dt\underbrace{-\frac12y\,\delta x\Big|_0^s}_{=0}+\frac12\int_0^s\dot y\,\delta x\,dt \end{aligned}
$$

$$
\Downarrow\qquad \delta J=\int_0^s\dot y\,\delta x\,dt-\int_0^s\dot x\,\delta y\,dt
$$

ただし $\delta x$，$\delta y$ は独立ではなく，拘束は長さが不変であること：

$$
\int_0^s\sqrt{\dot x^2+\dot y^2}\,dt=l
$$

![図 56](/posts/analytical-mechanics-note/fig_56.png)

*図中の表記：变分 = 変分*

Lagrange の未定乗数を導入して，$\delta x$，$\delta y$ の従属関係を解除する：

$$
\begin{cases}\dot y-\lambda\dfrac{d}{dt}\Big(\dfrac{\dot x}{\sqrt{\dot x^2+\dot y^2}}\Big)=0\\[2ex] \dot x+\lambda\dfrac{d}{dt}\Big(\dfrac{\dot y}{\sqrt{\dot x^2+\dot y^2}}\Big)=0\end{cases}
$$

一度積分して $\Rightarrow$

$$
y-y_0=\lambda\frac{\dot x}{\sqrt{\dot x^2+\dot y^2}}\quad(1),\qquad x-x_0=-\lambda\frac{\dot y}{\sqrt{\dot x^2+\dot y^2}}\quad(2)
$$

$(1)^2+(2)^2\Rightarrow(y-y_0)^2+(x-x_0)^2=\lambda^2$。あるいは座標を平行移動して

$$
y=\lambda\frac{\dot x}{\sqrt{\dot x^2+\dot y^2}},\quad x=-\lambda\frac{\dot y}{\sqrt{\dot x^2+\dot y^2}}\ \Rightarrow\ x\,dx+y\,dy=0\ \Rightarrow\ x^2+y^2=R^2\qquad\text{曲線は円}
$$

極座標でも解くことができる。極座標でのパラメータ曲線 $\rho=\rho(\theta)$ に対して

$$
J=\frac12\int_0^{2\pi}\rho^2\,d\theta\ \Rightarrow\ \text{変分}\quad \delta J=\int_0^{2\pi}\rho\,\delta\rho\,d\theta
$$

拘束：$\displaystyle\int_0^{2\pi}\sqrt{\rho^2+\rho'^2}\,d\theta=l$ $\Downarrow$ 変分：

$$
\int_0^{2\pi}\Big[\frac{d}{d\theta}\Big(\frac{\rho'}{\sqrt{\rho^2+\rho'^2}}\Big)-\frac{\rho}{\sqrt{\rho^2+\rho'^2}}\Big]\delta\rho\,d\theta=0
$$

Lagrange の未定乗数 $\lambda$ を導入して $\Rightarrow$

$$
\begin{aligned} \rho&=\lambda\Big[\frac{d}{d\theta}\Big(\frac{\rho'}{\sqrt{\rho^2+\rho'^2}}\Big)-\frac{\rho}{\sqrt{\rho^2+\rho'^2}}\Big]\\ \rho\rho'&=\lambda\Big[\frac{d}{d\theta}\Big(\frac{\rho'}{\sqrt{\rho^2+\rho'^2}}\Big)\rho'-\frac{\rho\rho'}{\sqrt{\rho^2+\rho'^2}}\Big]\\ \frac{d}{d\theta}\Big(\frac12\rho^2\Big)&=\lambda\Big[\frac{d}{d\theta}\Big(\frac{\rho'}{\sqrt{\rho^2+\rho'^2}}\Big)\rho'-\frac{\rho\rho'}{\sqrt{\rho^2+\rho'^2}}\Big] \end{aligned}
$$

$\dfrac{d}{d\theta}\Big(-\dfrac{\rho^2}{\sqrt{\rho^2+\rho'^2}}\Big)=\Big[\dfrac{d}{d\theta}\Big(\dfrac{\rho'}{\sqrt{\rho^2+\rho'^2}}\Big)\rho'-\dfrac{\rho\rho'}{\sqrt{\rho^2+\rho'^2}}\Big]$ を用いて

$$
\Rightarrow\ \frac{d}{d\theta}\Big[\frac{\lambda\rho^2}{\sqrt{\rho^2+\rho'^2}}+\frac{\rho^2}{2}\Big]=0,\qquad\text{したがって}\quad \frac{\lambda\rho^2}{\sqrt{\rho^2+\rho'^2}}+\frac{\rho^2}{2}=C
$$

曲線が極を通るように平行移動すると，then $C=0$ $\Rightarrow\sqrt{\rho'^2+\rho^2}=-2\lambda$。$\rho'(0)=0$ かつ極大値の点であるとすると，then

$$
-\frac{d\rho}{\sqrt{4\lambda^2-\rho^2}}=|d\theta|\ \Rightarrow\ \rho(\theta)=(-2\lambda)\cos\theta\qquad\text{曲線は円}
$$

![図 22](/posts/analytical-mechanics-note/fig_22.png)

*図中の表記：极点 = 極*

e.g. **最速降下線**。

![図 23](/posts/analytical-mechanics-note/fig_23.png)

エネルギー：$y$ まで降下したときの速度は $v^2=2gy$。落下時間

$$
J=\int_0^a\sqrt{\frac{1+y'^2}{2gy}}\,dx,\qquad \mathcal F=\mathcal F(y(x),y'(x),x)
$$

$\mathcal F=\sqrt{\dfrac{1+y'^2}{y}}$ とおき，落下時間について変分をとる。極値条件は

![図 57](/posts/analytical-mechanics-note/fig_57.png)

簡約して $\Rightarrow\dfrac{d}{dx}\Big(\frac{\partial \mathcal F}{\partial y'}y'-\mathcal F\Big)=0$，$\mathcal F=\sqrt{\frac{1+y'^2}{y}}$ を代入すると：

$$
\begin{aligned} &\frac{d}{dx}\Big(\frac{y'^2}{\sqrt{(1+y'^2)y}}-\sqrt{\frac{1+y'^2}{y}}\Big)=0 \ \Rightarrow\ \frac{y'^2}{\sqrt{(1+y'^2)y}}-\sqrt{\frac{1+y'^2}{y}}=\mathrm{const}\\ \Rightarrow\ &-\frac{1}{\sqrt{(1+y'^2)y}}=\mathrm{const}\ \Rightarrow\ (1+y'^2)y=2c \end{aligned}
$$

$$
\Rightarrow\ \text{とおく}\ y'=\cot\frac\theta2,\quad\text{then}\quad y=2c\sin^2\frac\theta2=c(1-\cos\theta)
$$

さらに $dx=\tan\frac\theta2\,dy=2c\sin^2\frac\theta2\,d\theta=c(1-\cos\theta)\,d\theta$，$x(0)=0$ から，

$$
x=c(\theta-\sin\theta)\qquad\text{サイクロイド}
$$

$$
\begin{aligned} &\text{d'Alembert, Lagrange}&&\Rightarrow\ \text{微分形式の変分原理}\\ &\text{Hamilton}&&\Rightarrow\ \text{積分形式の変分原理} \end{aligned}
$$

### 4.2　Hamilton Principle

理想ホロノミック拘束系の Lagrange Eq.

$$
\frac{d}{dt}\frac{\partial L}{\partial \dot q_k}-\frac{\partial L}{\partial q_k}=0\qquad k=1,2,\dots,f
$$

に対応する積分形式の変分原理（Hamilton）：

> **【Thm（Hamilton の原理）】**
>
> 理想ホロノミックなポテンシャル系において，端点条件 $(t_0,q_k(t_0))$ と $(t_1,q_k(t_1))$ および拘束条件に合うすべての**軌道**のうち，**実際の軌道は作用量が極値をとる**。
> 
> $$\text{作用量}\quad S[q]=\int_{t_0}^{t_1}L(q(t),\dot q(t),t)\,dt\qquad\text{（軌道 }q=q(t)\text{ の汎関数）}$$
> 
> $$\text{Hamilton：}\quad\delta S=0$$
>

$$
\delta S\ \Longleftrightarrow\ \text{汎関数の極値条件}\ \Longleftrightarrow\ \text{L.\ Euler 方程式}
$$

Hamilton Principle の前提は，理想ホロノミックなポテンシャル系であることである。しかしこれは原理に対する制限とは見なさなくてよい。一般に，あらゆる相互作用の各部分をすべて系の中に含めれば，系は必ず保存系となり，拘束も相互作用の一部となる，と考えられる $\Rightarrow$ Hamilton の原理の普遍性。

非ポテンシャル力がある場合は，仮想仕事 $\delta W$ を変分に導入する：

$$
\int_{t_0}^{t_1}\big[\delta L(q,\dot q,t)+\delta W\big]dt=0
$$

$*$ 作用量は極大にも極小にもなりうる。

### 4.3　循環座標 & ネーターの定理

**循環座標**（cyclic coordinate）（$\leftarrow$ 循環運動）：$L=L(q,\dot q,t)$ に陽に現れない一般化座標。

$$
\frac{\partial L}{\partial q_s}=0\ \Rightarrow\ \frac{d}{dt}\frac{\partial L}{\partial \dot q_s}=0
$$

$q_s$ に対応する一般化運動量 $p_s=\frac{\partial L}{\partial \dot q_s}=\mathrm{Const}$：一般化運動量積分。

物理的意味：対称性 & 保存則。

$$
\text{}q_s\text{ によらない}\ \Rightarrow\ \text{ある対称性};\qquad \text{}p_s\text{ 不変}\ \Rightarrow\ \text{ある保存則}
$$

並進対称性 $\Rightarrow$ 運動量保存；回転対称性 $\Rightarrow$ 角運動量保存。

$t$ を陽に含まなければ，$L$ は時間並進対称性をもち，

$$
\frac{d}{dt}\Big(\sum_{k=1}^f\frac{\partial L}{\partial \dot q_k}\dot q_k\Big)-\frac{dL}{dt}=0
$$

$\Big(\text{LHS}=\sum_k\frac{d}{dt}\Big(\frac{\partial L}{\partial \dot q_k}\Big)\dot q_k+\sum_k\frac{\partial L}{\partial \dot q_k}\ddot q_k-\frac{dL}{dt}=\sum_k\frac{\partial L}{\partial q_k}\dot q_k+\frac{\partial L}{\partial \dot q_k}\ddot q_k-\frac{dL}{dt}=-\frac{\partial L}{\partial t}=0\Big)$

$\dfrac{d}{dt}\Big(\sum_{k=1}^fp_k\dot q_k-L\Big)=0$ が成り立つので，

$$
\sum_{k=1}^fp_k\dot q_k-L=\mathrm{Const}=h
$$

$T=T_2+T_1+T_0$（$T_2$：$\dot q$ の二次斉次式；$T_1$：$\dot q$ の一次斉次式；$T_0$：$\dot q$ によらない）なので，同様に $V=V_1+V_0$（$V_1$：$\dot q$ の一次式；$V_0$：$\dot q$ によらない），$L=T-V$。then

$$
\sum_{k=1}^fp_k\dot q_k=\sum_{k=1}^f\frac{\partial L}{\partial \dot q_k}\dot q_k=2T_2+T_1-V_1\qquad\text{（}n\text{ 次斉次式であることから得る）}
$$

> **【一般化エネルギー積分】**
> 
> $$\sum_{k=1}^fp_k\dot q_k-L=T_2-T_0+V_0=H=\text{定数}\qquad\text{（一般化エネルギー）}$$
>

(1) 拘束が定常（拘束が時間を陽に含まない）。このとき $\frac{\partial \vec r_i}{\partial t}=0$ であり，

$$
T_0=\sum_{i=1}^N\frac12m_i\Big(\frac{\partial \vec r_i}{\partial t}\Big)^2=0,\qquad T_1=\sum_{\alpha=1}^f\sum_{i=1}^Nm_i\frac{\partial \vec r_i}{\partial t}\cdot\frac{\partial \vec r_i}{\partial q_\alpha}\dot q_\alpha=0
$$

then $T=T_2$，$T_1=T_0=0$。

(2) ポテンシャルエネルギーが $\dot q$ によらない：$V=V_0$。

$$
H=T+V=\text{定数}
$$

> **【Noether Thm】**
>
> 系の一つの**微分可能な対称性**（変換に対する不変性）には，必ず一つの運動積分または保存量が対応する。

$f$ 自由度の系：$f$ 個の独立な一般化座標 $+$ 時間 $t$ $\Rightarrow$ $f+1$ 次元空間。この $f+1$ 次元空間に対して**座標変換**を行う：

$$
\begin{aligned} t^*&=U_0(t,q_1,\dots,q_f,a_1,\dots,a_r)=U_0(t,q,a)\\ q_k^*&=U_k(t,q_1,\dots,q_f,a_1,\dots,a_r)=U_k(t,q,a) \end{aligned}
$$

この変換は $r$ 個の独立なパラメータに依存する。すべての $U_k\in C^2$ で，Jacobi 行列式 $J=\Big|\frac{\partial U}{\partial q}\Big|\neq0$ と仮定すると，逆変換が存在する

$$
t=\bar U_0(t^*,q^*,a),\qquad q_k=\bar U_k(t^*,q^*,a)
$$

$a_s=0$（$s=1,2,\dots,r$）のとき**恒等変換**になると仮定する。

無限小変換：

$$
\begin{aligned} t^*&=U_0(t,q,0)+\sum_{s=1}^r\xi_0^s\,\Delta a_s\\ q_k^*&=U_k(t,q,0)+\sum_{s=1}^r\xi_k^s\,\Delta a_s \end{aligned} \qquad\text{ここで}\quad \xi_0^s=\frac{\partial U_0(t,q,a)}{\partial a_s}\Big|_{a=0}
$$

変換は $t^*=t+\Delta t$，$q_k^*=q_k+\Delta q_k$ と簡略化して書くこともできる。

**4.3　循環座標 & ネーターの定理**

ネーターの Thm：系の一つの微分可能な対称性（または変換対称性）には，必ず一つの運動積分（または保存量）が対応する。

$f$ 自由度に $t$ を加えて $f+1$ 次元に拡張する。$f+1$ 次元の座標変換

$$
q_k'=U_k(t,q,a_1,a_2,\dots,a_r),\qquad t'=U_0(t,q,a_1,a_2,\dots,a_r)\qquad\text{（}a_s\text{：連続的に変えられるパラメータ）}
$$

$J=\Big|\dfrac{\partial(U_0,U)}{\partial(t,q)}\Big|\neq0$，$U\in C^2$ ならば，逆変換が存在する

$$
t=\bar U_0(t',q',a),\qquad q_k=\bar U_k(t',q',a)
$$

$a$ がゼロのとき $U$ は恒等変換である：$t=U_0(t,q,0)$，$q_k=U_k(t,q,0)$。

無限小変換：

$$
\begin{aligned} t'&=t+\Delta t=U_0(t,q,0)+\sum_{s=1}^r\xi_0^s\,\Delta a_s\\ q_k'&=q_k+\Delta q_k=U_k(t,q,0)+\sum_{s=1}^r\xi_k^s\,\Delta a_s \end{aligned} \qquad \xi_0^s=\frac{\partial U_0(t,q,a)}{\partial a_s}\Big|_{a=0}\ \text{（}a_s\text{ による偏微分）}
$$

$[t_0,t_1]$ の作用量を定義する

$$
S=\int_{t_0}^{t_1}L(q,\dot q,t)\,dt\qquad\text{（}L\text{：Lagrange 量）}
$$

各曲線 $\gamma:q_k=q_k(t)$ に一つの作用量が対応する。最小作用の原理（作用量が最小となる曲線を探す）と Lagrange Eq. は一致する（運動方程式）。

（無限小の）変換 $U$ $\to$ $\gamma$ は隣接する曲線 $\gamma':q_k'=q_k'(t')$ に変わる。Lagrange 関数の形を不変に保つと：

$$
S[\gamma']=\int_{t_0'}^{t_1'}L(q',\dot q',t')\,dt'
$$

具体的な変化：

$$
\Delta S=S[\gamma']-S[\gamma]=\int_{t_0'}^{t_1'}L(q',\dot q',t')\,dt'-\int_{t_0}^{t_1}L(q,\dot q,t)\,dt
$$

$dt'=\Big(1+\dfrac{d\Delta t}{dt}\Big)dt$ から，

$$
\Delta S=\int_{t_0}^{t_1}\Big[L(q+\Delta q,\dot q+\Delta\dot q,t+\Delta t)\Big(1+\frac{d\Delta t}{dt}\Big)-L(q,\dot q,t)\Big]dt
$$

$\Delta q$，$\Delta t$ はすでに得られている：

$$
\Delta q_k=\underbrace{\delta q_k}_{\text{時間を動かさない変化}}+\dot q_k\Delta t,\qquad \Delta\dot q_k=\delta\dot q_k+\underbrace{\ddot q_k\Delta t}_{\text{}\Delta t\text{ による変化の部分}}
$$

$$
\Rightarrow\ \Delta S=\int_{t_0}^{t_1}\Big[L\frac{d(\Delta t)}{dt}+\Big(\frac{\partial L}{\partial t}+\sum_{k=1}^f\frac{\partial L}{\partial q_k}\dot q_k+\sum_{k=1}^f\frac{\partial L}{\partial \dot q_k}\ddot q_k\Big)\Delta t+\sum\frac{\partial L}{\partial q_k}\delta q_k+\sum\frac{\partial L}{\partial \dot q_k}\delta\dot q_k\Big]dt
$$

$\delta\dot q_k=\dfrac{d}{dt}\delta q_k$（変分と微分は順序を交換できる）から次を得る

![図 58](/posts/analytical-mechanics-note/fig_58.png)

$$
\tilde\xi_k^s=\xi_k^s-\dot q_k\xi_0^s\qquad\text{（}\delta q_k\text{ の係数）}
$$

ここまでの過程では，Lagrangian の形の変化 $L(q,\dot q,t)\to L'(q,\dot q,t)$ を考慮していない：一般に変換後は $L$ の形が変わる。運動は座標変換によって変わらないと確定しているので，対応する作用量も不変だろうか？

$$
\int_{t_0}^{t_1}L(q,\dot q,t)\,dt=\int_{t_0'}^{t_1'}L'(q',\dot q',t')
$$

Lagrangian の形が不変ならば $\Rightarrow\int_{t_0}^{t_1}L(q,\dot q,t)\,dt=\int_{t_0'}^{t_1'}L(q',\dot q',t')\,dt$：作用量は変換不変量である。

**Def（対称変換）**　Hamilton の作用量が無限小変換に対して不変，$\Delta S=0$ であるとき。

別の形：$L'(q,\dot q,t)=L(q,\dot q,t)+\dfrac{d}{dt}\lambda(q,t)$（準不変量）。無限小変換のもとでは $\lambda$ も一次の微小量であり，$\Delta\lambda$ を $\lambda$ の代わりに用いることができ，また $\Delta\lambda(q',t')=\Delta\lambda(q,t)$。

**Def（準対称変換）**

$$
\Delta S=-\int_{t_0}^{t_1}\frac{d}{dt}(\Delta\lambda)\,dt
$$

対称変換は準対称変換の特殊な形である。$\Delta\lambda=\sum_{s=1}^r\lambda^s\Delta a_s$ とおくと，作用量の不変性から次が得られる

> **【Thm（ネーターの定理）】**
>
> 無限小変換 $t'=t+\sum_{s=1}^r\xi_0^s\Delta a_s$，$q_k'=q_k+\sum_{s=1}^r\xi_k^s\Delta a_s$ が理想ホロノミック保存系の準対称変換であるとき，系には $r$ 個の線形独立な第一積分（保存量）が存在し，次の形をとる
> 
> $$\sum_{k=1}^fp_k\xi_k^s-E\xi_0^s+\lambda^s=C^s$$
>
> $C^s$ は定数，$\Delta L=\dfrac{d}{dt}\sum_{s=1}^r\lambda^s\Delta a_s$，$E=\sum_{k=1}^fp_k\dot q_k-L$。
>

$\xi_k^s$ の定義に注意：$t'=t+\sum_{s=1}^r\xi_0^s\Delta a_s$，$q_k'=q_k+\sum_{s=1}^r\xi_k^s\Delta a_s$。

対称性と保存則を明らかにする。e.g. 時間並進対称性：Lagrangian が時間を陽に含まない。すると $t'=t+\Delta t$，$q_k'(t')=q_k(t)$。$\Delta t$ をパラメータ $\Delta a_1$ とみなすと，$r=1$：

$$
\begin{cases}t'=t+(1)\Delta a_1\\ q'=q\end{cases}\qquad \xi_0^1=1,\quad \xi_k^1=0
$$

$r=1$ 個の保存量が存在する：

$$
\begin{aligned} &L\xi_0^1+\sum_{k=1}^f\frac{\partial L}{\partial \dot q_k}\tilde\xi_k^1+\lambda^s=C^s,\qquad \tilde\xi_k^s=\xi_k^s-\dot q_k\xi_0^s\\ \Rightarrow\ &L+\sum_{k=1}^f\frac{\partial L}{\partial \dot q_k}(-\dot q_k)+\lambda^s=C^s \end{aligned}
$$

$L$ が不変 $\Rightarrow\Delta\lambda=0$ なので，$\sum_{k=1}^f\dot q_k\frac{\partial L}{\partial \dot q_k}-L$ が保存量，すなわちエネルギーである。

*20201012*

**例：楕円振り子**。初期は静止，$\theta(t=0)=\theta_0$。

![図 24](/posts/analytical-mechanics-note/fig_24.png)

おもりの位置 $\begin{cases}x'=x+l\sin\theta\\ y'=l\cos\theta\end{cases}$，速度 $\dot x'=\dot x+l\dot\theta\cos\theta$，$\dot y'=-l\sin\theta\,\dot\theta$。

Lagrangian

$$
L=\frac12(M+m)\dot x^2+ml\dot x\dot\theta\cos\theta+\frac12ml^2\dot\theta^2+mgl\cos\theta
$$

$x$ は循環座標：$p_x=\frac{\partial L}{\partial \dot x}=(M+m)\dot x+ml\cos\theta\,\dot\theta=p$，保存 $\Rightarrow$ $\dot x=\dfrac{p-ml\dot\theta\cos\theta}{M+m}$ を得る。

系の Routh 関数

![図 59](/posts/analytical-mechanics-note/fig_59.png)

Routh 関数が得られる

$$
R=\dot xp_x-L=\frac{p^2-ml\big[(M+m\sin^2\theta)l\dot\theta^2+2p\dot\theta\cos\theta\big]}{2(M+m)}-mgl\cos\theta
$$

微小振幅の条件で，二次の微小量まで残すと：

$$
R\simeq\frac{p^2}{2(M+m)}-\frac{ml}{2(M+m)}\big[Ml\dot\theta^2+2p\dot\theta-(M+m)g\theta^2\big]
$$

Routh 方程式

$$
\begin{aligned} &\frac{d}{dt}\Big(\frac{\partial R}{\partial \dot\theta}\Big)-\frac{\partial R}{\partial \theta}=0\\ \Rightarrow\ &\frac{d}{dt}\Big(\frac{mMl^2}{M+m}\dot\theta+\frac{mpl}{M+m}\Big)+mgl\theta=0\\ \Rightarrow\ &\frac{mM}{M+m}l^2\ddot\theta+mgl\theta=0\ \Rightarrow\ \omega=\sqrt{\frac{(M+m)g}{Ml}} \end{aligned}
$$

さらに次が得られる

$$
\theta=\theta_0\cos\omega t,\qquad x=-\frac{ml\theta_0\cos\omega t}{M+m}
$$

**例 4.4.2**　二自由度ホロノミック力学系の Lagrangian

$$
L=\frac12\frac{\dot q_1^2}{a+bq_2^2}+\frac12\dot q_2^2-\frac12cq_2^2
$$

$L$ は $q_1$ によらず，$q_1$ は循環座標である：

$$
\frac{\partial L}{\partial \dot q_1}=\frac{\dot q_1}{a+bq_2^2}=\mathrm{Const}=p_1
$$

$p_1$ を用いて循環座標の $\dot q_1$ を逆に解く：$\dot q_1=p_1(a+bq_2^2)$。

$$
\begin{aligned} R=\dot q_1p_1-L&=p_1^2(a+bq_2^2)+\frac12cq_2^2-\frac12p_1^2(a+bq_2^2)-\frac12\dot q_2^2\\ &=\frac12p_1^2(a+bq_2^2)+\frac12cq_2^2-\frac12\dot q_2^2 \end{aligned}
$$

Routh 方程式

$$
\begin{aligned} &\frac{d}{dt}\Big(\frac{\partial R}{\partial \dot q_2}\Big)-\frac{\partial R}{\partial q_2}=0\\ \Rightarrow\ &-\ddot q_2-(p_1^2b+c)q_2=0\\ \Rightarrow\ &\ddot q_2+(p_1^2b+c)q_2=0,\qquad q_2=A_2\cos\big(\sqrt{p_1^2b+c}\,t+\varphi\big) \end{aligned}
$$

$\dot q_1=(a+bq_2^2)p_1\Rightarrow q_1$。

### 4.5　最小作用の原理

> **【Thm】**
>
> すべての可能な運動のうち，実際の運動は作用量が極値をとる。

具体化の仕方はさまざまである：(i) 作用量の定義の違い，e.g. Hamilton $S\equiv\int L\,dt$；(ii)「すべての可能な運動」の範囲，e.g. Hamilton：$t_0$ に $q(t_0)$ にあり，$t_1$ に $q(t_1)$ にあるすべての $q(t)$。

Leibniz の作用量 $S_{\text{Leibniz}}\equiv\int_{t_0}^{t_1}2T\,dt$。理想ホロノミック拘束下で系が定常かつ保存的なら：$2T=L+E$。 Hamilton のものより $E$ の分だけ多い $\to$ $E$ が同じである異なる軌道を比較する：$E$ が同じでも，$q_1$，$q_2$ を通る時刻 $t_1$，$t_2$ は同じとは限らない。変分では端点は固定されるが，端点を通過する時刻は固定されない。

**1. Maupertuis**　ポテンシャル関数が一般化速度の 1 次式，$V=V_0+V_1$ であるならば，

$$
S_{\text{Mau}}=\int_{t_0}^{t_1}\sum_{k=1}^f\dot q_kp_k\,dt=\sum_{k=1}^f\int_{q(t_0)}^{q(t_1)}p_k\,dq_k
$$

$\sum_{k=1}^f\dot q_kp_k=2T_2+T_1-V_1$ は容易に得られる；系が定常で $T=T_2$ ならば：$\Rightarrow\sum_{k=1}^f\dot q_kp_k=2T-V_1$。こうして Maupertuis の原理が得られる：

> **【Thm（Maupertuis）】**
>
> 理想ホロノミック定常拘束の保存系において，拘束に合う配位空間の与えられた二点の間で，**エネルギーが等しいすべての可能な軌道**のうち，
> 
> $$S=\int\sum p_k\dot q_k\,dt=\sum\int p_k\,dq_k\quad\text{極値をとる}.$$
>

*証明.* $S=\sum\int p_k\,dq_k$ を拘束 $E-h=0$ のもとで変分する $\Rightarrow$ Lagrange の未定乗数を導入し，補助関数

$$
F=\sum_{k=1}^f\dot q_kp_k-\lambda(E-h)=2T-\underbrace{V_1}_{\text{一般化ポテンシャルを含みうる}}-\lambda(T+V_0-h)
$$

すると $\delta S=0\Rightarrow\delta\int_{t_0}^{t_1}F\,dt=0$。また始点の時刻を固定できる：$\Delta t_0=dt_0+\delta t_0=0$。終点の時刻 $t_1$ は固定されないが，終点の座標は固定されている：

$$
\Delta q_k\big|_{t=t_1}=\delta q_k\big|_{t=t_1}+\dot q_k\Delta t_1=0,\qquad\text{すなわち}\quad \delta q_k\big|_{t=t_1}=-\dot q_k\Delta t_1
$$

さらに

![図 60](/posts/analytical-mechanics-note/fig_60.png)

各変分は独立なので，

$$
\Big(F-\frac{\partial F}{\partial \dot q_k}\dot q_k\Big)\Big|_{t=t_1}=0\ \ \text{（境界条件）},\qquad \frac{d}{dt}\Big(\frac{\partial F}{\partial \dot q_k}\Big)-\frac{\partial F}{\partial q_k}=0
$$

次に注意する

$$
\Rightarrow\ \sum_{k=1}^f\dot q_k\frac{d}{dt}\Big(\frac{\partial F}{\partial \dot q_k}\Big)-\frac{\partial F}{\partial q_k}\dot q_k=\frac{d}{dt}\Big(\sum_{k=1}^f\dot q_k\frac{\partial F}{\partial \dot q_k}-F\Big)=0
$$

境界条件 $\big(F-\frac{\partial F}{\partial \dot q_k}\dot q_k\big)\big|_{t=t_1}=0$ から，$F-\frac{\partial F}{\partial \dot q_k}\dot q_k\equiv0$ を得る。

$F$ の形を方程式 $F=2T-V_1-\lambda(T+V_0-h)$ に代入すると，

$$
\begin{aligned} &2T-V_1-\lambda(T+V_0-h)-(4T-V_1-\lambda2T)\equiv0\\ &-2T-\lambda(-T+V_0-h)\equiv0,\qquad\text{すなわち}\quad 2T+\lambda(-T+V_0-h)\equiv0 \end{aligned}
$$

拘束方程式による消去 $h\Rightarrow(1-\lambda)T=0$，$\lambda=1$ を得る。$E-h=0$，すなわち $T+V_0-h=0$。$F=L+h$ を得る。 $\square$

Lagrange 関数とは定数だけ異なるにすぎず，上の $\delta S_{\text{Mau}}=0$ から $\frac{d}{dt}\frac{\partial F}{\partial \dot q_k}-\frac{\partial F}{\partial q_k}=0$ が導かれるので，Hamilton の原理と等価である。

**Summary**　Maupertuis：$E\,(=T+V_0)$ が一定のとき，

$$
S=\int\sum p_k\dot q_k\,dt=\sum\Big(\int p_k\,dq_k\Big)\ \text{極値をとる}.
$$

### 4.6　作用量の Jacobi 形式——最短経路の原理

ICCC：理完定保 System（理想的・ホロノミック・定常・保存的）。運動エネルギー

$$
T=T_2=\frac12\sum_{k,l=1}^fm_{kl}\dot q_k\dot q_l\qquad(m_{kl}\ \text{は一般化座標の関数})
$$

$2T=\sum_{k,l=1}^fm_{kl}\dot q_k\dot q_l$ であり，他方 $2T=2(E-V_0)$。$V_1=\sum_{k=1}^fG_k\dot q_k$，Maupertuis の作用量

$$
S_{\text{Mau}}=\int\sum p_k\dot q_k\,dt=\int(2T-V_1)\,dt
$$

$$
2T\,dt=\sqrt{2(E-V_0)\sum_{k,l=1}^fm_{kl}\,dq_k\,dq_l}
$$

すると

$$
S=\int_{q(t_0)}^{q(t_1)}\Big[\sqrt{2(E-V_0)\sum_{k,l=1}^fm_{kl}\,dq_k\,dq_l}-\sum_{k=1}^fG_k\,dq_k\Big]
$$

ポテンシャルエネルギーが一般化速度によらなければ，作用量の Jacobi 形式：

> **【作用量の Jacobi 形式】**
> 
> $$S=\int_{q(t_0)}^{q(t_1)}\sqrt{2(E-V_0)\sum_{k,l=1}^fm_{kl}\,dq_k\,dq_l}$$
>
> $t$ によらず，空間座標だけによる：**純粋に幾何学的な量**。
>

$m_{kl}$：計量（?）。作用量は $f$ 次元の曲がった空間における始点・終点間の道のりの長さと解釈できる：**最短経路の原理**。

e.g. $\begin{cases}\ddot x+x^3=0\\ x(0)=0,\quad x(1)=2\end{cases}$は解析解をもたない。

Hamilton の作用量 $S=\int\big(\frac12\dot x^2-\frac14x^4\big)dt$。

$$
x(t)=\sum_{k=1}^na_kt^k\qquad\text{（多項式解をとる，}a_k\text{ はパラメータ）}
$$

$x(1)=2$ を代入すると $\sum_{k=1}^na_k=2$ を得て，独立なパラメータ数は $n-1$：$a_n=2-a_1-\dots-a_{n-1}$。作用量に代入し，$a_1,\dots,a_{n-1}$ での偏微分をゼロとおく（量子力学の変分法）。

### 4.7　最小作用の原理の物理学の他分野への応用

- e.g. 電気回路：**最小散逸の原理**——電流の実際の分布は回路の散逸電力を極小にする。

- e.g. 静電気学：導体上の電荷の実際の分布は系の静電エネルギーを極小にする。

- e.g. H. L. Helmholtz の熱力学系：

$$
\int_{t_0}^{t_1}\big[\delta(-F+E_k)+\delta A\big]=0
$$

$F$ は系の自由エネルギーで，$F=E-TS$；$E_k$ は系の運動エネルギー；$A$ は外界が系に対してした仕事。独立座標：系の位置，体積，温度。

### 4.8　レイリー—リッツ法

最小作用の原理を利用して近似解を得る。

### 4.9　古典力学 & 幾何光学

質点の三次元空間での運動で，質点がポテンシャル力 $V(\vec r)$ だけを受けるとき，デカルト座標系では $ds=\sqrt{dx^2+dy^2+dz^2}$。Jacobi 形式の作用量

$$
S_{\text{Jacobi}}=\int_{r_0}^{r_1}\sqrt{2m(E-V)}\,ds
$$

**Thm（フェルマーの原理）**　$S=\int_{r_0}^{r_1}n\,ds$。（両者の類比）

### 4.10　フェルマーの原理から波動光学へ——経路積分量子化

単スリット回折：

![図 25](/posts/analytical-mechanics-note/fig_25.png)

$P$ の振幅は，$S$ を出発した各経路の光の複素振幅の重ね合わせである：

$$
A\propto\sum_pe^{i\frac{2\pi}{\lambda}S_p}
$$

$\lambda$：波長；$S_p$：経路 $p$ の光路長；$\sum_p$：すべての可能な経路についての積分。

ここでスリットを無限に大きくし，間に無数のスリットがあるとみなす：

![図 26](/posts/analytical-mechanics-note/fig_26.png)

経路は連続的に変化する：

$$
A\propto\int e^{i\frac{2\pi}{\lambda}S}\,\mathcal D[\vec r]
$$

（$S$：光路長，波動光学における作用量；$\int\mathcal D[\vec r]$：無限次元積分）

光学系の長さスケール $\gg$ 波長 $\lambda$ のとき，$e^{i\frac{2\pi}{\lambda}S(\vec r)}$ は光学系のスケールでは激しく振動し，極値をとる場合を除いて，互いに打ち消し合わない。

---

## Part.3　中心力場と微小振動

怠けすぎ，サボりすぎである。

今学期は固体，一般相対論，量子，電磁気に加えて，やたらと重い英語の授業まで履修したのに，新学期が始まって三週間経ってもまだ普段の勉強モードに戻れていない😅

そろそろ切り上げよう。

極値のとき，波動光学 $\to$ 幾何光学；経路積分 $\to$ フェルマーの原理。

作用量を $\theta=\int_{r_0}^{r_1}\vec k\cdot d\vec r$ と書き換える。微視的な系では $\vec p=\hbar\vec k$ なので，波動力学では

$$
S=\frac1\hbar\int_{r_0}^{r_1}\vec p\cdot d\vec r\qquad\Big(\int\sum p_k\,dq_k\Big)
$$

直接 Maupertuis の作用量 $S=\int_{r_0}^{r_1}\vec p\cdot d\vec r$ を用いる。経路積分：

$$
A\propto\int e^{\frac i\hbar\int_{r_0}^{r_1}\vec p\cdot d\vec r}\,\mathcal D[\vec r]
$$

ただし Maupertuis 形式は始点と終点の時刻が不定でエネルギーが固定されており，計算に不便である；通常は Hamilton 形式の作用量を用いて経路積分を計算する：

$$
K(\vec r_1,t_1;\vec r_0,t_0)\propto\int e^{\frac i\hbar\int_{t_0}^{t_1}L(\vec r,\dot{\vec r},t)\,dt}\,\mathcal D[\vec r]\qquad\text{を要求する}\ \vec r(t_1)=\vec r_1,\ \vec r(t_0)=\vec r_0
$$

（$t_0$，$\vec r_0$ から出発して，$t_1$，$\vec r_1$ に至る確率振幅）

**経路積分量子化**：これは Schrödinger 方程式と等価である。

**例 4.10.1**　一次元自由粒子の伝播関数。時間間隔 $t_1-t_0$ を $N$ 等分し，$\varepsilon=(t_1-t_0)/N$ とする。$t_0\overset{\text{def}}{=}t_0$，$t_N\overset{\text{def}}{=}t_1$ と書き直し，各 $\{t_i\}_{i=1}^N$ での位置を $x_i$ とする。第 $i$ 区間では：位置 $\dfrac{x_{i-1}+x_i}{2}$，速度 $\dfrac{x_i-x_{i-1}}{\varepsilon}$，時間 $\varepsilon$。したがって（$x_0$ と $x_N$ は定まっている）

$$
K(\vec r_N,t_N;\vec r_0,t_0)=\underbrace{C_N}_{\text{ある定数}}\prod_{i=1}^{N-1}\int_{-\infty}^{+\infty}dx_i\times\exp\Big[\frac{im}{2\hbar\varepsilon}\sum_{i=1}^N(x_i-x_{i-1})^2\Big]
$$

（自由粒子 $L=\frac12mv^2$，$S\simeq L\cdot\varepsilon$）具体的に書くと：

$$
\int_{-\infty}^{+\infty}\!\!\cdots\int_{-\infty}^{+\infty}dx_1\,dx_2\cdots dx_{N-1}\,\exp\frac{im}{2\hbar\varepsilon}\big[(x_1-x_0)^2+(x_2-x_1)^2+\dots+(x_N-x_{N-1})^2\big]
$$

次を用いる

$$
\int_{-\infty}^{+\infty}dx\,\exp\big(\alpha(x-x_1)^2+\beta(x_2-x)^2\big)=\sqrt{\frac{-\pi}{\alpha+\beta}}\exp\Big(\frac{\alpha\beta}{\alpha+\beta}(x_2-x_1)^2\Big)
$$

$\exp\frac{im}{2\hbar\varepsilon}\big[(x_1-x_0)^2+(x_2-x_1)^2+\dots\big]$ の最初の二項 $\to(x_0-x_2)^2$，… と次々に縮約する。$C_N=\Big(\dfrac{2\pi i\hbar\varepsilon}{m}\Big)^{-N/2}$ とおくと，

$$
K(\vec r_1,t_1;\vec r_0,t_0)=\Big[\frac{m}{2\pi i\hbar(t_1-t_0)}\Big]^{1/2}\exp\Big(\frac{im}{2\hbar}\frac{(x_1-x_0)^2}{t_1-t_0}\Big)
$$

古典軌道を直接とった場合と……

**例 4.10.2**　経路積分の原理的な表現 $\Rightarrow$ 微視的粒子の運動方程式。

$$
\psi(\vec r,t)=\int K(\vec r,t;\vec r',t')\,\psi(\vec r',t')\,d^3r'
$$

$t=t'+\varepsilon$，$t'=0$ とおくと，$\psi(\vec r,\varepsilon)=\int K(\vec r,\varepsilon;\vec r',0)\,\psi(\vec r',0)\,d^3r'$。次の式から

$$
K(\vec r,\varepsilon;\vec r',0)=\Big(\frac{m}{2\pi i\hbar\varepsilon}\Big)^{3/2}\exp\Big(\frac i\hbar\Big\{\frac1{2\varepsilon}m(\vec r-\vec r')^2-\varepsilon V(\vec r')\Big\}\Big)
$$

すると

$$
\psi(\vec r,\varepsilon)=\Big(\frac{m}{2\pi i\hbar\varepsilon}\Big)^{3/2}\int\exp\Big(\frac i\hbar\Big\{\frac1{2\varepsilon}m(\vec r-\vec r')^2-\varepsilon V(\vec r')\Big\}\Big)\psi(\vec r',0)\,d^3r'
$$

$\exp\big(\frac{im}{2\hbar\varepsilon}|\vec r-\vec r'|^2\big)$ は $\varepsilon\to0$ で激しく振動し，$\vec r'$ が $\vec r$ のごく近くにあるときにだけ積分に寄与する。$\vec r'=\vec r+\vec\eta$ とおく：

$$
\psi(\vec r,\varepsilon)=\int\exp\Big(\frac{im}{2\hbar\varepsilon}\eta^2-\frac{i\varepsilon V(\vec r+\vec\eta)}{\hbar}\Big)\psi(\vec r+\vec\eta,0)\,d^3\eta
$$

$\vec r$ の近傍で，$\vec\eta$ について展開する：

$$
\exp\Big[-\frac{i\varepsilon V(\vec r+\vec\eta)}{\hbar}\Big]\psi(\vec r+\vec\eta,0)=\Big[1-\frac{i\varepsilon V(\vec r)}{\hbar}+\vec\eta\cdot\nabla+\frac12(\vec\eta\cdot\nabla)^2\Big]\psi(\vec r,0)
$$

$$
\psi(\vec r,\varepsilon)=\Big(\frac{m}{2\pi i\hbar\varepsilon}\Big)^{3/2}\int d^3\eta\,\exp\Big(\underbrace{\frac{im}{2\hbar\varepsilon}}_{-\alpha}\eta^2\Big)\times\Big[1-\frac{i\varepsilon V(\vec r)}{\hbar}+\vec\eta\cdot\nabla+\frac12(\vec\eta\cdot\nabla)^2\Big]\psi(\vec r,0)
$$

公式

$$
\int_{-\infty}^{+\infty}e^{-\alpha\eta^2}d\eta=\sqrt{\frac\pi\alpha},\qquad \int_{-\infty}^{+\infty}\eta^2e^{-\alpha\eta^2}d\eta=-\frac{\partial }{\partial \alpha}\int_{-\infty}^{+\infty}e^{-\alpha\eta^2}d\eta=\frac12\sqrt{\frac{\pi}{\alpha^3}}
$$

から

$$
\psi(\vec r,\varepsilon)-\psi(\vec r,0)=-\frac i\hbar\varepsilon\Big[-\frac{\hbar^2}{2m}\nabla^2+V(\vec r)\Big]\psi(\vec r,0)
$$

$\varepsilon\to0$ とすると

$$
\frac{\partial \psi}{\partial t}=-\frac i\hbar\Big[-\frac{\hbar^2}{2m}\nabla^2+V(\vec r)\Big]\psi,\qquad i\hbar\frac{\partial \psi}{\partial t}=\Big(-\frac{\hbar^2}{2m}\nabla^2+V(\vec r)\Big)\psi
$$

すなわち Schrödinger 方程式である。
## Chap. 5　中心力場

### 5.1　中心力の一般的性質

$$
\vec F(\vec r)=-f(r)\frac{\vec r}{r}
$$

二体問題で、相互作用が中心力のみの場合、then

$$
L=\frac12m_1\dot{\vec r}_1^{\,2}+\frac12m_2\dot{\vec r}_2^{\,2}-V(|\vec r_2-\vec r_1|)
$$

$\vec R=\dfrac{m_1\vec r_1+m_2\vec r_2}{m_1+m_2}$、$\vec r=\vec r_2-\vec r_1$ を導入すると、

$$
L=\frac12M\dot R^2+\frac12\mu\dot r^2-V(r),\qquad \mu=\frac{m_1m_2}{m_1+m_2}
$$

中心力場で角運動量が保存することを示そう。系は $\varphi$ について対称である。

Noether：無限小変換を導入する

$$
\begin{cases}x'=x-y\,\delta\varphi\\ y'=y+x\,\delta\varphi\\ z'=z\\ t'=t\end{cases}\qquad\text{または}\qquad \begin{cases}x=x'+y'\delta\varphi\\ y=y'-x'\delta\varphi\\ z=z'\\ t=t'\end{cases}
$$

パラメータは $\delta\varphi$ である。$-p_xy+p_yx=\mathrm{Const}$ が得られ、すなわち**角運動量 $l_z$ が保存する**。

系は球対称性ももつので $z$ は任意にとれ、したがって $\vec l$ が保存する。球座標では

$$
L=\frac12m\big(\dot r^2+r^2\dot\theta^2+r^2\dot\varphi^2\sin^2\theta\big)-V(r)
$$

$\varphi$ は循環座標であり、これからも $l_z$ の保存が得られる。

$\vec l$ 保存 $\Rightarrow m$ は平面運動をする $\Rightarrow$ 極座標系。Lagrangian：$L=\frac12m(\dot r^2+r^2\dot\varphi^2)-V(r)$。$\varphi$ は循環座標である：

$$
\frac{\partial L}{\partial \dot\varphi}=mr^2\dot\varphi=l\ \text{保存},\qquad\text{逆に解くと}\quad \dot\varphi=\frac{l}{mr^2}
$$

Routh 関数

$$
\begin{aligned} R&=\sum_{k\,\text{循環座標}}\dot q_kp_k-L=\dot\varphi\cdot l-L=\frac{l^2}{mr^2}-\Big(\frac12m\dot r^2+\frac m2r^2\Big(\frac{l}{mr^2}\Big)^2-V(r)\Big)\\ &=-\frac12m\dot r^2+\underbrace{\frac{l^2}{2mr^2}+V(r)}_{V_{\text{eff}}(r)}\qquad\text{1 次元運動に帰着する} \end{aligned}
$$

Routh Eq.

$$
m\ddot r=-\frac{dV_{\text{eff}}(r)}{dr}=F(r)+\frac{l^2}{mr^3}
$$

$u=\dfrac1r$、$du=-\dfrac{dr}{r^2}$ を導入すると、

$$
\dot r=-r^2\frac{du}{d\theta}\dot\theta=-\frac lm\frac{du}{d\theta},\qquad \ddot r=-\frac lm\frac{d^2u}{d\theta^2}\dot\theta=-\frac{l^2}{m^2r^2}\frac{d^2u}{d\theta^2}
$$

したがって

$$
-\frac{l^2}{mr^2}u''=F\Big(\frac1u\Big)+\frac{l^2}{mr^3}
$$

> **【Binet Eq.】**
> 
> $$\frac{l^2u^2}{m}\Big(\frac{d^2u}{d\varphi^2}+u\Big)=-F\Big(\frac1u\Big)$$
>

B. P. M. Binet Eq.

### 5.2　Kepler 問題

逆二乗力のもとで $F(r)=-\dfrac{k}{r^2}$ である。Binet Eq.

$$
\frac{l^2}{m}u^2\Big(\frac{d^2u}{d\varphi^2}+u\Big)=ku^2\ \Rightarrow\ \frac{d^2u}{d\varphi^2}+u=\frac{mk}{l^2}
$$

極軸を近日点にとる：$u=A\cos\varphi+\dfrac{mk}{l^2}$。$p=\dfrac{l^2}{mk}$、$e=pA$ とおくと、

$$
r=\frac{p}{1+e\cos\varphi}\qquad\text{円錐曲線}
$$

Lagrangian は $t$ をあらわに含まない $\Rightarrow E=\sum p_k\dot q_k-L$ が保存する。これより

$$
e=\sqrt{\frac{2El^2}{mk^2}+1}
$$

$E<0$、$0\le e<1$ として周期を計算しよう。半長軸 $a=\dfrac{p}{1-e^2}$、エネルギー $E=-\dfrac{k}{2a}$。代入して

$$
\begin{aligned} &\frac12m\dot r^2+\frac{l^2}{2mr^2}-\frac kr=E\\ \Rightarrow\ &\dot r=\sqrt{\frac km\Big(\frac2r-\frac1a\Big)-\frac{l^2}{m^2r^2}}\quad(\pm)\\ \Rightarrow\ &dt=\sqrt{\frac mk}\,\frac{r\,dr}{\sqrt{2r-\frac{r^2}{a}-a(1-e^2)}}\quad(\pm) \end{aligned}
$$

離心近点角 $\psi$（eccentric anomaly）を導入して上の積分を解く：$r=a(1-e\cos\psi)$ $\Rightarrow$

$$
\begin{aligned} dt&=\sqrt{\frac mk}\,\frac{ea^2(1-e\cos\psi)\sin\psi\,d\psi}{\sqrt a\sqrt{2(1-e\cos\psi)-(1-e\cos\psi)^2-(1-e^2)}}\\ &=\sqrt{\frac{ma^3}{k}}\,\frac{e(1-e\cos\psi)\sin\psi\,d\psi}{e\sin\psi}=\sqrt{\frac{ma^3}{k}}(1-e\cos\psi)\,d\psi \end{aligned}
$$

周期

$$
\tau=\int_{\psi=0}^{\psi=2\pi}dt=\sqrt{\frac{ma^3}{k}}\int_0^{2\pi}(1-e\cos\psi)\,d\psi=2\pi\sqrt{\frac{ma^3}{k}}
$$

離心近点角と真近点角：

$$
\sqrt{1-e}\tan\frac\varphi2=\sqrt{1+e}\tan\frac\psi2
$$

![図 27](/posts/analytical-mechanics-note/fig_27.png)

幾何学的な意味。

**Kepler 問題に特有の保存量**　運動方程式 $\dot{\vec p}=-f(r)\dfrac{\vec r}{r}$（$\vec p$：運動量）を考える：

$$
\begin{aligned} \dot{\vec p}\times\vec l&=\dot{\vec p}\times(\vec r\times\vec p)=-\frac{mf(r)}{r}\big(\vec r\times(\vec r\times\dot{\vec r})\big) =-\frac{mf(r)}{r}\big((\vec r\cdot\dot{\vec r})\vec r-r^2\dot{\vec r}\big)\\ &=-mf(r)(\dot r\vec r-r\dot{\vec r})=-mf(r)r^2\Big(\frac{\dot r\vec r}{r^2}-\frac{\dot{\vec r}}{r}\Big)=mf(r)r^2\frac{d}{dt}\Big(\frac{\vec r}{r}\Big) \end{aligned}
$$

$\vec l$ が保存するので、$\dot{\vec p}\times\vec l=\dfrac{d}{dt}(\vec p\times\vec l)$

$$
\begin{aligned} \Rightarrow\ &\frac{d}{dt}(\vec p\times\vec l)=mf(r)r^2\frac{d}{dt}(\hat r)\qquad(\text{Kepler}\ f(r)=k/r^2)\\ \Rightarrow\ &\frac{d}{dt}(\vec p\times\vec l-mk\hat r)=0 \end{aligned}
$$

ここで $\vec F(r)=-f(r)\dfrac{\vec r}{r}$ とおいていたことに注意する。

> **【Laplace–Runge–Lenz ベクトル（ラプラス＝ルンゲ＝レンツ・ベクトル、LRL ベクトル）】**
> 
> $$\vec A=\frac{1}{mk}\vec p\times\vec l-\frac{\vec r}{r}$$
>

$\vec A\cdot\vec l=0$ は容易に示せる：$\vec A$ は軌道面内にある。

$$
\begin{aligned} \vec A\cdot\vec r=Ar\cos\theta&=\frac1{mk}(\vec p\times\vec l)\cdot\vec r-r=\frac1{mk}(\vec r\times\vec p)\cdot\vec l-r=\frac{l^2}{mk}-r \end{aligned}
$$

これより

$$
\frac1r=\frac{mk}{l^2}(1+A\cos\theta)
$$

したがって

$$
{}|\vec A|=e=\Big|\frac1{mk}\vec p\times\vec l-\frac{\vec r}{r}\Big|
$$

**Discussion**　Kepler 問題の保存量：エネルギー $E$、角運動量 $\vec l$、LRL ベクトル $\vec A$ の計 7 成分。

Lagrangian は $(\vec r,\dot{\vec r},t)$ の 7 変数関数 $\Rightarrow$ 6 個の運動の積分に対応する（$x,y,z$ についての 2 階 ODE）。そのうち 1 個は時間の定数 $t_0$ $\to$ 独立な運動の積分は 5 個である。2 つの自由度を消すために 2 本の関係式が必要となる：

$$
(1)\ \vec A\cdot\vec l=0,\qquad (2)\ A^2=1+2El^2/(mk^2)
$$

一方、Noether：保存量 $\Leftrightarrow$ 対称性。LRL ベクトル $\Leftrightarrow$ 無限小変換（準対称変換）：

$$
x_i'=x_i+\frac1{2mk}\big[2p_ix_j-x_ip_j-(\vec r\cdot\vec p)\delta_{ij}\big]\Delta a_j
$$

添字 $j$ の変換が保存量 $A_j$ を与える。

### 5.3　3 次元球対称調和振動子

$$
L=\frac12m\dot{\vec r}^{\,2}-\frac12kr^2,\qquad \vec F=-k\vec r\ \Rightarrow\ \text{運動方程式}\quad m\ddot{\vec r}=-k\vec r
$$

$\Rightarrow$ 軌道

$$
x=a\cos(\omega t+\phi),\quad y=b\sin(\omega t+\phi)\qquad\text{または}\quad \frac{x^2}{a^2}+\frac{y^2}{b^2}=1
$$

エネルギー $E=\frac12k(a^2+b^2)$、角運動量 $L=m\omega ab$。

Kepler 問題と同様に、球対称調和振動子にも独立な保存量が存在する。

$$
\vec A=\sqrt{\frac{m\omega}{2}}\,\vec r+\frac{i}{\sqrt{2m\omega}}\,\vec p,\qquad \vec A^*=\sqrt{\frac{m\omega}{2}}\,\vec r-\frac{i}{\sqrt{2m\omega}}\,\vec p
$$

ダイアド

$$
\mathcal N=A^*A=\underbrace{\Big(\frac{m\omega}{2}\vec r\vec r+\frac1{2m\omega}\vec p\vec p\Big)}_{\text{対称：6 成分}}+\underbrace{\frac i2(\vec r\vec p-\vec p\vec r)}_{\text{反対称：3 成分、角運動量 }\vec l\text{}}
$$

$\mathcal N$ は対称部分と反対称部分に分けられる。トレース（対角和）$\frac{m\omega}{2}r_ir_i+\frac{p_ip_i}{2m\omega}$ はエネルギー$/\omega$ であり、$(\vec a\vec b)_{ij}=a_ib_j$、すなわち $E=\omega\cdot\mathrm{Trace}(\mathcal N)$（反対称部分の Trace $=0$）。$\Downarrow$ 残りの 5 成分が新たな保存量である。

$\mathcal N$ が保存量であることを示そう：

$$
\begin{aligned} \frac{d\mathcal N}{dt}&=\dot A^*A+A^*\dot A\\ &=\Big(\sqrt{\frac{m\omega}{2}}\dot{\vec r}-\frac{i}{\sqrt{2m\omega}}\dot{\vec p}\Big)\Big(\sqrt{\frac{m\omega}{2}}\vec r+\frac{i}{\sqrt{2m\omega}}\vec p\Big) +\Big(\sqrt{\frac{m\omega}{2}}\vec r-\frac{i}{\sqrt{2m\omega}}\vec p\Big)\Big(\sqrt{\frac{m\omega}{2}}\dot{\vec r}+\frac{i}{\sqrt{2m\omega}}\dot{\vec p}\Big) \end{aligned}
$$

$\dot{\vec r}=\dfrac{\vec p}{m}$、$\dot{\vec p}=-m\omega^2\vec r$ $\Rightarrow\dfrac{d\mathcal N}{dt}=0$：$\mathcal N=A^*A$ は保存する。

球座標での 3D 調和振動子はもっと複雑である。Binet Eq.

$$
\begin{aligned} &\frac{l^2u^2}{m}\Big(\frac{d^2u}{d\varphi^2}+u\Big)=-F\Big(\frac1u\Big)\\ \Rightarrow\ &u^3u''+u^4=\alpha^2\equiv\frac{mk}{l^2}=\frac{m^2\omega^2}{l^2} \end{aligned}
$$

$u$ は $\varphi$ の関数で、$w=u^2$ とおくと $w'=2uu'$、$w''=2uu''+2u'^2$ である。Binet 方程式に代入する：

$$
\begin{aligned} \Rightarrow\ &2ww''-w'^2=4(\alpha^2-w^2),\qquad 2w''=\frac{d(w'^2)}{dw}\\ \Rightarrow\ &w\frac{d(w'^2)}{dw}-w'^2=4(\alpha^2-w^2)\\ \Rightarrow\ &w'^2=8\beta w-4\alpha^2-4w^2\qquad(\beta\ \text{は積分定数})\\ \Rightarrow\ &w=u^2=\frac1{r^2}=\beta-\sqrt{\beta^2-\alpha^2}\cos2\varphi \end{aligned}
$$

極座標での楕円の方程式

$$
\frac1{r^2}=\frac12\Big(\frac1{a^2}+\frac1{b^2}\Big)-\frac12\Big(\frac1{b^2}-\frac1{a^2}\Big)\cos2\varphi
$$

$$
\alpha=\frac1{ab}=\frac{m\omega}{l},\qquad \beta=\frac12\Big(\frac1{a^2}+\frac1{b^2}\Big)=\frac{mE}{l^2}
$$

### 5.4　中心力場中の質点の運動：一般の場合

保存量

$$
l=mr^2\dot\varphi,\qquad E=\frac12m(\dot r^2+r^2\dot\varphi^2)+V(r)=\frac12m\dot r^2+\frac{l^2}{2mr^2}+V(r)
$$

$$
\begin{aligned} \Rightarrow\ &dt=\frac{dr}{\sqrt{\frac2m[E-V(r)]-\frac{l^2}{m^2r^2}}}\qquad\text{}\leadsto\text{ 周期}\\ &d\varphi=\frac{l\,dt}{mr^2}=\frac{l\,dr}{r^2\sqrt{2m(E-V(r))-\frac{l^2}{r^2}}}\qquad\text{}\leadsto\text{ 軌道の閉性} \end{aligned}
$$

### 5.5　ベルトランの定理

Binet Eq. $\dfrac{d^2u}{d\varphi^2}+u=-\dfrac{m}{l^2u^2}F\Big(\dfrac1u\Big)$。$J(u)\equiv-\dfrac{m}{l^2u^2}F\Big(\dfrac1u\Big)$ とおくと、

$$
\frac{d^2u}{d\varphi^2}+u=J(u)
$$

円軌道の運動 $r_0\equiv\dfrac1{u_0}$ について、$r_0$ は方程式 $u_0=J(u_0)$ の解である。

軌道の安定条件を得るために、微小な摂動 $\delta u=u-u_0=\xi$ を考える：

$$
J(u)=J(u_0)+J'(u_0)\xi+\frac12J''(u_0)\xi^2+\frac16J'''(u_0)\xi^3+O(\xi^4)
$$

方程式に代入すると

$$
\frac{d^2\xi}{d\varphi^2}+\beta^2\xi=\frac12J''(u_0)\xi^2+\frac16J'''(u_0)\xi^3+O(\xi^4),\qquad \beta^2\equiv1-J'(u_0)
$$

**1 次のみをとる**と、$\dfrac{d^2\xi}{d\varphi^2}+\beta^2\xi=0$ となる。

安定条件は $\beta^2>0$ であり、軌道が同時に閉じるならば $\beta$ は有理数である。

$$
\begin{aligned} J(u)&\equiv-\frac{m}{l^2u^2}F\Big(\frac1u\Big)\\ \Rightarrow\ J'(u)&=-\frac{m}{l^2}\Big[-\frac{2F(\frac1u)}{u^3}+\frac1{u^2}\frac{dF(\frac1u)}{du}\Big]=-\frac{2J(u)}{u}+\frac{J(u)}{F(\frac1u)}\frac{dF(\frac1u)}{du} \end{aligned}
$$

$\beta$ の表式

$$
\beta^2=1-J'(u_0)=1-\Big(-\frac{2J(u_0)}{u_0}+\frac{J(u_0)}{F(\frac1{u_0})}\frac{dF(\frac1u)}{du}\Big|_{u=u_0}\Big)=3-\frac{u_0}{F(\frac1{u_0})}\frac{dF(\frac1u)}{du}\Big|_{u=u_0}
$$

ここで、任意の $u_0$ に対して成り立つ場合を考える：

$$
\frac{dF}{dr}=(\beta^2-3)\frac Fr
$$

これが**安定軌道**の存在のために、中心力の半径依存性が満たすべき必要条件である（一定の軌道 $r=r(\varphi)$ に対する $F(r)$ への要請）。すなわち中心力は半径 $r$ のべき関数であり、その形は

$$
F(r)=-kr^{\beta^2-3}
$$

$\beta^2>0$ であるから、中心力の半径に対するべき指数は $\beta^2-3>-3$ である。

$$
J(u)=\frac{mk}{l^2}u^{1-\beta^2}
$$

微分方程式を振り返ると

$$
\frac{d^2\xi}{d\varphi^2}+\beta^2\xi=\frac12J''(u_0)\xi^2+\frac16J'''(u_0)\xi^3+O(\xi^4)
$$

真の軌道は円軌道と異なるので、$J(u)$ の高次項の影響を考えなければならず、対応する $\xi$ には高周波成分が現れる：

$$
\xi(\varphi)=\xi_0+\xi_1\cos(\beta\varphi)+\xi_2\cos(2\beta\varphi)+\cdots
$$

方程式に代入し、$\xi_0$ と $\xi_2$ は $\xi_1^2$ のオーダー（?）、$\xi_3$ は $\xi_1^3$ のオーダーであるとする：

$$
\begin{aligned} &\beta^2\xi_0-3\beta^2\xi_2\cos(2\beta\varphi)-\sum(n^2-1)\xi_n\cos(n\beta\varphi)\\ ={}&\frac{J''(u_0)}{2}\big(\xi_0+\xi_1\cos(\beta\varphi)+\xi_2\cos(2\beta\varphi)+\cdots\big)^2 +\frac{J'''(u_0)}{6}\big(\xi_0+\xi_1\cos(\beta\varphi)+\xi_2\cos(2\beta\varphi)+\cdots\big)^3 \end{aligned}
$$

（2 乗から $\frac12$ が出ることから、$\xi_0$ が $\xi_1^2$ のオーダーであることが説明される）

$$
\begin{aligned} \Rightarrow\ &\xi_0=\xi_1^2\frac{J''(u_0)}{4\beta^2}&&\cos(0\beta\varphi)\ \text{項}\\ &(2\xi_1\xi_0+\xi_1\xi_2)\frac{J''(u_0)}{2}+\xi_1^3\frac{J'''(u_0)}{8}=0&&\cos(1\beta\varphi)\ \text{項}\\ &\xi_2=-\xi_1^2\frac{J''(u_0)}{12\beta^2}&&\cos(2\beta\varphi)\ \text{項} \end{aligned}
$$

$J(u)=\dfrac{mk}{l^2}u^{1-\beta^2}$ より

$$
\begin{aligned} J'(u_0)&=(1-\beta^2)\frac{mk}{l^2}u_0^{-\beta^2}=(1-\beta^2)\frac{J(u_0)}{u_0}=1-\beta^2\\ J''(u_0)&=(-\beta^2)(1-\beta^2)\frac{mk}{l^2}u_0^{-\beta^2-1}=-\frac{\beta^2(1-\beta^2)}{u_0}\\ J'''(u_0)&=\frac{\beta^2(1-\beta^2)(1+\beta^2)}{u_0^2} \end{aligned}
$$

$\xi_0$、$\xi_2$ の表式に代入すると

$$
\xi_0=-\frac{(1-\beta^2)\xi_1^2}{4u_0},\qquad \xi_2=\frac{(1-\beta^2)\xi_1^2}{12u_0}
$$

$\cos(1\beta\varphi)$ の項の係数が満たす等式に代入する：

$$
\begin{aligned} &\Big[2\xi_1\Big(-\frac{(1-\beta^2)\xi_1^2}{4u_0}\Big)+\xi_1\frac{(1-\beta^2)\xi_1^2}{12u_0}\Big]\frac{-\frac{\beta^2(1-\beta^2)}{u_0}}{2}+\xi_1^3\frac{\frac{\beta^2(1-\beta^2)(1+\beta^2)}{u_0^2}}{8}=0\\ \Rightarrow\ &\Big[-\frac12(1-\beta^2)+\frac1{12}(1-\beta^2)\Big]\Big(-\frac12\Big)\beta^2(1-\beta^2)+\frac{\beta^2(1-\beta^2)(1+\beta^2)}{8}=0\\ &\beta^2(1-\beta^2)\Big[\frac{1+\beta^2}{8}+\frac5{24}(1-\beta^2)\Big]=0 \end{aligned}
$$

これより

$$
\beta^2(1-\beta^2)(4-\beta^2)=0\qquad\text{}F(r)\propto r^{\beta^2-3}\text{}
$$

> **【まとめ（ベルトラン）】**
>
> 質点が中心力を受けて**安定な閉軌道**をもつのは、Kepler（$\beta^2=1$）と球調和振動子（$\beta^2=4$）の 2 つの場合に限られる。

Newton：さらに**逆三乗力**を付け加えると

$$
\Delta F(r)=-\frac{l^2}{mr^3}(1-\alpha^2),\qquad \alpha=m/n\ \text{は有理数}
$$

質点の軌道はやはり閉じる：粒子が $m$ 周公転する時間は、もとの $n$ 周公転する時間に等しい。

$$
\begin{aligned} u''+u=J(u)&=-\frac{m}{l^2u^2}F\Big(\frac1u\Big)=-\frac{m}{l^2u^2}\Big(-ku^2-\frac{l^2}{m}(1-\alpha^2)u^3\Big)=\frac{mk}{l^2}+(1-\alpha^2)u\\ \Rightarrow\ u''+\alpha^2u&=\frac{mk}{l^2}\qquad\text{歳差する楕円} \end{aligned}
$$

線形力に $\Delta F\sim r^{-3}$ を加えても $m\tau=n\tau_0$ とできる。

### 5.6　運動の周期からポテンシャルエネルギー分布を求める

周期は一般に $\leftarrow$ ポテンシャルエネルギー、初期条件で決まる。1 次元運動

$$
\tau(E)=\sqrt{2m}\int_{x_1}^{x_2}\frac{dx}{\sqrt{E-V(x)}}\qquad(x_1\ \text{と}\ x_2\ \text{は 2 つの端点})
$$

$\tau$ は一般にエネルギー $E$ の関数である $\Downarrow$ Q：周期 $\tau$ から逆にエネルギー $E$ を解けるか。

![図 28](/posts/analytical-mechanics-note/fig_28.png)

*図中の表記：对确定的 = 確定した〜に対して*

書き換えると

$$
\tau(E)=\sqrt{2m}\int_{x_1}^{x_2}\frac{dx}{\sqrt{E-V(x)}},\qquad \tau(E)=\sqrt{2m}\int_0^E\Big(\frac{dx_2}{dV}-\frac{dx_1}{dV}\Big)\frac{dV}{\sqrt{E-V}}
$$

区間 $(x_1,x_2)$ 内でポテンシャルエネルギーが最小となる点を零点にとる。次の積分を計算する：

$$
\begin{aligned} \int_0^y\frac{\tau(E)\,dE}{\sqrt{y-E}}&=\sqrt{2m}\int_0^ydE\int_0^E\Big(\frac{dx_2}{dV}-\frac{dx_1}{dV}\Big)\frac{dV}{\sqrt{(y-E)(E-V)}}\\ &=\sqrt{2m}\int_0^y\Big(\frac{dx_2}{dV}-\frac{dx_1}{dV}\Big)dV\int_V^y\frac{dE}{\sqrt{(y-E)(E-V)}}\\ &=\sqrt{2m}\int_0^y\Big(\frac{dx_2}{dV}-\frac{dx_1}{dV}\Big)dV\,(\pi) \end{aligned}
$$

（$dV$ は下限 $x_1$、上限 $x_2$ をもつ；$x_2|_0^V=x_2$、$x_1|_0^V=x_1$）$y=V$ とおくと

> **【周期からポテンシャルを逆算する】**
> 
> $$x_2(V)-x_1(V)=\frac1{\pi\sqrt{2m}}\int_0^V\frac{\tau(E)\,dE}{\sqrt{V-E}}$$
>

たとえば単振動では $\tau=2\pi\sqrt{m/k}$ は $E$ によらないので、$x_2(V)-x_1(V)=2\sqrt{2V/k}$。ポテンシャル関数の対称性 $x=x_2=-x_1$ より $\Rightarrow x=\sqrt{2V/k}$、$V=\frac k2x^2$。

Kepler 問題への応用：周期 $\tau(E)=2\pi\sqrt{\dfrac{ma^3}{k}}$、$E=-\dfrac{k}{2a}$ は既知とする

$$
\Rightarrow\ \tau(E)=2\pi\sqrt{\frac{m(-\frac{k}{2E})^3}{k}}=2\pi k\sqrt{\frac{-m}{8E^3}}
$$

すると

$$
x_2(V)-x_1(V)=\frac1{\pi\sqrt{2m}}\int_0^V\frac{\tau(E)\,dE}{\sqrt{V-E}}\qquad\text{発散？}
$$

![図 29](/posts/analytical-mechanics-note/fig_29.png)

### 5.7　散乱問題

中心力は $r\to\infty$ で 0 に近づくこと、すなわち $\lim_{r\to\infty}F(r)=0$ を要求する。

**微分散乱断面積**（cross section）

$$
\sigma(\Omega)\,d\Omega=\frac{\text{単位時間に単位立体角 }d\Omega\text{ 内の粒子数}}{\text{粒子の入射強度}}
$$

**衝突パラメータ**（impact parameter） $\rho$：

$$
2\pi\rho\,d\rho=2\pi\sigma(\theta)\sin\theta\,d\theta\ \Rightarrow\ \sigma(\theta)=\frac{\rho}{\sin\theta}\Big|\frac{d\rho}{d\theta}\Big|
$$

$$
\sigma_{\text{tot}}=2\pi\int_0^\pi\sigma(\theta)\sin\theta\,d\theta\qquad\text{（全散乱断面積）}
$$

![図 30](/posts/analytical-mechanics-note/fig_30.png)

*図中の表記：斥力 = 斥力、引力 = 引力*

$\psi$：軌道の近点角。斥力：$2\psi+\theta=\pi$；引力：$2\psi-\theta=\pi$。軌道方程式から

$$
\psi=\int_{r_{\min}}^\infty\frac{dr}{r^2\sqrt{\frac{2m}{l^2}[E-V(r)]-\frac1{r^2}}}
$$

エネルギー $E$、角運動量 $l$ が保存するので、衝突パラメータは $\sqrt{2mE}\,\rho=l$ と表せる

$$
\Rightarrow\ \theta(\rho)=\Big|\pi-2\int_0^{u_0}\frac{\rho\,du}{\sqrt{1-\frac VE-\rho^2u^2}}\Big|
$$

e.g. クーロン斥力では $\sigma(\theta)=\dfrac14\Big(\dfrac{k}{2E}\Big)^2\csc^4\dfrac\theta2$E. Rutherford。

e.g. 剛体球ポテンシャル $V(r)=\begin{cases}\infty,&r< a\\0,&r>a\end{cases}$：

$$
\theta(\rho)=\pi-2\arcsin\frac\rho a,\qquad \sigma(\theta)=\frac{a^2}{4},\qquad \sigma_{\text{tot}}=\pi a^2
$$

（全散乱断面積の幾何学的な意味）

2 つの剛体球の衝突では $a=R_1+R_2$。

![図 31](/posts/analytical-mechanics-note/fig_31.png)

e.g. **衝突パラメータが非常に大きい**場合、$\rho$ は大きく、力の中心から遠く離れている：中心力は粒子のエネルギーに比べて小さく、散乱角 $\theta$ は非常に小さい。

![図 32](/posts/analytical-mechanics-note/fig_32.png)

$$
\begin{aligned} &\sin\theta=\frac{p_y}{mv_\infty},\qquad p_y=\int_{-\infty}^{+\infty}F_y\,dt=-\int_{-\infty}^{+\infty}\frac yr\frac{dV}{dr}\,dt\\ &y\approx\rho,\qquad dt\approx\frac{dx}{v_\infty}=\frac{r\,dr}{v_\infty\sqrt{r^2-\rho^2}}\\ &\sin\theta\approx\theta\approx\frac{p_y}{mv_\infty}=\frac{-\int\frac{\rho\,dr}{v_\infty\sqrt{r^2-\rho^2}}\frac{dV}{dr}}{mv_\infty}=-\frac{\rho}{2E}\cdot2\int_\rho^\infty\frac{dV}{dr}\frac{dr}{\sqrt{r^2-\rho^2}} \end{aligned}
$$

$V\sim r$ の関係が既知であれば、この式を用いて $\rho$ が大きいときの散乱断面積を計算できる。

### 5.8　実験室系と重心系

二体 $\to$ 重心系：上の議論では $\theta$ は変わらず、軌道のスケールだけが変わる。重心系 $\to$ 実験室系。

![図 33](/posts/analytical-mechanics-note/fig_33.png)

$$
\vec V_c=\frac{m_1\vec v_\infty}{m_1+m_2}=\frac{\mu}{m_2}\vec v_\infty,\qquad \mu=\frac{m_1m_2}{m_1+m_2}
$$

重心系では $m_1v_1'=m_2v_2'=p$ であり、重心系での全エネルギーは $\dfrac{p^2}{2\mu}$。初期エネルギー（重心系）

$$
E_0=\frac12m_1v_\infty^2-\frac12(m_1+m_2)V^2=\frac{m_2^2V^2}{2\mu}
$$

弾性散乱ではエネルギーが保存し $E=E_0$ なので、$v_1'=\dfrac{m_2}{m_1}V$ となる。$\vec v_1=\vec V+\vec v_1'$ を成分で書くと

$$
\begin{cases}v_1\sin\theta=v_1'\sin\theta'\\ v_1\cos\theta=V+v_1'\cos\theta'\end{cases} \ \Rightarrow\ \tan\theta=\frac{\sin\theta'}{\cos\theta'+m_1/m_2}
$$

これが重心系の散乱角 $\theta'$ と実験室系の散乱角 $\theta$ との関係である。

$2\pi\sin\theta\,d\theta$ 内の粒子は $2\pi\sin\theta'\,d\theta'$ 内の粒子に対応する：

$$
2\pi\sigma(\theta)\sin\theta\,d\theta=2\pi\sigma'(\theta')\sin\theta'\,d\theta'\ \Rightarrow\ \sigma(\theta)=\sigma'(\theta')\frac{\sin\theta'}{\sin\theta}\Big|\frac{d\theta'}{d\theta}\Big|
$$

特別な場合：

$$
m_1\ll m_2:\ \theta=\theta',\quad \sigma(\theta)=\sigma'(\theta);\qquad m_1=m_2:\ \theta=\theta'/2,\quad \sigma(\theta)=4\sigma'(2\theta)\cos\theta
$$

identical particles：2 つの粒子は区別できない $\Rightarrow$ 散乱後の 2 粒子はいずれも $\sigma$ に寄与する。重心系では散乱断面積は $\sigma'(\theta')+\sigma'(\pi-\theta')$ となり、実験室系では

$$
\sigma(\theta)=4\big[\sigma'(2\theta)+\sigma'(\pi-2\theta)\big]\cos\theta
$$

全同粒子のラザフォード散乱（$\alpha$ 粒子と He 原子）：

$$
\sigma(\theta)=\Big(\frac{k}{2E}\Big)^2\Big(\frac1{\sin^4\theta}+\frac1{\cos^4\theta}\Big)\cos\theta
$$

## Chap. 6　平衡配位付近の微小振動

一般化力がポテンシャルをもつ場合、$V(q)$ の極小が平衡配位 $q_i=q_{i0}$ に対応し、これを**平衡配位**（equilibrium configuration）と呼ぶ。平衡配位では一般化力は 0 である。$V(q)$ が極小であることから

$$
Q_i=-\frac{\partial V}{\partial q_i}\Big|_{q=q_0}=0
$$

平衡配位の近傍で Taylor 展開すると

$$
V(q)=V(q_0)+\frac12\sum_{i=1}^f\sum_{j=1}^fk_{ij}x_ix_j+\cdots\qquad k_{ij}=\frac{\partial^2V}{\partial q_i\partial q_j}\Big|_{q=q_0}
$$

（1 次の項は 0）$K$ は対称であり、$q_0$ が極小配位ならば **$K$ は正定値**である。

定常な拘束のもとでの運動エネルギー（$\dot q$ の 2 次同次項のみをもつ）

$$
T=\frac12\sum_{i=1}^f\sum_{j=1}^fa_{ij}(q)\dot q_i\dot q_j
$$

$q\sim q_0$ の近傍では、$T$ には 0 次の項 $a_{ij}(q_0)$ だけを残せばよく、すなわち

$$
T\big|_{q\approx q_0}=\frac12\sum_{i=1}^f\sum_{j=1}^fm_{ij}\dot q_i\dot q_j,\qquad m_{ij}\equiv a_{ij}(q_0)
$$

定数項 $V(q_0)$ を落とすと、系の Lagrangian は

$$
L=\frac12\sum_{i,j}^f(m_{ij}\dot q_i\dot q_j-k_{ij}q_iq_j)
$$

Lagrange Eq.

$$
\sum_{j=1}^f(m_{ij}\ddot q_j+k_{ij}q_j)=0\qquad\text{線形方程式}
$$

### 6.1　1 次元の微小振動

Lagrangian $L=\frac12m\dot x^2-\frac12kx^2$ $\Rightarrow$ Lagrange Eq. $\ddot x+\omega_0^2x=0$、$\omega_0\equiv\sqrt{k/m}$。解は単振動（SHO）である。

$x$ と $\dot x$ を独立な変数とみなすと $\Rightarrow$

$$
\frac{d}{dt}\begin{pmatrix}x\\ \dot x\end{pmatrix}=\begin{pmatrix}0&1\\ -\omega_0^2&0\end{pmatrix}\begin{pmatrix}x\\ \dot x\end{pmatrix}\qquad\text{対角化を利用できる}
$$

$x$–$\dot x$ の軌跡 $\Rightarrow$ 位相図。

![図 34](/posts/analytical-mechanics-note/fig_34.png)

*図中の表記：欠 = 劣減衰、过 = 過減衰、临界 = 臨界減衰*

系の第一積分は 1 つだけであり、**エネルギー保存**（$2f-1=1$、1 つは初期時刻）：$x=A\cos(\omega_0t+\varphi)$。

ここで（線形の）減衰を導入する：$\ddot x+2\beta\dot x+\omega_0^2x=0$。位相図は上図のとおり（劣減衰、過減衰、臨界減衰）。

弱減衰の条件 $\beta\ll\omega_0$ のもとで、$\omega=\sqrt{\omega_0^2-\beta^2}\approx\omega_0-\beta^2/2\omega_0$。2 次の微小量を無視すると

$$
E(t)=\frac12A^2e^{-2\beta t}\big[k+m\beta\omega\sin2(\omega t+\varphi)+m\beta^2\cos2(\omega t+\varphi)\big]
$$

1 周期で平均をとると $E(t)=\frac12kA^2e^{-2\beta t}$。

$$
\text{特性時間：}\ \tau=\frac1{2\beta}\ \ \text{（鳴動時間）};\qquad \text{品質係数：}\ Q=2\pi\frac{\tau}{T}=\omega\tau\ \Rightarrow\ \text{有効な振動の周期数を表す}
$$

楽器の $Q\sim10^3$、レーザーは $\sim10^7$ である。

外力 $F(t)$ を受ける場合：

$$
L=\frac12m\dot x^2-\frac12kx^2+xF(t),\qquad \text{運動方程式}\quad \ddot x+2\beta\dot x+\omega_0^2x=f(t)\equiv\frac{F(t)}{m}
$$

$\hookrightarrow$ 過渡解 $\to$ 指数的に減衰する；$\hookrightarrow$ 定常解（$f(t)=H\cos\omega t$）$\to$

$$
A=\frac{H}{\sqrt{(\omega^2-\omega_0^2)^2+4\omega^2\beta^2}},\qquad \tan\varphi=\frac{2\omega\beta}{\omega_0^2-\omega^2}
$$

弱減衰の場合のみを考える。$\omega\ll\omega_0$ のとき $A\approx\dfrac{H}{\omega_0^2}$：レイリー散乱——大気分子（電気双極子）が太陽光（電磁波）によって強制振動させられる。電気双極子放射の電力は $P\propto a^2\propto\omega^4$ $\Rightarrow$ 空は青い。

一方、空気中の粒径が大きい粒子、たとえば雲や霧では $\omega\gg\omega_0$ であり、$A\approx H/\omega^2$、$P\propto a^2\propto(\omega^2A)^2$ は近似的に $\omega$ によらない：ミー散乱 $\Rightarrow$ 雲は白い。

$\omega\approx\omega_0$ のときは**共鳴**となり、$\Delta\omega_{\text{FWHM}}\approx2\beta$ であるから、$\Delta\omega_{\text{FWHM}}$ から $\beta$ を求められる。

![図 35](/posts/analytical-mechanics-note/fig_35.png)

*図中の表記：能量） = エネルギー）*

### 6.2　パラメトリック共鳴

系の固有振動数が一定でない場合：$\ddot x+\omega^2(t)x=0$。$\omega^2(t)$ が周期的に変化する、すなわち $\omega^2(t+T)=\omega^2(t)$ ならば、$x(t)$ が方程式の解であれば $x(t+T)$ も解であることが容易にわかる。したがって線形独立な解が 2 つ存在する

$$
x_1(t+T)=\mu_1x_1(t),\qquad x_2(t+T)=\mu_2x_2(t)
$$

と書ける

$$
x_1(t)=\mu_1^{t/T}\Pi_1(t),\qquad x_2(t)=\mu_2^{t/T}\Pi_2(t)
$$

$\Pi_{1,2}$ は周期関数で、周期は $2T/n$、$n=0,1,2,\dots$ となりうる（?）。

微分方程式 $\begin{cases}\ddot x_1+\omega^2(t)x_1=0\\ \ddot x_2+\omega^2(t)x_2=0\end{cases}$

$$
\Rightarrow\ \ddot x_1x_2-x_1\ddot x_2=\frac{d}{dt}(\dot x_1x_2-x_1\dot x_2)=0
$$

したがって $\dot x_1x_2-\dot x_2x_1=\mathrm{const}$ であり、$x_1=\mu_1^{t/T}\Pi_1$、$x_2=\mu_2^{t/T}\Pi_2$ を代入すると：

$$
\begin{aligned} &\Rightarrow\ \mu_1^{t/T}\Big(\frac{\Pi_1}{T}+\Pi_1'\Big)\mu_2^{t/T}\Pi_2-\mu_2^{t/T}\Big(\frac{\Pi_2}{T}+\Pi_2'\Big)\mu_1^{t/T}\Pi_1\\ &=\underbrace{(\mu_1\mu_2)^{t/T}}_{\text{指数的な変化}}\underbrace{(\Pi_1'\Pi_2-\Pi_2'\Pi_1)}_{\text{周期的な変化}}=\mathrm{Const} \end{aligned}
$$

よって $\mu_1\mu_2\equiv1$。

方程式の係数はすべて実数なので、$x_1^*$、$x_2^*$ も解であり、$\{\mu_1,\mu_2\}=\{\mu_1^*,\mu_2^*\}$ である。したがって、$\mu_1,\mu_2$ がともに実数であるか（$\mu_1=\mu_1^*$、$\mu_2=\mu_2^*$）、または $\mu_1=\mu_2^*$ が互いに共役な虚数であるか（$\mu_1=\mu_2^*$、$\mu_2=\mu_1^*$）のどちらかである。

常に次のように書ける

$$
x_1(t)=e^{\alpha t}\Pi_1(t),\qquad x_2(t)=e^{-\alpha t}\Pi_2(t)\qquad\text{（}\alpha\text{ は純虚数でも実数でもよい）}
$$

$\alpha$ が実数のとき、解の 1 つは指数的に増大する：パラメトリック共鳴。

議論：一般に $x_1(t+T)$、$x_2(t+T)$ も方程式の解であるから、次が成り立つはずである

$$
\underbrace{\hat T}_{\text{時間の平行移動}}\begin{pmatrix}x_1\\x_2\end{pmatrix}=M\begin{pmatrix}x_1\\x_2\end{pmatrix}
$$

すると $M$ の対角化の問題になる。

e.g. $\omega^2=\omega_0^2[1+4h\cos(2\gamma t)]$、$\gamma=\omega_0+\varepsilon$、$\varepsilon\ll\omega_0$、$0<4h\ll1$ とする。すると方程式は

$$
\ddot x+\omega_0^2[1+4h\cos(2\gamma t)]x=0
$$

方程式は次の形の解 $x(t)=a(t)\cos(\gamma t)+b(t)\sin(\gamma t)$ をもつ（$a,b$ はゆっくり変化する）：

$$
\begin{aligned} \dot x&=\dot a\cos(\gamma t)-\gamma a\sin\gamma t+\dot b\sin(\gamma t)+\gamma b\cos(\gamma t)\\ \ddot x&\approx-\gamma\dot a\sin(\gamma t)-\gamma^2a\cos\gamma t-\gamma\dot a\sin\gamma t+\gamma\dot b\cos(\gamma t)+\gamma\dot b\cos\gamma t-\gamma^2b\sin\gamma t\\ &=(2\gamma\dot b-\gamma^2a)\cos(\gamma t)-(2\gamma\dot a+\gamma^2b)\sin(\gamma t) \end{aligned}
$$

代入すると

$$
(2\gamma\dot b-\gamma^2a)\cos(\gamma t)-(2\gamma\dot a+\gamma^2b)\sin(\gamma t)+\omega_0^2[1+4h\cos(2\gamma t)](a\cos\gamma t+b\sin\gamma t)
$$

$2\cos(\gamma t)\cos(2\gamma t)=\cos(\gamma t)+\cos(3\gamma t)$、$2\sin(\gamma t)\cos(2\gamma t)=\sin(3\gamma t)-\sin(\gamma t)$ より、高次の微小量と $3\gamma$ の振動数の項を落とすと：

$$
\big[2\gamma\dot b-(\gamma^2-\omega_0^2)a+2h\omega_0^2a\big]\cos(\gamma t)-\big[2\gamma\dot a+(\gamma^2-\omega_0^2)b+2\omega_0^2hb\big]\sin(\gamma t)=0
$$

$a,b$ はゆっくり変化し、1 周期 $\frac{2\pi}{\gamma}$ の間は係数が変わらないので、次が要求される

$$
\begin{cases}2\gamma\dot b+[2\omega_0^2h-(\gamma^2-\omega_0^2)]a=0\\ 2\gamma\dot a+[2\omega_0^2h+(\gamma^2-\omega_0^2)]b=0\end{cases}
$$

$a(t)$、$b(t)$ に関する ODE の連立方程式が得られる（$\dot a,\dot b$ が確かに微小量であることがわかる）。$a=a_0e^{\alpha t}$、$b=b_0e^{\alpha t}$ を代入すると

$$
\begin{cases}2\gamma\alpha b_0+[2\omega_0^2h-(\gamma^2-\omega_0^2)]a_0=0\\ 2\gamma\alpha a_0+[2\omega_0^2h+(\gamma^2-\omega_0^2)]b_0=0\end{cases}
$$

係数が非自明な解をもつ $\Rightarrow$

$$
\begin{vmatrix}2\omega_0^2h-(\gamma^2-\omega_0^2)&2\gamma\alpha\\ 2\gamma\alpha&2\omega_0^2h+(\gamma^2-\omega_0^2)\end{vmatrix}=0\ \Rightarrow\ \alpha^2=\frac1{4\gamma^2}\big[4\omega_0^4h^2-(\gamma^2-\omega_0^2)^2\big]
$$

$\gamma=\omega_0+\varepsilon$ より $\alpha^2\approx\omega_0^2h^2-\varepsilon^2$。したがって $|\varepsilon|<\omega_0h$ のとき系は不安定となり、すなわち $\gamma=\omega_0$ を中心とする $\Delta\gamma=2\omega_0h$ の範囲でパラメトリック共鳴が現れる。

- $\gamma=\omega_0/n+\varepsilon$ の場合にもパラメトリック共鳴は起こるが、$\Delta\gamma$ は小さくなる。上の導出で $x=a\cos(n\gamma t)+b\sin(n\gamma t)$ とおいても得られる。

- 減衰がある場合、パラメトリック共鳴が起こるかどうかは $e^{(\alpha-\beta)t}$ で決まり、$|\varepsilon|\le\sqrt{\omega_0^2h^2-\beta^2}$ が要求される。

e.g. **支点が振動する単振り子**。

![図 36](/posts/analytical-mechanics-note/fig_36.png)

支点に固定した座標系では

$$
\begin{aligned} &l\ddot\theta+(g+\omega^2\eta\cos\omega t)\theta=0\\ &\ddot\theta+\omega_0^2\Big(1+4\frac{\omega^2\eta}{4g}\cos\omega t\Big)\theta=0\\ &\ddot\theta+\omega_0^2(1+4h\cos\omega t)\theta=0,\qquad h\equiv\frac{\omega^2\eta}{4g} \end{aligned}
$$

したがって $\omega=2\omega_0$ の付近でパラメトリック共鳴が起こり、系は不安定になる。

我々は $\omega\gg\omega_0$ の場合により関心がある。$\alpha$ は純虚数である可能性が最も高く、振り子の運動は、振動数 $\omega$ の高周波振動（一般には非調和）に、$\Omega=|\alpha|$ の低周波振動（調和）が加わったものとみなせる。ただし振動数が最小の部分は残す

$$
\theta(t)=A_0\cos\Omega t+A_{1m}\cos(\omega-\Omega)t+A_{1p}\cos(\omega+\Omega)t
$$

$$
\Rightarrow\ \ddot\theta=-\Omega^2A_0\cos\Omega t-A_{1m}(\omega-\Omega)^2\cos(\omega-\Omega)t-A_{1p}(\omega+\Omega)^2\cos(\omega+\Omega)t
$$

$$
\begin{aligned} 2\cos\Omega t\cos\omega t&=\cos(\omega-\Omega)t+\cos(\omega+\Omega)t\\ 2\cos(\omega-\Omega)t\cos\omega t&=\cos\Omega t+\cos(2\omega-\Omega)t\\ 2\cos(\omega+\Omega)t\cos\omega t&=\cos\Omega t+\cos(2\omega+\Omega)t \end{aligned}
$$

方程式に代入すると

$$
\begin{aligned} &\big[(\omega_0^2-\Omega^2)A_0+2h\omega_0^2(A_{1m}+A_{1p})\big]\cos\Omega t +\big\{[\omega_0^2-(\omega-\Omega)^2]A_{1m}+2h\omega_0^2A_0\big\}\cos(\omega-\Omega)t\\ &+\big\{[\omega_0^2-(\omega+\Omega)^2]A_{1p}+2h\omega_0^2A_0\big\}\cos(\omega+\Omega)t \end{aligned}
$$

成立条件：係数が 0 であること。$A_0,A_{1m},A_{1p}$ に関する斉次方程式が非自明な解をもつ：

$$
\Delta=\omega^4\omega_0^2+(8h^2-2)\omega^2\omega_0^4+(1-8h^2)\omega_0^6-\big[\omega^4+(3-8h^2)\omega_0^4\big]\Omega^2+(2\omega^2+3\omega_0^2)\Omega^4-\Omega^6
$$

$h$ が $\omega^2$ に依存する場合を考える：$h=\dfrac{\omega^2\eta}{4g}=\dfrac14\chi\Big(\dfrac{\omega}{\omega_0}\Big)^2$、$\chi\equiv\dfrac{\eta}{l}$。等式は次のように書き換えられる

$$
\frac12\chi^2\omega^6+\Big(1-\frac12\chi^2\Big)\omega^4\omega_0^2-2\omega^2\omega_0^4+\omega_0^6-\Big[\Big(1-\frac12\chi^2\Big)\omega^4+3\omega_0^4\Big]\Omega^2+(2\omega^2+3\omega_0^2)\Omega^4-\Omega^6=0
$$

$\omega\gg\omega_0$、$\chi\ll1$ であり、さらに $\omega\gg\Omega$ であるから、

$$
\Omega^2\approx\omega_0^2+\frac{\chi^2\omega^2}{2}
$$

$\Omega>\omega_0$ かつ $\Omega\ll\omega$ であることがわかる：先の仮定は妥当である。

このほか、単振り子には上下 2 つの平衡位置がある（軽い棒の場合）。一般に頂点の平衡位置は不安定であるが、支点が高周波で振動するとき、単振り子は上側の平衡位置のまわりで微小振動できる可能性がある。

![図 37](/posts/analytical-mechanics-note/fig_37.png)

$\omega_0^2$ を $-\omega_0^2$ に置き換えればよく、このとき

$$
\Omega^2\approx\frac{\chi^2\omega^2}{2}-\omega_0^2
$$

したがって $\chi\omega>\sqrt2\omega_0$ のとき、上側の平衡位置で平衡運動ができる。

### 6.3　高速に交番する場の中での質点の運動

$V(q)$ のもとで 1 次元運動する粒子が、同時に高周波で変化する力を受ける

$$
f(q,t)=h(q)\cos(\omega t+\varphi)
$$

（粒子は $V(q)$ のもとで運動し、位置は複数の周期にわたって大きくは変化しない）運動方程式 $m\ddot q=-\dfrac{dV}{dq}+f$。

粒子は $V$ の作用のもとで滑らかな曲線に沿って運動し、同時にこの軌道の近傍で高周波の微小振動をしていると想像できる。粒子の運動を次のように書く

$$
q(t)=\underbrace{X(t)}_{\text{1 周期内の平均値}}+\underbrace{x(t)}_{\text{高周波の微小振動}}
$$

運動方程式に代入すると

$$
m\ddot X+m\ddot x=-\frac{dV}{dX}-x\frac{d^2V}{dX^2}+f(X,t)+\underbrace{x\frac{\partial f}{\partial X}}_{\text{2 次の微小量}}
$$

右辺第 2 項をひとまず落とすと：

$$
m\ddot x=f(X,t)=h(X)\cos(\omega t+\varphi),\qquad\text{すると}\quad x(t)=-\frac{f(X,t)}{m\omega^2}
$$

積分定数に関する項は高周波の微小振動とは無関係であり、$X$ に含めるべきである。微小振動について 1 周期で平均をとると $\bar x=0$、$\overline{f(X,t)}=0$

$$
\Rightarrow\ m\ddot X=-\frac{dV}{dX}-\frac1{m\omega^2}\overline{f\frac{\partial f}{\partial X}}=-\frac{dV_{\text{eff}}}{dX}
$$

$x\frac{\partial f}{\partial X}$ は高周波振動への寄与としては重要でないが、系の平均運動に対してはむしろ無視できない！

**Def（有効ポテンシャル関数）**

$$
V_{\text{eff}}(X)=V(X)+\frac1{2m\omega^2}\overline{f^2(X,t)}
$$

高周波の場が平均運動 $X$ に及ぼす作用：もとのポテンシャル関数にさらに $\frac1{2m\omega^2}\overline{f^2(X,t)}$ の項が加わる。

3 次元の場合：

$$
-\frac1{m\omega^2}\overline{\vec f\cdot\nabla\vec f}=-\frac1{m\omega^2}\Big[\frac12\nabla\overline{f^2}-\overline{\vec f\times(\nabla\times\vec f)}\Big]
$$

$\nabla\times\vec f=0$（たとえば $\vec f$ がポテンシャルをもつ場合）ならば、やはり有効ポテンシャル関数が存在し、

$$
V_{\text{eff}}(\vec r)=V(\vec r)+\frac1{2m\omega^2}\overline{f^2(\vec r,t)}
$$

高速交番場の理論を使えば、支点が高速振動する単振り子が倒立できることをより容易に説明できる。非慣性系における単振り子の運動方程式

$$
\ddot\theta+\omega_0^2(1-4h\cos\omega t)\theta=0
$$

$\omega$ が非常に大きいとき、高周波の項は次と等価になる

$$
-2h\omega_0^2\theta\cos\omega t=-\chi\omega^2\theta\cos\omega t\ \Rightarrow\ -\chi^2\omega^2\theta/2\qquad\Big(\chi=2h\frac{\omega_0^2}{\omega^2}\Big)
$$

$$
\text{運動方程式}\quad \ddot\theta+\Big(\omega_0^2+\frac12\chi^2\omega^2\Big)\theta=0\qquad\text{（有効ポテンシャル }\frac1{2m\omega^2}\overline{f^2}\text{）}
$$

平均的な軌道について、$\Omega^2=\omega_0^2+\frac12\chi^2\omega^2$。倒立の場合は $\omega_0^2\to-\omega_0^2$ とし、$\chi^2\omega^2>2\omega_0^2$ のとき、倒立したまま振動できる。

**パラメトリック共鳴**（p38：上の内容を整理して書き直したもの）

![図 38](/posts/analytical-mechanics-note/fig_38.png)

$$
a_0(t)=-\omega^2\eta\cos\omega t=-4hg\cos\omega t,\qquad h\equiv\omega^2\eta/(4g)
$$

then $\ddot\theta+\omega_0^2(1+4h\cos\omega t)\theta=0$、$\omega_0=\sqrt{g/l}$。先の結論より $\omega=2\omega_0$ の付近でパラメトリック共鳴が起こり、系の運動は不安定になる。

ここで $\omega\gg\omega_0$ の場合を考える：$\alpha^2=\omega_0^2h^2-\varepsilon^2\Rightarrow\alpha$ は純虚数である。振り子の運動は、振動数 $\omega$ の高周波振動（通常は非調和）の上に、振動数 $\Omega=|\alpha|$ の調和的な変調が加わったものとみなす：

$$
\theta(t)=A_0\cos\Omega t+A_{1m}\cos(\omega-\Omega)t+A_{1p}\cos(\omega+\Omega)t\qquad\text{（解はこのような形をもつ）}
$$

次を用いる

$$
\ddot\theta=-\Omega^2A_0\cos\Omega t-(\omega-\Omega)^2A_{1m}\cos(\omega-\Omega)t-A_{1p}(\omega+\Omega)^2\cos(\omega+\Omega)t
$$

および

$$
\begin{aligned} 2\cos\Omega t\cos\omega t&=\cos(\omega-\Omega)t+\cos(\omega+\Omega)t\\ 2\cos(\omega-\Omega)t\cos\omega t&=\cos\Omega t+\cos(2\omega-\Omega)t\\ 2\cos(\omega+\Omega)t\cos\omega t&=\cos\Omega t+\cos(2\omega+\Omega)t \end{aligned}
$$

$\ddot\theta+\omega_0^2(1+4h\cos\omega t)\theta=0$ に代入し、高周波の項（$\ddot\theta+\omega_0^2\theta$ と $4\omega_0^2h\cos\omega t\,\theta$ の 2 つの部分）を代入する：

$$
\begin{aligned} &\big[(\omega_0^2-\Omega^2)A_0+2h\omega_0^2(A_{1m}+A_{1p})\big]\cos\Omega t +\big\{[\omega_0^2-(\omega-\Omega)^2]A_{1m}+2h\omega_0^2A_0\big\}\cos(\omega-\Omega)t\\ &+\big\{[\omega_0^2-(\omega+\Omega)^2]A_{1p}+2h\omega_0^2A_0\big\}\cos(\omega+\Omega)t=0 \end{aligned}
$$

係数が 0 $\Rightarrow$ $A_0,A_{1m},A_{1p}$ が非自明な解をもつことが要求される：

$$
\det=0\ \Rightarrow\ \omega^4\omega_0^2+(8h^2-2)\omega^2\omega_0^4+(1-8h^2)\omega_0^6-\big[\omega^4+(3-8h^2)\omega_0^4\big]\Omega^2+(2\omega^2+3\omega_0^2)\Omega^4-\Omega^6=0
$$

$h=\dfrac{\omega^2\eta}{4g}=\dfrac14\chi\Big(\dfrac\omega{\omega_0}\Big)^2$、$\chi=\eta/l$ とおくと、

$$
\frac12\chi^2\omega^6+\Big(1-\frac12\chi^2\Big)\omega^4\omega_0^2-2\omega^2\omega_0^4+\omega_0^6-\Big[\Big(1-\frac12\chi^2\Big)\omega^4+3\omega_0^4\Big]\Omega^2+(2\omega^2+3\omega_0^2)\Omega^4-\Omega^6=0
$$

$\Rightarrow\omega\gg\omega_0$、$\chi\ll1$ であり、$\omega^6$ と $\omega^4$ の項だけを残すべきである $\Rightarrow\omega\gg\Omega$

$$
\begin{aligned} \Rightarrow\ &\frac12\chi^2\omega^6+\Big(1-\frac12\chi^2\Big)\omega^4\omega_0^2-\Big(1-\frac12\chi^2\Big)\omega^4\Omega^2+(2\omega^2+3\omega_0^2)\Omega^4-\Omega^6=0\\ \Rightarrow\ &\Omega^2\approx\omega_0^2+\frac{\chi^2}{2}\omega^2\qquad\text{（用いる }\Omega\sim\omega_0\sim\chi\omega\ll\omega\text{）}\\ \Rightarrow\ &\Omega>\omega_0\ \text{同時に}\ \Omega\ll\omega \end{aligned}
$$

倒立した単振り子の場合は $\Omega^2\approx\frac{\chi^2}2\omega^2-\omega_0^2$ となる。$\chi\omega>\sqrt2\omega_0$ ならば、then $\Omega^2>0$ であり、系は上記の平衡位置の近傍で微小振動できる。

**6.3　高速に交番する場の中での質点の運動**（p38 書き直し）

不変の場 $V(q)$ のもとで 1 次元運動する粒子が、同時に高周波で変化する力 $f(q,t)=h(q)\cos(\omega t+\varphi)$ を受ける。高周波：粒子は $V(q)$ の中で運動し、複数の周期にわたって大きくは変化しない。

$$
m\ddot q=-\frac{dV}{dq}+f
$$

粒子は $V$ の作用のもとで滑らかな軌跡に沿って運動し、同時に $f$ の存在により、軌跡の近傍で高周波の微小振動をする：

$$
q(t)=\underbrace{X(t)}_{\text{滑らかな軌跡}}+\underbrace{x(t)}_{\text{高周波振動}},\qquad X(t)=\bar q(t)\quad(\text{}x\text{ は微小量})
$$

$$
m(\ddot X+\ddot x)=\underbrace{-\frac{dV}{dX}-x\frac{d^2V}{dX^2}}_{\frac{\partial V}{\partial q}|_X+\frac{\partial^2V}{\partial q^2}|_Xx\ (\text{}V\text{ の作用変数})}+f(X,t)+x\frac{\partial f}{\partial X}
$$

$x\frac{\partial f}{\partial X}$ の寄与は 2 次の微小量であり、まず落とす；$-x\frac{d^2V}{dX^2}$ も同様である。

$$
\Rightarrow\ m\ddot x=f(X,t)=h(X)\cos(\omega t+\varphi),\qquad\text{積分}\ \Rightarrow\ x(t)=-\frac{f(X,t)}{m\omega^2}
$$

ここで積分定数に関する項は高周波の微小振動とは無関係であり、$X$ に含めるべきである。1 周期の時間で平均をとる：$\bar x=0$ および $\overline{f(X,t)}=0$

$$
m\ddot X=-\frac{dV}{dX}-\frac1{m\omega^2}\overline{f\frac{\partial f}{\partial X}}=-\frac{dV_{\text{eff}}}{dX}\qquad\Big(-\frac1{m\omega^2}f=x\Big)
$$

有効ポテンシャル関数を導入する

$$
V_{\text{eff}}(X)=V(X)+\frac1{2m\omega^2}\overline{f^2(X,t)}\qquad\text{（粒子の平均的な運動を記述するため）}
$$

3 次元の形では：$-\dfrac1{m\omega^2}\overline{\vec f\cdot\nabla\vec f}$（$\Leftarrow$ 交番力が平均的な作用を与える）

$$
=-\frac1{m\omega^2}\Big(\frac12\nabla\overline{f^2}-\overline{\vec f\times(\nabla\times\vec f)}\Big)\qquad\text{（1 次元より 1 項多い）}
$$

$\nabla\times\vec f=0$、たとえば $\vec f$ がポテンシャルをもつ場合には、やはり

$$
V_{\text{eff}}(\vec r)=V(\vec r)+\frac1{2m\omega^2}\overline{f^2(\vec r,t)}
$$

**高速交番場の理論による説明**（支点が高速で振動する倒立振り子）：

$$
\ddot\theta+\omega_0^2(1-4h\cos\omega t)\theta=0,\qquad h=\eta\omega^2/(4g)=\chi\omega^2/4\omega_0^2,\quad \chi=\eta/l
$$

方程式中の高周波の項は次と等価になる

$$
\begin{aligned} &f=4\omega_0^2h\theta\cos\omega t,\qquad \frac{\partial f}{\partial \theta}=4\omega_0^2h\cos\omega t\\ &-\frac1{\omega^2}\overline{f\frac{\partial f}{\partial \theta}}=-\frac1{\omega^2}\cdot8\omega_0^4h^2\theta\\ &\ddot\Theta=-\omega_0^2\Theta-8\frac{\omega_0^4h^2}{\omega^2}\Theta=-\omega_0^2\Theta-\frac12\chi^2\omega^2\Theta \end{aligned}
$$

then $\Omega^2=\omega_0^2+\frac12\chi^2\omega^2$。倒立に対応する場合は $\Omega^2=-\omega_0^2+\frac12\chi^2\omega^2$。

$V(x,y)=\frac12m\omega_0^2(x^2-y^2)$：**鞍面**。鞍面を高速で回転させると $\Rightarrow$

$$
V(x,y,t)=\frac12m\omega_0^2\big[(x^2-y^2)\cos2\omega t+2xy\sin2\omega t\big]
$$

対応する力

$$
\vec f=m\omega_0^2\big\{[-x\cos(2\omega t)-y\sin(2\omega t)]\hat x+[y\cos(2\omega t)-x\sin(2\omega t)]\hat y\big\}
$$

then $\overline{f^2}=m^2\omega_0^4(x^2+y^2)$、対応する有効ポテンシャル関数は

$$
V_{\text{eff}}=\frac{m\omega_0^4}{8\omega^2}(x^2+y^2)+V(X)
$$

（周期的な振動数は $\frac{\omega_0^2}{2\omega}$；交番場以外に外部ポテンシャル場はないので $V(X)=0$）

静電場の中では、電荷は安定な平衡位置をもたない。回転する電場によって電荷を閉じ込めることができる：イオントラップ。

上の交番場の理論 $\to$ 説明は完全ではない。Lagrangian（回転系）：

$$
L=\frac12m(\dot x^2+\dot y^2)+\frac12m\omega^2(x^2+y^2)+m\omega(x\dot y-y\dot x)-\frac12m\omega_0^2(x^2-y^2)
$$

$$
\begin{cases}\ddot x-2\omega\dot y-(\omega^2-\omega_0^2)x=0\\ \ddot y+2\omega\dot x-(\omega^2+\omega_0^2)y=0\end{cases}
$$

$x=Ae^{i\Omega t}$、$y=Be^{i\Omega t}$ とおくと：

$$
\begin{cases}\big((\Omega^2+\omega^2)-\omega_0^2\big)A+2i\omega\Omega B=0\\ -2i\omega\Omega A+\big[(\Omega^2+\omega^2)+\omega_0^2\big]B=0\end{cases}
$$

したがって $\Omega^4-2\omega^2\Omega^2+\omega^4-\omega_0^4=0$ $\Rightarrow\Omega_\pm=\sqrt{\omega^2\pm\omega_0^2}$。$\omega^2>\omega_0^2$ のとき、小球は安定である；そうでなければ解の中の $e^{i\Omega_-t}$ の項が指数的に増大し、不安定になる。$\omega>\omega_0$ のとき、小球の運動は安定である。一般解：

$$
x(t)=Ae^{i\Omega_+t}-\frac{\omega Bi}{\Omega_-}e^{i\Omega_-t},\qquad y(t)=Be^{i\Omega_-t}+\frac{\omega Ai}{\Omega_+}e^{i\Omega_+t}
$$

when $\omega\gg\omega_0$、$\Omega_\pm\approx\omega\pm\dfrac{\omega_0^2}{2\omega}$。$B=Ai$ ととる

$$
\Rightarrow\ x(t)\approx2A\cos\omega t\cos\frac{\omega_0^2}{2\omega}t,\qquad y(t)\approx-2A\sin\omega t\cos\frac{\omega_0^2}{2\omega}t
$$

先の解法では $-x\frac{d^2V}{dX^2}$ の項を落としたが、これは $\frac{d^2V}{dX^2}$ が微小量であることを要求する。微小量でない場合は、$m\omega_0^2=\dfrac{d^2V}{dX^2}$ として、対応する方程式は：

$$
\begin{aligned} &m(\ddot X+\ddot x)=-\frac{dV}{dX}-x\frac{d^2V}{dX^2}+f(X,t)+x\frac{\partial f}{\partial X}\\ &\qquad\downarrow\\ &m\ddot x=-m\omega_0^2x+f(X,t)\qquad\text{（}X\text{ を方程式中で、1 周期内では定数とみなす）}\\ &\qquad\downarrow\\ &\ddot x+\omega_0^2x=F_X(t)/m=f(X,t)/m \end{aligned}
$$

これは減衰のない強制振動の方程式である。解は $x=-\dfrac{f(X,t)}{m(\omega^2-\omega_0^2)}$ であり、有効ポテンシャルは：

$$
V_{\text{eff}}=V(X)+\frac1{2m(\omega^2-\omega_0^2)}\overline{f^2(X,t)}
$$

Discussion：$\omega\gg\omega_0$ のときはもとの結果に戻り、すなわち $\omega_0^2=\frac{d^2V}{dX^2}$ は微小量である。$\omega\sim\omega_0$ では共鳴が起こり、$x$ はもはや微小量ではなく、近似は破綻する！$0<\omega\ll\omega_0$ のときは $x$ はやはり微小量であり、近似法はなお使える：$V_{\text{eff}}=V(X)-\dfrac1{2m\omega_0^2}\overline{f^2(X,t)}$。

高速交番場の効果は先ほどとちょうど逆である。

高周波の電磁波を自由に運動する荷電粒子に照射する場合：電磁波ビームの中心に近く、電場が強い $\Rightarrow$ $V_{\text{eff}}=\dfrac1{2m\omega^2}\overline{f^2(X,t)}$ となり、荷電粒子はビームの中心から追い出される。

同じ場を電気的に中性な分子に照射する場合、分子中の電子は同時に分子の正電荷の核心の作用も受けており、分子は**点電荷**ではなく**電気双極子**に相当する：適当な条件のもとで $0<\omega\ll\omega_0$ となる。このとき高速交番場は $V_{\text{eff}}=-\dfrac1{2m\omega_0^2}\overline{f^2(X,t)}$ を与える：光ピンセット。

![図 39](/posts/analytical-mechanics-note/fig_39.png)

*図中の表記：距离 = 距離、场强（ = 場の強さ（、中心 = 中心、驱离 = 追い出し*

### 6.4　非調和振動

高次の項を考慮する：

$$
V(q)=\frac12kx^2+\underbrace{\frac16V'''\big|_{q=q_0}x^3}_{\text{非対称}}+\frac1{24}V''''\big|_{q=q_0}x^4
$$

まず $V=\frac12kx^2+\frac14cx^4$、$c=\dfrac16\dfrac{d^4V}{dq^4}\Big|_{q=q_0}$ と書く

$$
\Rightarrow\ \ddot x+\omega_0^2x+\varepsilon x^3=0\qquad\text{Duffing Eq.}\quad \varepsilon=c/m
$$

非線形 ODE $\to$ 摂動法：$x=x_0+\varepsilon x_1+\varepsilon^2x_2+\cdots$。

e.g. 摂動法で $x-1-\varepsilon x^3=0$ を解く。$x=x_0+x_1\varepsilon+x_2\varepsilon^2+\cdots$ とおくと、

$$
(x_0+x_1\varepsilon+x_2\varepsilon^2+\cdots)-1-\varepsilon(x_0+x_1\varepsilon+x_2\varepsilon^2+\cdots)^3=0
$$

$$
\begin{aligned} &x_0-1=0&&x_0=1\\ &(x_1-x_0^3)\varepsilon=0&&x_1=1\qquad\Rightarrow\ x=1+\varepsilon+3\varepsilon^2\\ &(x_2-3x_0^2x_1)\varepsilon^2=0&&x_2=3\\ &(x_3-3x_1^2x_0-3x_0^2x_2)\varepsilon^3=0&&x_3=3+3\times3=12 \end{aligned}
$$

反復 $x_{i+1}=1+\varepsilon x_i^3$：

$$
\begin{aligned} x_0&=1&&\leftarrow\ \text{0 次をとる}\\ x_1&=1+\varepsilon x_0^3=1+\varepsilon&&\leftarrow\ \text{1 次をとる}\\ x_2&=1+\varepsilon(1+\varepsilon)^3=1+\varepsilon+3\varepsilon^2&&\leftarrow\ \text{2 次をとる}\\ x_3&=1+\varepsilon(1+\varepsilon+3\varepsilon^2)^3=1+\varepsilon+3\varepsilon^2+12\varepsilon^3 \end{aligned}
$$

**正則摂動**：3 次方程式は $\mathbb C$ に 3 つの解をもつが、摂動では 1 つの解しか得られない。残りの解の $\varepsilon$ への依存性はまったく異なり、その絶対値は $\varepsilon$ が小さくなるとかえって大きくなるので、**特異摂動法**を用いるべきである。

$x$ に変換 $x=\xi/\varepsilon^\mu$ を施す。$\mu>0$ は未定のパラメータである。$x-1-\varepsilon x^3=0$ に代入すると：

$$
\frac{\xi}{\varepsilon^\mu}-1-\varepsilon\frac{\xi^3}{\varepsilon^{3\mu}}=0\ \Rightarrow\ \varepsilon^{2\mu-1}\xi-\varepsilon^{3\mu-1}-\xi^3=0
$$

$\xi$ は $\varepsilon$ への異常な依存性を解消しなければならず、0 次近似は $\varepsilon$ に依存しない 0 でない値となるべきである $\to\varepsilon^{3\mu-1}\ll\varepsilon^{2\mu-1}$、したがって $2\mu-1=0$、$\mu=\frac12$

$$
\to\ \xi^3-\xi+\varepsilon^{1/2}=0
$$

0 次近似解：$\xi=0$、$\xi=\pm1$。$\xi=0$ は先に求めた解に対応し、$\xi=\pm1$ は 2 つの新しい解に対応する（$\varepsilon^{1/2}$ を微小量とみなす）。$\xi=\xi_0+\xi_1\varepsilon^{1/2}+\xi_2\varepsilon+\cdots$ とおく：

$$
\begin{aligned} &(\xi_0^3+3\xi_0^2\xi_1\varepsilon^{1/2}+3\xi_0\xi_1^2\varepsilon+3\xi_0^2\xi_2\varepsilon+\cdots)-(\xi_0+\xi_1\varepsilon^{1/2}+\xi_2\varepsilon+\cdots)+\varepsilon^{1/2}=0\\ &(\xi_0^3-\xi_0)+(3\xi_0^2\xi_1-\xi_1+1)\varepsilon^{1/2}+(3\xi_0\xi_1^2+3\xi_0^2\xi_2-\xi_2)\varepsilon+\cdots=0 \end{aligned}
$$

$$
\xi_0=\pm1\ \to\ \xi=\pm1-\frac12\varepsilon^{1/2}\mp\frac38\varepsilon+\cdots\ \Rightarrow\ x=\pm\varepsilon^{-1/2}-\frac12\mp\frac38\varepsilon^{1/2}+\cdots
$$

反復法でこの 2 つの解を求める：$\xi_{i+1}=\xi_i^3+\varepsilon^{1/2}$ や $\xi_{i+1}=\sqrt[3]{\xi_i-\varepsilon^{1/2}}$ は使えない（収束が遅すぎる）、

$$
\xi_{i+1}=\pm1-\frac12\varepsilon^{1/2}-\frac32(\xi_i\mp1)^2-\frac12(\xi_i\mp1)^3
$$

ここで摂動法を用いて非調和振動の方程式を解く

初期条件：$\ddot x+\omega_0^2x+\varepsilon x^3=0$、$x(t)=x_0(t)+x_1(t)\varepsilon+\cdots$

$$
(\ddot x_0+\ddot x_1\varepsilon+\cdots)+\omega_0^2(x_0+x_1\varepsilon+\cdots)+\varepsilon(x_0+x_1\varepsilon+\cdots)^3=0
$$

$$
\ddot x_0+\omega_0^2x_0=0,\qquad \ddot x_1+\omega_0^2x_1+x_0^3=0
$$

初期条件も $\varepsilon$ について展開する：

$$
x(0)=\underbrace{x_0(0)}_{x_0(t)\text{ 初期条件}}+\underbrace{x_1(0)\varepsilon}_{x_1(t)\text{ 初期条件}}+\cdots=A,\qquad \dot x(0)=\dot x_0(0)+\dot x_1(0)\varepsilon+\cdots=0
$$

すると $x_0(t)=A\cos\omega_0t$。さらに $\cos^3\theta=\frac14\cos3\theta+\frac34\cos\theta$ より

$$
\ddot x_1(t)+\omega_0^2x_1(t)=-\frac{A^3}{4}(\cos3\omega_0t+3\cos\omega_0t)
$$

初期条件から次が解ける

$$
x_1(t)=\frac{1}{32\omega_0^2}(\cos3\omega_0t-\cos\omega_0t)-\underbrace{\frac{3}{8\omega_0}t\sin\omega_0t}_{\text{共鳴（表面的な原因）}}
$$

したがって $x(t)\approx x_0(t)+x_1(t)\varepsilon$。

$t$ が十分大きいとき、$\varepsilon t$ は微小量でなくなりうる $\Rightarrow$ **永年項**。しかしエネルギーは保存するので、このような事態が起こるのは方法の問題である。非調和振動の振動数は振幅に依存するので、$\omega_0$ が不変であるとみなしてはならない。

$\omega$ を $\varepsilon$ の関数と仮定でき、$\varepsilon$ について展開できる

$$
\lambda=\omega^2=\lambda_0+\lambda_1\varepsilon+\lambda_2\varepsilon^2+\cdots
$$

$\tau=\omega t\ \Rightarrow\ \lambda x''+\omega_0^2x+\varepsilon x^3=0$、初期条件 $x(0)=A$、$\omega x'(0)=0$ とおく。いまや $x=x(\tau)$、$\tau=\omega t$ であり、$x''$ には $\omega^2=\lambda$ が余分にかかる。

$$
x(\tau)=x_0(\tau)+x_1(\tau)\varepsilon+x_2(\tau)\varepsilon^2+\cdots
$$

$$
\begin{aligned} \Rightarrow\ &(\lambda_0+\lambda_1\varepsilon+\lambda_2\varepsilon^2+\cdots)(\ddot x_0+\ddot x_1\varepsilon+\ddot x_2\varepsilon^2+\cdots)\\ &+\omega_0^2(x_0+x_1\varepsilon+x_2\varepsilon^2+\cdots)+\varepsilon(x_0+x_1\varepsilon+x_2\varepsilon^2+\cdots)^3=0 \end{aligned}
$$

$$
\begin{cases}\lambda_0\ddot x_0+\omega_0^2x_0=0\\ \lambda_1\ddot x_0+\lambda_0\ddot x_1+\omega_0^2x_1+x_0^3=0\\ \lambda_0\ddot x_2+\lambda_1\ddot x_1+\lambda_2\ddot x_0+\omega_0^2x_2+3x_0^2x_1=0\end{cases}
$$

初期条件にも対応する展開を施す：$x|_{t=0}=A\Rightarrow x_0(0)=A$、$x_i(0)=0$；$\omega\dot x|_{t=0}=0$ より、

$$
\omega=\sqrt\lambda=\sqrt{\lambda_0}\Big\{1+\frac12\frac{\lambda_1}{\lambda_0}\varepsilon+\frac12\Big[\frac{\lambda_2}{\lambda_0}-\frac14\Big(\frac{\lambda_1}{\lambda_0}\Big)^2\Big]\varepsilon^2+\cdots\Big\}
$$

$$
\omega=\omega_0+\omega_1\varepsilon+\omega_2\varepsilon^2+\cdots
$$

これを用いて、$\omega x'(0)=0$ の初期条件は

$$
(\omega_0+\omega_1\varepsilon+\omega_2\varepsilon^2+\cdots)\big[x_0'(0)+x_1'(0)\varepsilon+x_2'(0)\varepsilon^2+\cdots\big]=0
$$

最終的に $x_i'(0)=0$ が求められる。いまや $x_0(0)=A$、$x_0'(0)=0$；$x_1(0)=0$、$x_1'(0)=0$；$x_2(0)=0$、$x_2'(0)=0$ がわかっている。

各次数ごとに定解条件を求める：

$$
\begin{cases}\lambda_0\ddot x_0+\omega_0^2x_0=0\\ \lambda_1\ddot x_0+\lambda_0\ddot x_1+\omega_0^2x_1+x_0^3=0\\ \lambda_0\ddot x_2+\lambda_1\ddot x_1+\lambda_2\ddot x_0+\omega_0^2x_2+3x_0^2x_1=0\end{cases}
$$

$$
x_0(\tau)=A\cos\frac{\omega_0}{\sqrt{\lambda_0}}\tau=A\cos\tau
$$

$\lambda_0=\omega_0^2$ とおいて（ここでは選択として定める）$x_1$ の方程式 $\lambda_0\ddot x_1+\omega_0^2x_1=-\lambda_1\ddot x_0-x_0^3$ に代入する：

$$
\underbrace{x_1''+x_1}_{\text{斉次解 }\cos\tau}=\underbrace{\Big(\frac{\lambda_1A}{\omega_0^2}-\frac{3A^3}{4\omega_0^2}\Big)\cos\tau}_{\text{共鳴が起こる}}-\frac{A^3}{4\omega_0^2}\cos3\tau
$$

$\to$ 共鳴が起こり、永年項が現れる。この方法を用いるのは永年項の影響を取り除くためである。共鳴項を消すために、次のようにおく

$$
\boxed{\lambda_1=\frac34A^2}\qquad\text{振動数の第 1 項を解く}
$$

さらに $x_1(\tau)=\dfrac{A^3}{32\omega_0^2}(\cos3\tau-\cos\tau)$ が解ける。$\tau$ にはすでに $\omega t$ の中の、$\varepsilon$ とともに変化する $\omega$ の項が含まれている。

さらに $x_2$ の方程式 $\lambda_0\ddot x_2+\lambda_1\ddot x_1+\lambda_2\ddot x_0+\omega_0^2x_2+3x_0^2x_1=0$ に代入する

$$
\Downarrow\quad x_2''+x_2=\Big(\frac{\lambda_2A}{\omega_0^2}+\frac{3A^5}{128\omega_0^4}\Big)\cos\tau+\frac{3A^5}{16\omega_0^4}\cos3\tau-\frac{3A^5}{128\omega_0^4}\cos5\tau
$$

同様に、共鳴項を避ける：$\lambda_2=-\dfrac{3A^4}{128\omega_0^2}$、

$$
x_2(\tau)=\frac{A^5}{1024\omega_0^4}(\cos5\tau-24\cos3\tau+23\cos\tau)
$$

すると

$$
\omega^2=\omega_0^2\Big(1+\frac{3A^2}{4\omega_0^2}\varepsilon-\frac{3A^4}{128\omega_0^4}\varepsilon^2+\cdots\Big)
$$

$$
\begin{aligned} x(t)=&\Big(1-\frac{A^2}{32\omega_0^2}\varepsilon+\frac{23A^4}{1024\omega_0^4}\varepsilon^2+\cdots\Big)A\cos\underbrace{\omega t}_{\tau} +\varepsilon\Big(\frac{A^2}{32\omega_0^2}-\frac{24A^4}{1024\omega_0^4}\varepsilon+\cdots\Big)A\cos3\omega t\\ &+\varepsilon^2\Big(\frac{A^4}{1024\omega_0^4}+\cdots\Big)A\cos5\omega t+\cdots \end{aligned}
$$

**Summary**：振動数 $\omega$ は振幅と $\varepsilon$ に依存し、$\omega$、$3\omega$、$5\omega$、$\cdots$ の倍振動数の項が現れる。摂動法を用いる際は、級数が速く収束すること、すなわち $|\varepsilon A^2/\omega_0^2|<1$ を保証しなければならない。

e.g. **相対論的粒子の Kepler 運動**。

Lagrangian

$$
L=-mc^2\sqrt{1-\Big(\frac vc\Big)^2}+\frac kr=-mc\sqrt{c^2-\dot r^2-r^2\dot\varphi^2}+\frac kr
$$

$\varphi$ は循環座標である：

$$
l=\frac{\partial L}{\partial \dot\varphi}=\frac{mcr^2\dot\varphi}{\sqrt{c^2-\dot r^2-r^2\dot\varphi^2}}\quad\text{保存}\qquad\Rightarrow\ \dot\varphi=\frac{l}{mr^2}\frac{\sqrt{1-\dot r^2/c^2}}{\sqrt{1+\frac{l^2}{m^2c^2r^2}}}
$$

ラウス関数

$$
R=mc^2\sqrt{\Big(1+\frac{l^2}{m^2c^2r^2}\Big)\Big(1-\frac{\dot r^2}{c^2}\Big)}-\frac kr
$$

さらに、運動方程式を導く：

$$
\frac{\partial R}{\partial \dot r}=-m\dot r\frac{\sqrt{1+\frac{l^2}{m^2c^2r^2}}}{\sqrt{1-\frac{\dot r^2}{c^2}}}
$$

$u=1/r$ とおくと、$\frac{\partial R}{\partial \dot r}=lu'$、

$$
\begin{aligned} &\frac{d}{dt}\Big(\frac{\partial R}{\partial \dot r}\Big)=\frac{l^2u^2u''}{m}\sqrt{\frac{1-\dot r^2/c^2}{1+\frac{l^2u^2}{m^2c^2}}},\qquad \frac{\partial R}{\partial r}=-\frac{l^2u^2}{m}\sqrt{\frac{1-\dot r^2/c^2}{1+l^2u^2/m^2c^2}}+ku^2\\ \Rightarrow\ &\frac{l^2u^2}{m}(u''+u)\sqrt{\frac{1-\dot r^2/c^2}{1+l^2u^2/m^2c^2}}=ku^2 \end{aligned}
$$

離心率が小さい条件のもとでは $|\dot r/c|\ll1$ であり、根号の中の対応する項は落とせるので、

$$
u''+u=\frac{mk}{l^2}+\frac{ku^2}{2mc^2}
$$

**Binet 方程式の相対論的補正**：非相対論の場合に補正項 $V(r)=-\dfrac{kl^2}{6m^2c^2r^3}$ を 1 つ加えたものに相当する。

$\boxed{p=\dfrac{l^2}{mk}}$、$\boxed{\varepsilon=\dfrac{k}{2mc^2}}$ ととると、

$$
u''+u-\varepsilon u^2=1/p\qquad\text{（非斉次項をもつ非調和振動の方程式）}
$$

$\tau=\omega\varphi$、$\lambda=\omega^2=\lambda_0+\lambda_1\varepsilon+\lambda_2\varepsilon^2+\cdots$、$u=u_0+\varepsilon u_1+\varepsilon^2u_2$ とおくと、

$$
\begin{aligned} &\Big(\frac{d^2u_0}{d\tau^2}+u_0-\frac1p\Big)+\Big(\frac{d^2u_1}{d\tau^2}+u_1-u_0^2+\lambda_1\frac{d^2u_0}{d\tau^2}\Big)\varepsilon\\ &+\Big(\frac{d^2u_2}{d\tau^2}+u_2-2u_0u_1+\lambda_1\frac{d^2u_1}{d\tau^2}+\lambda_2\frac{d^2u_0}{d\tau^2}\Big)\varepsilon^2=0 \end{aligned}
$$

初期状態が近日点にあるとすると $u_0(0)=(1+e_0)/p$ であり、$e_0$ は摂動のないときの系の離心率である。直ちに

$$
\boxed{u_0(\tau)=(1+e_0\cos\tau)/p}\qquad\text{（}e_0\text{ は初期状態の振幅に相当する）}
$$

さらに $u_1$ を求める。次を満たす

$$
\frac{d^2u_1}{d\tau^2}+u_1=u_0^2-\lambda_1\frac{d^2u_0}{d\tau^2}=\frac{2+e_0^2}{2p^2}+\frac{e_0}{p}\Big(\lambda_1+\frac2p\Big)\cos\tau+\frac{e_0^2}{2p^2}\cos2\tau
$$

$\lambda_1=-\dfrac2p$：共鳴の除去。初期条件より

$$
u(0)=u_0,\ \ \frac{du}{d\varphi}\Big|_{\varphi=0}=0\ \Rightarrow\ \begin{cases}u(\tau=0)=u_0\\ \omega u'(\tau=0)=0\end{cases}\ \to\ \begin{cases}u_0(0)=u_0,& u_0'(0)=0\\ u_1(0)=0,& u_1'(0)=0\\ \quad\vdots&\quad\vdots\end{cases}
$$

$$
u_1=\frac{2+e_0^2}{2p^2}-\frac{(6+2e_0^2)\cos\tau+e_0^2\cos2\tau}{6p^2}
$$

解は（$u$ の 1 次近似解）

$$
u=\frac1p\Big[1+\frac{l^2(2+e_0^2)}{4m^2c^2p^2}\Big]+\frac1p\Big[e_0-\frac{l^2(3+e_0^2)}{6m^2c^2p^2}\Big]\cos\tau-\underbrace{\frac{l^2e_0^2}{12m^2c^2p^3}\cos2\tau}_{\text{倍振動数の項が現れる}}
$$

離心率の変化：

$$
e=\Big[e_0-\frac{l^2(3+e_0^2)}{6m^2c^2p^2}\Big]\Big/\Big[1+\frac{l^2(2+e_0^2)}{4m^2c^2p^2}\Big]\approx e_0-\frac{k^2}{12c^2l^2}(6+6e_0+2e_0^2+3e_0^3)
$$

$\omega\approx\underbrace{1}_{\omega_0}\underbrace{-\frac{k^2}{2c^2l^2}}_{\omega_1\varepsilon}$（$\lambda_1=-\frac2p$）より歳差が存在し、歳差角は $\Delta\varphi=\pi k^2/c^2l^2$。

**多重尺度法**

弱い減衰をもつ Duffing 方程式

$$
\begin{cases}\ddot x+2\beta\dot x+\omega_0^2x+\varepsilon x^3=0\\ x(0)=A,\quad\dot x(0)=0\end{cases}
$$

$\beta,\varepsilon$ はともに微小量であり、まとめて摂動とみなせる：

$$
\ddot x+\omega_0^2x+\mu(2\beta\dot x+\varepsilon x^3)=0\qquad(\mu=1\ \text{すなわちもとの方程式})
$$

方程式の解を $\mu$ のべき級数に展開する。減衰の影響：方程式の解は、減衰による減少と周期的な振動からなる。2 つの尺度を導入する：

$$
\begin{cases}\dfrac{d\tau_1}{dt}=\alpha(\tau_2,\mu)=\underbrace{\alpha_1(\tau_2)\mu+\alpha_2(\tau_2)\mu^2+\cdots}_{\text{減衰の尺度}}\\[2ex] \dfrac{d\tau_2}{dt}=\omega(\tau_1,\mu)=\underbrace{\omega_0(\tau_1)+\omega_1(\tau_1)\mu+\omega_2(\tau_1)\mu^2+\cdots}_{\text{周期の尺度}}\end{cases}
$$

（中の「定数」は $\tau_2$ の関数でもよい）

多重尺度法：$x$ を $\tau_1,\tau_2$ の関数とみなすと、

$$
\begin{aligned} \frac{dx}{dt}&=\alpha\frac{\partial x}{\partial \tau_1}+\omega\frac{\partial x}{\partial \tau_2}\\ \frac{d^2x}{dt^2}&=\alpha^2\frac{\partial^2x}{\partial\tau_1^2}+2\alpha\omega\frac{\partial^2x}{\partial\tau_1\partial\tau_2}+\omega^2\frac{\partial^2x}{\partial\tau_2^2}+\omega\frac{\partial \alpha}{\partial \tau_2}\frac{\partial x}{\partial \tau_1}+\alpha\frac{\partial \omega}{\partial \tau_1}\frac{\partial x}{\partial \tau_2} \end{aligned}
$$

方程式 $\ddot x+\omega_0^2x+\mu(2\beta\dot x+\varepsilon x^3)=0$ に代入する。摂動論の方法に従い、$\mu$ のべき級数に展開すべきである：

![図 61](/posts/analytical-mechanics-note/fig_61.png)

$\mu$ の**0 次の項**について、

$$
\begin{cases}\omega_0^2\dfrac{\partial^2x_0}{\partial\tau_2^2}+\omega_0^2x_0=0\\[1ex] x_0\big|_{\tau_1=\tau_2=0}=A,\quad \frac{\partial x_0}{\partial \tau_2}\Big|_{\tau_1=\tau_2=0}=0\end{cases}
$$

対応する解は $x_0=C(\tau_1)\cos\tau_2$、$C(0)=A$。

- $\tau_1$ は $\alpha t$ に似ており、$e^{\alpha t}$ の中にあるものである。$\alpha=\dfrac{d\tau_1}{dt}$ は減衰の尺度であり、弱い減衰なので $\alpha\sim\mu$。

- $\omega=\dfrac{d\tau_2}{dt}$ は周期の尺度であり、$\omega$ は最低次 0 次 $\mu^0$ である。$\tau_2$ は $\omega t$ に似ており、$e^{i\omega t}$ の中にあるものである。

さらに $\mu$ の 1 次の項から**1 次近似**が得られる（$x_0+x_1\mu+\cdots$ は 1 次；$\alpha=\alpha_1\mu+\cdots$ は 1 次；$\mu[\cdots]$ は前に直接 $\mu$ がある）：

![図 62](/posts/analytical-mechanics-note/fig_62.png)

*図中の表記：初条件的一阶项 = 初期条件の 1 次の項*

ここで

![図 63](/posts/analytical-mechanics-note/fig_63.png)

1 次の方程式の右辺の 2 つの括弧のどちらにも**共鳴項**が現れうる：

$$
-\Big(\omega_0\frac{\partial \alpha_1}{\partial \tau_2}\underbrace{\frac{\partial x_0}{\partial \tau_1}}_{\omega\text{ 振動数の項}}+\underbrace{2\alpha_1\frac{\partial^2x_0}{\partial\tau_1\partial\tau_2}+2\beta\frac{\partial x_0}{\partial \tau_2}}_{\omega\text{ 振動数の項}}\Big)-\Big(2\omega_0\omega_1\frac{\partial^2x_0}{\partial\tau_2^2}+\underbrace{\varepsilon x_0^3}_{\cos^3\tau_2\text{ 中にも共鳴項がある}}\Big)
$$

1 つ目の括弧で共鳴を消し、2 つ目の括弧でも共鳴を消す。

パラメータを選んで共鳴を除去する：次のようにおく

$$
\frac{\partial \alpha_1}{\partial \tau_2}=0,\qquad \alpha_1\frac{\partial x_0}{\partial \tau_1}+\beta x_0=0\ \Rightarrow\ \alpha_1=\beta\ \ \text{および}\ \ C(\tau_1)=Ae^{-\tau_1}
$$

$$
\omega_1=3\varepsilon C^2/8\omega_0=3\varepsilon A^2e^{-2\tau_1}/(8\omega_0)\qquad\Big(\cos^3\theta=\frac34\cos\theta+\frac14\cos3\theta\Big)
$$

最後に $x_1$ が満たす定解問題が得られる：

$$
\begin{cases}\partial^2x_1/\partial\tau_2^2+x_1=-\dfrac{\varepsilon C^3}{4}\cos3\tau_2\qquad\text{（唯一の }\varepsilon x_0^3\text{）}\\[1ex] x_1\big|_{\tau_1=\tau_2=0}=0,\qquad \frac{\partial x_1}{\partial \tau_2}\Big|_{\tau_1=\tau_2=0}=\beta A/\omega_0\qquad\text{（残りは既知）}\end{cases}
$$

これより

$$
x_1=\frac{\varepsilon A^3}{32}e^{-3\tau_1}(\cos3\tau_2-\cos\tau_2)+C_1(\tau_1)\sin\tau_2
$$

$C_1(0)=\beta A/\omega_0$。$C_1(\tau_1)$ の具体的な形はより高次の方程式で決まる。

### 6.5　強制非調和振動とその共鳴

減衰と強制力をもつ Duffing 方程式

$$
\ddot x+2\beta\dot x+\omega_0^2x+\varepsilon x^3=H\cos\omega t
$$

定常振動の振動数は強制力で決まるので、$\omega$ は $\varepsilon$ によらない。$\omega$ が共鳴ピークから大きくずれているときは、摂動法で解ける：

$$
x(t)=x_0(t)+x_1(t)\varepsilon+x_2(t)\varepsilon^2+\cdots
$$

しかし $\omega$ が共鳴ピークに近いときは、単純に $\varepsilon$ で展開することはできない

$$
x(t)=\underbrace{x_r(t)}_{\substack{\text{共鳴項}\\ \text{摂動論は使えない}}}+\underbrace{x_{nr}(t)}_{\substack{\text{非共鳴項}\\ \text{主に倍振動数成分からなる}}}
$$

（非共鳴項は共鳴項に対して微小量である）

$$
x_{nr}(t)=x_1(t)\varepsilon+x_2(t)\varepsilon^2+\cdots
$$

$$
\underbrace{(\ddot x_r+2\beta\dot x_r+\omega_0^2x_r+\varepsilon x_r^3-H\cos\omega t)}_{\text{共鳴部分}}+\underbrace{\big[\ddot x_{nr}+2\beta\dot x_{nr}+\omega_0^2x_{nr}+\varepsilon(3x_r^2x_{nr}+3x_rx_{nr}^2+x_{nr}^3)\big]}_{\text{摂動部分}}=0
$$

まず共鳴項を解く

$$
\ddot x_r+2\beta\dot x_r+\omega_0^2x_r+\varepsilon x_r^3=H\cos\omega t\qquad\text{（共鳴部分）}
$$

強制調和振動を参考にすると、解の形は $x_r(t)=A_0\cos(\omega t-\varphi)$ と書ける。次より

$$
\varepsilon x_r^3=\frac{\varepsilon A_0^3}{4}\big[3\cos(\omega t-\varphi)+\cos3(\omega t-\varphi)\big]
$$

3 倍振動数の項はひとまず考えず、方程式に代入する（複素数形式）

$$
\Big[\Big(\omega_0^2-\omega^2+\frac{3\varepsilon A_0^2}{4}\Big)+2i\omega\beta\Big]A_0e^{i\omega t}=He^{i(\omega t+\varphi)}
$$

$$
\Rightarrow\ A_0=\frac{H}{\sqrt{(\omega_0^2-\omega^2+3\varepsilon A_0^2/4)^2+4\omega^2\beta^2}},\qquad \tan\varphi=\frac{2\omega\beta}{\omega_0^2-\omega^2+3\varepsilon A_0^2/4}
$$

すると $A_0$ と強制力との関係は、強制調和振動のように単純ではなく、**陰関数の方程式**を満たす。これは $A_0$ に関する 3 次方程式 $\to$ 3 つの解があり、位相も $A_0$ に依存する。

![図 40](/posts/analytical-mechanics-note/fig_40.png)

共鳴ピークは、調和振動子の強制運動に比べて右へ傾く。ある範囲では、1 つの $\omega$ に 3 つの $A$ が対応する。$\omega$ が転換点を過ぎると突然下降する：ヒステリシス効果。

さらに、**$x_1$ の方程式**を書き下す（$x_{nr}(t)=x_1(t)\varepsilon+\cdots$）。$x_{nr}$ 中の 3 倍振動数の項も $\varepsilon$ の 1 次の項である：

$$
\ddot x_1+2\beta\dot x_1+\omega_0^2x_1=-\frac{A_0^3}{4}\cos3(\omega t-\varphi)
$$

$x_1=A_1\cos(3\omega t-\varphi_1)$ とおくと、同様の強制振動の解が得られる

$$
A_1=\frac{A_0^3}{4\sqrt{(\omega_0^2-9\omega^2)^2+36\omega^2\beta^2}},\qquad \tan(\varphi_1-3\varphi)=\frac{6\omega\beta}{\omega_0^2-9\omega^2}
$$

さらに高次の項を求め続けることもできる。$\omega\ll\omega_0$ ならばある倍振動数のほうが共鳴ピークにより近くなりうるが、高次の項なので、振幅はそれほど大きくならない。

### 6.6　多自由度力学系の微小振動

多自由度：$L=\dfrac12\displaystyle\sum_{i,j=1}^f(m_{ij}\dot x_i\dot x_j-k_{ij}x_ix_j)$。運動方程式：

$$
\sum_{j=1}^f(m_{ij}\ddot x_j+k_{ij}x_j)=0\qquad(i=1,2,\dots,f)
$$

試行解 $x_i=A_ie^{i(\omega t+\varphi)}$

$$
\Rightarrow\ \sum_{j=1}^f(k_{ij}-\omega^2m_{ij})A_j=0,\qquad (\mathbf K-\omega^2\mathbf M)\vec A=\vec0
$$

$\vec A$ が非自明な解をもつ $\Rightarrow\det(\mathbf K-\omega^2\mathbf M)=0$。

$\mathbf K,\mathbf M$ は**実対称行列**である。$k_{ij}=\dfrac{\partial^2V}{\partial q_i\partial q_j}$、$m_{ij}=\dfrac{\partial^2T}{\partial\dot q_i\partial\dot q_j}$（理想系）であったことを思い出そう。

$n$ 次の実対称行列は、$n$ 個の実固有値（重根を含む）と、$n$ 個の互いに直交する独立な実固有ベクトルをもつ。重根の固有値 $\to$ Gram–Schmidt の直交化。

この問題 $(\mathbf K-\omega^2\mathbf M)\vec A=0$ に対して、直交行列 $O$ を用いて s.t. $\tilde OMO=\mathrm{Diag}[\lambda_1,\dots,\lambda_n]$。次のようにおく

$$
O'=O\,\mathrm{Diag}\Big[\frac1{\sqrt{\lambda_1}},\dots,\frac1{\sqrt{\lambda_n}}\Big],\qquad K'=\tilde O'KO'
$$

すると $K'$ はやはり対称行列である。最終的に方程式は $K'A'=\omega^2A'$ となる：

$$
(K-\omega^2M)A=0,\qquad (\tilde O'KO')(\tilde O'AO')-\omega^2(\tilde O'MO')(\tilde O'AO')=0
$$

$$
\left.\begin{aligned}A'&=\tilde O'AO'\\ K'&=\tilde O'KO'\\ \tilde O'&=O\Lambda\end{aligned}\right\}\quad \begin{aligned}\tilde O'MO'&=\tilde\Lambda\tilde OMO\Lambda\\&=\tilde\Lambda\,\mathrm{Diag}(\lambda_1,\dots,\lambda_n)\Lambda\\&=I\end{aligned} \qquad \Lambda=\mathrm{diag}\Big(\frac1{\sqrt{\lambda_1}},\dots,\frac1{\sqrt{\lambda_n}}\Big)
$$

then $(K'-\omega^2I)A'=0$：$\omega^2$ は $K'$ の固有値である。

$$
K'=\tilde O'KO',\qquad O'=O\Lambda,\qquad \Lambda=\mathrm{diag}(1/\sqrt{\lambda_i}),\qquad \tilde OMO=\mathrm{diag}(\lambda_i)
$$

**20201223**　Hamilton–Jacobi 方程式の変数分離法：

$$
S(q,\beta,t)=W(q)-Et+C,\qquad W(q)=\sum_{k=1}^fW_k(q_k)\qquad\text{（全体が完全に分離）}
$$

**20201225**　Kepler + 摂動。

旧一般化座標：；$r$；$\varphi$。

運動量：；$p_r$；$p_\varphi$。

新一般化座標：；$-t_0$；$\varphi_0$。

新一般化運動量：；$E$；$l$。

正準変換、その 1：$r=\dfrac{p}{1+e\cos(\varphi-\varphi_0)}$

摂動の $H'=V'$、then

$$
\bar H'=-\frac h\tau\underbrace{\int_0^\tau\frac{dt}{r^n}}_{\text{1 周期で平均をとる ave.}}\qquad\text{用いる}\ mr^2\dot\varphi=l,\quad dt=\frac{mr^2d\varphi}{l}
$$

$r$ の表式を代入する

$$
\bar H'=-\frac{m^{n-1}k^{n-2}h}{l^{2n-3}\tau}\int_0^{2\pi}[1+e\cos(\varphi-\varphi_0)]^{n-2}d\varphi
$$

$$
\tau=\frac{mp^2}{l}\int_0^{2\pi}\frac{d\varphi}{[1+e\cos(\varphi-\varphi_0)]^2}=\frac{2\pi mp^2}{l(1-e^2)^{3/2}}=\frac{2\pi km^2}{(-2mE)^{3/2}}
$$

$\tau$ は $E$ のみの関数である。

## 参考文献

1.  沈惠川，李书民. *经典力学*. 合肥：中国科学技术大学出版社，2006. 

2.  朗道（L. D. Landau），栗弗席兹（E. M. Lifshitz）. *力学*（理论物理学教程 第一卷）. 北京：高等教育出版社. 

3.  H. Goldstein, C. Poole and J. Safko. *Classical Mechanics*, 3rd ed. Addison-Wesley, 2002.
