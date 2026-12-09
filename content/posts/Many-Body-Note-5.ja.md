---
title: "😫量子多体ノート(5)｜多体系の正準形式と経路積分形式におけるウィックの定理とファインマン図"
date: 2022-04-28T18:21:50+08:00
draft: false
math: true
tags: ["Many-Body Physics", "Green's Function", "Condensed Matter", "Handwritten Notes"]
categories: ["Physics Notes"]
---

ウィックの定理とファインマン図は、場の量子論だけでなく物性の多体系にも使える。場の量子論の正準形式（canonical formalism）と経路積分形式（path integral formalism）と同様に、多体系にもこの二つの形式と、それぞれに対応するウィックの定理およびファインマン則（Feynman rule）がある。多体系には相互作用や散乱の形がより豊富にあるため、ファインマン図（Feynman Diagram）とファインマン則もより豊富である。

<!--more-->

今回は Roger Melko のオンライン講義（経路積分）と Wolfgang の第5章（正準形式）を参考にした。

大御所 [@東雲正樹](https://www.zhihu.com/people/addf05a0e14de70d36baf1223c0a01e6) の回答も紹介しておこう：

[伝播子とは何か、誰か説明してくれませんか？具体的にどういう概念なのでしょうか？](https://www.zhihu.com/question/266435083/answer/2447183807)

**手書き原稿（PDF）：**[manybody_05_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/manybody_05/manybody_05_handwritten.pdf)

**LaTeX 組版版（PDF）：**[manybody_05_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/manybody_05/manybody_05_latex.pdf)

> 原文は知乎（中国語）に掲載：<https://zhuanlan.zhihu.com/p/506779939>

---

## 1　$T=0$ における摂動論

これまでの GF 法は、EOM（運動方程式）、スペクトル定理（spectral theorem）および様々な近似を用いて、$\langle\cdots\rangle=\frac1Z\operatorname{Tr}\big(e^{-\beta\mathcal H}\cdots\big)$ を直接解くことを避けてきた。 **摂動論**（perturbation theory）：自由理論（free theory）を出発点として摂動展開を行い、厳密に解く。特に **ファインマン図**（Feynman diagram） を用いて手続きを簡略化する。

$T=0$ に対しては $\langle\cdots\rangle\Rightarrow\langle E_0|\cdots|E_0\rangle$ である。ここで $|E_0\rangle$ は相互作用のある基底状態（interacting GS）であり、$|\eta_0\rangle$ を自由理論の基底状態（free theory GS）と記す。

## 相互作用のある基底状態をどう扱うか？

$$
\mathcal H=\mathcal H_0+V,\qquad \mathcal H_0:\ \text{自由理論},\quad V:\ \text{相互作用}.
$$

$\mathcal H_0$ は一般に厳密に解ける：$\mathcal H_0|\eta_n\rangle=\eta_n|\eta_n\rangle$。我々が求めたいのは、相互作用のある $\mathcal H$ の基底状態 $|E_0\rangle$ である。

$$
\langle\eta_0|V|E_0\rangle=\langle\eta_0|\mathcal H-\mathcal H_0|E_0\rangle=(E_0-\eta_0)\langle\eta_0|E_0\rangle
$$

$\langle\eta_0|E_0\rangle$ がゼロでないことを要請する。さもなければ非摂動的である。したがって

> **【準位シフト（Level shift）】**
> 
> $$\Delta E_0\equiv E_0-\eta_0=\frac{\langle\eta_0|V|E_0\rangle}{\langle\eta_0|E_0\rangle}.$$
>

**射影演算子**（projector）を定義する：$P_0=|\eta_0\rangle\langle\eta_0|$、$Q_0=1-P_0=\sum_{n=1}^\infty|\eta_n\rangle\langle\eta_n|$。

$\forall D$ について、$D\neq\eta_n$（$\forall n$）ならば：

$$
(D-\mathcal H_0)|E_0\rangle=(D-\mathcal H+V)|E_0\rangle=(D-E_0+V)|E_0\rangle
\quad\Rightarrow\quad |E_0\rangle=\frac{1}{D-\mathcal H_0}(D-E_0+V)|E_0\rangle .
$$

また $|E_0\rangle=(P_0+Q_0)|E_0\rangle=|\eta_0\rangle\langle\eta_0|E_0\rangle+Q_0|E_0\rangle$ である。次を定義する

$$
{}|\tilde E_0\rangle=\frac{|E_0\rangle}{\langle\eta_0|E_0\rangle}=\underbrace{|\eta_0\rangle}_{\text{元の GS}}+\underbrace{Q_0|\tilde E_0\rangle}_{\text{変化分}},
$$

上の $|E_0\rangle$ の表式を代入すると（$[P_0,\mathcal H_0]_-=0$、$[Q_0,\mathcal H_0]_-=0$ が成り立つ）、

$$
{}|\tilde E_0\rangle=|\eta_0\rangle+\frac{1}{D-\mathcal H_0}Q_0(D-E_0+V)|\tilde E_0\rangle \qquad\text{（反復可能）}.
$$

展開して $|\tilde E_0\rangle$ を逐次近似する：

> **【$|\tilde E_0\rangle$ と準位シフトの展開】**
> 
> $$|\tilde E_0\rangle=\sum_{m=0}^\infty\Big\{\frac{1}{D-\mathcal H_0}Q_0(D-E_0+V)\Big\}^m|\eta_0\rangle,$$
> 
> $$\Delta E_0=\langle\eta_0|V|\tilde E_0\rangle=\sum_{m=0}^\infty\langle\eta_0|V\Big\{\frac{1}{D-\mathcal H_0}Q_0(D-E_0+V)\Big\}^m|\eta_0\rangle .$$
>

1.  **Schrödinger の摂動論**：$D=\eta_0$。$V=\lambda v$、$\lambda\sim$ 結合定数（coupling constant）とすると、$\Delta E^{(m)}\sim\lambda^{m+1}$ となる。 しかし各項にはさらに高次の項が含まれており、和をとるには不都合である。

2.  **Brillouin–Wigner の摂動論**：$D=E_0$、

$$
{}|\tilde E_0\rangle=\sum_{m=0}^\infty\Big\{\frac{1}{E_0-\mathcal H_0}Q_0V\Big\}^m|\eta_0\rangle,\qquad
         \Delta E_0=\sum_{m=0}^\infty\langle\eta_0|V\Big\{\frac{1}{E_0-\mathcal H_0}Q_0V\Big\}^m|\eta_0\rangle .
$$

同じ問題がある。

## 1.1　相互作用を断熱的にスイッチオンする

$$
\mathcal H_\alpha=\mathcal H_0+Ve^{-\alpha|t|},\qquad \alpha>0 .
$$

$\alpha\to0^+$ のとき、ほぼ定常（steady）な相互作用理論となる。

**Dirac 描像。**

$$
V_D(t)e^{-\alpha|t|}=e^{\frac{i}{\hbar}\mathcal H_0t}\,V\,e^{-\frac{i}{\hbar}\mathcal H_0t}\exp(-\alpha|t|)\qquad\text{（}\alpha\text{ は定数なので可換）},
$$

$$
U_\alpha^D(t,t_0)=\sum_{n=0}^\infty\frac{1}{n!}\Big(-\frac{i}{\hbar}\Big)^n\int_{t_0}^t\!\!\cdots\!\int_{t_0}^t dt_1\cdots dt_n\,e^{-\alpha(|t_1|+\cdots+|t_n|)}\,
  \mathcal T_D\{V_D(t_1)\cdots V_D(t_n)\},
$$

$$
{}|\psi_\alpha^D(t)\rangle=U_\alpha^D(t,t_0)|\psi_\alpha^D(t_0)\rangle .
$$

$\alpha\to0$ は断熱過程であり、$|\psi_\alpha^D(-\infty)\rangle=|\eta_0\rangle\ \xrightarrow{\ \alpha\to0^+\ }\ |\psi_\alpha^D(0)\rangle=|E_0\rangle$ となるはずだという仮定（バンド交差なし：no band crossing）を置く。

> **【Gell-Mann–Low の定理】**
> 
> $$\lim_{\alpha\to0}\frac{U_\alpha^D(0,-\infty)|\eta_0\rangle}{\langle\eta_0|U_\alpha^D(0,-\infty)|\eta_0\rangle}=\lim_{\alpha\to0}\frac{|\psi_\alpha^D(0)\rangle}{\langle\eta_0|\psi_\alpha^D(0)\rangle}\quad\text{ は }\mathcal H\text{ の固有状態}.$$
>

上の仮定から、この固有状態は $\propto|E_0\rangle$（基底状態）であり、次のように記す

$$
\frac{|\psi_\alpha^D(0)\rangle}{\langle\eta_0|\psi_\alpha^D(0)\rangle}=|\tilde E_0\rangle .
$$

同様に、逆向きにも用いることができ、次を得る

$$
{}|\tilde E_0'\rangle\equiv\lim_{\alpha\to0}\frac{U_\alpha^D(0,+\infty)|\eta_0\rangle}{\langle\eta_0|U_\alpha^D(0,+\infty)|\eta_0\rangle}.
$$

$|E_0\rangle$ 自体の位相は任意なので $\Rightarrow$ $|\tilde E_0\rangle=|\tilde E_0'\rangle$ としてよい。 以下ではこれらの $|\tilde E_0\rangle$ の表式を用いて、様々な相関関数 / GF を与える。規格化：

$$
{}|E_0\rangle=\frac{|\tilde E_0\rangle}{\langle\tilde E_0|\tilde E_0\rangle^{1/2}}=\frac{|\tilde E_0'\rangle}{\langle\tilde E_0'|\tilde E_0'\rangle^{1/2}} .
$$

**期待値。**

$$
\begin{aligned}
A^H_\alpha(t)&=U^S_\alpha(0,t)\,A^S_\alpha\,U^S_\alpha(t,0)
 =U^S_\alpha(0,t)\big(e^{-\frac{i}{\hbar}\mathcal H_0t}A^D_\alpha e^{\frac{i}{\hbar}\mathcal H_0t}\big)U^S_\alpha(t,0)\\
&=U^D_\alpha(0,t)\,A^D_\alpha(t)\,U^D_\alpha(t,0),
\end{aligned}
$$

$$
\begin{aligned}
\langle E_0|A^H(t)|E_0\rangle&=\frac{\langle\tilde E_0|A^H_{\alpha\to0}(t)|\tilde E_0\rangle}{\langle\tilde E_0|\tilde E_0\rangle}
=\frac{\langle\tilde E_0'|A^H_{\alpha\to0}(t)|\tilde E_0\rangle}{\langle\tilde E_0'|\tilde E_0\rangle}\\
&=\lim_{\alpha\to0}\frac{\langle\eta_0|U^D_\alpha(+\infty,0)\,A^H_\alpha(t)\,U^D_\alpha(0,-\infty)|\eta_0\rangle}{\langle\eta_0|U^D_\alpha(+\infty,0)U^D_\alpha(0,-\infty)|\eta_0\rangle}\\
&=\lim_{\alpha\to0}\frac{\langle\eta_0|U^D_\alpha(+\infty,t)\,A^D_\alpha(t)\,U^D_\alpha(t,-\infty)|\eta_0\rangle}{\langle\eta_0|U^D_\alpha(+\infty,-\infty)|\eta_0\rangle},
\end{aligned}
$$

ここで $A^H_\alpha(t)=U^D_\alpha(0,t)A^D_\alpha(t)U^D_\alpha(t,0)$ と $U^D_\alpha(+\infty,0)U^D_\alpha(0,-\infty)=U^D_\alpha(+\infty,-\infty)$ を代入した。同様に次が示せる

$$
\langle E_0|A^H(t)B^H(t')|E_0\rangle=\lim_{\alpha\to0}\frac{\langle\eta_0|U^D_\alpha(\infty,t)A^D(t)U^D_\alpha(t,t')B^D(t')U^D_\alpha(t',-\infty)|\eta_0\rangle}{\langle\eta_0|U^D_\alpha(+\infty,-\infty)|\eta_0\rangle}.
$$

QFT と同様に、$U^D_\alpha$ を Dyson 方程式および時間順序演算子の形で書き出せば、ウィックの定理で縮約（contraction）を計算でき、ファインマン図を描くこともできる。

ここでは展開の結果を書いておく（1粒子因果 GF（ファインマン伝播子）、$T=0$ の場合）：

> **【因果 GF の摂動展開】**
> 
> $$\begin{aligned} iG^{c}_{k\sigma}(t,t')=\lim_{\alpha\to0}\frac{1}{\langle\eta_0|S_\alpha|\eta_0\rangle}\sum_{\nu=0}^\infty\frac{1}{\nu!}\Big(-\frac{i}{\hbar}\Big)^\nu &\int_{-\infty}^{+\infty}\!\!\cdots\!\int_{-\infty}^{+\infty}dt_1\cdots dt_\nu\,e^{-\alpha(|t_1|+\cdots+|t_\nu|)}\\ &\times\langle\eta_0|\mathcal T_\varepsilon\{V(t_1)\cdots V(t_\nu)a_{k\sigma}(t)a^\dagger_{k\sigma}(t')\}|\eta_0\rangle . \end{aligned}$$
>

## 1.2　ウィックの定理

**2体相互作用**（2-body interaction）を考える：

$$
V(t)=\frac12\sum_{\substack{kl\\mn}}v(kl;mn)\,a_k^\dagger(t)a_l^\dagger(t)a_m(t)a_n(t),
$$

$t$ は Dirac 描像での時間である。Heisenberg 描像では厳密には計算できないからである。

$$
a_k(t)=\exp\Big(\frac{i}{\hbar}\mathcal H_0t\Big)a_k\exp\Big(-\frac{i}{\hbar}\mathcal H_0t\Big)=\exp\Big(-\frac{i}{\hbar}(\varepsilon(k)-\mu)t\Big)a_k,
$$

$$
a_k^\dagger(t)=\exp\Big(\frac{i}{\hbar}(\varepsilon(k)-\mu)t\Big)a_k^\dagger .
$$

5.1 節の展開が得られたので、次は

$$
\langle\eta_0|\mathcal T_\varepsilon\{\underbrace{a^\dagger_{k_1}(t_1)a^\dagger_{l_1}(t_1)a_{m_1}(t_1)a_{n_1}(t_1)}_{V_D(t_1)}\cdots
$$

$$
\cdots\underbrace{a^\dagger_{k_n}(t_n)a^\dagger_{l_n}(t_n)a_{m_n}(t_n)a_{n_n}(t_n)}_{V_D(t_n)}\,a_{k\sigma}(t)a^\dagger_{k\sigma}(t')\}|\eta_0\rangle
$$

という形の量を求める必要がある。

自由基底状態として **Fermi 球**（Fermi sphere）を考える。次のようにおく

$$
\gamma^\dagger_{k\sigma}=\begin{cases}a^\dagger_{k\sigma}, & |k|>k_F\\ a_{k\sigma}, & |k|\le k_F\end{cases}\ \ \text{（励起の生成）},\qquad
\gamma_{k\sigma}=\begin{cases}a_{k\sigma}, & |k|>k_F\\ a^\dagger_{k\sigma}, & |k|\le k_F\end{cases}\ \ \text{（励起の消滅）}.
$$

縮約の規約を定めるため、励起の生成を左、励起の消滅を右に置く。すると $\forall k,\sigma$ に対して $\gamma_{k\sigma}|\eta_0\rangle=0$ であり、$|\eta_0\rangle$ は **Fermi 真空**（Fermi vacuum）である。 これで QFT と同様に、正規順序（normal ordering）$\gamma^\dagger\gamma^\dagger\cdots\gamma\gamma$ とウィックの定理を導入できる。

> **【縮約（Contraction）】**
> 
> $$\underbrace{A(t)B(t')}\equiv\mathcal T_\varepsilon\{A(t)B(t')\}-\mathcal N\{A(t)B(t')\}.$$
>

したがって

$$
\underbrace{\gamma_k(t)\gamma^\dagger_{k'}(t')}=\begin{cases}\gamma_k(t)\gamma^\dagger_{k'}(t')+\gamma^\dagger_{k'}(t')\gamma_k(t), & t>t'\\ 0, & t< t'\end{cases},
$$

$$
\underbrace{\gamma^\dagger_{k'}(t')\gamma_k(t)}=\begin{cases}-\gamma_k(t)\gamma^\dagger_{k'}(t')-\gamma^\dagger_{k'}(t')\gamma_k(t), & t>t'\\ 0, & t< t'\end{cases}.
$$

$\gamma$ の時間依存性は自明なので、上の縮約は $k\neq k'$ のとき消える。$k=k'$ の場合を調べよう：

$|k|>k_F$：

$$
\underbrace{a_k(t)a^\dagger_{k'}(t')}=\delta_{kk'}\begin{cases}\exp\big[-\frac{i}{\hbar}(\varepsilon(k)-\mu)(t-t')\big], & t>t'\\ 0, & t< t'\end{cases},
$$

$$
\underbrace{a^\dagger_{k'}(t')a_k(t)}=\delta_{kk'}\begin{cases}-\exp\big[-\frac{i}{\hbar}(\varepsilon(k)-\mu)(t-t')\big], & t>t'\\ 0, & t< t'\end{cases}.
$$

$|k|\le k_F$：このとき正規順序は $\gamma,\gamma^\dagger$ に基づいて定義されることに注意。$|k|\le k_F$ の正規順序は $aa^\dagger$ である。

$$
\underbrace{a_k(t)a^\dagger_{k'}(t')}=\delta_{kk'}\begin{cases}0, & t>t'\\ -\exp\big[-\frac{i}{\hbar}(\varepsilon(k)-\mu)(t-t')\big], & t< t'\end{cases},
$$

$$
\underbrace{a^\dagger_{k'}(t')a_k(t)}=\delta_{kk'}\begin{cases}0, & t>t'\\ \exp\big[-\frac{i}{\hbar}(\varepsilon(k)-\mu)(t-t')\big], & t< t'\end{cases}.
$$

自由因果 GF と比較すると：

> **【自由因果 GF と縮約】**
> 
> $$iG^{0,c}_{k\sigma}(t-t')=\Big\{\theta(t-t')\big(1-\langle n_{k\sigma}\rangle^{(0)}\big)-\theta(t'-t)\langle n_{k\sigma}\rangle^{(0)}\Big\}\exp\Big[-\frac{i}{\hbar}(\varepsilon(k)-\mu)(t-t')\Big],$$
> 
> $$\underbrace{a_k(t)a^\dagger_k(t')}=iG^{0,c}_k(t-t'),\qquad \underbrace{a^\dagger_k(t')a_k(t)}=-iG^{0,c}_k(t-t').$$
>

最終的にはやはり $a,a^\dagger$ の形で $\langle\eta_0|\cdots aa^\dagger\cdots|\eta_0\rangle$ を書くが、縮約の正規順序は $\gamma\gamma^\dagger$ によって定義される：Fermi 真空に対する、（励起の生成 $\cdots$）（励起の消滅 $\cdots$）という正規順序である。

次に同時刻の問題を考える：$\mathcal T_\varepsilon$ の作用を $t_{\text{消滅}}-t_{\text{生成}}=0^-$ と定義すると、

$$
\underbrace{a_k(t)a^\dagger_k(t)}=iG^{0,c}_k(0^-),\qquad \underbrace{a^\dagger_k(t)a_k(t)}=-iG^{0,c}_k(0^-)
\qquad\Rightarrow\qquad iG^{0,c}_k(0^-)=-\langle n_k\rangle^{(0)} .
$$

> **【ウィックの定理】**
> 
> $$\mathcal T_\varepsilon(UVW\cdots XYZ)=\mathcal N\{UVW\cdots XYZ+\text{可能なすべての縮約}\}.$$
>

**例 1**　 4つの場を例にとる（原稿ではここは貼り付け画像で、縮約は括弧線で示されている。ここでは各縮約を直接伝播子 $D_F(x_i-x_j)$ として書き、$\mathcal N\{\cdots\}$ の中には縮約されていない場だけを残す）：

$$
\begin{aligned}
\mathcal T\{\phi_1\phi_2\phi_3\phi_4\}=\mathcal N\{\phi_1\phi_2\phi_3\phi_4\}
&+D_F(x_1-x_2)\mathcal N\{\phi_3\phi_4\}+D_F(x_1-x_3)\mathcal N\{\phi_2\phi_4\}\\
&+D_F(x_1-x_4)\mathcal N\{\phi_2\phi_3\}+D_F(x_2-x_3)\mathcal N\{\phi_1\phi_4\}\\
&+D_F(x_2-x_4)\mathcal N\{\phi_1\phi_3\}+D_F(x_3-x_4)\mathcal N\{\phi_1\phi_2\}\\
&+D_F(x_1-x_2)D_F(x_3-x_4)+D_F(x_1-x_3)D_F(x_2-x_4)\\
&+D_F(x_1-x_4)D_F(x_2-x_3).
\end{aligned}
$$

フェルミオンではさらにフェルミオン的な反交換を考慮する必要がある：$\underbrace{aa^\dagger}$ のみが $iG_0$ を与え、$\underbrace{a^\dagger a}$ は反交換を一度用いる。それ以外の縮約は消える。

## 1.3　ファインマン図

ウィックの定理は摂動展開の各項の計算方法を与える——可能なすべての縮約を見つければよい。まず **真空振幅**（vacuum amplitude） $\langle\eta_0|U_\alpha(t,t')|\eta_0\rangle$ を求めよう。

**真空振幅の摂動展開。** 摂動展開：

$$
\langle\eta_0|U_\alpha(t,t')|\eta_0\rangle=1+\sum_{n=1}^\infty\langle\eta_0|U^{(n)}_\alpha(t,t')|\eta_0\rangle,
$$

$$
\langle\eta_0|U^{(n)}_\alpha(t,t')|\eta_0\rangle=\frac{1}{n!}\Big(-\frac{i}{\hbar}\Big)^n\int_{t'}^t\!\!\cdots\!\int_{t'}^t dt_1\cdots dt_n\,e^{-\alpha(|t_1|+\cdots+|t_n|)}
\langle\eta_0|\mathcal T_\varepsilon\{V(t_1)\cdots V(t_n)\}|\eta_0\rangle .
$$

$V(t)=\frac12\sum_{klmn}v(kl;mn)a_k^\dagger(t)a_l^\dagger(t)a_m(t)a_n(t)$ を次のように書く

$$
V(t_1)=\frac12\sum_{\substack{kl\\mn}}v(kl;mn)\int_{-\infty}^{+\infty}dt_1'\,\delta(t_1-t_1')\,a_k^\dagger(t_1)a_l^\dagger(t_1')a_m(t_1')a_n(t_1).
$$

**1次の展開：**

$$
\begin{aligned}\langle\eta_0|U^{(1)}_\alpha(t,t')|\eta_0\rangle=-\frac{i}{2\hbar}&\int_{t'}^t dt_1\,e^{-\alpha|t_1|}\sum_{klmn}\int_{-\infty}^{+\infty}dt_1'\,\delta(t_1-t_1')\\
&\times v(kl;mn)\langle\eta_0|\mathcal T_\varepsilon\{a_k^\dagger(t_1)a_l^\dagger(t_1')a_m(t_1')a_n(t_1)\}|\eta_0\rangle .\end{aligned}
$$

ウィックの定理を用いれば $\langle\eta_0|\mathcal T_\varepsilon\{\cdots\}|\eta_0\rangle$ が求まる：完全縮約は2通りしかない——(i) $a_k^\dagger(t_1)$ と $a_n(t_1)$、$a_l^\dagger(t_1')$ と $a_m(t_1')$；(ii) $a_k^\dagger(t_1)$ と $a_m(t_1')$、$a_l^\dagger(t_1')$ と $a_n(t_1)$（交差しているので負号が一つ付く）：

$$
\begin{aligned}
\langle\eta_0|\mathcal T_\varepsilon\{\cdots\}|\eta_0\rangle
&=\big(\underbrace{-iG^{0,c}_k(0^-)}_{\langle n_k\rangle^{(0)}}\delta_{kn}\big)\big(\underbrace{-iG^{0,c}_l(0^-)}_{\langle n_l\rangle^{(0)}}\delta_{lm}\big)
-\big(-iG^{0,c}_k(t_1'-t_1)\delta_{km}\big)\big(-iG^{0,c}_l(t_1-t_1')\delta_{ln}\big).
\end{aligned}
$$

これを1次の項に代入すると：

$$
\langle\eta_0|U^{(1)}_\alpha(t,t')|\eta_0\rangle=-\frac{i}{2\hbar}\int_{t'}^t dt_1\,e^{-\alpha|t_1|}\sum_{k,l}\langle n_k\rangle^{(0)}\langle n_l\rangle^{(0)}\big(v(kl;lk)-v(kl;kl)\big).
$$

**ファインマン図で表したい：① 頂点（vertex）のファインマン則**

![図 1](/posts/many-body-note-5/fig_1.png)

 生成、

![図 2](/posts/many-body-note-5/fig_2.png)

 消滅。

![図 3](/posts/many-body-note-5/fig_3.png)

$\Leftarrow$ これは縮約（実線で結ぶ）をまだ行っていないグラフである。物理的描像が明快である。  
係数は $\delta(t_i-t_i')\times v(kl;mn)$ である。破線で表される相互作用は瞬間的であり、係数にすぎないからである。 $a_k^\dagger(t_i)a_n(t_i)\,a_l^\dagger(t_i')a_m(t_i')$ を含む項を表す。

### 縮約のファインマン則を定める

常に左から右へ向かう時間軸 $t$ があると仮定する！頂点を実線で結ぶことで縮約を表す。

**① 伝播線（Propagating lines）**（ファインマン図の一部を見てみよう）

![図 4](/posts/many-body-note-5/fig_4.png)

![図 5](/posts/many-body-note-5/fig_5.png)

どちらも様々な反交換によってこの位置まで移してある。$\delta_{k_in_j}$：QFT と同様に運動量保存を要求する。中央の太線はついでに描き加えた縮約の矢印である。$\underbrace{aa}$、$\underbrace{a^\dagger a^\dagger}$ は常に消えるからである。

**② 非伝播線（Non-propagating lines）**

![図 6](/posts/many-body-note-5/fig_6.png)

$\Longleftrightarrow\quad \underbrace{a^\dagger_{k_i}(t_i)a_{n_i}(t_i)}=-iG^{0,c}_{k_i}(0^-)\,\delta_{k_in_i}=\langle n_{k_i}\rangle^{(0)}\delta_{k_in_i}$

実際には bubble 上の矢印は余分である。この図で $n_i$ がどこから来たのか、Wolfgang はきちんと書いていないようだ。

![図 7](/posts/many-body-note-5/fig_7.png)

$\Longleftrightarrow\quad \underbrace{a^\dagger_{k_i}(t_i)a_{m_i}(t_i')}=-iG^{0,c}_{k_i}(0^-)\,\delta_{k_im_i}=\langle n_{k_i}\rangle^{(0)}\delta_{k_im_i}$

![図 8](/posts/many-body-note-5/fig_8.png)

$\Longleftrightarrow\quad \underbrace{a_{n_i}(t_i)a^\dagger_{l_i}(t_i')}=iG^{0,c}_{n_i}(0^-)\,\delta_{n_il_i}=-\langle n_{l_i}\rangle^{(0)}\delta_{l_in_i}$

常に $t$ を $t'$ の前に置く：$t\to t'\Rightarrow a^\dagger a$；$t'\to t\Rightarrow aa^\dagger$。

1次の項は相互作用（頂点）を一つしか含まないので、実線の結び方は か のどちらかしかなく、 いずれも非伝播線である。

$$
\langle\eta_0|U^{(1)}_\alpha(t,t')|\eta_0\rangle=-\frac{i}{2\hbar}\int_{t'}^t dt_1\,e^{-\alpha|t_1|}\int_{-\infty}^{+\infty}dt_1'\,\delta(t_1-t_1')\sum_{klmn}\{\,\text{(a)}+\text{(b)}\,\},
$$

![図 9](/posts/many-body-note-5/fig_9.png)

これらはそれぞれ $\langle\eta_0|\mathcal T_\varepsilon\{a_k^\dagger(t_1)a_l^\dagger(t_1')a_m(t_1')a_n(t_1)\}|\eta_0\rangle$ の2通りの完全縮約に対応する： (a) $a_l^\dagger(t_1')$–$a_m(t_1')$、$a_k^\dagger(t_1)$–$a_n(t_1)$；(b) $a_k^\dagger(t_1)$–$a_m(t_1')$、$a_l^\dagger(t_1')$–$a_n(t_1)$。項ごとに計算する：

$$
\begin{aligned}
\sum_{mn}\text{(a)}&=\sum_{mn}\big(-iG^{0,c}_k(0^-)\delta_{nk}\big)\big(-iG^{0,c}_l(0^-)\delta_{ml}\big)v(kl;mn)=\big(-iG^{0,c}_k(0^-)\big)\big(-iG^{0,c}_l(0^-)\big)v(kl;lk),\\
\sum_{mn}\text{(b)}&=\sum_{mn}\big(-iG^{0,c}_k(0^-)\delta_{km}\big)\big(iG^{0,c}_l(0^-)\delta_{ln}\big)v(kl;kl)=\big(-iG^{0,c}_k(0^-)\big)\big(iG^{0,c}_l(0^-)\big)v(kl;kl).
\end{aligned}
$$

したがって

$$
\Rightarrow\ \langle\eta_0|U^{(1)}_\alpha(t,t')|\eta_0\rangle=-\frac{i}{2\hbar}\int_{t'}^t dt_1\,e^{-\alpha|t_1|}\int_{-\infty}^{+\infty}dt_1'\,\delta(t_1-t_1')\sum_{kl}\{\,\text{(a)}+\text{(b)}\,\},
$$

ここで (a)、(b) の線上の運動量は $\delta$ に従って $k,l$ に置き換えてある（(a) は上のループが $l$、下のループが $k$；(b) は左半円が $l$、右半円が $k$）。

**$n$ 個の頂点の数え上げ。**

$$
n\text{ vertices}\ \Rightarrow\ \begin{matrix}2n\ \text{out-going}\\ 2n\ \text{in-going}\end{matrix}
\ \overset{\text{in-out の組を一つ決める}}{\underset{\text{選び方 }2n\text{ 通り}}{\Longrightarrow}}\ \begin{matrix}2n-1\ \text{out-going}\\ 2n-1\ \text{in-going}\end{matrix}\ \Rightarrow\cdots
$$

$$
n\text{ vertices}\ \Rightarrow\ (2n)!\ \text{different graphs for the vacuum amplitude}.
$$

ただし、すべてを描いて計算する必要はない：後で運動量について和をとり、$t$ について積分するので、時間配置（time arrangement）だけが異なる図は実際には同じだからである。

**例 2** （2次の項の計算）

$$
\begin{aligned}\langle\eta_0|U^{(2)}_\alpha(t,t')|\eta_0\rangle=\frac{1}{2^2\,2!}\Big(-\frac{i}{\hbar}\Big)^2&\int_{t'}^t\!\!\cdots\!\int_{t'}^t dt_1dt_1'dt_2dt_2'\,e^{-\alpha(|t_1|+|t_2|)}\delta(t_1-t_1')\delta(t_2-t_2')\\
&\times\sum_{\substack{k_1l_1\\m_1n_1}}\sum_{\substack{k_2l_2\\m_2n_2}}v(k_1l_1;m_1n_1)\,v(k_2l_2;m_2n_2)\,\langle\eta_0|\mathcal T_\varepsilon\{(2)\}|\eta_0\rangle,\end{aligned}
$$

ここで $(2)=a^\dagger_{k_1}(t_1)a^\dagger_{l_1}(t_1')a_{m_1}(t_1')a_{n_1}(t_1)\,a^\dagger_{k_2}(t_2)a^\dagger_{l_2}(t_2')a_{m_2}(t_2')a_{n_2}(t_2)$ である。

**$\langle\eta_0|\mathcal T_\varepsilon\{(2)\}|\eta_0\rangle$ の全ペアリング。** 各 $a^\dagger$ はどれか一つの $a$ と縮約しなければならず、完全なペアリングは全部で $4!=24$ 通りある。 $(k_1m_1)$ で $a^\dagger_{k_1}$ と $a_{m_1}$ の縮約を表す： （原稿ではここは貼り付け画像で、括弧線の図で 1)–24) を列挙している。ここでは代わりに全ペアリングを列挙する。1)、2) は貼り付け画像と一致するが、それ以外の番号順は画像と同じとは限らない。）

$$
\begin{array}{lll}
1)\ (k_1m_1)(l_1n_1)(k_2m_2)(l_2n_2) & 2)\ (k_1m_1)(l_1n_1)(k_2n_2)(l_2m_2) & 3)\ (k_1m_1)(l_1m_2)(k_2n_1)(l_2n_2)\\
4)\ (k_1m_1)(l_1m_2)(k_2n_2)(l_2n_1) & 5)\ (k_1m_1)(l_1n_2)(k_2n_1)(l_2m_2) & 6)\ (k_1m_1)(l_1n_2)(k_2m_2)(l_2n_1)\\
7)\ (k_1n_1)(l_1m_1)(k_2m_2)(l_2n_2) & 8)\ (k_1n_1)(l_1m_1)(k_2n_2)(l_2m_2) & 9)\ (k_1n_1)(l_1m_2)(k_2m_1)(l_2n_2)\\
10)\ (k_1n_1)(l_1m_2)(k_2n_2)(l_2m_1) & 11)\ (k_1n_1)(l_1n_2)(k_2m_1)(l_2m_2) & 12)\ (k_1n_1)(l_1n_2)(k_2m_2)(l_2m_1)\\
13)\ (k_1m_2)(l_1m_1)(k_2n_1)(l_2n_2) & 14)\ (k_1m_2)(l_1m_1)(k_2n_2)(l_2n_1) & 15)\ (k_1m_2)(l_1n_1)(k_2m_1)(l_2n_2)\\
16)\ (k_1m_2)(l_1n_1)(k_2n_2)(l_2m_1) & 17)\ (k_1m_2)(l_1n_2)(k_2m_1)(l_2n_1) & 18)\ (k_1m_2)(l_1n_2)(k_2n_1)(l_2m_1)\\
19)\ (k_1n_2)(l_1m_1)(k_2n_1)(l_2m_2) & 20)\ (k_1n_2)(l_1m_1)(k_2m_2)(l_2n_1) & 21)\ (k_1n_2)(l_1n_1)(k_2m_1)(l_2m_2)\\
22)\ (k_1n_2)(l_1n_1)(k_2m_2)(l_2m_1) & 23)\ (k_1n_2)(l_1m_2)(k_2m_1)(l_2n_1) & 24)\ (k_1n_2)(l_1m_2)(k_2n_1)(l_2m_1)
\end{array}
$$

**ファインマン図への翻訳**（1)、2) を例に）：

![図 10](/posts/many-body-note-5/fig_10.png)

## 経路積分形式

**多体コヒーレント状態**は、単に1粒子コヒーレント状態の *積* である：

$$
{}|g\rangle=\prod_{i=1}^N|g_i\rangle .
$$

重なり（overlap）：

$$
\langle g|g'\rangle=\prod_i\Big(\frac{1+\vec\Omega_i\cdot\vec\Omega_i'}{2}\Big)^S e^{-iS\sum_i\psi[\Omega_i,\Omega_i']},
$$

単位の分解（i.d.、resolution of identity）：

$$
1=\int\prod_i\Big(\frac{2S+1}{4\pi}d\vec\Omega_i\Big)|g\rangle\langle g| .
$$

## 摂動論

$\phi^4$ 理論：

$$
\mathcal Z=\int_{\psi(\beta)=\zeta\psi(0)}D(\bar\psi,\psi)\,e^{-S[\bar\psi,\psi]},\qquad
S=-\int_0^\beta d\tau\,\big(\bar\psi\partial_\tau\psi-\hat H(\bar\psi,\psi)\big),
$$

$\hat H$ は相互作用を含んでいてもよい。

**1粒子伝播子。**

$$
U(q',t';q,t)=\int Dq\,e^{iS[q]},\qquad S[q]=\int\Big[\frac{m\dot q^2}{2}-V(q)\Big]dt .
$$

多粒子の場合への一般化： $\displaystyle S[\{q\}]=\int dt\Big[\sum_i\frac12m\dot q_i^2-V(q_1,\dots,q_N)\Big]$。

CMT（物性理論）：粒子は格子点 $i$ に「住んでいる」$\ \rightarrow\;$ 連続極限で場の理論（FT）へ。

**連続極限：** $q\to\phi$、$i\to\vec x$、$q_i(t)\to\phi(\vec x,t)$、$\displaystyle\sum_i\to\frac{1}{\delta^d}\int d^dx$（$\delta$：格子定数）。

- 運動エネルギー：$\displaystyle\sum_i\frac12m_i\dot q_i^2\ \xrightarrow{\ \text{2D}\ }\ \int d^2x\,\frac12\sigma\Big(\frac{\partial\phi}{\partial t}\Big)^2$、$\sigma\equiv\dfrac{m}{\delta^2}$（面密度）。

- ポテンシャルエネルギー $\to$ 1体、2体、……：$\displaystyle V=\sum_{\langle ij\rangle}\frac12h_{ij}q_iq_j+\cdots$、ここで次を用いる

$$
-2q_iq_j=\underbrace{(q_i-q_j)^2}_{\to\ \delta^2(\frac{d\phi}{dx})^2}-q_i^2-q_j^2 .
$$

$$
S[q]\xrightarrow{\text{continuum}}S[\phi]\equiv\int dt\int d^2x\,\mathcal L[\phi]=\int dt\int d^2x\Big\{\sigma\Big(\frac{d\phi}{dt}\Big)^2-\rho(\nabla\phi)^2+u\phi^2+\cdots\Big\},
$$

$\rho$、$u$ は $h_{ij}$、$\delta$ で決まる。$\rho\equiv\sigma c^2$ とおき、$\phi\equiv\phi/\sqrt\sigma$ とスケールし直すと

$$
\mathcal L[\phi]\ \text{contains}\ \Big(\frac{\partial\phi}{\partial t}\Big)^2-c^2(\nabla\phi)^2 .
$$

これは特殊相対論の作用と同一である。$c$ は速度の次元をもつ（位相速度）。

**ローレンツ不変性：** $c$ は光速の役割を果たし、ローレンツ不変性は理論に最初から組み込まれている。$c=1$ とすると

$$
S=\int d^dx\Big[\frac12(\partial\phi)^2+\frac{u_2}{2!}\phi^2+\frac{u_3}{3!}\phi^3+\frac{u_4}{4!}\phi^4+\cdots\Big],\qquad (\partial\phi)^2=(\partial_t\phi)^2-(\partial_x\phi)^2-\cdots .
$$

一般に作用は対称性に基づいて構成され、しばしば「**Landau 理論**」と呼ばれる $\hookrightarrow$ 対称性を用いて作用を構成する。

**例 3** （$\phi\to-\phi$ のもとでの不変性）

$$
S[\phi]=\int d^dx\Big[\frac12(\partial\phi)^2+\frac{u_2}{2}\phi^2+\frac{u_4}{4!}\phi^4+\cdots\Big],
$$

$\frac{u_4}{4!}\phi^4$：$\phi^4$ 理論。それより後の項は irrelevant である。

**Q：これらの理論はいつ有効か？** この場合は微視的なハミルトニアンから導出できる：

> **【適用条件】**
>
> 相関長 $\xi\gg$ 格子定数 $\delta$ —— これは相転移点で起こる。

**例 4**　 Ising 模型：少数派のドロップレット $\gg$ 格子間隔。

場の期待値 $\langle\phi(x_i)\phi(x_j)\cdots\rangle$（後で定義する）を計算するための一般的な形式に、いよいよたどり着こうとしている。

## Gauss 積分とウィックの定理

$$
I_N[A,\vec J]=\int d^N\vec x\,e^{-\frac12x^TAx+J\cdot x}=(2\pi)^{N/2}(\det A)^{-1/2}e^{\frac12J^TA^{-1}J}.
$$

期待値：確率分布を次のように定義する

$$
P(\vec x)=\frac{e^{-\frac12x^TAx}}{\int d^N\vec x\,e^{-\frac12x^TAx}},
$$

$$
\begin{aligned}
\langle x_{i_1}\cdots x_{i_n}\rangle&=\int d^N\vec x\,x_{i_1}\cdots x_{i_n}P(\vec x)
=\frac{\frac{\partial^n}{\partial J_{i_1}\cdots\partial J_{i_n}}\Big|_{J=0}\int d^N\vec x\,e^{-\frac12\vec x^TA\vec x+\vec J^T\vec x}}{\int d^N\vec x\,e^{-\frac12x^TAx}}\\
&=\Big(\frac{\partial^n}{\partial J_{i_1}\cdots\partial J_{i_n}}I[A,\vec J]\Big)\Big|_{J=0}\Big/I[A,0]
=\Big(\frac{\partial^n}{\partial J_{i_1}\cdots\partial J_{i_n}}e^{\frac12\vec J^TA^{-1}\vec J}\Big)\Big|_{J=0},
\end{aligned}
$$

$e^{\frac12\vec J^TA^{-1}\vec J}$ を Taylor 級数に展開する。指数部は $=\frac12(A^{-1})_{ij}J_iJ_j$ である。 ここで $(A^{-1})_{ij}=G_{ij}$ と定義する。 すると $e^{\frac12J^TA^{-1}J}$ の Taylor 級数のうち、生き残るのは一つの項だけである：

$$
\langle x_{i_1}\cdots\rangle=\frac{1}{(\frac n2)!\,2^{n/2}}\frac{\partial^n}{\partial J_{i_1}\cdots\partial J_{i_n}}G_{k_1k_2}\cdots G_{k_{n-1}k_n}J_{k_1}\cdots J_{k_n},
$$

$n$ 個の $J$ を得るには、$\frac n2$ 次まで展開する。

$k_1\cdots k_n$ について和をとるので、この項は $i$ のペアが $k$ のペアに対応づけられた項の和になる：

![図 11](/posts/many-body-note-5/fig_11.png)

$\Rightarrow$ 和の中には $G_{i_1i_{n-1}}G_{i_2i_3}G_{i_4i_n}$ のような項がある。では、それはいくつあるか？ペア内の入れ替え $\Rightarrow 2^{n/2}$；ペアの並べ替え $\Rightarrow(\frac n2)!$。

> **【ウィックの定理（Gauss 積分）】**
> 
> $$\langle x_{i_1}\cdots x_{i_n}\rangle_A=G_{i_1i_2}\cdots G_{i_{n-1}i_n}+\text{他のすべての可能なペアリング}=\sum_{\text{ペアリング}}G_{j_1j_2}\cdots G_{j_{n-1}j_n},$$
>
> 各ペアリングはちょうど一度ずつ現れる。
>

![図 12](/posts/many-body-note-5/fig_12.png)

*図中の表記：点 = 点、在上 = 上側、在下 = 下側、此时为 = このとき、尚无高阶 = まだ高次項なし*

**Gauss 汎関数積分。** $\{x_i\}\to\phi(\vec x)$、$A_{ij}\to A(\vec x,\vec x')$：

$$
\int D[\phi(\vec x)]\exp\Big[-\frac12\int dx\,dx'\,\phi(x)A(x,x')\phi(x')+\int dx\,J(x)\phi(x)\Big]
$$

$$
\propto(\det A)^{-1/2}\exp\Big[\frac12\int dx\,dx'\,J(x)A^{-1}(x,x')J(x')\Big],
$$

$A^{-1}(x,x')\equiv G(x,x')$：**グリーン関数**（Green function）。

> **【Gauss 理論のグリーン関数】**
> 
> $$G(x,x')=\langle\phi(x)\phi(x')\rangle,\qquad \int dx'\,A(x,x')A^{-1}(x',x'')=\delta(x-x'').$$
>

ウィックの定理を一般化して適用すると：

$$
\langle\phi(x_1)\cdots\phi(x_n)\rangle=\sum_{\text{ペアリング }\binom{1\ \cdots\ n}{j_1\cdots j_n}}G(x_{j_1},x_{j_2})\cdots G(x_{j_{n-1}},x_{j_n}).
$$

## 最も簡単な Gauss（自由スカラー）場の理論の GF

最も簡単な虚時間作用：

$$
S[\phi]=\int d^dx\Big[\frac12(\partial\phi)^2+\frac r2\phi^2\Big],\qquad
(\partial\phi)^2=\Big(\frac{\partial\phi}{\partial\tau}\Big)^2+\Big(\frac{\partial\phi}{\partial x}\Big)^2+\cdots\ \text{（Wick 回転後）},
$$

$d=D+1=$ 空間 $+$ 時間、$d^dx=d\tau\,d^Dx$。

> **【Euclid 的 QFT】**
>
> この理論において $\tau$ は空間座標と同じ役割を果たす：回転のもとで不変 $\Rightarrow$ $d$ 次元 Euclid 空間。 そのため虚時間作用の理論は Euclid 的 QFT と呼ばれる。

**F.T.（Fourier 変換）** $\displaystyle\phi(x)=\frac{1}{\sqrt{2\pi}}\int_{-\infty}^{+\infty}\phi(p)e^{ipx}dp$。

**例 5**

$$
\begin{aligned}
\int_{-\infty}^{+\infty}dx\Big(\frac{d\phi}{dx}\Big)^2&=\int_{-\infty}^{+\infty}dx\Big[\frac{d}{dx}\frac{1}{\sqrt{2\pi}}\int_{-\infty}^{+\infty}dp\,\phi(p)e^{ipx}\Big]^2\\
&=\int_{-\infty}^{+\infty}dx\Big[\frac{i}{\sqrt{2\pi}}\int_{-\infty}^{+\infty}dp\,\phi(p)\,p\,e^{ipx}\Big]^2\\
&=\int_{-\infty}^{+\infty}dx\Big(\frac{-1}{2\pi}\Big)\iint dp\,dp'\,\phi(p)\phi(p')\,pp'\,e^{ix(p+p')}\\
&=\int_{-\infty}^{+\infty}-\delta(p+p')\,dp\,dp'\,\phi(p)\phi(p')\,pp'\\
&=\int_{-\infty}^{+\infty}dp\,p^2\phi(p)\phi(-p).
\end{aligned}
$$

すると作用の F.T. は

$$
S[\phi]=\frac12\int d^dp\,\phi(\vec p)\,[p^2+r]\,\phi(-\vec p).
$$

2点相関関数は $\langle\phi(\vec p)\phi(-\vec p)\rangle_0=G(\vec p;-\vec p)$（Gauss 型）である。 定義により $G$ は逆演算子である：

> **【自由伝播子】**
> 
> $$G(\vec p,-\vec p)\equiv G(\vec p)=\frac{1}{p^2+r}.$$
>

実空間に Fourier 逆変換すると：

$$
G(\vec x,0)=G(\Delta\vec x)=\int\frac{d^dp}{(2\pi)^d}\frac{e^{-i\vec p\cdot\Delta\vec x}}{p^2+r},\qquad G(\vec p)=\int d^dx\,G(\Delta x)\,e^{i\vec p\cdot\Delta\vec x}.
$$

1次元：積分は簡単である：$p^2+r=(p+i\sqrt r)(p-i\sqrt r)$、

$$
G(x)=\int\frac{dp}{2\pi}\frac{e^{-ipx}}{(p+i\sqrt r)(p-i\sqrt r)}=\frac{e^{-\sqrt r|x|}}{2\sqrt r},\qquad \xi=\frac{1}{\sqrt r}\ \text{（相関長）}.
$$

パラメータ $r\to0$（質量を調整する）$\Rightarrow\xi\to\infty\Rightarrow$ 相転移。

**1次元。** $G_0(x,0)=G(x)\propto e^{-|x|/\xi}$、$r=\text{質量}\neq0$。 $r=\text{質量}=0$ のとき、$G_0(x)$ は $d=1$ または $2$ で発散する；

$$
G_0(x)=\frac{\Gamma\big(\frac{d-2}{2}\big)}{4\pi^{d/2}}|x|^{2-d},\qquad d>2 .
$$

## 摂動論

Gauss 理論 $\to$ 相互作用を無視した自由理論である。ここで $\phi^4/4!$ 項を加える：

$$
S=\int d^dx\Big\{\underbrace{\frac12\big[(\partial\phi)^2+r\phi^2\big]}_{S_0}+\underbrace{\frac{u}{4!}\phi^4}_{S_I}\Big\}.
$$

まず自由エネルギー $F=-T\ln\mathcal Z$ を考える：

$$
\mathcal Z=\int D[\phi]e^{-S_0-S_I}=\underbrace{\int D[\phi]e^{-S_0}}_{\mathcal Z_0}\cdot\underbrace{\frac{\int D[\phi]e^{-S_0-S_I}}{\int D[\phi]e^{-S_0}}}_{\langle e^{-S_I}\rangle_0}=\mathcal Z_0\langle e^{-S_I}\rangle_0 .
$$

$S_I=\int\frac{u}{4!}\phi^4d^dx$、

$$
\langle e^{-S_I}\rangle_0=\Big\langle1-S_I+\frac12S_I^2+\cdots\Big\rangle_0
=1-\frac{u}{4!}\int_r\langle\phi^4(r)\rangle_0+\frac12\Big(\frac{u}{4!}\Big)^2\int_r\int_{r'}\langle\phi^4(r)\phi^4(r')\rangle_0+\cdots
$$

各項はウィックの定理で計算できる。

**ウィックの定理。**

**例 6**　 $\langle\phi^3(r)\phi(r')\rangle\Rightarrow3\times$ $\Rightarrow3G(r-r)G(r'-r)=3G(0)G(r'-r)$。

![図 13](/posts/many-body-note-5/fig_13.png)

*図中の表記：一个 = 一つの、有 = ある、种 = 通り*

![図 14](/posts/many-body-note-5/fig_14.png)

![図 15](/posts/many-body-note-5/fig_15.png)

![図 16](/posts/many-body-note-5/fig_16.png)

*図中の表記：各项积分 = 各項の積分、换元 = 変数変換、质心积分给出 = 重心座標の積分から得られる*

**自由エネルギーの差を見てみよう：** $F_0$（Gauss の場合）と $F$（$\phi^4$）：

$$
\begin{aligned}
\delta F=F-F_0&=-T\ln\langle e^{-S_I}\rangle_0=-T\ln\Big(1-\langle S_I\rangle_0+\frac12\langle S_I^2\rangle_0+\cdots\Big),
\end{aligned}
$$

$\ln(1+\epsilon)=\epsilon-\frac{\epsilon^2}{2}+\frac{\epsilon^3}{3}-\cdots$ を用いると：

$$
\delta F=-T\Big[-\langle S_I\rangle_0+\frac12\underbrace{\big(\langle S_I^2\rangle_0-\langle S_I\rangle_0^2\big)}_{\equiv\langle S_I^2\rangle_c\ \text{(連結)}}+O(S_I^3)\Big],
$$

log をとると非連結な部分（disconnected pieces）が取り除かれる（平均部分を差し引く）。$\langle ABC\rangle_c=\langle\hat A\hat B\hat C\rangle$、$\hat A\equiv A-\langle A\rangle$。

> **【自由エネルギー】**
>
> $\delta F=$「すべての連結図の和」——「レプリカトリック」の計算によって証明できる。

物理的には、もし非連結図が消えなければ、自由エネルギーは $L^d$（体積）に比例せず、より高いべきに比例してしまう（非物理的。$F$ は示量変数である）。

**相関関数：** 摂動論（P.T.）も構成できる：

$$
\langle\mathcal O\rangle=\frac1{\mathcal Z}\int D[\phi]\,\mathcal O\,e^{-S_0}e^{-S_I}=\frac{\mathcal Z_0}{\mathcal Z}\langle\mathcal Oe^{-S_I}\rangle_0=\frac{\langle\mathcal Oe^{-S_I}\rangle_0}{\langle e^{-S_I}\rangle_0},
$$

展開： $\displaystyle\langle\mathcal O\rangle=\frac{\sum_{k=0}^\infty\frac1{k!}\langle\mathcal O(-S_I)^k\rangle_0}{\sum_{k=0}^\infty\frac1{k!}\langle(-S_I)^k\rangle_0}$。分子・分母ともにウィックの定理を用いる。

![図 17](/posts/many-body-note-5/fig_17.png)

*図中の表記：直连 = 直接つながる、处自收缩 = で自己縮約、所以 = したがって、将分母展开 = 分母を展開、其中 = ただし、与 = と*

![図 18](/posts/many-body-note-5/fig_18.png)

*図中の表記：各项 = 各項*

![図 19](/posts/many-body-note-5/fig_19.png)

*図中の表記：分子 = 分子、从 = から、出发 = 出発して、直连时 = 直接つながるとき、各自自收缩 = それぞれ自己縮約、种 = 通り、之间连两条线 = の間を2本の線で結ぶ、之间连四条线 = の間を4本の線で結ぶ、其余（外线经过顶点） = その他（外線が頂点を通る）、如果有 = もし…があれば、则一定有对应相同数目的 = 必ず同数の対応する…がある、从而整体从 = よって全体として…から、中消去 = の中で相殺される、将分母展开 = 分母を展開*

真空グラフとは、どの「外部」頂点（例えば $\phi(r_1)$、$\phi(r_2)$：積分されない $r$ の添字）ともつながっていない相互作用頂点を含むグラフである。

> **【リンククラスター定理】**
>
> 任意の相関関数の摂動展開における比 $\mathcal N/\mathcal D$ において、すべての真空グラフは $u$ の任意の次数まで相殺する。

4本の線がつながる頂点では $\int_r$ が積分される。そのような頂点が一つ現れるごとに、$u$ について1次高くなる。 したがって相関関数 $\langle\phi(r_1)\cdots\phi(r_n)\rangle$ への $k$ 次の寄与は、真空グラフを除くすべてのグラフの和である——$\mathcal N$ と $\mathcal D$ の両方を計算する必要はない。

![図 20](/posts/many-body-note-5/fig_20.png)

*図中の表記：下图中 = 下の図では、在上 = 上側、在下 = 下側、之后会被 = 後で…によって、消掉 = 消される*

ファインマン図の具体的な形を書き出してみる：

$24$  $\displaystyle=24\Big(-\frac{u}{4!}\Big)\int d^dr\,G_0(r_1-r)G_0(r_2-r)G_0(r_3-r)G_0(r_4-r)$、

各線は一つの $G_0$（自由伝播子）を表す。

$\displaystyle G_0(r_1-r_2)\int d^dr\,G_0(r_3-r)G_0(r_4-r)G_0(0)$

## 運動量空間ではどうなるか？ —— 運動量空間のダイアグラム

2点相関関数に戻ろう：

![図 21](/posts/many-body-note-5/fig_21.png)

![図 22](/posts/many-body-note-5/fig_22.png)

*図中の表記：到 = へ*

作用は $S_0[\phi]=\int d^dr\,\frac12\big[(\partial\phi)^2+r\phi^2\big]$。F.T. $\displaystyle\phi(r)=\int\frac{d^dp}{(2\pi)^d}\phi(p)e^{i\vec p\cdot\vec r}$。$S_0$ を $p$ 表示で書くと：

$$
S_0[\phi]=\int\frac12\frac{d^dp}{(2\pi)^d}\phi(-p)\phi(p)\underbrace{(p^2+r)}_{\text{運動量空間の GF}},
$$

> **【運動量空間の伝播子】**
> 
> $$G_0(p)=\langle\phi(p)\phi(-p)\rangle_0=\frac{1}{p^2+r}.$$
>

ダイアグラム： $\ \xrightarrow{\text{}\delta\text{ 関数による運動量保存を考慮}}\;$ 。 運動量保存は $\delta(p_1+p_2)\Rightarrow p_1=-p_2$ から来る。

同様に、作用の $\phi^4$ 部分も運動量空間で書ける：

$$
S_I=\frac{u}{4!}\int d^dr\,\phi^4(r)=\frac{u}{4!}\int d^dr\int\frac{d^dq_1}{(2\pi)^d}\frac{d^dq_2}{(2\pi)^d}\frac{d^dq_3}{(2\pi)^d}\frac{d^dq_4}{(2\pi)^d}\phi(q_1)\phi(q_2)\phi(q_3)\phi(q_4)\,e^{i(q_1+q_2+q_3+q_4)\cdot r},
$$

$$
\int d^dr\,e^{i(q_1+q_2+q_3+q_4)\cdot r}=(2\pi)^d\delta(q_1+q_2+q_3+q_4)\ \Rightarrow\ \text{頂点での保存則}.
$$

![図 23](/posts/many-body-note-5/fig_23.png)

*図中の表記：考虑 = 考える*

![図 24](/posts/many-body-note-5/fig_24.png)

*図中の表記：的 = の、又 = また、考虑 = 考える*

> **【運動量空間ダイアグラムの計算規則】**
>
> 1.  各線に特定の向きの運動量を割り当てる；
>
> 2.  内部頂点で全運動量の保存を課す；
>
> 3.  すべての内部運動量について積分する（積分の対象が点から線に変わる）。

ダイアグラムは実空間のファインマン図と同じである。

**例 7** （4点相関関数への2次の寄与）　 外点 $r_1,r_2$（上）、$r_3,r_4$（下）、二つの頂点 X$_r$、X$_{r'}$。寄与を一つ選ぶ、例えば 。 次に運動量空間のファインマン則を用いる：

![図 25](/posts/many-body-note-5/fig_25.png)

*図中の表記：带箭头的外线 = 矢印付きの外線、代表 = 表す、对此 = これに対して、对应的 = 対応する、作 = 行う*

$$
\begin{aligned}
&\propto u^2\,\underbrace{G_0(q_1)G_0(q_2)G_0(q_3)G_0(q_4)}_{\text{規則①：各線に運動量を一つ割り当てる}}\underbrace{\int\frac{d^dp_2}{(2\pi)^d}\int\frac{d^dp_4}{(2\pi)^d}G_0(p_2)G_0(p_4)}_{\text{規則②：各内線について積分}}\\
&\quad\times\underbrace{(2\pi)^d\delta(q_1+q_3+p_2+p_4)\times(2\pi)^d\delta(q_2+q_4-p_2-p_4)}_{\text{規則③：各内部頂点に運動量保存が一つ対応}}\\
&=u^2G_0(q_1)G_0(q_2)G_0(q_3)G_0(q_4)\,\delta(q_1+q_2+q_3+q_4)\int\frac{d^dp_2}{(2\pi)^d}G_0(p_2)G_0(q_2+q_4-p_2).
\end{aligned}
$$

対応するダイアグラム：

![図 26](/posts/many-body-note-5/fig_26.png)

図を描く段階で運動量保存を考慮しておくことができる。

## 第16講　平均場理論

1粒子の経路積分（P.I.）を思い出そう：

$$
U(x',t';x,t)=\int D[x(t'')]\,e^{\frac{i}{\hbar}S[\{x\}]},\qquad S[\{x\}]=\int\Big[\frac{m\dot x^2}{2}-V(x)\Big]dt=\int dt\,L(\dot x,x).
$$

$\Downarrow$ 近似なし $\Rightarrow$ 解くのが難しい $\Rightarrow$ 半古典的アプローチ。

## 鞍点近似

まず $\displaystyle I=\int_{-\infty}^{+\infty}dx\,e^{-Nf(x)}$ を考え、極限 $N\to\infty$ をとる。

![図 27](/posts/many-body-note-5/fig_27.png)

積分はピーク付近でのみ大きな寄与をもつ。$f(\bar x)$ 付近の関数の振る舞いに注目する：$f'(\bar x)=0$、$f''(\bar x)>0$。

> **【鞍点近似】**
> 
> $$I=\int_{-\infty}^{+\infty}dx\,e^{-N[f(\bar x)+\frac12f''(\bar x)(x-\bar x)^2+\cdots]}\simeq e^{-Nf(\bar x)}\sqrt{\frac{2\pi}{Nf''(\bar x)}},$$
>
> 指数の2次の項は Gauss 積分である。
>

$e^{-Nf(\bar x)}$：興味なし；$\sqrt{2\pi/(Nf''(\bar x))}$：興味深い。

**経路積分に戻る。** $\displaystyle S=\int\Big[\frac{m\dot x^2}{2}+V(x)\Big]dt$ $\leftarrow$ 変数が $x$ から経路 $\{x(t'')\}$ に変わる。

最小値は変分 $\delta S=0$ で求まる $\Rightarrow$ 主要な寄与をする経路、EOM：$m\ddot x=V'(x)$。 $\ddot x=0$ とおくと $\Rightarrow$ 平衡値：$x=\bar x$（平均値、時間に依存しない）。

## $\phi^4$ 理論

次に $\phi^4$ 理論を考える：

$$
S[\phi]=\int d^dx\Big\{\frac12\big[(\partial\phi)^2+r\phi^2\big]+\frac{u}{4!}\phi^4\Big\}.
$$

同様に $\delta S=0\Rightarrow$ $\phi$ の EOM が求まり、$\phi$ のその配位が主要な寄与を与える $\to$ 同様に $\partial\phi=0$、すなわち $\phi(x)=\phi_0$ は時空に依存しないとおく。$(\partial\phi)^2$ は作用を増やすからである $\Rightarrow$ **平均場理論**（mean-field theory）。 したがってラグランジアン密度は

$$
\mathcal L=\frac r2\phi^2+\frac{u}{4!}\phi^4\qquad\text{（}\partial\phi\text{ 項なし）}.
$$

> **【平均場の真空】**
>
> $\delta S=0$ の解が系の「真空」状態を与える：$\phi=\bar\phi=v$。 ここで $\bar\phi$ は 0 である必要はなく、そのとき**自発的対称性の破れ**（spontaneous symmetry breaking）が起こる。

小さな摂動を考えてゆらぎを取り入れる：$\phi\to v+\phi'$。（平均場の上に摂動を加える）

![図 28](/posts/many-body-note-5/fig_28.png)

## 参考文献

1. Wolfgang Nolting. *Fundamentals of Many-body Physics: Principles and Methods*. Berlin: Springer, 2009. Ch. 5 (Perturbation theory, T = 0).
2. Roger Melko. PHYS 733 – Quantum Many-Body Physics (Winter 2016). Lecture recordings, Perimeter Institute, PIRSA C15078.
3. Michael E. Peskin, Daniel V. Schroeder. *An Introduction to Quantum Field Theory*. Addison-Wesley, 1995.
