---
title: "😋量子多体入門の試み｜第二量子化、平均場近似、描像、時間相関関数、線形応答理論と久保の定式化（Kubo Formalism）"
date: 2021-08-17T20:30:57+08:00
draft: false
math: true
tags: ["Many-Body Physics", "Linear Response", "Kubo Formula", "Handwritten Notes"]
categories: ["Physics Notes"]
---

ポッポッポッポッポッポッポッポ～（鳩になってました）

<!--more-->

夏休みはだらけすぎて、ノートの更新がずいぶん途絶えてしまった。

ほんとーに申し訳ない（（（（（（（

やっと小学期（夏の短期学期）が始まって学校に戻ってきた。心を入れ替えて、ちゃんと物理を勉強したい（（（（

**手書き原稿（PDF）：**[manybody_intro_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/manybody_intro/manybody_intro_handwritten.pdf)

**LaTeX 組版版（PDF）：**[manybody_intro_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/manybody_intro/manybody_intro_latex.pdf)

> 原文は知乎（中国語）に掲載：<https://zhuanlan.zhihu.com/p/400805743>

---

## 1　第一量子化

- 一粒子ハミルトニアン：$\hat H=\dfrac{(\vec p-q\vec A)^2}{2m^*}+U(\vec r)$；

- シュレーディンガー方程式：$i\hbar\,\dfrac{\partial|\psi(t)\rangle}{\partial t}=\hat H|\psi(t)\rangle$。

**ヒルベルト空間の基底** $\{|\varphi_\alpha\rangle\}$：

$$
\langle\varphi_\alpha|\varphi_\beta\rangle=\delta_{\alpha\beta},\qquad \sum_\alpha|\varphi_\alpha\rangle\langle \varphi_\alpha|=\mathbb 1,\qquad |\psi(t)\rangle=\sum_\alpha|\varphi_\alpha\rangle\langle\varphi_\alpha|\psi(t)\rangle .
$$

演算子の全スペクトル（固有状態の完全系）を基底として用いることができる。

**演算子**：

$$
\begin{cases}\hat A|\psi\rangle=|\phi\rangle\\ \langle \psi|\hat A^\dagger=\langle \phi|\end{cases}\qquad \begin{cases}A_{\alpha\beta}=\langle \varphi_\alpha|\hat A|\varphi_\beta\rangle\\ A_{\alpha\beta}^{*}=\langle \varphi_\beta|\hat A^\dagger|\varphi_\alpha\rangle\end{cases}
$$

上式の右下は、複素共役な行列要素どうしの関係である。

**オブザーバブル**（エルミート演算子）：$\hat A=\hat A^\dagger$、$\hat A|\varphi_a\rangle=a|\varphi_a\rangle$、$a\in\mathbb R$；

$$
\begin{cases}\text{Discrete:}& P_\psi(a)=|\langle\varphi_a|\psi\rangle|^2\\[2pt] \text{Continuous:}& dP_\psi(\vec r)=|\langle\vec r|\psi(t)\rangle|^2\,d^3\vec r\end{cases}
$$

**位置表示** $\langle \vec r|$、例えば $\langle \vec r|\hat p|\psi\rangle=\dfrac\hbar i\dfrac{\partial}{\partial\vec r}\langle\vec r|\psi\rangle$、$[\hat x,\hat p_x]=i\hbar$。

## 第一量子化における $N$ 粒子系

- ハミルトニアン：$\hat H=\displaystyle\sum_{i=1}^N\Big(\frac{|\vec p_i|^2}{2m_i}+U(\vec r_i)\Big)+\frac12\sum_{i\ne j}V(\vec r_i,\vec r_j)$；

- シュレーディンガー方程式：$\hat H|\Psi\rangle=i\hbar\,\dfrac{\partial|\Psi\rangle}{\partial t}$；

- 基底：$\{|\Phi_\alpha\rangle\}=\{|\varphi_{\alpha 1}\rangle\}\otimes\{|\varphi_{\alpha 2}\rangle\}\otimes\{|\varphi_{\alpha 3}\rangle\}\otimes\cdots\otimes\{|\varphi_{\alpha N}\rangle\}$、 $\langle\Phi_\alpha|\Phi_\beta\rangle=\delta_{\alpha\beta}$、$\sum_\alpha|\Phi_\alpha\rangle\langle \Phi_\alpha|=\mathbb 1$。

$N$ 粒子演算子の全スペクトルを基底として用いることができる。

## 同種粒子系

$$
{}|\Psi(\vec r_1\cdots\vec r_i\cdots\vec r_j\cdots\vec r_N)|^2=|\Psi(\vec r_1\cdots\vec r_j\cdots\vec r_i\cdots\vec r_N)|^2
$$

$$
\Rightarrow\quad \begin{aligned} \Psi(\vec r_1\cdots\vec r_i\cdots\vec r_j\cdots\vec r_N)&=e^{i\theta}\,\Psi(\vec r_1\cdots\vec r_j\cdots\vec r_i\cdots\vec r_N)\\ \Psi(\vec r_1\cdots\vec r_i\cdots\vec r_j\cdots\vec r_N)&=e^{2i\theta}\,\Psi(\vec r_1\cdots\vec r_i\cdots\vec r_j\cdots\vec r_N) \end{aligned} \qquad\Rightarrow\quad \theta=\begin{cases}0&\text{boson}\\ \pi&\text{fermion}\end{cases}
$$

**例 1** 2 つの調和振動子（2-HO）　元の基底：

$$
\Phi_1(x_1,x_2)=\varphi_0(x_1)\varphi_0(x_2),\quad \Phi_2(x_1,x_2)=\varphi_0(x_1)\varphi_1(x_2),\quad \Phi_3(x_1,x_2)=\varphi_1(x_1)\varphi_0(x_2),\ \dots
$$

対称化と反対称化：

$$
\begin{aligned} \Phi^S_1(x_1,x_2)&=\varphi_0(x_1)\varphi_0(x_2),\\ \Phi^A_1(x_1,x_2)&=\tfrac1{\sqrt2}\big[\varphi_0(x_1)\varphi_1(x_2)-\varphi_1(x_1)\varphi_0(x_2)\big],\\ \Phi^S_2(x_1,x_2)&=\tfrac1{\sqrt2}\big[\varphi_0(x_1)\varphi_1(x_2)+\varphi_1(x_1)\varphi_0(x_2)\big]. \end{aligned}
$$

集合 $\xrightarrow{\text{(Anti)Symmetrization}}$ 部分集合。

> **【（反）対称化された $N$ 粒子基底】**
> 
> $$\Phi^{(S,A)}_\alpha(\vec r_1,\dots,\vec r_N)=A_\alpha\,\hat S_\pm\prod_{j=1}^N\varphi_j(\vec r_j)=\big|\varphi_i(\vec r_j)\big|_\pm,\qquad \begin{cases}\text{“}+\text{”}:&\text{Permanent}\\ \text{“}-\text{”}:&\text{Determinant}\end{cases}$$
>

## 2　第二量子化

**占有数表示（Number Occupation Representation）**：基底 $|n_1,n_2,\cdots,n_N\rangle$、$n_i$ $\to$ 状態 $|\varphi_i\rangle$ にある粒子の数。

## ボゾンの生成・消滅演算子

$$
\begin{aligned} b_j^\dagger|n_1,\cdots,n_N\rangle&=B_+(n_j)|n_1\cdots n_j+1\cdots n_N\rangle, & B_+(n_j)&=\sqrt{n_j+1},\\ b_j|n_1,\cdots,n_N\rangle&=B_-(n_j)|n_1\cdots n_j-1\cdots n_N\rangle, & B_-(n_j)&=\sqrt{n_j} \end{aligned}
$$

（$B_\pm$ は規格化から来る。）

> **【ボゾンの交換関係】**
> 
> $$[b_j^\dagger,b_k^\dagger]=0,\qquad [b_j,b_k]=0,\qquad [b_j,b_k^\dagger]=\delta_{jk},\qquad \hat n_k=b_k^\dagger b_k .$$
>

真空：$b_j^\dagger|0\rangle\propto|0\cdots 1\cdots 0\rangle$、$b_jb_j^\dagger|0\rangle\propto|0\rangle$、比例係数は 1 に選ぶ。

## フェルミオンの生成・消滅演算子

占有の**順序**が重要である $\to$ 入れ替えるとマイナス符号が出るからである：

$$
{}|\cdots n_k\cdots n_j\cdots\rangle=-|\cdots n_j\cdots n_k\cdots\rangle
$$

すると $c_k^\dagger c_j^\dagger|0\rangle=-c_j^\dagger c_k^\dagger|0\rangle\Rightarrow\{c_j^\dagger,c_k^\dagger\}=0$、したがって

> **【フェルミオンの反交換関係】**
> 
> $$\{c_j,c_k^\dagger\}=\delta_{jk},\qquad \{c_j,c_k\}=0,\qquad \{c_j^\dagger,c_k^\dagger\}=0 .$$
>

## 一体演算子

$$
T_{kj}=\langle \varphi_k|\hat T|\varphi_j\rangle\iff \underbrace{\hat T=\sum_{kj}T_{kj}|\varphi_k\rangle\langle \varphi_j|}_{\text{operator acting on states}}
$$

位置表示：

$$
T_{kj}=\int d\vec r\int d\vec r'\,\langle\varphi_k|\vec r\rangle\langle \vec r|\hat T|\vec r'\rangle\langle\vec r'|\varphi_j\rangle\text{；}
$$

$\langle \vec r|\hat T|\vec r'\rangle$ が対角ならば：$T_{kj}=\int d\vec r\,\varphi_k^*(\vec r)T(\vec r)\varphi_j(\vec r)$。

例：運動エネルギー：$K_{kj}=\Big(-\dfrac{\hbar^2}{2m}\Big)\displaystyle\int d\vec r\,\varphi_k^*(\vec r)\nabla_r^2\varphi_j(\vec r)$。

## 二体演算子

二粒子基底における二体演算子：$|\Phi_\alpha\rangle=S_\pm|\varphi_i\rangle\otimes|\varphi_j\rangle=\text{“}|\varphi_i\rangle|\varphi_j\rangle\text{”}$、

$$
V_{\alpha\beta}=\langle \Phi_\alpha|\hat V|\Phi_\beta\rangle\iff\hat V=\sum_{\alpha\beta}V_{\alpha\beta}|\Phi_\alpha\rangle\langle \Phi_\beta|;
$$

一粒子基底では

$$
\hat V=\sum_{ijkm}V_{ijkm}|\varphi_i\rangle|\varphi_j\rangle\langle \varphi_k|\langle \varphi_m|+\cdots
$$

位置表示（$\iint dr_1dr_2\,|r_1\rangle|r_2\rangle\langle r_1|\langle r_2|$ を挿入）：

$$
V_{ijkm}=\int d\vec r_1\int d\vec r_2\int d\vec r_3\int d\vec r_4\,\langle\varphi_i|r_1\rangle\langle\varphi_j|r_2\rangle\,\langle r_1|\langle r_2|\hat V|r_3\rangle|r_4\rangle\,\langle r_3|\varphi_k\rangle\langle r_4|\varphi_m\rangle .
$$

$V$ が位置表示で対角ならば：$\langle r_1|\langle r_2|\hat V|r_3\rangle|r_4\rangle=V(r_1,r_2)\,\delta(\vec r_1-\vec r_3)\,\delta(\vec r_2-\vec r_4)$、このとき

$$
V_{ijkm}=\int d\vec r_1d\vec r_2\,\varphi_i^*(r_1)\varphi_j^*(r_2)V(r_1,r_2)\varphi_k(r_1)\varphi_m(r_2).
$$

## $N$ 体演算子（和）

$$
\hat T_{\rm tot}=\sum_{n=1}^N\hat T^{(n)},\qquad \hat V_{\rm tot}=\frac12\sum_{n\ne n'}\hat V^{(n,n')}
$$

$\sum_n$：全粒子についての和；$\hat T^{(n)}$ は $n$ 番目の粒子の状態に作用し、$\hat V^{(n,n')}$ は $(n,n')$ 番目の粒子対の状態に作用する。**どの表示かに注意！**

## $N$ 体ボゾン基底における演算子

$$
\hat T_{\rm tot}|n_1n_2\cdots n_k\cdots n_N\rangle=\sum_{kj}T_{kj}\,b_k^\dagger b_j|n_1n_2\cdots n_k\cdots n_j\cdots n_N\rangle,
$$

$$
T_{kj}=\langle \varphi_k|\hat T|\varphi_j\rangle\ \ \text{(single-particle state)}.
$$

**一体演算子の証明。**

$$
\langle n_1'n_2'\cdots|\hat T_{\rm tot}|n_1n_2\cdots\rangle=\sum_{a=1}^N\langle n_1'n_2'\cdots|\hat T^{(a)}|n_1n_2\cdots\rangle\quad\text{(\# occupation Rep.)},
$$

$$
\hat T^{(a)}|\varphi_1\rangle\cdots|\varphi_a\rangle\cdots|\varphi_N\rangle=|\varphi_1\rangle\cdots\big(\hat T|\varphi_a\rangle\big)\cdots|\varphi_N\rangle\quad\text{(}N\text{-particle basis)}.
$$

すべての粒子は同種なので、LHS $=N\langle n_1'n_2'\cdots|\hat T^{(1)}|n_1n_2\cdots\rangle$。 $\hat T^{(1)}$ は $|\varphi_1\rangle$ 状態にしか作用しないが、$|n_1n_2\cdots\rangle$ はもともと対称化されているので、結局 $|n_1\ n_2\ \cdots\rangle$ 全体に作用することになり、その効果は $\hat T^{(1)}$ と同じである。

$|n_1n_2\cdots\rangle$ と $\hat T|n_1n_2\cdots\rangle$ の違いは、高々 $\le$ 一粒子状態ぶんしかありえない。したがって非ゼロの行列要素は

$$
\langle n_1n_2\cdots|\hat T_{\rm tot}|n_1n_2\cdots\rangle\quad\text{or}\quad\langle \cdots(n_i+1)\cdots(n_k-1)\cdots|\hat T_{\rm tot}|\cdots n_i\cdots n_k\cdots\rangle.
$$

**① $\hat T_{\rm tot}$ の期待値。**

$$
\langle T_{\rm tot}\rangle=\langle n_1n_2\cdots|\hat T_{\rm tot}|n_1n_2\cdots\rangle=N\langle n_1n_2\cdots|\hat T^{(1)}|n_1n_2\cdots\rangle.
$$

残りの $(N-1)$ 個の粒子の占有数は $(n_1\ n_2\ \cdots\ n_k-1\ \cdots)$ となる（$|\varphi_1\rangle|\varphi_2\rangle\cdots$ において）。粒子 (1) は一粒子状態 $|\varphi_k\rangle$ にあると決まっており、$T^{(1)}$ は残りの粒子には作用しないからである。

寄与する項の数：

1.  $T^{(1)}$ が $|\varphi_i\rangle$ から $|\varphi_i\rangle$ へ $\xrightarrow{\text{useful term}}$ $T_{kk}=\langle \varphi_k(q_1)|\hat T^{(1)}|\varphi_k(q_1)\rangle=\langle \varphi_k|\hat T|\varphi_k\rangle$、すなわち $|\varphi_k\rangle$ 状態にある一粒子の期待値；

2.  そのような項の数：$\dfrac{(N-1)!}{n_1!\,n_2!\cdots(n_k-1)!\cdots}$。

すると

$$
\langle T_{\rm tot}\rangle=N\cdot\frac{\prod n_i!}{N!}\sum_k\frac{(N-1)!}{n_1!\cdots(n_k-1)!\cdots}\,T_{kk}=\sum_kn_kT_{kk}.
$$

**② 非対角行列要素。**

$$
\langle \cdots(n_i-1)\cdots(n_k+1)\cdots|\hat T_{\rm tot}|\cdots n_i\cdots n_k\cdots\rangle =N\langle \cdots(n_i-1)\cdots(n_k+1)\cdots|\hat T^{(1)}|\cdots n_i\cdots n_k\cdots\rangle.
$$

粒子 (1) を $|\varphi_i\rangle$ から $|\varphi_k\rangle$ へ移す項だけが寄与する；寄与する項の数：$\dfrac{(N-1)!}{\cdots n_i!\cdots(n_k-1)!\cdots}$。すると

$$
\langle \cdots(n_i-1)\cdots(n_k+1)\cdots|\hat T_{\rm tot}|\cdots n_i\cdots n_k\cdots\rangle
$$

$$
=N\,\frac{\cdots n_i!\cdots(n_k-1)!\cdots}{N!}\sqrt{(n_i+1)n_k}\,\frac{(N-1)!}{\cdots n_i!\cdots(n_k-1)!\cdots}\,f_{ik}=\sqrt{(n_i+1)n_k}\,f_{ik}.
$$

> **【一体演算子の第二量子化】**
> 
> $$\hat T_{\rm tot}=\sum_{\alpha\beta}T_{\alpha\beta}\,b_\alpha^\dagger b_\beta .$$
>

**二体演算子の証明** $\hat V_{\rm tot}=\sum_{a< b}\hat V^{(a,b)}$。

**① $\hat V_{\rm tot}$ の期待値。**

$$
\langle V_{\rm tot}\rangle=\langle n_1n_2\cdots|\hat V_{\rm tot}|n_1n_2\cdots\rangle=\frac{N(N-1)}2\langle n_1n_2\cdots|\hat V^{(1,2)}|n_1n_2\cdots\rangle.
$$

状態 $|n_1n_2\cdots\rangle$ において、粒子 (1) と (2) の一粒子状態は同じ場合も異なる場合もある。

\(i\) (1) と (2) が異なる一粒子状態にある場合：一方が $\varphi_k$、他方が $\varphi_{k'}$；残りの $(N-2)$ 個の粒子の占有は $(\cdots(n_k-1)\cdots(n_{k'}-1)\cdots)$、とりうる一粒子状態の数：$\dfrac{(N-2)!}{\cdots(n_k-1)!\cdots(n_{k'}-1)!\cdots}$。$\langle V_{\rm tot}\rangle$ への寄与は

$$
\begin{aligned} &\frac{N(N-1)}2\frac{\prod n_i!}{N!}\sum_{PP'}\Big[\langle \varphi_{k_1}|\cdots\langle \varphi_{k_N}|P^\dagger\Big]\hat V^{(1,2)}\Big[P'|\varphi_{k_1}\rangle\cdots|\varphi_{k_N}\rangle\Big]\\ &=\frac{N(N-1)}2\frac{\prod n_i!}{N!}\sum_{k< k'}\frac{(N-2)!}{n_1!\cdots(n_k-1)!\cdots(n_{k'}-1)!\cdots} \times\begin{vmatrix}|\varphi_k\rangle_1&|\varphi_{k'}\rangle_1\\ |\varphi_k\rangle_2&|\varphi_{k'}\rangle_2\end{vmatrix}_+^{\dagger} \hat V^{(1,2)} \begin{vmatrix}|\varphi_k\rangle_1&|\varphi_{k'}\rangle_1\\ |\varphi_k\rangle_2&|\varphi_{k'}\rangle_2\end{vmatrix}_+\\ &=\sum_{k< k'}n_kn_{k'}\Big\{{}_1\!\langle \varphi_k|{}_2\!\langle \varphi_{k'}|\hat V^{(1,2)}|\varphi_k\rangle_2|\varphi_{k'}\rangle_1 +{}_1\!\langle \varphi_k|{}_2\!\langle \varphi_{k'}|\hat V^{(1,2)}|\varphi_{k'}\rangle_2|\varphi_k\rangle_1\Big\}\\ &=\sum_{k< k'}n_kn_{k'}\big\{\langle kk'|\hat V|k'k\rangle+\langle kk'|\hat V|kk'\rangle\big\}, \end{aligned}
$$

ここで $\begin{vmatrix}|\varphi_k\rangle_1&|\varphi_{k'}\rangle_1\\ |\varphi_k\rangle_2&|\varphi_{k'}\rangle_2\end{vmatrix}_+=|\varphi_k\rangle_1|\varphi_{k'}\rangle_2+|\varphi_{k'}\rangle_1|\varphi_k\rangle_2=|kk'\rangle+|k'k\rangle$。

\(ii\) 粒子 (1) (2) が同じ一粒子状態にある場合、この部分の寄与は：

$$
\frac{N(N-1)}2\frac{\prod n_i!}{N!}\sum_k\frac{(N-2)!}{\cdots(n_k-2)!\cdots}\langle kk|\hat V|kk\rangle=\frac12\sum_kn_k(n_k-1)\langle kk|\hat V|kk\rangle.
$$

まとめると、

$$
\langle V_{\rm tot}\rangle=\frac12\sum_{k\ne k'}n_kn_{k'}\big\{\langle kk'|\hat V|kk'\rangle+\langle kk'|\hat V|k'k\rangle\big\}+\frac12\sum_kn_k(n_k-1)\langle kk|\hat V|kk\rangle.
$$

**② 非対角要素。**（i は始状態、f は終状態）

$$
\begin{array}{lll} & \text{i.} & \text{f.}\\ \text{(a)} & n_i\ n_j\ n_k\ n_l & n_i-1\ \ n_j-1\ \ n_k+1\ \ n_l+1\\ \text{(b)} & n_i\ n_j\ n_k\ n_l & n_i-1\ \ n_j-1\ \ n_k+2\ \ n_l\\ \text{(c)} & n_i\ n_j\ n_k\ n_l & n_i-2\ \ n_j\ \ n_k+2\ \ n_l \end{array}
$$

> **【二体演算子の第二量子化】**
>
> 次のことが証明できる
> 
> $$\hat V_{\rm tot}=\frac12\sum_{\alpha\beta\alpha'\beta'}V_{\alpha'\beta',\beta\alpha}\,b_{\alpha'}^\dagger b_{\beta'}^\dagger b_\beta b_\alpha,\qquad V_{\alpha'\beta',\beta\alpha}=\langle \alpha'\beta'|\hat V|\beta\alpha\rangle.$$
>
> 以上はフェルミオンについても成り立つ。
>

![図 1](/posts/many-body-intro-kubo/fig_1.png)

## 3　密度演算子

$$
\text{Canonical: }\hat\rho=e^{-\beta\hat H_{\rm tot}},\quad\beta=\frac1{k_BT};\qquad \text{Grand-canonical: }\hat\rho_G=e^{-\beta(\hat H_{\rm tot}-\mu\hat N)},\quad\hat N=\sum_{k=1}^N\hat n_k .
$$

- 多粒子スペクトル：$\hat H_{\rm tot}|\alpha\rangle=E_\alpha|\alpha\rangle$；

- 分配関数：$Z=\sum_\alpha e^{-\beta E_\alpha}=\operatorname{Tr}(\hat\rho)$；

- 熱平均：$\langle \hat A\rangle=\dfrac1Z\sum_\alpha A_\alpha e^{-\beta E_\alpha}=\dfrac{\operatorname{Tr}(\hat\rho\hat A)}{\operatorname{Tr}(\hat\rho)}$。

## 4　相互作用のない電子気体

**ジェリウム模型**（jellium model）：正に帯電した背景中の自由な $e^-$ $\to$ フェルミ気体。

**自由フェルミオン「気体」：一粒子描像**：$\hat h|\varphi_k\rangle=\varepsilon_k|\varphi_k\rangle$、$k=(k_x,k_y,k_z)$。

シュレーディンガー方程式：

$$
-\frac{\hbar^2}{2m^*}\nabla^2\varphi(\vec r)=\varepsilon\varphi(\vec r)\Rightarrow\nabla^2\varphi(\vec r)=-k^2\varphi(\vec r),
$$

$$
\varphi_k(\vec r)=Ae^{i\vec k\cdot\vec r},\quad|\vec k|^2=\frac{2m^*\varepsilon}{\hbar^2}\ \ \text{(plane-wave solution)}.
$$

周期境界条件：

$$
\varphi_k(\vec r+\vec L)=Ae^{i\vec k\cdot\vec r}e^{i\vec k\cdot\vec L},\qquad \vec k\cdot\vec L=k_xL_x+k_yL_y+k_zL_z=2m\pi,\quad m=n_x+n_y+n_z,\quad k_i=\frac{2n_i\pi}{L_i}
$$

$\to$ エネルギーの量子化、$\varphi_k(\vec r)=\dfrac1{\sqrt{L_xL_yL_z}}e^{i\vec k\cdot\vec r}$。

![図 2](/posts/many-body-intro-kubo/fig_2.png)

$k$ 空間における状態の「体積」：$V_k^{\rm 1st}=\prod_i\Big(\dfrac{2\pi}{L_i}\Big)=\dfrac{(2\pi)^3}{V_r}$。 $k$ 空間の与えられた「体積」の中にある状態の数：

$$
N_{\rm st}=\sum_k=\int\frac{d^3k}{V_k^{\rm 1st}}=V_r\int\frac{d^3k}{(2\pi)^3},\qquad\text{then}\quad\frac1{V_r}\sum_k\to\int\frac{d^3k}{(2\pi)^3}\quad\text{(discrete}\to\text{continuum)}.
$$

## $N$ 粒子ハミルトニアン

- スピン（$\sigma=\uparrow\downarrow$）を考慮する必要がある；

- このとき一粒子状態は：$\hat h|\varphi_{k,\sigma}\rangle=\varepsilon_k|\varphi_{k,\sigma}\rangle$、$|\varphi_{k,\sigma}\rangle=c_{k,\sigma}^\dagger|0\rangle$。

$N$ 体ハミルトニアン：

$$
\hat H=\sum_{n=1}^N\hat h^{(n)}=\sum_{k,\sigma=\uparrow\downarrow}\varepsilon_k\hat c_{k,\sigma}^\dagger\hat c_{k,\sigma}=\sum_{k,\sigma=\uparrow\downarrow}\varepsilon_k\hat n_{k,\sigma},\qquad \varepsilon_k=\frac{\hbar^2|k|^2}{2m^*},\quad n_{k,\sigma}=0,1 .
$$

固有状態と固有エネルギー：

$$
\hat H|\cdots n_{k,\uparrow},n_{k,\downarrow}\cdots\rangle=\Big[\sum_k\varepsilon_k(n_{k,\uparrow}+n_{k,\downarrow})\Big]|\cdots n_{k,\uparrow},n_{k,\downarrow}\cdots\rangle.
$$

非偏極の場合：$\dfrac N2=\sum_kn_{k,\uparrow}=\sum_kn_{k,\downarrow}$。 与えられた占有に対して：$E_{n_{0\uparrow},n_{0\downarrow},\dots,n_{k\uparrow},n_{k\downarrow},\dots}=\sum\varepsilon_k(n_{k,\uparrow}+n_{k,\downarrow})$、$\varepsilon_k=\dfrac{\hbar^2|k|^2}{2m^*}$。

**$N$ 粒子系の基底状態**：
$\hat H|GS\rangle=E_{GS}|GS\rangle$、$\langle GS|\hat H|GS\rangle=E_{GS}$、$\langle GS|\hat N|GS\rangle=N$。

$$
E_{GS}=\sum_{|k|<|k_F|}\varepsilon_k(n_{k\uparrow}+n_{k\downarrow})\quad(N\ \text{large}),\qquad N=2\sum_{|k|<|k_F|}\langle GS|\hat n_{k\uparrow}|GS\rangle=2\sum_{|k|< k_F}=2V_r\int\frac{d^3k}{(2\pi)^3}.
$$

$$
k_F=\frac{\sqrt{2m^*\varepsilon_F}}{\hbar}\ \Rightarrow\ \frac N{V_r}=\frac{k_F^3}{3\pi^2},\qquad k_F=(3\pi^2n)^{1/3}.
$$

$E=\frac35V_rn\varepsilon_F$ が導かれる。

**状態密度**：$\Delta N_{\rm st}^{\Delta\varepsilon}\big|_{\varepsilon\sim\varepsilon+d\varepsilon}=\rho(\varepsilon)\,d\varepsilon$。

## 5　平均場理論

## 第二量子化における相互作用のない系

一種類の同種粒子：

![図 3](/posts/many-body-intro-kubo/fig_3.png)

二種類の同種粒子：

![図 4](/posts/many-body-intro-kubo/fig_4.png)

## 6　生成・消滅演算子の運動方程式

$$
\begin{cases}\dfrac{d\hat a_k(t)}{dt}=\dfrac i\hbar\big[\hat H,\hat a_k(t)\big]_-\\[6pt] \hat a_k(t)\equiv e^{+i\hat Ht/\hbar}\,\hat a_k\,e^{-i\hat Ht/\hbar}\end{cases}\qquad\text{Heisenberg Picture}
$$

異なる時刻における交換子／反交換子：$[\hat a_k(t_2),\hat a_m^\dagger(t_1)]_\pm=\ ?$

**特別な場合（対角ハミルトニアン）。**

$$
\hat H=\sum_k\varepsilon_k\hat a_k^\dagger\hat a_k\ \Rightarrow\ \begin{cases}\hat a_k(t)=e^{-i\varepsilon_kt/\hbar}\hat a_k(0)\\ [\hat a_k(t_2),\hat a_m^\dagger(t_1)]=e^{-i\varepsilon_k(t_2-t_1)/\hbar}\delta_{km}\end{cases}
$$

詳しい導出：$\hat H=\sum_k\varepsilon_k\hat a_k^\dagger\hat a_k$、$\dfrac{d\hat a_k(t)}{dt}=\dfrac i\hbar[\hat H,\hat a_k(t)]_-$、

$$
[\hat H,\hat a_k(t)]_-=\big([\hat H,\hat a_k]\big)_H=e^{i\hat Ht/\hbar}\big(\hat H\hat a_k-\hat a_k\hat H\big)e^{-i\hat Ht/\hbar}.
$$

$$
\begin{aligned} \hat H\hat a_k&=\sum_j\varepsilon_j\hat a_j^\dagger\hat a_j\hat a_k,\\ \hat a_k\hat H&=\sum_j\varepsilon_j\hat a_k\hat a_j^\dagger\hat a_j=\pm\sum_j\varepsilon_ja_j^\dagger a_ka_j+\sum_j\varepsilon_j\delta_{kj}\hat a_j =\varepsilon_k\hat a_k+(\pm)^2\sum_j\varepsilon_ja_j^\dagger a_ja_k=\varepsilon_k\hat a_k+\hat H\hat a_k , \end{aligned}
$$

すると $[\hat H,\hat a_k]=-\varepsilon_k\hat a_k$、

$$
\frac{d\hat a_k(t)}{dt}=\frac i\hbar e^{i\hat Ht/\hbar}(-\varepsilon_k\hat a_k)e^{-i\hat Ht/\hbar}=-\frac{i\varepsilon_k}\hbar\hat a_k(t).
$$

解：$\hat a_k(t)=e^{-i\varepsilon_kt/\hbar}\hat a_k(0)\Rightarrow[\hat a_k(t_2),\hat a_m^\dagger(t_1)]_{\pm}$。

**もう一つの場合：「強束縛的」（tight-binding-like）。**

$$
\hat H=\sum_k\varepsilon_ka_k^\dagger a_k-t\sum_{k_1,k_2}\big(\hat a_{k_1}^\dagger\hat a_{k_2}+\hat a_{k_2}^\dagger\hat a_{k_1}\big).
$$

やはり運動方程式 $\dfrac{d\hat a_k(t)}{dt}=\dfrac i\hbar[\hat H,\hat a_k(t)]_-$、$\dfrac{d\hat a_k^\dagger(t)}{dt}=\dfrac i\hbar[\hat H,\hat a_k^\dagger(t)]_-$ を解けばよい。

しかし相互作用がある場合には、こうはいかない：

$$
\hat H=\sum_k\varepsilon_ka_k^\dagger a_k+\frac12\sum_{k_1k_2q}a_{k_1+q}^\dagger a_{k_2-q}^\dagger\hat a_{k_2}\hat a_{k_1}.
$$

## 7　時間依存相関関数

（$[e^{-\beta H},e^{-iHt'}]=0$、$\operatorname{Tr}(ABC)=\operatorname{Tr}(CAB)$ を利用する）

$$
\langle \hat A(t)\hat B(t')\rangle=\frac1Z\operatorname{Tr}\big(\hat\rho\hat A(t)\hat B(t')\big) =\frac1Z\operatorname{Tr}\Big(e^{-\beta\hat H}e^{i\hat H(t-t')/\hbar}\hat Ae^{-i\hat H(t-t')/\hbar}\hat B\Big)\quad\text{dep.\ on }(t-t')\text{}.
$$

> **【遅延／先進相関関数】**
> 
> $$\begin{cases} \text{“Retarded”}: & C^r_{\hat A\hat B}(t-t')=-i\theta(t-t')\langle \hat A(t)\hat B(t')\rangle, \quad t>t'\\ \text{“Advanced”}: & C^a_{\hat A\hat B}(t-t')=+i\theta(t'-t)\langle \hat A(t)\hat B(t')\rangle, \quad t< t' \end{cases}$$
>

**Fourier 変換：遅延の場合。**

$$
C^r_{\hat A,\hat B}(\omega)=\int_{-\infty}^{+\infty}d(t-t')\,e^{i\omega(t-t')}C^r_{\hat A,\hat B}(t-t'),
$$

これは $\lim_{t-t'\to\infty}C^r_{\hat A,\hat B}(t-t')=0$ である限り成り立つ（物理的には何らかの緩和機構による）。 あるいは $\omega\to\omega^+=\omega+i\eta$ とおく（相関を $\xrightarrow{t\to\infty}0$ にする）：

$$
\begin{cases}C^r_{\hat A,\hat B}(\omega^+)=\displaystyle\int_{-\infty}^{+\infty}dt\,e^{i\omega^+t}C^r_{\hat A,\hat B}(t)\\[6pt] C^r_{\hat A,\hat B}(t)=\displaystyle\lim_{\eta\to0}\frac1{2\pi}\int_{-\infty}^{+\infty}d\omega\,e^{-i\omega t}C^r_{\hat A\hat B}(\omega^+)\end{cases}
$$

詳しい導出：

$$
\begin{aligned} C^r_{AB}(t)&=\frac1{2\pi}\int_{-\infty}^{+\infty}d\omega\,e^{-i\omega t}C^r_{AB}(\omega^+) =\frac1{2\pi}\int_{-\infty}^{+\infty}d\omega\,e^{-i\omega t}\int_{-\infty}^{+\infty}dt'\,e^{+i(\omega+i\eta)t'}C^r_{AB}(t')\\ &=\frac1{2\pi}\int_{-\infty}^{+\infty}d\omega\,e^{-i\omega t}\int_{-\infty}^{+\infty}dt'\,e^{i\omega t'}e^{-\eta t'}C^r_{AB}(t') =\int_{-\infty}^{+\infty}dt'\,e^{-\eta t'}\underbrace{\Big(\int_{-\infty}^{+\infty}\frac{d\omega}{2\pi}e^{i\omega(t'-t)}\Big)}_{\delta(t-t')}C^r_{AB}(t')\\ &=C^r_{AB}(t)e^{-\eta t}. \end{aligned}
$$

$\eta\to0^+$：$C^r_{AB}(t)e^{-\eta t}\to C^r_{AB}(t)$；$t\to\infty$：$C^r_{AB}(t)e^{-\eta t}\to0$（緩和機構）。

![図 5](/posts/many-body-intro-kubo/fig_5.png)

先進の場合（$t< t'$）：

$$
C^a_{AB}(\omega)=\int_{-\infty}^{+\infty}d(t-t')\,e^{i\omega(t-t')}C^a_{AB}(t-t'),\qquad\lim_{t-t'\to-\infty}C^a_{AB}(t-t')=0,
$$

あるいは $\omega\to\omega^-=\omega-i\eta$ とおくと

$$
\begin{cases}C^a_{AB}(\omega^-)=\displaystyle\int_{-\infty}^{+\infty}dt\,e^{i\omega^-t}C^a_{AB}(t)\\[6pt] C^a_{AB}(t)=\displaystyle\lim_{\eta\to0}\int_{-\infty}^{+\infty}\frac{d\omega}{2\pi}e^{-i\omega t}C^a_{AB}(\omega^-)\end{cases}
$$

## 8　グリーン関数

## $T=0$ における時間順序グリーン関数

時間に依存しないシュレーディンガー方程式： $\begin{cases}(E-\hat H)\psi_E(\vec r)=0\\ (E-\hat H_0)\psi_E^{(0)}(\vec r)=0\end{cases}$、$\hat H=\hat H_0+\hat V$。

対応するグリーン関数（GF）：

$$
\begin{cases}(E-\hat H)G(\vec r,\vec r';E)=\delta(\vec r-\vec r')\\ (E-\hat H_0)G_0(\vec r,\vec r';E)=\delta(\vec r-\vec r')\end{cases}
$$

形式的には

$$
\begin{cases}G^{-1}(\vec r;E)=(E-\hat H)\\ (G_0)^{-1}(\vec r;E)=(E-\hat H_0)\end{cases}\Rightarrow \begin{cases}G^{-1}(\vec r;E)\psi_E(\vec r)=0\\ (G_0)^{-1}(\vec r;E)\psi_E^{(0)}(\vec r)=0\end{cases}
$$

ここで（行列とみなして）

$$
\int d\vec r''\,G^{-1}(\vec r,\vec r'';E)\,G(\vec r'',\vec r';E)=\delta(\vec r-\vec r').
$$

$G^{-1}(\vec r,\vec r'';E)=(E-\hat H)\delta(\vec r-\vec r'')$ とおくと：

$$
\int d\vec r''\,(E-\hat H)\delta(\vec r-\vec r'')G(\vec r'',\vec r';E)=(E-\hat H)G(\vec r,\vec r';E)=\delta(\vec r-\vec r'),
$$

これは $\int dr''\,G_E^{-1}(r,r'')G_E(r'',r')=\delta(r-r')$ を満たす。

**一粒子 GF：時間に依存しない場合**（Lippmann–Schwinger）。積分方程式：

> **【Lippmann–Schwinger 方程式】**
> 
> $$\begin{aligned} \psi_E(\vec r)&=\psi_E^{(0)}(\vec r)+\int d\vec r'\,G_0(\vec r,\vec r';E)V(\vec r')\psi_E(\vec r'),\\ \text{also}\quad\psi_E(\vec r)&=\psi_E^{(0)}(\vec r)+\int d\vec r'\,G(\vec r,\vec r';E)V(\vec r')\psi_E^{(0)}(\vec r'). \end{aligned}$$
>

## 9　第二量子化における相互作用系

相互作用する同種粒子：

![図 6](/posts/many-body-intro-kubo/fig_6.png)

相互作用する非同種粒子：

![図 7](/posts/many-body-intro-kubo/fig_7.png)

## 「平均」まわりのゆらぎ

熱平均まわりのゆらぎ：$\hat n_{ij}=\hat c_i^\dagger\hat c_j\Rightarrow\delta\hat n_{ij}=\hat n_{ij}-\langle \hat n_{ij}\rangle$。

- 熱平均（$T\ne0$）：$\langle \hat A\rangle=\dfrac{\operatorname{Tr}(\hat\rho\hat A)}{\operatorname{Tr}(\hat\rho)}=\dfrac1Z\sum_\alpha A_\alpha e^{-\beta E_\alpha}$；

- 基底状態（GS）の期待値：$\langle \hat A\rangle=\langle \Psi_0|\hat A|\Psi_0\rangle$。

**平均場（mean-field）**：ゆらぎについて**線形**な項だけを残す（二体 $\to$ 一体）。

$$
\begin{aligned} \hat V^{A,B}&=\sum_{ijkm}V_{ijkm}a_i^\dagger b_j^\dagger b_ma_k=\sum_{ijkm}V_{ijkm}\underbrace{a_i^\dagger a_k}_{\hat n^A_{ik}}\underbrace{b_j^\dagger b_m}_{\hat n^B_{jm}} =\sum_{ijkm}V_{ijkm}\big(\langle n^A_{ik}\rangle+\delta\hat n^A_{ik}\big)\big(\langle n^B_{jm}\rangle+\delta\hat n^B_{jm}\big)\\ &=\sum_{ijkm}V_{ijkm}\Big(\langle n^A_{ik}\rangle\langle n^B_{jm}\rangle+(\hat n^A_{ik}-\langle n^A_{ik}\rangle)\langle n^B_{jm}\rangle+(\hat n^B_{jm}-\langle n^B_{jm}\rangle)\langle n^A_{ik}\rangle+\underbrace{\delta\hat n^A_{ik}\delta\hat n^B_{jm}}_{\text{m.f.: dropped}}\Big)\\ &=\sum_{ijkm}V_{ijkm}\Big[\langle n^A_{ik}\rangle\langle n^B_{jm}\rangle-2\langle n^A_{ik}\rangle\langle n^B_{jm}\rangle+\hat n^A_{ik}\langle n^B_{jm}\rangle+\hat n^B_{jm}\langle \hat n^A_{ik}\rangle\Big]\\ &=\sum_{ijkm}V_{ijkm}\underbrace{\Big[\hat n^A_{ik}\langle n^B_{jm}\rangle+\hat n^B_{jm}\langle \hat n^A_{ik}\rangle-\langle n^A_{ik}\rangle\langle n^B_{jm}\rangle\Big]}_{\text{one-body potential terms}} . \end{aligned}
$$

![図 8](/posts/many-body-intro-kubo/fig_8.png)

**自己無撞着な解。**

$$
\hat H_{MF}=\Big[\sum_k\varepsilon^A_k\hat n^A_k+\sum_{ik}V^A_{ik}\hat n^A_{ik}\Big]+\Big[\sum_m\varepsilon^B_m\hat n^B_m+\sum_{jm}V^B_{jm}\hat n^B_{jm}\Big]
$$

![図 9](/posts/many-body-intro-kubo/fig_9.png)

## ケース 2. 相互作用する同種粒子

ハミルトニアン：$\hat H=\sum_k\varepsilon_k\hat c_k^\dagger\hat c_k+\sum_{ijkm}V_{ijkm}\hat c_i^\dagger\hat c_j^\dagger\hat c_m\hat c_k$。 $\hat V$ が位置表示で対角ならば： $V_{ijkm}=\int d^3\vec r_1d^3\vec r_2\,\varphi_i^*(\vec r_1)\varphi_j^*(\vec r_2)V(\vec r_1,\vec r_2)\varphi_k(\vec r_1)\varphi_m(\vec r_2)$。 $\hat c_i^\dagger\hat c_j^\dagger\hat c_m\hat c_k$ を一体の項に書き換えるときには、ゼロでない交換関係の項を考慮しなければならない。

次のことが証明できる

$$
\langle c_1^\dagger c_2^\dagger c_3c_4\rangle\overset?=\langle c_1^\dagger c_4\rangle\langle c_2^\dagger c_3\rangle\pm\langle c_1^\dagger c_3\rangle\langle c_2^\dagger c_4\rangle,
$$

それぞれを $A,\ B,\ C,\ D\in\mathbb C$ とおく；$T=0$：$\langle \cdots\rangle=\langle \Psi_0|\cdots|\Psi_0\rangle$。

- $\langle \psi |c_1^\dagger=(c_1|\psi\rangle)^\dagger\ne0$、$\langle \psi |c_2^\dagger=(c_2|\psi\rangle)^\dagger\ne0$；

- 例えば（第 1 の仮定、具体例）：$\hat n_1|\psi\rangle=|\psi\rangle\to n_1=1$、$\hat n_2|\psi\rangle=|\psi\rangle\to n_2=1$、$|\psi\rangle=|n_1=1,n_2=1\rangle$；

- 第 2 の仮定：$\hat c_3=C\hat c_1+B\hat c_2$、$\hat c_4=A\hat c_1+D\hat c_2$。

すると

$$
\langle \psi |c_1^\dagger c_3|\psi\rangle=C\langle \psi |c_1^\dagger c_1|\psi\rangle+B\langle \psi |c_1^\dagger c_2|\psi\rangle=C,
$$

$$
\langle \psi |c_2^\dagger c_3|\psi\rangle=B,\quad\langle \psi |c_1^\dagger c_4|\psi\rangle=A,\quad\langle \psi |c_2^\dagger c_4|\psi\rangle=D
$$

（$c_1|\psi\rangle\leftrightarrow|n_1=0,n_2=1\rangle$、$c_2|\psi\rangle\leftrightarrow|n_1=1,n_2=0\rangle$、ゆえに $\langle \psi |c_1^\dagger c_2|\psi\rangle=0$）。

$$
\langle \psi |c_1^\dagger c_2^\dagger c_3c_4|\psi\rangle=A\langle \psi |c_1^\dagger c_2^\dagger c_3c_1|\psi\rangle+D\langle \psi |c_1^\dagger c_2^\dagger c_3c_2|\psi \rangle
$$

（$c_1^\dagger c_1|\psi\rangle=\hat n_1|\psi\rangle$ としたい）。 $c$ はフェルミオンであることに注意すると：$c_1^\dagger c_2^\dagger=-c_2^\dagger c_1^\dagger$、したがって

$$
\begin{aligned} \langle \psi |c_1^\dagger c_2^\dagger c_3c_4|\psi\rangle&=(\pm)^2A\langle \psi |c_2^\dagger c_3\,c_1^\dagger c_1|\psi\rangle+(\pm)D\langle \psi |c_1^\dagger c_3\,c_2^\dagger c_2|\psi\rangle\\ &=A\langle \psi |c_2^\dagger c_3|\psi\rangle\pm D\langle \psi |c_1^\dagger c_3|\psi\rangle=AB\pm CD .\qquad\text{Partly proved!} \end{aligned}
$$

「$+$」はボゾン、「$-$」はフェルミオン。他の $(n_1,n_2)$ についても同様に証明できる。

これで同種粒子の MF（平均場）ハミルトニアンを書き直せる。元のハミルトニアン：

$$
\hat H=\sum_k\varepsilon_kc_k^\dagger c_k+\sum_{ijkm}V_{ijkm}c_i^\dagger c_j^\dagger c_mc_k,\qquad V_{ijkm}=\int d\vec r_1d\vec r_2\,\varphi_i^*(\vec r_1)\varphi_j^*(\vec r_2)V(\vec r_1,\vec r_2)\varphi_k(\vec r_1)\varphi_m(\vec r_2).
$$

> **【Hartree–Fock 平均場（同種粒子）】**
>
> 次を導きたい
> 
> $$\begin{aligned} \hat H_{MF}=\sum_k\varepsilon_k\hat n_k &+\sum_{ijkm}V_{ijkm}\big[\hat n_{ik}\langle \hat n_{jm}\rangle+\hat n_{jm}\langle \hat n_{ik}\rangle-\langle \hat n_{ik}\rangle\langle \hat n_{jm}\rangle\big]&&\text{Hartree “density--density”}\\ &\pm\sum_{ijkm}V_{ijkm}\big[\hat n_{im}\langle \hat n_{jk}\rangle+\hat n_{jk}\langle \hat n_{im}\rangle-\langle \hat n_{im}\rangle\langle \hat n_{jk}\rangle\big]&&\text{Fock “exchange”} \end{aligned}$$
>

すでにわかっているように

$$
\langle c_i^\dagger c_j^\dagger c_mc_k\rangle=\langle c_i^\dagger c_k\rangle\langle c_j^\dagger c_m\rangle\pm\langle c_i^\dagger c_m\rangle\langle c_j^\dagger c_k\rangle,
$$

$$
\hat V=\sum_{ijkm}V_{ijkm}c_i^\dagger c_j^\dagger c_mc_k\ \xrightarrow{\text{M.F.}}\ \hat V_{MF}=\sum_{ijkm}V_{ijkm}\big(c_i^\dagger c_kc_j^\dagger c_m\pm c_i^\dagger c_mc_j^\dagger c_k\big)
$$

$$
=\sum_{ijkm}V_{ijkm}\big(\hat n_{ik}\hat n_{jm}\pm\hat n_{im}\hat n_{jk}\big),
$$

$\hat n_{ik}=\langle \hat n_{ik}\rangle+\delta n_{ik}$ とおくと：

$$
\begin{aligned} \hat V_{MF}&=\sum_{ijkm}V_{ijkm}\Big[\big(\langle \hat n_{ik}\rangle+\delta\hat n_{ik}\big)\big(\langle \hat n_{jm}\rangle+\delta\hat n_{jm}\big)\\ &\qquad\pm\big(\langle \hat n_{im}\rangle+\delta\hat n_{im}\big)\big(\langle \hat n_{jk}\rangle+\delta\hat n_{jk}\big)\Big]\\ &=\sum_{ijkm}V_{ijkm}\Big[(\hat n_{ik}-\langle \hat n_{ik}\rangle)\langle \hat n_{jm}\rangle+\langle \hat n_{ik}\rangle(\hat n_{jm}-\langle \hat n_{jm}\rangle)\\ &\qquad+\langle \hat n_{ik}\rangle\langle \hat n_{jm}\rangle+\underbrace{O(\delta^2n)}_{\text{neglect}}\pm\cdots\Big]\\ &=\sum_{ijkm}V_{ijkm}\Big[\underbrace{\big(\hat n_{ik}\langle \hat n_{jm}\rangle+\hat n_{jm}\langle \hat n_{ik}\rangle-\langle \hat n_{ik}\rangle\langle \hat n_{jm}\rangle\big)}_{\text{direct}}\\ &\qquad\pm\underbrace{\big(\hat n_{im}\langle \hat n_{jk}\rangle+\hat n_{jk}\langle \hat n_{im}\rangle-\langle \hat n_{im}\rangle\langle \hat n_{jk}\rangle\big)}_{\text{indirect}}\Big]\quad\text{Q.E.D.} \end{aligned}
$$

## M.F. で何を捨てているのか

$X$ と $Y$ の相関：$C(X,Y)=\langle XY\rangle-\langle X\rangle\langle Y\rangle$；相関のない変数では：$\langle XY\rangle=\langle X\rangle\langle Y\rangle\Rightarrow C(X,Y)=0$。

M.F. 理論では：

$$
\sum_{ijkm}V_{ijkm}a_i^\dagger b_j^\dagger b_ma_k\Rightarrow\sum_{ijkm}V_{ijkm}\big[\langle \hat n^b_{jm}\rangle a_i^\dagger a_k+\langle \hat n^a_{ik}\rangle\hat b_j^\dagger\hat b_m-\langle \hat n^a_{ik}\rangle\langle \hat n^b_{jm}\rangle\big],
$$

$$
\langle a_i^\dagger b_j^\dagger b_ma_k\rangle\Rightarrow\langle b_j^\dagger b_m\rangle\langle a_i^\dagger a_k\rangle,
$$

$$
\langle \hat n^a_{ik}\hat n^b_{jm}\rangle_{MF}\approx\langle \hat n^a_{ik}\rangle_{MF}\langle \hat n^b_{jm}\rangle_{MF}\qquad\text{uncorrelated}.
$$

## 10　描像

## ① シュレーディンガー描像での時間発展

$$
i\hbar\frac{\partial|\psi_S(t)\rangle}{\partial t}=\hat H|\psi_S(t)\rangle\Rightarrow|\psi_S(t)\rangle=e^{-i\hat Ht/\hbar}|\psi_S(0)\rangle\quad\text{(time dependence in state)}.
$$

シュレーディンガー描像の演算子：$\hat A_S=\hat A$、時間に依存しない。

$$
\underbrace{\langle \hat A\rangle(t)}_{\text{what we can observe}}=\langle \psi_S(t)|\hat A_S|\psi_S(t)\rangle=\langle \psi_S(0)|e^{+i\hat Ht/\hbar}\hat A_Se^{-i\hat Ht/\hbar}|\psi_S(0)\rangle.
$$

## ② 時間発展（ハイゼンベルク描像）

- 状態：$|\psi_H\rangle=|\psi_S(t=0)\rangle$（時間に依存しない）、$|\psi_H\rangle=e^{+i\hat Ht/\hbar}|\psi_S(t)\rangle$；

- 演算子：$\hat A_H(t)\equiv e^{+i\hat Ht/\hbar}\hat A_Se^{-i\hat Ht/\hbar}$。 $\hat H_H=\hat H_S=\hat H$ であることに注意（$[e^{i\hat Ht},\hat H]=0$ だから）；

- $\langle \hat A\rangle(t)=\langle \psi_H|\hat A_H(t)|\psi_H\rangle$。

演算子の時間発展：

$$
\frac{d\hat A_H(t)}{dt}=\frac i\hbar[\hat H,\hat A_S]_H(t)=\frac i\hbar[\hat H,\hat A_H(t)]
$$

（ここで $\hat A_S$ は $t$ に依存しない必要がある）。

演算子があらわな時間依存性 $\hat A_t$ をもつ場合： $\hat A_{tS}=\hat A_t$、$\hat A_{tH}=e^{+i\hat Ht/\hbar}\hat A_te^{-i\hat Ht/\hbar}$、

$$
\text{Eqn.\ of motion: }\frac{d\hat A_{tH}(t)}{dt}=\frac i\hbar[\hat H,\hat A_{tS}]_H(t)+\Big(\frac{\partial\hat A_{tS}}{\partial t}\Big)_H(t).
$$

## ③ 相互作用描像、$\hat H=\hat H_0+\hat V$

$$
\begin{cases}|\psi_I(t)\rangle=e^{+i\hat H_0t/\hbar}|\psi_S(t)\rangle\\ \hat A_I(t)=e^{+i\hat H_0t/\hbar}\hat A_Se^{-i\hat H_0t/\hbar}\end{cases} \quad\text{then eqn.\ of motion}\quad \begin{cases}i\hbar\dfrac{\partial|\psi_I(t)\rangle}{\partial t}=\hat V_I(t)|\psi_I(t)\rangle,\\[4pt] \hat V_I(t)=e^{+i\hat H_0t/\hbar}\hat Ve^{-i\hat H_0t/\hbar}\\[6pt] \dfrac{d\hat A_I(t)}{dt}=\dfrac i\hbar[\hat H_0,\hat A_I(t)]\end{cases}
$$

一般に $[\hat H,\hat H_0]=[\hat V,\hat H_0]\ne0$ である。

形式解（ユニタリーな伝播演算子）：

$$
\begin{cases}|\psi_I(t)\rangle=\hat U(t,t_0)|\psi_I(t_0)\rangle\\ \hat U(t,t_0)=e^{+i\hat H_0t/\hbar}e^{-i\hat H(t-t_0)/\hbar}e^{-i\hat H_0t_0/\hbar}\end{cases}
$$

**伝播演算子の性質**（伝播演算子の集合 $\to$ ユニタリー群）：

1.  $\hat U(t_0,t_0)=\mathbb 1$；

2.  $\hat U^\dagger(t,t_0)\hat U(t,t_0)=\hat U(t,t_0)\hat U^\dagger(t,t_0)=\mathbb 1$；

3.  $\hat U(t_0,t)\hat U(t,t_0)=\mathbb 1$；

4.  $\hat U(t_0,t)=\hat U^{-1}(t,t_0)=\hat U^\dagger(t,t_0)$；

5.  $\hat U(t_3,t_2)\hat U(t_2,t_1)=\hat U(t_3,t_1)$。

積分方程式：$\hat U(t,t_0)=\mathbb 1-\dfrac i\hbar\displaystyle\int_{t_0}^t\hat V_I(t')\hat U(t',t_0)\,dt'$。

**近似解。**

$$
\begin{aligned} \text{0-th order}:&\quad\hat U^{(0)}(t,t_0)=\mathbb 1,\\ \text{1st order}:&\quad\hat U^{(1)}(t,t_0)=\mathbb 1-\frac i\hbar\int_{t_0}^t\hat V_I(t')dt',\\ \text{2nd order}:&\quad\hat U^{(2)}(t,t_0)=\mathbb 1-\frac i\hbar\int_{t_0}^t\hat V_I(t')dt'+\Big(\frac i\hbar\Big)^2\int_{t_0}^tdt'\int_{t_0}^{t'}dt''\,\hat V_I(t')\hat V_I(t''). \end{aligned}
$$

ここで次に注意する

$$
\begin{aligned} \int_{t_0}^tdt'\int_{t_0}^{t'}dt''\,\hat V_I(t')\hat V_I(t'') &=\frac12\int_{t_0}^tdt'\int_{t_0}^{t'}dt''\,\hat V_I(t')\hat V_I(t'')+\frac12\int_{t_0}^tdt''\int_{t''}^tdt'\,\hat V_I(t')\hat V_I(t'')\\ &=\frac12\int_{t_0}^tdt'\int_{t_0}^{t'}dt''\,\hat V_I(t')\hat V_I(t'')+\frac12\int_{t_0}^tdt'\int_{t'}^tdt''\,\hat V_I(t'')\hat V_I(t')\\ &=\frac12\int_{t_0}^tdt'\int_{t_0}^tdt''\,\mathcal T\big[\hat V_I(t')\hat V_I(t'')\big], \end{aligned}
$$

通常 $[\hat V(t_1),\hat V(t_2)]\ne0$ である。ここで

$$
\mathcal T\big[\hat A(t_1)\hat B(t_2)\big]=\begin{cases}\hat B(t_2)\hat A(t_1),&t_2>t_1\\ \hat A(t_1)\hat B(t_2),&t_1>t_2\end{cases}
$$

$$
\Rightarrow\quad \mathcal T\big[\hat V_I(t')\hat V_I(t'')\big]=\theta(t'-t'')\hat V_I(t')\hat V_I(t'')+\theta(t''-t')\hat V_I(t'')\hat V_I(t').
$$

![図 10](/posts/many-body-intro-kubo/fig_10.png)

> **【一般解（Dyson 級数）】**
> 
> $$\hat U(t,t_0)=\mathbb 1+\sum_{n=1}^\infty\frac1{n!}\Big(\frac{-i}\hbar\Big)^n\int_{t_0}^tdt_1\int_{t_0}^tdt_2\cdots\int_{t_0}^tdt_n\,\mathcal T\big[\hat V_I(t_1)\hat V_I(t_2)\cdots\hat V_I(t_n)\big].$$
>

**ダイアグラムによる展開。**

$$
\hat U(t,t_0)=\mathbb 1+\Big(\frac{-i}\hbar\Big)\int_{t_0}^t\hat V_I(t_1)dt_1+\Big(\frac{-i}\hbar\Big)^2\int_{t_0}^tdt_1\int_{t_0}^{t_1}dt_2\,\hat V_I(t_1)\hat V_I(t_2)+\cdots
$$

![図 11](/posts/many-body-intro-kubo/fig_11.png)

## 11　Lippmann–Schwinger 方程式の証明と時間依存 GF

**この積分方程式の証明。** わかっていること： ① $G_0^{-1}(\vec r;E)=(E-\hat H_0)$、あるいは $G_0^{-1}(r,r';E)=(E-\hat H_0)_r\,\delta(r-r')$（$E-\hat H_0$ は $\vec r$ に作用する；対角；$\hat H_0$ の固有値を用いれば $E-\hat H_0$ は $G_0^{-1}$ の固有値である）； ② $(G_0^{-1})(\vec r;E)\psi_E^{(0)}(\vec r)=0$。

次の式が

$$
\psi_E(\vec r)=\psi_E^{(0)}(\vec r)+\int d\vec r'\,G_0(\vec r,\vec r';E)V(\vec r')\psi_E(\vec r')
$$

$(E-\hat H)\psi_E(\vec r)=0$ を満たすかどうかを証明する：

$$
\begin{aligned} (E-\hat H_0-V)\psi_E(\vec r)&=(G_0^{-1}-V)\Big(\psi_E^{(0)}+\int d\vec r'\,G_0(\vec r,\vec r';E)V(\vec r')\psi_E(\vec r')\Big)\\ &=\underbrace{(G_0^{-1}-V)\psi_E^{(0)}}_{G_0^{-1}\psi_E^{(0)}=0}+\Big[\int d\vec r'\int d\vec r''\,\underbrace{G_0^{-1}(\vec r,\vec r'')G_0(\vec r'',\vec r')}_{\delta(r-r')}V(\vec r')\psi_E(\vec r')\\ &\qquad-V(\vec r)\int d\vec r'\,G_0(\vec r,\vec r';E)V(\vec r')\psi_E(\vec r')\Big]\\ &=-V(\vec r)\psi_E^{(0)}(\vec r)+V(\vec r)\psi_E(\vec r)-V(\vec r)\int d\vec r'\,G_0(\vec r,\vec r';E)V(\vec r')\psi_E(\vec r')\\ &=V(\vec r)\Big[\psi_E(\vec r)-\Big(\psi_E^{(0)}(\vec r)+\int d\vec r'\,G_0(\vec r,\vec r';E)V(\vec r')\psi_E(\vec r')\Big)\Big]\\ &=0 .\qquad\text{Proven!} \end{aligned}
$$

まとめ：

$$
\psi_E(\vec r)=\psi_E^{(0)}(\vec r)+\int d\vec r'\,G_0(\vec r,\vec r';E)V(\vec r')\psi_E(\vec r'),
$$

$$
\psi_E(\vec r)=\psi_E^{(0)}(\vec r)+\int d\vec r'\,G(\vec r,\vec r';E)V(\vec r')\psi_E^{(0)}(\vec r').
$$

> **【$G$ の積分方程式（$G_0$ が与えられたとき）：Dyson 方程式】**
> 
> $$G(\vec r,\vec r';E)=G_0(\vec r,\vec r';E)+\int dr_1\,G_0(r,r_1;E)V(r_1)G(r_1,r';E).$$
>

**「絵で見る」：ダイアグラム。**

$$
\psi_E(\vec r)=\psi_E^{(0)}(\vec r)+\int d\vec r'\,G_0(\vec r,\vec r';E)V(\vec r')\psi_E(\vec r')\ \to\ \psi_E=\psi_E^0+G_0V\psi_E\quad(1)
$$

$$
\psi_E(\vec r)=\psi_E^{(0)}(\vec r)+\int d\vec r'\,G(\vec r,\vec r';E)V(\vec r')\psi_E^{(0)}(\vec r')\ \to\ \psi_E=\psi_E^0+GV\psi_E^0\quad(2)
$$

$$
(E-H)\psi_E=0\to G^{-1}\psi_E=0,\qquad(E-H_0)\psi_E^0=0\to G_0^{-1}\psi_E^{(0)}=0 .
$$

$$
\begin{aligned} G^{-1}\psi_E&=G^{-1}(\psi_E^0+GV\psi_E^0)=G^{-1}\psi_E^0+G^{-1}GV\psi_E^0=(G^{-1}+V)\psi_E^0\\ &=(G_0^{-1}-V+V)\psi_E^0=G_0^{-1}\psi_E^0=0 . \end{aligned}
$$

$$
\begin{aligned} (1)\ \ \psi_E&=\psi_E^0+G_0V(\psi_E^0+G_0V\psi_E)=\psi_E^0+G_0V\psi_E^0+G_0VG_0V\psi_E^0+\cdots\\ &=\psi_E^0+(G_0+G_0VG_0+G_0VG_0VG_0+\cdots)V\psi_E^0=\psi_E^0+GV\psi_E^0\quad(2) \end{aligned}
$$

すると

$$
G=G_0+G_0VG_0+G_0VG_0VG_0+\cdots=G_0+G_0V(G_0+G_0VG_0+G_0VG_0VG_0+\cdots)=G_0+G_0VG,
$$

すなわち $G(\vec r,\vec r';E)=G_0(\vec r,\vec r';E)+\int dr_1\,G_0(r,r_1;E)V(r_1)G(r_1,r';E)$：

![図 12](/posts/many-body-intro-kubo/fig_12.png)

## 時間依存する場合

TDSE（時間依存シュレーディンガー方程式）、$\hat H=\hat H_0+\hat V$： $\begin{cases}(i\hbar\partial_t-\hat H)\psi(\vec r,t)=0\\ (i\hbar\partial_t-\hat H_0)\psi^{(0)}(\vec r,t)=0\end{cases}$（$0\to$ デルタ関数）

$$
\text{Associated GFs: } \begin{cases}(i\hbar\partial_t-\hat H)G(\vec r,t;\vec r',t')=\delta(\vec r-\vec r')\delta(t-t')\\ (i\hbar\partial_t-\hat H_0)G_0(\vec r,t;\vec r',t')=\delta(\vec r-\vec r')\delta(t-t')\end{cases}
$$

Lippmann–Schwinger 方程式：

$$
\begin{aligned} \psi(\vec r,t)&=\psi^{(0)}(\vec r,t)+\int d\vec r'\int dt'\,G_0(\vec r,t;\vec r',t')V(\vec r')\psi(\vec r',t'),\\ \psi(\vec r,t)&=\psi^{(0)}(\vec r,t)+\int d\vec r'\int dt'\,G(\vec r,t;\vec r',t')V(\vec r')\psi^{(0)}(\vec r',t'). \end{aligned}
$$

**遅延 GF：伝播子**。 $\psi(\vec r,t)=\int d\vec r'\,G(\vec r,t;\vec r',t')\psi(\vec r',t')$ は TDSE $\big(i\hbar\frac{\partial}{\partial t}-\hat H\big)\psi(\vec r,t)=0$ の解である。ただし GF は $(i\hbar\partial_t-\hat H)G(\vec r,t;\vec r',t')=\delta(\vec r-\vec r')\delta(t-t')$ で定義される。

*証明.* $\hbar\equiv1$ とする。右辺 $=\int d\vec r'\int dt'\,G(\vec r,t;\vec r',t')\psi(\vec r',t')$ を TDSE に代入する（$(i\partial_t-\hat H)$ は $\vec r$ に作用する）：

$$
\begin{aligned} (i\partial_t-\hat H)\int d\vec r'\,G(\vec r,t;\vec r',t')\psi(\vec r',t') &=\int d\vec r'\,\big[(i\partial_t-\hat H)G\big]\psi(\vec r',t')=\int d\vec r'\,\delta(\vec r-\vec r')\delta(t-t')\psi(\vec r',t')\\ &=\psi(\vec r,t')\delta(t-t')=0\quad\text{if }t\ne t'\quad \begin{cases}t>t'&\text{Retarded}\\ t< t'&\text{Advanced}\end{cases} \end{aligned}
$$

$\square$

> **【「伝播子」（遅延）】**
> 
> $$G^R(\vec r,t;\vec r',t')=\theta(t-t')G(\vec r,t;\vec r',t'),$$
> 
> $$\text{also}\quad G^R(\vec r,t;\vec r',t')=-i\theta(t-t')\langle \vec r|e^{-i\hat H(t-t')}|\vec r'\rangle\quad(\hbar\equiv1,\ t>t'),$$
>
> これは $(i\hbar\partial_t-\hat H)G^R(\vec r,t;\vec r',t')=\delta(\vec r-\vec r')\delta(t-t')$ を満たす。一般には
> 
> $$G^R(n,t;n',t')=-i\theta(t-t')\langle n|e^{-i\hat H(t-t')}|n'\rangle.$$
>

**多粒子 GF：時間順序。**

$$
G^R(\vec r,t;\vec r',t')=-i\theta(t-t')\big\langle\big[\hat\psi(\vec r,t),\hat\psi^\dagger(\vec r',t')\big]_\mp\big\rangle\qquad(-:\ \text{boson},\ +:\ \text{fermion}),
$$

$\hat\psi$：**場の演算子**（field operator）、$\langle \cdots\rangle\equiv\frac1Z\operatorname{Tr}(\hat\rho\cdots)$。

その他の定義：

$$
\begin{aligned} \text{Advanced}:&\quad G^A(\vec r,t;\vec r',t')=+i\theta(t'-t)\big\langle\big[\hat\psi(\vec r,t),\hat\psi^\dagger(\vec r',t')\big]_\mp\big\rangle,\\ \text{“Greater”}:&\quad G^>(\vec r,t;\vec r',t')=-i\langle \hat\psi(\vec r,t)\hat\psi^\dagger(\vec r',t')\rangle,\\ \text{“Lesser”}:&\quad G^<(\vec r,t;\vec r',t')=-(\pm)i\langle \hat\psi^\dagger(\vec r',t')\hat\psi(\vec r,t)\rangle. \end{aligned}
$$

基底の変換：$\hat a_k^\dagger|0\rangle=|k\rangle$、 $\hat\psi^\dagger(\vec r)=\sum_k(\langle\vec r|k\rangle)^*\hat a_k^\dagger$、$\psi(\vec r)=\sum_k\langle\vec r|k\rangle\hat a_k$、

$$
G^R(\vec r,t;\vec r',t')=\sum_{kk'}\langle\vec r|k\rangle\,G^R_{kk'}(t,t')\,(\langle\vec r'|k'\rangle)^*.
$$

---

夏休みのあとは大いに廃人と化し、一か月遊び呆けてから、総説をあてもなく読み始めた。

なにこれ、ぜんぜんわからん【冷や汗の黄色い顔文字】

どこから手をつけていいかわからないので、手当たり次第に勉強し始めた。今回はちょっとだけ Kubo Formalism（久保の定式化）～

---

## Part. 1 統計力学的な準備

## 12　線形応答理論の久保の定式化

## 12.1　孤立系の応答関数とアドミッタンス

ハミルトニアン $\mathcal H$ で記述される系を考える；これに外力を加え、ハミルトニアンに摂動項を付け加える：

$$
\mathcal H'(t)=-AF(t) \qquad(1)
$$

ここで $F(t)$ は外力であり、$A$ は外力をハミルトニアンの項に変換する*演算子*（積分やその他の線形演算など）である。

以下では弱い摂動の場合に限り、ある物理量 $B$ の変化を計算することで線形応答の項を求める。古典力学と量子力学のそれぞれで導出する。

### 1.1　古典の場合

系の運動は次のように記述できる

$$
\frac{\partial f}{\partial t}=(\mathcal H,f) \qquad(2)
$$

ここで $f(p,q)$ は位相空間における分布関数、$(\dots,\dots)$ は Poisson 括弧である：

$$
(A,B)=\sum\Big(\frac{\partial A}{\partial q}\frac{\partial B}{\partial p}-\frac{\partial A}{\partial p}\frac{\partial B}{\partial q}\Big) \qquad(3)
$$

これは量子の場合には交換子に一般化される。

物理量の値を得るには、まずそれを一般化座標と一般化運動量で表し、次に分布関数 $f$ を重みとして積分する：

$$
B(t)=\int f(p,q,t)B(p,q)\,d^{3N}p\,d^{3N}q \qquad(4)
$$

$f$ が $t=-\infty$ において与えられており、摂動のないとき系は平衡にあると仮定する。すなわち

$$
(\mathcal H,f)=\frac{\partial f}{\partial t}=0 \qquad(5)
$$

ここで摂動を加えると、分布関数は $f'=f+\Delta f$ となる。次の式が成り立つので

$$
(\mathcal H+\mathcal H',f')=\frac{\partial f'}{\partial t}\iff(\mathcal H,f)+(\mathcal H',f)+(\mathcal H,\Delta f)+(\mathcal H',\Delta f)=\frac{\partial\Delta f}{\partial t}+\frac{\partial f}{\partial t} \qquad(6)
$$

仮定より摂動は十分小さいので、$(\mathcal H',\Delta f)$ の項は無視できる：

$$
\frac{\partial\Delta f}{\partial t}=(\mathcal H',f)+(\mathcal H,\Delta f)=-F(t)(A,f)+(\mathcal H,\Delta f) \qquad(7)
$$

式 (7) は偏微分方程式である。偏微分方程式の知識を用いれば、1 次までの厳密解が得られる：

$$
\Delta f(t)=-\int_{-\infty}^te^{i(t-t')\mathcal L}(A,f)F(t')\,dt' \qquad(8)
$$

ここで $\mathcal L$ は $i\mathcal Lg=(\mathcal H,g)$ で定義され、指数関数の項はつねに無限級数として扱える。$f$ は位相空間上の一定の分布であり、時間に依存しないことに注意しておく。こうして応答が得られる

$$
\Delta B(t)=\int\Delta f(t)B(p,q)\,d\Gamma \qquad(9)
$$

$$
\Delta B(t)=-\int d\Gamma\int_{-\infty}^t\Big\{e^{i(t-t')\mathcal L}(A,f)F(t')\Big\}B(p,q) \qquad(10)
$$

$$
\Delta B(t)=-\int d\Gamma\int_{-\infty}^t(A,f)F(t')\mathcal B(t-t') \qquad(11)
$$

ここで演算子 $e^{i\mathcal Lt}$ は時間並進演算子であり、$\mathcal H$ で決まる系の「本来の運動」、すなわち自然な運動に従って作用する。式 (10) と式 (11) の間の $B(p,q)$ と $\mathcal B(t-t')$ の関係は、シュレーディンガー描像とハイゼンベルク描像における物理量（演算子）の関係に似ており、新しい $\mathcal B(t)$ は「ハイゼンベルク方程式」に従う

$$
\frac{d\mathcal B}{dt}=(\mathcal B,\mathcal H) \qquad(12)
$$

ここでいわゆる**応答関数**（response function）を次のように定義する

$$
\phi_{BA}(t)=-\int d\Gamma\,(A,f)\mathcal B(t) \qquad(13)
$$

すると

$$
\Delta B(t)=\int_{-\infty}^t\phi_{BA}(t-t')F(t')\,dt' \qquad(14)
$$

以上の議論は、$f$ の初期分布が非常に鋭いことを要求する；このとき古典的な巨視系の範囲ではゆらぎはごく小さく、期待値はほぼそのまま測定値となる。したがって、$\Delta B(t)$ が実際に観測される量である。

### 1.2　量子の場合

以上の議論の一般化は明らかであり、分布関数は密度行列に置き換わる：

$$
f\to\rho \qquad(15)
$$

期待値の計算は、$f$ を重みとする積分から $\rho$ を重みとするトレースに変わる：

$$
B(t)=\operatorname{Tr}\big(\rho\hat B\big) \qquad(16)
$$

Poisson 括弧は、因子 $\frac1{i\hbar}$ のついた交換子になる。古典の場合と同様に $\mathcal L$ 演算子を定義するため、次のように定める

$$
a^\times b=[a,b] \qquad(17)
$$

すると $\rho$ の線形補正項は

$$
\frac{\partial f'}{\partial t}=(\mathcal H+\mathcal H',f')\ \to\ \frac{d\rho'}{dt}=\frac1{i\hbar}\big(\mathcal H^\times+\mathcal H'^\times\big)\rho'(t) \qquad(18)
$$

$$
\Delta f(t)=-\int_{-\infty}^te^{i(t-t')\mathcal L}(A,f)F(t')\,dt'\ \to\ \Delta\rho(t)=-\frac1{i\hbar}\int_{-\infty}^te^{\frac{t-t'}{i\hbar}\mathcal H^\times}[A,\rho]F(t')\,dt' \qquad(19)
$$

$$
\Delta B(t)=-\int d\Gamma\int_{-\infty}^t(A,f)F(t')\mathcal B(t-t')\ \to\ \Delta B(t)=-\frac1{i\hbar}\operatorname{Tr}\Big\{\int_{-\infty}^t[A,\rho]F(t')\mathcal B(t-t')\Big\} \qquad(20)
$$

$$
\phi_{BA}(t)=-\frac1{i\hbar}\operatorname{Tr}\big\{[A,\rho]\mathcal B(t)\big\} \qquad(21)
$$

$$
\Delta B(t)=\int_{-\infty}^t\phi_{BA}(t-t')F(t')\,dt' \qquad(22)
$$

ここで $\mathcal B(t)$ も物理量 $B$ のハイゼンベルク表示であり、次の方程式に従う

$$
\frac{d\mathcal B}{dt}=\frac1{i\hbar}[\mathcal B,\mathcal H] \qquad(23)
$$

以上で、$F_{\rm ext}$ を加えた系の線形応答が古典・量子の両方の場合について導かれた！

> **【Kubo：線形応答】**
> 
> $$\Delta B(t)=\int_{-\infty}^t\phi_{BA}(t-t')F(t')\,dt',$$
> 
> $$\phi_{BA}(t)=-\int d\Gamma\,(A,f)\mathcal B(t)\ \ \text{(classical)},\qquad \phi_{BA}(t)=-\frac1{i\hbar}\operatorname{Tr}\big\{[A,\rho]\mathcal B(t)\big\}\ \ \text{(quantum)}.$$
>

### 1.3　高次の項

この線形の方法を一般化して、さらなる補正のための高次の項を導くのは容易である：

$$
f'(t)=f+\Delta_1f+\Delta_2f+\dots \qquad(24)
$$

$$
\frac{\partial\Delta_kf}{\partial t}=(\mathcal H,\Delta_kf)-F(t)(A,\Delta_{k-1}f) \qquad(25)
$$

$$
\begin{aligned}f'(t)=f+\sum_{k=1}^\infty(-)^k&\int_{-\infty}^t\int_{-\infty}^{t_1}\int_{-\infty}^{t_2}\cdots\int_{-\infty}^{t_{k-1}}e^{i\mathcal Lt}\big(A(t_1),(A(t_2),(A(t_3),\dots(A(t_k),f)\dots))\big)\\ &\times F(t_1)\dots F(t_k)\,dt_1\dots dt_k\end{aligned} \qquad(26)
$$

ここで $A(t)=A(p(t),q(t))$ であり、$p(t)$、$q(t)$ はいわゆる「自然な運動」に従う。

### 1.4　周期的な外力の場合

外力が周期的な形をもつとき：

$$
F(t)=F_0\cos(\omega t) \qquad(27)
$$

すると

$$
\Delta B(t)=\int_{-\infty}^t\phi_{BA}(t-t')F(t')\,dt'=\int_0^\infty\phi_{BA}(t')F(t-t')\,dt'=\mathrm{Re}\Big\{\int_0^\infty\phi_{BA}(t')F_0e^{i\omega(t-t')}dt'\Big\} \qquad(28)
$$

そして次が導かれる

$$
\Delta B(t)=\mathrm{Re}\big\{\chi_{BA}(\omega)F_0e^{i\omega t}\big\} \qquad(29)
$$

ここで

$$
\chi_{BA}(\omega)=\int_0^\infty\phi_{BA}(t)e^{-i\omega t}dt=\lim_{\epsilon\to0^+}\int_0^\infty\phi_{BA}(t)e^{-i\omega t-\epsilon t}dt \qquad(30)
$$

**参考文献**

R. Kubo, “Statistical-mechanical theory of irreversible processes. I. General theory and simple applications to magnetic and conduction problems,” *Journal of the Physical Society of Japan*, vol. 12, no. 6, pp. 570–586, 1957.

---

## Part. 2 久保の定式化と誘電性・伝導への応用

## 13　線形応答理論

摂動を $t=t_0$ でオンにする：

$$
\hat H_t=\hat H_0+\theta(t-t_0)\,\delta\hat H_t\quad(\delta\hat H_t\ \text{very weak}),\qquad \begin{array}{c|c}t< t_0&t>t_0\\\hline \hat H_0&\hat H_0+\delta\hat H_t\end{array}
$$

- 「平衡」（$t< t_0$）：$\langle A\rangle_0=\dfrac1{Z_0}\operatorname{Tr}\big[e^{-\beta\hat H_0}\hat A\big]$；

- 「非平衡」（$t>t_0$）：$\langle A\rangle(t)=\langle \hat A\rangle_0+\delta\langle A\rangle(t)$。

**1 次まで（久保公式）**：

$$
\langle \hat A\rangle(t)\approx\langle \hat A\rangle_0-i\int_{t_0}^tdt_1\,\big\langle\big[\hat A_I(t),(\delta\hat H_t)_I(t_1)\big]_-\big\rangle_0\qquad\text{relaxation }\leftrightarrow\text{ correlation}
$$

相互作用描像：

$$
\hat A_I(t)\equiv e^{i\hat H_0t}\hat Ae^{-i\hat H_0t},\qquad(\delta\hat H_t)_I(t)\equiv e^{i\hat H_0t}\delta\hat H_te^{-i\hat H_0t}.
$$

平衡：$\langle A\rangle_0=\dfrac1{Z_0}\sum_\alpha e^{-\beta E_\alpha^0}\langle \alpha|\hat A|\alpha\rangle$、$H_0|\alpha\rangle=E_\alpha^0|\alpha\rangle$、$Z_0=\sum_\alpha e^{-\beta E_\alpha^0}$。

シュレーディンガー描像：$|\alpha(t=t_0)\rangle_S=e^{-iH_0t_0}|\alpha\rangle=e^{-iE_\alpha^0t_0}|\alpha\rangle$。

$\delta\hat H_t$ について線形：

$$
\langle \hat A\rangle(t)=\frac1{Z_0}\sum_\alpha e^{-\beta E_\alpha^0}\,{}_S\!\langle \alpha(t)|\hat A|\alpha(t)\rangle_S,\qquad|\alpha(t)\rangle_S=e^{-iH(t-t_0)}|\alpha(t_0)\rangle_S .
$$

相互作用描像（$\hat H_0$ で時間発展させる）で書くと、$H=H_0+\delta H_t$：

1.  状態の時間発展：$|\alpha(t)\rangle_I=U(t,t_0)|\alpha(t_0)\rangle_I$、$U(t,t_0)\approx\mathbb 1-\frac i\hbar\int_{t_0}^t(\delta\hat H_t)_I(t')dt'$（$\delta H_t$ に従って発展する）；

2.  シュレーディンガー描像との関係：$|\alpha(t_0)\rangle_I=e^{iH_0t_0}|\alpha(t_0)\rangle_S$；

3.  演算子の時間発展：$A_I(t)=e^{i\hat H_0t}\hat Ae^{-i\hat H_0t}$（$H_0$ に従って発展する；これで $\hat H$ をすべて考慮したことになる）。

すると

$$
\begin{aligned} \langle \hat A\rangle(t)&=\frac1{Z_0}\sum_\alpha e^{-\beta E_\alpha^0}\,{}_I\!\langle \alpha(t)|e^{+iH_0t}\hat Ae^{-iH_0t}|\alpha(t)\rangle_I =\frac1{Z_0}\sum_\alpha e^{-\beta E_\alpha^0}\,{}_I\!\langle \alpha(t)|\hat A_I|\alpha(t)\rangle_I\\ &=\frac1{Z_0}\sum_\alpha e^{-\beta E_\alpha^0}\,\big({}_I\!\langle \alpha(t_0)|U^\dagger(t,t_0)\big)A_I\big(U(t,t_0)|\alpha(t_0)\rangle_I\big), \end{aligned}
$$

$$
{}|\alpha(t_0)\rangle_I=e^{iH_0t_0}|\alpha(t_0)\rangle_S=e^{iH_0t_0}e^{-iH_0t_0}|\alpha\rangle=|\alpha\rangle\qquad(t=0\ \text{時刻}\ |\alpha(t)\rangle_S=|\alpha\rangle).
$$

$U(t,t_0)\approx\mathbb 1-i\int dt'\,\delta\hat H(t')$ を用いると

$$
\begin{aligned}\langle \hat A\rangle(t)\simeq{}&\underbrace{\frac1{Z_0}\sum_\alpha e^{-\beta E_\alpha^0}\langle \alpha|\hat A|\alpha\rangle}_{\text{equilibrium value}}\\ &\quad+\frac1{Z_0}\sum_\alpha e^{-\beta E_\alpha^0}\langle \alpha|\Big(-i\int dt'\,A_I(t)\delta H(t')+i\int dt'\,\delta H(t')A_I(t)\Big)|\alpha\rangle+O(\delta H^2).\end{aligned}
$$

> **【久保公式（1 次まで、$t>t_0$）】**
> 
> $$\langle \hat A\rangle(t)\simeq\langle \hat A\rangle_0+\Big\langle-i\int_{t_0}^tdt'\,\big[A_I(t),\delta H(t')\big]_-\Big\rangle_0 .$$
>
> あるいは
> 
> $$\delta\langle \hat A\rangle(t)\approx\int_{t_0}^\infty dt_1\,C^R_{\hat A,\delta\hat H_t}(t,t_1),\qquad C^R_{\hat A,\delta\hat H_t}(t,t_1)=-i\theta(t-t_1)\big\langle\big[\hat A_I(t),(\delta\hat H_t)_I(t_1)\big]_-\big\rangle_0 ,$$
>
> 「R」$\to$ 遅延相関関数。 $\delta\hat H_t=\hat Bf(t)$ ならば、周波数領域では
> 
> $$\delta\langle \hat A\rangle(\omega^+)=C^R_{\hat A,\hat B}(\omega^+)f(\omega^+).$$
>

特別な場合：$\delta\hat H_t=\hat Af(t)$ ならば、$\langle \hat A\rangle(\omega^+)=\langle \hat A\rangle_0+\chi^R_{\hat A}(\omega)f(\omega^+)$（「動的感受率」）。

$$
\begin{array}{ll} \hat A & \chi^R_{\hat A}(\omega)\\\hline \text{charge density} & \text{charge susceptibility}\\ \text{spin density} & \text{spin susceptibility}\\ \text{current density} & \text{current--current correlation function} \end{array}
$$

*証明.* $t_0\to-\infty$；定義：$C^R_{\hat A,\delta\hat H_t}(t,t')=C^R_{\hat A,\hat A}(t-t')f(t')$、$\omega^+=\omega+i\eta$。Fourier 変換：

$$
\begin{cases}C^R_{\hat A,\hat A}(\omega)=\displaystyle\int_{-\infty}^{+\infty}d(t-t')\,e^{i\omega^+(t-t')}C^R_{\hat A,\hat A}(t-t')\\[6pt] C^R_{\hat A,\hat A}(t-t')=\displaystyle\frac1{2\pi}\int_{-\infty}^{+\infty}d\omega^+\,e^{-i\omega^+(t-t')}C^R_{\hat A\hat A}(\omega^+)\end{cases}
$$

すると

$$
\begin{aligned} \delta\langle \hat A\rangle(\omega)&=\int_{-\infty}^{+\infty}dt\,e^{i\omega^+t}\delta\langle A\rangle(t) =\int_{-\infty}^{+\infty}dt\,e^{i\omega^+t}\int_{-\infty}^{+\infty}dt'\,C^R_{\hat A\hat A}(t,t')f(t')\,e^{-i\omega^+t'}e^{i\omega^+t'}\\ &=\int_{-\infty}^{+\infty}dt'\Big[\underbrace{\int_{-\infty}^{+\infty}dt\,e^{i\omega(t-t')}C^R_{AA}(t,t')}_{t'\ \text{fixed}}\Big]e^{i\omega^+t'}f(t')\\ &=C^R_{AA}(\omega^+)\times\Big[\int_{-\infty}^{+\infty}dt'\,e^{i\omega^+t'}f(t')\Big]=C^R_{AA}(\omega^+)f(\omega^+). \end{aligned}
$$

よって $\delta\langle A\rangle(\omega^+)=C^R_{AA}(\omega^+)f(\omega^+)$（動的感受率）。 $\square$

## 例：誘電応答

「ind」$\to$ 誘起された（induced）。

![図 13](/posts/many-body-intro-kubo/fig_13.png)

$$
\rho_{\rm ind}(\vec r)=\rho(\vec r,t>t_0)-\rho_0(\vec r),\qquad\vec E_{\rm tot}=\vec E_{\rm ext}+\vec E_{\rm ind},\qquad \vec E=\vec D/\varepsilon_0-\vec P/\varepsilon_0,\qquad\vec D=\varepsilon_0\vec E+\vec P,
$$

$$
\begin{cases}\rho_{\rm tot}=\rho_{\rm ext}+\rho_{\rm ind}\\ \phi_{\rm tot}=\phi_{\rm ext}+\phi_{\rm ind}\end{cases}\qquad\text{Poisson's law}\quad\nabla^2\phi_{\cdots}=-\rho_{\cdots}/\varepsilon_0 .
$$

目標は<strong>誘電関数（dielectric function）</strong>を導くことである：

$$
\phi_{\rm tot}(\vec r,t)=\int d\vec r_1dt_1\,\varepsilon^{-1}(\vec r,t;\vec r_1,t_1)\,\phi_{\rm ext}(\vec r_1,t_1),
$$

すなわち、外場への応答としての $\phi_{\rm tot}$ と $\phi_{\rm ext}$ の関係 $\to$ 等方的・線形な場合：$\vec D=\dfrac{\varepsilon_0}{\varepsilon^{-1}}\vec E=\varepsilon\varepsilon_0\vec E$（線形媒質）。

## 摂動論的な量子極限

外部ポテンシャル：$\delta\hat H_t=\int d\vec r\,\underbrace{\hat\rho_e(\vec r)}_{\hat A}\underbrace{\phi_{\rm ext}(\vec r,t)}_{f(t)}$、 $\rho_{\rm ind}(\vec r)=\langle \hat\rho_e(\vec r)\rangle(t)-\langle \hat\rho_e(\vec r)\rangle_0$（摂動前の平衡）。 電荷密度演算子：$\hat\rho_e(\vec r)=-e\hat\psi^\dagger(\vec r)\hat\psi(\vec r)$。

**$\delta\hat H_t$ に対する線形応答は？**

$$
\delta\langle \hat\rho_e(\vec r)\rangle(t)=\int_{t_0}^\infty dt'\,(-i)\theta(t-t')\big\langle\big[(\hat\rho_e(\vec r))_I(t),(\delta\hat H_t)_I(t')\big]_-\big\rangle_0\quad\text{(interaction picture)}
$$

$\delta\langle \hat A\rangle(t)\approx\int_{t_0}^\infty dt_1\,C^R_{\hat A,\delta\hat H_t}(t,t_1)$ をそのまま使えばよい：

$$
\delta\langle \hat\rho_e(\vec r)\rangle(t)=\int_{t_0}^\infty dt'\int d\vec r'\,(-i)\theta(t-t')\big\langle\big[(\hat\rho_e(\vec r))_I(t),(\hat\rho_e(\vec r'))_I(t')\big]_-\big\rangle_0\,\phi_{\rm ext}(\vec r',t').
$$

ここで（$\phi$ は単なるスカラー場で可換；線形）：

$$
\begin{aligned}(\delta\hat H_t)_I(t')&=\Big(\int d\vec r'\,\hat\rho_e(\vec r')\phi_{\rm ext}(\vec r',t')\Big)_I(t') =e^{i\hat H_0t'}\Big(\int d\vec r'\,\hat\rho_e(\vec r')\phi_{\rm ext}(\vec r',t')\Big)e^{-i\hat H_0t'}\\ &=\int d\vec r'\,\big[e^{i\hat H_0t'}\hat\rho_e(\vec r')e^{-i\hat H_0t'}\big]\phi_{\rm ext}(\vec r',t') =\int d\vec r'\,(\hat\rho_e(\vec r'))_I(t')\,\phi_{\rm ext}(\vec r',t').\end{aligned}
$$

すると

$$
\delta\langle \hat\rho_e(\vec r)\rangle(t)=\int_{t_0}^\infty dt'\int d\vec r'\,\underbrace{(-i)\theta(t-t')\big\langle\big[(\hat\rho_e(\vec r))_I(t),(\hat\rho_e(\vec r'))_I(t')\big]_-\big\rangle_0}_{\chi^R_{\hat\rho_e}(\vec r,t;\vec r',t')}\phi_{\rm ext}(\vec r',t'),
$$

$\rho_e(\vec r,t)=\langle \hat\rho_e(\vec r)\rangle_0+\delta\langle \hat\rho_e(\vec r)\rangle(t)$（外場に対する線形応答）。

> **【密度–密度相関関数（「分極率」）】**
> 
> $$\rho_{\rm ind}(\vec r,t)=\int_{t_0}^\infty dt'\int d\vec r'\,\chi^R_{\hat\rho_e}(\vec r,t;\vec r',t')\,\phi_{\rm ext}(\vec r',t'),$$
> 
> $$\chi^R_{\hat\rho_e}(\vec r,t;\vec r',t')=-i\theta(t-t')\big\langle\big[(\hat\rho_e(\vec r))_I(t),(\hat\rho_e(\vec r'))_I(t')\big]_-\big\rangle_0 .$$
>

では、誘電関数（$\phi_{\rm tot/ext}$ の関係）はどう導くのか？

$$
\nabla^2\phi_{\rm ind}(\vec r)=-\frac{\rho_{\rm ind}(\vec r,t)}{\varepsilon_0}\ \Rightarrow\ \phi_{\rm ind}(\vec r,t)=\int d\vec r_1\,\underbrace{U(\vec r-\vec r_1)}_{\text{Coulomb potential}}\rho_{\rm ind}(\vec r_1,t)
$$

$$
\overset{(1)}{\Downarrow}\qquad \varepsilon^{-1}(\vec r,t;\vec r_1,t_1)=\delta(\vec r-\vec r_1)\delta(t-t_1)+\int d\vec r_2\,U(\vec r-\vec r_2)\chi^R_e(\vec r_2,t;\vec r_1,t_1)
$$

$$
\overset{(2)\ \text{FT（translation invariant system）}}{\Downarrow}\qquad \varepsilon^{-1}(\vec q,\omega)=1+U(\vec q)\chi^R_e(\vec q,\omega),
$$

$$
U(\vec q)=\int d(\vec r-\vec r')\,e^{-i\vec q\cdot(\vec r-\vec r')}U(\vec r-\vec r')=\frac{e^2}{q^2},
$$

$$
\chi^R_e(\vec q,\omega)=\int d(t-t')\int d(\vec r-\vec r')\,e^{-i\vec q\cdot(\vec r-\vec r')}e^{+i\omega^+(t-t')}\chi^R_e(\vec r-\vec r',t-t').
$$

$\chi^R_{\hat\rho_e}$ が $\chi^R_{\hat\rho_e}(\vec r,t;\vec r',t')=\chi^R_e(\vec r-\vec r',t-t')$ の形をとるのは、並進不変な系の場合に限られる。

**詳しい導出。** 目標：$\phi_{\rm tot}=\int d\vec r_1dt_1\,\varepsilon^{-1}(\vec r,t;\vec r_1,t_1)\phi_{\rm ext}(\vec r_1,t_1)$。わかっていること：

$$
\phi_{\rm tot}=\phi_{\rm ext}+\phi_{\rm ind},\quad \phi_{\rm ind}(\vec r,t)=\int d\vec r_1\,U(\vec r-\vec r_1)\rho_{\rm ind}(\vec r_1,t),
$$

$$
\rho_{\rm ind}(\vec r,t)=\int_{t_0}^\infty dt'\int d\vec r'\,\chi^R_{\hat\rho_e}(\vec r,t;\vec r',t')\phi_{\rm ext}(\vec r',t'),
$$

すると

$$
\begin{aligned} \phi_{\rm tot}&=\phi_{\rm ext}+\int d\vec r_2\,U(\vec r-\vec r_2)\int d\vec r_1dt_1\,\chi^R_{\hat\rho_e}(\vec r_2,t;\vec r_1,t_1)\phi_{\rm ext}(\vec r_1,t_1)\\ &=\int d\vec r_1dt_1\underbrace{\Big[\delta(\vec r-\vec r_1)\delta(t-t_1)+\int d\vec r_2\,U(\vec r-\vec r_2)\chi^R_{\hat\rho_e}(\vec r_2,t;\vec r_1,t_1)\Big]}_{\varepsilon^{-1}(\vec r,t;\vec r_1,t_1)}\phi_{\rm ext}(\vec r_1,t_1). \end{aligned}
$$

系が並進不変ならば FT（Fourier 変換）を用いる。すなわち $f(\vec r,\vec r')$ が $f(\vec r-\vec r')$ の形をもつ：

$$
f(\vec q)\equiv\int f(\vec r-\vec r')e^{-i\vec q\cdot(\vec r-\vec r')}d(\vec r-\vec r'),\qquad f(\vec r-\vec r')=\int\frac{d\vec q}{(2\pi)^3}\,f(\vec q)e^{i\vec q\cdot(\vec r-\vec r')}.
$$

$f(\vec r-\vec r_1)=\int d\vec r_2\,U(\vec r-\vec r_2)\chi^R_e(\vec r_2-\vec r_1,t-t_1)$ とおくと：

$$
\begin{aligned} \int d\vec q\,e^{+i\vec q\cdot(\vec r-\vec r_1)}f(\vec q)&=\int d\vec r_2\,U(\vec r-\vec r_2)\int d\vec q\,e^{+i\vec q\cdot(\vec r_2-\vec r_1)}\chi^R_e(\vec q,t-t_1)\\ &\qquad\big(e^{i\vec q\cdot(\vec r_2-\vec r_1)}=e^{i\vec q\cdot(\vec r_2-\vec r)}e^{i\vec q\cdot(\vec r-\vec r_1)}\big)\\ &=\int d\vec q\,e^{+i\vec q\cdot(\vec r-\vec r_1)}\underbrace{\int d\vec r_2\,U(\vec r-\vec r_2)e^{+i\vec q\cdot(\vec r_2-\vec r)}}_{U(q)}\chi^R_e(\vec q,t-t_1)\\ &=\int d\vec q\,e^{i\vec q\cdot(\vec r-\vec r_1)}\,U(\vec q)\chi^R_e(\vec q,t-t_1). \end{aligned}
$$

比較すると（$t-t_1$ についてもう一度 FT して）$\Rightarrow\ \varepsilon^{-1}(\vec q,\omega)=1+U(\vec q)\chi^R_e(\vec q,\omega)$。

> **【誘電関数】**
> 
> $$\varepsilon^{-1}(\vec q,\omega)=1+U(\vec q)\,\chi^R_e(\vec q,\omega),\qquad U(\vec q)=\frac{e^2}{q^2}.$$
>

## 14　伝導度の久保公式

## 電流演算子

平衡状態のハミルトニアン $H_0$：

$$
H_0=\frac1{2m}\sum_\sigma\int d\vec r\,\hat\psi_\sigma^\dagger(\vec r)\Big(\frac\hbar i\nabla_r+e\hat A(\vec r)\Big)^2\hat\psi_\sigma(\vec r).
$$

電流密度を用いて書くと：$\hat H_0=\hat K+e\vec A\cdot\Big(J^\nabla+\dfrac{J^A}2\Big)$、

$$
\begin{cases}J^\nabla=\dfrac{i\hbar}{2m}\sum_\sigma\big[(\nabla\psi_\sigma^\dagger(\vec r))\psi_\sigma(\vec r)-\psi_\sigma^\dagger(\vec r)(\nabla\psi_\sigma(\vec r))\big]&\text{(\# of particle flux density；paramagnetic)}\\[8pt] J^A=\dfrac em\vec A(\vec r)\sum_\sigma\psi_\sigma^\dagger(\vec r)\psi_\sigma(\vec r)=\dfrac em\vec A(\vec r)\rho(\vec r)&\text{(diamagnetic)}\end{cases}
$$

**まじめな導出。**

$$
\psi^\dagger\Big(\frac\hbar i\nabla+e\vec A\Big)^2\psi=\psi^\dagger(-i\hbar\nabla+e\vec A)\cdot(-i\hbar\nabla+e\vec A)\psi =-\hbar^2\psi^\dagger\nabla^2\psi+\psi^\dagger(-i\hbar)e(\nabla\cdot A+A\cdot\nabla)\psi+e^2A^2\psi^\dagger\psi,
$$

$$
\begin{aligned} -i\hbar e\int d\vec r\,\big(\psi^\dagger\nabla\cdot(\vec A\psi)+\psi^\dagger\vec A\cdot\nabla\psi\big) &=-i\hbar e\int d\vec r\,\big(-(\nabla\psi^\dagger)\cdot\vec A\psi+\vec A\cdot(\psi^\dagger\nabla\psi)\big)\\ &\qquad\Big(\psi^\dagger A\psi\Big|_{-\infty}^{\infty}-\int d\vec r\,\nabla\psi^\dagger\cdot A\psi\Big)\\ &=i\hbar e\int d\vec r\,\vec A\cdot(\psi\nabla\psi^\dagger-\psi^\dagger\nabla\psi), \end{aligned}
$$

$$
H_0=\underbrace{\sum_\sigma\int d\vec r\,\Big(-\frac{\hbar^2}{2m}\Big)\psi^\dagger\nabla^2\psi}_{K} +\underbrace{\sum_\sigma\int d\vec r\,\frac{i\hbar e}{2m}\vec A\cdot\big[(\nabla\psi^\dagger)\psi-\psi^\dagger(\nabla\psi)\big]}_{\vec A\cdot J^\nabla} +\underbrace{\frac{e^2}{2m}A^2\psi^\dagger\psi}_{\frac12A\cdot J_A}.
$$

したがって平衡状態のハミルトニアンは $\hat H_0=\hat K+e\vec A\cdot\big(J^\nabla+\frac{J^A}2\big)$ と書ける。

ここで摂動 $\vec A\to\vec A+\delta\vec A$ $\Rightarrow$ $\hat H=\hat H_0+\delta\hat H$ を考える：

$$
\delta\hat H=e\int d\vec r\,J_0(\vec r)\cdot\delta\vec A(\vec r),\qquad\underbrace{J_0=J^\nabla+J^A}_{\text{全電流}}
$$

$\delta A$ を加えた後（$A\to A+\delta A$）：$J^\nabla$ は不変；$J^A=\frac em\rho A\to J^A+\frac em\rho\,\delta A$。

摂動を $t_0$ で「オン」にする；誘起される $\vec E$：$\delta\vec E(\vec r,t)=-\dfrac{\partial}{\partial t}\delta\vec A(\vec r,t)$。

- 電流密度：$\vec J(\vec r,t)=\vec J_0(\vec r,t)+\dfrac em\rho(\vec r)\,\delta\vec A$；

- 伝導度テンソル：$-e\langle J(\vec r,t)\rangle=\int d\vec r'dt'\,\sigma(\vec r;\vec r',t')\cdot\delta\vec E(\vec r',t')$。

**一成分だけ**に注目する：$\delta E$ と $\delta A$ を $x$ 座標方向にとる：

$$
\begin{cases}-e\langle J(\vec r,t)\rangle=\int d\vec r'dt'\,\sigma_{xx}(\vec r,\vec r',t')\,\delta E(\vec r',t')\\ J(\vec r,t)=J_0(\vec r,t)+\frac em\rho(\vec r)\,\delta A\\ \delta E(\vec r,t)=-\frac{\partial}{\partial t}\delta A(\vec r,t)\ \overset{\text{FT}}{\Longrightarrow}\ \delta E(\vec r,\omega)=i\omega\,\delta A(\vec r,\omega)\end{cases}
$$

**伝導度の久保公式。** 線形応答：

$$
\langle J(\vec r,t)\rangle=\langle J(\vec r,t)\rangle_0-i\int_{t_0}^\infty dt'\,\theta(t-t')\big\langle\big[J(\vec r,t),\delta\hat H(t')\big]_-\big\rangle_0,
$$

$\langle \cdots\rangle_0$：平衡状態のアンサンブル期待値。本来は相互作用描像の $J$ 演算子であるべきだが、1 次では $[J,H_0]_-=0$ である（？） （久保公式：$\langle \hat A\rangle(t)\simeq\langle \hat A\rangle_0+\langle -i\int_{t_0}^tdt'\,[A_I(t),\delta H(t')]_-\rangle_0$。） ここで摂動は $\delta\hat H=e\int d\vec r\,J_0(\vec r,t)\,\delta A(\vec r,t)$ であり、$\langle J_0(\vec r,t)\rangle_0=0$（平衡）。比較すると：

$$
\begin{cases}\langle J(\vec r,t)\rangle=\langle J(\vec r,t)\rangle_0-i\int_{t_0}^\infty dt'\,\theta(t-t')\big\langle\big[J(\vec r,t),\delta\hat H(t')\big]_-\big\rangle_0\\ -e\langle J(\vec r,t)\rangle=\int d\vec r'dt'\,\sigma_{xx}(\vec r,\vec r',t')\,\delta E(\vec r',t')\end{cases}
$$

$$
\text{where}\ J(\vec r,t)=J_0(\vec r,t)+\frac em\rho(\vec r)\delta A .
$$

> **【伝導度の久保公式】**
> 
> $$\sigma_{xx}(\vec r,\vec r';\omega)=\frac{ie^2}{m\omega}\langle \hat\rho(\vec r)\rangle_0\delta(\vec r-\vec r')+\frac{ie^2}\omega\chi^R_{J_0J_0}(\vec r,\vec r';\omega),$$
> 
> $$\chi^R_{J_0J_0}(\vec r,\vec r';\omega)=\langle\!\langle J_0(\vec r):J_0(\vec r')\rangle\!\rangle_\omega\ \ \text{(current--current correlation function)}.$$
>

**詳しい導出。**

$$
\langle J\rangle=\underbrace{\Big\langle\underbrace{J_0}_{\text{unperturbed}}+\underbrace{\frac em\rho(\vec r)\delta A}_{\text{perturbation}}\Big\rangle_0}_{\text{total current density}} -i\int_{t_0}^\infty dt'\,\theta(t-t')\,e\int d\vec r'\,\big\langle\big[\underbrace{J(\vec r,t)}_{J_0+\frac em\rho\delta A},J_0(\vec r',t')\big]_-\big\rangle\,\delta A(\vec r',t')
$$

$$
\overset{\text{1st order}}{\simeq}\langle J_0\rangle_0+\frac em\langle \hat\rho(\vec r)\rangle_0\delta A+e\int d\vec r'\,\underbrace{(-i)\int_{t_0}^\infty\theta(t-t')\big\langle\big[J_0(\vec r,t),J_0(\vec r',t')\big]_-\big\rangle_0}_{\text{(happily find) }\chi^R_{J_0J_0}(\vec r,t;\vec r',t')}\delta A(\vec r',t')
$$

（線形の項だけが残る）。

$$
\Rightarrow\ \langle J(\vec r)\rangle(t)=\int d\vec r'\int_{t_0}^\infty dt'\Big(\frac em\langle \hat\rho(\vec r)\rangle_0\delta(\vec r-\vec r')\delta(t-t')+e\chi^R_{J_0J_0}(\vec r,\vec r';t-t')\Big)\delta A(\vec r',t'),
$$

FT（並進不変ならば）、$\delta A(\vec r',\omega)=\delta E(\vec r',\omega)/i\omega$：

$$
\Rightarrow\ \langle J(\vec r)\rangle(\omega^+)=\int d\vec r'\Big(\frac{-ie}{m\omega}\langle \hat\rho(\vec r)\rangle_0\delta(\vec r-\vec r')+e\chi^R_{J_0J_0}(\vec r,\vec r';\omega)\frac{\delta E(\vec r',\omega)}{i\omega}\Big).
$$

こうして

$$
\langle J(\vec r)\rangle(\omega^+)=\int d\vec r'\,\underbrace{\Big[\frac{-ie}{m\omega}\langle \hat\rho(\vec r)\rangle_0\delta(\vec r-\vec r')+\Big(-\frac{ie}\omega\Big)\chi^R_{J_0J_0}(\vec r,\vec r';\omega)\Big]}_{(-\frac1e)\sigma_{xx}(\vec r,\vec r';\omega)}\delta E(\vec r',\omega),
$$

したがって**伝導度**の久保公式が導かれる：

$$
\sigma_{xx}(\vec r,\vec r';\omega)=\frac{ie^2}{m\omega}\langle \hat\rho(\vec r)\rangle_0\delta(\vec r-\vec r')+\frac{ie^2}\omega\chi^R_{J_0J_0}(\vec r,\vec r';\omega).
$$

## コンダクタンス

![図 14](/posts/many-body-intro-kubo/fig_14.png)

$$
\vec j_e(\vec r,t)=-e\vec J(\vec r,t),\qquad I=\int_AdA\,\vec n_\perp\cdot\vec j_e(\vec r\in A,t).
$$

一様な物質：$G=\dfrac IV=\dfrac AL\sigma_{xx}(\omega=0)$（DC 応答）。

$$
\langle \vec j_e\rangle=\int d\vec r'\int_{t_0}^\infty dt'\,\overleftrightarrow\sigma(\vec r,\vec r';t,t')\cdot\delta\vec E(\vec r',t').
$$

一般の公式からわかるように、特殊でない場合には、$\delta\vec E$ が $(\vec r',t')$ において加えられると、$\vec j_e$ の $(\vec r,t)$（$(\vec r',t')$ とは異なる点）での応答にも確かに影響が及ぶ。

**非一様な場合**（$x$ 方向に非一様）：

$$
I=\int_Ad\vec A\cdot\vec j_e,\qquad I(x)=\int_0^L\underbrace{G(x,x')}_{\text{Green function}}E_x(x')\,dx'\quad\text{($E$ at $x'$)'s effect on $x$}.
$$

$G(x,x')=\lim_{\omega\to0}\mathrm{Re}\,\chi^R_{II}(x,x',\omega)$ が導かれる；ここで $I$ は DC 応答のみである。

**詳しい導出。**

$$
I(x)=\int d\vec A\cdot\vec j_e(\vec r\in A_x)=\int dA_x\int d\vec r'\,\sigma_{xx}(\vec r,\vec r',\omega=0)\,\delta E(\vec r'),
$$

$$
\int d\vec r'=\int_{A_{x'}}dA_{x'}\int_0^Ldx'\quad(A_x:\ \text{cross-section at }x),
$$

$$
\sigma(\vec r,\vec r',\omega=0)=\lim_{\omega\to0}\mathrm{Re}\Big[\frac{ie^2}\omega\chi^R_{J_0J_0}(\vec r,\vec r',\omega)\Big],\qquad\chi^R_{J_0J_0}(\vec r,\vec r',\omega)=\langle\!\langle J_0(\vec r):J_0(\vec r')\rangle\!\rangle_\omega,
$$

$$
-e\int_{A_x}dA_x\int_{A_{x'}}dA_{x'}\,\langle\!\langle J_0(\vec r\in A_x,x):J_0(\vec r\in A_{x'},x')\rangle\!\rangle_\omega
$$

$$
=-e\,\langle\!\langle \int dA_xJ_0(x):\int dA_{x'}J_0(x')\rangle\!\rangle_\omega=\langle\!\langle I(x):I(x')\rangle\!\rangle_\omega\quad\text{(current--current corr.\ func.)},
$$

すると

$$
I(x)=\int_0^Ldx'\,\underbrace{\lim_{\omega\to0}\mathrm{Re}\Big[\frac e{i\omega}\langle\!\langle I(x):I(x')\rangle\!\rangle_\omega\Big]}_{\text{conductivity}}\delta E(x'),
$$

$$
G(x,x')=\lim_{\omega\to0}\mathrm{Re}\Big[\frac e{i\omega}\underbrace{\langle\!\langle I(x):I(x')\rangle\!\rangle_\omega}_{C^R_{I(x)I(x')}(\omega)\ \text{or}\ \chi^R_{II}(x,x',\omega)}\Big].
$$

> **【コンダクタンス（グリーン関数形式）】**
>
> 書き直すと
> 
> $$I(x)=\int_0^Ldx'\,G(x,x')E(x'),\qquad G(x,x')\equiv\lim_{\omega\to0}\mathrm{Re}\Big[\frac e{i\omega}\chi^R_{II}(x,x',\omega)\Big].$$
>
