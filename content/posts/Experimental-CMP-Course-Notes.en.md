---
title: "😪\"Selected Topics in Experimental Condensed Matter Physics\" Course Notes"
date: 2021-12-11T17:02:14+08:00
draft: false
math: true
tags: ["Experimental Condensed Matter", "Transport", "Solid State Physics", "Handwritten Notes"]
categories: ["Physics Notes"]
---

Here are my notes for a well-known course in the THU Physics Department, Prof. Yayu Wang's "Selected Topics in Experimental Condensed Matter Physics". These notes mainly cover the first half of the semester (I dropped the course and ran after it cost me 6 points on my overall grade, so there probably won't be a write-up of the second half～ maybe I'll post it next year on my second attempt?)
"Selected Topics in Experimental Condensed Matter Physics" is an excellent course that Prof. Yayu Wang offers to students who have taken solid-state physics and aspire to work in condensed matter! The first half of the semester mainly covers:

<!--more-->

+ Basic properties of solid materials: resistivity, magnetic susceptibility, specific heat, and how to measure them experimentally

+ Transport phenomena in solids: thermal conduction, electrical conduction, thermoelectric effects, and their experimental measurement

+ Metal-insulator transitions within and beyond the framework of band theory (MIT, i.e. Metal-Insulator Transition); the latter include the Mott mechanism (electron-electron interaction), the Anderson mechanism (disorder), and the Peierls & Jahn-Teller instability (electron-phonon coupling), together with plenty of experimental data analysis

+ Low-dimensional systems: up to the midterm, this covered surface reconstruction, MBE and STM. After that come the whole series of quantum Hall effects (integer / fractional), and even lower-dimensional quantum systems such as the Luttinger Liquid and the Quantum dot.

All in all, Prof. Yayu Wang's course is extremely rich and covers most of experimental condensed matter physics; even students and faculty who do theory can pick up a lot of useful condensed-matter knowledge from it. I give it my highest praise!

Of course, what follows are crash notes I crammed together right before the midterm. They cannot possibly cover every detail of the lectures, and I would not dare claim they capture the essence; they are only my subjective summary of what I learned in this course, so please do not judge Prof. Yayu Wang's actual teaching by the content of these notes (

Just read them for fun, everyone～

**Handwritten original (PDF):** [expcm_course_handwritten.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/expcm_course/expcm_course_handwritten.pdf)

**LaTeX typeset version (PDF):** [expcm_course_latex.pdf](https://github.com/OkongOyangO/zhihu-handwritten-notes/blob/main/expcm_course/expcm_course_latex.pdf)

> Originally published on Zhihu (in Chinese): <https://zhuanlan.zhihu.com/p/444076517>

---

## 1　Normal metal at low $T$

![Figure 1](/posts/experimental-cmp-course-notes/fig_1.png)

- $\rho_{\text{residual}}$: impurity scattering etc. **(Kondo Effect)** (Superconductivity);  
  $\rho_{\text{el-ph}}$: Bloch $T^5$ law (low temperature), $\propto T$ (high temperature);  
  $\rho_{\text{el-el}}$: $T^2$ law.

- **Pauli Paramagnetism**: $M\sim\mu_B B\,\mathrm{DOS}(\varepsilon_{\mathrm F})$.

- Electronic specific heat $+$ phonon specific heat: $c_v\sim\gamma T+\beta T^3$. Only a fraction $\sim k_{\mathrm B}T/E_F$ contributes; each contributing electron gives $+\tfrac32 k$.

![Figure 2](/posts/experimental-cmp-course-notes/fig_2.png)

------------------------------------------------------------------------

## Drude Model

Correct: $\sigma=\dfrac{ne^2\tau}{m}$, $R_H=\dfrac{1}{ne}$, Wiedemann–Franz Law.

\[8pt\] Wrong: $\chi$, $c_v=\text{Const}$.

## Sommerfeld Model ($+$QM, Fermi Statistics)

$$
c_v=\frac{\pi^2k_{\mathrm B}}{3}(k_{\mathrm B}T)\,D(\varepsilon_{\mathrm F})=\gamma T
$$

## Landau Fermi-Liquid Theory (Landau’s FL Theory)

Charge / spin / $k$ unchanged. Add the interaction:

$$
\left\{\begin{array}{l} \text{effective mass } m^* \text{ changes; qp: dressed } e^-\\ \text{effective } f \text{ function} \end{array}\right.
$$

The mass changes only quantitatively, not qualitatively:

$$
\begin{aligned} c_v&=\frac13\frac{mk_F}{\hbar^2}k_{\mathrm B}^2T &&\longrightarrow & c_v&=\frac13\frac{m^*k_F}{\hbar^2}k_{\mathrm B}^2T,\\ \chi&=\frac{mk_F}{\hbar^2\pi^2}\mu_B^2 &&\longrightarrow & \chi&=\frac{m^*k_F}{\hbar^2\pi^2}\frac{1}{1+F_0^a}\mu_B^2 . \end{aligned}
$$

> **[Wilson Ratio]**
> 
> $$R_W=\frac{\pi^2k_{\mathrm B}^2}{3\mu_B^2}\frac{\chi}{\gamma}=\frac{1}{1+F_0^a}$$
>
> Eliminating $m^*$ proves that the interaction exists.
>

## Bloch’s Band Theory

**Nearly Free Electron**; **Tight Binding**.

e.g. good metal; e.g. bad metal.

Al, Cu; partially filled $d,f$ band.

## Lattice Vibration – Phonon

Optical phonons: changing dipole, interacting with light.

$$
U_{\rm ph}=\sum_{q,n}\Big(\frac12+\frac{1}{e^{\hbar\omega_n(q)/kT}-1}\Big)\hbar\omega_n(q), \qquad \text{Debye: }T\to0,\ c_v\propto T^3 .
$$

## Experimental Measurement of $c_v$ (Calorimeter)

$$
\left\{\begin{array}{l} \text{Adiabatic}\\ \text{Relaxation time}\quad \Delta T=\Delta T_0\,e^{-t/\tau},\quad \tau=C_v/K\ \ \text{requires known } K\\ \text{Membrane} \end{array}\right.
$$

## Anharmonic Terms

1⃝ phonon–phonon interaction: phonon thermal conductivity $\kappa\sim c_v\cdot\bar\lambda\cdot v$; without interactions $\bar\lambda\to\infty$.

2⃝ Thermal expansion: $\alpha\sim c_v$. Measurement: dilatometry.  
$\alpha=0$ material: ZrW$_2$O$_8$.

## 2　Transport Properties

$$
\vec J=\mathbb L\cdot\vec F
$$

## Electrical Transport

4-terminal / 6-terminal measurement; ac lock-in method. $\sigma=ne^2\tau/m=ne\mu$.

#### Semiclassical EOM + Relaxation time Approx.

$$
\left.\begin{aligned} &\vec v=\frac1\hbar\nabla_k\varepsilon(\vec k),\qquad \vec F=\hbar\frac{\mathrm d\vec k}{\mathrm dt}\\ &\Big(\frac{\mathrm d\,\delta\vec k}{\mathrm dt}\Big)_{\rm Relax}=-\frac{\delta\vec k}{\tau} \end{aligned}\right\} \ \Longrightarrow\ \text{Displacement of Fermi Sea}
$$

Displacement of Fermi Sea: $\delta\vec k=e\vec E\tau/\hbar$.

#### Boltzmann transport eqn.

$$
\frac{\partial f}{\partial t}=-\vec v_k\cdot\nabla f-\dot{\vec k}\cdot\nabla_k f-\frac{f_k-f_k^0}{\tau}, \qquad \text{steady state: }\ \frac{\partial f}{\partial t}=0 .
$$

$$
\vec J=\overleftrightarrow{\sigma}\cdot\vec E,\qquad \overleftrightarrow{\sigma}=\frac{1}{4\pi^3}\frac{e^2\tau}{\hbar}\int\frac{\vec v_k\vec v_k\,\mathrm dS_F}{v_k} \ \longrightarrow\ \frac{ne^2\tau}{m}\quad(\text{isotropic FS}).
$$

$$
\frac1\tau=\frac1{\tau_1}+\cdots\ \Rightarrow\ \rho=\rho_1+\cdots
$$

#### $e^-$–impurity

Present at 0 K; positively correlated with the doping concentration.

#### $e^-$–phonon

High temperature: $\rho\propto T$; low temperature: $\rho\propto T^5$ (Bloch $T^5$ law).

$$
\frac{1}{\tau(\vec k)}=\frac{3}{(2\pi)^4}\frac{\pi}{Nmc^2}k_F^2\Big(\frac{\mathrm dE}{\mathrm dk}\Big)^{-1} \int\Big|\hat e\cdot\frac{\vec I_{kk'}}{|k_F'-k_F|}\Big|^2 n(k_F'-k_F)\,\omega(k_F'-k_F)\,(1-\cos\eta)\sin\eta\,\mathrm d\eta
$$

$$
\frac1\tau\propto\int n(\vec q)\,\omega(\vec q)\,(1-\cos\eta)\sin\eta\,\mathrm d\eta,\qquad \eta\text{: scattering angle}
$$

High temperature: $n(k_F'-k_F)=\dfrac{k_{\mathrm B}T}{\hbar\omega}$, hence $1/\tau\propto T$.

Low temperature: only small angles, $1-\cos\eta\approx\dfrac{\eta^2}{2}$, $\sin\eta\approx\eta$, $\omega\approx ck_F\eta$, $\bar n\approx e^{-\hbar\omega/kT}$; changing the integration variable $\Rightarrow\ 1/\tau\propto T^5$.

#### $e^-$–$e^-$

$\dfrac1\tau\sim\Big(\dfrac{k_{\mathrm B}T}{E_F}\Big)^2\propto T^2$: a transport signature of Landau FL.

------------------------------------------------------------------------

## Thermal Transport

$$
J_Q=\kappa(-\nabla T)
$$

It can come from $e^-$, phonons, and any excitation that can carry heat, so it is more complicated than electrical conduction.

#### Electronic Thermal Conduction (Drude)

![Figure 3](/posts/experimental-cmp-course-notes/fig_3.png)

$$
\begin{aligned} J_Q&=\tfrac12 nv_x\big[\varepsilon(T_{x-v\tau})-\varepsilon(T_{x+v\tau})\big]\\ &=\tfrac12 nv_x\,\frac{\mathrm d\varepsilon}{\mathrm dT}\,\frac{\mathrm dT}{\mathrm dx}\,(-2v_x\tau)\\ &=v_x^2\tau c_v\,(-\nabla T_x)\\ &=\tfrac13 v^2\tau c_v\,(-\nabla T_x),\qquad \kappa=\tfrac13 v^2\tau c_v=\tfrac13 c_v\cdot v\cdot l . \end{aligned}
$$

where $c_v=n\,\mathrm d\varepsilon/\mathrm dT$ is the specific heat per unit volume.

Problem with the derivation: it assumes $v_x$ is the same everywhere, but in fact $v_x$ has a distribution $\to$ balance between electric field / temperature difference.

$$
\begin{aligned} \text{conductivity: }\ \overleftrightarrow{\sigma}&=\frac{1}{4\pi^3}\frac{e^2\tau}{\hbar}\int\frac{\vec v_k\vec v_k\,\mathrm dS_F}{v_k},\\ \text{thermal conductivity: }\ \overleftrightarrow{\kappa}&=\frac{\pi^2k_{\mathrm B}}{3}k_{\mathrm B}T\,\frac{1}{4\pi^3}\frac{\tau}{\hbar}\int\frac{\vec v_k\vec v_k\,\mathrm dS_F}{v_k} \ \Rightarrow\ \kappa=\frac{\pi^2k_{\mathrm B}^2}{3e^2}T\sigma . \end{aligned}
$$

> **[Wiedemann–Franz Law]**
> 
> $$\frac{\kappa}{\sigma T}=\frac{\pi^2}{3}\frac{k_{\mathrm B}^2}{e^2}=L_0\quad(\text{Lorentz number})$$
>

WF Law (both are electronic transport): $\tau$ is the relaxation time arising from interactions with other factors, which sets the range of effective momentum exchange.

Good Metal: good agreement, which shows that $\kappa_{e^-}\gg\kappa_{\rm phonon}$, because $v_{e^-}\gg v_{\rm phonon}$.

## Thermoelectrical Transport

Correction to the $\kappa_e$ argument: initially, where $T$ is larger, $v_x$ is larger $\Rightarrow$ net $e^-$ current $\Rightarrow$ charge accumulates until $\mu_{\text{electrochemical}}=\mu-eEx$ balances.

#### Thermoelectric EMF (Thermopower) (Seebeck coeff.)

$S=E/\nabla T$.

$$
\begin{aligned} \text{Drude Model: }\quad v_T&=\tfrac12\big(v_x(x-v\tau)-v_x(x+v\tau)\big)\\ &=\tfrac{1}{3m}\tau(-\nabla T)\,c_v/n,\\ v_x&=\vec E e\tau/m . \end{aligned}
$$

In equilibrium $J_e=0$:

$$
S=E/\nabla T=c_v/3ne .
$$

Free electron gas:

$$
c_v=\frac{\pi^2}{2}n\Big(\frac{k_{\mathrm B}T}{\varepsilon_{\mathrm F}}\Big)k_{\mathrm B},\qquad S=\frac{\pi^2}{6}\Big(\frac{k_{\mathrm B}T}{\varepsilon_{\mathrm F}}\Big)\frac{k_{\mathrm B}}{e}.
$$

**Average heat capacity carried per electron (near the Fermi surface / total).**

#### Peltier effect

(Heat current carried by an electric current, $\nabla T=0$): $J_Q=\Pi J_e$.

#### Kelvin relation

$\Pi=TS$.

#### Applications

1⃝ Waste-heat power generation ($\nabla T\to J_e$), low efficiency.

$$
\text{Figure of Merit}\quad ZT=\frac{\sigma S^2T}{\kappa}\quad\text{positively correlated with efficiency.}
$$

(a) insulator: $\sigma\to0$; (b) Good Metal: $ZT=S^2/L_0$.

$$
\left\{\begin{array}{l} \text{maximize } \sigma S^2\ \to\ \text{heavily doped narrow bandgap semiconductor with } n\sim10^{19}\text{--}10^{20}/\text{cm}^3\\ \text{minimize } \kappa \end{array}\right.
$$

2⃝ Refrigeration ($J_e\to J_Q$).

------------------------------------------------------------------------

#### Formal Thermo-electric transport equation

$$
\begin{pmatrix}J_e\\ J_Q\end{pmatrix}= \begin{pmatrix}T_{11}&T_{12}\\ T_{21}&T_{22}\end{pmatrix} \begin{pmatrix}E\\ -\nabla T\end{pmatrix}
$$

$$
\left\{\begin{array}{lll} \text{\textcircled{\scriptsize 1} with } E \text{, no } \nabla T, & J_e=\sigma E & \Rightarrow\ T_{11}=\sigma\\ \text{\textcircled{\scriptsize 2} no } J_e,\ \text{Seebeck coeff} & S=E/\nabla T & \Rightarrow\ T_{12}=\sigma S\\ \text{\textcircled{\scriptsize 3} no } \nabla T,\ \text{Peltier eff} & \Pi=J_Q/J_e & \Rightarrow\ T_{21}=\sigma\Pi\\ \text{\textcircled{\scriptsize 4} with } \nabla T \text{, no } J_e, & J_Q=\kappa(-\nabla T) & \Rightarrow\ T_{22}=\kappa+\sigma S\Pi\approx\kappa \end{array}\right.
$$

------------------------------------------------------------------------

## 3　MIT (Metal Insulator Transition)

#### MIT within Band Theory

1⃝ Doping; 2⃝ Pressure (Wilson Transition).  
TB Model: Band Width $W\sim2zt$.  
Goal: Metallic Hydrogen (or hydrides).

#### MIT beyond Band theory

- Mott insulator (Strong $e^-$–$e^-$ repulsion)

- Anderson Localization (Disorder)

- Peierls and Jahn–Teller instability (Strong el-ph coupling)

## 3.1　Mott Insulator

Intuition: **NiO Puzzle**

![Figure 4](/posts/experimental-cmp-course-notes/fig_4.png)

------------------------------------------------------------------------

#### Mott’s gedanken expr.

lattice const $a\to\infty$, NiO $\to$ Insulator?

$$
\begin{array}{ccl} a\nearrow\quad \text{hopping integral } t\searrow & W\searrow & \Rightarrow\ \text{but hopping can still gain K}\\ \Updownarrow & & \quad\text{(}\boxed{\text{no competing factor}}\text{; just a narrowed half-filled band)}\\ \text{Kinetic Energy Gain}\searrow & & \end{array}
$$

#### The Competing Factor: $e^-$–$e^-$ Coulomb Repulsion

good metal $\to$ **Screening** $\to$ weak $e^-$–$e^-$ repulsion;  
$\searrow$ Yukawa (short-range) Potential.

#### Thomas–Fermi’s theory of screening

![Figure 5](/posts/experimental-cmp-course-notes/fig_5.png)

$$
\begin{gathered} \nabla^2(\delta\Phi)=-4\pi e\,\delta n=4\pi e^2D(\varepsilon_{\mathrm F})\,\delta\Phi\\ \Rightarrow\ \nabla^2\delta\Phi=k^2\delta\Phi\ \Rightarrow\ \delta\Phi=\frac{e^2}{r}e^{-kr} \end{gathered}
$$

Equation (**Thomas–Fermi Screening Length**):

$$
\lambda\sim1/k\sim n^{-1/6}\sim d^{1/2}\ \ll a .
$$

Good Metal.

------------------------------------------------------------------------

#### $e^-$–$e^-$ Coulomb Interaction

![Figure 6](/posts/experimental-cmp-course-notes/fig_6.png)

$d>d_c$: Metal $\to$ Insulator.

------------------------------------------------------------------------

## 3.2　Hubbard Model

$$
H=-t\sum_{\langle i,j\rangle,\sigma}c_{i\sigma}^\dagger c_{j\sigma}+U\sum_i n_{i\uparrow}n_{i\downarrow}
$$

$W\sim2zt$.

![Figure 7](/posts/experimental-cmp-course-notes/fig_7.png)

*Labels: 半满 = half filling.*

![Figure 8](/posts/experimental-cmp-course-notes/fig_8.png)

$$
E_g\sim U-W\sim U-2zt .
$$

e.g. transition-metal oxides, ABO$_3$ structure.

ABO$_3$: A at the corners, B at the body center, O at the face centers.

------------------------------------------------------------------------

## 3.3　Mott Insulator vs Charge-transfer Insulator

$E_g$ depends on the band of the O-atom $p$-orbitals.  
Charge-transfer: $\boxed{d\text{-}p\ \text{close}\to\text{hybridized}}$weak onsite Coulomb repulsion $\ \Downarrow\Downarrow\;$ small gap.

![Figure 9](/posts/experimental-cmp-course-notes/fig_9.png)

Atomic number $\searrow$, ionic radius $\nearrow$, closer to a cube;  
O–Ni–O bond angle approaches $\pi$, overlap $\nearrow$, $W\nearrow$;  
$E_g\searrow$, $T_c\searrow$.

**Sharp transition:** it is not caused by $E_g$ shrinking ($E_g>0$) and thereby enhancing thermal excitation; rather, larger $T$ makes O–Ni–O straighter and the overlap larger, so that $E_g<0$ drives the system into the metallic state.

## 3.4　Filling controlled Mott MIT

Doping YTiO$_3$ with Ca (Y$^{3+}$, Ca$^{2+}$) introduces holes and reduces $U$; Gap $\sim U-2zt\searrow$, so that I $\to$ M occurs. **(No need to dope that much (?))**

- LaTiO$_3$ onsite repulsion $U< U(\text{YTiO}_3)$.

- Sr$^{2+}$ doped into LaTiO$_3$: Sr$^{2+}$ introduces 1 hole, similar to the above; O$^{2-}$ introduces 2 holes.

Doped MIT $\to$ shows $\rho\sim\rho_0+AT^2$.

------------------------------------------------------------------------

## 3.5　Long range AF order

$\to$ virtual hopping $\to$ 2nd-order perturbation.  
Ferromagnetic order: NN spins are parallel, so virtual hopping cannot occur.

$$
\Delta E\sim-\frac{t^2}{U}=\frac{|\langle\varphi_1|V|\varphi_2\rangle|^2}{\varepsilon_1-\varepsilon_2}
$$

#### Slater Insulator

![Figure 10](/posts/experimental-cmp-course-notes/fig_10.png)

*Labels: 势能周期也变为 = the period of the potential also becomes, 打开 = opens, 不一定要较大 = need not be large.*

#### Wigner Crystal

$$
\text{Coulomb energy}\sim\frac{e^2}{r_0}\qquad\longleftrightarrow\qquad \text{Kinetic energy}\sim\frac{\hbar^2}{mr_0^2}
$$

**Similar to Mott: both are a competition between $E_p$ and $E_k$: larger $\Delta E_p$ $\to$ Insulator; larger $\Delta E_k$ $\to$ Metal.**

But a Wigner Crystal is hard to realize; placing $e^-$ on liquid He-superfluid makes it easy, **because it is Clean**

------------------------------------------------------------------------

## 3.6　Anderson Localization induced MIT

Intuition: **Spin Diffusion Problem**

ESR (Electron Spin Resonance, similar to nuclear magnetic resonance): Zeeman Splitting $\to\Delta E=g_s\mu_B B\to$ absorption spectrum.  
It needs unpaired $e^-$; nuclei are intrinsically unpaired $\to$ NMR is more widely used.

relaxation time of spin donor: experiment $\gg$ theory.

$$
\begin{array}{ccc} \text{spin site energy } \varepsilon_j\to\text{randomness} & & \text{NN spin interaction}\\ \uparrow & & \downarrow\\ \text{from the random distribution of NN spins} & & \text{spin diffusion} \end{array}
$$

------------------------------------------------------------------------

#### Anderson model $=$ random Hubbard Model

$$
\text{Parameter}\quad \delta=V/W\qquad \begin{array}{ll} \delta\ll1 & \text{delocalized}\\ \delta>1 & \text{Strong Localization, Strong Randomness} \end{array}
$$

$V$: variance of the energy levels; $W$: bandwidth.

#### Concrete Explanation: Thouless’s Perturbative Argument

First-order perturbation:

$$
{}|n\rangle=|n^0\rangle+\boxed{\sum|k^0\rangle\frac{\langle k^0|T|n^0\rangle}{E_n^0-E_k^0}} \sim\frac tV\sim\frac WV\sim\frac1\delta .
$$

The larger it is, the more delocalized.

![Figure 11](/posts/experimental-cmp-course-notes/fig_11.png)

*Labels: 大 = large, 小 = small.*

$\delta\nearrow$, Random $\nearrow$, Localize $\nearrow$.  
$|\psi|^2$ forms paths, showing sites with similar $\varepsilon_j$.

$\varepsilon_F$ inside the extended states $\to$ **Metal** / inside the localized states $\to$ Insulator. **Localized states do not conduct.**

- $\alpha$ particles bombarding LuRh$_4$B$_4$ $\to$ intensity $\nearrow$ $\to$ Random $\nearrow$ $\to$ shifts the Mobility Edge.

- Au Doping Ge$_{1-x}$Au$_x$ $\to$ Doping $\nearrow$ $\to$ $\varepsilon_F\nearrow$ $\to$ I $\to$ M.

Two problems remain: 1⃝ minimum conductivity (Mott) **Discontinuous**; 2⃝ dimensionality.

------------------------------------------------------------------------

1⃝ Mean free path $l>a$, hence a $\sigma_{\min}$ $\Rightarrow$ Abrupt transition, contradicting experiment.

2⃝ **Scaling Theory**. Assumptions: $B=0$, no SOC.

$$
\begin{gathered} \text{dimensionless}\quad g(L)=G(L)/G_0,\\ \text{scaling function}\quad \beta(g)=\frac{\mathrm d(\ln g)}{\mathrm d(\ln L)} . \end{gathered}
$$

![Figure 12](/posts/experimental-cmp-course-notes/fig_12.png)

Strong Localized Regime: $G(L)=G'e^{-L/\xi}$.

"$d\le2$: no metallic state; any disorder makes it an Insulator, no MIT";  
"$d=3$: the transition is continuous", contradicting Mott’s minimum conductivity.

$L$ and the spatial extent of the wave function $\to$ conductance:

![Figure 13](/posts/experimental-cmp-course-notes/fig_13.png)

------------------------------------------------------------------------

## 3.7　Weak Localization

Mean free path $l\gg$ lattice constant $a\sim1/k_F$; $l$ is related to disorder.

$$
\text{Perturbative Parameter}\quad \gamma=\frac{1}{k_Fl}\ll1,\qquad \sigma=\sigma_0+\underline{\underline{\delta\sigma}}\quad{\text{disorder induced}}
$$

$$
\frac{\delta\sigma}{\sigma}=-\gamma_d \begin{cases} (\tau_\phi/\tau)^{1/2} & d=1\\ \gamma\ln(\tau_\phi/\tau) & d=2\\ \gamma^2(\tau_\phi/\tau)^{-1/2} & d=3 \end{cases} \qquad \begin{array}{l} \text{inelastic}\to\tau_\phi\\ \text{elastic}\to\tau \end{array} \ \Rightarrow\ \tau_\phi/\tau>1
$$

$$
\tau_\phi/\tau\sim\Big(\frac1T\Big)^\eta,\qquad T\searrow\ \tau_\phi\nearrow,\qquad \eta\ \text{depends on the decoherence mechanism}.
$$

$d\nearrow$, **self crossing loops** $\searrow$; self crossing loop $\to$ localized state more favorable.

$d=1$; $T\to0$; strongly insulating tendency.

$d=2$; $T\to0$; weakly insulating tendency.

$d=3$; $T\to0$; vanishes (because there are fewer self crossing loops).

Anderson Localization also exists for waves in general.

------------------------------------------------------------------------

## 3.8　Lattice Distortion

#### Peierls Effect

$a\to2a$ is <u>more stable</u>: a gap opens at half filling $\to$ an Insulator forms.  
Kinetic Gain $\sim u^2\ln u$ / elastic $u^2$ (small $u\sim\delta a/a$ is more stable).

**Charge Density Wave** ($|\psi|^2$ becomes periodic)  
$\downarrow$ a new period such as $2a$ appears.  
A distortion at arbitrary $k_F$ $\to$ can form a lattice distortion of arbitrary period.

#### Mechanism for lattice distortion

Driving Force of Peierls transition $\to$ el-ph coupling.  
1D "Fermi Sea" $\to$ "Fermi String": Only $k_{\rm ph}\sim2k_F$ couples strongly to electrons.

#### Kohn Anomaly & phonon Softening

![Figure 14](/posts/experimental-cmp-course-notes/fig_14.png)

$$
\text{el-ph}\to\text{CDW gap at }\pm k_F,\qquad T_p=\frac{\Delta(0)}{1.76\,k_{\mathrm B}},\quad \Delta(0)\ \text{gap}.
$$

**Dispersion relation of the new quasiparticle from electron-phonon coupling.**

**CDW:** 1⃝ 1D; 2⃝ metal before transition; 3⃝ strong el-ph coupling, soft lattice.

------------------------------------------------------------------------

TTF-TCNQ: organic conductor.

$$
\text{neutron}\ \left\{\begin{array}{l} \text{elastic}\to\text{lattice structure}\\ \text{inelastic}\to\text{Dispersion Relation of phonon} \end{array}\right.
$$

------------------------------------------------------------------------

## 3.9　Quasi 1D Material & Nesting

Nesting $\leftarrow$ **Parallel Fermi Surface**:  
$\vec k_0$ can excite electrons on an entire sheet onto another FS  
$\downarrow$  
Strong el-ph coupling $\to$ CDW.

![Figure 15](/posts/experimental-cmp-course-notes/fig_15.png)

NbSe$_3$ has 3 CDWs, destroyed one by one as $T$ changes.

![Figure 16](/posts/experimental-cmp-course-notes/fig_16.png)

*Labels: 不太明显的 = not very pronounced.*

------------------------------------------------------------------------

## 3.10　The Jahn–Teller Thm

Nonlinear degenerate molecules are unstable.

![Figure 17](/posts/experimental-cmp-course-notes/fig_17.png)

*Labels: 排斥大 = strong repulsion, 排斥小 = weak repulsion.*

![Figure 18](/posts/experimental-cmp-course-notes/fig_18.png)

*Labels: 引入电子，改变 = introduce electrons, changing, 有 = there is.*

------------------------------------------------------------------------

#### Lattice MIT

$\left\{\begin{array}{l}\text{CDW}\\ \text{JT}\end{array}\right.$lattice distortion

## 4　Low-dimensional Systems

quasi-2D, 2D, quasi-1D, 1D, 0D.

$$
\text{dimensionality}\ \left\{\begin{array}{l} \to\text{DOS}\\ \to\text{el-el correlation}\\ \to\text{coordination number } z \end{array}\right.
$$

## 5　Surface Reconstruction

- insulator (Si): forms a superlattice;

- metal (Au): metallic bonds are non-directional $\to$ tends toward close packing.

Si(100); forms dimers.

Si(111); forms a 5-layer $7\times7$ superstructure, observable by STM.

Au(111); alternating fcc / hcp stacking with corrugation (ABC / ABA).

Cu(111); no Fermi surface, has a gap $\to$ reflection at step edges / impurities forms ripples (standing waves).

------------------------------------------------------------------------

## 6　Surface Preparation

$$
\text{Cleaning}\ \left\{\begin{array}{l} \text{bulk material in UHV (Ultrahigh Vacuum)}\\ \quad\hookrightarrow\ \text{van der Waals interlayer interaction}\\ \text{ion sputtering}\\ \text{high temperature annealing}\to\text{Metal} \end{array}\right.
$$

Growing: MBE (Molecular Beam Epitaxy).

## 6.1　MBE

$$
\text{fine control of surface temperature}\ \left\{\begin{array}{ll} \text{too high} & \text{desorption occurs}\\ \text{too low} & \text{insufficient migration, islands form} \end{array}\right.
$$

source temperature $\to$ evaporation rate.

UHV (good vacuum) $\to$ sufficient deposition, uniform concentration.

Mass spectrometer; Effusion cell; substrate; RHEED.

Analyze gas composition; temperature control, fast shutter; temperature control; analyze surface condition.

#### in-situ observation: RHEED oscillation

freq. $\Rightarrow$ growth rate; Intensity $\Rightarrow$ growth status:

$$
\begin{array}{ccc} 0 & \to & \text{strong}\\ \tfrac12 & \to & \text{weak}\\ 1 & \to & \text{strong} \end{array}
$$

------------------------------------------------------------------------

## 7　Scanning Tunneling Microscopy (STM)

Positive bias $\to$ probes the empty states of the sample;  
Negative bias $\to$ probes the occupied states.

![Figure 19](/posts/experimental-cmp-course-notes/fig_19.png)

The tip is <u>sensitive to its distance</u> from the sample $\to$ enables precise measurement.

Sample, Tip, Coarse Approach System, piezo, Spring:

$$
\text{Spring}\ \left\{\begin{array}{l} \text{low-frequency spring}\to\text{filters high frequencies}\\ \text{Rigid STM}\to\text{filters low frequencies} \end{array}\right.
$$

Tip preparation $\to$ self-selection effect.

$$
\text{Piezoelectric Scanner}\ \left\{\begin{array}{lll} \text{Tipped} & \text{3D adjustment} & \text{not Rigid enough}\\ \text{Tube} & \text{Compact} & \end{array}\right.
$$

Coarse Approach System $\to$ its mode of motion determines the STM Type. Capacitance measurement, piezoelectric ceramics.

------------------------------------------------------------------------

## 7.1　Operation mode

1⃝ **Topography**

$$
\left\{\begin{array}{l}
\text{distance constant}\to\text{may crash into the Sample}\\
\text{current constant}
\end{array}\right.
$$

It measures the DOS, not the lattice structure.

2⃝ **Spectroscopy**

$$
I=\frac{2\pi e}{\hbar}\rho_{\rm tip}(0)\underbrace{\int_0^{eV}\mathrm dE\,|T|^2\rho_{\rm sample}(E)}_{\text{integrated LDOS}}
$$

$$
\frac{\mathrm dI}{\mathrm dV}\propto\rho_{\rm sample}(r_0,eV)\qquad\text{AC Lock-in amplifier}
$$

Used to measure surface bands. Appearance of steps $\to$ 2D electron gas.

The Standing Wave Pattern can be used to measure the Dispersion Relation.

3⃝ **Manipulation**: use the Tip to attract atoms and thereby move them across the Sample surface.  
e.g. Quantum Corral, Quantum Mirage.

------------------------------------------------------------------------

## STM

$$
\text{Advantage}\ \left\{\begin{array}{l} \text{atomic-scale real-space resolution}\\ \text{single-atom / molecule manipulation}\\ \text{high-precision spectroscopy (occupied \& empty states)}\\ \text{operable in extreme environments} \end{array}\right.
$$

$$
\text{Limit}\ \left\{\begin{array}{l} \text{surface sensitive}\\ \text{cannot measure bulk properties}\\ \text{hard to use on insulators (involves } e^- \text{ tunneling)}\\ \text{no direct } k\text{-space information} \end{array}\right.
$$

---

![Figure 20](/posts/experimental-cmp-course-notes/fig_20.jpg)

*Labels: 实验凝聚态选讲 = Selected Topics in Experimental Condensed Matter Physics, 课程笔记 = course notes.*

Finals are coming, I can't study any more～

## References

1. 王亚愚. 实验凝聚态选讲（课程）. 清华大学物理系.
