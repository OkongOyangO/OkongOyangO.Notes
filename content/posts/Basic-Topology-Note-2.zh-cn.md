---
title: "🤒基础拓扑学note(2)｜代数拓扑——同伦论、van Kampen定理、闭曲面基本群"
date: 2020-12-01T09:06:18+08:00
draft: false
math: true
tags: ["Topology", "Algebraic Topology", "Mathematics", "Handwritten Notes"]
categories: ["Physics Notes"]
---

## Part.1 同伦论

“你学拓扑练死劲儿，不好用。”

<!--more-->

他不服气。

“诶…我说小朋友，你两个月来学我一个月的拓扑学。“

他学不会。

他说你这也没用。

我说我这个有用。

”这是化劲儿，学拓扑是讲化劲儿的。”之后便是甚么，“**范畴语言上头”**，“**自然变换”**。

他非说要考考我，我说可以。

诶…我一说完他啪就站起来了，很快啊！然后上来就是**一个“基本群”，一个“顶端同论”**，我都防出去了啊！

防出去以后自然是基础拓扑学的学习以点到为止，考他一道<strong>“推送同伦”</strong>，我啸一下准备收卷，因为这时间，按基础拓扑学的点到为止他已经输了。

我收拳的时间不打了，他突然袭击，考我一道<strong>“拓扑群”。</strong>

啊，**我大意了啊，没有学**，两分多钟以后，当时流眼泪了，不会做，我说**婷婷**。

**手写原稿 PDF：**[topology_02_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/topology_02/topology_02_handwritten.pdf)

**LaTeX 排版 PDF：**[topology_02_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/topology_02/topology_02_latex.pdf)

> 原文发表于知乎：<https://zhuanlan.zhihu.com/p/323169271>

---

## 代数拓扑

### 2　同伦

**① Poincaré：证明 $S^2$ 与 $T^2$ 不同.**

![图 1](/posts/basic-topology-note-2/fig_1.png)

球面上的橡皮筋 $\Longrightarrow$ 给出一族连续变化的道路：$t$ 时刻的道路 $\gamma_t:[0,1]\to X$。 $\{\gamma_t\}_{t\in[0,1]}$ 给出从 $\gamma_0$ 到 $\gamma_1$ 的连续变化的过程——**同伦**（homotopy）。

**②** $\Omega X=\{X\text{ 中以 }x_0\text{ 为起、终点的闭路}\}$。$\Omega X$ 上有乘法运算

$$
\Omega X\times\Omega X\xrightarrow{\ *\ }\Omega X,\qquad (p,q)\longmapsto p*q=\text{先走 }p\text{，再走 }q .
$$

此运算并不结合（时间分配不同）：$(a*b)*c\overset{?}{=}a*(b*c)$，但可以连续地转变过去。

$$
\begin{array}{c|ccc} & a & b & c\\\hline (a*b)*c & \tfrac14 & \tfrac14 & \tfrac12\\[2pt] a*(b*c) & \tfrac12 & \tfrac14 & \tfrac14 \end{array}
$$

![图 2](/posts/basic-topology-note-2/fig_2.png)

虽然“$*$”乘法不结合，但满足结合 up to a homotopy（仅差一个同伦）。

![图 3](/posts/basic-topology-note-2/fig_3.png)

$X\times[0,1]$ 看上去像是一个柱体，映入 $Y$ 中变为扭曲柱体：

![图 4](/posts/basic-topology-note-2/fig_4.png)

称 $h_t(x)=H(x,t)\ \forall x$，即 $h_t=H(\cdot,t)$，为同伦 $H$ 的 $t$ **切片**（section）。这样 $H\longleftrightarrow$ 一族 $\{h_t\}_{t\in[0,1]}$（特例为 $X=[0,1]$，$h_t$ 为道路）。 $H$ 可用一族切片描述。

每条道路 $\eta_x:[0,1]\to Y$，$t\mapsto H(x,t)$，称为 $H$ 在 $x$ 处的**踪**（trace）。

**例 1**　 若 $Y$ 为 $E^n$ 的凸子集（$\forall P,Q\in Y$，线段 $\overline{PQ}\subset Y$），则 $\forall$ $X$ 到 $Y$ 的连续映射 $f,g$ 有**直线伦移**（straight-line homotopy）

$$
H(x,t)=f(x)+t\big(g(x)-f(x)\big),
$$

从 $f$“匀速走到”$g$。

**例 2**　 $Y$ 为 $S^n$，$f,g\in C(X,S^n)$ 且 $\forall x\in X$，$f(x)\neq-g(x)$。 在 $E^{n+1}$ 中作 $f\to g$ 的直线伦移，每个踪不过原点，则 $f(x)$ 到 $g(x)$ 的直线可被中心投影到 $S^n$ 上。令

$$
h_t(x)=\frac{(1-t)f(x)+t\,g(x)}{\big\|(1-t)f(x)+t\,g(x)\big\|}.
$$

这样 $h_0=f$，$h_1=g$。

定义“同伦”是为了**模去同伦**：认为同伦即“相等”（则“$*$”结合）。 模去同伦：会“遗忘”同伦方式。

**总结：Top 范畴.** 对象：$X,Y,Z$；态射：连续映射 $f,g,h$。

![图 5](/posts/basic-topology-note-2/fig_5.png)

不但有态射，态射与态射间有同伦。定义“二层态射”：**2-态射**（2-morphism）（即态射之间的态射）。 此世界比范畴更丰富，称为 2-morphism。

**例 3** Vec 范畴　 对象：线性空间 $V,W,U$；态射：线性映射。通过矩阵相似（在 $V$ 中换一组基） $\longrightarrow$ 态射间有“相似”“共轭”，如 $f=S^{-1}\circ g\circ S$。这种共轭关系类似 2-态射。

**希望模去同伦** $\Longrightarrow$ 要求同伦确实是一种等价关系。

> **【Thm】**
>
> 同伦给出 $C(X,Y)$ 上的一个等价关系：① 自反；② 对称；③ 传递。

*证明.*

1.  令 $H(x,t)=f(x)\ \forall t$，即可给出一个同伦。

2.  若 $f\overset{H}{\simeq}g$，则 $\exists\,H':g\simeq f$ s.t. $H'(x,t)=H(x,1-t)$（反转时间轴）。

3.  若 $f\overset{F}{\simeq}g$，$g\overset{G}{\simeq}h$，则

$$
H(x,t)=\begin{cases}F(x,2t), & t\le\tfrac12\\ G(x,2t-1), & t\ge\tfrac12\end{cases}\qquad\text{（“乘积同伦”）}.
$$

$\square$

![图 6](/posts/basic-topology-note-2/fig_6.png)

同伦这种 2-morphism 有 2 个方向的乘法“复合”。

> **【Def（映射类）】**
>
> 按同伦关系划分 $C(X,Y)$ 中的等价类，每个等价类称为一个**映射类**（mapping class）。 $f$ 所在映射类记为 $\langle f\rangle$；所有从 $X$ 到 $Y$ 的映射类构成集合 $[X,Y]$。

![图 7](/posts/basic-topology-note-2/fig_7.png)

同伦为 $H(x,t)=g_t\big(f_t(x)\big)=G\big(F(x,t),t\big)$。 映射类可定义“复合”：$\langle f\rangle\circ\langle g\rangle=\langle f\circ g\rangle$，此定义不依赖于代表的选取。

**例 4** 原空间的伦移 $\longrightarrow$ 商空间的伦移　 如何诱导？

![图 8](/posts/basic-topology-note-2/fig_8.png)

**交换图表**：每个 $\longrightarrow$ 箭头为一个映射；两条路径（图中灰色箭头）应相同，即

$$
q\circ H=H'\circ(p\times\mathrm{id}) .
$$

要求同伦 $H$ 与商空间“相容”。 $p$ 为商映射，则 $H'$ 连续 $\iff$ $q\circ H$ 连续，得证。

$H'$ 可如下定义：$\forall\,(x',t)\in X'\times[0,1]$，取 $x\in X$ s.t. $p(x)=x'$，则 $H'(x',t)=q\big(H(x,t)\big)$。 这与 $x$ 的选取无关，因为 $H$ 与商映射相容。

我们最关心的：道路 $p:I\to X$，$p\in C(I,X)$。把同伦定义用于 $C(I,X)$。

> **【Def（自由同伦）】**
>
> 称道路 $\alpha,\beta:[0,1]\to X$ 是**自由同伦**（freely homotopic）的，若 $\alpha,\beta\in C(I,X)$ 是同伦的映射 （道路时刻 $s$，同伦时刻 $t$），即存在连续映射 $H:I_s\times I_t\to X$ s.t.（见下图）。 对起、终点不作限制，故称为自由同伦。

![图 9](/posts/basic-topology-note-2/fig_9.png)

> **【Def（定端同伦）】**
>
> $\alpha,\beta$ **定端同伦**（homotopic rel endpoints）：$\exists\,H:I\times I\to X$ s.t.
> 
> $$H(\cdot,0)=\alpha,\quad H(\cdot,1)=\beta,\qquad\text{且}\quad H(0,t)=\alpha(0)=\beta(0),\quad H(1,t)=\alpha(1)=\beta(1).$$
>

![图 10](/posts/basic-topology-note-2/fig_10.png)

**20201110**　上下同调：

- de Rham —— 微分形式（读出自由部分）；

- 奇异同调（读出自由、挠部分）；

- Čech 上同调 —— 层的上同调（代数几何中；几何中）。

### 1　同伦（homotopy）

道路同伦分为自由同伦与定端同伦：

- 自由同伦：$\alpha\simeq\beta\iff\exists\,H:I\times I\to X$，$h_0=\alpha$，$h_1=\beta$；

- 定端同伦：再要求 $\alpha(0)=\beta(0)$，$\alpha(1)=\beta(1)$，记为 $\alpha\simeq_p\beta$（$p$：path）。

![图 11](/posts/basic-topology-note-2/fig_11.png)

**有以上叙述后来构造基本群.** $X$ 为拓扑空间，取定基点 $x_0\in X$。

$$
\begin{aligned}\Omega X_{x_0}&=\big\{\text{path }\alpha:[0,1]\to X\ \big|\ \alpha(0)=\alpha(1)=x_0\big\}\\ &=\{\text{以 }x_0\text{ 为基点的闭路}\}.\end{aligned}
$$

![图 12](/posts/basic-topology-note-2/fig_12.png)

可以定义乘法，结合律（仅差一个同伦，想将其模去）。

显然 $\simeq_p$（定端同伦）是 $\Omega X$ 上的一个**等价关系**，满足 ① $\alpha\simeq_p\alpha$；② $\alpha\simeq_p\beta\iff\beta\simeq_p\alpha$；③ $\alpha\simeq_p\beta,\ \beta\simeq_p\gamma\Rightarrow\alpha\simeq_p\gamma$。

> **【基本群】**
>
> $\Omega X_{x_0}$ 模去定端同伦，得 $X$ 以 $x_0$ 为基点的**基本群**（fundamental group）
> 
> $$\pi_1(X,x_0)=\Omega X_{x_0}/\simeq_p .$$
>
> $\pi_1(X,x_0)$ 中的元素形如 $\simeq_p$ 的等价类 $[\alpha]$： $[\alpha]=\{\beta\mid\beta\simeq_p\alpha\}$，$[\alpha]=[\beta]\iff\alpha\simeq_p\beta\iff\exists$ 定端同伦。
>

![图 13](/posts/basic-topology-note-2/fig_13.png)

$\pi_1(X,x_0)$ 描述 $x_0$ 处闭路定端同伦的等价类。

**例 5** $\pi_1$ 有限的例子　 凸子集 $X\subset E^n$（subspace），$\pi_1(X,x_0)=$ 单元集合（单连通）。 因为 $X$ 中 $\forall$ path $\alpha,\beta:I\to X$，$\exists$ 直线同伦

$$
H(s,t)=\alpha(s)+t\big(\beta(s)-\alpha(s)\big)\qquad(s\text{：道路时刻},\ t\text{：同伦时刻}).
$$

可取代表：点道路 $e_{x_0}$（常值闭路），即 $\forall\,p\in\Omega X$，$p\simeq_p e_{x_0}$，即 $\pi_1(X,x_0)=\{[e_{x_0}]\}$。

构造 $\pi_1$ 上的乘法 $\longrightarrow$ 群结构。

**Group**：有幺元、有逆元、有结合二元运算的集合。

**Q. 为何关心群？** 若有范畴 $\mathcal C$，称态射 $f\in\mathrm{Hom}(X,Y)$ 为一个**同构**（isomorphism） $\iff$ $\exists$ 态射 $g\in\mathrm{Hom}(Y,X)$ s.t. $f\circ g=\mathrm{id}_Y$，$g\circ f=\mathrm{id}_X$。$\Rightarrow$ 反映某种等同。

研究 $X\in\mathrm{Obj}(\mathcal C)$ 有哪些对称性？即

$$
\mathrm{Aut}_{\mathcal C}(X)=\{X\text{ 到 }X\text{ 的所有同构}\},
$$

也有群结构：“乘法”$=$ $\mathcal C$ 中的态射复合，$\forall f,g\in\mathrm{Aut}_{\mathcal C}(X)$ 可定义 $m(f,g)=g\circ f$。

- 结合：态射复合显然成立；

- 幺元：$e=\mathrm{id}_X$；

- 逆元：$f$ 有逆 $f^{-1}$。

$\Downarrow$  $\mathrm{Aut}_{\mathcal C}(X)$ 描述 $X$ 自身的对称性。

**例 6** Set　 集合范畴中，$n$ 元集合 $|X|=n$：$\mathrm{Aut}_{\mathrm{Set}}(X)=\{X\text{ 到 }X\text{ 的双射}\}=n$ 阶置换群 $S_n$。

**例 7** Vect　 $X=\mathbb R^n$：$\mathrm{Aut}_{\mathrm{Vect}}(X)\cong\{n\text{ 阶可逆矩阵}\}=GL(n,\mathbb R)$。

**例 8** Vect$_{\text{内积}}$　 若态射为保持内积的线性映射：$\mathrm{Aut}_{\mathrm{Vect}_{\text{内积}}}(X)\cong\{n\text{ 阶正交矩阵}\}=O(n)$。

**例 9** Minkowski　 $\mathbb R^4$ 上赋予 Minkowski 度量，内积 $\langle(\vec x,t),(\vec x',t')\rangle=tt'-\vec x\cdot\vec x'$：

$$
\mathrm{Aut}_{\mathrm{Min}}(\mathbb R^4)=\text{Lorentz 群}.
$$

**Def（交换群 / Abel 群）**：“乘法”交换。

**目标**：$\pi_1(X,x_0)$ 上有群结构 $\longleftarrow$ 来自道路乘法。

> **【引理】**
>
> ① 若 $\alpha_0\simeq_p\alpha_1$，$\beta_0\simeq_p\beta_1$，则 $\alpha_0*\beta_0\simeq_p\alpha_1*\beta_1$。
>
> ② $\alpha_0\simeq_p\alpha_1\Rightarrow(\alpha_0)^{-1}\simeq_p(\alpha_1)^{-1}$。

![图 14](/posts/basic-topology-note-2/fig_14.png)

这里定义“逆道路”：$\alpha^{-1}(s)=\alpha(1-s)$。

*证明.* ① $\alpha_0\simeq_p\alpha_1\iff\exists\,\{\alpha_t\}_{t\in I}$，$\beta_0\simeq_p\beta_1\iff\exists\,\{\beta_t\}_{t\in I}$，给出 $\{\alpha_t*\beta_t\}_{t\in I}$。 伦移 $A:[0,1]\times[0,1]\to X$，

$$
A(\cdot,0)=\alpha_0,\quad A(\cdot,1)=\alpha_1,\qquad\text{定端：}\ \begin{cases}A(0,t)=\alpha_0(0)=\alpha_1(0)\\ A(1,t)=\alpha_0(1)=\alpha_1(1)\end{cases}
$$

伦移 $B:[0,1]\times[0,1]\to X$ 同理，…… 则有伦移 $H:\underbrace{[0,1]}_{\text{道路时刻}}\times\underbrace{[0,1]}_{\text{同伦时刻}}\to X$，只需令**速度加倍**：

$$
H(s,t)=\begin{cases}A(2s,t), & 0\le s\le\tfrac12\\ B(2s-1,t), & \tfrac12\le s\le1 .\end{cases}
$$

从切片角度来看，$h_t=\alpha_t*\beta_t$（乘积道路），其中

$$
\alpha*\beta\,(t)=\begin{cases}\alpha(2t), & 0\le t\le\tfrac12\\ \beta(2t-1), & \tfrac12\le t\le1 .\end{cases}
$$

② $\alpha_0\to\alpha_1$ 有伦移 $H$，对应切片 $\{\alpha_t\}_{t\in I}$，则 $\{\alpha_t^{-1}\}_{t\in I}$ 给出 $\alpha_0^{-1}\to\alpha_1^{-1}$ 的伦移。 $\square$

**但 $\pi_1$ 中的元素不是 path，而是 $[p]$，对应乘法。**

由此，在 $\pi_1(X,x_0)$ 上可定义**道路类**（定端同伦等价类）的乘法与逆。

$$
\text{定义乘法}\quad \pi_1(X,x_0)\times\pi_1(X,x_0)\longrightarrow\pi_1(X,x_0),\qquad([\alpha],[\beta])\longmapsto[\alpha*\beta].
$$

道路类“代表”的积的道路类 $=$ 道路类的积。

证明这一点（乘法与代表的选取无关）：

$$
\begin{aligned} [\alpha]*[\beta]&=[\alpha*\beta]\\ [\alpha']*[\beta']&=[\alpha'*\beta'] \end{aligned} \qquad [\alpha]=[\alpha'],\ [\beta]=[\beta']:\quad \alpha\simeq_p\alpha',\ \beta\simeq_p\beta'\ \overset{\text{引理 (1)}}{\Longrightarrow}\ \alpha\beta\simeq_p\alpha'\beta'.
$$

故道路的乘积与道路类的乘积相容。同理，道路的逆与道路类的逆相容：$[\alpha]=[\alpha']\Rightarrow[\alpha^{-1}]=[\alpha'^{-1}]$。

进一步找出幺元，即点道路：$e=[c_{x_0}]$（点道路的类）。

> **【Thm】**
>
> $\pi_1(X,x_0)$ 是一个群（结合；幺元 $\in G$；逆 $\in G$）。

*证明.* ① 结合：$\big([\alpha]*[\beta]\big)*[c]=[\alpha]*\big([\beta]*[c]\big)$。

$$
\text{LHS}=[\alpha*\beta]*[c]=[(\alpha*\beta)*c]\overset{\triangle}{=}[\alpha*(\beta*c)]=[\alpha]*[\beta*c]=[\alpha]*\big([\beta]*[c]\big)=\text{RHS}.
$$

证 $(\alpha*\beta)*c\simeq_p\alpha*(\beta*c)$ 即可：

![图 15](/posts/basic-topology-note-2/fig_15.png)

② $[e_{x_0}]$ 为幺元：$a*e_{x_0}\simeq_p a\simeq_p e_{x_0}*a$，则 $[e_{x_0}]*[a]=[a]=[a]*[e_{x_0}]$。 对应的伦移 $a*e_{x_0}\to a$：

$$
H(s,t)=h_t(s)=\begin{cases}a\!\left(\dfrac{2s}{1+t}\right), & 0\le s\le\dfrac{1+t}{2}\\[6pt] x_0, & \dfrac{1+t}{2}\le s\le1 .\end{cases}
$$

![图 16](/posts/basic-topology-note-2/fig_16.png)

③ 逆元：$a*a^{-1}\simeq_p a^{-1}*a\simeq_p e_{x_0}$。对应伦移

$$
H(s,t)=h_t(s)=\begin{cases}a(2s), & 0\le s\le\dfrac{1-t}{2}\\[6pt] a(1-t), & \dfrac{1-t}{2}\le s\le\dfrac{1+t}{2}\\[6pt] a(2-2s), & \dfrac{1+t}{2}\le s\le1 .\end{cases}
$$

![图 17](/posts/basic-topology-note-2/fig_17.png)

走 $a$ 走“一些”，再等一会，再走回来；不断“偷懒” $\square$

**上述构造伦移的过程用到粘连引理（pasting lemma）。**

**综上**：$\big(\pi_1(X,x_0),\ \text{道路类乘法 }*\big)$ 构成群结构。

**需要一个不变量.**

![图 18](/posts/basic-topology-note-2/fig_18.png)

### 3　连续映射给出 $\pi_1$ 间的群同态

> **【群同态】**
>
> 称**群同态**（group homomorphism）为保持乘法 & 幺元的映射：$(G,\circ)$、$(H,*)$ 为群，称 $f:G\to H$ 为群同态，若
> 
> $$f(a\circ b)=f(a)*f(b),\qquad f(e_G)=e_H .$$
>

**Note：群同态还会保持逆元.** 即 $\forall a\in G$， $f(a\circ a^{-1})=f(a)*f(a^{-1})$，而左边 $=f(e_G)=e_H$，则由“$=$”得 $[f(a)]^{-1}=f(a^{-1})$。

![图 19](/posts/basic-topology-note-2/fig_19.png)

连续映射 $f:X\to Y$ 诱导 $\pi_1$ 之间的同态

$$
f_*:\pi_1(X,x_0)\longrightarrow\pi_1\big(Y,f(x_0)\big).
$$

**Group $\leftrightarrow$ Top：同态 $\leftrightarrow$ 连续映射，同构 $\leftrightarrow$ 同胚。**

![图 20](/posts/basic-topology-note-2/fig_20.png)

定义 $f_*([a])=[f\circ a]$，则把连续映射 $f$“照成”群同态 $f_*$。

**（不过 $f_*$ 只定义了元素到元素的映射）** **（来验证 $f_*$ 为群同态）**：① 乘法；② 幺元。

$$
\text{(1)}\quad \begin{array}{ccc} f_*([a]*[b]) & \overset{?}{=} & f_*([a])*f_*([b])\\ \| & & \|\\ f_*([a*b]) & \overset{?}{=} & [(f\circ a)*(f\circ b)]\\ \| & & \\ {}[f\circ(a*b)] & & \end{array} \qquad\qquad \text{(2)}\quad \begin{array}{ccc} f_*([e_{x_0}]) & \overset{?}{=} & [e_{f(x_0)}]\\ \| & & \\ {}[f\circ e_{x_0}] & & \end{array}
$$

两处剩下的一步 $[f\circ(a*b)]\overset{?}{=}[(f\circ a)*(f\circ b)]$ 与 $[f\circ e_{x_0}]\overset{?}{=}[e_{f(x_0)}]$ 都是 trivial 的。

我们想验证 $\pi_1$ 确实是**函子**：已有 $\mathrm{Obj}(\mathrm{Top})\to\mathrm{Obj}(\mathrm{Group})$，$\mathrm{Hom}(\mathrm{Top})\to\mathrm{Hom}(\mathrm{Group})$； 还要验证 $\pi_1$ 保持 ① 态射的复合；② 恒同态射。

**命题 ①**

![图 21](/posts/basic-topology-note-2/fig_21.png)

即 $(g\circ f)_*=g_*\circ f_*$。

**命题 ②**　Group：$\pi_1(X,x_0)\circlearrowleft(\mathrm{id}_X)_*$  $\Uparrow\pi_1$ 诱导  Top：$(X,x_0)\circlearrowleft\mathrm{id}_X$，即 $(\mathrm{id}_X)_*=\mathrm{id}_{\pi_1(X,x_0)}$。

> **【推论】**
>
> $\pi_1$ 是**拓扑不变量**。具体地说：若 $f:X\to Y$ 为同胚（$X\cong Y$），则 $\forall x_0\in X$，
> 
> $$f_*:\pi_1(X,x_0)\to\pi_1\big(Y,f(x_0)\big)\ \ \text{（诱导）为群同构}.$$
>

**Def** 称群同态 $f:G\to H$ 是**群同构**（group isomorphism） $\iff$ $\exists$ 群同态 $g:H\to G$ s.t. $g\circ f=\mathrm{id}_G$，$f\circ g=\mathrm{id}_H$ $\iff$ $f$ 是既单又满的群同态。

**推论的证明.**

![图 22](/posts/basic-topology-note-2/fig_22.png)

利用函子保持复合态射、恒同态射：$\pi_1(f)=f_*$，$\pi_1(g)=g_*$，$\pi_1(\mathrm{id}_X)=(\mathrm{id}_X)_*$，$\pi_1(\mathrm{id}_Y)=(\mathrm{id}_Y)_*$。

$$
\pi_1(f\circ g)=\pi_1(f)\circ\pi_1(g)=f_*\circ g_* \quad=\quad \pi_1(\mathrm{id}_Y)=(\mathrm{id}_Y)_* .
$$

反之亦然！

**20201117**

### 1　基本群

$\pi_1(X,x_0)=\{x_0\text{ 处的闭路}\}/\text{定端同伦}$。

**Q：如何依赖于基点 $x_0$？** 对任何从 $x_0\to x_1$ 的道路类，给出群同态（称之为换基点的群同构）：

$$
\begin{aligned} \beta_p:\ &\pi_1(X,x_0)\longrightarrow\pi_1(X,x_1),\\ &\beta_p[\alpha]=[(p^{-1}*\alpha)*p]\overset{\text{结合律}}{=}[p^{-1}*\alpha*p]. \end{aligned}
$$

![图 23](/posts/basic-topology-note-2/fig_23.png)

**命题.** ① $\beta_p$ 确实是一个群的同态；② 若 $p\simeq_p q$（path），则 $\beta_p=\beta_q$；③ $\beta_q\circ\beta_p=\beta_{p*q}$。

*证明.* (i) $\beta_p$ 保持乘法，即 $\beta_p([\alpha]*[\beta])\overset{?}{=}\beta_p([\alpha])*\beta_p([\beta])$：

$$
\begin{aligned} \text{LHS}&=\beta_p([\alpha*\beta])=[p^{-1}*\alpha*\beta*p],\\ \text{RHS}&=[p^{-1}*\alpha*\underbrace{p*p^{-1}}_{\simeq_p\,e_{x_0}}*\beta*p]=[p^{-1}*\alpha*\beta*p]. \end{aligned}
$$

（$[p]*[p^{-1}]=[e_{x_0}]$。）

\(ii\) 保持单位：$\beta_p([e_{x_0}])=[p^{-1}*e_{x_0}*p]=[e_{x_1}]$。

(i)(ii) $\Rightarrow$ $\beta_p$ 是群同态。②③ trivial。 $\square$

综上，$\beta_p$ 是群同构（见下面的推论）。

**Q：$\pi_1(X,x_0)$ 与基点 $x_0$ 有关？** 同一道路分支内与 $x_0$ 无关，仅差一个同构。

> **【Thm（推送同构）】**
>
> 若 $x_0,x_1\in$ 同一道路分支 $\Rightarrow$ $\exists$ 道路类 $\omega:x_0\to x_1$，则
> 
> $$\omega_\#:\pi_1(X,x_0)\longrightarrow\pi_1(X,x_1),\qquad \alpha\ (\text{道路类})\longmapsto\omega^{-1}*\alpha*\omega$$
>
> 为群同构。
>

![图 24](/posts/basic-topology-note-2/fig_24.png)

**推论.** $\beta_p$ 是群同构。

*证明.* $\beta_p:\pi_1(X,x_0)\to\pi_1(X,x_1)$，$\beta_{p^{-1}}:\pi_1(X,x_1)\to\pi_1(X,x_0)$。

$$
\beta_{p^{-1}}\circ\beta_p\overset{(3)}{=}\beta_{p*p^{-1}}\overset{(2)}{=}\beta_{e_{x_0}}=\mathrm{Id}_{\pi_1(X,x_0)} .
$$

类似地，$\beta_p\circ\beta_{p^{-1}}=\mathrm{Id}_{\pi_1(X,x_1)}$  $\Rightarrow$  $\pi_1(X,x_0)\cong\pi_1(X,x_1)$。 $\square$

故若 $x_0$ 与 $x_1$ 之间道路连通，则 $\pi_1(X,x_0)$ 与 $\pi_1(X,x_1)$ 仅差一个**群同构** （由 $p$ 诱导推送同态 $\beta_p:\pi_1(X,x_0)\to\pi_1(X,x_1)$）。

因此，对同一个道路分支中的基点，算出 $X$ 的基本群**同构** $\Rightarrow$ 每个道路分支有不同的基本群。

![图 25](/posts/basic-topology-note-2/fig_25.png)

$$
\pi_1(X,x_\alpha)=\pi_1(X_\alpha,x_\alpha),\qquad x_\alpha\in X_\alpha,
$$

因为 $x_\alpha$ 的闭路只生活在 $X_\alpha$ 中。

<strong>避免选基点的麻烦：范畴——</strong>基本群胚<strong>（fundamental groupoid） $\pi_{\le1}X$.</strong>

![图 26](/posts/basic-topology-note-2/fig_26.png)

$$
\mathrm{Hom}_{\pi_{\le1}X}(x,y)=\{\text{从 }x\text{ 到 }y\text{ 的道路}\}/\text{定端同伦}.
$$

具体地说，所谓从 $x$ 到 $y$ 的 morphism 是一个从 $x$ 到 $y$ 的**道路类**。态射的复合定义为

$$
[\alpha]:x\to y,\quad[\beta]:y\to z,\qquad [\beta]\circ[\alpha]=[\alpha*\beta].
$$

恒同态射 $\mathrm{Id}_x$ 定义为 $[e_x]$。

如何读出基本群信息？ **Review.** 范畴 $\mathcal C$，$X\in\mathrm{Obj}(\mathcal C)$，$\mathrm{Aut}_{\mathcal C}(X)=\{\mathcal C\text{ 中 }X\text{ 到 }X\text{ 的同构}\}$。则

>
> $$\pi_1(X,x_0)=\mathrm{Aut}_{\pi_{\le1}(X)}(x_0).$$
>

**2.**

$$
\begin{array}{rcl} {拓扑} & \Big| & {群}\\[2pt] (X,x_0)\ \text{带基点空间} & \rightsquigarrow & \pi_1(X,x_0)\ \text{群}\\ \text{连续映射 } f:X\to Y & \rightsquigarrow & \text{群同态 } f_*:\pi_1(X,x_0)\to\pi_1\big(Y,f(x_0)\big)\\ \text{同伦 } H:f\simeq g & \rightsquigarrow & ? \end{array}
$$

> **【Thm】**
>
> 设 $H:f\simeq g$，$f:X\to Y$，$g:X\to Y$，则 $\forall x_0\in X$，基本群的同态之间的关系为下图（交换）：
> 

![图 27](/posts/basic-topology-note-2/fig_27.png)

$f,g$ 不同 $\Rightarrow$ $\pi_1(Y,f(x_0))$、$\pi_1(Y,g(x_0))$ 一般不同 $\Downarrow$ 可能要换基点，差一个同构。

![图 28](/posts/basic-topology-note-2/fig_28.png)

$w(t)=H(x_0,t)$，则 $w(t)$ 为从 $f(x_0)$ 到 $g(x_0)$ 的道路，$\beta_w$ 给出推送同构，则 $g_*=\beta_w\circ f_*$， 即右边的图表是交换的。来证明这一点。

要证 $\forall\,[\alpha]\in\pi_1(X,x_0)$，有 $g_*([\alpha])\overset{?}{=}\beta_w\circ f_*([\alpha])$，即

$$
g\circ\alpha\simeq_p w^{-1}*(f\circ\alpha)*w ,
$$

证这两个 loop 定端同伦。

![图 29](/posts/basic-topology-note-2/fig_29.png)

$[\alpha]\in\pi_1(X,x_0)$，$\alpha$ 为 $X$ 中一条道路，$\alpha:[0,1]\to X$（$s$：道路时刻）。

![图 30](/posts/basic-topology-note-2/fig_30.png)

$$
Q(s,t)=\big(\alpha(s),t\big),
$$

$$
(H\circ Q)\circ a=w=(H\circ Q)\circ d,\qquad (H\circ Q)\circ b=f\circ\alpha,\qquad (H\circ Q)\circ c=g\circ\alpha .
$$

$I\times I$ 是凸集 $\Rightarrow$ $b*d\simeq_p a*c$（有直线同伦）。 此直线同伦复合 $(H\circ Q)$ 给出 $Y$ 中的道路同伦，即

$$
(H\circ Q)(b*d)\simeq_p(H\circ Q)(a*c),\quad\text{亦即}\quad (f\circ\alpha)*w\simeq_p w*(g\circ\alpha),
$$

则 $w^{-1}*(f\circ\alpha)*w\simeq_p g\circ\alpha$。直接利用 $I\times I$ 直线同伦的诱导同伦。

![图 31](/posts/basic-topology-note-2/fig_31.png)

> **【定义（拓扑群）】**
>
> 称 $G$ 是一个**拓扑群**（topological group），若 $G$ 为拓扑空间，且 $G$ 上有群结构，即有群乘法 $m:G\times G\to G$， 有单位 $e\in G$，有逆 $G\xrightarrow{(\cdot)^{-1}}G$；要求群结构与拓扑结构相容，即 $m:G\times G\to G$ 连续，取逆映射 $(\cdot)^{-1}:G\to G$ 也连续。

**例 10**　 $S^1=\{z\in\mathbb C\mid|z|=1\}$，复数乘法 $\rightsquigarrow$ $S^1$ 群；$S^1$ 从 $\mathbb R^2$ 中获得子空间拓扑。 综上 $S^1$ 是一个拓扑群。

> **【Thm：拓扑群的基本群一定是交换群】**
>
> 设 $G$ 为拓扑群，则 $\pi_1(G,e)$ 是交换群。

*证明.* 即证 $\forall\,[\alpha],[\beta]\in\pi_1(G,e)$，总有 $[\alpha]*[\beta]=[\beta]*[\alpha]$。

$\alpha:[0,1]\to G$ 连续映射，$\alpha(0)=\alpha(1)=e$。

用 $\alpha$ 给出一个同伦 $H:\mathrm{Id}_G\simeq\mathrm{Id}_G$，其中两端的 $\mathrm{Id}_G$ 分别是“右乘 $\alpha(0)$”和“右乘 $\alpha(1)$”； 则有同伦：右乘 $\alpha(t)$。

![图 32](/posts/basic-topology-note-2/fig_32.png)

$H:G\times I\to G$ 为 $H(g,t)=m\big(g,\alpha(t)\big)=g\cdot\alpha(t)$。或形式化：$H$ 为复合

$$
G\times I\xrightarrow{\ \mathrm{id}_G\times\alpha\ }G\times G\xrightarrow{\ m\ }G,\qquad (g,t)\mapsto\big(g,\alpha(t)\big)\mapsto g\cdot\alpha(t).
$$

故 $H$ 连续，$H(\cdot,0)=\mathrm{Id}_G$，$H(\cdot,1)=\mathrm{Id}_G$。由此诱导群同态、换基点同构：

![图 33](/posts/basic-topology-note-2/fig_33.png)

$w=H(e,t)=e\cdot\alpha(t)=\alpha(t)$，$\beta_w=\beta_\alpha$。 由上述图表交换，$\forall\,[\gamma]\in\pi_1(G,e)$ 有 $[\gamma]=[\alpha^{-1}*\gamma*\alpha]$。 左乘 $\alpha$ $\Rightarrow$ $[\alpha*\gamma]=[\gamma*\alpha]$。由 $\alpha,\gamma$ 任取，故 $\pi_1(G,e)$ 交换。 $\square$

**同胚** $X\cong Y$：$\exists$ 连续映射 $f:X\to Y$，$g:Y\to X$ s.t. $g\circ f=\mathrm{Id}_X$，$f\circ g=\mathrm{Id}_Y$。

> **【定义（同伦等价）】**
>
> 称拓扑空间 $X$ 与 $Y$ **同伦等价**（homotopy equivalent），记为 $X\simeq Y$，若 $\exists$ 连续映射 $f:X\to Y$，$g:Y\to X$， 现在写成同伦：$g\circ f\simeq\mathrm{id}_X$ 且 $f\circ g\simeq\mathrm{id}_Y$。 称这样的 $f$ 为 $X$ 到 $Y$ 的同伦等价，称 $g$ 为 $f$ 的**同伦逆**（homotopy inverse）。

**范畴 Top**：对象——拓扑空间 $X,Y,\dots$；态射——$\mathrm{Hom}_{\mathrm{Top}}(X,Y)=C(X,Y)$。

回忆：$C(X,Y)$ 中存在等价关系（同伦 $\sim$），$[X,Y]=C(X,Y)/\!\sim$，映射类的集合。

证明：映射的复合可下放到映射类。 若 $f_0\simeq f_1:X\to Y$，$g_0\simeq g_1:Y\to Z$ $\Rightarrow$ $g_0\circ f_0\simeq g_1\circ f_1:X\to Z$。由此可定义

$$
[X,Y]\times[Y,Z]\xrightarrow[\text{复合}]{\ \circ\ }[X,Z],\qquad([f],[g])\longmapsto[g\circ f].
$$

可定义拓扑空间的“**同伦范畴**（homotopy category）”$\mathcal H$ = Homotopy：对象——拓扑空间； 态射——映射类 $\mathrm{Hom}_{\mathcal H}(X,Y)=[X,Y]$。

问 $\mathcal H$ 中的同构是什么？ $X,Y\in\mathrm{Obj}(\mathcal H)$ 称为同构的，若 $\exists\,f\in\mathrm{Hom}_{\mathcal H}(X,Y)=[X,Y]$， $g\in\mathrm{Hom}_{\mathcal H}(Y,X)=[Y,X]$，使

$$
f\circ g=\mathrm{Id}_Y\in\mathrm{Hom}_{\mathcal H}(Y,Y),\qquad g\circ f=\mathrm{Id}_X\in\mathrm{Hom}_{\mathcal H}(X,X).
$$

则 $\mathcal H$（同伦范畴）中的同构即同伦等价。

> **【命题：同伦等价的拓扑空间有同构的基本群】**
>
> 设 $f:X\to Y$ 为同伦等价，则 $\forall x_0\in X$，有 $f_*:\pi_1(X,x_0)\to\pi_1\big(Y,f(x_0)\big)$ 是群同构。

*证明.* 由 $X,Y$ 同伦等价，$\exists$ 连续 $g:Y\to X$ s.t.

$$
g\circ f\simeq \mathrm{Id}_X\quad\text{且}\quad f\circ g\simeq \mathrm{Id}_Y .
$$

为说话方便，称之前的

![图 34](/posts/basic-topology-note-2/fig_34.png)

为“同伦给出**自然变换**（natural transformation）”，即**基本群的同伦不变性定理**：

空间 $X$；群胚 $\pi_{\le1}X$。

映射；函子。

同伦；自然变换。

$g\circ f\simeq \mathrm{id}_X$：

![图 35](/posts/basic-topology-note-2/fig_35.png)

则 $\beta_w\circ\big((g\circ f)_*\big)=\mathrm{id}\ \Rightarrow\ (g\circ f)_*=\beta_w^{-1}$ 为同构，即

$$
(g\circ f)_*=g_*\circ f_*\ \text{为同构}.
$$

**事实.** 设 $\alpha,\beta$ 是群同态。若 $\beta\circ\alpha=$ 同构 $\gamma$，则 $\beta$ 满，$\alpha$ 单。 于是

$$
\begin{aligned} g_*&:\pi_1(Y,f(x_0))\longrightarrow\pi_1(X,g\circ f(x_0)) &&\text{满},\\ f_*&:\pi_1(X,x_0)\longrightarrow\pi_1(Y,f(x_0)) &&\text{单}. \end{aligned}
$$

再看 $(X,x_0)\xrightarrow{\ f\ }(Y,f(x_0))\xrightarrow{\ g\ }\cdots$：

![图 36](/posts/basic-topology-note-2/fig_36.png)

$f\circ g\simeq\mathrm{id}_Y$，用定理 $\bigstar$：

![图 37](/posts/basic-topology-note-2/fig_37.png)

同理 $f_*\circ g_*=$ 同构 $\Rightarrow$ $f_*$ 满，$g_*$ 单。以上的

$$
\begin{aligned} f_*&:\pi_1(X,gf(x_0))\longrightarrow\pi_1(Y,fgf(x_0)) &&\text{满},\\ g_*&:\pi_1(Y,f(x_0))\longrightarrow\pi_1(X,gf(x_0)) &&\text{单}. \end{aligned}
$$

结合 $\Rightarrow$ $g_*$ 同构。Q.E.D. $\square$

---

DDL太多了，身边发生了很多事，对未来迷茫，好菜啊

---

## 1　基本群

*20201201*

$\pi_1(X,x_0)=\{x_0\text{ 处闭路}\}/\text{定端同伦}$ 是拓扑不变量，实际上是同伦等价不变量。

同伦等价 $\iff$ $\exists\, g:Y\to X$ s.t. $g\circ f\simeq\mathrm{id}_X$，$f\circ g\simeq\mathrm{id}_Y$； 则诱导同构 $f_*:\pi_1(X,x_0)\to\pi_1(Y,f(x_0))$。

**Q. 具体例子？**

**例 11**　 $X\subset\mathbb{R}^n$ 为凸子集，$X$ 中任两条道路间有直线同伦 $\Downarrow$

$$
\pi_1(X,x_0)=\{[e_{x_0}]\}=\{e\}\quad\text{平凡群}.
$$

**例 12**　 $S^1=\{z\in\mathbb{C}\mid |z|=1\}$，基点 $x_0=1\in\mathbb{C}$。

> **【Thm】**
>
> $\pi_1(S^1,x_0)\cong\mathbb{Z}$。$\mathbb{Z}$ 表示整数加法群：群运算 $=$ 加法，单位 $=0$，$a$ 的逆 $=-a$。

“圈数”完全描述闭路的定端同伦类。  
<strong>Q：</strong>如何定义闭路的定端同伦类的圈数？

<strong>方法一：</strong>每次经过 $x_0$，记定向赋予“$\pm1$”，再把所有赋值相加。 这需要“速度”概念 $\to$ 用到求导 $\to$ （微分拓扑）。

![图 38](/posts/basic-topology-note-2/fig_38.png)

<strong>方法二：</strong>将跑道“展开”：

![图 39](/posts/basic-topology-note-2/fig_39.png)

$\mathbb{R}$ 重现 $S^1$ 每点附近的局部信息，可在 $\mathbb{R}$ 上重现 $S^1$ 中闭路 $\alpha$ 的行进方式， 得到 $\mathbb{R}$ 上的一条路 $\tilde\alpha$，定义 $\alpha$ 的圈数为

$$
q(\alpha)=\tilde\alpha(1)-\tilde\alpha(0)\qquad\text{（代数拓扑观点）}.
$$

**两个跑道的关系：**$p:\mathbb{R}\to S^1$，$p(x)=e^{2\pi i x}$。

> **【Def（复迭映射）】**
>
> 称 $p:E\to B$ 为一个**复迭映射**（covering map），if $p$ 为满射，且 $\forall\, b\in B$，$\exists$ 其在 $b$ 中的开邻域 $U_b$ s.t. $p^{-1}(U_b)$ 是一族互不相交的开集 $\{V_{b,\lambda}\}_{\lambda\in\Lambda}$ 的并，即
> 
> $$p^{-1}(U_b)=\bigsqcup_{\lambda\in\Lambda}V_{b,\lambda},$$
>
> 且 $\forall\,\lambda\in\Lambda$，$p|_{V_{b,\lambda}}:V_{b,\lambda}\to U_b$ 为同胚。
>

示意图（$E$：全空间，$B$：底空间）：

![图 40](/posts/basic-topology-note-2/fig_40.png)

称每个 $p^{-1}(b)$ 为 $b$ 上的一根**纤维**（fiber），记为 $F_b$。

**例 13**　 $p:\mathbb{R}^1\to S^1$，$p(x)=e^{2\pi ix}$ 为复迭映射（无穷复迭）。

**例 14**　 $p^n:S^1\to S^1$，$p^n(z)=z^n$（$n\in\mathbb{Z}\setminus\{0\}$）为复迭映射（$|n|$ 层复迭）。

**例 15**　 $\mathbb{C}-\{0\}\xrightarrow{\ p(z)=z^n\ }\mathbb{C}-\{0\}$，$n\in\mathbb{Z}_+$：$n$ 层复迭。

> **【命题（复迭的重数）】**
>
> 设 $p:E\to B$ 是复迭映射，设底空间连通；设对某个 $b_0\in B$ 有 $|F_{b_0}|<+\infty$， 则 $\forall\,b\in B$ 有 $|F_b|=|F_{b_0}|$（等势）。称 $|F_{b_0}|$ 为此复迭的**重数 / 叶数**（number of sheets）。

*证明.* 令 $A=\{b\in B\mid \#F_b=\#F_{b_0}\}$（约定 $\#Y=|Y|$）。 显然 $b_0\in A$；来证 $A=B$，只要证 $A$ 既开又闭即可（结合 $B$ 连通 $\Rightarrow A=B$，完成证明）。

1.  $A$ 开：仅需证每点 $b\in A$ 为 $A$ 的内点。为此，由定义 $\exists\,b$ 的开邻域 $V$，s.t. $p^{-1}(V)=\bigsqcup_\alpha U_\alpha$，且 $p:U_\alpha\cong V$。则 $\forall\,b'\in V$，由于 $p:U_\alpha\cong V$，

$$
\#F_{b'}=\#F_b=\#F_{b_0}\qquad(\text{因为 } b\in A).
$$

则 $\exists\, b\in$ 开 $V\subset A$，故 $A$ 开（因为 $b$ 的任意性）。

2.  $A$ 闭：仅需证 $A^c$ 开，类似证明即可：$\#F_{b'}=\#F_b\neq\#F_{b_0}$（因为 $b\in A^c$）。

再结合 $B$ 连通，非空 $A$ 既开又闭 $\Rightarrow A=B$：$\forall\,x,y\in B$，$\#F_x=\#F_y$。 $\square$

由此可讨论有限复迭、底空间连通时的重数 / 叶数。以后谈论复迭映射时，假设底空间连通。

来讨论“在 $E$ 中重现 $B$ 中道路”（映射的提升）。

> **【Def（映射的提升）】**
>
> 称连续映射 $\tilde f:X\to E$ 为 $f:X\to B$ 的**提升**（lift），if $p\circ\tilde f=f$。
> 

![图 41](/posts/basic-topology-note-2/fig_41.png)

示意：

![图 42](/posts/basic-topology-note-2/fig_42.png)

**例 16** （复变函数的多值函数）　 $\sqrt{(z-a)(z-b)}$： $f(z)=(z-a)(z-b)$ 定义好。

![图 43](/posts/basic-topology-note-2/fig_43.png)

由于 $z=0$ 处 $\sqrt{z}$ 单值，不妨考虑 $\mathbb{C}-\{a,b\}\xrightarrow{f}\mathbb{C}-\{0\}$。 $g^2=f\iff p\circ g=f$，即找 $f(z)$ 在 $p(w)=w^2$ 的一个提升。

------------------------------------------------------------------------

“判断 $f$ 是否有提升 $\tilde f$”很重要！ “复迭映射”定义 $\longleftrightarrow$ 提升问题在局部范围有解。

因为：设 $e\in p^{-1}(f(x))$，取 $b=f(x)$ 的一个基本邻域 $V$，$p^{-1}(V)=\bigsqcup_\alpha U_\alpha$。 注意到 $p:U_\alpha\xrightarrow{\ \cong\ }V$，记为 $p|_{U_\alpha}:U_\alpha\to V$ 为同胚，则在局部有提升

$$
\tilde f=(p|_{U_\alpha})^{-1}\circ f.
$$

![图 44](/posts/basic-topology-note-2/fig_44.png)

但发现：提升的障碍来自“大范围”的，来自基本群的结构。

> **【命题（道路总可提升）】**
>
> if $p:E\to B$ 为复迭映射，if $\alpha:[0,1]\to B$ 是道路，则 $\forall\,e\in F_{\alpha(0)}$，存在 $\alpha$ 的唯一提升 $\tilde\alpha:I\to E$ s.t. $\tilde\alpha(0)=e$。  
> 固定起点后，底空间中的道路总有唯一的提升。 显然，不证。

![图 45](/posts/basic-topology-note-2/fig_45.png)

------------------------------------------------------------------------

**同伦的提升.** $H:X\times I\to B$ 是底空间 $B$ 中的一个同伦。 （若同伦的一侧有提升，则整个同伦有提升。）

![图 46](/posts/basic-topology-note-2/fig_46.png)

> **【Thm（同伦提升定理）】**
>
> if 同伦的一侧有提升，then 整个同伦有提升。  
> 具体地说：$H:X\times I\to B$ 是同伦，设其一侧 $f=H(\cdot,0)$（同伦起点）已有一个提升 $\tilde f:X\to E$， 则 $H:X\times I\to B$ 有一个提升
> 
> $$\tilde H:X\times I\to E\quad\text{s.t.}\quad \tilde H(\cdot,0)=\tilde f$$
>
> （其中 $X$ 道路连通、局部道路连通）。
>

![图 47](/posts/basic-topology-note-2/fig_47.png)

看每个踪（trace）$H(x_0,t)=t_{x_0}(t)$： 则每个 $\tilde H(x_0,t)$ 的起点都规定了从 $B$ 到 $E$ 的提升

$$
H(x_0,0)\xrightarrow{\ \text{唯一对应}\ }\tilde H(x_0,0);
$$

利用“道路都有提升”的命题，则

$$
H(x_0,t)\xrightarrow{\ \text{唯一对应}\ }\tilde H(x_0,t).
$$

则各 $\{\tilde H(x_0,t)\}_{x_0\in X}$ 的拼接，唯一确定 $H$ 的提升 $\tilde H$。

具体地写下来： 道路 $\alpha_x=H(x,\cdot)$（trace，“$\cdot$”为同伦时刻）有唯一的以 $\tilde f(x)$ 为起点的提升 $\tilde\alpha_x:I\to E$， 起点 $\tilde\alpha_x(0)=\tilde f(x)$。对所有的 $x\in X$，定义

$$
\tilde H:X\times I\to E,\qquad \tilde H(x,t)=\tilde\alpha_x(t)\qquad\text{（构造出 }\tilde H\text{）}.
$$

显然（满足的条件）

$$
\tilde H(x,0)=\tilde\alpha_x(0)=\tilde f(x),\qquad p\circ\tilde H(x,t)=p(\tilde\alpha_x(t))=\alpha_x(t)=H(x,t).
$$

相对困难的是：小心证明 $\tilde H$ 连续。

**Summary.**

1.  道路总有提升；若确定好提升的起点，则可唯一确定。

2.  若同伦 $H:f\to g$ 的一侧 $H(x,0)=f(x)$ 有提升 $\tilde f(x)$，由 ① 可得相应的 $H$ 有提升 $\tilde H$。

> **【Thm】**
>
> $\pi_1(S^1,x_0)\cong\mathbb{Z}$（整数加法群）。

*证明.* 定义圈数

$$
q:\pi_1(S^1,x_0)\longrightarrow\mathbb{Z},\qquad q([\alpha])=\tilde\alpha(1)-\tilde\alpha(0),
$$

$\tilde\alpha$ 是 $\alpha$ 的一个提升，此处所指的复迭为 $p:\mathbb{R}\to S^1$，$p(x)=e^{2\pi i x}$。

① **验证 $q$ 是定义良好的，不依赖 $\alpha$、$\tilde\alpha$ 的选取。**

(1.1) 不依赖于提升。来证：if $\tilde\alpha,\hat\alpha$ 均为 $\alpha$ 的提升。注意 $\hat\alpha-\hat\alpha(0)+\tilde\alpha(0)$（其中 $\hat\alpha(0),\tilde\alpha(0)\in\mathbb{Z}$）也是 $\alpha$ 的提升，记为 $\gamma$ （因为仅变化一个整数，在 $p(x)=e^{2\pi ix}$ 的复迭下不变）。 且 $\gamma(0)=\tilde\alpha(0)$，起点一样。由道路提升唯一性 $(\gamma=\tilde\alpha)$，则 $\gamma(1)=\tilde\alpha(1)$，即

$$
\hat\alpha(1)-\hat\alpha(0)+\tilde\alpha(0)=\tilde\alpha(1)\ \Longrightarrow\ \hat\alpha(1)-\hat\alpha(0)=\tilde\alpha(1)-\tilde\alpha(0).
$$

圈数 $q$ 定义不依赖提升的选取。

(1.2) $q([\alpha])$ 不依赖于 $\alpha$ 的选取（“道路类”也有提升）。 设 $[\alpha]=[\beta]$，来证用 $\alpha$ 或 $\beta$ 定义 $q$，结果一样。为 $\alpha$ 选一个提升 $\tilde\alpha$。由 $\alpha\underset{\text{path}}{\simeq}\beta$，then $\exists$ 定端同伦 $H:\alpha\simeq\beta$。 用同伦提升定理，则 $H$ 可提升为 $\tilde H$，进而 $\tilde\beta=\tilde H(\cdot,1)$ 是 $\beta$ 的提升 （一侧 $H(\cdot,0)=\alpha$ 已定义好提升 $\tilde\alpha$，则 $\tilde H$ 唯一）。

![图 48](/posts/basic-topology-note-2/fig_48.png)

由于 $H$ 是定端同伦 $\Rightarrow$ $H$ 左右侧均为常值道路 $\Rightarrow$ $\tilde\beta(0)=\tilde\alpha(0)$，$\tilde\beta(1)=\tilde\alpha(1)$ （常值道路的提升是常值道路）。这样

$$
q([\alpha])=\tilde\alpha(1)-\tilde\alpha(0)=\tilde\beta(1)-\tilde\beta(0).
$$

由此 $q([\alpha])$ 不依赖于 $\alpha$ 的选取。

② **$q:\pi_1(S^1,x_0)\to\mathbb{Z}$ 是群同态**，即

$$
q([\alpha]*[\beta])\overset{?}{=}q([\alpha])+q([\beta]).
$$

$\alpha$ 有提升 $\tilde\alpha$，$\beta$ 有提升 $\tilde\beta$；$\alpha*\beta$、$[\alpha]*[\beta]$ 好拼接，但 $\tilde\alpha,\tilde\beta$ 不好拼接。

![图 49](/posts/basic-topology-note-2/fig_49.png)

令

$$
\tilde\gamma=\tilde\alpha*\big(\tilde\beta-\tilde\beta(0)+\tilde\alpha(1)\big),
$$

其中 $\tilde\beta-\tilde\beta(0)+\tilde\alpha(1)$ 也是 $\beta$ 的提升（平移一个整数，在 $p(x)=e^{2\pi ix}$ 复迭下不变）  则 $p\circ\tilde\gamma=\alpha*\beta$ $\Rightarrow$

$$
\begin{aligned} q([\alpha*\beta])=q([\alpha]*[\beta])&=\tilde\gamma(1)-\tilde\gamma(0)\qquad\text{（不依赖提升选取）}\\ &=\big(\tilde\beta-\tilde\beta(0)+\tilde\alpha(1)\big)(1)-\big(\tilde\beta-\tilde\beta(0)+\tilde\alpha(1)\big)(0)\\ &=q([\alpha])+q([\beta]). \end{aligned}
$$

（保持单位元变换。）

③ **$q$ 单？** if $q([\alpha])=0$，则 $[\alpha]=e\in\pi_1(S^1,x_0)$：

$$
0=q([\alpha])=\tilde\alpha(1)-\tilde\alpha(0)\ \Rightarrow\ \tilde\alpha\ \text{起、终点重合}\quad(\tilde\alpha\ \text{为}\ \alpha\ \text{提升}).
$$

$\mathbb{R}$ 凸集 $\Rightarrow$ $\tilde\alpha$ 与 $c_{\tilde\alpha(0)}$ 直线同伦 $\tilde H$，此同伦定端（且 $\tilde\alpha(0)=\tilde\alpha(0)=\tilde\alpha(1)$）

$$
\Rightarrow\ p\circ\tilde H\ \text{是}\ S^1\ \text{中同伦，给出}\ p\circ\tilde\alpha\underset{\text{定端}}{\simeq}p\circ c_{\tilde\alpha(0)} \ \Rightarrow\ \alpha\underset{\text{path}}{\simeq}\text{常值道路}\ \Rightarrow\ [\alpha]=e\in\pi_1(S^1,x_0).
$$

④ **$q$ 满？**（“像集”中取一点）$\forall\,n\in\mathbb{Z}$，$\alpha_n(t)=e^{2\pi i n t}$，提升 $\tilde\alpha_n(t)=nt$，

$$
q([\alpha_n])=\tilde\alpha_n(1)-\tilde\alpha_n(0)=n .
$$

$n$ 正，逆时针；$n$ 负，顺时针。 $\square$

**代数基本定理.** $n$（$n\ge1$）次复系数多项式一定有根。

------------------------------------------------------------------------

## 1.　$\pi_1(S^1,1)\cong\mathbb{Z}$

*20201208*

$\pi_1(S^1,1)\cong\mathbb{Z}$ 整数加法群；复迭映射 $p:\mathbb{R}\to S^1\subset\mathbb{C}$，$p(x)=e^{2\pi ix}$。

此同构来自圈数

$$
q:\pi_1(S^1,1)\xrightarrow{\ \cong\ }\mathbb{Z},\qquad [\alpha]\mapsto\tilde\alpha(1)-\tilde\alpha(0).
$$

道路类代表：$\alpha_n(t)=e^{2\pi i n t}$。

![图 50](/posts/basic-topology-note-2/fig_50.png)

**例 17**　 (1920) Brouwer 不动点 Thm。

> **【Brouwer 不动点定理】**
>
> $n$ 维球体 $D^n=\{(x_1,\dots,x_n)\mid \sum x_i^2\le1\}$ 到自身的映射 $f:D^n\to D^n$ 必有不动点。

*证明.* 反证法。if $f(x)\neq x$，$\forall\,x\in D^n$。

类似地，为描述 $f(x)$ 与 $x$ 的差异，定义 $g:D^n\to\partial D^n=S^{n-1}$， $g(x)$ 定义为射线 $\overrightarrow{f(x)\,x}$ 与 $\partial D^n$ 的唯一交点。由于 $f(x)$ 连续，then $g(x)$ 连续 （可写出 $g$ 的解析表达式），利用

$$
\begin{cases} g(x)-f(x)=\lambda\,(x-f(x)),\\ |g(x)|^2=1 .\end{cases}
$$

Review（一维情形）：$f:[0,1]\to[0,1]$ 连续，$\exists\,f(x)=x$ 的方式：$g(x)\equiv f(x)-x$，即 $f(x)$ 与 $x$ 的差异。

![图 51](/posts/basic-topology-note-2/fig_51.png)

**Summary.** 由假设 $f:D^n\to D^n$ 无不动点 $\Rightarrow$ 则 $\forall\,x\in\partial D^n$ 有 $g(x)=x$， 因为 $x$ 在 $\partial D^n$ 上时，射线 $\overrightarrow{f(x)\,x}$ 与 $\partial D^n$ 交点必为 $x$。 $\square$

> **【Def（收缩映射）】**
>
> $A\subset X$，称 $r:X\to A$ 为一个**收缩映射**（retract），若 $r|_A:A\to A=\mathrm{id}_A$。

现在来证：$D^n$ 到 $\partial D^n$ 不存在收缩映射（从而完成 Brouwer Thm 的证明）。

反证法：if $\exists$ retract $r:D^n\to\partial D^n$，

![图 52](/posts/basic-topology-note-2/fig_52.png)

- $n=2$ 时：$\pi_1(S^{n-1},1)\cong\mathbb{Z}$，$\pi_1(D^n,1)\cong\{e\}$，不可能！

- $n>2$ 时：$\pi_1(S^{n-1},1)\cong\{e\}$，失效。

**一般 $n$**：用第 $(n-1)$ 个下同调群 $H_{n-1}(\cdot)$，

![图 53](/posts/basic-topology-note-2/fig_53.png)

高维 Brouwer 用更高级函子证明。

------------------------------------------------------------------------

> **【代数基本定理】**
>
> 非零次复系数一元多项式 $p(z)=a_0+a_1z+\dots+a_nz^n$ 一定存在复根 $z\in\mathbb{C}$。（不妨设首一：$z^n+a_{n-1}z^{n-1}+\dots+a_0$。）

*证明.* 反证法。若 $p(z)\neq0$，$\forall\, z\in\mathbb{C}$。

$$
\hat p:\ \mathbb{C}\xrightarrow{\ p\ }\mathbb{C}\setminus\{0\}\xrightarrow[\ r(w)=w/|w|\ ]{\ \text{retract } r\ }S^1,\qquad \mathbb{C}\setminus\{0\}\cong\text{圆柱面}.
$$

![图 54](/posts/basic-topology-note-2/fig_54.png)

则 $\hat p:\mathbb{C}\to S^1$，$\hat p|_{C_R}$ 把 $C_R$ 映到 $S^1$。还可看成

![图 55](/posts/basic-topology-note-2/fig_55.png)

$(\hat p|_{C_R})_*$ 是零同态。

有同伦 $H:C_R\times[0,1]\to S^1$，

$$
H(z,t)=\frac{z^n+t\,(a_{n-1}z^{n-1}+\cdots)}{\big|z^n+t\,(a_{n-1}z^{n-1}+\cdots)\big|}.
$$

为了证分母不为零（在 $C_R$ 上 $|z|=R$）：

$$
\begin{aligned} \frac{\text{分母}}{R^n}&=\frac{|z^n|}{R^n}\,\Big|1+t\Big(\frac{a_{n-1}}{z}+\frac{a_{n-2}}{z^2}+\cdots\Big)\Big| =\Big|1+t\Big(\frac{a_{n-1}}{z}+\frac{a_{n-2}}{z^2}+\cdots\Big)\Big|\\ &\ge 1-t\Big(\frac{|a_{n-1}|}{R}+\cdots\Big)\qquad\text{（三角不等式）}\\ &\ge 1-\Big(\frac{|a_{n-1}|}{R}+\cdots\Big). \end{aligned}
$$

$\exists\,R$ 足够大 s.t. $1-\big(\frac{|a_{n-1}|}{R}+\cdots\big)>0$，则保证分母不为 $0$，$H$ is well defined。

$$
H(\cdot,0)\ \text{映射：}\ H(z,0)=\frac{z^n}{|z^n|}\equiv q(z),\qquad H(z,1)=\hat p(z).
$$

则 $H:q\simeq\hat p$，由同伦不变性定理：

![图 56](/posts/basic-topology-note-2/fig_56.png)

$\square$

$\pi_1$ 最重要的计算方法：Van Kampen。

## 2　群论语言简析

> **【Def（子群）】**
>
> $G$ 为一个群，若 $H\subset G$ 满足 $e_G\in H$，且 $H$ 中元素对 $G$ 中乘法 & 取逆封闭，则称 $H$ 为**子群**（subgroup），记为 $H< G$。

> **【Def（陪集）】**
>
> if $H< G$，利用 $H$ 给出 $G$ 上的一个等价关系 $\overset{H}{\sim}$：
> 
> $$g_1\overset{H}{\sim}g_2\iff\exists\,h\in H\ \text{s.t.}\ g_2=hg_1 .$$
>

这确实是一个等价关系： ① 自反 $g\overset{H}{\sim}g$，因为 $e\in H$，$g=eg$； ② 对称 $g_1\overset{H}{\sim}g_2$，则 $g_1=hg_2$，则 $g_2=h^{-1}g_1$； ③ 传递 $g_1\overset{H}{\sim}g_2,\ g_2\overset{H}{\sim}g_3\Rightarrow g_1\overset{H}{\sim}g_3$。

现在考虑模去 $\overset{H}{\sim}$：

$$
[g]=\{hg\mid\forall\,h\in H\}\equiv Hg,
$$

称为 $g$ 所代表的 $H$ 的**右陪集**（right coset）。所有这样等价类的集合 $\Rightarrow\{[g]\}=G/\overset{H}{\sim}=H\backslash G$。

类似地，可定义**左陪集**（left coset）：$[g]_L=\{gh\mid h\in H\}=gH$，称为 $g$ 给出的 $H$ 的左陪集。 所有这样等价类的集合 $\Rightarrow\{[g]_L\}=G/\overset{L}{\sim}=G/H$。

> **【定义（正规子群）】**
>
> 称 $G$ 的子群 $H$ 为 $G$ 的**正规子群**（normal subgroup），if $\forall\,h\in H$，$g\in G\Rightarrow g^{-1}hg\in H$ （$H$ 对相似操作是封闭的），记为 $H\lhd G$。或叙述为 $g^{-1}Hg=H$（陪集记号），or $Hg=gH$。

若 $H\lhd G$，则 $H$ 左右陪集一样：$\forall\,g$ 有 $gH=Hg$。因为 $g^{-1}Hg=H$，左乘 $g$ 得 $Hg=gH$。

若 $H\lhd G$，则 $G/H=H\backslash G$ 上自然有群结构，具体定义为（以右陪集为例）：定义陪集乘积

$$
(Hg_1)\cdot(Hg_2)\overset{?}{=}H(g_1g_2).
$$

来证：若 $Hg_1=Hg_1'$，$Hg_2=Hg_2'$，有 $(Hg_1')\cdot(Hg_2')=H(g_1'g_2')$ 与上面一致。<u>需 $H$ 正规</u>：

$$
g_1'=h_1g_1\ (\exists\,h_1\in H),\quad g_2'=h_2g_2\ (\exists\,h_2\in H)\ \Rightarrow\ g_1'g_2'=h_1g_1h_2g_2 .
$$

由 $g_1H=Hg_1$ 得 $g_1h_2\in Hg_1\Rightarrow\exists\,h$ 使 $g_1h_2=hg_1$，则

$$
g_1'g_2'=h_1(g_1h_2)g_2=h_1(hg_1)g_2\ \Rightarrow\ Hg_1'g_2'=Hg_1g_2 .
$$

可在陪集上定义群结构。

> **【Summary（商群）】**
>
> 对于 $H\lhd G$，在 $H\backslash G=G/H$ 上有一个乘法（还可定义逆 $(Hg)^{-1}=H(g^{-1})$，单位 $He=H$）。 即 $H\backslash G$ 是一个群，称之为 $G$ 模掉正规子群 $H$ 所得的**商群**（quotient group）（记为 $G/H$）。

商群 $G/H$：“杀掉 $H$ 中每个元素”，强行令 $H$ 元素等同为单位 $e$：

$$
hg=eg=g .
$$

连带一起，把 $hg$ 等同为 $g$，把 $gh$ 等同为 $g$。

![图 57](/posts/basic-topology-note-2/fig_57.png)

进一步，设 $S\subset G$ 是子集，要模去 $S$ 中元素。 定义

$$
\langle S\rangle=S\ \text{生成的子群}=G\ \text{包含}\ S\ \text{的最小子群} =\{s_1^{\pm1}s_2^{\pm1}\cdots s_t^{\pm1}\mid t\ge0,\ s_i\in S\},
$$

要包含所有元素及其逆，及单位元（$t=0$）：$S\subset\langle S\rangle$，$S^{-1}\subset\langle S\rangle$。

$$
[S]=S\ \text{生成的正规子群}=G\ \text{的包含}\ S\ \text{的最小正规子群}
$$

$$
=\Big\{(g_1^{-1}s_1^{\pm}g_1)(g_2^{-1}s_2^{\pm}g_2)\cdots(g_t^{-1}s_t^{\pm}g_t)\ \Big|\ t\ge0,\ g_1,\dots,g_t\in G,\ s_1,\dots,s_t\in S\Big\},
$$

$S\subset[S]$，$S^{-1}\subset[S]$，$g^{-1}[S]g=[S]\Rightarrow g^{-1}s^{\pm}g\in[S]$。

对子集 $S\subset G$：模掉 $S$ $\Rightarrow$ 模掉所有 $g^{-1}s^{\pm}g$（$\forall\,g\in G$，$\forall\,s\in S$）$\Rightarrow$ 模掉 $[S]$。 因此“模掉 $S$”的叙述为 $G/[S]$。

$\pi_1(X_1\vee X_2)=\,?$“带连”的基本群。

形如由 $\pi_1(X_1)$ 与 $\pi_1(X_2)$ 中元素交替排列而成的（有限字符串）

$$
[\alpha_1][\alpha_2]\cdots[\alpha_k],
$$

相邻两个 $[\alpha_i]$ 代表 $X_1,X_2$ 的基本群元素（$[\alpha_1]\in\pi_1(X_1)$，$[\alpha_2]\in\pi_1(X_2)$）。 （如果 $[\alpha_i],[\alpha_{i+1}]\in\pi_1(X_1)$，则可乘积其为一个元素。）

拓扑中 $X_1$ 与 $X_2$ 在 $x_0$ 点粘合：

![图 58](/posts/basic-topology-note-2/fig_58.png)

“一点并”，记为 $X_1\vee X_2$，“带联”。  
可到 $X_1$“走走”，再到 $X_2$“走走”。

群论中：

> **【Def（群的自由积 free product）】**
>
> 设 $G_1,G_2$ 为两个群，定义一个新的群 $G_1*G_2$ 如下：
>
> - **单词**（word）：由 $G_1\cup G_2$ 元素从左至右依次排列而成的有限长度字符串，形如 $s_1s_2s_3s_4\cdots s_k$，$s_i\in G_1\cup G_2$。（尚未引入约化，$s_i,s_{i+1}$ 可属于同一个 $G_j$。）
>
> - **约化字**（reduced word）：① 若 $\exists\,s_i,s_{i+1}$ 同属一个 $G_j$，将 $s_i,s_{i+1}$ 相乘（$G_j$ 乘法）， $s_1s_2\cdots s_is_{i+1}\cdots s_n$ 约化为 $s_1s_2\cdots s_*\cdots s_n$； ② 若 $\exists\,s_i\in G_j$ 为单位元，则删去。称无法再进一步约化的 word 为“约化字”。
>
> 定义 $G_1*G_2=\{\text{所有约化字}\}$。

如何证 $G_1*G_2$ 上有群结构？$w_1,w_2\in G_1*G_2$，定义 $w_1\circ w_2=w_1w_2$ 排在一起，并使用约化规则变为约化字。

**Thm**（上述乘法结合）（并不容易）。#

再来找“幺元”，即空的约化字。再来找“逆”：$w=s_1s_2\cdots s_n$，$w^{-1}=s_n^{-1}\cdots s_2^{-1}s_1^{-1}$。

------------------------------------------------------------------------

**例 18**　 称 $\mathbb{Z}$（整数加法群）$\mathbb{Z}=\{0,\pm1,\pm2,\cdots\}$，群乘法为加法。 而 $\mathbb{Z}$ 又同构于 $\{a^0,a^{\pm1},a^{\pm2},\cdots\}$，群乘法为乘法。 称 $\mathbb{Z}$ 为无限循环群，来写自由积时，$\mathbb{Z}$ 用后一种写法：

$$
\mathbb{Z}*\mathbb{Z}=\{a_1^x\mid x\in\mathbb{Z}\}*\{a_2^y\mid y\in\mathbb{Z}\} =\{\text{形如 } a_1^{x_1}a_2^{y_1}a_1^{x_2}a_2^{y_2}\cdots a_1^{x_t}a_2^{y_t}\ \text{的约化字}\},
$$

记为 $F_2$，$F\to$“free”。

推广到

$$
F_n=\mathbb{Z}*\cdots*\mathbb{Z}=\{a_1^{\square}\}*\{a_2^{\square}\}*\{a_3^{\square}\}*\cdots*\{a_n^{\square}\} =\{\text{由 } a_1,\dots,a_n \text{ 的幂构成的约化字}\}=\langle a_1a_2\cdots a_n\rangle,
$$

称为由 $a_1,\dots,a_n$ 生成的**自由群**（free group）。

还想在 $F_n$ 中<u>模掉</u>有限多个约化字

$$
r_1=a_{i_1}^{x_{i_1}}a_{i_2}^{x_{i_2}}\cdots a_{i_t}^{x_{i_t}},\quad r_2=a_{j_1}^{x_{j_1}}\cdots,\quad r_3=\cdots
$$

> **【有限表出群】**
>
> 得到商群
> 
> $$F_n\big/[\{r_1,\dots,r_q\}]\ \overset{\text{记为}}{=}\ \langle a_1,\dots,a_n\mid r_1,r_2,\dots,r_q\rangle ,$$
>
> $a_1,\dots,a_n$ 为生成元，$r_1,\dots,r_q$ 为模掉的关系，称为**有限表出群**（finitely presented group）。
>

“读作”$\langle a_1,\dots,a_n\mid r_1,\dots,r_q\rangle=F_n$ 强行让 $r_i=$ 单位 $=$ 有生成元 $a_1,\dots,a_n$，再要求它们满足由 $r_i$ 所给出的关系 / 方程。

**例 19**　 $\langle a\mid a^2\rangle=\{a^0,a^1\}=\mathbb{Z}/2\mathbb{Z}$。

**例 20**　 $\langle a,b\mid aba^{-1}b^{-1}\rangle=\langle a,b\ \text{为生成元}\mid\text{加一个约束 } aba^{-1}b^{-1}=e\iff ab=ba\rangle=\mathbb{Z}\times\mathbb{Z}$ （笛卡尔积）。

------------------------------------------------------------------------

## 1　Van Kampen Thm

*20201215*

<strong>Q：</strong>若 $X$ 由一些基本材料粘合而成，求 $\pi_1(X)=\,?$

具体地说：$U_1,U_2$ 为两开集，且 $U_1\cup U_2=X$，且基点 $x_0\in U_1\cap U_2$， 且 $U_1\cap U_2$ 道路连通（与 $x_0$ 选取无关）。

来用 $\pi_1(U_1)$、$\pi_1(U_2)$ 来表示 $\pi_1(U_1\cup U_2)$。记 $U_1\cap U_2=V$。

![图 59](/posts/basic-topology-note-2/fig_59.png)

粗略地看：$U_1\xrightarrow{\text{包含 } i_1}X\xleftarrow{\text{包含 } i_2}U_2$，且 $i_1|_{U_1\cap U_2}=i_2|_{U_1\cap U_2}$； 把 $U_1$ 中 $V$ 与 $U_2$ 中 $V$ 等同。

![图 60](/posts/basic-topology-note-2/fig_60.png)

猜：$\pi_1(X,x_0)=$ 把 $\pi_1(U_1,x_0)$ 与 $\pi_1(U_2,x_0)$ 合并， 而不区分 $\pi_1(U_1,x_0)$ 中的 $\pi_1(V)$ 与 $\pi_1(U_2,x_0)$ 中的 $\pi_1(V)$。 在 Group 范畴中，$G_1*G_2$ 即群的“合并”。

> **【Thm（Van Kampen）】**
>
> $X=U_1\cup U_2$，其中 $U_i$ 是 $X$ 的开集（$\forall\,i$），$U_1\cap U_2$ path connected，则
> 
> $$\pi_1(X,x_0)=\pi_1(U_1,x_0)*\pi_1(U_2,x_0)\Big/\ \forall\,[\alpha]\in\pi_1(V,x_0)\ \text{有}\ (j_1)_*[\alpha]=(j_2)_*[\alpha].$$
>

![图 61](/posts/basic-topology-note-2/fig_61.png)

“合法”写法：

$$
\pi_1(X,x_0)=\pi_1(U_1,x_0)*\pi_1(U_2,x_0)\Big/\big((j_1)_*[\alpha]\big)^{-1}\big((j_2)_*[\alpha]\big),
$$

故

$$
\pi_1(X,x_0)=\pi_1(U_1,x_0)*\pi_1(U_2,x_0)\Big/\Big[\Big\{\big((j_1)_*[\alpha]\big)^{-1}(j_2)_*[\alpha]\ \Big|\ \forall\,[\alpha]\in\pi_1(U_1\cap U_2,x_0)\Big\}\Big],
$$

其中 $[\,\cdot\,]$ 为生成的正规子群。

------------------------------------------------------------------------

证明并不直接。

**Grothendieck’s proof.** 考察态射

$$
\mathrm{Hom}_{\text{Group}}\big(\pi_1(X,x_0),G\big)=\{X\ \text{上的}\ G\text{-covering}\}.
$$

对

$$
\mathrm{Hom}_{\text{Group}}\Big(\pi_1(U_1)*\pi_1(U_2)\Big/\big((j_1)_*[\alpha]\big)^{-1}(j_2)_*[\alpha],\ G\Big),
$$

在<u>群范畴</u>中取一个 $\phi_1:\pi_1(U_1)\to G$，$\phi_2:\pi_1(U_2)\to G$，且 $\phi_1\big((j_1)_*[\alpha]\big)=\phi_2\big((j_2)_*[\alpha]\big)$，$\forall\,[\alpha]\in\pi_1(U_1\cap U_2)$：

$$
\begin{aligned} &\mathrm{Hom}_{\text{Group}}\Big(\pi_1(U_1)*\pi_1(U_2)\Big/\big((j_1)_*[\alpha]\big)^{-1}(j_2)_*[\alpha],\ G\Big)\\ &\cong\Big\{\mathrm{Hom}_{\text{Group}}\big(\pi_1(U_1),G\big)\times\mathrm{Hom}_{\text{Group}}\big(\pi_1(U_2),G\big)\ \Big|\\ &\qquad\qquad\phi_1\big((j_1)_*[\alpha]\big)=\phi_2\big((j_2)_*[\alpha]\big),\ \forall\,[\alpha]\in\pi_1(U_1\cap U_2)\Big\}\\ &=\{U_1\ \text{上的一个}\ G\text{-covering}\ Y_1,\ U_2\ \text{上的一个}\ G\text{-covering}\ Y_2\mid \text{两个}\ G\text{-covering 在}\ V\ \text{上一样}\}. \end{aligned}
$$

------------------------------------------------------------------------

**例 21**　 $\pi_1(U_1)=\langle a_1,\dots,a_s\mid\text{关系 }\alpha_1,\dots,\alpha_t\rangle$（$a_i$：生成元；$\alpha_i$：模去的关系， $\alpha_i$ 为由 $a_1,\dots,a_s$ 构成的字），

$$
\pi_1(U_2)=\langle b_1,\dots,b_p\mid\text{关系 }\beta_1,\dots,\beta_q\rangle,\qquad \pi_1(U_1\cap U_2)=\langle c_1,\dots,c_k\mid\text{关系 }\gamma_1,\dots,\gamma_l\rangle,
$$

$$
\begin{aligned} \Rightarrow\ &\pi_1(U_1)*\pi_1(U_2)\Big/\Big[\Big\{\big((j_1)_*[w]\big)^{-1}(j_2)_*[w]\ \Big|\ \forall\,[w]\in\pi_1(U_1\cap U_2)\Big\}\Big]\\ &\cong\Big\langle a_1,\dots,a_s,b_1,\dots,b_p\ \Big|\ \alpha_1,\dots,\alpha_t,\ \beta_1,\dots,\beta_q,\ (j_1)_*c_1=(j_2)_*c_1,\ \dots\Big\rangle . \end{aligned}
$$

模去 $\forall\,w\in\pi_1(V)$，让 $(j_1)_*w=(j_2)_*w$。每个 $w=c_{i_1}c_{i_2}\cdots c_{i_l}$ 告诉我们模去

$$
(j_1)_*(c_{i_1})\,(j_1)_*(c_{i_2})\cdots(j_1)_*(c_{i_l})=(j_2)_*(c_{i_1})\,(j_2)_*(c_{i_2})\cdots(j_2)_*(c_{i_l}).
$$

复杂字对应的要模去的关系，被包含在了生成元对应的要模去的关系之中。

<strong>结论：</strong>仅需要模去 $\pi_1(V)$ 生成元所告诉我们的关系。

------------------------------------------------------------------------

**特例.**

> **【定义（单连通）】**
>
> 称空间 $Y$ **单连通**（simply connected），if $Y$ 道路连通，且 $\forall\,y_0\in Y$ 有 $\pi_1(Y,y_0)\cong\{e\}$ 平凡群。

**特例 1.** 若 $U_1\cap U_2$ <u>单连通</u>，则由 Van Kampen

$$
\pi_1(X)\cong\pi_1(U_1)*\pi_1(U_2)\Big/\Big[\Big\{\big((j_1)_*(e)\big)^{-1}\big((j_2)_*(e)\big)\Big\}\Big]=\pi_1(U_1)*\pi_1(U_2).
$$

**特例 2.** 若 $U_2$ <u>单连通</u>，则 $\pi_1(U_2)=\{e\}$：

$$
\begin{aligned} \pi_1(X)&=\pi_1(U_1)*\{e\}\Big/\ \forall\,[\alpha]\in\pi_1(U_1\cap U_2),\ (j_1)_*[\alpha]=(j_2)_*[\alpha]=e\\ &=\pi_1(U_1)\Big/\ (j_1)_*[\alpha],\ \forall\,[\alpha]\in\pi_1(U_1\cap U_2)\qquad\text{（模去来自交集部分的基本群）}, \end{aligned}
$$

$$
\pi_1(X)\cong\pi_1(U_1)\Big/\ (j_1)_*:\pi_1(U_1\cap U_2)\to\pi_1(U_1)\ \text{的像集}.
$$

**例 22**　 $S^n$（$n\ge2$）有 $\pi_1(S^n)\cong\{e\}$，$\forall\,n\ge2$。

令 $U_1=S^n-\{\text{北极点 }N\}$，$U_2=S^n-\{\text{南极点 }S\}$（均为开集），则 $S^n=U_1\cup U_2$。

用 Van Kampen，先证 $U_1\cap U_2$ <u>道路连通</u>：

$$
U_1\cap U_2\cong S^{n-1}\times(-1,1).
$$

$n\ge2$ 得 $S^{n-1}$ 道路连通，$(-1,1)$ 道路连通，则 $U_1\cap U_2$ 道路连通，可用 Van Kampen。

![图 62](/posts/basic-topology-note-2/fig_62.png)

而 $U_1\cong U_2\cong E^n$，基本群平凡，则

$$
\pi_1(S^n)=\pi_1(U_1)*\pi_1(U_2)\cong\{e\},
$$

故 $\pi_1(S^n)$ 为平凡群，$\forall\,n\ge2$。

> **【Summary】**
> 
> $$\pi_1(S^k)=\begin{cases}\text{平凡}, & k\neq1,\\ \mathbb Z, & k=1.\end{cases}$$
>

**例 23** $S^1\vee S^1$　 $X=S^1\vee S^1$。取

![图 63](/posts/basic-topology-note-2/fig_63.png)

则 $U_1,U_2$ 开，且 $U_1\cap U_2$ path connected。则用 van Kampen，发现 $\pi_1(U_1\cap U_2)$ 平凡（可缩空间）。 而 $U_1\simeq S^1$，$U_2\simeq S^1$，则

$$
\pi_1(S^1\vee S^1)=\pi_1(S^1)*\pi_1(S^1)\cong\mathbb Z*\mathbb Z.
$$

$$
\begin{gathered} \pi_1(U_1)=\{[a]^0,[a]^{\pm1},[a]^{\pm2},\cdots\},\quad [a]=[\text{绕左边一圈}];\\ \pi_1(U_2)=\{[b]^0,[b]^{\pm1},[b]^{\pm2},\cdots\},\quad [b]=[\text{绕右边一圈}]. \end{gathered}
$$

则

$$
\pi_1(\infty)=\{\text{由 }[a]^{\square}[b]^{\square}\text{ 交替构成的 word}\}=\langle a,b\rangle=F_2(a,b).
$$

## 2　形变收缩

**Review.**

- **收缩**（retraction）：$\Longleftrightarrow\ r\circ i=\mathrm{id}_A$；

- **形变收缩**（deformation retraction）：$\Longleftrightarrow\ r\circ i=\mathrm{id}_A,\quad i\circ r\simeq\mathrm{id}_X$。

或等价地说：存在同伦 $H:X\times I\to X$，

$$
\begin{aligned} H(x,0)&=x, &&\forall x\in X,\\ H(x,1)&=i(r(x))=r(x), &&\forall x\in X,\\ H(a,1)&=r(a)=a, &&\forall a\in A\subset X. \end{aligned}
$$

$x$ 沿 $H(x,\cdot)$ 从 $x$ 走向 $r(x)$。

![图 64](/posts/basic-topology-note-2/fig_64.png)

> **【形变收缩是同伦等价】**
>
> 显然形变收缩是同伦等价：
> 
> $$r\text{ 是形变收缩}\ \Rightarrow\ r\circ i=\mathrm{id}_A\simeq\mathrm{id}_A,\quad i\circ r\simeq\mathrm{id}_X \ \Rightarrow\ r,i\text{ 互为同伦逆}\ \Rightarrow\ r\text{ 与 }i\text{ 都是同伦等价}.$$
>
> 故 $r$ 诱导的 $r_*:\pi_1(X)\to\pi_1(A)$ 与 $i_*:\pi_1(A)\to\pi_1(X)$ 是群同构。
>

**Review.**

![图 65](/posts/basic-topology-note-2/fig_65.png)

$\forall y\in U_1-A$，$y$ 用单位时间沿箭头走到 $x_0$。

再看上面的图（$x_1,x_2$ 沿 $H(x_i,\cdot)$ 走进 $A$）：若 $A$ 中元素完全不动，则称为**强形变收缩**（strong deformation retraction）。

**例 24** $\mathbb R^n\setminus\{0\}$　 （Review：曾关心 $\mathbb C\setminus\{0\}\to S^1$，$z\mapsto z/|z|$，此为形变收缩。） 推广：$\mathbb R^n\setminus\{0\}\to S^{n-1}$ 有一个形变收缩 $\boldsymbol x\mapsto \boldsymbol x/\|\boldsymbol x\|$。则 $\mathbb R^n\setminus\{0\}\simeq S^{n-1}$，

$$
\pi_1(\mathbb R^n\setminus\{\text{点 }x_0\})\cong\pi_1(S^{n-1})\cong \begin{cases}\text{平凡群}, & n=3,\\ \mathbb Z, & n=2,\\ \text{平凡群}, & n=1.\end{cases}
$$

来考虑

$$
\mathbb R^n\setminus\{k\text{ 个点 }x_1,\dots,x_k\}\simeq\underbrace{S^{n-1}\vee S^{n-1}\vee\cdots\vee S^{n-1}}_{k\text{ 个楔合}}.
$$

![图 66](/posts/basic-topology-note-2/fig_66.png)

**例 25** $\mathbb R^2$ 挖两点　 $\pi_1(\mathbb R^2\setminus\{\text{两点 }x_0,x_1\})\cong\pi_1(S^1\vee S^1)=\langle a,b\rangle$，$a$：绕 $x_0$ 一周，$b$：绕 $x_1$ 一周。

![图 67](/posts/basic-topology-note-2/fig_67.png)

**例 26** $\pi_1(\mathbb R^3\setminus\text{标准 }S^1)$　

![图 68](/posts/basic-topology-note-2/fig_68.png)

![图 69](/posts/basic-topology-note-2/fig_69.png)

因此

$$
\pi_1(\mathbb R^3\setminus S^1)\cong\pi_1(S^2\vee S^1)\cong\pi_1(S^2)*\pi_1(S^1)/e\cong\mathbb Z.
$$

**例 27** 曲面　

> **【Def（二维流形 / 曲面）】**
>
> 称 Hausdorff 空间 $X$ 为一个**二维流形**（2-manifold），if $\forall x\in X$，存在 $x$ 的一个开邻域 $U$ s.t. $U\cong\mathbb R^2$ 或 $\mathbb R^2_+$。 称二维流形为**曲面**（surface）。

$$
\begin{aligned} X\setminus\partial X&=\{X\text{ 的内点}\}=\{x\in X\mid x\text{ 在 }X\text{ 中存在开邻域}\cong\mathbb R^2\},\\ \partial X&=X\setminus\{X\text{ 的内点}\}=X\text{ 的边界}. \end{aligned}
$$

$X=S^2$：$\partial S^2=\varnothing$，因为各点开邻域 $\cong\mathbb R^2$。$\partial D=S^1$。

关心无边的、紧致的二维流形 $=$ **闭曲面**（closed surface）。

> **【Def（连通和）】**
>
> $X,Y\in\{\text{闭曲面}\}$，**连通和**（connected sum） $X\#Y$ $\overset{\text{def}}{=}$ 先把 $X,Y$ 各挖去开圆盘 $D$，再将边界 $\partial D\cong S^1$ 用同胚粘合。

![图 70](/posts/basic-topology-note-2/fig_70.png)

![图 71](/posts/basic-topology-note-2/fig_71.png)

> **【Def（$\Sigma_g$）】**
> 
> $$\Sigma_g\overset{\text{def}}{=}\underbrace{T^2\#T^2\#\cdots\#T^2}_{g\text{ 个}}$$
>
> 亏格为 $g$ 的可定向曲面（**亏格**（genus））。
>

![图 72](/posts/basic-topology-note-2/fig_72.png)

**Q：基本群？** 关心 $\Sigma_2$ 的基本群。

**①** $\pi_1(T^2\setminus D)=\pi_1(\text{挖去一个圆盘的环面})$。

![图 73](/posts/basic-topology-note-2/fig_73.png)

则 $T^2\setminus\text{开圆盘}\cong$ 五边形的粘合。

用**多边形粘合**（polygon gluing）来表示。为记录方向：绕边界逆时针转，与转向同向的边记 $x$，反向记 $x^{-1}$。

![图 74](/posts/basic-topology-note-2/fig_74.png)

**②**

![图 75](/posts/basic-topology-note-2/fig_75.png)

则 $\Sigma_2$ 来自八边形 $a_1b_1a_1^{-1}b_1^{-1}a_2b_2a_2^{-1}b_2^{-1}$。

> **【推广】**
> 
> $$\Sigma_g=(a_1b_1a_1^{-1}b_1^{-1})\cdots(a_gb_ga_g^{-1}b_g^{-1}).$$
>

**$\mathbb RP^2$.**

$$
\mathbb RP^2=\{\mathbb R^3\text{ 中所有过 }O\text{ 的直线的集合}\}\cong S^2/\text{模去对径点}.
$$

![图 76](/posts/basic-topology-note-2/fig_76.png)

$$
\begin{aligned} \mathbb RP^2&\cong\text{北半球}/\text{赤道对径点（粘合）}\\ &\cong D^2/\text{边界对径点}\\ &\cong\text{两边形的粘合}, \end{aligned}
$$

![图 77](/posts/basic-topology-note-2/fig_77.png)

$$
\text{记录为 }aa.
$$

> **【Def（$\mathbb RP^2$ 的反复连通和）】**
> 
> $$mP^2\overset{\text{def}}{=}\mathbb RP^2\#\cdots\#\mathbb RP^2 .$$
>
> 亏格为 $m$ 的不可定向曲面。
>

现在考察 $\mathbb RP^2\setminus\text{开 }D^2$：

![图 78](/posts/basic-topology-note-2/fig_78.png)

![图 79](/posts/basic-topology-note-2/fig_79.png)

则

> **【闭曲面的多边形表示】**
> 
> $$\begin{aligned} mP^2&\ \text{记为}\ a_1a_1a_2a_2\cdots a_ma_m &&\text{不可定向},\\ \Sigma_g&\ \text{记为}\ (a_1b_1a_1^{-1}b_1^{-1})\cdots(a_gb_ga_g^{-1}b_g^{-1}) &&\text{可定向}. \end{aligned}$$
>

---

## Part.2　van Kampen 定理、闭曲面基本群

拓扑结课了。

期末考半天复习一门，要挂了，坏耶👎！

2020-12-22

## 1　闭曲面分类

**Torus.**

![图 80](/posts/basic-topology-note-2/fig_80.png)

若绕边界逆时针走，标号为 $x$ 的边若为逆时针方向，记为 $x$，否则记为 $x^{-1}$。 记录 $aba^{-1}b^{-1}$：环面的多边形表示。

挖洞的圆环：

![图 81](/posts/basic-topology-note-2/fig_81.png)

> **【连通和 $gT^2$】**
> 
> $$\underbrace{T^2\#T^2\#\cdots\#T^2}_{g\text{ 个}}=gT^2\ \text{或}\ \Sigma_g,$$
>
> 亏格为 $g$ 的可定向曲面。
>

![图 82](/posts/basic-topology-note-2/fig_82.png)

$$
\underbrace{a_1^{-1}b_1^{-1}a_1b_1}_{\text{形如 }a_1b_1a_1^{-1}b_1^{-1}}\ \underbrace{b_2a_2b_2^{-1}a_2^{-1}}_{\text{形如 }a_2b_2a_2^{-1}b_2^{-1}}
$$

则

$$
gT^2=(a_1b_1a_1^{-1}b_1^{-1})\cdots(a_gb_ga_g^{-1}b_g^{-1}),
$$

总能写成这种等效形式；亏格为 $g$ 的可定向曲面。

**不可定向：**

$$
\mathbb RP^2=\mathbb R^3\text{ 中过 }O\text{ 的所有直线}=S^2/\text{对径点}=D^2/\partial D^2\text{ 对径} =
$$

![图 83](/posts/basic-topology-note-2/fig_83.png)

$$
=aa .
$$

$\mathbb RP^2$ 挖一个洞： $\mathbb RP^2\setminus\mathring D^2=$

![图 84](/posts/basic-topology-note-2/fig_84.png)

。

$$
\underbrace{\mathbb RP^2\#\cdots\#\mathbb RP^2}_{m\text{ 个}}=mP^2,\qquad\text{亏格为 }m\text{ 的不可定向曲面}.
$$

> **【Thm（闭曲面分类定理）】**
>
> 所有**闭曲面**（closed surface）（紧致无边的二维流形）都同胚于如下曲面中的一个：
>
> - 可定向：$gT^2$（约定 $S^2\cong 0T^2$）；
>
> - 不可定向：$mP^2$（$m\ge1$），$\mathbb RP^2\cong 1P^2$。

其证明并不容易：

1.  构造同胚：任何 $S$ 同胚于 $gT^2$ 或 $mP^2$ 之一（Morse 理论）。参考：Milnor, *Morse Theory*；Donaldson, *Riemann Surfaces*。

2.  上述两类曲面任两个不同胚：可通过算基本群 $\pi_1$ 或同调群。

**来计算 $\pi_1$.** 以 $X=gT^2$ 为例（e.g. $g=2$），使用 van Kampen 定理。

![图 85](/posts/basic-topology-note-2/fig_85.png)

![图 86](/posts/basic-topology-note-2/fig_86.png)

$U_2$ 单连通 $\to\pi_1(U_2)=\{e\}$ 平凡群。使用 van Kampen Thm：

$$
\pi_1(X)\cong\pi_1(U_1)*\underbrace{\pi_1(U_2)}_{\text{平凡群}}\Big/\big((i_1)_*:\pi_1(V)\to\pi_1(U_1)\text{ 的像}\big) =\pi_1(U_1)\big/\mathrm{Im}\big(\pi_1(V)\to\pi_1(U_1)\big).
$$

![图 87](/posts/basic-topology-note-2/fig_87.png)

$Y=$ 八边形边界粘合后的空间

![图 88](/posts/basic-topology-note-2/fig_88.png)

$$
=S^1\vee S^1\vee S^1\vee S^1 .
$$

$r$ 诱导 $\pi_1$ 间的同构 $r_*:\pi_1(U_1)\to\pi_1(Y)$：

![图 89](/posts/basic-topology-note-2/fig_89.png)

因此

$$
\pi_1(U_1)/\mathrm{Im}(i_1)_*\cong\pi_1(Y)\big/\mathrm{Im}\big(\pi_1(V)\to\pi_1(U_1)\to\pi_1(Y)\big).
$$

$$
\pi_1(Y)\cong\underset{\text{绕 }a_1}{\mathbb Z}*\underset{\text{绕 }b_1}{\mathbb Z}*\underset{\text{绕 }a_2}{\mathbb Z}*\underset{\text{绕 }b_2}{\mathbb Z}=\langle a_1,b_1,a_2,b_2\rangle, \qquad a_1:\ \text{绕 }a_1\text{ 一圈}.
$$

回忆，$V=$ 圆环 $\cong S^1\times(0,1)$，则

$$
\pi_1(V)\cong\pi_1(S^1)=\mathbb Z=\langle c\rangle,\qquad [c]=\text{绕 }V\text{ 的中心圆周一圈}.
$$

$$
\begin{array}{ccccc} \pi_1(V) & \xrightarrow{\ (i_1)_*\ } & \pi_1(U_1) & \xrightarrow{\ r_*\ } & \pi_1(Y)\\[2pt] [c] & \longmapsto & [c] & \longmapsto & [r\circ c] \end{array}
$$

$$
[r\circ c]=\text{绕八边形边界一圈}=a_1*b_1*a_1^{-1}*b_1^{-1}a_2b_2a_2^{-1}b_2^{-1}.
$$

> **【闭曲面的基本群】**
>
> 综合以上，
> 
> $$\pi_1(X)\cong\langle a_1,b_1,a_2,b_2\mid a_1b_1a_1^{-1}b_1^{-1}a_2b_2a_2^{-1}b_2^{-1}\rangle\quad(\text{模去这一类字}).$$
> 
> $$\pi_1(gT^2)=\langle a_1,a_2,\dots,a_g,b_1,\dots,b_g\mid a_1b_1a_1^{-1}b_1^{-1}\cdots a_gb_ga_g^{-1}b_g^{-1}\rangle .$$
>
> 类似
> 
> $$\pi_1(mP^2)=\langle a_1,a_2,\dots,a_m\mid a_1a_1a_2a_2\cdots a_ma_m\rangle .$$
>

**例 28** $T^2$

$$
\pi_1(T^2)=\langle \underbrace{a_1,b_1}_{\text{由 }a_1,b_1\text{ 生成的字}}\mid \underbrace{a_1b_1a_1^{-1}b_1^{-1}}_{\text{把这个作为单位元约去}}\rangle =\langle a_1,b_1\mid \underbrace{a_1b_1=b_1a_1}_{\text{可换}}\rangle .
$$

总是可以交换 $a_1,b_1$，则由 $a_1,b_1$ 构成的交替的字 $a_1^{m_1}b_1^{m_2}a_1^{m_3}b_1^{m_4}\cdots\square^{\square}\square^{\square}$，可交换后总可变为

$$
a_1^{m_1}a_1^{m_3}\cdots\ b_1^{m_2}b_1^{m_4}\cdots=a_1^{s}b_1^{t},
$$

只与在 $a_1,b_1$ 总共走几圈有关。 则

$$
\pi_1(T^2)\cong\mathbb Z\times\mathbb Z\quad(\text{平面整数格点构成的加法群}).
$$

**群的直积.**

$$
G_1\times G_2=\{(g_1,g_2)\mid g_1\in G_1,\ g_2\in G_2\}\ \leftarrow\text{元素};
$$

群乘法各分量单独相乘：$(g_1,g_2)\circ(h_1,h_2)=(g_1\circ h_1,\ g_2\circ h_2)$。

> **【命题】**
> 
> $$\pi_1(X\times Y)\cong\pi_1(X)\times\pi_1(Y).$$
>

*证明.* $X\times Y$ 中道路完全由其分量确定，则 $\alpha:I\to X$、$\beta:I\to Y$ 分别是 $X$ 与 $Y$ 中的道路；同伦也是各分量空间中各有一个同伦。 $\square$

$$
\pi_1(\mathbb RP^2)=\langle a\mid a^2\rangle=\{a^0,a^1\},\qquad a^0=e,\quad a^0\cdot a^1=a^1\cdot a^0=a^1,\quad a^1\cdot a^1=e .
$$

$$
\cdots a^{-2}\,a^{-1}\,a^0\,a^1\,a^2\cdots\big/\text{模去 }a^2, \qquad \pi_1(\mathbb RP^2)=\mathbb Z/2\mathbb Z=\{[\text{奇数}],[\text{偶数}]\}.
$$

> **【Thm（Borsuk–Ulam）】**
>
> 设 $f:S^2\to\mathbb R^2$ 连续，则 $\exists\,\vec x\in S^2$ s.t. $f(-\vec x)=f(\vec x)$。 即存在一对对径点处 $f$ 值相同（$(x,y)$ 取值完全一致）。

*证明.* 反证法：设 $\forall\vec x\in S^2$，$f(\vec x)\neq f(-\vec x)$。定义

$$
g(\vec x)=\frac{f(\vec x)-f(-\vec x)}{\|f(\vec x)-f(-\vec x)\|},
$$

有非零假设，合法。得到 $g:S^2\to S^1$ 的奇函数，$g(-\vec x)=-g(\vec x)$。化归为另一版本的 Borsuk–Ulam Thm：

> **【Borsuk–Ulam（另一版本）】**
>
> 不存在从 $S^2$ 到 $S^1$ 的连续奇函数。

*Proof.* 反证法：若 $g:S^2\to S^1$ 为奇函数，则 $g(x_0)$ 与 $g(-x_0)$ 必为对径点。

![图 90](/posts/basic-topology-note-2/fig_90.png)

则 $g\circ\alpha$ 绕 $S^1$ 走 $\mathbb Z+\tfrac12$ 圈，$g\circ\beta$ 绕 $S^1$ 走 $\mathbb Z+\tfrac12$ 圈，且

$$
g(\beta(t))=g(-\alpha(t))=-g(\alpha(t)),
$$

则 $g\circ\alpha$ 与 $g\circ\beta$ 走的圈数相同，则 $(g\circ\alpha)*(g\circ\beta)$ 绕 $S^1$ 走 $2\mathbb Z+1$ 圈。而 $\alpha*\beta\simeq e_{x_0}$，矛盾。

但 $D^2=$ 北半球：

![图 91](/posts/basic-topology-note-2/fig_91.png)

$\square$

## 2　复变函数

$$
g(z)\overset{?}{=}\sqrt{(z-a_1)(z-a_2)\cdots(z-a_{2n})},\qquad f(z)=(z-a_1)(z-a_2)\cdots(z-a_{2n}),
$$

$g(z)\overset{?}{=}\sqrt{f(z)}$，即 $g^2(z)=f(z)$。

发现 $\sqrt0=0$ 单值 $\Rightarrow$ 考虑 $\mathbb C\setminus f^{-1}(\{0\})$：

![图 92](/posts/basic-topology-note-2/fig_92.png)

因此问：$f$ 是否有**提升**（lift）？

> **【映射提升定理】**
>
> 设 $p:E\to B$ 是一个**覆叠映射**（covering map），$f:X\to B$ 连续，$x_0\in X$。令 $b_0=f(x_0)$，$e_0\in p^{-1}(b_0)$（即 $p(e_0)=b_0$）。 设 $X$ 道路连通且局部道路连通。则：$\exists$ 连续 $\tilde f$ 使 $p\circ\tilde f=f$ 且 $\tilde f(x_0)=e_0$，即下图交换，
> 

![图 93](/posts/basic-topology-note-2/fig_93.png)

>
> $\Longleftrightarrow\ f_*(\pi_1(X,x_0))\subseteq p_*(\pi_1(E,e_0))$。

*证明.* “$\Rightarrow$”：设 $\exists\tilde f$，则

![图 94](/posts/basic-topology-note-2/fig_94.png)

有基本群层面的交换图表，即 $f_*=p_*\circ\tilde f_*\ \Rightarrow\ \mathrm{Im}\,f_*\subseteq\mathrm{Im}\,p_*$。

“$\Leftarrow$”：设 $f_*(\pi_1(X,x_0))\subseteq p_*(\pi_1(E,e_0))$，来构造 $\tilde f$，$\forall x\in X$： 取从 $x_0$ 到 $x$ 的 path $\alpha$ $\Rightarrow$ $f(\alpha)$ 是 $B$ 中道路，

![图 95](/posts/basic-topology-note-2/fig_95.png)

可唯一提升为以 $e_0$ 为起点的道路 $\widetilde{f(\alpha)}$，即 $p\circ\tilde f=f$。

**Q：这样的构造是否良定？** 若选另一 path $\beta$，$\widetilde{f(\alpha)}$ 与 $\widetilde{f(\beta)}$ 终点是否良好？

![图 96](/posts/basic-topology-note-2/fig_96.png)

我们来考察 $[\alpha\beta^{-1}]\in\pi_1(X,x_0)$：

$$
[f(\alpha)*f(\beta^{-1})]=f_*[\alpha\beta^{-1}]\in\mathrm{Im}\,f_*\subseteq\mathrm{Im}\,p_*,
$$

则 $\exists\,[\tilde\delta]\in\pi_1(E,e_0)$ s.t. $p_*[\tilde\delta]=[f(\alpha)f(\beta^{-1})]$， 即存在 $p\circ\tilde\delta\overset{\text{定端}}{\simeq}f(\alpha)*f(\beta^{-1})$，亦即 $\exists$ 一个同伦：

![图 97](/posts/basic-topology-note-2/fig_97.png)

注意到 $H$ 的一端 $p\circ\tilde\delta$ 已有提升 $\tilde\delta$， 整个同伦可提升为 $E$ 中的同伦 $\tilde H$。$\tilde H$ 另一端是 $f(\alpha)f(\beta^{-1})$ 的提升：前半段为 $\widetilde{f(\alpha)}$，后半段为 $\widetilde{f(\beta^{-1})}$。则

$$
\widetilde{f(\alpha)}\ \text{终}=\widetilde{f(\beta^{-1})}\ \text{起}=\widetilde{f(\beta)}\ \text{终}.
$$

最后再证 $\tilde f$ 连续。# $\square$

> **【Summary】**
>
> $f$ 有提升 $\Longleftrightarrow\ \mathrm{Im}\,f_*\subseteq\mathrm{Im}\,p_*$。

**用于我们的问题（复变函数）.**

![图 98](/posts/basic-topology-note-2/fig_98.png)

$$
\pi_1(X)=\pi_1(\text{平面挖去 }2n\text{ 个洞}) =\pi_1\Big(
$$

![图 99](/posts/basic-topology-note-2/fig_99.png)

$$
\Big) =\pi_1(\underbrace{S^1\vee S^1\vee\cdots\vee S^1}_{2n\text{ 个圆周的楔连}}),
$$

$$
\pi_1(X)=\langle[\alpha_1],\dots,[\alpha_{2n}]\rangle .
$$

是否有提升？问 $\mathrm{Im}\,f_*$。

> **【引理】**
>
> 设 $C\subset\mathbb C$ 为简单闭曲线，$f(z)$ 为多项式，在 $C$ 上处处非零，且在 $C$ 内部 $f$ 共有 $k$ 个根（计重数），则 $C\xrightarrow{f}\mathbb C\setminus\{0\}$ 诱导
> 
> $$f_*:\underset{\mathbb Z}{\pi_1(C)}\longrightarrow\underset{\mathbb Z}{\pi_1(\mathbb C\setminus\{0\})}$$
>
> 等于乘以 $k$ 的同态，即 $f_*(1)=k$。
>

回到我们的例子，$f_*([\alpha_i])=1$，

$$
\mathrm{Im}\,f_*=\mathbb Z,\qquad\text{而}\quad\mathrm{Im}\,p_*=2\mathbb Z,
$$

则 $\mathrm{Im}\,f_*\not\subseteq\mathrm{Im}\,p_*$，则无法定义提升，即无法定义 $\sqrt{f(z)}$。

**割线的引入.**

![图 100](/posts/basic-topology-note-2/fig_100.png)

引入 $n$ 条**割线**（branch cut）：

$$
Y=\mathbb C\setminus\{\underbrace{l_1,l_2,\dots,l_n}_{\text{去掉 }n\text{ 条割线}}\}.
$$

![图 101](/posts/basic-topology-note-2/fig_101.png)

问题变为：

![图 102](/posts/basic-topology-note-2/fig_102.png)

用这个方法，

$$
Y\simeq\underbrace{S^1\vee S^1\vee\cdots\vee S^1}_{n\text{ 个}},\qquad \pi_1(Y)=\langle[\beta_1],\dots,[\beta_n]\rangle,\qquad f_*:\pi_1(Y)\to\pi_1(\mathbb C\setminus\{0\})\ \text{的像}:
$$

$$
\text{（Lemma）}\quad f_*[\beta_i]=\beta_i\text{ 内 }f\text{ 根数}=2 \ \Longrightarrow\ \mathrm{Im}\,f_*=2\mathbb Z=\mathrm{Im}\,p_*,
$$

可以有提升。

还未证引理，来证。

*证明.* 设 $C$ 内 $f$ 有 $k$ 个根 $z_1,\dots,z_k$，外部根 $w_1,\dots,w_l$，

$$
\Rightarrow\ f(z)=\underbrace{(z-z_1)\cdots(z-z_k)}_{P(z)}\underbrace{(z-w_1)\cdots(z-w_l)}_{Q(z)}=P(z)Q(z).
$$

<u>好处</u>：$P$ 在 $C$ 外无根，$Q$ 在 $C$ 内无根；利用此点同伦 $f$。

**①** $C$ 内部为 $D$（包含边界）。**断言：**$Q:C\to\mathbb C\setminus0$ 同伦于常值。

![图 103](/posts/basic-topology-note-2/fig_103.png)

Jordan 曲线 Thm：$D\cong$ 圆盘。有同伦

$$
C\times[0,1]\to C\times[0,1]/C\times\{1\}\cong D\xrightarrow{\ Q\ }\mathbb C\setminus0,
$$

此同伦一侧为 $Q:C\to\mathbb C\setminus\{0\}$，另一侧为 $Q:C\to\mathbb C\setminus\{0\}$ 常值。

**②** $P:C\to\mathbb C\setminus\{0\}$ 同伦于 $z^k$ 映射。$P$ 在 $C$ 外无根。

![图 104](/posts/basic-topology-note-2/fig_104.png)

同伦 $C\times[0,1]\cong E\xrightarrow{\ P\ }\mathbb C\setminus\{0\}$（$\cong$ 由 Jordan 曲线 Thm）：

- 一侧：$C\xrightarrow{\ P\ }\mathbb C\setminus\{0\}$；

- 另一侧：$C\xrightarrow{\ \cong\ }C_R\xrightarrow{\ P\ }\mathbb C\setminus\{0\}$。

![图 105](/posts/basic-topology-note-2/fig_105.png)

$\square$

---

## Part.3　基本群 & 同伦论 review

遇到问题摆大烂，大作业不会做就开新坑～

$$
\begin{array}{l|l|l|l} & \text{拓扑 Top} & \text{群 Group} & \text{范畴论}\\ \hline \text{基本群} & \text{拓扑空间 } X & \text{基本群 } \pi_1(X,x) & \text{基本群胚 } \Pi_{\le 1}(X)\\[2pt] & \text{连续映射 } f:X\to Y & \text{群同态 } f_*:\pi_1(X,x) & \text{函子 } f_*:\Pi_{\le1}(X)\\ & & \qquad\to\pi_1(Y,f(x)) & \qquad\to\Pi_{\le1}(Y)\\[2pt] & \text{同伦 } H:f\simeq g & g_*=[w(x)]^{-1}\cdot f_*\cdot[w(x)] & \text{从 } f_* \text{ 到 } g_* \text{ 的自然变换}\\ & & w(x)=H(x,\cdot)\ \text{（一点的踪）} & \\[2pt] & \text{同伦等价 } f:X\to Y & \text{基本群同构} & \text{范畴等价}\\ & & f_*:\pi_1(X,x)\to\pi_1(Y,f(x)) & f_*:\Pi_{\le1}X\to\Pi_{\le1}Y \end{array}
$$

> **【Def（同伦）】**
>
> 设 $f,g:X\to Y$ 为连续映射。若 $\exists\,H\in C(X\times I,Y)$ 使得
> 
> $$H(x,0)=f(x),\qquad H(x,1)=g(x)$$
>
> （第二个变量为**同伦时刻**（homotopy time）），则称 $f,g$ 是**同伦的**（homotopic），记为 $H:f\simeq g$ 或 $f\overset{H}{\simeq}g$。
>

- **切片**（slice）：$\{H(\cdot,t)\}_{t\in I}$，各同伦时刻的映射；

- **踪**（trace）：$\{H(x,\cdot)\}_{x\in X}$，各点随同伦时刻的运动。

切片族与踪族都完全确定同伦。

![图 106](/posts/basic-topology-note-2/fig_106.png)

**例 29**　 $f,g\in C(X,\ E^n\text{ 的凸子集})$ 必有**直线伦移**（straight-line homotopy）

$$
H(x,t)=f(x)+\big(g(x)-f(x)\big)t .
$$

![图 107](/posts/basic-topology-note-2/fig_107.png)

**例 30**　 $f,g\in C(X,S^n)$，$\forall x\in X$，$f(x)\neq-g(x)$（每条 trace 不过原点）。 $E^{n+1}$ 中直线伦移中心投射在 $S^n$ 上。

**例 31**　 **对径映射**（antipodal map） $r:S^1\to S^1$，$r(z)=-z$，与恒同映射 $\mathrm{id}_{S^1}$ 同伦：

$$
H(z,t)=e^{i\pi t}\,r(z),\qquad H(z,0)=r(z),\qquad H(z,1)=-r(z)=z .
$$

> **【Thm（同伦与复合）】**
>
> 若 $f\simeq f':X\to Y$，$g\simeq g':Y\to Z$，则 $g\circ f\simeq g'\circ f'$。

*证明.* 设 $F:f\simeq f'$，$G:g\simeq g'$，取 $H(x,t)=G\big(F(x,t),t\big)$，即 $g_t\big(f_t(x)\big)$。 $\square$

> **【Thm】**
>
> “$\simeq$”为一种**等价关系**（equivalence relation）（可以模去）：
> 
> $$\begin{aligned} &\text{反身性：} && H'(x,t)=f(x),\\ &\text{对称性：} && H'(x,t)=H(x,1-t),\\ &\text{传递性：} && H(x,t)=\begin{cases} H_{fg}(x,2t), & 0\le t\le\tfrac12,\\ H_{gh}(x,2t-1), & \tfrac12\le t\le 1.\end{cases} \end{aligned}$$
>

> **【Def（映射类）】**
>
> $f$ 及其所有同伦映射构成 $f$ 的**映射类**（homotopy class） $[f]$。所有映射类的集合
> 
> $$[X,Y]=\mathrm{Hom}(X,Y)/\simeq .$$
>

$[X,Y]$ 总是非空，至少含有一个**常值映射**（constant map）所在的映射类。

由上面复合的定理：映射类可以复合，复合的类 = 类的复合，

$$
[f]\circ[g]=[f\circ g].
$$

**零伦**（null-homotopic）：$f\simeq$ 常值映射。

> **【Thm（原空间与商映射“相容”的同伦 $\xrightarrow{\text{诱导}}$ 商空间的同伦）】**
> 

![图 108](/posts/basic-topology-note-2/fig_108.png)

>
> $p,q$ 均为**商映射**（quotient map）（$U$ 闭 $\Leftrightarrow f^{-1}(U)$ 闭）。若 $\forall\,p(x_1)=p(x_2)$ 有 $q\big(H(x_1,t)\big)=q\big(H(x_2,t)\big)$。

商映射本质是**粘合**。$p$ 相当于一个等价关系，是“打包映射”。

![图 109](/posts/basic-topology-note-2/fig_109.png)

让 $X'\to Z$ 的映射可以从 $X\to Z$ 自然诱导，则 $\forall\,p(x_1)=p(x_2)$ 有 $F(x_1)=F(x_2)$。

![图 110](/posts/basic-topology-note-2/fig_110.png)

$$
p(x_1)=p(x_2)\ \Longrightarrow\ q\big(f(x_1)\big)=q\big(f(x_2)\big),
$$

且对每个切片成立：

$$
p(x_1)=p(x_2)\ \Longrightarrow\ q\big(H(x_1,t)\big)=q\big(H(x_2,t)\big).
$$

可从交换图表中读出？

![图 111](/posts/basic-topology-note-2/fig_111.png)

证明存在（即相容可自然诱导）$\Rightarrow$ 用商映射的知识：

![图 112](/posts/basic-topology-note-2/fig_112.png)

$f$ 与 $q$ 相容：$f$ 连续 $\Leftrightarrow$ $f'$ 连续。 $q\circ H$ 连续，$p\times\mathrm{id}$ 为商映射 $\Leftrightarrow$ $H'$ 连续。

> **【Def（相对同伦）】**
>
> 设 $A\subset X$，$f,g\in\mathrm{Hom}(X,Y)$。若 $H:f\simeq g$ 满足
> 
> $$H(a,t)=f(a)=g(a)\qquad \forall\,a\in A,\ t\in I,$$
>
> 则记为 $H:f\simeq g\ (\mathrm{rel}\ A)$，称为**相对同伦**（homotopy relative to $A$）。即 **$A$ 区域不移动**。
>

相对同伦也有类似同伦的性质，但应注意区域：

![图 113](/posts/basic-topology-note-2/fig_113.png)

![图 114](/posts/basic-topology-note-2/fig_114.png)

**2.** $f:S^1\to X$ 零伦 $\Leftrightarrow$ $\exists\,F:D^2\to X$ s.t. $F|_{S^1}=f$。

- “$\Leftarrow$”：$H(z,t)\overset{\text{def}}{=}F\big(z(1-t)\big)$。

- “$\Rightarrow$”：$\exists\,H(z,t)$ s.t. $H(z,0)=f(z)$，$H(z,1)=x_0$。令

$$
F\big(z(1-t)\big)=H(z,t) .
$$

注意连续性。

![图 115](/posts/basic-topology-note-2/fig_115.png)

**例 32** （《包》4.1.5）　 $f:S^1\to S^1$ 不与 $\mathrm{id}:S^1\to S^1$ 同伦 $\Rightarrow$ $\exists\,x\in S^1$ s.t. $f(x)=x$。

即：若 $\forall\,x\in S^1$，$f(x)\neq x$，证 $f$ 与 $\mathrm{id}$ 同伦。

![图 116](/posts/basic-topology-note-2/fig_116.png)

![图 117](/posts/basic-topology-note-2/fig_117.png)

用：$f,g\in C(X,S^n)$，$f(x)\neq-g(x)$ 必有同伦。取

$$
g=-\mathrm{id}_{S^1}.
$$

若 $\forall\,x$，$f(x)\neq x$，则 $f(x)\neq-g(x)$， 直线伦移 $\longrightarrow$ 球面投影。

两类伦移（有直线伦移）：

- $C(X,\ E^n\text{ 凸子集})$；

- $C(X,S^n)$，$f(x)\neq-g(x)$：道路两端非对径点。

有了映射的伦移，是为更好引入**道路的伦移**。

> **【Def（同伦等价）】**
>
> $X,Y$ 为拓扑空间。若 $\exists\,f:X\to Y$ 和 $g:Y\to X$ 有
> 
> $$f\circ g\simeq\mathrm{id}_Y,\qquad g\circ f\simeq\mathrm{id}_X,$$
>
> 则 $X$ 和 $Y$ **同伦等价**（homotopy equivalent），$f,g$ 互为**同伦逆**（homotopy inverse）。
>

同胚是十分特殊的同伦等价。

$$
\begin{array}{lll} \text{同伦等价} & f\circ g\simeq\mathrm{id}_Y & g\circ f\simeq\mathrm{id}_X\\ \text{形变收缩关系} & i\circ r\simeq\mathrm{id}_X & r\circ i=\mathrm{id}_A \qquad A\subset X,\ \ i:A\hookrightarrow X,\ \ r:X\to A\\ \text{同胚} & f\circ g=\mathrm{id}_Y & g\circ f=\mathrm{id}_X \end{array}
$$

$r:X\to A$：从 $X$ 跑到子集 $A$。

$$
\underset{r|_A=\mathrm{id}_A}{\text{收缩映射 } r}\ \longrightarrow\ \underset{i\circ r\simeq\mathrm{id}_X}{\text{形变收缩 } r}\ \longrightarrow\ \underset{i\circ r\simeq\mathrm{id}_X\ (\mathrm{rel}\ A)}{\text{强形变收缩 } r}
$$

- **收缩映射**（retraction）：从 $X$ 瞬间到 $A$，中途不留信息；$A$ 中点始、末不动。

- **形变收缩**（deformation retraction）：$\simeq$ 意味着有相应伦移 $H$，即有 path；$A$ 中点可以“不断‘偷懒’”。

- **强形变收缩**（strong deformation retraction）：$\mathrm{rel}\ A$，伦移过程中 $A$ 中点完全不动。

![图 118](/posts/basic-topology-note-2/fig_118.png)

给出各点的“路径” $\longrightarrow\{\text{trace}\}_x\longrightarrow H\longrightarrow$ 同伦等价。

![图 119](/posts/basic-topology-note-2/fig_119.png)

$A\simeq X$，因为形变收缩关系

$$
\Uparrow
$$

有 $H$

$$
\Uparrow
$$

给定 trace。

同伦等价是拓扑空间之间的一类等价关系：

1.  $X\simeq X$：$f=\mathrm{id}_X=g$；

2.  

3.  复合同伦。

> **【Def（可缩）】**
>
> 空间可形变收缩至一点，称为**可缩**（contractible）。

**例 33**　 $E^n$ 凸子集 $\xrightarrow{\ \text{形变收缩}\ }\{x_0\}$ 点。

![图 120](/posts/basic-topology-note-2/fig_120.png)

**例 34**　 $T^2\setminus\{pt\}\xrightarrow{\ \text{形变收缩}\ }S^1\vee S^1$（一点并）。

![图 121](/posts/basic-topology-note-2/fig_121.png)

多边形表示可缩为边界。

定义同伦等价是因为：

$$
\underset{\text{拓扑空间同伦等价}}{X\simeq Y}\ \longrightarrow\ \underset{\text{基本群同构}}{\pi_1(X)\cong\pi_1(Y)} .
$$

## 更多形变收缩的例子

**Bing 的房子**（Bing’s house）：

![图 122](/posts/basic-topology-note-2/fig_122.png)

**例 35** （4.2.1）

$$
X\xrightarrow{\ f\ }Y\xrightarrow{\ g\ (h)\ }X\xrightarrow{\ f\ }Y\longrightarrow X, \qquad X\xrightarrow{\ \mathrm{id}_X\ }X,\quad Y\longrightarrow Y
$$

$$
\begin{array}{lll} g\circ f\overset{H}{\simeq}\mathrm{id}_X: & H(x,t), & H(x,0)=(g\circ f)(x)\ \Leftrightarrow\ H(x,1)=\mathrm{id}(x)=x,\\[3pt] h\circ f\overset{H'}{\simeq}\mathrm{id}_X: & H'(x,t), & H'(x,0)=(h\circ f)(x)\ \Leftrightarrow\ H'(x,1)=\mathrm{id}(x)=x,\\[3pt] f\circ h\simeq\mathrm{id}_Y. & & \end{array}
$$

$$
f\circ g\simeq\mathrm{id}_Y\simeq f\circ h .
$$

![图 123](/posts/basic-topology-note-2/fig_123.png)

- “$\Rightarrow$”：

$$
g=\mathrm{id}_X\circ g\simeq(h\circ f)\circ g=h\circ(f\circ g)\simeq h\circ\mathrm{id}_Y=h .
$$

- “$\Leftarrow$”：

$$
h\circ f\simeq g\circ f\simeq\mathrm{id}_X,\qquad f\circ h\simeq f\circ g\simeq\mathrm{id}_Y .
$$

**2.** $S^1\vee S^1$（“8”字形）与“方框 + 对角线”不同胚，但同伦等价：

![图 124](/posts/basic-topology-note-2/fig_124.png)

构造 $E^2\setminus\{pt_1,pt_2\}$，它可分别形变收缩为两者：

![图 125](/posts/basic-topology-note-2/fig_125.png)

**3.**

![图 126](/posts/basic-topology-note-2/fig_126.png)

**例 36** （4.2.4）　 $A$ 为 $X$ 的形变收缩核，$A\subseteq B\subseteq X$，$B$ 为 $X$ 的收缩核。

![图 127](/posts/basic-topology-note-2/fig_127.png)

$$
A\subseteq B\ \text{故}\ r|_A=\mathrm{id}_A,\qquad i\circ r\simeq\mathrm{id}_B .
$$

又：$r=i:A\hookrightarrow B$；$r_A\circ i_B=$

## 4.3　群的常用知识

$$
\begin{aligned} &g\circ f\ \text{单}\ \Rightarrow\ f\ \text{单},\\ &g\circ f\ \text{满}\ \Rightarrow\ g\ \text{满},\\ &g\circ f\ \text{同构}\ \Rightarrow\ g\circ f\ \text{既单又满}\ \Rightarrow\ g\ \text{满},\ f\ \text{单}. \end{aligned}
$$

> **【Def（陪集）】**
>
> 设 $H\leqslant G$（subgroup），
> 
> $$aH=\{au\mid u\in H\},\qquad Ha=\{ua\mid u\in H\}.$$
>
> 若 $\forall\,a\in G$，$aH=Ha$，则 $H$ 为 $G$ 的**正规子群**（normal subgroup）。
>

> **【Thm】**
>
> $H\leqslant G$，则 $aH=bH\ \Leftrightarrow\ a^{-1}b\in H$。

若 $H$ 为正规子群 $\longrightarrow$ 陪集可定义良好的乘法：

$$
\left.\begin{aligned} a_1H&=a_2H\\ b_1H&=b_2H\end{aligned}\right\}\ \longrightarrow\ a_1b_1H=a_2b_2H .
$$

*证明.*

$$
\begin{aligned} a_1H=a_2H\ &\Leftrightarrow\ a_1^{-1}a_2\in H,\\ b_1H=b_2H\ &\Leftrightarrow\ b_1^{-1}b_2\in H,\\ a_1b_1H=a_2b_2H\ &\Leftrightarrow\ (a_1b_1)^{-1}(a_2b_2)\in H . \end{aligned}
$$

而

$$
(a_1b_1)^{-1}(a_2b_2)=b_1^{-1}\,\underline{a_1^{-1}a_2b_2}\ \overset{\exists u}{=\!=}\ \underbrace{b_1^{-1}b_2}_{\in H}\ \underbrace{u}_{\in H}\in H, \qquad a_1^{-1}a_2b_2=b_2u .
$$

$\square$

> **【商群】**
>
> $H$ 为 $G$ 的正规子群，
> 
> $$G/H=\{aH\mid a\in G\}$$
>
> 称为**商群**（quotient group）。
> 
> $$\pi:G\longrightarrow G/H,\qquad a\longmapsto aH$$
>
> 称为**自然同态**（natural homomorphism）。
>

## 基本群的定义

将同伦中的映射改为一类特殊的映射：**道路**。

> **【定端同伦】**
>
> 设道路 $a,b$ 满足 $a(0)=b(0)=x$，$a(1)=b(1)=y$。若 $\exists\,H:I\times I\to X$ 为 $a$ 到 $b$ 的伦移， 则 $a$ 与 $b$ **定端同伦**（path homotopic），记为 $a\underset{p}{\simeq}b$。 与 $a$ 定端同伦的通路集合记为 $[a]$。

![图 128](/posts/basic-topology-note-2/fig_128.png)

**闭通路**（loop）：$a(0)=a(1)=x_0$，$x_0$ 为**基点**（base point）。闭通路的定端同伦类称为**闭通路类**。

以 $x_0$ 为基点的闭通路类构成的集合记为 $\pi_1(X,x_0)$ $\longrightarrow$ 为群定义乘法。

**乘积通路**：

$$
c(t)=\begin{cases} a(2t), & 0\le t\le\tfrac12,\\ b(2t-1), & \tfrac12\le t\le 1,\end{cases}\qquad c=ab .
$$

$\longrightarrow$ 若 $a_1\underset{p}{\simeq}a_2$，$b_1\underset{p}{\simeq}b_2$，则 $a_1b_1\underset{p}{\simeq}a_2b_2$：

$$
[a]*[b]=[a*b] .
$$

$$
H(t,s)=\begin{cases} H_a(2t,s), & 0\le t\le\tfrac12,\\ H_b(2t-1,s), & \tfrac12\le t\le 1,\end{cases} \qquad h_t=f_t\,g_t .
$$

$\pi_1(X,x_0)$ 在这个乘法下有群结构：

① **乘法结合律**：

$$
\big([a]*[b]\big)*[c]=[a]*\big([b]*[c]\big),
$$

即 $(a*b)*c\underset{p}{\simeq}a*(b*c)$。

$$
H(t,s)=\begin{cases} a\!\left(\dfrac{4t}{1+s}\right), & t\le\dfrac{1+s}{4},\\[8pt] b\!\left(4\Big(t-\dfrac{1+s}{4}\Big)\right), & \dfrac{1+s}{4}\le t\le\dfrac{2+s}{4},\\[8pt] c\!\left(\dfrac{4\big(t-\frac{2+s}{4}\big)}{2-s}\right), & \dfrac{2+s}{4}\le t\le 1. \end{cases}
$$

![图 129](/posts/basic-topology-note-2/fig_129.png)

② **存在幺元**：

$$
a\,e_{x_0}\underset{p}{\simeq}a\underset{p}{\simeq}e_{x_0}\,a .
$$

![图 130](/posts/basic-topology-note-2/fig_130.png)

③ **逆元**：

$$
a*a^{-1}\underset{p}{\simeq}a^{-1}*a\underset{p}{\simeq}e_{x_0} .
$$

$$
H(s,t)=h_t(s)=\begin{cases} a(2s), & 0\le s\le\dfrac{1-t}{2},\\[6pt] a(1-t), & \dfrac{1-t}{2}\le s\le\dfrac{1+t}{2},\\[6pt] a(2-2s), & \dfrac{1+t}{2}\le s\le 1. \end{cases}
$$

![图 131](/posts/basic-topology-note-2/fig_131.png)

综上，$\pi_1(X,x_0)$ 在定端通路类乘法下有群结构。

> **【Def（推送同构）】**
>
> 同一道路类内的 $x_0,x_1$：$\pi_1(X,x_0)$ 与 $\pi_1(X,x_1)$ 差一**同构**（元素调换）。 设 $\omega$ 为 $x_0$ 到 $x_1$ 的道路类，它诱导**推送同构**（push-forward isomorphism）
> 
> $$\omega_\#:\pi_1(X,x_0)\longrightarrow\pi_1(X,x_1),\qquad \alpha\longmapsto\omega^{-1}*\alpha*\omega .$$
>

![图 132](/posts/basic-topology-note-2/fig_132.png)

*证明.* ① 保持乘法：$\forall\,\alpha,\beta\in\pi_1(X,x_0)$，

$$
\omega_\#(\alpha)*\omega_\#(\beta)=\omega_\#(\alpha*\beta),
$$

即 $(\omega^{-1}\alpha\omega)(\omega^{-1}\beta\omega)=\omega^{-1}(\alpha\beta)\omega$  $\checkmark$，是同态。

② 可逆：找到逆同态。另一方面

$$
\underbrace{(\omega^{-1})_\#\circ(\omega)_\#}_{=\ \mathrm{id}_{\pi_1(X,x_0)}}:\ \alpha\longmapsto\omega\,(\omega^{-1}\alpha\,\omega)\,\omega^{-1}=\alpha ,
$$

又有 $\omega_\#\circ(\omega^{-1})_\#=\mathrm{id}_{\pi_1(X,x_1)}$。得证。 $\square$

> **【Thm】**
> 
> $$\pi_1(S^1,x_0)\cong\mathbb Z.$$
>

令

$$
a_{q,\theta}:[0,1]\to S^1,\qquad t\longmapsto\big(\cos(2\pi qt+\theta),\ \sin(2\pi qt+\theta)\big),
$$

$q$ 可定义为 $\gamma$ 的**圈数**（winding number）。则

$$
\pi_1\big(S^1,(\cos\theta,\sin\theta)\big)=\{[a_{n,\theta}]\mid n\in\mathbb Z\}=\{[a_{1,\theta}]^n\mid n\in\mathbb Z\}.
$$

尚缺之严格证明。

> **【Def（单连通空间）】**
>
> $\pi_1(X,x_0)\cong$ 平凡群，称 $X$ 为**单连通空间**（simply connected space）。

**例 37** （4.4.3）　 $X$ 有一族**单连通**开子空间 $X_1,X_2,\dots$，$X_i\subseteq X_{i+1}$ 且 $X=\bigcup_{i=0}^{\infty}X_i$，则 $X$ 单连通。

*证明.* $\{X_i\}$ 构成 $X$ 的**开覆盖**。$\forall\,a:I\to X$，$a(I)$ 为闭集、紧致，有有限子覆盖 $\{X_{n_j}\}_{j=1}^{m}$。 $a$ 在 $X_{\max\{n_j\}}$（单连通）内与 $e_{x_0}$ 同伦。Q.E.D. $\square$

**例 38** （4.4.4）　 单连通空间 $X$ 中，$a,b$ 定端同伦 $\Leftrightarrow$ 有相同起点、终点。

$$
a\simeq a(\bar b\,b)\simeq\ \cdots\ b
$$

$$
\bar b\,b\simeq e_{x_0}\ (\text{用于第一步}),\qquad a\,\bar b\simeq e_{x_0}.
$$

**例 39** （4.4.5）

$$
\begin{aligned} (\alpha\beta)_\#&=\beta_\#\circ\alpha_\#: && (\alpha\beta)^{-1}\gamma(\alpha\beta)=\beta^{-1}(\alpha^{-1}\gamma\alpha)\beta,\\ \big([e_{x_0}]\big)_\#&=\mathrm{id}_{\pi_1(X,x_0)}: && \overline{e_{x_0}}\,w\,e_{x_0}\simeq w,\ \ \text{则}\ [e_{x_0}]^{-1}\alpha[e_{x_0}]=\alpha . \end{aligned}
$$

---

## Part.4　van Kampen 定理 review

大作业搞不出来，好难受好难受₍₍ (̨̡ ‾᷄ᗣ‾᷅ )̧̢ ₎₎₍₍ (̨̡ ‾᷄ᗣ‾᷅ )̧̢ ₎₎₍₍ (̨̡ ‾᷄ᗣ‾᷅ )̧̢ ₎₎

拓扑学笔记至此告一段落T∆T，肝大作业去了

若上述连续映射 $f$ 还是**同伦等价**，则 $f_*$ 为**基本群同构**。

> **【Thm（同伦映射诱导的同态）】**
>
> 若 $f,g:X\to Y$ 同伦，$H$ 为从 $f$ 到 $g$ 的伦移。定义道路
> 
> $$\gamma:[0,1]\to Y,\qquad t\mapsto H(x_0,t)\quad(\text{从 } f(x_0) \text{ 到 } g(x_0)),$$
>
> 此道路从伦移的 trace 中得到。它们诱导的基本群同态差一个**推送同构**：
> 
> $$g_*=[\gamma]_\#\circ f_*:\ \pi_1(X,x_0)\to\pi_1(Y,g(x_0)),\qquad f_*:\ \pi_1(X,x_0)\to\pi_1(Y,f(x_0)),$$
>
> $[\gamma]_\#$ 把 $f(x_0)$ 推送到 $g(x_0)$。
>

![图 133](/posts/basic-topology-note-2/fig_133.png)

则伦移 $H$ 诱导从 $f_*$ 到 $g_*$ 的某种“同构”（**自然变换**（natural transformation））。

*证明.* $g_*$ 有诱导定义

$$
g_*:[a]\longmapsto[g\circ a],\qquad g_*([a])=[g\circ a].
$$

而

$$
\big([\gamma]_\#\circ f_*\big)([a])=[\gamma]_\#\big([f\circ a]\big)=[\gamma]^{-1}[f\circ a][\gamma] .
$$

只证

$$
g\circ a\ \underset{p}{\simeq}\ \gamma^{-1}*(f\circ a)*\gamma \qquad(\text{道路同伦})
$$

即可。

![图 134](/posts/basic-topology-note-2/fig_134.png)

令

$$
h_t=\underbrace{\gamma}_{0\sim t}*H(a(s),t)*\underbrace{\gamma^{-1}}_{0\sim t},\qquad a_t=h_t\circ a ,
$$

$\square$

由此我们证明了

$$
f\overset{H}{\simeq}g\ \xrightarrow{\ \pi_1\ }\ f_*\ \text{与}\ g_*\ \text{差一个推送同构}:\qquad g_*=[H(x_0,\cdot)]_\#\circ f_* .
$$

> **【Thm（基本群的同伦不变性）】**
>
> 若 $f:X\to Y$ 同伦等价，则 $f_*$ 为同构。

*证明.*

$$
g\circ f\simeq\mathrm{id}_X \ \Longrightarrow\ g_*\circ f_*\ \text{仅与}\ \mathrm{id}_{\pi_1(X)}\ \text{差一同构} \ \Longrightarrow\ g_*\ \text{满},\ f_*\ \text{单}.
$$

同理 $f_*$ 满、$g_*$ 单 $\Rightarrow$ $f_*$ 为同构。 $\square$

- 若 $X\simeq Y$ 且均**道路连通**，则 $\pi_1(X,x_0)\cong\pi_1(Y,y_0)$。

- 特别的同伦等价 $\to$ 形变收缩：含入映射 $i:A\hookrightarrow X$ 诱导同态 $i_*$ 为同构。

  - e.g. 可缩空间 $\simeq\{x_0\}$ $\Rightarrow$ 基本群为平凡群；且道路连通，基本群平凡。

**例 40**　 Möbius 带边界不是它的收缩核，否则 $\pi_1$ 同构。

一个以上生成元

$$
\Downarrow
$$

**字**（word）：$w=c_1^{\varepsilon_1}\cdots c_k^{\varepsilon_k}$，$k$ 为字长。

若 $w$ 中不含 $cc^{-1}$ 或 $c^{-1}c$ 片段，则 $w$ 为一个**约化字**（reduced word）。

> **【Def（自由群）】**
>
> 以 $C$ 为字符集的约化字构成一个群 $F(C)$ $\to$ 由 $C$ 生成的**自由群**（free group）；幺元：空字。  
> 乘积 $\to$ 乘积后的约化字；
> 
> $$w=c_1^{\varepsilon_1}\cdots c_k^{\varepsilon_k},\qquad w^{-1}=c_k^{-\varepsilon_k}\cdots c_1^{-\varepsilon_1}.$$
>

若 $C$ 为 **$n$ 元有限集** $\to$ $F(C)$ 为有限生成自由群，$n$ 为其**秩**（rank） $\to$ $\operatorname{rank}F(C)$。

$C=\varnothing$：$F(C)$ 为平凡群；$C=\{a\}$：$F(C)\cong\mathbb Z$。

一般由 $C$ 生成的群并非如 $F(C)$ 一般的自由群

$$
\Downarrow
$$

还有关系（relator）。

> **【Thm】**
>
> $G$ 由 $C$ **生成**（不是自由群），则存在**唯一同态**
> 
> $$\xi:F(C)\to G$$
>
> s.t. $\forall a\in C$，$\xi$ 把 $a$（作为字长为 $1$ 的约化字）映到 $a$（作为 $G$ 中元素）。
>

群的第一同构定理 

其中有一些**字**映成 $G$ 的幺元 $\to$ 进一步被约去：这些字构成 $\ker\xi$。

> **【Def（relator）】**
>
> $\ker\xi$ 称为 $G$ 的**关系**（relator）。

但 $\xi$ 也不好写，因为要把所有映成幺元的 $F(C)$ 的 word 都写出来；但一般可用推理生成这些 relator：

> **【Def（表出）】**
>
> 若 $R\subseteq F(C)$ 的元素都是 $G$ 的 relator，且 $F(C)$ 的包含 $R$ 的最小正规子群就是 $\ker\xi$ （由 $R$“生成”的最小正规子群，也是生成关系），则称 $R$ 为 $G$ 的**生成关系组**（set of defining relators）， 称表达式 $\langle C\mid R\rangle$ 为 $G$ 的一个**表出**（presentation），也用 $F(C)/\ker\xi$ 来表示。
> 
> $$\xi(r\in R)=1_G .$$
>

若 $C=\{c_1,\dots,c_m\}$，$R=\{r_1,\dots,r_n\}$ 均为有限集，则表出记为

$$
\langle c_1,\dots,c_m\mid r_1,\dots,r_n\rangle
$$

$\to$ **有限表出群**（finitely presented group）。

包含 $R$ 的**最小正规子群**为 $[R]$，可证有：

$$
[R]=\{x_1r_1^{\varepsilon_1}x_1^{-1}\cdots x_nr_n^{\varepsilon_n}x_n^{-1}\mid x_i\in F(C),\ r_i\in R,\ \varepsilon_i=\pm1\}.
$$

$[R]$ 对乘法封闭；且

$$
\begin{aligned} y\,(x_1r_1^{\varepsilon_1}x_1^{-1}\cdots x_nr_n^{\varepsilon_n}x_n^{-1}) &=(yx_1r_1^{\varepsilon_1}x_1^{-1}y^{-1})(yx_2r_2^{\varepsilon_2}x_2^{-1}y^{-1})\cdots(yx_nr_n^{\varepsilon_n}x_n^{-1}y^{-1})\,y, \end{aligned}
$$

则 $y[R]\subseteq[R]y$；同理 $y[R]\supseteq[R]y$。

$\forall$ 包含 $R$ 的正规子群 $N$，有 $xN=Nx$，即 $\exists\, r,s\in N$ s.t.

$$
xr=sx\quad(r\in R),\qquad s=xrx^{-1}\in N,
$$

形如 $xrx^{-1}$ 的元素（及其乘积）都 $\in N$。则 $[R]\subseteq N$。

**例 41**　 $F(C)$ 的表出：$\langle C\mid\varnothing\rangle$。

**例 42**　 $\mathbb Z_n$：$\langle c\mid c^n\rangle$。

> **【Def（群的自由积）】**
>
> 两个群 $G_1=\langle C_1\mid R_1\rangle$，$G_2=\langle C_2\mid R_2\rangle$。取 $C_1$、$C_2$ 相交为空集的拷贝 $C_1'$、$C_2'$， 自然有同态 $\eta_i:F(C_i)\to F(C_1'\cup C_2')$，将每个字符都替换为其拷贝，$R_i'=\eta_i(R_i)$。则群
> 
> $$\langle C_1'\cup C_2'\mid R_1'\cup R_2'\rangle$$
>
> 称为 $G_1$、$G_2$ 的**自由积**（free product），记为 $G_1*G_2$。
>

其中的元素：word $s_1s_2s_3\cdots s_k$，$s_i\in G_1\cup G_2$。相邻的 $s_2$、$s_3$ 可以同时属于 $G_1$ 或 $G_2$。

reduced word：

- 若 $s_i,s_{i+1}\in$ 同一个 $G_j$，则合并为 $s_i^*$；

- 若 $s_i\in G_j$ 为单位元，则删去。

则

$$
G_1*G_2=\{\text{所有约化字}\},
$$

即所有无法进一步化约的 $s_1s_2\cdots s_n$。

群 $G_1$、$G_2$ 的自由积可不依赖表出而更抽象地刻画：

![图 135](/posts/basic-topology-note-2/fig_135.png)

**例 43**　 若 $G$ 为**交换群**，$\forall a,b\in G$ 有 $ab=ba$，则 $aba^{-1}b^{-1}=1$ 为一个 relator。

若 $G$ 有表出 $\langle C\mid R\rangle$ 但非交换群，可补充此类关系使之**交换化**（abelianization）：

$$
\langle C\mid R\cup\{aba^{-1}b^{-1}\mid a,b\in C\}\rangle .
$$

$$
[a,b]=aba^{-1}b^{-1}\ \longrightarrow\ \text{换位子},\qquad [G,G]=\{aba^{-1}b^{-1}\mid a,b\in G\}.
$$

于是

$$
G\ \text{的交换化}\ \cong G/[G,G].
$$

交换化后各元素幂次可合并 $\to$ 写成加法形式：

$$
c_1^{g_1}\cdots c_n^{g_n}\ \longrightarrow\ \rho(g)=g_1\langle c_1\rangle+\cdots+g_n\langle c_n\rangle .
$$

每个生成关系对应一个向量，从而对应矩阵 $\to$ 交换化系数矩阵。

## van Kampen 定理

$X$ 由基本材料粘合：$X=U_1\cup U_2$，求 $\pi_1(X)$。 $U_1,U_2$ 为两开集，$U_1\cup U_2=X$，$x_0\in U_1\cap U_2$，$U_1\cap U_2$ **道路连通**。

**Seifert–van Kampen 定理**（Seifert–van Kampen theorem）：

![图 136](/posts/basic-topology-note-2/fig_136.png)

> **【Van Kampen Thm】**
>
> 记 $X,Y$ 均为 $Z$ 的开子集，$Z=X\cup Y$，$X\cap Y$ 非空并且道路连通。设
> 
> $$i:X\cap Y\hookrightarrow X,\quad j:X\cap Y\hookrightarrow Y,\quad p:X\hookrightarrow X\cup Y,\quad q:Y\hookrightarrow X\cup Y$$
>
> 为相应含入映射：
> 

![图 137](/posts/basic-topology-note-2/fig_137.png)

>
> 在 $X\cap Y$ 中取定基点 $x_0$，并设 $\pi_1(X,x_0)$ 有表出 $\langle C\mid R\rangle$，$\pi_1(Y,x_0)$ 有表出 $\langle D\mid S\rangle$， 交集基本群 $\pi_1(X\cap Y,x_0)$ 有表出 $\langle E\mid T\rangle$。
>
> 对于每个生成元 $e\in E$，取定以 $C$ 为字符集的字 $e_C$，s.t. 在 $\pi_1(X,x_0)$ 中按 $e_C$ 计算得 $i_\pi(e)$； 同样取以 $D$ 为字符集的字 $e_D$，在 $\pi_1(Y,x_0)$ 中按 $e_D$ 计算得 $j_\pi(e)$。则 $\pi_1(X\cup Y,x_0)$ 有表出
> 
> $$\langle C_{p_\pi}\cup D_{q_\pi}\mid R_{p_\pi}\cup S_{q_\pi}\cup\tilde E\rangle,\qquad \tilde E=\{p_\pi(e_C)^{-1}q_\pi(e_D)\mid e\in E\};$$
>
> 或
> 
> $$\pi_1(X\cup Y,x_0)\cong\big(\pi_1(X,x_0)*\pi_1(Y,x_0)\big)/N,$$
>
> $N$ 为自由积中所有形如 $i_\pi(e)^{-1}j_\pi(e)$ 的字（$e\in\pi_1(X\cap Y,x_0)$）的**最小正规子群**。
>

对照：$\langle C_{p_\pi}\cup D_{q_\pi}\mid R_{p_\pi}\cup S_{q_\pi}\rangle$ 对应自由积 $\pi_1(X,x_0)*\pi_1(Y,x_0)$，$\tilde E$ 对应 $N$。

$\pi_1(X\cup Y,x_0)$ 的生成元为 $C_{p_\pi}\cup D_{q_\pi}$

$$
\Downarrow
$$

**$X\cup Y$ 中的闭道路类 $\xrightarrow{\ \text{化为}\ }$ $X$、$Y$ 中闭道路类的乘积**（由 $C$、$D$ 等生成元表示），例如 $\gamma\simeq\gamma_1\gamma_2$。

![图 138](/posts/basic-topology-note-2/fig_138.png)

表出的关系：

1.  从 $X$、$Y$ 继承；

2.  $\tilde E$ 中的关系：若表出一条通路的字中有形如 $p_\pi(e_C)$ 的字段，完全可以用 $q_\pi(e_D)$ 替代。

把 $\pi_1(X)$ 与 $\pi_1(Y)$ **合并**（$\to$ 自由积 $\to$ $\pi_1(X\cup Y)$ 中元素为 $\pi_1(X)$、$\pi_1(Y)$ 交替排列形成的字）而不加区分。

① $\forall[\alpha]\in\pi_1(X\cap Y,x_0)$，有

$$
(i_X^{X\cap Y})_*([\alpha])=(i_Y^{X\cap Y})_*([\alpha]) :
$$

$[\alpha]$ 投射到 $X$、$Y$ 中可能对应不同的生成元。

![图 139](/posts/basic-topology-note-2/fig_139.png)

![图 140](/posts/basic-topology-note-2/fig_140.png)

$$
\langle a,b\rangle*\langle c,d\rangle\ni acbdadbc
$$

![图 141](/posts/basic-topology-note-2/fig_141.png)

仅仅按自由积约化：$a\,(cb)\,dadbc$。

但，$b$、$c$ 本质一样：

$$
[b]=(i_X^{X\cap Y})_*([\alpha]),\qquad [c]=(i_Y^{X\cap Y})_*([\alpha])
$$

$$
\Downarrow
$$

$$
a\alpha^2dad\alpha^2,\qquad ab^2dadb^2,\qquad a_1a_2^2a_3a_1a_3a_2^2 .
$$

![图 142](/posts/basic-topology-note-2/fig_142.png)

![图 143](/posts/basic-topology-note-2/fig_143.png)

$$
\pi_1\big(\text{上图空间}\big)=\langle a\mid\varnothing_X\cup\varnothing_Y\cup\tilde E\rangle=\langle a\mid a^{-1}\rangle \ \text{或}\ \langle a\mid a\rangle=\text{平凡群}.
$$

$b$ 在 $X$ 中为 $a$，在 $Y$ 中为空（$e_{x_0}$）$\to$ 告诉我们：$e_{x_0}$ 与 $b$ 在 $X\cup Y$ 中同伦—— 这没有放在 $X\cup Y$ 中看，而是代数拓扑的结果。

$$
\begin{array}{ccccc} b & \xrightarrow{\ i_X^{X\cap Y}\ } & a & \longrightarrow & \cdots\\[2pt] b & \xrightarrow{\ i_Y^{X\cap Y}\ } & e_{x_0} & \longrightarrow & \cdots \end{array} \qquad\text{（两者在 } X\cup Y \text{ 中一样）}
$$

写出一个表出 $\langle\ \mid\ \rangle$ 即可。则 $a^{-1}e_{x_0}$ 为幺元。

**特例：$X$ 单连通。**

$$
\pi_1(X\cup Y)=\langle D_{q_\pi}\mid S_{q_\pi}\cup\tilde E\rangle,\qquad \tilde E=\{q_\pi(e_D)\mid e\in E\}.
$$

**例 44** 环面的基本群 $\pi_1(T^2)$　

![图 144](/posts/basic-topology-note-2/fig_144.png)

$$
\begin{aligned} X&=T^2-\{pt\}\simeq S^1\vee S^1 && \text{开},\\ Y&=\mathring D^2\simeq\{pt\} && \text{开},\\ X\cap Y&\simeq S^1 && \text{开 \& 道路连通}. \end{aligned}
$$

then

$$
\pi_1(T^2)=\langle\underbrace{[a]_{T^2},[b]_{T^2}}_{\text{生成元}}\mid\tilde E\rangle,\qquad \tilde E=\{p_\pi(e_C)\mid e\in E\}.
$$

![图 145](/posts/basic-topology-note-2/fig_145.png)

$$
\pi_1(T^2)=\big\langle[a]_{T^2},[b]_{T^2}\ \big|\ [a]_{T^2}[b]_{T^2}[a]_{T^2}^{-1}[b]_{T^2}^{-1}\big\rangle .
$$

$aba^{-1}b^{-1}$ 果真是幺元？也不那么显然。

![图 146](/posts/basic-topology-note-2/fig_146.png)

**例 45**　 $\pi_1(\mathbb R^3\setminus\text{标准 }S^1)$：

![图 147](/posts/basic-topology-note-2/fig_147.png)

$\simeq S^1$。

**例 46**　 $\mathbb R^n\setminus\{k\text{ 个点}\}\simeq\underbrace{S^{n-1}\vee\cdots\vee S^{n-1}}_{k\text{ 个楔合}}$。

![图 148](/posts/basic-topology-note-2/fig_148.png)

## 曲面 & 闭曲面的基本群

**曲面**（surface） $\to$ Hausdorff 空间的二维流形：

$$
\forall x\in X,\ \exists\, x \text{ 的开邻域 } U \text{ s.t. } U\cong\underset{x\in X\setminus\partial X}{\mathbb R^2}\ \text{或}\ \underset{x\in\partial X}{\mathbb R^2_+} .
$$

关心无边的、紧致的二维流形：**闭曲面**（closed surface）。

> **【Def（连通和 $\#$）】**
>
> 挖去开圆盘，再将边界 $\partial D\cong S^1$ **粘合**，得到**连通和**（connected sum）。

**亏格**（genus）为 $g$ 的可定向曲面

$$
\Sigma_g=gT^2=\underbrace{T^2\#\cdots\#T^2}_{g\text{ 个}} .
$$

① $\pi_1(T^2-D)=\ ?$

![图 149](/posts/basic-topology-note-2/fig_149.png)

② $T^2\#T^2$：

![图 150](/posts/basic-topology-note-2/fig_150.png)

$$
\Sigma_2=(a_1b_1a_1^{-1}b_1^{-1})(a_2b_2a_2^{-1}b_2^{-1}),\qquad \Sigma_g=(a_1b_1a_1^{-1}b_1^{-1})\cdots(a_gb_ga_g^{-1}b_g^{-1}).
$$

**不可定向曲面**（non-orientable surface）：

$$
\mathbb RP^2=\{\mathbb R^3 \text{ 中过 } O \text{ 点的直线集合}\}\cong D^2\ \text{对径点粘合}=aa\quad(\text{多边形表示}).
$$

![图 151](/posts/basic-topology-note-2/fig_151.png)

连通和：

![图 152](/posts/basic-topology-note-2/fig_152.png)

![图 153](/posts/basic-topology-note-2/fig_153.png)

$$
mP^2=\underbrace{\mathbb RP^2\#\cdots\#\mathbb RP^2}_{m}\quad\text{亏格为 } m \text{ 的不可定向曲面} \ =(a_1a_1)(a_2a_2)\cdots(a_ma_m)\quad(\text{多边形表示}).
$$

> **【Thm（闭曲面分类定理）】**
>
> 所有闭曲面同胚于 $gT^2$（$g\ge0$）或 $mP^2$（$m\ge1$）中的一个。

证明不易。

来计算基本群：

**例 47**　 $\pi_1(2T^2)=\ ?$

$$
2T^2=(a_1b_1a_1^{-1}b_1^{-1})(a_2b_2a_2^{-1}b_2^{-1}) .
$$

![图 154](/posts/basic-topology-note-2/fig_154.png)

$X$ 可形变收缩到自己的边界，则

![图 155](/posts/basic-topology-note-2/fig_155.png)

则

$$
X\simeq S^1\vee S^1\vee S^1\vee S^1 \ \Longrightarrow\ \pi_1(X)\cong\pi_1(S^1\vee S^1\vee S^1\vee S^1)\cong\mathbb Z*\mathbb Z*\mathbb Z*\mathbb Z=\langle[a_1],[a_2],[b_1],[b_2]\rangle .
$$

$$
\pi_1(X\cap Y)=\pi_1\big(\text{环形区域}\big)=\pi_1(S^1)\cong\mathbb Z=\langle[c]\rangle .
$$

![图 156](/posts/basic-topology-note-2/fig_156.png)

then

$$
\pi_1(2T^2)\cong\langle a_1,b_1,a_2,b_2\mid a_1b_1a_1^{-1}b_1^{-1}a_2b_2a_2^{-1}b_2^{-1}\rangle .
$$

推广：

> **【闭曲面的基本群】**
> 
> $$\pi_1(gT^2)=\langle a_1,a_2,\dots,a_g,b_1,\dots,b_g\mid(a_1b_1a_1^{-1}b_1^{-1})\cdots(a_gb_ga_g^{-1}b_g^{-1})\rangle \quad(\text{关系即多边形表示}),$$
> 
> $$\pi_1(mP^2)=\langle a_1,a_2,\dots,a_m\mid a_1a_1a_2a_2\cdots a_ma_m\rangle .$$
>

生成元 $a_i,b_i$ 此处为道路类。 因为绕多边形中间一圈 $\simeq$ 绕边界一圈 $\simeq$ 多边形表示。

特别地，$\pi_1(T^2)$ 即交换群，$\pi_1(T^2)\cong\mathbb Z\times\mathbb Z$（群的直积）；$\pi_1(\mathbb RP^2)=\langle a\mid a^2\rangle=\mathbb Z/2\mathbb Z$。

> **【命题】**
> 
> $$\pi_1(X\times Y)\cong\pi_1(X)\times\pi_1(Y).$$
>

*证明.* $X\times Y$ 中道路完全由其分量决定：$\alpha:I\to X$，$\beta:I\to Y$ 分别为 $X$、$Y$ 中的 path。同伦也是各分量之间相互确定。 $\square$

使用 van Kampen 时，若 $X,Y$ 为闭子集，则若各自为某开邻域的形变收缩核也可。
